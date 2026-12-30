// 披风与腰带的固定步长模拟。
/** @import * as THREE from 'three' */
/** @typedef {{
 * depth: number, radial: THREE.Vector3, outward: THREE.Vector3 | false,
 * bone: THREE.Object3D, rest: THREE.Quaternion, axis: THREE.Vector3, gain: number,
 * across: number, layer: Wardrobe.ClothLayer, pitch: THREE.Vector3,
 * panel: ReturnType<typeof rr>, drag: number, reach: number, flex?: number
 * }} ClothJoint */
import { Fc as R, Hc as Quaternion, Ic as Vector3 } from '../../vendor/three-webgl.js'

var { clamp } = R,
  At = 1 / 120,
  Ft = 4,
  mt = (/** @type {number | undefined} */ n) => (Number.isFinite(n) ? /** @type {number} */ (n) : 0)
/** @param {(ClothJoint & {outward: THREE.Vector3})[]} o @param {(v?: Wardrobe.ClothInput) => void} a @returns {Wardrobe.ClothUpdate} */
function createClothSimulation(/** @type {THREE.Object3D} */ n, o, /** @type {number} */ r, a) {
  let t = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    float64Array = new Float64Array(Ft * r),
    float64Array2 = new Float64Array(float64Array.length),
    float64Array3 = new Float64Array(Ft),
    float64Array4 = new Float64Array(Ft),
    l = new Float64Array(r),
    f = new Float64Array(r),
    quaternion = new Quaternion(),
    p = 0,
    h = 0,
    d = 0,
    m = 1,
    g = 0,
    w = 0,
    y = 0,
    x = !1
  for (let v of o) {
    let fraction = clamp(1.35 - v.panel.length * 0.7, 0.62, 1.23)
    v.flex = fraction * (0.49 * 0.81 ** v.depth)
  }
  function b(/** @type {Wardrobe.ClothInput | undefined} */ v, /** @type {number} */ k, /** @type {number | undefined} */ z, /** @type {boolean | undefined} */ P) {
    let pelvis = v?.positions?.pelvis,
      thigh_l = v?.positions?.thigh_l,
      thigh_r = v?.positions?.thigh_r,
      _ = mt(/** @type {number} */ (thigh_l?.x) - /** @type {number} */ (thigh_r?.x)),
      F = mt(/** @type {number} */ (thigh_l?.z) - /** @type {number} */ (thigh_r?.z)),
      root = Math.sqrt(_ * _ + F * F),
      j = root > 0.04 ? _ / root : m,
      q = root > 0.04 ? F / root : g,
      W = mt(pelvis?.x),
      E = mt(pelvis?.y),
      O = mt(pelvis?.z)
    if (!P) {
      let D = mt(v?.velocityX) + (0.75 * (W - p)) / k,
        U = mt(v?.velocityZ ?? v?.speed) + (0.75 * (O - d)) / k,
        H = mt(v?.verticalSpeed) + (E - h) / k,
        angle = Math.atan2(g * j - m * q, m * j + g * q)
      ;((float64Array3[0] = clamp((D * j + U * q) / 7, -1, 1)),
        (float64Array3[1] = clamp((U * j - D * q) / 7, -1, 1)),
        (float64Array3[2] = clamp((mt(z) + 0.55 * angle) / (5 * k), -1, 1)),
        (float64Array3[3] = clamp(-H / 7, -0.25, 1)))
    }
    ;((p = W), (h = E), (d = O), (m = j), (g = q))
  }
  function M(/** @type {number} */ v) {
    let k = Math.min(v, 8 * At)
    for (; k > 0;) {
      let P = Math.min(k, At - y)
      for (let index = 0; index < Ft; index++) float64Array4[index] += float64Array3[index] * P
      if (((k -= P), (y += P), y < At - 1e-10)) break
      for (let index2 = 0; index2 < float64Array.length; index2++) {
        let A = index2 < Ft ? float64Array4[index2] / At : float64Array[index2 - Ft]
        ;((float64Array2[index2] += ((A - float64Array[index2]) * 440 - float64Array2[index2] * 29) * At), (float64Array[index2] += float64Array2[index2] * At))
      }
      ;(float64Array4.fill(0), (y = 0), (w += At))
    }
    let z = R.smoothstep(w, 0, 0.28)
    for (let index3 = 0; index3 < r; index3++) {
      let C = w - index3 * 0.085
      ;((l[index3] = z * (0.102 * Math.sin(C * 2.4) + 0.038 * Math.sin(C * 4.6))),
        (f[index3] = z * (0.036 * Math.sin(C * 3.1) + 0.019 * Math.sin(C * 6.8))))
    }
  }
  return function (k, z, P) {
    if (!n.visible || !o.length || !Number.isFinite(k) || k < 0) return
    let matches = t?.matches
    if (!k && !P?.reset && !matches) return
    let A = !x || P?.reset || k > 0.16 || matches
    ;(b(P, k, z, A),
      A ? ((w = y = 0), (x = !0), float64Array4.fill(0), float64Array2.fill(0), float64Array.fill(0), l.fill(0), f.fill(0)) : M(k),
      a(P))
    for (let index = 0; index < o.length; index++) {
      let {
        bone,
        rest,
        depth,
        pitch,
        panel,
        reach,
        radial,
        axis,
        outward,
        flex,
      } = o[index]
      if ((bone.quaternion.copy(rest), reach && panel.lift && bone.quaternion.multiply(quaternion.setFromAxisAngle(pitch, panel.lift * reach)), A))
        continue
      let H = depth * Ft,
        J = float64Array[H],
        at = float64Array[H + 1],
        wt = float64Array[H + 2],
        _t = float64Array[H + 3],
        Gt = l[depth] * radial.z + f[depth] * radial.x,
        Ae = at * radial.x - J * radial.z,
        ee = -at * radial.z - J * radial.x,
        Vt = /** @type {number} */ (flex) * clamp(Gt + 0.2 * Ae - 0.17 * wt, -0.32, 0.32),
        qt = /** @type {number} */ (flex) * clamp(0.105 * ee + 0.145 * _t + f[depth] * 0.55, -0.025, 0.215)
      ;(quaternion.set(axis.x * Vt + outward.x * qt, axis.y * Vt + outward.y * qt, axis.z * Vt + outward.z * qt, 2).normalize(),
        bone.quaternion.multiply(quaternion))
    }
  }
}
var pt = 1 / 120,
  Zn = /_(belt)_(?:(?:back|side)_)?0[2-9](?:_[lr])?$/,
  Kn = /_(cloak|cloth|skirt|jacket|ropes|belt_acs)(?:_(?:skirt|back|side|front|mid))*_\d+(?:_[lr]|_mid)?$/
function Yn(/** @type {THREE.Object3D} */ n, /** @type {string} */ o) {
  let objectByName = n.getObjectByName('thigh_' + o),
    objectByName2 = objectByName?.getObjectByName('calf_' + o)
  if (!objectByName2 || objectByName2.parent !== objectByName) return () => 0
  let worldQuaternion = /** @type {THREE.Object3D} */ (objectByName.parent).getWorldQuaternion(new Quaternion()),
    vector3 = new Vector3()
  function c() {
    return (vector3.copy(/** @type {THREE.Object3D} */ (objectByName2).position).applyQuaternion(/** @type {THREE.Object3D} */ (objectByName).quaternion).applyQuaternion(worldQuaternion), Math.atan2(vector3.z, -vector3.y))
  }
  let i = c()
  return () => R.clamp(c() - i, -1.1, 1.2)
}
function rr(/** @type {THREE.Object3D} */ n, /** @type {string} */ o, /** @type {THREE.Vector3} */ position, /** @type {boolean} */ a) {
  let t = n.name,
    e = o === 'cloak',
    worldPosition = n.getWorldPosition(new Vector3()),
    position2 = worldPosition.clone(),
    vector3 = new Vector3()
  n.traverseVisible((x) => {
    !/** @type {Partial<THREE.Bone>} */ (x).isBone || !(Kn.test(x.name) || (a && Zn.test(x.name))) || (x.getWorldPosition(vector3).y < position2.y && position2.copy(vector3))
  })
  let wide = !e && Math.abs(position.x) > 0.76 && position2.y < 0.6,
    front = !wide && (t.includes('_front_') || (!t.includes('_back_') && position.z > 0.42)),
    back = !wide && (t.includes('_back_') || position.z < -0.42),
    side = t.includes('_mid_') ? 0 : t.endsWith('_l') ? 1 : t.endsWith('_r') ? -1 : 0,
    followsLeg = !e && !/** @type {THREE.Object3D} */ (n.parent).name.startsWith('thigh_') && o !== 'belt' && o !== 'belt_acs' && o !== 'ropes',
    drag = e ? 0.24 : front ? -0.036 : back ? 0.16 : 0.1,
    axis = new Vector3(1, 0, wide ? Math.sign(position.x) : 0).normalize(),
    g = worldPosition.y - position2.y,
    w = wide ? Math.abs(position2.x - worldPosition.x) : worldPosition.z - position2.z,
    drape = a && g > 0.3 ? R.clamp(Math.atan2(w, g), 0, 0.55) : 0
  return {
    side,
    followsLeg,
    front,
    back,
    wide,
    drag,
    axis,
    hem: position2.y,
    lift: 0,
    drape,
    length: g,
  }
}
function sr(/** @type {ReturnType<typeof rr>} */ n, /** @type {number} */ o, /** @type {number} */ r, /** @type {number} */ a) {
  let t = n.side > 0 ? o : r,
    e = a - Math.max(0, n.hem - 0.37),
    c = n.front ? R.clamp(e * 5, 0, 1.6) : R.clamp(e * 2.7, 0, 0.95)
  return n.wide
    ? Math.max(c, 0.1 * (Math.abs(t) - n.drape))
    : n.front
      ? -Math.max(c, n.side ? t : Math.max(o, r))
      : n.back
        ? Math.max(c, (n.side ? -t : -Math.min(o, r)) - n.drape)
        : -t * 0.35
}
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(root: Wardrobe.Root, animated: ReadonlySet<string>, options?: { reactiveCloth?: boolean }) => Wardrobe.ClothUpdate} */
function createClothUpdate(n, o, { reactiveCloth = !1 } = {}) {
  let /** @type {ClothJoint[]} */ a = [],
    /** @type {Wardrobe.ClothLayer[]} */ t = [],
    /** @type {Map<THREE.Object3D | null, Pick<ClothJoint,'depth'|'radial'|'panel'>>} */ map = new Map(),
    /** @type {ReturnType<typeof rr>[]} */ c = [],
    quaternion = new Quaternion()
  n.traverseVisible((bone) => {
    if (!/** @type {Partial<THREE.Bone>} */ (bone).isBone || o.has(bone.name)) return
    let x = Kn.exec(bone.name) || (reactiveCloth && Zn.exec(bone.name))
    if (!x || bone.name.startsWith('knee_') || (reactiveCloth && x[1] === 'cloak')) return
    let b = map.get(bone.parent),
      depth = b ? b.depth + 1 : 0,
      radial = b?.radial ?? bone.getWorldPosition(new Vector3()).setY(0).normalize()
    radial.lengthSq() || (radial.z = -1)
    let k = bone.getWorldQuaternion(new Quaternion()).invert(),
      axis = radial.clone().applyQuaternion(k),
      panel = b?.panel ?? rr(bone, x[1], radial, reactiveCloth),
      pitch = panel.axis.clone().applyQuaternion(k)
    ;(!b && panel.followsLeg && c.push(panel),
      map.set(bone, {
        depth,
        radial,
        panel,
      }),
      (t[depth] ??= {
        bend: 0,
        velocity: 0,
        wind: 0,
        trail: 0,
        speed: 0,
      }))
    let gain = (x[1] === 'cloak' ? 0.032 : 0.018) * Math.min(1, 0.22 + depth * 0.22),
      drag = panel.drag * 0.78 ** depth,
      reach = depth === 0 ? 0.82 : depth === 1 ? 0.15 : 0,
      outward = reactiveCloth && new Vector3(-radial.z, 0, radial.x).applyQuaternion(k)
    a.push({
      depth,
      radial,
      outward,
      bone,
      rest: bone.quaternion.clone(),
      axis,
      gain,
      across: radial.z,
      layer: t[depth],
      pitch,
      panel,
      drag,
      reach,
    })
  })
  let s = Yn(n, 'l'),
    l = Yn(n, 'r'),
    objectByName = n.getObjectByName('pelvis'),
    vector3 = new Vector3(0, 1, 0)
  objectByName?.parent &&
    (vector3.applyQuaternion(objectByName.parent.getWorldQuaternion(new Quaternion()).invert()),
    vector3.multiply(objectByName.parent.getWorldScale(new Vector3())))
  let p = objectByName ? objectByName.position.dot(vector3) : 0
  /** @param {Wardrobe.ClothInput} [y] */
  function h(y) {
    if (!c.length) return
    let x = y ? s() : 0,
      b = y ? l() : 0,
      M = y && objectByName ? p - objectByName.position.dot(vector3) : 0
    for (let index = 0; index < c.length; index++) c[index].lift = sr(c[index], x, b, M)
  }
  if (reactiveCloth) return createClothSimulation(n, /** @type {(ClothJoint & {outward: THREE.Vector3})[]} */ (a), t.length, h)
  let d = 0,
    m = 0,
    g = 0,
    w = 0
  return function (x, b = 0, M) {
    if (!a.length || !n.visible || !(x > 0) || !Number.isFinite(x)) return
    let v = Number.isFinite(b) ? R.clamp(-b / x / 5, -1, 1) : 0,
      k = Number.isFinite(M?.speed) ? Math.max(0, /** @type {Wardrobe.Travel} */ (M).speed) : 0,
      z = Number.isFinite(M?.verticalSpeed) ? /** @type {Wardrobe.Travel} */ (M).verticalSpeed : 0,
      P = Math.min(1, k / 14 + Math.max(0.025 * z, -0.08 * z)),
      C = Math.min(x, pt * 8)
    for (; C > 0;) {
      let A = Math.min(C, pt - m)
      if (((C -= A), (g += v * A), (w += P * A), (m += A), m < pt - 1e-10)) break
      let S = g / pt,
        _ = w / pt
      ;((m = g = w = 0), (d += pt))
      for (let index = 0; index < t.length; index++) {
        let I = t[index]
        ;((I.velocity += ((S - I.bend) * 484 - I.velocity * 32) * pt),
          (I.bend += I.velocity * pt),
          (S = I.bend),
          (I.speed += ((_ - I.trail) * 484 - I.speed * 32) * pt),
          (I.trail += I.speed * pt),
          (_ = I.trail))
      }
    }
    h(M)
    for (let index2 = 0; index2 < t.length; index2++) {
      let S = d - index2 * 0.09
      t[index2].wind = 0.22 * Math.sin(S * 1.76) + 0.11 * Math.sin(S * 3.4)
    }
    for (let index3 = 0; index3 < a.length; index3++) {
      let {
          bone,
          rest,
          axis,
          gain,
          across,
          layer,
          pitch,
          panel,
          drag,
          reach,
        } = a[index3],
        fraction = R.clamp(layer.bend + across * layer.wind, -1, 1),
        H = panel.lift * reach + layer.trail * drag
      ;(bone.quaternion.copy(rest),
        H && bone.quaternion.multiply(quaternion.setFromAxisAngle(pitch, H)),
        quaternion.setFromAxisAngle(axis, fraction * gain),
        bone.quaternion.multiply(quaternion))
    }
  }
}

export { createClothUpdate }
