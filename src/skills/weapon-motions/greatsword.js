// 大剑斩击、图标、动作表和战斗装配。技能前缀为 greatsword_。
import { defineGetters } from '../../core/exports.ts'
import { e as M, d as k, f as vector33, c as T } from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU, createActor, clamp as clampRef, setClip } from '../../animation/idle.ts'
import { greatswordSkillInfoData } from '../weapon-descriptions.ts'
import { ss, io, Cr, ut } from './shield.js'
import { bt, Jt, Vt, ao, Us, tt, at, kt, bs } from './choreography.js'
import { Tt } from './projectile.js'
import { yl } from './dual.js'
import { Ho, as } from './combo.js'

/** @import * as Wm from './contracts.ts' */
var Ec = {}
defineGetters(Ec, {
  details: () => greatswordSkillInfo,
  icons: () => w0,
  skills: () => W5,
  voice: () => O5,
})
/** @param {Wm.Slash} t @param {number} o @param {number} s */
function an(t, o, s) {
  let { fx: e, charge, size, side, forward, windup } = t
  if (!charge) return
  let { tip, base } = e.current
  for (let index = 0; index < (t.last ? 9 : 5); index++) {
    let angle = s + index * 2.4,
      u = e.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(forward, Math.sin(angle)),
      f = e.offset(e.floor(base), u, size * o),
      m = e.v().lerpVectors(base, tip, 0.39 + (0.54 * index) / 9),
      _ = e.v().lerpVectors(f, m, windup ** (1.3 + 0.49 * Math.cos(angle)))
    _.y += 0.57 * Math.sin(Math.PI * windup)
    let g = e.v().subVectors(m, f).normalize()
    ;(ss(t, _, g, u, 0.31 * size, 0.075, charge), e.light.line(_, f, 0.028, t.tint, charge * t.power))
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function k1(t, o, s) {
  return (e) => {
    let { age, size, fx: c, point, forward, side, swing, last, power, tint } = e
    if ((an(e, o + 0.64, 0.1), age <= 0 || age > 1.13)) return
    let f = c.floor(point, 0.042),
      m = c.v().copy(forward).addScaledVector(swing, 0.42).setY(0).normalize()
    for (let index = 0; index < (last ? 4 : 2); index++) {
      let g = age - index * s,
        b = M(g, 0, 0.068, 0.18, 0.72)
      if (!b) continue
      let w = c.offset(f, m, ((index + 1) * t * size) / 4),
        y = 0.86 * size * easeOutCubic(g / 0.25) * k(g, 0.7, 0.27)
      for (let V of [-1, 1]) {
        let S = c.offset(w, side, o * V * size).addScaledVector(forward, -0.43)
        bt(e, b * 0.83, 25, (Z, Q, j, P) => {
          ;(Z.lerpVectors(w, S, j).addScaledVector(vector33, y * P * (1.12 - 0.24 * Math.cos(11 * j))),
            Q.copy(Z)
              .addScaledVector(vector33, -y * P * 0.86)
              .addScaledVector(forward, -0.22 * P))
        })
        let L = c.offset(S, vector33, y * 1.28)
        ;(ss(e, L, side, vector33, 0.47 * size, 0.13, b, tint),
          c.burst(S, g, tint, 11, 4.23, {
            axis: vector33,
            gravity: 8.33,
            life: 0.54,
            size: 1.51 * power,
          }))
      }
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function V1(t, o, s) {
  return (e) => {
    let { fx: n, swing, age, size, point, side, last, forward } = e
    if ((an(e, s * 0.64, t), age <= 0 || age > 0.93)) return
    let h = n.offset(point, swing, 0.87 * size),
      u = last ? 8 : 4
    for (let index = 0; index < u; index++) {
      let m = age - 0.027 * index,
        _ = index / (u - 1) - 0.5,
        g = t + _ * 1.37,
        b = Jt(e, g),
        w = n.offset(h, b, size * s).addScaledVector(forward, 0.86 + _ * size)
      w.y = Math.max(0.11, w.y + o * 0.23)
      let y = n
        .offset(point, vector33, o * size)
        .addScaledVector(side, _ * 2.11)
        .addScaledVector(swing, 0.83)
      ;(io(e, point, y, w, m / 0.29, 0.21, 1.04), ss(e, w, b, forward, 0.45, 0.083, M(m, 0.22, 0.29, 0.33, 0.54)))
    }
  }
}
/** @param {Wm.Slash} t */
function a0(t) {
  let { fx: o, age, frame, side, forward, tint, accent, power } = t
  an(t, 1.58, 2.26)
  for (let index = -3; index <= 3; index++) {
    let d = Math.abs(index),
      p = age - d * 0.029,
      h = M(p, -0.23, -0.067, 0.16, 0.82)
    if (!h) continue
    let angle = index * 0.56,
      f = o.v().copy(side).multiplyScalar(Math.sin(angle)).addScaledVector(forward, -Math.cos(angle)),
      m = o.v().crossVectors(vector33, f),
      _ = o.floor(o.offset(frame.root, f, 1.29), 0.045),
      g = (0.25 + (2.65 - 0.38 * d) * easeOutCubic((p + 0.014) / 0.24)) * k(p, 0.82, 0.21),
      b = o.offset(_, vector33, g).addScaledVector(f, 0.23 * g)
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
        tint,
        accent,
      )
    ;(o.light.line(_, b, 0.065, accent, power * h), o.glint(b, 0.15, accent, power * h))
  }
}
/** @param {Wm.Slash} t */
function i0(t) {
  let { fx: o, age, frame, side, forward, accent, tint, power } = t,
    { tip, base } = o.current,
    p = M(age, -0.28, -0.046, 0.19, 0.74)
  if (!p) return
  let h = o.v().subVectors(tip, base).normalize(),
    u = o.v().crossVectors(h, forward).normalize(),
    f = 0.42 + 1.23 * easeOutCubic(age / 0.34) * k(age, 0.72, 0.22),
    m = o.offset(tip, h, f)
  ;(ss(t, o.v().lerpVectors(base, m, 0.5), h, u, base.distanceTo(m), 0.24, p),
    o.light.line(base, m, 0.075, accent, power * p),
    o.glint(m, 0.25, accent, p * power))
  let _ = o.offset(frame.root, vector33, 3.46)
  for (let g of [-1, 1]) {
    let b = o.offset(_, side, 1.54 * g).addScaledVector(forward, -0.72),
      w = o.offset(tip, vector33, 1.91).addScaledVector(side, -0.94 * g)
    io(t, b, w, tip, (age + 0.28) / 0.29, g * 0.17, 0.82, tint)
    let y = o.floor(o.offset(frame.root, side, g * 1.47).addScaledVector(forward, -0.56), 0.047)
    ;(Cr(t, o.v().lerpVectors(base, m, g < 0 ? 0.11 : 0.89), y, side, age - 0.013, 0.21, 0.025),
      o.wave(y, age - 0.14, 0.95, 0.42, accent, power * 0.81))
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {Wm.DrawSlash} */
function lr(t, o, s) {
  return (e) => {
    let { fx: n, age, point, frame, last, side, forward, size, accent, power } = e
    an(e, o, s)
    let f = M(age, -0.046, 0.082, 0.28, 0.96)
    if (!f) return
    let fraction = easeOutCubic((age + 0.046) / 0.86),
      from = n.v().lerpVectors(point, frame.root, 0.41 * fraction)
    for (let index = 0; index < (last ? 5 : 2); index++) {
      let b = (index * TAU) / 5 + s * fraction * (n.reduced ? 0.31 : 1),
        w = n.v()
      ;(bt(e, f * 0.89, 32, (y, V, S, L) => {
        let angle = b + S * s,
          Q = o * size * (0.26 + 0.74 * fraction) * (0.41 + S * 0.64)
        ;(y
          .copy(from)
          .addScaledVector(side, Q * Math.cos(angle))
          .addScaledVector(forward, Q * Math.sin(angle))
          .addScaledVector(vector33, size * t * (S * S - 0.17) * fraction),
          V.copy(y)
            .lerp(from, 0.16 * L)
            .addScaledVector(vector33, -0.51 * L),
          S === 1 && w.copy(y))
      }),
        n.glint(w, 0.141, accent, power * f))
    }
  }
}
/** @param {number} t @param {number} o @returns {Wm.DrawSlash} */
function Bc(t, o) {
  return (s) => {
    let { fx: e, age, side, frame, point, last, size, power, accent } = s,
      tip = e.current.tip,
      u = e.offset(frame.root, vector33, o)
    if (s.charge) {
      let m = s.charge * power
      ;(e.light.line(tip, u, 0.084, accent, m), e.glint(u, 0.23 * size, accent, m))
    }
    let f = last ? 5 : 1
    for (let index = 0; index < f; index++) {
      let _ = age - 0.076 * index,
        g = e.offset(point, side, (index % 2 ? -1 : 1) * Math.ceil(index / 2) * t * size)
      ;(index && (g.y = 0.061),
        Cr(s, u, g, side, _, 0.38, 0.052),
        e.burst(g, _, accent, 16, 5.32, {
          axis: vector33,
          gravity: 6.24,
          life: 0.74,
        }))
    }
  }
}
/** @param {Wm.Slash} t */
function l0(t) {
  let { fx: o, point, forward, size, side, tint, accent, age, power } = t,
    d = M(age, -0.27, -0.007, 0.184, 0.79)
  if (!d) return
  let fraction = easeOutCubic((age + 0.21) / 0.64),
    h = o.v().lerpVectors(o.current.tip, point, k(age, -0.23, 0))
  for (let index = 0; index < 3; index++) {
    let f = size * (0.84 + 1.77 * fraction) * (1 - index * 0.12),
      m = o.offset(h, vector33, -0.21 * index),
      _ = o.v()
    ;(bt(
      t,
      d * (1 - 0.19 * index),
      54,
      (g, b, w, y) => {
        let angle = 1.55 - 2.92 * fraction * w + index * 0.19,
          sine = Math.sin(angle),
          cosine = Math.cos(angle)
        ;(g
          .copy(m)
          .addScaledVector(side, f * sine - 0.66)
          .addScaledVector(forward, f * (cosine - 0.61) + 0.43 * fraction),
          b
            .copy(g)
            .addScaledVector(forward, -0.43 * y)
            .addScaledVector(vector33, -0.165 * y),
          w === 1 && _.copy(g))
      },
      index ? tint : accent,
    ),
      o.glint(_, 0.178, accent, d * power),
      o.burst(_, age, tint, 11, 3.66, {
        axis: side,
        spread: 0.37,
        life: 0.54,
        gravity: 3.32,
      }))
  }
}
/** @param {Wm.Slash} t */
function d0(t) {
  let { fx: o, frame, age, point, tint, power, side } = t
  an(t, 1.62, 0.41)
  for (let l of [-1, 1]) {
    let i = o.offset(o.floor(point), side, l * 1.41),
      d = o.offset(i, vector33, 2.18),
      p = o.offset(frame.root, vector33, 1.39)
    ;(io(t, i, d, p, (age + 0.32) / 0.48, 0.32 * l, 0.96),
      o.burst(i, age, tint, 36, 4.22 * power, {
        lift: 1.56,
        life: 0.73,
      }))
  }
}
var /** @type {[Wm.RGB, Wm.RGB]} */ ln = [
    [1, 0.123, 0.012],
    [1, 0.71, 0.21],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  dr = [
    [0.98, 0.055, 0.013],
    [1, 0.47, 0.061],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  pr = [
    [1, 0.36, 0.042],
    [1, 0.81, 0.4],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  hr = [
    [0.96, 0.18, 0.046],
    [1, 0.62, 0.29],
  ],
  /** @type {[Wm.RGB, Wm.RGB]} */
  Gc = [
    [1, 0.209, 0.044],
    [0.57, 0.78, 1],
  ]
/** @param {Pick<Wm.Slash,"fx"|"side"|"forward"|"tint"|"accent"|"power">} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function Uc(t, o, s, e, n, r) {
  let { fx: c, side, forward, tint, accent, power } = t,
    h = M(e, 0, 0.068, 0.19, 0.82)
  if (!h) return
  let fraction = easeOutCubic(e / 0.29),
    f = n * fraction * k(e, 0.83, 0.31),
    m = c.offset(o, vector33, f).addScaledVector(s, n * 0.38 * fraction)
  for (let index = 0; index < 3; index++) {
    let angle = (index * TAU) / 3,
      b = c.v().copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(forward, Math.sin(angle)),
      w = c.v().crossVectors(vector33, b)
    bt(
      t,
      h * (index === 0 ? 0.83 : 0.56),
      17,
      (y, V, S, L) => {
        let Z = L * r * (1.45 - S),
          Q = Z * Math.sin(S * 7 - e * 8 + angle)
        ;(y
          .lerpVectors(o, m, S)
          .addScaledVector(b, Z)
          .addScaledVector(w, 0.41 * Q),
          V.copy(y)
            .addScaledVector(b, -0.95 * Z)
            .addScaledVector(w, Z))
      },
      tint,
      index ? null : accent,
    )
  }
  ;(c.light.line(o, m, r * 0.96, tint, h * power * 0.81), c.glint(m, r * 0.51, accent, h * power))
}
/** @param {number} t @param {number} o @param {number} s @param {number} e @returns {Wm.DrawSlash} */
function Cs(t, o, s, e) {
  return (n) => {
    let { age, fx: c, point, size, forward, side, tint, power } = n,
      u = c.floor(point, 0.032)
    for (let index = 0; index < t; index++) {
      let m = age - index * 0.063,
        _ = M(m, -0.066, 0.028, 0.22, 0.69)
      if (!_) continue
      let g = t === 1 ? 0.5 : index / (t - 1),
        b = c.offset(u, forward, g * o * size).addScaledVector(side, s * size * (g - 0.5)),
        w = c.offset(point, forward, -0.27 * size),
        y = k(m, -0.064, 0.035),
        V = size * e * (0.72 + g * 0.36)
      ;(c.light.line(w, c.v().lerpVectors(w, b, y), 0.092 * size, tint, _ * power * 0.61),
        c.wave(b, m, size * 0.72, 0.48, tint, power * 0.78),
        Uc(n, b, forward, m, V, 0.23 * size))
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {(contact:Wm.Eruption)=>void} */
function S1(t, o, s, e = TAU) {
  return (n) => {
    let { fx: r, point, size, age, tint, power, side, forward } = n
    if (age <= 0 || age > 1.06) return
    let u = r.floor(point, 0.038)
    for (let index = 0; index < t; index++) {
      let angle = ((index + 0.5) / t - 0.5) * e,
        _ = r.v().copy(forward).multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)),
        g = o * size * (0.91 + 0.12 * Math.cos(angle * 3)),
        b = r.offset(u, _, g),
        w = 0.059 + Math.abs(angle) * 0.046,
        y = r.offset(u, _, g * easeOutCubic(age / w)),
        V = 0.088 * size * M(age, 0, 0.07, 0.19, 0.67)
      ;(r.light.line(u, y, V, tint, power * 0.92),
        Uc(n, b, _, age - w, s * size * (1 + 0.21 * Math.cos(angle * 5)), 0.21 * size))
    }
  }
}
/** @param {number} t @param {number} o @param {number} s @returns {(contact:Wm.Eruption)=>void} */
function Rs(t, o, s, e = 1.8) {
  return (n) => {
    let { fx: r, forward, side, age, point, tint, accent, size, power } = n
    if (!(age < 0 || age > 1.05))
      for (let f = 0; f < t; f += r.reduced ? 2 : 1) {
        let m = age - (f / t) * 0.12,
          _ = M(m, 0, 0.074, 0.26, 0.88)
        if (!_) continue
        let angle = f * 2.4,
          fraction = easeOutCubic(m / 0.96),
          w = r.v().copy(forward).multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)),
          y = size * o * (0.79 + 0.26 * Math.cos(angle * 1.67)),
          V = size * s * (0.66 + 0.47 * Math.sin(angle * 1.91)),
          S = r.offset(point, w, y * fraction)
        S.y += V * fraction - e * m * m
        let L = _ * k(S.y, 0.03, 0.17)
        if (!L) continue
        let angle2 = angle + m * (r.reduced ? 1 : 7),
          Q = (0.098 + 0.077 * Math.cos(angle * 2.15)) * size,
          j = r.v().copy(w).multiplyScalar(Math.cos(angle2)).addScaledVector(vector33, Math.sin(angle2)),
          P = r.v().crossVectors(vector33, w)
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
          tint,
          null,
        )
        let A = r.offset(S, w, -y * 0.17 * (1 - fraction))
        ;((A.y -= V * 0.16 * (1 - fraction) - e * m * 0.071),
          r.light.line(A, S, Q * 0.31, tint, L * power * 1.28),
          r.light.flare(S, Q * 0.47, Q * 0.47, accent, L * power))
      }
  }
}
/** @param {Wm.Slash} t */
function R5(t) {
  let { age, point, fx: e, forward, side, size, tint, accent, power } = t,
    d = M(age, -0.48, -0.063, 0.22, 0.76)
  if (d)
    for (let index = -3; index <= 3; index++) {
      let h = Math.abs(index),
        fraction = easeOutCubic((age + 0.41 - 0.072 * h) / 0.34),
        f = e.floor(e.offset(point, side, index * 0.48).addScaledVector(forward, -0.092 * index * index), 0.056),
        m = e.offset(f, vector33, fraction * size * (2.24 - 0.26 * h)).addScaledVector(forward, fraction * 0.32),
        _ = power * d * fraction
      ;(e.light.line(f, m, 0.19 * size, tint, _ * 0.68), e.glint(m, 0.11 * size, accent, _))
      for (let g of [-1, 1])
        bt(t, d * fraction, 16, (b, w, y, V) => {
          let S = Math.min(V * 2, 1) * 0.21
          ;(b.lerpVectors(f, m, y).addScaledVector(side, g * S),
            w
              .copy(b)
              .addScaledVector(side, -g * S)
              .addScaledVector(forward, 0.13 * V))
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
/** @param {Wm.Kit} t */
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
    s = /** @type {number} */ (o.hits.at(-1)),
    e = 2.22,
    n = [...o.hits, e],
    r = at(S1(6, 1.08, 1.76), kt(0.091, Rs(25, 1.93, 2.27))),
    [tint, accent] = ln
  return {
    clip: o.clip,
    label: o.label,
    style: o.style,
    view: {
      .../** @type {Wm.Camera} */ (o.view),
      lead: 0.83,
    },
    tint,
    accent,
    hits: n,
    contacts: n,
    /** @param {Wm.Track} l @param {number} i */
    impactPoint(l, i) {
      return i < o.hits.length ? /** @type {Wm.AimedMotion} */ (o).impactPoint(l, i) : l.sample(s).tip.setY(0.075)
    },
    spawnTargets: Tt({
      beats: [0, 1, 2, 3],
      lift: 1.19,
      push: 0.74,
    }),
    /** @param {Wm.Fx} l */
    draw(l) {
      o.draw(l)
      let age = l.t - e
      if (l.t < s || age > 1.19) return
      let { tip, forward } = l.at(s),
        point = l.floor(tip, 0.075),
        side = l.v().crossVectors(vector33, forward),
        power = l.reduced ? 0.34 : 1,
        m = power * M(l.t, s, s + 0.11, e, e + 0.19),
        _ = 0.97 - 0.83 * k(l.t, s, e)
      for (let index = 0; index < 3; index++) {
        let w = (TAU * index) / 3 + (l.reduced ? 0 : age * 4)
        l.arc(point, vector33, _, w, 1.83, 0.052, tint, m * 1.52, 20)
      }
      ;(l.light.line(point, tip, 0.13, accent, m * 0.84),
        l.flash(point, age, 1.31, accent),
        l.wave(point, age, 2.46, 0.57, tint, power),
        l.burst(point, age, accent, 103, 7.4, {
          axis: vector33,
          spread: 0.82,
          gravity: 8,
          life: 0.76,
        }),
        l.mist(point, age, 1.66, tint, 9))
      let g = {
        fx: l,
        point,
        age,
        forward,
        side,
        power,
        tint,
        accent,
        size: 1.03,
      }
      ;(Uc(g, point, forward, age, 2.81, 0.48), r(g))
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
/** @param {Wm.AimedMotion} options */
function h0({ contacts }) {
  /** @type {Wm.Timing[]} */
  let cues = []
  /** @param {number} e @param {string} n */
  function s(e, n, impact = !1) {
    let href = new URL('./fourfold-rupture/' + n + '.mp3', import.meta.url).href
    cues.push({
      at: e,
      name: href,
      impact,
      level: 1,
      pan: 0,
      rate: 1,
      offset: 0,
      recorded: !0,
    })
  }
  for (let [e, n] of contacts.entries()) (s(n - F5[e], 'sweep-' + (e + 1)), s(n, 'strike-' + (e + 1), !0))
  return (
    s(/** @type {number} */ (contacts.at(-1)) + 0.092, 'aftershock'),
    {
      cues,
    }
  )
}
var /** @type {Wm.RGB} */ Wc = [0.33, 0.036, 0.01],
  /** @type {Wm.RGB} */
  Xo = [1, 0.123, 0.008],
  /** @type {Wm.RGB} */
  _s = [1, 0.69, 0.14]
/** @param {Pick<Wm.Brush,"fx"|"power">} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {number} r */
function Oc(t, o, s, e, n, r) {
  let { fx: c, power } = t
  if (r * power < 0.003) return
  let l = c.v().subVectors(s, o).normalize(),
    i = c
      .v()
      .crossVectors(l, Math.abs(l.y) > 0.91 ? c.light.right : vector33)
      .normalize(),
    d = c.v().crossVectors(l, i),
    p = c.v(),
    h = c.v(),
    u = c.v(),
    f = c.v(),
    m = c.v(),
    _ = c.v()
  for (let index = 0; index <= 5; index++) {
    let angle = n + (index * TAU) / 5,
      w = c.v().copy(i).multiplyScalar(Math.cos(angle)).addScaledVector(d, Math.sin(angle)),
      y = e * (1 + 0.21 * Math.sin(angle * 3 + n))
    if (
      (u.lerpVectors(o, s, 0.22).addScaledVector(w, y),
      f.lerpVectors(o, s, 0.71 + 0.14 * Math.sin(angle * 2)).addScaledVector(w, y * 0.78),
      index)
    ) {
      let V = r * power,
        S = index % 2 ? Wc : Xo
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
  c.light.line(o, s, e * 1.17, Xo, 0.66 * power * r)
}
/** @param {Pick<Wm.Finale,"point"|"fx"|"age"|"power">} t @param {Wm.Vector} o @param {number} angle @param {number} e @param {number} n */
function D5(t, o, angle, e, n) {
  let { fx: r, power, age } = t,
    l = M(e, 0, 0.068, 1.38, 2.32) * k(age, 1.14, 0.21)
  if (!l) return
  let position = r.v(Math.cos(angle), 0, Math.sin(angle)),
    d = r.v(-position.z, 0, position.x),
    p = r.v().copy(o),
    h = r.v()
  for (let index = 1; index <= 17; index++) {
    let f = index / 17,
      fraction = easeOutCubic(e / 0.37),
      _ = 0.147 * Math.sin(index * 7.61 + angle) + 0.084 * Math.cos(index * 4.93 - angle)
    h.copy(o)
      .addScaledVector(position, n * f * fraction)
      .addScaledVector(d, _ * fraction)
    let g = 0.033 * (1 - 0.61 * f)
    if ((r.line(p, h, g, _s, 2.26 * l * power), r.line(p, h, g * 3.19, Xo, l * power), index % 4 === 1)) {
      let b = r.offset(h, d, _ * 1.92).addScaledVector(position, fraction * 0.41)
      r.light.line(p, b, g, Xo, l * 1.94 * power)
    }
    p.copy(h)
  }
}
/** @param {Pick<Wm.Finale,"point"|"fx"|"age"|"power">} t */
function H5(t) {
  let { fx: o, point, age, power } = t,
    r = M(age, -0.27, 0.094, 0.34, 1.31)
  if (!r) return
  for (let index = 0; index < 10; index++) {
    let angle = (TAU * index) / 10 + 0.14,
      d = age - (index % 3) * 0.052,
      fraction = easeOutCubic((d + 0.031) / 0.31),
      h = k(d, 0.34, 1.04),
      u = fraction * (index % 2 ? 2.84 : 1.82) * (1 - h),
      f = o.v(Math.cos(angle), 0, Math.sin(angle)),
      m = o.offset(point, f, 1.48 + 0.36 * fraction),
      _ = o.offset(m, vector33, u).addScaledVector(f, u * (0.53 + h))
    if ((u > 0.02 && Oc(t, m, _, 0.38 * fraction, angle, r * (1 - h)), d <= 0.23)) continue
    let fraction2 = easeOutCubic((d - 0.23) / 0.86),
      b = o.offset(point, f, 2.26 + fraction2 * 1.31)
    b.y += (index % 2 ? 2.28 : 1.36) + fraction2 - 4.95 * (d - 0.23) ** 2
    let w = o.offset(b, f, 0.46 * Math.cos(index + age * 8)).addScaledVector(vector33, 0.52 * Math.sin(index + age * 8))
    Oc(t, b, w, 0.155, angle + age * 4, r * k(d, 0.23, 0.42) * k(b.y, 0, 0.72))
  }
  let c = M(age, -0.024, 0.106, 0.22, 0.89),
    a = 5.86 * easeOutCubic(age / 0.36)
  for (let index2 = 0; index2 < 4; index2++)
    bt(
      t,
      c * 0.87,
      47,
      (i, d, p, h) => {
        let angle2 = (TAU * index2) / 4 + p * 4.16 - age * 4,
          f = 0.28 + 0.56 * h + p * p
        ;(i.set(f * Math.cos(angle2), a * p, f * Math.sin(angle2)).add(point),
          d
            .copy(i)
            .lerp(point, h * 0.26)
            .addScaledVector(vector33, -0.64 * h))
      },
      Xo,
      index2 % 2 ? null : _s,
    )
  ;(o.wave(point, age, 4.74, 0.94, Xo, power),
    o.wave(point, age - 0.092, 3.37, 0.82, _s, power),
    o.burst(point, age, _s, 173, 8.73, {
      axis: vector33,
      spread: 1.28,
      gravity: 7.23,
      life: 1.19,
    }),
    o.mist(point, age, 3.21, Wc, 12))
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
    /** @param {number} t */
    focus(t) {
      return {
        distance: 1.37 + 0.84 * M(t, 0.81, 1.81, 2.19, 3.1),
        lead: 0.78,
      }
    },
    /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
    cast(t, o, s) {
      let age = t.t - /** @type {number} */ (s.hits.at(-1)),
        point = t.floor(t.at(/** @type {number} */ (s.hits.at(-1))).root, 0.052)
      point.z += 1.27
      let r = {
        fx: t,
        point,
        age,
        power: t.reduced ? 0.31 : 1,
      }
      for (let index = 0; index < s.hits.length; index++) {
        let hit = s.hits[index]
        if (t.t <= hit) continue
        let l = t.floor(t.at(hit).tip, 0.042),
          i = (index % 2 ? 0 : Math.PI) + (index < 2 ? 0.72 : -0.72)
        for (let index2 = -1; index2 <= 1; index2++) D5(r, l, i + index2 * 0.46, t.t - hit, 1.77 + index * 0.38)
      }
      H5(r)
    },
  },
  hits4 = [0.397, 0.751],
  _r = /** @param {number} t */ (t) => 0.29 + 0.043 * (t % 4),
  m0 = /** @param {number} t @param {number} o */ (t, o) => (1.84 + (t % 2) * 0.64) * (0.76 + 0.31 * o),
  _0 = /** @param {number} t @param {number} o @param {boolean} s */ (t, o, s) => (TAU * t) / 8 + (s ? 0.32 : 4.66 * Math.min(0.13, o)),
  B5 = Tt({
    beats: [0, 1],
    lift: 0.53,
    push: 0.96,
  })
/** @param {Wm.Track} t @param {Wm.AimedMotion} o */
function G5(t, o) {
  let s = B5(t, o),
    e = /** @type {number} */ (o.hits.at(-1)),
    tip = t.sample(e).tip,
    r = [0, 2, 5].map((c) => ({
      i: c,
      target: createActor(115 + c, 'hero', 0, 0, 0),
    }))
  return /** @param {Wm.Preview} c @param {boolean} a */ (c, a) => {
    s(c, a)
    let l = c.charge ?? 1
    for (let { target, i: d } of r) {
      let time = c.clock - e - _r(d)
      if (((target.opacity = 0.32 * M(time, -0.52, -0.19, 0.43, 0.68)), target.opacity <= 0.001)) continue
      let angle = _0(d, _r(d), a),
        progress = clampRef(time / 0.43),
        f = (a ? 0.3 : 1) * (0.57 + 0.43 * l),
        m = m0(d, l) + 0.74 * easeOutCubic(progress) * f
      ;((target.x = tip.x + m * Math.sin(angle)),
        (target.z = tip.z + m * Math.cos(angle)),
        (target.y = 2.42 * progress * (1 - progress) * f),
        (target.yaw = angle + Math.PI),
        (target.flash = 0.46 * M(time, 0, 0.023, 0.061, 0.19)),
        time < 0 ? setClip(target, 'idle_combat', c.clock, !0) : setClip(target, 'hit_combat_f', time),
        c.actors.push(target))
    }
  }
}
/** @param {Pick<Wm.Finale,"point"|"fx"|"age"|"power">} t @param {Wm.Vector} o @param {number} s @param {number} e */
function U5(t, o, s, e) {
  let { fx: n, age, point, power } = t,
    l = _r(s),
    i = 0.76 + 0.31 * e,
    d = M(age, -0.57, -0.17, l, l + 0.26)
  if (!d) return
  let p = k(age, -0.057, l),
    angle = _0(s, age, n.reduced),
    position = n.v(Math.sin(angle), 0, Math.cos(angle)),
    f = n.v(-position.z, 0, position.x),
    from = n.offset(point, position, m0(s, e)),
    _ = n.offset(o, position, i * (1.49 - 0.51 * p))
  ;((_.y += 0.76 * Math.sin(2 * angle) + 0.75), _.lerp(from, p * p))
  let g = n.offset(_, f, -0.49 * (1 - p)).addScaledVector(vector33, 0.38 + 0.47 * p)
  ;(Oc(t, g, _, 0.19 * i, angle + 2.35 * age, d),
    bt(
      t,
      d * 0.84,
      37,
      (w, y, V, S) => {
        let angle2 = angle - 1.83 * V * (1 - p)
        ;(w
          .set(Math.sin(angle2) - position.x, V * 0.64, Math.cos(angle2) - position.z)
          .multiplyScalar(1.47)
          .add(_),
          (w.y += 1.89 * V * p),
          y
            .copy(w)
            .addScaledVector(f, 0.29 * S)
            .addScaledVector(vector33, -0.38 * S))
      },
      Xo,
      _s,
    ))
  let b = age - l
  ;(n.wave(from, b, 1.27 * i, 0.59, Xo, power),
    n.burst(from, b, _s, 21, 4.87, {
      lift: 1.27,
      life: 0.69,
      gravity: 6.29,
    }))
}
var g0 = {
  hits: hits4,
  landingTimes: [0, 1, 2, 3].map((t) => /** @type {number} */ (hits4.at(-1)) + _r(t)),
  spawnTargets: G5,
  finisher: !1,
  view: {
    turn: -1.55,
    pitch: 0.31,
    distance: 1.96,
    lead: 0.86,
  },
  /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
  cast(t, o, s) {
    let e = /** @type {number} */ (s.hits.at(-1)),
      age = t.t - e,
      r = t.offset(t.current.root, vector33, 1.06),
      point = t.floor(t.at(e).tip, 0.043),
      a = {
        fx: t,
        point,
        age,
        power: t.reduced ? 0.34 : 1,
      },
      l = 0.76 + 0.31 * o,
      i = M(age, -0.54, -0.043, 0.39, 0.87)
    t.veil.disc(point, 2.69 * l, Xo, a.power * i * 0.68, T.seal, age * 1.29)
    for (let index = 0; index < 8; index++) U5(a, r, index, o)
    ;(t.wave(point, age - 0.27, 4.74 * l, 0.73, _s, a.power), t.mist(point, age - 0.33, 2.77 * l, Wc, 12))
  },
}

// ── 大剑说明、图标、音色及动作表。
/** @type {Wm.Catalog['details']} */
var greatswordSkillInfo = greatswordSkillInfoData
/** @type {Wm.IconTable} */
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
  /** @type {Wm.Motion[]} */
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

// ── 大剑战斗装配与各招的威力。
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

export { py, hy, w0 }
