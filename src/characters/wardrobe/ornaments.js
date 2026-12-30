// 饰品和武器细部造型。
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as THREE from 'three' */
import { outfits } from '../../config/outfits.js'
import {
  Ma as ln,
  Nd as QuadraticBezierCurve3,
  Vc as Color,
  ae as MeshStandardMaterial,
  dd as Z,
  fd as BufferGeometry,
  j as ut,
  nd as Mesh,
  oa as an,
  qa as cn,
  qd as DataTexture,
} from '../../vendor/three-webgl.js'
import { Q, basis, G, Ye, ve, ht, abs3, cos3, sin3, N } from './armor.js'

/** @typedef {readonly [number, number, number]} Point */
/** @typedef {ReturnType<ReturnType<typeof vo>['panel']>} PatternPen */
function Nr() {
  let /** @type {number[]} */ n = [],
    /** @type {number[]} */ o = [],
    /** @type {number[]} */ r = [],
    color = new Color()
  /** @param {(u:number, v:number) => THREE.Vector3} f @param {(u:number, v:number) => number} [p] */
  function t(/** @type {number} */ s, /** @type {number} */ l, f, /** @type {number} */ u, p = () => 1) {
    let h = n.length / 3
    for (let index = 0; index <= l; index++)
      for (let index2 = 0; index2 <= s; index2++) {
        let g = index2 / s,
          w = index / l,
          position = f(g, w)
        if ((color.setHex(u).multiplyScalar(p(g, w)), n.push(position.x, position.y, position.z), o.push(color.r, color.g, color.b), !index || !index2))
          continue
        let x = h + (index - 1) * (s + 1) + index2 - 1,
          b = x + s + 1
        r.push(x, x + 1, b, b, x + 1, b + 1)
      }
  }
  /** @param {Point} s @param {Point} l @param {Point} f @param {Point} u */
  function e(s, l, f, u, /** @type {number} */ p, h = 5) {
    let quadraticBezierCurve3 = new QuadraticBezierCurve3(Q(...s), Q(...l), Q(...f)),
      m = Q(...u),
      g = quadraticBezierCurve3.getTangent(0.5).cross(m).multiplyScalar(0.28)
    t(
      2,
      h,
      (/** @type {number} */ w, /** @type {number} */ y) => {
        let x = 0.008 + (1 - y) * (0.26 + 3.1 * y),
          b = w === 0.5 ? g : m
        return quadraticBezierCurve3.getPoint(y).addScaledVector(b, x * (w === 0 ? -1 : 1))
      },
      p,
      (/** @type {number} */ w, /** @type {number} */ y) => (w === 0.5 ? 1.55 : 0.55) * (0.6 + y),
    )
  }
  function c(/** @type {Point} */ s, /** @type {number} */ l, /** @type {number} */ f, /** @type {number} */ u) {
    let [p, h, d] = s
    t(
      4,
      2,
      (/** @type {number} */ m, /** @type {number} */ g) => {
        let w = g === 0.5 ? l : 0.02
        return Q(p + w * sin3(m * N * 2), h + f * (2 * g - 1), d + w * cos3(m * N * 2))
      },
      u,
      (/** @type {number} */ m, /** @type {number} */ g) => (m === 0 ? 2.8 : 0.42) + g * 0.7,
    )
  }
  function i() {
    let bufferGeometry = new BufferGeometry()
    return (
      bufferGeometry.setAttribute('position', new Z(n, 3)),
      bufferGeometry.setAttribute('color', new Z(o, 3)),
      bufferGeometry.setIndex(r),
      bufferGeometry.computeVertexNormals(),
      bufferGeometry
    )
  }
  return {
    surface: t,
    plume: e,
    jewel: c,
    finish: i,
  }
}
/** @param {ReturnType<typeof Nr>} tools */
function Er({ surface, jewel }, /** @type {string} */ r, /** @type {ContractsTypes.Livery} */ a) {
  let t = r === 'greatsword' || r === 'fists',
    e = r === 'gunner' || r === 'dual-swords',
    c = 9983781,
    hex = new Color(a.cloth).lerp(new Color(2431276), 0.75).getHex()
  function s(/** @type {number} */ f, /** @type {number} */ u, p = 0) {
    let h = abs3(f),
      d = sin3(u * N),
      m = 5.95 + 1.77 * d + 1.44 * u,
      g = 1.36 * f,
      w = (m + p) * sin3(g),
      y = (e ? 6.4 : 5.1) * h ** 1.18,
      x = -9.5 + 22.4 * u + y * (1 - u) ** 2 - 4.2 * h ** 1.65 * u,
      b = 7.35 + 3.15 * d - 0.23 * u,
      M = (0.35 + 0.32 * d) * (1 - h) ** 6
    return Q(w, x, 1.65 + (b + p) * cos3(g) + M)
  }
  surface(
    20,
    12,
    (/** @type {number} */ f, /** @type {number} */ u) => s(2 * f - 1, u),
    Ye,
    (/** @type {number} */ f, /** @type {number} */ u) => (1 - 0.4 * (2 * f - 1) ** 4) * (0.72 + 0.24 * u),
  )
  for (let f of ht) {
    let u = function (/** @type {[number,number]} */ h, /** @type {[number,number]} */ d, /** @type {[number,number]} */ m, /** @type {number} */ g, /** @type {number} */ w, /** @type {number} */ y, x = 6) {
      let quadraticBezierCurve3 = new QuadraticBezierCurve3(Q(...h, 0), Q(...d, 0), Q(...m, 0)),
        M = g >= 0.04
      surface(
        M ? 2 : 1,
        x,
        (/** @type {number} */ v, /** @type {number} */ k) => {
          let { x: z, y: P } = quadraticBezierCurve3.getPoint(k),
            tangent = quadraticBezierCurve3.getTangent(k),
            A = 0.03 + sin3(N * k),
            S = (2 * v - 1) * g * A,
            _ = v === 0.5 ? 0.13 * A : 0
          return s(f * (z - tangent.y * S), P + tangent.x * S * 0.6, y + _)
        },
        w,
        (/** @type {number} */ v) => (v === 0.5 ? 1.4 : v ? 0.87 : 0.38),
      )
    }
    if (
      (surface(20, 1, (/** @type {number} */ h, /** @type {number} */ d) => s(2 * h - 1, f > 0 ? 1 : 0, -2.1 * d), 4401700),
      surface(20, 1, (/** @type {number} */ h, /** @type {number} */ d) => s(2 * h - 1, f > 0 ? 1 - 0.02 * d : 0.016 * d, 0.16), G),
      surface(1, 12, (/** @type {number} */ h, /** @type {number} */ d) => s(f * (1 - 0.04 * h), d, 0.2), G),
      t)
    ) {
      ;(u([0.015, 0.87], [0.25, 0.61], [0.82, 0.94], 0.042, G, 0.34),
        u([0.034, 0.56], [0.26, 0.77], [0.79, 0.82], 0.021, c, 0.2),
        u([0.034, 0.56], [0.16, 0.785], [0.74, 0.82], 0.012, G, 0.34),
        u([0.49, 0.74], [0.37, 0.62], [0.27, 0.59], 0.025, a.trim, 0.29),
        u([0.075, 0.03], [0.2, 0.32], [0.61, 0.55], 0.012, c, 0.22),
        u([0.61, 0.55], [0.81, 0.66], [0.91, 0.87], 0.04, G, 0.24),
        u([0.42, 0.41], [0.67, 0.42], [0.86, 0.32], 0.016, G, 0.18))
      continue
    }
    let p = (/** @type {number} */ h) => 0.27 + 0.69 * h + 0.09 * sin3(2 * N * h)
    ;(surface(
      3,
      9,
      (/** @type {number} */ h, /** @type {number} */ d) => {
        let m = p(d)
        return s(f * (m + (0.98 - m) * h), 0.02 + 0.81 * d, 0.11 + 0.13 * sin3(N * h))
      },
      hex,
      (/** @type {number} */ h, /** @type {number} */ d) => 0.42 + h + d * 0.4,
    ),
      surface(
        2,
        9,
        (/** @type {number} */ h, /** @type {number} */ d) => s(f * (p(d) + 0.043 * h), 0.02 + 0.81 * d, h === 0.5 ? 0.34 : 0.2),
        G,
        (/** @type {number} */ h) => (h === 0.5 ? 1.5 : 0.46),
      ),
      u([0.52, 0.14], [0.83, 0.24], [0.91, 0.59], 0.039, a.trim, 0.3),
      u([0.15, 0.08], [0.23, 0.32], [0.67, 0.51], 0.021, c, 0.19),
      u([0.025, 0.39], [0.19, 0.58], [0.95, 0.74], 0.093, hex, 0.28, 10),
      u([0.025, 0.39], [0.21, 0.66], [0.95, 0.74], 0.042, G, 0.43, 10),
      u([0.09, 0.52], [0.43, 0.86], [0.84, 0.86], 0.034, c, 0.21),
      u([0.24, 0.67], [0.36, 0.81], [0.19, 0.92], 0.024, G, 0.25),
      u([0.46, 0.59], [0.58, 0.47], [0.39, 0.43], 0.023, G, 0.31),
      u([0, 0.46], [0.22, 0.62], [0, 0.84], 0.047, G, 0.34))
  }
  if (t) return
  let l = s(0, 0.618, 0.27)
  ;(jewel(l.toArray(), 1.04, 2.31, c), (l.z += 0.54), jewel(l.toArray(), 0.78, 1.65, a.glow))
}
/** @param {ReturnType<typeof Nr>} tools */
function Lr({ plume, jewel }, /** @type {ContractsTypes.Livery} */ r) {
  for (let a of ht) {
    for (let index = 0; index < 6; index++)
      plume(
        [8 * a, 3 + index, 5],
        [17 * a, 3 + 2 * index, -9],
        [(19 - index) * a, 5 + index * 4, -22 + 2 * index],
        [1.5 * a, -3.3, -0.6],
        index % 3 ? Ye : G,
      )
    ;(plume([6 * a, -1, 8], [12 * a, 9, 6], [14 * a, 21, -2], [1.8 * a, -1, 1.9], G),
      plume([0, 8, 11.3], [7 * a, 13, 12], [12 * a, 9, 2], [0, 1.8, 0], G),
      plume([0, 7, 11.7], [2 * a, 14, 11.5], [7 * a, 17, 7], [1.4 * a, 0, 0.8], G),
      jewel([10 * a, 6, 6], 1.4, 2.9, r.glow))
  }
  ;(jewel([0, 11, 11.5], 2.3, 6.2, G), jewel([0, 11, 13.2], 1.1, 2.5, 16774320))
}
/** @param {ReturnType<typeof Nr>} tools */
function Or({ surface, plume, jewel }, /** @type {ContractsTypes.Livery} */ a) {
  function t(/** @type {number} */ e, /** @type {number} */ c) {
    return Q(c * sin3(e), 7 + c * cos3(e), -12 - 0.28 * c * cos3(e))
  }
  for (let e of [16.5, 17.7]) surface(48, 1, (/** @type {number} */ c, /** @type {number} */ i) => t(2 * N * c, e + 0.52 * i), e < 17 ? G : ve)
  for (let index = 0; index < 16; index++) {
    let c = (index * N) / 8,
      i = (/** @type {number} */ s) => t(c, s).toArray()
    ;(plume(i(14), i(17), i(index % 2 ? 19 : 21), [cos3(c), -sin3(c), 0], ve, 3),
      index % 4 === 0 && jewel(i(18), 0.84, 1.7, a.glow))
  }
  for (let e of ht) {
    for (let index2 = 0; index2 < 6; index2++) {
      let i = (index2 * N) / 3
      plume(
        [11 * e, 5, 3],
        [12 * e, 5 + 3 * sin3(i), 3 + 3 * cos3(i)],
        [14 * e, 5 + 7 * sin3(i), 3 + 7 * cos3(i)],
        [0, cos3(i), -sin3(i)],
        G,
        3,
      )
    }
    ;(jewel([12 * e, 5, 3], 1.8, 2.3, ve),
      jewel([10 * e, -4, 4], 1.4, 2.8, a.glow),
      plume([10 * e, 4, 4], [10 * e, 1, 4], [10 * e, -4, 4], [0.32, 0, 0], G, 3))
  }
  jewel([0, 8, 11.55], 1, 2.5, a.glow)
}
/** @param {ReturnType<typeof Nr>} tools */
function Dr({ surface, plume, jewel }, /** @type {ContractsTypes.Livery} */ a, /** @type {boolean} */ t) {
  function e(/** @type {number} */ i, /** @type {number} */ s, l = 0) {
    let f = abs3(i),
      u = 1.45 * f,
      p = 0.69 * cos3(i * N * 5 + s * 3) + 0.42 * sin3(i * 22 - 4 * s),
      d = (14.1 + 2 * f ** 3 + l + p + 1.2 * sin3(N * s)) * sin3(1.45 * i) * (1 - s ** 5 * 0.14),
      m = -16 + (29.2 + 6 * sin3(N * s) + l + p) * cos3(u) * (1 - s ** 3) - 4 * f * (1 - s) ** 4,
      g = 16 - 6 * f - (29 - 7 * f) * sin3(1.57 * s) + 1.3 * s * p + l * cos3(N * s)
    return Q(d, m, g)
  }
  ;(surface(
    24,
    12,
    (/** @type {number} */ i, /** @type {number} */ s) => e(2 * i - 1, s),
    a.cloth,
    (/** @type {number} */ i, /** @type {number} */ s) => 0.84 + 0.46 * cos3(10 * N * i + s * 3),
  ),
    surface(24, 1, (/** @type {number} */ i, /** @type {number} */ s) => e(2 * i - 1, 0, -1.8 * s), 1380638))
  for (let i of [0, 0.042]) surface(24, 1, (/** @type {number} */ s, /** @type {number} */ l) => e(2 * s - 1, i + 0.017 * l, 0.24), a.trim)
  let position = e(0, 0.79, 0.45)
  ;(jewel(position.toArray(), 1.9, 3.3, a.trim), jewel([position.x, position.y, position.z - 1.2], 1.2, 2.2, a.glow))
  for (let i of ht) {
    for (let s of [0.75, 0.8])
      surface(
        12,
        1,
        (/** @type {number} */ l, /** @type {number} */ f) => {
          let u = t ? 1 - (1 - l) ** 2 : l ** 1.8
          return e(i * l * 0.67, s - 0.19 * u + 0.012 * f, 0.62)
        },
        a.trim,
      )
    if (t) {
      for (let index = 0; index < 2; index++)
        surface(
          2,
          14,
          (/** @type {number} */ l, /** @type {number} */ f) => {
            let u = f * 14 + N * index
            return Q(i * (8.3 + 0.72 * cos3(u) + l * 1.7), 4 - 21 * f, 7 + 0.75 * sin3(u) + 2 * f)
          },
          ve,
          (/** @type {number} */ l) => 0.95 - 0.8 * l,
        )
      jewel([9.2 * i, -16, 9], 1.6, 1.8, G)
    } else
      for (let index2 = 1; index2 <= 4; index2++) {
        let l = (i * index2) / 7,
          f = e(l, 0.148),
          { x: u, y: p, z: h } = f
        ;(plume(
          e(l, 0.155, -1.2).toArray(),
          [u, p + 3, h - 1],
          [u + 3 * i, p + 7, h - 3 - index2],
          [i * 1.6, -1.1, 1],
          a.trim,
        ),
          jewel(e(l, 0.14, 1).toArray(), 1.1, 1.9, a.glow))
      }
  }
  if (t) {
    let i = e(0.47, 0.22)
    for (let index3 = 0; index3 < 5; index3++)
      plume(
        i.toArray(),
        [18, 9 + 3.7 * index3, -1],
        [21 - index3, 7 + 4 * index3, -15],
        [1.9, -2.8, -0.8],
        index3 === 0 ? Ye : index3 % 2 ? 2315947 : 2398414,
      )
    ;(jewel(i.toArray(), 3.1, 3.9, G), jewel(e(0.47, 0.22, 2).toArray(), 1.8, 2.6, a.glow))
    for (let s of ht) surface(12, 1, (/** @type {number} */ l, /** @type {number} */ f) => e(s * (0.02 + l * 0.62), 0.04 + sin3(N * l) * 0.13 + 0.013 * f, 0.3), G)
  } else
    (surface(
      24,
      2,
      (/** @type {number} */ i, /** @type {number} */ s) => e((2 * i - 1) * 0.67, 0.12 + 0.058 * s, 0.48),
      a.trim,
      (i, /** @type {number} */ s) => (s === 0.5 ? 1.4 : 0.55),
    ),
      jewel(e(0, 0.145, 0.8).toArray(), 2, 4, a.trim),
      jewel(e(0, 0.145, 2).toArray(), 1.3, 2.4, a.glow))
}
/** @param {ReturnType<typeof Nr>} tools */
function Ur({ surface, plume, jewel }, /** @type {ContractsTypes.Livery} */ a, /** @type {boolean} */ t) {
  let c = t ? 12199477 : G,
    i = t ? 15 : 16
  ;(surface(
    18,
    8,
    (/** @type {number} */ s, /** @type {number} */ l) => {
      let f = 2 * N * s + l * 1.5,
        u = (5 + 0.55 * cos3(f * 6)) * (0.01 + sin3(N * l))
      return Q(u * cos3(f), i + (l - 0.5) * 12, -3 - 8 * l + u * sin3(f))
    },
    2563366,
    (/** @type {number} */ s) => 0.9 + 0.48 * cos3(N * 12 * s),
  ),
    surface(
      16,
      2,
      (/** @type {number} */ s, /** @type {number} */ l) => Q(5.3 * cos3(2 * N * s), i - 3 + l * 1.8, -7 + 5.3 * sin3(2 * N * s)),
      c,
      (s, /** @type {number} */ l) => (l === 0.5 ? 0.6 : 1.25),
    ))
  for (let s of ht)
    (plume([s, 12, 8], [8 * s, 12, 12], [9 * s, -4, 10], [1.4 * s, -0.6, 0.4], 2563366),
      t
        ? (plume([s, 15, -9], [13 * s, 22, -20], [6 * s, -12, -34], [3, 3, 0], 2563366, 8),
          plume([s, 15, -8], [5 * s, 18, -23], [14 * s, -16, -38], [2.5, 0, 0.6], c, 8))
        : (plume([0, 6, 11.9], [5 * s, 9, 11.8], [5 * s, 14, 10], [0.9 * s, -1, 0.4], G),
          plume([4 * s, 5, 10.7], [8 * s, 10, 8.9], [9 * s, 15, 4], [1.2, -0.5, 0.3], G),
          plume([0, 16, -6], [9 * s, 19, -10], [12 * s, 4, -22], [0.6, 1.2, 0.6], G)))
  t || jewel([0, 9, 11.25], 1.15, 3.3, a.glow)
}
/** @param {ReturnType<typeof Nr>} tools */
function Gr({ surface, plume }, /** @type {boolean} */ r) {
  let a = r ? [1445655, 2693922, 4665654] : [6779790, 11055044, 15330808],
    t = a[0]
  surface(
    28,
    9,
    (/** @type {number} */ c, /** @type {number} */ i) => {
      let s = 2 * N * c,
        l = (1 - i) * (1.6 - 0.59 * cos3(s))
      return Q(9.7 * sin3(s) * sin3(l), 6 + 11.4 * cos3(l), 10.7 * cos3(s) * sin3(l) - 1.3)
    },
    t,
    (/** @type {number} */ c, /** @type {number} */ i) => 0.7 + 0.26 * i + 0.18 * sin3(N * 28 * c),
  )
  function e(/** @type {Point} */ c, /** @type {Point} */ i, /** @type {Point} */ s, /** @type {Point} */ l, /** @type {number} */ f) {
    let quadraticBezierCurve3 = new QuadraticBezierCurve3(Q(...c), Q(...i), Q(...s)),
      p = Q(...l),
      h = quadraticBezierCurve3.getTangent(0.5).cross(p).multiplyScalar(0.68)
    ;(h.dot(quadraticBezierCurve3.getPoint(0.5).sub(Q(0, 7, 0))) < 0 && h.negate(),
      surface(
        4,
        7,
        (/** @type {number} */ d, /** @type {number} */ m) => {
          let g = (1 - m) ** 0.72 * (0.6 + 2.8 * m) + 0.005
          return quadraticBezierCurve3
            .getPoint(m)
            .addScaledVector(p, (2 * d - 1) * g)
            .addScaledVector(h, (0.2 + sin3(d * N)) * g)
        },
        a[f],
        (/** @type {number} */ d, /** @type {number} */ m) => (0.52 + 0.7 * m) * (0.62 + 0.84 * sin3(N * d) + 0.28 * cos3(d * N * 4)),
      ))
  }
  for (let index = -5; index <= 5; index++) {
    let i = index * 1.57,
      s = 15.3 - 0.43 * abs3(i),
      l = 10.7 - abs3(i) * 0.85 + 2.2 * cos3(index * 2.6),
      f = 2.9 + 2.4 * sin3(index * 7.9),
      u = -13 - 2.2 * cos3(index)
    ;(e(
      [i, s - 4, 7.2],
      [i - 1.1, s + 7.3, 1.2],
      [i * 1.12 + f, l, u],
      [1.97, -0.13 * i, 0.32],
      1 + (abs3(index) % 2),
    ),
      plume(
        [i, s - 3.1, 8.1],
        [i - 2.2, s + 8.2, 1.4],
        [i + f * 1.26, l + 1.9, u - 0.6],
        [0.47, -0.07 * i, 0.1],
        a[2],
        7,
      ))
  }
  for (let c of ht) {
    for (let index2 = 0; index2 < 7; index2++) {
      let s = 12 - index2 * 2.18,
        l = -13.7 - 2.8 * sin3(index2),
        f = s - 5.7 + 2.8 * cos3(index2 * 2.6)
      ;(e(
        [c * 7.6, s, 4.7],
        [c * (12.4 - 0.22 * index2), s + 1.3, -4.4],
        [c * (8.6 + 1.9 * cos3(index2 * 2)), f, l],
        [0.25 * c, 1.9, 0.32],
        (index2 % 2) + 1,
      ),
        plume([c * 7.7, s, 5.1], [c * 13.8, s + 1.8, -4], [c * 9.6, f - 0.6, l], [0.21 * c, 0.43, 0.28], a[2], 8))
    }
    ;(e([c * 2.4, 13, 6.8], [c * 9.7, 16.2, 11.5], [c * 8.6, 1.4, 8.3], [1.24, -1.15, 0.32], 1),
      e([c * 6.6, 9, 6.7], [c * 11, 6.3, 6.6], [c * 8.85, -3, 4], [0.96, -0.2, 1.07], 2),
      plume([c * 3.3, 13, 8], [c * 11, 15, 13.5], [c * 7.4, 1, 9.6], [0.56, -0.61, 0.21], a[1], 9))
  }
  if (!r) {
    e([-3, 14, 6.3], [3, 18, 15], [6.5, 6.6, 9.2], [1.75, -1.8, 0.4], 2)
    return
  }
  surface(
    40,
    8,
    (/** @type {number} */ c, /** @type {number} */ i) => {
      let s = c * 2 * N,
        l = 0.24 * sin3(i * 4 * N + s)
      return Q((10.2 + l) * sin3(s), 8.4 + 5.6 * i - 1.2 * cos3(s) + 0.95 * sin3(s), (12.18 + l) * cos3(s) - 0.34)
    },
    12067850,
    (/** @type {number} */ c, /** @type {number} */ i) => 0.75 + 0.32 * sin3(4 * N * i + 2 * N * c),
  )
  for (let c of ht)
    (surface(
      24,
      2,
      (/** @type {number} */ i, /** @type {number} */ s) => {
        let l = c * i * 2.25,
          f = 11.1 - 1.2 * cos3(l) + 0.95 * sin3(l) + 1.02 * sin3(6 * l)
        return Q(10.65 * sin3(l), f + (s - 0.5) * 0.64, 12.69 * cos3(l) - 0.33)
      },
      G,
      (i, /** @type {number} */ s) => (s === 0.5 ? 1.6 : 0.56),
    ),
      plume([0, 11, -11], [c * 11, 15, -23], [c * 15, c * 6, -37], [1.3, 1.51, -0.44], 14629641, 9))
}
/** @param {ReturnType<typeof Nr>} tools */
function Qr({ plume, jewel, surface }, /** @type {ContractsTypes.Livery} */ a, /** @type {string} */ t) {
  let e = t === 'hammer',
    c = t === 'spear' ? 9901360 : a.cloth
  if (e)
    for (let i of ht)
      surface(
        10,
        14,
        (/** @type {number} */ s, /** @type {number} */ l) => {
          let f = 2 * N * s,
            u = (1 - l) * (3 + 0.33 * cos3(N * 14 * l))
          return Q(i * (7 + 6 * sin3(l * N * 0.8) + u * cos3(f)), 6 + 14 * l, 7 + u * sin3(f) - 9 * l * l)
        },
        a.trim,
        (/** @type {number} */ s, /** @type {number} */ l) => 0.63 + 0.4 * cos3(N * 14 * l) + 0.32 * cos3(2 * N * s),
      )
  surface(
    32,
    4,
    (/** @type {number} */ i, /** @type {number} */ s) => {
      let l = i * 2 * N
      return Q(10.7 * sin3(l), 9 + s * 1.7 - 2 * cos3(l), 11.8 * cos3(l))
    },
    a.trim,
    (i, /** @type {number} */ s) => 0.82 + 0.35 * cos3(4 * N * s),
  )
  for (let i of ht)
    (jewel([i * 9, 7, 6], 1.6, 2.9, a.trim),
      jewel([i * 9, 7, 7], 0.92, 1.86, a.glow),
      e ||
        (plume([8 * i, 5, 8], [15 * i, 8, 2], [12 * i, 18, -8], [1.6 * i, -0.9, 1], a.trim),
        plume([9 * i, 6, 5], [15 * i, 10, -4], [15 * i, 12, -18], [1, -2, -0.75], c)),
      t === 'spear' && plume([0, 11, -10], [9 * i, 17, -19], [8 * i, -6, -29], [1.6, 0.4, -0.6], c, 9))
}
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(root: Wardrobe.Root, weapon: Wardrobe.Weapon, colors: Wardrobe.Livery) => { dispose(): void }} */
function Mo(n, o, r) {
  let objectByName = n.getObjectByName('head'),
    hood = /** @type {{hood?: boolean}} */ (outfits[o]).hood,
    e = outfits[o].body === 'male',
    c = Nr()
  ;(Er(c, o, r),
    hood
      ? Dr(c, r, o === 'bow')
      : o === 'nodachi' || o === 'gun-sword'
        ? Ur(c, r, o === 'nodachi')
        : o === 'dual-swords' || o === 'staff'
          ? Or(c, r)
          : o === 'sword-shield'
            ? Lr(c, r)
            : o === 'fists' || o === 'greatsword'
              ? Gr(c, o === 'fists')
              : Qr(c, r, o))
  let meshStandardMaterial = new MeshStandardMaterial({
      vertexColors: !0,
      roughness: 0.36,
      metalness: 0.2,
      side: ut,
    }),
    mesh = new Mesh(c.finish(), meshStandardMaterial)
  ;((mesh.name = 'visage'),
    (mesh.castShadow = mesh.receiveShadow = !0),
    mesh.quaternion.setFromRotationMatrix(basis),
    e && mesh.scale.set(1.055, 1.055, 1.09))
  let /** @type {THREE.Object3D[]} */ l = []
  return (
    n.traverse(/** @param {THREE.Object3D & {isGroup?:boolean;isMesh?:boolean}} f */ (f) => {
      !f.visible ||
        (!(hood && f.parent === objectByName && f.isGroup) && !(f.isMesh && /_(CORNEA|EYES|LASHES)$/.test(f.name))) ||
        (l.push(f), (f.visible = !1))
    }),
    /** @type {THREE.Object3D} */ (objectByName).add(mesh),
    {
      dispose() {
        ;(mesh.removeFromParent(), mesh.geometry.dispose(), meshStandardMaterial.dispose())
        for (let f of l) f.visible = !0
      },
    }
  )
}
var { PI: Kt, cos: cos4, sin: sin4, min, max, sqrt } = Math,
  zo = Kt * 2
/** @param {Uint8Array} [o] */
function vo(/** @type {number} */ n, o) {
  let r = n / 256,
    a = n * 2,
    mask = o ? o.slice() : new Uint8Array(a * n)
  function e(/** @type {number} */ c) {
    let i = n * c
    function s(/** @type {readonly [number, number, number]} */ [p, h, d], /** @type {readonly [number, number, number?]} */ [m, g, w = d]) {
      let y = (128 + p) * r,
        x = h * r,
        b = (m - p) * r,
        M = (g - h) * r,
        v = 1 / max(0.001, b * b + M * M),
        k = max(d, w) * r + 1,
        z = max(0, Math.floor(y + min(0, b) - k)),
        P = min(n - 1, y + max(0, b) + k),
        C = max(0, Math.floor(x + min(0, M) - k)),
        A = min(n - 1, x + max(0, M) + k)
      for (let index = C; index <= A; index++) {
        let _ = index * a + i,
          F = index + 0.5 - x
        for (let index2 = z; index2 <= P; index2++) {
          let j = index2 + 0.5 - y,
            q = min(1, max(0, (j * b + F * M) * v)),
            W = (d + (w - d) * q) * r,
            E = W - sqrt((j - b * q) ** 2 + (F - M * q) ** 2)
          if (E <= -0.5) continue
          let O = min(1, E + 0.5) * (194 + (61 * E) / (W + 0.1))
          O > mask[_ + index2] && (mask[_ + index2] = O)
        }
      }
    }
    function l(/** @type {Point} */ p, /** @type {Point} */ h, /** @type {Point} */ d) {
      let m = p
      for (let index = 1; index <= 10; index++) {
        let w = index / 10,
          y = 1 - w,
          x = /** @type {[number, number, number]} */ (p.map((/** @type {number} */ b, index2) => y * y * b + 2 * y * w * h[index2] + w * w * d[index2]))
        ;(s(m, x), (m = x))
      }
    }
    function f(/** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ d, /** @type {number} */ m, /** @type {number} */ g) {
      let /** @type {Point} */ w = [p, h - m, g]
      for (let index = 1; index <= 52; index++) {
        let x = (index * zo) / 52,
          /** @type {Point} */ b = [p + sin4(x) * d, h - cos4(x) * m, g]
        ;(s(w, b), (w = b))
      }
    }
    function u(/** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ d, /** @type {number} */ m) {
      ;(s([p, h - m, 0], [p, h, d]), s([p, h, d], [p, h + m, 0]))
    }
    return {
      thread: s,
      curl: l,
      ring: f,
      gem: u,
    }
  }
  return {
    mask,
    panel: e,
  }
}
/** @param {PatternPen} pen */
function _o({ thread, curl, gem }, /** @type {boolean} */ a) {
  for (let t of [-1, 1]) {
    let e = (/** @type {number} */ c) => c * t
    ;(thread([e(124), 0, 2.8], [e(124), 188]), thread([e(117), 0, 0.76], [e(117), 183]))
    for (let c = 4; c < 160; c += 26)
      (curl([e(117), c, 0.3], [e(96), c + 7, 3.1], [e(117), c + 18, 0.3]),
        gem(e(113), c + 9, 1.8, 4),
        curl([e(111), c + 15, 0.3], [e(97), c + 15, 2.5], [e(100), c + 22, 0]))
    for (let c of [5, 158])
      (curl([e(123), c, 2.5], [e(94), c + 21, 1.8], [0, c + 21, 0.5]),
        curl([e(124), c, 1.3], [e(70), c + 8, 3.4], [e(61), c + 18, 0]),
        curl([e(99), c + 11, 0.8], [e(69), c + 4, 2.7], [e(51), c + 9, 0]))
    ;(curl([0, 179, 0.4], [e(34), 166, 4], [e(72), 165, 0.1]),
      a &&
        (curl([e(114), 35, 0.1], [e(98), 107, 3.7], [0, 166, 1.3]),
        curl([e(99), 101, 0.3], [e(89), 148, 4.2], [0, 175, 0.2]),
        curl([0, 166, 1], [e(22), 157, 4.8], [e(22), 125, 0]),
        curl([0, 61, 0], [e(42), 36, 5.1], [e(104), 26, 0]),
        thread([e(87), 103, 0.1], [e(49), 128, 4]),
        thread([e(49), 128, 4], [e(40), 145, 0.1])))
  }
  for (let [t, e] of [
    [181, 0.7],
    [186, 2.6],
    [201, 2],
    [206, 0.8],
    [246, 0.8],
    [251, 2.5],
  ])
    thread([-128, t, e], [128, t])
  for (let t = -80; t <= 80; t += 32) {
    gem(t, 226, 4.6, 10)
    for (let e of [-1, 1])
      (curl([t, 212, 0.9], [t + e * 7, 224, 2.6], [t + e * 16, 226, 0.5]),
        curl([t, 240, 0.9], [t + e * 7, 228, 2.6], [t + e * 16, 226, 0.5]))
  }
  for (let t of [-1, 1]) {
    ;(curl([96 * t, 226, 0.6], [106 * t, 210, 3.1], [128 * t, 210, 0.75]),
      curl([96 * t, 226, 0.6], [106 * t, 242, 3.1], [128 * t, 242, 0.75]),
      gem(102 * t, 226, 1.9, 4.6))
    for (let e = 9; e < 181; e += 8) gem(120 * t, e, 0.85, 2)
  }
  for (let t = -120; t <= 120; t += 12) gem(t, 177, 1.1, 2.4)
  if (a) for (let t = 52; t < 160; t += 32) gem(0, t, 4, 13)
}
/** @param {PatternPen} pen */
function Xr({ curl, gem }, /** @type {string} */ r) {
  for (let a of [-1, 1])
    if (r === 'thorn' || r === 'feather')
      for (let index = 0; index < 4; index++) {
        let e = 18 + index * 18,
          c = 112 - index * 8,
          i = r === 'thorn' ? c - 32 - 4 * index : c - 28
        curl([a * e, c, 0], [a * (e + 4), c - 19, 6], [a * (e + 24), i, 0])
      }
    else if (r === 'sun' || r === 'star')
      for (let t of [28, 52, 76]) {
        let e = 103 - t * 0.47
        ;(gem(a * t, e, 3.4, t === 52 ? 22 : 12),
          curl([a * (t - 11), e, 0], [a * t, e - 2, 4], [a * (t + 11), e - 11, 0]))
      }
    else
      (curl([a * 16, 114, 0], [a * 32, 75, 10], [a * 71, 63, 0]),
        curl([a * 27, 97, 0.7], [a * 69, 97, 8], [a * 82, 56, 0]),
        curl([a * 28, 78, 0.6], [a * 26, 66, 5], [a * 53, 55, 0]))
}
/** @param {PatternPen} pen */
function Yr({ thread, ring, gem }, /** @type {string} */ a) {
  let t = a === 'eclipse',
    e = a === 'star',
    c = e ? 8 : t ? 12 : 16
  ;(ring(0, 102, 48, 20, 1.2), ring(0, 102, 56, 24, e ? 0.6 : 1.7))
  for (let index = 0; index < c; index++) {
    let s = (zo * index) / c,
      l = /** @returns {Point} */ (/** @type {number} */ u, /** @type {number} */ p) => [sin4(s) * u, 102 - cos4(s) * u * 0.45, p],
      f = index % 2 ? 83 : 101
    ;(thread(l(51, 0.2), l(64, e ? 5.6 : 3.75)),
      thread(l(64, e ? 5.6 : 3.75), l(f, 0)),
      e ? thread(l(0, index % 2 ? 3.6 : 7.1), l(f * 0.8, 0)) : t || thread(l(14, 3.1), l(40, 0)))
  }
  if (t) {
    for (let index2 = 0; index2 < 40; index2++) {
      let s = /** @returns {Point} */ (/** @type {number} */ l) => [34 * sin4(Kt * (l - 0.72)), 102 + 13 * cos4(Kt * (l - 0.72)), 8 * sin4(Kt * l)]
      thread(s(index2 / 40), s((index2 + 1) / 40))
    }
    ;(gem(11, 98, 3.9, 10), thread([-4, 98, 0], [11, 98, 2.7]), thread([11, 98, 2.7], [27, 98, 0]))
  } else e ? gem(0, 102, 9, 57) : ring(0, 102, 11, 4.4, 3.3)
}
/** @param {PatternPen} pen */
function Zr({ curl, gem }) {
  for (let r of [-1, 1])
    (curl([0, 137, 1], [r * 74, 126, 13], [r * 39, 90, 0]),
      curl([r * 43, 118, 3], [r * 99, 113, 9], [r * 78, 81, 0]),
      curl([r * 67, 106, 2], [r * 61, 90, 7], [r * 102, 70, 0]),
      curl([r * 30, 102, 0], [r * 28, 79, 9], [r * 61, 61, 0]),
      curl([r * 71, 127, 0], [r * 43, 144, 6], [0, 151, 0]))
  ;(curl([0, 133, 0.1], [-41, 110, 15], [0, 84, 5]),
    curl([0, 84, 5], [25, 66, 6], [0, 48, 0]),
    curl([0, 124, 0], [32, 104, 10], [8, 91, 0]),
    gem(1, 108, 4, 12))
}
/** @param {PatternPen} pen */
function Kr({ curl, gem, thread }, /** @type {boolean} */ a) {
  for (let t of [-1, 1]) {
    if (a)
      (curl([0, 151, 0.3], [t * 93, 114, 15], [t * 32, 64, 0]),
        curl([t * 49, 108, 2], [t * 98, 94, 12], [t * 101, 61, 0]),
        curl([t * 49, 114, 3], [t * 48, 126, 10], [t * 92, 124, 0]),
        curl([t * 42, 110, 0], [t * 39, 89, 8], [0, 104, 1]),
        thread([t * 39, 85, 0], [t * 68, 96, 4]),
        thread([t * 68, 96, 4], [t * 71, 75, 0]))
    else {
      curl([0, 101, 0.5], [t * 73, 88, 8], [t * 105, 62, 0])
      for (let index = 0; index < 4; index++)
        curl(
          [t * (14 + index * 22), 134 - index * 9, 0],
          [t * (8 + index * 20), 110 - index * 4, 9.7],
          [t * (35 + index * 20), 95 - index * 4, 0],
        )
      curl([t * 11, 141, 0.2], [t * 81, 130, 4.6], [t * 88, 106, 0.1])
    }
    curl([0, 94, 0.2], [t * 23, 79, 6], [t * 41, 51, 0])
  }
  ;(gem(0, 74, 5.2, 17), gem(0, 120, 6.8, a ? 18 : 36))
}
/** @type {Partial<Record<Wardrobe.MantlePalette['motif'], (pen: PatternPen) => void>>} */
var Jr = {
  lotus({ curl, gem }) {
    ;(gem(0, -2, 2.6, 11), curl([0, 9, 0.5], [13, 4, 4.8], [9, -10, 0]), curl([0, 11, 1], [14, 12, 3.1], [18, -3, 0]))
  },
  raven({ curl, thread, gem }) {
    ;(gem(0, 3, 2.8, 10),
      curl([0, 9, 0.4], [17, 1, 6.5], [6, -12, 0]),
      thread([10, 0, 1.9], [18, -6, 0]),
      curl([0, -4, 0.4], [5, -6, 2.7], [0, -11, 0]))
  },
  orbit({ ring, gem, thread }) {
    ;(ring(0, 0, 10, 10, 0.8),
      ring(0, 0, 17, 4.6, 0.65),
      gem(0, 0, 3.7, 14),
      thread([0, 0, 2], [8, 0, 0]),
      gem(8, -6, 1.4, 2.5))
  },
  crown({ thread, gem }) {
    ;(gem(0, -1, 3.4, 12),
      thread([0, 11, 0.6], [12, 4, 2.2]),
      thread([12, 4, 2.2], [16, -7, 0]),
      thread([4, 4, 1], [8, -9, 0]),
      thread([4, 4, 1], [15, -4, 0.3]))
  },
  lily({ curl, gem, thread }) {
    ;(gem(0, -2, 2.1, 12),
      curl([0, 4, 0.4], [10, -15, 6.2], [15, -2, 0]),
      curl([0, 4, 1.1], [7, 12, 3.4], [12, 5, 0]),
      thread([0, 4, 1.1], [7, 4, 0.3]),
      gem(0, 9, 1.8, 4.3))
  },
  forge({ thread, gem }) {
    ;(thread([0, -6, 1.7], [16, -6, 1.7]),
      thread([16, -6, 1.7], [6, 2, 1.4]),
      thread([6, 2, 1.4], [12, 10, 0.8]),
      thread([12, 10, 0.8], [0, 10, 1.4]),
      gem(0, 2, 2.7, 6),
      gem(6, -11, 1.4, 3))
  },
}
/** @param {PatternPen} n @param {(pen:PatternPen) => void} o */
function ko(n, o, /** @type {boolean} */ r) {
  let a = r ? 1 : 5.4,
    t = r ? 1 : 3.7,
    e = r ? 226 : 102
  for (let c of [-1, 1]) {
    let i = (/** @type {number} */ l) => c * (r ? 128 - l : a * l),
      s = /** @returns {Point} */ (/** @type {readonly [number, number, number]} */ [l, f, u]) => [i(l), e + t * f, u * t]
    o({
      thread: (l, f) => n.thread(s(l), s(/** @type {Point} */ (f))),
      curl: (l, f, u) => n.curl(s(l), s(f), s(u)),
      ring: (/** @type {number} */ l, /** @type {number} */ f, /** @type {number} */ u, /** @type {number} */ p, /** @type {number} */ h) => n.ring(i(l), e + t * f, u * a, p * t, h * t),
      gem: (/** @type {number} */ l, /** @type {number} */ f, /** @type {number} */ u, /** @type {number} */ p) => n.gem(i(l), e + t * f, u * a, p * t),
    })
  }
}
/** @param {PatternPen} pen */
function $r({ thread, ring, gem, curl }, /** @type {string} */ t) {
  for (let e of [-1, 1]) {
    let c = (/** @type {number} */ s) => (128 - s) * e,
      i = /** @returns {Point} */ (/** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ f) => [c(s), 226 + l, f]
    if (t === 'sun' || t === 'star') {
      t === 'sun' && ring(c(0), 226, 8.4, 6.8, 1.4)
      let s = t === 'sun' ? 8 : 4
      for (let index = 0; index <= s; index++) {
        let f = (index * Kt) / s,
          u = (/** @type {number} */ p, /** @type {number} */ h) => i(sin4(f) * 1.4 * p, cos4(f) * p, h)
        thread(u(s === 8 ? 8 : 0, s === 8 ? 1.6 : 2.6), u(index % 2 ? 10 : 14, 0))
      }
      gem(c(0), 226, 3.6, 5.8)
    } else if (t === 'eclipse')
      (curl(i(0, 10, 2.8), i(21, 9, 4.4), i(14, -9, 0)), gem(c(0), 223, 3.7, 7), thread(i(0, -3, 1.6), i(10, -3, 0)))
    else if (t === 'flame')
      (curl(i(0, 11, 1), i(19, 8, 5), i(12, -6, 0)), curl(i(0, 8, 0.4), i(6, 1, 5), i(0, -13, 0)))
    else if (t === 'feather') {
      gem(c(0), 226, 2.2, 13)
      for (let index2 = 0; index2 < 3; index2++) curl(i(3, index2 * 6 - 3, 0.5), i(12, index2 * 5 - 5, 3.5), i(16 - index2 * 2, index2 * 5 - 11, 0))
    } else (gem(c(0), 227, 3, 11), curl(i(0, 9, 0.6), i(15, 3, 4.1), i(18, -8, 0)), thread(i(11, 0, 2), i(7, -9, 0)))
  }
}
/** @type {Uint8Array | undefined} */
var Ze
function So(/** @type {number} */ n, /** @type {Wardrobe.MantlePalette['motif']} */ o) {
  if (Ze?.length !== n * n * 2) {
    let c = vo(n)
    ;(_o(c.panel(0), !1), _o(c.panel(1), !0), (Ze = c.mask))
  }
  let { mask, panel } = vo(n, Ze),
    t = panel(0)
  Xr(panel(1), o)
  let e = Jr[o]
  return e
    ? (ko(t, e, !0), ko(t, e, !1), mask)
    : ($r(t, o),
      o === 'flame' ? Zr(t) : o === 'feather' || o === 'thorn' ? Kr(t, o === 'thorn') : Yr(t, o),
      mask)
}
var K = 512,
  Ot = K * 2,
  Ke = 2 * Math.PI,
  ts = {
    flame: 6624816,
    sun: 7347763,
    feather: 1195363,
    star: 3360377,
    thorn: 4398420,
    eclipse: 6430753,
    lotus: 7875346,
    raven: 729644,
    orbit: 3744870,
    crown: 1517129,
    lily: 605243,
    forge: 4331813,
  }
function es() {
  let float32Array = new Float32Array(12288)
  for (let index = 0; index < 96; index++) {
    let r = (Ke * index) / 96,
      a = 0.6 * Math.sin(2 * r)
    for (let index2 = 0; index2 < 128; index2++) {
      let e = (Ke * index2) / 128,
        sine = Math.sin(2 * e - a),
        i = 0.63 * Math.cos(3 * r + e) + 0.35 * Math.sin(5 * e + r),
        s = Math.max(0, 1 - Math.abs(sine + i) * 5.1),
        l = Math.cos(r + e) * Math.sin(2 * e - r),
        cosine = Math.cos(((index2 + 2 * index) * Math.PI) / 2)
      float32Array[128 * index + index2] = 0.88 + 0.095 * l + 0.18 * s + 0.064 * cosine
    }
  }
  return float32Array
}
function ns() {
  let n = es(),
    float32Array = new Float32Array(K)
  for (let index = 0; index < K; index++) {
    let e = (index * Ke) / K
    float32Array[index] = 0.96 + 0.14 * Math.sin(3 * e + 0.4) + 0.05 * Math.sin(10 * e)
  }
  let uint8ClampedArray = new Uint8ClampedArray(K * K),
    a = 32637
  for (let index2 = 0; index2 < K; index2++) {
    let e = Math.max(0, (index2 - 264) / 116),
      c = index2 >= 388 ? 0.92 + 0.12 * Math.cos(index2 * 0.13) : 1.08 - (0.15 * index2) / K - 0.24 * e * e,
      i = Math.round(9 * Math.sin(index2 * 0.023)),
      s = (index2 % 96) * 128
    for (let index3 = 0; index3 < K; index3++) {
      a = (Math.imul(a, 1664525) + 1013904223) >>> 0
      let f = a / 4294967296 - 0.5,
        u = c * float32Array[(index3 + i) & (K - 1)],
        p = n[s + (index3 & 127)] + f * 0.13,
        h = u * p
      uint8ClampedArray[index2 * K + index3] = 130 * h * h
    }
  }
  return uint8ClampedArray
}
var os
/** @type {(motif: Wardrobe.MantlePalette['motif']) => import('three').DataTexture} */
function rs(n) {
  let o = (os ??= ns()),
    r = So(K, n),
    uint8ClampedArray = new Uint8ClampedArray(Ot * K * 2)
  for (let index = 0; index < K; index++) {
    let c = index * Ot
    for (let index2 = 0; index2 < Ot; index2++) {
      let s = c + index2,
        l = o[index * K + (index2 & (K - 1))],
        f = r[s],
        u = s > Ot ? r[s - Ot - 1] : 0,
        p = Math.max(u, index2 > 2 ? r[s - 3] : 0),
        h = index2 >= K ? 0.76 : 1
      if (((uint8ClampedArray[s * 2] = l * h * (1 - Math.max(f, 0.8 * p) / 255)), !f)) continue
      let d = ((index2 + index * 2) & 3) * 0.048,
        m = (f - u) * 0.0018
      uint8ClampedArray[s * 2 + 1] = Math.max(1, f * (0.34 + 0.0032 * l + d + m))
    }
  }
  let dataTexture = new DataTexture(new Uint8Array(uint8ClampedArray.buffer), Ot, K, ln)
  return (
    dataTexture.repeat.set(0.5, 1),
    (dataTexture.generateMipmaps = !0),
    (dataTexture.minFilter = cn),
    (dataTexture.magFilter = an),
    (dataTexture.anisotropy = 4),
    (dataTexture.needsUpdate = !0),
    dataTexture
  )
}

export { Mo, ts, rs }
