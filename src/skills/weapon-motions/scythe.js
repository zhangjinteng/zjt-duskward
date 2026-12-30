// 镰刀动作、视觉节拍、技能说明与战斗装配。技能前缀为 scythe_。
import { defineGetters } from '../../core/exports.ts'
import { c as T, e as M, d as k, f as vector33 } from '../../effects/brush-strokes.js'
import { q as TAU, easeOutCubic, createActor, clamp as clampRef, lerp, setClip } from '../../animation/idle.ts'
import { Bt, Zt, qe, Qo, Gt, Ko, d1, Ft, B, K, Zo, Yo, xs, l1 } from './fists.js'
import { pt } from './shield.js'
import { Tt } from './projectile.js'
import { Ut } from './choreography.js'
import { Ho, as } from './combo.js'

/** @import * as Wm from './contracts.ts' */
var Ac = {}
defineGetters(Ac, {
  details: () => k3,
  icons: () => V3,
  skills: () => z5,
  voice: () => k5,
})
/** @type {Wm.RGB} */
var b5 = [0.058, 0.026, 0.18]
/** @param {Wm.Brush} t @param {Wm.Vector} o @param {number} s @param {number} e */
function h3(t, o, s, e) {
  let { fx: n, power, accent } = t,
    a = e * power,
    right = n.light.right,
    i = n.light.up
  n.veil.flare(o, 0.41 * s, 0.53 * s, b5, 1.67 * a, T.mist, 0.41)
  for (let d of [-1, 1]) {
    let p = n.offset(o, right, d * 0.12 * s),
      h = n.offset(p, right, d * 0.126 * s).addScaledVector(i, 0.093 * s)
    n.line(p, h, 0.041 * s, accent, a * 1.61)
    let u = n.offset(p, i, -0.12 * s)
    ;(Bt(t, u, n.offset(p, i, -0.36 * s), 0.041 * s, e, d),
      Zt(
        t,
        e,
        0.117 * s,
        (f, m, _) => {
          let angle = -0.31 + 3.14 * _
          ;(f
            .copy(o)
            .addScaledVector(right, d * 0.31 * s * Math.sin(angle))
            .addScaledVector(i, s * (0.34 * Math.cos(angle) + 0.21 * (1 - _))),
            m.copy(right).multiplyScalar(-d))
        },
        17,
      ))
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function w1(t, o, s = !1) {
  return (e) => {
    let { fx: n, point, frame, last, age, ground, wind, index, size, side } = e
    qe(e, 1, index + 0.7, 0.31, 0.29, 'tip')
    let f = last ? t : 1
    for (let index2 = 0; index2 < f; index2++) {
      let _ = age - index2 * 0.061,
        g = M(_, -wind, -0.073, 0.16, 0.86)
      if (!g) continue
      let b = Qo(n, (TAU * index2) / f + 0.93 + index),
        w = n.offset(ground, b, size * (1.33 + 0.23 * (index2 % 2))),
        y = s ? w : point,
        V = s ? n.current.tip : w,
        S = k(_, -0.27, 0.73),
        L = n.v().lerpVectors(y, V, S)
      L.y += o * Math.sin(S * Math.PI) + 0.51 * (1 - S)
      let Z = n
        .v()
        .crossVectors(vector33, b)
        .multiplyScalar(Math.sin(Math.PI * S) * 0.79)
      ;(L.add(Z), h3(e, L, size * (0.73 + 0.33 * g), g))
      let Q = n.offset(L, side, 0.27 * Math.sin(_ * 3))
      Gt(e, s ? frame.root : point, Q, b, 0.42, _ + 0.13, 0.72, 0.26)
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @param {number} e @returns {Wm.DrawMelee} */
function ie(t, o, s, e) {
  return (n) => {
    let {
      fx: r,
      point,
      age,
      hand,
      side,
      forward,
      size,
      last,
      velocity,
      tint,
      power,
    } = n
    qe(n, 2, o, 0.44, 0.36)
    let _ = last ? t : 1
    for (let index = 0; index < _; index++) {
      let b = age - index * 0.093,
        w = M(b, -0.043, 0.091, 0.31, 0.76),
        y = r.offset(point, forward, e * size)
      if (
        ((y.y = Math.max(0.19, point.y + s)),
        r.burst(y, b - 0.51, tint, 26, 4.12, {
          axis: velocity,
          gravity: 3.41,
          spread: 0.84,
          life: 0.51,
        }),
        r.illuminate(y, tint, power * M(b, 0.44, 0.5, 0.56, 0.71) * 1.52),
        !w)
      )
        continue
      let angle = o * hand * (1 - 2 * (index % 2)),
        S = k(b, -0.061, 0.65),
        L = r.offset(point, forward, S * e * size)
      L.y = Math.max(0.19, point.y + S * s)
      let Z = (0.43 + easeOutCubic(b / 0.49)) * size
      Zt(
        n,
        w,
        0.37 * size,
        (Q, j, P) => {
          let angle2 = (P - 0.5) * 2.67 + angle * (S - 0.41),
            F = Z * Math.sin(angle2)
          ;(Q.copy(L)
            .addScaledVector(side, Math.cos(angle) * F)
            .addScaledVector(vector33, Math.sin(angle) * F)
            .addScaledVector(forward, Z * (Math.cos(angle2) - 0.91)),
            j.copy(forward).negate().addScaledVector(velocity, -0.36))
        },
        39,
      )
    }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function nn(t, o, s = !1) {
  return (e) => {
    let { fx: n, age, ground, index, side, point, last, wind, size } = e,
      u = M(age, -wind, -0.069, 0.13, 0.69)
    for (let index2 = 0; index2 < (last ? t : 2); index2++) {
      let m = Qo(n, (index2 * TAU) / t + 0.36 * index),
        _ = n.offset(ground, m, 1.72 * size),
        g = age - 0.051 * index2,
        b = n.offset(_, vector33, easeOutCubic(g / 0.49) * o)
      if (
        (Gt(e, _, n.current.tip, m, 0.87, age + wind, wind + 0.12, 0.17),
        Ko(e, ground, _, side, g, 0.032, 0.37, 0.82),
        s && last)
      )
        d1(e, b, g, 3.4, 1.31, index2 % 2 ? -1 : 1)
      else {
        let w = n.offset(b, m, -0.61 * u)
        ;(Bt(e, _, w, u * size * 0.14, u, index2), Gt(e, w, point, side, o * 0.71, g + 0.19, 0.74, 0.19))
      }
    }
  }
}
/** @param {Wm.Melee} t */
function u3(t) {
  let { fx: o, age, frame, accent, power } = t,
    c = M(age, -0.43, -0.071, 0.36, 0.9),
    a = k(age, -0.34, 0.094),
    to2 = k(age, 0.34, 0.84),
    i = o.v().subVectors(frame.root, o.light.eye).normalize(),
    d = o
      .offset(frame.root, vector33, 1.47 + 0.62 * a)
      .addScaledVector(i, 0.67)
      .lerp(o.current.tip, to2),
    right = o.light.right,
    h = 0.42 + a * 1.03 - to2 * 0.94
  h3(t, d, 0.97 * h, c)
  for (let u of [-1, 1]) {
    let f = o.v().copy(d)
    ;(Zt(
      t,
      c * 1.23,
      0.37 * h,
      (m, _, g) => {
        let angle = (g - 0.43) * 3.11
        ;(m
          .copy(d)
          .addScaledVector(right, u * h * (0.17 + 0.87 * Math.cos(angle)))
          .addScaledVector(vector33, h * (0.83 * Math.sin(angle) + 0.77 * g - 0.85))
          .addScaledVector(i, -0.63 * h * g),
          _.copy(right)
            .multiplyScalar(-u * Math.cos(angle))
            .addScaledVector(vector33, -Math.sin(angle)),
          g === 1 && f.copy(m))
      },
      49,
    ),
      o.glint(f, 0.26, accent, power * c))
    for (let index = 0; index < 3; index++) {
      let _ = o.offset(d, right, u * h * (0.63 + 0.171 * index)).addScaledVector(vector33, -h * (0.17 + 0.23 * index)),
        g = o.offset(_, right, u * h * (0.29 + index * 0.03)).addScaledVector(vector33, -h * (0.74 - index * 0.11))
      Bt(t, _, g, 0.094 * h, c * 0.81, index + age)
    }
  }
}
/** @param {Wm.Melee} t */
function f3(t) {
  let { fx: o, age, frame, tint, power } = t,
    c = o.v().subVectors(frame.root, o.light.eye).normalize(),
    a = o.offset(frame.root, vector33, 1.22).addScaledVector(c, 0.49),
    right = o.light.right
  for (let i of [-1, 1]) {
    let d = o.v().copy(right).multiplyScalar(i)
    for (let index = 0; index <= 7; index++) {
      let h = age - index * 0.019,
        u = k(h, -0.29, 0.07),
        f = k(h, 0.26, 0.78),
        m = u * (1 - 0.83 * f),
        _ = M(h, -0.42, -0.02, 0.34, 0.77),
        g = index / 7,
        b = (0.25 + 1.88 * m) * (1.08 - 0.49 * g),
        w = m * (1.16 - 1.94 * g),
        y = o.v().copy(a)
      ;(Zt(
        t,
        _,
        index ? 0.31 : 0.46,
        (V, S, L) => {
          let sine = Math.sin(Math.PI * L)
          ;(V.copy(a)
            .addScaledVector(d, b * L)
            .addScaledVector(vector33, w * L + sine * (0.64 - 0.25 * g) + 0.32 * L * L * L)
            .addScaledVector(c, 0.62 * L - 0.59 * g),
            S.copy(vector33)
              .multiplyScalar(-1)
              .addScaledVector(d, -0.37 * L),
            L === 1 && y.copy(V))
        },
        26,
      ),
        o.reduced || o.veil.flare(y, 0.243, 0.31, tint, _ * power, T.mist, index))
    }
  }
}
/** @param {number} angle @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function Mt(angle, o, s, e = 0) {
  return (n) => {
    let { fx: r, side, forward, size, point, hand, age, power, tint } = n,
      f = M(age, -0.117, 0.038, 0.197, 0.78)
    if (!f) return
    let fraction = easeOutCubic((age + 0.079) / 0.77),
      _ = o * size * (0.19 + fraction),
      g = r.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle)),
      b = r.v().crossVectors(forward, g),
      w = r.offset(point, forward, s * fraction).addScaledVector(vector33, e * fraction)
    if (
      ((w.y = Math.max(0.18, w.y)),
      Zt(
        n,
        f,
        0.4 * _,
        (y, V, S) => {
          let angle2 = (S - 0.5) * 3.64
          ;(y
            .copy(w)
            .addScaledVector(g, hand * _ * Math.sin(angle2))
            .addScaledVector(forward, _ * (Math.cos(angle2) - 0.91))
            .addScaledVector(b, 0.19 * _ * Math.sin(angle2 * 2)),
            V.copy(forward).multiplyScalar(-1).addScaledVector(b, 0.24))
        },
        47,
      ),
      !r.reduced)
    )
      for (let index = 0; index < 9; index++) {
        let angle2 = index * 0.38 - 1.52,
          S = r.offset(w, g, _ * Math.sin(angle2)).addScaledVector(forward, _ * (Math.cos(angle2) - 1.13)),
          L = (0.17 + fraction * 0.19) * size
        r.veil.flare(S, L * 1.16, L, tint, power * f * 0.51, T.mist, index)
      }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function oo(t, o, s, e = !1) {
  return (n) => {
    let { fx: r, age, size, hand, point, power, tint, accent, frame } = n,
      from = e ? r.current.tip : point
    for (let m = 0; m < t; m += r.reduced ? 2 : 1) {
      let _ = age - m * 0.036,
        g = e ? M(_, -0.45, -0.22, 0.024, 0.39) : M(_, -0.08, 0.092, 0.34, 0.94)
      if (!g) continue
      let b = r.v().copy(point)
      Zt(
        n,
        g,
        0.132 * size,
        (y, V, S) => {
          let to2 = k(_ - 0.263 * (1 - S), e ? -0.41 : -0.12, e ? 0.1 : 0.81),
            angle = (m * TAU) / t + hand * (to2 * 5.84 + m * 0.13),
            Q = o * size * (e ? 1 - to2 : to2)
          ;(V.set(Math.cos(angle), 0, Math.sin(angle)),
            y.copy(e ? frame.root : from).addScaledVector(V, Q),
            (y.y += s * size * (e ? 0.44 : to2) + Math.sin(to2 * Math.PI) * 0.28),
            e && y.lerp(from, to2),
            S === 1 && b.copy(y),
            V.multiplyScalar(-1).addScaledVector(vector33, -0.72))
        },
        23,
      )
      let w = g * power * (e ? k(_, 0.21, -0.07) : 1)
      ;(r.glint(b, 0.104 * size, accent, w), r.veil.flare(b, 0.205 * size, 0.26 * size, tint, w, T.mist, m))
    }
  }
}
/** @param {number} t @param {number} angle @returns {Wm.DrawMelee} */
function Yt(t, angle, s = 0) {
  return (e) => {
    let { fx: n, frame, side, point, age, size, hand, phase } = e,
      h = M(age, -0.19, 0.013, 0.21, 0.71),
      u = n.offset(point, vector33, phase * s * size),
      f = n.v().copy(vector33).multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)),
      m = t * size * (0.29 + 0.71 * phase),
      _ = hand * (age * 2 + phase * 3.4) + frame.forward.x
    ;(Ft(e, u, f, h, _, hand * 4.92, 0.17, m * 0.19, m, 0.33 * size),
      Ft(e, u, f, h * 0.71, _ + Math.PI, hand * 3.78, -0.23, m, m * 0.49, 0.19 * size))
  }
}
var /** @type {Wm.RGB} */ sr = [0.21, 0.039, 0.68],
  /** @type {Wm.RGB} */
  er = [0.42, 0.074, 1],
  /** @type {Wm.RGB} */
  nr = [0.012, 0.48, 0.29],
  /** @type {Wm.RGB} */
  Tc = [0.43, 0.031, 0.44],
  /** @type {Wm.RGB} */
  rn = [0.17, 1, 0.53],
  /** @type {Wm.RGB} */
  Ic = [0.74, 0.82, 1],
  /** @type {Wm.RGB} */
  rr = [0.09, 0.73, 1],
  /** @type {Wm.RGB} */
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
var /** @type {Wm.RGB} */ qo = [0.05, 0.94, 0.61],
  /** @type {Wm.RGB} */
  cn = [0.087, 0.016, 0.19],
  /** @type {Wm.RGB} */
  v1 = [0.43, 0.087, 0.91],
  /** @type {Wm.Profile} */ w5 = [
    [-0.36, 0],
    [-0.082, 0.087],
    [0.12, 0.046],
    [0.25, 0],
  ]
/** @param {Wm.Finale} t */
function v5(t) {
  let { fx: o, age, ground, power } = t,
    r = M(age, -1.73, -0.76, -0.11, 0.26)
  if (!r) return
  let to2 = k(age, -0.25, o.target ? 0 : 0.079),
    a = o.offset(ground, vector33, 2.71).addScaledVector(o.light.right, 0.58),
    l = o.v().subVectors(a, o.light.eye).normalize(),
    right = o.light.right,
    d = o.light.up,
    p = o.offset(a, l, 1.14).lerp(ground, to2),
    h = (0.28 + 1.43 * k(age, -1.63, -0.73)) * (1 - 0.89 * to2),
    u = r * power
  for (let index = 0; index < 4; index++) {
    let m = index === 3 ? qo : cn,
      _ = h * (index === 3 ? 1.34 : 1.18)
    o.veil.flare(p, _, _, m, u * (index === 3 ? 0.83 : 1.19), index === 3 ? T.surge : T.mist, index * 0.77)
  }
  for (let index2 = 0; index2 < 7; index2++) {
    let angle = (TAU * index2) / 7 - age * 1.21,
      _ = index2 % 2 ? qo : v1
    o.arc(p, l, h, angle, 0.91, 0.029, _, u * 1.76, 19)
    let g = o.v().copy(right).multiplyScalar(Math.sin(angle)).addScaledVector(d, Math.cos(angle)),
      b = o.offset(p, g, h * 0.98),
      w = o.offset(p, g, h * (index2 % 2 ? 1.31 : 1.22))
    ;(Bt(t, b, w, 0.053, r, age + index2), o.reduced || Ft(t, p, l, r * 0.81, angle, 1.64, 0.29, h, h * 1.31, 0.19))
  }
  o.illuminate(p, qo, u * 1.89)
}
var _3 = 0.074,
  g3 = 0.74
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function b3(t, o) {
  let [s, e, n] = o.hits,
    tip = t.sample(s).tip,
    tip2 = t.sample(e).tip,
    tip3 = t.sample(n).tip,
    root = t.sample(n + g3).root,
    position = root.clone().sub(tip3).setY(0).normalize(),
    position2 = position.clone().cross(vector33),
    p = [0, 3, 5].map((h) => {
      let actor = createActor(114 + h, 'hero', 0, 0, Math.PI),
        base = tip3
          .clone()
          .lerp(root, h / 8)
          .addScaledVector(position2, h ? 0.21 : 0)
      return {
        i: h,
        target: actor,
        base,
      }
    })
  return /** @param {Wm.Preview} h @param {boolean} u */ (h, u) => {
    h.actors.length = 1
    let clock = h.clock,
      m = u ? 0.28 : 1
    for (let { target, i: g, base } of p) {
      let w = clock - n - g * _3
      if (
        ((target.opacity = 0.31 * (g ? M(w, -0.42, -0.12, 0.51, 0.78) : M(clock, 0, 0.23, n + 0.51, n + 0.78))),
        target.opacity <= 0.001)
      )
        continue
      let progress = clampRef(w / 0.51),
        V = g % 2 ? 1 : -1,
        S = easeOutCubic(progress) * (0.72 + 0.28 * m),
        time = g || clock >= n ? w : clock - (clock >= e ? e : s)
      if (!g && clock < n) {
        let Z = clock < e,
          position3 = Z ? tip : tip2,
          position4 = Z ? tip2 : tip3,
          fraction = Z ? k(clock, s, e) : k(clock, e, n)
        ;((target.x = lerp(position3.x, position4.x, fraction)),
          (target.z = lerp(position3.z, position4.z, fraction)),
          (target.y =
            lerp(Math.max(0, position3.y - 1.61), Math.max(0, position4.y - 1.61), fraction) * k(clock, 0, s) + m * 1.49 * fraction * (1 - fraction)))
      } else
        ((target.x = base.x + S * (0.52 * position.x + 0.87 * V * position2.x)),
          (target.z = base.z + S * (0.52 * position.z + 0.87 * V * position2.z)),
          (target.y = m * 3.42 * progress * (1 - progress)))
      ;((target.flash = 0.44 * M(time, 0, 0.032, 0.06, 0.19)),
        time < 0 ? setClip(target, 'idle_combat', clock, !0) : setClip(target, 'hit_combat_f', time),
        h.actors.push(target))
    }
  }
}
/** @param {Wm.Finale} t */
function y5(t) {
  let { fx: o, age, end, ground, frame, power } = t,
    position = o.floor(o.at(end + g3).root, 0.046)
  o.target && ((position.x += ground.x - frame.tip.x), (position.z += ground.z - frame.tip.z))
  let l = o.v().subVectors(position, ground).normalize(),
    i = o.v().crossVectors(vector33, l),
    d = o.v().lerpVectors(ground, position, easeOutCubic(age / 0.65)),
    p = M(age, 0, 0.13, 0.57, 1.56)
  ;(o.light.line(ground, d, 0.19, qo, power * p * 0.57), o.line(ground, d, 0.018, qo, power * p * 2.1))
  for (let index = 0; index < 9; index++) {
    let u = age - index * _3,
      f = M(u, -0.09, 0.028, 0.31, 1.22)
    if (!f) continue
    let m = o.v().lerpVectors(ground, position, index / 8),
      _ = 1.45 + 0.22 * (index % 3),
      g = index % 2 ? 1 : -1,
      fraction = easeOutCubic(u / 0.49),
      w = k(u, -0.09, 0.42)
    if (
      (Zt(
        t,
        f,
        0.4 * _,
        (V, S, L) => {
          let angle = (0.15 + L * 1.21 + w * 0.76) * Math.PI,
            Q = _ * (0.41 + fraction * 0.39)
          ;(V.copy(m)
            .addScaledVector(i, g * Q * Math.cos(angle))
            .addScaledVector(vector33, Q * (0.13 + fraction - Math.sin(angle)))
            .addScaledVector(l, (L - 0.5) * 0.93 + 0.48 * fraction),
            S.copy(i)
              .multiplyScalar(-g * Math.cos(angle))
              .addScaledVector(vector33, Math.sin(angle)))
        },
        49,
      ),
      o.wave(m, u, 1.69, 0.67, index % 2 ? qo : v1, power * 0.72),
      o.burst(m, u, qo, 19, 5.84, {
        axis: vector33,
        spread: 0.68,
        gravity: 3.42,
        life: 0.89,
        seed: index * 31,
      }),
      o.reduced)
    )
      continue
    let y = o.offset(m, i, g * _ * (0.87 - w * 0.63)).addScaledVector(vector33, _ * fraction)
    ;(o.veil.flare(y, 0.43, 0.67, cn, f, T.mist, index), o.glint(y, 0.14, qo, f))
  }
  ;(o.wave(ground, age, 3.21, 0.66, qo, power),
    o.wave(position, age - 0.61, 2.28, 1.14, v1, power),
    o.mist(ground, age, 1.81, cn, 14),
    o.mist(position, age - 0.61, 2.04, qo, 12))
}
/** @type {readonly [number, number, number]} */
var ar = [0.342, 1.194, 1.97]
/** @param {Wm.Vector} t @param {Wm.Vector} position */
function Cc(t, position, s = ar.length - 1) {
  s === ar.length - 1 && t.set(position.x, t.y, position.z)
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.Motion & Wm.Palette} s */
function w3(t, o, s) {
  let e = Yo(t, s)
  ;(t.target && Cc(e.ground, t.target), v5(e), y5(e))
}
/** @param {Wm.Finale} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} angle @param {number} r */
function M5(t, o, s, e, angle, r) {
  let { fx: c, power } = t,
    l = c.v().crossVectors(vector33, s).normalize()
  xs(c, o, s, w5, 4, e, 0.73, v1, qo, r * power)
  for (let i of [-1, 1]) {
    let d = c.offset(o, l, i * 0.29 * e).addScaledVector(vector33, 0.19 * e),
      p = c
        .offset(d, l, i * 0.48 * e)
        .addScaledVector(s, -0.28 * e)
        .addScaledVector(vector33, (0.21 + 0.27 * Math.sin(angle)) * e)
    if (
      (Zt(
        t,
        r,
        0.31 * e,
        (h, u, f) => {
          ;(h
            .lerpVectors(o, p, f)
            .addScaledVector(s, Math.sin(f * Math.PI) * 0.16 * e)
            .addScaledVector(vector33, Math.sin(f * Math.PI) * 0.18 * e),
            u.copy(s).negate().addScaledVector(vector33, -0.51))
        },
        11,
      ),
      !c.reduced)
    )
      for (let index = 0; index < 3; index++) {
        let u = c.v().lerpVectors(d, p, index * 0.28),
          f = c.offset(u, s, e * (-0.29 - 0.073 * index)).addScaledVector(l, i * 0.19 * e)
        c.line(u, f, 0.019 * e, index === 2 ? qo : v1, r * power)
      }
  }
}
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function v3(t, o) {
  let hits = o.hits,
    e = hits.map((hit) => t.sample(hit).tip),
    root = t.sample(/** @type {number} */ (hits.at(-1)) + 0.42).root
  root.z += 1.24
  let actor = createActor(113, 'hero', 0, 0, Math.PI)
  return /** @param {Wm.Preview} c @param {boolean} a */ (c, a) => {
    let clock = c.clock,
      i = hits.findLastIndex((b) => b <= clock),
      time = clock - hits[Math.max(0, i)],
      position = e[Math.max(0, i)],
      position2 = e[i + 1] ?? root,
      u = i === hits.length - 1,
      f = i === hits.length - 2 ? 1.67 : (hits[i] ?? 0),
      fraction = u ? k(time, 0.01, 0.41) : k(clock, f, hits[i + 1]),
      _ = i < 0 ? 0 : (a ? 0.31 : 1) * fraction * (1 - fraction)
    ;((actor.x = lerp(position.x, position2.x, fraction) + (u ? -1 : 1) * _), (actor.z = lerp(position.z, position2.z, fraction)))
    let g = Math.max(0, position.y - 1.38)
    ;((actor.y = lerp(g, u ? 0 : Math.max(0, position2.y - 1.38), fraction) + 1.74 * _),
      (actor.flash = 0.43 * M(time, 0, 0.023, 0.069, 0.18)),
      (actor.opacity = 0.31 * M(clock, 0, 0.17, /** @type {number} */ (hits.at(-1)) + 0.51, /** @type {number} */ (hits.at(-1)) + 0.84)),
      i < 0 ? setClip(actor, 'idle_combat', clock, !0) : setClip(actor, 'hit_combat_f', time),
      (c.actors[1] = actor))
  }
}
/** @param {number} t @param {Wm.Preview} o */
function y3(t, o) {
  let s = M(t, 1.43, 1.86, 2.23, 2.68),
    e = M(t, 1.74, 2.008, 2.061, 2.39),
    n = M(t, 1.81, 1.927, 1.948, 2.038) - M(t, 2.018, 2.124, 2.146, 2.28),
    r = M(t, 1.66, 1.835, 2.21, 2.47),
    lead = 0.04,
    distance = 1.37 + 0.38 * s
  if (!r || !o)
    return {
      distance,
      lead,
    }
  let { x: l, y: i, z: d } = o.hero,
    center = {
      x: l + (-0.09 + 1.52 * n - l) * r,
      y: o.focusHeight(i),
      z: d + lead + (0.48 + 4.93 * e - d - lead) * r,
    }
  return {
    distance,
    lead,
    center,
  }
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.Motion & Wm.Palette} s */
function M3(t, o, s) {
  let e = Yo(t, s),
    { age, point, power, end } = e,
    from = t.offset(t.at(end + 0.42).root, vector33, 1.4),
    to2 = k(age, -0.24, 0.011),
    to3 = k(age, 0.021, 0.44),
    p = t.offset(t.current.root, vector33, 1.46)
  p.lerp(point, to2).lerp(from, to3)
  for (let f = 0; f < 12; f += t.reduced ? 2 : 1) {
    let m = M(t.t, f * 0.083, 0.51 + f * 0.076, end + 0.47, end + 0.99)
    if (!m) continue
    let _ = (f * TAU) / 12 + age * 2.14 + to3 * 2.71,
      g = Qo(t, _, 0.34 * Math.sin(_ * 3 + age)),
      b = (0.97 + (f % 3) * 0.32) * (1 - 0.91 * to2) + to3 * (1.29 + 0.83 * easeOutCubic((age - 0.41) / 0.56)),
      w = t.offset(p, g, b)
    w.y += 0.35 * Math.cos(_ * 2.7 + f) + 0.61 * to3
    let y = t
      .v()
      .crossVectors(vector33, g)
      .addScaledVector(g, -to2 + to3 * 1.73)
      .normalize()
    ;(M5(e, w, y, (0.47 + (f % 3) * 0.11) * m, f + t.t * 11.6, m),
      t.reduced || t.veil.flare(w, 0.27, 0.19, cn, m, T.mist, f))
  }
  let h = M(age, -0.04, 0.081, 0.41, 0.81),
    axis = t.v().subVectors(from, point).normalize()
  for (let index = 0; index < 3; index++)
    Ft(e, point, axis, h, (TAU * index) / 3 + age * 3.73, 7.13, point.distanceTo(from) * to3, 0.071, 1.31, 0.37)
  ;(t.burst(point, age, qo, 69, 9.41, {
    axis,
    life: 0.83,
    gravity: 2.43,
  }),
    t.wave(t.floor(from), age - 0.31, 2.84, 0.71, v1, power),
    t.mist(t.floor(from), age - 0.31, 2.1, cn, 15))
}

// ── 镰刀说明、图标、音色及动作表。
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
/** @type {Wm.IconTable} */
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
  /** @type {Wm.Kit & Wm.Camera} */ V5 = {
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
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function L5(t, o) {
  return S5(t, {
    hits: o.hits,
    contacts: o.contacts,
    impactPoint: (s, e) => o.impactPoint(s, e).setY(0),
  })
}
/** @type {Wm.Motion[]} */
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

// ── 镰刀战斗装配与各招的威力。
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

export { ov, sv, V3 }
