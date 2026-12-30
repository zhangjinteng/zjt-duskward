import { outfits } from '../config/outfits.js'
import {
  C as yt,
  E as bt,
  j as at,
  k as st,
  l as it,
  o as ct,
  p as lt,
  q as ve,
  r as ft,
  t as Me,
  v as mt,
  w as pt,
  x as ht,
} from '../effects/brush-strokes.js'
import {
  Fc as te,
  Ha as je,
  Hc as P,
  Ic as _,
  Jb as xe,
  Qc as W,
  Sd as et,
  Zc as Ne,
  ae as tt,
  fd as Xe,
  gd as Ke,
  hd as Ze,
  j as qe,
  nc as ee,
  nd as $e,
  oa as He,
  qa as We,
  qd as fe,
  qe as ot,
  sd as Pe,
  td as Je,
  ya as Ae,
} from '../vendor/three-webgl.js'
import { isHero, isEcho, clamp, smoothStep } from './idle.js'
import { loadTexture, texturePath, readJson, readBinary } from '../core/assets.ts'
import { weaponLook } from '../config/rules.js'
function pe([e, o, r, s]) {
  return new P(-o, -r, e, s).normalize()
}
function Yt(e, o) {
  let r = e.length,
    s = e.map((n, a) => {
      let i = new Float64Array(2 * r)
      for (let c = 0; c < r; c++) i[c] = o(n, e[c])
      return ((i[r + a] = 1), i)
    }),
    t = 1
  for (let n = 0; n < r; n++) {
    let a = n
    for (let m = n + 1; m < r; m++) Math.abs(s[m][n]) > Math.abs(s[a][n]) && (a = m)
    ;[s[n], s[a]] = [s[a], s[n]]
    let i = s[n],
      c = i[n]
    if (!c) return null
    t *= c
    for (let m = n; m < i.length; m++) i[m] /= c
    for (let m of s) {
      if (m === i) continue
      let f = m[n]
      for (let b = n; b < i.length; b++) m[b] -= i[b] * f
    }
  }
  return Math.abs(t) <= 1e-8 ? null : s.map((n) => n.slice(r))
}
function qt({ source: e, distance: o, axis: r, radius: s, targets: t, threshold: n, base: a, bones: i }, c) {
  let m = new P(),
    f = new P(),
    b = {
      X: 'z',
      Y: 'x',
      Z: 'y',
    }[r]
  function u(g) {
    return (
      o === 'SwingAngle' &&
        (m.set(0, 0, 0, g.w), (m[b] = -g[b]), m.lengthSq() >= 1e-8 && g.multiply(m.normalize()).normalize()),
      g
    )
  }
  let l = te.degToRad(s) ** 2,
    T = (g, p) => Math.exp(-g.angleTo(p) / l),
    v = t.map((g) => u(pe(g.rotation))),
    h = Yt(v, T)
  if (!h) return () => {}
  let M = t.length,
    C = new Float64Array(M),
    U = new Float64Array(M),
    d = Math.max(n, 1e-5),
    V = c[e],
    D = i.map((g, p) => {
      let x = []
      for (let [S, A] of t.entries()) {
        let j = A.deltas[p]
        if (!j || S === a) continue
        let [z, R, y, , , , , F, B, Q] = j,
          O = pe(j.slice(3, 7))
        ;(O.w < 0 && O.set(-O.x, -O.y, -O.z, -O.w),
          x.push({
            i: S,
            rotation: O,
            position: new _(R, y, -z).multiplyScalar(0.01),
            scale: new _(B, Q, F),
          }))
      }
      return {
        bone: c[g],
        samples: x,
      }
    }),
    w = new _(),
    k = new P()
  return () => {
    u(f.copy(V.rotation))
    for (let p = 0; p < M; p++) C[p] = M === 1 ? 1 : T(f, v[p])
    let g = 0
    for (let p = 0; p < M; p++) {
      let x = 0
      for (let S = 0; S < M; S++) x += h[p][S] * C[S]
      ;((U[p] = te.clamp(x, 0, 1) * t[p].scale), (g += U[p]))
    }
    if (!(g <= 1e-4)) {
      for (let p = 0; p < M; p++) {
        let x = U[p] / g
        ;((U[p] = x >= 1 - 1e-5 ? 1 : x), x <= d && (U[p] = 0))
      }
      for (let { bone: p, samples: x } of D) {
        w.setScalar(1)
        for (let { i: S, rotation: A, position: j, scale: z } of x) {
          let R = U[S]
          R &&
            (p.position.addScaledVector(j, R),
            w.addScaledVector(z, R),
            k.set(A.x * R, A.y * R, A.z * R, 1 + (A.w - 1) * R).normalize(),
            p.rotation.premultiply(k))
        }
        ;(p.scale.multiply(w), p.rotation.normalize())
      }
    }
  }
}
function xt({ bones: e, rotations: o, drivers: r }) {
  if (!r?.length) return () => {}
  let s = new Set(r.map((b) => b.source)),
    t = new Set(r.flatMap((b) => b.bones)),
    n = {},
    a = [],
    i = new Set()
  for (let [b, [u, l, T, v, h]] of e.entries()) {
    let M = l < 0 ? null : n[e[l][0]],
      C = t.has(u) || M?.write,
      U = new W().makeRotationFromQuaternion(pe(o[b])).setPosition(T, v, h),
      d = (n[u] = {
        name: u,
        parent: M,
        write: C,
        rest: U,
        inverse: C && U.clone().invert(),
        position: new _(),
        rotation: new P(),
        scale: new _(),
      })
    ;(C || s.has(u)) && (a.push(d), i.add(d), M && i.add(M))
  }
  let c = r.map((b) => qt(b, n)),
    m = new W(),
    f = new P()
  return (b) => {
    for (let u of i) m.multiplyMatrices(b[u.name], u.rest).decompose(u.position, u.rotation, u.scale)
    for (let u = a.length - 1; u >= 0; u--) {
      let { parent: l, position: T, rotation: v, scale: h } = a[u]
      l &&
        (f.copy(l.rotation).invert(),
        T.sub(l.position).applyQuaternion(f).divide(l.scale),
        v.premultiply(f).normalize(),
        h.divide(l.scale))
    }
    for (let u of c) u()
    for (let u of a) {
      let { parent: l, position: T, rotation: v, scale: h } = u
      ;(l &&
        (T.multiply(l.scale).applyQuaternion(l.rotation).add(l.position),
        v.premultiply(l.rotation),
        h.multiply(l.scale)),
        u.write && b[u.name].compose(T, v, h).multiply(u.inverse))
    }
  }
}
var Ht = [
  ['upperarm', 'lowerarm', 0.65, -0.8, -0.2],
  ['lowerarm', 'hand', 0.5, 0.6, 0.2],
  ['thigh', 'calf', 0.6, -1, -0.5],
  ['calf', 'foot', 0.5, 0.5, 0.5],
]
function gt(e, o) {
  let r = Math.abs(e.w),
    s = 1 - o,
    t = o
  if (r < 0.9999) {
    let n = Math.acos(r),
      a = 1 / Math.sin(n)
    ;((s = Math.sin(s * n) * a), (t = Math.sin(t * n) * a))
  }
  return e.set(e.x * s, e.y * s, e.z * s, e.w * s + (e.w < 0 ? -t : t)).normalize()
}
function vt({ bones: e, rotations: o }) {
  let r = {}
  for (let [l, [T, v, h, M, C]] of e.entries()) {
    let U = pe(o[l])
    r[T] = {
      name: T,
      parent: v < 0 ? null : r[e[v][0]],
      pivot: new _(h, M, C),
      rest: U,
      inverse: U.clone().invert(),
    }
  }
  let s = []
  for (let l of ['_l', '_r'])
    for (let [T, v, h, M, C] of Ht) {
      let U = M > 0,
        d = r[T + '_correctiveRoot' + l]
      d.local = new P()
      let V = [M, C].map((D, w) => {
        let k = r[T + '_twist_0' + (w + 1) + l],
          g = k.name === 'calf_twist_02_r' ? r.calf_twistCor_02_r : k
        ;((g.local = new P()), (k.point = new _()))
        let p = U ? w === 1 : w === 0
        return {
          local: g.local,
          point: k.point,
          amount: D,
          t: p ? 0.333 : 0.667,
        }
      })
      s.push({
        start: r[T + l],
        end: r[v + l],
        swing: h,
        root: d,
        distal: U,
        rolls: V,
      })
    }
  let t = []
  for (let l of Object.values(r))
    (!l.local && !l.point && !l.parent?.affected) || ((l.affected = !0), t.push(l))
  let n = new P(),
    a = new P(),
    i = new P(),
    c = new _(1, 1, 1),
    m = new _(),
    f = new _(),
    b = new _()
  function u(l, { name: T, parent: v, rest: h, inverse: M }) {
    ;(n
      .copy(M)
      .multiply(i.setFromRotationMatrix(l[v.name]).invert())
      .multiply(i.setFromRotationMatrix(l[T]))
      .multiply(h)
      .normalize(),
      a.set(0, 0, n.z, n.w),
      a.lengthSq() < 1e-8 ? a.identity() : a.normalize())
  }
  return (l) => {
    for (let { start: T, end: v, swing: h, root: M, distal: C, rolls: U } of s) {
      ;(u(l, T),
        a.invert(),
        gt(M.local.copy(n).multiply(a).invert(), h).premultiply(a),
        C && u(l, v),
        m.copy(T.pivot).applyMatrix4(l[T.name]),
        f.copy(v.pivot).applyMatrix4(l[v.name]))
      for (let { local: d, point: V, amount: D, t: w } of U)
        (gt(d.copy(a), 1 - Math.abs(D)), V.lerpVectors(m, f, w))
    }
    for (let { name: T, parent: v, pivot: h, inverse: M, local: C, point: U } of t) {
      let d = l[v.name]
      if (!C && !U) {
        l[T].copy(d)
        continue
      }
      ;(i.setFromRotationMatrix(d), C && i.multiply(v.rest).multiply(C).multiply(M).normalize())
      let V = U ?? m.copy(h).applyMatrix4(d)
      ;(b.copy(h).applyQuaternion(i).negate().add(V), l[T].compose(b, i, c))
    }
  }
}
var Wt = new _(1, 1, 1),
  Nt = new _(0, 1, 0),
  G = (e, o) => o.clone().sub(e).normalize()
function Mt(e, o, r) {
  let s = G(e['hand' + o], e['middle_01' + o]),
    t = r ? new _(...r).normalize() : G(e['pinky_01' + o], e['index_01' + o]),
    n = t.clone().cross(s).normalize()
  return new P().setFromRotationMatrix(new W().makeBasis(t, n.clone().cross(t), n))
}
var Xt = {
  _r: {
    wrist: [0, -1.5, -2],
    flex: [-2, -2, -3],
    index: -6,
    ring: -4,
  },
  _l: {
    wrist: [-4, 1, -5],
    flex: [1.5, -12, -5],
    index: -10,
  },
}
function Te(e, o, r) {
  return e.premultiply(new P().setFromAxisAngle(r, te.degToRad(o)))
}
function Kt(e, o, r) {
  for (let s = 0; s < 3; s++) for (let t = 0; t < 4; t++) o[r++] = e.elements[t * 4 + s]
}
function Tt(e) {
  let { bones: o } = e,
    r = e.drivers && vt(e),
    s = e.drivers && xt(e),
    t = {},
    n = {},
    a = {},
    i = {},
    c = []
  for (let [w, , k, g, p] of o) {
    ;((t[w] = new _(k, g, p)), (a[w] = new W()))
    let x = at[w]
    if (!x) continue
    n[w] = new _(...x.slice(1))
    let S = (i[w] = new P())
    c.push({
      index: x[0],
      q: S,
      matrix: a[w],
    })
  }
  let m = new W(),
    f = new _(),
    b = new P(),
    u = new _(),
    l = new _(),
    T = new P(),
    v = new Set()
  function h(w, k, g) {
    a[w].compose(u.copy(t[w]).applyQuaternion(k).negate().add(g), k, Wt)
  }
  let M = (w, k) => f.copy(t[w]).applyMatrix4(a[k])
  function C(w) {
    let k = 'clavicle' + w,
      g = 'upperarm' + w,
      p = 'lowerarm' + w,
      x = 'hand' + w,
      S = 'thigh' + w,
      A = 'calf' + w,
      j = 'foot' + w,
      z = 'ball' + w,
      R = G(t[g], t[p]),
      y = G(t[p], t[x]),
      F = new P().setFromUnitVectors(R, G(n[g], n[p])),
      B = ht[w === '_l' ? 'left' : 'right'].axis,
      Q = Mt(n, w, B).multiply(Mt(t, w).invert()),
      O = Xt[w],
      E = w === '_l' ? -1 : 1,
      ke = new _(...B).normalize(),
      De = G(n[x], n['middle_01' + w]),
      Dt = ke.clone().cross(De).normalize(),
      re = Te(Q.clone(), E * O.wrist[0], ke)
    ;(Te(re, E * O.wrist[1], De), Te(re, O.wrist[2], Dt))
    let he = new _(),
      Z = new _(),
      ae = new _(),
      se = new _(),
      $ = new P(),
      we = new P(),
      ye = new P(),
      Be = new P(),
      Oe = new P(),
      Fe = new P(),
      Bt = G(t[S], t[A]),
      Ot = G(t[A], t[j]),
      J = new P(),
      Qe = new P(),
      Qt = it(t[j], t[z], t[A].clone().sub(t[S])),
      Et = new P().setFromUnitVectors(Bt, G(n[S], n[A])),
      ie = []
    for (let q of ['index', 'middle', 'ring', 'pinky', 'thumb']) {
      let N = x
      for (let L of ['metacarpal', '01', '02', '03']) {
        let Y = q + '_' + L + w
        if (!t[Y]) continue
        let ce = q + (L === '01' ? '_02' : '_03') + w,
          le = Q.clone(),
          be = re.clone()
        if (L === '01' || L === '02') {
          let Lt = G(t[Y], t[ce]).applyQuaternion(Q),
            Ge = G(n[Y], n[ce])
          le.premultiply(new P().setFromUnitVectors(Lt, Ge))
          let Gt = G(t[Y], t[ce]).applyQuaternion(re)
          be.premultiply(new P().setFromUnitVectors(Gt, Ge))
        } else L === '03' && (le.copy(ie.at(-1).correction), be.copy(ie.at(-1).curled))
        ;(L !== 'metacarpal' && q !== 'thumb' && Te(be, E * (O.flex[Number(L) - 1] + (O[q] ?? 0)), ke),
          ie.push({
            name: Y,
            parent: N,
            correction: le,
            curled: be,
          }),
          (N = Y))
      }
    }
    let Ee = 'lowerarm_correctiveRoot' + w,
      Ie = 'lowerarm_twist_01' + w,
      Le = 'lowerarm_twist_02' + w,
      It = r
        ? []
        : [
            [Le, 1 / 3],
            [Ie, 2 / 3],
          ]
    for (let q of [k, g, p, x, S, A, j, z, ...ie.map((N) => N.name)]) v.add(q)
    if (!r) for (let q of [Ee, Ie, Le]) v.add(q)
    return (q) => {
      ;(he.copy(n[x]).applyMatrix4(a[x]),
        Z.copy(n[p]).applyMatrix4(a[p]),
        $.multiplyQuaternions(i[g], F),
        l.subVectors(he, Z).normalize(),
        b.setFromUnitVectors(f.copy(y).applyQuaternion($), l),
        we.multiplyQuaternions(b, $))
      let N = te.smoothstep(i[x].angleTo(i['index_01' + w]), 0.5, 0.93)
      if (
        (ye.copy(Q).slerp(re, N).premultiply(i[x]),
        h(k, i[k], M(k, 'spine_05')),
        h(g, $, f.copy(Z).sub(u.copy(t[p]).sub(t[g]).applyQuaternion($))),
        h(p, we, Z),
        !r)
      ) {
        ;(T.setFromUnitVectors(f.copy(y).applyQuaternion(ye), l),
          Be.multiplyQuaternions(T, ye),
          h(Ee, Fe.copy($).slerp(we, 0.5), Z))
        for (let [L, Y] of It) (Oe.copy(we).slerp(Be, Y), h(L, Oe, f.lerpVectors(Z, he, Y)))
      }
      h(x, ye, he)
      for (let { name: L, parent: Y, correction: ce, curled: le } of ie)
        (Fe.copy(ce).slerp(le, N).premultiply(i[L]), h(L, Fe, M(L, Y)))
      ;(ae.copy(n[A]).applyMatrix4(a[A]),
        se.copy(n[j]).applyMatrix4(a[j]),
        se.addScaledVector(Nt, t[j].y - n[j].y),
        J.multiplyQuaternions(i[S], Et),
        Qt(se, i[j], i[z], q, ae, J),
        b.setFromUnitVectors(f.copy(Ot).applyQuaternion(J), l.subVectors(se, ae).normalize()),
        Qe.multiplyQuaternions(b, J),
        h(S, J, f.copy(ae).sub(u.copy(t[A]).sub(t[S]).applyQuaternion(J))),
        h(A, Qe, ae),
        h(j, i[j], se),
        h(z, i[z], M(z, j)))
    }
  }
  let U = C('_l'),
    d = C('_r'),
    V = ['spine_01', 'spine_02', 'spine_03', 'spine_04', 'spine_05', 'neck_01', 'neck_02', 'head']
  ;(v.add('root'), v.add('pelvis'), V.forEach((w) => v.add(w)))
  let D = o.map(([w, k]) => ({
    matrix: a[w],
    follow: v.has(w) ? null : a[o[k][0]],
  }))
  return (w, k, g, p, x) => {
    for (let { index: z, q: R, matrix: y } of c)
      (bt(y, w, k + z * 12), R.setFromRotationMatrix(m.extractRotation(y)).normalize())
    let S = f.copy(n.pelvis).applyMatrix4(a.pelvis)
    ;((S.y += t.pelvis.y - n.pelvis.y), h('pelvis', i.pelvis, S))
    let A = 'pelvis'
    for (let z of V) (h(z, i[z], M(z, A)), (A = z))
    ;(U(x), d(x))
    for (let { matrix: z, follow: R } of D) R && z.copy(R)
    ;(r?.(a), s?.(a))
    let j = p * D.length * 12
    for (let { matrix: z } of D) (Kt(z, g, j), (j += 12))
  }
}
function ne(e, o, r) {
  return smoothStep((r - e) / (o - e))
}
function $t() {
  let o = new Uint8Array(589824),
    r = 77594,
    s = () => (r = (Math.imul(r, 1664525) + 1013904223) >>> 0) / 4294967296
  for (let n = 0; n < 384; n++) {
    let a = (n + 0.5) / 384,
      i = Math.min(a, 1 - a),
      c =
        0.92 +
        0.025 * Math.sin(a * 123) +
        0.019 * Math.sin(a * 497) +
        s() * 0.04 -
        0.1 * Math.pow(1 - 2 * i, 3)
    for (let m = 0; m < 384; m++) {
      let f = (m + 0.5) / 384,
        b = (m * 384 + n) * 4,
        u = c
      for (let V = 0; V < 6; V++) {
        let D = Math.abs(a - 0.075 - V * 0.163 + 0.021 * Math.sin(f * 6 + V))
        D < 0.022 && (u -= (0.23 + 0.14 * Math.cos(V * 2)) * (1 - ne(0, 0.022, D)))
      }
      let l = Math.abs(a - 0.5) * 1.28,
        T = f - 0.412,
        v = Math.abs(Math.sqrt(l * l + T * T) - 0.161),
        h = Math.abs(l + 0.61 * Math.abs(T) - 0.144),
        C =
          Math.min(v, h, Math.abs(l - 0.018) + Math.max(0, Math.abs(T) - 0.29)) < 0.004 ||
          Math.abs(i - 0.034) < 0.005 ||
          Math.abs(i - 0.059) < 0.002,
        d =
          (0.72 + 0.21 * s() + 0.04 * Math.sin(a * 627) + 0.09 * Math.sin(43 * a + 13 * f)) *
          (0.27 + 0.73 * ne(0, 0.06, u - f))
      ;((o[b] = d * (C ? 238 : 165)),
        (o[b + 1] = d * (C ? 157 : 19)),
        (o[b + 2] = d * (C ? 49 : 23)),
        (o[b + 3] = f < u ? 255 : 0))
    }
  }
  let t = new fe(o, 384, 384)
  return (
    (t.colorSpace = xe),
    (t.generateMipmaps = !0),
    (t.minFilter = We),
    (t.magFilter = He),
    (t.needsUpdate = !0),
    t
  )
}
var I = 19,
  K = 22,
  oe = 120,
  Jt = 2 * Math.PI,
  ze = 3 * I * K,
  X = Array.from(
    {
      length: I * K,
    },
    (e, o) => {
      let r = (o % I) / (I - 1),
        s = Math.floor(o / I) / (K - 1),
        t = 2 * r - 1
      return {
        u: r,
        v: s,
        x: t,
        fold: Math.cos(4.5 * Jt * r) * (0.038 + 0.06 * s),
        drape: 1.63 - 0.18 * t * t + 0.077 * t,
      }
    },
  )
function eo() {
  let e = []
  for (let o = 0; o < K; o++)
    for (let r = 0; r < I; r++) {
      let s = o * I + r
      for (let [t, n, a] of [
        [1, 0, 0.85],
        [0, 1, 0.91],
        [1, 1, 0.38],
        [-1, 1, 0.38],
        [0, 2, 0.21],
        [2, 0, 0.16],
      ]) {
        if (r + t < 0 || r + t >= I || o + n >= K) continue
        let i = s + I * n + t,
          c = X[s],
          m = X[i],
          f = 0.89 + 0.59 * (c.v + m.v) * 0.5,
          b = Math.hypot((c.u - m.u) * f, c.drape * c.v - m.drape * m.v, (c.fold - m.fold) * 0.72)
        e.push(3 * s, 3 * i, b, o === 0 ? 0 : a * 0.5, o === 0 ? a : a * 0.5)
      }
    }
  return new Float64Array(e)
}
function to(e, o) {
  for (let r = 0; r < o.length; r += 5) {
    let s = o[r],
      t = o[r + 1],
      n = e[t] - e[s],
      a = e[t + 1] - e[s + 1],
      i = e[t + 2] - e[s + 2],
      c = 1 - o[r + 2] / Math.sqrt(1e-10 + n * n + a * a + i * i),
      m = c * o[r + 3],
      f = c * o[r + 4]
    ;((e[s] += m * n),
      (e[s + 1] += m * a),
      (e[s + 2] += m * i),
      (e[t] -= f * n),
      (e[t + 1] -= f * a),
      (e[t + 2] -= f * i))
  }
}
function de(e, o, r, s) {
  let t = r.x - o.x,
    n = r.y - o.y,
    a = r.z - o.z,
    i = 1 / (t * t + n * n + a * a + 1e-7)
  for (let c = I * 3; c < ze; c += 3) {
    let m = e[c] - o.x,
      f = e[c + 1] - o.y,
      b = e[c + 2] - o.z,
      u = clamp((m * t + f * n + b * a) * i),
      l = m - u * t,
      T = f - u * n,
      v = b - u * a,
      h = l * l + T * T + v * v
    if (h >= s * s) continue
    let M = s / Math.sqrt(h + 1e-9) - 1
    ;((e[c] += l * M), (e[c + 1] += T * M), (e[c + 2] += v * M))
  }
}
function zt(e, o) {
  let r = new tt({
    color: 16777215,
    roughness: 0.81,
    metalness: 0.07,
    map: $t(),
    alphaTest: 0.43,
    side: qe,
    emissive: 2556934,
  })
  Me(r, o)
  let s = new et(1, 1, I - 1, K - 1),
    t = s.attributes.position.setUsage(ee)
  for (let d = 0; d < X.length; d++) s.attributes.uv.setXY(d, X[d].u, X[d].v)
  let n = new $e(s, r)
  ;((n.name = 'Warden mantle'),
    (n.frustumCulled = !1),
    (n.castShadow = n.receiveShadow = !0),
    (n.visible = !1),
    e.add(n))
  let a = new Float32Array(ze),
    i = a.slice(),
    c = a.slice(),
    m = eo(),
    f = new _(),
    b = new _(),
    u = new _(),
    l = new _(),
    T = new _(),
    v,
    h = 0
  function M(d, V) {
    ;(b.subVectors(d.leftShoulder, d.rightShoulder).normalize(),
      u.subVectors(d.neck, d.hips).normalize().cross(b).normalize(),
      f.copy(d.leftShoulder).lerp(d.rightShoulder, 0.5).lerp(d.chest, 0.54).addScaledVector(u, 0.222),
      l.subVectors(f, T))
    let D = d !== v || l.lengthSq() > 0.78 ** 2
    ;(T.copy(f), (v = d))
    let w = ne(0.94, 0.37, f.y),
      k = 0.046 * Math.sin(V * 5.1) + 0.063 * Math.sin(V * 2.8)
    for (let g = 0; g < I * K; g++) {
      let { u: p, v: x, x: S, fold: A, drape: j } = X[g],
        z = S * (0.425 + 0.26 * x) + 0.08 * x * Math.sin(V * 3 + p),
        R =
          A +
          0.31 * x +
          0.12 * Math.sin(x * Math.PI) +
          k * x * x +
          0.076 * ne(0, 0.14, x) * ne(0.56, 0.19, x),
        y = x * x * (0.075 * Math.sin(5 * x + V * 5 + p) + 0.05 * Math.sin(11 * x - V * 7))
      for (let F = 0; F < 3; F++) {
        let B = g * 3 + F,
          Q = f.getComponent(F) + b.getComponent(F) * z + u.getComponent(F) * (R + y) - (F === 1 ? x * j : 0)
        if (((c[B] = Q), D || g < I)) {
          i[B] = a[B] = Q
          continue
        }
        let O = (a[B] - i[B]) * 0.951
        ;((i[B] = a[B]),
          (a[B] += Math.min(0.146, Math.max(-0.146, O)) + l.getComponent(F) * (0.91 - 0.78 * x)),
          F === 1 && (a[B] -= 14 / (oe * oe)),
          (a[B] += u.getComponent(F) * (51e-5 + 29e-5 * Math.sin(6 * V + 7 * x + p)) * x))
      }
    }
    for (let g = 0; g < 5; g++) {
      ;(to(a, m),
        (g === 1 || g === 4) &&
          (de(a, d.chest, d.hips, 0.37),
          de(a, d.hips, d.leftKnee, 0.29),
          de(a, d.hips, d.rightKnee, 0.29),
          de(a, d.leftKnee, d.leftFoot, 0.21),
          de(a, d.rightKnee, d.rightFoot, 0.21)))
      for (let p = I * 3; p < ze; p += 3) {
        let x = X[p / 3].v,
          S = c[p] - a[p],
          A = c[p + 1] - a[p + 1],
          j = c[p + 2] - a[p + 2],
          z = Math.sqrt(S * S + A * A + j * j) + 1e-5,
          R = 0.032 + 0.8 * x * (0.42 + 0.58 * ne(0.1, 0.52, x)) + 0.92 * w,
          y = Math.max(7e-4 + 0.014 * (1 - x) ** 2, 1 - R / z)
        ;((a[p] += S * y), (a[p + 1] = Math.max(0.026, a[p + 1] + A * y)), (a[p + 2] += j * y))
      }
    }
    for (let g = 1; g < ze; g += 3) a[g] = Math.max(0.026, a[g])
  }
  function C(d, V, D) {
    if (((n.visible = !!d), !d)) {
      v = null
      return
    }
    if (((h = Math.min(0.05, h + V)), v !== d && (h = Math.max(1 / oe, h)), !(h < 1 / oe))) {
      for (; h >= 1 / oe;) ((h -= 1 / oe), M(d, D - h))
      ;(t.array.set(a), (t.needsUpdate = !0), s.computeVertexNormals())
    }
  }
  function U() {
    ;(n.removeFromParent(), s.dispose(), r.map.dispose(), r.dispose())
  }
  return {
    update: C,
    dispose: U,
  }
}
function kt(e) {
  return e?.loadHero?.() ?? Promise.all([readJson('cast/index'), readBinary('cast/hero.poses')])
}
async function Ve(e, o) {
  let r = 'cast/' + e + '.mesh'
  return [e, await (o ? o.readRig(r) : readBinary(r))]
}
async function Ft(e, o) {
  if (!e.geometry.hero.shell) return
  let [r, s] = await Promise.all(
    ['cast/shell.bin', 'cast/skin.bin'].map((t) => (o ? o.readRig(t) : readBinary(t))),
  )
  if (s.byteLength !== e.geometry.hero.shell.vertices * 8 * 4) throw new Error('Invalid Manny weights')
  return {
    shell: ct(r),
    skin: s,
  }
}
async function ro(e, o, r) {
  let s = o ? null : new ot(),
    [t, n] = await Promise.all(
      ['albedo', 'normal'].map((a) => {
        let i = texturePath('cast/' + (a === 'albedo' && r ? r : e + '-' + a))
        return o ? o.texture(i) : loadTexture(s, i)
      }),
    )
  t.colorSpace = xe
  for (let a of [t, n]) ((a.flipY = !1), (a.anisotropy = 4))
  return [
    e,
    {
      albedo: t,
      normal: n,
    },
  ]
}
function ao(e, o) {
  let r = new Ke(new Float32Array(o, 0, e.vertices * 17), 17),
    s = new Xe()
  for (let [t, n, a] of [
    ['position', 3, 0],
    ['normal', 3, 3],
    ['uv', 2, 6],
    ['paletteIndex', 4, 8],
    ['paletteWeight', 4, 12],
    ['section', 1, 16],
  ])
    s.setAttribute(t, new Ze(r, n, a))
  return (s.setIndex(new Ne(new Uint32Array(o, r.array.byteLength, e.indices), 1)), s)
}
function H(e, o, r, s, t, n, a) {
  let i = r === 'previewEcho',
    c = i ? 'echo' : r,
    m = c === 'boss' ? 'boss' : 'hero',
    f = o.meta[m],
    b = t.includes('hero') ? f.sockets : null,
    u = c === 'hero' ? o.deform : c === 'boss' ? o.bossDeform : null,
    l = c === 'hero' ? o.library?.createMotion : null,
    T = yt(f, o[m], b, u, l),
    v = f.count + (b?.length ?? 0),
    h = new Float32Array(v * 12 * s),
    M = new fe(h, v * 3, s, je, Ae),
    C = new Pe(new Float32Array(4 * s), 4).setUsage(ee),
    U = c === 'boss' ? o.bossFinish : void 0,
    d = m === 'hero' && !a,
    V = d ? new Pe(new Float32Array(2 * s), 2).setUsage(ee) : null,
    D = d && o.meta.geometry.hero.shell,
    w = D && Tt(D),
    k = D && new fe(new Float32Array(D.bones.length * 12 * s), D.bones.length * 3, s, je, Ae),
    g = w
      ? (y, F) => {
          let Q =
            F &&
            (F.pitch ||
              F.motionState?.aerial ||
              F.impactPose?.weight ||
              F.dashing ||
              F.fallTime > 0 ||
              Math.abs(F.y) > 0.002)
              ? void 0
              : (e.userData.groundOffset ?? 0) - (F?.y ?? 0)
          w(h, y * v * 12, k.image.data, y, Q)
        }
      : void 0,
    p = o.nodeMaterial ? null : pt(M, U?.drape, d, k),
    x = c === 'echo' || c === 'wraith',
    S = t.map((y) => {
      let F = ao(o.meta.geometry[y], o.meshes[y])
      ;(d && (lt(F, o.skin), F.setAttribute('bootPlant', V)), F.setAttribute('pulse', C))
      let B = o.textures[y],
        Q = d ? o.shell : void 0,
        O =
          o.nodeMaterial?.(r, M, {
            maps: B,
            mannequin: d,
            name: y,
            atlas: Q,
            skinMap: k,
          }) ?? mt(r, B, M, n, U, d, Q, k)
      c === 'boss' && !o.nodeMaterial && Me(O, o.bossVisibility)
      let E = new Je(F, O, s)
      return (
        (E.name = c + '-batch-' + y),
        g && (E.userData.syncSkin = g),
        (E.castShadow = !x),
        (E.receiveShadow = !x),
        p && (E.customDepthMaterial = p),
        E.instanceMatrix.setUsage(ee),
        (E.frustumCulled = !1),
        (E.count = 0),
        e.add(E),
        E
      )
    }),
    A,
    j
  try {
    ;((A = a?.bind(e, S[0], f, o.hero)),
      (j =
        c === 'hero'
          ? o.library?.bindProps?.(e, f, o.hero, n, A?.joints, isHero, o.propModel)
          : i
            ? o.library?.bindEchoProps?.(e, f, o.hero, n)
            : null))
  } catch (y) {
    A?.release?.()
    for (let F of S) (F.removeFromParent(), F.geometry.dispose(), F.material.dispose(), F.dispose())
    throw (M.dispose(), k && k.dispose(), p?.dispose(), y)
  }
  let z = 0,
    R = new W()
  return {
    surface: i
      ? {
          batch: S[0],
          poses: M,
          skinMap: k,
          clock: n,
        }
      : null,
    add(y, F) {
      if (z >= s) throw new RangeError('Exceeded ' + c + ' batch capacity')
      ;(T(y, F, h, z),
        V?.setXY(z, st(y), e.userData.groundOffset ?? 0),
        U?.drape?.update(y, F, h),
        A?.pose(y, F, h),
        R.makeRotationY(y.displayYaw ?? y.yaw).setPosition(y.x, y.y, y.z))
      let B = j?.(y, h, z, R)
      g?.(z, y)
      let Q = y.visualWeapon ?? y.weapon
      for (let E of S) E.setMatrixAt(z, R)
      let O = c !== 'wraith' && y.secondary && weaponLook(y.secondary).docks
      ;(C.setXYZW(
        z,
        y.flash ?? 0,
        y.opacity ?? 1,
        i && y.previewTarget ? ft - Number(weaponLook(Q).twinHands) : weaponLook(Q).shade,
        B ?? (i && y.bare ? ve.bare : O && b ? ve.pair : ve.solo),
      ),
        z++)
    },
    dispose() {
      ;(j?.dispose?.(), A?.release())
      for (let y of S) (y.removeFromParent(), y.geometry.dispose(), y.material.dispose(), y.dispose())
      ;(M.dispose(), k && k.dispose(), p?.dispose())
    },
    commit() {
      ;(j?.commit?.(z, S[0]), z || A?.rest())
      for (let y of S) ((y.count = z), (y.visible = z > 0), z && (y.instanceMatrix.needsUpdate = !0))
      z &&
        ((C.needsUpdate = !0),
        V && (V.needsUpdate = !0),
        (M.needsUpdate = !0),
        k && (k.needsUpdate = !0),
        (z = 0))
    },
  }
}
function St(e, o, r, s) {
  let t = H(e, o, 'hero', r, ['hero'], s),
    n = new Map()
  function a(i) {
    let c = o.bodyOf?.(i)
    return c ? (n.has(c) || n.set(c, H(e, o, 'hero', 1, ['hero'], s, c)), n.get(c)) : t
  }
  return {
    add(i, c) {
      a(i).add(i, c)
    },
    commit() {
      t.commit()
      for (let i of n.values()) i.commit()
    },
    release(i) {
      ;(n.get(i)?.dispose(), n.delete(i))
    },
    dispose() {
      t.dispose()
      for (let i of n.values()) i.dispose()
    },
  }
}
var _t = (e) => (e ? (o) => (isHero(o) ? e : null) : null)
async function Ce(e, o, r) {
  let [[s, t], n] = await Promise.all([r ?? kt(e), Ve('hero', e.sources)])
  return (
    e.attach(s.hero),
    {
      library: e,
      deform: o,
      meta: s,
      hero: new Float32Array(t),
      meshes: Object.fromEntries([n]),
      textures: {},
      ...(await Ft(s, e.sources)),
    }
  )
}
async function Qo(e, o, r, s = {}) {
  let t = await Ce(o, null, r)
  ;((t.nodeMaterial = s.nodeMaterial), (t.propModel = s.propModel))
  let n = {
      value: 0,
    },
    a = H(e, t, 'previewEcho', 14, ['hero'], n),
    i,
    c = !1
  return {
    wear(m) {
      let f = H(e, t, 'hero', 1, ['hero'], n, m)
      ;(i?.dispose(), (i = f))
    },
    update(m, f, b) {
      ;((n.value += f), i.add(m, f), i.commit())
      let u = b?.length > 1
      if (u || c) {
        if (u) for (let l = 1; l < b.length; l++) a.add(b[l], f)
        ;(a.commit(), (c = u))
      }
    },
    dispose() {
      ;(a.dispose(), t.shell?.dispose(), i?.dispose())
    },
  }
}
async function Eo(e, o, r, s) {
  let [t, n] = await Promise.allSettled([Ce(o), s?.body])
  if (t.status === 'rejected' || n.status === 'rejected')
    throw (
      t.status === 'fulfilled' && t.value.shell?.dispose(),
      n.status === 'fulfilled' && n.value?.dispose?.(),
      t.status === 'rejected' ? t.reason : n.reason
    )
  let a = t.value,
    i = n.value ?? null
  a.nodeMaterial = s?.previewMaterial
  try {
    return so(e, a, r, {
      ...s,
      body: i,
    })
  } catch (c) {
    throw (a.shell?.dispose(), i?.dispose?.(), c)
  }
}
function so(e, o, r = 3, s = {}) {
  let t = {
      value: 0,
    },
    n = s.body ?? null,
    a = H(e, o, 'hero', 1, ['hero'], t, n),
    i
  try {
    i = H(e, o, 'previewEcho', r, ['hero'], t)
  } catch (c) {
    throw (a.dispose(), c)
  }
  return {
    get echoSurface() {
      return i.surface
    },
    bindReflection(c, m, f) {
      return c.bind(m, f, o.meta.hero, o.hero)
    },
    update(c, m) {
      ;(c.length - 1 > r &&
        ((r = Math.max(c.length - 1, r + 8)),
        i.dispose(),
        (i = H(e, o, 'previewEcho', r, ['hero'], t)),
        s.onRebuild?.(e.getObjectByName('echo-batch-hero'))),
        (t.value += m),
        a.add(c[0], m))
      for (let f = 1; f < c.length; f++) i.add(c[f], m)
      ;(a.commit(), i.commit())
    },
    dispose() {
      ;(a.dispose(), i.dispose(), o.shell?.dispose(), n?.dispose?.())
    },
  }
}
async function Io(e, o, r, s, t = {}) {
  let [n, a] = await Promise.all([Ce(o, r), s])
  ;(await Promise.all([o.loadTechniques(), o.load()]),
    (n.nodeMaterial = t.nodeMaterial),
    (n.propModel = t.propModel),
    (n.bodyOf = _t(a)))
  let i = {
      value: 0,
    },
    c = St(e, n, 3, i),
    m = H(e, n, 'wraith', 12, ['hero'], i)
  function f(b, u) {
    i.value += u
    for (let l of b) (isEcho(l) ? m : c).add(l, u)
    ;(c.commit(), m.commit())
  }
  return (
    (f.dispose = () => {
      ;(c.dispose(), m.dispose(), n.shell?.dispose(), a?.dispose())
    }),
    f
  )
}
async function io(e, o, r, { standaloneBoss = false } = {}) {
  let s = ['boss', 'hammer'],
    [[t, n], a, i, c, m] = await Promise.all([
      kt(e),
      standaloneBoss ? null : readBinary('cast/boss.poses'),
      Promise.all([Ve('hero', e?.sources), ...s.map((f) => Ve(f))]),
      Promise.all(s.map((f) => ro(f, null, f === 'boss' && r?.albedo))),
      o,
    ])
  return (
    e?.attach(t.hero),
    {
      library: e,
      meta: t,
      hero: new Float32Array(n),
      boss: a === null ? null : new Float32Array(a),
      meshes: Object.fromEntries(i),
      textures: Object.fromEntries(c),
      bodyOf: _t(m),
      ...(await Ft(t, e?.sources)),
    }
  )
}
async function Lo(e, o, r, s, t) {
  let n = await io(o, r, s)
  return co(e, {
    ...n,
    bossFinish: s,
    bossDeform: t,
  })
}
function co(e, o, r = e) {
  let s = {
      ...o,
      bossVisibility: {
        value: 1,
      },
    },
    t = {
      value: 0,
    },
    n = St(e, s, 12, t),
    a = H(r, s, 'boss', 1, ['boss', 'hammer'], t),
    i = H(e, s, 'echo', 64, ['hero'], t),
    c = s.bossFinish?.drape ? null : zt(r, s.bossVisibility)
  return {
    release: n.release,
    dispose() {
      for (let m of [n, a, i, c]) m?.dispose()
      s.shell?.dispose()
    },
    update(m, f, b = 1) {
      ;((s.bossVisibility.value = b), (t.value += f))
      let u
      for (let l of m) l.side === 'boss' ? (a.add(l, f), (u = l)) : isEcho(l) ? i.add(l, f) : n.add(l, f)
      ;(n.commit(), a.commit(), i.commit(), c?.update(u, f, t.value))
    },
  }
}
var At = {
    female: [
      'archer-advanced-1',
      'archer-advanced-2',
      'archer-advanced-3',
      'warrior-advanced-1',
      'warrior-advanced-2',
      'warrior-advanced-3',
      'mage-advanced-1',
      'mage-advanced-2',
      'mage-advanced-3',
      'archer-champion-1',
      'archer-champion-2',
      'archer-champion-3',
      'warrior-champion-1',
      'warrior-champion-2',
      'warrior-champion-3',
      'mage-champion-1',
      'mage-champion-2',
      'mage-champion-3',
      'archer-newbie-1',
      'archer-newbie-2',
      'archer-newbie-3',
      'warrior-newbie-1',
      'warrior-newbie-2',
      'warrior-newbie-3',
      'mage-newbie-1',
      'mage-newbie-2',
      'mage-newbie-3',
    ],
    male: [
      'archer-advanced-1',
      'archer-advanced-2',
      'archer-advanced-3',
      'warrior-advanced-1',
      'warrior-advanced-2',
      'warrior-advanced-3',
      'mage-advanced-1',
      'mage-advanced-2',
      'archer-champion-1',
      'warrior-champion-1',
      'warrior-champion-2',
      'mage-champion-1',
      'archer-newbie-1',
      'archer-newbie-2',
      'warrior-newbie-1',
      'warrior-newbie-2',
      'mage-newbie-1',
      'mage-newbie-2',
      'mage-newbie-3',
      'buzzcut',
    ],
  },
  Ue = {
    female: {},
    male: {
      'archer-newbie-3': 'warrior-champion-2',
      'archer-champion-2': 'warrior-advanced-3',
      'archer-champion-3': 'warrior-advanced-2',
      'mage-advanced-3': 'warrior-champion-2',
      'mage-champion-2': 'archer-advanced-2',
      'mage-champion-3': 'archer-advanced-1',
      'warrior-newbie-3': 'archer-advanced-2',
      'warrior-champion-3': 'buzzcut',
    },
  }
var Re = {
    leather: {
      label: 'Leather',
      source: 'archer',
    },
    plate: {
      label: 'Plate',
      source: 'warrior',
    },
    robes: {
      label: 'Robes',
      source: 'mage',
    },
  },
  jt = {
    female: ['16-02', '27', '31', '32', '17-01', '16-01'],
    male: ['10-05', '01', '02', '14-01', '10-03', '10-01'],
  },
  lo = {
    female: 'lashes-07',
    male: 'lashes-13-02',
  },
  fo = {
    female: 'archer-advanced-1',
    male: 'archer-advanced-3',
  },
  Pt = {
    ivory: '#ffffff',
    peach: '#ffdfdb',
    sand: '#f6d9bd',
    honey: '#e3b596',
    bronze: '#bc876d',
    umber: '#8e6356',
  },
  Vt = {
    black: '#1a1a1a',
    chestnut: '#51342a',
    copper: '#883c20',
    gold: '#b88a56',
    silver: '#ece3ea',
    wine: '#572033',
  },
  Ct = {
    hazel: 'eyes-mist-07',
    olive: 'eyes-mist-03',
    gray: 'eyes-mist-06',
    rose: 'eyes-mist-01',
    silver: 'eyes-mist-09',
    lilac: 'eyes-mist-20',
  }
function ue(e, o, r) {
  return typeof e == 'string' && Object.hasOwn(o, e) ? e : r
}
function Ut(e) {
  let o = ue(e?.body, jt, 'female'),
    r = ue(e?.outfit, Re, 'leather'),
    s = typeof e?.hair == 'string' ? e.hair : '',
    t = /^[1-3]$/.test(s) ? Re[r].source + '-advanced-' + s : s,
    n = Object.hasOwn(Ue[o], t) ? Ue[o][t] : t
  return {
    body: o,
    outfit: r,
    face: typeof e?.face == 'string' && /^[1-6]$/.test(e.face) ? e.face : '1',
    skin: ue(e?.skin, Pt, 'ivory'),
    eyes: ue(e?.eyes, Ct, 'rose'),
    hair: At[o].includes(n) ? n : fo[o],
    color: ue(e?.color, Vt, 'black'),
  }
}
function mo(e, o, r) {
  return [e, Re[o].source, r ? 'champion' : 'advanced'].join('-')
}
function Rt(e, o, r) {
  let s = mo(e.body, o || e.outfit, !!o),
    t = e.body + '-face-' + jt[e.body][Number(e.face) - 1],
    n = Ct[e.eyes]
  return {
    id: s,
    materials: [s, t, n].join('/'),
    preset: {
      ...r[s],
      face: t,
      eyes: n,
      lashes: lo[e.body],
    },
    hair: e.body + '-hair-' + e.hair,
    hairColor: Vt[e.color],
    skinColor: Pt[e.skin],
  }
}
var Xo = {
  nodachi: {
    cloth: 10030622,
    trim: 16039017,
    metal: 4343387,
    glow: 16725019,
  },
  'sword-shield': {
    cloth: 9573676,
    trim: 16170848,
    metal: 16774622,
    glow: 16764787,
  },
  bow: {
    cloth: 1072768,
    trim: 14202741,
    metal: 4487314,
    glow: 4456444,
  },
  'dual-swords': {
    cloth: 5734345,
    trim: 16770483,
    metal: 14675708,
    glow: 4230655,
  },
  gunner: {
    cloth: 5251704,
    trim: 14267543,
    metal: 4341346,
    glow: 12801535,
  },
  'gun-sword': {
    cloth: 9777676,
    trim: 15112513,
    metal: 4207156,
    glow: 16731651,
  },
  fists: {
    cloth: 13121031,
    trim: 16760152,
    metal: 3614769,
    glow: 16741907,
    finish: 'saffron',
  },
  scythe: {
    cloth: 1061425,
    trim: 11517897,
    metal: 3618627,
    glow: 2949045,
    finish: 'midnight',
  },
  staff: {
    cloth: 8537785,
    trim: 16764801,
    metal: 13349887,
    glow: 14975231,
    finish: 'astral',
  },
  greatsword: {
    cloth: 1386857,
    trim: 16174981,
    metal: 5463153,
    glow: 5816319,
    finish: 'midnight',
  },
  spear: {
    cloth: 943439,
    trim: 16764785,
    metal: 3638643,
    glow: 16727367,
    finish: 'midnight',
  },
  hammer: {
    cloth: 7612440,
    trim: 14390086,
    metal: 6312016,
    glow: 16733238,
    finish: 'midnight',
  },
}
function Ko(e, o) {
  let r = outfits[e],
    s = Ut({
      ...r,
      eyes: 'gray',
      skin: 'sand',
    }),
    t = Rt(s, r.champion ? r.outfit : null, o)
  return {
    ...t,
    hair: r.hood ? null : t.hair,
    textureAliases: o.textureAliases,
    reactiveCloth: !0,
  }
}
export { Xo as a, Ko as b, Qo as c, Eo as d, Io as e, io as f, Lo as g, co as h }
