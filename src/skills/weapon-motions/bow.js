// 长弓入口。通过片段名关联箭矢轨迹、说明、图标和声音。
// 笔触循环从 0 开始存顶点，index 非零时才读取上一段，结束后保留末端顶点。
import { defineGetters } from '../../core/exports.ts'
import { q as TAU, easeOutCubic, clamp as clampRef, createActor, setClip } from '../../animation/idle.ts'
import { c as T, g as vector322, f as vector33, e as M, d as k, h as I } from '../../effects/brush-strokes.js'
import { Oe } from './effects.js'
import { D, O, St, ct } from './projectile.js'
import { yt } from './shield.js'
import { Ut } from './choreography.js'

/** @import * as Wm from './contracts.ts' */
// 由下一行 defineGetters 一次性注册各延迟属性。
var Dp = /** @type {Wm.IllustratedCatalog} */ ({})
defineGetters(Dp, {
  details: () => bl,
  icons: () => wl,
  skills: () => Fp,
  voice: () => Ap,
})

// ── 长弓弹道、瞄准及逐箭特效。Ro 选取接触点，gt 绘制锥形光束。
/** @type {(fx: Wm.Fx, skill: Wm.AimedMotion, source: string, index?: number) => Wm.Vector} */
function Ro(t, o, s, e = o.hits.length - 1) {
  return Oe(t, t.at(o.hits[e]), s, e, o)
}
/** @type {(fx: Wm.Fx, start: Wm.Vector, end: Wm.Vector, radius: number, sides: number, angle: number, tint: Wm.RGB, accent: Wm.RGB, power: number, center?: number) => void} */
function gt(t, o, s, e, n, r, c, a, l, i = 0.39) {
  if (l < 0.002) return
  let d = t.v().subVectors(s, o).normalize(),
    p = t.v().lerpVectors(o, s, i),
    h = D(t, d, r, e),
    u = t.v().crossVectors(d, h),
    f = t.v(),
    m = t.v()
  f.copy(p).add(h)
  for (let index = 1; index <= n; index++) {
    let angle = (index * TAU) / n
    m.copy(p).addScaledVector(h, Math.cos(angle)).addScaledVector(u, Math.sin(angle))
    let b = l * (0.19 + 0.47 * (0.5 + 0.5 * Math.sin(r + angle)))
    ;(t.veil.quad(o, f, m, o, c, b, T.silk, 0, 1),
      t.veil.quad(f, s, s, m, c, b, T.silk, 0, 1),
      t.line(f, m, 0.011, c, l),
      t.light.line(f, s, 0.013, index % 2 ? c : a, l * 1.77),
      t.line(o, f, 0.007, a, b * 1.45))
    let w = f
    ;((f = m), (m = w))
  }
  t.light.line(o, s, e * 0.85, c, l * 0.46)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} angle */
function jt(t, o, s, angle) {
  return t.v().copy(o).multiplyScalar(Math.cos(angle)).addScaledVector(s, Math.sin(angle))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {number} c */
function Lt(t, o, s, e, n, r, c, a = 0.8) {
  if (c < 0.005) return
  let l,
    i,
    d = t.reduced ? 6 : 16
  for (let index = 0; index <= d; index++) {
    let h = index / d,
      u = Math.sin(Math.PI * h) * n,
      f = t
        .v()
        .lerpVectors(o, s, h)
        .addScaledVector(e, a * u),
      m = t.offset(f, e, -u * (1.45 - 0.6 * h))
    ;(index &&
      (t.veil.quad(/** @type {Wm.Vector} */ (i), m, f, /** @type {Wm.Vector} */ (l), r, c, T.silk, (index - 1) / d, h),
      t.line(/** @type {Wm.Vector} */ (l), f, 0.009 + 0.037 * Math.abs(u), r, c * Math.sin((Math.PI * (index - 0.5)) / d))),
      (l = f),
      (i = m))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r @param {number} c */
function be(t, o, s, e, n, r, c) {
  let a = t
      .v()
      .crossVectors(s, Math.abs(s.y) > 0.98 ? vector322 : vector33)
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
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r */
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r @param {Wm.RGB} c @param {Wm.RGB} a */
function Rt(t, o, s, e, n, r, c, a, l = 0, i = 0, d = 0, p = 0) {
  let h = 0.21 + 0.07 * r
  if (e <= -n || e >= Math.max(h, p)) return
  let u = t.v().subVectors(s, o),
    f = 1 + 0.58 * k(u.lengthSq(), 16, 81)
  u.normalize()
  let m = t
      .v()
      .crossVectors(u, Math.abs(u.y) > 0.98 ? vector322 : vector33)
      .normalize(),
    _ = t.v().crossVectors(m, u),
    g = clampRef(1 + e / n),
    b = clampRef(1 + (e - h) / n),
    w = M(e, -n, -0.72 * n, 0, h),
    y = t.reduced ? 8 : 24 + Math.ceil(28 * Math.abs(d)),
    V,
    S,
    L = t.v().subVectors(t.light.eye, o).cross(u).normalize()
  for (let index = 0; w && index <= y; index++) {
    let Q = index / y,
      j = b + (g - b) * Q,
      P = 4 * j * (1 - j),
      angle = j * TAU * d,
      F = (l * Math.cos(angle) - i * Math.sin(angle)) * P,
      H = (i * Math.cos(angle) + l * Math.sin(angle)) * P,
      G = t.v().lerpVectors(o, s, j).addScaledVector(m, F).addScaledVector(_, H),
      J = (0.035 + 0.15 * Q) * f * r * Math.sin(Math.PI * Q),
      rt = t.offset(G, L, J)
    ;(index &&
      w &&
      (t.veil.quad(/** @type {Wm.Vector} */ (S), rt, G, /** @type {Wm.Vector} */ (V), c, w * 1.24, T.silk, (index - 1) / y, Q),
      t.line(/** @type {Wm.Vector} */ (V), G, (0.008 + 0.014 * Q) * f * r, a, w * Q * 1.88)),
      (V = G),
      (S = rt))
  }
  if ((w && t.glint(/** @type {Wm.Vector} */ (V), 0.16 * r, a, w * (e < 0 ? 1.15 : 0.45)), e < 0 || e < p)) {
    let Z = TAU * d,
      cosine = Math.cos(Z * g),
      sine = Math.sin(Z * g),
      P = l * cosine - i * sine,
      A = i * cosine + l * sine,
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
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r @param {Wm.Vector} axis @param {number} seed */
function to(t, o, s, e, n, r, axis, seed) {
  if (s < 0 || s >= 0.83) return
  ;(t.flash(o, s, e, r),
    t.burst(o, s, n, Math.ceil(38 * e), 6 * e, {
      axis,
      spread: 1.16,
      seed,
      size: e,
      gravity: 3.8,
      life: 0.8,
    }),
    t.burst(o, s, r, 15, 5 * e, {
      spread: 0.82,
      seed: seed + 59,
      life: 0.57,
    }))
  let l = t.floor(o)
  ;(t.wave(l, s, e * 1.52, 0.64, n, (0.25 + 0.82 * k(o.y, 1.1, 0)) * e),
    t.reduced || t.mist(l, s * 1.5, e * 0.72, n, 6))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e @param {Wm.RGB} n @param {number} r @param {number} c */
function cs(t, o, s, e, n, r, c) {
  if (!(t.reduced || s <= 0 || s > 1.12))
    for (let index = 0; index < r; index++) {
      let l = c + index * 7,
        progress = s / (0.68 + 0.43 * I(l + 1)),
        d = M(progress, 0, 0.15, 0.41, 1)
      if (!d) continue
      let angle = index * 2.4 + progress,
        h = e * (0.35 + I(l + 2)) * easeOutCubic(progress),
        u = t.v(h * Math.sin(angle), e * (easeOutCubic(progress) * (0.28 + I(l)) - progress * progress), h * Math.cos(angle)).add(o),
        f = t.v(Math.cos(angle), Math.sin(8 * progress + l), -Math.sin(angle)),
        m = t.offset(u, f, 0.19 * e).addScaledVector(vector33, Math.cos(progress * 9 + l) * e * 0.16)
      Lt(t, u, m, vector33, e * 0.064, n, d * 1.5)
    }
}
/** @param {Wm.Fx} t @param {Wm.AimedMotion} o */
function we(t, o, s = o.hits.length - 1) {
  return Oe(t, t.at(o.hits[s]), 'bow', s, o)
}
/** @param {Wm.Vector} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {boolean} n */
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
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function Wr(t, o) {
  let s = o.style === 'volley',
    { contacts, hits } = o,
    r = hits.length - 1,
    c = o.impactPoint(t, r),
    a = t.sample(hits[r]),
    l = a.forward.clone().crossVectors(vector33, a.forward).normalize(),
    i = U1.map((lane, index) => {
      let place = An(c.clone(), l, a.forward, lane, s),
        dir = place.clone().sub(a.root).setY(0).normalize(),
        /** @type {Wm.Actor} */
actor = createActor(117 + index, 'hero', place.x, place.z, Math.atan2(-dir.x, -dir.z)),
        m = contacts[r] + Math.abs(lane) * (s ? 0.056 : 0.065),
        seed = contacts[index] + (index ? e1 : 0)
      return {
        lane,
        place,
        dir,
        enemy: actor,
        at: m,
        seed,
      }
    })
  return /** @param {Wm.Preview} d @param {boolean} p */ (d, p) => {
    let clock = d.clock,
      u = p ? 0.37 : 1,
      seconds = d.clip.seconds
    for (let index = 0; index < i.length; index++) {
      let { lane, place, dir, enemy, at: y, seed } = i[index],
        S = clock - y,
        L = clock - seed,
        Z = S < 0 && !s ? L : S
      if (!lane && S < 0) {
        Z = clock - contacts[0]
        for (let index2 = 1; index2 < r && clock >= contacts[index2]; index2++) Z = clock - contacts[index2]
      }
      enemy.impactTime = clock - Z
      let progress = clampRef(S / 0.44),
        j = s ? 0 : 0.129 * M(L, 0, 0.09, 0.12, 0.36),
        P = s ? 0.59 * easeOutCubic(progress) : 0.105 * Math.sin(Math.PI * progress),
        A = u * (P + j)
      ;((enemy.x = place.x + dir.x * A + (s ? lane * 0.143 * easeOutCubic(progress) * u : 0)),
        (enemy.y = u * (s ? 0.47 : 0.083) * 4 * progress * (1 - progress)),
        (enemy.z = place.z + dir.z * A),
        (enemy.opacity = 0.39 * M(clock, 0, 0.32, seconds - 0.27, seconds)),
        (enemy.flash = 0.43 * M(Z, 0, 0.028, 0.047, 0.151)),
        Z < 0
          ? setClip(enemy, 'idle_combat', clock, !0)
          : setClip(enemy, 'hit_combat_f', s || S >= 0 ? Z : 0.2 * k(Z, 0, 0.21)),
        (d.actors[index + 1] = enemy))
    }
  }
}
/** @returns {Wm.Spawn} @param {{spacing?: number, delay?: number, skew?: number, depth?: number, lift: number, push: number}} options */
function O1({ spacing = 0, delay = 0, skew = 0, depth = 0, lift, push }) {
  return (c, a) => {
    let l = c.sample(a.hits[0]),
      i = a.impactPoint(c, 0),
      d = l.forward.clone().crossVectors(vector33, l.forward).normalize(),
      p = i.clone().sub(l.tip).normalize(),
      h = (depth ? [0, 1] : U1).map((u, index) => {
        let place = i
            .clone()
            .addScaledVector(d, u * spacing)
            .addScaledVector(p, u * depth),
          dir = place.clone().sub(l.root).setY(0).normalize(),
          /** @type {Wm.Actor} */
actor = createActor(117 + index, 'hero', place.x, place.z, Math.atan2(-dir.x, -dir.z)),
          hit = a.contacts[0] + Math.abs(u) * delay + skew * u
        return {
          place,
          dir,
          enemy: actor,
          hit,
        }
      })
    return (u, f) => {
      let clock = u.clock,
        _ = (f ? 0.31 : 1) * (0.52 + 0.48 * (u.charge ?? 1))
      for (let index = 0; index < h.length; index++) {
        let { place, dir, enemy, hit } = h[index],
          time = clock - hit,
          progress = clampRef(time / (0.24 + lift * 0.59)),
          Z = easeOutCubic(progress) * push * _
        ;((enemy.x = place.x + Z * dir.x),
          (enemy.z = place.z + Z * dir.z),
          (enemy.y = 4 * progress * (1 - progress) * lift * _),
          (enemy.impactTime = hit),
          (enemy.opacity = 0.34 * M(time, -0.98, -0.48, 0.53, 0.83)),
          (enemy.flash = 0.43 * M(time, 0, 0.022, 0.061, 0.165)),
          time < 0 ? setClip(enemy, 'idle_combat', clock, !0) : setClip(enemy, 'hit_combat_f', time),
          (u.actors[index + 1] = enemy))
      }
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Ti(t, { frame, point, side, tint, accent, time, age }) {
  let l = M(time, -0.47, -0.16, -0.01, 0.17)
  for (let i of [-1, 1]) {
    if (l) {
      let f = t.offset(t.current.tip, side, i * l * 0.98).addScaledVector(vector33, 0.28)
      O(t, t.current.base, f, t.offset(t.v(), frame.forward, 0.68 * l), 0.086, accent, l)
    }
    let d = M(age, 0.035, 0.12, 0.23, 0.79)
    if (!d) continue
    let p = t.offset(point, side, i * 1.48).addScaledVector(vector33, -0.68),
      h = t.v().lerpVectors(point, p, 0.5)
    h.y += 0.28 * Math.sin(age * 8)
    let u = t.v().lerpVectors(point, p, easeOutCubic((age - 0.035) / 0.31))
    ;(O(t, point, u, t.v(0, 0.28 * d, 0), 0.13, tint, d),
      Lt(t, h, t.offset(h, frame.forward, easeOutCubic(age / 0.46) * 1.28), vector33, 0.18, accent, d))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Ii(t, { frame, point, side, tint, accent, time, age }) {
  let l = M(time, -0.37, -0.11, 0.13, 0.32)
  if (l)
    for (let index = 0; index < 6; index++) {
      let d = jt(t, side, frame.forward, (index * TAU) / 6 + time * 3),
        p = t.offset(t.floor(t.current.root), d, 0.7)
      O(t, p, t.current.tip, t.offset(t.v(), d, 0.39), 0.074, tint, l)
    }
  for (let index2 = -1; index2 <= 1; index2++) {
    let d = age - 0.076 * Math.abs(index2) - 0.026 * index2,
      p = t.offset(point, side, index2 * 0.87),
      h = M(d, 0.062, 0.23, 0.46, 0.97)
    if (h)
      for (let u of [-1, 1]) {
        let f = t.offset(p, frame.forward, u * easeOutCubic(d / 0.49) * 1.27),
          m = t.offset(f, vector33, 0.82 * h).addScaledVector(side, 0.41 * index2)
        ;(gt(t, f, m, 0.108 * h, 5, index2 + u, tint, accent, h), O(t, p, f, t.offset(t.v(), side, 0.27), 0.076, tint, h))
      }
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Ci(t, { frame, point, side, tint, accent, time, age, size }) {
  let axis = t.v().subVectors(point, frame.tip).normalize(),
    d = M(time, -0.49, -0.13, 0, 0.11),
    p = t.offset(point, axis, 1.29),
    h = age - 0.09
  ;(t.flash(p, h, size * 0.72, tint),
    t.burst(p, h, accent, 27, 4.7, {
      axis,
      life: 0.44,
    }))
  for (let index = 0; index < 8; index++) {
    let f = jt(t, side, vector33, (index * TAU) / 8 + 0.73)
    if (d) {
      let w = t.offset(t.current.base, f, 0.42 * size)
      O(t, w, t.current.tip, t.offset(t.v(), f, 0.18), 0.043, tint, d)
    }
    let m = M(h, 0, 0.096, 0.26, 0.88)
    if (!m) continue
    let fraction = easeOutCubic(h / 0.52),
      g = t.offset(p, f, 0.79 * fraction).addScaledVector(axis, 0.43 * fraction)
    g.y -= 0.91 * h * h
    let b = t.offset(g, f, 0.23 * m).addScaledVector(axis, (0.34 + 0.29 * (index % 2)) * m)
    gt(t, g, b, 0.092 * m, 4, index + h * 6, tint, accent, m)
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Ai(t, { point, side, accent, tint, age, time, size }) {
  let l = M(time, -0.5, -0.11, 0.14, 0.39),
    i = M(age, 0, 0.09, 0.18, 0.51),
    d = 0.77 + 0.89 * easeOutCubic(age / 0.39),
    p = t.offset(point, side, -d),
    h = t.offset(point, side, d)
  for (let u of [-1, 1]) {
    let f = t.v(0, u * (0.39 * l + 0.91 * i), 0)
    ;(O(t, p, h, f, 0.069 * size, u > 0 ? accent : tint, l + 0.78 * i),
      l && St(t, t.offset(t.current.tip, side, u * 0.3 * l), vector33, 0.56 * l, 0.074, tint, l))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Ri(t, { frame, point, side, tint, accent, age, time, size }) {
  for (let index = -3; index <= 3; index++) {
    let d = Math.abs(index),
      p = M(time, -0.48 + d * 0.04, -0.11, -0.03, 0.14)
    if (p) {
      let g = t.offset(t.current.tip, side, index * 0.24)
      O(t, t.current.base, g, t.v(0, -0.18 * d, 0), 0.04, tint, p)
    }
    let h = age - 0.031 * d,
      u = M(h, 0, 0.096, 0.33, 0.71)
    if (!u) continue
    let f = t.offset(point, side, 0.53 * index).addScaledVector(vector33, 0.145 * d),
      m = t.floor(f, 0.043).addScaledVector(frame.forward, 0.91 * k(h, 0.01, 0.36)),
      _ = t.v().lerpVectors(f, m, easeOutCubic(h / 0.33))
    ;(Lt(t, f, _, side, 0.14 * size, tint, u * 0.85),
      St(t, _, vector33, 0.42 * u, 0.064, accent, u),
      t.burst(m, h - 0.27, tint, 9, 2.56, {
        axis: vector33,
        spread: 0.68,
        life: 0.36,
        seed: index * 7,
      }))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Fi(t, { frame, point, side, tint, accent, age, time, size }) {
  let i = M(time, -0.51, -0.18, -0.03, 0.17)
  for (let index = 0; index < 10; index++) {
    if (i) {
      let w = jt(t, side, vector33, (index * TAU) / 10 + time * 3),
        y = t.offset(t.current.tip, w, size * (0.36 + 0.42 * (1 - i)))
      Lt(t, y, t.current.tip, vector33, 0.104, tint, i)
    }
    let p = age - 0.027 * (index % 4),
      h = 0.58 + (index % 5) * 0.074,
      u = M(p, 0.03, 0.19, h, h + 0.24)
    if (!u) continue
    let f = jt(t, side, frame.forward, index * 2.4),
      m = t.floor(t.offset(point, f, (1.1 + (index % 3) * 0.42) * size)),
      _ = 1.13 + 0.36 * (index % 4),
      /** @type {(position: Wm.Vector, progress: number) => Wm.Vector} */
      g = (w, y) => w.lerpVectors(point, m, y).addScaledVector(vector33, _ * 4 * y * (1 - y)),
      b = g(t.v(), Math.min(1, p / h))
    ;(ct(t, tint, u, 0.103, (w, y) => g(w, Math.max(0, Math.min(1, (p - 0.21 * (1 - y)) / h)))),
      St(t, b, f, 0.22, 0.093, accent, u),
      t.burst(m, p - h, tint, 11, 3.55, {
        axis: vector33,
        life: 0.31,
        spread: 0.91,
        seed: 33 * index,
      }))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Di(t, { frame, point, side, tint, accent, time, age, index, last }) {
  for (let d of [-1, 1]) {
    let p = t.offset(t.floor(frame.root), side, d * 0.36),
      h = t.offset(p, frame.forward, last ? -1.54 : -0.84),
      u = M(time, -0.18, 0.051, 0.19, 0.53)
    O(t, p, h, t.v(0, 0.27, 0), 0.093, tint, u)
    let f = t.offset(point, side, d * (last ? 1.45 : 0.74)),
      m = age - 0.071,
      _ = M(m, 0, 0.07, 0.16, 0.45)
    if (!_) continue
    let g = t.v().lerpVectors(point, f, easeOutCubic(m / 0.26))
    ;((g.y += (index % 2 ? 0.54 : -0.54) * Math.sin(m * 8)),
      be(t, g, t.v().subVectors(g, point).normalize(), 0.44, tint, accent, _))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Hi(t, { frame, point, side, tint, accent, time, age, index, last }) {
  let d = M(time, -0.36, -0.16, 0.02, 0.15)
  for (let p of [-1, 1]) {
    let h = p > 0 ? tint : accent
    if (d) {
      let b = t.offset(t.current.tip, side, p * d * 0.57).addScaledVector(vector33, p * 0.53)
      Lt(t, b, t.current.base, frame.forward, 0.19, h, d)
    }
    let u = age - (p === 1 ? 0.09 : 0),
      f = M(u, 0, 0.067, 0.17, 0.51)
    if (!f) continue
    let m = jt(t, side, vector33, p * 0.77 + 0.37 * index).multiplyScalar(last ? 1.87 : 1.04),
      _ = t.offset(point, m, -1 + k(u, 0.16, 0.51) * 2),
      g = t.offset(point, m, -1 + easeOutCubic(u / 0.21) * 2)
    ;(O(t, _, g, t.offset(t.v(), frame.forward, 0.25 * p), 0.156, h, f),
      St(t, g, m.normalize(), 0.4, 0.078, h, f))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Bi(t, { frame, point, side, tint, accent, time, age, index, last }) {
  let d = index % 2 ? 1 : -1
  for (let index2 = 0; index2 < (last ? 13 : 6); index2++) {
    let angle = index2 * 2.4 + d * time * 5,
      u = jt(t, side, frame.forward, angle),
      f = M(time, -0.39, -0.13, 0.04, 0.13)
    if (f) {
      let w = t.offset(t.floor(t.current.root), u, 0.72)
      O(t, w, t.current.tip, t.offset(t.v(), u, 0.52), 0.056, accent, f)
    }
    let m = age - 0.035 * index2,
      _ = M(m, 0, 0.127, 0.29, 0.79)
    if (!_) continue
    let g = t.offset(t.floor(point), u, 0.43 + easeOutCubic(m / 0.61))
    g.y += (last ? 3.14 : 1.96) * easeOutCubic(m / 0.71)
    let b = t.offset(g, u, 0.51).addScaledVector(vector33, 0.32 * Math.sin(angle))
    Lt(t, g, b, vector33, 0.12, index2 % 3 ? tint : accent, _, -0.53)
  }
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
function Gi(t, o, s) {
  if (t.reduced) return
  let e = t.t - s.contacts[0],
    n = t.t - s.contacts[1],
    r = M(e, 0, 0.24, 2.53, 3.32)
  if (!r) return
  let c = we(t, s, 0),
    a = t.floor(c),
    l = k(n, -0.68, -0.056),
    fraction = easeOutCubic(n / 0.55)
  for (let index = 0; index < 5; index++) {
    let axis = t.v(Math.cos((index * TAU) / 5 + e), 0, Math.sin((index * TAU) / 5 + e)),
      h = t.offset(a, axis, 0.94 - 0.71 * l + 1.62 * fraction),
      u = t.offset(h, vector33, (0.65 + 0.43 * l) * r)
    u.addScaledVector(axis, -0.32 + 0.85 * fraction)
    let f = n > 0 ? s.accent : s.tint
    ;(gt(t, h, u, 0.121 * r, 5, e + index, f, s.accent, r),
      O(t, u, c, t.offset(t.v(), vector33, 0.46 * l), 0.067, f, r * (1 - fraction)),
      n >= 0 &&
        t.burst(h, n, s.tint, 12, 4, {
          axis,
          lift: 0.87,
          life: 0.56,
          seed: index,
        }))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Ui(t, { frame, point, side, tint, accent, age, time, last, index }) {
  let d = t.v().subVectors(point, frame.tip).normalize(),
    p = M(time, last ? -0.45 : -0.136, -0.045, 0, 0.089),
    h = last ? 5 : 1
  for (let index2 = 0; index2 < h; index2++) {
    let f = jt(t, side, vector33, ((index + index2) * TAU) / 5)
    if (p) {
      let w = t.offset(t.current.tip, f, p * 0.51)
      be(t, w, d, 0.49, tint, accent, p)
    }
    let m = age - 0.061 * index2,
      _ = M(m, 0, 0.09, 0.17, 0.51)
    if (!_) continue
    let g = t.offset(t.v(), f, 0.73),
      b = t.offset(point, d, easeOutCubic(m / 0.28) * (last ? 2.19 : 0.91))
    ;(O(t, point, b, g, 0.062, tint, _), t.glint(b, 0.15, accent, _))
  }
}
/** @param {Wm.Fx} t @param {Wm.Arrow} options */
function Oi(t, { frame, point, side, tint, accent, age, time, last, index }) {
  let d = M(time, -0.32, -0.071, 0.09, 0.38)
  for (let p of [-1, 1]) {
    if (d) {
      let g = t.offset(t.current.root, side, p * 0.19),
        b = t.offset(g, frame.forward, -1.4 * d).addScaledVector(vector33, 0.21 + 0.12 * index)
      Lt(t, g, b, side, p * 0.23, tint, d)
    }
    let h = age - 0.135,
      u = M(h, 0, 0.083, 0.26, 0.59)
    if (!u) continue
    let f = t.floor(point),
      m = t.offset(f, side, p * easeOutCubic(h / 0.46) * (last ? 2.44 : 1.1)),
      _ = t.offset(m, vector33, u * 0.61)
    ;(O(t, f, _, t.v(0, 0.48, 0), 0.18, accent, u), Lt(t, m, _, side, p * 0.17, tint, u))
  }
}
var Wi = {
  name: '/app/motions/audio/falcon-dive.mp3',
  rate: 1,
  pan: 0,
  sync: !0,
}
/** @param {Wm.AimedMotion} options */
function Ei({ contacts }) {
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
      at: /** @type {number} */ (contacts.at(-1)) - 0.45,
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
var /** @type {Wm.RGB} */ Yi = [1, 0.55, 0.083],
  /** @type {Wm.RGB} */
  Ki = [0.028, 0.63, 1],
  /** @type {Wm.RGB} */
  gp = [0.58, 0.97, 1]
/** @param {Wm.Fx} t @param {Wm.Vector} position @param {number} s @param {Wm.Vector} e @param {Wm.Vector} n */
function bp(t, position, s, e, n) {
  let r = 1 - s,
    c = t.reduced ? 0.37 : 1,
    a = t.v(0, 2.6, 0.24),
    l = t.v(-4.38 * c, 4.72, position.z * 0.26 - 1.51 * c),
    i = t.v(-5.33 * c, 5.76, position.z * 0.78 + 4.4 * c),
    d = t.v(position.x, 0, position.z)
  ;(n
    .copy(a)
    .multiplyScalar(r ** 3)
    .addScaledVector(l, 3 * r * r * s)
    .addScaledVector(i, 3 * r * s * s)
    .addScaledVector(d, s ** 3),
    (n.y += position.y),
    e
      .copy(a)
      .multiplyScalar(-r * r)
      .addScaledVector(l, r * (1 - 3 * s))
      .addScaledVector(i, s * (2 - 3 * s))
      .addScaledVector(d, s * s)
      .normalize())
}
/** @param {Wm.Fx} t @param {Wm.Vector} position @param {number} s @param {number} e */
function Er(t, position, s, e) {
  let n = e - s,
    r = k(n, -0.56, -0.083),
    fold = 0.68 * (1 - k(e, 0.065, 0.41)) + 0.82 * M(n, -0.47, -0.134, -0.075, 0.073),
    a = (0.46 + 1.18 * k(e, 0.078, 0.548)) * (1 - 0.235 * r),
    l = k(e, 0.18, 0.83),
    i = clampRef(1 + n / 0.68),
    to2 = i * i * (1.47 - 0.47 * i),
    to3 = t.target ? k(position.x ** 2 + position.z ** 2, 8.5 ** 2, 5 ** 2) : 0,
    h = 0.19 - 1.1 * M(e, 0.12, 0.61, 0.79, s),
    u = ((-0.78 + 1.57 * l - 1.36 * r) * (1 - to3) + h * to3) * (t.reduced ? 0.27 : 1),
    angle = -0.71 + 1.21 * l - 0.23 * r,
    angle2 = 0.33 - 0.29 * l - 0.67 * r,
    forward = t.v(Math.sin(angle) * Math.cos(angle2), Math.sin(angle2), Math.cos(angle) * Math.cos(angle2)),
    g = to3 ? t.v() : null
  if (to3) {
    let from = t.v()
    ;(bp(t, position, clampRef(e / s), from, /** @type {Wm.Vector} */ (g)), forward.lerp(from, to3).normalize())
  }
  let b = t.v().crossVectors(vector33, forward).normalize(),
    right = jt(t, b, t.v().crossVectors(forward, b), u),
    vertical = t.v().crossVectors(forward, right),
    V = 2.16 + 1.16 * k(e, 0.071, 0.654),
    S = -0.24 + 3.96 * e + 1.13 * M(e, 0.09, 0.46, 0.65, 1.27),
    center = t.v(-0.33 * Math.sin(e * 3.82), V, S),
    from2 = t.offset(position, forward, -0.724 * a).addScaledVector(vertical, -0.168 * a)
  ;(center.lerp(from2, to2), (center.y += 2.02 * to2 * (1 - to2)), to3 && center.lerp(/** @type {Wm.Vector} */ (g).add(from2.sub(position)), to3))
  let Q = (1 - r) * (t.reduced ? 0.24 : 1),
    angle3 = 9.21 * e - 1.86,
    stroke = Math.sin(angle3) * Q,
    lag = Math.sin(angle3 - 0.54) * Q,
    reach = 1 - 0.64 * fold
  return /** @type {Omit<Wm.BowFrame,"power"> & Partial<Pick<Wm.BowFrame,"power">>} */ ({
    fx: t,
    at: /** @param {number} G @param {number} J @param {number} rt */ (G, J, rt) =>
      t
        .offset(center, right, G * a)
        .addScaledVector(vertical, J * a)
        .addScaledVector(forward, rt * a),
    forward,
    vertical,
    right,
    fold,
    stroke,
    lag,
    reach,
    center,
  })
}
/** @param {Pick<Wm.BowFrame,"at"|"reach"|"lag"|"fold">} options @param {number} n @param {number} r */
function Yr({ at: t, reach, lag, fold }, n, r) {
  let c = (1.99 - 0.79 * r + 0.23 * Math.sin(r * Math.PI)) * reach,
    a = 0.21 + 0.61 * lag * (1 - 0.56 * r) - 0.29 * r + 0.18 * fold,
    l = 0.12 - 1.28 * r - fold * (1.29 - 0.69 * r)
  return t(n * c, a, l)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function Ji(t, o, s) {
  let e = t.t - s,
    n = M(t.t, 0.18, 0.39, s - 0.03, s + 0.3)
  if (t.reduced || !n) return
  let r = 32,
    c = Math.max(0.13, t.t - 0.35),
    a = Math.min(t.t, s),
    l = [],
    i = []
  for (let index = 0; index <= r; index++) {
    let p = index / r,
      h = c + (a - c) * p,
      u = Er(t, o, s, h),
      f = Math.sin(Math.PI * p) ** 0.82,
      m = n * k(h, 0.14, 0.355) * (1 - k(h, s - 0.06, s))
    for (let index2 = 0; index2 < 4; index2++) {
      let g = index2 < 2 ? -1 : 1,
        b = Yr(u, g, index2 % 2 ? 0.39 : 0),
        w = t.offset(b, u.right, -g * f * (index2 % 2 ? 0.084 : 0.157)).addScaledVector(u.vertical, f * 0.047)
      ;(index &&
        (t.veil.quad(i[index2], w, b, l[index2], index2 % 2 ? Ki : Yi, m * 0.68, T.silk, (index - 1) / r, p),
        t.line(l[index2], b, 0.018 * f, index2 % 2 ? gp : Yi, f * m)),
        (l[index2] = b),
        (i[index2] = w))
    }
  }
  t.burst(o, e, Ki, 36, 6.3, {
    life: 0.42,
    seed: 87,
    lift: 0.42,
  })
}

// ── 长弓的元素特效与逐箭编排。
var /** @type {Wm.RGB} */ So = [0.009, 0.083, 0.39],
  /** @type {Wm.RGB} */
  Vs = [0.013, 0.325, 0.86],
  /** @type {Wm.RGB} */
  Ss = [0.134, 0.75, 0.94],
  /** @type {Wm.RGB} */
  Ws = [1, 0.41, 0.046],
  /** @type {Wm.RGB} */
  Ht = [1, 0.79, 0.21],
  /** @type {Wm.RGB} */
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
  map2 = new Map()
/** @param {number} t */
function wp(t) {
  return (
    map2.has(t) ||
      map2.set(
        t,
        Array.from(
          {
            length: t + 1,
          },
          (o, s) => {
            let e = s / t,
              sine = Math.sin(Math.PI * e)
            return {
              u: e,
              curve: sine,
              spread: sine ** 0.68 * (0.79 + 0.18 * e),
            }
          },
        ),
      ),
    map2.get(t)
  )
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {Wm.Vector} n @param {number} r @param {Wm.RGB} c @param {Wm.RGB | null} a @param {number} l */
function ks(t, o, s, e, n, r, c, a, l, i = 8) {
  if (l < 0.005) return
  let d = wp(i),
    p = t.v(),
    h = t.v(),
    u = t.v(),
    f = t.v(),
    m = t.v(),
    _ = t.t < 0.82 ? 1.57 * k(t.t, 0.14, 0.62) - 0.28 : 1.57 * k(t.t, 0.95, 1.36) - 0.28
  for (let index = 0; index <= i; index++) {
    let { u: b, curve, spread } = d[index]
    if (
      (u.lerpVectors(o, s, b).addScaledVector(n, curve),
      f.copy(u).addScaledVector(e, r * spread),
      m.copy(u).addScaledVector(e, -0.8 * r * spread),
      index)
    ) {
      let V = (index - 1) / i
      ;(t.veil.quad(p, f, m, h, c, l, T.feather, V, b, _),
        a && t.line(p, f, 0.012 * (0.35 + curve), a, l * (0.28 + 0.92 * b)))
    }
    ;(p.copy(f), h.copy(m))
  }
}
/** @param {Wm.BowFrame} options */
function vp({ fx: t, at: o, power }) {
  for (let index = 0; index < 12; index++) {
    let angle = (index * TAU) / 12,
      angle2 = ((index + 1) * TAU) / 12,
      c = index > 6 && index < 11 ? Ss : So,
      a,
      l
    for (let index2 = 0; index2 < Kr.length; index2++) {
      let [d, p, h, u] = Kr[index2],
        f = o(h * Math.cos(angle), p + u * Math.sin(angle), d),
        m = o(h * Math.cos(angle2), p + u * Math.sin(angle2), d)
      if (index2) {
        let _ = index2 / (Kr.length - 1)
        ;(t.veil.quad(/** @type {Wm.Vector} */ (a), f, m, /** @type {Wm.Vector} */ (l), c, power * 0.92, T.gilt, _ - 0.125, _, (index * TAU) / 12),
          (index === 1 || index === 5) && t.line(/** @type {Wm.Vector} */ (a), f, 0.012, Ht, power * 0.68))
      }
      ;((a = f), (l = m))
    }
  }
  ;(t.light.line(o(0, 0.01, -0.48), o(0, 0, 0.35), 0.183, Vs, power * 0.36),
    t.light.flare(o(0, 0.147, 0.46), 0.122, 0.122, So, power * 0.32))
}
/** @param {Wm.BowFrame} options */
function yp({ fx: t, at: o, vertical, power }) {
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
    ;(t.veil.quad(p, n, u, h, Ws, power * 0.91, T.gilt),
      t.veil.quad(h, u, r, r, Ht, power, T.gilt),
      t.line(p, n, 0.018, Ht, power * 0.91),
      t.line(n, u, 0.017, Ws, power),
      t.line(u, r, 0.013, Ht, power * 0.94),
      t.line(h, r, 0.011, Ws, power * 0.68))
    let f = o(c * 0.16, 0.033, 0.422)
    ;(t.veil.quad(i, a, p, f, So, power * 0.64, T.gilt),
      t.light.line(i, a, 0.034, Ht, power * 0.84),
      t.light.line(a, p, 0.016, Ht, power * 1.41),
      t.light.line(l, d, 0.03, So, power),
      t.glint(l, 0.071, Ws, power * 1.45),
      t.light.flare(l, 0.043, 0.018, ve, power * 1.28))
    for (let index = 0; index < 3; index++) {
      let _ = o(c * (0.216 + index * 0.024), 0.15 - index * 0.119, 0.173 - index * 0.063)
      Lt(t, index ? d : i, _, vertical, 0.069, index ? Ss : Ht, power, 0.61)
    }
  }
}
/** @param {Wm.BowFrame} t @param {number} o */
function Mp(t, o) {
  let { fx: s, at: e, power, forward, vertical, right, fold, stroke, lag, reach } = t,
    h = e(o * 0.13, 0.059, 0.16),
    u = e(o * 0.52 * reach, 0.18 + 0.19 * stroke, -0.192 - fold * 0.23),
    f = e(o * 1.02 * reach, 0.19 + 0.37 * stroke, 0.14 - fold * 0.68),
    m = s.v().lerpVectors(u, f, 0.65)
  ;(Lt(s, h, u, vertical, 0.17, Ht, power * 0.67), Lt(s, u, f, vertical, 0.14, ve, power * 0.62))
  let _ = e(o * 0.55 * reach, 0.046 + 0.22 * lag, -0.68 - fold * 0.32),
    g = e(o * 1.08 * reach, 0.135 + 0.39 * lag, -0.53 - fold * 0.48)
  ;(s.veil.quad(h, u, _, e(o * 0.085, 0, -0.34), So, power * 0.91, T.gilt),
    s.veil.quad(u, f, g, _, So, power * 0.83, T.gilt))
  let b = s
      .offset(forward, right, o * 0.47)
      .addScaledVector(vertical, 0.31)
      .normalize(),
    w = s.offset(right, vertical, o * 0.51).normalize(),
    y = s.offset(s.v(), vertical, 0.109 - 0.088 * lag).addScaledVector(right, o * 0.084)
  for (let index = 0; index < 8; index++) {
    let S = index / 7,
      L = s.v().lerpVectors(f, m, S),
      Z = Yr(t, o, S),
      Q = k(s.t, 0.095 + 0.061 * (1 - S), 0.309 + 0.081 * (1 - S)),
      j = index === 0 || index === 5
    ;(ks(s, L, Z, b, y, 0.252 + 0.061 * S, j ? Ss : index % 2 ? Vs : So, j ? Ht : null, power * Q * 0.89, 10),
      (index === 0 || index === 3) && s.glint(Z, 0.097, Ht, power * Q))
  }
  for (let index2 = 0; index2 < 6; index2++) {
    let S = index2 / 5,
      L = s.v().lerpVectors(m, h, S),
      Z = e(o * (1.19 - 0.85 * S) * reach, -0.062 + lag * 0.26 * (1 - S), -0.97 + 0.41 * S - fold * 0.4)
    ks(s, L, Z, w, y, 0.184, index2 % 2 ? So : Vs, index2 % 2 ? null : Ss, power * 0.84, 7)
  }
  for (let index3 = 0; index3 < 5; index3++) {
    let S = index3 / 4,
      L = s.v().lerpVectors(h, f, S),
      Z = e(o * (0.31 + S * 1.06) * reach, 0.07 + 0.4 * S * stroke, -0.53 - 0.53 * fold)
    ks(s, L, Z, w, y, 0.258, index3 % 2 ? So : Vs, Ht, power * 0.87, 7)
    let Q = s.v().lerpVectors(L, Z, 0.52).addScaledVector(vertical, 0.12)
    ks(s, L, Q, w, y, 0.183, index3 === 2 ? Ht : Ss, null, power * 0.68, 5)
  }
}
/** @param {Wm.BowFrame} options */
function kp({ fx: t, at: o, right, vertical, fold, power }) {
  let c = t.offset(t.v(), vertical, -0.071)
  for (let index = -3; index <= 3; index++) {
    let l = index / 3,
      i = o(0.066 * l, 0, -0.38),
      d = o(l * (0.36 - 0.24 * fold), -0.135 + 0.08 * l * l, -1.12 + 0.19 * l * l)
    ks(t, i, d, right, c, 0.139, index % 2 ? Vs : So, index % 3 ? null : Ht, power, 7)
  }
}
/** @param {Wm.BowFrame} options @param {number} c */
function Vp({ fx: t, at: o, power, fold, right, vertical }, c) {
  let a = o(0.111 * c, -0.11, -0.131),
    l = o(0.144 * c, -0.24, -0.24 + 0.11 * fold),
    i = o(0.177 * c, -0.26 - 0.09 * fold, -0.39 + 0.54 * fold),
    d = o(0.143 * c, -0.28, -0.36 + 0.16 * fold)
  ;(ks(t, a, d, vertical, t.offset(t.v(), right, c * 0.052), 0.123, So, Ss, power, 6),
    ks(t, a, l, right, t.offset(t.v(), vertical, -0.041), 0.102, Vs, Ht, power, 6),
    t.light.line(a, l, 0.047, So, power),
    t.line(l, i, 0.023, Ht, power))
  for (let index = -1; index <= 1; index++) {
    let h = o(0.18 * c + 0.055 * index, -0.31 - 0.09 * fold, -0.43 + 0.68 * fold),
      u = o(0.18 * c + 0.054 * index, -0.36 - 0.082 * fold, -0.413 + 0.62 * fold)
    ;(t.line(i, h, 0.014, Ws, power), t.line(h, u, 0.011, ve, power))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function Sp(t, o, s) {
  if (s < 0 || s > 0.38) return
  let e = k(s, 0.23, 0.012),
    n = t.offset(o, vector33, 0.22)
  if ((t.flash(n, s, t.reduced ? 0.87 : 1.94, Ss), t.reduced)) return
  ;(t.illuminate(t.offset(n, vector33, 0.67), Ss, 17 * e), t.glint(n, 1.64 * e, ve, 2.4 * e))
  let fraction = easeOutCubic((s + 0.016) / 0.31),
    fraction2 = easeOutCubic(s / 0.42),
    a = t.v(),
    l = t.v(),
    i = t.v()
  for (let index = 0; index < 31; index++) {
    let angle = index * 2.39996,
      h = -0.46 + (1.45 * ((index * 19) % 31)) / 31,
      root = Math.sqrt(1 - h * h)
    a.set(Math.sin(angle) * root, h, Math.cos(angle) * root)
    let f = 1.27 + 2.7 * Math.sin(index * 5.84) ** 2
    ;(l.copy(n).addScaledVector(a, f * fraction), i.copy(n).addScaledVector(a, f * fraction2 * fraction2))
    let m = k(s, 0.36 - 0.036 * (index % 4), 0.035),
      _ = index % 4 === 1
    ;(t.line(l, i, 0.094 * m, _ ? Ws : Vs, 0.69 * m),
      t.line(l, i, 0.021 * m, _ ? Ht : Ss, 2.23 * m),
      index % 3 === 0 && t.glint(l, 0.12, ve, m))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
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
    for (let index = 0; index < r; index++) {
      let d = index / (r - 1),
        p = s - 0.078 * d,
        h = M(p, 0, 0.11, 0.16, 0.55 - 0.12 * d)
      if (!h) continue
      let fraction = easeOutCubic(p / 0.43),
        f = k(p, 0.12, 0.49),
        m = t
          .offset(o, a, (0.44 + 1.44 * f) * fraction)
          .addScaledVector(l, -0.085 * fraction)
          .addScaledVector(vector33, (-0.49 + f * 0.88) * fraction),
        _ = t
          .offset(o, a, (2.03 + 0.67 * Math.sin(Math.PI * d) - 0.94 * d + f * 0.48) * fraction)
          .addScaledVector(l, (-0.39 + 0.74 * d - 0.15 * f) * fraction)
          .addScaledVector(vector33, (2.07 - 2.95 * d + 0.82 * f) * fraction),
        g = jt(t, vector33, a, -0.83 + 1.41 * d),
        b = t
          .v()
          .copy(vector33)
          .multiplyScalar(-0.49 * fraction)
          .addScaledVector(l, -0.39 * fraction),
        w = index % 4 === 0
      ;(ks(
        t,
        m,
        _,
        g,
        b,
        (0.242 - 0.086 * d) * fraction,
        w ? Ws : index % 2 ? So : Vs,
        w ? ve : Ht,
        h * (w ? 1.04 : 0.82),
        10,
      ),
        index % 2 === 0 && t.glint(_, 0.129, Ht, h))
    }
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s */
function zp(t, o, s) {
  if (!(s <= 0 || s >= 0.82 || t.reduced)) {
    for (let index = 0; index < 22; index++) {
      let n = s - index * 0.004,
        r = M(n, 0.01, 0.11, 0.26, 0.62 + 0.127 * Math.cos(index * 2.4))
      if (!r) continue
      let angle = (index * TAU) / 22 + 0.71 * n,
        a = t.v(Math.cos(angle), 0, Math.sin(angle) * 0.59),
        l = (1.88 + 0.49 * Math.cos(index * 3.14 + 0.48)) * easeOutCubic(n / 0.74),
        i = t.offset(o, a, l)
      i.y += (2.62 + 2.52 * Math.sin(index * 2.5)) * n - 5.15 * n * n
      let d = r * k(i.y, 0.26, 0.82)
      if (!d) continue
      let p = t.offset(i, a, 0.29).addScaledVector(vector33, 0.36 * Math.cos(n * 9 + index))
      p.y = Math.max(0.18, p.y)
      let h = t.v().crossVectors(a, vector33),
        u = jt(t, vector33, h, n * 10 + index)
      ;(ks(t, i, p, u, h.multiplyScalar(0.076), 0.088, index % 3 ? Ht : Ws, ve, d, 5), t.glint(p, 0.073, Ht, d))
    }
    t.burst(o, s, Ht, 86, 7.02, {
      lift: 0.41,
      gravity: 5.7,
      life: 0.71,
    })
  }
}
/** @param {Wm.Fx} t @param {Wm.AimedMotion} o */
function Xi(t, o) {
  let s = we(t, o),
    e = /** @type {number} */ (o.contacts.at(-1)),
    n = t.t - e,
    r = M(t.t, 0.061, 0.284, e - 0.032, e + 0.065)
  if ((Ji(t, s, e), r)) {
    let c = /** @type {Wm.BowFrame} */ (Er(t, s, e, t.t))
    ;((c.power = r * (t.reduced ? 0.64 : 1)), kp(c))
    for (let a of [-1, 1]) (Mp(c, a), Vp(c, a))
    ;(vp(c), yp(c))
  }
  ;(Sp(t, s, n), Lp(t, s, n), zp(t, s, n))
}
var /** @type {Wm.RGB} */ W1 = [0.005, 0.35, 0.074],
  /** @type {Wm.RGB} */
  ye = [0.084, 0.57, 0.091],
  /** @type {Wm.RGB} */
  Me = [0.88, 0.53, 0.058],
  /** @type {Wm.RGB} */
  Zp = [0.88, 0.19, 0.053],
  /** @type {Wm.RGB} */
  Qp = [0.37, 0.82, 0.22]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {Wm.RGB} r @param {number} c @param {number} a */
function Xr(t, o, s, e, n, r, c, a) {
  let i, d, p
  for (let index = 0; index <= 8; index++) {
    let u = index / 8,
      sine = Math.sin(Math.PI * u),
      m = t
        .v()
        .lerpVectors(o, s, u)
        .addScaledVector(vector33, a * sine),
      _ = t.offset(m, e, n * sine),
      g = t.offset(m, e, -n * sine)
    if (((m.y += 0.051 * sine), index)) {
      let b = (index - 1) / 8
      ;(t.veil.quad(/** @type {Wm.Vector} */ (i), _, m, /** @type {Wm.Vector} */ (p), r, c, T.silk, b, u),
        t.veil.quad(/** @type {Wm.Vector} */ (p), m, g, /** @type {Wm.Vector} */ (d), r, c * 0.58, T.silk, b, u),
        t.line(/** @type {Wm.Vector} */ (p), m, 0.009, Qp, c * sine * 0.61))
    }
    ;((i = _), (d = g), (p = m))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r */
function qp(t, o, s, e, n, r) {
  let c = k(n, 0.159, 0.42)
  if (!(!c || t.reduced)) {
    for (let index = 0; index < 6; index++) {
      let l = jt(t, s, e, (index * TAU) / 6 + 0.39 * n),
        i = t.offset(o, l, c * 0.38).addScaledVector(vector33, c * (0.42 - 0.33 * c))
      ;(Xr(t, o, i, t.v().crossVectors(l, vector33), c * 0.135, index % 2 ? Zp : Me, r * c * 0.78, -0.047),
        index % 2 && t.glint(i, 0.057, Me, r * c * 0.54))
    }
    t.glint(t.offset(o, vector33, 0.113), 0.11, Me, c * r * 0.66)
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r @param {number} c @param {number} a */
function $i(t, o, s, e, n, r, c, a) {
  let l = M(c, 0, 0.124, 1.59, 2.21) * k(a, 0.731, 0.406)
  if (!l) return
  let fraction = easeOutCubic(a / 0.41),
    d = 0.41 * k(c, 0, 0.34) + 0.59 * fraction,
    p = 0.73 * k(a, -0.16, 0.04),
    h = n > 0 ? 2.05 - 0.27 * Math.abs(r) : 1.51 + 0.17 * Math.abs(r),
    u = t.reduced ? 17 : 46,
    f = t.v(),
    m,
    _,
    g
  for (let index = 0; index <= u; index++) {
    let w = index / u,
      y = w * d,
      V = n * (y * 8.86 + p) + (r + 1) * 1.33 + (n > 0 ? 0 : Math.PI),
      S = jt(t, s, e, V),
      L = 0.43 + 0.19 * Math.cos(y * 7.3) - 0.08 * Math.sin(y * 3),
      Z = t.offset(o, S, L)
    Z.y += h * y + 0.135 * Math.sin(4.4 * y)
    let Q = (0.057 + 0.017 * fraction) * (1 - w ** 4),
      j = t.offset(Z, S, Q).addScaledVector(vector33, Q),
      P = t.offset(Z, S, -Q).addScaledVector(vector33, -Q)
    if (
      index &&
      (t.veil.quad(/** @type {Wm.Vector} */ (_), j, P, /** @type {Wm.Vector} */ (g), n > 0 ? W1 : ye, l * 0.84, T.silk, (index - 1) / u, w),
      t.line(/** @type {Wm.Vector} */ (m), Z, Q * 0.43, W1, l),
      t.line(/** @type {Wm.Vector} */ (_), j, Q * 0.17, ye, l * 1.23),
      index % 5 === 1 && !t.reduced)
    ) {
      let A = t.offset(Z, S, Q * 2.31).addScaledVector(vector33, Q * 1.83)
      ;(t.light.line(/** @type {Wm.Vector} */ (m), A, Q * 0.58, ye, l * 0.8), t.line(j, A, Q * 0.14, Me, l * 0.71))
    }
    if (!t.reduced && index % 13 === 4) {
      let A = (0.155 + 0.28 * fraction) * (1 - 0.27 * w) * l,
        F = t.offset(Z, S, A).addScaledVector(vector33, A * 0.82)
      ;(f.crossVectors(S, vector33), Xr(t, Z, F, f, A * 0.35, ye, l * 0.89, 0.073))
    }
    ;((m = Z), (_ = j), (g = P))
  }
  ;(n > 0 && qp(t, /** @type {Wm.Vector} */ (m), s, e, a, l), t.glint(/** @type {Wm.Vector} */ (m), 0.071 + fraction * 0.028, Me, l * 0.57))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.Vector} n @param {number} r */
function jp(t, o, s, e, n, r) {
  if (e <= 0 || !r) return
  let c = t.v().lerpVectors(o, s, k(e, 0, e1))
  if (((c.y += 0.27 * Math.sin(Math.PI * k(e, 0, e1))), t.glint(c, 0.22, Me, r), e > 0.41 || t.reduced))
    return
  let a, l
  for (let index = 0; index <= 14; index++) {
    let d = index / 14,
      p = k(e, 0.17, 0.41) + (k(e, 0, e1) - k(e, 0.17, 0.41)) * d,
      h = t.v().lerpVectors(o, s, p)
    h.y += 0.27 * Math.sin(Math.PI * p)
    let u = t.offset(h, n, Math.sin(Math.PI * d) * 0.112)
    ;(index && t.veil.quad(/** @type {Wm.Vector} */ (a), h, u, /** @type {Wm.Vector} */ (l), ye, r * 1.37, T.silk, (index - 1) / 14, d), (a = h), (l = u))
  }
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e */
function Pp(t, o, s, e) {
  let n = M(t.t, 0, 0.27, 0.69, 1.28)
  if (!n) return
  let r = t.floor(t.current.root, 0.042)
  for (let c of [-1, 1]) {
    let a = t.offset(r, s, c * 0.21),
      l = An(t.v().copy(o), s, e, c, !1),
      i = k(t.t, c < 0 ? 0.27 : 0.11, c < 0 ? 1.15 : 0.85),
      /** @type {(position: Wm.Vector, progress: number) => Wm.Vector} */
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
      for (let index = 0; index < 6; index++) {
        let h = n * k(i, 0.14 * index, 0.14 * index + 0.17)
        if (!h) continue
        let u = d(t.v(), (0.14 * index) / i),
          f = jt(t, s, e, c * (index * 2.4 + h)),
          m = t.offset(u, f, h * 0.46).addScaledVector(vector33, 0.39 * h)
        Xr(t, u, m, t.v().crossVectors(f, vector33), h * 0.14, index % 2 ? ye : Me, 0.82 * h, 0.07)
      }
    }
  }
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
function Ni(t, o, s) {
  let e = s.hits.length - 1,
    n = t.at(s.hits[e]),
    r = t.v().crossVectors(vector33, n.forward),
    c = we(t, s)
  t.reduced || Pp(t, c, r, n.forward)
  for (let index = 0; index < U1.length; index++) {
    let l = U1[index],
      i = An(t.v().copy(c), r, n.forward, l, !1),
      d = t.t - s.contacts[index],
      p = d - (index ? e1 : 0),
      h = t.t - s.contacts[e] - 0.065 * Math.abs(l)
    ;(jp(t, we(t, s, index), i, d, r, M(d, 0, 0.064, 0.213, 0.432)), t.wave(i, p, 0.83, 0.39, W1))
    let u = k(h, 0.68, 0.15) * k(p, 0, 0.18)
    ;(t.light.disc(i, 0.61, W1, 0.21 * u),
      $i(t, i, r, n.forward, 1, l, p, h),
      t.reduced ||
        ($i(t, i, r, n.forward, -1, l, p - 0.075, h),
        t.burst(i, h, ye, 19, 4.74, {
          axis: vector33,
          spread: 0.81,
          gravity: 3.7,
          life: 0.69,
          seed: index * 57,
        })))
  }
}
/** @param {Wm.RGB} tint @param {Wm.RGB} accent @returns {Wm.ArrowEffect} */
/** @type {(tint: Wm.RGB, accent: Wm.RGB, draw: (fx: Wm.Fx, arrow: Wm.Arrow) => void) => Wm.ArrowEffect} */
function ho(tint, accent, s) {
  return {
    tint,
    accent,
    projectile(e, point, frame, age, a, l, i) {
      let duration = i.contacts[a] - i.hits[a],
        time = age + duration,
        side = e.v().crossVectors(vector33, frame.forward).normalize(),
        u = a === i.hits.length - 1
      Pi(e, frame, time, l, tint, accent)
      let f = {
        frame,
        point,
        side,
        tint,
        accent,
        age,
        duration,
        time,
        size: l,
        index: a,
        last: u,
      }
      ;(s(e, f), e.reduced || i.follow?.(e, f))
    },
  }
}
var xi = ho([0.06, 0.94, 0.46], [0.9, 1, 0.32], (t, o) => {
  let { point, frame, side, age, tint, accent, duration, time, size } = o,
    p = M(time, -0.42, -0.14, -0.03, 0.14)
  for (let index = -2; index <= 2; index++) {
    let u = Math.abs(index),
      f = age - 0.034 * u,
      m = t.offset(point, side, index * 0.74).addScaledVector(vector33, -0.34 * u)
    if (p && index) {
      let b = t.offset(t.current.tip, side, index * p * 0.49).addScaledVector(vector33, 0.6 - 0.16 * u)
      Lt(t, t.current.base, b, vector33, 0.13, tint, p)
    }
    let _ = size * (index ? 0.57 : 0.97)
    ;(Rt(t, frame.tip, m, f, duration + u * 0.034, _, tint, accent, index * 0.12, 0.09 + u * 0.09),
      to(t, m, f, index ? _ * 0.74 : _, tint, accent, frame.normal, 525 + index),
      cs(t, m, f, _, index ? tint : accent, 5, index + 172))
    let g = M(f, 0, 0.051, 0.104, 0.56)
    if (g) {
      let b = t.v().subVectors(m, frame.tip).normalize(),
        w = t.offset(m, b, easeOutCubic(f / 0.46) * 0.85)
      Lt(t, m, w, side, 0.27 * Math.sign(index || 1), accent, g)
    }
  }
})
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r @param {number} c @param {number} a @param {number} l */
function Tp(t, o, s, e, n, r, c, a, l) {
  let i = e - Math.abs(a) * 0.076,
    d = t.offset(o, s, a * 0.87),
    p = t.offset(d, vector33, 3.78).addScaledVector(s, a * 0.65),
    h = M(i, -0.32, -0.06, 0, 0.43)
  if (h) {
    let f = (0.4 + 0.69 * k(i, 0.02, -0.3)) * c
    ;(t.veil.disc(d, f, n, h, T.surge, i * 1.8), t.light.disc(d, f * 1.28, r, h * 0.49))
  }
  ;(Rt(t, p, d, i, l, c, n, r, a * 0.13, 0, 0, 0.84), to(t, d, i, c, n, r, vector33, 161 + a * 31))
  let u = M(i, 0, 0.066, 0.14, 0.64)
  if (u)
    for (let index = 0; index < 5; index++) {
      let m = jt(t, s, t.v().crossVectors(s, vector33), (index * TAU) / 5 + 0.52 * a),
        _ = t.offset(d, m, 0.82 * c * easeOutCubic(i / 0.47)).addScaledVector(vector33, c * (0.84 - index * 0.08))
      Lt(t, d, _, vector33, 0.22 * c, n, u * 1.3, 1.76)
    }
}
var tl = ho([0.032, 0.74, 0.82], [0.54, 1, 0.78], (t, o) => {
    let { frame, point, time, side, age, tint, accent, size, duration } = o,
      p = t.offset(frame.tip, vector33, 1.82).addScaledVector(frame.forward, 1.2)
    Rt(t, frame.tip, p, time - 0.14, 0.14, size, accent, tint, -0.21, 0.29)
    for (let index = -1; index <= 1; index++) {
      let f = t.offset(point, vector33, 3.78).addScaledVector(side, index * 1.52),
        m = Math.abs(index) * 0.076 + index * 0.026,
        _ = index ? 0.8 : 1.12
      ;(Rt(t, p, f, age + 0.157 - m, duration + m - 0.297, _, tint, accent, index * 0.27, 0.45),
        Tp(t, point, side, age - index * 0.026, tint, accent, _, index, 0.157))
    }
    let h = M(age, -0.25, -0.033, 0.12, 0.68)
    if (h) {
      for (let index2 = -1; index2 <= 1; index2++) {
        let f = t.offset(point, side, 0.87 * index2),
          m = t.offset(f, vector33, 3.78).addScaledVector(side, index2 * 0.65),
          _ = t.v().lerpVectors(m, f, k(age - 0.076 * Math.abs(index2) - 0.026 * index2, -0.157, 0))
        for (let g of [-1, 1]) {
          let b = t.offset(_, side, g * 0.58).addScaledVector(vector33, 1.57)
          Lt(t, _, b, side, 0.18 * g, tint, h * 1.32, -1.56)
        }
      }
      t.wave(point, age - 0.13, 2.38, 0.62, accent)
    }
  }),
  ol = ho([0.07, 0.78, 1], [0.93, 1, 0.84], (t, o) => {
    let { frame, point, age, tint, accent, size, duration } = o,
      i = t.v().subVectors(point, frame.tip).normalize()
    ;(Rt(t, frame.tip, point, age, duration, size, tint, accent), to(t, point, age, size, tint, accent, i, 51))
    let d = M(age, 0, 0.038, 0.09, 0.59)
    if (!d) return
    let p = t.offset(point, i, 2.38 * easeOutCubic(age / 0.32))
    ;(t.line(frame.tip, p, 0.021 * size, accent, d * 2.9), t.light.line(point, p, 0.19 * size, tint, d * 1.15))
    for (let index = 0; index < 5; index++) {
      let u = age - 0.036 * index
      if (u <= 0) continue
      let f = t.offset(point, i, index * 0.39 - 0.12),
        m = (0.12 + easeOutCubic(u / 0.38) * (0.92 - 0.15 * index)) * size
      t.veil.plane(f, frame.up, t.v().crossVectors(i, frame.up), m, m, tint, d, T.surge, u)
    }
  }),
  sl = ho([0.88, 0.53, 0.07], [0.8, 1, 0.38], (t, o) => {
    let { point, frame, time, age, tint, accent, size, duration, side } = o,
      p = M(time, -0.48, -0.13, 0.1, 0.37),
      h = t.v().subVectors(point, frame.tip).normalize(),
      u = 0.31 + 0.52 * k(time, 0.012, -0.48) + 0.71 * easeOutCubic(age / 0.42)
    if (p)
      for (let index = 0; index < 4; index++) {
        let m = (index * TAU) / 4 + 0.94 * p,
          _ = jt(t, side, vector33, m),
          g = t.offset(point, _, u),
          b = t.offset(point, _, u + 0.31)
        ;(t.line(g, b, 0.015, accent, p * 2.1),
          t.arc(point, h, u, m + 1.69, 1.3, 0.022, tint, p * 2, 20),
          t.glint(g, 0.11, accent, p * 1.46))
      }
    for (let f of [-1, 1]) {
      Rt(t, frame.tip, point, age, duration, 0.72 * size, tint, accent, f * 0.29 * size, 0, 1.05)
      let m = M(age, 0, 0.08, 0.18, 0.64)
      if (m)
        for (let index2 = 0; index2 < 5; index2++) {
          let g = easeOutCubic(age / 0.34) * size,
            b = t.offset(point, side, f * (1.09 - index2 * 0.1) * g).addScaledVector(vector33, (0.86 - 0.34 * index2) * g)
          Lt(t, point, b, vector33, 0.2, index2 === 0 ? accent : tint, m * 1.42, 1.6)
        }
    }
    ;(to(t, point, age, size, tint, accent, h, 353), cs(t, point, age, size, accent, 15, 332))
  }),
  el = ho([0.06, 0.97, 0.68], [0.72, 1, 0.14], (t, o) => {
    let { frame, point, side, age, time, size, tint, accent, duration } = o
    for (let index = -3; index <= 3; index++) {
      let h = Math.abs(index),
        u = M(time, -0.5 + 0.065 * h, -0.15, 0, 0.21),
        f = t.offset(point, side, index * 0.53).addScaledVector(vector33, h * 0.145),
        m = t.offset(frame.tip, vector33, 0.126 * h),
        _ = size * (index ? 0.52 : 0.91)
      if (u) {
        let w = t.offset(t.current.tip, side, index * 0.21 * u).addScaledVector(vector33, 0.075 * h)
        ;(t.glint(w, 0.16, accent, u), t.line(t.offset(w, t.current.normal, -0.36), w, 0.023, tint, u * 1.6))
      }
      let g = age - 0.031 * h
      ;(Rt(t, m, f, g, duration + 0.031 * h, _, tint, accent, index * 0.025, h % 2 ? 0.46 : -0.21, 0, 0.38),
        to(t, f, g, index ? _ * 0.63 : _, tint, accent, frame.normal, 473 + index * 19))
      let b = M(g, 0, 0.056, 0.1, 0.46)
      if (b) {
        let w = (0.08 + easeOutCubic(g / 0.39) * 0.69) * _
        t.veil.plane(f, side, vector33, w, w, tint, b, T.surge, g)
      }
    }
  })
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n @param {number} r */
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
    for (let index = 0; index < 18; index++) {
      let d = t.v(Math.sin(index * 2.4), 0, Math.cos(index * 2.4)),
        p = r * (0.25 + I(index + 5)) * (easeOutCubic(s / 0.28) - k(s, 0.21, 0.67)),
        h = t.offset(l, d, a * (0.39 + I(index + 8))).addScaledVector(vector33, p),
        u = t.offset(l, d, a * 0.21)
      ;(Lt(t, u, h, vector33, 0.28 * r, index % 4 ? e : n, c, 0.96),
        t.light.flare(h, 0.14 * r, 0.22 * r, e, c * 0.89),
        t.line(u, t.floor(h, 0.038), 0.016 * r, n, c * 1.42))
    }
}
var nl = ho([1, 0.18, 0.018], [1, 0.79, 0.16], (t, o) => {
  let { frame, point, age, duration, size, tint, accent, time } = o,
    d = M(time, -0.52, -0.18, 0.02, 0.19)
  if (d)
    for (let index = 0; index < 16; index++) {
      let angle = index * 2.4 + t.t * 3,
        u = (0.12 + 0.48 * (1 - d)) * size * I(index + 6),
        f = t.v(Math.sin(angle) * u, Math.cos(angle) * u, (I(index) - 0.5) * u).add(t.current.tip)
      t.light.flare(f, 0.13, 0.21, index % 3 ? tint : accent, d * 0.85)
    }
  Rt(t, frame.tip, point, age, duration, size * 1.25, tint, accent, 0, 0.21)
  for (let p of [-1, 1]) Rt(t, frame.tip, point, age, duration, 0.5 * size, tint, tint, 0.18 * p, 0, 1.35)
  ;(to(t, point, age, size * 1.13, tint, accent, vector33, 304), $r(t, point, age, tint, accent, size * 1.14))
})
/** @param {Wm.Fx} t @param {Wm.Frame} o @param {number} s @param {Wm.RGB} e @param {Wm.RGB} n @param {number} r @param {number} c */
function al(t, o, s, e, n, r, c) {
  if (!c) return
  let a = t.v().crossVectors(vector33, o.forward),
    l = t.offset(o.root, vector33, 1.26).addScaledVector(o.forward, -0.26),
    i = r * (0.36 + 0.64 * c),
    d = Math.sin(s * 6) * 0.27
  for (let p of [-1, 1]) {
    let h = t.offset(l, a, p * 0.12),
      u = t.offset(l, a, p * 0.72 * i).addScaledVector(vector33, (0.67 + d) * i)
    Lt(t, h, u, vector33, 0.17 * i, n, c * 1.5, 1.22)
    let f = t.reduced ? 4 : 11
    for (let index = 0; index < f; index++) {
      let _ = index / f,
        g = t.v().lerpVectors(u, h, _),
        b = 2.26 - 1.58 * _,
        w = 1.32 + d * 1.81 - 2.2 * _,
        y = t
          .offset(l, a, p * b * i)
          .addScaledVector(o.forward, -(0.58 + _) * i)
          .addScaledVector(vector33, w * i),
        V = t
          .v()
          .copy(vector33)
          .addScaledVector(a, -p * w * 0.32)
      ;(Lt(t, g, y, V, (0.24 - 0.08 * _) * i, index % 4 ? e : n, 1.73 * c, 0.96 - 2.1 * (1 - _)),
        index % 2 === 0 && t.glint(y, 0.088 * r, n, c))
    }
  }
}
var /** @type {Wm.RGB} */ rl = [0.003, 0.216, 0.056],
  /** @type {Wm.RGB} */
  cl = [0.297, 0.194, 0.021],
  /** @type {Wm.RGB} */
  Ip = [0.76, 0.46, 0.06],
  Cp = ho([0.009, 0.47, 0.119], [0.94, 0.64, 0.135], (t, o) => {
    let {
      age,
      duration,
      tint,
      accent,
      point,
      frame,
      side,
      size,
      index,
      last,
    } = o
    if (!last) {
      ;(Rt(t, frame.tip, point, age, duration, size, tint, accent, (index - 1) * 0.18, 0.16 + 0.14 * index),
        to(t, point, age, size, tint, accent, frame.forward, index + 44))
      let m = M(age, 0, 0.057, 0.12, 0.68)
      if (m) {
        let _ = t.offset(point, vector33, 2.91 * easeOutCubic(age / 0.43)).addScaledVector(side, index - 1)
        ;(Lt(t, point, _, side, 0.27, accent, m, index - 1), t.glint(_, 0.23, tint, m))
      }
      return
    }
    let h = t.offset(point, vector33, 3.47)
    if ((Rt(t, frame.tip, h, age + 0.148, duration - 0.148, size, tint, accent, 0.02, 0.44), !M(age, -0.28, -0.02, 0.18, 0.84))) return
    t.wave(point, age, size * 2.6, 0.76, tint, 0.52)
    let f = t.reduced ? 5 : 17
    for (let index2 = 0; index2 < f; index2++) {
      let _ = index2 * 2.4,
        g = 1.49 * Math.sqrt(index2 / f),
        b = jt(t, side, frame.forward, _),
        w = t.offset(point, b, g),
        y = t.offset(h, b, g * 1.35).addScaledVector(side, -0.62),
        V = age - index2 * 0.019,
        S = index2 ? 0.5 + 0.13 * (index2 % 2) : 1.1,
        L = M(V, -0.21, -0.046, 0.016, 0.34)
      ;(L && t.veil.disc(w, S * (0.92 - 0.43 * L), tint, L * 0.39, T.surge, V),
        Rt(t, y, w, V, 0.148, S, rl, cl, 0.06, 0, 0, 0.54),
        index2
          ? V > 0 &&
            (t.burst(w, V, index2 % 4 ? rl : cl, 8, 4.93, {
              axis: vector33,
              spread: 0.68,
              life: 0.54,
              seed: 39 * index2,
            }),
            index2 % 3 === 0 && t.glint(w, 0.13, accent, 0.33 * k(V, 0.18, 0)))
          : to(t, w, V, 0.86, tint, Ip, vector33, 139))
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
        age,
        duration,
        tint,
        accent,
        point,
        frame,
        side,
        size,
        index,
        last,
      } = o
      if (
        (Rt(t, frame.tip, point, age, duration, size, tint, accent, (index - 1) * 0.19, last ? 0.46 : 0.14 + 0.08 * index),
        to(t, point, age, size * 0.86, tint, accent, frame.normal, index * 31),
        !!last)
      )
        for (let h of [-1, 1]) {
          let u = age - 0.056,
            f = t.offset(point, side, h * 0.92)
          ;(Rt(t, frame.tip, f, u, duration + 0.056, 0.51, tint, accent, 0.7 * h, 0.66),
            u >= 0 &&
              (t.glint(f, 0.31, accent, 0.97 * k(u, 0.19, 0)),
              t.burst(f, u, tint, 23, 5.19, {
                axis: t.v().copy(side).multiplyScalar(h),
                spread: 0.9,
                seed: 72 + h,
                life: 0.49,
              })))
        }
    }),
    /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
    cast(t, o, s) {
      ;(al(t, t.current, t.t, s.tint, s.accent, 0.61, 0.65 * M(t.t, 0, 0.24, 0.53, 1.16)), Xi(t, s))
    },
  },
  /** @type {Wm.Palette & Partial<Wm.SourceMotion>} */ dl = {
    tint: [0.048, 0.91, 0.27],
    accent: [1, 0.68, 0.12],
    /** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Frame} s @param {number} e @param {number} n @param {number} r @param {Wm.AimedMotion} c */
    impact(t, o, s, e, n, r, c) {
      let a = M(e, -0.42, -0.055, 0.15, 0.78)
      if (!a) return
      let fraction = easeOutCubic((e + 0.44) / 0.99),
        i = t.floor(s.root),
        d = t.v().crossVectors(vector33, s.forward)
      for (let index = 0; index < (t.reduced ? 4 : 12); index++) {
        let h = jt(t, d, s.forward, (index * TAU) / 12 + fraction * 1.35),
          u = (index % 2 ? 1.37 : 0.83) * (0.22 + 0.78 * fraction),
          f = t.offset(i, h, u).addScaledVector(vector33, a * (index % 2 ? 0.74 : 1.54))
        ;(Lt(t, i, f, vector33, 0.34 * r, index % 2 ? c.tint : c.accent, a * 1.31, -0.6), t.glint(f, 0.105, c.accent, a))
      }
      if (!t.reduced)
        for (let index2 = 0; index2 < 5; index2++) {
          let h = e + 0.39 - index2 * 0.055,
            u = M(h, 0, 0.13, 0.45, 0.89)
          if (!u) continue
          let f = jt(t, d, vector33, Math.PI * 0.5 + (index2 - 2) * 0.49),
            fraction2 = easeOutCubic(h / 0.52),
            _ = t.offset(i, d, (2 - index2) * 0.54).addScaledVector(vector33, 0.38),
            g = t.offset(o, f, index2 % 2 ? 1.54 : 1.89).addScaledVector(s.forward, -0.78),
            b = t.v().lerpVectors(_, g, fraction2),
            to2 = k(h, 0.54, 0.87)
          b.lerp(t.current.tip, to2)
          let y = (1.14 + 0.25 * fraction2) * (1 - 0.87 * to2),
            V = t.offset(b, f, -y),
            S = t.v().crossVectors(s.forward, f)
          ;(be(t, b, f, y, c.tint, c.accent, u),
            Lt(t, V, b, S, 0.18 * y, c.tint, u * 1.2, 0.47),
            t.glint(b, 0.18, c.accent, u))
        }
      cs(t, o, e, r, c.accent, 14, 173)
    },
  },
  /** @type {Wm.Palette & Partial<Wm.SourceMotion>} */ pl = {
    tint: [0.058, 0.72, 0.89],
    accent: [0.75, 1, 0.62],
    /** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Frame} s @param {number} e @param {number} n @param {number} r @param {Wm.AimedMotion} c */
    impact(t, o, s, e, n, r, c) {
      al(t, t.current, e, c.tint, c.accent, r, M(e, -0.5, 0.038, 0.24, 0.76))
      for (let a of [-1, 1]) {
        let l = t.v().crossVectors(vector33, s.forward),
          i = t.offset(o, l, 0.94 * a)
        if ((cs(t, i, e, 0.94, c.accent, 10, 52 + a), !t.reduced))
          for (let index = 0; index < 4; index++) {
            let p = e + 0.42 - index * 0.088,
              h = M(p, 0, 0.173, 0.37, 0.88),
              u = t.floor(i).addScaledVector(s.forward, -0.35 * index),
              f = t.offset(i, l, 0.31 * a * index).addScaledVector(vector33, 1.16),
              m = t.v().lerpVectors(u, f, easeOutCubic(p / 0.67)),
              _ = t.v().lerpVectors(u, f, k(p, 0.28, 0.87))
            Lt(t, _, m, l, a * 0.21, index % 2 ? c.tint : c.accent, h, -1.32)
          }
      }
    },
  }
var hl = ho([0.14, 1, 0.53], [0.69, 0.99, 1], (t, o) => {
    let {
        age,
        duration,
        tint,
        accent,
        point,
        frame,
        side,
        size,
        index,
        last,
      } = o,
      axis = jt(t, side, vector33, 0.8 + index * 1.65),
      u = t.v().copy(frame.normal).negate()
    for (let index2 = 0; index2 < 3; index2++) {
      let m = age - index2 * 0.046,
        _ = index2 === 1 ? 1 : index2 === 2 ? -1 : 0,
        g = t.offset(point, axis, _ * (last ? 0.48 : 0.21)),
        b = size * (index2 ? 0.52 : 1)
      ;(Rt(t, frame.tip, g, m, duration, b, tint, accent, 0.08 * _, -0.08 * _, 0, 0.23), index2 || to(t, point, m, size, tint, accent, u, index * 19))
      let w = M(m, 0, 0.042, 0.09, 0.43)
      if (!w) continue
      let y = t.offset(g, axis, 0.58 * easeOutCubic(m / 0.19) * (_ || -1))
      ;(Lt(t, g, y, u, 0.16 * size, index2 ? tint : accent, w * 1.67),
        t.glint(g, 0.14, accent, w),
        t.burst(g, m, tint, 11, 3, {
          axis,
          life: 0.42,
          spread: 0.62,
          seed: index2 + index * 3,
        }))
    }
    last && cs(t, point, age, size, tint, 12, 663)
  }),
  ul = ho([0.83, 0.067, 0.29], [1, 0.63, 0.18], (t, o) => {
    let {
        age,
        duration,
        tint,
        accent,
        point,
        frame,
        side,
        size,
        index,
        last,
      } = o,
      h = index % 2 ? -1 : 1
    for (let u of [-1, 1]) {
      let f = u === h ? accent : tint,
        m = u * (last ? 1.04 : 0.47)
      Rt(t, frame.tip, point, age, duration, size, f, f, m, h * m * 0.62, u * 0.45)
      let _ = M(age, 0, 0.06, 0.12, 0.59)
      if (!_) continue
      let g = easeOutCubic(age / 0.35) * size
      for (let index2 = 0; index2 < 4; index2++) {
        let w = t
          .offset(point, side, u * g * (1.42 - 0.17 * index2))
          .addScaledVector(vector33, g * (1.16 - 0.54 * index2))
          .addScaledVector(frame.forward, g * 0.34)
        Lt(t, point, w, vector33, 0.32 * g, f, 1.38 * _, 0.96)
      }
    }
    ;(to(t, point, age, size, tint, accent, vector33, 84 + index * 13), last && $r(t, point, age - 0.045, tint, accent, size * 1.26))
  }),
  fl = ho([0.065, 0.81, 0.78], [0.77, 1, 0.33], (t, o) => {
    let {
        age,
        duration,
        tint,
        accent,
        point,
        frame,
        side,
        size,
        index,
        last,
      } = o,
      h = index % 2 ? -1 : 1
    ;(Rt(t, frame.tip, point, age, duration, size, tint, accent, 0.16 * h, -0.39, last ? 0.88 : 0), to(t, point, age, size, tint, accent, vector33, 938 + index))
    let u = M(age, -0.046, 0.078, 0.22, last ? 0.98 : 0.55)
    if (!u) return
    let fraction = easeOutCubic((age + 0.046) / 0.62),
      m = t.floor(point),
      _ = point.y + (0.48 + fraction) * size
    for (let index2 = 0; index2 < (last ? 4 : 2); index2++) {
      let b, w
      for (let index3 = 0; index3 <= 56; index3++) {
        let V = index3 / 56,
          S = (0.12 + V * 0.48 + fraction * 0.42) * size,
          angle = h * (age * 5 - V * 8) + index2 * (last ? TAU / 4 : TAU / 2),
          Z = t.offset(m, side, S * Math.cos(angle)).addScaledVector(frame.forward, S * Math.sin(angle))
        Z.y += V * _
        let Q = t.offset(Z, vector33, -0.27 * size * Math.sin(Math.PI * V))
        ;(index3 && t.veil.quad(/** @type {Wm.Vector} */ (w), Q, Z, /** @type {Wm.Vector} */ (b), index2 % 2 ? tint : accent, u, T.silk, (index3 - 1) / 56, V), (b = Z), (w = Q))
      }
    }
    cs(t, point, age, size, accent, last ? 18 : 6, 51 + index * 17)
  }),
  ml = ho([0.14, 0.29, 1], [1, 0.48, 0.098], (t, o) => {
    let { age, duration, point, frame, side, last, time } = o,
      i = last ? o.accent : o.tint,
      /** @type {Wm.RGB} */ d = last ? [1, 0.84, 0.39] : [0.46, 0.92, 1],
      p = last ? 1.23 : 0.92,
      h = M(time, -0.52, -0.16, -0.01, 0.16)
    if (h) {
      let m = t.offset(t.current.tip, t.current.normal, 0.26)
      ;(t.veil.plane(m, side, vector33, 0.62 * h, 0.62 * h, i, h, T.seal, time * 1.53), t.glint(m, 0.34, d, h))
    }
    ;(Rt(t, frame.tip, point, age, duration, p * 1.32, i, d, 0, last ? 0.82 : 0.09, 0, 0.73),
      to(t, point, age, p, i, d, frame.forward, 718))
    let u = M(age, -0.09, 0.057, 0.28, 1.02)
    if (!u) return
    let f = (0.17 + easeOutCubic((age + 0.09) / 0.55)) * p
    if (last) {
      for (let index = 0; index < 12; index++) {
        let _ = jt(t, side, frame.forward, (index * TAU) / 12 + age * 0.43),
          g = t.offset(point, _, f * 0.22),
          b = t.offset(point, _, f * 1.3).addScaledVector(vector33, index % 2 ? 0.36 : 1.25)
        Lt(t, g, b, vector33, 0.28 * p, index % 2 ? d : i, u * 1.58, 1.27)
      }
      t.wave(point, age - 0.14, 2.67, 0.79, o.tint, u)
    } else {
      let m = t.v().copy(frame.forward).addScaledVector(side, -0.64).normalize()
      for (let index2 = 0; index2 < 5; index2++) {
        let g = t.offset(point, m, 0.076 * index2)
        t.arc(
          g,
          m,
          f * (1 - 0.105 * index2),
          -1.7 - age * 2 + index2 * 0.16,
          5.26 - 0.47 * index2,
          0.045 - 0.004 * index2,
          index2 === 0 ? d : i,
          u * 1.81,
        )
      }
      cs(t, point, age, p, d, 18, 19)
    }
  }),
  _l = ho([0.41, 1, 0.075], [1, 0.87, 0.24], (t, o) => {
    let {
      age,
      duration,
      tint,
      accent,
      point,
      frame,
      side,
      size,
      index,
      last,
    } = o
    Rt(t, frame.tip, point, age, duration, size, tint, accent)
    let h = t.v().subVectors(point, frame.tip).normalize()
    to(t, point, age, size, tint, accent, h, index + 274)
    let u = M(age, 0, 0.031, 0.1, 0.47)
    if (!u) return
    let fraction = easeOutCubic(age / 0.32)
    for (let index2 = 0; index2 < (last ? 10 : 3); index2++) {
      let _ = jt(t, side, vector33, index * 1.53 + (index2 * TAU) / (last ? 10 : 3)),
        g = t.offset(point, _, 0.14 * fraction),
        b = t.offset(point, _, fraction * size * (index2 % 2 ? 0.64 : 1.09))
      ;(b.addScaledVector(h, size * fraction * (last ? 1.46 : -0.5)),
        Lt(t, g, b, h, 0.146 * size, index2 % 2 ? tint : accent, u * 1.6, -0.9),
        t.glint(b, 0.077, accent, u))
    }
    if (last) {
      let m = t.offset(point, h, fraction * 2.07)
      ;(t.light.line(frame.tip, m, 0.124, tint, u), t.line(point, m, 0.031, accent, u * 3.1))
    }
  }),
  gl = ho([0.29, 0.46, 1], [0.54, 1, 0.84], (t, o) => {
    let {
        age,
        duration,
        tint,
        accent,
        point,
        frame,
        side,
        size,
        index,
        last,
      } = o,
      h = last ? 2 : 0
    for (let index2 = -h; index2 <= h; index2++) {
      let f = age - Math.abs(index2) * 0.039,
        m = t.offset(point, side, index2 * 0.73).addScaledVector(vector33, -0.4 * Math.abs(index2)),
        _ = size * (index2 ? 0.53 : 1)
      ;(Rt(t, frame.tip, m, f, duration + Math.abs(index2) * 0.039, _, tint, accent, index2 * 0.085, 0.39),
        index2 || to(t, m, f, _, tint, accent, frame.normal, index * 31))
      let g = t.floor(m, 0.046),
        b = 0.08 + 0.044 * m.y
      Rt(t, m, g, f - b, b, _ * 0.74, accent, tint, 0, 0, 0, 0.58)
      let w = f - b
      w < 0 ||
        w > 0.52 ||
        (t.wave(g, w, _ * 1.59, 0.52, tint),
        t.burst(g, w, accent, 27, size * 5, {
          axis: vector33,
          spread: 0.51,
          life: 0.5,
          seed: 138 + index2,
        }),
        t.glint(g, _ * 0.49, tint, k(w, 0.42, 0)))
    }
  })

// ── 长弓技能表。bl 记录说明，wl 为图标，Ap 提供音色，Fp 汇总动作。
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
/** @type {Wm.IconTable} */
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
  /** @type {Wm.Kit & Wm.Palette} */
  Rp = {
    tint: [0.18, 1, 0.27],
    accent: [0.91, 1, 0.3],
    source: 'bow',
  }
/** @param {number} t @param {number} o */
function Nr(
  t,
  o,
  { turn = -3.18, pitch = 0.073, distance = 1.32, height = 1.24, settle = 0 } = {},
) {
  return {
    view: {
      turn,
      pitch,
      distance,
      lead: 0,
      fitHero: !0,
    },
    /** @param {number} a @param {Wm.Preview} preview @param {number} angle */
    focus(a, { hero }, angle) {
      let d = t - hero.x,
        lead = o - hero.z,
        u = 0.5 + (0.145 * (d * Math.sin(angle) + lead * Math.cos(angle))) / Math.max(1, Math.hypot(d, lead)),
        f = height + hero.y * 0.42 - settle * k(a, 0.94, 1.68)
      return {
        center: {
          x: hero.x + d * u,
          y: f,
          z: hero.z + lead * u,
        },
        distance,
        lead,
      }
    },
  }
}
/** @template {Partial<Wm.SourceMotion>} T @param {T} t @param {ReturnType<typeof ht>[]} o @param {Parameters<typeof Nr>[2]} [s] */
function wo(t, o, s) {
  let { x: e, z: n } = /** @type {ReturnType<typeof ht>} */ (o.at(-1))
  return {
    ...t,
    ...Nr(e, n, s),
    targetLead: 0.94,
    hits: o.map((r) => r.release),
    contacts: o.map((r) => r.contact),
    /** @param {Wm.Vector} r @param {number} c */
    aim(r, c) {
      let position = o[c]
      return r.set(position.x, position.y, position.z)
    },
  }
}
/** @param {number} release @param {number} contact @param {number} s @param {number} e @param {number} n */
function ht(release, contact, s, e, n) {
  return {
    release,
    contact,
    x: s,
    y: e,
    z: n,
  }
}
/** @type {Wm.Motion[]} */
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

export { gt, Ro, Dp, wl }
