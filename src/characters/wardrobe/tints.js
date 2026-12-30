// 着色、材质收集和骨骼定位。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { Fc as R, Ic as Vector3, Qc as Matrix4, Vc as Color, ae as MeshStandardMaterial, j as ut } from '../../vendor/three-webgl.js'
import { ts, rs } from './ornaments.js'

var ss = `
  vec2 brocade = texture2D(map, vMapUv, .25).rg;
  float bullion = brocade.g * (1.66 - .66 * brocade.g);
`,
  as = `
  float clothFacing = faceDirection * dot(normal, normalize(vViewPosition));
  vec3 silkDye = mix(lining, diffuseColor.rgb, smoothstep(-.16, .16, clothFacing));
  diffuseColor.rgb = silkDye * brocade.r + filigree * brocade.g;
  metalnessFactor = mix(.035, .56, bullion);
  roughnessFactor = mix(.74, .39, bullion);
  float nap = 1. - abs(clothFacing);
  float silk = nap * nap * (1. - bullion);
  vec3 edgeTint = sqrt(diffuseColor.rgb) * (.19 + .18 * abs(normal.y));
  totalEmissiveRadiance += diffuseColor.rgb * (.12 + .25 * bullion) + silk * edgeTint;
`
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(palette: Wardrobe.MantlePalette, colors?: Partial<Wardrobe.Livery>) => import('three').MeshStandardMaterial} */
function Ao(n, o = {}) {
  let color = new Color(o.cloth ?? n.cloth).multiplyScalar(2),
    lining = new Color(ts[n.motif]).multiplyScalar(2),
    trim = new Color(o.trim ?? n.trim).multiplyScalar(1.22),
    meshStandardMaterial = new MeshStandardMaterial({
      color,
      map: rs(n.motif),
      side: ut,
    })
  return (
    (meshStandardMaterial.userData.brocade = {
      lining,
      trim,
    }),
    (meshStandardMaterial.onBeforeCompile = (material) => {
      ;((material.uniforms.lining = {
        value: lining,
      }),
        (material.uniforms.filigree = {
          value: trim,
        }),
        (material.fragmentShader =
          `uniform vec3 lining;
uniform vec3 filigree;
` + material.fragmentShader.replace('#include <map_fragment>', ss).replace('#include <emissivemap_fragment>', as)))
    }),
    meshStandardMaterial
  )
}
function is(/** @type {number} */ n) {
  return Math.sign(n) * R.smoothstep(Math.abs(n), 0.08, 0.23)
}
function Fo() {
  let vector3 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    /** @type {number} */ a,
    /** @type {number} */ t
  function e(/** @type {THREE.Vector3} */ i, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ l) {
    ;(vector34.copy(i),
      vector3.subVectors(s, i),
      (t = vector3.dot(l)),
      vector3.addScaledVector(l, -t),
      (a = Math.max(1e-7, vector3.lengthSq())))
  }
  function c(/** @type {THREE.Vector3} */ i, /** @type {THREE.Vector3} */ s, /** @type {number} */ l) {
    vector33.subVectors(i, vector34)
    let f = vector33.dot(s)
    vector33.addScaledVector(s, -f)
    let fraction = R.clamp((vector33.dot(vector3) + t * l) / a, 0, 1),
      p = vector33.addScaledVector(vector3, -fraction).lengthSq()
    return t * fraction - f + l - p / (2 * l)
  }
  return {
    fit: e,
    lift: c,
  }
}
/** @type {(grid: Wardrobe.MantleGrid) => (positions: Float32Array, joints: Wardrobe.Positions, frame: Wardrobe.TorsoFrame, floor: number) => void} */
function Co({ panels, rest }) {
  let r = Fo(),
    a = Fo(),
    vector3 = new Vector3(),
    e = []
  for (let { start, columns, rows } of panels)
    for (let l = start * 3; l < (start + rows * columns) * 3; l += 3) {
      let f = -rest[l + 1]
      f > 0.63 ||
        e.push({
          a: l,
          edge: is(rest[l]),
          travel: 0.075 + f * 0.8,
          lift: Math.max(0, 0.09 - f * 0.67),
          tuck: Math.max(0, 0.11 - f * 0.6),
        })
    }
  return function (i, s, { back, up: position, side }, p) {
    ;(r.fit(s.upperarm_l, s.lowerarm_l, back), a.fit(s.upperarm_r, s.lowerarm_r, back))
    for (let h of e) {
      let { a: d } = h
      vector3.fromArray(i, d)
      let m = 0.09,
        g = Math.max(r.lift(vector3, back, m), a.lift(vector3, back, m))
      if (g <= 0) continue
      let w = Math.min(h.travel, g),
        y = Math.min(g - w, h.lift),
        x = h.edge * Math.min(g - w, h.tuck)
      ;((i[d] += w * back.x + y * position.x - x * side.x),
        (i[d + 1] = Math.max(p, i[d + 1] + w * back.y + y * position.y - x * side.y)),
        (i[d + 2] += w * back.z + y * position.z - x * side.z))
    }
  }
}
var cs = 0.125
/** @param {Wardrobe.HemContact} contact */
function ls({ points, radiusSq, matrix }, /** @type {number} */ a) {
  let elements = matrix.elements,
    e = elements[13] - a
  if (e > 0 && e * e > radiusSq * (elements[1] ** 2 + elements[5] ** 2 + elements[9] ** 2)) return elements[13]
  let c = 0
  for (let i = 0; i < points.length; i += 3) c = Math.min(c, points[i] * elements[1] + points[i + 1] * elements[5] + points[i + 2] * elements[9])
  return Math.max(elements[13], a - c)
}
/** @param {(bone: THREE.Object3D) => THREE.Matrix4} o */
function To(/** @type {THREE.Object3D} */ n, o) {
  let /** @type {Map<THREE.Object3D | null, Wardrobe.HemContact>} */ map = new Map(),
    vector3 = new Vector3()
  /** @param {THREE.SkinnedMesh} f @param {number} u @param {boolean[]} p */
  function t(f, u, p, /** @type {THREE.Vector3Like} */ h) {
    let { bones, boneInverses } = f.skeleton,
      { skinIndex, skinWeight } = f.geometry.attributes
    for (let index = 0; index < 4; index++) {
      let component = skinIndex.getComponent(u, index)
      if (!p[component] || skinWeight.getComponent(u, index) < cs) continue
      let bone = bones[component]
      if (!map.has(bone)) {
        let matrix = o(bone),
          parent = o(/** @type {THREE.Object3D} */ (bone.parent)),
          z = bone.position.length() * /** @type {THREE.Object3D} */ (bone.parent).getWorldScale(vector3).x
        map.set(bone, {
          bone,
          matrix,
          parent,
          length: z,
          rest: bone.position.clone(),
          points: [],
          radiusSq: 0,
        })
      }
      let M = /** @type {Wardrobe.HemContact & {points:number[]}} */ (map.get(bone))
      ;(vector3.copy(h).applyMatrix4(boneInverses[component]),
        M.points.push(vector3.x, vector3.y, vector3.z),
        (M.radiusSq = Math.max(M.radiusSq, vector3.lengthSq())))
    }
  }
  let /** @type {Wardrobe.HemContact[]} */ e = []
  function c() {
    ;(n.traverse((f) => {
      let u = map.get(f)
      u && ((u.points = new Float32Array(u.points)), (u.prior = map.get(f.parent)), e.push(u))
    }),
      map.clear())
  }
  let matrix4 = new Matrix4()
  function s(/** @type {number} */ f, /** @type {IdleTypes.PlanarPoint} */ position) {
    let p = !1
    for (let h of e) ((h.height = ls(h, f)), h.height > h.matrix.elements[13] && (p = !0))
    if (p) {
      for (let index = e.length - 1; index >= 0; index--) {
        let { prior, height, length } = /** @type {Wardrobe.ResolvedHem} */ (e[index])
        prior && (prior.height = Math.max(prior.height, height - length))
      }
      for (let h of /** @type {Wardrobe.ResolvedHem[]} */ (e)) {
        let { matrix, parent, bone, height: height2, length: length2 } = h,
          elements = matrix.elements,
          elements2 = parent.elements
        if (height2 === elements[13] && !h.prior?.moved) {
          h.moved = !1
          continue
        }
        h.moved = !0
        let M = Math.min(Math.max(height2, elements2[13] - length2), elements2[13] + length2),
          root = Math.sqrt(Math.max(0, length2 * length2 - (M - elements2[13]) ** 2)),
          k = elements[12] - elements2[12],
          z = elements[14] - elements2[14],
          P = Math.max(0, root - Math.sqrt(k * k + z * z))
        ;(vector3.set(elements[12] - position.x, 0, elements[14] - position.z).setLength(P),
          (vector3.x += k),
          (vector3.z += z),
          vector3.lengthSq() < 1e-12 && vector3.set(0, 0, -1),
          vector3.setLength(root),
          (elements[12] = elements2[12] + vector3.x),
          (elements[13] = M),
          (elements[14] = elements2[14] + vector3.z),
          bone.position.setFromMatrixPosition(matrix).applyMatrix4(matrix4.copy(parent).invert()))
      }
    }
  }
  function l() {
    for (let { bone, rest } of e) bone.position.copy(rest)
  }
  return {
    add: t,
    prepare: c,
    settle: s,
    reset: l,
  }
}
var $t = 24,
  ke = 12,
  fs = /_(skirt|cloth|jacket)_/
/** @param {ReturnType<typeof To>} o */
function us(/** @type {THREE.Object3D} */ n, o) {
  let /** @type {Map<number, Wardrobe.ClothSample>} */ map = new Map(),
    vector3 = new Vector3()
  return (
    n.traverseVisible((t) => {
      if (!/** @type {Partial<THREE.SkinnedMesh>} */ (t).isSkinnedMesh) return
      let { bones, boneInverses } = /** @type {THREE.SkinnedMesh} */ (t).skeleton,
        i = bones.map((bone) => fs.test(bone.name))
      if (!i.includes(!0)) return
      let { position, skinWeight, skinIndex } = /** @type {THREE.SkinnedMesh} */ (t).geometry.attributes
      for (let index = 0; index < skinIndex.count; index++) {
        if (
          !i[skinIndex.getX(index)] ||
          (vector3.fromBufferAttribute(position, index).applyMatrix4(/** @type {THREE.SkinnedMesh} */ (t).bindMatrix),
          o.add(/** @type {THREE.SkinnedMesh} */ (t), index, i, vector3),
          vector3.z > -0.045 || vector3.y > 1.22)
        )
          continue
        let p = Math.round(vector3.y * ke) * 64 + Math.round(vector3.x * ke)
        if (/** @type {number} */ (map.get(p)?.z) <= vector3.z) continue
        let influences = []
        for (let index2 = 0; index2 < 4; index2++) {
          let component = skinWeight.getComponent(index, index2)
          if (!component) continue
          let component2 = skinIndex.getComponent(index, index2),
            local = vector3.clone().applyMatrix4(boneInverses[component2])
          influences.push({
            bone: bones[component2],
            local,
            weight: component,
          })
        }
        map.set(p, {
          z: vector3.z,
          influences,
        })
      }
    }),
    [...map.values()]
  )
}
/** @type {(root: Wardrobe.Root) => { update(frame: Wardrobe.TorsoFrame, floor: number, pelvis: Wardrobe.Vector): void; clearance(depth: number): number; dispose(): void } | undefined} */
function Po(n) {
  let /** @type {Map<THREE.Object3D,{bone: THREE.Object3D; matrix: THREE.Matrix4; parent: THREE.Matrix4 | null}>} */ map = new Map()
  /** @param {THREE.Object3D} bone @returns {THREE.Matrix4} */
  function r(bone) {
    if (map.has(bone)) return /** @type {{matrix:THREE.Matrix4}} */ (map.get(bone)).matrix
    let /** @type {THREE.Matrix4 | null} */ parent = bone !== n && bone.parent ? r(bone.parent) : null,
      matrix4 = new Matrix4()
    return (
      map.set(bone, {
        bone,
        parent,
        matrix: matrix4,
      }),
      matrix4
    )
  }
  let a = To(n, r),
    t = us(n, a)
  a.prepare()
  for (let { influences } of t) for (let influence of influences) influence.matrix = r(influence.bone)
  if (!map.size) return
  let e = [...map.values()],
    float32Array = new Float32Array($t),
    vector3 = new Vector3(),
    vector33 = new Vector3()
  /** @param {Wardrobe.TorsoFrame} frame */
  function l({ neck, back, up: h }, /** @type {number} */ d, /** @type {IdleTypes.PlanarPoint} */ m) {
    a.reset()
    for (let { bone, parent, matrix } of e)
      (matrix.compose(bone.position, bone.quaternion, bone.scale), parent && matrix.premultiply(parent))
    ;(a.settle(d, m), float32Array.fill(0))
    for (let { influences: influences2 } of t) {
      vector33.set(0, 0, 0)
      for (let { local, matrix: matrix2, weight } of influences2) vector33.addScaledVector(vector3.copy(local).applyMatrix4(/** @type {THREE.Matrix4} */ (matrix2)), weight)
      vector33.sub(neck)
      let w = vector33.dot(back)
      if (w < 0.08) continue
      let y = -vector33.dot(h) * ke,
        x = Math.floor(y)
      if (x < 1 || x >= $t - 1) continue
      let b = Math.min(0.93, w + 0.074),
        M = y - x
      ;((float32Array[x] = Math.max(float32Array[x], b - 0.095 * Math.max(0, M - 0.6))),
        (float32Array[x + 1] = Math.max(float32Array[x + 1], b - 0.095 * Math.max(0, 0.4 - M))))
    }
    for (let index = $t - 2; index > 1; index--) float32Array[index] = Math.max(float32Array[index], float32Array[index + 1] - 0.095)
    for (let index2 = 2; index2 < $t; index2++) float32Array[index2] = Math.max(float32Array[index2], float32Array[index2 - 1] - 0.095)
  }
  function f(/** @type {number} */ u) {
    let p = u * ke
    if (p < 0 || p >= $t - 1) return 0
    let h = Math.floor(p)
    return float32Array[h] + (float32Array[h + 1] - float32Array[h]) * (p - h)
  }
  return {
    update: l,
    clearance: f,
    dispose: a.reset,
  }
}
/** @param {readonly THREE.Bone[]} o */
function ps(/** @type {THREE.BufferGeometry} */ geometry, o) {
  let { skinIndex } = geometry.attributes,
    a = o.map(({ name }) => name.includes('_champ_cloak_'))
  if (!a.includes(!0)) return
  let t = []
  for (let index = 0; index < skinIndex.count; index++) a[skinIndex.getX(index)] && t.push(index)
  if (!t.length) return
  let e = Uint32Array.from(
    {
      length: skinIndex.count,
    },
    (f, u) => u,
  )
  function c(/** @type {number} */ f) {
    for (; f !== e[f];) ((e[f] = e[e[f]]), (f = e[f]))
    return f
  }
  let array = /** @type {THREE.BufferAttribute} */ (geometry.index).array
  for (let f = 0; f < array.length; f += 3) {
    let u = c(array[f])
    ;((e[c(array[f + 1])] = u), (e[c(array[f + 2])] = u))
  }
  let set = new Set(t.map(c)),
    uint8Array = new Uint8Array(e.length)
  for (let index2 = 0; index2 < e.length; index2++) {
    if (!set.has(c(index2))) continue
    let u = o[skinIndex.getX(index2)].name
    if (!u.includes('_champ_cloak_') && !u.startsWith('clavicle_')) return
    uint8Array[index2] = 1
  }
  return uint8Array
}
/** @type {(root: Wardrobe.Root) => () => void} */
function Io(n) {
  let /** @type {Array<() => void>} */ o = []
  return (
    n.traverse(/** @param {Wardrobe.ModelNode} node */ ({ isSkinnedMesh, geometry, skeleton }) => {
      if (!isSkinnedMesh || !geometry.index || geometry.groups.length) return
      let e = ps(geometry, skeleton.bones)
      if (!e) return
      let {
          index,
          drawRange: { start, count },
        } = geometry,
        l = index.array.slice(),
        f = 0
      for (let u of l) e[u] || (index.array[f++] = u)
      ;(geometry.setDrawRange(0, f),
        (index.needsUpdate = !0),
        o.push(() => {
          ;(index.array.set(l), geometry.setDrawRange(start, count), (index.needsUpdate = !0))
        }))
    }),
    () => {
      for (let r of o) r()
    }
  )
}
var qo = Math.PI * 2
/** @param {Partial<import('./contracts.ts').Panel>} [n] */
function secondaryPanel(n) {
  return {
    width: 0.48,
    flare: 0.69,
    length: 0.395,
    minClearance: 0.066,
    weight: 1.18,
    curve: 0.16,
    lift: 0.56,
    secondary: !0,
    ...n,
  }
}
/** @param {number} n @param {Partial<import('./contracts.ts').Panel>} [o] */
function sidePanel(n, o) {
  return {
    width: 0.116,
    flare: 0.178,
    length: 1.27,
    offset: 0.13 * n,
    spread: 0.43 * n,
    split: 0.12,
    bias: n * 0.045,
    minClearance: 0.045,
    lift: 0.76,
    weight: 0.64,
    secondary: !0,
    ...o,
  }
}

export { Ao, Co, Po, Io, qo, secondaryPanel, sidePanel }
