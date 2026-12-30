// 手部坐标、握持与姿势重定向。
/** @import * as THREE from 'three' */
/** @typedef {Record<string,Wardrobe.BoundJoint>} JointMap */
import { D as Cn, E as jt, F as Tn, G as Pn, I as Vn, L as qn, j as tt, s as vn, u as _n, y as zn } from '../../effects/brush-strokes.js'
import {
  Fc as R,
  Hc as Quaternion,
  Ic as Vector3,
  Qc as Matrix4,
  Tc as Group,
  Vc as Color,
  ad as dn,
  ae as MeshStandardMaterial,
  dd as Z,
  fd as BufferGeometry,
  j as ut,
  od as SkinnedMesh,
} from '../../vendor/three-webgl.js'
import { angleDelta } from '../../animation/idle.ts'
import { weaponLook } from '../../config/rules.js'
import { de } from './materials.js'
import { ye } from './clips.js'

var Ct = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2),
  Bt = Object.fromEntries(Object.entries(tt).map(([n, o]) => [n, new Vector3().fromArray(o, 1)]))
function be(/** @type {Wardrobe.Positions} */ n, /** @type {string} */ o, /** @type {string} */ r) {
  return new Vector3().subVectors(n[r], n[o]).normalize()
}
function oo(/** @type {Wardrobe.Positions} */ n, /** @type {string} */ o) {
  let r = be(n, 'hand' + o, 'middle_01' + o),
    a = be(n, 'pinky_01' + o, 'index_01' + o),
    t = new Vector3().crossVectors(r, a).normalize()
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(r, a.crossVectors(t, r), t))
}
function fr(/** @type {Wardrobe.Positions} */ n) {
  let /** @type {Record<string, THREE.Quaternion>} */ o = {}
  function r(/** @type {string} */ a, /** @type {string} */ t, /** @type {THREE.Quaternion} */ e) {
    let c = be(n, a, t).applyQuaternion(e)
    o[a] = new Quaternion().setFromUnitVectors(c, be(Bt, a, t)).multiply(e)
  }
  for (let a of ['_l', '_r']) {
    ;(r('clavicle' + a, 'upperarm' + a, Ct),
      r('upperarm' + a, 'lowerarm' + a, Ct),
      r('lowerarm' + a, 'hand' + a, Ct),
      r('thigh' + a, 'calf' + a, Ct),
      r('calf' + a, 'foot' + a, Ct),
      r('foot' + a, 'ball' + a, Ct),
      (o['ball' + a] = o['foot' + a]))
    let t = oo(Bt, a).multiply(oo(n, a).invert())
    o['hand' + a] = t
    for (let e of ['thumb', 'index', 'middle', 'ring', 'pinky'])
      ((o[e + '_metacarpal' + a] = t),
        r(e + '_01' + a, e + '_02' + a, t),
        r(e + '_02' + a, e + '_03' + a, t),
        (o[e + '_03' + a] = o[e + '_02' + a]))
  }
  return o
}
function ur(/** @type {THREE.Object3D} */ n, /** @type {JointMap} */ o) {
  let r = []
  for (let index = -1; index <= 1; index++)
    for (let index2 = -1; index2 <= 1; index2++) for (let index3 = -1; index3 <= 1; index3++) (index || index2 || index3) && r.push(new Vector3(index, index2, index3))
  let /** @type {Wardrobe.FootProbe[][]} */ a = [],
    vector3 = new Vector3()
  if (
    (n.traverse(/** @param {Wardrobe.ModelNode} e */ (e) => {
      if (!e.isSkinnedMesh) return
      let { bones, boneInverses } = e.skeleton,
        { position, skinIndex, skinWeight } = e.geometry.attributes,
        /** @type {Map<number, {score:number; index?:number}[]>} */ map = new Map()
      if (
        (bones.forEach((bone, index4) => {
          ;/^(foot|ball)_[lr]$/.test(bone.name) &&
            o[bone.name]?.bone === bone &&
            map.set(
              index4,
              r.map(() => ({
                score: -1 / 0,
              })),
            )
        }),
        !!map.size)
      ) {
        for (let index4 = 0; index4 < position.count; index4++) {
          let h = map.get(skinIndex.getX(index4))
          if (!(!h || skinWeight.getX(index4) < 0.5)) {
            vector3.fromBufferAttribute(position, index4).applyMatrix4(e.bindMatrix)
            for (let d = 0; d < r.length; d++) {
              let score = vector3.dot(r[d])
              score > h[d].score && ((h[d].score = score), (h[d].index = index4))
            }
          }
        }
        for (let p of new Set([...map.values()].flat().map((h) => h.index))) {
          if (p === void 0) continue
          vector3.fromBufferAttribute(position, p).applyMatrix4(e.bindMatrix)
          let h = []
          for (let d = 0; d < 4; d++) {
            let component = skinWeight.getComponent(p, d)
            if (!component) continue
            let component2 = skinIndex.getComponent(p, d),
              joint = o[bones[component2].name]
            if (!joint) continue
            let local = vector3.clone().applyMatrix4(boneInverses[component2]).multiplyScalar(joint.scale)
            h.push({
              joint,
              local,
              weight: component,
            })
          }
          h.length && a.push(h)
        }
      }
    }),
    !a.length)
  )
    throw new Error('Missing combat footwear')
  return a
}
function xe(/** @type {Float32Array} */ n, /** @type {readonly number[]} */ [o, r, a, t]) {
  let e = o * 12 + 4
  return n[e] * r + n[e + 1] * a + n[e + 2] * t + n[e + 3]
}
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(root: Wardrobe.Root, rig: Wardrobe.BindPose) => Wardrobe.PoseBinding} */
function ro(n, o) {
  if (
    o.count < Object.keys(tt).length ||
    o.hands.right.index !== tt.hand_r[0] ||
    o.hands.left.index !== tt.hand_l[0]
  )
    throw new Error('Unexpected combat palette')
  let objectByName = n.getObjectByName('pelvis')
  if (!objectByName?.parent) throw new Error('Missing combat pelvis')
  let /** @type {Map<THREE.Object3D,THREE.Matrix4>} */ map = new Map()
  n.traverse(/** @param {Wardrobe.ModelNode} w */ (w) => {
    w.isSkinnedMesh && w.skeleton.bones.forEach((bone, /** @type {number} */ index) => map.set(bone, w.skeleton.boneInverses[index]))
  })
  let /** @type {JointMap} */ t = {},
    /** @type {Wardrobe.Positions} */ e = {},
    /** @type {Wardrobe.BoundJoint[]} */ c = []
  objectByName.traverse((bone) => {
    let y = /** @type {keyof typeof tt} */ (bone.name)
    if (!tt[y] || y.includes('_twist_') || !map.has(bone)) return
    let matrix = /** @type {THREE.Matrix4} */ (map.get(bone)).clone().invert(),
      quaternion = new Quaternion(),
      vector3 = new Vector3()
    ;((e[y] = new Vector3()), matrix.decompose(e[y], quaternion, vector3))
    let parent = t[/** @type {THREE.Object3D} */ (bone.parent).name]
    if (!parent && bone !== objectByName) throw new Error('Missing combat parent of ' + y)
    let k = {
      bone,
      parent,
      rest: quaternion,
      scale: vector3.x,
      index: tt[y][0] * 12,
      rotation: new Quaternion(),
      position: new Vector3(),
      offset: bone.position.clone().multiplyScalar(parent?.scale ?? 1),
    }
    ;((t[y] = k), c.push(k))
  })
  for (let w of Object.keys(tt))
    if (w !== 'root' && !w.includes('_twist_') && !t[w]) throw new Error('Missing combat joint ' + w)
  let i = fr(e)
  for (let { bone, rest } of c) rest.premultiply(i[bone.name] ?? Ct)
  let s = ur(n, t)
  objectByName.parent.updateWorldMatrix(!0, !1)
  let l = objectByName.parent.matrixWorld.clone()
  n.parent && l.premultiply(n.parent.matrixWorld.clone().invert())
  let f = l.clone().invert(),
    u = new Quaternion().setFromRotationMatrix(new Matrix4().extractRotation(l)),
    p = e.pelvis.y / Bt.pelvis.y,
    matrix4 = new Matrix4(),
    vector3 = new Vector3()
  function m(/** @type {{y?:number}} */ w, /** @type {Float32Array} */ y) {
    for (let C of c) {
      let { index, bone: bone2, parent, rotation, rest: rest2, offset, position } = C
      ;(jt(matrix4, y, index),
        parent
          ? position.copy(offset).applyQuaternion(parent.rotation).add(parent.position)
          : position.copy(Bt.pelvis).applyMatrix4(matrix4).multiplyScalar(p),
        rotation.setFromRotationMatrix(matrix4.extractRotation(matrix4)).multiply(rest2).normalize(),
        bone2.quaternion
          .copy(parent?.rotation ?? u)
          .invert()
          .multiply(rotation))
    }
    let position2 = t.pelvis.position,
      b = w.y ?? 0,
      M = Math.min(
        position2.y - 0.115,
        t.head.position.y - 0.095,
        t.spine_05.position.y - 0.135,
        t.calf_l.position.y - 0.045,
        t.calf_r.position.y - 0.045,
      ),
      v = 1 / 0
    for (let C of s) {
      let A = 0
      for (let { joint, local, weight } of C)
        A += weight * (vector3.copy(local).applyQuaternion(joint.rotation).y + joint.position.y)
      v = Math.min(v, A)
    }
    let k = Math.min(
        xe(y, tt.foot_l) - Bt.foot_l.y,
        xe(y, tt.foot_r) - Bt.foot_r.y,
        xe(y, tt.ball_l) - 0.04,
        xe(y, tt.ball_r) - 0.04,
      ),
      z = 1 - R.smoothstep(Math.max(k, b), 0.015, 0.18),
      P = Math.max(-Math.min(v, M) - b, -v * z)
    for (let C of c) C.position.y += P
    ;/** @type {THREE.Object3D} */ (objectByName).position.copy(position2).applyMatrix4(f)
  }
  return {
    positions: Object.fromEntries(c.map(({ bone: bone2, position }) => [bone2.name, position])),
    update: m,
  }
}
function so(/** @type {Wardrobe.GripRig} */ n, /** @type {'left'|'right'} */ o, /** @type {THREE.Matrix4} */ r, /** @type {THREE.Vector3} */ a) {
  let hand = n.hands[o],
    e = o === 'left',
    c = Tn(hand, e ? 7 : 0),
    i = new Matrix4().makeTranslation(e ? 0.025 : -0.025, 0, -0.01).multiply(r.clone().invert()),
    s = a.clone().sub(new Vector3(...hand.wrist)),
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    quaternion = new Quaternion(),
    quaternion3 = new Quaternion(),
    quaternion4 = new Quaternion(),
    d = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    w = zn(),
    float32Array = new Float32Array(4),
    /** @type {Wardrobe.GripActor | undefined} */ x,
    /** @type {number | undefined} */ b,
    M = !1,
    v = !1
  return (/** @type {Wardrobe.GripActor} */ k, /** @type {Float32Array} */ z, /** @type {THREE.Matrix4} */ P, /** @type {THREE.Vector3} */ C) => {
    let motionPose = k.motionPose,
      S = motionPose ?? k,
      clip = n.clips?.[S.clip],
      F =
        clip?.weapon === 'gunner' &&
        clip.gripStride === 14 &&
        clip.seconds > 0 &&
        clip.frames > 0 &&
        clip.grips?.length === 14 * (clip.frames + 1)
    ;(x !== k || b !== motionPose?.serial) &&
      ((M = x === k && motionPose?.serial === /** @type {number} */ (b) + 1 && v),
      M ? (d.copy(quaternion4), vector34.copy(vector33)) : (d.identity(), vector34.set(0, 0, 0)),
      float32Array.fill(0),
      (x = k),
      (b = motionPose?.serial))
    let I = /** @type {number} */ (motionPose?.fade) < 1
    if (((v = F || (M && I)), !v)) return !1
    if ((quaternion3.setFromRotationMatrix(P).normalize(), F)) {
      let j = S.loop ? S.time % clip.seconds : S.time
      ;(c(matrix4, z, 0, /** @type {import('../../effects/rig.ts').GripClip} */ (clip), R.clamp(j / clip.seconds, 0, 1)),
        matrix4.multiply(i),
        motionPose?.blendPoses ? quaternion.fromArray(motionPose.blendPoses, n.stride + hand.index * 8) : quaternion.copy(quaternion3),
        quaternion.conjugate(),
        quaternion4.setFromRotationMatrix(matrix4).premultiply(quaternion).normalize(),
        vector3.fromArray(hand.wrist).applyMatrix4(P),
        vector33.copy(a).applyMatrix4(matrix4).sub(vector3).applyQuaternion(quaternion).sub(s),
        vector33.multiplyScalar(R.smoothstep(vector33.length(), 0.055, 0.13)))
    } else (quaternion4.identity(), vector33.set(0, 0, 0))
    return (
      I && (quaternion4.copy(w(quaternion.copy(d), quaternion4, /** @type {Wardrobe.MotionFrame} */ (motionPose).fade, float32Array)), vector33.lerp(vector34, 1 - /** @type {Wardrobe.MotionFrame} */ (motionPose).fade)),
      C.add(vector3.copy(vector33).applyQuaternion(quaternion3)),
      P.makeRotationFromQuaternion(quaternion3.multiply(quaternion4)),
      !0
    )
  }
}
var pr = {
  hips: 'pelvis',
  chest: 'spine_05',
  head: 'head',
  leftFoot: 'foot_l',
  rightFoot: 'foot_r',
  leftHand: 'hand_l',
  rightHand: 'hand_r',
}
function Ue(/** @type {Float32Array} */ n, /** @type {number} */ o, /** @type {THREE.Vector3} */ position) {
  ;((n[o + 3] += position.x), (n[o + 7] += position.y), (n[o + 11] += position.z))
}
function io(/** @type {Float32Array} */ n, /** @type {number} */ o, /** @type {THREE.Matrix4} */ r) {
  let elements = r.elements
  for (let index = 0; index < 3; index++) {
    let e = o + index * 4
    ;((n[e] = elements[index]), (n[e + 1] = elements[index + 4]), (n[e + 2] = elements[index + 8]), (n[e + 3] = elements[index + 12]))
  }
}
/** @param {Wardrobe.Positions} n @param {Wardrobe.BindPose} o @param {{joint:number}} socket @param {number} a */
function hr(/** @type {Wardrobe.Positions} */ n, /** @type {Wardrobe.BindPose} */ o, { joint }, a) {
  let t = /** @type {keyof typeof tt} */ (Object.keys(tt).find((p) => tt[/** @type {keyof typeof tt} */ (p)][0] === joint)),
    e = n[t],
    c = new Vector3().fromArray(tt[t], 1),
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    vector33 = new Vector3(),
    f = joint * 12,
    u = (o.count + a) * 12
  return (/** @type {Float32Array} */ p) => {
    ;(jt(matrix4, p, f), vector33.copy(c).applyMatrix4(matrix4), vector3.subVectors(e, vector33), Ue(p, f, vector3), Ue(p, u, vector3))
  }
}
function ao(/** @type {Wardrobe.Positions} */ n, /** @type {Wardrobe.GripRig} */ o, /** @type {Float32Array} */ r, /** @type {'left'|'right'} */ a) {
  let t = (/** @type {string} */ F) => n[F + '_' + a[0]],
    from = t('hand'),
    c = t('middle_01'),
    i = t('ring_01'),
    s = t('index_01'),
    l = t('pinky_01'),
    f = t('middle_03'),
    u = t('ring_03'),
    p = a === 'left' ? -1 : 1,
    vector3 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    g = new Vector3(),
    w = new Vector3(),
    matrix4 = new Matrix4(),
    hand = o.hands[a],
    b = hand.index * 12,
    M = Vn(o, r, a, !0),
    v = new Vector3(0, -0.03, 0.003).applyMatrix4(M),
    /** @type {ReturnType<typeof so> | undefined} */ k,
    z = /** @type {'leftTip' | 'rightTip'} */ (a + 'Tip'),
    P = {
      center: vector3,
      closure: 0,
    }
  function C() {
    ;(vector33.subVectors(c, from), vector34.subVectors(s, l).cross(vector33).normalize().multiplyScalar(p), g.subVectors(f, from))
    let F = g.dot(vector34) * 0.5
    return (
      g.sub(vector33),
      (P.closure = 1 - R.smoothstep(g.dot(vector33.normalize()), 0.015, 0.045)),
      vector3.lerpVectors(i, c, 0.5),
      vector3.lerp(from, 0.22).addScaledVector(vector34, F),
      P
    )
  }
  /** @param {boolean} [q] */
  function A(/** @type {Wardrobe.GripActor} */ F, /** @type {Float32Array} */ I, /** @type {THREE.Matrix4} */ j, q) {
    ;(jt(matrix4, I, b), C(), q && (k ??= so(o, a, M, v)))
    let W = q && /** @type {ReturnType<typeof so>} */ (k)(F, I, matrix4, vector3)
    ;(w.subVectors(vector3, g.copy(v).applyMatrix4(matrix4)),
      W && io(I, b, matrix4),
      Ue(I, b, w),
      (F[z] ??= new Vector3()).fromArray(hand.tip).applyMatrix4(matrix4).add(w).applyMatrix4(j))
  }
  function S() {
    vector3.addVectors(c, i).add(f).add(u).multiplyScalar(0.25)
  }
  function _() {
    ;(g.copy(vector3), S(), vector3.lerp(from, 0.15).lerp(g, 1 - P.closure))
  }
  return {
    grip: C,
    place: A,
    center: vector3,
    knuckles: S,
    centerGrip: _,
  }
}
function mr(/** @type {Wardrobe.GripRig} */ n, /** @type {ReturnType<typeof ao>} */ o, /** @type {ReturnType<typeof ao>} */ r) {
  let a = (n.count - 1) * 12,
    t = Pn(n, 'right', null, new Matrix4()),
    matrix4 = new Matrix4(),
    matrix42 = new Matrix4(),
    quaternion = new Quaternion(),
    quaternion3 = new Quaternion(),
    vector3 = new Vector3(),
    vector33 = new Vector3()
  return (/** @type {Wardrobe.GripActor} */ u, /** @type {Float32Array} */ p, /** @type {THREE.Matrix4} */ h) => {
    ;(jt(matrix4, p, a), t(matrix4, p, 0, u))
    let d = u.visualWeapon ?? u.weapon,
      m = Cn(n, d),
      center = o.grip().center,
      w = r.grip()
    ;(n.bladeMarkers?.[d] && o.centerGrip(), vector33.subVectors(center, w.center))
    let y = vector33.length()
    if (w.closure && y > 0.06 && y < 0.26) {
      ;(vector33.normalize(), vector3.set(0, 1, 0).transformDirection(matrix4))
      let x =
        w.closure *
        R.smoothstep(y, 0.06, 0.1) *
        (1 - R.smoothstep(y, 0.2, 0.26)) *
        R.smoothstep(vector3.dot(vector33), 0.75, 0.93)
      ;(quaternion.setFromUnitVectors(vector3, vector33), quaternion3.identity().slerp(quaternion, x), matrix4.premultiply(matrix42.makeRotationFromQuaternion(quaternion3)))
    }
    if (n.bladeMarkers?.[d] && u.secondary && u.motionPose?.blendPoses && !u.motionState?.action) {
      ;(vector33.fromArray(m.tip), (vector33.y += 0.018))
      let x = (0.015 - center.y - u.y) / vector33.length()
      ;(vector33.transformDirection(matrix4),
        vector33.y < x &&
          x < 1 &&
          (vector3.set(vector33.x, 0, vector33.z).setLength(Math.sqrt(1 - x * x)),
          (vector3.y = x),
          quaternion.setFromUnitVectors(vector33, vector3),
          matrix4.premultiply(matrix42.makeRotationFromQuaternion(quaternion))))
    }
    ;(matrix4.setPosition(center.addScaledVector(vector3.setFromMatrixColumn(matrix4, 1), 0.018)),
      io(p, a, matrix4),
      u.base.fromArray(m.base).applyMatrix4(matrix4).applyMatrix4(h),
      u.tip.fromArray(m.tip).applyMatrix4(matrix4).applyMatrix4(h))
  }
}
function co(/** @type {Wardrobe.Positions} */ n, /** @type {Wardrobe.GripRig} */ o, /** @type {Float32Array} */ r) {
  let matrix4 = new Matrix4(),
    t = Object.entries(pr).map(([f, u]) => ({
      key: /** @type {keyof typeof pr} */ (f),
      position: n[u],
    })),
    e = ao(n, o, r, 'left'),
    c = ao(n, o, r, 'right'),
    i = mr(o, c, e),
    s = {
      left: e.center,
      right: c.center,
    },
    l = o.sockets.map((socket, /** @type {number} */ index) => hr(n, o, socket, index))
  return function (/** @type {Wardrobe.GripActor} */ position, /** @type {Float32Array} */ p) {
    matrix4.makeRotationY(position.displayYaw ?? position.yaw).setPosition(position.x, position.y, position.z)
    for (let { key, position: position2 } of t) (position[key] ??= new Vector3()).copy(position2).applyMatrix4(matrix4)
    if (position.secondary) for (let d of l) d(p)
    let h = weaponLook(position.visualWeapon ?? position.weapon)
    ;((position.handGrips = h.handGrips ? s : null),
      h.poseGrip
        ? (e.knuckles(), c.knuckles())
        : h.twinHands || h.handGrips
          ? (e.place(position, p, matrix4, h.twinHands),
            c.place(position, p, matrix4, h.twinHands),
            position.base.copy(/** @type {THREE.Vector3} */ (position.rightHand)),
            position.tip.copy(/** @type {THREE.Vector3} */ (position.rightTip)))
          : (i(position, p, matrix4), h.offhand && e.place(position, p, matrix4)))
  }
}
function gr(/** @type {THREE.Group} */ n) {
  let o = {
      value: 0,
    },
    r = {
      value: 1,
    },
    /** @type {Set<THREE.Material>} */ set = new Set()
  n.traverse(/** @param {Wardrobe.ModelNode} node */ ({ isMesh, material }) => {
    isMesh && !material.transparent && set.add(material)
  })
  for (let t of set) {
    let onBeforeCompile = t.onBeforeCompile,
      c = t.customProgramCacheKey()
    ;((t.customProgramCacheKey = () => c + '.fighter'),
      (t.onBeforeCompile = (material, s) => {
        ;(onBeforeCompile.call(t, material, s),
          (material.uniforms.hitFlash = o),
          (material.uniforms.bodyOpacity = r),
          (material.fragmentShader =
            `uniform float hitFlash;
uniform float bodyOpacity;
` +
            material.fragmentShader.replace('#include <alphatest_fragment>', vn('bodyOpacity')).replace(
              '#include <opaque_fragment>',
              _n('hitFlash') +
                `
#include <opaque_fragment>`,
            )))
      }))
  }
  return {
    flash: o,
    opacity: r,
  }
}
function wr(/** @type {Wardrobe.DressedRig & {usesVelocity?:boolean}} */ n, /** @type {Wardrobe.OutfitParts | undefined} */ o) {
  let group = new Group()
  ;((group.name = 'fighter-body'), group.add(n.root))
  let { flash, opacity } = gr(n.root),
    /** @type {Wardrobe.ClothInput} */ e = {
      speed: 0,
      velocityX: 0,
      velocityZ: 0,
      verticalSpeed: 0,
      height: 0,
      reset: !0,
      positions: null,
    }
  return {
    bind(/** @type {THREE.Object3D} */ c, /** @type {THREE.Mesh} */ i, /** @type {Wardrobe.GripRig} */ s, /** @type {Float32Array} */ l) {
      let f = qn(i.geometry)
      if (f < 0) throw new Error('Missing fighter props')
      let u = ro(n.root, s)
      e.positions = u.positions
      let p = co(u.positions, s, l)
      ;(i.geometry.setDrawRange(f, 1 / 0), c.add(group))
      let /** @type {Wardrobe.GripActor | null} */ h = null
      return {
        joints: u.positions,
        pose(/** @type {Wardrobe.GripActor} */ position, /** @type {number} */ m, /** @type {Float32Array} */ g) {
          let angle = position.displayYaw ?? position.yaw,
            y = h === position && m > 0,
            x = y ? angleDelta(group.rotation.y, angle) : 0,
            b = y ? (position.x - group.position.x) / m : 0,
            M = y ? (position.z - group.position.z) / m : 0
          if (((e.speed = Math.min(14, Math.hypot(b, M))), o || n.usesVelocity)) {
            let cosine = Math.cos(angle),
              sine = Math.sin(angle)
            ;((e.velocityX = b * cosine - M * sine), (e.velocityZ = b * sine + M * cosine))
          }
          ;((e.verticalSpeed = y ? (position.y - group.position.y) / m : 0),
            (e.height = position.y),
            (e.reset = !y),
            u.update(position, g),
            n.updateDetails(m, x, e),
            o?.update(m, x, e),
            p(position, g),
            group.position.set(position.x, position.y, position.z),
            (group.rotation.y = angle),
            (flash.value = position.flash ?? 0),
            (opacity.value = position.opacity ?? 1),
            (group.visible = opacity.value > 0),
            (h = position))
        },
        rest() {
          ;((group.visible = !1), (h = null))
        },
        release() {
          group.removeFromParent()
        },
      }
    },
    dispose() {
      ;(group.removeFromParent(), o?.dispose(), n.dispose())
    },
  }
}
/** @param {((root: THREE.Group) => Wardrobe.OutfitParts) | undefined} r */
async function lo(/** @type {Wardrobe.Appearance} */ n, /** @type {import('../../../types/index.ts').BackendRenderer} */ o, r, /** @type {Wardrobe.TextureCache | undefined} */ a, /** @type {AbortSignal | undefined} */ t) {
  let e = await ye(n, de(o, a, n.textureAliases, t))
  try {
    return (t?.throwIfAborted(), wr(e, r?.(e.root)))
  } catch (c) {
    throw (e.dispose(), c)
  }
}
function fo(/** @type {THREE.SkinnedMesh} */ n) {
  let { skeleton } = n,
    map = new Map(skeleton.bones.map((bone, /** @type {number} */ index) => [bone.name, index])),
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ t = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ c = [],
    /** @type {number[]} */ i = [],
    color = new Color(),
    vector3 = new Vector3(),
    f = n.bindMatrix.clone().invert()
  function u(/** @type {string} */ m) {
    if (!map.has(m)) throw new Error('Missing costume joint ' + m)
    return /** @type {number} */ (map.get(m))
  }
  function p(/** @type {string} */ m) {
    return new Vector3().setFromMatrixPosition(skeleton.boneInverses[u(m)].clone().invert())
  }
  function h(/** @type {number} */ m, /** @type {number} */ g, /** @type {(u:number,v:number,column:number,row:number)=>Wardrobe.CostumeVertex} */ w) {
    let y = a.length / 3
    for (let index = 0; index <= g; index++)
      for (let index2 = 0; index2 <= m; index2++) {
        let [M, v, k, z, P = z, C = 0] = w(index2 / m, index / g, index2, index)
        if (
          (vector3.copy(M).applyMatrix4(f),
          a.push(vector3.x, vector3.y, vector3.z),
          color.setHex(v).multiplyScalar(k),
          t.push(color.r, color.g, color.b),
          c.push(u(z), u(P), 0, 0),
          i.push(1 - C, C, 0, 0),
          !index2 || !index)
        )
          continue
        let A = y + index * (m + 1) + index2,
          S = A - m - 1
        e.push(S - 1, S, A - 1, A - 1, S, A)
      }
  }
  function d(/** @type {string} */ m) {
    let bufferGeometry = new BufferGeometry()
    ;(bufferGeometry.setAttribute('position', new Z(a, 3)),
      bufferGeometry.setAttribute('color', new Z(t, 3)),
      bufferGeometry.setAttribute('skinIndex', new dn(c, 4)),
      bufferGeometry.setAttribute('skinWeight', new Z(i, 4)),
      bufferGeometry.setIndex(e),
      bufferGeometry.computeVertexNormals())
    let meshStandardMaterial = new MeshStandardMaterial({
        vertexColors: !0,
        metalness: 0.29,
        roughness: 0.38,
        side: ut,
      }),
      skinnedMesh = new SkinnedMesh(bufferGeometry, meshStandardMaterial)
    return (
      (skinnedMesh.name = m),
      (skinnedMesh.castShadow = skinnedMesh.receiveShadow = !0),
      (skinnedMesh.frustumCulled = !1),
      skinnedMesh.bind(skeleton, n.bindMatrix),
      n.add(skinnedMesh),
      {
        dispose() {
          ;(skinnedMesh.removeFromParent(), bufferGeometry.dispose(), meshStandardMaterial.dispose())
        },
      }
    )
  }
  return {
    surface: h,
    point: p,
    mount: d,
  }
}
var { abs, sin, cos, PI: Xe } = Math,
  Tt = 2 * Xe,
  Et = 16759896,
  Ge = 16772269,
  Pt = 11164188,
  mo = 4206906,
  Ht = 1576730,
  uo = (/** @type {number} */ n) => Math.sign(n) * Math.pow(abs(n), 0.72)
function Qe(/** @type {THREE.Vector3} */ n, /** @type {THREE.Vector3} */ from, /** @type {THREE.Vector3} */ r) {
  let a = from.clone().sub(n).normalize(),
    t = new Vector3().crossVectors(r, a).normalize(),
    e = new Vector3().crossVectors(a, t)
  return (/** @type {number} */ to2, /** @type {number} */ i, /** @type {number} */ s) => n.clone().lerp(from, to2).addScaledVector(t, i).addScaledVector(e, s)
}
/** @param {Pick<ReturnType<typeof fo>,"surface"|"point">} costume */
function po({ surface, point }, /** @type {string} */ r, /** @type {string} */ a, /** @type {THREE.Vector3} */ t, /** @type {number} */ e) {
  let c = r + '_01_' + a,
    i = r + '_02_' + a,
    s = r === 'thumb',
    l = Qe(point(c), point(i), t),
    f = s ? 0.022 : 0.018,
    u = [
      [-0.19, 0.7, Pt],
      [-0.08, 1.08, Et],
      [0.14, 1.15, Ge],
      [0.24, 1.06, mo],
      [0.83, 0.95, Ht],
      [0.95, 0.87, Et],
      [1.05, 0.7, Pt],
    ]
  surface(8, u.length - 1, (/** @type {number} */ d, m, g, w) => {
    let [y, x, b] = u[w],
      M = d * Tt,
      v = abs(cos(M)) ** 6
    return [l(y, e + f * 0.87 * x * sin(M), f * x * cos(M) * (1.12 + v * 0.21)), b, 0.58 + 0.84 * v, c]
  })
  let p = r + '_03_' + a,
    h = Qe(point(i), point(p), t)
  surface(7, 3, (/** @type {number} */ d, /** @type {number} */ m, g, /** @type {number} */ w) => {
    let y = f * (w === 3 ? 0.68 : 0.86)
    return [h(m * 1.17, y * sin(d * Tt), y * cos(d * Tt)), w === 2 ? Pt : Ht, 1, i]
  })
}
/** @param {Pick<ReturnType<typeof fo>,"surface">} costume */
function yr({ surface }, /** @type {string} */ o, /** @type {ReturnType<typeof Qe>} */ r) {
  let a = [
    [-0.15, 0.045, 0.042, Pt],
    [-0.06, 0.058, 0.05, Et],
    [0.035, 0.061, 0.051, Ge],
    [0.13, 0.057, 0.046, Ht],
    [0.5, 0.066, 0.047, mo],
    [0.82, 0.069, 0.045, Ht],
    [0.9, 0.071, 0.044, Et],
    [0.97, 0.067, 0.042, Pt],
    [1.06, 0.059, 0.026, Ht],
  ]
  surface(16, a.length - 1, (/** @type {number} */ t, e, /** @type {number} */ c, i) => {
    let [s, l, f, u] = a[i],
      p = t * Tt
    return [r(s, l * uo(sin(p)), f * uo(cos(p)) + 0.004), u, c % 2 ? 0.68 : 1.28, o]
  })
  for (let t of [-1, 1])
    surface(2, 8, (/** @type {number} */ e, /** @type {number} */ c) => {
      let i = e === 0.5,
        s = t * (0.035 * sin(c * Xe) + (0.013 + (e - 0.5) * 0.018) * c)
      return [r(0.12 + 0.8 * c, s, 0.055 - 0.007 * c + (i ? 0.009 : 0)), i ? Ge : Pt, i ? 1.48 : 0.82, o]
    })
  surface(6, 2, (/** @type {number} */ t, /** @type {number} */ e) => {
    let c = e === 0.5 ? 0.016 : 0.001
    return [
      r(0.22 + e * 0.57, c * sin(t * Tt), 0.06 + c * cos(t * Tt)),
      e === 0.5 ? 16738308 : Et,
      2 + cos(t * Tt) * 1.6,
      o,
    ]
  })
}
/** @param {ReturnType<typeof fo>} costume */
function ho({ point, surface }, /** @type {string} */ r) {
  let a = 'hand_' + r,
    t = point(a),
    e = point('middle_01_' + r).lerp(point('ring_01_' + r), 0.5),
    c = point('index_01_' + r).sub(point('pinky_01_' + r)),
    i = new Vector3().crossVectors(e.clone().sub(t), c).normalize()
  i.dot(point('thumb_01_' + r).sub(t)) > 0 && i.negate()
  let s = Qe(t, e, i)
  yr(
    {
      surface,
    },
    a,
    s,
  )
  let l = ['index', 'middle', 'ring', 'pinky']
  for (let [f, u] of l.entries()) {
    let p = (f - 1.5) * 0.009 * (r === 'l' ? 1 : -1)
    po(
      {
        surface,
        point,
      },
      u,
      r,
      i,
      p,
    )
    let h = (f - 1.5) * 0.031
    surface(2, 4, (/** @type {number} */ d, /** @type {number} */ m) => {
      let g = d === 0.5
      return [
        s(
          0.46 + 0.66 * m,
          h * (0.57 + 0.43 * m) + (d - 0.5) * 0.024 * sin(m * Xe),
          0.05 + (g ? 0.013 : 0) - 0.011 * abs(h / 0.048) - 0.024 * m ** 5,
        ),
        g ? Et : Pt,
        g ? 1.55 : 0.66,
        a,
      ]
    })
  }
  po(
    {
      surface,
      point,
    },
    'thumb',
    r,
    i,
    0,
  )
}
function go(/** @type {ReturnType<typeof fo>} */ n) {
  ;(ho(n, 'l'), ho(n, 'r'))
}
var { cos: cos2, sin: sin2, PI: bt, abs: abs2 } = Math,
  Xt = bt * 2,
  Yt = 16758335,
  br = 16769953
/** @returns {[string, string, number]} */
function Me(/** @type {number} */ n) {
  return n < 1.26
    ? ['spine_02', 'spine_04', R.smoothstep(n, 1.05, 1.26)]
    : ['spine_04', 'spine_05', R.smoothstep(n, 1.26, 1.41)]
}
/** @param {ReturnType<typeof fo>} costume */
function Mr({ surface }, /** @type {boolean} */ o) {
  ;(surface(18, 24, (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ c) => {
    let i = 2 * t - 1,
      s = o ? 0.52 : 0.24,
      l = (e - 0.5) * (o ? 0.32 : 0.403) + i * 0.065,
      f = 1.55 - s * (1 - e) - i * 0.047 * e + 0.014 * sin2(bt * t),
      u = sin2(bt * (8 * t + 1.35 * e)) * 0.009 + 0.005 * cos2(bt * (3 * t - 1.9 * e)),
      p =
        (o ? 0.187 : 0.182) +
        0.033 * (1 - e) -
        0.103 * (l / 0.24) ** 2 -
        0.095 * (1 - e) ** 8 +
        u -
        0.14 * e ** 9,
      h = c === 1 || c === 17 || c === 4
    return [
      new Vector3(l, f, p),
      h ? Yt : o ? 16476429 : 2112907,
      h ? 1.32 : 0.71 + 29 * u + 0.24 * sin2(e * 12),
      ...Me(f),
    ]
  }),
    o &&
      surface(40, 14, (/** @type {number} */ t, /** @type {number} */ e, c, /** @type {number} */ i) => {
        let s = Xt * t,
          l = 0.12 * sin2(s * 2 + 4.2 * e),
          f = cos2((e + l) * 5 * bt + 0.8 * sin2(s * 2)),
          u = 0.174 + 0.013 * (1 - e) + 0.008 * f
        return [
          new Vector3(
            u * sin2(s),
            1.032 + e * 0.102 + 0.034 * sin2(s) - 0.014 * cos2(2 * s + 4 * e),
            0.026 + (u + 0.004) * cos2(s),
          ),
          i === 1 || i === 13 ? Yt : 16476429,
          0.82 + 0.34 * f,
          'spine_02',
        ]
      }))
}
/** @param {ReturnType<typeof fo>} costume */
function vr({ surface }) {
  for (let index = -9; index <= 9; index++) {
    let r = index * 0.181,
      vector3 = new Vector3(0.176 * sin2(r), 1.541 - 0.168 * cos2(r), 0.005 + 0.225 * cos2(r)),
      t = index === 0 ? 0.033 : 0.0245
    surface(8, 6, (/** @type {number} */ e, /** @type {number} */ c) => {
      let i = t * sin2(bt * c),
        s = vector3.clone().add(new Vector3(i * sin2(Xt * e), t * cos2(bt * c), i * cos2(Xt * e))),
        l = index === 0 ? Yt : abs2(index) % 4 === 0 ? 8797971 : 2692380
      return [s, l, 0.42 + 0.95 * (1 - c), ...Me(vector3.y)]
    })
  }
}
/** @param {ReturnType<typeof fo>} costume */
function _r({ surface }, /** @type {boolean} */ o) {
  let r = o ? 1.343 : 1.419,
    a = o ? 0.009 : 0.083,
    t = o ? 16735498 : 3312639
  for (let [e, c, i] of [
    [0.045, 0.204, Yt],
    [0.036, 0.212, 2365994],
    [0.025, 0.222, t],
  ])
    surface(8, 2, (/** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ f) => {
      let u = e * (l === 0.5 ? 1 : 0.13)
      return [
        new Vector3(a + u * sin2(Xt * s), r + u * 1.48 * cos2(Xt * s), c + (o ? 0.024 : 0) + 0.018 * (2 * l - 1)),
        i,
        (f % 2 ? 1.38 : 0.62) * (i === t ? 2.6 : 1),
        ...Me(r),
      ]
    })
  for (let e of [-1, 1])
    for (let index = 0; index < 3; index++)
      surface(2, 7, (/** @type {number} */ i, /** @type {number} */ s) => {
        let l = s * (0.064 + 0.024 * index)
        return [
          new Vector3(
            a + e * (0.012 + l),
            r + 0.078 * s * s - 0.02 * index + (i - 0.5) * 0.021 * sin2(s * bt),
            (o ? 0.238 : 0.214) + (i === 0.5 ? 0.005 : 0) - l * 0.32,
          ),
          i === 0.5 ? br : Yt,
          i === 0.5 ? 1.54 : 0.5,
          ...Me(r),
        ]
      })
}
/** @type {(root: Wardrobe.Root, weapon: Wardrobe.Weapon) => { dispose(): void } | undefined} */
function wo(n, o) {
  let r = o === 'fists'
  if (!r && o !== 'greatsword') return
  let a = /** @type {THREE.SkinnedMesh & Wardrobe.GarmentMesh} */ (/** @type {(THREE.SkinnedMesh & Wardrobe.GarmentMesh)[]} */ (n.getObjectsByProperty('isSkinnedMesh', !0)).find((e) => e.material.userData.kind === 'outfit')),
    t = fo(a)
  return (Mr(t, r), r && (go(t), vr(t)), _r(t, r), t.mount(o + '-regalia'))
}

export { ro, lo, wo }
