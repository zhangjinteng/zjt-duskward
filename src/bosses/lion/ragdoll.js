/** @import { BodyParts, FloorHit } from './contracts.ts' */
/** @import { Position } from '../../../types/index.ts' */
/** @typedef {Physics.Body & {center:Physics.Vec3;part:keyof BodyParts}} JointBody */
// 战败布娃娃的骨骼和刚体连接。
/** @import * as Physics from 'cannon-es' */
import { sinAngle, cosAngle, clamp, lengthXZ } from '../../combat/unit.js'
import { PhysicsQuaternion } from './physics-math.js'
import { mt, H, ConeTwistConstraint } from './physics-body.js'
import { sn, on } from './physics-constraints.js'
import { PhysicsWorld, j, xt, Ft, cn, axisRotation, collisionFilterGroup, Lt, Xt, he, physicsSubstep, LimitedHinge } from './physics-world.js'

function createRagdollParts(/** @type {Physics.World} */ s, /** @type {Physics.Vec3} */ t, /** @type {number} */ n) {
  let e = /** @type {Record<keyof BodyParts,JointBody>} */ ({})
  /** @param {number} [angle] @param {number} [twistAngle] */
  function i(/** @type {keyof BodyParts} */ part, /** @type {JointBody|null} */ l, /** @type {Physics.Vec3|null} */ h, /** @type {Physics.Vec3} */ center, /** @type {number} */ mass, /** @type {Physics.Shape} */ shape, /** @type {number} */ collisionFilterGroup2, /** @type {Physics.Quaternion} */ g, angle, twistAngle) {
    let v = l ? l.pointToWorldFrame(/** @type {Physics.Vec3} */ (h).vsub(l.center)) : t,
      quaternion = l ? l.quaternion.mult(g) : g,
      M = /** @type {JointBody} */ (new H({
        mass,
        quaternion,
        shape,
        position: v.vadd(quaternion.vmult(center)),
        angularDamping: 0.995,
        linearDamping: 0.022,
        collisionFilterGroup: collisionFilterGroup2,
        collisionFilterMask: collisionFilterGroup | (collisionFilterGroup2 === Lt ? Xt | he : collisionFilterGroup2 === Xt ? Lt | he : Lt | Xt),
      }))
    if (((M.center = center), (M.part = part), (e[part] = M), s.addBody(M), l)) {
      let z = {
          pivotA: /** @type {Physics.Vec3} */ (h).vsub(l.center),
          pivotB: center.negate(),
          collideConnected: !1,
        },
        A =
          twistAngle === void 0
            ? new LimitedHinge(l, M, z, /** @type {number} */ (angle))
            : new ConeTwistConstraint(l, M, {
                ...z,
                axisA: Ft,
                axisB: Ft,
                angle,
                twistAngle,
              })
      for (let equation of A.equations) equation.setSpookParams(2e6, 3, physicsSubstep)
      s.addConstraint(A)
    }
    return M
  }
  let o = i('waist', null, null, j(), 9, new mt(j(0.147, 0.093, 0.115)), Lt, axisRotation(Ft, n)),
    r = i(
      'pelvis',
      o,
      j(0, -0.189, 0.014),
      j(0, 0.027, 0),
      12,
      new mt(j(0.162, 0.104, 0.124)),
      Lt,
      axisRotation(xt, 0.1),
      0.4,
      0.47,
    ),
    a = i(
      'chest',
      o,
      j(0, 0.036, -0.004),
      j(0, 0.112, 0),
      18,
      new mt(j(0.181, 0.135, 0.131)),
      Lt,
      axisRotation(xt, -0.12),
      0.39,
      0.41,
    )
  i('neck', a, j(0, 0.23, -0.024), j(0, 0.168, 0.04), 5.1, new sn(0.143), Lt, axisRotation(xt, 0.15), 0.63, 0.74)
  for (let c of [1, -1]) {
    let l = c === 1 ? 'left' : 'right',
      h = i(
        /** @type {keyof BodyParts} */ (l + 'Thigh'),
        r,
        j(0.099 * c, -0.049, 0),
        j(0.016 * c, -0.214, -0.003),
        7.7,
        new mt(j(0.083, 0.212, 0.087)),
        he,
        axisRotation(xt, -0.46 + 0.22 * c),
        1.24,
        0.68,
      ),
      d = i(
        /** @type {keyof BodyParts} */ (l + 'Shin'),
        h,
        j(0.032 * c, -0.434, -0.007),
        j(0.019 * c, -0.213, -0.018),
        3.6,
        new mt(j(0.064, 0.211, 0.072)),
        he,
        axisRotation(xt, 0.87 - 0.24 * c),
        1.21,
      )
    i(
      /** @type {keyof BodyParts} */ (l + 'Foot'),
      d,
      j(0.038 * c, -0.427, -0.035),
      j(0.01 * c, -0.055, 0.078),
      1.42,
      new mt(j(0.081, 0.074, 0.142)),
      he,
      axisRotation(xt, 0.12),
      0.56,
      0.32,
    )
    let u = i(
        /** @type {keyof BodyParts} */ (l + 'Arm'),
        a,
        j(0.175 * c, 0.167, -0.031),
        j(0.077 * c, -0.105, -0.011),
        2.54,
        new mt(j(0.073, 0.144, 0.067)),
        Xt,
        axisRotation(cn, 0.14 * c),
        1.7,
        1.2,
      ),
      f = i(
        /** @type {keyof BodyParts} */ (l + 'Forearm'),
        u,
        j(0.154 * c, -0.21, -0.021),
        j(0.075 * c, -0.092, 0.031),
        1.65,
        new mt(j(0.069, 0.121, 0.062)),
        Xt,
        axisRotation(xt, -0.78 + 0.31 * c),
        -1.23,
      )
    i(
      /** @type {keyof BodyParts} */ (l + 'Hand'),
      f,
      j(0.15 * c, -0.185, 0.061),
      j(0.064 * c, -0.084, 0.05),
      0.98,
      new mt(j(0.09, 0.1, 0.08)),
      Xt,
      axisRotation(xt, 0.1),
      0.69,
      0.43,
    )
  }
  return /** @type {BodyParts} */ (e)
}
function addBoundaryPlane(/** @type {Physics.World} */ s, /** @type {Physics.Vec3} */ t, /** @type {Physics.Vec3} */ position2) {
  let e = new H({
    shape: new on(),
    collisionFilterGroup,
    collisionFilterMask: Lt | Xt | he,
    position: position2,
    quaternion: new PhysicsQuaternion().setFromVectors(cn, t),
  })
  return (s.addBody(e), e)
}
/** 拖拽释放后按不超过 1/240 秒的子步推进，同一帧只报告最强的地面接触。
 * @param {import('./contracts.ts').FallState} s
 * @param {{ radius: number }} arena
 * @returns {import('./contracts.ts').Ragdoll} */
function createRagdoll(s, { radius }) {
  let n = new PhysicsWorld({
    gravity: j(0, -9.81, 0),
  })
  ;((/** @type {Physics.GSSolver} */ (n.solver).iterations = 20),
    (/** @type {Physics.GSSolver} */ (n.solver).tolerance = 1e-4),
    Object.assign(n.defaultContactMaterial, {
      friction: 0.43,
      restitution: 0.068,
      contactEquationRelaxation: 3,
      contactEquationStiffness: 5e6,
    }))
  let e = addBoundaryPlane(n, Ft, j()),
    parts = createRagdollParts(n, j(s.point.x, s.point.y, s.point.z), s.initialYaw + Math.PI),
    o = Object.values(parts),
    r = new H({
      type: H.KINEMATIC,
      position: parts.waist.position,
      quaternion: parts.waist.quaternion,
      collisionFilterMask: 0,
    })
  n.addBody(r)
  let a = new ConeTwistConstraint(r, parts.waist, {
    axisA: Ft,
    axisB: Ft,
    angle: 0.54,
    twistAngle: 0.57,
    maxForce: 21e3,
  })
  for (let equation of a.equations) equation.setSpookParams(3e6, 2, physicsSubstep)
  n.addConstraint(a)
  let c = !0,
    l = addBoundaryPlane(n, j(0, 0, -1), j(0, 0, radius)),
    h = j(),
    d = j(),
    u = j(),
    f = j(),
    m = j(),
    g = j(),
    rotation = new PhysicsQuaternion(),
    rotation2 = new PhysicsQuaternion(),
    mass = o.reduce((x, C) => x + C.mass, 0),
    /** @type {FloorHit|null} */
    b,
    M = !1
  e.addEventListener('collide', /** @param {{body:JointBody; contact:Physics.ContactEquation}} collision */ ({ body, contact }) => {
    if (c) return
    let B = Math.abs(contact.getImpactVelocityAlongNormal()),
      force = B * Math.sqrt(body.mass),
      major = body.mass >= 5.1
    if (B < 0.85 || force < 1.95 || (b && (!M && b.major !== major ? !major : b.force >= force))) return
    let position2 = contact.bi === body ? contact.ri : contact.rj
    b = /** @type {FloorHit} */ ({
      speed: B,
      force,
      major,
      part: body.part,
      x: body.position.x + position2.x,
      y: 0,
      z: body.position.z + position2.z,
    })
  })
  function z() {
    ;((c = !1), n.removeConstraint(a), n.removeBody(r), f.setZero(), m.setZero())
    for (let B of o)
      (f.addScaledVector(B.mass / mass, B.velocity, f), m.addScaledVector(B.mass / mass, B.position, m))
    let x = sinAngle(s.yaw),
      C = cosAngle(s.yaw)
    ;(d.set(s.velocity * x, s.lift, s.velocity * C), g.set(C * 3.25, s.side * 1.17, -x * 3.25))
    for (let B of o)
      (B.velocity.vsub(f, B.velocity),
        B.velocity.scale(0.5, B.velocity),
        B.position.vsub(m, u),
        g.cross(u, u),
        B.velocity.vadd(u, B.velocity),
        B.velocity.vadd(d, B.velocity),
        B.angularVelocity.scale(0.54, B.angularVelocity),
        B.angularVelocity.vadd(g, B.angularVelocity))
  }
  /** @param {Position|null} [C] @returns {FloorHit|null} */
  function A(/** @type {number} */ x, C) {
    if (((b = null), !C && c && z(), c)) {
      let S = s.initialYaw + s.spin * clamp(s.age / s.release) + Math.PI + 0.32 * s.shake
      ;(rotation.setFromAxisAngle(Ft, S),
        rotation2.setFromAxisAngle(cn, 0.79 * s.shake),
        rotation.mult(rotation2, r.quaternion),
        d.copy(/** @type {Physics.Vec3} */ (C)),
        d.vsub(r.position, r.velocity),
        r.velocity.scale(1 / x, r.velocity))
    }
    let B = Math.ceil(x / physicsSubstep)
    for (let index = 0; index < B; index++) {
      let { x: k, z: P } = parts.waist.position,
        distance = lengthXZ(k, P)
      distance > radius - 2 &&
        (h.set(-k / distance, 0, -P / distance),
        h.scale(-radius, l.position),
        l.quaternion.setFromVectors(cn, h),
        (l.aabbNeedsUpdate = !0))
      for (let F of o) {
        let angularVelocity = F.angularVelocity,
          I = angularVelocity.length(),
          W = F.mass > 4 ? 15 : 23
        I > W && angularVelocity.scale(W / I, angularVelocity)
      }
      n.step(x / B)
    }
    if (!c && !M && !/** @type {FloorHit|null} */ (b)?.major && parts.waist.position.y < 0.44) {
      let S = n.contacts.find((contact) => (contact.bi === e && contact.bj.mass >= 5.1) || (contact.bj === e && contact.bi.mass >= 5.1))
      if (S) {
        let k = /** @type {JointBody} */ (S.bi === e ? S.bj : S.bi)
        b = /** @type {FloorHit} */ ({
          speed: 0,
          force: 0,
          major: !0,
          part: k.part,
          x: k.position.x,
          y: 0,
          z: k.position.z,
        })
      }
    }
    return (b?.major && (M = !0), b && (b.weight = clamp(b.force / 18, 0.18, 1.25)), b)
  }
  return {
    parts,
    mass,
    step: A,
  }
}

export { createRagdoll }
