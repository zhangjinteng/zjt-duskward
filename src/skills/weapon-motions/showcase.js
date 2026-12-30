// 双人预览与残影。N0 驱动受击角色，Du、Hu 分别保留地面和空中的焦点、镜头和动效。
import { e as M, d as k, f as vector33, a as vt, c as T } from '../../effects/brush-strokes.js'
import { setClip, createActor, lerp, q as TAU, easeOutCubic } from '../../animation/idle.ts'
import { v as aa } from '../attack-preview.js'
import { bt } from './choreography.js'

/** @import * as Wm from './contracts.ts' */
var X0 = 0.04,
  q1 = 1.395,
  ts = 1.64,
  mo = 1.87,
  /** @type {Wm.RGB} */
  $0 = [1, 0.151, 0.023],
  /** @type {Wm.RGB} */
  We = [1, 0.56, 0.11],
  /** @type {Wm.RGB} */
  Sr = [1, 0.87, 0.48],
  /** @type {Wm.RGB} */
  Sa = [1, 0.17, 0.36],
  /** @type {Wm.RGB} */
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
/** @type {(actor: Wm.Actor, time: number, preview: boolean, aerial?: boolean) => void} */
function N0(actor, time, s, e = !1) {
  let n = time - mo,
    r = Lr.findLastIndex((d) => d.time <= time),
    c = n >= 0 ? n : time - (Lr[r]?.time ?? 0),
    a = r < 0 || s ? 0 : M(c, 0, 0.027, 0.045, 0.09),
    l = M(time, 0.14, 0.38, ts, mo),
    i = k(n, 0, 0.45)
  ;((actor.x = a * (r % 2 ? -0.103 : 0.103)),
    (actor.y = l * (e ? 1.32 : 0.54) + 0.073 * a + (e ? 0.95 * k(n, 0.32, 0) * k(time, ts, mo) : 0)),
    (actor.z = (s ? 0.24 : 0.96) * i),
    (actor.opacity = 0.31 * M(time, 0.03, 0.17, mo + 0.23, e ? 2.56 : 2.91)),
    (actor.flash = 0.27 * a + 0.56 * M(n, -0.016, 0.031, 0.067, 0.28)),
    r < 0 ? setClip(actor, 'idle_combat', time, !0) : setClip(actor, 'hit_combat_f', c + 0.055))
}
/** @type {(time: number) => number} */
var x0 = (t) => 0.83 * k(t, mo + 0.26, ts)
/** @param {boolean} t @returns {Wm.Showcase["createPerformance"]} */
function t4(t) {
  return () => {
    let /** @type {Wm.Actor} */ actor = createActor(112, 'hero', 0, 0, Math.PI),
      /** @type {Wm.Actor} */
      actor2 = createActor(0, 'hero', 0, -3.2, 0)
    ;((actor2.weapon = 'nodachi'), (actor.motionPreview = !0), (actor.previewTarget = !0))
    let /** @type {Wm.Actor[]} */ e = [actor2, ...[102, 103].map((actorId) => createActor(actorId, 'hero', actor2.x, actor2.z, actor2.yaw))],
      n = {
        center: {
          x: actor.x,
          z: actor.z,
        },
        angle: Math.atan2(actor2.z - actor.z, actor2.x - actor.x),
        from: {
          x: actor2.x,
          z: actor2.z,
          y: actor2.y,
        },
      }
    return (r, motionPreview, a) => {
      let clock = r.clock
      aa(e, n, clock)
      let i = t ? x0(clock) : 0
      if (((actor2.y += i), (actor2.motionPreview = !a || motionPreview), (r.actors.length = 1), (r.actors[0] = r.hero = actor2), !!a)) {
        for (let index = 1; index < e.length; index++) {
          let p = e[index]
          ;((p.y += i),
            (p.motionPreview = motionPreview),
            motionPreview && (p.opacity *= 0.26),
            p.opacity > 0.001 && r.actors.push(p))
        }
        ;(N0(actor, clock, motionPreview, t), actor.opacity > 0.001 && r.actors.push(actor))
      }
    }
  }
}
/** @param {Wm.Flash} t */
function o4(t) {
  let { fx: o, point, tint, accent, power } = t
  for (let { time, angle, slant } of Lr) {
    let i = o.t - time,
      d = M(i, -0.066, 0.012, 0.049, 0.263)
    if (!d) continue
    let p = o.offset(point, vector33, 1.54),
      axis = o.v(Math.cos(angle), 0, Math.sin(angle)),
      u = o.v(-axis.z, 0, axis.x),
      f = k(i, -0.063, 0.056),
      m = k(i, 0.034, 0.33)
    bt(t, d * 0.78, 40, (g, b, fraction, y) => {
      let V = lerp(1 - m, 1 - f, fraction),
        sine = Math.sin(V * Math.PI)
      ;(g
        .copy(p)
        .addScaledVector(axis, V * 6.46 - 3.23)
        .addScaledVector(u, 0.59 * sine)
        .addScaledVector(vector33, slant * (2 * V - 1) + 0.38 * (1 - sine)),
        b
          .copy(g)
          .addScaledVector(vector33, -0.42 * y)
          .addScaledVector(u, -0.29 * y))
    })
    let _ = o.offset(p, u, 0.56)
    ;(o.glint(_, 0.34, accent, power * d),
      o.flash(p, i, 0.55, accent),
      o.burst(_, i, tint, 26, 6.72, {
        axis,
        lift: 0.07,
        life: 0.33,
        spread: 0.81,
      }))
  }
}
/** @param {Wm.Flash} t @param {Wm.Vector} o @param {number} s */
function s4(t, o, s) {
  let { fx: e, power, age, tint, accent } = t,
    l = M(age, -0.04, 0.081, 0.173, 0.72)
  if (!l) return
  let i = e.offset(o, vector33, 0.14 + 7.6 * l)
  ;(e.light.line(o, i, 0.063, accent, power * 1.07 * l, vt.shaft, 0, 1),
    e.light.line(o, i, 0.37, tint, power * l * 1.22, vt.shaft, 0, 1),
    bt(t, l * 0.71, 62, (h, u, f, m) => {
      let angle = s + f * 10.36 - age * 9,
        g = 0.24 + 0.43 * f
      ;(h.lerpVectors(o, i, f).addScaledVector(e.v(Math.cos(angle), 0, Math.sin(angle)), g),
        u.copy(h).addScaledVector(vector33, -0.74 * m))
    }))
  let position = e.v(),
    p = e.v()
  for (let h = 0; h < 43; h += e.reduced ? 4 : 1) {
    let u = (h / 43 + age + 1) % 1,
      angle = s + h * 2.4 + 5.2 * u,
      m = 0.43 + 0.26 * Math.cos(h * 5.36)
    ;(position.lerpVectors(o, i, u),
      (position.x += m * Math.cos(angle)),
      (position.z += m * Math.sin(angle)),
      p.copy(position).addScaledVector(vector33, 0.19 + 0.127 * Math.sin(h * 4.25)),
      e.light.line(position, p, 0.014, Sr, power * l * Math.sin(u * Math.PI) * 2.23))
  }
  e.wave(o, age, 1.63, 0.67, We, power)
}
/** @param {Wm.Flash} t @param {boolean} o */
function e4(t, o) {
  let { fx: s, point, age, tint, accent, power } = t,
    l = k(s.t, X0, 0.226),
    i = k(age, o ? 0.64 : 0.93, 0.052)
  if (!i || !l) return
  let d = 3.3 * (o ? 1 - 0.68 * k(s.t, q1, mo) : 1),
    p = o ? k(s.t, q1, mo) * 1.37 : 0,
    from = s.v(),
    u = s.v()
  for (let f of j1) {
    let angle = f + p
    ;(from.set(d * Math.cos(angle), 0.04, d * Math.sin(angle)).add(point),
      u.set(d * Math.cos(angle + TAU / 3), 0.04, d * Math.sin(angle + TAU / 3)).add(point),
      u.lerp(from, 1 - l),
      s.line(from, u, 0.018, accent, 2.29 * i * power),
      s.light.line(from, u, 0.108, tint, 0.88 * i * power),
      s.glint(from, 0.28, accent, 1.14 * i * l * power),
      s.veil.disc(from, 0.57 * l, tint, i * power, T.seal, -s.t),
      o || s4(t, from, angle))
  }
}
/** @param {Wm.Flash} t */
function n4(t) {
  let { fx: o, point, age, power, tint, accent } = t,
    a = M(o.t, q1 - 0.14, ts - 0.046, ts, mo + 0.105)
  if (!a) return
  let l = k(o.t, ts, mo),
    i = o.offset(point, vector33, 5.76 - 5.51 * l),
    d = 2.81 * (0.19 + 0.81 * a)
  o.veil.disc(i, d, tint, a * power, T.seal, age * 1.38)
  for (let index = 0; index < 36; index++) {
    let angle = (TAU * index) / 36 + age * 1.38,
      u = o.v(Math.cos(angle), 0, Math.sin(angle)),
      f = o.offset(i, u, d * (index % 3 ? 1.04 : 1.2))
    if ((o.line(o.offset(i, u, d * 0.9), f, 0.022, accent, 2.36 * a * power), index % 12 === 0)) {
      let m = o.offset(point, u, 1.58)
      ;(o.light.line(m, f, 0.096, tint, a * power * 1.42), o.glint(f, 0.31, accent, a * power))
    }
  }
}
/** @param {Wm.Flash} t */
function r4(t) {
  let { fx: o, point, age, tint, accent, power } = t
  if (
    (o.wave(point, age, 6, 1.12, tint, 1.19 * power),
    o.wave(point, age - 0.124, 4.32, 0.91, accent, 0.81 * power),
    o.mist(point, age, 3.33, $0, 16),
    o.burst(point, age, We, 172, 10.03, {
      gravity: 5.6,
      life: 1.28,
      lift: 0.98,
    }),
    !(age < 0 || age > 1.32))
  )
    for (let a of j1)
      bt(t, M(age, 0, 0.084, 0.28, 1.17) * 0.81, 51, (l, i, d, p) => {
        let angle = a + (d - 0.5) * 2.61,
          u = (2.92 + p * 1.41) * easeOutCubic(age / 0.78)
        ;(l.set(u * Math.cos(angle), 0.12 + 1.12 * p * k(age, 0.91, 0.21), u * Math.sin(angle)).add(point),
          i
            .copy(l)
            .lerp(point, 0.19 * p)
            .addScaledVector(vector33, -0.71 * p))
      })
}
/** @param {Wm.Flash} t */
function c4(t) {
  let { fx: o, point, age, power, accent, tint } = t,
    a = M(age, -0.083, 0.05, 0.2, 0.71)
  if (!a) return
  let fraction = easeOutCubic((age + 0.083) / 0.64),
    i = o.offset(point, vector33, 1.4)
  for (let angle of j1) {
    for (let index = -3; index <= 3; index++) {
      let position = o.v(Math.cos(angle), 0, Math.sin(angle)),
        f = o.v(-position.z, 0, position.x)
      bt(
        t,
        a * 0.81,
        29,
        (m, _, g, b) => {
          let w = (0.28 + 3.51 * fraction) * g,
            y = (0.24 + index * 0.135) * w - b * fraction
          ;(m
            .copy(i)
            .addScaledVector(position, w * (1 - 0.053 * Math.abs(index)))
            .addScaledVector(f, w * index * 0.186)
            .addScaledVector(vector33, y),
            _.copy(m)
              .addScaledVector(vector33, -0.49 * b)
              .addScaledVector(f, -0.14 * b))
        },
        index % 2 ? tint : We,
        index % 2 ? null : accent,
      )
    }
    let p = o.v(Math.cos(angle) * 2.37, 0.034, point.z + Math.sin(angle) * 2.37)
    ;(o.wave(p, age - 0.1, 2.65, 0.61, tint, power),
      o.burst(p, age - 0.15, We, 34, 6.77, {
        lift: 1.1,
        life: 0.61,
      }))
  }
  o.burst(i, age, accent, 147, 9.71, {
    gravity: 5.22,
    life: 0.72,
  })
}
/** @param {Wm.Flash} t @param {boolean} o */
function a4(t, o) {
  let { fx: s, point, power, age, tint, accent } = t,
    l = k(s.t, q1 - 0.093, mo),
    i = M(s.t, q1 - 0.134, ts, mo - 0.061, mo + 0.11),
    d = M(age, 0.012, 0.102, 0.31, o ? 0.68 : 1.18)
  if (!(!i && !d))
    for (let angle of j1) {
      let position = s.v(Math.cos(angle), 0, Math.sin(angle)),
        u = s.v(-position.z, 0, position.x),
        f = s.offset(point, position, 3.28)
      if (i) {
        let m = s.offset(point, vector33, 5.13 - 5 * k(s.t, ts, mo))
        bt(t, i * 0.73, 43, (_, g, b, w) => {
          let y = b * l
          ;(_.lerpVectors(f, m, y)
            .addScaledVector(u, w * (o ? -1.67 : 0.82))
            .addScaledVector(vector33, 2.67 * w * (1 - l)),
            g
              .copy(_)
              .addScaledVector(position, 0.43 * w)
              .addScaledVector(u, 0.23 * w))
        })
      }
      if (!(!d || s.reduced))
        for (let index = 0; index < 7; index++) {
          let _ = index / 3 - 1,
            fraction = easeOutCubic(age / (0.61 + 0.22 * Math.abs(_))),
            b = s.offset(point, position, 3.43 * fraction).addScaledVector(u, _ * fraction * 1.64)
          b.y += o ? 1.26 * (1 - fraction) - 0.61 * fraction : fraction * (0.44 + 0.34 * Math.cos(index * 3.3))
          let w = s.offset(b, position, -0.84 + 0.49 * fraction).addScaledVector(vector33, o ? 0.89 : 0.11)
          ;(s.light.line(w, b, 0.042, tint, power * d * 1.62), s.glint(b, 0.094, accent, d * power))
        }
    }
}
/** @type {(aerial: boolean) => Wm.Showcase} */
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
        center = {
          x: 0,
          y: 1.08 + e * 0.67 + n * 0.86 + (t ? 0.7 * k(o, 2.27, ts) : 0),
          z: -2.37 * s - 1.26 * k(o, 2.23, 3.14),
        }
      return {
        distance: 1.23 + 0.63 * s + 1.12 * e + 0.24 * n,
        center,
      }
    },
    draw(o) {
      let point = o.v(0, t ? 0.86 : 0.031, 0),
        e = {
          fx: o,
          point,
          age: o.t - mo,
          power: o.reduced ? 0.31 : 1,
          tint: t ? Sa : We,
          accent: t ? La : Sr,
        }
      ;(e4(e, t),
        o4(e),
        o.flash(o.offset(point, vector33, 0.43), e.age, 1.51, e.accent),
        n4(e),
        a4(e, t),
        t ? c4(e) : r4(e))
    },
  }
}
var Du = za(!1),
  Hu = za(!0)

export { N0, x0, Du, Hu }
