// 双剑入口。保持各片段的说明、图标与音色和技能对应。
// 笔触循环从 0 开始存顶点，index 非零时才读取上一段，结束后保留末端顶点。
import { defineGetters } from '../../core/exports.ts'
import { d as k, a as vt, f as vector33, h as I, e as M, c as T } from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU, clamp as clampRef, createActor, setClip, lerp } from '../../animation/idle.ts'
import { Jt, bt, ue, tt, at, kt, ao, bs, Us } from './choreography.js'
import { io, ss, ut } from './shield.js'
import { ct, St } from './projectile.js'

/** @import * as Wm from './contracts.ts' */
// 由下一行 defineGetters 一次性注册各延迟属性。
var mh = /** @type {Wm.IllustratedCatalog} */ ({})
defineGetters(mh, {
  details: () => Jl,
  icons: () => Nl,
  skills: () => fh,
  voice: () => hh,
})

// ── 双剑挥击、交叉斩与收尾特效。km 为多武器复用的贴地爆发。
/** @type {(fx: Wm.Fx, point: Wm.Vector, side: Wm.Vector, frame: Wm.Frame, age: number, colors: Wm.Palette, scale: number, seed: number) => void} */
function km(t, o, s, e, n, r, c, a) {
  if (n < 0 || n >= 0.86 || o.y >= 0.85) return
  let { tint, accent } = r,
    d = t.floor(o, 0.031),
    p = k(o.y, 0.85, 0.46) * c
  if ((t.light.disc(d, 0.78 * c, tint, p * k(n, 0.37, 0), vt.flare), t.reduced)) return
  t.burst(d, n, accent, 32, 3.48 * c, {
    axis: vector33,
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
  for (let index = 0; index < 22; index++) {
    let b = 173 * a + 9 * index,
      angle = index * 2.4 + I(b),
      y = n - 0.058 * I(b + 1),
      V = 0.26 + 0.51 * I(b + 2),
      S = p * M(y, 0, 0.045, V * 0.71, V)
    if (!S) continue
    let L = c * (0.08 + y * (1.19 + 2.17 * I(b + 3))),
      Z = 5.68 * y * (V - y),
      Q = (0.032 + 0.092 * I(b + 4) ** 2) * c
    h.set(Math.sin(angle) * L, Z, Math.cos(angle) * L).add(d)
    let angle2 = angle + y * (5 + 11 * I(b + 5)),
      P = Q * Math.cos(angle2),
      A = Q * Math.sin(angle2)
    ;(u.set(-P, -A, 0).add(h),
      f.set(A * 0.68, -P * 0.68, Q * 0.62).add(h),
      m.set(P, A, 0).add(h),
      _.set(-A * 0.62, P * 0.62, -Q * 0.45).add(h),
      t.veil.quad(u, f, m, _, tint, S, T.silk, 0, 1, angle),
      t.light.line(u, m, Q * 0.37, tint, S * 0.78),
      t.light.line(f, m, Q * 0.14, accent, S * 1.76))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Frame} e @param {number} n @param {Wm.Palette & {crossWidth:number}} r @param {number} c @param {number} a @param {string} l */
function vl(t, o, s, e, n, r, c, a, l) {
  let i = t.v().crossVectors(vector33, e.forward),
    crossWidth = r.crossWidth,
    p = s.dot(i) * 0.66,
    h = t.offset(e.forward, i, p).normalize(),
    u = s.y < 0 ? -1 : 1,
    f = l === 'flare' ? 0.054 : 0.024
  for (let index = 0; index < 2; index++) {
    let _ = n - index * f,
      g = M(_, -0.062, 0.014, 0.074, 0.32 + crossWidth * 0.29) * (t.reduced ? 0.32 : 0.91)
    if (!g) continue
    let b = (a + index) % 2 ? -1 : 1,
      w = index ? r.accent : r.tint,
      y = c * (0.27 + easeOutCubic((_ + 0.062) / 0.26)) * (index && l === 'slash' ? 0.63 : 1),
      V = t.offset(vector33, h, -b).normalize(),
      S = t.offset(h, vector33, b * (0.64 + crossWidth)).normalize(),
      L,
      Z
    for (let index2 = 0; index2 <= 36; index2++) {
      let j = index2 / 36,
        sine = Math.sin(j * Math.PI),
        A = 2 * j - 1,
        F = t
          .offset(o, S, A * y * u)
          .addScaledVector(V, A * A * crossWidth * 1.15 * y)
          .addScaledVector(i, A * A * 0.19 * y),
        H = t.offset(F, V, crossWidth * y * sine)
      ;(index2 &&
        (t.veil.quad(/** @type {Wm.Vector} */ (L), H, F, /** @type {Wm.Vector} */ (Z), w, g, T.silk, (index2 - 1) / 36, j),
        t.line(/** @type {Wm.Vector} */ (Z), F, sine * crossWidth * 0.084 * c, w, g * sine * 1.55)),
        (L = H),
        (Z = F))
    }
  }
}
/** @type {(fx: Wm.Fx, point: Wm.Vector, side: Wm.Vector, frame: Wm.Frame, age: number, colors: Wm.Palette, scale: number) => void} */
function yl(t, o, s, e, n, r, c) {
  let a = M(n, -0.064, 0.006, 0.092, 0.43)
  if (!a) return
  let { accent, tint } = r,
    d = t.v().subVectors(o, e.base).normalize(),
    p = e.base.distanceTo(o),
    h = t.offset(o, d, -0.79 * p),
    u = t.offset(o, d, 0.55 * c * easeOutCubic((n + 0.064) / 0.24))
  if ((t.light.line(h, u, 0.156 * c, tint, a), t.light.line(h, u, 0.026 * c, accent, a * 2.68), !t.reduced))
    for (let index = 0; index < 13; index++) {
      let m = n - 0.063 * I(index + 98),
        _ = M(m, 0, 0.036, 0.074, 0.367)
      if (!_) continue
      let g = (0.43 + 0.81 * I(index + 34)) * c,
        b = t.offset(o, d, -p * 0.64 * I(index)).addScaledVector(s, g * easeOutCubic(m / 0.42))
      b.y -= 1.95 * m * m
      let w = t.offset(b, s, -0.62 * g * (1 - m))
      t.light.line(b, w, 0.013 * c, index % 3 ? tint : accent, _ * 1.37)
    }
}
/** @param {Wm.Slash} t @param {number} o @param {number} s */
function xr(t, o, s) {
  let { fx: e, charge, power, windup, forward, index, tint, accent } = t
  if (!charge) return
  let { tip, shield } = e.current
  for (let u of [-1, 1]) {
    let f = Jt(t, s * windup + index * 1.57),
      m = u < 0 ? tint : accent
    ;(bt(
      t,
      charge * 0.81,
      31,
      (_, g, b, w) => {
        let angle = b * s + windup
        ;(_.lerpVectors(tip, shield, b)
          .addScaledVector(f, u * o * w * Math.cos(angle))
          .addScaledVector(forward, u * o * w * Math.sin(angle)),
          g
            .copy(_)
            .addScaledVector(vector33, -0.18 * w)
            .addScaledVector(f, -0.12 * u * w))
      },
      m,
      null,
    ),
      e.glint(u > 0 ? shield : tip, 0.118, m, charge * power))
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function Rn(t, o, s) {
  return (e) => {
    let {
      age,
      frame,
      point,
      fx: a,
      swing,
      side,
      size,
      forward,
      last,
      tint,
      accent,
    } = e
    if ((xr(e, 0.51, t * 2), age <= 0 || age > 0.78)) return
    let m = Jt(e, t)
    for (let _ of [-1, 1]) {
      let g = _ < 0 ? frame.tip : frame.shield,
        b = _ < 0 ? tint : accent,
        w = a.offset(point, side, _ * s).addScaledVector(swing, -0.79 * size),
        y = a.offset(point, m, -_ * 1.79 * size).addScaledVector(forward, o),
        V = age - (_ < 0 ? 0.032 : 0)
      if ((io(e, g, w, y, V / 0.29, 0.26 * _, 0.96, b), last)) {
        let S = a.offset(y, vector33, s * _ * 0.46)
        io(e, y, S, a.offset(point, forward, o * 1.29), (V - 0.236) / 0.31, 0.12, 0.76, b)
      }
    }
  }
}
var Hp = Rn(-0.66, 0.32, -1.56)
/** @param {Wm.Slash} t */
function Ml(t) {
  let { fx: o, point, frame, swing, age, size, index, tint, accent } = t
  ;(Hp(t),
    t.last &&
      vl(
        o,
        point,
        swing,
        frame,
        age,
        {
          crossWidth: 0.164,
          tint,
          accent,
        },
        size,
        index,
        'flare',
      ))
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function E1(t, o, s) {
  return (e) => {
    let { fx: n, age, power, frame, point, tint, accent, size, last } = e
    xr(e, s * 0.39, t)
    let u = M(age, -0.042, 0.058, 0.226, 0.68)
    if (!u) return
    let fraction = easeOutCubic((age + 0.042) / 0.57)
    for (let m of [-1, 1]) {
      let _ = m < 0 ? tint : accent,
        g = m < 0 ? frame.tip : frame.shield,
        from = n.v().lerpVectors(g, point, 0.43)
      for (let index = 0; index < (last ? 4 : 2); index++) {
        let y = n.v()
        ;(bt(
          e,
          u * 0.79,
          34,
          (V, S, L, Z) => {
            let angle = index * 0.29 + t * (L - 0.41 * fraction),
              j = s * size * fraction * (1 - 0.13 * index) * L
            ;(V.set(m * j * Math.cos(angle), o * j * L + Z * 0.16 * index, j * Math.sin(angle)).add(from),
              S.copy(V)
                .lerp(from, 0.23 * Z)
                .addScaledVector(vector33, -0.24 * Z),
              L === 1 && y.copy(V))
          },
          _,
          index ? null : accent,
        ),
          n.glint(y, 0.092 * size, _, power * u))
      }
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function Fn(t, o, s) {
  return (e) => {
    let { age, fx: r, power, frame, last, side, size, tint, accent } = e
    xr(e, s * 0.53, 1.26 + o)
    let fraction = easeOutCubic(age / 0.54),
      f = M(age, 0, 0.06, 0.147, 0.72)
    if (!f) return
    let m = last ? 11 : 5
    for (let index = 0; index < m; index++) {
      let g = index / m,
        b = t + g * TAU,
        w = Jt(e, b),
        y = r.v().lerpVectors(frame.tip, frame.shield, g),
        V = r.offset(y, w, fraction * s * size).addScaledVector(e.forward, fraction * o),
        S = r.offset(side, vector33, Math.sin(b + fraction * 0.62)).normalize(),
        L = r.offset(V, w, -size * 0.72 * f)
      ;(ss(e, V, w, S, 0.49 * size, 0.12, f, index % 2 ? tint : accent), r.light.line(L, V, 0.042, index % 2 ? accent : tint, f * power))
    }
  }
}
/** @param {Wm.Slash} t */
function kl(t) {
  let { fx: o, forward, frame, side, age, tint, accent, charge } = t,
    i = o.offset(frame.root, vector33, 1.52)
  for (let d of [-1, 1]) {
    let p = d < 0 ? o.current.tip : o.current.shield,
      h = d < 0 ? tint : accent,
      u = o.offset(p, vector33, -0.93).addScaledVector(side, d * 0.63)
    ;(io(t, p, u, i, (age + 0.43) / 0.41, d * 0.24, 0.64 + 0.36 * charge, h),
      bt(
        t,
        charge * 0.91,
        39,
        (f, m, _, g) => {
          let b = Math.sin(31 * _ - 17 * age) * Math.cos(13 * _ + 4 * age)
          ;(f
            .lerpVectors(p, i, _)
            .addScaledVector(vector33, (0.66 + 0.31 * b) * g)
            .addScaledVector(forward, -0.42 * g),
            m.copy(f).addScaledVector(vector33, -(0.22 + 0.17 * b) * g))
        },
        h,
        d < 0 ? accent : tint,
      ))
    for (let index = 0; index < 3; index++) {
      let m = o.offset(i, side, d * (1.24 + index * 0.47)).addScaledVector(vector33, 1.23 - index * 1.17),
        _ = o.offset(i, forward, 2.48 - index * 0.14).addScaledVector(vector33, 0.64 - 0.64 * index)
      io(t, i, m, _, (age + 0.062 - index * 0.043) / 0.35, d * 0.31, 0.93, h)
    }
  }
}
/** @param {Wm.Slash} t */
function Vl(t) {
  let { fx: o, forward, frame, side, age, tint, accent, power, windup } = t,
    d = M(age, -0.41, -0.105, 0.19, 0.52)
  if (!d) return
  let p = k(age, 0.045, 0.38),
    h = o.offset(frame.root, vector33, 1.38).addScaledVector(forward, -0.42)
  for (let u of [-1, 1]) {
    let f = u < 0 ? tint : accent,
      m = u < 0 ? o.current.tip : o.current.shield,
      _ = Jt(t, 1.57 - u * (0.23 + 0.77 * windup + 0.36 * p)),
      g = o.v().crossVectors(_, forward),
      b = o.offset(h, side, u * (1.31 * (1 - windup) + 0.91 * p)),
      w = 0.7 + 1.12 * windup,
      y = o.offset(b, _, w)
    ;(o.veil.plane(b, g, _.negate(), 0.47, w, f, d * power, T.blade, age),
      o.glint(y, 0.24, f, d * power),
      io(t, y, o.offset(y, vector33, 0.74), m, (age + 0.08) / 0.39, 0.19 * u, 0.82, f))
  }
}
/** @param {Wm.Slash} t */
function Sl(t) {
  let { fx: o, side, frame, forward, age, tint, accent, power, windup } = t,
    d = o.offset(frame.root, vector33, 1.41).addScaledVector(forward, -0.24)
  for (let p of [-1, 1]) {
    let h = p < 0 ? tint : accent,
      u = p < 0 ? accent : tint
    for (let index = 0; index < 7; index++) {
      let m = age - index * 0.014,
        _ = M(m, -0.39, -0.04, 0.14, 0.49)
      if (!_) continue
      let g = k(m, -0.1, 0.17),
        b = (0.84 + 0.47 * windup + 1.08 * g) * (1 - 0.066 * index),
        angle = 1.42 - 0.91 * g - 0.204 * index - 0.43 * k(m, 0.16, 0.43),
        y = o
          .offset(d, side, p * Math.cos(angle) * b)
          .addScaledVector(vector33, Math.sin(angle) * b)
          .addScaledVector(forward, -0.17 * index)
      ;(bt(
        t,
        _ * 0.81,
        23,
        (V, S, L, Z) => {
          ;(V.lerpVectors(d, y, L)
            .addScaledVector(vector33, Z * (0.24 - index * 0.062))
            .addScaledVector(forward, -0.46 * Z),
            S.copy(V)
              .addScaledVector(vector33, -0.28 * Z)
              .addScaledVector(side, -p * 0.14 * Z))
        },
        h,
        u,
      ),
        o.glint(y, 0.096, u, _ * power))
    }
  }
}
var /** @type {[Wm.RGB, Wm.RGB]} */ tc = [
    [0.38, 0.081, 1],
    [0.054, 0.82, 1],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  oc = [
    [0.23, 0.16, 1],
    [0.09, 1, 0.77],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  Ll = [
    [0.51, 0.052, 0.96],
    [1, 0.17, 0.54],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  zl = [
    [0.87, 0.082, 0.57],
    [0.21, 0.74, 1],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  sc = [
    [0.012, 0.79, 0.69],
    [0.6, 0.41, 1],
  ]
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function Uo(t, o, s, e = 0) {
  return (n) => {
    let { age, point, size, forward, tint, accent, fx: p } = n,
      fraction = easeOutCubic((age + 0.06) / 0.56)
    for (let index = 0; index < t; index++) {
      let f = M(age - index * 0.041, -0.051, 0.067, 0.163, 0.62)
      if (f)
        for (let m of [-1, 1]) {
          let _ = o - 0.49 * index + e * fraction,
            g = Jt(n, m < 0 ? Math.PI - _ : _),
            b = Jt(n, Math.PI / 2 + m * _),
            w = (0.28 + fraction) * size * s * (1 - index * 0.13),
            y = m < 0 ? tint : accent,
            V = m < 0 ? accent : tint
          bt(
            n,
            f * 0.79,
            32,
            (S, L, Z, Q) => {
              ;(S.copy(point)
                .addScaledVector(g, w * (Z + 0.15 * fraction))
                .addScaledVector(b, w * (0.35 * Z ** 3 - Q * 0.26))
                .addScaledVector(forward, w * (Q * 0.38 - 0.41 * Z)),
                L.copy(S)
                  .addScaledVector(b, -0.29 * Q * w)
                  .addScaledVector(forward, -0.18 * w * Q))
            },
            y,
            V,
          )
        }
    }
  }
}
/** @param {string} t @param {number} o @param {number} s @param {number} e @returns {Wm.DrawSlash} */
function Y1(t, o, s, e) {
  return (n) => {
    let { age, fx: c, point, size, tint, accent, forward, side } = n,
      u = M(age, -0.046, 0.078, 0.17, 0.68)
    if (!u) return
    let fraction = easeOutCubic((age + 0.046) / 0.69),
      m = t === 'up',
      _ = m ? vector33 : forward,
      g = m ? forward : vector33,
      b = size * o * fraction,
      w = fraction * (c.reduced ? 0.31 : 2.71)
    for (let index = 0; index < 2; index++) {
      let V = index * Math.PI + w
      bt(
        n,
        u * 0.82,
        53,
        (S, L, Z, Q) => {
          let angle = V + e * Z,
            P = s * size * fraction * (0.22 + Q)
          ;(S.copy(point)
            .addScaledVector(_, (Z - 0.14) * b)
            .addScaledVector(side, P * Math.cos(angle))
            .addScaledVector(g, P * Math.sin(angle)),
            L.copy(S)
              .addScaledVector(_, -0.22 * b * Q)
              .addScaledVector(g, -0.14 * P * Math.sin(angle) * Q))
        },
        index ? tint : accent,
        index ? accent : tint,
      )
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function Ve(t, o, s) {
  return (e) => {
    let { age, point, size, fx: a, tint, accent } = e,
      d = M(age, -0.071, 0.038, 0.17, 0.6)
    if (!d) return
    let fraction = easeOutCubic((age + 0.073) / 0.62),
      h = a.offset(point, vector33, -0.47 * o * size * fraction)
    for (let index = 0; index < 2; index++) {
      let f = index ? -1 : 1,
        m = f * fraction * s * (a.reduced ? 0.27 : 1)
      ue(e, h, size * t * fraction, m + index * Math.PI, f * 4.12, o * size * fraction, 0.33 * size, d * 0.74, index ? tint : accent)
    }
  }
}
/** @param {Wm.Slash} t */
function ec(t) {
  let { age, fx: s, tint, accent, power, size } = t,
    a = M(age, -0.41, -0.077, 0.131, 0.56)
  if (!a) return
  let l = k(age, -0.42, 0.12),
    { shield, tip, root } = s.current,
    h = s.offset(root, vector33, 0.92)
  for (let index = 0; index < 2; index++) {
    let f = index ? tip : shield,
      m = index ? tint : accent,
      _ = s.offset(h, vector33, -0.67 + l),
      g = Jt(t, index ? 0.41 : 2.73)
    ;(bt(
      t,
      a * 0.92,
      40,
      (b, w, y, V) => {
        let angle = y * TAU + l * 3.27
        ;(b
          .lerpVectors(_, f, y)
          .addScaledVector(g, 0.52 * size * V)
          .addScaledVector(vector33, Math.cos(angle) * 0.28 * V)
          .addScaledVector(t.forward, Math.sin(angle) * 0.37 * V),
          w
            .copy(b)
            .addScaledVector(g, -0.16 * V)
            .addScaledVector(vector33, -0.17 * V))
      },
      m,
    ),
      s.glint(f, size * 0.29, m, a * power),
      s.arc(f, t.forward, (0.32 - 0.19 * l) * size, index * Math.PI + l * 3, 5.12, 0.028, m, a * power * 1.74, 26))
  }
}
/** @param {Wm.Slash} t */
function Bp(t) {
  let { age, fx: s, frame, side, tint, accent, size, forward, power } = t,
    d = s.offset(frame.root, vector33, 1.56)
  for (let index = 0; index < 4; index++) {
    let h = age - index * 0.103,
      u = M(h, 0, 0.068, 0.17, 0.69)
    if (!u) continue
    let fraction = easeOutCubic(h / 0.67),
      m = s.offset(d, forward, fraction * size * (1.72 - index * 0.29)),
      _ = (0.14 + fraction) * size * (1.24 - 0.12 * index)
    for (let index2 = 0; index2 < 2; index2++) {
      let angle = Math.PI * index2 + 0.17 + fraction,
        w = (index + index2) % 2 ? tint : accent
      s.arc(m, forward, _, angle, 2.82, 0.033, w, u * power * 1.72, 32)
      let y = s.offset(m, side, _ * Math.cos(angle)).addScaledVector(vector33, _ * Math.sin(angle))
      s.glint(y, 0.083 * size, w, u * power)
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
var /** @type {Wm.RGB} */ Oo = [0.448, 0.084, 1],
  /** @type {Wm.RGB} */
  Ys = [0.022, 0.754, 1],
  /** @type {Wm.RGB} */
  Gn = [0.658, 0.959, 1],
  /** @type {Wm.RGB} */
  ql = [1, 0.58, 0.148],
  Ls = [0.224, 0.387, 0.57, 0.768],
  Gp = [0.08, 0.54, 0.02, 0.38],
  jl = /** @type {number} */ (Ls.at(-1)),
  rc = 0.728
/** @param {Wm.Frame} t @param {number} o @param {Wm.Vector} s */
function Pl(t, o, s) {
  return s.copy(t.shield).addScaledVector(t.normal, -Gp[o] * t.tip.distanceTo(t.base))
}
/** @param {Wm.Track} t @param {number} o */
function Up(t, o) {
  let s = t.sample(Ls[o])
  return Pl(s, o, s.shield.clone())
}
/** @param {Wm.Fx} t @param {number} o @param {number} s @param {number} e @param {boolean} n @param {number} r */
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
  for (let index = 0; index <= V; index++) {
    let L = index / V
    ;(t.track.sample(c + L * (a - c), h),
      f.copy(n ? h.shield : h.tip),
      n ? u.copy(f).addScaledVector(h.normal, -h.tip.distanceTo(h.base)) : u.copy(h.base))
    let sine = Math.sin(Math.PI * L),
      Q = k(L, 0, 0.47) * k(L, 1, 0.827)
    if ((g.lerpVectors(f, u, 0.89 * Q), b.lerpVectors(f, u, -0.175 * sine), w.lerpVectors(f, u, -0.29 * sine), index)) {
      let j = i * sine
      ;(t.veil.ribbon(m, g, b, _, l, 0.89 * i, (index - 1) / V, L),
        t.line(_, b, 0.033 * sine, l, 1.2 * j),
        t.line(y, w, 0.009 * sine, Gn, 0.87 * j))
    }
    ;(y.copy(w), m.copy(g), _.copy(b))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n */
function Op(t, o, s, e, n) {
  if (t.reduced) return
  let r = M(e, -0.041, 0.014, 0.041, 0.219)
  if (!r) return
  let c = t.v().crossVectors(s, vector33).normalize(),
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Frame} s @param {number} e @param {number} n */
function Tl(t, o, s, e, n) {
  if (n === Ls.length - 1) return Wp(t, o, e)
  let r = Ls[n],
    axis = t
      .point(r + 0.021, 'shield')
      .sub(t.point(r - 0.021, 'shield'))
      .normalize(),
    a = n === 1 ? Oo : Ys
  if (
    (Op(t, o, axis, e, n),
    t.flash(o, e, (0.59 + 0.071 * n) * k(e, 0.18, 0.02), Gn),
    t.burst(o, e, a, 34, 8.67, {
      axis,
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
        from = t.offset(s.root, s.forward, 1.46)
      ;((from.x += i * 1.04),
        (from.y += 0.87),
        ct(
          t,
          i < 0 ? Oo : Ys,
          l,
          0.104,
          (h, u) => {
            ;(h.lerpVectors(o, d, u), h.lerp(from, 2 * u * (1 - u)))
          },
          24,
        ))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {number} n */
function Ql(t, o, s, e, n) {
  let r = s < 0 ? rc - jl : 0,
    c = M(n, r - 0.039, 0.008, 0.093, 0.438)
  if (!c) return
  let a = k(n, r - 0.054, 0.054),
    l = k(n, 0.077, 0.411),
    i = 0.47 + 0.53 * easeOutCubic((n + 0.042) / 0.194),
    fraction = easeOutCubic(n / 0.459),
    p = t.v(0.655, 0, 0.756),
    h = t.v(-0.756, 0, 0.655),
    /** @type {Wm.Curve} */
    u = (position, V) => {
      let S = 2 * (l + V * (a - l)) - 1,
        L = s * S * (1.89 + 0.31 * fraction)
      ;(position
        .copy(o)
        .addScaledVector(p, L * i)
        .addScaledVector(h, (0.62 * S * S + 0.047 * s) * i),
        (position.z += 0.97 * fraction),
        (position.y += (-1.38 * S + 0.19 * S * S) * i + 0.22 * fraction))
    },
    f = (0.092 + 0.158 * i) * (1 - l)
  ct(t, e, 1.64 * c, f, u, 39)
  let m = t.v(),
    _ = t.v(),
    g = t.v(),
    b = t.v()
  ;(u(m, 0), g.copy(m))
  for (let index = 1; index <= 35; index++) {
    let V = index / 35,
      sine = Math.sin(Math.PI * V)
    ;(u(_, V),
      b.copy(_).addScaledVector(p, -0.21 * s * sine),
      (b.y -= 0.119 * sine),
      t.line(m, _, f * 0.29 * sine, e, c * 2.12),
      t.line(m, _, f * 0.091 * sine, Gn, c * 1.96),
      t.line(g, b, 0.013 * sine, e, c * 1.34),
      g.copy(b),
      m.copy(_))
  }
  if ((t.glint(_, 0.251 * (1 - l), e, c), n <= 0)) return
  let w = t.v()
  for (let index2 = 0; index2 < 17; index2++) {
    let V = 93 * s + 11 * index2,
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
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
      axis = t.v(0.78 * r, 0.25, 0.83)
    t.burst(o, s, c, 58, 11.4, {
      axis,
      life: 0.512,
      spread: 0.66,
      gravity: 13,
      seed: 14 + r,
    })
  }
}
/** @param {Wm.Fx} t */
function Ep(t) {
  ;(Bn(t, 0.062, 0.527, 0.109, !1, 0.83),
    Bn(t, 0.084, 0.549, 0.107, !0, 0.86),
    Bn(t, 0.638, 0.764, 0.119, !1, 1.09),
    Bn(t, 0.659, 0.808, 0.138, !0, 1.04))
  for (let index = 0; index < Ls.length; index++) {
    let s = t.t - Ls[index]
    if (index < 3 && (s < -0.056 || s > 0.391)) continue
    let e = t.at(Ls[index]),
      n = Pl(e, index, t.v())
    Tl(t, n, e, s, index)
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
var /** @type {Wm.RGB} */ Le = [0.86, 0.96, 1],
  /** @type {Wm.RGB} */
  Wo = [0.012, 0.71, 1],
  /** @type {Wm.RGB} */
  ze = [0.61, 0.074, 1],
  /** @type {Wm.RGB} */
  Fo = [1, 0.61, 0.17],
  /** @type {Wm.RGB} */
  Yp = [0.013, 0.12, 1],
  /** @type {Wm.RGB} */
  Kp = [0.24, 0.017, 1]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r @param {Wm.RGB} c @param {number} a @param {number} l */
function Se(t, o, s, e, n, r, c, a, l, i = 20) {
  if (a < 0.004) return
  let d = t.v().subVectors(s, o).cross(e).normalize(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v()
  for (let index = 0; index <= i; index++) {
    let _ = index / i,
      sine = Math.sin(Math.PI * _),
      b = r * sine ** 0.78 * (1.31 - 0.66 * _),
      w = n * sine * (0.69 + 0.72 * _)
    ;(u
      .lerpVectors(o, s, _)
      .addScaledVector(d, w - b)
      .addScaledVector(e, r * sine * 0.45),
      f.copy(u).addScaledVector(d, b * 2),
      index && t.veil.quad(p, u, f, h, c, a, T.feather, (index - 1) / i, _, l),
      p.copy(u),
      h.copy(f))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r @param {number} c @param {number} a @param {Wm.RGB} l */
function Jp(t, o, s, e, n, r, c, a, l) {
  let i = t.offset(e, o, 0.71 * r).addScaledVector(vector33, r * (0.93 + 0.14 * c)),
    d = t.offset(i, o, 0.88 * r).addScaledVector(vector33, 0.21 * r),
    p = t.offset(d, o, 1.29 * r).addScaledVector(vector33, r * (0.85 + 0.42 * c)),
    from = t.v().lerpVectors(i, d, 0.28)
  ;(ct(t, l, a, 0.141 * r, (u, f) => {
    ;(u.lerpVectors(e, p, f).lerp(from, 2 * f * (1 - f)), (u.y += r * 0.21 * Math.sin(f * 6.28)))
  }),
    t.glint(i, 0.135, Fo, a),
    t.glint(p, 0.23, l, a))
  for (let index = 0; index < 6; index++) {
    let f = index / 5,
      m = t
        .v()
        .lerpVectors(e, i, 0.22 + 0.68 * f)
        .addScaledVector(s, 0.12),
      _ = t.offset(m, o, (0.46 + 0.72 * f) * r).addScaledVector(vector33, r * (0.77 * f - 0.43))
    Se(t, m, _, s, n * 0.14 * r, 0.149 * r, index === 3 ? Fo : l, a * 0.82, 1.4 - f, 14)
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} from @param {number} s @param {number} e */
function cc(t, from, s, e) {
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
    position = t.v(-0.49, 0.04, 0.87).normalize(),
    _ = t.offset(t.current.chest, position, -0.19),
    g = t.offset(t.current.root, vector33, 1.31).addScaledVector(position, -0.54),
    from2 = t.v().lerpVectors(_, g, 0.72 * u),
    w = t.v(position.z * s, 0, -position.x * s),
    y = (0.34 + 0.436 * c + 0.249 * p - 0.101 * u) * (1 - 0.23 * a),
    V = s < 0 ? t.current.tip : t.current.shield,
    S = l * (t.reduced ? 0.44 : 0.98 - 0.24 * u),
    L = M(n, 0.12 + r, 0.28 + r, 0.4 + r, 0.78 + r)
  L &&
    ct(t, i, S * L, 0.088, (j, P) => {
      j.lerpVectors(_, V, P).addScaledVector(w, 0.47 * Math.sin(P * Math.PI))
    })
  let Z = t.reduced ? 6 : 11
  for (let index = Z - 1; index >= 0; index--) {
    let P = index / (Z - 1),
      A = k(n, 0.12 + r + 0.19 * P, 0.54 + r + 0.26 * P),
      to2 = k(e, -0.127 + 0.047 * P, 0.041 + 0.037 * P),
      H = y * (0.32 + 0.68 * A),
      G = t
        .offset(_, w, (0.94 - 0.86 * P) * y)
        .lerp(from2, 0.38 * u)
        .addScaledVector(vector33, (0.87 - 1.18 * P) * y)
        .addScaledVector(position, -0.24 * P),
      J = t
        .offset(from2, w, (2.89 + 0.41 * Math.sin(Math.PI * P) - 1.36 * P ** 2) * H)
        .addScaledVector(vector33, (1.98 - 3.28 * P + h * (0.61 - 0.33 * P) + f * (0.84 - 0.4 * P)) * H)
        .addScaledVector(
          position,
          -0.43 * P + 0.17 * Math.sin(5 * n + P * 3) - u * (0.39 + 0.49 * Math.sin(n * 17.67 - P * 1.7)),
        ),
      rt = (1 - 0.4 * P) * (1.54 + 0.62 * a),
      Pt = t.v(-0.66 * s, -0.72 + 0.55 * P, -0.75 * s).normalize(),
      from3 = t.offset(from, Pt, rt)
    ;(G.lerp(from, to2), J.lerp(from3, to2))
    let qt = S * (0.17 + 0.83 * A),
      To = index % 3 === 1 ? d : i,
      Bs = s * (0.36 - 0.63 * P + 0.063 * Math.sin(n * 9 + P * 4)) * y
    if (
      (Se(t, G, J, position, Bs, (0.242 - 0.059 * P) * y, To, qt * 1.05, 1.56 * c - 0.47 + 0.34 * p - 0.38 * P),
      !t.reduced && index % 2 === 0)
    ) {
      t.glint(J, index ? 0.103 : 0.211, i, qt)
      let xo = t.offset(J, w, 0.054)
      xo.y += 0.13 - P * 0.19
      let vr = t.offset(xo, w, 0.16 + 0.16 * p).addScaledVector(vector33, (0.23 - 0.41 * P) * y)
      Se(t, xo, vr, position, 0.012 * s, 0.047, Fo, qt, 0.41, 8)
    }
  }
  if (t.reduced) return
  let Q = S * (1 - k(e, -0.119, 0.012))
  if ((Jp(t, w, position, _, s, y, h + f, Q * (1 - u), i), u)) {
    let j = t.offset(from2, w, y * 1.62)
    ;((j.y += y * (0.72 + f)),
      Se(t, _, j, position, s * 0.29, 0.135, i, Q * u, c),
      ct(t, Fo, u * Q, 0.052, (P, A) => {
        P.lerpVectors(j, _, A).addScaledVector(vector33, 0.31 * Math.sin(A * Math.PI))
      }))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function Cl(t, o, s) {
  let e = t.floor(o)
  if ((t.wave(e, s, 1.46, 0.42, Wo), t.reduced || s < 0 || s > 0.51)) return
  let n = t.v(-0.51, 0, 0.86),
    r = /** @param {Wm.Vector} position @param {number} a @param {number} l */ (position, a, l) => {
      let angle = a + l * 2.51,
        d = (0.55 + 0.29 * Math.sin(a * 7)) * (1 - 0.68 * l)
      ;(position.lerpVectors(e, o, l), (position.x += Math.cos(angle) * d), (position.z += Math.sin(angle) * d))
    }
  for (let index = 0; index < 12; index++) {
    let a = s - I(index + 31) * 0.087,
      l = M(a, 0, 0.086, 0.212, 0.414)
    if (!l) continue
    let i = (index * TAU) / 12,
      d = t.v(),
      p = t.v(),
      h = k(a, 0, 0.375)
    ;(r(d, i, h),
      r(p, i, Math.max(0, h - 0.23)),
      Se(t, p, d, n, 0.044, 0.056, index % 3 ? Wo : Fo, l, h, 10),
      t.glint(d, 0.077, Le, l))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function Al(t, o, s) {
  if (!(t.reduced || s < 0 || s > 0.24))
    for (let index = 0; index < 18; index++) {
      let angle = (index * TAU) / 18,
        r = t.v(Math.cos(angle), 0, Math.sin(angle)),
        c = s - I(index + 9) * 0.033,
        a = M(c, 0, 0.043, 0.09, 0.208)
      if (!a) continue
      let fraction = easeOutCubic(c / 0.23),
        i = (0.96 + 1.46 * I(index + 71)) * fraction,
        d = t.offset(o, r, i).addScaledVector(vector33, (0.18 + I(index) * 0.74) * Math.sin(fraction * Math.PI)),
        p = t.offset(o, r, i * (0.22 + 0.53 * fraction)),
        h = t.v().crossVectors(r, vector33)
      ;(Se(t, p, d, h, -0.16 * (1 - fraction), 0.097, index % 2 ? Wo : ze, a, 1 - fraction, 12),
        t.glint(d, 0.119, index % 4 ? Le : Fo, a))
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.Vector} e @param {Wm.Vector} n */
function Rl(t, o, s, e, n) {
  if (!(s <= 0 || s > 0.51 || t.reduced))
    for (let index = 0; index < 28; index++) {
      let c = index % 2 ? -1 : 1,
        a = s - I(index * 19) * 0.061,
        l = M(a, 0, 0.053, 0.12, 0.32 + 0.17 * I(index + 3))
      if (!l) continue
      let fraction = easeOutCubic(a / 0.53),
        angle = (index % 4 < 2 ? 0.83 : -0.83) + 0.77 * (I(index + 29) - 0.5),
        p = 1.96 + 1.71 * I(index + 31),
        h = t
          .v()
          .copy(e)
          .multiplyScalar(c * Math.cos(angle))
          .addScaledVector(vector33, Math.sin(angle))
          .addScaledVector(n, I(index + 59) - 0.5),
        u = t.offset(o, h, 0.36 + p * fraction)
      u.y += a * (1.4 - 6.94 * a)
      let f = 0.37 + 0.59 * I(index + 13),
        m = t.offset(u, h, -f).addScaledVector(vector33, a * (1.19 + 0.73 * Math.sin(7 * index))),
        _ = index % 7 ? (c > 0 ? Wo : ze) : Fo
      ;(Se(t, m, u, n, c * 0.133 * Math.sin(index + 6 * a), 0.106 * f, _, l, fraction, 12), t.glint(u, 0.067, _, l))
    }
}
var Do = [0.362, 0.703, 1.096, 1.52],
  n1 = /** @type {number} */ (Do.at(-1)),
  Un = 0.255,
  ac = 1.29
/** @param {Wm.Frame} t @param {number} o @param {Wm.Vector} s */
function lc(t, o, s) {
  return o === 3 ? s.lerpVectors(t.tip, t.shield, 0.5) : s.copy(o === 2 ? t.shield : t.tip)
}
/** @param {Wm.Track} t @param {number} o */
function Fl(t, o) {
  let s = t.sample(Do[o])
  return lc(s, o, s.tip.clone())
}
/** @param {Wm.Vector} position */
function Dl(position) {
  return position.set(position.x - 0.45, 0.025, position.z + 0.72)
}
/** @param {Wm.Track} t */
function Xp(t) {
  let o = Do.map((c, index) => Fl(t, index)),
    position = o[0],
    position2 = /** @type {Wm.Vector} */ (o.at(-1)),
    position3 = Dl(position2.clone()),
    /** @type {Wm.Actor} */
actor = createActor(112, 'hero', position.x, position.z, Math.PI)
  return (
    (actor.tumbling = !0),
    /** @param {Wm.Preview} c @param {boolean} a */
    (c, a) => {
      let clock = c.clock,
        i = Do.findLastIndex((h) => h <= clock),
        d = clock - Do[Math.max(0, i)],
        p = a ? 0.25 : 1
      if (((actor.yaw = Math.PI), i < 0))
        ((actor.x = position.x), (actor.y = (position.y - ac) * k(clock, 0.072, Do[0])), (actor.z = position.z), setClip(actor, 'idle_combat', clock, !0))
      else if (i < 3) {
        let position4 = o[i],
          u = o[i + 1],
          fraction = k(clock, Do[i], Do[i + 1]),
          m = Math.sin(Math.PI * fraction) * p,
          pitch = (i === 1 ? 0.43 : -0.53) * m
        ;((actor.yaw += (i === 1 ? -0.62 : 0.62) * m),
          (actor.x = lerp(position4.x, u.x, fraction) + m * (i % 2 ? 0.21 : -0.21)),
          (actor.y = lerp(position4.y, u.y, fraction) - ac + m * 0.32 + pitch * 0.8),
          (actor.z = lerp(position4.z, u.z, fraction) + 0.19 * m),
          setClip(actor, 'hit_combat_f', d + 0.04, !1, pitch))
      } else {
        let fraction2 = clampRef(d / Un),
          u = k(fraction2, 0, 0.97) * p,
          f = M(d, Un, 0.301, 0.305, 0.394) * p,
          pitch2 = 1.59 * u + 0.115 * f
        ;((actor.yaw -= 0.42 * u),
          (actor.x = lerp(position2.x, position3.x, fraction2)),
          (actor.z = lerp(position2.z, position3.z, fraction2)),
          (actor.y = lerp(position2.y - ac, -0.71 * p, fraction2 * fraction2) + pitch2 * 0.8 + f * 0.11),
          setClip(actor, 'hit_combat_f', d + 0.04, !1, pitch2))
      }
      ;((actor.opacity = 0.306 * M(clock, 0, 0.17, 1.818, 2.01)),
        (actor.flash = 0.47 * p * M(d, -0.01, 0.019, 0.048, 0.17)),
        (c.actors[1] = actor))
    }
  )
}
/** @param {number} t */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {number} c @param {number} a @param {boolean} l */
function Hl(t, o, s, e, n, r, c, a, l) {
  let i = l ? M(n, -0.062, 0.006, 0.121, 0.386) : M(n, -0.043, 0.014, 0.045, 0.209)
  if (!i) return
  let d = k(n, -0.047, 0.047),
    p = l ? a * (0.39 + 0.61 * k(n, -0.054, 0.045)) : a,
    h = l ? k(n, 0.146, 0.386) : k(n, 0.056, 0.209),
    /** @type {Wm.Curve} */
    u = (g, b) => {
      let w = 1 - 2 * (h + b * (d - h))
      g.copy(o)
        .addScaledVector(s, p * c * w)
        .addScaledVector(vector33, p * w)
        .addScaledVector(e, p * w * w * 0.31)
    },
    f = l ? 0.206 : 0.114
  ct(t, r, i * 1.57, f, u, 38)
  let m = t.v(),
    _ = t.v()
  u(m, 0)
  for (let index = 1; index <= 32; index++) {
    u(_, index / 32)
    let sine = Math.sin((Math.PI * (index - 0.5)) / 32)
    ;(t.line(m, _, f * 0.28 * sine, Le, i * sine * 1.97), m.copy(_))
  }
  t.reduced || t.glint(_, f * 1.63, r, i * (1 - h))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {number} r */
function ic(t, o, s, e, n, r) {
  let c = Do[e],
    a = t.t - c
  if (a < -0.162 || a > 0.46) return
  let l = lc(t.at(c), e, t.v()),
    i = 0.71 + e * 0.105
  ;(t.trail(c - 0.16, c + 0.055, 0.131, 0.68, n, 0.93, e === 2),
    Hl(t, l, o, s, a, n, r, i, !1),
    t.flash(l, a, i, n))
  let axis = t.v().copy(o).multiplyScalar(-r).addScaledVector(vector33, 0.54).normalize()
  ;(t.burst(l, a, n, 43, 7.4, {
    axis,
    spread: 0.8,
    life: 0.33,
    seed: 24 * e,
  }),
    t.burst(l, a, Fo, 17, 5.1, {
      axis,
      lift: 0.93,
      life: 0.39,
      seed: 100 + e,
    }))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n */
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
        axis: t.offset(vector33, s, i * 1.26).negate(),
        life: 0.44,
        lift: 0.85,
        seed: 10 + i,
      }))
  }
  t.flash(o, n, 1.19, Le)
  let c = M(n, -0.018, 0.054, 0.132, 0.289)
  if (c && !t.reduced)
    for (let i of [-1, 1]) {
      let d = t.offset(o, vector33, i * (0.57 + 0.87 * c))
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
/** @param {Wm.Fx} t */
function xp(t) {
  let o = lc(t.at(n1), 3, t.v()),
    s = t.t - n1,
    e = t.v(0.66, 0, 0.75).normalize(),
    n = t.v().crossVectors(e, vector33)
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
var /** @type {Wm.RGB} */ zs = [0.071, 0.83, 0.96],
  /** @type {Wm.RGB} */
  Eo = [0.48, 0.084, 1],
  /** @type {Wm.RGB} */
  Js = [0.64, 0.91, 1],
  /** @type {Wm.RGB} */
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
/** @param {Wm.Fx} t @param {number} o @param {Wm.RGB} s @param {number} e @param {number} n @param {(position: Wm.Vector, side: Wm.Vector, up: Wm.Vector, ratio: number, index: number) => number} r */
function Ul(t, o, s, e, n, r) {
  let c = t.v(),
    a = t.v(),
    l = t.v(),
    i = t.v(),
    d = t.v(),
    p = Ks.map(() => t.v()),
    h = Ks.map(() => t.v())
  for (let index = 0; index <= o; index++) {
    let f = index / o,
      m = n * r(l, c, a, f, index)
    i.subVectors(t.light.eye, l)
    for (let index2 = 0; index2 < Ks.length; index2++) h[index2].copy(l).addScaledVector(c, Ks[index2][0]).addScaledVector(a, Ks[index2][1])
    if (index && m > 0.001)
      for (let index3 = 0; index3 < Ks.length; index3++) {
        let b = (index3 + 1) % Ks.length
        ;(d.addVectors(h[index3], h[b]).addScaledVector(l, -2),
          !(d.dot(i) < 0) &&
            t.veil.quad(p[index3], h[index3], h[b], p[b], s, m * (0.9 + 0.26 * Ks[index3][1]), e, (index - 1) / o, f, index3))
      }
    let _ = p
    ;((p = h), (h = _))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {number} c */
function K1(t, o, s, e, n, r, c) {
  let a = t.v().lerpVectors(o, s, 0.29),
    l = t.offset(a, e, n),
    i = t.offset(a, e, -0.77 * n)
  ;(t.veil.quad(o, l, s, i, r, c, T.gilt, 0, 1), t.line(l, s, 0.27 * n, r, c * 1.5))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {number} r @param {number} c */
function sh(t, o, s, e, n, r, c) {
  let a = t.v().crossVectors(vector33, s).normalize(),
    l = t.v().crossVectors(s, a),
    i = /** @param {number} m @param {number} _ @param {number} g */ (m, _, g) =>
      t
        .offset(o, s, m * e)
        .addScaledVector(a, _ * e)
        .addScaledVector(l, g * e),
    d = i(0.011, 0, -0.135 - 0.13 * c),
    p = t.offset(s, l, -0.67 * c).normalize(),
    h = t.v().crossVectors(p, a)
  /** @param {readonly (readonly number[])[]} m @param {Wm.Vector} _ @param {Wm.Vector} g @param {Wm.Vector} b */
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
/** @param {Wm.Fx} t @param {Wm.Vector} from @param {number} s @param {number} e @param {number} n */
function dc(t, from, s, e, n) {
  let r = t.t,
    c = k(r, n, n + 0.253) * k(s, 0.488, 0.033)
  if (!c || t.reduced) return
  let a = e < 0 ? zs : Eo,
    l = k(r, n, n + 0.448),
    i = k(s, -1.237, -0.316),
    d = k(s, -0.26, 0),
    fraction = easeOutCubic(s / 0.54),
    h = (0.38 + 0.61 * l + 0.22 * i) * (1 - 0.54 * fraction),
    angle = t.target ? 0.27 * Math.sin(3.1 * (r - 1.22)) : (1 - i) * (r - 1.22) * 2.91 + 0.507,
    f = t.v(Math.cos(angle) * e, 0, Math.sin(angle) * e),
    from2 = t.point(n, e < 0 ? 'shield' : 'tip'),
    _ = 1.13 + 0.38 * i + 0.29 * e * Math.sin(r * 6.49),
    g = 1.32 + 0.18 * i,
    position = t.offset(from, f, g)
  ;((position.y += _),
    (position.z -= t.target ? 1.14 + 0.74 * (1 - i) : (1 - i) * (0.89 + (1 - l) * 1.28)),
    position.lerp(from2, 1 - l))
  let w = t
    .v()
    .lerpVectors(position, from, d)
    .addScaledVector(f, -1.21 * fraction)
  w.y += (e * 0.96 + 0.91) * fraction
  let from3 = t.target
      ? t.v().subVectors(from, position).normalize()
      : t
          .v()
          .copy(f)
          .negate()
          .addScaledVector(vector33, -0.55 + 0.29 * d + 0.54 * fraction)
          .normalize(),
    V = t.offset(w, from3, -0.6 * h),
    S = t.offset(t.current.root, vector33, 1.25)
  ;(S.lerp(t.v(0, 1.18, -0.73), k(r, 1.66, 2.02)), S.lerp(from2, 1 - l), S.lerp(from, k(s, -0.079, 0.361)))
  let L = r * 4.85 - e * 0.41
  /** @param {Wm.Vector} position2 @param {number} rt */
  function Z(position2, rt) {
    let sine = Math.sin(rt * Math.PI),
      sine2 = Math.sin(6.58 * rt - L),
      cosine = Math.cos(6.58 * rt - L)
    return (
      position2.lerpVectors(S, V, rt),
      position2.addScaledVector(f, h * sine * (0.47 + 0.81 * sine2 * (1 - i) + rt * (1.55 + 0.72 * d))),
      (position2.z += sine * h * (0.68 * cosine * e * (1 - i) - 0.56 * i)),
      (position2.y += sine * h * (0.57 * e * cosine + 0.57 * i + 0.56 * d)),
      position2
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
        .lerp(from3, k(It, 0.76, 0.98))
        .normalize(),
      rt.crossVectors(vector33, P).normalize(),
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
      k(It, 0.016, 0.27) * (1 - 0.66 * fraction)
    )
  })
  for (let J of [-1, 1])
    ct(
      t,
      J === 1 ? Js : a,
      0.58 * Q,
      0.064 * h,
      (rt, Pt) => {
        let angle2 = Pt * 9.16 - 5.16 * r,
          qt = h * J * Math.sin(Math.PI * Pt)
        ;(Z(rt, Pt).addScaledVector(f, 0.49 * qt * Math.cos(angle2)), (rt.y += 0.51 * qt * Math.sin(angle2)))
      },
      36,
    )
  let H = 0.16 + 0.86 * M(s, -0.67, -0.294, -0.075, 0.024),
    G = Q * (1 - j)
  G > 0.003 && sh(t, V, from3, h, a, G, H)
}
var Lo = [0.25, 0.7, 2, 2.367],
  On = [0.824, 1.005, 1.163, 1.347, 1.473, 1.671],
  Zs = /** @type {number} */ (Lo.at(-1)),
  r1 = 0.534,
  Ol = -1.87,
  Wl = 1.52,
  targetTimes2 = [Lo[0], Lo[1], ...On, Lo[2], Zs],
  /** @type {Wm.Socket[]} */ targetAnchors = ['shield', 'tip', 'tip', 'shield', 'tip', 'tip', 'shield', 'tip', 'tip', 'tip'],
  nh = [zs, Eo, Eo]
/** @param {Wm.Frame} t @param {number} o @param {Wm.Vector} s */
function pc(t, o, s) {
  return o === 3 ? s.lerpVectors(t.tip, t.shield, 0.5) : s.copy(o === 0 ? t.shield : t.tip)
}
/** @param {Wm.Track} t @param {number} o */
function Yl(t, o) {
  let s = t.sample(Lo[o])
  return pc(s, o, s.tip.clone())
}
/** @param {Wm.Vector} position @param {number} o */
function rh(position, o) {
  return ((position.x += Ol * o), (position.y = 0.022), (position.z += Wl * o), position)
}
/** @param {Wm.Track} t */
function ch(t) {
  let o = Lo.map((r, index) => Yl(t, index)),
    s = o.slice(0, 3).map((point, index) => {
      let axis = point.clone().sub(t.sample(Lo[index]).root).setY(0).normalize(),
        /** @type {Wm.Actor} */
actor = createActor(113 + index, 'hero', point.x, point.z, Math.atan2(-axis.x, -axis.z))
      return (
        (actor.anchorToCaster = !0),
        {
          point,
          axis,
          enemy: actor,
        }
      )
    }),
    position = /** @type {Wm.Vector} */ (o.at(-1)),
    /** @type {Wm.Actor} */
actor = createActor(112, 'hero', position.x, position.z, Math.PI)
  return (
    (actor.tumbling = !0),
    /** @param {Wm.Preview} r @param {boolean} c */
    (r, c) => {
      let clock = r.clock,
        l = c ? 0.29 : 1,
        i = clock - Zs
      if (
        ((r.actors.length = 1), (actor.opacity = 0.39 * M(clock, 0.473, 0.784, Zs + 0.694, Zs + 1.09)), actor.opacity)
      ) {
        let d = On.findLastIndex((b) => clock >= b),
          time = i >= 0 || d < 0 ? i : clock - On[d],
          h = clampRef(i / r1),
          u = h * (1.36 - 0.36 * h) * l,
          f = M(time, 0, 0.047, 0.058, 0.198) * l,
          m = M(i, r1, 0.61, 0.62, 0.777) * l,
          _ = k(h, 0.16, 0.98) * l,
          pitch = 1.54 * _ + 0.13 * m
        ;((actor.x = position.x + Ol * u),
          (actor.y = l * 4.58 * h * (1 - h) + 0.174 * m + 0.8 * pitch - 0.67 * _),
          (actor.z = position.z + Wl * u + (i < 0 ? 0.14 * f : 0)),
          (actor.yaw = Math.PI - u * 0.91),
          (actor.flash = 0.62 * f + 0.33 * M(i, r1, 0.554, 0.557, 0.624)),
          time < 0 ? setClip(actor, 'idle_combat', clock, !0) : setClip(actor, 'hit_combat_f', time, !1, pitch),
          r.actors.push(actor))
      }
      for (let [d, p] of s.entries()) {
        let { point, axis, enemy } = p,
          time2 = clock - Lo[d]
        if (((enemy.opacity = 0.36 * M(time2, -0.385, -0.078, 0.248, 0.521)), !enemy.opacity)) continue
        let progress = clampRef(time2 / 0.425),
          g = l * 0.81 * easeOutCubic(progress)
        ;((enemy.x = point.x + axis.x * g),
          (enemy.z = point.z + axis.z * g),
          (enemy.y = Math.max(0, point.y - 1.62) * (1 - progress * progress) * k(time2, -0.27, 0) + l * 0.81 * progress * (1 - progress)),
          (enemy.flash = 0.49 * M(time2, 0, 0.016, 0.05, 0.134)),
          time2 < 0 ? setClip(enemy, 'idle_combat', clock, !0) : setClip(enemy, d === 2 ? 'gun_hit' : 'hit_combat_f', time2),
          r.actors.push(enemy))
      }
    }
  )
}
/** @param {number} t */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o */
function ih(t, o) {
  for (let index = 0; index < 3; index++) {
    let e = Lo[index],
      n = t.t - e
    if (n < -0.15 || n >= 0.54) continue
    let r = nh[index],
      c = pc(t.at(e), index, t.v())
    ;(t.trail(e - (index === 2 ? 0.045 : 0.143), e + 0.057, 0.116, 0.41, r, 0.86, index === 0),
      t.flash(c, n, 0.74, r),
      t.burst(c, n, r, 43, 7.6, {
        axis: t.v(index === 1 ? 1 : -1, 0.25, 0.12),
        life: 0.43,
      }),
      index === 2 && (t.wave(t.floor(c), n, 1.49, 0.41, r, 0.86), t.mist(t.floor(c), n * 2.34, 1.07, r, 6)))
  }
  if (!(t.t < 0.683 || t.t > 1.919)) {
    ;(t.trail(0.722, 1.721, 0.076, 0.044, Eo, 0.57), t.trail(0.826, 1.741, 0.076, 0.044, zs, 0.57, !0))
    for (let [s, e] of On.entries()) {
      let n = t.t - e
      if (n < 0 || n > 0.24) continue
      let targetAnchor = targetAnchors[s + 2],
        c = targetAnchor === 'tip' ? Eo : zs,
        a = t.v().lerpVectors(o, t.point(e, targetAnchor), 0.49)
      ;(t.flash(a, n * 2, 0.41, c),
        t.burst(a, n, c, 19, 6.27, {
          life: 0.219,
          seed: s * 11,
        }))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function lh(t, o, s, e) {
  if (s < -0.18 || s > r1 + 0.6) return
  let n = M(s, -0.098, 0.021, 0.068, 0.485),
    fraction = easeOutCubic((s + 0.041) / 0.375),
    fraction2 = easeOutCubic(s / 0.49)
  for (let i of [-1, 1]) {
    let d = i === 1 ? Eo : zs,
      axis = t.v(0.871 * i, 0.74, 0.49 * i).normalize()
    if ((t.trail(Zs - 0.142, Zs + 0.057, 0.127, 0.22, d, 0.75, i < 0), n && !t.reduced)) {
      /** @type {Wm.Curve} */
      let u = (position, g) => {
        let b = (2 * g - 1) * (1.23 + 1.87 * fraction)
        ;(position.copy(o).addScaledVector(axis, b), (position.z += 0.074 * b * b - 0.72 * fraction2), (position.y += 0.37 * fraction2))
      }
      ct(t, d, 1.74 * n, 0.16, u, 34)
      let f = t.v(),
        m = t.v()
      u(f, 0)
      for (let index = 1; index <= 26; index++)
        (u(m, index / 26), t.line(f, m, 0.044 * Math.sin(((index - 0.5) / 26) * Math.PI), Js, n * 1.39), f.copy(m))
    }
    if (
      (t.burst(o, s, d, 54, 12.3, {
        axis,
        spread: 0.76,
        life: 0.55,
        seed: i + 15,
      }),
      s <= 0 || s > 0.781 || t.reduced)
    )
      continue
    let h = k(s, 0.78, 0.136)
    for (let index2 = 0; index2 < 15; index2++) {
      let f = index2 * 17 + i * 138,
        angle = TAU * I(f) + i * 1.52 * fraction2,
        _ = (1.03 + 2.18 * I(f + 1)) * fraction2,
        g = t.v(Math.cos(angle), 0, Math.sin(angle)),
        b = t.offset(o, g, _)
      ;((b.y += (1.21 + I(f + 2) * 2.37) * fraction2 - 9.14 * s * s),
        !(b.y < 0.04) && ((g.y = Math.sin(11 * s + index2)), St(t, b, g.normalize(), 0.238 * h, 0.062 * h, d, h)))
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
/** @param {Wm.Fx} t */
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
  targetTimes: targetTimes2,
  targetAnchors,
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

// ── 双剑说明、图标、音色与逐击特效的关联表。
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
/** @param {string} t @param {string} o @param {string} s @returns {Wm.PathLayer} */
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
var /** @type {Wm.PathLayer} */ $l = {
    paths: [
      ['#181335', 'M44 229L78 184L89 193L56 239L43 240Z', 'gold', 5],
      ['silver', 'M74 186L173 53L208 24L190 67L92 200Z', '#0b0a27', 8],
      ['#ffffff', 'M77 186L175 55L205 28L83 193Z'],
      ['#bdfaff', 'M92 193L186 66L202 39L186 72Z'],
      ['gold', 'M56 155L80 174L98 172L98 195L119 211L96 209L61 178Z', '#190d27', 5],
      ['#fffadd', 'M61 163L81 179L95 176L87 190L66 176ZM51 224L61 227L48 235Z'],
    ],
  },
  /** @type {Wm.IconTable[string]} */ dual_swords_combo_attack_air_all = [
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
  /** @type {Wm.IconTable} */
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
    dual_swords_combo_attack_air_all,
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
  /** @type {Wm.Motion[]} */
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

export { yl, km, mh, Nl }
