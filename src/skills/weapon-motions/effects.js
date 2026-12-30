// 武器通用特效。按动作的实际接触时刻触发弹道、近战轨迹和收尾光效。
// 笔触循环从 0 开始存顶点，index 非零时才读取上一段，结束后保留末端顶点。
import {
  h as I,
  e as M,
  d as k,
  f as vector33,
  c as T,
  a as vt,
  g as vector322,
} from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU, clamp as clampRef } from '../../animation/idle.ts'

/** @import * as Wm from './contracts.ts' */
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r @param {number} c @param {Wm.RGB} a @param {Wm.RGB} l @param {number} i */
function Ue(t, o, s, e, n, r, c, a, l, i, d = 0) {
  let p = o.distanceTo(s),
    h = t.v().copy(o),
    u = t.v()
  for (let index = 1; index <= i; index++) {
    let m = r * 31 + index * 5,
      _ = index === i ? 1 : (index - 0.36 + 0.72 * I(m)) / i,
      sine = Math.sin(_ * Math.PI),
      b = 0.59 * Math.sin(_ * 9 + r) + 0.27 * Math.cos(_ * 21 - r),
      w = 0.41 * Math.sin(m + d) + 0.8 * (I(m + 1) - 0.5)
    u.lerpVectors(o, s, _).addScaledVector(e, p * 0.088 * sine * (b + w))
    let y = n * (0.91 + 0.15 * b) * (1 - 0.65 * _)
    ;(t.line(h, u, y * 4.2, a, c * 0.26),
      t.line(h, u, y, a, c * 2.3),
      t.line(h, u, y * 0.41, l, c * 2.18),
      h.copy(u))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {Wm.RGB} c @param {number} a */
function R0(t, o, s, e, n, r, c, a) {
  let l = M(e, 0.01, 0.138, 0.39, 0.925)
  if (!l) return
  let i = easeOutCubic(e / 0.24) * k(e, 0.923, 0.52),
    d = i * a * (0.58 + 0.88 * I(n + 8)),
    p = (0.18 + 0.1 * I(n + 49)) * a * Math.sqrt(i),
    h = t.offset(o, s, d * 0.62).addScaledVector(vector33, d),
    u,
    f
  for (let index = 0; index <= 5; index++) {
    let angle = n + (index * TAU) / 5,
      g = t.v(Math.cos(angle), 0, Math.sin(angle)),
      b = t.offset(o, g, p),
      w = 0.49 + I(n + (index % 5)) * 0.33,
      y = t
        .v()
        .lerpVectors(o, h, w)
        .addScaledVector(g, p * 0.77)
    if (index) {
      let V = l * (0.22 + 0.54 * I(n + index * 7))
      ;(t.veil.quad(/** @type {Wm.Vector} */ (u), /** @type {Wm.Vector} */ (f), y, b, r, V, T.silk, 0, 1),
        t.veil.quad(/** @type {Wm.Vector} */ (f), h, h, y, c, V, T.silk, 0, 1),
        t.light.line(b, y, 0.012 * a, r, 1.4 * l),
        t.light.line(y, h, 0.018 * a, c, 1.6 * l))
    }
    ;((u = b), (f = y))
  }
  ;(t.light.line(o, h, p, r, 0.57 * l), t.glint(h, 0.125 * a, c, l))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n */
function ua(t, o, s, e, n, r = 1) {
  if (s < 0 || s >= 1.3) return
  let c = t.floor(o, 0.032),
    a = M(s, 0, 0.066, 0.29, 1.19),
    fraction = easeOutCubic(s / 0.48)
  t.mist(c, s, 2 * r, e, 9)
  for (let i = 0; i < 8; i += t.reduced ? 2 : 1) {
    let angle = (TAU * (i + 0.45 * I(i + 43))) / 8,
      position = t.v(Math.sin(angle), 0, Math.cos(angle)),
      h = t.v(-position.z, 0, position.x),
      u = (1.56 + 1.38 * I(i + 13)) * r,
      f = t.offset(c, position, u * fraction)
    Ue(t, c, f, h, 0.044 * r, i, a, e, n, 13)
    let m = 0.058 + 0.19 * I(i + 2),
      _ = t.offset(c, position, u * easeOutCubic(m / 0.48)),
      g = s - m
    if (g <= 0 || (R0(t, _, position, g, i * 17, e, n, r), t.reduced)) continue
    let b = t.offset(_, position, 0.45 * r).addScaledVector(h, 0.65 * r)
    ;(Ue(t, _, b, h, 0.021 * r, i + 76, a * k(g, 0, 0.1), e, n, 6),
      t.burst(_, g, n, 13, 4.1 * r, {
        life: 0.71,
        lift: 0.94,
        seed: i * 43,
      }))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n @param {number} r @param {number} c */
function F0(t, o, s, e, n, r, c) {
  let a = M(s, 0, 0.027, 0.097, 0.54)
  if (!a) return
  let l = t.reduced ? 0.48 : 0.81 + 0.18 * Math.sin(s * 38 + c),
    i = t.reduced ? 0 : s * 13,
    angle = c * 2.4,
    position = t.v(Math.cos(angle), 0, Math.sin(angle)),
    h = t.v(-position.z, 0, position.x),
    u = t.offset(o, vector33, 5.65 * r).addScaledVector(position, 1.46 * r),
    f = t.offset(o, vector33, 1.32 * r).addScaledVector(position, -0.41 * r),
    m = t.offset(o, vector33, 3.41 * r).addScaledVector(h, 0.55 * r),
    _ = a * l
  if (
    (Ue(t, o, f, h, 0.058 * r, c + 16, _, e, n, 9, i),
    Ue(t, f, m, position, 0.047 * r, c + 52, _, e, n, 10, i),
    Ue(t, m, u, h, 0.042 * r, c + 93, _, e, n, 12, i),
    !t.reduced)
  )
    for (let index = 0; index < 3; index++) {
      let b = index === 0 ? f : m,
        w = index === 2 ? h : position,
        y = index === 1 ? -1.7 : 1.41,
        V = t.offset(b, w, y * r).addScaledVector(vector33, -0.95 * r)
      Ue(t, b, V, position, 0.021 * r, c + 119 + index * 6, _ * 0.58, e, n, 10, -i)
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n */
function fa(t, o, s, e, n, r = 1) {
  if (!(s < 0 || s >= 1.3))
    for (let index = 0; index < (t.reduced ? 1 : 3); index++) {
      let a = s - index * 0.137
      if (a < 0) continue
      let l = index ? 0.76 * r : r,
        i = index ? t.v((index === 1 ? -1.34 : 1.21) * r, 0.029, (index === 1 ? -0.68 : 0.49) * r).add(t.floor(o)) : o
      ;(F0(t, i, a, e, n, l, index),
        t.glint(i, 0.43 * l, n, k(a, 0.44, 0.034)),
        t.wave(t.floor(i), a, 1.54 * l, 0.61, e, 0.72),
        t.burst(i, a, n, 29, 6.3 * l, {
          life: 0.71,
          lift: 0.95,
          seed: 125 * index,
        }))
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {number} n @param {number} r @param {Wm.RGB} c @param {Wm.RGB} a */
function D0(t, o, s, e, n, r, c, a) {
  let l = t.v(),
    i = t.v(),
    d = t.v(),
    p = t.v(),
    h = t.v(),
    u = 58
  for (let index = 0; index <= u; index++) {
    let m = index / u,
      angle = s + m * 6.35,
      g = n * (0.22 + 0.84 * m * m),
      sine = Math.sin(Math.PI * m)
    ;(d.set(Math.cos(angle), 0, Math.sin(angle)),
      p
        .copy(o)
        .addScaledVector(d, g)
        .addScaledVector(vector33, e * m),
      h
        .copy(p)
        .addScaledVector(d, -n * 0.14 * sine)
        .addScaledVector(vector33, -0.21 * e * sine),
      index && (t.veil.ribbon(l, h, p, i, c, r, (index - 1) / u, m), t.line(i, p, 0.018 * n * sine, a, r * sine * 1.37)),
      l.copy(h),
      i.copy(p))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n */
function ma(t, o, s, e, n, r = 1) {
  if (s < 0 || s >= 1.3) return
  let c = M(s, 0, 0.117, 0.35, 1.11),
    a = t.reduced ? 0.42 : 1,
    fraction = easeOutCubic(s / 0.72),
    i = t.floor(o, 0.024 + 0.28 * o.y + 0.71 * r * k(s, 0.5, 1.21)),
    d = r * (0.44 + fraction * 1.91),
    p = r * (0.35 + fraction * 1.14 + 0.83 * k(s, 0.31, 0.99)),
    h = -a * (s * 4 + 7.5 * fraction)
  if (c) for (let index = 0; index < 3; index++) D0(t, i, h + (index * TAU) / 3, d, p, c * a, index === 2 ? n : e, n)
  if (!t.reduced)
    for (let index2 = 0; index2 < 82; index2++) {
      let f = s - 0.28 * I(index2 * 7),
        m = M(f, 0.04, 0.22, 0.42, 0.99)
      if (!m) continue
      let _ = I(index2 + 166),
        g = (0.21 + 2.2 * _) * r * easeOutCubic(f / 0.7),
        angle = h + index2 * 2.4,
        w = (0.31 + _ * 1.26 + 1.12 * k(f, 0.41, 1.01)) * r,
        y = t.v(w * Math.cos(angle), g, w * Math.sin(angle)).add(i),
        angle2 = angle + 0.027 + 0.19 * I(index2 + 76) * m,
        S = t.v(w * Math.cos(angle2), g * 0.89, w * Math.sin(angle2)).add(i)
      t.light.line(S, y, 0.018 * r, index2 % 3 ? e : n, m * 2.14)
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r @param {number} c @param {Wm.RGB} a @param {Wm.RGB} l @param {boolean} i */
function H0(t, o, s, e, n, r, c, a, l, i) {
  let d = t.v().crossVectors(s, e).normalize(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = 15
  for (let index = 0; index <= m; index++) {
    let g = index / m,
      sine = Math.sin(g * Math.PI),
      w = r * (0.32 + 0.76 * g + 0.71 * n),
      y = r * sine * (0.12 - 0.047 * g)
    ;(u
      .copy(o)
      .addScaledVector(s, w)
      .addScaledVector(d, r * 0.17 * sine)
      .addScaledVector(e, -y),
      f.copy(u).addScaledVector(e, y * 2),
      index &&
        (t.veil.quad(p, u, f, h, a, c, T.silk, (index - 1) / m, g),
        i && t.line(h, f, 0.017 * r * sine, l, c * sine * 1.41)),
      p.copy(u),
      h.copy(f))
  }
  t.glint(h, 0.063 * r, l, c)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n */
function _a(t, o, s, e, n, r = 1) {
  if (s < 0 || s >= 1.3) return
  let c = t.reduced ? 17 : 43,
    a = t.reduced ? 0.21 : 1,
    l = t.offset(o, vector33, 0.34 * easeOutCubic(s / 0.41) * r),
    i = Math.max(-0.98, -o.y / (1.89 * r)),
    d = k(s, 0.16, 1.1)
  for (let index = 0; index < c; index++) {
    let h = s - I(index + 27) * 0.137,
      u = M(h, 0, 0.11, 0.24 + 0.18 * I(index + 63), 1.09)
    if (!u) continue
    let f = i + ((0.99 - i) * (index + 0.5)) / c,
      angle = index * 2.39996 + d * a,
      root = Math.sqrt(1 - f * f),
      g = t.v(Math.sin(angle) * root, f, Math.cos(angle) * root),
      b = t.v(Math.cos(angle), 0, -Math.sin(angle)),
      w = (0.67 + 0.61 * I(index + 202)) * r * easeOutCubic(h / 0.46)
    H0(t, l, g, b, d, w, u * 0.88, index % 4 ? e : n, n, index % 2 === 0)
  }
  t.burst(l, s, n, 71, 6.1 * r, {
    gravity: 2,
    life: 1.13,
    lift: 0.46,
    seed: 271,
  })
}
/** @type {Wm.RGB} */
var B0 = [0.93, 0.95, 1]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {number} r @param {number} angle */
function G0(t, o, s, e, n, r, angle) {
  let a = M(e, -0.09, 0.026, 0.092, 0.55)
  if (!a) return
  let fraction = easeOutCubic((e + 0.09) / 0.56),
    i = r * (0.75 + fraction),
    d = t.v().crossVectors(vector33, s).normalize(),
    p = t.v().copy(d).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle)),
    h,
    u
  for (let index = 0; index <= 60; index++) {
    let m = index / 60,
      angle2 = (m - 0.5) * 3.14,
      g = Math.cos(angle2) ** 1.36,
      b = (0.92 * fraction + Math.cos(angle2) - 1.33) * i,
      w = t.offset(o, p, i * Math.sin(angle2)).addScaledVector(s, b),
      y = t.offset(w, s, -0.44 * g * r)
    ;((y.y -= 0.1 * g),
      index &&
        (t.veil.ribbon(/** @type {Wm.Vector} */ (h), y, w, /** @type {Wm.Vector} */ (u), n, a, (index - 1) / 60, m),
        t.line(/** @type {Wm.Vector} */ (u), w, (0.005 + 0.015 * g) * r, n, a * g * 1.9)),
      (h = y),
      (u = w))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r @param {number} c */
function U0(t, o, s, e, n, r, c) {
  let a = M(e, -0.08, 0.02, 0.075, 0.46)
  if (!a) return
  let fraction = easeOutCubic((e + 0.08) / 0.48),
    i = t.offset(o, s, -c * 1.27),
    d = t.offset(o, s, c * (fraction * 1.49 + 0.13))
  ;(t.light.line(i, d, 0.14 * c, n, a * 1.15), t.light.line(i, d, 0.027 * c, r, a * 3.2))
  let p = t.v().crossVectors(vector33, s).normalize()
  for (let index = 0; index < 3; index++) {
    let u
    for (let index2 = 0; index2 <= 38; index2++) {
      let m = index2 / 38,
        angle = (index * TAU) / 3 + m * 7.2 - fraction * 4,
        g = c * Math.sin(Math.PI * m) * (0.18 + 0.23 * fraction),
        b = t
          .v()
          .lerpVectors(i, d, m)
          .addScaledVector(p, g * Math.cos(angle))
          .addScaledVector(vector33, g * Math.sin(angle))
      ;(index2 && t.line(/** @type {Wm.Vector} */ (u), b, 0.022 * c, index ? n : r, a * g * 5), (u = b))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r @param {number} c */
function ga(t, o, s, e, n, r, c) {
  let a = M(e, -0.035, 0.008, 0.09, 0.39)
  if (!a) return
  let l = c * (0.27 + 1.71 * easeOutCubic((e + 0.035) / 0.22)),
    i = t.offset(o, s, -l),
    d = t.offset(o, s, l)
  if ((t.light.line(i, d, 0.126 * c, n, 0.93 * a), t.light.line(i, d, 0.014 * c, r, 4.32 * a), !t.reduced))
    for (let index = 0; index < 12; index++) {
      let h = t.offset(o, s, (I(index) - 0.5) * l * 1.41)
      h.y += (I(index + 34) - 0.5) * (0.12 + e)
      let u = t.offset(h, s, l * 0.34 * I(index + 66))
      t.light.line(h, u, 0.007, n, a * 1.48)
    }
}
/** @type {(kit: Wm.Kit, before: Wm.Frame, after: Wm.Frame, index: number) => boolean | undefined} */
function Mr(t, o, s, e) {
  return t.offhand
    ? t.offhand.includes(e)
    : (t.dual || t.fists || t.shielded) &&
        o.shield.distanceToSquared(s.shield) > o.tip.distanceToSquared(s.tip)
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {string} e @param {Wm.Kit & Wm.Palette & {weight:number,reach:number}} n @param {Wm.RGB} r @param {Wm.RGB} c @param {number} a @param {number} l */
function ba(t, o, s, e, n, r, c, a, l) {
  let { tip, base, shield, forward } = o,
    u = t.t - s,
    f = t.at(u - 0.047),
    m = t.at(u + 0.047),
    { reach, dual, fists, weight, shielded } = n,
    V = Mr(n, f, m, l),
    S = t.v().copy(V ? shield : tip)
  ;((S.y = Math.max(0.076, S.y)), t.target && n.aimContact?.(S, t.target, l))
  let axis = t
    .v()
    .subVectors(V ? m.shield : m.tip, V ? f.shield : f.tip)
    .normalize()
  axis.lengthSq() || axis.copy(forward)
  let Z = M(s, -0.28 * weight, -0.099, 0.06, 0.32),
    Q = weight * 0.194,
    j = Math.max(0, u - 0.221 * weight)
  if (
    (fists ||
      (t.trail(j, u + 0.098, Q, reach, r, a * (V ? 0.42 : 0.87)),
      dual && t.trail(j, u + 0.098, Q, reach, c, a * (V ? 0.9 : 0.55), !0)),
    Z)
  ) {
    let P = V ? t.current.shield : t.current.tip
    if ((t.glint(P, fists ? 0.36 : 0.195, r, Z * a), fists || (shielded && V))) {
      let A = t.at(t.t - 0.09)
      t.light.line(V ? A.shield : A.tip, P, 0.151, r, Z)
    } else t.light.line(t.current.base, t.current.tip, 0.065, r, Z * 0.85)
    t.illuminate(P, r, Z * 1.24)
  }
  if (
    (t.flash(S, s, a * 0.86, c),
    t.burst(S, s, r, 61, 7.1 * a, {
      axis,
      spread: 1.23,
      seed: l * 81,
      life: 0.72,
    }),
    t.burst(S, s, c, 25, 5.65, {
      lift: 0.7,
      seed: l * 111,
      life: 0.49,
    }),
    S.y < 0.67 || weight > 1.23)
  ) {
    let P = t.floor(S)
    ;(t.wave(P, s, 1.97 * a, 0.61, r, a), t.mist(P, s, 1.26 * a, r, 8))
  }
  if ((n.impact?.(t, S, axis, o, s, n, a, l, e), e === 'lance')) {
    let P = t.v().subVectors(tip, base).normalize()
    ;((P.dot(forward) < 0.54 || fists) && P.copy(forward), U0(t, S, P, s, r, c, a))
  } else if (e === 'crescent') {
    let angle = Math.atan2(axis.y, Math.hypot(axis.x, axis.z))
    G0(t, S, forward, s, r, a, angle)
  } else if (
    !n.crossWidth &&
    (e === 'slash' || e === 'flare') &&
    (ga(t, S, axis, s, r, c, fists ? 0.42 * a : a), e === 'flare')
  ) {
    let P = t.v().crossVectors(axis, forward).normalize()
    ga(t, S, P, s - 0.06, c, B0, a * (fists ? 0.32 : 0.72))
  }
  return S
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n @param {number} r */
function wa(t, o, s, e, n, r) {
  let c = t.offset(o.root, vector33, 1.04),
    a = M(s, -0.49, -0.12, 0.18, 0.94),
    forward = o.forward,
    i = t.v().crossVectors(vector33, forward).normalize(),
    d = r * (1.06 + 0.34 * k(s, -0.32, 0.22)),
    p = t.offset(c, forward, 0.76)
  return (
    a &&
      (t.veil.plane(p, i, vector33, d, d, e, a, T.seal, t.t * 0.54),
      t.veil.plane(p, i, vector33, d, d, n, a * 0.49, T.surge, s),
      t.arc(p, forward, d * 0.8, t.t * 2, 4.47, 0.04, e, a * 1.23),
      t.flash(p, s, 0.83, n),
      t.burst(p, s, e, 73, 4.8, {
        axis: forward,
        seed: 59,
      }),
      t.illuminate(p, e, a * 1.2)),
    p
  )
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n @param {number} r */
function va(t, o, s, e, n, r) {
  let c = M(s, -0.48, -0.021, 0.16, 0.95),
    a = t.offset(o.root, vector33, 1.06),
    l = t.offset(a, o.forward, 0.27)
  if (!c) return l
  let i = t.floor(o.root),
    d = 1.58 * r * (0.35 + 0.65 * k(s, -0.56, 0.17))
  return (
    t.veil.disc(i, d, e, c * 0.42, T.seal, s * 0.67),
    t.light.disc(i, d * 1.15, n, c * 0.28, vt.flare),
    t.illuminate(a, e, c * 1.33),
    t.flash(l, s, 0.63, n),
    t.wave(i, s, d * 1.84, 0.7, e, 0.51),
    t.burst(i, s, n, 64, 4.7, {
      axis: vector33,
      spread: 0.74,
      gravity: 0.85,
      life: 1.15,
    }),
    l
  )
}
var Gs = Object.freeze({
  volley: 0.17,
  barrage: 0.096,
  storm: 0.297,
  flare: 0.243,
  lance: 0.115,
  nova: 0.32,
})
/** @param {Wm.Frame} t @param {Wm.Frame | false} o @param {string} s @param {number} e @param {Wm.Vector} n */
function ya(t, o, s, e, n) {
  let r = s === 'offhand' || (s === 'caster' && e % 2 === 1),
    c = r ? t.shield : t.tip
  return (
    r || s === 'bow' ? n.copy(t.normal) : n.subVectors(t.tip, t.base).normalize(),
    s === 'throw' && n.subVectors(t.base, /** @type {Wm.Frame} */ (o).base).normalize().lerp(t.forward, 0.58).normalize(),
    s === 'staff' && n.lerp(t.forward, 0.57).normalize(),
    n.lengthSq() < 0.001 && n.copy(t.forward),
    c
  )
}
/** @type {(frame: Wm.Frame, prior: Wm.Frame | false, source: string, index: number, skill: Wm.AimedMotion, axis?: Wm.Vector, side?: Wm.Vector) => Wm.Vector} */
function kr(t, o, s, e, n, r = t.forward.clone(), c) {
  if (n.aim) return n.aim(r, e)
  let beat = /** @type {readonly string[]} */ (n.beats)[e],
    l = ya(t, o, s, e, r)
  beat === 'barrage'
    ? ((c ??= t.forward.clone()),
      c.crossVectors(r, Math.abs(r.y) > 0.98 ? vector322 : vector33).normalize(),
      c.cross(r),
      r.multiplyScalar(2.36).addScaledVector(c, (I(71 * e) - 0.5) * 0.23))
    : r.multiplyScalar(2.36)
  let i = Ma(l, t.root, r)
  return (beat === 'storm' && (i.y = 0.035), i)
}
/** @type {(fx: Wm.Fx, pose: Wm.Frame, source: string, index: number, skill: Wm.AimedMotion) => Wm.Vector} */
function Oe(t, o, s, e, n) {
  let r = s === 'throw' && t.at(n.hits[e] - 0.045),
    c = kr(o, r, s, e, n, t.v(), t.v())
  return (t.target && c.set(t.target.x, t.target.y + c.y, t.target.z), c)
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {string} e @param {Wm.RGB} tint @param {Wm.RGB} accent @param {number} scale @param {number} a */
function O0(t, o, s, e, tint, accent, scale, a) {
  let axis = t.v(),
    i = e === 'throw' && t.at(t.t - s - 0.045),
    origin = ya(o, i, e, a, axis),
    side = t
      .v()
      .crossVectors(axis, Math.abs(axis.y) > 0.98 ? vector322 : vector33)
      .normalize(),
    vertical = t.v().crossVectors(side, axis),
    u = M(s, -0.18, -0.018, 0.008, 0.16) * (t.reduced ? 0.42 : 1)
  if (u) {
    let f = s < 0 ? t.current : o,
      m = origin === o.shield ? f.shield : f.tip,
      _ = scale * (0.12 + 0.2 * u)
    if (e === 'bow') {
      let g = t.offset(m, f.normal, 0.24 * scale)
      ;(t.light.line(f.base, g, 0.065 * scale, tint, u * 0.89), t.light.line(f.base, g, 0.012 * scale, accent, u * 2.4))
    }
    ;(t.glint(m, _, accent, u * 1.3), t.light.flare(m, _, _, tint, 0.48 * u), t.illuminate(m, tint, u * scale))
  }
  if (s > 0 && s < 0.29 && !t.reduced) {
    let f = (0.08 + 0.36 * easeOutCubic(s / 0.29)) * scale
    ;(t.veil.plane(t.offset(origin, axis, s * 0.9), side, vertical, f, f, tint, k(s, 0.29, 0.006), T.surge, s),
      t.burst(origin, s, accent, 12, 4, {
        axis,
        spread: 0.58,
        life: 0.29,
        seed: a * 41,
      }))
  }
  return {
    origin,
    axis,
    side,
    vertical,
    tint,
    accent,
    scale,
    index: a,
  }
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e @param {number} n */
function Vr(t, o, s, e, n) {
  let { origin, axis, side, vertical } = o,
    i = t.v().copy(axis).multiplyScalar(2.36).addScaledVector(side, e).addScaledVector(vertical, n)
  return Ma(origin, s, i)
}
/** @param {Wm.Vector} position @param {Wm.Vector} position2 @param {Wm.Vector} position3 */
function Ma(position, position2, position3) {
  let e = position.x - position2.x,
    n = position.z - position2.z,
    r = position3.x ** 2 + position3.z ** 2,
    c = e * position3.x + n * position3.z,
    a = e * e + n * n - 2.48 ** 2,
    l = r < 0.001 ? 1 : clampRef((Math.sqrt(Math.max(0, c * c - r * a)) - c) / r),
    i = position3.multiplyScalar(l).add(position)
  return ((i.y = clampRef(i.y, 0.07, position2.y + 2.28)), i)
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r @param {number} c @param {number} a @param {number} l @param {number} i @param {Wm.RGB} d */
function gn(t, o, s, e, n, r, c, a, l, i, d) {
  if (e <= 0 || e >= n + r || t.reduced) return
  let { origin, side, vertical } = o,
    f = clampRef(e / n),
    m = clampRef((e - r) / n),
    _ = M(e, 0, 0.035, n, n + r)
  if (_ < 0.001) return
  let g = Math.ceil(18 + 28 * Math.abs(a)),
    b = t.v().subVectors(s, origin).cross(t.v().subVectors(t.light.eye, origin)).normalize(),
    w = t.v(),
    y = t.v(),
    V = t.v(),
    S = t.v(),
    L = t.v()
  for (let index = 0; index <= g; index++) {
    let Q = index / g,
      j = m + Q * (f - m),
      angle = i + a * TAU * j,
      A = l * Math.sin(Math.PI * j)
    w.lerpVectors(origin, s, j)
      .addScaledVector(side, Math.cos(angle) * A)
      .addScaledVector(vertical, Math.sin(angle) * A)
    let F = c * Math.sin(Math.PI * Q) ** 0.72 * (0.54 + 0.52 * Q)
    ;(S.copy(w).addScaledVector(b, -F),
      L.copy(w).addScaledVector(b, F),
      index && t.veil.quad(y, S, L, V, d, _, T.silk, (index - 1) / g, Q))
    let H = y,
      G = V
    ;((y = S), (V = L), (S = H), (L = G))
  }
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r @param {number} c */
function _n(t, o, s, e, n, r, c, a = !1) {
  if (e <= 0 || e >= n + r) return
  let { origin, tint, accent, side, vertical } = o,
    u = clampRef(e / n),
    f = t.v().lerpVectors(origin, s, u),
    m = t.v().lerpVectors(origin, s, clampRef((e - r) / n)),
    _ = M(e, 0, 0.022, n, n + r) * (t.reduced ? 0.44 : 1)
  if (
    (t.light.line(m, f, c * 2.2, tint, 0.49 * _),
    t.light.line(m, f, c * 0.62, tint, _ * 1.4),
    t.light.line(m, f, c * 0.135, accent, _ * 2.7),
    t.glint(f, c * 1.74, accent, _),
    !a || t.reduced)
  )
    return
  let g = t.v().subVectors(f, m)
  g.setLength(Math.min(g.length(), 0.38, c * 4.5))
  let b = t.offset(f, g, -1),
    w = t.offset(f, g, -0.64)
  for (let y of [side, vertical]) {
    let V = t.offset(w, y, c),
      S = t.offset(w, y, -c)
    ;(t.light.quad(b, V, f, S, tint, _ * 1.3, vt.flare),
      t.light.line(V, f, c * 0.14, accent, _ * 2),
      t.light.line(S, f, c * 0.14, accent, _ * 2))
  }
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function bn(t, o, s, e, n, r) {
  if (e < 0 || e > 0.89) return
  let { tint, accent, origin, scale, index } = o,
    p = n * scale,
    axis = t.v().subVectors(origin, s).normalize(),
    u = t
      .v()
      .crossVectors(axis, Math.abs(axis.y) > 0.98 ? vector322 : vector33)
      .normalize(),
    f = t.v().crossVectors(axis, u),
    m = k(e, 0.47, 0),
    _ = (0.11 + 0.96 * easeOutCubic(e / 0.46)) * p,
    g = t.floor(s)
  ;(t.light.disc(g, p * 1.13, tint, 0.32 * m, vt.flare),
    n > 0.55 ? t.flash(s, e, p, accent) : t.glint(s, p * 0.67, accent, m),
    t.reduced ||
      (t.veil.plane(s, u, f, _, _, tint, m * 1.46, T.surge, e * 2), t.wave(g, e, 1.35 * p, 0.51, tint, 0.72 * n)),
    t.burst(s, e, tint, Math.ceil(41 * n), 6 * p, {
      axis,
      lift: 0.38,
      spread: 1.35,
      life: 0.76,
      size: p,
      seed: index * 97 + r,
    }),
    n > 0.55 &&
      (t.burst(s, e, accent, 21, 5 * p, {
        lift: 0.63,
        gravity: 4.6,
        life: 0.84,
        size: p,
        seed: 70 + r,
      }),
      t.mist(s, e * 1.58, p * 0.88, tint, 7)))
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e @param {boolean} n */
function W0(t, o, s, e, n) {
  let { scale, tint, accent, index } = o,
    i = t.reduced ? 1 : n ? 5 : 3
  for (let index2 = 0; index2 < i; index2++) {
    let p = Math.ceil(index2 / 2) * (index2 % 2 ? -1 : 1),
      h = 71 * index + index2 * 12,
      u = n ? 0.012 * Math.abs(p) : index2 * 0.054,
      f = n ? Gs.volley + 0.021 * Math.abs(p) : Gs.barrage,
      m = Vr(t, o, s, p * (n ? 0.74 : 0.103), n ? p * 0.46 : (I(h) - 0.5) * 0.23),
      _ = e - u,
      g = (n ? (index2 ? 0.033 : 0.052) : 0.048) * scale
    ;(_n(t, o, m, _, f, n ? 0.115 : 0.096, g, n),
      gn(t, o, m, _, f, 0.19, g, 0, n ? 0.13 : 0.026, index2 * 1.3, index2 % 2 ? accent : tint),
      bn(t, o, m, _ - f, index2 ? 0.39 : n ? 0.81 : 0.61, h))
  }
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e */
function E0(t, o, s, e) {
  let { origin, side, axis, tint, accent, scale } = o,
    d = t.offset(origin, axis, 1.36).addScaledVector(vector33, 2.45)
  _n(t, o, d, e, 0.145, 0.21, 0.071 * scale)
  for (let index = 0; index < (t.reduced ? 1 : 3); index++) {
    let h = index === 0 ? 0 : index === 1 ? -1 : 1,
      u = t.floor(Vr(t, o, s, h * 0.91, 0), 0.035),
      f = e - 0.145 - index * 0.063,
      m = Gs.storm - 0.145,
      _ = M(f, -0.115, 0.06, m, m + 0.25)
    if (_ && !t.reduced) {
      let w = (0.89 - 0.46 * k(f, -0.115, m)) * scale
      t.veil.disc(u, w, accent, 0.92 * _, T.seal, f * 2.3)
    }
    let origin2 = t
        .offset(u, vector33, 3.4)
        .addScaledVector(side, h * 0.93)
        .addScaledVector(axis, -0.55),
      b = {
        ...o,
        origin: origin2,
      }
    ;(_n(t, b, u, f, m, 0.21, (index ? 0.081 : 0.146) * scale, !0),
      gn(t, b, u, f, m, 0.34, 0.13 * scale, 0.7, 0.17, index * 2.4, tint),
      bn(t, b, u, f - m, index ? 0.49 : 1.04, index * 83))
  }
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e @param {boolean} n */
function Y0(t, o, s, e, n) {
  let { origin, side, vertical, tint, accent, scale } = o,
    p = n ? Gs.flare : Gs.lance,
    h = (n ? 0.087 : 0.152) * scale,
    u = n ? 0.27 : 0.38
  _n(t, o, s, e, p, u, h, !0)
  let f = e * (n ? 11 : -4)
  for (let index = 0; index < 3; index++) {
    let w = (index * TAU) / 3 + f
    if (
      (gn(
        t,
        o,
        s,
        e,
        p,
        u,
        h * (n ? 1.46 : 0.77),
        n ? 1.29 : 0.44,
        scale * (n ? 0.32 : 0.14),
        w,
        index === 1 ? accent : tint,
      ),
      n || t.reduced)
    )
      continue
    let y = 0.18 + index * 0.28,
      V = e - p * y,
      S = M(V, 0, 0.033, 0.074, 0.29),
      L = (0.08 + 0.41 * easeOutCubic(V / 0.27)) * scale,
      Z = t.v().lerpVectors(origin, s, y)
    t.veil.plane(Z, side, vertical, L, L, accent, S * 0.91, T.surge, V)
  }
  let m = e - p
  if ((bn(t, o, s, m, n ? 0.89 : 1.07, 17), m <= 0 || m >= 0.39 || t.reduced)) return
  let _ = t.v().subVectors(s, origin).normalize()
  if (!n) {
    let b = t.offset(s, _, 0.97 * easeOutCubic(m / 0.12))
    t.light.line(s, b, h * 0.53, tint, 1.62 * k(m, 0.39, 0.045))
    return
  }
  let g = (0.12 + 0.63 * easeOutCubic(m / 0.39)) * scale
  for (let index2 = 0; index2 < 3; index2++)
    t.arc(s, _, g, f + (index2 * TAU) / 3, 1.57, 0.033, index2 ? tint : accent, 1.62 * k(m, 0.39, 0.033), 22)
}
/** @param {Wm.Fx} t @param {Wm.Shot} o @param {Wm.Vector} s @param {number} e */
function K0(t, o, s, e) {
  let { origin, side, vertical, axis, tint, accent, scale } = o,
    nova = Gs.nova,
    h = e - nova,
    u = t.v().lerpVectors(origin, s, clampRef(e / nova)),
    f = M(e, 0, 0.09, nova - 0.043, nova + 0.145) * (t.reduced ? 0.45 : 1),
    m = scale * (0.13 + 0.18 * f)
  f &&
    (t.light.flare(u, m * 1.78, m * 1.78, tint, f * 0.78),
    t.light.flare(u, m * 0.86, m * 0.86, accent, f * 1.88),
    t.glint(u, m, accent, f),
    t.illuminate(u, tint, f * 1.28))
  for (let index = 0; index < 3 && !t.reduced; index++) {
    let angle = (TAU * index) / 3 + 6 * e
    if ((gn(t, o, s, e, nova, 0.38, 0.1 * scale, 0.76, m, angle, index ? tint : accent), !f)) continue
    let y = t
      .offset(axis, side, 1.74 * Math.sin(angle))
      .addScaledVector(vertical, 1.74 * Math.cos(angle))
      .normalize()
    t.arc(u, y, m * 1.16, angle * 2, TAU * 0.91, 0.021 * scale, index ? tint : accent, 1.85 * f, 38)
  }
  if ((bn(t, o, s, h, 1.19, 123), h < 0 || h > 0.76 || t.reduced)) return
  let _ = (1.17 + 0.53 * easeOutCubic(h / 0.76)) * scale,
    g = M(h, 0, 0.064, 0.13, 0.76)
  ;(t.veil.flare(s, _, _, tint, 0.52 * g, T.impact, h), t.wave(t.floor(s), h - 0.085, _ * 1.29, 0.63, accent, 0.84))
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {string} e @param {string} n @param {Wm.RGB} r @param {Wm.RGB} c @param {number} a @param {number} l */
function ka(t, o, s, e, n, r, c, a, l) {
  if (s < -0.22 || s >= 1.2) return
  let i = O0(t, o, s, n, r, c, a, l)
  if (s <= 0) return
  if (e === 'volley' || e === 'barrage') return W0(t, i, o.root, s, e === 'volley')
  if (e === 'storm') return E0(t, i, o.root, s)
  let d = Vr(t, i, o.root, 0, 0)
  if (e === 'nova') return K0(t, i, d, s)
  Y0(t, i, d, s, e === 'flare')
}
var J0 = {
  cyclone: ma,
  nova: _a,
  rift: ua,
  storm: fa,
}
/** @type {(fx: Wm.Fx, kit: Wm.Kit & Wm.Palette, skill: Wm.AimedMotion, index: number, charge: number, shot: string | undefined, beat: string) => void} */
function Va(t, o, s, e, n, r, c) {
  let { hits, style, charge } = s,
    hit = hits[e],
    p = t.t - hit,
    h = t.t - s.contacts[e]
  if (p < -0.52 || h > 1.33) return
  let u = t.at(hit),
    f = e === hits.length - 1,
    m = (f ? 1.03 : 0.69) * (charge ? 0.73 + n * 0.49 : 1),
    tint = o.tint,
    accent = o.accent,
    b
  if (style === 'rally') b = va(t, u, p, tint, accent, m)
  else if (style === 'ward') b = wa(t, u, p, tint, accent, m)
  else if (r) {
    let w = o.source ?? 'offhand'
    if ((s.projectile || ka(t, u, p, r, w, tint, accent, m, e), !s.projectile && !s.impact)) return
    ;((b = Oe(t, u, w, e, s)), s.projectile?.(t, b, u, h, e, m, s))
  } else ((b = ba(t, u, p, c, /** @type {Wm.Kit & Wm.Palette & {weight:number, reach:number}} */ (o), tint, accent, m, e)), f && s.finisher !== !1 && J0[/** @type {keyof typeof J0} */ (style)]?.(t, b, p, tint, accent, m))
  h >= -0.52 && s.impact?.(t, b, u, h, e, m, s)
}

export { Mr, Gs, kr, Va, Oe }
