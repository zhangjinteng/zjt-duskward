/** @import * as E from './contracts.ts' */
// 狮子姿势、出招数据和动作采样。
/** @import * as THREE from 'three' */
import { c as ra } from '../../animation/lion.js'
import { Hc as Quaternion, Ic as Vector3, Rc as Euler, Zc as BufferAttribute, fd as BufferGeometry } from '../../vendor/three-webgl.js'
import { clamp, lerp, distanceBetween, angleDelta, smoothStep } from '../../animation/idle.ts'
import { createBodyRig } from './sky-and-body.js'

var xo = new Vector3(0, 1, 0),
  Ra = Math.PI * 0.5
function on(/** @type {number} */ n, /** @type {number} */ to2, /** @type {number} */ fraction) {
  return lerp(Math.min(n, to2), to2, fraction)
}
function Ba() {
  let n = createBodyRig(),
    { waist, pelvis, chest, neck } = n,
    vector3 = new Vector3(),
    quaternion4 = new Quaternion(),
    i = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    /** @type {E.HeroBody} */
    l,
    /** @type {E.Grab|null} */
    h,
    /** @type {THREE.Vector3} */
    d,
    /** @type {number|undefined} */ g,
    /** @type {number} */ m,
    /** @type {number} */ c
  function f(/** @type {E.Frame} */ u, /** @type {{grip:THREE.Vector3}} */ w) {
    ;((l = u.player), h !== u.grab && ((g = void 0), (c = 0)), (h = u.grab), (d = w.grip))
  }
  function y(/** @type {E.HeroBody} */ u, /** @type {E.Posture} */ w, /** @type {number} */ b) {
    ;(quaternion4.copy(/** @type {E.Grab} */ (h).ragdoll.parts.waist.quaternion).normalize(),
      g === void 0 &&
        (vector3.copy(xo).applyQuaternion(quaternion4),
        (g = Math.hypot(vector3.x, vector3.z) > 0.14 ? Math.atan2(vector3.x, vector3.z) : u.yaw),
        (m = angleDelta(g, u.yaw))),
      (m += angleDelta(g + m, u.yaw)))
    let fraction = smoothStep(b / 0.305),
      fraction2 = smoothStep((b - 0.225) / 0.335),
      fraction3 = smoothStep((b - 0.5) / 0.48),
      z = fraction2 * (1 - fraction3),
      P = g + m * smoothStep((b - 0.31) / 0.61),
      V = Ra - 0.645 * fraction2 - (Ra - 0.645) * fraction3,
      M = -u.y,
      fraction4 = smoothStep(b / 0.16),
      F = smoothStep(b / 0.43),
      A = smoothStep(b / 0.37),
      C = (b - c) * 11
    ;((c = b),
      i.setFromEuler(euler2.set(V, P, 0)),
      quaternion4.slerp(i, fraction),
      waist.align(quaternion4.premultiply(i.setFromAxisAngle(xo, -u.yaw))),
      (waist.position.y = lerp(waist.position.y, M + 0.273 + 0.216 * fraction2 + 0.702 * fraction3, fraction) + 0.21 * fraction * (1 - fraction)),
      pelvis.bend(waist, -0.29 * z, -/** @type {E.Grab} */ (h).side * 0.16 * z, 0, F),
      chest.bend(waist, 0.125 * z, /** @type {E.Grab} */ (h).side * 0.18 * z, 0.08 * /** @type {E.Grab} */ (h).side * z, A),
      neck.bend(chest, -0.49 * (1 - fraction3), 0, 0, A))
    for (let { leg, arm, sign, side, toe, tip } of n.limbs) {
      let G = sign * /** @type {E.Grab} */ (h).side,
        Y = smoothStep((b - 0.41 + 0.07 * G) / 0.33),
        O = on(leg.middle.position.y, M + 0.087, fraction4),
        X = on(leg.end.position.y, M + 0.125, fraction4),
        Q = on(arm.middle.position.y, M + 0.087, fraction4),
        J = on(arm.end.position.y, M + 0.14, fraction4),
        angle = 0.135 + 0.81 * z + 0.26 * z * G,
        angle2 = 0.29 + 0.86 * z - 0.12 * z * G
      ;(leg.upper.set(sign * (0.18 + 0.25 * z), -Math.cos(angle), Math.sin(angle)),
        leg.lower.set(sign * 0.12, -Math.cos(angle2), -Math.sin(angle2)),
        leg.guide.set(sign * 0.6, -0.19, 1).applyAxisAngle(xo, P - u.yaw),
        leg.plant.set(0.205 * sign, M + 0.125, 0.155 * G - 0.066).applyAxisAngle(xo, angleDelta(u.yaw, P) * 0.5),
        leg.reach(pelvis, O, X, Y, F, smoothStep(b / 0.28)),
        leg.end.aim(pelvis, toe, leg.lower.set(sign * 0.16, -0.67, 0.73), F),
        leg.top.limit(pelvis, leg.middle.pivot, O, C),
        leg.middle.limit(leg.top, leg.end.pivot, X, C),
        leg.end.limit(leg.middle, toe, M + 0.074 - 0.25 * (1 - fraction4), C))
      let K = smoothStep((b - 0.08) / 0.27) * (1 - smoothStep((b - 0.505 + 0.037 * G) / 0.26))
      ;(arm.upper.set(sign * (0.57 - 0.27 * fraction3), -0.56 - 0.35 * fraction3, 0.14 - 0.28 * fraction3),
        arm.lower.set(sign * (0.11 - 0.36 * K), -0.14 - 0.59 * fraction3, 0.95 - 0.36 * fraction3),
        arm.guide.set(sign * 0.85, -0.18, -0.45).applyAxisAngle(xo, P - u.yaw),
        arm.plant.set(0.292 * sign, M + 0.154, 0.295 + 0.05 * G).applyAxisAngle(xo, g - u.yaw),
        arm.reach(chest, Q, J, K, A, smoothStep(b / 0.21)),
        arm.end.bend(arm.middle, -0.31 * K, 0.16 * sign, 0, A))
      let oe = C * 1.32
      ;(arm.top.limit(chest, arm.middle.pivot, Q, oe),
        arm.middle.limit(arm.top, arm.end.pivot, J, oe),
        arm.end.limit(arm.middle, tip.fromArray(w.hands[side].tip), M + 0.102 - 0.6 * (1 - fraction4), C))
    }
  }
  function v(/** @type {E.HeroBody} */ u, /** @type {Float32Array} */ w, /** @type {E.Posture} */ b) {
    if (!h?.ragdoll || u !== l) return
    let { parts } = h.ragdoll,
      T = h.phase === 'hold',
      S = h.fatal ? 0 : (h.getUp ?? 0),
      z = T ? h.grip : 1 - smoothStep((S - 0.705) / 0.295)
    if (z !== 0)
      return (
        (S <= 0 || S < c) && (c = 0),
        n.read(u, T && d ? d : parts.waist.position, parts, !c),
        S > 0 && y(u, b, S),
        n.write(w, b, z)
      )
  }
  return {
    pose: v,
    update: f,
  }
}
var Ht = (/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o)))
function oc(/** @type {E.Limb} */ n, /** @type {E.Fold} */ e) {
  let [o, t, r, a, s] = n.parts,
    i = r.rest.distanceTo(a.rest),
    p = o.rest.distanceTo(t.rest) + t.rest.distanceTo(r.rest),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    quaternion4 = new Quaternion(),
    g = Math.sign(o.rest.x),
    m = [o, t, r].map((link, index) => {
      let part = n.parts[index + 1]
      return {
        link,
        next: part,
        bind: new Vector3().subVectors(part.rest, link.rest).normalize(),
      }
    })
  return (/** @type {number} */ c) => {
    let f = o.position.y - a.position.y,
      to2 = c * smoothStep((f - 0.62) / 0.48) * (1 - smoothStep((s.position.y - 0.06) / 0.32))
    if (to2 <= 0) return
    let angle =
      0.15 + 1.04 * smoothStep((1.43 - f) / 0.66) + clamp((o.position.z - a.position.z) * 0.2, -0.25, 0.16)
    ;(vector3
      .set(-0.055 * g, Math.cos(angle), -Math.sin(angle))
      .normalize()
      .multiplyScalar(i)
      .add(a.position),
      vector32.subVectors(o.position, a.position))
    let w = vector32.length()
    if (w + i > p) {
      vector32.divideScalar(w)
      let b = (i ** 2 + w ** 2 - p ** 2) / (2 * w)
      vector3.sub(a.position)
      let x = vector3.dot(vector32)
      ;(x < b &&
        (vector3.addScaledVector(vector32, -x).setLength(Math.sqrt(Math.max(0, i ** 2 - b ** 2))),
        vector3.addScaledVector(vector32, Math.min(i, b))),
        vector3.add(a.position))
    }
    ;(r.position.lerp(vector3, to2), e(n, to2))
    for (let { link, next, bind } of m)
      (vector32.subVectors(next.position, link.position).normalize(),
        quaternion4.setFromUnitVectors(bind, vector32).multiply(link.base),
        link.orientation.slerp(quaternion4, to2))
  }
}
function Ga(/** @type {E.Joint[]} */ n, /** @type {E.Limb[]} */ e, /** @type {E.Fold} */ o) {
  let t = e.filter((i) => !i.front).map((i) => oc(i, o)),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    quaternion4 = new Quaternion()
  function s(/** @type {number} */ from, /** @type {number} */ to2, /** @type {number} */ l, /** @type {number} */ h, /** @type {number} */ d, /** @type {number} */ g) {
    for (let index = 0; index < 6; index++) {
      let c = n[index],
        f = Math.min(index / 3, 1),
        y = index < 4 ? f : index === 4 ? 1.14 : 1.34
      ;((c.position.y += lerp(from, to2, f)), (c.position.z += y * d), (c.position.x += y * g))
      let v = l * (index < 4 ? f : 0.46)
      ;(quaternion4.setFromEuler(euler2.set((from - to2) * 0.45, h * f, v)), c.orientation.premultiply(quaternion4))
    }
    for (let m of e) {
      let [c, f] = m.parts,
        y = m.front ? to2 + l * c.rest.x : from,
        v = m.front ? d - h * c.rest.x : 0
      ;((c.position.y += y),
        (c.position.z += v),
        m.front &&
          ((c.position.x += g),
          (f.position.y += y * 0.39),
          (f.position.z += v * 0.53),
          (f.position.x += g * 0.56)))
    }
  }
  return (/** @type {E.Frame|undefined} */ i, /** @type {number} */ p) => {
    if ((!i?.hunt && !i?.profile) || i.phase !== 'fight') return
    let { attack, hunt, grab } = i,
      g = attack ?? hunt?.last,
      m = 1 - (grab?.grip ?? 0)
    if (
      g?.hunting &&
      !g.retaliation &&
      !i.boss.recovery?.interrupted &&
      m > 0 &&
      (attack || hunt.sinceStrike < 0.45)
    ) {
      let c = attack ? attack.elapsed - attack.wind : hunt.sinceStrike + g.active,
        side = g.side
      if (g.kind === 'pounce') {
        let y = Ht(c + g.airTime, -g.lockAt, -0.13, 0.056),
          v = Ht(c + g.airTime, -0.12, 0.047, 0.21),
          u = Ht(c, -0.036, 0.086, 0.26),
          w = Ht(c, 0.078, 0.216, 0.45)
        s(
          -0.153 * y - 0.137 * w,
          -0.11 * y + 0.1 * v - 0.185 * u,
          -side * 0.09 * u,
          0,
          0.128 * v - 0.098 * u,
          side * 0.067 * u,
        )
      } else if (g.kind === 'swipe') {
        let y = Ht(c, -g.wind, -0.2, 0.06),
          v = Ht(c, -0.11, 0.17, 0.427) * (g.damaged ? 1 - 0.45 * smoothStep(c / 0.16) : 1)
        s(
          -0.077 * y,
          -0.122 * y - 0.087 * v,
          side * (0.193 * y - 0.146 * v),
          side * (0.205 * y - 0.299 * v),
          -0.096 * y + 0.13 * v,
          -side * (0.149 * y + 0.07 * v),
        )
      } else if (g.kind === 'rush' || g.kind === 'bite') {
        let y = g.kind === 'rush',
          v = m * Ht(c, -g.wind, y ? -0.083 : -0.21, y ? 0.32 : -0.04),
          u = m * Ht(c, -0.15, 0.013, 0.23)
        s(
          -0.115 * v,
          -0.143 * v,
          -side * (y ? 0.173 : 0.064) * v,
          -side * 0.1 * v,
          -0.145 * v + 0.114 * u,
          side * 0.075 * v,
        )
      }
    }
    for (let c of t) c(m * (1 - p))
  }
}
var set2 = new Set(['paws', 'hunt']),
  set3 = new Set(['mane', 'orb', 'gate', 'eclipse']),
  nn = (/** @type {E.AttackFamily} */ n) => !!n.hunting || set2.has(/** @type {string} */ (n.family)),
  Ea = (/** @type {E.AttackFamily} */ n) => !n.hunting && (n.family === 'tail' || set3.has(/** @type {string} */ (n.family))),
  In = (/** @type {E.AttackFamily} */ n) => n.family === 'paws' || n.key === 'hunt-swipe' || n.key === 'hunt-bite',
  Oa = (/** @type {E.AttackFamily} */ n) => set3.has(/** @type {string} */ (n.family)) || n.key === 'fault-line'
var sn = new Vector3(0, 1, 0)
function Wn(/** @type {E.Joint} */ n, /** @type {E.Joint} */ e, /** @type {E.Joint} */ o) {
  let vector3 = new Vector3(),
    vector32 = new Vector3(),
    quaternion4 = new Quaternion(),
    s = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    /** @type {E.Boss|null} */
    p,
    /** @type {number} */ l,
    /** @type {number} */ h,
    /** @type {number} */ d
  function g() {
    p = null
  }
  function m(/** @type {E.Joint} */ f, /** @type {number} */ y, /** @type {number} */ v, /** @type {number} */ u) {
    vector3.set(1, 0, 0).applyQuaternion(f.orientation)
    let fraction = clamp(angleDelta(Math.atan2(vector3.x, vector3.z), y) * v, -u, u)
    return (f.orientation.premultiply(quaternion4.setFromAxisAngle(sn, fraction)), fraction)
  }
  /** @param {number|null} [u] */
  function c(/** @type {number} */ f, /** @type {E.Frame} */ y, /** @type {number} */ v, u = null) {
    let { boss, player, attack } = y
    vector3.set(1, 0, 0).applyQuaternion(o.orientation)
    let angle = Math.atan2(vector3.x, vector3.z),
      S = -Math.asin(clamp(vector3.y, -1, 1))
    ;(p !== boss && ((p = boss), (l = boss.yaw), (h = clamp(angle, -0.92, 0.92)), (d = clamp(S, -0.35, 0.48))),
      (h -= angleDelta(l, boss.yaw)),
      (l = boss.yaw))
    let z = player.x - boss.x,
      P = player.z - boss.z,
      V = z * Math.cos(boss.yaw) - P * Math.sin(boss.yaw),
      M = z * Math.sin(boss.yaw) + P * Math.cos(boss.yaw),
      k = V - o.position.x,
      F = M - o.position.z,
      C =
        M < 0 && Math.abs(V) < -0.32 * M
          ? Math.sign(boss.gait.turning || h || V || 1) * 1.21
          : Math.atan2(k, Math.max(0.14, F)),
      j = u === null ? 1.23 - 0.27 * v : 0.91,
      fraction = clamp(C, -j, j),
      I = boss.y + o.position.y + 0.17 - player.y - 1.23,
      magnitude = Math.hypot(k, F),
      angle2 = Math.atan2(I, u === null ? Math.max(0.72, magnitude - 0.26) : magnitude + 0.55),
      R = 1 - Math.exp(-f * 23)
    ;((h += clamp((fraction - h) * R, -9.7 * f, 9.7 * f)),
      (d += clamp((clamp(angle2, -0.96, 0.7) - d) * R, -5.4 * f, 5.4 * f)))
    let G = attack ? attack.elapsed - attack.wind : 1,
      X =
        (1 -
          (attack && ((nn(attack) && attack.key !== 'burrow') || attack.key === 'sun-dog')
            ? smoothStep((G + 0.215) / 0.152) * (1 - smoothStep((G - 0.097) / 0.26))
            : 0) *
            (attack?.kind === 'bite' ? 0.97 : 0.58)) *
        (1 - (y.grab?.grip ?? 0)),
      Q = u ?? X * (attack?.flight ? 0.71 : 0.94),
      J = u === null ? m(n, 0.22 * h, Q * 0.68, 0.192) : 0,
      Z = m(e, 0.55 * h, Q * 0.88, 0.43)
    ;(vector32.copy(e.position),
      e.position
        .sub(n.position)
        .applyAxisAngle(sn, J * 0.76)
        .add(n.position),
      o.position
        .sub(vector32)
        .applyAxisAngle(sn, Z * (u === null ? 0.67 : 0.17))
        .add(e.position))
    let B = clamp(angleDelta(angle, h), -1.63, 1.63) * Q,
      K = clamp(d - S, -1.11, 0.67) * Q * 0.94
    ;(vector3.set(1, 0, 0).applyAxisAngle(sn, h * 0.55),
      e.orientation.premultiply(quaternion4.setFromAxisAngle(vector3, 0.31 * d * Q)),
      s.setFromEuler(euler2.set(S, angle, 0)).invert(),
      quaternion4.setFromEuler(euler2.set(S + K, angle + B, 0)).multiply(s),
      o.orientation.premultiply(quaternion4))
  }
  return {
    reset: g,
    update: c,
  }
}
var set4 = new Set(['break', 'stagger', 'countered', 'defeat', 'tumble', 'roar', 'lock12', 'lock04']),
  /** @type {Record<string,number>} */
  Ya = {
    bite: 0.68,
    pounce: 0.49,
    rush: 0.34,
    swipe: 0.41,
  }
/** @returns {n is E.Frame & {boss:{reaction:E.Reaction}}} */
function an(/** @type {E.Frame|undefined} */ n) {
  return !n?.boss.reaction?.broken || n.attack?.retaliation
    ? !1
    : !(n.hunt?.provoked && n.hunt.mode === 'chase' && !n.boss.recovery)
}
/** @returns {n is E.Frame & {phase:'fight'}} */
function rn(/** @type {E.Frame|undefined} */ n) {
  let boss = /** @type {E.Boss} */ (n?.boss)
  return (
    n?.phase === 'fight' &&
    (n.hunt || n.integrated) &&
    !an(n) &&
    !boss.recovery?.interrupted &&
    !set4.has(boss.motion)
  )
}
function qn(/** @type {E.Frame} */ n) {
  let { boss, attack, predator, player } = n,
    fraction = smoothStep((boss.speed - 1.7) / 6.4),
    s = 1 - smoothStep((distanceBetween(boss, player) - 3.5) / 5.7),
    i = attack
      ? smoothStep(attack.elapsed / (attack.retaliation ? 0.095 : 0.18)) *
        (1 - smoothStep((attack.elapsed - attack.wind - 0.04) / 0.27))
      : 0
  return Math.max(0.18 + 0.2 * s + 0.32 * fraction + 0.1 * predator.effort, i, n.grab?.grip ?? 0)
}
function Xa(/** @type {THREE.Object3D} */ n, /** @type {E.Frame} */ e, /** @type {number} */ o, /** @type {number} */ t) {
  let attack = /** @type {E.Attack} */ (e.attack),
    a = Ya[/** @type {string} */ (attack?.kind)],
    s = 0.077 + o * (0.21 + 0.045 * t),
    i = Math.max(n.rotation.x, s)
  if (!a) {
    n.rotation.x = i
    return
  }
  let { elapsed, wind } = attack,
    h = wind - elapsed,
    d = attack.kind === 'bite',
    g = attack.retaliation ? 0.077 : 0.093,
    fraction = d ? smoothStep((g - h) / (g - 0.005)) : smoothStep((0.055 - h) / 0.16),
    fraction2 = smoothStep(elapsed / (wind * (attack.retaliation ? 0.29 : 0.48))),
    to2 = d ? 0 : 0.09,
    to3 = 0.077 + lerp((a + (attack.retaliation ? 0.12 : 0)) * fraction2, to2, fraction),
    fraction3 = smoothStep(elapsed / (attack.retaliation ? 0.08 : 0.13)) * (1 - smoothStep((-h - 0.12) / 0.19))
  n.rotation.x = lerp(i, to3, fraction3)
}
function ac(/** @type {THREE.BufferGeometry} */ geometry, /** @type {THREE.BufferAttribute} */ e) {
  let bufferGeometry = new BufferGeometry(),
    t = geometry.attributes.position.clone()
  ;(bufferGeometry.setIndex(geometry.index), bufferGeometry.setAttribute('position', t), bufferGeometry.computeVertexNormals())
  let r = bufferGeometry.attributes.normal.clone()
  for (let index = 0; index < t.count; index++)
    t.setXYZ(index, t.getX(index) + e.getX(index), t.getY(index) + e.getY(index), t.getZ(index) + e.getZ(index))
  bufferGeometry.computeVertexNormals()
  let normal = bufferGeometry.attributes.normal
  for (let index2 = 0; index2 < normal.array.length; index2++) normal.array[index2] -= r.array[index2]
  return normal
}
function Un(/** @type {THREE.BufferAttribute|THREE.InterleavedBufferAttribute} */ n, /** @type {number} */ e) {
  return n.getX(e) < 0.0725 && n.getY(e) > 0.673 && n.getY(e) < 0.856
}
function rc(/** @type {E.Fur} */ n, /** @type {THREE.Bone} */ e) {
  let o = n.skeleton.bones.indexOf(e),
    { geometry } = n,
    { position: position2, skinIndex, uv: s } = geometry.attributes,
    bufferAttribute = new BufferAttribute(new Float32Array(position2.count * 3), 3)
  bufferAttribute.name = 'Snarl'
  for (let index = 0; index < position2.count; index++) {
    if (skinIndex.getX(index) !== o || Un(s, index)) continue
    let l = position2.getX(index),
      h = position2.getY(index),
      d = position2.getZ(index),
      g = smoothStep((l - 86) / 8) * (1 - smoothStep((Math.abs(h) - 8) / 6)),
      c =
        smoothStep((d - 84) / 4) *
        (1 - smoothStep((d - 92) / 8)) *
        g *
        (0.3 + 0.7 * smoothStep(Math.abs(h) / 5))
    bufferAttribute.setXYZ(index, -1.12 * c, h * 0.073 * c, 2.35 * c)
  }
  return (
    (geometry.morphTargetsRelative = !0),
    (geometry.morphAttributes.position = [bufferAttribute]),
    (geometry.morphAttributes.normal = [ac(geometry, bufferAttribute)]),
    n.updateMorphTargets(),
    /** @type {number[]} */ (n.morphTargetInfluences)
  )
}
function Na(/** @type {E.Joint[]} */ n, /** @type {E.Fur} */ e) {
  let [, , , o, t, r, a] = n,
    s = rc(e, r.joint),
    i = r.base.clone().invert(),
    p = i.clone().multiply(a.base),
    l = new Vector3(1, 0, 0).applyQuaternion(i),
    h = a.control.rotation.x,
    d = Wn(o, t, r),
    g = Wn(o, t, r),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    quaternion4 = new Quaternion(),
    /** @type {E.Snarl|null} */
    f,
    /** @type {number} */ y,
    from = 0,
    from2 = 0
  function w(/** @type {number} */ P) {
    s[0] = from * (1 - P)
  }
  function b() {
    ;(d.reset(), (f = null), (from = from2 = 0), w(1))
  }
  function x() {
    ;(b(), g.reset())
  }
  function T(/** @type {E.Snarl} */ P, /** @type {number} */ V) {
    let { side, kind, damaged, wind } = P
    if (V >= 0.38) return
    let C = smoothStep((V + wind) / 0.13) * (1 - smoothStep((V + 0.18) / 0.145)),
      j = smoothStep((V + 0.14) / 0.115) * (1 - smoothStep((V - 0.025) / 0.13)),
      W = smoothStep((V + 0.053) / 0.148) * (1 - smoothStep((V - 0.164) / 0.216)),
      I = kind === 'bite'
    I && damaged && f !== P && ((f = P), (y = V))
    let _ = f === P ? smoothStep((V - y - 0.014) / 0.103) * (1 - smoothStep((V - 0.15) / 0.23)) : 0,
      L = side * (I ? 0.185 * C - 0.26 * _ : -0.14 * C + 0.12 * W),
      R = side * (I ? 0.112 * C - 0.24 * _ : -0.046 * C + 0.215 * W),
      G = I ? -0.049 * C + 0.067 * j - 0.127 * _ : -0.061 * W
    ;(quaternion4.setFromEuler(euler2.set(0.48 * G, 0.51 * R, 0.5 * L)),
      t.position.sub(o.position).applyQuaternion(quaternion4).add(o.position),
      t.orientation.premultiply(quaternion4),
      r.position.sub(o.position).applyQuaternion(quaternion4).add(o.position),
      quaternion4.setFromEuler(euler2.set(G, R, L)),
      r.orientation.premultiply(quaternion4),
      I &&
        ((r.position.z += 0.075 * j - 0.095 * _),
        (r.position.x -= side * 0.085 * _),
        (t.position.z += 0.038 * j - 0.047 * _)))
  }
  function S(/** @type {number} */ P, /** @type {E.Frame} */ V) {
    if (V.phase !== 'fight' || !an(V) || V.grab) return
    let { age, duration } = /** @type {E.Reaction} */ (V.boss.reaction),
      F = smoothStep((age - 0.27) / 0.21) * smoothStep((duration - age - 0.08) / 0.29)
    F > 0 ? g.update(P, V, 0, F * 0.78) : g.reset()
  }
  function z(/** @type {number} */ P, /** @type {E.Frame|undefined} */ V, /** @type {number} */ M) {
    if (!rn(V)) {
      b()
      return
    }
    g.reset()
    let { attack } = V,
      to2 = qn(V)
    if (
      ((from = lerp(from, to2, 1 - Math.exp(-P * (to2 > from ? 21 : 9)))),
      w(0),
      attack && !Ya[/** @type {string} */ (attack.kind)] && !attack.running && !attack.coursing)
    ) {
      ;((from2 = 0), d.update(P, V, M))
      return
    }
    let fraction = clamp(a.control.rotation.x - h, 0, attack?.retaliation ? 0.81 : 0.7)
    ;(quaternion4.setFromAxisAngle(l, fraction).multiply(p),
      a.orientation.copy(quaternion4),
      (from2 = lerp(from2, M * (0.6 + 0.4 * to2), 1 - Math.exp(-P * 17))),
      from2 > 0.001 &&
        ((o.position.y -= 0.047 * from2),
        (o.position.z += 0.03 * from2),
        o.orientation.premultiply(quaternion4.setFromEuler(euler2.set(0.03 * from2, 0, 0))),
        (t.position.y -= 0.118 * from2),
        (t.position.z += 0.08 * from2),
        t.orientation.premultiply(quaternion4.setFromEuler(euler2.set(0.059 * from2, 0, 0))),
        (r.position.y -= 0.205 * from2),
        (r.position.z += 0.119 * from2)),
      d.update(P, V, M))
    let C = attack ?? V.hunt?.last
    C?.retaliation && T(C, attack ? attack.elapsed - attack.wind : C.active + V.hunt.sinceStrike)
  }
  return {
    reset: x,
    update: z,
    relax: w,
    reacquire: S,
  }
}
function Qa(/** @type {E.Fur} */ n, /** @type {THREE.Bone} */ e, /** @type {number} */ o) {
  let { position: position2, skinIndex, uv: a } = n.geometry.attributes,
    s = n.skeleton.bones.indexOf(e),
    /** @type {(THREE.Vector3|null)[]} */
    i = [null, null]
  for (let index = 0; index < position2.count; index++) {
    if (skinIndex.getX(index) !== s || !Un(a, index)) continue
    let l = position2.getY(index) < 0 ? 0 : 1
    i[l]
      ? o * (position2.getZ(index) - i[l].z) > 0 && i[l].fromBufferAttribute(position2, index)
      : (i[l] = new Vector3().fromBufferAttribute(position2, index))
  }
  if (!i[0] || !i[1]) throw new Error('Missing canine pair for ' + e.name)
  return i[0].lerp(i[1], 0.5).applyMatrix4(n.bindMatrix).applyMatrix4(n.skeleton.boneInverses[s])
}
/** @param {E.Grab} grab @param {E.JawPose} a */
function Za({ age, release, shake: shake2, side, local }, a) {
  let s = age - release,
    i = local.y - 1.29
  return (
    (a.heave = smoothStep((s + 0.19) / 0.17) * (1 - smoothStep((s - 0.036) / 0.23))),
    (a.opening = smoothStep((s + 0.009) / 0.055) * (1 - smoothStep((s - 0.102) / 0.17))),
    (a.yaw = clamp(Math.atan2(local.x, local.z - 0.92) * 1.24, -0.95, 0.95)),
    (a.pitch = 0.046 - 0.4 * i - 0.111 * a.heave),
    (a.roll = -0.245 * shake2 - 0.104 * side * a.heave),
    a
  )
}
function Ha(/** @type {E.Control[]} */ n, /** @type {THREE.Object3D} */ e) {
  let [, , o, t, r] = n,
    vector3 = new Vector3(0, 0.374, -0.074),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    p = /** @type {E.JawPose} */ ({}),
    quaternion4 = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    d = new Quaternion(),
    g = !1
  function m() {
    ;(g && e.quaternion.copy(d), (g = !1))
  }
  function c(/** @type {E.Grab} */ y) {
    let { grip, local, shake: shake2 } = y,
      { pitch, yaw, roll, opening } = Za(y, p)
    ;(d.copy(e.quaternion),
      (g = !0),
      (e.rotation.x += (0.39 + 0.32 * opening - e.rotation.x) * grip),
      e.updateMatrix(),
      quaternion4.setFromEuler(euler2.set(pitch, yaw, roll)).multiply(r.base),
      r.facing.slerp(quaternion4, grip),
      vector33.copy(vector3).applyMatrix4(e.matrix).multiply(r.scale).applyQuaternion(r.facing),
      r.target.lerp(vector33.negate().add(local), grip),
      vector33.lerpVectors(o.target, r.target, 0.54),
      (vector33.x -= 0.06 * shake2),
      (vector33.y += 0.09),
      t.target.lerp(vector33, grip),
      quaternion4.setFromEuler(euler2.set(0.47 * pitch, 0.69 * yaw, 0.51 * roll)).multiply(t.base),
      t.facing.slerp(quaternion4, grip),
      t.apply(),
      r.apply())
  }
  function f() {
    vector32.copy(vector3).applyMatrix4(e.matrixWorld)
  }
  return {
    restore: m,
    pose: c,
    track: f,
    grip: vector32,
  }
}
function $a(/** @type {E.Joint[]} */ n, /** @type {E.Limb[]} */ e, /** @type {E.Fur} */ o, /** @type {E.Fold} */ t) {
  let [r, a, s, i, p, l, h] = n,
    d = Qa(o, l.joint, -1),
    g = Qa(o, h.joint, 1),
    m = l.base.clone().invert(),
    c = h.rest.clone().sub(l.rest).applyQuaternion(m),
    f = m.clone().multiply(h.base),
    y = new Vector3(1, 0, 0).applyQuaternion(m),
    quaternion4 = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    S = new Vector3(),
    z = new Vector3(),
    P = new Vector3(),
    V = /** @type {E.JawPose} */ ({})
  function M() {
    ;(P.copy(d).applyMatrix4(l.joint.matrixWorld), P.lerp(vector32.copy(g).applyMatrix4(h.joint.matrixWorld), 0.5))
  }
  function k(/** @type {E.Joint} */ C, /** @type {number} */ j, /** @type {number} */ W, /** @type {number} */ I, /** @type {number} */ _) {
    ;(quaternion4.setFromEuler(euler2.set(W, I, _)).multiply(C.base), C.orientation.slerp(quaternion4, j))
  }
  function F(/** @type {E.Limb} */ C, /** @type {number} */ to2) {
    let { front, parts } = C,
      _ = front ? i : r,
      [L, R, G] = parts
    ;(quaternion4.copy(_.base).invert().premultiply(_.orientation),
      vector32.subVectors(L.rest, _.rest).applyQuaternion(quaternion4).add(_.position),
      front && (vector32.y -= 0.047))
    let Y = L.rest.distanceTo(R.rest) + R.rest.distanceTo(G.rest),
      O = vector32.distanceTo(G.position),
      X = 0.147,
      Q = Y - X
    if (O > Q) {
      let J = Y - X * Math.exp((Q - O) / X)
      vector32.lerp(G.position, 1 - J / O)
    }
    ;(L.position.lerp(vector32, to2), t(C, to2))
    for (let index = 0; index < 2; index++) {
      let part = parts[index],
        part2 = parts[index + 1]
      ;(vector3.subVectors(part2.rest, part.rest).normalize(),
        vector33.subVectors(part2.position, part.position).normalize(),
        quaternion4.setFromUnitVectors(vector3, vector33).multiply(part.base),
        part.orientation.slerp(quaternion4, to2))
    }
    C.plant()
  }
  function A(/** @type {E.Grab} */ C) {
    let { age, local, grip, shake: shake2 } = C,
      { heave, opening, pitch, yaw, roll } = Za(C, V),
      to2 = grip * smoothStep(age / 0.163),
      Q = local.y - 1.29,
      J = 0.757 + 0.024 * Math.sin(26 * age) - 0.035 * Math.abs(shake2)
    ;(quaternion4.setFromAxisAngle(y, J + 0.365 * opening).multiply(f),
      h.orientation.slerp(quaternion4, grip),
      k(l, grip, pitch, yaw, roll),
      vector32.copy(g).multiply(h.scale).applyQuaternion(h.orientation).add(c),
      vector32.lerp(vector3.copy(d).multiply(l.scale), 0.5).applyQuaternion(l.orientation),
      z.subVectors(local, vector32),
      l.position.lerp(z, grip),
      S.set(0.17 * shake2, 1.405 + 0.291 * Q + 0.083 * heave, 0.79 + 0.074 * heave),
      vector33.subVectors(z, S))
    let Z = vector33.length()
    ;(S.addScaledVector(vector33, (Z - clamp(Z, 1.025, 1.204)) / Math.max(0.001, Z)),
      vector34.set(-0.084 * shake2, 1.578 + 0.114 * Q + 0.057 * heave, -0.89 + 0.063 * heave),
      r.position.lerp(vector34, to2),
      k(r, to2, -0.017 * Q, -0.082 * shake2, 0.065 * shake2),
      vector32.lerpVectors(vector34, S, 0.258),
      (vector32.y -= 0.074),
      a.position.lerp(vector32, to2),
      k(a, to2, -0.045 * Q, 0.069 * yaw, 0.038 * shake2),
      vector32.lerpVectors(vector34, S, 0.596),
      (vector32.y -= 0.099),
      s.position.lerp(vector32, to2),
      k(s, to2, -0.087 * Q, 0.198 * yaw, 0.017 * shake2),
      i.position.lerp(S, to2),
      k(i, to2, -0.16 * Q - 0.075 * heave, 0.37 * yaw, -0.127 * shake2),
      vector32.lerpVectors(S, z, 0.58),
      (vector32.x -= 0.067 * shake2),
      (vector32.y += 0.098 + 0.055 * (1 - smoothStep((Z - 1) / 0.19))),
      p.position.lerp(vector32, grip),
      k(p, grip, 0.47 * pitch, 0.69 * yaw, 0.51 * roll))
    for (let B of e) F(B, to2)
  }
  return {
    grip: P,
    track: M,
    pose: A,
  }
}
var ic = new Vector3(0, 0, 1),
  cc = new Vector3(1, 0, 0),
  Lt = (/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o))),
  lc = [
    {
      y: 1.6,
      z: -0.97,
      pitch: 0.19,
      roll: 0.076,
      yaw: -0.058,
    },
    {
      y: 1.45,
      z: -0.58,
      pitch: 0.29,
      roll: 0.1,
      yaw: -0.04,
    },
    {
      y: 1.19,
      z: -0.09,
      pitch: 0.36,
      roll: 0.23,
      yaw: -0.09,
    },
    {
      y: 0.88,
      z: 0.63,
      pitch: 0.19,
      roll: 0.46,
      yaw: -0.15,
    },
    {
      y: 0.99,
      z: 1.34,
      pitch: 0.24,
      roll: 0.32,
      yaw: -0.21,
    },
    {
      y: 1.176,
      z: 1.81,
      pitch: 0.31,
      roll: 0.18,
      yaw: -0.31,
    },
  ]
function Ja(/** @type {E.Joint[]} */ n, /** @type {E.Limb[]} */ e, /** @type {E.Fold} */ o, /** @type {THREE.Quaternion} */ t) {
  let [r, , , a, , , s] = n,
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    quaternion4 = new Quaternion(),
    d = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ')
  function m(/** @type {E.Limb} */ f, /** @type {number} */ y, /** @type {number} */ v, /** @type {number} */ to2, /** @type {number} */ w, /** @type {number} */ b) {
    let [x, T, S, z, P] = f.parts,
      fraction = smoothStep(Math.max(b, to2, w * 0.5) / 0.62),
      M = S.rest.distanceTo(z.rest),
      k = P.rest.distanceTo(z.rest)
    ;(vector33.copy(P.position),
      P.position.lerp(vector3.set(y * 0.475, 0.021, -0.89 - v * 0.1), to2),
      (P.position.y += w * 0.088),
      vector33.subVectors(P.position, vector33),
      vector32.set(-y * 0.05, 0.75 + 0.17 * w, -0.66 + 0.24 * w).normalize(),
      vector3.copy(P.position).addScaledVector(vector32, k),
      z.position.add(vector33).lerp(vector3, fraction),
      vector32.set(-y * 0.065, 1, -0.085 - 0.22 * w - 0.225 * to2).normalize(),
      vector3.copy(z.position).addScaledVector(vector32, M),
      S.position.add(vector33).lerp(vector3, fraction),
      vector3.copy(T.position),
      T.position.set(y * 0.09, 0, 0.75).add(x.position),
      o(f, 1),
      T.position.lerp(vector3, 1 - fraction))
  }
  function c(/** @type {E.Limb} */ f, /** @type {E.Reaction} */ y, /** @type {number} */ v, /** @type {number} */ u, /** @type {number} */ w, /** @type {number} */ to2, /** @type {E.Attack|null} */ x) {
    let { broken, front, age } = y,
      { parts, plant } = f,
      front2 = f.front,
      k = Math.sign(parts[0].rest.x),
      F = k !== v,
      A = broken ? v : -v,
      C = k === (front2 ? A : -A),
      j = front2 ? 0.04 : 0.105,
      W = front2 ? 0.18 : broken ? 0.26 : 0.2,
      fraction = clamp((age - j) / (W - j)),
      _ = front2 ? (F ? 0.22 : 0.56) : F ? 0.2 : 0.4,
      L = front2 && x?.kind === 'swipe',
      R = L && k === -/** @type {E.Attack} */ (x).side,
      G = (w - _) / 0.38,
      Y = R && !F ? ra(/** @type {E.Attack} */ (x), /** @type {E.Attack} */ (x).elapsed) : 0,
      fraction2 = clamp(Math.max(G, Y)),
      fraction3 = smoothStep((age - W) / (broken ? 0.11 : 0.05)),
      J = (C ? smoothStep(fraction) : front2 && broken ? fraction3 : 0) * (1 - smoothStep(fraction2)),
      Z = C ? Math.sin(Math.PI * fraction) ** 2 : 0,
      B = C ? 1 : front2 && broken ? 0.76 : 0,
      K = L && !F ? 0 : Math.sin(Math.PI * fraction2) ** 2 * B,
      oe = (Z + K) * u,
      to3 = J * (broken ? 1 : u * 0.74),
      D = Math.max(to2, to3)
    if (D <= 0) return
    let N = front2 ? a : r
    if (
      (d.copy(N.base).invert().premultiply(N.orientation),
      vector3.subVectors(parts[0].rest, N.rest).applyQuaternion(d).add(N.position),
      front2 && (vector3.y -= 0.1),
      parts[0].position.lerp(vector3, D),
      front2)
    ) {
      let H = k * (0.57 + (F ? 0.12 : 0.04) + fraction3 * 0.09),
        ee = (broken && !F ? 1.81 : 1.4) - 0.16 * front + fraction3 * 0.13
      ;(parts[1].position.lerp(vector3.set(H, F ? 0.24 : 0.66, ee - 0.86), to2),
        parts[2].position.lerp(vector3.set(H, F && broken ? 0.23 : 0.28, ee), to3),
        parts[3].position.lerp(vector3.set(H + k * 0.01, 0.16, ee + 0.19), to3))
      let ce = 4 * to2 * (1 - to2)
      ;((parts[2].position.y += oe * 0.21 + ce * 0.11),
        (parts[3].position.y += oe * 0.18),
        o(f, D),
        F && (parts[1].position.y = Math.max(0.29, parts[1].position.y)))
    } else m(f, k, front, to3, oe, to2)
    for (let index = 0; index < parts.length - 1; index++) {
      let part = parts[index],
        part2 = parts[index + 1]
      ;(vector32.subVectors(part2.rest, part.rest).normalize(),
        vector33.subVectors(part2.position, part.position).normalize(),
        quaternion4.setFromUnitVectors(vector32, vector33).multiply(part.base),
        part.orientation.slerp(quaternion4, 1 - (1 - D) ** 2))
    }
    let se = /** @type {E.Joint} */ (parts.at(-1))
    se.orientation.slerp(se.base, D).premultiply(quaternion4.setFromAxisAngle(cc, 0.33 * oe))
    let $ = C ? smoothStep((age - W + 0.065) / 0.065) : 1
    plant(front2 ? 0 : $ * (1 - K) * smoothStep(to2 / 0.77))
  }
  return function (/** @type {E.Reaction|null|undefined} */ y, /** @type {E.Attack|null} */ v) {
    if (!y || y.age <= 0 || y.age >= y.duration) return
    let { side, front, power, serial, age, duration, broken } = y,
      P = Math.abs(side) < 0.18 ? (serial % 2 ? 1 : -1) : Math.sign(side),
      V = 0.44 + 0.56 * clamp((power - 0.38) / 0.62),
      M = broken ? 1 : (y.support ?? 1),
      k = broken ? 0.84 + 0.11 * V : (0.27 + 0.3 * M) * V,
      F = broken ? 0.29 : 0.18,
      A = Math.min(duration * 0.54, broken ? 0.57 : 0.28),
      C = 1 - clamp((duration - age) / A),
      j = v ? smoothStep(v.elapsed / Math.min(0.14, v.wind * 0.33)) : 0,
      W = Lt(C, 0.24, 0.63, 1) * V * (1 - j),
      I = Lt(C, 0.02, 0.39, 0.91) * V * (1 - j),
      _ = smoothStep((age - F + 0.07) / 0.14) * (1 - smoothStep(C / 0.64)),
      L = Math.sin(19 * age + serial) * 0.012 * _,
      R = broken ? Lt(C, 0, 0.18, 0.44) * (1 - j) : 0,
      G = P * (0.6 + Math.abs(side) * 0.4 + 0.28 * Math.max(0, -front)),
      Y = broken ? P * V * (0.08 * Lt(age, 0.05, 0.16, 0.31) + 0.091 * Lt(C, 0.17, 0.37, 0.65)) : 0,
      O,
      X
    for (let [Z, position2] of lc.entries()) {
      let K = n[Z],
        oe = Z / 5,
        ne = F + (broken ? 0.08 : 0.034) * Math.max(0, 1 - Z / 3),
        fraction = clamp((age - 0.054) / (ne - 0.054)),
        N = lerp(smoothStep(fraction), fraction ** 2, 0.68),
        fraction2 = smoothStep((C - 0.06) / (0.69 - oe * 0.21)),
        fraction3 = k * N * (1 - fraction2)
      ;(K === a && (O = fraction3), K === r && (X = fraction3))
      let H = Lt(age, 0, 0.074 + 0.035 * (1 - oe), ne) * V,
        ee = Lt(age, ne, ne + 0.052, ne + 0.15) * V,
        ce = 0.23 + 0.77 * oe,
        ie = G * (0.07 + oe * 0.36),
        pe = Math.sin(5.4 * age - 1.6 * oe) * (broken ? 0.041 : 0.02) * _,
        ke = (1 - oe) ** 3,
        Le = Math.max(0, -front) * ke,
        to2 = position2.y - Le * 0.05 + ce * L + (ce + 0.66 * ke) * pe
      vector3.set(-ie, to2, position2.z - front * (0.13 + 0.08 * oe) - Le * 0.107)
      let to3 = broken ? fraction3 * (1 - 0.18 * oe ** 4) : fraction3,
        we = lerp(K.position.y, to2, fraction3)
      ;(K.position.lerp(vector3, to3),
        (K.position.y = we),
        (K.position.x += side * (0.17 * W - 0.26 * H) * ce + Y * ke),
        (K.position.y += ce * (0.104 * W + 0.074 * ee - 0.075 * H - 0.079 * R)),
        (K.position.z += (front * -0.26 * H + 0.18 * W) * ce),
        euler2.set(position2.pitch, position2.yaw * G, position2.roll * P),
        quaternion4.setFromEuler(euler2).multiply(K.base),
        K.orientation.slerp(quaternion4, to3),
        euler2.set(
          -ce * (0.18 * H + 0.19 * I - 0.105 * W),
          G * ce * (0.38 * I - 0.35 * H),
          P * ce * (0.22 * H - 0.18 * W + 0.092 * R),
        ),
        K.orientation.premultiply(quaternion4.setFromEuler(euler2)))
    }
    let Q = Lt(age, 0.025, 0.142, F + 0.14) * 0.3 + 0.15 * _ + 0.72 * Lt(C, 0, 0.47, 0.91)
    s.orientation.slerp(t, /** @type {number} */ (O) * (1 - j))
    let fraction4 = clamp(1.1 - s.orientation.angleTo(t), 0, Q * V * (1 - j))
    if ((s.orientation.premultiply(quaternion4.setFromAxisAngle(ic, fraction4)), M > 0.001))
      for (let Z of e) c(Z, y, P, V * M, C, (Z.front ? /** @type {number} */ (O) : /** @type {number} */ (X)) * M, v)
  }
}
var pc = [
    {
      lag: 0.2,
      crouch: [-0.02, 1.45, -0.89, 0.2, 0.13],
      rest: [-0.43, 0.57, -0.89, 1.53, -0.03],
    },
    {
      lag: 0.16,
      crouch: [-0.04, 1.33, -0.49, 0.25, 0.22],
      rest: [-0.5, 0.51, -0.48, 1.49, -0.04],
    },
    {
      lag: 0.1,
      crouch: [-0.09, 1.21, 0.03, 0.32, 0.24],
      rest: [-0.6, 0.61, 0.05, 1.46, -0.12],
    },
    {
      lag: 0.04,
      crouch: [-0.15, 1.1, 0.68, 0.43, 0.19],
      rest: [-0.69, 0.75, 0.7, 1.44, -0.05],
    },
    {
      lag: 0,
      crouch: [-0.17, 1.22, 1.36, 0.48, 0.22],
      rest: [-0.77, 0.71, 1.39, 1.53, 0.09],
    },
    {
      lag: 0.06,
      crouch: [-0.18, 1.34, 1.82, 0.54, 0.37],
      rest: [-0.71, 0.64, 1.88, 1.54, 0.26],
    },
  ],
  fc = {
    folded: [
      [0.44, 0.63, 0.77],
      [0.43, 0.26, 1.54],
      [0.42, 0.16, 1.72],
    ],
    lower: [
      [-0.18, 0.22, 0.97],
      [0.33, 0.21, 1.68],
      [0.4, 0.2, 1.88],
    ],
    upper: [
      [-0.26, 0.76, 1.35],
      [0.08, 0.26, 1.99],
      [0.13, 0.21, 2.19],
    ],
  },
  dc = {
    folded: [
      [0.4, 0.91, -0.66],
      [0.42, 0.55, -1.26],
      [0.43, 0.26, -1.36],
      [0.43, 0.08, -1.15],
    ],
    lower: [
      [0.07, 0.24, -0.7],
      [0.47, 0.16, -1.27],
      [0.84, 0.16, -1.2],
      [0.95, 0.18, -0.93],
    ],
    upper: [
      [-0.04, 0.64, -0.59],
      [0.37, 0.22, -0.99],
      [0.68, 0.16, -0.76],
      [0.76, 0.18, -0.47],
    ],
  },
  uc = new Vector3(1, 0, 0),
  Ka = new Vector3(0, 0, 1),
  wo = (/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o) => smoothStep(n / e) * (1 - smoothStep((n - e) / (o - e)))

export { Ba, Ga, nn, Ea, In, Oa, an, rn, qn, Xa, Na, Ha, $a, Ja, pc, fc, dc, uc, Ka, wo }
