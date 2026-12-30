/** @import { LiveUnit, PlanarPoint, StrikeSource, HitOptions } from '../../types/index.ts' */
/** @import { Battle, Fighter, Trigger, Projectile } from './runtime.ts' */
/** @import { ComboMove, ComboBook, ComboAction, ComboUltimate, ComboImpact, Support, Stride } from './combination.ts' */
// 连击按角色时钟和衔接期限确定下一段。落地、命中与停顿会影响后续动作的可用时刻。
import { validateMove } from './actions.ts'
import { C as O } from '../skills/weapon-motions.js'
import {
  moveWithinArena,
  turnTowards,
  currentTarget,
  aimPoint,
  setAnimationClip,
  applyHitstop,
  addPoiseDamage,
  X as damageFinisher,
  aa as landedStrike,
  clamp,
  lengthXZ,
  smoothStep01,
  easeOutCubic,
  hasMovement,
  directionYaw,
  distanceXZ,
  yawTo,
  relativeHeight,
} from './unit.js'
import { isMobilityAction } from './mobility.ts'
/** @param {ComboMove} t @param {boolean} s */
function T(t, s) {
  return s && t.air ? t.air : t
}
/** @param {ComboBook} t
 * @param {string} skill
 * @param {Battle} battle
 * @param {Fighter} origin
 * @param {Trigger} n */
function X(t, skill, battle, origin, n) {
  let target = aimPoint(battle, origin),
    move = t.moves[skill],
    a =
      skill === 'attack' &&
      origin.combo > 0 &&
      origin.comboEnds > origin.clock &&
      origin.combo < /** @type {number} */ ((origin.comboAir ? move.air : move)?.steps?.length),
    r = a ? origin.comboAir : n.air,
    o = T(move, r),
    section = a ? origin.combo : 0,
    offset = o.steps?.[section] ?? 0,
    step = o.steps?.[section + 1],
    release = o.hits.findIndex((hit) => hit.at >= offset),
    distance = distanceXZ(origin, target),
    y = o.strafe && hasMovement(n.input) ? 0 : (o.approach ?? 0),
    m = o.landAt ?? /** @type {ComboMove['hits'][number]} */ (o.hits.at(-1)).at,
    z = step ? step - offset + 0.06 : m - offset + (skill === 'attack' ? 0.24 : 0.32)
  ;((origin.action = {
    id: skill,
    offset,
    next: release,
    length: z,
    section,
    release,
    count: n.count,
    aimAtTarget: !!o.skill.shots || !!o.skill.aimAtTarget,
    start: origin.clock,
    aerial: r,
    last: 0,
    dir: yawTo(origin, target),
    reach: o.retreat ? -o.retreat : clamp(distance - 1.95, 0, y),
    y: origin.y,
  }),
    o.setup?.(origin, /** @type {ComboAction} */ (origin.action)),
    (origin.comboAir = r),
    (origin.combo = o.steps ? section + 1 : 0),
    (origin.comboEnds = origin.clock + z + 0.35),
    (origin.stride = null),
    o.launch && (origin.air = origin.clock + 0.92),
    battle.emit('swing', origin, origin.x, origin.y + 1, origin.z, {
      skill,
      technique: o.skill.clip,
    }))
}
/** @param {ComboAction} t
 * @param {ComboMove} s
 * @param {number} c
 * @param {PlanarPoint} position
 * @param {number} n */
function Z(t, s, c, position, n) {
  if (!hasMovement(position)) return 0
  if (s.strafe) return (s.strafeUntil == null ? n : clamp(s.strafeUntil - c, 0, n)) * s.strafe
  if (!s.sidestep || t.aerial || t.landed !== t.next - 1) return 0
  let e = s.hits[t.next - 1].at,
    hit = s.hits[t.next]
  if (hit && hit.at - e < 0.7) return 0
  let a = hit ? hit.at - 0.22 : t.length,
    r = Math.min(c, a) - Math.max(c - n, e + 0.1)
  return r <= 0 ? 0 : ((t.steered = t.next), r * s.sidestep * clamp(lengthXZ(position.x, position.z)))
}
/** @param {Battle} battle
 * @param {Fighter} unit
 * @param {ComboAction} c
 * @param {PlanarPoint} target
 * @param {ComboMove} n
 * @param {number} e
 * @param {PlanarPoint} l
 * @param {number} a */
function _(battle, unit, c, target, n, e, l, a) {
  let r = n.hits[0].at,
    o = n.steps ? 0.24 : Math.min(r, 0.62),
    fraction = easeOutCubic(e / o)
  ;(c.reach && moveWithinArena(battle, unit, c.dir, c.reach * (fraction - c.last)), (c.last = fraction))
  let distance = Z(c, n, e, l, a),
    x = n.sidestep && !c.aerial && (c.next === n.hits.length || c.steered === c.next)
  if (n.pursue && !x && e >= o) {
    let fraction2 = clamp(distanceXZ(unit, target) - 1.95, 0, n.pursue * a)
    moveWithinArena(battle, unit, yawTo(unit, target), fraction2)
  }
  if (n.strafe || n.sidestep) {
    let /** @type {Stride} */ position = (c.strideOrigin ??= /** @type {PlanarPoint} */ ({}))
    ;((position.x = unit.x),
      (position.z = unit.z),
      n.planted && (position.planted = e >= n.planted[0] && e < n.planted[1]),
      distance && moveWithinArena(battle, unit, directionYaw(l), distance))
  }
  if (!n.lift) return
  let fraction3 = clamp(e / (n.landAt ?? /** @type {ComboMove['hits'][number]} */ (n.hits.at(-1)).at)),
    w = n.launch ? smoothStep01(e / 0.4) * (1 - smoothStep01((e - 0.4) / 0.28)) : 4 * fraction3 * (1 - fraction3)
  unit.y = Math.max(unit.y, c.y * (1 - fraction3) + w * n.lift)
}
/** @param {Battle} battle
 * @param {Fighter} position
 * @param {ComboAction|ComboUltimate} c
 * @param {ComboMove} i
 * @param {number} n */
function N(battle, position, c, i, n) {
  let hits = i.skill.hits
  for (; c.release < hits.length && n >= hits[c.release];) {
    let l = c.release++
    if (c.id && c.id !== 'attack') {
      let { x: a, y: r, z: o, ground, yaw, team, zone, target, weapon, airJump } = position,
        z = {
          id: c.id,
          start: c.start,
          index: l,
          clip: i.clip,
          x: a,
          y: r,
          z: o,
          ground,
          yaw,
          team,
          zone,
          target,
          weapon,
          airJump: !!airJump,
          ranged: !0,
        }
      if (weapon === 'gunner' && position.projectile) {
        let projectile = position.projectile
        for (; projectile.nextShot;) projectile = projectile.nextShot
        projectile.nextShot = z
      } else position.projectile = z
    }
    position.weapon === 'bow' &&
      battle.emit('arrow', position, position.x, position.y + 1.3, position.z, {
        index: l,
        technique: i.skill.clip,
      })
  }
}
/** @param {Battle} t @param {Fighter} fighter @param {Support} c */
function $(t, fighter, c) {
  if (c === 'heal') t.heal(fighter, t.capacity(fighter) * 0.12)
  else if (c === 'power') fighter.empower = 3
  else if (c === 'haste') {
    let { cooldown } = fighter.decks[fighter.weapon]
    for (let n of Object.keys(cooldown))
      (fighter.mobility && isMobilityAction(n)) ||
        (n !== /** @type {ComboAction} */ (fighter.action).id && cooldown[n] > fighter.clock && (cooldown[n] = Math.max(fighter.clock, cooldown[n] - 2)))
  } else fighter.immune = Math.max(fighter.immune, fighter.clock + O[c])
}
/** @param {ComboBook} t
 * @param {Battle} battle
 * @param {Fighter} c
 * @param {ComboImpact} i
 * @param {ComboMove} n
 * @param {number} landed
 * @param {StrikeSource} [unit] */
function U(t, battle, c, i, n, landed, unit = c) {
  let hit = n.hits[landed],
    r = landed === n.hits.length - 1,
    o = r && (i.id !== 'attack' || hit.power > 40),
    u = n.skill.shots?.includes(landed) ? 23 : (n.range ?? t.range),
    p = hit.power * (i.damageScale ?? 1),
    x = c.empower ? p * 1.25 : p,
      /** @type {HitOptions & { hand?: string, overhead?: boolean }} */ action = {
      weapon: t.id,
      technique: n.skill.clip,
      index: landed,
    }
  if (
    (n.antiAir && (action.antiAir = !0),
    t.id === 'gunner' && (n.lift || n.poseHeight) && (action.aerialShot = !0),
    hit.hitStop != null && (action.hitStop = hit.hitStop),
    hit.hand && (action.hand = hit.hand),
    hit.overhead && (action.overhead = !0),
    !!landedStrike(battle, c, x, u, o ? 'heavy' : 'hit', 1.46, action, unit) &&
      (c.empower && c.empower--,
      (i.connected = !0),
      n.sidestep && (i.landed = landed),
      r && n.strain && !c.ultimate))
  ) {
    let target = currentTarget(battle, unit)
    target && addPoiseDamage(battle, target, /** @type {number} */ (n.strain), 0.74)
  }
}
/** @param {ComboBook} t
 * @param {Battle} s
 * @param {Fighter} c
 * @param {ComboAction} i
 * @param {ComboMove} n
 * @param {number} e */
function h(t, s, c, i, n, e) {
  for (; !s.result && i.next < n.hits.length && e >= n.hits[i.next].at;) {
    let l = i.next++
    if (n.support) {
      l === 0 && $(s, c, n.support)
      continue
    }
    n.hits[l].power && U(t, s, c, i, n, l)
  }
}
/** @param {ComboBook} t @param {ComboMove} s */
function v(t, s) {
  if (t.id === 'gunner')
    return {
      /** @param {Battle} n @param {Fighter} fighter @param {Projectile} l */
      projectile(n, fighter, l) {
        if (fighter.action?.start === l.start) {
          if (fighter.action.next <= l.index) return
        } else if (!l.impact) {
          if (fighter.clock - l.start < s.hits[l.index].at) return
          ;((l.impact = !0), U(t, n, fighter, l, s, l.index, l))
          return
        }
        fighter.projectile = l.nextShot ?? null
      },
    }
  /** @param {Battle} battle @param {Fighter} fighter @param {Projectile} unit */
  function c(battle, fighter, unit) {
    if (fighter.action?.start === unit.start) {
      fighter.action.next > unit.index && (fighter.projectile = null)
      return
    }
    let a = s.hits[unit.index].at
    if (((unit.time = fighter.clock - unit.start), !unit.impact && unit.time >= a)) {
      let target = currentTarget(battle, unit)
      if (!target) {
        fighter.projectile = null
        return
      }
      ;((unit.impact = {
        x: target.x,
        y: target.y,
        z: target.z,
      }),
        battle.emit('skillAudio', fighter, unit.x, unit.y, unit.z, {
          technique: s.skill.clip,
          contact: unit.index,
          time: unit.time,
        }),
        U(t, battle, fighter, unit, s, unit.index, unit))
    }
    unit.time >= a + 0.32 && (fighter.projectile = null)
  }
  /** @param {Battle} n @param {Fighter} fighter @param {ComboAction} l */
  function i(n, fighter, l) {
    if (l.release === 0 && s.redraw) {
      let { cooldown } = fighter.decks[t.id]
      cooldown[l.id] = Math.min(cooldown[l.id], fighter.clock + s.redraw)
    }
  }
  return {
    onEvade: i,
    projectile: c,
    redraw: s.redraw,
  }
}
/** @template {{ id: string }} SkillSpec
 * @param {ComboBook} t @param {SkillSpec} s */
function rn(t, s) {
  let move = t.moves[s.id],
    protectionDuration = O[/** @type {keyof typeof O} */ (move.support)],
    n = !move.support && (t.id === 'bow' || (s.id !== 'attack' && (t.id === 'staff' || t.id === 'gunner')))
  return validateMove({
    ...s,
    ...(protectionDuration && {
      protectionStart: move.hits[0].at,
      protectionDuration,
    }),
    ...(n && s.id !== 'attack' && v(t, move)),
    begin: /** @param {Battle} e @param {Fighter} l @param {Trigger} a */ (e, l, a) => X(t, s.id, e, l, a),
    /** @param {Battle} e @param {Fighter} actor @param {ComboAction} a @param {number} r @param {PlanarPoint} o */
    step(e, actor, a, r, o) {
      let u = aimPoint(e, actor),
        p = T(t.moves[a.id], a.aerial),
        x = actor.clock - a.start,
        time = p.sourceTime ? p.sourceTime(a, x) : a.offset + x
      ;(turnTowards(actor, u, r * 26),
        _(e, actor, a, u, p, x, o, r),
        p.poseHeight && (actor.y = Math.max(actor.y, p.poseHeight(time))),
        p.flight && (actor.y = p.flight(time, a, actor)),
        setAnimationClip(actor, p.clip, time),
        p.audio.advance(e, actor, a, time),
        n && N(e, actor, a, p, time),
        h(t, e, actor, a, p, time))
    },
  })
}
/** @param {ComboMove} t @param {boolean} s @param {boolean} [c] */
function pn(t, s, c = !1) {
  return {
    clip: t.clip,
    /** @param {Battle} i @param {Fighter} origin @param {LiveUnit} target @param {number} [l] */
    begin(i, origin, target, l = 1) {
      let aerial = origin.y > 0.15 && !!t.air,
        { skill } = T(t, aerial),
        distance = distanceXZ(origin, target)
      return (
        (origin.stride = null),
        {
          technique: skill.clip,
          t: 0,
          next: 0,
          release: 0,
          last: 0,
          aerial,
          y: origin.y,
          aimAtTarget: s || !!skill.shots || !!skill.aimAtTarget,
          bonus: (t.comboBonus ?? 0) * (l - 1),
          reach: t.spacing == null ? Math.max(0, distance - (s ? 10 : 2.2)) : distance - t.spacing,
          dir: yawTo(origin, target),
        }
      )
    },
    /** @param {Battle} battle
     * @param {Fighter} unit
     * @param {ComboUltimate} e
     * @param {number} l
     * @param {LiveUnit} victim */
    advance(battle, unit, e, l, victim) {
      let time = (e.t += l),
        o = T(t, e.aerial),
        u = /** @type {ComboMove['hits'][number]} */ (o.hits.at(-1)).at,
        fraction = easeOutCubic(time / o.hits[0].at)
      for (
        moveWithinArena(battle, unit, e.dir, e.reach * (fraction - e.last)),
          e.last = fraction,
          turnTowards(unit, victim),
          unit.y = e.aerial ? Math.max(1.7, e.y) * (1 - smoothStep01(time / u)) : e.y * (1 - fraction),
          o.flight ? (unit.y = o.flight(time, e, unit)) : o.height && (unit.y += o.height(time)),
          setAnimationClip(unit, o.clip, time),
          o.audio.advance(battle, unit, e, time),
          unit.weapon === 'bow' && N(battle, unit, e, o, time),
          time < u &&
            battle.restrain(victim, {
              x: victim.x,
              z: victim.z,
              time,
              reel: 0.36,
              lead: 0.05,
              cycle: 0.28,
            });
        e.next < o.hits.length && time >= o.hits[e.next].at;
      ) {
        let x = e.next++,
          hit = o.hits[x],
          w = e.next === o.hits.length
        e.overhead = w && !!o.skill.overhead
        let { armor } = victim,
          damage = damageFinisher(battle, victim, e, hit.power + (w ? e.bonus : 0), w)
        damage > 0 && hit.hitStop && applyHitstop(battle, unit, hit.hitStop, victim)
        let z = relativeHeight(unit, victim) + (w ? 0 : 1.3),
          k = c && (s || o.skill.shots?.includes(x))
        battle.emit(w ? 'finish' : k ? 'bolt' : 'cut', unit, victim.x, z, victim.z, {
          weapon: unit.weapon,
          technique: o.skill.clip,
          index: x,
          damage,
          armor,
          overhead: e.overhead,
          impactPower: w ? damage : 0,
        })
      }
      return time >= (o.duration ?? u + 0.45)
    },
  }
}
export { rn as a, pn as b }
