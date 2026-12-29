import {
  circleArea,
  outsideArea,
  frontalArea,
  stripArea,
  inArea,
  validateMove,
  indexMoves,
  advanceCues,
} from './actions.js'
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
var de = ['id', 'name', 'idle', 'delay', 'brains', 'moves', 'stunned', 'caught', 'rest']
function ee(t) {
  for (let r of de) if (t[r] == null) throw new TypeError(`Boss ${t.id ?? '?'} is missing ${r}`)
  let e = indexMoves('Boss ' + t.id, t.moves)
  for (let r of e.values()) if (!r.begin || !r.step) throw new TypeError(`Boss ${t.id} cannot play ${r.id}`)
  return Object.freeze({
    ...t,
    moves: e,
  })
}
function Ce(t) {
  let e = new Map()
  for (let r of t) {
    if (e.has(r.id)) throw new RangeError('Boss defined twice: ' + r.id)
    e.set(r.id, r)
  }
  return e
}
var v = (t, e) => t.content.bosses.get(e.boss)
function Z(t, e, r, n) {
  v(t, e).moves.get(r).begin(t, e, n)
}
function I(t, e, r) {
  v(t, e).moves.get(e.cast.key).step(t, e, e.cast, r)
}
function j(t, e) {
  let { brains: r } = v(t, e)
  return r[t.rules.tier] ?? r.default
}
function Le(t, e, r) {
  j(t, e).step(t, e, r)
}
function me(t, e, r) {
  j(t, e).cancel(t, e, r)
}
function ge(t, e, { boss: r }) {
  let n = t.content.bosses?.get(r)
  if (!n) throw new RangeError('Unknown boss: ' + r)
  let a = n.brains[t.rules.tier] ?? n.brains.default
  if (!a) throw new RangeError(`Boss ${r} has no brain for ${t.rules.tier}`)
  ;(Object.assign(e, {
    boss: r,
    cast: null,
    wake: n.delay,
    finishedAt: 0,
    anchored: !1,
    shelter: !1,
    mind: a.create(t, e),
  }),
    setAnimationClip(e, n.idle, 0, !0))
}
var ke = (t, e) => t.state.units.some((r) => r.ultimate?.target === e.id)
function we(t, e) {
  let { tick: r } = t,
    n = v(t, e),
    a = j(t, e)
  if ((t.flashes.fade(e, r * 7.6), t.result))
    return ((e.trail = 0), (e.dashing = !1), n.rest(t, e, e.clock - e.finishedAt, r))
  if (!t.state.engaged) {
    ;(advanceLoopingClip(e, n.idle, r), (e.wake = e.clock + n.delay))
    return
  }
  if (!ke(t, e)) {
    if (((e.trail = 0), e.stun > 0)) return ((e.stun -= r), n.stunned(e))
    a.step(t, e, r)
  }
}
function te(t, e, r) {
  ;(me(t, e, r),
    (e.cast = null),
    (e.wake = e.clock + r),
    setStun(e, r),
    (e.recoil = null),
    (e.trail = 0),
    (e.y = 0))
}
function ye(t, e, r) {
  ;(e.anchored || ((e.x = r.x), (e.z = r.z)), (e.y = 0), (e.trail = 0), v(t, e).caught(e, r))
}
function xe(t, e) {
  j(t, e).harmed?.(t, e)
}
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
function re(t, e, r) {
  let n = (t ^ Math.imul(e + 1, 2654435761)) >>> 0
  for (let a = 0; a < r.length; a++) n = Math.imul(n ^ r.charCodeAt(a), 16777619) >>> 0
  return (
    (n = Math.imul(n ^ (n >>> 16), 2146121005)),
    (n = Math.imul(n ^ (n >>> 15), 2221713035)),
    (n ^ (n >>> 16)) >>> 0
  )
}
var ze = (t, e, r, n) => re(t, e, r) % n,
  Fe = (t, e, r, n) => n[ze(t, e, r, n.length)],
  ne = (t, e, r) => re(t, e, r) / 4294967296
function ae(t) {
  if (!t.length || t.some((e) => !e.length))
    throw new RangeError('A rotation needs a move list for every phase')
  return Object.freeze({
    create: () => ({
      phase: 1,
      pattern: 0,
    }),
    enter(e, r) {
      return r <= e.phase ? !1 : ((e.phase = Math.min(r, t.length)), (e.pattern = 0), !0)
    },
    next(e) {
      let r = t[e.phase - 1]
      return r[e.pattern++ % r.length]
    },
  })
}
var Ue =
  (t, e = 'brain') =>
  (r) =>
    ne(t, r, e)
function Ve(t) {
  if (typeof t != 'function') throw new TypeError('A weighted choice needs a function that weighs a move')
  return Object.freeze({
    create: () => ({
      draws: 0,
    }),
    next(e, r, n, a) {
      let c = [],
        l = 0
      for (let o of r) {
        let p = t(o, a)
        p > 0 &&
          ((l += p),
          c.push({
            move: o,
            total: l,
          }))
      }
      let i = n(e.draws++) * l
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
  M = L.solid,
  h = (t, e, ...r) =>
    r.map(([n, a]) => ({
      at: n,
      key: a,
      power: t,
      radius: e,
    }))
function Me(t, e) {
  let r = 0,
    n = 0
  for (let a of t) {
    if (e <= a.at) return lerp(n, a.key, (e - r) / (a.at - r))
    ;((r = a.at), (n = a.key))
  }
  return n + (e - r) * 0.94
}
var Oe = (t, e) => Math.min(...e.map((r) => Math.abs(t - r.at)))
function ce(t, e, r, n) {
  let a = r.hits[n.next]
  t.emit('warn', e, n.x, 0.02, n.z, {
    radius: a.radius,
    duration: (a.at - n.t) / n.rate,
  })
}
function je(t) {
  let e = validateMove({
    ...t,
    begin(r, n, { prey: a }) {
      let c = yawTo(n, a),
        l = e.leaps ? Math.min(a.ranged ? 22 : 13, Math.max(0, distanceXZ(a, n) - 1.9)) : 0,
        i = {
          x: n.x + sinAngle(c) * l,
          z: n.z + cosAngle(c) * l,
        },
        o = Math.sqrt(i.x * i.x + i.z * i.z)
      ;(r.rules.ring !== null && o > M && ((i.x *= M / o), (i.z *= M / o)),
        (n.cast = {
          key: e.id,
          rate: n.mind.rage ? 1.22 : 1,
          t: 0,
          next: 0,
          fromX: n.x,
          fromZ: n.z,
          toX: i.x,
          toZ: i.z,
          x: i.x + 1.83 * sinAngle(c),
          z: i.z + 1.83 * cosAngle(c),
        }),
        (n.yaw = c),
        ce(r, n, e, n.cast),
        r.emit(e.leaps ? 'leap' : 'windup', n, n.x, 1, n.z))
    },
    land(r, n, a, c) {
      e.slam && r.emit('slam', n, a.x, 0, a.z)
      let l = frontalArea(a, c.radius)
      for (let i of r.foes(n)) {
        if (!inArea(l, i)) continue
        let o = {
          power: c.power,
          source: n,
          parry: !0,
          clearance: 1.2,
        }
        if (resolveIncomingHit(r, i, o) === 'parried') return
      }
    },
    step(r, n, a, c) {
      a.t += c * a.rate
      let l = a.t
      if ((setAnimationClip(n, e.clip, Me(e.hits, l)), e.leaps)) {
        let o = clamp((l - 0.08) / 1)
        ;((n.x = lerp(a.fromX, a.toX, smoothStep01(o))),
          (n.z = lerp(a.fromZ, a.toZ, smoothStep01(o))),
          (n.y = o * (1 - o) * 10.9))
      }
      n.trail = clamp(1 - Oe(l, e.hits) * 3.7)
      let i = a.next
      ;(advanceCues(r, n, a, e.hits, l, e.land),
        a.next > i && n.cast && a.next < e.hits.length && ce(r, n, e, a),
        n.cast && l >= e.duration && ((n.cast = null), (n.wake = n.clock + (n.mind.rage ? 0.13 : 0.32))))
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
  oe = {
    healthMarks: Object.freeze([0.5]),
    create: () => ({
      pattern: 0,
      rage: !1,
    }),
    cancel(t, e) {
      e.cast && t.emit('cancel', e, e.x, 0, e.z)
    },
    harmed(t, e) {
      e.mind.rage ||
        t.vitality(e) >= oe.healthMarks[0] ||
        ((e.mind.rage = !0), t.emit('rage', e, e.x, 1.4, e.z))
    },
    step(t, e, r) {
      let n = acquireTarget(t, e)
      if (!n) return advanceLoopingClip(e, 'hammer_idle', r)
      if (e.cast) return I(t, e, r)
      let { mind: a } = e,
        c = distanceXZ(n, e)
      turnTowards(e, n, r * 9)
      let l = c > (n.ranged ? 4.35 : 6.5)
      if (e.clock >= e.wake && (c < 3.2 || l)) {
        let i = (a.rage ? ve : ie)[a.pattern++ % ie.length]
        Z(t, e, l ? 'leap' : i, {
          prey: n,
        })
      } else
        c > 2.48
          ? (moveWithinArena(t, e, e.yaw, Math.min(c - 2.25, r * (a.rage ? 4.7 : 3.5))),
            advanceLoopingClip(e, 'hammer_run', r, a.rage ? 1.35 : 1.04))
          : advanceLoopingClip(e, 'hammer_idle', r)
    },
  },
  F = Object.freeze({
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
  Ee = {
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
function he(t, e, r, n, a, c) {
  let { phase: l } = e.mind,
    [{ radius: i, power: o }] = r.hits,
    p = a + c,
    x = {
      id: e.mind.fields++,
      owner: e.id,
      key: r.id,
      type: r.type,
      x: n.x,
      z: n.z,
      radius: i,
      inner: r.type === 'nova' ? 5 - l * 0.55 : 0,
      yaw: 0,
      length: 0,
      power: o,
      start: a,
      impact: p,
      end: p + (r.type === 'wave' ? i / (11 + l) : 0.32),
      fired: !1,
      spent: !1,
      struck: [],
    }
  return (t.state.hazards.push(x), x)
}
function Ae(t, e) {
  if (t.type === 'lane') {
    let r = {
      x: t.x + sinAngle(t.yaw) * t.length,
      z: t.z + cosAngle(t.yaw) * t.length,
    }
    return stripArea(t, r, t.radius * 2)
  }
  return t.type === 'nova'
    ? outsideArea(t, t.inner)
    : t.type === 'wave'
      ? frontalArea(t, (t.radius * (e - t.impact)) / (t.end - t.impact))
      : circleArea(t, t.radius)
}
var le = (t, e) => t.state.hazards.filter((r) => r.owner === e.id)
function D(t, e) {
  let r = e.cast,
    n = r && t.state.hazards.find((c) => c.owner === e.id && c.id === r.field),
    a = !!n && n.type === 'counter' && !n.spent
  ;((e.armor = a ? 0.15 : 1), (e.shelter = !!r && !!J.get(r.key).shelters))
}
function Te(t, e, r) {
  let n = e.clock
  if (r.spent || n < r.impact) return
  let a = F[r.type]
  r.fired ||
    ((r.fired = !0),
    t.emit(r.type === 'brand' ? 'eruption' : 'slam', e, r.x, 0, r.z, {
      radius: 0,
    }))
  let c = Ae(r, n),
    l = !1
  for (let i of t.foes(e)) {
    if (r.struck.includes(i.id)) continue
    let o = inArea(c, i)
    if (r.type === 'wave' && !o) {
      l = !0
      continue
    }
    if ((r.struck.push(i.id), !o)) continue
    let p = {
      power: r.power,
      source: e,
      parry: !!a.parry,
      perfect: r.type === 'counter',
      unavoidable: !!a.clearance || !!a.safeInside,
      clearance: a.clearance ?? null,
    }
    if (resolveIncomingHit(t, i, p) === 'parried') return
  }
  r.spent = !l
}
function C(t, { from: e, target: r }, n) {
  ;((t.x = lerp(e.x, r.x, n)), (t.z = lerp(e.z, r.z, n)))
}
function $e(t) {
  let e = validateMove({
    ...t,
    begin(r, n, { prey: a }) {
      let { mind: c } = n,
        l = n.clock,
        i = distanceXZ(a, n),
        o = a.ranged,
        { type: p } = e,
        [x] = e.hits,
        s = yawTo(n, a)
      n.yaw = s
      let S = o && !!e.chases && i > x.radius,
        U = e.leaps || S ? Math.max(0, i - 1.7) : 0,
        V = F[p].ahead ?? 0,
        _ = {
          x: n.x + U * sinAngle(s),
          z: n.z + U * cosAngle(s),
        },
        se = {
          x: _.x + V * sinAngle(s),
          z: _.z + V * cosAngle(s),
        },
        fe = x.at * (1 - (c.phase - 1) * 0.055),
        w = he(r, n, e, p === 'brand' ? a : se, l, fe)
      if (p === 'lane') {
        ;((w.yaw = s), (w.length = Math.min(25, i + 5.5)))
        let G = n.x * cosAngle(s) - n.z * sinAngle(s),
          ue = n.x * sinAngle(s) + n.z * cosAngle(s),
          K = Math.min(i + 3.3, Math.sqrt(Math.max(0, M * M - G * G)) - ue)
        ;((_.x += K * sinAngle(s)), (_.z += K * cosAngle(s)))
      }
      ;(p === 'brand'
        ? (c.marks.push(l + 0.46, l + 0.92), c.phase === 3 && c.marks.push(l + 1.38))
        : e.scorches?.(c, o, i) && c.marks.push(w.impact - 0.14),
        (n.cast = {
          key: e.id,
          field: w.id,
          start: w.start,
          impact: w.impact,
          from: {
            x: n.x,
            z: n.z,
          },
          target: _,
          chase: S,
        }),
        D(r, n),
        e.herald && r.emit(e.herald, n, n.x, 1, n.z),
        r.emit(e.leaps ? 'leap' : 'windup', n, n.x, 1, n.z))
    },
    step(r, n, a) {
      let { start: c, impact: l } = a,
        i = clamp((n.clock - c) / (l - c)),
        o = n.clock - l
      n.trail = clamp(1 - Math.abs(o) * 3.9)
      let p = e.approach ? e.approach(n, a, i, o) : i
      ;(p !== null && setAnimationClip(n, e.clip, lerp(e.offset ?? 0, e.hits[0].key, p) + Math.max(0, o)),
        !(n.clock < l + e.recover) &&
          ((n.cast = null), (n.wake = n.clock + (n.mind.remaining.length ? 0 : 0.76 - n.mind.phase * 0.16))))
    },
  })
  return e
}
var J = indexMoves(
    'The Hard Warden',
    [
      {
        id: 'plunge',
        type: 'strike',
        clip: 'hammer_jump_attack',
        hits: h(57, 3.35, [0.91, 0.267]),
        recover: 0.32,
        leaps: !0,
        scorches: (t, e, r) => t.phase >= 2 || (e && r > 7.8),
        approach(t, e, r) {
          return (C(t, e, smoothStep01(r)), (t.y = r * (1 - r) * 11.2), r)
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
        approach(t, e, r) {
          return r < 0.58
            ? (setAnimationClip(t, 'hammer_guard_all', r * 1.4), null)
            : (e.chase && C(t, e, smoothStep01((r - 0.58) / 0.42)), (r - 0.58) / 0.42)
        },
      },
      {
        id: 'rush',
        type: 'lane',
        clip: 'hammer_attack_basic_a',
        hits: h(58, 1.53, [0.73, 0.25]),
        recover: 0.38,
        approach(t, e, r, n) {
          return (
            C(t, e, smoothStep01(n / 0.26)),
            n >= 0 ? r : (setAnimationClip(t, 'hammer_sprint', r * 0.5), null)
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
    ].map($e),
  ),
  Re = J.get('pyre')
function He(t, e, r) {
  let { mind: n } = e,
    a = t.vitality(e),
    c = 1 + pe.healthMarks.filter((i) => a <= i).length
  W.enter(n, c) && ((n.remaining.length = 0), (n.rage = !0), t.emit('rage', e, e.x, 1.4, e.z))
  let l = distanceXZ(r, e)
  if (!n.remaining.length) {
    let i = W.next(n)
    ;(l > 5 && (i === 'cleave' || i === 'fault') && n.remaining.push('plunge'), n.remaining.push(...Ee[i]))
  }
  return r.ranged && n.remaining[0] === 'eclipse' && l > 10 ? 'plunge' : n.remaining.shift()
}
function Xe(t, e) {
  let { hazards: r } = t.state
  for (let n = r.length - 1; n >= 0; n--) r[n].owner === e.id && r.splice(n, 1)
}
var pe = {
    healthMarks: Object.freeze([2 / 3, 1 / 3]),
    create: () => ({
      ...W.create(),
      rage: !1,
      remaining: [],
      marks: [],
      fields: 0,
    }),
    cancel(t, e) {
      ;((e.mind.remaining.length = e.mind.marks.length = 0), Xe(t, e), (e.cast = null), D(t, e))
    },
    step(t, e, r) {
      let n = acquireTarget(t, e)
      if (!n) return advanceLoopingClip(e, 'hammer_idle', r)
      let { mind: a } = e,
        c = e.clock
      if (!e.cast && c >= e.wake) {
        let i = He(t, e, n),
          o = n.ranged && distanceXZ(n, e) > 6 && Be.includes(i)
        Z(t, e, o ? 'rush' : i, {
          prey: n,
        })
      }
      ;(e.cast
        ? I(t, e, r)
        : (turnTowards(e, n, r * 12),
          distanceXZ(n, e) > 2.37
            ? (moveWithinArena(t, e, e.yaw, r * (4.5 + a.phase * 0.42)),
              advanceLoopingClip(e, 'hammer_run', r, 1.35))
            : advanceLoopingClip(e, 'hammer_idle', r)),
        a.marks.length && c >= a.marks[0] && he(t, e, Re, n, a.marks.shift(), 0.85))
      let l = le(t, e)
      for (let i = l.length - 1; i >= 0; i--) {
        let o = l[i]
        if ((Te(t, e, o), !le(t, e).length)) break
        c >= o.end && t.state.hazards.splice(t.state.hazards.indexOf(o), 1)
      }
      D(t, e)
    },
  },
  at = ee({
    id: 'warden',
    name: 'Cinder Warden',
    idle: 'hammer_idle',
    delay: 1.25,
    brains: {
      easy: oe,
      hard: pe,
    },
    hazards: F,
    moves: [...qe, ...J.values()],
    stunned(t) {
      setAnimationClip(t, 'hammer_dmg_l_big', t.stunLength ? 1.03 * (1 - t.stun / t.stunLength) : 0)
    },
    caught(t, { time: e, reel: r, lead: n, cycle: a }) {
      let c = e < r
      setAnimationClip(t, c ? 'hammer_dmg_l_big' : 'hammer_dmg_f', c ? e + n : (e - r) % a)
    },
    rest(t, e, r, n) {
      if (t.result !== '胜利') return advanceLoopingClip(e, 'hammer_idle', n)
      let a = r >= 1.57
      setAnimationClip(e, a ? 'hammer_die_loop' : 'hammer_die', a ? r - 1.57 : r * 0.92, a)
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
