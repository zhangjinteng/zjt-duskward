import { v as aa, x as ia } from './attack-preview.js'
import {
  M as la,
  N as da,
  R as pa,
  a as vt,
  c as T,
  d as k,
  e as M,
  f as v,
  g as zt,
  h as I,
} from '../effects/brush-strokes.js'
import { Ic as Q1 } from '../vendor/three-webgl.js'
import { clamp, smoothStep01 } from '../combat/unit.js'
import { cueCounts, cueFiles } from './labels.js'
import {
  isHero,
  isPrimaryEcho,
  createActor,
  setClip,
  clamp as clampRef,
  lerp,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.js'
import { defineGetters } from '../core/exports.js'
function Ue(t, o, s, e, n, r, c, a, l, i, d = 0) {
  let p = o.distanceTo(s),
    h = t.v().copy(o),
    u = t.v()
  for (let f = 1; f <= i; f++) {
    let m = r * 31 + f * 5,
      _ = f === i ? 1 : (f - 0.36 + 0.72 * I(m)) / i,
      g = Math.sin(_ * Math.PI),
      b = 0.59 * Math.sin(_ * 9 + r) + 0.27 * Math.cos(_ * 21 - r),
      w = 0.41 * Math.sin(m + d) + 0.8 * (I(m + 1) - 0.5)
    u.lerpVectors(o, s, _).addScaledVector(e, p * 0.088 * g * (b + w))
    let y = n * (0.91 + 0.15 * b) * (1 - 0.65 * _)
    ;(t.line(h, u, y * 4.2, a, c * 0.26),
      t.line(h, u, y, a, c * 2.3),
      t.line(h, u, y * 0.41, l, c * 2.18),
      h.copy(u))
  }
}
function R0(t, o, s, e, n, r, c, a) {
  let l = M(e, 0.01, 0.138, 0.39, 0.925)
  if (!l) return
  let i = easeOutCubic(e / 0.24) * k(e, 0.923, 0.52),
    d = i * a * (0.58 + 0.88 * I(n + 8)),
    p = (0.18 + 0.1 * I(n + 49)) * a * Math.sqrt(i),
    h = t.offset(o, s, d * 0.62).addScaledVector(v, d),
    u,
    f
  for (let m = 0; m <= 5; m++) {
    let _ = n + (m * TAU) / 5,
      g = t.v(Math.cos(_), 0, Math.sin(_)),
      b = t.offset(o, g, p),
      w = 0.49 + I(n + (m % 5)) * 0.33,
      y = t
        .v()
        .lerpVectors(o, h, w)
        .addScaledVector(g, p * 0.77)
    if (m) {
      let V = l * (0.22 + 0.54 * I(n + m * 7))
      ;(t.veil.quad(u, f, y, b, r, V, T.silk, 0, 1),
        t.veil.quad(f, h, h, y, c, V, T.silk, 0, 1),
        t.light.line(b, y, 0.012 * a, r, 1.4 * l),
        t.light.line(y, h, 0.018 * a, c, 1.6 * l))
    }
    ;((u = b), (f = y))
  }
  ;(t.light.line(o, h, p, r, 0.57 * l), t.glint(h, 0.125 * a, c, l))
}
function ua(t, o, s, e, n, r = 1) {
  if (s < 0 || s >= 1.3) return
  let c = t.floor(o, 0.032),
    a = M(s, 0, 0.066, 0.29, 1.19),
    l = easeOutCubic(s / 0.48)
  t.mist(c, s, 2 * r, e, 9)
  for (let i = 0; i < 8; i += t.reduced ? 2 : 1) {
    let d = (TAU * (i + 0.45 * I(i + 43))) / 8,
      p = t.v(Math.sin(d), 0, Math.cos(d)),
      h = t.v(-p.z, 0, p.x),
      u = (1.56 + 1.38 * I(i + 13)) * r,
      f = t.offset(c, p, u * l)
    Ue(t, c, f, h, 0.044 * r, i, a, e, n, 13)
    let m = 0.058 + 0.19 * I(i + 2),
      _ = t.offset(c, p, u * easeOutCubic(m / 0.48)),
      g = s - m
    if (g <= 0 || (R0(t, _, p, g, i * 17, e, n, r), t.reduced)) continue
    let b = t.offset(_, p, 0.45 * r).addScaledVector(h, 0.65 * r)
    ;(Ue(t, _, b, h, 0.021 * r, i + 76, a * k(g, 0, 0.1), e, n, 6),
      t.burst(_, g, n, 13, 4.1 * r, {
        life: 0.71,
        lift: 0.94,
        seed: i * 43,
      }))
  }
}
function F0(t, o, s, e, n, r, c) {
  let a = M(s, 0, 0.027, 0.097, 0.54)
  if (!a) return
  let l = t.reduced ? 0.48 : 0.81 + 0.18 * Math.sin(s * 38 + c),
    i = t.reduced ? 0 : s * 13,
    d = c * 2.4,
    p = t.v(Math.cos(d), 0, Math.sin(d)),
    h = t.v(-p.z, 0, p.x),
    u = t.offset(o, v, 5.65 * r).addScaledVector(p, 1.46 * r),
    f = t.offset(o, v, 1.32 * r).addScaledVector(p, -0.41 * r),
    m = t.offset(o, v, 3.41 * r).addScaledVector(h, 0.55 * r),
    _ = a * l
  if (
    (Ue(t, o, f, h, 0.058 * r, c + 16, _, e, n, 9, i),
    Ue(t, f, m, p, 0.047 * r, c + 52, _, e, n, 10, i),
    Ue(t, m, u, h, 0.042 * r, c + 93, _, e, n, 12, i),
    !t.reduced)
  )
    for (let g = 0; g < 3; g++) {
      let b = g === 0 ? f : m,
        w = g === 2 ? h : p,
        y = g === 1 ? -1.7 : 1.41,
        V = t.offset(b, w, y * r).addScaledVector(v, -0.95 * r)
      Ue(t, b, V, p, 0.021 * r, c + 119 + g * 6, _ * 0.58, e, n, 10, -i)
    }
}
function fa(t, o, s, e, n, r = 1) {
  if (!(s < 0 || s >= 1.3))
    for (let c = 0; c < (t.reduced ? 1 : 3); c++) {
      let a = s - c * 0.137
      if (a < 0) continue
      let l = c ? 0.76 * r : r,
        i = c ? t.v((c === 1 ? -1.34 : 1.21) * r, 0.029, (c === 1 ? -0.68 : 0.49) * r).add(t.floor(o)) : o
      ;(F0(t, i, a, e, n, l, c),
        t.glint(i, 0.43 * l, n, k(a, 0.44, 0.034)),
        t.wave(t.floor(i), a, 1.54 * l, 0.61, e, 0.72),
        t.burst(i, a, n, 29, 6.3 * l, {
          life: 0.71,
          lift: 0.95,
          seed: 125 * c,
        }))
    }
}
function D0(t, o, s, e, n, r, c, a) {
  let l = t.v(),
    i = t.v(),
    d = t.v(),
    p = t.v(),
    h = t.v(),
    u = 58
  for (let f = 0; f <= u; f++) {
    let m = f / u,
      _ = s + m * 6.35,
      g = n * (0.22 + 0.84 * m * m),
      b = Math.sin(Math.PI * m)
    ;(d.set(Math.cos(_), 0, Math.sin(_)),
      p
        .copy(o)
        .addScaledVector(d, g)
        .addScaledVector(v, e * m),
      h
        .copy(p)
        .addScaledVector(d, -n * 0.14 * b)
        .addScaledVector(v, -0.21 * e * b),
      f && (t.veil.ribbon(l, h, p, i, c, r, (f - 1) / u, m), t.line(i, p, 0.018 * n * b, a, r * b * 1.37)),
      l.copy(h),
      i.copy(p))
  }
}
function ma(t, o, s, e, n, r = 1) {
  if (s < 0 || s >= 1.3) return
  let c = M(s, 0, 0.117, 0.35, 1.11),
    a = t.reduced ? 0.42 : 1,
    l = easeOutCubic(s / 0.72),
    i = t.floor(o, 0.024 + 0.28 * o.y + 0.71 * r * k(s, 0.5, 1.21)),
    d = r * (0.44 + l * 1.91),
    p = r * (0.35 + l * 1.14 + 0.83 * k(s, 0.31, 0.99)),
    h = -a * (s * 4 + 7.5 * l)
  if (c) for (let u = 0; u < 3; u++) D0(t, i, h + (u * TAU) / 3, d, p, c * a, u === 2 ? n : e, n)
  if (!t.reduced)
    for (let u = 0; u < 82; u++) {
      let f = s - 0.28 * I(u * 7),
        m = M(f, 0.04, 0.22, 0.42, 0.99)
      if (!m) continue
      let _ = I(u + 166),
        g = (0.21 + 2.2 * _) * r * easeOutCubic(f / 0.7),
        b = h + u * 2.4,
        w = (0.31 + _ * 1.26 + 1.12 * k(f, 0.41, 1.01)) * r,
        y = t.v(w * Math.cos(b), g, w * Math.sin(b)).add(i),
        V = b + 0.027 + 0.19 * I(u + 76) * m,
        S = t.v(w * Math.cos(V), g * 0.89, w * Math.sin(V)).add(i)
      t.light.line(S, y, 0.018 * r, u % 3 ? e : n, m * 2.14)
    }
}
function H0(t, o, s, e, n, r, c, a, l, i) {
  let d = t.v().crossVectors(s, e).normalize(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = 15
  for (let _ = 0; _ <= m; _++) {
    let g = _ / m,
      b = Math.sin(g * Math.PI),
      w = r * (0.32 + 0.76 * g + 0.71 * n),
      y = r * b * (0.12 - 0.047 * g)
    ;(u
      .copy(o)
      .addScaledVector(s, w)
      .addScaledVector(d, r * 0.17 * b)
      .addScaledVector(e, -y),
      f.copy(u).addScaledVector(e, y * 2),
      _ &&
        (t.veil.quad(p, u, f, h, a, c, T.silk, (_ - 1) / m, g),
        i && t.line(h, f, 0.017 * r * b, l, c * b * 1.41)),
      p.copy(u),
      h.copy(f))
  }
  t.glint(h, 0.063 * r, l, c)
}
function _a(t, o, s, e, n, r = 1) {
  if (s < 0 || s >= 1.3) return
  let c = t.reduced ? 17 : 43,
    a = t.reduced ? 0.21 : 1,
    l = t.offset(o, v, 0.34 * easeOutCubic(s / 0.41) * r),
    i = Math.max(-0.98, -o.y / (1.89 * r)),
    d = k(s, 0.16, 1.1)
  for (let p = 0; p < c; p++) {
    let h = s - I(p + 27) * 0.137,
      u = M(h, 0, 0.11, 0.24 + 0.18 * I(p + 63), 1.09)
    if (!u) continue
    let f = i + ((0.99 - i) * (p + 0.5)) / c,
      m = p * 2.39996 + d * a,
      _ = Math.sqrt(1 - f * f),
      g = t.v(Math.sin(m) * _, f, Math.cos(m) * _),
      b = t.v(Math.cos(m), 0, -Math.sin(m)),
      w = (0.67 + 0.61 * I(p + 202)) * r * easeOutCubic(h / 0.46)
    H0(t, l, g, b, d, w, u * 0.88, p % 4 ? e : n, n, p % 2 === 0)
  }
  t.burst(l, s, n, 71, 6.1 * r, {
    gravity: 2,
    life: 1.13,
    lift: 0.46,
    seed: 271,
  })
}
var B0 = [0.93, 0.95, 1]
function G0(t, o, s, e, n, r, c) {
  let a = M(e, -0.09, 0.026, 0.092, 0.55)
  if (!a) return
  let l = easeOutCubic((e + 0.09) / 0.56),
    i = r * (0.75 + l),
    d = t.v().crossVectors(v, s).normalize(),
    p = t.v().copy(d).multiplyScalar(Math.cos(c)).addScaledVector(v, Math.sin(c)),
    h,
    u
  for (let f = 0; f <= 60; f++) {
    let m = f / 60,
      _ = (m - 0.5) * 3.14,
      g = Math.cos(_) ** 1.36,
      b = (0.92 * l + Math.cos(_) - 1.33) * i,
      w = t.offset(o, p, i * Math.sin(_)).addScaledVector(s, b),
      y = t.offset(w, s, -0.44 * g * r)
    ;((y.y -= 0.1 * g),
      f &&
        (t.veil.ribbon(h, y, w, u, n, a, (f - 1) / 60, m),
        t.line(u, w, (0.005 + 0.015 * g) * r, n, a * g * 1.9)),
      (h = y),
      (u = w))
  }
}
function U0(t, o, s, e, n, r, c) {
  let a = M(e, -0.08, 0.02, 0.075, 0.46)
  if (!a) return
  let l = easeOutCubic((e + 0.08) / 0.48),
    i = t.offset(o, s, -c * 1.27),
    d = t.offset(o, s, c * (l * 1.49 + 0.13))
  ;(t.light.line(i, d, 0.14 * c, n, a * 1.15), t.light.line(i, d, 0.027 * c, r, a * 3.2))
  let p = t.v().crossVectors(v, s).normalize()
  for (let h = 0; h < 3; h++) {
    let u
    for (let f = 0; f <= 38; f++) {
      let m = f / 38,
        _ = (h * TAU) / 3 + m * 7.2 - l * 4,
        g = c * Math.sin(Math.PI * m) * (0.18 + 0.23 * l),
        b = t
          .v()
          .lerpVectors(i, d, m)
          .addScaledVector(p, g * Math.cos(_))
          .addScaledVector(v, g * Math.sin(_))
      ;(f && t.line(u, b, 0.022 * c, h ? n : r, a * g * 5), (u = b))
    }
  }
}
function ga(t, o, s, e, n, r, c) {
  let a = M(e, -0.035, 0.008, 0.09, 0.39)
  if (!a) return
  let l = c * (0.27 + 1.71 * easeOutCubic((e + 0.035) / 0.22)),
    i = t.offset(o, s, -l),
    d = t.offset(o, s, l)
  if ((t.light.line(i, d, 0.126 * c, n, 0.93 * a), t.light.line(i, d, 0.014 * c, r, 4.32 * a), !t.reduced))
    for (let p = 0; p < 12; p++) {
      let h = t.offset(o, s, (I(p) - 0.5) * l * 1.41)
      h.y += (I(p + 34) - 0.5) * (0.12 + e)
      let u = t.offset(h, s, l * 0.34 * I(p + 66))
      t.light.line(h, u, 0.007, n, a * 1.48)
    }
}
function Mr(t, o, s, e) {
  return t.offhand
    ? t.offhand.includes(e)
    : (t.dual || t.fists || t.shielded) &&
        o.shield.distanceToSquared(s.shield) > o.tip.distanceToSquared(s.tip)
}
function ba(t, o, s, e, n, r, c, a, l) {
  let { tip: i, base: d, shield: p, forward: h } = o,
    u = t.t - s,
    f = t.at(u - 0.047),
    m = t.at(u + 0.047),
    { reach: _, dual: g, fists: b, weight: w, shielded: y } = n,
    V = Mr(n, f, m, l),
    S = t.v().copy(V ? p : i)
  ;((S.y = Math.max(0.076, S.y)), t.target && n.aimContact?.(S, t.target, l))
  let L = t
    .v()
    .subVectors(V ? m.shield : m.tip, V ? f.shield : f.tip)
    .normalize()
  L.lengthSq() || L.copy(h)
  let Z = M(s, -0.28 * w, -0.099, 0.06, 0.32),
    Q = w * 0.194,
    j = Math.max(0, u - 0.221 * w)
  if (
    (b ||
      (t.trail(j, u + 0.098, Q, _, r, a * (V ? 0.42 : 0.87)),
      g && t.trail(j, u + 0.098, Q, _, c, a * (V ? 0.9 : 0.55), !0)),
    Z)
  ) {
    let P = V ? t.current.shield : t.current.tip
    if ((t.glint(P, b ? 0.36 : 0.195, r, Z * a), b || (y && V))) {
      let A = t.at(t.t - 0.09)
      t.light.line(V ? A.shield : A.tip, P, 0.151, r, Z)
    } else t.light.line(t.current.base, t.current.tip, 0.065, r, Z * 0.85)
    t.illuminate(P, r, Z * 1.24)
  }
  if (
    (t.flash(S, s, a * 0.86, c),
    t.burst(S, s, r, 61, 7.1 * a, {
      axis: L,
      spread: 1.23,
      seed: l * 81,
      life: 0.72,
    }),
    t.burst(S, s, c, 25, 5.65, {
      lift: 0.7,
      seed: l * 111,
      life: 0.49,
    }),
    S.y < 0.67 || w > 1.23)
  ) {
    let P = t.floor(S)
    ;(t.wave(P, s, 1.97 * a, 0.61, r, a), t.mist(P, s, 1.26 * a, r, 8))
  }
  if ((n.impact?.(t, S, L, o, s, n, a, l, e), e === 'lance')) {
    let P = t.v().subVectors(i, d).normalize()
    ;((P.dot(h) < 0.54 || b) && P.copy(h), U0(t, S, P, s, r, c, a))
  } else if (e === 'crescent') {
    let P = Math.atan2(L.y, Math.hypot(L.x, L.z))
    G0(t, S, h, s, r, a, P)
  } else if (
    !n.crossWidth &&
    (e === 'slash' || e === 'flare') &&
    (ga(t, S, L, s, r, c, b ? 0.42 * a : a), e === 'flare')
  ) {
    let P = t.v().crossVectors(L, h).normalize()
    ga(t, S, P, s - 0.06, c, B0, a * (b ? 0.32 : 0.72))
  }
  return S
}
function wa(t, o, s, e, n, r) {
  let c = t.offset(o.root, v, 1.04),
    a = M(s, -0.49, -0.12, 0.18, 0.94),
    l = o.forward,
    i = t.v().crossVectors(v, l).normalize(),
    d = r * (1.06 + 0.34 * k(s, -0.32, 0.22)),
    p = t.offset(c, l, 0.76)
  return (
    a &&
      (t.veil.plane(p, i, v, d, d, e, a, T.seal, t.t * 0.54),
      t.veil.plane(p, i, v, d, d, n, a * 0.49, T.surge, s),
      t.arc(p, l, d * 0.8, t.t * 2, 4.47, 0.04, e, a * 1.23),
      t.flash(p, s, 0.83, n),
      t.burst(p, s, e, 73, 4.8, {
        axis: l,
        seed: 59,
      }),
      t.illuminate(p, e, a * 1.2)),
    p
  )
}
function va(t, o, s, e, n, r) {
  let c = M(s, -0.48, -0.021, 0.16, 0.95),
    a = t.offset(o.root, v, 1.06),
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
      axis: v,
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
function ya(t, o, s, e, n) {
  let r = s === 'offhand' || (s === 'caster' && e % 2 === 1),
    c = r ? t.shield : t.tip
  return (
    r || s === 'bow' ? n.copy(t.normal) : n.subVectors(t.tip, t.base).normalize(),
    s === 'throw' && n.subVectors(t.base, o.base).normalize().lerp(t.forward, 0.58).normalize(),
    s === 'staff' && n.lerp(t.forward, 0.57).normalize(),
    n.lengthSq() < 0.001 && n.copy(t.forward),
    c
  )
}
function kr(t, o, s, e, n, r = t.forward.clone(), c) {
  if (n.aim) return n.aim(r, e)
  let a = n.beats[e],
    l = ya(t, o, s, e, r)
  a === 'barrage'
    ? ((c ??= t.forward.clone()),
      c.crossVectors(r, Math.abs(r.y) > 0.98 ? zt : v).normalize(),
      c.cross(r),
      r.multiplyScalar(2.36).addScaledVector(c, (I(71 * e) - 0.5) * 0.23))
    : r.multiplyScalar(2.36)
  let i = Ma(l, t.root, r)
  return (a === 'storm' && (i.y = 0.035), i)
}
function Oe(t, o, s, e, n) {
  let r = s === 'throw' && t.at(n.hits[e] - 0.045),
    c = kr(o, r, s, e, n, t.v(), t.v())
  return (t.target && c.set(t.target.x, t.target.y + c.y, t.target.z), c)
}
function O0(t, o, s, e, n, r, c, a) {
  let l = t.v(),
    i = e === 'throw' && t.at(t.t - s - 0.045),
    d = ya(o, i, e, a, l),
    p = t
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.98 ? zt : v)
      .normalize(),
    h = t.v().crossVectors(p, l),
    u = M(s, -0.18, -0.018, 0.008, 0.16) * (t.reduced ? 0.42 : 1)
  if (u) {
    let f = s < 0 ? t.current : o,
      m = d === o.shield ? f.shield : f.tip,
      _ = c * (0.12 + 0.2 * u)
    if (e === 'bow') {
      let g = t.offset(m, f.normal, 0.24 * c)
      ;(t.light.line(f.base, g, 0.065 * c, n, u * 0.89), t.light.line(f.base, g, 0.012 * c, r, u * 2.4))
    }
    ;(t.glint(m, _, r, u * 1.3), t.light.flare(m, _, _, n, 0.48 * u), t.illuminate(m, n, u * c))
  }
  if (s > 0 && s < 0.29 && !t.reduced) {
    let f = (0.08 + 0.36 * easeOutCubic(s / 0.29)) * c
    ;(t.veil.plane(t.offset(d, l, s * 0.9), p, h, f, f, n, k(s, 0.29, 0.006), T.surge, s),
      t.burst(d, s, r, 12, 4, {
        axis: l,
        spread: 0.58,
        life: 0.29,
        seed: a * 41,
      }))
  }
  return {
    origin: d,
    axis: l,
    side: p,
    vertical: h,
    tint: n,
    accent: r,
    scale: c,
    index: a,
  }
}
function Vr(t, o, s, e, n) {
  let { origin: r, axis: c, side: a, vertical: l } = o,
    i = t.v().copy(c).multiplyScalar(2.36).addScaledVector(a, e).addScaledVector(l, n)
  return Ma(r, s, i)
}
function Ma(t, o, s) {
  let e = t.x - o.x,
    n = t.z - o.z,
    r = s.x ** 2 + s.z ** 2,
    c = e * s.x + n * s.z,
    a = e * e + n * n - 2.48 ** 2,
    l = r < 0.001 ? 1 : clampRef((Math.sqrt(Math.max(0, c * c - r * a)) - c) / r),
    i = s.multiplyScalar(l).add(t)
  return ((i.y = clampRef(i.y, 0.07, o.y + 2.28)), i)
}
function gn(t, o, s, e, n, r, c, a, l, i, d) {
  if (e <= 0 || e >= n + r || t.reduced) return
  let { origin: p, side: h, vertical: u } = o,
    f = clampRef(e / n),
    m = clampRef((e - r) / n),
    _ = M(e, 0, 0.035, n, n + r)
  if (_ < 0.001) return
  let g = Math.ceil(18 + 28 * Math.abs(a)),
    b = t.v().subVectors(s, p).cross(t.v().subVectors(t.light.eye, p)).normalize(),
    w = t.v(),
    y = t.v(),
    V = t.v(),
    S = t.v(),
    L = t.v()
  for (let Z = 0; Z <= g; Z++) {
    let Q = Z / g,
      j = m + Q * (f - m),
      P = i + a * TAU * j,
      A = l * Math.sin(Math.PI * j)
    w.lerpVectors(p, s, j)
      .addScaledVector(h, Math.cos(P) * A)
      .addScaledVector(u, Math.sin(P) * A)
    let F = c * Math.sin(Math.PI * Q) ** 0.72 * (0.54 + 0.52 * Q)
    ;(S.copy(w).addScaledVector(b, -F),
      L.copy(w).addScaledVector(b, F),
      Z && t.veil.quad(y, S, L, V, d, _, T.silk, (Z - 1) / g, Q))
    let H = y,
      G = V
    ;((y = S), (V = L), (S = H), (L = G))
  }
}
function _n(t, o, s, e, n, r, c, a = !1) {
  if (e <= 0 || e >= n + r) return
  let { origin: l, tint: i, accent: d, side: p, vertical: h } = o,
    u = clampRef(e / n),
    f = t.v().lerpVectors(l, s, u),
    m = t.v().lerpVectors(l, s, clampRef((e - r) / n)),
    _ = M(e, 0, 0.022, n, n + r) * (t.reduced ? 0.44 : 1)
  if (
    (t.light.line(m, f, c * 2.2, i, 0.49 * _),
    t.light.line(m, f, c * 0.62, i, _ * 1.4),
    t.light.line(m, f, c * 0.135, d, _ * 2.7),
    t.glint(f, c * 1.74, d, _),
    !a || t.reduced)
  )
    return
  let g = t.v().subVectors(f, m)
  g.setLength(Math.min(g.length(), 0.38, c * 4.5))
  let b = t.offset(f, g, -1),
    w = t.offset(f, g, -0.64)
  for (let y of [p, h]) {
    let V = t.offset(w, y, c),
      S = t.offset(w, y, -c)
    ;(t.light.quad(b, V, f, S, i, _ * 1.3, vt.flare),
      t.light.line(V, f, c * 0.14, d, _ * 2),
      t.light.line(S, f, c * 0.14, d, _ * 2))
  }
}
function bn(t, o, s, e, n, r) {
  if (e < 0 || e > 0.89) return
  let { tint: c, accent: a, origin: l, scale: i, index: d } = o,
    p = n * i,
    h = t.v().subVectors(l, s).normalize(),
    u = t
      .v()
      .crossVectors(h, Math.abs(h.y) > 0.98 ? zt : v)
      .normalize(),
    f = t.v().crossVectors(h, u),
    m = k(e, 0.47, 0),
    _ = (0.11 + 0.96 * easeOutCubic(e / 0.46)) * p,
    g = t.floor(s)
  ;(t.light.disc(g, p * 1.13, c, 0.32 * m, vt.flare),
    n > 0.55 ? t.flash(s, e, p, a) : t.glint(s, p * 0.67, a, m),
    t.reduced ||
      (t.veil.plane(s, u, f, _, _, c, m * 1.46, T.surge, e * 2), t.wave(g, e, 1.35 * p, 0.51, c, 0.72 * n)),
    t.burst(s, e, c, Math.ceil(41 * n), 6 * p, {
      axis: h,
      lift: 0.38,
      spread: 1.35,
      life: 0.76,
      size: p,
      seed: d * 97 + r,
    }),
    n > 0.55 &&
      (t.burst(s, e, a, 21, 5 * p, {
        lift: 0.63,
        gravity: 4.6,
        life: 0.84,
        size: p,
        seed: 70 + r,
      }),
      t.mist(s, e * 1.58, p * 0.88, c, 7)))
}
function W0(t, o, s, e, n) {
  let { scale: r, tint: c, accent: a, index: l } = o,
    i = t.reduced ? 1 : n ? 5 : 3
  for (let d = 0; d < i; d++) {
    let p = Math.ceil(d / 2) * (d % 2 ? -1 : 1),
      h = 71 * l + d * 12,
      u = n ? 0.012 * Math.abs(p) : d * 0.054,
      f = n ? Gs.volley + 0.021 * Math.abs(p) : Gs.barrage,
      m = Vr(t, o, s, p * (n ? 0.74 : 0.103), n ? p * 0.46 : (I(h) - 0.5) * 0.23),
      _ = e - u,
      g = (n ? (d ? 0.033 : 0.052) : 0.048) * r
    ;(_n(t, o, m, _, f, n ? 0.115 : 0.096, g, n),
      gn(t, o, m, _, f, 0.19, g, 0, n ? 0.13 : 0.026, d * 1.3, d % 2 ? a : c),
      bn(t, o, m, _ - f, d ? 0.39 : n ? 0.81 : 0.61, h))
  }
}
function E0(t, o, s, e) {
  let { origin: n, side: r, axis: c, tint: a, accent: l, scale: i } = o,
    d = t.offset(n, c, 1.36).addScaledVector(v, 2.45)
  _n(t, o, d, e, 0.145, 0.21, 0.071 * i)
  for (let p = 0; p < (t.reduced ? 1 : 3); p++) {
    let h = p === 0 ? 0 : p === 1 ? -1 : 1,
      u = t.floor(Vr(t, o, s, h * 0.91, 0), 0.035),
      f = e - 0.145 - p * 0.063,
      m = Gs.storm - 0.145,
      _ = M(f, -0.115, 0.06, m, m + 0.25)
    if (_ && !t.reduced) {
      let w = (0.89 - 0.46 * k(f, -0.115, m)) * i
      t.veil.disc(u, w, l, 0.92 * _, T.seal, f * 2.3)
    }
    let g = t
        .offset(u, v, 3.4)
        .addScaledVector(r, h * 0.93)
        .addScaledVector(c, -0.55),
      b = {
        ...o,
        origin: g,
      }
    ;(_n(t, b, u, f, m, 0.21, (p ? 0.081 : 0.146) * i, !0),
      gn(t, b, u, f, m, 0.34, 0.13 * i, 0.7, 0.17, p * 2.4, a),
      bn(t, b, u, f - m, p ? 0.49 : 1.04, p * 83))
  }
}
function Y0(t, o, s, e, n) {
  let { origin: r, side: c, vertical: a, tint: l, accent: i, scale: d } = o,
    p = n ? Gs.flare : Gs.lance,
    h = (n ? 0.087 : 0.152) * d,
    u = n ? 0.27 : 0.38
  _n(t, o, s, e, p, u, h, !0)
  let f = e * (n ? 11 : -4)
  for (let b = 0; b < 3; b++) {
    let w = (b * TAU) / 3 + f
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
        d * (n ? 0.32 : 0.14),
        w,
        b === 1 ? i : l,
      ),
      n || t.reduced)
    )
      continue
    let y = 0.18 + b * 0.28,
      V = e - p * y,
      S = M(V, 0, 0.033, 0.074, 0.29),
      L = (0.08 + 0.41 * easeOutCubic(V / 0.27)) * d,
      Z = t.v().lerpVectors(r, s, y)
    t.veil.plane(Z, c, a, L, L, i, S * 0.91, T.surge, V)
  }
  let m = e - p
  if ((bn(t, o, s, m, n ? 0.89 : 1.07, 17), m <= 0 || m >= 0.39 || t.reduced)) return
  let _ = t.v().subVectors(s, r).normalize()
  if (!n) {
    let b = t.offset(s, _, 0.97 * easeOutCubic(m / 0.12))
    t.light.line(s, b, h * 0.53, l, 1.62 * k(m, 0.39, 0.045))
    return
  }
  let g = (0.12 + 0.63 * easeOutCubic(m / 0.39)) * d
  for (let b = 0; b < 3; b++)
    t.arc(s, _, g, f + (b * TAU) / 3, 1.57, 0.033, b ? l : i, 1.62 * k(m, 0.39, 0.033), 22)
}
function K0(t, o, s, e) {
  let { origin: n, side: r, vertical: c, axis: a, tint: l, accent: i, scale: d } = o,
    p = Gs.nova,
    h = e - p,
    u = t.v().lerpVectors(n, s, clampRef(e / p)),
    f = M(e, 0, 0.09, p - 0.043, p + 0.145) * (t.reduced ? 0.45 : 1),
    m = d * (0.13 + 0.18 * f)
  f &&
    (t.light.flare(u, m * 1.78, m * 1.78, l, f * 0.78),
    t.light.flare(u, m * 0.86, m * 0.86, i, f * 1.88),
    t.glint(u, m, i, f),
    t.illuminate(u, l, f * 1.28))
  for (let b = 0; b < 3 && !t.reduced; b++) {
    let w = (TAU * b) / 3 + 6 * e
    if ((gn(t, o, s, e, p, 0.38, 0.1 * d, 0.76, m, w, b ? l : i), !f)) continue
    let y = t
      .offset(a, r, 1.74 * Math.sin(w))
      .addScaledVector(c, 1.74 * Math.cos(w))
      .normalize()
    t.arc(u, y, m * 1.16, w * 2, TAU * 0.91, 0.021 * d, b ? l : i, 1.85 * f, 38)
  }
  if ((bn(t, o, s, h, 1.19, 123), h < 0 || h > 0.76 || t.reduced)) return
  let _ = (1.17 + 0.53 * easeOutCubic(h / 0.76)) * d,
    g = M(h, 0, 0.064, 0.13, 0.76)
  ;(t.veil.flare(s, _, _, l, 0.52 * g, T.impact, h), t.wave(t.floor(s), h - 0.085, _ * 1.29, 0.63, i, 0.84))
}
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
function Va(t, o, s, e, n, r, c) {
  let { hits: a, style: l, charge: i } = s,
    d = a[e],
    p = t.t - d,
    h = t.t - s.contacts[e]
  if (p < -0.52 || h > 1.33) return
  let u = t.at(d),
    f = e === a.length - 1,
    m = (f ? 1.03 : 0.69) * (i ? 0.73 + n * 0.49 : 1),
    _ = o.tint,
    g = o.accent,
    b
  if (l === 'rally') b = va(t, u, p, _, g, m)
  else if (l === 'ward') b = wa(t, u, p, _, g, m)
  else if (r) {
    let w = o.source ?? 'offhand'
    if ((s.projectile || ka(t, u, p, r, w, _, g, m, e), !s.projectile && !s.impact)) return
    ;((b = Oe(t, u, w, e, s)), s.projectile?.(t, b, u, h, e, m, s))
  } else ((b = ba(t, u, p, c, o, _, g, m, e)), f && s.finisher !== !1 && J0[l]?.(t, b, p, _, g, m))
  h >= -0.52 && s.impact?.(t, b, u, h, e, m, s)
}
function Ut(t, o) {
  return o.map((s, e) => {
    let n = {
        ...t,
        offhand: s.offhand,
        tint: s.tint ?? t.tint,
        accent: s.accent ?? t.accent,
      },
      { style: r, hits: c, charge: a } = s,
      l = (_, g) => (Mr(n, _.sample(c[g] - 0.047), _.sample(c[g] + 0.047), g) ? -1 : 1),
      i = n.fists
        ? {
            handAt: l,
          }
        : void 0
    if (s.draw)
      return Object.freeze({
        tint: n.tint,
        accent: n.accent,
        ...s,
        ...i,
        order: e,
      })
    if (s.strikes && s.strikes.length !== c.length) throw new Error('Incomplete strikes for ' + s.clip)
    let d = c.map((_, g) => {
        if (!((!n.source && !s.shots?.includes(g)) || r === 'rally' || r === 'ward'))
          return g === c.length - 1 ? r : g % 2 && c[g + 1] - _ >= 0.27 ? 'flare' : 'barrage'
      }),
      p = s.contacts ?? c.map((_, g) => _ + (Gs[d[g]] ?? 0)),
      h = c.map(
        (_, g) =>
          d[g] ?? (g === c.length - 1 || r === 'ward' || r === 'rally' ? r : n.cuts[g % n.cuts.length]),
      ),
      u = h.map((_, g) => d[g] ?? s.strikes?.[g] ?? _),
      m = {
        ...s,
        order: e,
        ranged: !!n.source,
        contacts: p,
        ...i,
        beats: h,
        view: void 0,
        tint: n.tint,
        accent: n.accent,
        chargeAt: s.chargeAt ?? (s.shots?.length && a ? 'shield' : 'tip'),
        impactPoint(_, g) {
          let b = _.sample(c[g])
          if (d[g]) {
            let w = n.source === 'throw' && _.sample(c[g] - 0.045)
            return kr(b, w, n.source ?? 'offhand', g, m)
          }
          return r === 'ward' || r === 'rally'
            ? b.root
            : (n.fists || n.dual || n.shielded) && l(_, g) < 0
              ? b.shield
              : b.tip
        },
        draw(_, g = 1) {
          m.cast?.(_, g, m)
          for (let b = 0; b < c.length; b++) Va(_, n, m, b, g, d[b], u[b])
        },
        drawShot(_, g) {
          Va(_, n, m, g, 1, d[g], u[g])
        },
      }
    return Object.freeze(m)
  })
}
function tt([t, o], s, ...e) {
  return {
    tint: t,
    accent: o,
    signature: s,
    beats: e,
  }
}
function Us(t, o) {
  return Ut(
    t,
    o.map(({ effect: s, ...e }) => {
      if (e.draw) return e
      if (
        s?.beats.length !== e.hits.length ||
        typeof s.signature != 'function' ||
        s.beats.some((i) => typeof i != 'function')
      )
        throw new Error('Missing choreography for ' + e.clip)
      let { tint: n, accent: r, beats: c, signature: a } = s,
        l = e.hits.map((i, d) => Math.min(0.51, 0.84 * (i - (e.hits[d - 1] ?? 0))))
      return {
        finisher: !1,
        strikes: c.map((i, d) =>
          d === c.length - 1 && ['lance', 'ward', 'rally'].includes(e.style) ? e.style : 'contact',
        ),
        ...e,
        tint: n,
        accent: r,
        impact(i, d, p, h, u, f) {
          let { forward: m } = p,
            _ = i.v().crossVectors(v, m),
            g = (u + 1) / c.length,
            b = f * (0.85 + 0.15 * g),
            w = (0.58 + 0.42 * g) * (i.reduced ? 0.36 : 1),
            y = u === c.length - 1,
            V = e.hits[u],
            S =
              (t.dual || t.shielded) && d.distanceToSquared(p.shield) < d.distanceToSquared(p.tip)
                ? 'shield'
                : 'tip',
            L = i
              .v()
              .subVectors(i.point(V + 0.042, S), i.point(V - 0.042, S))
              .normalize()
          L.lengthSq() || L.copy(m)
          let Z = k(h, -l[u], 0),
            Q = Z * k(h, 0.062, -0.055),
            j = {
              fx: i,
              point: d,
              frame: p,
              forward: m,
              side: _,
              tint: n,
              accent: r,
              age: h,
              size: b,
              power: w,
              swing: L,
              hand: S,
              windup: Z,
              charge: Q,
              last: y,
              progress: g,
              index: u,
              time: V,
            }
          ;(c[u](j), a(j))
        },
      }
    }),
  )
}
function at(...t) {
  return (o) => {
    for (let s of t) s(o)
  }
}
function kt(t, o) {
  return (s) =>
    o({
      ...s,
      age: s.age - t,
    })
}
function Jt({ fx: t, side: o }, s) {
  return t.v().copy(o).multiplyScalar(Math.cos(s)).addScaledVector(v, Math.sin(s))
}
function bt(t, o, s, e, n = t.tint, r = t.accent) {
  let { fx: c, power: a } = t
  if (o * a < 0.002) return
  let l = c.v(),
    i = c.v(),
    d = c.v(),
    p = c.v()
  for (let h = 0; h <= s; h++) {
    let u = h / s,
      f = Math.sin(Math.PI * u)
    ;(e(i, l, u, f),
      h &&
        (c.veil.quad(d, l, i, p, n, o * a, T.silk, (h - 1) / s, u),
        r && c.line(p, i, 0.013 * f, r, o * a * f * 1.7)),
      d.copy(l),
      p.copy(i))
  }
}
function Vt(t, o, s, e = 0.58, n = 0.57) {
  return (r) => {
    let { fx: c, age: a, point: l, forward: i, size: d } = r,
      p = (a + 0.032) / n,
      h = M(p, 0, 0.13, 0.32, 1)
    if (!h) return
    let u = Jt(r, t),
      f = Jt(r, t + Math.PI / 2),
      m = s * (0.65 * p + 0.35 * easeOutCubic(p)),
      _ = o * d * (0.24 + 0.76 * easeOutCubic(p * 1.55)),
      g = c.offset(l, i, m * d)
    bt(r, h * 0.85, 44, (b, w, y, V) => {
      let S = (y - 0.5) * 2.85,
        L = _ * (1 - Math.cos(S))
      ;(b
        .copy(g)
        .addScaledVector(u, _ * Math.sin(S))
        .addScaledVector(i, -0.63 * L)
        .addScaledVector(f, L * e),
        w
          .copy(b)
          .addScaledVector(i, -0.22 * _ * V)
          .addScaledVector(f, 0.17 * e * _ * V))
    })
  }
}
function ue(t, o, s, e, n, r, c, a, l = t.tint) {
  let { side: i, forward: d } = t
  bt(
    t,
    a,
    42,
    (p, h, u, f) => {
      let m = e + u * n,
        _ = Math.cos(m),
        g = Math.sin(m),
        b = s * (0.67 + 0.33 * u)
      ;(p
        .copy(o)
        .addScaledVector(i, b * _)
        .addScaledVector(d, b * g)
        .addScaledVector(v, r * u),
        h
          .copy(p)
          .addScaledVector(i, -0.32 * c * _ * f)
          .addScaledVector(d, -0.32 * c * g * f)
          .addScaledVector(v, -c * f))
    },
    l,
  )
}
function ao(t, o, s = 0) {
  return (e) => {
    let { fx: n, age: r, size: c, point: a } = e,
      l = M(r, -0.046, 0.044, 0.17, 0.68)
    if (!l) return
    let i = easeOutCubic((r + 0.046) / 0.64),
      d = n.offset(a, v, s * i * 0.47 * c),
      p = i * (n.reduced ? 0.7 : 3.2)
    ue(e, d, o * c * (0.27 + 0.73 * i), t + p, 5.38, s * c * i, 0.33 * c, l * 0.71)
  }
}
function bs(t, o, s = 1) {
  return (e) => {
    let { fx: n, age: r, size: c, tint: a, accent: l } = e,
      i = M(r, -0.5, -0.17, -0.054, 0.15)
    if (!i) return
    let d = k(r, -0.49, 0.08),
      p = n.v().lerpVectors(n.current.root, n.current.tip, d),
      h = t * c * (1 - 0.85 * d),
      u = s * (n.reduced ? 0.52 : 1.3 + d * 4)
    for (let f = 0; f < 2; f++)
      ue(e, p, h, u + Math.PI * f, s * 4.93, o * (1 - d), h * 0.19, 0.55 * i, f ? a : l)
  }
}
var X0 = 0.04,
  q1 = 1.395,
  ts = 1.64,
  mo = 1.87,
  $0 = [1, 0.151, 0.023],
  We = [1, 0.56, 0.11],
  Sr = [1, 0.87, 0.48],
  Sa = [1, 0.17, 0.36],
  La = [1, 0.55, 0.81],
  j1 = [-Math.PI / 2, Math.PI / 6, (Math.PI * 5) / 6],
  Lr = Array.from(
    {
      length: 12,
    },
    (t, o) => ({
      time: 0.36 + o * 0.09,
      angle: j1[o % 3] + (Math.floor(o / 3) % 2 ? Math.PI : 0),
      slant: [0.55, -0.43, 0.22, -0.61][o % 4],
    }),
  )
function N0(t, o, s, e = !1) {
  let n = o - mo,
    r = Lr.findLastIndex((d) => d.time <= o),
    c = n >= 0 ? n : o - (Lr[r]?.time ?? 0),
    a = r < 0 || s ? 0 : M(c, 0, 0.027, 0.045, 0.09),
    l = M(o, 0.14, 0.38, ts, mo),
    i = k(n, 0, 0.45)
  ;((t.x = a * (r % 2 ? -0.103 : 0.103)),
    (t.y = l * (e ? 1.32 : 0.54) + 0.073 * a + (e ? 0.95 * k(n, 0.32, 0) * k(o, ts, mo) : 0)),
    (t.z = (s ? 0.24 : 0.96) * i),
    (t.opacity = 0.31 * M(o, 0.03, 0.17, mo + 0.23, e ? 2.56 : 2.91)),
    (t.flash = 0.27 * a + 0.56 * M(n, -0.016, 0.031, 0.067, 0.28)),
    r < 0 ? setClip(t, 'idle_combat', o, !0) : setClip(t, 'hit_combat_f', c + 0.055))
}
var x0 = (t) => 0.83 * k(t, mo + 0.26, ts)
function t4(t) {
  return () => {
    let o = createActor(112, 'hero', 0, 0, Math.PI),
      s = createActor(0, 'hero', 0, -3.2, 0)
    ;((s.weapon = 'nodachi'), (o.motionPreview = !0), (o.previewTarget = !0))
    let e = [s, ...[102, 103].map((r) => createActor(r, 'hero', s.x, s.z, s.yaw))],
      n = {
        center: {
          x: o.x,
          z: o.z,
        },
        angle: Math.atan2(s.z - o.z, s.x - o.x),
        from: {
          x: s.x,
          z: s.z,
          y: s.y,
        },
      }
    return (r, c, a) => {
      let l = r.clock
      aa(e, n, l)
      let i = t ? x0(l) : 0
      if (((s.y += i), (s.motionPreview = !a || c), (r.actors.length = 1), (r.actors[0] = r.hero = s), !!a)) {
        for (let d = 1; d < e.length; d++) {
          let p = e[d]
          ;((p.y += i),
            (p.motionPreview = c),
            c && (p.opacity *= 0.26),
            p.opacity > 0.001 && r.actors.push(p))
        }
        ;(N0(o, l, c, t), o.opacity > 0.001 && r.actors.push(o))
      }
    }
  }
}
function o4(t) {
  let { fx: o, point: s, tint: e, accent: n, power: r } = t
  for (let { time: c, angle: a, slant: l } of Lr) {
    let i = o.t - c,
      d = M(i, -0.066, 0.012, 0.049, 0.263)
    if (!d) continue
    let p = o.offset(s, v, 1.54),
      h = o.v(Math.cos(a), 0, Math.sin(a)),
      u = o.v(-h.z, 0, h.x),
      f = k(i, -0.063, 0.056),
      m = k(i, 0.034, 0.33)
    bt(t, d * 0.78, 40, (g, b, w, y) => {
      let V = lerp(1 - m, 1 - f, w),
        S = Math.sin(V * Math.PI)
      ;(g
        .copy(p)
        .addScaledVector(h, V * 6.46 - 3.23)
        .addScaledVector(u, 0.59 * S)
        .addScaledVector(v, l * (2 * V - 1) + 0.38 * (1 - S)),
        b
          .copy(g)
          .addScaledVector(v, -0.42 * y)
          .addScaledVector(u, -0.29 * y))
    })
    let _ = o.offset(p, u, 0.56)
    ;(o.glint(_, 0.34, n, r * d),
      o.flash(p, i, 0.55, n),
      o.burst(_, i, e, 26, 6.72, {
        axis: h,
        lift: 0.07,
        life: 0.33,
        spread: 0.81,
      }))
  }
}
function s4(t, o, s) {
  let { fx: e, power: n, age: r, tint: c, accent: a } = t,
    l = M(r, -0.04, 0.081, 0.173, 0.72)
  if (!l) return
  let i = e.offset(o, v, 0.14 + 7.6 * l)
  ;(e.light.line(o, i, 0.063, a, n * 1.07 * l, vt.shaft, 0, 1),
    e.light.line(o, i, 0.37, c, n * l * 1.22, vt.shaft, 0, 1),
    bt(t, l * 0.71, 62, (h, u, f, m) => {
      let _ = s + f * 10.36 - r * 9,
        g = 0.24 + 0.43 * f
      ;(h.lerpVectors(o, i, f).addScaledVector(e.v(Math.cos(_), 0, Math.sin(_)), g),
        u.copy(h).addScaledVector(v, -0.74 * m))
    }))
  let d = e.v(),
    p = e.v()
  for (let h = 0; h < 43; h += e.reduced ? 4 : 1) {
    let u = (h / 43 + r + 1) % 1,
      f = s + h * 2.4 + 5.2 * u,
      m = 0.43 + 0.26 * Math.cos(h * 5.36)
    ;(d.lerpVectors(o, i, u),
      (d.x += m * Math.cos(f)),
      (d.z += m * Math.sin(f)),
      p.copy(d).addScaledVector(v, 0.19 + 0.127 * Math.sin(h * 4.25)),
      e.light.line(d, p, 0.014, Sr, n * l * Math.sin(u * Math.PI) * 2.23))
  }
  e.wave(o, r, 1.63, 0.67, We, n)
}
function e4(t, o) {
  let { fx: s, point: e, age: n, tint: r, accent: c, power: a } = t,
    l = k(s.t, X0, 0.226),
    i = k(n, o ? 0.64 : 0.93, 0.052)
  if (!i || !l) return
  let d = 3.3 * (o ? 1 - 0.68 * k(s.t, q1, mo) : 1),
    p = o ? k(s.t, q1, mo) * 1.37 : 0,
    h = s.v(),
    u = s.v()
  for (let f of j1) {
    let m = f + p
    ;(h.set(d * Math.cos(m), 0.04, d * Math.sin(m)).add(e),
      u.set(d * Math.cos(m + TAU / 3), 0.04, d * Math.sin(m + TAU / 3)).add(e),
      u.lerp(h, 1 - l),
      s.line(h, u, 0.018, c, 2.29 * i * a),
      s.light.line(h, u, 0.108, r, 0.88 * i * a),
      s.glint(h, 0.28, c, 1.14 * i * l * a),
      s.veil.disc(h, 0.57 * l, r, i * a, T.seal, -s.t),
      o || s4(t, h, m))
  }
}
function n4(t) {
  let { fx: o, point: s, age: e, power: n, tint: r, accent: c } = t,
    a = M(o.t, q1 - 0.14, ts - 0.046, ts, mo + 0.105)
  if (!a) return
  let l = k(o.t, ts, mo),
    i = o.offset(s, v, 5.76 - 5.51 * l),
    d = 2.81 * (0.19 + 0.81 * a)
  o.veil.disc(i, d, r, a * n, T.seal, e * 1.38)
  for (let p = 0; p < 36; p++) {
    let h = (TAU * p) / 36 + e * 1.38,
      u = o.v(Math.cos(h), 0, Math.sin(h)),
      f = o.offset(i, u, d * (p % 3 ? 1.04 : 1.2))
    if ((o.line(o.offset(i, u, d * 0.9), f, 0.022, c, 2.36 * a * n), p % 12 === 0)) {
      let m = o.offset(s, u, 1.58)
      ;(o.light.line(m, f, 0.096, r, a * n * 1.42), o.glint(f, 0.31, c, a * n))
    }
  }
}
function r4(t) {
  let { fx: o, point: s, age: e, tint: n, accent: r, power: c } = t
  if (
    (o.wave(s, e, 6, 1.12, n, 1.19 * c),
    o.wave(s, e - 0.124, 4.32, 0.91, r, 0.81 * c),
    o.mist(s, e, 3.33, $0, 16),
    o.burst(s, e, We, 172, 10.03, {
      gravity: 5.6,
      life: 1.28,
      lift: 0.98,
    }),
    !(e < 0 || e > 1.32))
  )
    for (let a of j1)
      bt(t, M(e, 0, 0.084, 0.28, 1.17) * 0.81, 51, (l, i, d, p) => {
        let h = a + (d - 0.5) * 2.61,
          u = (2.92 + p * 1.41) * easeOutCubic(e / 0.78)
        ;(l.set(u * Math.cos(h), 0.12 + 1.12 * p * k(e, 0.91, 0.21), u * Math.sin(h)).add(s),
          i
            .copy(l)
            .lerp(s, 0.19 * p)
            .addScaledVector(v, -0.71 * p))
      })
}
function c4(t) {
  let { fx: o, point: s, age: e, power: n, accent: r, tint: c } = t,
    a = M(e, -0.083, 0.05, 0.2, 0.71)
  if (!a) return
  let l = easeOutCubic((e + 0.083) / 0.64),
    i = o.offset(s, v, 1.4)
  for (let d of j1) {
    for (let h = -3; h <= 3; h++) {
      let u = o.v(Math.cos(d), 0, Math.sin(d)),
        f = o.v(-u.z, 0, u.x)
      bt(
        t,
        a * 0.81,
        29,
        (m, _, g, b) => {
          let w = (0.28 + 3.51 * l) * g,
            y = (0.24 + h * 0.135) * w - b * l
          ;(m
            .copy(i)
            .addScaledVector(u, w * (1 - 0.053 * Math.abs(h)))
            .addScaledVector(f, w * h * 0.186)
            .addScaledVector(v, y),
            _.copy(m)
              .addScaledVector(v, -0.49 * b)
              .addScaledVector(f, -0.14 * b))
        },
        h % 2 ? c : We,
        h % 2 ? null : r,
      )
    }
    let p = o.v(Math.cos(d) * 2.37, 0.034, s.z + Math.sin(d) * 2.37)
    ;(o.wave(p, e - 0.1, 2.65, 0.61, c, n),
      o.burst(p, e - 0.15, We, 34, 6.77, {
        lift: 1.1,
        life: 0.61,
      }))
  }
  o.burst(i, e, r, 147, 9.71, {
    gravity: 5.22,
    life: 0.72,
  })
}
function a4(t, o) {
  let { fx: s, point: e, power: n, age: r, tint: c, accent: a } = t,
    l = k(s.t, q1 - 0.093, mo),
    i = M(s.t, q1 - 0.134, ts, mo - 0.061, mo + 0.11),
    d = M(r, 0.012, 0.102, 0.31, o ? 0.68 : 1.18)
  if (!(!i && !d))
    for (let p of j1) {
      let h = s.v(Math.cos(p), 0, Math.sin(p)),
        u = s.v(-h.z, 0, h.x),
        f = s.offset(e, h, 3.28)
      if (i) {
        let m = s.offset(e, v, 5.13 - 5 * k(s.t, ts, mo))
        bt(t, i * 0.73, 43, (_, g, b, w) => {
          let y = b * l
          ;(_.lerpVectors(f, m, y)
            .addScaledVector(u, w * (o ? -1.67 : 0.82))
            .addScaledVector(v, 2.67 * w * (1 - l)),
            g
              .copy(_)
              .addScaledVector(h, 0.43 * w)
              .addScaledVector(u, 0.23 * w))
        })
      }
      if (!(!d || s.reduced))
        for (let m = 0; m < 7; m++) {
          let _ = m / 3 - 1,
            g = easeOutCubic(r / (0.61 + 0.22 * Math.abs(_))),
            b = s.offset(e, h, 3.43 * g).addScaledVector(u, _ * g * 1.64)
          b.y += o ? 1.26 * (1 - g) - 0.61 * g : g * (0.44 + 0.34 * Math.cos(m * 3.3))
          let w = s.offset(b, h, -0.84 + 0.49 * g).addScaledVector(v, o ? 0.89 : 0.11)
          ;(s.light.line(w, b, 0.042, c, n * d * 1.62), s.glint(b, 0.094, a, d * n))
        }
    }
}
function za(t) {
  return {
    tint: t ? Sa : We,
    accent: t ? La : Sr,
    createPerformance: t4(t),
    hits: [0.45, 0.81, 1.35, mo],
    view: {
      turn: -1.88,
      pitch: t ? 0.24 : 0.34,
      distance: 1.98,
      lead: 1.07,
    },
    focus(o) {
      let s = k(o, 0.26, 0),
        e = M(o, 0, 0.26, 2.19, 3.17),
        n = M(o, 1.23, ts, 1.76, 2.14),
        r = {
          x: 0,
          y: 1.08 + e * 0.67 + n * 0.86 + (t ? 0.7 * k(o, 2.27, ts) : 0),
          z: -2.37 * s - 1.26 * k(o, 2.23, 3.14),
        }
      return {
        distance: 1.23 + 0.63 * s + 1.12 * e + 0.24 * n,
        center: r,
      }
    },
    draw(o) {
      let s = o.v(0, t ? 0.86 : 0.031, 0),
        e = {
          fx: o,
          point: s,
          age: o.t - mo,
          power: o.reduced ? 0.31 : 1,
          tint: t ? Sa : We,
          accent: t ? La : Sr,
        }
      ;(e4(e, t),
        o4(e),
        o.flash(o.offset(s, v, 0.43), e.age, 1.51, e.accent),
        n4(e),
        a4(e, t),
        t ? c4(e) : r4(e))
    },
  }
}
var Du = za(!1),
  Hu = za(!0)
var i4 = {
    'hit_hero_1.mp3': 0.05,
    'hit_hero_2.mp3': 0.061,
    'hit_hero_3.mp3': 0.144,
    'hit_boss_heavy_2.mp3': 0.21,
    'hero_swing_heavy_1.mp3': 0.17,
    'hero_swing_heavy_2.mp3': 0.125,
    'land_1.mp3': 0.108,
    'land_2.mp3': 0.086,
  },
  Za = {
    bk_leap: 0.17,
    block: 0.046,
    sk_trinity_cut: 0.145,
    hero_swing: 0.197,
    'hit_boss_heavy_1.mp3': 0.128,
    'hit_boss_heavy_2.mp3': 0.107,
  }
function l4(t, o, s) {
  switch (o) {
    case 'rally':
      ;(t(0, 'sk_trinity_charge', 0.23, 1.27), t(0.07, 'surge', 0.23, 1.25), t(0.17, 'surge', 0.19, 1.5))
      return
    case 'ward':
      ;(t(0, 'land', 0.34, 0.84), t(0.035, 'surge', 0.19, 1.5))
      return
    case 'bash':
      ;(t(0.016, 'hit_hero', 0.39, 0.88), t(0.058, 'depth', 0.32, 0.7))
      return
    case 'slam':
    case 'rift':
      ;(t(0, 'bk_slam', 0.25, 0.93), t(0.048, 'stone', 0.37, 0.97), t(0.181, 'depth', 0.26, 0.68))
      return
    case 'storm':
      ;(t(0, 'spark', 0.37, 0.96),
        t(s ? 0.063 : 0.137, 'spark', 0.28, 1.29, -0.41),
        t(s ? 0.126 : 0.274, 'nova', 0.29, 0.84, 0.39))
      return
    case 'nova':
      ;(t(0.025, 'nova', 0.43, 0.83), t(0.119, 'surge', 0.16, 0.73))
      return
    case 'cyclone':
      ;(t(0.014, 'sk_spin', 0.21, 1.19),
        t(0.193, 'wind', 0.33, 0.72, -0.38),
        t(0.395, 'wind', 0.24, 0.66, 0.38))
      return
    case 'volley':
      ;(t(0.033, 'string', 0.23, 1.22, -0.47), t(0.066, 'string', 0.19, 1.42, 0.47))
      return
    case 'barrage':
      ;(t(0.054, 'pulse', 0.25, 1.31, -0.27), t(0.108, 'pulse', 0.18, 0.95, 0.27))
      return
    case 'flare':
      ;(t(0.034, 'spark', 0.24, 1.19), t(0.096, 'surge', 0.17, 1.47))
      return
    case 'lance':
      ;(t(0.013, 'spark', 0.29, 1.36), t(0.043, 'wind', 0.26, 1.55, 0.38))
      return
    case 'crescent':
      ;(t(0.037, 'sk_trinity_cut', 0.29, 1.03), t(0.094, 'wind', 0.23, 1.17, -0.41))
      return
    case 'slash':
      t(0.029, 'wind', 0.21, 1.33)
  }
}
function Uu(t, o, s = t.rate) {
  let e = Math.min(o - t.offset, t.gate ?? 1 / 0) / s
  return t.sync ? e : Math.min(e, 1.27)
}
function Qa(t, o) {
  let { clip: s, hits: e, contacts: n = e, charge: r, voice: c } = t,
    a = c.pattern?.(s),
    l = [],
    i = 0
  for (let u of s) i = (Math.imul(i, 31) + u.charCodeAt(0)) >>> 0
  let d = c.pitch * (1 + ((i % 151) - 75) * 0.001),
    p = 0
  function h(u, f, m, _ = 1, g = 0, b = !1) {
    let w = f === 'hit_hero' ? p++ : l.length,
      y = cueCounts[f] && cueFiles(f)[(i + w) % cueCounts[f]],
      V = Za[y] ?? Za[f]
    l.push({
      at: Math.max(0, u),
      name: y ?? f,
      offset: i4[y] ?? 0,
      gate: V,
      level: m,
      rate: _,
      pan: g,
      impact: b,
    })
  }
  for (let u of a?.cues ?? []) h(...u)
  r && h(0.032, 'sk_trinity_charge', 0.16, d * 1.11)
  for (let [u, f] of n.entries()) {
    let m = l.length,
      _ = u === e.length - 1,
      g = f > e[u] && (t.ranged || t.shots?.includes(u)),
      b = a?.contacts[u] ?? t.beats?.[u] ?? t.style,
      w = b === 'ward' || b === 'bash',
      y = b === 'rally',
      V = u > 0 && e[u] - e[u - 1] < 0.28,
      S = _ ? 1 : V ? 0.53 : 0.72,
      L = d * (1 + (((i + u * 73) % 9) - 4) * 0.021) * (_ ? 0.949 : 1.04),
      Z = (u % 2 ? -1 : 1) * (_ ? 0.113 : 0.283),
      Q = V ? 0.096 : 0.172
    ;(h(e[u] - Q, 'wind', 0.27 * S, (0.132 / Q) * L, -Z),
      V || h(e[u] - 0.206, c.swing, 0.31 * S, L, -Z),
      g && h(e[u], c.shot, 0.57 * S, L, -Z))
    let j = w ? 'block' : y ? 'surge' : c.hit
    ;(h(f, j, (w ? 0.31 : 0.43) * S, w ? 0.74 * L : L, Z),
      h(f, 'depth', (y ? 0.21 : 0.5) * S, Math.sqrt(L), 0, !0))
    let P = l.length
    ;(!y && c.edge !== 'depth' && h(f, c.edge, 0.27 * S, L, Z),
      l4(
        (A, F, H, G = 1, J = Z) => {
          h(f + A, F, H * S, G * Math.sqrt(L), J)
        },
        b,
        g,
      ),
      o?.(u, l.slice(m), f, l.slice(P)))
  }
  return (
    t.soundLayers && l.push(...t.soundLayers(t)),
    {
      cues: l.sort((u, f) => u.at - f.at),
      pitch: d,
      charge: r,
    }
  )
}
function P1(t, o, s) {
  return function (n, r, c, a) {
    let { section: l = 0, cursor: i = 0 } = c,
      { cues: d } = s?.[l] ?? o,
      p = i
    for (; p < d.length && d[p].at <= a;) p++
    i !== p &&
      ((c.cursor = p),
      n.emit('skillAudio', r, r.x, r.y, r.z, {
        technique: t.clip,
        section: l,
        from: i,
        to: p,
        time: a,
      }))
  }
}
function wn(t, o, s) {
  let e = t.contacts ?? t.hits,
    n = s?.map(() => ({
      cues: [],
    })),
    r = s && new Map(),
    c = (_) => n[s.findLastIndex((g) => g <= _)],
    a = (_, g, b) => {
      let w = c(b)
      w.last = b
      for (let y of g) r.set(y, w)
    },
    l = [],
    i = [],
    d = new WeakSet(),
    p = Qa(
      {
        ...t,
        voice: o,
      },
      (_, g, b, w) => {
        s ? a(_, g, b) : t.ranged && (l[_] = g.filter((y) => y.at >= b))
        for (let y of g) y.at >= b && d.add(y)
        i[_] = w
      },
    )
  if (n) for (let _ of p.cues) (r.get(_) ?? c(_.at)).cues.push(_)
  let h = e.at(-1),
    u = P1(t, p, n)
  function f(_, g, b) {
    if (g.contact != null) {
      if (b) return
      for (let L of l[g.contact]) _.play(L, Math.max(0, L.at - g.time))
      return
    }
    let w = n?.[g.section] ?? p,
      y = w.last ?? h,
      { cues: V } = w
    if (V[g.from].at > y) return
    let S = g.time >= y ? V.length : g.to
    for (let L = g.from; L < S; L++) {
      let Z = b ? b.get(V[L]) : V[L]
      Z && _.play(Z, Math.max(0, Z.at - g.time))
    }
  }
  function m(_, g) {
    let b = g ?? _,
      w = new Map()
    for (let S of p.cues) {
      if (d.has(S) || S.name.startsWith('hit_hero_')) continue
      let L = b.windup(S)
      L && w.set(S, L)
    }
    let y = g
        ? []
        : i.map((S) =>
            S.map((L) => ({
              ...L,
              level: L.level * 0.76,
            })),
          ),
      V = g ? g.score.cues : y.flat()
    return {
      score: {
        ...p,
        cues: [...w.values(), ...V],
      },
      play: (S, L) => f(S, L, w),
      contact(S, L, Z) {
        b.play(S, L, Z)
        let { index: Q } = L
        if (y[Q]) for (let j of y[Q]) S.play(j, j.at - e[Q])
      },
    }
  }
  return {
    clip: t.clip,
    score: p,
    advance: u,
    play: f,
    swings: m,
  }
}
function D(t, o, s, e = 1) {
  let n = t
      .v()
      .crossVectors(o, Math.abs(o.y) > 0.98 ? zt : v)
      .normalize(),
    r = t.v().crossVectors(o, n)
  return n.multiplyScalar(e * Math.cos(s)).addScaledVector(r, e * Math.sin(s))
}
function ct(t, o, s, e, n, r = 22) {
  if (s < 0.002 || t.reduced) return
  let c = t.v(),
    a = t.v(),
    l = t.v(),
    i = t.v(),
    d = t.v(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v()
  ;(n(a, 0), c.copy(a))
  for (let _ = 0; _ <= r; _++) {
    let g = _ / r
    _ < r && n(l, (_ + 1) / r)
    let b = Math.sin(Math.PI * g) ** 0.76
    ;(d
      .subVectors(l, c)
      .cross(i.subVectors(t.light.eye, a))
      .setLength(e * b),
      d.dot(p) < 0 && d.negate(),
      p.copy(d),
      f.subVectors(a, d),
      m.addVectors(a, d),
      _ && t.veil.quad(h, f, m, u, o, s, T.silk, (_ - 1) / r, g),
      c.copy(a),
      a.copy(l))
    let w = h,
      y = u
    ;((h = f), (u = m), (f = w), (m = y))
  }
}
function O(t, o, s, e, n, r, c) {
  ct(t, r, c, n, (a, l) => a.lerpVectors(o, s, l).addScaledVector(e, 4 * l * (1 - l)))
}
function St(t, o, s, e, n, r, c) {
  let a = t.offset(o, s, -e * 0.5),
    l = t.offset(o, s, e * 0.5),
    i = t.v().subVectors(t.light.eye, o).cross(s).setLength(n),
    d = t.offset(o, s, -0.13 * e),
    p = t.offset(d, i, -1),
    h = t.offset(d, i, 1)
  ;(t.light.quad(a, p, l, h, r, c * 1.12, vt.flare),
    t.line(p, l, n * 0.22, r, c),
    t.line(a, h, n * 0.11, r, c * 0.7))
}
function Xt(t, o, s, e, n, r = 0, c = t.axis) {
  let { fx: a, point: l, tint: i, accent: d, bloom: p, fade: h, size: u } = t
  if (!h) return
  let f = p * s * u
  for (let m = 0; m < o; m++) {
    let _ = (m * TAU) / o + r,
      g = D(a, c, _),
      b = a.offset(l, g, f).addScaledVector(c, u * n * p),
      w = a.offset(l, g, 0.14 * f),
      y = a
        .v()
        .crossVectors(g, c)
        .multiplyScalar(e * f)
    ;(O(a, w, b, y, 0.095 * u, m % 3 ? i : d, 0.93 * h), St(a, b, g, 0.18 * u, 0.025 * u, d, 0.92 * h))
  }
}
function $t(t, o, s, e, n, r, c, a, l, i) {
  let d = D(t, s, c, e),
    p = t.v().crossVectors(s, d)
  ct(
    t,
    l,
    i,
    a,
    (h, u) => {
      let f = r * TAU * u,
        m = 0.55 + 0.52 * Math.sin(Math.PI * u)
      h.copy(o)
        .addScaledVector(s, n * u)
        .addScaledVector(d, m * Math.cos(f))
        .addScaledVector(p, m * Math.sin(f))
    },
    Math.ceil(24 + 32 * Math.abs(r)),
  )
}
function Ot(t, o, s, e, n = !1) {
  return {
    tint: t,
    accent: o,
    cast(r, c, a) {
      r.reduced || e?.(r, c, a)
    },
    impact(r, c, a, l, i, d, p) {
      if (r.reduced || l > 0.97) return
      let h = i === p.hits.length - 1,
        f = p.shots?.includes(i) || (n && i % 2 === 1) ? a.shield : a.tip,
        m = r.v().subVectors(c, f)
      m.lengthSq() < 0.01 ? m.copy(a.forward) : m.normalize()
      let _ = d * (h ? 1 : 0.84 + (0.19 * i) / p.hits.length),
        g = M(l, 0, 0.046, 0.105, h ? 0.66 : 0.42),
        b = easeOutCubic(l / (h ? 0.54 : 0.4))
      s({
        fx: r,
        point: c,
        frame: a,
        age: l,
        index: i,
        size: _,
        last: h,
        axis: m,
        origin: f,
        fade: g,
        bloom: b,
        tint: p.tint,
        accent: p.accent,
        skill: p,
      })
    },
  }
}
function Qt(t, o) {
  return {
    aim(s, e) {
      return s.set(...t[e])
    },
    projectile(s, e, n, r, c, a, l) {
      let i = l.contacts[c] - l.hits[c],
        d = c === l.hits.length - 1,
        p = l.shots || c % 2,
        h = p ? 'shield' : 'tip',
        u = n[h],
        f = s.v().subVectors(e, u).normalize(),
        m = p ? n.normal : s.v().subVectors(n.tip, n.base).normalize(),
        { tint: _, accent: g } = l,
        b = r + i,
        w = r < -i ? s.current[h] : u,
        y = M(b, -0.18, -0.015, 0.02, 0.108)
      if ((s.glint(w, 0.24 * a, g, y), s.flash(e, r, a * (d ? 0.91 : 0.69), g), s.reduced)) {
        s.line(u, e, 0.036, _, M(r, -i, -0.023, 0.017, 0.157))
        return
      }
      let V = D(s, f, 0),
        S = s.v().crossVectors(V, f).normalize()
      ;(o({
        fx: s,
        point: e,
        frame: n,
        age: r,
        index: c,
        last: d,
        scale: a,
        skill: l,
        tint: _,
        accent: g,
        origin: u,
        axis: f,
        side: V,
        vertical: S,
        direction: m,
        flight: i,
      }),
        !(r < 0 || r > 0.81) &&
          (s.burst(e, r, _, d ? 56 : 24, 6.8 * a, {
            axis: f,
            spread: 0.85,
            lift: 0.43,
            life: 0.65,
            seed: c * 257,
            size: 1.24 * a,
          }),
          s.burst(e, r, g, d ? 27 : 14, 4.7 * a, {
            axis: s.v().copy(f).negate(),
            spread: 1.17,
            life: 0.44,
            seed: 56 + c * 121,
          })))
    },
  }
}
function dt(
  t,
  {
    arc: o = 0,
    bend: s = 0,
    twist: e = 0,
    phase: n = 0,
    width: r = 0.068,
    radius: c = 0,
    delay: a = 0,
    linger: l = 0.2,
    origin: i = t.origin,
    end: d = t.point,
    tint: p = t.tint,
    accent: h = t.accent,
  } = {},
) {
  let { fx: u, flight: f, scale: m, side: _, vertical: g, direction: b } = t,
    w = t.age + f - a
  if (w <= 0 || w >= f + l) return
  let y = M(w, 0, Math.min(0.035, f * 0.5), f, f + l),
    V = clampRef(w / f),
    S = clampRef((w - l) / f),
    L = Math.min(0.53, i.distanceTo(d) * 0.28),
    Z = (F, H) => {
      let G = S + (V - S) * H,
        J = 4 * G * (1 - G),
        rt = n + G * TAU * e
      ;(F.lerpVectors(i, d, G)
        .addScaledVector(b, L * (1 - G) ** 3 * J)
        .addScaledVector(_, J * (s + c * Math.cos(rt)))
        .addScaledVector(g, J * c * Math.sin(rt)),
        (F.y += J * o))
    },
    Q = m * r,
    j = 18 + Math.ceil(32 * Math.abs(e))
  ct(u, p, y, Q * 1.55, Z, j)
  let P = u.v(),
    A = u.v()
  Z(P, 0)
  for (let F = 1; F <= j; F++) {
    Z(A, F / j)
    let H = y * Math.sin((Math.PI * (F - 0.5)) / j)
    ;(u.line(P, A, Q * 1.24, p, H * 0.57), u.line(P, A, Q * 0.237, h, H * 1.76), P.copy(A))
  }
  u.glint(P, Q * 2.12, h, y * 0.81)
}
function Tt(...t) {
  return (o, s) => {
    let e = t.map(({ beats: n, lift: r, push: c, offset: a = 0, delay: l = 0 }, i) => {
      let d = n.map((b) => s.contacts[b] + l),
        p = d[0],
        h = d.at(-1),
        u = o.sample(s.hits[n.at(-1)]),
        f = n.map((b) => s.impactPoint(o, b)),
        m = f.at(-1).clone().sub(u.root).setY(0).normalize(),
        _ = m.clone().cross(v)
      for (let b of f) b.addScaledVector(_, a).setY(Math.max(0, b.y - 1.55))
      let g = createActor(114 + i, 'hero', 0, 0, Math.atan2(-m.x, -m.z))
      return (b, w) => {
        let y = b.clock,
          V = y - h,
          S = Math.min(b.clip.seconds, h + 0.92)
        if (
          ((g.opacity = 0.31 * M(y, Math.max(p - 0.63, 0), p - 0.04, Math.max(h, S - 0.27), S)),
          g.opacity <= 0.001)
        )
          return
        let L = d.findLastIndex((rt) => rt <= y),
          Z = L < 0 ? 0 : y - d[L],
          Q = f[Math.max(0, L)],
          j = f[L + 1] ?? Q,
          P = L < 0 || L === d.length - 1 ? 0 : k(y, d[L], d[L + 1]),
          A = L < 0 ? 0 : M(Z, 0, 0.057, 0.093, 0.25),
          F = w ? 0.24 : 0.54 + 0.46 * (b.charge ?? 1),
          H = clampRef(V / (0.19 + Math.sqrt(r * 0.17))),
          G = F * (c * easeOutCubic(H) + 0.09 * A),
          J = 0.093 * A * F * (L % 2 ? 1 : -1)
        ;((g.x = Q.x + (j.x - Q.x) * P + m.x * G + _.x * J),
          (g.z = Q.z + (j.z - Q.z) * P + m.z * G + _.z * J),
          (g.y = (Q.y + (j.y - Q.y) * P) * (1 - H) + F * 4 * r * H * (1 - H)),
          (g.flash = 0.48 * A),
          l && s.hitResponse && (g.impactTime = d[L]),
          L === -1 ? setClip(g, 'idle_combat', y, !0) : setClip(g, 'hit_combat_f', Z + 0.034),
          b.actors.push(g))
      }
    })
    return (n, r) => {
      n.actors.length = 1
      for (let c of e) c(n, r)
    }
  }
}
var po = 'shield',
  Go = 'tip',
  qa = 'gun_skill_l_jumptwistshot_a_all',
  d4 = 'gun_skill_l_jumptwistshot_b_all'
function Dt(t, o, s, e, n, r, c = 'direct', a = 0) {
  return {
    fire: t,
    land: o,
    hand: s,
    barrel: e,
    hit: n,
    point: r,
    kind: c,
    target: a,
    weight: c === 'spin' ? 0.78 : c === 'drop' ? 1.15 : 1,
  }
}
var p4 = [
    Dt(0.473, 0.57, po, 4, 2, [-1.21, 1.43, 2.15]),
    Dt(0.478, 0.692, Go, 1, 5, [-1.28, 1.08, 2.21]),
    Dt(0.864, 1.014, po, 2, 1, [-0.92, 1.27, 2.28], 'bank'),
    Dt(1.165, 1.342, po, 6, 4, [-0.37, 0.93, 2.35], 'bank'),
    Dt(1.514, 1.589, po, 3, 0, [0.29, 1.48, 2.41], 'spin'),
    Dt(1.643, 1.711, Go, 0, 3, [0.48, 1.21, 2.47], 'spin'),
    Dt(1.752, 1.824, po, 5, 2, [0.53, 1.47, 2.51], 'spin'),
    Dt(1.878, 1.951, Go, 1, 5, [0.68, 1.19, 2.58], 'spin'),
    Dt(2.069, 2.144, po, 4, 4, [0.92, 1.38, 2.62], 'spin'),
    Dt(2.337, 2.47, Go, 6, 3, [0.96, 1.4, 2.66], 'high'),
    Dt(2.378, 2.603, po, 7, 7, [1.01, 1.12, 2.7], 'finish'),
  ],
  h4 = [
    Dt(0.472, 0.576, po, 6, 3, [-0.89, 1.39, 2.7], 'direct', 1),
    Dt(0.824, 1.005, Go, 1, 4, [0.08, 1.21, 2.14], 'bank'),
    Dt(1.172, 1.33, po, 4, 0, [1.02, 0.98, 2.57], 'bank', 2),
    Dt(1.528, 1.61, po, 5, 2, [1.02, 1.48, 2.57], 'spin', 2),
    Dt(1.643, 1.71, Go, 3, 1, [0.08, 1.28, 2.14], 'spin'),
    Dt(1.75, 1.827, po, 1, 5, [0.08, 1.53, 2.14], 'spin'),
    Dt(1.877, 1.957, Go, 2, 0, [0.08, 1.23, 2.14], 'spin'),
    Dt(2.044, 2.122, po, 0, 4, [0.08, 1.46, 2.14], 'spin'),
    Dt(2.35, 2.51, Go, 7, 6, [0.08, 0.06, 2.14], 'drop'),
    Dt(2.35, 2.588, Go, null, 3, [-0.89, 0.06, 2.7], 'drop', 1),
    Dt(2.35, 2.666, Go, null, 7, [1.02, 0.06, 2.57], 'drop', 2),
  ]
function vn(t) {
  if (t.rounds || (t.clip !== qa && t.clip !== d4)) return t
  let o = t.clip === qa ? p4 : h4
  return {
    ...t,
    rounds: o,
    tapCount: t.hits.length,
    pauses: [0.775, 1.456, 2.262],
    hits: o.map((s) => s.fire),
    contacts: o.map((s) => s.land),
    targetAnchors: o.map((s) => s.hand),
    hitStops: o.map((s, e) => (e === o.length - 1 ? 0.041 : s.kind === 'spin' ? 0.006 : 0.014)),
  }
}
var Ee = 0.044
function T1(t, o, s, e, n, r, c, a) {
  let l = clampRef(n / r),
    i = clampRef((n - 0.105) / r)
  if (l <= i) return
  let d = k(i, 1, 0),
    p = (f, m) => {
      let _ = i + (l - i) * m
      f.copy(o)
        .multiplyScalar((1 - _) ** 2)
        .addScaledVector(e, 2 * _ * (1 - _))
        .addScaledVector(s, _ * _)
    }
  ct(t, c, d, a, p, 10)
  let h = t.v(),
    u = t.v()
  p(h, 0)
  for (let f = 1; f <= 8; f++) (p(u, f / 8), t.line(h, u, a * 0.32, c, d * 2.35), h.copy(u))
  t.glint(u, a * 2.1, c, d)
}
function u4(t, o, s, e, n, r, c) {
  let a = c.rounds[n],
    l = s[a.hand],
    i = a.land - a.fire,
    d = t.t - a.fire,
    p = a.hand === po ? c.accent : c.tint,
    h = a.kind === 'drop',
    u = a.kind === 'spin',
    f = h ? 1.17 : u ? 0.75 : 0.93
  if ((t.flash(o, e, f, p), t.reduced)) {
    t.line(l, o, 0.034, p, M(e, -i, -0.02, 0.014, 0.12))
    return
  }
  if (d < 0 || e > 0.48) return
  let m = a.hand === po ? s.normal : t.v().subVectors(s.tip, s.base).normalize()
  if (h) {
    let _ = t.target ? t.offset(t.target, v, 3.56) : t.v(0.08, 3.56, 2.14),
      g = 0.082
    a.barrel != null && T1(t, l, _, t.offset(l, m, 1.67), d, g, c.accent, 0.15)
    let b = t.v().lerpVectors(_, o, 0.33)
    ;((b.x += t.target ? [0, -1.24, 1.24][a.target] : (o.x - _.x) * 1.12),
      T1(t, _, o, b, d - g, i - g, a.target ? c.accent : c.tint, 0.147),
      t.mist(o, e * 2.8, 0.9, c.tint, 6))
  } else if (a.kind === 'bank') {
    let _ = t.offset(l, m, (l.y - t.floorY - 0.042) / Math.max(0.24, -m.y)),
      g = d - Ee
    ;(T1(t, l, _, t.v().lerpVectors(l, _, 0.5), d, Ee, p, 0.1),
      T1(t, _, o, t.v().lerpVectors(_, o, 0.5).addScaledVector(v, 0.72), g, i - Ee, p, 0.108),
      t.wave(_, g, 0.88, 0.28, p),
      t.burst(_, g, p, 18, 5.9, {
        axis: v,
        life: 0.29,
        seed: 81 * n,
      }),
      g >= 0 && t.glint(_, 0.35, p, k(g, 0.15, 0.022)))
  } else {
    let _ = u ? 0.43 : a.kind === 'high' ? 2.15 : 1.21,
      g = t.offset(l, m, _)
    ;((g.y += u ? 0 : a.kind === 'finish' ? -0.45 : 0.32), T1(t, l, o, g, d, i, p, u ? 0.089 : 0.125))
  }
  t.burst(o, e, p, u ? 14 : 26, 5.8, {
    axis: h ? v : t.v().subVectors(o, l).normalize(),
    life: 0.37,
    lift: 0.33,
    seed: 173 * n,
  })
}
function f4(t, o, s) {
  let e = M(t.t, 1.402, 1.54, 2.017, 2.16)
  if (!(!e || t.reduced))
    for (let n of [po, Go])
      ct(t, n === po ? s.accent : s.tint, 0.72 * e, 0.055, (r, c) => t.point(t.t - 0.105 * (1 - c), n, r), 13)
}
function ja(t) {
  let { rounds: o } = t,
    s = [...new Set(o.map((e) => e.target))]
  return {
    projectile: u4,
    cast: f4,
    aim: (e, n) => e.fromArray(o[n].point),
    spawnTargets: Tt(
      ...s.map((e) => ({
        beats: o.flatMap((n, r) => (n.target === e ? [r] : [])),
        lift: s.length > 1 ? 0.13 : 0.24,
        push: s.length > 1 ? 0.46 : 0.76,
      })),
    ),
    view: {
      ...t.view,
      distance: 1.76,
      lead: 1.15,
    },
  }
}
var m4 = {
    barrels: [0.32, 'shear'],
    contacts: [0.36, 'depth'],
    collapse: [0.9, 'depth'],
    motion: [0.56, 'wind'],
    tails: [0.76, 'wind'],
    tracers: [0.22, 'shear'],
  },
  _4 = {
    gun_skill_a_spinner_all: [2, 4, 0, 5, 6],
    gun_skill_b_all: [7],
    gun_skill_c_d_merge: [6, 3, 0, 4, 1, 7],
    gun_skill_c_upperatk: [6],
    gun_skill_d_airspinatk_all: [0, 2, 5, 3, 1, 7],
    gun_skill_e_ex_all: [6, 2, 4, 7],
    gun_skill_f_spiralshot: [3, 6],
    gun_skill_g_rapid_explosion_all: [1, 6, 4, 0, 5, 7],
    gun_skill_h_360d_twistshoot: [0, 4, 3, 2, 6],
    gun_skill_i_boosterattack: [7, 6],
    gun_skill_j_uppercut_a: [4, 0],
    gun_skill_k_uppercut_b: [7],
    gun_atk_2combo_all: [2, 5],
    gun_atk_3combo_all: [1, 3, 0, 7],
    gun_atk_4comboshoot_a_all: [4, 1, 5, 6],
    gun_atk_4comboshoot_b_all: [0, 6, 7],
    gun_atk_8combo_all: [5, 2, 0, 6, 1, 7],
  }
function g4(t, o, s, e) {
  let n = t.at(-1).kind === 'drop'
  ;(s(0.04, 0, 0.22, n ? 0.79 : 0.91, -0.23),
    s(0.73, 3, 0.16, 1.32, 0.22),
    s(1.164, 4, 0.21, n ? 0.83 : 0.97, 0.15),
    s(1.42, 0, 0.17, 0.88, -0.22),
    s(2.139, 2, 0.19, 1.18, -0.12))
  for (let [r, c] of t.entries()) {
    let a = c.kind === 'spin',
      l = c.kind === 'drop',
      i = r === t.length - 1,
      d = c.hand === 'shield' ? -1 : 1,
      p = [1.04, 0.97, 1.11, 0.94, 1.02][r % 5],
      h = c.point[0] * 0.22
    if (c.barrel != null) {
      let f = a ? 0.32 : c.barrel >= 6 ? 0.45 : 0.36
      o(c.fire, 'barrels', c.barrel, f, p, d * 0.26, {
        beat: r,
      })
    }
    ;(c.kind === 'bank' &&
      (e(c.fire + Ee, r % 4, 0.31, d * 0.42), o(c.fire + Ee, 'contacts', 5, 0.19, 1.3, d * 0.34)),
      l && e(c.land - 0.059, r % 4, 0.21, h * 2),
      c.kind === 'high' && s(c.fire + 0.015, 1, 0.21, 1.19, -0.27),
      r === 0 &&
        o(c.land + 0.075, 'tails', 0, 0.14, 1.27, 0.24, {
          follow: r,
        }))
    let u = i ? 0.67 : a ? 0.39 : l ? 0.52 : 0.46
    ;(o(c.land, i ? 'collapse' : 'contacts', i ? (n ? 1 : 2) : c.hit, u, i ? 1.08 : 1 / p, h, {
      beat: r,
      impact: !0,
    }),
      i && o(c.land + 0.018, 'tails', 2, 0.28, 1.13, -0.1))
  }
}
function os(t, o, s, e, n, r, c) {
  let [a, l] = m4[o]
  return {
    at: t,
    name: '/app/motions/gunner/' + o + '.mp3',
    offset: s * a,
    gate: a - 0.008,
    fallback: l,
    level: e,
    rate: n,
    pan: r,
    ...c,
  }
}
function Pa(t) {
  let { clip: o, hits: s, contacts: e, charge: n, voice: r, rounds: c } = vn(t),
    a = []
  function l(g, b, w, y, V, S, L) {
    a.push(os(g, b, w, y, V, S, L))
  }
  function i(g, b, w, y, V) {
    l(g, 'motion', b, w, y, V, {
      sync: !0,
    })
  }
  function d(g, b, w, y) {
    l(g, 'tracers', b, w, 1, y)
  }
  let p = () => ({
    cues: a.sort((g, b) => g.at - b.at),
    pitch: r.pitch,
    charge: n,
  })
  if (c) return (g4(c, l, i, d), p())
  let h = o === 'gun_skill_c_d_merge',
    u = o === 'gun_skill_d_airspinatk_all',
    f = o === 'gun_atk_4comboshoot_b_all',
    m = o === 'gun_skill_b_all' || o === 'gun_skill_k_uppercut_b',
    _ = e.at(-1)
  n
    ? (i(0.12, 3, 0.23, 0.84, 0.16),
      l(n - 0.77, 'tails', 3, 0.26, 0.87, -0.15, {
        sync: !0,
      }),
      i(n - 0.62, 5, 0.12, 0.88, -0.08),
      i(n + 0.004, 2, 0.21, 0.25 / (s[0] - n - 0.004), 0.09))
    : h || u
      ? (i(0.009, 0, 0.23, u ? 1.21 : 0.98, -0.2),
        h &&
          (i(e[0], 4, 0.18, 0.76, 0.24),
          l(e[0], 'tails', 3, 0.26, 1.14, -0.24, {
            sync: !0,
            follow: 0,
          })),
        i(_ - 0.255, 2, 0.28, 1, -0.11))
      : i(Math.max(0.01, s[0] - 0.34), s[0] > 0.49 ? 3 : 0, 0.151, 1.17, -0.13)
  for (let [g, b] of s.entries()) {
    let w = e[g],
      y = w - b,
      V = g === s.length - 1,
      S = g % 2 ? -1 : 1,
      L = _4[o][g],
      Z = u ? 1.12 - g * 0.047 : [1, 0.98, 1.06, 0.94, 1.02, 0.96][g],
      Q = V ? 0.5 : L >= 6 ? 0.45 : u || h ? 0.345 : 0.404
    if (
      (l(b, 'barrels', L, Q, Z, S * 0.23, {
        beat: g,
      }),
      y > 0.18 && !(V && h))
    ) {
      let A = V && f ? 0.43 : 0.24
      i(b + y * A, 1, V ? 0.2 : 0.133, 0.15 / (y * (1 - A)), -0.29 * S)
    }
    let j = V && (h || u || m),
      P = j ? (h ? 0 : u ? 1 : 2) : V ? 6 + (g % 2) : (L + g * 2) % 6
    if (
      (l(
        w,
        j ? 'collapse' : 'contacts',
        P,
        j ? 0.78 : V ? 0.61 : u ? 0.31 : 0.38,
        V ? 1 : 1.02 / Z,
        -0.071 * S,
        {
          beat: g,
          impact: !0,
        },
      ),
      o === 'gun_skill_g_rapid_explosion_all' &&
        g % 2 === 1 &&
        l(w, 'tails', 2, V ? 0.32 : 0.24, 1.31 - g * 0.085, S * 0.19, {
          follow: g,
        }),
      (h || u) && !V)
    ) {
      let A = Math.min(0.075, (s[g + 1] - w) * 0.31)
      ;(d(b + A, g % 4, 0.148, -0.42 * S), d(b + 2 * A, (g + 1) % 4, 0.111, 0.43 * S))
    } else if (o === 'gun_atk_8combo_all' || o === 'gun_atk_2combo_all') {
      let A = o === 'gun_atk_8combo_all' ? 0.024 : 0.055,
        F = (A === 0.055 ? 0.26 : -0.31) * S
      ;(l(b + A, 'barrels', (L + 3) % 6, 0.28, 1.08 / Z, F),
        l(w + A, 'contacts', (L + g + 3) % 6, V ? 0.38 : 0.29, 1.09 * Z, -F, {
          follow: g,
        }))
    } else
      V &&
      ['gun_skill_b_all', 'gun_skill_e_ex_all', 'gun_skill_j_uppercut_a', 'gun_skill_k_uppercut_b'].includes(
        o,
      )
        ? l(b, 'barrels', (L + 2) % 6, 0.24, 1.13, -0.29 * S)
        : V &&
          o === 'gun_skill_a_spinner_all' &&
          (l(b + 0.026, 'barrels', 1, 0.29, 1.14, -0.31), l(w + 0.026, 'contacts', 4, 0.31, 0.98, 0.18))
  }
  if (((h || u || f || m) && l(_ + 0.017, 'tails', 2, 0.32, u ? 1.21 : 0.93, 0.08), u)) {
    l(_ + 0.157, 'tails', 1, 0.214, 0.94, -0.32)
    for (let [g, b] of [-0.68, 0.07, 0.71].entries()) d(_ + 0.157 + 0.02 * g, g, 0.27 - 0.025 * g, b)
  } else if (h)
    (l(_ + 0.109, 'contacts', 7, 0.36, 0.81, 0),
      l(_ + 0.13, 'tails', 0, 0.24, 0.94, 0.39),
      l(_ + 0.13, 'tails', 1, 0.172, 0.72, -0.37))
  else if (f) (l(_ + 0.063, 'contacts', 3, 0.43, 1.03, -0.42), l(_ + 0.126, 'contacts', 7, 0.54, 0.89, 0.42))
  else if (m) l(_ + 0.089, 'contacts', 6, 0.35, 0.86, -0.18)
  else if (o === 'gun_skill_g_rapid_explosion_all' || o === 'gun_skill_h_360d_twistshoot') {
    let g = o === 'gun_skill_h_360d_twistshoot'
    for (let b = 0; b < (g ? 5 : 4); b++) {
      let w = _ + (g ? 0.047 + b * 0.034 : 0.106 + b * 0.033)
      g
        ? d(w, b % 4, 0.17, b * 0.27 - 0.54)
        : l(w, 'contacts', b, 0.23, 1.17 - b * 0.109, b % 2 ? -0.39 : 0.39)
    }
  } else
    o === 'gun_atk_8combo_all'
      ? (l(e[2] + 0.076, 'tails', 0, 0.22, 0.85, -0.26, {
          follow: 2,
        }),
        i(s[3] - 0.48, 3, 0.24, 0.98, 0.22),
        l(_ + 0.08, 'tails', 1, 0.16, 1.2, 0.42))
      : o === 'gun_atk_3combo_all'
        ? (i(s.at(-1) - 0.74, 3, 0.29, 0.83, -0.21), i(s.at(-1) - 0.255, 2, 0.24, 1, 0.12))
        : o === 'gun_skill_a_spinner_all'
          ? d(_ + 0.026, 3, 0.27, -0.31)
          : o === 'gun_skill_i_boosterattack' && i(0.29, 4, 0.27, 1.42, 0.21)
  return p()
}
var b4 = {
  attack: [2, 0, 5, 6],
  arc: [1, 4, 0, 5, 2, 3, 6],
  sky: [3, 0, 5, 2, 1, 7],
  tempest: [6, 0, 2, 5, 3, 1, 7],
  starfall: [7],
  counter: [4, 6],
  ult: [0, 2, 5, 3, 1, 4],
}
function w4(t, o) {
  return o.map((s, e) => {
    let n = e === o.length - 1 && t !== 'ult',
      r = t === 'ult' || (t === 'tempest' && e > 0 && !n),
      c = e % 2 ? -1 : 1,
      a = [1, 0.95, 1.07, 0.98, 1.04, 0.91, 1.02][e],
      l = t === 'starfall' || (t === 'tempest' && n),
      i = os(0, 'barrels', s, n ? 0.42 : r ? 0.235 : 0.32, a, c * 0.24),
      d = os(
        0,
        l ? 'collapse' : 'contacts',
        l ? 2 : n ? 6 + (e % 2) : (s + 2 * e) % 6,
        n ? 0.55 : r ? 0.3 : 0.37,
        1 / a,
        -c * 0.08,
        {
          impact: !0,
        },
      )
    r && ((i.gate = 0.115), (d.gate = 0.135))
    let p = n || !e ? os(0.04, 'tails', n ? 2 : 0, n ? 0.21 : 0.095, 1.17, -0.14 * c) : null
    return {
      muzzle: i,
      hit: d,
      tail: p,
    }
  })
}
var zr = Object.fromEntries(Object.entries(b4).map(([t, o]) => [t, w4(t, o)])),
  yn = {
    hit: os(0, 'collapse', 0, 0.67, 1, 0, {
      impact: !0,
    }),
    tail: os(0.025, 'tails', 2, 0.32, 0.95, 0.07),
  }
function Ta(t) {
  if (t.kind === 'finish') return yn
  let { skill: o, index: s = 0, crown: e } = t,
    n = zr[o]
  if (!n) return
  let r = o === 'ult' && !t.fusion ? Math.floor(s / 3) : s
  return n[e != null ? (r + 1 + (s % 3)) % n.length : r]
}
var v4 = {
  plate: ['fists/plate-1.mp3', 'fists/plate-2.mp3'],
  hide: ['fists/hide-1.mp3', 'fists/hide-2.mp3'],
}
function h6(t) {
  let o = v4[t] ?? [],
    s = 0,
    e = {
      cues: [
        {
          name: 'depth',
        },
        ...o.map((c) => ({
          name: c,
        })),
      ],
    }
  function n(c, a, l) {
    let { armored: i, side: d, weight: p } = l.impact,
      h = a.level * (i ? 0.83 : 1),
      u = d * 0.08
    ;(c.play({
      ...a,
      level: h,
      pan: u,
      contact: !0,
    }),
      o.length &&
        c.play(
          {
            name: o[s++ % o.length],
            pan: u,
            level: h * (t === 'plate' ? 0.52 : 0.66),
            gate: i ? 0.078 : 0.095 + p * 0.12,
            rate: (1.26 - 0.32 * p) * (i ? 1.11 : 1),
          },
          0.007,
        ))
  }
  function r(c, a) {
    if (a.kind === 'parry' && a.perfect)
      c.play({
        name: 'depth',
        rate: 1.17,
        level: 0.25,
        gate: 0.16,
        impact: !0,
      })
    else if (a.impact) {
      let { hit: l, tail: i } = Ta(a) ?? yn
      ;(n(c, l, a), i && c.play(i, i.at))
    }
  }
  return {
    score: e,
    play: r,
    strike: n,
  }
}
function Ia(t, o) {
  let s = Pa({
      ...t,
      voice: o,
    }),
    { contacts: e, clip: n } = t,
    r = e.map(() => []),
    c = new Set()
  for (let i of s.cues) {
    let d = i.impact ? i.beat : (i.follow ?? (i.at > e.at(-1) ? e.length - 1 : null))
    d == null ? c.add(i) : r[d].push(i)
  }
  function a(i, { from: d, to: p, time: h }, u) {
    let f = e.at(-1)
    if (!u && s.cues[d].at > f) return
    let m = !u && h >= f ? s.cues.length : p
    for (let _ = d; _ < m; _++) {
      let g = s.cues[_]
      ;(!u || c.has(g)) && i.play(g, Math.max(0, g.at - h))
    }
  }
  function l(i) {
    function d(p, h) {
      for (let u of r[h.index]) u.impact ? i.strike(p, u, h) : p.play(u, u.at - e[h.index])
    }
    return {
      score: s,
      play: (p, h) => a(p, h, !0),
      contact: d,
    }
  }
  return {
    clip: n,
    score: s,
    advance: P1(t, s),
    play: a,
    swings: l,
  }
}
function u6({ skills: t, paired: o }, s) {
  let e = new Set(),
    n = {
      cues: [],
    },
    r = t.find((p) => p.id === 'starfall'),
    c = os(0, 'motion', 3, 0.23, 0.86, 0.13),
    a = {
      arc: os(0, 'motion', 0, 0.16, 1.14, -0.24),
      sky: os(0, 'motion', 4, 0.22, 0.92, 0.26),
    }
  for (let p of t) {
    if (p.technique) continue
    let h = p.id === 'guard' ? 'counter' : p.id
    zr[h] && e.add(h)
  }
  ;(o && e.add('ult'),
    r && ((n.charge = r.perfectStart), (n.pitch = 0.91), n.cues.push(c)),
    e.has('arc') && n.cues.push(a.arc),
    (e.has('sky') || e.has('tempest')) && n.cues.push(a.sky))
  for (let p of e) for (let { muzzle: h, hit: u, tail: f } of zr[p]) (n.cues.push(h, u), f && n.cues.push(f))
  e.has('ult') && n.cues.push(yn.hit, yn.tail)
  let l = new Set(),
    i = !1
  function d(p, h) {
    l.clear()
    let { attack: u, clock: f, events: m, weapon: _ } = p,
      b = r && _ === 'gunner' && u?.id === 'starfall' && u.release == null
    ;(b
      ? (i || h.play(c), h.charge(n.pitch, Math.min(1, (f - u.start) / n.charge)))
      : i && h.charge(null, null),
      (i = b))
    for (let w of m) {
      let { actor: y, kind: V, skill: S } = w
      if (w.technique || !y || !(isHero(y) || isPrimaryEcho(y)) || (w.weapon ?? y.weapon ?? _) !== 'gunner')
        continue
      if (a[V] && (e.has(V) || (V === 'sky' && e.has('tempest')))) {
        ;(h.play(a[V]), l.add(w))
        continue
      }
      let L = V === 'finish' ? 'ult' : S
      if ((V !== 'bolt' && V !== 'finish') || !e.has(L)) continue
      let Z = Ta(w)
      Z &&
        (l.add(w),
        Z.muzzle && h.play(Z.muzzle),
        !s && w.impact && (h.play(Z.hit), Z.tail && h.play(Z.tail, Z.tail.at)))
    }
  }
  return {
    scores: e.size ? [n] : [],
    update: d,
    covers: (p) => l.has(p),
  }
}
var y4 = new Set(['hit', 'heavy', 'cut', 'bolt', 'finish'])
function Ca(t) {
  let o = t.damage ?? t.impactPower
  if (!y4.has(t.kind) || !(o > 0)) return null
  let s = t.armor < 1,
    e = t.kind === 'finish' ? 1 : Math.min(1, Math.sqrt(o / 150)),
    n = t.index % 2 ? -1 : 1,
    r = t.hand === 'left' ? -1 : t.hand === 'right' ? 1 : n,
    c = t.kind === 'cut' || (t.kind === 'bolt' && !t.finisher),
    a = e * e * (c ? 0.65 : 1) * (s ? 0.55 : 1)
  return {
    weight: e,
    side: r,
    armored: s,
    kick: a,
    overhead: !!t.overhead,
  }
}
var mp = {}
defineGetters(mp, {
  details: () => Zi,
  icons: () => ji,
  skills: () => fp,
  voice: () => qi,
})
var W = [1, 0.306, 0.038],
  C = [1, 0.59, 0.147],
  Y = [1, 0.84, 0.52],
  R = [0.34, 0.89, 1],
  U = [0.026, 0.255, 1],
  $ = [0.012, 0.82, 0.89],
  wt = [0.29, 0.076, 1]
function mt(t, o, s = C) {
  if (!o) return
  let { base: e, tip: n } = t.current
  ;(t.line(e, n, 0.092, s, 0.64 * o), t.line(e, n, 0.016, Y, 2 * o), t.glint(n, 0.18, s, o))
}
function _t(t, o, s, e = C) {
  if (!o) return
  let { shield: n, normal: r, up: c } = t.current,
    a = t.v().crossVectors(c, r).normalize(),
    l = t.offset(n, r, 0.09)
  ;(t.veil.plane(l, a, c, s, s, e, o, T.seal, t.t * 0.46), t.glint(l, 0.4, R, o * 0.87))
}
function Io(t, o, s, e = 1) {
  ;(t.burst(o, s, C, 91, 6.4 * e, {
    seed: 48,
    life: 1.05,
    lift: 0.7,
    size: e,
  }),
    t.burst(o, s, R, 43, 9 * e, {
      seed: 34,
      life: 0.51,
      lift: 0.4,
      size: e * 0.8,
    }))
}
function ot(t, o, s, e, n = U) {
  e && (t.light.disc(o, s, n, e, vt.flare), t.light.disc(o, s * 0.58, R, e * 0.22, vt.flare))
}
function Nt(t, o, s, e, n, r, c, a = 1) {
  if (!n || t.reduced) return
  let l = t.v(),
    i = t.v()
  for (let d = 0; d < c; d++) {
    let p = 6 * d,
      h = (I(p) + t.t * (0.45 + I(p + 1) * 0.87)) % 1,
      u = I(p + 2) * TAU + a * h * 1.45,
      f = s * (0.32 + I(p + 3) * 0.68) * (1 - 0.32 * h),
      m = 0.005 + 0.012 * I(p + 4),
      _ = Math.sin(h * Math.PI) * n
    ;(l.set(Math.cos(u) * f, e * h, Math.sin(u) * f).add(o),
      i.copy(l).addScaledVector(v, m * 4),
      (i.x -= Math.sin(u) * a * m * f * 1.7),
      (i.z += Math.cos(u) * a * m * f * 1.7),
      t.line(l, i, m, r, _ * 2.3),
      d % 6 === 0 && t.light.flare(l, m * 6, m * 6, r, _, vt.star))
  }
}
var Ye = 0.552,
  jr = 0.728,
  Zr = 0.806,
  ws = 1.144,
  Qr = [-1, 0, 1]
function qr(t, o, s) {
  let e = 0.036 * Math.abs(o),
    n = k(s, Zr + e, ws + e),
    r = M(s, ws + e - 0.08, ws + e, ws + e + 0.02, 1.36 + e)
  ;((t.x = o * (1.68 - 0.6 * n + 0.24 * Math.sin(Math.PI * n))), (t.y = 0.38 * Math.sin(Math.PI * n)))
  let c = 5.12 + 0.89 * o - 0.29 * Math.abs(o),
    a = 2.06 - 0.26 * Math.abs(o) + 0.23 * o
  t.z = c + (a - c) * n - 0.19 * r
}
function M4() {
  let t = Qr.map((o) => createActor(103 + o, 'hero', 0, 0, Math.PI))
  return (o) => {
    let s = o.clock
    for (let e = 0; e < t.length; e++) {
      let n = t[e],
        r = Qr[e],
        c = Math.abs(r) * 0.036,
        a = s - jr - c
      ;(qr(n, r, s),
        (n.yaw = Math.PI + 0.45 * r),
        (n.opacity = M(s, 0, 0.23, 1.432, 1.697) * 0.29),
        setClip(n, 'hit_combat_f', Math.max(0, a)),
        (o.actors[e + 1] = n))
    }
  }
}
function k4(t, o, s, e, n, r) {
  let c = t.v().subVectors(s, o),
    a = c.length(),
    l = c.normalize(),
    i = t.v().crossVectors(l, v).normalize(),
    d = t.v().crossVectors(i, l).normalize(),
    p = 23,
    h = a / p,
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v()
  for (let b = 0; b < p; b++) {
    let w = (b + 0.5) / p,
      y = (b * Math.PI) / 2 + r * 0.6 + t.t * 3.9,
      V = Math.sin(Math.PI * w) * (1 - n),
      S = r + w * 7 - 16 * t.t
    ;(f
      .lerpVectors(o, s, w)
      .addScaledVector(i, V * Math.sin(S) * 0.3)
      .addScaledVector(d, V * (0.36 * Math.cos(S) - 0.32)),
      u.copy(l).multiplyScalar(0.71 * h),
      m
        .copy(i)
        .multiplyScalar(Math.cos(y))
        .addScaledVector(d, Math.sin(y))
        .multiplyScalar(Math.min(0.058, 0.34 * h)))
    let L = Math.max(0, 1 - Math.abs((1 - w) * 2.8 - (t.t - 0.75) * 7))
    _.copy(f).add(u)
    for (let Z = 1; Z <= 10; Z++) {
      let Q = (TAU * Z) / 10
      ;(g.copy(f).addScaledVector(u, Math.cos(Q)).addScaledVector(m, Math.sin(Q)),
        t.line(_, g, 0.011, Z < 6 ? R : C, (0.91 + L * 1.7) * e),
        _.copy(g))
    }
    b % 4 === 1 && t.glint(f, 0.068 + 0.1 * L, $, e * 0.76)
  }
  t.light.line(o, s, 0.087, U, n * e * 0.29)
}
function V4(t, o, s) {
  let { t: e } = t,
    n = Math.abs(o) * 0.036,
    r = t.v()
  qr(r, o, e)
  let c = t.offset(r, v, 0.97),
    a = jr + n,
    l = e - a,
    i = M(e, a - 0.032, a + 0.044, 1.141, 1.432),
    d = e - ws - n,
    p = M(e, Ye - 0.03, Ye + 0.098, 1.087, 1.31),
    h = t.floor(r),
    u = M(e, 0.13, 0.48, 1.15, 1.55)
  if ((ot(t, h, 0.87, 0.24 * u, U), t.arc(h, v, 0.49, o + e * 2.48, 5.71, 0.017, C, 1.49 * u, 32), p)) {
    let _ = k(e, Ye, a),
      g = t.v().lerpVectors(s, c, _)
    g.y += 0.44 * Math.sin(_ * Math.PI)
    let b = M(e, a - 0.06, a + 0.097, 1.107, 1.25)
    ;(k4(t, s, g, p, b, o), t.glint(g, 0.18, R, p * 1.4))
  }
  if ((t.flash(c, l, 0.46, $), i)) {
    let _ = 0.47 + 0.34 * k(l, 0.16, 0)
    for (let g of [-1, 1]) {
      let b = t.v(g * 0.31, 1, 0.15 * o).normalize()
      t.arc(c, b, _, g * e * 8, 5.63, 0.025, g < 0 ? C : $, 2.26 * i, 36)
    }
    if (!t.reduced && e > 0.825)
      for (let g = 0; g < 16; g++) {
        let b = t.v(I(g + 93) - 0.5, I(g + 41) * 1.43 + 0.15, 0).add(r),
          w = t.v().copy(b)
        ;((w.z += I(g * 21) * 1.27 * M(e, 0.79, 0.92, 1.084, 1.238)), t.light.line(b, w, 0.026, R, i * 0.68))
      }
  }
  let f = t.v()
  qr(f, o, ws + n)
  let m = t.floor(f)
  ;(t.wave(m, d, 1.19, 0.39, C, 0.83),
    t.burst(m, d, $, 43, 5.24, {
      seed: 171 + o,
      lift: 0.91,
      life: 0.55,
    }),
    t.mist(m, d, 0.93, U, 7))
}
function S4(t) {
  let {
      t: o,
      current: { shield: s, root: e },
    } = t,
    n = M(o, 0.022, 0.371, 0.552, 0.85),
    r = M(o, 0.441, 0.617, 1.076, 1.37),
    c = t.v(0, 0.027, 1.83)
  ;(_t(t, n * 0.73, 0.4 + 0.31 * n, C),
    t.illuminate(s, $, 1.61 * r),
    Nt(t, e, 1.24, 1.83, n, $, 48),
    t.flash(t.at(Ye).shield, o - Ye, 0.72, C))
  for (let i of Qr) V4(t, i, s)
  let a = o - ws
  ;(t.flash(t.offset(c, v, 0.82), a, 0.83, Y), t.wave(c, a, 2.51, 0.53, $, 1.05))
  let l = M(o, 0.762, 1.114, 1.238, 1.644)
  ;(t.veil.disc(c, 1.49 + 0.43 * k(a, 0.22, -0.18), C, l * 0.76, T.seal, -o * 0.46),
    t.burst(c, a, C, 82, 6.4, {
      life: 0.57,
      lift: 0.83,
    }))
}
var Aa = {
  clip: 'sword_shield_coolswordshield_attack_c_throw',
  label: 'Shield pull',
  icon: '/app/motions/sword-shield/pull.svg',
  style: 'pull',
  hits: [Ye, ws],
  contacts: [jr, ws],
  pauses: [Zr],
  view: {
    turn: -1.72,
    pitch: 0.297,
    distance: 1.95,
    lead: 3.02,
  },
  focus(t) {
    let o = k(t, Zr, 1.39)
    return {
      lead: 3.02 - 2 * o,
      distance: 1.95 - 0.68 * o,
    }
  },
  spawnTargets: M4,
  draw: S4,
}
var Ke = 0.666,
  fe = 0.86,
  I1 = [1, 0.055, 0.014],
  Ra = [
    [-1.64, 1.89],
    [0.02, 2.71],
    [1.62, 1.94],
  ]
function L4() {
  let t = Ra.map(([o, s], e) => createActor(106 + e, 'hero', o, s, 0))
  return (o) => {
    let s = o.clock
    for (let [e, n] of t.entries()) {
      let r = k(s, fe - 0.04, fe + 0.18)
      ;((n.yaw = Math.atan2(-n.x, -n.z) + (e === 2 ? -1.75 : 1.75) * (1 - r)),
        (n.opacity = 0.4 * M(s, 0, 0.26, 1.093, 1.316)),
        setClip(n, 'idle_combat', s + 0.13 * e, !0),
        (o.actors[e + 1] = n))
    }
  }
}
function z4(t, o, s) {
  let e = t.offset(o, v, 2.09 + 0.16 * k(t.t, 0.81, 0.98)),
    n = 0.34 * s
  for (let r of [-1, 1]) {
    let c
    for (let a = 0; a <= 25; a++) {
      let l = a / 25,
        i = t.offset(e, t.light.right, n * (2 * l - 1))
      ;(i.addScaledVector(t.light.up, r * n * Math.sin(l * Math.PI) * 0.56),
        c && (t.line(c, i, 0.055, I1, s), t.line(c, i, 0.016, C, s * 2.4)),
        (c = i))
    }
  }
  ;(t.light.line(t.offset(e, t.light.up, -n * 0.51), t.offset(e, t.light.up, n * 0.51), 0.069, Y, s * 2.7),
    t.glint(e, n * 0.57, I1, s))
}
function Z4(t) {
  let {
      t: o,
      current: { root: s, shield: e },
    } = t,
    n = M(o, 0.12, 0.54, 0.748, 1.15)
  ;(_t(t, n, 0.46 + 0.24 * n, C), t.illuminate(e, W, 1.23 * n), Nt(t, s, 0.93, 2.31, n, W, 65))
  let r = t.at(Ke).shield
  ;(t.flash(r, o - Ke, 0.95, C), t.wave(t.floor(r), o - Ke, 3.54, 0.51, W, 1.32))
  let c = M(o, 0.81, 0.89, 1.09, 1.31)
  for (let [a, l] of Ra) {
    let i = t.v(a, 0.028, l),
      d = t.offset(i, v, 0.98),
      p = k(o, Ke, fe),
      h = M(o, Ke, 0.72, 0.85, 1.09)
    if (h) {
      let u, f
      for (let m = 0; m <= 36; m++) {
        let _ = m / 36,
          g = _ * p,
          b = t.v().lerpVectors(r, d, g)
        b.y += 0.52 * Math.sin(g * Math.PI)
        let w = t.offset(b, v, 0.26 * Math.sin(_ * Math.PI))
        ;(m && t.veil.ribbon(u, b, w, f, W, h, (m - 1) / 36, _), (u = b), (f = w))
      }
      t.glint(u, 0.17, Y, h)
    }
    if (
      (t.burst(d, o - fe, I1, 42, 4.2, {
        life: 0.39,
        gravity: 1,
      }),
      t.flash(d, o - fe, 0.53, W),
      c)
    ) {
      ;(z4(t, i, c), ot(t, i, 0.78, c * 0.45, I1), t.arc(i, v, 0.5, o * 3, 6.17, 0.018, W, c * 2.5))
      let u = t.v(-a, 0, -l).normalize(),
        f = t.v().crossVectors(u, v),
        m = t.offset(i, u, 0.67 + 0.47 * k(o, fe, 1.22))
      for (let _ of [-1, 1]) {
        let g = t.offset(m, u, -0.28).addScaledVector(f, _ * 0.17)
        t.light.line(g, m, 0.043, I1, c * 3.7)
      }
    }
  }
}
var Fa = {
  clip: 'sword_shield_coolswordshield_attack_b_throw',
  label: '挑战',
  icon: '/app/motions/sword-shield/challenge.svg',
  style: 'rally',
  hits: [Ke],
  contacts: [fe],
  view: {
    turn: -1.31,
    pitch: 0.22,
    distance: 1.59,
    lead: 1.45,
  },
  spawnTargets: L4,
  draw: Z4,
}
var Je = 1.064,
  C1 = 1.54,
  Xe = [0.049, 0.94, 0.46],
  Mn = 1.85,
  kn = 0.65,
  Pr = 2.47,
  Tr = 3.25,
  Da = 0.64
function Q4() {
  let t = createActor(110, 'hero', Mn, kn, 0)
  t.previewTarget = !1
  let o = createActor(111, 'hero', Pr, Tr, Math.atan2(Mn - Pr, kn - Tr))
  return (s, e) => {
    let n = s.clock
    ;((t.opacity = 0.4 * M(n, 0, 0.32, 2.61, 3.24)), setClip(t, 'idle_combat', n, !0))
    let r = n - Da + 0.386
    ;((o.opacity = 0.39 * M(n, 0, 0.21, 1.38, 1.98)),
      r < 0 || r > 0.94 ? setClip(o, 'idle_combat', n, !0) : setClip(o, 'combo_attack_01_01', r))
    let c = M(n - C1, 0, 0.043, 0.091, 0.24)
    ;((s.hero.pitch = e ? 0 : -0.078 * c), (s.hero.flash = 0.28 * c), (s.actors[1] = t), (s.actors[2] = o))
  }
}
function q4(t, o, s, e) {
  let n = t.offset(o, v, 1),
    r = 0.57 + 0.17 * s + 0.14 * e
  ;(ot(t, o, 1.15, 0.45 * s, Xe), t.veil.disc(o, r * 1.16, Xe, s * 0.86, T.seal, t.t * 0.58))
  let c, a
  for (let i = 0; i <= 52; i++) {
    let d = i / 52,
      p = (d - 0.5) * 4.81 * k(t.t, 0.21, 0.64),
      h = t.v(r * Math.sin(p), 0, r * Math.cos(p)).add(o),
      u = t.v().lerpVectors(h, n, 0.23)
    ;((u.y += 2.04 + 0.12 * Math.cos(p * 5)),
      i &&
        (t.veil.quad(c, h, u, a, Xe, 0.43 * s, T.glass, (i - 1) / 26 - 1, d * 2 - 1, e),
        t.line(a, u, 0.014, R, s * 1.24)),
      (c = h),
      (a = u))
  }
  let l = t.offset(n, v, 1.26)
  for (let i of [v, t.light.right]) {
    let d = t.offset(l, i, -0.19),
      p = t.offset(l, i, 0.19)
    t.light.line(d, p, 0.056, Xe, s * 3.1)
  }
}
function j4(t) {
  let {
      t: o,
      current: { shield: s },
    } = t,
    e = t.v(Mn, 0.023, kn),
    n = t.v(Mn, 1.15, kn + 0.7),
    r = t.at(C1).shield,
    c = M(o, 0.19, 0.69, 2.17, 2.84),
    a = k(o, Je, C1),
    l = o - C1,
    i = M(o, 0.81, 1.12, 1.54, 2.12)
  ;(c && q4(t, e, c, a), _t(t, c, 0.5 + 0.41 * i, $), t.illuminate(s, U, 1.31 * c))
  let d = M(o, 0.61, 0.76, Je, 1.195)
  if (d) {
    let p = t.v(Pr, 1.37, Tr),
      h = t.v().lerpVectors(p, n, k(o, Da, Je)),
      u = t.v().lerpVectors(p, n, k(o, 0.787, 1.19))
    ;(t.light.line(u, h, 0.19, W, d * 1.67), t.light.line(u, h, 0.048, Y, d * 2.69), t.glint(h, 0.27, W, d))
  }
  ;(t.flash(n, o - Je, 0.61, Xe),
    t.burst(n, o - Je, R, 47, 5.12, {
      gravity: 1.9,
      life: 0.53,
    }))
  for (let p = 0; p < 3 && c; p++) {
    let h, u
    for (let f = 0; f <= 44; f++) {
      let m = f / 44,
        _ = Math.sin(m * Math.PI),
        g = TAU * (p / 3 + m) - 5.1 * o,
        b = t.v().lerpVectors(n, s, m)
      ;((b.y += (0.34 + 0.16 * Math.cos(g)) * _), (b.z += (0.48 + 0.17 * Math.sin(g)) * _))
      let w = t.offset(b, v, 0.089 * _),
        y = Math.exp(-Math.abs(a - m) * 11) * i
      ;(f &&
        (t.veil.ribbon(h, b, w, u, p ? $ : C, c * 0.49 + y, (f - 1) / 44, m),
        t.line(h, b, 0.011, R, _ * (c * 0.67 + 2.34 * y))),
        (h = b),
        (u = w))
    }
  }
  if (i) {
    let p = t.v().lerpVectors(n, s, a)
    ;((p.y += 0.34 * Math.sin(Math.PI * a)),
      (p.z += 0.48 * Math.sin(Math.PI * a)),
      t.glint(p, 0.29, Y, i * k(o, 0.99, 1.15)))
  }
  ;(t.flash(r, l, 1.07, R),
    t.burst(r, l, C, 86, 7.2, {
      axis: t.v(0, 0.33, 1),
      life: 0.86,
    }),
    t.wave(t.floor(r), l, 2.16, 0.74, $),
    t.wave(e, l - 0.18, 1.64, 0.67, Xe))
}
var Ha = {
  clip: 'sword_shield_guard_all',
  label: 'Ally cover',
  icon: '/app/motions/sword-shield/cover.svg',
  style: 'ward',
  hits: [Je],
  contacts: [C1],
  view: {
    turn: -1.18,
    pitch: 0.17,
    distance: 1.47,
    lead: 1.18,
    center: {
      x: 1.08,
      y: 1.15,
      z: 1.28,
    },
  },
  spawnTargets: Q4,
  draw: j4,
}
var vs = 0.69,
  A1 = 1.162
function Ir(t, o) {
  let s = k(o, vs, A1)
  ;((t.x = 0.23), (t.y = 0.48 * Math.sin(s * Math.PI)), (t.z = 1.59 + 2.74 * easeOutCubic((o - vs) / 0.61)))
}
function P4() {
  let t = createActor(111, 'hero', 0, 0, Math.PI)
  return (o) => {
    let s = o.clock
    ;(Ir(t, s),
      (t.opacity = 0.41 * M(s, 0, 0.22, 1.33, 1.566)),
      s < vs ? setClip(t, 'idle_combat', s, !0) : setClip(t, 'hit_combat_f', s - vs),
      (o.actors[1] = t))
  }
}
function T4(t) {
  let {
      t: o,
      current: { shield: s },
    } = t,
    e = M(o, 0.06, 0.57, vs, 1.08),
    n = o - vs,
    r = t.at(vs).shield,
    c = t.v()
  Ir(c, o)
  let a = t.floor(c),
    l = t.offset(c, v, 0.93),
    i = M(n, -0.022, 0.072, 0.3, 0.58)
  if (
    (_t(t, e, 0.49 + 0.22 * e),
    t.illuminate(s, U, 1.86 * e),
    t.trail(0.53, 0.733, 0.18, 0.39, C, 0.76, !0),
    t.flash(r, n, 1.23, R),
    Io(t, r, n, 1.16),
    t.wave(t.floor(r), n, 2.17, 0.53, C),
    i)
  ) {
    let h = t.v(0, 0, 1),
      u = t.v(1, 0, 0)
    for (let f = 0; f < 3; f++) {
      let m = easeOutCubic((n - f * 0.046) / 0.46),
        _ = 0.22 + m * (1.17 - 0.22 * f),
        g = t.offset(l, h, -0.29 - 0.47 * f * m),
        b = f === 1 ? C : $
      ;(t.veil.plane(g, u, v, _, _, b, i * 0.85 * m, T.surge, n),
        t.arc(g, h, _ * 0.91, o * 5 + f, 5.27, 0.014, b, i * 1.55 * m))
    }
    for (let f = 0; f < 12; f++) {
      let m = f * 2.4,
        _ = t.v(0.38 * Math.cos(m), 0.38 * Math.sin(m), 0).add(r),
        g = t.v(0.7 * Math.cos(m), 0.7 * Math.sin(m), -0.32).add(l)
      t.light.line(_, g, 0.029, f % 3 ? U : C, i * 0.87)
    }
  }
  let d = t.v()
  Ir(d, A1)
  let p = t.floor(d)
  ;(t.wave(p, o - A1, 1.61, 0.378, R),
    t.burst(p, o - A1, C, 53, 5, {
      life: 0.36,
      lift: 0.94,
    }),
    t.mist(p, (o - A1) * 3, 1.34, U),
    ot(t, a, 0.86, 0.49 * M(o, 0.12, 0.53, 1.23, 1.53), U))
}
var Ba = {
  clip: 'sword_shield_handsomeswordshield_impact',
  label: 'Shield repulse',
  icon: '/app/motions/sword-shield/repulse.svg',
  style: 'flare',
  hits: [vs],
  contacts: [vs],
  view: {
    turn: -1.9,
    pitch: 0.2,
    distance: 1.54,
    lead: 1.22,
  },
  spawnTargets: P4,
  draw: T4,
}
function io(t, o, s, e, n, r, c, a = t.tint, l = 0.58) {
  if (n <= 0 || n >= 1 + l || c < 0.002) return
  let { fx: i, accent: d, power: p } = t,
    h = Math.max(0, n - l),
    u = Math.min(1, n),
    f = i.v(),
    m = i.v(),
    _ = i.v(),
    g = i.v().subVectors(e, o).normalize(),
    b = i.v().crossVectors(g, Math.abs(g.y) > 0.9 ? t.side : v),
    w = i.v().crossVectors(g, b).normalize(),
    y = c * M(n, 0, 0.23, 0.96, 1 + l)
  ;(bt(
    t,
    y,
    26,
    (V, S, L, Z) => {
      let Q = h + (u - h) * L
      ;(f.lerpVectors(o, s, Q),
        m.lerpVectors(s, e, Q),
        V.lerpVectors(f, m, Q),
        S.copy(V)
          .addScaledVector(w, r * Z)
          .addScaledVector(b, 0.53 * r * Z),
        L === 1 && _.copy(V))
    },
    a,
  ),
    y > 0.01 && i.glint(_, Math.abs(r) * 0.63 + 0.053, d, y * p * 0.88))
}
function ss(t, o, s, e, n, r, c, a = t.tint) {
  if (c < 0.002) return
  bt(
    t,
    c,
    8,
    (i, d, p, h) => {
      let u = r * h * (0.7 + 0.6 * p)
      ;(i
        .copy(o)
        .addScaledVector(s, n * (p - 0.5))
        .addScaledVector(e, u),
        d.copy(i).addScaledVector(e, -1.73 * u))
    },
    a,
    null,
  )
  let l = t.fx.offset(o, s, 0.32 * n)
  t.fx.light.line(o, l, 0.34 * r, t.accent, 1.36 * t.power * c)
}
function Cr(t, o, s, e, n, r, c) {
  let { fx: a, tint: l, accent: i, power: d } = t,
    p = M(n, 0, 0.031, 0.092, 0.49) * d
  if (!p) return
  let h = easeOutCubic(n / 0.127),
    u = a.reduced ? 0 : k(n, 0.021, 0.44) * 4.1,
    f = a.v().copy(o),
    m = a.v(),
    _ = a.v()
  for (let g = 1; g <= 21; g++) {
    let b = (h * g) / 21,
      w = Math.sin(b * Math.PI),
      y = r * w * (Math.cos(11 * b) + 0.47 * Math.sin(g * 5.2 + u) + 0.36 * Math.sin(g * 3.2 - u))
    m.lerpVectors(o, s, b).addScaledVector(e, y)
    let V = c * (1 - 0.63 * b)
    ;(a.line(f, m, V * 3.8, l, p * 0.53),
      a.line(f, m, V, i, p * 2.4),
      g % 5 === 0 &&
        (_.copy(m)
          .addScaledVector(e, y * 1.43)
          .addScaledVector(v, -0.3),
        a.light.line(m, _, V * 0.73, l, p * 1.9)),
      f.copy(m))
  }
  a.glint(s, 0.29 * t.size, i, p * h)
}
function es(t, o, s, e, n, r, c, a) {
  if (!r || e <= 0) return
  let l = t.v().subVectors(s, o).normalize(),
    i = t.v(-l.z, 0, l.x)
  ;(i.lengthSq() < 0.001 && (i.x = 1), i.normalize())
  let d = t.v().crossVectors(l, i).multiplyScalar(Math.abs(l.y))
  function p(h, u, f, m, _, g, b) {
    if (!m) {
      let V = e * g
      ;(t.line(h, u, V * 3.7, n, 0.38 * r * g),
        t.line(h, u, V, n, 3.73 * r),
        !b && Math.abs(l.y) > 0.4 && t.line(h, u, V * 0.39, R, 1.36 * r))
      return
    }
    let w = I(f) - 0.5,
      y = t
        .v()
        .lerpVectors(h, u, 0.33 + 0.34 * I(f + 1))
        .addScaledVector(i, w * _ * 1.53)
        .addScaledVector(d, (I(f + 2) - 0.5) * _)
    if ((p(h, y, f * 3 + 5, m - 1, _ * 0.61, g, b), !b && m === 3 && !t.reduced)) {
      let V = t
        .offset(y, i, Math.sign(w) * a * (0.47 + I(f + 3) * 0.8))
        .addScaledVector(l, a * (0.77 + I(f + 4)))
      p(y, V, f + 951, 2, _ * 0.74, g * 0.56, !0)
    }
    p(y, u, f * 3 + 11, m - 1, _ * 0.55, g * 0.77, b)
  }
  p(o, s, c * 71, 4, a, 1.14, !1)
}
function bo(t, o, s, e, n, r, c = 9) {
  if (!(s <= 0 || !n))
    for (let a = 0; a < c; a++) {
      let l = (TAU * (a + I(a + 11) * 0.63)) / c,
        i = e * (0.62 + 0.61 * I(a + 30)) * k(s, 0, 0.28),
        d = t.v(i * Math.sin(l), 0, i * Math.cos(l)).add(o)
      es(t, o, d, 0.024, r, n, a + 1, 0.14 * i)
    }
}
function Co(t, o, s, e) {
  if (s <= 0 || s > 1.18 || t.reduced) return
  let n = t.v(),
    r = t.v(),
    c = t.v(),
    a = t.v()
  for (let l = 0; l < 44; l++) {
    let i = I(l + 712) * TAU,
      d = s * (1.1 + I(l + 108)),
      p = d * (2.54 + I(l + 228) * 3.2 - 5.3 * d)
    if (p <= 0) continue
    let h = (0.21 + d * (1.32 + 2.45 * I(l + 11))) * e
    n.set(h * Math.cos(i), p * e, h * Math.sin(i)).add(o)
    let u = i + d * 9,
      f = (0.014 + I(l) ** 3 * 0.069) * e
    ;(r.set(Math.cos(u) * f, f * Math.sin(u), 0.3 * f).add(n),
      a.set(-Math.cos(u) * f, -f * Math.sin(u), -0.3 * f).add(n),
      c.set(-f * 0.57 * Math.sin(u), f * 0.57 * Math.cos(u), -0.54 * f).add(n))
    let m = k(d, 0.98, 0.16)
    ;(t.line(r, a, f * 0.66, W, 1.25 * m), t.line(r, c, f * 0.19, l % 3 ? C : R, m * 3.4))
  }
}
var Ga = [1, 0.055, 0.029],
  I4 = [0.93, 0.084, 0.39]
function ys(t, o) {
  return (s) => {
    let { fx: e, point: n, forward: r, tint: c, accent: a, age: l, power: i } = s,
      d = i * M(l, -0.091, 0.028, 0.092, 0.49)
    if (!d) return
    let p = t * (0.39 + 0.84 * easeOutCubic((l + 0.09) / 0.56)),
      h = Jt(s, o),
      u = Jt(s, o + Math.PI / 2),
      f = e.offset(n, r, 0.44 * easeOutCubic(l / 0.35))
    ;(e.veil.plane(f, h, u, p, p, c, d, T.seal, l * 1.22), e.arc(f, r, 0.89 * p, o + l, 4.12, 0.028, a, d))
  }
}
function Ao(t, o, s, e, n = 0.09) {
  return (r) => {
    let { fx: c, point: a, forward: l, age: i, size: d, tint: p } = r
    if (!(i <= 0 || i > 0.63))
      for (let h = 0; h < t; h++) {
        let u = h - (t - 1) / 2,
          f = Jt(r, o + s * u),
          m = i - 0.021 * Math.abs(u),
          _ = M(m, 0, 0.058, 0.148, 0.46),
          g = e * d * easeOutCubic(m / 0.52) * (1 - 0.054 * Math.abs(u)),
          b = c.offset(a, f, g).addScaledVector(l, g * 0.43)
        b.y += n * easeOutCubic(m / 0.29) - 1.21 * m * m
        let w = c.v().crossVectors(l, f)
        ;(ss(r, b, f, w, 0.69 * d, 0.065 * d, _, p), io(r, a, c.offset(a, w, 0.31 * u), b, m * 3.1, 0.124, _))
      }
  }
}
function Os(t, o) {
  return ({ fx: s, point: e, age: n, tint: r, power: c }) => {
    if (n <= 0 || n >= 0.91) return
    let a = s.floor(e, 0.037)
    ;(bo(s, a, n, t, c * k(n, 0.84, 0.09), r, o),
      Co(s, a, n, 0.44 * t),
      ot(s, a, t, c * k(n, 0.62, 0) * 0.5, r))
  }
}
function Ms(t, o) {
  return (s) => {
    let { fx: e, point: n, forward: r, age: c, power: a, size: l, tint: i, accent: d } = s,
      p = M(c, -0.134, 0.011, 0.084, 0.57) * a
    if (!p) return
    let h = easeOutCubic((c + 0.13) / 0.53),
      u = e.offset(n, r, h * t * l),
      f = e.offset(n, r, -0.69),
      m = Jt(s, o)
    for (let _ of [-1, 1]) {
      let g = e.offset(f, m, _ * 0.37 * l),
        b = e.offset(n, m, _ * (0.71 - 0.46 * h))
      io(s, g, b, u, (c + 0.14) * 2.43, 0.22, p, i, 0.87)
    }
    ;(e.light.line(f, u, 0.043, d, p * 1.63), e.glint(u, 0.22 * l, d, p))
  }
}
function Vn(t, o = 0) {
  return ({ fx: s, point: e, side: n, tint: r, accent: c, age: a, power: l }) => {
    let i = a - o,
      d = M(i, -0.034, 0.019, 0.089, 0.387) * l
    if (!d) return
    let p = s.offset(e, v, 4.9).addScaledVector(n, t)
    ;(es(s, p, e, 0.023, r, d, 123 + Math.round(t * 21), 0.42),
      es(s, e, s.floor(e), 0.012, c, d, 14, 0.23),
      s.burst(e, i, c, 32, 6.14, {
        axis: n,
        spread: 1.62,
        life: 0.51,
      }))
  }
}
function R1(t, o, s, e) {
  return (n) => {
    let { fx: r, age: c, frame: a, size: l } = n,
      i = M(c, -0.125, 0.051, 0.19, 0.76)
    if (!i) return
    let d = t * l * (0.44 + 0.56 * easeOutCubic((c + 0.12) / 0.56)),
      p = r.offset(a.root, v, 0.31),
      h = c * (r.reduced ? 1 : e)
    ;(ue(n, p, d, h, s * TAU, o, 0.38, i),
      ue(n, p, d * 0.91, h + Math.PI, s * TAU * 0.87, o * 0.79, 0.19, i * 0.88, n.accent))
  }
}
function Ln({ fx: t, power: o, charge: s, tint: e, accent: n, hand: r, progress: c }) {
  r === 'shield' ? _t(t, s * o, 0.42 + c * 0.24, n) : mt(t, s * o, e)
}
function Ua(t) {
  if ((Ln(t), !t.last)) return
  let { fx: o, point: s, age: e, side: n, forward: r, power: c } = t,
    a = M(e, 0.016, 0.14, 0.19, 0.64)
  for (let l of [-1, 1]) {
    let i = o.offset(s, n, l * 1.27).addScaledVector(v, 0.75),
      d = o.offset(s, n, -l * 1.27).addScaledVector(v, -0.84)
    io(t, i, o.offset(s, r, 0.72), d, (e + 0.01) * 3.84, 0.28, a * c, l > 0 ? C : Y, 0.99)
  }
}
function Sn(t) {
  let { fx: o, age: s, frame: e, power: n, tint: r, charge: c, point: a, last: l, index: i } = t
  if (l) {
    let d = 1.32 * easeOutCubic(s / 0.26),
      p = M(s, -0.054, 0.05, 0.109, 0.51)
    bt(t, p, 32, (h, u, f, m) => {
      ;(h.lerpVectors(e.shield, a, f).addScaledVector(v, d * m), u.copy(h).addScaledVector(v, -0.38 * m))
    })
  } else if (i === 0) {
    _t(o, n * c, 0.75, r)
    let d = o.offset(e.shield, e.normal, 1.98)
    io(t, d, o.offset(e.shield, v, 0.23), e.shield, (s + 0.31) / 0.31, 0.123, 1, C)
  } else mt(o, c, R)
}
function Oa(t) {
  let { fx: o, point: s, age: e, forward: n, tint: r, last: c, power: a, side: l } = t
  if ((Ln(t), !c || e <= 0 || e > 0.91)) return
  let i = o.floor(s, 0.054)
  for (let d of [-1, 1]) {
    let p = o.offset(i, n, easeOutCubic(e / 0.37) * 2.16).addScaledVector(l, 0.62 * d)
    es(o, i, p, 0.027, r, a * k(e, 0.86, 0.13), d * 235, 0.26)
    for (let h = 0; h < 5; h++) {
      let u = e - h * 0.056,
        f = M(u, 0, 0.069, 0.11, 0.56),
        m = o.offset(v, l, d * 0.37).normalize(),
        _ = o.offset(i, n, 0.49 * h).addScaledVector(l, d * 0.19 * h),
        g = o.offset(_, m, f * (0.54 + h * 0.23))
      ;(ss(t, g, m, n, 0.87, 0.23, f), o.glint(g, 0.14, Y, f))
    }
  }
}
function Wa(t) {
  let { fx: o, age: s, charge: e, power: n, point: r, frame: c, tint: a, index: l, last: i } = t,
    d = o.offset(c.tip, v, 0.55),
    p = o.current.shield
  ;(es(o, p, i ? d : o.current.tip, i ? 0.022 : 0.011, a, e * n, 57 + l, 0.127),
    i && s > 0 && o.wave(o.floor(r), s - 0.093, 2.47, 0.59, R))
}
function Ea(t) {
  let { fx: o, frame: s, point: e, age: n, charge: r, power: c, tint: a, accent: l, last: i } = t
  if ((_t(o, r * c, i ? 0.72 : 0.51, a), !i || o.reduced)) return
  let d = easeOutCubic(n / 0.51),
    p = M(n, 0, 0.048, 0.17, 0.56)
  for (let h = -2; h <= 2; h++) {
    let u = o
        .v()
        .copy(s.forward)
        .applyAxisAngle(v, h * 0.66),
      f = o.v().crossVectors(v, u),
      m = o.offset(e, u, d * 1.38),
      _ = 0.11 + d * 0.39
    o.veil.plane(m, f, v, _, _ * 1.34, a, p, T.glass, n)
    let g = o.offset(m, v, _)
    ;(o.glint(g, 0.154, l, p), o.line(o.offset(g, f, -_), o.offset(g, f, _), 0.021, l, p * 1.38))
  }
}
function Ya(t) {
  Ln(t)
  let { fx: o, frame: s, age: e, point: n, index: r, tint: c, time: a, power: l } = t
  if (!r || o.reduced) return
  let i = o.floor(o.at(a - 0.29).root, 0.114),
    d = l * M(e, -0.27, -0.04, 0.084, 0.44)
  for (let p of [-1, 1]) {
    let h = o.offset(s.root, t.side, p * 1.24)
    io(t, i, h, n, (e + 0.27) * 2.91, 0.195, d, p < 0 ? c : Y)
  }
}
function Ka(t) {
  let { fx: o, frame: s, windup: e, age: n, charge: r, tint: c, power: a } = t,
    l = o.current.shield,
    i = o.current.tip,
    d = 0.51 * (1 - e)
  for (let p of [-1, 1]) {
    let h = o
      .v()
      .lerpVectors(l, i, 0.63)
      .addScaledVector(s.up, p * (d + 0.21))
    io(t, l, h, i, e * 1.09, 0.154, a * r, c, 0.79)
  }
  t.last && o.mist(o.floor(t.point), n * 1.44, 1.43, c, 9)
}
var xt = {
  triple: tt([C, R], Ua, Vt(-0.56, 1.32, 0.41), Vt(0.43, 1.56, 0.28), Ao(6, 0.69, 1.05, 1.49)),
  follow: tt([U, Y], Sn, ys(0.72, 0.07), Vt(0.69, 0.98, 0.51), Ms(1.82, 0.29)),
  heavy: tt([Ga, C], Oa, Os(0.91, 4), Ao(4, 1.57, 0.41, 1.29), Os(1.71, 7)),
  fourth: tt(
    [wt, R],
    Wa,
    Vt(0.43, 1.14, 0.51),
    Os(0.91, 5),
    ys(0.63, 0.91),
    at(Vn(0), Vn(-1.32, 0.099), Vn(1.12, 0.126), Os(1.43, 6)),
  ),
  twin: tt([$, Y], Ea, ys(0.95, -0.49), at(ao(0.13, 1.1, 0.33), Ao(7, 1.57, 0.58, 1.44))),
  forward: tt(
    [W, Y],
    Ya,
    Vt(1.34, 0.87, 0.41),
    Vt(-0.54, 1.21, 0.29),
    Ao(4, 0.11, 0.52, 0.98),
    at(Vt(0.12, 1.98, 1.26), kt(0.114, Vt(-0.11, 1.56, 0.83))),
  ),
  shatter: tt(
    [Ga, Y],
    Sn,
    ys(0.63, 0.81),
    Os(0.85, 3),
    at(R1(1.69, 0.82, 0.78, 4.72), Ao(8, 0.37, 0.785, 1.54)),
  ),
  pursuit: tt(
    [$, C],
    Ya,
    Ms(0.82, -0.41),
    Vt(-0.83, 0.91, 0.46),
    Os(0.78, 4),
    ao(0.1, 0.86),
    at(Ao(5, 2.94, 0.39, 2.24), Vt(0.62, 1.56, 0.79)),
  ),
  guard: tt(
    [U, R],
    Ea,
    ys(0.73, -0.43),
    Ao(3, 1.5, 0.61, 0.91),
    Vt(1.17, 1.07, 0.3),
    at(R1(1.32, 0.51, 0.49, -2.94), Vt(-0.17, 2.21, 1.16)),
  ),
  stagger: tt(
    [C, Y],
    Ka,
    ao(0.66, 0.72, -0.45),
    Ao(3, -1.5, 0.37, 1.64),
    Ms(0.68, 0.47),
    at(Ms(1.72, 0.54), kt(0.067, Ms(2.09, 1.78)), kt(0.124, Ms(2.53, -1.2))),
  ),
  rush: tt([W, R], Oa, Vt(0.54, 1.19, 0.44), Vt(-0.38, 1.41, 0.32), at(Os(1.18, 5), ys(1.11, 1.46))),
  quick: tt(
    [U, R],
    Wa,
    Ao(2, -0.43, 3.14, 1.47),
    Vt(0.32, 1.22, 0.43),
    at(Vn(1.91), kt(0.091, Ao(6, 2.97, 0.43, 1.99))),
  ),
  advance: tt(
    [$, R],
    Ka,
    Vt(-1.14, 1.07, 0.19),
    ys(0.69, 0.16),
    Ms(0.89, -0.38),
    at(Ao(11, 0.43, 0.571, 2.04), kt(0.084, ao(1.46, 1.73, 0.43))),
  ),
  flurry: tt(
    [C, R],
    Sn,
    ys(0.62, 0.43),
    Vt(0.62, 0.91, 0.39),
    Os(0.62, 3),
    Ms(0.64, 0.02),
    at(R1(1.33, 1.46, -0.93, 5.3), kt(0.076, Vt(-0.52, 1.64, 0.66))),
  ),
  spin: tt(
    [I4, Y],
    Ln,
    Vt(0.21, 1.41, 0.16),
    R1(0.98, 0.61, -0.59, 2.61),
    at(R1(1.63, 1.94, 1.43, -4.13), Ao(6, 0.36, 1.05, 1.53, 0.57)),
  ),
  riposte: tt(
    [R, C],
    Sn,
    ys(1, 0.08),
    ao(0.84, 0.74, 0.11),
    at(Ms(1.21, 0.18), kt(0.084, Vt(-0.73, 1.7, 1.23))),
  ),
  sweep: tt(
    [U, C],
    Ua,
    Vt(0.07, 1.32, 0.91),
    Vt(-0.27, 1.59, 0.66),
    at(Vt(0.91, 1.52, 0.71), kt(0.073, Vt(-0.69, 1.62, 0.88))),
  ),
}
var C4 = {
    tint: [1, 0.38, 0.055],
    accent: [0.1, 0.79, 1],
    shielded: !0,
    cuts: ['slash', 'crescent', 'lance'],
    reach: 0.55,
    weight: 1,
    turn: -1.68,
    pitch: 0.16,
    distance: 1.23,
    lead: 0.4,
  },
  Ja = Us(C4, [
    {
      clip: 'sword_shield_atk_3combo_a_all',
      label: 'Triple cut',
      style: 'flare',
      hits: [0.4, 0.92, 1.688],
      effect: xt.triple,
      offhand: [],
    },
    {
      clip: 'sword_shield_atk_3combo_b_all',
      label: 'Shield follow-up',
      style: 'lance',
      hits: [0.28, 0.63, 1.522],
      view: {
        turn: -1.82,
        pitch: 0.12,
        distance: 1.21,
        lead: 0.56,
      },
      effect: xt.follow,
      offhand: [0],
      reaction: {
        lift: 0.27,
        push: 1.14,
      },
    },
    {
      clip: 'sword_shield_atk_3combo_c_all',
      label: 'Heavy triple',
      style: 'rift',
      hits: [0.53, 1.35, 2.38],
      view: {
        turn: -2.57,
        pitch: 0.24,
        distance: 1.18,
        lead: 0.34,
      },
      effect: xt.heavy,
      offhand: [2],
      reaction: {
        lift: 0.56,
        push: 0.82,
      },
    },
    {
      clip: 'sword_shield_atk_4combo_all',
      label: 'Four-hit chain',
      style: 'storm',
      hits: [0.6, 1.372, 2.265, 3.805],
      view: {
        turn: -2.68,
        pitch: 0.13,
        distance: 1.3,
        lead: 0.23,
      },
      effect: xt.fourth,
      offhand: [],
      reaction: {
        lift: 0.37,
        push: 0.79,
      },
    },
    {
      clip: 'sword_shield_atk_shield_2combo_all',
      label: 'Twin shield strike',
      style: 'nova',
      hits: [0.62, 1.534],
      view: {
        turn: -0.58,
        pitch: 0.19,
        distance: 1.18,
        lead: 0.18,
      },
      effect: xt.twin,
      offhand: [0, 1],
      reaction: {
        lift: 0.54,
        push: 1.28,
      },
    },
    {
      clip: 'sword_shield_dsas_v1_combo1',
      label: 'Forward cuts',
      style: 'crescent',
      hits: [0.8, 1.417, 2.05, 2.417],
      effect: xt.forward,
      offhand: [],
    },
    {
      clip: 'sword_shield_dsas_v1_combo2',
      label: 'Fast guard break',
      style: 'cyclone',
      hits: [0.7, 1.133, 1.45],
      view: {
        turn: -1.44,
        pitch: 0.23,
        distance: 1.16,
        lead: 0.52,
      },
      effect: xt.shatter,
      offhand: [0, 2],
      reaction: {
        lift: 0.63,
        push: 0.89,
      },
    },
    {
      clip: 'sword_shield_dsas_v1_combo3',
      label: 'Long pursuit',
      style: 'slash',
      hits: [0.433, 1.85, 2.167, 2.55, 3],
      view: {
        turn: -2.49,
        pitch: 0.18,
        distance: 1.25,
        lead: 0.4,
      },
      effect: xt.pursuit,
      offhand: [],
      reaction: {
        lift: 0.27,
        push: 0.98,
      },
    },
    {
      clip: 'sword_shield_dsas_v1_combo4',
      label: 'Guard and sweep',
      style: 'flare',
      hits: [0.483, 1.017, 1.383, 1.793],
      effect: xt.guard,
      offhand: [0],
    },
    {
      clip: 'sword_shield_dsas_v1_combo5',
      label: 'Staggered strikes',
      style: 'lance',
      hits: [1.1, 1.383, 2.55, 3.35],
      effect: xt.stagger,
      offhand: [],
    },
    {
      clip: 'sword_shield_dsas_v1_combo6',
      label: 'Rushing finish',
      style: 'rift',
      hits: [0.783, 1.7, 2.267],
      view: {
        turn: -1.9,
        pitch: 0.26,
        distance: 1.24,
        lead: 0.62,
      },
      effect: xt.rush,
      offhand: [],
      reaction: {
        lift: 0.68,
        push: 1.17,
      },
    },
    {
      clip: 'sword_shield_dsas_v2_combo1',
      label: 'Quick triple',
      style: 'storm',
      hits: [0.4, 0.833, 1.2],
      effect: xt.quick,
      offhand: [],
    },
    {
      clip: 'sword_shield_dsas_v2_combo2',
      label: 'Advancing chain',
      style: 'nova',
      hits: [0.35, 0.933, 1.417, 2.1],
      view: {
        turn: -1.81,
        pitch: 0.12,
        distance: 1.23,
        lead: 0.53,
      },
      effect: xt.advance,
      offhand: [],
      reaction: {
        lift: 0.56,
        push: 1.14,
      },
    },
    {
      clip: 'sword_shield_dsas_v2_combo3',
      label: 'Counter flurry',
      style: 'crescent',
      hits: [0.267, 0.55, 1.2, 1.55, 1.917],
      effect: xt.flurry,
      offhand: [0],
    },
    {
      clip: 'sword_shield_dsas_v3_combo_a',
      label: 'Triple slash',
      style: 'cyclone',
      hits: [0.317, 0.75, 1.25],
      effect: xt.spin,
      offhand: [],
    },
    {
      clip: 'sword_shield_dsas_v3_combo_b',
      label: 'Delayed riposte',
      style: 'slash',
      hits: [1.25, 1.75, 2.05],
      view: {
        turn: -0.79,
        pitch: 0.14,
        distance: 1.28,
        lead: 0.65,
      },
      effect: xt.riposte,
      offhand: [0],
      reaction: {
        lift: 0.29,
        push: 1.41,
      },
    },
    {
      clip: 'sword_shield_dsas_v3_combo_c',
      label: 'Sweeping strikes',
      style: 'flare',
      hits: [0.5, 0.817, 1.25],
      effect: xt.sweep,
      offhand: [],
    },
  ])
function ko(t, o, s, e, n, r, c, a, l = 20) {
  if (a < 0.001) return
  let i = t.v().subVectors(e, o),
    d = t.v().subVectors(s, o).cross(i)
  d.lengthSq() < 1e-4 && d.crossVectors(i, Math.abs(i.y) > 0.98 * i.length() ? zt : v)
  let p = t.v().crossVectors(i, d).setLength(n),
    h = o,
    u = o
  for (let f = 1; f <= l; f++) {
    let m = f / l,
      _ = Math.sin(Math.PI * m),
      g = t
        .v()
        .addScaledVector(o, (1 - m) ** 2)
        .addScaledVector(s, 2 * m * (1 - m))
        .addScaledVector(e, m * m),
      b = t.offset(g, p, _ * (1.3 - 0.6 * m))
    ;(t.veil.quad(h, b, g, u, r, a, T.silk, (f - 1) / l, m),
      t.line(u, g, 0.014 * _, c, a * 1.65 * _),
      (h = b),
      (u = g))
  }
}
function $e(t, o, s, e, n, r, c, a) {
  if (e < 0.001 || a < 0.001) return
  let l = t.v().subVectors(s, o).normalize(),
    i = t
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.98 ? zt : v)
      .normalize(),
    d = t.v().crossVectors(l, i),
    p = t.v().lerpVectors(o, s, 0.43),
    h
  for (let u = 0; u <= 4; u++) {
    let f = n + (u * Math.PI) / 2,
      m = t.offset(p, i, e * Math.cos(f)).addScaledVector(d, e * Math.sin(f))
    ;(u &&
      (t.light.quad(o, h, s, m, r, a * (u % 2 ? 0.2 : 0.64), vt.flare),
      t.light.line(o, m, e * 0.057, c, a * 0.7),
      t.light.line(m, s, e * 0.081, u % 2 ? c : r, a * (u % 2 ? 1.64 : 0.93))),
      (h = m))
  }
  ;(t.light.line(o, s, e * 0.65, r, a * 0.95), t.glint(s, e * 0.55, c, a * 0.92))
}
var Ne = [0.018, 0.95, 0.71]
function A4(t, o, s) {
  let n = 1.46 + 2.38 * k(t.t, 0.62, 0.16)
  for (let a of [-1, 1])
    for (let i = 0; i < 4; i++) {
      let d = i / 3 - 0.5,
        p = t.v(a * (1.04 + d * 0.28), d * 1.84, -n * (1 - 0.32 * d)).add(o),
        h = t.v(a * 1.22, d * 1.57, -0.11).add(o),
        u = t.v(a * 0.04, d * 0.9, 0.24).add(o)
      ko(t, p, h, u, 0.26, i % 2 ? U : Ne, R, s * 0.73)
    }
  let r = t.v(0, 0, 0.275).add(o)
  t.glint(r, 0.26, R, s * 0.84)
  let c = t.v(0, 0, 1)
  for (let a = 0; a < 3; a++) {
    let l = (a * TAU) / 3 - t.t * 6
    ;(t.arc(o, c, 0.77, l, 1.71, 0.035, $, s * 1.47, 24),
      t.arc(o, c, 0.87, l + 0.1, 1.26, 0.016, C, s * 1.83, 24))
  }
}
function R4(t, o, s) {
  let e = easeOutCubic(s / 0.59),
    n = k(s, 0.46, 0.042),
    r = t.offset(o.shield, o.forward, 0.53 * e),
    c = 0.44 + 1.21 * e
  t.veil.plane(r, t.v(1), v, c, c, Ne, n, T.surge, s)
  for (let a = 0; a < 27; a += t.reduced ? 3 : 1) {
    let l = ((a + I(a) * 0.62) * TAU) / 27,
      i = t.v(Math.cos(l), Math.sin(l), 0),
      d = s / (0.31 + I(a + 21) * 0.281),
      p = easeOutCubic(d),
      h = (0.042 + I(a + 34) * 0.062) * M(d, 0, 0.14, 0.29, 0.9),
      u = t.offset(o.shield, i, 0.32 + p * (1.56 + 0.36 * I(a + 71)))
    if (((u.z += 0.13 + p * (I(a + 40) - 0.15) * 2.28), (u.y += 1.43 * s - 5.3 * s * s), u.y <= 0 || !h))
      continue
    let f = t.offset(u, i, h * 3.5)
    ;((f.z += h * Math.sin(d * 6 + l) * 3), $e(t, u, f, h, l + s * 7, a % 2 ? U : Ne, R, n))
  }
}
function Xa(t) {
  let {
      t: o,
      current: { root: s, shield: e },
    } = t,
    n = o - 0.835,
    r = M(o, 0.252, 0.382, 0.793, 0.935),
    c = t.floor(t.at(0.209).shield),
    a = t.at(0.835)
  ;(_t(t, M(o, 0.024, 0.187, 0.31, 0.52), 0.72, Ne),
    t.flash(c, o - 0.197, 0.43, $),
    t.wave(c, o - 0.197, 1.49, 0.39, $),
    t.burst(c, o - 0.202, R, 53, 6, {
      lift: 0.64,
      life: 0.53,
    }))
  let l = t.at(0.365)
  ;(t.flash(l.shield, o - 0.365, 0.54, $),
    t.burst(l.shield, o - 0.365, C, 26, 4.2, {
      axis: l.normal,
      life: 0.39,
      seed: 159,
    }),
    t.illuminate(e, Ne, 2.2 * r),
    t.trail(0.21, 0.463, 0.234, 0.26, $, 0.56),
    ot(t, t.floor(s), 1.51, 0.55 * r, U),
    r && A4(t, e, r),
    t.flash(a.shield, n, 1.22, R),
    t.burst(a.shield, n, Ne, 88, 7.3, {
      axis: a.forward,
      life: 0.61,
      gravity: 5,
    }),
    t.burst(a.shield, n, C, 57, 9, {
      life: 0.53,
      seed: 98,
    }),
    n > 0 && n < 0.59 && R4(t, a, n),
    t.wave(t.floor(a.root), n, 2.23, 0.48, U),
    t.mist(t.floor(a.root), n, 1.42, [0.019, 0.204, 0.29]))
}
var zn = [0.048, 0.56, 1],
  Ar = [0.086, 0.131, 1]
function F4(t, o, s) {
  for (let e = -6; e <= 6; e++) {
    let n = Math.abs(e),
      r = s - 0.041 * n,
      c = M(r, 0, 0.103, 0.49, 0.94)
    if (!c) continue
    let a = 0.32 * e + 0.08 * (I(e + 31) - 0.5),
      l = t.v(Math.sin(a), 0, Math.cos(a)),
      i = 0.3 + I(e + 61) * 0.54 + 0.2 * n,
      d = (0.45 + 0.2 * I(e + 45) + 0.94 * (1 - n / 6)) * (e % 2 ? 0.76 : 1),
      p = easeOutCubic(r / 0.22) * k(r, 0.95, 0.46),
      h = t.offset(o, l, i),
      u = t.offset(h, l, (0.53 + 0.48 * d) * p)
    u.y += d * p
    let f = e % 2 ? Ar : zn
    ;($e(t, h, u, 0.27 * Math.sqrt(d) * p, e * 2.4, f, R, c),
      t.wave(h, r, 0.76, 0.34, R, 0.65),
      t.burst(h, r, R, 14, 5.7, {
        axis: l,
        life: 0.52,
        lift: 0.92,
        seed: 511 + e * 19,
      }))
    let m = t.offset(h, l, 0.61)
    ;((m.y += d * 0.61),
      t.burst(m, r - 0.48, zn, 18, 2.9, {
        life: 0.45,
        gravity: 4,
        seed: 124 + e * 17,
      }))
  }
}
function $a(t) {
  let {
      t: o,
      current: { tip: s, root: e },
    } = t,
    n = o - 0.57,
    r = t.at(0.57),
    c = t.floor(r.tip),
    a = M(o, 0, 0.16, 0.47, 0.76),
    l = M(n, -0.055, 0.09, 0.42, 1.14)
  if (
    (mt(t, a + l * 0.68, R),
    t.illuminate(s, U, 2.8 * a + 1.85 * l),
    t.trail(0.001, 0.28, 0.16, 0.25, zn, 0.48),
    t.trail(0.363, 0.579, 0.32, 0.45, Ar),
    a)
  )
    for (let i of [-1, 1]) {
      let d = t.v(i * 0.88, 1.68, -0.57).add(e),
        p = t.v(i * 1.43, 4.96, -1.98),
        h = t.v(i * 0.4, 4.11, -0.23)
      ko(t, p, h, d, 0.36, U, R, a * 0.61)
    }
  ;(t.flash(r.tip, n, 1.36, R),
    t.wave(c, n, 2.82, 0.49, zn, 1.34),
    t.wave(t.floor(r.root), n + 0.004, 1.94, 0.44, Ar, 0.68),
    t.mist(c, n, 2.61, [0.16, 0.4, 0.66], 19),
    ot(t, c, 2.57, 0.69 * l, U),
    t.burst(c, n, R, 94, 8, {
      axis: v,
      spread: 0.77,
      lift: 0.03,
      life: 0.94,
    }),
    t.burst(r.tip, n, Y, 36, 5, {
      life: 0.45,
      seed: 817,
    }),
    n > 0 && F4(t, c, n))
}
function Zn(t, o, s, e, n) {
  let r = t.t - o
  if (r < -0.085 || r >= 0.47) return
  let { base: c, tip: a, forward: l } = t.at(o),
    i = M(r, -0.085, -0.009, 0.023, 0.31),
    d = easeOutCubic((r + 0.1) / 0.46),
    p = t.v().subVectors(a, c).normalize(),
    h = t.offset(c, p, -0.61 + 0.76 * d),
    u = t.offset(a, p, -0.76 + 1.53 * d),
    f = s * 2.4,
    m = t.v().lerpVectors(h, u, 0.39)
  ;((m.x += 0.36 * Math.cos(f)),
    (m.y += 0.36 * Math.sin(f)),
    ko(t, h, m, u, 0.23, e, n, i * 0.66, 12),
    t.light.line(h, u, 0.135, e, 0.43 * i),
    t.light.line(h, u, 0.025, n, 2.4 * i))
  let _ = k(r, 0.21, 0) * k(r, -0.058, 0)
  ;(t.illuminate(a, e, _ * 1.46),
    s % 4 === 3 ? t.flash(a, r, 0.39, n) : t.glint(a, 0.23, n, _),
    t.burst(a, r, e, 19, 5.7, {
      axis: l,
      life: 0.39,
      spread: 1.44,
      seed: 557 * s,
    }))
}
var F1 = [0.249, 0.381, 0.548, 0.7, 0.873, 1.01, 1.184, 1.346, 1.5, 1.645, 1.819, 1.969]
function D4(t, o) {
  let s = k(t.t, 2.12, 2.97)
  for (let e = 0; e < 6; e++) {
    let n = F1[2 * e + 1],
      r = t.t - n,
      c = M(t.t, n, n + 0.26, 3.068, 3.252)
    if (!c) continue
    let a = (e * TAU) / 6 + 0.91 * t.t + s * 2.4,
      l = 0.85 + 0.11 * Math.sin(r * 4),
      i = t.v(l * Math.cos(a), l * Math.sin(a), -0.42 + 0.36 * Math.cos(2 * a)).add(o),
      d = k(t.t, 2.82 + 0.027 * (e % 3), 3.198),
      p = t.at(3.2).tip,
      h = t
        .v()
        .lerpVectors(t.at(n).tip, i, easeOutCubic(r / 0.61))
        .lerp(p, d),
      u = t.v().subVectors(p, i).normalize(),
      f = t.offset(h, u, -(0.51 + 0.54 * s) * c),
      m = e % 2 ? C : R
    $e(t, f, h, 0.105 * c, a, m, Y, c)
    let _ = t.offset(f, u, -1.6 * d)
    if ((t.light.line(_, h, 0.081, m, d * c), r < 0.7)) {
      let g = t.at(n).tip,
        b = t.offset(i, v, 0.48)
      ko(t, g, b, h, 0.17, m, Y, 0.62 * c * k(r, 0.7, 0.14))
    }
  }
}
function H4(t, o, s) {
  let e = M(s, -0.17, 0.018, 0.21, 0.86)
  if (!e) return
  let n = easeOutCubic((s + 0.17) / 0.73),
    r = t.offset(o.tip, o.forward, -0.68 + 3.06 * n),
    c = t.offset(o.base, o.forward, -2.26 + 1.47 * n)
  ;(t.light.line(c, r, 0.31, W, 0.41 * e), t.light.line(c, r, 0.044, Y, 2.14 * e))
  for (let a = 0; a < 6; a++) {
    let l = (TAU * a) / 6 + s * 4.21,
      i = t.v(Math.cos(l), Math.sin(l), 0),
      d = t.offset(o.tip, i, 0.35 + n * 1.01),
      p = t.offset(c, i, 0.58 * (1 - n))
    ko(t, p, d, r, 0.35, a % 2 ? W : R, C, 0.82 * e)
  }
  t.glint(r, 0.33, Y, e)
}
function Na(t) {
  let {
      t: o,
      current: { root: s, tip: e },
    } = t,
    n = M(o, 0.063, 0.31, 2.77, 3.62),
    r = M(o, 2.06, 2.56, 3.3, 4.1)
  ;(mt(t, 0.66 * n + 0.49 * r, C), ot(t, t.floor(s), 1.64, 0.26 * n + 0.38 * r, W))
  for (let [i, d] of F1.entries()) Zn(t, d, i, i % 2 ? R : W, C)
  ;(o < 3.252 && D4(t, t.offset(s, v, 1.18)),
    _t(t, M(o, 2.133, 2.51, 2.87, 3.087), 0.79, C),
    t.trail(2.141, 2.409, 0.2, 0.24, C, 0.53),
    t.trail(2.718, 3.171, 0.28, 0.48, W, 0.91),
    t.illuminate(e, W, r * 1.73))
  let c = t.at(2.868)
  ;(t.flash(c.shield, o - 2.868, 0.64, R), t.wave(t.floor(c.root), o - 2.868, 1.72, 0.47, R))
  let a = o - 3.2,
    l = t.at(3.2)
  if (
    (H4(t, l, a),
    t.flash(l.tip, a, 1.24, C),
    t.burst(l.tip, a, W, 136, 8, {
      axis: l.forward,
      spread: 1.16,
      life: 0.98,
      seed: 193,
    }),
    t.burst(l.tip, a, R, 72, 9, {
      axis: l.forward,
      life: 0.69,
      seed: 658,
    }),
    a > 0 && a < 0.86)
  ) {
    let i = 0.26 + 1.42 * easeOutCubic(a / 0.86)
    t.veil.plane(l.tip, zt, v, i, i, C, k(a, 0.86, 0.11), T.surge, a)
  }
  ;(t.mist(t.floor(t.at(3.61).root), o - 3.62, 1.78, [0.17, 0.096, 0.025]),
    t.trail(4.36, 4.66, 0.179, 0.29, C, 0.61))
}
var me = [0.74, 0.37, 1],
  Qn = [0.25, 0.38, 0.55, 0.7, 0.875, 1.01, 1.175, 1.35, 1.5, 1.65, 1.825, 1.975, 2.15, 2.272, 2.45, 2.6]
function B4(t, o, s) {
  for (let e = 0; e < 3; e++) {
    let n
    for (let r = 0; r <= 56; r++) {
      let c = r / 56,
        a = Math.sin(c * Math.PI),
        l = (e * TAU) / 3 + c * 4.5 - t.t * 6,
        i = 0.79 * (1 - c) + 0.2,
        d = t.v(i * Math.cos(l), i * Math.sin(l), -0.31 + c * 2.4).add(o)
      ;(r && t.line(n, d, 0.014 * a, e % 2 ? me : wt, a * s * 1.85), (n = d))
    }
  }
}
function xa(t) {
  let { root: o } = t.current,
    s = M(t.t, 0.063, 0.34, 2.52, 2.92)
  ;(mt(t, 0.79 * s, me),
    ot(t, t.floor(o), 1.47, s * 0.42, wt),
    s && !t.reduced && B4(t, t.offset(o, v, 1), s))
  for (let [l, i] of Qn.entries()) {
    Zn(t, i, l, l % 3 ? wt : me, l % 4 ? R : C)
    let d = t.t - i
    if (d < 0 || d > 0.4) continue
    let { tip: p, forward: h } = t.at(i)
    t.arc(
      p,
      h,
      0.15 + 0.54 * easeOutCubic(d / 0.37),
      l * 2.4 + d * 7,
      3.81,
      0.018,
      me,
      1.3 * k(d, 0.37, 0),
      26,
    )
  }
  let e = Qn.at(-1),
    n = t.t - e,
    { tip: r, forward: c } = t.at(e),
    a = M(n, -0.03, 0.076, 0.13, 0.58)
  if (a) {
    let l = 0.29 + 1.12 * easeOutCubic(n / 0.54),
      i = t.offset(r, c, n * 0.75)
    t.veil.plane(i, zt, v, l, l, wt, a * 1.23, T.surge, n)
  }
  ;(t.flash(r, n, 1.12, me),
    t.burst(r, n, wt, 61, 8.5, {
      axis: c,
      life: 0.7,
      seed: 24,
    }),
    t.burst(r, n, C, 38, 8, {
      life: 0.55,
      seed: 98,
    }),
    t.wave(t.floor(r), n, 1.94, 0.62, me),
    t.trail(2.77, 3.24, 0.19, 0.39, wt, 0.67),
    t.trail(3.26, 3.62, 0.18, 0.22, me, 0.51))
}
var _e = [1, 0.064, 0.226],
  qn = 0.444,
  D1 = 0.491
function G4(t, o, s, e) {
  let n = D1 - qn,
    r = M(e, -n, 0.008, 0.092, 0.394)
  if (!r) return
  let c = t.at(0.54).tip,
    a = e < 0 ? 0.5 * ((t.t - qn) / n) ** 1.65 : 0.5 + 0.5 * easeOutCubic(e / 0.069),
    l = k(e, 0.059, 0.403),
    i = easeOutCubic(e / 0.38),
    d = t.v().lerpVectors(o, c, 0.5),
    p = t.v().subVectors(s, d),
    h = t.v().subVectors(c, o).multiplyScalar(0.5),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v(),
    b = t.v(),
    w = t.v(),
    y = t.reduced ? 26 : 56
  for (let V = 0; V <= y; V++) {
    let S = V / y,
      L = Math.PI * (l + S * (a - l)),
      Z = Math.sin(Math.PI * S),
      Q = (0.16 + 0.46 * r) * Z ** 0.8
    if (
      (w.copy(p).multiplyScalar(Math.sin(L)).addScaledVector(h, -Math.cos(L)),
      b.copy(d).addScaledVector(w, 1 + 0.23 * i),
      (b.y += i * (0.35 - 0.18 * Math.cos(L))),
      (b.z += i * (0.38 + 0.21 * Math.cos(L))),
      w.normalize(),
      m.copy(b).addScaledVector(w, -Q * 0.86),
      _.copy(b).addScaledVector(w, Q * 0.14),
      V)
    ) {
      let j = r * Math.sin((Math.PI * (V - 0.5)) / y)
      ;(t.veil.quad(u, m, _, f, _e, 1.52 * r, T.silk, (V - 1) / y, S),
        t.line(g, b, 0.058 * j, W, 2.1 * j),
        t.line(g, b, 0.014 * j, Y, 3.1 * j),
        t.reduced || t.line(f, _, 0.01 * j, C, 1.29 * j))
    }
    ;(g.copy(b), u.copy(m), f.copy(_))
  }
}
function U4(t, o, s) {
  if (t.reduced || s < 0 || s > 0.58) return
  let e = t.v(),
    n = t.v(),
    r = t.v()
  for (let c = 0; c < 17; c++) {
    let a = s - I(c + 79) * 0.065,
      l = M(a, 0, 0.048, 0.113, 0.29 + 0.22 * I(c + 40))
    l &&
      (r.set((I(c + 31) - 0.5) * 3.3, 3.4 + 5.3 * I(c), 3 * I(c + 13) - 1),
      e.copy(o).addScaledVector(r, a),
      (e.y -= 9 * a * a),
      n.copy(e).addScaledVector(r, -0.052 * l),
      (n.y += 0.93 * a * l),
      t.line(e, n, 0.017 * l, W, l * 2.4),
      t.glint(e, 0.048 * l, Y, l * 1.3))
  }
}
function ti(t) {
  let {
      t: o,
      current: { tip: s },
    } = t,
    e = o - D1,
    n = t.floor(t.at(qn).tip, 0.044),
    r = t.at(D1).tip,
    c = M(o, 0, 0.32, 0.55, 0.91)
  ;(mt(t, c, _e),
    t.illuminate(s, _e, c * 1.36),
    t.trail(0.05, 0.31, 0.14, 0.18, W, 0.54),
    t.trail(0.315, 0.528, 0.127, 0.18, _e, 0.76),
    t.trail(0.82, 0.99, 0.14, 0.13, C, 0.4),
    t.wave(n, o - qn, 1.94, 0.46, _e),
    ot(t, n, 1.42, M(o, 0.34, 0.45, 0.58, 0.97) * 0.54, _e),
    t.burst(n, o - 0.439, W, 54, 7, {
      axis: t.v(-0.3, 0.2, -0.8),
      life: 0.48,
      lift: 0.13,
    }),
    G4(t, n, r, e),
    t.flash(r, e, 0.92, Y),
    t.burst(r, e, _e, 56, 8.2, {
      axis: v,
      spread: 0.53,
      life: 0.55,
      seed: 32,
    }),
    t.burst(r, e, C, 38, 6, {
      axis: v,
      gravity: 6,
      life: 0.62,
      seed: 64,
    }),
    U4(t, r, e))
}
var Pn = [1, 0.032, 0.012],
  jn = [1, 0.116, 0.014]
function O4(t, o, s) {
  for (let e = 0; e < 15; e++) {
    let n = s - 0.065 * I(e + 25),
      r = M(n, 0.006, 0.147, 0.207, 0.75)
    if (!r) continue
    let c = easeOutCubic(n / 0.6),
      a = (TAU * (e + 0.31 * I(e + 9))) / 15,
      l = t.v(Math.cos(a), 0, Math.sin(a)),
      i = t.offset(o, l, 0.34 + 0.73 * c),
      d = t.offset(o, l, 0.8 + 0.76 * c),
      p = t.offset(o, l, 0.51 + c * (1.47 + I(e + 60))),
      h = (1.1 + I(e + 34) * 1.57) * (0.81 + 0.31 * l.x),
      u = easeOutCubic(n / 0.26)
    ;((d.y += h * u * k(n, 0.81, 0.17)),
      (p.y += h * 0.78 * u * k(n, 0.59, 0.12)),
      ko(t, i, d, p, 0.16 + 0.17 * I(e + 97), e % 3 ? Pn : W, C, r * 0.86),
      t.glint(p, 0.079, W, r))
  }
}
function W4(t, o, s, e) {
  if (t.reduced) return
  let n = t.v(),
    r = t.v()
  for (let c = 0; c < 86; c++) {
    let a = (s * 0.86 + I(c + 3)) % 1,
      l = I(c + 35) * TAU + 0.21 * a,
      i = (0.57 + I(c + 81) * 1.76) * easeOutCubic(s / 0.41),
      d = a * (0.62 + I(c + 17) * 1.86)
    ;(n.set(Math.sin(l) * i, d, Math.cos(l) * i).add(o),
      r.copy(n).addScaledVector(v, -0.024 - 0.081 * I(c + 48)))
    let p = e * Math.sin(Math.PI * a)
    ;(t.light.line(n, r, 0.008 + 0.024 * I(c + 27), c % 3 ? W : C, 2.7 * p),
      c % 4 === 0 && t.light.flare(n, 0.094, 0.079, Pn, p * 0.54))
  }
}
function oi(t) {
  let {
      t: o,
      current: { shield: s },
    } = t,
    e = o - 0.875,
    n = t.floor(t.at(0.875).shield, 0.046),
    r = M(o, 0.013, 0.43, 0.819, 1.08),
    c = M(e, -0.116, 0.043, 1.19, 1.8)
  if (
    (_t(t, r, 0.48 + 0.58 * k(o, 0.33, 0.816), W),
    t.trail(0.094, 0.79, 0.22, 0.37, Pn, 0.73),
    t.illuminate(s, jn, 2.07 * r + 1.3 * c),
    ot(t, n, 3.53, c * 0.53, Pn),
    t.flash(n, e, 1.58, W),
    t.wave(n, e, 3.56, 0.66, jn, 1.5),
    t.wave(n, e - 0.171, 3.27, 0.78, C, 0.72),
    t.mist(n, e, 2.78, [0.21, 0.057, 0.022], 19),
    t.burst(n, e, W, 134, 8.4, {
      lift: 0.96,
      gravity: 7,
      life: 1.21,
    }),
    Co(t, n, e, 1.2),
    e > 0 && c)
  ) {
    O4(t, n, e)
    let i = k(e, 0.91, 1.167)
    ;(bo(t, n, e, 2.76 - 0.35 * i, c * (0.62 + 0.24 * i), jn, 11), W4(t, n, e, c))
  }
  let a = o - 1.32
  ;(t.flash(n, a, 0.76, jn),
    t.wave(n, a, 2.24, 0.42, W, 1.22),
    t.burst(n, a, C, 54, 5.3, {
      axis: v,
      spread: 1.12,
      gravity: 7.4,
      life: 0.69,
      seed: 41,
    }))
  let l = o - 2.083
  ;(_t(t, M(l, -0.18, 0, 0.04, 0.353), 0.78, C),
    t.flash(t.at(2.083).shield, l, 0.76, Y),
    t.wave(n, l, 2.55, 0.53, W),
    t.burst(n, l, C, 64, 5.6, {
      axis: v,
      gravity: 3,
      life: 0.61,
      seed: 447,
    }))
}
var si = [
  {
    label: 'Rising slash',
    clip: 'sword_shield_skill_c',
    icon: '/app/motions/sword-shield/rising-slash.svg',
    hits: [D1],
    reaction: {
      anchor: 'tip',
      lift: 1.18,
      push: 0.64,
    },
    draw: ti,
    view: {
      turn: -1.93,
      pitch: 0.045,
      distance: 1.19,
      lead: 0.57,
    },
  },
  {
    label: 'Dive strike',
    clip: 'sword_shield_skill_d_all',
    icon: '/app/motions/sword-shield/dive.svg',
    hits: [0.57],
    draw: $a,
    view: {
      turn: -1.96,
      pitch: 0.16,
      distance: 1.18,
      lead: 0.68,
    },
  },
  {
    label: 'Shield slam',
    clip: 'sword_shield_skill_f_all',
    icon: '/app/motions/sword-shield/slam.svg',
    hits: [0.875, 1.32, 2.083],
    targetAnchors: ['shield', 'shield', 'shield'],
    draw: oi,
    view: {
      turn: -1.52,
      pitch: 0.18,
      distance: 1.13,
      lead: 0.26,
    },
  },
  {
    label: 'Shield bash',
    clip: 'sword_shield_skill_h_all',
    icon: '/app/motions/sword-shield/bash.svg',
    hits: [0.365, 0.835],
    reaction: {
      anchor: 'shield',
      lift: 0.26,
      push: 1.52,
    },
    draw: Xa,
    view: {
      turn: -1.84,
      pitch: 0.08,
      distance: 1.26,
      lead: 0.23,
    },
  },
  {
    label: 'Rapid thrusts',
    clip: 'sword_shield_skill_j_all',
    icon: '/app/motions/sword-shield/rapid.svg',
    hits: [0.25, 0.875, 1.5, 2.15],
    contacts: [0.7, 1.35, 1.975, 2.6],
    targetTimes: Qn,
    draw: xa,
    view: {
      turn: -1.9,
      pitch: 0.08,
      distance: 1.11,
      lead: 0.62,
    },
  },
  {
    label: 'Piercing charge',
    clip: 'sword_shield_skill_j_to_k_all',
    icon: '/app/motions/sword-shield/pierce.svg',
    hits: [0.25, 0.875, 1.5, 2.868, 3.2],
    contacts: [0.7, 1.346, 1.969, 2.868, 3.2],
    targetTimes: [...F1, 2.868, 3.2],
    targetAnchors: [...F1.map(() => 'tip'), 'shield', 'tip'],
    draw: Na,
    view: {
      turn: -1.83,
      pitch: 0.071,
      distance: 1.26,
      lead: 0.64,
    },
  },
]
var Tn = [0.201, 0.72, 0.94, 1.284, 1.53, 1.796],
  In = 2.614
function E4(t, o, s, e) {
  let n = Tn[o],
    r = t.t - n,
    c = In + 0.067 * o
  if (r < 0 || t.t > c + 0.77) return
  let a = t.at(n).tip,
    l = o % 2 ? R : C,
    i = (TAU * o) / Tn.length + 0.46,
    d = t.v(Math.cos(i), 0, Math.sin(i)),
    p = t.offset(e, d, 1.7),
    h = t.t - c,
    u = M(r, 0, 0.117, c - n, c - n + 0.126)
  if (
    (t.flash(a, r, 0.54, l),
    t.burst(a, r, l, 51, 7, {
      life: 0.48,
      gravity: 3,
      seed: 89 * o,
    }),
    u)
  ) {
    let f = easeOutCubic(r / 0.48),
      m = k(h, -0.4, 0),
      _ = 1.57 + 0.23 * Math.cos(r * 3),
      g = i + 0.84 * (In - t.t),
      b = 1.18 + 0.52 * Math.cos(2 * g + r * 3) + 0.76 * k(t.t, 1.9, 2.33),
      w = t.v(_ * Math.cos(g), b, _ * Math.sin(g)).add(s),
      y = t.v().lerpVectors(a, w, f).lerp(p, m),
      V = 0.105 + 0.086 * f
    if (
      (t.glint(y, V, l, 1.15 * u),
      t.light.flare(y, V * 2, V * 2, wt, u * 0.53),
      t.veil.plane(y, t.light.right, t.light.up, V, V, l, u * 0.97, T.seal, r),
      m)
    ) {
      let S = t.v().lerpVectors(y, w, 0.68)
      ;(t.light.line(y, S, 0.127, U, 0.83 * u), t.light.line(y, S, 0.024, l, 3.14 * u))
    }
  }
  if (h > 0) {
    let f = k(h, 0.61, 0.068)
    ;(t.glint(p, 0.39, l, f * 1.32),
      t.wave(p, h, 1.17, 0.54, l),
      t.burst(p, h, l, 39, 5.7, {
        axis: v,
        lift: -0.41,
        seed: 117 + o,
        life: 0.73,
      }),
      t.mist(p, h, 0.91, wt, 6))
  }
}
function ei(t) {
  let {
      t: o,
      current: { tip: s },
    } = t,
    e = t.at(2.39).root,
    n = t.floor(t.at(In).shield, 0.041),
    r = o - In,
    c = M(o, 0.082, 0.34, 2.47, 2.68),
    a = M(r, -0.85, -0.23, 0.41, 1.38)
  ;(mt(t, c, R), _t(t, M(r, -0.51, -0.16, 0.11, 0.61), 0.68, C), t.illuminate(s, U, c * 1.63))
  for (let l = 0; l < Tn.length; l++) {
    let i = Tn[l]
    ;(t.trail(i - 0.071, i + 0.057, 0.158, 0.46, l % 2 ? $ : wt, 0.82), E4(t, l, e, n))
  }
  if (c) {
    let l = 1.31 + 0.42 * c
    ;(t.veil.disc(e, l, U, c * 0.63, T.seal, -0.56 * o), Nt(t, e, 1.7, 1.66, c, R, 56))
  }
  if (a) {
    let l = 0.84 + 1.32 * easeOutCubic((r + 0.85) / 0.93)
    ;(t.veil.disc(n, l, C, a * 0.56, T.seal, o * 0.31),
      ot(t, n, l * 1.37, a * 0.38, wt),
      Nt(t, n, 2.13, 1.92, a, C, 95))
  }
  ;(t.trail(2.26, 2.59, 0.227, 0.39, C, 0.75),
    t.flash(n, r, 1.29, Y),
    t.wave(n, r, 3.24, 0.66, R, 1.12),
    t.wave(n, r - 0.28, 3.86, 0.93, wt, 1.25),
    bo(t, n, r, 2.83, a * 0.76, wt, 8),
    Io(t, n, r, 1.24),
    Co(t, n, r, 1.14),
    t.mist(n, r, 2.1, U, 19))
}
var xe = [0.83, 0.082, 1]
function Y4(t, o, s) {
  let e = 0.108 + 0.79 * k(t.t, 0.54, 0.18)
  for (let n = 0; n < 3; n++) {
    let r = t.v(0.64 * Math.sin((n * TAU) / 3), 0.54 * Math.cos((n * TAU) / 3), 1).normalize(),
      c = 7 * t.t + (n * TAU) / 3
    ;(t.arc(o, r, e, c, 4.8, 0.038, wt, s * 0.94), t.arc(o, r, e, c, 4.8, 0.008, R, s * 2.1))
  }
  if (!t.reduced)
    for (let n = 0; n < 88; n++) {
      let r = (t.t * 2.34 + I(n + 134)) % 1,
        c = I(n + 210) * TAU - r * 1.13,
        a = t.v(Math.cos(c), Math.sin(c), I(n + 989) - 0.5),
        l = (1 - r * r) * (e + 0.62) + 0.06,
        i = t.offset(o, a, l),
        d = t.offset(i, a, 0.04 + 0.21 * r)
      t.light.line(i, d, 0.012, n % 4 ? xe : C, 2.82 * Math.sin(r * Math.PI) * s)
    }
}
function K4(t, o, s) {
  if (!(s < 0 || s >= 0.84))
    for (let e = 0; e < 36; e += t.reduced ? 3 : 1) {
      let n = 7 * e,
        r = s / (0.48 + 0.36 * I(n)),
        c = M(r, 0, 0.17, 0.37, 1)
      if (!c) continue
      let a = I(n + 1) * TAU,
        l = (0.63 + I(n + 2) * 1.98) * easeOutCubic(r),
        i = Math.cos(a) * l,
        d = Math.sin(a) * l * 0.62 + 0.23 * r - 0.92 * r * r,
        p = (I(n + 3) - 0.62) * l,
        h = t.v(i, d, p).add(o),
        u = a + (I(n + 4) - 0.5) * r * 9,
        f = t.v(Math.cos(u), Math.sin(u), 0.08),
        m = t.v().subVectors(t.light.eye, h).cross(f).normalize(),
        _ = (0.127 + 0.24 * I(n + 5)) * c,
        g = 0.24 * _,
        b = t.offset(h, f, _),
        w = t.offset(h, f, -0.65 * _),
        y = t.offset(h, m, -g),
        V = t.offset(h, m, g),
        S = e % 3 ? wt : xe
      ;(t.veil.quad(w, y, b, V, S, 1.21 * c, T.silk, 0, 1, e),
        t.light.line(b, y, g * 0.22, R, 3 * c),
        t.light.line(w, b, g * 0.82, S, c))
    }
}
function ni(t) {
  let {
      t: o,
      current: { root: s, tip: e },
    } = t,
    n = 0.64,
    r = o - n,
    c = t.at(n).tip,
    a = M(o, 0.037, 0.29, 0.48, 0.59),
    l = M(r, -0.039, 0.022, 0.13, 0.62),
    i = t.floor(s)
  if (
    (mt(t, M(o, 0.047, 0.265, 0.82, 1.25), wt),
    a &&
      (Y4(t, e, a),
      t.glint(e, 0.27 + 0.28 * k(o, 0.22, 0.51), xe, a * 0.84),
      t.veil.disc(i, 0.98, wt, 0.76 * a, T.seal, o * 1.45),
      t.illuminate(e, xe, a * 2.38)),
    ot(t, i, 1.62, a * 0.33 + l * 0.56, wt),
    t.trail(0.51, 0.718, 0.31, 0.79, wt, 1.08),
    t.flash(c, r, 1.21, R),
    l)
  ) {
    let d = 0.23 + 2.77 * easeOutCubic((r + 0.044) / 0.36),
      p = t.v(1, 0.027, -0.08).normalize(),
      h = t.offset(c, p, -d),
      u = t.offset(c, p, d)
    ;(t.light.line(h, u, 0.36, wt, l * 1.1),
      t.light.line(h, u, 0.023, R, l * 3.68),
      t.light.line(t.offset(c, v, -1.3), t.offset(c, v, 1.3), 0.039, xe, l * 2.2))
    let f = 0.17 + 0.64 * d
    t.veil.plane(c, p, v, f, f, wt, l * 0.94, T.surge, r)
  }
  ;(K4(t, c, r),
    t.wave(t.floor(c), r, 2.52, 0.65, xe, 0.81),
    t.burst(c, r, R, 72, 9.3, {
      gravity: 4,
      life: 0.72,
      seed: 192,
    }),
    t.burst(c, r, wt, 93, 11, {
      gravity: 2,
      life: 0.95,
      seed: 372,
    }))
}
function J4(t, o) {
  let {
      t: s,
      current: { root: e },
    } = t,
    n = k(s, 0.39, 0.77),
    r = k(s, 1.03, 1.31),
    c = t.v(0, 1.28, -0.31).add(e)
  for (let a of [-1, 1])
    for (let l = 0; l < 8; l++) {
      let i = l / 7,
        d = (0.34 + 1.74 * n) * (1 - i * 0.5) * (1 - 0.68 * r),
        p = 1.02 - 1.68 * i + 0.88 * r,
        h = l === 0 ? C : l % 2 ? R : U,
        u,
        f
      for (let m = 0; m <= 26; m++) {
        let _ = m / 26,
          g = Math.sin(_ * Math.PI),
          b = (0.059 + 0.085 * n) * g,
          w = 0.19 + d * _,
          y = _ * p + (0.25 - i * 0.17) * g + 0.075 * _ * Math.sin(11 * s + l * 0.45),
          V = -0.22 * g - _ * (0.35 + 0.36 * i + 1.52 * r),
          S = t.v(a * w, y - b, V).add(c),
          L = t.v(a * w, y + b, V).add(c)
        ;(m &&
          (t.veil.quad(u, S, L, f, h, o * 0.92, T.silk, (m - 1) / 26, _, i),
          t.line(f, L, 0.007, l % 2 ? C : R, o * g * 1.96)),
          (u = S),
          (f = L))
      }
      l % 3 === 0 && t.glint(f, 0.068, Y, o * 0.92)
    }
}
function X4(t, o) {
  for (let s = 0; s < 7; s++) {
    let e = o + s * 0.052,
      n = t.t - e
    if (n < 0 || n >= 0.76) continue
    let r = t.floor(t.at(e).root),
      c = M(n, 0, 0.06, 0.19, 0.76)
    for (let a of [-1, 1]) {
      let l = t.v(0.34 * a, 0, 0.15).add(r),
        i = t.v(0.91 * a, 0.95, -0.51)
      t.burst(l, n, R, 17, 5.9, {
        axis: i,
        spread: 0.64,
        gravity: 8,
        life: 0.65,
        seed: 471 + s * 81,
      })
      let d = t.offset(l, i, (0.15 + 0.89 * easeOutCubic(n / 0.39)) * (1 - s * 0.1))
      ;(t.light.line(l, d, 0.12, U, c * 0.71), t.light.line(l, d, 0.016, R, c * 2.52))
    }
    ot(t, r, 0.87, c * 0.2, U)
  }
}
function ri(t) {
  let {
      t: o,
      current: { shield: s },
    } = t,
    e = t.floor(t.at(0.39).root),
    n = 1.303,
    r = o - n,
    c = t.floor(t.at(n).shield, 0.041),
    a = M(o, 0.35, 0.68, 1.2, 1.32),
    l = M(o, 0.9, 1.15, 1.34, 1.63)
  ;(mt(t, M(o, 0.11, 0.31, 1.31, 1.84), C),
    _t(t, 0.86 * a + 0.24 * l, 0.55 + 0.22 * l, R),
    t.flash(e, o - 0.395, 0.59, C),
    t.wave(e, o - 0.345, 2.21, 0.54, C),
    t.burst(e, o - 0.365, R, 82, 5.4, {
      axis: v,
      gravity: 4,
    }),
    t.trail(0.29, 0.64, 0.26, 0.48, R, 0.76),
    t.trail(0.77, 1.3, 0.23, 0.58, C, 0.73),
    a && J4(t, a),
    t.illuminate(s, U, 1.94 * a + l))
  let i = M(r, -0.34, -0.1, 0, 0.42)
  if (i) {
    let d = 0.61 + 1.08 * k(r, 0.01, -0.35)
    t.veil.disc(c, d, C, 0.61 * i, T.seal, -0.85 * r)
  }
  ;(t.flash(c, r, 1.39, R),
    t.wave(c, r, 3.57, 0.61, U, 1.5),
    t.wave(c, r - 0.058, 3.09, 0.82, C),
    bo(t, c, r, 2.57, M(r, 0, 0.053, 0.21, 0.81), R, 8),
    t.mist(c, r, 2.25, U),
    Co(t, c, r, 0.99),
    Io(t, c, r, 1.05),
    X4(t, n))
}
function H1(t, o, s, e, n, r) {
  let c = t.t - o
  if (c < -0.058 || c > 0.71) return
  let a = t.at(o)[s],
    l = t.v(Math.cos(e), Math.sin(e), 0.13).normalize(),
    i = M(c, -0.048, 0.017, 0.069, 0.363) * r
  if (i) {
    let d = (0.11 + easeOutCubic((c + 0.047) / 0.3)) * r,
      p = t.offset(a, l, -d),
      h = t.offset(a, l, d)
    ;(t.light.line(p, h, 0.19, n, i * 1.07), t.light.line(p, h, 0.028, R, i * 2.19))
  }
  ;(t.flash(a, c, 0.72 * r, n),
    t.burst(a, c, n, 53, 7.45 * r, {
      axis: l,
      life: 0.56,
      seed: Math.round(o * 1e3),
    }),
    t.burst(a, c, R, 27, 5.29 * r, {
      lift: 0.51,
      life: 0.69,
      seed: 401,
    }),
    t.wave(t.floor(a), c, 1.43 * r, 0.43, n, 0.67 * r))
}
function ci(t, o, s, e) {
  let n = M(s, -0.086, 0.032, 0.14, 0.67)
  if (!n) return
  let r = e === 1 ? $ : W,
    c = easeOutCubic((s + 0.086) / 0.4),
    a,
    l
  for (let i = 0; i <= 40; i++) {
    let d = i / 40,
      p = d * 2 - 1,
      h = Math.sin(Math.PI * d),
      u = p * (0.43 + 0.93 * c) * e,
      f = p * (1.34 + 0.67 * c),
      m = -0.67 * p * p + 0.45 * c,
      _ = t.v(u, f, m).add(o),
      g = t.v(u + 0.34 * e * h, f - 0.22 * h, m - 0.34 * h).add(o)
    ;(i &&
      (t.veil.quad(a, g, _, l, r, n * 1.09, T.silk, (i - 1) / 40, d), t.line(l, _, 0.018, r, n * h * 2.53)),
      (a = g),
      (l = _))
  }
}
function ai(t) {
  let {
      t: o,
      current: { root: s, tip: e },
    } = t,
    n = M(o, 0.016, 0.24, 1.09, 1.64),
    r = M(o, 0.39, 0.5, 0.6, 0.75) + M(o, 0.93, 1.12, 1.34, 1.67)
  ;(mt(t, n, W),
    _t(t, r * 0.97, 0.6, $),
    t.illuminate(e, W, 1.07 * n),
    ot(t, t.floor(s), 1.33, r * 0.38, $),
    t.trail(0.245, 0.432, 0.144, 0.39, C, 0.74),
    t.trail(0.653, 0.83, 0.17, 0.42, $, 0.86),
    t.trail(0.84, 1.069, 0.23, 0.53, W, 0.91),
    H1(t, 0.378, 'tip', -0.38, W, 0.86),
    H1(t, 0.553, 'shield', -1.21, $, 0.94),
    H1(t, 0.752, 'tip', 0.96, C, 0.85),
    H1(t, 0.997, 'tip', 0.28, W, 1.07),
    H1(t, 1.171, 'shield', 1.59, $, 1.26))
  let c = o - 1.17,
    a = t.v().lerpVectors(t.at(0.997).tip, t.at(1.171).shield, 0.47)
  ;(ci(t, a, c, 1), ci(t, a, c, -1))
  let l = k(c, 0.6, 0.03) * k(c, -0.084, 0.03)
  ;(t.illuminate(a, $, 2.1 * l),
    t.burst(a, c, C, 91, 7, {
      axis: v,
      spread: 1.45,
      gravity: 9.5,
      seed: 714,
    }),
    t.mist(t.floor(a), c * 1.16, 1.44, $))
}
var t1 = [1, 0.042, 0.072]
function $4(t, o, s) {
  if (!(t.reduced || s < 0 || s > 0.92))
    for (let e = 0; e < 51; e++) {
      let n = e * 5,
        r = s / (0.45 + 0.46 * I(n))
      if (r >= 1) continue
      let c = I(n + 1) * TAU,
        a = (0.45 + I(n + 2) * 1.33) * easeOutCubic(r),
        l = c + r * 0.93,
        i = (0.67 - 1.98 * I(n + 3)) * a,
        d = Math.sin(l) * a * 0.79 + 0.62 * r - 1.69 * r * r,
        p = Math.cos(l) * a * 0.82,
        h = t.v(i, d, p).add(o)
      if (h.y < 0) continue
      let u = (0.029 + 0.098 * I(n + 4)) * M(r, 0, 0.17, 0.42, 1),
        f = c - 8.1 * r,
        m = t.v(Math.cos(f), Math.sin(f), 0.39),
        _ = t.offset(h, m, -u),
        g = t.offset(h, m, u)
      ;(t.light.line(_, g, u * 0.37, t1, 1.96), t.light.line(_, h, u * 0.15, C, 2.23))
    }
}
function N4(t, o, s) {
  let e = M(s, -0.04, 0.022, 0.081, 0.46)
  if (!e) return
  let n = easeOutCubic((s + 0.04) / 0.37)
  for (let r = -1; r <= 1; r++) {
    let c, a
    for (let l = 0; l <= 44; l++) {
      let i = l / 44,
        d = i * 2 - 1,
        p = Math.sin(Math.PI * i),
        h = -d * (0.35 + n * (1.97 - 0.21 * Math.abs(r))),
        u = 0.18 * d + r * (0.09 + n * 0.27) * p,
        f = -0.32 * d * d + 0.24 * n,
        m = t.v(h, u, f).add(o),
        _ = t.v(h, u - (0.12 + 0.2 * n) * p, f - 0.42 * p).add(o)
      ;(l &&
        (t.veil.quad(c, _, m, a, t1, e * 0.95, T.silk, (l - 1) / 44, i, r),
        t.line(a, m, 0.018, r ? W : Y, e * p * (r ? 1.8 : 3.1))),
        (c = _),
        (a = m))
    }
  }
}
function ii(t) {
  let {
      t: o,
      current: { root: s, tip: e },
    } = t,
    n = 0.405,
    r = o - n,
    c = t.at(n).tip,
    a = M(o, 0.026, 0.21, 0.37, 0.61)
  ;(mt(t, a + k(o, 0.86, 0.48) * k(o, 0.33, 0.55) * 0.43, t1),
    t.illuminate(e, t1, a * 1.62),
    t.glint(e, 0.28 * a, C, a * 0.85),
    ot(t, t.floor(s), 1.69, 0.38 * M(o, 0.14, 0.39, 0.5, 0.88), t1),
    t.trail(0.28, 0.487, 0.195, 0.45, t1, 0.89),
    t.flash(c, r, 0.91, Y),
    t.burst(c, r, C, 78, 8.3, {
      axis: t.v(-1.1, 0.22, 0),
      life: 0.59,
      spread: 0.85,
    }),
    t.wave(t.floor(c), r, 1.52, 0.46, W, 0.63),
    N4(t, c, r),
    $4(t, c, r))
}
var o1 = [0.029, 0.95, 0.39],
  Rr = [0.49, 1, 0.68]
function x4(t, o, s, e) {
  let n = 0.24 + 1.18 * e,
    r = 2.56 * e
  for (let c = 0; c < 12; c++) {
    let a = (c * TAU) / 12 + t.t * 0.29,
      l = c % 3 ? o1 : C,
      i
    for (let d = 0; d <= 24; d++) {
      let p = d / 24,
        h = a + p * 0.65,
        u = n * Math.cos(1.57 * p),
        f = r * Math.sin(1.57 * p),
        m = t.v(u * Math.sin(h), f, u * Math.cos(h)).add(o),
        _ = Math.sin(p * Math.PI)
      ;(d && (t.line(i, m, 0.009, l, _ * s * 1.39), t.line(i, m, 0.057, l, _ * s * 0.23)), (i = m))
    }
  }
}
function tp(t, o, s) {
  for (let e = 0; e < 19; e += t.reduced ? 3 : 1) {
    let n = (t.t - 0.37) / (0.38 + 0.34 * I(e + 317)),
      r = s * M(n, 0, 0.2, 0.45, 1)
    if (!r) continue
    let c = e * 2.4 - n * 0.35,
      a = 0.53 + 0.95 * I(77 + e),
      l = (0.38 + 0.73 * I(563 + e)) * n * 2.42,
      i = t.v(a * Math.sin(c), l, a * Math.cos(c)).add(o),
      d = (0.046 + 0.122 * I(163 + e)) * r
    for (let p of [v, t.light.right]) {
      let h = t.offset(i, p, -d),
        u = t.offset(i, p, d)
      t.light.line(h, u, d * 0.33, Rr, r * 2.65)
    }
    t.light.flare(i, d * 2, d * 2, o1, 0.29 * r)
  }
}
function li(t) {
  let {
      t: o,
      current: { root: s, shield: e },
    } = t,
    n = t.floor(s),
    r = o - 0.394,
    c = M(o, 0.046, 0.22, 0.33, 0.48),
    a = M(r, -0.044, 0.082, 0.28, 0.667),
    l = easeOutCubic((r + 0.044) / 0.44),
    i = t.v(0, 1.12, 0.52).add(s)
  ;(mt(t, c * 0.84 + a, Rr),
    _t(t, c * 1.14, 0.64, C),
    t.trail(0.35, 0.494, 0.19, 0.29, o1, 0.72),
    t.illuminate(e, C, c * 1.64),
    t.flash(i, r, 0.83, Y),
    t.wave(n, r, 2.08, 0.53, o1, 0.83),
    ot(t, n, 1.46, c * 0.3 + a * 0.48, o1),
    a &&
      (t.veil.disc(n, 0.44 + 1.16 * l, C, a * 0.82, T.seal, 0.73 - 0.62 * l),
      t.illuminate(t.offset(s, v, 0.86), o1, a * 2.47),
      x4(t, n, a, l),
      tp(t, n, a),
      Nt(t, n, 1.54, 2.68, a * 0.89, Rr, 88),
      t.glint(t.offset(n, v, 2.56 * l), 0.26 * k(l, 0.68, 0.95), Y, a * 0.86)))
}
var ns = 0.758,
  Fr = 1.014,
  Vo = 1.304
function di(t, o) {
  if (o === 1) {
    let s = t.sample(ns).shield
    return pi(s.clone(), s, t.sample(Vo).shield, Fr)
  }
}
function Dr(t, o, s, e) {
  return pi(t.v(), o, s, e)
}
function pi(t, o, s, e) {
  let n = clampRef((e - ns) / (Vo - ns)),
    r = Math.PI * n,
    c = t.lerpVectors(o, s, n)
  return (
    (c.x -= 0.91 * Math.sin(r * 2)),
    (c.y += 0.44 * Math.sin(r) + 0.22 * Math.sin(r * 2)),
    (c.z += 2.42 * Math.sin(r)),
    c
  )
}
function op(t, o, s) {
  let { t: e } = t,
    n = Dr(t, o, s, e),
    r = k(e, ns, Vo),
    c = M(e, ns - 0.04, ns + 0.077, Vo - 0.045, Vo + 0.035),
    a = t.v(-0.44 + r * 0.88, 1, 0.73 - r * 0.35).normalize(),
    l = t.v().crossVectors(a, v).normalize(),
    i = t.v().crossVectors(l, a).normalize(),
    d = 0.3 + 0.31 * c
  ;(t.veil.plane(n, l, i, d, d, C, 1.3 * c, T.seal, 11 * e),
    t.arc(n, a, d, 17 * e, TAU, 0.043, $, 2.7 * c),
    t.arc(n, a, d * 1.09, -23 * e, 4.36, 0.017, R, 2.2 * c),
    t.glint(n, 0.25, R, c),
    t.illuminate(n, $, c * 1.8),
    ot(t, t.floor(n), 0.89, c * 0.39))
  let p = Math.max(ns, e - 0.163),
    h = Math.min(Vo, e),
    u = k(e, Vo + 0.163, Vo - 0.02)
  if (p >= h || !u) return
  let f, m
  for (let _ = 0; _ <= 39; _++) {
    let g = _ / 39,
      b = Dr(t, o, s, p + (h - p) * g),
      w = 0.29 * Math.sin(g * Math.PI) ** 0.7,
      y = t.offset(b, a, w),
      V = t.offset(b, a, -w)
    ;(_ &&
      (t.veil.quad(f, y, V, m, U, u, T.silk, (_ - 1) / 39, g),
      t.line(f, y, 0.013, R, w * u * 4.37),
      t.line(m, V, 0.008, C, w * u * 4.29)),
      (f = y),
      (m = V))
  }
}
function hi(t) {
  let { t: o } = t,
    s = M(o, 0.134, 0.48, 0.701, 0.815),
    e = M(o, 1.217, Vo, 1.365, 1.605),
    n = t.at(ns).shield,
    r = t.at(Vo).shield,
    c = Dr(t, n, r, Fr),
    a = o - Fr
  ;(_t(t, s * 0.87 + e, 0.49 + 0.18 * s, C),
    mt(t, M(o, 0.59, 0.728, 0.88, 1.17), R),
    t.trail(0.725, 0.861, 0.17, 0.33, U, 0.64),
    t.flash(n, o - ns, 0.55, $),
    o > ns - 0.04 && o < Vo + 0.163 && op(t, n, r),
    t.flash(c, a, 0.95, Y),
    t.burst(c, a, C, 91, 7.8, {
      axis: t.v(0.53, 0.09, 0.29),
      life: 0.63,
      seed: 610,
    }),
    t.burst(c, a, $, 59, 6.1, {
      gravity: 3,
      life: 0.55,
    }),
    t.wave(t.floor(c), a, 1.75, 0.47, U),
    t.flash(r, (o - Vo) * 1.23, 0.52, C),
    t.burst(r, o - Vo, R, 47, 4.6, {
      gravity: 3,
      life: 0.365,
      seed: 17,
    }))
}
function ge(t, o, s, e, n, r, c, a, l, i) {
  return {
    label: t,
    hits: l,
    charge: i,
    clip: 'sword_shield_' + o,
    icon: '/app/motions/sword-shield/extra-' + s + '.svg',
    draw: e,
    view: {
      turn: n,
      pitch: r,
      distance: c,
      lead: a,
    },
  }
}
var ui = [
  {
    ...ge('Shield dive', 'skill_l_all', 'dive', ri, -1.58, 0.14, 1.22, 0.02, [0.395, 1.303]),
    targetAnchors: ['root', 'shield'],
  },
  ge('Quick slash', 'skill_m', 'quick', ii, -1.28, 0.28, 1.1, 0.38, [0.405]),
  ge('Charged slash', 'skill_m_charge_hit', 'charge', ni, -1.37, 0.22, 1.24, 0.47, [0.64], 0.46),
  {
    ...ge(
      'Sword & shield flurry',
      'skill_n',
      'flurry',
      ai,
      -1.39,
      0.16,
      1.18,
      0.39,
      [0.378, 0.553, 0.752, 0.997, 1.171],
    ),
    targetAnchors: ['tip', 'shield', 'tip', 'tip', 'shield'],
  },
  ge('Rally', 'dsas_v3_buff', 'rally', li, -1.04, 0.11, 1.07, 0.04, [0.394]),
  {
    ...ge(
      'Shield throw',
      'coolswordshield_attack_d_throw',
      'throw',
      hi,
      -1.96,
      0.29,
      1.27,
      1.08,
      [0.758, 1.014, 1.304],
    ),
    targetPoint: di,
    impactTimes: [1.014],
  },
  {
    ...ge(
      'Aerial barrage',
      'atk_aircombo_all',
      'barrage',
      ei,
      -1.81,
      0.1,
      1.18,
      0.23,
      [0.201, 0.72, 0.94, 1.284, 1.53, 1.796, 2.614],
    ),
    targetAnchors: ['tip', 'tip', 'tip', 'tip', 'tip', 'tip', 'shield'],
  },
]
var rs = [0.024, 0.79, 0.58],
  Cn = [
    [1.03, -0.87, 1.45],
    [1.38, 0.52, 0.94],
    [1.81, -0.12, 1.78],
  ],
  Hr = Cn.map(([t]) => t),
  mi = 2.94,
  s1 = 0.21,
  fi = 0.386
function _i(t) {
  let o = t.sample(0.82).root,
    s = Cn.map(([e, n], r) => {
      let c = Math.sin(n),
        a = Math.cos(n),
        l = createActor(114 + r, 'hero', 0, 0, n + Math.PI)
      return {
        time: e,
        x: c,
        z: a,
        enemy: l,
      }
    })
  return (e, n) => {
    let r = e.clock
    e.actors.length = 1
    let c = 0
    for (let { time: a, x: l, z: i, enemy: d } of s) {
      let p = r - a,
        h = p - 0.146,
        u = mi + (n ? 0.08 : 0.4) * easeOutCubic(h / 0.32)
      ;((d.x = o.x + l * u),
        (d.z = o.z + i * u),
        (d.opacity = 0.38 * M(p, -0.86, -0.49, 0.43, 0.79)),
        (d.flash = 0.5 * M(h, 0, 0.025, 0.05, 0.19)),
        p < -s1 - fi
          ? setClip(d, 'idle_combat', r, !0)
          : h < 0
            ? setClip(d, 'combo_attack_01_01', fi + p + s1)
            : setClip(d, 'hit_combat_f', h),
        e.actors.push(d),
        (c = Math.max(c, M(p, 0, 0.043, 0.07, 0.195))))
    }
    ;((e.hero.pitch = n ? 0 : -0.05 * c), (e.hero.flash = c * 0.2))
  }
}
function sp(t, o, s, e) {
  let r, c
  for (let a = 0; a <= 56; a++) {
    let l = a / 28 - 1,
      i = l * 1.91 * s,
      d = (0.96 + 0.28 * Math.cos(l * Math.PI) + 0.09 * Math.cos(5 * Math.PI * l)) * 1.93,
      p = 0,
      h = 0
    for (let [_, g] of Cn) {
      let b = t.t - _
      if (b < 0 || b > 0.49) continue
      let w = Math.abs(i - g),
        y = b - w * 0.126,
        V = M(y, 0, 0.041, 0.055, 0.168),
        S = M(y, 0.079, 0.164, 0.18, 0.361)
      ;((p += (0.137 * V - 0.051 * S) * k(w, 0.86, 0.045)), (h += (V + 0.43 * S) * k(w, 1.67, 0.12)))
    }
    let u = 1.48 - (t.reduced ? 0 : p),
      f = t.v(Math.sin(i) * u, 0, Math.cos(i) * u).add(o),
      m = t
        .v()
        .copy(f)
        .lerp(o, 0.115 * s)
    if (
      ((m.y += d * s),
      a &&
        (t.veil.quad(r, f, m, c, rs, e * (0.51 + 0.42 * h), T.glass, l - 1 / 28, l, 1),
        t.line(c, m, 0.014 + 0.02 * h, R, (1.52 + h) * e),
        t.line(r, f, 0.032 + 0.048 * h, rs, (1.51 + h) * e),
        a % 7 === 0 || a === 1))
    ) {
      let _ = t.offset(m, v, 0.23 * s)
      ;(t.line(f, m, 0.009, C, e * 1.7), t.line(m, _, 0.023, C, e * 3.8), t.glint(m, 0.106, Y, e))
    }
    ;((r = f), (c = m))
  }
}
function ep(t, o, s, e, n) {
  let r = t.t - o
  if (r < -s1 || r > 0.6) return
  let c = t.v(Math.sin(s), 0, Math.cos(s)),
    a = t.offset(n, c, 1.48 - 0.078 * e)
  a.y = e
  let l = t.offset(n, c, mi)
  if (((l.y = 1.29), r < 0)) {
    let _ = t.v().lerpVectors(l, a, 1 + r / s1),
      g = t.v().lerpVectors(l, a, Math.max(0, 1 + (r - 0.091) / s1)),
      b = k(r, -s1, -0.154)
    ;(t.light.line(_, g, 0.057, C, 1.42 * b), t.glint(_, 0.19, Y, 1.43 * b))
    return
  }
  let i = k(r, 0.52, 0),
    d = 0.1 + 0.68 * easeOutCubic(r / 0.52),
    p = t.v().crossVectors(v, c)
  ;(t.veil.plane(a, p, v, d, d, $, i, T.surge, r),
    t.flash(a, r, 0.48, Y),
    t.burst(a, r, C, 41, 5, {
      axis: c,
      life: 0.51,
      gravity: 3,
    }))
  let h = t.floor(a)
  if ((ot(t, h, 0.92, 0.56 * i, rs), t.wave(h, r - 0.056, 1.04, 0.456, rs, 0.69), t.reduced)) return
  let u = M(r, 0, 0.043, 0.146, 0.235),
    f = t.v().lerpVectors(a, l, Math.min(1, r / 0.146)),
    m = t.v().lerpVectors(a, l, k(r, 0.058, 0.235))
  ;(t.flash(l, r - 0.146, 0.46, rs),
    t.light.line(m, f, 0.091, rs, u),
    t.light.line(m, f, 0.022, R, 2.36 * u),
    t.glint(f, 0.133, R, u))
}
function Br(t) {
  let {
      t: o,
      current: { root: s, shield: e },
    } = t,
    n = M(o, 0.41, 0.68, 2.08, 2.62),
    r = M(o, 0.58, 0.99, 2.15, 2.66),
    c = t.floor(t.at(0.82).root)
  if (
    (_t(t, M(o, 0.08, 0.42, 0.61, 0.87), 0.73, C),
    t.trail(0.36, 0.64, 0.2, 0.14, $, 0.6),
    t.flash(t.floor(t.at(0.64).shield), o - 0.637, 0.88, rs),
    t.wave(c, o - 0.61, 2.45, 0.71, $),
    ot(t, t.floor(s), 1.83, 0.67 * n, rs),
    t.illuminate(e, rs, n * 2),
    r)
  ) {
    ;(sp(t, c, r, n), t.veil.disc(c, 1.6 * r, C, n * 0.9, T.seal, o * 0.17))
    for (let [i, d, p] of Cn) ep(t, i, d, p, c)
    Nt(t, c, 1.46, 2.45, n * 0.68, R, 81, -1)
  }
  let a = M(o, 2.14, 2.38, 2.51, 3.14)
  if (!a || t.reduced) return
  let l = t.v()
  for (let i = 0; i < 46; i++) {
    let d = I(i) * TAU,
      p = 1.47 * (1 - k(o, 2.17, 3.34))
    ;(l.set(Math.sin(d) * p, I(i + 44) * 0.8 + (o - 2.1) * 1.9, Math.cos(d) * p).add(c),
      t.glint(l, 0.028 + I(i + 97) * 0.06, i % 2 ? rs : C, a * 0.86))
  }
}
function np(t, o, s) {
  if (s <= -0.09 || s > 0.53) return
  let e = easeOutCubic(s / 0.53),
    n = M(s, -0.09, 0.012, 0.07, 0.53),
    r = 1.32 + 0.55 * e,
    c = t.v(0, 0.94, e - 0.93).add(o),
    a,
    l
  for (let i = 0; i <= 96; i++) {
    let d = i / 96,
      p = (1 - d) * 3.52 - 0.89,
      h = Math.cos(p) * r,
      u = t.v(0.55 * Math.sin(p), 0.94 + Math.sin(p) * r, h - 0.93 + e).add(o),
      f = t.v().lerpVectors(u, c, 0.48 * Math.sin(Math.PI * d))
    ;(i &&
      (t.veil.ribbon(a, f, u, l, W, n, (i - 1) / 96, d),
      t.line(l, u, 0.029, C, n * 1.7 * Math.sin(Math.PI * d))),
      (a = f),
      (l = u))
  }
}
function gi(t) {
  let {
      t: o,
      current: { tip: s },
    } = t,
    e = o - 0.721,
    n = t.floor(t.at(0.716).tip, 0.024),
    r = t.floor(t.at(0.26).root),
    c = M(o, 0.05, 0.37, 0.65, 0.82)
  ;(mt(t, M(o, 0.08, 0.36, 0.86, 1.37), W),
    t.illuminate(s, W, 2 * c),
    t.wave(r, o - 0.2, 1.64, 0.48, C),
    t.burst(r, o - 0.21, W, 54, 4.4, {
      lift: 1.1,
      life: 0.65,
    }),
    t.trail(0.19, 0.59, 0.18, 0.41, C, 0.57),
    t.trail(0.58, 0.77, 0.31, 0.87, W, 1.04),
    np(t, n, e),
    t.flash(n, e, 1.33, Y))
  let a = M(e, -0.02, 0.05, 0.18, 1)
  ;(ot(t, n, 1.94, 0.44 * a, W),
    bo(t, n, e, 2.1, a, W, 8),
    t.wave(n, e, 2.94, 0.61, W, 1.4),
    t.wave(n, e - 0.11, 1.9, 0.53, C, 0.81),
    t.mist(n, e, 1.85, W, 16),
    Co(t, n, e, 0.94),
    Io(t, n, e))
  let l = k(e, 0.38, 0.05)
  if (e > 0 && l)
    for (let i of [-1, 1]) {
      let d = t.v(i * 0.9, 0.04, 2.82).add(n)
      t.light.line(n, d, 0.023 * l, C, 1.82 * l)
    }
}
function bi(t, o, s, e) {
  let n = t.reduced ? 0 : t.t
  for (let r = 0; r < (t.reduced ? 1 : 4); r++) {
    let c = r * 1.571 + n * 1.37,
      a = t.v(Math.cos(c), 0, Math.sin(c)),
      l = e * (0.253 + 0.054 * Math.sin(21 * n + r * 7)),
      i = t.offset(o, a, l).addScaledVector(v, e * 0.399),
      d = t.offset(o, a, e * 0.17).addScaledVector(v, e),
      p = e * (0.124 + 0.046 * Math.sin(26 * n - r * 4)),
      h = r ? wt : U,
      u = r ? 0.018 : 0.04,
      f = s * (t.reduced ? 0.45 : 0.79 + 0.13 * Math.sin(n * 24 + r))
    ;(es(t, o, i, u, h, f, 120 + r * 17, p), es(t, i, d, u * 0.73, h, f, 56 + r * 29, p * 1.43))
  }
}
function wi(t) {
  let {
      t: o,
      current: { tip: s, root: e },
    } = t,
    n = t.floor(t.at(0.67).tip),
    r = o - 0.67,
    c = M(o, 0.04, 0.26, 0.64, 0.81),
    a = M(o, 0.28, 0.62, 1.62, 2.38),
    l = M(o, 1.54, 1.76, 1.84, 2.52)
  if (
    (mt(t, Math.max(c, a, l), R),
    t.trail(0.1, 0.67, 0.27, 0.7, wt),
    t.trail(1.55, 2.09, 0.22, 0.58, R, 0.9),
    t.illuminate(t.offset(e, v, 0.8), U, 1.8 * a),
    c &&
      (t.glint(s, 0.45, R, c),
      t.burst(t.at(0.23).tip, o - 0.22, wt, 58, 4, {
        gravity: 3,
        life: 0.56,
      })),
    t.flash(n, r, 1.13, R),
    ot(t, n, 2.7, a * 0.66, wt),
    t.wave(n, r, 3.34, 0.68, U, 1.63),
    Io(t, n, r, 0.83),
    bo(t, n, r, 2.23, a * (0.61 + 0.17 * Math.sin(o * 13)), wt, 10),
    t.mist(n, r, 1.67, U),
    Nt(t, n, 1.92, 1.78, a, wt, 95),
    r >= 0 && r < 0.48 && bi(t, n, k(r, 0.48, 0.07), 5.1),
    a)
  ) {
    let i = 1.64 * (0.35 + 0.65 * k(r, -0.31, 0.16)) - 0.58 * k(o, 1.18, 1.73)
    t.veil.disc(n, i, R, a * 0.89, T.seal, -0.51 * o)
    for (let d = 0; d < 6; d++) {
      let p = (TAU * d) / 6 - 0.51 * o,
        h = k(o, 1.1, 1.76),
        u = t.v(Math.cos(p) * i * 0.9, 0, Math.sin(p) * i * 0.9).add(n),
        f = t.offset(u, v, 0.45 + h * 1.23)
      ;(t.light.line(u, f, 0.036, U, a), t.glint(u, 0.13, C, a))
      let m = h * k(o, 1.86, 1.67)
      if (m > 0 && !t.reduced) {
        let _ = t.v().copy(s)
        ;((_.y = Math.max(_.y, 0.07)), es(t, f, _, 0.012, U, m, 779 + d, 0.26 + 0.092 * Math.sin(o * 19 + d)))
      }
    }
  }
  if (l) {
    let i = t.v().lerpVectors(n, s, k(o, 1.62, 1.76))
    if (
      (bi(t, i, l, 3.8),
      t.wave(n, o - 1.74, 3.73, 0.85, R),
      t.flash(t.at(1.76).tip, o - 1.76, 0.86, U),
      !t.reduced)
    )
      for (let d = 0; d < 6; d++) {
        let p = (TAU * d) / 6 - 0.8976000000000001,
          h = t.v(0.95 * Math.cos(p), 0, 0.95 * Math.sin(p)).add(n),
          u = t.v(Math.cos(p), 0.71, Math.sin(p))
        t.burst(h, o - 1.76, wt, 19, 6, {
          axis: u,
          life: 0.71,
          spread: 0.47,
          seed: d * 91,
        })
      }
  }
  t.burst(n, o - 1.68, R, 107, 6, {
    axis: v,
    spread: 0.62,
    gravity: 1,
    life: 1.06,
  })
}
function rp(t, o) {
  let { root: s } = t.current,
    e = k(t.t, 0.5, 1.23),
    n = t.v(),
    r = t.v()
  for (let c = 0; c < 42; c++) {
    let a = TAU * I(c * 4),
      l = I(c * 4 + 1),
      i = (0.38 + 2.9 * l) * e,
      d = 0.32 + I(c * 4 + 2) * 0.76,
      p = (I(c * 4 + 3) + t.t * 2.1) % 1,
      h = 0.34 - p * 1.3
    ;(n.set(d * Math.cos(a), 1.04 + 0.83 * d * Math.sin(a), h).add(s),
      r.set(d * 1.5 * Math.cos(a - 0.3), 1 + d * Math.sin(a - 0.3), h - i).add(s),
      t.light.line(n, r, 0.012 + l * 0.046, c % 3 ? U : C, o * (0.32 + l * 0.81) * Math.sin(Math.PI * p)))
  }
}
function cp(t, o) {
  let { tip: s, forward: e, base: n } = t.current,
    r = M(o, -0.09, 0.01, 0.19, 0.75)
  if (!r) return
  let c = easeOutCubic(o / 0.3),
    a = t.offset(s, e, 0.25 + 1.34 * c),
    l = t.offset(n, e, -0.8)
  ;(t.light.line(l, a, 0.21, U, 0.27 * r, vt.flare),
    t.light.line(n, a, 0.045, R, 2.41 * r),
    t.glint(s, 0.29, Y, r * 1.37))
  for (let i = 0; i < 3; i++) {
    let d, p
    for (let h = 0; h <= 36; h++) {
      let u = h / 36,
        f = (i * TAU) / 3 + 6 * u - o * 8,
        m = Math.sin((1 - u) * 2.25) * k(u, 0, 0.19) * (0.4 + 0.2 * c),
        _ = t.v().lerpVectors(l, a, u),
        g = t.v(Math.cos(f) * m, Math.sin(f) * m, 0).add(_)
      ;(_.lerp(g, 0.58),
        h && t.veil.quad(d, _, g, p, i === 2 ? C : $, r, T.silk, (h - 1) / 36, u, i),
        (d = _),
        (p = g))
    }
  }
}
function ap(t, o, s) {
  if (s < -0.075 || s >= 0.94) return
  let e = t.floor(o.tip, 0.046),
    n = t.v().crossVectors(v, o.forward),
    r = M(s, -0.075, 0.046, 0.142, 0.625),
    c = easeOutCubic((s + 0.075) / 0.69)
  if ((ot(t, e, 1.52, 0.43 * r, $), !t.reduced))
    for (let a of [-1, 1]) {
      let l = t.offset(o.forward, n, a * 1.31).normalize(),
        i = t.offset(e, n, a * 0.139),
        d = t.offset(i, o.forward, 0.78 * c).addScaledVector(v, 0.41 * r),
        p = t.offset(i, l, 2.09 * c)
      ;(ko(t, i, d, p, 0.22, U, R, r * 0.74),
        t.burst(i, s, C, 33, 7.98, {
          axis: l,
          life: 0.7,
          spread: 0.48,
          seed: 203 + a,
        }),
        t.mist(t.offset(i, l, 0.88), (s - 0.035) * 1.42, 0.92, [0.106, 0.195, 0.3], 7))
    }
}
function vi(t) {
  let {
      t: o,
      current: { root: s, shield: e, tip: n },
    } = t,
    r = M(o, 0, 0.46, 0.6, 0.98),
    c = M(o, 0.5, 0.65, 1.06, 1.47),
    a = t.floor(s)
  ;(_t(t, r, 0.5 + 0.47 * k(o, 0.35, 0.68)),
    Nt(t, a, 1.05, 1.7, r, R, 46),
    ot(t, a, 1.46, 0.48 * r + 0.38 * c),
    t.illuminate(e, $, 1.4 * r),
    c && !t.reduced && rp(t, c))
  let l = t.at(0.64)
  ;(t.wave(t.floor(l.root), o - 0.57, 1.87, 0.65, C),
    t.flash(l.shield, o - 0.638, 0.72, $),
    t.burst(l.shield, o - 0.635, R, 76, 5.4, {
      axis: v,
      lift: -0.84,
      life: 0.54,
    }),
    t.trail(0.52, 1.08, 0.22, 0.49, R, 0.77),
    mt(t, M(o, 0.35, 0.72, 1.41, 1.89) + M(o, 2.12, 2.27, 2.45, 2.7) * 0.58),
    cp(t, o - 1.015))
  let i = t.at(1.075),
    d = o - 1.075
  if (
    (ap(t, i, d),
    t.flash(i.tip, d, 1.02, Y),
    t.burst(i.tip, d, C, 107, 8, {
      axis: i.forward,
      spread: 1.37,
      lift: 0.18,
      seed: 14,
    }),
    t.burst(i.tip, d, $, 68, 7.5, {
      axis: i.forward,
      life: 0.51,
      seed: 8,
    }),
    d > 0 && d < 0.58)
  ) {
    let p = 0.15 + 1.3 * easeOutCubic(d / 0.58),
      h = t.offset(i.tip, i.forward, 0.46 * d)
    t.veil.plane(h, t.v(1), v, p, p, C, 1.06 * k(d, 0.58, 0.05), T.surge, d)
  }
  ;(t.illuminate(n, C, 1.63 * c),
    t.mist(t.floor(t.at(1.46).root), o - 1.4, 1.32, U),
    t.trail(2.26, 2.51, 0.155, 0.21, C, 0.63))
}
function Gr(t, o, s, e, n, r, c, a) {
  let l, i
  for (let p = 0; p <= 56; p++) {
    let h = p / 56,
      u = s - h * n,
      f = e * (0.57 + 0.43 * h),
      m = u + r,
      _ = Math.sin(Math.PI * h) ** 0.68,
      g = f * r * Math.cos(m),
      b = t.v(f * Math.sin(u), g, f * Math.cos(u)).add(o),
      w = t.v().lerpVectors(b, o, _ * 0.34)
    ;((w.y -= 0.16 * _),
      p &&
        (t.veil.ribbon(l, w, b, i, c, a, (p - 1) / 56, h), t.line(i, b, 0.004 + 0.013 * _, R, a * _ * 1.7)),
      (l = w),
      (i = b))
  }
}
function yi(t) {
  let {
      t: o,
      current: { root: s },
    } = t,
    e = t.at(0.724),
    n = t.floor(e.root),
    r = o - 0.724,
    c = t.v(0, 1.23, 0).add(s),
    a = M(o, 0.05, 0.45, 0.71, 1.15),
    l = M(o, 0.58, 0.737, 0.86, 1.55),
    i = easeOutCubic((o - 0.69) / 0.86)
  if (
    (mt(t, M(o, 0.04, 0.36, 0.86, 1.37), R),
    ot(t, t.floor(s), 1.83, a * 0.35 + l * 0.6),
    t.trail(0.17, 0.87, 0.21, 0.5, $, 0.86),
    t.illuminate(c, U, l * 2),
    a)
  )
    for (let h = 0; h < 2; h++) {
      let u = t.offset(s, v, 0.28 + k(o, 0.09, 0.66) * 0.79)
      Gr(t, u, h * Math.PI - 10 * o, 0.7 + a * 0.54, 3.4, h ? -0.34 : 0.34, U, a * 0.48)
    }
  if (l) {
    let h = 3.4 - 9 * i,
      u = 1.05 + 1.1 * i
    ;((c.y -= i * 0.41),
      Gr(t, c, h, u, 4.65, 0.21, $, l * 0.83),
      Gr(t, c, h + 3.12, u * 0.93, 4.34, -0.24, U, l * 1.06),
      t.arc(c, t.v(-0.21, 1, 0.05).normalize(), u * 1.03, -h, 4.7, 0.013, C, l * 2.2),
      t.arc(c, t.v(0.24, 1, 0.06).normalize(), u, 3.27 - h, 3, 0.007, C, l * 2))
    let f = t.v(),
      m = t.v()
    for (let _ = 0; _ < 118; _ += t.reduced ? 4 : 1) {
      let g = I(_ + 50) * TAU - i * 3.2,
        b = u * (0.63 + 0.59 * I(_ + 330)),
        w = c.y + (I(_) - 0.5) * 1.64 * i
      f.set(n.x + b * Math.sin(g), w + 0.25 * Math.cos(g), n.z + b * Math.cos(g))
      let y = 0.025 + I(30 + _) ** 4 * 0.2
      ;(m.set(n.x + b * Math.sin(g + y), f.y - 0.03, n.z + b * Math.cos(g + y)),
        t.light.line(m, f, 0.005 + I(_ + 740) * 0.012, _ % 4 ? R : C, l * 2.21))
    }
  }
  if (
    (t.flash(e.tip, r, 0.75, R),
    t.wave(n, r - 0.046, 2.53, 0.57, $, 0.64),
    t.arc(n, v, 0.47 + i, 0.4 - 7 * i, 4.7, 0.005, C, l),
    r < 0 || r > 0.928 || t.reduced)
  )
    return
  let d = t.v().subVectors(t.at(0.737).tip, t.at(0.711).tip).normalize()
  t.burst(e.tip, r, C, 55, 7.4, {
    axis: d,
    lift: 0.12,
    spread: 0.72,
    life: 0.59,
  })
  let p = Math.atan2(e.tip.x - n.x, e.tip.z - n.z)
  for (let h = 0; h < 8; h++) {
    let u = r - h * 0.043
    if (u < 0) continue
    let f = p - (h * TAU) / 8,
      m = t.v(1.41 * Math.sin(f), 0.048, 1.41 * Math.cos(f)).add(n),
      _ = t.v(-Math.cos(f), 0.09, Math.sin(f))
    ;(t.mist(m, u * 2, 0.94, [0.07, 0.16, 0.36], 5),
      t.burst(m, u, R, 16, 5, {
        axis: _,
        spread: 0.58,
        life: 0.49,
        seed: h * 59,
      }))
  }
}
function ki(t, o, s, e, n) {
  if (e < 0.002) return
  let r = t.v(),
    c = t.v(),
    a = t.v(),
    l = t.v(),
    i = t.reduced ? 28 : 52
  for (let d = 0; d <= i; d++) {
    let p = d / i
    if ((n(a, l, p, Math.sin(Math.PI * p)), d)) {
      let h = e * M((d - 0.5) / i, 0, 0.23, 0.86, 1)
      ;(t.veil.quad(r, a, l, c, o, h * 1.36, T.silk, (d - 1) / i, p),
        t.line(c, l, 0.014 * h, s, 2.36 * h),
        t.reduced || t.line(r, a, 0.009 * h, o, 0.92 * h))
    }
    ;(r.copy(a), c.copy(l))
  }
}
function Vi(t, o) {
  let { t: s } = t,
    e = M(s, 0.23, 0.3, 0.4, 0.606)
  if (e) {
    let { tip: r, root: c } = t.at(Math.min(s, 0.386)),
      a = Math.atan2(r.x - c.x, r.z - c.z),
      l = 3.1 - 5.92 * k(s, 0.327, 0.619),
      i = t.at(o).root
    ki(t, C, Y, e, (d, p, h, u) => {
      let f = l + (a - l) * h,
        m = Math.sin(f),
        _ = Math.cos(f),
        g = 0.74 + 0.56 * k(2.93 - f, 0, 2.83) + 0.52 * u
      ;(p.set(m * g, 1.065 - 0.209 * _ * g + 0.036 * m, _ * g).add(i),
        d
          .set(m, -0.209 * _, _)
          .multiplyScalar(-0.73 * u)
          .add(p))
    })
  }
  let n = t.at(o).tip
  ;(t.flash(n, s - o, 0.66, Y),
    t.burst(n, s - o, C, 30, 5, {
      axis: t.v(-1, 0.12, 0),
      life: 0.32,
      seed: 64,
    }))
}
function Mi(t, o, s, e, n) {
  let r = e === 1,
    c = r ? U : W,
    a = r ? R : C,
    l = r ? 1.45 : 1.26,
    i = k(t.t, 0.594, 0.779),
    d = s + (r ? 0 : Math.PI),
    p = 2.75 + 1.84 * i
  if (
    (ki(t, c, a, n, (f, m, _, g) => {
      let b = d + (1 - _) * p,
        w = Math.sin(b),
        y = Math.cos(b),
        V = (0.68 + 0.32 * i) * (l + 0.18 * g - 0.42 * _ ** 5),
        S = e * (0.32 * w + 0.32 * (1 - _)) - 0.14 * y
      ;(m.set(S, V * w, V * y - 0.64 * (1 - _)).add(o),
        f
          .set(0.16 * e, -w, -y)
          .multiplyScalar(0.47 * g)
          .add(m))
    }),
    t.reduced)
  )
    return
  let h = t.v(),
    u = t.v()
  for (let f = 0; f < 19; f++) {
    let m = d + p * I(f + 32),
      _ = Math.sin(m),
      g = Math.cos(m),
      b = l + 0.12 + I(f * 17) * 0.28,
      w = e * (0.32 * _ + 0.19) - 0.14 * g
    ;(h.set(w, _ * b, g * b - 0.029 * f).add(o),
      u
        .set(0, g, -_)
        .multiplyScalar(0.04 + 0.19 * I(f + 35))
        .add(h),
      t.light.line(h, u, 0.018, a, n * 1.86),
      f % 6 === 1 && t.glint(h, 0.09, a, n))
  }
}
function Ur({ root: t, tip: o }) {
  return Math.atan2(o.y - t.y - 0.6, o.z - t.z)
}
function Si(t, o, s) {
  let {
    t: e,
    current: { root: n },
  } = t
  if (e < 0.54 || e > 1.48) return
  let r = M(e, 0.592, 0.74, 1.132, 1.325)
  if (r) {
    let c = t.offset(n, v, 0.6),
      a = Ur(t.current),
      l = Ur(t.at(e - 0.015)),
      i = Ur(t.at(e + 0.015)),
      d = a + 0.28 * (Math.sin(l - a) + Math.sin(i - a))
    ;(Mi(t, c, d, 1, r), Mi(t, c, d, -1, r * 0.87), t.illuminate(c, U, r * 2.1))
  }
  for (let c = 0; c < 2; c++) {
    let a = c ? s : o,
      l = e - a
    if (l < 0 || l > 0.46) continue
    let i = t.at(a).tip,
      d = t
        .v()
        .subVectors(t.at(a + 0.009).tip, t.at(a - 0.009).tip)
        .normalize(),
      p = a === o ? R : C
    ;(t.flash(i, l, 0.66, p),
      t.burst(i, l, p, 38, 8.15, {
        axis: d,
        spread: 0.68,
        life: 0.44,
        seed: Math.round(a * 120),
      }),
      t.wave(t.floor(i), l, 1.38, 0.36, p, 0.69))
  }
}
var B1 = [0.31, 0.75, 1.01, 1.647],
  Or = B1.at(-1)
function Li(t) {
  return k(t, 1.411, 1.779)
}
function ip(t, o) {
  let s = k(t, 0.455, 0.91),
    e = k(t, 0.97, 1.422),
    n = Li(t),
    r = k(t, 2.46, 3.55),
    c = o.hero.z + 0.28,
    a = k(t, 1.14, 1.415) * (1 - r)
  return {
    center: {
      x: 0,
      y: 1.04 + 0.62 * s + 0.84 * e - 1.23 * k(t, 1.524, 1.896) - 0.21 * r,
      z: c + (0.56 + 2.87 * n - c) * a,
    },
    distance: 1.075 + 0.07 * s + 0.34 * e + 0.19 * n - 0.53 * r,
  }
}
function lp(t, o, s) {
  if (t.t <= 0.996 || s > 1.635) return
  let e = t.v(0.27, 0, 0.963),
    n = t.v().crossVectors(v, e),
    r = t.offset(t.at(1.457).chest, n, 0.41),
    c = M(t.t, 1.06, 1.37, 1.48, 1.709)
  c && (t.veil.plane(r, e, v, 1.38, 1.38, C, 0.74 * c, T.seal, -t.t * 0.65), t.illuminate(r, C, 2.1 * c))
  let a = k(s, 0.97, 1.412),
    l = Li(t.t)
  for (let i = -4; i <= 4; i++) {
    let d = Math.abs(i),
      p = k(t.t, 1.002 + d * 0.041, 1.293 + d * 0.037),
      h = 0.04 + 0.077 * d,
      u = s - h,
      f = p * (1 - k(u, 0.87, 1.26))
    if (f < 0.002) continue
    let m = k(t.t, 1.452 + d * 0.028, Or + h),
      _ = i * 0.59,
      g = t.v().copy(n).multiplyScalar(Math.cos(_)).addScaledVector(e, Math.sin(_)),
      b = t.offset(o, g, 1.88 + 0.22 * (d % 2)),
      w = i * (0.24 + 0.28 * p),
      y = t.v().copy(v).multiplyScalar(Math.cos(w)).addScaledVector(e, Math.sin(w)),
      V = t
        .v()
        .copy(v)
        .addScaledVector(g, 0.26)
        .lerp(y, 1 - m)
        .normalize(),
      S = t.offset(r, y, 0.42 + 0.59 * p).lerp(b, m)
    S.z += (o.z - r.z) * Math.max(0, l - m) * k(-i, 0, 3)
    let L = t.reduced ? 0 : M(u, 0, 0.079, 0.091, 0.179)
    S.y += 1.18 * Math.sin(Math.PI * m) + 0.094 * L - 0.11 * m
    let Z = (1.56 + 1.02 * m - d * 0.089 + 0.16 * (d % 2)) * (0.34 + 0.66 * p) * (1 - 0.93 * a),
      Q = d % 2 ? R : C,
      j = t.offset(S, V, Z)
    if (u > 0.81 && !t.reduced) {
      let G = M(u, 0.81, 0.986, 1.047, 1.247),
        J = t.current.shield
      ct(
        t,
        Q,
        G * 0.91,
        0.079,
        (rt, Pt) => {
          let It = Pt * k(u, 0.81, 1.119)
          ;(rt.lerpVectors(j, J, It).addScaledVector(e, i * 0.104 * Math.sin(It * Math.PI)),
            (rt.y += 0.68 * Math.sin(It * Math.PI)))
        },
        17,
      )
    }
    let P = t.v().lerpVectors(S, j, 0.5),
      A = t.v().subVectors(t.light.eye, P).cross(V).normalize()
    ;(t.veil.plane(P, A, V, 0.193 * Z, 0.5 * Z, Q, f * 0.96, T.blade, u),
      t.light.line(S, j, 0.081, Q, 0.27 * f),
      t.glint(t.offset(S, V, Z * 0.741), 0.146, Y, f))
    let F = M(u, -0.24, -0.08, -0.031, 0.21)
    if ((F && t.light.line(S, t.offset(j, V, 2.74), 0.096, Q, 0.49 * F, vt.shaft, 0, 1), u < 0)) continue
    ;(t.burst(b, u, Q, 19, 6.15, {
      life: 0.61,
      lift: 0.87,
      seed: i * 117,
    }),
      t.wave(b, u, 0.81, 0.348, Q),
      ot(t, b, 0.63, f * 0.39, Q))
    let H = M(u, 0, 0.036, 0.082, 0.462)
    if (H && !t.reduced) {
      let G = t.offset(b, g, 0.17 + 1.39 * easeOutCubic(u / 0.46))
      ;(t.light.line(b, G, 0.103, Q, H * 0.52),
        t.line(b, G, 0.023, Y, 1.58 * H),
        t.glint(b, 0.245, Q, 1.49 * H))
    }
  }
}
function dp(t, o, s) {
  let e = M(o, -0.189, -0.067, 0.038, 0.286)
  if (!e) return
  let n = t.at(1.472).tip,
    r = k(o, -0.151, 0),
    c = k(o, 0.024, 0.29),
    a = t.v().lerpVectors(t.current.tip, s, k(o, -0.062, 0)),
    l = (i, d) => {
      let p = c + d * (1 - c)
      ;(i.lerpVectors(n, a, p), (i.y += 1.18 * Math.sin(p * Math.PI) * r))
    }
  ;(ct(t, C, e * 1.41, 0.37, l, 42),
    ct(
      t,
      R,
      e,
      0.126,
      (i, d) => {
        ;(l(i, d), (i.x += 0.29 * Math.sin(d * Math.PI)))
      },
      36,
    ))
}
function pp(t) {
  let {
      t: o,
      current: { root: s, tip: e },
    } = t,
    n = o - Or,
    r = M(o, 0.14, 0.28, 1.59, 2.38)
  ;(mt(t, r + 0.86 * M(o, 2.7, 3, 3.21, 3.42)),
    _t(t, M(o, 0.03, 0.28, 0.52, 0.78) + M(o, 2.751, 3.077, 3.19, 3.554), 0.67),
    t.illuminate(e, U, 1.67 * r),
    o < 0.81 && Vi(t, B1[0]),
    o > 0.48 && o < 1.09 && t.wave(t.floor(t.at(0.54).root), o - 0.48, 1.91, 0.61, U),
    Si(t, B1[1], B1[2]))
  let c = r * k(o, 1.44, 1.19)
  if ((c && Nt(t, s, 1.54, 1.82, c, C, 47), o < 0.99)) return
  let a = t.floor(t.at(1.75).root)
  a.z += 0.4
  let l = M(o, 1.354, 1.667, 2.37, 3.34)
  if (l) {
    ot(t, a, 2.82, l * 0.3, W)
    let d = 0.51 + 2.08 * easeOutCubic((n + 0.31) / 0.67)
    ;(t.veil.disc(a, d, C, l * 0.68, T.seal, o * 0.18),
      Nt(t, a, 2.7, 3.7, l, C, 68),
      t.illuminate(t.offset(a, v, 0.62), W, l * 1.18))
  }
  lp(t, a, n)
  let i = t.floor(t.at(Or).tip, 0.07)
  ;(dp(t, n, i),
    t.trail(2.94, 3.27, 0.135, 0.19, C, 0.62),
    !(n < 0) &&
      (t.flash(i, n, 1.42, C),
      t.wave(i, n, 3.31, 0.68, Y, 1.19),
      t.wave(a, n - 0.31, 3.95, 0.77, U, 1.34),
      bo(t, i, n, 2.79, l * k(n, 1.22, 0.53) * 0.52, W, 5),
      t.mist(a, n, 2.57, [0.21, 0.091, 0.04], 10),
      Co(t, i, n, 1.24),
      Io(t, i, n, 1.15),
      t.burst(a, n - 0.316, C, 69, 8.3, {
        axis: v,
        gravity: 4.6,
        life: 1.33,
        seed: 812,
      }),
      t.wave(a, n - 1.09, 2.95, 0.86, C, 0.56)))
}
var zi = {
  label: '终结技',
  clip: 'sword_shield_skill_g_all',
  icon: '/app/motions/sword-shield/ultimate.svg',
  view: {
    turn: -2.11,
    pitch: 0.143,
    distance: 1.36,
    lead: 0.38,
  },
  hits: B1,
  pauses: [0.522, 0.89, 1.453],
  chargeAt: 'tip',
  focus: ip,
  draw: pp,
}
var Zi = {
  sword_shield_coolswordshield_attack_b_throw: {
    role: 'Group taunt',
    cooldown: 10,
    range: 5,
    description: 'Raise your shield to draw the attention of up to three enemies attacking your allies.',
  },
  sword_shield_guard_all: {
    role: 'Ally protection',
    cooldown: 9,
    range: 4,
    description:
      'Link your shield to one nearby ally. Redirect the next hit to your guard before it reaches them.',
  },
  sword_shield_handsomeswordshield_impact: {
    role: 'Knockback',
    cooldown: 5,
    range: 3,
    description: 'Drive one enemy away from an ally with a shield hit. Immovable bosses stay put.',
  },
  sword_shield_skill_k: {
    role: '突进',
    cooldown: 4.2,
    range: 6,
    description: 'Rush behind your shield, then thrust as you catch a retreating enemy.',
  },
  sword_shield_skill_b: {
    role: 'Area sweep',
    cooldown: 3.8,
    range: 2.5,
    description: 'Spin in place and send twin arcs around you when enemies close in from both sides.',
  },
  sword_shield_skill_i_all: {
    role: '防御',
    cooldown: 3.2,
    range: 0,
    description: 'Hold to raise a curved barrier. Face the incoming volley to cover allies behind you.',
  },
  sword_shield_skill_a: {
    role: 'Leaping strike',
    cooldown: 4.8,
    range: 4.5,
    description: 'Leap forward and split the ground on landing. Catch an enemy just outside sword range.',
  },
  sword_shield_skill_e_all: {
    role: 'Charged area attack',
    cooldown: 6.5,
    range: 3,
    description: 'Plant your sword and hold to gather lightning. Release when enemies crowd the blade.',
  },
  sword_shield_skill_g_all: {
    role: '终结技',
    cooldown: 0,
    range: 8,
    description:
      'Cut through the group and call down a ring of blades. Save it to interrupt a dangerous cast.',
  },
  sword_shield_skill_c: {
    role: 'Launcher',
    cooldown: 3,
    range: 2,
    description: 'Sweep upward from the ground to lift a nearby enemy into an aerial combo.',
  },
  sword_shield_skill_d_all: {
    role: 'Aerial strike',
    cooldown: 5.2,
    range: 3.5,
    description: 'Dive sword first and send ice spikes out in a fan. Land just in front of a group.',
  },
  sword_shield_skill_f_all: {
    role: '空中砸击',
    cooldown: 6.4,
    range: 3,
    description:
      'Crash down behind your shield. A second shockwave catches enemies that stay near the impact.',
  },
  sword_shield_skill_h_all: {
    role: 'Shield charge',
    cooldown: 4.6,
    range: 6,
    description: 'Burst forward and smash through the front line to open a path for your team.',
  },
  sword_shield_skill_j_all: {
    role: 'Sustained damage',
    cooldown: 5.6,
    range: 2,
    description: 'Tap to chain four bursts of thrusts. Stay close while a staggered enemy recovers.',
  },
  sword_shield_skill_j_to_k_all: {
    role: 'Pursuit combo',
    cooldown: 7.4,
    range: 6,
    description: 'Build up a flurry, then charge after a retreating target with a piercing thrust.',
  },
  sword_shield_skill_l_all: {
    role: 'Diving charge',
    cooldown: 6.8,
    range: 8,
    description: 'Leap across the gap and land shield first. Catch a distant group before it can spread out.',
  },
  sword_shield_skill_m: {
    role: 'Quick strike',
    cooldown: 2.2,
    range: 2,
    description: 'Make one fast cut during a brief opening and recover in time to guard.',
  },
  sword_shield_skill_m_charge_hit: {
    role: 'Guard break',
    cooldown: 4.5,
    range: 3,
    description: 'Hold to strengthen a single slash. Release against a braced enemy to break its stance.',
  },
  sword_shield_skill_n: {
    role: '近战爆发',
    cooldown: 4.4,
    range: 4,
    description: 'Alternate sword cuts and shield hits to keep pressure on an enemy backing away.',
  },
  sword_shield_dsas_v3_buff: {
    role: 'Recovery',
    cooldown: 14,
    range: 0,
    description:
      'Raise your shield to restore health. Use a lull in the fight to recover before pushing forward.',
  },
  sword_shield_coolswordshield_attack_d_throw: {
    role: 'Returning throw',
    cooldown: 5.4,
    range: 3.5,
    description: 'Throw your shield in a returning arc to tag enemies just beyond your sword.',
  },
  sword_shield_coolswordshield_attack_c_throw: {
    role: 'Group pull',
    cooldown: 12,
    range: 6,
    description:
      'Drag up to three enemies in front of you into melee range to protect allies or group targets. Immovable bosses stay put.',
  },
  sword_shield_atk_aircombo_all: {
    role: '空中连招',
    cooldown: 7.2,
    range: 3.5,
    description: 'Each aerial hit summons a star. Land near a group to bring them all down together.',
  },
  sword_shield_atk_3combo_a_all: {
    role: 'Close combo',
    cooldown: 3.2,
    range: 2.5,
    description: 'Chain three cuts in place. Keep the target close for the crossing finish.',
  },
  sword_shield_atk_3combo_b_all: {
    role: 'Shield combo',
    cooldown: 3.6,
    range: 3,
    description: 'Follow a shield hit with a long thrust to catch a target stepping out of reach.',
  },
  sword_shield_atk_3combo_c_all: {
    role: 'Heavy combo',
    cooldown: 5.8,
    range: 6.5,
    description: 'Advance with three slower blows. Finish on a cluster to split the ground beneath it.',
  },
  sword_shield_atk_4combo_all: {
    role: 'Storm combo',
    cooldown: 6.4,
    range: 8,
    description:
      'Chase with three hits, then call down lightning on the fourth. Commit when the target is cornered.',
  },
  sword_shield_atk_shield_2combo_all: {
    role: 'Close burst',
    cooldown: 3.4,
    range: 2.5,
    description: 'Strike twice with the shield. The second hit bursts outward to clear space around you.',
  },
  sword_shield_dsas_v1_combo1: {
    role: '推进横扫',
    cooldown: 4.8,
    range: 6,
    description: 'Step through four cuts and finish wide to catch enemies crossing your path.',
  },
  sword_shield_dsas_v1_combo2: {
    role: 'Stance break',
    cooldown: 4.2,
    range: 4,
    description: 'Rush a guarding enemy with three quick hits. The last spin catches nearby targets too.',
  },
  sword_shield_dsas_v1_combo3: {
    role: 'Pursuit',
    cooldown: 5.8,
    range: 6,
    description: 'Open with one cut, then follow a dodging target with four more as it retreats.',
  },
  sword_shield_dsas_v1_combo4: {
    role: 'Defensive sweep',
    cooldown: 5.2,
    range: 5.5,
    description: 'Lead with your shield and cut across the front line after the enemy swings.',
  },
  sword_shield_dsas_v1_combo5: {
    role: 'Delayed thrust',
    cooldown: 6.2,
    range: 9,
    description: 'Open with two quick strikes. Let the enemy move back into reach before the final thrust.',
  },
  sword_shield_dsas_v1_combo6: {
    role: 'Closing slam',
    cooldown: 4.8,
    range: 5,
    description: 'Follow two measured blows with a rushing slam to catch enemies gathering ahead.',
  },
  sword_shield_dsas_v2_combo1: {
    role: 'Fast pursuit',
    cooldown: 4.1,
    range: 6.5,
    description: 'Close in with three quick cuts. Lightning lands on the last hit as the target retreats.',
  },
  sword_shield_dsas_v2_combo2: {
    role: 'Advancing burst',
    cooldown: 4.7,
    range: 4.5,
    description: 'Step into the pack with four hits. The last one bursts outward to reach the back row.',
  },
  sword_shield_dsas_v2_combo3: {
    role: 'Counterattack',
    cooldown: 5.2,
    range: 7,
    description: 'Answer a missed swing with two quick hits, then chase with three sweeping cuts.',
  },
  sword_shield_dsas_v3_combo_a: {
    role: 'Spinning combo',
    cooldown: 3.9,
    range: 4,
    description: 'Chain three slashes into a whirlwind when enemies gather around your target.',
  },
  sword_shield_dsas_v3_combo_b: {
    role: 'Delayed counter',
    cooldown: 5.6,
    range: 9,
    description: 'Wait out a long swing, then rush back in with three closely spaced cuts.',
  },
  sword_shield_dsas_v3_combo_c: {
    role: 'Wide combo',
    cooldown: 4.3,
    range: 5.5,
    description: 'Sweep across a moving group and finish with a crossing slash before it can scatter.',
  },
}
function Qi(t) {
  return t.flatMap((o, s) => [
    [o - 0.051, 'wind', [0.106, 0.12, 0.148][s % 3], 1.44 + 0.19 * Math.cos(s * 1.97), s % 2 ? 0.31 : -0.3],
    [o, 'hit_hero', [0.22, 0.18, 0.23][s % 3], 1.17 + 0.1 * Math.sin(s * 3.47)],
  ])
}
var hp = {
  skill_k: {
    contacts: ['bash', 'lance'],
    cues: [
      [0.174, 'dash', 0.39],
      [0.466, 'chain', 0.11, 1.27],
      [0.731, 'sk_trinity_cut', 0.22],
    ],
  },
  coolswordshield_attack_c_throw: {
    contacts: ['ward', 'slam'],
    cues: [
      [0.156, 'surge', 0.145, 0.75],
      [0.416, 'chain', 0.22, 1.37, -0.42],
      [0.552, 'block', 0.31, 0.86],
      [0.555, 'chain', 0.23, 1.49, 0.47],
      [0.764, 'shear', 0.22, 1.33, 0.38],
      [0.769, 'shear', 0.19, 0.86, -0.44],
      [0.793, 'pull', 0.56, 1.03],
      [0.821, 'chain', 0.42, 1.15, 0.3],
      [0.86, 'depth', 0.28, 0.72],
      [1.18, 'block', 0.26, 0.68, -0.43],
      [1.184, 'land', 0.21, 0.84, 0.42],
    ],
  },
  skill_b: {
    contacts: ['cyclone'],
    cues: [
      [0.15, 'sk_spin', 0.23, 1.18],
      [0.36, 'wind', 0.28, 0.8, -0.54],
    ],
  },
  skill_i_all: {
    contacts: ['bash', 'ward', 'ward', 'ward'],
    cues: [
      [0.313, 'sk_trinity_charge', 0.15, 1.39],
      [0.691, 'surge', 0.2, 0.75],
      [2.142, 'wind', 0.22, 0.65],
    ],
  },
  skill_a: {
    contacts: ['rift'],
    cues: [
      [0.182, 'surge', 0.22, 1.09],
      [0.263, 'pull', 0.265, 1.114],
      [0.794, 'land', 0.39],
    ],
  },
  skill_e_all: {
    contacts: ['storm', 'nova'],
    cues: [
      [0.197, 'sk_skyfall', 0.21, 1.16],
      [0.813, 'spark', 0.28, 0.86],
      [1.623, 'spark', 0.21, 1.43],
    ],
  },
  skill_g_all: {
    contacts: ['slash', 'crescent', 'crescent', 'slam'],
    cues: [
      [0.087, 'surge', 0.18, 0.67],
      [0.46, 'sk_trinity_split', 0.18, 1.32],
      [1.12, 'pull', 0.31, 0.84],
      [1.647, 'sk_trinity_slam', 0.34],
      ...Array.from(
        {
          length: 5,
        },
        (t, o) => [1.687 + 0.077 * o, 'shear', 0.19 - 0.023 * o, 1.08 - 0.08 * o, o % 2 ? 0.47 : -0.47],
      ),
      [1.88, 'nova', 0.21, 0.83],
      [2.728, 'surge', 0.21, 0.75],
      [2.92, 'hero_swing', 0.26, 1.07],
    ],
  },
  skill_c: {
    contacts: ['flare'],
    cues: [
      [0.179, 'hero_swing_heavy', 0.18, 1.48],
      [0.519, 'surge', 0.21, 1.5],
    ],
  },
  skill_d_all: {
    contacts: ['slam'],
    cues: [
      [0.134, 'pull', 0.27, 1.17],
      [0.666, 'spark', 0.22, 0.9],
    ],
  },
  skill_f_all: {
    contacts: ['slam', 'rift', 'bash'],
    cues: [
      [0.271, 'pull', 0.27, 0.69],
      [0.98, 'stone', 0.37, 0.67],
      [1.708, 'chain', 0.17, 1.22],
    ],
  },
  skill_h_all: {
    contacts: ['ward', 'bash'],
    cues: [
      [0.197, 'land', 0.27],
      [0.54, 'dash', 0.32, 1.17],
      [0.904, 'spark', 0.25],
    ],
  },
  skill_j_all: {
    contacts: ['lance', 'lance', 'lance', 'flare'],
    cues: [
      ...Qi([0.25, 0.38, 0.55, 0.875, 1.01, 1.175, 1.5, 1.65, 1.825, 2.15, 2.272, 2.45]),
      [1.88, 'sk_spin', 0.21, 1.49],
    ],
  },
  skill_j_to_k_all: {
    contacts: ['lance', 'lance', 'lance', 'bash', 'nova'],
    cues: [
      ...Qi([0.249, 0.381, 0.548, 0.873, 1.01, 1.184, 1.5, 1.645, 1.819]),
      [2.196, 'pull', 0.35, 0.71],
      [2.46, 'dash', 0.38],
    ],
  },
  skill_l_all: {
    contacts: ['bash', 'rift'],
    cues: [
      [0.265, 'bk_leap', 0.27, 1.12],
      [0.784, 'pull', 0.31, 0.983],
    ],
  },
  skill_m: {
    contacts: ['slash'],
    cues: [[0.196, 'dash', 0.26, 1.4]],
  },
  skill_m_charge_hit: {
    contacts: ['crescent'],
    cues: [
      [0.398, 'sk_trinity_cut', 0.3, 0.84],
      [0.64, 'nova', 0.24, 1.2],
    ],
  },
  skill_n: {
    contacts: ['slash', 'bash', 'lance', 'slash', 'nova'],
    cues: [[0.203, 'dash', 0.3, 1.19]],
  },
  dsas_v3_buff: {
    contacts: ['rally'],
    cues: [
      [0.131, 'land', 0.19, 0.66],
      [0.731, 'surge', 0.13, 1.33],
    ],
  },
  coolswordshield_attack_d_throw: {
    contacts: ['flare', 'bash', 'ward'],
    cues: [
      [0.611, 'sk_spin', 0.23, 1.5, -0.3],
      [0.813, 'wind', 0.29, 0.88, 0.46],
      [1.11, 'wind', 0.26, 1.13, -0.47],
    ],
  },
  atk_aircombo_all: {
    contacts: ['flare', 'lance', 'slash', 'lance', 'slash', 'lance', 'slam'],
    cues: [
      [0.187, 'dash', 0.15, 0.82],
      [1.927, 'pull', 0.31, 0.66],
      [2.168, 'wind', 0.19, 0.62],
    ],
  },
}
function up(t) {
  return hp[t.slice(13)]
}
var qi = {
  pitch: 1,
  edge: 'shear',
  hit: 'hit_hero',
  swing: 'hero_swing',
  pattern: up,
}
function x(t, o) {
  return [
    {
      paths: [
        ['shade', t, 'edge', 3],
        ['light', o],
      ],
    },
    0,
    0,
  ]
}
function yt(t, o, s) {
  return [
    {
      paths: [
        [t, o, '#110d2a', 3],
        ['#fffadd', s],
      ],
    },
    0,
    0,
  ]
}
function pt(t, o = 'light') {
  return [
    {
      paths: [
        [o, t, '#130e2f', 6],
        [o, t, '#fff5c3', 1.8],
      ],
    },
    0,
    0,
  ]
}
function ut(t, o = 'light') {
  return [
    {
      paths: [[o, t, 'shade', 2.4]],
    },
    0,
    0,
  ]
}
var ji = {
  sword_shield_atk_3combo_a_all: [
    'sun',
    x(
      'M26 160Q66 37 215 26L169 52L228 54Q114 84 54 196L68 125ZM88 204L215 120L187 169L221 156L113 228Z',
      'M44 106Q102 39 186 36Q88 66 44 106M178 194L221 167L199 192L169 209Z',
    ),
    ['rush', 120, 115, 1, -19],
    ['cut', 92, 78, 0.75, -2],
    ['cut', 129, 130, 0.88, -2],
    ['cut', 147, 183, 0.94, -2],
  ],
  sword_shield_atk_3combo_b_all: [
    'sky',
    x(
      'M130 58L187 25L183 61L227 46L208 80L239 91L218 147Q179 212 112 231L44 187L19 129L48 132Z',
      'M174 51L169 92L209 66L196 89L224 83L193 114ZM32 146Q57 193 122 217L79 208L43 177Z',
    ),
    ['blade', 104, 94, 0.94, 18],
    ['shield', 155, 147, 0.81],
    ['star', 159, 137, 0.47],
  ],
  sword_shield_atk_3combo_c_all: [
    'ember',
    x(
      'M29 163L82 185L56 132L101 152L128 27L155 152L201 128L174 186L230 162L190 209L128 235L65 207Z',
      'M28 178L101 210L122 233L76 214ZM228 178L155 210L134 233L180 214ZM119 81L128 37L138 81L129 65Z',
    ),
    ['flame', 148, 100, 0.88, 27],
    ['blade', 80, 113, 0.7, -41],
    ['blade', 177, 114, 0.7, 41],
    ['cleaver', 124, 132, 0.95],
  ],
  sword_shield_atk_4combo_all: [
    'frost',
    x(
      'M40 40L102 61L128 20L156 62L216 40L195 99L237 128L195 156L216 216L155 194L128 236L99 194L40 216L62 157L19 128L62 99Z',
      'M50 50L93 73L79 78L73 93ZM206 50L184 93L176 77L162 72ZM206 206L161 184L178 178L184 162ZM50 206L72 162L78 178L94 183Z',
    ),
    ['halo', 128, 130, 0.93],
    ['blade', 128, 60, 0.55, 180],
    ['blade', 196, 128, 0.55, -90],
    ['blade', 128, 196, 0.55],
    ['blade', 60, 128, 0.55, 90],
    ['impact', 127, 129, 0.56],
  ],
  sword_shield_atk_shield_2combo_all: [
    'sky',
    x(
      'M17 53L85 31L154 51L148 89L186 74L238 118L211 196L152 233L96 198L89 172L33 143Z',
      'M120 45L154 24L142 49L175 46L147 66ZM59 166L94 182L85 195L124 221L71 204L76 189Z',
    ),
    ['rush', 115, 134, 1, -24],
    ['shield', 87, 107, 0.72, -14],
    ['shield', 168, 152, 0.73, 12],
  ],
  sword_shield_dsas_v1_combo1: [
    'sun',
    x(
      'M19 93Q148 166 232 40L214 94L234 85Q150 206 30 166L78 148ZM32 198L179 175L125 209Z',
      'M88 115Q164 116 217 65L183 108L128 122ZM99 188L191 158L170 180L208 171L123 198Z',
    ),
    ['hero', 92, 141, 0.71, 11],
    ['blade', 160, 119, 0.79, 64],
    ['cut', 123, 136, 1, -5],
  ],
  sword_shield_dsas_v1_combo2: [
    'ember',
    x(
      'M36 29L91 61L75 24L142 64L219 32L207 88L237 67L204 148L233 181L186 178L142 233L107 209L70 227L64 172L19 151L51 116Z',
      'M34 48L85 92L57 81L77 112ZM225 79L189 133L193 107ZM179 189L224 202L195 171ZM37 191L48 159L71 164Z',
    ),
    ['shield', 125, 127, 0.95],
    ['bolt', 115, 128, 1, 14],
    ['impact', 127, 139, 0.55],
  ],
  sword_shield_dsas_v1_combo3: [
    'tide',
    x(
      'M12 146L115 72L102 111L222 30L187 96L240 84L149 192L157 159L45 227L72 154Z',
      'M16 161L95 129L59 155ZM161 154L218 107L204 137L222 123L181 163ZM39 214L97 166L80 195Z',
    ),
    ['rush', 122, 143, 1.17, -25],
    ['hero', 109, 132, 0.92, 21],
    ['blade', 175, 97, 0.77, 51],
  ],
  sword_shield_dsas_v1_combo4: [
    'frost',
    x(
      'M28 78L80 58L122 23L172 61L211 50L190 103L219 128Q245 204 119 224Q19 210 23 160L56 181Z',
      'M32 79L69 89L83 116L50 104ZM205 158Q192 199 96 205Q226 211 205 158ZM23 150L43 178L71 189Z',
    ),
    ['shield', 118, 101, 0.79],
    ['blade', 140, 132, 0.97, 47],
    ['ring', 125, 156, 0.98, 4],
  ],
  sword_shield_dsas_v1_combo5: [
    'sun',
    x(
      'M25 214L41 123L72 143L89 86L124 105L152 49L172 67L209 21L228 65L177 191L94 226Z',
      'M40 125L76 162L56 157ZM94 90L123 125L101 117ZM155 50L184 82L162 75ZM186 198L221 121L217 163Z',
    ),
    ['blade', 76, 151, 0.74, 15],
    ['blade', 131, 127, 0.86, 15],
    ['blade', 182, 101, 0.74, 15],
  ],
  sword_shield_dsas_v1_combo6: [
    'ember',
    x(
      'M22 60L129 89L112 48L186 83L207 37L211 95L235 107L209 163L218 207L177 167L69 209L91 170L22 176L68 133Z',
      'M21 78L116 98L82 106ZM36 174L127 145L102 163ZM197 82L205 50L209 90ZM179 163L208 192L196 163Z',
    ),
    ['rush', 107, 123, 1.2, 13],
    ['shield', 103, 129, 0.72, 36],
    ['impact', 185, 118, 0.73],
  ],
  sword_shield_dsas_v2_combo1: [
    'sky',
    x(
      'M26 98L103 27L213 26L155 65L228 64L186 109L239 122L164 190L57 230L100 169L33 179L72 115Z',
      'M32 102L148 32L98 77ZM31 168L164 86L114 131ZM66 217L197 138L145 181Z',
    ),
    ['blade', 83, 97, 0.72, 60],
    ['blade', 126, 135, 0.81, 60],
    ['blade', 158, 167, 0.75, 60],
  ],
  sword_shield_dsas_v2_combo2: [
    'tide',
    x(
      'M24 176L92 97L94 123L144 57L146 77L210 31L199 66L239 87L172 120L187 125L136 163L153 166L64 222L69 183Z',
      'M32 162L69 110L63 142ZM113 89L148 39L135 75ZM125 193L184 152L169 177L201 162L154 193Z',
    ),
    ['chain', 116, 117, 1.1, 69],
    ['blade', 126, 132, 1.07, 59],
    ['star', 196, 84, 0.45],
  ],
  sword_shield_dsas_v2_combo3: [
    'sun',
    x(
      'M25 148Q16 49 146 25L113 56Q181 40 222 94L181 83Q238 115 229 183L194 156L164 223L108 232L52 197L72 180Z',
      'M38 107Q48 58 110 43L68 74ZM165 43Q207 48 231 102L200 72ZM26 170L65 181L100 218Z',
    ),
    ['halo', 124, 124, 0.9],
    ['shield', 137, 154, 0.73],
    ['cut', 112, 101, 0.94, -6],
    ['cut', 145, 164, 0.87, 8],
  ],
  sword_shield_dsas_v3_combo_a: [
    'rose',
    x(
      'M128 22L147 74L207 37L192 101L237 145L182 157L205 213L132 183L67 231L73 176L16 146L70 111L43 47L103 83Z',
      'M23 148L87 130L69 150ZM53 53L98 101L68 87ZM198 50L185 106L169 85ZM209 201L166 185L172 163Z',
    ),
    ['hero', 112, 133, 0.75, 7],
    ['cut', 94, 114, 0.83, 72],
    ['cut', 151, 108, 0.77, 85],
    ['cut', 130, 143, 0.91, -9],
  ],
  sword_shield_dsas_v3_combo_b: [
    'moon',
    x(
      'M120 28Q33 74 75 153Q123 204 196 160L233 156Q134 281 40 185Q-5 61 120 28Z',
      'M44 101Q31 189 112 207Q17 197 44 101ZM165 69L178 31L185 67L175 85ZM187 77L216 49L204 81ZM163 177L223 162L195 186Z',
    ),
    ['eclipse', 105, 113, 0.81],
    ['shield', 92, 123, 0.74, -30],
    ['blade', 137, 156, 0.92, 62],
    ['star', 212, 103, 0.55],
  ],
  sword_shield_dsas_v3_combo_c: [
    'sky',
    x(
      'M31 85Q101 150 183 97L219 73Q216 143 149 155L232 137Q176 259 54 204L91 185Q40 176 20 119L63 141Z',
      'M35 105L89 136L70 135ZM213 152Q186 221 95 212Q151 208 186 175L167 179ZM47 170L94 180L77 191Z',
    ),
    ['ring', 126, 82, 0.94, 11],
    ['blade', 120, 134, 0.92, -39],
    ['crescent', 118, 142, 0.97, 87],
    ['star', 74, 190, 0.35],
  ],
}
function G1(t, o, s, e, n, r, c = {}) {
  return {
    hits: r,
    ...c,
    chargeAt: e === Br ? 'shield' : 'tip',
    label: t,
    clip: 'sword_shield_skill_' + o,
    icon: '/app/motions/sword-shield/' + s + '.svg',
    draw: e,
    view: n,
  }
}
var fp = [
  G1(
    'Shield rush',
    'k',
    'rush',
    vi,
    {
      turn: -1.81,
      pitch: 0.07,
      distance: 1.23,
      lead: 0.48,
    },
    [0.638, 1.075],
    {
      targetAnchors: ['shield', 'tip'],
      reaction: {
        anchor: 'tip',
        lift: 0.19,
        push: 1.27,
      },
    },
  ),
  Aa,
  Fa,
  Ha,
  Ba,
  G1(
    'Spinning slash',
    'b',
    'spin',
    yi,
    {
      turn: -1.36,
      pitch: 0.22,
      distance: 1.22,
      lead: 0,
    },
    [0.724],
  ),
  G1(
    '防御',
    'i_all',
    'guard',
    Br,
    {
      turn: -1.53,
      pitch: 0.13,
      distance: 1.38,
      lead: 1.1,
    },
    [0.637, ...Hr],
    {
      charge: 0.95,
      blockTimes: Hr,
      spawnTargets: _i,
    },
  ),
  G1(
    'Leaping slash',
    'a',
    'leap',
    gi,
    {
      turn: -1.82,
      pitch: 0.15,
      distance: 1.16,
      lead: 0.37,
    },
    [0.721],
  ),
  G1(
    'Sword plunge',
    'e_all',
    'plunge',
    wi,
    {
      turn: -1.57,
      pitch: 0.28,
      distance: 1.12,
      lead: 0.24,
    },
    [0.67, 1.76],
    {
      charge: 1.48,
    },
  ),
  zi,
  ...si,
  ...ui,
  ...Ja,
].map((t, o) =>
  Object.freeze({
    ...t,
    order: o,
  }),
)
var Dp = {}
defineGetters(Dp, {
  details: () => bl,
  icons: () => wl,
  skills: () => Fp,
  voice: () => Ap,
})
function Ro(t, o, s, e = o.hits.length - 1) {
  return Oe(t, t.at(o.hits[e]), s, e, o)
}
function gt(t, o, s, e, n, r, c, a, l, i = 0.39) {
  if (l < 0.002) return
  let d = t.v().subVectors(s, o).normalize(),
    p = t.v().lerpVectors(o, s, i),
    h = D(t, d, r, e),
    u = t.v().crossVectors(d, h),
    f = t.v(),
    m = t.v()
  f.copy(p).add(h)
  for (let _ = 1; _ <= n; _++) {
    let g = (_ * TAU) / n
    m.copy(p).addScaledVector(h, Math.cos(g)).addScaledVector(u, Math.sin(g))
    let b = l * (0.19 + 0.47 * (0.5 + 0.5 * Math.sin(r + g)))
    ;(t.veil.quad(o, f, m, o, c, b, T.silk, 0, 1),
      t.veil.quad(f, s, s, m, c, b, T.silk, 0, 1),
      t.line(f, m, 0.011, c, l),
      t.light.line(f, s, 0.013, _ % 2 ? c : a, l * 1.77),
      t.line(o, f, 0.007, a, b * 1.45))
    let w = f
    ;((f = m), (m = w))
  }
  t.light.line(o, s, e * 0.85, c, l * 0.46)
}
function jt(t, o, s, e) {
  return t.v().copy(o).multiplyScalar(Math.cos(e)).addScaledVector(s, Math.sin(e))
}
function Lt(t, o, s, e, n, r, c, a = 0.8) {
  if (c < 0.005) return
  let l,
    i,
    d = t.reduced ? 6 : 16
  for (let p = 0; p <= d; p++) {
    let h = p / d,
      u = Math.sin(Math.PI * h) * n,
      f = t
        .v()
        .lerpVectors(o, s, h)
        .addScaledVector(e, a * u),
      m = t.offset(f, e, -u * (1.45 - 0.6 * h))
    ;(p &&
      (t.veil.quad(i, m, f, l, r, c, T.silk, (p - 1) / d, h),
      t.line(l, f, 0.009 + 0.037 * Math.abs(u), r, c * Math.sin((Math.PI * (p - 0.5)) / d))),
      (l = f),
      (i = m))
  }
}
function be(t, o, s, e, n, r, c) {
  let a = t
      .v()
      .crossVectors(s, Math.abs(s.y) > 0.98 ? zt : v)
      .normalize(),
    l = t.v().crossVectors(s, a),
    i = t.offset(o, s, -e)
  ;(t.light.line(i, o, 0.047 * e, n, c * 1.36), t.line(i, o, 0.012 * e, r, c * 2.8))
  let d = t.offset(o, s, -0.23 * e),
    p = t.offset(i, s, 0.27 * e)
  for (let h of [a, l])
    for (let u of [-1, 1]) {
      let f = t.offset(d, h, u * e * 0.078)
      ;(t.line(o, f, e * 0.017, r, c * 2.2),
        t.line(f, t.offset(o, s, -0.15 * e), e * 0.014, n, c * 2),
        t.line(p, t.offset(i, h, u * e * 0.054), e * 0.023, n, c * 1.9))
    }
}
function Pi(t, o, s, e, n, r) {
  let c = M(s, -0.34, -0.06, 0, 0.13)
  if (!c) return
  let a = s < 0 ? t.current : o,
    l = t.offset(a.tip, a.normal, 0.18 * e),
    i = t.v().subVectors(l, a.base),
    d = i.length()
  if (
    (be(t, l, i.normalize(), d, n, r, c),
    t.glint(l, 0.22 * e, r, c),
    t.illuminate(a.tip, n, c * e),
    s < 0 || t.reduced)
  )
    return
  let p = t.v().crossVectors(o.normal, o.up).normalize(),
    h = (0.12 + 0.42 * easeOutCubic(s / 0.15)) * e
  t.veil.plane(l, p, o.up, h, h, n, c * 0.73, T.surge, s)
}
function Rt(t, o, s, e, n, r, c, a, l = 0, i = 0, d = 0, p = 0) {
  let h = 0.21 + 0.07 * r
  if (e <= -n || e >= Math.max(h, p)) return
  let u = t.v().subVectors(s, o),
    f = 1 + 0.58 * k(u.lengthSq(), 16, 81)
  u.normalize()
  let m = t
      .v()
      .crossVectors(u, Math.abs(u.y) > 0.98 ? zt : v)
      .normalize(),
    _ = t.v().crossVectors(m, u),
    g = clampRef(1 + e / n),
    b = clampRef(1 + (e - h) / n),
    w = M(e, -n, -0.72 * n, 0, h),
    y = t.reduced ? 8 : 24 + Math.ceil(28 * Math.abs(d)),
    V,
    S,
    L = t.v().subVectors(t.light.eye, o).cross(u).normalize()
  for (let Z = 0; w && Z <= y; Z++) {
    let Q = Z / y,
      j = b + (g - b) * Q,
      P = 4 * j * (1 - j),
      A = j * TAU * d,
      F = (l * Math.cos(A) - i * Math.sin(A)) * P,
      H = (i * Math.cos(A) + l * Math.sin(A)) * P,
      G = t.v().lerpVectors(o, s, j).addScaledVector(m, F).addScaledVector(_, H),
      J = (0.035 + 0.15 * Q) * f * r * Math.sin(Math.PI * Q),
      rt = t.offset(G, L, J)
    ;(Z &&
      w &&
      (t.veil.quad(S, rt, G, V, c, w * 1.24, T.silk, (Z - 1) / y, Q),
      t.line(V, G, (0.008 + 0.014 * Q) * f * r, a, w * Q * 1.88)),
      (V = G),
      (S = rt))
  }
  if ((w && t.glint(V, 0.16 * r, a, w * (e < 0 ? 1.15 : 0.45)), e < 0 || e < p)) {
    let Z = TAU * d,
      Q = Math.cos(Z * g),
      j = Math.sin(Z * g),
      P = l * Q - i * j,
      A = i * Q + l * j,
      F = 4 - 8 * g,
      H = 4 * g * (1 - g) * Z,
      G = t
        .v()
        .subVectors(s, o)
        .addScaledVector(m, F * P - H * A)
        .addScaledVector(_, F * A + H * P)
        .normalize(),
      J = p ? M(e, -n, -0.74 * n, 0.04, p) : w * k(e, 0, -0.024)
    be(t, V ?? s, G, 0.82 * r, c, a, J)
  }
}
function to(t, o, s, e, n, r, c, a) {
  if (s < 0 || s >= 0.83) return
  ;(t.flash(o, s, e, r),
    t.burst(o, s, n, Math.ceil(38 * e), 6 * e, {
      axis: c,
      spread: 1.16,
      seed: a,
      size: e,
      gravity: 3.8,
      life: 0.8,
    }),
    t.burst(o, s, r, 15, 5 * e, {
      spread: 0.82,
      seed: a + 59,
      life: 0.57,
    }))
  let l = t.floor(o)
  ;(t.wave(l, s, e * 1.52, 0.64, n, (0.25 + 0.82 * k(o.y, 1.1, 0)) * e),
    t.reduced || t.mist(l, s * 1.5, e * 0.72, n, 6))
}
function cs(t, o, s, e, n, r, c) {
  if (!(t.reduced || s <= 0 || s > 1.12))
    for (let a = 0; a < r; a++) {
      let l = c + a * 7,
        i = s / (0.68 + 0.43 * I(l + 1)),
        d = M(i, 0, 0.15, 0.41, 1)
      if (!d) continue
      let p = a * 2.4 + i,
        h = e * (0.35 + I(l + 2)) * easeOutCubic(i),
        u = t.v(h * Math.sin(p), e * (easeOutCubic(i) * (0.28 + I(l)) - i * i), h * Math.cos(p)).add(o),
        f = t.v(Math.cos(p), Math.sin(8 * i + l), -Math.sin(p)),
        m = t.offset(u, f, 0.19 * e).addScaledVector(v, Math.cos(i * 9 + l) * e * 0.16)
      Lt(t, u, m, v, e * 0.064, n, d * 1.5)
    }
}
function we(t, o, s = o.hits.length - 1) {
  return Oe(t, t.at(o.hits[s]), 'bow', s, o)
}
function An(t, o, s, e, n) {
  return (
    t.addScaledVector(o, e * (n ? 0.92 : 1.04)),
    n || t.addScaledVector(s, -0.16 * Math.abs(e)),
    (t.y = 0.038),
    t
  )
}
var U1 = [0, 1, -1],
  e1 = 0.159
function Wr(t, o) {
  let s = o.style === 'volley',
    { contacts: e, hits: n } = o,
    r = n.length - 1,
    c = o.impactPoint(t, r),
    a = t.sample(n[r]),
    l = a.forward.clone().crossVectors(v, a.forward).normalize(),
    i = U1.map((d, p) => {
      let h = An(c.clone(), l, a.forward, d, s),
        u = h.clone().sub(a.root).setY(0).normalize(),
        f = createActor(117 + p, 'hero', h.x, h.z, Math.atan2(-u.x, -u.z)),
        m = e[r] + Math.abs(d) * (s ? 0.056 : 0.065),
        _ = e[p] + (p ? e1 : 0)
      return {
        lane: d,
        place: h,
        dir: u,
        enemy: f,
        at: m,
        seed: _,
      }
    })
  return (d, p) => {
    let h = d.clock,
      u = p ? 0.37 : 1,
      f = d.clip.seconds
    for (let m = 0; m < i.length; m++) {
      let { lane: _, place: g, dir: b, enemy: w, at: y, seed: V } = i[m],
        S = h - y,
        L = h - V,
        Z = S < 0 && !s ? L : S
      if (!_ && S < 0) {
        Z = h - e[0]
        for (let F = 1; F < r && h >= e[F]; F++) Z = h - e[F]
      }
      w.impactTime = h - Z
      let Q = clampRef(S / 0.44),
        j = s ? 0 : 0.129 * M(L, 0, 0.09, 0.12, 0.36),
        P = s ? 0.59 * easeOutCubic(Q) : 0.105 * Math.sin(Math.PI * Q),
        A = u * (P + j)
      ;((w.x = g.x + b.x * A + (s ? _ * 0.143 * easeOutCubic(Q) * u : 0)),
        (w.y = u * (s ? 0.47 : 0.083) * 4 * Q * (1 - Q)),
        (w.z = g.z + b.z * A),
        (w.opacity = 0.39 * M(h, 0, 0.32, f - 0.27, f)),
        (w.flash = 0.43 * M(Z, 0, 0.028, 0.047, 0.151)),
        Z < 0
          ? setClip(w, 'idle_combat', h, !0)
          : setClip(w, 'hit_combat_f', s || S >= 0 ? Z : 0.2 * k(Z, 0, 0.21)),
        (d.actors[m + 1] = w))
    }
  }
}
function O1({ spacing: t = 0, delay: o = 0, skew: s = 0, depth: e = 0, lift: n, push: r }) {
  return (c, a) => {
    let l = c.sample(a.hits[0]),
      i = a.impactPoint(c, 0),
      d = l.forward.clone().crossVectors(v, l.forward).normalize(),
      p = i.clone().sub(l.tip).normalize(),
      h = (e ? [0, 1] : U1).map((u, f) => {
        let m = i
            .clone()
            .addScaledVector(d, u * t)
            .addScaledVector(p, u * e),
          _ = m.clone().sub(l.root).setY(0).normalize(),
          g = createActor(117 + f, 'hero', m.x, m.z, Math.atan2(-_.x, -_.z)),
          b = a.contacts[0] + Math.abs(u) * o + s * u
        return {
          place: m,
          dir: _,
          enemy: g,
          hit: b,
        }
      })
    return (u, f) => {
      let m = u.clock,
        _ = (f ? 0.31 : 1) * (0.52 + 0.48 * (u.charge ?? 1))
      for (let g = 0; g < h.length; g++) {
        let { place: b, dir: w, enemy: y, hit: V } = h[g],
          S = m - V,
          L = clampRef(S / (0.24 + n * 0.59)),
          Z = easeOutCubic(L) * r * _
        ;((y.x = b.x + Z * w.x),
          (y.z = b.z + Z * w.z),
          (y.y = 4 * L * (1 - L) * n * _),
          (y.impactTime = V),
          (y.opacity = 0.34 * M(S, -0.98, -0.48, 0.53, 0.83)),
          (y.flash = 0.43 * M(S, 0, 0.022, 0.061, 0.165)),
          S < 0 ? setClip(y, 'idle_combat', m, !0) : setClip(y, 'hit_combat_f', S),
          (u.actors[g + 1] = y))
      }
    }
  }
}
function Ti(t, { frame: o, point: s, side: e, tint: n, accent: r, time: c, age: a }) {
  let l = M(c, -0.47, -0.16, -0.01, 0.17)
  for (let i of [-1, 1]) {
    if (l) {
      let f = t.offset(t.current.tip, e, i * l * 0.98).addScaledVector(v, 0.28)
      O(t, t.current.base, f, t.offset(t.v(), o.forward, 0.68 * l), 0.086, r, l)
    }
    let d = M(a, 0.035, 0.12, 0.23, 0.79)
    if (!d) continue
    let p = t.offset(s, e, i * 1.48).addScaledVector(v, -0.68),
      h = t.v().lerpVectors(s, p, 0.5)
    h.y += 0.28 * Math.sin(a * 8)
    let u = t.v().lerpVectors(s, p, easeOutCubic((a - 0.035) / 0.31))
    ;(O(t, s, u, t.v(0, 0.28 * d, 0), 0.13, n, d),
      Lt(t, h, t.offset(h, o.forward, easeOutCubic(a / 0.46) * 1.28), v, 0.18, r, d))
  }
}
function Ii(t, { frame: o, point: s, side: e, tint: n, accent: r, time: c, age: a }) {
  let l = M(c, -0.37, -0.11, 0.13, 0.32)
  if (l)
    for (let i = 0; i < 6; i++) {
      let d = jt(t, e, o.forward, (i * TAU) / 6 + c * 3),
        p = t.offset(t.floor(t.current.root), d, 0.7)
      O(t, p, t.current.tip, t.offset(t.v(), d, 0.39), 0.074, n, l)
    }
  for (let i = -1; i <= 1; i++) {
    let d = a - 0.076 * Math.abs(i) - 0.026 * i,
      p = t.offset(s, e, i * 0.87),
      h = M(d, 0.062, 0.23, 0.46, 0.97)
    if (h)
      for (let u of [-1, 1]) {
        let f = t.offset(p, o.forward, u * easeOutCubic(d / 0.49) * 1.27),
          m = t.offset(f, v, 0.82 * h).addScaledVector(e, 0.41 * i)
        ;(gt(t, f, m, 0.108 * h, 5, i + u, n, r, h), O(t, p, f, t.offset(t.v(), e, 0.27), 0.076, n, h))
      }
  }
}
function Ci(t, { frame: o, point: s, side: e, tint: n, accent: r, time: c, age: a, size: l }) {
  let i = t.v().subVectors(s, o.tip).normalize(),
    d = M(c, -0.49, -0.13, 0, 0.11),
    p = t.offset(s, i, 1.29),
    h = a - 0.09
  ;(t.flash(p, h, l * 0.72, n),
    t.burst(p, h, r, 27, 4.7, {
      axis: i,
      life: 0.44,
    }))
  for (let u = 0; u < 8; u++) {
    let f = jt(t, e, v, (u * TAU) / 8 + 0.73)
    if (d) {
      let w = t.offset(t.current.base, f, 0.42 * l)
      O(t, w, t.current.tip, t.offset(t.v(), f, 0.18), 0.043, n, d)
    }
    let m = M(h, 0, 0.096, 0.26, 0.88)
    if (!m) continue
    let _ = easeOutCubic(h / 0.52),
      g = t.offset(p, f, 0.79 * _).addScaledVector(i, 0.43 * _)
    g.y -= 0.91 * h * h
    let b = t.offset(g, f, 0.23 * m).addScaledVector(i, (0.34 + 0.29 * (u % 2)) * m)
    gt(t, g, b, 0.092 * m, 4, u + h * 6, n, r, m)
  }
}
function Ai(t, { point: o, side: s, accent: e, tint: n, age: r, time: c, size: a }) {
  let l = M(c, -0.5, -0.11, 0.14, 0.39),
    i = M(r, 0, 0.09, 0.18, 0.51),
    d = 0.77 + 0.89 * easeOutCubic(r / 0.39),
    p = t.offset(o, s, -d),
    h = t.offset(o, s, d)
  for (let u of [-1, 1]) {
    let f = t.v(0, u * (0.39 * l + 0.91 * i), 0)
    ;(O(t, p, h, f, 0.069 * a, u > 0 ? e : n, l + 0.78 * i),
      l && St(t, t.offset(t.current.tip, s, u * 0.3 * l), v, 0.56 * l, 0.074, n, l))
  }
}
function Ri(t, { frame: o, point: s, side: e, tint: n, accent: r, age: c, time: a, size: l }) {
  for (let i = -3; i <= 3; i++) {
    let d = Math.abs(i),
      p = M(a, -0.48 + d * 0.04, -0.11, -0.03, 0.14)
    if (p) {
      let g = t.offset(t.current.tip, e, i * 0.24)
      O(t, t.current.base, g, t.v(0, -0.18 * d, 0), 0.04, n, p)
    }
    let h = c - 0.031 * d,
      u = M(h, 0, 0.096, 0.33, 0.71)
    if (!u) continue
    let f = t.offset(s, e, 0.53 * i).addScaledVector(v, 0.145 * d),
      m = t.floor(f, 0.043).addScaledVector(o.forward, 0.91 * k(h, 0.01, 0.36)),
      _ = t.v().lerpVectors(f, m, easeOutCubic(h / 0.33))
    ;(Lt(t, f, _, e, 0.14 * l, n, u * 0.85),
      St(t, _, v, 0.42 * u, 0.064, r, u),
      t.burst(m, h - 0.27, n, 9, 2.56, {
        axis: v,
        spread: 0.68,
        life: 0.36,
        seed: i * 7,
      }))
  }
}
function Fi(t, { frame: o, point: s, side: e, tint: n, accent: r, age: c, time: a, size: l }) {
  let i = M(a, -0.51, -0.18, -0.03, 0.17)
  for (let d = 0; d < 10; d++) {
    if (i) {
      let w = jt(t, e, v, (d * TAU) / 10 + a * 3),
        y = t.offset(t.current.tip, w, l * (0.36 + 0.42 * (1 - i)))
      Lt(t, y, t.current.tip, v, 0.104, n, i)
    }
    let p = c - 0.027 * (d % 4),
      h = 0.58 + (d % 5) * 0.074,
      u = M(p, 0.03, 0.19, h, h + 0.24)
    if (!u) continue
    let f = jt(t, e, o.forward, d * 2.4),
      m = t.floor(t.offset(s, f, (1.1 + (d % 3) * 0.42) * l)),
      _ = 1.13 + 0.36 * (d % 4),
      g = (w, y) => w.lerpVectors(s, m, y).addScaledVector(v, _ * 4 * y * (1 - y)),
      b = g(t.v(), Math.min(1, p / h))
    ;(ct(t, n, u, 0.103, (w, y) => g(w, Math.max(0, Math.min(1, (p - 0.21 * (1 - y)) / h)))),
      St(t, b, f, 0.22, 0.093, r, u),
      t.burst(m, p - h, n, 11, 3.55, {
        axis: v,
        life: 0.31,
        spread: 0.91,
        seed: 33 * d,
      }))
  }
}
function Di(t, { frame: o, point: s, side: e, tint: n, accent: r, time: c, age: a, index: l, last: i }) {
  for (let d of [-1, 1]) {
    let p = t.offset(t.floor(o.root), e, d * 0.36),
      h = t.offset(p, o.forward, i ? -1.54 : -0.84),
      u = M(c, -0.18, 0.051, 0.19, 0.53)
    O(t, p, h, t.v(0, 0.27, 0), 0.093, n, u)
    let f = t.offset(s, e, d * (i ? 1.45 : 0.74)),
      m = a - 0.071,
      _ = M(m, 0, 0.07, 0.16, 0.45)
    if (!_) continue
    let g = t.v().lerpVectors(s, f, easeOutCubic(m / 0.26))
    ;((g.y += (l % 2 ? 0.54 : -0.54) * Math.sin(m * 8)),
      be(t, g, t.v().subVectors(g, s).normalize(), 0.44, n, r, _))
  }
}
function Hi(t, { frame: o, point: s, side: e, tint: n, accent: r, time: c, age: a, index: l, last: i }) {
  let d = M(c, -0.36, -0.16, 0.02, 0.15)
  for (let p of [-1, 1]) {
    let h = p > 0 ? n : r
    if (d) {
      let b = t.offset(t.current.tip, e, p * d * 0.57).addScaledVector(v, p * 0.53)
      Lt(t, b, t.current.base, o.forward, 0.19, h, d)
    }
    let u = a - (p === 1 ? 0.09 : 0),
      f = M(u, 0, 0.067, 0.17, 0.51)
    if (!f) continue
    let m = jt(t, e, v, p * 0.77 + 0.37 * l).multiplyScalar(i ? 1.87 : 1.04),
      _ = t.offset(s, m, -1 + k(u, 0.16, 0.51) * 2),
      g = t.offset(s, m, -1 + easeOutCubic(u / 0.21) * 2)
    ;(O(t, _, g, t.offset(t.v(), o.forward, 0.25 * p), 0.156, h, f),
      St(t, g, m.normalize(), 0.4, 0.078, h, f))
  }
}
function Bi(t, { frame: o, point: s, side: e, tint: n, accent: r, time: c, age: a, index: l, last: i }) {
  let d = l % 2 ? 1 : -1
  for (let p = 0; p < (i ? 13 : 6); p++) {
    let h = p * 2.4 + d * c * 5,
      u = jt(t, e, o.forward, h),
      f = M(c, -0.39, -0.13, 0.04, 0.13)
    if (f) {
      let w = t.offset(t.floor(t.current.root), u, 0.72)
      O(t, w, t.current.tip, t.offset(t.v(), u, 0.52), 0.056, r, f)
    }
    let m = a - 0.035 * p,
      _ = M(m, 0, 0.127, 0.29, 0.79)
    if (!_) continue
    let g = t.offset(t.floor(s), u, 0.43 + easeOutCubic(m / 0.61))
    g.y += (i ? 3.14 : 1.96) * easeOutCubic(m / 0.71)
    let b = t.offset(g, u, 0.51).addScaledVector(v, 0.32 * Math.sin(h))
    Lt(t, g, b, v, 0.12, p % 3 ? n : r, _, -0.53)
  }
}
function Gi(t, o, s) {
  if (t.reduced) return
  let e = t.t - s.contacts[0],
    n = t.t - s.contacts[1],
    r = M(e, 0, 0.24, 2.53, 3.32)
  if (!r) return
  let c = we(t, s, 0),
    a = t.floor(c),
    l = k(n, -0.68, -0.056),
    i = easeOutCubic(n / 0.55)
  for (let d = 0; d < 5; d++) {
    let p = t.v(Math.cos((d * TAU) / 5 + e), 0, Math.sin((d * TAU) / 5 + e)),
      h = t.offset(a, p, 0.94 - 0.71 * l + 1.62 * i),
      u = t.offset(h, v, (0.65 + 0.43 * l) * r)
    u.addScaledVector(p, -0.32 + 0.85 * i)
    let f = n > 0 ? s.accent : s.tint
    ;(gt(t, h, u, 0.121 * r, 5, e + d, f, s.accent, r),
      O(t, u, c, t.offset(t.v(), v, 0.46 * l), 0.067, f, r * (1 - i)),
      n >= 0 &&
        t.burst(h, n, s.tint, 12, 4, {
          axis: p,
          lift: 0.87,
          life: 0.56,
          seed: d,
        }))
  }
}
function Ui(t, { frame: o, point: s, side: e, tint: n, accent: r, age: c, time: a, last: l, index: i }) {
  let d = t.v().subVectors(s, o.tip).normalize(),
    p = M(a, l ? -0.45 : -0.136, -0.045, 0, 0.089),
    h = l ? 5 : 1
  for (let u = 0; u < h; u++) {
    let f = jt(t, e, v, ((i + u) * TAU) / 5)
    if (p) {
      let w = t.offset(t.current.tip, f, p * 0.51)
      be(t, w, d, 0.49, n, r, p)
    }
    let m = c - 0.061 * u,
      _ = M(m, 0, 0.09, 0.17, 0.51)
    if (!_) continue
    let g = t.offset(t.v(), f, 0.73),
      b = t.offset(s, d, easeOutCubic(m / 0.28) * (l ? 2.19 : 0.91))
    ;(O(t, s, b, g, 0.062, n, _), t.glint(b, 0.15, r, _))
  }
}
function Oi(t, { frame: o, point: s, side: e, tint: n, accent: r, age: c, time: a, last: l, index: i }) {
  let d = M(a, -0.32, -0.071, 0.09, 0.38)
  for (let p of [-1, 1]) {
    if (d) {
      let g = t.offset(t.current.root, e, p * 0.19),
        b = t.offset(g, o.forward, -1.4 * d).addScaledVector(v, 0.21 + 0.12 * i)
      Lt(t, g, b, e, p * 0.23, n, d)
    }
    let h = c - 0.135,
      u = M(h, 0, 0.083, 0.26, 0.59)
    if (!u) continue
    let f = t.floor(s),
      m = t.offset(f, e, p * easeOutCubic(h / 0.46) * (l ? 2.44 : 1.1)),
      _ = t.offset(m, v, u * 0.61)
    ;(O(t, f, _, t.v(0, 0.48, 0), 0.18, r, u), Lt(t, m, _, e, p * 0.17, n, u))
  }
}
var Wi = {
  name: '/app/motions/audio/falcon-dive.mp3',
  rate: 1,
  pan: 0,
  sync: !0,
}
function Ei({ contacts: t }) {
  return [
    {
      ...Wi,
      at: 0.2,
      offset: 0,
      gate: 0.8,
      level: 0.82,
      combat: {
        level: 0.39,
      },
    },
    {
      ...Wi,
      at: t.at(-1) - 0.45,
      offset: 0.85,
      gate: 0.78,
      level: 0.72,
      combat: {
        level: 0.48,
        gate: 0.45,
      },
    },
  ]
}
var Yi = [1, 0.55, 0.083],
  Ki = [0.028, 0.63, 1],
  gp = [0.58, 0.97, 1]
function bp(t, o, s, e, n) {
  let r = 1 - s,
    c = t.reduced ? 0.37 : 1,
    a = t.v(0, 2.6, 0.24),
    l = t.v(-4.38 * c, 4.72, o.z * 0.26 - 1.51 * c),
    i = t.v(-5.33 * c, 5.76, o.z * 0.78 + 4.4 * c),
    d = t.v(o.x, 0, o.z)
  ;(n
    .copy(a)
    .multiplyScalar(r ** 3)
    .addScaledVector(l, 3 * r * r * s)
    .addScaledVector(i, 3 * r * s * s)
    .addScaledVector(d, s ** 3),
    (n.y += o.y),
    e
      .copy(a)
      .multiplyScalar(-r * r)
      .addScaledVector(l, r * (1 - 3 * s))
      .addScaledVector(i, s * (2 - 3 * s))
      .addScaledVector(d, s * s)
      .normalize())
}
function Er(t, o, s, e) {
  let n = e - s,
    r = k(n, -0.56, -0.083),
    c = 0.68 * (1 - k(e, 0.065, 0.41)) + 0.82 * M(n, -0.47, -0.134, -0.075, 0.073),
    a = (0.46 + 1.18 * k(e, 0.078, 0.548)) * (1 - 0.235 * r),
    l = k(e, 0.18, 0.83),
    i = clampRef(1 + n / 0.68),
    d = i * i * (1.47 - 0.47 * i),
    p = t.target ? k(o.x ** 2 + o.z ** 2, 8.5 ** 2, 5 ** 2) : 0,
    h = 0.19 - 1.1 * M(e, 0.12, 0.61, 0.79, s),
    u = ((-0.78 + 1.57 * l - 1.36 * r) * (1 - p) + h * p) * (t.reduced ? 0.27 : 1),
    f = -0.71 + 1.21 * l - 0.23 * r,
    m = 0.33 - 0.29 * l - 0.67 * r,
    _ = t.v(Math.sin(f) * Math.cos(m), Math.sin(m), Math.cos(f) * Math.cos(m)),
    g = p ? t.v() : null
  if (p) {
    let G = t.v()
    ;(bp(t, o, clampRef(e / s), G, g), _.lerp(G, p).normalize())
  }
  let b = t.v().crossVectors(v, _).normalize(),
    w = jt(t, b, t.v().crossVectors(_, b), u),
    y = t.v().crossVectors(_, w),
    V = 2.16 + 1.16 * k(e, 0.071, 0.654),
    S = -0.24 + 3.96 * e + 1.13 * M(e, 0.09, 0.46, 0.65, 1.27),
    L = t.v(-0.33 * Math.sin(e * 3.82), V, S),
    Z = t.offset(o, _, -0.724 * a).addScaledVector(y, -0.168 * a)
  ;(L.lerp(Z, d), (L.y += 2.02 * d * (1 - d)), p && L.lerp(g.add(Z.sub(o)), p))
  let Q = (1 - r) * (t.reduced ? 0.24 : 1),
    j = 9.21 * e - 1.86,
    P = Math.sin(j) * Q,
    A = Math.sin(j - 0.54) * Q,
    F = 1 - 0.64 * c
  return {
    fx: t,
    at: (G, J, rt) =>
      t
        .offset(L, w, G * a)
        .addScaledVector(y, J * a)
        .addScaledVector(_, rt * a),
    forward: _,
    vertical: y,
    right: w,
    fold: c,
    stroke: P,
    lag: A,
    reach: F,
    center: L,
  }
}
function Yr({ at: t, reach: o, lag: s, fold: e }, n, r) {
  let c = (1.99 - 0.79 * r + 0.23 * Math.sin(r * Math.PI)) * o,
    a = 0.21 + 0.61 * s * (1 - 0.56 * r) - 0.29 * r + 0.18 * e,
    l = 0.12 - 1.28 * r - e * (1.29 - 0.69 * r)
  return t(n * c, a, l)
}
function Ji(t, o, s) {
  let e = t.t - s,
    n = M(t.t, 0.18, 0.39, s - 0.03, s + 0.3)
  if (t.reduced || !n) return
  let r = 32,
    c = Math.max(0.13, t.t - 0.35),
    a = Math.min(t.t, s),
    l = [],
    i = []
  for (let d = 0; d <= r; d++) {
    let p = d / r,
      h = c + (a - c) * p,
      u = Er(t, o, s, h),
      f = Math.sin(Math.PI * p) ** 0.82,
      m = n * k(h, 0.14, 0.355) * (1 - k(h, s - 0.06, s))
    for (let _ = 0; _ < 4; _++) {
      let g = _ < 2 ? -1 : 1,
        b = Yr(u, g, _ % 2 ? 0.39 : 0),
        w = t.offset(b, u.right, -g * f * (_ % 2 ? 0.084 : 0.157)).addScaledVector(u.vertical, f * 0.047)
      ;(d &&
        (t.veil.quad(i[_], w, b, l[_], _ % 2 ? Ki : Yi, m * 0.68, T.silk, (d - 1) / r, p),
        t.line(l[_], b, 0.018 * f, _ % 2 ? gp : Yi, f * m)),
        (l[_] = b),
        (i[_] = w))
    }
  }
  t.burst(o, e, Ki, 36, 6.3, {
    life: 0.42,
    seed: 87,
    lift: 0.42,
  })
}
var So = [0.009, 0.083, 0.39],
  Vs = [0.013, 0.325, 0.86],
  Ss = [0.134, 0.75, 0.94],
  Ws = [1, 0.41, 0.046],
  Ht = [1, 0.79, 0.21],
  ve = [1, 0.98, 0.73],
  Kr = [
    [-0.57, 0.013, 0.053, 0.049],
    [-0.32, 0.014, 0.156, 0.111],
    [-0.07, 0.007, 0.221, 0.183],
    [0.126, 0.012, 0.218, 0.237],
    [0.296, 0.043, 0.176, 0.196],
    [0.364, 0.114, 0.148, 0.169],
    [0.483, 0.154, 0.161, 0.154],
    [0.583, 0.141, 0.111, 0.126],
    [0.611, 0.118, 0.068, 0.081],
  ],
  Jr = new Map()
function wp(t) {
  return (
    Jr.has(t) ||
      Jr.set(
        t,
        Array.from(
          {
            length: t + 1,
          },
          (o, s) => {
            let e = s / t,
              n = Math.sin(Math.PI * e)
            return {
              u: e,
              curve: n,
              spread: n ** 0.68 * (0.79 + 0.18 * e),
            }
          },
        ),
      ),
    Jr.get(t)
  )
}
function ks(t, o, s, e, n, r, c, a, l, i = 8) {
  if (l < 0.005) return
  let d = wp(i),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.t < 0.82 ? 1.57 * k(t.t, 0.14, 0.62) - 0.28 : 1.57 * k(t.t, 0.95, 1.36) - 0.28
  for (let g = 0; g <= i; g++) {
    let { u: b, curve: w, spread: y } = d[g]
    if (
      (u.lerpVectors(o, s, b).addScaledVector(n, w),
      f.copy(u).addScaledVector(e, r * y),
      m.copy(u).addScaledVector(e, -0.8 * r * y),
      g)
    ) {
      let V = (g - 1) / i
      ;(t.veil.quad(p, f, m, h, c, l, T.feather, V, b, _),
        a && t.line(p, f, 0.012 * (0.35 + w), a, l * (0.28 + 0.92 * b)))
    }
    ;(p.copy(f), h.copy(m))
  }
}
function vp({ fx: t, at: o, power: s }) {
  for (let e = 0; e < 12; e++) {
    let n = (e * TAU) / 12,
      r = ((e + 1) * TAU) / 12,
      c = e > 6 && e < 11 ? Ss : So,
      a,
      l
    for (let i = 0; i < Kr.length; i++) {
      let [d, p, h, u] = Kr[i],
        f = o(h * Math.cos(n), p + u * Math.sin(n), d),
        m = o(h * Math.cos(r), p + u * Math.sin(r), d)
      if (i) {
        let _ = i / (Kr.length - 1)
        ;(t.veil.quad(a, f, m, l, c, s * 0.92, T.gilt, _ - 0.125, _, (e * TAU) / 12),
          (e === 1 || e === 5) && t.line(a, f, 0.012, Ht, s * 0.68))
      }
      ;((a = f), (l = m))
    }
  }
  ;(t.light.line(o(0, 0.01, -0.48), o(0, 0, 0.35), 0.183, Vs, s * 0.36),
    t.light.flare(o(0, 0.147, 0.46), 0.122, 0.122, So, s * 0.32))
}
function yp({ fx: t, at: o, vertical: s, power: e }) {
  let n = o(0, 0.168, 0.724),
    r = o(0, 0.002, 0.69)
  for (let c of [-1, 1]) {
    let a = o(c * 0.137, 0.204, 0.576),
      l = o(c * 0.131, 0.146, 0.557),
      i = o(c * 0.149, 0.241, 0.379),
      d = o(c * 0.145, 0.109, 0.39),
      p = o(c * 0.079, 0.145, 0.594),
      h = o(c * 0.052, 0.074, 0.651),
      u = o(c * 0.041, 0.124, 0.745)
    ;(t.veil.quad(p, n, u, h, Ws, e * 0.91, T.gilt),
      t.veil.quad(h, u, r, r, Ht, e, T.gilt),
      t.line(p, n, 0.018, Ht, e * 0.91),
      t.line(n, u, 0.017, Ws, e),
      t.line(u, r, 0.013, Ht, e * 0.94),
      t.line(h, r, 0.011, Ws, e * 0.68))
    let f = o(c * 0.16, 0.033, 0.422)
    ;(t.veil.quad(i, a, p, f, So, e * 0.64, T.gilt),
      t.light.line(i, a, 0.034, Ht, e * 0.84),
      t.light.line(a, p, 0.016, Ht, e * 1.41),
      t.light.line(l, d, 0.03, So, e),
      t.glint(l, 0.071, Ws, e * 1.45),
      t.light.flare(l, 0.043, 0.018, ve, e * 1.28))
    for (let m = 0; m < 3; m++) {
      let _ = o(c * (0.216 + m * 0.024), 0.15 - m * 0.119, 0.173 - m * 0.063)
      Lt(t, m ? d : i, _, s, 0.069, m ? Ss : Ht, e, 0.61)
    }
  }
}
function Mp(t, o) {
  let { fx: s, at: e, power: n, forward: r, vertical: c, right: a, fold: l, stroke: i, lag: d, reach: p } = t,
    h = e(o * 0.13, 0.059, 0.16),
    u = e(o * 0.52 * p, 0.18 + 0.19 * i, -0.192 - l * 0.23),
    f = e(o * 1.02 * p, 0.19 + 0.37 * i, 0.14 - l * 0.68),
    m = s.v().lerpVectors(u, f, 0.65)
  ;(Lt(s, h, u, c, 0.17, Ht, n * 0.67), Lt(s, u, f, c, 0.14, ve, n * 0.62))
  let _ = e(o * 0.55 * p, 0.046 + 0.22 * d, -0.68 - l * 0.32),
    g = e(o * 1.08 * p, 0.135 + 0.39 * d, -0.53 - l * 0.48)
  ;(s.veil.quad(h, u, _, e(o * 0.085, 0, -0.34), So, n * 0.91, T.gilt),
    s.veil.quad(u, f, g, _, So, n * 0.83, T.gilt))
  let b = s
      .offset(r, a, o * 0.47)
      .addScaledVector(c, 0.31)
      .normalize(),
    w = s.offset(a, c, o * 0.51).normalize(),
    y = s.offset(s.v(), c, 0.109 - 0.088 * d).addScaledVector(a, o * 0.084)
  for (let V = 0; V < 8; V++) {
    let S = V / 7,
      L = s.v().lerpVectors(f, m, S),
      Z = Yr(t, o, S),
      Q = k(s.t, 0.095 + 0.061 * (1 - S), 0.309 + 0.081 * (1 - S)),
      j = V === 0 || V === 5
    ;(ks(s, L, Z, b, y, 0.252 + 0.061 * S, j ? Ss : V % 2 ? Vs : So, j ? Ht : null, n * Q * 0.89, 10),
      (V === 0 || V === 3) && s.glint(Z, 0.097, Ht, n * Q))
  }
  for (let V = 0; V < 6; V++) {
    let S = V / 5,
      L = s.v().lerpVectors(m, h, S),
      Z = e(o * (1.19 - 0.85 * S) * p, -0.062 + d * 0.26 * (1 - S), -0.97 + 0.41 * S - l * 0.4)
    ks(s, L, Z, w, y, 0.184, V % 2 ? So : Vs, V % 2 ? null : Ss, n * 0.84, 7)
  }
  for (let V = 0; V < 5; V++) {
    let S = V / 4,
      L = s.v().lerpVectors(h, f, S),
      Z = e(o * (0.31 + S * 1.06) * p, 0.07 + 0.4 * S * i, -0.53 - 0.53 * l)
    ks(s, L, Z, w, y, 0.258, V % 2 ? So : Vs, Ht, n * 0.87, 7)
    let Q = s.v().lerpVectors(L, Z, 0.52).addScaledVector(c, 0.12)
    ks(s, L, Q, w, y, 0.183, V === 2 ? Ht : Ss, null, n * 0.68, 5)
  }
}
function kp({ fx: t, at: o, right: s, vertical: e, fold: n, power: r }) {
  let c = t.offset(t.v(), e, -0.071)
  for (let a = -3; a <= 3; a++) {
    let l = a / 3,
      i = o(0.066 * l, 0, -0.38),
      d = o(l * (0.36 - 0.24 * n), -0.135 + 0.08 * l * l, -1.12 + 0.19 * l * l)
    ks(t, i, d, s, c, 0.139, a % 2 ? Vs : So, a % 3 ? null : Ht, r, 7)
  }
}
function Vp({ fx: t, at: o, power: s, fold: e, right: n, vertical: r }, c) {
  let a = o(0.111 * c, -0.11, -0.131),
    l = o(0.144 * c, -0.24, -0.24 + 0.11 * e),
    i = o(0.177 * c, -0.26 - 0.09 * e, -0.39 + 0.54 * e),
    d = o(0.143 * c, -0.28, -0.36 + 0.16 * e)
  ;(ks(t, a, d, r, t.offset(t.v(), n, c * 0.052), 0.123, So, Ss, s, 6),
    ks(t, a, l, n, t.offset(t.v(), r, -0.041), 0.102, Vs, Ht, s, 6),
    t.light.line(a, l, 0.047, So, s),
    t.line(l, i, 0.023, Ht, s))
  for (let p = -1; p <= 1; p++) {
    let h = o(0.18 * c + 0.055 * p, -0.31 - 0.09 * e, -0.43 + 0.68 * e),
      u = o(0.18 * c + 0.054 * p, -0.36 - 0.082 * e, -0.413 + 0.62 * e)
    ;(t.line(i, h, 0.014, Ws, s), t.line(h, u, 0.011, ve, s))
  }
}
function Sp(t, o, s) {
  if (s < 0 || s > 0.38) return
  let e = k(s, 0.23, 0.012),
    n = t.offset(o, v, 0.22)
  if ((t.flash(n, s, t.reduced ? 0.87 : 1.94, Ss), t.reduced)) return
  ;(t.illuminate(t.offset(n, v, 0.67), Ss, 17 * e), t.glint(n, 1.64 * e, ve, 2.4 * e))
  let r = easeOutCubic((s + 0.016) / 0.31),
    c = easeOutCubic(s / 0.42),
    a = t.v(),
    l = t.v(),
    i = t.v()
  for (let d = 0; d < 31; d++) {
    let p = d * 2.39996,
      h = -0.46 + (1.45 * ((d * 19) % 31)) / 31,
      u = Math.sqrt(1 - h * h)
    a.set(Math.sin(p) * u, h, Math.cos(p) * u)
    let f = 1.27 + 2.7 * Math.sin(d * 5.84) ** 2
    ;(l.copy(n).addScaledVector(a, f * r), i.copy(n).addScaledVector(a, f * c * c))
    let m = k(s, 0.36 - 0.036 * (d % 4), 0.035),
      _ = d % 4 === 1
    ;(t.line(l, i, 0.094 * m, _ ? Ws : Vs, 0.69 * m),
      t.line(l, i, 0.021 * m, _ ? Ht : Ss, 2.23 * m),
      d % 3 === 0 && t.glint(l, 0.12, ve, m))
  }
}
function Lp(t, o, s) {
  if (s <= 0 || s >= 0.71) return
  let e = t.floor(o),
    n = t.reduced ? 0.24 : 1
  if ((t.wave(e, s, 2.93, 0.58, Vs, n * 0.76), t.wave(e, s - 0.043, 2.51, 0.55, Ht, n * 0.53), t.reduced))
    return
  let r = 12
  for (let c of [-1, 1]) {
    let a = t.v(c, 0, 0),
      l = t.v(0, 0, 1)
    for (let i = 0; i < r; i++) {
      let d = i / (r - 1),
        p = s - 0.078 * d,
        h = M(p, 0, 0.11, 0.16, 0.55 - 0.12 * d)
      if (!h) continue
      let u = easeOutCubic(p / 0.43),
        f = k(p, 0.12, 0.49),
        m = t
          .offset(o, a, (0.44 + 1.44 * f) * u)
          .addScaledVector(l, -0.085 * u)
          .addScaledVector(v, (-0.49 + f * 0.88) * u),
        _ = t
          .offset(o, a, (2.03 + 0.67 * Math.sin(Math.PI * d) - 0.94 * d + f * 0.48) * u)
          .addScaledVector(l, (-0.39 + 0.74 * d - 0.15 * f) * u)
          .addScaledVector(v, (2.07 - 2.95 * d + 0.82 * f) * u),
        g = jt(t, v, a, -0.83 + 1.41 * d),
        b = t
          .v()
          .copy(v)
          .multiplyScalar(-0.49 * u)
          .addScaledVector(l, -0.39 * u),
        w = i % 4 === 0
      ;(ks(
        t,
        m,
        _,
        g,
        b,
        (0.242 - 0.086 * d) * u,
        w ? Ws : i % 2 ? So : Vs,
        w ? ve : Ht,
        h * (w ? 1.04 : 0.82),
        10,
      ),
        i % 2 === 0 && t.glint(_, 0.129, Ht, h))
    }
  }
}
function zp(t, o, s) {
  if (!(s <= 0 || s >= 0.82 || t.reduced)) {
    for (let e = 0; e < 22; e++) {
      let n = s - e * 0.004,
        r = M(n, 0.01, 0.11, 0.26, 0.62 + 0.127 * Math.cos(e * 2.4))
      if (!r) continue
      let c = (e * TAU) / 22 + 0.71 * n,
        a = t.v(Math.cos(c), 0, Math.sin(c) * 0.59),
        l = (1.88 + 0.49 * Math.cos(e * 3.14 + 0.48)) * easeOutCubic(n / 0.74),
        i = t.offset(o, a, l)
      i.y += (2.62 + 2.52 * Math.sin(e * 2.5)) * n - 5.15 * n * n
      let d = r * k(i.y, 0.26, 0.82)
      if (!d) continue
      let p = t.offset(i, a, 0.29).addScaledVector(v, 0.36 * Math.cos(n * 9 + e))
      p.y = Math.max(0.18, p.y)
      let h = t.v().crossVectors(a, v),
        u = jt(t, v, h, n * 10 + e)
      ;(ks(t, i, p, u, h.multiplyScalar(0.076), 0.088, e % 3 ? Ht : Ws, ve, d, 5), t.glint(p, 0.073, Ht, d))
    }
    t.burst(o, s, Ht, 86, 7.02, {
      lift: 0.41,
      gravity: 5.7,
      life: 0.71,
    })
  }
}
function Xi(t, o) {
  let s = we(t, o),
    e = o.contacts.at(-1),
    n = t.t - e,
    r = M(t.t, 0.061, 0.284, e - 0.032, e + 0.065)
  if ((Ji(t, s, e), r)) {
    let c = Er(t, s, e, t.t)
    ;((c.power = r * (t.reduced ? 0.64 : 1)), kp(c))
    for (let a of [-1, 1]) (Mp(c, a), Vp(c, a))
    ;(vp(c), yp(c))
  }
  ;(Sp(t, s, n), Lp(t, s, n), zp(t, s, n))
}
var W1 = [0.005, 0.35, 0.074],
  ye = [0.084, 0.57, 0.091],
  Me = [0.88, 0.53, 0.058],
  Zp = [0.88, 0.19, 0.053],
  Qp = [0.37, 0.82, 0.22]
function Xr(t, o, s, e, n, r, c, a) {
  let i, d, p
  for (let h = 0; h <= 8; h++) {
    let u = h / 8,
      f = Math.sin(Math.PI * u),
      m = t
        .v()
        .lerpVectors(o, s, u)
        .addScaledVector(v, a * f),
      _ = t.offset(m, e, n * f),
      g = t.offset(m, e, -n * f)
    if (((m.y += 0.051 * f), h)) {
      let b = (h - 1) / 8
      ;(t.veil.quad(i, _, m, p, r, c, T.silk, b, u),
        t.veil.quad(p, m, g, d, r, c * 0.58, T.silk, b, u),
        t.line(p, m, 0.009, Qp, c * f * 0.61))
    }
    ;((i = _), (d = g), (p = m))
  }
}
function qp(t, o, s, e, n, r) {
  let c = k(n, 0.159, 0.42)
  if (!(!c || t.reduced)) {
    for (let a = 0; a < 6; a++) {
      let l = jt(t, s, e, (a * TAU) / 6 + 0.39 * n),
        i = t.offset(o, l, c * 0.38).addScaledVector(v, c * (0.42 - 0.33 * c))
      ;(Xr(t, o, i, t.v().crossVectors(l, v), c * 0.135, a % 2 ? Zp : Me, r * c * 0.78, -0.047),
        a % 2 && t.glint(i, 0.057, Me, r * c * 0.54))
    }
    t.glint(t.offset(o, v, 0.113), 0.11, Me, c * r * 0.66)
  }
}
function $i(t, o, s, e, n, r, c, a) {
  let l = M(c, 0, 0.124, 1.59, 2.21) * k(a, 0.731, 0.406)
  if (!l) return
  let i = easeOutCubic(a / 0.41),
    d = 0.41 * k(c, 0, 0.34) + 0.59 * i,
    p = 0.73 * k(a, -0.16, 0.04),
    h = n > 0 ? 2.05 - 0.27 * Math.abs(r) : 1.51 + 0.17 * Math.abs(r),
    u = t.reduced ? 17 : 46,
    f = t.v(),
    m,
    _,
    g
  for (let b = 0; b <= u; b++) {
    let w = b / u,
      y = w * d,
      V = n * (y * 8.86 + p) + (r + 1) * 1.33 + (n > 0 ? 0 : Math.PI),
      S = jt(t, s, e, V),
      L = 0.43 + 0.19 * Math.cos(y * 7.3) - 0.08 * Math.sin(y * 3),
      Z = t.offset(o, S, L)
    Z.y += h * y + 0.135 * Math.sin(4.4 * y)
    let Q = (0.057 + 0.017 * i) * (1 - w ** 4),
      j = t.offset(Z, S, Q).addScaledVector(v, Q),
      P = t.offset(Z, S, -Q).addScaledVector(v, -Q)
    if (
      b &&
      (t.veil.quad(_, j, P, g, n > 0 ? W1 : ye, l * 0.84, T.silk, (b - 1) / u, w),
      t.line(m, Z, Q * 0.43, W1, l),
      t.line(_, j, Q * 0.17, ye, l * 1.23),
      b % 5 === 1 && !t.reduced)
    ) {
      let A = t.offset(Z, S, Q * 2.31).addScaledVector(v, Q * 1.83)
      ;(t.light.line(m, A, Q * 0.58, ye, l * 0.8), t.line(j, A, Q * 0.14, Me, l * 0.71))
    }
    if (!t.reduced && b % 13 === 4) {
      let A = (0.155 + 0.28 * i) * (1 - 0.27 * w) * l,
        F = t.offset(Z, S, A).addScaledVector(v, A * 0.82)
      ;(f.crossVectors(S, v), Xr(t, Z, F, f, A * 0.35, ye, l * 0.89, 0.073))
    }
    ;((m = Z), (_ = j), (g = P))
  }
  ;(n > 0 && qp(t, m, s, e, a, l), t.glint(m, 0.071 + i * 0.028, Me, l * 0.57))
}
function jp(t, o, s, e, n, r) {
  if (e <= 0 || !r) return
  let c = t.v().lerpVectors(o, s, k(e, 0, e1))
  if (((c.y += 0.27 * Math.sin(Math.PI * k(e, 0, e1))), t.glint(c, 0.22, Me, r), e > 0.41 || t.reduced))
    return
  let a, l
  for (let i = 0; i <= 14; i++) {
    let d = i / 14,
      p = k(e, 0.17, 0.41) + (k(e, 0, e1) - k(e, 0.17, 0.41)) * d,
      h = t.v().lerpVectors(o, s, p)
    h.y += 0.27 * Math.sin(Math.PI * p)
    let u = t.offset(h, n, Math.sin(Math.PI * d) * 0.112)
    ;(i && t.veil.quad(a, h, u, l, ye, r * 1.37, T.silk, (i - 1) / 14, d), (a = h), (l = u))
  }
}
function Pp(t, o, s, e) {
  let n = M(t.t, 0, 0.27, 0.69, 1.28)
  if (!n) return
  let r = t.floor(t.current.root, 0.042)
  for (let c of [-1, 1]) {
    let a = t.offset(r, s, c * 0.21),
      l = An(t.v().copy(o), s, e, c, !1),
      i = k(t.t, c < 0 ? 0.27 : 0.11, c < 0 ? 1.15 : 0.85),
      d = (p, h) => {
        let u = i * h
        return (
          p.lerpVectors(a, l, u).addScaledVector(s, c * 0.49 * Math.sin(u * 5.86)),
          (p.y += 0.14 * Math.sin(u * 11) ** 2),
          p
        )
      }
    if (i) {
      ct(t, W1, n, 0.091, d, 36)
      for (let p = 0; p < 6; p++) {
        let h = n * k(i, 0.14 * p, 0.14 * p + 0.17)
        if (!h) continue
        let u = d(t.v(), (0.14 * p) / i),
          f = jt(t, s, e, c * (p * 2.4 + h)),
          m = t.offset(u, f, h * 0.46).addScaledVector(v, 0.39 * h)
        Xr(t, u, m, t.v().crossVectors(f, v), h * 0.14, p % 2 ? ye : Me, 0.82 * h, 0.07)
      }
    }
  }
}
function Ni(t, o, s) {
  let e = s.hits.length - 1,
    n = t.at(s.hits[e]),
    r = t.v().crossVectors(v, n.forward),
    c = we(t, s)
  t.reduced || Pp(t, c, r, n.forward)
  for (let a = 0; a < U1.length; a++) {
    let l = U1[a],
      i = An(t.v().copy(c), r, n.forward, l, !1),
      d = t.t - s.contacts[a],
      p = d - (a ? e1 : 0),
      h = t.t - s.contacts[e] - 0.065 * Math.abs(l)
    ;(jp(t, we(t, s, a), i, d, r, M(d, 0, 0.064, 0.213, 0.432)), t.wave(i, p, 0.83, 0.39, W1))
    let u = k(h, 0.68, 0.15) * k(p, 0, 0.18)
    ;(t.light.disc(i, 0.61, W1, 0.21 * u),
      $i(t, i, r, n.forward, 1, l, p, h),
      t.reduced ||
        ($i(t, i, r, n.forward, -1, l, p - 0.075, h),
        t.burst(i, h, ye, 19, 4.74, {
          axis: v,
          spread: 0.81,
          gravity: 3.7,
          life: 0.69,
          seed: a * 57,
        })))
  }
}
function ho(t, o, s) {
  return {
    tint: t,
    accent: o,
    projectile(e, n, r, c, a, l, i) {
      let d = i.contacts[a] - i.hits[a],
        p = c + d,
        h = e.v().crossVectors(v, r.forward).normalize(),
        u = a === i.hits.length - 1
      Pi(e, r, p, l, t, o)
      let f = {
        frame: r,
        point: n,
        side: h,
        tint: t,
        accent: o,
        age: c,
        duration: d,
        time: p,
        size: l,
        index: a,
        last: u,
      }
      ;(s(e, f), e.reduced || i.follow?.(e, f))
    },
  }
}
var xi = ho([0.06, 0.94, 0.46], [0.9, 1, 0.32], (t, o) => {
  let { point: s, frame: e, side: n, age: r, tint: c, accent: a, duration: l, time: i, size: d } = o,
    p = M(i, -0.42, -0.14, -0.03, 0.14)
  for (let h = -2; h <= 2; h++) {
    let u = Math.abs(h),
      f = r - 0.034 * u,
      m = t.offset(s, n, h * 0.74).addScaledVector(v, -0.34 * u)
    if (p && h) {
      let b = t.offset(t.current.tip, n, h * p * 0.49).addScaledVector(v, 0.6 - 0.16 * u)
      Lt(t, t.current.base, b, v, 0.13, c, p)
    }
    let _ = d * (h ? 0.57 : 0.97)
    ;(Rt(t, e.tip, m, f, l + u * 0.034, _, c, a, h * 0.12, 0.09 + u * 0.09),
      to(t, m, f, h ? _ * 0.74 : _, c, a, e.normal, 525 + h),
      cs(t, m, f, _, h ? c : a, 5, h + 172))
    let g = M(f, 0, 0.051, 0.104, 0.56)
    if (g) {
      let b = t.v().subVectors(m, e.tip).normalize(),
        w = t.offset(m, b, easeOutCubic(f / 0.46) * 0.85)
      Lt(t, m, w, n, 0.27 * Math.sign(h || 1), a, g)
    }
  }
})
function Tp(t, o, s, e, n, r, c, a, l) {
  let i = e - Math.abs(a) * 0.076,
    d = t.offset(o, s, a * 0.87),
    p = t.offset(d, v, 3.78).addScaledVector(s, a * 0.65),
    h = M(i, -0.32, -0.06, 0, 0.43)
  if (h) {
    let f = (0.4 + 0.69 * k(i, 0.02, -0.3)) * c
    ;(t.veil.disc(d, f, n, h, T.surge, i * 1.8), t.light.disc(d, f * 1.28, r, h * 0.49))
  }
  ;(Rt(t, p, d, i, l, c, n, r, a * 0.13, 0, 0, 0.84), to(t, d, i, c, n, r, v, 161 + a * 31))
  let u = M(i, 0, 0.066, 0.14, 0.64)
  if (u)
    for (let f = 0; f < 5; f++) {
      let m = jt(t, s, t.v().crossVectors(s, v), (f * TAU) / 5 + 0.52 * a),
        _ = t.offset(d, m, 0.82 * c * easeOutCubic(i / 0.47)).addScaledVector(v, c * (0.84 - f * 0.08))
      Lt(t, d, _, v, 0.22 * c, n, u * 1.3, 1.76)
    }
}
var tl = ho([0.032, 0.74, 0.82], [0.54, 1, 0.78], (t, o) => {
    let { frame: s, point: e, time: n, side: r, age: c, tint: a, accent: l, size: i, duration: d } = o,
      p = t.offset(s.tip, v, 1.82).addScaledVector(s.forward, 1.2)
    Rt(t, s.tip, p, n - 0.14, 0.14, i, l, a, -0.21, 0.29)
    for (let u = -1; u <= 1; u++) {
      let f = t.offset(e, v, 3.78).addScaledVector(r, u * 1.52),
        m = Math.abs(u) * 0.076 + u * 0.026,
        _ = u ? 0.8 : 1.12
      ;(Rt(t, p, f, c + 0.157 - m, d + m - 0.297, _, a, l, u * 0.27, 0.45),
        Tp(t, e, r, c - u * 0.026, a, l, _, u, 0.157))
    }
    let h = M(c, -0.25, -0.033, 0.12, 0.68)
    if (h) {
      for (let u = -1; u <= 1; u++) {
        let f = t.offset(e, r, 0.87 * u),
          m = t.offset(f, v, 3.78).addScaledVector(r, u * 0.65),
          _ = t.v().lerpVectors(m, f, k(c - 0.076 * Math.abs(u) - 0.026 * u, -0.157, 0))
        for (let g of [-1, 1]) {
          let b = t.offset(_, r, g * 0.58).addScaledVector(v, 1.57)
          Lt(t, _, b, r, 0.18 * g, a, h * 1.32, -1.56)
        }
      }
      t.wave(e, c - 0.13, 2.38, 0.62, l)
    }
  }),
  ol = ho([0.07, 0.78, 1], [0.93, 1, 0.84], (t, o) => {
    let { frame: s, point: e, age: n, tint: r, accent: c, size: a, duration: l } = o,
      i = t.v().subVectors(e, s.tip).normalize()
    ;(Rt(t, s.tip, e, n, l, a, r, c), to(t, e, n, a, r, c, i, 51))
    let d = M(n, 0, 0.038, 0.09, 0.59)
    if (!d) return
    let p = t.offset(e, i, 2.38 * easeOutCubic(n / 0.32))
    ;(t.line(s.tip, p, 0.021 * a, c, d * 2.9), t.light.line(e, p, 0.19 * a, r, d * 1.15))
    for (let h = 0; h < 5; h++) {
      let u = n - 0.036 * h
      if (u <= 0) continue
      let f = t.offset(e, i, h * 0.39 - 0.12),
        m = (0.12 + easeOutCubic(u / 0.38) * (0.92 - 0.15 * h)) * a
      t.veil.plane(f, s.up, t.v().crossVectors(i, s.up), m, m, r, d, T.surge, u)
    }
  }),
  sl = ho([0.88, 0.53, 0.07], [0.8, 1, 0.38], (t, o) => {
    let { point: s, frame: e, time: n, age: r, tint: c, accent: a, size: l, duration: i, side: d } = o,
      p = M(n, -0.48, -0.13, 0.1, 0.37),
      h = t.v().subVectors(s, e.tip).normalize(),
      u = 0.31 + 0.52 * k(n, 0.012, -0.48) + 0.71 * easeOutCubic(r / 0.42)
    if (p)
      for (let f = 0; f < 4; f++) {
        let m = (f * TAU) / 4 + 0.94 * p,
          _ = jt(t, d, v, m),
          g = t.offset(s, _, u),
          b = t.offset(s, _, u + 0.31)
        ;(t.line(g, b, 0.015, a, p * 2.1),
          t.arc(s, h, u, m + 1.69, 1.3, 0.022, c, p * 2, 20),
          t.glint(g, 0.11, a, p * 1.46))
      }
    for (let f of [-1, 1]) {
      Rt(t, e.tip, s, r, i, 0.72 * l, c, a, f * 0.29 * l, 0, 1.05)
      let m = M(r, 0, 0.08, 0.18, 0.64)
      if (m)
        for (let _ = 0; _ < 5; _++) {
          let g = easeOutCubic(r / 0.34) * l,
            b = t.offset(s, d, f * (1.09 - _ * 0.1) * g).addScaledVector(v, (0.86 - 0.34 * _) * g)
          Lt(t, s, b, v, 0.2, _ === 0 ? a : c, m * 1.42, 1.6)
        }
    }
    ;(to(t, s, r, l, c, a, h, 353), cs(t, s, r, l, a, 15, 332))
  }),
  el = ho([0.06, 0.97, 0.68], [0.72, 1, 0.14], (t, o) => {
    let { frame: s, point: e, side: n, age: r, time: c, size: a, tint: l, accent: i, duration: d } = o
    for (let p = -3; p <= 3; p++) {
      let h = Math.abs(p),
        u = M(c, -0.5 + 0.065 * h, -0.15, 0, 0.21),
        f = t.offset(e, n, p * 0.53).addScaledVector(v, h * 0.145),
        m = t.offset(s.tip, v, 0.126 * h),
        _ = a * (p ? 0.52 : 0.91)
      if (u) {
        let w = t.offset(t.current.tip, n, p * 0.21 * u).addScaledVector(v, 0.075 * h)
        ;(t.glint(w, 0.16, i, u), t.line(t.offset(w, t.current.normal, -0.36), w, 0.023, l, u * 1.6))
      }
      let g = r - 0.031 * h
      ;(Rt(t, m, f, g, d + 0.031 * h, _, l, i, p * 0.025, h % 2 ? 0.46 : -0.21, 0, 0.38),
        to(t, f, g, p ? _ * 0.63 : _, l, i, s.normal, 473 + p * 19))
      let b = M(g, 0, 0.056, 0.1, 0.46)
      if (b) {
        let w = (0.08 + easeOutCubic(g / 0.39) * 0.69) * _
        t.veil.plane(f, n, v, w, w, l, b, T.surge, g)
      }
    }
  })
function $r(t, o, s, e, n, r) {
  let c = M(s, 0, 0.055, 0.15, 0.82)
  if (!c) return
  let a = r * (0.13 + easeOutCubic(s / 0.66)),
    l = t.floor(o)
  if (
    (t.wave(l, s, r * 2.18, 0.78, e, 1.43 * c),
    t.veil.flare(o, a, a, e, c * 1.36, T.surge, s),
    t.mist(o, s, a, e),
    !t.reduced)
  )
    for (let i = 0; i < 18; i++) {
      let d = t.v(Math.sin(i * 2.4), 0, Math.cos(i * 2.4)),
        p = r * (0.25 + I(i + 5)) * (easeOutCubic(s / 0.28) - k(s, 0.21, 0.67)),
        h = t.offset(l, d, a * (0.39 + I(i + 8))).addScaledVector(v, p),
        u = t.offset(l, d, a * 0.21)
      ;(Lt(t, u, h, v, 0.28 * r, i % 4 ? e : n, c, 0.96),
        t.light.flare(h, 0.14 * r, 0.22 * r, e, c * 0.89),
        t.line(u, t.floor(h, 0.038), 0.016 * r, n, c * 1.42))
    }
}
var nl = ho([1, 0.18, 0.018], [1, 0.79, 0.16], (t, o) => {
  let { frame: s, point: e, age: n, duration: r, size: c, tint: a, accent: l, time: i } = o,
    d = M(i, -0.52, -0.18, 0.02, 0.19)
  if (d)
    for (let p = 0; p < 16; p++) {
      let h = p * 2.4 + t.t * 3,
        u = (0.12 + 0.48 * (1 - d)) * c * I(p + 6),
        f = t.v(Math.sin(h) * u, Math.cos(h) * u, (I(p) - 0.5) * u).add(t.current.tip)
      t.light.flare(f, 0.13, 0.21, p % 3 ? a : l, d * 0.85)
    }
  Rt(t, s.tip, e, n, r, c * 1.25, a, l, 0, 0.21)
  for (let p of [-1, 1]) Rt(t, s.tip, e, n, r, 0.5 * c, a, a, 0.18 * p, 0, 1.35)
  ;(to(t, e, n, c * 1.13, a, l, v, 304), $r(t, e, n, a, l, c * 1.14))
})
function al(t, o, s, e, n, r, c) {
  if (!c) return
  let a = t.v().crossVectors(v, o.forward),
    l = t.offset(o.root, v, 1.26).addScaledVector(o.forward, -0.26),
    i = r * (0.36 + 0.64 * c),
    d = Math.sin(s * 6) * 0.27
  for (let p of [-1, 1]) {
    let h = t.offset(l, a, p * 0.12),
      u = t.offset(l, a, p * 0.72 * i).addScaledVector(v, (0.67 + d) * i)
    Lt(t, h, u, v, 0.17 * i, n, c * 1.5, 1.22)
    let f = t.reduced ? 4 : 11
    for (let m = 0; m < f; m++) {
      let _ = m / f,
        g = t.v().lerpVectors(u, h, _),
        b = 2.26 - 1.58 * _,
        w = 1.32 + d * 1.81 - 2.2 * _,
        y = t
          .offset(l, a, p * b * i)
          .addScaledVector(o.forward, -(0.58 + _) * i)
          .addScaledVector(v, w * i),
        V = t
          .v()
          .copy(v)
          .addScaledVector(a, -p * w * 0.32)
      ;(Lt(t, g, y, V, (0.24 - 0.08 * _) * i, m % 4 ? e : n, 1.73 * c, 0.96 - 2.1 * (1 - _)),
        m % 2 === 0 && t.glint(y, 0.088 * r, n, c))
    }
  }
}
var rl = [0.003, 0.216, 0.056],
  cl = [0.297, 0.194, 0.021],
  Ip = [0.76, 0.46, 0.06],
  Cp = ho([0.009, 0.47, 0.119], [0.94, 0.64, 0.135], (t, o) => {
    let {
      age: s,
      duration: e,
      tint: n,
      accent: r,
      point: c,
      frame: a,
      side: l,
      size: i,
      index: d,
      last: p,
    } = o
    if (!p) {
      ;(Rt(t, a.tip, c, s, e, i, n, r, (d - 1) * 0.18, 0.16 + 0.14 * d),
        to(t, c, s, i, n, r, a.forward, d + 44))
      let m = M(s, 0, 0.057, 0.12, 0.68)
      if (m) {
        let _ = t.offset(c, v, 2.91 * easeOutCubic(s / 0.43)).addScaledVector(l, d - 1)
        ;(Lt(t, c, _, l, 0.27, r, m, d - 1), t.glint(_, 0.23, n, m))
      }
      return
    }
    let h = t.offset(c, v, 3.47)
    if ((Rt(t, a.tip, h, s + 0.148, e - 0.148, i, n, r, 0.02, 0.44), !M(s, -0.28, -0.02, 0.18, 0.84))) return
    t.wave(c, s, i * 2.6, 0.76, n, 0.52)
    let f = t.reduced ? 5 : 17
    for (let m = 0; m < f; m++) {
      let _ = m * 2.4,
        g = 1.49 * Math.sqrt(m / f),
        b = jt(t, l, a.forward, _),
        w = t.offset(c, b, g),
        y = t.offset(h, b, g * 1.35).addScaledVector(l, -0.62),
        V = s - m * 0.019,
        S = m ? 0.5 + 0.13 * (m % 2) : 1.1,
        L = M(V, -0.21, -0.046, 0.016, 0.34)
      ;(L && t.veil.disc(w, S * (0.92 - 0.43 * L), n, L * 0.39, T.surge, V),
        Rt(t, y, w, V, 0.148, S, rl, cl, 0.06, 0, 0, 0.54),
        m
          ? V > 0 &&
            (t.burst(w, V, m % 4 ? rl : cl, 8, 4.93, {
              axis: v,
              spread: 0.68,
              life: 0.54,
              seed: 39 * m,
            }),
            m % 3 === 0 && t.glint(w, 0.13, r, 0.33 * k(V, 0.18, 0)))
          : to(t, w, V, 0.86, n, Ip, v, 139))
    }
  }),
  il = {
    ...Cp,
    spawnTargets: Wr,
    cast: Ni,
  },
  ll = {
    spawnTargets: Wr,
    ...ho([0.15, 0.66, 1], [0.94, 0.94, 0.42], (t, o) => {
      let {
        age: s,
        duration: e,
        tint: n,
        accent: r,
        point: c,
        frame: a,
        side: l,
        size: i,
        index: d,
        last: p,
      } = o
      if (
        (Rt(t, a.tip, c, s, e, i, n, r, (d - 1) * 0.19, p ? 0.46 : 0.14 + 0.08 * d),
        to(t, c, s, i * 0.86, n, r, a.normal, d * 31),
        !!p)
      )
        for (let h of [-1, 1]) {
          let u = s - 0.056,
            f = t.offset(c, l, h * 0.92)
          ;(Rt(t, a.tip, f, u, e + 0.056, 0.51, n, r, 0.7 * h, 0.66),
            u >= 0 &&
              (t.glint(f, 0.31, r, 0.97 * k(u, 0.19, 0)),
              t.burst(f, u, n, 23, 5.19, {
                axis: t.v().copy(l).multiplyScalar(h),
                spread: 0.9,
                seed: 72 + h,
                life: 0.49,
              })))
        }
    }),
    cast(t, o, s) {
      ;(al(t, t.current, t.t, s.tint, s.accent, 0.61, 0.65 * M(t.t, 0, 0.24, 0.53, 1.16)), Xi(t, s))
    },
  },
  dl = {
    tint: [0.048, 0.91, 0.27],
    accent: [1, 0.68, 0.12],
    impact(t, o, s, e, n, r, c) {
      let a = M(e, -0.42, -0.055, 0.15, 0.78)
      if (!a) return
      let l = easeOutCubic((e + 0.44) / 0.99),
        i = t.floor(s.root),
        d = t.v().crossVectors(v, s.forward)
      for (let p = 0; p < (t.reduced ? 4 : 12); p++) {
        let h = jt(t, d, s.forward, (p * TAU) / 12 + l * 1.35),
          u = (p % 2 ? 1.37 : 0.83) * (0.22 + 0.78 * l),
          f = t.offset(i, h, u).addScaledVector(v, a * (p % 2 ? 0.74 : 1.54))
        ;(Lt(t, i, f, v, 0.34 * r, p % 2 ? c.tint : c.accent, a * 1.31, -0.6), t.glint(f, 0.105, c.accent, a))
      }
      if (!t.reduced)
        for (let p = 0; p < 5; p++) {
          let h = e + 0.39 - p * 0.055,
            u = M(h, 0, 0.13, 0.45, 0.89)
          if (!u) continue
          let f = jt(t, d, v, Math.PI * 0.5 + (p - 2) * 0.49),
            m = easeOutCubic(h / 0.52),
            _ = t.offset(i, d, (2 - p) * 0.54).addScaledVector(v, 0.38),
            g = t.offset(o, f, p % 2 ? 1.54 : 1.89).addScaledVector(s.forward, -0.78),
            b = t.v().lerpVectors(_, g, m),
            w = k(h, 0.54, 0.87)
          b.lerp(t.current.tip, w)
          let y = (1.14 + 0.25 * m) * (1 - 0.87 * w),
            V = t.offset(b, f, -y),
            S = t.v().crossVectors(s.forward, f)
          ;(be(t, b, f, y, c.tint, c.accent, u),
            Lt(t, V, b, S, 0.18 * y, c.tint, u * 1.2, 0.47),
            t.glint(b, 0.18, c.accent, u))
        }
      cs(t, o, e, r, c.accent, 14, 173)
    },
  },
  pl = {
    tint: [0.058, 0.72, 0.89],
    accent: [0.75, 1, 0.62],
    impact(t, o, s, e, n, r, c) {
      al(t, t.current, e, c.tint, c.accent, r, M(e, -0.5, 0.038, 0.24, 0.76))
      for (let a of [-1, 1]) {
        let l = t.v().crossVectors(v, s.forward),
          i = t.offset(o, l, 0.94 * a)
        if ((cs(t, i, e, 0.94, c.accent, 10, 52 + a), !t.reduced))
          for (let d = 0; d < 4; d++) {
            let p = e + 0.42 - d * 0.088,
              h = M(p, 0, 0.173, 0.37, 0.88),
              u = t.floor(i).addScaledVector(s.forward, -0.35 * d),
              f = t.offset(i, l, 0.31 * a * d).addScaledVector(v, 1.16),
              m = t.v().lerpVectors(u, f, easeOutCubic(p / 0.67)),
              _ = t.v().lerpVectors(u, f, k(p, 0.28, 0.87))
            Lt(t, _, m, l, a * 0.21, d % 2 ? c.tint : c.accent, h, -1.32)
          }
      }
    },
  }
var hl = ho([0.14, 1, 0.53], [0.69, 0.99, 1], (t, o) => {
    let {
        age: s,
        duration: e,
        tint: n,
        accent: r,
        point: c,
        frame: a,
        side: l,
        size: i,
        index: d,
        last: p,
      } = o,
      h = jt(t, l, v, 0.8 + d * 1.65),
      u = t.v().copy(a.normal).negate()
    for (let f = 0; f < 3; f++) {
      let m = s - f * 0.046,
        _ = f === 1 ? 1 : f === 2 ? -1 : 0,
        g = t.offset(c, h, _ * (p ? 0.48 : 0.21)),
        b = i * (f ? 0.52 : 1)
      ;(Rt(t, a.tip, g, m, e, b, n, r, 0.08 * _, -0.08 * _, 0, 0.23), f || to(t, c, m, i, n, r, u, d * 19))
      let w = M(m, 0, 0.042, 0.09, 0.43)
      if (!w) continue
      let y = t.offset(g, h, 0.58 * easeOutCubic(m / 0.19) * (_ || -1))
      ;(Lt(t, g, y, u, 0.16 * i, f ? n : r, w * 1.67),
        t.glint(g, 0.14, r, w),
        t.burst(g, m, n, 11, 3, {
          axis: h,
          life: 0.42,
          spread: 0.62,
          seed: f + d * 3,
        }))
    }
    p && cs(t, c, s, i, n, 12, 663)
  }),
  ul = ho([0.83, 0.067, 0.29], [1, 0.63, 0.18], (t, o) => {
    let {
        age: s,
        duration: e,
        tint: n,
        accent: r,
        point: c,
        frame: a,
        side: l,
        size: i,
        index: d,
        last: p,
      } = o,
      h = d % 2 ? -1 : 1
    for (let u of [-1, 1]) {
      let f = u === h ? r : n,
        m = u * (p ? 1.04 : 0.47)
      Rt(t, a.tip, c, s, e, i, f, f, m, h * m * 0.62, u * 0.45)
      let _ = M(s, 0, 0.06, 0.12, 0.59)
      if (!_) continue
      let g = easeOutCubic(s / 0.35) * i
      for (let b = 0; b < 4; b++) {
        let w = t
          .offset(c, l, u * g * (1.42 - 0.17 * b))
          .addScaledVector(v, g * (1.16 - 0.54 * b))
          .addScaledVector(a.forward, g * 0.34)
        Lt(t, c, w, v, 0.32 * g, f, 1.38 * _, 0.96)
      }
    }
    ;(to(t, c, s, i, n, r, v, 84 + d * 13), p && $r(t, c, s - 0.045, n, r, i * 1.26))
  }),
  fl = ho([0.065, 0.81, 0.78], [0.77, 1, 0.33], (t, o) => {
    let {
        age: s,
        duration: e,
        tint: n,
        accent: r,
        point: c,
        frame: a,
        side: l,
        size: i,
        index: d,
        last: p,
      } = o,
      h = d % 2 ? -1 : 1
    ;(Rt(t, a.tip, c, s, e, i, n, r, 0.16 * h, -0.39, p ? 0.88 : 0), to(t, c, s, i, n, r, v, 938 + d))
    let u = M(s, -0.046, 0.078, 0.22, p ? 0.98 : 0.55)
    if (!u) return
    let f = easeOutCubic((s + 0.046) / 0.62),
      m = t.floor(c),
      _ = c.y + (0.48 + f) * i
    for (let g = 0; g < (p ? 4 : 2); g++) {
      let b, w
      for (let y = 0; y <= 56; y++) {
        let V = y / 56,
          S = (0.12 + V * 0.48 + f * 0.42) * i,
          L = h * (s * 5 - V * 8) + g * (p ? TAU / 4 : TAU / 2),
          Z = t.offset(m, l, S * Math.cos(L)).addScaledVector(a.forward, S * Math.sin(L))
        Z.y += V * _
        let Q = t.offset(Z, v, -0.27 * i * Math.sin(Math.PI * V))
        ;(y && t.veil.quad(w, Q, Z, b, g % 2 ? n : r, u, T.silk, (y - 1) / 56, V), (b = Z), (w = Q))
      }
    }
    cs(t, c, s, i, r, p ? 18 : 6, 51 + d * 17)
  }),
  ml = ho([0.14, 0.29, 1], [1, 0.48, 0.098], (t, o) => {
    let { age: s, duration: e, point: n, frame: r, side: c, last: a, time: l } = o,
      i = a ? o.accent : o.tint,
      d = a ? [1, 0.84, 0.39] : [0.46, 0.92, 1],
      p = a ? 1.23 : 0.92,
      h = M(l, -0.52, -0.16, -0.01, 0.16)
    if (h) {
      let m = t.offset(t.current.tip, t.current.normal, 0.26)
      ;(t.veil.plane(m, c, v, 0.62 * h, 0.62 * h, i, h, T.seal, l * 1.53), t.glint(m, 0.34, d, h))
    }
    ;(Rt(t, r.tip, n, s, e, p * 1.32, i, d, 0, a ? 0.82 : 0.09, 0, 0.73),
      to(t, n, s, p, i, d, r.forward, 718))
    let u = M(s, -0.09, 0.057, 0.28, 1.02)
    if (!u) return
    let f = (0.17 + easeOutCubic((s + 0.09) / 0.55)) * p
    if (a) {
      for (let m = 0; m < 12; m++) {
        let _ = jt(t, c, r.forward, (m * TAU) / 12 + s * 0.43),
          g = t.offset(n, _, f * 0.22),
          b = t.offset(n, _, f * 1.3).addScaledVector(v, m % 2 ? 0.36 : 1.25)
        Lt(t, g, b, v, 0.28 * p, m % 2 ? d : i, u * 1.58, 1.27)
      }
      t.wave(n, s - 0.14, 2.67, 0.79, o.tint, u)
    } else {
      let m = t.v().copy(r.forward).addScaledVector(c, -0.64).normalize()
      for (let _ = 0; _ < 5; _++) {
        let g = t.offset(n, m, 0.076 * _)
        t.arc(
          g,
          m,
          f * (1 - 0.105 * _),
          -1.7 - s * 2 + _ * 0.16,
          5.26 - 0.47 * _,
          0.045 - 0.004 * _,
          _ === 0 ? d : i,
          u * 1.81,
        )
      }
      cs(t, n, s, p, d, 18, 19)
    }
  }),
  _l = ho([0.41, 1, 0.075], [1, 0.87, 0.24], (t, o) => {
    let {
      age: s,
      duration: e,
      tint: n,
      accent: r,
      point: c,
      frame: a,
      side: l,
      size: i,
      index: d,
      last: p,
    } = o
    Rt(t, a.tip, c, s, e, i, n, r)
    let h = t.v().subVectors(c, a.tip).normalize()
    to(t, c, s, i, n, r, h, d + 274)
    let u = M(s, 0, 0.031, 0.1, 0.47)
    if (!u) return
    let f = easeOutCubic(s / 0.32)
    for (let m = 0; m < (p ? 10 : 3); m++) {
      let _ = jt(t, l, v, d * 1.53 + (m * TAU) / (p ? 10 : 3)),
        g = t.offset(c, _, 0.14 * f),
        b = t.offset(c, _, f * i * (m % 2 ? 0.64 : 1.09))
      ;(b.addScaledVector(h, i * f * (p ? 1.46 : -0.5)),
        Lt(t, g, b, h, 0.146 * i, m % 2 ? n : r, u * 1.6, -0.9),
        t.glint(b, 0.077, r, u))
    }
    if (p) {
      let m = t.offset(c, h, f * 2.07)
      ;(t.light.line(a.tip, m, 0.124, n, u), t.line(c, m, 0.031, r, u * 3.1))
    }
  }),
  gl = ho([0.29, 0.46, 1], [0.54, 1, 0.84], (t, o) => {
    let {
        age: s,
        duration: e,
        tint: n,
        accent: r,
        point: c,
        frame: a,
        side: l,
        size: i,
        index: d,
        last: p,
      } = o,
      h = p ? 2 : 0
    for (let u = -h; u <= h; u++) {
      let f = s - Math.abs(u) * 0.039,
        m = t.offset(c, l, u * 0.73).addScaledVector(v, -0.4 * Math.abs(u)),
        _ = i * (u ? 0.53 : 1)
      ;(Rt(t, a.tip, m, f, e + Math.abs(u) * 0.039, _, n, r, u * 0.085, 0.39),
        u || to(t, m, f, _, n, r, a.normal, d * 31))
      let g = t.floor(m, 0.046),
        b = 0.08 + 0.044 * m.y
      Rt(t, m, g, f - b, b, _ * 0.74, r, n, 0, 0, 0, 0.58)
      let w = f - b
      w < 0 ||
        w > 0.52 ||
        (t.wave(g, w, _ * 1.59, 0.52, n),
        t.burst(g, w, r, 27, i * 5, {
          axis: v,
          spread: 0.51,
          life: 0.5,
          seed: 138 + u,
        }),
        t.glint(g, _ * 0.49, n, k(w, 0.42, 0)))
    }
  })
var bl = {
  bow_skill_01: {
    role: 'Spread shot',
    cooldown: 3.2,
    range: 8,
    description: 'Step back and loose a fan of arrows to cover enemies spreading across your path.',
  },
  bow_skill_02: {
    role: 'Area volley',
    cooldown: 5.2,
    range: 12,
    description: 'Send an arrow skyward and retreat as three strikes land on the ground ahead.',
  },
  bow_skill_03: {
    role: 'Piercing shot',
    cooldown: 4.6,
    range: 15,
    description: 'Hold for a straight shot that passes through enemies. Wait for two targets to line up.',
  },
  bow_skill_04_charge_lv1_sequence: {
    role: 'Precision shot',
    cooldown: 3.6,
    range: 12,
    description: 'Draw and hold on a single target. Release the moment it pauses to attack.',
  },
  bow_skill_04_charge_lv2_sequence: {
    role: 'Charged volley',
    cooldown: 5,
    range: 10,
    description: 'Hold the draw, then release a wide spread to catch a group crossing open ground.',
  },
  bow_skill_04_charge_lv3_sequence: {
    role: 'Explosive shot',
    cooldown: 7.4,
    range: 14,
    description: 'Charge an arrow that bursts on impact. The recoil carries you away from nearby threats.',
  },
  bow_ultimate_attack_all: {
    role: '终结技',
    cooldown: 0,
    range: 15,
    description:
      'Interrupt a cast with the opening shot. Plant three seeds to root a group, then rain seventeen arrows down as the thorns bloom.',
  },
  bow_ultimate_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 13,
    description:
      'Fire from above as a falcon circles overhead. It dives with the last shot, scattering golden feathers and knocking back the group.',
  },
  bow_buff: {
    role: 'Damage boost',
    cooldown: 12,
    range: 0,
    description: 'Strengthen your next shots before the target exposes a weak spot.',
  },
  bow_buff_air: {
    role: 'Aerial boost',
    cooldown: 12,
    range: 0,
    description: 'Power up in the air before opening a volley on enemies below you.',
  },
  bow_combo_attack_01_all: {
    role: 'Retreating volley',
    cooldown: 4.6,
    range: 11,
    description: 'Fire four bursts while backing away to maintain distance from a pursuer.',
  },
  bow_combo_attack_02_all: {
    role: 'Explosive combo',
    cooldown: 5.8,
    range: 12,
    description:
      'Keep firing as you change position. Time the last explosion for enemies gathering near your target.',
  },
  bow_combo_attack_03_all: {
    role: 'Mobile volley',
    cooldown: 6.4,
    range: 13,
    description: 'Shift in and out of range with rising shots. The final spiral covers your retreat.',
  },
  bow_combo_attack_04_all: {
    role: 'Heavy volley',
    cooldown: 7,
    range: 15,
    description: 'Fire two heavy shots with a long pause between them. Pick a target that cannot move far.',
  },
  bow_combo_attack_05_all: {
    role: 'Rapid burst',
    cooldown: 5.6,
    range: 13,
    description: 'Open with five quick releases and send a piercing arrow after a retreating target.',
  },
  bow_combo_attack_air_all: {
    role: 'Aerial volley',
    cooldown: 5,
    range: 11,
    description:
      'Advance through the air while firing. The last spread catches enemies moving to either side.',
  },
}
var wl = {
  bow_skill_01: [
    'jade',
    ['rush', 101, 194, 1, -37],
    yt(
      'gold',
      'M19 140Q126 26 237 140L202 124L211 149Q128 61 46 149L55 123Z',
      'M52 119Q127 49 204 120Q127 62 52 119Z',
    ),
    ['arrow', 76, 122, 0.78, -28],
    ['arrow', 181, 125, 0.78, 28],
    ['arrow', 128, 127, 0.98],
    ['star', 129, 55, 0.42],
  ],
  bow_skill_02: [
    'tide',
    ['wing', 128, 60, 0.93, 180],
    yt(
      'gem',
      'M10 80Q49 22 101 50Q150 -9 239 70L211 65L219 86Q149 51 71 88L72 66Z',
      'M40 61Q91 32 118 63Q81 49 40 61ZM109 51Q152 8 206 57Q147 28 109 51Z',
    ),
    ['arrow', 58, 112, 0.61, 196],
    ['arrow', 203, 104, 0.58, 196],
    ['arrow', 126, 126, 0.86, 196],
    ['ground', 110, 220, 0.73],
    ['star', 101, 212, 0.59],
  ],
  bow_skill_03: [
    'frost',
    ['rush', 75, 134, 1.1, -40],
    ['ring', 144, 122, 0.65, 48],
    yt(
      'light',
      'M89 183L137 84L137 139L196 80L177 122L235 94L169 164L182 136L139 187L141 150Z',
      'M125 124L119 144L97 166ZM165 150L206 117L189 137Z',
    ),
    ['arrow', 131, 125, 1.26, 48],
    ['star', 180, 77, 0.61],
  ],
  bow_skill_04_charge_lv1_sequence: [
    'sun',
    ['halo', 161, 96, 0.68],
    yt(
      'gold',
      'M57 56Q127 26 211 107L231 79Q160 192 57 56ZM93 66Q166 138 206 87Q146 48 93 66Z',
      'M107 57Q146 48 209 87Q144 59 107 57Z',
    ),
    ['bow', 102, 148, 0.92, 39],
    ['arrow', 134, 121, 1.16, 39],
    ['star', 165, 83, 0.54],
  ],
  bow_skill_04_charge_lv2_sequence: [
    'tide',
    ['halo', 151, 92, 0.74],
    yt(
      'light',
      'M75 26L84 59L62 119L68 62L60 71ZM149 38L151 87L112 153L132 92L123 97ZM233 112L194 174L178 216L184 176L173 185Z',
      'M79 43L68 93L79 59ZM142 61L140 91L124 117Z',
    ),
    ['bow', 123, 142, 0.96, 46],
    ['arrow', 89, 85, 0.68, 61],
    ['arrow', 166, 164, 0.65, 36],
    ['arrow', 126, 128, 0.95, 47],
    ['star', 174, 76, 0.46],
  ],
  bow_skill_04_charge_lv3_sequence: [
    'ember',
    ['flame', 158, 111, 1.17, 27],
    ['impact', 178, 84, 0.81],
    yt(
      'gold',
      'M55 97L46 65L65 57L93 100ZM113 67L91 31L121 22ZM196 145L224 167L199 181ZM159 145L154 189L125 180ZM198 47L201 25L233 29Z',
      'M51 71L79 92L57 86ZM205 159L217 166L202 174Z',
    ),
    ['arrow', 95, 162, 1.04, 49],
    ['star', 176, 77, 0.65],
  ],
  bow_ultimate_attack_all: [
    'jade',
    ['grove', 134, 139, 1.1],
    ['arrow', 72, 148, 0.72, 198],
    ['arrow', 189, 142, 0.7, 162],
    ['arrow', 128, 117, 0.9, 180],
    yt(
      'light',
      'M120 226Q29 209 31 80Q66 90 81 126L54 115L64 153L84 137L78 176L129 210Q213 154 192 75L216 101L238 74L219 146L198 159L216 165Q189 192 159 203L192 212Z',
      'M61 159Q88 202 142 218Q88 218 61 159ZM157 195L198 146L181 178Z',
    ),
    ['ground', 128, 216, 0.86],
    ['sakura', 131, 167, 0.4],
  ],
  bow_ultimate_attack_air_all: [
    'sky',
    ['wing', 128, 137, 1.09],
    yt(
      'gold',
      'M16 84L103 122L21 130L44 144L105 136L43 173L68 173L109 157L82 200Q175 172 174 104Q137 111 16 84Z',
      'M44 111L116 121L79 121ZM57 169L119 132L97 154ZM95 189L129 153L115 180Z',
    ),
    ['falcon', 124, 101, 0.78, 20],
    ['arrow', 144, 146, 0.87, 141],
    ['star', 192, 205, 0.45],
  ],
  bow_buff: [
    'sun',
    ['halo', 128, 128, 0.94],
    ['plume', 80, 121, 0.84, -41],
    yt('gold', 'M47 58L93 99L127 22L162 99L211 58L189 136L72 136Z', 'M78 120L61 80L99 112L125 61L116 122Z'),
    ['plume', 174, 121, 0.84, 41],
    ['bow', 128, 180, 0.88],
    ['crystal', 128, 104, 0.65],
    ['star', 128, 67, 0.45],
  ],
  bow_buff_air: [
    'tide',
    ['wing', 128, 135, 1.08],
    yt(
      'light',
      'M13 68Q78 203 216 179Q117 249 13 68ZM20 132Q76 227 177 208Q52 250 20 132Z',
      'M48 132Q112 192 181 188Q114 207 48 132Z',
    ),
    ['plume', 123, 128, 0.92, 14],
    ['ring', 126, 180, 0.76, -8],
    ['star', 139, 112, 0.58],
  ],
  bow_combo_attack_01_all: [
    'jade',
    ['rush', 124, 130, 1.1, -22],
    yt(
      'gold',
      'M21 134L58 132L39 151L133 103L52 167L60 145L15 161ZM65 207L91 193L88 211L156 179L75 233L77 211L32 228Z',
      'M28 148L48 141L36 151ZM64 218L81 208L80 216Z',
    ),
    ['arrow', 89, 101, 0.84, 66],
    ['arrow', 151, 154, 0.93, 66],
    ['star', 212, 129, 0.45],
  ],
  bow_combo_attack_02_all: [
    'rose',
    ['impact', 180, 90, 0.9],
    ['cut', 115, 113, 1, 7],
    yt(
      'light',
      'M25 92Q81 83 126 116Q141 65 212 26Q144 89 144 135Q213 180 220 225Q155 161 125 156Q77 189 16 184Q64 168 106 133Q81 112 25 92Z',
      'M56 178L130 126L123 145ZM153 128Q158 76 189 60Z',
    ),
    ['arrow', 117, 131, 0.88, 15],
    ['arrow', 119, 164, 0.94, 78],
    ['star', 193, 78, 0.56],
  ],
  bow_combo_attack_03_all: [
    'tide',
    ['swirl', 123, 144, 1.01],
    yt(
      'gold',
      'M26 202Q204 164 152 139Q18 89 186 41Q89 85 175 110Q262 154 26 202Z',
      'M95 185Q208 147 156 125Q232 146 95 185Z',
    ),
    ['arrow', 127, 129, 1.04, 14],
    ['ring', 115, 156, 0.93, 24],
    ['star', 149, 36, 0.48],
  ],
  bow_combo_attack_04_all: [
    'dusk',
    ['eclipse', 88, 103, 0.68],
    ['flame', 186, 156, 0.75],
    yt(
      'light',
      'M19 204L48 111L66 180L94 78L121 173L151 122L169 196L197 124L234 225L131 213Z',
      'M51 171L50 144L62 183ZM87 157L95 99L102 157ZM191 193L198 144L206 198Z',
    ),
    ['arrow', 86, 111, 0.87, 26],
    ['arrow', 168, 139, 0.86, 26],
    ['star', 121, 46, 0.37],
  ],
  bow_combo_attack_05_all: [
    'venom',
    ['rush', 120, 132, 1.2, -19],
    yt(
      'gold',
      'M17 81L83 67L83 44L148 45L63 88L60 78ZM53 179L130 150L119 176L221 134L139 195L143 174L41 214Z',
      'M73 80L129 51L93 60ZM108 190L185 153L150 178Z',
    ),
    ['bolt', 114, 139, 0.99, 41],
    ['arrow', 124, 129, 1.08, 72],
    ['star', 208, 99, 0.63],
  ],
  bow_combo_attack_air_all: [
    'frost',
    ['plume', 175, 95, 1.07, 45],
    yt(
      'edge',
      'M14 157Q65 212 113 198Q208 192 238 120Q214 221 123 224Q50 229 14 157Z',
      'M40 182Q105 240 186 195Q102 254 40 182Z',
    ),
    ['arrow', 86, 108, 0.8, 213],
    ['arrow', 160, 119, 0.91, 213],
    ['ground', 105, 218, 0.76],
  ],
}
var Ap = {
    pitch: 1.22,
    edge: 'surge',
    hit: 'hit_hero',
    swing: 'dash',
    shot: 'string',
  },
  Rp = {
    tint: [0.18, 1, 0.27],
    accent: [0.91, 1, 0.3],
    source: 'bow',
  }
function Nr(
  t,
  o,
  { turn: s = -3.18, pitch: e = 0.073, distance: n = 1.32, height: r = 1.24, settle: c = 0 } = {},
) {
  return {
    view: {
      turn: s,
      pitch: e,
      distance: n,
      lead: 0,
      fitHero: !0,
    },
    focus(a, { hero: l }, i) {
      let d = t - l.x,
        p = o - l.z,
        u = 0.5 + (0.145 * (d * Math.sin(i) + p * Math.cos(i))) / Math.max(1, Math.hypot(d, p)),
        f = r + l.y * 0.42 - c * k(a, 0.94, 1.68)
      return {
        center: {
          x: l.x + d * u,
          y: f,
          z: l.z + p * u,
        },
        distance: n,
        lead: p,
      }
    },
  }
}
function wo(t, o, s) {
  let { x: e, z: n } = o.at(-1)
  return {
    ...t,
    ...Nr(e, n, s),
    targetLead: 0.94,
    hits: o.map((r) => r.release),
    contacts: o.map((r) => r.contact),
    aim(r, c) {
      let a = o[c]
      return r.set(a.x, a.y, a.z)
    },
  }
}
function ht(t, o, s, e, n) {
  return {
    release: t,
    contact: o,
    x: s,
    y: e,
    z: n,
  }
}
var Fp = Ut(Rp, [
  wo(
    {
      ...xi,
      follow: Ti,
      clip: 'bow_skill_01',
      label: 'Arrow fan',
      style: 'volley',
      spawnTargets: O1({
        spacing: 1.48,
        delay: 0.068,
        lift: 0.11,
        push: 0.51,
      }),
    },
    [ht(0.812, 1.047, -0.2, 1.41, 6.94)],
    {
      turn: -3.41,
      pitch: 0.12,
    },
  ),
  wo(
    {
      ...tl,
      follow: Ii,
      clip: 'bow_skill_02',
      label: 'Sky volley',
      style: 'storm',
      spawnTargets: O1({
        spacing: 0.87,
        delay: 0.076,
        skew: 0.026,
        lift: 0.4,
        push: 0.23,
      }),
    },
    [ht(0.823, 1.284, -0.42, 0.035, 9.14)],
    {
      height: 1.96,
      distance: 1.76,
    },
  ),
  wo(
    {
      ...ol,
      follow: Ci,
      clip: 'bow_skill_03',
      label: 'Piercing arrow',
      style: 'lance',
      charge: 0.867,
      spawnTargets: O1({
        depth: 1.29,
        delay: 0.09,
        lift: 0.12,
        push: 0.57,
      }),
    },
    [ht(0.996, 1.212, 0, 1.1, 10.48)],
    {
      turn: -2.84,
    },
  ),
  wo(
    {
      ...sl,
      follow: Ai,
      clip: 'bow_skill_04_charge_lv1_sequence',
      label: 'Charged arrow',
      style: 'flare',
      loopSeconds: 1,
      charge: 1.34,
      reaction: {
        lift: 0.2,
        push: 0.74,
      },
    },
    [ht(1.443, 1.73, 0.16, 1.26, 10.25)],
  ),
  wo(
    {
      ...el,
      follow: Ri,
      clip: 'bow_skill_04_charge_lv2_sequence',
      label: 'Charged spread',
      style: 'volley',
      loopSeconds: 1,
      charge: 1.31,
      spawnTargets: O1({
        spacing: 1.06,
        delay: 0.062,
        lift: 0.21,
        push: 0.55,
      }),
    },
    [ht(1.402, 1.666, 1.1, 1.02, 9.48)],
    {
      turn: -3.34,
    },
  ),
  wo(
    {
      ...nl,
      follow: Fi,
      clip: 'bow_skill_04_charge_lv3_sequence',
      label: 'Explosive arrow',
      style: 'nova',
      loopSeconds: 1,
      charge: 1.51,
      reaction: {
        lift: 0.46,
        push: 0.96,
      },
    },
    [ht(1.607, 1.927, 0.31, 0.86, 11.35)],
    {
      turn: -3.35,
      height: 1.32,
    },
  ),
  wo(
    {
      ...il,
      clip: 'bow_ultimate_attack_all',
      label: 'Rooting volley',
      style: 'storm',
    },
    [
      ht(0.365, 0.545, 2.59, 1.08, 9.35),
      ht(0.615, 0.795, 2.41, 1.34, 9.35),
      ht(0.865, 1.045, 2.26, 1.29, 9.35),
      ht(1.132, 1.512, 2.43, 0.035, 9.35),
    ],
    {
      turn: -3.13,
      height: 1.47,
      settle: 0.52,
      distance: 1.44,
    },
  ),
  wo(
    {
      ...ll,
      clip: 'bow_ultimate_attack_air_all',
      label: 'Falcon dive',
      style: 'volley',
      soundLayers: Ei,
      overhead: !0,
      diveAtShoulder: !0,
    },
    [
      ht(0.365, 0.54, 2.24, 1.17, 8.83),
      ht(0.615, 0.79, 2.05, 1.39, 8.83),
      ht(0.865, 1.04, 1.94, 1.33, 8.83),
      ht(1.132, 1.375, 2.1, 1.28, 8.83),
    ],
    {
      turn: -2.96,
      height: 2.08,
      settle: 0.82,
      distance: 1.85,
    },
  ),
  {
    ...dl,
    ...Nr(0.94, 8.5),
    approachDistance: 9,
    clip: 'bow_buff',
    label: 'Power boost',
    style: 'rally',
    hits: [0.46],
  },
  {
    ...pl,
    ...Nr(0.94, 8.5),
    approachDistance: 9,
    clip: 'bow_buff_air',
    label: 'Air boost',
    style: 'rally',
    hits: [0.517],
  },
  wo(
    {
      ...hl,
      follow: Di,
      clip: 'bow_combo_attack_01_all',
      label: 'Quick volley',
      style: 'barrage',
      reaction: {
        lift: 0.11,
        push: 0.58,
      },
    },
    [
      ht(0.46, 0.675, 0.18, 1.32, 9.1),
      ht(1.16, 1.37, 0.18, 1.12, 9.1),
      ht(1.81, 2.015, 0.18, 0.9, 9.1),
      ht(2.61, 2.868, 0.18, 1.29, 9.1),
    ],
  ),
  wo(
    {
      ...ul,
      follow: Hi,
      clip: 'bow_combo_attack_02_all',
      label: 'Split barrage',
      style: 'nova',
      reaction: {
        lift: 0.46,
        push: 0.51,
      },
    },
    [
      ht(0.41, 0.659, 0, 1.03, 9.2),
      ht(1.193, 1.475, -0.54, 1.2, 9.2),
      ht(1.977, 2.23, -0.28, 1.43, 9.2),
      ht(2.343, 2.576, 0.41, 0.73, 9.2),
      ht(3.093, 3.396, 0.09, 0.94, 9.2),
    ],
  ),
  wo(
    {
      ...fl,
      follow: Bi,
      clip: 'bow_combo_attack_03_all',
      label: 'Rising volley',
      style: 'flare',
      reaction: {
        lift: 0.73,
        push: 0.41,
      },
    },
    [
      ht(0.51, 0.78, 0.23, 0.76, 11.2),
      ht(1.093, 1.321, 0.34, 1.42, 11.2),
      ht(1.493, 1.692, 0.2, 1.51, 11.2),
      ht(2.393, 2.594, 1.02, 0.63, 11.2),
      ht(3.827, 4.146, 0.23, 1.43, 9.15),
    ],
    {
      height: 1.41,
    },
  ),
  wo(
    {
      ...ml,
      cast: Gi,
      clip: 'bow_combo_attack_04_all',
      label: 'Heavy pair',
      style: 'storm',
      reaction: {
        lift: 0.58,
        push: 0.47,
      },
    },
    [ht(1.36, 1.645, 2.42, 1.23, 9.15), ht(3.81, 4.16, 2.42, 0.04, 9.15)],
  ),
  wo(
    {
      ..._l,
      follow: Ui,
      clip: 'bow_combo_attack_05_all',
      label: 'Rapid fire',
      style: 'lance',
      reaction: {
        lift: 0.22,
        push: 0.8,
      },
    },
    [
      ht(0.21, 0.452, -0.1, 0.71, 9.75),
      ht(0.66, 0.831, 0.58, 1.32, 9.75),
      ht(0.867, 1.05, 1, 0.91, 9.75),
      ht(1.097, 1.31, -0.21, 1.42, 9.75),
      ht(1.46, 1.627, 0.71, 0.97, 9.75),
      ht(2.643, 2.799, -0.18, 1.3, 9.75),
    ],
  ),
  wo(
    {
      ...gl,
      follow: Oi,
      clip: 'bow_combo_attack_air_all',
      label: 'Air volley',
      style: 'volley',
      reaction: {
        lift: 0.09,
        push: 0.22,
      },
    },
    [
      ht(0.447, 0.739, 0.65, 1.23, 9.33),
      ht(1.06, 1.321, -0.26, 1.23, 9.33),
      ht(1.777, 2.01, 0.55, 1.23, 9.33),
      ht(2.627, 2.831, 0.91, 1.23, 9.33),
    ],
  ),
])
var mh = {}
defineGetters(mh, {
  details: () => Jl,
  icons: () => Nl,
  skills: () => fh,
  voice: () => hh,
})
function km(t, o, s, e, n, r, c, a) {
  if (n < 0 || n >= 0.86 || o.y >= 0.85) return
  let { tint: l, accent: i } = r,
    d = t.floor(o, 0.031),
    p = k(o.y, 0.85, 0.46) * c
  if ((t.light.disc(d, 0.78 * c, l, p * k(n, 0.37, 0), vt.flare), t.reduced)) return
  t.burst(d, n, i, 32, 3.48 * c, {
    axis: v,
    spread: 0.77,
    gravity: 8,
    size: 1.75 * p,
    seed: a * 41,
  })
  let h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v()
  for (let g = 0; g < 22; g++) {
    let b = 173 * a + 9 * g,
      w = g * 2.4 + I(b),
      y = n - 0.058 * I(b + 1),
      V = 0.26 + 0.51 * I(b + 2),
      S = p * M(y, 0, 0.045, V * 0.71, V)
    if (!S) continue
    let L = c * (0.08 + y * (1.19 + 2.17 * I(b + 3))),
      Z = 5.68 * y * (V - y),
      Q = (0.032 + 0.092 * I(b + 4) ** 2) * c
    h.set(Math.sin(w) * L, Z, Math.cos(w) * L).add(d)
    let j = w + y * (5 + 11 * I(b + 5)),
      P = Q * Math.cos(j),
      A = Q * Math.sin(j)
    ;(u.set(-P, -A, 0).add(h),
      f.set(A * 0.68, -P * 0.68, Q * 0.62).add(h),
      m.set(P, A, 0).add(h),
      _.set(-A * 0.62, P * 0.62, -Q * 0.45).add(h),
      t.veil.quad(u, f, m, _, l, S, T.silk, 0, 1, w),
      t.light.line(u, m, Q * 0.37, l, S * 0.78),
      t.light.line(f, m, Q * 0.14, i, S * 1.76))
  }
}
function vl(t, o, s, e, n, r, c, a, l) {
  let i = t.v().crossVectors(v, e.forward),
    d = r.crossWidth,
    p = s.dot(i) * 0.66,
    h = t.offset(e.forward, i, p).normalize(),
    u = s.y < 0 ? -1 : 1,
    f = l === 'flare' ? 0.054 : 0.024
  for (let m = 0; m < 2; m++) {
    let _ = n - m * f,
      g = M(_, -0.062, 0.014, 0.074, 0.32 + d * 0.29) * (t.reduced ? 0.32 : 0.91)
    if (!g) continue
    let b = (a + m) % 2 ? -1 : 1,
      w = m ? r.accent : r.tint,
      y = c * (0.27 + easeOutCubic((_ + 0.062) / 0.26)) * (m && l === 'slash' ? 0.63 : 1),
      V = t.offset(v, h, -b).normalize(),
      S = t.offset(h, v, b * (0.64 + d)).normalize(),
      L,
      Z
    for (let Q = 0; Q <= 36; Q++) {
      let j = Q / 36,
        P = Math.sin(j * Math.PI),
        A = 2 * j - 1,
        F = t
          .offset(o, S, A * y * u)
          .addScaledVector(V, A * A * d * 1.15 * y)
          .addScaledVector(i, A * A * 0.19 * y),
        H = t.offset(F, V, d * y * P)
      ;(Q &&
        (t.veil.quad(L, H, F, Z, w, g, T.silk, (Q - 1) / 36, j),
        t.line(Z, F, P * d * 0.084 * c, w, g * P * 1.55)),
        (L = H),
        (Z = F))
    }
  }
}
function yl(t, o, s, e, n, r, c) {
  let a = M(n, -0.064, 0.006, 0.092, 0.43)
  if (!a) return
  let { accent: l, tint: i } = r,
    d = t.v().subVectors(o, e.base).normalize(),
    p = e.base.distanceTo(o),
    h = t.offset(o, d, -0.79 * p),
    u = t.offset(o, d, 0.55 * c * easeOutCubic((n + 0.064) / 0.24))
  if ((t.light.line(h, u, 0.156 * c, i, a), t.light.line(h, u, 0.026 * c, l, a * 2.68), !t.reduced))
    for (let f = 0; f < 13; f++) {
      let m = n - 0.063 * I(f + 98),
        _ = M(m, 0, 0.036, 0.074, 0.367)
      if (!_) continue
      let g = (0.43 + 0.81 * I(f + 34)) * c,
        b = t.offset(o, d, -p * 0.64 * I(f)).addScaledVector(s, g * easeOutCubic(m / 0.42))
      b.y -= 1.95 * m * m
      let w = t.offset(b, s, -0.62 * g * (1 - m))
      t.light.line(b, w, 0.013 * c, f % 3 ? i : l, _ * 1.37)
    }
}
function xr(t, o, s) {
  let { fx: e, charge: n, power: r, windup: c, forward: a, index: l, tint: i, accent: d } = t
  if (!n) return
  let { tip: p, shield: h } = e.current
  for (let u of [-1, 1]) {
    let f = Jt(t, s * c + l * 1.57),
      m = u < 0 ? i : d
    ;(bt(
      t,
      n * 0.81,
      31,
      (_, g, b, w) => {
        let y = b * s + c
        ;(_.lerpVectors(p, h, b)
          .addScaledVector(f, u * o * w * Math.cos(y))
          .addScaledVector(a, u * o * w * Math.sin(y)),
          g
            .copy(_)
            .addScaledVector(v, -0.18 * w)
            .addScaledVector(f, -0.12 * u * w))
      },
      m,
      null,
    ),
      e.glint(u > 0 ? h : p, 0.118, m, n * r))
  }
}
function Rn(t, o, s) {
  return (e) => {
    let {
      age: n,
      frame: r,
      point: c,
      fx: a,
      swing: l,
      side: i,
      size: d,
      forward: p,
      last: h,
      tint: u,
      accent: f,
    } = e
    if ((xr(e, 0.51, t * 2), n <= 0 || n > 0.78)) return
    let m = Jt(e, t)
    for (let _ of [-1, 1]) {
      let g = _ < 0 ? r.tip : r.shield,
        b = _ < 0 ? u : f,
        w = a.offset(c, i, _ * s).addScaledVector(l, -0.79 * d),
        y = a.offset(c, m, -_ * 1.79 * d).addScaledVector(p, o),
        V = n - (_ < 0 ? 0.032 : 0)
      if ((io(e, g, w, y, V / 0.29, 0.26 * _, 0.96, b), h)) {
        let S = a.offset(y, v, s * _ * 0.46)
        io(e, y, S, a.offset(c, p, o * 1.29), (V - 0.236) / 0.31, 0.12, 0.76, b)
      }
    }
  }
}
var Hp = Rn(-0.66, 0.32, -1.56)
function Ml(t) {
  let { fx: o, point: s, frame: e, swing: n, age: r, size: c, index: a, tint: l, accent: i } = t
  ;(Hp(t),
    t.last &&
      vl(
        o,
        s,
        n,
        e,
        r,
        {
          crossWidth: 0.164,
          tint: l,
          accent: i,
        },
        c,
        a,
        'flare',
      ))
}
function E1(t, o, s) {
  return (e) => {
    let { fx: n, age: r, power: c, frame: a, point: l, tint: i, accent: d, size: p, last: h } = e
    xr(e, s * 0.39, t)
    let u = M(r, -0.042, 0.058, 0.226, 0.68)
    if (!u) return
    let f = easeOutCubic((r + 0.042) / 0.57)
    for (let m of [-1, 1]) {
      let _ = m < 0 ? i : d,
        g = m < 0 ? a.tip : a.shield,
        b = n.v().lerpVectors(g, l, 0.43)
      for (let w = 0; w < (h ? 4 : 2); w++) {
        let y = n.v()
        ;(bt(
          e,
          u * 0.79,
          34,
          (V, S, L, Z) => {
            let Q = w * 0.29 + t * (L - 0.41 * f),
              j = s * p * f * (1 - 0.13 * w) * L
            ;(V.set(m * j * Math.cos(Q), o * j * L + Z * 0.16 * w, j * Math.sin(Q)).add(b),
              S.copy(V)
                .lerp(b, 0.23 * Z)
                .addScaledVector(v, -0.24 * Z),
              L === 1 && y.copy(V))
          },
          _,
          w ? null : d,
        ),
          n.glint(y, 0.092 * p, _, c * u))
      }
    }
  }
}
function Fn(t, o, s) {
  return (e) => {
    let { age: n, fx: r, power: c, frame: a, last: l, side: i, size: d, tint: p, accent: h } = e
    xr(e, s * 0.53, 1.26 + o)
    let u = easeOutCubic(n / 0.54),
      f = M(n, 0, 0.06, 0.147, 0.72)
    if (!f) return
    let m = l ? 11 : 5
    for (let _ = 0; _ < m; _++) {
      let g = _ / m,
        b = t + g * TAU,
        w = Jt(e, b),
        y = r.v().lerpVectors(a.tip, a.shield, g),
        V = r.offset(y, w, u * s * d).addScaledVector(e.forward, u * o),
        S = r.offset(i, v, Math.sin(b + u * 0.62)).normalize(),
        L = r.offset(V, w, -d * 0.72 * f)
      ;(ss(e, V, w, S, 0.49 * d, 0.12, f, _ % 2 ? p : h), r.light.line(L, V, 0.042, _ % 2 ? h : p, f * c))
    }
  }
}
function kl(t) {
  let { fx: o, forward: s, frame: e, side: n, age: r, tint: c, accent: a, charge: l } = t,
    i = o.offset(e.root, v, 1.52)
  for (let d of [-1, 1]) {
    let p = d < 0 ? o.current.tip : o.current.shield,
      h = d < 0 ? c : a,
      u = o.offset(p, v, -0.93).addScaledVector(n, d * 0.63)
    ;(io(t, p, u, i, (r + 0.43) / 0.41, d * 0.24, 0.64 + 0.36 * l, h),
      bt(
        t,
        l * 0.91,
        39,
        (f, m, _, g) => {
          let b = Math.sin(31 * _ - 17 * r) * Math.cos(13 * _ + 4 * r)
          ;(f
            .lerpVectors(p, i, _)
            .addScaledVector(v, (0.66 + 0.31 * b) * g)
            .addScaledVector(s, -0.42 * g),
            m.copy(f).addScaledVector(v, -(0.22 + 0.17 * b) * g))
        },
        h,
        d < 0 ? a : c,
      ))
    for (let f = 0; f < 3; f++) {
      let m = o.offset(i, n, d * (1.24 + f * 0.47)).addScaledVector(v, 1.23 - f * 1.17),
        _ = o.offset(i, s, 2.48 - f * 0.14).addScaledVector(v, 0.64 - 0.64 * f)
      io(t, i, m, _, (r + 0.062 - f * 0.043) / 0.35, d * 0.31, 0.93, h)
    }
  }
}
function Vl(t) {
  let { fx: o, forward: s, frame: e, side: n, age: r, tint: c, accent: a, power: l, windup: i } = t,
    d = M(r, -0.41, -0.105, 0.19, 0.52)
  if (!d) return
  let p = k(r, 0.045, 0.38),
    h = o.offset(e.root, v, 1.38).addScaledVector(s, -0.42)
  for (let u of [-1, 1]) {
    let f = u < 0 ? c : a,
      m = u < 0 ? o.current.tip : o.current.shield,
      _ = Jt(t, 1.57 - u * (0.23 + 0.77 * i + 0.36 * p)),
      g = o.v().crossVectors(_, s),
      b = o.offset(h, n, u * (1.31 * (1 - i) + 0.91 * p)),
      w = 0.7 + 1.12 * i,
      y = o.offset(b, _, w)
    ;(o.veil.plane(b, g, _.negate(), 0.47, w, f, d * l, T.blade, r),
      o.glint(y, 0.24, f, d * l),
      io(t, y, o.offset(y, v, 0.74), m, (r + 0.08) / 0.39, 0.19 * u, 0.82, f))
  }
}
function Sl(t) {
  let { fx: o, side: s, frame: e, forward: n, age: r, tint: c, accent: a, power: l, windup: i } = t,
    d = o.offset(e.root, v, 1.41).addScaledVector(n, -0.24)
  for (let p of [-1, 1]) {
    let h = p < 0 ? c : a,
      u = p < 0 ? a : c
    for (let f = 0; f < 7; f++) {
      let m = r - f * 0.014,
        _ = M(m, -0.39, -0.04, 0.14, 0.49)
      if (!_) continue
      let g = k(m, -0.1, 0.17),
        b = (0.84 + 0.47 * i + 1.08 * g) * (1 - 0.066 * f),
        w = 1.42 - 0.91 * g - 0.204 * f - 0.43 * k(m, 0.16, 0.43),
        y = o
          .offset(d, s, p * Math.cos(w) * b)
          .addScaledVector(v, Math.sin(w) * b)
          .addScaledVector(n, -0.17 * f)
      ;(bt(
        t,
        _ * 0.81,
        23,
        (V, S, L, Z) => {
          ;(V.lerpVectors(d, y, L)
            .addScaledVector(v, Z * (0.24 - f * 0.062))
            .addScaledVector(n, -0.46 * Z),
            S.copy(V)
              .addScaledVector(v, -0.28 * Z)
              .addScaledVector(s, -p * 0.14 * Z))
        },
        h,
        u,
      ),
        o.glint(y, 0.096, u, _ * l))
    }
  }
}
var tc = [
    [0.38, 0.081, 1],
    [0.054, 0.82, 1],
  ],
  oc = [
    [0.23, 0.16, 1],
    [0.09, 1, 0.77],
  ],
  Ll = [
    [0.51, 0.052, 0.96],
    [1, 0.17, 0.54],
  ],
  zl = [
    [0.87, 0.082, 0.57],
    [0.21, 0.74, 1],
  ],
  sc = [
    [0.012, 0.79, 0.69],
    [0.6, 0.41, 1],
  ]
function Uo(t, o, s, e = 0) {
  return (n) => {
    let { age: r, point: c, size: a, forward: l, tint: i, accent: d, fx: p } = n,
      h = easeOutCubic((r + 0.06) / 0.56)
    for (let u = 0; u < t; u++) {
      let f = M(r - u * 0.041, -0.051, 0.067, 0.163, 0.62)
      if (f)
        for (let m of [-1, 1]) {
          let _ = o - 0.49 * u + e * h,
            g = Jt(n, m < 0 ? Math.PI - _ : _),
            b = Jt(n, Math.PI / 2 + m * _),
            w = (0.28 + h) * a * s * (1 - u * 0.13),
            y = m < 0 ? i : d,
            V = m < 0 ? d : i
          bt(
            n,
            f * 0.79,
            32,
            (S, L, Z, Q) => {
              ;(S.copy(c)
                .addScaledVector(g, w * (Z + 0.15 * h))
                .addScaledVector(b, w * (0.35 * Z ** 3 - Q * 0.26))
                .addScaledVector(l, w * (Q * 0.38 - 0.41 * Z)),
                L.copy(S)
                  .addScaledVector(b, -0.29 * Q * w)
                  .addScaledVector(l, -0.18 * w * Q))
            },
            y,
            V,
          )
        }
    }
  }
}
function Y1(t, o, s, e) {
  return (n) => {
    let { age: r, fx: c, point: a, size: l, tint: i, accent: d, forward: p, side: h } = n,
      u = M(r, -0.046, 0.078, 0.17, 0.68)
    if (!u) return
    let f = easeOutCubic((r + 0.046) / 0.69),
      m = t === 'up',
      _ = m ? v : p,
      g = m ? p : v,
      b = l * o * f,
      w = f * (c.reduced ? 0.31 : 2.71)
    for (let y = 0; y < 2; y++) {
      let V = y * Math.PI + w
      bt(
        n,
        u * 0.82,
        53,
        (S, L, Z, Q) => {
          let j = V + e * Z,
            P = s * l * f * (0.22 + Q)
          ;(S.copy(a)
            .addScaledVector(_, (Z - 0.14) * b)
            .addScaledVector(h, P * Math.cos(j))
            .addScaledVector(g, P * Math.sin(j)),
            L.copy(S)
              .addScaledVector(_, -0.22 * b * Q)
              .addScaledVector(g, -0.14 * P * Math.sin(j) * Q))
        },
        y ? i : d,
        y ? d : i,
      )
    }
  }
}
function Ve(t, o, s) {
  return (e) => {
    let { age: n, point: r, size: c, fx: a, tint: l, accent: i } = e,
      d = M(n, -0.071, 0.038, 0.17, 0.6)
    if (!d) return
    let p = easeOutCubic((n + 0.073) / 0.62),
      h = a.offset(r, v, -0.47 * o * c * p)
    for (let u = 0; u < 2; u++) {
      let f = u ? -1 : 1,
        m = f * p * s * (a.reduced ? 0.27 : 1)
      ue(e, h, c * t * p, m + u * Math.PI, f * 4.12, o * c * p, 0.33 * c, d * 0.74, u ? l : i)
    }
  }
}
function ec(t) {
  let { age: o, fx: s, tint: e, accent: n, power: r, size: c } = t,
    a = M(o, -0.41, -0.077, 0.131, 0.56)
  if (!a) return
  let l = k(o, -0.42, 0.12),
    { shield: i, tip: d, root: p } = s.current,
    h = s.offset(p, v, 0.92)
  for (let u = 0; u < 2; u++) {
    let f = u ? d : i,
      m = u ? e : n,
      _ = s.offset(h, v, -0.67 + l),
      g = Jt(t, u ? 0.41 : 2.73)
    ;(bt(
      t,
      a * 0.92,
      40,
      (b, w, y, V) => {
        let S = y * TAU + l * 3.27
        ;(b
          .lerpVectors(_, f, y)
          .addScaledVector(g, 0.52 * c * V)
          .addScaledVector(v, Math.cos(S) * 0.28 * V)
          .addScaledVector(t.forward, Math.sin(S) * 0.37 * V),
          w
            .copy(b)
            .addScaledVector(g, -0.16 * V)
            .addScaledVector(v, -0.17 * V))
      },
      m,
    ),
      s.glint(f, c * 0.29, m, a * r),
      s.arc(f, t.forward, (0.32 - 0.19 * l) * c, u * Math.PI + l * 3, 5.12, 0.028, m, a * r * 1.74, 26))
  }
}
function Bp(t) {
  let { age: o, fx: s, frame: e, side: n, tint: r, accent: c, size: a, forward: l, power: i } = t,
    d = s.offset(e.root, v, 1.56)
  for (let p = 0; p < 4; p++) {
    let h = o - p * 0.103,
      u = M(h, 0, 0.068, 0.17, 0.69)
    if (!u) continue
    let f = easeOutCubic(h / 0.67),
      m = s.offset(d, l, f * a * (1.72 - p * 0.29)),
      _ = (0.14 + f) * a * (1.24 - 0.12 * p)
    for (let g = 0; g < 2; g++) {
      let b = Math.PI * g + 0.17 + f,
        w = (p + g) % 2 ? r : c
      s.arc(m, l, _, b, 2.82, 0.033, w, u * i * 1.72, 32)
      let y = s.offset(m, n, _ * Math.cos(b)).addScaledVector(v, _ * Math.sin(b))
      s.glint(y, 0.083 * a, w, u * i)
    }
  }
}
var ke = Uo(1, 0.13, 1.06, 0.33),
  Es = Uo(1, 0.37, 1.18, -0.56),
  Zl = Y1('up', 1.53, 0.43, 7.72),
  Dn = Y1('forward', 1.95, 0.34, -6.68),
  Hn = Ve(1.34, 0.68, 3.12),
  nc = Ve(1.69, 0.14, -3.76),
  vo = {
    airFlurry: tt(
      oc,
      E1(3.43, -0.56, 1.76),
      Es,
      Hn,
      ke,
      at(Ve(1.64, -1.31, 4.91), kt(0.045, Uo(2, -0.09, 1.24))),
    ),
    battleCry: tt(Ll, kl, Bp),
    powerBoost: tt(tc, Vl, ec),
    airBoost: tt(sc, Sl, kt(0.14, Uo(2, 0.04, 1.65, -0.54))),
    crossingBlades: tt(oc, Rn(0.19, 0.74, 1.79), Dn, Es, at(Uo(2, -0.18, 1.62, 0.68), kt(0.137, nc))),
    twinFlurry: tt(zl, Fn(0.31, 0.88, 1.91), ke, Es, Hn, Dn, ke, at(Uo(3, 0.89, 1.42, 0.23), Zl)),
    doubleSweep: tt(
      sc,
      Rn(2.84, 1.66, -1.14),
      nc,
      Es,
      ke,
      at(Ve(2.07, 0.19, 3.65), kt(0.112, Y1('forward', 2.58, 0.36, 8.67))),
    ),
    turningCuts: tt(
      tc,
      E1(-3.17, 0.63, 2.03),
      Hn,
      ke,
      Es,
      Zl,
      nc,
      at(Ve(1.74, 1.64, 5.23), kt(0.13, Uo(2, 0.46, 1.42, -0.71))),
    ),
    crossCut: tt(tc, Ml, Es, ke, Dn, at(Ve(1.68, -0.94, -4.13), kt(0.071, Uo(1, 0.14, 1.75)))),
    quickPair: tt(sc, Fn(0.12, 2.33, 0.71), ke, at(Y1('forward', 2.87, 0.25, 8.51), kt(0.05, Es))),
    pairedSweep: tt(
      zl,
      E1(-2.39, 0.03, 2.08),
      at(ec, Uo(2, 0.18, 1.74, 0.11), kt(0.11, ao(0.41, 2.08, 0.28))),
    ),
    twinRush: tt(
      oc,
      Fn(2.12, 0.49, 1.72),
      Dn,
      Hn,
      Es,
      at(Uo(3, 0.57, 1.47, -0.16), kt(0.075, Ve(1.74, 1.21, -3.72))),
    ),
    risingBlades: tt(
      Ll,
      E1(3.69, 1.1, 1.99),
      at(ec, bs(1.81, 0.21, -1), Y1('up', 2.77, 0.77, 9.79), kt(0.091, Uo(2, 0.53, 1.34, 0.46))),
    ),
  }
var Oo = [0.448, 0.084, 1],
  Ys = [0.022, 0.754, 1],
  Gn = [0.658, 0.959, 1],
  ql = [1, 0.58, 0.148],
  Ls = [0.224, 0.387, 0.57, 0.768],
  Gp = [0.08, 0.54, 0.02, 0.38],
  jl = Ls.at(-1),
  rc = 0.728
function Pl(t, o, s) {
  return s.copy(t.shield).addScaledVector(t.normal, -Gp[o] * t.tip.distanceTo(t.base))
}
function Up(t, o) {
  let s = t.sample(Ls[o])
  return Pl(s, o, s.shield.clone())
}
function Bn(t, o, s, e, n, r) {
  let c = Math.max(o, t.t - e),
    a = Math.min(s, t.t)
  if (a <= c) return
  let l = n ? Ys : Oo,
    i = r * k(t.t, o, o + 0.062) * k(t.t, s + e, s),
    d = n ? t.current.shield : t.current.tip,
    p = k(t.t, s + 0.033, s)
  if ((t.glint(d, 0.157, l, i * p * 1.38), t.reduced)) return
  let h = t.at(c),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v(),
    b = t.v(),
    w = t.v(),
    y = t.v(),
    V = Math.ceil((a - c) * 401)
  for (let S = 0; S <= V; S++) {
    let L = S / V
    ;(t.track.sample(c + L * (a - c), h),
      f.copy(n ? h.shield : h.tip),
      n ? u.copy(f).addScaledVector(h.normal, -h.tip.distanceTo(h.base)) : u.copy(h.base))
    let Z = Math.sin(Math.PI * L),
      Q = k(L, 0, 0.47) * k(L, 1, 0.827)
    if ((g.lerpVectors(f, u, 0.89 * Q), b.lerpVectors(f, u, -0.175 * Z), w.lerpVectors(f, u, -0.29 * Z), S)) {
      let j = i * Z
      ;(t.veil.ribbon(m, g, b, _, l, 0.89 * i, (S - 1) / V, L),
        t.line(_, b, 0.033 * Z, l, 1.2 * j),
        t.line(y, w, 0.009 * Z, Gn, 0.87 * j))
    }
    ;(y.copy(w), m.copy(g), _.copy(b))
  }
}
function Op(t, o, s, e, n) {
  if (t.reduced) return
  let r = M(e, -0.041, 0.014, 0.041, 0.219)
  if (!r) return
  let c = t.v().crossVectors(s, v).normalize(),
    a = [0.96, 1.18, 1.32][n] * (0.72 + 0.28 * easeOutCubic(e / 0.179)),
    l = k(e, 0.043, 0.206),
    i = k(e, -0.051, 0.054)
  ct(
    t,
    n === 1 ? Oo : Ys,
    r * 1.49,
    0.116,
    (p, h) => {
      let u = (l + h * (i - l)) * 2 - 1
      ;(p
        .copy(o)
        .addScaledVector(s, a * u)
        .addScaledVector(c, a * (0.08 + 0.42 * n) * u * u),
        (p.y += (0.21 - 0.14 * n) * u * u))
    },
    24,
  )
}
function Tl(t, o, s, e, n) {
  if (n === Ls.length - 1) return Wp(t, o, e)
  let r = Ls[n],
    c = t
      .point(r + 0.021, 'shield')
      .sub(t.point(r - 0.021, 'shield'))
      .normalize(),
    a = n === 1 ? Oo : Ys
  if (
    (Op(t, o, c, e, n),
    t.flash(o, e, (0.59 + 0.071 * n) * k(e, 0.18, 0.02), Gn),
    t.burst(o, e, a, 34, 8.67, {
      axis: c,
      spread: 0.74,
      life: 0.338,
      seed: 37 * n,
    }),
    t.burst(o, e, ql, 15, 6.16, {
      lift: 0.67,
      life: 0.269,
      seed: 161 + n,
    }),
    n === 1 && t.wave(t.floor(o), e, 1.22, 0.32, Oo, 0.74),
    n === 2 && !t.reduced)
  ) {
    let l = M(e, -0.033, 0.033, 0.109, 0.229)
    if (!l) return
    for (let i of [-1, 1]) {
      let d = i < 0 ? t.current.tip : t.current.shield,
        p = t.offset(s.root, s.forward, 1.46)
      ;((p.x += i * 1.04),
        (p.y += 0.87),
        ct(
          t,
          i < 0 ? Oo : Ys,
          l,
          0.104,
          (h, u) => {
            ;(h.lerpVectors(o, d, u), h.lerp(p, 2 * u * (1 - u)))
          },
          24,
        ))
    }
  }
}
function Ql(t, o, s, e, n) {
  let r = s < 0 ? rc - jl : 0,
    c = M(n, r - 0.039, 0.008, 0.093, 0.438)
  if (!c) return
  let a = k(n, r - 0.054, 0.054),
    l = k(n, 0.077, 0.411),
    i = 0.47 + 0.53 * easeOutCubic((n + 0.042) / 0.194),
    d = easeOutCubic(n / 0.459),
    p = t.v(0.655, 0, 0.756),
    h = t.v(-0.756, 0, 0.655),
    u = (y, V) => {
      let S = 2 * (l + V * (a - l)) - 1,
        L = s * S * (1.89 + 0.31 * d)
      ;(y
        .copy(o)
        .addScaledVector(p, L * i)
        .addScaledVector(h, (0.62 * S * S + 0.047 * s) * i),
        (y.z += 0.97 * d),
        (y.y += (-1.38 * S + 0.19 * S * S) * i + 0.22 * d))
    },
    f = (0.092 + 0.158 * i) * (1 - l)
  ct(t, e, 1.64 * c, f, u, 39)
  let m = t.v(),
    _ = t.v(),
    g = t.v(),
    b = t.v()
  ;(u(m, 0), g.copy(m))
  for (let y = 1; y <= 35; y++) {
    let V = y / 35,
      S = Math.sin(Math.PI * V)
    ;(u(_, V),
      b.copy(_).addScaledVector(p, -0.21 * s * S),
      (b.y -= 0.119 * S),
      t.line(m, _, f * 0.29 * S, e, c * 2.12),
      t.line(m, _, f * 0.091 * S, Gn, c * 1.96),
      t.line(g, b, 0.013 * S, e, c * 1.34),
      g.copy(b),
      m.copy(_))
  }
  if ((t.glint(_, 0.251 * (1 - l), e, c), n <= 0)) return
  let w = t.v()
  for (let y = 0; y < 17; y++) {
    let V = 93 * s + 11 * y,
      S = I(V),
      L = 0.044 * I(V + 4),
      Z = clampRef((n - L) / (0.23 + 0.17 * I(V + 1))),
      Q = M(Z, 0, 0.146, 0.34, 1) * c
    Q &&
      (u(m, S),
      w
        .copy(p)
        .multiplyScalar(s * (S - 0.52))
        .addScaledVector(h, I(V + 2) - 0.45),
      (w.y = 0.73 * (I(V + 3) - 0.52)),
      w.normalize(),
      m.addScaledVector(w, 0.81 * Z),
      (m.y -= 1.36 * Z * Z),
      St(t, m, w, 0.227 * Q, 0.041 * Q, e, Q))
  }
}
function Wp(t, o, s) {
  if (s < -0.095 || s > 0.519) return
  if (t.reduced) {
    let r = M(s, -0.041, 0.032, 0.087, 0.308) * 0.57
    for (let c of [-1, 1]) {
      let a = t.v(0.57 * c, 0.73, 0.66 * c)
      t.line(t.offset(o, a, -0.81), t.offset(o, a, 0.81), 0.059, c < 0 ? Oo : Ys, r)
    }
  } else (Ql(t, o, -1, Oo, s), Ql(t, o, 1, Ys, s))
  ;(t.flash(o, s, 0.98, Gn),
    t.burst(o, s, ql, 32, 8.74, {
      lift: 0.38,
      gravity: 12,
      life: 0.51,
    }))
  let e = t.floor(t.point(rc + 0.032, 'tip')),
    n = s + jl - rc - 0.032
  ;(t.burst(e, n, Oo, 46, 7.2, {
    axis: t.v(0.34, 0.29, 0.89),
    life: 0.326,
    gravity: 16,
  }),
    t.wave(e, n, 1.82, 0.318, Oo, 0.71),
    t.mist(e, n * 2.9, 1.37, [0.113, 0.113, 0.35], 7))
  for (let r of [-1, 1]) {
    let c = r < 0 ? Oo : Ys,
      a = t.v(0.78 * r, 0.25, 0.83)
    t.burst(o, s, c, 58, 11.4, {
      axis: a,
      life: 0.512,
      spread: 0.66,
      gravity: 13,
      seed: 14 + r,
    })
  }
}
function Ep(t) {
  ;(Bn(t, 0.062, 0.527, 0.109, !1, 0.83),
    Bn(t, 0.084, 0.549, 0.107, !0, 0.86),
    Bn(t, 0.638, 0.764, 0.119, !1, 1.09),
    Bn(t, 0.659, 0.808, 0.138, !0, 1.04))
  for (let o = 0; o < Ls.length; o++) {
    let s = t.t - Ls[o]
    if (o < 3 && (s < -0.056 || s > 0.391)) continue
    let e = t.at(Ls[o]),
      n = Pl(e, o, t.v())
    Tl(t, n, e, s, o)
  }
}
var Il = {
  style: 'flare',
  tint: Oo,
  accent: Ys,
  hits: Ls,
  contacts: Ls,
  beats: ['slash', 'flare', 'slash', 'flare'],
  targetAnchors: ['shield', 'shield', 'shield', 'shield'],
  reaction: {
    lift: 0.47,
    push: 1.39,
  },
  view: {
    turn: -1.72,
    pitch: 0.137,
    distance: 1.35,
    lead: 0.35,
  },
  impactPoint: Up,
  impact: Tl,
  draw: Ep,
}
var Le = [0.86, 0.96, 1],
  Wo = [0.012, 0.71, 1],
  ze = [0.61, 0.074, 1],
  Fo = [1, 0.61, 0.17],
  Yp = [0.013, 0.12, 1],
  Kp = [0.24, 0.017, 1]
function Se(t, o, s, e, n, r, c, a, l, i = 20) {
  if (a < 0.004) return
  let d = t.v().subVectors(s, o).cross(e).normalize(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v()
  for (let m = 0; m <= i; m++) {
    let _ = m / i,
      g = Math.sin(Math.PI * _),
      b = r * g ** 0.78 * (1.31 - 0.66 * _),
      w = n * g * (0.69 + 0.72 * _)
    ;(u
      .lerpVectors(o, s, _)
      .addScaledVector(d, w - b)
      .addScaledVector(e, r * g * 0.45),
      f.copy(u).addScaledVector(d, b * 2),
      m && t.veil.quad(p, u, f, h, c, a, T.feather, (m - 1) / i, _, l),
      p.copy(u),
      h.copy(f))
  }
}
function Jp(t, o, s, e, n, r, c, a, l) {
  let i = t.offset(e, o, 0.71 * r).addScaledVector(v, r * (0.93 + 0.14 * c)),
    d = t.offset(i, o, 0.88 * r).addScaledVector(v, 0.21 * r),
    p = t.offset(d, o, 1.29 * r).addScaledVector(v, r * (0.85 + 0.42 * c)),
    h = t.v().lerpVectors(i, d, 0.28)
  ;(ct(t, l, a, 0.141 * r, (u, f) => {
    ;(u.lerpVectors(e, p, f).lerp(h, 2 * f * (1 - f)), (u.y += r * 0.21 * Math.sin(f * 6.28)))
  }),
    t.glint(i, 0.135, Fo, a),
    t.glint(p, 0.23, l, a))
  for (let u = 0; u < 6; u++) {
    let f = u / 5,
      m = t
        .v()
        .lerpVectors(e, i, 0.22 + 0.68 * f)
        .addScaledVector(s, 0.12),
      _ = t.offset(m, o, (0.46 + 0.72 * f) * r).addScaledVector(v, r * (0.77 * f - 0.43))
    Se(t, m, _, s, n * 0.14 * r, 0.149 * r, u === 3 ? Fo : l, a * 0.82, 1.4 - f, 14)
  }
}
function cc(t, o, s, e) {
  let n = t.t,
    r = s > 0 ? 0.17 : 0,
    c = k(n, 0.14 + r, 0.63 + r),
    a = k(e, -0.116, 0.05),
    l = M(n, 0.11 + r, 0.39 + r, 1.427, 1.63)
  if (!l) return
  let i = s < 0 ? Wo : ze,
    d = s < 0 ? Yp : Kp,
    p = M(e, -0.52, -0.17, -0.101, 0.018),
    h = 0.46 * Math.cos((n - 0.52) * 10.1) + 0.86 * p,
    u = M(n, 0.39, 0.61, 1.125, 1.239),
    f = u * Math.cos(13.8 * n - 1.3) * s,
    m = t.v(-0.49, 0.04, 0.87).normalize(),
    _ = t.offset(t.current.chest, m, -0.19),
    g = t.offset(t.current.root, v, 1.31).addScaledVector(m, -0.54),
    b = t.v().lerpVectors(_, g, 0.72 * u),
    w = t.v(m.z * s, 0, -m.x * s),
    y = (0.34 + 0.436 * c + 0.249 * p - 0.101 * u) * (1 - 0.23 * a),
    V = s < 0 ? t.current.tip : t.current.shield,
    S = l * (t.reduced ? 0.44 : 0.98 - 0.24 * u),
    L = M(n, 0.12 + r, 0.28 + r, 0.4 + r, 0.78 + r)
  L &&
    ct(t, i, S * L, 0.088, (j, P) => {
      j.lerpVectors(_, V, P).addScaledVector(w, 0.47 * Math.sin(P * Math.PI))
    })
  let Z = t.reduced ? 6 : 11
  for (let j = Z - 1; j >= 0; j--) {
    let P = j / (Z - 1),
      A = k(n, 0.12 + r + 0.19 * P, 0.54 + r + 0.26 * P),
      F = k(e, -0.127 + 0.047 * P, 0.041 + 0.037 * P),
      H = y * (0.32 + 0.68 * A),
      G = t
        .offset(_, w, (0.94 - 0.86 * P) * y)
        .lerp(b, 0.38 * u)
        .addScaledVector(v, (0.87 - 1.18 * P) * y)
        .addScaledVector(m, -0.24 * P),
      J = t
        .offset(b, w, (2.89 + 0.41 * Math.sin(Math.PI * P) - 1.36 * P ** 2) * H)
        .addScaledVector(v, (1.98 - 3.28 * P + h * (0.61 - 0.33 * P) + f * (0.84 - 0.4 * P)) * H)
        .addScaledVector(
          m,
          -0.43 * P + 0.17 * Math.sin(5 * n + P * 3) - u * (0.39 + 0.49 * Math.sin(n * 17.67 - P * 1.7)),
        ),
      rt = (1 - 0.4 * P) * (1.54 + 0.62 * a),
      Pt = t.v(-0.66 * s, -0.72 + 0.55 * P, -0.75 * s).normalize(),
      It = t.offset(o, Pt, rt)
    ;(G.lerp(o, F), J.lerp(It, F))
    let qt = S * (0.17 + 0.83 * A),
      To = j % 3 === 1 ? d : i,
      Bs = s * (0.36 - 0.63 * P + 0.063 * Math.sin(n * 9 + P * 4)) * y
    if (
      (Se(t, G, J, m, Bs, (0.242 - 0.059 * P) * y, To, qt * 1.05, 1.56 * c - 0.47 + 0.34 * p - 0.38 * P),
      !t.reduced && j % 2 === 0)
    ) {
      t.glint(J, j ? 0.103 : 0.211, i, qt)
      let xo = t.offset(J, w, 0.054)
      xo.y += 0.13 - P * 0.19
      let vr = t.offset(xo, w, 0.16 + 0.16 * p).addScaledVector(v, (0.23 - 0.41 * P) * y)
      Se(t, xo, vr, m, 0.012 * s, 0.047, Fo, qt, 0.41, 8)
    }
  }
  if (t.reduced) return
  let Q = S * (1 - k(e, -0.119, 0.012))
  if ((Jp(t, w, m, _, s, y, h + f, Q * (1 - u), i), u)) {
    let j = t.offset(b, w, y * 1.62)
    ;((j.y += y * (0.72 + f)),
      Se(t, _, j, m, s * 0.29, 0.135, i, Q * u, c),
      ct(t, Fo, u * Q, 0.052, (P, A) => {
        P.lerpVectors(j, _, A).addScaledVector(v, 0.31 * Math.sin(A * Math.PI))
      }))
  }
}
function Cl(t, o, s) {
  let e = t.floor(o)
  if ((t.wave(e, s, 1.46, 0.42, Wo), t.reduced || s < 0 || s > 0.51)) return
  let n = t.v(-0.51, 0, 0.86),
    r = (c, a, l) => {
      let i = a + l * 2.51,
        d = (0.55 + 0.29 * Math.sin(a * 7)) * (1 - 0.68 * l)
      ;(c.lerpVectors(e, o, l), (c.x += Math.cos(i) * d), (c.z += Math.sin(i) * d))
    }
  for (let c = 0; c < 12; c++) {
    let a = s - I(c + 31) * 0.087,
      l = M(a, 0, 0.086, 0.212, 0.414)
    if (!l) continue
    let i = (c * TAU) / 12,
      d = t.v(),
      p = t.v(),
      h = k(a, 0, 0.375)
    ;(r(d, i, h),
      r(p, i, Math.max(0, h - 0.23)),
      Se(t, p, d, n, 0.044, 0.056, c % 3 ? Wo : Fo, l, h, 10),
      t.glint(d, 0.077, Le, l))
  }
}
function Al(t, o, s) {
  if (!(t.reduced || s < 0 || s > 0.24))
    for (let e = 0; e < 18; e++) {
      let n = (e * TAU) / 18,
        r = t.v(Math.cos(n), 0, Math.sin(n)),
        c = s - I(e + 9) * 0.033,
        a = M(c, 0, 0.043, 0.09, 0.208)
      if (!a) continue
      let l = easeOutCubic(c / 0.23),
        i = (0.96 + 1.46 * I(e + 71)) * l,
        d = t.offset(o, r, i).addScaledVector(v, (0.18 + I(e) * 0.74) * Math.sin(l * Math.PI)),
        p = t.offset(o, r, i * (0.22 + 0.53 * l)),
        h = t.v().crossVectors(r, v)
      ;(Se(t, p, d, h, -0.16 * (1 - l), 0.097, e % 2 ? Wo : ze, a, 1 - l, 12),
        t.glint(d, 0.119, e % 4 ? Le : Fo, a))
    }
}
function Rl(t, o, s, e, n) {
  if (!(s <= 0 || s > 0.51 || t.reduced))
    for (let r = 0; r < 28; r++) {
      let c = r % 2 ? -1 : 1,
        a = s - I(r * 19) * 0.061,
        l = M(a, 0, 0.053, 0.12, 0.32 + 0.17 * I(r + 3))
      if (!l) continue
      let i = easeOutCubic(a / 0.53),
        d = (r % 4 < 2 ? 0.83 : -0.83) + 0.77 * (I(r + 29) - 0.5),
        p = 1.96 + 1.71 * I(r + 31),
        h = t
          .v()
          .copy(e)
          .multiplyScalar(c * Math.cos(d))
          .addScaledVector(v, Math.sin(d))
          .addScaledVector(n, I(r + 59) - 0.5),
        u = t.offset(o, h, 0.36 + p * i)
      u.y += a * (1.4 - 6.94 * a)
      let f = 0.37 + 0.59 * I(r + 13),
        m = t.offset(u, h, -f).addScaledVector(v, a * (1.19 + 0.73 * Math.sin(7 * r))),
        _ = r % 7 ? (c > 0 ? Wo : ze) : Fo
      ;(Se(t, m, u, n, c * 0.133 * Math.sin(r + 6 * a), 0.106 * f, _, l, i, 12), t.glint(u, 0.067, _, l))
    }
}
var Do = [0.362, 0.703, 1.096, 1.52],
  n1 = Do.at(-1),
  Un = 0.255,
  ac = 1.29
function lc(t, o, s) {
  return o === 3 ? s.lerpVectors(t.tip, t.shield, 0.5) : s.copy(o === 2 ? t.shield : t.tip)
}
function Fl(t, o) {
  let s = t.sample(Do[o])
  return lc(s, o, s.tip.clone())
}
function Dl(t) {
  return t.set(t.x - 0.45, 0.025, t.z + 0.72)
}
function Xp(t) {
  let o = Do.map((c, a) => Fl(t, a)),
    s = o[0],
    e = o.at(-1),
    n = Dl(e.clone()),
    r = createActor(112, 'hero', s.x, s.z, Math.PI)
  return (
    (r.tumbling = !0),
    (c, a) => {
      let l = c.clock,
        i = Do.findLastIndex((h) => h <= l),
        d = l - Do[Math.max(0, i)],
        p = a ? 0.25 : 1
      if (((r.yaw = Math.PI), i < 0))
        ((r.x = s.x), (r.y = (s.y - ac) * k(l, 0.072, Do[0])), (r.z = s.z), setClip(r, 'idle_combat', l, !0))
      else if (i < 3) {
        let h = o[i],
          u = o[i + 1],
          f = k(l, Do[i], Do[i + 1]),
          m = Math.sin(Math.PI * f) * p,
          _ = (i === 1 ? 0.43 : -0.53) * m
        ;((r.yaw += (i === 1 ? -0.62 : 0.62) * m),
          (r.x = lerp(h.x, u.x, f) + m * (i % 2 ? 0.21 : -0.21)),
          (r.y = lerp(h.y, u.y, f) - ac + m * 0.32 + _ * 0.8),
          (r.z = lerp(h.z, u.z, f) + 0.19 * m),
          setClip(r, 'hit_combat_f', d + 0.04, !1, _))
      } else {
        let h = clampRef(d / Un),
          u = k(h, 0, 0.97) * p,
          f = M(d, Un, 0.301, 0.305, 0.394) * p,
          m = 1.59 * u + 0.115 * f
        ;((r.yaw -= 0.42 * u),
          (r.x = lerp(e.x, n.x, h)),
          (r.z = lerp(e.z, n.z, h)),
          (r.y = lerp(e.y - ac, -0.71 * p, h * h) + m * 0.8 + f * 0.11),
          setClip(r, 'hit_combat_f', d + 0.04, !1, m))
      }
      ;((r.opacity = 0.306 * M(l, 0, 0.17, 1.818, 2.01)),
        (r.flash = 0.47 * p * M(d, -0.01, 0.019, 0.048, 0.17)),
        (c.actors[1] = r))
    }
  )
}
function $p(t) {
  let o = k(t, 0.03, 0.58),
    s = k(t, 0.88, 1.382),
    e = k(t, 1.373, 1.714),
    n = k(t, 1.614, 1.94)
  return {
    center: {
      x: 0,
      y: 1.75 + 0.24 * o + 0.24 * s - 0.68 * n,
      z: -1.98 + 0.91 * o - 0.64 * s + 3.27 * e,
    },
    distance: 1.38 + 0.34 * o + 0.2 * s - 0.48 * n,
  }
}
function Hl(t, o, s, e, n, r, c, a, l) {
  let i = l ? M(n, -0.062, 0.006, 0.121, 0.386) : M(n, -0.043, 0.014, 0.045, 0.209)
  if (!i) return
  let d = k(n, -0.047, 0.047),
    p = l ? a * (0.39 + 0.61 * k(n, -0.054, 0.045)) : a,
    h = l ? k(n, 0.146, 0.386) : k(n, 0.056, 0.209),
    u = (g, b) => {
      let w = 1 - 2 * (h + b * (d - h))
      g.copy(o)
        .addScaledVector(s, p * c * w)
        .addScaledVector(v, p * w)
        .addScaledVector(e, p * w * w * 0.31)
    },
    f = l ? 0.206 : 0.114
  ct(t, r, i * 1.57, f, u, 38)
  let m = t.v(),
    _ = t.v()
  u(m, 0)
  for (let g = 1; g <= 32; g++) {
    u(_, g / 32)
    let b = Math.sin((Math.PI * (g - 0.5)) / 32)
    ;(t.line(m, _, f * 0.28 * b, Le, i * b * 1.97), m.copy(_))
  }
  t.reduced || t.glint(_, f * 1.63, r, i * (1 - h))
}
function ic(t, o, s, e, n, r) {
  let c = Do[e],
    a = t.t - c
  if (a < -0.162 || a > 0.46) return
  let l = lc(t.at(c), e, t.v()),
    i = 0.71 + e * 0.105
  ;(t.trail(c - 0.16, c + 0.055, 0.131, 0.68, n, 0.93, e === 2),
    Hl(t, l, o, s, a, n, r, i, !1),
    t.flash(l, a, i, n))
  let d = t.v().copy(o).multiplyScalar(-r).addScaledVector(v, 0.54).normalize()
  ;(t.burst(l, a, n, 43, 7.4, {
    axis: d,
    spread: 0.8,
    life: 0.33,
    seed: 24 * e,
  }),
    t.burst(l, a, Fo, 17, 5.1, {
      axis: d,
      lift: 0.93,
      life: 0.39,
      seed: 100 + e,
    }))
}
function Np(t, o, s, e, n) {
  if (n < -0.21) return
  let r = M(n, -0.19, -0.083, -0.033, 0.061)
  for (let i of [-1, 1]) {
    let d = i < 0 ? Wo : ze,
      p = i < 0 ? t.current.tip : t.current.shield
    ;(r && t.glint(p, 0.33, d, r * 1.5),
      t.trail(n1 - 0.105, n1 + 0.066, 0.162, 0.78, d, 0.82, i > 0),
      Hl(t, o, s, e, n, d, i * 1.18, 1.81, !0),
      t.burst(o, n, d, 72, 12.3, {
        axis: t.offset(v, s, i * 1.26).negate(),
        life: 0.44,
        lift: 0.85,
        seed: 10 + i,
      }))
  }
  t.flash(o, n, 1.19, Le)
  let c = M(n, -0.018, 0.054, 0.132, 0.289)
  if (c && !t.reduced)
    for (let i of [-1, 1]) {
      let d = t.offset(o, v, i * (0.57 + 0.87 * c))
      ;(ct(t, Fo, c * 1.28, 0.074, (p, h) => p.lerpVectors(o, d, h)), t.glint(d, 0.098, Fo, c))
    }
  ;(t.burst(o, n, Fo, 42, 9.3, {
    lift: 0.57,
    gravity: 12,
    life: 0.455,
  }),
    Rl(t, o, n, s, e))
  let a = t.t - (n1 + Un)
  if (a < 0) return
  let l = Dl(t.v().copy(o))
  ;(t.wave(l, a, 2.54, 0.231, Wo, 1.25),
    Al(t, l, a),
    t.burst(l, a, Le, 58, 9.6, {
      life: 0.235,
      gravity: 16,
      lift: 0.72,
      seed: 79,
    }),
    t.mist(l, a * 5.2, 1.91, [0.19, 0.17, 0.49]),
    t.flash(l, a * 2, 0.76, Wo))
}
function xp(t) {
  let o = lc(t.at(n1), 3, t.v()),
    s = t.t - n1,
    e = t.v(0.66, 0, 0.75).normalize(),
    n = t.v().crossVectors(e, v)
  ;(cc(t, o, -1, s),
    cc(t, o, 1, s),
    t.t < 0.59 && Cl(t, t.at(Do[0]).tip, t.t - 0.073),
    ic(t, e, n, 0, Wo, 0.46),
    ic(t, e, n, 1, Le, -1.41),
    ic(t, e, n, 2, ze, 1.12),
    Np(t, o, e, n, s))
}
var Bl = {
  landingTimes: [n1 + Un],
  style: 'flare',
  tint: Wo,
  accent: ze,
  hits: Do,
  contacts: Do,
  pauses: [0.53, 0.88, 1.398],
  view: {
    turn: -1.875,
    pitch: 0.08,
    distance: 1.52,
    lead: 0,
  },
  focus: $p,
  spawnTargets: Xp,
  impactPoint: Fl,
  draw: xp,
}
var zs = [0.071, 0.83, 0.96],
  Eo = [0.48, 0.084, 1],
  Js = [0.64, 0.91, 1],
  Gl = [1, 0.63, 0.138],
  th = [
    [-0.29, 0.004, 0.15, 0.12],
    [-0.108, 0.066, 0.321, 0.217],
    [0.17, 0.084, 0.304, 0.193],
    [0.37, 0.064, 0.215, 0.139],
    [0.54, 0.05, 0.163, 0.113],
    [0.59, 0.039, 0.094, 0.058],
    [0.6, 0.035, 0, 0],
  ],
  oh = [
    [-0.12, 0.035, 0.214, 0.108],
    [0.11, 0, 0.256, 0.109],
    [0.408, 0, 0.141, 0.067],
    [0.537, 0.054, 0.117, 0.069],
    [0.56, 0.063, 0, 0],
  ],
  Ks = Array.from(
    {
      length: 10,
    },
    (t, o) => [Math.cos((o * TAU) / 10), Math.sin((o * TAU) / 10)],
  )
function Ul(t, o, s, e, n, r) {
  let c = t.v(),
    a = t.v(),
    l = t.v(),
    i = t.v(),
    d = t.v(),
    p = Ks.map(() => t.v()),
    h = Ks.map(() => t.v())
  for (let u = 0; u <= o; u++) {
    let f = u / o,
      m = n * r(l, c, a, f, u)
    i.subVectors(t.light.eye, l)
    for (let g = 0; g < Ks.length; g++) h[g].copy(l).addScaledVector(c, Ks[g][0]).addScaledVector(a, Ks[g][1])
    if (u && m > 0.001)
      for (let g = 0; g < Ks.length; g++) {
        let b = (g + 1) % Ks.length
        ;(d.addVectors(h[g], h[b]).addScaledVector(l, -2),
          !(d.dot(i) < 0) &&
            t.veil.quad(p[g], h[g], h[b], p[b], s, m * (0.9 + 0.26 * Ks[g][1]), e, (u - 1) / o, f, g))
      }
    let _ = p
    ;((p = h), (h = _))
  }
}
function K1(t, o, s, e, n, r, c) {
  let a = t.v().lerpVectors(o, s, 0.29),
    l = t.offset(a, e, n),
    i = t.offset(a, e, -0.77 * n)
  ;(t.veil.quad(o, l, s, i, r, c, T.gilt, 0, 1), t.line(l, s, 0.27 * n, r, c * 1.5))
}
function sh(t, o, s, e, n, r, c) {
  let a = t.v().crossVectors(v, s).normalize(),
    l = t.v().crossVectors(s, a),
    i = (m, _, g) =>
      t
        .offset(o, s, m * e)
        .addScaledVector(a, _ * e)
        .addScaledVector(l, g * e),
    d = i(0.011, 0, -0.135 - 0.13 * c),
    p = t.offset(s, l, -0.67 * c).normalize(),
    h = t.v().crossVectors(p, a)
  function u(m, _, g, b) {
    Ul(t, m.length - 1, n, T.gilt, r, (w, y, V, S, L) => {
      let [Z, Q, j, P] = m[L]
      return (
        w
          .copy(_)
          .addScaledVector(g, Z * e)
          .addScaledVector(b, Q * e),
        y.copy(a).multiplyScalar(j * e),
        V.copy(b).multiplyScalar(P * e),
        1.16 - 0.29 * S
      )
    })
  }
  ;(u(oh, d, p, h), u(th, o, s, l))
  let f = i(0.352, 0, -0.12 - 0.137 * c)
  t.light.flare(f, 0.284 * e, 0.144 * e, n, 0.76 * c * r)
  for (let m of [-1, 1]) {
    let _ = i(0.197, 0.296 * m, 0.107),
      g = k(t.v().subVectors(t.light.eye, _).normalize().dot(a) * m, -0.35, 0.15),
      b = i(-0.44, 0.42 * m, 0.367)
    if (
      (K1(t, i(0.29, 0.251 * m, 0.146), b, l, 0.074 * e, n, r),
      K1(t, i(0.121, 0.28 * m, 0.206), i(-0.157, 0.25 * m, 0.437), s, 0.049 * e, Js, 0.83 * r),
      !g)
    )
      continue
    let w = g * r,
      y = i(0.441, 0.148 * m, -0.045),
      V = i(0.33 + 0.101 * c, 0.12 * m, -0.175 - 0.196 * c)
    ;(K1(t, y, V, s, 0.043 * e, Js, w * 1.4),
      K1(t, i(0.176, 0.231 * m, -0.06), i(0.136, 0.2 * m, -0.19), s, 0.033 * e, Js, w),
      t.line(i(0.129, 0.32 * m, 0.161), i(0.28, 0.263 * m, 0.08), 0.049 * e, Gl, w * 3.41),
      t.glint(_, 0.089 * e, Gl, w * 1.41),
      t.line(i(0.531, 0.126 * m, 0.104), i(0.493, 0.162 * m, 0.111), 0.026 * e, Js, w))
  }
}
function dc(t, o, s, e, n) {
  let r = t.t,
    c = k(r, n, n + 0.253) * k(s, 0.488, 0.033)
  if (!c || t.reduced) return
  let a = e < 0 ? zs : Eo,
    l = k(r, n, n + 0.448),
    i = k(s, -1.237, -0.316),
    d = k(s, -0.26, 0),
    p = easeOutCubic(s / 0.54),
    h = (0.38 + 0.61 * l + 0.22 * i) * (1 - 0.54 * p),
    u = t.target ? 0.27 * Math.sin(3.1 * (r - 1.22)) : (1 - i) * (r - 1.22) * 2.91 + 0.507,
    f = t.v(Math.cos(u) * e, 0, Math.sin(u) * e),
    m = t.point(n, e < 0 ? 'shield' : 'tip'),
    _ = 1.13 + 0.38 * i + 0.29 * e * Math.sin(r * 6.49),
    g = 1.32 + 0.18 * i,
    b = t.offset(o, f, g)
  ;((b.y += _),
    (b.z -= t.target ? 1.14 + 0.74 * (1 - i) : (1 - i) * (0.89 + (1 - l) * 1.28)),
    b.lerp(m, 1 - l))
  let w = t
    .v()
    .lerpVectors(b, o, d)
    .addScaledVector(f, -1.21 * p)
  w.y += (e * 0.96 + 0.91) * p
  let y = t.target
      ? t.v().subVectors(o, b).normalize()
      : t
          .v()
          .copy(f)
          .negate()
          .addScaledVector(v, -0.55 + 0.29 * d + 0.54 * p)
          .normalize(),
    V = t.offset(w, y, -0.6 * h),
    S = t.offset(t.current.root, v, 1.25)
  ;(S.lerp(t.v(0, 1.18, -0.73), k(r, 1.66, 2.02)), S.lerp(m, 1 - l), S.lerp(o, k(s, -0.079, 0.361)))
  let L = r * 4.85 - e * 0.41
  function Z(J, rt) {
    let Pt = Math.sin(rt * Math.PI),
      It = Math.sin(6.58 * rt - L),
      qt = Math.cos(6.58 * rt - L)
    return (
      J.lerpVectors(S, V, rt),
      J.addScaledVector(f, h * Pt * (0.47 + 0.81 * It * (1 - i) + rt * (1.55 + 0.72 * d))),
      (J.z += Pt * h * (0.68 * qt * e * (1 - i) - 0.56 * i)),
      (J.y += Pt * h * (0.57 * e * qt + 0.57 * i + 0.56 * d)),
      J
    )
  }
  let Q = c * (0.59 + 0.41 * l),
    j = k(s, 0.037, 0.251),
    P = t.v(),
    A = t.v(),
    F = t.v()
  Ul(t, 48, a, T.scales, Q, (J, rt, Pt, It, qt) => {
    ;(Z(J, It),
      P.subVectors(Z(F, It + 0.009), Z(A, It - 0.009))
        .normalize()
        .lerp(y, k(It, 0.76, 0.98))
        .normalize(),
      rt.crossVectors(v, P).normalize(),
      Pt.crossVectors(P, rt).normalize())
    let To = M(It, 0.61, 0.844, 0.873, 1) * (0.31 + 0.69 * i),
      Bs = k(It, 0, 0.17) * (1 - j * k(It, 0.69, 1)),
      xo = h * (0.014 + 0.171 * Math.sqrt(It)) * Bs
    if (qt % 4 === 2 && It > 0.24) {
      let vr = t.offset(J, Pt, xo * 0.85),
        A0 = t.offset(J, Pt, xo * (1.47 + To * 1.46)).addScaledVector(P, -xo * 1.76)
      K1(t, vr, A0, P, 0.44 * xo, a, Q)
    }
    return (
      rt.multiplyScalar(xo * (1 + 1.61 * To)),
      Pt.multiplyScalar(xo * (1 + 0.69 * To)),
      k(It, 0.016, 0.27) * (1 - 0.66 * p)
    )
  })
  for (let J of [-1, 1])
    ct(
      t,
      J === 1 ? Js : a,
      0.58 * Q,
      0.064 * h,
      (rt, Pt) => {
        let It = Pt * 9.16 - 5.16 * r,
          qt = h * J * Math.sin(Math.PI * Pt)
        ;(Z(rt, Pt).addScaledVector(f, 0.49 * qt * Math.cos(It)), (rt.y += 0.51 * qt * Math.sin(It)))
      },
      36,
    )
  let H = 0.16 + 0.86 * M(s, -0.67, -0.294, -0.075, 0.024),
    G = Q * (1 - j)
  G > 0.003 && sh(t, V, y, h, a, G, H)
}
var Lo = [0.25, 0.7, 2, 2.367],
  On = [0.824, 1.005, 1.163, 1.347, 1.473, 1.671],
  Zs = Lo.at(-1),
  r1 = 0.534,
  Ol = -1.87,
  Wl = 1.52,
  eh = [Lo[0], Lo[1], ...On, Lo[2], Zs],
  El = ['shield', 'tip', 'tip', 'shield', 'tip', 'tip', 'shield', 'tip', 'tip', 'tip'],
  nh = [zs, Eo, Eo]
function pc(t, o, s) {
  return o === 3 ? s.lerpVectors(t.tip, t.shield, 0.5) : s.copy(o === 0 ? t.shield : t.tip)
}
function Yl(t, o) {
  let s = t.sample(Lo[o])
  return pc(s, o, s.tip.clone())
}
function rh(t, o) {
  return ((t.x += Ol * o), (t.y = 0.022), (t.z += Wl * o), t)
}
function ch(t) {
  let o = Lo.map((r, c) => Yl(t, c)),
    s = o.slice(0, 3).map((r, c) => {
      let a = r.clone().sub(t.sample(Lo[c]).root).setY(0).normalize(),
        l = createActor(113 + c, 'hero', r.x, r.z, Math.atan2(-a.x, -a.z))
      return (
        (l.anchorToCaster = !0),
        {
          point: r,
          axis: a,
          enemy: l,
        }
      )
    }),
    e = o.at(-1),
    n = createActor(112, 'hero', e.x, e.z, Math.PI)
  return (
    (n.tumbling = !0),
    (r, c) => {
      let a = r.clock,
        l = c ? 0.29 : 1,
        i = a - Zs
      if (
        ((r.actors.length = 1), (n.opacity = 0.39 * M(a, 0.473, 0.784, Zs + 0.694, Zs + 1.09)), n.opacity)
      ) {
        let d = On.findLastIndex((b) => a >= b),
          p = i >= 0 || d < 0 ? i : a - On[d],
          h = clampRef(i / r1),
          u = h * (1.36 - 0.36 * h) * l,
          f = M(p, 0, 0.047, 0.058, 0.198) * l,
          m = M(i, r1, 0.61, 0.62, 0.777) * l,
          _ = k(h, 0.16, 0.98) * l,
          g = 1.54 * _ + 0.13 * m
        ;((n.x = e.x + Ol * u),
          (n.y = l * 4.58 * h * (1 - h) + 0.174 * m + 0.8 * g - 0.67 * _),
          (n.z = e.z + Wl * u + (i < 0 ? 0.14 * f : 0)),
          (n.yaw = Math.PI - u * 0.91),
          (n.flash = 0.62 * f + 0.33 * M(i, r1, 0.554, 0.557, 0.624)),
          p < 0 ? setClip(n, 'idle_combat', a, !0) : setClip(n, 'hit_combat_f', p, !1, g),
          r.actors.push(n))
      }
      for (let [d, p] of s.entries()) {
        let { point: h, axis: u, enemy: f } = p,
          m = a - Lo[d]
        if (((f.opacity = 0.36 * M(m, -0.385, -0.078, 0.248, 0.521)), !f.opacity)) continue
        let _ = clampRef(m / 0.425),
          g = l * 0.81 * easeOutCubic(_)
        ;((f.x = h.x + u.x * g),
          (f.z = h.z + u.z * g),
          (f.y = Math.max(0, h.y - 1.62) * (1 - _ * _) * k(m, -0.27, 0) + l * 0.81 * _ * (1 - _)),
          (f.flash = 0.49 * M(m, 0, 0.016, 0.05, 0.134)),
          m < 0 ? setClip(f, 'idle_combat', a, !0) : setClip(f, d === 2 ? 'gun_hit' : 'hit_combat_f', m),
          r.actors.push(f))
      }
    }
  )
}
function ah(t) {
  let o = k(t, 0, 0.445),
    s = k(t, 0.358, 0.931),
    e = k(t, 1.85, 2.562),
    n = k(t, 2.641, 3.58),
    r = M(t, 1.578, 1.916, 2, 2.311)
  return {
    center: {
      x: -0.72 * r,
      y: 1.38 + 0.22 * s + 0.31 * r - 0.56 * n,
      z: -4.19 + 2.17 * o + 2.89 * s + 1.78 * e + 1.59 * n,
    },
    distance: 1.33 + 0.46 * s + 0.52 * r - 0.21 * n,
  }
}
function ih(t, o) {
  for (let s = 0; s < 3; s++) {
    let e = Lo[s],
      n = t.t - e
    if (n < -0.15 || n >= 0.54) continue
    let r = nh[s],
      c = pc(t.at(e), s, t.v())
    ;(t.trail(e - (s === 2 ? 0.045 : 0.143), e + 0.057, 0.116, 0.41, r, 0.86, s === 0),
      t.flash(c, n, 0.74, r),
      t.burst(c, n, r, 43, 7.6, {
        axis: t.v(s === 1 ? 1 : -1, 0.25, 0.12),
        life: 0.43,
      }),
      s === 2 && (t.wave(t.floor(c), n, 1.49, 0.41, r, 0.86), t.mist(t.floor(c), n * 2.34, 1.07, r, 6)))
  }
  if (!(t.t < 0.683 || t.t > 1.919)) {
    ;(t.trail(0.722, 1.721, 0.076, 0.044, Eo, 0.57), t.trail(0.826, 1.741, 0.076, 0.044, zs, 0.57, !0))
    for (let [s, e] of On.entries()) {
      let n = t.t - e
      if (n < 0 || n > 0.24) continue
      let r = El[s + 2],
        c = r === 'tip' ? Eo : zs,
        a = t.v().lerpVectors(o, t.point(e, r), 0.49)
      ;(t.flash(a, n * 2, 0.41, c),
        t.burst(a, n, c, 19, 6.27, {
          life: 0.219,
          seed: s * 11,
        }))
    }
  }
}
function lh(t, o, s, e) {
  if (s < -0.18 || s > r1 + 0.6) return
  let n = M(s, -0.098, 0.021, 0.068, 0.485),
    r = easeOutCubic((s + 0.041) / 0.375),
    c = easeOutCubic(s / 0.49)
  for (let i of [-1, 1]) {
    let d = i === 1 ? Eo : zs,
      p = t.v(0.871 * i, 0.74, 0.49 * i).normalize()
    if ((t.trail(Zs - 0.142, Zs + 0.057, 0.127, 0.22, d, 0.75, i < 0), n && !t.reduced)) {
      let u = (_, g) => {
        let b = (2 * g - 1) * (1.23 + 1.87 * r)
        ;(_.copy(o).addScaledVector(p, b), (_.z += 0.074 * b * b - 0.72 * c), (_.y += 0.37 * c))
      }
      ct(t, d, 1.74 * n, 0.16, u, 34)
      let f = t.v(),
        m = t.v()
      u(f, 0)
      for (let _ = 1; _ <= 26; _++)
        (u(m, _ / 26), t.line(f, m, 0.044 * Math.sin(((_ - 0.5) / 26) * Math.PI), Js, n * 1.39), f.copy(m))
    }
    if (
      (t.burst(o, s, d, 54, 12.3, {
        axis: p,
        spread: 0.76,
        life: 0.55,
        seed: i + 15,
      }),
      s <= 0 || s > 0.781 || t.reduced)
    )
      continue
    let h = k(s, 0.78, 0.136)
    for (let u = 0; u < 15; u++) {
      let f = u * 17 + i * 138,
        m = TAU * I(f) + i * 1.52 * c,
        _ = (1.03 + 2.18 * I(f + 1)) * c,
        g = t.v(Math.cos(m), 0, Math.sin(m)),
        b = t.offset(o, g, _)
      ;((b.y += (1.21 + I(f + 2) * 2.37) * c - 9.14 * s * s),
        !(b.y < 0.04) && ((g.y = Math.sin(11 * s + u)), St(t, b, g.normalize(), 0.238 * h, 0.062 * h, d, h)))
    }
  }
  ;(t.flash(o, s, 1.18, Js), t.wave(t.floor(o), s, 3.14, 0.56, zs, e * 0.81))
  let a = s - r1
  if (a < 0) return
  let l = rh(t.v().copy(o), e)
  ;(t.flash(l, a * 1.48, 0.71, Eo),
    t.wave(l, a, 2.05, 0.436, Eo, e),
    t.mist(l, a * 2, 1.52, Eo, 9),
    t.burst(l, a, zs, 62, 7.84, {
      lift: 0.72,
      gravity: 19,
      life: 0.422,
    }))
}
function dh(t) {
  let o = pc(t.at(Zs), 3, t.v())
  t.target && o.set(t.target.x, t.target.y + o.y, t.target.z)
  let s = t.t - Zs
  ;(ih(t, o), dc(t, o, s, -1, Lo[0]), dc(t, o, s, 1, Lo[1]), lh(t, o, s, t.reduced ? 0.29 : 1))
}
var Kl = {
  aimAtTarget: !0,
  landingTimes: [Zs + r1],
  style: 'storm',
  tint: Eo,
  accent: zs,
  hits: Lo,
  contacts: Lo,
  targetTimes: eh,
  targetAnchors: El,
  view: {
    turn: -1.46,
    pitch: 0.12,
    distance: 1.87,
    lead: 0,
  },
  focus: ah,
  spawnTargets: ch,
  impactPoint: Yl,
  draw: dh,
}
var Jl = {
  dual_swords_attack_speed_all: {
    role: 'Closing burst',
    cooldown: 4.1,
    range: 7,
    description:
      'Rush forward with four rapid cuts. Cross both blades on the last hit to catch a fleeing target.',
  },
  dual_swords_attack_speed_air_all: {
    role: '空中爆发',
    cooldown: 4.8,
    range: 7.5,
    description: 'Chase through the air with a spinning flurry. Finish above a group to raise a whirlwind.',
  },
  dual_swords_cooltwinsword_shout: {
    role: 'Speed boost',
    cooldown: 8,
    range: 0,
    description: 'Let out a battle cry to speed up your next combo. Use it as a short opening begins.',
  },
  dual_swords_buff: {
    role: 'Damage boost',
    cooldown: 7.4,
    range: 0,
    description: 'Empower both blades before committing to a long chain of cuts.',
  },
  dual_swords_buff_air: {
    role: 'Aerial boost',
    cooldown: 6.8,
    range: 0,
    description: 'Boost your next pair of aerial strikes while the target is still off the ground.',
  },
  dual_swords_combo_attack_01_all: {
    role: '收势连招',
    cooldown: 4.5,
    range: 7.5,
    description: 'Close the gap in three cuts. The last sweeps wide to catch a target that steps aside.',
  },
  dual_swords_combo_attack_02_all: {
    role: 'Burst combo',
    cooldown: 6,
    range: 7.5,
    description:
      'Alternate blades as you press forward. The sixth hit bursts outward when you reach the middle of a group.',
  },
  dual_swords_combo_attack_03_all: {
    role: 'Ground combo',
    cooldown: 5.6,
    range: 9,
    description:
      'Sweep through the front line and back again. Keep tapping to split the ground at the end of your rush.',
  },
  dual_swords_combo_attack_04_all: {
    role: 'Spinning combo',
    cooldown: 5.7,
    range: 8,
    description:
      'Turn through six cuts and whip up a whirlwind. Use it to catch enemies circling your advance.',
  },
  dual_swords_combo_attack_05_all: {
    role: '终结技',
    cooldown: 0,
    range: 10,
    description:
      'The opening pair summons two serpents. Rush through the line and cross your blades to make them collide in the middle of the group.',
  },
  dual_swords_combo_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 6.5,
    description:
      'Carry a target through three aerial cuts. Cross both wings on the fourth hit to drive the target down and scatter cutting feathers.',
  },
  dual_swords_cooltwinsword_comboa: {
    role: 'Melee combo',
    cooldown: 4.2,
    range: 4,
    description:
      'Cut across the target from alternating sides. Tap quickly after the third hit for the finishing slash.',
  },
  dual_swords_cooltwinsword_combob: {
    role: 'Close burst',
    cooldown: 2.8,
    range: 2.5,
    description:
      'Strike twice at close range. The second hit sends a narrow burst forward as the enemy pulls away.',
  },
  dual_swords_handsometwinsword_comboa: {
    role: 'Wide sweep',
    cooldown: 3.7,
    range: 4.5,
    description: 'Step in and swing both blades through a broad arc to catch several enemies at once.',
  },
  dual_swords_handsometwinsword_combob: {
    role: 'Advancing combo',
    cooldown: 5.2,
    range: 6,
    description: 'Advance in four measured strikes. Time the final burst for when the front line bunches up.',
  },
  dual_swords_attack_up: {
    role: 'Charged launcher',
    cooldown: 5.1,
    range: 2.5,
    description: 'Hold both blades low, then release a rising spin to lift nearby enemies into an air combo.',
  },
}
function Xl(t, o, s) {
  return {
    paths: [
      [
        t,
        'M125 164C88 181 50 178 24 159L56 154Q18 146 7 113L44 124Q9 103 4 62L34 87Q13 59 12 12C29 42 53 58 78 73Q112 92 125 164Z',
        '#080a28',
        6,
      ],
      [
        o,
        'M13 15Q43 56 77 74L104 117Q30 97 13 15ZM5 64Q49 108 102 122L111 142Q34 134 5 64ZM8 115Q54 141 102 145L116 158Q36 157 8 115ZM26 160L111 163L99 174Q55 177 26 160Z',
      ],
      [
        s,
        'M14 18Q36 51 74 74L87 95Q39 75 14 18ZM7 67Q45 106 89 118Q48 119 7 67ZM11 118Q32 131 79 143Q37 141 11 118ZM30 161L80 164Q63 170 30 161Z',
      ],
      [
        '#f2ffff',
        'M14 18Q37 48 63 65L72 78Q36 56 14 18ZM9 70Q32 94 51 103Q30 99 9 70ZM13 120L45 136Q24 131 13 120Z',
      ],
      ['gold', 'M19 186L56 173L40 185ZM37 44L48 18L51 44L47 54ZM5 45L11 55L7 63Z'],
    ],
  }
}
var $l = {
    paths: [
      ['#181335', 'M44 229L78 184L89 193L56 239L43 240Z', 'gold', 5],
      ['silver', 'M74 186L173 53L208 24L190 67L92 200Z', '#0b0a27', 8],
      ['#ffffff', 'M77 186L175 55L205 28L83 193Z'],
      ['#bdfaff', 'M92 193L186 66L202 39L186 72Z'],
      ['gold', 'M56 155L80 174L98 172L98 195L119 211L96 209L61 178Z', '#190d27', 5],
      ['#fffadd', 'M61 163L81 179L95 176L87 190L66 176ZM51 224L61 227L48 235Z'],
    ],
  },
  ph = [
    'moon',
    [Xl('#112e93', '#007eed', '#22fcff'), 0, 0],
    [Xl('#421483', '#a342ef', '#f28dff'), 256, 0, 1, 0, -1],
    [$l, 0, 0],
    [$l, 256, 0, 1, 0, -1],
    [
      {
        paths: [
          ['gold', 'M128 52L139 115L181 128L139 141L128 207L117 141L75 128L117 115Z', '#391536', 4],
          ['#ffac27', 'M128 88L146 128L128 168L110 128Z'],
          ['#fffccc', 'M128 71L134 120L167 128L134 136L128 185L122 136L89 128L122 120Z'],
          ['#fff', 'M128 106L139 128L128 150L117 128Z'],
          ['gold', 'M128 10L136 33L128 48L120 33ZM128 214L135 228L128 249L121 228Z'],
        ],
      },
      0,
      0,
    ],
  ],
  Nl = {
    dual_swords_attack_speed_all: [
      'dusk',
      ut('M0 64L183 174 23 125 71 130ZM259 187L109 64 238 124 206 123Z', 'silver'),
      ['rush', 131, 132, 1, -15],
      ['blade', 132, 139, 1, 47],
      ['cut', 112, 113, 1.06, 72],
      ['star', 111, 114, 0.63],
    ],
    dual_swords_attack_speed_air_all: [
      'sky',
      ['wing', 122, 139, 1.03],
      ['blade', 85, 130, 0.77, 158],
      ['blade', 181, 125, 0.78, 202],
      ['star', 133, 156, 0.55],
      ut('M2 80Q63 115 131 231Q52 144 2 80ZM254 80Q184 126 124 231Q205 145 254 80Z'),
    ],
    dual_swords_cooltwinsword_shout: [
      'rose',
      ['halo', 128, 136, 0.95],
      ['hero', 119, 133, 0.86, 13],
      ['impact', 184, 68, 0.49],
      ['ring', 124, 194, 0.83, 8],
      ut('M154 39L222 3 193 42 261 33 205 87 243 87 192 137 196 98 214 66 172 64Z', 'gold'),
    ],
    dual_swords_buff: [
      'dusk',
      ['flame', 129, 109, 1.04],
      ['blade', 95, 137, 0.84, -21],
      ['blade', 160, 137, 0.84, 21],
      ut('M0 188Q61 249 119 156Q77 273 0 188ZM256 188Q195 249 137 156Q179 273 256 188Z'),
    ],
    dual_swords_buff_air: [
      'tide',
      ut('M33 223L108 29 92 166ZM219 221L148 23 157 167Z', 'gold'),
      ['plume', 69, 117, 0.89, -31],
      ['plume', 186, 117, 0.89, 31],
      ['blade', 130, 128, 0.91],
      ['star', 131, 55, 0.56],
    ],
    dual_swords_combo_attack_01_all: [
      'sky',
      ['eclipse', 125, 124, 0.92],
      ['blade', 128, 127, 1.08, -46],
      ['blade', 128, 127, 1.08, 46],
      ['star', 128, 126, 0.64],
      ut('M22 148L120 136 101 150 220 160 147 154 153 164Z M91 37L119 108 130 82 176 9 141 103 104 117Z'),
    ],
    dual_swords_combo_attack_02_all: [
      'rose',
      ut('M31 212Q12 56 196 28L138 42 193 55Q59 88 31 212Z'),
      ['swirl', 126, 123, 0.95],
      ['cut', 137, 99, 0.96, -20],
      ['cut', 99, 150, 0.9, -12],
      ['star', 161, 96, 0.44],
    ],
    dual_swords_combo_attack_03_all: [
      'dusk',
      ['hero', 121, 126, 0.77, -14],
      ['ring', 126, 92, 0.98, 18],
      ['ring', 133, 167, 1, -18],
      ut('M18 60L112 139 71 129 32 171 55 130ZM248 189L151 121 183 122 210 83 198 127Z', 'gold'),
    ],
    dual_swords_combo_attack_04_all: [
      'plum',
      ut('M2 118Q65 144 225 56Q168 143 37 168L62 147ZM212 246Q186 159 32 176Q207 102 212 246Z'),
      ['swirl', 129, 127, 1.05],
      ['blade', 122, 78, 0.82, 80],
      ['blade', 127, 178, 0.83, -90],
    ],
    dual_swords_combo_attack_05_all: [
      'jade',
      ['eclipse', 126, 120, 0.92],
      ['serpent', 91, 97, 0.77, 7],
      ['serpent', 168, 158, 0.77, 187],
      ['blade', 129, 129, 0.9, 32],
      ['star', 149, 91, 0.31],
      ut('M93 159L114 117 117 138 171 92 146 139 168 132 112 172 117 152Z', 'gold'),
    ],
    dual_swords_combo_attack_air_all: ph,
    dual_swords_cooltwinsword_comboa: [
      'rose',
      ['eclipse', 128, 126, 0.8],
      ['cut', 122, 139, 0.97, -10],
      ['cut', 123, 118, 0.98, 77],
      ['star', 138, 135, 0.57],
      ut(
        'M10 36L113 110 6 79ZM253 217L143 150 244 174Z M33 251L87 181 94 204ZM236 12L177 83 174 62Z',
        'silver',
      ),
    ],
    dual_swords_cooltwinsword_combob: [
      'tide',
      ['rush', 122, 133, 1, -34],
      ['knife', 87, 111, 0.86, 39],
      ['knife', 160, 154, 0.9, 39],
      ut('M4 131L156 65 96 105ZM80 219L193 132 139 189Z'),
    ],
    dual_swords_handsometwinsword_comboa: [
      'dusk',
      ut('M6 69Q120 28 207 146Q93 70 6 69ZM0 137Q72 89 251 222Q69 140 0 137Z'),
      ['crescent', 80, 113, 0.75, 27],
      ['crescent', 161, 137, 0.84, 23],
      ['blade', 106, 108, 0.79, 43],
    ],
    dual_swords_handsometwinsword_combob: [
      'plum',
      ['rush', 158, 131, 1, -12],
      ['blade', 109, 99, 0.87, 84],
      ['blade', 136, 157, 0.93, 72],
      ['star', 198, 127, 0.46],
      ut('M0 64L81 84 9 82ZM0 120L137 123 71 137 5 133ZM0 212L128 162 47 209Z', 'gold'),
    ],
    dual_swords_attack_up: [
      'sky',
      ['ground', 126, 208, 0.88],
      ['blade', 82, 123, 0.78, 25],
      ['blade', 175, 112, 0.82, -25],
      ['crescent', 122, 111, 0.95, -68],
      ut('M125 245L95 129 122 156 131 14 150 164 181 104 150 222Z'),
    ],
  }
var hh = {
    pitch: 1.25,
    edge: 'shear',
    hit: 'sk_trinity_cut',
    swing: 'hero_swing',
  },
  uh = {
    dual: !0,
    cuts: ['slash', 'flare'],
    reach: 0.73,
    weight: 0.84,
    turn: -1.51,
    pitch: 0.24,
    distance: 1.19,
    lead: 0.24,
  },
  fh = Us(uh, [
    {
      clip: 'dual_swords_attack_speed_all',
      label: 'Crossing flurry',
      ...Il,
    },
    {
      clip: 'dual_swords_attack_speed_air_all',
      label: 'Air flurry',
      style: 'cyclone',
      hits: [0.208, 0.39, 0.592, 0.769],
      effect: vo.airFlurry,
    },
    {
      clip: 'dual_swords_cooltwinsword_shout',
      label: 'Battle cry',
      style: 'rally',
      hits: [0.47],
      effect: vo.battleCry,
    },
    {
      clip: 'dual_swords_buff',
      label: 'Power boost',
      style: 'rally',
      hits: [0.4566999999999999],
      effect: vo.powerBoost,
      view: {
        turn: -1.18,
        pitch: 0.11,
        distance: 1.19,
        lead: 0.03,
      },
    },
    {
      clip: 'dual_swords_buff_air',
      label: 'Air boost',
      style: 'rally',
      hits: [0.4566999999999999],
      effect: vo.airBoost,
      view: {
        turn: -1.01,
        pitch: 0.09,
        distance: 1.27,
        lead: -0.12,
      },
    },
    {
      clip: 'dual_swords_combo_attack_01_all',
      label: 'Crossing blades',
      style: 'crescent',
      hits: [0.517, 1.017, 1.45],
      effect: vo.crossingBlades,
    },
    {
      clip: 'dual_swords_combo_attack_02_all',
      label: 'Twin flurry',
      style: 'nova',
      hits: [0.3, 0.767, 1.267, 1.567, 2.183, 2.917],
      effect: vo.twinFlurry,
    },
    {
      clip: 'dual_swords_combo_attack_03_all',
      label: 'Double sweep',
      style: 'rift',
      hits: [0.55, 0.85, 1.467, 1.95],
      effect: vo.doubleSweep,
    },
    {
      clip: 'dual_swords_combo_attack_04_all',
      label: 'Turning cuts',
      style: 'cyclone',
      hits: [0.517, 1, 1.3, 1.633, 1.983, 2.517],
      effect: vo.turningCuts,
    },
    {
      clip: 'dual_swords_combo_attack_05_all',
      label: 'Twin serpents',
      ...Kl,
    },
    {
      clip: 'dual_swords_combo_attack_air_all',
      label: 'Crossed wings',
      ...Bl,
    },
    {
      clip: 'dual_swords_cooltwinsword_comboa',
      label: 'Cross cut',
      style: 'slash',
      hits: [0.4, 0.967, 1.617, 1.967],
      reaction: {
        lift: 0.34,
        push: 0.73,
      },
      effect: vo.crossCut,
    },
    {
      clip: 'dual_swords_cooltwinsword_combob',
      label: 'Quick pair',
      style: 'lance',
      hits: [0.4, 1],
      reaction: {
        lift: 0.18,
        push: 0.92,
      },
      effect: vo.quickPair,
    },
    {
      clip: 'dual_swords_handsometwinsword_comboa',
      label: 'Paired sweep',
      style: 'crescent',
      hits: [0.783],
      effect: vo.pairedSweep,
    },
    {
      clip: 'dual_swords_handsometwinsword_combob',
      label: 'Twin rush',
      style: 'nova',
      hits: [0.55, 1.117, 1.8, 2.55],
      reaction: {
        lift: 0.48,
        push: 0.65,
      },
      effect: vo.twinRush,
    },
    {
      clip: 'dual_swords_attack_up',
      label: 'Rising blades',
      reaction: {
        lift: 1.17,
        push: 0.76,
      },
      style: 'cyclone',
      hits: [0.281],
      charge: 0.169,
      effect: vo.risingBlades,
    },
  ])
var b_ = Object.freeze({
    guard: 1.25,
    cover: 1.2,
    challenge: 0.95,
  }),
  xl = Object.freeze({
    heal: `Raise your shield to restore ${0.12 * 100}% of your maximum health.`,
    power: `Your next 3 basic or skill hits deal ${(1.25 - 1) * 100}% more damage.`,
    haste: 'Shorten your other cooldowns by 2s. Dash and Roll charges are unaffected.',
  })
function _h({ skills: t, details: o, voice: s, audio: e = wn }, n) {
  let r = new Map(t.map((c) => [c.clip, c]))
  return (c, a, l = {}) => {
    let i = n + c,
      d = r.get(i),
      p = l.sourceClip ?? i
    if (!d) throw new Error('Unknown technique ' + i)
    let h = d.contacts ?? d.hits
    if (h.length !== a.length) throw new Error('Missing impact strength for ' + i)
    let u = l.pursue && !l.lift && !l.steps && !d.shots && !d.ranged
    return {
      skill: d,
      voice: s,
      description: xl[l.support] ?? o[i]?.description,
      audio: e(d, s, l.steps),
      sidestep: u ? 1.8 : 0,
      clip: p === 'gun_skill_d_airspinatk_all' || p === 'gun_skill_c_upperatk' ? 'solo_' + p : la(p),
      hits: h.map((f, m) => ({
        at: f,
        power: a[m],
      })),
      ...l,
    }
  }
}
function Ho(t, o) {
  let { details: s } = t,
    e = _h(t, o)
  return (n, r, c = {}) => {
    let a = e(n, r, c),
      { label: l, clip: i } = a.skill,
      d = s[i]
    return {
      ...a,
      id: i,
      name: l.replace(/\b(?!and\b)\w/g, (p) => p.toUpperCase()),
      role: c.role ?? d.role,
      cooldown: c.cooldown ?? d.cooldown,
    }
  }
}
function as(t) {
  let o = {
    support: 'power',
  }
  return t('buff', [0], {
    ...o,
    air: t('buff_air', [0], o),
  })
}
var gh = new Set([
  'gun_skill_b_all',
  'gun_skill_e_ex_all',
  'gun_skill_j_uppercut_a',
  'gun_skill_k_uppercut_b',
])
function t2(t, o) {
  let { fx: s, skill: e, index: n, flight: r, age: c } = t,
    a = c + r - o.delay
  if (a <= 0 || a >= r + (o.linger ?? 0.2)) return
  let l = s.at(e.hits[n] + o.delay),
    i = (o.origin ?? t.origin) === t.frame.shield,
    d = i ? l.shield : l.tip,
    p = i ? l.normal : s.v().subVectors(l.tip, l.base).normalize()
  dt(
    {
      ...t,
      direction: p,
    },
    {
      ...o,
      origin: d,
    },
  )
}
function o2(t, o, s, e, n, r, c, a, l) {
  let { hits: i, contacts: d, clip: p, accent: h } = c,
    u = n === i.length - 1,
    f = i[n]
  if (t.t < f || e > 0.32) return
  if (u && p === 'gun_atk_4comboshoot_b_all' && t.t >= d[n] + 0.063) {
    let S = D(t, s.forward, 0)
    for (let L = 1; L <= 2; L++) {
      let Z = t.t - (d[n] + L * 0.063)
      if (Z < 0) break
      let Q = t.offset(o, S, L === 1 ? -0.21 : 0.21).addScaledVector(s.forward, 0.64 * L)
      l(t, Q, s.tip, Z, 0.82, h, L * 73)
    }
    return
  }
  let m = p === 'gun_atk_2combo_all',
    _ = u && p === 'gun_skill_a_spinner_all',
    g = m ? 0.055 : _ ? 0.026 : p === 'gun_atk_8combo_all' ? 0.024 : 0,
    b = m ? c.targetAnchors[n] : n % 2 ? 'tip' : 'shield'
  if (!g) {
    if (!u || !gh.has(p)) return
    if ((a(t, s, b, t.t - f, r * 0.87, h), p === 'gun_skill_b_all' && t.t >= d[n] + 0.089)) {
      let S = t.v().subVectors(o, s.root).setY(0).normalize(),
        L = t.offset(o, t.v().crossVectors(S, v), 1.07)
      l(t, L, s[b], t.t - (d[n] + 0.089), r * 0.76, h, 31)
    }
    return
  }
  if (t.t < f + g || e > g + 0.19) return
  let w = t.at(f + g)
  a(t, w, b, t.t - (f + g), r * 0.81, h)
  let y = t.t - (d[n] + g)
  if (y < 0) return
  if (!_) {
    l(t, o, w[b], y, r * 0.78, h, n * 53 + 31)
    return
  }
  let V = D(t, t.v().subVectors(o, s.tip).normalize(), 0)
  for (let S = -1; S <= 1; S++) {
    let L = t.offset(o, V, S * 0.89).addScaledVector(v, -0.48)
    l(t, L, w[b], y, r * 0.62, h, 17 + 13 * S)
  }
}
var J1 = 'gun_skill_c_d_merge',
  c1 = 'gun_skill_d_airspinatk_all',
  hc = [1, 0.93, 0.78],
  n2 = [1, 0.41, 0.067]
function s2(t, o, s, e, n, r) {
  if (e < 0 || e > 0.087) return
  let c = k(e, 0.087, 0.012),
    a = o[s],
    l = s === 'tip' ? t.v().subVectors(o.tip, o.base).normalize() : o.normal,
    i = t.offset(a, l, (0.33 + c * 0.22) * n)
  ;(t.light.line(a, i, 0.11 * n, r, c * 0.91, vt.shaft, 0, 1),
    t.light.flare(a, 0.19 * n, 0.13 * n, hc, c, vt.star),
    t.illuminate(a, r, 0.82 * n * c))
}
function e2(t, o, s, e, n, r, c) {
  if (e < 0 || e > 0.19) return
  let a = o.y < 0.15,
    l = a ? v : t.v().subVectors(o, s).normalize(),
    i = t
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.97 ? zt : v)
      .normalize(),
    d = t.v().crossVectors(i, l),
    p = easeOutCubic(e / 0.21),
    h = k(e, 0.19, 0.014),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = n > 1 ? 13 : 7
  for (let b = 0; b < _; b++) {
    let w = c + (b * TAU) / _,
      y = n * (0.35 + I(c + b) * 0.64)
    ;(m
      .copy(l)
      .multiplyScalar(0.19 + I(c + b + 17) * 1.44)
      .addScaledVector(i, Math.sin(w))
      .addScaledVector(d, Math.cos(w))
      .normalize(),
      u.copy(o).addScaledVector(m, y * p * p),
      f.copy(o).addScaledVector(m, y * (0.47 + 0.56 * p)),
      t.light.line(u, f, (0.018 + 0.032 * h) * n, b % 3 ? r : n2, h * 1.38, vt.shaft, 0, 1))
  }
  let g = t.floor(o)
  ;(t.light.disc(g, n * (0.52 + 0.48 * p), r, h * (a ? 0.88 : 0.26), vt.flare),
    a && t.wave(g, e, 1.47 * n, 0.19, hc, 0.67))
}
function bh(t, o, s, { tint: e, accent: n }) {
  let r = t.v(),
    c = t.v()
  for (let a = 0; a < 12; a++) {
    let l = s - 0.02 * (a % 3)
    if (l < 0 || l > 0.7) continue
    let i = a % 2,
      d = i ? e : n,
      p = D(t, v, (a * TAU) / 12 + 0.22),
      h = t.v().crossVectors(v, p)
    c.copy(o).addScaledVector(p, i ? 1.79 : 1.38)
    let u = l - 0.157,
      f = k(l, 0.7, 0.31),
      m = (_, g) => {
        let b = u - Math.min(0.196, l) * (1 - g)
        if (b < 0) {
          let w = 1 + b / 0.157
          _.lerpVectors(o, c, w).addScaledVector(v, 1.86 * w * (1 - w))
        } else {
          let w = b / 0.54
          _.copy(c)
            .addScaledVector(p, 1.32 * w)
            .addScaledVector(h, (i ? 1 : -1) * w * w)
            .addScaledVector(v, (i ? 7.1 : 4.2) * w - 4.5 * w * w)
        }
      }
    ;(m(r, 1),
      ct(t, d, f * 1.42, i ? 0.14 : 0.09, m, 13),
      t.glint(r, 0.19, hc, f),
      t.wave(c, u, 0.51, 0.31, d),
      t.burst(c, u, d, 9, 3.9, {
        axis: v,
        gravity: 9,
        life: 0.51,
        seed: a * 59,
      }))
  }
  ;(t.burst(o, s, e, 94, 9.42, {
    lift: 1.24,
    gravity: 8,
    life: 0.76,
  }),
    t.wave(o, s, 2.69, 0.62, n),
    t.mist(o, s * 1.51, 1.81, e, 12))
}
function wh(t, o) {
  let s = Tt({
      beats: [0, 1, 2, 3, 4, 5],
      lift: 0.32,
      push: 1.14,
    })(t, o),
    [e, n] = o.contacts,
    r = o.contacts.at(-1)
  return (c, a) => {
    s(c, a)
    let l = c.actors[1]
    !l || a || (c.clock < r && (l.y = 0.54 * M(c.clock, e, n, r - 0.47, r)), (l.opacity *= 1.18))
  }
}
function vh({ clip: t, contacts: o, rounds: s }) {
  let e = t === 'gun_atk_8combo_all' ? 0.024 : t === 'gun_atk_2combo_all' ? 0.055 : 0,
    n = t === 'gun_atk_4comboshoot_b_all'
  return (r, c, a, l, i, d, p) => {
    let h = l === o.length - 1,
      u = s?.[l].kind,
      f = u === 'drop' || (h && (n || t === c1 || t === J1)),
      m = s ? s[l].hand === 'shield' : Math.abs(p) > 0.58 ? p < 0 : l % 2 === 0
    f
      ? (c.clip = a.low)
      : (t === J1 && !l) || (h && r.clip !== 'gun_hit')
        ? (c.clip = a.high)
        : r.clip === 'gun_hit' && t !== c1
          ? (c.clip = a.low)
          : (c.clip = m ? a.left : a.right)
    let _ = h || c.clip === a.low ? 0.096 : s ? 0.085 : 0.078,
      g = k(i, 0, _)
    ;(g >= 1 && (c.from = null),
      (c.weight = d * g * k(i, 0.57, 0.24)),
      (c.clip === a.left || c.clip === a.right) &&
        ((c.airClip = a.high), (c.airborne = s ? 0.81 : t === c1 || t === J1 ? 0.8 : 0.58)),
      c.clip === a.low && ((c.airClip = a.high), (c.airborne = u === 'drop' ? 0.69 : f ? 0.47 : 0.43)))
    let b = e ? M(i - e, 0, 0.042, 0.053, 0.136) : 0,
      w = M(i, 0, e ? 0.029 : 0.05, 0.06, 0.19) - 1.31 * b,
      y = n && h ? M(i - 0.063, 0, 0.035, 0.04, 0.11) - M(i - 0.126, 0, 0.04, 0.054, 0.17) : 0
    ;((r.displayYaw = r.yaw + d * ((m ? -0.155 : 0.155) * w + 0.29 * y)), (r.flash *= 0.44))
  }
}
function r2(t) {
  if (t?.weapon !== 'gunner' || !t.projectile || t.hitResponse) return t
  t = vn(t)
  let { hits: o, contacts: s, clip: e, tint: n, accent: r, rounds: c } = t
  c &&
    (t = {
      ...t,
      ...ja(t),
    })
  let a = e === J1 || e === c1,
    l = t.targetAnchors ?? o.map((h, u) => (u % 2 ? 'shield' : 'tip')),
    i = s.at(-1)
  function d(h) {
    let u = 0,
      f = 0
    for (let g = 0; g < o.length; g++) {
      let b = l[g] === 'shield' ? -1 : 1,
        w = c && c[g].barrel == null ? 0 : M(h - o[g], 0, 0.017, 0.026, 0.096),
        y = M(h - s[g], 0, 0.014, 0.024, 0.14)
      ;((f += b * (0.005 * w + 0.002 * y)), (u += 0.004 * w + 0.006 * y))
    }
    let m = M(h - i, 0, 0.016, 0.037, 0.26) * (a ? 1 : t.charge || c ? 0.73 : 0.36),
      _ = a ? M(h - i, -0.38, -0.085, -0.026, 0.068) : 0
    return {
      turn: f,
      pitch: 0.021 * m - u,
      zoom: 1 + 0.038 * m - 0.041 * _ - u,
    }
  }
  let [p] = Ut(
    {
      source: 'caster',
    },
    [
      {
        ...t,
        draw: void 0,
        targetAnchors: l,
        lens: d,
        followupTrace: t2,
        keepTargets: !0,
        bareTargets: !0,
        hitResponse: vh(t),
        pauses: e === c1 ? o.slice(1).map((h) => h - 0.004) : t.pauses,
        spawnTargets: e === J1 ? wh : t.spawnTargets,
        cast(h, u, f) {
          if (e !== c1 || h.t < i) return t.cast(h, u, f)
          h.reduced || bh(h, h.floor(h.target ?? f.aim(h.v(), o.length - 1), 0.043), h.t - i, f)
        },
        impact(h, u, f, m, _, g, b) {
          if (h.reduced) return
          !a && !c && t.impact(h, u, f, m, _, g, b)
          let w = h.t - o[_],
            y = l[_],
            V = c?.[_],
            S = V ? V.weight : g * (a ? 1.37 : 1)
          ;((!V || V.barrel != null) && s2(h, f, y, w, S, y === 'shield' ? r : n2),
            e2(h, u, f[y], m, S, V?.hand === 'shield' ? r : n, _ * 53),
            !c && !a && o2(h, u, f, m, _, g, b, s2, e2))
        },
      },
    ],
  )
  return {
    ...p,
    order: t.order,
  }
}
function c2(t) {
  let o = r2(t),
    s = o.contacts.map((e, n) => o.aim(new Q1(), n).y)
  return Object.freeze({
    ...o,
    heights: s,
    createCombatLayer: Mh,
    overhead: o.clip === 'gun_skill_d_airspinatk_all',
  })
}
var yh = [
  ['base', 'rightHand'],
  ['tip', 'rightTip'],
  ['shield', 'leftTip'],
]
function Mh(t) {
  let o = pa(t.group, yh, 64),
    s = new Q1(),
    e = new Q1(),
    n = [],
    r,
    c,
    a,
    l,
    i
  function d(u, f) {
    return e.copy(u).sub(t.group.position).applyQuaternion(f)
  }
  function p() {
    ;((r = null), o.reset(), t.clear())
  }
  function h(u, f, m, _ = [], g = 0, b) {
    let w = u.previewClip?.effect ? u.previewClip : null
    if (w) {
      let Q = u.motionState?.start
      if (w !== r || c !== Q || i || u.time < a) {
        ;(p(), (r = w), (c = Q), (i = !1), (l = -1))
        for (let j of n) j.confirmed = !1
      }
      a = u.time
    } else ((i = !0), (a += g))
    let { skill: y, track: V } = r.effect,
      { hits: S, contacts: L, heights: Z } = y
    if (w) for (; l + 1 < S.length && S[l + 1] <= a;) l++
    ;(o.record(w ? u : null, V, a, b), u.aimPoint && s.copy(u.aimPoint))
    for (let Q of _) {
      if (Q.actor !== u || Q.technique !== y.clip || !(Q.damage > 0) || L[Q.index] == null) continue
      let j = (n[Q.index] ??= new Q1())
      ;(j.set(Q.x, Q.y, Q.z),
        (j.confirmed = !0),
        (l = Math.max(l, Q.index)),
        (a = Math.max(a, L[Q.index])),
        (t.track = null))
    }
    if (i && (l < 0 || a > L[l] + 0.7)) return (p(), !1)
    if (t.begin(f, o, a, m, 1, !1)) {
      let Q = L.length - 1,
        j = n[Q]
      ;((t.target = d(j?.confirmed ? j : s, b)),
        j?.confirmed && (t.target.y = 0),
        y.charge && w && ia(t, y, 1, 0),
        ((w && a < L[Q]) || j?.confirmed) && y.cast?.(t, 1, y))
      for (let P = 0; P < L.length && !(i && P > l); P++) {
        if (a < S[P] - 0.18 || a > L[P] + 0.86) continue
        let A = n[P]
        if (A?.confirmed) ((t.target = d(A, b)), (t.target.y = Z[P] < 0.15 ? 0 : A.y - Z[P]))
        else {
          if (a >= L[P]) continue
          t.target = d(s, b)
        }
        y.drawShot(t, P)
      }
      t.end(i ? k(a, L[l] + 0.7, L[l] + 0.46) : 1)
    }
    return !!w
  }
  return {
    draw: h,
    clear: p,
    dispose: p,
    get active() {
      return !!r
    },
  }
}
function uc(t, o) {
  ;(t.skill.followupTrace ?? dt)(t, o)
}
var a2 = Qt(
    [
      [-1.28, 1, 0.77],
      [1.71, 1.16, 1.46],
      [-1.57, 0.81, 2.67],
      [1.58, 0.77, 3.97],
      [-0.72, 1.23, 5.38],
    ],
    (t) => {
      let o = t.index % 2 ? -1 : 1
      dt(t, {
        arc: 0.32,
        bend: o * (t.last ? 0.89 : 0.58),
        width: 0.083,
        linger: 0.227,
      })
      let { fx: s, point: e, frame: n, age: r, tint: c, accent: a } = t,
        l = s.offset(n.root, v, 0.81),
        i = s.offset(s.current.root, v, 0.72),
        d = D(s, n.forward, 0, o * 1.5),
        p = M(r, -0.12, -0.014, 0.12, 0.32)
      if ((O(s, l, i, d, 0.136, c, p), !!t.last))
        for (let h = -1; h <= 1; h++) {
          let u = s.offset(e, t.side, h * 0.89).addScaledVector(v, -0.48)
          uc(t, {
            origin: n.shield,
            end: u,
            bend: h * 0.39,
            width: 0.057,
            delay: 0.026,
            tint: a,
          })
        }
    },
  ),
  i2 = {
    view: {
      turn: -1.42,
      pitch: 0.19,
      distance: 1.52,
      lead: 1.72,
    },
    ...Qt([[0.34, 1.17, 2.43]], (t) => {
      let { frame: o, fx: s, flight: e, age: n, tint: r, accent: c, point: a, scale: l } = t,
        i = M(n, -e, -0.08, 0.043, 0.34),
        d = s.v().lerpVectors(o.tip, o.shield, 0.5),
        p = s.v().lerpVectors(d, a, k(n, -e, 0))
      for (let u of [-1, 1]) {
        let f = u < 0 ? o.tip : o.shield
        dt(t, {
          origin: f,
          arc: u * 0.54,
          bend: u * 0.49,
          width: 0.134,
          linger: 0.34,
        })
        let m = s.offset(p, t.side, u * 0.48 * l * i)
        gt(s, m, p, 0.157 * l, 4, n * 11, r, c, i)
      }
      let h = M(n, -0.02, 0.052, 0.116, 0.49)
      for (let u = 0; u < 5; u++) {
        let f = D(s, t.axis, (u * TAU) / 5 + n * 2),
          m = s.offset(a, f, 1.04 * easeOutCubic(n / 0.38))
        O(s, p, m, s.v().crossVectors(f, t.axis).multiplyScalar(0.42), 0.137, r, h)
      }
    }),
    spawnTargets: Tt(
      {
        beats: [0],
        lift: 0.41,
        push: 1.32,
      },
      {
        beats: [0],
        lift: 0.21,
        push: 0.87,
        offset: 1.07,
        delay: 0.089,
      },
    ),
  },
  l2 = {
    view: {
      turn: -2.06,
      pitch: 0.085,
      distance: 1.33,
      lead: 0.62,
      center: {
        x: 0.14,
        y: 2.08,
        z: 1,
      },
    },
    ...Qt([[0.31, 1.58, 1.64]], (t) => {
      dt(t, {
        arc: -0.52,
        bend: 0.26,
        width: 0.132,
      })
      let { fx: o, point: s, age: e, tint: n } = t,
        r = o.offset(s, v, 1.21 * easeOutCubic(e / 0.28))
      for (let c = -1; c <= 1; c++) {
        let a = o.offset(o.floor(s), t.side, c * 0.43)
        O(
          o,
          a,
          r,
          o.offset(t.axis, t.side, c * 0.23).multiplyScalar(0.52),
          0.112,
          n,
          M(e, -0.063, 0.056, 0.114, 0.58),
        )
      }
    }),
    reaction: {
      lift: 1.29,
      push: 0.67,
    },
  },
  d2 = {
    view: {
      turn: -1.88,
      pitch: 0.13,
      distance: 1.65,
      lead: 1.82,
    },
    ...Qt(
      [
        [-0.15, 1.12, 2.34],
        [0.11, 1.15, 2.37],
        [0.03, 1.37, 2.42],
        [0.08, 1.15, 2.53],
      ],
      (t) => {
        let { last: o, index: s, frame: e, fx: n, point: r, age: c, axis: a, tint: l, accent: i } = t,
          d = o ? 4 : 1
        for (let h = 0; h < d; h++)
          dt(t, {
            origin: o && h % 2 ? e.tip : t.origin,
            phase: (s + h) * 1.57,
            twist: 0.42,
            radius: o ? 0.4 : 0.18,
            width: o ? 0.101 : 0.073,
            tint: h === 1 ? i : l,
          })
        if (!o) return
        let p = n.offset(r, a, 1.62 * easeOutCubic(c / 0.22))
        gt(n, r, p, 0.19, 5, c * 18, l, i, M(c, 0, 0.04, 0.09, 0.37))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.29,
      push: 1.37,
    }),
  },
  p2 = Qt(
    [
      [-0.52, 0.94, 2.34],
      [0.31, 1.21, 2.81],
    ],
    (t) => {
      for (let o of [-1, 1])
        dt(t, {
          radius: 0.4,
          twist: t.last ? -1.35 : 0.79,
          phase: o * 1.57,
          width: 0.088,
          linger: 0.31,
          tint: o > 0 ? t.tint : t.accent,
        })
    },
  ),
  h2 = {
    view: {
      turn: -1.54,
      pitch: 0.21,
      distance: 1.61,
      lead: 1.28,
    },
    ...Qt(
      [
        [-0.91, 0.67, 1.93],
        [0.91, 0.61, 2.11],
        [-0.77, 1.28, 2.14],
        [0.83, 1.36, 2.24],
        [0, 1.12, 2.35],
        [0, 0.59, 2.37],
      ],
      (t) => {
        let { fx: o, last: s, age: e, index: n, point: r, tint: c } = t
        dt(t, {
          arc: s ? 1.37 : 0.38,
          bend: n % 2 ? -0.18 : 0.18,
          width: s ? 0.169 : 0.067,
        })
        let a = M(e, -0.13, -0.024, 0.061, 0.31),
          l = 0.15 + (s ? 0.54 : 0.24) * easeOutCubic(e / 0.27)
        ;(o.light.flare(r, l, l, c, a * 1.23), o.mist(o.floor(r), e * 1.41, s ? 1.47 : 0.74, c, 9))
      },
    ),
    spawnTargets: Tt(
      {
        beats: [0, 2],
        lift: 0.18,
        push: 0.37,
      },
      {
        beats: [1, 3],
        lift: 0.25,
        push: 0.46,
      },
      {
        beats: [4, 5],
        lift: 0.58,
        push: 1.04,
      },
    ),
  },
  u2 = Qt(
    [
      [-1.72, 1.07, -0.54],
      [-0.35, 1.32, 1.81],
      [1.53, 1.18, 0.64],
      [1.14, 1.41, -1.37],
      [-0.31, 1.17, -1.94],
    ],
    (t) => {
      if (
        (dt(t, {
          bend: 0.87,
          width: 0.099,
        }),
        !t.last)
      )
        return
      let { fx: o, point: s, skill: e, tint: n, age: r } = t,
        c = o.target && e.aim(o.v(), e.hits.length - 1),
        a = s
      for (let l = 0; l < e.hits.length; l++) {
        let i = e.aim(o.v(), l)
        c && i.sub(c).add(s)
        let d = o.v().lerpVectors(a, i, 0.5).setY(0).setLength(0.57),
          p = r - l * 0.034,
          h = o.v().lerpVectors(a, i, k(p, -0.05, 0.047))
        ;(O(o, a, h, d, 0.087, n, M(p, -0.048, 0.039, 0.074, 0.36)),
          o.burst(i, p - 0.047, n, 14, 4.12, {
            life: 0.35,
            seed: l * 58,
          }),
          (a = i))
      }
    },
  ),
  f2 = {
    view: {
      turn: -1.89,
      pitch: 0.12,
      distance: 1.61,
      lead: 0.95,
    },
    focus(t) {
      let o = k(t, 0.29, 0.87)
      return {
        distance: 2.49 - 0.98 * o,
        lead: 0.95,
        center: {
          x: 0.16,
          y: 1.15,
          z: 0.27 + 3.26 * o,
        },
      }
    },
    ...Qt(
      [
        [-0.29, 0.41, -3.27],
        [0.61, 1.21, 3.72],
      ],
      (t) => {
        let { last: o, fx: s, frame: e, age: n, tint: r, accent: c } = t
        if (
          (dt(t, {
            width: o ? 0.112 : 0.148,
            arc: o ? 0 : -0.27,
            linger: 0.29,
          }),
          !!o)
        )
          for (let a of [-1, 1]) {
            let l = D(s, e.forward, 0, a),
              i = s.offset(s.at(0.29).root, l, 0.27).addScaledVector(v, 0.36),
              d = s.offset(t.point, l, 0.13)
            ;(O(s, i, d, l, 0.104, r, M(n, -0.113, -0.016, 0.034, 0.33)),
              St(s, d, e.forward, 0.72, 0.041, c, M(n, -0.07, 0.01, 0.052, 0.27)))
          }
      },
    ),
    reaction: {
      lift: 0.33,
      push: 1.28,
    },
  },
  m2 = {
    view: {
      turn: -2.04,
      pitch: 0.13,
      distance: 1.47,
      lead: 1.14,
    },
    ...Qt(
      [
        [0.33, 1.42, 1.64],
        [0.34, 2.06, 1.83],
      ],
      (t) => {
        ;(dt(t, {
          bend: t.last ? 0.23 : -0.26,
          arc: -0.39,
          width: 0.091,
        }),
          t.last &&
            dt(t, {
              origin: t.frame.tip,
              radius: 0.41,
              twist: 0.5,
              width: 0.061,
              tint: t.accent,
            }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1],
      lift: 0.67,
      push: 0.93,
    }),
  },
  _2 = Qt([[0.03, 1.24, 1.63]], (t) => {
    for (let o = 0; o < 3; o++)
      dt(t, {
        origin: o === 1 ? t.frame.shield : t.frame.tip,
        arc: -0.79,
        bend: 0.41 * (o - 1),
        width: 0.106,
      })
    t.fx.mist(t.fx.floor(t.point), t.age * 1.37, 1.06, t.tint, 11)
  }),
  g2 = {
    view: {
      turn: -2.49,
      pitch: 0.22,
      distance: 1.59,
      lead: 1.05,
    },
    ...Qt(
      [
        [-1.38, 1.41, 1.73],
        [-0.53, 0.88, 2.08],
        [0.53, 1.43, 2.19],
        [1.36, 1.05, 2.07],
      ],
      (t) => {
        let o = t.index % 2 ? 1 : -1
        ;(dt(t, {
          arc: 0.76,
          bend: o * 0.68,
          width: 0.092,
        }),
          dt(t, {
            origin: o < 0 ? t.frame.shield : t.frame.tip,
            arc: 0.11,
            bend: -o * 0.69,
            width: 0.059,
            tint: t.accent,
            delay: 0.038,
          }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.41,
      push: 0.93,
    }),
  }
function b2(t, o, s, e) {
  let { point: n, fx: r, frame: c, age: a, tint: l, accent: i, flight: d } = t,
    p = r.offset(n, v, 3.27),
    h = d * 0.43
  dt(
    {
      ...t,
      age: a + d - h,
      flight: h,
    },
    {
      end: p,
      arc: 0.71,
      width: 0.074,
    },
  )
  for (let u = 0; u < o; u++) {
    let f = u % 2 ? -1 : u === 0 ? 0 : 1,
      m = r.offset(n, D(r, c.forward, 0), f * s).addScaledVector(c.forward, e * u),
      _ = r.v().lerpVectors(p, m, 0.64).addScaledVector(v, 2.32),
      g = a - 0.063 * u,
      b = M(g, -0.25, -0.067, 0.071, 0.39),
      w = r.v().lerpVectors(_, m, k(g, h - d, 0))
    ;(r.light.line(_, w, 0.105, l, b),
      r.light.line(_, w, 0.023, i, b * 1.37),
      r.glint(w, 0.31, i, b),
      r.wave(r.floor(m), g, 0.97, 0.44, l),
      r.burst(m, g, l, 25, 4.16, {
        lift: 0.8,
        life: 0.47,
        seed: 35 * u,
      }))
  }
}
var w2 = Qt(
    [
      [-0.85, 1.44, 1.61],
      [0.98, 0.83, 1.82],
      [0.54, 1.22, 2.27],
      [0.18, 0.065, 2.18],
    ],
    (t) => {
      t.last
        ? b2(t, 3, 0.92, 0)
        : dt(t, {
            arc: 0.92,
            bend: t.index * 0.37 - 0.33,
            width: 0.082,
          })
    },
  ),
  v2 = {
    view: {
      turn: -2.14,
      pitch: 0.12,
      distance: 1.53,
      lead: 1.17,
    },
    ...Qt(
      [
        [-0.14, 1.28, 2.08],
        [0.12, 1.06, 2.19],
      ],
      (t) => {
        let o = t.last ? 1 : -1
        ;(dt(t, {
          arc: 0.29 * o,
          bend: 0.21 * o,
          width: 0.112,
        }),
          uc(t, {
            arc: -0.19 * o,
            width: 0.063,
            tint: t.accent,
            delay: 0.055,
          }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1],
      lift: 0.12,
      push: 0.58,
    }),
  },
  y2 = {
    view: {
      turn: -1.95,
      pitch: 0.17,
      distance: 1.64,
      lead: 1.08,
    },
    ...Qt(
      [
        [-0.26, 1.21, 2.59],
        [0.08, 1.13, 2.71],
        [0.27, 1.32, 2.64],
        [0.08, 1.16, 2.78],
      ],
      (t) => {
        let { fx: o, index: s, skill: e, age: n, tint: r, last: c } = t
        dt(t, {
          arc: c ? 0.92 : 0.24,
          width: c ? 0.144 : 0.068,
          bend: (s - 1) * 0.34,
        })
        let a = e.contacts.at(-1)
        for (let l = 0; l < 3; l++) {
          if (!c && s !== l) continue
          let i = D(o, t.axis, (TAU * l) / 3 + 0.68),
            d = o.offset(o.target ? t.point : e.aim(o.v(), l), i, 0.72),
            p = o.t - a,
            h = c ? M(p, -0.43, -0.17, -0.03, 0.17) : M(n, 0, 0.06, 0.12, 0.47)
          ;(St(o, d, i, 0.34, 0.071, r, h),
            c &&
              dt(t, {
                origin: d,
                arc: 0.13,
                width: 0.074,
                tint: t.accent,
              }))
        }
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.37,
      push: 0.83,
    }),
  },
  M2 = {
    view: {
      turn: -1.95,
      pitch: 0.17,
      distance: 1.55,
      lead: 0.98,
    },
    ...Qt(
      [
        [0.32, 1.25, 2.06],
        [0.27, 1.21, 2.11],
        [0.22, 1.25, 2.16],
        [0.18, 1.22, 2.21],
      ],
      (t) => {
        if (
          (dt(t, {
            phase: t.index * 1.57,
            twist: 0.29,
            radius: 0.52 - t.index * 0.11,
            width: 0.09,
          }),
          !t.last)
        )
          return
        let { fx: o, point: s, side: e, vertical: n, age: r, accent: c } = t
        for (let a of [e, n]) {
          let l = 0.88 * easeOutCubic(r / 0.24),
            i = o.offset(s, a, -l),
            d = o.offset(s, a, l)
          o.light.line(i, d, 0.067, c, M(r, 0, 0.039, 0.072, 0.29))
        }
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 0.16,
      push: 0.49,
    }),
  },
  k2 = Qt(
    [
      [-0.16, 0.86, 1.64],
      [0.06, 1.42, 1.89],
      [0.14, 0.06, 1.68],
    ],
    (t) => {
      t.last
        ? b2(t, 3, 0.21, 0.64)
        : dt(t, {
            radius: 0.39,
            twist: 0.62,
            arc: 0.61,
            width: 0.134,
          })
    },
  ),
  V2 = {
    view: {
      turn: -2.32,
      pitch: 0.19,
      distance: 1.8,
      lead: 1.3,
      center: {
        x: 0,
        y: 1.13,
        z: 1.3,
      },
    },
    ...Qt(
      [
        [-0.6, 1.3, 2.02],
        [-0.32, 0.91, 2.22],
        [-0.08, 1.25, 2.56],
        [0.16, 1.39, 2.72],
        [0.23, 1.18, 2.87],
        [0.24, 1.24, 2.96],
      ],
      (t) => {
        let { index: o, last: s, frame: e, tint: n, accent: r } = t,
          c = o % 2 ? 1 : -1
        ;(dt(t, {
          bend: 0.68 * c,
          width: 0.068 + 0.011 * o,
          arc: 0.38,
        }),
          uc(t, {
            origin: c < 0 ? e.shield : e.tip,
            bend: -0.52 * c,
            width: 0.078,
            arc: 0.2,
            delay: 0.024,
            tint: r,
          }),
          s &&
            dt(t, {
              twist: 0.71,
              radius: 0.31,
              width: 0.153,
              linger: 0.37,
              tint: n,
            }))
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2, 3, 4, 5],
      lift: 0.36,
      push: 0.92,
    }),
  }
var fc = [0.035, 0.24, 1],
  Wn = [0.041, 0.87, 1],
  is = [0.71, 0.98, 1],
  X1 = [0.61, 0.058, 1],
  _c = [1, 0.52, 0.11]
function mc(t, o, s, e, n, r) {
  let c = k(s, e - 0.255, e),
    a = k(s, 0, 0.21),
    l = k(s, e * 0.39, e - 0.245)
  if (r) {
    let f = n % 6,
      m = s * 3.49 + f * 0.54 + (n >= 6 ? Math.PI : 0),
      _ = t.offset(o, D(t, v, m), (1.69 - f * 0.121) * a * (1 - c))
    return ((_.y += 0.17 + (4.72 - f * 0.51 - 1.07 * l) * (1 - c)), _)
  }
  let i = ((n + 0.5) * TAU) / 12 + s * 0.76 + l * 0.54,
    d = (1.14 + l * 0.91) * a * (1 - c),
    p = D(t, v, i),
    h = t.offset(o, p, d),
    u = 2.92 + l * 0.37
  return ((h.y += u * (1 - c) + 0.17), h)
}
function S2(t, o, s, e, n, r, c, a) {
  let l = M(e, -n, -0.53 * n, 0.025, 0.24)
  if (!l) return
  let i = clampRef(1 + e / n),
    d = clampRef(1 + (e - 0.183) / n)
  if (d === i) return t.glint(s, 0.23 * c, r, l * 1.24)
  let p = t.v().subVectors(s, o).cross(v).setLength(a)
  p.y = Math.abs(a) * 0.46
  let h = (m, _) => m.lerpVectors(o, s, _).addScaledVector(p, 4 * _ * (1 - _))
  ct(t, r, l, 0.089 * c, (m, _) => h(m, d + _ * (i - d)))
  let u = h(t.v(), d),
    f = t.v()
  for (let m = 1; m <= 17; m++) {
    let _ = m / 17
    h(f, d + _ * (i - d))
    let g = Math.sin(Math.PI * (_ - 0.029)) * l
    ;(t.line(u, f, 0.053 * c, r, g * 0.83), t.line(u, f, 0.012 * c, is, g * 1.87), u.copy(f))
  }
  t.glint(f, 0.23 * c, r, l * 1.24)
}
function Vh(t, o, s, e) {
  let n = e % 2,
    r = s - 0.02 * (e % 3),
    c = M(r, 0, 0.057, 0.32, 0.73)
  if (!c) return
  let a = D(t, v, (e * TAU) / 12 + 0.22),
    l = t.v().crossVectors(v, a),
    i = n ? X1 : _c,
    d = n ? 1.79 : 1.38,
    p = n ? 0.47 : -0.38,
    h = t.offset(o, a, d).addScaledVector(l, p),
    u = r - 0.157,
    f = (y, V) => {
      if (V <= 0) {
        let S = 1 + V / 0.157
        ;(y.lerpVectors(o, h, S).addScaledVector(l, -0.91 * p * S * (1 - S)), (y.y += 1.86 * S * (1 - S)))
      } else {
        let S = V / 0.391
        ;(y
          .copy(h)
          .addScaledVector(a, (0.86 + n * 0.31) * S)
          .addScaledVector(l, p * (3.4 * S * S - S)),
          (y.y += (n ? 2.92 : 1.25) * S * (1.74 - 0.74 * S)))
      }
      return y
    },
    m = Math.min(0.391, u),
    _ = Math.max(-0.157, u - 0.236),
    g = f(t.v(), m),
    b = f(t.v(), Math.max(_, m - 0.058))
  ;(ct(t, i, c, n ? 0.169 : 0.108, (y, V) => f(y, _ + V * (m - _)), 34),
    ct(t, is, c * 1.34, 0.028, (y, V) => f(y, _ + V * (m - _)), 34),
    gt(t, b, g, 0.084, 5, s * 5 + e, i, is, c),
    t.glint(g, n ? 0.26 : 0.16, is, c))
  let w = M(u, -0.029, 0, 0.026, 0.21)
  ;(t.glint(h, 0.41, i, w),
    t.wave(h, u, 0.49, 0.31, i, 0.89),
    t.burst(h, u, i, 9, 3.9, {
      axis: v,
      spread: 0.84,
      gravity: 9,
      life: 0.51,
      seed: e * 59,
    }))
}
function Sh(t, o, s) {
  if (!(s >= 0.79)) {
    for (let e = 0; e < 12; e++) Vh(t, o, s, e)
    ;(t.burst(o, s, X1, 118, 9.42, {
      lift: 1.24,
      gravity: 8,
      life: 0.76,
    }),
      t.wave(o, s, 2.69, 0.62, _c),
      t.mist(o, s * 1.51, 1.81, X1, 14))
  }
}
function Lh(t, o) {
  let s = o.contacts.at(-1),
    e = o.impactPoint(t, o.contacts.length - 1),
    n = createActor(113, 'hero', e.x, 0, Math.PI)
  return (r, c) => {
    let a = r.clock,
      l = o.contacts.findLastIndex((f) => f <= a),
      i = a - (o.contacts[l] ?? 0),
      d = l < 0 ? 0 : M(i, 0, 0.027, 0.048, 0.17),
      p = a - s,
      h = c ? 0.3 : 1,
      u = clampRef(p / 0.42)
    ;((n.x = e.x + h * d * (l % 2 ? 0.066 : -0.066)),
      (n.y = h * (0.52 * M(a, 0.21, 0.71, s - 0.4, s) + 1.77 * u * (1 - u))),
      (n.z = e.z + h * (0.72 * easeOutCubic(u) + 0.13 * d)),
      (n.flash = d * 0.34),
      (n.opacity = 0.28 * M(a, 0, 0.19, s + 0.38, r.clip.seconds)),
      l < 0 ? setClip(n, 'idle_combat', a, !0) : setClip(n, 'hit_combat_f', i + 0.04),
      (r.actors[1] = n))
  }
}
function L2(t) {
  let o = t ? [1.73, 1.39, 1.08, 0.68, 0.47, 0.07] : [1.23, 1.67, 1.49, 1.57, 1.32, 0.04]
  return {
    view: {
      turn: t ? -2.57 : -2.08,
      pitch: t ? 0.28 : 0.13,
      distance: t ? 1.25 : 1.19,
      lead: t ? 0.46 : 0.97,
    },
    spawnTargets: t ? void 0 : Lh,
    aim(s, e) {
      return s.set(t ? 0.46 : 0.88, o[e], t ? 0.93 : 2)
    },
    tint: t ? X1 : fc,
    accent: t ? _c : Wn,
    cast(s, e, n) {
      if (s.reduced) return
      let r = s.floor(Ro(s, n, 'caster'), 0.043),
        c = n.contacts.at(-1),
        a = s.t - c,
        l = k(s.t, 0, 0.23),
        i = k(a, -0.255, 0),
        d = l * k(a, 0.56, 0.051),
        p = s.t * 0.76,
        { tint: h, accent: u } = n
      if (t)
        for (let b = 0; b < 2; b++) {
          let w = b * Math.PI + s.t * 3.49,
            y = (2.12 - 1.83 * i) * l
          ;(s.arc(r, v, y, w, 2.74, 0.044, h, d * (1 - i)),
            s.arc(r, v, y * 0.89, w + 0.6, 2.23, 0.019, u, d * (1 - i)))
        }
      else s.light.disc(r, 2.41 * l, h, d * 0.81, vt.seal, -p)
      if (i < 1) {
        let b = d * (1 - i),
          w
        for (let y = 0; y <= 12; y++) {
          let V = mc(s, r, s.t, c, y, t)
          if ((w && (!t || y % 6) && s.line(w, V, 0.014, u, b * 0.81), (w = V), y === 12)) continue
          let S = s.v().subVectors(V, r).normalize(),
            L = M(s.t - n.hits[y % 6], -0.14, -0.021, 0.049, 0.17),
            Z = s.offset(V, S, -0.39 - L * 0.21)
          ;(gt(s, s.offset(V, S, 0.18), Z, 0.121, 4, p + y, h, u, b * (0.79 + L)),
            s.glint(Z, 0.14 + L * 0.33, is, b * (0.66 + L)),
            s.arc(V, S, 0.21 + L * 0.15, y + p * 4, 4.32, 0.015, u, b, 16))
        }
        for (let y = 0; y < 48; y++) {
          let V = (y * 0.618 + s.t * (1.12 + 0.38 * Math.sin(y * 2.44))) % 1,
            S = (1.53 + 0.49 * Math.cos(y * 2.4)) * (1 - i),
            L = s.offset(r, D(s, v, (y * TAU) / 48 + p), S)
          ;((L.y += 0.14 + (1 - V) * 2.52),
            s.light.line(
              L,
              s.offset(L, v, 0.31 + 0.19 * Math.cos(y)),
              0.021,
              y % 3 ? u : is,
              b * Math.sin(Math.PI * V),
            ))
        }
      }
      if (a < 0) return
      if (t) return Sh(s, r, a)
      let f = k(a, 0.38, 0.021),
        m = s.offset(r, v, 5.32)
      s.light.line(r, m, 0.61, h, f * 0.94, vt.shaft, 0, 1)
      let _ = M(a, 0, 0.107, 0.24, 0.69),
        g = easeOutCubic(a / 0.55)
      if (_)
        for (let b = 0; b < 12; b++) {
          let w = mc(s, r, c - 0.255, c, b, !1),
            y = s.v().subVectors(w, r).setY(0).normalize(),
            V = s.v().crossVectors(v, y),
            S = s.offset(r, y, 0.39 + g * 1.81),
            L = s.offset(S, y, -0.26).addScaledVector(v, 0.12),
            Z = s.offset(S, y, 0.46 * g).addScaledVector(v, (0.21 + 0.96 * (b % 2)) * _)
          gt(s, L, Z, 0.14 * _, 5, a * 8, b % 2 ? fc : X1, Wn, _)
          let Q = 0.46 * (1 - g)
          ct(s, b % 2 ? Wn : fc, _ * 0.93, 0.123, (P, A) => {
            let F = 4 * (1 - A) * A
            P.lerpVectors(r, Z, A)
              .addScaledVector(v, Q * F)
              .addScaledVector(V, F * 0.29)
          })
          let j = s
            .offset(r, y, 0.39 + 2.27 * easeOutCubic(0.13 / 0.55))
            .addScaledVector(v, 0.21 + 0.96 * (b % 2))
          s.burst(j, a - 0.13, b % 2 ? Wn : is, 8, 3.49, {
            axis: y,
            lift: 0.87,
            spread: 0.55,
            seed: b * 57,
            life: 0.51,
          })
        }
      ;(s.light.line(r, m, 0.19, is, f * 1.62),
        s.light.flare(r, 2.86, 0.106, u, f * 1.51),
        s.wave(r, a, 3.34, 0.57, u, 1.18),
        s.wave(r, a - 0.109, 2.47, 0.52, h),
        s.burst(r, a, u, 179, 10.77, {
          lift: 0.85,
          gravity: 6.4,
          life: 0.76,
        }))
      for (let b = 0; b < 24; b++) {
        let w = D(s, v, (b * TAU) / 24),
          y = (2.12 + 0.72 * Math.cos(b * 2.38)) * easeOutCubic(a / 0.58),
          V = s.offset(r, w, y)
        V.y += y * (0.26 + 0.23 * Math.cos(b * 2.06))
        let S = s.v().lerpVectors(r, V, 0.52 + a * 0.44)
        ;(s.light.line(S, V, 0.036, b % 2 ? u : is, d * 1.6), s.glint(V, 0.13, u, d))
      }
    },
    projectile(s, e, n, r, c, a, l) {
      let { hits: i, contacts: d, accent: p, tint: h } = l,
        u = i[c],
        f = d[c] - u,
        m = c === i.length - 1,
        _ = c % 2 ? 'shield' : 'tip',
        g = n[_],
        b = M(r + f, -0.13, -0.014, 0.012, 0.13)
      if (
        (s.glint(r < -f ? s.current[_] : g, 0.32 * a, p, b * (s.reduced ? 0.48 : 1)),
        s.flash(e, r, a * (m ? 1.57 : 0.88), is),
        s.burst(e, r, h, 36, 5.92 * a, {
          lift: 0.42,
          life: 0.5,
          seed: c * 19,
        }),
        s.reduced)
      ) {
        s.light.line(g, e, 0.045, h, M(r, -f, 0, 0.04, 0.19))
        return
      }
      S2(s, g, e, r, f, p, a, c % 2 ? -0.52 : 0.52)
      let w = s.floor(Ro(s, l, 'caster'), 0.043)
      for (let y = 0; y < 2; y++) {
        let V = mc(s, w, u, d.at(-1), c + y * 6, t),
          S = m ? 0 : (y + 1) * Math.min(0.075, (i[c + 1] - d[c]) * 0.31)
        S2(s, V, e, r - S, f, y ? h : p, 0.81 * a, y ? 0.66 : -0.66)
      }
    },
  }
}
var z2 = L2(!1),
  Z2 = L2(!0)
var gc = [1, 0.52, 0.13]
function En(t, o) {
  let { fx: s, frame: e, skill: n, index: r, origin: c, size: a, tint: l } = t,
    i = s.t - n.hits[r],
    d = M(i, 0, 0.03, 0.17, 0.49)
  if (!d) return
  let p = o < 0 ? e.normal : s.v().subVectors(e.tip, e.base).normalize(),
    h = D(s, p, 0.24, o),
    u = s.offset(c, p, -0.17),
    f = s.offset(u, h, 1.71 * i).addScaledVector(p, -0.94 * i)
  f.y += 1.75 * i - 6.2 * i * i
  let m = D(s, h, i * 23)
  ;(St(s, f, m, 0.126, 0.027, gc, d * 1.52), s.light.flare(f, 0.087, 0.087, gc, d * 0.24))
  let _ = s.offset(c, p, i * 0.43).addScaledVector(v, i * 0.73)
  s.veil.flare(_, 0.13 + i * 0.31, 0.12 + i * 0.49, l, d * 0.41, T.mist, r)
  let g = k(i, 0.14, 0.02) * d
  if (g)
    for (let b of [-1, 1]) {
      let w = s.offset(c, h, b * 0.38 * a).addScaledVector(p, 0.19 * a)
      s.light.line(c, w, 0.074 * a, gc, g * 1.21)
    }
}
function Wt(t, o, s, e, n = t.axis) {
  let { fx: r, point: c, size: a, age: l, tint: i, accent: d } = t,
    p = M(l, -0.14, -0.029, 0.061, 0.39)
  if (!p) return
  let h = k(l, -0.15, 0),
    u = s * a * (1.03 - 0.69 * h + 0.98 * easeOutCubic(l / 0.43))
  for (let f = 0; f < o; f++) {
    let m = (f * TAU) / o + e,
      _ = D(r, n, m),
      g = r.offset(c, _, u),
      b = r.offset(c, _, u * 0.68)
    ;(r.arc(c, n, u, m, (TAU / o) * 0.69, 0.018 * a, i, p * 1.3, 17),
      r.light.line(b, g, 0.026 * a, d, p * 1.84),
      St(r, g, _, 0.163 * a, 0.025 * a, d, p))
  }
}
function zo(t, o, s, e, n) {
  let { fx: r, point: c, axis: a, bloom: l, fade: i, size: d, tint: p, accent: h } = t
  if (!i) return
  let u = r.offset(c, a, s * l * d)
  for (let f = 0; f < o; f++) {
    let m = D(r, a, n + (TAU * f) / o, e * d),
      _ = r.offset(c, m, l * 0.76).addScaledVector(a, -0.39 * d),
      g = r.offset(u, m, 0.26)
    ;(r.light.line(_, g, 0.058 * d, p, i * 0.93),
      r.light.line(_, g, 0.011 * d, h, i * 2.45),
      r.glint(g, 0.119 * d, h, i))
  }
}
function Ze(t, o, s) {
  let { fx: e, point: n, size: r, age: c, bloom: a, fade: l, tint: i, accent: d } = t
  if (!l) return
  let p = e.floor(n),
    h = e.offset(n, v, o * r * a)
  for (let u = 0; u < 4; u++) {
    let f = D(e, v, (TAU * u) / 4 + c * 1.34),
      m = e.offset(h, f, 0.27 * r)
    O(e, p, m, f.multiplyScalar(s * r), 0.112 * r, u === 1 ? d : i, l)
  }
  e.burst(n, c, d, 20, o * 3.2, {
    axis: v,
    spread: 0.59,
    life: 0.54,
    gravity: 3.8,
  })
}
var zh = [1, 0.099, 0.035],
  Qe = [1, 0.63, 0.082],
  Q2 = [1, 0.28, 0.074],
  q2 = [1, 0.067, 0.28],
  Kn = [1, 0.86, 0.59],
  Yn = [0.22, 0.89, 1]
function Et(t, o, s, e) {
  return Ot(
    t,
    o,
    (n) => {
      ;(En(n, n.index % 2 ? -1 : 1), s(n))
    },
    e,
    !0,
  )
}
function a1(t, o, s) {
  let { fx: e, point: n, size: r, age: c, bloom: a, tint: l, accent: i, fade: d } = t
  if (d)
    for (let p = 0; p < s; p++) {
      let h = D(e, v, (p * TAU) / s + 0.3),
        u = e.offset(n, h, o * r * a),
        f = e.offset(n, h, o * 0.4 * r * a)
      ;((u.y += 0.34 * Math.sin(p * 2.71) * a),
        e.light.line(f, u, 0.093 * r, l, d * 0.93),
        St(e, u, h, 0.42 * r, 0.043, i, d),
        e.glint(u, 0.17 * r, i, d * k(c, 0.48, 0.073)))
    }
}
function j2(t, o, s) {
  let { fx: e, frame: n, age: r, index: c, size: a, fade: l, tint: i, accent: d } = t,
    p = e.offset(n.root, v, s),
    h = (c * TAU) / 5 + r * 4.7,
    u = e.offset(v, n.forward, 0.32).normalize()
  ;(e.arc(p, u, o, h, 2.27, 0.034 * a, i, l * 1.48, 28),
    e.arc(p, u, o * 0.91, h + 0.78, 1.08, 0.018 * a, d, l, 19))
}
var P2 = Et(zh, Qe, (t) => {
    ;(j2(t, 0.78 + t.index * 0.135, 0.76), t.last ? a1(t, 1.24, 8) : zo(t, 2, 0.8, 0.26, t.index * 1.14))
  }),
  T2 = Et(
    [1, 0.056, 0.038],
    Kn,
    (t) => {
      ;(Wt(t, 6, 0.76, 2 * t.age),
        a1(t, 1.28, 12),
        t.fx.wave(t.fx.floor(t.point), t.age - 0.126, 2.21 * t.size, 0.64, t.accent),
        t.fx.mist(t.point, t.age * 1.36, 1.11 * t.size, t.tint, 8))
    },
    (t, o, s) => {
      let { shield: e, tip: n } = t.current,
        r = M(t.t, 0.19, 1.15, s.charge, s.hits[0]),
        c = t.v().lerpVectors(n, e, 0.5)
      for (let a of [-1, 1]) {
        let l = t.v(0, a * 0.46 * o, 0.29 * o)
        O(t, e, n, l, 0.116, s.tint, r)
      }
      t.glint(c, 0.21 + 0.31 * o, Qe, r)
    },
  ),
  I2 = Et(Q2, Yn, (t) => {
    if (!t.index) return Ze(t, 1.26, 0.33)
    if (!t.last) return zo(t, 2, 0.64, 0.19, t.index * 1.61)
    ;(Wt(t, 3, 1.11, t.age * 2, v), Xt(t, 6, 1.37, -0.11, 0.33, 0.77, v))
  }),
  C2 = Et([1, 0.16, 0.37], Qe, (t) => {
    Ze(t, 1.13, 0.52)
    let o = t.fx.offset(t.frame.root, v, 0.09 + 0.99 * t.bloom)
    t.fx.arc(o, v, 0.79 * t.bloom, t.age * 6, 4.76, 0.033, t.accent, t.fade)
  }),
  A2 = Et([0.94, 0.037, 0.142], [0.98, 0.36, 0.12], (t) => {
    j2(t, 0.94 + 0.24 * t.bloom, 0.91 - 0.13 * t.index)
    let o = t.fx.floor(t.point)
    ;(t.fx.light.line(t.point, o, 0.041, t.accent, t.fade),
      t.last &&
        Wt(
          {
            ...t,
            point: o,
          },
          6,
          1.35,
          -0.75,
          v,
        ))
  }),
  R2 = Et(
    [0.085, 0.46, 1],
    [1, 0.61, 0.19],
    (t) => {
      ;(Wt(t, 3 + t.index, 0.67, t.index * 0.72),
        t.last &&
          (zo(t, 5, 1.71, 0.31, t.age * 5),
          $t(t.fx, t.point, t.axis, t.bloom * 0.43, 1.31, 0.87, t.age * 3, 0.083, t.tint, t.fade)))
    },
    (t, o, s) => {
      let e = M(t.t, 0.11, 1.33, s.charge, s.hits[0])
      for (let n of [t.current.tip, t.current.shield]) {
        let r = t.offset(n, t.current.forward, 0.51)
        for (let c = 0; c < 3; c++) {
          let a = D(t, t.current.forward, t.t * 3 + (c * TAU) / 3, 0.32 - 0.19 * o),
            l = t.offset(r, a, 1)
          ;(t.light.line(n, l, 0.039, s.accent, e), St(t, l, t.current.forward, 0.21, 0.044, s.tint, e))
        }
      }
    },
  ),
  F2 = Et(q2, Yn, (t) => {
    let { fx: o, point: s, axis: e, age: n, bloom: r, last: c, tint: a, accent: l, fade: i } = t,
      d = c ? -1 : 1
    ;($t(o, s, e, 0.63 * r, 0.46, 1.42 * d, n * 7 * d, 0.09, a, i),
      c && $t(o, s, e, 0.51 * r, -0.46, -1.42, n * 7, 0.068, l, i))
  }),
  D2 = Et([1, 0.171, 0.018], Kn, (t) => {
    let { fx: o, point: s, last: e, index: n, age: r, tint: c, bloom: a } = t
    if ((a1(t, 0.89 + n * 0.092, n + 4), e))
      for (let l = 0; l < 4; l++) {
        let i = o.offset(s, D(o, v, (l * TAU) / 4), 0.92 * a)
        o.flash(i, r - 0.106 - l * 0.033, 0.52, c)
      }
  }),
  H2 = Et([1, 0.29, 0.034], [0.99, 0.8, 0.24], (t) => {
    let { fx: o, frame: s, index: e, age: n, bloom: r, fade: c, tint: a, last: l } = t,
      i = o.floor(s.root, 0.063),
      d = (e * TAU) / 5
    ;(o.arc(i, v, 1.53 * r, d, TAU / 5, 0.033, a, c),
      l
        ? Xt(
            {
              ...t,
              point: i,
            },
            10,
            1.88,
            0.33,
            0.14,
            n,
            v,
          )
        : Wt(t, 3, 0.51, d))
  }),
  B2 = Et([0.038, 0.56, 0.93], Qe, (t) => {
    if (t.last) return zo(t, 4, 1.64, 0.46, 0.71)
    let { fx: o, frame: s, age: e, fade: n, tint: r } = t,
      c = o.offset(s.root, s.forward, -1.41).addScaledVector(v, 0.34),
      a = o.offset(o.current.root, v, 0.92)
    for (let l of [-1, 1]) {
      let i = D(o, s.forward, 0, l * (0.61 + e))
      O(o, c, a, i, 0.12, r, n)
    }
  }),
  G2 = Et([1, 0.32, 0.109], [1, 0.81, 0.34], (t) => {
    if (!t.last) return Ze(t, 1.42, 0.23)
    ;(zo(t, 3, 0.87, 0.36, 0.45), Wt(t, 4, 0.58, 0.78))
  }),
  U2 = Et([0.97, 0.056, 0.125], Qe, (t) => {
    ;(Ze(t, 1.66, 0.64), a1(t, 0.97, 7))
    let { fx: o, point: s, age: e, bloom: n, fade: r } = t
    $t(o, o.floor(s), v, 0.71 * n, 1.9 * n, 1.27, e * 3, 0.11, t.tint, r)
  }),
  O2 = Et([0.91, 0.062, 0.36], [0.58, 0.88, 1], (t) => {
    let { fx: o, point: s, origin: e, age: n, index: r, tint: c, last: a } = t,
      l = D(o, t.axis, (r * TAU) / 4, 0.49)
    ;(O(o, e, s, l, 0.083, c, M(n, -0.042, 0.018, 0.07, 0.27)), Wt(t, a ? 5 : 2, 0.67, r * 0.77 + n * 4))
  }),
  W2 = Et([1, 0.23, 0.046], Yn, (t) => {
    let { fx: o, point: s, age: e, last: n, tint: r, index: c } = t
    if (!n) return Wt(t, c + 2, 0.66, c)
    let a = D(o, t.axis, 0)
    for (let l = 0; l < 3; l++) {
      let i = o.offset(s, a, [0, -0.87, 0.87][l]),
        d = e - l * 0.063,
        p = o.offset(i, v, 1.51 * easeOutCubic(d / 0.49)),
        h = M(d, 0, 0.04, 0.079, 0.45)
      ;(o.light.line(i, p, 0.18, r, h),
        $t(o, i, v, 0.36, 1.43 * easeOutCubic(d / 0.42), 0.78, d * 5, 0.086, Yn, h))
    }
  }),
  E2 = Et(Q2, Kn, (t) => {
    ;(zo(t, 2, t.last ? 1.27 : 0.89, 0.34, t.last ? -0.56 : 0.56), t.last && Wt(t, 2, 0.68, -0.56))
  }),
  Y2 = Et(
    [0.99, 0.12, 0.094],
    [1, 0.81, 0.106],
    (t) => {
      if (t.last) return (a1(t, 1.37, 9), Xt(t, 3, 1.34, 0.18, -0.35, t.age * 4))
      Wt(t, 3, 0.44, (t.index * TAU) / 9)
    },
    (t, o, s) => {
      let e = t.t - s.hits.at(-1),
        n = M(e, -0.74, -0.12, -0.028, 0.08),
        r = 0.46 - 0.34 * k(e, -0.71, 0)
      for (let c = 0; c < 3; c++) {
        let a = D(t, t.current.normal, (c * TAU) / 3 + 3 * e)
        St(t, t.offset(t.current.shield, a, r), a, 0.19, 0.053, s.accent, n)
      }
    },
  ),
  K2 = Et(q2, Kn, (t) => {
    let o = (t.index * TAU) / 8
    ;(Wt(t, 4, 0.72 - t.index * 0.044, o), t.last && Xt(t, 4, 1.14, -0.28, 0.34, o))
  }),
  J2 = Et([0.74, 0.065, 0.047], Qe, (t) => {
    if (!t.last) return a1(t, 1.11, 5 + t.index)
    let { fx: o, point: s, age: e, frame: n, tint: r, fade: c, bloom: a } = t
    for (let l of [-1, 1]) {
      let i = o.offset(s, D(o, n.forward, 0), l * 0.41),
        d = o.offset(i, n.forward, 1.49 * a)
      ;(o.light.line(i, d, 0.13, r, c), o.wave(d, e - 0.13, 0.91, 0.44, Qe))
    }
  }),
  X2 = Et([1, 0.094, 0.026], [0.95, 0.76, 0.32], (t) => {
    if ((Wt(t, t.index + 2, 0.57 + 0.043 * t.index, t.age * 2 + t.index * 0.83), t.last)) {
      zo(t, 6, 2.04, 0.51, 0.42)
      let { fx: o, point: s, axis: e, age: n, bloom: r, fade: c, accent: a } = t
      for (let l = 1; l <= 3; l++) {
        let i = o.offset(s, e, l * 0.53 * r)
        o.arc(i, e, (0.59 - l * 0.107) * r, n * 5, 5.94, 0.021, a, c)
      }
    }
  })
var bc = {
  gun_skill_a_spinner_all: {
    role: 'Mobile burst',
    cooldown: 4.1,
    range: 10,
    description: 'Spin forward through five bursts to close on a group while covering your approach.',
  },
  gun_skill_b_all: {
    role: '蓄力爆发',
    cooldown: 4.5,
    range: 10,
    description: 'Hold to build a blast that breaks stance. Release as nearby enemies bunch together.',
  },
  gun_skill_c_d_merge: {
    role: '终结技',
    cooldown: 0,
    range: 9,
    description:
      'Leap and fire six shots to interrupt a cast. Two bolts answer each shot from above before the ring collapses on the group.',
  },
  gun_skill_c_upperatk: {
    role: 'Launcher',
    cooldown: 3.6,
    range: 5,
    description: 'Shoot as you spring upward to start an aerial attack above a low sweep.',
  },
  gun_skill_d_airspinatk_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 9,
    description:
      'Spin through six volleys while descending. Two spirals close around your landing and scatter bolts outward to clear space.',
  },
  gun_skill_e_ex_all: {
    role: 'Charged barrage',
    cooldown: 6.2,
    range: 13,
    description:
      'Hold to prepare a barrage. Release when a target stops moving so the piercing finish connects.',
  },
  gun_skill_f_spiralshot: {
    role: 'Quick burst',
    cooldown: 2.7,
    range: 8,
    description: 'Step in and fire two spiraling shots during a short pause between enemy attacks.',
  },
  gun_skill_g_rapid_explosion_all: {
    role: 'Area damage',
    cooldown: 6.8,
    range: 10,
    description: 'Keep firing into a packed group. The last blast catches enemies near the target.',
  },
  gun_skill_h_360d_twistshoot: {
    role: 'Area volley',
    cooldown: 4.6,
    range: 7,
    description: 'Turn in place and spread shots around you when enemies approach from several directions.',
  },
  gun_skill_i_boosterattack: {
    role: '突进',
    cooldown: 3.9,
    range: 8,
    description: 'Surge forward behind an opening burst and catch a distant target with a piercing shot.',
  },
  gun_skill_j_uppercut_a: {
    role: 'Close combo',
    cooldown: 3.2,
    range: 3,
    description: 'Step up to an enemy and follow a rising hit with a fast burst before it lands.',
  },
  gun_skill_k_uppercut_b: {
    role: 'Close blast',
    cooldown: 3.6,
    range: 3.5,
    description: 'Drive upward into a single explosion to make space when enemies crowd you.',
  },
  gun_skill_l_jumptwistshot_a_all: {
    role: 'Aerial pursuit',
    cooldown: 5.2,
    range: 9,
    description: 'Jump and twist through four bursts to keep a moving target under fire.',
  },
  gun_skill_l_jumptwistshot_b_all: {
    role: 'Aerial bombardment',
    cooldown: 5.8,
    range: 10,
    description: 'Fire through the jump, then call down three strikes where the group is gathering.',
  },
  gun_atk_2combo_all: {
    role: 'Quick volley',
    cooldown: 2.4,
    range: 8,
    description: 'Fire a pair of short bursts when there is only time for a few shots.',
  },
  gun_atk_3combo_all: {
    role: 'Delayed burst',
    cooldown: 3.6,
    range: 9,
    description: 'Fire three quick shots, then time the explosive follow-up for the end of an enemy dodge.',
  },
  gun_atk_4comboshoot_a_all: {
    role: 'Focused fire',
    cooldown: 4,
    range: 10,
    description: 'Chain four evenly spaced shots to keep pressure on one target from a safe distance.',
  },
  gun_atk_4comboshoot_b_all: {
    role: 'Heavy volley',
    cooldown: 4.4,
    range: 10,
    description: 'Fire in measured bursts and drop the last shots from above to cover a narrow path.',
  },
  gun_atk_8combo_all: {
    role: 'Sustained barrage',
    cooldown: 6.6,
    range: 12,
    description:
      'Commit to a long barrage during a stagger. The last shot pierces the line behind your target.',
  },
}
var Qh = {
  gun_skill_a_spinner_all: [
    'ember',
    x(
      'M26 206Q-19 87 126 7Q28 85 51 185ZM247 66Q268 179 143 242Q221 167 247 66Z',
      'M2 183Q11 233 83 234L46 222ZM172 3 214 16 243 48 216 29Z',
    ),
    ['swirl', 124, 129, 1.05, 54],
    ['pistol', 119, 122, 0.76, -21],
    ['ring', 119, 142, 0.94, 28],
    ['star', 188, 68, 0.47],
  ],
  gun_skill_b_all: [
    'blood',
    x(
      'M0 64 129 135 3 105ZM250 64 127 135 254 112ZM47 21 128 115 87 22Z',
      'M0 173 101 140 51 147ZM238 167 157 139 256 146ZM156 52 178 1 173 47Z',
    ),
    ['flame', 128, 118, 1.02],
    ['bore', 128, 148, 0.79],
    ['impact', 127, 146, 0.57],
    ['star', 127, 146, 0.55],
  ],
  gun_skill_c_d_merge: [
    'frost',
    x(
      'M27 86 65 38 116 11 151 11 219 41 244 103 199 67 119 48 72 62Z',
      'M43 69 122 210 68 84ZM210 75 138 211 187 107ZM115 76 129 194 140 82 128 31ZM31 201 107 224 54 192ZM232 199 151 223 194 196Z',
    ),
    ['eclipse', 128, 110, 1.04],
    ['battery', 128, 113, 0.93],
    ['ground', 129, 218, 0.83],
    ['star', 128, 213, 0.6],
  ],
  gun_skill_c_upperatk: [
    'rose',
    x(
      'M0 227 145 25 86 155ZM188 251 196 33 218 162ZM223 243 227 123 241 166Z',
      'M61 243 140 60 136 119ZM157 250 182 103 182 172ZM14 127 94 32 41 125Z',
    ),
    ['rush', 111, 146, 1.15, -73],
    ['hero', 90, 163, 0.7, -39],
    ['pistol', 161, 98, 0.73, -71],
    ['star', 165, 37, 0.52],
  ],
  gun_skill_d_airspinatk_all: [
    'dusk',
    x(
      'M126 4 200 198 126 150 54 198ZM4 93Q34 203 116 241L54 222ZM253 67Q230 201 153 240L212 219Z',
      'M81 46 132 195 88 122ZM178 33 176 115 126 195ZM9 211 113 235 57 219Z',
    ),
    ['plume', 55, 112, 0.83, 172],
    ['plume', 199, 98, 0.85, -154],
    ['slinger', 130, 113, 0.75, 12],
    ['ring', 124, 129, 0.94, -15],
    ['impact', 127, 214, 0.51],
  ],
  gun_skill_e_ex_all: [
    'sky',
    x(
      'M4 233 94 87 49 216ZM57 256 240 102 171 184ZM145 254 221 135 205 198Z',
      'M0 111 195 55 95 102ZM14 145 172 64 56 105ZM161 217 201 115 201 154Z',
    ),
    ['rush', 126, 118, 1.28, -35],
    ['reticle', 162, 97, 0.68],
    ['slug', 90, 177, 0.86, -33],
    ['star', 184, 115, 0.49],
  ],
  gun_skill_f_spiralshot: [
    'plum',
    x(
      'M7 138C15 26 188-44 236 84Q128-19 7 138ZM249 122C209 245 92 252 54 192Q117 294 249 122Z',
      'M10 158Q81 272 173 163Q88 247 10 158ZM78 91Q189 4 222 140Q177 35 78 91Z',
    ),
    ['swirl', 130, 128, 1.13, -22],
    ['slug', 141, 130, 0.85, -49],
    ['ring', 122, 137, 0.58, 42],
  ],
  gun_skill_g_rapid_explosion_all: [
    'ember',
    x(
      'M19 48 107 87 127 187 214 104 154 193 126 249 61 199 99 135Z',
      'M0 84 54 76 2 65ZM90 0 84 46 119 13ZM182 241 204 165 195 251ZM237 156 252 196 252 162Z',
    ),
    ['impact', 58, 70, 0.48, 28],
    ['impact', 202, 136, 0.6, 51],
    ['impact', 100, 177, 0.77, 12],
    ['slug', 143, 94, 0.72, 131],
    ['star', 75, 147, 0.56],
  ],
  gun_skill_h_360d_twistshoot: [
    'sun',
    x(
      'M26 86 0 128 26 175 10 128ZM230 88 256 127 230 172 246 127ZM79 219 130 255 185 217 130 236Z',
      'M104 162 129 39 151 163 130 126ZM0 49 79 82 43 57ZM256 62 175 85 224 60Z',
    ),
    ['halo', 127, 127, 0.97, 32],
    ['pistol', 70, 128, 0.56, -28, -1],
    ['pistol', 179, 118, 0.57, 14],
    ['ring', 128, 162, 0.86, -15],
    ['star', 214, 109, 0.43],
  ],
  gun_skill_i_boosterattack: [
    'sky',
    x(
      'M0 46 252 78 87 85ZM0 117 230 95 0 160ZM0 202 250 122 82 207Z',
      'M0 89 143 100 48 102ZM43 242 222 137 145 217ZM0 187 154 124 102 160Z',
    ),
    ['rush', 137, 116, 1.12, -9],
    ['hero', 91, 145, 0.82, 17],
    ['slug', 174, 96, 0.65, -12],
    ['star', 211, 81, 0.46],
  ],
  gun_skill_j_uppercut_a: [
    'sun',
    x(
      'M48 231Q216 172 223 30Q244 149 101 242ZM26 115 117 11 93 98Z',
      'M113 247Q222 175 238 74Q235 172 157 231ZM17 89 88 34 31 98Z',
    ),
    ['rush', 109, 112, 1.09, -53],
    ['fist', 82, 157, 0.76, 11],
    ['slug', 171, 82, 0.64, -57],
    ['star', 193, 42, 0.39],
  ],
  gun_skill_k_uppercut_b: [
    'blood',
    x(
      'M25 214 67 44 117 125 145 14 178 104 235 73 202 196 168 232Z',
      'M0 206 57 145 44 194ZM255 136 177 220 225 154ZM60 105 3 41 29 99Z',
    ),
    ['impact', 147, 78, 0.85],
    ['flame', 84, 132, 0.82, -11],
    ['fist', 148, 157, 0.87, 22],
    ['star', 171, 84, 0.58],
  ],
  gun_skill_l_jumptwistshot_a_all: [
    'rose',
    x(
      'M14 213Q18 89 238 30Q86 93 14 213ZM231 235Q233 86 18 28Q178 124 231 235Z',
      'M0 251 63 130 39 211ZM254 229 206 121 248 185ZM87 18 146 82 108 17Z',
    ),
    ['wing', 128, 132, 1.05, -11],
    ['pistol', 107, 125, 0.67, -42],
    ['pistol', 157, 167, 0.67, 29, -1],
    ['star', 84, 110, 0.37],
  ],
  gun_skill_l_jumptwistshot_b_all: [
    'sky',
    x(
      'M12 41 54 220 48 17ZM91 25 113 238 138 35ZM200 19 175 224 241 53Z',
      'M11 231 108 215 24 193ZM94 234 221 195 161 230ZM15 88 62 188 52 132Z',
    ),
    ['cloud', 123, 46, 0.97, 8],
    ['slug', 62, 115, 0.57, 107],
    ['slug', 194, 146, 0.57, 106],
    ['slug', 122, 133, 0.78, 106],
    ['ground', 105, 227, 0.72],
  ],
  gun_atk_2combo_all: [
    'ember',
    x(
      'M0 130 212 7 94 109ZM25 256 249 109 173 203Z',
      'M0 101 176 20 85 44ZM4 235 208 106 88 164ZM94 249 230 158 149 229Z',
    ),
    ['rush', 137, 152, 1.08, -25],
    ['slug', 89, 95, 0.76, -32],
    ['slug', 155, 159, 0.87, -32],
    ['star', 214, 121, 0.43],
  ],
  gun_atk_3combo_all: [
    'blood',
    x(
      'M8 62 86 15 238 51 158 74 245 110 169 135 236 185 120 224 25 213 155 150Z',
      'M0 122 90 91 88 103ZM255 19 199 84 231 67ZM253 235 201 152 233 191Z',
    ),
    ['eclipse', 104, 138, 0.84],
    ['slug', 136, 63, 0.67, -9],
    ['slug', 90, 134, 0.72, -9],
    ['slug', 128, 199, 0.77, -9],
    ['impact', 210, 111, 0.42],
  ],
  gun_atk_4comboshoot_a_all: [
    'rose',
    x(
      'M5 6 79 43 42 79ZM251 5 216 82 175 44ZM251 250 169 218 217 174ZM3 250 36 174 80 220Z',
      'M130 0 140 66 117 66ZM0 128 67 111 67 137ZM254 125 191 138 191 115ZM128 255 116 189 142 189Z',
    ),
    ['bore', 125, 125, 0.68, 38],
    ['reticle', 125, 125, 0.96, 38],
    ['star', 123, 123, 0.49],
  ],
  gun_atk_4comboshoot_b_all: [
    'ember',
    x(
      'M11 213 57 12 71 163ZM84 224 166 4 152 143ZM159 230 252 29 225 173Z',
      'M13 18 23 161 37 83ZM96 12 90 123 124 42ZM201 20 151 174 173 75Z',
    ),
    ['flame', 136, 114, 0.98, 141],
    ['slug', 125, 112, 0.98, 125],
    ['ground', 61, 205, 0.88, 14],
    ['star', 71, 190, 0.56],
  ],
  gun_atk_8combo_all: [
    'sun',
    x(
      'M0 157 129 78 253 158 201 139 236 209 128 163 31 212 64 132Z',
      'M0 177 88 130 47 179ZM193 133 254 154 251 191ZM110 10 130 86 143 10ZM17 19 85 86 39 60Z',
    ),
    ['impact', 127, 126, 1.07],
    ['slinger', 128, 148, 0.84, -8],
    ['star', 27, 96, 0.49],
    ['star', 210, 51, 0.49],
  ],
}
var $2 = {
    pitch: 0.91,
    edge: 'pulse',
    hit: 'hit_hero',
    swing: 'dash',
    shot: 'pulse',
  },
  qh = {
    tint: [1, 0.119, 0.07],
    accent: [1, 0.73, 0.21],
    source: 'caster',
    turn: -1.95,
    pitch: 0.17,
    distance: 1.55,
    lead: 0.68,
  },
  N2 = Ut(qh, [
    {
      ...P2,
      ...a2,
      clip: 'gun_skill_a_spinner_all',
      label: 'Spinning burst',
      style: 'volley',
      hits: [0.31, 0.47, 0.63, 0.83, 0.98],
    },
    {
      ...T2,
      ...i2,
      clip: 'gun_skill_b_all',
      label: 'Charged blast',
      style: 'nova',
      hits: [1.71],
      charge: 1.47,
    },
    {
      ...I2,
      ...z2,
      clip: 'gun_skill_c_d_merge',
      label: '弹幕风暴',
      style: 'storm',
      hits: [0.22, 0.87, 1.09, 1.28, 1.48, 1.67],
    },
    {
      ...C2,
      ...l2,
      clip: 'gun_skill_c_upperatk',
      label: 'Rising shot',
      style: 'flare',
      hits: [0.258],
    },
    {
      ...A2,
      ...Z2,
      clip: 'gun_skill_d_airspinatk_all',
      label: 'Diving barrage',
      style: 'barrage',
      hits: [0.26, 0.39, 0.52, 0.65, 0.78, 0.91],
    },
    {
      ...R2,
      ...d2,
      clip: 'gun_skill_e_ex_all',
      label: 'Charged barrage',
      style: 'lance',
      hits: [1.56, 1.83, 2.11, 2.36],
      charge: 1.44,
    },
    {
      ...F2,
      ...p2,
      clip: 'gun_skill_f_spiralshot',
      label: 'Spiral shot',
      style: 'flare',
      hits: [0.36, 0.68],
    },
    {
      ...D2,
      ...h2,
      clip: 'gun_skill_g_rapid_explosion_all',
      label: 'Rapid explosions',
      style: 'nova',
      hits: [0.304, 0.694, 1.108, 1.496, 1.9, 2.206],
    },
    {
      ...H2,
      ...u2,
      clip: 'gun_skill_h_360d_twistshoot',
      label: 'Turning volley',
      style: 'volley',
      hits: [0.32, 0.62, 0.92, 1.21, 1.55],
    },
    {
      ...B2,
      ...f2,
      clip: 'gun_skill_i_boosterattack',
      label: 'Boost shot',
      style: 'lance',
      hits: [0.24, 0.62],
    },
    {
      ...G2,
      ...m2,
      clip: 'gun_skill_j_uppercut_a',
      label: 'Uppercut burst',
      style: 'barrage',
      hits: [0.39, 0.59],
    },
    {
      ...U2,
      ..._2,
      clip: 'gun_skill_k_uppercut_b',
      label: 'Uppercut blast',
      reaction: {
        lift: 0.86,
        push: 0.75,
      },
      style: 'nova',
      hits: [0.39],
    },
    {
      ...O2,
      ...g2,
      clip: 'gun_skill_l_jumptwistshot_a_all',
      label: 'Jumping crossfire',
      style: 'flare',
      hits: [0.47, 1.15, 1.63, 2.2],
    },
    {
      ...W2,
      ...w2,
      clip: 'gun_skill_l_jumptwistshot_b_all',
      label: 'Jumping barrage',
      style: 'storm',
      hits: [0.48, 1.18, 1.66, 2.23],
    },
    {
      ...E2,
      ...v2,
      clip: 'gun_atk_2combo_all',
      label: 'Double burst',
      style: 'barrage',
      hits: [0.55, 1.25],
    },
    {
      ...Y2,
      ...y2,
      clip: 'gun_atk_3combo_all',
      label: 'Triple shot',
      style: 'nova',
      hits: [0.317, 0.617, 0.95, 2.05],
    },
    {
      ...K2,
      ...M2,
      clip: 'gun_atk_4comboshoot_a_all',
      label: 'Rapid four',
      style: 'flare',
      hits: [0.717, 1, 1.367, 1.717],
    },
    {
      ...J2,
      ...k2,
      clip: 'gun_atk_4comboshoot_b_all',
      label: 'Heavy four',
      style: 'storm',
      hits: [0.583, 1.067, 1.55],
    },
    {
      ...X2,
      ...V2,
      clip: 'gun_atk_8combo_all',
      label: 'Full barrage',
      style: 'lance',
      hits: [0.35, 0.683, 1.167, 2.317, 2.833, 3.45],
    },
  ])
var jh = {
    details: bc,
    voice: $2,
    audio: Ia,
    skills: N2.map((t) =>
      c2({
        ...t,
        weapon: 'gunner',
      }),
    ),
  },
  Ph = Ho(jh, 'gun_')
function Th(t) {
  let o = smoothStep01((t - 1.13) / 0.19),
    s = clamp((t - 1.52) / 0.79)
  return 1.65 * o * (1 - s * s)
}
function Mg(t, o, s) {
  let e = Ph(t, o.flat(), {
      ...s,
      poseHeight: Th,
    }),
    { rounds: n, hitStops: r } = e.skill
  for (let [c, a] of e.hits.entries())
    ((a.hand = n[c].hand === 'shield' ? 'left' : 'right'),
      (a.overhead = n[c].kind === 'drop'),
      (a.hitStop = c === n.length - 1 ? r[c] : 0))
  return e
}
var Oh = {}
defineGetters(Oh, {
  details: () => qd,
  icons: () => jd,
  skills: () => Uh,
  voice: () => Bh,
})
var x2 = Qt([[-2.54, 1.24, 2.96]], (t) => {
    let { fx: o, axis: s, point: e, origin: n, age: r, tint: c, accent: a, flight: l, scale: i } = t
    dt(t, {
      width: 0.167,
      linger: 0.38,
    })
    let d = r + l,
      p = o.offset(n, s, -0.93)
    for (let h = 0; h < 4; h++) {
      let u = k(d, -0.23, 0),
        f = h % 2 ? 1 : -1,
        m = D(o, s, 0.79 + 1.57 * h, 0.64 - 0.39 * u),
        _ = o.offset(p, m, 1),
        g = o.offset(n, m, 0.4),
        b = M(d, -0.32, -0.08, 0.054, 0.15)
      ;(O(o, _, g, m.multiplyScalar(0.45), 0.077, c, b), St(o, _, s, 0.38, 0.042, a, b))
      let w = r - h * 0.023,
        y = M(w, -0.013, 0.055, 0.097, 0.404),
        V = D(o, s, h * 1.57 + 0.79, i),
        S = o.offset(e, V, 0.58 * easeOutCubic(w / 0.25)).addScaledVector(s, 0.73)
      O(
        o,
        e,
        S,
        o
          .v()
          .crossVectors(V, s)
          .multiplyScalar(f * 0.26),
        0.094,
        a,
        y,
      )
    }
  }),
  td = {
    view: {
      turn: -0.78,
      pitch: 0.21,
      distance: 1.14,
      lead: -0.24,
    },
    strikes: ['contact', 'contact'],
    spawnTargets: Tt(
      {
        beats: [0],
        lift: 0.19,
        push: 0.49,
        offset: -0.41,
      },
      {
        beats: [1],
        lift: 0.37,
        push: 0.84,
        offset: 0.92,
      },
    ),
    cast(t, o, s) {
      if (!t.reduced)
        for (let [e, n] of s.hits.entries()) {
          let r = t.t - n,
            c = e ? -1 : 1,
            a = M(r, -0.19, -0.038, 0.132, 0.69)
          if (!a) continue
          let l = t.floor(t.at(n).root, 0.052),
            i = easeOutCubic((r + 0.19) / 0.64),
            d = 0.64 + 1.37 * i
          for (let p = 0; p < 3; p++) {
            let h = (f, m) => {
              let _ = -2.01 + c * (m * 2.89 + i * 0.94 - 1.91),
                g = d - 0.101 * p + 0.33 * m
              f.set(
                g * Math.sin(_),
                (p * 0.21 + 0.21) * Math.sin(m * Math.PI) * (1 - i),
                g * Math.cos(_),
              ).add(l)
            }
            ct(t, p === 1 ? s.accent : s.tint, a * (1 - p * 0.21), p ? 0.069 : 0.155, h, 44)
            let u = t.v()
            ;(h(u, 0.94),
              t.burst(u, r, s.tint, 11, 3.66, {
                lift: 0.23,
                spread: 0.76,
                gravity: 3.2,
                life: 0.53,
                seed: p * 132,
              }))
          }
        }
    },
  },
  od = {
    ...Qt(
      {
        1: [1.71, 1.16, -0.17],
        3: [-0.58, 1.14, 4.42],
      },
      (t) => {
        dt(t, {
          bend: t.last ? 0.52 : -0.31,
          arc: 0.21,
          width: 0.114,
        })
        let o = t.fx.at(t.skill.hits[t.index - 1]).tip
        dt(t, {
          origin: o,
          arc: 0.69,
          bend: -0.47,
          width: 0.08,
          linger: 0.31,
          tint: t.accent,
        })
      },
    ),
    reaction: {
      lift: 0.42,
      push: 1.06,
    },
  },
  sd = {
    view: {
      turn: -1.32,
      pitch: 0.19,
      distance: 1.36,
      lead: 0.85,
    },
    ...Qt(
      {
        1: [0.48, 0.92, 4.81],
      },
      (t) => {
        for (let o = -2; o <= 2; o++) {
          let s = t.fx.offset(t.point, t.side, o * 0.68)
          ;((s.y -= 0.19 * Math.abs(o)),
            dt(t, {
              end: s,
              arc: 0.76 - 0.18 * Math.abs(o),
              width: o ? 0.048 : 0.095,
              delay: Math.abs(o) * 0.026,
            }),
            o &&
              t.fx.burst(s, t.age - 0.026 * Math.abs(o), t.accent, 12, 4.21, {
                lift: 0.41,
                seed: 39 * o,
              }))
        }
      },
    ),
    spawnTargets: Tt(
      ...[-1, 0, 1].map((t) => ({
        beats: t ? [1] : [0, 1],
        lift: t ? 0.15 : 0.42,
        push: t ? 0.41 : 0.96,
        offset: t * 1.21,
        delay: Math.abs(t) * 0.044,
      })),
    ),
  },
  ed = {
    view: {
      turn: -1.91,
      pitch: 0.16,
      distance: 1.44,
      lead: 0.54,
    },
    ...Qt(
      {
        1: [1.26, 1.34, 0.27],
        4: [0.24, 0.93, 0.95],
      },
      (t) => {
        ;(dt(t, {
          width: 0.093,
          arc: 0.34,
          twist: t.last ? -0.88 : 0.51,
          radius: 0.26,
        }),
          t.last &&
            dt(t, {
              origin: t.frame.tip,
              arc: 0.37,
              radius: 0.54,
              twist: 0.81,
              tint: t.accent,
            }))
      },
    ),
    spawnTargets: Tt(
      {
        beats: [0, 1],
        lift: 0.23,
        push: 0.81,
      },
      {
        beats: [3, 4],
        lift: 0.61,
        push: 0.69,
      },
    ),
  },
  nd = {
    view: {
      turn: -2.37,
      pitch: 0.12,
      distance: 1.3,
      lead: -0.47,
    },
    ...Qt(
      {
        1: [-0.52, 0.94, -0.18],
        4: [-0.22, 1.27, 1.23],
      },
      (t) => {
        let { fx: o, origin: s, point: e, age: n, tint: r, accent: c } = t
        dt(t, {
          width: 0.151,
          linger: 0.31,
        })
        let a = n + t.flight,
          l = M(a, -0.09, 0.013, 0.104, 0.342)
        for (let i of [-1, 1]) {
          let d = o.offset(t.side, v, 0.18).multiplyScalar(0.54 * i),
            p = o
              .v()
              .lerpVectors(s, e, 0.42)
              .addScaledVector(d, 1.47 * l)
          ;(O(o, s, p, d, 0.15, r, l), O(o, p, e, d.multiplyScalar(-0.37), 0.082, c, l))
        }
        o.mist(o.floor(e), n, 1.52, r)
      },
    ),
    reaction: {
      lift: 0.78,
      push: 1.28,
    },
  },
  rd = Qt(
    {
      1: [-1.57, 1.33, 0.71],
      4: [1.25, 1.22, 3.35],
      7: [-1.34, 1.64, 2.87],
      8: [-0.54, 0.83, 6.01],
    },
    (t) => {
      let { fx: o, index: s, skill: e } = t
      if (
        (dt(t, {
          width: 0.118,
          bend: s % 2 ? -0.43 : 0.39,
          arc: 0.34,
          linger: 0.28,
        }),
        !(s < 7))
      )
        for (let n of [-1, 1]) {
          let r = o.at(e.hits[s === 7 ? 5 : 6]).tip
          dt(t, {
            origin: r,
            width: 0.076,
            arc: 1.37,
            bend: n * 0.91,
            linger: 0.32,
            tint: n > 0 ? t.tint : t.accent,
          })
        }
    },
  ),
  cd = {
    ...Qt(
      {
        1: [1.25, 1.05, -5.97],
        4: [1.14, 1.05, 5],
        5: [0.43, 1.22, 8.53],
      },
      (t) => {
        for (let o of [-1, 1]) {
          if (
            (dt(t, {
              bend: o * 0.83,
              arc: 0.4,
              twist: o * 0.73,
              radius: 0.25,
              width: 0.076,
            }),
            !t.last)
          )
            continue
          let s = t.fx.offset(t.point, t.side, o * 1.36)
          dt(t, {
            end: s,
            arc: -0.52,
            width: 0.1,
            tint: t.accent,
          })
        }
      },
    ),
    reaction: {
      lift: 0.21,
      push: 0.71,
    },
  },
  ad = {
    ...Qt(
      {
        1: [1.01, 1.23, 2.33],
        4: [0.96, 1.52, 4.1],
        6: [0.67, 1.16, 3.45],
      },
      (t) => {
        if (
          (dt(t, {
            arc: t.last ? 0.33 : 0.62,
            width: 0.107,
            linger: 0.29,
          }),
          !t.last)
        )
          return
        let { fx: o, point: s, axis: e, age: n, accent: r } = t,
          c = o.offset(s, e, 1.7 * easeOutCubic(n / 0.149)),
          a = M(n, 0, 0.051, 0.114, 0.31)
        ;(o.light.line(s, c, 0.095, r, a), o.glint(c, 0.34, r, a))
      },
    ),
  },
  id = {
    ...Qt(
      [
        [0.91, 0.96, -2.18],
        [-0.33, 0.69, -2.31],
        [-1.34, 0.22, -1.42],
      ],
      (t) => {
        let { fx: o, point: s, last: e, index: n, frame: r } = t,
          c = e ? 2 : 0
        for (let a = -c; a <= c; a++) {
          let l = o.offset(s, D(o, r.forward, 0), a * 0.56)
          dt(t, {
            end: l,
            arc: 0.46 * (n + 1),
            bend: 0.21 * a,
            width: a ? 0.046 : 0.092,
            linger: 0.24,
          })
        }
      },
    ),
  },
  ld = {
    ...Qt(
      [
        [0.76, 1.34, -1.96],
        [0.57, 1.08, -2.18],
        [0.54, 1.29, -2.36],
      ],
      (t) => {
        let { index: o, last: s } = t,
          e = s ? 0.29 : 0.17
        for (let n = 0; n < o + 1; n++)
          dt(t, {
            radius: e,
            phase: n * 2.09,
            twist: 0.33 + 0.23 * o,
            width: 0.083,
            delay: 0.022 * n,
          })
      },
    ),
    spawnTargets: Tt({
      beats: [0, 1, 2],
      lift: 0.18,
      push: 0.96,
    }),
  },
  dd = {
    ...Qt([[0.15, 1.04, 0.91]], (t) => {
      for (let o of [-1, 1])
        dt(t, {
          twist: 1.43,
          phase: o * 1.57,
          radius: 0.39,
          width: 0.103,
          tint: o > 0 ? t.tint : t.accent,
          linger: 0.32,
        })
    }),
    reaction: {
      lift: 0.19,
      push: 0.69,
    },
  }
var i1 = [0.076, 0.29, 1],
  ls = [0.32, 0.94, 1],
  wc = [1, 0.32, 0.047],
  Xs = [1, 0.75, 0.24]
function vc(t, o, s, e, n, r, c, a) {
  let l = t.offset(o, s, e * 0.48),
    i = t.v().subVectors(t.light.eye, l).cross(s).normalize()
  t.veil.plane(l, i, s, 0.158 * e, 0.516 * e, r, a * 0.85, T.blade, n)
  let d = t.offset(o, s, e * 0.82),
    p = t.offset(o, s, e),
    h = D(t, s, n, e * 0.16)
  ;(gt(t, d, o, e * 0.071, 4, n, r, c, a * 0.43, 0.24), gt(t, d, p, e * 0.028, 4, n, c, r, a, 0.67))
  for (let u of [-1, 1]) {
    let f = t.offset(d, h, u).addScaledVector(s, e * 0.054)
    ;(gt(t, d, f, e * 0.037, 4, n, c, r, a), t.light.line(t.offset(d, h, 0.19 * u), o, 0.018, c, a))
  }
  t.glint(d, e * 0.098, c, a * 0.53)
}
function Ch(t, o, s, e, n) {
  let r = o.hits[s],
    c = t.t - r,
    a = M(c, -0.042, 0.027, 0.22, 0.58)
  if (!a) return
  let l = t.at(r),
    i = t.v().subVectors(l.base, l.tip).normalize(),
    d = t.offset(l.tip, i, -0.58 * easeOutCubic(c / 0.43))
  ;((d.y += 0.44 * k(c, 0, 0.54)), vc(t, d, i, 1.21, c, i1, Xs, 0.74 * a))
  let p = M(c, 0.07, 0.16, 0.28, 0.54),
    h = D(t, v, r * 2.4, 0.57),
    u = t.offset(d, i, 0.81)
  O(t, u, e, h, 0.094, s % 2 ? ls : wc, p * k(t.t, n, n - 0.27))
}
function Ah(t, o, s, e, n, r) {
  let c = M(e, 0, 0.053, 0.23, 0.79)
  if (!c) return
  let a = t.floor(o, 0.034),
    l = t.v().crossVectors(v, s),
    i = easeOutCubic(e / 0.48)
  for (let d of [-1, 1]) {
    let p = a
    for (let h = 1; h <= 13; h++) {
      let u = i * h * 0.198,
        f = t.offset(a, s, d * u)
      if (
        (f.addScaledVector(l, 0.083 * Math.sin(h * 2.7 + d)),
        t.line(p, f, 0.067, n, c * 0.91),
        t.line(p, f, 0.013, r, c * 1.74),
        h % 3 === 1)
      ) {
        let m = i * (1.29 - h * 0.087) * c,
          _ = t.offset(f, v, m).addScaledVector(s, m * 0.37 * d)
        gt(t, f, _, 0.112, 5, h, n, r, c)
      }
      p = f
    }
  }
}
var ud = {
  reaction: {
    lift: 0.43,
    push: 0.87,
  },
  view: {
    turn: -2.05,
    pitch: 0.14,
    distance: 1.61,
    lead: 0.91,
  },
  cast(t, o, s) {
    if (t.reduced) return
    let e = s.contacts.at(-1),
      n = t.t - e,
      r = Ro(t, s, 'offhand')
    for (let i of [0, 2, 3, 5, 6]) {
      let d = s.shots.find((p) => p > i)
      t.t < s.hits[i] - 0.042 || t.t > s.hits[i] + 0.58 || Ch(t, s, i, Ro(t, s, 'offhand', d), e)
    }
    let c = M(n, -1.02, -0.56, 0.111, 0.53),
      a = k(n, -0.263, 0.01),
      l = 0.63 * k(n, -0.93, -0.28)
    if (c) {
      let i = t.v().subVectors(t.light.eye, r).normalize(),
        d = t.v().crossVectors(v, i).normalize(),
        p = t.v().crossVectors(i, d),
        h = t.offset(r, i, -0.53).addScaledVector(v, 1.16 - 0.79 * a),
        u = 1.04 + 0.28 * l - 0.73 * a,
        f = c * k(n, 0.32, -0.08)
      t.veil.plane(h, d, p, u, u, i1, f * 0.61, T.seal, -l)
      for (let _ = 0; _ < 2; _++) {
        let g = _ ? ls : wc,
          b = l + _ * Math.PI
        t.arc(h, i, u, b, 3.13, 0.038, g, f * 1.28)
        for (let w = 0; w < 15; w++) {
          let y = b + w * 0.21,
            V = D(t, i, y),
            S = t.offset(h, V, u),
            L = t.offset(S, V, (0.13 + 0.28 * (w % 3 === 0)) * (1 - a))
          t.line(S, L, 0.022, g, f)
        }
      }
      let m = t.floor(r)
      t.veil.disc(m, 1.69 - a * 0.98, i1, c * 0.72, T.seal, l)
    }
    for (let i of [-1, 1]) {
      let d = i === 1 ? wc : i1,
        p = i === 1 ? Xs : ls,
        h = D(t, v, 0.22 - l + (i > 0 ? Math.PI : 0))
      if (c) {
        let u = t.offset(v, h, 0.96).normalize(),
          f = t.offset(r, u, 1 - 1.96 * a)
        vc(t, f, u, 2.86, 0.47 + i * l, d, p, c)
        let m = t.offset(f, u, 2.42),
          _ = t
            .v()
            .crossVectors(u, h)
            .multiplyScalar(i * 0.53)
        O(t, m, f, _, 0.21, d, c * a)
        let g = M(n, -0.49, -0.21, -0.043, 0.08)
        for (let b = 0; b < 3; b++) {
          let w = t.offset(m, D(t, u, l + (b * TAU) / 3), 0.46)
          ;(t.glint(w, 0.18, p, g), t.light.line(w, r, 0.033, p, g))
        }
      }
      Ah(t, r, D(t, v, l + i * 0.85), n, d, p)
    }
    ;(t.burst(r, n, Xs, 172, 9.25, {
      axis: v,
      spread: 1.25,
      life: 0.85,
    }),
      t.wave(t.floor(r), n - 0.04, 2.87, 0.64, ls),
      t.mist(r, n * 1.43, 2.17, Xs, 12))
  },
}
function Rh(t, o, s, e) {
  let n = M(s, -0.35, -0.06, 0.04, 0.24),
    r = M(s, 0, 0.057, 0.17, 0.47)
  if (!n && !r) return
  let c = easeOutCubic(s / 0.47),
    a = 1.41 - 1.26 * k(s, -0.35, 0)
  for (let l = 0; l < 4; l++) {
    let i = (l * TAU) / 4 + 3.78 * e,
      d = l % 2 ? Xs : ls,
      p = D(t, v, i),
      h = t.v().crossVectors(v, p)
    if (n) {
      let _ = t.offset(o, p, a)
      ;(t.glint(_, 0.19, d, n), t.arc(o, v, a, i - 1.26, 1.26, 0.042, d, n, 21))
    }
    if (!r) continue
    let u = t.offset(o, p, c * 1.91).addScaledVector(v, 0.64 * r),
      f = t.offset(t.v(0, 0.29, 0), h, c * 0.91)
    O(t, o, u, f, 0.21, d, r)
    let m = t.v().lerpVectors(o, u, 0.74).addScaledVector(f, 0.39)
    ;(gt(t, m, u, 0.081 * r, 4, i + s * 8, i1, d, r),
      t.glint(u, 0.22, d, r),
      t.burst(o, s, d, 21, 6.39, {
        axis: p,
        lift: 0.69,
        spread: 0.43,
        gravity: 9,
        life: 0.47,
        seed: 733 + l * 17,
      }))
  }
}
var pd = [0.683, 1.55, 1.85, 2.2],
  hd = 0.184,
  fd = {
    hits: pd,
    landingTimes: [pd.at(-1) + hd],
    view: {
      turn: -2.02,
      pitch: 0.14,
      distance: 1.43,
      lead: 0,
    },
    focus(t) {
      let o = k(t, 0.36, 1.04),
        s = k(t, 1.94, 2.57)
      return {
        center: {
          x: 0,
          y: 2.27 - 0.71 * s,
          z: -3.39 + 2.34 * o + 2.68 * s,
        },
        distance: 1.33 + 0.16 * o + 0.23 * M(t, 1.33, 1.84, 2.25, 2.77),
      }
    },
    cast(t, o, s) {
      if (t.reduced) return
      let e = s.hits.at(-1),
        n = t.t - e,
        r = t.at(e).tip,
        c = t.floor(r),
        a = n - hd,
        l = k(a, -0.301, 0),
        i = t.v().lerpVectors(r, c, l),
        d = k(t.t, s.hits[0], e)
      for (let h = 0; h < 4; h++) {
        let u = s.hits[h],
          m = k(t.t, u - 0.24, u - 0.061) * k(n, 0.57, 0.22)
        if (!m) continue
        let _ = D(t, v, (h * TAU) / 4 + 3.78 * d),
          g = t.offset(i, _, 1.24 * (1 - l) + 0.21),
          b = t.offset(v, _, 0.51 + 0.49 * (1 - d)).normalize(),
          w = t.v().lerpVectors(t.at(u).tip, g, k(t.t, u - 0.11, u + 0.22))
        vc(t, w, b, 1.22, d, h % 2 ? ls : i1, Xs, m)
        let y = t.offset(w, b, 0.81)
        t.light.line(y, i, 0.038, ls, m * k(n, -0.29, 0.017))
      }
      let p = M(n, -0.28, -0.02, 0.19, 0.47)
      ;(p &&
        ($t(t, c, v, 1.35 - 0.97 * l, r.y, 1.44, -n * 6, 0.16, ls, p),
        $t(t, c, v, 1.14 - 0.94 * l, r.y, -1.67, n * 6, 0.078, Xs, p)),
        Rh(t, c, a, d),
        t.flash(c, a, 1.15, Xs),
        t.wave(c, a, 2.72, 0.46, ls, 1.35),
        t.burst(c, a, ls, 114, 9.2, {
          lift: 0.87,
          spread: 1.29,
          life: 0.56,
        }))
    },
  }
var md = [0.042, 0.45, 0.97],
  Fh = [0.048, 0.71, 1],
  Jn = [0.58, 0.92, 1],
  Dh = [1, 0.24, 0.056],
  yc = [1, 0.64, 0.16]
function yo(t, o, s, e) {
  return Ot(
    t,
    o,
    (n) => {
      let r = n.skill.shots?.includes(n.index)
      ;(r && En(n, -1), s(n, r))
    },
    e,
  )
}
function $s(t, o, s, e = 0) {
  let { fx: n, point: r, frame: c, size: a, tint: l, accent: i, index: d, skill: p } = t,
    h = t.age - e,
    u = M(h, -0.048, 0.033, 0.097, 0.43)
  if (!u) return
  let f = p.hits[d],
    m = n.at(f - 0.061),
    _ = n.at(f + 0.061),
    g = n.v().subVectors(_.tip, m.tip).normalize(),
    b = (0.34 + 0.95 * easeOutCubic((h + 0.048) / 0.34)) * o * a,
    w = n.offset(r, c.forward, h * 1.49),
    y = n
      .v()
      .crossVectors(c.forward, g)
      .setLength(s * a),
    V = n.offset(w, g, b),
    S = n.offset(w, g, -b)
  ;(O(n, S, V, y, 0.14 * a, l, u), O(n, S, V, y.multiplyScalar(0.63), 0.051 * a, i, u * 0.72))
}
function Ns(t, o, s, e = 0) {
  let { fx: n, point: r, axis: c, size: a, tint: l, accent: i } = t,
    d = t.age - e,
    p = M(d, 0, 0.036, 0.081, 0.45)
  if (!p) return
  let h = D(n, c, o, s * a * easeOutCubic(d / 0.21)),
    u = n.offset(r, h, 1),
    f = n.offset(r, h, -1)
  ;(n.light.line(u, f, 0.095, l, p * 1.14), n.light.line(u, f, 0.017, i, p * 2.4), n.glint(u, 0.12, i, p))
}
var _d = yo(
    md,
    yc,
    (t) => {
      ;(zo(t, 4, 1.53, 0.42, 0.76), Wt(t, 4, 0.94, 0.76))
      let { fx: o, frame: s, age: e, bloom: n, fade: r, tint: c } = t,
        a = o.floor(s.root, 0.063)
      for (let l of [-1, 1]) {
        let i = D(o, s.forward, 0, l * 0.33),
          d = o.offset(a, i, 1),
          p = o.offset(d, s.forward, -1.32 * n)
        ;(o.light.line(d, p, 0.074, c, r), o.mist(p, e * 1.71, 0.47, Jn, 4))
      }
    },
    (t, o, s) => {
      let e = M(t.t, 0.16, 1.08, s.charge, s.hits[0]),
        { shield: n, normal: r, tip: c } = t.current
      for (let a of [-1, 1]) {
        let l = D(t, r, t.t * 3, a * 0.35 * o)
        O(t, c, n, l, 0.073, s.tint, e)
      }
      t.arc(n, r, 0.49 - 0.28 * o, 4 * t.t, 5.53, 0.016, yc, e)
    },
  ),
  gd = yo([0.07, 0.83, 0.74], Jn, (t) => {
    let { fx: o, point: s, frame: e, last: n, size: r, fade: c, bloom: a, accent: l } = t,
      i = o.floor(s, 0.044),
      d = D(o, e.forward, 0, r * 1.47 * a),
      p = o.offset(o.v(), e.forward, n ? 0.52 : -0.42)
    ;(O(o, o.offset(i, d, -1), o.offset(i, d, 1), p, 0.082, l, c), $s(t, 0.93, n ? -0.23 : 0.23))
  }),
  bd = yo(Fh, Dh, (t, o) => {
    let s = t.index < 2 ? 1 : -1
    if (!o) return $s(t, 1.03, 0.41 * s)
    ;(Ns(t, 0.61 * s, 1.2), t.last && (Ns(t, 0.91, 1.47, 0.064), Xt(t, 4, 1.06, -0.19, -0.44, 0.91)))
  }),
  wd = yo([0.096, 0.56, 0.97], [0.94, 0.84, 0.43], (t, o) => {
    if (!o) return Ze(t, 1.45, 0.38)
    let { fx: s, point: e, frame: n, bloom: r, fade: c, accent: a } = t,
      l = s.floor(e)
    for (let i = -2; i <= 2; i++) {
      let d = s.offset(l, D(s, n.forward, 0), i * 0.51 * r)
      O(s, e, d, s.v(0, 0.31, 0.19), 0.062, a, c)
    }
  }),
  vd = yo(
    [0.12, 0.43, 0.95],
    [0.87, 0.92, 1],
    (t) => {
      let { fx: o, point: s, frame: e, size: n, age: r, bloom: c, fade: a, tint: l, last: i } = t,
        d = o.offset(e.root, v, 0.81)
      ;($t(o, d, v, 1.27 * n, 0.38 * c, i ? -1.28 : 0.81, r * 7, 0.115, l, a),
        i &&
          Xt(
            {
              ...t,
              point: o.floor(s),
            },
            6,
            1.05,
            0.37,
            0.16,
            r,
            v,
          ))
    },
    (t, o, s) => {
      let e = M(t.t, 0.35, 0.76, s.charge, s.hits[1] + 0.1),
        n = t.offset(t.current.root, v, 0.73)
      for (let r = 0; r < 3; r++) {
        let c = D(t, v, t.t * 7 + (r * TAU) / 3),
          a = t.offset(n, c, 0.73 + o * 0.43)
        St(t, a, t.v().crossVectors(c, v), 0.49, 0.086, Jn, e)
      }
    },
  ),
  yd = yo([0.044, 0.78, 0.97], yc, (t, o) => {
    if (!o) return $s(t, 0.91, t.index === 2 ? -0.43 : 0.33)
    if ((zo(t, 2, 1.11, 0.38, 0.68), t.last)) {
      let { fx: s, point: e, age: n, axis: r, bloom: c, fade: a, tint: l } = t
      $t(s, e, r, 0.5 * c, 0.84, -0.83, -n * 4, 0.13, l, a)
    }
  }),
  Md = yo([0.21, 0.29, 1], [0.97, 0.35, 0.049], (t, o) => {
    if (!o) {
      ;($s(t, 1.12, 0.42), t.index > 1 && $s(t, 1.24, -0.35, 0.108))
      return
    }
    ;(Wt(t, 4, 0.79, t.age * 2),
      t.last &&
        (Xt(t, 8, 1.34, 0.18, 0.46, 0.71),
        t.fx.wave(t.fx.floor(t.point), t.age - 0.107, 1.86, 0.57, t.accent)))
  }),
  kd = yo([0.052, 0.65, 0.88], [0.98, 0.58, 0.16], (t, o) => {
    if (!o) return $s(t, 0.68 + 0.053 * t.index, 0.31 * (t.index % 2 ? 1 : -1))
    let s = t.index * 0.79
    ;(Ns(t, s, 1.18), t.index >= 7 && Wt(t, t.last ? 6 : 3, 0.71, s), t.last && Ns(t, s + 1.57, 1.22, 0.069))
  }),
  Vd = yo([0.089, 0.89, 0.64], [0.97, 0.89, 0.3], (t, o) => {
    let { fx: s, frame: e, index: n, age: r, bloom: c, size: a, fade: l, tint: i } = t,
      d = s.offset(e.root, v, 0.64 + n * 0.071)
    ;(s.arc(d, v, a * 1.43 * c, r * 3 + n * 1.05, 2.45, 0.042, i, l),
      o && (Ns(t, 0.21, t.last ? 1.68 : 1.14), t.last && Xt(t, 5, 1.18, -0.35, 0.26, r)))
  }),
  Sd = yo(md, [0.56, 0.96, 0.91], (t, o) => {
    if (!o) return $s(t, 0.96, 0.38)
    let { fx: s, origin: e, point: n, axis: r, last: c, index: a, tint: l, fade: i } = t
    for (let d of [-1, 1]) O(s, e, n, D(s, r, a, d * 0.32), 0.064, l, i)
    c && (zo(t, 3, 1.89, 0.46, 0.31), Ns(t, 0.01, 1.16))
  }),
  Ld = yo([0.126, 0.68, 1], [0.69, 0.65, 1], (t) => {
    $s(t, 0.87 + t.index * 0.109, t.index % 2 ? -0.37 : 0.37)
    let { fx: o, point: s, frame: e, age: n, bloom: r, fade: c, last: a, accent: l } = t,
      i = o.offset(v, e.forward, 0.57).normalize()
    ;(o.arc(s, i, 0.77 * r, n * 4, 3.92, 0.033, l, c),
      a && $t(o, s, i, 1.16 * r, -1.24 * r, 1.67, n * 7, 0.14, l, c))
  }),
  zd = yo([0.11, 0.57, 0.97], [0.92, 0.51, 0.072], (t) => {
    let { fx: o, point: s, frame: e, last: n, age: r, index: c, fade: a, tint: l } = t
    if ((Wt(t, 3 + c, 0.76, -r * 2), !!n))
      for (let i = -2; i <= 2; i++) {
        let d = o.offset(o.floor(s), D(o, e.forward, 0), i * 0.56),
          p = 0.57 * easeOutCubic(r / 0.38)
        ;(St(o, o.offset(d, v, p), v, 2 * p, 0.079, l, a),
          o.wave(d, r - 0.04 * Math.abs(i), 0.59, 0.41, t.accent))
      }
  }),
  Zd = yo([1, 0.35, 0.102], Jn, (t) => {
    let o = (t.index * TAU) / 3
    ;(zo(t, t.index + 2, 0.88, 0.33, o), t.last && (Wt(t, 3, 0.84, o), Ns(t, -0.42, 0.95, 0.084)))
  }),
  Qd = yo([0.034, 0.72, 0.87], [0.39, 1, 0.69], (t) => {
    let { fx: o, frame: s, point: e, axis: n, age: r, fade: c, bloom: a, tint: l } = t,
      i = o.offset(s.root, v, 0.68),
      d = o.offset(o.current.root, v, 0.46)
    for (let p of [-1, 1]) {
      let h = D(o, s.forward, 0.17, p * 0.78)
      O(o, i, d, h, 0.079, l, c)
    }
    ;($t(o, e, n, 0.61 * a, -0.81, -1.36, -r * 4, 0.1, l, c), Ns(t, -0.78, 1.07))
  })
var qd = {
  gun_sword_skill_01_sequence: {
    role: '蓄力射击',
    cooldown: 4.2,
    range: 12,
    description: 'Hold to brace and release a piercing shot. Use the recoil to escape a closing enemy.',
  },
  gun_sword_skill_02: {
    role: 'Low sweep',
    cooldown: 3,
    range: 2.5,
    description: 'Cut low twice to catch two enemies side by side without giving up your position.',
  },
  gun_sword_skill_03: {
    role: 'Mixed combo',
    cooldown: 3.2,
    range: 6,
    description: 'Alternate cuts and shots. Finish with a blast when the target steps beyond sword range.',
  },
  gun_sword_skill_04: {
    role: '空中爆发',
    cooldown: 4.4,
    range: 6,
    description: 'Vault forward with a cut and fire a spread from above to catch a sidestep.',
  },
  gun_sword_skill_05_sequence: {
    role: '推进横扫',
    cooldown: 5.2,
    range: 7.4,
    description: 'Hold to keep spinning as you close the gap. Release for a final cut at close range.',
  },
  gun_sword_combo_attack_01_all: {
    role: 'Pursuit combo',
    cooldown: 5,
    range: 8,
    description: 'Weave shots between advancing cuts to keep hitting an enemy that retreats between swings.',
  },
  gun_sword_combo_attack_02_all: {
    role: 'Heavy burst',
    cooldown: 6.4,
    range: 9,
    description: 'Open with a cut and a shot. Save the slower follow-up for a staggered target.',
  },
  gun_sword_combo_attack_03_all: {
    role: '终结技',
    cooldown: 0,
    range: 10,
    description:
      'Weave shots between five cuts. Fire twice in quick succession to call down two crossing blades and break the enemy line.',
  },
  gun_sword_combo_attack_04_all: {
    role: 'Mobile volley',
    cooldown: 6.8,
    range: 12,
    description: 'Turn through the enemy line, then fire a wide burst to catch scattered targets.',
  },
  gun_sword_combo_attack_05_all: {
    role: 'Long pursuit',
    cooldown: 7.4,
    range: 13,
    description:
      'Follow a fleeing target with alternating cuts and shots. The last shot pierces enemies in line.',
  },
  gun_sword_combo_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 8,
    description:
      'Gather a spectral blade with each aerial cut. The last swing sends all four through the whirlwind to strike the ground.',
  },
  gun_sword_combo_attack_air_shoot_all: {
    role: 'Aerial volley',
    cooldown: 4.2,
    range: 9,
    description: 'Fire three times from the air. The last burst spreads across enemies below you.',
  },
  gun_sword_combo_attack_shoot_all: {
    role: '远程爆发',
    cooldown: 3.8,
    range: 10,
    description: 'Keep your distance and chain three pistol bursts while a close approach is unsafe.',
  },
  gun_sword_dodge_shoot_b: {
    role: 'Evade and fire',
    cooldown: 3.7,
    range: 9,
    description: 'Fire a twisting shot as you retreat. Create space when an enemy gets too close.',
  },
}
var jd = {
  gun_sword_skill_01_sequence: [
    'frost',
    x(
      'M9 123 152 94 0 170ZM46 256 181 94 122 236ZM180 12 172 78 151 52Z',
      'M110 6 177 81 139 23ZM208 78 255 5 228 68ZM198 100 252 107 224 118ZM0 162 178 87 132 123Z',
    ),
    ['rush', 104, 144, 1.16, -24],
    ['pistol', 108, 157, 0.85, -24],
    ['reticle', 185, 90, 0.54],
    ['star', 185, 90, 0.49],
  ],
  gun_sword_skill_02: [
    'tide',
    x(
      'M0 204Q82 90 256 122Q101 153 0 246ZM10 73Q117 25 245 97Q116 56 10 92Z',
      'M15 188Q114 206 244 125Q171 228 15 188ZM181 111 247 104 204 117Z',
    ),
    ['hero', 131, 109, 0.88, -12],
    ['cut', 129, 118, 0.89, 17],
    ['cut', 124, 180, 0.92, 23],
    ['star', 176, 154, 0.42],
  ],
  gun_sword_skill_03: [
    'sky',
    x(
      'M0 251 120 87 51 215ZM159 253 164 93 230 236ZM19 26 161 97 24 72Z',
      'M0 69 168 95 92 103ZM101 13 155 79 112 56ZM193 95 254 128 228 99ZM53 239 168 91 89 225Z',
    ),
    ['impact', 171, 93, 0.69],
    ['blade', 162, 138, 0.83, 29],
    ['pistol', 90, 130, 0.71, -9],
    ['star', 180, 90, 0.41],
  ],
  gun_sword_skill_04: [
    'sky',
    x(
      'M7 219Q-8 43 159 14Q25 86 31 200ZM171 15Q250 54 233 166L218 109Z',
      'M22 209Q12 101 114 60Q32 125 22 209ZM206 138 245 185 226 198ZM83 177 180 208 127 182Z',
    ),
    ['wing', 113, 115, 0.88, 21],
    ['hero', 126, 100, 0.67, 47],
    ['pistol', 170, 134, 0.66, 75],
    ['ground', 202, 220, 0.61],
  ],
  gun_sword_skill_05_sequence: [
    'frost',
    x(
      'M0 134Q61 224 253 129Q116 271 0 134ZM42 72Q186-12 256 58Q199 34 42 72Z',
      'M8 113Q75 8 238 26Q105 28 8 113ZM242 142Q166 243 24 227Q170 221 242 142Z',
    ),
    ['swirl', 123, 127, 1.05, 27],
    ['blade', 128, 119, 0.87, 57],
    ['ring', 133, 134, 0.93, 26],
    ['star', 212, 67, 0.46],
  ],
  gun_sword_combo_attack_01_all: [
    'tide',
    x(
      'M5 26 149 77 53 89ZM18 64 162 116 49 121ZM70 236 210 123 145 225Z',
      'M19 48 137 88 71 74ZM166 175 244 83 221 132ZM86 255 165 174 129 234Z',
    ),
    ['rush', 120, 139, 1.12, -11],
    ['blade', 99, 157, 0.78, -41],
    ['slug', 149, 99, 0.79, -21],
    ['cut', 124, 135, 0.94, 4],
  ],
  gun_sword_combo_attack_02_all: [
    'dusk',
    x(
      'M13 18 123 92 22 55ZM245 8 67 178 139 66ZM210 133 251 228 173 176Z',
      'M0 116 85 92 20 130ZM222 54 189 80 255 48ZM245 239 119 95 211 167Z',
    ),
    ['impact', 100, 86, 0.79],
    ['cleaver', 143, 133, 0.95, -19],
    ['slug', 70, 171, 0.61, -58],
    ['star', 114, 55, 0.46],
  ],
  gun_sword_combo_attack_03_all: [
    'sky',
    x(
      'M21 98A110 110 0 0 1 235 143A97 97 0 0 0 21 98ZM60 211Q112 255 224 190L178 244 89 240Z',
      'M120 59 129 1 139 59 130 81ZM46 143 1 126 43 117ZM206 112 255 126 205 138ZM59 51 24 7 73 38ZM197 40 242 11 208 54Z',
    ),
    ['eclipse', 129, 133, 0.99],
    ['pistol', 98, 131, 0.69, -27],
    ['blade', 129, 124, 1.02, 145],
    ['blade', 135, 125, 1.01, 215],
    ['star', 128, 130, 0.65],
  ],
  gun_sword_combo_attack_04_all: [
    'jade',
    x(
      'M0 151Q44 60 162 14Q53 79 38 171ZM79 219Q183 245 251 83Q241 245 79 219Z',
      'M1 100 63 58 26 94ZM136 237 244 167 205 220ZM211 28 253 76 220 65Z',
    ),
    ['crescent', 117, 124, 1.04, -74],
    ['slinger', 122, 107, 0.63, 24],
    ['cut', 134, 172, 0.98, 17],
    ['star', 188, 91, 0.39],
  ],
  gun_sword_combo_attack_05_all: [
    'frost',
    x(
      'M0 167 134 34 47 142ZM26 231 256 117 168 206ZM48 251 217 201 147 238Z',
      'M2 91 128 40 48 84ZM129 219 246 178 196 206ZM13 194 228 41 102 147Z',
    ),
    ['rush', 75, 152, 1.23, -29],
    ['blade', 146, 91, 0.82, 59],
    ['slug', 143, 160, 0.86, -32],
    ['star', 215, 112, 0.41],
  ],
  gun_sword_combo_attack_air_all: [
    'dusk',
    x(
      'M0 120Q25 72 117 49L72 88 7 165ZM246 149Q222 65 134 48L180 87 237 193Z',
      'M11 174 125 229 22 196ZM250 173 136 228 235 205ZM113 18 127 4 144 19 126 56Z',
    ),
    ['wing', 126, 106, 1.04],
    ['blade', 69, 134, 0.69, 163],
    ['blade', 188, 134, 0.69, 197],
    ['blade', 128, 113, 0.85, 180],
    ['ground', 128, 221, 0.72],
  ],
  gun_sword_combo_attack_air_shoot_all: [
    'sky',
    x(
      'M4 23 98 156 14 95ZM251 94 144 215 210 106ZM220 4 186 121 242 41Z',
      'M0 104 100 220 38 178ZM251 143 139 234 231 181ZM159 6 158 85 139 42Z',
    ),
    ['plume', 187, 131, 0.92, 37],
    ['pistol', 108, 85, 0.82, -72, -1],
    ['slug', 61, 185, 0.54, 112],
    ['slug', 135, 172, 0.51, 92],
  ],
  gun_sword_combo_attack_shoot_all: [
    'ember',
    x(
      'M4 148 111 72 27 91ZM119 253 256 143 227 203ZM30 243 221 44 154 148Z',
      'M59 21 126 44 10 46ZM252 27 188 85 243 59ZM87 247 205 174 149 223Z',
    ),
    ['halo', 118, 144, 0.72],
    ['pistol', 150, 88, 0.68, -24],
    ['pistol', 105, 177, 0.74, -18],
    ['star', 171, 121, 0.43],
  ],
  gun_sword_dodge_shoot_b: [
    'tide',
    x(
      'M83 11 248 105 205 41ZM140 72 248 185 227 122ZM8 140 186 248 59 205Z',
      'M2 25 38 72 7 61ZM91 135 216 242 113 184ZM246 150 163 61 235 105Z',
    ),
    ['rush', 135, 159, 1, 21, -1],
    ['hero', 140, 137, 0.9, -28, -1],
    ['pistol', 98, 122, 0.64, 15, -1],
    ['star', 39, 82, 0.52],
  ],
}
var Bh = {
    pitch: 1.09,
    edge: 'spark',
    hit: 'sk_trinity_cut',
    swing: 'dash',
    shot: 'pulse',
  },
  Gh = {
    tint: [0.04, 0.7, 1],
    accent: [1, 0.5, 0.1],
    cuts: ['slash', 'flare'],
    reach: 0.51,
    weight: 1,
    turn: -1.91,
    pitch: 0.16,
    distance: 1.31,
    lead: 0.57,
  },
  Uh = Ut(Gh, [
    {
      ..._d,
      ...x2,
      clip: 'gun_sword_skill_01_sequence',
      label: '蓄力射击',
      reaction: {
        lift: 0.29,
        push: 0.93,
      },
      style: 'lance',
      hits: [1.416],
      charge: 1.32,
      shots: [0],
    },
    {
      ...gd,
      ...td,
      clip: 'gun_sword_skill_02',
      label: 'Low double cut',
      style: 'crescent',
      hits: [0.408, 1.04],
    },
    {
      ...bd,
      ...od,
      clip: 'gun_sword_skill_03',
      label: 'Slash and fire',
      style: 'nova',
      hits: [0.52, 1.24, 1.57, 2.01],
      shots: [1, 3],
    },
    {
      ...wd,
      ...sd,
      clip: 'gun_sword_skill_04',
      label: 'Vault shot',
      style: 'volley',
      hits: [0.87, 1.39],
      shots: [1],
    },
    {
      ...vd,
      reaction: {
        lift: 0.44,
        push: 0.89,
      },
      finisher: !1,
      clip: 'gun_sword_skill_05_sequence',
      label: 'Spinning charge',
      style: 'cyclone',
      hits: [0.51, 1.045],
      charge: 0.92,
    },
    {
      ...yd,
      ...ed,
      clip: 'gun_sword_combo_attack_01_all',
      label: 'Cut and fire',
      style: 'flare',
      hits: [0.25, 0.967, 1.65, 1.983, 2.6],
      shots: [1, 4],
    },
    {
      ...Md,
      ...nd,
      clip: 'gun_sword_combo_attack_02_all',
      label: 'Heavy crossfire',
      style: 'nova',
      hits: [0.3, 0.817, 1.933, 3.083, 3.517],
      shots: [1, 4],
    },
    {
      ...kd,
      ...rd,
      ...ud,
      clip: 'gun_sword_combo_attack_03_all',
      label: '暮色终曲',
      style: 'barrage',
      hits: [0.383, 0.85, 1.183, 1.667, 2, 2.383, 2.883, 3.25, 3.583],
      shots: [1, 4, 7, 8],
    },
    {
      ...Vd,
      ...cd,
      clip: 'gun_sword_combo_attack_04_all',
      label: 'Turning burst',
      style: 'volley',
      hits: [0.45, 0.9, 1.25, 1.683, 2.2, 2.867],
      shots: [1, 4, 5],
    },
    {
      ...Sd,
      ...ad,
      clip: 'gun_sword_combo_attack_05_all',
      label: 'Long crossfire',
      style: 'lance',
      hits: [0.317, 0.8, 1.15, 1.433, 2.4, 2.9, 3.217],
      shots: [1, 4, 6],
    },
    {
      ...Ld,
      ...fd,
      finisher: !1,
      clip: 'gun_sword_combo_attack_air_all',
      label: 'Blade descent',
      style: 'cyclone',
    },
    {
      ...zd,
      ...id,
      clip: 'gun_sword_combo_attack_air_shoot_all',
      label: 'Air fusillade',
      style: 'volley',
      hits: [0.25, 0.917, 1.5],
      shots: [0, 1, 2],
    },
    {
      ...Zd,
      ...ld,
      clip: 'gun_sword_combo_attack_shoot_all',
      label: 'Pistol chain',
      style: 'barrage',
      hits: [0.65, 0.95, 1.5],
      shots: [0, 1, 2],
    },
    {
      ...Qd,
      ...dd,
      clip: 'gun_sword_dodge_shoot_b',
      label: 'Retreating shot',
      style: 'flare',
      hits: [0.387],
      shots: [0],
    },
  ])
var qc = {}
defineGetters(qc, {
  details: () => Nd,
  icons: () => xd,
  kit: () => en,
  skills: () => Qc,
  voice: () => i5,
})
function l1(t, o) {
  return t.map((s) => {
    if (s.draw) return s
    let { tint: e, accent: n, beats: r, cast: c, gesture: a } = o[s.clip] ?? {}
    if (r?.length !== s.hits.length || typeof a != 'function' || r.some((l) => typeof l != 'function'))
      throw new Error('Unscored contact on ' + s.clip)
    return {
      ...s,
      tint: e,
      accent: n,
      cast: s.cast ?? c,
      strikes: r.map(() => 'contact'),
      finisher: !1,
      impact(l, i, d, p, h, u) {
        if (p < -0.49 || p > 1.24) return
        let f = (h + 1) / r.length,
          m = u * (0.82 + 0.18 * f),
          _ = (0.6 + 0.4 * f) * (l.reduced ? 0.36 : 1),
          g = d.forward,
          b = l.v().crossVectors(v, g).normalize(),
          w = i.distanceToSquared(d.tip) > i.distanceToSquared(d.shield) ? 'shield' : 'tip',
          y = s.hits[h],
          V = l
            .v()
            .subVectors(l.point(y + 0.042, w), l.point(y - 0.042, w))
            .normalize()
        V.lengthSq() || V.copy(g)
        let S = {
          clip: s.clip,
          time: y,
          socket: w,
          velocity: V,
          last: h === r.length - 1,
          wind: Math.min(0.48, (y - (s.hits[h - 1] ?? 0)) * 0.78),
          fx: l,
          point: i,
          frame: d,
          age: p,
          index: h,
          size: m,
          power: _,
          forward: g,
          side: b,
          tint: e,
          accent: n,
          ground: l.floor(i, 0.049),
          phase: easeOutCubic(p / 0.56),
          hand: h % 2 ? -1 : 1,
        }
        ;(a(S), r[h](S))
      },
    }
  })
}
function K(...t) {
  return (o) => {
    for (let s of t) s(o)
  }
}
function Zt({ fx: t, tint: o, accent: s, size: e, power: n }, r, c, a, l = 32) {
  if (r * n < 0.004 || c < 0.001) return
  let i = t.v(),
    d = t.v(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.reduced ? Math.ceil(l / 2) : l
  for (let m = 0; m <= f; m++) {
    let _ = m / f,
      g = Math.sin(Math.PI * _)
    a(p, u, _)
    let b = k(p.y, 0, 0.12),
      w = c * g * g * b
    if ((h.copy(p).addScaledVector(u, w), m)) {
      let y = r * n * k((d.y + p.y) * 0.5, 0, 0.1)
      ;(t.veil.quad(i, h, p, d, o, y * 0.91, T.silk, (m - 1) / f, _),
        t.reduced || t.line(d, p, 0.017 * e * g, s, y * g * 0.96))
    }
    ;(i.copy(h), d.copy(p))
  }
}
function Ft(t, o, s, e, n, r, c, a, l, i) {
  if (!e) return
  let { fx: d } = t,
    p = d
      .v()
      .crossVectors(s, t.basis ?? (Math.abs(s.y) > 0.98 ? zt : v))
      .normalize(),
    h = d.v().crossVectors(s, p).normalize()
  Zt(
    t,
    e,
    i,
    (u, f, m) => {
      let _ = n + m * r,
        g = a + (l - a) * m
      ;(f.copy(p).multiplyScalar(Math.cos(_)).addScaledVector(h, Math.sin(_)),
        u
          .copy(o)
          .addScaledVector(f, g)
          .addScaledVector(s, c * m),
        f.multiplyScalar(-1).addScaledVector(s, c ? -0.35 * Math.sign(c) : 0))
    },
    Math.max(20, Math.ceil(Math.abs(r) * 9)),
  )
}
function Bt({ fx: t, power: o, tint: s, accent: e }, n, r, c, a, l = 0) {
  let i = o * a
  if (i < 0.006 || c < 0.001) return
  let d = t.v().subVectors(r, n).normalize(),
    p = t
      .v()
      .crossVectors(d, Math.abs(d.y) > 0.98 ? zt : v)
      .normalize(),
    h = t.v().crossVectors(d, p),
    u = t.v().lerpVectors(n, r, 0.37),
    f = t.v(),
    m = t.v()
  for (let _ = 0; _ <= 4; _++) {
    let g = l + (_ * Math.PI) / 2
    ;(m
      .copy(u)
      .addScaledVector(p, c * Math.sin(g))
      .addScaledVector(h, c * Math.cos(g)),
      _ &&
        (t.veil.quad(n, f, r, m, s, i * (_ % 2 ? 0.75 : 1.42), T.silk, 0, 1),
        t.line(n, m, c * 0.13, s, i),
        t.line(m, r, c * 0.085, _ % 2 ? e : s, i * 1.48)),
      f.copy(m))
  }
  t.light.line(n, r, c * 0.75, s, i * 0.57)
}
function B(t, o, s, ...e) {
  return {
    tint: t,
    accent: o,
    gesture: s,
    beats: e,
  }
}
function Zo(t, o, s, e, n = 'shaft') {
  return {
    ...t,
    cast(r, c, a) {
      let l = r.t - a.charge,
        i = M(l, -a.charge, -0.07, 0.03, 0.25)
      if (!i || r.reduced) return
      let { base: d, forward: p, up: h } = r.current,
        u = r.current[a.chargeAt],
        f = n === 'fist',
        m = f ? p : r.v().subVectors(u, d).normalize(),
        _ = r.offset(u, m, -0.4),
        g = {
          fx: r,
          basis: f ? v : h,
          tint: t.tint,
          accent: t.accent,
          size: 1,
          power: 0.36 + 0.36 * c,
        }
      for (let b = 0; b < o; b++) {
        let w = (b * 2 * Math.PI) / o - s * r.t
        Ft(g, _, m, i, w, s, 0.5, e * (0.86 + c * 0.43), 0.08, 0.104)
      }
    },
  }
}
function xs(t, o, s, e, n, r, c, a, l, i, d) {
  if (i < 0.004 || r < 0.004) return
  let p = t
      .v()
      .crossVectors(s, d ?? (Math.abs(s.y) > 0.98 ? zt : v))
      .normalize(),
    h = t.v().crossVectors(s, p).normalize(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v(),
    b = t.v()
  for (let w = 0; w < n; w++) {
    let y = c + (w * TAU) / n,
      V = y + TAU / n
    ;(g.copy(p).multiplyScalar(Math.cos(y)).addScaledVector(h, Math.sin(y)),
      b.copy(p).multiplyScalar(Math.cos(V)).addScaledVector(h, Math.sin(V)))
    let S = i * (0.68 + 0.27 * Math.cos(y * 2))
    for (let L = 0; L < e.length; L++) {
      let [Z, Q, j] = e[L]
      ;(_.copy(o).addScaledVector(s, r * Z),
        m.copy(_).addScaledVector(b, r * Q),
        _.addScaledVector(g, r * Q),
        L && (t.veil.quad(u, f, m, _, a, S, T.silk, 0, 1, y), t.light.line(u, _, 0.012 * r, a, i * 1.21)),
        j && Q > 0 && t.line(m, _, 0.018 * r, l, i * j),
        u.copy(_),
        f.copy(m))
    }
  }
}
function Qo(t, o, s = 0) {
  return t.v(Math.sin(o), s, Math.cos(o)).normalize()
}
function Yo(t, o) {
  let s = o.hits.at(-1),
    e = t.at(s),
    n = t.v().copy(e.tip)
  n.y = Math.max(0.076, n.y)
  let r = t.floor(n, 0.048)
  return {
    fx: t,
    skill: o,
    frame: e,
    point: n,
    ground: r,
    end: s,
    age: t.t - s,
    tint: o.tint,
    accent: o.accent,
    size: 1.21,
    power: t.reduced ? 0.36 : 1,
  }
}
function qe(t, o, s, e, n, r = t.socket) {
  let { fx: c, time: a, age: l, wind: i, size: d, side: p, tint: h, accent: u, power: f } = t,
    m = M(l, -i, -0.014, 0.061, n + 0.09)
  if (!m || c.reduced) return
  let _ = Math.min(c.t, a + 0.09),
    g = Math.max(a - i, c.t - n),
    b = c.point(_, r),
    w = c.point(g, r),
    y = c.v(),
    V = easeOutCubic((l + i) / (i + n))
  for (let S = 0; S < o; S++) {
    let L = (S - (o - 1) / 2) * s
    Zt(
      t,
      m * 0.81,
      d * 0.116,
      (Q, j, P) => {
        let A = (L + s * (P - V)) * 2.71
        ;(c.point(g + P * (_ - g), r, y),
          Q.lerpVectors(w, b, P).lerp(y, 0.82),
          j.copy(p).multiplyScalar(Math.cos(A)).addScaledVector(v, Math.sin(A)),
          Q.addScaledVector(j, d * e * Math.sin(Math.PI * P) * (1.21 - P)),
          j.multiplyScalar(-1))
      },
      22,
    )
    let Z = c.point(g + (_ - g) * (0.46 + (S / o) * 0.5), r)
    c.glint(Z, 0.092 * d, S ? h : u, m * f)
  }
}
function Ko(t, o, s, e, n, r, c, a) {
  let { fx: l, tint: i, accent: d, power: p } = t,
    h = M(n, 0, 0.051, a * 0.41, a) * p
  if (!h) return
  let u = easeOutCubic(n / (0.41 * a)),
    f = l.v().copy(o),
    m = l.v(),
    _ = l.reduced ? 7 : 18
  for (let g = 1; g <= _; g++) {
    let b = (g * u) / _,
      w = 0.43 * Math.sin(b * 13 + c) + 0.29 * Math.sin(b * 22 - c) + 0.25 * Math.sin(b * 69 + c)
    m.lerpVectors(o, s, b).addScaledVector(e, w * c * Math.sin(b * Math.PI))
    let y = r * (0.97 - b * 0.73)
    ;(l.line(f, m, y * 2.97, i, h * 0.39), l.line(f, m, y, d, h * 1.46), f.copy(m))
  }
  l.glint(f, r * 4, d, h)
}
function d1(t, o, s, e, n, r) {
  let { fx: c, side: a, forward: l, tint: i, power: d, size: p } = t
  if (s < -0.34 || s > 0.63) return
  let h = c.offset(o, a, -0.39 * n * r).addScaledVector(v, e * 0.32),
    u = c.offset(o, a, r * n).addScaledVector(v, e)
  ;(Ko(t, u, h, l, s + 0.097, 0.028 * p, 0.41 * r, 0.52),
    Ko(t, h, o, a, s + 0.039, 0.048 * p, -0.27 * r, 0.44))
  let f = M(s, -0.29, -0.09, 0.069, 0.56) * d
  if ((c.light.flare(u, n, 0.17, i, 0.47 * f), c.reduced)) return
  let m = c.offset(o, l, 0.78 * n).addScaledVector(a, -r * n)
  ;(Ko(t, h, m, a, s + 0.021, 0.023, 0.26 * r, 0.41),
    c.burst(m, s, i, 24, 5.34, {
      axis: v,
      spread: 0.68,
      life: 0.54,
      gravity: 8.7,
    }),
    c.illuminate(o, i, 1.65 * M(s, -0.036, 0.01, 0.047, 0.28)))
}
function Gt(t, o, s, e, n, r, c, a) {
  let { fx: l, accent: i, power: d } = t,
    p = r / c,
    h = M(p, 0, 0.23, 0.62, 1)
  if (!h) return
  let u = l.v().copy(o)
  ;(Zt(
    t,
    h,
    a,
    (f, m, _) => {
      let g = Math.min(1, Math.max(0, p * 1.28 - 0.39 * (1 - _))),
        b = Math.sin(g * Math.PI)
      ;(f
        .lerpVectors(o, s, g)
        .addScaledVector(e, b)
        .addScaledVector(v, n * b),
        m.copy(v).addScaledVector(e, -0.62).normalize(),
        _ === 1 && u.copy(f))
    },
    24,
  ),
    l.glint(u, a * 0.83, i, h * d))
}
var N = {
  fists_charge_attack_sequence: [20, 199, 62, 7, 212, 21, 76, 237, 221, 209, 235, 65],
  fists_charge_air_attack_sequence: [26, 72, 109, 61, 125, 198, 219, 28, 228, 124, 159, 208],
  fists_coolhandtohand_skill01: [5, 124, 72, 184, 102, 183, 236, 94, 232, 175, 134, 212],
  fists_grz_rage_mode: [11, 48, 71, 79, 67, 170, 235, 38, 172, 78, 190, 152],
  fists_grz_skill_a: [23, 43, 47, 193, 142, 194, 225, 12, 215, 147, 167, 197],
  fists_grz_skill_b: [222, 187, 172, 70, 6, 104],
  fists_grz_skill_c: [28, 228, 85, 191, 116, 7, 141, 248, 207, 113, 179, 17],
  fists_grz_skill_d: [12, 182, 156, 141, 246, 97],
  fists_grz_skill_e: [21, 151, 7, 28, 147, 28, 135, 234, 264, 180, 216, 49],
  fists_grz_skill_f: [218, 210, 90, 158, 29, 53, 154, 10, 169, 113, 13, 181],
  fists_grz_skill_g: [7, 92, 102, 166, 229, 179],
  fists_grz_skill_h: [31, 206, 117, 129, 114, 19, 239, 35, 135, 109, 204, 217],
  fists_grz_skill_i: [11, 222, 4, 126, 104, 39, 120, 246, 243, 156, 199, 12],
  fists_grz_skill_j: [238, 172, 99, 289, 6, 104],
  fists_grz_skill_k: [11, 96, 98, 93, 207, 43],
  fists_grz_skill_l: [7, 177, 128, 169, 247, 104, 65, 56, 187, 75, 237, 117],
  fists_grz_skill_m: [204, 220, 239, 95, 69, 26, 12, 184, 71, 168, 131, 85],
  fists_grz_skill_n: [235, 18, 162, 94, 18, 91, 9, 241, 74, 129, 231, 123],
  fists_grz_skill_o: [9, 71, 104, 34, 214, 99, 210, 144, 146, 224, 13, 196],
  fists_grz_skill_p: [5, 152, 90, 316, 239, 120, 11, 101, 176, -33, 241, 94],
  fists_grz_skill_q: [4, 195, 113, 116, 82, 7, 247, 33, 119, 123, 136, 246],
  fists_grz_skill_r: [50, 10, 6, 186, 126, 213, 190, 14, 237, 177, 135, 214],
  fists_buff: [15, 184, 13, 61, 96, 57, 128, 235, 218, 153, 227, 71],
  fists_buff_air: [13, 236, 110, 221, 98, 29, 242, 230, 141, 186, 169, 43],
  fists_air_combo: [10, 195, 238, 200, 215, 30],
  fists_combo_01: [12, 221, 30, 106, 138, 69, 82, 237, 229, 178, 205, 69],
  fists_combo_02: [18, 214, 14, 112, 171, 45, 95, 240, 154, 139, 235, 97],
  fists_combo_03: [2, 29, 87, 144, 90, 208, 201, 21, 169, 124, 181, 209],
  fists_combo_04: [13, 214, 89, 158, 211, 45, 11, 18, 122, 87, 211, 206],
  fists_combo_05_all: [103, 19, 13, 152, 210, 217],
  fists_coolhandtohand_comboa: [15, 43, 147, 17, 206, 86, 19, 201, 119, 233, 208, 157],
  fists_coolhandtohand_combob: [210, 8, 7, 45, 16, 128, 222, 239, 33, 237, 24, 124],
  fists_coolhandtohand_comboc: [12, 169, 132, 215, 221, 99],
  fists_coolhandtohand_combod: [146, 218, 242, 182, 236, 28, 74, 17, 8, 96, 97, 209],
  fists_coolhandtohand_comboe: [14, 195, 89, 146, 129, 25, 244, 198, 153, 104, 137, 19],
  fists_dynamichandv1_combo_a: [27, 16, 44, 154, 213, 203],
  fists_dynamichandv1_combo_b: [233, 235, 129, 164, 101, 11],
  fists_dynamichandv1_combo_c: [23, 184, 138, 184, 197, 17],
  fists_dynamichandv1_combo_d: [70, 235, 13, 160, 103, 7],
  fists_dynamichandv1_combo_e: [8, 108, 136, 276, 237, 81],
  fists_dynamichandv2_combo_a: [20, 145, 131, 109, 191, 14, 44, 241, 193, 175, 242, 83],
  fists_dynamichandv2_combo_b: [18, 46, 22, 157, 122, 236, 228, 53, 214, 145, 165, 222],
  fists_dynamichandv2_combo_c: [36, 157, 124, 301, 241, 110],
  fists_grz_attack_3combo_all: [10, 74, 113, 101, 198, 211],
  fists_grz_attack_4combo_all: [17, 27, 73, 137, 232, 195, 51, 196, 86, 93, 246, 27],
  fists_grz_attack_5combo_a_all: [62, 227, 7, 59, 132, 29, 216, 42, 283, 175, 113, 213],
  fists_grz_attack_5combo_b_all: [10, 163, 66, 79, 202, 25, 14, 220, 150, 212, 240, 93],
  fists_grz_attack_5combo_c_all: [10, 143, 150, 285, 243, 63],
  fists_grz_attack_gauntlet_3combo_a_all: [16, 223, 56, 108, 210, 63, 74, 229, 237, 125, 235, 54],
  fists_grz_attack_gauntlet_3combo_b_all: [19, 55, 120, 42, 129, 153, 241, 59, 164, 34, 125, 163],
  fists_grz_attack_rapid_combo_all: [5, 32, 20, 167, 116, 196, 249, 34, 218, 181, 121, 207],
}
var Xn = [0.225, 0.032, 0.64],
  Pd = [0.34, 0.08, 0.6],
  je = [0.99, 0.358, 0.046],
  Pe = [0.34, 0.94, 1],
  Mc = [1, 0.91, 0.52],
  Te = [
    [1, 0.58],
    [0.63, 1],
    [-0.63, 1],
    [-1, 0.58],
    [-1, -0.58],
    [-0.63, -1],
    [0.63, -1],
    [1, -0.58],
  ],
  Wh = [
    [-1.62, 0, 0, 0],
    [-1.36, 0, 0.44, 0.39],
    [-1.12, 0, 0.382, 0.371],
    [-0.7, 0, 0.236, 0.228],
    [-0.46, 0, 0.267, 0.24],
  ],
  Eh = [
    [-0.856, 0, 0.31, 0.3],
    [-0.764, 0, 0.344, 0.312],
    [-0.69, 0, 0.302, 0.271],
    [-0.614, 0, 0.241, 0.234],
  ],
  Yh = [
    [-0.66, 0, 0.259, 0.233],
    [-0.463, 0, 0.371, 0.236],
    [-0.227, 0, 0.409, 0.261],
    [-0.096, 0, 0.37, 0.24],
    [-0.08, 0, 0, 0],
  ],
  Kh = [
    [-0.38, 0.143, 0.086, 0.082],
    [-0.148, 0.16, 0.112, 0.134],
    [-0.023, 0.136, 0.101, 0.101],
    [0, 0.009, 0.096, 0.09],
    [-0.038, -0.093, 0.087, 0.071],
    [-0.146, -0.13, 0.076, 0],
  ],
  Jh = [
    [-0.504, -0.032, 0.064, 0.103],
    [-0.34, -0.094, 0.12, 0.155],
    [-0.131, -0.179, 0.128, 0.113],
    [-0.082, -0.16, 0, 0],
  ]
function Td(t, o, s, e, n, r) {
  if (e < 0.01 || n < 0.01) return
  let c = 0.32 + 0.85 * r,
    a = t.v().crossVectors(s, v).normalize(),
    l = t.v().crossVectors(a, s)
  a.multiplyScalar(Math.cos(c)).addScaledVector(l, -Math.sin(c))
  let i = t.v().crossVectors(a, s),
    d = (V) => (V < -0.68 ? -0.68 + (V + 0.68) * 0.67 : V),
    p = (V, S, L) =>
      t
        .offset(o, s, d(V) * e)
        .addScaledVector(a, S * e)
        .addScaledVector(i, L * e),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = Te.map(() => t.v()),
    g = Te.map(() => t.v())
  function b(V, S, L = 0, Z = 0, Q = 0, j = T.gilt) {
    for (let P = 0; P < V.length; P++) {
      let [A, F, H, G] = V[P]
      h.copy(o)
        .addScaledVector(s, d(A + Z) * e)
        .addScaledVector(a, L * e)
        .addScaledVector(i, F * e)
      let J = (Q * P) / (V.length - 1),
        rt = Math.sin(J) * G * e,
        Pt = Math.cos(J) * G * e
      for (let qt = 0; qt < Te.length; qt++) {
        let [To, Bs] = Te[qt]
        g[qt]
          .copy(h)
          .addScaledVector(a, H * e * To)
          .addScaledVector(i, Pt * Bs)
          .addScaledVector(s, rt * Bs)
      }
      if (P) {
        f.subVectors(t.light.eye, h)
        for (let qt = 0; qt < Te.length; qt++) {
          let To = (qt + 1) % Te.length
          if ((u.subVectors(g[To], _[qt]).cross(m.subVectors(g[qt], _[To])), u.dot(f) >= 0)) continue
          let Bs = 0.82 + Te[qt][1] * 0.26 + 0.18 * r
          t.veil.quad(
            _[qt],
            g[qt],
            g[To],
            _[To],
            S,
            Bs * n,
            j,
            (P - 1) / (V.length - 1),
            P / (V.length - 1),
            qt,
          )
        }
      }
      let It = g
      ;((g = _), (_ = It))
    }
  }
  ;(b(Wh, Pd, 0, 0, 0, T.scales), b(Eh, je), b(Yh, Xn))
  for (let V of [-1, 1]) {
    let S = p(-1.35, 0.394 * V, 0.268),
      L = p(-1.66, 0.448 * V, 0.381),
      Z = p(-0.73, 0.27 * V, 0.192),
      Q = p(-1.14, 0.214 * V, 0.417)
    ;(t.veil.quad(Z, S, L, Q, je, n, T.gilt),
      t.line(Z, S, 0.022 * e, Pe, n),
      t.line(S, L, 0.019 * e, Mc, n),
      t.line(Q, p(-0.89, 0.137 * V, 0.278), 0.022 * e, je, n),
      t.line(p(-0.6, 0.249 * V, 0.168), p(-0.24, 0.394 * V, 0.12), 0.018 * e, je, n))
  }
  for (let V = 0; V < 3; V++) {
    let S = -0.88 - 0.175 * V,
      L = 0.335 + 0.042 * V,
      Z = p(S, 0, L),
      Q = p(S - 0.34, 0, L + 0.17 + 0.047 * V)
    for (let j of [-1, 1]) {
      let P = p(S - 0.12, 0.168 * j, L - 0.028)
      ;(t.veil.quad(Z, P, Q, p(S - 0.2, 0, L + 0.083), V === 1 ? Xn : je, n, T.gilt),
        t.line(Z, P, 0.016 * e, Pe, n),
        t.line(P, Q, 0.017 * e, Mc, n * 0.92))
    }
  }
  let w = p(-1.17, 0, 0.511)
  ;(t.veil.quad(
    p(-1.46, 0, 0.404),
    p(-1.21, 0.144, 0.417),
    p(-0.91, 0, 0.314),
    p(-1.21, -0.144, 0.417),
    Pe,
    n,
    T.gilt,
  ),
    t.glint(w, 0.09 * e, Pe, n * (0.41 + r)))
  let y = a.dot(f) > 0 ? 1 : -1
  for (let V = 0; V < 4; V++) {
    let S = (V - 1.5) * 0.207 * y,
      L = -0.117 * Math.abs(S - 0.062),
      Z = p(-0.34 + L, S, 0.263),
      Q = p(-0.664, S * 0.61, 0.213),
      j = p(-0.49, S * 0.84, 0.252)
    ;(t.veil.quad(Q, t.offset(j, a, 0.079 * e), Z, t.offset(j, a, -0.079 * e), Pd, n, T.gilt),
      t.line(Q, Z, 0.018 * e, Pe, n * 0.93),
      b(Kh, je, S, L, 1.93))
    let P = p(-0.205 + L, S, 0.305)
    ;(t.veil.quad(
      p(-0.278 + L, S, 0.286),
      t.offset(P, a, 0.058 * e),
      p(-0.139 + L, S, 0.294),
      t.offset(P, a, -0.058 * e),
      Xn,
      n,
      T.gilt,
    ),
      t.glint(P, e * 0.041, Pe, n * 1.28),
      t.line(p(-0.14 + L, S - 0.067, 0.292), p(-0.14 + L, S + 0.067, 0.292), 0.018 * e, Mc, n * 0.97),
      t.line(p(L, S - 0.066, 0.03), p(L, S + 0.066, 0.03), 0.023 * e, Pe, n * 1.14))
  }
  ;(b(Jh, Xn, 0.391), t.line(p(-0.324, 0.493, -0.069), p(-0.128, 0.421, -0.167), 0.037 * e, je, n))
}
var te = [0.35, 1.167, 1.667, 2, 2.917, 3.233, 3.633, 4.017],
  Vc = [1, 3, 5, 6],
  Xh = [
    [0.433, 1],
    [0.95, 1],
    [1.083, -1],
    [1.283, -1],
    [1.367, 1],
    [1.467, -1],
    [1.567, 1],
    [1.767, 1],
    [1.867, -1],
    [2.117, -1],
    [2.217, 1],
    [2.317, -1],
    [2.417, 1],
    [2.517, -1],
    [2.617, 1],
    [2.717, -1],
    [2.8, 1],
    [3, 1],
    [3.1, -1],
    [3.333, -1],
    [3.433, 1],
    [3.533, -1],
  ],
  Qs = [...Xh, ...te.map((t, o) => [t, Vc.includes(o) ? 1 : -1, !0])].sort((t, o) => t[0] - o[0]),
  Id = 2.34,
  Sc = [0.18, 0.72, 1],
  Cd = te.at(-1),
  $1 = 4.168,
  p1 = 4.443,
  _o = $1 - Cd,
  $n = new WeakMap()
function kc(t, o, s) {
  da(o.travel, s, t)
  let e = M(s, 0.57, 0.938, 3.69, te.at(-1)),
    n = M(s, 0.645, 0.95, 0.97, 1.093),
    r = 0.117 * M(s, 0.945, 1.09, 1.101, 1.188) + 0.052 * M(s, 1.547, 1.667, 1.678, 1.786),
    c = 0.041 * M(s, 4.09, $1, $1, 4.28) + 0.067 * M(s, 4.35, p1, p1, 4.53),
    a = 0.021 * k(s, 4.916, 4.953) + 0.053 * k(s, 4.99, 5.045)
  return (
    (t.x = -t.x - r),
    (t.y += a - 0.143 * e - 0.355 * n - c),
    (t.z = 0.09 + 0.231 * k(s, 1.164, 0.9) + 0.22 * k(s, 3.69, te.at(-1)) - t.z),
    (t.yaw += Math.PI),
    t
  )
}
function $h(t, o, s) {
  let e = o.hits.at(-1),
    n = t.sample(e).tip,
    r = createActor(113, 'hero', n.x, n.z, Math.PI),
    c = s?.combo
  if (c) {
    let a = kc({}, c, $1),
      l = kc({}, c, p1)
    ;((a.z -= 0.03),
      (l.z += 0.06),
      $n.set(t, {
        first: a,
        second: l,
      }))
  } else $n.delete(t)
  return (a, l) => {
    let i = a.clock,
      d = l ? 0.35 : 1,
      p = 0,
      h = 0,
      u = 0,
      f = -1
    for (let [w, y, V] of Qs) {
      let S = i - w
      if (S < 0) break
      if ((V && (f = S), S > 0.21)) continue
      let L = V ? 1 : 0.49
      if (((u = Math.max(u, L * k(S, V ? 0.118 : 0.08, 0.023))), c)) continue
      let Z = M(S, 0, 0.047, 0.061, 0.21) * L
      ;((p += 0.116 * Z), (h -= y * 0.079 * Z))
    }
    if (((a.actors[1] = r), (r.flash = u * 0.235 * d), c)) {
      ;(kc(r, c, i),
        (r.opacity = 0.335 * M(i, 0.018, 0.27, c.seconds, a.clip.seconds - 0.06)),
        setClip(r, 'feedback_combo', Math.min(i, c.seconds)))
      return
    }
    let m = i - e,
      _ = clampRef(m / _o),
      g = k(_, 0, 1),
      b = k(m, -0.38, -0.139)
    ;((r.x = n.x + 0.074 * (1 - b) + d * h),
      (r.y = d * (1.19 * _ * (1 - _) + p * 0.36)),
      (r.z = n.z + 0.17 - 0.37 * (1 - b) + d * (p + Id * g)),
      (r.yaw = Math.PI + 0.83 * h * d),
      (r.opacity = 0.44 * M(i, 0.018, 0.27, e + _o + 0.68, a.clip.seconds - 0.16)),
      f < 0
        ? setClip(r, 'idle_combat', i, !0)
        : m >= _o
          ? setClip(r, 'gun_hit', m - _o)
          : setClip(r, 'hit_combat_f', f, !1, -0.31 * d * M(m, 0, 0.05, 0.09, _o)))
  }
}
function Nh(t, o) {
  let s = t - te.at(-1),
    e = k(s, -0.42, 0.31),
    n = k(s, -0.18, 0.41),
    r = k(s, 0.86, 1.38),
    c = n - r
  return {
    lead: 0,
    distance: 1.14 + 0.13 * e + 0.28 * c,
    center: {
      x: 0,
      y: 1.13 - 0.1 * c,
      z: o.hero.z + 0.42 + 0.98 * c,
    },
  }
}
function N1(t, o) {
  let s = 0
  for (let [e, n, r] of Qs) {
    let c = t - e
    if (c < -0.16) break
    o === n && c < 0.16 && (s = Math.max(s, M(c, -0.16, -0.026, 0.016, 0.16) * (r ? 1 : 0.61)))
  }
  return s
}
function Ad({ fx: t, power: o, accent: s }) {
  for (let [e, n, r] of Qs) {
    let c = t.t - e
    if (c < 0) break
    let a = e === Cd
    if (c > (a ? 0.61 : r ? 0.37 : 0.19)) continue
    let l = n < 0 ? 'tip' : 'shield',
      i = t.point(e, l),
      d = t
        .v()
        .subVectors(i, t.point(e - 0.042, l))
        .normalize(),
      p = n > 0 ? Sc : s,
      h = Math.round(e * 997)
    if (r) {
      t.flash(i, c, a ? 0.59 : 0.315 + e * 0.022, p)
      for (let u = 0; u < 2; u++) {
        let f = (0.068 + (a ? 0.91 : 0.36) * easeOutCubic(c / 0.265)) * (1 - u * 0.16)
        t.arc(i, d, f, h + Math.PI * u + c * 8, 2.97, 0.029, p, o * k(c, 0.24, 0), 24)
      }
    } else {
      let u = o * k(c, 0.105, 0)
      ;(t.glint(i, 0.14, p, 1.19 * u), t.illuminate(i, p, 0.68 * u))
    }
    t.burst(i, c, p, a ? 51 : r ? 23 : 9, a ? 12.1 : 4.77, {
      axis: d,
      spread: a ? 0.86 : 1.18,
      life: a ? 0.58 : r ? 0.35 : 0.18,
      size: r ? 1 : 0.64,
      seed: h,
    })
  }
}
function h1(t, o, s) {
  if (t.target) return t.floor(t.target)
  let e = $n.get(t.track)
  return e ? t.floor(e.first) : t.floor(o).addScaledVector(s, 0.17 + Id * (t.reduced ? 0.35 : 1))
}
function Nn({ fx: t, point: o, frame: s, age: e, tint: n, accent: r, power: c }) {
  let a = $n.get(t.track),
    l = e - _o
  if (l < 0) return
  let i = h1(t, o, s.forward)
  if (
    (t.wave(i, l, 2.16, 0.55, Sc, c),
    t.wave(i, l - 0.062, 1.42, 0.48, n, c),
    t.burst(i, l, r, 47, 5.33, {
      axis: v,
      gravity: 10.4,
      spread: 1.34,
      life: 0.54,
    }),
    t.mist(i, l * 1.92, 1.11, n, 8),
    t.target || !a || t.t < p1)
  )
    return
  let d = t.floor(a.second),
    p = t.t - p1
  ;(t.wave(d, p, 1.23, 0.42, r, c * 0.72),
    t.burst(d, p, Sc, 24, 3.6, {
      axis: v,
      gravity: 8.2,
      spread: 1.6,
      life: 0.39,
      seed: 43,
    }),
    t.mist(d, p * 2.5, 0.75, n, 5))
}
var Rd = {
  landingTimes: [$1, p1],
  hits: te,
  contacts: te,
  offhand: Vc,
  spawnTargets: $h,
  focus: Nh,
  impactPoint(t, o) {
    return t.sample(te[o])[Vc.includes(o) ? 'shield' : 'tip']
  },
}
var xh = [
    [-1.42, 0],
    [-1.17, 0.31, 0.75],
    [-0.91, 0.27],
    [-0.57, 0.21, 1.15],
    [-0.41, 0.32],
    [-0.16, 0.33],
  ],
  t5 = [
    [-0.37, 0.096],
    [-0.18, 0.122],
    [-0.052, 0.117, 0.91],
    [0, 0.057],
  ],
  u1 = [0.42, 0.84, 1],
  xn = [0.44, 0.102, 1],
  o5 = [0.057, 0.41, 1],
  Fd = [1, 0.53, 0.038],
  x1 = [1, 0.91, 0.43]
function Lc(t, o, s, e, n, r) {
  let { fx: c, tint: a, accent: l, power: i } = t,
    d = c.v().crossVectors(v, s).normalize(),
    p = c.v().crossVectors(s, d),
    h = n * i
  xs(c, o, s, xh, 6, e, 0.26 * r, a, l, h)
  let u = c.offset(o, s, -0.26 * e)
  c.light.line(u, c.offset(o, s, -1.17 * e), 0.21 * e, a, h * 0.46)
  for (let g = 0; g < 4; g++) {
    let b = 1 - 0.18 * Math.abs(g - 1),
      w = c
        .offset(o, d, (g - 1.5) * 0.172 * r * e)
        .addScaledVector(p, 0.119 * e)
        .addScaledVector(s, e * (b - 1) * 0.23)
    xs(c, w, s, t5, 4, b * e, 0.78, Fd, x1, h, p)
    let y = c.offset(w, p, -0.291 * e).addScaledVector(s, -0.076 * e)
    c.light.line(w, y, 0.083 * e * b, Fd, h * 0.79)
  }
  let f = c.offset(u, d, -0.29 * r * e),
    m = c.offset(o, p, -0.148 * e).addScaledVector(s, -0.076 * e)
  Bt(t, f, m, 0.137 * e, n, 0.41)
  let _ = c.offset(o, s, -0.61 * e)
  c.arc(_, s, e * 0.289, r * c.t, 5.2, 0.029 * e, l, h, 24)
}
function Jo(t, o, s, e, n, r) {
  if (e < 0.004 || t.reduced) return
  let c = t.v().subVectors(s, o),
    a = c.length()
  if (a < 0.034) return
  c.normalize()
  let l = t
      .v()
      .crossVectors(c, Math.abs(c.y) > 0.94 ? zt : v)
      .normalize(),
    i = t.v().crossVectors(l, c),
    d = t.v().copy(o),
    p = t.v(),
    h = Math.min(22, 3 + Math.ceil(a * 6)),
    u = r + t.t * 27.5
  for (let f = 1; f <= h; f++) {
    let m = f / h,
      _ = Math.sin(Math.PI * m),
      g = 0.083 * a * _,
      b = u + r * m + 2.32 * f
    p.lerpVectors(o, s, m)
      .addScaledVector(l, g * (0.62 * Math.sin(b) + 0.79 * Math.sin(u * 0.57 + f * 0.83)))
      .addScaledVector(i, g * Math.cos(b * 1.36))
    let w = n * (0.35 + 0.65 * _)
    if ((t.line(d, p, w * 3.85, xn, e * 0.31), t.line(d, p, w, u1, e * 1.64), h > 5 && f % 5 === 3)) {
      let y = t.offset(p, c, a * 0.121).addScaledVector(l, g * Math.sin(b) * 1.63)
      t.light.line(p, y, w * 0.71, u1, e * 0.82)
    }
    d.copy(p)
  }
}
function Dd(t, o, s) {
  let { fx: e, age: n, power: r } = t,
    c = k(e.t, 0, 0.23) * k(n, 0.095, -0.038)
  if (!c) return
  let { tip: a, base: l, normal: i, up: d } = e.current,
    p = e.current[o],
    h =
      s < 0
        ? e.v().subVectors(a, l).normalize()
        : e
            .v()
            .crossVectors(d, i)
            .multiplyScalar(0.42)
            .addScaledVector(d, 0.46)
            .addScaledVector(i, 0.78)
            .normalize(),
    u = N1(e.t, s),
    f = s < 0 ? M(n, -0.36, -0.046, 0.007, 0.091) : 0,
    m = u * 0.49 + f * 0.83,
    _ = c * (0.58 + m + k(e.t, 0.3, 3.5) * 0.33),
    g = 0.126 + m * 0.057,
    b = s < 0 ? xn : o5,
    w = s < 0 ? x1 : u1,
    y = s * e.t * 12.7,
    V = e.offset(p, h, -0.155),
    S = e.offset(p, h, g * 0.4),
    L = {
      fx: e,
      power: r,
      tint: b,
      accent: w,
      size: 0.67,
    }
  ;(e.light.flare(p, g * 2.31, g * 2.31, b, _ * r * 0.82),
    e.illuminate(p, b, _ * r * 0.51),
    e.arc(V, h, 0.094, y, 5.59, 0.019, w, _ * r, 21))
  for (let F = 0; F < 2; F++) {
    let H = y + Math.PI * F
    Ft(L, S, h, _ * 0.79, H, s * 5.27, -0.31, g, g * 0.58, 0.052)
    let G = e.offset(p, e.light.right, Math.sin(H) * g).addScaledVector(v, Math.cos(H) * g)
    ;(Jo(e, V, G, _ * r * 0.72, 0.014, s * 3.71 + F), Jo(e, G, S, _ * r * 0.6, 0.012, s * 5.1 + F))
  }
  if (e.reduced) return
  let Z = 0.105 + m * 0.027,
    Q = e.v(),
    j = e.v()
  for (let F = 0; F < 3; F++) {
    Q.copy(p)
    for (let H = 1; H <= 4; H++) {
      let G = H / 4,
        J = y + (F * TAU) / 3 + G * 4.61,
        rt = g * (1.38 + u * 0.51) * Math.sin(G * 2.72)
      ;(e.point(e.t - G * Z * 0.71, o, j),
        j.addScaledVector(e.light.right, Math.cos(J) * rt).addScaledVector(e.light.up, Math.sin(J) * rt),
        j.addScaledVector(h, -0.21 * G),
        Jo(e, Q, j, _ * (0.79 - 0.55 * G), 0.018 - 0.009 * G, F * 23.07 + H + s),
        Q.copy(j))
    }
  }
  let P = e.point(e.t - Z, o).distanceTo(p),
    A = _ * k(P, 0.04, 0.46)
  if (A > 0.01) {
    let F = e.v()
    for (let H = 0; H < 2; H++)
      Zt(
        L,
        A * (H ? 0.7 : 1.18),
        g * (H ? 0.79 : 1.68),
        (G, J, rt) => {
          e.point(e.t - (1 - rt) * Z, o, F)
          let Pt = y + s * (1 - rt) * 3.62 + H * Math.PI
          ;(J.copy(e.light.right).multiplyScalar(Math.cos(Pt)).addScaledVector(e.light.up, Math.sin(Pt)),
            G.copy(F).addScaledVector(J, -g * (0.45 + 0.28 * rt)))
        },
        19,
      )
  }
  if (f > 0) {
    for (let F = 0; F < 4; F++) {
      let H = y + Math.PI * F * 0.5,
        G = e.offset(p, zt, Math.cos(H) * 0.34).addScaledVector(v, Math.sin(H) * 0.34)
      ;((G.z -= 0.21 * Math.sin(y * 0.73 + F)), Jo(e, G, p, f * 0.81, 0.017, 11.18 * F))
    }
    e.glint(p, 0.22, x1, 0.78 * f)
  }
}
function zc(t) {
  let { fx: o, point: s, age: e, power: n, frame: r } = t
  if (e <= 0 || e >= 0.53) return
  let c = M(e, 0, 0.066, 0.224, 0.53),
    a = n * c,
    l = k(e, 0.023, _o),
    i = k(e, _o, 0.52),
    d = (0.21 + 1.16 * k(e, 0, _o)) * (1 - 0.29 * i),
    p = h1(o, s, r.forward),
    h = o.point(t.end + Math.min(0.053, e), 'tip'),
    u = o.offset(p, r.forward, -0.41 + i * 0.62)
  ;((u.y = 0.58 + 0.14 * i), h.lerp(u, l), (h.y += 0.15 * Math.sin(l * Math.PI)))
  let f = o.offset(r.forward, v, -0.12 - l * 0.49 + i * 0.13).normalize(),
    m = o.offset(h, f, -0.91 * d),
    _ = d * (0.42 + 0.15 * l)
  for (let g = 0; g < 3; g++) {
    let b = (g * TAU) / 3 + e * 5.13,
      w = o.offset(m, zt, _ * Math.sin(b)).addScaledVector(v, _ * Math.cos(b)),
      y = o.offset(h, zt, d * 0.31 * Math.sin(b)).addScaledVector(v, d * 0.26 * Math.cos(b))
    ;(Jo(o, w, y, a * 0.84, 0.022, 7 + 3.76 * g),
      Ft(t, m, f, c * 0.91, b, 3.58, -d * 0.79, _ * 0.83, _ * 0.45, 0.177))
  }
  ;(Td(o, h, f, d, a * 0.92, l),
    o.illuminate(h, u1, a * 1.47),
    e > _o &&
      o.burst(m, e - _o, u1, 42, 7.3, {
        axis: f,
        spread: 1.48,
        life: 0.36,
        seed: 761,
      }))
}
function s5(t) {
  let { fx: o, point: s, frame: e, age: n, power: r } = t,
    c = n - _o
  if (c <= 0 || c > 0.73) return
  let a = h1(o, s, e.forward),
    l = r * M(c, 0, 0.033, 0.079, 0.38),
    i = easeOutCubic(c / 0.42)
  if (l && !o.reduced)
    for (let d = 0; d < 9; d++) {
      let p = (TAU * (d + 0.16)) / 9,
        h = o.v(Math.cos(p), 0, Math.sin(p)),
        u = o.offset(a, h, 0.12 + 0.52 * i),
        f = o.offset(a, h, 0.28 + i * (1.96 + 0.67 * Math.cos(d * 13.7)))
      ;((f.y += 0.058), Jo(o, u, f, l * 0.84, 0.019, 37.9 * d), o.glint(f, 0.113, u1, l * 0.76))
    }
  ;(o.wave(a, c, 3.28, 0.71, xn, r * 0.94),
    o.burst(a, c, x1, 64, 7.68, {
      axis: v,
      lift: 0.18,
      spread: 1.36,
      gravity: 12,
      life: 0.65,
    }))
}
var tn = {
  ...Rd,
  tint: xn,
  accent: x1,
  draw(t) {
    let o = Yo(t, tn)
    ;(Dd(o, 'tip', -1), Dd(o, 'shield', 1), Ad(o), zc(o), s5(o), Nn(o))
  },
}
function oe(t, o, s, e, n) {
  let {
      fx: r,
      clip: c,
      point: a,
      forward: l,
      size: i,
      last: d,
      side: p,
      index: h,
      age: u,
      power: f,
      accent: m,
    } = t,
    _ = N[c],
    g = r.v().copy(p).multiplyScalar(Math.cos(o)).addScaledVector(l, Math.sin(o)),
    b = r.v().crossVectors(g, v)
  for (let w = 0; w < _.length; w += 6) {
    if (!d && w !== (h % (_.length / 6)) * 6) continue
    let y = u - (w / 6) * n,
      V = M(y, -0.083, 0.011, 0.19, 0.62)
    if (!V) continue
    let S = k(y, -0.091, 0.164),
      L = k(y, 0.136, 0.69),
      Z = (i * s * (0.51 + easeOutCubic((y + 0.091) / 0.46) * 0.63)) / 128,
      Q = r.v().copy(a)
    ;(Zt(t, V, e * i, (j, P, A) => {
      let F = L + (S - L) * A,
        H = 1 - F,
        G = H * H * _[w] + 2 * H * F * _[w + 2] + F * F * _[w + 4],
        J = H * H * _[w + 1] + 2 * H * F * _[w + 3] + F * F * _[w + 5],
        rt = H * (_[w + 2] - _[w]) + F * (_[w + 4] - _[w + 2]),
        Pt = H * (_[w + 3] - _[w + 1]) + F * (_[w + 5] - _[w + 3])
      ;(j
        .copy(a)
        .addScaledVector(g, (G - 128) * Z)
        .addScaledVector(v, (128 - J) * Z)
        .addScaledVector(b, i * (0.54 * Math.sin(F * Math.PI) + y * 0.46)),
        P.copy(g).multiplyScalar(Pt).addScaledVector(v, rt).normalize().addScaledVector(b, -0.37),
        A === 1 && Q.copy(j))
    }),
      r.glint(Q, 0.17 * i, m, f * V))
  }
}
function f1(t, o) {
  return (s) => {
    let { age: e, size: n, fx: r, wind: c, socket: a, last: l, tint: i, power: d, point: p, velocity: h } = s,
      u = r.current[a],
      f = M(e, -c, -0.057, 0.014, 0.12)
    if (f && !r.reduced) {
      let m = r.offset(r.current.root, v, 1.24),
        _ = r
          .v()
          .copy(s.side)
          .multiplyScalar(a === 'tip' ? -0.57 : 0.57)
      ;(Gt(s, m, u, _, t, e + c, c + 0.067, 0.163 * n),
        r.veil.flare(u, 0.21, 0.29, i, f * d, T.mist, s.index))
    }
    ;(qe(s, l ? 2 : 1, t, 0.16 + Math.abs(t) * 0.27, 0.21),
      o(s),
      l &&
        r.burst(p, e - 0.083, i, 27, 4.12 * n, {
          axis: h,
          life: 0.54,
          gravity: 3.71,
          spread: 0.84,
        }))
  }
}
function se(t, o, s = 1) {
  return f1(0.17, (e) => {
    let { fx: n, side: r, velocity: c, age: a, point: l, forward: i, last: d, size: p, tint: h } = e
    if ((oe(e, 0.83, t * 0.59, 0.25, 0.043), !d)) return
    let u = n.offset(i, c, 0.38).normalize()
    for (let f = 0; f < s; f++) {
      let m = a - f * 0.067,
        _ = f - (s - 1) * 0.5,
        g = n.offset(u, r, _ * o).normalize(),
        b = n.offset(l, g, t * easeOutCubic(m / 0.49) * p),
        w = M(m, 0, 0.057, 0.142, 0.46)
      if (!w) continue
      let y = n.offset(b, g, -0.61 * p)
      ;(Bt(e, y, b, 0.106 * p, w, m * 5),
        n.light.line(l, b, 0.078 * p, h, w * e.power),
        n.burst(b, m - 0.21, h, 9, 3.47, {
          axis: g,
          spread: 0.74,
          life: 0.36,
        }))
    }
  })
}
function Bo(t, o, s, e) {
  return f1(t, (n) => {
    let { fx: r, point: c, age: a, side: l, velocity: i, hand: d, last: p, size: h } = n
    oe(n, t, o, 0.34, 0.081)
    let u = p ? s : 1
    for (let f = 0; f < u; f++) {
      let m = f % 2 ? -d : d,
        _ = r.offset(i, l, m * 0.47).normalize(),
        g = r.offset(c, _, h * o).addScaledVector(v, e * h)
      g.y = Math.max(0.19, g.y)
      let b = r.offset(l, i, -0.42).multiplyScalar(m * (0.46 + f * 0.09))
      Gt(n, c, g, b, 0.24 + f * 0.16, a - 0.043 * f, 0.57, 0.22)
    }
  })
}
function ee(t, o, s, e = 0) {
  return f1(-0.58, (n) => {
    let { fx: r, age: c, ground: a, point: l, last: i, size: d, tint: p, velocity: h } = n
    if ((oe(n, 0.42, 0.78, 0.23, 0.046), !!i)) {
      Gt(n, l, a, h, 0.17, c + 0.09, 0.27, 0.21)
      for (let u = 0; u < t; u++) {
        let f = Qo(r, e + o * ((u + 0.5) / t - 0.5)),
          m = r.offset(a, f, d * s * (0.78 + (u % 3) * 0.11)),
          _ = r.v().crossVectors(v, f),
          g = c - 0.026 * u
        Ko(n, a, m, _, g, 0.043 * d, 0.38, 0.77)
        let b = M(g, 0.048, 0.17, 0.24, 0.69),
          w = r.offset(m, v, b * (0.51 + 0.19 * (u % 4)))
        ;(Bt(n, m, w, 0.13 * b, b, u),
          r.burst(m, g - 0.13, p, 12, 4.7, {
            axis: v,
            spread: 0.73,
            gravity: 8.67,
            life: 0.57,
            seed: u * 41,
          }))
      }
    }
  })
}
function Ie(t, o, s) {
  return f1(0.64, (e) => {
    let { fx: n, point: r, age: c, last: a, wind: l, socket: i, side: d, index: p } = e
    if (
      (oe(e, -0.71, 0.91, 0.21, 0.067),
      Ko(e, n.offset(n.current[i], v, 0.83), n.current[i], d, c + l, 0.018, 0.19, l),
      !!a)
    )
      for (let h = 0; h < t; h++) {
        let u = Qo(n, (h * TAU) / t + 0.71 * p),
          f = n.offset(r, u, (o * h) / t)
        ;((f.y = Math.max(0.116, r.y - h * 0.49)), d1(e, f, c - 0.129 * h, s, o * 0.81, h % 2 ? -1 : 1))
      }
  })
}
function Ce(t, o, s) {
  return f1(t * 0.47, (e) => {
    let { fx: n, last: r, point: c, age: a, frame: l, forward: i, hand: d, side: p, size: h, index: u } = e
    oe(e, -0.44, 0.81, 0.25, 0.067)
    for (let f = 0; f < (r ? s : 1); f++) {
      let m = f % 2 ? -d : d,
        _ = a - f * 0.079,
        g = M(_, -0.26, -0.095, 0.072, 0.41)
      if (!g) continue
      let b = n.offset(l.root, p, m * (0.82 + 0.23 * f))
      b.y += 1.13 + 0.36 * Math.sin(u + f)
      let w = n
          .offset(i, v, t * 0.32)
          .addScaledVector(p, -m * 0.26)
          .normalize(),
        y = n
          .v()
          .lerpVectors(b, c, k(_, -0.24, 0))
          .addScaledVector(w, o * easeOutCubic(_ / 0.51))
      Lc(e, y, w, g * h * 0.61, g, m)
    }
  })
}
function ds(t, o, s) {
  return f1(0.41, (e) => {
    let { fx: n, age: r, last: c, point: a, size: l, index: i, power: d, tint: p } = e
    if ((oe(e, -0.82, o * 0.62, 0.29, 0.078), !!c))
      for (let h = 0; h < t; h++) {
        let u = Qo(n, (TAU * h) / t + i),
          f = n.v().crossVectors(v, u).multiplyScalar(0.96),
          m = n.offset(a, u, o * l)
        m.y = Math.max(0.19, a.y + s * (h % 2 ? 0.51 : 1))
        let _ = r - 0.026 * h,
          g = M(_, 0.12, 0.29, 0.37, 0.81) * d
        ;(Gt(e, a, m, f, 0.53, _, 0.69, 0.37), n.veil.flare(m, 0.47, 0.39, p, g * 0.69, T.mist, h))
      }
  })
}
function tr(t, o) {
  return (s) => {
    oe(s, t, 1.23, 0.26, 0.12)
    let { fx: e, age: n, frame: r, side: c, point: a } = s
    for (let l of [-1, 1]) {
      let i = e.offset(r.root, c, l * 1.18).addScaledVector(v, o),
        d = l < 0 ? e.current.tip : e.current.shield
      ;(Gt(s, i, d, c, 0.86, n + 0.41, 0.61, 0.24), Gt(s, a, i, r.forward, 0.57, n, 0.83, 0.31))
    }
  }
}
function Hd(t) {
  oe(t, t.hand * 0.38, t.last ? 1.44 : 0.63, 0.34, 0.071)
}
function Bd(t) {
  let { fx: o, age: s, point: e } = t,
    n = k(s, -0.24, 0.084),
    r = k(s, 0.24, 0.68),
    c = M(s, -0.37, -0.03, 0.31, 0.67),
    a = o.v().subVectors(o.light.eye, e).normalize()
  for (let l of [-1, 1]) {
    let i = l < 0 ? o.current.tip : o.current.shield,
      d = o
        .offset(e, o.light.right, l * (1.34 - 0.25 * n))
        .addScaledVector(v, n * 0.51)
        .lerp(i, r),
      p = o
        .offset(a, o.light.right, -0.33 * l)
        .addScaledVector(v, 0.69)
        .normalize()
    ;(Lc(t, d, p, (1.17 - 0.85 * r) * c, c, l), Gt(t, d, i, o.light.right, l * 0.67, s - 0.09, 0.56, 0.29))
  }
}
function Gd(t) {
  let { fx: o, age: s, ground: e, accent: n, power: r } = t,
    c = o.light.right
  for (let a of [-1, 1]) {
    let l = o.offset(e, c, a * 0.46),
      i = o.offset(c, v, -0.38).multiplyScalar(a * 0.77),
      d = o.offset(l, v, 3.19).addScaledVector(c, a * 0.64)
    ;(Ko(t, l, d, c, s + 0.081, 0.073, a * 0.51, 0.73), Gt(t, l, d, i, 0.67, s + 0.24, 0.73, 0.34))
    for (let p = 0; p < 4; p++) {
      let h = s - 0.053 * p,
        u = M(h, -0.32, -0.011, 0.17, 0.56),
        f = o.offset(l, v, 0.32 + 2.56 * k(h, -0.29, 0.38)).addScaledVector(c, a * (0.41 + p * 0.24)),
        m = o.offset(f, v, -0.74).addScaledVector(c, -a * 0.23)
      ;(Bt(t, m, f, 0.104, u, s * 3 + p), o.glint(f, 0.14, n, r * u))
    }
  }
}
function Ud(t) {
  let { fx: o, age: s, point: e, power: n, accent: r } = t,
    c = o.light.right,
    a = M(s, -0.41, -0.072, 0.57, 1.18),
    l = k(s, -0.26, 0.09) - 0.73 * k(s, 0.53, 1.12),
    i = o.v().subVectors(e, o.light.eye).normalize(),
    d = o.offset(e, v, 0.62 + 0.61 * l).addScaledVector(i, 0.86)
  for (let p of [-1, 1]) {
    let h = o.offset(d, c, p * 0.24),
      u = o.offset(h, c, p * 0.33).addScaledVector(v, 0.146)
    ;(o.line(h, u, 0.058, r, a * n * 1.53),
      Bt(t, u, o.offset(u, c, p * 0.44).addScaledVector(v, 0.53), 0.16, a, p))
    let f = o.offset(h, c, p * 0.19).addScaledVector(v, -0.24)
    Bt(t, f, o.offset(f, v, -0.51), 0.083, a)
    for (let m = 0; m < 7; m++) {
      let _ = -0.89 + m * 0.48,
        g = 0.56 + l * (1.04 + 0.18 * Math.sin(7 * s + m))
      Zt(
        t,
        a,
        0.49,
        (b, w, y) => {
          let V = _ + 0.57 * Math.sin(y * 3 + s * 2),
            S = 0.31 + y * g
          ;(b
            .copy(d)
            .addScaledVector(c, p * (0.41 + S * Math.cos(V) * 0.72))
            .addScaledVector(v, S * Math.sin(V) - 0.59 * y)
            .addScaledVector(i, -0.31 * y),
            w
              .copy(c)
              .multiplyScalar(p * Math.sin(V))
              .addScaledVector(v, -Math.cos(V)))
        },
        26,
      )
    }
  }
}
function it(t, o, s = 0) {
  return (e) => {
    let { fx: n, age: r, forward: c, size: a, point: l, hand: i, phase: d, tint: p, power: h } = e,
      u = M(r, -0.091, 0.022, 0.101, 0.46)
    if (!u) return
    let f = n.offset(c, v, s).normalize(),
      m = n.offset(l, f, -0.38 * a),
      _ = (0.43 + d * t) * a,
      g = n.offset(m, f, _),
      b = (0.084 + d * 0.29) * a
    for (let w of [-1, 1]) {
      let y = (w * Math.PI) / 2 - i * d * o
      Ft(e, m, f, u, y, i * o, _, b * 0.29, b, 0.178 * a)
    }
    ;(n.light.line(m, g, 0.074 * a, p, 0.79 * u * h), n.glint(g, a * 0.118, p, u * h))
  }
}
function nt(t, o, s = !1) {
  return (e) => {
    let { fx: n, side: r, point: c, forward: a, size: l, age: i, hand: d, phase: p, tint: h, power: u } = e,
      f = n.v().copy(r).multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t)),
      m = n.v().crossVectors(a, f),
      _ = s ? -d : d,
      g = (0.24 + p) * o * l
    for (let b = 0; b < 2; b++) {
      let w = i - b * 0.041,
        y = M(w, -0.08, 0.036, 0.107, 0.455),
        V = easeOutCubic((w + 0.09) / 0.31) * 0.68,
        S = n.v().copy(c)
      ;(Zt(e, y, (0.24 - 0.121 * b) * l, (L, Z, Q) => {
        let j = (Q - 0.61) * 2.71 + V
        ;(L.copy(c)
          .addScaledVector(f, _ * g * Math.sin(j))
          .addScaledVector(a, g * (Math.cos(j) - 0.81 + p * 0.21))
          .addScaledVector(m, l * (0.19 * b + 0.145 * Math.sin(Q * Math.PI))),
          Z.copy(a).multiplyScalar(-1).addScaledVector(m, -0.85),
          Q === 1 && S.copy(L))
      }),
        y && n.veil.flare(S, 0.27 * l, 0.21 * l, h, y * u * 0.6, T.mist, b))
    }
  }
}
function ft(t, o, s = 0) {
  return (e) => {
    let { fx: n, age: r, forward: c, side: a, size: l, point: i, phase: d, hand: p } = e,
      h = M(r, -0.17, -0.016, 0.129, 0.59)
    if (!h) return
    let u = n.offset(c, v, s).normalize(),
      f = n.v().crossVectors(u, a),
      m = n.offset(i, u, d * 0.62 * l),
      _ = o * l * (0.27 + 0.42 * k(r, 0, -0.18) + 0.89 * d)
    for (let g = 0; g < t; g += n.reduced ? 2 : 1) {
      let b = (g * TAU) / t + p * (d * 0.73 + r)
      Zt(
        e,
        h,
        0.173 * l,
        (w, y, V) => {
          let S = b + ((V - 0.5) * TAU) / t,
            L = Math.sin(Math.PI * V)
          ;(y.copy(a).multiplyScalar(Math.cos(S)).addScaledVector(f, Math.sin(S)),
            w
              .copy(m)
              .addScaledVector(y, _ * (0.28 + L ** 2 * 0.74))
              .addScaledVector(u, 0.32 * l * L),
            y.multiplyScalar(-1).addScaledVector(u, -0.82))
        },
        17,
      )
    }
  }
}
function Mo(t, o) {
  return (s) => {
    let { fx: e, age: n, point: r, size: c, phase: a, hand: l, ground: i, tint: d, power: p } = s,
      h = M(n, -0.103, 0.034, 0.13, 0.57),
      u = e.offset(r, v, -Math.min(0.62 * c, r.y - 0.04)),
      f = (t * a + 0.34) * c
    for (let m = 0; m < 3; m++) {
      let _ = (m * TAU) / 3 + l * a * 3.17
      Ft(s, u, v, h, _, o, f, c * 0.12, c * (0.25 + a * 0.41), c * 0.21)
    }
    e.wave(i, n, 0.94 * c, 0.36, d, p)
  }
}
function uo(t, o, s) {
  return (e) => {
    let { fx: n, age: r, ground: c, forward: a, size: l, tint: i, accent: d, power: p } = e
    for (let h = 0; h < t; h++) {
      let u = r - h * 0.085,
        f = M(u, 0, 0.057, 0.152, 0.57)
      if (!f) continue
      let m = o * (0.77 + h * 0.15) * l * easeOutCubic(u / 0.49),
        _ = n.offset(c, a, s * h * l),
        g = n.offset(_, v, 0.18 * l * k(u, 0.44, 0.07))
      ;(Ft(e, g, v, f, h * 1.17 - u * 5, 5.94, 0.12, 0.41 * m, m, 0.17 * l),
        n.wave(_, u, o * 1.16 * l, 0.47, h % 2 ? i : d, 0.64 * p),
        n.burst(_, u, d, 12, 3 * l, {
          axis: v,
          spread: 0.73,
          gravity: 8,
          life: 0.54,
          seed: h * 47,
        }))
    }
  }
}
function Ae(t, o, s) {
  return (e) => {
    let { fx: n, age: r, forward: c, size: a, tint: l, power: i } = e,
      d = M(r, -0.43, -0.072, 0.26, 0.85)
    if (d)
      for (let p of [-1, 1]) {
        let h = p < 0 ? n.current.tip : n.current.shield,
          u = n.offset(c, v, o).normalize(),
          f = n.offset(h, u, -s * 0.41)
        n.glint(h, 0.216 * a, l, i * d * 0.74)
        for (let m = 0; m < t; m++) {
          let _ = (m * TAU) / t - p * r * 4
          Ft(e, f, u, d * 0.83, _, p * 4.12, s, 0.33 * a * d, 0.086, a * 0.113)
        }
      }
  }
}
var ps = [1, 0.076, 0.012],
  ne = [1, 0.19, 0.023],
  qs = [0.91, 0.029, 0.146],
  re = [0.92, 0.279, 0.045],
  Re = [0.51, 0.1, 0.92],
  ce = [1, 0.17, 0.124],
  m1 = [1, 0.74, 0.19],
  _1 = [1, 0.79, 0.61],
  g1 = [0.26, 0.83, 1],
  b1 = [1, 0.47, 0.61],
  Od = {
    fists_charge_attack_sequence: Zo(
      B(ps, m1, Ce(0.24, 1.46, 3), K(it(1.71, 6.93), ft(8, 0.97))),
      4,
      5.93,
      0.61,
      'fist',
    ),
    fists_charge_air_attack_sequence: Zo(
      B(Re, g1, Ie(4, 1.73, 2.98), K(it(1.96, -5.14, -0.89), ft(5, 0.76, -0.89))),
      3,
      -4.78,
      0.68,
      'fist',
    ),
    fists_coolhandtohand_skill01: B(
      re,
      m1,
      ee(6, 3.3, 1.83),
      ft(4, 0.58),
      ft(6, 0.74),
      K(ft(8, 0.86, -0.51), uo(3, 1.06, 0.53)),
    ),
    fists_grz_rage_mode: B(ps, b1, tr(0.04, 0.35), Ud),
    fists_grz_skill_a: B(qs, _1, ee(7, TAU, 1.38), K(uo(3, 1.63, 0), it(0.94, 3.6, -0.55))),
    fists_grz_skill_b: B(ne, m1, Bo(0.32, 0.94, 2, 0.14), nt(-0.31, 0.76)),
    fists_grz_skill_c: B(ce, _1, Bo(1.11, 1.16, 3, 1.28), K(Mo(1.52, -4.81), nt(1.43, 0.69))),
    fists_grz_skill_d: B(ps, g1, se(1.75, 0.12, 2), K(it(1.64, -4.18), uo(2, 0.83, 0.8))),
    fists_grz_skill_e: B(qs, m1, ds(6, 1.49, 0.81), nt(0.46, 0.71), nt(-0.39, 0.87), Mo(1.17, 7.52)),
    fists_grz_skill_f: B(
      re,
      g1,
      Bo(-0.66, 1.17, 3, 0.39),
      ft(4, 0.51),
      K(nt(-0.74, 0.92), nt(0.73, 0.91, !0)),
    ),
    fists_grz_skill_g: B(ne, _1, ee(4, 1.37, 2.31), K(nt(0.08, 0.72), uo(3, 0.88, 0.81))),
    fists_grz_skill_h: Zo(
      B(Re, m1, Ie(3, 1.51, 3.17), it(0.72, 2.34), K(ft(6, 0.84), Ae(2, 0.09, 0.84))),
      2,
      7.16,
      0.69,
      'fist',
    ),
    fists_grz_skill_i: B(ce, g1, ds(7, 1.13, 1.21), Mo(1.13, 4.9), K(Mo(1.47, -5.13), ft(5, 0.74, 0.61))),
    fists_grz_skill_j: B(qs, b1, Bo(0.79, 1.43, 4, 0.14), K(nt(0.21, 1.32), ft(4, 0.73))),
    fists_grz_skill_k: B(ne, g1, se(0.87, 0), it(0.85, 2.19)),
    fists_grz_skill_l: B(re, _1, se(2.26, 0), K(it(1.87, 5.91), ft(3, 0.61))),
    fists_grz_skill_m: B(ps, _1, Ce(1.79, 1.13, 1), K(Mo(1.85, 4.22), ft(4, 0.63, 1.54))),
    fists_grz_skill_n: B(qs, g1, ds(5, 1.14, -0.34), it(0.69, 3.12), K(nt(0.69, 1.04), ft(6, 0.84))),
    fists_grz_skill_o: B(ce, m1, Bo(0.42, 1.03, 2, -0.24), it(0.78, -2.71), nt(0.14, 0.93)),
    fists_grz_skill_p: B(ne, b1, ds(9, 1.6, 0.39), ft(5, 0.57), K(ft(7, 0.91), Mo(0.96, 5.54))),
    fists_grz_skill_q: B(
      Re,
      _1,
      Ie(2, 1.13, 3.53),
      nt(-0.36, 0.57),
      it(0.94, 3.81),
      nt(0.51, 0.77),
      it(1.31, -6.31, 0.37),
    ),
    fists_grz_skill_r: B(
      ps,
      [1, 0.49, 0.14],
      ee(8, TAU, 1.89, 0.41),
      K(uo(4, 1.29, 0.29), ft(5, 0.76, -0.78)),
    ),
    fists_buff: B(re, b1, tr(0.63, 1.14), Bd),
    fists_buff_air: B(Re, b1, tr(-0.77, 2.41), Gd),
    fists_air_combo: B(
      ce,
      [1, 0.9, 0.34],
      Hd,
      nt(0.53, 0.59),
      Mo(0.94, 2.7),
      ft(4, 0.54, 0.23),
      K(it(2.16, 5.3), nt(0.18, 0.77)),
    ),
    fists_combo_01: B(
      ps,
      [1, 0.81, 0.47],
      ds(8, 1.74, -0.51),
      it(0.87, 2.8),
      it(0.94, -3.2),
      ft(4, 0.63),
      it(1.19, 4.41),
      K(it(1.58, -5.87), ft(7, 0.82)),
    ),
    fists_combo_02: B(
      qs,
      [0.58, 0.77, 1],
      Ie(4, 1.93, 3.14),
      nt(0.39, 0.54),
      nt(-0.52, 0.69),
      Mo(0.93, 2.84),
      nt(0.71, 0.76),
      nt(-0.79, 0.89),
      K(Mo(1.77, -5.7), ft(6, 0.72, 0.68)),
    ),
    fists_combo_03: B(
      re,
      [0.89, 0.93, 0.36],
      ee(5, 0.76, 2.57),
      uo(1, 0.81, 0),
      nt(0.11, 0.65),
      uo(2, 0.89, 0.31),
      it(0.99, 2.86, -0.48),
      nt(-0.26, 0.87),
      uo(5, 1.09, 0.51),
    ),
    fists_combo_04: B(
      ce,
      b1,
      Ce(0.37, 1.08, 2),
      nt(0.65, 0.71),
      nt(-0.67, 0.78),
      ft(4, 0.66),
      K(Ae(2, 0.13, 0.79), nt(0.79, 1.18), nt(-0.79, 1.18, !0)),
    ),
    fists_combo_05_all: B(
      Re,
      [0.96, 0.31, 0.15],
      ds(10, 1.31, 0.87),
      K(Ae(2, 0.15, 0.81), it(1.44, 4.28)),
      K(nt(-0.24, 1.32), Mo(1.21, -6.31)),
    ),
    fists_coolhandtohand_comboa: B(
      ne,
      [0.78, 0.93, 0.51],
      se(0.74, 0.59, 2),
      it(0.62, 1.9),
      it(0.72, -2.1),
      it(0.89, 3.36),
    ),
    fists_coolhandtohand_combob: B(
      ps,
      [0.94, 0.43, 0.66],
      Bo(0.34, 1.23, 3, -0.1),
      it(0.73, 2.9),
      nt(0.49, 0.62),
      nt(-0.14, 1.21),
    ),
    fists_coolhandtohand_comboc: B(
      qs,
      [1, 0.84, 0.37],
      se(1.61, 0.39, 3),
      ft(5, 0.52),
      K(ft(8, 0.79), it(1.47, -4.83)),
    ),
    fists_coolhandtohand_combod: B(
      ne,
      [0.44, 0.84, 1],
      ds(6, 1.29, 0.24),
      nt(-0.51, 0.62),
      nt(0.42, 0.69),
      K(nt(-0.19, 0.81), ft(5, 0.89)),
    ),
    fists_coolhandtohand_comboe: B(
      Re,
      [0.98, 0.73, 0.46],
      Ie(3, 0.91, 4.07),
      ft(3, 0.61, 0.32),
      ft(4, 0.69, 0.59),
      K(ft(6, 0.82, 0.91), Mo(1.56, 4.71)),
    ),
    fists_dynamichandv1_combo_a: B(
      ps,
      [0.31, 0.94, 0.71],
      ee(4, 2.12, 2.28, -0.41),
      it(0.89, -2.31),
      uo(1, 0.94, 0),
      it(1.38, -3.43),
      K(uo(4, 1.17, 0.61), it(1.29, 4.33, -0.7)),
    ),
    fists_dynamichandv1_combo_b: B(
      qs,
      [1, 0.45, 0.16],
      Bo(-0.39, 0.87, 2, 0.21),
      it(0.61, -2.7),
      nt(-0.74, 0.81, !0),
    ),
    fists_dynamichandv1_combo_c: B(
      ce,
      [0.74, 0.77, 1],
      ds(4, 0.91, 1.38),
      K(Mo(1.09, 6.81), it(1.18, -3.25, 0.6)),
    ),
    fists_dynamichandv1_combo_d: B(re, [1, 0.63, 0.18], Bo(0.86, 0.71, 2, 0.89), Mo(1.21, 3.67)),
    fists_dynamichandv1_combo_e: B(
      ne,
      [0.99, 0.61, 0.33],
      Bo(-0.73, 1.37, 4, 0.16),
      it(0.78, 3.04),
      nt(0.38, 0.68),
      it(0.88, -3.13),
      K(nt(-0.4, 1.35), nt(0.51, 0.81, !0)),
    ),
    fists_dynamichandv2_combo_a: B(
      re,
      [0.64, 0.77, 1],
      se(2.41, 0.08, 3),
      it(0.72, 2.53),
      ft(3, 0.47),
      it(0.94, 3.1),
      ft(4, 0.58),
      it(2.26, -6.51),
    ),
    fists_dynamichandv2_combo_b: B(
      ps,
      [1, 0.31, 0.07],
      Ce(0.24, 1.11, 2),
      uo(1, 0.93, 0),
      ft(4, 0.66),
      K(uo(3, 1.51, 0.16), ft(6, 0.93)),
    ),
    fists_dynamichandv2_combo_c: B(
      Re,
      [0.61, 0.97, 0.87],
      Ie(5, 1.28, 2.89),
      nt(0.31, 0.62),
      nt(-0.36, 0.76),
      ft(4, 0.61),
      nt(0.24, 0.93),
      nt(-0.27, 1.04),
      K(Mo(1.64, 6.55), uo(2, 1.53, 0)),
    ),
    fists_grz_attack_3combo_all: B(
      ce,
      [0.88, 0.98, 0.37],
      ee(5, 4.23, 1.26),
      it(1.14, 2.91),
      K(nt(0.27, 0.92), uo(2, 1.43, 0.42)),
    ),
    fists_grz_attack_4combo_all: B(
      qs,
      [0.54, 0.93, 0.87],
      Bo(0.59, 1.26, 2, 0.51),
      it(0.93, 2.61),
      nt(-0.46, 0.74),
      ft(4, 0.64),
      K(nt(0.77, 0.97), it(1.46, -3.9)),
    ),
    fists_grz_attack_5combo_a_all: B(
      ne,
      [0.96, 0.69, 0.81],
      ds(7, 1.58, 0.69),
      nt(-0.59, 0.66),
      it(1.07, 3.36),
      nt(0.27, 0.85),
      K(nt(-0.09, 1.26), uo(3, 1.33, 0)),
    ),
    fists_grz_attack_5combo_b_all: B(
      ps,
      [0.84, 0.98, 0.51],
      se(1.71, 0.22, 4),
      it(0.72, 2),
      nt(0.46, 0.61),
      it(0.88, -2.5),
      nt(-0.52, 0.69),
      ft(4, 0.54),
      it(1.02, 3.06),
      nt(0.48, 0.82),
      K(it(1.41, -4.18), Ae(2, 0.31, 0.71)),
    ),
    fists_grz_attack_5combo_c_all: B(
      re,
      [1, 0.36, 0.22],
      Bo(-0.18, 1.53, 3, -0.37),
      ft(3, 0.61),
      nt(0.76, 0.79),
      K(nt(0.03, 1.44), uo(2, 1.44, 0.08)),
    ),
    fists_grz_attack_gauntlet_3combo_a_all: B(
      ce,
      [0.61, 0.89, 1],
      Ce(0.08, 1.79, 1),
      Ae(2, 0.08, 0.58),
      it(1.21, 3.42),
      K(it(2.11, 6.34), ft(4, 0.7)),
    ),
    fists_grz_attack_gauntlet_3combo_b_all: B(
      qs,
      [1, 0.58, 0.29],
      Ce(0.67, 0.81, 3),
      Ae(2, 0.41, 0.61),
      nt(-0.33, 0.77),
      K(Ae(3, -0.24, 0.86), ft(7, 0.93)),
    ),
  }
var or = [1, 0.049, 0.013],
  Ps = [1, 0.245, 0.024],
  ae = [1, 0.59, 0.079],
  Zc = [1, 0.913, 0.54],
  Wd = [0.035, 0.95, 0.97],
  e5 = [
    [-0.72, -0.01, 0.23, 0.24],
    [-0.41, 0.033, 0.422, 0.38],
    [-0.16, 0.06, 0.455, 0.345],
    [0.12, 0.031, 0.32, 0.247],
    [0.38, -0.014, 0.222, 0.153],
    [0.67, 0.04, 0.247, 0.162],
    [0.776, 0.011, 0.15, 0.085],
    [0.79, 0.01, 0, 0],
  ],
  n5 = [
    [-0.42, 0.01, 0.28, 0.17],
    [-0.07, 0, 0.31, 0.128],
    [0.48, 0, 0.177, 0.087],
    [0.656, 0.086, 0.16, 0.101],
    [0.7, 0.102, 0, 0],
  ],
  sn = 10,
  on = Array.from(
    {
      length: sn,
    },
    (t, o) => {
      let s = (o * TAU) / sn
      return [Math.cos(s), Math.sin(s)]
    },
  )
function Ed(t, o) {
  let { hits: s } = o,
    e = s.map((a, l) => o.impactPoint(t, l)),
    n = s.at(-1),
    r = t.sample(n).forward,
    c = createActor(113, 'hero', 0, 0, Math.PI)
  return (
    (c.tumbling = !0),
    (a, l) => {
      let i = a.clock,
        d = s.findLastIndex((y) => y <= i),
        p = e[Math.max(0, d)],
        h = e[d + 1] ?? p,
        u = p === h ? 0 : clampRef((i - s[d]) / (s[d + 1] - s[d])),
        f = u * (1.64 - 0.64 * u),
        m = i - n,
        _ = clampRef(m / 0.536),
        g = i - (s[d] ?? s[0]),
        b = l ? 0.34 : 1,
        w = b * (3.08 * easeOutCubic(_) + 0.12 * M(g, 0, 0.074, 0.09, 0.23))
      ;((c.x = lerp(p.x, h.x, f) + r.x * w),
        (c.z = lerp(p.z, h.z, f) + r.z * w + 0.18),
        (c.y =
          (lerp(p.y, h.y, f) - 1.31) * (1 - _ * _) +
          b * (0.26 * Math.sin(Math.PI * u) + 0.37 * Math.sin(Math.PI * _))),
        (c.opacity = 0.42 * M(i, -0.11, 0.14, n + 0.36, a.clip.seconds)),
        (c.flash = 0.53 * M(g, 0, 0.023, 0.049, 0.137)),
        d < 0
          ? setClip(c, 'idle_combat', i, !0)
          : setClip(c, 'hit_combat_f', g, !1, -b * (0.36 * M(g, 0, 0.094, 0.13, 0.4) + 0.66 * _)),
        (a.actors[1] = c))
    }
  )
}
function Yd(t, o) {
  let s = k(t, 1.54, 2.25)
  return {
    distance: 1.75 + 0.18 * s,
    lead: 0,
    center: {
      x: 0,
      y: 2.04 + 0.19 * s,
      z: o.hero.z + 0.17 + 1.08 * s,
    },
  }
}
function Kd(t, o, s, e, n, r) {
  let c = t.v(),
    a = t.v(),
    l = t.v(),
    i = on.map(() => t.v()),
    d = on.map(() => t.v()),
    p = t.v(),
    h = t.v()
  for (let u = 0; u <= o; u++) {
    let f = u / o,
      m = s(c, a, l, f, u)
    p.subVectors(t.light.eye, c)
    for (let g = 0; g < sn; g++) d[g].copy(c).addScaledVector(a, on[g][0]).addScaledVector(l, on[g][1])
    if (u)
      for (let g = 0; g < sn; g++) {
        let b = (g + 1) % sn
        if ((h.addVectors(d[g], d[b]).addScaledVector(c, -2), h.dot(p) < 0)) continue
        let w = n * m * (0.74 + 0.34 * on[g][1])
        t.veil.quad(i[g], d[g], d[b], i[b], e, w, r, (u - 1) / o, f, g)
      }
    let _ = i
    ;((i = d), (d = _))
  }
}
function js(t, o, s, e, n, r, c) {
  let a = t.v().lerpVectors(o, s, 0.29),
    l = t.offset(a, e, n),
    i = t.offset(a, e, -n * 0.64)
  ;(t.veil.quad(o, l, s, i, r, c, T.gilt, 0, 1),
    t.line(l, s, n * 0.17, ae, c * 1.32),
    t.line(o, s, n * 0.24, r, c * 0.77))
}
function r5(t, o, s, e, n, r) {
  let { fx: c, age: a, power: l } = t,
    i = c.v().crossVectors(v, s).normalize(),
    d = c.v().crossVectors(s, i),
    p = n * l,
    h = (b, w, y) =>
      c
        .offset(o, s, b * e)
        .addScaledVector(i, w * e)
        .addScaledVector(d, y * e),
    u = h(-0.04, 0, -0.282 - 0.17 * r),
    f = c.offset(s, d, -0.55 * r).normalize(),
    m = c.v().crossVectors(f, i).normalize()
  function _(b, w, y, V, S) {
    Kd(
      c,
      V.length - 1,
      (L, Z, Q, j, P) => {
        let [A, F, H, G] = V[P]
        return (
          L.copy(b)
            .addScaledVector(w, A * e)
            .addScaledVector(y, F * e),
          Z.copy(i).multiplyScalar(H * e),
          Q.copy(y).multiplyScalar(G * e),
          0.77 + 0.46 * j
        )
      },
      S,
      p,
      T.gilt,
    )
  }
  ;(_(u, f, m, n5, Ps), _(o, s, d, e5, or))
  let g = h(0.21, 0, -0.2 - 0.16 * r)
  c.light.flare(g, e * 0.42, e * 0.26, Ps, p * r * 0.93)
  for (let b of [-1, 1]) {
    let w = h(-0.11, b * 0.39, -0.051),
      y = k(c.v().subVectors(c.light.eye, w).normalize().dot(i) * b, -0.46, 0.06),
      V = h(0.148, b * 0.289, 0.105),
      S = h(-0.022, b * 0.388, 0.118),
      L = h(-0.68, b * 0.52, 0.59),
      Z = h(-1.34, b * 0.67, 0.82 + 0.068 * Math.sin(5 * a))
    ;(js(c, h(-0.24, b * 0.252, 0.24), L, d, 0.157 * e, ae, p),
      js(c, h(-0.53, b * 0.46, 0.503), Z, d, 0.091 * e, ae, p),
      js(c, L, h(-0.82, b * 0.5, 0.96), s, 0.055 * e, ae, p))
    for (let A = 0; A < 5; A++) {
      let F = 0.53 - A * 0.221 + 0.075 * Math.sin(a * 8 + A),
        H = h(-1.13 - 0.28 * Math.sin(0.94 * A), b * (0.55 + 0.09 * Math.cos(A)), F),
        G = h(-0.189, b * 0.32, 0.153 - A * 0.101)
      js(c, G, H, d, (0.178 - A * 0.016) * e, A % 2 ? Ps : or, p)
    }
    if (!y) continue
    let Q = h(0.561, b * 0.177, -0.068),
      j = h(0.432, b * 0.203, -0.29 - 0.105 * r)
    js(c, Q, j, s, 0.057 * e, Zc, p)
    for (let A = 0; A < 3; A++) {
      let F = 0.356 - 0.147 * A
      js(
        c,
        h(F, b * (0.18 + 0.033 * A), -0.12),
        h(F - 0.05, b * (0.18 + 0.03 * A), -0.27),
        s,
        0.036 * e,
        ae,
        p,
      )
    }
    ;(js(c, w, h(0.41, b * 0.217, -0.107), d, e * 0.121, Ps, p),
      js(c, V, h(-0.61, b * 0.55, 0.417), d, e * 0.12, ae, p * 1.3),
      c.line(h(-0.18, b * 0.444, 0.184), V, 0.038 * e, Wd, y * p * 3.14),
      c.glint(S, 0.062 * e, Wd, y * p * 1.57))
    let P = h(0.677, b * 0.17, 0.13)
    ;(c.line(P, h(0.568, b * 0.215, 0.091), 0.021 * e, Zc, p * 1.49),
      Zt(
        t,
        n * 0.94,
        0.064 * e,
        (A, F, H) => {
          let G = H * 7.7 - 4.97 * a
          ;(A.copy(P)
            .addScaledVector(s, e * (Math.sin(H * 4.91) * 0.22 - 1.93 * H))
            .addScaledVector(i, b * e * (0.69 * Math.sin(H * 2.63) + 0.18 * H))
            .addScaledVector(d, e * (0.28 * Math.sin(G) - 0.47) * Math.sin(H * Math.PI) + 0.25 * H),
            F.copy(d))
        },
        26,
      ))
  }
}
function c5(t, o, s) {
  let { fx: e, point: n, age: r, power: c, frame: a } = t,
    l = k(r, -0.66, -0.048),
    i = easeOutCubic(r / 0.61),
    d = 0.48 + 0.26 * k(e.t, 0.11, 1.39) + 0.24 * l + 0.26 * i,
    p = e.offset(n, a.forward, 0.47 + 2.97 * i)
  ;((p.x += 1.19), (p.y += 0.48 - 0.57 * i))
  let h = 1.05 + s * 0.14,
    u = e.t * 4.56 + 2.16,
    f = e.v(),
    m = e.v()
  function _(Q, j) {
    let P = u - j * 7.96,
      A = h * (1 - 0.42 * j)
    return (
      m.copy(e.current.root),
      (m.x += A * Math.cos(P)),
      (m.y += 1.72 + 0.72 * A * Math.sin(P) - 0.37 * (1 - Math.cos(P)) * Math.sin(j * Math.PI)),
      (m.z += 1.38 - j * 4.96),
      f.copy(p).addScaledVector(a.forward, -(5.88 + i * 1.46) * j),
      (f.y += 0.69 * Math.sin(j * 8.9 - i * 1.31) - j * 1.56 + 0.56 * i),
      (f.x += 0.64 * Math.sin(j * 7.9 + 0.12)),
      Q.lerpVectors(m, f, l)
    )
  }
  let g = _(e.v(), 0),
    b = e
      .v()
      .subVectors(g, _(e.v(), 0.018))
      .normalize()
      .lerp(a.forward, 0.74 + 0.19 * l)
      .normalize(),
    w = e.v(),
    y = e.v(),
    V = e.v(),
    S = e.reduced ? 26 : 50,
    L = k(r, -0.2, 0.12)
  Kd(
    e,
    S,
    (Q, j, P, A, F) => {
      let H = 1 - A
      ;(_(Q, H),
        w.subVectors(_(y, H - 0.008), _(V, H + 0.008)).normalize(),
        j.crossVectors(v, w).normalize(),
        P.crossVectors(w, j).normalize())
      let G = d * (0.011 + 0.31 * Math.sqrt(A)) * (0.93 + 0.069 * Math.cos(27 * A - e.t * 8))
      if (F % 3 === 1 && A > 0.07 && A < 0.94) {
        let rt = e.offset(Q, P, G * 0.77),
          Pt = e.offset(Q, P, G * (1.89 + 0.26 * s)).addScaledVector(w, -0.47 * d)
        js(e, rt, Pt, w, G * 0.36, Ps, o * c)
      }
      ;(j.multiplyScalar(G), P.multiplyScalar(G))
      let J = k(Q.x, -0.19, -0.68) * k(Math.abs(Q.z - e.current.root.z), 0.8, 0.22)
      return k(A, 0, 0.24) * (0.71 + 0.39 * s + 0.32 * L) * (1 - 0.82 * J)
    },
    or,
    c * o,
    T.scales,
  )
  for (let Q of [-1, 1])
    Zt(
      t,
      o * 0.72,
      0.15 * d,
      (j, P, A) => {
        let F = 0.31 * e.t + A * 6.31
        ;(P.set(Q * Math.cos(F), Q * Math.sin(F), 0),
          _(j, 0.066 + (1 - A) * 0.94).addScaledVector(P, d * (0.41 + 0.073 * Math.sin(A * 16))),
          P.multiplyScalar(-1))
      },
      40,
    )
  let Z = 0.23 + 0.53 * s + 0.69 * M(r, -0.48, -0.15, 0.047, 0.29)
  ;(r5(t, g, b, d, o, Z), e.illuminate(g, Ps, o * c * (1.47 + s * 1.86)))
}
function a5(t) {
  let { fx: o, point: s, frame: e, ground: n, age: r, power: c } = t,
    a = M(r, -0.26, 0.01, 0.15, 0.63)
  if (!a) return
  let l = easeOutCubic(r / 0.63),
    i = o.offset(s, e.forward, 1.26 * l),
    d = 0.47 + 1.34 * l
  for (let h = 0; h < 3; h++) Ft(t, i, e.forward, a, (h * TAU) / 3 + r * 4.3, 3.27, -0.82, d * 0.56, d, 0.25)
  if (r <= 0) return
  let p = e.forward
  for (let h = 0; h < 3; h++) {
    let u = r - h * 0.086
    if (u <= 0) break
    let f = o.offset(n, p, 1.35 * h),
      m = o.offset(s, p, 1.35 * h),
      _ = (0.51 + 1.37 * easeOutCubic(u / 0.41)) * (1 + h * 0.11),
      g = o.v(1, 0, 0.39 + 0.15 * h).normalize()
    ;(o.veil.plane(m, g, v, _, _, h === 1 ? ae : Ps, k(u, 0.47, 0) * c * 0.74, T.surge, u),
      o.wave(f, u, 1.73 + h * 0.45, 0.52, Ps, c * 0.94),
      o.mist(f, u, 1.16, or, 5),
      o.burst(f, u, ae, 24, 6.6, {
        axis: p,
        lift: 1.42,
        seed: 713 + h * 57,
        life: 0.58,
      }))
  }
  ;(o.burst(s, r, Ps, 73, 12.25, {
    axis: p,
    spread: 0.81,
    gravity: 3.76,
    life: 0.62,
  }),
    o.burst(s, r, Zc, 48, 16.35, {
      axis: p,
      spread: 0.45,
      gravity: 3.37,
      life: 0.56,
    }))
}
function Jd(t, o, s) {
  let e = M(t.t, 0.04, 0.35, 2.18, 2.5)
  if (!e) return
  let n = Yo(t, s),
    r = 0
  for (let c = 0; c < s.hits.length; c++) {
    let a = t.t - s.hits[c]
    r += M(a, -0.176, 0.016, 0.037, 0.28)
  }
  ;(c5(n, e, r), a5(n))
}
var Xd = {
  name: '/app/motions/audio/dragon-rush.mp3',
  offset: 0,
  sync: !0,
}
function $d({ hits: t }) {
  return [
    {
      ...Xd,
      at: 0.126,
      level: 0.32,
      rate: 0.82,
      pan: -0.17,
      gate: 0.4,
    },
    {
      ...Xd,
      at: t.at(-1) - 0.66,
      level: 0.85,
      rate: 1,
      pan: 0,
      gate: 1.2,
    },
  ]
}
var Nd = {
  fists_charge_attack_sequence: {
    role: '蓄力爆发',
    cooldown: 4.7,
    range: 2.5,
    description: 'Hold to gather power in one fist. Release a burst when the enemy closes to melee range.',
  },
  fists_charge_air_attack_sequence: {
    role: 'Charged aerial',
    cooldown: 5.3,
    range: 3,
    description: 'Charge a punch in midair and release to call lightning down on enemies below.',
  },
  fists_coolhandtohand_skill01: {
    role: 'Ground combo',
    cooldown: 4.8,
    range: 5,
    description: 'Step in with three palm strikes. Split the ground on the last hit to catch nearby enemies.',
  },
  fists_grz_rage_mode: {
    role: 'Damage boost',
    cooldown: 8.5,
    range: 0,
    description:
      'Settle into a stance that strengthens heavy blows. Prepare it while the enemy is still out of reach.',
  },
  fists_grz_skill_a: {
    role: 'Ground burst',
    cooldown: 3.6,
    range: 3,
    description: 'Step forward and crack the ground with one heavy blow as enemies bunch up.',
  },
  fists_grz_skill_b: {
    role: 'Close strike',
    cooldown: 2.2,
    range: 1.5,
    description: 'Swing a short hook across your front to catch an enemy moving past you.',
  },
  fists_grz_skill_c: {
    role: 'Rising strike',
    cooldown: 3,
    range: 2.5,
    description: 'Drive an upward strike through a nearby target. Catch an enemy as it leaves the ground.',
  },
  fists_grz_skill_d: {
    role: '突进',
    cooldown: 3.3,
    range: 5,
    description: 'Surge straight ahead with a body blow. Close the distance before your target can retreat.',
  },
  fists_grz_skill_e: {
    role: 'Spinning burst',
    cooldown: 3.7,
    range: 3.5,
    description:
      'Land three blows in quick succession and raise a whirlwind. Use the turn against enemies closing in.',
  },
  fists_grz_skill_f: {
    role: 'Counterattack',
    cooldown: 3.1,
    range: 4,
    description:
      'Answer a missed swing with a fast punch. Tap again for a crossing blow before the enemy recovers.',
  },
  fists_grz_skill_g: {
    role: 'Ground burst',
    cooldown: 2.9,
    range: 3.5,
    description:
      'Rush in low and split the ground. Use the quick impact against enemies stepping toward you.',
  },
  fists_grz_skill_h: {
    role: 'Charged combo',
    cooldown: 4.9,
    range: 2.5,
    description:
      'Hold to land a quick opening blow and charge the follow-up. Release as the enemy comes back into range for lightning.',
  },
  fists_grz_skill_i: {
    role: 'Rising burst',
    cooldown: 4,
    range: 3.5,
    description: 'Wind up for a rising punch, then tap again for a fast burst against nearby enemies.',
  },
  fists_grz_skill_j: {
    role: 'Wide strike',
    cooldown: 2.8,
    range: 2,
    description: 'Throw a broad hook in place to catch two enemies standing shoulder to shoulder.',
  },
  fists_grz_skill_k: {
    role: 'Opener',
    cooldown: 1.8,
    range: 2.5,
    description: 'Step in with a fast jab to take a brief opening before the next swing.',
  },
  fists_grz_skill_l: {
    role: 'Piercing strike',
    cooldown: 2.2,
    range: 3,
    description: 'Send a sharp pulse straight ahead. Catch an enemy just beyond the reach of a jab.',
  },
  fists_grz_skill_m: {
    role: 'Close strike',
    cooldown: 2.4,
    range: 2,
    description: 'Snap upward with a crossing burst. Use it when a target lands beside you.',
  },
  fists_grz_skill_n: {
    role: 'Two-hit burst',
    cooldown: 3,
    range: 2.5,
    description:
      'Follow a short punch with a crossing blow that bursts outward. Catch enemies beside your target.',
  },
  fists_grz_skill_o: {
    role: 'Quick combo',
    cooldown: 2.8,
    range: 2,
    description: 'Lead with a jab and sweep across on the next tap. Use the second hit against a sidestep.',
  },
  fists_grz_skill_p: {
    role: 'Spinning combo',
    cooldown: 3.8,
    range: 4,
    description:
      'Advance with two palm blows. The second raises a whirlwind when several enemies close around you.',
  },
  fists_grz_skill_q: {
    role: 'Lightning combo',
    cooldown: 4.4,
    range: 4.5,
    description:
      'Strike in two quick pairs. Time the second pair to bring lightning down as the enemy recovers.',
  },
  fists_grz_skill_r: {
    role: 'Ground finisher',
    cooldown: 3.4,
    range: 2.5,
    description: 'Crack the ground with a single close punch. Use it at the end of a stagger.',
  },
  fists_buff: {
    role: 'Damage boost',
    cooldown: 7.2,
    range: 0,
    description: 'Boost your next combination of punches before committing to a close exchange.',
  },
  fists_buff_air: {
    role: 'Aerial boost',
    cooldown: 6.6,
    range: 0,
    description: 'Empower your next airborne strike as you rise toward a target.',
  },
  fists_air_combo: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 7.5,
    description:
      'Chase an airborne enemy with four blows. The final punch sends a coiling dragon through targets behind it.',
  },
  fists_combo_01: {
    role: 'Advancing combo',
    cooldown: 4.7,
    range: 6.5,
    description:
      'Advance in a straight line with five punches. The last erupts when you reach the middle of a group.',
  },
  fists_combo_02: {
    role: 'Pursuit combo',
    cooldown: 6.4,
    range: 12,
    description:
      'Pursue a distant target with rising hooks. Keep tapping to call lightning down at the end of the chase.',
  },
  fists_combo_03: {
    role: 'Ground combo',
    cooldown: 5.6,
    range: 7,
    description:
      'Press forward with six low strikes. Finish by splitting the ground along the enemy\u2019s retreat.',
  },
  fists_combo_04: {
    role: 'Delayed combo',
    cooldown: 5.9,
    range: 7.5,
    description:
      'Open with three crossing punches and wind up for a delayed fourth. Use a long recovery to land the finish.',
  },
  fists_combo_05_all: {
    role: 'Closing burst',
    cooldown: 5,
    range: 8,
    description: 'Rush a distant group with a flurry of punches. Tap again to end the rush in a whirlwind.',
  },
  fists_coolhandtohand_comboa: {
    role: 'Close combo',
    cooldown: 2.9,
    range: 1.5,
    description: 'Stay in place and chain three short jabs. Fit them between two slow enemy swings.',
  },
  fists_coolhandtohand_combob: {
    role: 'Wide combo',
    cooldown: 3.2,
    range: 2,
    description:
      'Land two fast punches and swing wide on the third. Cover a nearby target as it moves sideways.',
  },
  fists_coolhandtohand_comboc: {
    role: 'Delayed pair',
    cooldown: 3.5,
    range: 2.5,
    description:
      'Lead with a palm strike and pause before a forward burst. Time it for the enemy\u2019s next approach.',
  },
  fists_coolhandtohand_combod: {
    role: 'Burst combo',
    cooldown: 3.4,
    range: 3.5,
    description: 'Step through three hooks and burst outward. Use the short chain to break into a group.',
  },
  fists_coolhandtohand_comboe: {
    role: 'Lightning burst',
    cooldown: 3.8,
    range: 2.5,
    description:
      'Strike upward with both palms. Chain the final blow into lightning while the enemy stays close.',
  },
  fists_dynamichandv1_combo_a: {
    role: 'Ground combo',
    cooldown: 4.7,
    range: 5.5,
    description:
      'Drive forward through four punches. Break the ground on the last to catch enemies beyond the first.',
  },
  fists_dynamichandv1_combo_b: {
    role: 'Two-hit combo',
    cooldown: 2.6,
    range: 2,
    description: 'Jab once and cross back on the next tap. Punish a nearby enemy after it misses.',
  },
  fists_dynamichandv1_combo_c: {
    role: 'Spinning strike',
    cooldown: 3.2,
    range: 2.5,
    description: 'Start a whirlwind with one quick rising jab. Use it as enemies surround you.',
  },
  fists_dynamichandv1_combo_d: {
    role: 'Rising strike',
    cooldown: 2.4,
    range: 1.5,
    description: 'Deliver a short upward punch in place while an enemy is within arm\u2019s reach.',
  },
  fists_dynamichandv1_combo_e: {
    role: 'Wide finisher',
    cooldown: 4,
    range: 2.5,
    description:
      'Open with a jab and work toward a wide crossing punch. Catch a second enemy stepping into the final arc.',
  },
  fists_dynamichandv2_combo_a: {
    role: 'Piercing combo',
    cooldown: 4.6,
    range: 3.5,
    description:
      'Keep one target in front through five punches. Send the last blow straight through the line behind it.',
  },
  fists_dynamichandv2_combo_b: {
    role: 'Burst combo',
    cooldown: 4.3,
    range: 4,
    description: 'Follow a slow opening punch with two heavier blows. The third bursts across a tight group.',
  },
  fists_dynamichandv2_combo_c: {
    role: 'Lightning combo',
    cooldown: 5.6,
    range: 5.5,
    description:
      'Turn through a chain of blows and call down lightning on the last. Use it against enemies circling you.',
  },
  fists_grz_attack_3combo_all: {
    role: 'Ground combo',
    cooldown: 3.5,
    range: 3,
    description:
      'Tap through a short sequence of body blows. Crack the floor before the group can pull away.',
  },
  fists_grz_attack_4combo_all: {
    role: '收势连招',
    cooldown: 4.3,
    range: 5.5,
    description: 'Close the gap with four quick punches. Cross the last blow over a target trying to escape.',
  },
  fists_grz_attack_5combo_a_all: {
    role: 'Spinning combo',
    cooldown: 4.5,
    range: 4.5,
    description:
      'Rush into a group with a flurry of punches. Turn the final blow into a whirlwind around you.',
  },
  fists_grz_attack_5combo_b_all: {
    role: 'Sustained combo',
    cooldown: 5.8,
    range: 5.5,
    description:
      'Stay on a moving target with a string of quick blows. Keep tapping during a long opening to reach the last punch.',
  },
  fists_grz_attack_5combo_c_all: {
    role: 'Wide finisher',
    cooldown: 4.2,
    range: 3.5,
    description: 'Build up to a wide finishing hook. Start the windup while the enemy is staggered.',
  },
  fists_grz_attack_gauntlet_3combo_a_all: {
    role: 'Piercing combo',
    cooldown: 3.9,
    range: 3,
    description:
      'Press forward with three gauntlet blows. Aim the final straight punch at enemies standing in line.',
  },
  fists_grz_attack_gauntlet_3combo_b_all: {
    role: 'Close burst',
    cooldown: 3.7,
    range: 3,
    description:
      'Open quickly with a gauntlet strike and follow with two more. Catch nearby enemies in the final burst.',
  },
  fists_grz_attack_rapid_combo_all: {
    role: '终结技',
    cooldown: 0,
    range: 3.5,
    description:
      'Build lightning around your hands with each blow. The final punch unleashes a giant fist that drives the enemy into the ground.',
  },
}
function st(t) {
  let o = ''
  for (let s = 0; s < t.length; s += 6) {
    let [e, n, r, c, a, l] = t.slice(s, s + 6),
      i = Math.hypot(a - e, l - n),
      d = Math.round((14 * (n - l)) / i),
      p = Math.round((14 * (a - e)) / i)
    o +=
      'M' +
      e +
      ' ' +
      n +
      'Q' +
      (r - d) +
      ' ' +
      (c - p) +
      ' ' +
      a +
      ' ' +
      l +
      'Q' +
      (r + d) +
      ' ' +
      (c + p) +
      ' ' +
      e +
      ' ' +
      n +
      'Z'
  }
  return pt(o)
}
var xd = {
  fists_charge_attack_sequence: [
    'ember',
    ['halo', 142, 106, 0.88, 23],
    ['flame', 144, 95, 0.88, 35],
    ['uppercut', 101, 156, 0.97, 39],
    ['star', 166, 70, 0.56],
    st(N.fists_charge_attack_sequence),
  ],
  fists_charge_air_attack_sequence: [
    'dusk',
    ['wing', 128, 113, 1.01, -8],
    ['bolt', 149, 123, 0.98, -19],
    ['fist', 95, 90, 0.64, 144],
    ['ground', 144, 224, 0.71],
    st(N.fists_charge_air_attack_sequence),
  ],
  fists_coolhandtohand_skill01: [
    'sun',
    ['impact', 117, 153, 0.92],
    ['palm', 84, 105, 0.57, -38],
    ['palm', 161, 98, 0.73, 24],
    ['ground', 127, 210, 0.86],
    ['star', 154, 118, 0.39],
    st(N.fists_coolhandtohand_skill01),
  ],
  fists_grz_rage_mode: [
    'blood',
    ['flame', 121, 113, 1.2],
    ['tiger', 121, 122, 0.88],
    ['ring', 125, 177, 0.86, 2],
    st(N.fists_grz_rage_mode),
  ],
  fists_grz_skill_a: [
    'blood',
    ['rush', 116, 95, 1.29, 68],
    ['quake', 146, 170, 0.92],
    ['uppercut', 117, 92, 0.91, 150],
    ['ground', 123, 207, 0.89],
    st(N.fists_grz_skill_a),
  ],
  fists_grz_skill_b: [
    'sun',
    ['boxer', 169, 148, 0.83, 13, -1],
    ['crescent', 141, 130, 0.85, 115],
    ['fist', 79, 104, 0.59, -39],
    ['star', 55, 75, 0.38],
    st(N.fists_grz_skill_b),
  ],
  fists_grz_skill_c: [
    'rose',
    ['cut', 142, 129, 1.17, -37],
    ['impact', 150, 69, 0.66],
    ['uppercut', 126, 145, 0.98, 16],
    ['ring', 113, 168, 0.86, -14],
    st(N.fists_grz_skill_c),
  ],
  fists_grz_skill_d: [
    'ember',
    ['rush', 108, 121, 1, -8],
    ['hero', 96, 142, 0.81, 11],
    ['jab', 143, 111, 0.74, 2],
    ['impact', 213, 106, 0.46],
    st(N.fists_grz_skill_d),
  ],
  fists_grz_skill_e: [
    'rose',
    ['swirl', 135, 120, 0.97, 38],
    ['knuckle', 74, 163, 0.43, -35],
    ['knuckle', 191, 93, 0.41, 36],
    ['knuckle', 125, 128, 0.62, -5],
    ['star', 108, 82, 0.35],
    st(N.fists_grz_skill_e),
  ],
  fists_grz_skill_f: [
    'sky',
    ['cut', 128, 95, 1, 68],
    ['uppercut', 182, 146, 0.72, -37, -1],
    ['uppercut', 71, 151, 0.73, 35],
    ['star', 126, 71, 0.55],
    st(N.fists_grz_skill_f),
  ],
  fists_grz_skill_g: [
    'ember',
    ['rush', 97, 170, 1.1, 13],
    ['jab', 113, 126, 1, 28],
    ['ground', 158, 196, 0.97, -5],
    ['star', 189, 166, 0.57],
    st(N.fists_grz_skill_g),
  ],
  fists_grz_skill_h: [
    'plum',
    ['eclipse', 98, 129, 0.75],
    ['knuckle', 99, 122, 0.72, -22],
    ['bolt', 177, 123, 0.86, 14],
    ['star', 140, 174, 0.52],
    st(N.fists_grz_skill_h),
  ],
  fists_grz_skill_i: [
    'tide',
    ['impact', 113, 89, 0.78],
    ['uppercut', 169, 110, 0.74, 15, -1],
    ['uppercut', 79, 157, 0.81, -12],
    ['ring', 118, 167, 0.92, -22],
    st(N.fists_grz_skill_i),
  ],
  fists_grz_skill_j: [
    'blood',
    ['tiger', 160, 148, 0.82, 17],
    ['crescent', 118, 130, 0.95, -24, -1],
    ['jab', 152, 153, 0.76, 26, -1],
    ['star', 58, 112, 0.52],
    st(N.fists_grz_skill_j),
  ],
  fists_grz_skill_k: [
    'sky',
    ['rush', 114, 132, 1.24, -29],
    ['jab', 120, 139, 0.96, -29],
    ['star', 204, 76, 0.64],
    st(N.fists_grz_skill_k),
  ],
  fists_grz_skill_l: [
    'sun',
    ['bolt', 145, 130, 0.95, -127],
    ['ring', 164, 119, 0.72, 81],
    ['jab', 79, 141, 0.93, -8],
    ['star', 179, 110, 0.49],
    st(N.fists_grz_skill_l),
  ],
  fists_grz_skill_m: [
    'ember',
    ['crescent', 133, 129, 1.1, 205],
    ['uppercut', 126, 138, 0.97, -26],
    ['cut', 128, 108, 0.87, -13],
    ['star', 91, 89, 0.53],
    st(N.fists_grz_skill_m),
  ],
  fists_grz_skill_n: [
    'tide',
    ['impact', 131, 112, 1.09],
    ['jab', 71, 100, 0.61, 14],
    ['jab', 177, 160, 0.67, 25, -1],
    ['star', 129, 124, 0.62],
    st(N.fists_grz_skill_n),
  ],
  fists_grz_skill_o: [
    'rose',
    ['cut', 95, 71, 0.77, 12],
    ['jab', 88, 98, 0.65, -12],
    ['crescent', 141, 147, 0.77, 139],
    ['knuckle', 156, 153, 0.67, -14],
    st(N.fists_grz_skill_o),
  ],
  fists_grz_skill_p: [
    'plum',
    ['swirl', 125, 129, 1.08, 71],
    ['palm', 87, 136, 0.69, -25],
    ['palm', 163, 113, 0.66, 23, -1],
    ['chi', 129, 127, 0.37, -37],
    st(N.fists_grz_skill_p),
  ],
  fists_grz_skill_q: [
    'frost',
    ['bolt', 72, 113, 0.9, 18],
    ['bolt', 185, 143, 0.9, 198],
    ['knuckle', 117, 119, 0.82, 26],
    ['star', 151, 92, 0.44],
    st(N.fists_grz_skill_q),
  ],
  fists_grz_skill_r: [
    'blood',
    ['flame', 131, 139, 1.18, 180],
    ['fist', 128, 95, 0.79, 180],
    ['ground', 128, 219, 0.93],
    ['ring', 129, 209, 0.77],
    st(N.fists_grz_skill_r),
  ],
  fists_buff: [
    'sun',
    ['halo', 132, 120, 0.94],
    ['palm', 125, 143, 0.93, -14],
    ['chi', 123, 123, 0.49, 37],
    ['star', 143, 90, 0.38],
    st(N.fists_buff),
  ],
  fists_buff_air: [
    'dusk',
    ['wing', 128, 129, 1],
    ['chi', 129, 98, 0.57, 27],
    ['boxer', 128, 196, 0.72],
    ['ring', 125, 183, 1.01, -19],
    st(N.fists_buff_air),
  ],
  fists_air_combo: [
    'ember',
    ['swirl', 127, 123, 1.19, 129],
    ['dragon', 130, 115, 0.9, -18],
    ['jab', 102, 194, 0.68, -11],
    ['star', 140, 82, 0.28],
    st(N.fists_air_combo),
  ],
  fists_combo_01: [
    'sun',
    ['rush', 127, 132, 1.25, -38],
    ['knuckle', 55, 189, 0.31, -24],
    ['knuckle', 97, 140, 0.46, -7],
    ['knuckle', 157, 90, 0.67, 14],
    ['star', 178, 59, 0.48],
    st(N.fists_combo_01),
  ],
  fists_combo_02: [
    'rose',
    ['bolt', 145, 133, 1.15, 14],
    ['crescent', 135, 123, 0.94, 204],
    ['boxer', 171, 168, 0.68, 11, -1],
    ['uppercut', 96, 137, 0.83, -9],
    st(N.fists_combo_02),
  ],
  fists_combo_03: [
    'jade',
    ['cliff', 134, 173, 1.19],
    ['knuckle', 76, 75, 0.46, -19],
    ['knuckle', 179, 112, 0.61, 21, -1],
    ['ground', 123, 201, 0.93],
    st(N.fists_combo_03),
  ],
  fists_combo_04: [
    'blood',
    ['eclipse', 131, 116, 0.96],
    ['boxer', 132, 143, 0.84, 2],
    ['cut', 128, 134, 0.9, 68],
    ['cut', 130, 147, 0.87, -12],
    ['star', 127, 137, 0.58],
    st(N.fists_combo_04),
  ],
  fists_combo_05_all: [
    'dusk',
    ['swirl', 128, 129, 1.01, -19],
    ['hero', 128, 129, 0.75, -24],
    ['fist', 172, 87, 0.43, 65],
    ['ring', 121, 144, 0.93, 34],
    st(N.fists_combo_05_all),
  ],
  fists_coolhandtohand_comboa: [
    'sun',
    ['rush', 110, 117, 1.24],
    ['jab', 99, 60, 0.46, 9],
    ['jab', 140, 125, 0.79],
    ['jab', 92, 192, 0.51, -9],
    st(N.fists_coolhandtohand_comboa),
  ],
  fists_coolhandtohand_combob: [
    'frost',
    ['rush', 174, 106, 0.98, 17, -1],
    ['jab', 139, 86, 0.68, 18, -1],
    ['jab', 120, 165, 0.76, -14, -1],
    ['crescent', 121, 127, 0.96, 29, -1],
    st(N.fists_coolhandtohand_combob),
  ],
  fists_coolhandtohand_comboc: [
    'rose',
    ['rush', 106, 154, 0.98, -19],
    ['halo', 168, 102, 0.63, 24],
    ['palm', 104, 127, 0.94, 27],
    ['impact', 119, 133, 0.45],
    st(N.fists_coolhandtohand_comboc),
  ],
  fists_coolhandtohand_combod: [
    'sky',
    ['crescent', 134, 135, 0.94, -66],
    ['crescent', 131, 119, 0.85, 113],
    ['fist', 130, 131, 0.67, 19],
    ['star', 182, 79, 0.37],
    st(N.fists_coolhandtohand_combod),
  ],
  fists_coolhandtohand_comboe: [
    'plum',
    ['bolt', 133, 110, 0.88, -15],
    ['palm', 66, 145, 0.59, 13],
    ['palm', 185, 156, 0.65, -13, -1],
    ['star', 128, 63, 0.51],
    st(N.fists_coolhandtohand_comboe),
  ],
  fists_dynamichandv1_combo_a: [
    'jade',
    ['rush', 122, 91, 1.02, 24],
    ['uppercut', 84, 100, 0.6, 112],
    ['uppercut', 154, 108, 0.71, 137],
    ['quake', 174, 206, 0.66],
    ['star', 182, 157, 0.61],
    st(N.fists_dynamichandv1_combo_a),
  ],
  fists_dynamichandv1_combo_b: [
    'blood',
    ['hero', 131, 134, 0.82, 6],
    ['cut', 133, 100, 1, 64],
    ['jab', 152, 137, 0.75, -36],
    ['star', 183, 108, 0.51],
    st(N.fists_dynamichandv1_combo_b),
  ],
  fists_dynamichandv1_combo_c: [
    'sky',
    ['swirl', 119, 134, 0.97, 81],
    ['uppercut', 143, 147, 0.79, 8],
    ['ring', 130, 132, 0.9, -25],
    ['star', 153, 66, 0.52],
    st(N.fists_dynamichandv1_combo_c),
  ],
  fists_dynamichandv1_combo_d: [
    'ember',
    ['rush', 147, 146, 1.1, -68],
    ['uppercut', 126, 143, 0.97, -7],
    ['flame', 174, 163, 0.54, 35],
    ['star', 97, 45, 0.45],
    st(N.fists_dynamichandv1_combo_d),
  ],
  fists_dynamichandv1_combo_e: [
    'sun',
    ['tiger', 98, 114, 0.77, -19],
    ['cut', 125, 171, 1.02, 7],
    ['fist', 174, 138, 0.59, 67],
    ['star', 213, 98, 0.48],
    st(N.fists_dynamichandv1_combo_e),
  ],
  fists_dynamichandv2_combo_a: [
    'tide',
    ['rush', 138, 104, 0.99, -32],
    ['ring', 174, 91, 0.54, 58],
    ['ring', 117, 134, 0.68, 58],
    ['jab', 100, 155, 0.92, -32],
    ['star', 178, 104, 0.49],
    st(N.fists_dynamichandv2_combo_a),
  ],
  fists_dynamichandv2_combo_b: [
    'blood',
    ['chain', 83, 94, 0.94, -55],
    ['chain', 173, 135, 0.98, 37],
    ['impact', 112, 141, 0.99],
    ['knuckle', 121, 123, 0.87, -21],
    ['star', 68, 105, 0.39],
    st(N.fists_dynamichandv2_combo_b),
  ],
  fists_dynamichandv2_combo_c: [
    'dusk',
    ['bolt', 173, 118, 0.82, -4],
    ['chi', 73, 104, 0.56],
    ['crescent', 123, 127, 0.91, 119],
    ['boxer', 148, 166, 0.75, 12],
    st(N.fists_dynamichandv2_combo_c),
  ],
  fists_grz_attack_3combo_all: [
    'rose',
    ['rush', 126, 106, 1, 12],
    ['hero', 93, 126, 0.8, 24],
    ['knuckle', 159, 128, 0.68, 34],
    ['ground', 133, 225, 0.89],
    st(N.fists_grz_attack_3combo_all),
  ],
  fists_grz_attack_4combo_all: [
    'moon',
    ['rush', 83, 140, 1.2, -15],
    ['jab', 124, 129, 0.87, -15],
    ['cut', 128, 114, 0.89, 84],
    ['star', 177, 117, 0.67],
    st(N.fists_grz_attack_4combo_all),
  ],
  fists_grz_attack_5combo_a_all: [
    'ember',
    ['flame', 161, 91, 0.78, 17],
    ['swirl', 126, 128, 1.09, 93],
    ['knuckle', 94, 136, 0.68, -28],
    ['crescent', 137, 121, 0.81, 34],
    st(N.fists_grz_attack_5combo_a_all),
  ],
  fists_grz_attack_5combo_b_all: [
    'jade',
    ['rush', 131, 119, 1, -29],
    ['jab', 148, 71, 0.51, -29],
    ['jab', 126, 194, 0.48, -29],
    ['fist', 126, 126, 0.65, 53],
    ['impact', 193, 104, 0.42],
    st(N.fists_grz_attack_5combo_b_all),
  ],
  fists_grz_attack_5combo_c_all: [
    'blood',
    ['eclipse', 130, 105, 0.92],
    ['boxer', 99, 136, 0.81, -19],
    ['jab', 142, 108, 0.74, -21],
    ['crescent', 136, 136, 0.91, 59],
    st(N.fists_grz_attack_5combo_c_all),
  ],
  fists_grz_attack_gauntlet_3combo_a_all: [
    'moon',
    ['halo', 128, 129, 0.84, 17],
    ['bolt', 155, 124, 0.87, -117],
    ['fist', 106, 140, 0.8, 49],
    ['ring', 138, 124, 0.79, 51],
    st(N.fists_grz_attack_gauntlet_3combo_a_all),
  ],
  fists_grz_attack_gauntlet_3combo_b_all: [
    'sun',
    ['impact', 132, 121, 1.17],
    ['fist', 74, 129, 0.54, -13],
    ['fist', 177, 128, 0.58, 13, -1],
    ['chi', 128, 154, 0.37, 14],
    st(N.fists_grz_attack_gauntlet_3combo_b_all),
  ],
  fists_grz_attack_rapid_combo_all: [
    'dusk',
    ['halo', 130, 124, 0.97, 43],
    ['bolt', 56, 122, 0.85, 1],
    ['bolt', 194, 123, 0.85, 181],
    ['knuckle', 127, 113, 0.79, -8],
    ['ring', 121, 157, 0.8, -14],
    ['star', 118, 74, 0.44],
    st(N.fists_grz_attack_rapid_combo_all),
  ],
}
var i5 = {
    pitch: 1.03,
    edge: 'depth',
    hit: 'hit_hero',
    swing: 'dash',
  },
  en = {
    tint: [1, 0.071, 0.018],
    accent: [1, 0.73, 0.14],
    fists: !0,
    cuts: ['lance', 'slash'],
    reach: 0,
    weight: 0.78,
    turn: -1.67,
    pitch: 0.09,
    distance: 1.3,
    lead: 0.38,
  }
function Fe(t) {
  let { pitch: o, distance: s, lead: e } = en
  return {
    turn: t,
    pitch: o,
    distance: s,
    lead: e,
  }
}
var Qc = Ut(
  en,
  l1(
    [
      {
        clip: 'fists_charge_attack_sequence',
        label: 'Charged punch',
        style: 'nova',
        hits: [1.218],
        charge: 1.09,
      },
      {
        clip: 'fists_charge_air_attack_sequence',
        label: 'Aerial punch',
        style: 'storm',
        hits: [1.218],
        charge: 1.09,
      },
      {
        clip: 'fists_coolhandtohand_skill01',
        label: 'Palm strike',
        style: 'rift',
        hits: [1.16, 1.53, 2.08],
      },
      {
        clip: 'fists_grz_rage_mode',
        label: 'Power stance',
        view: {
          turn: -1.46,
          pitch: 0.09,
          distance: 1.48,
          lead: 0.15,
          center: {
            x: 0,
            y: 1.78,
            z: 0.13,
          },
        },
        style: 'rally',
        hits: [0.936],
      },
      {
        clip: 'fists_grz_skill_a',
        label: 'Heavy strike',
        style: 'rift',
        hits: [0.617],
      },
      {
        clip: 'fists_grz_skill_b',
        label: 'Quick hook',
        reaction: {
          lift: 0.08,
          push: 0.5,
        },
        style: 'slash',
        hits: [0.35],
      },
      {
        clip: 'fists_grz_skill_c',
        reaction: {
          lift: 0.81,
          push: 0.68,
        },
        label: 'Rising fist',
        view: Fe(-2.57),
        style: 'flare',
        hits: [0.533],
      },
      {
        clip: 'fists_grz_skill_d',
        reaction: {
          lift: 0.14,
          push: 1.14,
        },
        label: 'Body blow',
        view: Fe(0.05),
        style: 'lance',
        hits: [0.383],
      },
      {
        clip: 'fists_grz_skill_e',
        label: 'Triple blow',
        style: 'cyclone',
        hits: [0.2, 0.583, 0.867],
      },
      {
        clip: 'fists_grz_skill_f',
        reaction: {
          lift: 0.27,
          push: 0.55,
        },
        label: 'Cross counter',
        style: 'flare',
        hits: [0.267, 0.833],
      },
      {
        clip: 'fists_grz_skill_g',
        label: 'Low strike',
        style: 'rift',
        hits: [0.233],
      },
      {
        clip: 'fists_grz_skill_h',
        label: 'Delayed burst',
        style: 'storm',
        hits: [0.22, 1.171],
        charge: 0.91,
        chargeAt: 'shield',
      },
      {
        clip: 'fists_grz_skill_i',
        label: 'Rising double',
        style: 'nova',
        hits: [0.883, 1.267],
      },
      {
        clip: 'fists_grz_skill_j',
        label: 'Power hook',
        view: Fe(-2.27),
        reaction: {
          lift: 0.27,
          push: 1.05,
        },
        style: 'crescent',
        hits: [0.433],
      },
      {
        clip: 'fists_grz_skill_k',
        reaction: {
          lift: 0.08,
          push: 0.41,
        },
        label: 'Jab',
        view: Fe(-0.31),
        style: 'slash',
        hits: [0.233],
      },
      {
        clip: 'fists_grz_skill_l',
        reaction: {
          lift: 0.12,
          push: 0.87,
        },
        label: 'Straight punch',
        view: Fe(0.07),
        style: 'lance',
        hits: [0.233],
      },
      {
        clip: 'fists_grz_skill_m',
        label: 'Uppercut',
        view: {
          turn: -1.67,
          pitch: 0.11,
          distance: 1.58,
          lead: 0.43,
        },
        reaction: {
          lift: 0.96,
          push: 0.58,
        },
        style: 'flare',
        hits: [0.25],
      },
      {
        clip: 'fists_grz_skill_n',
        label: 'Cross punch',
        style: 'nova',
        hits: [0.317, 0.667],
      },
      {
        clip: 'fists_grz_skill_o',
        label: 'One-two',
        style: 'crescent',
        hits: [0.2, 0.667],
      },
      {
        clip: 'fists_grz_skill_p',
        label: 'Double palm',
        style: 'cyclone',
        hits: [0.217, 0.833],
      },
      {
        clip: 'fists_grz_skill_q',
        label: 'Four strikes',
        style: 'storm',
        hits: [0.2, 0.5, 1.083, 1.433],
      },
      {
        clip: 'fists_grz_skill_r',
        label: 'Finishing blow',
        style: 'rift',
        hits: [0.5],
      },
      {
        clip: 'fists_buff',
        label: 'Power boost',
        style: 'rally',
        hits: [0.567],
      },
      {
        clip: 'fists_buff_air',
        label: 'Air boost',
        view: {
          turn: -1.01,
          pitch: 0.1,
          distance: 1.45,
          lead: 0.15,
          center: {
            x: 0,
            y: 1.58,
            z: 0.12,
          },
        },
        style: 'rally',
        hits: [0.567],
      },
      {
        clip: 'fists_air_combo',
        label: 'Dragon rush',
        cast: Jd,
        focus: Yd,
        spawnTargets: Ed,
        soundLayers: $d,
        offhand: [1, 2],
        finisher: !1,
        view: {
          turn: -1.46,
          pitch: 0.11,
          distance: 1.76,
          lead: 0.7,
        },
        style: 'lance',
        hits: [0.2, 0.65, 1.1, 1.867],
      },
      {
        clip: 'fists_combo_01',
        label: 'Straight punches',
        style: 'nova',
        hits: [0.183, 0.75, 1.2, 1.6, 1.95],
      },
      {
        clip: 'fists_combo_02',
        label: 'Rising hooks',
        style: 'storm',
        hits: [0.35, 0.75, 1.3, 1.917, 2.4, 2.717],
      },
      {
        clip: 'fists_combo_03',
        label: 'Low barrage',
        style: 'rift',
        hits: [0.25, 0.683, 1.267, 1.883, 2.217, 2.817],
      },
      {
        clip: 'fists_combo_04',
        label: 'Cross barrage',
        style: 'flare',
        hits: [0.183, 0.5, 1.25, 3.25],
      },
      {
        clip: 'fists_combo_05_all',
        label: 'Blow flurry',
        style: 'cyclone',
        hits: [1.167, 1.65],
      },
      {
        clip: 'fists_coolhandtohand_comboa',
        label: 'Short jab chain',
        style: 'slash',
        hits: [0.317, 0.633, 1.133],
      },
      {
        clip: 'fists_coolhandtohand_combob',
        label: 'Quick punches',
        style: 'crescent',
        hits: [0.317, 0.633, 1.15],
      },
      {
        clip: 'fists_coolhandtohand_comboc',
        label: 'Palm blows',
        style: 'lance',
        hits: [0.417, 1.7],
      },
      {
        clip: 'fists_coolhandtohand_combod',
        label: 'Short hooks',
        style: 'nova',
        hits: [0.2, 0.617, 1.05],
      },
      {
        clip: 'fists_coolhandtohand_comboe',
        label: 'Rising palms',
        style: 'storm',
        hits: [0.2, 0.667, 1.167],
      },
      {
        clip: 'fists_dynamichandv1_combo_a',
        label: 'Driving fists',
        style: 'rift',
        hits: [0.5, 0.95, 1.617, 2],
      },
      {
        clip: 'fists_dynamichandv1_combo_b',
        label: 'Short cross',
        style: 'flare',
        hits: [0.2, 0.767],
      },
      {
        clip: 'fists_dynamichandv1_combo_c',
        label: 'Rising jab',
        style: 'cyclone',
        hits: [0.3],
      },
      {
        clip: 'fists_dynamichandv1_combo_d',
        label: 'Quick uppercut',
        view: Fe(-0.48),
        reaction: {
          lift: 0.48,
          push: 0.62,
        },
        style: 'slash',
        hits: [0.4],
      },
      {
        clip: 'fists_dynamichandv1_combo_e',
        label: 'Finishing cross',
        style: 'crescent',
        hits: [0.217, 0.8, 1.35, 1.683],
      },
      {
        clip: 'fists_dynamichandv2_combo_a',
        reaction: {
          lift: 0.26,
          push: 0.94,
        },
        label: 'Quick chain',
        view: Fe(-0.83),
        style: 'lance',
        hits: [0.35, 0.983, 1.317, 1.767, 2.433],
      },
      {
        clip: 'fists_dynamichandv2_combo_b',
        label: 'Heavy punches',
        style: 'nova',
        hits: [0.617, 1.15, 1.583],
      },
      {
        clip: 'fists_dynamichandv2_combo_c',
        label: 'Turning strikes',
        style: 'storm',
        hits: [0.2, 1.05, 1.367, 1.683, 2.217, 2.717],
      },
      {
        clip: 'fists_grz_attack_3combo_all',
        label: 'Driving combo',
        style: 'rift',
        hits: [0.467, 1.1],
      },
      {
        clip: 'fists_grz_attack_4combo_all',
        label: 'Four-hit rush',
        style: 'flare',
        hits: [0.217, 0.8, 1.317, 1.817],
      },
      {
        clip: 'fists_grz_attack_5combo_a_all',
        label: 'Spinning rush',
        style: 'cyclone',
        hits: [0.45, 0.85, 1.217, 1.667],
      },
      {
        clip: 'fists_grz_attack_5combo_b_all',
        label: 'Rapid blows',
        style: 'slash',
        hits: [0.217, 0.667, 1.033, 1.367, 1.7, 2, 2.367, 2.983],
      },
      {
        clip: 'fists_grz_attack_5combo_c_all',
        label: 'Sweeping finish',
        style: 'crescent',
        hits: [0.783, 1.183, 1.5],
      },
      {
        clip: 'fists_grz_attack_gauntlet_3combo_a_all',
        reaction: {
          lift: 0.24,
          push: 0.98,
        },
        label: 'Gauntlet rush',
        style: 'lance',
        hits: [0.35, 0.917, 1.45],
      },
      {
        clip: 'fists_grz_attack_gauntlet_3combo_b_all',
        label: 'Gauntlet flurry',
        style: 'nova',
        hits: [0.233, 0.7, 1.25],
      },
      {
        clip: 'fists_grz_attack_rapid_combo_all',
        label: 'Thunder gauntlets',
        ...tn,
        view: {
          turn: -1.43,
          pitch: 0.084,
          distance: 1.56,
          lead: 0.21,
        },
        style: 'storm',
      },
    ],
    Od,
  ),
)
function t3(t) {
  if (t?.clip !== 'fists_grz_skill_q') return t
  let o = [0, 1],
    s = t.hits.map((n, r) => (o.includes(r) ? 'shield' : 'tip')),
    [e] = Ut(en, [
      {
        ...t,
        draw: void 0,
        offhand: o,
        targetAnchors: s,
      },
    ])
  return {
    ...e,
    order: t.order,
  }
}
var jc = [0.44, 0.085, 1],
  s3 = [0.038, 0.52, 1],
  De = [0.48, 0.91, 1],
  e3 = [1, 0.61, 0.115],
  l5 = [0.115, 0.079, 0.096]
function o3(t, o, s, e, n) {
  let r = o < 0 ? 'tip' : 'shield',
    c = o < 0 ? jc : s3,
    a = o < 0 ? e3 : De,
    l = t.current[r],
    i = n * (0.23 + s * 0.55 + e * 0.48),
    d = t.v().subVectors(l, t.point(t.t - 0.055, r)),
    p = d.length()
  p < 0.02 ? d.copy(t.current.forward) : d.normalize()
  let h = o * t.t * 13
  if (
    (t.arc(l, d, 0.1 + e * 0.053, h, 4.48, 0.016, a, i, 16),
    t.light.flare(l, 0.174, 0.174, c, 0.49 * i),
    t.illuminate(l, c, i * 0.077),
    t.reduced)
  )
    return
  let u = i * k(p, 0.044, 0.27)
  if (u > 0.01) {
    let m = t.v(),
      _ = t.v(),
      g = t.v(),
      b = t.v(),
      w = t.v(),
      y = t.v().crossVectors(d, t.v().subVectors(t.light.eye, l)).normalize()
    for (let V = 0; V <= 9; V++) {
      let S = V / 9
      t.point(t.t - 0.104 * (1 - S), r, w)
      let L = (0.027 + 0.064 * s) * Math.sin(S * 2.3)
      ;(g.copy(w).addScaledVector(y, L),
        b.copy(w).addScaledVector(y, -L),
        V && (t.veil.ribbon(m, b, g, _, c, u * 0.82, (V - 1) / 9, S), t.line(_, g, 0.01, a, u * S)),
        m.copy(b),
        _.copy(g))
    }
    s > 0.15 && Jo(t, t.point(t.t - 0.089, r), g, u, 0.011, o * 21)
  }
  if (!e) return
  let f = 0.12 + 0.52 * (1 - k(t.t, 3.727, 4.015))
  for (let m = 0; m < 5; m++) {
    let _ = h + (m * TAU) / 5,
      g = t.offset(l, t.light.right, f * Math.cos(_)).addScaledVector(t.light.up, f * Math.sin(_))
    ;(Jo(t, g, l, e * n, 0.019, m * 9), t.glint(g, 0.067, De, e * n))
  }
  t.arc(l, t.current.forward, f, h, 5.98, 0.022, De, e * n)
}
function d5(t, o, s, e, n, r, c, a) {
  let l = s < 0 ? 'tip' : 'shield',
    i = t.point(o, l),
    d = t
      .v()
      .subVectors(i, t.point(o - 0.042, l))
      .normalize(),
    p = t
      .v()
      .crossVectors(d, Math.abs(d.y) > 0.96 ? zt : v)
      .normalize(),
    h = t.v().crossVectors(p, d),
    u = s < 0 ? jc : s3,
    f = s < 0 ? e3 : De,
    m = n ? 1.69 : e ? 1 : 0.55,
    _ = c * k(r, e ? 0.124 : 0.073, 0.009),
    g = easeOutCubic(r / (e ? 0.23 : 0.11))
  ;(e && !t.reduced && t.fields?.pressure?.(i, r, n ? 1.65 : 1.14),
    _ > 0 &&
      (t.glint(i, m * 0.237, f, _ * 1.32),
      t.illuminate(i, f, 0.249 * m * _),
      t.veil.flare(i, m * (0.193 + 0.24 * g), m * (0.19 + 0.16 * g), u, _, T.impact, r)))
  let b = c * k(r, e ? 0.221 : 0.106, 0.015)
  if (b && !t.reduced) {
    let w = e ? 13 : 6,
      y = t.v(),
      V = t.v(),
      S = t.v()
    for (let Q = 0; Q < w; Q++) {
      let j = a + (TAU * Q) / w,
        P = m * (0.31 + 0.46 * I(a + 3 * Q))
      ;(S.copy(d)
        .multiplyScalar(0.2 + I(a + 3 * Q + 1) * 1.63)
        .addScaledVector(p, Math.cos(j))
        .addScaledVector(h, Math.sin(j))
        .normalize(),
        y.copy(i).addScaledVector(S, P * g * g),
        V.copy(i).addScaledVector(S, P * (0.28 + 0.8 * g)),
        t.line(y, V, 0.011 + 0.018 * I(a + 3 * Q + 2), Q % 3 ? u : f, b * 1.34))
    }
    let L = t.offset(i, d, m * g * 0.26),
      Z = m * (0.067 + 0.41 * g)
    for (let Q = 0; Q < 2; Q++) {
      let j = a + Math.PI * Q + r * 9
      ;(t.arc(L, d, Z, j, 2.83, m * 0.037, u, b, 18), t.arc(L, d, Z * 0.92, j, 1.87, m * 0.013, f, b, 12))
    }
    e && r < 0.12 && Jo(t, y, i, b, 0.015, a)
  }
  t.burst(i, r, f, n ? 41 : e ? 22 : 9, 6.34 * m, {
    axis: d,
    spread: 1.24,
    life: n ? 0.45 : e ? 0.29 : 0.161,
    size: e ? 1 : 0.68,
    seed: a,
  })
}
function p5(t) {
  let { fx: o, age: s, point: e, frame: n, power: r } = t,
    c = s - _o
  if (c < 0 || c > 0.88) return
  let a = h1(o, e, n.forward)
  if (
    (o.wave(a, c, 3.07, 0.67, jc, 0.84 * r),
    o.illuminate(o.offset(a, v, 0.31), De, r * 1.36 * k(c, 0.27, 0)),
    o.reduced)
  )
    return
  o.fields?.pressure?.(a, c, 1.9)
  let l = k(c, 0.52, 0.028),
    i = easeOutCubic(c / 0.335)
  for (let d = 0; d < 11; d++) {
    let p = (d * TAU) / 11 + I(d * 9) * 0.29,
      h = o.v(Math.cos(p), 0, Math.sin(p)),
      u = 0.83 + I(91 + d) * 1.51,
      f = o.offset(a, h, 0.09 + 0.19 * i),
      m = o.offset(a, h, u * i + 0.26)
    ;((m.y += 0.035), Jo(o, f, m, l, 0.017, d * 5), o.glint(m, 0.079, De, l))
    for (let _ = 0; _ < 3; _++) {
      let g = d * 17 + _ * 3,
        b = c - 0.074 * I(g),
        w = b * (1.39 + 3.52 * I(g + 1) - 6.7 * b)
      if (w <= 0) continue
      let y = (0.019 + 0.046 * I(g + 2)) * k(w, 0, 0.065),
        V = o.offset(a, h, 0.16 + b * (u + _ * 1.37))
      V.y += w
      let S = p + b * (8 + _ * 6),
        L = o.v(Math.cos(S), Math.sin(S), 0.41).normalize(),
        Z = o.v().crossVectors(h, L).normalize(),
        Q = o.offset(V, L, y),
        j = o.offset(V, Z, y * 0.82),
        P = o.offset(V, L, -y * 1.4),
        A = o.offset(V, Z, -y * 0.58)
      ;(o.veil.quad(Q, j, P, A, l5, 0.95, T.gilt, 0, 1, g), o.line(Q, j, 0.014, De, 0.31 + l))
    }
  }
}
function n3(t) {
  let o = Yo(t, tn),
    { age: s, power: e, end: n } = o,
    r = e * M(t.t, 0.038, 0.224, n, n + 0.085)
  r && (o3(t, -1, N1(t.t, -1), M(s, -0.354, -0.162, -0.051, 0.012), r), o3(t, 1, N1(t.t, 1), 0, r))
  for (let c = 0; c < Qs.length; c++) {
    let [a, l, i] = Qs[c],
      d = t.t - a
    if (d < 0) break
    d <= (a === n ? 0.45 : i ? 0.29 : 0.161) && d5(t, a, l, i, a === n, d, e, 37 * c)
  }
  ;(zc(o), Nn(o), p5(o))
}
function r3(t) {
  if ((t.weapon ?? t.actor?.weapon) !== 'fists') return null
  let o = Ca(t)
  if (!o) return null
  let s = t.actor?.previewClip?.effect,
    e = t.index ?? 0,
    n = s?.skill?.clip === t.technique ? s?.hands?.[e] : void 0
  return (n != null && (o.side = n), o)
}
var h5 = {
    slash: 'jab-1',
    lance: 'drive-1',
    flare: 'drive-3',
    crescent: 'drive-2',
    cyclone: 'drive-3',
    nova: 'drive-4',
    rift: 'drive-4',
    storm: 'drive-4',
  },
  u5 = {
    fists_grz_skill_d: ['drive-2'],
    fists_grz_skill_e: ['jab-2', 'jab-3', 'drive-3'],
    fists_grz_skill_q: ['jab-1', 'drive-1', 'jab-3', 'drive-4'],
    fists_grz_skill_r: ['release'],
    fists_air_combo: ['drive-3', 'jab-2', 'drive-1', 'drive-4'],
  }
function f5({ targetAnchors: t, offhand: o }, s) {
  return t ? (t[s] === 'shield' ? -1 : 1) : o ? (o.includes(s) ? -1 : 1) : s % 2 ? -1 : 1
}
function c3(t, o = '/app/motions/thunder/') {
  let { clip: s, charge: e, contacts: n = t.hits, style: r } = t,
    c = t.soundLayers?.(t) ?? []
  function a(i, d, p, h, u, f) {
    c.push({
      at: i,
      name: o + d + '.mp3',
      offset: 0,
      level: p,
      rate: h,
      pan: u,
      ...f,
    })
  }
  let l = e ? 'release' : (h5[r] ?? 'drive-1')
  for (let [i, d] of n.entries()) {
    let p = i === n.length - 1,
      h = f5(t, i),
      u = i % 3 === 2 && d - n[i - 1] > 0.28 ? 'drive-2' : 'jab-' + (1 + (i % 3)),
      f = u5[s]?.[i] ?? (p ? l : u),
      m = !f.startsWith('jab-'),
      _ = p ? (m ? 0.68 : 0.53) : m ? 0.53 : 0.45,
      g = p ? (e ? 0.95 : 1) : [1.04, 0.99, 1.08, 0.95][i % 4],
      b = d - Math.max(n[i - 1] ?? 0, p ? (e ?? 0) : 0)
    if (b > 0.1) {
      let w = m && b >= 0.33,
        y = w ? Math.min(0.336, b - 0.045) : 0.09
      a(d - y, w ? 'draw' : 'rush', m ? 0.167 : 0.109, (w ? 0.342 : 0.095) / y, -0.17 * h, {
        sync: !0,
        fallback: 'wind',
      })
    }
    ;(a(d, f, _, g, 0.085 * h, {
      impact: !0,
      fallback: 'depth',
      beat: i,
    }),
      p &&
        r === 'storm' &&
        a(d + 0.019, 'spark', 0.143, 1, -0.095 * h, {
          beat: i,
        }))
  }
  return {
    cues: c.sort((i, d) => i.at - d.at),
    pitch: t.voice.pitch,
    charge: e,
  }
}
var m5 = [
    ['drive-2', 0.6, 0.98],
    ['drive-1', 0.58, 1.07],
    ['drive-3', 0.54, 1.02],
    ['drive-return', 0.59, 1, 0],
    ['drive-4', 0.58, 1.1],
    ['drive-return', 0.61, 1, 0.3],
    ['drive-return', 0.67, 1, 0.6],
    ['release', 0.79, 1],
  ],
  a3 = [
    0.207, 0.237, 0.16, 0.194, 0.251, 0.179, 0.144, 0.255, 0.174, 0.164, 0.26, 0.135, 0.198, 0.254, 0.191,
    0.231, 0.135, 0.196, 0.226, 0.234, 0.254, 0.154,
  ]
function i3({ landingTimes: t }, o = '/app/motions/thunder/') {
  let s = []
  function e(d, p, h, u, f, m) {
    s.push({
      at: d,
      name: o + p + '.mp3',
      offset: 0,
      level: h,
      rate: u,
      pan: f,
      ...m,
    })
  }
  let n = Qs.at(-1)[0]
  ;(e(0.48, 'current', 0.117, 1, 0, {
    sync: !0,
    atmosphere: !0,
  }),
    e(n - 0.369, 'surge', 0.32, 1, 0, {
      sync: !0,
      fallback: 'wind',
    }))
  let r = 0,
    c = 0,
    a = 0,
    l = 0,
    i = 0
  for (let [d, p, h] of Qs) {
    let u = d - i
    if (u >= 0.336 && d !== n)
      e(d - 0.336, 'draw', 0.108, 1, -0.12 * p, {
        sync: !0,
        fallback: 'wind',
      })
    else if (h && d !== n) {
      let f = Math.min(0.086, u - 0.022)
      e(d - f - 0.004, 'rush', 0.105, 0.086 / f, -0.16 * p, {
        sync: !0,
      })
    }
    if (h) {
      let [f, m, _, g] = m5[r],
        b =
          g === void 0
            ? {}
            : {
                offset: g,
                gate: 0.276,
              }
      e(d, f, m, _, d === n ? 0 : 0.085 * p, {
        ...b,
        impact: !0,
        fallback: 'depth',
        beat: r++,
      })
    } else if (c === 0)
      e(d, 'jab-3', a3[c++], 1.13, 0.16 * p, {
        follow: r - 1,
        fallback: 'shear',
      })
    else {
      let f = p > 0 ? a++ : l++,
        m = p > 0 ? 'jab-cyan' : 'jab-violet',
        _ = a3[c++]
      e(d, m, _, 1, (0.4 - 0.74 * _) * p, {
        offset: f * 0.12,
        gate: 0.096,
        follow: r - 1,
        fallback: 'shear',
      })
    }
    i = d
  }
  return (
    e(n + 0.016, 'spark', 0.21, 0.81, 0.05, {
      beat: r - 1,
    }),
    t &&
      (e(t[0], 'slam', 0.49, 1, 0, {
        fallback: 'stone',
      }),
      e(t[1], 'bounce', 0.175, 1, -0.18)),
    {
      cues: s.sort((d, p) => d.at - p.at),
    }
  )
}
var Pc = 'fists/gdc/',
  l3 = {
    name: Pc + 'drive-3.mp3',
    level: 0.67,
    rate: 0.95,
    impact: !0,
  },
  _5 = {
    plate: ['fists/plate-1.mp3', 'fists/plate-2.mp3'],
    hide: ['fists/hide-1.mp3', 'fists/hide-2.mp3'],
  }
function d3(t) {
  let o = _5[t] ?? [],
    s = {
      cues: [
        l3,
        {
          name: 'depth',
        },
        ...o.map((c) => ({
          name: c,
        })),
      ],
    },
    e = 0
  function n(c, a, { impact: l, kind: i }) {
    let { armored: d, side: p, weight: h } = l,
      u = 0.085 * p,
      f = a.level * (d ? 0.8 : 1)
    if (
      (c.play({
        ...a,
        level: f,
        pan: u,
        contact: !0,
      }),
      !o.length)
    )
      return
    let m = i === 'heavy' || i === 'finish'
    c.play(
      {
        name: o[e++ % o.length],
        pan: u,
        rate: (1.15 - 0.26 * h) * (d ? 1.12 : 1),
        level: f * (t === 'plate' ? 0.64 : 0.79),
        gate: d ? 0.09 : m ? 0.29 : 0.15,
      },
      0.007,
    )
  }
  function r(c, a) {
    a.kind === 'parry' && a.perfect
      ? c.play({
          name: 'depth',
          rate: 1.17,
          level: 0.25,
          gate: 0.16,
          impact: !0,
        })
      : a.impact && n(c, l3, a)
  }
  return {
    score: s,
    play: r,
    punch: n,
  }
}
function p3(t, o, s) {
  if (t.style === 'rally') return wn(t, o, s)
  let e =
      t.clip === 'fists_grz_attack_rapid_combo_all'
        ? i3({}, Pc)
        : c3(
            {
              ...t,
              voice: o,
            },
            Pc,
          ),
    n = t.contacts ?? t.hits,
    r = n.map(() => []),
    c = s?.map(() => ({
      cues: [],
    }))
  for (let i of e.cues)
    if ((i.beat != null && r[i.beat].push(i), c)) {
      let d = n.find((p) => p >= i.at) ?? n.at(-1)
      c[s.findLastIndex((p) => p <= d)].cues.push(i)
    }
  let a = P1(t, e, c)
  function l(i) {
    let d
    function p(u, { section: f, from: m, to: _ }) {
      let { cues: g } = c?.[f] ?? e
      for (let b = m; b < _; b++) {
        let w = g[b]
        ;(i && (w.impact && (d = void 0), w.beat != null || (w.follow != null && w.follow !== d))) ||
          u.play(w)
      }
    }
    function h(u, f) {
      d = f.index
      for (let m of r[d]) m.impact ? i.punch(u, m, f) : u.play(m, m.at - n[d])
    }
    return {
      score: e,
      play: p,
      contact: h,
    }
  }
  return {
    clip: t.clip,
    score: e,
    advance: a,
    play: l().play,
    swings: l,
  }
}
var g5 = Qc.map((t) =>
    t.clip === 'fists_grz_attack_rapid_combo_all'
      ? {
          ...t,
          draw: n3,
          overhead: !0,
          landAtContact: !0,
        }
      : t3(t),
  ),
  et = Ho(
    {
      ...qc,
      skills: g5,
      audio: p3,
    },
    'fists_',
  ),
  Mw = {
    id: 'fists',
    name: '拳套',
    impact: r3,
    impactAudio: d3,
    speed: 6.8,
    range: 3.2,
    moves: {
      attack: et('coolhandtohand_combod', [22, 23, 39], {
        description: 'Step through three hooks and burst outward on the last.',
        cooldown: 0,
        approach: 2.1,
        strafe: 2.6,
        steps: [0, 0.39, 0.82],
        air: et('grz_skill_k', [44], {
          steps: [0],
          sourceClip: 'fists_grz_jump_attack_1',
          approach: 2.6,
        }),
      }),
      arc: et('grz_skill_d', [86], {
        approach: 7.6,
      }),
      sky: et('grz_skill_c', [75], {
        approach: 3,
        lift: 2.1,
        launch: !0,
      }),
      lastLight: et('grz_skill_q', [25, 28, 30, 64], {
        approach: 3,
        pursue: 3.6,
        description: 'Strike in two quick pairs and bring lightning down on the final blow.',
      }),
      undertow: et('charge_attack_sequence', [151], {
        approach: 2,
        range: 4.2,
        strain: 0.25,
        description: 'Gather power in one fist and release a close-range burst.',
        air: et('charge_air_attack_sequence', [156], {
          approach: 3.8,
          lift: 1.4,
          range: 4.3,
          strain: 0.22,
          description: 'Gather lightning in midair and punch down through the target.',
        }),
      }),
      ult: et('grz_attack_rapid_combo_all', [20, 20, 23, 23, 24, 25, 28, 132], {
        duration: 4.88,
        air: et('air_combo', [45, 45, 52, 131], {
          duration: 2.5,
          description: 'Strike four times from the air and send a coiling dragon through the target.',
        }),
      }),
    },
  },
  kw = [
    et('grz_skill_a', [103], {
      approach: 3.8,
      strain: 0.17,
      description: 'Step forward and crack the ground with one heavy blow.',
    }),
    et('grz_skill_b', [62], {
      approach: 2.2,
    }),
    et('grz_skill_e', [26, 29, 56], {
      approach: 3.3,
      range: 4.2,
      description: 'Land three quick blows and raise a whirlwind.',
    }),
    et('grz_skill_f', [35, 56], {
      approach: 2.4,
      protection: {
        easy: 0.45,
        hard: 0.24,
      },
      description: 'Answer an incoming swing with a quick punch and a crossing blow.',
    }),
    et('grz_skill_g', [77], {
      approach: 5.7,
      strain: 0.11,
      description: 'Rush in low and split the ground on impact.',
    }),
    et('grz_skill_h', [39, 110], {
      range: 4,
      approach: 2.9,
      description: 'Land a quick opening blow, then wind up for a lightning strike.',
    }),
    et('grz_skill_i', [46, 82], {
      approach: 3,
      lift: 1.3,
      description: 'Wind up for a rising punch and follow with a close burst.',
    }),
    et('grz_skill_j', [77], {
      range: 4,
      description: 'Throw a broad hook from a standing position.',
    }),
    et('grz_skill_k', [50], {
      approach: 2.7,
    }),
    et('grz_skill_l', [64], {
      range: 5.7,
    }),
    et('grz_skill_m', [65], {
      lift: 1,
      range: 3.3,
    }),
    et('grz_skill_n', [34, 58], {
      approach: 2.5,
      description: 'Follow a short punch with a crossing blow that bursts outward.',
    }),
    et('grz_skill_o', [32, 53], {
      strafe: 2.7,
      description: 'Lead with a jab and follow with a sweeping punch.',
    }),
    et('grz_skill_p', [37, 77], {
      approach: 4.6,
      range: 4.3,
      description: 'Advance with two palm blows. The second raises a whirlwind.',
    }),
    et('grz_skill_r', [98], {
      approach: 2.2,
      strain: 0.24,
    }),
    et('coolhandtohand_skill01', [38, 43, 94], {
      approach: 3.8,
      pursue: 3,
      strain: 0.21,
      description: 'Advance with three palm strikes and split the ground on the last.',
    }),
    et('combo_01', [22, 22, 25, 29, 67], {
      approach: 5.2,
      pursue: 3,
      description: 'Pursue the target through five punches and finish with an explosive blow.',
    }),
    et('combo_02', [27, 28, 30, 32, 35, 72], {
      approach: 6.7,
      pursue: 4.3,
      description: 'Pursue the target with rising hooks and call down lightning on the last blow.',
    }),
    et('combo_03', [24, 25, 27, 29, 31, 78], {
      approach: 5,
      pursue: 3.9,
      strain: 0.19,
    }),
    et('combo_04', [29, 34, 40, 115], {
      approach: 3.6,
      pursue: 3.5,
      strain: 0.26,
    }),
    et('combo_05_all', [62, 92], {
      approach: 8.2,
      range: 4.2,
      description: 'Rush the target with a flurry of punches and end the rush in a whirlwind.',
    }),
    et('coolhandtohand_comboa', [25, 26, 48], {
      range: 3.1,
    }),
    et('coolhandtohand_combob', [26, 29, 51], {
      approach: 2,
      range: 4.1,
    }),
    et('coolhandtohand_comboc', [39, 87], {
      approach: 2,
      range: 5.1,
    }),
    et('coolhandtohand_comboe', [29, 35, 57], {
      approach: 3.1,
      lift: 1,
    }),
    et('dynamichandv1_combo_a', [30, 32, 38, 72], {
      approach: 4.6,
      pursue: 3.4,
      strain: 0.18,
      description: 'Drive forward through four punches and break the ground on the last.',
    }),
    et('dynamichandv1_combo_b', [28, 55], {
      strafe: 2.1,
      description: 'Punish a missed swing with a quick jab and cross.',
    }),
    et('dynamichandv1_combo_c', [84], {
      approach: 2.7,
      lift: 1.2,
      description: 'Start a whirlwind with one quick rising jab.',
    }),
    et('dynamichandv1_combo_d', [76], {
      lift: 1.3,
      range: 3,
    }),
    et('dynamichandv1_combo_e', [26, 30, 35, 57], {
      approach: 2.7,
      range: 4.2,
      description: 'Open with a jab and work toward a wide crossing punch.',
    }),
    et('dynamichandv2_combo_a', [26, 29, 32, 34, 68], {
      approach: 4.3,
      pursue: 3.3,
      description: 'Keep the target in front through five punches, ending with a heavy straight.',
    }),
    et('dynamichandv2_combo_b', [36, 41, 72], {
      approach: 3.5,
      strain: 0.22,
      description: 'Follow a slow opening punch with two heavier blows.',
    }),
    et('dynamichandv2_combo_c', [26, 27, 29, 31, 32, 63], {
      approach: 3.8,
      pursue: 3.2,
      range: 4.1,
      description: 'Turn through six blows and call down lightning on the last.',
    }),
    et('grz_attack_3combo_all', [42, 69], {
      approach: 2.9,
      strain: 0.16,
      description: 'Drive forward with body blows that crack the floor.',
    }),
    et('grz_attack_4combo_all', [26, 29, 35, 64], {
      approach: 5.8,
      pursue: 4,
    }),
    et('grz_attack_5combo_a_all', [26, 28, 33, 65], {
      approach: 5.1,
      range: 4.5,
      description: 'Rush in with a flurry of punches and turn the final blow into a whirlwind.',
    }),
    et('grz_attack_5combo_b_all', [19, 20, 21, 22, 23, 25, 27, 72], {
      approach: 4.4,
      pursue: 4.8,
      description: 'Stay on the target through a long rush of eight punches.',
    }),
    et('grz_attack_5combo_c_all', [32, 36, 76], {
      approach: 2.6,
      range: 4.2,
      strain: 0.15,
    }),
    et('grz_attack_gauntlet_3combo_a_all', [31, 34, 64], {
      approach: 4.3,
      pursue: 3.1,
      description: 'Press forward with three gauntlet blows, ending with a straight punch.',
    }),
    et('grz_attack_gauntlet_3combo_b_all', [30, 33, 60], {
      approach: 3.4,
      strain: 0.12,
      description: 'Open with a quick gauntlet strike and finish with two heavier blows.',
    }),
    et('grz_rage_mode', [0], {
      support: 'power',
    }),
    as(et),
  ]
var Ac = {}
defineGetters(Ac, {
  details: () => k3,
  icons: () => V3,
  skills: () => z5,
  voice: () => k5,
})
var b5 = [0.058, 0.026, 0.18]
function h3(t, o, s, e) {
  let { fx: n, power: r, accent: c } = t,
    a = e * r,
    l = n.light.right,
    i = n.light.up
  n.veil.flare(o, 0.41 * s, 0.53 * s, b5, 1.67 * a, T.mist, 0.41)
  for (let d of [-1, 1]) {
    let p = n.offset(o, l, d * 0.12 * s),
      h = n.offset(p, l, d * 0.126 * s).addScaledVector(i, 0.093 * s)
    n.line(p, h, 0.041 * s, c, a * 1.61)
    let u = n.offset(p, i, -0.12 * s)
    ;(Bt(t, u, n.offset(p, i, -0.36 * s), 0.041 * s, e, d),
      Zt(
        t,
        e,
        0.117 * s,
        (f, m, _) => {
          let g = -0.31 + 3.14 * _
          ;(f
            .copy(o)
            .addScaledVector(l, d * 0.31 * s * Math.sin(g))
            .addScaledVector(i, s * (0.34 * Math.cos(g) + 0.21 * (1 - _))),
            m.copy(l).multiplyScalar(-d))
        },
        17,
      ))
  }
}
function w1(t, o, s = !1) {
  return (e) => {
    let { fx: n, point: r, frame: c, last: a, age: l, ground: i, wind: d, index: p, size: h, side: u } = e
    qe(e, 1, p + 0.7, 0.31, 0.29, 'tip')
    let f = a ? t : 1
    for (let m = 0; m < f; m++) {
      let _ = l - m * 0.061,
        g = M(_, -d, -0.073, 0.16, 0.86)
      if (!g) continue
      let b = Qo(n, (TAU * m) / f + 0.93 + p),
        w = n.offset(i, b, h * (1.33 + 0.23 * (m % 2))),
        y = s ? w : r,
        V = s ? n.current.tip : w,
        S = k(_, -0.27, 0.73),
        L = n.v().lerpVectors(y, V, S)
      L.y += o * Math.sin(S * Math.PI) + 0.51 * (1 - S)
      let Z = n
        .v()
        .crossVectors(v, b)
        .multiplyScalar(Math.sin(Math.PI * S) * 0.79)
      ;(L.add(Z), h3(e, L, h * (0.73 + 0.33 * g), g))
      let Q = n.offset(L, u, 0.27 * Math.sin(_ * 3))
      Gt(e, s ? c.root : r, Q, b, 0.42, _ + 0.13, 0.72, 0.26)
    }
  }
}
function ie(t, o, s, e) {
  return (n) => {
    let {
      fx: r,
      point: c,
      age: a,
      hand: l,
      side: i,
      forward: d,
      size: p,
      last: h,
      velocity: u,
      tint: f,
      power: m,
    } = n
    qe(n, 2, o, 0.44, 0.36)
    let _ = h ? t : 1
    for (let g = 0; g < _; g++) {
      let b = a - g * 0.093,
        w = M(b, -0.043, 0.091, 0.31, 0.76),
        y = r.offset(c, d, e * p)
      if (
        ((y.y = Math.max(0.19, c.y + s)),
        r.burst(y, b - 0.51, f, 26, 4.12, {
          axis: u,
          gravity: 3.41,
          spread: 0.84,
          life: 0.51,
        }),
        r.illuminate(y, f, m * M(b, 0.44, 0.5, 0.56, 0.71) * 1.52),
        !w)
      )
        continue
      let V = o * l * (1 - 2 * (g % 2)),
        S = k(b, -0.061, 0.65),
        L = r.offset(c, d, S * e * p)
      L.y = Math.max(0.19, c.y + S * s)
      let Z = (0.43 + easeOutCubic(b / 0.49)) * p
      Zt(
        n,
        w,
        0.37 * p,
        (Q, j, P) => {
          let A = (P - 0.5) * 2.67 + V * (S - 0.41),
            F = Z * Math.sin(A)
          ;(Q.copy(L)
            .addScaledVector(i, Math.cos(V) * F)
            .addScaledVector(v, Math.sin(V) * F)
            .addScaledVector(d, Z * (Math.cos(A) - 0.91)),
            j.copy(d).negate().addScaledVector(u, -0.36))
        },
        39,
      )
    }
  }
}
function nn(t, o, s = !1) {
  return (e) => {
    let { fx: n, age: r, ground: c, index: a, side: l, point: i, last: d, wind: p, size: h } = e,
      u = M(r, -p, -0.069, 0.13, 0.69)
    for (let f = 0; f < (d ? t : 2); f++) {
      let m = Qo(n, (f * TAU) / t + 0.36 * a),
        _ = n.offset(c, m, 1.72 * h),
        g = r - 0.051 * f,
        b = n.offset(_, v, easeOutCubic(g / 0.49) * o)
      if (
        (Gt(e, _, n.current.tip, m, 0.87, r + p, p + 0.12, 0.17),
        Ko(e, c, _, l, g, 0.032, 0.37, 0.82),
        s && d)
      )
        d1(e, b, g, 3.4, 1.31, f % 2 ? -1 : 1)
      else {
        let w = n.offset(b, m, -0.61 * u)
        ;(Bt(e, _, w, u * h * 0.14, u, f), Gt(e, w, i, l, o * 0.71, g + 0.19, 0.74, 0.19))
      }
    }
  }
}
function u3(t) {
  let { fx: o, age: s, frame: e, accent: n, power: r } = t,
    c = M(s, -0.43, -0.071, 0.36, 0.9),
    a = k(s, -0.34, 0.094),
    l = k(s, 0.34, 0.84),
    i = o.v().subVectors(e.root, o.light.eye).normalize(),
    d = o
      .offset(e.root, v, 1.47 + 0.62 * a)
      .addScaledVector(i, 0.67)
      .lerp(o.current.tip, l),
    p = o.light.right,
    h = 0.42 + a * 1.03 - l * 0.94
  h3(t, d, 0.97 * h, c)
  for (let u of [-1, 1]) {
    let f = o.v().copy(d)
    ;(Zt(
      t,
      c * 1.23,
      0.37 * h,
      (m, _, g) => {
        let b = (g - 0.43) * 3.11
        ;(m
          .copy(d)
          .addScaledVector(p, u * h * (0.17 + 0.87 * Math.cos(b)))
          .addScaledVector(v, h * (0.83 * Math.sin(b) + 0.77 * g - 0.85))
          .addScaledVector(i, -0.63 * h * g),
          _.copy(p)
            .multiplyScalar(-u * Math.cos(b))
            .addScaledVector(v, -Math.sin(b)),
          g === 1 && f.copy(m))
      },
      49,
    ),
      o.glint(f, 0.26, n, r * c))
    for (let m = 0; m < 3; m++) {
      let _ = o.offset(d, p, u * h * (0.63 + 0.171 * m)).addScaledVector(v, -h * (0.17 + 0.23 * m)),
        g = o.offset(_, p, u * h * (0.29 + m * 0.03)).addScaledVector(v, -h * (0.74 - m * 0.11))
      Bt(t, _, g, 0.094 * h, c * 0.81, m + s)
    }
  }
}
function f3(t) {
  let { fx: o, age: s, frame: e, tint: n, power: r } = t,
    c = o.v().subVectors(e.root, o.light.eye).normalize(),
    a = o.offset(e.root, v, 1.22).addScaledVector(c, 0.49),
    l = o.light.right
  for (let i of [-1, 1]) {
    let d = o.v().copy(l).multiplyScalar(i)
    for (let p = 0; p <= 7; p++) {
      let h = s - p * 0.019,
        u = k(h, -0.29, 0.07),
        f = k(h, 0.26, 0.78),
        m = u * (1 - 0.83 * f),
        _ = M(h, -0.42, -0.02, 0.34, 0.77),
        g = p / 7,
        b = (0.25 + 1.88 * m) * (1.08 - 0.49 * g),
        w = m * (1.16 - 1.94 * g),
        y = o.v().copy(a)
      ;(Zt(
        t,
        _,
        p ? 0.31 : 0.46,
        (V, S, L) => {
          let Z = Math.sin(Math.PI * L)
          ;(V.copy(a)
            .addScaledVector(d, b * L)
            .addScaledVector(v, w * L + Z * (0.64 - 0.25 * g) + 0.32 * L * L * L)
            .addScaledVector(c, 0.62 * L - 0.59 * g),
            S.copy(v)
              .multiplyScalar(-1)
              .addScaledVector(d, -0.37 * L),
            L === 1 && y.copy(V))
        },
        26,
      ),
        o.reduced || o.veil.flare(y, 0.243, 0.31, n, _ * r, T.mist, p))
    }
  }
}
function Mt(t, o, s, e = 0) {
  return (n) => {
    let { fx: r, side: c, forward: a, size: l, point: i, hand: d, age: p, power: h, tint: u } = n,
      f = M(p, -0.117, 0.038, 0.197, 0.78)
    if (!f) return
    let m = easeOutCubic((p + 0.079) / 0.77),
      _ = o * l * (0.19 + m),
      g = r.v().copy(c).multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t)),
      b = r.v().crossVectors(a, g),
      w = r.offset(i, a, s * m).addScaledVector(v, e * m)
    if (
      ((w.y = Math.max(0.18, w.y)),
      Zt(
        n,
        f,
        0.4 * _,
        (y, V, S) => {
          let L = (S - 0.5) * 3.64
          ;(y
            .copy(w)
            .addScaledVector(g, d * _ * Math.sin(L))
            .addScaledVector(a, _ * (Math.cos(L) - 0.91))
            .addScaledVector(b, 0.19 * _ * Math.sin(L * 2)),
            V.copy(a).multiplyScalar(-1).addScaledVector(b, 0.24))
        },
        47,
      ),
      !r.reduced)
    )
      for (let y = 0; y < 9; y++) {
        let V = y * 0.38 - 1.52,
          S = r.offset(w, g, _ * Math.sin(V)).addScaledVector(a, _ * (Math.cos(V) - 1.13)),
          L = (0.17 + m * 0.19) * l
        r.veil.flare(S, L * 1.16, L, u, h * f * 0.51, T.mist, y)
      }
  }
}
function oo(t, o, s, e = !1) {
  return (n) => {
    let { fx: r, age: c, size: a, hand: l, point: i, power: d, tint: p, accent: h, frame: u } = n,
      f = e ? r.current.tip : i
    for (let m = 0; m < t; m += r.reduced ? 2 : 1) {
      let _ = c - m * 0.036,
        g = e ? M(_, -0.45, -0.22, 0.024, 0.39) : M(_, -0.08, 0.092, 0.34, 0.94)
      if (!g) continue
      let b = r.v().copy(i)
      Zt(
        n,
        g,
        0.132 * a,
        (y, V, S) => {
          let L = k(_ - 0.263 * (1 - S), e ? -0.41 : -0.12, e ? 0.1 : 0.81),
            Z = (m * TAU) / t + l * (L * 5.84 + m * 0.13),
            Q = o * a * (e ? 1 - L : L)
          ;(V.set(Math.cos(Z), 0, Math.sin(Z)),
            y.copy(e ? u.root : f).addScaledVector(V, Q),
            (y.y += s * a * (e ? 0.44 : L) + Math.sin(L * Math.PI) * 0.28),
            e && y.lerp(f, L),
            S === 1 && b.copy(y),
            V.multiplyScalar(-1).addScaledVector(v, -0.72))
        },
        23,
      )
      let w = g * d * (e ? k(_, 0.21, -0.07) : 1)
      ;(r.glint(b, 0.104 * a, h, w), r.veil.flare(b, 0.205 * a, 0.26 * a, p, w, T.mist, m))
    }
  }
}
function Yt(t, o, s = 0) {
  return (e) => {
    let { fx: n, frame: r, side: c, point: a, age: l, size: i, hand: d, phase: p } = e,
      h = M(l, -0.19, 0.013, 0.21, 0.71),
      u = n.offset(a, v, p * s * i),
      f = n.v().copy(v).multiplyScalar(Math.cos(o)).addScaledVector(c, Math.sin(o)),
      m = t * i * (0.29 + 0.71 * p),
      _ = d * (l * 2 + p * 3.4) + r.forward.x
    ;(Ft(e, u, f, h, _, d * 4.92, 0.17, m * 0.19, m, 0.33 * i),
      Ft(e, u, f, h * 0.71, _ + Math.PI, d * 3.78, -0.23, m, m * 0.49, 0.19 * i))
  }
}
var sr = [0.21, 0.039, 0.68],
  er = [0.42, 0.074, 1],
  nr = [0.012, 0.48, 0.29],
  Tc = [0.43, 0.031, 0.44],
  rn = [0.17, 1, 0.53],
  Ic = [0.74, 0.82, 1],
  rr = [0.09, 0.73, 1],
  cr = [1, 0.21, 0.52],
  m3 = {
    scythe_skill_01: B(
      sr,
      rn,
      ie(2, 0.28, 0.31, 1.61),
      Yt(0.98, 0.83),
      K(Mt(0.22, 1.38, 1.35), oo(4, 1.28, 0.74)),
    ),
    scythe_skill_02: B(
      Tc,
      cr,
      ie(3, 0.81, 0.21, 0.71),
      Mt(-0.76, 1.01, 0.42),
      Mt(0.79, 1.09, 0.34),
      K(Mt(-0.77, 1.28, 0.65), Mt(0.77, 1.28, 0.65)),
    ),
    scythe_skill_03: B(
      nr,
      Ic,
      w1(4, 1.61, !0),
      Mt(0.54, 1.09, 0.56),
      Yt(1.13, 1.2, 0.5),
      K(oo(6, 1.47, 1.49), Yt(1.66, 0.05)),
    ),
    scythe_skill_04: Zo(B(er, rn, nn(6, 1.48), K(Yt(1.03, 1.44, 0.91), oo(5, 1.13, 1.53))), 2, -4.7, 0.69),
    scythe_skill_05_sequence: Zo(
      B(sr, cr, w1(6, 1.57), oo(5, 1.13, 0.87, !0), K(Mt(0.13, 1.48, 0.87), Yt(1.89, -0.34))),
      3,
      5.46,
      0.71,
    ),
    scythe_speed_attack_sequence: Zo(
      B(er, rr, nn(3, 0.46, !0), Mt(0.64, 1.15, 0.81), oo(7, 1.51, 1.83)),
      2,
      7.24,
      0.59,
    ),
    scythe_speed_attack_air_sequence: Zo(
      B(
        nr,
        rr,
        ie(2, 0.59, -1.32, 2.39),
        Yt(0.92, -0.96),
        K(Mt(-0.27, 1.46, 1.36, -1.11), oo(4, 1.68, -0.42)),
      ),
      3,
      -3.1,
      0.63,
    ),
    scythe_buff: B(nr, rn, w1(3, 1.38, !0), u3),
    scythe_buff_air: B(sr, rr, oo(5, 1.28, 2.71, !0), f3),
    scythe_combo_attack_01_all: B(
      Tc,
      rn,
      ie(3, 0.14, 0.29, 1.84),
      Yt(0.83, -0.64),
      Mt(0.53, 0.86, 0.62),
      Yt(1.09, 0.48),
      oo(4, 1.28, 0.63),
      Mt(0.04, 1.56, 1.45),
    ),
    scythe_combo_attack_02_all: B(
      er,
      cr,
      w1(5, 1.17),
      Mt(0.61, 0.81, 0.78),
      Yt(1.13, -0.43),
      oo(4, 1.36, 1.41, !0),
      K(oo(8, 1.65, 0.61), Yt(1.41, 1.16)),
    ),
    scythe_combo_attack_03_all: B(
      sr,
      Ic,
      nn(7, 1.08),
      Mt(0.94, 0.82, 0.33),
      Yt(0.89, 1.27),
      Mt(-0.94, 0.88, 0.53),
      oo(3, 1.07, 1.24),
      Mt(1.19, 1.01, 0.64),
      Yt(1.15, 0.91, 0.57),
      K(Mt(1.54, 1.21, 0.44), oo(7, 1.8, 0.83)),
    ),
    scythe_combo_attack_04_all: B(
      nr,
      cr,
      w1(4, 2.08),
      Yt(0.83, -0.37),
      Mt(0.38, 0.81, 0.59),
      Yt(0.94, 0.47),
      oo(3, 0.94, 0.81),
      Mt(-0.37, 1.18, 0.83),
      Yt(1.38, 0.21),
      oo(9, 1.98, 1.49),
    ),
    scythe_combo_attack_05_all: B(
      Tc,
      rr,
      nn(4, 0.11, !0),
      Mt(0.18, 0.81, 0.54),
      Mt(-0.23, 0.95, 0.63),
      oo(3, 0.87, 0.31),
      Mt(0.34, 1.09, 0.77),
      Mt(-0.42, 1.18, 0.81),
      Yt(1.09, 0.85),
      K(Yt(1.55, 0.22), oo(5, 0.98, 2.01)),
    ),
    scythe_combo_attack_air_all: B(
      er,
      Ic,
      ie(2, 0.93, -0.67, 0.92),
      Yt(0.84, 1.16),
      Mt(0.47, 0.83, 0.81),
      oo(5, 0.92, 0.57),
      K(Mt(-0.74, 1.14, 0.88, -0.3), Mt(0.91, 1.15, 0.89, -0.3)),
    ),
    scythe_combo_attack_air_wave_all: B(
      [0.14, 0.13, 0.76],
      rn,
      ie(3, 0.46, -1.84, 2.83),
      Mt(0.32, 0.73, 1.41, -0.43),
      Mt(-0.39, 0.87, 1.62, -0.58),
      Mt(0.46, 0.99, 1.79, -0.72),
      K(Mt(-0.03, 1.37, 2.1, -0.92), oo(4, 1.23, 0.73)),
    ),
    scythe_combo_attack_wave_all: B(
      [0.08, 0.39, 0.42],
      [0.65, 1, 0.37],
      ie(3, 1.41, 0.07, 3.26),
      Mt(0.59, 0.93, 1.39),
      Mt(-0.5, 1.02, 1.54),
      Mt(0.28, 1.19, 1.68),
      K(Mt(1.49, 0.97, 2.37), Yt(0.78, 1.62)),
    ),
  }
var qo = [0.05, 0.94, 0.61],
  cn = [0.087, 0.016, 0.19],
  v1 = [0.43, 0.087, 0.91],
  w5 = [
    [-0.36, 0],
    [-0.082, 0.087],
    [0.12, 0.046],
    [0.25, 0],
  ]
function v5(t) {
  let { fx: o, age: s, ground: e, power: n } = t,
    r = M(s, -1.73, -0.76, -0.11, 0.26)
  if (!r) return
  let c = k(s, -0.25, o.target ? 0 : 0.079),
    a = o.offset(e, v, 2.71).addScaledVector(o.light.right, 0.58),
    l = o.v().subVectors(a, o.light.eye).normalize(),
    i = o.light.right,
    d = o.light.up,
    p = o.offset(a, l, 1.14).lerp(e, c),
    h = (0.28 + 1.43 * k(s, -1.63, -0.73)) * (1 - 0.89 * c),
    u = r * n
  for (let f = 0; f < 4; f++) {
    let m = f === 3 ? qo : cn,
      _ = h * (f === 3 ? 1.34 : 1.18)
    o.veil.flare(p, _, _, m, u * (f === 3 ? 0.83 : 1.19), f === 3 ? T.surge : T.mist, f * 0.77)
  }
  for (let f = 0; f < 7; f++) {
    let m = (TAU * f) / 7 - s * 1.21,
      _ = f % 2 ? qo : v1
    o.arc(p, l, h, m, 0.91, 0.029, _, u * 1.76, 19)
    let g = o.v().copy(i).multiplyScalar(Math.sin(m)).addScaledVector(d, Math.cos(m)),
      b = o.offset(p, g, h * 0.98),
      w = o.offset(p, g, h * (f % 2 ? 1.31 : 1.22))
    ;(Bt(t, b, w, 0.053, r, s + f), o.reduced || Ft(t, p, l, r * 0.81, m, 1.64, 0.29, h, h * 1.31, 0.19))
  }
  o.illuminate(p, qo, u * 1.89)
}
var _3 = 0.074,
  g3 = 0.74
function b3(t, o) {
  let [s, e, n] = o.hits,
    r = t.sample(s).tip,
    c = t.sample(e).tip,
    a = t.sample(n).tip,
    l = t.sample(n + g3).root,
    i = l.clone().sub(a).setY(0).normalize(),
    d = i.clone().cross(v),
    p = [0, 3, 5].map((h) => {
      let u = createActor(114 + h, 'hero', 0, 0, Math.PI),
        f = a
          .clone()
          .lerp(l, h / 8)
          .addScaledVector(d, h ? 0.21 : 0)
      return {
        i: h,
        target: u,
        base: f,
      }
    })
  return (h, u) => {
    h.actors.length = 1
    let f = h.clock,
      m = u ? 0.28 : 1
    for (let { target: _, i: g, base: b } of p) {
      let w = f - n - g * _3
      if (
        ((_.opacity = 0.31 * (g ? M(w, -0.42, -0.12, 0.51, 0.78) : M(f, 0, 0.23, n + 0.51, n + 0.78))),
        _.opacity <= 0.001)
      )
        continue
      let y = clampRef(w / 0.51),
        V = g % 2 ? 1 : -1,
        S = easeOutCubic(y) * (0.72 + 0.28 * m),
        L = g || f >= n ? w : f - (f >= e ? e : s)
      if (!g && f < n) {
        let Z = f < e,
          Q = Z ? r : c,
          j = Z ? c : a,
          P = Z ? k(f, s, e) : k(f, e, n)
        ;((_.x = lerp(Q.x, j.x, P)),
          (_.z = lerp(Q.z, j.z, P)),
          (_.y =
            lerp(Math.max(0, Q.y - 1.61), Math.max(0, j.y - 1.61), P) * k(f, 0, s) + m * 1.49 * P * (1 - P)))
      } else
        ((_.x = b.x + S * (0.52 * i.x + 0.87 * V * d.x)),
          (_.z = b.z + S * (0.52 * i.z + 0.87 * V * d.z)),
          (_.y = m * 3.42 * y * (1 - y)))
      ;((_.flash = 0.44 * M(L, 0, 0.032, 0.06, 0.19)),
        L < 0 ? setClip(_, 'idle_combat', f, !0) : setClip(_, 'hit_combat_f', L),
        h.actors.push(_))
    }
  }
}
function y5(t) {
  let { fx: o, age: s, end: e, ground: n, frame: r, power: c } = t,
    a = o.floor(o.at(e + g3).root, 0.046)
  o.target && ((a.x += n.x - r.tip.x), (a.z += n.z - r.tip.z))
  let l = o.v().subVectors(a, n).normalize(),
    i = o.v().crossVectors(v, l),
    d = o.v().lerpVectors(n, a, easeOutCubic(s / 0.65)),
    p = M(s, 0, 0.13, 0.57, 1.56)
  ;(o.light.line(n, d, 0.19, qo, c * p * 0.57), o.line(n, d, 0.018, qo, c * p * 2.1))
  for (let h = 0; h < 9; h++) {
    let u = s - h * _3,
      f = M(u, -0.09, 0.028, 0.31, 1.22)
    if (!f) continue
    let m = o.v().lerpVectors(n, a, h / 8),
      _ = 1.45 + 0.22 * (h % 3),
      g = h % 2 ? 1 : -1,
      b = easeOutCubic(u / 0.49),
      w = k(u, -0.09, 0.42)
    if (
      (Zt(
        t,
        f,
        0.4 * _,
        (V, S, L) => {
          let Z = (0.15 + L * 1.21 + w * 0.76) * Math.PI,
            Q = _ * (0.41 + b * 0.39)
          ;(V.copy(m)
            .addScaledVector(i, g * Q * Math.cos(Z))
            .addScaledVector(v, Q * (0.13 + b - Math.sin(Z)))
            .addScaledVector(l, (L - 0.5) * 0.93 + 0.48 * b),
            S.copy(i)
              .multiplyScalar(-g * Math.cos(Z))
              .addScaledVector(v, Math.sin(Z)))
        },
        49,
      ),
      o.wave(m, u, 1.69, 0.67, h % 2 ? qo : v1, c * 0.72),
      o.burst(m, u, qo, 19, 5.84, {
        axis: v,
        spread: 0.68,
        gravity: 3.42,
        life: 0.89,
        seed: h * 31,
      }),
      o.reduced)
    )
      continue
    let y = o.offset(m, i, g * _ * (0.87 - w * 0.63)).addScaledVector(v, _ * b)
    ;(o.veil.flare(y, 0.43, 0.67, cn, f, T.mist, h), o.glint(y, 0.14, qo, f))
  }
  ;(o.wave(n, s, 3.21, 0.66, qo, c),
    o.wave(a, s - 0.61, 2.28, 1.14, v1, c),
    o.mist(n, s, 1.81, cn, 14),
    o.mist(a, s - 0.61, 2.04, qo, 12))
}
var ar = [0.342, 1.194, 1.97]
function Cc(t, o, s = ar.length - 1) {
  s === ar.length - 1 && t.set(o.x, t.y, o.z)
}
function w3(t, o, s) {
  let e = Yo(t, s)
  ;(t.target && Cc(e.ground, t.target), v5(e), y5(e))
}
function M5(t, o, s, e, n, r) {
  let { fx: c, power: a } = t,
    l = c.v().crossVectors(v, s).normalize()
  xs(c, o, s, w5, 4, e, 0.73, v1, qo, r * a)
  for (let i of [-1, 1]) {
    let d = c.offset(o, l, i * 0.29 * e).addScaledVector(v, 0.19 * e),
      p = c
        .offset(d, l, i * 0.48 * e)
        .addScaledVector(s, -0.28 * e)
        .addScaledVector(v, (0.21 + 0.27 * Math.sin(n)) * e)
    if (
      (Zt(
        t,
        r,
        0.31 * e,
        (h, u, f) => {
          ;(h
            .lerpVectors(o, p, f)
            .addScaledVector(s, Math.sin(f * Math.PI) * 0.16 * e)
            .addScaledVector(v, Math.sin(f * Math.PI) * 0.18 * e),
            u.copy(s).negate().addScaledVector(v, -0.51))
        },
        11,
      ),
      !c.reduced)
    )
      for (let h = 0; h < 3; h++) {
        let u = c.v().lerpVectors(d, p, h * 0.28),
          f = c.offset(u, s, e * (-0.29 - 0.073 * h)).addScaledVector(l, i * 0.19 * e)
        c.line(u, f, 0.019 * e, h === 2 ? qo : v1, r * a)
      }
  }
}
function v3(t, o) {
  let s = o.hits,
    e = s.map((c) => t.sample(c).tip),
    n = t.sample(s.at(-1) + 0.42).root
  n.z += 1.24
  let r = createActor(113, 'hero', 0, 0, Math.PI)
  return (c, a) => {
    let l = c.clock,
      i = s.findLastIndex((b) => b <= l),
      d = l - s[Math.max(0, i)],
      p = e[Math.max(0, i)],
      h = e[i + 1] ?? n,
      u = i === s.length - 1,
      f = i === s.length - 2 ? 1.67 : (s[i] ?? 0),
      m = u ? k(d, 0.01, 0.41) : k(l, f, s[i + 1]),
      _ = i < 0 ? 0 : (a ? 0.31 : 1) * m * (1 - m)
    ;((r.x = lerp(p.x, h.x, m) + (u ? -1 : 1) * _), (r.z = lerp(p.z, h.z, m)))
    let g = Math.max(0, p.y - 1.38)
    ;((r.y = lerp(g, u ? 0 : Math.max(0, h.y - 1.38), m) + 1.74 * _),
      (r.flash = 0.43 * M(d, 0, 0.023, 0.069, 0.18)),
      (r.opacity = 0.31 * M(l, 0, 0.17, s.at(-1) + 0.51, s.at(-1) + 0.84)),
      i < 0 ? setClip(r, 'idle_combat', l, !0) : setClip(r, 'hit_combat_f', d),
      (c.actors[1] = r))
  }
}
function y3(t, o) {
  let s = M(t, 1.43, 1.86, 2.23, 2.68),
    e = M(t, 1.74, 2.008, 2.061, 2.39),
    n = M(t, 1.81, 1.927, 1.948, 2.038) - M(t, 2.018, 2.124, 2.146, 2.28),
    r = M(t, 1.66, 1.835, 2.21, 2.47),
    c = 0.04,
    a = 1.37 + 0.38 * s
  if (!r || !o)
    return {
      distance: a,
      lead: c,
    }
  let { x: l, y: i, z: d } = o.hero,
    p = {
      x: l + (-0.09 + 1.52 * n - l) * r,
      y: o.focusHeight(i),
      z: d + c + (0.48 + 4.93 * e - d - c) * r,
    }
  return {
    distance: a,
    lead: c,
    center: p,
  }
}
function M3(t, o, s) {
  let e = Yo(t, s),
    { age: n, point: r, power: c, end: a } = e,
    l = t.offset(t.at(a + 0.42).root, v, 1.4),
    i = k(n, -0.24, 0.011),
    d = k(n, 0.021, 0.44),
    p = t.offset(t.current.root, v, 1.46)
  p.lerp(r, i).lerp(l, d)
  for (let f = 0; f < 12; f += t.reduced ? 2 : 1) {
    let m = M(t.t, f * 0.083, 0.51 + f * 0.076, a + 0.47, a + 0.99)
    if (!m) continue
    let _ = (f * TAU) / 12 + n * 2.14 + d * 2.71,
      g = Qo(t, _, 0.34 * Math.sin(_ * 3 + n)),
      b = (0.97 + (f % 3) * 0.32) * (1 - 0.91 * i) + d * (1.29 + 0.83 * easeOutCubic((n - 0.41) / 0.56)),
      w = t.offset(p, g, b)
    w.y += 0.35 * Math.cos(_ * 2.7 + f) + 0.61 * d
    let y = t
      .v()
      .crossVectors(v, g)
      .addScaledVector(g, -i + d * 1.73)
      .normalize()
    ;(M5(e, w, y, (0.47 + (f % 3) * 0.11) * m, f + t.t * 11.6, m),
      t.reduced || t.veil.flare(w, 0.27, 0.19, cn, m, T.mist, f))
  }
  let h = M(n, -0.04, 0.081, 0.41, 0.81),
    u = t.v().subVectors(l, r).normalize()
  for (let f = 0; f < 3; f++)
    Ft(e, r, u, h, (TAU * f) / 3 + n * 3.73, 7.13, r.distanceTo(l) * d, 0.071, 1.31, 0.37)
  ;(t.burst(r, n, qo, 69, 9.41, {
    axis: u,
    life: 0.83,
    gravity: 2.43,
  }),
    t.wave(t.floor(l), n - 0.31, 2.84, 0.71, v1, c),
    t.mist(t.floor(l), n - 0.31, 2.1, cn, 15))
}
var k3 = {
  scythe_skill_01: {
    role: '突进',
    cooldown: 5.2,
    range: 12,
    description: 'Rush in with a hooking cut and sweep across enemies gathering behind the first target.',
  },
  scythe_skill_02: {
    role: 'Crossing cuts',
    cooldown: 4.2,
    range: 3.5,
    description: 'Sweep the flank, then catch the enemy ahead with a downstroke and a returning cut.',
  },
  scythe_skill_03: {
    role: '终结技',
    cooldown: 0,
    range: 6,
    description:
      'Draw an eclipse above the first two cuts. Dive through the group and leave a path of rising crescents.',
  },
  scythe_skill_04: {
    role: '蓄力爆发',
    cooldown: 4.5,
    range: 4,
    description: 'Hold low, then release a rising hook that bursts outward when enemies close in.',
  },
  scythe_skill_05_sequence: {
    role: '蓄力横扫',
    cooldown: 4.8,
    range: 3.5,
    description: 'Hold the spin and release a wide whirlwind to clear enemies from every side.',
  },
  scythe_speed_attack_sequence: {
    role: 'Rushing strike',
    cooldown: 4.4,
    range: 6.5,
    description: 'Dash in with a cut, then release the charge to strike a retreating target with lightning.',
  },
  scythe_speed_attack_air_sequence: {
    role: 'Aerial rush',
    cooldown: 4.8,
    range: 9,
    description: 'Close from the air and hold the second sweep until enemies pass beneath you.',
  },
  scythe_buff: {
    role: 'Damage boost',
    cooldown: 12,
    range: 0,
    description: 'Gather strength for a long chain of cuts. Start while enemies are still out of reach.',
  },
  scythe_buff_air: {
    role: 'Aerial boost',
    cooldown: 12,
    range: 0,
    description: 'Empower the scythe in the air before diving back into a group.',
  },
  scythe_combo_attack_01_all: {
    role: 'Hooking pursuit',
    cooldown: 6,
    range: 13,
    description: 'Keep pace with a fleeing target through five hooks and finish with a broad sweep.',
  },
  scythe_combo_attack_02_all: {
    role: 'Advancing burst',
    cooldown: 5.6,
    range: 12,
    description: 'Follow three quick cuts with an expanding burst to catch enemies gathering ahead.',
  },
  scythe_combo_attack_03_all: {
    role: 'Heavy pursuit',
    cooldown: 7.6,
    range: 15,
    description:
      'Chase through seven high cuts and break the ground on the last. Commit during a long opening.',
  },
  scythe_combo_attack_04_all: {
    role: 'Spinning rush',
    cooldown: 7,
    range: 15,
    description: 'Cut a path through a crowd and finish with a whirlwind among the enemies at the back.',
  },
  scythe_combo_attack_05_all: {
    role: 'Storm pursuit',
    cooldown: 7.8,
    range: 16,
    description:
      'Race across open ground with repeated sweeps. Lightning lands where the final cut connects.',
  },
  scythe_combo_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 12,
    description:
      'Gather shadow ravens as you pursue a target. The flock crosses through it and follows your return flight.',
  },
  scythe_combo_attack_air_wave_all: {
    role: 'Aerial wave',
    cooldown: 4.2,
    range: 5,
    description: 'Send four cutting waves from the air to hit enemies beyond your landing spot.',
  },
  scythe_combo_attack_wave_all: {
    role: 'Ranged sweep',
    cooldown: 4.4,
    range: 6,
    description: 'Stay in place and cast four waves. The last one pierces enemies in a narrow passage.',
  },
}
var V3 = {
  scythe_skill_01: [
    'jade',
    ['rush', 99, 128, 1, -18],
    ['scythe', 113, 125, 0.96, 27],
    ['ring', 130, 158, 0.95, -10],
    pt('M11 208Q143 234 230 51Q216 188 11 208Z'),
  ],
  scythe_skill_02: [
    'dusk',
    ['scythe', 132, 112, 0.89, 47],
    ['scythe', 120, 119, 0.89, -47, -1],
    ['star', 128, 164, 0.48],
    pt('M43 26Q57 178 221 221Q77 146 43 26M213 26Q194 176 38 223L108 169Z', 'silver'),
  ],
  scythe_skill_03: [
    'blood',
    ['eclipse', 145, 107, 0.99],
    ['skull', 159, 101, 0.57],
    ['scythe', 104, 144, 1.04, -25],
    ['crescent', 106, 141, 0.93, 114],
    pt('M169 16Q243 63 213 136L233 116 211 192Q272 61 169 16Z', 'gold'),
  ],
  scythe_skill_04: [
    'venom',
    ['scythe', 134, 108, 0.94, 89],
    ['ground', 106, 210, 0.87],
    ['star', 100, 169, 0.47],
    pt('M87 226Q2 192 36 83L42 126 71 117Q27 177 87 226Z'),
  ],
  scythe_skill_05_sequence: [
    'dusk',
    ['halo', 125, 131, 0.94],
    ['swirl', 128, 131, 0.82],
    ['scythe', 121, 121, 0.82, -24],
    ['ring', 122, 157, 1.01, 33],
    pt('M18 158Q63 243 223 165Q97 250 18 158M49 52Q143 3 227 131Q185 13 49 52Z'),
  ],
  scythe_speed_attack_sequence: [
    'jade',
    ['rush', 110, 117, 1, -20],
    ['scythe', 83, 114, 0.73, 13],
    ['scythe', 159, 130, 0.78, 15],
    pt('M59 76L132 21 107 56 184 29 69 117 91 69Z'),
  ],
  scythe_speed_attack_air_sequence: [
    'plum',
    ['wing', 120, 119, 0.87],
    ['scythe', 148, 138, 0.91, 181],
    ['cut', 126, 154, 0.91, 54],
    pt('M22 102L58 133 45 97 108 171ZM148 175L211 94 196 132 241 102Z', 'gold'),
  ],
  scythe_buff: [
    'venom',
    ['eclipse', 128, 124, 0.87],
    ['flame', 125, 133, 0.97],
    ['skull', 125, 122, 0.76],
    ['star', 167, 134, 0.31],
    pt('M9 214Q67 201 37 102L73 146Q45 194 9 214M182 212Q243 143 205 68L208 119 188 95Z'),
  ],
  scythe_buff_air: [
    'dusk',
    ['plume', 101, 135, 0.98, 27],
    ['raven', 125, 126, 0.81],
    ['ring', 127, 181, 0.74, -14],
    pt('M14 54L39 132 68 142 30 89 59 109ZM229 29L215 129 186 147 221 74 203 101Z', 'silver'),
  ],
  scythe_combo_attack_01_all: [
    'rose',
    ['rush', 95, 147, 0.88, -24],
    ['scythe', 136, 131, 0.92, -24],
    ['cut', 132, 135, 1, 7],
    pt('M24 219Q71 153 212 117Q87 168 65 212L75 188Z'),
  ],
  scythe_combo_attack_02_all: [
    'jade',
    ['chain', 113, 126, 1.13, 44],
    ['skull', 99, 141, 0.68],
    ['scythe', 145, 116, 0.87, 51],
    pt('M69 171Q24 118 18 43Q59 127 69 171M47 54L89 116 82 66Z'),
  ],
  scythe_combo_attack_03_all: [
    'tide',
    ['hero', 104, 159, 0.78, -17],
    ['scythe', 147, 98, 0.85, 15],
    ['crescent', 113, 113, 0.95, -107],
    pt('M30 132Q54 29 198 47Q47 11 30 132Z', 'gold'),
  ],
  scythe_combo_attack_04_all: [
    'venom',
    ['rush', 128, 111, 1.12, -6],
    ['scythe', 129, 138, 0.96, 32],
    ['star', 194, 129, 0.67],
    pt('M16 72L104 44 43 51ZM6 190Q118 182 190 139Q128 198 6 190Z'),
  ],
  scythe_combo_attack_05_all: [
    'plum',
    ['bolt', 139, 112, 0.98, -42],
    ['scythe', 128, 127, 0.83, 79],
    ['ring', 126, 180, 1, -6],
    pt('M86 26L114 79 90 76 129 159 50 60 83 63ZM198 27L184 105 165 82Z'),
  ],
  scythe_combo_attack_air_all: [
    'dusk',
    ['eclipse', 91, 92, 0.79],
    ['raven', 192, 50, 0.46, 24],
    ['raven', 90, 84, 0.64, -21],
    ['raven', 170, 152, 0.79, 30],
    ['cut', 118, 204, 0.76, 9],
    pt('M24 159Q81 190 221 61Q167 157 24 159M124 204Q215 159 244 117L211 189Z', 'silver'),
  ],
  scythe_combo_attack_air_wave_all: [
    'tide',
    ['plume', 92, 102, 0.72, -20],
    ['scythe', 97, 128, 0.72, 13],
    ['crescent', 133, 132, 0.94, 25],
    pt('M240 92Q236 227 132 245Q214 200 240 92M213 82Q202 187 107 224Q170 171 213 82Z'),
  ],
  scythe_combo_attack_wave_all: [
    'jade',
    ['skull', 86, 121, 0.74],
    ['crescent', 121, 119, 0.85, -17],
    ['crescent', 171, 133, 0.93, -19],
    pt('M48 31Q163 91 97 200Q139 84 48 31M85 46Q160 71 154 131Z'),
  ],
}
var k5 = {
    pitch: 0.79,
    edge: 'chain',
    hit: 'sk_trinity_cut',
    swing: 'hero_swing_heavy',
  },
  V5 = {
    tint: [0.33, 0.046, 1],
    accent: [0.08, 1, 0.65],
    cuts: ['crescent', 'slash', 'flare'],
    reach: 0.45,
    aimContact: Cc,
    weight: 1.21,
    turn: -1.63,
    pitch: 0.21,
    distance: 1.36,
    lead: 0.39,
  },
  S5 = Tt(
    {
      beats: [0],
      lift: 0.37,
      push: 0.69,
    },
    {
      beats: [1, 2],
      lift: 0.27,
      push: 0.68,
    },
  )
function L5(t, o) {
  return S5(t, {
    hits: o.hits,
    contacts: o.contacts,
    impactPoint: (s, e) => o.impactPoint(s, e).setY(0),
  })
}
var z5 = Ut(
  V5,
  l1(
    [
      {
        clip: 'scythe_skill_01',
        label: 'Hook and sweep',
        style: 'crescent',
        hits: [0.737, 1.257],
      },
      {
        clip: 'scythe_skill_02',
        label: 'Crossing harvest',
        style: 'flare',
        hits: [0.408, 1.518, 2.178],
        spawnTargets: L5,
      },
      {
        clip: 'scythe_skill_03',
        label: 'Eclipse harvest',
        cast: w3,
        spawnTargets: b3,
        aimAtTarget: !0,
        finisher: !1,
        view: {
          turn: -1.63,
          pitch: 0.18,
          distance: 1.77,
          lead: 0.35,
        },
        style: 'rift',
        hits: ar,
      },
      {
        clip: 'scythe_skill_04',
        label: 'Ground hook',
        reaction: {
          lift: 0.46,
          push: 0.55,
        },
        style: 'nova',
        hits: [0.604],
        charge: 0.41,
      },
      {
        clip: 'scythe_skill_05_sequence',
        label: 'Charged spin',
        style: 'cyclone',
        hits: [0.56, 1.013],
        charge: 0.93,
      },
      {
        clip: 'scythe_speed_attack_sequence',
        label: 'Rapid harvest',
        style: 'storm',
        hits: [0.57, 1.066],
        charge: 0.739,
      },
      {
        clip: 'scythe_speed_attack_air_sequence',
        label: 'Air harvest',
        style: 'crescent',
        hits: [0.57, 1.066],
        charge: 0.729,
      },
      {
        clip: 'scythe_buff',
        label: 'Power boost',
        style: 'rally',
        hits: [1.25],
      },
      {
        clip: 'scythe_buff_air',
        label: 'Air boost',
        style: 'rally',
        hits: [1.25],
      },
      {
        clip: 'scythe_combo_attack_01_all',
        reaction: {
          lift: 0.22,
          push: 0.91,
        },
        label: 'Hooking cuts',
        style: 'crescent',
        hits: [0.2, 0.783, 1.3, 1.867, 2.35],
      },
      {
        clip: 'scythe_combo_attack_02_all',
        label: 'Reaping chain',
        style: 'nova',
        hits: [0.167, 0.817, 1.3, 2.267],
      },
      {
        clip: 'scythe_combo_attack_03_all',
        label: 'High harvest',
        style: 'rift',
        hits: [0.25, 0.75, 1.167, 2.017, 2.567, 3.05, 3.55],
      },
      {
        clip: 'scythe_combo_attack_04_all',
        label: 'Slicing rush',
        style: 'cyclone',
        hits: [0.433, 0.883, 1.517, 2, 2.467, 2.95, 3.317],
      },
      {
        clip: 'scythe_combo_attack_05_all',
        label: 'Falling sweep',
        style: 'storm',
        hits: [0.4, 0.683, 1, 1.5, 1.8, 2.1, 2.85],
      },
      {
        clip: 'scythe_combo_attack_air_all',
        label: 'Raven pursuit',
        cast: M3,
        spawnTargets: v3,
        focus: y3,
        finisher: !1,
        view: {
          turn: -3.72,
          pitch: 0.04,
          distance: 1.37,
          lead: 0.04,
        },
        style: 'flare',
        hits: [0.249, 0.565, 1.063, 1.983],
      },
      {
        clip: 'scythe_combo_attack_air_wave_all',
        label: 'Air wave',
        style: 'slash',
        hits: [0.3, 0.717, 1.1, 1.517],
      },
      {
        clip: 'scythe_combo_attack_wave_all',
        label: 'Harvest wave',
        style: 'lance',
        hits: [0.3, 0.717, 1.1, 1.517],
      },
    ],
    m3,
  ),
)
var fo = Ho(Ac, 'scythe_'),
  ov = {
    id: 'scythe',
    name: '镰刀',
    speed: 6.2,
    range: 4.3,
    moves: {
      attack: fo('speed_attack_sequence', [35, 48], {
        cooldown: 0,
        approach: 3,
        strafe: 1.8,
        steps: [0, 0.8],
        description: 'Dash in with a cut, then strike again with lightning.',
        air: fo('speed_attack_air_sequence', [37, 52], {
          steps: [0, 0.8],
          approach: 3.6,
          description: 'Close from the air with two quick sweeps.',
        }),
      }),
      arc: fo('skill_01', [48, 79], {
        approach: 7.8,
        pursue: 3.4,
        description: 'Rush in with a hooking cut and follow with a wide sweep.',
      }),
      sky: fo('combo_attack_wave_all', [26, 27, 28, 62], {
        description: 'Stand your ground and cast four waves. The last one hits hardest.',
        range: 6.2,
        air: fo('combo_attack_air_wave_all', [29, 30, 31, 62], {
          range: 6.2,
          lift: 1.1,
          description: 'Send four cutting waves forward from the air.',
        }),
      }),
      lastLight: fo('skill_02', [42, 46, 87], {
        approach: 4.2,
        pursue: 3.7,
        range: 4.8,
      }),
      undertow: fo('skill_04', [112], {
        approach: 2.3,
        range: 4.9,
        strain: 0.28,
        description: 'Sweep up from the ground with a rising hook that bursts outward.',
      }),
      ult: fo('skill_03', [65, 72, 145], {
        description: 'Draw an eclipse above the first two cuts, then dive through the target.',
        duration: 3.28,
        air: fo('combo_attack_air_all', [43, 48, 51, 137], {
          duration: 2.86,
        }),
      }),
    },
  },
  sv = [
    fo('skill_05_sequence', [47, 91], {
      range: 5.7,
      description: 'Spin up a wide whirlwind that sweeps around you.',
    }),
    fo('combo_attack_01_all', [29, 31, 34, 36, 79], {
      approach: 5.5,
      pursue: 4.4,
      range: 4.5,
    }),
    fo('combo_attack_02_all', [36, 41, 45, 81], {
      approach: 4.3,
      pursue: 3.1,
      range: 4.7,
      description: 'Follow three quick cuts with an expanding burst.',
    }),
    fo('combo_attack_03_all', [27, 28, 28, 30, 32, 35, 97], {
      approach: 6.3,
      pursue: 4.1,
      strain: 0.23,
    }),
    fo('combo_attack_04_all', [26, 27, 28, 29, 31, 34, 85], {
      approach: 5.2,
      pursue: 3.5,
      range: 5.1,
      description: 'Advance through seven cuts and finish with a whirlwind.',
    }),
    fo('combo_attack_05_all', [26, 26, 27, 28, 29, 32, 81], {
      approach: 7.2,
      pursue: 4.2,
    }),
    as(fo),
  ]
var Hc = {}
defineGetters(Hc, {
  details: () => n0,
  icons: () => r0,
  skills: () => A5,
  voice: () => I5,
})
function Rc({ lanes: t, x: o, z: s, spacing: e, lift: n, push: r, hang: c, drawIn: a = 0, drop: l = !1 }) {
  let i = t.length - 1
  function d(p, h) {
    let u = t[h],
      f = l && h === i ? 0.041 : 1.18
    return p.set(o + u * e, f, s - Math.abs(u) * 0.32)
  }
  return {
    aim: d,
    spawnTargets(p, h) {
      let u = h.contacts[i],
        f = p.sample(h.hits[i]).root,
        m = [0, -1, 1].map((_, g) => {
          let b = d(f.clone(), t.indexOf(_)),
            w = Math.atan2(f.x - b.x, f.z - b.z),
            y = createActor(114 + g, 'hero', b.x, b.z, w),
            V = h.contacts.filter((S, L) => L !== i && _ === t[L])
          return {
            unit: y,
            lane: _,
            foot: b,
            times: V,
          }
        })
      return (_, g) => {
        let b = _.clock,
          w = g ? 0.28 : 1,
          y = b - u,
          V = k(y, -0.57, -0.084) * k(y, 0.32, 0.021)
        for (let S = 0; S < m.length; S++) {
          let { lane: L, foot: Z, unit: Q, times: j } = m[S],
            P = y - 0.036 * Math.abs(L),
            A = clampRef(P / c),
            F = easeOutCubic(A) * r,
            H = P
          if (P < 0) {
            H = -1
            for (let G of j) b >= G && (H = b - G)
          }
          ;((Q.x = Z.x + w * L * (0.73 * F - a * V)),
            (Q.y = w * (4 * A * (1 - A) * n + V * a * 0.69)),
            (Q.z = Z.z + w * (F + 0.14 * M(H, 0, 0.068, 0.088, 0.24))),
            (Q.opacity = 0.34 * M(b, 0, 0.25, _.clip.seconds - 0.23, _.clip.seconds)),
            (Q.flash = 0.41 * M(H, -0.008, 0.016, 0.043, 0.169)),
            H < 0 ? setClip(Q, 'idle_combat', b, !0) : setClip(Q, 'hit_combat_f', H),
            (_.actors[S + 1] = Q))
        }
      }
    },
  }
}
var le = [0.4, 0.87, 1],
  S3 = [0.97, 0.81, 1],
  Fc = [1, 0.53, 0.12]
function y1(t, o, s, e, n, r, c) {
  if (!c) return
  let a = D(t, s, n)
  t.veil.plane(o, a, t.v().crossVectors(s, a), e, e, r, c, T.seal, 0)
}
function de(t, o, s, e, n, r, c, a) {
  if (a)
    for (let l = 0; l < r; l++) {
      let i = n + (l * TAU) / r,
        d = t.offset(o, D(t, s, i), e),
        p = Math.min(1.58, 4.7 / r)
      ;(t.arc(o, s, e, i - p, p, 0.023, c, a, 21), t.glint(d, e * 0.15, c, a))
    }
}
var ir = 5.14
function so(t, o, s, e, n, r, c = 1) {
  if (!e) return
  let a = t.v().subVectors(o, s).normalize(),
    l = Math.sqrt(c),
    i = o
  for (let d = 1; d <= 17; d++) {
    let p = d / 17,
      h = l * Math.sin(Math.PI * p) * (0.11 + 0.105 * Math.sin(d * 2.45 + r)),
      u = t
        .v()
        .lerpVectors(o, s, p)
        .addScaledVector(D(t, a, r + d * 2.22), h)
    if ((t.line(i, u, 0.016 * c, le, e * 1.65), t.line(i, u, 0.083 * c, n, e * 0.46), d === 5 || d === 10)) {
      let f = t.offset(u, D(t, a, d + r), 0.51 * l).addScaledVector(a, -0.28 * l)
      O(t, u, f, t.v(0, -0.12, 0.09), 0.04 * l, le, e)
    }
    i = u
  }
}
var L3 = Ot(
    [0.18, 0.24, 1],
    le,
    (t) => {
      let { fx: o, point: s, age: e, size: n, tint: r } = t,
        c = o.offset(s, v, 2.72)
      y1(o, c, v, n * 1.2, e * 2, le, M(e, -0.27, -0.09, 0.05, 0.49) * 0.59)
      for (let a = 0; a < 3; a++) {
        let l = o.offset(c, D(o, v, (a * TAU) / 3), n * 0.82)
        so(o, l, s, M(e, -0.041 + a * 0.058, a * 0.058, 0.042 + a * 0.058, 0.26 + a * 0.058), r, a)
      }
      Xt(t, 8, 1.42, 0.17, 0.16, 0, v)
    },
    (t, o, s) => {
      let e = M(t.t, 0.22, 1.23, s.charge, s.hits[0]),
        { tip: n, root: r } = t.current,
        c = t.offset(r, v, 2.65)
      ;(de(t, c, v, 0.34 + 0.48 * o, 3 * t.t, 3, le, e), so(t, c, n, e * 0.58, s.tint, t.t * 6))
    },
  ),
  z3 = Ot(
    [0.42, 0.037, 1],
    [1, 0.34, 0.68],
    (t) => {
      let { fx: o, point: s, age: e, size: n, axis: r, accent: c, tint: a, bloom: l } = t,
        i = M(e, -0.26, -0.085, 0.06, 0.63),
        d = (0.17 + 0.53 * k(e, 0, -0.24) + 1.09 * l) * n
      ;(de(o, s, r, d, -e * 5, 5, c, i),
        de(o, s, v, d * 0.78, e * 7, 3, a, i),
        Xt(t, 6, 1.37, -0.4, 0.4, 3 * e))
    },
    (t, o, s) => {
      let e = M(t.t, 0.13, 1.65, s.charge, s.hits[0]),
        n = D(t, v, 2 * t.t)
      ;(de(t, t.current.tip, n, 0.24 + o * 0.44, t.t * 4, 4, s.accent, e),
        y1(t, t.floor(t.current.root), v, 1.24, t.t, s.tint, e * 0.77))
    },
  ),
  Z3 = Ot([0.055, 0.65, 0.95], [0.92, 1, 0.46], (t) => {
    let { fx: o, point: s, axis: e, age: n, bloom: r, fade: c, accent: a } = t,
      l = D(o, e, -0.55)
    for (let i = -2; i <= 2; i++) {
      let d = o.offset(s, l, i * (0.34 + 0.13 * r)),
        p = D(o, e, -0.55 + i * 0.53 + n * 2)
      ;(St(o, d, p, r * 0.78, 0.074, a, c), o.glint(d, 0.15, a, c))
    }
  }),
  Q3 = Ot([0.035, 0.46, 1], [0.66, 0.99, 1], (t) => {
    if (!t.last) return Xt(t, 4, 0.83, 0, -0.26, 0.78)
    let { fx: o, axis: s, point: e, age: n, fade: r, bloom: c, tint: a, accent: l } = t,
      i = o.offset(e, s, 1.57 * c)
    for (let d = 0; d < 3; d++) {
      let p = o.offset(e, s, (d - 1) * 0.69 * c)
      y1(o, p, s, (0.77 - d * 0.18) * c, (d - 1) * n * 3, a, r * 0.89)
    }
    o.light.line(e, i, 0.055, l, r * 1.3)
  }),
  q3 = Ot([0.84, 0.056, 0.45], [1, 0.62, 0.32], (t) => {
    let { fx: o, point: s, axis: e, age: n, last: r, size: c, bloom: a, tint: l, fade: i } = t
    ;($t(o, s, e, a * c * 0.71, -0.63 * c, r ? 1.7 : -0.88, n * 8, 0.121, l, i),
      r && Xt(t, 3, 1.24, 0.54, 0.12, -n * 4))
  }),
  j3 = Ot([0.38, 0.025, 1], Fc, (t) => {
    let { fx: o, point: s, age: e, index: n, last: r, tint: c, accent: a, fade: l, bloom: i, axis: d } = t
    if (!r) return de(o, s, d, 0.58 * i, -e * 5 + n, n + 2, c, l)
    let p = 0.22 + 1.16 * i
    for (let h = 0; h < 3; h++) {
      let u = o.offset(v, D(o, v, (h * TAU) / 3), 1.28).normalize()
      de(o, s, u, p, e * 4, 3, h ? c : a, l)
    }
    ;(y1(o, o.floor(s), v, p * 1.47, -0.68 * e, a, l * 0.71), Xt(t, 9, 1.67, 0.31, 0.46, 1.34 * e))
  }),
  P3 = Ot([0.155, 0.32, 1], S3, (t) => {
    let { fx: o, point: s, tint: e, frame: n, last: r, index: c, age: a, fade: l, bloom: i } = t,
      d = o.offset(n.root, v, 2.45),
      p = D(o, v, c * 2.09, 0.91)
    if ((so(o, d.add(p), s, M(a, -0.051, 0.012, 0.065, 0.29), e, c), r)) {
      for (let h = 0; h < 5; h++) {
        let u = o.offset(s, D(o, v, (h * TAU) / 5), 1.46 * i)
        so(o, s, u.addScaledVector(v, 0.28 * l), l * 0.71, e, h)
      }
      y1(o, o.floor(s), v, i * 2, a * 0.87, le, l * 0.71)
    }
  }),
  T3 = Ot([0.94, 0.24, 0.049], [1, 0.79, 0.29], (t) => {
    let { fx: o, point: s, age: e, tint: n, accent: r } = t,
      c = M(e, -0.19, 0.053, 0.28, 0.92),
      a = o.current.tip,
      l = M(e, -0.34, -0.08, 0.02, 0.44)
    for (let i = 0; i < 5; i++) {
      let d = D(o, v, (i * TAU) / 5 + e * 3),
        p = o.offset(a, d, 0.42 * l).addScaledVector(v, i % 2 ? 0.16 : 0.49)
      ;(O(o, a, p, d.multiplyScalar(0.23), 0.103, r, l), St(o, p, v, 0.29 * l, 0.067, n, l))
    }
    for (let i = 0; i < 6; i++) {
      let d = (i * TAU) / 6 + e,
        p = D(o, v, d),
        h = easeOutCubic((e + 0.16) / 1.14),
        u = o.offset(s, p, 1.19 * (1 - k(e, 0.32, 0.87)))
      u.y += (i % 2 ? 0.47 : -0.16) + 1.23 * h
      let f = o.floor(u)
      y1(o, u, p, 0.41, -e, i % 2 ? n : r, c)
      let m = o.offset(u, v, 0.45),
        _ = o.v().crossVectors(v, p),
        g = 0.43 * c,
        b = o.offset(s, v, 1.81)
      for (let w of [-1, 1]) {
        let y = o.offset(u, _, w * g)
        ;(o.line(f, y, 0.016, r, c), o.line(y, m, 0.021, n, c))
      }
      ;(O(o, m, b, o.offset(o.v(0, 0.67, 0), _, 0.46), 0.073, r, c),
        gt(o, o.offset(m, v, -0.16), o.offset(m, v, 0.28), 0.092 * c, 4, d * 3, n, r, c),
        o.glint(m, 0.16, r, c))
    }
  }),
  I3 = Ot([0.23, 0.62, 1], S3, (t) => {
    let { fx: o, frame: s, age: e, accent: n, tint: r } = t,
      c = M(e, -0.18, 0.018, 0.22, 0.82),
      a = o.offset(o.current.root, v, 1.39)
    for (let l of [-1, 1]) {
      let i = D(o, s.forward, 0, l),
        d = M(e, -0.33, -0.05, 0.061, 0.52),
        p = o.offset(o.current.root, i, 0.15),
        h = o.offset(a, i, 0.86)
      ;(O(o, p, h, o.offset(o.v(), i, 0.54), 0.14, r, d), so(o, h, o.current.tip, d * 0.39, r, l * e * 7))
      for (let u = 0; u < 6; u++) {
        let f = k(e, -0.19, 0.24),
          m = (u - 2.5) * 0.51,
          _ = o
            .offset(a, i, (0.41 + 1.14 * f) * Math.cos(m))
            .addScaledVector(v, 1.18 * Math.sin(m))
            .addScaledVector(s.forward, -0.38),
          g = o.v().subVectors(_, a).normalize(),
          b = o.offset(_, g, -0.41 * c),
          w = o.offset(_, g, (0.17 + 0.24 * Math.cos(m)) * c)
        gt(o, b, w, 0.157 * c, 4, m + e * l * 3.5, r, n, c)
        let y = M(e - u * 0.032, 0.095, 0.23, 0.28, 0.59),
          V = o.v().lerpVectors(w, o.current.tip, k(e - u * 0.032, 0.07, 0.49))
        ;(O(o, b, V, o.offset(o.v(), v, 0.46 - u * 0.091), 0.103, n, y), o.glint(V, 0.19, r, y))
      }
    }
  }),
  C3 = Ot([0.91, 0.095, 0.35], Fc, (t) => {
    let { fx: o, point: s, age: e, frame: n, index: r, size: c, bloom: a, accent: l, fade: i } = t,
      d = o.floor(s),
      p = o.offset(d, n.forward, c * a),
      h = o.offset(s, v, c * 0.52)
    ;(O(o, d, h, D(o, v, e + r * 1.57, c * 0.44), 0.15, l, i), t.last && o.wave(p, e - 0.08, 1.36, 0.51, l))
  }),
  A3 = Ot([0.76, 0.073, 0.93], [0.52, 0.9, 1], (t) => {
    let { fx: o, point: s, axis: e, index: n, fade: r, bloom: c, age: a, tint: l } = t
    if ((de(o, s, e, 0.81 * c, a * 8, 2 + n, l, r), t.last))
      for (let i = 0; i < 4; i++) {
        let d = o.offset(s, D(o, e, (i * TAU) / 4 + 0.61), c * 0.76)
        o.flash(d, a - 0.13 - i * 0.032, 0.37, le)
      }
  }),
  R3 = Ot([0.075, 0.74, 0.55], [0.64, 0.98, 0.28], (t) => {
    let { fx: o, point: s, axis: e, index: n, fade: r, bloom: c, age: a, tint: l, last: i } = t,
      d = D(o, e, (n * TAU) / 6)
    ;($t(o, s, d, 0.38 * c, 0.84 * c, 1.1, a * 6, 0.076, l, r),
      i && $t(o, s, d, 0.57 * c, -1.2 * c, -1.6, -a * 6, 0.101, t.accent, r))
  }),
  F3 = Ot([1, 0.125, 0.035], Fc, (t) => {
    let { fx: o, point: s, index: e, last: n, size: r, age: c, fade: a, tint: l, accent: i } = t,
      d = o.offset(s, D(o, v, e * 1.7), 1.16 * r * easeOutCubic(c / 0.56))
    ;(O(o, s, d, o.v(0, 0.28, 0), 0.13, l, a),
      n
        ? (Xt(t, 7, 1.58, 0.12, 0.64, 0.51, v), o.mist(s, c * 1.25, 1.43, l, 9))
        : St(o, s, v, r * 0.82, 0.17, i, a))
  }),
  D3 = Ot([0.17, 0.15, 0.95], le, (t) => {
    let { fx: o, point: s, axis: e, origin: n, age: r, last: c, index: a, tint: l } = t,
      i = M(r, -0.033, 0.013, 0.058, 0.31)
    if ((so(o, n, s, i * 0.84, l, a), c)) {
      let d = o.offset(s, e, 1.47)
      for (let p of [-1, 1]) {
        let h = o.offset(d, D(o, e, 0.48), 0.44 * p)
        so(o, s, h, i, l, p)
      }
    }
  }),
  H3 = Ot([0.052, 0.57, 0.81], [1, 0.55, 0.88], (t) => {
    let { fx: o, point: s, frame: e, size: n, last: r, index: c, age: a, bloom: l, fade: i, tint: d } = t,
      p = o.floor(s),
      h = D(o, v, c * 2.4)
    ;(O(o, s, p, h.multiplyScalar(0.42 * n), 0.12, d, i),
      de(o, p, v, n * l, -a * 3, 2 + c, t.accent, i),
      r && Xt(t, 5, 1.18, -0.35, 0.29, 0, e.forward))
  })
var B3 = [0.95, 0.51, 0.083],
  Ts = [0.47, 0.98, 1],
  G3 = [0.29, 0.039, 0.71]
function jo(t, o) {
  return {
    aim: o && ((s, e) => s.fromArray(o[e])),
    projectile(s, e, n, r, c, a, l) {
      let { tint: i, accent: d, hits: p, contacts: h } = l,
        u = h[c] - p[c],
        f = r + u,
        m = c === p.length - 1,
        _ = M(f, -0.39, -0.07, -0.008, 0.091),
        g = f < 0 ? s.current.tip : n.tip,
        b = s.v().subVectors(e, n.tip).normalize(),
        w = M(r, -u, -0.42 * u, 0.052, 0.29),
        y = M(r, 0, 0.057, 0.137, m ? 0.73 : 0.37)
      if ((s.flash(e, r, a * (m ? 1.09 : 0.84), d), s.glint(g, a * 0.29, i, _), s.reduced)) {
        s.light.line(n.tip, e, 0.055 * a, i, w * 0.61)
        return
      }
      ;(s.burst(e, r, i, m ? 42 : 17, 5.83 * a, {
        size: a,
        life: 0.67,
        seed: 35 * c,
      }),
        t({
          fx: s,
          point: e,
          frame: n,
          age: r,
          index: c,
          size: a,
          skill: l,
          wind: _,
          axis: b,
          hand: g,
          time: f,
          flight: u,
          power: w,
          after: y,
          last: m,
          tint: i,
          accent: d,
        }))
    },
  }
}
function hs(t, o, s, e, n, r, c = 0, a = 0, l = 0) {
  let { fx: i, age: d, flight: p, size: h } = t,
    u = d - l,
    f = M(u, -p, -0.66 * p, 0.032, 0.25),
    m = clampRef(1 + u / p),
    _ = clampRef(1 + (u - 0.19) / p),
    g = i.v().subVectors(s, o).normalize().cross(e),
    b = (y, V) => {
      let S = Math.sin(Math.PI * V),
        L = c + a * TAU * V
      return y
        .lerpVectors(o, s, V)
        .addScaledVector(e, S * Math.cos(L))
        .addScaledVector(g, S * Math.sin(L))
    },
    w = b(i.v(), m)
  return (
    f &&
      (_ < m && ct(i, r, f, n * h, (y, V) => b(y, _ + V * (m - _)), a ? 54 : 26),
      i.glint(w, n * h * 1.84, r, f)),
    w
  )
}
var U3 = jo((t) => {
    let { fx: o, point: s, hand: e, age: n, wind: r, tint: c, accent: a, time: l } = t,
      i = o.offset(s, v, 2.92),
      d = M(l, -0.48, -0.04, 0.11, 0.38)
    so(o, e, i, 0.49 * d, c, l * 6)
    for (let p of [-1, 1]) {
      let h = o.offset(i, o.v(p, 0.17, -0.12), 0.84)
      O(o, e, h, o.v(p * 0.46, 0.22, -0.11), 0.084, a, r * 0.53)
      let u = o.offset(s, o.v(p, 0, -0.26), 0.89),
        f = n - (p === 1 ? 0.059 : 0.109)
      ;(so(o, h, u, M(f, -0.023, 0.017, 0.051, 0.19), c, p),
        o.wave(u, f, 0.97, 0.31, a, 0.84),
        o.burst(u, f, a, 27, 4.3, {
          axis: v,
          spread: 0.81,
          life: 0.4,
        }))
    }
  }),
  O3 = jo(
    (t) => {
      let {
          fx: o,
          hand: s,
          point: e,
          axis: n,
          wind: r,
          power: c,
          time: a,
          size: l,
          after: i,
          tint: d,
          accent: p,
        } = t,
        h = hs(t, s, e, o.v(0, 0.47, 0), 0.33, d),
        u = (0.17 + 0.25 * r + 0.19 * c) * l,
        f = Math.max(r, c)
      o.light.flare(h, u, u, d, f * 0.81)
      for (let m = 0; m < 8; m++) {
        let _ = (m * TAU) / 8 + 4 * a,
          g = D(o, n, _),
          b = o.offset(h, g, u * (1.1 + 0.43 * i)),
          w = o.v().crossVectors(g, n),
          y = o.offset(b, w, u * 0.53),
          V = o.offset(b, w, -u * 0.39)
        gt(o, V, y, u * 0.2, 4, _, d, p, f)
        let S = o.offset(e, g, i * l)
        St(o, S, w, 0.29, 0.047, p, i)
      }
    },
    [[-0.75, 1.15, 2.55]],
  ),
  W3 = jo(
    (t) => {
      let { fx: o, hand: s, wind: e, point: n, frame: r, axis: c, tint: a, accent: l, age: i } = t
      for (let d = -2; d <= 2; d++) {
        let p = Math.abs(d),
          h = o.offset(s, o.v(0.185, 0, 0), d * e).addScaledVector(v, e * (0.41 - p * 0.123)),
          u = o.offset(n, o.v(0.61, -0.19 * Math.sign(d), -0.087 * Math.sign(d)), d),
          f = hs(t, h, u, o.v(0.12 * d, 0.69 - p * 0.1, -0.21), 0.086, a, 0, 0, p * 0.032),
          m = i - p * 0.032,
          _ = o.v().subVectors(u, r.tip).normalize(),
          g = o.offset(f, _, -0.42)
        gt(o, g, f, 0.089, 5, m * 7, a, l, M(m, -0.37, -0.114, 0.012, 0.133))
        let b = M(m, 0, 0.04, 0.11, 0.46),
          w = o.floor(u)
        ;(O(o, u, w, o.offset(o.v(), c, 0.21), 0.097, Ts, b),
          o.burst(u, m, Ts, 16, 5, {
            axis: _,
            gravity: 3.3,
            life: 0.46,
            seed: d * 17,
          }))
      }
    },
    [[0.03, 1.35, 2.61]],
  ),
  E3 = jo(
    (t) => {
      let {
          fx: o,
          point: s,
          hand: e,
          age: n,
          time: r,
          axis: c,
          last: a,
          power: l,
          wind: i,
          tint: d,
          accent: p,
        } = t,
        h = hs(t, e, s, o.v(0, a ? 0 : 0.46, 0), 0.127, d)
      for (let f of [-1, 1]) {
        let m = o.offset(e, v, f * 0.15),
          _ = o.offset(e, c, 0.79),
          g = o.offset(_, v, f * 0.43 * (1 - i))
        o.light.line(m, g, 0.057, p, i)
      }
      if (!a) {
        gt(o, o.offset(h, v, -0.44), o.offset(h, v, 0.44), 0.28, 6, r * 4, d, Ts, M(r, -0.32, 0, 0.32, 0.91))
        return
      }
      let u = o.offset(h, c, 1.73 * easeOutCubic(n / 0.26))
      for (let f = -1; f <= 1; f++) {
        let m = o.offset(u, o.v(0.24, 0.12, 0), f * easeOutCubic(n / 0.2))
        o.light.line(e, m, f ? 0.036 : 0.132, f ? p : d, l * 1.16)
      }
    },
    [
      [0.17, 1.33, 2.21],
      [0.17, 1.29, 2.58],
    ],
  ),
  Y3 = jo(
    (t) => {
      let { fx: o, point: s, hand: e, time: n, wind: r, axis: c, last: a, size: l, tint: i, accent: d } = t
      for (let p = 0; p < (a ? 4 : 2); p++) {
        let h = D(o, c, (p * TAU) / (a ? 4 : 2) + n * 3),
          u = o.offset(e, h, 0.59 * r),
          f = p % 2 ? i : d
        ;(O(o, u, e, o.v().crossVectors(c, h).multiplyScalar(0.34), 0.098, f, r),
          hs(t, e, s, h.multiplyScalar(0.47 * l), 0.123, f, 0, a ? 1.08 : -0.35))
      }
    },
    [
      [-0.38, 1.16, 2.52],
      [0.24, 1.33, 2.56],
    ],
  ),
  K3 = {
    ...jo((t) => {
      let { hand: o, point: s, axis: e, last: n, time: r, wind: c, fx: a, index: l, tint: i, accent: d } = t
      for (let p = 0; p < (n ? 5 : 2); p++) {
        let h = (p * TAU) / (n ? 5 : 2) + l,
          u = D(a, e, h, n ? 0.57 : 0.32),
          f = a.offset(o, u, c),
          m = hs(t, f, s, u, 0.121, p ? i : d, 0, 0.39),
          _ = a.offset(m, e, -0.42)
        gt(a, _, m, 0.094, 4, h, G3, d, M(r, -0.29, -0.048, 0.09, 0.27))
      }
    }),
    ...Rc({
      x: 0.21,
      z: 2.47,
      lanes: [0, -1, 1, 0],
      spacing: 1.24,
      lift: 0.41,
      push: 0.61,
      hang: 0.43,
      drawIn: 0.49,
    }),
  },
  J3 = {
    ...jo((t) => {
      let { fx: o, hand: s, point: e, time: n, age: r, wind: c, index: a, last: l, tint: i, accent: d } = t,
        p = o.offset(e, v, l ? ir : 1.15)
      ;(so(o, s, p, M(n, -0.052, 0.041, 0.118, 0.24), i, n * 2.8),
        l || so(o, p, e, M(r, -0.046, 0.016, 0.058, 0.23), i, a))
      let h = o.offset(s, D(o, v, a), c * 0.81)
      O(o, h, s, o.v(0, 0.36, 0), 0.088, d, c)
    }),
    ...Rc({
      x: 0.24,
      z: 2.1,
      lanes: [1, 0, -1, 0],
      spacing: 1.12,
      lift: 0.21,
      push: 0.25,
      hang: 0.213,
      drop: !0,
    }),
  },
  X3 = jo(
    (t) => {
      let {
          fx: o,
          hand: s,
          point: e,
          wind: n,
          frame: r,
          index: c,
          tint: a,
          accent: l,
          age: i,
          after: d,
          last: p,
        } = t,
        h = c % 2 ? -1 : 1
      for (let u = 0; u < 3; u++) {
        let f = o.offset(s, v, (u - 1) * 0.22 * n),
          m = o.offset(f, r.forward, -0.64 * n)
        O(o, m, f, o.v(0.29 * h, 0.04, 0), 0.111, a, n)
        let _ = o.offset(e, v, (u - 1) * 0.17)
        hs(t, f, _, o.v(h * (0.43 - u * 0.09), u * 0.21, 0), 0.1, u ? a : l)
        let g = o.floor(_, 0.051).addScaledVector(r.forward, u * 0.41 * easeOutCubic(i / 0.49)),
          b = o.offset(g, v, (0.48 + u * 0.33) * d)
        O(o, g, b, o.v(0.23 * h, 0.05, 0), p ? 0.193 : 0.104, a, d)
      }
    },
    [
      [-0.55, 0.91, 0.21],
      [0.29, 1.36, 0.51],
      [0.18, 0.98, 1.42],
      [0.43, 1.16, 2.31],
    ],
  ),
  $3 = jo(
    (t) => {
      let { fx: o, hand: s, point: e, wind: n, time: r, index: c, tint: a, accent: l, last: i, age: d } = t,
        p = (c * TAU) / 3,
        h = D(o, v, p, 0.74),
        u = o.offset(s, h, n).addScaledVector(v, 0.29 * n),
        f = hs(t, u, e, h, 0.22, a),
        m = M(r, -0.36, -0.04, 0.089, 0.346),
        _ = i ? 0.41 : 0.21
      o.light.flare(f, _, _, l, m)
      for (let g = 0; g < c + 2; g++) {
        let b = o.offset(f, D(o, v, p + (g * TAU) / (c + 2) + r * 7), _)
        gt(o, o.offset(b, v, -0.15), o.offset(b, v, 0.15), 0.068, 4, p, G3, Ts, m)
      }
      if (i)
        for (let g = 0; g < 2; g++) {
          let b = Ro(o, t.skill, 'staff', g),
            w = o.v(g ? 0.51 : -0.51, 0.74, 0)
          O(o, b, e, w, 0.174, a, M(d, -0.21, 0, 0.12, 0.48))
        }
    },
    [
      [-0.73, 1.46, 1.99],
      [0.87, 0.83, 2.27],
      [0.08, 1.24, 3.08],
    ],
  ),
  N3 = jo(
    (t) => {
      let { fx: o, time: s, index: e, point: n, hand: r, tint: c, accent: a, last: l, axis: i, wind: d } = t,
        p = (e * TAU) / 6
      for (let h = 0; h <= (l ? 5 : 1); h++) {
        let u = D(o, i, p + (h * TAU) / (l ? 6 : 2)),
          f = o.offset(r, u, d * 0.62),
          m = hs(t, f, n, u, 0.091, h % 2 ? a : c, 0, 0.68),
          _ = o.v().crossVectors(i, u)
        St(o, f, _, 0.34, 0.071, a, d)
        let g = M(s, -0.071, 0.024, 0.106, 0.219)
        O(o, f, m, _.multiplyScalar(0.58), 0.086, c, g * 0.78)
      }
    },
    [
      [0, 1.15, 0.12],
      [0.03, 1.22, 1.43],
      [-0.24, 1.43, 4.12],
      [0.26, 1.21, 2.41],
      [-0.27, 0.99, 0.66],
      [0.14, 1.22, 0.62],
    ],
  ),
  x3 = jo(
    (t) => {
      let { fx: o, point: s, index: e, last: n, wind: r, hand: c, tint: a, age: l, flight: i, time: d } = t
      for (let p = 0; p < (n ? 3 : 1); p++) {
        let h = [0, 1, -1][p],
          u = o.offset(s, o.v(1, 0, 0), h * 0.94),
          f = o.offset(u, v, 3.25).addScaledVector(D(o, v, e * 1.64 + p), 1.06),
          m = l - p * 0.064,
          _ = k(m, -i, 0),
          g = o.v().lerpVectors(f, u, _),
          b = M(m, -0.31, -0.126, 0.053, 0.261),
          w = 0.18 * (n && !p ? 1.57 : 1)
        ;(O(o, c, f, o.v(h * 0.36, 0.44, 0), 0.075, B3, r * 0.71),
          o.light.line(f, g, w, a, b * 0.88),
          gt(o, o.offset(g, v, -w), o.offset(g, v, w), w, 6, d * 4, a, B3, b),
          p && o.wave(u, m, 1.08, 0.52, a),
          o.mist(u, m * 2.1, 0.84, a, 5))
      }
    },
    [
      [-0.47, 0.08, 0.81],
      [0.63, 0.08, 1.34],
      [-0.25, 0.08, 2.51],
      [0.58, 0.039, 3.71],
    ],
  ),
  t0 = jo(
    (t) => {
      let { fx: o, index: s, point: e, axis: n, hand: r, tint: c, wind: a, last: l, age: i, power: d } = t,
        p = o.v().lerpVectors(r, e, 0.58),
        h = D(o, n, (s * TAU) / 5 + a, 0.64),
        u = o.offset(p, h, 1 - k(i, -0.09, 0.06))
      if (
        (so(o, r, u, a * 0.59, c, s),
        so(o, u, e, d * 0.78, c, s + 4),
        s === 3 && hs(t, r, e, h, 0.097, Ts, 0, 1.26),
        l)
      ) {
        let f = o.offset(e, n, 1.84 * easeOutCubic(i / 0.32))
        ;(o.light.line(r, f, 0.093, Ts, d),
          o.burst(f, i, Ts, 32, 5, {
            axis: n,
            spread: 0.62,
            life: 0.51,
          }))
      }
    },
    [
      [0.28, 1.04, 1.04],
      [0.52, 1.37, 1.32],
      [-0.61, 1.37, 1.74],
      [0.74, 1.21, 2.58],
      [0.31, 1.09, 3.42],
    ],
  ),
  o0 = jo(
    (t) => {
      let { fx: o, frame: s, point: e, hand: n, last: r, tint: c, wind: a, age: l, index: i } = t
      for (let d = -2; d <= 2; d++) {
        let p = D(o, s.forward, d * 0.31 + i * 0.74),
          h = o.offset(n, p, a * 0.51)
        if ((gt(o, n, h, 0.083, 4, l, c, Ts, a), !r && d)) continue
        let u = o.offset(e, o.v(0.54, -0.13 * Math.sign(d), 0), d)
        hs(t, h, u, o.v(d * 0.17, 0.61, 0.31), 0.135, c)
        let f = o.floor(u),
          m = M(l, 0, 0.083, 0.14, 0.44),
          _ = o.v().lerpVectors(u, f, k(l, 0, 0.13))
        gt(o, u, _, 0.11, 5, d, c, Ts, m)
      }
    },
    [
      [0.42, 1.02, 1.12],
      [-0.41, 1.18, 1.82],
      [0.26, 1.01, 2.95],
      [0.28, 0.81, 3.42],
      [-0.14, 1.07, 3.93],
    ],
  )
var He = [0.25, 0.043, 0.88],
  M1 = [0.97, 0.053, 0.55],
  us = [1, 0.66, 0.18],
  fs = [0.51, 0.92, 1],
  Be = [0.085, 0.29, 1]
function q5(t, o, s) {
  for (let e = 0; e < o.contacts.length - 1; e++) {
    let n = t.t - o.contacts[e],
      r = M(n, 0, 0.068, 0.27, 0.49)
    if (!r) continue
    let c = Ro(t, o, 'staff', e),
      a = D(t, v, (e * TAU) / 3, 1.14).addScaledVector(v, 0.91),
      l = (p, h) => p.lerpVectors(c, s, h).addScaledVector(a, 4 * h * (1 - h)),
      i = k(n, 0, 0.37),
      d = k(n, 0.21, 0.49)
    ;(ct(t, e % 2 ? M1 : us, r, 0.095, (p, h) => l(p, d + h * (i - d)), 34),
      t.glint(l(t.v(), i), 0.27, us, r))
  }
}
function j5(t, o, s, e) {
  let n = k(s, -1.42, -0.29),
    r = k(s, -0.25, -0.008),
    c = (0.47 + 0.61 * n) * (1 - 0.89 * r),
    a = t.t * 1.93 + 1.51 * n + 0.69 * r
  for (let l = 0; l < 3; l++) {
    let i = t.offset(v, D(t, v, (l * TAU) / 3 + 0.24 * t.t), 1.34).normalize(),
      d = c * (0.84 + 0.21 * l),
      p = D(t, i, a),
      h = t.v().crossVectors(i, p)
    t.veil.plane(o, p, h, d, d, l ? He : us, e * 0.46, T.seal, l * t.t)
    for (let u = 0; u < 4; u++) {
      let f = a + (u * TAU) / 4,
        m = D(t, i, f),
        _ = t.offset(o, m, d * 0.8),
        g = t.offset(o, m, d * 1.25)
      ;(gt(t, _, g, d * 0.089, 4, f, l === 1 ? M1 : He, us, e),
        t.arc(o, i, d, f, 1.41, 0.015, l ? M1 : us, e, 21),
        t.glint(g, 0.131, us, e))
    }
  }
  ;(t.light.flare(o, c * 0.77, c * 0.77, He, 0.84 * e),
    t.glint(o, 0.33 + 0.23 * r, us, e),
    t.illuminate(o, He, e * 1.51))
}
function P5(t, o, s) {
  let e = M(s, 0, 0.034, 0.21, 0.69)
  if (!e) return
  let n = easeOutCubic(s / 0.62)
  for (let c = 0; c < 24; c++) {
    let a = (c + 0.5) / 12 - 1,
      l = D(t, v, c * 2.4, Math.sqrt(1 - a * a)).addScaledVector(v, a),
      i = n * (1.88 + 0.53 * Math.sin(c * 3.14 + 0.48)),
      d = t.offset(o, l, i * (0.58 + 0.28 * n)),
      p = t.offset(o, l, i * 1.12)
    ;(gt(t, d, p, 0.067, 4, s * 5 + c, c % 3 ? He : M1, us, e),
      t.light.line(o, d, 0.041, M1, e * 0.64),
      c % 4 === 0 && t.glint(p, 0.18, us, e))
  }
  let r = t.floor(o)
  ;(t.burst(o, s, us, 102, 8.53, {
    gravity: 3.3,
    life: 0.72,
  }),
    t.wave(r, s, 3.14, 0.65, M1),
    t.mist(r, s * 1.62, 1.97, He, 14))
}
var s0 = {
  cast(t, o, s) {
    if (t.reduced) return
    let e = s.contacts.at(-1),
      n = t.t - e,
      r = Ro(t, s, 'staff')
    r.y += 0.76 * k(n, 0, -0.54)
    let c = M(n, -1.81, -1.34, -0.071, 0.083)
    ;(c && (q5(t, s, r), j5(t, r, n, c)), P5(t, r, n))
  },
}
function Dc(t, o, s, e, n, r) {
  if (e <= 0 || e >= 1) return
  let c = n * Math.sin(Math.PI * e)
  t.glint(t.v().lerpVectors(o, s, e), r, fs, c)
}
function T5(t, o, s) {
  let e = t.t - s,
    n = M(e, -1.47, -1.21, -0.05, 0.26)
  if (!n) return
  let r = t.current,
    c = t.offset(r.chest, v, 0.115).addScaledVector(r.forward, -0.125),
    a = t.offset(r.root, v, 1.45).addScaledVector(r.forward, -0.26)
  a.lerp(c, 1 - k(t.t, 0.25, 0.81))
  let l = k(e, -1.41, -0.18),
    i = k(e, -0.09, 0.24)
  for (let d of [-1, 1]) {
    let p = t.t - (d > 0 ? 0.027 : 0),
      h = k(p, 0.096, 0.429),
      u = k(p, 0.216, 0.638),
      f = 4 * u * (1 - u),
      m = D(t, r.forward, 0, d),
      _ = t.offset(a, m, 0.57 * h).addScaledVector(v, (0.21 + 0.63 * l) * h + 0.16 * f),
      g = t
        .offset(_, m, (0.51 + 0.49 * l) * u)
        .addScaledVector(v, (0.64 - i) * u - 0.18 * f)
        .addScaledVector(r.forward, -0.28 * f)
    ;(gt(t, c, _, 0.083 * h, 5, e, Be, fs, n * h),
      gt(t, _, g, 0.116 * u, 5, -e, Be, fs, n * u),
      Dc(t, c, _, k(p, 0.13, 0.381), n, 0.144),
      Dc(t, _, g, k(p, 0.321, 0.651), n, 0.167))
    for (let b = 0; b < 8; b++) {
      let w = b / 7,
        y = k(p + 0.235 * w, 0.509, 0.821)
      if (!y) continue
      let V = 4 * y * (1 - y),
        S = t.v().lerpVectors(g, _, w),
        L = t.offset(S, m, (0.91 - 0.41 * w) * (1 - i) * y)
      L.addScaledVector(v, (0.71 - 1.89 * w - i * 0.86) * y - 0.25 * V).addScaledVector(
        r.forward,
        (-0.47 + 0.61 * w) * y - 0.22 * V,
      )
      let Z = n * y
      if ((gt(t, S, L, (0.119 - 0.041 * w) * y, 4, w + e, b % 2 ? He : Be, fs, Z), b % 2 === 0)) {
        let Q = k(y, 0.36, 1)
        ;(O(t, c, L, t.v(0, 0.44 * y, 0.12 * y), 0.082, fs, Z * 0.54 * Q), Dc(t, S, L, Q, Z * 0.83, 0.114))
      }
    }
    so(t, g, r.tip, 0.57 * n * k(p, 0.42, 0.692), o.tint, d * t.t * 5)
  }
}
var e0 = {
  overhead: !0,
  cast(t, o, s) {
    if (t.reduced) return
    let e = s.contacts.at(-1),
      n = t.t - e
    T5(t, s, s.hits.at(-1))
    let r = M(n, -0.76, -0.4, 0.076, 0.31)
    if (!r) return
    let c = Ro(t, s, 'staff'),
      a = t.offset(c, v, ir),
      l = 1.53 * (1 - 0.44 * k(n, -0.22, 0.051))
    t.veil.disc(a, l, Be, r, T.seal, n * 1.81)
    let i = M(n, -0.055, 0, 0.055, 0.24)
    if (i) {
      let d = t.v().subVectors(t.current.root, c).setY(0).normalize(),
        p = t.offset(c, v, 1.84).addScaledVector(d, 0.69)
      ;(so(t, a, p, i * 1.91, Be, 0.37 + n * 4.6, 3.65),
        t.glint(a, 0.53, fs, i),
        t.glint(p, 1.16, fs, i * 1.27),
        t.light.flare(p, 1.46, 1.46, Be, i * 0.86),
        t.illuminate(p, fs, i * 5.3))
    }
    for (let d = 0; d < 4; d++) {
      let p = (d * TAU) / 4 + 0.36,
        h = t.offset(a, D(t, v, p + 0.31), l * 0.88),
        u = t.offset(c, D(t, v, p), 1.89 * easeOutCubic((n + 0.028) / 0.24)),
        f = M(n - 0.025 * (d % 2), -0.101, -0.012, 0.078, 0.27)
      ;(so(t, h, u, f * 1.03, Be, d + 0.17, 1.53), t.glint(u, 0.35, fs, f))
    }
    t.burst(c, n, fs, 130, 9.32, {
      axis: v,
      spread: 1.3,
      life: 0.46,
    })
  },
}
var n0 = {
  staff_skill_01_01_sequence: {
    role: 'Charged area attack',
    cooldown: 6.2,
    range: 12,
    description: 'Hold to gather lightning. Release over a crowded path to strike three nearby spots.',
  },
  staff_skill_02_01_sequence: {
    role: '蓄力爆发',
    cooldown: 6.8,
    range: 11,
    description: 'Build a large orb and release it toward a slow target. It explodes on impact.',
  },
  staff_skill_03: {
    role: 'Spread cast',
    cooldown: 2.8,
    range: 8,
    description: 'Send five bolts in a fan to catch a group before it reaches you.',
  },
  staff_skill_04: {
    role: 'Piercing cast',
    cooldown: 4.2,
    range: 14,
    description: 'Follow an opening burst with a beam that cuts through enemies lined up behind the target.',
  },
  staff_skill_05: {
    role: 'Quick combo',
    cooldown: 3.4,
    range: 10,
    description: 'Open with a burst of magic and follow with a spiral when the target stops dodging.',
  },
  staff_ultimate_attack_all: {
    role: '终结技',
    cooldown: 0,
    range: 13,
    description:
      'Interrupt a cast with three spells. Each feeds a rotating sphere that shatters around the group on the fourth cast.',
  },
  staff_ultimate_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 13,
    description:
      'Unfold wings through three casts. The fourth brings lightning down in a wide circle to cover your landing.',
  },
  staff_buff: {
    role: 'Spell boost',
    cooldown: 12,
    range: 0,
    description: 'Gather power for your next spells before committing to a long cast.',
  },
  staff_buff_air: {
    role: 'Aerial boost',
    cooldown: 12,
    range: 0,
    description: 'Strengthen your spells while airborne so you can start casting as soon as you land.',
  },
  staff_combo_attack_01_all: {
    role: 'Advancing burst',
    cooldown: 4.1,
    range: 10,
    description: 'Step forward through four bursts to keep a retreating enemy within reach.',
  },
  staff_combo_attack_02_all: {
    role: 'Orb combo',
    cooldown: 4.8,
    range: 10,
    description: 'Launch a tight series of orbs. Let the last one burst as enemies converge on your target.',
  },
  staff_combo_attack_03_all: {
    role: 'Sustained casting',
    cooldown: 6,
    range: 12,
    description: 'Send six waves of magic from shifting angles to pressure one enemy through a long opening.',
  },
  staff_combo_attack_04_all: {
    role: 'Bombardment',
    cooldown: 7.2,
    range: 14,
    description: 'Space out four casts and finish with falling strikes to cover the ground ahead.',
  },
  staff_combo_attack_05_all: {
    role: 'Piercing combo',
    cooldown: 5.8,
    range: 13,
    description: 'Advance behind three bursts, then follow with a spiral and a beam through the back row.',
  },
  staff_combo_attack_air_all: {
    role: 'Aerial volley',
    cooldown: 5.2,
    range: 11,
    description: 'Close from above with five casts and spread the last bolts over a group.',
  },
}
var r0 = {
  staff_skill_01_01_sequence: [
    'frost',
    ['cloud', 137, 73, 0.94],
    yt(
      'light',
      'M62 64 4 175 39 164 6 238 72 136 44 143ZM184 54 233 141 219 141 246 217 183 122 199 125Z',
      'M55 92 20 163 34 157ZM195 79 209 131 222 134Z',
    ),
    ['bolt', 177, 152, 0.53, 12],
    ['staff', 89, 169, 0.82, -16],
    ['bolt', 121, 141, 0.77, 6],
    ['star', 75, 120, 0.44],
  ],
  staff_skill_02_01_sequence: [
    'plum',
    ['halo', 139, 103, 0.76, 35],
    ['palm', 96, 188, 0.77, 60],
    yt(
      'gold',
      'M21 142Q0 58 112 8L62 43 86 55Q48 62 21 142ZM149 232Q220 205 232 103L249 130 237 192 221 182Z',
      'M24 113Q26 67 70 40L42 73ZM189 209 222 156 218 175Z',
    ),
    ['planet', 141, 93, 0.71],
    ['star', 108, 65, 0.56],
  ],
  staff_skill_03: [
    'tide',
    ['rush', 105, 120, 1, -69],
    yt(
      'silver',
      'M112 200 59 59 110 107ZM164 188 160 85 228 33Z',
      'M68 73 96 107 109 173ZM173 85 219 46 172 123Z',
    ),
    ['comet', 57, 110, 0.58, 112],
    ['comet', 190, 132, 0.61, 183],
    ['comet', 136, 108, 0.86, 150],
  ],
  staff_skill_04: [
    'sky',
    ['rush', 120, 151, 1.24, -23],
    ['bolt', 164, 116, 0.77, 41],
    yt(
      'gold',
      'M98 161 254 18 143 149 231 97 183 151 245 144 114 187Z',
      'M115 155 223 55 145 146ZM141 165 205 122 163 159Z',
    ),
    ['staff', 89, 159, 0.76, 52],
    ['star', 133, 129, 0.59],
  ],
  staff_skill_05: [
    'rose',
    ['swirl', 124, 131, 1.08, 26],
    ['staff', 117, 131, 0.85, 32],
    yt(
      'gold',
      'M13 163C65 284 235 231 220 84 289 178 148 280 124 241L119 255Q28 245 13 163Z',
      'M31 203Q107 271 194 204 115 289 31 203Z',
    ),
    ['ring', 124, 156, 0.77, -19],
    ['star', 145, 75, 0.41],
  ],
  staff_ultimate_attack_all: [
    'dusk',
    ['eclipse', 128, 128, 1.08],
    ['halo', 128, 128, 0.95, 31],
    ['planet', 128, 128, 0.84],
    ['ring', 126, 128, 0.87, 61],
    yt(
      'gold',
      'M101 57 128 9 154 57 128 91ZM26 138 60 162 47 209 6 178ZM190 154 231 134 251 177 210 210Z',
      'M128 19V73L110 52ZM29 146 40 192 15 177ZM230 145 211 193 198 157Z',
    ),
    ['star', 93, 82, 0.42],
  ],
  staff_ultimate_attack_air_all: [
    'frost',
    ['wing', 128, 137, 0.99],
    yt(
      'silver',
      'M4 35Q82 79 98 123L69 111 80 157 27 116 64 125ZM252 35Q178 70 161 124L195 112 177 157 233 116 192 125Z',
      'M20 53 73 107 51 98ZM234 54 208 97 186 104Z',
    ),
    ['bolt', 71, 149, 0.49, 37],
    ['bolt', 182, 149, 0.49, -37, -1],
    ['bolt', 130, 125, 0.86, -21],
    ['ground', 127, 224, 0.71],
  ],
  staff_buff: [
    'sun',
    ['halo', 128, 116, 0.89, 12],
    ['flame', 129, 129, 1.02],
    ['staff', 128, 133, 0.84],
    yt(
      'gold',
      'M34 142 90 177 112 142 132 182 170 150 178 185 223 127 195 215Q126 241 56 210Z',
      'M46 158 85 180 104 204 62 194ZM154 213 205 164 186 201Z',
    ),
    ['star', 128, 85, 0.44],
  ],
  staff_buff_air: [
    'tide',
    ['wing', 127, 144, 1.01, 4],
    ['plume', 124, 137, 0.88, 8],
    yt(
      'silver',
      'M13 156 76 181 106 233 31 197 56 197ZM242 156 179 181 149 233 224 197 199 197Z',
      'M24 164 73 188 83 202ZM230 164 183 188 172 202Z',
    ),
    ['crystal', 124, 103, 0.61, -8],
    ['star', 113, 56, 0.47],
  ],
  staff_combo_attack_01_all: [
    'blood',
    ['rush', 114, 132, 1.11, -16],
    ['impact', 196, 74, 0.52],
    yt(
      'gold',
      'M6 247Q146 203 237 71L174 188 147 188 105 232 108 214ZM36 110Q91 47 155 44L119 63Z',
      'M81 221 184 155 152 184Z',
    ),
    ['staff', 77, 141, 0.92, 23],
    ['comet', 151, 95, 0.7, -149],
  ],
  staff_combo_attack_02_all: [
    'plum',
    ['eclipse', 131, 129, 0.93],
    yt(
      'light',
      'M42 114Q50 189 122 216L49 190 49 172 23 164ZM131 46 76 72 157 62 126 86ZM207 67Q237 156 149 206L225 169 213 149 246 122Z',
      'M48 157 85 198 55 181ZM219 112 199 163 220 142Z',
    ),
    ['planet', 68, 87, 0.43, 13],
    ['planet', 187, 72, 0.46, 61],
    ['planet', 128, 160, 0.76],
    ['star', 108, 137, 0.41],
  ],
  staff_combo_attack_03_all: [
    'jade',
    ['swirl', 128, 128, 1.04, 52],
    ['crystal', 110, 125, 0.85, 21],
    ['ring', 127, 129, 0.89, 42],
    yt(
      'gold',
      'M11 45C42 197 253 231 239 122L251 158Q255 227 91 206L58 170 59 194Z',
      'M44 129 78 165 98 191ZM130 204 213 198 182 208Z',
    ),
    ['ring', 104, 151, 0.72, -28],
    ['star', 141, 53, 0.42],
  ],
  staff_combo_attack_04_all: [
    'ember',
    ['flame', 129, 91, 1.02, 41],
    yt(
      'light',
      'M3 79 76 99 99 166 32 162 38 135ZM164 39 226 66 189 104 235 129 167 119 188 78Z',
      'M12 98 53 120 83 145ZM185 57 215 68 198 76Z',
    ),
    ['comet', 55, 60, 0.46, 12],
    ['comet', 116, 121, 0.97, 8],
    ['comet', 213, 155, 0.49, 7],
    ['ground', 92, 222, 0.81],
  ],
  staff_combo_attack_05_all: [
    'dusk',
    ['palm', 68, 172, 0.71, 40],
    ['bolt', 148, 105, 0.87, 24],
    ['bolt', 173, 132, 0.69, 37],
    yt(
      'gold',
      'M49 193 108 206 57 218 76 239 9 197ZM246 132 220 210 171 218 138 248 156 194Z',
      'M36 197 80 208 58 213ZM227 163 211 201 165 204Z',
    ),
    ['star', 100, 145, 0.53],
  ],
  staff_combo_attack_air_all: [
    'sky',
    ['plume', 102, 98, 0.83, -51],
    ['hero', 110, 102, 0.68, 32],
    ['staff', 167, 130, 0.77, 157],
    yt(
      'light',
      'M31 115 87 152 57 156 132 220 40 181ZM187 18 161 116 178 85 191 117 235 32Z',
      'M44 145 77 179 54 171ZM194 33 182 69 190 88Z',
    ),
    ['ring', 128, 177, 0.84, 16],
    ['star', 181, 175, 0.49],
  ],
}
var I5 = {
    pitch: 0.84,
    edge: 'surge',
    hit: 'sk_trinity_split',
    swing: 'sk_trinity_charge',
    shot: 'spark',
  },
  C5 = {
    tint: [0.48, 0.067, 1],
    accent: [0.98, 0.39, 0.99],
    source: 'staff',
    turn: -1.71,
    pitch: 0.15,
    distance: 1.34,
    lead: 0.52,
  },
  A5 = Ut(C5, [
    {
      ...L3,
      ...U3,
      clip: 'staff_skill_01_01_sequence',
      label: 'Gathering storm',
      style: 'storm',
      hits: [1.965],
      charge: 1.656,
    },
    {
      ...z3,
      ...O3,
      clip: 'staff_skill_02_01_sequence',
      label: 'Charged orb',
      reaction: {
        lift: 0.33,
        push: 0.72,
      },
      style: 'nova',
      hits: [2.266],
      charge: 2.075,
    },
    {
      ...Z3,
      ...W3,
      clip: 'staff_skill_03',
      label: 'Magic bolts',
      style: 'volley',
      hits: [0.453],
    },
    {
      ...Q3,
      ...E3,
      clip: 'staff_skill_04',
      label: 'Piercing beam',
      style: 'lance',
      hits: [0.55, 1.49],
    },
    {
      ...q3,
      ...Y3,
      clip: 'staff_skill_05',
      label: 'Spiral cast',
      style: 'flare',
      hits: [0.389, 1.36],
    },
    {
      ...j3,
      ...K3,
      ...s0,
      view: {
        turn: -1.8,
        pitch: 0.23,
        distance: 1.67,
        lead: 1.59,
        center: {
          x: 0.35,
          y: 1.37,
          z: 1.59,
        },
      },
      clip: 'staff_ultimate_attack_all',
      label: 'Orb collapse',
      style: 'nova',
      hits: [0.42, 0.769, 1.136, 1.57],
    },
    {
      ...P3,
      ...J3,
      ...e0,
      view: {
        turn: -1.86,
        pitch: 0.19,
        distance: 1.72,
        lead: 0.86,
        center: {
          x: 0,
          y: 1.77,
          z: 0.86,
        },
      },
      clip: 'staff_ultimate_attack_air_all',
      label: 'Lightning wings',
      style: 'storm',
      hits: [0.42, 0.769, 1.136, 1.57],
    },
    {
      ...T3,
      view: {
        turn: -0.64,
        pitch: 0.12,
        distance: 1.36,
        lead: 0,
        center: {
          x: 0,
          y: 1.68,
          z: 0,
        },
      },
      clip: 'staff_buff',
      label: 'Power boost',
      style: 'rally',
      hits: [0.35],
    },
    {
      ...I3,
      view: {
        turn: -0.95,
        pitch: 0.071,
        distance: 1.39,
        lead: 0,
      },
      clip: 'staff_buff_air',
      label: 'Air boost',
      style: 'rally',
      hits: [0.35],
    },
    {
      ...C3,
      ...X3,
      clip: 'staff_combo_attack_01_all',
      label: 'Burst chain',
      style: 'barrage',
      hits: [0.167, 0.533, 1.2, 1.7],
    },
    {
      ...A3,
      ...$3,
      clip: 'staff_combo_attack_02_all',
      label: 'Orb flurry',
      style: 'nova',
      hits: [0.7, 1.2, 1.617],
    },
    {
      ...R3,
      ...N3,
      clip: 'staff_combo_attack_03_all',
      label: 'Spiral chain',
      style: 'flare',
      hits: [0.25, 0.6, 1.35, 2.367, 3.067, 3.417],
    },
    {
      ...F3,
      ...x3,
      clip: 'staff_combo_attack_04_all',
      label: 'Meteor volley',
      style: 'storm',
      hits: [0.883, 1.267, 2.167, 3.35],
    },
    {
      ...D3,
      ...t0,
      clip: 'staff_combo_attack_05_all',
      label: 'Arc barrage',
      style: 'lance',
      hits: [0.5, 0.833, 1.317, 2.517, 2.95],
    },
    {
      ...H3,
      ...o0,
      clip: 'staff_combo_attack_air_all',
      label: 'Air cast',
      style: 'volley',
      hits: [0.55, 0.867, 1.267, 1.667, 2.167],
    },
  ])
var Po = Ho(Hc, 'staff_')
function c0(t, o, s) {
  let e = Po(t, [o], {
    ...s,
    strafe: 1.6,
    redraw: 0.6,
  })
  return {
    ...e,
    strafeUntil: e.skill.charge,
  }
}
var Tv = {
    id: 'staff',
    name: '法杖',
    speed: 5.8,
    range: 23,
    ranged: !0,
    moves: {
      attack: Po('combo_attack_01_all', [24, 25, 27, 40], {
        description: 'Fire four bursts while moving to keep the target in reach.',
        cooldown: 0,
        strafe: 3.2,
        steps: [0, 0.44, 0.96, 1.46],
        air: Po('combo_attack_air_all', [24, 25, 26, 27, 43], {
          strafe: 3,
          steps: [0, 0.83, 1.58, 2.08],
          description: 'Fire five bursts from the air and spread the last bolts in a fan.',
        }),
      }),
      arc: Po('skill_03', [75], {
        strafe: 2.9,
        description: 'Fire five bolts in a fan while moving. They land as one hit.',
      }),
      sky: Po('skill_05', [49, 71], {
        retreat: 2.2,
      }),
      lastLight: Po('skill_04', [42, 95], {
        strain: 0.15,
        description: 'Follow an opening burst with a concentrated beam.',
      }),
      undertow: c0('skill_01_01_sequence', 186, {
        strain: 0.25,
        role: 'Charged attack',
        description: 'Move while gathering lightning, then strike the target in one burst.',
      }),
      ult: Po('ultimate_attack_all', [39, 42, 44, 140], {
        description: 'Feed three spells into a rotating sphere. The fourth cast shatters it over the target.',
        air: Po('ultimate_attack_air_all', [41, 43, 45, 141]),
      }),
    },
  },
  Iv = [
    c0('skill_02_01_sequence', 203, {
      strain: 0.28,
    }),
    Po('combo_attack_02_all', [44, 48, 79], {
      strafe: 2.3,
      description: 'Move while firing three orbs. The last bursts on impact.',
    }),
    Po('combo_attack_03_all', [31, 33, 35, 35, 39, 69], {
      strafe: 3.2,
    }),
    Po('combo_attack_04_all', [48, 49, 54, 112], {
      strain: 0.22,
    }),
    Po('combo_attack_05_all', [34, 35, 35, 42, 82], {
      strafe: 1.6,
      description: 'Move through three bursts, then follow with a spiral and a beam.',
    }),
    as(Po),
  ]
var Ec = {}
defineGetters(Ec, {
  details: () => b0,
  icons: () => w0,
  skills: () => W5,
  voice: () => O5,
})
function an(t, o, s) {
  let { fx: e, charge: n, size: r, side: c, forward: a, windup: l } = t
  if (!n) return
  let { tip: i, base: d } = e.current
  for (let p = 0; p < (t.last ? 9 : 5); p++) {
    let h = s + p * 2.4,
      u = e.v().copy(c).multiplyScalar(Math.cos(h)).addScaledVector(a, Math.sin(h)),
      f = e.offset(e.floor(d), u, r * o),
      m = e.v().lerpVectors(d, i, 0.39 + (0.54 * p) / 9),
      _ = e.v().lerpVectors(f, m, l ** (1.3 + 0.49 * Math.cos(h)))
    _.y += 0.57 * Math.sin(Math.PI * l)
    let g = e.v().subVectors(m, f).normalize()
    ;(ss(t, _, g, u, 0.31 * r, 0.075, n), e.light.line(_, f, 0.028, t.tint, n * t.power))
  }
}
function k1(t, o, s) {
  return (e) => {
    let { age: n, size: r, fx: c, point: a, forward: l, side: i, swing: d, last: p, power: h, tint: u } = e
    if ((an(e, o + 0.64, 0.1), n <= 0 || n > 1.13)) return
    let f = c.floor(a, 0.042),
      m = c.v().copy(l).addScaledVector(d, 0.42).setY(0).normalize()
    for (let _ = 0; _ < (p ? 4 : 2); _++) {
      let g = n - _ * s,
        b = M(g, 0, 0.068, 0.18, 0.72)
      if (!b) continue
      let w = c.offset(f, m, ((_ + 1) * t * r) / 4),
        y = 0.86 * r * easeOutCubic(g / 0.25) * k(g, 0.7, 0.27)
      for (let V of [-1, 1]) {
        let S = c.offset(w, i, o * V * r).addScaledVector(l, -0.43)
        bt(e, b * 0.83, 25, (Z, Q, j, P) => {
          ;(Z.lerpVectors(w, S, j).addScaledVector(v, y * P * (1.12 - 0.24 * Math.cos(11 * j))),
            Q.copy(Z)
              .addScaledVector(v, -y * P * 0.86)
              .addScaledVector(l, -0.22 * P))
        })
        let L = c.offset(S, v, y * 1.28)
        ;(ss(e, L, i, v, 0.47 * r, 0.13, b, u),
          c.burst(S, g, u, 11, 4.23, {
            axis: v,
            gravity: 8.33,
            life: 0.54,
            size: 1.51 * h,
          }))
      }
    }
  }
}
function V1(t, o, s) {
  return (e) => {
    let { fx: n, swing: r, age: c, size: a, point: l, side: i, last: d, forward: p } = e
    if ((an(e, s * 0.64, t), c <= 0 || c > 0.93)) return
    let h = n.offset(l, r, 0.87 * a),
      u = d ? 8 : 4
    for (let f = 0; f < u; f++) {
      let m = c - 0.027 * f,
        _ = f / (u - 1) - 0.5,
        g = t + _ * 1.37,
        b = Jt(e, g),
        w = n.offset(h, b, a * s).addScaledVector(p, 0.86 + _ * a)
      w.y = Math.max(0.11, w.y + o * 0.23)
      let y = n
        .offset(l, v, o * a)
        .addScaledVector(i, _ * 2.11)
        .addScaledVector(r, 0.83)
      ;(io(e, l, y, w, m / 0.29, 0.21, 1.04), ss(e, w, b, p, 0.45, 0.083, M(m, 0.22, 0.29, 0.33, 0.54)))
    }
  }
}
function a0(t) {
  let { fx: o, age: s, frame: e, side: n, forward: r, tint: c, accent: a, power: l } = t
  an(t, 1.58, 2.26)
  for (let i = -3; i <= 3; i++) {
    let d = Math.abs(i),
      p = s - d * 0.029,
      h = M(p, -0.23, -0.067, 0.16, 0.82)
    if (!h) continue
    let u = i * 0.56,
      f = o.v().copy(n).multiplyScalar(Math.sin(u)).addScaledVector(r, -Math.cos(u)),
      m = o.v().crossVectors(v, f),
      _ = o.floor(o.offset(e.root, f, 1.29), 0.045),
      g = (0.25 + (2.65 - 0.38 * d) * easeOutCubic((p + 0.014) / 0.24)) * k(p, 0.82, 0.21),
      b = o.offset(_, v, g).addScaledVector(f, 0.23 * g)
    for (let w of [-1, 1])
      bt(
        t,
        h * (w > 0 ? 0.86 : 0.46),
        19,
        (y, V, S, L) => {
          let Z = 0.21 * Math.min(1, S * 6, (1 - S) * 2.9)
          ;(y.lerpVectors(_, b, S).addScaledVector(m, w * Z),
            V.lerpVectors(_, b, S).addScaledVector(f, -0.17 * L))
        },
        c,
        a,
      )
    ;(o.light.line(_, b, 0.065, a, l * h), o.glint(b, 0.15, a, l * h))
  }
}
function i0(t) {
  let { fx: o, age: s, frame: e, side: n, forward: r, accent: c, tint: a, power: l } = t,
    { tip: i, base: d } = o.current,
    p = M(s, -0.28, -0.046, 0.19, 0.74)
  if (!p) return
  let h = o.v().subVectors(i, d).normalize(),
    u = o.v().crossVectors(h, r).normalize(),
    f = 0.42 + 1.23 * easeOutCubic(s / 0.34) * k(s, 0.72, 0.22),
    m = o.offset(i, h, f)
  ;(ss(t, o.v().lerpVectors(d, m, 0.5), h, u, d.distanceTo(m), 0.24, p),
    o.light.line(d, m, 0.075, c, l * p),
    o.glint(m, 0.25, c, p * l))
  let _ = o.offset(e.root, v, 3.46)
  for (let g of [-1, 1]) {
    let b = o.offset(_, n, 1.54 * g).addScaledVector(r, -0.72),
      w = o.offset(i, v, 1.91).addScaledVector(n, -0.94 * g)
    io(t, b, w, i, (s + 0.28) / 0.29, g * 0.17, 0.82, a)
    let y = o.floor(o.offset(e.root, n, g * 1.47).addScaledVector(r, -0.56), 0.047)
    ;(Cr(t, o.v().lerpVectors(d, m, g < 0 ? 0.11 : 0.89), y, n, s - 0.013, 0.21, 0.025),
      o.wave(y, s - 0.14, 0.95, 0.42, c, l * 0.81))
  }
}
function lr(t, o, s) {
  return (e) => {
    let { fx: n, age: r, point: c, frame: a, last: l, side: i, forward: d, size: p, accent: h, power: u } = e
    an(e, o, s)
    let f = M(r, -0.046, 0.082, 0.28, 0.96)
    if (!f) return
    let m = easeOutCubic((r + 0.046) / 0.86),
      _ = n.v().lerpVectors(c, a.root, 0.41 * m)
    for (let g = 0; g < (l ? 5 : 2); g++) {
      let b = (g * TAU) / 5 + s * m * (n.reduced ? 0.31 : 1),
        w = n.v()
      ;(bt(e, f * 0.89, 32, (y, V, S, L) => {
        let Z = b + S * s,
          Q = o * p * (0.26 + 0.74 * m) * (0.41 + S * 0.64)
        ;(y
          .copy(_)
          .addScaledVector(i, Q * Math.cos(Z))
          .addScaledVector(d, Q * Math.sin(Z))
          .addScaledVector(v, p * t * (S * S - 0.17) * m),
          V.copy(y)
            .lerp(_, 0.16 * L)
            .addScaledVector(v, -0.51 * L),
          S === 1 && w.copy(y))
      }),
        n.glint(w, 0.141, h, u * f))
    }
  }
}
function Bc(t, o) {
  return (s) => {
    let { fx: e, age: n, side: r, frame: c, point: a, last: l, size: i, power: d, accent: p } = s,
      h = e.current.tip,
      u = e.offset(c.root, v, o)
    if (s.charge) {
      let m = s.charge * d
      ;(e.light.line(h, u, 0.084, p, m), e.glint(u, 0.23 * i, p, m))
    }
    let f = l ? 5 : 1
    for (let m = 0; m < f; m++) {
      let _ = n - 0.076 * m,
        g = e.offset(a, r, (m % 2 ? -1 : 1) * Math.ceil(m / 2) * t * i)
      ;(m && (g.y = 0.061),
        Cr(s, u, g, r, _, 0.38, 0.052),
        e.burst(g, _, p, 16, 5.32, {
          axis: v,
          gravity: 6.24,
          life: 0.74,
        }))
    }
  }
}
function l0(t) {
  let { fx: o, point: s, forward: e, size: n, side: r, tint: c, accent: a, age: l, power: i } = t,
    d = M(l, -0.27, -0.007, 0.184, 0.79)
  if (!d) return
  let p = easeOutCubic((l + 0.21) / 0.64),
    h = o.v().lerpVectors(o.current.tip, s, k(l, -0.23, 0))
  for (let u = 0; u < 3; u++) {
    let f = n * (0.84 + 1.77 * p) * (1 - u * 0.12),
      m = o.offset(h, v, -0.21 * u),
      _ = o.v()
    ;(bt(
      t,
      d * (1 - 0.19 * u),
      54,
      (g, b, w, y) => {
        let V = 1.55 - 2.92 * p * w + u * 0.19,
          S = Math.sin(V),
          L = Math.cos(V)
        ;(g
          .copy(m)
          .addScaledVector(r, f * S - 0.66)
          .addScaledVector(e, f * (L - 0.61) + 0.43 * p),
          b
            .copy(g)
            .addScaledVector(e, -0.43 * y)
            .addScaledVector(v, -0.165 * y),
          w === 1 && _.copy(g))
      },
      u ? c : a,
    ),
      o.glint(_, 0.178, a, d * i),
      o.burst(_, l, c, 11, 3.66, {
        axis: r,
        spread: 0.37,
        life: 0.54,
        gravity: 3.32,
      }))
  }
}
function d0(t) {
  let { fx: o, frame: s, age: e, point: n, tint: r, power: c, side: a } = t
  an(t, 1.62, 0.41)
  for (let l of [-1, 1]) {
    let i = o.offset(o.floor(n), a, l * 1.41),
      d = o.offset(i, v, 2.18),
      p = o.offset(s.root, v, 1.39)
    ;(io(t, i, d, p, (e + 0.32) / 0.48, 0.32 * l, 0.96),
      o.burst(i, e, r, 36, 4.22 * c, {
        lift: 1.56,
        life: 0.73,
      }))
  }
}
var ln = [
    [1, 0.123, 0.012],
    [1, 0.71, 0.21],
  ],
  dr = [
    [0.98, 0.055, 0.013],
    [1, 0.47, 0.061],
  ],
  pr = [
    [1, 0.36, 0.042],
    [1, 0.81, 0.4],
  ],
  hr = [
    [0.96, 0.18, 0.046],
    [1, 0.62, 0.29],
  ],
  Gc = [
    [1, 0.209, 0.044],
    [0.57, 0.78, 1],
  ]
function Uc(t, o, s, e, n, r) {
  let { fx: c, side: a, forward: l, tint: i, accent: d, power: p } = t,
    h = M(e, 0, 0.068, 0.19, 0.82)
  if (!h) return
  let u = easeOutCubic(e / 0.29),
    f = n * u * k(e, 0.83, 0.31),
    m = c.offset(o, v, f).addScaledVector(s, n * 0.38 * u)
  for (let _ = 0; _ < 3; _++) {
    let g = (_ * TAU) / 3,
      b = c.v().copy(a).multiplyScalar(Math.cos(g)).addScaledVector(l, Math.sin(g)),
      w = c.v().crossVectors(v, b)
    bt(
      t,
      h * (_ === 0 ? 0.83 : 0.56),
      17,
      (y, V, S, L) => {
        let Z = L * r * (1.45 - S),
          Q = Z * Math.sin(S * 7 - e * 8 + g)
        ;(y
          .lerpVectors(o, m, S)
          .addScaledVector(b, Z)
          .addScaledVector(w, 0.41 * Q),
          V.copy(y)
            .addScaledVector(b, -0.95 * Z)
            .addScaledVector(w, Z))
      },
      i,
      _ ? null : d,
    )
  }
  ;(c.light.line(o, m, r * 0.96, i, h * p * 0.81), c.glint(m, r * 0.51, d, h * p))
}
function Cs(t, o, s, e) {
  return (n) => {
    let { age: r, fx: c, point: a, size: l, forward: i, side: d, tint: p, power: h } = n,
      u = c.floor(a, 0.032)
    for (let f = 0; f < t; f++) {
      let m = r - f * 0.063,
        _ = M(m, -0.066, 0.028, 0.22, 0.69)
      if (!_) continue
      let g = t === 1 ? 0.5 : f / (t - 1),
        b = c.offset(u, i, g * o * l).addScaledVector(d, s * l * (g - 0.5)),
        w = c.offset(a, i, -0.27 * l),
        y = k(m, -0.064, 0.035),
        V = l * e * (0.72 + g * 0.36)
      ;(c.light.line(w, c.v().lerpVectors(w, b, y), 0.092 * l, p, _ * h * 0.61),
        c.wave(b, m, l * 0.72, 0.48, p, h * 0.78),
        Uc(n, b, i, m, V, 0.23 * l))
    }
  }
}
function S1(t, o, s, e = TAU) {
  return (n) => {
    let { fx: r, point: c, size: a, age: l, tint: i, power: d, side: p, forward: h } = n
    if (l <= 0 || l > 1.06) return
    let u = r.floor(c, 0.038)
    for (let f = 0; f < t; f++) {
      let m = ((f + 0.5) / t - 0.5) * e,
        _ = r.v().copy(h).multiplyScalar(Math.cos(m)).addScaledVector(p, Math.sin(m)),
        g = o * a * (0.91 + 0.12 * Math.cos(m * 3)),
        b = r.offset(u, _, g),
        w = 0.059 + Math.abs(m) * 0.046,
        y = r.offset(u, _, g * easeOutCubic(l / w)),
        V = 0.088 * a * M(l, 0, 0.07, 0.19, 0.67)
      ;(r.light.line(u, y, V, i, d * 0.92),
        Uc(n, b, _, l - w, s * a * (1 + 0.21 * Math.cos(m * 5)), 0.21 * a))
    }
  }
}
function Rs(t, o, s, e = 1.8) {
  return (n) => {
    let { fx: r, forward: c, side: a, age: l, point: i, tint: d, accent: p, size: h, power: u } = n
    if (!(l < 0 || l > 1.05))
      for (let f = 0; f < t; f += r.reduced ? 2 : 1) {
        let m = l - (f / t) * 0.12,
          _ = M(m, 0, 0.074, 0.26, 0.88)
        if (!_) continue
        let g = f * 2.4,
          b = easeOutCubic(m / 0.96),
          w = r.v().copy(c).multiplyScalar(Math.cos(g)).addScaledVector(a, Math.sin(g)),
          y = h * o * (0.79 + 0.26 * Math.cos(g * 1.67)),
          V = h * s * (0.66 + 0.47 * Math.sin(g * 1.91)),
          S = r.offset(i, w, y * b)
        S.y += V * b - e * m * m
        let L = _ * k(S.y, 0.03, 0.17)
        if (!L) continue
        let Z = g + m * (r.reduced ? 1 : 7),
          Q = (0.098 + 0.077 * Math.cos(g * 2.15)) * h,
          j = r.v().copy(w).multiplyScalar(Math.cos(Z)).addScaledVector(v, Math.sin(Z)),
          P = r.v().crossVectors(v, w)
        bt(
          n,
          L,
          8,
          (F, H, G, J) => {
            ;(F.copy(S)
              .addScaledVector(j, (2 * G - 1) * Q)
              .addScaledVector(P, 0.34 * Q * J),
              H.copy(F)
                .addScaledVector(P, -0.68 * Q * J)
                .addScaledVector(w, -0.28 * Q * J))
          },
          d,
          null,
        )
        let A = r.offset(S, w, -y * 0.17 * (1 - b))
        ;((A.y -= V * 0.16 * (1 - b) - e * m * 0.071),
          r.light.line(A, S, Q * 0.31, d, L * u * 1.28),
          r.light.flare(S, Q * 0.47, Q * 0.47, p, L * u))
      }
  }
}
function R5(t) {
  let { age: o, point: s, fx: e, forward: n, side: r, size: c, tint: a, accent: l, power: i } = t,
    d = M(o, -0.48, -0.063, 0.22, 0.76)
  if (d)
    for (let p = -3; p <= 3; p++) {
      let h = Math.abs(p),
        u = easeOutCubic((o + 0.41 - 0.072 * h) / 0.34),
        f = e.floor(e.offset(s, r, p * 0.48).addScaledVector(n, -0.092 * p * p), 0.056),
        m = e.offset(f, v, u * c * (2.24 - 0.26 * h)).addScaledVector(n, u * 0.32),
        _ = i * d * u
      ;(e.light.line(f, m, 0.19 * c, a, _ * 0.68), e.glint(m, 0.11 * c, l, _))
      for (let g of [-1, 1])
        bt(t, d * u, 16, (b, w, y, V) => {
          let S = Math.min(V * 2, 1) * 0.21
          ;(b.lerpVectors(f, m, y).addScaledVector(r, g * S),
            w
              .copy(b)
              .addScaledVector(r, -g * S)
              .addScaledVector(n, 0.13 * V))
        })
    }
}
var ur = Cs(1, 0.42, 0, 1.38),
  Is = Vt(0.46, 1.67, 0.94, 0.36),
  ms = Vt(2.98, 1.97, 1.18, -0.4),
  As = Rs(13, 1.48, 1.95),
  go = Rs(17, 1.91, 0.29, 2.73),
  fr = ao(1.37, 1.94, 0.4),
  mr = ao(0.3, 1.8, 1.08)
function p0(t) {
  let [o] = Us(t, [
      {
        clip: 'greatsword_dynamicgreatsword_skill_d',
        label: 'Rising eruption',
        style: 'nova',
        hits: [1.085, 1.405, 1.779],
        effect: tt(ln, V1(1.59, 2.39, 1.68), As, ms, go),
      },
    ]),
    s = o.hits.at(-1),
    e = 2.22,
    n = [...o.hits, e],
    r = at(S1(6, 1.08, 1.76), kt(0.091, Rs(25, 1.93, 2.27))),
    [c, a] = ln
  return {
    clip: o.clip,
    label: o.label,
    style: o.style,
    view: {
      ...o.view,
      lead: 0.83,
    },
    tint: c,
    accent: a,
    hits: n,
    contacts: n,
    impactPoint(l, i) {
      return i < o.hits.length ? o.impactPoint(l, i) : l.sample(s).tip.setY(0.075)
    },
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 1.19,
      push: 0.74,
    }),
    draw(l) {
      o.draw(l)
      let i = l.t - e
      if (l.t < s || i > 1.19) return
      let { tip: d, forward: p } = l.at(s),
        h = l.floor(d, 0.075),
        u = l.v().crossVectors(v, p),
        f = l.reduced ? 0.34 : 1,
        m = f * M(l.t, s, s + 0.11, e, e + 0.19),
        _ = 0.97 - 0.83 * k(l.t, s, e)
      for (let b = 0; b < 3; b++) {
        let w = (TAU * b) / 3 + (l.reduced ? 0 : i * 4)
        l.arc(h, v, _, w, 1.83, 0.052, c, m * 1.52, 20)
      }
      ;(l.light.line(h, d, 0.13, a, m * 0.84),
        l.flash(h, i, 1.31, a),
        l.wave(h, i, 2.46, 0.57, c, f),
        l.burst(h, i, a, 103, 7.4, {
          axis: v,
          spread: 0.82,
          gravity: 8,
          life: 0.76,
        }),
        l.mist(h, i, 1.66, c, 9))
      let g = {
        fx: l,
        point: h,
        age: i,
        forward: p,
        side: u,
        power: f,
        tint: c,
        accent: a,
        size: 1.03,
      }
      ;(Uc(g, h, p, i, 2.81, 0.48), r(g))
    },
  }
}
var Kt = {
  heavyCleave: tt(dr, k1(2.87, 1.54, 0.093), at(bs(1.91, 1.32), S1(8, 1.57, 1.42), kt(0.12, go))),
  broadSwing: tt(pr, l0, Vt(0.012, 2.41, 1.56, 0.046)),
  overheadCrash: tt(Gc, Bc(0.86, 5.13), at(bs(1.81, 2.3, -1), As, kt(0.09, Cs(5, 1.17, 2.36, 1.71)))),
  sweepingFinish: tt(hr, lr(1.76, 1.84, 3.17), ms, Is, at(fr, S1(7, 1.64, 0.86), As)),
  chainSlam: tt(
    dr,
    k1(1.73, 1.14, 0.063),
    ur,
    Cs(2, 0.37, 1.07, 1.06),
    Cs(3, 0.64, -1.65, 1.22),
    at(S1(9, 1.94, 1.13), Rs(23, 1.98, 1.84)),
  ),
  whirlwind: tt(
    ln,
    lr(2.31, 2.17, -3.76),
    fr,
    mr,
    at(bs(2.04, 0.6), ao(0.44, 2.27, 0.96), kt(0.09, Rs(22, 2.41, 1.02))),
  ),
  aerialWhirlwind: tt(
    pr,
    V1(-1.32, 0.23, 1.64),
    ao(0.35, 1.76, -0.47),
    at(bs(1.91, 0.82), ao(1.56, 1.93, -1.16), kt(0.072, go)),
  ),
  heavyStance: tt(pr, d0, at(R5, kt(0.05, S1(5, 1.13, 0.57, 2.56)))),
  powerBoost: tt(ln, a0, S1(5, 1.19, 1.33, 2.65)),
  airBoost: tt(Gc, i0, Rs(24, 1.22, 1.72, 0.52)),
  heavyCuts: tt(
    hr,
    V1(2.98, 1.01, 1.98),
    ur,
    Is,
    As,
    go,
    ms,
    at(Vt(0.17, 2.11, 1.65, -0.46), fr, kt(0.124, go)),
  ),
  uppercutChain: tt(
    ln,
    V1(1.04, 2.66, 1.87),
    As,
    mr,
    Is,
    go,
    at(Cs(4, 2.29, 0.41, 1.96), Rs(22, 1.81, 2.48)),
  ),
  drivingCuts: tt(dr, k1(3.07, 0.69, 0.067), ur, Is, As, ms, go, at(bs(1.6, 1.02), Cs(6, 3.34, 0.12, 1.21))),
  sweepingBlows: tt(
    hr,
    lr(0.92, 1.79, 3.96),
    fr,
    go,
    ms,
    Is,
    As,
    mr,
    go,
    Is,
    at(ao(-1.26, 2.21, -0.76), kt(0.09, ao(0.42, 1.87, 0.96)), Rs(21, 2.19, 0.91)),
  ),
  airCuts: tt(
    Gc,
    Bc(1.21, 4.87),
    Is,
    ms,
    mr,
    As,
    go,
    ms,
    at(ao(0.2, 1.61, -0.86), Rs(21, 1.87, -0.56, 3.32)),
  ),
  crushingChain: tt(
    pr,
    k1(1.22, 1.79, 0.083),
    go,
    ms,
    Is,
    at(Cs(4, 1.46, 1.86, 1.16), kt(0.062, Cs(4, 1.46, -1.86, 1.16))),
  ),
  heavyBarrage: tt(
    hr,
    V1(-0.81, 0.93, 2.38),
    ur,
    As,
    go,
    ms,
    Is,
    at(bs(1.9, 1.44), Vt(-0.68, 2.12, 1.49), kt(0.08, go)),
  ),
  fallingCleave: tt(
    dr,
    k1(3.65, 0.41, 0.062),
    ms,
    go,
    at(Vt(-1.47, 1.74, 1.72), kt(0.06, Cs(5, 3.41, 0, 1.63)), go),
  ),
}
var F5 = [0.215, 0.15, 0.158, 0.17]
function h0({ contacts: t }) {
  let o = []
  function s(e, n, r = !1) {
    let c = new URL('./fourfold-rupture/' + n + '.mp3', import.meta.url).href
    o.push({
      at: e,
      name: c,
      impact: r,
      level: 1,
      pan: 0,
      rate: 1,
      offset: 0,
      recorded: !0,
    })
  }
  for (let [e, n] of t.entries()) (s(n - F5[e], 'sweep-' + (e + 1)), s(n, 'strike-' + (e + 1), !0))
  return (
    s(t.at(-1) + 0.092, 'aftershock'),
    {
      cues: o,
    }
  )
}
var Wc = [0.33, 0.036, 0.01],
  Xo = [1, 0.123, 0.008],
  _s = [1, 0.69, 0.14]
function Oc(t, o, s, e, n, r) {
  let { fx: c, power: a } = t
  if (r * a < 0.003) return
  let l = c.v().subVectors(s, o).normalize(),
    i = c
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.91 ? c.light.right : v)
      .normalize(),
    d = c.v().crossVectors(l, i),
    p = c.v(),
    h = c.v(),
    u = c.v(),
    f = c.v(),
    m = c.v(),
    _ = c.v()
  for (let g = 0; g <= 5; g++) {
    let b = n + (g * TAU) / 5,
      w = c.v().copy(i).multiplyScalar(Math.cos(b)).addScaledVector(d, Math.sin(b)),
      y = e * (1 + 0.21 * Math.sin(b * 3 + n))
    if (
      (u.lerpVectors(o, s, 0.22).addScaledVector(w, y),
      f.lerpVectors(o, s, 0.71 + 0.14 * Math.sin(b * 2)).addScaledVector(w, y * 0.78),
      g)
    ) {
      let V = r * a,
        S = g % 2 ? Wc : Xo
      ;(c.veil.quad(o, p, u, o, S, V, T.silk, 0, 1),
        c.veil.quad(p, h, f, u, S, V, T.silk, 0, 1),
        c.veil.quad(h, s, s, f, S, V, T.silk, 0, 1),
        c.light.line(u, f, y * 0.11, Xo, 1.74 * V),
        c.light.line(f, s, y * 0.059, _s, 1.96 * V),
        m.lerpVectors(p, f, 0.41),
        _.lerpVectors(u, h, 0.34),
        c.light.line(p, m, y * 0.056, _s, 0.93 * V),
        c.light.line(m, _, y * 0.041, _s, 1.32 * V),
        c.light.line(_, h, y * 0.039, Xo, 1.21 * V))
    }
    ;(p.copy(u), h.copy(f))
  }
  c.light.line(o, s, e * 1.17, Xo, 0.66 * a * r)
}
function D5(t, o, s, e, n) {
  let { fx: r, power: c, age: a } = t,
    l = M(e, 0, 0.068, 1.38, 2.32) * k(a, 1.14, 0.21)
  if (!l) return
  let i = r.v(Math.cos(s), 0, Math.sin(s)),
    d = r.v(-i.z, 0, i.x),
    p = r.v().copy(o),
    h = r.v()
  for (let u = 1; u <= 17; u++) {
    let f = u / 17,
      m = easeOutCubic(e / 0.37),
      _ = 0.147 * Math.sin(u * 7.61 + s) + 0.084 * Math.cos(u * 4.93 - s)
    h.copy(o)
      .addScaledVector(i, n * f * m)
      .addScaledVector(d, _ * m)
    let g = 0.033 * (1 - 0.61 * f)
    if ((r.line(p, h, g, _s, 2.26 * l * c), r.line(p, h, g * 3.19, Xo, l * c), u % 4 === 1)) {
      let b = r.offset(h, d, _ * 1.92).addScaledVector(i, m * 0.41)
      r.light.line(p, b, g, Xo, l * 1.94 * c)
    }
    p.copy(h)
  }
}
function H5(t) {
  let { fx: o, point: s, age: e, power: n } = t,
    r = M(e, -0.27, 0.094, 0.34, 1.31)
  if (!r) return
  for (let l = 0; l < 10; l++) {
    let i = (TAU * l) / 10 + 0.14,
      d = e - (l % 3) * 0.052,
      p = easeOutCubic((d + 0.031) / 0.31),
      h = k(d, 0.34, 1.04),
      u = p * (l % 2 ? 2.84 : 1.82) * (1 - h),
      f = o.v(Math.cos(i), 0, Math.sin(i)),
      m = o.offset(s, f, 1.48 + 0.36 * p),
      _ = o.offset(m, v, u).addScaledVector(f, u * (0.53 + h))
    if ((u > 0.02 && Oc(t, m, _, 0.38 * p, i, r * (1 - h)), d <= 0.23)) continue
    let g = easeOutCubic((d - 0.23) / 0.86),
      b = o.offset(s, f, 2.26 + g * 1.31)
    b.y += (l % 2 ? 2.28 : 1.36) + g - 4.95 * (d - 0.23) ** 2
    let w = o.offset(b, f, 0.46 * Math.cos(l + e * 8)).addScaledVector(v, 0.52 * Math.sin(l + e * 8))
    Oc(t, b, w, 0.155, i + e * 4, r * k(d, 0.23, 0.42) * k(b.y, 0, 0.72))
  }
  let c = M(e, -0.024, 0.106, 0.22, 0.89),
    a = 5.86 * easeOutCubic(e / 0.36)
  for (let l = 0; l < 4; l++)
    bt(
      t,
      c * 0.87,
      47,
      (i, d, p, h) => {
        let u = (TAU * l) / 4 + p * 4.16 - e * 4,
          f = 0.28 + 0.56 * h + p * p
        ;(i.set(f * Math.cos(u), a * p, f * Math.sin(u)).add(s),
          d
            .copy(i)
            .lerp(s, h * 0.26)
            .addScaledVector(v, -0.64 * h))
      },
      Xo,
      l % 2 ? null : _s,
    )
  ;(o.wave(s, e, 4.74, 0.94, Xo, n),
    o.wave(s, e - 0.092, 3.37, 0.82, _s, n),
    o.burst(s, e, _s, 173, 8.73, {
      axis: v,
      spread: 1.28,
      gravity: 7.23,
      life: 1.19,
    }),
    o.mist(s, e, 3.21, Wc, 12))
}
var f0 = {
    spawnTargets: Tt(
      {
        beats: [0, 2],
        lift: 0.46,
        push: 0.82,
      },
      {
        beats: [1, 3],
        lift: 0.89,
        push: 1.14,
      },
    ),
    finisher: !1,
    view: {
      turn: -1.51,
      pitch: 0.31,
      distance: 1.83,
      lead: 0.78,
    },
    focus(t) {
      return {
        distance: 1.37 + 0.84 * M(t, 0.81, 1.81, 2.19, 3.1),
        lead: 0.78,
      }
    },
    cast(t, o, s) {
      let e = t.t - s.hits.at(-1),
        n = t.floor(t.at(s.hits.at(-1)).root, 0.052)
      n.z += 1.27
      let r = {
        fx: t,
        point: n,
        age: e,
        power: t.reduced ? 0.31 : 1,
      }
      for (let c = 0; c < s.hits.length; c++) {
        let a = s.hits[c]
        if (t.t <= a) continue
        let l = t.floor(t.at(a).tip, 0.042),
          i = (c % 2 ? 0 : Math.PI) + (c < 2 ? 0.72 : -0.72)
        for (let d = -1; d <= 1; d++) D5(r, l, i + d * 0.46, t.t - a, 1.77 + c * 0.38)
      }
      H5(r)
    },
  },
  u0 = [0.397, 0.751],
  _r = (t) => 0.29 + 0.043 * (t % 4),
  m0 = (t, o) => (1.84 + (t % 2) * 0.64) * (0.76 + 0.31 * o),
  _0 = (t, o, s) => (TAU * t) / 8 + (s ? 0.32 : 4.66 * Math.min(0.13, o)),
  B5 = Tt({
    beats: [0, 1],
    lift: 0.53,
    push: 0.96,
  })
function G5(t, o) {
  let s = B5(t, o),
    e = o.hits.at(-1),
    n = t.sample(e).tip,
    r = [0, 2, 5].map((c) => ({
      i: c,
      target: createActor(115 + c, 'hero', 0, 0, 0),
    }))
  return (c, a) => {
    s(c, a)
    let l = c.charge ?? 1
    for (let { target: i, i: d } of r) {
      let p = c.clock - e - _r(d)
      if (((i.opacity = 0.32 * M(p, -0.52, -0.19, 0.43, 0.68)), i.opacity <= 0.001)) continue
      let h = _0(d, _r(d), a),
        u = clampRef(p / 0.43),
        f = (a ? 0.3 : 1) * (0.57 + 0.43 * l),
        m = m0(d, l) + 0.74 * easeOutCubic(u) * f
      ;((i.x = n.x + m * Math.sin(h)),
        (i.z = n.z + m * Math.cos(h)),
        (i.y = 2.42 * u * (1 - u) * f),
        (i.yaw = h + Math.PI),
        (i.flash = 0.46 * M(p, 0, 0.023, 0.061, 0.19)),
        p < 0 ? setClip(i, 'idle_combat', c.clock, !0) : setClip(i, 'hit_combat_f', p),
        c.actors.push(i))
    }
  }
}
function U5(t, o, s, e) {
  let { fx: n, age: r, point: c, power: a } = t,
    l = _r(s),
    i = 0.76 + 0.31 * e,
    d = M(r, -0.57, -0.17, l, l + 0.26)
  if (!d) return
  let p = k(r, -0.057, l),
    h = _0(s, r, n.reduced),
    u = n.v(Math.sin(h), 0, Math.cos(h)),
    f = n.v(-u.z, 0, u.x),
    m = n.offset(c, u, m0(s, e)),
    _ = n.offset(o, u, i * (1.49 - 0.51 * p))
  ;((_.y += 0.76 * Math.sin(2 * h) + 0.75), _.lerp(m, p * p))
  let g = n.offset(_, f, -0.49 * (1 - p)).addScaledVector(v, 0.38 + 0.47 * p)
  ;(Oc(t, g, _, 0.19 * i, h + 2.35 * r, d),
    bt(
      t,
      d * 0.84,
      37,
      (w, y, V, S) => {
        let L = h - 1.83 * V * (1 - p)
        ;(w
          .set(Math.sin(L) - u.x, V * 0.64, Math.cos(L) - u.z)
          .multiplyScalar(1.47)
          .add(_),
          (w.y += 1.89 * V * p),
          y
            .copy(w)
            .addScaledVector(f, 0.29 * S)
            .addScaledVector(v, -0.38 * S))
      },
      Xo,
      _s,
    ))
  let b = r - l
  ;(n.wave(m, b, 1.27 * i, 0.59, Xo, a),
    n.burst(m, b, _s, 21, 4.87, {
      lift: 1.27,
      life: 0.69,
      gravity: 6.29,
    }))
}
var g0 = {
  hits: u0,
  landingTimes: [0, 1, 2, 3].map((t) => u0.at(-1) + _r(t)),
  spawnTargets: G5,
  finisher: !1,
  view: {
    turn: -1.55,
    pitch: 0.31,
    distance: 1.96,
    lead: 0.86,
  },
  cast(t, o, s) {
    let e = s.hits.at(-1),
      n = t.t - e,
      r = t.offset(t.current.root, v, 1.06),
      c = t.floor(t.at(e).tip, 0.043),
      a = {
        fx: t,
        point: c,
        age: n,
        power: t.reduced ? 0.34 : 1,
      },
      l = 0.76 + 0.31 * o,
      i = M(n, -0.54, -0.043, 0.39, 0.87)
    t.veil.disc(c, 2.69 * l, Xo, a.power * i * 0.68, T.seal, n * 1.29)
    for (let d = 0; d < 8; d++) U5(a, r, d, o)
    ;(t.wave(c, n - 0.27, 4.74 * l, 0.73, _s, a.power), t.mist(c, n - 0.33, 2.77 * l, Wc, 12))
  },
}
var b0 = {
  greatsword_dynamicgreatsword_skill_a: {
    role: 'Charged cleave',
    cooldown: 4.8,
    range: 3.5,
    description: 'Hold to gather power, then split the ground. Release as a group closes around you.',
  },
  greatsword_dynamicgreatsword_skill_b: {
    role: 'Wide sweep',
    cooldown: 3.2,
    range: 3,
    description: 'Send a wide arc across your front to catch enemies moving side by side.',
  },
  greatsword_dynamicgreatsword_skill_c: {
    role: 'Charged slam',
    cooldown: 5.8,
    range: 5,
    description:
      'Hold the blade overhead and release to call down lightning. Start the charge while your target recovers.',
  },
  greatsword_dynamicgreatsword_skill_d: {
    role: 'Burst combo',
    cooldown: 6.2,
    range: 5,
    description:
      'Drive an enemy back with three cuts. Tap again to erupt beneath the last cut and launch nearby enemies.',
  },
  greatsword_dynamicgreatsword_skill_e: {
    role: 'Spinning combo',
    cooldown: 5.1,
    range: 3.5,
    description:
      'Sweep twice, then tap again to raise a whirlwind. Save the spin for enemies on your flanks.',
  },
  greatsword_dynamicgreatsword_skill_f: {
    role: '终结技',
    cooldown: 0,
    range: 3.5,
    description:
      'Each slam opens three fissures. The fourth erupts into a crown of molten stone that breaks a group holding its ground.',
  },
  greatsword_tornado_attack_sequence: {
    role: 'Charged spin',
    cooldown: 5.4,
    range: 3.5,
    description: 'Hold to spin up, then release for a wide whirlwind when enemies surround you.',
  },
  greatsword_tornado_attack_air_sequence: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 3,
    description:
      'Hold the spin to draw eight molten stones into orbit. Release over a group to rain them down in staggered waves.',
  },
  greatsword_dynamicgreatsword_buff: {
    role: '防御',
    cooldown: 3.2,
    range: 0,
    description: 'Plant your feet and raise a ward in front of you just before a heavy hit.',
  },
  greatsword_buff: {
    role: 'Damage boost',
    cooldown: 8,
    range: 0,
    description: 'Power up your next heavy swing. Prepare it before a long opening.',
  },
  greatsword_buff_air: {
    role: 'Aerial boost',
    cooldown: 7,
    range: 0,
    description: 'Gather strength in midair to boost your next aerial cut before you land.',
  },
  greatsword_combo_attack_01_all: {
    role: 'Advancing combo',
    cooldown: 6.6,
    range: 9,
    description: 'Pursue a retreating target with six cuts. Keep tapping to reach the wide final swing.',
  },
  greatsword_combo_attack_02_all: {
    role: 'Rising combo',
    cooldown: 5.8,
    range: 7,
    description:
      'Lift the blade through a line of enemies. The fifth hit bursts outward at the end of your advance.',
  },
  greatsword_combo_attack_03_all: {
    role: '收势连招',
    cooldown: 5.7,
    range: 6,
    description:
      'Drive forward with repeated cuts and crack the ground on the sixth hit. Aim for the back of a group.',
  },
  greatsword_combo_attack_04_all: {
    role: 'Area combo',
    cooldown: 7.8,
    range: 10,
    description:
      'Advance through a crowd with broad swings. Tap through the full chain to leave a whirlwind behind.',
  },
  greatsword_combo_attack_air_all: {
    role: '空中连招',
    cooldown: 7.2,
    range: 9.5,
    description: 'Chase a target through the air. Keep tapping to call lightning down on the final cut.',
  },
  greatsword_dynamicgreatsword_comboa: {
    role: 'Close combo',
    cooldown: 5.9,
    range: 3,
    description:
      'Deliver four heavy blows with little forward movement. Use the crossing finish against a staggered target.',
  },
  greatsword_dynamicgreatsword_combob: {
    role: 'Sustained combo',
    cooldown: 8.4,
    range: 10,
    description:
      'Carry six slow blows across a long stretch of ground. Commit to the final swing during a long recovery.',
  },
  greatsword_dynamicgreatsword_comboc: {
    role: 'Forward finisher',
    cooldown: 4.6,
    range: 5,
    description:
      'Follow two advancing cuts with a falling strike that sends force straight ahead. Line up enemies for the finish.',
  },
}
var w0 = {
  greatsword_dynamicgreatsword_skill_a: [
    'ember',
    ['flame', 118, 94, 0.95, 32],
    ['cleaver', 117, 131, 1.02, 41],
    ['cut', 120, 115, 0.95, -10],
    ut('M0 245L43 214 28 195 76 189 173 119 93 198 47 209 58 221Z', 'gold'),
  ],
  greatsword_dynamicgreatsword_skill_b: [
    'sun',
    ['rush', 120, 104, 0.92, 6],
    ['cleaver', 121, 109, 0.91, 72],
    ['ring', 118, 156, 1.17, -14],
    ut('M26 66Q202 35 260 111Q198 60 92 87L130 62Z'),
  ],
  greatsword_dynamicgreatsword_skill_c: [
    'dusk',
    ['bolt', 66, 103, 0.81, -7],
    ['bolt', 194, 88, 0.78, -17],
    ['cleaver', 127, 99, 0.9, 180],
    ['ground', 125, 205, 0.97],
    ut('M18 189L43 92 53 131 90 84 54 157 39 143ZM190 154L239 88 218 144 247 141 211 183 221 159Z', 'silver'),
  ],
  greatsword_dynamicgreatsword_skill_d: [
    'ember',
    ut('M23 215L0 61 84 132 55 54 102 161ZM142 176L199 16 180 121 248 53 201 213Z'),
    ['cliff', 128, 172, 1],
    ['flame', 124, 111, 1.11],
    ['ground', 128, 217, 0.88],
    ['star', 123, 163, 0.67],
  ],
  greatsword_dynamicgreatsword_skill_e: [
    'blood',
    ['hero', 113, 117, 0.85, 15],
    ['cleaver', 165, 146, 0.65, 93],
    ['crescent', 125, 144, 1, 79],
    ut('M-6 156L53 177 40 158Q110 201 231 130Q190 220 65 212L82 198Z', 'gold'),
  ],
  greatsword_dynamicgreatsword_skill_f: [
    'sun',
    ['eclipse', 128, 123, 0.86],
    ['cliff', 124, 193, 1],
    ['cleaver', 128, 112, 0.93, 180],
    ['bolt', 56, 143, 0.67, -34],
    ['bolt', 204, 143, 0.67, 33, -1],
    ['ground', 130, 217, 0.87],
    ut(
      'M0 246L66 180 39 157 98 157 127 202 75 182ZM145 208L166 159 221 147 191 174 261 238 174 188Z',
      'silver',
    ),
  ],
  greatsword_tornado_attack_sequence: [
    'ember',
    ['swirl', 123, 116, 0.98],
    ['cleaver', 139, 112, 0.84, 42],
    ['ring', 128, 152, 0.98, 28],
    ut('M4 145C49 229 201 232 243 121Q196 268 21 194L51 195Z'),
  ],
  greatsword_tornado_attack_air_sequence: [
    'blood',
    ut('M0 34L75 82 48 32 148 147 62 100 82 138Z M79 0L175 110 149 35 180 59 105 0Z', 'gold'),
    ['rush', 89, 84, 1.2, 46],
    ['flame', 121, 119, 0.97, -31],
    ['crystal', 48, 119, 0.48, 145],
    ['crystal', 187, 78, 0.63, 145],
    ['cleaver', 134, 124, 0.95, 145],
    ['impact', 176, 195, 0.56],
  ],
  greatsword_dynamicgreatsword_buff: [
    'moon',
    ['halo', 128, 137, 0.97],
    ['cliff', 121, 183, 1.15],
    ['shield', 124, 127, 0.77],
    ['cleaver', 126, 126, 0.81],
    ut('M7 29L48 109 40 176 74 223 18 179ZM246 28L236 182 181 225 214 175 208 103Z', 'gold'),
  ],
  greatsword_buff: [
    'ember',
    ut('M2 255L41 136 58 175 103 41 92 218ZM188 234L177 147 210 184 237 105 257 239Z'),
    ['halo', 130, 115, 0.95],
    ['flame', 123, 123, 1.03],
    ['cleaver', 126, 148, 0.76],
    ['star', 132, 81, 0.57],
  ],
  greatsword_buff_air: [
    'sky',
    ['wing', 126, 129, 1.02],
    ['cleaver', 128, 124, 0.89],
    ['ring', 128, 188, 0.71, -9],
    ut('M26 93L64 153 126 116 189 150 232 78 203 174 128 147 53 179Z', 'silver'),
  ],
  greatsword_combo_attack_01_all: [
    'blood',
    ut('M30 14L146 246 72 163 95 170ZM72 0L222 235 123 133 145 146Z', 'gold'),
    ['cleaver', 127, 110, 0.97, -34],
    ['cut', 120, 153, 0.91, 73],
    ['cut', 152, 112, 0.81, 68],
  ],
  greatsword_combo_attack_02_all: [
    'sun',
    ['hero', 122, 128, 0.87, -18],
    ['cleaver', 154, 103, 0.78, 15],
    ['crescent', 143, 120, 0.95, -41],
    ut('M22 249Q43 107 165 17Q76 127 58 210L138 122Z'),
  ],
  greatsword_combo_attack_03_all: [
    'ember',
    ['rush', 160, 103, 1, -17],
    ['cut', 114, 80, 0.79, 4],
    ['cleaver', 121, 139, 1.05, 64],
    ['star', 198, 103, 0.49],
    ut('M9 230L103 213 68 199 185 144 119 194 255 180 141 231 158 215Z', 'gold'),
  ],
  greatsword_combo_attack_04_all: [
    'plum',
    ut('M14 198Q87 261 245 165Q131 282 14 198ZM3 65Q130-27 241 74Q133-7 3 65Z'),
    ['ring', 131, 85, 1.02, 13],
    ['cleaver', 122, 132, 0.83, -29],
    ['ring', 113, 163, 0.95, -7],
    ['star', 65, 215, 0.46],
  ],
  greatsword_combo_attack_air_all: [
    'sky',
    ['hero', 92, 124, 0.72, -13],
    ['wing', 103, 117, 0.79, 14],
    ['cut', 138, 103, 0.84, 75],
    ['cut', 121, 158, 0.84, 74],
    ut('M18 246L70 135 80 165 171 43 118 181 100 157ZM182 241L241 129 221 221Z', 'silver'),
  ],
  greatsword_dynamicgreatsword_comboa: [
    'blood',
    ut('M0 223L77 218 43 177 167 215 136 148 251 227 131 249 83 234Z'),
    ['chain', 123, 120, 1.21, 55],
    ['cleaver', 119, 128, 0.92, 116],
    ['impact', 180, 167, 0.62],
  ],
  greatsword_dynamicgreatsword_combob: [
    'sun',
    ['cleaver', 68, 124, 0.71, -21],
    ['cleaver', 192, 124, 0.71, 21],
    ['cleaver', 128, 110, 0.88],
    ['ground', 126, 220, 0.94],
    ut('M75 36L116 103 133 68 144 128 194 76 167 180 105 190Z', 'gold'),
  ],
  greatsword_dynamicgreatsword_comboc: [
    'ember',
    ut('M43 32Q180 61 204 222L174 169 143 162Q149 86 43 32Z'),
    ['rush', 103, 143, 1.24, 49],
    ['hero', 93, 85, 0.64, 26],
    ['cleaver', 155, 126, 0.96, 147],
    ['ground', 164, 215, 0.8],
  ],
}
var O5 = {
    pitch: 0.74,
    edge: 'stone',
    hit: 'hit_boss_heavy',
    swing: 'hero_swing_heavy',
  },
  v0 = {
    impact: yl,
    cuts: ['crescent', 'slash'],
    reach: 0.43,
    weight: 1.37,
    turn: -1.79,
    pitch: 0.19,
    distance: 1.36,
    lead: 0.38,
  },
  W5 = Us(v0, [
    {
      clip: 'greatsword_dynamicgreatsword_skill_a',
      label: 'Heavy cleave',
      style: 'rift',
      hits: [0.735],
      charge: 0.49,
      reaction: {
        lift: 0.42,
        push: 1.26,
      },
      effect: Kt.heavyCleave,
    },
    {
      clip: 'greatsword_dynamicgreatsword_skill_b',
      label: 'Broad swing',
      reaction: {
        lift: 0.23,
        push: 0.76,
      },
      style: 'crescent',
      hits: [0.47],
      view: {
        turn: -1.24,
        pitch: 0.14,
        distance: 1.44,
        lead: 0.38,
      },
      effect: Kt.broadSwing,
    },
    {
      clip: 'greatsword_dynamicgreatsword_skill_c',
      label: 'Overhead crash',
      style: 'storm',
      hits: [0.963],
      charge: 0.666,
      effect: Kt.overheadCrash,
    },
    p0(v0),
    {
      clip: 'greatsword_dynamicgreatsword_skill_e',
      label: 'Sweeping finish',
      style: 'cyclone',
      hits: [0.31, 0.98, 1.65],
      effect: Kt.sweepingFinish,
    },
    {
      clip: 'greatsword_dynamicgreatsword_skill_f',
      label: 'Fourfold rupture',
      style: 'rift',
      hits: [0.485, 0.889, 1.294, 1.693],
      recording: h0,
      ...f0,
      effect: Kt.chainSlam,
    },
    {
      clip: 'greatsword_tornado_attack_sequence',
      label: 'Whirlwind',
      style: 'cyclone',
      hits: [0.397, 0.751, 1.723],
      charge: 0.662,
      effect: Kt.whirlwind,
    },
    {
      clip: 'greatsword_tornado_attack_air_sequence',
      label: 'Meteor fall',
      style: 'nova',
      charge: 0.668,
      ...g0,
      effect: Kt.aerialWhirlwind,
    },
    {
      clip: 'greatsword_dynamicgreatsword_buff',
      label: 'Heavy stance',
      style: 'ward',
      hits: [0.79],
      effect: Kt.heavyStance,
    },
    {
      clip: 'greatsword_buff',
      label: 'Power boost',
      style: 'rally',
      hits: [0.3],
      effect: Kt.powerBoost,
      view: {
        turn: -1.12,
        pitch: 0.16,
        distance: 1.26,
        lead: -0.17,
      },
    },
    {
      clip: 'greatsword_buff_air',
      label: 'Air boost',
      style: 'rally',
      hits: [0.3],
      effect: Kt.airBoost,
      view: {
        turn: -1.27,
        pitch: 0.03,
        distance: 1.45,
        lead: 0.14,
      },
    },
    {
      clip: 'greatsword_combo_attack_01_all',
      label: 'Heavy cuts',
      style: 'crescent',
      hits: [0.383, 0.9, 1.633, 2, 2.283, 2.767],
      effect: Kt.heavyCuts,
    },
    {
      clip: 'greatsword_combo_attack_02_all',
      label: 'Uppercut chain',
      style: 'nova',
      hits: [0.383, 0.9, 1.2, 1.85, 2.917],
      effect: Kt.uppercutChain,
    },
    {
      clip: 'greatsword_combo_attack_03_all',
      label: 'Driving cuts',
      style: 'rift',
      hits: [0.267, 0.883, 1.533, 1.9, 2.183, 2.85],
      effect: Kt.drivingCuts,
    },
    {
      clip: 'greatsword_combo_attack_04_all',
      label: 'Sweeping blows',
      style: 'cyclone',
      hits: [0.267, 1.017, 1.383, 2.217, 2.55, 2.933, 3.283, 3.7, 4.267],
      effect: Kt.sweepingBlows,
    },
    {
      clip: 'greatsword_combo_attack_air_all',
      label: 'Air cuts',
      style: 'storm',
      hits: [0.317, 0.95, 1.733, 2.167, 2.45, 2.833, 3.2],
      effect: Kt.airCuts,
    },
    {
      clip: 'greatsword_dynamicgreatsword_comboa',
      label: 'Crushing chain',
      style: 'flare',
      hits: [0.6, 1.717, 2.567, 3.2],
      reaction: {
        lift: 0.3,
        push: 0.41,
      },
      view: {
        turn: -2.1,
        pitch: 0.16,
        distance: 1.38,
        lead: 0.38,
      },
      effect: Kt.crushingChain,
    },
    {
      clip: 'greatsword_dynamicgreatsword_combob',
      label: 'Heavy barrage',
      style: 'slash',
      hits: [0.6, 1.1, 2.233, 3.067, 3.783, 5.267],
      effect: Kt.heavyBarrage,
    },
    {
      clip: 'greatsword_dynamicgreatsword_comboc',
      label: 'Falling cleave',
      style: 'lance',
      hits: [0.417, 1.15, 1.967],
      reaction: {
        lift: 0.23,
        push: 1.19,
      },
      effect: Kt.fallingCleave,
    },
  ])
var eo = Ho(Ec, 'greatsword_'),
  py = {
    id: 'greatsword',
    name: '大剑',
    speed: 5.4,
    range: 4.2,
    moves: {
      attack: eo('combo_attack_03_all', [29, 29, 29, 30, 31, 53], {
        description: 'Drive forward with repeated cuts and crack the ground on the sixth hit.',
        cooldown: 0,
        steps: [0, 0.6, 1.19, 1.73, 2.5],
        approach: 2.3,
        strafe: 1.7,
        air: eo('combo_attack_air_all', [28, 28, 28, 29, 29, 30, 52], {
          steps: [0, 0.6, 1.32, 1.94, 2.61],
          approach: 3,
          description: 'Chase through a series of airborne cuts and call down lightning on the last.',
        }),
      }),
      arc: eo('dynamicgreatsword_skill_b', [92], {
        approach: 3,
        range: 5.4,
        description: 'Swing forward in a wide arc beyond normal blade reach.',
      }),
      sky: eo('dynamicgreatsword_skill_d', [32, 36, 44, 84], {
        approach: 5.3,
        pursue: 2.7,
        strain: 0.24,
        description: 'Land three cuts and trigger an eruption beneath the last.',
      }),
      lastLight: eo('dynamicgreatsword_skill_e', [39, 43, 75], {
        approach: 3.4,
        range: 5.2,
        description: 'Sweep twice, then raise a whirlwind around you.',
      }),
      undertow: eo('dynamicgreatsword_skill_a', [126], {
        approach: 3.1,
        strain: 0.3,
        description: 'Gather power, then split the ground with a heavy cleave.',
      }),
      ult: eo('dynamicgreatsword_skill_f', [45, 50, 55, 141], {
        description: 'Each slam opens three fissures. The fourth erupts into a crown of molten stone.',
        duration: 2.81,
        air: eo('tornado_attack_air_sequence', [73, 198], {
          duration: 1.86,
          description: 'Draw eight molten stones into orbit and rain them down in waves.',
        }),
      }),
    },
  },
  hy = [
    eo('dynamicgreatsword_skill_c', [154], {
      approach: 3.3,
      strain: 0.29,
      range: 4.7,
      description: 'Raise the blade overhead and call down lightning on impact.',
    }),
    eo('tornado_attack_sequence', [44, 46, 79], {
      range: 5.5,
      strafe: 2.1,
      description: 'Spin into a wide whirlwind while advancing.',
    }),
    eo('combo_attack_01_all', [28, 28, 29, 31, 35, 78], {
      approach: 6.1,
      pursue: 4.1,
      description: 'Pursue the target through six cuts and finish with a wide swing.',
    }),
    eo('combo_attack_02_all', [32, 35, 37, 40, 87], {
      approach: 4,
      pursue: 3.2,
      strain: 0.23,
      description: 'Lift the blade through a chain of cuts and burst outward on the fifth hit.',
    }),
    eo('combo_attack_04_all', [24, 25, 25, 25, 26, 27, 30, 31, 91], {
      approach: 5.4,
      pursue: 3.5,
      range: 5.4,
      role: 'Sweeping combo',
      description: 'Advance through nine broad swings, leaving a whirlwind behind.',
    }),
    eo('dynamicgreatsword_comboa', [43, 49, 51, 107], {
      range: 4.5,
      strain: 0.26,
    }),
    eo('dynamicgreatsword_combob', [41, 42, 44, 46, 50, 118], {
      approach: 5.3,
      pursue: 3.7,
      strain: 0.3,
    }),
    eo('dynamicgreatsword_comboc', [41, 44, 87], {
      approach: 4.2,
      range: 5.7,
      description: 'Follow two advancing cuts with a falling strike that sends force straight ahead.',
    }),
    eo('dynamicgreatsword_buff', [0], {
      support: 'guard',
      description: 'Plant your feet and raise a protective ward.',
    }),
    as(eo),
  ]
var sa = {}
defineGetters(sa, {
  details: () => T0,
  icons: () => I0,
  skills: () => lu,
  voice: () => au,
})
function L1(t, o, s, e = 0) {
  return (n) => {
    let {
        fx: r,
        point: c,
        frame: a,
        velocity: l,
        age: i,
        wind: d,
        forward: p,
        size: h,
        last: u,
        index: f,
        side: m,
        accent: _,
        power: g,
      } = n,
      b = r.v().subVectors(a.tip, a.base).normalize()
    ;(b.dot(p) < 0.44 && b.lerp(p, 0.81).normalize(), b.addScaledVector(v, o).normalize())
    let w = M(i, -d, -0.044, 0.017, 0.177),
      y = r.current.base,
      V = r.current.tip,
      S = u ? t : 1 + (f % 2)
    for (let L = 0; L < S; L++) {
      let Z = i - L * 0.027,
        Q = (L - (S - 1) / 2) / Math.max(1, S - 1),
        j = r
          .v()
          .copy(m)
          .multiplyScalar(Q * 1.71)
      Gt(n, y, V, j, 0.19 * Math.cos(L * 3.14), i + d, d + 0.064, 0.14)
      let P = r.offset(b, m, Q * e).normalize(),
        A = r.offset(c, P, h * s * easeOutCubic(Z / 0.49)),
        F = r.offset(A, P, h * -0.71),
        H = M(Z, 0, 0.068, 0.14, 0.49)
      ;(Bt(n, F, A, 0.097 * h, H, L + i),
        Zt(
          n,
          H * 0.84,
          0.19 * h,
          (G, J, rt) => {
            ;(G.lerpVectors(c, F, rt).addScaledVector(j, Math.sin(Math.PI * rt) * 0.28),
              J.copy(v).addScaledVector(l, -0.42))
          },
          18,
        ),
        r.burst(A, Z - 0.27, _, 12, 3.17, {
          axis: P,
          spread: 0.47,
          life: 0.38,
          seed: L * 7,
        }))
    }
    r.light.line(y, V, 0.084, _, 0.63 * w * g)
  }
}
function Ge(t, o, s, e = !1) {
  return (n) => {
    let {
      fx: r,
      point: c,
      age: a,
      wind: l,
      ground: i,
      last: d,
      tint: p,
      power: h,
      index: u,
      forward: f,
      side: m,
    } = n
    if ((qe(n, 2, 0.78, 0.47, 0.28), !!d))
      for (let _ = 0; _ < t; _++) {
        let g = (TAU * _) / t,
          b = Qo(r, g),
          w = r.offset(i, b, s),
          y = a - _ * 0.049,
          V = o * (1 - k(y, -0.27, 0.036)),
          S = r.offset(w, v, V).addScaledVector(b, V * 0.17),
          L = r.offset(S, v, 0.95).addScaledVector(b, 0.16),
          Z = M(y, -l, -0.19, 0.134, 0.62)
        ;(Bt(n, L, S, 0.101, Z, a + u),
          Gt(n, c, w, b, 0.67, y, 0.48, 0.19),
          Ko(n, w, r.offset(w, f, 1.32), m, y, 0.032, 0.21, 0.71),
          e ? d1(n, w, y, o, 1.13, _ % 2 ? -1 : 1) : r.light.disc(w, 0.61, p, Z * h * 0.46))
      }
  }
}
function dn(t, o, s, e) {
  return (n) => {
    let {
        fx: r,
        frame: c,
        age: a,
        time: l,
        side: i,
        velocity: d,
        tint: p,
        accent: h,
        hand: u,
        size: f,
        power: m,
        phase: _,
        last: g,
        wind: b,
      } = n,
      w = r.v().copy(i).multiplyScalar(Math.cos(o)).addScaledVector(v, Math.sin(o)),
      y = g ? t : 2
    for (let V = 0; V < y; V++) {
      let S = a - 0.036 * V,
        L = V / y,
        Z = M(S, -b, -0.046, 0.11, 0.59)
      if (!Z) continue
      let Q = r.at(Math.min(r.t, l + 0.1) - 0.051 * V),
        j = r.v().lerpVectors(Q.base, c.tip, _ * 0.67),
        P = L * TAU + u * (_ * 2.37 + S),
        A = r.v().copy(w).multiplyScalar(Math.cos(P)).addScaledVector(c.forward, Math.sin(P)),
        F = r.offset(j, A, s * f * _).addScaledVector(v, e * _ * L),
        H = r.v().lerpVectors(Q.tip, F, k(S, -0.064, 0.31)),
        G = r.v().lerpVectors(j, H, 0.59)
      ;(Bt(n, G, H, f * 0.08, Z, P),
        r.light.line(j, H, 0.029, V % 2 ? p : h, 0.82 * m * Z),
        g && Gt(n, H, r.offset(H, d, 0.88), A, -0.39, S - 0.13, 0.52, 0.16))
    }
  }
}
function Yc(t) {
  return (o) => {
    let { fx: s, age: e, frame: n, power: r, tint: c } = o
    for (let a = 0; a < 5; a++) {
      let l = 1.2 - 0.19 * a,
        i = M(e, -0.48, -0.07, 0.37, 0.98)
      Zt(o, i, 0.41 * i, (d, p, h) => {
        ;(d.copy(s.current.tip).addScaledVector(n.forward, -h * l * 1.72),
          (d.y += t * (Math.sin(h * 5 + e * 5) * 0.26 - h * 0.31 * a)),
          p.copy(v).multiplyScalar(t))
      })
    }
    s.illuminate(s.current.tip, c, 1.71 * r * M(e, -0.37, 0, 0.34, 0.82))
  }
}
var E5 = [
    [-0.93, 0],
    [-0.72, 0.12, 1.4],
    [-0.58, 0.08],
    [-0.46, 0.18, 1],
    [0, 0],
  ],
  Y5 = [
    [-2.37, 0],
    [-2.18, 0.076, 0.91],
    [-2.05, 0],
  ],
  y0 = [0.45, 0.94, 1]
function pn(t, o, s, e, n, r) {
  let { fx: c, tint: a, accent: l, power: i } = t,
    d = r * i
  if (d < 0.005) return
  let p = c.offset(o, s, -2.22 * e)
  ;(c.light.line(p, o, 0.067 * e, a, 0.87 * d),
    c.line(p, o, 0.012 * e, y0, d * 1.61),
    xs(c, o, s, E5, 4, e, n, a, l, d),
    c.reduced || xs(c, o, s, Y5, 4, e, n, a, l, d * 0.89),
    c.glint(c.offset(o, s, -0.71 * e), 0.14 * e, l, d))
}
function K5(t, o, s, e) {
  let { fx: n, tint: r, accent: c, power: a } = t,
    l = M(s, -0.19, -0.03, 0.043, 0.39),
    i = n.offset(o, v, 0.17 + easeOutCubic(s / 0.25) * 2.71)
  ;(n.light.line(o, i, 0.19, r, a * l, vt.shaft, 0, 1),
    n.wave(o, s, 1.16, 0.53, r, 0.83 * a),
    n.burst(o, s, c, 16, 5.4, {
      axis: e,
      lift: 0.81,
      life: 0.64,
    }))
}
function M0(t, o, s) {
  let e = Yo(t, s),
    { age: n, ground: r, tint: c, accent: a, power: l } = e,
    i = M(n, -1.17, -0.48, 0.23, 0.96),
    d = k(n, -0.46, 0),
    p = k(n, -1.09, -0.54),
    h = (2.49 - 1.04 * d) * p + 0.91 * easeOutCubic(n / 0.54)
  t.veil.disc(r, h, c, i * l * 0.72, T.seal, n * 0.43)
  let u = t.at(s.hits[0]).tip,
    f = t.v().lerpVectors(u, r, k(n, -0.92, -0.09))
  for (let g = 0; g < 3; g++)
    Ft(e, f, v, M(n, -1.05, -0.68, -0.28, 0.11), (g * TAU) / 3 + n * 5, 3.78, 1.01, 0.11, h * 0.87, 0.16)
  for (let g = 0; g < 8; g += t.reduced ? 2 : 1) {
    let b = n - 0.032 * (g % 4),
      w = M(b, -0.89, -0.61, 0.38, 0.92)
    if (!w) continue
    let y = (g * TAU) / 8 + 0.73 * k(b, -0.86, -0.34),
      V = Qo(t, y),
      S = t.offset(V, v, 0.48 + k(b, -0.42, 0) * 0.81).normalize(),
      L = t.offset(r, V, 1.09),
      Z = k(b, -0.31, 0.035),
      Q = (0.42 + 0.79 * Z) * w,
      j = t.offset(L, S, 0.11 + 2.25 * Q).addScaledVector(V, 1.51 * (1 - Z))
    ;(pn(e, j, S, Q, y + b, w), t.reduced || K5(e, L, b, V))
  }
  let m = M(n, -0.063, 0.077, 0.21, 0.71),
    _ = t.offset(r, v, 4.31 * easeOutCubic(n / 0.31))
  ;(pn(e, _, v, 1.77 * easeOutCubic(n / 0.32), n * 3.1, m),
    t.light.line(r, _, 0.62, c, l * m, vt.shaft, 0, 1),
    t.burst(r, n, a, 86, 7.3, {
      axis: v,
      spread: 0.81,
      life: 0.91,
      gravity: 3.42,
    }),
    t.wave(r, n, 3.72, 0.73, y0, l),
    t.mist(r, n, 2.16, c, 11))
}
function At(t, o, s = 0, e = 0) {
  return (n) => {
    let {
        fx: r,
        frame: c,
        forward: a,
        side: l,
        point: i,
        size: d,
        age: p,
        index: h,
        accent: u,
        power: f,
      } = n,
      m = r.v().subVectors(c.tip, c.base).normalize()
    ;(m.dot(a) < 0.57 && m.copy(a), m.addScaledVector(v, e).normalize())
    let _ = r.v().crossVectors(m, l).normalize()
    for (let g = 0; g < t; g++) {
      let b = p - g * 0.032,
        w = M(b, -0.08, 0.022, 0.122, 0.49)
      if (!w) continue
      let y = (TAU * g) / t + h * 1.17 + 0.53,
        V = r.v().copy(l).multiplyScalar(Math.cos(y)).addScaledVector(_, Math.sin(y)),
        S = t === 1 ? 0 : 0.33 * d,
        L = r.offset(i, V, S),
        Z = easeOutCubic((b + 0.05) / 0.52),
        Q = r.offset(L, m, o * Z * d).addScaledVector(V, s * Z * d),
        j = r.offset(Q, m, -d * (0.48 + 0.2 * Z)),
        P = r.offset(L, m, d * (Z * 0.83 - 1.03))
      ;(r.light.line(P, j, 0.028 * d, u, w * f * 1.14), Bt(n, j, Q, 0.109 * d, w, y + Z * 2))
    }
  }
}
function no(t, o, s, e = 0) {
  return (n) => {
    let { fx: r, point: c, age: a, side: l, forward: i, size: d, hand: p, phase: h } = n,
      u = M(a, -0.225, -0.02, 0.113, 0.61)
    if (!u) return
    let f = r.offset(i, v, e).normalize(),
      m = r.v().crossVectors(f, l),
      _ = r.offset(c, f, d * h * s),
      g = o * d * (0.33 + k(a, 0, -0.26) * 0.71 + h)
    for (let b = 0; b < t; b++) {
      let w = (b * TAU) / t + p * (1.38 * h + a),
        y = r.v().copy(l).multiplyScalar(Math.cos(w)).addScaledVector(m, Math.sin(w)),
        V = r.offset(_, y, g),
        S = r.offset(_, y, g * 0.64).addScaledVector(f, 0.32 * d)
      ;(Bt(n, V, S, d * 0.066, u, a * 3),
        r.reduced || r.arc(_, f, g * 0.87, w + 0.074, TAU / t - 0.148, 0.021 * d, n.tint, u * n.power, 14))
    }
  }
}
function ro(t, o, s) {
  return (e) => {
    let { fx: n, side: r, age: c, forward: a, point: l, size: i, hand: d, phase: p } = e,
      h = n.v().copy(r).multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t)),
      u = n.v().crossVectors(h, a),
      f = M(c, -0.1, 0.018, 0.113, 0.58)
    for (let m of [-1, 1])
      Zt(e, f, 0.146 * i, (_, g, b) => {
        let w = (b - 0.5) * 2.58,
          y = i * (0.36 + p)
        ;(_.copy(l)
          .addScaledVector(h, s * y * d * Math.sin(w))
          .addScaledVector(a, o * y * (Math.cos(w) - 0.59))
          .addScaledVector(u, m * 0.18 * Math.sin(Math.PI * b) * i),
          g.copy(a).multiplyScalar(-1).addScaledVector(u, -m))
      })
  }
}
function k0(t, o, s = !1) {
  return (e) => {
    let { fx: n, age: r, point: c, size: a, tint: l, power: i } = e
    for (let d = 0; d < t; d += n.reduced ? 2 : 1) {
      let p = r - d * 0.034,
        h = M(p, -0.24, -0.074, 0.085, 0.54)
      if (!h) continue
      let u = (d * TAU) / t,
        f = n.v(Math.cos(u), 0, Math.sin(u)),
        m = n.offset(n.floor(c), f, o * a),
        _ = n.offset(m, v, (1 - k(p, -0.26, 0)) * 2.74),
        g = n.offset(v, f, s ? 0.51 : -0.21),
        b = n.offset(_, g, 1.78 * a)
      ;(Bt(e, n.offset(_, g, 0.59 * a), _, 0.134 * a, h, p * 7),
        n.light.line(b, _, 0.056 * a, l, h * i),
        n.wave(m, p, 0.97 * a, 0.53, l, i * 0.81))
    }
  }
}
function lo(t, o) {
  return (s) => {
    let { fx: e, point: n, forward: r, age: c, size: a, phase: l, hand: i } = s,
      d = M(c, -0.18, 0.023, 0.11, 0.65),
      p = e.offset(v, r, o).normalize()
    for (let h = 0; h < 3; h++) {
      let u = (h * TAU) / 3 + i * l * 5,
        f = t * a * (0.4 + l * 0.72)
      Ft(s, n, p, d, u, i * 3.8, 0.38, f * 0.29, f, a * 0.21)
    }
  }
}
function J5(t) {
  let { fx: o, age: s, frame: e, accent: n, power: r } = t,
    c = o.offset(e.root, v, 0.54),
    a = o.v().subVectors(c, o.light.eye).normalize()
  c.addScaledVector(a, 0.62)
  for (let l = -3; l <= 3; l++) {
    let i = s - Math.abs(l) * 0.037,
      d = M(i, -0.37, -0.027, 0.46, 0.95),
      p = k(i, -0.26, 0.093),
      h = k(i, 0.38, 0.96),
      u = l * (0.064 + 0.324 * p - 0.27 * h),
      f = o
        .v()
        .copy(v)
        .multiplyScalar(Math.cos(u))
        .addScaledVector(o.light.right, Math.sin(u))
        .addScaledVector(a, 0.097 * l * l)
        .normalize(),
      m = 1.34 + p * (1.28 - 0.083 * Math.abs(l)) - h * 1.06,
      _ = o.offset(c, f, m).lerp(o.current.tip, h)
    ;(pn(t, _, f, m * 0.41, s * 2 + l, d * 1.24),
      o.glint(_, 0.26, n, d * r * M(i, -0.03, 0.063, 0.144, 0.41)))
  }
}
function X5(t) {
  let { fx: o, age: s, frame: e, tint: n, power: r } = t,
    c = k(s, -0.26, 0.08),
    a = k(s, 0.29, 1.08),
    l = M(s, -0.42, -0.059, 0.46, 1.03),
    i = s * (o.reduced ? 2 : 9),
    d = o.offset(o.light.right, v, -1.44).normalize(),
    p = o.offset(e.root, v, 1.18 - 0.92 * c - 0.71 * a).addScaledVector(o.light.right, 1.13 + 0.21 * a),
    h = 0.76 + 0.54 * c
  pn(t, p, d, h, i, l * 1.49)
  for (let u of [-1, 1]) {
    let f = i + u * 1.57
    ;(Ft(t, p, d, l, f, 12.9, -1.87 * h, 0.021, 0.69 * c, 0.31),
      o.reduced || Ft(t, p, d, l * 0.63, f + 0.32, 11.6, -1.76 * h, 0.073, 0.83 * c, 0.13))
  }
  ;(o.glint(p, 0.39, n, r * l),
    o.burst(p, s - 0.35, n, 25, 3.76, {
      axis: d,
      spread: 0.55,
      gravity: 2.1,
      life: 0.54,
    }))
}
var hn = [0.031, 0.167, 1],
  un = [0.221, 0.069, 1],
  gr = [0.027, 0.55, 0.81],
  Kc = [0.056, 0.88, 1],
  fn = [0.74, 0.94, 1],
  Jc = [1, 0.61, 0.137],
  Xc = [0.81, 0.47, 1],
  V0 = {
    spear_skill_01_sequence: Zo(
      B(
        hn,
        Kc,
        L1(5, 0.047, 2.26, 0.17),
        ro(0.38, 1.15, 1.24),
        no(5, 0.47, 1.02),
        lo(0.93, 0.36),
        lo(1.28, 0.01),
        no(7, 0.61, 1.89),
      ),
      3,
      7.24,
      0.64,
    ),
    spear_skill_03: B(
      gr,
      fn,
      Ge(5, 1.78, 1.52),
      At(2, 1.03, 0.41, 0.5),
      lo(1.21, 1.73),
      ro(1.47, 1.15, 1.31),
    ),
    spear_skill_04_sequence: Zo(
      B(
        un,
        Kc,
        dn(8, 0.16, 1.94, 0.72),
        lo(0.78, 0.65),
        ro(0.37, 1, 1.16),
        lo(1, -0.31),
        ro(-0.29, 1.16, 1.42),
        K(lo(1.69, 0.14), no(6, 0.84, 0.32)),
      ),
      2,
      -6.37,
      0.82,
    ),
    spear_skill_05_sequence: Zo(
      B(hn, fn, Ge(3, 3.98, 0.87, !0), At(1, 1), no(4, 0.45, 0.6), K(At(4, 1.52, -0.29), k0(3, 0.64))),
      4,
      3.82,
      0.56,
    ),
    spear_ultimate_attack_all: B(
      un,
      Jc,
      Ge(8, 1.82, 2.19),
      K(no(5, 0.83, 1.23), At(1, 2.15)),
      no(9, 1.04, 0.52, 0.43),
    ),
    spear_buff: B(hn, Jc, Yc(1), J5),
    spear_buff_air: B(un, fn, Yc(-1), X5),
    spear_combo_attack_01_all: B(
      hn,
      Xc,
      L1(2, 0, 3.06, 0.08),
      At(1, 1.02),
      At(2, 1.18),
      no(3, 0.43, 0.52),
      At(2, 1.38, -0.19),
      no(5, 0.51, 0.87),
      At(3, 1.59, -0.17),
      no(7, 0.72, 2.27),
    ),
    spear_combo_attack_02_all: B(
      gr,
      Kc,
      L1(7, 0.07, 1.87, 2.01),
      At(1, 0.96),
      ro(0.16, 1, 1),
      At(2, 1.18),
      ro(-0.49, 1, 1.12),
      no(4, 0.47, 0.78),
      At(2, 1.46, 0.22),
      ro(0.59, 1.26, 1.41),
      ro(0.03, 1.53, 1.52),
    ),
    spear_combo_attack_03_all: B(
      un,
      Xc,
      Ge(4, 3.22, 1.44, !0),
      no(3, 0.43, 0.17),
      At(1, 1.19),
      ro(0.76, 1.13, 1),
      At(2, 1.28, 0.17, 0.41),
      lo(1.26, 1.41),
      no(5, 0.7, 0.91, -0.69),
      ro(-1.27, 0.73, 1.51),
    ),
    spear_combo_attack_04_all: B(
      gr,
      Xc,
      dn(6, -0.36, 1.76, 1.59),
      lo(0.78, -0.57),
      ro(-0.4, 0.87, 1.1),
      lo(0.9, 0.51),
      ro(0.4, 1.16, 1.21),
      lo(1.16, -0.25),
      ro(-0.2, 1, 1.32),
      lo(1.4, 0.1),
      K(lo(1.78, -0.11), k0(4, 1.51)),
    ),
    spear_combo_attack_05_all: B(
      [0.059, 0.31, 0.87],
      Jc,
      dn(9, 0.06, 1.9, 0.36),
      At(1, 1.1),
      no(3, 0.49, 0.56),
      At(2, 1.28),
      no(5, 0.68, 1.06),
      K(At(6, 1.38, 1.21), no(8, 0.92, 1.3)),
    ),
    spear_combo_attack_air_all: B(
      hn,
      [0.43, 1, 0.66],
      Ge(6, 2.71, 1.26),
      At(1, 1.26, 0, 0.39),
      ro(0.63, 1, 1.15),
      no(4, 0.56, 0.93),
      At(3, 1.46, 0.24, -0.46),
      lo(1.37, 0.13),
    ),
    spear_coolspear_comboa: B(
      gr,
      [0.71, 1, 0.62],
      L1(1, 0.02, 1.83),
      At(1, 0.82),
      no(3, 0.4, 0.59),
      At(2, 1.05),
      At(3, 1.52, -0.16),
    ),
    spear_coolspear_combob: B(
      [0.17, 0.29, 1],
      fn,
      L1(3, 0.64, 1.35, 1.1),
      ro(0.72, 0.94, 0.71),
      At(1, 1.05, 0, 0.43),
      no(4, 0.49, 0.81, 0.67),
      lo(1.09, 1.72),
      ro(0.12, 1.49, 1.63),
    ),
    spear_coolspear_comboc: B(
      un,
      [0.24, 0.95, 0.76],
      Ge(2, 4.11, 1.04, !0),
      lo(0.9, 0.44),
      ro(-0.35, 1, 1.43),
      lo(1.3, -0.47),
    ),
    spear_coolspear_combod: B(
      [0.03, 0.42, 1],
      fn,
      dn(5, 0.72, 1.43, 0.04),
      At(2, 0.88),
      At(3, 1.01, -0.14),
      At(4, 1.14, -0.31),
      K(lo(1.31, -0.12), ro(-0.28, 1.12, 1.51)),
    ),
  }
var Z1 = [0.035, 0.21, 1],
  Fs = [0.14, 0.91, 1],
  mn = [0.79, 0.96, 1],
  z1 = 0.5,
  pe = 1.617,
  $c = {
    turn: -3.61,
    pitch: 0.151,
    distance: 1.32,
    lead: 0.85,
  },
  z0 = {
    clip: 'spear_skill_01_sequence',
    label: 'Driving thrusts',
    style: 'lance',
    hits: [0.493, 1.014, 1.569, 1.86, 2.39],
    charge: 0.81,
    view: $c,
    focus(t) {
      let o = M(t, 1.04, 1.695, 2.24, 2.94)
      return {
        distance: $c.distance + o * 0.43,
        lead: $c.lead + o * 1.96,
      }
    },
  }
function $5() {
  let t = createActor(110, 'hero', -0.29, 5.29, Math.PI)
  return (o) => {
    let s = o.clock,
      e = M(s, z1, 0.63, 0.68, 1.12),
      n = M(s, pe, 1.8, 1.86, 2.37)
    ;((t.z = 5.29 + 0.48 * e - 0.77 * n),
      (t.y = 0.14 * e + 0.25 * n),
      (t.opacity = 0.36 * M(s, 0.01, 0.31, 2.02, 2.49)),
      setClip(t, 'hit_combat_f', Math.max(0, s - (s < pe ? z1 : pe))),
      (o.actors[1] = t))
  }
}
function S0(t, o, s, e) {
  let n = t.floor(o),
    r = e ? Fs : Z1,
    c = e ? -1 : 1,
    a = t.v(0, 0, c),
    l = M(s, -0.14, 0.014, 0.087, 0.498)
  if (!l) return
  let i = 0.29 + k(s, -0.074, 0.43) * (e ? 1.41 : 1)
  if (
    (t.veil.plane(o, t.v(1, 0, 0), v, i, i, r, l * 1.64, T.surge, s * c),
    t.flash(o, s, e ? 1.07 : 0.84, mn),
    t.wave(n, s, e ? 2.08 : 1.38, 0.49, Fs),
    t.burst(o, s, Fs, 86, 8.2, {
      axis: a,
      lift: 0.04,
      life: 0.48,
      spread: 1.03,
    }),
    t.burst(o, s, mn, 37, 13, {
      axis: a,
      lift: 0.13,
      life: 0.45,
      spread: 0.44,
    }),
    t.mist(n, s * 2.4, 1.55, Z1),
    !t.reduced)
  )
    for (let d = 0; d < 3; d++) {
      let p = (TAU * d) / 3 + c * s * 5
      t.arc(o, a, i * 0.83, p, 1.86, 0.031, mn, l)
    }
}
function L0(t, o, s, e) {
  if (!e) return
  let n = t.v(-0.27, s > 0 ? 1 : 0.5, s > 0 ? 1.86 : 7.15),
    r = t.v(-0.28, s > 0 ? 0.9 : 0.63, s > 0 ? 7.15 : 1.86),
    c = t.v().lerpVectors(n, r, o)
  if ((t.light.line(n, c, 0.15, Z1, 0.63 * e), t.light.line(n, c, 0.024, mn, 1.72 * e), !t.reduced))
    for (let a = 0; a < 3; a++) {
      let l, i
      for (let d = 0; d <= 52; d++) {
        let p = d / 52,
          h = (a * TAU) / 3 + s * (p * 9.3 - t.t * 16.2),
          u = Math.sin(Math.PI * p) * (0.16 + p * 0.28),
          f = t.v(Math.cos(h), Math.sin(h), 0),
          m = t.v().lerpVectors(n, c, p).addScaledVector(f, u),
          _ = t.offset(m, f, -0.21 * u)
        ;(d && t.veil.quad(l, m, _, i, a ? Z1 : Fs, e, T.silk, (d - 1) / 52, p), (l = m), (i = _))
      }
    }
}
function N5(t) {
  let { t: o, current: s } = t,
    e = t.v(-0.29, 0.94, 5.29),
    n = t.floor(e),
    r = M(o, 0.087, z1, pe, 2.16),
    c = M(o, 0.348, 0.545, 1.56, 1.881),
    a = t.v(-0.29, 0.84, 7.15),
    l = M(o, 0.05, 0.339, 0.455, 0.518) + M(o, 1.59, 1.693, 1.75, 2.25)
  if (
    (t.glint(s.tip, 0.25, Fs, l),
    t.illuminate(s.tip, Z1, l * 1.94),
    t.veil.disc(n, 1.07, Fs, r * 0.69, T.seal, o * 0.57),
    c)
  ) {
    let d = 1.27 * Math.sqrt(c),
      p = t.v(0, 0, 1),
      h = t.v(1, 0, 0)
    t.veil.plane(a, h, v, d, d, Z1, c, T.seal, -o * 1.19)
    for (let u of [-1, 1]) {
      let f = t.offset(a, p, u * 0.09)
      t.arc(f, p, d * 0.86, o * 6 + u * 1.57, 2.64, 0.025, Fs, c)
    }
  }
  ;(L0(t, k(o, 0.451, 0.521), 1, M(o, 0.426, 0.5, 0.545, 0.812)),
    L0(t, k(o, 1.58, 1.65), -1, M(o, 1.574, 1.625, 1.688, 1.972)))
  let i = {
    fx: t,
    tint: Fs,
    accent: mn,
    size: 0.91,
    power: t.reduced ? 0.31 : 0.81,
  }
  for (let d of [-1, 1]) {
    let p = t.v(d * 0.68, 0, 0.48)
    ;(Gt(i, e, a, p, 0.53, o - z1, 0.54, 0.17),
      Gt(i, a, e, p, 0.31, o - pe + 0.25, 0.48, 0.23),
      Gt(i, e, s.tip, p, 0.71, o - pe, 0.51, 0.12))
  }
  ;(S0(t, e, o - z1, !1),
    S0(t, t.offset(e, v, -0.37), o - pe, !0),
    t.trail(1.694, 1.87, 0.176, 0.31, Fs, 0.66))
}
var Z0 = {
  clip: 'spear_skill_02',
  label: 'Returning spear',
  style: 'lance',
  hits: [0.447, 1.355],
  contacts: [z1, pe],
  pauses: [1.305],
  view: {
    turn: -3.265,
    pitch: 0.19,
    distance: 1.57,
    lead: 2.47,
  },
  spawnTargets: $5,
  draw: N5,
}
var he = [0.28, 0.451, 0.586, 0.72],
  $o = 1.177,
  Nc = [he[0], $o],
  br = [...he, $o],
  xc = [1, -1],
  Ds = [1, 0.55, 0.114],
  Hs = [1, 0.93, 0.74],
  No = [0.13, 0.88, 1],
  q0 = [0.04, 0.29, 1],
  ta = 0.039,
  wr = 0.415,
  j0 = 1.06
function x5(t) {
  let o = br.map((r) => t.sample(r).tip),
    s = [1.5, 1.63, 1.04, 1.37, o.at(-1).y],
    e = o.at(-1),
    n = xc.map((r, c) => createActor(112 + c, 'hero', r * e.x, e.z, Math.PI))
  return (r, c) => {
    let a = r.clock,
      l = c ? 0.33 : 1,
      i = he.findLastIndex((p) => a >= p),
      d = clampRef((a - $o) / wr)
    r.actors.length = 1
    for (let p = 0; p < n.length; p++) {
      let h = n[p],
        u = xc[p],
        f = a - (p || a >= $o ? $o : he[Math.max(i, 0)]),
        m = M(f, 0, 0.051, 0.068, 0.163) * l
      if (((h.opacity = 0.38 * M(a, p ? 0.718 : 0, p ? 0.964 : 0.144, 1.736, 1.976)), !!h.opacity)) {
        if (!p && a < $o) {
          let _ = Math.max(i, 0),
            g = i + 1,
            b = i < 0 ? 0 : k(a, br[_], br[g]),
            w = lerp(o[_].y - s[_], o[g].y - s[g], b)
          ;((h.x = lerp(o[_].x, o[g].x, b)),
            (h.y = w * k(a, 0, Nc[0]) + Math.sin(b * Math.PI) * l * (g === he.length ? 0.43 : 0.074)),
            (h.z = lerp(o[_].z, o[g].z, b) + 0.079 * m * (1 - b)))
        } else {
          let _ = l * easeOutCubic(d)
          ;((h.x = u * (e.x + j0 * _)), (h.y = 4 * d * (1 - d) * l * 0.68), (h.z = e.z + 0.53 * _))
        }
        ;((h.yaw = Math.PI + 0.4 * u * (p ? 1 : k(a, he.at(-1), $o))),
          (h.flash = 0.55 * m),
          f < 0 ? setClip(h, 'idle_combat', a, !0) : setClip(h, 'hit_combat_f', f),
          r.actors.push(h))
      }
    }
  }
}
function tu(t) {
  let o = k(t, 0.118, 0.391),
    s = M(t, 0.161, 0.744, 1.04, 1.53),
    e = k(t, 0.816, 1.449)
  return {
    center: {
      x: -0.61 * s - 0.127 * e,
      y: 1.87 + 0.55 * s - 0.16 * e - 0.21 * k(t, 1.48, 1.88),
      z: -1.41 + 1.487 * o + 3.24 * e,
    },
    distance: 1.45 + 0.41 * s + 0.32 * e,
  }
}
function oa(t, o, s, e, n, r, c, a, l) {
  if (c < 0.004) return
  let i = t.v().subVectors(s, o),
    d = t.v(-i.y, i.x, 0.25 * i.y).normalize(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v()
  for (let m = 0; m <= l; m++) {
    let _ = m / l,
      g = 4 * _ * (1 - _),
      b = n * g * (1.49 - _)
    ;(u
      .copy(o)
      .addScaledVector(i, _)
      .addScaledVector(d, g * e - b),
      (u.z += 0.58 * n * g),
      f.copy(u).addScaledVector(d, 2 * b),
      m && t.veil.quad(p, u, f, h, r, c, T.feather, (m - 1) / l, _, a),
      p.copy(u),
      h.copy(f))
  }
}
function ou(t, o, s, e, n) {
  let r = t.v().subVectors(o, s).normalize(),
    c = t.v(-r.y, r.x, 0.26 * r.y).normalize(),
    a = t.v().crossVectors(r, c).normalize(),
    l = t.offset(s, r, 0.47 * e),
    i = t.offset(s, r, 0.32 * e),
    d = t.v(),
    p = t.v()
  for (let h = 0; h <= 4; h++) {
    let u = h % 2 ? a : c
    ;(p.copy(i).addScaledVector(u, (h % 2 ? 0.054 : 0.113) * (h % 4 < 2 ? e : -e)),
      h && (t.veil.quad(s, d, l, p, Ds, n, T.gilt, 0, 1, h), t.line(s, p, 0.012 * e, Hs, n)),
      d.copy(p))
  }
  ;(t.line(l, o, 0.032 * e, No, n * 0.61), t.glint(l, 0.082 * e, Hs, n))
}
function su(t, o, s, e) {
  if (t.reduced || !e) return
  let n = t.t,
    r = 0.41 + 0.59 * k(n, 0.19, 0.612),
    c = k(n, 0.833, 1.086),
    a = t.offset(o, v, r * (0.88 + 0.31 * c))
  ;((a.x += s * r * (1.18 - 0.52 * c)), (a.z += 0.34 * s - 0.5 * c))
  for (let l = 0; l < 7; l++) {
    let i = l / 6,
      d = t.v().lerpVectors(o, a, 0.08 + 0.78 * i),
      p = t.offset(d, v, r * (i * 0.76 - 0.58 + c))
    ;((p.x += s * r * (0.77 + i * 0.42 - 0.46 * c)),
      (p.z += 0.25 * s - 0.19),
      oa(t, d, p, s * 0.11 * r, 0.145 * r, l % 3 ? No : Hs, e * 0.94, n * 2 - i, 12))
  }
  ;(ct(t, Ds, e, 0.085, (l, i) => {
    ;(l.lerpVectors(o, a, i), (l.y += 0.22 * Math.sin(i * Math.PI)))
  }),
    t.glint(a, 0.153, Hs, e))
}
function Q0(t, o, s, e, n, r) {
  ;(t.lerpVectors(o, s, r * r * (3 - 2 * r)), (t.y = (1 - r) ** 3 * o.y + 3 * r * (1 - r) * e + r ** 3 * n))
}
function eu(t, o, s, e, n) {
  let r = e / 5,
    c = 0.902 + 0.021 * e,
    a = $o + e * 0.032,
    l = t.t - a,
    i = k(t.t, 0.093 + 0.029 * e, 0.38 + 0.061 * e),
    d = n * i * k(l, 0.463, 0.137)
  if (d < 0.004) return
  let p = Math.min(t.t, c),
    h = t.point(p, 'chest'),
    u = k(p, 0.57, 0.91),
    f = 0.32 + 0.68 * i,
    m = 0.25 * s * Math.sin(8 * p - r) * (1 - u),
    _ = t.offset(h, v, f * (0.91 * r - 0.14 + 0.19 * u + r * m))
  ;((_.x += s * (0.24 + 0.78 * r) * f), (_.z += 0.23 * s * r - 0.24))
  let g = (1.54 + 2.53 * r - 0.81 * r * r) * f,
    b = t.offset(h, v, f * (-1.08 + 2.71 * r * r + 0.38 * u + m))
  ;((b.x += s * g), (b.z += g * s * 0.316 - 0.94 + 0.51 * r - 0.46 * (1 - i)))
  let w = t.v().copy(b),
    y = t.v(s * (o.x + 1.65 * r), 0.043, o.z + 0.55 * s * r - 0.48 * r * r),
    V = k(t.t, c - 0.048, c + 0.194),
    S = clampRef((t.t - c) / (a - c)),
    L = 4.32 + 0.76 * r,
    Z = clampRef(l / ta)
  Q0(b, w, y, L, lerp(o.y, y.y, Z), S)
  let Q = (1.79 + 0.38 * r) * (0.63 + 0.37 * k(l, -0.097, 0.04) - 0.76 * k(l, 0.137, 0.463)),
    j = t.offset(b, v, Q)
  ;((j.x += s * (0.19 + 0.23 * r)), (j.z -= 0.27), _.lerp(j, V))
  let P = e % 2 ? No : q0,
    A = k(p, 0.36, 0.91) * 1.74 - 0.46 * r - 0.08,
    F = s * (0.28 - 0.48 * r) * f * (1 - V)
  if (
    (oa(t, _, b, F, f * (0.274 - 0.171 * V), P, d * 1.11, A, t.reduced ? 10 : 20),
    ou(t, _, b, f * (1 - 0.47 * k(l, 0.12, 0.43)), d),
    t.reduced)
  )
    return
  let H = M(t.t, c, c + 0.138, a + 0.02, a + 0.149)
  if (H) {
    let rt = k(l, -0.193, 0.149)
    ct(
      t,
      e % 2 ? No : Ds,
      d * H,
      0.117,
      (Pt, It) => {
        let qt = S * (rt + (1 - rt) * It)
        Q0(Pt, w, y, L, o.y, qt)
      },
      18,
    )
  }
  let G = l - ta
  if (G < 0) return
  let J = t.v(s, 0.41, -r)
  ;(t.glint(y, 0.32, Hs, d * k(G, 0.21, 0)),
    t.wave(y, G, 0.82 + 0.39 * r, 0.35, P, 0.92),
    t.burst(y, G, Ds, 17, 5.5, {
      axis: J,
      lift: 0.61,
      life: 0.47,
      seed: e * 111 + s,
    }))
}
function nu(t, o, s, e) {
  let n = t.t - o
  if (n < -0.11 || n > 0.295) return
  let { tip: r, base: c } = t.at(o),
    a = t.v().subVectors(r, c).normalize(),
    l = s % 2 ? Ds : No,
    i = M(n, -0.094, -0.018, 0.026, 0.167)
  if (
    (t.glint(t.current.tip, 0.19, l, e * i),
    t.flash(r, n * 1.34, 0.56, l),
    t.burst(r, n, l, 27, 7.2, {
      axis: a,
      spread: 0.62,
      life: 0.29,
      seed: s * 71,
    }),
    !i || t.reduced)
  )
    return
  let d = t.offset(r, a, -1.71),
    p = t.offset(r, a, 0.75 * easeOutCubic((n + 0.022) / 0.18))
  ;(t.line(d, p, 0.047, Hs, 0.81 * i),
    t.arc(r, a, 0.13 + 0.38 * easeOutCubic((n + 0.074) / 0.226), s + 4 * n, 5.63, 0.024, l, i))
}
function ru(t, o, s, e, n) {
  let r = t.v(o.x * s, o.y, o.z)
  t.flash(r, e, 0.97, Hs)
  let c = t.floor(r, 0.041),
    a = e - ta,
    l = t.v(s, 0.51, 0.28)
  if (
    (t.burst(r, e, No, 31, 6.2, {
      axis: l,
      lift: 0.61,
      life: 0.49,
      seed: s * 70,
    }),
    a < 0)
  )
    return
  ;(t.wave(c, a, 2.46, 0.48, Ds, n), t.mist(c, a * 1.85, 1.63, q0, 7))
  let i = t.v(s * (o.x + j0 * n), 0.039, o.z + 0.53 * n)
  if (
    (t.wave(i, e - wr, 1.26, 0.34, No, n),
    t.burst(i, e - wr, Hs, 25, 3.69, {
      lift: 0.87,
      life: 0.32,
      size: n,
      seed: s * 90,
    }),
    !t.reduced)
  )
    for (let d = 0; d < 13; d++) {
      let p = 293 + s * d * 13,
        h = a - 0.14 * I(p),
        u = M(h, 0, 0.06, 0.161, 0.49 + 0.17 * I(p + 1))
      if (!u) continue
      let f = easeOutCubic(h / 0.711),
        m = (I(p + 2) - 0.5) * 2.86,
        _ = 0.98 + 1.23 * I(p + 3),
        g = t.v(Math.cos(m) * s, 0, Math.sin(m)),
        b = t.offset(c, g, _ * f)
      b.y += (0.59 + 1.64 * I(p + 4)) * 4 * f * (1 - f)
      let w = t.offset(b, g, -0.61 * u)
      ;((w.y += 0.39 * (2 * f - 1)), oa(t, w, b, 0.091 * s, 0.078, d % 3 ? Ds : No, u, f, 9))
    }
}
function cu(t) {
  let o = t.t - $o,
    s = t.reduced ? 0.33 : 1,
    e = t.point($o, 'tip')
  for (let r = 0; r < he.length; r++) nu(t, he[r], r, s)
  let n = M(t.t, 0.698, 0.857, 0.929, 1.097)
  ;(t.glint(t.current.tip, 0.34, Hs, n * s),
    t.illuminate(t.current.tip, No, n * s * 1.47),
    t.trail(0.931, 1.054, 0.122, 0.12, No, 0.63 * s),
    t.trail(1.087, 1.254, 0.146, 0.23, Ds, 0.86 * s))
  for (let r of xc) {
    for (let a = 0; a < 6; a += t.reduced ? 2 : 1) eu(t, e, r, a, s)
    let c = t.offset(t.current.chest, v, 0.041)
    ;((c.z -= 0.16), su(t, c, r, M(t.t, 0.155, 0.451, 0.91, 1.094)), o >= 0 && ru(t, e, r, o, s))
  }
}
var P0 = {
  landingTimes: [$o + wr],
  clip: 'spear_ultimate_attack_air_all',
  label: 'Winged descent',
  style: 'nova',
  hits: Nc,
  contacts: Nc,
  targetTimes: br,
  pauses: [0.863],
  tint: No,
  accent: Ds,
  view: {
    turn: -1.34,
    pitch: 0.12,
    distance: 1.68,
    lead: 0.78,
  },
  focus: tu,
  spawnTargets: x5,
  draw: cu,
}
var T0 = {
  spear_skill_01_sequence: {
    role: 'Charged combo',
    cooldown: 5.2,
    range: 10,
    description:
      'Hold after the first sweep. Release to rush forward and send the spinning spear into the back line.',
  },
  spear_skill_02: {
    role: 'Two-way throw',
    cooldown: 3.8,
    range: 8,
    description:
      'Throw the spear through a line of enemies. Tap again to recall it through the same targets.',
  },
  spear_skill_03: {
    role: 'Vaulting slam',
    cooldown: 6,
    range: 9,
    description: 'Vault toward a distant group and split the ground on landing. Aim for the center.',
  },
  spear_skill_04_sequence: {
    role: 'Area defense',
    cooldown: 5.4,
    range: 3.5,
    description: 'Hold the spin as enemies close around you. Release to finish with a whirlwind.',
  },
  spear_skill_05_sequence: {
    role: '蓄力爆发',
    cooldown: 4.8,
    range: 4.5,
    description: 'Hold after the first jab and release a lightning strike when the target moves into reach.',
  },
  spear_ultimate_attack_all: {
    role: '终结技',
    cooldown: 0,
    range: 9,
    description:
      'Rush through an enemy cast, then raise a ring of spears. A central spear erupts through the group on the second hit.',
  },
  spear_ultimate_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 9,
    description:
      'Keep one enemy airborne with four thrusts. Tap again to send paired spears down on both sides of the landing zone.',
  },
  spear_buff: {
    role: 'Damage boost',
    cooldown: 12,
    range: 0,
    description: 'Strengthen your spear before leading a charge into a guarded group.',
  },
  spear_buff_air: {
    role: 'Aerial boost',
    cooldown: 12,
    range: 0,
    description: 'Power up during a jump to strengthen the thrusts that follow on your descent.',
  },
  spear_combo_attack_01_all: {
    role: 'Long pursuit',
    cooldown: 7.2,
    range: 14,
    description: 'Chase one enemy through repeated thrusts. Keep it ahead of you for the long final reach.',
  },
  spear_combo_attack_02_all: {
    role: '推进横扫',
    cooldown: 6.6,
    range: 12,
    description: 'Mix straight thrusts with wide sweeps as you advance through a packed line.',
  },
  spear_combo_attack_03_all: {
    role: 'Vaulting combo',
    cooldown: 7.4,
    range: 11,
    description: 'Chain quick thrusts into a vault and call down lightning where the enemy regroups.',
  },
  spear_combo_attack_04_all: {
    role: 'Spinning pursuit',
    cooldown: 6.4,
    range: 12,
    description: 'Move through the group with repeated spinning cuts and leave a whirlwind at the far side.',
  },
  spear_combo_attack_05_all: {
    role: 'Delayed burst',
    cooldown: 6.8,
    range: 13,
    description: 'Drive forward with four fast hits. Time the delayed final burst for the end of a retreat.',
  },
  spear_combo_attack_air_all: {
    role: '空中连招',
    cooldown: 5.4,
    range: 12,
    description: 'Carry a series of thrusts through the air and strike the ground as you land.',
  },
  spear_coolspear_comboa: {
    role: 'Quick combo',
    cooldown: 3,
    range: 4,
    description: 'Use four quick jabs to punish a missed swing from the edge of spear range.',
  },
  spear_coolspear_combob: {
    role: 'Rising combo',
    cooldown: 4.2,
    range: 5.5,
    description: 'Lift a nearby target with rising attacks and sweep across enemies trying to reach it.',
  },
  spear_coolspear_comboc: {
    role: 'Turning strike',
    cooldown: 4,
    range: 4.5,
    description: 'Turn through three cuts and call lightning onto the last target when enemies surround you.',
  },
  spear_coolspear_combod: {
    role: 'Close flurry',
    cooldown: 3.8,
    range: 3.5,
    description:
      'Hold your position through a flurry of thrusts. A final spin catches enemies at your sides.',
  },
}
var I0 = {
  spear_skill_01_sequence: [
    'sky',
    ['rush', 114, 135, 1.08, -38],
    ['spear', 128, 129, 1.14, 45],
    ['star', 188, 73, 0.53],
    pt('M8 163L160 43 118 92ZM67 233L227 93 141 193Z'),
  ],
  spear_skill_02: [
    'tide',
    ['halo', 128, 122, 0.78],
    ['spear', 124, 111, 1, -57],
    ['crescent', 125, 133, 1, 79],
    ['star', 48, 90, 0.5],
    pt('M89 193Q253 210 203 89L247 124 220 122Q211 236 89 193Z', 'gold'),
  ],
  spear_skill_03: [
    'sun',
    ['hero', 120, 110, 0.74, -41],
    ['spear', 159, 130, 0.92, 157],
    ['ground', 195, 222, 0.76],
    pt('M13 203Q86 5 197 56Q116 26 39 134L67 107Z'),
  ],
  spear_skill_04_sequence: [
    'frost',
    ['swirl', 123, 128, 1.09],
    ['spear', 127, 126, 1.06, 56],
    ['ring', 125, 128, 1, -36],
    pt('M15 74Q54 41 138 59Q63 43 23 100ZM78 224Q205 248 246 143Q186 248 78 224Z'),
  ],
  spear_skill_05_sequence: [
    'dusk',
    ['bolt', 113, 116, 1.06, 27],
    ['halo', 158, 109, 0.72],
    ['spear', 117, 129, 1, 67],
    ['star', 207, 96, 0.68],
    pt('M120 118L218 16 195 58 236 51ZM52 185L169 142 122 180Z', 'silver'),
  ],
  spear_ultimate_attack_all: [
    'sky',
    ['cliff', 125, 176, 1.02],
    ['spear', 52, 157, 0.69, -19],
    ['spear', 207, 157, 0.69, 19],
    ['spear', 96, 132, 0.83, -10],
    ['spear', 154, 132, 0.83, 10],
    ['spear', 128, 120, 0.95],
    ['ground', 128, 221, 0.91],
    pt('M42 167L25 61 46 90 60 49ZM200 159L192 56 210 95 241 55Z', 'gold'),
  ],
  spear_ultimate_attack_air_all: [
    'sun',
    ['wing', 125, 130, 1.08],
    ['plume', 66, 138, 0.69, -23],
    ['plume', 194, 138, 0.69, 23],
    ['spear', 128, 124, 0.95, 180],
    ['star', 129, 209, 0.57],
    pt('M18 118Q42 196 111 235L63 191 86 199ZM238 118L170 199 193 191 145 235Z'),
  ],
  spear_buff: [
    'jade',
    ['halo', 128, 121, 0.92],
    ['plume', 79, 141, 0.73, -30],
    ['spear', 136, 135, 0.91, 12],
    ['ring', 130, 155, 0.92, -16],
    pt('M72 210Q213 219 218 63L243 125 219 107Q199 242 72 210Z', 'gold'),
  ],
  spear_buff_air: [
    'sky',
    ['wing', 126, 140, 0.98],
    ['crystal', 121, 133, 0.78],
    ['spear', 145, 116, 0.82, 35],
    ['star', 186, 75, 0.39],
    pt('M14 142L74 184 55 146 116 232ZM154 228L218 127 202 175 244 145Z', 'silver'),
  ],
  spear_combo_attack_01_all: [
    'moon',
    ['chain', 115, 131, 1.2, 51],
    ['spear', 83, 103, 0.81, 64],
    ['spear', 148, 160, 0.9, 64],
    pt('M12 83L137 35 108 31ZM130 182L247 120 222 157ZM13 217L152 169 79 207Z'),
  ],
  spear_combo_attack_02_all: [
    'tide',
    ['hero', 103, 143, 0.71, 30],
    ['spear', 141, 129, 0.9, 51],
    ['cut', 125, 93, 0.95, 8],
    pt('M18 211Q83 106 244 96Q99 123 18 211Z', 'gold'),
  ],
  spear_combo_attack_03_all: [
    'sky',
    ['rush', 131, 182, 1, -69],
    ['spear', 124, 132, 1.11, 18],
    ['hero', 129, 94, 0.7, 100],
    ['ring', 121, 185, 0.82, 8],
    pt('M26 185Q34 7 162 24Q59 7 39 105L58 89Z'),
  ],
  spear_combo_attack_04_all: [
    'plum',
    ['ring', 130, 86, 0.88, -21],
    ['spear', 128, 134, 1.08, 131],
    ['ring', 126, 169, 1.06, -21],
    pt('M239 81Q200 14 92 25Q194 20 239 122ZM8 190Q93 251 158 213Q80 228 8 190Z'),
  ],
  spear_combo_attack_05_all: [
    'sun',
    ['impact', 169, 89, 0.83],
    ['hero', 70, 146, 0.73, 22],
    ['spear', 126, 126, 1.08, 68],
    pt('M42 174L115 181 87 166 221 135 125 179 143 191Z'),
  ],
  spear_combo_attack_air_all: [
    'tide',
    ['wing', 128, 76, 0.88],
    ['spear', 82, 125, 0.8, 202],
    ['spear', 164, 129, 0.82, 206],
    pt('M68 103L12 211 37 196 25 245ZM207 84L160 214 188 178 181 227Z', 'gold'),
  ],
  spear_coolspear_comboa: [
    'ember',
    ['rush', 133, 121, 1, 5],
    ['spear', 131, 126, 1, 94],
    ['star', 211, 137, 0.47],
    pt('M20 89L179 106 159 84 235 116ZM9 175L223 162 103 188Z'),
  ],
  spear_coolspear_combob: [
    'jade',
    ['crescent', 109, 117, 0.97, -31],
    ['spear', 129, 134, 0.94, 26],
    ['ground', 124, 207, 0.87],
    pt('M32 176Q4 94 82 20Q20 97 65 168L47 143Z'),
  ],
  spear_coolspear_comboc: [
    'frost',
    ['swirl', 138, 121, 1.04],
    ['crescent', 141, 113, 0.94, 31],
    ['spear', 96, 125, 0.89, 19],
    pt('M32 198L14 95 31 130 47 113ZM209 34L149 128 189 98 184 147Z'),
  ],
  spear_coolspear_combod: [
    'tide',
    ['bolt', 144, 122, 1.13, 52],
    ['rush', 132, 131, 1.07, -20],
    ['spear', 121, 141, 1.02, 73],
    ['impact', 207, 112, 0.46],
    pt('M9 74L176 71 101 92ZM69 213L226 152 183 192Z', 'gold'),
  ],
}
var au = {
    pitch: 1.12,
    edge: 'shear',
    hit: 'sk_trinity_cut',
    swing: 'dash',
  },
  C0 = {
    tint: [0.04, 0.26, 1],
    accent: [0.21, 0.96, 1],
    cuts: ['lance', 'slash'],
    reach: 0.34,
    weight: 1,
    turn: -1.85,
    pitch: 0.15,
    distance: 1.32,
    lead: 0.62,
  }
function iu(t, o) {
  let { distance: s, lead: e } = C0
  if (!o)
    return {
      distance: s,
      lead: e,
    }
  let { x: n, y: r, z: c } = o.hero,
    a = M(t, 0.04, 0.51, 1.08, 1.72),
    l = {
      x: n,
      y: o.focusHeight(r) + 0.63 * a,
      z: c + e,
    }
  return {
    distance: s + 0.13 * a,
    lead: e,
    center: l,
  }
}
var lu = Ut(
  C0,
  l1(
    [
      z0,
      Z0,
      {
        clip: 'spear_skill_03',
        label: 'Spear vault',
        style: 'rift',
        hits: [0.275, 0.879, 2.499],
      },
      {
        clip: 'spear_skill_04_sequence',
        label: 'Spinning spear',
        style: 'cyclone',
        hits: [0.55, 0.83, 1.13, 1.6, 1.89],
        charge: 1.416,
      },
      {
        clip: 'spear_skill_05_sequence',
        label: 'Charged thrust',
        reaction: {
          lift: 0.22,
          push: 0.71,
        },
        style: 'storm',
        hits: [0.33, 0.86, 1.17],
        charge: 0.71,
      },
      {
        clip: 'spear_ultimate_attack_all',
        label: 'Spear eruption',
        cast: M0,
        finisher: !1,
        view: {
          turn: -1.85,
          pitch: 0.21,
          distance: 1.71,
          lead: 0.96,
        },
        style: 'rift',
        hits: [0.28, 1.177],
      },
      P0,
      {
        clip: 'spear_buff',
        label: 'Power boost',
        style: 'rally',
        hits: [0.6],
      },
      {
        clip: 'spear_buff_air',
        focus: iu,
        label: 'Air boost',
        style: 'rally',
        hits: [0.6],
      },
      {
        clip: 'spear_combo_attack_01_all',
        reaction: {
          lift: 0.24,
          push: 0.99,
        },
        label: 'Thrust chain',
        view: {
          turn: -0.18,
          pitch: 0.11,
          distance: 1.56,
          lead: 0.08,
        },
        style: 'lance',
        hits: [0.3, 0.7, 1.4, 1.817, 2.15, 3.017, 4.517],
      },
      {
        clip: 'spear_combo_attack_02_all',
        label: 'Sweeping thrusts',
        style: 'crescent',
        hits: [0.267, 1.133, 1.45, 2.117, 2.417, 3.333, 3.617, 4.067],
      },
      {
        clip: 'spear_combo_attack_03_all',
        label: 'Pole vault',
        style: 'storm',
        hits: [0.433, 1.1, 1.417, 2.3, 2.617, 3.15, 4.617],
      },
      {
        clip: 'spear_combo_attack_04_all',
        label: 'Spinning sweep',
        style: 'cyclone',
        hits: [0.233, 0.967, 1.417, 1.717, 2.267, 2.667, 3.15, 3.5],
      },
      {
        clip: 'spear_combo_attack_05_all',
        label: 'Driving chain',
        style: 'nova',
        hits: [0.35, 0.65, 1.1, 1.583, 3.15],
      },
      {
        clip: 'spear_combo_attack_air_all',
        label: 'Air thrusts',
        style: 'rift',
        hits: [0.25, 0.867, 1.65, 2.117, 2.55],
      },
      {
        clip: 'spear_coolspear_comboa',
        reaction: {
          lift: 0.16,
          push: 0.71,
        },
        label: 'Quick spear',
        style: 'lance',
        hits: [0.167, 0.533, 0.967, 1.5],
      },
      {
        clip: 'spear_coolspear_combob',
        reaction: {
          lift: 0.59,
          push: 0.73,
        },
        label: 'Rising spear',
        style: 'crescent',
        hits: [0.217, 0.967, 1.567, 2.15, 2.483],
      },
      {
        clip: 'spear_coolspear_comboc',
        label: 'Revolving cuts',
        style: 'storm',
        hits: [0.6, 1.167, 1.733],
      },
      {
        clip: 'spear_coolspear_combod',
        label: 'Piercing rush',
        style: 'cyclone',
        hits: [0.383, 0.95, 1.25, 1.75],
      },
    ],
    V0,
  ),
)
var co = Ho(sa, 'spear_'),
  sM = {
    id: 'spear',
    name: '长枪',
    speed: 6.2,
    range: 4.7,
    moves: {
      attack: co('coolspear_comboa', [21, 22, 23, 38], {
        cooldown: 0,
        approach: 1.7,
        strafe: 2,
        steps: [0, 0.31, 0.74, 1.22],
        air: co('combo_attack_air_all', [28, 29, 30, 30, 54], {
          approach: 3.2,
          steps: [0, 0.56, 1.25, 1.88, 2.33],
        }),
      }),
      arc: co('skill_02', [47, 76], {
        range: 7.15,
        description: 'Throw the spear through the target, then recall it for a second hit.',
      }),
      sky: co('skill_03', [32, 40, 119], {
        approach: 7.6,
        pursue: 2.7,
        lift: 1.5,
        strain: 0.21,
        description: 'Vault toward a distant target and split the ground on landing.',
      }),
      lastLight: co('coolspear_combod', [29, 30, 31, 58], {
        approach: 2.6,
        range: 5.5,
        description: 'Step in with a flurry of thrusts and finish with a spin.',
      }),
      undertow: co('skill_05_sequence', [31, 37, 78], {
        approach: 5,
        strain: 0.16,
        description: 'Follow a quick jab with a charged lightning thrust.',
      }),
      ult: co('ultimate_attack_all', [81, 196], {
        description: 'Rush in and raise a ring of spears. A central spear erupts on the second hit.',
        duration: 2.2,
        air: co('ultimate_attack_air_all', [86, 189], {
          duration: 2,
          description: 'Unfold wings of spears and send them plunging into the ground.',
        }),
      }),
    },
  },
  eM = [
    co('skill_01_sequence', [28, 30, 32, 34, 75], {
      approach: 6.6,
      pursue: 3.3,
      range: 6,
      description: 'Rush forward after an opening sweep and send the spinning spear through the target.',
    }),
    co('skill_04_sequence', [26, 26, 29, 30, 69], {
      range: 5.1,
      protection: {
        easy: 0.6,
        hard: 0.34,
      },
      role: 'Defense',
      description: 'Guard through the opening spin and finish with a whirlwind.',
    }),
    co('combo_attack_01_all', [32, 33, 34, 35, 36, 37, 94], {
      approach: 5.3,
      pursue: 4.6,
      range: 5.4,
    }),
    co('combo_attack_02_all', [26, 26, 27, 28, 29, 31, 36, 79], {
      approach: 4.9,
      pursue: 3.3,
      range: 5.3,
      description: 'Advance through eight hits, mixing straight thrusts with wide sweeps.',
    }),
    co('combo_attack_03_all', [32, 32, 34, 34, 36, 39, 98], {
      approach: 6.8,
      pursue: 3.6,
      range: 4.8,
      strain: 0.24,
    }),
    co('combo_attack_04_all', [24, 26, 27, 28, 29, 30, 31, 77], {
      approach: 5.5,
      pursue: 3.8,
      range: 5.1,
      description: 'Chase the target through eight spinning cuts and finish with a whirlwind.',
    }),
    co('combo_attack_05_all', [35, 37, 38, 40, 102], {
      approach: 6,
      pursue: 3.5,
      range: 5.2,
      strain: 0.22,
      description: 'Drive forward with four quick hits followed by a delayed burst.',
    }),
    co('coolspear_combob', [26, 28, 29, 32, 65], {
      approach: 4.1,
      pursue: 3.4,
      range: 4.6,
      description: 'Step in with rising thrusts and finish with a sweeping strike.',
    }),
    co('coolspear_comboc', [39, 42, 72], {
      range: 5.6,
      description: 'Turn through three cuts and call down lightning on the last.',
    }),
    as(co),
  ]
export {
  Ut as a,
  tt as b,
  Us as c,
  at as d,
  kt as e,
  Jt as f,
  bt as g,
  Vt as h,
  ue as i,
  ao as j,
  bs as k,
  N0 as l,
  x0 as m,
  Du as n,
  Hu as o,
  io as p,
  ss as q,
  Cr as r,
  pt as s,
  ut as t,
  mp as u,
  Dp as v,
  km as w,
  mh as x,
  Uu as y,
  Qa as z,
  h6 as A,
  u6 as B,
  b_ as C,
  _h as D,
  Ho as E,
  as as F,
  jh as G,
  Ph as H,
  Mg as I,
  Oh as J,
  l1 as K,
  K as L,
  Zt as M,
  Ft as N,
  Bt as O,
  B as P,
  Zo as Q,
  xs as R,
  Qo as S,
  Yo as T,
  qe as U,
  Ko as V,
  d1 as W,
  Gt as X,
  Ca as Y,
  Mw as Z,
  kw as _,
  ov as $,
  sv as aa,
  Tv as ba,
  Iv as ca,
  py as da,
  hy as ea,
  sM as fa,
  eM as ga,
}
