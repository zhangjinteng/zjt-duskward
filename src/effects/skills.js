// 根据招式阶段与当前姿态计算特效位置。切换武器或重绘时保持动作时间与挂点采样一致。
/** @import * as ContractsTypes from '../skills/weapon-motions/contracts.ts' */
/** @import * as THREE from 'three' */
import {
  hammerSkillInfoData,
} from './hammer-descriptions.ts'
import {
  E as at,
  F as It,
  H as j,
  I as Ut,
  J as ke,
  K as ye,
  L as E,
  M as _t,
  N as Ot,
  O as rt,
  P as Z,
  Q as Kt,
  R as N,
  S as Y,
  T as ve,
  U as ze,
  V as ut,
  W as Se,
  X as Wt,
  _ as Me,
  a as de,
  aa as xe,
  b as R,
  c as he,
  ca as Ve,
  d as A,
  e as D,
  ea as Le,
  f as et,
  g as zt,
  ga as Ze,
  h as B,
  i as pe,
  j as X,
  k as St,
  n as _e,
  o as ue,
  p as ot,
  q as me,
  r as pt,
  s as L,
  t as q,
  u as ge,
  v as fe,
  w as we,
  x as be,
} from '../skills/weapon-motions.js'
import { a as ht, c as vt, d as V, e as y, f as vector3, h as st } from './brush-strokes.js'
import { createActor, setClip, clamp, easeOutCubic, q as TAU } from '../animation/idle.ts'
import { defineGetters } from '../core/exports.ts'
var Qe = {
  nodachi_skill_01: {
    role: 'Rising combo',
    cooldown: 3.8,
    range: 7,
    description: 'Step forward through three rising cuts. The final arc catches enemies beside your target.',
  },
  nodachi_skill_02: {
    role: 'Stance break',
    cooldown: 5.4,
    range: 9,
    description: 'Drive forward with two cuts and crack the ground on the third to break a guarded line.',
  },
  nodachi_skill_03: {
    role: 'Delayed burst',
    cooldown: 5.8,
    range: 11,
    description: 'Cut once and hold the second strike. Release as a retreating enemy comes to a stop.',
  },
  nodachi_skill_04: {
    role: '突进',
    cooldown: 3.2,
    range: 10,
    description: 'Dash through the target with a fast draw cut and return before the next swing.',
  },
  nodachi_skill_05_sequence: {
    role: '蓄力横扫',
    cooldown: 4.8,
    range: 4,
    description: 'Hold to widen the sweep. Release in the middle of a group for a burst in every direction.',
  },
  nodachi_skill_06_sequence: {
    role: 'Whirling guard',
    cooldown: 4.8,
    range: 4.4,
    description: 'Hold the blade in a protective circle. Release as enemies close in to sweep around you.',
  },
  nodachi_ultimate_attack_all: {
    role: '终结技',
    cooldown: 0,
    range: 9,
    description:
      'Summon two echoes for twelve crossing cuts. Their diving slam ignites three pillars to interrupt a dangerous cast.',
  },
  nodachi_ultimate_attack_air_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 9,
    description:
      'Carry two echoes above a group. Their crossing cuts fold into a diving burst that hits the landing area.',
  },
  nodachi_combo_attack_01_all: {
    role: 'Melee flurry',
    cooldown: 4.5,
    range: 6,
    description: 'Advance through six cuts and sweep wide at the end to catch a second target.',
  },
  nodachi_combo_attack_02_all: {
    role: 'Rising pursuit',
    cooldown: 6.4,
    range: 9,
    description: 'Lift the enemy with quick opening cuts and follow through with an explosive final strike.',
  },
  nodachi_combo_attack_03_all: {
    role: 'Heavy pursuit',
    cooldown: 8,
    range: 15,
    description: 'Chase a distant enemy through a long series of cuts. The last blow splits the ground.',
  },
  nodachi_combo_attack_04_all: {
    role: 'Rolling attack',
    cooldown: 6.6,
    range: 8.5,
    description: 'Roll into a flurry and finish with a whirlwind when enemies close around you.',
  },
  nodachi_combo_attack_05_all: {
    role: 'Storm combo',
    cooldown: 7.6,
    range: 14,
    description:
      'Keep advancing through repeated swings. Lightning catches the target after a pause in the chain.',
  },
  nodachi_combo_attack_air_all: {
    role: 'Aerial pursuit',
    cooldown: 5.8,
    range: 12,
    description: 'Follow an airborne enemy with six cuts and cross the blades of light on the final hit.',
  },
  nodachi_combo_attack_air_wave_all: {
    role: 'Aerial wave',
    cooldown: 3.8,
    range: 5,
    description: 'Send four quick waves forward from the air to reach targets beyond the blade.',
  },
  nodachi_combo_attack_wave_all: {
    role: 'Ranged slashes',
    cooldown: 4.8,
    range: 6,
    description: 'Hold your ground and send out cutting waves. Line up enemies for the piercing finish.',
  },
}
var ee = /** @type {ContractsTypes.IllustratedCatalog} */ ({})
defineGetters(ee, {
  details: () => Qe,
  icons: () => Te,
  skills: () => Ye,
  voice: () => We,
})
function Mt(/** @type {ContractsTypes.Slash} */ d, /** @type {number} */ t, /** @type {number} */ i) {
  let { fx: e, charge, windup, forward, size, index } = d
  if (!charge) return
  let { base, tip } = e.current,
    g = et(d, t + (index % 2 ? Math.PI : 0)),
    u = et(d, t + 1.57),
    r = i * size * (1.1 - 0.85 * windup)
  zt(d, charge * 0.86, 34, (h, m, _, f) => {
    let angle = 3.75 * _ + windup
    ;(h
      .lerpVectors(base, tip, _)
      .addScaledVector(g, r * Math.cos(angle))
      .addScaledVector(u, r * Math.sin(angle))
      .addScaledVector(forward, -0.43 * f),
      m
        .copy(h)
        .lerp(base, 0.24 * f)
        .addScaledVector(g, -0.26 * r * f))
  })
}
function xt(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i) {
  return (/** @type {ContractsTypes.Slash} */ e) => {
    let { age, size, fx: s, swing, point, last, side, forward } = e
    if ((Mt(e, d, i), age <= 0 || age > 0.81)) return
    let u = s.offset(point, swing, -0.71 * size),
      r = last ? 7 : 3
    for (let index = 0; index < r; index++) {
      let m = age - index * 0.023,
        _ = index / (r - 1) - 0.5,
        f = et(e, d + _ * i * 1.91),
        b = s.offset(point, swing, size * 1.56).addScaledVector(side, _ * 2.45),
        k = s
          .offset(point, f, size * (1.17 + i))
          .addScaledVector(vector3, t * size)
          .addScaledVector(forward, 0.86 + _ * size)
      ot(e, u, b, k, m / 0.39, size * (0.19 + _ * 0.13), 0.89)
    }
  }
}
function Et(/** @type {number} */ d, /** @type {number} */ t) {
  return (/** @type {ContractsTypes.Slash} */ i) => {
    let { fx: e, age, power, size, point, forward, side, tint, last } = i,
      u = e.floor(point, 0.045)
    Mt(i, -1.32, t * 0.23)
    for (let r of [-1, 1]) {
      let h = e.offset(u, side, r * d * size),
        m = e.offset(h, vector3, 0.81 * size).addScaledVector(forward, -0.47)
      if ((ot(i, h, m, e.current.tip, i.windup * 1.44, 0.126, 0.78), !(age <= 0)))
        for (let index = 0; index < (last ? 4 : 1); index++) {
          let f = age - 0.068 * index,
            b = e.offset(h, forward, (index + 1) * t * 0.24 * size),
            k = e.offset(b, vector3, (0.67 + 0.24 * index) * size).addScaledVector(side, r * (0.63 - index * 0.09))
          ;(pt(i, index ? h : point, b, side, f, 0.12, 0.028),
            ot(i, b, k, e.offset(k, forward, 1.48), f / 0.37, 0.25, 0.84),
            e.burst(b, f, tint, 9, 3.6 * power, {
              axis: vector3,
              spread: 0.81,
              life: 0.54,
            }))
        }
    }
  }
}
function Yt(/** @type {number} */ d, /** @type {number} */ t) {
  return (/** @type {ContractsTypes.Slash} */ i) => {
    let {
        fx: e,
        point,
        charge,
        side,
        age,
        forward,
        size,
        time,
        swing,
        tint,
        power,
      } = i,
      base = e.at(time - 0.18).base,
      m = e.offset(point, forward, d * size),
      _ = e.offset(point, side, t * size).addScaledVector(vector3, 0.78)
    if (charge) {
      let f = e.offset(e.current.tip, forward, d * charge)
      e.light.line(e.current.tip, f, 0.021, tint, power * charge * 1.67)
    }
    ;(ot(i, base, _, m, (age + 0.16) / 0.31, 0.23 * size, 0.94),
      ot(i, m, e.offset(_, swing, -t), point, (age - 0.097) / 0.27, -0.16, 0.91),
      pt(i, m, point, side, age - 0.28, 0.17, 0.023))
  }
}
function qt(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i) {
  return (/** @type {ContractsTypes.Slash} */ e) => {
    let { fx: a, age, frame, side, size, charge, forward, last, power, accent } = e
    Mt(e, i, 0.91)
    let fraction = easeOutCubic(age / 0.78),
      m = a.offset(frame.root, vector3, 0.47),
      _ = y(age, -0.117, 0.057, 0.24, 0.93)
    if (!_ && !charge) return
    let f = last ? d : 3
    for (let index = 0; index < f; index++) {
      let angle = (index * TAU) / f + i * (a.reduced ? 0.31 : fraction),
        v = a.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(forward, Math.sin(angle)),
        M = a.v().crossVectors(vector3, v),
        P = size * (0.76 + 1.81 * fraction),
        U = a.offset(m, v, P).addScaledVector(vector3, t * fraction + 0.34 * Math.cos(3 * angle))
      if ((me(e, U, M, vector3, 0.29 + size * 0.82 * fraction, 0.133, _ + 0.47 * charge), _)) {
        let K = a.offset(U, M, 0.81 * size).addScaledVector(vector3, -t * 0.29)
        a.light.line(K, U, 0.027, accent, power * _)
      }
    }
  }
}
function Ce(/** @type {ContractsTypes.Slash} */ d) {
  let { last, fx: i, point, side, age, size } = d
  Mt(d, 0.52, 1.84)
  let l = i.offset(point, vector3, last ? 4.93 : 1.41).addScaledVector(side, 0.76)
  if ((pt(d, l, point, side, age, 0.41 * size, 0.044 * size), !!last))
    for (let c of [-1, 1]) {
      let n = i.offset(i.floor(point), side, c * 2.21)
      ;(pt(d, point, n, d.forward, age - 0.086, 0.24, 0.037), pt(d, l, n, side, age - 0.16, 0.35, 0.033))
    }
}
function Jt(/** @type {number} */ d, /** @type {number} */ t) {
  return (/** @type {ContractsTypes.Slash} */ i) => {
    let { fx: e, point, age, index, forward, last, size, accent, power } = i,
      u = d * (index % 2 ? -1 : 1)
    Mt(i, u, 1.19)
    let r = e.offset(point, forward, (last ? 3.26 : 2.31) * size)
    r.y = Math.max(0.11, r.y - t)
    for (let h of [-1, 1]) {
      let m = et(i, u),
        _ = e.offset(point, m, h * 2.39 * size).addScaledVector(forward, 1.9)
      ot(i, point, _, r, age / 0.33, 0.193 * h, 0.97)
      let f = e.offset(r, m, 1.52 * h)
      ot(i, r, f, e.offset(f, forward, 0.82), (age - 0.304) / 0.22, 0.146, 0.86)
    }
    e.glint(r, 0.28 * size, accent, power * y(age, 0.234, 0.31, 0.359, 0.58))
  }
}
var /** @type {[ContractsTypes.RGB,ContractsTypes.RGB]} */ Nt = [
    [1, 0.069, 0.019],
    [1, 0.59, 0.15],
  ],
  /** @type {[ContractsTypes.RGB,ContractsTypes.RGB]} */ Xt = [
    [0.92, 0.016, 0.043],
    [1, 0.31, 0.12],
  ],
  /** @type {[ContractsTypes.RGB,ContractsTypes.RGB]} */ Tt = [
    [0.86, 0.032, 0.19],
    [1, 0.52, 0.48],
  ],
  /** @type {[ContractsTypes.RGB,ContractsTypes.RGB]} */ Oe = [
    [0.99, 0.015, 0.068],
    [0.56, 0.39, 1],
  ],
  /** @type {[ContractsTypes.RGB,ContractsTypes.RGB]} */ $t = [
    [1, 0.16, 0.051],
    [1, 0.76, 0.35],
  ]
function Lt(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i, /** @type {number} */ e) {
  return (/** @type {ContractsTypes.Slash} */ a) => {
    let { fx: o, point, forward, size, age, power, accent } = a,
      u = y(age, -0.12, 0.056, 0.22, 0.82)
    if (!u) return
    let fraction = easeOutCubic((age + 0.12) / 0.86),
      from = o.offset(point, forward, fraction * 0.41),
      m = t * size * (0.12 + fraction),
      _ = i * fraction * (o.reduced ? 0.28 : 1),
      f = et(a, e),
      b = et(a, e + Math.PI / 2)
    for (let index = 0; index < d; index++) {
      let v = _ + (index * TAU) / d
      zt(a, u * 0.84, 26, (U, K, tt, yt) => {
        let angle = v + ((tt * TAU) / d) * 1.18,
          ne = m * (0.54 + 0.46 * tt + 0.24 * fraction * tt * tt)
        ;(U.copy(from)
          .addScaledVector(f, ne * Math.cos(angle))
          .addScaledVector(b, ne * Math.sin(angle))
          .addScaledVector(forward, m * (0.27 - 0.58 * tt)),
          K.copy(U)
            .lerp(from, 0.43 * yt)
            .addScaledVector(forward, -0.18 * yt))
      })
      let angle = v + (0.59 * TAU) / d,
        P = o.offset(from, f, m * 0.86 * Math.cos(angle)).addScaledVector(b, m * 0.86 * Math.sin(angle))
      o.glint(P, 0.098 * size, accent, power * u)
    }
  }
}
function mt(/** @type {number} */ d, /** @type {number} */ t) {
  return (/** @type {ContractsTypes.Slash} */ i) => {
    let { fx: e, point, size, power, forward, side, tint, accent, age } = i,
      u = y(age, -0.083, 0.024, 0.158, 0.58)
    if (!u) return
    let fraction = easeOutCubic((age + 0.083) / 0.42),
      h = e.offset(point, forward, -0.41 * size)
    for (let m of [-1, 1]) {
      let _ = e.offset(point, forward, d * fraction * size).addScaledVector(side, t * fraction * m * size)
      _.y = 0.056
      let f = e.floor(h, 0.045)
      ;(zt(i, 0.86 * u, 32, (b, k, v, M) => {
        ;(b.lerpVectors(f, _, v).addScaledVector(side, 0.14 * m * M),
          k.copy(b).addScaledVector(vector3, size * (0.18 + 0.21 * Math.sin(9 * v + age * 4) ** 2) * M))
      }),
        e.light.line(h, _, 0.074 * size, tint, 0.47 * power * u),
        e.glint(_, 0.21 * size, accent, power * u))
    }
  }
}
function Ke(/** @type {ContractsTypes.Slash} */ d) {
  let { fx: t, age, frame, size, accent, tint } = d,
    l = y(age, -0.5, -0.22, 0.015, 0.38)
  if (!l) return
  let c = V(age, -0.19, 0.28),
    n = t.offset(frame.root, vector3, 0.24 + c * 0.5)
  for (let index = 0; index < 3; index++) {
    let g = (index * TAU) / 3 + age * (t.reduced ? 1 : 7)
    pe(d, n, size * (1.42 + c), g, 3.14, 1.16 - 0.73 * c, 0.38, l * 0.76, index ? tint : accent)
  }
}
var gt = B(1.09, 1.66, 0.76, -0.59),
  ft = B(2.07, 1.56, 0.88, 0.66),
  it = B(0.26, 1.46, 1.06, 0.48),
  nt = B(2.98, 1.54, 0.91, -0.55),
  Vt = X(0.61, 1.87, 0.87),
  te = B(0.08, 2.26, 1.07, 0.42),
  wt = B(-1.36, 1.65, 1.34, -0.63),
  qe = Lt(3, 1.25, 2.4, 0.26),
  jt = B(-0.77, 1.41, 1.14, -0.89),
  J = (/** @type {number} */ d, /** @type {number} */ t) => B(d, t, 4.35, 0.39, 0.7),
  H = {
    risingCuts: R(Nt, xt(1.34, 0.78, 1.12), gt, ft, A(te, D(0.09, gt))),
    breakingSlash: R(Xt, Et(0.93, 2.62), it, wt, A(mt(2.9, 1.17), D(0.06, wt))),
    delayedCut: R(Tt, Yt(1.94, 1.53), nt, A(St(1.82, 1.42, -1), Lt(2, 1.53, -3.2, 0.68), D(0.16, it))),
    drawStrike: R($t, Yt(2.34, -0.66), A(B(0.02, 2.12, 0.42, 0.13), D(0.13, B(3, 1.61, -2.45, -0.31)))),
    chargedSweep: R(Nt, qt(10, 0.14, 1.31), X(1, 1.2), A(St(1.55, 0.52), X(0, 2.31), D(0.09, te))),
    whirlingGuard: R(Tt, qt(6, 1.77, -2.91), Vt, A(Ke, X(-1, 2.23, 0.96))),
    quickCuts: R(Xt, xt(0.08, 0.11, 1.47), nt, wt, it, nt, gt, A(te, D(0.094, X(1, 2.01, -0.64)))),
    risingChain: R(
      $t,
      xt(1.81, 0.64, 0.83),
      jt,
      ft,
      gt,
      it,
      Vt,
      ft,
      A(Lt(4, 1.24, 1.35, 0), D(0.08, X(-0.4, 1.83, 1.32))),
    ),
    heavyPursuit: R(
      Nt,
      Et(0.38, 3.79),
      it,
      mt(1.47, 0.32),
      nt,
      wt,
      it,
      mt(2.21, 0.53),
      Vt,
      ft,
      A(St(1.71, 2.06), mt(3.25, 0.48), D(0.071, mt(1.78, 1.6))),
    ),
    rollingCuts: R(
      Tt,
      qt(5, 1.16, 3.82),
      qe,
      nt,
      Vt,
      jt,
      X(-0.6, 1.45, -1.27),
      wt,
      A(Lt(3, 1.42, -3.3, 0.71), D(0.08, X(-2, 2.06, -0.91))),
    ),
    longChain: R(
      Oe,
      Ce,
      nt,
      gt,
      it,
      ft,
      wt,
      qe,
      jt,
      A(St(2.21, 2.09, -1), mt(2.67, 1.46), D(0.11, Lt(3, 1.82, -2.28, 1.57))),
    ),
    airCuts: R(
      Tt,
      xt(-0.77, -0.41, 1.42),
      jt,
      gt,
      nt,
      Vt,
      ft,
      A(B(0.78, 1.83, 1.54), D(0.081, B(2.36, 1.83, 1.54, -0.58))),
    ),
    airShockwave: R(
      $t,
      Jt(-0.88, 1.36),
      J(-0.84, 1.37),
      J(0.42, 1.66),
      J(-0.47, 1.75),
      A(J(0.14, 1.97), D(0.068, B(-0.36, 1.81, 3.42, -1.43, 0.71))),
    ),
    bladeWave: R(
      Xt,
      Jt(0.42, 0.08),
      J(-0.74, 1.32),
      J(0.56, 1.39),
      J(-0.44, 1.51),
      J(1.26, 1.67),
      J(-0.49, 1.73),
      A(J(1.57, 1.24), D(0.081, J(-1.57, 1.04))),
    ),
  }
var Te = {
  nodachi_skill_01: [
    'ember',
    q('M18 219Q2 60 136 5Q39 64 18 219Z M50 212Q86 59 213 1Q120 61 50 212Z'),
    ['hero', 112, 159, 0.78, -26],
    ['cut', 115, 124, 1, -18],
    ['cut', 157, 137, 0.99, -28],
    ['star', 190, 57, 0.48],
  ],
  nodachi_skill_02: [
    'blood',
    ['bolt', 107, 115, 0.91, -32],
    ['cleaver', 108, 116, 0.98, -44],
    ['ground', 123, 212, 0.91],
    q('M22 249L81 208 49 184 121 199 130 229 102 218Z M136 224 238 146 192 207 224 203 155 246Z', 'gold'),
  ],
  nodachi_skill_03: [
    'rose',
    q('M32 93Q109-24 224 91Q130 8 32 93ZM34 121Q131 35 191 94Q126 64 34 121Z', 'gold'),
    ['eclipse', 121, 121, 0.93],
    ['katana', 98, 113, 0.94, 67],
    ['cut', 128, 159, 0.89, -11],
    ['star', 176, 123, 0.41],
  ],
  nodachi_skill_04: [
    'blood',
    ['rush', 134, 146, 1, -21],
    ['hero', 89, 134, 0.86],
    ['katana', 161, 96, 0.88, 55],
    ['star', 223, 74, 0.45],
    q('M-6 202L137 147 84 179 221 162 150 188Z M3 119L126 104 0 145Z'),
  ],
  nodachi_skill_05_sequence: [
    'sun',
    q('M0 166C61 274 192 257 253 136Q197 274 49 237Z', 'gold'),
    ['halo', 121, 128, 0.9],
    ['katana', 121, 109, 0.95, 39],
    ['crescent', 114, 155, 0.87, 96],
  ],
  nodachi_skill_06_sequence: [
    'ember',
    ['shield', 133, 117, 0.75],
    ['katana', 120, 132, 0.95, -47],
    ['ring', 127, 147, 1, -25],
    ['star', 65, 191, 0.56],
    q('M36 39L24 167 57 210 42 152Z M209 19 245 104 215 174 221 99Z', 'silver'),
  ],
  nodachi_ultimate_attack_all: [
    'blood',
    ['eclipse', 128, 113, 0.96],
    ['blade', 82, 123, 0.83, 151],
    ['blade', 177, 123, 0.83, 209],
    ['blade', 128, 124, 1, 180],
    ['impact', 127, 218, 0.58],
    q('M24 201L126 17 232 201 213 189 126 43 43 189 206 189 232 201Z', 'gold'),
  ],
  nodachi_ultimate_attack_air_all: [
    'sun',
    ['wing', 130, 123, 1.07],
    ['katana', 128, 127, 1.1, 170],
    ['ring', 126, 118, 0.8, -7],
    ['star', 119, 206, 0.65],
    q('M0 131Q27 175 108 191L52 197 78 217Q17 193 0 131ZM249 43Q231 99 172 114L204 128Q245 97 249 43Z'),
  ],
  nodachi_combo_attack_01_all: [
    'ember',
    ['rush', 85, 157, 0.94, -27],
    ['cut', 114, 93, 0.83, 11],
    ['cut', 147, 161, 0.86, 6],
    q('M4 82Q57 17 192 9Q56 25 4 82ZM74 223Q204 153 261 78Q234 169 74 223Z'),
  ],
  nodachi_combo_attack_02_all: [
    'rose',
    q('M68 254Q68 144 178-12Q122 113 99 167L138 122Z M110 242 207 114 163 212Z'),
    ['hero', 130, 145, 0.76, -12],
    ['crescent', 89, 118, 0.84, 196],
    ['crescent', 159, 113, 0.81, 161],
    ['katana', 157, 112, 0.79, 27],
  ],
  nodachi_combo_attack_03_all: [
    'blood',
    q('M128 142L10 236 114 182 74 235 241 115 131 166Z', 'gold'),
    ['rush', 112, 132, 1.2, 8],
    ['cleaver', 141, 108, 0.94, 75],
    ['impact', 217, 91, 0.58],
  ],
  nodachi_combo_attack_04_all: [
    'ember',
    ['swirl', 124, 126, 1.07],
    ['katana', 119, 130, 0.92, 39],
    ['ring', 130, 137, 1.03, 29],
    q('M0 186Q37 223 97 221L71 204Q197 241 245 161Q179 264 60 234Z'),
  ],
  nodachi_combo_attack_05_all: [
    'sun',
    q(
      'M2 255L27 121 44 159 88 16 72 147 60 125 46 198Z M183 8L219 103 196 89 255 220 204 171 182 67 204 77Z',
    ),
    ['hero', 98, 129, 0.77, -14],
    ['cut', 117, 66, 0.79, -7],
    ['cut', 131, 133, 0.77, 7],
    ['cut', 148, 185, 0.86, 13],
    ['star', 187, 154, 0.39],
  ],
  nodachi_combo_attack_air_all: [
    'rose',
    q('M18 144Q22 34 157 19Q28 52 18 144ZM57 231Q231 191 244 82Q253 214 57 231Z'),
    ['wing', 96, 98, 0.85, -24],
    ['hero', 124, 135, 0.79, 10],
    ['cut', 121, 157, 1.07, -18],
  ],
  nodachi_combo_attack_air_wave_all: [
    'dusk',
    ['eclipse', 115, 97, 0.77],
    ['wing', 125, 88, 0.78],
    ['katana', 140, 116, 0.96, 127],
    ['ground', 145, 199, 0.88],
    q('M3 77C23 150 104 181 245 187Q65 229 3 77Z M4 99Q39 205 151 228Q36 220 4 99Z'),
  ],
  nodachi_combo_attack_wave_all: [
    'blood',
    ['rush', 112, 113, 1.01, -20],
    ['crescent', 76, 128, 0.76, -12],
    ['crescent', 145, 126, 1.12, -4],
    ['star', 202, 84, 0.34],
    q('M0 91Q183 41 253 124L175 97 230 126Q147 59 0 91Z M0 162Q156 212 251 126Q205 221 0 162Z'),
  ],
}
var We = {
    pitch: 0.88,
    edge: 'shear',
    hit: 'hit_boss_heavy',
    swing: 'hero_swing_heavy',
  },
  Ee = {
    cuts: ['slash', 'crescent'],
    reach: 0.51,
    weight: 1.12,
    turn: -1.67,
    pitch: 0.15,
    distance: 1.31,
    lead: 0.4,
  },
  /** @type {ContractsTypes.Motion[]} */ Ye = he(Ee, [
    {
      clip: 'nodachi_skill_01',
      label: 'Rising cuts',
      style: 'crescent',
      hits: [0.697, 1.381, 1.821],
      reaction: {
        lift: 0.77,
        push: 0.49,
      },
      view: {
        turn: -2.43,
        pitch: 0.17,
        distance: 1.31,
        lead: 0.4,
      },
      effect: H.risingCuts,
    },
    {
      clip: 'nodachi_skill_02',
      label: 'Breaking slash',
      style: 'rift',
      hits: [0.588, 1.21, 2.282],
      effect: H.breakingSlash,
    },
    {
      clip: 'nodachi_skill_03',
      label: 'Delayed cut',
      style: 'flare',
      hits: [0.61, 2.092],
      charge: 1.81,
      reaction: {
        lift: 0.28,
        push: 1.14,
      },
      view: {
        turn: -1.11,
        pitch: 0.16,
        distance: 1.29,
        lead: 0.34,
      },
      effect: H.delayedCut,
    },
    {
      clip: 'nodachi_skill_04',
      label: 'Draw strike',
      reaction: {
        lift: 0.12,
        push: 0.5,
      },
      style: 'slash',
      hits: [0.236],
      effect: H.drawStrike,
    },
    {
      clip: 'nodachi_skill_05_sequence',
      label: '蓄力横扫',
      style: 'nova',
      hits: [0.31, 0.764],
      charge: 0.413,
      effect: H.chargedSweep,
    },
    {
      clip: 'nodachi_skill_06_sequence',
      label: 'Whirling guard',
      style: 'cyclone',
      hits: [0.519, 1.022],
      charge: 0.931,
      effect: H.whirlingGuard,
    },
    {
      clip: 'nodachi_ultimate_attack_all',
      label: '余烬三重',
      style: 'storm',
      ..._e,
    },
    {
      clip: 'nodachi_ultimate_attack_air_all',
      label: 'Air Trinity',
      style: 'nova',
      ...ue,
    },
    {
      clip: 'nodachi_combo_attack_01_all',
      label: 'Quick cuts',
      style: 'crescent',
      hits: [0.35, 0.9, 1.317, 1.867, 2.55, 2.85],
      effect: H.quickCuts,
    },
    {
      clip: 'nodachi_combo_attack_02_all',
      label: 'Rising chain',
      style: 'nova',
      hits: [0.217, 0.55, 1.067, 1.717, 2.2, 2.867, 4.067],
      reaction: {
        lift: 1.03,
        push: 0.86,
      },
      view: {
        turn: -2.78,
        pitch: 0.12,
        distance: 1.34,
        lead: 0.4,
      },
      effect: H.risingChain,
    },
    {
      clip: 'nodachi_combo_attack_03_all',
      label: 'Heavy pursuit',
      style: 'rift',
      hits: [0.35, 0.85, 1.2, 1.65, 1.967, 2.35, 2.8, 3.517, 4.698],
      reaction: {
        lift: 0.26,
        push: 0.96,
      },
      view: {
        turn: -1.43,
        pitch: 0.16,
        distance: 1.39,
        lead: 0.4,
      },
      effect: H.heavyPursuit,
    },
    {
      clip: 'nodachi_combo_attack_04_all',
      label: 'Rolling cuts',
      style: 'cyclone',
      hits: [0.333, 0.85, 1.2, 1.867, 2.15, 2.95, 4.2],
      effect: H.rollingCuts,
    },
    {
      clip: 'nodachi_combo_attack_05_all',
      label: 'Long chain',
      style: 'storm',
      hits: [0.35, 0.95, 1.3, 1.75, 2.033, 2.433, 2.883, 4.367],
      effect: H.longChain,
    },
    {
      clip: 'nodachi_combo_attack_air_all',
      label: 'Air cuts',
      style: 'flare',
      hits: [0.35, 0.8, 1.567, 2.017, 2.333, 2.717],
      effect: H.airCuts,
    },
    {
      clip: 'nodachi_combo_attack_air_wave_all',
      label: 'Air shockwave',
      style: 'slash',
      hits: [0.2, 0.567, 0.917, 1.267],
      effect: H.airShockwave,
    },
    {
      clip: 'nodachi_combo_attack_wave_all',
      label: 'Blade wave',
      style: 'lance',
      hits: [0.2, 0.567, 0.917, 1.267, 1.767, 2.283],
      effect: H.bladeWave,
    },
  ])
var ie = {}
defineGetters(ie, {
  details: () => hammerSkillInfo,
  icons: () => Ie,
  skills: () => ho,
  voice: () => co,
})
var /** @type {ContractsTypes.Profile} */ Rt = [
    [-0.31, 0.12],
    [-0.21, 0.29],
    [0.18, 0.27, 0.73],
    [0.29, 0.11],
  ],
  /** @type {ContractsTypes.RGB} */ At = [0.12, 0.071, 0.17]
function oe(/** @type {ContractsTypes.Brush} */ d, /** @type {THREE.Vector3} */ t, /** @type {THREE.Vector3} */ i, /** @type {number} */ e, /** @type {number} */ a, /** @type {number} */ o) {
  let { fx: s, tint, power, size } = d,
    p = 0.55 + 0.093 * (o % 4),
    g = e * (p - e) * a * size,
    u = y(e, 0, 0.068, p - 0.11, p)
  if (!u) return
  let r = s.offset(t, i, size * easeOutCubic(e / p)).addScaledVector(vector3, g),
    h = size * (0.39 + 0.21 * (o % 3))
  ;(N(s, r, i, Rt, 5, h * u, o + e * 5, At, tint, u * power),
    s.veil.flare(r, 0.49 * h, 0.51 * h, tint, power * u * 0.81, vt.mist, o))
}
function $(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i, /** @type {number} */ e, a = 0) {
  return (/** @type {ContractsTypes.Melee} */ o) => {
    let { age, fx: l, ground, tint, size, last, index, wind, power } = o,
      m = last ? d : 3 + index,
      _ = y(age, -wind, -0.073, -0.024, 0.17)
    for (let f = 0; f < m; f += l.reduced ? 2 : 1) {
      let b = a + ((f - (m - 1) / 2) * t) / m,
        k = Y(l, b),
        v = l.v().crossVectors(vector3, k),
        M = age - f * 0.027,
        P = l.offset(ground, k, i * size * (f % 2 ? 0.86 : 1)),
        U = l.v().lerpVectors(ground, P, 0.59)
      if (_) {
        let K = l.offset(U, vector3, 0.37 * _)
        N(l, K, v, Rt, 4, 0.38 * _, age * 2.4, At, tint, power * _)
      }
      ;(ut(o, ground, P, v, M, 0.043 * size, 0.22 * (f % 2 ? 1 : -1), 0.78),
        oe(o, U, k, M - 0.09, e, f),
        last &&
          f % 2 &&
          l.burst(P, M - 0.18, tint, 11, 3.8, {
            axis: vector3,
            spread: 0.51,
            life: 0.54,
            gravity: 8,
          }))
    }
  }
}
function Zt(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i) {
  return (/** @type {ContractsTypes.Melee} */ e) => {
    let { fx: a, age, ground, point, last, index, side, wind, tint } = e,
      tip = a.current.tip,
      h = a.offset(tip, vector3, 2.71)
    if ((ut(e, h, tip, side, age + wind, 0.037, t * 0.36, wind + 0.064), !last)) return oe(e, ground, side, age, 4.9 + index, index)
    for (let index2 = 0; index2 < d; index2++) {
      let _ = index2 % 2 ? -1 : 1,
        f = t * (index2 * 2.39 - 0.5),
        b = Y(a, f),
        k = age - 0.106 * index2,
        v = a.offset(ground, b, (i * index2) / d)
      ;(Se(e, v, k, 3.91 - index2 * 0.27, 1.08, _),
        ut(e, point, v, side, k, 0.046, 0.29 * _, 0.52),
        a.mist(v, k, 0.87, tint, 5))
    }
  }
}
function bt(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i, e = !1) {
  return (/** @type {ContractsTypes.Melee} */ a) => {
    let {
      fx: o,
      age,
      velocity,
      side,
      point,
      ground,
      last,
      index,
      power,
      size,
      accent,
      wind,
    } = a
    ze(a, 2, d * 0.21, 0.51, 0.31)
    let f = last ? 8 : 3,
      b = y(age, -wind, -0.087, 0.13, 0.71)
    for (let index2 = 0; index2 < f; index2++) {
      let angle = (index2 * TAU) / f + index + d * V(age, -wind, 0.61),
        M = Y(o, angle),
        P = o.offset(point, M, (0.41 + easeOutCubic(age / 0.77)) * i * size)
      P.y = Math.max(0.19, point.y + t * Math.sin(angle) + easeOutCubic(age / 0.63) * Math.abs(t))
      let U = o.offset(o.current.tip, side, 0.27 * Math.sin(angle))
      if (e && last) {
        let K = o.offset(ground, M, i)
        ;(Wt(a, K, point, velocity, 1.34, age + 0.38, 0.52, 0.26), oe(a, K, M, age - index2 * 0.039, t * 4.71, index2))
      } else (N(o, P, side, Rt, 5, 0.47 * b * size, angle, At, accent, power * b), Wt(a, U, P, M, t, age + 0.19, 0.77, 0.22))
    }
  }
}
/** @type {ContractsTypes.DrawMelee} */
function je(d) {
  let { fx: t, point, side, forward, tint, age, power } = d
  for (let index = -2; index <= 2; index++) {
    let n = y(age, -0.48, -0.12 + 0.04 * Math.abs(index), 0.28, 0.79),
      p = t.offset(point, side, index * 0.46).addScaledVector(forward, -0.092 * index * index),
      g = t.offset(vector3, side, index * 0.09).normalize(),
      u = t.offset(t.floor(p), g, n * (2.12 - index * index * 0.21)),
      r = t.offset(side, forward, -0.32 * index).normalize(),
      h = t.v().lerpVectors(u, t.floor(p), 0.5)
    ;(t.veil.plane(h, r, g, 0.27, u.y * 0.52, tint, n * power, vt.glass, age),
      N(t, u, r, Rt, 5, 0.73 * n, 0.31, At, tint, n * power))
  }
}
var /** @type {ContractsTypes.RGB} */ Ht = [0.72, 0.96, 1],
  /** @type {ContractsTypes.RGB} */ Je = [0.18, 0.22, 0.33]
function Re(/** @type {ContractsTypes.Melee} */ d) {
  let { fx: t, point, age, size, power, ground, tint, accent } = d,
    n = V(age, -0.31, 0.012),
    p = y(age, -0.48, -0.22, -0.047, 0.09)
  if (p) {
    let tip = t.current.tip,
      h = t.v().subVectors(tip, t.current.base).normalize()
    for (let index = 0; index < 3; index++) t.arc(tip, h, (0.39 + 0.31 * index) * size, age * 9 + 2.1 * index, 4.85, 0.031, accent, power * p, 31)
    ;(t.glint(tip, 0.32 + 0.33 * n, Ht, p * power), t.light.disc(ground, 1.68 * size, tint, p * power * 0.71))
  }
  let g = y(age, -0.08, 0.024, 0.14, 0.56)
  if (g) {
    let r = t.offset(ground, vector3, 6.33)
    ;(t.light.line(ground, r, 0.92 * g * size, tint, g * power * 1.27, ht.shaft, 0, 1),
      t.light.line(ground, r, 0.14 * g * size, Ht, g * power))
    for (let index2 = 0; index2 < 3; index2++)
      _t(
        d,
        g,
        0.35 * size,
        (m, _, f) => {
          let angle = (TAU * index2) / 3 - f * 6.4 + age * 9
          ;(_.set(Math.sin(angle), 0, Math.cos(angle)),
            m.lerpVectors(ground, r, f).addScaledVector(_, (0.23 + f * 1.32) * g),
            _.multiplyScalar(-1).addScaledVector(vector3, -0.42))
        },
        32,
      )
  }
  if (age <= 0) return
  let fraction = easeOutCubic(age / 0.74)
  for (let r = 0; r < 8; r += t.reduced ? 2 : 1) {
    let h = age - 0.06 - (r % 3) * 0.04,
      m = y(h, 0, 0.18, 0.29, 0.81)
    if (!m) continue
    let _ = (r * TAU) / 8 + 0.31,
      f = Y(t, _),
      b = t.v().crossVectors(vector3, f),
      k = t.offset(ground, f, size * (1.24 + 0.97 * fraction)),
      v = t.offset(k, vector3, size * m * (r % 2 ? 0.89 : 1.43)).addScaledVector(f, size * m * 0.68)
    ;(rt(d, k, v, 0.21 * size * m, m, _),
      ut(d, ground, v, b, h, 0.043, 0.31, 0.73),
      t.burst(k, h - 0.17, Ht, 12, 6.7, {
        axis: vector3,
        spread: 0.67,
        gravity: 8.3,
        seed: 23 * r,
        life: 0.71,
      }))
  }
  ;(t.flash(point, age, size * 1.19, Ht),
    t.wave(ground, age, 4.21 * size, 0.69, accent, power * 1.29),
    t.wave(ground, age - 0.14, 3.21 * size, 1.07, tint, power),
    t.mist(ground, age, size * 2.91, Je, 18))
}
var /** @type {ContractsTypes.Profile} */ Ae = [
    [-0.54, 0.39, 0.87],
    [-0.46, 0.54, 1.15],
    [0.41, 0.54],
    [0.54, 0.42, 0.94],
  ],
  /** @type {ContractsTypes.Profile} */ Ne = [
    [-1.42, 0],
    [-1.34, 0.57, 1],
    [-1.17, 0.72, 1.48],
    [-0.89, 0.72, 1],
    [-0.72, 0.52],
    [0.72, 0.52],
    [0.89, 0.72, 1],
    [1.17, 0.72, 1.48],
    [1.34, 0.57, 1],
    [1.42, 0],
  ],
  /** @type {ContractsTypes.Profile} */ Xe = [
    [0, 0.17],
    [0.9, 0.16],
    [1.13, 0.25, 1.1],
    [1.27, 0.14],
    [2.41, 0.13],
    [2.57, 0.24, 1],
    [2.86, 0],
  ],
  /** @type {ContractsTypes.RGB} */ F = [0.91, 0.037, 0.004],
  /** @type {ContractsTypes.RGB} */ O = [1, 0.347, 0.038],
  /** @type {ContractsTypes.RGB} */ Pt = [0.18, 0.023, 0.017],
  /** @type {ContractsTypes.RGB} */ $e = [1, 0.81, 0.39]
/** @type {ContractsTypes.Spawn} */
function He(d, t) {
  let { hits } = t,
    e = /** @type {number} */ (hits.at(-1)),
    tip = d.sample(e).tip,
    tip2 = d.sample(hits[0]).tip,
    s = [createActor(112, 'hero', tip2.x, tip2.z, 0.17), createActor(113, 'hero', tip.x, tip.z, -2.1)]
  return (l, c) => {
    let clock = l.clock,
      p = c ? 0.33 : 1,
      g = Math.min(
        hits.findLastIndex((r) => r <= clock),
        hits.length - 2,
      ),
      u = g < 0 ? -1 : clock - hits[g]
    for (let index = 0; index < s.length; index++) {
      let actor = s[index],
        position = index ? tip : tip2,
        _ = clock - e - (index ? 0 : 0.07),
        time = index || _ >= 0 ? _ : u,
        b = g >= 0 && !index && _ < 0 ? y(time, 0, 0.058, 0.089, 0.295) : 0,
        fraction = clamp(_ / (index ? 0.69 : 0.58)),
        v = fraction * (1.38 - 0.38 * fraction) * p
      ;((actor.x = position.x + (index ? 1.34 : -0.73) * v - 0.14 * p * b),
        (actor.y = p * (fraction * (1 - fraction) * (index ? 6.57 : 4.44) + 0.085 * b)),
        (actor.z = position.z + (index ? 0.96 : -1.31) * v - 0.12 * p * b),
        (actor.opacity = 0.4 * y(clock, 0.44 + 0.53 * index, 0.78 + 0.49 * index, e + 0.77, e + 1.18)),
        (actor.flash = 0.53 * y(time, 0, 0.027, 0.049, 0.146)),
        time >= 0 ? setClip(actor, 'hit_combat_f', time) : setClip(actor, 'idle_combat', clock, !0),
        (l.actors[index + 1] = actor))
    }
  }
}
/** @type {ContractsTypes.DrawMelee} */
function Pe(d) {
  let { fx: t, age, point, index, power, last, ground } = d
  if (last) {
    t.flash(t.offset(ground, vector3, 0.37), age, 1.76, $e)
    return
  }
  let c = y(age, -0.14, -0.018, 0.031, 0.29)
  if (!c) return
  let n = 0.56 + index * 0.23
  ;(t.arc(point, vector3, n * (0.37 + d.phase), -0.87 + d.phase, 4.12, 0.061, O, c * power),
    t.burst(point, age, O, 19, 5.76, {
      axis: d.velocity,
      spread: 0.53,
      life: 0.29,
      seed: 64 * index,
    }))
}
function to(/** @type {ContractsTypes.Finale} */ d) {
  let { fx: t, age, skill, power } = d,
    o = t.t,
    s = y(o, 0.43, 0.81, 1.97, 2.41)
  if (!s) return
  let l = V(o, 0.51, skill.hits[3]),
    c = V(age, -0.63, -0.23),
    n = t.v(),
    p = t.v(),
    from = t.offset(d.ground, vector3, 2.93)
  for (let index = 0; index < (t.reduced ? 1 : 3); index++) {
    let r = index ? 0.17 + 0.12 * l : 0.43 + 0.28 * l
    _t(
      d,
      s * (index ? 0.82 : 1.38),
      r,
      (h, m, _) => {
        let f = o - (0.26 + 0.075 * l) * (1 - _) - 0.036 * index
        ;(t.point(f, 'tip', n),
          t.point(f, 'root', p),
          m.subVectors(n, p).setY(0).normalize(),
          h.copy(n).addScaledVector(m, (1 - 0.98 * _ ** 4) * (0.52 + 0.63 * l + index * 0.21)),
          (h.y += (index - 1) * (0.18 + 0.48 * l) * Math.sin(Math.PI * _)),
          h.lerp(from, c * (0.57 + 0.43 * _)),
          m.multiplyScalar(-1).addScaledVector(vector3, 0.59 * Math.cos(_ * 6 + index)))
      },
      60,
    )
  }
  t.illuminate(t.current.tip, F, power * s * (1.4 + l))
}
function eo(/** @type {ContractsTypes.Finale} */ d) {
  let { fx: t, age, ground, power, skill, tint, accent } = d,
    c = V(age, -0.71, -0.29)
  for (let n = 0; n < 12; n += t.reduced ? 2 : 1) {
    let hit = skill.hits[Math.floor(n / 3)],
      g = t.t - hit,
      u = V(g, 0, 0.156) * V(age, -0.23, -0.41)
    if (!u) continue
    let r = Y(t, 0.24 * n + age * 4.15 + (n * TAU) / 3),
      h = t.floor(t.at(hit).tip, 0.07),
      fraction = easeOutCubic(g / 0.65),
      _ = t.offset(ground, r, (1.72 + 0.43 * (n % 2)) * (1 - c))
    _.y += 0.57 + 0.39 * (n % 4) + c * 1.99
    let f = t.v().lerpVectors(h, _, fraction)
    N(t, f, r, Ae, 4, 0.19 + 0.094 * (n % 3), g * 2 + n, tint, O, u * power)
    let b = t.offset(f, vector3, -0.47).addScaledVector(r, -0.37)
    t.light.line(f, b, 0.08, accent, u * power * 0.46)
  }
}
function oo(/** @type {ContractsTypes.Finale} */ d) {
  let { fx: t, age, ground, power } = d,
    o = y(age, -0.68, -0.32, 0.109, 0.48)
  if (!o) return
  let s = V(age, -0.31, 0.018),
    l = 2.93 - 2.28 * s + 0.17 * y(age, 0.021, 0.089, 0.1, 0.24),
    c = 0.54 + 0.77 * V(age, -0.7, -0.16),
    n = t.offset(ground, vector3, l),
    p = Y(t, -0.32 + 0.73 * s),
    angle = 2.08 - 1.49 * s,
    u = t.v().crossVectors(p, vector3).multiplyScalar(Math.sin(angle)).addScaledVector(vector3, Math.cos(angle)),
    r = power * o
  ;(N(t, n, p, Ne, 8, c, Math.PI / 8, F, O, r), N(t, n, u, Xe, 6, c, 0.12, Pt, O, r))
  let h = t.offset(n, u, c * 2.63)
  t.light.line(n, h, 0.085, O, r * 0.81)
  for (let m of [-1, 1]) {
    let _ = t.offset(n, p, m * 1.13 * c),
      f = t.offset(_, vector3, 0.48 + 2.28 * s)
    ;(t.arc(_, p, 0.81 * c, age * 3, 5.94, 0.036, O, r * 1.48, 32),
      t.light.line(_, f, 0.49, F, r * s, ht.shaft, 0, 1),
      t.glint(_, 0.28, O, r * 1.21))
  }
  t.illuminate(n, F, r * 2.12)
}
function ao(/** @type {ContractsTypes.Finale} */ d, /** @type {THREE.Vector3} */ t, /** @type {number} */ i, /** @type {number} */ e, /** @type {number} */ a) {
  let { fx: o, ground, power } = d,
    c = y(i, 0, 0.064, 0.54, 1.37) * power
  if (!c) return
  let n = o.v().crossVectors(vector3, t),
    p = o.v().copy(ground),
    g = o.v(),
    u = o.v(),
    fraction = easeOutCubic(i / 0.49),
    h = o.reduced ? 6 : 13
  for (let index = 1; index <= h; index++) {
    let _ = index / h,
      f = (st(a * 91 + index) - 0.5) * (0.36 + _ * 0.33)
    g.copy(ground)
      .addScaledVector(t, e * _ * fraction)
      .addScaledVector(n, f * fraction)
    let b = (0.061 - 0.05 * _) * (1 - 0.55 * V(i, 0.28, 1.32))
    ;(o.line(p, g, b * 3.6, F, c * 1.47),
      o.line(p, g, b, O, c * 2.57),
      index % 4 === 1 &&
        !o.reduced &&
        (u
          .copy(p)
          .addScaledVector(n, -0.51 * Math.sign(f) * fraction)
          .addScaledVector(t, fraction * 0.62),
        o.line(p, u, b * 0.63, F, c * 1.81)),
      p.copy(g))
  }
}
function ro(/** @type {ContractsTypes.Finale} */ d) {
  let { fx: t, age, ground, power } = d,
    o = y(age, 0, 0.096, 0.48, 1.27)
  if (!o) return
  let fraction = easeOutCubic(age / 0.72),
    l = 0.43 + fraction * 3.62,
    c = 0.53 * fraction + age * 0.47
  for (let index = 0; index < 4; index++) {
    let p = c + (index * Math.PI) / 2
    ;(_t(
      d,
      o * 1.17,
      0.83 * fraction,
      (g, u, r) => {
        let angle = p + r * 2.18,
          m = 0.29 + 0.19 * Math.sin(16 * angle - 5 * age) + 0.11 * Math.sin(angle * 29 + age * 6)
        ;(u.set(Math.sin(angle), 0, Math.cos(angle)),
          g
            .copy(ground)
            .addScaledVector(u, l + 0.24 * r)
            .addScaledVector(vector3, 0.09 + m * o),
          u.multiplyScalar(-0.85).addScaledVector(vector3, -0.59))
      },
      32,
    ),
      t.arc(ground, vector3, l - 0.51 * fraction, -p, 1.94, 0.044, O, o * power * 1.72, 32))
  }
}
function so(/** @type {ContractsTypes.Finale} */ d, /** @type {THREE.Vector3} */ t, /** @type {THREE.Vector3} */ i, /** @type {number} */ e, /** @type {number} */ a) {
  let { fx: o, power } = d
  if (o.reduced) return
  let l = 0.71 + 0.49 * st(a + 86),
    c = y(e, 0, 0.076, l - 0.17, l)
  if (!c) return
  let n = 10.4 * e * (l - e),
    p = 1.4 + 2.17 * st(a + 127),
    g = o.offset(i, t, p * e).addScaledVector(vector3, n),
    u = a + e * 10,
    r = Y(o, u, Math.sin(u * 1.28)),
    h = (0.1 + 0.16 * st(a + 45)) * c,
    m = o.offset(g, r, h * 1.61),
    _ = o.offset(g, t, -0.18 * p).addScaledVector(vector3, -1.72 * (l - 2 * e))
  ;(rt(d, o.offset(g, r, -h), m, h, c, u),
    o.light.line(_, g, h * 0.93, F, power * c * 0.91, ht.shaft, 0, 1),
    o.glint(m, h * 0.69, O, power * c))
}
function io(/** @type {ContractsTypes.Finale} */ d) {
  let { fx: t, age, ground, power } = d
  if (age < 0 || age > 1.47) return
  ro(d)
  let o = t.v().subVectors(t.light.eye, ground).setY(0).normalize()
  for (let s = 0; s < 12; s += t.reduced ? 2 : 1) {
    let l = (s * TAU) / 12 + 0.19,
      c = Y(t, l),
      n = age - 0.038 * (s % 4)
    ao(d, c, n, 3.91 + 1.13 * st(s), s)
    let p = t.offset(ground, c, 1.43 + (s % 3) * 0.46)
    so(d, c, p, n - 0.132, s)
    let g = V(c.dot(o), 0.87, -0.18),
      u = y(n, 0.03, 0.14, 0.37, 0.96) * (0.19 + 0.81 * g)
    if (!u) continue
    let r = y(n, 0.05, 0.22 + 0.05 * (s % 3), 0.39, 0.91),
      h = r * (0.18 + 0.82 * g) * (1.49 + st(s + 11) * 2.92),
      m = t.offset(p, vector3, h).addScaledVector(c, h * 0.39),
      _ = t.offset(p, c, 0.31 * r).addScaledVector(vector3, 0.59 * r),
      f = t.offset(vector3, c, 0.43 * r).normalize()
    ;(N(t, _, f, Ae, 4, r * (0.69 + (s % 3) * 0.27), l, Pt, F, u * power),
      t.light.line(p, m, 0.48 * r, F, u * power * 0.92, ht.shaft, 0, 1),
      t.light.line(p, m, 0.052 * r, O, u * power * 1.28),
      _t(
        d,
        u * 0.63,
        0.47 * r,
        (b, k, v) => {
          let angle = l + v * 4.83 - age * 7
          ;(k.set(Math.sin(angle), 0, Math.cos(angle)),
            b.lerpVectors(p, m, v).addScaledVector(k, 0.45 * r * Math.sin(Math.PI * v)),
            k.negate())
        },
        13,
      ),
      t.burst(p, n - 0.143, F, 8, 8.43, {
        axis: vector3,
        spread: 0.49,
        gravity: 7.8,
        seed: s * 19,
        life: 0.86,
        size: 0.37 + 0.64 * g,
      }))
  }
  ;(t.mist(ground, age, 4.24, Pt, 26),
    t.mist(ground, age - 0.32, 2.16, Pt, 11),
    t.wave(ground, age, 6.71, 0.79, O, power * 0.95),
    t.wave(ground, age - 0.21, 4.36, 1.03, F, power * 1.2),
    t.burst(ground, age, F, 76, 11, {
      axis: vector3,
      gravity: 8,
      lift: 0.24,
      spread: 1.31,
      life: 1.11,
    }),
    t.illuminate(t.offset(ground, vector3, 0.58), F, power * 3.47 * y(age, 0, 0.041, 0.16, 0.82)))
}
/** @type {ContractsTypes.Cast} */
function De(d, t, i) {
  let e = ve(d, i),
    { age, ground, power } = e,
    l = y(age, -1.61, -0.69, 0.34, 1.33),
    c = 1.27 + easeOutCubic((age + 1.61) / 1.23) + 0.29 * easeOutCubic(age / 0.79)
  ;(d.veil.disc(ground, c, F, power * l * 0.74, vt.seal, age * 0.44), to(e), eo(e), oo(e), io(e))
}
function C(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i, /** @type {number} */ e, a = !1) {
  return (/** @type {ContractsTypes.Melee} */ o) => {
    let { fx: s, age, ground, forward, side, tint, accent, size, power, index } = o
    for (let _ = 0; _ < d; _ += s.reduced ? 2 : 1) {
      let f = _ / d - 0.5 + 0.5 / d,
        angle = f * t + (a ? Math.PI : 0),
        k = s.v().copy(forward).multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)),
        v = age - 0.028 - Math.abs(f) * 0.19,
        M = y(v, 0, 0.076, 0.31, 0.87)
      if (!M) continue
      let P = size * i * (1 - 0.54 * f * f),
        U = s.offset(ground, k, P * easeOutCubic(v / 0.23))
      s.light.line(ground, U, 0.064 * size, tint, 0.89 * power * M)
      let K = s.offset(ground, k, P * 0.75),
        tt = y(v, 0.059, 0.223, 0.34, 0.82),
        yt = tt * e * size * (1 - 0.77 * Math.abs(f)) * (_ % 2 ? 0.74 : 1),
        Ct = s.offset(K, k, yt * 0.39).addScaledVector(vector3, yt)
      ;(rt(o, K, Ct, 0.16 * size * tt, M, _ + v),
        !s.reduced &&
          s.burst(K, v - 0.08, accent, 7, 2.8 * e, {
            axis: vector3,
            spread: 0.62,
            gravity: 7,
            life: 0.54,
            seed: _ + index * 91,
          }))
    }
  }
}
function G(/** @type {number} */ d, /** @type {number} */ t, /** @type {number} */ i) {
  return (/** @type {ContractsTypes.Melee} */ e) => {
    let { fx: a, age, ground, size, index, tint, power } = e
    for (let index2 = 0; index2 < d; index2++) {
      let u = age - 0.031 * index2,
        r = y(u, -0.32, -0.05, 0.06, 0.63)
      if (!r) continue
      let angle = (index2 * TAU) / d + index * 0.56,
        m = a.v(Math.cos(angle), 0, Math.sin(angle)),
        _ = a.offset(ground, m, t * size),
        f = V(u, -0.24, 0),
        b = a.offset(_, vector3, i * (1 - f)).addScaledVector(m, 0.46 * (1 - f)),
        k = a.offset(b, vector3, 0.97 * size * V(u, 0.6, 0.05)).addScaledVector(m, 0.32)
      ;(rt(e, k, b, 0.166 * size * r, r, angle - u * 5), a.wave(_, u, 0.74 * size, 0.48, tint, 0.71 * power))
    }
  }
}
function x(/** @type {number} */ angle, /** @type {number} */ t, /** @type {number} */ i, e = 0) {
  return (/** @type {ContractsTypes.Melee} */ a) => {
    let { fx: o, point, side, age, size, phase, hand } = a,
      u = y(age, -0.158, 0.016, 0.123, 0.58),
      r = o.v().copy(vector3).multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)),
      h = o.offset(point, vector3, e * phase * size),
      m = t * size * (0.33 + phase * 0.84),
      _ = hand * i * (0.22 + phase)
    ;(Ot(a, h, r, u, _, i, 0.26 * size, m * 0.26, m, 0.31 * size),
      Ot(a, h, r, u * 0.72, _ + Math.PI, i, -0.24 * size, m * 0.43, m, 0.19 * size))
  }
}
function no(/** @type {ContractsTypes.Melee} */ d) {
  let { fx: t, age, frame, side, forward, size } = d,
    l = y(age, -0.36, -0.065, 0.18, 0.83),
    c = t.offset(frame.root, forward, 0.78).addScaledVector(vector3, 1.07)
  for (let index = 0; index < 6; index++) {
    let angle = (index * TAU) / 6 + V(age, -0.35, 0.02) * 0.86,
      g = t.v().copy(vector3).multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)),
      u = t.offset(c, g, size * (0.37 + l * 0.46)),
      r = t.offset(u, g, 0.52 * l).addScaledVector(forward, -0.18)
    rt(d, u, r, 0.19 * l, l, angle + age)
  }
}
var /** @type {ContractsTypes.RGB} */ Dt = [0.43, 0.068, 1],
  /** @type {ContractsTypes.RGB} */ Be = [0.83, 0.13, 0.59],
  /** @type {ContractsTypes.RGB} */ Bt = [1, 0.213, 0.037],
  /** @type {ContractsTypes.RGB} */ ae = [1, 0.43, 0.062],
  /** @type {ContractsTypes.RGB} */ re = [0.12, 0.29, 1],
  /** @type {ContractsTypes.RGB} */ se = [0.45, 0.22, 0.86],
  /** @type {ContractsTypes.RGB} */ Qt = [0.44, 0.91, 1],
  /** @type {ContractsTypes.RGB} */ kt = [1, 0.62, 0.94],
  /** @type {ContractsTypes.RGB} */ ct = [1, 0.77, 0.31],
  Fe = {
    hammer_grz_skill_a_longrange: Kt(
      Z(re, Qt, Zt(5, 1, 2.61), E(G(6, 1.41, 2.65), x(0.08, 1.83, 3.8), Re)),
      3,
      5,
      0.82,
    ),
    hammer_grz_skill_a_shortrange: Z(Dt, ct, $(5, 2.11, 2.3, 5.34), C(5, 2.63, 1.85, 1.18)),
    hammer_grz_skill_b: Z(Bt, ct, $(9, TAU, 1.89, 8.1), E(x(0.01, 1.27, -4.8), G(3, 0.79, 0.88))),
    hammer_grz_skill_c: Z(ae, kt, bt(2.34, 0.27, 1.45), E(x(0.29, 1.68, 3.7), C(7, 3.85, 1.62, 0.51))),
    hammer_grz_skill_d: Z(Be, ct, bt(-3.7, 1.25, 1.63, !0), x(-0.42, 1.64, -4), C(9, TAU, 1.86, 1.07)),
    hammer_grz_skill_e: Z(
      Dt,
      Qt,
      Zt(4, -1, 1.44),
      C(3, 1, 1.14, 0.53),
      C(5, 2.1, 1.41, 0.7),
      C(7, 3, 1.81, 0.94),
      G(8, 1.67, 2.53),
    ),
    hammer_grz_skill_f: Z(Bt, kt, $(6, 4.43, 1.42, 5.1), G(2, 0.56, 0.76), x(0.12, 1.53, 6.05, 0.56)),
    hammer_grz_skill_g: Kt(
      Z(Be, kt, $(12, TAU, 2.54, 7.31), E(C(8, TAU, 2, 1.25), G(4, 0.82, 2))),
      4,
      -4.3,
      0.67,
    ),
    hammer_grz_skill_h: Z(
      re,
      ct,
      bt(6.14, -0.68, 1.32),
      x(-0.31, 1.75, -4),
      E(x(0.46, 1.6, 4), C(5, TAU, 1.48, 0.71)),
    ),
    hammer_grz_skill_i: Z(
      ae,
      Qt,
      $(4, 0.89, 1.7, 11.31),
      C(3, 0.6, 1.6, 0.63),
      E(x(1.42, 1.09, 4.7, 1.24), C(3, 0.86, 1.29, 2.13)),
    ),
    hammer_grz_skill_j_end_attack_all: Z(
      Bt,
      ct,
      Pe,
      x(0.74, 1, 3),
      x(0.47, 1.25, -3.32),
      x(0.23, 1.45, 3.7),
      x(0.04, 1.7, -4.16),
      G(7, 1.68, 1.56),
    ),
    hammer_grz_skill_j_end_cancel_all: Z(se, Qt, je, no),
    hammer_grz_skill_k: Z(
      se,
      kt,
      $(7, 3.87, 2.13, 9.71, 0.63),
      C(5, 2.3, 1.57, 0.81),
      E(G(4, 1.23, 2.45), x(0.01, 1.93, -3.6)),
    ),
    hammer_grz_skill_l: Z(
      re,
      kt,
      Zt(3, 1, 2.71),
      x(1.19, 1.26, 4.6),
      E(G(3, 0.86, 3.17), C(6, TAU, 1.75, 0.87)),
    ),
    hammer_grz_skill_m: Z(
      ae,
      ct,
      $(8, TAU, 2.18, 8.24, 1.13),
      C(3, 0.75, 1.3, 0.75),
      G(3, 0.89, 1.58),
      C(7, 4.2, 1.78, 1.34),
    ),
    hammer_grz_attack_2combo_all: Z(
      Dt,
      kt,
      $(5, 2.84, 1.71, 6.87, -0.47),
      x(0.91, 1.25, -3),
      G(5, 0.96, 1.3),
    ),
    hammer_grz_attack_3combo_all: Z(
      Bt,
      Qt,
      bt(-2.31, 1.59, 2, !0),
      G(2, 0.68, 1.1),
      G(4, 0.97, 1.33),
      E(G(6, 1.28, 1.57), x(0.13, 1.76, 5)),
    ),
    hammer_grz_attack_3combo_backstep_all: Z(
      se,
      ct,
      Zt(2, -1, -2.63),
      x(0.61, 1.18, 3.4),
      C(4, 2.71, 1.69, 0.66),
      E(C(5, 2.62, 1.81, 1.34, !0), x(-0.1, 1.5, -4)),
    ),
    hammer_grz_attack_7combos_all: Z(
      Dt,
      [1, 0.36, 0.12],
      bt(7.43, 0.99, 1.59),
      x(-0.69, 1, 3),
      C(3, 2, 1.34, 0.81),
      x(0.43, 1.24, -4),
      G(3, 0.81, 1),
      x(0.04, 1.42, 4),
      C(5, 1.5, 1.61, 1.02),
      x(-0.35, 1.7, 4),
      C(10, TAU, 2, 1.22),
    ),
  }
var hammerSkillInfo = hammerSkillInfoData
var Ie = {
  hammer_grz_skill_a_longrange: [
    'sky',
    ['bolt', 72, 152, 0.95, -21],
    ['bolt', 195, 141, 0.92, 161],
    ['meteor', 113, 90, 0.75, 38],
    ['hammer', 133, 100, 0.61, 58],
    ['ground', 133, 222, 0.94],
    ['star', 148, 193, 0.53],
    L('M15 49L72 202 63 118 48 129ZM236 18L183 190 216 88 199 81Z'),
  ],
  hammer_grz_skill_a_shortrange: [
    'dusk',
    ['rush', 116, 95, 1, 73],
    ['hammer', 113, 108, 0.79, 143],
    ['ground', 142, 215, 0.95],
    ['star', 151, 185, 0.54],
    L('M33 17Q37 151 85 169L51 111 67 117Z'),
  ],
  hammer_grz_skill_b: [
    'ember',
    ['impact', 117, 184, 1.18],
    ['quake', 131, 171, 0.83],
    ['maul', 103, 91, 0.78, 64],
    ['ground', 126, 223, 0.76],
    L('M55 199L5 150 43 159 14 114ZM189 196L247 101 220 171 240 163Z', 'gold'),
  ],
  hammer_grz_skill_c: [
    'sun',
    ['boxer', 70, 154, 0.7, 12],
    ['crescent', 114, 132, 1, 61],
    ['maul', 135, 95, 0.82, 22],
    ['star', 207, 84, 0.61],
    L('M7 188Q114 244 246 105Q173 238 7 188Z'),
  ],
  hammer_grz_skill_d: [
    'rose',
    ['cut', 120, 78, 0.93, 52],
    ['maul', 87, 100, 0.56, -69, -1],
    ['hammer', 161, 133, 0.78, 172],
    ['impact', 176, 205, 0.51],
    L('M14 53Q144 12 231 182Q155 78 14 53Z'),
  ],
  hammer_grz_skill_e: [
    'dusk',
    ['cliff', 134, 180, 1.2],
    ['bolt', 128, 120, 1.1, 8],
    ['maul', 94, 88, 0.69, -43],
    ['ring', 125, 186, 0.81, -7],
    ['ring', 130, 207, 1.1, -7],
    L('M10 91L33 143 37 119 68 167 14 135ZM164 188L237 124 201 138Z', 'gold'),
  ],
  hammer_grz_skill_f: [
    'blood',
    ['rush', 130, 72, 1.2, 91],
    ['maul', 65, 99, 0.56, 149],
    ['maul', 178, 107, 0.61, -147, -1],
    ['ground', 132, 203, 0.95],
    ['star', 121, 186, 0.62],
    L('M20 156Q1 66 117 20L65 67 90 60Q32 95 20 156Z'),
  ],
  hammer_grz_skill_g: [
    'plum',
    ['halo', 139, 103, 0.85, 22],
    ['flame', 148, 109, 0.95, 29],
    ['hammer', 111, 143, 0.91, 47],
    ['star', 156, 100, 0.69],
    L('M221 40Q273 138 119 198Q241 171 237 93L244 112Z', 'silver'),
  ],
  hammer_grz_skill_h: [
    'frost',
    ['swirl', 119, 124, 1.1, 84],
    ['hammer', 125, 136, 0.78, -52],
    ['ring', 124, 134, 1.03, 32],
    ['star', 43, 102, 0.45],
    L('M113 232Q175 227 229 94L226 142 246 128Q187 224 113 232Z'),
  ],
  hammer_grz_skill_i: [
    'sun',
    ['hero', 90, 158, 0.77, -22],
    ['cut', 152, 116, 0.91, -34],
    ['maul', 138, 139, 0.83, 8],
    ['star', 196, 66, 0.72],
    L('M13 203L30 110 56 170 46 126 80 206ZM229 203L237 113 205 156 203 103 184 201Z', 'gold'),
  ],
  hammer_grz_skill_j_end_attack_all: [
    'ember',
    ['eclipse', 133, 96, 0.91],
    ['flame', 132, 129, 1.19],
    ['quake', 128, 187, 1.09],
    ['hammer', 129, 121, 0.81, 180],
    ['ground', 128, 205, 0.98],
    ['star', 130, 186, 0.58],
    L('M26 130L44 188 130 225 190 194 228 115 207 206 131 244 33 202Z', 'silver'),
  ],
  hammer_grz_skill_j_end_cancel_all: [
    'moon',
    ['halo', 127, 114, 0.9, 45],
    ['hammer', 117, 128, 0.95, -34],
    ['shield', 143, 143, 0.69],
    ['ring', 121, 152, 0.92, -25],
    L('M1 31L53 64 36 23 85 92ZM253 6L211 42 212 18 174 104Z'),
  ],
  hammer_grz_skill_k: [
    'plum',
    ['wing', 128, 109, 0.91],
    ['meteor', 83, 130, 0.67, 25],
    ['meteor', 171, 106, 0.67, 61],
    ['ground', 123, 213, 0.78],
    ['star', 128, 177, 0.57],
    L('M144 18L115 83 152 67 102 166 121 105 85 128Z'),
  ],
  hammer_grz_skill_l: [
    'sky',
    ['rush', 155, 113, 0.99, 97],
    ['hammer', 85, 131, 0.77, -32],
    ['bolt', 166, 112, 0.95, 8],
    ['impact', 129, 191, 0.45],
    L('M63 195L18 60 17 130ZM177 46Q230 94 204 179L237 112 216 119Z'),
  ],
  hammer_grz_skill_m: [
    'sun',
    ['cut', 108, 117, 1.1, 62],
    ['meteor', 62, 94, 0.46],
    ['meteor', 139, 63, 0.37, 19],
    ['maul', 131, 126, 0.86, 67],
    ['quake', 147, 205, 0.71],
    L('M19 127Q57 219 205 195Q71 266 19 127Z', 'gold'),
  ],
  hammer_grz_attack_2combo_all: [
    'dusk',
    ['quake', 89, 143, 0.78, -23],
    ['crescent', 133, 135, 1.08, 12],
    ['maul', 143, 115, 0.81, 24],
    ['star', 191, 137, 0.48],
    L('M10 70L47 126 38 98 82 130ZM177 129L208 85 206 109 244 73Z'),
  ],
  hammer_grz_attack_3combo_all: [
    'blood',
    ['impact', 114, 118, 1],
    ['hammer', 67, 159, 0.47, -38],
    ['hammer', 195, 159, 0.47, 38],
    ['hammer', 128, 119, 0.72, 1],
    ['star', 127, 78, 0.55],
    L('M27 20L19 108 68 64 36 73ZM46 185L123 215 10 227Z', 'silver'),
  ],
  hammer_grz_attack_3combo_backstep_all: [
    'moon',
    ['rush', 148, 120, 1.2, -13, -1],
    ['bolt', 195, 144, 0.81, 1],
    ['hero', 78, 129, 0.81, -17, -1],
    ['maul', 104, 132, 0.58, 65],
    ['ground', 184, 235, 0.62],
    L('M94 236Q229 227 239 95L219 144 215 119Q205 190 94 236Z'),
  ],
  hammer_grz_attack_7combos_all: [
    'dusk',
    ['swirl', 127, 118, 1.06, -43],
    ['chain', 89, 139, 0.85, 38],
    ['maul', 140, 113, 0.8, 41],
    ['crescent', 124, 124, 0.96, 123],
    ['star', 209, 113, 0.55],
    L('M12 168Q76 267 212 193L167 225 193 227Q47 266 12 168Z', 'gold'),
  ],
}
var co = {
    pitch: 0.69,
    edge: 'stone',
    hit: 'bk_slam',
    swing: 'hero_swing_heavy',
  },
  /** @type {ContractsTypes.Kit & ContractsTypes.Palette} */ lo = {
    impact: we,
    tint: [0.44, 0.104, 1],
    accent: [1, 0.58, 1],
    cuts: ['slash', 'crescent'],
    reach: 0.42,
    weight: 1.42,
    turn: -1.75,
    pitch: 0.21,
    distance: 1.26,
    lead: 0.39,
  },
  /** @type {ContractsTypes.Motion[]} */ ho = de(
    lo,
    ye(
      [
        {
          clip: 'hammer_grz_skill_a_longrange',
          label: 'Long slam',
          style: 'storm',
          hits: [1.106],
          charge: 0.875,
          view: {
            turn: -1.75,
            pitch: 0.21,
            distance: 1.59,
            lead: 1.09,
          },
          reaction: {
            lift: 1.38,
            push: 1.53,
          },
        },
        {
          clip: 'hammer_grz_skill_a_shortrange',
          label: 'Close slam',
          style: 'rift',
          hits: [0.968],
        },
        {
          clip: 'hammer_grz_skill_b',
          label: 'Ground breaker',
          style: 'rift',
          hits: [0.5],
        },
        {
          clip: 'hammer_grz_skill_c',
          reaction: {
            lift: 0.26,
            push: 1.14,
          },
          label: 'Driving swing',
          style: 'crescent',
          hits: [0.478],
        },
        {
          clip: 'hammer_grz_skill_d',
          label: 'Swing and crush',
          style: 'nova',
          hits: [0.572, 1.47],
        },
        {
          clip: 'hammer_grz_skill_e',
          label: 'Tremor chain',
          style: 'storm',
          hits: [0.57, 1.244, 1.764, 3.2],
        },
        {
          clip: 'hammer_grz_skill_f',
          reaction: {
            lift: 0.28,
            push: 0.6,
          },
          label: 'Double impact',
          style: 'rift',
          hits: [0.356, 0.834],
        },
        {
          clip: 'hammer_grz_skill_g',
          label: 'Charged smash',
          style: 'nova',
          hits: [1.22],
          charge: 0.93,
        },
        {
          clip: 'hammer_grz_skill_h',
          label: 'Hammer spin',
          style: 'cyclone',
          hits: [0.433, 1.142],
        },
        {
          clip: 'hammer_grz_skill_i',
          label: 'Low launcher',
          view: {
            turn: 0.38,
            pitch: 0.13,
            distance: 1.53,
            lead: 0.72,
          },
          reaction: {
            lift: 1.18,
            push: 0.86,
          },
          style: 'flare',
          hits: [0.473, 1.219],
        },
        {
          clip: 'hammer_grz_skill_j_end_attack_all',
          label: 'Volcanic smash',
          cast: De,
          spawnTargets: He,
          view: {
            turn: -1.78,
            pitch: 0.26,
            distance: 2.06,
            lead: 0.27,
          },
          style: 'cyclone',
          hits: [0.85, 1.15, 1.45, 1.75, 2.46],
        },
        {
          clip: 'hammer_grz_skill_j_end_cancel_all',
          label: 'Spin and recover',
          style: 'ward',
          hits: [0.823],
        },
        {
          clip: 'hammer_grz_skill_k',
          reaction: {
            lift: 0.42,
            push: 0.73,
          },
          label: 'Heavy double',
          style: 'rift',
          hits: [0.8, 2.192],
        },
        {
          clip: 'hammer_grz_skill_l',
          label: 'Thunder strikes',
          style: 'storm',
          hits: [1.103, 2.614],
        },
        {
          clip: 'hammer_grz_skill_m',
          label: 'Hammer barrage',
          style: 'rift',
          hits: [1.15, 2.337, 3.215],
        },
        {
          clip: 'hammer_grz_attack_2combo_all',
          label: 'Double smash',
          style: 'rift',
          hits: [0.583, 1.111],
        },
        {
          clip: 'hammer_grz_attack_3combo_all',
          label: 'Triple slam',
          style: 'nova',
          hits: [1.154, 2.56, 3.582],
        },
        {
          clip: 'hammer_grz_attack_3combo_backstep_all',
          label: 'Retreating smash',
          style: 'storm',
          hits: [1.154, 2.56, 3.582],
        },
        {
          clip: 'hammer_grz_attack_7combos_all',
          label: 'Heavy flurry',
          style: 'cyclone',
          hits: [0.483, 1.283, 1.717, 2.35, 3.217, 4.183, 4.8, 5.733],
        },
      ],
      Fe,
    ),
  )
var T = at(ie, 'hammer_'),
  hammer = [
    T('grz_skill_i', [45, 79], {
      approach: 5.8,
      pursue: 3.5,
    }),
    T('grz_skill_a_longrange', [149], {
      approach: 8.7,
      lift: 2.1,
      strain: 0.2,
      range: 5,
      description: 'Leap toward the target and land in a burst of lightning.',
    }),
    T('grz_skill_h', [52, 80], {
      approach: 3.7,
      range: 5.2,
      description: 'Chase the target with a turning swing and raise a whirlwind.',
    }),
    T('grz_skill_e', [38, 41, 46, 116], {
      approach: 4,
      pursue: 2.8,
      strain: 0.29,
      description: 'Send out three tremors, then bring lightning down with a delayed fourth blow.',
    }),
    T('grz_skill_a_shortrange', [130], {
      approach: 5.9,
      lift: 1.4,
      strain: 0.18,
    }),
    T('grz_skill_b', [104], {
      approach: 2.6,
      range: 4.6,
      strain: 0.25,
      description: 'Crack the ground with one fast slam.',
    }),
    T('grz_skill_c', [89], {
      approach: 2.9,
      range: 5.3,
      description: 'Swing the hammer in a wide arc in front of you.',
    }),
    T('grz_skill_d', [53, 95], {
      approach: 3.5,
      range: 4.7,
      description: 'Swing wide and crush the ground with a second blow.',
    }),
    T('grz_skill_f', [42, 65], {
      range: 4.5,
      strain: 0.24,
      description: 'Land two quick blows in place. The second breaks the ground.',
    }),
    T('grz_skill_g', [173], {
      approach: 3.2,
      range: 4.8,
      strain: 0.31,
      description: 'Build power into a single explosive smash.',
    }),
    T('grz_skill_k', [72, 117], {
      approach: 4,
      pursue: 2.6,
      strain: 0.23,
    }),
    T('grz_skill_l', [82, 126], {
      approach: 6.1,
      pursue: 2.9,
      description: 'Close in with a heavy blow and call down lightning on the next swing.',
    }),
    T('grz_skill_m', [59, 67, 121], {
      approach: 6.3,
      pursue: 3.6,
      range: 4.8,
      strain: 0.27,
    }),
    T('grz_attack_3combo_all', [63, 77, 128], {
      approach: 4.1,
      pursue: 2.5,
      strain: 0.29,
    }),
    T('grz_attack_3combo_backstep_all', [62, 74, 122], {
      range: 5.2,
      strain: 0.2,
      role: 'Heavy combo',
      description: 'Strike three times and call down lightning on the last blow.',
    }),
    T('grz_attack_7combos_all', [34, 36, 38, 40, 42, 46, 52, 104], {
      approach: 5.3,
      pursue: 3.2,
      range: 4.9,
      description: 'Carry eight swings through the target and finish with a whirlwind.',
    }),
    T('grz_skill_j_end_cancel_all', [0], {
      support: 'guard',
      description: 'Spin into a protective ward.',
    }),
  ]
var I = at(ee, 'nodachi_'),
  z = at(ge, 'sword_shield_'),
  lt = at(fe, 'bow_'),
  dt = at(be, 'dual_swords_'),
  W = at(ke, 'gun_sword_'),
  za = {
    nodachi: [
      I('skill_01', [36, 38, 62], {
        cooldown: 4.2,
        approach: 5,
        pursue: 2.7,
        description: 'Step forward through three rising cuts.',
      }),
      I('skill_02', [41, 49, 88], {
        cooldown: 5.1,
        approach: 3,
        strain: 0.2,
        description: 'Drive forward with two cuts and crack the ground on the third.',
      }),
      I('skill_03', [32, 121], {
        cooldown: 4.5,
        approach: 2,
        range: 5.2,
        description: 'Delay the second cut for a heavy strike with extra reach.',
      }),
      I('combo_attack_02_all', [24, 20, 20, 27, 32, 32, 78], {
        cooldown: 6.8,
        approach: 5,
        pursue: 3.4,
        description: 'Pursue the target with six quick cuts and an explosive seventh strike.',
      }),
      I('skill_04', [85], {
        approach: 8,
        description: 'Close the gap with a quick draw cut.',
      }),
      I('skill_05_sequence', [34, 103], {
        range: 4.5,
        strain: 0.14,
        description: 'Charge a wide sweep and burst outward in every direction.',
      }),
      I('skill_06_sequence', [35, 79], {
        description: 'Guard behind a whirling blade, then sweep wide.',
        range: 4.4,
        protection: {
          easy: 0.73,
          hard: 0.45,
        },
      }),
      I('combo_attack_01_all', [22, 23, 25, 26, 33, 59], {
        description: 'Advance through six cuts and finish with a wide sweep.',
        approach: 4,
        pursue: 2.8,
        air: I('combo_attack_air_all', [24, 23, 26, 27, 32, 65], {
          approach: 6,
          pursue: 3.6,
          lift: 1.2,
        }),
      }),
      I('combo_attack_03_all', [22, 24, 22, 24, 26, 25, 27, 35, 89], {
        approach: 8,
        pursue: 4.3,
        strain: 0.23,
      }),
      I('combo_attack_04_all', [22, 26, 24, 24, 29, 40, 83], {
        approach: 6,
        pursue: 3.2,
        protection: {
          easy: 0.29,
          hard: 0.16,
        },
        description: 'Roll into a flurry of cuts and finish with a whirlwind.',
      }),
      I('combo_attack_05_all', [22, 23, 25, 26, 26, 30, 36, 94], {
        approach: 7,
        pursue: 4,
        range: 4.7,
      }),
      I('combo_attack_wave_all', [18, 19, 20, 22, 25, 55], {
        description: 'Hold your ground and send six cutting waves forward.',
        range: 6,
        air: I('combo_attack_air_wave_all', [25, 26, 27, 48], {
          range: 5,
          lift: 1.1,
          description: 'Send four cutting waves forward from the air.',
        }),
      }),
    ],
    'sword-shield': [
      z('skill_a', [90], {
        cooldown: 3.2,
        approach: 6,
        lift: 1.25,
      }),
      z('skill_c', [77], {
        cooldown: 3.5,
        approach: 3,
        lift: 2,
        launch: !0,
        description: 'Rise with a single slash and follow up in the air.',
      }),
      z('skill_f_all', [40, 43, 88], {
        cooldown: 5.2,
        approach: 3.4,
        strain: 0.2,
        description: 'Slam your shield down, then strike twice more with shockwaves.',
      }),
      z('skill_j_all', [32, 35, 36, 79], {
        cooldown: 5.5,
        approach: 4,
        pursue: 3.4,
        description: 'Unleash four bursts of thrusts in quick succession.',
      }),
      z('skill_m', [62], {
        cooldown: 2.3,
        approach: 2.7,
      }),
      z('skill_n', [19, 18, 18, 22, 49], {
        cooldown: 4.2,
        approach: 3.6,
        pursue: 3,
      }),
      z('coolswordshield_attack_c_throw', [38, 94], {
        range: 6,
        strain: 0.32,
        role: 'Stance break',
        description: 'Hook the target and strain its stance. Bosses stay in place.',
      }),
      z('coolswordshield_attack_b_throw', [0], {
        support: 'challenge',
        role: 'Defense',
        description: 'Raise your shield and brace against incoming attacks.',
      }),
      z('guard_all', [0], {
        support: 'cover',
        role: 'Barrier',
        description: 'Draw a protective barrier to absorb incoming damage.',
      }),
      z('handsomeswordshield_impact', [116], {
        approach: 2.5,
        strain: 0.32,
        role: 'Stance break',
        description: 'Drive your shield into the target to weaken its stance.',
      }),
      z('skill_i_all', [0, 0, 0, 0], {
        support: 'guard',
        description: 'Shelter behind a curved barrier to block incoming blows.',
      }),
      z('skill_e_all', [37, 133], {
        approach: 2,
        range: 4.8,
        strain: 0.2,
        role: 'Charged attack',
        description: 'Plant your sword and unleash a burst of lightning.',
      }),
      z('skill_j_to_k_all', [30, 30, 32, 42, 89], {
        approach: 4.6,
        pursue: 4.3,
        strain: 0.16,
      }),
      z('skill_m_charge_hit', [114], {
        approach: 3,
        strain: 0.3,
        description: 'Charge a single slash to weaken the target\u2019s stance.',
      }),
      z('dsas_v3_buff', [0], {
        support: 'heal',
      }),
      z('coolswordshield_attack_d_throw', [0, 126, 0], {
        range: 4.5,
        description: 'Throw your shield in a returning arc for one hit beyond sword range.',
      }),
      z('atk_3combo_a_all', [32, 38, 59], {
        range: 3.7,
      }),
      z('atk_3combo_c_all', [48, 51, 93], {
        approach: 5,
        pursue: 2.7,
        strain: 0.21,
        description: 'Advance with three slower blows and split the ground on the last.',
      }),
      z('atk_4combo_all', [36, 45, 48, 103], {
        approach: 6,
        pursue: 3.4,
      }),
      z('atk_shield_2combo_all', [42, 74], {
        approach: 2,
        strain: 0.23,
        description: 'Strike twice with your shield. The second blow weakens the target\u2019s stance.',
      }),
      z('dsas_v1_combo1', [32, 34, 38, 75], {
        approach: 4.1,
        pursue: 3,
        description: 'Step through four cuts and finish with a wide slash.',
      }),
      z('dsas_v1_combo2', [31, 33, 64], {
        approach: 3.5,
        strain: 0.28,
        description: 'Rush in with three quick hits. The last spin strains the target\u2019s stance.',
      }),
      z('dsas_v1_combo3', [32, 27, 30, 34, 86], {
        approach: 4.5,
        pursue: 4.2,
      }),
      z('dsas_v1_combo4', [28, 29, 31, 54], {
        approach: 3.5,
        protection: {
          easy: 0.62,
          hard: 0.35,
        },
        description: 'Lead with your shield to guard the opening, then sweep across the target.',
      }),
      z('dsas_v1_combo5', [39, 42, 48, 94], {
        approach: 6.5,
        pursue: 2.7,
        range: 4.7,
      }),
      z('dsas_v1_combo6', [38, 41, 84], {
        approach: 3.5,
        pursue: 3.8,
        strain: 0.2,
        description: 'Follow two measured blows with a rushing slam.',
      }),
      z('dsas_v2_combo1', [28, 32, 55], {
        approach: 5,
        pursue: 3.1,
      }),
      z('dsas_v2_combo2', [27, 33, 34, 60], {
        approach: 3.3,
        pursue: 2.5,
        description: 'Step in with four hits and finish with an outward burst.',
      }),
      z('dsas_v2_combo3', [23, 27, 29, 30, 58], {
        approach: 5.2,
        pursue: 3.4,
      }),
      z('dsas_v3_combo_a', [28, 31, 52], {
        approach: 2.6,
        range: 4,
        description: 'Chain three slashes into a whirlwind.',
      }),
      z('dsas_v3_combo_b', [42, 47, 76], {
        approach: 6.8,
        pursue: 3,
      }),
      z('dsas_v3_combo_c', [32, 32, 56], {
        approach: 3.4,
        range: 4.5,
        description: 'Sweep twice and finish with a crossing slash.',
      }),
    ],
    bow: [
      lt('combo_attack_02_all', [38, 33, 34, 32, 70], {
        cooldown: 5.6,
        strafe: 2.8,
        description: 'Fire on the move and finish with an explosive fifth shot.',
      }),
      lt('combo_attack_03_all', [36, 38, 42, 46, 81], {
        cooldown: 6,
        retreat: 3.5,
      }),
      lt('combo_attack_04_all', [101, 155], {
        cooldown: 6.2,
        strain: 0.25,
        redraw: 0.6,
      }),
      lt('skill_04_charge_lv3_sequence', [168], {
        cooldown: 5.1,
        strain: 0.18,
        redraw: 0.6,
        description: 'Plant your feet and charge an arrow that bursts on impact.',
      }),
      lt('skill_04_charge_lv1_sequence', [133], {
        strafe: 1.5,
        description: 'Charge a precise shot while moving.',
      }),
      lt('skill_04_charge_lv2_sequence', [147], {
        retreat: 1.5,
        description: 'Step back and fire a wide spread of charged arrows.',
      }),
      It(lt),
    ],
    'dual-swords': [
      dt('combo_attack_02_all', [23, 26, 24, 30, 33, 70], {
        cooldown: 5.7,
        approach: 4,
        pursue: 3.6,
        description: 'Alternate blades as you advance. The sixth hit bursts outward.',
      }),
      dt('cooltwinsword_comboa', [28, 31, 38, 60], {
        cooldown: 4.5,
        approach: 4,
        range: 4.4,
        description: 'Cross the target with four alternating cuts.',
      }),
      dt('cooltwinsword_combob', [36, 62], {
        cooldown: 3.1,
        approach: 3.2,
      }),
      dt('handsometwinsword_combob', [35, 36, 40, 78], {
        cooldown: 5.3,
        approach: 7,
        pursue: 4,
        description: 'Advance in four measured strikes and finish with a burst.',
      }),
      dt('cooltwinsword_shout', [0], {
        support: 'haste',
        role: 'Cooldown recovery',
      }),
      It(dt),
      dt('handsometwinsword_comboa', [122], {
        approach: 3.4,
        range: 4.5,
        strain: 0.18,
        description: 'Step in and swing both blades through a broad arc.',
      }),
    ],
    gunner: [
      j('skill_a_spinner_all', [19, 19, 20, 20, 39], {
        cooldown: 3.7,
        strafe: 2.3,
        fullBody: !0,
        description: 'Spin through five bursts while steering your approach.',
      }),
      j('skill_f_spiralshot', [39, 58], {
        cooldown: 3.1,
        retreat: 1.8,
        description: 'Step back and fire two spiraling shots.',
      }),
      j('skill_h_360d_twistshoot', [25, 25, 24, 26, 48], {
        cooldown: 4.6,
        strafe: 3.1,
        role: 'Moving volley',
        description: 'Fire five bursts as you turn. Keep moving through the volley.',
      }),
      j('skill_i_boosterattack', [37, 57], {
        cooldown: 3.4,
        retreat: 3.5,
        fullBody: !0,
        role: 'Retreat',
        description: 'Fire two bursts while boosting away from the target.',
      }),
      j('skill_b_all', [154], {
        strain: 0.28,
        description: 'Build up a blast that weakens the target\u2019s stance.',
      }),
      j('skill_c_upperatk', [84], {
        lift: 2.3,
        launch: !0,
      }),
      j('skill_e_ex_all', [34, 34, 38, 85], {
        strain: 0.16,
        description: 'Charge a barrage that ends with a piercing shot.',
      }),
      j('skill_g_rapid_explosion_all', [24, 23, 23, 23, 25, 71], {
        strafe: 2,
        role: 'Explosive burst',
        description: 'Keep moving through six explosive bursts. The last blast hits hardest.',
      }),
      j('skill_j_uppercut_a', [42, 64], {
        approach: 4,
        lift: 1.2,
      }),
      j('skill_k_uppercut_b', [102], {
        approach: 3,
        strain: 0.2,
        description: 'Step in and drive upward into a single explosion.',
      }),
      Ut(
        'skill_l_jumptwistshot_a_all',
        [
          [17, 17],
          [18, 18],
          [7, 8, 7, 8, 8],
          [7, 55],
        ],
        {
          landAt: 2.443,
          strafe: 2.8,
          planted: [0.76, 2.55],
          description:
            'Keep moving through four aerial bursts. Eleven shots land in all, ending with a heavy hit.',
        },
      ),
      Ut('skill_l_jumptwistshot_b_all', [[36], [19, 19], [8, 8, 8, 7, 8], [9, 11, 55]], {
        landAt: 2.527,
        strain: 0.14,
        description: 'Land eight hits through the jump, then fire upward to call down three more strikes.',
      }),
      j('atk_2combo_all', [38, 48], {
        strafe: 3.5,
      }),
      j('atk_3combo_all', [26, 28, 31, 78], {
        strafe: 1.8,
        description: 'Fire three quick shots followed by a heavier explosive shot.',
      }),
      j('atk_4comboshoot_a_all', [27, 29, 30, 53], {
        strafe: 2.3,
      }),
      j('atk_4comboshoot_b_all', [40, 42, 68], {
        strain: 0.17,
      }),
      j('atk_8combo_all', [30, 31, 33, 35, 38, 88], {
        strafe: 1.4,
        description: 'Keep moving through a long barrage and finish with a heavy shot.',
      }),
    ],
    'gun-sword': [
      W('skill_02', [44, 59], {
        cooldown: 3.4,
        approach: 4.8,
        description: 'Step forward with two low cuts.',
      }),
      W('skill_03', [36, 34, 38, 65], {
        cooldown: 4.9,
        approach: 5,
        pursue: 2.4,
      }),
      W('skill_04', [52, 79], {
        cooldown: 4.1,
        approach: 4,
        lift: 1.75,
      }),
      W('combo_attack_shoot_all', [38, 42, 63], {
        cooldown: 4.5,
        retreat: 2.5,
        air: W('combo_attack_air_shoot_all', [39, 41, 65], {
          lift: 1.5,
          description: 'Fire three times from the air, ending in a spreading burst.',
        }),
      }),
      W('skill_01_sequence', [136], {
        retreat: 2.4,
        description: 'Step back and fire a charged shot.',
      }),
      W('skill_05_sequence', [48, 81], {
        approach: 5.4,
        pursue: 3.7,
        description: 'Spin as you close the gap, then finish with a sweeping cut.',
      }),
      W('combo_attack_01_all', [32, 28, 39, 40, 67], {
        approach: 5,
        pursue: 3,
      }),
      W('combo_attack_02_all', [44, 39, 48, 51, 87], {
        approach: 6,
        pursue: 3.4,
        strain: 0.19,
      }),
      W('combo_attack_04_all', [32, 29, 35, 38, 38, 63], {
        approach: 6.5,
        pursue: 3.5,
        description: 'Turn through a six-hit combo and finish with a wide burst.',
      }),
      W('combo_attack_05_all', [31, 27, 34, 36, 33, 39, 64], {
        approach: 7,
        pursue: 4.1,
        description:
          'Follow the target with alternating cuts and shots. The seventh hit deals the most damage.',
      }),
      W('dodge_shoot_b', [102], {
        retreat: 3.6,
        protection: {
          easy: 0.38,
          hard: 0.21,
        },
      }),
    ],
    fists: Me,
    scythe: xe,
    staff: Ve,
    greatsword: Le,
    spear: Ze,
    hammer,
  }
export { Qe as a, ee as b, za as c }
