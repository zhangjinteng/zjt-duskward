import {
  A as V,
  B as x,
  C as $,
  D as m,
  E as Ge,
  G as Ne,
  H as pe,
  J as Z,
  b as qe,
  e as se,
  f as ce,
  i as de,
  j as Y,
  k as He,
  m as he,
  n as le,
  o as g,
  p as O,
  q as c,
  r as F,
  s as B,
  t as _,
  u as W,
  w as b,
  x as j,
  y as T,
  z as C,
} from '../animation/lion.js'
import { m as Ee } from './moves.js'
import { frontalArea, stripArea, sectorArea, inArea, moveSlug } from './actions.js'
import {
  clampToRing,
  b as TAU,
  sinAngle,
  cosAngle,
  atan2Angle,
  asinAngle,
  acosAngle,
  expScalar,
  square,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  distanceXZ,
  yawTo,
  moveWithinRadius,
} from './unit.js'
var Q = (t, e) => t.roles.includes(e)
function createPlayerRead() {
  return {
    retreat: 0,
    orbit: 0,
    plant: 0,
    volley: 0,
    air: 0,
    evade: 0,
    last: null,
  }
}
function updatePlayerRead(t, e) {
  let { read: n, velocity: r, boss: a, player: i, battle: o } = t,
    s = yawTo(a, i),
    d = sinAngle(s),
    p = cosAngle(s),
    u = r.x * d + r.z * p,
    w = r.x * p - r.z * d,
    v = 1 - expScalar(-e * 1.9)
  ;((n.retreat += (clamp(u / 4) - n.retreat) * v),
    (n.orbit += (clamp(w / 4, -1, 1) - n.orbit) * v),
    (n.plant += (clamp(1 - lengthXZ(r.x, r.z) / 2.4) - n.plant) * v),
    (n.air += (+(i.y > 0.26) - n.air) * v),
    (n.volley += (+(!!o.kit.ranged && !!o.attack && !i.dashing && o.attack.id !== 'hurt') - n.volley) * v),
    (n.evade *= expScalar(-e * 0.36)),
    n.last !== o.attack &&
      ((n.last = o.attack),
      (n.last?.id === 'roll' || n.last?.id === 'dash') && (n.evade = clamp(n.evade + 0.78))))
}
function Ke(t, e) {
  let { radius: n } = t.arena
  if (!t.integrated || !t.read) return 1
  let { boss: r, player: a, read: i, hard: o } = t,
    s = distanceXZ(r, a),
    d = clamp((lengthXZ(a.x, a.z) - n + 4.7) / 3.8),
    p = clamp((s - 4.3) / 4.8),
    u = Math.max(i.retreat, i.volley * 0.8, p),
    w = Q(e, 'displacement'),
    v = 1
  return (
    Q(e, 'intercept') && (v += u * (1.25 + p * 1.8)),
    w && (v *= 0.34 + p * 1.68 + clamp(i.retreat)),
    Q(e, 'close') && (v += 2.45 * (1 - p)),
    Q(e, 'sweep') && (v += 3.5 * Math.abs(i.orbit) + d * 0.89),
    Q(e, 'trap') && (v += 1.92 * i.plant + d * 0.71 + i.evade * 1.84),
    e.response === 'jump' && (v *= 1 - i.air * 0.8),
    w && t.history[0] && Q(t.history[0], 'displacement') && (v *= 0.34),
    o ? v : 1 + (v - 1) * 0.67
  )
}
var Je = (t, e) => (e.reach ? 1.21 : 0.76),
  Me = ({ rear: t, gap: e }) => (t ? 0.85 : e < 3.81 ? 2.91 : 1.45),
  Ye = ({ rear: t }) => (t ? 4.4 : 0.47),
  ge = ({ fleeing: t, gap: e }) => (t ? 3.25 : e > 6 ? 1.85 : 0.35),
  Ve = ({ gap: t }) => (t > 18 ? 2.09 : 0.52),
  ee = ({ gap: t }) => (t < 4.71 ? 2.16 : 0.76),
  te = ({ rear: t }) => (t ? 0.34 : 1.29),
  ne = ({ gap: t }) => (t > 8 ? 1.35 : 0.57),
  Ze = ({ radial: t, arena: { radius: e } }) => (t > e * 0.4 && t < e * 0.8 ? 1.57 : 0.25),
  be = ({ fleeing: t }) => (t ? 1.82 : 0.84),
  Qe = ({ radial: t, arena: e }) => (t > e.radius * 0.61 ? 2.16 : 0.66),
  Ue = ({ gap: t, boss: e, player: n, arena: r }) =>
    r.gates.some((a) => $(m(e, a, r.shelter), n)) ? 2.42 : t < 4.85 ? 1.43 : 0
var ft = {
    id: 2,
    seizes: 'any',
    forecast: 0.46,
    family: 'paws',
    motion: 'lock02',
    roles: ['close'],
    name: 'Vice',
    shape: 'box',
    response: 'sidestep',
    reach: 7.34,
    frame: 18,
    wind: 0.73,
    active: 0.18,
    hit: 55,
    recovery: 1.18,
    step({ boss: t, arena: e }, n) {
      let r = smoothStep01((n.winding - 0.5) / 0.5)
      ;(W(t, n.origin, F(e, c(n.origin, n.direction, 2.81)), r),
        T(n, c(n.origin, n.direction, 0.76), n.direction, n.reach - 0.76, 2.64))
    },
  },
  ut = {
    id: 3,
    launches: !0,
    forecast: 0.54,
    family: 'paws',
    motion: 'lock03',
    roles: ['close'],
    weight: Me,
    name: 'Horn Hook',
    shape: 'flank',
    response: 'cross',
    reach: 8.8,
    frame: 25,
    wind: 0.91,
    active: 0.21,
    hit: 73,
    recovery: 1.16,
    setup(t, e) {
      e.facing = e.direction - 0.35
    },
    step(t, e) {
      b(e, e.origin, 0.64, e.reach, e.direction, 1.24)
      let n = c(e.origin, e.facing, 2.65, 0.93)
      x(e, 'shard', n, 0.4 + 3.16 * smoothStep01(e.progress), 0.53)
    },
  },
  wt = {
    id: 4,
    forecast: 0.83,
    family: 'paws',
    motion: 'lock04',
    roles: ['sweep', 'close'],
    weight: Me,
    name: 'Shoulder Roll',
    shape: 'flank',
    response: 'cross',
    reach: 10.28,
    frame: 14,
    endFrame: 41,
    wind: 0.81,
    active: 0.93,
    hit: 79,
    recovery: 1.03,
    setup(t, e) {
      ;((e.facing = e.direction - O), (e.end = F(t.arena, c(e.origin, e.direction, e.reach - 1.1))))
    },
    step({ boss: t }, e) {
      let n = smoothStep01(e.progress)
      ;(W(t, e.origin, e.end, n),
        (t.y = -0.32 * square(sinAngle(n * Math.PI * 2)) + 0.21 * sinAngle(Math.PI * n)))
      let r = c(t, e.direction, 0.15)
      ;(C(e, c(e.origin, e.direction, 0.2), c(e.end, e.direction, 1.1), 3.6, 'high', !1),
        e.live && T(e, c(r, e.direction, -1.12), e.direction, 2.55, 3.6))
    },
  },
  yt = {
    id: 5,
    channel: !0,
    forecast: 0.38,
    family: 'paws',
    motion: 'lock05',
    roles: ['sweep', 'close'],
    name: 'Furrows',
    shape: 'fork',
    response: 'gap',
    reach: 11.2,
    frame: 23,
    endFrame: 33,
    wind: 0.86,
    active: 0.52,
    hit: 56,
    recovery: 0.97,
    setup(t, e) {
      e.facing = e.direction + e.side * asinAngle(1.59 / Math.max(2.5, distanceXZ(e.origin, e.target)))
    },
    step(t, e) {
      for (let n of [-1, 1]) {
        let r = c(e.origin, e.facing, 1, 2.3 * n),
          a = e.reach - 1,
          i = c(r, e.facing, (1 - e.progress) * a)
        ;(T(e, r, e.facing, a, 1.86, 'high', !1),
          e.live && T(e, c(i, e.facing, -1.34), e.facing, 2.68, 1.86),
          x(e, 'rock', i, 0.04 + 0.49 * sinAngle(e.progress * Math.PI), 0.81))
      }
    },
  },
  vt = {
    id: 6,
    family: 'paws',
    motion: 'lock06',
    roles: ['close'],
    punishesRear: !0,
    weight: Ye,
    name: 'Mule Kick',
    shape: 'fork',
    response: 'close',
    reach: 8.45,
    frame: 19,
    wind: 0.81,
    active: 0.15,
    hit: 76,
    recovery: 1.24,
    setup(t, e) {
      e.facing = e.direction + Math.PI + 0.33 * e.side
    },
    step(t, e) {
      for (let n of [-1, 1]) {
        let r = e.facing - Math.PI,
          a = c(e.origin, r, 1.05, n * 0.38)
        ;(b(e, a, 0, e.reach - 1.05, r + n * 0.23, 0.54), T(e, a, r + n * 0.23, 2.85, 0.78))
      }
    },
  },
  kt = {
    id: 7,
    guardWithin: 4.05,
    afoot: !0,
    forecast: 0.95,
    family: 'hunt',
    motion: 'lock07',
    roles: ['intercept', 'displacement'],
    weight: ge,
    name: 'Headlong',
    shape: 'rush',
    response: 'guard',
    reach: 32,
    frame: 14,
    endFrame: 52,
    wind: 0.81,
    active: 0.48,
    hit: 81,
    recovery: 1.19,
    setup(t, e) {
      ;((e.end = F(t.arena, c(e.target, e.direction, 4.49))), (e.active += distanceXZ(e.origin, e.end) / 15))
    },
    step({ boss: t }, e) {
      let n = e.progress
      W(t, e.origin, e.end, smoothStep01(n))
      let r = c(t, e.direction, 1.63)
      ;(C(e, e.origin, c(e.end, e.direction, 4.66), 3.03, 'gold', !1),
        e.live && j(e, r, 3.03, 'gold'),
        x(e, 'shard', r, 2.04, 0.48))
    },
  },
  xt = {
    id: 10,
    afoot: !0,
    family: 'hunt',
    motion: 'lock10',
    roles: ['intercept', 'displacement'],
    weight: ge,
    name: 'Cutoff',
    shape: 'hook',
    response: 'brake',
    reach: 23,
    frame: 30,
    endFrame: 56,
    wind: 0.93,
    active: 0.71,
    hit: 64,
    recovery: 0.97,
    setup({ velocity: t, arena: e }, n) {
      let r = t && lengthXZ(t.x, t.z) > 1.1 ? atan2Angle(t.x, t.z) : n.direction,
        a = t ? clamp(lengthXZ(t.x, t.z) * 0.93, 0, 5.63) : 0,
        i = F(e, c(n.target, r, a), 1.9),
        o = yawTo(n.origin, i)
      ;((n.hook = F(e, c(i, o, -2.9, 0.13), 2.9)),
        (n.angle = o - O),
        (n.runup = c(n.hook, n.angle, 2.9)),
        (n.facing = yawTo(n.origin, n.runup)),
        (n.wind += distanceXZ(n.origin, n.runup) / 17))
    },
    step({ boss: t }, e) {
      let n = e.angle + 1.92 * e.progress,
        r = c(e.hook, n, 2.9)
      ;(W(t, e.origin, r, clamp((e.elapsed - 0.39) / (e.wind - 0.39))),
        (t.yaw += shortestAngleDelta(t.yaw, n + O) * smoothStep01((e.winding - 0.5) / 0.5)),
        b(e, e.hook, 0.15, 5.65, e.angle + 0.96, 1.82, 'high', !1),
        e.live && j(e, r, 2.75))
    },
  },
  Mt = {
    id: 11,
    forecast: 1.03,
    family: 'hunt',
    motion: 'lock11',
    roles: ['intercept', 'displacement'],
    weight: ge,
    name: 'Overrun',
    shape: 'fan',
    response: 'sidestep',
    reach: 21,
    frame: 46,
    endFrame: 55,
    wind: 1.64,
    active: 0.39,
    hit: 72,
    recovery: 1.21,
    setup(t, e) {
      let { radius: n } = t.arena,
        r = c(e.target, e.direction, 3.34),
        a = distanceXZ(r, g) > n - 0.84
      ;((e.end = F(t.arena, a ? c(e.target, e.direction, 0, 3.35 * e.side) : r)),
        distanceXZ(e.end, e.target) < 1.51 &&
          (e.end = F(t.arena, c(e.target, e.direction, 0, -3.35 * e.side))),
        (e.facing = yawTo(e.origin, e.end)),
        (e.brake = yawTo(e.end, e.target)),
        (e.wind += Math.max(0, distanceXZ(e.origin, e.end) - 11) / 16))
    },
    step({ boss: t }, e) {
      let n = (e.wind * 20) / 46
      ;((e.flight = e.elapsed > n && e.elapsed < e.wind),
        W(t, e.origin, e.end, (e.elapsed - n) / (e.wind - n), 3.14))
      let r = clamp((e.elapsed - n) / (e.wind - n))
      ;((t.yaw += shortestAngleDelta(t.yaw, e.brake) * smoothStep01((r - 0.19) / 0.81)),
        e.elapsed >= e.wind && Object.assign(t, c(e.end, e.brake, smoothStep01(e.progress) * 0.51)),
        j(e, e.end, 1.3, 'safe'),
        b(e, e.end, 1.3, 9.8, e.brake, 1.39))
    },
  },
  bt = {
    id: 12,
    forecast: 1.27,
    family: 'hunt',
    motion: 'lock12',
    roles: ['intercept', 'displacement'],
    weight: Ve,
    name: 'Burrow',
    shape: 'seam',
    response: 'sidestep',
    reach: 0,
    frame: 54,
    endFrame: 63,
    wind: 1.95,
    active: 0.33,
    hit: 82,
    recovery: 1.28,
    setup(t, e) {
      ;((e.end = F(
        t.arena,
        {
          ...e.target,
        },
        1.08,
      )),
        (e.wind += Math.max(0, distanceXZ(e.origin, e.end) - 14) / 24))
    },
    step({ boss: t }, e) {
      let n = t.motionTime * 24,
        r = clamp((n - 22) / 21)
      ;(W(t, e.origin, e.end, r),
        (t.y =
          -4.19 * (smoothStep01((n - 13) / 15) - smoothStep01((n - 43) / 16)) +
          0.31 * sinAngle(e.progress * Math.PI)))
      let a = distanceXZ(e.origin, e.end)
      T(e, e.origin, e.direction, a, 0.36, 'guide')
      for (let i = 0; i < 5; i++) {
        let o = clamp(r - (0.52 * i) / Math.max(a, 1))
        x(e, 'rock', c(e.origin, e.direction, a * o), lerp(0.14, -0.19, i / 4), 0.49)
      }
      j(e, e.end, 7.75)
    },
  },
  Xe = [ft, ut, wt, yt, vt, kt, xt, Mt, bt]
var zt = {
    id: 14,
    detached: !0,
    pursuitDelay: 0.42,
    family: 'tail',
    motion: 'lock14',
    roles: ['sweep', 'trap', 'close'],
    punishesRear: !0,
    faceAfter: 0.31,
    weight: ee,
    name: 'Snare',
    shape: 'loop',
    response: 'gap',
    reach: 12.15,
    frame: 20,
    endFrame: 40,
    wind: 0.86,
    active: 0.91,
    hit: 55,
    recovery: 1.02,
    setup(t, e) {
      let { radius: n } = t.arena
      e.mouth = distanceXZ(e.target, g) > n - 5 ? yawTo(e.target, g) : e.direction
    },
    step(t, e) {
      let n = lerp(6.87, 0.08, e.progress),
        r = 0.44 * (1 - smoothStep01((e.progress - 0.58) / 0.34))
      ;(b(e, e.target, Math.max(0, n - 0.91), n + 0.91, e.mouth + Math.PI, Math.PI - r),
        x(e, 'shard', c(e.target, e.mouth + r, n), 0.5, 0.62),
        x(e, 'shard', c(e.target, e.mouth - r, n), 0.5, 0.62))
    },
  },
  Tt = {
    id: 16,
    detached: !0,
    forecast: 0.67,
    family: 'tail',
    motion: 'lock16',
    roles: ['trap'],
    faceAfter: 0.31,
    name: 'Skewer',
    shape: 'dot',
    response: 'guard',
    reach: 12.75,
    frame: 23,
    wind: 0.87,
    active: 0.16,
    hit: 74,
    recovery: 1.04,
    step(t, e) {
      ;(j(e, e.target, 4.24, 'gold'),
        x(e, 'shard', e.target, 0.59 + 5.17 * (1 - smoothStep01((e.winding - 0.68) / 0.32)), 1.13))
    },
  },
  At = {
    id: 17,
    detached: !0,
    forecast: 0.87,
    family: 'tail',
    motion: 'lock17',
    roles: ['intercept'],
    faceAfter: 0.31,
    name: 'Stone Skip',
    shape: 'roll',
    response: 'cross',
    reach: 28,
    frame: 21,
    endFrame: 43,
    wind: 0.95,
    active: 0.47,
    hit: 54,
    recovery: 0.95,
    setup(t, e) {
      ;((e.end = F(
        t.arena,
        c(e.origin, e.direction, Math.max(4.5, distanceXZ(e.origin, e.target) - 1.8)),
        0.41,
      )),
        (e.active += distanceXZ(e.origin, e.end) / 19))
    },
    step(t, e) {
      let n = clamp(e.progress / 0.84)
      ;((e.rise = smoothStep01((e.winding - 0.58) / 0.42)), (e.flight = n))
      let r = c(e.origin, yawTo(e.origin, e.end), distanceXZ(e.origin, e.end) * n)
      if (n < 1) {
        C(e, r, e.end, 2.16, 'high', !1)
        let a = smoothStep01((n - 0.78) / 0.22),
          i = lerp(1.08 + 0.25 * sinAngle(2 * Math.PI * n), 0.39, a)
        ;(x(e, 'rock', r, e.rise * i - 0.18, 2.16), e.live && j(e, r, 2.16))
      }
      if ((b(e, e.end, 0, 9.6, e.direction, 1.32, 'high', n >= 1), n >= 1))
        for (let a = -4; a <= 4; a++) {
          let i = c(e.end, e.direction + a * 0.33, (9.6 * (e.progress - 0.84)) / 0.16)
          x(e, 'rock', i, 1.07, 0.39)
        }
    },
  },
  St = {
    id: 18,
    detached: !0,
    forecast: 0.88,
    family: 'tail',
    motion: 'lock18',
    roles: ['intercept', 'trap'],
    faceAfter: 0.31,
    name: 'Fault Line',
    shape: 'seam',
    response: 'sidestep',
    reach: 34,
    frame: 25,
    endFrame: 47,
    wind: 0.91,
    active: 0.77,
    hit: 77,
    recovery: 1.08,
    setup(t, e) {
      ;((e.length = Math.min(44, distanceXZ(e.origin, e.target) + 10)),
        (e.active += e.length / 22),
        (e.count = Math.ceil(e.length / 2.2)))
    },
    step(t, e) {
      let n = e.length / e.count
      for (let r = 0; r < e.count; r++) {
        let a = (e.progress * (e.count + 2) - r) / 3
        if (a >= 1) continue
        let i = c(e.origin, e.direction, r * n),
          o = T(e, i, e.direction, n, 3.8, 'high', e.live && a >= 0)
        o.rise = o.active ? sinAngle(Math.PI * a) : 0
      }
    },
  },
  Ft = {
    id: 19,
    detached: !0,
    forecast: 0.77,
    family: 'mane',
    motion: 'lock19',
    roles: ['sweep'],
    faceAfter: 0.31,
    name: 'Broadside',
    shape: 'rays',
    response: 'gap',
    reach: 32,
    frame: 24,
    endFrame: 40,
    wind: 0.89,
    active: 1.49,
    hit: 57,
    recovery: 0.87,
    setup(t, e) {
      e.facing = e.direction + 0.76 * e.side
    },
    step(t, e) {
      for (let n = -4; n <= 4; n++) {
        let r = e.direction + n * 0.28,
          a = c(e.origin, r, 1.01 + e.progress * 37)
        ;(e.live ? T(e, c(a, r, -1.36), r, 2.18, 0.96) : T(e, e.origin, r, 38, 0.96, 'high', !1),
          x(e, 'shard', a, 1.24 + n * 0.15, 0.71, r))
      }
    },
  },
  Pt = {
    id: 20,
    family: 'mane',
    motion: 'lock20',
    roles: ['trap', 'close'],
    weight: te,
    name: 'Inhale',
    shape: 'pull',
    response: 'sidestep',
    reach: 13.1,
    frame: 42,
    wind: 1.6,
    active: 0.14,
    hit: 82,
    recovery: 1.25,
    step({ player: t, arena: e }, n, r) {
      let { radius: a } = e,
        i = T(n, n.origin, n.direction, n.reach + 1, 4.5, 'guide')
      if (!n.live && inArea(i.area, t) && !t.dashing) {
        let o = B(n.origin, n.direction, t),
          s = Math.min(Math.max(0, o - 1.66), r * 6.4 * smoothStep01(n.winding * 3))
        ;(Object.assign(t, c(t, n.direction, -s)), clampToRing(t, a))
      }
      T(n, c(n.origin, n.direction, 0.64), n.direction, 7.61, 3.54)
    },
  },
  Rt = {
    id: 21,
    detached: !0,
    forecast: 0.56,
    family: 'mane',
    motion: 'lock21',
    roles: ['intercept'],
    weight: te,
    name: 'Thunderhead',
    shape: 'fan',
    response: 'evade',
    reach: 18.1,
    frame: 28,
    endFrame: 41,
    wind: 0.92,
    active: 0.82,
    hit: 84,
    recovery: 1.35,
    setup(t, e) {
      e.wind += Math.max(0, distanceXZ(e.origin, e.target) - 3.31) * 0.079
    },
    step(t, e) {
      let n = e.progress * e.reach
      e.live
        ? b(e, e.origin, Math.max(1.63, n - 1.91), Math.max(1.63, n + 1.91), e.direction, 1.31)
        : b(e, e.origin, 1.63, e.reach, e.direction, 1.31)
    },
  },
  Ot = {
    id: 22,
    detached: !0,
    family: 'mane',
    motion: 'lock22',
    roles: ['sweep', 'close'],
    punishesRear: !0,
    faceAfter: 0.31,
    weight: ee,
    name: 'Molt',
    shape: 'shell',
    response: 'cross',
    reach: 15.7,
    frame: 18,
    endFrame: 36,
    wind: 0.91,
    active: 0.72,
    hit: 51,
    recovery: 0.88,
    setup(t, e) {
      e.facing = e.direction + e.side * 1.17
    },
    step(t, e) {
      let n = lerp(1, e.reach, e.progress)
      b(e, e.origin, Math.max(0, n - 1.04), e.live ? n + 1.04 : e.reach, e.facing + Math.PI, Math.PI - 0.49)
    },
  },
  jt = {
    id: 23,
    alwaysPerfect: !0,
    detached: !0,
    forecast: 1.06,
    family: 'mane',
    motion: 'lock23',
    roles: ['trap'],
    faceAfter: 0.31,
    name: 'Falling Leaf',
    shape: 'dot',
    response: 'guard',
    reach: 0,
    frame: 50,
    wind: 1.72,
    active: 0.17,
    hit: 72,
    recovery: 0.95,
    step(t, e) {
      let n = smoothStep01((e.winding - 0.79) / 0.21),
        r = sinAngle(Math.min(1, e.winding / 0.79) * Math.PI * 4),
        a = c(e.target, e.direction, 0, (1 - n) * r * 0.89)
      ;(x(e, 'shard', a, 0.4 + (1 - n) * (6.63 - e.winding * 2.15), 1.38, e.direction + r * 0.83),
        b(e, e.target, 0, 6.1, 0, Math.PI, 'gold'))
    },
  },
  It = {
    id: 24,
    roll: 'tested',
    rollToward: 'axis',
    detached: !0,
    pursuitDelay: 0.46,
    family: 'mane',
    motion: 'lock24',
    roles: ['intercept', 'sweep'],
    faceAfter: 0.31,
    weight: ne,
    name: 'Red Wind',
    shape: 'wall',
    response: 'gap',
    reach: 0,
    frame: 24,
    endFrame: 49,
    wind: 0.96,
    active: 2.24,
    hit: 78,
    recovery: 1.03,
    setup(t, e) {
      ;((e.axis = yawTo(g, e.target) + e.side * O), (e.offset = B(g, e.axis + O, e.target)))
    },
    step(t, e) {
      let { radius: n } = t.arena,
        r = e.progress,
        a = c(g, e.axis, lerp(-n, n, r)),
        i = 2.13,
        o = clamp(e.offset + 4.91 * e.side * sinAngle(r * 3.68), -n + i, n - i),
        s = e.axis + O,
        d = c(a, s, -n),
        p = c(a, s, o - i),
        u = c(a, s, o + i),
        w = c(a, s, n)
      ;(C(e, d, p, 3.55), C(e, u, w, 3.55), C(e, p, u, 3.55, 'safe'))
    },
  },
  _e = [zt, Tt, At, St, Ft, Pt, Rt, Ot, jt, It]
var Dt = {
    id: 26,
    detached: !0,
    forecast: 0.88,
    family: 'orb',
    motion: 'lock26',
    roles: ['trap'],
    faceAfter: 0.31,
    weight: ne,
    name: 'Black Marble',
    shape: 'roll',
    response: 'cross',
    reach: 0,
    frame: 14,
    endFrame: 51,
    wind: 0.93,
    active: 0.48,
    hit: 77,
    recovery: 0.91,
    setup(t, e) {
      ;((e.length = _(t.arena, e.origin, e.direction)),
        (e.growth = Math.min(4.86, e.length * 0.28)),
        (e.active += e.length / 21))
    },
    step(t, e) {
      let n = 2.34 + e.growth * e.progress,
        r = c(e.origin, e.direction, e.progress * e.length)
      ;((e.detachedOrb = e.winding > 0.51),
        e.detachedOrb && x(e, 'orb', r, n + 2.21 * (1 - smoothStep01((e.winding - 0.51) / 0.49)), n))
      let a = 8,
        i = e.length / a
      for (let o = 0; o < a; o++)
        (o + 1) / a < e.progress ||
          T(e, c(e.origin, e.direction, o * i), e.direction, i, 2.34 + (e.growth * (o + 1)) / a, 'high', !1)
      e.live && j(e, r, n)
      for (let o = 0; o < 6; o++) {
        let s = (o * TAU) / 6 + 4 * e.elapsed
        x(e, 'rock', c(r, s, n * 1.09), n * (1 + sinAngle(s) * 0.76), 0.42 * n, s)
      }
    },
  },
  Wt = {
    id: 27,
    detached: !0,
    pursuitDelay: 0.72,
    forecast: 1.25,
    family: 'orb',
    motion: 'lock27',
    roles: ['trap'],
    faceAfter: 0.31,
    name: 'False Moon',
    shape: 'burst',
    response: 'leave',
    reach: 0,
    frame: 42,
    endFrame: 52,
    wind: 2.31,
    active: 0.49,
    hit: 84,
    recovery: 1.21,
    step(t, e) {
      e.detachedOrb = e.winding >= 0.27
      let r = smoothStep01((e.winding - 0.27) / 0.73),
        a = e.live ? lerp(0.47, 9.31, smoothStep01(e.progress)) : lerp(9.31, 0.47, r)
      ;(b(e, e.target, 9.31 - 0.14, 9.31, 0, Math.PI, 'high', !1),
        j(e, e.target, a),
        e.detachedOrb && x(e, 'orb', e.target, 1.82 + r * 7.75, 2.15))
    },
  },
  Bt = {
    id: 28,
    detached: !0,
    family: 'orb',
    motion: 'lock28',
    roles: ['sweep', 'close'],
    punishesRear: !0,
    faceAfter: 0.31,
    weight: ee,
    name: 'Orbit',
    shape: 'spiral',
    response: 'leave',
    reach: 12.6,
    frame: 14,
    endFrame: 64,
    wind: 0.89,
    active: 2.34,
    hit: 58,
    recovery: 1.03,
    setup(t, e) {
      e.pass = clamp((e.reach - distanceXZ(e.origin, e.target)) / (e.reach - 1.57), 0.05, 0.93)
    },
    step(t, e) {
      let n = e.direction + e.side * (e.progress - e.pass) * TAU,
        r = lerp(e.reach, 1.57, e.progress),
        a = c(e.origin, n, r)
      ;((e.detachedOrb = e.winding >= 0.45),
        e.detachedOrb && x(e, 'orb', c(e.origin, n, r * smoothStep01((e.winding - 0.45) / 0.55)), 1.95, 1.97),
        C(e, e.origin, a, 0.059, 'guide'),
        b(e, e.origin, Math.max(0, r - 1.97), r + 1.97, n + e.side * 0.52, 0.52, 'high', !1),
        j(e, a, 1.97))
    },
  },
  Ct = {
    id: 29,
    rollLead: 0.084,
    detached: !0,
    pursuitDelay: 0.57,
    forecast: 0.39,
    family: 'orb',
    motion: 'lock29',
    roles: ['sweep', 'trap'],
    faceAfter: 0.31,
    name: 'Black Rain',
    waves: 5,
    interval: 0.17,
    shape: 'scatter',
    response: 'gap',
    reach: 0,
    frame: 32,
    endFrame: 51,
    wind: 1.27,
    active: 0.95,
    hit: 57,
    recovery: 1.04,
    setup(t, e) {
      let { radius: n } = t.arena,
        r = [e.target]
      for (let a of [8, 13])
        for (let i = 0; i < a; i++) {
          let o = c(e.target, e.direction + (TAU * i) / a + a * 0.15, a === 8 ? 5.16 : 10.27)
          distanceXZ(g, o) <= n + 0.51 && r.push(o)
        }
      e.rain = r
    },
    step(t, e) {
      for (let [n, r] of e.rain.entries()) {
        let a = e.wind + (n % e.waves) * e.interval,
          i = e.elapsed - a
        if (i > 0.27) continue
        let o = 1 - smoothStep01((i + 0.67) / 0.67)
        ;(i < 0 && x(e, 'orb', r, 0.29 + 6.53 * o, 0.72), j(e, r, 2.04, 'high', i >= 0))
      }
    },
  },
  Lt = {
    id: 30,
    family: 'orb',
    motion: 'lock30',
    roles: ['sweep'],
    faceAfter: 0.31,
    weight: te,
    name: 'Shadow Bite',
    shape: 'pincer',
    response: 'close',
    reach: 17.4,
    frame: 28,
    endFrame: 46,
    wind: 1.04,
    active: 0.72,
    hit: 78,
    recovery: 1.11,
    setup(t, e) {
      e.length = clamp(distanceXZ(e.origin, e.target) + 4.13, 8.35, e.reach + 1.82)
    },
    step(t, e) {
      ;((e.detachedOrb = e.winding > 0.29),
        e.detachedOrb &&
          x(
            e,
            'orb',
            c(e.origin, e.direction, 2.38),
            2.86 * (1 - smoothStep01((e.winding - 0.29) / 0.54)),
            0.54,
          ))
      let n = lerp(2.11, e.length, clamp(e.winding * 1.59))
      for (let r of [-1, 1]) {
        let a = r * lerp(6.12, 0.26, smoothStep01(e.progress)),
          i = c(e.origin, e.direction, 2.25, a)
        T(e, i, e.direction, n - 2.11, 1.2)
        for (let o = 0; o < 5; o++) {
          let s = c(i, e.direction, ((n - 2.11) * (o + 0.5)) / 5)
          x(e, 'shard', s, 0.76, 0.88, e.direction - r * O)
        }
      }
    },
  },
  Et = {
    id: 31,
    needs: ['gates', 'rings'],
    roll: 'always',
    rollToward: 'gate',
    detached: !0,
    pursuitDelay: 0.51,
    family: 'gate',
    motion: 'lock31',
    roles: ['trap'],
    faceAfter: 0.31,
    weight: ne,
    name: 'Meridian',
    shape: 'wall',
    response: 'evade',
    reach: 0,
    frame: 24,
    endFrame: 52,
    wind: 1.13,
    active: 2.12,
    hit: 81,
    recovery: 0.94,
    setup({ random: t, arena: e }, n) {
      let { gates: r, innerRing: a } = e,
        i = r.filter((o) => B(g, o.yaw, n.target) > -a + 1.4)
      n.gate = i[Math.floor(t() * i.length)]
    },
    step(t, e) {
      let { radius: n, innerRing: r } = t.arena,
        a = lerp(n, -r, e.progress)
      ;(V(e, t.arena, c(g, e.gate.yaw, -r), e.gate.yaw, 0.15, 'guide'),
        V(e, t.arena, c(g, e.gate.yaw, a), e.gate.yaw, 1.5))
    },
  },
  qt = {
    id: 32,
    needs: ['rings'],
    family: 'gate',
    motion: 'lock32',
    roles: ['intercept', 'displacement'],
    faceAfter: 0.88,
    name: 'Compass Rose',
    shape: 'rays',
    response: 'gap',
    reach: 0,
    frame: 24,
    wind: 1.18,
    active: 0.48,
    hit: 76,
    recovery: 1.23,
    setup(t, e) {
      ;((e.facing = yawTo(e.origin, g)),
        (e.end = c(g, e.facing, -1.42)),
        (e.wind += distanceXZ(e.origin, e.end) / 18),
        (e.offset = yawTo(g, e.target)))
    },
    step({ boss: t, arena: e }, n) {
      let { radius: r, compassSpokes: a } = e,
        i = clamp((n.winding - 0.22) / 0.78)
      ;((n.flight = i > 0 && i < 1),
        W(t, n.origin, n.end, i, Math.min(3.21, distanceXZ(n.origin, n.end) * 0.19)),
        distanceXZ(n.origin, n.end) > 7 &&
          i < 0.72 &&
          ((t.motion = 'leap'), (t.motionTime = n.winding < 0.22 ? n.winding * 3 : 0.66 + i * 0.68)))
      for (let o = 0; o < a; o += 2) {
        let s = n.offset + (o * TAU) / a
        T(n, c(g, s, 1.28), s, r - 1.28, 1.74)
      }
    },
  },
  Ht = {
    id: 33,
    detached: !0,
    pursuitDelay: 0.46,
    family: 'gate',
    motion: 'lock33',
    roles: ['sweep'],
    faceAfter: 0.31,
    name: 'High Water',
    shape: 'wave',
    response: 'jump',
    reach: 0,
    frame: 17,
    endFrame: 50,
    wind: 0.94,
    active: 2.14,
    hit: 72,
    recovery: 0.98,
    step(t, e) {
      let { radius: n } = t.arena,
        r = n * (1 - e.progress)
      b(e, g, Math.max(0, r - 1.27), r + 1.27, 0, Math.PI, 'low')
    },
  },
  Gt = {
    id: 34,
    needs: ['gates'],
    family: 'gate',
    motion: 'lock34',
    roles: ['trap'],
    faceAfter: 0.31,
    name: 'Needle\u2019s Eye',
    shape: 'beam',
    response: 'bait',
    reach: 0,
    frame: 30,
    wind: 1.23,
    active: 0.46,
    hit: 74,
    recovery: 1.07,
    setup({ random: t, arena: e }, n) {
      let { gates: r } = e,
        a = r.filter((i) => distanceXZ(i, n.target) > 7)
      n.gate = a[Math.floor(t() * a.length)]
    },
    step(t, e) {
      let n = C(e, e.gate, e.target, 2.75)
      e.live && inArea(n.area, e.origin) && (e.stagger = 1.65)
    },
  },
  Nt = {
    id: 35,
    needs: ['rings'],
    detached: !0,
    pursuitDelay: 0.62,
    family: 'gate',
    motion: 'lock35',
    roles: ['trap'],
    faceAfter: 0.31,
    weight: Ze,
    name: 'Halo',
    shape: 'ring',
    response: 'leave',
    reach: 0,
    frame: 28,
    wind: 1.71,
    active: 0.57,
    hit: 80,
    recovery: 0.95,
    step(t, e) {
      let { innerRing: n, outerRing: r } = t.arena
      b(e, g, n, r)
      let a = distanceXZ(e.target, g),
        i = Math.max(n - a, a - r)
      i > 0 && j(e, e.target, clamp(i - 0.38, 3.66, 5.28))
    },
  },
  Kt = {
    id: 36,
    needs: ['gates'],
    detached: !0,
    pursuitDelay: 0.55,
    forecast: 1.09,
    family: 'gate',
    motion: 'lock36',
    roles: ['trap'],
    faceAfter: 0.31,
    name: 'Sunspots',
    shape: 'burst',
    response: 'leave',
    reach: 0,
    frame: 18,
    endFrame: 55,
    wind: 1.33,
    active: 1.36,
    hit: 76,
    recovery: 1.03,
    setup({ random: t, arena: e }, n) {
      let { radius: r, gates: a } = e
      n.gate = a[Math.floor(t() * a.length)]
      let i = yawTo(n.target, g),
        o = distanceXZ(n.target, g) < 1.5 ? O : 0.93,
        s = r * 0.89
      n.spots = [n.target, c(n.target, i - o, s), c(n.target, i + o, s)]
    },
    step(t, e) {
      for (let n of e.spots)
        (b(e, n, 6.39, 6.6, 0, Math.PI, 'high', !1),
          j(e, n, 0.74 + 5.86 * e.progress),
          x(e, 'orb', n, 0.67, 0.74))
    },
  },
  $e = [Dt, Wt, Bt, Ct, Lt, Et, qt, Ht, Gt, Nt, Kt]
var Jt = {
    id: 38,
    needs: ['gates'],
    floodsArena: !0,
    afoot: !0,
    family: 'eclipse',
    motion: 'lock38',
    hard: !0,
    roles: ['trap'],
    faceAfter: 0.31,
    weight: Ue,
    name: 'Moving Shelter',
    shape: 'flood',
    response: 'shade',
    reach: 0,
    flood: !0,
    frame: 24,
    endFrame: 76,
    wind: 1.79,
    active: 1.43,
    hit: 83,
    recovery: 1.69,
    setup({ plate: t, arena: e }, n) {
      let { gates: r, plateShade: a } = e,
        i = (p) => Math.abs(shortestAngleDelta(n.direction, yawTo(p, n.origin)))
      ;((n.gate = r.reduce((p, u) => (i(p) < i(u) ? p : u))), t && (n.cover = m(t, n.gate, a)))
      let o = distanceXZ(n.origin, g),
        s = yawTo(g, n.origin),
        d = (n.side * 3.61) / Math.max(o, 3.61)
      n.end = o > 3.61 ? c(g, s + d, o) : c(n.origin, n.direction + O, 3.61 * n.side)
    },
    step({ boss: t, arena: e }, n) {
      let { shelter: r } = e
      ;(W(
        t,
        n.origin,
        n.end,
        smoothStep01(0.14 * smoothStep01((n.winding - 0.46) / 0.54) + 0.86 * n.progress),
      ),
        (n.shade = m(t, n.gate, r)))
    },
  },
  Yt = {
    id: 39,
    needs: ['gates'],
    detached: !0,
    pursuitDelay: 0.56,
    family: 'eclipse',
    motion: 'lock39',
    hard: !0,
    roles: ['sweep'],
    faceAfter: 0.31,
    name: 'Scissors',
    shape: 'pincer',
    response: 'gap',
    reach: 0,
    frame: 22,
    endFrame: 51,
    wind: 1.22,
    active: 1.76,
    hit: 74,
    recovery: 1.03,
    setup(t, e) {
      let { radius: n, gates: r } = t.arena,
        [a, i] = [...r].sort((p, u) => distanceXZ(e.target, p) - distanceXZ(e.target, u))
      ;((e.gate = a), (e.other = i))
      let o = yawTo(a, e.target),
        s = F(t.arena, c(e.target, o, 4.26, 1.63 * e.side), 2.65),
        d = distanceXZ(a, e.target)
      if (distanceXZ(a, s) < d + 1.96) {
        let p = yawTo(a, g),
          u = d + 2.26,
          w = distanceXZ(a, g),
          v = (square(w) + square(u) - square(n - 1.5)) / (2 * w * u),
          z = acosAngle(clamp(v, -1, 1)),
          A = clamp(shortestAngleDelta(p, o), -z, z)
        Object.assign(s, c(a, p + A, u))
      }
      ;((e.walls = [a, i].map((p, u) => {
        let w = yawTo(p, s),
          v = shortestAngleDelta(w, yawTo(p, e.target)),
          z = u === 0 ? Math.sign(v || -e.side) : e.side
        return {
          gate: p,
          yaw: w,
          length: distanceXZ(p, s) - 1.74,
          offset: z * (u === 0 ? Math.max(0.68, Math.abs(v) + 0.09) : 0.68),
        }
      })),
        (e.gap = s))
    },
    step(t, e) {
      j(e, e.gap, 1.22, 'safe')
      for (let n of e.walls) {
        let { gate: r, yaw: a, length: i, offset: o } = n,
          s = a + o * (1 - smoothStep01(e.progress))
        ;(T(e, r, s, i, 1.49),
          b(e, r, i - 0.15, i + 0.15, a + o / 2, Math.abs(o) / 2, 'high', !1),
          x(e, 'shard', c(r, s, i), 1.37, 1.06))
      }
    },
  },
  Vt = {
    id: 40,
    needs: ['gates'],
    follows: 'landing',
    forecast: 0.73,
    family: 'eclipse',
    motion: 'lock40',
    hard: !0,
    roles: ['intercept', 'displacement'],
    name: 'The Long Jump',
    shape: 'split',
    response: 'jump',
    reach: 0,
    frame: 60,
    endFrame: 80,
    wind: 2.65,
    active: 2.41,
    hit: 82,
    recovery: 1.28,
    setup(t, e) {
      let { radius: n, gates: r } = t.arena,
        a = (i) => distanceXZ(i, e.origin) + distanceXZ(i, e.target)
      ;((e.gate = r.reduce((i, o) => (a(i) < a(o) ? i : o))),
        (e.facing = yawTo(e.origin, e.gate)),
        (e.end = F(
          t.arena,
          {
            ...e.target,
          },
          1.23,
        )),
        (e.line = yawTo(e.gate, e.end)),
        (e.ascent = he(e, e.gate, 0.96)),
        (e.down = Math.max(1.05, distanceXZ(e.gate, e.end) / 26)),
        (e.wind = e.ascent.peak + e.down),
        (e.lockAt = e.wind - 1.78),
        (e.active = 0.34 + (n * 2) / 18))
    },
    step({ boss: t, arena: e }, n) {
      let { gateHeight: r } = e,
        a = n.elapsed - n.ascent.peak,
        i = clamp(a / n.down)
      ;((t.yaw += shortestAngleDelta(t.yaw, n.line) * smoothStep01((a + 0.41) / 0.76)),
        a < 0
          ? le(t, n, r * 0.72, 0.52, 1.5)
          : ((n.running = !1),
            (n.flight = i < 1),
            W(t, n.gate, n.end, i, 3.24),
            (t.y += r * 0.72 * (1 - i)),
            n.live || (t.motionTime = 1.5 + i)))
      let o = n.elapsed - n.wind
      o < 0.22 && V(n, e, n.end, n.line + O, 4.45)
      for (let s of [-1, 1]) {
        let d = c(n.end, n.line, 0, s * (5.26 + 18 * Math.max(0, o - 0.34)))
        V(n, e, d, n.line + O, 1.25, 'low', o >= 0.34)
      }
    },
  },
  Zt = {
    id: 41,
    detached: !0,
    family: 'eclipse',
    motion: 'lock41',
    hard: !0,
    roles: ['trap'],
    faceAfter: 0.31,
    weight: be,
    name: 'Glass House',
    shape: 'cage',
    response: 'break',
    reach: 0,
    frame: 24,
    endFrame: 55,
    wind: 1.43,
    active: 1.36,
    hit: 75,
    recovery: 1.15,
    setup(t, e) {
      let { radius: n } = t.arena
      e.crack = distanceXZ(g, e.target) > n - 5 ? yawTo(e.target, g) : yawTo(e.target, e.origin)
    },
    shielded: (t, e) => distanceXZ(t.player, e.target) > e.cageRadius + 0.18,
    step(t, e) {
      ;((e.cageRadius = lerp(3.41, 0.07, smoothStep01(e.progress))),
        (e.focus = c(e.target, e.crack, e.cageRadius)),
        b(e, e.target, Math.max(0, e.cageRadius - 0.5), e.cageRadius + 0.5))
    },
  },
  Qt = {
    id: 42,
    afoot: !0,
    family: 'eclipse',
    motion: 'lock42',
    hard: !0,
    name: 'Gutter',
    shape: 'fan',
    response: 'cover',
    reach: 19.6,
    frame: 44,
    endFrame: 58,
    wind: 1.45,
    active: 0.44,
    hit: 79,
    recovery: 1.05,
    covers: (t, e) => (e.y ?? 0) < 0.24 && inArea(t.bank.area, e),
    setup(t, e) {
      let { radius: n } = t.arena,
        r = clamp(distanceXZ(e.target, e.origin) - 1.43, 1.92, 4.83),
        a = c(e.origin, e.direction, r)
      ;(distanceXZ(c(a, e.direction, 0, 2.19 * e.side), g) > n - 0.38 && (e.side *= -1),
        (e.trench = F(t.arena, c(a, e.direction, 0, 2.19 * e.side), 0.38)),
        (e.end = F(t.arena, c(e.trench, e.direction, -1.52, -e.side * 1.12))))
    },
    step({ boss: t }, e) {
      let n = smoothStep01((e.winding - 0.28) / 0.71)
      if (
        (W(t, e.origin, e.end, n),
        b(e, e.origin, 0.95, e.reach + 1.24, e.direction, 1.34),
        (e.bank = T(e, c(e.trench, e.direction, -0.12), e.direction, e.reach - 3.21, 1.28, 'safe')),
        (e.bank.rise = n),
        e.live)
      )
        for (let r = -5; r <= 5; r++) {
          let a = e.direction + r * 0.263
          x(e, 'shard', c(e.origin, a, 1.37 + e.reach * e.progress), 1.43, 0.63, a)
        }
    },
  },
  Ut = {
    id: 43,
    seizes: 'gold',
    guardable: !0,
    afoot: !0,
    forecast: 0.84,
    family: 'eclipse',
    motion: 'lock43',
    hard: !0,
    roles: ['intercept', 'displacement'],
    name: 'Sun Dog',
    shape: 'rush',
    response: 'jump',
    reach: 24,
    frame: 44,
    endFrame: 54,
    wind: 1.25,
    active: 0.24,
    hit: 81,
    recovery: 1.03,
    setup(t, e) {
      let n = distanceXZ(e.origin, e.target)
      ;((e.length = Math.max(0, n - 2.04)), (e.wind += e.length / 24))
      let r = (a) => c(e.target, e.direction, 0, 3.3 * a)
      ;(distanceXZ(r(e.side), g) > distanceXZ(r(-e.side), g) && (e.side *= -1),
        (e.end = F(t.arena, c(e.origin, e.direction, e.length))))
    },
    step({ boss: t }, e) {
      let n = smoothStep01((e.winding - 0.22) / 0.78)
      W(t, e.origin, e.end, n)
      let r = c(t, e.direction, 0, e.side * 3.31)
      ;(x(e, 'echo', r, 0, 1), T(e, c(e.end, e.direction, 0.15), e.direction, 7.86, 2.75, 'gold'))
      let a = c(e.end, e.direction, 0, e.side * 3.31)
      b(e, a, 0, 10.68, e.direction, 1.39, 'low')
    },
  },
  Xt = {
    id: 44,
    needs: ['rings'],
    family: 'eclipse',
    motion: 'lock44',
    hard: !0,
    roles: ['trap'],
    faceAfter: 0.88,
    name: 'Duskfall',
    shape: 'disk',
    response: 'jump',
    reach: 0,
    frame: 35,
    endFrame: 58,
    wind: 1.39,
    active: 1.57,
    hit: 82,
    recovery: 1.27,
    early: (t, e) =>
      t.elapsed < t.wind && e.y > 0.27 && e.y + 1.53 >= t.ceiling && inArea(t.zones[0].area, e)
        ? {
            ...t.zones[0],
            active: !0,
          }
        : null,
    setup(t, e) {
      let { innerRing: n } = t.arena,
        r = yawTo(g, e.origin)
      ;((e.end = c(g, r, n + 1.51)),
        (e.facing = yawTo(e.end, g)),
        (e.approach = distanceXZ(e.origin, e.end)),
        (e.wind += Math.max(0, n - distanceXZ(g, e.target)) / 4.02),
        (e.wind = Math.max(e.wind, e.approach / 12 + 1.29)))
    },
    step({ boss: t, arena: e }, n) {
      let { radius: r, innerRing: a } = e,
        i = n.approach / 12,
        o = yawTo(n.origin, n.end),
        s = n.initial + shortestAngleDelta(n.initial, o) * smoothStep01(n.elapsed / 0.76)
      if (
        ((t.yaw = s + shortestAngleDelta(s, n.facing) * smoothStep01((n.elapsed - i + 0.08) / 0.91)),
        n.elapsed < i)
      ) {
        let p = n.elapsed / i
        ;(W(t, n.origin, n.end, smoothStep01(p)), (t.motion = 'run'), (t.motionTime = n.elapsed))
      } else
        (W(t, n.origin, n.end, 1),
          n.elapsed < n.wind && (t.motionTime = (((n.elapsed - i) / (n.wind - i)) * 35) / 24))
      let d = r - lerp(0, r - a, n.progress)
      ;((n.ceiling = n.live
        ? lerp(1.71, 0.12, smoothStep01(n.progress * 4))
        : lerp(6.74, 1.71, smoothStep01(n.winding))),
        x(n, 'rock', g, n.ceiling, a),
        j(n, g, a),
        b(n, g, d - 1.19, d + 1.19, 0, Math.PI, 'low'))
    },
  },
  _t = {
    id: 45,
    roll: 'tested',
    rollToward: 'orbit',
    rollLead: 0.084,
    detached: !0,
    pursuitDelay: 0.57,
    family: 'eclipse',
    motion: 'lock45',
    hard: !0,
    roles: ['sweep'],
    faceAfter: 0.31,
    name: 'Pinwheel',
    shape: 'rays',
    response: 'circle',
    reach: 0,
    frame: 22,
    endFrame: 68,
    wind: 1.27,
    active: 2.76,
    hit: 73,
    recovery: 1.11,
    setup(t, e) {
      let { radius: n } = t.arena,
        r = distanceXZ(e.target, g),
        a = clamp((r - 5.67) / (n - 1.32), 0.025, 0.945)
      e.axis = yawTo(g, e.target) - e.side * 1.68 * a
    },
    step(t, e) {
      let { radius: n } = t.arena,
        r = e.axis + e.side * 1.68 * e.progress,
        a = lerp(1.32, n, e.progress),
        i = clamp(a - 1.67, 1.3, n),
        o = clamp(a + 1.67, 1.3, n)
      ;(i > 1.3 && T(e, c(g, r, 1.3), r, i - 1.3, 1.07),
        o < n && T(e, c(g, r, o), r, n - o, 1.07),
        T(e, c(g, r, i), r, o - i, 1.07, 'safe'))
      for (let s of [-1, 1]) {
        let d = r + (s * TAU) / 3
        T(e, c(g, d, 1.3), d, n - 1.3, 1.07)
      }
      x(e, 'shard', g, 1.29, 0.85, r)
    },
  },
  $t = {
    id: 46,
    family: 'eclipse',
    motion: 'lock46',
    hard: !0,
    roles: ['trap'],
    faceAfter: 0.31,
    weight: be,
    name: 'Tax of Light',
    shape: 'tether',
    response: 'break',
    reach: 0,
    frame: 45,
    wind: 1.59,
    active: 0.13,
    hit: 78,
    recovery: 1.05,
    setup(t, e) {
      let { radius: n } = t.arena,
        r = distanceXZ(e.target, g) > n - 5 ? yawTo(e.target, g) : yawTo(e.target, e.origin)
      e.focus = c(e.target, r, 3.93)
    },
    step({ player: t }, e, n) {
      let r = yawTo(t, e.focus)
      ;(!t.dashing && e.winding > 0.39 && !e.live && Object.assign(t, c(t, r, n * 1.23)),
        distanceXZ(t, e.focus) < 0.83 && (e.disarmed = !0),
        C(e, t, e.focus, 0.072, 'guide'),
        j(e, e.focus, 0.81, 'safe'),
        j(e, t, 1.73))
    },
  },
  mt = {
    id: 47,
    lateEscape: !1,
    family: 'eclipse',
    motion: 'lock47',
    hard: !0,
    roles: ['intercept'],
    weight: Qe,
    name: 'Last Breath',
    shape: 'push',
    response: 'cross',
    reach: 0,
    frame: 41,
    endFrame: 72,
    wind: 1.62,
    active: 0.97,
    hit: 81,
    recovery: 1.48,
    setup(t, e) {
      let n = c(e.target, e.direction, _(t.arena, e.target, e.direction))
      ;((e.axis = yawTo(g, n)), (e.power = distanceXZ(e.target, n) + 1.37), (e.active += e.power / 38))
    },
    step({ player: t, arena: e }, n, r) {
      let { radius: a } = e,
        i = yawTo(n.origin, t),
        o = distanceXZ(n.origin, t) < 4.16 && Math.abs(shortestAngleDelta(n.direction, i)) > 1.1
      if (n.live && !t.dashing && !o) {
        let s = smoothStep01(n.progress) - smoothStep01(n.progress - r / n.active)
        ;(Object.assign(t, c(t, n.direction, n.power * s)), clampToRing(t, a))
      }
      ;(b(n, n.origin, 0, 4.16, n.direction + Math.PI, Math.PI - 1.1, 'safe'),
        b(n, g, a - 2.76, a, n.axis, 0.24))
    },
  },
  en = {
    id: 48,
    detached: !0,
    family: 'eclipse',
    motion: 'lock48',
    hard: !0,
    roles: ['sweep'],
    faceAfter: 0.31,
    name: 'Fracture',
    shape: 'cord',
    response: 'jump',
    reach: 0,
    frame: 22,
    endFrame: 52,
    wind: 0.94,
    active: 1.13,
    hit: 78,
    recovery: 1.08,
    setup(t, e) {
      let { radius: n } = t.arena,
        r = distanceXZ(e.origin, e.target)
      ;((e.active += clamp(r + 3.31, 5, n) / 16),
        (e.ends = [-1, 1].map((a) =>
          c(e.origin, e.direction + a * 0.78, _(t.arena, e.origin, e.direction + a * 0.78)),
        )))
    },
    step(t, e) {
      let n = e.progress,
        r = lerp(0.28, 1.39, smoothStep01((n - 0.37) / 0.45)),
        a = e.ends.map((o) => ({
          x: lerp(e.origin.x, o.x, n),
          z: lerp(e.origin.z, o.z, n),
        })),
        i = r <= 0.44 ? 'low' : 'high'
      e.detachedOrb = e.winding > 0.72
      for (let o = 0; o < 2; o++)
        (e.detachedOrb && x(e, 'orb', a[o], r, 0.79), C(e, a[o], e.ends[o], 0.18, 'high', !1))
      C(e, a[0], a[1], 1.15, i)
    },
  },
  me = [Jt, Yt, Vt, Zt, Qt, Ut, Xt, _t, $t, mt, en]
var et = [...Xe, ..._e, ...$e, ...me],
  re = new Map(et.map((t) => [t.id, t])),
  tt = et.map(({ setup: t, step: e, covers: n, early: r, shielded: a, frame: i, endFrame: o, ...s }) => ({
    hard: !1,
    roles: [],
    weight: Je,
    ...s,
    extra: !0,
  }))
function nt({ player: t, boss: e, velocity: n, arena: r }, a) {
  let i = distanceXZ(t, e)
  if (a.reach && i > a.reach) return 0
  let o = yawTo(e, t)
  return a.weight(
    {
      gap: i,
      boss: e,
      player: t,
      arena: r,
      rear: Math.abs(shortestAngleDelta(e.yaw, o)) > 1.7,
      radial: distanceXZ(g, t),
      fleeing: n && B(g, o, n) > 1.5,
    },
    a,
  )
}
function rt(t, e) {
  let n = re.get(e.id)
  ;((e.initial = t.boss.yaw),
    (e.facing = e.direction),
    (e.side = t.random() < 0.5 ? -1 : 1),
    n.setup?.(t, e),
    ze(t, e, 0))
}
function ze(t, e, n) {
  let r = re.get(e.id),
    a = t.boss
  ;((e.zones = []),
    (e.objects = []),
    (e.live = e.elapsed >= e.wind && e.elapsed <= e.wind + e.active + 1e-6),
    (e.winding = clamp(e.elapsed / e.wind)),
    (e.progress = clamp((e.elapsed - e.wind) / e.active)),
    (a.motion = e.motion))
  let i = r.endFrame ? ((r.endFrame - r.frame) * e.progress) / 24 : Math.max(0, e.elapsed - e.wind)
  a.motionTime = (r.frame * e.winding) / 24 + i
  let o = a.yaw
  ;((a.yaw = se(e)), r.step(t, e, n), e.faceAfter && e.winding > e.faceAfter && ce(a, t.player, o, n))
}
var tn = (t, e) => !!re.get(t.id).covers?.(t, e)
function at(t, e, n = 0) {
  if (t.disarmed || t.stagger || tn(t, e)) return null
  if (!t.live) return re.get(t.id).early?.(t, e) ?? null
  if (t.flood && !$(t.shade, e) && !$(t.cover, e))
    return {
      kind: 'flood',
      active: !0,
    }
  for (let r of t.zones)
    if (!(!r.active || (r.kind === 'low' && e.y >= Z.height)) && inArea(r.area, e, n)) return r
  return null
}
function tryDisarmFocus(t, e, n) {
  return !e?.focus || e.disarmed || distanceXZ(t.player, e.focus) > n + 0.36 || re.get(e.id).shielded?.(t, e)
    ? !1
    : ((e.disarmed = !0), !0)
}
var ot = [
    {
      id: 1,
      landing: 'swipe',
      countered: !0,
      alwaysPerfect: !0,
      roll: 'always',
      forecast: 0.48,
      key: 'gold-claw',
      name: '金爪',
      motion: 'claw',
      family: 'paws',
      shape: 'fan',
      response: 'guard',
      roles: ['sweep', 'close'],
      wind: 0.73,
      reach: 6.5,
      arc: 1.49,
      recovery: 1.06,
      hit: 56,
      weight: ({ gap: t, rear: e }, n) => (t < n.reach ? (e ? 0.38 : 3) : 0),
      contains: Te,
      touch: () => 'gold',
      setup({ boss: t, arena: e }, n) {
        let { radius: r } = e
        ;((n.step = fe(t, n.direction, clamp(distanceXZ(n.target, t) - 2.37, 0.18, 2.78))),
          clampToRing(n.step, r - 1))
      },
      step({ boss: t }, e, n) {
        let r = smoothStep01((n / e.wind - 0.46) / 0.59)
        ;(Object.assign(t, Y(e.origin, e.step, r)),
          (t.motionTime = n <= e.wind ? ((20 / 24) * n) / e.wind : 20 / 24 + n - e.wind))
      },
    },
    {
      id: 8,
      forecast: 1.12,
      key: 'pounce',
      name: '扑击',
      motion: 'pounce',
      family: 'hunt',
      shape: 'disk',
      response: 'leave',
      roles: ['intercept', 'displacement'],
      wind: 1.34,
      reach: 5.45,
      recovery: 1.17,
      hit: 84,
      weight: ({ gap: t }) => (t > 4 ? 2.45 : 0.42),
      contains: (t, e, n) => inArea(frontalArea(t.target, t.reach), e, n),
      touch: () => 'high',
      setup({ boss: t, arena: e }, n) {
        let { radius: r } = e
        clampToRing(n.target, r - 1.5)
        let a = distanceXZ(n.target, t)
        n.reach += clamp((a - 3) * 0.48, 0, 4.3)
        let i = Math.max(0, a - 7)
        ;((n.launch = Y(n.origin, n.target, i / Math.max(0.001, a))),
          (n.runTime = i ? 0.26 + i / 13 : 0),
          (n.airTime = clamp(0.52 + a * 0.032, 0.55, 0.83)),
          (n.wind = 0.68 + n.runTime + n.airTime))
      },
      step({ boss: t }, e, n) {
        let r = e.wind - e.airTime,
          a = clamp((n - r) / e.airTime)
        if (
          ((e.running = e.runTime > 0 && n >= r - e.runTime && n < r - 0.135),
          (e.flight = n > r && n < e.wind),
          n < r)
        ) {
          let i = e.runTime > 0 ? He(1 + (n - r) / e.runTime) : 0
          Object.assign(t, Y(e.origin, e.launch, i))
        } else de(t, e.launch, e.target, a, 0, 0, 2.12 * square(e.airTime))
        t.motionTime =
          n < r
            ? (16 / 24) * clamp(1 + (n - r) / (e.runTime ? 0.36 : 0.68))
            : (16 + 17 * a) / 24 + Math.max(0, n - e.wind)
      },
    },
    {
      id: 9,
      needs: ['gates'],
      follows: 'track',
      forecast: 0.82,
      name: 'Bank Shot',
      motion: 'bank',
      family: 'hunt',
      shape: 'rush',
      response: 'sidestep',
      roles: ['intercept', 'displacement'],
      wind: 2.75,
      reach: 6.13,
      recovery: 1.16,
      hit: 78,
      weight: ({ gap: t }) => (t > 6 ? 1.25 : 0.72),
      contains: it,
      touch: () => 'high',
      setup(t, e) {
        let { gates: n } = t.arena
        e.gate = Ae(t, n)
        let r = {
          x: e.gate.x * 0.92,
          z: e.gate.z * 0.92,
        }
        ;(Fe(t.arena, e, r, e.target),
          (e.facing = yawTo(t.boss, r)),
          (e.ascent = he(e, e.track, 0.83)),
          (e.inward = Math.max(0.92, e.track.length / 26)),
          (e.wind = e.ascent.peak + 0.413 + e.inward),
          (e.lockAt = e.wind - 2.06))
      },
      step({ boss: t, arena: e }, n, r) {
        let a = e.gateHeight * 0.72,
          i = n.wind - n.inward,
          o = smoothStep01((r - n.ascent.peak + 0.21) / 0.62)
        if (((t.yaw += shortestAngleDelta(t.yaw, n.track.yaw) * o), r < i)) le(t, n, a, 0.667, 1.417)
        else {
          ;((n.running = !1), (n.flight = r < n.wind))
          let s = (r - i) / n.inward
          ;((t.motionTime = 1.83 + clamp(s) * 0.92 + Math.max(0, r - n.wind)),
            de(t, n.track, n.target, s, a, 0, 1.84))
        }
      },
    },
    {
      id: 13,
      key: 'tail-scythe',
      name: '尾镰',
      motion: 'tail',
      family: 'tail',
      shape: 'fan',
      response: 'jump',
      roles: ['sweep', 'close'],
      punishesRear: !0,
      facingOffset: Math.PI,
      wind: 0.88,
      reach: 13.56,
      arc: 2.51,
      recovery: 1.06,
      hit: 54,
      weight: ({ gap: t, rear: e }, n) => (t < n.reach ? (e ? 3.7 : 0.91) : 0),
      contains: Te,
      touch: (t, e) => (e.y > 0.38 ? void 0 : 'low'),
    },
    {
      id: 15,
      forecast: 0.62,
      key: 'sundial',
      name: '日晷',
      motion: 'sundial',
      family: 'tail',
      shape: 'fan',
      response: 'close',
      roles: ['sweep'],
      wind: 1.13,
      reach: 19.72,
      arc: 1.37,
      recovery: 1.2,
      hit: 68,
      weight: ({ gap: t }, e) => (t < e.reach ? (t > 7 ? 2.21 : 0.62) : 0),
      contains: Te,
      touch: () => 'high',
    },
    {
      id: 25,
      needs: ['gates'],
      floodsArena: !0,
      key: 'totality',
      name: '全食',
      motion: 'totality',
      family: 'orb',
      shape: 'flood',
      response: 'shade',
      roles: ['trap'],
      wind: 1.59,
      reach: 48,
      active: 0.65,
      recovery: 1.9,
      hit: 87,
      weight: ({ boss: t, player: e, arena: n }) =>
        n.gates.some((r) => ae(U(t, r, n.shelter), e) < 5.2) ? 1.55 : 0,
      contains: (t, e) => !sn(t, e),
      touch: () => 'flood',
      setup(t, e) {
        let { gates: n, shelter: r, plateShade: a } = t.arena,
          { boss: i, player: o } = t,
          s = n.filter((w) => ae(U(i, w, r), o) < 5.2),
          d = s.filter((w) => Se(U(i, w, r), o) >= -1.15),
          p = d.length ? d : s,
          u = p.filter((w) => ae(U(i, w, r), t.plate ?? o) > 0)
        ;((e.gate = Ae(t, u.length ? u : p)),
          (e.shade = U(i, e.gate, r)),
          t.plate && (e.cover = U(t.plate, e.gate, a)))
      },
      step({ boss: t, player: e }, n, r, a, i) {
        r > 0.32 && ce(t, e, i, a)
      },
    },
    {
      id: 37,
      needs: ['gates'],
      soars: !0,
      forecast: 0.79,
      name: 'Black Noon',
      motion: 'noon',
      family: 'eclipse',
      shape: 'rush',
      response: 'jump',
      roles: ['intercept', 'displacement'],
      wind: 1.58,
      reach: 4.58,
      recovery: 1.3,
      hit: 95,
      hard: !0,
      weight: ({ gap: t }) => (t < 13.85 ? 2.15 : 0),
      contains: it,
      touch: () => 'high',
      sweep: (t, e) =>
        t.elapsed > 0.81 &&
        t.elapsed < 1.58 &&
        Math.abs(Se(t.track, e) - t.wave) < Z.width / 2 &&
        e.y < Z.height
          ? 'low'
          : void 0,
      setup(t, e) {
        let { gates: n } = t.arena
        ;((e.gate = Ae(t, n)),
          Fe(t.arena, e, X(t.boss), e.target),
          (e.facing = e.track.yaw),
          (e.other = n.find((r) => r !== e.gate && r.z === 0)))
      },
      step({ boss: t }, e, n) {
        ;((e.flight = n > 0.79 && n < e.wind),
          de(t, e.origin, e.target, (n - 0.79) / 0.79, 0, 0, 1.16),
          (e.wave = lerp(-4, e.track.length + 6, clamp((n - 0.81) / 0.77))))
      },
    },
  ],
  Pe = new Map(ot.map((t) => [t.id, t])),
  rn = ot.map(({ setup: t, step: e, contains: n, touch: r, sweep: a, ...i }) => ({
    active: 0.16,
    ...i,
  })),
  lionAttacks = [...rn, ...tt]
    .map((t) => ({
      ...t,
      // Localized names must retain their original combat and animation keys.
      key: t.key ?? moveSlug(t.name),
    }))
    .sort((t, e) => t.id - e.id),
  an = {
    gates: (t) => t.gates?.length > 0,
    rings: (t) => t.innerRing > 0 && t.outerRing > 0,
  },
  meetsAttackNeeds = (t, e) => (e.needs ?? []).every((n) => an[n](t)),
  fe = (t, e, n) => ({
    x: t.x + sinAngle(e) * n,
    z: t.z + cosAngle(e) * n,
  }),
  X = (t) => ({
    x: t.x,
    z: t.z,
  }),
  Se = (t, e) => (e.x - t.x) * sinAngle(t.yaw) + (e.z - t.z) * cosAngle(t.yaw),
  on = (t, e) => Math.abs((e.x - t.x) * cosAngle(t.yaw) - (e.z - t.z) * sinAngle(t.yaw))
function ae(t, e) {
  let n = Se(t, e)
  return Math.max(-n, on(t, e) - t.width - Math.max(0, n) * t.flare)
}
function U(t, e, { width: n, flare: r }) {
  return {
    ...X(t),
    yaw: yawTo(e, t),
    width: n,
    flare: r,
  }
}
function sn(t, e) {
  return ae(t.shade, e) <= 0 || (!!t.cover && ae(t.cover, e) <= 0)
}
function Te(t, e, n) {
  return inArea(sectorArea(t.origin, t.direction, 0, t.reach, t.arc), e, n)
}
function it(t, e, n) {
  let { track: r } = t
  return inArea(stripArea(r, fe(r, r.yaw, r.length), t.reach * 2), e, n)
}
var Ae = (t, e) => e[Math.floor(t.random() * e.length)]
function attackWeight(t, e) {
  if (e.extra) return nt(t, e)
  let { player: n, boss: r, arena: a } = t,
    i = Math.abs(shortestAngleDelta(r.yaw, yawTo(r, n))) > 1.72
  return e.weight(
    {
      gap: distanceXZ(r, n),
      rear: i,
      boss: r,
      player: n,
      arena: a,
    },
    e,
  )
}
function dn(t, e) {
  let n = 1
  for (let [r, a] of t.history.entries()) {
    let i = [1, 0.64, 0.25][r]
    ;(a.family === e.family && (n *= 1 - 0.68 * i),
      a.shape === e.shape && (n *= 1 - 0.72 * i),
      a.response === e.response && (n *= 1 - 0.81 * i))
  }
  return n
}
var st = (t, e) => attackWeight(e, t) * dn(e, t) * Ke(e, t),
  lionBrain = Ee(st)
function ln(t, e) {
  if (t.spent.length || !t.previousOpener) return e
  let n = e.filter((r) => st(r, t) > 0)
  return n.length > 1 ? n.filter((r) => r.id !== t.previousOpener) : e
}
function chooseLionAttack(t, e = t.remaining) {
  return lionBrain.next(t.mind, ln(t, e), t.random, t)
}
function setLionMotion(t, e, n) {
  ;(e !== t.motion && (t.motionTime = 0), (t.motion = e), (t.yaw = n))
}
function ct({ boss: t, player: e, velocity: n, hard: r, arena: a }, i) {
  let { radius: o } = a,
    s = i.forecast
  if (!s || !n) return X(e)
  let d = lengthXZ(n.x, n.z)
  if (d < 0.84) return X(e)
  let p = Math.max(0.1, distanceXZ(t, e)),
    u = Math.min(s * (r ? 1 : 0.73), (0.94 * p) / d),
    w = yawTo(t, e),
    v = n.x * sinAngle(w) + n.z * cosAngle(w),
    z = n.x * cosAngle(w) - n.z * sinAngle(w),
    A = fe(t, w + (z * u) / p, p + v * u),
    I = {
      x: e.x + n.x * u,
      z: e.z + n.z * u,
    },
    D = Y(I, A, 0.83 * square(z / d))
  return (clampToRing(D, o - 0.03), D)
}
function Fe({ radius: t }, e, n, r) {
  ;((e.target = fe(r, yawTo(n, r), 5.11)), clampToRing(e.target, t - 0.94))
  let a = Math.max(distanceXZ(n, e.target), distanceXZ(n, r) + 1.37)
  e.track = {
    ...n,
    yaw: yawTo(n, e.target),
    length: a,
  }
}
function pn(t, e, n) {
  let { radius: r } = t.arena,
    a = ct(
      {
        boss: e.origin,
        player: t.player,
        velocity: t.velocity,
        hard: e.hardLead,
        arena: t.arena,
      },
      e,
    ),
    i = distanceXZ(e.mark, a)
  i < 1e-4 ||
    ((e.mark = Y(e.mark, a, Math.min(1, (9.2 * n) / i))),
    e.follows === 'track'
      ? Fe(t.arena, e, e.track, e.mark)
      : ((e.end = X(e.mark)), clampToRing(e.end, r - 1.23), (e.line = yawTo(e.gate, e.end))))
}
function beginLionAttack(t, e) {
  let { boss: n, player: r } = t,
    a = ct(t, e),
    i = yawTo(n, a),
    { weight: o, ...s } = e,
    d = {
      ...s,
      origin: X(n),
      target: a,
      elapsed: 0,
      direction: i,
      resolved: !1,
    }
  return (
    d.follows && ((d.mark = a), (d.hardLead = t.hard)),
    d.extra
      ? rt(
          {
            ...t,
            player: {
              ...r,
            },
            boss: {
              ...n,
            },
            emit: () => {},
          },
          d,
        )
      : ((d.facing = i + (d.facingOffset ?? 0)), (d.initial = n.yaw), Pe.get(d.id).setup?.(t, d)),
    t.nightmare && Ge(t, d),
    d
  )
}
function advanceLionAttack(t, e, n) {
  ;(e.elapsed < e.lockAt && pn(t, e, Math.min(n, e.lockAt - e.elapsed)), (e.elapsed += n))
  let r = t.boss
  if (e.extra) return ze(t, e, n)
  let a = e.elapsed,
    i = r.yaw
  ;((r.yaw = se(e)), Pe.get(e.id).step?.(t, e, a, n, i))
}
function checkLionContact(t, e, n = 0) {
  if (t.sunMarks) {
    let i = Ne(t, e, n, Z.height)
    if (i) return i
  }
  if (t.extra) return at(t, e, n)?.kind
  let r = Pe.get(t.id),
    a = r.sweep?.(t, e)
  if (a) return a
  if (!(t.elapsed < t.wind || t.elapsed > t.wind + t.active || !r.contains(t, e, n))) return r.touch(t, e)
}
var huntSpeedLimits = Object.freeze({
    drive: 5.2,
    brake: 7,
    lateral: 6.5,
    speed: 13.9,
  }),
  huntRadius = (t) => t.radius - 1.22
function distanceToArenaEdge(t, e, n = e.yaw) {
  let r = B(g, n, e)
  return Math.max(
    0,
    Math.sqrt(Math.max(0, square(huntRadius(t)) - square(e.x) - square(e.z) + square(r))) - r,
  )
}
function predictIntercept({ boss: t, player: e, velocity: n, hard: r, arena: a }) {
  let i = distanceXZ(t, e),
    o = yawTo(t, e),
    s = B(g, o, n),
    d = B(g, o + O, n),
    p = clamp((i - 2) / Math.max(5, t.speed - s), 0, r ? 1.35 : 0.89),
    u = F(
      a,
      {
        x: e.x + n.x * p,
        z: e.z + n.z * p,
      },
      0.03,
    ),
    w = o + shortestAngleDelta(o, yawTo(t, u)) * (r ? 0.94 : 0.73)
  return {
    gap: i,
    line: o,
    radial: s,
    crossing: d,
    intercept: w,
    angle: shortestAngleDelta(t.yaw, o),
    error: shortestAngleDelta(t.yaw, w),
  }
}
function steerLion(t, e, n, r, a = 0) {
  let i = t.boss,
    o = i.speed,
    s = distanceToArenaEdge(t.arena, i),
    d = 5.48 * a,
    p = Math.sqrt(square(d) + 2 * 5.48 * Math.max(0, s - 0.2)) - d,
    u = clamp(n, 0, Math.min(huntSpeedLimits.speed, p)),
    w = t.integrated ? (t.hard ? 10.8 : 8.55) : huntSpeedLimits.drive,
    v = clamp((u - o) / r, -huntSpeedLimits.brake, w),
    z = t.integrated && !t.attack?.hunting ? smoothStep01((3.1 - o) / 1.71) : 0,
    A = Math.min(2.85 + 1.1 * z, huntSpeedLimits.lateral / Math.max(1, o + Math.max(0, v) * r)),
    I = lerp(p < o + 0.25 ? 0.51 : 0.81, 0.96, z),
    D = clamp(shortestAngleDelta(i.yaw, e) * (5.2 + 2.8 * z), -A, A),
    S = v ? clamp(D, -A * I, A * I) : D
  a && o + 0.44 >= p && distanceToArenaEdge(t.arena, i, i.yaw + S * r) < s && (S = 0)
  let q = S * (o + Math.max(0, v) * r),
    Re = Math.sqrt(Math.max(0, 1 - square(q / huntSpeedLimits.lateral))),
    Oe = clamp(v, -huntSpeedLimits.brake * Re, w * Re)
  ;((i.speed = Math.max(0, o + Oe * r)),
    ((t.hunt ?? t.predator).accel = Oe),
    moveWithinRadius(i, i.yaw + S * 0.5 * r, (o + i.speed) * 0.5 * r, huntRadius(t.arena)),
    (i.yaw += S * r))
}
function moveLion(t, e, n, r) {
  let a = t.boss
  ;(steerLion(t, e, n, r), updateLionGait(a, Math.abs(shortestAngleDelta(a.yaw, e)) > 0.12))
}
function updateLionGait(t, e = !1) {
  let n = t.speed > (t.motion === 'run' ? 3.15 : 3.7)
  setLionMotion(t, n ? 'run' : t.speed > 0.14 || e ? 'walk' : 'idle', t.yaw)
}
var dt = 2.82,
  ht = 4.55
function pt(t, { angle: e, crossing: n, gap: r, line: a }, i) {
  if (Math.abs(e) > dt && Math.abs(t.gait.turning) > 1) return t.yaw + Math.sign(t.gait.turning) * dt
  let o = clamp((n / Math.max(2.5, r)) * 0.13, -0.27, 0.27)
  if (i === void 0) return a + o
  let s = smoothStep01((Math.abs(e) - 0.46) / 0.97),
    d = clamp(shortestAngleDelta(a, i), -0.49, 0.49)
  return a + lerp(d, o, s)
}
function jr(t, e, n, r) {
  if (!t.integrated || !e.detached) return
  let { boss: a } = t,
    i = e.elapsed < e.wind + 0.14
  if (i && !e.approaching) {
    if (
      !t.profile ||
      !t.hard ||
      e.pursuitDelay == null ||
      e.elapsed < e.pursuitDelay ||
      e.detachedOrb === !1 ||
      e.elapsed >= e.wind ||
      distanceXZ(a, t.player) <= 5.4
    )
      return
    e.approaching = !0
  }
  a.yaw = r
  let o = predictIntercept(t),
    { gap: s, angle: d, line: p, intercept: u } = o,
    w = Math.sqrt(2 * huntSpeedLimits.brake * Math.max(0, s - (i ? ht : 2.69))),
    v = clamp(cosAngle(d)),
    z = s > ht,
    A = Math.min(z ? (t.hard ? 9.8 : 8.2) : 1.53, w),
    I = pt(a, o, z ? u : void 0),
    D = a.speed < 0.15 ? clamp((2.74 - s) * 4.5, 0, 2.35) * v : 0,
    S = e.braceSpeed ?? 0
  ;((e.braceSpeed = S + clamp(D - S, -11 * n, 8.5 * n)),
    moveLion(t, I, e.braceSpeed > 0.04 ? 0 : A * v, n),
    e.braceSpeed > 0 &&
      (moveWithinRadius(a, p, -e.braceSpeed * n, huntRadius(t.arena)), updateLionGait(a, !0)),
    (e.coursing = !i),
    (e.running = a.motion === 'run'))
}
function separateLionAndPlayer(t) {
  let { radius: e } = t.arena,
    { boss: n, player: r, battle: a } = t
  if (r.dashing || n.y > 0.56 || r.y > 0.74 || (a.clock < a.invulnerable && a.attack?.id !== 'hurt')) return
  let o = 1.52 - 0.32 * (t.attack?.kind === 'bite' ? t.attack.winding : 0),
    s = c(n, n.yaw, clamp(B(n, n.yaw, r), -0.86, o)),
    d = distanceXZ(s, r)
  if (d >= 1.25) return
  let p = d < 0.01 ? n.yaw + O * t.hunt.side : yawTo(s, r)
  moveWithinRadius(r, p, Math.min(0.16, 1.25 - d), e)
}
function Dr(t, e, n) {
  let { radius: r } = t.arena,
    { hunt: a } = t,
    { gap: i, radial: o, intercept: s, error: d, angle: p } = e,
    u = lengthXZ(t.player.x, t.player.z) > r - 3.25 && i > 3.78,
    w = u
      ? yawTo(
          t.boss,
          F(
            t.arena,
            {
              x: t.player.x + t.velocity.x * 0.48,
              z: t.player.z + t.velocity.z * 0.48,
            },
            3.1,
          ),
        )
      : s,
    v = t.integrated ? pt(t.boss, e, w) : w,
    z = Math.abs(u || t.integrated ? shortestAngleDelta(t.boss.yaw, v) : d),
    A = a.brakeEarly ? 3.7 : 5.65,
    I = Math.sqrt(2 * A * Math.max(0, i - 2.35)) + o * 0.68,
    D = clamp(I, 1.55, huntSpeedLimits.speed - 2.6 * a.effort),
    S = clamp(cosAngle(z) + 0.045),
    q = Math.abs(p) > 1.68 ? 0 : D * S * S
  moveLion(t, v, q, n)
}
function Wr(t, e, n) {
  let { boss: r, hunt: a } = t,
    { gap: i, line: o, radial: s, intercept: d } = e
  if (a.exit) {
    let D = yawTo(r, a.exit),
      S = clamp(1.42 * cosAngle(shortestAngleDelta(r.yaw, D)))
    return moveLion(t, D, 5.85 * S, n)
  }
  let p = a.mode === 'circle',
    u = p ? clamp(1.44 - (i - 4) * 0.105, 0.72, 1.88) : 0.22,
    w = o + u * a.side,
    v = distanceToArenaEdge(t.arena, r, w) < 1.3 ? yawTo(r, g) : w,
    z = lerp(0.75, 1.7, clamp((i - 3.1) / 6)),
    A = p ? 1.85 : s < -1.2 ? 0.8 : z,
    I = p ? v : d + a.side * u
  moveLion(t, I, A * clamp(cosAngle(shortestAngleDelta(r.yaw, I))), n)
}
var ke = {
    swipe: {
      id: 1,
      key: 'hunt-swipe',
      name: 'Swipe',
      motion: 'claw',
      frame: 20,
      hit: 44,
      active: 0.19,
      landing: 'swipe',
      countered: !0,
      alwaysPerfect: !0,
      roll: 'always',
    },
    bite: {
      id: 2,
      key: 'hunt-bite',
      name: 'Bite',
      motion: 'lock02',
      frame: 18,
      hit: 60,
      active: 0.18,
      seizes: 'any',
    },
    rush: {
      id: 7,
      key: 'hunt-rush',
      name: 'Shoulder rush',
      motion: 'lock07',
      frame: 14,
      hit: 55,
      active: 0.38,
      afoot: !0,
    },
    pounce: {
      id: 8,
      key: 'hunt-pounce',
      name: '扑击',
      motion: 'pounce',
      frame: 33,
      hit: 71,
      active: 0.16,
    },
  },
  huntMoves = Object.values(ke).map(({ key: t, name: e }) => ({
    key: t,
    name: e,
  })),
  huntMoveKey = (t) => ke[t].key
function availableHuntMoves(t) {
  let e = t.decisions.at(-1),
    n = new Set()
  for (let [r, a] of Object.entries(ke))
    a.motion !== e?.motion && !t.decisions.some((i) => i.kind === r) && n.add(r)
  return n
}
function fn(t, e, n, r) {
  let a = t.hunt.last?.kind
  if (a === n) return !0
  if (a === e) return !1
  let i = t.decisions.at(-2)
  if (i && a === t.decisions.at(-3)?.kind) {
    if (i.kind === e) return !1
    if (i.kind === n) return !0
  }
  let o = i?.result === 'interrupt' ? 0.5 : 0.21,
    s = i?.kind === e ? -o : i?.kind === n ? o : 0
  return t.random() < clamp(r + s, 0.04, 0.96)
}
function ve(t, e) {
  let { player: n, velocity: r } = t
  return F(
    t.arena,
    {
      x: n.x + r.x * e,
      z: n.z + r.z * e,
    },
    0.02,
  )
}
function gt(t, e) {
  let n = t.boss,
    r = e ? clamp(0.37 + n.speed * 0.021, 0.44, 0.64) : 0,
    a = e ? 0.32 + r : 0.54,
    i = e ? 2.18 : 1.97,
    o = a + (e ? 0.035 : 0.075),
    s = o * (t.hard ? 0.94 : 0.77),
    d = ve(t, s),
    p = distanceXZ(n, d) - i,
    u = a - r,
    w = (p - (n.speed * u) / 2) / (o - u / 2),
    v = clamp(w, Math.max(0, n.speed - 5.4 * u), Math.min(huntSpeedLimits.speed, n.speed + 4.85 * u)),
    z = (n.speed + v) * 0.5 * u + v * r,
    A = shortestAngleDelta(n.yaw, yawTo(n, d)),
    I = distanceToArenaEdge(t.arena, n, n.yaw + A * 0.5)
  if (
    Math.abs(A) > Math.min(0.58, 0.115 + (u * 5.35) / Math.max(1, n.speed)) ||
    v < (e ? 3.1 : 3.7) ||
    I < z + square(v) / 12 + 0.24
  )
    return
  let D = p - z
  if (!(D < -0.58 || D > (e ? 0.64 : 0.8 + v * 0.13)))
    return {
      kind: e ? 'pounce' : 'rush',
      speed: v,
      airTime: r,
      wind: a,
      predicted: d,
    }
}
function chooseHuntAttack(t, e) {
  let { boss: n, hunt: r } = t,
    { gap: a, crossing: i, angle: o, radial: s } = e,
    d = r.last?.kind,
    p = (S) => (t.integrated ? r.available.has(S) : d !== S),
    u = p('bite'),
    w = p('swipe')
  if (r.outflanked > 0.51 && r.sinceStrike > 2.2) {
    if (!u && !w) return
    let S = w ? 'swipe' : 'bite',
      q = 0.65 + Math.abs(o) * 0.33
    return {
      kind: S,
      predicted: ve(t, q * 0.65),
      wind: q,
      airTime: 0,
    }
  }
  if (Math.abs(o) > 1.32) return
  if (!(r.brakeEarly && r.age < 3.5 && s < 2.85) && n.speed > 2.25 && a > 3.5 && a < 19) {
    let S = p('pounce') && gt(t, !0),
      q = p('rush') && gt(t, !1)
    if (S && (r.spring || (!q && n.speed < 4.5))) return S
    if (q) return q
    if (S && !p('rush')) return S
  }
  if (n.speed > 3.4 || Math.abs(o) > 0.79 || a > 4.08 || a + s * 0.38 > 4.5 || (!u && !w)) return
  let z = Math.abs(i) > 1.2,
    A = !w || (u && fn(t, 'bite', 'swipe', z ? 0.11 : a < 3 ? 0.69 : 0.35)),
    I = (A ? 0.54 : 0.64) + 0.1 * t.random(),
    D = ve(t, I * 0.56)
  return {
    kind: A ? 'bite' : 'swipe',
    predicted: D,
    airTime: 0,
    wind: I,
  }
}
function beginHuntAttack(t, e, n) {
  let { boss: r, hunt: a } = t,
    { kind: i, predicted: o, airTime: s } = e,
    d = ke[i],
    p = d.seizes && t.profile?.cadence,
    u = Math.max(e.wind, p?.bite ?? 0),
    w = e.side ?? (Math.abs(n.crossing) > 0.72 ? Math.sign(n.crossing) : a.side),
    v = i === 'rush' || i === 'pounce',
    z = i === 'pounce' ? u - s : i === 'rush' ? u - 0.32 : u - (p?.commit ?? (e.retaliation ? 0.135 : 0.24)),
    A = {
      x: r.x,
      z: r.z,
    },
    I = (t.attack = {
      ...d,
      kind: i,
      side: w,
      origin: A,
      target: o,
      wind: u,
      airTime: s,
      lockAt: z,
      hunting: !0,
      retaliation: !!e.retaliation,
      facing: r.yaw,
      elapsed: 0,
      live: !1,
      running: i === 'rush',
      flight: !1,
      resolved: !1,
      moving: v,
      startSpeed: r.speed,
      speed: e.speed,
    }),
    D = e.retaliation
      ? {
          retaliation: i,
        }
      : {
          kind: i,
        }
  ;(t.decisions.push({
    time: t.time,
    id: I.id,
    ...D,
    origin: A,
    side: w,
    target: o,
    wind: u,
  }),
    setLionMotion(r, d.motion, r.yaw),
    (r.motionTime = 0),
    t.emit(t.integrated ? 'ambush' : 'tell', A, I.id))
}
function un(t, e, n, r) {
  let a = t.boss,
    i = e.wind - e.elapsed,
    o = Math.max(0, distanceXZ(a, e.target) - (e.kind === 'swipe' ? 2.61 : 2.54)),
    d = clamp(o / Math.max(0.15, i), 0, 2.9) * smoothStep01((0.46 - i) / 0.23)
  steerLion(t, n, i > 0 ? d : 0, r)
}
function wn(t, e, n, r) {
  let { boss: a } = t,
    i = e.elapsed - e.wind
  if (e.kind === 'pounce' && i >= -e.airTime && i < 0) {
    let d = 1 + i / e.airTime
    ;((e.flight = !0),
      (a.y = 4.905 * square(e.airTime) * d * (1 - d)),
      moveWithinRadius(a, a.yaw, a.speed * r, huntRadius(t.arena)),
      (t.hunt.accel = 0))
    return
  }
  ;((e.flight = !1), (a.y = 0))
  let o = clamp(e.elapsed / (e.wind - e.airTime)),
    s = i < 0 ? lerp(e.startSpeed, e.speed, o) : 0
  steerLion(t, n, s, r, i < 0 ? e.airTime : 0)
}
function yn(t) {
  let e = t.elapsed - t.wind
  return t.kind === 'pounce'
    ? e < -t.airTime
      ? (16 * t.elapsed) / t.lockAt
      : 16 + 17 * clamp(1 + e / t.airTime) + Math.max(0, e) * 24
    : t.kind === 'rush' && e > 0
      ? lerp(14, 52, t.progress)
      : t.frame * t.winding + Math.max(0, e) * 24
}
function advanceHuntAttack(t, e) {
  let { attack: n, boss: r } = t
  if (
    ((n.elapsed += e),
    (n.winding = clamp(n.elapsed / n.wind)),
    (n.progress = clamp((n.elapsed - n.wind) / n.active)),
    (n.live = n.elapsed >= n.wind && n.elapsed < n.wind + n.active),
    n.elapsed < n.lockAt)
  ) {
    let i = (n.wind - n.elapsed) * (t.hard ? 0.9 : 0.65)
    n.target = ve(t, i)
  }
  let a = n.elapsed < n.lockAt ? yawTo(r, n.target) : n.facing
  ;(n.moving ? wn(t, n, a, e) : un(t, n, a, e), (n.facing = r.yaw), (r.motionTime = yn(n) / 24))
}
function checkHuntContact({ boss: t, player: e, attack: n }) {
  if (!n.live || n.damaged || n.evaded) return
  let r = B(t, t.yaw, e),
    a = B(t, t.yaw + O, e),
    i = (o, s, d) => square(r - o) + square(a - s) < d * d
  switch (n.kind) {
    case 'swipe': {
      let { across: o, height: s, reach: d } = qe(n, n.progress * n.active)
      if (e.y < s + 0.56 && i(d + 0.22, o, 1.08)) return 'gold'
      break
    }
    case 'bite':
      if (e.y < pe.height && i(pe.reach, 0, pe.bite)) return 'high'
      break
    case 'pounce': {
      let o = n.elapsed - n.wind >= 0.038
      if (e.y < 1.18 && (i(1.96, n.side * 0.49, 1.19) || (o && i(2.04, -n.side * 0.49, 1.19)))) return 'high'
      break
    }
    case 'rush':
      if (e.y < 1.7 && i(1.62, 0, 1.39)) return 'high'
  }
}
export {
  tryDisarmFocus,
  createPlayerRead,
  updatePlayerRead,
  lionAttacks,
  meetsAttackNeeds,
  attackWeight,
  lionBrain,
  chooseLionAttack,
  setLionMotion,
  beginLionAttack,
  advanceLionAttack,
  checkLionContact,
  huntSpeedLimits,
  huntRadius,
  distanceToArenaEdge,
  predictIntercept,
  steerLion,
  moveLion,
  updateLionGait,
  jr as t,
  separateLionAndPlayer,
  Dr as v,
  Wr as w,
  huntMoves,
  huntMoveKey,
  availableHuntMoves,
  fn as A,
  chooseHuntAttack,
  beginHuntAttack,
  advanceHuntAttack,
  checkHuntContact,
}
