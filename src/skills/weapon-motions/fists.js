// 拳套入口。en 指定击打方式，Qc 提供动作，fists-thunder 另装配雷击和命中声。
import { defineGetters } from '../../core/exports.ts'
import { f as vector33, d as k, c as T, g as vector322, e as M, N as da } from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU, createActor, setClip, clamp as clampRef, lerp } from '../../animation/idle.ts'
import { fistSkillInfoData } from '../weapon-descriptions.ts'
import { pt } from './shield.js'
import { Ut } from './choreography.js'

/** @import * as Wm from './contracts.ts' */
// 由下一行 defineGetters 一次性注册各延迟属性。
var qc = /** @type {Wm.IllustratedCatalog & {kit: Wm.Kit}} */ ({})
defineGetters(qc, {
  details: () => fistSkillInfo,
  icons: () => xd,
  kit: () => en,
  skills: () => Qc,
  voice: () => i5,
})

// ── 拳套、镰刀和长枪共用的贴身动作。l1 核对每个片段的命中节拍，B 定义手势与逐击绘制。
/** @type {(motions: readonly Wm.SourceMotion[], gestures: Record<string, Wm.Gestures>) => Wm.SourceMotion[]} */
function l1(t, o) {
  return t.map((s) => {
    if (s.draw) return s
    let { tint, accent, beats, cast, gesture } = o[s.clip] ?? {}
    if (beats?.length !== s.hits.length || typeof gesture != 'function' || beats.some((beat) => typeof beat != 'function'))
      throw new Error('Unscored contact on ' + s.clip)
    return {
      ...s,
      tint,
      accent,
      cast: s.cast ?? cast,
      strikes: beats.map(() => 'contact'),
      finisher: !1,
      impact(l, point, frame, age, h, u) {
        if (age < -0.49 || age > 1.24) return
        let f = (h + 1) / beats.length,
          m = u * (0.82 + 0.18 * f),
          power = (0.6 + 0.4 * f) * (l.reduced ? 0.36 : 1),
          forward = frame.forward,
          side = l.v().crossVectors(vector33, forward).normalize(),
          /** @type {Wm.Socket} */ socket = point.distanceToSquared(frame.tip) > point.distanceToSquared(frame.shield) ? 'shield' : 'tip',
          hit = s.hits[h],
          velocity = l
            .v()
            .subVectors(l.point(hit + 0.042, socket), l.point(hit - 0.042, socket))
            .normalize()
        velocity.lengthSq() || velocity.copy(forward)
        let /** @type {Wm.Melee} */ S = {
          clip: s.clip,
          time: hit,
          socket,
          velocity,
          last: h === beats.length - 1,
          wind: Math.min(0.48, (hit - (s.hits[h - 1] ?? 0)) * 0.78),
          fx: l,
          point,
          frame,
          age,
          index: h,
          size: m,
          power,
          forward,
          side,
          tint,
          accent,
          ground: l.floor(point, 0.049),
          phase: easeOutCubic(age / 0.56),
          hand: h % 2 ? -1 : 1,
        }
        ;(gesture(S), beats[h](S))
      },
    }
  })
}
/** @type {(...beats: Wm.DrawMelee[]) => Wm.DrawMelee} */
function K(...t) {
  return (o) => {
    for (let s of t) s(o)
  }
}
/** @type {(brush: Wm.Brush, opacity: number, width: number, draw: Wm.Strip, segments?: number) => void} */
function Zt({ fx: t, tint, accent, size, power }, r, c, a, l = 32) {
  if (r * power < 0.004 || c < 0.001) return
  let i = t.v(),
    d = t.v(),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.reduced ? Math.ceil(l / 2) : l
  for (let index = 0; index <= f; index++) {
    let _ = index / f,
      sine = Math.sin(Math.PI * _)
    a(p, u, _)
    let b = k(p.y, 0, 0.12),
      w = c * sine * sine * b
    if ((h.copy(p).addScaledVector(u, w), index)) {
      let y = r * power * k((d.y + p.y) * 0.5, 0, 0.1)
      ;(t.veil.quad(i, h, p, d, tint, y * 0.91, T.silk, (index - 1) / f, _),
        t.reduced || t.line(d, p, 0.017 * size * sine, accent, y * sine * 0.96))
    }
    ;(i.copy(h), d.copy(p))
  }
}
/** @type {(brush: Wm.Brush, origin: Wm.Vector, axis: Wm.Vector, opacity: number, angle: number, sweep: number, rise: number, inner: number, outer: number, width: number) => void} */
function Ft(t, o, s, e, n, r, c, a, l, i) {
  if (!e) return
  let { fx: d } = t,
    p = d
      .v()
      .crossVectors(s, t.basis ?? (Math.abs(s.y) > 0.98 ? vector322 : vector33))
      .normalize(),
    h = d.v().crossVectors(s, p).normalize()
  Zt(
    t,
    e,
    i,
    (u, f, m) => {
      let angle = n + m * r,
        g = a + (l - a) * m
      ;(f.copy(p).multiplyScalar(Math.cos(angle)).addScaledVector(h, Math.sin(angle)),
        u
          .copy(o)
          .addScaledVector(f, g)
          .addScaledVector(s, c * m),
        f.multiplyScalar(-1).addScaledVector(s, c ? -0.35 * Math.sign(c) : 0))
    },
    Math.max(20, Math.ceil(Math.abs(r) * 9)),
  )
}
/** @type {(brush: Wm.Brush, from: Wm.Vector, to: Wm.Vector, radius: number, power: number, phase?: number) => void} */
function Bt({ fx: t, power, tint, accent }, n, r, c, a, l = 0) {
  let i = power * a
  if (i < 0.006 || c < 0.001) return
  let d = t.v().subVectors(r, n).normalize(),
    p = t
      .v()
      .crossVectors(d, Math.abs(d.y) > 0.98 ? vector322 : vector33)
      .normalize(),
    h = t.v().crossVectors(d, p),
    u = t.v().lerpVectors(n, r, 0.37),
    f = t.v(),
    m = t.v()
  for (let index = 0; index <= 4; index++) {
    let angle = l + (index * Math.PI) / 2
    ;(m
      .copy(u)
      .addScaledVector(p, c * Math.sin(angle))
      .addScaledVector(h, c * Math.cos(angle)),
      index &&
        (t.veil.quad(n, f, r, m, tint, i * (index % 2 ? 0.75 : 1.42), T.silk, 0, 1),
        t.line(n, m, c * 0.13, tint, i),
        t.line(m, r, c * 0.085, index % 2 ? accent : tint, i * 1.48)),
      f.copy(m))
  }
  t.light.line(n, r, c * 0.75, tint, i * 0.57)
}
/** @type {(tint: Wm.RGB, accent: Wm.RGB, gesture: Wm.DrawMelee, ...beats: Wm.DrawMelee[]) => Wm.Gestures} */
function B(tint, accent, gesture, ...beats) {
  return {
    tint,
    accent,
    gesture,
    beats,
  }
}
/** @type {(effect: Wm.Gestures, count: number, sweep: number, radius: number, mode?: string) => Wm.Gestures} */
function Zo(t, o, s, e, n = 'shaft') {
  return {
    ...t,
    cast(r, c, a) {
      let l = r.t - /** @type {number} */ (a.charge),
        i = M(l, -/** @type {number} */ (a.charge), -0.07, 0.03, 0.25)
      if (!i || r.reduced) return
      let { base, forward, up: h } = r.current,
        u = r.current[/** @type {Wm.Socket} */ (a.chargeAt)],
        f = n === 'fist',
        m = f ? forward : r.v().subVectors(u, base).normalize(),
        _ = r.offset(u, m, -0.4),
        g = {
          fx: r,
          basis: f ? vector33 : h,
          tint: t.tint,
          accent: t.accent,
          size: 1,
          power: 0.36 + 0.36 * c,
        }
      for (let index = 0; index < o; index++) {
        let w = (index * 2 * Math.PI) / o - s * r.t
        Ft(g, _, m, i, w, s, 0.5, e * (0.86 + c * 0.43), 0.08, 0.104)
      }
    },
  }
}
/** @type {(fx: Wm.Fx, origin: Wm.Vector, axis: Wm.Vector, profile: Wm.Profile, sides: number, radius: number, angle: number, tint: Wm.RGB, accent: Wm.RGB, power: number, basis?: Wm.Vector) => void} */
function xs(t, o, s, e, n, r, c, a, l, i, d) {
  if (i < 0.004 || r < 0.004) return
  let p = t
      .v()
      .crossVectors(s, d ?? (Math.abs(s.y) > 0.98 ? vector322 : vector33))
      .normalize(),
    h = t.v().crossVectors(s, p).normalize(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.v(),
    g = t.v(),
    b = t.v()
  for (let index = 0; index < n; index++) {
    let angle = c + (index * TAU) / n,
      angle2 = angle + TAU / n
    ;(g.copy(p).multiplyScalar(Math.cos(angle)).addScaledVector(h, Math.sin(angle)),
      b.copy(p).multiplyScalar(Math.cos(angle2)).addScaledVector(h, Math.sin(angle2)))
    let S = i * (0.68 + 0.27 * Math.cos(angle * 2))
    for (let index2 = 0; index2 < e.length; index2++) {
      let [Z, Q, j] = e[index2]
      ;(_.copy(o).addScaledVector(s, r * Z),
        m.copy(_).addScaledVector(b, r * Q),
        _.addScaledVector(g, r * Q),
        index2 && (t.veil.quad(u, f, m, _, a, S, T.silk, 0, 1, angle), t.light.line(u, _, 0.012 * r, a, i * 1.21)),
        j && Q > 0 && t.line(m, _, 0.018 * r, l, i * j),
        u.copy(_),
        f.copy(m))
    }
  }
}
/** @type {(fx: Wm.Fx, angle: number, lift?: number) => Wm.Vector} */
function Qo(t, angle, s = 0) {
  return t.v(Math.sin(angle), s, Math.cos(angle)).normalize()
}
/** @type {(fx: Wm.Fx, skill: Pick<Wm.Motion,"hits" | "contacts" | "offhand" | "landingTimes"> & Wm.Palette) => Wm.Finale} */
function Yo(t, skill) {
  let s = /** @type {number} */ (skill.hits.at(-1)),
    frame = t.at(s),
    point = t.v().copy(frame.tip)
  point.y = Math.max(0.076, point.y)
  let ground = t.floor(point, 0.048)
  return {
    fx: t,
    skill,
    frame,
    point,
    ground,
    end: s,
    age: t.t - s,
    tint: skill.tint,
    accent: skill.accent,
    size: 1.21,
    power: t.reduced ? 0.36 : 1,
  }
}
/** @type {(contact: Wm.Melee, count: number, spread: number, scale: number, duration: number, socket?: Wm.Socket) => void} */
function qe(t, o, s, e, n, socket = t.socket) {
  let { fx: c, time, age, wind, size, side, tint, accent, power } = t,
    m = M(age, -wind, -0.014, 0.061, n + 0.09)
  if (!m || c.reduced) return
  let _ = Math.min(c.t, time + 0.09),
    g = Math.max(time - wind, c.t - n),
    b = c.point(_, socket),
    w = c.point(g, socket),
    from = c.v(),
    fraction = easeOutCubic((age + wind) / (wind + n))
  for (let index = 0; index < o; index++) {
    let L = (index - (o - 1) / 2) * s
    Zt(
      t,
      m * 0.81,
      size * 0.116,
      (Q, j, P) => {
        let angle = (L + s * (P - fraction)) * 2.71
        ;(c.point(g + P * (_ - g), socket, from),
          Q.lerpVectors(w, b, P).lerp(from, 0.82),
          j.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle)),
          Q.addScaledVector(j, size * e * Math.sin(Math.PI * P) * (1.21 - P)),
          j.multiplyScalar(-1))
      },
      22,
    )
    let Z = c.point(g + (_ - g) * (0.46 + (index / o) * 0.5), socket)
    c.glint(Z, 0.092 * size, index ? tint : accent, m * power)
  }
}
/** @type {(contact: Wm.Brush, start: Wm.Vector, end: Wm.Vector, axis: Wm.Vector, age: number, width: number, bend: number, duration: number) => void} */
function Ko(t, o, s, e, n, r, c, a) {
  let { fx: l, tint, accent, power } = t,
    h = M(n, 0, 0.051, a * 0.41, a) * power
  if (!h) return
  let fraction = easeOutCubic(n / (0.41 * a)),
    f = l.v().copy(o),
    m = l.v(),
    _ = l.reduced ? 7 : 18
  for (let index = 1; index <= _; index++) {
    let b = (index * fraction) / _,
      w = 0.43 * Math.sin(b * 13 + c) + 0.29 * Math.sin(b * 22 - c) + 0.25 * Math.sin(b * 69 + c)
    m.lerpVectors(o, s, b).addScaledVector(e, w * c * Math.sin(b * Math.PI))
    let y = r * (0.97 - b * 0.73)
    ;(l.line(f, m, y * 2.97, tint, h * 0.39), l.line(f, m, y, accent, h * 1.46), f.copy(m))
  }
  l.glint(f, r * 4, accent, h)
}
/** @type {(contact: Wm.Melee, point: Wm.Vector, age: number, height: number, size: number, side: number) => void} */
function d1(t, o, s, e, n, r) {
  let { fx: c, side, forward, tint, power, size } = t
  if (s < -0.34 || s > 0.63) return
  let h = c.offset(o, side, -0.39 * n * r).addScaledVector(vector33, e * 0.32),
    u = c.offset(o, side, r * n).addScaledVector(vector33, e)
  ;(Ko(t, u, h, forward, s + 0.097, 0.028 * size, 0.41 * r, 0.52),
    Ko(t, h, o, side, s + 0.039, 0.048 * size, -0.27 * r, 0.44))
  let f = M(s, -0.29, -0.09, 0.069, 0.56) * power
  if ((c.light.flare(u, n, 0.17, tint, 0.47 * f), c.reduced)) return
  let m = c.offset(o, forward, 0.78 * n).addScaledVector(side, -r * n)
  ;(Ko(t, h, m, side, s + 0.021, 0.023, 0.26 * r, 0.41),
    c.burst(m, s, tint, 24, 5.34, {
      axis: vector33,
      spread: 0.68,
      life: 0.54,
      gravity: 8.7,
    }),
    c.illuminate(o, tint, 1.65 * M(s, -0.036, 0.01, 0.047, 0.28)))
}
/** @type {(brush: Wm.Brush, start: Wm.Vector, end: Wm.Vector, bend: Wm.Vector, height: number, age: number, duration: number, width: number) => void} */
function Gt(t, o, s, e, n, r, c, a) {
  let { fx: l, accent, power } = t,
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
        sine = Math.sin(g * Math.PI)
      ;(f
        .lerpVectors(o, s, g)
        .addScaledVector(e, sine)
        .addScaledVector(vector33, n * sine),
        m.copy(vector33).addScaledVector(e, -0.62).normalize(),
        _ === 1 && u.copy(f))
    },
    24,
  ),
    l.glint(u, a * 0.83, accent, h * power))
}

// ── 拳套特技。记录挂点、演出时间与飞行段的视觉反馈。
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
var /** @type {Wm.RGB} */ Xn = [0.225, 0.032, 0.64],
  /** @type {Wm.RGB} */
  Pd = [0.34, 0.08, 0.6],
  /** @type {Wm.RGB} */
  je = [0.99, 0.358, 0.046],
  /** @type {Wm.RGB} */
  Pe = [0.34, 0.94, 1],
  /** @type {Wm.RGB} */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function Td(t, o, s, e, n, r) {
  if (e < 0.01 || n < 0.01) return
  let angle = 0.32 + 0.85 * r,
    vector = t.v().crossVectors(s, vector33).normalize(),
    l = t.v().crossVectors(vector, s)
  vector.multiplyScalar(Math.cos(angle)).addScaledVector(l, -Math.sin(angle))
  let i = t.v().crossVectors(vector, s),
    d = /** @param {number} V */ (V) => (V < -0.68 ? -0.68 + (V + 0.68) * 0.67 : V),
    p = /** @param {number} V @param {number} S @param {number} L */ (V, S, L) =>
      t
        .offset(o, s, d(V) * e)
        .addScaledVector(vector, S * e)
        .addScaledVector(i, L * e),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = Te.map(() => t.v()),
    g = Te.map(() => t.v())
  /** @param {readonly (readonly number[])[]} V @param {Wm.RGB} S */
  function b(V, S, L = 0, Z = 0, Q = 0, gilt = T.gilt) {
    for (let index = 0; index < V.length; index++) {
      let [A, F, H, G] = V[index]
      h.copy(o)
        .addScaledVector(s, d(A + Z) * e)
        .addScaledVector(vector, L * e)
        .addScaledVector(i, F * e)
      let angle2 = (Q * index) / (V.length - 1),
        rt = Math.sin(angle2) * G * e,
        Pt = Math.cos(angle2) * G * e
      for (let index2 = 0; index2 < Te.length; index2++) {
        let [To, Bs] = Te[index2]
        g[index2]
          .copy(h)
          .addScaledVector(vector, H * e * To)
          .addScaledVector(i, Pt * Bs)
          .addScaledVector(s, rt * Bs)
      }
      if (index) {
        f.subVectors(t.light.eye, h)
        for (let index3 = 0; index3 < Te.length; index3++) {
          let To = (index3 + 1) % Te.length
          if ((u.subVectors(g[To], _[index3]).cross(m.subVectors(g[index3], _[To])), u.dot(f) >= 0)) continue
          let Bs = 0.82 + Te[index3][1] * 0.26 + 0.18 * r
          t.veil.quad(
            _[index3],
            g[index3],
            g[To],
            _[To],
            S,
            Bs * n,
            gilt,
            (index - 1) / (V.length - 1),
            index / (V.length - 1),
            index3,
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
  for (let index = 0; index < 3; index++) {
    let S = -0.88 - 0.175 * index,
      L = 0.335 + 0.042 * index,
      Z = p(S, 0, L),
      Q = p(S - 0.34, 0, L + 0.17 + 0.047 * index)
    for (let j of [-1, 1]) {
      let P = p(S - 0.12, 0.168 * j, L - 0.028)
      ;(t.veil.quad(Z, P, Q, p(S - 0.2, 0, L + 0.083), index === 1 ? Xn : je, n, T.gilt),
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
  let y = vector.dot(f) > 0 ? 1 : -1
  for (let index2 = 0; index2 < 4; index2++) {
    let S = (index2 - 1.5) * 0.207 * y,
      L = -0.117 * Math.abs(S - 0.062),
      Z = p(-0.34 + L, S, 0.263),
      Q = p(-0.664, S * 0.61, 0.213),
      j = p(-0.49, S * 0.84, 0.252)
    ;(t.veil.quad(Q, t.offset(j, vector, 0.079 * e), Z, t.offset(j, vector, -0.079 * e), Pd, n, T.gilt),
      t.line(Q, Z, 0.018 * e, Pe, n * 0.93),
      b(Kh, je, S, L, 1.93))
    let P = p(-0.205 + L, S, 0.305)
    ;(t.veil.quad(
      p(-0.278 + L, S, 0.286),
      t.offset(P, vector, 0.058 * e),
      p(-0.139 + L, S, 0.294),
      t.offset(P, vector, -0.058 * e),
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
  offhand = [1, 3, 5, 6],
  /** @type {[number, 1|-1][]} */ Xh = [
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
  /** @type {[time: number, hand: 1 | -1, hit?: boolean][]} */
  Qs = [...Xh, ...te.map(/** @returns {[number,1|-1,boolean]} */ (t, index) => [t, offhand.includes(index) ? 1 : -1, !0])].sort((t, o) => t[0] - o[0]),
  Id = 2.34,
  /** @type {Wm.RGB} */
  Sc = [0.18, 0.72, 1],
  Cd = /** @type {number} */ (te.at(-1)),
  $1 = 4.168,
  p1 = 4.443,
  _o = $1 - Cd,
  weakMap = new WeakMap()
/** @param {Partial<Pick<Wm.Actor,"x"|"y"|"z"|"yaw">>} position @param {{travel?: number[][]}} o @param {number} s */
function kc(position, o, s) {
  da(o.travel, s, /** @type {Pick<Wm.Actor,"x"|"y"|"z"|"yaw">} */ (position))
  let e = M(s, 0.57, 0.938, 3.69, /** @type {number} */ (te.at(-1))),
    n = M(s, 0.645, 0.95, 0.97, 1.093),
    r = 0.117 * M(s, 0.945, 1.09, 1.101, 1.188) + 0.052 * M(s, 1.547, 1.667, 1.678, 1.786),
    c = 0.041 * M(s, 4.09, $1, $1, 4.28) + 0.067 * M(s, 4.35, p1, p1, 4.53),
    a = 0.021 * k(s, 4.916, 4.953) + 0.053 * k(s, 4.99, 5.045)
  return (
    (position.x = -/** @type {number} */ (position.x) - r),
    (/** @type {number} */ (position.y) += a - 0.143 * e - 0.355 * n - c),
    (position.z = 0.09 + 0.231 * k(s, 1.164, 0.9) + 0.22 * k(s, 3.69, /** @type {number} */ (te.at(-1))) - /** @type {number} */ (position.z)),
    (/** @type {number} */ (position.yaw) += Math.PI),
    /** @type {Pick<Wm.Actor,"x"|"y"|"z"|"yaw">} */ (position)
  )
}
/** @param {Wm.Track} t @param {Wm.Motion} o @param {Parameters<Wm.ThunderStrike["spawnTargets"]>[2]} [s] */
function $h(t, o, s) {
  let e = /** @type {number} */ (o.hits.at(-1)),
    tip = t.sample(e).tip,
    /** @type {Wm.Actor} */
actor = createActor(113, 'hero', tip.x, tip.z, Math.PI),
    combo = s?.combo
  if (combo) {
    let a = kc({}, combo, $1),
      second = kc({}, combo, p1)
    ;((a.z -= 0.03),
      (second.z += 0.06),
      weakMap.set(t, {
        first: a,
        second,
      }))
  } else weakMap.delete(t)
  return /** @param {Wm.Preview} a @param {boolean} l */ (a, l) => {
    let clock = a.clock,
      d = l ? 0.35 : 1,
      p = 0,
      h = 0,
      u = 0,
      time = -1
    for (let [w, y, V] of Qs) {
      let S = clock - w
      if (S < 0) break
      if ((V && (time = S), S > 0.21)) continue
      let L = V ? 1 : 0.49
      if (((u = Math.max(u, L * k(S, V ? 0.118 : 0.08, 0.023))), combo)) continue
      let Z = M(S, 0, 0.047, 0.061, 0.21) * L
      ;((p += 0.116 * Z), (h -= y * 0.079 * Z))
    }
    if (((a.actors[1] = actor), (actor.flash = u * 0.235 * d), combo)) {
      ;(kc(actor, combo, clock),
        (actor.opacity = 0.335 * M(clock, 0.018, 0.27, combo.seconds, a.clip.seconds - 0.06)),
        setClip(actor, 'feedback_combo', Math.min(clock, combo.seconds)))
      return
    }
    let m = clock - e,
      _ = clampRef(m / _o),
      g = k(_, 0, 1),
      b = k(m, -0.38, -0.139)
    ;((actor.x = tip.x + 0.074 * (1 - b) + d * h),
      (actor.y = d * (1.19 * _ * (1 - _) + p * 0.36)),
      (actor.z = tip.z + 0.17 - 0.37 * (1 - b) + d * (p + Id * g)),
      (actor.yaw = Math.PI + 0.83 * h * d),
      (actor.opacity = 0.44 * M(clock, 0.018, 0.27, e + _o + 0.68, a.clip.seconds - 0.16)),
      time < 0
        ? setClip(actor, 'idle_combat', clock, !0)
        : m >= _o
          ? setClip(actor, 'gun_hit', m - _o)
          : setClip(actor, 'hit_combat_f', time, !1, -0.31 * d * M(m, 0, 0.05, 0.09, _o)))
  }
}
/** @param {number} t @param {Wm.Preview} o */
function Nh(t, o) {
  let s = t - /** @type {number} */ (te.at(-1)),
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
/** @type {(time: number, side: number) => number} */
function N1(t, o) {
  let s = 0
  for (let [e, n, r] of Qs) {
    let c = t - e
    if (c < -0.16) break
    o === n && c < 0.16 && (s = Math.max(s, M(c, -0.16, -0.026, 0.016, 0.16) * (r ? 1 : 0.61)))
  }
  return s
}
/** @param {Pick<Wm.Brush, "fx" | "power" | "accent">} options */
function Ad({ fx: t, power, accent }) {
  for (let [e, n, r] of Qs) {
    let c = t.t - e
    if (c < 0) break
    let a = e === Cd
    if (c > (a ? 0.61 : r ? 0.37 : 0.19)) continue
    let /** @type {Wm.Socket} */ l = n < 0 ? 'tip' : 'shield',
      i = t.point(e, l),
      axis = t
        .v()
        .subVectors(i, t.point(e - 0.042, l))
        .normalize(),
      p = n > 0 ? Sc : accent,
      h = Math.round(e * 997)
    if (r) {
      t.flash(i, c, a ? 0.59 : 0.315 + e * 0.022, p)
      for (let index = 0; index < 2; index++) {
        let f = (0.068 + (a ? 0.91 : 0.36) * easeOutCubic(c / 0.265)) * (1 - index * 0.16)
        t.arc(i, axis, f, h + Math.PI * index + c * 8, 2.97, 0.029, p, power * k(c, 0.24, 0), 24)
      }
    } else {
      let u = power * k(c, 0.105, 0)
      ;(t.glint(i, 0.14, p, 1.19 * u), t.illuminate(i, p, 0.68 * u))
    }
    t.burst(i, c, p, a ? 51 : r ? 23 : 9, a ? 12.1 : 4.77, {
      axis,
      spread: a ? 0.86 : 1.18,
      life: a ? 0.58 : r ? 0.35 : 0.18,
      size: r ? 1 : 0.64,
      seed: h,
    })
  }
}
/** @type {(fx: Wm.Fx, point: Wm.Vector, forward: Wm.Vector) => Wm.Vector} */
function h1(t, o, s) {
  if (t.target) return t.floor(t.target)
  let e = weakMap.get(t.track)
  return e ? t.floor(e.first) : t.floor(o).addScaledVector(s, 0.17 + Id * (t.reduced ? 0.35 : 1))
}
/** @type {(pose: Wm.Finale) => void} */
function Nn({ fx: t, point, frame, age, tint, accent, power }) {
  let a = weakMap.get(t.track),
    l = age - _o
  if (l < 0) return
  let i = h1(t, point, frame.forward)
  if (
    (t.wave(i, l, 2.16, 0.55, Sc, power),
    t.wave(i, l - 0.062, 1.42, 0.48, tint, power),
    t.burst(i, l, accent, 47, 5.33, {
      axis: vector33,
      gravity: 10.4,
      spread: 1.34,
      life: 0.54,
    }),
    t.mist(i, l * 1.92, 1.11, tint, 8),
    t.target || !a || t.t < p1)
  )
    return
  let d = t.floor(a.second),
    p = t.t - p1
  ;(t.wave(d, p, 1.23, 0.42, accent, power * 0.72),
    t.burst(d, p, Sc, 24, 3.6, {
      axis: vector33,
      gravity: 8.2,
      spread: 1.6,
      life: 0.39,
      seed: 43,
    }),
    t.mist(d, p * 2.5, 0.75, tint, 5))
}
var Rd = {
  landingTimes: [$1, p1],
  hits: te,
  contacts: te,
  offhand,
  spawnTargets: $h,
  focus: Nh,
  /** @param {Wm.Track} t @param {number} o */
  impactPoint(t, o) {
    return t.sample(te[o])[offhand.includes(o) ? 'shield' : 'tip']
  },
}
var /** @type {Wm.Profile} */ xh = [
    [-1.42, 0],
    [-1.17, 0.31, 0.75],
    [-0.91, 0.27],
    [-0.57, 0.21, 1.15],
    [-0.41, 0.32],
    [-0.16, 0.33],
  ],
  /** @type {Wm.Profile} */ t5 = [
    [-0.37, 0.096],
    [-0.18, 0.122],
    [-0.052, 0.117, 0.91],
    [0, 0.057],
  ],
  /** @type {Wm.RGB} */
  u1 = [0.42, 0.84, 1],
  /** @type {Wm.RGB} */
  xn = [0.44, 0.102, 1],
  /** @type {Wm.RGB} */
  o5 = [0.057, 0.41, 1],
  /** @type {Wm.RGB} */
  Fd = [1, 0.53, 0.038],
  /** @type {Wm.RGB} */
  x1 = [1, 0.91, 0.43]
/** @param {Wm.Brush} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function Lc(t, o, s, e, n, r) {
  let { fx: c, tint, accent, power } = t,
    d = c.v().crossVectors(vector33, s).normalize(),
    p = c.v().crossVectors(s, d),
    h = n * power
  xs(c, o, s, xh, 6, e, 0.26 * r, tint, accent, h)
  let u = c.offset(o, s, -0.26 * e)
  c.light.line(u, c.offset(o, s, -1.17 * e), 0.21 * e, tint, h * 0.46)
  for (let index = 0; index < 4; index++) {
    let b = 1 - 0.18 * Math.abs(index - 1),
      w = c
        .offset(o, d, (index - 1.5) * 0.172 * r * e)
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
  c.arc(_, s, e * 0.289, r * c.t, 5.2, 0.029 * e, accent, h, 24)
}
/** @type {(fx: Wm.Fx, start: Wm.Vector, end: Wm.Vector, power: number, width: number, seed: number) => void} */
function Jo(t, o, s, e, n, r) {
  if (e < 0.004 || t.reduced) return
  let c = t.v().subVectors(s, o),
    a = c.length()
  if (a < 0.034) return
  c.normalize()
  let l = t
      .v()
      .crossVectors(c, Math.abs(c.y) > 0.94 ? vector322 : vector33)
      .normalize(),
    i = t.v().crossVectors(l, c),
    d = t.v().copy(o),
    p = t.v(),
    h = Math.min(22, 3 + Math.ceil(a * 6)),
    u = r + t.t * 27.5
  for (let index = 1; index <= h; index++) {
    let m = index / h,
      sine = Math.sin(Math.PI * m),
      g = 0.083 * a * sine,
      angle = u + r * m + 2.32 * index
    p.lerpVectors(o, s, m)
      .addScaledVector(l, g * (0.62 * Math.sin(angle) + 0.79 * Math.sin(u * 0.57 + index * 0.83)))
      .addScaledVector(i, g * Math.cos(angle * 1.36))
    let w = n * (0.35 + 0.65 * sine)
    if ((t.line(d, p, w * 3.85, xn, e * 0.31), t.line(d, p, w, u1, e * 1.64), h > 5 && index % 5 === 3)) {
      let y = t.offset(p, c, a * 0.121).addScaledVector(l, g * Math.sin(angle) * 1.63)
      t.light.line(p, y, w * 0.71, u1, e * 0.82)
    }
    d.copy(p)
  }
}
/** @param {Wm.Finale} t @param {Wm.Socket} o @param {number} s */
function Dd(t, o, s) {
  let { fx: e, age, power } = t,
    c = k(e.t, 0, 0.23) * k(age, 0.095, -0.038)
  if (!c) return
  let { tip, base, normal, up: d } = e.current,
    p = e.current[o],
    h =
      s < 0
        ? e.v().subVectors(tip, base).normalize()
        : e
            .v()
            .crossVectors(d, normal)
            .multiplyScalar(0.42)
            .addScaledVector(d, 0.46)
            .addScaledVector(normal, 0.78)
            .normalize(),
    u = N1(e.t, s),
    f = s < 0 ? M(age, -0.36, -0.046, 0.007, 0.091) : 0,
    m = u * 0.49 + f * 0.83,
    _ = c * (0.58 + m + k(e.t, 0.3, 3.5) * 0.33),
    g = 0.126 + m * 0.057,
    tint = s < 0 ? xn : o5,
    accent = s < 0 ? x1 : u1,
    y = s * e.t * 12.7,
    V = e.offset(p, h, -0.155),
    S = e.offset(p, h, g * 0.4),
    L = {
      fx: e,
      power,
      tint,
      accent,
      size: 0.67,
    }
  ;(e.light.flare(p, g * 2.31, g * 2.31, tint, _ * power * 0.82),
    e.illuminate(p, tint, _ * power * 0.51),
    e.arc(V, h, 0.094, y, 5.59, 0.019, accent, _ * power, 21))
  for (let index = 0; index < 2; index++) {
    let angle = y + Math.PI * index
    Ft(L, S, h, _ * 0.79, angle, s * 5.27, -0.31, g, g * 0.58, 0.052)
    let G = e.offset(p, e.light.right, Math.sin(angle) * g).addScaledVector(vector33, Math.cos(angle) * g)
    ;(Jo(e, V, G, _ * power * 0.72, 0.014, s * 3.71 + index), Jo(e, G, S, _ * power * 0.6, 0.012, s * 5.1 + index))
  }
  if (e.reduced) return
  let Z = 0.105 + m * 0.027,
    Q = e.v(),
    j = e.v()
  for (let index2 = 0; index2 < 3; index2++) {
    Q.copy(p)
    for (let index3 = 1; index3 <= 4; index3++) {
      let G = index3 / 4,
        angle2 = y + (index2 * TAU) / 3 + G * 4.61,
        rt = g * (1.38 + u * 0.51) * Math.sin(G * 2.72)
      ;(e.point(e.t - G * Z * 0.71, o, j),
        j.addScaledVector(e.light.right, Math.cos(angle2) * rt).addScaledVector(e.light.up, Math.sin(angle2) * rt),
        j.addScaledVector(h, -0.21 * G),
        Jo(e, Q, j, _ * (0.79 - 0.55 * G), 0.018 - 0.009 * G, index2 * 23.07 + index3 + s),
        Q.copy(j))
    }
  }
  let P = e.point(e.t - Z, o).distanceTo(p),
    A = _ * k(P, 0.04, 0.46)
  if (A > 0.01) {
    let F = e.v()
    for (let index4 = 0; index4 < 2; index4++)
      Zt(
        L,
        A * (index4 ? 0.7 : 1.18),
        g * (index4 ? 0.79 : 1.68),
        (G, J, rt) => {
          e.point(e.t - (1 - rt) * Z, o, F)
          let angle3 = y + s * (1 - rt) * 3.62 + index4 * Math.PI
          ;(J.copy(e.light.right).multiplyScalar(Math.cos(angle3)).addScaledVector(e.light.up, Math.sin(angle3)),
            G.copy(F).addScaledVector(J, -g * (0.45 + 0.28 * rt)))
        },
        19,
      )
  }
  if (f > 0) {
    for (let F = 0; F < 4; F++) {
      let angle3 = y + Math.PI * F * 0.5,
        G = e.offset(p, vector322, Math.cos(angle3) * 0.34).addScaledVector(vector33, Math.sin(angle3) * 0.34)
      ;((G.z -= 0.21 * Math.sin(y * 0.73 + F)), Jo(e, G, p, f * 0.81, 0.017, 11.18 * F))
    }
    e.glint(p, 0.22, x1, 0.78 * f)
  }
}
/** @type {(pose: Wm.Finale) => void} */
function zc(t) {
  let { fx: o, point, age, power, frame } = t
  if (age <= 0 || age >= 0.53) return
  let c = M(age, 0, 0.066, 0.224, 0.53),
    a = power * c,
    to2 = k(age, 0.023, _o),
    i = k(age, _o, 0.52),
    d = (0.21 + 1.16 * k(age, 0, _o)) * (1 - 0.29 * i),
    p = h1(o, point, frame.forward),
    h = o.point(t.end + Math.min(0.053, age), 'tip'),
    from = o.offset(p, frame.forward, -0.41 + i * 0.62)
  ;((from.y = 0.58 + 0.14 * i), h.lerp(from, to2), (h.y += 0.15 * Math.sin(to2 * Math.PI)))
  let axis = o.offset(frame.forward, vector33, -0.12 - to2 * 0.49 + i * 0.13).normalize(),
    m = o.offset(h, axis, -0.91 * d),
    _ = d * (0.42 + 0.15 * to2)
  for (let index = 0; index < 3; index++) {
    let angle = (index * TAU) / 3 + age * 5.13,
      w = o.offset(m, vector322, _ * Math.sin(angle)).addScaledVector(vector33, _ * Math.cos(angle)),
      y = o.offset(h, vector322, d * 0.31 * Math.sin(angle)).addScaledVector(vector33, d * 0.26 * Math.cos(angle))
    ;(Jo(o, w, y, a * 0.84, 0.022, 7 + 3.76 * index),
      Ft(t, m, axis, c * 0.91, angle, 3.58, -d * 0.79, _ * 0.83, _ * 0.45, 0.177))
  }
  ;(Td(o, h, axis, d, a * 0.92, to2),
    o.illuminate(h, u1, a * 1.47),
    age > _o &&
      o.burst(m, age - _o, u1, 42, 7.3, {
        axis,
        spread: 1.48,
        life: 0.36,
        seed: 761,
      }))
}
/** @param {Wm.Finale} t */
function s5(t) {
  let { fx: o, point, frame, age, power } = t,
    c = age - _o
  if (c <= 0 || c > 0.73) return
  let a = h1(o, point, frame.forward),
    l = power * M(c, 0, 0.033, 0.079, 0.38),
    fraction = easeOutCubic(c / 0.42)
  if (l && !o.reduced)
    for (let index = 0; index < 9; index++) {
      let angle = (TAU * (index + 0.16)) / 9,
        h = o.v(Math.cos(angle), 0, Math.sin(angle)),
        u = o.offset(a, h, 0.12 + 0.52 * fraction),
        f = o.offset(a, h, 0.28 + fraction * (1.96 + 0.67 * Math.cos(index * 13.7)))
      ;((f.y += 0.058), Jo(o, u, f, l * 0.84, 0.019, 37.9 * index), o.glint(f, 0.113, u1, l * 0.76))
    }
  ;(o.wave(a, c, 3.28, 0.71, xn, power * 0.94),
    o.burst(a, c, x1, 64, 7.68, {
      axis: vector33,
      lift: 0.18,
      spread: 1.36,
      gravity: 12,
      life: 0.65,
    }))
}
/** @type {Wm.ThunderStrike} */
var tn = {
  ...Rd,
  tint: xn,
  accent: x1,
  draw(t) {
    let o = Yo(t, tn)
    ;(Dd(o, 'tip', -1), Dd(o, 'shield', 1), Ad(o), zc(o), s5(o), Nn(o))
  },
}

// ── 拳套各招的逐击特效。Od 以片段标识索引手势、施放及命中。
/** @param {Wm.Melee} t @param {number} angle @param {number} s @param {number} e @param {number} n */
function oe(t, angle, s, e, n) {
  let {
      fx: r,
      clip,
      point,
      forward,
      size,
      last,
      side,
      index,
      age,
      power,
      accent,
    } = t,
    _ = N[/** @type {keyof typeof N} */ (clip)],
    g = r.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(forward, Math.sin(angle)),
    b = r.v().crossVectors(g, vector33)
  for (let w = 0; w < _.length; w += 6) {
    if (!last && w !== (index % (_.length / 6)) * 6) continue
    let y = age - (w / 6) * n,
      V = M(y, -0.083, 0.011, 0.19, 0.62)
    if (!V) continue
    let S = k(y, -0.091, 0.164),
      L = k(y, 0.136, 0.69),
      Z = (size * s * (0.51 + easeOutCubic((y + 0.091) / 0.46) * 0.63)) / 128,
      Q = r.v().copy(point)
    ;(Zt(t, V, e * size, (j, P, A) => {
      let F = L + (S - L) * A,
        H = 1 - F,
        G = H * H * _[w] + 2 * H * F * _[w + 2] + F * F * _[w + 4],
        J = H * H * _[w + 1] + 2 * H * F * _[w + 3] + F * F * _[w + 5],
        rt = H * (_[w + 2] - _[w]) + F * (_[w + 4] - _[w + 2]),
        Pt = H * (_[w + 3] - _[w + 1]) + F * (_[w + 5] - _[w + 3])
      ;(j
        .copy(point)
        .addScaledVector(g, (G - 128) * Z)
        .addScaledVector(vector33, (128 - J) * Z)
        .addScaledVector(b, size * (0.54 * Math.sin(F * Math.PI) + y * 0.46)),
        P.copy(g).multiplyScalar(Pt).addScaledVector(vector33, rt).normalize().addScaledVector(b, -0.37),
        A === 1 && Q.copy(j))
    }),
      r.glint(Q, 0.17 * size, accent, power * V))
  }
}
/** @param {number} t @param {Wm.DrawMelee} o @returns {Wm.DrawMelee} */
function f1(t, o) {
  return (s) => {
    let { age, size, fx: r, wind, socket, last, tint, power, point, velocity } = s,
      u = r.current[socket],
      f = M(age, -wind, -0.057, 0.014, 0.12)
    if (f && !r.reduced) {
      let m = r.offset(r.current.root, vector33, 1.24),
        _ = r
          .v()
          .copy(s.side)
          .multiplyScalar(socket === 'tip' ? -0.57 : 0.57)
      ;(Gt(s, m, u, _, t, age + wind, wind + 0.067, 0.163 * size),
        r.veil.flare(u, 0.21, 0.29, tint, f * power, T.mist, s.index))
    }
    ;(qe(s, last ? 2 : 1, t, 0.16 + Math.abs(t) * 0.27, 0.21),
      o(s),
      last &&
        r.burst(point, age - 0.083, tint, 27, 4.12 * size, {
          axis: velocity,
          life: 0.54,
          gravity: 3.71,
          spread: 0.84,
        }))
  }
}
/** @param {number} t @param {number} o */
function se(t, o, s = 1) {
  return f1(0.17, (e) => {
    let { fx: n, side, velocity, age, point, forward, last, size, tint } = e
    if ((oe(e, 0.83, t * 0.59, 0.25, 0.043), !last)) return
    let u = n.offset(forward, velocity, 0.38).normalize()
    for (let index = 0; index < s; index++) {
      let m = age - index * 0.067,
        _ = index - (s - 1) * 0.5,
        axis = n.offset(u, side, _ * o).normalize(),
        b = n.offset(point, axis, t * easeOutCubic(m / 0.49) * size),
        w = M(m, 0, 0.057, 0.142, 0.46)
      if (!w) continue
      let y = n.offset(b, axis, -0.61 * size)
      ;(Bt(e, y, b, 0.106 * size, w, m * 5),
        n.light.line(point, b, 0.078 * size, tint, w * e.power),
        n.burst(b, m - 0.21, tint, 9, 3.47, {
          axis,
          spread: 0.74,
          life: 0.36,
        }))
    }
  })
}
/** @param {number} t @param {number} o @param {number} s @param {number} e */
function Bo(t, o, s, e) {
  return f1(t, (n) => {
    let { fx: r, point, age, side, velocity, hand, last, size } = n
    oe(n, t, o, 0.34, 0.081)
    let u = last ? s : 1
    for (let index = 0; index < u; index++) {
      let m = index % 2 ? -hand : hand,
        _ = r.offset(velocity, side, m * 0.47).normalize(),
        g = r.offset(point, _, size * o).addScaledVector(vector33, e * size)
      g.y = Math.max(0.19, g.y)
      let b = r.offset(side, velocity, -0.42).multiplyScalar(m * (0.46 + index * 0.09))
      Gt(n, point, g, b, 0.24 + index * 0.16, age - 0.043 * index, 0.57, 0.22)
    }
  })
}
/** @param {number} t @param {number} o @param {number} s */
function ee(t, o, s, e = 0) {
  return f1(-0.58, (n) => {
    let { fx: r, age, ground, point, last, size, tint, velocity } = n
    if ((oe(n, 0.42, 0.78, 0.23, 0.046), !!last)) {
      Gt(n, point, ground, velocity, 0.17, age + 0.09, 0.27, 0.21)
      for (let index = 0; index < t; index++) {
        let f = Qo(r, e + o * ((index + 0.5) / t - 0.5)),
          m = r.offset(ground, f, size * s * (0.78 + (index % 3) * 0.11)),
          _ = r.v().crossVectors(vector33, f),
          g = age - 0.026 * index
        Ko(n, ground, m, _, g, 0.043 * size, 0.38, 0.77)
        let b = M(g, 0.048, 0.17, 0.24, 0.69),
          w = r.offset(m, vector33, b * (0.51 + 0.19 * (index % 4)))
        ;(Bt(n, m, w, 0.13 * b, b, index),
          r.burst(m, g - 0.13, tint, 12, 4.7, {
            axis: vector33,
            spread: 0.73,
            gravity: 8.67,
            life: 0.57,
            seed: index * 41,
          }))
      }
    }
  })
}
/** @param {number} t @param {number} o @param {number} s */
function Ie(t, o, s) {
  return f1(0.64, (e) => {
    let { fx: n, point, age, last, wind, socket, side, index } = e
    if (
      (oe(e, -0.71, 0.91, 0.21, 0.067),
      Ko(e, n.offset(n.current[socket], vector33, 0.83), n.current[socket], side, age + wind, 0.018, 0.19, wind),
      !!last)
    )
      for (let index2 = 0; index2 < t; index2++) {
        let u = Qo(n, (index2 * TAU) / t + 0.71 * index),
          f = n.offset(point, u, (o * index2) / t)
        ;((f.y = Math.max(0.116, point.y - index2 * 0.49)), d1(e, f, age - 0.129 * index2, s, o * 0.81, index2 % 2 ? -1 : 1))
      }
  })
}
/** @param {number} t @param {number} o @param {number} s */
function Ce(t, o, s) {
  return f1(t * 0.47, (e) => {
    let { fx: n, last, point, age, frame, forward, hand, side, size, index } = e
    oe(e, -0.44, 0.81, 0.25, 0.067)
    for (let index2 = 0; index2 < (last ? s : 1); index2++) {
      let m = index2 % 2 ? -hand : hand,
        _ = age - index2 * 0.079,
        g = M(_, -0.26, -0.095, 0.072, 0.41)
      if (!g) continue
      let b = n.offset(frame.root, side, m * (0.82 + 0.23 * index2))
      b.y += 1.13 + 0.36 * Math.sin(index + index2)
      let w = n
          .offset(forward, vector33, t * 0.32)
          .addScaledVector(side, -m * 0.26)
          .normalize(),
        y = n
          .v()
          .lerpVectors(b, point, k(_, -0.24, 0))
          .addScaledVector(w, o * easeOutCubic(_ / 0.51))
      Lc(e, y, w, g * size * 0.61, g, m)
    }
  })
}
/** @param {number} t @param {number} o @param {number} s */
function ds(t, o, s) {
  return f1(0.41, (e) => {
    let { fx: n, age, last, point, size, index, power, tint } = e
    if ((oe(e, -0.82, o * 0.62, 0.29, 0.078), !!last))
      for (let index2 = 0; index2 < t; index2++) {
        let u = Qo(n, (TAU * index2) / t + index),
          f = n.v().crossVectors(vector33, u).multiplyScalar(0.96),
          m = n.offset(point, u, o * size)
        m.y = Math.max(0.19, point.y + s * (index2 % 2 ? 0.51 : 1))
        let _ = age - 0.026 * index2,
          g = M(_, 0.12, 0.29, 0.37, 0.81) * power
        ;(Gt(e, point, m, f, 0.53, _, 0.69, 0.37), n.veil.flare(m, 0.47, 0.39, tint, g * 0.69, T.mist, index2))
      }
  })
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function tr(t, o) {
  return (s) => {
    oe(s, t, 1.23, 0.26, 0.12)
    let { fx: e, age, frame, side, point } = s
    for (let l of [-1, 1]) {
      let i = e.offset(frame.root, side, l * 1.18).addScaledVector(vector33, o),
        d = l < 0 ? e.current.tip : e.current.shield
      ;(Gt(s, i, d, side, 0.86, age + 0.41, 0.61, 0.24), Gt(s, point, i, frame.forward, 0.57, age, 0.83, 0.31))
    }
  }
}
/** @param {Wm.Melee} t */
function Hd(t) {
  oe(t, t.hand * 0.38, t.last ? 1.44 : 0.63, 0.34, 0.071)
}
/** @param {Wm.Melee} t */
function Bd(t) {
  let { fx: o, age, point } = t,
    n = k(age, -0.24, 0.084),
    to2 = k(age, 0.24, 0.68),
    c = M(age, -0.37, -0.03, 0.31, 0.67),
    a = o.v().subVectors(o.light.eye, point).normalize()
  for (let l of [-1, 1]) {
    let from = l < 0 ? o.current.tip : o.current.shield,
      d = o
        .offset(point, o.light.right, l * (1.34 - 0.25 * n))
        .addScaledVector(vector33, n * 0.51)
        .lerp(from, to2),
      p = o
        .offset(a, o.light.right, -0.33 * l)
        .addScaledVector(vector33, 0.69)
        .normalize()
    ;(Lc(t, d, p, (1.17 - 0.85 * to2) * c, c, l), Gt(t, d, from, o.light.right, l * 0.67, age - 0.09, 0.56, 0.29))
  }
}
/** @param {Wm.Melee} t */
function Gd(t) {
  let { fx: o, age, ground, accent, power } = t,
    right = o.light.right
  for (let a of [-1, 1]) {
    let l = o.offset(ground, right, a * 0.46),
      i = o.offset(right, vector33, -0.38).multiplyScalar(a * 0.77),
      d = o.offset(l, vector33, 3.19).addScaledVector(right, a * 0.64)
    ;(Ko(t, l, d, right, age + 0.081, 0.073, a * 0.51, 0.73), Gt(t, l, d, i, 0.67, age + 0.24, 0.73, 0.34))
    for (let index = 0; index < 4; index++) {
      let h = age - 0.053 * index,
        u = M(h, -0.32, -0.011, 0.17, 0.56),
        f = o.offset(l, vector33, 0.32 + 2.56 * k(h, -0.29, 0.38)).addScaledVector(right, a * (0.41 + index * 0.24)),
        m = o.offset(f, vector33, -0.74).addScaledVector(right, -a * 0.23)
      ;(Bt(t, m, f, 0.104, u, age * 3 + index), o.glint(f, 0.14, accent, power * u))
    }
  }
}
/** @param {Wm.Melee} t */
function Ud(t) {
  let { fx: o, age, point, power, accent } = t,
    right = o.light.right,
    a = M(age, -0.41, -0.072, 0.57, 1.18),
    l = k(age, -0.26, 0.09) - 0.73 * k(age, 0.53, 1.12),
    i = o.v().subVectors(point, o.light.eye).normalize(),
    d = o.offset(point, vector33, 0.62 + 0.61 * l).addScaledVector(i, 0.86)
  for (let p of [-1, 1]) {
    let h = o.offset(d, right, p * 0.24),
      u = o.offset(h, right, p * 0.33).addScaledVector(vector33, 0.146)
    ;(o.line(h, u, 0.058, accent, a * power * 1.53),
      Bt(t, u, o.offset(u, right, p * 0.44).addScaledVector(vector33, 0.53), 0.16, a, p))
    let f = o.offset(h, right, p * 0.19).addScaledVector(vector33, -0.24)
    Bt(t, f, o.offset(f, vector33, -0.51), 0.083, a)
    for (let index = 0; index < 7; index++) {
      let _ = -0.89 + index * 0.48,
        g = 0.56 + l * (1.04 + 0.18 * Math.sin(7 * age + index))
      Zt(
        t,
        a,
        0.49,
        (b, w, y) => {
          let angle = _ + 0.57 * Math.sin(y * 3 + age * 2),
            S = 0.31 + y * g
          ;(b
            .copy(d)
            .addScaledVector(right, p * (0.41 + S * Math.cos(angle) * 0.72))
            .addScaledVector(vector33, S * Math.sin(angle) - 0.59 * y)
            .addScaledVector(i, -0.31 * y),
            w
              .copy(right)
              .multiplyScalar(p * Math.sin(angle))
              .addScaledVector(vector33, -Math.cos(angle)))
        },
        26,
      )
    }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function it(t, o, s = 0) {
  return (e) => {
    let { fx: n, age, forward, size, point, hand, phase, tint, power } = e,
      u = M(age, -0.091, 0.022, 0.101, 0.46)
    if (!u) return
    let f = n.offset(forward, vector33, s).normalize(),
      m = n.offset(point, f, -0.38 * size),
      _ = (0.43 + phase * t) * size,
      g = n.offset(m, f, _),
      b = (0.084 + phase * 0.29) * size
    for (let w of [-1, 1]) {
      let y = (w * Math.PI) / 2 - hand * phase * o
      Ft(e, m, f, u, y, hand * o, _, b * 0.29, b, 0.178 * size)
    }
    ;(n.light.line(m, g, 0.074 * size, tint, 0.79 * u * power), n.glint(g, size * 0.118, tint, u * power))
  }
}
/** @param {number} angle @param {number} o @returns {Wm.DrawMelee} */
function nt(angle, o, s = !1) {
  return (e) => {
    let { fx: n, side, point, forward, size, age, hand, phase, tint, power } = e,
      f = n.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(vector33, Math.sin(angle)),
      m = n.v().crossVectors(forward, f),
      _ = s ? -hand : hand,
      g = (0.24 + phase) * o * size
    for (let index = 0; index < 2; index++) {
      let w = age - index * 0.041,
        y = M(w, -0.08, 0.036, 0.107, 0.455),
        V = easeOutCubic((w + 0.09) / 0.31) * 0.68,
        S = n.v().copy(point)
      ;(Zt(e, y, (0.24 - 0.121 * index) * size, (L, Z, Q) => {
        let angle2 = (Q - 0.61) * 2.71 + V
        ;(L.copy(point)
          .addScaledVector(f, _ * g * Math.sin(angle2))
          .addScaledVector(forward, g * (Math.cos(angle2) - 0.81 + phase * 0.21))
          .addScaledVector(m, size * (0.19 * index + 0.145 * Math.sin(Q * Math.PI))),
          Z.copy(forward).multiplyScalar(-1).addScaledVector(m, -0.85),
          Q === 1 && S.copy(L))
      }),
        y && n.veil.flare(S, 0.27 * size, 0.21 * size, tint, y * power * 0.6, T.mist, index))
    }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function ft(t, o, s = 0) {
  return (e) => {
    let { fx: n, age, forward, side, size, point, phase, hand } = e,
      h = M(age, -0.17, -0.016, 0.129, 0.59)
    if (!h) return
    let u = n.offset(forward, vector33, s).normalize(),
      f = n.v().crossVectors(u, side),
      m = n.offset(point, u, phase * 0.62 * size),
      _ = o * size * (0.27 + 0.42 * k(age, 0, -0.18) + 0.89 * phase)
    for (let g = 0; g < t; g += n.reduced ? 2 : 1) {
      let b = (g * TAU) / t + hand * (phase * 0.73 + age)
      Zt(
        e,
        h,
        0.173 * size,
        (w, y, V) => {
          let angle = b + ((V - 0.5) * TAU) / t,
            sine = Math.sin(Math.PI * V)
          ;(y.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(f, Math.sin(angle)),
            w
              .copy(m)
              .addScaledVector(y, _ * (0.28 + sine ** 2 * 0.74))
              .addScaledVector(u, 0.32 * size * sine),
            y.multiplyScalar(-1).addScaledVector(u, -0.82))
        },
        17,
      )
    }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawMelee} */
function Mo(t, o) {
  return (s) => {
    let { fx: e, age, point, size, phase, hand, ground, tint, power } = s,
      h = M(age, -0.103, 0.034, 0.13, 0.57),
      u = e.offset(point, vector33, -Math.min(0.62 * size, point.y - 0.04)),
      f = (t * phase + 0.34) * size
    for (let index = 0; index < 3; index++) {
      let _ = (index * TAU) / 3 + hand * phase * 3.17
      Ft(s, u, vector33, h, _, o, f, size * 0.12, size * (0.25 + phase * 0.41), size * 0.21)
    }
    e.wave(ground, age, 0.94 * size, 0.36, tint, power)
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function uo(t, o, s) {
  return (e) => {
    let { fx: n, age, ground, forward, size, tint, accent, power } = e
    for (let index = 0; index < t; index++) {
      let u = age - index * 0.085,
        f = M(u, 0, 0.057, 0.152, 0.57)
      if (!f) continue
      let m = o * (0.77 + index * 0.15) * size * easeOutCubic(u / 0.49),
        _ = n.offset(ground, forward, s * index * size),
        g = n.offset(_, vector33, 0.18 * size * k(u, 0.44, 0.07))
      ;(Ft(e, g, vector33, f, index * 1.17 - u * 5, 5.94, 0.12, 0.41 * m, m, 0.17 * size),
        n.wave(_, u, o * 1.16 * size, 0.47, index % 2 ? tint : accent, 0.64 * power),
        n.burst(_, u, accent, 12, 3 * size, {
          axis: vector33,
          spread: 0.73,
          gravity: 8,
          life: 0.54,
          seed: index * 47,
        }))
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawMelee} */
function Ae(t, o, s) {
  return (e) => {
    let { fx: n, age, forward, size, tint, power } = e,
      d = M(age, -0.43, -0.072, 0.26, 0.85)
    if (d)
      for (let p of [-1, 1]) {
        let h = p < 0 ? n.current.tip : n.current.shield,
          u = n.offset(forward, vector33, o).normalize(),
          f = n.offset(h, u, -s * 0.41)
        n.glint(h, 0.216 * size, tint, power * d * 0.74)
        for (let index = 0; index < t; index++) {
          let _ = (index * TAU) / t - p * age * 4
          Ft(e, f, u, d * 0.83, _, p * 4.12, s, 0.33 * size * d, 0.086, size * 0.113)
        }
      }
  }
}
var /** @type {Wm.RGB} */ ps = [1, 0.076, 0.012],
  /** @type {Wm.RGB} */
  ne = [1, 0.19, 0.023],
  /** @type {Wm.RGB} */
  qs = [0.91, 0.029, 0.146],
  /** @type {Wm.RGB} */
  re = [0.92, 0.279, 0.045],
  /** @type {Wm.RGB} */
  Re = [0.51, 0.1, 0.92],
  /** @type {Wm.RGB} */
  ce = [1, 0.17, 0.124],
  /** @type {Wm.RGB} */
  m1 = [1, 0.74, 0.19],
  /** @type {Wm.RGB} */
  _1 = [1, 0.79, 0.61],
  /** @type {Wm.RGB} */
  g1 = [0.26, 0.83, 1],
  /** @type {Wm.RGB} */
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

// ── 拳套特殊连击与龙拳音效。
var /** @type {Wm.RGB} */ or = [1, 0.049, 0.013],
  /** @type {Wm.RGB} */
  Ps = [1, 0.245, 0.024],
  /** @type {Wm.RGB} */
  ae = [1, 0.59, 0.079],
  /** @type {Wm.RGB} */
  Zc = [1, 0.913, 0.54],
  /** @type {Wm.RGB} */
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
      let angle = (o * TAU) / sn
      return [Math.cos(angle), Math.sin(angle)]
    },
  )
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function Ed(t, o) {
  let { hits } = o,
    e = hits.map((hit, index) => o.impactPoint(t, index)),
    n = /** @type {number} */ (hits.at(-1)),
    forward = t.sample(n).forward,
    /** @type {Wm.Actor} */
actor = createActor(113, 'hero', 0, 0, Math.PI)
  return (
    (actor.tumbling = !0),
    /** @param {Wm.Preview} a @param {boolean} l */
    (a, l) => {
      let clock = a.clock,
        d = hits.findLastIndex((y) => y <= clock),
        position = e[Math.max(0, d)],
        position2 = e[d + 1] ?? position,
        u = position === position2 ? 0 : clampRef((clock - hits[d]) / (hits[d + 1] - hits[d])),
        fraction = u * (1.64 - 0.64 * u),
        m = clock - n,
        progress = clampRef(m / 0.536),
        time = clock - (hits[d] ?? hits[0]),
        b = l ? 0.34 : 1,
        w = b * (3.08 * easeOutCubic(progress) + 0.12 * M(time, 0, 0.074, 0.09, 0.23))
      ;((actor.x = lerp(position.x, position2.x, fraction) + forward.x * w),
        (actor.z = lerp(position.z, position2.z, fraction) + forward.z * w + 0.18),
        (actor.y =
          (lerp(position.y, position2.y, fraction) - 1.31) * (1 - progress * progress) +
          b * (0.26 * Math.sin(Math.PI * u) + 0.37 * Math.sin(Math.PI * progress))),
        (actor.opacity = 0.42 * M(clock, -0.11, 0.14, n + 0.36, a.clip.seconds)),
        (actor.flash = 0.53 * M(time, 0, 0.023, 0.049, 0.137)),
        d < 0
          ? setClip(actor, 'idle_combat', clock, !0)
          : setClip(actor, 'hit_combat_f', time, !1, -b * (0.36 * M(time, 0, 0.094, 0.13, 0.4) + 0.66 * progress)),
        (a.actors[1] = actor))
    }
  )
}
/** @param {number} t @param {Wm.Preview} o */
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
/** @param {Wm.Fx} t @param {number} o @param {(position: Wm.Vector, side: Wm.Vector, up: Wm.Vector, ratio: number, index: number) => number} s @param {Wm.RGB} e @param {number} n @param {number} r */
function Kd(t, o, s, e, n, r) {
  let c = t.v(),
    a = t.v(),
    l = t.v(),
    i = on.map(() => t.v()),
    d = on.map(() => t.v()),
    p = t.v(),
    h = t.v()
  for (let index = 0; index <= o; index++) {
    let f = index / o,
      m = s(c, a, l, f, index)
    p.subVectors(t.light.eye, c)
    for (let index2 = 0; index2 < sn; index2++) d[index2].copy(c).addScaledVector(a, on[index2][0]).addScaledVector(l, on[index2][1])
    if (index)
      for (let index3 = 0; index3 < sn; index3++) {
        let b = (index3 + 1) % sn
        if ((h.addVectors(d[index3], d[b]).addScaledVector(c, -2), h.dot(p) < 0)) continue
        let w = n * m * (0.74 + 0.34 * on[index3][1])
        t.veil.quad(i[index3], d[index3], d[b], i[b], e, w, r, (index - 1) / o, f, index3)
      }
    let _ = i
    ;((i = d), (d = _))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {number} c */
function js(t, o, s, e, n, r, c) {
  let a = t.v().lerpVectors(o, s, 0.29),
    l = t.offset(a, e, n),
    i = t.offset(a, e, -n * 0.64)
  ;(t.veil.quad(o, l, s, i, r, c, T.gilt, 0, 1),
    t.line(l, s, n * 0.17, ae, c * 1.32),
    t.line(o, s, n * 0.24, r, c * 0.77))
}
/** @param {Wm.Finale} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function r5(t, o, s, e, n, r) {
  let { fx: c, age, power } = t,
    i = c.v().crossVectors(vector33, s).normalize(),
    d = c.v().crossVectors(s, i),
    p = n * power,
    h = /** @param {number} b @param {number} w @param {number} y */ (b, w, y) =>
      c
        .offset(o, s, b * e)
        .addScaledVector(i, w * e)
        .addScaledVector(d, y * e),
    u = h(-0.04, 0, -0.282 - 0.17 * r),
    f = c.offset(s, d, -0.55 * r).normalize(),
    m = c.v().crossVectors(f, i).normalize()
  /** @param {Wm.Vector} b @param {Wm.Vector} w @param {Wm.Vector} y @param {readonly (readonly number[])[]} V @param {Wm.RGB} S */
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
      Z = h(-1.34, b * 0.67, 0.82 + 0.068 * Math.sin(5 * age))
    ;(js(c, h(-0.24, b * 0.252, 0.24), L, d, 0.157 * e, ae, p),
      js(c, h(-0.53, b * 0.46, 0.503), Z, d, 0.091 * e, ae, p),
      js(c, L, h(-0.82, b * 0.5, 0.96), s, 0.055 * e, ae, p))
    for (let index = 0; index < 5; index++) {
      let F = 0.53 - index * 0.221 + 0.075 * Math.sin(age * 8 + index),
        H = h(-1.13 - 0.28 * Math.sin(0.94 * index), b * (0.55 + 0.09 * Math.cos(index)), F),
        G = h(-0.189, b * 0.32, 0.153 - index * 0.101)
      js(c, G, H, d, (0.178 - index * 0.016) * e, index % 2 ? Ps : or, p)
    }
    if (!y) continue
    let Q = h(0.561, b * 0.177, -0.068),
      j = h(0.432, b * 0.203, -0.29 - 0.105 * r)
    js(c, Q, j, s, 0.057 * e, Zc, p)
    for (let index2 = 0; index2 < 3; index2++) {
      let F = 0.356 - 0.147 * index2
      js(
        c,
        h(F, b * (0.18 + 0.033 * index2), -0.12),
        h(F - 0.05, b * (0.18 + 0.03 * index2), -0.27),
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
          let angle = H * 7.7 - 4.97 * age
          ;(A.copy(P)
            .addScaledVector(s, e * (Math.sin(H * 4.91) * 0.22 - 1.93 * H))
            .addScaledVector(i, b * e * (0.69 * Math.sin(H * 2.63) + 0.18 * H))
            .addScaledVector(d, e * (0.28 * Math.sin(angle) - 0.47) * Math.sin(H * Math.PI) + 0.25 * H),
            F.copy(d))
        },
        26,
      ))
  }
}
/** @param {Wm.Finale} t @param {number} o @param {number} s */
function c5(t, o, s) {
  let { fx: e, point, age, power, frame } = t,
    l = k(age, -0.66, -0.048),
    fraction = easeOutCubic(age / 0.61),
    d = 0.48 + 0.26 * k(e.t, 0.11, 1.39) + 0.24 * l + 0.26 * fraction,
    position = e.offset(point, frame.forward, 0.47 + 2.97 * fraction)
  ;((position.x += 1.19), (position.y += 0.48 - 0.57 * fraction))
  let h = 1.05 + s * 0.14,
    u = e.t * 4.56 + 2.16,
    position2 = e.v(),
    position3 = e.v()
  /** @param {Wm.Vector} Q @param {number} j */
  function _(Q, j) {
    let angle = u - j * 7.96,
      A = h * (1 - 0.42 * j)
    return (
      position3.copy(e.current.root),
      (position3.x += A * Math.cos(angle)),
      (position3.y += 1.72 + 0.72 * A * Math.sin(angle) - 0.37 * (1 - Math.cos(angle)) * Math.sin(j * Math.PI)),
      (position3.z += 1.38 - j * 4.96),
      position2.copy(position).addScaledVector(frame.forward, -(5.88 + fraction * 1.46) * j),
      (position2.y += 0.69 * Math.sin(j * 8.9 - fraction * 1.31) - j * 1.56 + 0.56 * fraction),
      (position2.x += 0.64 * Math.sin(j * 7.9 + 0.12)),
      Q.lerpVectors(position3, position2, l)
    )
  }
  let g = _(e.v(), 0),
    b = e
      .v()
      .subVectors(g, _(e.v(), 0.018))
      .normalize()
      .lerp(frame.forward, 0.74 + 0.19 * l)
      .normalize(),
    w = e.v(),
    y = e.v(),
    V = e.v(),
    S = e.reduced ? 26 : 50,
    L = k(age, -0.2, 0.12)
  Kd(
    e,
    S,
    (position4, j, P, A, F) => {
      let H = 1 - A
      ;(_(position4, H),
        w.subVectors(_(y, H - 0.008), _(V, H + 0.008)).normalize(),
        j.crossVectors(vector33, w).normalize(),
        P.crossVectors(w, j).normalize())
      let G = d * (0.011 + 0.31 * Math.sqrt(A)) * (0.93 + 0.069 * Math.cos(27 * A - e.t * 8))
      if (F % 3 === 1 && A > 0.07 && A < 0.94) {
        let rt = e.offset(position4, P, G * 0.77),
          Pt = e.offset(position4, P, G * (1.89 + 0.26 * s)).addScaledVector(w, -0.47 * d)
        js(e, rt, Pt, w, G * 0.36, Ps, o * power)
      }
      ;(j.multiplyScalar(G), P.multiplyScalar(G))
      let J = k(position4.x, -0.19, -0.68) * k(Math.abs(position4.z - e.current.root.z), 0.8, 0.22)
      return k(A, 0, 0.24) * (0.71 + 0.39 * s + 0.32 * L) * (1 - 0.82 * J)
    },
    or,
    power * o,
    T.scales,
  )
  for (let Q of [-1, 1])
    Zt(
      t,
      o * 0.72,
      0.15 * d,
      (j, P, A) => {
        let angle = 0.31 * e.t + A * 6.31
        ;(P.set(Q * Math.cos(angle), Q * Math.sin(angle), 0),
          _(j, 0.066 + (1 - A) * 0.94).addScaledVector(P, d * (0.41 + 0.073 * Math.sin(A * 16))),
          P.multiplyScalar(-1))
      },
      40,
    )
  let Z = 0.23 + 0.53 * s + 0.69 * M(age, -0.48, -0.15, 0.047, 0.29)
  ;(r5(t, g, b, d, o, Z), e.illuminate(g, Ps, o * power * (1.47 + s * 1.86)))
}
/** @param {Wm.Finale} t */
function a5(t) {
  let { fx: o, point, frame, ground, age, power } = t,
    a = M(age, -0.26, 0.01, 0.15, 0.63)
  if (!a) return
  let fraction = easeOutCubic(age / 0.63),
    i = o.offset(point, frame.forward, 1.26 * fraction),
    d = 0.47 + 1.34 * fraction
  for (let index = 0; index < 3; index++) Ft(t, i, frame.forward, a, (index * TAU) / 3 + age * 4.3, 3.27, -0.82, d * 0.56, d, 0.25)
  if (age <= 0) return
  let forward = frame.forward
  for (let index2 = 0; index2 < 3; index2++) {
    let u = age - index2 * 0.086
    if (u <= 0) break
    let f = o.offset(ground, forward, 1.35 * index2),
      m = o.offset(point, forward, 1.35 * index2),
      _ = (0.51 + 1.37 * easeOutCubic(u / 0.41)) * (1 + index2 * 0.11),
      g = o.v(1, 0, 0.39 + 0.15 * index2).normalize()
    ;(o.veil.plane(m, g, vector33, _, _, index2 === 1 ? ae : Ps, k(u, 0.47, 0) * power * 0.74, T.surge, u),
      o.wave(f, u, 1.73 + index2 * 0.45, 0.52, Ps, power * 0.94),
      o.mist(f, u, 1.16, or, 5),
      o.burst(f, u, ae, 24, 6.6, {
        axis: forward,
        lift: 1.42,
        seed: 713 + index2 * 57,
        life: 0.58,
      }))
  }
  ;(o.burst(point, age, Ps, 73, 12.25, {
    axis: forward,
    spread: 0.81,
    gravity: 3.76,
    life: 0.62,
  }),
    o.burst(point, age, Zc, 48, 16.35, {
      axis: forward,
      spread: 0.45,
      gravity: 3.37,
      life: 0.56,
    }))
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
function Jd(t, o, s) {
  let e = M(t.t, 0.04, 0.35, 2.18, 2.5)
  if (!e) return
  let n = Yo(t, s),
    r = 0
  for (let index = 0; index < s.hits.length; index++) {
    let a = t.t - s.hits[index]
    r += M(a, -0.176, 0.016, 0.037, 0.28)
  }
  ;(c5(n, e, r), a5(n))
}
var Xd = {
  name: '/app/motions/audio/dragon-rush.mp3',
  offset: 0,
  sync: !0,
}
/** @param {Wm.Motion} skill */
function $d({ hits }) {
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
      at: /** @type {number} */ (hits.at(-1)) - 0.66,
      level: 0.85,
      rate: 1,
      pan: 0,
      gate: 1.2,
    },
  ]
}

// ── 拳套图标、音色与基础技能表。顺序同时决定技能的 order。
/** @type {Wm.Catalog['details']} */
var fistSkillInfo = fistSkillInfoData
/** @param {readonly number[]} t */
function st(t) {
  let o = ''
  for (let s = 0; s < t.length; s += 6) {
    let [e, n, r, c, a, l] = t.slice(s, s + 6),
      magnitude = Math.hypot(a - e, l - n),
      d = Math.round((14 * (n - l)) / magnitude),
      p = Math.round((14 * (a - e)) / magnitude)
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
/** @type {Wm.IconTable} */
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
  /** @type {Wm.Kit & Wm.Camera & Wm.Palette} */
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
/** @param {number} turn */
function Fe(turn) {
  let { pitch, distance, lead } = en
  return {
    turn,
    pitch,
    distance,
    lead,
  }
}
/** @type {Wm.Motion[]} */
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

export { en, Jo, _o, h1, Yo, tn, N1, Qs, zc, Nn, Qc, qc, Bt, Zt, qe, Qo, Gt, Ko, d1, Ft, B, K, Zo, xs, l1, xd }
