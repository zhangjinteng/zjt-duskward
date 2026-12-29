import { circleArea, stripArea, sectorArea, inArea } from '../combat/actions.js'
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
function it(n, t) {
  return n ? (t ? 0.608 : 0.49) : t ? 0 : 0.118
}
function st(n, t, r) {
  let { seat: o, front: e, side: s, origin: c } = n,
    i = s === (t.lead ?? 1),
    l = t.lead < 0 ? 0.5 : 0,
    h = e ? (i ? 0.24 : 0.74) : i ? 0 : 0.5,
    g = e ? (i ? 0.5 : 1) : h,
    u = it(e, i),
    z = lengthXZ(t.forward, t.side),
    x = smoothStep01((z - 1.44) / 1.7),
    d = (t.phase + l + 1 - lerp(lerp(h, g, x), u, t.gallop)) % 1,
    w = smoothStep01((Math.abs(t.turning) - 0.6) / 1.8),
    M = lerp(lerp(0.66, 0.48, x), 0.43, w),
    v = lerp(M, e ? 0.19 : 0.23, t.gallop),
    P = clamp((d - v) / (1 - v)),
    y = (v * 0.5 - d + smoothStep01(P)) / t.step,
    b = powScalar(sinAngle(Math.PI * P), 1.38),
    T = t.gallop * b * sinAngle((P - 0.5) * Math.PI),
    A = clamp(y * t.forward + T * (e ? 0.49 : 0.55), -1.18, 1.18),
    k = clamp(t.turning * y, -0.29, 0.29),
    j = s * ((e ? 0.42 : 0.405) + 0.107 * w),
    C = j + t.side * y,
    J = C * cosAngle(k) + c * sinAngle(k) + b * s * 0.09,
    ot = c * cosAngle(k) - C * sinAngle(k) + A,
    rt = b * ((e ? 0.18 : 0.152) + 0.08 * x + (e ? 0.38 : 0.32) * t.gallop)
  return (
    r.set(lerp(j, s * Math.max(0.13, s * J), t.weight), o + rt * t.weight, lerp(c, ot, t.weight)),
    {
      angle: b * (0.44 + t.gallop * 0.55) * (0.57 + cosAngle(P * Math.PI)) * t.weight,
      yaw: k * t.weight,
      contact: d < v || t.weight < 0.06,
    }
  )
}
function ct(n, t) {
  let r = smoothStep01((t + 0.028) / (n.active + 0.056)),
    o = sinAngle(Math.PI * r),
    e = n.damaged ? smoothStep01(t / 0.18) : 0,
    s = (1.25 - (2.27 - e * 0.51) * r) * n.side,
    c = 1.23 - 0.82 * r + 0.17 * e,
    i = 1.8 + 0.24 * smoothStep01((t + 0.2) / 0.21) + 0.41 * o
  return {
    across: s,
    height: c,
    reach: i,
    sweep: r,
    flex: o,
  }
}
function X(n) {
  return Math.min(0.316, n.wind - 0.2)
}
function at(n, t) {
  return clamp(1 + (t - X(n)) / 0.13)
}
function pt(n, t, r, o, e, s, c) {
  let i = at(e, s),
    l = sinAngle(Math.PI * i),
    h = smoothStep01(i) * (1 - c),
    g = i === 1,
    u = n.side * 0.47 + clamp(o.gait.turning * 0.11, -0.24, 0.24),
    z = n.origin + 0.145 + clamp(o.speed * 0.12, 0, 0.32)
  if (g && n.grounded) {
    let x = n.anchor.x - o.x,
      d = n.anchor.z - o.z,
      w = cosAngle(o.yaw),
      M = sinAngle(o.yaw)
    ;((u = clamp(x * w - d * M, n.side * 0.47 - 0.43, n.side * 0.47 + 0.43)),
      (z = clamp(x * M + d * w, n.origin - 0.57, n.origin + 0.62)))
  }
  ;((t.x = lerp(t.x, u, h)),
    (t.y = lerp(t.y, n.seat + 0.142 * l, smoothStep01(s / 0.083) * (1 - c))),
    (t.z = lerp(t.z, z, h)),
    (r.angle = lerp(r.angle, 0.34 * l, h)),
    c || (r.contact = g))
}
function ht(n, t, r, o, e, s) {
  let { seat: c, side: i } = n
  if (!n.front) return
  let l = smoothStep01((e - o.active) / 0.29)
  if (o.side !== i) {
    o.retaliation && pt(n, t, r, s, o, e + o.wind, l)
    return
  }
  let h = X(o) - 0.018,
    u =
      (o.retaliation
        ? smoothStep01((e + o.wind - h) / (o.wind - h - 0.056))
        : smoothStep01((e + o.wind * 0.66) / (o.wind * 0.49))) *
      (1 - l),
    { across: z, height: x, reach: d, sweep: w, flex: M } = ct(o, e)
  ;((t.x = lerp(t.x, z, u)),
    (t.y = lerp(t.y, c + x, u)),
    (t.z = lerp(t.z, d, u)),
    (r.yaw = lerp(r.yaw, i * (0.23 - 0.94 * w), u)),
    (r.angle = lerp(r.angle, 0.46 - 0.69 * M, u)),
    (r.contact &&= u < 0.02))
}
function ut(n, t, r, o, e, s) {
  let { front: c, side: i, seat: l } = n,
    h = e + o.airTime,
    g = clamp(h / o.airTime),
    u = i === o.side ? 0 : 0.038,
    z = smoothStep01((h + (c ? 0.164 : 0.11)) / (c ? 0.14 : 0.093)),
    x = c ? u : u + 0.171,
    d = z * (1 - smoothStep01((e - x - 0.022) / 0.125))
  if (d <= 0) return
  let w = clamp(g - u * 1.45),
    M = smoothStep01((w - (c ? 0.045 : 0)) / (c ? 0.41 : 0.28)),
    v = smoothStep01((w - (c ? 0.53 : 0.38)) / (c ? 0.46 : 0.49)),
    P = sinAngle(Math.PI * v),
    y = smoothStep01((h + 0.14) / 0.12) * (1 - M),
    b = smoothStep01((e - x + (c ? 0.22 : 0.18)) / (c ? 0.22 : 0.18)),
    T = s * Math.max(0, e - x),
    A = c ? 1.17 - 0.34 * y + 1.56 * M - 0.82 * v : -1.94 - 0.91 * M + 1.99 * v + 0.41 * P,
    k = c ? 0.57 + 0.34 * M + 0.18 * y : 0.67 * M + 0.27 * P
  ;((t.x = lerp(t.x, (c ? 0.49 + 0.135 * y : 0.438 + 0.15 * P) * i, d)),
    (t.y = lerp(t.y, l + k * (1 - b), d)),
    (t.z = lerp(t.z, A - T + u * (c ? 2.2 : -3.3), d)))
  let j = c ? 1.18 - 1.53 * M + 0.34 * P : 1.67 * M - 0.71 * v
  ;((r.angle = lerp(r.angle, j * (1 - b), d)),
    (r.yaw *= 1 - d),
    d > 0.5 && (r.contact = e >= x || (!c && h <= 0)))
}
function bt(n, t, r) {
  let { boss: o, attack: e, hunt: s } = r,
    c = st(n, o.gait, t),
    i = e ?? s.last
  if (i) {
    let l = e ? e.elapsed - e.wind : s.sinceStrike + i.active
    if (
      (i.kind === 'swipe' && ht(n, t, c, i, l, o),
      i.kind === 'pounce' && ut(n, t, c, i, l, o.speed),
      e?.retaliation && e.elapsed < 0.129)
    ) {
      let h = e.elapsed / 0.129,
        g = clamp((n.paw.raw.distanceTo(t) - 0.16) / 0.37)
      ;(t.lerp(n.paw.raw, 1 - smoothStep01(h)),
        (t.y += 0.11 * g * square(sinAngle(Math.PI * h))),
        (c.contact = !1))
    }
  }
  return c
}
function St(n) {
  let t = shortestAngleDelta(n.initial, n.facing),
    r = Math.min(n.wind * 0.92, 0.23 + Math.abs(t) * 0.231),
    o = clamp(n.elapsed / r),
    e = 0.19,
    s = o < e ? (0.5 * o * o) / e : o > 1 - e ? 1 - e - (0.5 * square(1 - o)) / e : o - 0.5 * e
  return n.initial + (t * s) / (1 - e)
}
function At(n, t, r, o) {
  if (o <= 0 || distanceXZ(n, t) < 0.42) {
    n.yaw = r
    return
  }
  let e = shortestAngleDelta(r, yawTo(n, t))
  n.yaw = r + clamp(e * (1 - expScalar(-o * 9)), -3.95 * o, 3.95 * o)
}
function ft(n) {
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
function qt(n, t, r, o, e) {
  let { boss: s, attack: c } = n,
    i = s.gait,
    l = s.x - t,
    h = s.z - r,
    g = lengthXZ(l, h) / e,
    u = shortestAngleDelta(o, s.yaw) / e,
    z = (h * cosAngle(s.yaw) + l * sinAngle(s.yaw)) / e,
    x = (l * cosAngle(s.yaw) - h * sinAngle(s.yaw)) / e,
    d = Math.abs(u),
    w = n.hunt && n.phase === 'fight' && !s.recovery?.interrupted
  if (w && n.battle.freeze > 0) return
  let M = w || s.motion === 'run' || s.motion === 'walk' || c?.running || c?.afoot,
    v = n.phase !== 'victory' && n.phase !== 'exposed' && !c?.flight && (M || (s.y < 0.02 && s.y > -0.02)),
    P = 1 - expScalar(-e * 19),
    y = v && M ? Math.min(g, 19) : 0,
    b = v ? clamp(u, -5, 5) : 0,
    T = w ? smoothStep01((y - 0.025) / 0.58) : smoothStep01((y - 0.1) / 1.3),
    A = v ? Math.max(T, smoothStep01((d - 0.28) / 1.5)) : 0
  ;((i.forward = lerp(i.forward, y ? clamp(z, -5, 19) : 0, P)),
    (i.side = lerp(i.side, y ? clamp(x, -7, 7) : 0, P)),
    (i.turning = lerp(i.turning, b, P)),
    (i.weight = lerp(i.weight, A, 1 - expScalar(-e * (A > i.weight ? 21 : 12)))),
    (i.lean = lerp(i.lean, clamp(b * (0.15 + 0.043 * y), -1, 1), 1 - expScalar(-e * 9))),
    (i.gallop = lerp(
      i.gallop,
      smoothStep01((lengthXZ(i.forward, i.side) - 2.1) / 3.3),
      1 - expScalar(-e * 10),
    )))
  let k = w ? Math.min(0.57 + y * 0.235, 0.924 + y * 0.111) : ft(y),
    j = w ? 0.62 + Math.abs(b) * 0.59 : 0.85 + Math.abs(b) * 0.31,
    C = Math.max(k, Math.min(2.28, j))
  w &&
    ((i.breath = (i.breath ?? 0) + e * (2.51 + 3.63 * n.hunt.effort)),
    i.gallop < 0.08 && !c?.flight && (i.lead = Math.abs(b) > 0.24 ? Math.sign(b) : (n.hunt.side ?? 1)),
    i.airborne &&
      !c?.flight &&
      ((i.step = C),
      (i.gallop = smoothStep01((y - 2.1) / 3.3)),
      (i.forward = z),
      (i.phase = Math.ceil(i.phase) + (i.lead < 0 ? 0.99 : 0.49))),
    (i.airborne = !!c?.flight))
  let J = i.phase
  ;((i.step = lerp(i.step, C, P)),
    (i.phase += i.step * e * clamp(2.3 * i.weight)),
    i.weight > 0.45 && Math.floor(i.phase * 2) !== Math.floor(J * 2) && n.emit('paw', s))
}
function lt(n, t, r, o, e, s, c) {
  let i = clamp(o)
  ;((n.x = lerp(t.x, r.x, i)), (n.z = lerp(t.z, r.z, i)), (n.y = lerp(e, s, i) + 4 * c * i * (1 - i)))
}
function Y(n, t, r) {
  return {
    x: lerp(n.x, t.x, r),
    z: lerp(n.z, t.z, r),
  }
}
function dt(n) {
  let t = clamp(n)
  return t < 0.26 ? (0.5 * t * t) / (0.26 * 0.87) : (t - 0.13) / 0.87
}
function Tt(n) {
  return Math.min(0.42, Math.sqrt(Math.max(0, n) / 11))
}
var xt = 10
function Ct(n, t, r) {
  let o = distanceXZ(n.origin, t),
    e = Math.max(0, o - xt),
    s = 0.21 + Math.abs(shortestAngleDelta(n.initial, n.facing)) * 0.15,
    c = e ? s + 0.4 + e / 14.5 : Math.max(0.65, s + 0.17)
  return {
    start: s,
    takeoff: c,
    climb: r,
    peak: c + r,
    gate: t,
    launch: Y(n.origin, t, e / Math.max(o, 0.001)),
    sprint: e,
  }
}
function Dt(n, t, r, o, e) {
  let { start: s, takeoff: c, climb: i, gate: l, launch: h, sprint: g } = t.ascent,
    u = t.elapsed - c,
    z = clamp(u / i)
  if (((t.running = g > 0 && t.elapsed >= s && u < -0.125), (t.flight = u > 0), u < 0)) {
    let d = dt((t.elapsed - s) / (c - s))
    ;(Object.assign(n, Y(t.origin, h, d)), (n.y = 0))
  } else lt(n, h, l, z, 0, r, r * 0.277)
  let x = g > 0 ? clamp(1 + u / 0.32) : clamp(t.elapsed / c)
  n.motionTime = u < 0 ? o * x : lerp(o, e, z) + Math.max(0, u - i)
}
var F = {
    x: 0,
    z: 0,
  },
  _ = Math.PI / 2
function E(n, t, r, o = 0) {
  let e = sinAngle(t),
    s = cosAngle(t)
  return {
    x: n.x + e * r + s * o,
    z: n.z + s * r - e * o,
  }
}
function $(n, t, r = 1) {
  return (clampToRing(t, n.radius - r), t)
}
function G(n, t, r) {
  return (r.x - n.x) * sinAngle(t) + (r.z - n.z) * cosAngle(t)
}
function Gt({ radius: n }, t, r) {
  let o = G(F, r, t),
    e = square(t.x) + square(t.z)
  return Math.max(0, Math.sqrt(Math.max(0, square(n) - e + square(o))) - o)
}
function Jt(n, t, r, o, e = 0) {
  let s = clamp(o)
  ;((n.x = lerp(t.x, r.x, s)), (n.z = lerp(t.z, r.z, s)), (n.y = 4 * e * s * (1 - s)))
}
var B = 1e-6
function H({ kind: n }) {
  return n === 'guide' || n === 'safe'
}
function tt(n, t, r, o, e) {
  return ((t.kind = r), (t.active = o && !H(t)), (t.area = e), n.zones.push(t), t)
}
function wt(n, { x: t, z: r }, o, e, s = 0, c = Math.PI, i = 'high', l = n.live) {
  let h = sectorArea(
    {
      x: t,
      z: r,
    },
    s,
    o,
    e,
    c,
  )
  return tt(
    n,
    {
      shape: 'arc',
      x: t,
      z: r,
      yaw: s,
      inner: o,
      outer: e,
      arc: c,
    },
    i,
    l,
    h,
  )
}
function Ot(n, t, r, o = 'high', e = n.live) {
  return wt(n, t, 0, r, 0, Math.PI, o, e)
}
function nt(n, { x: t, z: r }, o, e, s, c = 'high', i = n.live) {
  let l = E(
      {
        x: t,
        z: r,
      },
      o,
      -B,
    ),
    h = E(
      {
        x: t,
        z: r,
      },
      o,
      e + B,
    ),
    g = stripArea(l, h, 2 * (s + B))
  return tt(
    n,
    {
      shape: 'strip',
      x: t,
      z: r,
      yaw: o,
      length: e,
      width: s,
    },
    c,
    i,
    g,
  )
}
function Bt(n, t, r, o, e = 'high', s = n.live) {
  return nt(n, t, yawTo(t, r), distanceXZ(t, r), o, e, s)
}
function Ft(n, { radius: t }, r, o, e, s = 'high', c = n.live) {
  let i = E(F, o, G(F, o, r), -t)
  return nt(n, i, o + _, t * 2, e, s, c)
}
function Ht(n, t, { x: r, z: o }, e, s, c = n.direction) {
  n.objects.push({
    x: r,
    y: e,
    z: o,
    yaw: c,
    size: s,
    type: t,
  })
}
function Kt(n, t) {
  if (!n) return !1
  let r = G(n, n.yaw, t)
  return r >= 0 && Math.abs(G(n, n.yaw + _, t)) <= n.width + r * n.flare
}
function Lt({ x: n, z: t }, r, o) {
  return {
    x: n,
    z: t,
    yaw: yawTo(r, {
      x: n,
      z: t,
    }),
    ...o,
  }
}
function et(n, t, r, o, e = 0.21) {
  let s = circleArea(n, t)
  return {
    x: s.x,
    z: s.z,
    area: s,
    outer: t,
    impact: r,
    end: r + e,
    kind: o,
  }
}
function Xt(n, t) {
  if (t.floodsArena || t.focus || t.response === 'guard' || t.wind < 0.8 || t.zones?.some(H)) return
  let r = [et(n.player, 2.05, t.wind, 'high', Math.min(0.21, t.active))]
  if (n.boss.hp <= 0.66 && t.active >= 0.74) {
    let o = Math.sign(n.read?.orbit || t.side || 1),
      e = E(n.player, t.direction + (o * PI) / 2, 3.55),
      s = clamp(t.active - 0.23, 0.46, 0.86)
    r.push(et($(n.arena, e, 0.75), 2.7, t.wind + s, 'low'))
  }
  ;(t.roll === 'always' && (t.roll = 'tested'), (t.sunMarks = r))
}
function Yt(n, t) {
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
function _t(n, t, r, o) {
  for (let e of n.sunMarks)
    if (
      !(n.elapsed < e.impact || n.elapsed > e.end) &&
      !(e.kind === 'low' && t.y >= o) &&
      inArea(e.area, t, r)
    )
      return e.kind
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
