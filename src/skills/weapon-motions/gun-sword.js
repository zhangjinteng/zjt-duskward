// 枪剑混合技。shots 的索引区分近战和射击，保持顺序与对应 hits 一致。
import { defineGetters } from '../../core/exports.ts'
import { d as k, e as M, f as vector33, c as T } from '../../effects/brush-strokes.js'
import { easeOutCubic, q as TAU } from '../../animation/idle.ts'
import { Qt, dt, D, O, St, Tt, ct, $t, Ot, Xt } from './projectile.js'
import { gt, Ro } from './bow.js'
import { En, zo, Wt, Ze } from './gunner-effects.js'
import { x } from './shield.js'
import { Ut } from './choreography.js'

/** @import * as Wm from './contracts.ts' */
// 由下一行 defineGetters 一次性注册各延迟属性。
var Oh = /** @type {Wm.IllustratedCatalog} */ ({})
defineGetters(Oh, {
  details: () => qd,
  icons: () => jd,
  skills: () => Uh,
  voice: () => Bh,
})
var x2 = Qt([[-2.54, 1.24, 2.96]], (t) => {
    let { fx: o, axis, point, origin, age, tint, accent, flight, scale } = t
    dt(t, {
      width: 0.167,
      linger: 0.38,
    })
    let d = age + flight,
      p = o.offset(origin, axis, -0.93)
    for (let index = 0; index < 4; index++) {
      let u = k(d, -0.23, 0),
        f = index % 2 ? 1 : -1,
        m = D(o, axis, 0.79 + 1.57 * index, 0.64 - 0.39 * u),
        _ = o.offset(p, m, 1),
        g = o.offset(origin, m, 0.4),
        b = M(d, -0.32, -0.08, 0.054, 0.15)
      ;(O(o, _, g, m.multiplyScalar(0.45), 0.077, tint, b), St(o, _, axis, 0.38, 0.042, accent, b))
      let w = age - index * 0.023,
        y = M(w, -0.013, 0.055, 0.097, 0.404),
        V = D(o, axis, index * 1.57 + 0.79, scale),
        S = o.offset(point, V, 0.58 * easeOutCubic(w / 0.25)).addScaledVector(axis, 0.73)
      O(
        o,
        point,
        S,
        o
          .v()
          .crossVectors(V, axis)
          .multiplyScalar(f * 0.26),
        0.094,
        accent,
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
    /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
    cast(t, o, s) {
      if (!t.reduced)
        for (let [e, n] of s.hits.entries()) {
          let r = t.t - n,
            c = e ? -1 : 1,
            a = M(r, -0.19, -0.038, 0.132, 0.69)
          if (!a) continue
          let l = t.floor(t.at(n).root, 0.052),
            fraction = easeOutCubic((r + 0.19) / 0.64),
            d = 0.64 + 1.37 * fraction
          for (let index = 0; index < 3; index++) {
            /** @type {Wm.Curve} */
            let h = (f, m) => {
              let angle = -2.01 + c * (m * 2.89 + fraction * 0.94 - 1.91),
                g = d - 0.101 * index + 0.33 * m
              f.set(
                g * Math.sin(angle),
                (index * 0.21 + 0.21) * Math.sin(m * Math.PI) * (1 - fraction),
                g * Math.cos(angle),
              ).add(l)
            }
            ct(t, index === 1 ? s.accent : s.tint, a * (1 - index * 0.21), index ? 0.069 : 0.155, h, 44)
            let u = t.v()
            ;(h(u, 0.94),
              t.burst(u, r, s.tint, 11, 3.66, {
                lift: 0.23,
                spread: 0.76,
                gravity: 3.2,
                life: 0.53,
                seed: index * 132,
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
        let tip = t.fx.at(t.skill.hits[t.index - 1]).tip
        dt(t, {
          origin: tip,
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
        for (let index = -2; index <= 2; index++) {
          let s = t.fx.offset(t.point, t.side, index * 0.68)
          ;((s.y -= 0.19 * Math.abs(index)),
            dt(t, {
              end: s,
              arc: 0.76 - 0.18 * Math.abs(index),
              width: index ? 0.048 : 0.095,
              delay: Math.abs(index) * 0.026,
            }),
            index &&
              t.fx.burst(s, t.age - 0.026 * Math.abs(index), t.accent, 12, 4.21, {
                lift: 0.41,
                seed: 39 * index,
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
        let { fx: o, origin, point, age, tint, accent } = t
        dt(t, {
          width: 0.151,
          linger: 0.31,
        })
        let a = age + t.flight,
          l = M(a, -0.09, 0.013, 0.104, 0.342)
        for (let i of [-1, 1]) {
          let d = o.offset(t.side, vector33, 0.18).multiplyScalar(0.54 * i),
            p = o
              .v()
              .lerpVectors(origin, point, 0.42)
              .addScaledVector(d, 1.47 * l)
          ;(O(o, origin, p, d, 0.15, tint, l), O(o, p, point, d.multiplyScalar(-0.37), 0.082, accent, l))
        }
        o.mist(o.floor(point), age, 1.52, tint)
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
      let { fx: o, index, skill } = t
      if (
        (dt(t, {
          width: 0.118,
          bend: index % 2 ? -0.43 : 0.39,
          arc: 0.34,
          linger: 0.28,
        }),
        !(index < 7))
      )
        for (let n of [-1, 1]) {
          let tip = o.at(skill.hits[index === 7 ? 5 : 6]).tip
          dt(t, {
            origin: tip,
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
        let { fx: o, point, axis, age, accent } = t,
          c = o.offset(point, axis, 1.7 * easeOutCubic(age / 0.149)),
          a = M(age, 0, 0.051, 0.114, 0.31)
        ;(o.light.line(point, c, 0.095, accent, a), o.glint(c, 0.34, accent, a))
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
        let { fx: o, point, last, index, frame } = t,
          c = last ? 2 : 0
        for (let index2 = -c; index2 <= c; index2++) {
          let l = o.offset(point, D(o, frame.forward, 0), index2 * 0.56)
          dt(t, {
            end: l,
            arc: 0.46 * (index + 1),
            bend: 0.21 * index2,
            width: index2 ? 0.046 : 0.092,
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
        let { index, last } = t,
          radius = last ? 0.29 : 0.17
        for (let index2 = 0; index2 < index + 1; index2++)
          dt(t, {
            radius,
            phase: index2 * 2.09,
            twist: 0.33 + 0.23 * index,
            width: 0.083,
            delay: 0.022 * index2,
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
var /** @type {Wm.RGB} */ i1 = [0.076, 0.29, 1],
  /** @type {Wm.RGB} */
  ls = [0.32, 0.94, 1],
  /** @type {Wm.RGB} */
  wc = [1, 0.32, 0.047],
  /** @type {Wm.RGB} */
  Xs = [1, 0.75, 0.24]
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {number} n @param {Wm.RGB} r @param {Wm.RGB} c @param {number} a */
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
/** @param {Wm.Fx} t @param {Wm.AimedMotion} o @param {number} s @param {Wm.Vector} e @param {number} n */
function Ch(t, o, s, e, n) {
  let hit = o.hits[s],
    c = t.t - hit,
    a = M(c, -0.042, 0.027, 0.22, 0.58)
  if (!a) return
  let l = t.at(hit),
    i = t.v().subVectors(l.base, l.tip).normalize(),
    d = t.offset(l.tip, i, -0.58 * easeOutCubic(c / 0.43))
  ;((d.y += 0.44 * k(c, 0, 0.54)), vc(t, d, i, 1.21, c, i1, Xs, 0.74 * a))
  let p = M(c, 0.07, 0.16, 0.28, 0.54),
    h = D(t, vector33, hit * 2.4, 0.57),
    u = t.offset(d, i, 0.81)
  O(t, u, e, h, 0.094, s % 2 ? ls : wc, p * k(t.t, n, n - 0.27))
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {number} e @param {Wm.RGB} n @param {Wm.RGB} r */
function Ah(t, o, s, e, n, r) {
  let c = M(e, 0, 0.053, 0.23, 0.79)
  if (!c) return
  let a = t.floor(o, 0.034),
    l = t.v().crossVectors(vector33, s),
    fraction = easeOutCubic(e / 0.48)
  for (let d of [-1, 1]) {
    let p = a
    for (let index = 1; index <= 13; index++) {
      let u = fraction * index * 0.198,
        f = t.offset(a, s, d * u)
      if (
        (f.addScaledVector(l, 0.083 * Math.sin(index * 2.7 + d)),
        t.line(p, f, 0.067, n, c * 0.91),
        t.line(p, f, 0.013, r, c * 1.74),
        index % 3 === 1)
      ) {
        let m = fraction * (1.29 - index * 0.087) * c,
          _ = t.offset(f, vector33, m).addScaledVector(s, m * 0.37 * d)
        gt(t, f, _, 0.112, 5, index, n, r, c)
      }
      p = f
    }
  }
}

// ── 枪剑的镜头、弹道和连段时刻。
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
  /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
  cast(t, o, s) {
    if (t.reduced) return
    let e = /** @type {number} */ (s.contacts.at(-1)),
      n = t.t - e,
      r = Ro(t, s, 'offhand')
    for (let i of [0, 2, 3, 5, 6]) {
      let d = /** @type {readonly number[]} */ (s.shots).find((shot) => shot > i)
      t.t < s.hits[i] - 0.042 || t.t > s.hits[i] + 0.58 || Ch(t, s, i, Ro(t, s, 'offhand', d), e)
    }
    let c = M(n, -1.02, -0.56, 0.111, 0.53),
      a = k(n, -0.263, 0.01),
      l = 0.63 * k(n, -0.93, -0.28)
    if (c) {
      let i = t.v().subVectors(t.light.eye, r).normalize(),
        d = t.v().crossVectors(vector33, i).normalize(),
        p = t.v().crossVectors(i, d),
        h = t.offset(r, i, -0.53).addScaledVector(vector33, 1.16 - 0.79 * a),
        u = 1.04 + 0.28 * l - 0.73 * a,
        f = c * k(n, 0.32, -0.08)
      t.veil.plane(h, d, p, u, u, i1, f * 0.61, T.seal, -l)
      for (let index = 0; index < 2; index++) {
        let g = index ? ls : wc,
          b = l + index * Math.PI
        t.arc(h, i, u, b, 3.13, 0.038, g, f * 1.28)
        for (let index2 = 0; index2 < 15; index2++) {
          let y = b + index2 * 0.21,
            V = D(t, i, y),
            S = t.offset(h, V, u),
            // 此处乘法会将比较结果隐式转换成 0 或 1，只为这一次算术运算标明数值范围。
            L = t.offset(S, V, (0.13 + 0.28 * /** @type {0 | 1} */ (/** @type {boolean | 0 | 1} */ (index2 % 3 === 0))) * (1 - a))
          t.line(S, L, 0.022, g, f)
        }
      }
      let m = t.floor(r)
      t.veil.disc(m, 1.69 - a * 0.98, i1, c * 0.72, T.seal, l)
    }
    for (let i of [-1, 1]) {
      let d = i === 1 ? wc : i1,
        p = i === 1 ? Xs : ls,
        h = D(t, vector33, 0.22 - l + (i > 0 ? Math.PI : 0))
      if (c) {
        let u = t.offset(vector33, h, 0.96).normalize(),
          f = t.offset(r, u, 1 - 1.96 * a)
        vc(t, f, u, 2.86, 0.47 + i * l, d, p, c)
        let m = t.offset(f, u, 2.42),
          _ = t
            .v()
            .crossVectors(u, h)
            .multiplyScalar(i * 0.53)
        O(t, m, f, _, 0.21, d, c * a)
        let g = M(n, -0.49, -0.21, -0.043, 0.08)
        for (let index3 = 0; index3 < 3; index3++) {
          let w = t.offset(m, D(t, u, l + (index3 * TAU) / 3), 0.46)
          ;(t.glint(w, 0.18, p, g), t.light.line(w, r, 0.033, p, g))
        }
      }
      Ah(t, r, D(t, vector33, l + i * 0.85), n, d, p)
    }
    ;(t.burst(r, n, Xs, 172, 9.25, {
      axis: vector33,
      spread: 1.25,
      life: 0.85,
    }),
      t.wave(t.floor(r), n - 0.04, 2.87, 0.64, ls),
      t.mist(r, n * 1.43, 2.17, Xs, 12))
  },
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {number} s @param {number} e */
function Rh(t, o, s, e) {
  let n = M(s, -0.35, -0.06, 0.04, 0.24),
    r = M(s, 0, 0.057, 0.17, 0.47)
  if (!n && !r) return
  let fraction = easeOutCubic(s / 0.47),
    a = 1.41 - 1.26 * k(s, -0.35, 0)
  for (let index = 0; index < 4; index++) {
    let i = (index * TAU) / 4 + 3.78 * e,
      d = index % 2 ? Xs : ls,
      axis = D(t, vector33, i),
      h = t.v().crossVectors(vector33, axis)
    if (n) {
      let _ = t.offset(o, axis, a)
      ;(t.glint(_, 0.19, d, n), t.arc(o, vector33, a, i - 1.26, 1.26, 0.042, d, n, 21))
    }
    if (!r) continue
    let u = t.offset(o, axis, fraction * 1.91).addScaledVector(vector33, 0.64 * r),
      f = t.offset(t.v(0, 0.29, 0), h, fraction * 0.91)
    O(t, o, u, f, 0.21, d, r)
    let m = t.v().lerpVectors(o, u, 0.74).addScaledVector(f, 0.39)
    ;(gt(t, m, u, 0.081 * r, 4, i + s * 8, i1, d, r),
      t.glint(u, 0.22, d, r),
      t.burst(o, s, d, 21, 6.39, {
        axis,
        lift: 0.69,
        spread: 0.43,
        gravity: 9,
        life: 0.47,
        seed: 733 + index * 17,
      }))
  }
}
var hits3 = [0.683, 1.55, 1.85, 2.2],
  hd = 0.184,
  fd = {
    hits: hits3,
    landingTimes: [/** @type {number} */ (hits3.at(-1)) + hd],
    view: {
      turn: -2.02,
      pitch: 0.14,
      distance: 1.43,
      lead: 0,
    },
    /** @param {number} t */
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
    /** @param {Wm.Fx} t @param {number} o @param {Wm.AimedMotion} s */
    cast(t, o, s) {
      if (t.reduced) return
      let e = /** @type {number} */ (s.hits.at(-1)),
        n = t.t - e,
        tip = t.at(e).tip,
        c = t.floor(tip),
        a = n - hd,
        l = k(a, -0.301, 0),
        i = t.v().lerpVectors(tip, c, l),
        d = k(t.t, s.hits[0], e)
      for (let index = 0; index < 4; index++) {
        let hit = s.hits[index],
          m = k(t.t, hit - 0.24, hit - 0.061) * k(n, 0.57, 0.22)
        if (!m) continue
        let _ = D(t, vector33, (index * TAU) / 4 + 3.78 * d),
          g = t.offset(i, _, 1.24 * (1 - l) + 0.21),
          b = t.offset(vector33, _, 0.51 + 0.49 * (1 - d)).normalize(),
          w = t.v().lerpVectors(t.at(hit).tip, g, k(t.t, hit - 0.11, hit + 0.22))
        vc(t, w, b, 1.22, d, index % 2 ? ls : i1, Xs, m)
        let y = t.offset(w, b, 0.81)
        t.light.line(y, i, 0.038, ls, m * k(n, -0.29, 0.017))
      }
      let p = M(n, -0.28, -0.02, 0.19, 0.47)
      ;(p &&
        ($t(t, c, vector33, 1.35 - 0.97 * l, tip.y, 1.44, -n * 6, 0.16, ls, p),
        $t(t, c, vector33, 1.14 - 0.94 * l, tip.y, -1.67, n * 6, 0.078, Xs, p)),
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
var /** @type {Wm.RGB} */ md = [0.042, 0.45, 0.97],
  /** @type {Wm.RGB} */
  Fh = [0.048, 0.71, 1],
  /** @type {Wm.RGB} */
  Jn = [0.58, 0.92, 1],
  /** @type {Wm.RGB} */
  Dh = [1, 0.24, 0.056],
  /** @type {Wm.RGB} */
  yc = [1, 0.64, 0.16]
/** @param {Wm.RGB} t @param {Wm.RGB} o @param {(hit: Wm.Impact, shot?: boolean) => void} s @param {Wm.Cast} [e] */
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
/** @param {Wm.Impact} t @param {number} o @param {number} s */
function $s(t, o, s, e = 0) {
  let { fx: n, point, frame, size, tint, accent, index, skill } = t,
    h = t.age - e,
    u = M(h, -0.048, 0.033, 0.097, 0.43)
  if (!u) return
  let hit = skill.hits[index],
    m = n.at(hit - 0.061),
    _ = n.at(hit + 0.061),
    g = n.v().subVectors(_.tip, m.tip).normalize(),
    b = (0.34 + 0.95 * easeOutCubic((h + 0.048) / 0.34)) * o * size,
    w = n.offset(point, frame.forward, h * 1.49),
    y = n
      .v()
      .crossVectors(frame.forward, g)
      .setLength(s * size),
    V = n.offset(w, g, b),
    S = n.offset(w, g, -b)
  ;(O(n, S, V, y, 0.14 * size, tint, u), O(n, S, V, y.multiplyScalar(0.63), 0.051 * size, accent, u * 0.72))
}
/** @param {Wm.Impact} t @param {number} o @param {number} s */
function Ns(t, o, s, e = 0) {
  let { fx: n, point, axis, size, tint, accent } = t,
    d = t.age - e,
    p = M(d, 0, 0.036, 0.081, 0.45)
  if (!p) return
  let h = D(n, axis, o, s * size * easeOutCubic(d / 0.21)),
    u = n.offset(point, h, 1),
    f = n.offset(point, h, -1)
  ;(n.light.line(u, f, 0.095, tint, p * 1.14), n.light.line(u, f, 0.017, accent, p * 2.4), n.glint(u, 0.12, accent, p))
}
var _d = yo(
    md,
    yc,
    (t) => {
      ;(zo(t, 4, 1.53, 0.42, 0.76), Wt(t, 4, 0.94, 0.76))
      let { fx: o, frame, age, bloom, fade, tint } = t,
        a = o.floor(frame.root, 0.063)
      for (let l of [-1, 1]) {
        let i = D(o, frame.forward, 0, l * 0.33),
          d = o.offset(a, i, 1),
          p = o.offset(d, frame.forward, -1.32 * bloom)
        ;(o.light.line(d, p, 0.074, tint, fade), o.mist(p, age * 1.71, 0.47, Jn, 4))
      }
    },
    (t, o, s) => {
      let e = M(t.t, 0.16, 1.08, /** @type {number} */ (s.charge), s.hits[0]),
        { shield, normal, tip } = t.current
      for (let a of [-1, 1]) {
        let l = D(t, normal, t.t * 3, a * 0.35 * o)
        O(t, tip, shield, l, 0.073, s.tint, e)
      }
      t.arc(shield, normal, 0.49 - 0.28 * o, 4 * t.t, 5.53, 0.016, yc, e)
    },
  ),
  gd = yo([0.07, 0.83, 0.74], Jn, (t) => {
    let { fx: o, point, frame, last, size, fade, bloom, accent } = t,
      i = o.floor(point, 0.044),
      d = D(o, frame.forward, 0, size * 1.47 * bloom),
      p = o.offset(o.v(), frame.forward, last ? 0.52 : -0.42)
    ;(O(o, o.offset(i, d, -1), o.offset(i, d, 1), p, 0.082, accent, fade), $s(t, 0.93, last ? -0.23 : 0.23))
  }),
  bd = yo(Fh, Dh, (t, o) => {
    let s = t.index < 2 ? 1 : -1
    if (!o) return $s(t, 1.03, 0.41 * s)
    ;(Ns(t, 0.61 * s, 1.2), t.last && (Ns(t, 0.91, 1.47, 0.064), Xt(t, 4, 1.06, -0.19, -0.44, 0.91)))
  }),
  wd = yo([0.096, 0.56, 0.97], [0.94, 0.84, 0.43], (t, o) => {
    if (!o) return Ze(t, 1.45, 0.38)
    let { fx: s, point, frame, bloom, fade, accent } = t,
      l = s.floor(point)
    for (let index = -2; index <= 2; index++) {
      let d = s.offset(l, D(s, frame.forward, 0), index * 0.51 * bloom)
      O(s, point, d, s.v(0, 0.31, 0.19), 0.062, accent, fade)
    }
  }),
  vd = yo(
    [0.12, 0.43, 0.95],
    [0.87, 0.92, 1],
    (t) => {
      let { fx: o, point, frame, size, age, bloom, fade, tint, last } = t,
        d = o.offset(frame.root, vector33, 0.81)
      ;($t(o, d, vector33, 1.27 * size, 0.38 * bloom, last ? -1.28 : 0.81, age * 7, 0.115, tint, fade),
        last &&
          Xt(
            {
              ...t,
              point: o.floor(point),
            },
            6,
            1.05,
            0.37,
            0.16,
            age,
            vector33,
          ))
    },
    (t, o, s) => {
      let e = M(t.t, 0.35, 0.76, /** @type {number} */ (s.charge), s.hits[1] + 0.1),
        n = t.offset(t.current.root, vector33, 0.73)
      for (let index = 0; index < 3; index++) {
        let c = D(t, vector33, t.t * 7 + (index * TAU) / 3),
          a = t.offset(n, c, 0.73 + o * 0.43)
        St(t, a, t.v().crossVectors(c, vector33), 0.49, 0.086, Jn, e)
      }
    },
  ),
  yd = yo([0.044, 0.78, 0.97], yc, (t, o) => {
    if (!o) return $s(t, 0.91, t.index === 2 ? -0.43 : 0.33)
    if ((zo(t, 2, 1.11, 0.38, 0.68), t.last)) {
      let { fx: s, point, age, axis, bloom, fade, tint } = t
      $t(s, point, axis, 0.5 * bloom, 0.84, -0.83, -age * 4, 0.13, tint, fade)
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
    let { fx: s, frame, index, age, bloom, size, fade, tint } = t,
      d = s.offset(frame.root, vector33, 0.64 + index * 0.071)
    ;(s.arc(d, vector33, size * 1.43 * bloom, age * 3 + index * 1.05, 2.45, 0.042, tint, fade),
      o && (Ns(t, 0.21, t.last ? 1.68 : 1.14), t.last && Xt(t, 5, 1.18, -0.35, 0.26, age)))
  }),
  Sd = yo(md, [0.56, 0.96, 0.91], (t, o) => {
    if (!o) return $s(t, 0.96, 0.38)
    let { fx: s, origin, point, axis, last, index, tint, fade } = t
    for (let d of [-1, 1]) O(s, origin, point, D(s, axis, index, d * 0.32), 0.064, tint, fade)
    last && (zo(t, 3, 1.89, 0.46, 0.31), Ns(t, 0.01, 1.16))
  }),
  Ld = yo([0.126, 0.68, 1], [0.69, 0.65, 1], (t) => {
    $s(t, 0.87 + t.index * 0.109, t.index % 2 ? -0.37 : 0.37)
    let { fx: o, point, frame, age, bloom, fade, last, accent } = t,
      i = o.offset(vector33, frame.forward, 0.57).normalize()
    ;(o.arc(point, i, 0.77 * bloom, age * 4, 3.92, 0.033, accent, fade),
      last && $t(o, point, i, 1.16 * bloom, -1.24 * bloom, 1.67, age * 7, 0.14, accent, fade))
  }),
  zd = yo([0.11, 0.57, 0.97], [0.92, 0.51, 0.072], (t) => {
    let { fx: o, point, frame, last, age, index, fade, tint } = t
    if ((Wt(t, 3 + index, 0.76, -age * 2), !!last))
      for (let index2 = -2; index2 <= 2; index2++) {
        let d = o.offset(o.floor(point), D(o, frame.forward, 0), index2 * 0.56),
          p = 0.57 * easeOutCubic(age / 0.38)
        ;(St(o, o.offset(d, vector33, p), vector33, 2 * p, 0.079, tint, fade),
          o.wave(d, age - 0.04 * Math.abs(index2), 0.59, 0.41, t.accent))
      }
  }),
  Zd = yo([1, 0.35, 0.102], Jn, (t) => {
    let o = (t.index * TAU) / 3
    ;(zo(t, t.index + 2, 0.88, 0.33, o), t.last && (Wt(t, 3, 0.84, o), Ns(t, -0.42, 0.95, 0.084)))
  }),
  Qd = yo([0.034, 0.72, 0.87], [0.39, 1, 0.69], (t) => {
    let { fx: o, frame, point, axis, age, fade, bloom, tint } = t,
      i = o.offset(frame.root, vector33, 0.68),
      d = o.offset(o.current.root, vector33, 0.46)
    for (let p of [-1, 1]) {
      let h = D(o, frame.forward, 0.17, p * 0.78)
      O(o, i, d, h, 0.079, tint, fade)
    }
    ;($t(o, point, axis, 0.61 * bloom, -0.81, -1.36, -age * 4, 0.1, tint, fade), Ns(t, -0.78, 1.07))
  })

// ── 枪剑的说明、图标、音色和动作索引。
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
/** @type {Wm.IconTable} */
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
  /** @type {Wm.Camera & Wm.Kit & Wm.Palette} */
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
  /** @type {Wm.Motion[]} */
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

export { Oh, jd }
