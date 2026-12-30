// 服装装配、约束与切换。
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { b as Nn, c as En, d as Ln, e as On, f as Dn } from '../../animation/moves.js'
import { A as Be, j as Rn } from '../../skills/techniques.js'
import { c as Wn } from '../../skills/hammer.js'
import { a as Ie } from '../../skills/attack-preview.js'
import { M as zt } from '../../effects/brush-strokes.js'
import {
  Fc as R,
  Ic as Vector3,
  Qc as Matrix4,
  Rd as fe,
  Zc as BufferAttribute,
  dd as Z,
  fd as BufferGeometry,
  nc as Ve,
  nd as Mesh,
} from '../../vendor/three-webgl.js'
import { smoothStep01 } from '../../combat/unit.js'
import { Ao, Co, Po, Io, qo } from './tints.js'
import { wardrobePalettes } from './palettes.js'

function Ro(/** @type {string} */ n) {
  return wardrobePalettes[/** @type {Wardrobe.Weapon} */ (n)] ?? wardrobePalettes.nodachi
}
function jo(/** @type {number[]} */ n, /** @type {number} */ o, /** @type {number} */ r) {
  n.push(o, o + 1, o + r, o + 1, o + r + 1, o + r)
}
function hs(/** @type {ContractsTypes.MantlePalette} */ n, /** @type {number[]} */ o, /** @type {number[]} */ r, /** @type {number[]} */ a) {
  for (let index = 0; index <= 14; index++) {
    let i = index / 14
    for (let index2 = 0; index2 < 37; index2++) {
      let l = index2 / 36,
        angle = (l - 0.5) * qo,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        d = 0.018 * Math.sin(i * Math.PI * 5.65 + 2.83 * sine + 1.04 * cosine) + 0.006 * Math.sin(7 * angle + i * 5),
        m = n.height - i * (n.height + 0.071 + 0.045 * Math.abs(cosine)),
        g = 0.025 * sine + 0.015 * Math.sin(angle * 3 + i * 3),
        w = Math.pow(i, 0.77),
        y = 0.112 + (n.stole ? 0.075 : 0.189) * w + d,
        x = 0.101 + (n.stole ? 0.06 : 0.132) * w + d
      ;(index2 < 36 && index < 14 && jo(a, o.length / 3, 37),
        o.push(sine * y, m + g + (n.stole ? 0.037 * sine * i : 0), x * cosine + 0.015),
        r.push(l, 0.765 + 0.233 * i))
    }
  }
}
function ms(/** @type {Wardrobe.Panel} */ n, /** @type {number[]} */ o, /** @type {number[]} */ r, /** @type {number[]} */ a, /** @type {number[]} */ t, /** @type {boolean} */ e) {
  let {
      width,
      flare,
      length,
      offset = 0,
      spread = 0,
      lift,
      split = 0,
      curve = 0,
      torn = 0,
      slit = 0,
      bias = 0,
      scallop = 0,
      secondary = !1,
      weight = 1,
      minClearance = 0,
    } = n,
    M = width < 0.2,
    columns = M ? 5 : width < 0.3 ? 11 : 21,
    k = Math.max(8, Math.ceil(length * 14)),
    z = o.length / 3,
    P = z + columns,
    C = columns * 3
  function A(/** @type {number} */ S, /** @type {number} */ _, /** @type {number} */ F) {
    let I = o[S] - o[_],
      j = o[S + 1] - o[_ + 1],
      q = o[S + 2] - o[_ + 2],
      W = _ < P * 3 ? 0 : F * 0.5
    t.push(S, _, Math.hypot(I, j, q), F - W, W)
  }
  for (let index = 0; index < columns; index++) {
    let _ = index / (columns - 1),
      F = 2 * _ - 1,
      I = torn * (0.63 * Math.sin(index * 73.15) ** 4 + 0.37 * Math.cos(index * 37.88) ** 4),
      j = Math.abs(Math.sin(F * Math.PI * 3)),
      q = curve * F * F + split * (1 - Math.abs(F)) + I + bias * F + slit * Math.sin(F * Math.PI) ** 6 + scallop * j,
      W = q > 0 ? Math.min(3, (0.72 * length) / q) : 3,
      E = M ? 1 : width < 0.3 ? 2 : 3.5
    for (let index2 = 0; index2 < k; index2++) {
      let D = index2 / (k - 1),
        U = (z + index2 * columns + index) * 3,
        angle = qo * E * _ + 0.48 * Math.sin(4.1 * D + 3 * F),
        J = (M ? 0.013 : 0.033) * (0.78 + 0.66 * D) * (Math.cos(angle) + 0.32 * Math.sin(1.8 * angle + 4 * D)),
        at = D - (q / length) * D ** W
      ;((o[U] = offset + spread * at + F * (width + (flare - width) * at) * 0.5), (o[U + 1] = -0.019 - 0.024 * F * F - length * at))
      let _t = index2 === 0 && (e || M) ? 0.087 + 0.22 * minClearance - 0.11 * Math.abs(o[U]) : 0.168 + minClearance
      ;((o[U + 2] = _t + J - (M ? 0.012 : 0.062) * F * F),
        (r[(U / 3) * 2] = secondary ? 1 + _ : _),
        (r[(U / 3) * 2 + 1] = 0.742 * D),
        index < columns - 1 && index2 < k - 1 && jo(a, U / 3, columns))
    }
  }
  for (let index3 = 1; index3 < k; index3++)
    for (let index4 = 0; index4 < columns; index4++) {
      let F = (z + index3 * columns + index4) * 3
      ;(A(F, F - C, 0.96),
        index4 > 0 && A(F, F - 3, 0.86),
        index4 > 1 && A(F, F - 6, 0.27),
        index4 > 0 && A(F, F - C - 3, 0.29),
        index4 < columns - 1 && A(F, F - C + 3, 0.29),
        index3 >= 2 && A(F, F - C * 2, 0.33))
    }
  return {
    start: z,
    columns,
    rows: k,
    spread,
    lift,
    weight,
    minClearance,
  }
}
function Bo(/** @type {ContractsTypes.MantlePalette} */ n) {
  let /** @type {number[]} */ o = [],
    /** @type {number[]} */ r = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ t = []
  n.collar !== !1 && hs(n, o, r, a)
  let collarSize = o.length,
    c = n.stole || n.collar === !1
  return {
    panels: n.panels.map((panel) => ms(panel, o, r, a, t, c)),
    index: a,
    uv: r,
    collarSize,
    rest: new Float32Array(o),
    constraints: new Float32Array(t),
  }
}
var { clamp: clamp2 } = R,
  /** @type {[string,string,number][]} */ No = [
    ['pelvis', 'neck_01', 0.19],
    ['neck_01', 'head', 0.135],
    ['thigh_l', 'calf_l', 0.14],
    ['thigh_r', 'calf_r', 0.14],
    ['calf_l', 'foot_l', 0.107],
    ['calf_r', 'foot_r', 0.107],
    ['upperarm_l', 'lowerarm_l', 0.106],
    ['upperarm_r', 'lowerarm_r', 0.106],
  ],
  Wo = [...new Set(No.flatMap(([n, o]) => [n, o]))]
function ds(/** @type {THREE.Object3D} */ n) {
  let matrix4 = new Matrix4(),
    /** @type {Wardrobe.Positions} */ r = {},
    a = Wo.map((t) => {
      let objectByName = n.getObjectByName(t)
      if (!objectByName) throw new Error('Missing garment joint ' + t)
      return ((r[t] = new Vector3()), objectByName)
    })
  return () => {
    ;(n.updateWorldMatrix(!0, !0), n.parent ? matrix4.copy(n.parent.matrixWorld).invert() : matrix4.identity())
    for (let index = 0; index < a.length; index++) r[Wo[index]].setFromMatrixPosition(a[index].matrixWorld).applyMatrix4(matrix4)
    return r
  }
}
function gs(/** @type {Float32Array} */ n, /** @type {number} */ o, /** @type {BoundariesTypes.Position} */ position, /** @type {BoundariesTypes.Position} */ position2, /** @type {number} */ t) {
  let e = position2.x - position.x,
    c = position2.y - position.y,
    i = position2.z - position.z,
    s = 1 / Math.max(1e-7, e * e + c * c + i * i),
    l = t * t,
    f = Math.min(position.y, position2.y) - t,
    u = Math.max(position.y, position2.y) + t,
    p = Math.min(position.z, position2.z) - t,
    h = Math.max(position.z, position2.z) + t
  for (let d = o; d < n.length; d += 3) {
    if (n[d + 1] < f || n[d + 1] > u || n[d + 2] < p || n[d + 2] > h) continue
    let m = n[d] - position.x,
      g = n[d + 1] - position.y,
      w = n[d + 2] - position.z,
      y = clamp2((m * e + g * c + w * i) * s, 0, 1),
      x = m - y * e,
      b = g - y * c,
      M = w - y * i,
      v = x * x + b * b + M * M
    if (v >= l) continue
    let k = t / Math.sqrt(v + 1e-10) - 1
    ;((n[d] += x * k), (n[d + 1] += b * k), (n[d + 2] += M * k))
  }
}
function ws(/** @type {Float32Array} */ n, /** @type {Float32Array} */ o) {
  for (let r = 0; r < o.length; r += 5) {
    let a = o[r],
      t = o[r + 1],
      e = n[t] - n[a],
      c = n[t + 1] - n[a + 1],
      i = n[t + 2] - n[a + 2],
      s = 1 - o[r + 2] / Math.sqrt(1e-10 + e * e + c * c + i * i),
      l = s * o[r + 3],
      f = s * o[r + 4]
    ;((n[a] += e * l),
      (n[a + 1] += c * l),
      (n[a + 2] += i * l),
      (n[t] -= e * f),
      (n[t + 1] -= c * f),
      (n[t + 2] -= i * f))
  }
}
function ys() {
  let vector3 = new Vector3(),
    vector33 = new Vector3(),
    r = {
      impulse: vector33,
      draft: 0,
      sway: 0,
    }
  return function (/** @type {Wardrobe.ClothInput} */ t, /** @type {number} */ e, /** @type {number} */ angle, /** @type {THREE.Vector3} */ position, /** @type {THREE.Vector3} */ position2, /** @type {boolean} */ l) {
    let f = clamp2(Number.isFinite(t.velocityX) ? /** @type {number} */ (t.velocityX) : 0, -14, 14),
      u = clamp2(Number.isFinite(t.verticalSpeed) ? /** @type {number} */ (t.verticalSpeed) : 0, -16, 16),
      p = clamp2(Number.isFinite(t.velocityZ) ? /** @type {number} */ (t.velocityZ) : t.speed || 0, -14, 14),
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      m = vector3.x * cosine - vector3.z * sine,
      g = vector3.z * cosine + vector3.x * sine
    l
      ? (vector3.set(f, u, p), vector33.set(0, 0, 0))
      : (vector33.set(m - f, vector3.y - u, g - p).multiplyScalar(1 - Math.exp(-32 * e)), vector3.set(m, vector3.y, g).sub(vector33))
    let w = -(f * position.x + p * position.z),
      y = -(f * position2.x + p * position2.z),
      x = clamp2(angle / Math.max(e, 0.001) / 7, -1, 1)
    return (
      (r.draft = clamp2((Math.hypot(f, p) * 0.58 + y * 0.48) / 9 - u * 0.075, -0.4, 1.42)),
      (r.sway = clamp2(w / 8, -1, 1) * 0.88 + x * 0.48),
      r
    )
  }
}
function xs(/** @type {Wardrobe.MantleGrid['panels'][number]} */ n, /** @type {Float32Array} */ o, /** @type {Float32Array} */ r, /** @type {Float32Array} */ a, /** @type {Omit<Wardrobe.TorsoFrame,"neck"> & {trail: THREE.Vector3}} */ t) {
  let { start, columns, rows, weight = 1, lift, spread } = n,
    { side, up: position, back, trail } = t,
    m = columns * 3,
    float32Array = new Float32Array(rows * 2),
    w = spread * 3.8 + start * 0.007,
    y = (0.13 + 0.14 * weight) / rows,
    x = 1 / Math.sqrt(weight)
  return function (/** @type {ReturnType<ReturnType<typeof ys>>} */ M, /** @type {number} */ v, /** @type {number} */ k, /** @type {number} */ z, /** @type {boolean} */ P) {
    let C = P ? 1 : z / (z + y),
      draft = M.draft,
      sway = M.sway
    for (let index = 1; index < rows; index++) {
      let F = index / (rows - 1),
        I = index * 2
      ;((draft = float32Array[I] + (draft - float32Array[I]) * C), (sway = float32Array[I + 1] + (sway - float32Array[I + 1]) * C), (float32Array[I] = draft), (float32Array[I + 1] = sway))
      let j = (0.52 + F * 0.66) * x,
        sine = Math.sin(3.6 * k - 5.5 * F + w),
        sine2 = Math.sin(7.4 * k - 9.2 * F - w),
        E = j * (0.21 * sine + 0.15 * sine2),
        O = lift + 0.78 * draft * x + 0.21 - 0.32 * weight * F,
        angle = clamp2(O + E - 0.61 * Math.abs(v), -0.08, 1.77),
        U = sway + j * (0.17 * sine2 - 0.18 * sine),
        sine3 = Math.sin(angle),
        cosine = Math.cos(angle),
        at = F * 0.76,
        wt = (back.x + (trail.x - back.x) * at) * sine3 - position.x * cosine + side.x * U,
        _t = (back.y + (trail.y - back.y) * at) * sine3 - position.y * cosine + side.y * U,
        Gt = (back.z + (trail.z - back.z) * at) * sine3 - position.z * cosine + side.z * U,
        Ae = 1 / Math.sqrt(1e-8 + wt * wt + _t * _t + Gt * Gt),
        ee = position.x * sine3 + back.x * cosine,
        Vt = position.y * sine3 + back.y * cosine,
        qt = position.z * sine3 + back.z * cosine,
        Yo = 6.2 * k - 8.3 * F + w,
        Zo = 12.8 * k - 14 * F - w,
        Ko = (4.4 + 5.7 * Math.abs(draft) + 3.6 * Math.abs(sway)) * j
      for (let index2 = 0; index2 < columns; index2++) {
        let ft = (start + index * columns + index2) * 3,
          Rt = ft - m,
          oe = (o[Rt + 1] - o[ft + 1]) * Ae,
          Fe = o[ft] - o[Rt],
          Ce = o[ft + 2] - o[Rt + 2],
          re = (index2 * 2) / (columns - 1) - 1,
          en = Math.sin(Yo + re * 3.2) + 0.7 * Math.sin(Zo - re * 5.6),
          Te = oe * en * F * 0.11 * x
        ;((r[ft] = r[Rt] + wt * oe + side.x * Fe + back.x * Ce + ee * Te),
          (r[ft + 1] = r[Rt + 1] + _t * oe + side.y * Fe + back.y * Ce + Vt * Te),
          (r[ft + 2] = r[Rt + 2] + Gt * oe + side.z * Fe + back.z * Ce + qt * Te))
        let Pe = en * (0.6 + re * re) * Ko
        ;((a[ft] = ee * Pe), (a[ft + 1] = Vt * Pe - 5.9 * weight), (a[ft + 2] = qt * Pe))
      }
    }
  }
}
/** @param {Wardrobe.MantleGrid} grid */
function bs({ rest, collarSize, panels }, /** @type {Float32Array} */ a, /** @type {Float32Array} */ t) {
  let vector3 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    s = new Vector3(),
    l = new Vector3(),
    f = new Vector3(),
    u = ys(),
    p = {
      side: vector3,
      up: vector33,
      back: vector34,
      trail: f,
    },
    h = panels.map((panel) => xs(panel, rest, a, t, p))
  function d(/** @type {number} */ g, /** @type {number} */ w, /** @type {number} */ y) {
    for (let x = g; x < w; x += 3) {
      let b = rest[x],
        M = rest[x + 1],
        v = rest[x + 2]
      ;((a[x] = s.x + vector3.x * b + vector33.x * M + vector34.x * v),
        (a[x + 1] = Math.max(y, s.y + vector3.y * b + vector33.y * M + vector34.y * v)),
        (a[x + 2] = s.z + vector3.z * b + vector33.z * M + vector34.z * v))
    }
  }
  function m(/** @type {ContractsTypes.Positions} */ g, /** @type {Wardrobe.ClothInput} */ w, /** @type {number} */ y, /** @type {number} */ x, /** @type {number} */ b, /** @type {boolean} */ M, /** @type {number} */ v) {
    ;(s.copy(g.neck_01),
      vector33.subVectors(s, g.pelvis).normalize(),
      vector3.subVectors(g.upperarm_l, g.upperarm_r).normalize(),
      vector34.crossVectors(vector33, vector3).normalize(),
      vector3.crossVectors(vector34, vector33),
      l.subVectors(g.thigh_l, g.thigh_r).normalize(),
      f.crossVectors(vector33, l).normalize())
    let k = Math.asin(clamp2(f.y, -1, 1)),
      z = u(w, y, x, vector3, vector34, M)
    d(0, collarSize, v)
    for (let index = 0; index < panels.length; index++) {
      let { start, columns } = panels[index]
      ;(d(start * 3, (start + columns) * 3, v), h[index](z, k, b, y, M))
    }
    return z.impulse
  }
  return {
    guide: m,
    back: vector34,
    neck: s,
    side: vector3,
    up: vector33,
  }
}
/** @param {Wardrobe.MantleGrid} grid */
function Ms({ panels }, /** @type {Float32Array} */ o, /** @type {ContractsTypes.TorsoFrame} */ r) {
  let { neck, side, up: position, back } = r,
    i = 20,
    s = 16,
    l = 16,
    float32Array = new Float32Array(i * s),
    float32Array2 = new Float32Array(i * s),
    p = [...panels].sort((m, g) => m.minClearance - g.minClearance)
  function h(/** @type {number} */ m, /** @type {number} */ g, /** @type {number} */ w) {
    ;((float32Array[m] += w * g), (float32Array2[m] += w))
  }
  function d(/** @type {Float32Array} */ m, /** @type {number} */ g, /** @type {number} */ w, /** @type {number} */ y) {
    let x = m[g] + w * (m[g + 1] - m[g]),
      b = m[g + i] + w * (m[g + i + 1] - m[g + i])
    return x + y * (b - x)
  }
  return function (/** @type {number} */ g) {
    ;(float32Array.fill(0), float32Array2.fill(0))
    for (let { start, rows, columns, minClearance } of p) {
      let M = start + Math.min(10, rows) * columns,
        v = minClearance ? start + columns : start
      for (let index = v; index < M; index++) {
        let z = index * 3,
          P = o[z] - neck.x,
          C = o[z + 1] - neck.y,
          A = o[z + 2] - neck.z,
          S = (i - 1) / 2 + l * (side.x * P + side.y * C + side.z * A),
          _ = 3 - l * (position.x * P + position.y * C + position.z * A)
        if (S < 0 || S >= i - 1 || _ < 0 || _ >= s - 1) continue
        let F = Math.floor(S),
          I = Math.floor(_),
          j = I * i + F,
          q = back.x * P + back.y * C + back.z * A,
          W = S - F,
          E = _ - I
        if (!minClearance)
          (h(j, q, (1 - W) * (1 - E)),
            h(j + 1, q, W * (1 - E)),
            h(j + i, q, (1 - W) * E),
            h(j + i + 1, q, W * E))
        else {
          let O = d(float32Array2, j, W, E)
          if (O < 1e-4) continue
          let D = d(float32Array, j, W, E) / O - q + 0.042
          if (D <= 0 || D >= 0.17) continue
          let U = Math.min(D, 0.024, 0.17 - D) * Math.min(O * 2, 1)
          ;((o[z] += back.x * U), (o[z + 1] = Math.max(g, o[z + 1] + back.y * U)), (o[z + 2] += back.z * U))
        }
      }
    }
  }
}
function vs(/** @type {ContractsTypes.MantleGrid} */ n, /** @type {boolean} */ o) {
  let float32Array = new Float32Array(n.rest.length)
  for (let { start, columns, rows, minClearance = 0 } of n.panels)
    for (let index = 1; index < rows; index++) {
      let s = index / (rows - 1)
      for (let index2 = 0; index2 < columns; index2++) {
        let f = (start + index * columns + index2) * 3,
          u = n.rest[(start + index2) * 3 + 1] - n.rest[f + 1],
          p = o ? 0.12 + 0.214 * Math.min(1, u * 1.89) : 0.113 + 0.084 * Math.min(1, u * 2.45)
        ;((float32Array[f] = s), (float32Array[f + 1] = Math.min(0.28 * s + 0.51 * s * s, 0.78 * u)), (float32Array[f + 2] = p + minClearance))
      }
    }
  return float32Array
}
function _s(/** @type {ContractsTypes.MantleGrid} */ n, /** @type {Float32Array} */ o, /** @type {boolean} */ r, /** @type {ReturnType<typeof Po>} */ a) {
  let { collarSize, constraints } = n,
    float32Array = new Float32Array(o.length),
    float32Array2 = new Float32Array(o.length),
    float32Array3 = new Float32Array(o.length),
    l = float32Array2.subarray(0, collarSize),
    f = bs(n, float32Array2, float32Array3),
    { guide, back, neck, up: position } = f,
    m = Ms(n, o, f),
    g = vs(n, r),
    w = Co(n),
    y = 0,
    x = 0,
    b = 0
  function M(/** @type {number} */ k) {
    for (let z = collarSize; z < o.length; z += 3) {
      if (!g[z]) {
        ;((o[z] = float32Array2[z]), (o[z + 1] = float32Array2[z + 1]), (o[z + 2] = float32Array2[z + 2]))
        continue
      }
      let P = float32Array2[z] - o[z],
        C = float32Array2[z + 1] - o[z + 1],
        A = float32Array2[z + 2] - o[z + 2],
        S = g[z + 1],
        _ = P * P + C * C + A * A
      if (_ > S * S) {
        let O = 1 - S / Math.sqrt(_)
        ;((o[z] += P * O), (o[z + 1] += C * O), (o[z + 2] += A * O))
      }
      let F = o[z] - neck.x,
        I = o[z + 1] - neck.y,
        j = o[z + 2] - neck.z,
        q = -(F * position.x + I * position.y + j * position.z),
        W = Math.max(g[z + 2], a?.clearance(q) ?? 0),
        E = Math.min(W, neck.y - k) - (F * back.x + I * back.y + j * back.z)
      ;(E > 0 && ((o[z] += back.x * E), (o[z + 1] += back.y * E), (o[z + 2] += back.z * E)),
        (o[z + 1] = Math.max(k, o[z + 1])))
    }
  }
  function v(/** @type {number} */ k, /** @type {number} */ angle, /** @type {THREE.Vector3} */ position2) {
    let cosine = Math.cos(angle),
      sine = Math.sin(angle),
      S = Math.exp(-4.6 * k) * Math.min(2, k / x)
    for (let _ = collarSize; _ < o.length; _ += 3) {
      let F = g[_]
      if (!F) {
        ;((o[_] = float32Array2[_]), (o[_ + 1] = float32Array2[_ + 1]), (o[_ + 2] = float32Array2[_ + 2]))
        continue
      }
      let I = o[_],
        j = o[_ + 1],
        q = o[_ + 2],
        W = I - float32Array[_],
        E = j - float32Array[_ + 1],
        O = q - float32Array[_ + 2],
        D = 21 + 186 * (1 - F) ** 2,
        U = 0.16 + 0.68 * F,
        H = k * U,
        J = (W * cosine - O * sine) * S + H * position2.x,
        at = E * S + H * position2.y,
        wt = (O * cosine + W * sine) * S + H * position2.z
      ;((float32Array[_] = I + (I * (cosine - 1) - q * sine) * U),
        (float32Array[_ + 1] = j),
        (float32Array[_ + 2] = q + (q * (cosine - 1) + I * sine) * U),
        (o[_] = float32Array[_] + clamp2(J, -0.115, 0.115) + ((float32Array2[_] - I) * D + float32Array3[_]) * k * k),
        (o[_ + 1] = j + clamp2(at, -0.115, 0.115) + ((float32Array2[_ + 1] - j) * D + float32Array3[_ + 1]) * k * k),
        (o[_ + 2] = float32Array[_ + 2] + clamp2(wt, -0.115, 0.115) + ((float32Array2[_ + 2] - q) * D + float32Array3[_ + 2]) * k * k))
    }
  }
  return function (/** @type {ContractsTypes.Positions} */ z, /** @type {number} */ P, /** @type {number} */ C, /** @type {Wardrobe.ClothInput} */ A) {
    let S = !x || A.reset || P > 0.16,
      _ = clamp2(P, 0, 1 / 15),
      F = S ? 1 : Math.max(1, Math.ceil(_ * 90 - 1e-7)),
      I = _ / F,
      j = clamp2(C / Math.max(_, 0.001), -4.2, 4.2)
    b = S ? 0 : R.damp(b, j, 19, _)
    let q = b * I,
      W = 0.021 - (Number.isFinite(A.height) ? Math.max(0, /** @type {number} */ (A.height)) : 0)
    y = S ? 0 : y + _
    let E = guide(z, A, _, b * _, y, S, W)
    ;(a?.update(f, W, z.pelvis), S ? o.set(float32Array2) : o.set(l))
    for (let index = 0; index < F; index++) {
      ;(S || v(I, q, E), E.set(0, 0, 0))
      for (let index2 = 0; index2 < 3; index2++) {
        if ((ws(o, constraints), index2 !== 1)) for (let [U, H, J] of No) gs(o, collarSize, z[U], z[H], J)
        ;(M(W), index2 !== 1 && m(W))
      }
      x = I
    }
    ;(w(o, z, f, W), S && float32Array.set(o))
  }
}
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(root: Wardrobe.Root, weapon: string, colors?: Partial<Wardrobe.Livery>) => { update: Wardrobe.ClothUpdate; dispose(): void }} */
function Eo(n, o, r = {}) {
  let a = Ro(o),
    t = Bo(a),
    mesh = new Mesh(new BufferGeometry(), Ao(a, r))
  ;((mesh.name = 'Class mantle'),
    (mesh.castShadow = mesh.receiveShadow = !0),
    (mesh.frustumCulled = !1),
    (mesh.matrixAutoUpdate = !1),
    n.updateMatrix(),
    mesh.matrix.copy(n.matrix).invert())
  let c = new BufferAttribute(new Float32Array(t.rest.length), 3).setUsage(Ve)
  ;(mesh.geometry.setAttribute('position', c),
    mesh.geometry.setAttribute('normal', new BufferAttribute(new Float32Array(t.rest.length), 3).setUsage(Ve)),
    mesh.geometry.setAttribute('uv', new Z(t.uv, 2)),
    mesh.geometry.setIndex(t.index))
  let i = o === 'nodachi' || o === 'sword-shield' || o === 'greatsword',
    s = Po(n),
    l = _s(t, /** @type {Float32Array} */ (c.array), i, s),
    f = ds(n),
    u = Io(n)
  /** @type {Wardrobe.ClothUpdate} */
  function p(d, m = 0, g = {}) {
    !Number.isFinite(d) ||
      (d <= 0 && !g.reset) ||
      (l(g.positions ?? f(), d, Number.isFinite(m) ? m : 0, g),
      (c.needsUpdate = !0),
      mesh.geometry.computeVertexNormals())
  }
  function h() {
    ;(mesh.removeFromParent(),
      s?.dispose(),
      u(),
      mesh.geometry.dispose(),
      /** @type {THREE.Texture} */ (mesh.material.map).dispose(),
      mesh.material.dispose())
  }
  return (
    n.add(mesh),
    p(0, 0, {
      reset: !0,
    }),
    {
      update: p,
      dispose: h,
    }
  )
}
function ks(/** @type {Wardrobe.Locomotion} */ n) {
  let { gait, tracks } = n
  return tracks[gait.walk[0]].weight + tracks[gait.jog[0]].weight + tracks[gait.sprint].weight > 0.6
}
function zs(/** @type {Wardrobe.MotionState} */ n, /** @type {Wardrobe.ClipTable[string]} */ o, /** @type {number} */ r) {
  let a = o.effect?.skill.hits.find((hit) => hit > r),
    t = a == null ? /** @type {number} */ (n.firstHit) : a - r
  return t > 0 ? Math.min(0.15, Math.max(0.066, t * 0.6)) : 0.066
}
/** @param {Wardrobe.ClipTable} n @param {(state:Wardrobe.PreviousMotion, running?: boolean|null) => ReturnType<typeof Fs>} o @param {typeof Cs} r */
function Lo(n, o, r) {
  // 当前帧在返回前写全，上一帧在第一次 update 结束时初始化。
  let a = /** @type {Wardrobe.MotionFrame} */ ({
      serial: 0,
      fade: 1,
    }),
    fighter = /** @type {Wardrobe.PreviousMotion} */ ({}),
    /** @type {Wardrobe.ActiveRecovery | null | undefined} */ e,
    /** @type {Wardrobe.ActiveRecovery | null | undefined} */ outgoing,
    /** @type {{end:number;rate:number} | null | undefined} */ i
  function s(/** @type {Wardrobe.MotionActor} */ l, /** @type {Wardrobe.Locomotion | null | undefined} */ f, /** @type {number} */ u) {
    let motionState = l.motionState,
      delta = motionState?.frozen ? 0 : u,
      free = motionState && !motionState.locked && !motionState.action && f?.full,
      m = free && /** @type {Wardrobe.Locomotion} */ (f).weight > 0.18,
      g = fighter.weapon !== l.weapon || fighter.frame !== motionState,
      w = !g && motionState?.action === 'attack' && fighter.action === 'attack' && motionState.start !== fighter.start && fighter.clip === l.clip
    if (!free || g) e = outgoing = null
    else if (fighter.free)
      e
        ? ((e.time += delta),
          (e.elapsed += delta),
          (e.time >= e.end - e.release || (m && e.elapsed >= e.carry)) &&
            ((outgoing = a.fade === 1 && fighter.weight < 0.05 ? e : null), (e = null)))
        : outgoing && (a.fade === 1 ? (outgoing = null) : (outgoing.time += delta))
    else {
      let M = o(fighter, m && ks(/** @type {Wardrobe.Locomotion} */ (f))),
        v = M && n[M.clip]
      v &&
        v.seconds > /** @type {Wardrobe.Recovery} */ (M).time + 0.04 &&
        ((e = /** @type {Wardrobe.ActiveRecovery} */ (M)),
        /** @type {Wardrobe.Recovery} */ (M).clip === fighter.clip && (e.time += delta),
        (e.elapsed = 0),
        (e.end = v.seconds),
        (e.release = Math.min(0.2, (v.seconds - /** @type {Wardrobe.Recovery} */ (M).time) * 0.4)))
    }
    let y = w && l.time < fighter.time,
      x = y && fighter.time - l.time > 0.065
    ;((a.restart = x || (a.recovering && !free && a.clip === l.clip)),
      (a.delta = delta),
      (a.outgoing = outgoing),
      (a.recovering = !!e))
    let b = motionState?.action && r(l.clip, motionState)
    if (
      (free
        ? (a.duration = e?.blend ?? outgoing?.release ?? (m ? 0.16 : 0.24))
        : b
          ? (a.duration = 0.035)
          : fighter.free && motionState?.action && !motionState.locked
            ? (a.duration = zs(motionState, n[l.clip], l.time))
            : (a.duration = 0.066),
      (a.clip = e?.clip ?? l.clip),
      (a.time = e?.time ?? (b ? Math.max(0, l.time - b) : l.time)),
      (a.loop = !e && l.loop),
      (g || l.clip !== fighter.clip || motionState?.action !== 'attack' || w) && (i = null),
      y && !x)
    ) {
      let M = n[l.clip].effect?.skill.hits.find((hit) => hit > fighter.time),
        v = Math.min(M ?? 1 / 0, l.time + 0.12),
        k = l.time - delta
      i = {
        end: v,
        rate: (v - fighter.time) / (v - k),
      }
    }
    return (
      i && l.time < i.end ? (a.time = i.end - (i.end - l.time) * i.rate) : (i = null),
      (fighter.frame = motionState),
      (fighter.free = free),
      (fighter.weight = f?.weight ?? 0),
      (fighter.weapon = l.weapon),
      (fighter.clip = l.clip),
      (fighter.time = l.time),
      (fighter.action = motionState?.action),
      (fighter.start = motionState?.start),
      (fighter.section = motionState?.section),
      (fighter.aerial = motionState?.aerial),
      (fighter.airborne = l.y > 0.001),
      (fighter.locked = motionState?.locked),
      a
    )
  }
  return {
    update: s,
  }
}
var /** @type {Map<string,Partial<Pick<import('../../animation/motions.ts').Movement, 'roll'|'dash'>>>} */ map3 = new Map(Wn.map((n) => [n.id, Dn(/** @type {BoundariesTypes.WeaponBlueprint} */ (n))]))
map3.set('gun-sword', {
  roll: Be.roll.clips,
  dash: Be.dash.clips,
})
map3.set('nodachi', {
  roll: ['roll_combat_f_0'],
})
var set3 = new Set([
    ...Ie,
    'skill_04',
    'parry_l',
    'parry_counter_r',
    'attack_air_to_floor_02_end',
    ...[
      'nodachi_combo_attack_03_01',
      'nodachi_combo_attack_02_04',
      'nodachi_skill_06_stop',
      'gun_sword_combo_attack_01_01',
      'gun_sword_combo_attack_shoot_02',
      'gun_sword_combo_attack_05_02',
      ...Rn,
      'gun_sword_attack_air_to_floor_03_end',
      'gun_sword_aim_the_target_end',
      'gun_sword_skill_01_shoot',
      'gun_sword_parry_counter_attack_l',
      'gun_sword_parry_counter_attack_r',
    ].map(zt),
    ...['bow', 'dual-swords', 'fists', 'staff', 'hammer'].map((n) => /** @type {ReturnType<typeof Dn>} */ (map3.get(n)).counter),
  ]),
  set4 = new Set(['fists_grz_skill_m', 'staff_combo_attack_02_all', 'spear_buff', 'scythe_combo_attack_04_all'])
function Mt(/** @type {string} */ clip, /** @type {number} */ time, blend = 0.1, carry = 0.1) {
  return {
    clip,
    time,
    blend,
    carry,
  }
}
/** @param {Wardrobe.PreviousMotion} n @param {boolean|null|undefined} o @param {Wardrobe.ClipTable} r */
function Fs(n, o, r) {
  let { action, weapon, clip, time, section, locked, airborne, aerial } = n
  if (locked || action === 'ult' || action === 'hurt') return
  let u = Ln(weapon)
  if (airborne) {
    let m = o && u.jumpToRun
    return u.landing ? Mt(zt(m || u.landing), On(weapon, !!m), 0.095, 0.14) : void 0
  }
  if (!action || aerial) return
  if (action === 'guard' && u.guard) return Mt(zt(u.guard), 0, 0.07)
  let p = map3.get(weapon)
  if (action === 'roll' || action === 'dash') {
    let m = p?.[action]
    return o && u[action] && clip === m?.[0] ? Mt(zt(u[action]), time, 0.08, 0.16) : m?.includes(clip) ? Mt(clip, time) : void 0
  }
  if (action === 'attack') {
    if (clip === 'gun_fire_r' || clip === 'gun_fire_l')
      return Mt(zt(clip === 'gun_fire_r' ? u.shotRight : u.shotLeft), 0, 0.04, 0.16)
    let m = Nn(weapon)
    if (/** @type {number} */ (section) < m.length && !r[clip]?.effect?.skill?.skipReturn) {
      let g = m[/** @type {number} */ (section)]
      return g && Mt(zt(g), /** @type {number} */ (En(weapon)[/** @type {number} */ (section)]), 0.15, 0.16)
    }
  }
  let h = r[clip]
  if (set3.has(clip)) return Mt(clip, time)
  let skill = h?.effect?.skill
  if (skill && /** @type {number} */ (skill.hits.at(-1)) <= time && !set4.has(/** @type {string} */ (h.id))) return Mt(clip, time)
}
function Cs(/** @type {string} */ n, /** @type {Wardrobe.MotionState} */ fighter) {
  return n !== Ie[0] || fighter.action !== 'attack' || /** @type {number} */ (fighter.elapsed) >= /** @type {number} */ (fighter.firstHit)
    ? 0
    : /** @type {number} */ (fighter.offset) * (1 - smoothStep01(/** @type {number} */ (fighter.elapsed) / /** @type {number} */ (fighter.firstHit)))
}
/** @type {(clips: Wardrobe.ClipTable) => { update(actor: Wardrobe.MotionActor, gait: Wardrobe.Locomotion | undefined | null, delta: number): Wardrobe.MotionFrame }} */
var Oo = (n) => Lo(n, (o, r) => Fs(o, r, n), Cs)
var Ts = new fe(),
  /** @type {Record<'plume'|'quill'|'crown'|'aurora', Wardrobe.RibbonProfile>} */ Ps = {
    plume: [
      [0, 1, 'gold'],
      [0.16, 0.78, 'silk'],
      [0.76, 0.56, 'gold'],
      [1, 0],
    ],
    quill: [
      [0, 1, 'ice'],
      [0.19, 0.93, 'ebony'],
      [0.62, 0.64, 'silver'],
      [1, 0],
    ],
    crown: [
      [0, 1, 'gold'],
      [0.64, 0.64, 'silver'],
      [1, 0],
    ],
    aurora: [
      [0, 1, 'opal'],
      [0.17, 0.98, 'ebony'],
      [0.32, 0.8, 'gold'],
      [0.39, 0.87, 'silver'],
      [0.71, 0.7, 'pearl'],
      [1, 0],
    ],
  }
/** @type {(positions: number[] | Float32Array) => import('three').BufferGeometry} */
function Je(n) {
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new Z(n, 3)), bufferGeometry.computeVertexNormals(), bufferGeometry)
}

export { Eo, Oo, Ts, Ps, Je }
