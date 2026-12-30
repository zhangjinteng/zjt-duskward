/** @import { Position, PlanarPoint } from '../../types/index.ts' */
/** @import { Heading, Registry } from './runtime.ts' */
/** @import { PlayerRead, LionContext, LionAttack, LionMove, LionArena, LionBoss, HuntKind, HuntDefinition,
 * HuntPlan, HuntAttack, Hunting, Forecast, Intercept, Weight, ExtraMove, CoreMove, Shade, ShadeSpec } from './lion.ts' */
// 先更新对玩家动作的观察，再筛掉条件不符的攻击并计算权重。选择与执行分开，保持随机数消费顺序。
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
import { frontalArea, stripArea, sectorArea, inArea, moveSlug } from './actions.ts'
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
var /** @type {(move:LionMove, role:string) => boolean} */ Q = (t, e) => t.roles.includes(e)
/** @returns {PlayerRead} */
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
/** @param {LionContext} t @param {number} e */
function updatePlayerRead(t, e) {
  let { read, velocity, boss, player, battle } = t,
    yaw = yawTo(boss, player),
    d = sinAngle(yaw),
    p = cosAngle(yaw),
    u = velocity.x * d + velocity.z * p,
    w = velocity.x * p - velocity.z * d,
    v = 1 - expScalar(-e * 1.9)
  ;((read.retreat += (clamp(u / 4) - read.retreat) * v),
    (read.orbit += (clamp(w / 4, -1, 1) - read.orbit) * v),
    (read.plant += (clamp(1 - lengthXZ(velocity.x, velocity.z) / 2.4) - read.plant) * v),
    (read.air += (+(player.y > 0.26) - read.air) * v),
    (read.volley += (+(!!battle.kit.ranged && !!battle.attack && !player.dashing && battle.attack.id !== 'hurt') - read.volley) * v),
    (read.evade *= expScalar(-e * 0.36)),
    read.last !== battle.attack &&
      ((read.last = battle.attack),
      (read.last?.id === 'roll' || read.last?.id === 'dash') && (read.evade = clamp(read.evade + 0.78))))
}
/** @param {LionContext} t @param {LionMove} e */
function Ke(t, e) {
  let { radius } = t.arena
  if (!t.integrated || !t.read) return 1
  let { boss, player, read, hard } = t,
    distance = distanceXZ(boss, player),
    fraction = clamp((lengthXZ(player.x, player.z) - radius + 4.7) / 3.8),
    fraction2 = clamp((distance - 4.3) / 4.8),
    u = Math.max(read.retreat, read.volley * 0.8, fraction2),
    w = Q(e, 'displacement'),
    v = 1
  return (
    Q(e, 'intercept') && (v += u * (1.25 + fraction2 * 1.8)),
    w && (v *= 0.34 + fraction2 * 1.68 + clamp(read.retreat)),
    Q(e, 'close') && (v += 2.45 * (1 - fraction2)),
    Q(e, 'sweep') && (v += 3.5 * Math.abs(read.orbit) + fraction * 0.89),
    Q(e, 'trap') && (v += 1.92 * read.plant + fraction * 0.71 + read.evade * 1.84),
    e.response === 'jump' && (v *= 1 - read.air * 0.8),
    w && t.history[0] && Q(t.history[0], 'displacement') && (v *= 0.34),
    hard ? v : 1 + (v - 1) * 0.67
  )
}
var /** @type {Weight} */ weight = (t, e) => (e.reach ? 1.21 : 0.76),
  /** @type {Weight} */ weight2 = ({ rear, gap }) => (rear ? 0.85 : gap < 3.81 ? 2.91 : 1.45),
  /** @type {Weight} */ weight3 = ({ rear }) => (rear ? 4.4 : 0.47),
  /** @type {Weight} */ weight4 = ({ fleeing, gap }) => (fleeing ? 3.25 : gap > 6 ? 1.85 : 0.35),
  /** @type {Weight} */ Ve = ({ gap }) => (gap > 18 ? 2.09 : 0.52),
  /** @type {Weight} */ ee = ({ gap }) => (gap < 4.71 ? 2.16 : 0.76),
  /** @type {Weight} */ te = ({ rear }) => (rear ? 0.34 : 1.29),
  /** @type {Weight} */ ne = ({ gap }) => (gap > 8 ? 1.35 : 0.57),
  /** @type {Weight} */ Ze = ({ radial, arena: { radius } }) => (/** @type {number} */ (radial) > radius * 0.4 && /** @type {number} */ (radial) < radius * 0.8 ? 1.57 : 0.25),
  /** @type {Weight} */ be = ({ fleeing }) => (fleeing ? 1.82 : 0.84),
  /** @type {Weight} */ Qe = ({ radial, arena }) => (/** @type {number} */ (radial) > arena.radius * 0.61 ? 2.16 : 0.66),
  /** @type {Weight} */ Ue = ({ gap, boss, player, arena }) =>
    arena.gates.some((gate) => $(m(boss, gate, arena.shelter), player)) ? 2.42 : gap < 4.85 ? 1.43 : 0
var ft = /** @type {ExtraMove} */ ({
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
    step({ boss, arena }, n) {
      let fraction = smoothStep01((n.winding - 0.5) / 0.5)
      ;(W(boss, n.origin, F(arena, c(n.origin, n.direction, 2.81)), fraction),
        T(n, c(n.origin, n.direction, 0.76), n.direction, n.reach - 0.76, 2.64))
    },
  }),
  ut = /** @type {ExtraMove} */ ({
    id: 3,
    launches: !0,
    forecast: 0.54,
    family: 'paws',
    motion: 'lock03',
    roles: ['close'],
    weight: weight2,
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
  }),
  wt = /** @type {ExtraMove} */ ({
    id: 4,
    forecast: 0.83,
    family: 'paws',
    motion: 'lock04',
    roles: ['sweep', 'close'],
    weight: weight2,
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
    step({ boss }, e) {
      let fraction = smoothStep01(e.progress)
      ;(W(boss, e.origin, e.end, fraction),
        (boss.y = -0.32 * square(sinAngle(fraction * Math.PI * 2)) + 0.21 * sinAngle(Math.PI * fraction)))
      let r = c(boss, e.direction, 0.15)
      ;(C(e, c(e.origin, e.direction, 0.2), c(e.end, e.direction, 1.1), 3.6, 'high', !1),
        e.live && T(e, c(r, e.direction, -1.12), e.direction, 2.55, 3.6))
    },
  }),
  yt = /** @type {ExtraMove} */ ({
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
  }),
  vt = /** @type {ExtraMove} */ ({
    id: 6,
    family: 'paws',
    motion: 'lock06',
    roles: ['close'],
    punishesRear: !0,
    weight: weight3,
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
  }),
  kt = /** @type {ExtraMove} */ ({
    id: 7,
    guardWithin: 4.05,
    afoot: !0,
    forecast: 0.95,
    family: 'hunt',
    motion: 'lock07',
    roles: ['intercept', 'displacement'],
    weight: weight4,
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
    step({ boss }, e) {
      let progress = e.progress
      W(boss, e.origin, e.end, smoothStep01(progress))
      let r = c(boss, e.direction, 1.63)
      ;(C(e, e.origin, c(e.end, e.direction, 4.66), 3.03, 'gold', !1),
        e.live && j(e, r, 3.03, 'gold'),
        x(e, 'shard', r, 2.04, 0.48))
    },
  }),
  xt = /** @type {ExtraMove} */ ({
    id: 10,
    afoot: !0,
    family: 'hunt',
    motion: 'lock10',
    roles: ['intercept', 'displacement'],
    weight: weight4,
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
    setup({ velocity, arena }, n) {
      let r = velocity && lengthXZ(velocity.x, velocity.z) > 1.1 ? atan2Angle(velocity.x, velocity.z) : n.direction,
        a = velocity ? clamp(lengthXZ(velocity.x, velocity.z) * 0.93, 0, 5.63) : 0,
        target = F(arena, c(n.target, r, a), 1.9),
        yaw = yawTo(n.origin, target)
      ;((n.hook = F(arena, c(target, yaw, -2.9, 0.13), 2.9)),
        (n.angle = yaw - O),
        (n.runup = c(n.hook, n.angle, 2.9)),
        (n.facing = yawTo(n.origin, n.runup)),
        (n.wind += distanceXZ(n.origin, n.runup) / 17))
    },
    step({ boss }, e) {
      let n = e.angle + 1.92 * e.progress,
        r = c(e.hook, n, 2.9)
      ;(W(boss, e.origin, r, clamp((e.elapsed - 0.39) / (e.wind - 0.39))),
        (boss.yaw += shortestAngleDelta(boss.yaw, n + O) * smoothStep01((e.winding - 0.5) / 0.5)),
        b(e, e.hook, 0.15, 5.65, e.angle + 0.96, 1.82, 'high', !1),
        e.live && j(e, r, 2.75))
    },
  }),
  Mt = /** @type {ExtraMove} */ ({
    id: 11,
    forecast: 1.03,
    family: 'hunt',
    motion: 'lock11',
    roles: ['intercept', 'displacement'],
    weight: weight4,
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
      let { radius } = t.arena,
        origin = c(e.target, e.direction, 3.34),
        a = distanceXZ(origin, g) > radius - 0.84
      ;((e.end = F(t.arena, a ? c(e.target, e.direction, 0, 3.35 * e.side) : origin)),
        distanceXZ(e.end, e.target) < 1.51 &&
          (e.end = F(t.arena, c(e.target, e.direction, 0, -3.35 * e.side))),
        (e.facing = yawTo(e.origin, e.end)),
        (e.brake = yawTo(e.end, e.target)),
        (e.wind += Math.max(0, distanceXZ(e.origin, e.end) - 11) / 16))
    },
    step({ boss }, e) {
      let n = (e.wind * 20) / 46
      ;((e.flight = e.elapsed > n && e.elapsed < e.wind),
        W(boss, e.origin, e.end, (e.elapsed - n) / (e.wind - n), 3.14))
      let fraction = clamp((e.elapsed - n) / (e.wind - n))
      ;((boss.yaw += shortestAngleDelta(boss.yaw, e.brake) * smoothStep01((fraction - 0.19) / 0.81)),
        e.elapsed >= e.wind && Object.assign(boss, c(e.end, e.brake, smoothStep01(e.progress) * 0.51)),
        j(e, e.end, 1.3, 'safe'),
        b(e, e.end, 1.3, 9.8, e.brake, 1.39))
    },
  }),
  bt = /** @type {ExtraMove} */ ({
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
    step({ boss }, e) {
      let n = boss.motionTime * 24,
        fraction = clamp((n - 22) / 21)
      ;(W(boss, e.origin, e.end, fraction),
        (boss.y =
          -4.19 * (smoothStep01((n - 13) / 15) - smoothStep01((n - 43) / 16)) +
          0.31 * sinAngle(e.progress * Math.PI)))
      let distance = distanceXZ(e.origin, e.end)
      T(e, e.origin, e.direction, distance, 0.36, 'guide')
      for (let index = 0; index < 5; index++) {
        let fraction2 = clamp(fraction - (0.52 * index) / Math.max(distance, 1))
        x(e, 'rock', c(e.origin, e.direction, distance * fraction2), lerp(0.14, -0.19, index / 4), 0.49)
      }
      j(e, e.end, 7.75)
    },
  }),
  Xe = [ft, ut, wt, yt, vt, kt, xt, Mt, bt]
var zt = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena
      e.mouth = distanceXZ(e.target, g) > radius - 5 ? yawTo(e.target, g) : e.direction
    },
    step(t, e) {
      let n = lerp(6.87, 0.08, e.progress),
        r = 0.44 * (1 - smoothStep01((e.progress - 0.58) / 0.34))
      ;(b(e, e.target, Math.max(0, n - 0.91), n + 0.91, e.mouth + Math.PI, Math.PI - r),
        x(e, 'shard', c(e.target, e.mouth + r, n), 0.5, 0.62),
        x(e, 'shard', c(e.target, e.mouth - r, n), 0.5, 0.62))
    },
  }),
  Tt = /** @type {ExtraMove} */ ({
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
  }),
  At = /** @type {ExtraMove} */ ({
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
      let fraction = clamp(e.progress / 0.84)
      ;((e.rise = smoothStep01((e.winding - 0.58) / 0.42)), (e.flight = fraction))
      let r = c(e.origin, yawTo(e.origin, e.end), distanceXZ(e.origin, e.end) * fraction)
      if (fraction < 1) {
        C(e, r, e.end, 2.16, 'high', !1)
        let fraction2 = smoothStep01((fraction - 0.78) / 0.22),
          i = lerp(1.08 + 0.25 * sinAngle(2 * Math.PI * fraction), 0.39, fraction2)
        ;(x(e, 'rock', r, e.rise * i - 0.18, 2.16), e.live && j(e, r, 2.16))
      }
      if ((b(e, e.end, 0, 9.6, e.direction, 1.32, 'high', fraction >= 1), fraction >= 1))
        for (let index = -4; index <= 4; index++) {
          let i = c(e.end, e.direction + index * 0.33, (9.6 * (e.progress - 0.84)) / 0.16)
          x(e, 'rock', i, 1.07, 0.39)
        }
    },
  }),
  St = /** @type {ExtraMove} */ ({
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
      for (let index = 0; index < e.count; index++) {
        let a = (e.progress * (e.count + 2) - index) / 3
        if (a >= 1) continue
        let i = c(e.origin, e.direction, index * n),
          o = T(e, i, e.direction, n, 3.8, 'high', e.live && a >= 0)
        o.rise = o.active ? sinAngle(Math.PI * a) : 0
      }
    },
  }),
  Ft = /** @type {ExtraMove} */ ({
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
      for (let index = -4; index <= 4; index++) {
        let r = e.direction + index * 0.28,
          a = c(e.origin, r, 1.01 + e.progress * 37)
        ;(e.live ? T(e, c(a, r, -1.36), r, 2.18, 0.96) : T(e, e.origin, r, 38, 0.96, 'high', !1),
          x(e, 'shard', a, 1.24 + index * 0.15, 0.71, r))
      }
    },
  }),
  Pt = /** @type {ExtraMove} */ ({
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
    step({ player, arena }, n, r) {
      let { radius } = arena,
        i = T(n, n.origin, n.direction, n.reach + 1, 4.5, 'guide')
      if (!n.live && inArea(i.area, player) && !player.dashing) {
        let o = B(n.origin, n.direction, player),
          s = Math.min(Math.max(0, o - 1.66), r * 6.4 * smoothStep01(n.winding * 3))
        ;(Object.assign(player, c(player, n.direction, -s)), clampToRing(player, radius))
      }
      T(n, c(n.origin, n.direction, 0.64), n.direction, 7.61, 3.54)
    },
  }),
  Rt = /** @type {ExtraMove} */ ({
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
  }),
  Ot = /** @type {ExtraMove} */ ({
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
  }),
  jt = /** @type {ExtraMove} */ ({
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
      let fraction = smoothStep01((e.winding - 0.79) / 0.21),
        r = sinAngle(Math.min(1, e.winding / 0.79) * Math.PI * 4),
        a = c(e.target, e.direction, 0, (1 - fraction) * r * 0.89)
      ;(x(e, 'shard', a, 0.4 + (1 - fraction) * (6.63 - e.winding * 2.15), 1.38, e.direction + r * 0.83),
        b(e, e.target, 0, 6.1, 0, Math.PI, 'gold'))
    },
  }),
  It = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        progress = e.progress,
        a = c(g, e.axis, lerp(-radius, radius, progress)),
        i = 2.13,
        fraction = clamp(e.offset + 4.91 * e.side * sinAngle(progress * 3.68), -radius + i, radius - i),
        s = e.axis + O,
        d = c(a, s, -radius),
        p = c(a, s, fraction - i),
        u = c(a, s, fraction + i),
        w = c(a, s, radius)
      ;(C(e, d, p, 3.55), C(e, u, w, 3.55), C(e, p, u, 3.55, 'safe'))
    },
  }),
  _e = [zt, Tt, At, St, Ft, Pt, Rt, Ot, jt, It]
var Dt = /** @type {ExtraMove} */ ({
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
      for (let index = 0; index < a; index++)
        (index + 1) / a < e.progress ||
          T(e, c(e.origin, e.direction, index * i), e.direction, i, 2.34 + (e.growth * (index + 1)) / a, 'high', !1)
      e.live && j(e, r, n)
      for (let index2 = 0; index2 < 6; index2++) {
        let angle = (index2 * TAU) / 6 + 4 * e.elapsed
        x(e, 'rock', c(r, angle, n * 1.09), n * (1 + sinAngle(angle) * 0.76), 0.42 * n, angle)
      }
    },
  }),
  Wt = /** @type {ExtraMove} */ ({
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
      let fraction = smoothStep01((e.winding - 0.27) / 0.73),
        a = e.live ? lerp(0.47, 9.31, smoothStep01(e.progress)) : lerp(9.31, 0.47, fraction)
      ;(b(e, e.target, 9.31 - 0.14, 9.31, 0, Math.PI, 'high', !1),
        j(e, e.target, a),
        e.detachedOrb && x(e, 'orb', e.target, 1.82 + fraction * 7.75, 2.15))
    },
  }),
  Bt = /** @type {ExtraMove} */ ({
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
  }),
  Ct = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        rain = [e.target]
      for (let a of [8, 13])
        for (let index = 0; index < a; index++) {
          let target = c(e.target, e.direction + (TAU * index) / a + a * 0.15, a === 8 ? 5.16 : 10.27)
          distanceXZ(g, target) <= radius + 0.51 && rain.push(target)
        }
      e.rain = rain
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
  }),
  Lt = /** @type {ExtraMove} */ ({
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
        for (let index = 0; index < 5; index++) {
          let s = c(i, e.direction, ((n - 2.11) * (index + 0.5)) / 5)
          x(e, 'shard', s, 0.76, 0.88, e.direction - r * O)
        }
      }
    },
  }),
  Et = /** @type {ExtraMove} */ ({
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
    setup({ random, arena }, n) {
      let { gates, innerRing } = arena,
        i = gates.filter((gate) => B(g, gate.yaw, n.target) > -innerRing + 1.4)
      n.gate = i[Math.floor(random() * i.length)]
    },
    step(t, e) {
      let { radius, innerRing } = t.arena,
        a = lerp(radius, -innerRing, e.progress)
      ;(V(e, t.arena, c(g, e.gate.yaw, -innerRing), e.gate.yaw, 0.15, 'guide'),
        V(e, t.arena, c(g, e.gate.yaw, a), e.gate.yaw, 1.5))
    },
  }),
  qt = /** @type {ExtraMove} */ ({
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
    step({ boss, arena }, n) {
      let { radius, compassSpokes } = arena,
        fraction = clamp((n.winding - 0.22) / 0.78)
      ;((n.flight = fraction > 0 && fraction < 1),
        W(boss, n.origin, n.end, fraction, Math.min(3.21, distanceXZ(n.origin, n.end) * 0.19)),
        distanceXZ(n.origin, n.end) > 7 &&
          fraction < 0.72 &&
          ((boss.motion = 'leap'), (boss.motionTime = n.winding < 0.22 ? n.winding * 3 : 0.66 + fraction * 0.68)))
      for (let o = 0; o < compassSpokes; o += 2) {
        let s = n.offset + (o * TAU) / compassSpokes
        T(n, c(g, s, 1.28), s, radius - 1.28, 1.74)
      }
    },
  }),
  Ht = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        r = radius * (1 - e.progress)
      b(e, g, Math.max(0, r - 1.27), r + 1.27, 0, Math.PI, 'low')
    },
  }),
  Gt = /** @type {ExtraMove} */ ({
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
    setup({ random, arena }, n) {
      let { gates } = arena,
        a = gates.filter((gate) => distanceXZ(gate, n.target) > 7)
      n.gate = a[Math.floor(random() * a.length)]
    },
    step(t, battle) {
      let n = C(battle, battle.gate, battle.target, 2.75)
      battle.live && inArea(n.area, battle.origin) && (battle.stagger = 1.65)
    },
  }),
  Nt = /** @type {ExtraMove} */ ({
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
      let { innerRing, outerRing } = t.arena
      b(e, g, innerRing, outerRing)
      let distance = distanceXZ(e.target, g),
        i = Math.max(innerRing - distance, distance - outerRing)
      i > 0 && j(e, e.target, clamp(i - 0.38, 3.66, 5.28))
    },
  }),
  Kt = /** @type {ExtraMove} */ ({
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
    setup({ random, arena }, n) {
      let { radius, gates } = arena
      n.gate = gates[Math.floor(random() * gates.length)]
      let yaw = yawTo(n.target, g),
        o = distanceXZ(n.target, g) < 1.5 ? O : 0.93,
        s = radius * 0.89
      n.spots = [n.target, c(n.target, yaw - o, s), c(n.target, yaw + o, s)]
    },
    step(t, e) {
      for (let spot of e.spots)
        (b(e, spot, 6.39, 6.6, 0, Math.PI, 'high', !1),
          j(e, spot, 0.74 + 5.86 * e.progress),
          x(e, 'orb', spot, 0.67, 0.74))
    },
  }),
  $e = [Dt, Wt, Bt, Ct, Lt, Et, qt, Ht, Gt, Nt, Kt]
var Jt = /** @type {ExtraMove} */ ({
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
    setup({ plate, arena }, n) {
      let { gates, plateShade } = arena,
        i = /** @param {PlanarPoint} origin */ (origin) => Math.abs(shortestAngleDelta(n.direction, yawTo(origin, n.origin)))
      ;((n.gate = gates.reduce((p, u) => (i(p) < i(u) ? p : u))), plate && (n.cover = m(plate, n.gate, plateShade)))
      let distance = distanceXZ(n.origin, g),
        yaw = yawTo(g, n.origin),
        d = (n.side * 3.61) / Math.max(distance, 3.61)
      n.end = distance > 3.61 ? c(g, yaw + d, distance) : c(n.origin, n.direction + O, 3.61 * n.side)
    },
    step({ boss, arena }, n) {
      let { shelter } = arena
      ;(W(
        boss,
        n.origin,
        n.end,
        smoothStep01(0.14 * smoothStep01((n.winding - 0.46) / 0.54) + 0.86 * n.progress),
      ),
        (n.shade = m(boss, n.gate, shelter)))
    },
  }),
  Yt = /** @type {ExtraMove} */ ({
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
      let { radius, gates } = t.arena,
        [gate, other] = [...gates].sort((target, target2) => distanceXZ(e.target, target) - distanceXZ(e.target, target2))
      ;((e.gate = gate), (e.other = other))
      let yaw = yawTo(gate, e.target),
        gap = F(t.arena, c(e.target, yaw, 4.26, 1.63 * e.side), 2.65),
        distance = distanceXZ(gate, e.target)
      if (distanceXZ(gate, gap) < distance + 1.96) {
        let yaw2 = yawTo(gate, g),
          u = distance + 2.26,
          distance2 = distanceXZ(gate, g),
          v = (square(distance2) + square(u) - square(radius - 1.5)) / (2 * distance2 * u),
          z = acosAngle(clamp(v, -1, 1)),
          fraction = clamp(shortestAngleDelta(yaw2, yaw), -z, z)
        Object.assign(gap, c(gate, yaw2 + fraction, u))
      }
      ;((e.walls = [gate, other].map((gate2, index) => {
        let yaw3 = yawTo(gate2, gap),
          v = shortestAngleDelta(yaw3, yawTo(gate2, e.target)),
          z = index === 0 ? Math.sign(v || -e.side) : e.side
        return {
          gate: gate2,
          yaw: yaw3,
          length: distanceXZ(gate2, gap) - 1.74,
          offset: z * (index === 0 ? Math.max(0.68, Math.abs(v) + 0.09) : 0.68),
        }
      })),
        (e.gap = gap))
    },
    step(t, e) {
      j(e, e.gap, 1.22, 'safe')
      for (let wall of e.walls) {
        let { gate, yaw, length, offset } = wall,
          s = yaw + offset * (1 - smoothStep01(e.progress))
        ;(T(e, gate, s, length, 1.49),
          b(e, gate, length - 0.15, length + 0.15, yaw + offset / 2, Math.abs(offset) / 2, 'high', !1),
          x(e, 'shard', c(gate, s, length), 1.37, 1.06))
      }
    },
  }),
  Vt = /** @type {ExtraMove} */ ({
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
      let { radius, gates } = t.arena,
        a = /** @param {PlanarPoint} origin */ (origin) => distanceXZ(origin, e.origin) + distanceXZ(origin, e.target)
      ;((e.gate = gates.reduce((i, o) => (a(i) < a(o) ? i : o))),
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
        (e.active = 0.34 + (radius * 2) / 18))
    },
    step({ boss, arena }, n) {
      let { gateHeight } = arena,
        a = n.elapsed - n.ascent.peak,
        fraction = clamp(a / n.down)
      ;((boss.yaw += shortestAngleDelta(boss.yaw, n.line) * smoothStep01((a + 0.41) / 0.76)),
        a < 0
          ? le(boss, n, gateHeight * 0.72, 0.52, 1.5)
          : ((n.running = !1),
            (n.flight = fraction < 1),
            W(boss, n.gate, n.end, fraction, 3.24),
            (boss.y += gateHeight * 0.72 * (1 - fraction)),
            n.live || (boss.motionTime = 1.5 + fraction)))
      let o = n.elapsed - n.wind
      o < 0.22 && V(n, arena, n.end, n.line + O, 4.45)
      for (let s of [-1, 1]) {
        let d = c(n.end, n.line, 0, s * (5.26 + 18 * Math.max(0, o - 0.34)))
        V(n, arena, d, n.line + O, 1.25, 'low', o >= 0.34)
      }
    },
  }),
  Zt = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena
      e.crack = distanceXZ(g, e.target) > radius - 5 ? yawTo(e.target, g) : yawTo(e.target, e.origin)
    },
    shielded: (t, e) => distanceXZ(t.player, e.target) > e.cageRadius + 0.18,
    step(t, e) {
      ;((e.cageRadius = lerp(3.41, 0.07, smoothStep01(e.progress))),
        (e.focus = c(e.target, e.crack, e.cageRadius)),
        b(e, e.target, Math.max(0, e.cageRadius - 0.5), e.cageRadius + 0.5))
    },
  }),
  Qt = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        fraction = clamp(distanceXZ(e.target, e.origin) - 1.43, 1.92, 4.83),
        a = c(e.origin, e.direction, fraction)
      ;(distanceXZ(c(a, e.direction, 0, 2.19 * e.side), g) > radius - 0.38 && (e.side *= -1),
        (e.trench = F(t.arena, c(a, e.direction, 0, 2.19 * e.side), 0.38)),
        (e.end = F(t.arena, c(e.trench, e.direction, -1.52, -e.side * 1.12))))
    },
    step({ boss }, e) {
      let fraction = smoothStep01((e.winding - 0.28) / 0.71)
      if (
        (W(boss, e.origin, e.end, fraction),
        b(e, e.origin, 0.95, e.reach + 1.24, e.direction, 1.34),
        (e.bank = T(e, c(e.trench, e.direction, -0.12), e.direction, e.reach - 3.21, 1.28, 'safe')),
        (e.bank.rise = fraction),
        e.live)
      )
        for (let index = -5; index <= 5; index++) {
          let a = e.direction + index * 0.263
          x(e, 'shard', c(e.origin, a, 1.37 + e.reach * e.progress), 1.43, 0.63, a)
        }
    },
  }),
  Ut = /** @type {ExtraMove} */ ({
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
      let distance = distanceXZ(e.origin, e.target)
      ;((e.length = Math.max(0, distance - 2.04)), (e.wind += e.length / 24))
      let r = /** @param {number} a */ (a) => c(e.target, e.direction, 0, 3.3 * a)
      ;(distanceXZ(r(e.side), g) > distanceXZ(r(-e.side), g) && (e.side *= -1),
        (e.end = F(t.arena, c(e.origin, e.direction, e.length))))
    },
    step({ boss }, e) {
      let fraction = smoothStep01((e.winding - 0.22) / 0.78)
      W(boss, e.origin, e.end, fraction)
      let r = c(boss, e.direction, 0, e.side * 3.31)
      ;(x(e, 'echo', r, 0, 1), T(e, c(e.end, e.direction, 0.15), e.direction, 7.86, 2.75, 'gold'))
      let a = c(e.end, e.direction, 0, e.side * 3.31)
      b(e, a, 0, 10.68, e.direction, 1.39, 'low')
    },
  }),
  Xt = /** @type {ExtraMove} */ ({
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
      let { innerRing } = t.arena,
        yaw = yawTo(g, e.origin)
      ;((e.end = c(g, yaw, innerRing + 1.51)),
        (e.facing = yawTo(e.end, g)),
        (e.approach = distanceXZ(e.origin, e.end)),
        (e.wind += Math.max(0, innerRing - distanceXZ(g, e.target)) / 4.02),
        (e.wind = Math.max(e.wind, e.approach / 12 + 1.29)))
    },
    step({ boss, arena }, n) {
      let { radius, innerRing } = arena,
        i = n.approach / 12,
        yaw = yawTo(n.origin, n.end),
        s = n.initial + shortestAngleDelta(n.initial, yaw) * smoothStep01(n.elapsed / 0.76)
      if (
        ((boss.yaw = s + shortestAngleDelta(s, n.facing) * smoothStep01((n.elapsed - i + 0.08) / 0.91)),
        n.elapsed < i)
      ) {
        let progress = n.elapsed / i
        ;(W(boss, n.origin, n.end, smoothStep01(progress)), (boss.motion = 'run'), (boss.motionTime = n.elapsed))
      } else
        (W(boss, n.origin, n.end, 1),
          n.elapsed < n.wind && (boss.motionTime = (((n.elapsed - i) / (n.wind - i)) * 35) / 24))
      let d = radius - lerp(0, radius - innerRing, n.progress)
      ;((n.ceiling = n.live
        ? lerp(1.71, 0.12, smoothStep01(n.progress * 4))
        : lerp(6.74, 1.71, smoothStep01(n.winding))),
        x(n, 'rock', g, n.ceiling, innerRing),
        j(n, g, innerRing),
        b(n, g, d - 1.19, d + 1.19, 0, Math.PI, 'low'))
    },
  }),
  _t = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        distance = distanceXZ(e.target, g),
        fraction = clamp((distance - 5.67) / (radius - 1.32), 0.025, 0.945)
      e.axis = yawTo(g, e.target) - e.side * 1.68 * fraction
    },
    step(t, e) {
      let { radius } = t.arena,
        r = e.axis + e.side * 1.68 * e.progress,
        a = lerp(1.32, radius, e.progress),
        fraction = clamp(a - 1.67, 1.3, radius),
        fraction2 = clamp(a + 1.67, 1.3, radius)
      ;(fraction > 1.3 && T(e, c(g, r, 1.3), r, fraction - 1.3, 1.07),
        fraction2 < radius && T(e, c(g, r, fraction2), r, radius - fraction2, 1.07),
        T(e, c(g, r, fraction), r, fraction2 - fraction, 1.07, 'safe'))
      for (let s of [-1, 1]) {
        let d = r + (s * TAU) / 3
        T(e, c(g, d, 1.3), d, radius - 1.3, 1.07)
      }
      x(e, 'shard', g, 1.29, 0.85, r)
    },
  }),
  $t = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        r = distanceXZ(e.target, g) > radius - 5 ? yawTo(e.target, g) : yawTo(e.target, e.origin)
      e.focus = c(e.target, r, 3.93)
    },
    step({ player }, e, n) {
      let yaw = yawTo(player, e.focus)
      ;(!player.dashing && e.winding > 0.39 && !e.live && Object.assign(player, c(player, yaw, n * 1.23)),
        distanceXZ(player, e.focus) < 0.83 && (e.disarmed = !0),
        C(e, player, e.focus, 0.072, 'guide'),
        j(e, e.focus, 0.81, 'safe'),
        j(e, player, 1.73))
    },
  }),
  mt = /** @type {ExtraMove} */ ({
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
      let target = c(e.target, e.direction, _(t.arena, e.target, e.direction))
      ;((e.axis = yawTo(g, target)), (e.power = distanceXZ(e.target, target) + 1.37), (e.active += e.power / 38))
    },
    step({ player, arena }, n, r) {
      let { radius } = arena,
        yaw = yawTo(n.origin, player),
        o = distanceXZ(n.origin, player) < 4.16 && Math.abs(shortestAngleDelta(n.direction, yaw)) > 1.1
      if (n.live && !player.dashing && !o) {
        let s = smoothStep01(n.progress) - smoothStep01(n.progress - r / n.active)
        ;(Object.assign(player, c(player, n.direction, n.power * s)), clampToRing(player, radius))
      }
      ;(b(n, n.origin, 0, 4.16, n.direction + Math.PI, Math.PI - 1.1, 'safe'),
        b(n, g, radius - 2.76, radius, n.axis, 0.24))
    },
  }),
  en = /** @type {ExtraMove} */ ({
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
      let { radius } = t.arena,
        distance = distanceXZ(e.origin, e.target)
      ;((e.active += clamp(distance + 3.31, 5, radius) / 16),
        (e.ends = [-1, 1].map((a) =>
          c(e.origin, e.direction + a * 0.78, _(t.arena, e.origin, e.direction + a * 0.78)),
        )))
    },
    step(t, e) {
      let progress = e.progress,
        r = lerp(0.28, 1.39, smoothStep01((progress - 0.37) / 0.45)),
        a = e.ends.map((end) => ({
          x: lerp(e.origin.x, end.x, progress),
          z: lerp(e.origin.z, end.z, progress),
        })),
        i = r <= 0.44 ? 'low' : 'high'
      e.detachedOrb = e.winding > 0.72
      for (let index = 0; index < 2; index++)
        (e.detachedOrb && x(e, 'orb', a[index], r, 0.79), C(e, a[index], e.ends[index], 0.18, 'high', !1))
      C(e, a[0], a[1], 1.15, i)
    },
  }),
  me = [Jt, Yt, Vt, Zt, Qt, Ut, Xt, _t, $t, mt, en]
var et = [...Xe, ..._e, ...$e, ...me],
  map = /** @type {Registry<number,ExtraMove>} */ (new Map(et.map((t) => [t.id, t]))),
  tt = et.map(({ setup, step, covers, early, shielded, frame, endFrame, ...s }) => ({
    hard: !1,
    roles: [],
    weight,
    ...s,
    extra: !0,
  }))
/** @param {LionContext} context @param {LionMove} a */
function nt({ player, boss, velocity, arena }, a) {
  let distance = distanceXZ(player, boss)
  if (a.reach && distance > a.reach) return 0
  let yaw = yawTo(boss, player)
  return a.weight(
    {
      gap: distance,
      boss,
      player,
      arena,
      rear: Math.abs(shortestAngleDelta(boss.yaw, yaw)) > 1.7,
      radial: distanceXZ(g, player),
      fleeing: velocity && B(g, yaw, velocity) > 1.5,
    },
    a,
  )
}
/** @param {LionContext} t @param {LionAttack} e */
function rt(t, e) {
  let n = map.get(e.id)
  ;((e.initial = t.boss.yaw),
    (e.facing = e.direction),
    (e.side = t.random() < 0.5 ? -1 : 1),
    n.setup?.(t, e),
    ze(t, e, 0))
}
/** @param {import('./lion.ts').LionPreview} t @param {LionAttack} e @param {number} n */
function ze(t, e, n) {
  let r = map.get(e.id),
    boss = t.boss
  ;((e.zones = []),
    (e.objects = []),
    (e.live = e.elapsed >= e.wind && e.elapsed <= e.wind + e.active + 1e-6),
    (e.winding = clamp(e.elapsed / e.wind)),
    (e.progress = clamp((e.elapsed - e.wind) / e.active)),
    (boss.motion = e.motion))
  let i = r.endFrame ? ((r.endFrame - r.frame) * e.progress) / 24 : Math.max(0, e.elapsed - e.wind)
  boss.motionTime = (r.frame * e.winding) / 24 + i
  let yaw = boss.yaw
  ;((boss.yaw = se(e)), r.step(t, e, n), e.faceAfter && e.winding > e.faceAfter && ce(boss, t.player, yaw, n))
}
var /** @type {(attack:LionAttack, player:Position) => boolean} */ tn = (t, e) => !!map.get(t.id).covers?.(t, e)
/** @param {LionAttack} battle @param {Position} e @param {number} [n] */
function at(battle, e, n = 0) {
  if (battle.disarmed || battle.stagger || tn(battle, e)) return null
  if (!battle.live) return map.get(battle.id).early?.(battle, e) ?? null
  if (battle.flood && !$(battle.shade, e) && !$(battle.cover, e))
    return {
      kind: 'flood',
      active: !0,
    }
  for (let zone of battle.zones)
    if (!(!zone.active || (zone.kind === 'low' && e.y >= Z.height)) && inArea(zone.area, e, n)) return zone
  return null
}
/** @param {LionContext} t @param {LionAttack|null} e @param {number} n */
function tryDisarmFocus(t, e, n) {
  return !e?.focus || e.disarmed || distanceXZ(t.player, e.focus) > n + 0.36 || map.get(e.id).shielded?.(t, e)
    ? !1
    : ((e.disarmed = !0), !0)
}
var /** @type {CoreMove[]} */ ot = [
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
      weight: ({ gap, rear }, n) => (gap < n.reach ? (rear ? 0.38 : 3) : 0),
      contains: Te,
      touch: () => 'gold',
      setup({ boss, arena }, n) {
        let { radius } = arena
        ;((n.step = fe(boss, n.direction, clamp(distanceXZ(n.target, boss) - 2.37, 0.18, 2.78))),
          clampToRing(n.step, radius - 1))
      },
      step({ boss }, e, n) {
        let fraction = smoothStep01((n / e.wind - 0.46) / 0.59)
        ;(Object.assign(boss, Y(e.origin, e.step, fraction)),
          (boss.motionTime = n <= e.wind ? ((20 / 24) * n) / e.wind : 20 / 24 + n - e.wind))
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
      weight: ({ gap }) => (gap > 4 ? 2.45 : 0.42),
      contains: (t, e, n) => inArea(frontalArea(t.target, t.reach), e, n),
      touch: () => 'high',
      setup({ boss, arena }, n) {
        let { radius } = arena
        clampToRing(n.target, radius - 1.5)
        let distance = distanceXZ(n.target, boss)
        n.reach += clamp((distance - 3) * 0.48, 0, 4.3)
        let i = Math.max(0, distance - 7)
        ;((n.launch = Y(n.origin, n.target, i / Math.max(0.001, distance))),
          (n.runTime = i ? 0.26 + i / 13 : 0),
          (n.airTime = clamp(0.52 + distance * 0.032, 0.55, 0.83)),
          (n.wind = 0.68 + n.runTime + n.airTime))
      },
      step({ boss }, e, n) {
        let r = e.wind - e.airTime,
          fraction = clamp((n - r) / e.airTime)
        if (
          ((e.running = e.runTime > 0 && n >= r - e.runTime && n < r - 0.135),
          (e.flight = n > r && n < e.wind),
          n < r)
        ) {
          let i = e.runTime > 0 ? He(1 + (n - r) / e.runTime) : 0
          Object.assign(boss, Y(e.origin, e.launch, i))
        } else de(boss, e.launch, e.target, fraction, 0, 0, 2.12 * square(e.airTime))
        boss.motionTime =
          n < r
            ? (16 / 24) * clamp(1 + (n - r) / (e.runTime ? 0.36 : 0.68))
            : (16 + 17 * fraction) / 24 + Math.max(0, n - e.wind)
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
      weight: ({ gap }) => (gap > 6 ? 1.25 : 0.72),
      contains: it,
      touch: () => 'high',
      setup(t, e) {
        let { gates } = t.arena
        e.gate = Ae(t, gates)
        let target = {
          x: e.gate.x * 0.92,
          z: e.gate.z * 0.92,
        }
        ;(Fe(t.arena, e, target, e.target),
          (e.facing = yawTo(t.boss, target)),
          (e.ascent = he(e, e.track, 0.83)),
          (e.inward = Math.max(0.92, e.track.length / 26)),
          (e.wind = e.ascent.peak + 0.413 + e.inward),
          (e.lockAt = e.wind - 2.06))
      },
      step({ boss, arena }, n, r) {
        let a = arena.gateHeight * 0.72,
          i = n.wind - n.inward,
          fraction = smoothStep01((r - n.ascent.peak + 0.21) / 0.62)
        if (((boss.yaw += shortestAngleDelta(boss.yaw, n.track.yaw) * fraction), r < i)) le(boss, n, a, 0.667, 1.417)
        else {
          ;((n.running = !1), (n.flight = r < n.wind))
          let s = (r - i) / n.inward
          ;((boss.motionTime = 1.83 + clamp(s) * 0.92 + Math.max(0, r - n.wind)),
            de(boss, n.track, n.target, s, a, 0, 1.84))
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
      weight: ({ gap, rear }, n) => (gap < n.reach ? (rear ? 3.7 : 0.91) : 0),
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
      weight: ({ gap }, e) => (gap < e.reach ? (gap > 7 ? 2.21 : 0.62) : 0),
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
      weight: ({ boss, player, arena }) =>
        arena.gates.some((gate) => ae(U(boss, gate, arena.shelter), player) < 5.2) ? 1.55 : 0,
      contains: (t, e) => !sn(t, e),
      touch: () => 'flood',
      setup(t, e) {
        let { gates, shelter, plateShade } = t.arena,
          { boss, player } = t,
          s = gates.filter((gate) => ae(U(boss, gate, shelter), player) < 5.2),
          d = s.filter((w) => Se(U(boss, w, shelter), player) >= -1.15),
          p = d.length ? d : s,
          u = p.filter((w) => ae(U(boss, w, shelter), t.plate ?? player) > 0)
        ;((e.gate = Ae(t, u.length ? u : p)),
          (e.shade = U(boss, e.gate, shelter)),
          t.plate && (e.cover = U(t.plate, e.gate, plateShade)))
      },
      step({ boss, player }, n, r, a, i) {
        r > 0.32 && ce(boss, player, i, a)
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
      weight: ({ gap }) => (gap < 13.85 ? 2.15 : 0),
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
        let { gates } = t.arena
        ;((e.gate = Ae(t, gates)),
          Fe(t.arena, e, X(t.boss), e.target),
          (e.facing = e.track.yaw),
          (e.other = /** @type {Heading} */ (gates.find((gate) => gate !== e.gate && gate.z === 0))))
      },
      step({ boss }, e, n) {
        ;((e.flight = n > 0.79 && n < e.wind),
          de(boss, e.origin, e.target, (n - 0.79) / 0.79, 0, 0, 1.16),
          (e.wave = lerp(-4, e.track.length + 6, clamp((n - 0.81) / 0.77))))
      },
    },
  ],
  map2 = /** @type {Registry<number,CoreMove>} */ (new Map(ot.map((t) => [t.id, t]))),
  rn = ot.map(({ setup, step, contains, touch, sweep, ...i }) => ({
    active: 0.16,
    ...i,
  })),
  /** @type {LionMove[]} */ lionAttacks = [...rn, ...tt]
    .map((t) => ({
      ...t,
      // Localized names must retain their original combat and animation keys.
      key: t.key ?? moveSlug(t.name),
    }))
    .sort((t, e) => t.id - e.id),
  /** @type {Record<"rings"|"gates", (arena:LionArena) => boolean>} */ an = {
    gates: (t) => t.gates?.length > 0,
    rings: (t) => t.innerRing > 0 && t.outerRing > 0,
  },
  /** @type {(arena:LionArena, move:LionMove)=>boolean} */ meetsAttackNeeds = (t, e) => (e.needs ?? []).every((n) => an[n](t)),
  /** @type {(origin:PlanarPoint, angle:number, distance:number)=>PlanarPoint} */ fe = (position, angle, n) => ({
    x: position.x + sinAngle(angle) * n,
    z: position.z + cosAngle(angle) * n,
  }),
  /** @type {(origin:PlanarPoint)=>PlanarPoint} */ X = (position) => ({
    x: position.x,
    z: position.z,
  }),
  /** @type {(heading:Heading, point:PlanarPoint)=>number} */ Se = (position, position2) => (position2.x - position.x) * sinAngle(position.yaw) + (position2.z - position.z) * cosAngle(position.yaw),
  /** @type {typeof Se} */ on = (position, position2) => Math.abs((position2.x - position.x) * cosAngle(position.yaw) - (position2.z - position.z) * sinAngle(position.yaw))
/** @param {Shade} t @param {PlanarPoint} e */
function ae(t, e) {
  let n = Se(t, e)
  return Math.max(-n, on(t, e) - t.width - Math.max(0, n) * t.flare)
}
/** @param {PlanarPoint} target @param {PlanarPoint} origin @param {ShadeSpec} spec */
function U(target, origin, { width, flare }) {
  return {
    ...X(target),
    yaw: yawTo(origin, target),
    width,
    flare,
  }
}
/** @param {LionAttack} t @param {PlanarPoint} e */
function sn(t, e) {
  return ae(t.shade, e) <= 0 || (!!t.cover && ae(t.cover, e) <= 0)
}
/** @param {LionAttack} t @param {PlanarPoint} e @param {number} n */
function Te(t, e, n) {
  return inArea(sectorArea(t.origin, t.direction, 0, t.reach, t.arc), e, n)
}
/** @param {LionAttack} t @param {PlanarPoint} e @param {number} n */
function it(t, e, n) {
  let { track } = t
  return inArea(stripArea(track, fe(track, track.yaw, track.length), t.reach * 2), e, n)
}
var /** @type {<T>(context:LionContext,values:T[])=>T} */ Ae = (t, e) => e[Math.floor(t.random() * e.length)]
/** @param {LionContext} t @param {LionMove} e */
function attackWeight(t, e) {
  if (e.extra) return nt(t, e)
  let { player, boss, arena } = t,
    rear = Math.abs(shortestAngleDelta(boss.yaw, yawTo(boss, player))) > 1.72
  return e.weight(
    {
      gap: distanceXZ(boss, player),
      rear,
      boss,
      player,
      arena,
    },
    e,
  )
}
/** @param {LionContext} t @param {LionMove} e */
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
var /** @type {(move:LionMove,context:LionContext)=>number} */ st = (t, e) => attackWeight(e, t) * dn(e, t) * Ke(e, t),
  lionBrain = Ee(st)
/** @param {LionContext} t @param {LionMove[]} e */
function ln(t, e) {
  if (t.spent.length || !t.previousOpener) return e
  let n = e.filter((r) => st(r, t) > 0)
  return n.length > 1 ? n.filter((r) => r.id !== t.previousOpener) : e
}
/** @param {LionContext} enemy @param {LionMove[]} [remaining] */
function chooseLionAttack(enemy, remaining = enemy.remaining) {
  return lionBrain.next(enemy.mind, ln(enemy, remaining), enemy.random, enemy)
}
/** @param {LionBoss} t @param {string} motion @param {number} yaw */
function setLionMotion(t, motion, yaw) {
  ;(motion !== t.motion && (t.motionTime = 0), (t.motion = motion), (t.yaw = yaw))
}
/** @param {Forecast} context @param {LionMove|LionAttack} i */
function ct({ boss, player, velocity, hard, arena }, i) {
  let { radius } = arena,
    forecast = i.forecast
  if (!forecast || !velocity) return X(player)
  let distance = lengthXZ(velocity.x, velocity.z)
  if (distance < 0.84) return X(player)
  let p = Math.max(0.1, distanceXZ(boss, player)),
    u = Math.min(forecast * (hard ? 1 : 0.73), (0.94 * p) / distance),
    yaw = yawTo(boss, player),
    v = velocity.x * sinAngle(yaw) + velocity.z * cosAngle(yaw),
    z = velocity.x * cosAngle(yaw) - velocity.z * sinAngle(yaw),
    A = fe(boss, yaw + (z * u) / p, p + v * u),
    I = {
      x: player.x + velocity.x * u,
      z: player.z + velocity.z * u,
    },
    unit = Y(I, A, 0.83 * square(z / distance))
  return (clampToRing(unit, radius - 0.03), unit)
}
/** @param {LionArena} arena @param {LionAttack} e @param {PlanarPoint} origin @param {PlanarPoint} target */
function Fe({ radius }, e, origin, target) {
  ;((e.target = fe(target, yawTo(origin, target), 5.11)), clampToRing(e.target, radius - 0.94))
  let a = Math.max(distanceXZ(origin, e.target), distanceXZ(origin, target) + 1.37)
  e.track = {
    ...origin,
    yaw: yawTo(origin, e.target),
    length: a,
  }
}
/** @param {import('./lion.ts').LionPreview} t @param {LionAttack} e @param {number} n */
function pn(t, e, n) {
  let { radius } = t.arena,
    target = ct(
      {
        boss: e.origin,
        player: t.player,
        velocity: t.velocity,
        hard: e.hardLead,
        arena: t.arena,
      },
      e,
    ),
    distance = distanceXZ(e.mark, target)
  distance < 1e-4 ||
    ((e.mark = Y(e.mark, target, Math.min(1, (9.2 * n) / distance))),
    e.follows === 'track'
      ? Fe(t.arena, e, e.track, e.mark)
      : ((e.end = X(e.mark)), clampToRing(e.end, radius - 1.23), (e.line = yawTo(e.gate, e.end))))
}
/** @param {LionContext} t @param {LionMove} e */
function beginLionAttack(t, e) {
  let { boss, player } = t,
    target = ct(t, e),
    yaw = yawTo(boss, target),
    { weight: o, ...s } = e,
    d = /** @type {LionAttack} */ ({
      ...s,
      origin: X(boss),
      target,
      elapsed: 0,
      direction: yaw,
      resolved: !1,
    })
  return (
    d.follows && ((d.mark = target), (d.hardLead = t.hard)),
    d.extra
      ? rt(
          {
            ...t,
            player: {
              ...player,
            },
            boss: {
              ...boss,
            },
            emit: () => {},
          },
          d,
        )
      : ((d.facing = yaw + (d.facingOffset ?? 0)), (d.initial = boss.yaw), map2.get(d.id).setup?.(t, d)),
    t.nightmare && Ge(t, d),
    d
  )
}
/** @param {import('./lion.ts').LionPreview} t @param {LionAttack} e @param {number} n */
function advanceLionAttack(t, e, n) {
  ;(e.elapsed < e.lockAt && pn(t, e, Math.min(n, e.lockAt - e.elapsed)), (e.elapsed += n))
  let boss = t.boss
  if (e.extra) return ze(t, e, n)
  let elapsed = e.elapsed,
    yaw = boss.yaw
  ;((boss.yaw = se(e)), map2.get(e.id).step?.(t, e, elapsed, n, yaw))
}
/** @param {LionAttack} t @param {Position} e @param {number} [n] */
function checkLionContact(t, e, n = 0) {
  if (t.sunMarks) {
    let i = Ne(t, e, n, Z.height)
    if (i) return i
  }
  if (t.extra) return at(t, e, n)?.kind
  let r = map2.get(t.id),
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
  /** @type {(arena:LionArena)=>number} */ huntRadius = (t) => t.radius - 1.22
/** @param {LionArena} t @param {Heading} position @param {number} [yaw] */
function distanceToArenaEdge(t, position, yaw = position.yaw) {
  let r = B(g, yaw, position)
  return Math.max(
    0,
    Math.sqrt(Math.max(0, square(huntRadius(t)) - square(position.x) - square(position.z) + square(r))) - r,
  )
}
/** @param {LionContext} context */
function predictIntercept({ boss, player, velocity, hard, arena }) {
  let distance = distanceXZ(boss, player),
    yaw = yawTo(boss, player),
    radial = B(g, yaw, velocity),
    crossing = B(g, yaw + O, velocity),
    fraction = clamp((distance - 2) / Math.max(5, boss.speed - radial), 0, hard ? 1.35 : 0.89),
    target = F(
      arena,
      {
        x: player.x + velocity.x * fraction,
        z: player.z + velocity.z * fraction,
      },
      0.03,
    ),
    intercept = yaw + shortestAngleDelta(yaw, yawTo(boss, target)) * (hard ? 0.94 : 0.73)
  return {
    gap: distance,
    line: yaw,
    radial,
    crossing,
    intercept,
    angle: shortestAngleDelta(boss.yaw, yaw),
    error: shortestAngleDelta(boss.yaw, intercept),
  }
}
/** @param {LionContext} t @param {number} e @param {number} n @param {number} r @param {number} [a] */
function steerLion(t, e, n, r, a = 0) {
  let boss = t.boss,
    speed = boss.speed,
    s = distanceToArenaEdge(t.arena, boss),
    d = 5.48 * a,
    p = Math.sqrt(square(d) + 2 * 5.48 * Math.max(0, s - 0.2)) - d,
    fraction = clamp(n, 0, Math.min(huntSpeedLimits.speed, p)),
    w = t.integrated ? (t.hard ? 10.8 : 8.55) : huntSpeedLimits.drive,
    fraction2 = clamp((fraction - speed) / r, -huntSpeedLimits.brake, w),
    fraction3 = t.integrated && !t.attack?.hunting ? smoothStep01((3.1 - speed) / 1.71) : 0,
    A = Math.min(2.85 + 1.1 * fraction3, huntSpeedLimits.lateral / Math.max(1, speed + Math.max(0, fraction2) * r)),
    I = lerp(p < speed + 0.25 ? 0.51 : 0.81, 0.96, fraction3),
    fraction4 = clamp(shortestAngleDelta(boss.yaw, e) * (5.2 + 2.8 * fraction3), -A, A),
    S = fraction2 ? clamp(fraction4, -A * I, A * I) : fraction4
  a && speed + 0.44 >= p && distanceToArenaEdge(t.arena, boss, boss.yaw + S * r) < s && (S = 0)
  let q = S * (speed + Math.max(0, fraction2) * r),
    root = Math.sqrt(Math.max(0, 1 - square(q / huntSpeedLimits.lateral))),
    Oe = clamp(fraction2, -huntSpeedLimits.brake * root, w * root)
  ;((boss.speed = Math.max(0, speed + Oe * r)),
    ((t.hunt ?? t.predator).accel = Oe),
    moveWithinRadius(boss, boss.yaw + S * 0.5 * r, (speed + boss.speed) * 0.5 * r, huntRadius(t.arena)),
    (boss.yaw += S * r))
}
/** @param {LionContext} t @param {number} e @param {number} n @param {number} r */
function moveLion(t, e, n, r) {
  let boss = t.boss
  ;(steerLion(t, e, n, r), updateLionGait(boss, Math.abs(shortestAngleDelta(boss.yaw, e)) > 0.12))
}
/** @param {LionBoss} t @param {boolean} [e] */
function updateLionGait(t, e = !1) {
  let n = t.speed > (t.motion === 'run' ? 3.15 : 3.7)
  setLionMotion(t, n ? 'run' : t.speed > 0.14 || e ? 'walk' : 'idle', t.yaw)
}
var dt = 2.82,
  ht = 4.55
/** @param {LionBoss} t @param {Intercept} target @param {number|undefined} i */
function pt(t, { angle, crossing, gap, line }, i) {
  if (Math.abs(angle) > dt && Math.abs(t.gait.turning) > 1) return t.yaw + Math.sign(t.gait.turning) * dt
  let fraction = clamp((crossing / Math.max(2.5, gap)) * 0.13, -0.27, 0.27)
  if (i === void 0) return line + fraction
  let fraction2 = smoothStep01((Math.abs(angle) - 0.46) / 0.97),
    fraction3 = clamp(shortestAngleDelta(line, i), -0.49, 0.49)
  return line + lerp(fraction3, fraction, fraction2)
}
/** @param {LionContext} t @param {LionAttack} e @param {number} n @param {number} yaw */
function jr(t, e, n, yaw) {
  if (!t.integrated || !e.detached) return
  let { boss } = t,
    i = e.elapsed < e.wind + 0.14
  if (i && !e.approaching) {
    if (
      !t.profile ||
      !t.hard ||
      e.pursuitDelay == null ||
      e.elapsed < e.pursuitDelay ||
      e.detachedOrb === !1 ||
      e.elapsed >= e.wind ||
      distanceXZ(boss, t.player) <= 5.4
    )
      return
    e.approaching = !0
  }
  boss.yaw = yaw
  let o = predictIntercept(t),
    { gap, angle, line, intercept } = o,
    root = Math.sqrt(2 * huntSpeedLimits.brake * Math.max(0, gap - (i ? ht : 2.69))),
    fraction = clamp(cosAngle(angle)),
    z = gap > ht,
    A = Math.min(z ? (t.hard ? 9.8 : 8.2) : 1.53, root),
    I = pt(boss, o, z ? intercept : void 0),
    D = boss.speed < 0.15 ? clamp((2.74 - gap) * 4.5, 0, 2.35) * fraction : 0,
    S = e.braceSpeed ?? 0
  ;((e.braceSpeed = S + clamp(D - S, -11 * n, 8.5 * n)),
    moveLion(t, I, e.braceSpeed > 0.04 ? 0 : A * fraction, n),
    e.braceSpeed > 0 &&
      (moveWithinRadius(boss, line, -e.braceSpeed * n, huntRadius(t.arena)), updateLionGait(boss, !0)),
    (e.coursing = !i),
    (e.running = boss.motion === 'run'))
}
/** @param {LionContext} t */
function separateLionAndPlayer(t) {
  let { radius } = t.arena,
    { boss, player, battle } = t
  if (player.dashing || boss.y > 0.56 || player.y > 0.74 || (battle.clock < battle.invulnerable && battle.attack?.id !== 'hurt')) return
  let o = 1.52 - 0.32 * (t.attack?.kind === 'bite' ? /** @type {number} */ (t.attack.winding) : 0),
    origin = c(boss, boss.yaw, clamp(B(boss, boss.yaw, player), -0.86, o)),
    distance = distanceXZ(origin, player)
  if (distance >= 1.25) return
  let p = distance < 0.01 ? boss.yaw + O * t.hunt.side : yawTo(origin, player)
  moveWithinRadius(player, p, Math.min(0.16, 1.25 - distance), radius)
}
/** @param {LionContext} t @param {Intercept} e @param {number} n */
function Dr(t, e, n) {
  let { radius } = t.arena,
    { hunt } = t,
    { gap, radial, intercept, error, angle } = e,
    u = lengthXZ(t.player.x, t.player.z) > radius - 3.25 && gap > 3.78,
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
      : intercept,
    v = t.integrated ? pt(t.boss, e, w) : w,
    z = Math.abs(u || t.integrated ? shortestAngleDelta(t.boss.yaw, v) : error),
    A = hunt.brakeEarly ? 3.7 : 5.65,
    I = Math.sqrt(2 * A * Math.max(0, gap - 2.35)) + radial * 0.68,
    fraction = clamp(I, 1.55, huntSpeedLimits.speed - 2.6 * hunt.effort),
    fraction2 = clamp(cosAngle(z) + 0.045),
    q = Math.abs(angle) > 1.68 ? 0 : fraction * fraction2 * fraction2
  moveLion(t, v, q, n)
}
/** @param {LionContext} t @param {Intercept} e @param {number} n */
function Wr(t, e, n) {
  let { boss, hunt } = t,
    { gap, line, radial, intercept } = e
  if (hunt.exit) {
    let yaw = yawTo(boss, hunt.exit),
      fraction = clamp(1.42 * cosAngle(shortestAngleDelta(boss.yaw, yaw)))
    return moveLion(t, yaw, 5.85 * fraction, n)
  }
  let p = hunt.mode === 'circle',
    u = p ? clamp(1.44 - (gap - 4) * 0.105, 0.72, 1.88) : 0.22,
    w = line + u * hunt.side,
    v = distanceToArenaEdge(t.arena, boss, w) < 1.3 ? yawTo(boss, g) : w,
    z = lerp(0.75, 1.7, clamp((gap - 3.1) / 6)),
    A = p ? 1.85 : radial < -1.2 ? 0.8 : z,
    I = p ? v : intercept + hunt.side * u
  moveLion(t, I, A * clamp(cosAngle(shortestAngleDelta(boss.yaw, I))), n)
}
var /** @type {Record<HuntKind,HuntDefinition>} */ ke = {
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
  huntMoves = Object.values(ke).map(({ key, name }) => ({
    key,
    name,
  })),
  /** @type {(kind:HuntKind)=>string} */ huntMoveKey = (t) => ke[t].key
/** @param {LionContext} t */
function availableHuntMoves(t) {
  let e = t.decisions.at(-1),
    /** @type {Set<string>} */ set = new Set()
  for (let [r, a] of Object.entries(ke))
    a.motion !== e?.motion && !t.decisions.some((decision) => decision.kind === r) && set.add(r)
  return set
}
/** @param {LionContext} t @param {string} e @param {string} n @param {number} r */
function fn(t, e, n, r) {
  let kind = t.hunt.last?.kind
  if (kind === n) return !0
  if (kind === e) return !1
  let i = t.decisions.at(-2)
  if (i && kind === t.decisions.at(-3)?.kind) {
    if (i.kind === e) return !1
    if (i.kind === n) return !0
  }
  let o = i?.result === 'interrupt' ? 0.5 : 0.21,
    s = i?.kind === e ? -o : i?.kind === n ? o : 0
  return t.random() < clamp(r + s, 0.04, 0.96)
}
/** @param {LionContext} t @param {number} e */
function ve(t, e) {
  let { player, velocity } = t
  return F(
    t.arena,
    {
      x: player.x + velocity.x * e,
      z: player.z + velocity.z * e,
    },
    0.02,
  )
}
/** @param {LionContext} t @param {boolean} e @returns {HuntPlan|undefined} */
function gt(t, e) {
  let boss = t.boss,
    airTime = e ? clamp(0.37 + boss.speed * 0.021, 0.44, 0.64) : 0,
    wind = e ? 0.32 + airTime : 0.54,
    i = e ? 2.18 : 1.97,
    o = wind + (e ? 0.035 : 0.075),
    s = o * (t.hard ? 0.94 : 0.77),
    predicted = ve(t, s),
    p = distanceXZ(boss, predicted) - i,
    u = wind - airTime,
    w = (p - (boss.speed * u) / 2) / (o - u / 2),
    fraction = clamp(w, Math.max(0, boss.speed - 5.4 * u), Math.min(huntSpeedLimits.speed, boss.speed + 4.85 * u)),
    z = (boss.speed + fraction) * 0.5 * u + fraction * airTime,
    A = shortestAngleDelta(boss.yaw, yawTo(boss, predicted)),
    I = distanceToArenaEdge(t.arena, boss, boss.yaw + A * 0.5)
  if (
    Math.abs(A) > Math.min(0.58, 0.115 + (u * 5.35) / Math.max(1, boss.speed)) ||
    fraction < (e ? 3.1 : 3.7) ||
    I < z + square(fraction) / 12 + 0.24
  )
    return
  let D = p - z
  if (!(D < -0.58 || D > (e ? 0.64 : 0.8 + fraction * 0.13)))
    return {
      kind: e ? 'pounce' : 'rush',
      speed: fraction,
      airTime,
      wind,
      predicted,
    }
}
/** @param {LionContext} t @param {Intercept} e @returns {HuntPlan|undefined} */
function chooseHuntAttack(t, e) {
  let { boss, hunt } = t,
    { gap, crossing, angle, radial } = e,
    kind = hunt.last?.kind,
    p = /** @param {HuntKind} S */ (S) => (t.integrated ? hunt.available.has(S) : kind !== S),
    u = p('bite'),
    w = p('swipe')
  if (hunt.outflanked > 0.51 && hunt.sinceStrike > 2.2) {
    if (!u && !w) return
    let /** @type {HuntKind} */ kind2 = w ? 'swipe' : 'bite',
      wind = 0.65 + Math.abs(angle) * 0.33
    return {
      kind: kind2,
      predicted: ve(t, wind * 0.65),
      wind,
      airTime: 0,
    }
  }
  if (Math.abs(angle) > 1.32) return
  if (!(hunt.brakeEarly && hunt.age < 3.5 && radial < 2.85) && boss.speed > 2.25 && gap > 3.5 && gap < 19) {
    let S = p('pounce') && gt(t, !0),
      q = p('rush') && gt(t, !1)
    if (S && (hunt.spring || (!q && boss.speed < 4.5))) return S
    if (q) return q
    if (S && !p('rush')) return S
  }
  if (boss.speed > 3.4 || Math.abs(angle) > 0.79 || gap > 4.08 || gap + radial * 0.38 > 4.5 || (!u && !w)) return
  let z = Math.abs(crossing) > 1.2,
    A = !w || (u && fn(t, 'bite', 'swipe', z ? 0.11 : gap < 3 ? 0.69 : 0.35)),
    wind2 = (A ? 0.54 : 0.64) + 0.1 * t.random(),
    predicted = ve(t, wind2 * 0.56)
  return {
    kind: A ? 'bite' : 'swipe',
    predicted,
    airTime: 0,
    wind: wind2,
  }
}
/** @param {LionContext} battle @param {HuntPlan} e @param {Intercept} n */
function beginHuntAttack(battle, e, n) {
  let { boss, hunt } = battle,
    { kind, predicted, airTime } = e,
    d = ke[kind],
    p = d.seizes && battle.profile?.cadence,
    u = Math.max(e.wind, p?.bite ?? 0),
    side = e.side ?? (Math.abs(n.crossing) > 0.72 ? Math.sign(n.crossing) : hunt.side),
    moving = kind === 'rush' || kind === 'pounce',
    lockAt = kind === 'pounce' ? u - airTime : kind === 'rush' ? u - 0.32 : u - (p?.commit ?? (e.retaliation ? 0.135 : 0.24)),
    origin = {
      x: boss.x,
      z: boss.z,
    },
    I = (battle.attack = {
      ...d,
      kind,
      side,
      origin,
      target: predicted,
      wind: u,
      airTime,
      lockAt,
      hunting: !0,
      retaliation: !!e.retaliation,
      facing: boss.yaw,
      elapsed: 0,
      live: !1,
      running: kind === 'rush',
      flight: !1,
      resolved: !1,
      moving,
      startSpeed: boss.speed,
      speed: e.speed,
    }),
    D = e.retaliation
      ? {
          retaliation: kind,
        }
      : {
          kind,
        }
  ;(battle.decisions.push({
    time: battle.time,
    id: I.id,
    ...D,
    origin,
    side,
    target: predicted,
    wind: u,
  }),
    setLionMotion(boss, d.motion, boss.yaw),
    (boss.motionTime = 0),
    battle.emit(battle.integrated ? 'ambush' : 'tell', origin, I.id))
}
/** @param {LionContext} t @param {HuntAttack} e @param {number} n @param {number} r */
function un(t, e, n, r) {
  let boss = t.boss,
    i = e.wind - e.elapsed,
    o = Math.max(0, distanceXZ(boss, e.target) - (e.kind === 'swipe' ? 2.61 : 2.54)),
    d = clamp(o / Math.max(0.15, i), 0, 2.9) * smoothStep01((0.46 - i) / 0.23)
  steerLion(t, n, i > 0 ? d : 0, r)
}
/** @param {LionContext} t @param {HuntAttack} e @param {number} n @param {number} r */
function wn(t, e, n, r) {
  let { boss } = t,
    i = e.elapsed - e.wind
  if (e.kind === 'pounce' && i >= -e.airTime && i < 0) {
    let d = 1 + i / e.airTime
    ;((e.flight = !0),
      (boss.y = 4.905 * square(e.airTime) * d * (1 - d)),
      moveWithinRadius(boss, boss.yaw, boss.speed * r, huntRadius(t.arena)),
      (t.hunt.accel = 0))
    return
  }
  ;((e.flight = !1), (boss.y = 0))
  let fraction = clamp(e.elapsed / (e.wind - e.airTime)),
    s = i < 0 ? lerp(e.startSpeed, /** @type {number} */ (e.speed), fraction) : 0
  steerLion(t, n, s, r, i < 0 ? e.airTime : 0)
}
/** @param {HuntAttack} t */
function yn(t) {
  let e = t.elapsed - t.wind
  return t.kind === 'pounce'
    ? e < -t.airTime
      ? (16 * t.elapsed) / t.lockAt
      : 16 + 17 * clamp(1 + e / t.airTime) + Math.max(0, e) * 24
    : t.kind === 'rush' && e > 0
      ? lerp(14, 52, /** @type {number} */ (t.progress))
      : t.frame * /** @type {number} */ (t.winding) + Math.max(0, e) * 24
}
/** @param {Hunting} t @param {number} e */
function advanceHuntAttack(t, e) {
  let { attack, boss } = t
  if (
    ((attack.elapsed += e),
    (attack.winding = clamp(attack.elapsed / attack.wind)),
    (attack.progress = clamp((attack.elapsed - attack.wind) / attack.active)),
    (attack.live = attack.elapsed >= attack.wind && attack.elapsed < attack.wind + attack.active),
    attack.elapsed < attack.lockAt)
  ) {
    let i = (attack.wind - attack.elapsed) * (t.hard ? 0.9 : 0.65)
    attack.target = ve(t, i)
  }
  let a = attack.elapsed < attack.lockAt ? yawTo(boss, attack.target) : attack.facing
  ;(attack.moving ? wn(t, attack, a, e) : un(t, attack, a, e), (attack.facing = boss.yaw), (boss.motionTime = yn(attack) / 24))
}
/** @param {Hunting} context */
function checkHuntContact({ boss, player, attack }) {
  if (!attack.live || attack.damaged || attack.evaded) return
  let r = B(boss, boss.yaw, player),
    a = B(boss, boss.yaw + O, player),
    i = /** @param {number} o @param {number} s @param {number} d */ (o, s, d) => square(r - o) + square(a - s) < d * d
  switch (attack.kind) {
    case 'swipe': {
      let { across, height, reach } = qe(attack, /** @type {number} */ (attack.progress) * attack.active)
      if (player.y < height + 0.56 && i(reach + 0.22, across, 1.08)) return 'gold'
      break
    }
    case 'bite':
      if (player.y < pe.height && i(pe.reach, 0, pe.bite)) return 'high'
      break
    case 'pounce': {
      let o = attack.elapsed - attack.wind >= 0.038
      if (player.y < 1.18 && (i(1.96, attack.side * 0.49, 1.19) || (o && i(2.04, -attack.side * 0.49, 1.19)))) return 'high'
      break
    }
    case 'rush':
      if (player.y < 1.7 && i(1.62, 0, 1.39)) return 'high'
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
