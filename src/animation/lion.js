// 奔跑和转向沿步态相位推进，攻击范围还取决于起手朝向与当前阶段。调整动作时要同步检查命中区。
/** @import * as LionMotionTypes from './lion-motion.ts' */
/** @import * as THREE from 'three' */
/** @import * as LionTypes from '../combat/lion.ts' */
/** @import * as RuntimeTypes from '../combat/runtime.ts' */
/** @import * as IdleTypes from './idle.ts' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as ActionsTypes from '../combat/actions.ts' */
/** @import * as ContractsTypes from '../bosses/lion/contracts.ts' */
import { circleArea, stripArea, sectorArea, inArea } from '../combat/actions.ts'
import {
  clampToRing,
  a as PI,
  sinAngle,
  cosAngle,
  expScalar,
  powScalar,
  square,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../combat/unit.js'
var yt = {
    reach: 2.55,
    height: 1.55,
    bite: 0.98,
    grab: 1.16,
  },
  gt = 0.135,
  mt = {
    height: 0.44,
    width: 1.52,
  }
function it(/** @type {boolean} */ n, /** @type {boolean} */ t) {
  return n ? (t ? 0.608 : 0.49) : t ? 0 : 0.118
}
function st(/** @type {LionMotionTypes.Leg} */ n, /** @type {LionMotionTypes.Gait} */ t, /** @type {THREE.Vector3} */ r) {
  let { seat, front, side, origin } = n,
    i = side === (t.lead ?? 1),
    l = /** @type {number} */ (t.lead) < 0 ? 0.5 : 0,
    from = front ? (i ? 0.24 : 0.74) : i ? 0 : 0.5,
    to = front ? (i ? 0.5 : 1) : from,
    to2 = it(front, i),
    distance = lengthXZ(t.forward, t.side),
    fraction = smoothStep01((distance - 1.44) / 1.7),
    d = (t.phase + l + 1 - lerp(lerp(from, to, fraction), to2, t.gallop)) % 1,
    fraction2 = smoothStep01((Math.abs(t.turning) - 0.6) / 1.8),
    from2 = lerp(lerp(0.66, 0.48, fraction), 0.43, fraction2),
    v = lerp(from2, front ? 0.19 : 0.23, t.gallop),
    fraction3 = clamp((d - v) / (1 - v)),
    y = (v * 0.5 - d + smoothStep01(fraction3)) / t.step,
    b = powScalar(sinAngle(Math.PI * fraction3), 1.38),
    T = t.gallop * b * sinAngle((fraction3 - 0.5) * Math.PI),
    fraction4 = clamp(y * t.forward + T * (front ? 0.49 : 0.55), -1.18, 1.18),
    k = clamp(t.turning * y, -0.29, 0.29),
    from3 = side * ((front ? 0.42 : 0.405) + 0.107 * fraction2),
    C = from3 + t.side * y,
    J = C * cosAngle(k) + origin * sinAngle(k) + b * side * 0.09,
    to3 = origin * cosAngle(k) - C * sinAngle(k) + fraction4,
    rt = b * ((front ? 0.18 : 0.152) + 0.08 * fraction + (front ? 0.38 : 0.32) * t.gallop)
  return (
    r.set(lerp(from3, side * Math.max(0.13, side * J), t.weight), seat + rt * t.weight, lerp(origin, to3, t.weight)),
    {
      angle: b * (0.44 + t.gallop * 0.55) * (0.57 + cosAngle(fraction3 * Math.PI)) * t.weight,
      yaw: k * t.weight,
      contact: d < v || t.weight < 0.06,
    }
  )
}
function ct(/** @type {LionTypes.Attack} */ n, /** @type {number} */ t) {
  let fraction = smoothStep01((t + 0.028) / (n.active + 0.056)),
    flex = sinAngle(Math.PI * fraction),
    e = n.damaged ? smoothStep01(t / 0.18) : 0,
    across = (1.25 - (2.27 - e * 0.51) * fraction) * n.side,
    height = 1.23 - 0.82 * fraction + 0.17 * e,
    reach = 1.8 + 0.24 * smoothStep01((t + 0.2) / 0.21) + 0.41 * flex
  return {
    across,
    height,
    reach,
    sweep: fraction,
    flex,
  }
}
function X(/** @type {{wind:number}} */ n) {
  return Math.min(0.316, n.wind - 0.2)
}
function at(/** @type {{wind:number}} */ n, /** @type {number} */ t) {
  return clamp(1 + (t - X(n)) / 0.13)
}
function pt(/** @type {LionMotionTypes.Leg} */ n, /** @type {THREE.Vector3} */ position, /** @type {ReturnType<typeof st>} */ r, /** @type {LionTypes.LionBoss} */ position2, /** @type {{wind:number}} */ e, /** @type {number} */ s, /** @type {number} */ c) {
  let progress = at(e, s),
    l = sinAngle(Math.PI * progress),
    fraction = smoothStep01(progress) * (1 - c),
    contact = progress === 1,
    to = n.side * 0.47 + clamp(position2.gait.turning * 0.11, -0.24, 0.24),
    to2 = n.origin + 0.145 + clamp(position2.speed * 0.12, 0, 0.32)
  if (contact && n.grounded) {
    let x = n.anchor.x - position2.x,
      d = n.anchor.z - position2.z,
      w = cosAngle(position2.yaw),
      M = sinAngle(position2.yaw)
    ;((to = clamp(x * w - d * M, n.side * 0.47 - 0.43, n.side * 0.47 + 0.43)),
      (to2 = clamp(x * M + d * w, n.origin - 0.57, n.origin + 0.62)))
  }
  ;((position.x = lerp(position.x, to, fraction)),
    (position.y = lerp(position.y, n.seat + 0.142 * l, smoothStep01(s / 0.083) * (1 - c))),
    (position.z = lerp(position.z, to2, fraction)),
    (r.angle = lerp(r.angle, 0.34 * l, fraction)),
    c || (r.contact = contact))
}
function ht(/** @type {LionMotionTypes.Leg} */ n, /** @type {THREE.Vector3} */ position, /** @type {ReturnType<typeof st>} */ r, /** @type {LionTypes.Attack} */ o, /** @type {number} */ e, /** @type {LionTypes.LionBoss} */ s) {
  let { seat, side } = n
  if (!n.front) return
  let fraction = smoothStep01((e - o.active) / 0.29)
  if (o.side !== side) {
    o.retaliation && pt(n, position, r, s, o, e + o.wind, fraction)
    return
  }
  let h = X(o) - 0.018,
    fraction2 =
      (o.retaliation
        ? smoothStep01((e + o.wind - h) / (o.wind - h - 0.056))
        : smoothStep01((e + o.wind * 0.66) / (o.wind * 0.49))) *
      (1 - fraction),
    { across, height, reach, sweep, flex } = ct(o, e)
  ;((position.x = lerp(position.x, across, fraction2)),
    (position.y = lerp(position.y, seat + height, fraction2)),
    (position.z = lerp(position.z, reach, fraction2)),
    (r.yaw = lerp(r.yaw, side * (0.23 - 0.94 * sweep), fraction2)),
    (r.angle = lerp(r.angle, 0.46 - 0.69 * flex, fraction2)),
    (r.contact &&= fraction2 < 0.02))
}
function ut(/** @type {LionMotionTypes.Leg} */ n, /** @type {THREE.Vector3} */ position, /** @type {ReturnType<typeof st>} */ r, /** @type {LionTypes.Attack} */ o, /** @type {number} */ e, /** @type {number} */ s) {
  let { front, side, seat } = n,
    h = e + o.airTime,
    fraction = clamp(h / o.airTime),
    u = side === o.side ? 0 : 0.038,
    fraction2 = smoothStep01((h + (front ? 0.164 : 0.11)) / (front ? 0.14 : 0.093)),
    x = front ? u : u + 0.171,
    fraction3 = fraction2 * (1 - smoothStep01((e - x - 0.022) / 0.125))
  if (fraction3 <= 0) return
  let fraction4 = clamp(fraction - u * 1.45),
    M = smoothStep01((fraction4 - (front ? 0.045 : 0)) / (front ? 0.41 : 0.28)),
    v = smoothStep01((fraction4 - (front ? 0.53 : 0.38)) / (front ? 0.46 : 0.49)),
    P = sinAngle(Math.PI * v),
    y = smoothStep01((h + 0.14) / 0.12) * (1 - M),
    b = smoothStep01((e - x + (front ? 0.22 : 0.18)) / (front ? 0.22 : 0.18)),
    T = s * Math.max(0, e - x),
    A = front ? 1.17 - 0.34 * y + 1.56 * M - 0.82 * v : -1.94 - 0.91 * M + 1.99 * v + 0.41 * P,
    k = front ? 0.57 + 0.34 * M + 0.18 * y : 0.67 * M + 0.27 * P
  ;((position.x = lerp(position.x, (front ? 0.49 + 0.135 * y : 0.438 + 0.15 * P) * side, fraction3)),
    (position.y = lerp(position.y, seat + k * (1 - b), fraction3)),
    (position.z = lerp(position.z, A - T + u * (front ? 2.2 : -3.3), fraction3)))
  let j = front ? 1.18 - 1.53 * M + 0.34 * P : 1.67 * M - 0.71 * v
  ;((r.angle = lerp(r.angle, j * (1 - b), fraction3)),
    (r.yaw *= 1 - fraction3),
    fraction3 > 0.5 && (r.contact = e >= x || (!front && h <= 0)))
}
function bt(/** @type {LionMotionTypes.Leg} */ n, /** @type {THREE.Vector3} */ t, /** @type {LionTypes.LionContext} */ r) {
  let { boss, attack, hunt } = r,
    c = st(n, boss.gait, t),
    i = attack ?? hunt.last
  if (i) {
    let l = attack ? attack.elapsed - attack.wind : hunt.sinceStrike + i.active
    if (
      (i.kind === 'swipe' && ht(n, t, c, i, l, boss),
      i.kind === 'pounce' && ut(n, t, c, i, l, boss.speed),
      attack?.retaliation && attack.elapsed < 0.129)
    ) {
      let progress = /** @type {LionTypes.Attack} */ (attack).elapsed / 0.129,
        fraction = clamp((n.paw.raw.distanceTo(t) - 0.16) / 0.37)
      ;(t.lerp(n.paw.raw, 1 - smoothStep01(progress)),
        (t.y += 0.11 * fraction * square(sinAngle(Math.PI * progress))),
        (c.contact = !1))
    }
  }
  return c
}
function St(/** @type {Pick<LionTypes.LionAttack,'initial'|'facing'|'wind'|'elapsed'>} */ n) {
  let t = shortestAngleDelta(n.initial, n.facing),
    r = Math.min(n.wind * 0.92, 0.23 + Math.abs(t) * 0.231),
    fraction = clamp(n.elapsed / r),
    e = 0.19,
    s = fraction < e ? (0.5 * fraction * fraction) / e : fraction > 1 - e ? 1 - e - (0.5 * square(1 - fraction)) / e : fraction - 0.5 * e
  return n.initial + (t * s) / (1 - e)
}
function At(/** @type {RuntimeTypes.Heading} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {number} */ yaw, /** @type {number} */ o) {
  if (o <= 0 || distanceXZ(origin, target) < 0.42) {
    origin.yaw = yaw
    return
  }
  let e = shortestAngleDelta(yaw, yawTo(origin, target))
  origin.yaw = yaw + clamp(e * (1 - expScalar(-o * 9)), -3.95 * o, 3.95 * o)
}
function ft(/** @type {number} */ n) {
  return Math.min(2.65, 0.93 + 0.109 * n)
}
function jt() {
  return {
    phase: 0,
    forward: 0,
    side: 0,
    turning: 0,
    weight: 0,
    step: 0.93,
    gallop: 0,
    lean: 0,
  }
}
function qt(/** @type {LionTypes.LionContext} */ battle, /** @type {number} */ t, /** @type {number} */ r, /** @type {number} */ o, /** @type {number} */ e) {
  let { boss, attack } = battle,
    gait = boss.gait,
    l = boss.x - t,
    h = boss.z - r,
    g = lengthXZ(l, h) / e,
    u = shortestAngleDelta(o, boss.yaw) / e,
    forward = (h * cosAngle(boss.yaw) + l * sinAngle(boss.yaw)) / e,
    x = (l * cosAngle(boss.yaw) - h * sinAngle(boss.yaw)) / e,
    d = Math.abs(u),
    w = battle.hunt && battle.phase === 'fight' && !boss.recovery?.interrupted
  if (w && battle.battle.freeze > 0) return
  let M = w || boss.motion === 'run' || boss.motion === 'walk' || attack?.running || attack?.afoot,
    v = battle.phase !== 'victory' && battle.phase !== 'exposed' && !attack?.flight && (M || (boss.y < 0.02 && boss.y > -0.02)),
    fraction = 1 - expScalar(-e * 19),
    y = v && M ? Math.min(g, 19) : 0,
    to = v ? clamp(u, -5, 5) : 0,
    T = w ? smoothStep01((y - 0.025) / 0.58) : smoothStep01((y - 0.1) / 1.3),
    to2 = v ? Math.max(T, smoothStep01((d - 0.28) / 1.5)) : 0
  ;((gait.forward = lerp(gait.forward, y ? clamp(forward, -5, 19) : 0, fraction)),
    (gait.side = lerp(gait.side, y ? clamp(x, -7, 7) : 0, fraction)),
    (gait.turning = lerp(gait.turning, to, fraction)),
    (gait.weight = lerp(gait.weight, to2, 1 - expScalar(-e * (to2 > gait.weight ? 21 : 12)))),
    (gait.lean = lerp(gait.lean, clamp(to * (0.15 + 0.043 * y), -1, 1), 1 - expScalar(-e * 9))),
    (gait.gallop = lerp(
      gait.gallop,
      smoothStep01((lengthXZ(gait.forward, gait.side) - 2.1) / 3.3),
      1 - expScalar(-e * 10),
    )))
  let k = w ? Math.min(0.57 + y * 0.235, 0.924 + y * 0.111) : ft(y),
    j = w ? 0.62 + Math.abs(to) * 0.59 : 0.85 + Math.abs(to) * 0.31,
    C = Math.max(k, Math.min(2.28, j))
  w &&
    ((gait.breath = (gait.breath ?? 0) + e * (2.51 + 3.63 * battle.hunt.effort)),
    gait.gallop < 0.08 && !attack?.flight && (gait.lead = Math.abs(to) > 0.24 ? Math.sign(to) : (battle.hunt.side ?? 1)),
    gait.airborne &&
      !attack?.flight &&
      ((gait.step = C),
      (gait.gallop = smoothStep01((y - 2.1) / 3.3)),
      (gait.forward = forward),
      (gait.phase = Math.ceil(gait.phase) + (/** @type {number} */ (gait.lead) < 0 ? 0.99 : 0.49))),
    (gait.airborne = !!attack?.flight))
  let phase = gait.phase
  ;((gait.step = lerp(gait.step, C, fraction)),
    (gait.phase += gait.step * e * clamp(2.3 * gait.weight)),
    gait.weight > 0.45 && Math.floor(gait.phase * 2) !== Math.floor(phase * 2) && battle.emit('paw', boss))
}
function lt(/** @type {BoundariesTypes.Position} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {IdleTypes.PlanarPoint} */ position3, /** @type {number} */ o, /** @type {number} */ from, /** @type {number} */ to, /** @type {number} */ c) {
  let fraction = clamp(o)
  ;((position.x = lerp(position2.x, position3.x, fraction)), (position.z = lerp(position2.z, position3.z, fraction)), (position.y = lerp(from, to, fraction) + 4 * c * fraction * (1 - fraction)))
}
function Y(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ fraction) {
  return {
    x: lerp(position.x, position2.x, fraction),
    z: lerp(position.z, position2.z, fraction),
  }
}
function dt(/** @type {number} */ n) {
  let fraction = clamp(n)
  return fraction < 0.26 ? (0.5 * fraction * fraction) / (0.26 * 0.87) : (fraction - 0.13) / 0.87
}
function Tt(/** @type {number} */ n) {
  return Math.min(0.42, Math.sqrt(Math.max(0, n) / 11))
}
var xt = 10
function Ct(/** @type {LionTypes.LionAttack} */ n, /** @type {IdleTypes.PlanarPoint} */ gate, /** @type {number} */ climb) {
  let distance = distanceXZ(n.origin, gate),
    e = Math.max(0, distance - xt),
    s = 0.21 + Math.abs(shortestAngleDelta(n.initial, n.facing)) * 0.15,
    takeoff = e ? s + 0.4 + e / 14.5 : Math.max(0.65, s + 0.17)
  return {
    start: s,
    takeoff,
    climb,
    peak: takeoff + climb,
    gate,
    launch: Y(n.origin, gate, e / Math.max(distance, 0.001)),
    sprint: e,
  }
}
function Dt(/** @type {LionTypes.LionBoss} */ n, /** @type {LionTypes.LionAttack} */ t, /** @type {number} */ r, /** @type {number} */ from, /** @type {number} */ to) {
  let { start, takeoff, climb, gate, launch, sprint } = t.ascent,
    u = t.elapsed - takeoff,
    fraction = clamp(u / climb)
  if (((t.running = sprint > 0 && t.elapsed >= start && u < -0.125), (t.flight = u > 0), u < 0)) {
    let d = dt((t.elapsed - start) / (takeoff - start))
    ;(Object.assign(n, Y(t.origin, launch, d)), (n.y = 0))
  } else lt(n, launch, gate, fraction, 0, r, r * 0.277)
  let x = sprint > 0 ? clamp(1 + u / 0.32) : clamp(t.elapsed / takeoff)
  n.motionTime = u < 0 ? from * x : lerp(from, to, fraction) + Math.max(0, u - climb)
}
var F = {
    x: 0,
    z: 0,
  },
  _ = Math.PI / 2
function E(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ angle, /** @type {number} */ r, o = 0) {
  let e = sinAngle(angle),
    s = cosAngle(angle)
  return {
    x: position.x + e * r + s * o,
    z: position.z + s * r - e * o,
  }
}
function $(/** @type {{radius:number}} */ n, /** @type {IdleTypes.PlanarPoint} */ unit, r = 1) {
  return (clampToRing(unit, n.radius - r), unit)
}
function G(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ angle, /** @type {IdleTypes.PlanarPoint} */ position2) {
  return (position2.x - position.x) * sinAngle(angle) + (position2.z - position.z) * cosAngle(angle)
}
function Gt(/** @type {{radius:number}} */ { radius }, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ r) {
  let o = G(F, r, position),
    e = square(position.x) + square(position.z)
  return Math.max(0, Math.sqrt(Math.max(0, square(radius) - e + square(o))) - o)
}
function Jt(/** @type {BoundariesTypes.Position} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {IdleTypes.PlanarPoint} */ position3, /** @type {number} */ o, e = 0) {
  let fraction = clamp(o)
  ;((position.x = lerp(position2.x, position3.x, fraction)), (position.z = lerp(position2.z, position3.z, fraction)), (position.y = 4 * e * fraction * (1 - fraction)))
}
var B = 1e-6
function H(/** @type {{kind?: string}} */ { kind }) {
  return kind === 'guide' || kind === 'safe'
}
function tt(/** @type {LionMotionTypes.ZoneBuffer} */ n, /** @type {LionMotionTypes.ZoneShape} */ t, /** @type {string} */ kind, /** @type {boolean} */ o, /** @type {ActionsTypes.Area} */ area) {
  return ((t.kind = kind), (t.active = o && !H(t)), (t.area = area), n.zones.push(/** @type {LionTypes.LionZone} */ (t)), /** @type {LionMotionTypes.ZoneShape & LionTypes.LionZone} */ (t))
}
function wt(/** @type {LionMotionTypes.ZoneBuffer} */ n, /** @type {LionTypes.Point} */ { x: t, z: r }, /** @type {number} */ inner, /** @type {number} */ outer, yaw = 0, arc = Math.PI, i = 'high', live = n.live) {
  let h = sectorArea(
    {
      x: t,
      z: r,
    },
    yaw,
    inner,
    outer,
    arc,
  )
  return tt(
    n,
    {
      shape: 'arc',
      x: t,
      z: r,
      yaw,
      inner,
      outer,
      arc,
    },
    i,
    live,
    h,
  )
}
function Ot(/** @type {LionMotionTypes.ZoneBuffer} */ n, /** @type {IdleTypes.PlanarPoint} */ t, /** @type {number} */ r, o = 'high', live = n.live) {
  return wt(n, t, 0, r, 0, Math.PI, o, live)
}
function nt(/** @type {LionMotionTypes.ZoneBuffer} */ n, /** @type {LionTypes.Point} */ { x: t, z: r }, /** @type {number} */ yaw, /** @type {number} */ e, /** @type {number} */ width, c = 'high', live = n.live) {
  let l = E(
      {
        x: t,
        z: r,
      },
      yaw,
      -B,
    ),
    h = E(
      {
        x: t,
        z: r,
      },
      yaw,
      e + B,
    ),
    g = stripArea(l, h, 2 * (width + B))
  return tt(
    n,
    {
      shape: 'strip',
      x: t,
      z: r,
      yaw,
      length: e,
      width,
    },
    c,
    live,
    g,
  )
}
function Bt(/** @type {LionMotionTypes.ZoneBuffer} */ n, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {IdleTypes.PlanarPoint} */ target, /** @type {number} */ o, e = 'high', live = n.live) {
  return nt(n, origin, yawTo(origin, target), distanceXZ(origin, target), o, e, live)
}
function Ft(/** @type {LionMotionTypes.ZoneBuffer} */ n, /** @type {{radius:number}} */ { radius }, /** @type {IdleTypes.PlanarPoint} */ r, /** @type {number} */ o, /** @type {number} */ e, s = 'high', live = n.live) {
  let i = E(F, o, G(F, o, r), -radius)
  return nt(n, i, o + _, radius * 2, e, s, live)
}
function Ht(/** @type {{direction:number, objects: {x:number,y:number,z:number,yaw:number,size:number,type:string}[]}} */ n, /** @type {string} */ t, /** @type {LionTypes.Point} */ { x: r, z: o }, /** @type {number} */ e, /** @type {number} */ s, direction = n.direction) {
  n.objects.push({
    x: r,
    y: e,
    z: o,
    yaw: direction,
    size: s,
    type: t,
  })
}
function Kt(/** @type {LionTypes.Shade | null | undefined} */ n, /** @type {LionTypes.Point} */ t) {
  if (!n) return !1
  let r = G(n, n.yaw, t)
  return r >= 0 && Math.abs(G(n, n.yaw + _, t)) <= n.width + r * n.flare
}
function Lt(/** @type {LionTypes.Point} */ { x: n, z: t }, /** @type {IdleTypes.PlanarPoint} */ origin, /** @type {LionTypes.ShadeSpec} */ o) {
  return {
    x: n,
    z: t,
    yaw: yawTo(origin, {
      x: n,
      z: t,
    }),
    ...o,
  }
}
function et(/** @type {LionTypes.Point} */ n, /** @type {number} */ outer, /** @type {number} */ impact, /** @type {string} */ kind, e = 0.21) {
  let area = circleArea(n, outer)
  return {
    x: area.x,
    z: area.z,
    area,
    outer,
    impact,
    end: impact + e,
    kind,
  }
}
function Xt(/** @type {ContractsTypes.AttackContext} */ n, /** @type {LionTypes.LionAttack} */ t) {
  if (t.floodsArena || t.focus || t.response === 'guard' || t.wind < 0.8 || t.zones?.some(H)) return
  let sunMarks = [et(n.player, 2.05, t.wind, 'high', Math.min(0.21, t.active))]
  if (n.boss.hp <= 0.66 && t.active >= 0.74) {
    let o = Math.sign(n.read?.orbit || t.side || 1),
      e = E(n.player, t.direction + (o * PI) / 2, 3.55),
      fraction = clamp(t.active - 0.23, 0.46, 0.86)
    sunMarks.push(et($(n.arena, e, 0.75), 2.7, t.wind + fraction, 'low'))
  }
  ;(t.roll === 'always' && (t.roll = 'tested'), (t.sunMarks = sunMarks))
}
function Yt(/** @type {LionTypes.SunMark} */ n, /** @type {number} */ t) {
  return t > n.end
    ? null
    : {
        ...n,
        shape: 'arc',
        yaw: 0,
        inner: 0,
        arc: PI,
        active: t >= n.impact,
      }
}
function _t(/** @type {{elapsed:number, sunMarks:LionTypes.SunMark[]}} */ n, /** @type {BoundariesTypes.Position} */ t, /** @type {number} */ r, /** @type {number} */ o) {
  for (let sunMark of n.sunMarks)
    if (
      !(n.elapsed < sunMark.impact || n.elapsed > sunMark.end) &&
      !(sunMark.kind === 'low' && t.y >= o) &&
      inArea(sunMark.area, t, r)
    )
      return sunMark.kind
}
export {
  it as a,
  ct as b,
  at as c,
  bt as d,
  St as e,
  At as f,
  jt as g,
  qt as h,
  lt as i,
  Y as j,
  dt as k,
  Tt as l,
  Ct as m,
  Dt as n,
  F as o,
  _ as p,
  E as q,
  $ as r,
  G as s,
  Gt as t,
  Jt as u,
  H as v,
  wt as w,
  Ot as x,
  nt as y,
  Bt as z,
  Ft as A,
  Ht as B,
  Kt as C,
  Lt as D,
  Xt as E,
  Yt as F,
  _t as G,
  yt as H,
  gt as I,
  mt as J,
}
