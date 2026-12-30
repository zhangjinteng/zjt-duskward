// 剑盾入口。延迟读取四类数据，保持技能、图标、说明和声音使用同一片段标识。
// 笔触循环从 0 开始存顶点，index 非零时才读取上一段，结束后保留末端顶点。
import { defineGetters } from '../../core/exports.ts'
import {
  c as T,
  a as vt,
  h as I,
  f as vector33,
  d as k,
  e as M,
  g as vector322,
} from '../../effects/brush-strokes.js'
import { q as TAU, createActor, setClip, easeOutCubic, clamp as clampRef } from '../../animation/idle.ts'
import { shieldSkillInfoData } from '../weapon-descriptions.ts'
import { bt, Jt, ue, tt, Vt, at, ao, kt, Us } from './choreography.js'
import { ct } from './projectile.js'

/** @import * as Wm from './contracts.ts' */
// 由下一行 defineGetters 一次性注册各延迟属性。
var mp = /** @type {Wm.IllustratedCatalog} */ ({})
defineGetters(mp, {
  details: () => shieldSkillInfo,
  icons: () => ji,
  skills: () => fp,
  voice: () => qi,
})

// ── 剑盾动作配色与独立演出。时刻以片段起始为零，收尾与预览共用采样。
var /** @type {Wm.RGB} */ W = [1, 0.306, 0.038],
  /** @type {Wm.RGB} */
  C = [1, 0.59, 0.147],
  /** @type {Wm.RGB} */
  Y = [1, 0.84, 0.52],
  /** @type {Wm.RGB} */
  R = [0.34, 0.89, 1],
  /** @type {Wm.RGB} */
  U = [0.026, 0.255, 1],
  /** @type {Wm.RGB} */
  $ = [0.012, 0.82, 0.89],
  /** @type {Wm.RGB} */
  wt = [0.29, 0.076, 1]
/** @param {Wm.Fx} t @param {number} o */
function mt(t, o, s = C) {
  if (!o) return
  let { base, tip } = t.current
  ;(t.line(base, tip, 0.092, s, 0.64 * o), t.line(base, tip, 0.016, Y, 2 * o), t.glint(tip, 0.18, s, o))
}
/** @param {Wm.Fx} t @param {number} o @param {number} s */
function _t(t, o, s, e = C) {
  if (!o) return
  let { shield, normal, up: c } = t.current,
    a = t.v().crossVectors(c, normal).normalize(),
    l = t.offset(shield, normal, 0.09)
  ;(t.veil.plane(l, a, c, s, s, e, o, T.seal, t.t * 0.46), t.glint(l, 0.4, R, o * 0.87))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function ot(t, o, s, e, n = U) {
  e && (t.light.disc(o, s, n, e, vt.flare), t.light.disc(o, s * 0.58, R, e * 0.22, vt.flare))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {number} n @param {Wm.RGB} r @param {number} c */
function Nt(t, o, s, e, n, r, c, a = 1) {
  if (!n || t.reduced) return
  let l = t.v(),
    position = t.v()
  for (let index = 0; index < c; index++) {
    let p = 6 * index,
      h = (I(p) + t.t * (0.45 + I(p + 1) * 0.87)) % 1,
      angle = I(p + 2) * TAU + a * h * 1.45,
      f = s * (0.32 + I(p + 3) * 0.68) * (1 - 0.32 * h),
      m = 0.005 + 0.012 * I(p + 4),
      _ = Math.sin(h * Math.PI) * n
    ;(l.set(Math.cos(angle) * f, e * h, Math.sin(angle) * f).add(o),
      position.copy(l).addScaledVector(vector33, m * 4),
      (position.x -= Math.sin(angle) * a * m * f * 1.7),
      (position.z += Math.cos(angle) * a * m * f * 1.7),
      t.line(l, position, m, r, _ * 2.3),
      index % 6 === 0 && t.light.flare(l, m * 6, m * 6, r, _, vt.star))
  }
}
var Ye = 0.552,
  jr = 0.728,
  Zr = 0.806,
  ws = 1.144,
  Qr = [-1, 0, 1]
/** @param {Pick<Wm.Vector,"x"|"y"|"z">} position @param {number} o @param {number} s */
function qr(position, o, s) {
  let e = 0.036 * Math.abs(o),
    n = k(s, Zr + e, ws + e),
    r = M(s, ws + e - 0.08, ws + e, ws + e + 0.02, 1.36 + e)
  ;((position.x = o * (1.68 - 0.6 * n + 0.24 * Math.sin(Math.PI * n))), (position.y = 0.38 * Math.sin(Math.PI * n)))
  let c = 5.12 + 0.89 * o - 0.29 * Math.abs(o),
    a = 2.06 - 0.26 * Math.abs(o) + 0.23 * o
  position.z = c + (a - c) * n - 0.19 * r
}
function M4() {
  let t = Qr.map((o) => createActor(103 + o, 'hero', 0, 0, Math.PI))
  return /** @param {Wm.Preview} o */ (o) => {
    let clock = o.clock
    for (let index = 0; index < t.length; index++) {
      let actor = t[index],
        r = Qr[index],
        c = Math.abs(r) * 0.036,
        a = clock - jr - c
      ;(qr(actor, r, clock),
        (actor.yaw = Math.PI + 0.45 * r),
        (actor.opacity = M(clock, 0, 0.23, 1.432, 1.697) * 0.29),
        setClip(actor, 'hit_combat_f', Math.max(0, a)),
        (o.actors[index + 1] = actor))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function k4(t, o, s, e, n, r) {
  let c = t.v().subVectors(s, o),
    a = c.length(),
    l = c.normalize(),
    i = t.v().crossVectors(l, vector33).normalize(),
    d = t.v().crossVectors(i, l).normalize(),
    p = 23,
    h = a / p,
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v()
  for (let index = 0; index < p; index++) {
    let w = (index + 0.5) / p,
      angle = (index * Math.PI) / 2 + r * 0.6 + t.t * 3.9,
      V = Math.sin(Math.PI * w) * (1 - n),
      angle2 = r + w * 7 - 16 * t.t
    ;(f
      .lerpVectors(o, s, w)
      .addScaledVector(i, V * Math.sin(angle2) * 0.3)
      .addScaledVector(d, V * (0.36 * Math.cos(angle2) - 0.32)),
      u.copy(l).multiplyScalar(0.71 * h),
      m
        .copy(i)
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(d, Math.sin(angle))
        .multiplyScalar(Math.min(0.058, 0.34 * h)))
    let L = Math.max(0, 1 - Math.abs((1 - w) * 2.8 - (t.t - 0.75) * 7))
    _.copy(f).add(u)
    for (let index2 = 1; index2 <= 10; index2++) {
      let angle3 = (TAU * index2) / 10
      ;(g.copy(f).addScaledVector(u, Math.cos(angle3)).addScaledVector(m, Math.sin(angle3)),
        t.line(_, g, 0.011, index2 < 6 ? R : C, (0.91 + L * 1.7) * e),
        _.copy(g))
    }
    index % 4 === 1 && t.glint(f, 0.068 + 0.1 * L, $, e * 0.76)
  }
  t.light.line(o, s, 0.087, U, n * e * 0.29)
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.Vector} s */
function V4(t, o, s) {
  let { t: e } = t,
    n = Math.abs(o) * 0.036,
    r = t.v()
  qr(r, o, e)
  let c = t.offset(r, vector33, 0.97),
    a = jr + n,
    l = e - a,
    i = M(e, a - 0.032, a + 0.044, 1.141, 1.432),
    d = e - ws - n,
    p = M(e, Ye - 0.03, Ye + 0.098, 1.087, 1.31),
    h = t.floor(r),
    u = M(e, 0.13, 0.48, 1.15, 1.55)
  if ((ot(t, h, 0.87, 0.24 * u, U), t.arc(h, vector33, 0.49, o + e * 2.48, 5.71, 0.017, C, 1.49 * u, 32), p)) {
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
      for (let index = 0; index < 16; index++) {
        let b = t.v(I(index + 93) - 0.5, I(index + 41) * 1.43 + 0.15, 0).add(r),
          w = t.v().copy(b)
        ;((w.z += I(index * 21) * 1.27 * M(e, 0.79, 0.92, 1.084, 1.238)), t.light.line(b, w, 0.026, R, i * 0.68))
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
/** @param {Wm.Fx} t */
function S4(t) {
  let {
      t: o,
      current: { shield, root },
    } = t,
    n = M(o, 0.022, 0.371, 0.552, 0.85),
    r = M(o, 0.441, 0.617, 1.076, 1.37),
    c = t.v(0, 0.027, 1.83)
  ;(_t(t, n * 0.73, 0.4 + 0.31 * n, C),
    t.illuminate(shield, $, 1.61 * r),
    Nt(t, root, 1.24, 1.83, n, $, 48),
    t.flash(t.at(Ye).shield, o - Ye, 0.72, C))
  for (let i of Qr) V4(t, i, shield)
  let a = o - ws
  ;(t.flash(t.offset(c, vector33, 0.82), a, 0.83, Y), t.wave(c, a, 2.51, 0.53, $, 1.05))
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
  /** @param {number} t */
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
  /** @type {Wm.RGB} */
  I1 = [1, 0.055, 0.014],
  Ra = [
    [-1.64, 1.89],
    [0.02, 2.71],
    [1.62, 1.94],
  ]
function L4() {
  let t = Ra.map(([spawnX, spawnZ], index) => createActor(106 + index, 'hero', spawnX, spawnZ, 0))
  return /** @param {Wm.Preview} o */ (o) => {
    let clock = o.clock
    for (let [e, actor] of t.entries()) {
      let r = k(clock, fe - 0.04, fe + 0.18)
      ;((actor.yaw = Math.atan2(-actor.x, -actor.z) + (e === 2 ? -1.75 : 1.75) * (1 - r)),
        (actor.opacity = 0.4 * M(clock, 0, 0.26, 1.093, 1.316)),
        setClip(actor, 'idle_combat', clock + 0.13 * e, !0),
        (o.actors[e + 1] = actor))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function z4(t, o, s) {
  let e = t.offset(o, vector33, 2.09 + 0.16 * k(t.t, 0.81, 0.98)),
    n = 0.34 * s
  for (let r of [-1, 1]) {
    let c
    for (let index = 0; index <= 25; index++) {
      let l = index / 25,
        i = t.offset(e, t.light.right, n * (2 * l - 1))
      ;(i.addScaledVector(t.light.up, r * n * Math.sin(l * Math.PI) * 0.56),
        c && (t.line(c, i, 0.055, I1, s), t.line(c, i, 0.016, C, s * 2.4)),
        (c = i))
    }
  }
  ;(t.light.line(t.offset(e, t.light.up, -n * 0.51), t.offset(e, t.light.up, n * 0.51), 0.069, Y, s * 2.7),
    t.glint(e, n * 0.57, I1, s))
}
/** @param {Wm.Fx} t */
function Z4(t) {
  let {
      t: o,
      current: { root, shield },
    } = t,
    n = M(o, 0.12, 0.54, 0.748, 1.15)
  ;(_t(t, n, 0.46 + 0.24 * n, C), t.illuminate(shield, W, 1.23 * n), Nt(t, root, 0.93, 2.31, n, W, 65))
  let shield2 = t.at(Ke).shield
  ;(t.flash(shield2, o - Ke, 0.95, C), t.wave(t.floor(shield2), o - Ke, 3.54, 0.51, W, 1.32))
  let c = M(o, 0.81, 0.89, 1.09, 1.31)
  for (let [a, l] of Ra) {
    let i = t.v(a, 0.028, l),
      d = t.offset(i, vector33, 0.98),
      p = k(o, Ke, fe),
      h = M(o, Ke, 0.72, 0.85, 1.09)
    if (h) {
      let u, f
      for (let index = 0; index <= 36; index++) {
        let _ = index / 36,
          g = _ * p,
          b = t.v().lerpVectors(shield2, d, g)
        b.y += 0.52 * Math.sin(g * Math.PI)
        let w = t.offset(b, vector33, 0.26 * Math.sin(_ * Math.PI))
        ;(index && t.veil.ribbon(/** @type {Wm.Vector} */ (u), b, w, /** @type {Wm.Vector} */ (f), W, h, (index - 1) / 36, _), (u = b), (f = w))
      }
      t.glint(/** @type {Wm.Vector} */ (u), 0.17, Y, h)
    }
    if (
      (t.burst(d, o - fe, I1, 42, 4.2, {
        life: 0.39,
        gravity: 1,
      }),
      t.flash(d, o - fe, 0.53, W),
      c)
    ) {
      ;(z4(t, i, c), ot(t, i, 0.78, c * 0.45, I1), t.arc(i, vector33, 0.5, o * 3, 6.17, 0.018, W, c * 2.5))
      let u = t.v(-a, 0, -l).normalize(),
        f = t.v().crossVectors(u, vector33),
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
  /** @type {Wm.RGB} */
  Xe = [0.049, 0.94, 0.46],
  spawnX2 = 1.85,
  spawnZ2 = 0.65,
  spawnX3 = 2.47,
  spawnZ3 = 3.25,
  Da = 0.64
function Q4() {
  /** @type {Wm.Actor} */
let actor = createActor(110, 'hero', spawnX2, spawnZ2, 0)
  actor.previewTarget = !1
  let actor2 = createActor(111, 'hero', spawnX3, spawnZ3, Math.atan2(spawnX2 - spawnX3, spawnZ2 - spawnZ3))
  return /** @param {Wm.Preview} s @param {boolean} e */ (s, e) => {
    let clock = s.clock
    ;((actor.opacity = 0.4 * M(clock, 0, 0.32, 2.61, 3.24)), setClip(actor, 'idle_combat', clock, !0))
    let time = clock - Da + 0.386
    ;((actor2.opacity = 0.39 * M(clock, 0, 0.21, 1.38, 1.98)),
      time < 0 || time > 0.94 ? setClip(actor2, 'idle_combat', clock, !0) : setClip(actor2, 'combo_attack_01_01', time))
    let c = M(clock - C1, 0, 0.043, 0.091, 0.24)
    ;((s.hero.pitch = e ? 0 : -0.078 * c), (s.hero.flash = 0.28 * c), (s.actors[1] = actor), (s.actors[2] = actor2))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function q4(t, o, s, e) {
  let n = t.offset(o, vector33, 1),
    r = 0.57 + 0.17 * s + 0.14 * e
  ;(ot(t, o, 1.15, 0.45 * s, Xe), t.veil.disc(o, r * 1.16, Xe, s * 0.86, T.seal, t.t * 0.58))
  let c, a
  for (let index = 0; index <= 52; index++) {
    let d = index / 52,
      angle = (d - 0.5) * 4.81 * k(t.t, 0.21, 0.64),
      h = t.v(r * Math.sin(angle), 0, r * Math.cos(angle)).add(o),
      u = t.v().lerpVectors(h, n, 0.23)
    ;((u.y += 2.04 + 0.12 * Math.cos(angle * 5)),
      index &&
        (t.veil.quad(/** @type {Wm.Vector} */ (c), h, u, /** @type {Wm.Vector} */ (a), Xe, 0.43 * s, T.glass, (index - 1) / 26 - 1, d * 2 - 1, e),
        t.line(/** @type {Wm.Vector} */ (a), u, 0.014, R, s * 1.24)),
      (c = h),
      (a = u))
  }
  let l = t.offset(n, vector33, 1.26)
  for (let i of [vector33, t.light.right]) {
    let d = t.offset(l, i, -0.19),
      p = t.offset(l, i, 0.19)
    t.light.line(d, p, 0.056, Xe, s * 3.1)
  }
}
/** @param {Wm.Fx} t */
function j4(t) {
  let {
      t: o,
      current: { shield },
    } = t,
    e = t.v(spawnX2, 0.023, spawnZ2),
    n = t.v(spawnX2, 1.15, spawnZ2 + 0.7),
    shield2 = t.at(C1).shield,
    c = M(o, 0.19, 0.69, 2.17, 2.84),
    a = k(o, Je, C1),
    l = o - C1,
    i = M(o, 0.81, 1.12, 1.54, 2.12)
  ;(c && q4(t, e, c, a), _t(t, c, 0.5 + 0.41 * i, $), t.illuminate(shield, U, 1.31 * c))
  let d = M(o, 0.61, 0.76, Je, 1.195)
  if (d) {
    let p = t.v(spawnX3, 1.37, spawnZ3),
      h = t.v().lerpVectors(p, n, k(o, Da, Je)),
      u = t.v().lerpVectors(p, n, k(o, 0.787, 1.19))
    ;(t.light.line(u, h, 0.19, W, d * 1.67), t.light.line(u, h, 0.048, Y, d * 2.69), t.glint(h, 0.27, W, d))
  }
  ;(t.flash(n, o - Je, 0.61, Xe),
    t.burst(n, o - Je, R, 47, 5.12, {
      gravity: 1.9,
      life: 0.53,
    }))
  for (let index = 0; index < 3 && c; index++) {
    let h, u
    for (let index2 = 0; index2 <= 44; index2++) {
      let m = index2 / 44,
        sine = Math.sin(m * Math.PI),
        angle = TAU * (index / 3 + m) - 5.1 * o,
        position = t.v().lerpVectors(n, shield, m)
      ;((position.y += (0.34 + 0.16 * Math.cos(angle)) * sine), (position.z += (0.48 + 0.17 * Math.sin(angle)) * sine))
      let w = t.offset(position, vector33, 0.089 * sine),
        y = Math.exp(-Math.abs(a - m) * 11) * i
      ;(index2 &&
        (t.veil.ribbon(/** @type {Wm.Vector} */ (h), position, w, /** @type {Wm.Vector} */ (u), index ? $ : C, c * 0.49 + y, (index2 - 1) / 44, m),
        t.line(/** @type {Wm.Vector} */ (h), position, 0.011, R, sine * (c * 0.67 + 2.34 * y))),
        (h = position),
        (u = w))
    }
  }
  if (i) {
    let position2 = t.v().lerpVectors(n, shield, a)
    ;((position2.y += 0.34 * Math.sin(Math.PI * a)),
      (position2.z += 0.48 * Math.sin(Math.PI * a)),
      t.glint(position2, 0.29, Y, i * k(o, 0.99, 1.15)))
  }
  ;(t.flash(shield2, l, 1.07, R),
    t.burst(shield2, l, C, 86, 7.2, {
      axis: t.v(0, 0.33, 1),
      life: 0.86,
    }),
    t.wave(t.floor(shield2), l, 2.16, 0.74, $),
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
/** @param {Pick<Wm.Vector,"x"|"y"|"z">} position @param {number} o */
function Ir(position, o) {
  let s = k(o, vs, A1)
  ;((position.x = 0.23), (position.y = 0.48 * Math.sin(s * Math.PI)), (position.z = 1.59 + 2.74 * easeOutCubic((o - vs) / 0.61)))
}
function P4() {
  /** @type {Wm.Actor} */
let actor = createActor(111, 'hero', 0, 0, Math.PI)
  return /** @param {Wm.Preview} o */ (o) => {
    let clock = o.clock
    ;(Ir(actor, clock),
      (actor.opacity = 0.41 * M(clock, 0, 0.22, 1.33, 1.566)),
      clock < vs ? setClip(actor, 'idle_combat', clock, !0) : setClip(actor, 'hit_combat_f', clock - vs),
      (o.actors[1] = actor))
  }
}
/** @param {Wm.Fx} t */
function T4(t) {
  let {
      t: o,
      current: { shield },
    } = t,
    e = M(o, 0.06, 0.57, vs, 1.08),
    n = o - vs,
    shield2 = t.at(vs).shield,
    c = t.v()
  Ir(c, o)
  let a = t.floor(c),
    l = t.offset(c, vector33, 0.93),
    i = M(n, -0.022, 0.072, 0.3, 0.58)
  if (
    (_t(t, e, 0.49 + 0.22 * e),
    t.illuminate(shield, U, 1.86 * e),
    t.trail(0.53, 0.733, 0.18, 0.39, C, 0.76, !0),
    t.flash(shield2, n, 1.23, R),
    Io(t, shield2, n, 1.16),
    t.wave(t.floor(shield2), n, 2.17, 0.53, C),
    i)
  ) {
    let h = t.v(0, 0, 1),
      u = t.v(1, 0, 0)
    for (let index = 0; index < 3; index++) {
      let fraction = easeOutCubic((n - index * 0.046) / 0.46),
        _ = 0.22 + fraction * (1.17 - 0.22 * index),
        g = t.offset(l, h, -0.29 - 0.47 * index * fraction),
        b = index === 1 ? C : $
      ;(t.veil.plane(g, u, vector33, _, _, b, i * 0.85 * fraction, T.surge, n),
        t.arc(g, h, _ * 0.91, o * 5 + index, 5.27, 0.014, b, i * 1.55 * fraction))
    }
    for (let index2 = 0; index2 < 12; index2++) {
      let angle = index2 * 2.4,
        _ = t.v(0.38 * Math.cos(angle), 0.38 * Math.sin(angle), 0).add(shield2),
        g = t.v(0.7 * Math.cos(angle), 0.7 * Math.sin(angle), -0.32).add(l)
      t.light.line(_, g, 0.029, index2 % 3 ? U : C, i * 0.87)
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

// ── 多武器共用的光带与轨迹。剑盾、双剑和大剑共用 io、ss 和 Cr。
/** @type {(contact: Wm.Slash, start: Wm.Vector, control: Wm.Vector, end: Wm.Vector, progress: number, width: number, power: number, tint?: Wm.RGB, duration?: number) => void} */
function io(t, o, s, e, n, r, c, tint = t.tint, l = 0.58) {
  if (n <= 0 || n >= 1 + l || c < 0.002) return
  let { fx: i, accent, power } = t,
    h = Math.max(0, n - l),
    u = Math.min(1, n),
    f = i.v(),
    m = i.v(),
    _ = i.v(),
    g = i.v().subVectors(e, o).normalize(),
    b = i.v().crossVectors(g, Math.abs(g.y) > 0.9 ? t.side : vector33),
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
    tint,
  ),
    y > 0.01 && i.glint(_, Math.abs(r) * 0.63 + 0.053, accent, y * power * 0.88))
}
/** @type {(contact: Wm.Brush, origin: Wm.Vector, axis: Wm.Vector, side: Wm.Vector, length: number, width: number, power: number, tint?: Wm.RGB) => void} */
function ss(t, o, s, e, n, r, c, tint = t.tint) {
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
    tint,
    null,
  )
  let l = t.fx.offset(o, s, 0.32 * n)
  t.fx.light.line(o, l, 0.34 * r, t.accent, 1.36 * t.power * c)
}
/** @type {(contact: Wm.Brush, start: Wm.Vector, end: Wm.Vector, side: Wm.Vector, age: number, spread: number, width: number) => void} */
function Cr(t, o, s, e, n, r, c) {
  let { fx: a, tint, accent, power } = t,
    p = M(n, 0, 0.031, 0.092, 0.49) * power
  if (!p) return
  let fraction = easeOutCubic(n / 0.127),
    u = a.reduced ? 0 : k(n, 0.021, 0.44) * 4.1,
    f = a.v().copy(o),
    m = a.v(),
    _ = a.v()
  for (let index = 1; index <= 21; index++) {
    let b = (fraction * index) / 21,
      sine = Math.sin(b * Math.PI),
      y = r * sine * (Math.cos(11 * b) + 0.47 * Math.sin(index * 5.2 + u) + 0.36 * Math.sin(index * 3.2 - u))
    m.lerpVectors(o, s, b).addScaledVector(e, y)
    let V = c * (1 - 0.63 * b)
    ;(a.line(f, m, V * 3.8, tint, p * 0.53),
      a.line(f, m, V, accent, p * 2.4),
      index % 5 === 0 &&
        (_.copy(m)
          .addScaledVector(e, y * 1.43)
          .addScaledVector(vector33, -0.3),
        a.light.line(m, _, V * 0.73, tint, p * 1.9)),
      f.copy(m))
  }
  a.glint(s, 0.29 * t.size, accent, p * fraction)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {number} r @param {number} c @param {number} a */
function es(t, o, s, e, n, r, c, a) {
  if (!r || e <= 0) return
  let position = t.v().subVectors(s, o).normalize(),
    i = t.v(-position.z, 0, position.x)
  ;(i.lengthSq() < 0.001 && (i.x = 1), i.normalize())
  let d = t.v().crossVectors(position, i).multiplyScalar(Math.abs(position.y))
  /** @param {Wm.Vector} h @param {Wm.Vector} u @param {number} f @param {number} m @param {number} _ @param {number} g @param {boolean} b */
  function p(h, u, f, m, _, g, b) {
    if (!m) {
      let V = e * g
      ;(t.line(h, u, V * 3.7, n, 0.38 * r * g),
        t.line(h, u, V, n, 3.73 * r),
        !b && Math.abs(position.y) > 0.4 && t.line(h, u, V * 0.39, R, 1.36 * r))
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
        .addScaledVector(position, a * (0.77 + I(f + 4)))
      p(y, V, f + 951, 2, _ * 0.74, g * 0.56, !0)
    }
    p(y, u, f * 3 + 11, m - 1, _ * 0.55, g * 0.77, b)
  }
  p(o, s, c * 71, 4, a, 1.14, !1)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {number} n @param {Wm.RGB} r */
function bo(t, o, s, e, n, r, c = 9) {
  if (!(s <= 0 || !n))
    for (let index = 0; index < c; index++) {
      let angle = (TAU * (index + I(index + 11) * 0.63)) / c,
        i = e * (0.62 + 0.61 * I(index + 30)) * k(s, 0, 0.28),
        d = t.v(i * Math.sin(angle), 0, i * Math.cos(angle)).add(o)
      es(t, o, d, 0.024, r, n, index + 1, 0.14 * i)
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function Co(t, o, s, e) {
  if (s <= 0 || s > 1.18 || t.reduced) return
  let n = t.v(),
    r = t.v(),
    c = t.v(),
    a = t.v()
  for (let index = 0; index < 44; index++) {
    let angle = I(index + 712) * TAU,
      d = s * (1.1 + I(index + 108)),
      p = d * (2.54 + I(index + 228) * 3.2 - 5.3 * d)
    if (p <= 0) continue
    let h = (0.21 + d * (1.32 + 2.45 * I(index + 11))) * e
    n.set(h * Math.cos(angle), p * e, h * Math.sin(angle)).add(o)
    let angle2 = angle + d * 9,
      f = (0.014 + I(index) ** 3 * 0.069) * e
    ;(r.set(Math.cos(angle2) * f, f * Math.sin(angle2), 0.3 * f).add(n),
      a.set(-Math.cos(angle2) * f, -f * Math.sin(angle2), -0.3 * f).add(n),
      c.set(-f * 0.57 * Math.sin(angle2), f * 0.57 * Math.cos(angle2), -0.54 * f).add(n))
    let m = k(d, 0.98, 0.16)
    ;(t.line(r, a, f * 0.66, W, 1.25 * m), t.line(r, c, f * 0.19, index % 3 ? C : R, m * 3.4))
  }
}

// ── 剑盾常规连招。按每次挥击配置颜色与签名特效，汇成 Ja 表。
var /** @type {Wm.RGB} */ Ga = [1, 0.055, 0.029],
  /** @type {Wm.RGB} */
  I4 = [0.93, 0.084, 0.39]
/** @param {number} t @param {number} o @returns {Wm.DrawSlash} */
function ys(t, o) {
  return (s) => {
    let { fx: e, point, forward, tint, accent, age, power } = s,
      d = power * M(age, -0.091, 0.028, 0.092, 0.49)
    if (!d) return
    let p = t * (0.39 + 0.84 * easeOutCubic((age + 0.09) / 0.56)),
      h = Jt(s, o),
      u = Jt(s, o + Math.PI / 2),
      f = e.offset(point, forward, 0.44 * easeOutCubic(age / 0.35))
    ;(e.veil.plane(f, h, u, p, p, tint, d, T.seal, age * 1.22), e.arc(f, forward, 0.89 * p, o + age, 4.12, 0.028, accent, d))
  }
}
/** @param {number} t @param {number} o @param {number} s @param {number} e @returns {Wm.DrawSlash} */
function Ao(t, o, s, e, n = 0.09) {
  return (r) => {
    let { fx: c, point, forward, age, size, tint } = r
    if (!(age <= 0 || age > 0.63))
      for (let index = 0; index < t; index++) {
        let u = index - (t - 1) / 2,
          f = Jt(r, o + s * u),
          m = age - 0.021 * Math.abs(u),
          _ = M(m, 0, 0.058, 0.148, 0.46),
          g = e * size * easeOutCubic(m / 0.52) * (1 - 0.054 * Math.abs(u)),
          b = c.offset(point, f, g).addScaledVector(forward, g * 0.43)
        b.y += n * easeOutCubic(m / 0.29) - 1.21 * m * m
        let w = c.v().crossVectors(forward, f)
        ;(ss(r, b, f, w, 0.69 * size, 0.065 * size, _, tint), io(r, point, c.offset(point, w, 0.31 * u), b, m * 3.1, 0.124, _))
      }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawSlash} */
function Os(t, o) {
  return ({ fx: s, point, age, tint, power }) => {
    if (age <= 0 || age >= 0.91) return
    let a = s.floor(point, 0.037)
    ;(bo(s, a, age, t, power * k(age, 0.84, 0.09), tint, o),
      Co(s, a, age, 0.44 * t),
      ot(s, a, t, power * k(age, 0.62, 0) * 0.5, tint))
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawSlash} */
function Ms(t, o) {
  return (s) => {
    let { fx: e, point, forward, age, power, size, tint, accent } = s,
      p = M(age, -0.134, 0.011, 0.084, 0.57) * power
    if (!p) return
    let fraction = easeOutCubic((age + 0.13) / 0.53),
      u = e.offset(point, forward, fraction * t * size),
      f = e.offset(point, forward, -0.69),
      m = Jt(s, o)
    for (let _ of [-1, 1]) {
      let g = e.offset(f, m, _ * 0.37 * size),
        b = e.offset(point, m, _ * (0.71 - 0.46 * fraction))
      io(s, g, b, u, (age + 0.14) * 2.43, 0.22, p, tint, 0.87)
    }
    ;(e.light.line(f, u, 0.043, accent, p * 1.63), e.glint(u, 0.22 * size, accent, p))
  }
}
/** @param {number} t @returns {Wm.DrawSlash} */
function Vn(t, o = 0) {
  return ({ fx: s, point, side, tint, accent, age, power }) => {
    let i = age - o,
      d = M(i, -0.034, 0.019, 0.089, 0.387) * power
    if (!d) return
    let p = s.offset(point, vector33, 4.9).addScaledVector(side, t)
    ;(es(s, p, point, 0.023, tint, d, 123 + Math.round(t * 21), 0.42),
      es(s, point, s.floor(point), 0.012, accent, d, 14, 0.23),
      s.burst(point, i, accent, 32, 6.14, {
        axis: side,
        spread: 1.62,
        life: 0.51,
      }))
  }
}
/** @param {number} t @param {number} o @param {number} s @param {number} e @returns {Wm.DrawSlash} */
function R1(t, o, s, e) {
  return (n) => {
    let { fx: r, age, frame, size } = n,
      i = M(age, -0.125, 0.051, 0.19, 0.76)
    if (!i) return
    let d = t * size * (0.44 + 0.56 * easeOutCubic((age + 0.12) / 0.56)),
      p = r.offset(frame.root, vector33, 0.31),
      h = age * (r.reduced ? 1 : e)
    ;(ue(n, p, d, h, s * TAU, o, 0.38, i),
      ue(n, p, d * 0.91, h + Math.PI, s * TAU * 0.87, o * 0.79, 0.19, i * 0.88, n.accent))
  }
}
/** @param {Wm.Slash} options */
function Ln({ fx: t, power, charge, tint, accent, hand, progress }) {
  hand === 'shield' ? _t(t, charge * power, 0.42 + progress * 0.24, accent) : mt(t, charge * power, tint)
}
/** @param {Wm.Slash} t */
function Ua(t) {
  if ((Ln(t), !t.last)) return
  let { fx: o, point, age, side, forward, power } = t,
    a = M(age, 0.016, 0.14, 0.19, 0.64)
  for (let l of [-1, 1]) {
    let i = o.offset(point, side, l * 1.27).addScaledVector(vector33, 0.75),
      d = o.offset(point, side, -l * 1.27).addScaledVector(vector33, -0.84)
    io(t, i, o.offset(point, forward, 0.72), d, (age + 0.01) * 3.84, 0.28, a * power, l > 0 ? C : Y, 0.99)
  }
}
/** @param {Wm.Slash} t */
function Sn(t) {
  let { fx: o, age, frame, power, tint, charge, point, last, index } = t
  if (last) {
    let d = 1.32 * easeOutCubic(age / 0.26),
      p = M(age, -0.054, 0.05, 0.109, 0.51)
    bt(t, p, 32, (h, u, f, m) => {
      ;(h.lerpVectors(frame.shield, point, f).addScaledVector(vector33, d * m), u.copy(h).addScaledVector(vector33, -0.38 * m))
    })
  } else if (index === 0) {
    _t(o, power * charge, 0.75, tint)
    let d = o.offset(frame.shield, frame.normal, 1.98)
    io(t, d, o.offset(frame.shield, vector33, 0.23), frame.shield, (age + 0.31) / 0.31, 0.123, 1, C)
  } else mt(o, charge, R)
}
/** @param {Wm.Slash} t */
function Oa(t) {
  let { fx: o, point, age, forward, tint, last, power, side } = t
  if ((Ln(t), !last || age <= 0 || age > 0.91)) return
  let i = o.floor(point, 0.054)
  for (let d of [-1, 1]) {
    let p = o.offset(i, forward, easeOutCubic(age / 0.37) * 2.16).addScaledVector(side, 0.62 * d)
    es(o, i, p, 0.027, tint, power * k(age, 0.86, 0.13), d * 235, 0.26)
    for (let index = 0; index < 5; index++) {
      let u = age - index * 0.056,
        f = M(u, 0, 0.069, 0.11, 0.56),
        m = o.offset(vector33, side, d * 0.37).normalize(),
        _ = o.offset(i, forward, 0.49 * index).addScaledVector(side, d * 0.19 * index),
        g = o.offset(_, m, f * (0.54 + index * 0.23))
      ;(ss(t, g, m, forward, 0.87, 0.23, f), o.glint(g, 0.14, Y, f))
    }
  }
}
/** @param {Wm.Slash} t */
function Wa(t) {
  let { fx: o, age, charge, power, point, frame, tint, index, last } = t,
    d = o.offset(frame.tip, vector33, 0.55),
    shield = o.current.shield
  ;(es(o, shield, last ? d : o.current.tip, last ? 0.022 : 0.011, tint, charge * power, 57 + index, 0.127),
    last && age > 0 && o.wave(o.floor(point), age - 0.093, 2.47, 0.59, R))
}
/** @param {Wm.Slash} t */
function Ea(t) {
  let { fx: o, frame, point, age, charge, power, tint, accent, last } = t
  if ((_t(o, charge * power, last ? 0.72 : 0.51, tint), !last || o.reduced)) return
  let fraction = easeOutCubic(age / 0.51),
    p = M(age, 0, 0.048, 0.17, 0.56)
  for (let index = -2; index <= 2; index++) {
    let u = o
        .v()
        .copy(frame.forward)
        .applyAxisAngle(vector33, index * 0.66),
      f = o.v().crossVectors(vector33, u),
      m = o.offset(point, u, fraction * 1.38),
      _ = 0.11 + fraction * 0.39
    o.veil.plane(m, f, vector33, _, _ * 1.34, tint, p, T.glass, age)
    let g = o.offset(m, vector33, _)
    ;(o.glint(g, 0.154, accent, p), o.line(o.offset(g, f, -_), o.offset(g, f, _), 0.021, accent, p * 1.38))
  }
}
/** @param {Wm.Slash} t */
function Ya(t) {
  Ln(t)
  let { fx: o, frame, age, point, index, tint, time, power } = t
  if (!index || o.reduced) return
  let i = o.floor(o.at(time - 0.29).root, 0.114),
    d = power * M(age, -0.27, -0.04, 0.084, 0.44)
  for (let p of [-1, 1]) {
    let h = o.offset(frame.root, t.side, p * 1.24)
    io(t, i, h, point, (age + 0.27) * 2.91, 0.195, d, p < 0 ? tint : Y)
  }
}
/** @param {Wm.Slash} t */
function Ka(t) {
  let { fx: o, frame, windup, age, charge, tint, power } = t,
    shield = o.current.shield,
    tip = o.current.tip,
    d = 0.51 * (1 - windup)
  for (let p of [-1, 1]) {
    let h = o
      .v()
      .lerpVectors(shield, tip, 0.63)
      .addScaledVector(frame.up, p * (d + 0.21))
    io(t, shield, h, tip, windup * 1.09, 0.154, power * charge, tint, 0.79)
  }
  t.last && o.mist(o.floor(t.point), age * 1.44, 1.43, tint, 9)
}
var battle2 = {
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
var /** @type {Wm.Camera & Wm.Kit & Wm.Palette} */ C4 = {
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
      effect: battle2.triple,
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
      effect: battle2.follow,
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
      effect: battle2.heavy,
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
      effect: battle2.fourth,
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
      effect: battle2.twin,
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
      effect: battle2.forward,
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
      effect: battle2.shatter,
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
      effect: battle2.pursuit,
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
      effect: battle2.guard,
      offhand: [0],
    },
    {
      clip: 'sword_shield_dsas_v1_combo5',
      label: 'Staggered strikes',
      style: 'lance',
      hits: [1.1, 1.383, 2.55, 3.35],
      effect: battle2.stagger,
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
      effect: battle2.rush,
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
      effect: battle2.quick,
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
      effect: battle2.advance,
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
      effect: battle2.flurry,
      offhand: [0],
    },
    {
      clip: 'sword_shield_dsas_v3_combo_a',
      label: 'Triple slash',
      style: 'cyclone',
      hits: [0.317, 0.75, 1.25],
      effect: battle2.spin,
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
      effect: battle2.riposte,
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
      effect: battle2.sweep,
      offhand: [],
    },
  ])

// ── 剑盾技能演出。si 收集以片段定义的命中、镜头和投射参数。
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {Wm.RGB} c @param {number} a */
function ko(t, o, s, e, n, r, c, a, l = 20) {
  if (a < 0.001) return
  let i = t.v().subVectors(e, o),
    d = t.v().subVectors(s, o).cross(i)
  d.lengthSq() < 1e-4 && d.crossVectors(i, Math.abs(i.y) > 0.98 * i.length() ? vector322 : vector33)
  let p = t.v().crossVectors(i, d).setLength(n),
    h = o,
    u = o
  for (let index = 1; index <= l; index++) {
    let m = index / l,
      sine = Math.sin(Math.PI * m),
      g = t
        .v()
        .addScaledVector(o, (1 - m) ** 2)
        .addScaledVector(s, 2 * m * (1 - m))
        .addScaledVector(e, m * m),
      b = t.offset(g, p, sine * (1.3 - 0.6 * m))
    ;(t.veil.quad(h, b, g, u, r, a, T.silk, (index - 1) / l, m),
      t.line(u, g, 0.014 * sine, c, a * 1.65 * sine),
      (h = b),
      (u = g))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {Wm.RGB} c @param {number} a */
function $e(t, o, s, e, n, r, c, a) {
  if (e < 0.001 || a < 0.001) return
  let l = t.v().subVectors(s, o).normalize(),
    i = t
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.98 ? vector322 : vector33)
      .normalize(),
    d = t.v().crossVectors(l, i),
    p = t.v().lerpVectors(o, s, 0.43),
    h
  for (let index = 0; index <= 4; index++) {
    let angle = n + (index * Math.PI) / 2,
      m = t.offset(p, i, e * Math.cos(angle)).addScaledVector(d, e * Math.sin(angle))
    ;(index &&
      (t.light.quad(o, /** @type {Wm.Vector} */ (h), s, m, r, a * (index % 2 ? 0.2 : 0.64), vt.flare),
      t.light.line(o, m, e * 0.057, c, a * 0.7),
      t.light.line(m, s, e * 0.081, index % 2 ? c : r, a * (index % 2 ? 1.64 : 0.93))),
      (h = m))
  }
  ;(t.light.line(o, s, e * 0.65, r, a * 0.95), t.glint(s, e * 0.55, c, a * 0.92))
}
/** @type {Wm.RGB} */
var Ne = [0.018, 0.95, 0.71]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function A4(t, o, s) {
  let n = 1.46 + 2.38 * k(t.t, 0.62, 0.16)
  for (let a of [-1, 1])
    for (let index = 0; index < 4; index++) {
      let d = index / 3 - 0.5,
        p = t.v(a * (1.04 + d * 0.28), d * 1.84, -n * (1 - 0.32 * d)).add(o),
        h = t.v(a * 1.22, d * 1.57, -0.11).add(o),
        u = t.v(a * 0.04, d * 0.9, 0.24).add(o)
      ko(t, p, h, u, 0.26, index % 2 ? U : Ne, R, s * 0.73)
    }
  let r = t.v(0, 0, 0.275).add(o)
  t.glint(r, 0.26, R, s * 0.84)
  let c = t.v(0, 0, 1)
  for (let index2 = 0; index2 < 3; index2++) {
    let l = (index2 * TAU) / 3 - t.t * 6
    ;(t.arc(o, c, 0.77, l, 1.71, 0.035, $, s * 1.47, 24),
      t.arc(o, c, 0.87, l + 0.1, 1.26, 0.016, C, s * 1.83, 24))
  }
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s */
function R4(t, o, s) {
  let fraction = easeOutCubic(s / 0.59),
    n = k(s, 0.46, 0.042),
    r = t.offset(o.shield, o.forward, 0.53 * fraction),
    c = 0.44 + 1.21 * fraction
  t.veil.plane(r, t.v(1), vector33, c, c, Ne, n, T.surge, s)
  for (let a = 0; a < 27; a += t.reduced ? 3 : 1) {
    let angle = ((a + I(a) * 0.62) * TAU) / 27,
      i = t.v(Math.cos(angle), Math.sin(angle), 0),
      progress = s / (0.31 + I(a + 21) * 0.281),
      fraction2 = easeOutCubic(progress),
      h = (0.042 + I(a + 34) * 0.062) * M(progress, 0, 0.14, 0.29, 0.9),
      position = t.offset(o.shield, i, 0.32 + fraction2 * (1.56 + 0.36 * I(a + 71)))
    if (((position.z += 0.13 + fraction2 * (I(a + 40) - 0.15) * 2.28), (position.y += 1.43 * s - 5.3 * s * s), position.y <= 0 || !h))
      continue
    let f = t.offset(position, i, h * 3.5)
    ;((f.z += h * Math.sin(progress * 6 + angle) * 3), $e(t, position, f, h, angle + s * 7, a % 2 ? U : Ne, R, n))
  }
}
/** @param {Wm.Fx} t */
function Xa(t) {
  let {
      t: o,
      current: { root, shield },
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
    t.illuminate(shield, Ne, 2.2 * r),
    t.trail(0.21, 0.463, 0.234, 0.26, $, 0.56),
    ot(t, t.floor(root), 1.51, 0.55 * r, U),
    r && A4(t, shield, r),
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
var /** @type {Wm.RGB} */ zn = [0.048, 0.56, 1],
  /** @type {Wm.RGB} */
  Ar = [0.086, 0.131, 1]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function F4(t, o, s) {
  for (let index = -6; index <= 6; index++) {
    let n = Math.abs(index),
      r = s - 0.041 * n,
      c = M(r, 0, 0.103, 0.49, 0.94)
    if (!c) continue
    let angle = 0.32 * index + 0.08 * (I(index + 31) - 0.5),
      axis = t.v(Math.sin(angle), 0, Math.cos(angle)),
      i = 0.3 + I(index + 61) * 0.54 + 0.2 * n,
      d = (0.45 + 0.2 * I(index + 45) + 0.94 * (1 - n / 6)) * (index % 2 ? 0.76 : 1),
      p = easeOutCubic(r / 0.22) * k(r, 0.95, 0.46),
      h = t.offset(o, axis, i),
      u = t.offset(h, axis, (0.53 + 0.48 * d) * p)
    u.y += d * p
    let f = index % 2 ? Ar : zn
    ;($e(t, h, u, 0.27 * Math.sqrt(d) * p, index * 2.4, f, R, c),
      t.wave(h, r, 0.76, 0.34, R, 0.65),
      t.burst(h, r, R, 14, 5.7, {
        axis,
        life: 0.52,
        lift: 0.92,
        seed: 511 + index * 19,
      }))
    let m = t.offset(h, axis, 0.61)
    ;((m.y += d * 0.61),
      t.burst(m, r - 0.48, zn, 18, 2.9, {
        life: 0.45,
        gravity: 4,
        seed: 124 + index * 17,
      }))
  }
}
/** @param {Wm.Fx} t */
function $a(t) {
  let {
      t: o,
      current: { tip, root },
    } = t,
    n = o - 0.57,
    r = t.at(0.57),
    c = t.floor(r.tip),
    a = M(o, 0, 0.16, 0.47, 0.76),
    l = M(n, -0.055, 0.09, 0.42, 1.14)
  if (
    (mt(t, a + l * 0.68, R),
    t.illuminate(tip, U, 2.8 * a + 1.85 * l),
    t.trail(0.001, 0.28, 0.16, 0.25, zn, 0.48),
    t.trail(0.363, 0.579, 0.32, 0.45, Ar),
    a)
  )
    for (let i of [-1, 1]) {
      let d = t.v(i * 0.88, 1.68, -0.57).add(root),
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
      axis: vector33,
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
/** @param {Wm.Fx} t @param {number} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n */
function Zn(t, o, s, e, n) {
  let r = t.t - o
  if (r < -0.085 || r >= 0.47) return
  let { base, tip, forward } = t.at(o),
    i = M(r, -0.085, -0.009, 0.023, 0.31),
    fraction = easeOutCubic((r + 0.1) / 0.46),
    p = t.v().subVectors(tip, base).normalize(),
    h = t.offset(base, p, -0.61 + 0.76 * fraction),
    u = t.offset(tip, p, -0.76 + 1.53 * fraction),
    angle = s * 2.4,
    position = t.v().lerpVectors(h, u, 0.39)
  ;((position.x += 0.36 * Math.cos(angle)),
    (position.y += 0.36 * Math.sin(angle)),
    ko(t, h, position, u, 0.23, e, n, i * 0.66, 12),
    t.light.line(h, u, 0.135, e, 0.43 * i),
    t.light.line(h, u, 0.025, n, 2.4 * i))
  let _ = k(r, 0.21, 0) * k(r, -0.058, 0)
  ;(t.illuminate(tip, e, _ * 1.46),
    s % 4 === 3 ? t.flash(tip, r, 0.39, n) : t.glint(tip, 0.23, n, _),
    t.burst(tip, r, e, 19, 5.7, {
      axis: forward,
      life: 0.39,
      spread: 1.44,
      seed: 557 * s,
    }))
}
var F1 = [0.249, 0.381, 0.548, 0.7, 0.873, 1.01, 1.184, 1.346, 1.5, 1.645, 1.819, 1.969]
/** @param {Wm.Fx} t @param {Wm.Vector} o */
function D4(t, o) {
  let s = k(t.t, 2.12, 2.97)
  for (let index = 0; index < 6; index++) {
    let n = F1[2 * index + 1],
      r = t.t - n,
      c = M(t.t, n, n + 0.26, 3.068, 3.252)
    if (!c) continue
    let angle = (index * TAU) / 6 + 0.91 * t.t + s * 2.4,
      l = 0.85 + 0.11 * Math.sin(r * 4),
      i = t.v(l * Math.cos(angle), l * Math.sin(angle), -0.42 + 0.36 * Math.cos(2 * angle)).add(o),
      to2 = k(t.t, 2.82 + 0.027 * (index % 3), 3.198),
      tip = t.at(3.2).tip,
      h = t
        .v()
        .lerpVectors(t.at(n).tip, i, easeOutCubic(r / 0.61))
        .lerp(tip, to2),
      u = t.v().subVectors(tip, i).normalize(),
      f = t.offset(h, u, -(0.51 + 0.54 * s) * c),
      m = index % 2 ? C : R
    $e(t, f, h, 0.105 * c, angle, m, Y, c)
    let _ = t.offset(f, u, -1.6 * to2)
    if ((t.light.line(_, h, 0.081, m, to2 * c), r < 0.7)) {
      let tip2 = t.at(n).tip,
        b = t.offset(i, vector33, 0.48)
      ko(t, tip2, b, h, 0.17, m, Y, 0.62 * c * k(r, 0.7, 0.14))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s */
function H4(t, o, s) {
  let e = M(s, -0.17, 0.018, 0.21, 0.86)
  if (!e) return
  let fraction = easeOutCubic((s + 0.17) / 0.73),
    r = t.offset(o.tip, o.forward, -0.68 + 3.06 * fraction),
    c = t.offset(o.base, o.forward, -2.26 + 1.47 * fraction)
  ;(t.light.line(c, r, 0.31, W, 0.41 * e), t.light.line(c, r, 0.044, Y, 2.14 * e))
  for (let index = 0; index < 6; index++) {
    let angle = (TAU * index) / 6 + s * 4.21,
      i = t.v(Math.cos(angle), Math.sin(angle), 0),
      d = t.offset(o.tip, i, 0.35 + fraction * 1.01),
      p = t.offset(c, i, 0.58 * (1 - fraction))
    ko(t, p, d, r, 0.35, index % 2 ? W : R, C, 0.82 * e)
  }
  t.glint(r, 0.33, Y, e)
}
/** @param {Wm.Fx} t */
function Na(t) {
  let {
      t: o,
      current: { root, tip },
    } = t,
    n = M(o, 0.063, 0.31, 2.77, 3.62),
    r = M(o, 2.06, 2.56, 3.3, 4.1)
  ;(mt(t, 0.66 * n + 0.49 * r, C), ot(t, t.floor(root), 1.64, 0.26 * n + 0.38 * r, W))
  for (let [i, d] of F1.entries()) Zn(t, d, i, i % 2 ? R : W, C)
  ;(o < 3.252 && D4(t, t.offset(root, vector33, 1.18)),
    _t(t, M(o, 2.133, 2.51, 2.87, 3.087), 0.79, C),
    t.trail(2.141, 2.409, 0.2, 0.24, C, 0.53),
    t.trail(2.718, 3.171, 0.28, 0.48, W, 0.91),
    t.illuminate(tip, W, r * 1.73))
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
    t.veil.plane(l.tip, vector322, vector33, i, i, C, k(a, 0.86, 0.11), T.surge, a)
  }
  ;(t.mist(t.floor(t.at(3.61).root), o - 3.62, 1.78, [0.17, 0.096, 0.025]),
    t.trail(4.36, 4.66, 0.179, 0.29, C, 0.61))
}
var /** @type {Wm.RGB} */ me = [0.74, 0.37, 1],
  targetTimes = [0.25, 0.38, 0.55, 0.7, 0.875, 1.01, 1.175, 1.35, 1.5, 1.65, 1.825, 1.975, 2.15, 2.272, 2.45, 2.6]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function B4(t, o, s) {
  for (let index = 0; index < 3; index++) {
    let n
    for (let index2 = 0; index2 <= 56; index2++) {
      let c = index2 / 56,
        sine = Math.sin(c * Math.PI),
        angle = (index * TAU) / 3 + c * 4.5 - t.t * 6,
        i = 0.79 * (1 - c) + 0.2,
        d = t.v(i * Math.cos(angle), i * Math.sin(angle), -0.31 + c * 2.4).add(o)
      ;(index2 && t.line(/** @type {Wm.Vector} */ (n), d, 0.014 * sine, index % 2 ? me : wt, sine * s * 1.85), (n = d))
    }
  }
}
/** @param {Wm.Fx} t */
function xa(t) {
  let { root } = t.current,
    s = M(t.t, 0.063, 0.34, 2.52, 2.92)
  ;(mt(t, 0.79 * s, me),
    ot(t, t.floor(root), 1.47, s * 0.42, wt),
    s && !t.reduced && B4(t, t.offset(root, vector33, 1), s))
  for (let [l, i] of targetTimes.entries()) {
    Zn(t, i, l, l % 3 ? wt : me, l % 4 ? R : C)
    let d = t.t - i
    if (d < 0 || d > 0.4) continue
    let { tip, forward } = t.at(i)
    t.arc(
      tip,
      forward,
      0.15 + 0.54 * easeOutCubic(d / 0.37),
      l * 2.4 + d * 7,
      3.81,
      0.018,
      me,
      1.3 * k(d, 0.37, 0),
      26,
    )
  }
  let e = /** @type {number} */ (targetTimes.at(-1)),
    n = t.t - e,
    { tip: tip2, forward: forward2 } = t.at(e),
    a = M(n, -0.03, 0.076, 0.13, 0.58)
  if (a) {
    let l = 0.29 + 1.12 * easeOutCubic(n / 0.54),
      i = t.offset(tip2, forward2, n * 0.75)
    t.veil.plane(i, vector322, vector33, l, l, wt, a * 1.23, T.surge, n)
  }
  ;(t.flash(tip2, n, 1.12, me),
    t.burst(tip2, n, wt, 61, 8.5, {
      axis: forward2,
      life: 0.7,
      seed: 24,
    }),
    t.burst(tip2, n, C, 38, 8, {
      life: 0.55,
      seed: 98,
    }),
    t.wave(t.floor(tip2), n, 1.94, 0.62, me),
    t.trail(2.77, 3.24, 0.19, 0.39, wt, 0.67),
    t.trail(3.26, 3.62, 0.18, 0.22, me, 0.51))
}
var /** @type {Wm.RGB} */ _e = [1, 0.064, 0.226],
  qn = 0.444,
  D1 = 0.491
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e */
function G4(t, o, s, e) {
  let n = D1 - qn,
    r = M(e, -n, 0.008, 0.092, 0.394)
  if (!r) return
  let tip = t.at(0.54).tip,
    a = e < 0 ? 0.5 * ((t.t - qn) / n) ** 1.65 : 0.5 + 0.5 * easeOutCubic(e / 0.069),
    l = k(e, 0.059, 0.403),
    fraction = easeOutCubic(e / 0.38),
    d = t.v().lerpVectors(o, tip, 0.5),
    p = t.v().subVectors(s, d),
    h = t.v().subVectors(tip, o).multiplyScalar(0.5),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v(),
    position = t.v(),
    w = t.v(),
    y = t.reduced ? 26 : 56
  for (let index = 0; index <= y; index++) {
    let S = index / y,
      angle = Math.PI * (l + S * (a - l)),
      sine = Math.sin(Math.PI * S),
      Q = (0.16 + 0.46 * r) * sine ** 0.8
    if (
      (w.copy(p).multiplyScalar(Math.sin(angle)).addScaledVector(h, -Math.cos(angle)),
      position.copy(d).addScaledVector(w, 1 + 0.23 * fraction),
      (position.y += fraction * (0.35 - 0.18 * Math.cos(angle))),
      (position.z += fraction * (0.38 + 0.21 * Math.cos(angle))),
      w.normalize(),
      m.copy(position).addScaledVector(w, -Q * 0.86),
      _.copy(position).addScaledVector(w, Q * 0.14),
      index)
    ) {
      let j = r * Math.sin((Math.PI * (index - 0.5)) / y)
      ;(t.veil.quad(u, m, _, f, _e, 1.52 * r, T.silk, (index - 1) / y, S),
        t.line(g, position, 0.058 * j, W, 2.1 * j),
        t.line(g, position, 0.014 * j, Y, 3.1 * j),
        t.reduced || t.line(f, _, 0.01 * j, C, 1.29 * j))
    }
    ;(g.copy(position), u.copy(m), f.copy(_))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function U4(t, o, s) {
  if (t.reduced || s < 0 || s > 0.58) return
  let e = t.v(),
    n = t.v(),
    r = t.v()
  for (let index = 0; index < 17; index++) {
    let a = s - I(index + 79) * 0.065,
      l = M(a, 0, 0.048, 0.113, 0.29 + 0.22 * I(index + 40))
    l &&
      (r.set((I(index + 31) - 0.5) * 3.3, 3.4 + 5.3 * I(index), 3 * I(index + 13) - 1),
      e.copy(o).addScaledVector(r, a),
      (e.y -= 9 * a * a),
      n.copy(e).addScaledVector(r, -0.052 * l),
      (n.y += 0.93 * a * l),
      t.line(e, n, 0.017 * l, W, l * 2.4),
      t.glint(e, 0.048 * l, Y, l * 1.3))
  }
}
/** @param {Wm.Fx} t */
function ti(t) {
  let {
      t: o,
      current: { tip },
    } = t,
    e = o - D1,
    n = t.floor(t.at(qn).tip, 0.044),
    tip2 = t.at(D1).tip,
    c = M(o, 0, 0.32, 0.55, 0.91)
  ;(mt(t, c, _e),
    t.illuminate(tip, _e, c * 1.36),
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
    G4(t, n, tip2, e),
    t.flash(tip2, e, 0.92, Y),
    t.burst(tip2, e, _e, 56, 8.2, {
      axis: vector33,
      spread: 0.53,
      life: 0.55,
      seed: 32,
    }),
    t.burst(tip2, e, C, 38, 6, {
      axis: vector33,
      gravity: 6,
      life: 0.62,
      seed: 64,
    }),
    U4(t, tip2, e))
}
var /** @type {Wm.RGB} */ Pn = [1, 0.032, 0.012],
  /** @type {Wm.RGB} */
  jn = [1, 0.116, 0.014]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function O4(t, o, s) {
  for (let index = 0; index < 15; index++) {
    let n = s - 0.065 * I(index + 25),
      r = M(n, 0.006, 0.147, 0.207, 0.75)
    if (!r) continue
    let fraction = easeOutCubic(n / 0.6),
      angle = (TAU * (index + 0.31 * I(index + 9))) / 15,
      l = t.v(Math.cos(angle), 0, Math.sin(angle)),
      i = t.offset(o, l, 0.34 + 0.73 * fraction),
      d = t.offset(o, l, 0.8 + 0.76 * fraction),
      p = t.offset(o, l, 0.51 + fraction * (1.47 + I(index + 60))),
      h = (1.1 + I(index + 34) * 1.57) * (0.81 + 0.31 * l.x),
      fraction2 = easeOutCubic(n / 0.26)
    ;((d.y += h * fraction2 * k(n, 0.81, 0.17)),
      (p.y += h * 0.78 * fraction2 * k(n, 0.59, 0.12)),
      ko(t, i, d, p, 0.16 + 0.17 * I(index + 97), index % 3 ? Pn : W, C, r * 0.86),
      t.glint(p, 0.079, W, r))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function W4(t, o, s, e) {
  if (t.reduced) return
  let n = t.v(),
    r = t.v()
  for (let index = 0; index < 86; index++) {
    let a = (s * 0.86 + I(index + 3)) % 1,
      angle = I(index + 35) * TAU + 0.21 * a,
      i = (0.57 + I(index + 81) * 1.76) * easeOutCubic(s / 0.41),
      d = a * (0.62 + I(index + 17) * 1.86)
    ;(n.set(Math.sin(angle) * i, d, Math.cos(angle) * i).add(o),
      r.copy(n).addScaledVector(vector33, -0.024 - 0.081 * I(index + 48)))
    let p = e * Math.sin(Math.PI * a)
    ;(t.light.line(n, r, 0.008 + 0.024 * I(index + 27), index % 3 ? W : C, 2.7 * p),
      index % 4 === 0 && t.light.flare(n, 0.094, 0.079, Pn, p * 0.54))
  }
}
/** @param {Wm.Fx} t */
function oi(t) {
  let {
      t: o,
      current: { shield },
    } = t,
    e = o - 0.875,
    n = t.floor(t.at(0.875).shield, 0.046),
    r = M(o, 0.013, 0.43, 0.819, 1.08),
    c = M(e, -0.116, 0.043, 1.19, 1.8)
  if (
    (_t(t, r, 0.48 + 0.58 * k(o, 0.33, 0.816), W),
    t.trail(0.094, 0.79, 0.22, 0.37, Pn, 0.73),
    t.illuminate(shield, jn, 2.07 * r + 1.3 * c),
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
      axis: vector33,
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
      axis: vector33,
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
    targetTimes,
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

// ── 剑盾空中连段、投盾、蓄力与集结。ui 内每个 targetAnchors 条目对应一次采样。
var Tn = [0.201, 0.72, 0.94, 1.284, 1.53, 1.796],
  In = 2.614
/** @param {Wm.Fx} t @param {number} o @param {Wm.Vector} s @param {Wm.Vector} e */
function E4(t, o, s, e) {
  let n = Tn[o],
    r = t.t - n,
    c = In + 0.067 * o
  if (r < 0 || t.t > c + 0.77) return
  let tip = t.at(n).tip,
    l = o % 2 ? R : C,
    angle = (TAU * o) / Tn.length + 0.46,
    d = t.v(Math.cos(angle), 0, Math.sin(angle)),
    from = t.offset(e, d, 1.7),
    h = t.t - c,
    u = M(r, 0, 0.117, c - n, c - n + 0.126)
  if (
    (t.flash(tip, r, 0.54, l),
    t.burst(tip, r, l, 51, 7, {
      life: 0.48,
      gravity: 3,
      seed: 89 * o,
    }),
    u)
  ) {
    let fraction = easeOutCubic(r / 0.48),
      to2 = k(h, -0.4, 0),
      _ = 1.57 + 0.23 * Math.cos(r * 3),
      angle2 = angle + 0.84 * (In - t.t),
      b = 1.18 + 0.52 * Math.cos(2 * angle2 + r * 3) + 0.76 * k(t.t, 1.9, 2.33),
      w = t.v(_ * Math.cos(angle2), b, _ * Math.sin(angle2)).add(s),
      y = t.v().lerpVectors(tip, w, fraction).lerp(from, to2),
      V = 0.105 + 0.086 * fraction
    if (
      (t.glint(y, V, l, 1.15 * u),
      t.light.flare(y, V * 2, V * 2, wt, u * 0.53),
      t.veil.plane(y, t.light.right, t.light.up, V, V, l, u * 0.97, T.seal, r),
      to2)
    ) {
      let S = t.v().lerpVectors(y, w, 0.68)
      ;(t.light.line(y, S, 0.127, U, 0.83 * u), t.light.line(y, S, 0.024, l, 3.14 * u))
    }
  }
  if (h > 0) {
    let f = k(h, 0.61, 0.068)
    ;(t.glint(from, 0.39, l, f * 1.32),
      t.wave(from, h, 1.17, 0.54, l),
      t.burst(from, h, l, 39, 5.7, {
        axis: vector33,
        lift: -0.41,
        seed: 117 + o,
        life: 0.73,
      }),
      t.mist(from, h, 0.91, wt, 6))
  }
}
/** @param {Wm.Fx} t */
function ei(t) {
  let {
      t: o,
      current: { tip },
    } = t,
    root = t.at(2.39).root,
    n = t.floor(t.at(In).shield, 0.041),
    r = o - In,
    c = M(o, 0.082, 0.34, 2.47, 2.68),
    a = M(r, -0.85, -0.23, 0.41, 1.38)
  ;(mt(t, c, R), _t(t, M(r, -0.51, -0.16, 0.11, 0.61), 0.68, C), t.illuminate(tip, U, c * 1.63))
  for (let index = 0; index < Tn.length; index++) {
    let i = Tn[index]
    ;(t.trail(i - 0.071, i + 0.057, 0.158, 0.46, index % 2 ? $ : wt, 0.82), E4(t, index, root, n))
  }
  if (c) {
    let l = 1.31 + 0.42 * c
    ;(t.veil.disc(root, l, U, c * 0.63, T.seal, -0.56 * o), Nt(t, root, 1.7, 1.66, c, R, 56))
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
/** @type {Wm.RGB} */
var xe = [0.83, 0.082, 1]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function Y4(t, o, s) {
  let e = 0.108 + 0.79 * k(t.t, 0.54, 0.18)
  for (let index = 0; index < 3; index++) {
    let r = t.v(0.64 * Math.sin((index * TAU) / 3), 0.54 * Math.cos((index * TAU) / 3), 1).normalize(),
      c = 7 * t.t + (index * TAU) / 3
    ;(t.arc(o, r, e, c, 4.8, 0.038, wt, s * 0.94), t.arc(o, r, e, c, 4.8, 0.008, R, s * 2.1))
  }
  if (!t.reduced)
    for (let index2 = 0; index2 < 88; index2++) {
      let r = (t.t * 2.34 + I(index2 + 134)) % 1,
        angle = I(index2 + 210) * TAU - r * 1.13,
        a = t.v(Math.cos(angle), Math.sin(angle), I(index2 + 989) - 0.5),
        l = (1 - r * r) * (e + 0.62) + 0.06,
        i = t.offset(o, a, l),
        d = t.offset(i, a, 0.04 + 0.21 * r)
      t.light.line(i, d, 0.012, index2 % 4 ? xe : C, 2.82 * Math.sin(r * Math.PI) * s)
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function K4(t, o, s) {
  if (!(s < 0 || s >= 0.84))
    for (let e = 0; e < 36; e += t.reduced ? 3 : 1) {
      let n = 7 * e,
        progress = s / (0.48 + 0.36 * I(n)),
        c = M(progress, 0, 0.17, 0.37, 1)
      if (!c) continue
      let angle = I(n + 1) * TAU,
        l = (0.63 + I(n + 2) * 1.98) * easeOutCubic(progress),
        i = Math.cos(angle) * l,
        d = Math.sin(angle) * l * 0.62 + 0.23 * progress - 0.92 * progress * progress,
        p = (I(n + 3) - 0.62) * l,
        h = t.v(i, d, p).add(o),
        angle2 = angle + (I(n + 4) - 0.5) * progress * 9,
        f = t.v(Math.cos(angle2), Math.sin(angle2), 0.08),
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
/** @param {Wm.Fx} t */
function ni(t) {
  let {
      t: o,
      current: { root, tip },
    } = t,
    n = 0.64,
    r = o - n,
    tip2 = t.at(n).tip,
    a = M(o, 0.037, 0.29, 0.48, 0.59),
    l = M(r, -0.039, 0.022, 0.13, 0.62),
    i = t.floor(root)
  if (
    (mt(t, M(o, 0.047, 0.265, 0.82, 1.25), wt),
    a &&
      (Y4(t, tip, a),
      t.glint(tip, 0.27 + 0.28 * k(o, 0.22, 0.51), xe, a * 0.84),
      t.veil.disc(i, 0.98, wt, 0.76 * a, T.seal, o * 1.45),
      t.illuminate(tip, xe, a * 2.38)),
    ot(t, i, 1.62, a * 0.33 + l * 0.56, wt),
    t.trail(0.51, 0.718, 0.31, 0.79, wt, 1.08),
    t.flash(tip2, r, 1.21, R),
    l)
  ) {
    let d = 0.23 + 2.77 * easeOutCubic((r + 0.044) / 0.36),
      p = t.v(1, 0.027, -0.08).normalize(),
      h = t.offset(tip2, p, -d),
      u = t.offset(tip2, p, d)
    ;(t.light.line(h, u, 0.36, wt, l * 1.1),
      t.light.line(h, u, 0.023, R, l * 3.68),
      t.light.line(t.offset(tip2, vector33, -1.3), t.offset(tip2, vector33, 1.3), 0.039, xe, l * 2.2))
    let f = 0.17 + 0.64 * d
    t.veil.plane(tip2, p, vector33, f, f, wt, l * 0.94, T.surge, r)
  }
  ;(K4(t, tip2, r),
    t.wave(t.floor(tip2), r, 2.52, 0.65, xe, 0.81),
    t.burst(tip2, r, R, 72, 9.3, {
      gravity: 4,
      life: 0.72,
      seed: 192,
    }),
    t.burst(tip2, r, wt, 93, 11, {
      gravity: 2,
      life: 0.95,
      seed: 372,
    }))
}
/** @param {Wm.Fx} t @param {number} o */
function J4(t, o) {
  let {
      t: s,
      current: { root },
    } = t,
    n = k(s, 0.39, 0.77),
    r = k(s, 1.03, 1.31),
    c = t.v(0, 1.28, -0.31).add(root)
  for (let a of [-1, 1])
    for (let index = 0; index < 8; index++) {
      let i = index / 7,
        d = (0.34 + 1.74 * n) * (1 - i * 0.5) * (1 - 0.68 * r),
        p = 1.02 - 1.68 * i + 0.88 * r,
        h = index === 0 ? C : index % 2 ? R : U,
        u,
        f
      for (let index2 = 0; index2 <= 26; index2++) {
        let _ = index2 / 26,
          sine = Math.sin(_ * Math.PI),
          b = (0.059 + 0.085 * n) * sine,
          w = 0.19 + d * _,
          y = _ * p + (0.25 - i * 0.17) * sine + 0.075 * _ * Math.sin(11 * s + index * 0.45),
          V = -0.22 * sine - _ * (0.35 + 0.36 * i + 1.52 * r),
          S = t.v(a * w, y - b, V).add(c),
          L = t.v(a * w, y + b, V).add(c)
        ;(index2 &&
          (t.veil.quad(/** @type {Wm.Vector} */ (u), S, L, /** @type {Wm.Vector} */ (f), h, o * 0.92, T.silk, (index2 - 1) / 26, _, i),
          t.line(/** @type {Wm.Vector} */ (f), L, 0.007, index % 2 ? C : R, o * sine * 1.96)),
          (u = S),
          (f = L))
      }
      index % 3 === 0 && t.glint(/** @type {Wm.Vector} */ (f), 0.068, Y, o * 0.92)
    }
}
/** @param {Wm.Fx} t @param {number} o */
function X4(t, o) {
  for (let index = 0; index < 7; index++) {
    let e = o + index * 0.052,
      n = t.t - e
    if (n < 0 || n >= 0.76) continue
    let r = t.floor(t.at(e).root),
      c = M(n, 0, 0.06, 0.19, 0.76)
    for (let a of [-1, 1]) {
      let l = t.v(0.34 * a, 0, 0.15).add(r),
        axis = t.v(0.91 * a, 0.95, -0.51)
      t.burst(l, n, R, 17, 5.9, {
        axis,
        spread: 0.64,
        gravity: 8,
        life: 0.65,
        seed: 471 + index * 81,
      })
      let d = t.offset(l, axis, (0.15 + 0.89 * easeOutCubic(n / 0.39)) * (1 - index * 0.1))
      ;(t.light.line(l, d, 0.12, U, c * 0.71), t.light.line(l, d, 0.016, R, c * 2.52))
    }
    ot(t, r, 0.87, c * 0.2, U)
  }
}
/** @param {Wm.Fx} t */
function ri(t) {
  let {
      t: o,
      current: { shield },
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
      axis: vector33,
      gravity: 4,
    }),
    t.trail(0.29, 0.64, 0.26, 0.48, R, 0.76),
    t.trail(0.77, 1.3, 0.23, 0.58, C, 0.73),
    a && J4(t, a),
    t.illuminate(shield, U, 1.94 * a + l))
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
/** @param {Wm.Fx} t @param {number} o @param {keyof Wm.Frame} s @param {number} angle @param {Wm.RGB} n @param {number} r */
function H1(t, o, s, angle, n, r) {
  let c = t.t - o
  if (c < -0.058 || c > 0.71) return
  let a = t.at(o)[s],
    axis = t.v(Math.cos(angle), Math.sin(angle), 0.13).normalize(),
    i = M(c, -0.048, 0.017, 0.069, 0.363) * r
  if (i) {
    let d = (0.11 + easeOutCubic((c + 0.047) / 0.3)) * r,
      p = t.offset(a, axis, -d),
      h = t.offset(a, axis, d)
    ;(t.light.line(p, h, 0.19, n, i * 1.07), t.light.line(p, h, 0.028, R, i * 2.19))
  }
  ;(t.flash(a, c, 0.72 * r, n),
    t.burst(a, c, n, 53, 7.45 * r, {
      axis,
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function ci(t, o, s, e) {
  let n = M(s, -0.086, 0.032, 0.14, 0.67)
  if (!n) return
  let r = e === 1 ? $ : W,
    fraction = easeOutCubic((s + 0.086) / 0.4),
    a,
    l
  for (let index = 0; index <= 40; index++) {
    let d = index / 40,
      p = d * 2 - 1,
      sine = Math.sin(Math.PI * d),
      u = p * (0.43 + 0.93 * fraction) * e,
      f = p * (1.34 + 0.67 * fraction),
      m = -0.67 * p * p + 0.45 * fraction,
      _ = t.v(u, f, m).add(o),
      g = t.v(u + 0.34 * e * sine, f - 0.22 * sine, m - 0.34 * sine).add(o)
    ;(index &&
      (t.veil.quad(/** @type {Wm.Vector} */ (a), g, _, /** @type {Wm.Vector} */ (l), r, n * 1.09, T.silk, (index - 1) / 40, d), t.line(/** @type {Wm.Vector} */ (l), _, 0.018, r, n * sine * 2.53)),
      (a = g),
      (l = _))
  }
}
/** @param {Wm.Fx} t */
function ai(t) {
  let {
      t: o,
      current: { root, tip },
    } = t,
    n = M(o, 0.016, 0.24, 1.09, 1.64),
    r = M(o, 0.39, 0.5, 0.6, 0.75) + M(o, 0.93, 1.12, 1.34, 1.67)
  ;(mt(t, n, W),
    _t(t, r * 0.97, 0.6, $),
    t.illuminate(tip, W, 1.07 * n),
    ot(t, t.floor(root), 1.33, r * 0.38, $),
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
      axis: vector33,
      spread: 1.45,
      gravity: 9.5,
      seed: 714,
    }),
    t.mist(t.floor(a), c * 1.16, 1.44, $))
}
/** @type {Wm.RGB} */
var t1 = [1, 0.042, 0.072]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function $4(t, o, s) {
  if (!(t.reduced || s < 0 || s > 0.92))
    for (let index = 0; index < 51; index++) {
      let n = index * 5,
        progress = s / (0.45 + 0.46 * I(n))
      if (progress >= 1) continue
      let c = I(n + 1) * TAU,
        a = (0.45 + I(n + 2) * 1.33) * easeOutCubic(progress),
        angle = c + progress * 0.93,
        i = (0.67 - 1.98 * I(n + 3)) * a,
        d = Math.sin(angle) * a * 0.79 + 0.62 * progress - 1.69 * progress * progress,
        p = Math.cos(angle) * a * 0.82,
        h = t.v(i, d, p).add(o)
      if (h.y < 0) continue
      let u = (0.029 + 0.098 * I(n + 4)) * M(progress, 0, 0.17, 0.42, 1),
        angle2 = c - 8.1 * progress,
        m = t.v(Math.cos(angle2), Math.sin(angle2), 0.39),
        _ = t.offset(h, m, -u),
        g = t.offset(h, m, u)
      ;(t.light.line(_, g, u * 0.37, t1, 1.96), t.light.line(_, h, u * 0.15, C, 2.23))
    }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function N4(t, o, s) {
  let e = M(s, -0.04, 0.022, 0.081, 0.46)
  if (!e) return
  let fraction = easeOutCubic((s + 0.04) / 0.37)
  for (let index = -1; index <= 1; index++) {
    let c, a
    for (let index2 = 0; index2 <= 44; index2++) {
      let i = index2 / 44,
        d = i * 2 - 1,
        sine = Math.sin(Math.PI * i),
        h = -d * (0.35 + fraction * (1.97 - 0.21 * Math.abs(index))),
        u = 0.18 * d + index * (0.09 + fraction * 0.27) * sine,
        f = -0.32 * d * d + 0.24 * fraction,
        m = t.v(h, u, f).add(o),
        _ = t.v(h, u - (0.12 + 0.2 * fraction) * sine, f - 0.42 * sine).add(o)
      ;(index2 &&
        (t.veil.quad(/** @type {Wm.Vector} */ (c), _, m, /** @type {Wm.Vector} */ (a), t1, e * 0.95, T.silk, (index2 - 1) / 44, i, index),
        t.line(/** @type {Wm.Vector} */ (a), m, 0.018, index ? W : Y, e * sine * (index ? 1.8 : 3.1))),
        (c = _),
        (a = m))
    }
  }
}
/** @param {Wm.Fx} t */
function ii(t) {
  let {
      t: o,
      current: { root, tip },
    } = t,
    n = 0.405,
    r = o - n,
    tip2 = t.at(n).tip,
    a = M(o, 0.026, 0.21, 0.37, 0.61)
  ;(mt(t, a + k(o, 0.86, 0.48) * k(o, 0.33, 0.55) * 0.43, t1),
    t.illuminate(tip, t1, a * 1.62),
    t.glint(tip, 0.28 * a, C, a * 0.85),
    ot(t, t.floor(root), 1.69, 0.38 * M(o, 0.14, 0.39, 0.5, 0.88), t1),
    t.trail(0.28, 0.487, 0.195, 0.45, t1, 0.89),
    t.flash(tip2, r, 0.91, Y),
    t.burst(tip2, r, C, 78, 8.3, {
      axis: t.v(-1.1, 0.22, 0),
      life: 0.59,
      spread: 0.85,
    }),
    t.wave(t.floor(tip2), r, 1.52, 0.46, W, 0.63),
    N4(t, tip2, r),
    $4(t, tip2, r))
}
var /** @type {Wm.RGB} */ o1 = [0.029, 0.95, 0.39],
  /** @type {Wm.RGB} */
  Rr = [0.49, 1, 0.68]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function x4(t, o, s, e) {
  let n = 0.24 + 1.18 * e,
    r = 2.56 * e
  for (let index = 0; index < 12; index++) {
    let a = (index * TAU) / 12 + t.t * 0.29,
      l = index % 3 ? o1 : C,
      i
    for (let index2 = 0; index2 <= 24; index2++) {
      let p = index2 / 24,
        angle = a + p * 0.65,
        u = n * Math.cos(1.57 * p),
        f = r * Math.sin(1.57 * p),
        m = t.v(u * Math.sin(angle), f, u * Math.cos(angle)).add(o),
        sine = Math.sin(p * Math.PI)
      ;(index2 && (t.line(/** @type {Wm.Vector} */ (i), m, 0.009, l, sine * s * 1.39), t.line(/** @type {Wm.Vector} */ (i), m, 0.057, l, sine * s * 0.23)), (i = m))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function tp(t, o, s) {
  for (let e = 0; e < 19; e += t.reduced ? 3 : 1) {
    let n = (t.t - 0.37) / (0.38 + 0.34 * I(e + 317)),
      r = s * M(n, 0, 0.2, 0.45, 1)
    if (!r) continue
    let angle = e * 2.4 - n * 0.35,
      a = 0.53 + 0.95 * I(77 + e),
      l = (0.38 + 0.73 * I(563 + e)) * n * 2.42,
      i = t.v(a * Math.sin(angle), l, a * Math.cos(angle)).add(o),
      d = (0.046 + 0.122 * I(163 + e)) * r
    for (let p of [vector33, t.light.right]) {
      let h = t.offset(i, p, -d),
        u = t.offset(i, p, d)
      t.light.line(h, u, d * 0.33, Rr, r * 2.65)
    }
    t.light.flare(i, d * 2, d * 2, o1, 0.29 * r)
  }
}
/** @param {Wm.Fx} t */
function li(t) {
  let {
      t: o,
      current: { root, shield },
    } = t,
    n = t.floor(root),
    r = o - 0.394,
    c = M(o, 0.046, 0.22, 0.33, 0.48),
    a = M(r, -0.044, 0.082, 0.28, 0.667),
    fraction = easeOutCubic((r + 0.044) / 0.44),
    i = t.v(0, 1.12, 0.52).add(root)
  ;(mt(t, c * 0.84 + a, Rr),
    _t(t, c * 1.14, 0.64, C),
    t.trail(0.35, 0.494, 0.19, 0.29, o1, 0.72),
    t.illuminate(shield, C, c * 1.64),
    t.flash(i, r, 0.83, Y),
    t.wave(n, r, 2.08, 0.53, o1, 0.83),
    ot(t, n, 1.46, c * 0.3 + a * 0.48, o1),
    a &&
      (t.veil.disc(n, 0.44 + 1.16 * fraction, C, a * 0.82, T.seal, 0.73 - 0.62 * fraction),
      t.illuminate(t.offset(root, vector33, 0.86), o1, a * 2.47),
      x4(t, n, a, fraction),
      tp(t, n, a),
      Nt(t, n, 1.54, 2.68, a * 0.89, Rr, 88),
      t.glint(t.offset(n, vector33, 2.56 * fraction), 0.26 * k(fraction, 0.68, 0.95), Y, a * 0.86)))
}
var ns = 0.758,
  Fr = 1.014,
  Vo = 1.304
/** @param {Wm.Track} t @param {number} o */
function di(t, o) {
  if (o === 1) {
    let shield = t.sample(ns).shield
    return pi(shield.clone(), shield, t.sample(Vo).shield, Fr)
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e */
function Dr(t, o, s, e) {
  return pi(t.v(), o, s, e)
}
/** @param {Wm.Vector} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e */
function pi(t, o, s, e) {
  let n = clampRef((e - ns) / (Vo - ns)),
    angle = Math.PI * n,
    position = t.lerpVectors(o, s, n)
  return (
    (position.x -= 0.91 * Math.sin(angle * 2)),
    (position.y += 0.44 * Math.sin(angle) + 0.22 * Math.sin(angle * 2)),
    (position.z += 2.42 * Math.sin(angle)),
    position
  )
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s */
function op(t, o, s) {
  let { t: e } = t,
    n = Dr(t, o, s, e),
    r = k(e, ns, Vo),
    c = M(e, ns - 0.04, ns + 0.077, Vo - 0.045, Vo + 0.035),
    a = t.v(-0.44 + r * 0.88, 1, 0.73 - r * 0.35).normalize(),
    l = t.v().crossVectors(a, vector33).normalize(),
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
  for (let index = 0; index <= 39; index++) {
    let g = index / 39,
      b = Dr(t, o, s, p + (h - p) * g),
      w = 0.29 * Math.sin(g * Math.PI) ** 0.7,
      y = t.offset(b, a, w),
      V = t.offset(b, a, -w)
    ;(index &&
      (t.veil.quad(/** @type {Wm.Vector} */ (f), y, V, /** @type {Wm.Vector} */ (m), U, u, T.silk, (index - 1) / 39, g),
      t.line(/** @type {Wm.Vector} */ (f), y, 0.013, R, w * u * 4.37),
      t.line(/** @type {Wm.Vector} */ (m), V, 0.008, C, w * u * 4.29)),
      (f = y),
      (m = V))
  }
}
/** @param {Wm.Fx} t */
function hi(t) {
  let { t: o } = t,
    s = M(o, 0.134, 0.48, 0.701, 0.815),
    e = M(o, 1.217, Vo, 1.365, 1.605),
    shield = t.at(ns).shield,
    shield2 = t.at(Vo).shield,
    c = Dr(t, shield, shield2, Fr),
    a = o - Fr
  ;(_t(t, s * 0.87 + e, 0.49 + 0.18 * s, C),
    mt(t, M(o, 0.59, 0.728, 0.88, 1.17), R),
    t.trail(0.725, 0.861, 0.17, 0.33, U, 0.64),
    t.flash(shield, o - ns, 0.55, $),
    o > ns - 0.04 && o < Vo + 0.163 && op(t, shield, shield2),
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
    t.flash(shield2, (o - Vo) * 1.23, 0.52, C),
    t.burst(shield2, o - Vo, R, 47, 4.6, {
      gravity: 3,
      life: 0.365,
      seed: 17,
    }))
}
/** @param {string} label @param {string} o @param {string} s @param {(fx: Wm.Fx) => void} draw @param {number} turn @param {number} pitch @param {number} distance @param {number} lead @param {readonly number[]} hits @param {number} [charge] */
function ge(label, o, s, draw, turn, pitch, distance, lead, hits, charge) {
  return {
    label,
    hits,
    charge,
    clip: 'sword_shield_' + o,
    icon: '/app/motions/sword-shield/extra-' + s + '.svg',
    draw,
    view: {
      turn,
      pitch,
      distance,
      lead,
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

// ── 剑盾近战火花、挥斩、格挡与追击的绘制与时间表。
var /** @type {Wm.RGB} */ rs = [0.024, 0.79, 0.58],
  Cn = [
    [1.03, -0.87, 1.45],
    [1.38, 0.52, 0.94],
    [1.81, -0.12, 1.78],
  ],
  blockTimes = Cn.map(([t]) => t),
  mi = 2.94,
  s1 = 0.21,
  fi = 0.386
/** @param {Wm.Track} t */
function _i(t) {
  let root = t.sample(0.82).root,
    s = Cn.map(([time, angle], index) => {
      let sine = Math.sin(angle),
        cosine = Math.cos(angle),
        /** @type {Wm.Actor} */
actor = createActor(114 + index, 'hero', 0, 0, angle + Math.PI)
      return {
        time,
        x: sine,
        z: cosine,
        enemy: actor,
      }
    })
  return /** @param {Wm.Preview} e @param {boolean} n */ (e, n) => {
    let clock = e.clock
    e.actors.length = 1
    let c = 0
    for (let { time, x: l, z: i, enemy } of s) {
      let p = clock - time,
        time2 = p - 0.146,
        u = mi + (n ? 0.08 : 0.4) * easeOutCubic(time2 / 0.32)
      ;((enemy.x = root.x + l * u),
        (enemy.z = root.z + i * u),
        (enemy.opacity = 0.38 * M(p, -0.86, -0.49, 0.43, 0.79)),
        (enemy.flash = 0.5 * M(time2, 0, 0.025, 0.05, 0.19)),
        p < -s1 - fi
          ? setClip(enemy, 'idle_combat', clock, !0)
          : time2 < 0
            ? setClip(enemy, 'combo_attack_01_01', fi + p + s1)
            : setClip(enemy, 'hit_combat_f', time2),
        e.actors.push(enemy),
        (c = Math.max(c, M(p, 0, 0.043, 0.07, 0.195))))
    }
    ;((e.hero.pitch = n ? 0 : -0.05 * c), (e.hero.flash = c * 0.2))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} from @param {number} s @param {number} e */
function sp(t, from, s, e) {
  let r, c
  for (let index = 0; index <= 56; index++) {
    let l = index / 28 - 1,
      angle = l * 1.91 * s,
      d = (0.96 + 0.28 * Math.cos(l * Math.PI) + 0.09 * Math.cos(5 * Math.PI * l)) * 1.93,
      p = 0,
      h = 0
    for (let [_, g] of Cn) {
      let b = t.t - _
      if (b < 0 || b > 0.49) continue
      let w = Math.abs(angle - g),
        y = b - w * 0.126,
        V = M(y, 0, 0.041, 0.055, 0.168),
        S = M(y, 0.079, 0.164, 0.18, 0.361)
      ;((p += (0.137 * V - 0.051 * S) * k(w, 0.86, 0.045)), (h += (V + 0.43 * S) * k(w, 1.67, 0.12)))
    }
    let u = 1.48 - (t.reduced ? 0 : p),
      f = t.v(Math.sin(angle) * u, 0, Math.cos(angle) * u).add(from),
      m = t
        .v()
        .copy(f)
        .lerp(from, 0.115 * s)
    if (
      ((m.y += d * s),
      index &&
        (t.veil.quad(/** @type {Wm.Vector} */ (r), f, m, /** @type {Wm.Vector} */ (c), rs, e * (0.51 + 0.42 * h), T.glass, l - 1 / 28, l, 1),
        t.line(/** @type {Wm.Vector} */ (c), m, 0.014 + 0.02 * h, R, (1.52 + h) * e),
        t.line(/** @type {Wm.Vector} */ (r), f, 0.032 + 0.048 * h, rs, (1.51 + h) * e),
        index % 7 === 0 || index === 1))
    ) {
      let _ = t.offset(m, vector33, 0.23 * s)
      ;(t.line(f, m, 0.009, C, e * 1.7), t.line(m, _, 0.023, C, e * 3.8), t.glint(m, 0.106, Y, e))
    }
    ;((r = f), (c = m))
  }
}
/** @param {Wm.Fx} t @param {number} o @param {number} angle @param {number} e @param {Wm.Vector} n */
function ep(t, o, angle, e, n) {
  let r = t.t - o
  if (r < -s1 || r > 0.6) return
  let axis = t.v(Math.sin(angle), 0, Math.cos(angle)),
    a = t.offset(n, axis, 1.48 - 0.078 * e)
  a.y = e
  let l = t.offset(n, axis, mi)
  if (((l.y = 1.29), r < 0)) {
    let _ = t.v().lerpVectors(l, a, 1 + r / s1),
      g = t.v().lerpVectors(l, a, Math.max(0, 1 + (r - 0.091) / s1)),
      b = k(r, -s1, -0.154)
    ;(t.light.line(_, g, 0.057, C, 1.42 * b), t.glint(_, 0.19, Y, 1.43 * b))
    return
  }
  let i = k(r, 0.52, 0),
    d = 0.1 + 0.68 * easeOutCubic(r / 0.52),
    p = t.v().crossVectors(vector33, axis)
  ;(t.veil.plane(a, p, vector33, d, d, $, i, T.surge, r),
    t.flash(a, r, 0.48, Y),
    t.burst(a, r, C, 41, 5, {
      axis,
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
/** @param {Wm.Fx} t */
function Br(t) {
  let {
      t: o,
      current: { root, shield },
    } = t,
    n = M(o, 0.41, 0.68, 2.08, 2.62),
    r = M(o, 0.58, 0.99, 2.15, 2.66),
    c = t.floor(t.at(0.82).root)
  if (
    (_t(t, M(o, 0.08, 0.42, 0.61, 0.87), 0.73, C),
    t.trail(0.36, 0.64, 0.2, 0.14, $, 0.6),
    t.flash(t.floor(t.at(0.64).shield), o - 0.637, 0.88, rs),
    t.wave(c, o - 0.61, 2.45, 0.71, $),
    ot(t, t.floor(root), 1.83, 0.67 * n, rs),
    t.illuminate(shield, rs, n * 2),
    r)
  ) {
    ;(sp(t, c, r, n), t.veil.disc(c, 1.6 * r, C, n * 0.9, T.seal, o * 0.17))
    for (let [i, d, p] of Cn) ep(t, i, d, p, c)
    Nt(t, c, 1.46, 2.45, n * 0.68, R, 81, -1)
  }
  let a = M(o, 2.14, 2.38, 2.51, 3.14)
  if (!a || t.reduced) return
  let l = t.v()
  for (let index = 0; index < 46; index++) {
    let angle = I(index) * TAU,
      p = 1.47 * (1 - k(o, 2.17, 3.34))
    ;(l.set(Math.sin(angle) * p, I(index + 44) * 0.8 + (o - 2.1) * 1.9, Math.cos(angle) * p).add(c),
      t.glint(l, 0.028 + I(index + 97) * 0.06, index % 2 ? rs : C, a * 0.86))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function np(t, o, s) {
  if (s <= -0.09 || s > 0.53) return
  let fraction = easeOutCubic(s / 0.53),
    n = M(s, -0.09, 0.012, 0.07, 0.53),
    r = 1.32 + 0.55 * fraction,
    c = t.v(0, 0.94, fraction - 0.93).add(o),
    a,
    l
  for (let index = 0; index <= 96; index++) {
    let d = index / 96,
      angle = (1 - d) * 3.52 - 0.89,
      h = Math.cos(angle) * r,
      u = t.v(0.55 * Math.sin(angle), 0.94 + Math.sin(angle) * r, h - 0.93 + fraction).add(o),
      f = t.v().lerpVectors(u, c, 0.48 * Math.sin(Math.PI * d))
    ;(index &&
      (t.veil.ribbon(/** @type {Wm.Vector} */ (a), f, u, /** @type {Wm.Vector} */ (l), W, n, (index - 1) / 96, d),
      t.line(/** @type {Wm.Vector} */ (l), u, 0.029, C, n * 1.7 * Math.sin(Math.PI * d))),
      (a = f),
      (l = u))
  }
}
/** @param {Wm.Fx} t */
function gi(t) {
  let {
      t: o,
      current: { tip },
    } = t,
    e = o - 0.721,
    n = t.floor(t.at(0.716).tip, 0.024),
    r = t.floor(t.at(0.26).root),
    c = M(o, 0.05, 0.37, 0.65, 0.82)
  ;(mt(t, M(o, 0.08, 0.36, 0.86, 1.37), W),
    t.illuminate(tip, W, 2 * c),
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function bi(t, o, s, e) {
  let n = t.reduced ? 0 : t.t
  for (let index = 0; index < (t.reduced ? 1 : 4); index++) {
    let angle = index * 1.571 + n * 1.37,
      a = t.v(Math.cos(angle), 0, Math.sin(angle)),
      l = e * (0.253 + 0.054 * Math.sin(21 * n + index * 7)),
      i = t.offset(o, a, l).addScaledVector(vector33, e * 0.399),
      d = t.offset(o, a, e * 0.17).addScaledVector(vector33, e),
      p = e * (0.124 + 0.046 * Math.sin(26 * n - index * 4)),
      h = index ? wt : U,
      u = index ? 0.018 : 0.04,
      f = s * (t.reduced ? 0.45 : 0.79 + 0.13 * Math.sin(n * 24 + index))
    ;(es(t, o, i, u, h, f, 120 + index * 17, p), es(t, i, d, u * 0.73, h, f, 56 + index * 29, p * 1.43))
  }
}
/** @param {Wm.Fx} t */
function wi(t) {
  let {
      t: o,
      current: { tip, root },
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
    t.illuminate(t.offset(root, vector33, 0.8), U, 1.8 * a),
    c &&
      (t.glint(tip, 0.45, R, c),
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
    for (let index = 0; index < 6; index++) {
      let angle = (TAU * index) / 6 - 0.51 * o,
        h = k(o, 1.1, 1.76),
        u = t.v(Math.cos(angle) * i * 0.9, 0, Math.sin(angle) * i * 0.9).add(n),
        f = t.offset(u, vector33, 0.45 + h * 1.23)
      ;(t.light.line(u, f, 0.036, U, a), t.glint(u, 0.13, C, a))
      let m = h * k(o, 1.86, 1.67)
      if (m > 0 && !t.reduced) {
        let _ = t.v().copy(tip)
        ;((_.y = Math.max(_.y, 0.07)), es(t, f, _, 0.012, U, m, 779 + index, 0.26 + 0.092 * Math.sin(o * 19 + index)))
      }
    }
  }
  if (l) {
    let i = t.v().lerpVectors(n, tip, k(o, 1.62, 1.76))
    if (
      (bi(t, i, l, 3.8),
      t.wave(n, o - 1.74, 3.73, 0.85, R),
      t.flash(t.at(1.76).tip, o - 1.76, 0.86, U),
      !t.reduced)
    )
      for (let index2 = 0; index2 < 6; index2++) {
        let angle2 = (TAU * index2) / 6 - 0.8976000000000001,
          h = t.v(0.95 * Math.cos(angle2), 0, 0.95 * Math.sin(angle2)).add(n),
          axis = t.v(Math.cos(angle2), 0.71, Math.sin(angle2))
        t.burst(h, o - 1.76, wt, 19, 6, {
          axis,
          life: 0.71,
          spread: 0.47,
          seed: index2 * 91,
        })
      }
  }
  t.burst(n, o - 1.68, R, 107, 6, {
    axis: vector33,
    spread: 0.62,
    gravity: 1,
    life: 1.06,
  })
}
/** @param {Wm.Fx} t @param {number} o */
function rp(t, o) {
  let { root } = t.current,
    e = k(t.t, 0.5, 1.23),
    n = t.v(),
    r = t.v()
  for (let index = 0; index < 42; index++) {
    let angle = TAU * I(index * 4),
      l = I(index * 4 + 1),
      i = (0.38 + 2.9 * l) * e,
      d = 0.32 + I(index * 4 + 2) * 0.76,
      p = (I(index * 4 + 3) + t.t * 2.1) % 1,
      h = 0.34 - p * 1.3
    ;(n.set(d * Math.cos(angle), 1.04 + 0.83 * d * Math.sin(angle), h).add(root),
      r.set(d * 1.5 * Math.cos(angle - 0.3), 1 + d * Math.sin(angle - 0.3), h - i).add(root),
      t.light.line(n, r, 0.012 + l * 0.046, index % 3 ? U : C, o * (0.32 + l * 0.81) * Math.sin(Math.PI * p)))
  }
}
/** @param {Wm.Fx} t @param {number} o */
function cp(t, o) {
  let { tip, forward, base } = t.current,
    r = M(o, -0.09, 0.01, 0.19, 0.75)
  if (!r) return
  let fraction = easeOutCubic(o / 0.3),
    a = t.offset(tip, forward, 0.25 + 1.34 * fraction),
    l = t.offset(base, forward, -0.8)
  ;(t.light.line(l, a, 0.21, U, 0.27 * r, vt.flare),
    t.light.line(base, a, 0.045, R, 2.41 * r),
    t.glint(tip, 0.29, Y, r * 1.37))
  for (let index = 0; index < 3; index++) {
    let d, p
    for (let index2 = 0; index2 <= 36; index2++) {
      let u = index2 / 36,
        angle = (index * TAU) / 3 + 6 * u - o * 8,
        m = Math.sin((1 - u) * 2.25) * k(u, 0, 0.19) * (0.4 + 0.2 * fraction),
        _ = t.v().lerpVectors(l, a, u),
        from = t.v(Math.cos(angle) * m, Math.sin(angle) * m, 0).add(_)
      ;(_.lerp(from, 0.58),
        index2 && t.veil.quad(/** @type {Wm.Vector} */ (d), _, from, /** @type {Wm.Vector} */ (p), index === 2 ? C : $, r, T.silk, (index2 - 1) / 36, u, index),
        (d = _),
        (p = from))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s */
function ap(t, o, s) {
  if (s < -0.075 || s >= 0.94) return
  let e = t.floor(o.tip, 0.046),
    n = t.v().crossVectors(vector33, o.forward),
    r = M(s, -0.075, 0.046, 0.142, 0.625),
    fraction = easeOutCubic((s + 0.075) / 0.69)
  if ((ot(t, e, 1.52, 0.43 * r, $), !t.reduced))
    for (let a of [-1, 1]) {
      let axis = t.offset(o.forward, n, a * 1.31).normalize(),
        i = t.offset(e, n, a * 0.139),
        d = t.offset(i, o.forward, 0.78 * fraction).addScaledVector(vector33, 0.41 * r),
        p = t.offset(i, axis, 2.09 * fraction)
      ;(ko(t, i, d, p, 0.22, U, R, r * 0.74),
        t.burst(i, s, C, 33, 7.98, {
          axis,
          life: 0.7,
          spread: 0.48,
          seed: 203 + a,
        }),
        t.mist(t.offset(i, axis, 0.88), (s - 0.035) * 1.42, 0.92, [0.106, 0.195, 0.3], 7))
    }
}
/** @param {Wm.Fx} t */
function vi(t) {
  let {
      t: o,
      current: { root, shield, tip },
    } = t,
    r = M(o, 0, 0.46, 0.6, 0.98),
    c = M(o, 0.5, 0.65, 1.06, 1.47),
    a = t.floor(root)
  ;(_t(t, r, 0.5 + 0.47 * k(o, 0.35, 0.68)),
    Nt(t, a, 1.05, 1.7, r, R, 46),
    ot(t, a, 1.46, 0.48 * r + 0.38 * c),
    t.illuminate(shield, $, 1.4 * r),
    c && !t.reduced && rp(t, c))
  let l = t.at(0.64)
  ;(t.wave(t.floor(l.root), o - 0.57, 1.87, 0.65, C),
    t.flash(l.shield, o - 0.638, 0.72, $),
    t.burst(l.shield, o - 0.635, R, 76, 5.4, {
      axis: vector33,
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
    t.veil.plane(h, t.v(1), vector33, p, p, C, 1.06 * k(d, 0.58, 0.05), T.surge, d)
  }
  ;(t.illuminate(tip, C, 1.63 * c),
    t.mist(t.floor(t.at(1.46).root), o - 1.4, 1.32, U),
    t.trail(2.26, 2.51, 0.155, 0.21, C, 0.63))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {number} n @param {number} r @param {Wm.RGB} c @param {number} a */
function Gr(t, o, s, e, n, r, c, a) {
  let l, i
  for (let index = 0; index <= 56; index++) {
    let h = index / 56,
      angle = s - h * n,
      f = e * (0.57 + 0.43 * h),
      angle2 = angle + r,
      _ = Math.sin(Math.PI * h) ** 0.68,
      g = f * r * Math.cos(angle2),
      b = t.v(f * Math.sin(angle), g, f * Math.cos(angle)).add(o),
      w = t.v().lerpVectors(b, o, _ * 0.34)
    ;((w.y -= 0.16 * _),
      index &&
        (t.veil.ribbon(/** @type {Wm.Vector} */ (l), w, b, /** @type {Wm.Vector} */ (i), c, a, (index - 1) / 56, h), t.line(/** @type {Wm.Vector} */ (i), b, 0.004 + 0.013 * _, R, a * _ * 1.7)),
      (l = w),
      (i = b))
  }
}
/** @param {Wm.Fx} t */
function yi(t) {
  let {
      t: o,
      current: { root },
    } = t,
    e = t.at(0.724),
    position = t.floor(e.root),
    r = o - 0.724,
    c = t.v(0, 1.23, 0).add(root),
    a = M(o, 0.05, 0.45, 0.71, 1.15),
    l = M(o, 0.58, 0.737, 0.86, 1.55),
    fraction = easeOutCubic((o - 0.69) / 0.86)
  if (
    (mt(t, M(o, 0.04, 0.36, 0.86, 1.37), R),
    ot(t, t.floor(root), 1.83, a * 0.35 + l * 0.6),
    t.trail(0.17, 0.87, 0.21, 0.5, $, 0.86),
    t.illuminate(c, U, l * 2),
    a)
  )
    for (let index = 0; index < 2; index++) {
      let u = t.offset(root, vector33, 0.28 + k(o, 0.09, 0.66) * 0.79)
      Gr(t, u, index * Math.PI - 10 * o, 0.7 + a * 0.54, 3.4, index ? -0.34 : 0.34, U, a * 0.48)
    }
  if (l) {
    let h = 3.4 - 9 * fraction,
      u = 1.05 + 1.1 * fraction
    ;((c.y -= fraction * 0.41),
      Gr(t, c, h, u, 4.65, 0.21, $, l * 0.83),
      Gr(t, c, h + 3.12, u * 0.93, 4.34, -0.24, U, l * 1.06),
      t.arc(c, t.v(-0.21, 1, 0.05).normalize(), u * 1.03, -h, 4.7, 0.013, C, l * 2.2),
      t.arc(c, t.v(0.24, 1, 0.06).normalize(), u, 3.27 - h, 3, 0.007, C, l * 2))
    let f = t.v(),
      m = t.v()
    for (let _ = 0; _ < 118; _ += t.reduced ? 4 : 1) {
      let angle = I(_ + 50) * TAU - fraction * 3.2,
        b = u * (0.63 + 0.59 * I(_ + 330)),
        w = c.y + (I(_) - 0.5) * 1.64 * fraction
      f.set(position.x + b * Math.sin(angle), w + 0.25 * Math.cos(angle), position.z + b * Math.cos(angle))
      let y = 0.025 + I(30 + _) ** 4 * 0.2
      ;(m.set(position.x + b * Math.sin(angle + y), f.y - 0.03, position.z + b * Math.cos(angle + y)),
        t.light.line(m, f, 0.005 + I(_ + 740) * 0.012, _ % 4 ? R : C, l * 2.21))
    }
  }
  if (
    (t.flash(e.tip, r, 0.75, R),
    t.wave(position, r - 0.046, 2.53, 0.57, $, 0.64),
    t.arc(position, vector33, 0.47 + fraction, 0.4 - 7 * fraction, 4.7, 0.005, C, l),
    r < 0 || r > 0.928 || t.reduced)
  )
    return
  let axis = t.v().subVectors(t.at(0.737).tip, t.at(0.711).tip).normalize()
  t.burst(e.tip, r, C, 55, 7.4, {
    axis,
    lift: 0.12,
    spread: 0.72,
    life: 0.59,
  })
  let angle2 = Math.atan2(e.tip.x - position.x, e.tip.z - position.z)
  for (let index2 = 0; index2 < 8; index2++) {
    let u = r - index2 * 0.043
    if (u < 0) continue
    let angle3 = angle2 - (index2 * TAU) / 8,
      m = t.v(1.41 * Math.sin(angle3), 0.048, 1.41 * Math.cos(angle3)).add(position),
      axis2 = t.v(-Math.cos(angle3), 0.09, Math.sin(angle3))
    ;(t.mist(m, u * 2, 0.94, [0.07, 0.16, 0.36], 5),
      t.burst(m, u, R, 16, 5, {
        axis: axis2,
        spread: 0.58,
        life: 0.49,
        seed: index2 * 59,
      }))
  }
}
/** @param {Wm.Fx} t @param {Wm.RGB} o @param {Wm.RGB} s @param {number} e @param {Wm.Ribbon} n */
function ki(t, o, s, e, n) {
  if (e < 0.002) return
  let r = t.v(),
    c = t.v(),
    a = t.v(),
    l = t.v(),
    i = t.reduced ? 28 : 52
  for (let index = 0; index <= i; index++) {
    let p = index / i
    if ((n(a, l, p, Math.sin(Math.PI * p)), index)) {
      let h = e * M((index - 0.5) / i, 0, 0.23, 0.86, 1)
      ;(t.veil.quad(r, a, l, c, o, h * 1.36, T.silk, (index - 1) / i, p),
        t.line(c, l, 0.014 * h, s, 2.36 * h),
        t.reduced || t.line(r, a, 0.009 * h, o, 0.92 * h))
    }
    ;(r.copy(a), c.copy(l))
  }
}
/** @param {Wm.Fx} t @param {number} o */
function Vi(t, o) {
  let { t: s } = t,
    e = M(s, 0.23, 0.3, 0.4, 0.606)
  if (e) {
    let { tip, root } = t.at(Math.min(s, 0.386)),
      angle = Math.atan2(tip.x - root.x, tip.z - root.z),
      l = 3.1 - 5.92 * k(s, 0.327, 0.619),
      root2 = t.at(o).root
    ki(t, C, Y, e, (d, p, h, u) => {
      let angle2 = l + (angle - l) * h,
        sine = Math.sin(angle2),
        cosine = Math.cos(angle2),
        g = 0.74 + 0.56 * k(2.93 - angle2, 0, 2.83) + 0.52 * u
      ;(p.set(sine * g, 1.065 - 0.209 * cosine * g + 0.036 * sine, cosine * g).add(root2),
        d
          .set(sine, -0.209 * cosine, cosine)
          .multiplyScalar(-0.73 * u)
          .add(p))
    })
  }
  let tip2 = t.at(o).tip
  ;(t.flash(tip2, s - o, 0.66, Y),
    t.burst(tip2, s - o, C, 30, 5, {
      axis: t.v(-1, 0.12, 0),
      life: 0.32,
      seed: 64,
    }))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {number} n */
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
      let angle = d + (1 - _) * p,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        V = (0.68 + 0.32 * i) * (l + 0.18 * g - 0.42 * _ ** 5),
        S = e * (0.32 * sine + 0.32 * (1 - _)) - 0.14 * cosine
      ;(m.set(S, V * sine, V * cosine - 0.64 * (1 - _)).add(o),
        f
          .set(0.16 * e, -sine, -cosine)
          .multiplyScalar(0.47 * g)
          .add(m))
    }),
    t.reduced)
  )
    return
  let h = t.v(),
    u = t.v()
  for (let index = 0; index < 19; index++) {
    let angle = d + p * I(index + 32),
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      b = l + 0.12 + I(index * 17) * 0.28,
      w = e * (0.32 * sine + 0.19) - 0.14 * cosine
    ;(h.set(w, sine * b, cosine * b - 0.029 * index).add(o),
      u
        .set(0, cosine, -sine)
        .multiplyScalar(0.04 + 0.19 * I(index + 35))
        .add(h),
      t.light.line(h, u, 0.018, a, n * 1.86),
      index % 6 === 1 && t.glint(h, 0.09, a, n))
  }
}
/** @param {Wm.Frame} options */
function Ur({ root, tip }) {
  return Math.atan2(tip.y - root.y - 0.6, tip.z - root.z)
}
/** @param {Wm.Fx} t @param {number} o @param {number} s */
function Si(t, o, s) {
  let {
    t: e,
    current: { root },
  } = t
  if (e < 0.54 || e > 1.48) return
  let r = M(e, 0.592, 0.74, 1.132, 1.325)
  if (r) {
    let c = t.offset(root, vector33, 0.6),
      a = Ur(t.current),
      l = Ur(t.at(e - 0.015)),
      i = Ur(t.at(e + 0.015)),
      d = a + 0.28 * (Math.sin(l - a) + Math.sin(i - a))
    ;(Mi(t, c, d, 1, r), Mi(t, c, d, -1, r * 0.87), t.illuminate(c, U, r * 2.1))
  }
  for (let index = 0; index < 2; index++) {
    let a = index ? s : o,
      l = e - a
    if (l < 0 || l > 0.46) continue
    let tip = t.at(a).tip,
      axis = t
        .v()
        .subVectors(t.at(a + 0.009).tip, t.at(a - 0.009).tip)
        .normalize(),
      p = a === o ? R : C
    ;(t.flash(tip, l, 0.66, p),
      t.burst(tip, l, p, 38, 8.15, {
        axis,
        spread: 0.68,
        life: 0.44,
        seed: Math.round(a * 120),
      }),
      t.wave(t.floor(tip), l, 1.38, 0.36, p, 0.69))
  }
}
var hits2 = [0.31, 0.75, 1.01, 1.647],
  Or = /** @type {number} */ (hits2.at(-1))
/** @param {number} t */
function Li(t) {
  return k(t, 1.411, 1.779)
}
/** @param {number} t @param {Wm.Preview} o */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function lp(t, o, s) {
  if (t.t <= 0.996 || s > 1.635) return
  let e = t.v(0.27, 0, 0.963),
    n = t.v().crossVectors(vector33, e),
    r = t.offset(t.at(1.457).chest, n, 0.41),
    c = M(t.t, 1.06, 1.37, 1.48, 1.709)
  c && (t.veil.plane(r, e, vector33, 1.38, 1.38, C, 0.74 * c, T.seal, -t.t * 0.65), t.illuminate(r, C, 2.1 * c))
  let a = k(s, 0.97, 1.412),
    l = Li(t.t)
  for (let index = -4; index <= 4; index++) {
    let d = Math.abs(index),
      p = k(t.t, 1.002 + d * 0.041, 1.293 + d * 0.037),
      h = 0.04 + 0.077 * d,
      u = s - h,
      f = p * (1 - k(u, 0.87, 1.26))
    if (f < 0.002) continue
    let to2 = k(t.t, 1.452 + d * 0.028, Or + h),
      angle = index * 0.59,
      g = t.v().copy(n).multiplyScalar(Math.cos(angle)).addScaledVector(e, Math.sin(angle)),
      from = t.offset(o, g, 1.88 + 0.22 * (d % 2)),
      angle2 = index * (0.24 + 0.28 * p),
      from2 = t.v().copy(vector33).multiplyScalar(Math.cos(angle2)).addScaledVector(e, Math.sin(angle2)),
      V = t
        .v()
        .copy(vector33)
        .addScaledVector(g, 0.26)
        .lerp(from2, 1 - to2)
        .normalize(),
      position = t.offset(r, from2, 0.42 + 0.59 * p).lerp(from, to2)
    position.z += (o.z - r.z) * Math.max(0, l - to2) * k(-index, 0, 3)
    let L = t.reduced ? 0 : M(u, 0, 0.079, 0.091, 0.179)
    position.y += 1.18 * Math.sin(Math.PI * to2) + 0.094 * L - 0.11 * to2
    let Z = (1.56 + 1.02 * to2 - d * 0.089 + 0.16 * (d % 2)) * (0.34 + 0.66 * p) * (1 - 0.93 * a),
      Q = d % 2 ? R : C,
      j = t.offset(position, V, Z)
    if (u > 0.81 && !t.reduced) {
      let G = M(u, 0.81, 0.986, 1.047, 1.247),
        shield = t.current.shield
      ct(
        t,
        Q,
        G * 0.91,
        0.079,
        (rt, Pt) => {
          let It = Pt * k(u, 0.81, 1.119)
          ;(rt.lerpVectors(j, shield, It).addScaledVector(e, index * 0.104 * Math.sin(It * Math.PI)),
            (rt.y += 0.68 * Math.sin(It * Math.PI)))
        },
        17,
      )
    }
    let P = t.v().lerpVectors(position, j, 0.5),
      A = t.v().subVectors(t.light.eye, P).cross(V).normalize()
    ;(t.veil.plane(P, A, V, 0.193 * Z, 0.5 * Z, Q, f * 0.96, T.blade, u),
      t.light.line(position, j, 0.081, Q, 0.27 * f),
      t.glint(t.offset(position, V, Z * 0.741), 0.146, Y, f))
    let F = M(u, -0.24, -0.08, -0.031, 0.21)
    if ((F && t.light.line(position, t.offset(j, V, 2.74), 0.096, Q, 0.49 * F, vt.shaft, 0, 1), u < 0)) continue
    ;(t.burst(from, u, Q, 19, 6.15, {
      life: 0.61,
      lift: 0.87,
      seed: index * 117,
    }),
      t.wave(from, u, 0.81, 0.348, Q),
      ot(t, from, 0.63, f * 0.39, Q))
    let H = M(u, 0, 0.036, 0.082, 0.462)
    if (H && !t.reduced) {
      let G = t.offset(from, g, 0.17 + 1.39 * easeOutCubic(u / 0.46))
      ;(t.light.line(from, G, 0.103, Q, H * 0.52),
        t.line(from, G, 0.023, Y, 1.58 * H),
        t.glint(from, 0.245, Q, 1.49 * H))
    }
  }
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.Vector} s */
function dp(t, o, s) {
  let e = M(o, -0.189, -0.067, 0.038, 0.286)
  if (!e) return
  let tip = t.at(1.472).tip,
    r = k(o, -0.151, 0),
    c = k(o, 0.024, 0.29),
    a = t.v().lerpVectors(t.current.tip, s, k(o, -0.062, 0)),
    /** @type {Wm.Curve} */
    l = (i, d) => {
      let p = c + d * (1 - c)
      ;(i.lerpVectors(tip, a, p), (i.y += 1.18 * Math.sin(p * Math.PI) * r))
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
/** @param {Wm.Fx} t */
function pp(t) {
  let {
      t: o,
      current: { root, tip },
    } = t,
    n = o - Or,
    r = M(o, 0.14, 0.28, 1.59, 2.38)
  ;(mt(t, r + 0.86 * M(o, 2.7, 3, 3.21, 3.42)),
    _t(t, M(o, 0.03, 0.28, 0.52, 0.78) + M(o, 2.751, 3.077, 3.19, 3.554), 0.67),
    t.illuminate(tip, U, 1.67 * r),
    o < 0.81 && Vi(t, hits2[0]),
    o > 0.48 && o < 1.09 && t.wave(t.floor(t.at(0.54).root), o - 0.48, 1.91, 0.61, U),
    Si(t, hits2[1], hits2[2]))
  let c = r * k(o, 1.44, 1.19)
  if ((c && Nt(t, root, 1.54, 1.82, c, C, 47), o < 0.99)) return
  let a = t.floor(t.at(1.75).root)
  a.z += 0.4
  let l = M(o, 1.354, 1.667, 2.37, 3.34)
  if (l) {
    ot(t, a, 2.82, l * 0.3, W)
    let d = 0.51 + 2.08 * easeOutCubic((n + 0.31) / 0.67)
    ;(t.veil.disc(a, d, C, l * 0.68, T.seal, o * 0.18),
      Nt(t, a, 2.7, 3.7, l, C, 68),
      t.illuminate(t.offset(a, vector33, 0.62), W, l * 1.18))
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
        axis: vector33,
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
  hits: hits2,
  pauses: [0.522, 0.89, 1.453],
  chargeAt: /** @type {const} */ ('tip'),
  focus: ip,
  draw: pp,
}

// ── 剑盾片段说明与音色表，按片段名匹配配音模式。
/** @type {Wm.Catalog['details']} */
var shieldSkillInfo = shieldSkillInfoData
/** @param {readonly number[]} t */
function Qi(t) {
  return t.flatMap((o, index) => [
    [o - 0.051, 'wind', [0.106, 0.12, 0.148][index % 3], 1.44 + 0.19 * Math.cos(index * 1.97), index % 2 ? 0.31 : -0.3],
    [o, 'hit_hero', [0.22, 0.18, 0.23][index % 3], 1.17 + 0.1 * Math.sin(index * 3.47)],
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
/** @param {string} t */
function up(t) {
  return hp[/** @type {keyof typeof hp} */ (t.slice(13))]
}
var qi = {
  pitch: 1,
  edge: 'shear',
  hit: 'hit_hero',
  swing: 'hero_swing',
  pattern: up,
}

// ── 技能图标的路径构造器。输出按路径顺序叠放的填充、描边与位置。
/** @type {(shade: string, light: string) => Wm.IconLayer} */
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
/** @type {(fill: string, path: string, highlight: string) => Wm.IconLayer} */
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
/** @type {(path: string, fill?: string) => Wm.IconLayer} */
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
/** @type {(path: string, fill?: string) => Wm.IconLayer} */
function ut(t, o = 'light') {
  return [
    {
      paths: [[o, t, 'shade', 2.4]],
    },
    0,
    0,
  ]
}

// ── 剑盾图标和动作总表。fp 按这里的顺序给各动作分配 order。
/** @type {Wm.IconTable} */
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
/** @param {string} label @param {string} o @param {string} s @param {(fx: Wm.Fx) => void} draw @param {Wm.Camera} view @param {readonly number[]} hits */
function G1(label, o, s, draw, view, hits, c = {}) {
  return {
    hits,
    ...c,
    chargeAt: /** @type {Wm.Socket} */ (draw === Br ? 'shield' : 'tip'),
    label,
    clip: 'sword_shield_skill_' + o,
    icon: '/app/motions/sword-shield/' + s + '.svg',
    draw,
    view,
  }
}
/** @type {Wm.Motion[]} */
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
    [0.637, ...blockTimes],
    {
      charge: 0.95,
      blockTimes,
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
].map((t, index) =>
  Object.freeze({
    ...t,
    order: index,
  }),
)

export { yt, io, ss, ut, x, pt, Cr, mp, ji }
