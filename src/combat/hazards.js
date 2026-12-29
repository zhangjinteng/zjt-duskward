import {
  circleArea,
  outsideArea,
  frontalArea,
  stripArea,
  inArea,
} from './actions.js'
import { sinAngle, cosAngle, ha as resolveIncomingHit, distanceXZ } from './unit.js'
function z(e, n) {
  let a = Math.min(1, distanceXZ(e, n) / e.radius)
  return e.impact + (e.end - e.impact) * a
}
var threatInfo = Object.freeze({
  strike: {
    name: '锤落',
    parry: !0,
    labels: {
      kick: 'Front Kick',
      rising: 'Rising Strike',
      breaker: 'Breaker Combo',
      charge: 'Charging Slam',
      backstep: 'Backstep Combo',
      rush: 'Running Strike',
      spin: 'Spinning Finish',
      whirlwind: 'Whirlwind',
      pursuit: 'Double Advance',
    },
  },
  counter: {
    name: '反击',
    parry: !0,
  },
  lane: {
    name: '地裂',
  },
  brand: {
    name: '喷发',
  },
  wave: {
    name: '冲击波',
    clearance: 0.62,
    arrival: z,
  },
  nova: {
    name: '火山口',
    safeInside: !0,
    labels: {
      refuge: 'Safe Circle',
    },
  },
  vent: {
    name: '逆火',
  },
})
function createHazard(e, n, a, r, i, t, c, p, o) {
  let s = {
    id: n.mind.serial++,
    owner: n.id,
    key: a.key,
    volcanic: !0,
    clock: n.clock,
    type: r,
    x: i.x,
    z: i.z,
    radius: t,
    power: Math.round(c * n.mind.force),
    start: n.clock,
    impact: p,
    end: p + 0.38,
    fired: !1,
    spent: !1,
    ...o,
  }
  return (e.state.hazards.push(s), s)
}
function S(e, n) {
  if (e.type === 'lane') {
    let a = {
      x: e.x + sinAngle(e.yaw) * e.length,
      z: e.z + cosAngle(e.yaw) * e.length,
    }
    return stripArea(e, a, 2 * e.radius)
  }
  return e.type === 'nova'
    ? outsideArea(e, e.inner)
    : e.type === 'wave'
      ? frontalArea(e, (e.radius * (n - e.impact)) / (e.end - e.impact))
      : circleArea(e, e.radius)
}
function C(e, n, a) {
  let r = Math.round(e.capacity(n) * 0.065)
  ;(e.harm(n, r),
    !e.result &&
      ((n.poise = 0),
      e.flashes.set(n, 1),
      e.emit('heavy', n, n.x, 1.15, n.z),
      e.emit('overload', n, a.x, 0, a.z, {
        amount: r,
      }),
      e.interrupt(n, 1.85)))
}
function j(e, n, a) {
  let { id: r, key: i, type: t, radius: c, inner: p = 0, impact: o, end: s, strike: v = 0 } = n,
    l = []
  if (t === 'lane')
    for (let u of e)
      u.type !== t ||
        u.owner !== n.owner ||
        u.impact !== o ||
        l.push({
          x: u.x,
          z: u.z,
          length: u.length,
          yaw: u.yaw,
        })
  return {
    id: r,
    key: i,
    type: t,
    radius: c,
    inner: p,
    yaw: a,
    strike: v,
    swing: !!n.swing,
    duration: s - o,
    lanes: l,
  }
}
function F(e, n, a, r) {
  let i = r.type === 'wave'
  if (!r.fired && ((r.fired = !0), !r.silent)) {
    let p = r.type === 'brand' || r.type === 'lane' || r.type === 'vent' ? 'eruption' : 'slam',
      o = r.origin ?? r
    e.emit(p, n, o.x, 0, o.z, {
      cinder: j(e.state.hazards, r, n.yaw),
    })
  }
  let t = inArea(S(r, n.clock), a)
  if (i && !t) return
  if (((r.spent = !0), r.baited && !t)) return C(e, n, r)
  if (!t) return
  let c = threatInfo[r.type]
  resolveIncomingHit(e, a, {
    source: n,
    power: r.power,
    parry: !!c.parry,
    perfect: r.type === 'counter',
    unavoidable: i || !!c.safeInside,
    clearance: c.clearance ?? null,
  })
}
function updateHazards(e, n, a) {
  let r = e.state.hazards
  for (let i = r.length - 1; i >= 0; i--) {
    let t = r[i]
    if (t.owner === n.id) {
      if (n.clock >= t.end) {
        r.splice(i, 1)
        continue
      }
      if (
        ((t.clock = n.clock),
        !t.spent &&
          (t.key === 'refuge' && ((t.heroX = a.x), (t.heroZ = a.z)),
          t.type === 'brand' &&
            (n.clock < t.lock && ((t.x = a.x), (t.z = a.z)), (t.baited = distanceXZ(t, n) < t.radius)),
          n.clock >= t.impact && F(e, n, a, t),
          n.stun > 0 || e.result))
      )
        return
    }
  }
}
function removeHazards(e, n) {
  let a = e.state.hazards
  for (let r = a.length - 1; r >= 0; r--) a[r].owner === n.id && a.splice(r, 1)
}
var whirlwindMotion = Object.freeze({
    move: 'whirlwind',
    clip: 'hammer_skill_j_end_attack_all',
    contact: 0.7,
    seconds: 0.75,
    maxStride: 4.1,
    support: 0.13,
    height: 0.42,
    tuck: 0.32,
    compression: 0.14,
  }),
  hammerMotion = Object.freeze({
    idle: 'hammer_idle',
    clip: 'hammer_jog_fwd',
    left: 'hammer_turn_idle_l90',
    right: 'hammer_turn_idle_r90',
    turnSeconds: 0.7,
    pivot: whirlwindMotion,
    seconds: 0.9667,
    start: 0.54,
    distanceMm: [
      0, 60, 120, 210, 351, 463, 570, 673, 774, 869, 959, 1048, 1141, 1302, 1472, 1642, 1812, 1917, 2022,
      2127, 2232, 2318, 2446, 2588, 2708, 2821, 2929, 3033, 3126, 3204, 3286, 3377, 3519, 3660, 3793, 3952,
      4057, 4162, 4267, 4372,
    ].map((e) => e * 1.25),
  })
export {
  threatInfo,
  createHazard,
  updateHazards,
  removeHazards,
  whirlwindMotion,
  hammerMotion,
}
