/** @import * as E from './contracts.ts' */
// 骨骼名称映射、关节和锁定点。
/** @import * as THREE from 'three' */
import { lionSpine } from '../../animation/lion-rig.ts'
import { l as ca } from '../../animation/lion.js'
import {
  Hc as Quaternion,
  He as go,
  Ic as Vector3,
  Qc as Matrix4,
  Rc as Euler,
  Zc as BufferAttribute,
  fd as BufferGeometry,
} from '../../vendor/three-webgl.js'
import { isPrimaryEcho, clamp, lerp, yawTowards, smoothStep } from '../../animation/idle.ts'
import { Ga, Na, $a, Ja, pc, fc, dc, uc, Ka, wo } from './animation-data.js'

function er(/** @type {E.Joint[]} */ n, /** @type {E.Limb[]} */ e) {
  let [o, , , t, , r, a] = n,
    s = [...n, ...e.flatMap((_) => _.parts)],
    map = /** @type {E.JointTable<E.Joint,{point:THREE.Vector3;facing:THREE.Quaternion}>} */ (new Map(
      s.map((_) => [
        _,
        {
          point: new Vector3(),
          facing: new Quaternion(),
        },
      ]),
    )),
    quaternion4 = new Quaternion(),
    l = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    f = r.base.clone().invert().multiply(a.base),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    /** @type {E.Impact} */
    v,
    /** @type {E.Hit['impact']|null} */
    /** @type {E.Hit['impact']} */
    u,
    /** @type {number} */
    /** @type {number} */ w,
    /** @type {number} */
    /** @type {number} */ b,
    /** @type {boolean} */
    /** @type {boolean} */ x,
    /** @type {boolean} */ T
  /** @param {E.Reaction|null} [L] @param {E.Frame['battle']} [battle] */
  function S(/** @type {E.Impact|undefined} */ _, L, battle) {
    if (!_ || _.age >= 0.46) return
    if (v !== _) {
      v = _
      let we = /** @type {E.Hit[]|undefined} */ (battle?.events)?.findLast(
        ({ actor, impact }) => impact && actor && (actor === battle.hero || isPrimaryEcho(actor)),
      )
      if (
        ((u = we?.impact),
        (x = we?.weapon === 'gunner'),
        (T = x && /** @type {E.Hit} */ (we).kind !== 'heavy' && /** @type {NonNullable<E.Hit['impact']>} */ (u).weight < 0.58),
        we && isPrimaryEcho(we.actor))
      ) {
        let angle = yawTowards(/** @type {E.Frame['battle']} */ (battle).boss, /** @type {E.Hit} */ (we).actor) - /** @type {E.Frame['battle']} */ (battle).boss.yaw
        ;((w = Math.cos(angle)), (b = Math.sin(angle)))
      } else ((w = _.front), (b = _.side))
    }
    let { strength, age, serial, damage = 0 } = _,
      fraction = smoothStep((damage - 48) / 92),
      fraction2 = u?.overhead ? 1 : _.overhead ? fraction : 0,
      Z = L && L.serial === serial ? smoothStep(L.age / 0.062) : 0,
      B = L?.broken ? smoothStep((L.age - 0.08) / 0.14) : 0,
      K = u ? (0.25 + 0.9 * u.weight) * (u.armored ? 0.55 : 1) : strength,
      oe = K * (1 - lerp(0.61 * Z, 0.38 * B, fraction2)) * (matches ? 0.63 : 1),
      ne = u && !matches ? 0.015 + 0.013 * K : 0,
      D = T ? age * 2.8 : age,
      N = D + ne * (1 - clamp(D / 0.067)),
      se = (/** @type {number} */ we, /** @type {number} */ ve) => {
        let Se = (N - we) / (1 + 0.22 * fraction)
        return oe * (1 + ve * fraction) * (wo(Se, 0.056, 0.205) - 0.21 * wo(Se, 0.217, 0.335))
      },
      $ = se(0.038, 0.42),
      H = se(0.012, 0.64),
      ee = se(0, 0.98),
      ce = u ? /** @type {number} */ (u.side) * (0.32 + 0.16 * u.weight) : (serial % 2 ? 1 : -1) * (0.18 + 0.12 * fraction),
      ie = 1 - 0.8 * fraction2,
      pe = (b + ce * (1 - Math.abs(b))) * ie,
      ke = u ? ce * (1 - Math.abs(b)) * ie : 0,
      Le = fraction * (0.58 + 0.42 * w) * (1 - fraction2),
      $e = 0.079 + (x ? 0.105 : 0.025) * fraction2
    function _e(/** @type {E.Joint} */ we, /** @type {number} */ ve, /** @type {number} */ Se, /** @type {number} */ Je, Oe = 0) {
      ;((we.position.x -= ve * (b * 0.22 * ie + ke * 0.126)),
        (we.position.y += ve * (Oe - $e)),
        (we.position.z -= ve * w * 0.19 * ie),
        euler2.set(-ve * Se * (0.51 + w * 0.49), -ve * Je * pe, ve * 0.14 * pe),
        we.orientation.premultiply(quaternion4.setFromEuler(euler2)))
    }
    if (
      (_e(o, $ * 0.15, 0.04, 0.04),
      _e(n[1], $ * 0.31, 0.07, 0.05),
      _e(n[2], H * 0.42, 0.07, 0.06),
      _e(t, H * 0.67, 0.12, 0.09),
      _e(n[4], H * 0.85, 0.15 - 0.17 * fraction2, 0.14, 0.11 * Le),
      _e(r, ee, 0.23 - 0.32 * fraction2, 0.27, 0.18 * Le),
      u && !/** @type {E.Frame['battle']} */ (battle).state?.grab && /** @type {E.Frame['battle']} */ (battle).state?.attack?.kind !== 'bite')
    ) {
      let we = oe * wo(N - 0.021, 0.076, 0.231) * (0.09 + 0.21 * fraction),
        ve = Math.max(0, 1.04 - a.orientation.angleTo(f))
      a.orientation.premultiply(quaternion4.setFromAxisAngle(Ka, Math.min(ve, we)))
    }
    for (let we of e) {
      let ve = we.front ? H * (0.57 + 0.19 * pe * Math.sign(we.parts[0].rest.x)) : $ * 0.12
      ;(_e(we.parts[0], ve, 0.08, 0.07), _e(we.parts[1], ve * 0.35, 0.05, 0.03))
    }
  }
  let /** @type {number} */ side, /** @type {boolean} */ P, /** @type {number} */ V, /** @type {number} */ M, /** @type {number} */ age
  function F(/** @type {E.Impact|undefined} */ _, /** @type {number} */ L, /** @type {number} */ R) {
    for (let [G, Y] of map) (Y.point.copy(G.position), Y.facing.copy(G.orientation))
    ;(map.get(a).facing.premultiply(quaternion4.copy(r.orientation).invert()),
      vector32.set(0, 1, 0).applyQuaternion(quaternion4.copy(t.base).invert().premultiply(t.orientation)),
      (P = Math.abs(vector32.x) > 0.84 && t.position.y < 1.12),
      (side = P ? -Math.sign(vector32.x) || 1 : Math.sign(/** @type {number} */ (_?.side)) || 1),
      (V = Math.max(0, L)),
      (M = P ? 0 : clamp(R / 14) * 0.68),
      (age = 0))
  }
  function A(/** @type {number} */ _, /** @type {number} */ L, /** @type {number} */ R) {
    for (let [G, Y] of pc.entries()) {
      let [O, X, Q, J, Z] = Y.crouch,
        [B, K, oe, ne, D] = Y.rest,
        N = n[G],
        se = map.get(N),
        $ = _ - Y.lag,
        to2 = P ? 0 : smoothStep(Math.min(_ / 0.23, ($ + 0.15) / 0.55)),
        fraction = clamp(($ - 0.27) / 0.5),
        from = P ? smoothStep(_ / 0.52) : smoothStep(fraction),
        ie = P ? 0 : wo($ - 0.77, 0.087, 0.27),
        pe = P ? 0 : wo($ - 0.77, 0.059, 0.205),
        ke = N === r ? 0.074 : 0.035
      ;(vector33.set(O * side, X, Q), vector34.set(B * side, K + ie * ke, oe), N.position.copy(se.point).lerp(vector33, to2))
      let fraction2 = P ? from : lerp(from, fraction * fraction, 0.81),
        $e = lerp(N.position.y, vector34.y, fraction2)
      ;(N.position.lerp(vector34, from),
        (N.position.y = $e + L + pe * (N === r ? 0.066 : 0.048)),
        (N.position.x -= side * pe * 0.047),
        (N.position.z += R),
        quaternion4.setFromEuler(euler2.set(Z, -side * 0.07, J * side)).multiply(N.base),
        l
          .setFromEuler(euler2.set(D - ie * ke, side * (N === r ? 0.18 : -0.06), side * (ne + ie * 0.038)))
          .multiply(N.base),
        N.orientation.copy(se.facing).slerp(quaternion4, to2).slerp(l, from))
    }
    ;(a.orientation.copy(map.get(a).facing).slerp(f, smoothStep(_ / 0.59)),
      a.orientation.multiply(quaternion4.setFromAxisAngle(uc, 0.04 * wo(_ - 0.73, 0.12, 0.36))))
  }
  /** @param {E.Limb} leg */
  function C({ parts, front }, /** @type {number} */ to2) {
    let [G, Y, O] = parts,
      X = G.rest.distanceTo(Y.rest),
      Q = Y.rest.distanceTo(O.rest)
    vector32.subVectors(O.position, G.position)
    let J = Math.max(0.001, vector32.length())
    vector32.divideScalar(J)
    let fraction = clamp((X * X - Q * Q + J * J) / (2 * J), -X, X),
      root = Math.sqrt(Math.max(0, X * X - fraction * fraction))
    ;(vector3.subVectors(Y.position, G.position),
      (vector3.z += front ? -0.22 : 0.25),
      vector3.addScaledVector(vector32, -vector3.dot(vector32)).normalize(),
      vector34.copy(G.position).addScaledVector(vector32, fraction).addScaledVector(vector3, root),
      (vector34.y = Math.max(0.23, vector34.y)),
      Y.position.lerp(vector34, to2))
  }
  function j(/** @type {E.Limb} */ _, /** @type {number} */ L, /** @type {number} */ R, /** @type {number} */ G) {
    let { front, parts, plant } = _,
      Q = front ? t : o,
      J = Math.sign(parts[0].rest.x),
      Z = J === side,
      B = front ? fc : dc,
      K = Z ? B.upper : B.lower,
      oe = L - (front ? 0 : 0.135) - (Z ? 0.066 : 0),
      to2 = P ? 0 : smoothStep(Math.min(L / 0.21, (oe + 0.05) / 0.47)),
      to3 = P ? smoothStep(L / 0.51) : smoothStep((oe - 0.28) / 0.61),
      to4 = 1 - (1 - to2) * (1 - to3)
    ;(l.copy(Q.base).invert().premultiply(Q.orientation),
      vector34.subVectors(parts[0].rest, Q.rest).applyQuaternion(l).add(Q.position),
      parts[0].position.copy(map.get(parts[0]).point).lerp(vector34, to4),
      (parts[0].position.y += (1 - to4) * R),
      (parts[0].position.z += (1 - to4) * G))
    for (let index = 1; index < parts.length; index++) {
      let part = parts[index],
        H = map.get(part)
      ;(vector33.fromArray(B.folded[index - 1]),
        (vector33.x *= J),
        vector34.fromArray(K[index - 1]),
        (vector34.x *= side),
        part.position.copy(H.point).lerp(vector33, to2).lerp(vector34, to3),
        (part.position.y += R),
        (part.position.z += G))
    }
    ;(C(_, to4), l.setFromAxisAngle(Ka, side * lerp(0.2, 1.51, to3)))
    for (let index2 = 0; index2 < parts.length; index2++) {
      let part2 = parts[index2],
        part3 = parts[index2 + 1]
      ;(part3 &&
        (vector3.subVectors(part3.rest, part2.rest).normalize().applyQuaternion(l),
        vector32.subVectors(part3.position, part2.position).normalize(),
        quaternion4.setFromUnitVectors(vector3, vector32).multiply(l)),
        part2.orientation
          .copy(quaternion4)
          .multiply(part2.base)
          .slerp(map.get(part2).facing, 1 - to4))
    }
    plant()
  }
  function W(/** @type {number} */ _, /** @type {E.Impact|undefined} */ L) {
    age = Math.max(age, _)
    let R = ca(V),
      G = R > 0 ? V * (1 - clamp(age / R) ** 2) : 0,
      time = age - R,
      O = M * (1 - (1 - clamp(age / 0.77)) ** 2)
    A(time, G, O)
    for (let X of e) j(X, time, G, O)
    return (
      !P &&
        L &&
        age < 0.38 &&
        S({
          ...L,
          strength: L.strength * 0.8,
          damage: 0,
          age,
        }),
      {
        side,
        time,
      }
    )
  }
  let stagger = Ja(n, e, C, f)
  return {
    recoil: S,
    stagger,
    capture: F,
    collapse: W,
    foldJoint: C,
  }
}
function tr(/** @type {THREE.Object3D} */ n, /** @type {E.Fur} */ e) {
  let o = e.skeleton.bones.filter((bone) => /^bone(?:0[1-9]|1[0-57-9]|2[0-7]|32)_/.test(bone.name)),
    t = o.filter((k) => /^bone0[14]_/.test(k.name)),
    r = /** @type {THREE.Bone} */ (e.skeleton.bones.find((bone) => bone.name.startsWith('bip01_neck_'))),
    a = /** @type {THREE.Bone} */ (e.skeleton.bones.find((bone) => bone.name.startsWith('bip01_head_'))),
    s = e.skeleton.bones.filter((bone) => bone.name.startsWith('bip01_tail')),
    i = [3, 7, 11, 15].map((k) => /** @type {THREE.Object3D} */ (n.getObjectByName('Tail_' + String(k).padStart(2, '0')))),
    objectByName = /** @type {THREE.Object3D} */ (n.getObjectByName('Tail_17')),
    matrix4 = new Matrix4(),
    quaternion4 = new Quaternion(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    f = new Vector3(),
    y = new Vector3(),
    v = new Vector3(1, 0, 0),
    u = 0,
    w = s.map(() => new Vector3()),
    b = i.map(() => new Vector3()),
    x = [
      [-0.6, -0.5, -0.62],
      [-0.09, -0.59, -0.78],
      [0.51, -0.31, -0.8],
      [0.93, -0.08, -0.36],
    ],
    T = n
      .getObjectsByProperty('isBone', !0)
      .filter((k) => k.name.startsWith('Lock_'))
      .map((lock) => ({
        lock,
        position: lock.position.clone(),
        rotation: lock.quaternion.clone(),
        scale: lock.scale.clone(),
      }))
  function S() {
    for (let index = 0; index < b.length; index++)
      (vector3.setFromMatrixPosition(s[index].matrixWorld),
        b[index]
          .setFromMatrixPosition(s[index + 1].matrixWorld)
          .sub(vector3)
          .normalize())
  }
  function z() {
    for (let k of o) k.matrixWorldAutoUpdate = !0
    for (let k of s) k.matrixWorldAutoUpdate = !0
    objectByName.matrixWorldAutoUpdate = !0
    for (let { lock } of T) lock.matrixWorldAutoUpdate = !0
  }
  function P(/** @type {E.Frame} */ k) {
    let F = k.attack && !k.hunt,
      A = k.spent.length - (F ? 1 : 0)
    if (A <= 0) return
    let C = 1 - (0.32 * A) / (k.spent.length + k.remaining.length)
    ;(vector3.setFromMatrixPosition(r.matrixWorld).lerp(vector32.setFromMatrixPosition(a.matrixWorld), 0.5),
      matrix4.makeScale(C, C, C).setPosition(vector3.multiplyScalar(1 - C)))
    for (let j of o) ((j.matrixWorldAutoUpdate = !1), j.matrixWorld.premultiply(matrix4))
  }
  /** @param {E.Collapse} frame */
  function V({ time }) {
    v.set(1, 0, 0).applyQuaternion(n.quaternion)
    let fraction = smoothStep(time / 0.41)
    for (let { lock, position: position2, rotation, scale } of T) {
      if (lock.scale.x < 0.01) continue
      ;(f.copy(lock.position).lerp(position2, fraction),
        quaternion4.copy(lock.quaternion).slerp(rotation, fraction),
        y.copy(lock.scale).lerp(scale, fraction),
        lock.matrixWorld.compose(f, quaternion4, y).premultiply(/** @type {THREE.Object3D} */ (lock.parent).matrixWorld),
        vector3.setFromMatrixPosition(lock.matrixWorld))
      let fraction2 = smoothStep((0.6 - vector3.y) / 0.38),
        _ = smoothStep((time - 0.36) / 0.38) * fraction2,
        L = smoothStep((time - 0.56) / 0.65) * (1 - fraction2),
        R =
          0.046 *
          Math.sin(19 * (time - 0.74)) *
          smoothStep((time - 0.46) / 0.28) *
          (1 - smoothStep((time - 0.76) / 0.49))
      ;(y.set(1, 1 - 0.31 * _, 1),
        quaternion4.setFromAxisAngle(v, R - 0.19 * L),
        matrix4.compose(f.set(0, 0, 0), quaternion4, y),
        (vector3.y += _ * 0.144),
        (lock.matrixWorldAutoUpdate = !1),
        lock.matrixWorld.premultiply(matrix4).setPosition(vector3),
        lock.updateMatrixWorld(!0))
    }
  }
  function M(/** @type {E.Frame|undefined} */ k, /** @type {number} */ to2, /** @type {E.Collapse|undefined} */ A) {
    let gait = k?.boss.gait
    ;(A || (u = clamp((gait?.forward ?? 0) * 0.057, 0, 0.7) * (1 - to2)),
      v.set(1, 0, 0).applyQuaternion(n.quaternion))
    for (let _ of t) {
      vector3.setFromMatrixPosition(_.matrixWorld)
      let L = _.name.startsWith('bone01'),
        fraction = clamp((vector3.y - n.position.y - 0.12) / (L ? 1.86 : 1.38), 0.31, L ? 0.49 : 0.64)
      ;(y.set(0.87, fraction, 0.87),
        quaternion4.setFromAxisAngle(v, 0.14 + u * (A ? 1 - smoothStep(A.time / 0.43) : 1)),
        matrix4.compose(f.set(0, 0, 0), quaternion4, y),
        (_.matrixWorldAutoUpdate = !1),
        _.matrixWorld.premultiply(matrix4).setPosition(vector3),
        _.updateMatrixWorld(!0))
    }
    ;(k?.profile && P(k), A && V(A))
    for (let index = 0; index < s.length; index++) w[index].setFromMatrixPosition(s[index].matrixWorld)
    vector3.copy(w[0])
    let j = k?.phase === 'entry' && k.path < 4 && n.position.z > k.arena.upperSpan.end,
      W = Math.min(n.position.y, j ? /** @type {E.Frame} */ (k).arena.upperSpan.y : 0) + 0.16
    for (let index2 = 0; index2 < i.length; index2++) {
      let L = s[index2]
      vector33.subVectors(w[index2 + 1], w[index2])
      let R = vector33.length()
      if ((vector33.normalize(), A)) {
        let fraction2 = smoothStep((A.time - 0.16 - 0.085 * index2) / 0.82)
        ;(f.fromArray(x[index2]),
          (f.x *= A.side),
          f.applyQuaternion(n.quaternion),
          vector34.copy(b[index2]).lerp(f, fraction2).normalize())
      } else (vector34.setFromMatrixPosition(i[index2].matrixWorld).sub(vector3).normalize(), vector34.lerp(vector33, to2).normalize())
      let G = A && index2 < 3 ? 0.079 : W,
        fraction3 = clamp((G - vector3.y) / R, -1, 1)
      if (vector34.y < fraction3) {
        let O = Math.sqrt(1 - fraction3 * fraction3) / Math.max(1e-4, Math.hypot(vector34.x, vector34.z))
        vector34.set(vector34.x * O, fraction3, vector34.z * O)
      }
      ;(vector32.copy(vector3).addScaledVector(vector34, R),
        quaternion4.setFromUnitVectors(vector33, vector34),
        (L.matrixWorldAutoUpdate = !1),
        L.matrixWorld.premultiply(matrix4.makeRotationFromQuaternion(quaternion4)).setPosition(vector3),
        vector3.copy(vector32))
    }
    let I = /** @type {THREE.Bone} */ (s.at(-1))
    ;((I.matrixWorldAutoUpdate = !1),
      I.matrixWorld.setPosition(vector3),
      (objectByName.matrixWorldAutoUpdate = !1),
      objectByName.matrixWorld.setPosition(vector3))
  }
  return {
    update: M,
    restore: z,
    capture: S,
  }
}
function hc(/** @type {THREE.BufferGeometry} */ geometry, /** @type {number[]} */ e) {
  let bufferGeometry = new BufferGeometry(),
    t = [...new Set(e)],
    map = new Map(t.map((a, index) => [a, index]))
  bufferGeometry.setIndex(e.map((a) => /** @type {number} */ (map.get(a))))
  for (let [a, s] of Object.entries(geometry.attributes)) {
    let { array, itemSize, normalized } = s,
      constructor = new (/** @type {THREE.TypedArrayConstructor} */ (array.constructor))(t.length * itemSize)
    for (let index = 0; index < t.length; index++) {
      let g = t[index] * itemSize
      constructor.set(array.subarray(g, g + itemSize), index * itemSize)
    }
    bufferGeometry.setAttribute(a, new BufferAttribute(constructor, itemSize, normalized))
  }
  return bufferGeometry
}
function Ln(/** @type {E.Fur} */ n, /** @type {RegExp} */ e, o = -1 / 0) {
  let geometry = n.geometry,
    array = /** @type {THREE.BufferAttribute} */ (geometry.index).array,
    skinIndex = geometry.attributes.skinIndex,
    bones = n.skeleton.bones,
    i = []
  for (let p = 0; p < array.length; p += 3)
    geometry.attributes.position.getY(array[p]) > o && e.test(bones[skinIndex.getX(array[p])].name) && i.push(array[p], array[p + 1], array[p + 2])
  return i
}
function or(/** @type {E.Fur} */ n) {
  let { position: position2 } = n.geometry.attributes,
    vector3 = new Vector3()
  for (let index = 0; index < position2.count; index++) {
    vector3.fromBufferAttribute(position2, index)
    let fraction = smoothStep((Math.abs(vector3.x) - 0.13) / 0.145),
      fraction2 = smoothStep((vector3.z - 2.3) / 0.245),
      fraction3 = smoothStep((vector3.y - 2.29) / 0.25)
    ;((vector3.x *= 1.12 + 0.12 * fraction), (vector3.y += 0.105 + 0.028 * fraction2 + 0.027 * fraction3))
    let i = (1 - smoothStep(Math.abs(vector3.x) / 0.12)) * Math.sin(Math.PI * fraction2)
    ;((vector3.z += 0.16 + 0.045 * i - 0.035 * fraction2 - 0.085 * fraction - 0.028 * fraction3), position2.setXYZ(index, vector3.x, vector3.y, vector3.z))
  }
  n.geometry.computeVertexNormals()
}
function nr(/** @type {THREE.Object3D} */ n) {
  for (let mesh of /** @type {E.Fur[]} */ (n.getObjectsByProperty('isSkinnedMesh', !0))) {
    let o = mesh.material.name
    if (o === 'Sable') {
      let mesh2 = mesh.clone()
      ;((mesh.visible = !1),
        (mesh2.geometry = hc(mesh.geometry, Ln(mesh, /^(Upper_lid|Lower_lid)_/))),
        or(mesh2),
        (mesh2.material = mesh.material.clone()),
        (mesh2.material.name = 'Lids'),
        /** @type {THREE.Object3D} */ (mesh.parent).add(mesh2))
    } else
      o === 'Gold'
        ? (mesh.geometry.setIndex(Ln(mesh, /^Head$/)), mesh.geometry.translate(0, 0.173, 0.106))
        : (o === 'Porcelain' || o === 'Inlay' || o === 'Eye') &&
          (o !== 'Eye' && mesh.geometry.setIndex(Ln(mesh, /^Head$/, 1.9)), or(mesh))
  }
}
function sr(/** @type {E.Fur} */ mesh) {
  ;((mesh.frustumCulled = !1), (mesh.castShadow = mesh.receiveShadow = !0))
  let material = mesh.material
  ;((material.transparent = !1),
    (material.depthWrite = !0),
    (material.alphaTest = 0.36),
    (material.roughness = 0.64),
    material.normalScale.setScalar(0.72),
    (material.onBeforeCompile = (material2) => {
      let t = `varying float enamelMask;
`
      ;((material2.vertexShader =
        t +
        material2.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      bool dentalIsland = uv.x < .0725 && uv.y > .673 && uv.y < .856;
      enamelMask = dentalIsland && position.x > 89.7 && position.x < 96.7 && position.z < 96. ? 1. : 0.;
    `,
        )),
        (material2.fragmentShader =
          t +
          material2.fragmentShader
            .replace(
              '#include <map_fragment>',
              `
      #include <map_fragment>
      vec3 albedo = diffuseColor.rgb;
      float fur = dot(albedo,vec3(.54,.36,.1));
      float dark = pow(max(fur,0.),.86);
      float fangs = enamelMask;
      float enamel = max(fangs, smoothstep(.46,.83,fur) * (1.-smoothstep(.04,.19,albedo.r-albedo.b)));
      vec3 soot = vec3(.006,.006,.009) + dark * vec3(.115,.118,.146);
      vec3 inside = vec3(.14,.022,.032) * (albedo.r + .22);
      float mouth = smoothstep(.37,.6,(albedo.r-albedo.g)/(albedo.r+.06)) * smoothstep(.49,.81,(albedo.b+.01)/(albedo.g+.025));
      diffuseColor.rgb = mix(mix(soot, inside, mouth), albedo * (1. + 1.55 * fangs), enamel);
    `,
            )
            .replace(
              '#include <opaque_fragment>',
              `
      float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
      vec3 sheen = mix(vec3(.034,.049,.09),vec3(.20,.104,.037),smoothstep(-.56,.84,normal.y-normal.x*.63));
      outgoingLight += sheen * edge * (.55 + dark);
      #include <opaque_fragment>
    `,
            )))
    }))
}
var Ie = () => new Vector3(),
  Rn = () => new Quaternion(),
  gc = 2,
  mc = 10.5 / 30
function ar(/** @type {E.Limb} */ n, /** @type {E.Limb} */ e) {
  for (let [o, opposite] of n.parts.entries()) {
    let part = e.parts[o]
    ;((opposite.opposite = part),
      (part.opposite = opposite),
      (opposite.inverseRest = opposite.base.clone().invert()),
      (part.inverseRest = part.base.clone().invert()))
  }
}
function yc(/** @type {THREE.Object3D} */ control, /** @type {THREE.Bone} */ joint, /** @type {THREE.Vector3|null|undefined} */ o, /** @type {boolean} */ t) {
  let r = joint.matrixWorld.clone(),
    a = control.matrixWorld.clone()
  o && r.setPosition(Ie().setFromMatrixPosition(a).add(o))
  let local = a.invert().multiply(r)
  return {
    control,
    joint,
    local,
    socket: t ? local.clone().invert() : null,
    position: Ie(),
    orientation: Rn(),
    scale: Ie(),
    native: Ie(),
    facing: Rn(),
    rest: Ie().setFromMatrixPosition(joint.matrixWorld),
    base: Rn().setFromRotationMatrix(new Matrix4().extractRotation(joint.matrixWorld)),
  }
}
function xc(/** @type {E.Fur} */ n, /** @type {E.Joint[]} */ e) {
  let { position: position2, skinIndex, skinWeight } = n.geometry.attributes,
    skeleton = n.skeleton,
    s = e.slice(-3).map((p) => {
      let l = skeleton.bones.indexOf(p.joint)
      return {
        j: p,
        index: l,
        bind: skeleton.boneInverses[l],
        height: new Matrix4(),
      }
    }),
    i = []
  for (let index = 0; index < position2.count; index++) {
    let l = skinIndex.getX(index)
    if (l !== s[1].index && l !== s[2].index) continue
    let influences = []
    for (let index2 = 0; index2 < 4; index2++) {
      let component = skinWeight.getComponent(index, index2)
      if (!component) continue
      let m = s.find((c) => c.index === skinIndex.getComponent(index, index2))
      influences.push({
        w: component,
        pose: /** @type {(typeof s)[number]} */ (m).height.elements,
      })
    }
    i.push({
      influences,
      local: Ie().fromBufferAttribute(position2, index).applyMatrix4(n.bindMatrix),
    })
  }
  return (p = 0) => {
    for (let { j: h, bind, height } of s) height.compose(h.position, h.orientation, h.scale).multiply(bind)
    let l = -1 / 0
    for (let { local, influences: influences2 } of i) {
      let g = 0
      for (let { w: m, pose } of influences2) g += m * (pose[1] * local.x + pose[5] * local.y + pose[9] * local.z + pose[13])
      l = Math.max(l, -g)
    }
    if ((l < 0 && (l = Math.max(-0.09, l) * p), l)) for (let h of s) h.j.position.y += l
  }
}
function rr(/** @type {string} */ n, /** @type {boolean} */ front, /** @type {E.Bind} */ o, /** @type {E.Fur} */ t) {
  let r = n.toLowerCase() + '_',
    a = (front ? 'F' : 'H') + n,
    s = /** @param {boolean} [y] */ (/** @type {string} */ m, /** @type {string} */ c, /** @type {THREE.Vector3} */ f, y) => o(r + m, c + '_' + a, f, y),
    parts = front
      ? [
          s('upperarm', 'Upper', Ie().set(0, 0.19, -0.083)),
          s('forearm', 'Shin', Ie().set(0, 0.058, 0)),
          s('hand', 'Hock', Ie().set(0, -0.137, 0)),
          s('finger0', 'Paw', Ie().set(0, 0.015, 0.13), !0),
        ]
      : [
          s('thigh', 'Upper', Ie().set(0, 0.046, 0)),
          s('calf', 'Shin', Ie().set(0, -0.041, -0.092)),
          s('horselink', 'Hock', Ie()),
          s('foot', 'Paw', Ie().set(0, 0.089, 0), !0),
          s('toe0', 'Paw', Ie().set(0, -0.133, 0.189)),
        ],
    p = parts.slice(0, -1).map((m, index) => {
      let part = parts[index + 1],
        axis = Ie().subVectors(part.rest, m.rest).normalize()
      return {
        start: m,
        end: part,
        axis,
      }
    }),
    l = /** @type {E.Joint} */ (parts.at(-1)),
    h = Ie()
  function d() {
    front && parts[2].position.lerp(l.position, 0.16)
    for (let { start, end, axis } of p)
      (h.subVectors(end.position, start.position).normalize(),
        start.orientation.setFromUnitVectors(axis, h).multiply(start.base))
  }
  function g(/** @type {number} */ m) {
    let c = front ? 0.183 : 0.026,
      fraction = smoothStep((l.position.y - c - 0.068) / 0.37),
      y = m * (1 - fraction)
    if (y)
      for (let index = 0; index < parts.length; index++) {
        let part = parts[index],
          to2 = y * (index === 0 ? 0.46 : index === 1 ? 0.82 : 1)
        ;(part.native.lerp(part.position, to2),
          part.facing.slerp(part.orientation, to2),
          index >= 2 && (part.native.y -= y * (front ? 0.025 : 0.012)))
      }
  }
  return {
    parts,
    front,
    articulate: d,
    followGallop: g,
    plant: xc(t, parts),
  }
}
function ir(/** @type {THREE.Object3D} */ n, /** @type {E.ModelFile} */ e) {
  nr(n)
  let scene = e.scene,
    objectByProperty = /** @type {E.Fur} */ (scene.getObjectByProperty('isSkinnedMesh', !0))
  ;(sr(objectByProperty),
    scene.rotation.set(Math.PI, -Math.PI / 2, 0, 'YXZ'),
    scene.scale.setScalar(2.29),
    scene.position.set(0, 0.047, 0.085),
    n.add(scene),
    n.updateMatrixWorld(!0))
  /** @type {E.Joint[]} */
  let r = [],
    /** @type {E.Bind} */ a = (/** @type {string} */ D, /** @type {string} */ N, se, $ = !1) => {
      let H = objectByProperty.skeleton.bones.find((bone) => bone.name.startsWith('bip01_' + D + '_')),
        ee = yc(/** @type {THREE.Object3D} */ (n.getObjectByName(N)), /** @type {THREE.Bone} */ (H), se, $)
      return (r.push(ee), ee)
    }
  ;(a('pelvis', lionSpine[0], null, !0),
    a('spine', lionSpine[1]),
    a('spine1', lionSpine[1], null, !0),
    a('spine2', lionSpine[2], null, !0),
    a('neck', lionSpine[3], Ie().set(0, 0.075, -0.13), !0))
  let s = a('head', lionSpine[4], Ie(), !0),
    i = a('ponytail1', 'Jaw'),
    p = Ie().subVectors(i.rest, s.rest),
    l = s.base.clone().invert(),
    objectByName = /** @type {THREE.Object3D} */ (n.getObjectByName('Eclipse')),
    d = objectByName.matrix.clone(),
    material = /** @type {E.Fur} */ (/** @type {E.Fur[]} */ (n.getObjectsByProperty('isSkinnedMesh', !0)).find((D) => D.material.name === 'Eye')).material,
    m = material.color.clone(),
    translation = new Matrix4().makeTranslation(0, 0.16, 0.11),
    f = s.control.matrixWorld.clone().invert().multiply(translation).multiply(s.control.matrixWorld),
    y = r.slice(),
    v = ['L', 'R'].flatMap((D) => [rr(D, !0, a, objectByProperty), rr(D, !1, a, objectByProperty)])
  ;(ar(v[0], v[2]), ar(v[1], v[3]))
  let u = Na(y, objectByProperty),
    battle = er(y, v),
    b = Ga(y, v, battle.foldJoint),
    x = $a(y, v, objectByProperty, battle.foldJoint),
    matrix4 = new Matrix4(),
    S = !1,
    z = !1,
    P = 0,
    V = 0,
    /** @type {{action:THREE.AnimationAction;weight:number;time:number}[]} */
    M = [],
    k = tr(n, objectByProperty),
    F = new go(scene),
    map = /** @type {E.Actions} */ (new Map(
      e.animations.map((/** @type {THREE.AnimationClip} */ animation) => {
        let N = F.clipAction(animation).play()
        return ((N.paused = !0), (N.weight = 0), [animation.name, N])
      }),
    )),
    matrix42 = new Matrix4(),
    matrix43 = new Matrix4(),
    quaternion4 = new Quaternion(),
    I = map.get('idle'),
    _ = map.get('gallop'),
    L = map.get('roar'),
    R = map.get('crouch'),
    G = 0,
    Y = 0,
    O = 0,
    X = 0,
    Q = 0
  function J() {
    S && (material.color.copy(m), (S = z = !1))
    for (let D of r)
      ((D.joint.matrixWorldAutoUpdate = !0), D.socket && (D.control.matrixWorldAutoUpdate = !0))
    ;(k.restore(), (objectByName.matrixWorldAutoUpdate = !0))
  }
  function Z() {
    ;(J(), u.reset(), (G = Y = O = X = Q = 0), (L.time = R.time = P = V = 0))
  }
  function B(/** @type {number} */ D, /** @type {E.Frame|undefined} */ N, /** @type {string} */ se, /** @type {number} */ $) {
    let gait = N?.boss.gait,
      attack = N?.attack,
      ce = attack?.flight || se === 'leap' || attack?.kind === 'pounce',
      ie = gait?.forward ?? 0,
      pe = ce ? 0 : gait ? smoothStep((ie - 3.65) / 3.4) * gait.weight : se === 'run' ? 1 : 0,
      ke = se === 'idle' && !N?.attack ? (1 - (gait?.weight ?? 0)) * (N?.phase === 'fight' ? 0.25 : 0.92) : 0,
      Le = attack && (attack.key === 'totality' || attack.key === 'black-rain' || attack.key === 'last-breath'),
      $e = attack && (attack.key === 'inhale' || attack.key === 'thunderhead'),
      _e = 1 - (gait?.weight ?? 0),
      we = se === 'roar' ? 1 : Le ? 0.83 * _e : 0,
      ve = se === 'crouch' ? 1 : $e ? 0.8 * _e : 0,
      Se = 1 - Math.exp(-D * (ce ? 36 : 17))
    ;((G += (pe - G) * Se), (Y += (ke - Y) * Se), (O += (we - O) * Se), (X += (ve - X) * Se), (Q += D))
    let Je = /** @type {number} */ (gait?.lead) < 0 && G > 0.001,
      duration = _.getClip().duration,
      We = gait ? gait.phase + (Je ? 0.5 : 0) : 0,
      ye = Math.min(1, G + Y + O + X)
    ;((I.time = Q % I.getClip().duration), (_.time = gait ? (mc + (We * duration) / gc) % duration : Q % duration))
    let Uo = attack ? 1.47 * clamp(attack.elapsed / attack.wind) + Math.max(0, attack.elapsed - attack.wind) * 1.72 : $
    ;(we && (L.time = Math.min(L.getClip().duration - 0.001, Uo)),
      ve && (R.time = Math.min(R.getClip().duration - 0.001, Uo)))
    let Ft = Math.max(0.18, ye)
    ;((_.weight = G / Ft),
      (L.weight = O / Ft),
      (R.weight = X / Ft),
      (I.weight = Math.max(0, 1 - _.weight - L.weight - R.weight)),
      F.update(0),
      n.updateMatrixWorld(!0),
      matrix43.copy(n.matrixWorld).invert())
    for (let he of r) {
      let Rt = Je && he.opposite ? he.opposite : he
      ;(matrix42.multiplyMatrices(matrix43, Rt.joint.matrixWorld).decompose(he.native, he.facing, he.scale),
        Rt !== he &&
          ((he.native.x *= -1),
          he.facing.multiply(/** @type {THREE.Quaternion} */ (Rt.inverseRest)),
          (he.facing.y *= -1),
          (he.facing.z *= -1),
          he.facing.multiply(he.base)),
        matrix42.multiplyMatrices(matrix43, he.control.matrixWorld)
          .multiply(he.local)
          .decompose(he.position, he.orientation, he.scale))
    }
    for (let he of v) (he.articulate(), gait && G > 0.001 && !ce && he.followGallop(G / Ft))
    ;(i.orientation.premultiply(quaternion4.copy(s.orientation).invert()),
      i.facing.premultiply(quaternion4.copy(s.facing).invert()))
    let yn = N?.phase === 'fight' ? 1 - 0.34 * ye : 1
    for (let he of r)
      he !== i && (he.position.lerp(he.native, ye), he.orientation.slerp(he.facing, he === s ? ye * yn : ye))
    b(N, G)
    for (let he of v) he.plant()
    ;(i.orientation.slerp(i.facing, ye), u.update(D, N, G))
    let reaction = N?.boss.reaction,
      impact = N?.boss.impact
    ;(battle.stagger(reaction, attack?.retaliation ? attack : null),
      reaction?.broken && u.reacquire(D, /** @type {E.Frame} */ (N)),
      battle.recoil(impact, reaction, N?.battle),
      N?.grab?.grip && x.pose(N.grab),
      (P = n.position.y),
      (V = ie),
      oe(N))
  }
  function K(/** @type {number} */ D, /** @type {E.Frame|undefined} */ N) {
    if (z && (n.updateWorldMatrix(!0, !1), n.matrixWorld.equals(matrix4))) return
    if (!S) {
      ;(battle.capture(N?.boss.impact, P, V), k.capture(), (M.length = 0))
      for (let action of map.values())
        M.push({
          action,
          weight: action.weight,
          time: action.time,
        })
    }
    ;((S = !0), k.restore())
    let se = battle.collapse(D, N?.boss.impact),
      fraction = smoothStep((se.time - 0.07) / 0.71)
    u.relax(fraction)
    for (let H of M) {
      let { action: action2, weight, time } = H
      ;((action2.weight = weight * (1 - fraction)), action2 === I && ((action2.weight += fraction), (action2.time = time * (1 - fraction))))
    }
    ;(F.update(0),
      material.color.copy(m).multiplyScalar(1 - 0.993 * smoothStep((se.time - 0.18) / 0.54)),
      n.updateMatrixWorld(!0),
      oe(N, se),
      se.time >= 1.3 && (matrix4.copy(n.matrixWorld), (z = !0)))
  }
  /** @param {E.Collapse} [N] */
  function oe(/** @type {E.Frame|undefined} */ D, N) {
    ;(quaternion4.multiplyQuaternions(s.orientation, l),
      i.position.copy(p).applyQuaternion(quaternion4).add(s.position),
      i.orientation.premultiply(s.orientation))
    for (let se of r) {
      let { control, joint, socket, position: position2, orientation, scale } = se
      ;((joint.matrixWorldAutoUpdate = !1),
        joint.matrixWorld.compose(position2, orientation, scale).premultiply(n.matrixWorld),
        socket && ((control.matrixWorldAutoUpdate = !1), control.matrixWorld.multiplyMatrices(joint.matrixWorld, socket)))
    }
    ;(n.updateMatrixWorld(!0),
      (objectByName.matrixWorldAutoUpdate = !1),
      objectByName.matrixWorld.multiplyMatrices(s.control.matrixWorld, f).multiply(N ? d : objectByName.matrix),
      k.update(D, D ? G : 1, N),
      x.track())
  }
  function ne() {
    ;(F.stopAllAction(), F.uncacheRoot(scene), /** @type {THREE.Texture} */ (objectByProperty.material.map).dispose(), /** @type {THREE.Texture} */ (objectByProperty.material.normalMap).dispose())
  }
  return {
    update: B,
    collapse: K,
    restore: J,
    reset: Z,
    dispose: ne,
    grip: x.grip,
  }
}
var wc = new Set([
    'pounce',
    'hunt-pounce',
    'bank-shot',
    'overrun',
    'compass-rose',
    'black-noon',
    'the-long-jump',
  ]),
  cr = new Set([
    'horn-hook',
    'stone-skip',
    'fault-line',
    'thunderhead',
    'falling-leaf',
    'black-marble',
    'black-rain',
    'sunspots',
    'glass-house',
    'pinwheel',
  ]),
  vc = new Set([
    'sundial',
    'skewer',
    'broadside',
    'inhale',
    'molt',
    'red-wind',
    'totality',
    'false-moon',
    'orbit',
    'shadow-bite',
    'meridian',
    'high-water',
    'needles-eye',
    'halo',
    'scissors',
    'duskfall',
    'tax-of-light',
    'last-breath',
    'fracture',
  ]),
  mt = (/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o)))
function lr(/** @type {E.Boss} */ n, /** @type {E.Attack|null} */ e, /** @type {number} */ o) {
  if (n.motion === 'leap' && !e) return (n.motionTime - 0.57) / (o === 3 ? 1.27 : 0.95)
  if (!(!e || !wc.has(e.key))) {
    if (e.ascent && e.elapsed < e.ascent.peak) return (e.elapsed - e.ascent.takeoff) / e.ascent.climb
    if (e.key === 'pounce' || e.key === 'hunt-pounce') return 1 + (e.elapsed - e.wind) / e.airTime
    if (e.key === 'black-noon') return (e.elapsed - 0.79) / 0.79
    if (e.key === 'overrun') return 1 + (e.elapsed - e.wind) / ((e.wind * 26) / 46)
    if (e.key === 'compass-rose') return (e.winding - 0.22) / 0.78
    if (e.key === 'bank-shot') return 1 + (e.elapsed - e.wind) / e.inward
    if (e.key === 'the-long-jump') return 1 + (e.elapsed - e.wind) / e.down
  }
}
function pr(/** @type {E.Attack|null} */ n, /** @type {number} */ e, /** @type {THREE.Vector3} */ position2, /** @type {THREE.Vector3} */ position3) {
  let r = mt(e, -0.23, 0.05, 0.46),
    a = mt(e, 0.08, 0.39, 0.74),
    s = mt(e, 0.48, 0.87, 1.14),
    i = mt(e, 0.5, 0.77, 1.05),
    p = n?.side ?? 1
  return (
    (position3.y += 0.164 * r - 0.13 * s),
    (position2.y += 0.126 * s - 0.091 * r),
    (position3.z += 0.135 * a - 0.101 * i),
    (position2.z += 0.197 * i - 0.121 * a),
    (position2.x += 0.103 * p * i),
    (position3.x -= 0.09 * p * s),
    -0.15 * r + 0.136 * s
  )
}
function fr(/** @type {E.Leg} */ n, /** @type {E.Attack|null} */ e, /** @type {number} */ o, /** @type {THREE.Vector3} */ position2, /** @type {THREE.Vector3} */ position3, /** @type {E.Control} */ a) {
  let { front, side, seat } = n,
    l = (e?.side ?? 1) === side,
    h = !!e?.ascent,
    d = h && /** @type {E.Attack} */ (e).elapsed < /** @type {E.Attack} */ (e).ascent.peak,
    g = h && !d,
    m = o - (l ? 0 : front ? 0.068 : 0.052),
    c = g ? 1 : smoothStep((m + (front ? 0.29 : 0.08)) / (front ? 0.24 : 0.23)),
    f = d ? 0 : smoothStep((o - (front ? 0.77 : 0.81)) / (front ? 0.214 : 0.27)),
    weight = c * (1 - f)
  if (weight < 0.001) return
  let v = front ? smoothStep((m - 0.055) / 0.33) : smoothStep((m + 0.056) / 0.29),
    u = front ? mt(m, -0.25, 0.037, 0.38) : mt(m, 0.41, 0.765, 1.17),
    w = v * (1 - smoothStep((m - (front ? 0.54 : 0.32)) / (front ? 0.51 : 0.39))),
    b = front ? mt(m, 0.46, 0.655, 0.9) : mt(m, 0.49, 0.787, 1.1),
    fraction = h ? (d ? smoothStep((o - 0.56) / 0.44) : 1 - smoothStep(o / 0.31)) : 0,
    from = front ? 1.52 + 1.18 * w - 0.92 * u - 0.28 * b : -1.49 - 1.38 * w + 0.98 * u,
    from2 = front ? 0.16 + 0.68 * u + 0.74 * w + 0.24 * b : 0.69 * w + 0.86 * b,
    angle = front ? 1.14 * u - 0.37 * w + 0.43 * b : 1.69 * w + 0.72 * b
  return (
    (from = lerp(from, front ? 1.42 : -0.82, fraction)),
    (from2 = lerp(from2, front ? 0.86 : 0.13, fraction)),
    (angle = lerp(angle, front ? 0.54 : 0.24, fraction)),
    (position2.z = lerp(position2.z, from + (l ? 0.11 : -0.14), weight)),
    (position2.y = lerp(position2.y, seat + from2 + (l ? 0 : 0.135) * (1 - fraction), weight)),
    (position2.x = lerp(position2.x, side * (0.44 + 0.18 * b + 0.085 * w), weight)),
    front || ((position3.z += (a.raw.z - n.upper.raw.z - 0.048) * weight), (position3.y += (a.raw.y - n.upper.raw.y - 0.037) * weight)),
    {
      angle,
      weight,
      yaw: side * (0.18 * u - 0.105 * w),
    }
  )
}
function dr(/** @type {E.Leg} */ n, /** @type {E.Attack|null} */ e, /** @type {THREE.Vector3} */ position2, /** @type {number} */ t) {
  if (!e || e.running || e.coursing || e.flight || (!cr.has(e.key) && !vc.has(e.key))) return
  let { front, side, seat } = n,
    p = (e.side ?? (e.id % 2 ? 1 : -1)) === side,
    l = cr.has(e.key) && p && front,
    h = e.elapsed - e.wind,
    d = Math.min(0.76, e.wind * 0.72),
    g = front ? (p ? 0.22 : 0) : p ? 0.085 : 0.35,
    m = l ? mt(h / d, -0.87, -0.28, 0.06) : mt(h / d, -1 + g, -0.8 + g, -0.57 + g),
    c = smoothStep((h / d + 0.96 - g) / 0.39) * (1 - smoothStep((h - 0.04) / 0.3)),
    f = mt(h, -0.16, 0.027, 0.33),
    y = (front ? 0.29 : 0.23) * (p ? 1 : -1),
    weight = (1 - t) * Math.max(m, c, f)
  if (weight < 0.005) return
  let u = l ? 0.59 * f + 0.18 * m : y * c
  return (
    (position2.y = Math.max(position2.y, seat + (l ? 0.97 : front ? 0.3 : 0.21) * m * (1 - t))),
    (position2.x += side * (0.16 * c + 0.135 * m) * (1 - t)),
    (position2.z += (u - (l ? 0.22 : 0.11) * m) * (1 - t)),
    {
      angle: (l ? 0.87 : 0.54) * m - 0.16 * f,
      weight,
      yaw: side * 0.14 * c,
    }
  )
}
var it = () => new Vector3(),
  ur = new Vector3(0, 1, 0),
  bc = new Vector3(1, 0, 0),
  hr = new Vector3(1, 1, 1)

export { ir, lr, pr, fr, dr, it, ur, bc, hr }
