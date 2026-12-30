/** @import * as Mo from './stage-types.ts' */
/** @typedef {ReturnType<typeof G4>} Radial */
/** @typedef {ReturnType<Radial['turn']>} Turn */
/** @import * as THREE from 'three' */
// 片面、杆件、棱面和碎片的几何构建。
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import { $c as cr, _c as Pd, _d as ShaderMaterial, dd as ce, fd as BufferGeometry, nd as Mesh } from '../../vendor/three-webgl.js'
import { fa, fn, Ue, groundOffset, root, Pn, qs } from './reflection.js'
import { Xs, Y1, An, pu, tc, Jn, Ar, da, js, aa, Mt, it, $t, Ra, It, tt, Cr, tm, _r, hu, L4, Ya } from './forge-materials.js'

function R4(/** @type {Mo.Facade} */ t, /** @type {number} */ e, /** @type {number} */ n, /** @type {boolean} */ a, /** @type {boolean} */ i) {
  let { shaft, face, cascade } = t
  shaft(0, 0, [
    .../** @type {Mo.Profile} */ (i
      ? [
          [-e * 0.93, 0],
          [-e * 0.51, 0.43, Mt],
          [-e * 0.48, 0.54, tt],
          [-e * 0.44, 0.51, it],
          [-2.37, 0.98, Mt],
          [-2.15, 1.18, It],
          [-1.96, 1.12, tt],
          [-0.65, 1.58, aa],
          [-0.44, 1.72, it],
        ]
      : [[-10, 1.79]]),
    [0.23, 1.68, aa],
    [0.36, 1.72, It],
    [0.82, 1.29, Mt],
    [1.1, 1.29, it],
    [1.17, 1.23, tt],
    [1.37, 1.03, $t],
    [n - 0.31, 0.98, it],
    [n - 0.19, 1.16, It],
    [n, 1.28, $t],
    [n + 0.11, 1.32, tt],
    [n + 0.44, 1.29, Mt],
    [n + 0.78, 1.01, it],
    [e - 0.98, 0.86, Mt],
    [e - 0.62, 1.13, $t],
    [e - 0.48, 1.16, It],
    [e - 0.35, 1.18, Ra],
    [e - 0.23, 1.05, tt],
    [e, 0.84, it],
  ])
  for (let u of da) {
    for (let [f, d, p] of [
      [1.02, 0.36, 0.27],
      [0.64, 0.98, 0.18],
    ])
      shaft(
        u * f,
        d,
        [
          .../** @type {Mo.Profile} */ (i
            ? [
                [-3.12 - f * 1.68, 0],
                [-2.37, p, Mt],
                [-2.23, p * 1.31, tt],
              ]
            : []),
          [i ? -2.1 : -3, p * 1.7, it],
          [0.91, p * 1.52, Mt],
          [1.2, p, Ra],
          [n - 0.38, p, $t],
          [n - 0.24, 1.26 * p, tt],
          [n, 0.9 * p, Ra],
          [n + 0.14, 1.08 * p, It],
          [n + 1.56, 0, it],
        ],
        6,
      )
    Ya(t, u * 0.67, e - 0.54, 0.59, 0.26, 3.53)
  }
  ;(Ya(t, 0, e, 0, 0.87, e * 0.42 + 1.72),
    shaft(
      0,
      0.94,
      [
        [n + 0.07, 0.49],
        [n + 0.62, 0.5, aa],
        [n + 0.73, 0.56, tt],
        [n + 0.86, 0.43, it],
        [e - 0.63, 0.29, $t],
        [e + 0.21, 0, tt],
      ],
      4,
    ))
  let c = (/** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number[]} */ p) => {
    let h = (e + n) * 0.5
    face(p, [-u, h, d], [0, n + f, d], [u, h, d], [0, e - f, d])
  }
  ;(c(0.28, 0.85, 1.34, It), c(0.19, 1.04, 1.36, aa), c(0.087, 1.32, 1.38, Cr))
  let l = (/** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number[]} */ p) => {
    face(p, [-u, 2.82, d], [0, 2.82 - f, d], [u, 2.82, d], [0, 2.82 + f, d])
  }
  if (
    (l(0.47, 1.39, 1.01, Mt),
    l(0.34, 1.17, 1.035, tt),
    l(0.26, 1.01, 1.051, aa),
    l(0.13, 0.62, 1.079, _r),
    l(0.067, 0.41, 1.093, hu),
    !!a)
  ) {
    ;(shaft(0, 1.47, [
      [-3, 0.37],
      [0.6, 0.4, aa],
      [0.99, 0.87, it],
      [1.15, 0.9, tt],
      [1.27, 0.81, Ra],
      [1.29, 0, _r],
    ]),
      cascade(0, 1.3, 2.11, 0.72))
    for (let u of da)
      shaft(
        0.67 * u,
        1.78,
        [
          [0.79, 0],
          [1.31, 0.2, $t],
          [1.37, 0.21, tt],
          [1.95, 0, Ra],
        ],
        5,
      )
  }
}
/** @type {Mo.Profile} */
var ec = [
    [-0.64, -0.63],
    [-0.64, 0.51, Mt],
    [-0.51, 0.63, Ra],
    [-0.43, 0.63, tt],
    [-0.36, 0.55, it],
    [-0.23, 0.55, aa],
    [-0.14, 0.74, $t],
    [0.27, 0.74, it],
    [0.34, 0.8, Ra],
    [0.42, 0.8, tt],
    [0.51, 0.66, $t],
    [0.64, 0.43, Mt],
    [0.64, -0.58, it],
    [-0.64, -0.63, aa],
  ],
  /** @type {Mo.Profile} */
  To = [
    [-0.14, 0.01],
    [-0.14, 0.23, aa],
    [-0.08, 0.3, $t],
    [0.02, 0.3, tt],
    [0.16, 0.12, it],
    [0.16, 0.01, Mt],
    [-0.14, 0.01, Mt],
  ]
/** @param {Mo.Facade} geometry */
function Zn({ face }, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {Mo.Profile} */ r, o = js, s = js) {
  for (let c of da) {
    let l = function (/** @type {number} */ d) {
        return r.map(([p, h]) => [e + c * (a + p) * (1 - d * d), n + (i + p) * d, h])
      },
      u = c === -1 ? o : s,
      f = l(0)
    for (let index = 1; index <= u; index++) {
      let p = l(index / js)
      for (let index2 = 1; index2 < r.length; index2++) {
        let m = r[index2][2]
        face(/** @type {Mo.Palette} */ (m) === it && index % 3 === 1 ? $t : /** @type {Mo.Palette} */ (m), f[index2 - 1], f[index2], p[index2], p[index2 - 1])
      }
      f = p
    }
    if (u < js) for (let index3 = 2; index3 < f.length - 1; index3++) face(aa, f[0], f[index3 - 1], f[index3])
  }
}
/** @param {Mo.Facade} geometry */
function am({ face, shaft }, /** @type {number} */ n, /** @type {number} */ a, i = !1) {
  function r(/** @type {number} */ angle, /** @type {number} */ c, /** @type {number} */ l) {
    return [Math.sin(angle) * c * a, n + Math.cos(angle) * c * a, l]
  }
  function o(/** @type {number} */ s, /** @type {Mo.Profile} */ c) {
    for (let index = 0; index < s; index++) {
      let u = (index * An) / s,
        f = ((index + 1) * An) / s
      for (let index2 = 1; index2 < c.length; index2++) {
        let [p, h] = c[index2 - 1],
          [m, v, x] = c[index2]
        face(/** @type {Mo.Palette} */ (x), r(u, p, h), r(f, p, h), r(f, m, v), m ? r(u, m, v) : void 0)
      }
    }
  }
  if (
    (o(48, [
      [1.045, -0.21],
      [1.045, 0.27, Mt],
      [1.01, 0.36, $t],
      [0.98, 0.36, tt],
      [0.94, 0.26, it],
      [0.915, 0.26, aa],
      [0.878, 0.37, tt],
      [0.878, -0.16, Mt],
    ]),
    o(24, [
      [0.247, 0.03],
      [0.247, 0.3, It],
      [0.2, 0.41, tt],
      [0.18, 0.39, aa],
      [0, 0.58, hu],
    ]),
    i)
  ) {
    ;(o(72, [
      [1.12, 0],
      [1.098, 0.11, Ra],
      [1.072, 0.15, tt],
    ]),
      o(48, [
        [0.35, 0.18],
        [0.333, 0.47, it],
        [0.319, 0.45, tt],
      ]),
      o(48, [
        [0.197, 0.55],
        [0.166, 0.64, Ra],
        [0, 0.66, aa],
      ]))
    for (let index = 0; index < 24; index++) {
      let c = (index * An) / 24,
        l = c + An / 48
      ;(face(
        it,
        r(c - 0.006, 0.325, 0.4),
        r(c + 0.006, 0.325, 0.4),
        r(c + 0.003, 0.89, 0.46),
        r(c - 0.003, 0.89, 0.46),
      ),
        face(It, r(l, 0.74, 0.32), r(c, 0.87, 0.35), r(l, 0.772, 0.41), r(c + An / 24, 0.87, 0.35)),
        face(it, r(l, 0.856, 0.38), r(l - 0.017, 0.792, 0.37), r(l, 0.585, 0.37), r(l + 0.017, 0.792, 0.37)))
    }
  }
  for (let index2 = 0; index2 < 12; index2++) {
    let c = (index2 * An) / 12,
      l = index2 % 3 === 0 ? Cr : _r
    for (let f of da) {
      let d
      for (let index3 = 0; index3 <= 8; index3++) {
        let h = index3 / 8,
          m = 0.207 + 0.68 * h,
          v = c + f * 0.196 * Math.sin(h * Math.PI) * (1.31 - 0.63 * h),
          inner = r(v, m, 0.16),
          outer = r(v + f * 0.036, m, 0.195),
          center = r(c, m, 0.16 - 0.134 * Math.sin(h * Math.PI))
        if (d) {
          let M = (f === 1 ? index3 <= 4 : index3 > 4) ? l : tm
          ;(index3 === 1
            ? face(M, d.inner, inner, center)
            : index3 === 8
              ? face(M, d.inner, inner, d.center)
              : face(M, d.inner, inner, center, d.center),
            face(index2 % 3 === 0 ? Ra : tt, d.inner, inner, outer, d.outer))
        }
        d = {
          inner,
          outer,
          center,
        }
      }
    }
    let u = c + An / 24
    ;(face(tt, r(u, 0.55, 0.04), r(u - 0.045, 0.74, 0.2), r(u, 0.95, 0.28), r(u + 0.045, 0.74, 0.2)),
      face(Cr, r(u, 0.67, 0.15), r(u - 0.024, 0.76, 0.24), r(u, 0.83, 0.28), r(u + 0.024, 0.76, 0.24)))
  }
  shaft(
    0,
    0.15,
    [
      [n - a - 1.39, 0],
      [n - a - 0.57, 0.27, tt],
      [n - a - 0.33, 0.19, _r],
      [n - a - 0.27, 0.28, It],
      [n - a + 0.07, 0.14, Ra],
    ],
    6,
  )
}
function Ao(/** @type {Mo.Facade} */ t, /** @type {number} */ e, /** @type {number} */ n, a = 0, i = 0.1) {
  t.shaft(
    a,
    i,
    [
      [e - n, 0],
      [e - n + 0.83, 0.26, tm],
      [e - n + 1.23, 0.105, hu],
      [e - n + 1.3, 0.37, It],
      [e - n + 1.51, 0.19, tt],
      [e - 0.19, 0.047, It],
      [e + 0.17, 0.21, $t],
    ],
    6,
  )
}
function F4(/** @type {Mo.Facade} */ t, /** @type {number} */ e, /** @type {number} */ n) {
  let { face, shaft, cascade } = t,
    o = (/** @type {number} */ u) => (2 * u - 1) * Ar,
    s = (/** @type {number} */ u) => e + 1.71 + 0.67 * n * (2 * u - 1) - Math.sin(u * Math.PI) * 2.42
  for (let index = 0; index < 32; index++) {
    let f = index / 32,
      d = (index + 1) / 32
    for (let [h, m] of /** @type {[number,Mo.Palette][]} */ ([
      [0, tt],
      [0.24, It],
    ]))
      face(
        m,
        [o(f), s(f) + h, 0.31],
        [o(d), s(d) + h, 0.31],
        [o(d), s(d) + h + 0.056, 0.31],
        [o(f), s(f) + h + 0.056, 0.31],
      )
    if (index % 4 || index === 0) continue
    let p = s(f)
    ;(shaft(
      o(f),
      0.31,
      [
        [p - 0.19, 0],
        [p + 0.06, 0.101, tt],
        [p + 0.31, 0.058, $t],
        [p + 0.45, 0, tt],
      ],
      5,
    ),
      index % 8 === 0 && Ao(t, p, index === 16 ? 2.82 : 1.94, o(f), 0.31))
  }
  let c = n * (Ar - 1.39),
    l = e + 0.17
  ;(shaft(c, 0.02, [
    [-2, 0],
    [l - 1.6, 0.36, aa],
    [l - 0.72, 0.61, it],
    [l - 0.57, 0.85, It],
    [l - 0.23, 0.99, Ra],
    [l - 0.1, 1.04, tt],
    [l, 1.04, it],
    [l + 0.03, 0, _r],
  ]),
    cascade(c, l + 0.02, 0.86, 0.84))
  for (let u of da) Ya(t, c + 0.74 * u, l - 0.18, 0.61, 0.19, 1.15)
}
function D4(/** @type {Mo.Facade} */ t, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {boolean} */ i) {
  let r = n === 1 || (n === 3 && a === -1),
    o = [7.9, 8.3, 10.6, 6.9, 7.75][n]
  if (r) {
    let u = a > 0 ? [8, 3] : [5, 9]
    ;(Zn(t, 0, e, Ar, o, ec, ...u), F4(t, e, -a))
    return
  }
  Zn(t, 0, e, Ar, o, ec)
  let s = e + o
  Ya(t, 0, s + 0.12, 0, 0.52, 3.14)
  for (let u of da) {
    Ya(t, u * 1.22, s - 0.76, 0.3, 0.19, 1.59)
    let f = (Ar - 0.19) * 0.5
    Zn(t, u * f, e - 2.07, f, 2.95, To)
  }
  Ao(t, e - 1.91, 2.44)
  let c = o * 0.29,
    l = e + o * 0.302
  ;(!i || n === 2 ? am(t, l, c) : Ao(t, l + c, 2.5 + n * 0.61),
    t.shaft(
      0,
      0,
      [
        [l + c - 0.02, 0.17],
        [l + c + 0.45, 0.36, tt],
        [l + c + 0.76, 0.15, it],
        [s - 0.8, 0.14, $t],
        [s + 0.1, 0.5, It],
      ],
      6,
    ))
  for (let u of da) {
    let f = u * (Ar - 0.48)
    t.shaft(f, 0.06, [
      [e - 2.83, 0],
      [e - 2.05, 0.54, it],
      [e - 1.94, 0.52, tt],
      [e - 0.35, 0.46, $t],
      [e, 0.6, It],
    ])
  }
}
/** @param {Mo.Facade} geometry */
function j1({ face, shaft }, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ r, /** @type {boolean} */ o) {
  let s = i - r * 2.86
  shaft(n, a, [
    .../** @type {Mo.Profile} */ (o
      ? [
          [-9.8 - r * 4.81, 0],
          [-8.52, r * 0.48, aa],
          [-7.81, r * 0.37, tt],
          [-6.14, r * 0.86, Mt],
          [-5.97, r * 0.93, It],
          [-5.78, r * 0.91, it],
        ]
      : [[-9, r * 1.17]]),
    [s, r, Mt],
    [s + 0.27, r * 1.21, it],
    [s + 0.38, r * 1.27, It],
    [s + 0.64, r * 0.91, $t],
    [i - 0.72, r * 0.91, aa],
    [i - 0.43, r * 1.12, $t],
    [i - 0.22, r * 1.14, It],
    [i, r, it],
    [i + 4.73 * r, 0, Mt],
  ])
  for (let c of da) {
    let l = n + c * 0.95 * r
    shaft(
      l,
      a + 0.24 * r,
      [
        [s - 0.24, 0],
        [s + 0.55, 0.24 * r, it],
        [i - 0.35, 0.18 * r, $t],
        [i - 0.2, 0.26 * r, tt],
        [i + 2.09 * r, 0, Mt],
      ],
      4,
    )
    let u = n + c * r * 0.17,
      f = a + r * 0.85,
      d = s + 0.57
    ;(face(
      Cr,
      [u - r * 0.065, d, f],
      [u + r * 0.065, d, f],
      [u + r * 0.065, i - 0.86, f],
      [u - r * 0.065, i - 0.86, f],
    ),
      face(Cr, [u - r * 0.065, i - 0.86, f], [u + r * 0.065, i - 0.86, f], [u, i - 0.53, f]))
  }
}
function I4(/** @type {Mo.Facade} */ t, /** @type {number} */ e, /** @type {boolean} */ n) {
  for (let index = 0; index < 11; index++) {
    if (n && ((index + e) % 3 === 0 || index === 5 || index === 0)) continue
    let i = tc + index * 0.5 * Jn,
      r = 4.18 + 6.47 * Math.sin(index * 7.13 + e * 3.21) ** 2,
      o = 1.18 + 0.47 * Math.cos(3.58 * index)
    if ((t.align(e * i, 37.5), j1(t, 0, 0, r, o, n), !n || index % 4 === 0))
      for (let s of da) j1(t, s * 1.95, 1, r * 0.51, 0.69, n)
    index < 10 &&
      !n &&
      (t.align(e * (i + Jn * 0.25), 37.5 * Math.cos(0.25 * Jn)),
      Zn(t, 0, -2.57, 37.5 * Math.sin(0.25 * Jn), 4.69, To))
  }
}
function B4(/** @type {Mo.Facade} */ t, /** @type {number} */ e) {
  let { shaft } = t
  for (let index = 0; index < 5; index++) {
    let i = e * (tc + (index + 0.5) * Jn),
      r = index % 2 === 1 ? 13.7 : 15.25
    ;(t.align(i, 30.4, r, index + 1),
      shaft(
        0,
        0,
        [
          [-2.1, 0],
          [-1.32, 2.9, Mt],
          [-0.59, 4.71, it],
          [-0.17, 5.24, aa],
          [0.02, 5.29, tt],
          [0.31, 4.69, Mt],
          [1.47, 3.85, it],
          [2.65, 2.1, aa],
          [3.41, 1.21, It],
          [4.15, 0, $t],
        ],
        9,
      ))
    for (let index2 = -3; index2 <= 3; index2++) {
      let s = index2 * 1.31,
        c = 1.34 * Math.sin(index2 * 13.48 + index),
        l = 8.04 - Math.abs(index2) * 1.49 + 1.4 * Math.cos(index2 * 5.17 - index),
        u = 0.4 + 0.38 * Math.cos(index2 * 3.14) ** 2
      ;(Ya(t, s, l, c, u, u * 4.67),
        shaft(
          s,
          c,
          [
            [0.1, u],
            [l - 1.74, u, Mt],
            [l - 1.2, u * 0.79, it],
            [l - 0.62, u * 0.71, $t],
            [l - 0.47, u * 0.99, It],
            [l - 0.33, u * 1.02, _r],
            [l, u, $t],
          ],
          6,
        ))
    }
    for (let o of da) (Ya(t, o * 2.17, -0.89, 1.2, 0.58, -2.1), Ya(t, o * 3.89, 0.13, -0.8, 0.34, -1.87))
  }
}
function em(/** @type {Mo.Facade} */ t, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ r) {
  let o = i * 0.52
  t.shaft(
    e,
    n,
    [
      [a, r],
      [a - o * 0.07, r * 1.13, Mt],
      [a - o * 0.09, r * 1.16, It],
      [a - o * 0.16, r * 0.89, it],
      [a - o * 0.7, r * 0.8, Mt],
      [a - o * 0.71, r * 0.85, it],
      [a - o * 0.75, r * 0.83, It],
      [a - o, r * 0.6, Mt],
      [a - o - 0.17, r * 0.62, tt],
      [a - i, 0, it],
    ],
    7,
  )
  for (let s of da) {
    let c = e + s * r * 0.26,
      l = r * 0.038,
      u = n + r * 0.91
    if (
      (t.face(
        Cr,
        [c - l, a - o * 0.25, u],
        [c + l, a - o * 0.25, u],
        [c + l, a - o * 0.58, u],
        [c, a - o * 0.66, u],
      ),
      r > 1.2)
    ) {
      let f = e + s * r * 0.73
      ;(Ya(t, f, a - o * 0.68, n + r * 0.54, r * 0.161, -o * 0.76),
        t.shaft(
          f,
          n + r * 0.54,
          [
            [a, 0.24],
            [a - o * 0.68, 0.13, it],
          ],
          5,
        ))
    }
  }
}
function E4(/** @type {Mo.Facade} */ t) {
  for (let e of [0, Math.PI]) {
    ;(t.align(e, 55, 25, 7),
      Zn(t, 0, 5, 13, 15, ec),
      Zn(t, 0, 4.6, 12.2, 14.8, To),
      e ? Ao(t, 5, 10.5) : am(t, 11.1, 5.46, !0))
    for (let n of da) {
      ;(Zn(t, n * 6.2, 3.2, 6.03, 5.2, To),
        Zn(t, n * 18.3, 3.2, 5.6, 7.4, To),
        Zn(t, n * 18.3, 4.3, 5.6, 7.4, ec))
      for (let a of [13, 23.9]) {
        let i = a === 13 ? 16 : 20
        ;(t.shaft(n * a, 0, [
          [-24, 0],
          [-10, 1.04, Mt],
          [4.73, 1.04, Mt],
          [5.14, 1.31, It],
          [5.46, 1.29, Ra],
          [i - 1, 0.55, Mt],
          [i, 0.67, tt],
        ]),
          Ya(t, n * a, i, 0, 0.71, 6.7))
        for (let r of da) Ya(t, n * a + r * 1.07, 5, 0, 0.26, 7.5)
      }
      for (let index = 1; index < 8; index++) {
        let i = index / 8
        Ao(t, 5 + 15 * i, 1.72 + 1.64 * (index % 2), n * 13 * (1 - i * i))
      }
    }
    ;(Ya(t, 0, 20, 0, 0.61, 3.48),
      t.shaft(0, 0, [
        [-20, 0],
        [-7, 0.45, Mt],
        [5.6, 0.39, it],
        [5.81, 0.61, tt],
      ]))
  }
  for (let index2 = 0; index2 < 31; index2++) {
    let angle = ((index2 + 0.35) * An) / 31
    if (Math.abs(Math.sin(angle)) < 0.29 || index2 % 5 === 0) continue
    t.align(angle, 64 + 8.8 * Math.cos(index2 * 2.37), 0, 8)
    let a = 12 + 16 * Math.sin(index2 * 7.61) ** 4,
      i = 1.7 + Math.sin(index2 * 8.23) * 0.87
    ;(em(t, 0, 0, 9, a, i),
      t.shaft(
        0,
        0,
        [
          [9, i],
          [12, i * 1.6, it],
          [32, i * 1.3, Mt],
          [51, 0, aa],
        ],
        7,
      ))
    for (let r of da) (em(t, r * 2.06, 1, 9, a * 0.71, 0.67), Ya(t, r * 2.06, 9, 1, 0.67, 9))
  }
}
/** @param {import('three').Group} t
 * @param {import('./contracts.ts').ForgeUniforms} e
 * @param {boolean} n
 * @returns {((visible: boolean) => void) | undefined} */
function nm(t, e, n) {
  let a = L4(),
    i = 4.52,
    r = [11.9, 8.72, 10.88, 9.13, 8.84, 12.74]
  for (let s of da) {
    for (let index = 0; index <= 5; index++) {
      let l = tc + index * Jn
      ;(a.align(s * l, pu),
        R4(a, r[index], i, index !== 1 && index !== 3, n),
        index !== 5 &&
          (a.align(s * (l + Jn * 0.5), pu * Math.cos(Jn * 0.5)),
          (!n || (index !== 1 && index !== 3)) && D4(a, i, index, s, n)))
    }
    I4(a, s, n)
  }
  let indexCount2 = a.indexCount
  if (!n) for (let s of da) B4(a, s)
  return (n && E4(a), a.mount(t, e, n, indexCount2))
}
var mu = 2 * Math.PI,
  im = 16,
  ac = mu / im,
  Co = Ue + 0.7,
  rm = [-1, 1],
  pa = [1646903, 0],
  Fa = [3491930, 0],
  _o = [7505816, 0],
  Zt = [10050608, 1],
  Bt = [15117400, 1],
  vu = [14734003, 1],
  nc = [551271, 5],
  Lr = [4121805, 5],
  W4 = [16759896, 2]
function G4() {
  /** @type {number[]} */
  let t = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = []
  function a(/** @type {number[][]} */ s, /** @type {number[][]} */ c, /** @type {Mo.Palette} */ [l, u]) {
    let f = t.length / 3
    for (let d of [...s, ...c]) (t.push(...d), e.push(l >> 16, (l >> 8) & 255, l & 255, u))
    for (let index = 0; index < s.length - 1; index++) {
      let p = f + index,
        h = p + s.length
      ;(s[index] !== s[index + 1] && n.push(p, p + 1, h), c[index] !== c[index + 1] && n.push(h, p + 1, h + 1))
    }
  }
  function i(/** @type {number} */ s, /** @type {number} */ c, /** @type {number} */ l, /** @type {number} */ angle) {
    return [Math.sin(angle) * l + Math.cos(angle) * s, c, Math.cos(angle) * l - Math.sin(angle) * s]
  }
  function r(/** @type {number} */ s) {
    let point = (/** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p) => i(f, d, p, s)
    function l(/** @type {number} */ f, /** @type {Mo.Profile} */ d, /** @type {Mo.Sweep} */ p) {
      let h
      for (let [m, v, x, g] of d) {
        let y =
          v === 0
            ? Array(f + 1).fill(p(0, m, v, g))
            : Array.from(
                {
                  length: f + 1,
                },
                (w, M) => p((mu * M) / f, m, v, g),
              )
        ;(h && a(h, y, /** @type {Mo.Palette} */ (x)), (h = y))
      }
    }
    function u(/** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {Mo.Profile} */ h) {
      l(p, h, (/** @type {number} */ angle, v, /** @type {number} */ x) => point(f + Math.sin(angle) * x, v, d + Math.cos(angle) * x))
    }
    return {
      point,
      strip: a,
      sweep: l,
      finial: u,
    }
  }
  function o() {
    let bufferGeometry = new BufferGeometry()
    return (
      bufferGeometry.setAttribute('position', new ce(t, 3)),
      bufferGeometry.setAttribute('surface', new cr(e, 4)),
      bufferGeometry.setIndex(n),
      bufferGeometry.computeBoundingSphere(),
      bufferGeometry
    )
  }
  return {
    turn: r,
    orbit: i,
    geometry: o,
  }
}
function O4(/** @type {Radial} */ t) {
  let { sweep } = t.turn(0)
  sweep(
    192,
    [
      [-0.015, Ue - 0.024],
      [0.018, Ue, Zt],
      [0.042, 12.69, Bt],
      [0.042, 12.75, pa],
      [0.053, 12.78, Lr],
      [0.095, 12.86, Zt],
      [0.095, 12.98, Fa],
      [0.061, 13.04, vu],
      [-0.04, 13.04, Zt],
      [-0.081, 12.99, Bt],
      [-0.145, 12.96, pa],
      [-0.2, 13, nc],
      [-0.25, 13.06, Bt],
      [-0.44, 13.06, Fa],
      [-0.53, 12.93, Zt],
      [-0.58, 12.92, Bt],
      [-0.71, 12.57, pa],
      [-0.84, 12.36, _o],
      [-0.89, 12.36, Bt],
      [-0.96, 12.07, Fa],
    ],
    (/** @type {number} */ n, /** @type {number} */ a, i) => {
      let r = n < 0.212 || n > mu - 0.212
      return t.orbit(0, r && a > 0 ? -0.013 : a, i, n)
    },
  )
}
function q4(/** @type {Radial} */ t) {
  let { sweep } = t.turn(0)
  sweep(
    192,
    [
      [-0.96, 12.07],
      [-1.11, 11.86, Zt],
      [-1.26, 11.86, Lr],
      [-1.44, 11.8, pa, 0.09],
      [-2.87, 11.21, Fa, 0.36],
      [-3.09, 11.23, _o],
      [-3.17, 11.32, Bt],
      [-3.3, 11.31, Zt],
      [-3.37, 11.03, pa],
      [-3.65, 10.61, nc],
      [-3.71, 10.54, Bt],
      [-5.43, 9.14, pa, 0.19],
      [-6.65, 8.37, Fa, 0.33],
      [-6.95, 8.44, Zt],
      [-7.08, 8.52, Bt],
      [-7.31, 8.25, pa],
      [-7.43, 8.02, Lr],
      [-7.58, 7.86, Zt],
      [-9.41, 4.71, Fa, 0.39],
      [-9.68, 4.46, Bt],
      [-10.41, 4.06, pa],
      [-10.7, 3.83, nc],
      [-11.14, 3.15, Zt],
      [-15.34, 0, pa],
    ],
    (/** @type {number} */ n, a, /** @type {number} */ i, r = 0) => t.orbit(0, a, i - r * (0.5 + 0.5 * Math.cos(48 * n)), n),
  )
}
/** @param {Turn} geometry */
function om({ point, strip }, /** @type {number} */ n, /** @type {Mo.Profile} */ a, /** @type {(t:number,y:number,r:number)=>[number,number,number]} */ i) {
  let r
  for (let [o, s, c] of a) {
    let l = Array.from(
      {
        length: n + 1,
      },
      (u, f) => point(...i(f / n, o, s)),
    )
    ;(r && strip(r, l, /** @type {Mo.Palette} */ (c)), (r = l))
  }
}
function U4(/** @type {Turn} */ t) {
  let e = Co * Math.cos(ac / 2),
    n = Co * Math.sin(ac / 2)
  for (let a of rm)
    om(
      t,
      10,
      [
        [-0.19, -0.27],
        [-0.19, 0.08, pa],
        [-0.11, 0.19, _o],
        [-0.03, 0.19, Bt],
        [0.04, 0.08, Fa],
        [0.19, 0.08, Zt],
        [0.19, -0.27, pa],
        [-0.19, -0.27, Fa],
      ],
      (/** @type {number} */ i, /** @type {number} */ r, /** @type {number} */ o) => [a * (n + r) * (1 - i * i), -3.92 + (3.52 + r) * i, e + o],
    )
  t.finial(0, e, 6, [
    [-2.64, 0],
    [-1.73, 0.15, Bt],
    [-1.4, 0.1, Lr],
    [-1.28, 0.19, Zt],
    [-1.18, 0.21, Bt],
    [-0.65, 0.1, Fa],
    [-0.46, 0.28, Zt],
    [-0.35, 0, vu],
  ])
}
function $4(/** @type {Turn} */ t, /** @type {boolean} */ e) {
  let { finial } = t
  finial(0, Co, 8, [
    [e ? -9.81 : -7.54, 0],
    [-6.27, 0.19, Zt],
    [-6.01, 0.14, Bt],
    [-5.74, 0.32, pa],
    [-5.21, 0.45, Fa],
    [-5.08, 0.44, Bt],
    [-4.82, 0.29, Zt],
    [-4.52, 0.31, Lr],
    [-4.38, 0.49, Bt],
    [-4.21, 0.5, pa],
    [-3.94, 0.41, _o],
    [-3.78, 0.41, Bt],
    [-3.47, 0.27, Fa],
    [-1.57, 0.3, pa],
    [-1.41, 0.45, Zt],
    [-1.31, 0.47, Bt],
    [-0.82, 0.61, Fa],
    [-0.69, 0.62, Zt],
    [-0.61, 0.59, nc],
    [-0.44, 0.77, Bt],
    [-0.24, 0.78, pa],
    [-0.13, 0.75, Zt],
    [-0.075, 0.69, Bt],
    [-0.068, 0, Fa],
  ])
  for (let i of rm)
    finial(i * 0.24, Co + 0.17, 5, [
      [-4.12, 0],
      [-3.65, 0.13, Zt],
      [-3.51, 0.09, vu],
      [-1.4, 0.09, _o],
      [-1.27, 0.13, Bt],
      [-0.98, 0, Zt],
    ])
  ;(finial(0, Co + 0.31, 5, [
    [-3.63, 0],
    [-2.8, 0.117, Zt],
    [-2.71, 0.14, Bt],
    [-2.41, 0.097, W4],
    [-2.01, 0.08, Lr],
    [-1.57, 0, Bt],
  ]),
    om(
      t,
      12,
      [
        [-0.21, -0.18],
        [-0.21, 0.12, pa],
        [-0.16, 0.18, Bt],
        [0.16, 0.18, Fa],
        [0.21, 0.12, Bt],
        [0.21, -0.18, pa],
        [-0.21, -0.18, Zt],
      ],
      (/** @type {number} */ i, r, /** @type {number} */ o) => [r, -7.13 + 4.55 * i + o, 8.05 + 5.28 * i * i],
    ))
}
/** @param {import('three').Group} t
 * @param {import('./contracts.ts').ForgeUniforms} e
 * @param {boolean} n */
function sm(t, e, n) {
  let a = G4()
  ;(O4(a), q4(a))
  for (let index = 0; index < im; index++) {
    let s = index * ac
    ;($4(a.turn(s), index % 2 === 0), U4(a.turn(s + ac / 2)))
  }
  let material = Xs(e)
  n && (material.fragmentShader = Y1)
  let mesh = new Mesh(a.geometry(), material)
  return ((mesh.name = 'Mirror vault'), t.add(mesh), mesh)
}
function H4() {
  let t = seededRandom(58713),
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ i = [],
    /** @type {number[]} */ r = [],
    o = [
      {
        x: 0,
        z: 0,
        t: 0,
      },
    ]
  function s(/** @type {number} */ u, /** @type {number} */ ring, /** @type {number} */ d, p = 0) {
    return Array.from(
      {
        length: d + 1,
      },
      (h, m) => {
        let v = m > 0 && m < d,
          x = (m + (v && p ? 0.66 * (t() - 0.5) : 0)) / d,
          angle = ((u + x) * Math.PI) / 4,
          y = ring + (v ? p * (t() - 0.5) : 0)
        return {
          x: y * Math.sin(angle),
          z: Math.min(root, y * Math.cos(angle)),
          t: x,
          ring,
        }
      },
    )
  }
  function c(/** @type {number} */ u, /** @type {number} */ f, /** @type {Mo.Point} */ position, /** @type {Mo.Point} */ position2, /** @type {Mo.Point} */ position3) {
    let m = (position.x + position2.x + position3.x) / 3,
      v = (position.z + position2.z + position3.z) / 3,
      x = t(),
      g = 0.21 + 0.23 * x,
      y = (position2.z - position.z) * (position3.x - position.x) - (position2.x - position.x) * (position3.z - position.z),
      w = (/** @type {IdleTypes.PlanarPoint} */ position4, /** @type {IdleTypes.PlanarPoint} */ _) => y / Math.hypot(_.x - position4.x, _.z - position4.z)
    function M(/** @type {Mo.Point} */ S, /** @type {Mo.Point} */ _) {
      return S.ring === fn && _.ring === fn
        ? f === fa
          ? u
          : fa
        : S.ring === Ue && _.ring === Ue
          ? -1
          : f !== fa && S.t === _.t && (S.t === 0 || S.t === 1)
            ? (f + 7 + 2 * S.t) % 8
            : f
    }
    let k = M(position, position2),
      z = M(position2, position3),
      P = M(position3, position)
    function b(/** @type {IdleTypes.PlanarPoint} */ position4, /** @type {number} */ _, /** @type {number} */ L, /** @type {number} */ A, /** @type {number} */ R, /** @type {number} */ F) {
      let D = _ ? 0.13 + 0.18 * x : 0
      ;(e.push(position4.x + (m - position4.x) * D, _ ? -g : 0, position4.z + (v - position4.z) * D),
        n.push(m, v, x, f),
        a.push(L, A, R, F),
        i.push(z, P, k))
    }
    let T = e.length / 3
    for (let S of [0, 1]) (b(position, S, w(position2, position3), 0, 0, S), b(position2, S, 0, w(position3, position), 0, S), b(position3, S, 0, 0, w(position, position2), S))
    r.push(T, T + 1, T + 2, T + 3, T + 5, T + 4)
    function C(/** @type {IdleTypes.PlanarPoint} */ S, /** @type {IdleTypes.PlanarPoint} */ _, /** @type {number} */ L) {
      let A = e.length / 3
      ;(b(S, 0, 0, 0, L, 2),
        b(_, 0, 1, 0, L, 2),
        b(_, 1, 1, 1, L, 2),
        b(S, 1, 0, 1, L, 2),
        r.push(A, A + 3, A + 1, A + 1, A + 3, A + 2))
    }
    ;(C(position, position2, k), C(position2, position3, z), C(position3, position, P))
  }
  for (let index = 0; index < 8; index++) {
    let d = function (/** @type {number} */ p, /** @type {[number,number,number?]} */ ...h) {
        let m = s(index, ...h),
          v = 0,
          x = 0
        for (; v < f.length - 1 || x < m.length - 1;) {
          let g = f[v],
            y = m[x],
            w = f[v + 1]?.t ?? 1 / 0,
            M = m[x + 1]?.t ?? 1 / 0
          c(index, p, g, y, w < M ? f[++v] : m[++x])
        }
        f = m
      },
      f = o
    ;(d(fa, 1.68, 2, 0.7),
      d(fa, fn, 8),
      d(index, 4.67, 3, 1.1),
      d(index, 6.41, 4, 1.24),
      d(index, 8.37, 5, 1.34),
      d(index, 10.26, 5, 1.12),
      d(index, 11.55, 8, 0.86),
      d(index, Ue, 18))
  }
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(e, 3)),
    bufferGeometry.setAttribute('piece', new ce(n, 4)),
    bufferGeometry.setAttribute('facet', new ce(a, 4)),
    bufferGeometry.setAttribute('neighbor', new Pd(i, 3)),
    bufferGeometry.setIndex(r),
    bufferGeometry
  )
}
var cm = `
  uniform vec4 uFault; // strength, seconds, inverted fall, reduced motion
  varying vec3 vPoint;
  varying vec4 vFacet;
  varying vec3 vSplit;
  varying vec3 vState; // seed, detached, age
`,
  V4 = `
  ${cm}
  uniform float uFractureDepth[${fa + 1}];
  uniform vec3 uPlayer;
  attribute vec4 piece;
  attribute vec4 facet;
  attribute vec3 neighbor;

  mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  float exposed(float id) {
    if (id < 0.) return .41;
    return smoothstep(${Pn},.33,uFractureDepth[int(id)]);
  }

  void main() {
    float depth = uFractureDepth[int(piece.w)];
    bool released = depth > ${Pn};
    bool wall = facet.w > 1.5;
    vec3 p = position;
    float seed = piece.z;
    float age = 0.;
    vSplit = vec3(0.);
    if (!released) {
      // The live mirror owns the intact face and its stress lines.
      // Only draw the exposed edge where a neighbor has fallen away.
      if (wall) vSplit = vec3(exposed(facet.z));
      else if (facet.w == 0.) {
        vSplit = vec3(exposed(neighbor.x),exposed(neighbor.y),exposed(neighbor.z));
        p.y += .0015;
      }
      if (max(vSplit.x,max(vSplit.y,vSplit.z)) <= .0) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
    } else {
      float delay = .042*seed+.005*length(piece.xy);
      float t = clamp((depth-${Pn})/(1.-${Pn}),0.,1.);
      age = max(0.,(t-delay)/(1.-delay));
      if (age >= .999) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      float hash = fract(seed*31.42);
      float fall = age*age;
      vec3 center = vec3(piece.x,0.,piece.y);
      p -= center;
      if (uFault.w > .5) {
        p *= 1.-smoothstep(.0,.47,age);
        center.y -= age*.91;
      } else {
        float spin = age*(.6+2.*age);
        p.xy = turn((hash-.5)*3.8*spin)*p.xy;
        p.yz = turn((seed-.5)*4.6*spin)*p.yz;
        vec2 axis = normalize(piece.xy);
        if (uFault.z > .5) {
          // Peel outwards as the inverted sky pulls the glass up. Narrow
          // the stones before they cross the player's line of sight.
          center.xz += axis*(2.*age+fall*(5.+5.*seed));
          center.xz = turn(-fall*.51)*center.xz;
          center.y += age*(.58+hash)+fall*(4.+4.9*seed);
          vec3 dir = uPlayer+vec3(0.,.85,0.)-cameraPosition;
          float k = clamp(dot(center-cameraPosition,dir)/max(.01,dot(dir,dir)),0.,1.);
          float clearance = distance(center,cameraPosition+k*dir);
          p *= 1.-smoothstep(.06,.27,age)*(1.-smoothstep(.25,1.9,clearance));
          p *= 1.-smoothstep(.02,1.,sqrt(age));
        } else {
          center.xz += age*vec2(seed-.5,hash-.5)*1.9-axis*fall*2.1;
          center.y -= age*(.72+hash)+fall*(7.+3.6*seed);
          p *= 1.-smoothstep(.37,1.,age);
        }
      }
      p += center;
    }
    vState = vec3(seed,released ? 1. : 0.,age);
    vFacet = facet;
    vPoint = (modelMatrix*vec4(p,1.)).xyz;
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  N4 = `
  ${cm}
  uniform samplerCube uSky;
  uniform sampler2D uNoise;
  uniform vec3 uSource;

  void main() {
    float seed = vState.x;
    float age = vState.z;
    bool wall = vFacet.w > 1.5;
    bool loose = vState.y > .5;
    vec3 ice = mix(vec3(.24,.59,1.),vec3(.59,.23,1.),uFault.z);
    vec3 deep = mix(vec3(.023,.063,.24),vec3(.135,.022,.27),uFault.z);
    float grain = texture2D(uNoise,vPoint.xz*.019+seed).r;
    float flow = dot(vPoint,vec3(.83,.61,-.53))+grain*.56-uFault.y*1.9;
    float streak = pow(.5+.5*cos(flow*3.6+9.*seed),7.);
    float shimmer = .27+.62*grain+streak*(1.-uFault.w);
    vec3 gap = vFacet.xyz;
    if (!loose && !wall) gap += 10.*(1.-step(.0001,vSplit));
    float d = wall ? min(vFacet.y,1.-vFacet.y)*.28 : min(gap.x,min(gap.y,gap.z));
    float edge = 1.-smoothstep(.001,.006+fwidth(d)*.75,d);
    float bloom = exp(-23.*d);
    vec3 c;
    float alpha = 1.;
    if (!loose && !wall) {
      float split = d == gap.x ? vSplit.x : d == gap.y ? vSplit.y : vSplit.z;
      float trace = smoothstep(.25,.83,grain+.23*seed);
      float branch = abs(d-.19*max(0.,grain-.36));
      float fork = (1.-smoothstep(.0,.004+.6*fwidth(branch),branch))*smoothstep(.52,.82,grain);
      float light = (edge*(.14+.47*trace)+.22*fork+.16*bloom)*split*shimmer*(.38+seed);
      alpha = min(1.,light*uFault.x);
      if (alpha < .003) discard;
      c = mix(ice,vec3(1.),.38*streak+.19*edge);
    } else {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 eye = normalize(cameraPosition-vPoint);
      vec3 ray = reflect(-eye,n);
      float sun = max(0.,dot(ray,normalize(uSource-vPoint)));
      float sheen = pow(1.-abs(dot(n,eye)),3.);
      c = textureCube(uSky,ray).rgb*vec3(.84,1.03,1.27);
      c += vec3(1.,.93,.81)*(.21*pow(sun,17.)+4.*pow(sun,160.));
      c += deep*(.12+.49*sheen)+ice*(.087*sheen+.027*grain);
      if (wall) {
        float stria = vFacet.x*6.+vFacet.y*.72+2.*grain+21.*seed;
        float vein = pow(.5+.5*cos(stria*6.),9.);
        c = .45*c+deep*(.21+grain)+ice*(.013+.19*vein)*shimmer*(1.-vFacet.y);
      }
      float rim = (.073+.16*seed+.33*exp(-age*7.))*shimmer;
      if (!loose) rim *= vSplit.x;
      c += ice*(edge+.29*bloom)*rim;
      c *= 1.-smoothstep(.67,1.,age);
    }
    gl_FragColor = vec4(c,alpha);
    ${ie}
  }`
/** @param {import('three').Scene} t
 * @param {import('./contracts.ts').ForgeUniforms} e
 * @param {import('three').Texture} n */
function lm(t, e, n) {
  qs(e)
  let a = /** @type {Mo.Broken & import("./contracts.ts").ForgeUniforms} */ (e).uFault.value,
    i = /** @type {Mo.Broken & import("./contracts.ts").ForgeUniforms} */ (e).uFractureDepth.value,
    shaderMaterial = new ShaderMaterial({
      uniforms: {
        ...e,
        uSky: {
          value: n,
        },
      },
      vertexShader: V4,
      fragmentShader: N4,
      transparent: !0,
    }),
    mesh = new Mesh(H4(), shaderMaterial)
  ;((mesh.name = 'Shattered Future glass'),
    (mesh.frustumCulled = !1),
    (mesh.position.y = groundOffset),
    (mesh.renderOrder = -1),
    (mesh.visible = !1),
    t.add(mesh))
  /** @param {import('./contracts.ts').Fracture | null | undefined} c */
  let s = (c, l = !1) => {
    if (!c || c.strength <= 0) {
      a.x > 0 && ((mesh.visible = !1), a.set(0, 0, 0, 0), i.fill(0))
      return
    }
    ;(i.set(c.depth), a.set(c.strength, l ? 0 : c.clock, +(c.tier === 'nightmare'), +l), (mesh.visible = !0))
  }
  return (
    (s.dispose = () => {
      ;(mesh.removeFromParent(), mesh.geometry.dispose(), shaderMaterial.dispose())
    }),
    s
  )
}

export { nm, sm, lm }
