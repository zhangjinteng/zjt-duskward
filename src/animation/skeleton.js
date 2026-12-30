// 骨架姿态驱动挂点和服装，材质按纹理别名取图。换装时保留手持物与骨骼的对应关系。
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as IdleTypes from './idle.ts' */
/** @import * as LibraryTypes from './library.ts' */
/** @import * as LoadoutTypes from '../core/loadout.ts' */
/** @import * as ContractsTypes from '../characters/wardrobe/contracts.ts' */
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
  Hc as Quaternion,
  Ic as Vector3,
  Jb as xe,
  Qc as Matrix4,
  Sd as et,
  Zc as BufferAttribute,
  ae as MeshStandardMaterial,
  fd as BufferGeometry,
  gd as InterleavedBuffer,
  hd as InterleavedBufferAttribute,
  j as qe,
  nc as ee,
  nd as Mesh,
  oa as He,
  qa as We,
  qd as DataTexture,
  qe as ot,
  sd as InstancedBufferAttribute,
  td as InstancedMesh,
  ya as Ae,
} from '../vendor/three-webgl.js'
import { isHero, isEcho, clamp, smoothStep } from './idle.ts'
import { loadTexture, texturePath, readJson, readBinary } from '../core/assets.ts'
import { weaponLook } from '../config/rules.js'
// 源坐标的轴向与渲染空间不同，保持这里的分量顺序。
function toRenderQuaternion(/** @type {readonly [number, number, number, number]} */ [e, o, r, s]) {
  return new Quaternion(-o, -r, e, s).normalize()
}
// 用带主元选择的消元法求校正权重。奇异矩阵不参与校正。
function invertKernelMatrix(/** @type {THREE.Quaternion[]} */ centers, /** @type {(a:THREE.Quaternion,b:THREE.Quaternion)=>number} */ kernel) {
  let size = centers.length,
    augmented = centers.map((center, /** @type {number} */ index) => {
      let float64Array = new Float64Array(2 * size)
      for (let index2 = 0; index2 < size; index2++) float64Array[index2] = kernel(center, centers[index2])
      return ((float64Array[size + index] = 1), float64Array)
    }),
    determinant = 1
  for (let pivotIndex = 0; pivotIndex < size; pivotIndex++) {
    let pivotRow = pivotIndex
    for (let candidate = pivotIndex + 1; candidate < size; candidate++) Math.abs(augmented[candidate][pivotIndex]) > Math.abs(augmented[pivotRow][pivotIndex]) && (pivotRow = candidate)
    ;[augmented[pivotIndex], augmented[pivotRow]] = [augmented[pivotRow], augmented[pivotIndex]]
    let row = augmented[pivotIndex],
      pivot = row[pivotIndex]
    if (!pivot) return null
    determinant *= pivot
    for (let column = pivotIndex; column < row.length; column++) row[column] /= pivot
    for (let otherRow of augmented) {
      if (otherRow === row) continue
      let factor = otherRow[pivotIndex]
      for (let columnIndex = pivotIndex; columnIndex < row.length; columnIndex++) otherRow[columnIndex] -= row[columnIndex] * factor
    }
  }
  return Math.abs(determinant) <= 1e-8 ? null : augmented.map((n) => n.slice(size))
}
/** @param {LibraryTypes.Driver} spec @param {Record<string, LibraryTypes.DrivenBone>} c */
function qt({ source, distance, axis, radius, targets, threshold, base, bones }, c) {
  let quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    b = /** @type {const} */ ({
      X: 'z',
      Y: 'x',
      Z: 'y',
    })[axis]
  function u(/** @type {THREE.Quaternion} */ g) {
    return (
      distance === 'SwingAngle' &&
        (quaternion.set(0, 0, 0, g.w), (quaternion[b] = -g[b]), quaternion.lengthSq() >= 1e-8 && g.multiply(quaternion.normalize()).normalize()),
      g
    )
  }
  let l = te.degToRad(radius) ** 2,
    T = (/** @type {THREE.Quaternion} */ g, /** @type {THREE.Quaternion} */ p) => Math.exp(-g.angleTo(p) / l),
    v = targets.map((target) => u(toRenderQuaternion(target.rotation))),
    h = invertKernelMatrix(v, T)
  if (!h) return () => {}
  let M = targets.length,
    float64Array = new Float64Array(M),
    float64Array2 = new Float64Array(M),
    d = Math.max(threshold, 1e-5),
    V = c[source],
    D = bones.map((bone, /** @type {number} */ index) => {
      let samples = []
      for (let [S, A] of targets.entries()) {
        let delta = A.deltas[index]
        if (!delta || S === base) continue
        let [z, R, y, , , , , F, B, Q] = delta,
          rotation = toRenderQuaternion(/** @type {[number,number,number,number]} */ (delta.slice(3, 7)))
        ;(rotation.w < 0 && rotation.set(-rotation.x, -rotation.y, -rotation.z, -rotation.w),
          samples.push({
            i: S,
            rotation,
            position: new Vector3(R, y, -z).multiplyScalar(0.01),
            scale: new Vector3(B, Q, F),
          }))
      }
      return {
        bone: c[bone],
        samples,
      }
    }),
    vector3 = new Vector3(),
    quaternion3 = new Quaternion()
  return () => {
    u(quaternion2.copy(V.rotation))
    for (let index = 0; index < M; index++) float64Array[index] = M === 1 ? 1 : T(quaternion2, v[index])
    let g = 0
    for (let index2 = 0; index2 < M; index2++) {
      let x = 0
      for (let index3 = 0; index3 < M; index3++) x += h[index2][index3] * float64Array[index3]
      ;((float64Array2[index2] = te.clamp(x, 0, 1) * targets[index2].scale), (g += float64Array2[index2]))
    }
    if (!(g <= 1e-4)) {
      for (let index4 = 0; index4 < M; index4++) {
        let x = float64Array2[index4] / g
        ;((float64Array2[index4] = x >= 1 - 1e-5 ? 1 : x), x <= d && (float64Array2[index4] = 0))
      }
      for (let { bone, samples } of D) {
        vector3.setScalar(1)
        for (let { i: S, rotation, position, scale } of samples) {
          let R = float64Array2[S]
          R &&
            (bone.position.addScaledVector(position, R),
            vector3.addScaledVector(scale, R),
            quaternion3.set(rotation.x * R, rotation.y * R, rotation.z * R, 1 + (rotation.w - 1) * R).normalize(),
            bone.rotation.premultiply(quaternion3))
        }
        ;(bone.scale.multiply(vector3), bone.rotation.normalize())
      }
    }
  }
}
/** @param {LibraryTypes.Shell} shell */
function xt({ bones, rotations, drivers }) {
  if (!drivers?.length) return () => {}
  let set = new Set(drivers.map((driver) => driver.source)),
    set2 = new Set(drivers.flatMap((driver) => driver.bones)),
    /** @type {Record<string, LibraryTypes.DrivenBone>} */ n = {},
    /** @type {LibraryTypes.DrivenBone[]} */ a = [],
    /** @type {Set<LibraryTypes.DrivenBone>} */ set3 = new Set()
  for (let [b, [u, l, T, v, h]] of bones.entries()) {
    let parent = l < 0 ? null : n[bones[l][0]],
      write = set2.has(u) || parent?.write,
      rest = new Matrix4().makeRotationFromQuaternion(toRenderQuaternion(rotations[b])).setPosition(T, v, h),
      d = (n[u] = {
        name: u,
        parent,
        write,
        rest,
        inverse: write && rest.clone().invert(),
        position: new Vector3(),
        rotation: new Quaternion(),
        scale: new Vector3(),
      })
    ;(write || set.has(u)) && (a.push(d), set3.add(d), parent && set3.add(parent))
  }
  let c = drivers.map((driver) => qt(driver, n)),
    matrix4 = new Matrix4(),
    quaternion = new Quaternion()
  return (/** @type {LibraryTypes.Matrices} */ b) => {
    for (let set3Item of set3) matrix4.multiplyMatrices(b[set3Item.name], set3Item.rest).decompose(set3Item.position, set3Item.rotation, set3Item.scale)
    for (let index = a.length - 1; index >= 0; index--) {
      let { parent: parent2, position, rotation, scale } = a[index]
      parent2 &&
        (quaternion.copy(parent2.rotation).invert(),
        position.sub(parent2.position).applyQuaternion(quaternion).divide(parent2.scale),
        rotation.premultiply(quaternion).normalize(),
        scale.divide(parent2.scale))
    }
    for (let u of c) u()
    for (let u of a) {
      let { parent: parent3, position: position2, rotation: rotation2, scale: scale2 } = u
      ;(parent3 &&
        (position2.multiply(parent3.scale).applyQuaternion(parent3.rotation).add(parent3.position),
        rotation2.premultiply(parent3.rotation),
        scale2.multiply(parent3.scale)),
        u.write && b[u.name].compose(position2, rotation2, scale2).multiply(/** @type {THREE.Matrix4} */ (u.inverse)))
    }
  }
}
/** @type {[string,string,number,number,number][]} */
var Ht = [
  ['upperarm', 'lowerarm', 0.65, -0.8, -0.2],
  ['lowerarm', 'hand', 0.5, 0.6, 0.2],
  ['thigh', 'calf', 0.6, -1, -0.5],
  ['calf', 'foot', 0.5, 0.5, 0.5],
]
function gt(/** @type {THREE.Quaternion} */ position, /** @type {number} */ o) {
  let r = Math.abs(position.w),
    s = 1 - o,
    t = o
  if (r < 0.9999) {
    let n = Math.acos(r),
      a = 1 / Math.sin(n)
    ;((s = Math.sin(s * n) * a), (t = Math.sin(t * n) * a))
  }
  return position.set(position.x * s, position.y * s, position.z * s, position.w * s + (position.w < 0 ? -t : t)).normalize()
}
/** @param {LibraryTypes.Shell} shell */
function vt({ bones, rotations }) {
  let /** @type {Record<string,LibraryTypes.TwistBone>} */ r = {}
  for (let [l, [T, v, h, M, C]] of bones.entries()) {
    let rest = toRenderQuaternion(rotations[l])
    r[T] = {
      name: T,
      parent: v < 0 ? null : r[bones[v][0]],
      pivot: new Vector3(h, M, C),
      rest,
      inverse: rest.clone().invert(),
    }
  }
  let s = []
  for (let l of ['_l', '_r'])
    for (let [T, v, swing, M, C] of Ht) {
      let distal = M > 0,
        root = r[T + '_correctiveRoot' + l]
      root.local = new Quaternion()
      let rolls = [M, C].map((amount, index) => {
        let k = r[T + '_twist_0' + (index + 1) + l],
          g = k.name === 'calf_twist_02_r' ? r.calf_twistCor_02_r : k
        ;((g.local = new Quaternion()), (k.point = new Vector3()))
        let p = distal ? index === 1 : index === 0
        return {
          local: g.local,
          point: k.point,
          amount,
          t: p ? 0.333 : 0.667,
        }
      })
      s.push({
        start: r[T + l],
        end: r[v + l],
        swing,
        root,
        distal,
        rolls,
      })
    }
  let t = []
  for (let l of Object.values(r))
    (!l.local && !l.point && !l.parent?.affected) || ((l.affected = !0), t.push(l))
  let quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    quaternion3 = new Quaternion(),
    vector3 = new Vector3(1, 1, 1),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  function u(/** @type {LibraryTypes.Matrices} */ l, /** @type {LibraryTypes.TwistBone} */ { name, parent, rest: rest2, inverse }) {
    ;(quaternion
      .copy(inverse)
      .multiply(quaternion3.setFromRotationMatrix(l[/** @type {LibraryTypes.TwistBone} */ (parent).name]).invert())
      .multiply(quaternion3.setFromRotationMatrix(l[name]))
      .multiply(rest2)
      .normalize(),
      quaternion2.set(0, 0, quaternion.z, quaternion.w),
      quaternion2.lengthSq() < 1e-8 ? quaternion2.identity() : quaternion2.normalize())
  }
  return (/** @type {LibraryTypes.Matrices} */ l) => {
    for (let { start, end, swing: swing2, root: root2, distal: distal2, rolls: rolls2 } of s) {
      ;(u(l, start),
        quaternion2.invert(),
        gt(/** @type {THREE.Quaternion} */ (root2.local).copy(quaternion).multiply(quaternion2).invert(), swing2).premultiply(quaternion2),
        distal2 && u(l, end),
        vector32.copy(start.pivot).applyMatrix4(l[start.name]),
        vector33.copy(end.pivot).applyMatrix4(l[end.name]))
      for (let { local, point, amount, t: w } of rolls2)
        (gt(local.copy(quaternion2), 1 - Math.abs(amount)), point.lerpVectors(vector32, vector33, w))
    }
    for (let { name, parent, pivot, inverse, local: local2, point: point2 } of t) {
      let d = l[/** @type {LibraryTypes.TwistBone} */ (parent).name]
      if (!local2 && !point2) {
        l[name].copy(d)
        continue
      }
      ;(quaternion3.setFromRotationMatrix(d), local2 && quaternion3.multiply(/** @type {LibraryTypes.TwistBone} */ (parent).rest).multiply(local2).multiply(inverse).normalize())
      let V = point2 ?? vector32.copy(pivot).applyMatrix4(d)
      ;(vector34.copy(pivot).applyQuaternion(quaternion3).negate().add(V), l[name].compose(vector34, quaternion3, vector3))
    }
  }
}
var Wt = new Vector3(1, 1, 1),
  Nt = new Vector3(0, 1, 0),
  G = (/** @type {THREE.Vector3Like} */ e, /** @type {THREE.Vector3} */ o) => o.clone().sub(e).normalize()
/** @param {readonly number[]} [r] */
function Mt(/** @type {LibraryTypes.Vectors} */ e, /** @type {string} */ o, r) {
  let s = G(e['hand' + o], e['middle_01' + o]),
    t = r ? new Vector3(...r).normalize() : G(e['pinky_01' + o], e['index_01' + o]),
    n = t.clone().cross(s).normalize()
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(t, n.clone().cross(t), n))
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
function Te(/** @type {THREE.Quaternion} */ e, /** @type {number} */ o, /** @type {THREE.Vector3} */ r) {
  return e.premultiply(new Quaternion().setFromAxisAngle(r, te.degToRad(o)))
}
function Kt(/** @type {THREE.Matrix4} */ e, /** @type {Float32Array} */ o, /** @type {number} */ r) {
  for (let index = 0; index < 3; index++) for (let index2 = 0; index2 < 4; index2++) o[r++] = e.elements[index2 * 4 + index]
}
function Tt(/** @type {LibraryTypes.Shell} */ e) {
  let { bones } = e,
    /** @type {ReturnType<typeof vt> | undefined} */ r = e.drivers && vt(e),
    s = e.drivers && xt(e),
    /** @type {LibraryTypes.Vectors} */ t = {},
    /** @type {LibraryTypes.Vectors} */ n = {},
    /** @type {LibraryTypes.Matrices} */ a = {},
    /** @type {LibraryTypes.Quaternions} */ i = {},
    c = []
  for (let [w, , k, g, p] of bones) {
    ;((t[w] = new Vector3(k, g, p)), (a[w] = new Matrix4()))
    let x = /** @type {Record<string,number[]>} */ (at)[w]
    if (!x) continue
    n[w] = new Vector3(...x.slice(1))
    let S = (i[w] = new Quaternion())
    c.push({
      index: x[0],
      q: S,
      matrix: a[w],
    })
  }
  let matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    quaternion = new Quaternion(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    quaternion2 = new Quaternion(),
    set = new Set()
  function h(/** @type {string} */ w, /** @type {THREE.Quaternion} */ k, /** @type {THREE.Vector3Like} */ g) {
    a[w].compose(vector32.copy(t[w]).applyQuaternion(k).negate().add(g), k, Wt)
  }
  let M = (/** @type {string} */ w, /** @type {string} */ k) => vector3.copy(t[w]).applyMatrix4(a[k])
  function C(/** @type {'_l' | '_r'} */ w) {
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
      F = new Quaternion().setFromUnitVectors(R, G(n[g], n[p])),
      axis = ht[w === '_l' ? 'left' : 'right'].axis,
      Q = Mt(n, w, axis).multiply(Mt(t, w).invert()),
      O = /** @type {{wrist:number[];flex:number[]} & Partial<Record<'index'|'middle'|'ring'|'pinky'|'thumb',number>>} */ (Xt[w]),
      E = w === '_l' ? -1 : 1,
      ke = new Vector3(...axis).normalize(),
      De = G(n[x], n['middle_01' + w]),
      Dt = ke.clone().cross(De).normalize(),
      re = Te(Q.clone(), E * O.wrist[0], ke)
    ;(Te(re, E * O.wrist[1], De), Te(re, O.wrist[2], Dt))
    let vector34 = new Vector3(),
      Z = new Vector3(),
      ae = new Vector3(),
      se = new Vector3(),
      quaternion3 = new Quaternion(),
      quaternion4 = new Quaternion(),
      ye = new Quaternion(),
      Be = new Quaternion(),
      Oe = new Quaternion(),
      Fe = new Quaternion(),
      Bt = G(t[S], t[A]),
      Ot = G(t[A], t[j]),
      J = new Quaternion(),
      Qe = new Quaternion(),
      Qt = it(t[j], t[z], t[A].clone().sub(t[S])),
      Et = new Quaternion().setFromUnitVectors(Bt, G(n[S], n[A])),
      ie = []
    for (let q of /** @type {const} */ (['index', 'middle', 'ring', 'pinky', 'thumb'])) {
      let parent = x
      for (let L of ['metacarpal', '01', '02', '03']) {
        let Y = q + '_' + L + w
        if (!t[Y]) continue
        let ce = q + (L === '01' ? '_02' : '_03') + w,
          correction = Q.clone(),
          curled = re.clone()
        if (L === '01' || L === '02') {
          let Lt = G(t[Y], t[ce]).applyQuaternion(Q),
            Ge = G(n[Y], n[ce])
          correction.premultiply(new Quaternion().setFromUnitVectors(Lt, Ge))
          let Gt = G(t[Y], t[ce]).applyQuaternion(re)
          curled.premultiply(new Quaternion().setFromUnitVectors(Gt, Ge))
        } else L === '03' && (correction.copy(/** @type {(typeof ie)[number]} */ (ie.at(-1)).correction), curled.copy(/** @type {(typeof ie)[number]} */ (ie.at(-1)).curled))
        ;(L !== 'metacarpal' && q !== 'thumb' && Te(curled, E * (O.flex[Number(L) - 1] + (O[q] ?? 0)), ke),
          ie.push({
            name: Y,
            parent,
            correction,
            curled,
          }),
          (parent = Y))
      }
    }
    let Ee = 'lowerarm_correctiveRoot' + w,
      Ie = 'lowerarm_twist_01' + w,
      Le = 'lowerarm_twist_02' + w,
      /** @type {[string,number][]} */ It = r
        ? []
        : [
            [Le, 1 / 3],
            [Ie, 2 / 3],
          ]
    for (let q of [k, g, p, x, S, A, j, z, ...ie.map((N) => N.name)]) set.add(q)
    if (!r) for (let q of [Ee, Ie, Le]) set.add(q)
    return (/** @type {number | undefined} */ q) => {
      ;(vector34.copy(n[x]).applyMatrix4(a[x]),
        Z.copy(n[p]).applyMatrix4(a[p]),
        quaternion3.multiplyQuaternions(i[g], F),
        vector33.subVectors(vector34, Z).normalize(),
        quaternion.setFromUnitVectors(vector3.copy(y).applyQuaternion(quaternion3), vector33),
        quaternion4.multiplyQuaternions(quaternion, quaternion3))
      let N = te.smoothstep(i[x].angleTo(i['index_01' + w]), 0.5, 0.93)
      if (
        (ye.copy(Q).slerp(re, N).premultiply(i[x]),
        h(k, i[k], M(k, 'spine_05')),
        h(g, quaternion3, vector3.copy(Z).sub(vector32.copy(t[p]).sub(t[g]).applyQuaternion(quaternion3))),
        h(p, quaternion4, Z),
        !r)
      ) {
        ;(quaternion2.setFromUnitVectors(vector3.copy(y).applyQuaternion(ye), vector33),
          Be.multiplyQuaternions(quaternion2, ye),
          h(Ee, Fe.copy(quaternion3).slerp(quaternion4, 0.5), Z))
        for (let [L, Y] of It) (Oe.copy(quaternion4).slerp(Be, Y), h(L, Oe, vector3.lerpVectors(Z, vector34, Y)))
      }
      h(x, ye, vector34)
      for (let { name, parent: parent2, correction: correction2, curled: curled2 } of ie)
        (Fe.copy(correction2).slerp(curled2, N).premultiply(i[name]), h(name, Fe, M(name, parent2)))
      ;(ae.copy(n[A]).applyMatrix4(a[A]),
        se.copy(n[j]).applyMatrix4(a[j]),
        se.addScaledVector(Nt, t[j].y - n[j].y),
        J.multiplyQuaternions(i[S], Et),
        Qt(se, i[j], i[z], q, ae, J),
        quaternion.setFromUnitVectors(vector3.copy(Ot).applyQuaternion(J), vector33.subVectors(se, ae).normalize()),
        Qe.multiplyQuaternions(quaternion, J),
        h(S, J, vector3.copy(ae).sub(vector32.copy(t[A]).sub(t[S]).applyQuaternion(J))),
        h(A, Qe, ae),
        h(j, i[j], se),
        h(z, i[z], M(z, j)))
    }
  }
  let U = C('_l'),
    d = C('_r'),
    V = ['spine_01', 'spine_02', 'spine_03', 'spine_04', 'spine_05', 'neck_01', 'neck_02', 'head']
  ;(set.add('root'), set.add('pelvis'), V.forEach((w) => set.add(w)))
  let D = bones.map(([w, k]) => ({
    matrix: a[w],
    follow: set.has(w) ? null : a[bones[k][0]],
  }))
  return (/** @type {Float32Array} */ w, /** @type {number} */ k, /** @type {Float32Array} */ g, /** @type {number} */ p, /** @type {number | undefined} */ x) => {
    for (let { index, q: rotation, matrix } of c)
      (bt(matrix, w, k + index * 12), rotation.setFromRotationMatrix(matrix4.extractRotation(matrix)).normalize())
    let S = vector3.copy(n.pelvis).applyMatrix4(a.pelvis)
    ;((S.y += t.pelvis.y - n.pelvis.y), h('pelvis', i.pelvis, S))
    let A = 'pelvis'
    for (let z of V) (h(z, i[z], M(z, A)), (A = z))
    ;(U(x), d(x))
    for (let { matrix: matrix2, follow } of D) follow && matrix2.copy(follow)
    ;(r?.(a), s?.(a))
    let j = p * D.length * 12
    for (let { matrix: matrix3 } of D) (Kt(matrix3, g, j), (j += 12))
  }
}
function ne(/** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ r) {
  return smoothStep((r - e) / (o - e))
}
function $t() {
  let uint8Array = new Uint8Array(589824),
    r = 77594,
    s = () => (r = (Math.imul(r, 1664525) + 1013904223) >>> 0) / 4294967296
  for (let index = 0; index < 384; index++) {
    let a = (index + 0.5) / 384,
      i = Math.min(a, 1 - a),
      c =
        0.92 +
        0.025 * Math.sin(a * 123) +
        0.019 * Math.sin(a * 497) +
        s() * 0.04 -
        0.1 * Math.pow(1 - 2 * i, 3)
    for (let index2 = 0; index2 < 384; index2++) {
      let f = (index2 + 0.5) / 384,
        b = (index2 * 384 + index) * 4,
        u = c
      for (let index3 = 0; index3 < 6; index3++) {
        let D = Math.abs(a - 0.075 - index3 * 0.163 + 0.021 * Math.sin(f * 6 + index3))
        D < 0.022 && (u -= (0.23 + 0.14 * Math.cos(index3 * 2)) * (1 - ne(0, 0.022, D)))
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
      ;((uint8Array[b] = d * (C ? 238 : 165)),
        (uint8Array[b + 1] = d * (C ? 157 : 19)),
        (uint8Array[b + 2] = d * (C ? 49 : 23)),
        (uint8Array[b + 3] = f < u ? 255 : 0))
    }
  }
  let dataTexture = new DataTexture(uint8Array, 384, 384)
  return (
    (dataTexture.colorSpace = xe),
    (dataTexture.generateMipmaps = !0),
    (dataTexture.minFilter = We),
    (dataTexture.magFilter = He),
    (dataTexture.needsUpdate = !0),
    dataTexture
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
  for (let index = 0; index < K; index++)
    for (let index2 = 0; index2 < I; index2++) {
      let s = index * I + index2
      for (let [t, n, a] of [
        [1, 0, 0.85],
        [0, 1, 0.91],
        [1, 1, 0.38],
        [-1, 1, 0.38],
        [0, 2, 0.21],
        [2, 0, 0.16],
      ]) {
        if (index2 + t < 0 || index2 + t >= I || index + n >= K) continue
        let i = s + I * n + t,
          c = X[s],
          m = X[i],
          f = 0.89 + 0.59 * (c.v + m.v) * 0.5,
          magnitude = Math.hypot((c.u - m.u) * f, c.drape * c.v - m.drape * m.v, (c.fold - m.fold) * 0.72)
        e.push(3 * s, 3 * i, magnitude, index === 0 ? 0 : a * 0.5, index === 0 ? a : a * 0.5)
      }
    }
  return new Float64Array(e)
}
function to(/** @type {Float32Array} */ e, /** @type {Float64Array} */ o) {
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
function de(/** @type {Float32Array} */ e, /** @type {BoundariesTypes.Position} */ position, /** @type {BoundariesTypes.Position} */ position2, /** @type {number} */ s) {
  let t = position2.x - position.x,
    n = position2.y - position.y,
    a = position2.z - position.z,
    i = 1 / (t * t + n * n + a * a + 1e-7)
  for (let c = I * 3; c < ze; c += 3) {
    let m = e[c] - position.x,
      f = e[c + 1] - position.y,
      b = e[c + 2] - position.z,
      fraction = clamp((m * t + f * n + b * a) * i),
      l = m - fraction * t,
      T = f - fraction * n,
      v = b - fraction * a,
      h = l * l + T * T + v * v
    if (h >= s * s) continue
    let M = s / Math.sqrt(h + 1e-9) - 1
    ;((e[c] += l * M), (e[c + 1] += T * M), (e[c + 2] += v * M))
  }
}
function zt(/** @type {THREE.Scene} */ e, /** @type {LibraryTypes.Uniform} */ o) {
  let meshStandardMaterial = new MeshStandardMaterial({
    color: 16777215,
    roughness: 0.81,
    metalness: 0.07,
    map: $t(),
    alphaTest: 0.43,
    side: qe,
    emissive: 2556934,
  })
  Me(meshStandardMaterial, o)
  let geometry = new et(1, 1, I - 1, K - 1),
    t = /** @type {THREE.BufferAttribute} */ (geometry.attributes.position).setUsage(ee)
  for (let index = 0; index < X.length; index++) geometry.attributes.uv.setXY(index, X[index].u, X[index].v)
  let mesh = new Mesh(geometry, meshStandardMaterial)
  ;((mesh.name = 'Warden mantle'),
    (mesh.frustumCulled = !1),
    (mesh.castShadow = mesh.receiveShadow = !0),
    (mesh.visible = !1),
    e.add(mesh))
  let float32Array = new Float32Array(ze),
    i = float32Array.slice(),
    c = float32Array.slice(),
    m = eo(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    T = new Vector3(),
    /** @type {LibraryTypes.CapePose | null} */ v,
    h = 0
  function M(/** @type {LibraryTypes.CapePose} */ d, /** @type {number} */ V) {
    ;(vector32.subVectors(d.leftShoulder, d.rightShoulder).normalize(),
      vector33.subVectors(d.neck, d.hips).normalize().cross(vector32).normalize(),
      vector3.copy(d.leftShoulder).lerp(d.rightShoulder, 0.5).lerp(d.chest, 0.54).addScaledVector(vector33, 0.222),
      vector34.subVectors(vector3, T))
    let D = d !== v || vector34.lengthSq() > 0.78 ** 2
    ;(T.copy(vector3), (v = d))
    let w = ne(0.94, 0.37, vector3.y),
      k = 0.046 * Math.sin(V * 5.1) + 0.063 * Math.sin(V * 2.8)
    for (let index2 = 0; index2 < I * K; index2++) {
      let { u: p, v: x, x: S, fold, drape } = X[index2],
        z = S * (0.425 + 0.26 * x) + 0.08 * x * Math.sin(V * 3 + p),
        R =
          fold +
          0.31 * x +
          0.12 * Math.sin(x * Math.PI) +
          k * x * x +
          0.076 * ne(0, 0.14, x) * ne(0.56, 0.19, x),
        y = x * x * (0.075 * Math.sin(5 * x + V * 5 + p) + 0.05 * Math.sin(11 * x - V * 7))
      for (let index3 = 0; index3 < 3; index3++) {
        let B = index2 * 3 + index3,
          Q = vector3.getComponent(index3) + vector32.getComponent(index3) * z + vector33.getComponent(index3) * (R + y) - (index3 === 1 ? x * drape : 0)
        if (((c[B] = Q), D || index2 < I)) {
          i[B] = float32Array[B] = Q
          continue
        }
        let O = (float32Array[B] - i[B]) * 0.951
        ;((i[B] = float32Array[B]),
          (float32Array[B] += Math.min(0.146, Math.max(-0.146, O)) + vector34.getComponent(index3) * (0.91 - 0.78 * x)),
          index3 === 1 && (float32Array[B] -= 14 / (oe * oe)),
          (float32Array[B] += vector33.getComponent(index3) * (51e-5 + 29e-5 * Math.sin(6 * V + 7 * x + p)) * x))
      }
    }
    for (let index4 = 0; index4 < 5; index4++) {
      ;(to(float32Array, m),
        (index4 === 1 || index4 === 4) &&
          (de(float32Array, d.chest, d.hips, 0.37),
          de(float32Array, d.hips, d.leftKnee, 0.29),
          de(float32Array, d.hips, d.rightKnee, 0.29),
          de(float32Array, d.leftKnee, d.leftFoot, 0.21),
          de(float32Array, d.rightKnee, d.rightFoot, 0.21)))
      for (let p = I * 3; p < ze; p += 3) {
        let x = X[p / 3].v,
          S = c[p] - float32Array[p],
          A = c[p + 1] - float32Array[p + 1],
          j = c[p + 2] - float32Array[p + 2],
          z = Math.sqrt(S * S + A * A + j * j) + 1e-5,
          R = 0.032 + 0.8 * x * (0.42 + 0.58 * ne(0.1, 0.52, x)) + 0.92 * w,
          y = Math.max(7e-4 + 0.014 * (1 - x) ** 2, 1 - R / z)
        ;((float32Array[p] += S * y), (float32Array[p + 1] = Math.max(0.026, float32Array[p + 1] + A * y)), (float32Array[p + 2] += j * y))
      }
    }
    for (let g = 1; g < ze; g += 3) float32Array[g] = Math.max(0.026, float32Array[g])
  }
  function C(/** @type {LibraryTypes.CapePose | undefined} */ d, /** @type {number} */ V, /** @type {number} */ D) {
    if (((mesh.visible = !!d), !d)) {
      v = null
      return
    }
    if (((h = Math.min(0.05, h + V)), v !== d && (h = Math.max(1 / oe, h)), !(h < 1 / oe))) {
      for (; h >= 1 / oe;) ((h -= 1 / oe), M(d, D - h))
      ;(t.array.set(float32Array), (t.needsUpdate = !0), geometry.computeVertexNormals())
    }
  }
  function U() {
    ;(mesh.removeFromParent(), geometry.dispose(), /** @type {THREE.Texture} */ (meshStandardMaterial.map).dispose(), meshStandardMaterial.dispose())
  }
  return {
    update: C,
    dispose: U,
  }
}
/** @returns {LibraryTypes.CastRequest} */
function kt(/** @type {LibraryTypes.Wardrobe | undefined} */ e) {
  return e?.loadHero?.() ?? Promise.all([/** @type {Promise<LibraryTypes.Index>} */ (readJson('cast/index')), readBinary('cast/hero.poses')])
}
/** @param {LibraryTypes.Surface | null} [o] @returns {Promise<[string, ArrayBuffer]>} */
async function Ve(/** @type {string} */ e, o) {
  let r = 'cast/' + e + '.mesh'
  return [e, await (o ? o.readRig(r) : readBinary(r))]
}
async function Ft(/** @type {LibraryTypes.Index} */ e, /** @type {LibraryTypes.Surface | null | undefined} */ o) {
  if (!e.geometry.hero.shell) return
  let [r, skin] = await Promise.all(
    ['cast/shell.bin', 'cast/skin.bin'].map((t) => (o ? o.readRig(t) : readBinary(t))),
  )
  if (skin.byteLength !== e.geometry.hero.shell.vertices * 8 * 4) throw new Error('Invalid Manny weights')
  return {
    shell: ct(r),
    skin,
  }
}
/** @returns {Promise<[string, LibraryTypes.DrawMaps]>} */
async function ro(/** @type {string} */ e, /** @type {LibraryTypes.Surface | null | undefined} */ o, /** @type {string | false | undefined} */ r) {
  let s = o ? null : new ot(),
    [albedo, normal] = await Promise.all(
      ['albedo', 'normal'].map((a) => {
        let i = texturePath('cast/' + (a === 'albedo' && r ? r : e + '-' + a))
        return o ? o.texture(i) : loadTexture(/** @type {THREE.TextureLoader} */ (s), i)
      }),
    )
  albedo.colorSpace = xe
  for (let a of [albedo, normal]) ((a.flipY = !1), (a.anisotropy = 4))
  return [
    e,
    {
      albedo,
      normal,
    },
  ]
}
function ao(/** @type {{vertices:number,indices:number}} */ e, /** @type {ArrayBuffer} */ o) {
  let interleavedBuffer = new InterleavedBuffer(new Float32Array(o, 0, e.vertices * 17), 17),
    bufferGeometry = new BufferGeometry()
  for (let [t, n, a] of /** @type {const} */ ([
    ['position', 3, 0],
    ['normal', 3, 3],
    ['uv', 2, 6],
    ['paletteIndex', 4, 8],
    ['paletteWeight', 4, 12],
    ['section', 1, 16],
  ]))
    bufferGeometry.setAttribute(t, new InterleavedBufferAttribute(interleavedBuffer, n, a))
  return (bufferGeometry.setIndex(new BufferAttribute(new Uint32Array(o, interleavedBuffer.array.byteLength, e.indices), 1)), bufferGeometry)
}
/** @param {LibraryTypes.Body | null} [a] */
function H(/** @type {THREE.Object3D} */ e, /** @type {LibraryTypes.Stage} */ o, /** @type {string} */ r, /** @type {number} */ s, /** @type {(keyof LibraryTypes.Index['geometry'])[]} */ t, /** @type {LibraryTypes.Uniform} */ clock, a) {
  let i = r === 'previewEcho',
    c = i ? 'echo' : r,
    /** @type {'hero' | 'boss'} */ m = c === 'boss' ? 'boss' : 'hero',
    f = o.meta[m],
    b = t.includes('hero') ? /** @type {LibraryTypes.Hero} */ (f).sockets : null,
    u = c === 'hero' ? o.deform : c === 'boss' ? o.bossDeform : null,
    l = c === 'hero' ? o.library?.createMotion : null,
    T = yt(f, /** @type {Float32Array} */ (o[m]), b, u, l),
    v = f.count + (b?.length ?? 0),
    float32Array = new Float32Array(v * 12 * s),
    dataTexture = new DataTexture(float32Array, v * 3, s, je, Ae),
    C = new InstancedBufferAttribute(new Float32Array(4 * s), 4).setUsage(ee),
    U = c === 'boss' ? o.bossFinish : void 0,
    mannequin = m === 'hero' && !a,
    V = mannequin ? new InstancedBufferAttribute(new Float32Array(2 * s), 2).setUsage(ee) : null,
    D = mannequin && o.meta.geometry.hero.shell,
    w = D && Tt(D),
    skinMap = D && new DataTexture(new Float32Array(D.bones.length * 12 * s), D.bones.length * 3, s, je, Ae),
    syncSkin = w
      ? (/** @type {number} */ y, /** @type {LibraryTypes.Actor} */ F) => {
          let Q =
            F &&
            (F.pitch ||
              F.motionState?.aerial ||
              F.impactPose?.weight ||
              F.dashing ||
              /** @type {number} */ (F.fallTime) > 0 ||
              Math.abs(F.y) > 0.002)
              ? void 0
              : (e.userData.groundOffset ?? 0) - (F?.y ?? 0)
          w(float32Array, y * v * 12, /** @type {Float32Array} */ (/** @type {THREE.DataTexture} */ (skinMap).image.data), y, Q)
        }
      : void 0,
    customDepthMaterial = o.nodeMaterial ? null : pt(dataTexture, U?.drape, mannequin, skinMap),
    x = c === 'echo' || c === 'wraith',
    S = t.map((/** @type {keyof LibraryTypes.Index['geometry']} */ y) => {
      let geometry = ao(o.meta.geometry[y], o.meshes[y])
      ;(mannequin && (lt(/** @type {import('../effects/rig.ts').Skin} */ (geometry), o.skin), geometry.setAttribute('bootPlant', /** @type {THREE.InstancedBufferAttribute} */ (V))), geometry.setAttribute('pulse', C))
      let texture = o.textures[y],
        atlas = mannequin ? o.shell : void 0,
        O =
          o.nodeMaterial?.(r, dataTexture, {
            maps: texture,
            mannequin,
            name: y,
            atlas,
            skinMap,
          }) ?? mt(r, texture, dataTexture, clock, U, mannequin, atlas, skinMap)
      c === 'boss' && !o.nodeMaterial && Me(/** @type {THREE.MeshStandardMaterial} */ (O), /** @type {LibraryTypes.Uniform} */ (o.bossVisibility))
      let instancedMesh = new InstancedMesh(geometry, O, s)
      return (
        (instancedMesh.name = c + '-batch-' + y),
        syncSkin && (instancedMesh.userData.syncSkin = syncSkin),
        (instancedMesh.castShadow = !x),
        (instancedMesh.receiveShadow = !x),
        customDepthMaterial && (instancedMesh.customDepthMaterial = customDepthMaterial),
        instancedMesh.instanceMatrix.setUsage(ee),
        (instancedMesh.frustumCulled = !1),
        (instancedMesh.count = 0),
        e.add(instancedMesh),
        instancedMesh
      )
    }),
    A,
    /** @type {(ReturnType<LibraryTypes.Wardrobe["bindProps"]> & { commit?(count:number,mesh:THREE.Object3D): void }) | null | undefined} */ j
  try {
    ;((A = a?.bind(e, S[0], /** @type {ContractsTypes.GripRig} */ (f), o.hero)),
      (j =
        c === 'hero'
          ? o.library?.bindProps?.(/** @type {THREE.Group} */ (e), /** @type {LibraryTypes.Hero} */ (f), o.hero, clock, A?.joints, isHero, o.propModel)
          : i
            ? o.library?.bindEchoProps?.(e, /** @type {LibraryTypes.Hero} */ (f), o.hero, clock)
            : null))
  } catch (y) {
    A?.release?.()
    for (let mesh of S) (mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose(), mesh.dispose())
    throw (dataTexture.dispose(), skinMap && skinMap.dispose(), customDepthMaterial?.dispose(), y)
  }
  let z = 0,
    matrix4 = new Matrix4()
  return {
    surface: i
      ? {
          batch: S[0],
          poses: dataTexture,
          skinMap,
          clock,
        }
      : null,
    add(/** @type {LibraryTypes.Actor} */ position, /** @type {number} */ F) {
      if (z >= s) throw new RangeError('Exceeded ' + c + ' batch capacity')
      ;(T(position, F, float32Array, z),
        V?.setXY(z, st(position), e.userData.groundOffset ?? 0),
        U?.drape?.update(/** @type {import('../../types/boundaries.ts').ClothPose} */ (position), F, float32Array),
        A?.pose(/** @type {ContractsTypes.GripActor} */ (position), F, float32Array),
        matrix4.makeRotationY(position.displayYaw ?? position.yaw).setPosition(position.x, position.y, position.z))
      let B = j?.(/** @type {LibraryTypes.PropActor} */ (position), float32Array, z, matrix4)
      syncSkin?.(z, position)
      let Q = /** @type {LoadoutTypes.Weapon} */ (position.visualWeapon ?? position.weapon)
      for (let E of S) E.setMatrixAt(z, matrix4)
      let O = c !== 'wraith' && position.secondary && weaponLook(position.secondary).docks
      ;(C.setXYZW(
        z,
        position.flash ?? 0,
        position.opacity ?? 1,
        i && position.previewTarget ? ft - Number(weaponLook(Q).twinHands) : weaponLook(Q).shade,
        B ?? (i && position.bare ? ve.bare : O && b ? ve.pair : ve.solo),
      ),
        z++)
    },
    dispose() {
      ;(j?.dispose?.(), A?.release())
      for (let mesh2 of S) (mesh2.removeFromParent(), mesh2.geometry.dispose(), mesh2.material.dispose(), mesh2.dispose())
      ;(dataTexture.dispose(), skinMap && skinMap.dispose(), customDepthMaterial?.dispose())
    },
    commit() {
      ;(j?.commit?.(z, S[0]), z || A?.rest())
      for (let y of S) ((y.count = z), (y.visible = z > 0), z && (y.instanceMatrix.needsUpdate = !0))
      z &&
        ((C.needsUpdate = !0),
        V && (V.needsUpdate = !0),
        (dataTexture.needsUpdate = !0),
        skinMap && (skinMap.needsUpdate = !0),
        (z = 0))
    },
  }
}
function St(/** @type {THREE.Object3D} */ e, /** @type {LibraryTypes.Stage} */ o, /** @type {number} */ r, /** @type {LibraryTypes.Uniform} */ s) {
  let t = H(e, o, 'hero', r, ['hero'], s),
    map = new Map()
  function a(/** @type {IdleTypes.PoseActor} */ i) {
    let c = o.bodyOf?.(i)
    return c ? (map.has(c) || map.set(c, H(e, o, 'hero', 1, ['hero'], s, c)), map.get(c)) : t
  }
  return {
    add(/** @type {IdleTypes.PoseActor} */ i, /** @type {number} */ c) {
      a(i).add(i, c)
    },
    commit() {
      t.commit()
      for (let i of map.values()) i.commit()
    },
    release(/** @type {LibraryTypes.Body} */ i) {
      ;(map.get(i)?.dispose(), map.delete(i))
    },
    dispose() {
      t.dispose()
      for (let i of map.values()) i.dispose()
    },
  }
}
var _t = (/** @type {LibraryTypes.Body | null | undefined} */ e) => (e ? (/** @type {IdleTypes.ActorIdentity} */ actor) => (isHero(actor) ? e : null) : null)
/** @returns {Promise<LibraryTypes.Stage>} */
/** @param {LibraryTypes.Deform | null} [deform] @param {LibraryTypes.CastRequest} [r] @returns {Promise<LibraryTypes.Stage>} */
async function Ce(/** @type {LibraryTypes.Wardrobe} */ library, deform, r) {
  let [[meta, t], n] = await Promise.all([r ?? kt(library), Ve('hero', library.sources)])
  return (
    library.attach(meta.hero),
    {
      library,
      deform,
      meta,
      hero: new Float32Array(t),
      meshes: Object.fromEntries([n]),
      textures: {},
      ...(await Ft(meta, library.sources)),
    }
  )
}
/** @param {LibraryTypes.StageOptions} [s] */
async function Qo(/** @type {THREE.Scene} */ e, /** @type {LibraryTypes.Wardrobe} */ o, /** @type {LibraryTypes.CastRequest} */ r, s = {}) {
  let t = await Ce(o, null, r)
  ;((t.nodeMaterial = s.nodeMaterial), (t.propModel = s.propModel))
  let n = {
      value: 0,
    },
    a = H(e, t, 'previewEcho', 14, ['hero'], n),
    /** @type {ReturnType<typeof H>} */ i,
    c = !1
  return {
    /** @type {(m:LibraryTypes.Body, weapon?:LoadoutTypes.Weapon)=>void} */
    wear(/** @type {LibraryTypes.Body} */ m) {
      let f = H(e, t, 'hero', 1, ['hero'], n, m)
      ;(i?.dispose(), (i = f))
    },
    /** @param {readonly IdleTypes.PoseActor[]} [b] */
    update(/** @type {LibraryTypes.Actor} */ m, /** @type {number} */ f, b) {
      ;((n.value += f), i.add(m, f), i.commit())
      let u = /** @type {number} */ (b?.length) > 1
      if (u || c) {
        if (u) for (let index = 1; index < /** @type {readonly IdleTypes.PoseActor[]} */ (b).length; index++) a.add(/** @type {readonly IdleTypes.PoseActor[]} */ (b)[index], f)
        ;(a.commit(), (c = u))
      }
    },
    dispose() {
      ;(a.dispose(), t.shell?.dispose(), i?.dispose())
    },
  }
}
async function Eo(/** @type {THREE.Group} */ e, /** @type {LibraryTypes.Wardrobe} */ o, /** @type {number} */ r, /** @type {{body?:Promise<LibraryTypes.Body|null>;onRebuild?:(mesh:THREE.Object3D)=>void;previewMaterial?:LibraryTypes.StageOptions["nodeMaterial"]} | undefined} */ s) {
  let [t, n] = await Promise.allSettled([Ce(o), s?.body])
  if (t.status === 'rejected' || n.status === 'rejected')
    throw (
      t.status === 'fulfilled' && t.value.shell?.dispose(),
      n.status === 'fulfilled' && n.value?.dispose?.(),
      t.status === 'rejected' ? t.reason : /** @type {PromiseRejectedResult} */ (n).reason
    )
  let a = t.value,
    body = n.value ?? null
  a.nodeMaterial = s?.previewMaterial
  try {
    return so(e, a, r, {
      ...s,
      body,
    })
  } catch (c) {
    throw (a.shell?.dispose(), body?.dispose?.(), c)
  }
}
/** @param {{body?:LibraryTypes.Body | null;onRebuild?:(mesh:THREE.Object3D)=>void}} [s] */
function so(/** @type {THREE.Group} */ e, /** @type {LibraryTypes.Stage} */ o, r = 3, /** @type {{body?:LibraryTypes.Body|null;onRebuild?:(mesh:THREE.Object3D)=>void}} */ s = {}) {
  let t = {
      value: 0,
    },
    n = s.body ?? null,
    a = H(e, o, 'hero', 1, ['hero'], t, n),
    /** @type {ReturnType<typeof H>} */ i
  try {
    i = H(e, o, 'previewEcho', r, ['hero'], t)
  } catch (c) {
    throw (a.dispose(), c)
  }
  return {
    /** @returns {import('../bosses/morrow/presentation.ts').EchoSurface | null} */
    get echoSurface() {
      return i.surface
    },
    bindReflection(/** @type {LibraryTypes.Body} */ c, /** @type {THREE.Group} */ m, /** @type {THREE.Mesh} */ f) {
      return c.bind(m, f, o.meta.hero, o.hero)
    },
    update(/** @type {IdleTypes.PoseActor[]} */ c, /** @type {number} */ m) {
      ;(c.length - 1 > r &&
        ((r = Math.max(c.length - 1, r + 8)),
        i.dispose(),
        (i = H(e, o, 'previewEcho', r, ['hero'], t)),
        s.onRebuild?.(/** @type {THREE.Object3D} */ (e.getObjectByName('echo-batch-hero')))),
        (t.value += m),
        a.add(c[0], m))
      for (let index = 1; index < c.length; index++) i.add(c[index], m)
      ;(a.commit(), i.commit())
    },
    dispose() {
      ;(a.dispose(), i.dispose(), o.shell?.dispose(), n?.dispose?.())
    },
  }
}
/** @param {LibraryTypes.StageOptions} [t] */
async function Io(/** @type {THREE.Scene} */ e, /** @type {LibraryTypes.Wardrobe} */ o, /** @type {LibraryTypes.Deform | null | undefined} */ r, /** @type {Promise<LibraryTypes.Body | null> | null | undefined} */ s, t = {}) {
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
  function f(/** @type {LibraryTypes.Actor[]} */ b, /** @type {number} */ u) {
    i.value += u
    for (let actor of b) (isEcho(actor) ? m : c).add(actor, u)
    ;(c.commit(), m.commit())
  }
  return (
    (f.dispose = () => {
      ;(c.dispose(), m.dispose(), n.shell?.dispose(), a?.dispose())
    }),
    f
  )
}
/** @returns {Promise<LibraryTypes.Stage>} */
async function io(/** @type {LibraryTypes.Wardrobe | undefined} */ library, /** @type {Promise<LibraryTypes.Body | null> | null | undefined} */ o, /** @type {LibraryTypes.Finish | undefined} */ r, { standaloneBoss = false } = {}) {
  let s = ['boss', 'hammer'],
    [[meta, n], a, i, c, m] = await Promise.all([
      kt(library),
      standaloneBoss ? null : readBinary('cast/boss.poses'),
      Promise.all([Ve('hero', library?.sources), ...s.map((f) => Ve(f))]),
      Promise.all(s.map((f) => ro(f, null, f === 'boss' && r?.albedo))),
      o,
    ])
  return (
    library?.attach(meta.hero),
    {
      library,
      meta,
      hero: new Float32Array(n),
      boss: a === null ? null : new Float32Array(a),
      meshes: Object.fromEntries(i),
      textures: Object.fromEntries(c),
      bodyOf: _t(m),
      ...(await Ft(meta, library?.sources)),
    }
  )
}
/** @param {LibraryTypes.Deform | null} [bossDeform] */
async function Lo(/** @type {THREE.Scene} */ e, /** @type {LibraryTypes.Wardrobe | undefined} */ o, /** @type {Promise<LibraryTypes.Body | null> | null | undefined} */ r, /** @type {LibraryTypes.Finish | undefined} */ bossFinish, bossDeform) {
  let n = await io(o, r, bossFinish)
  return co(e, {
    ...n,
    bossFinish,
    bossDeform,
  })
}
function co(/** @type {THREE.Scene} */ e, /** @type {LibraryTypes.Stage} */ o, r = e) {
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
    update(/** @type {LibraryTypes.Actor[]} */ m, /** @type {number} */ f, b = 1) {
      ;((s.bossVisibility.value = b), (t.value += f))
      let u
      for (let actor of m) actor.side === 'boss' ? (a.add(actor, f), (u = actor)) : isEcho(actor) ? i.add(actor, f) : n.add(actor, f)
      ;(n.commit(), a.commit(), i.commit(), c?.update(/** @type {LibraryTypes.CapePose | undefined} */ (u), f, t.value))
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
/** @template {object} T @param {string|undefined} e @param {T} o @param {keyof T & string} r @returns {keyof T & string} */
function ue(e, o, r) {
  return typeof e == 'string' && Object.hasOwn(o, e) ? /** @type {keyof T & string} */ (e) : r
}
/** @param {Partial<Record<"body"|"outfit"|"hair"|"face"|"skin"|"eyes"|"color",string>>} [e] */
function Ut(e) {
  let body = ue(e?.body, jt, 'female'),
    outfit = ue(e?.outfit, Re, 'leather'),
    s = typeof e?.hair == 'string' ? e.hair : '',
    t = /^[1-3]$/.test(s) ? Re[outfit].source + '-advanced-' + s : s,
    n = Object.hasOwn(Ue[body], t) ? /** @type {Record<string,string>} */ (Ue[body])[t] : t
  return {
    body,
    outfit,
    face: typeof e?.face == 'string' && /^[1-6]$/.test(e.face) ? e.face : '1',
    skin: ue(e?.skin, Pt, 'ivory'),
    eyes: ue(e?.eyes, Ct, 'rose'),
    hair: At[body].includes(n) ? n : fo[body],
    color: ue(e?.color, Vt, 'black'),
  }
}
function mo(/** @type {string} */ e, /** @type {keyof typeof Re} */ o, /** @type {boolean} */ r) {
  return [e, Re[o].source, r ? 'champion' : 'advanced'].join('-')
}
/** @returns {ContractsTypes.Appearance} */
function Rt(/** @type {ReturnType<typeof Ut>} */ e, /** @type {keyof typeof Re | undefined | null} */ o, /** @type {ContractsTypes.Presets} */ r) {
  let s = mo(e.body, o || e.outfit, !!o),
    face = e.body + '-face-' + jt[e.body][Number(e.face) - 1],
    eyes = Ct[e.eyes]
  return {
    id: s,
    materials: [s, face, eyes].join('/'),
    preset: {
      .../** @type {ContractsTypes.SurfacePreset} */ (r[s]),
      face,
      eyes,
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
function Ko(/** @type {LoadoutTypes.Weapon} */ e, /** @type {ContractsTypes.Presets} */ o) {
  let /** @type {(typeof outfits)[LoadoutTypes.Weapon] & {champion?:boolean; hood?:boolean; outfit:keyof typeof Re}} */ outfit = /** @type {(typeof outfits)[LoadoutTypes.Weapon] & {outfit:keyof typeof Re}} */ (outfits[e]),
    s = Ut({
      ...outfit,
      eyes: 'gray',
      skin: 'sand',
    }),
    t = Rt(s, outfit.champion ? outfit.outfit : null, o)
  return {
    ...t,
    hair: outfit.hood ? null : t.hair,
    textureAliases: o.textureAliases,
    reactiveCloth: !0,
  }
}
export { Xo as a, Ko as b, Qo as c, Eo as d, Io as e, io as f, Lo as g, co as h }
