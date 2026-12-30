/** @import { LiveUnit, PlanarPoint } from '../../types/index.ts' */
/** @import { Battle, Fighter, Restraint, Registry } from './runtime.ts' */
/** @import { Boss, BasicEnemy, BossPlan, BossDefinition, BossMove, HammerMove, HammerHit, Cast, CastOptions, DirectCast, FieldCast, Field, FieldMove, Threat, Rotation } from './warden.ts' */
// 招式按阶段执行移动、转向和攻击提示。取消或切换动作时要同时处理未触发的提示与受控状态。
import {
  circleArea,
  outsideArea,
  frontalArea,
  stripArea,
  inArea,
  validateMove,
  indexMoves,
  advanceCues,
} from './actions.ts'
import {
  moveWithinArena,
  turnTowards,
  acquireTarget,
  setStun,
  setAnimationClip,
  advanceLoopingClip,
  sinAngle,
  cosAngle,
  ha as resolveIncomingHit,
  clamp,
  lerp,
  smoothStep01,
  distanceXZ,
  yawTo,
} from './unit.js'
import { difficultyRules } from '../config/rules.js'
var /** @type {(keyof (BossDefinition | import('./lion.ts').LionDefinition))[]} */ de = ['id', 'name', 'idle', 'delay', 'brains', 'moves', 'stunned', 'caught', 'rest']
/** @import { LionDefinition, LionPlan } from './lion.ts' */
/** @overload @param {BossDefinition} t @returns {BossPlan} */
/** @overload @param {LionDefinition} t @returns {LionPlan} */
/** @param {BossDefinition|LionDefinition} t */
function ee(t) {
  for (let r of de) if (t[r] == null) throw new TypeError(`Boss ${t.id ?? '?'} is missing ${r}`)
  let moves = indexMoves('Boss ' + t.id, /** @type {(BossMove | import('./lion.ts').DriverMove)[]} */ (t.moves))
  for (let r of moves.values()) if (!r.begin || !r.step) throw new TypeError(`Boss ${t.id} cannot play ${r.id}`)
  return Object.freeze({
    ...t,
    moves,
  })
}
/** @template {{id:string}} T @param {T[]} t */
function Ce(t) {
  /** @type {Map<string, T>} */
  let map = new Map()
  for (let r of t) {
    if (map.has(r.id)) throw new RangeError('Boss defined twice: ' + r.id)
    map.set(r.id, r)
  }
  return map
}
var /** @type {(battle: Battle, unit: Boss) => BossPlan} */ v = (t, e) => t.content.bosses.get(e.boss)
/** @param {Battle} t @param {Boss} e @param {string} r @param {CastOptions|import('../bosses/lion/contracts.ts').AttackStart} n */
function Z(t, e, r, n) {
  /** @type {{begin(battle:Battle,actor:Boss,context:typeof n):void}} */ (v(t, e).moves.get(r)).begin(t, e, n)
}
/** @param {Battle} t @param {Boss} e @param {number} r */
function I(t, e, r) {
  v(t, e).moves.get(/** @type {Cast} */ (e.cast).key).step(t, e, /** @type {Cast} */ (e.cast), r)
}
/** @param {Battle} battle @param {Boss} e */
function j(battle, e) {
  let { brains } = v(battle, e)
  return brains[battle.rules.tier] ?? brains.default
}
/** @param {Battle} t @param {Boss} e @param {number} r */
function Le(t, e, r) {
  j(t, e).step(t, e, r)
}
/** @param {Battle} t @param {Boss} e @param {number} r */
function me(t, e, r) {
  j(t, e).cancel(t, e, r)
}
/** @param {Battle} battle @param {LiveUnit} actor @param {{boss:string}} options */
function ge(battle, actor, { boss }) {
  let bosse = battle.content.bosses?.get(boss)
  if (!bosse) throw new RangeError('Unknown boss: ' + boss)
  let a = bosse.brains[battle.rules.tier] ?? bosse.brains.default
  if (!a) throw new RangeError(`Boss ${boss} has no brain for ${battle.rules.tier}`)
  ;(Object.assign(actor, {
    boss,
    cast: null,
    wake: bosse.delay,
    finishedAt: 0,
    anchored: !1,
    shelter: !1,
    mind: a.create(battle, actor),
  }),
    setAnimationClip(actor, bosse.idle, 0, !0))
}
var /** @type {(battle: Battle, unit: Boss) => boolean} */ ke = (battle, e) => battle.state.units.some((unit) => unit.ultimate?.target === e.id)
/** @param {Battle} battle @param {Boss} actor */
function we(battle, actor) {
  let { tick } = battle,
    n = v(battle, actor),
    a = j(battle, actor)
  if ((battle.flashes.fade(actor, tick * 7.6), battle.result))
    return ((actor.trail = 0), (actor.dashing = !1), n.rest(battle, actor, actor.clock - actor.finishedAt, tick))
  if (!battle.state.engaged) {
    ;(advanceLoopingClip(actor, n.idle, tick), (actor.wake = actor.clock + n.delay))
    return
  }
  if (!ke(battle, actor)) {
    if (((actor.trail = 0), actor.stun > 0)) return ((actor.stun -= tick), n.stunned(actor))
    a.step(battle, actor, tick)
  }
}
/** @param {Battle} t @param {Boss} e @param {number} r */
function te(t, e, r) {
  ;(me(t, e, r),
    (e.cast = null),
    (e.wake = e.clock + r),
    setStun(e, r),
    (e.recoil = null),
    (e.trail = 0),
    (e.y = 0))
}
/** @param {Battle} t @param {Boss} position @param {Restraint} position2 */
function ye(t, position, position2) {
  ;(position.anchored || ((position.x = position2.x), (position.z = position2.z)), (position.y = 0), (position.trail = 0), v(t, position).caught(position, position2))
}
/** @param {Battle} t @param {Boss} e */
function xe(t, e) {
  j(t, e).harmed?.(t, e)
}
/** @param {Battle} t @param {Boss} e */
function _e(t, e) {
  ;(te(t, e, 0), (e.finishedAt = e.clock))
}
var We = Object.freeze({
  enter: ge,
  step: we,
  interrupt: te,
  restrain: ye,
  harmed: xe,
  finish: _e,
})
/** @param {number} t @param {number} e @param {string} r */
function re(t, e, r) {
  let n = (t ^ Math.imul(e + 1, 2654435761)) >>> 0
  for (let index = 0; index < r.length; index++) n = Math.imul(n ^ r.charCodeAt(index), 16777619) >>> 0
  return (
    (n = Math.imul(n ^ (n >>> 16), 2146121005)),
    (n = Math.imul(n ^ (n >>> 15), 2221713035)),
    (n ^ (n >>> 16)) >>> 0
  )
}
var /** @type {(seed:number, index:number, key:string, count:number) => number} */ ze = (t, e, r, n) => re(t, e, r) % n,
  /** @type {<T>(seed:number, index:number, key:string, choices:readonly T[]) => T} */ Fe = (t, e, r, n) => n[ze(t, e, r, n.length)],
  /** @type {typeof re} */ ne = (t, e, r) => re(t, e, r) / 4294967296
/** @param {string[][]} t */
function ae(t) {
  if (!t.length || t.some((e) => !e.length))
    throw new RangeError('A rotation needs a move list for every phase')
  return Object.freeze({
    create: () => ({
      phase: 1,
      pattern: 0,
    }),
    /** @param {Rotation} e @param {number} r */
    enter(e, r) {
      return r <= e.phase ? !1 : ((e.phase = Math.min(r, t.length)), (e.pattern = 0), !0)
    },
    /** @param {Rotation} e */
    next(e) {
      let r = t[e.phase - 1]
      return r[e.pattern++ % r.length]
    },
  })
}
var /** @type {(seed:number, channel?:string) => (index:number) => number} */ Ue =
  (t, e = 'brain') =>
  (r) =>
    ne(t, r, e)
/** @template M,C
 * @param {(move:M,context:C)=>number} t */
function Ve(t) {
  if (typeof t != 'function') throw new TypeError('A weighted choice needs a function that weighs a move')
  return Object.freeze({
    create: () => ({
      draws: 0,
    }),
    /** @param {{draws:number}} e @param {M[]} r @param {(index:number)=>number} n @param {C} a */
    next(e, r, n, a) {
      let c = [],
        total = 0
      for (let move of r) {
        let p = t(move, a)
        p > 0 &&
          ((total += p),
          c.push({
            move,
            total,
          }))
      }
      let i = n(e.draws++) * total
      return c.find((o) => o.total > i)?.move ?? null
    },
  })
}
var ie = ['leap', 'swing', 'chain', 'crush', 'leap', 'sweep', 'chain', 'fury'],
  ve = ['fury', 'sweep', 'leap', 'chain', 'swing', 'crush', 'chain', 'leap'],
  L = Object.freeze({
    fighter: 11.85,
    solid: 11.1,
  }),
  solid = L.solid,
  /** @type {(power:number, radius:number, ...timing:[number,number][]) => HammerHit[]} */ h = (power, radius, ...r) =>
    r.map(([n, a]) => ({
      at: n,
      key: a,
      power,
      radius,
    }))
/** @param {HammerHit[]} t @param {number} e */
function Me(t, e) {
  let r = 0,
    from = 0
  for (let a of t) {
    if (e <= a.at) return lerp(from, a.key, (e - r) / (a.at - r))
    ;((r = a.at), (from = a.key))
  }
  return from + (e - r) * 0.94
}
var /** @type {(time:number, hits:HammerHit[]) => number} */ Oe = (t, e) => Math.min(...e.map((r) => Math.abs(t - r.at)))
/** @param {Battle} battle @param {BasicEnemy} e @param {HammerMove} r @param {DirectCast} position */
function ce(battle, e, r, position) {
  let hit = r.hits[position.next]
  battle.emit('warn', e, position.x, 0.02, position.z, {
    radius: hit.radius,
    duration: (hit.at - position.t) / position.rate,
  })
}
/** @param {HammerMove} t */
function je(t) {
  let e = validateMove({
    ...t,
    /** @param {Battle} battle @param {BasicEnemy} origin @param {{prey:Fighter}} context */
    begin(battle, origin, { prey }) {
      let yaw = yawTo(origin, prey),
        l = e.leaps ? Math.min(prey.ranged ? 22 : 13, Math.max(0, distanceXZ(prey, origin) - 1.9)) : 0,
        position = {
          x: origin.x + sinAngle(yaw) * l,
          z: origin.z + cosAngle(yaw) * l,
        },
        root = Math.sqrt(position.x * position.x + position.z * position.z)
      ;(battle.rules.ring !== null && root > solid && ((position.x *= solid / root), (position.z *= solid / root)),
        (origin.cast = {
          key: e.id,
          rate: origin.mind.rage ? 1.22 : 1,
          t: 0,
          next: 0,
          fromX: origin.x,
          fromZ: origin.z,
          toX: position.x,
          toZ: position.z,
          x: position.x + 1.83 * sinAngle(yaw),
          z: position.z + 1.83 * cosAngle(yaw),
        }),
        (origin.yaw = yaw),
        ce(battle, origin, e, origin.cast),
        battle.emit(e.leaps ? 'leap' : 'windup', origin, origin.x, 1, origin.z))
    },
    /** @param {Battle} battle @param {BasicEnemy} source @param {DirectCast} position @param {HammerHit} c */
    land(battle, source, position, c) {
      e.slam && battle.emit('slam', source, position.x, 0, position.z)
      let l = frontalArea(position, c.radius)
      for (let i of battle.foes(source)) {
        if (!inArea(l, i)) continue
        let o = {
          power: c.power,
          source,
          parry: !0,
          clearance: 1.2,
        }
        if (resolveIncomingHit(battle, /** @type {Fighter} */ (i), o) === 'parried') return
      }
    },
    /** @param {Battle} r @param {BasicEnemy} actor @param {DirectCast} a @param {number} c */
    step(r, actor, a, c) {
      a.t += c * a.rate
      let l = a.t
      if ((setAnimationClip(actor, e.clip, Me(e.hits, l)), e.leaps)) {
        let fraction = clamp((l - 0.08) / 1)
        ;((actor.x = lerp(a.fromX, a.toX, smoothStep01(fraction))),
          (actor.z = lerp(a.fromZ, a.toZ, smoothStep01(fraction))),
          (actor.y = fraction * (1 - fraction) * 10.9))
      }
      actor.trail = clamp(1 - Oe(l, e.hits) * 3.7)
      let i = a.next
      ;(advanceCues(r, actor, a, e.hits, l, e.land),
        a.next > i && actor.cast && a.next < e.hits.length && ce(r, actor, e, a),
        actor.cast && l >= e.duration && ((actor.cast = null), (actor.wake = actor.clock + (actor.mind.rage ? 0.13 : 0.32))))
    },
  })
  return e
}
var qe = [
    {
      id: 'swing',
      clip: 'hammer_attack_basic_a',
      duration: 1.21,
      hits: h(21, 2.26, [0.56, 0.25]),
    },
    {
      id: 'crush',
      clip: 'hammer_attack_basic_b',
      duration: 1.62,
      hits: h(32, 2.7, [0.81, 0.617]),
      slam: !0,
    },
    {
      id: 'chain',
      clip: 'hammer_attack_2combo_all',
      duration: 2.33,
      hits: h(19, 2.33, [0.68, 0.6], [1.32, 1.233]),
    },
    {
      id: 'leap',
      clip: 'hammer_jump_attack',
      duration: 1.86,
      hits: h(36, 3.45, [1.08, 0.267]),
      slam: !0,
      leaps: !0,
    },
    {
      id: 'fury',
      clip: 'hammer_attack_hammerdown_all',
      duration: 2.84,
      hits: h(27, 3.15, [0.77, 0.733], [1.83, 2.067]),
      slam: !0,
    },
    {
      id: 'sweep',
      clip: 'hammer_attack_7combos_1_to_2',
      duration: 1.92,
      hits: h(33, 3.42, [0.9, 1.3]),
    },
  ].map(je),
  easy = {
    healthMarks: Object.freeze([0.5]),
    create: () => ({
      pattern: 0,
      rage: !1,
    }),
    /** @param {Battle} battle @param {BasicEnemy} position */
    cancel(battle, position) {
      position.cast && battle.emit('cancel', position, position.x, 0, position.z)
    },
    /** @param {Battle} battle @param {BasicEnemy} enemy */
    harmed(battle, enemy) {
      enemy.mind.rage ||
        battle.vitality(enemy) >= easy.healthMarks[0] ||
        ((enemy.mind.rage = !0), battle.emit('rage', enemy, enemy.x, 1.4, enemy.z))
    },
    /** @param {Battle} battle @param {BasicEnemy} unit @param {number} delta */
    step(battle, unit, delta) {
      let target = /** @type {Fighter | null} */ (acquireTarget(battle, unit))
      if (!target) return advanceLoopingClip(unit, 'hammer_idle', delta)
      if (unit.cast) return I(battle, unit, delta)
      let { mind } = unit,
        distance = distanceXZ(target, unit)
      turnTowards(unit, target, delta * 9)
      let l = distance > (target.ranged ? 4.35 : 6.5)
      if (unit.clock >= unit.wake && (distance < 3.2 || l)) {
        let i = (mind.rage ? ve : ie)[mind.pattern++ % ie.length]
        Z(battle, unit, l ? 'leap' : i, {
          prey: target,
        })
      } else
        distance > 2.48
          ? (moveWithinArena(battle, unit, unit.yaw, Math.min(distance - 2.25, delta * (mind.rage ? 4.7 : 3.5))),
            advanceLoopingClip(unit, 'hammer_run', delta, mind.rage ? 1.35 : 1.04))
          : advanceLoopingClip(unit, 'hammer_idle', delta)
    },
  },
  /** @type {Record<Field["type"], Threat>} */ hazards = Object.freeze({
    strike: {
      name: '锤落',
      parry: !0,
      ahead: 1.6,
    },
    lane: {
      name: 'Onslaught',
    },
    nova: {
      name: 'Eclipse',
      safeInside: !0,
    },
    wave: {
      name: '冲击波',
      clearance: 0.62,
    },
    brand: {
      name: 'Firebrand',
    },
    counter: {
      name: 'Judgment',
      parry: !0,
    },
  }),
  /** @type {Record<string, string[]>} */ Ee = {
    descent: ['plunge', 'riposte'],
    cleave: ['cut', 'backhand', 'riposte'],
    fault: ['quake', 'echo'],
    pursuit: ['rush', 'plunge'],
    inferno: ['pyre', 'rush'],
    crossing: ['rush', 'rush', 'reap'],
    ritual: ['eclipse', 'quake'],
    tempest: ['plunge', 'cut', 'backhand', 'reap'],
    extinction: ['eclipse', 'quake', 'echo', 'riposte'],
  },
  W = ae([
    ['descent', 'fault', 'cleave', 'pursuit', 'inferno', 'ritual'],
    ['ritual', 'crossing', 'descent', 'inferno', 'fault', 'tempest', 'cleave'],
    ['extinction', 'tempest', 'inferno', 'crossing', 'descent', 'fault', 'cleave'],
  ]),
  Be = ['cut', 'backhand', 'reap']
/** @param {Battle} battle
 * @param {BasicEnemy} enemy
 * @param {FieldMove} r
 * @param {PlanarPoint} position
 * @param {number} a
 * @param {number} c */
function he(battle, enemy, r, position, a, c) {
  let { phase } = enemy.mind,
    [{ radius, power }] = r.hits,
    impact = a + c,
    /** @type {Field} */ x = {
      id: enemy.mind.fields++,
      owner: enemy.id,
      key: r.id,
      type: r.type,
      x: position.x,
      z: position.z,
      radius,
      inner: r.type === 'nova' ? 5 - phase * 0.55 : 0,
      yaw: 0,
      length: 0,
      power,
      start: a,
      impact,
      end: impact + (r.type === 'wave' ? radius / (11 + phase) : 0.32),
      fired: !1,
      spent: !1,
      struck: [],
    }
  return (battle.state.hazards.push(x), x)
}
/** @param {Field} position @param {number} e */
function Ae(position, e) {
  if (position.type === 'lane') {
    let r = {
      x: position.x + sinAngle(position.yaw) * position.length,
      z: position.z + cosAngle(position.yaw) * position.length,
    }
    return stripArea(position, r, position.radius * 2)
  }
  return position.type === 'nova'
    ? outsideArea(position, position.inner)
    : position.type === 'wave'
      ? frontalArea(position, (position.radius * (e - position.impact)) / (position.end - position.impact))
      : circleArea(position, position.radius)
}
var /** @type {(battle: Battle, enemy: BasicEnemy) => Field[]} */ le = (battle, e) => /** @type {Field[]} */ (battle.state.hazards.filter((hazard) => hazard.owner === e.id))
/** @param {Battle} battle @param {BasicEnemy} e */
function D(battle, e) {
  let cast = e.cast,
    n = cast && battle.state.hazards.find((hazard) => hazard.owner === e.id && hazard.id === cast.field),
    a = !!n && n.type === 'counter' && !n.spent
  ;((e.armor = a ? 0.15 : 1), (e.shelter = !!cast && !!J.get(cast.key).shelters))
}
/** @param {Battle} battle @param {BasicEnemy} source @param {Field} position */
function Te(battle, source, position) {
  let clock = source.clock
  if (position.spent || clock < position.impact) return
  let hazard = hazards[position.type]
  position.fired ||
    ((position.fired = !0),
    battle.emit(position.type === 'brand' ? 'eruption' : 'slam', source, position.x, 0, position.z, {
      radius: 0,
    }))
  let c = Ae(position, clock),
    l = !1
  for (let i of battle.foes(source)) {
    if (position.struck.includes(i.id)) continue
    let o = inArea(c, i)
    if (position.type === 'wave' && !o) {
      l = !0
      continue
    }
    if ((position.struck.push(i.id), !o)) continue
    let p = {
      power: position.power,
      source,
      parry: !!hazard.parry,
      perfect: position.type === 'counter',
      unavoidable: !!hazard.clearance || !!hazard.safeInside,
      clearance: hazard.clearance ?? null,
    }
    if (resolveIncomingHit(battle, /** @type {Fighter} */ (i), p) === 'parried') return
  }
  position.spent = !l
}
/** @param {PlanarPoint} position @param {FieldCast} cast @param {number} fraction */
function C(position, { from, target }, fraction) {
  ;((position.x = lerp(from.x, target.x, fraction)), (position.z = lerp(from.z, target.z, fraction)))
}
/** @param {FieldMove} t */
function $e(t) {
  let e = validateMove({
    ...t,
    /** @param {Battle} battle @param {BasicEnemy} target @param {{prey:Fighter}} context */
    begin(battle, target, { prey }) {
      let { mind } = target,
        clock = target.clock,
        distance = distanceXZ(prey, target),
        ranged = prey.ranged,
        { type } = e,
        [x] = e.hits,
        yaw = yawTo(target, prey)
      target.yaw = yaw
      let chase = ranged && !!e.chases && distance > x.radius,
        U = e.leaps || chase ? Math.max(0, distance - 1.7) : 0,
        V = hazards[type].ahead ?? 0,
        target2 = {
          x: target.x + U * sinAngle(yaw),
          z: target.z + U * cosAngle(yaw),
        },
        se = {
          x: target2.x + V * sinAngle(yaw),
          z: target2.z + V * cosAngle(yaw),
        },
        fe = x.at * (1 - (mind.phase - 1) * 0.055),
        w = he(battle, target, e, type === 'brand' ? prey : se, clock, fe)
      if (type === 'lane') {
        ;((w.yaw = yaw), (w.length = Math.min(25, distance + 5.5)))
        let G = target.x * cosAngle(yaw) - target.z * sinAngle(yaw),
          ue = target.x * sinAngle(yaw) + target.z * cosAngle(yaw),
          K = Math.min(distance + 3.3, Math.sqrt(Math.max(0, solid * solid - G * G)) - ue)
        ;((target2.x += K * sinAngle(yaw)), (target2.z += K * cosAngle(yaw)))
      }
      ;(type === 'brand'
        ? (mind.marks.push(clock + 0.46, clock + 0.92), mind.phase === 3 && mind.marks.push(clock + 1.38))
        : e.scorches?.(mind, ranged, distance) && mind.marks.push(w.impact - 0.14),
        (target.cast = {
          key: e.id,
          field: w.id,
          start: w.start,
          impact: w.impact,
          from: {
            x: target.x,
            z: target.z,
          },
          target: target2,
          chase,
        }),
        D(battle, target),
        e.herald && battle.emit(e.herald, target, target.x, 1, target.z),
        battle.emit(e.leaps ? 'leap' : 'windup', target, target.x, 1, target.z))
    },
    /** @param {Battle} r @param {BasicEnemy} actor @param {FieldCast} a */
    step(r, actor, a) {
      let { start, impact } = a,
        fraction = clamp((actor.clock - start) / (impact - start)),
        o = actor.clock - impact
      actor.trail = clamp(1 - Math.abs(o) * 3.9)
      let fraction2 = e.approach ? e.approach(actor, a, fraction, o) : fraction
      ;(fraction2 !== null && setAnimationClip(actor, e.clip, lerp(e.offset ?? 0, e.hits[0].key, fraction2) + Math.max(0, o)),
        !(actor.clock < impact + e.recover) &&
          ((actor.cast = null), (actor.wake = actor.clock + (actor.mind.remaining.length ? 0 : 0.76 - actor.mind.phase * 0.16))))
    },
  })
  return e
}
var J = /** @type {Registry<string, FieldMove & BossMove>} */ (indexMoves(
    'The Hard Warden',
    /** @type {FieldMove[]} */ ([
      {
        id: 'plunge',
        type: 'strike',
        clip: 'hammer_jump_attack',
        hits: h(57, 3.35, [0.91, 0.267]),
        recover: 0.32,
        leaps: !0,
        scorches: (t, e, r) => t.phase >= 2 || (e && r > 7.8),
        approach(t, e, progress) {
          return (C(t, e, smoothStep01(progress)), (t.y = progress * (1 - progress) * 11.2), progress)
        },
      },
      {
        id: 'cut',
        type: 'strike',
        clip: 'hammer_attack_2combo_all',
        hits: h(42, 2.96, [0.55, 0.6]),
        recover: 0.06,
      },
      {
        id: 'backhand',
        type: 'strike',
        clip: 'hammer_attack_2combo_all',
        offset: 0.66,
        hits: h(46, 3.18, [0.5, 1.233]),
        recover: 0.27,
      },
      {
        id: 'reap',
        type: 'strike',
        clip: 'hammer_attack_7combos_1_to_2',
        hits: h(63, 3.85, [0.84, 1.3]),
        recover: 0.47,
      },
      {
        id: 'riposte',
        type: 'counter',
        clip: 'hammer_attack_basic_b',
        hits: h(86, 4.15, [0.93, 0.617]),
        recover: 0.55,
        chases: !0,
        herald: 'riposte',
        approach(actor, e, r) {
          return r < 0.58
            ? (setAnimationClip(actor, 'hammer_guard_all', r * 1.4), null)
            : (e.chase && C(actor, e, smoothStep01((r - 0.58) / 0.42)), (r - 0.58) / 0.42)
        },
      },
      {
        id: 'rush',
        type: 'lane',
        clip: 'hammer_attack_basic_a',
        hits: h(58, 1.53, [0.73, 0.25]),
        recover: 0.38,
        approach(actor, e, r, n) {
          return (
            C(actor, e, smoothStep01(n / 0.26)),
            n >= 0 ? r : (setAnimationClip(actor, 'hammer_sprint', r * 0.5), null)
          )
        },
      },
      {
        id: 'quake',
        type: 'wave',
        clip: 'hammer_attack_hammerdown_all',
        hits: h(60, 25, [0.94, 0.733]),
        recover: 0.36,
        herald: 'quake',
        scorches: (t) => t.phase === 3,
      },
      {
        id: 'echo',
        type: 'wave',
        clip: 'hammer_attack_hammerdown_all',
        offset: 1.09,
        hits: h(66, 25, [0.82, 2.067]),
        recover: 0.5,
        herald: 'quake',
      },
      {
        id: 'eclipse',
        type: 'nova',
        clip: 'hammer_skill_b',
        hits: h(89, 25, [1.58, 1.34]),
        recover: 0.41,
        herald: 'eclipse',
        shelters: !0,
      },
      {
        id: 'pyre',
        type: 'brand',
        clip: 'hammer_skill_a_longrange',
        hits: h(53, 2.54, [1.02, 1.27]),
        recover: 1.1,
      },
    ]).map($e),
  )),
  Re = J.get('pyre')
/** @param {Battle} battle @param {BasicEnemy} target @param {Fighter} origin @returns {string} */
function He(battle, target, origin) {
  let { mind } = target,
    a = battle.vitality(target),
    c = 1 + hard.healthMarks.filter((healthMark) => a <= healthMark).length
  W.enter(mind, c) && ((mind.remaining.length = 0), (mind.rage = !0), battle.emit('rage', target, target.x, 1.4, target.z))
  let distance = distanceXZ(origin, target)
  if (!mind.remaining.length) {
    let i = W.next(mind)
    ;(distance > 5 && (i === 'cleave' || i === 'fault') && mind.remaining.push('plunge'), mind.remaining.push(...Ee[i]))
  }
  return origin.ranged && mind.remaining[0] === 'eclipse' && distance > 10 ? 'plunge' : /** @type {string} */ (mind.remaining.shift())
}
/** @param {Battle} battle @param {Boss} e */
function Xe(battle, e) {
  let { hazards: hazards2 } = battle.state
  for (let index = hazards2.length - 1; index >= 0; index--) hazards2[index].owner === e.id && hazards2.splice(index, 1)
}
var hard = {
    healthMarks: Object.freeze([2 / 3, 1 / 3]),
    create: () => ({
      ...W.create(),
      rage: !1,
      remaining: [],
      marks: [],
      fields: 0,
    }),
    /** @param {Battle} t @param {BasicEnemy} enemy */
    cancel(t, enemy) {
      ;((enemy.mind.remaining.length = enemy.mind.marks.length = 0), Xe(t, enemy), (enemy.cast = null), D(t, enemy))
    },
    /** @param {Battle} battle @param {BasicEnemy} unit @param {number} delta */
    step(battle, unit, delta) {
      let target = /** @type {Fighter | null} */ (acquireTarget(battle, unit))
      if (!target) return advanceLoopingClip(unit, 'hammer_idle', delta)
      let { mind } = unit,
        clock = unit.clock
      if (!unit.cast && clock >= unit.wake) {
        let i = He(battle, unit, target),
          o = target.ranged && distanceXZ(target, unit) > 6 && Be.includes(i)
        Z(battle, unit, o ? 'rush' : i, {
          prey: target,
        })
      }
      ;(unit.cast
        ? I(battle, unit, delta)
        : (turnTowards(unit, target, delta * 12),
          distanceXZ(target, unit) > 2.37
            ? (moveWithinArena(battle, unit, unit.yaw, delta * (4.5 + mind.phase * 0.42)),
              advanceLoopingClip(unit, 'hammer_run', delta, 1.35))
            : advanceLoopingClip(unit, 'hammer_idle', delta)),
        mind.marks.length && clock >= mind.marks[0] && he(battle, unit, Re, target, /** @type {number} */ (mind.marks.shift()), 0.85))
      let l = le(battle, unit)
      for (let index = l.length - 1; index >= 0; index--) {
        let o = l[index]
        if ((Te(battle, unit, o), !le(battle, unit).length)) break
        clock >= o.end && battle.state.hazards.splice(battle.state.hazards.indexOf(o), 1)
      }
      D(battle, unit)
    },
  },
  at = ee({
    id: 'warden',
    name: 'Cinder Warden',
    idle: 'hammer_idle',
    delay: 1.25,
    brains: {
      easy,
      hard,
    },
    hazards,
    moves: [...qe, ...J.values()],
    /** @param {Boss} actor */
    stunned(actor) {
      setAnimationClip(actor, 'hammer_dmg_l_big', actor.stunLength ? 1.03 * (1 - actor.stun / actor.stunLength) : 0)
    },
    /** @param {Boss} actor @param {Restraint} pose */
    caught(actor, { time, reel, lead, cycle }) {
      let c = time < reel
      setAnimationClip(actor, c ? 'hammer_dmg_l_big' : 'hammer_dmg_f', c ? time + lead : (time - reel) % cycle)
    },
    /** @param {Battle} t @param {Boss} actor @param {number} r @param {number} delta */
    rest(t, actor, r, delta) {
      if (t.result !== '胜利') return advanceLoopingClip(actor, 'hammer_idle', delta)
      let loop = r >= 1.57
      setAnimationClip(actor, loop ? 'hammer_die_loop' : 'hammer_die', loop ? r - 1.57 : r * 0.92, loop)
    },
  }),
  it = Object.freeze({
    easy: Object.freeze({
      rules: {
        ...difficultyRules.easy,
        ring: L.fighter,
      },
      health: 1280,
      poise: 191,
      engaged: !1,
    }),
    hard: Object.freeze({
      rules: {
        ...difficultyRules.hard,
        ring: L.fighter,
      },
      health: 2300,
      poise: 435,
      engaged: !0,
    }),
  })
export {
  ee as a,
  Ce as b,
  Z as c,
  I as d,
  Le as e,
  me as f,
  We as g,
  ze as h,
  Fe as i,
  ne as j,
  ae as k,
  Ue as l,
  Ve as m,
  L as n,
  at as o,
  it as p,
}
