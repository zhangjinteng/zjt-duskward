// 长枪突刺、横扫、技能与战斗装配。技能前缀为 spear_。
// 笔触循环从 0 开始存顶点，index 非零时才读取上一段，结束后保留末端顶点。
import { defineGetters } from '../../core/exports.ts'
import { f as vector33, e as M, d as k, a as vt, c as T, h as I } from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU, createActor, setClip, clamp as clampRef, lerp } from '../../animation/idle.ts'
import { Gt, Bt, Zt, qe, Qo, Ko, d1, xs, Yo, Ft, Zo, B, K, l1 } from './fists.js'
import { ct } from './projectile.js'
import { pt } from './shield.js'
import { Ut } from './choreography.js'
import { Ho, as } from './combo.js'

/** @import * as Wm from './contracts.ts' */
var sa = {}
defineGetters(sa, {
  details: () => T0,
  icons: () => I0,
  skills: () => lu,
  voice: () => au,
})
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function L1(t, o, s, e = 0) {
  return (n) => {
    let {
        fx: r,
        point,
        frame,
        velocity,
        age,
        wind,
        forward,
        size,
        last,
        index,
        side,
        accent,
        power,
      } = n,
      vector = r.v().subVectors(frame.tip, frame.base).normalize()
    ;(vector.dot(forward) < 0.44 && vector.lerp(forward, 0.81).normalize(), vector.addScaledVector(vector33, o).normalize())
    let w = M(age, -wind, -0.044, 0.017, 0.177),
      base = r.current.base,
      tip = r.current.tip,
      S = last ? t : 1 + (index % 2)
    for (let index2 = 0; index2 < S; index2++) {
      let Z = age - index2 * 0.027,
        Q = (index2 - (S - 1) / 2) / Math.max(1, S - 1),
        j = r
          .v()
          .copy(side)
          .multiplyScalar(Q * 1.71)
      Gt(n, base, tip, j, 0.19 * Math.cos(index2 * 3.14), age + wind, wind + 0.064, 0.14)
      let axis = r.offset(vector, side, Q * e).normalize(),
        A = r.offset(point, axis, size * s * easeOutCubic(Z / 0.49)),
        F = r.offset(A, axis, size * -0.71),
        H = M(Z, 0, 0.068, 0.14, 0.49)
      ;(Bt(n, F, A, 0.097 * size, H, index2 + age),
        Zt(
          n,
          H * 0.84,
          0.19 * size,
          (G, J, rt) => {
            ;(G.lerpVectors(point, F, rt).addScaledVector(j, Math.sin(Math.PI * rt) * 0.28),
              J.copy(vector33).addScaledVector(velocity, -0.42))
          },
          18,
        ),
        r.burst(A, Z - 0.27, accent, 12, 3.17, {
          axis,
          spread: 0.47,
          life: 0.38,
          seed: index2 * 7,
        }))
    }
    r.light.line(base, tip, 0.084, accent, 0.63 * w * power)
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function Ge(t, o, s, e = !1) {
  return (n) => {
    let {
      fx: r,
      point,
      age,
      wind,
      ground,
      last,
      tint,
      power,
      index,
      forward,
      side,
    } = n
    if ((qe(n, 2, 0.78, 0.47, 0.28), !!last))
      for (let index2 = 0; index2 < t; index2++) {
        let g = (TAU * index2) / t,
          b = Qo(r, g),
          w = r.offset(ground, b, s),
          y = age - index2 * 0.049,
          V = o * (1 - k(y, -0.27, 0.036)),
          S = r.offset(w, vector33, V).addScaledVector(b, V * 0.17),
          L = r.offset(S, vector33, 0.95).addScaledVector(b, 0.16),
          Z = M(y, -wind, -0.19, 0.134, 0.62)
        ;(Bt(n, L, S, 0.101, Z, age + index),
          Gt(n, point, w, b, 0.67, y, 0.48, 0.19),
          Ko(n, w, r.offset(w, forward, 1.32), side, y, 0.032, 0.21, 0.71),
          e ? d1(n, w, y, o, 1.13, index2 % 2 ? -1 : 1) : r.light.disc(w, 0.61, tint, Z * power * 0.46))
      }
  }
}
/** @param {number} t @param {number} angle @param {number} s @param {number} e @returns {Wm.DrawMelee} */
function dn(t, angle, s, e) {
  return (n) => {
    let {
        fx: r,
        frame,
        age,
        time,
        side,
        velocity,
        tint,
        accent,
        hand,
        size,
        power,
        phase,
        last,
        wind,
      } = n,
      w = r.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle)),
      y = last ? t : 2
    for (let index = 0; index < y; index++) {
      let S = age - 0.036 * index,
        L = index / y,
        Z = M(S, -wind, -0.046, 0.11, 0.59)
      if (!Z) continue
      let Q = r.at(Math.min(r.t, time + 0.1) - 0.051 * index),
        j = r.v().lerpVectors(Q.base, frame.tip, phase * 0.67),
        angle2 = L * TAU + hand * (phase * 2.37 + S),
        A = r.v().copy(w).multiplyScalar(Math.cos(angle2)).addScaledVector(frame.forward, Math.sin(angle2)),
        F = r.offset(j, A, s * size * phase).addScaledVector(vector33, e * phase * L),
        H = r.v().lerpVectors(Q.tip, F, k(S, -0.064, 0.31)),
        G = r.v().lerpVectors(j, H, 0.59)
      ;(Bt(n, G, H, size * 0.08, Z, angle2),
        r.light.line(j, H, 0.029, index % 2 ? tint : accent, 0.82 * power * Z),
        last && Gt(n, H, r.offset(H, velocity, 0.88), A, -0.39, S - 0.13, 0.52, 0.16))
    }
  }
}
/** @param {number} t @returns {Wm.DrawMelee} */
function Yc(t) {
  return (o) => {
    let { fx: s, age, frame, power, tint } = o
    for (let index = 0; index < 5; index++) {
      let l = 1.2 - 0.19 * index,
        i = M(age, -0.48, -0.07, 0.37, 0.98)
      Zt(o, i, 0.41 * i, (d, p, h) => {
        ;(d.copy(s.current.tip).addScaledVector(frame.forward, -h * l * 1.72),
          (d.y += t * (Math.sin(h * 5 + age * 5) * 0.26 - h * 0.31 * index)),
          p.copy(vector33).multiplyScalar(t))
      })
    }
    s.illuminate(s.current.tip, tint, 1.71 * power * M(age, -0.37, 0, 0.34, 0.82))
  }
}
var /** @type {Wm.Profile} */ E5 = [
    [-0.93, 0],
    [-0.72, 0.12, 1.4],
    [-0.58, 0.08],
    [-0.46, 0.18, 1],
    [0, 0],
  ],
  /** @type {Wm.Profile} */ Y5 = [
    [-2.37, 0],
    [-2.18, 0.076, 0.91],
    [-2.05, 0],
  ],
  /** @type {Wm.RGB} */
  y0 = [0.45, 0.94, 1]
/** @param {Wm.Brush} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function pn(t, o, s, e, n, r) {
  let { fx: c, tint, accent, power } = t,
    d = r * power
  if (d < 0.005) return
  let p = c.offset(o, s, -2.22 * e)
  ;(c.light.line(p, o, 0.067 * e, tint, 0.87 * d),
    c.line(p, o, 0.012 * e, y0, d * 1.61),
    xs(c, o, s, E5, 4, e, n, tint, accent, d),
    c.reduced || xs(c, o, s, Y5, 4, e, n, tint, accent, d * 0.89),
    c.glint(c.offset(o, s, -0.71 * e), 0.14 * e, accent, d))
}
/** @param {Wm.Brush} t @param {Wm.Vector} o @param {number} s @param {Wm.Vector} axis */
function K5(t, o, s, axis) {
  let { fx: n, tint, accent, power } = t,
    l = M(s, -0.19, -0.03, 0.043, 0.39),
    i = n.offset(o, vector33, 0.17 + easeOutCubic(s / 0.25) * 2.71)
  ;(n.light.line(o, i, 0.19, tint, power * l, vt.shaft, 0, 1),
    n.wave(o, s, 1.16, 0.53, tint, 0.83 * power),
    n.burst(o, s, accent, 16, 5.4, {
      axis,
      lift: 0.81,
      life: 0.64,
    }))
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.Motion & Wm.Palette} s */
function M0(t, o, s) {
  let e = Yo(t, s),
    { age, ground, tint, accent, power } = e,
    i = M(age, -1.17, -0.48, 0.23, 0.96),
    d = k(age, -0.46, 0),
    p = k(age, -1.09, -0.54),
    h = (2.49 - 1.04 * d) * p + 0.91 * easeOutCubic(age / 0.54)
  t.veil.disc(ground, h, tint, i * power * 0.72, T.seal, age * 0.43)
  let tip = t.at(s.hits[0]).tip,
    f = t.v().lerpVectors(tip, ground, k(age, -0.92, -0.09))
  for (let index = 0; index < 3; index++)
    Ft(e, f, vector33, M(age, -1.05, -0.68, -0.28, 0.11), (index * TAU) / 3 + age * 5, 3.78, 1.01, 0.11, h * 0.87, 0.16)
  for (let g = 0; g < 8; g += t.reduced ? 2 : 1) {
    let b = age - 0.032 * (g % 4),
      w = M(b, -0.89, -0.61, 0.38, 0.92)
    if (!w) continue
    let y = (g * TAU) / 8 + 0.73 * k(b, -0.86, -0.34),
      V = Qo(t, y),
      S = t.offset(V, vector33, 0.48 + k(b, -0.42, 0) * 0.81).normalize(),
      L = t.offset(ground, V, 1.09),
      Z = k(b, -0.31, 0.035),
      Q = (0.42 + 0.79 * Z) * w,
      j = t.offset(L, S, 0.11 + 2.25 * Q).addScaledVector(V, 1.51 * (1 - Z))
    ;(pn(e, j, S, Q, y + b, w), t.reduced || K5(e, L, b, V))
  }
  let m = M(age, -0.063, 0.077, 0.21, 0.71),
    _ = t.offset(ground, vector33, 4.31 * easeOutCubic(age / 0.31))
  ;(pn(e, _, vector33, 1.77 * easeOutCubic(age / 0.32), age * 3.1, m),
    t.light.line(ground, _, 0.62, tint, power * m, vt.shaft, 0, 1),
    t.burst(ground, age, accent, 86, 7.3, {
      axis: vector33,
      spread: 0.81,
      life: 0.91,
      gravity: 3.42,
    }),
    t.wave(ground, age, 3.72, 0.73, y0, power),
    t.mist(ground, age, 2.16, tint, 11))
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function At(t, o, s = 0, e = 0) {
  return (n) => {
    let {
        fx: r,
        frame,
        forward,
        side,
        point,
        size,
        age,
        index,
        accent,
        power,
      } = n,
      vector = r.v().subVectors(frame.tip, frame.base).normalize()
    ;(vector.dot(forward) < 0.57 && vector.copy(forward), vector.addScaledVector(vector33, e).normalize())
    let _ = r.v().crossVectors(vector, side).normalize()
    for (let index2 = 0; index2 < t; index2++) {
      let b = age - index2 * 0.032,
        w = M(b, -0.08, 0.022, 0.122, 0.49)
      if (!w) continue
      let angle = (TAU * index2) / t + index * 1.17 + 0.53,
        V = r.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(_, Math.sin(angle)),
        S = t === 1 ? 0 : 0.33 * size,
        L = r.offset(point, V, S),
        fraction = easeOutCubic((b + 0.05) / 0.52),
        Q = r.offset(L, vector, o * fraction * size).addScaledVector(V, s * fraction * size),
        j = r.offset(Q, vector, -size * (0.48 + 0.2 * fraction)),
        P = r.offset(L, vector, size * (fraction * 0.83 - 1.03))
      ;(r.light.line(P, j, 0.028 * size, accent, w * power * 1.14), Bt(n, j, Q, 0.109 * size, w, angle + fraction * 2))
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function no(t, o, s, e = 0) {
  return (n) => {
    let { fx: r, point, age, side, forward, size, hand, phase } = n,
      u = M(age, -0.225, -0.02, 0.113, 0.61)
    if (!u) return
    let f = r.offset(forward, vector33, e).normalize(),
      m = r.v().crossVectors(f, side),
      _ = r.offset(point, f, size * phase * s),
      g = o * size * (0.33 + k(age, 0, -0.26) * 0.71 + phase)
    for (let index = 0; index < t; index++) {
      let angle = (index * TAU) / t + hand * (1.38 * phase + age),
        y = r.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(m, Math.sin(angle)),
        V = r.offset(_, y, g),
        S = r.offset(_, y, g * 0.64).addScaledVector(f, 0.32 * size)
      ;(Bt(n, V, S, size * 0.066, u, age * 3),
        r.reduced || r.arc(_, f, g * 0.87, angle + 0.074, TAU / t - 0.148, 0.021 * size, n.tint, u * n.power, 14))
    }
  }
}
/** @param {number} angle @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function ro(angle, o, s) {
  return (e) => {
    let { fx: n, side, age, forward, point, size, hand, phase } = e,
      h = n.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle)),
      u = n.v().crossVectors(h, forward),
      f = M(age, -0.1, 0.018, 0.113, 0.58)
    for (let m of [-1, 1])
      Zt(e, f, 0.146 * size, (_, g, b) => {
        let angle2 = (b - 0.5) * 2.58,
          y = size * (0.36 + phase)
        ;(_.copy(point)
          .addScaledVector(h, s * y * hand * Math.sin(angle2))
          .addScaledVector(forward, o * y * (Math.cos(angle2) - 0.59))
          .addScaledVector(u, m * 0.18 * Math.sin(Math.PI * b) * size),
          g.copy(forward).multiplyScalar(-1).addScaledVector(u, -m))
      })
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function k0(t, o, s = !1) {
  return (e) => {
    let { fx: n, age, point, size, tint, power } = e
    for (let d = 0; d < t; d += n.reduced ? 2 : 1) {
      let p = age - d * 0.034,
        h = M(p, -0.24, -0.074, 0.085, 0.54)
      if (!h) continue
      let angle = (d * TAU) / t,
        f = n.v(Math.cos(angle), 0, Math.sin(angle)),
        m = n.offset(n.floor(point), f, o * size),
        _ = n.offset(m, vector33, (1 - k(p, -0.26, 0)) * 2.74),
        g = n.offset(vector33, f, s ? 0.51 : -0.21),
        b = n.offset(_, g, 1.78 * size)
      ;(Bt(e, n.offset(_, g, 0.59 * size), _, 0.134 * size, h, p * 7),
        n.light.line(b, _, 0.056 * size, tint, h * power),
        n.wave(m, p, 0.97 * size, 0.53, tint, power * 0.81))
    }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function lo(t, o) {
  return (s) => {
    let { fx: e, point, forward, age, size, phase, hand } = s,
      d = M(age, -0.18, 0.023, 0.11, 0.65),
      p = e.offset(vector33, forward, o).normalize()
    for (let index = 0; index < 3; index++) {
      let u = (index * TAU) / 3 + hand * phase * 5,
        f = t * size * (0.4 + phase * 0.72)
      Ft(s, point, p, d, u, hand * 3.8, 0.38, f * 0.29, f, size * 0.21)
    }
  }
}
/** @param {Wm.Melee} t */
function J5(t) {
  let { fx: o, age, frame, accent, power } = t,
    c = o.offset(frame.root, vector33, 0.54),
    a = o.v().subVectors(c, o.light.eye).normalize()
  c.addScaledVector(a, 0.62)
  for (let index = -3; index <= 3; index++) {
    let i = age - Math.abs(index) * 0.037,
      d = M(i, -0.37, -0.027, 0.46, 0.95),
      p = k(i, -0.26, 0.093),
      to2 = k(i, 0.38, 0.96),
      angle = index * (0.064 + 0.324 * p - 0.27 * to2),
      f = o
        .v()
        .copy(vector33)
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(o.light.right, Math.sin(angle))
        .addScaledVector(a, 0.097 * index * index)
        .normalize(),
      m = 1.34 + p * (1.28 - 0.083 * Math.abs(index)) - to2 * 1.06,
      _ = o.offset(c, f, m).lerp(o.current.tip, to2)
    ;(pn(t, _, f, m * 0.41, age * 2 + index, d * 1.24),
      o.glint(_, 0.26, accent, d * power * M(i, -0.03, 0.063, 0.144, 0.41)))
  }
}
/** @param {Wm.Melee} t */
function X5(t) {
  let { fx: o, age, frame, tint, power } = t,
    c = k(age, -0.26, 0.08),
    a = k(age, 0.29, 1.08),
    l = M(age, -0.42, -0.059, 0.46, 1.03),
    i = age * (o.reduced ? 2 : 9),
    axis = o.offset(o.light.right, vector33, -1.44).normalize(),
    p = o.offset(frame.root, vector33, 1.18 - 0.92 * c - 0.71 * a).addScaledVector(o.light.right, 1.13 + 0.21 * a),
    h = 0.76 + 0.54 * c
  pn(t, p, axis, h, i, l * 1.49)
  for (let u of [-1, 1]) {
    let f = i + u * 1.57
    ;(Ft(t, p, axis, l, f, 12.9, -1.87 * h, 0.021, 0.69 * c, 0.31),
      o.reduced || Ft(t, p, axis, l * 0.63, f + 0.32, 11.6, -1.76 * h, 0.073, 0.83 * c, 0.13))
  }
  ;(o.glint(p, 0.39, tint, power * l),
    o.burst(p, age - 0.35, tint, 25, 3.76, {
      axis,
      spread: 0.55,
      gravity: 2.1,
      life: 0.54,
    }))
}
var /** @type {Wm.RGB} */ hn = [0.031, 0.167, 1],
  /** @type {Wm.RGB} */
  un = [0.221, 0.069, 1],
  /** @type {Wm.RGB} */
  gr = [0.027, 0.55, 0.81],
  /** @type {Wm.RGB} */
  Kc = [0.056, 0.88, 1],
  /** @type {Wm.RGB} */
  fn = [0.74, 0.94, 1],
  /** @type {Wm.RGB} */
  Jc = [1, 0.61, 0.137],
  /** @type {Wm.RGB} */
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
var /** @type {Wm.RGB} */ Z1 = [0.035, 0.21, 1],
  /** @type {Wm.RGB} */
  Fs = [0.14, 0.91, 1],
  /** @type {Wm.RGB} */
  mn = [0.79, 0.96, 1],
  z1 = 0.5,
  pe = 1.617,
  view2 = {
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
    view: view2,
    /** @param {number} t */
    focus(t) {
      let o = M(t, 1.04, 1.695, 2.24, 2.94)
      return {
        distance: view2.distance + o * 0.43,
        lead: view2.lead + o * 1.96,
      }
    },
  }
function $5() {
  let actor = createActor(110, 'hero', -0.29, 5.29, Math.PI)
  return /** @param {Wm.Preview} o */ (o) => {
    let clock = o.clock,
      e = M(clock, z1, 0.63, 0.68, 1.12),
      n = M(clock, pe, 1.8, 1.86, 2.37)
    ;((actor.z = 5.29 + 0.48 * e - 0.77 * n),
      (actor.y = 0.14 * e + 0.25 * n),
      (actor.opacity = 0.36 * M(clock, 0.01, 0.31, 2.02, 2.49)),
      setClip(actor, 'hit_combat_f', Math.max(0, clock - (clock < pe ? z1 : pe))),
      (o.actors[1] = actor))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {boolean} e */
function S0(t, o, s, e) {
  let n = t.floor(o),
    r = e ? Fs : Z1,
    c = e ? -1 : 1,
    axis = t.v(0, 0, c),
    l = M(s, -0.14, 0.014, 0.087, 0.498)
  if (!l) return
  let i = 0.29 + k(s, -0.074, 0.43) * (e ? 1.41 : 1)
  if (
    (t.veil.plane(o, t.v(1, 0, 0), vector33, i, i, r, l * 1.64, T.surge, s * c),
    t.flash(o, s, e ? 1.07 : 0.84, mn),
    t.wave(n, s, e ? 2.08 : 1.38, 0.49, Fs),
    t.burst(o, s, Fs, 86, 8.2, {
      axis,
      lift: 0.04,
      life: 0.48,
      spread: 1.03,
    }),
    t.burst(o, s, mn, 37, 13, {
      axis,
      lift: 0.13,
      life: 0.45,
      spread: 0.44,
    }),
    t.mist(n, s * 2.4, 1.55, Z1),
    !t.reduced)
  )
    for (let index = 0; index < 3; index++) {
      let p = (TAU * index) / 3 + c * s * 5
      t.arc(o, axis, i * 0.83, p, 1.86, 0.031, mn, l)
    }
}
/** @param {Wm.Fx} t @param {number} o @param {number} s @param {number} e */
function L0(t, o, s, e) {
  if (!e) return
  let n = t.v(-0.27, s > 0 ? 1 : 0.5, s > 0 ? 1.86 : 7.15),
    r = t.v(-0.28, s > 0 ? 0.9 : 0.63, s > 0 ? 7.15 : 1.86),
    c = t.v().lerpVectors(n, r, o)
  if ((t.light.line(n, c, 0.15, Z1, 0.63 * e), t.light.line(n, c, 0.024, mn, 1.72 * e), !t.reduced))
    for (let index = 0; index < 3; index++) {
      let l, i
      for (let index2 = 0; index2 <= 52; index2++) {
        let p = index2 / 52,
          angle = (index * TAU) / 3 + s * (p * 9.3 - t.t * 16.2),
          u = Math.sin(Math.PI * p) * (0.16 + p * 0.28),
          f = t.v(Math.cos(angle), Math.sin(angle), 0),
          m = t.v().lerpVectors(n, c, p).addScaledVector(f, u),
          _ = t.offset(m, f, -0.21 * u)
        ;(index2 && t.veil.quad(/** @type {Wm.Vector} */ (l), m, _, /** @type {Wm.Vector} */ (i), index ? Z1 : Fs, e, T.silk, (index2 - 1) / 52, p), (l = m), (i = _))
      }
    }
}
/** @param {Wm.Fx} t */
function N5(t) {
  let { t: o, current } = t,
    e = t.v(-0.29, 0.94, 5.29),
    n = t.floor(e),
    r = M(o, 0.087, z1, pe, 2.16),
    c = M(o, 0.348, 0.545, 1.56, 1.881),
    a = t.v(-0.29, 0.84, 7.15),
    l = M(o, 0.05, 0.339, 0.455, 0.518) + M(o, 1.59, 1.693, 1.75, 2.25)
  if (
    (t.glint(current.tip, 0.25, Fs, l),
    t.illuminate(current.tip, Z1, l * 1.94),
    t.veil.disc(n, 1.07, Fs, r * 0.69, T.seal, o * 0.57),
    c)
  ) {
    let d = 1.27 * Math.sqrt(c),
      p = t.v(0, 0, 1),
      h = t.v(1, 0, 0)
    t.veil.plane(a, h, vector33, d, d, Z1, c, T.seal, -o * 1.19)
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
      Gt(i, e, current.tip, p, 0.71, o - pe, 0.51, 0.12))
  }
  ;(S0(t, e, o - z1, !1),
    S0(t, t.offset(e, vector33, -0.37), o - pe, !0),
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
  targetTimes3 = [...he, $o],
  xc = [1, -1],
  /** @type {Wm.RGB} */
  Ds = [1, 0.55, 0.114],
  /** @type {Wm.RGB} */
  Hs = [1, 0.93, 0.74],
  /** @type {Wm.RGB} */
  No = [0.13, 0.88, 1],
  /** @type {Wm.RGB} */
  q0 = [0.04, 0.29, 1],
  ta = 0.039,
  wr = 0.415,
  j0 = 1.06
/** @param {Wm.Track} t */
function x5(t) {
  let o = targetTimes3.map((r) => t.sample(r).tip),
    s = [1.5, 1.63, 1.04, 1.37, /** @type {Wm.Vector} */ (o.at(-1)).y],
    position = /** @type {Wm.Vector} */ (o.at(-1)),
    n = xc.map((r, index) => createActor(112 + index, 'hero', r * position.x, position.z, Math.PI))
  return /** @param {Wm.Preview} r @param {boolean} c */ (r, c) => {
    let clock = r.clock,
      l = c ? 0.33 : 1,
      i = he.findLastIndex((p) => clock >= p),
      progress = clampRef((clock - $o) / wr)
    r.actors.length = 1
    for (let index = 0; index < n.length; index++) {
      let actor = n[index],
        u = xc[index],
        time = clock - (index || clock >= $o ? $o : he[Math.max(i, 0)]),
        m = M(time, 0, 0.051, 0.068, 0.163) * l
      if (((actor.opacity = 0.38 * M(clock, index ? 0.718 : 0, index ? 0.964 : 0.144, 1.736, 1.976)), !!actor.opacity)) {
        if (!index && clock < $o) {
          let _ = Math.max(i, 0),
            g = i + 1,
            fraction = i < 0 ? 0 : k(clock, targetTimes3[_], targetTimes3[g]),
            w = lerp(o[_].y - s[_], o[g].y - s[g], fraction)
          ;((actor.x = lerp(o[_].x, o[g].x, fraction)),
            (actor.y = w * k(clock, 0, Nc[0]) + Math.sin(fraction * Math.PI) * l * (g === he.length ? 0.43 : 0.074)),
            (actor.z = lerp(o[_].z, o[g].z, fraction) + 0.079 * m * (1 - fraction)))
        } else {
          let _ = l * easeOutCubic(progress)
          ;((actor.x = u * (position.x + j0 * _)), (actor.y = 4 * progress * (1 - progress) * l * 0.68), (actor.z = position.z + 0.53 * _))
        }
        ;((actor.yaw = Math.PI + 0.4 * u * (index ? 1 : k(clock, /** @type {number} */ (he.at(-1)), $o))),
          (actor.flash = 0.55 * m),
          time < 0 ? setClip(actor, 'idle_combat', clock, !0) : setClip(actor, 'hit_combat_f', time),
          r.actors.push(actor))
      }
    }
  }
}
/** @param {number} t */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {number} c @param {number} a @param {number} l */
function oa(t, o, s, e, n, r, c, a, l) {
  if (c < 0.004) return
  let position = t.v().subVectors(s, o),
    d = t.v(-position.y, position.x, 0.25 * position.y).normalize(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v()
  for (let index = 0; index <= l; index++) {
    let _ = index / l,
      g = 4 * _ * (1 - _),
      b = n * g * (1.49 - _)
    ;(u
      .copy(o)
      .addScaledVector(position, _)
      .addScaledVector(d, g * e - b),
      (u.z += 0.58 * n * g),
      f.copy(u).addScaledVector(d, 2 * b),
      index && t.veil.quad(p, u, f, h, r, c, T.feather, (index - 1) / l, _, a),
      p.copy(u),
      h.copy(f))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n */
function ou(t, o, s, e, n) {
  let position = t.v().subVectors(o, s).normalize(),
    c = t.v(-position.y, position.x, 0.26 * position.y).normalize(),
    a = t.v().crossVectors(position, c).normalize(),
    l = t.offset(s, position, 0.47 * e),
    i = t.offset(s, position, 0.32 * e),
    d = t.v(),
    p = t.v()
  for (let index = 0; index <= 4; index++) {
    let u = index % 2 ? a : c
    ;(p.copy(i).addScaledVector(u, (index % 2 ? 0.054 : 0.113) * (index % 4 < 2 ? e : -e)),
      index && (t.veil.quad(s, d, l, p, Ds, n, T.gilt, 0, 1, index), t.line(s, p, 0.012 * e, Hs, n)),
      d.copy(p))
  }
  ;(t.line(l, o, 0.032 * e, No, n * 0.61), t.glint(l, 0.082 * e, Hs, n))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function su(t, o, s, e) {
  if (t.reduced || !e) return
  let n = t.t,
    r = 0.41 + 0.59 * k(n, 0.19, 0.612),
    c = k(n, 0.833, 1.086),
    position = t.offset(o, vector33, r * (0.88 + 0.31 * c))
  ;((position.x += s * r * (1.18 - 0.52 * c)), (position.z += 0.34 * s - 0.5 * c))
  for (let index = 0; index < 7; index++) {
    let i = index / 6,
      d = t.v().lerpVectors(o, position, 0.08 + 0.78 * i),
      position2 = t.offset(d, vector33, r * (i * 0.76 - 0.58 + c))
    ;((position2.x += s * r * (0.77 + i * 0.42 - 0.46 * c)),
      (position2.z += 0.25 * s - 0.19),
      oa(t, d, position2, s * 0.11 * r, 0.145 * r, index % 3 ? No : Hs, e * 0.94, n * 2 - i, 12))
  }
  ;(ct(t, Ds, e, 0.085, (l, i) => {
    ;(l.lerpVectors(o, position, i), (l.y += 0.22 * Math.sin(i * Math.PI)))
  }),
    t.glint(position, 0.153, Hs, e))
}
/** @param {Wm.Vector} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function Q0(t, o, s, e, n, r) {
  ;(t.lerpVectors(o, s, r * r * (3 - 2 * r)), (t.y = (1 - r) ** 3 * o.y + 3 * r * (1 - r) * e + r ** 3 * n))
}
/** @param {Wm.Fx} t @param {Wm.Vector} position @param {number} s @param {number} e @param {number} n */
function eu(t, position, s, e, n) {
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
    position2 = t.offset(h, vector33, f * (0.91 * r - 0.14 + 0.19 * u + r * m))
  ;((position2.x += s * (0.24 + 0.78 * r) * f), (position2.z += 0.23 * s * r - 0.24))
  let g = (1.54 + 2.53 * r - 0.81 * r * r) * f,
    position3 = t.offset(h, vector33, f * (-1.08 + 2.71 * r * r + 0.38 * u + m))
  ;((position3.x += s * g), (position3.z += g * s * 0.316 - 0.94 + 0.51 * r - 0.46 * (1 - i)))
  let w = t.v().copy(position3),
    y = t.v(s * (position.x + 1.65 * r), 0.043, position.z + 0.55 * s * r - 0.48 * r * r),
    to2 = k(t.t, c - 0.048, c + 0.194),
    S = clampRef((t.t - c) / (a - c)),
    L = 4.32 + 0.76 * r,
    fraction = clampRef(l / ta)
  Q0(position3, w, y, L, lerp(position.y, y.y, fraction), S)
  let Q = (1.79 + 0.38 * r) * (0.63 + 0.37 * k(l, -0.097, 0.04) - 0.76 * k(l, 0.137, 0.463)),
    from = t.offset(position3, vector33, Q)
  ;((from.x += s * (0.19 + 0.23 * r)), (from.z -= 0.27), position2.lerp(from, to2))
  let P = e % 2 ? No : q0,
    A = k(p, 0.36, 0.91) * 1.74 - 0.46 * r - 0.08,
    F = s * (0.28 - 0.48 * r) * f * (1 - to2)
  if (
    (oa(t, position2, position3, F, f * (0.274 - 0.171 * to2), P, d * 1.11, A, t.reduced ? 10 : 20),
    ou(t, position2, position3, f * (1 - 0.47 * k(l, 0.12, 0.43)), d),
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
        Q0(Pt, w, y, L, position.y, qt)
      },
      18,
    )
  }
  let G = l - ta
  if (G < 0) return
  let axis = t.v(s, 0.41, -r)
  ;(t.glint(y, 0.32, Hs, d * k(G, 0.21, 0)),
    t.wave(y, G, 0.82 + 0.39 * r, 0.35, P, 0.92),
    t.burst(y, G, Ds, 17, 5.5, {
      axis,
      lift: 0.61,
      life: 0.47,
      seed: e * 111 + s,
    }))
}
/** @param {Wm.Fx} t @param {number} o @param {number} s @param {number} e */
function nu(t, o, s, e) {
  let n = t.t - o
  if (n < -0.11 || n > 0.295) return
  let { tip, base } = t.at(o),
    axis = t.v().subVectors(tip, base).normalize(),
    l = s % 2 ? Ds : No,
    i = M(n, -0.094, -0.018, 0.026, 0.167)
  if (
    (t.glint(t.current.tip, 0.19, l, e * i),
    t.flash(tip, n * 1.34, 0.56, l),
    t.burst(tip, n, l, 27, 7.2, {
      axis,
      spread: 0.62,
      life: 0.29,
      seed: s * 71,
    }),
    !i || t.reduced)
  )
    return
  let d = t.offset(tip, axis, -1.71),
    p = t.offset(tip, axis, 0.75 * easeOutCubic((n + 0.022) / 0.18))
  ;(t.line(d, p, 0.047, Hs, 0.81 * i),
    t.arc(tip, axis, 0.13 + 0.38 * easeOutCubic((n + 0.074) / 0.226), s + 4 * n, 5.63, 0.024, l, i))
}
/** @param {Wm.Fx} t @param {Wm.Vector} position @param {number} s @param {number} e @param {number} n */
function ru(t, position, s, e, n) {
  let r = t.v(position.x * s, position.y, position.z)
  t.flash(r, e, 0.97, Hs)
  let c = t.floor(r, 0.041),
    a = e - ta,
    axis = t.v(s, 0.51, 0.28)
  if (
    (t.burst(r, e, No, 31, 6.2, {
      axis,
      lift: 0.61,
      life: 0.49,
      seed: s * 70,
    }),
    a < 0)
  )
    return
  ;(t.wave(c, a, 2.46, 0.48, Ds, n), t.mist(c, a * 1.85, 1.63, q0, 7))
  let i = t.v(s * (position.x + j0 * n), 0.039, position.z + 0.53 * n)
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
    for (let index = 0; index < 13; index++) {
      let p = 293 + s * index * 13,
        h = a - 0.14 * I(p),
        u = M(h, 0, 0.06, 0.161, 0.49 + 0.17 * I(p + 1))
      if (!u) continue
      let fraction = easeOutCubic(h / 0.711),
        angle = (I(p + 2) - 0.5) * 2.86,
        _ = 0.98 + 1.23 * I(p + 3),
        g = t.v(Math.cos(angle) * s, 0, Math.sin(angle)),
        b = t.offset(c, g, _ * fraction)
      b.y += (0.59 + 1.64 * I(p + 4)) * 4 * fraction * (1 - fraction)
      let w = t.offset(b, g, -0.61 * u)
      ;((w.y += 0.39 * (2 * fraction - 1)), oa(t, w, b, 0.091 * s, 0.078, index % 3 ? Ds : No, u, fraction, 9))
    }
}
/** @param {Wm.Fx} t */
function cu(t) {
  let o = t.t - $o,
    s = t.reduced ? 0.33 : 1,
    e = t.point($o, 'tip')
  for (let index = 0; index < he.length; index++) nu(t, he[index], index, s)
  let n = M(t.t, 0.698, 0.857, 0.929, 1.097)
  ;(t.glint(t.current.tip, 0.34, Hs, n * s),
    t.illuminate(t.current.tip, No, n * s * 1.47),
    t.trail(0.931, 1.054, 0.122, 0.12, No, 0.63 * s),
    t.trail(1.087, 1.254, 0.146, 0.23, Ds, 0.86 * s))
  for (let r of xc) {
    for (let a = 0; a < 6; a += t.reduced ? 2 : 1) eu(t, e, r, a, s)
    let c = t.offset(t.current.chest, vector33, 0.041)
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
  targetTimes: targetTimes3,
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

// ── 长枪说明、图标、音色及动作表。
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
/** @type {Wm.IconTable} */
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
  /** @type {Wm.Kit & Wm.Camera} */ C0 = {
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
/** @param {number} t @param {Wm.Preview} o */
function iu(t, o) {
  let { distance, lead } = C0
  if (!o)
    return {
      distance,
      lead,
    }
  let { x: n, y: r, z: c } = o.hero,
    a = M(t, 0.04, 0.51, 1.08, 1.72),
    center = {
      x: n,
      y: o.focusHeight(r) + 0.63 * a,
      z: c + lead,
    }
  return {
    distance: distance + 0.13 * a,
    lead,
    center,
  }
}
/** @type {Wm.Motion[]} */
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

// ── 长枪战斗装配与各招的威力。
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

export { sM, eM, I0 }
