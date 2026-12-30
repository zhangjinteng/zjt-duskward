/** @import * as E from './contracts.ts' */
// 绑定四肢、鬃毛、尾巴和动作约束。
/** @import * as THREE from 'three' */
import { lionSpine } from '../../animation/lion-rig.ts'
import { a as aa } from '../../animation/lion.js'
import { Fc as ze, Hc as Quaternion, Ic as Vector3, Qc as Matrix4, Rc as Euler } from '../../vendor/three-webgl.js'
import { clamp, lerp, distanceBetween, angleDelta, smoothStep } from '../../animation/idle.ts'
import { rn, qn, Xa } from './animation-data.js'
import { it, ur, bc, hr } from './bone-map.js'

function gr(/** @type {THREE.Object3D} */ n) {
  let /** @type {E.Control[]} */ e = [],
    /** @type {Map<THREE.Object3D|null,E.Control>} */
    map = new Map(),
    matrix4 = new Matrix4(),
    quaternion4 = new Quaternion(),
    euler2 = new Euler(),
    matrix42 = new Matrix4()
  function i(/** @type {string} */ d) {
    let objectByName = /** @type {THREE.Object3D} */ (n.getObjectByName(d)),
      m = map.get(objectByName.parent),
      raw = it(),
      f = new Quaternion(),
      scale = it(),
      target = it(),
      u = new Quaternion(),
      matrix43 = new Matrix4(),
      matrix44 = new Matrix4(),
      x = it(),
      T = new Quaternion(),
      S = it()
    function z() {
      ;(x.copy(objectByName.position),
        T.copy(objectByName.quaternion),
        S.copy(objectByName.scale),
        matrix43.compose(x, T, S),
        m && matrix43.premultiply(m.original),
        matrix43.decompose(raw, f, scale),
        f.normalize(),
        target.copy(raw),
        u.copy(f),
        matrix44.copy(matrix43))
    }
    function P() {
      ;(objectByName.position.copy(x), objectByName.quaternion.copy(T), objectByName.scale.copy(S))
    }
    function V() {
      ;(matrix44.compose(target, u, scale),
        matrix4.copy(matrix44),
        m && matrix4.premultiply(matrix42.copy(m.pose).invert()),
        matrix4.decompose(objectByName.position, objectByName.quaternion, objectByName.scale),
        objectByName.quaternion.normalize())
    }
    function M(/** @type {number} */ F, /** @type {number} */ A, /** @type {number} */ C, j = 0, W = 0, I = 0) {
      ;(target.set(F, A, C).add(raw), u.premultiply(quaternion4.setFromEuler(euler2.set(j, W, I, 'YXZ'))), V())
    }
    z()
    let k = {
      name: d,
      node: objectByName,
      raw,
      orientation: f,
      target,
      facing: u,
      scale,
      original: matrix43,
      pose: matrix44,
      rest: raw.clone(),
      base: f.clone(),
      sample: z,
      restore: P,
      apply: V,
      offset: M,
    }
    return (e.push(k), map.set(objectByName, k), k)
  }
  let base = i('Root'),
    spine = lionSpine.map(i),
    legs = ['FL', 'FR', 'HL', 'HR'].map((d) => Mc(d, i))
  return {
    base,
    spine,
    legs,
    sample() {
      for (let d of e) d.sample()
    },
    restore() {
      for (let d of e) d.restore()
    },
  }
}
function Mc(/** @type {string} */ n, /** @type {(name:string)=>E.Control} */ e) {
  let [upper, shin, hock, paw] = ['Upper', 'Shin', 'Hock', 'Paw'].map((V) => e(V + '_' + n)),
    front = n[0] === 'F',
    side = n[1] === 'L' ? 1 : -1,
    seat = front ? 0.168 : 0.159,
    l = upper.rest.distanceTo(shin.rest),
    h = shin.rest.distanceTo(hock.rest),
    d = hock.rest.distanceTo(paw.rest),
    g = it(),
    vector = it(),
    position2 = it(),
    from = it(),
    y = it(),
    v = it(),
    quaternion4 = new Quaternion(),
    w = new Quaternion(),
    b = new Quaternion(),
    origin = front ? 1.193 : -1.383,
    anchor = it(),
    /** @type {E.Leg} */
    S = {
      id: n,
      upper,
      shin,
      hock,
      paw,
      side,
      front,
      seat,
      origin,
      anchor,
      grounded: !1,
      solve: P,
    }
  function z(/** @type {E.Control} */ V, /** @type {E.Control} */ M, /** @type {number} */ to2) {
    ;(v.subVectors(M.raw, V.raw).normalize(),
      y.subVectors(M.target, V.target).normalize(),
      V.facing.copy(V.orientation).premultiply(quaternion4.setFromUnitVectors(v, y)),
      to2 > 0 &&
        (v.subVectors(M.rest, V.rest).normalize(),
        quaternion4.setFromUnitVectors(v, y).multiply(V.base),
        V.facing.slerp(quaternion4, to2)),
      V.scale.lerp(hr, to2),
      V.apply())
  }
  function P(/** @type {THREE.Vector3} */ position3, /** @type {number} */ to2, /** @type {number} */ k, /** @type {number} */ F, /** @type {boolean} */ A, /** @type {THREE.Vector3} */ C) {
    let j = position3.z - origin
    ;(paw.target.copy(position3),
      paw.facing.slerp(w.setFromAxisAngle(bc, k).multiply(paw.base).premultiply(b.setFromAxisAngle(ur, F)), to2),
      paw.scale.lerp(hr, to2))
    let fraction = clamp((position3.y - seat) * 1.7),
      fraction2 = clamp(j * (front ? 0.24 : 0.054), -0.255, 0.255)
    ;(upper.target.add(C),
      (upper.target.x += clamp((position3.x - upper.rest.x) * 0.23, -0.13, 0.13) * to2),
      (upper.target.z += to2 * fraction2),
      (upper.target.y += to2 * (front ? 0.09 : 0.047) * fraction),
      g.subVectors(hock.raw, paw.raw).normalize())
    let angle = front
      ? clamp(-0.24 - 0.79 * j + 0.23 * fraction, -1.32, 0.89)
      : clamp(-0.17 - 0.95 * j - (0.08 + 0.99 * clamp((j + 0.77) / 0.58)) * fraction, -1.34, 1.3)
    ;(from.set(-0.04 * side, Math.cos(angle), Math.sin(angle)).applyAxisAngle(ur, F),
      g.lerp(from, to2).normalize(),
      hock.target.copy(position3).addScaledVector(g, d),
      position2.subVectors(hock.target, upper.target))
    let L = position2.length() - l - h + 0.017
    if (L > 0) {
      let fraction3 = clamp(L / (d + 0.04))
      ;(g.lerp(from.subVectors(upper.target, paw.target).normalize(), fraction3).normalize(),
        hock.target.copy(position3).addScaledVector(g, d),
        position2.subVectors(hock.target, upper.target))
      let J = Math.max(0, position2.length() - l - h + 0.009)
      ;(upper.target.addScaledVector(position2.normalize(), Math.min(A ? 0.28 : 0.2, J)),
        position2.subVectors(hock.target, upper.target))
    }
    let R = Math.max(position2.length(), 0.01)
    position2.normalize()
    let fraction4 = clamp(R, Math.abs(l - h) + 0.005, l + h - 0.001),
      Y = (l * l - h * h + fraction4 * fraction4) / (2 * fraction4),
      root = Math.sqrt(Math.max(1e-4, l * l - Y * Y))
    ;(vector.subVectors(shin.raw, upper.raw),
      from.subVectors(hock.raw, upper.raw).normalize(),
      vector.addScaledVector(from, -vector.dot(from)).normalize())
    let X = front ? -1 : 1
    ;(vector.lerp(from.set(side * 0.093, position2.z * X, -position2.y * X).normalize(), to2),
      vector.addScaledVector(position2, -vector.dot(position2)).normalize(),
      shin.target
        .copy(upper.target)
        .addScaledVector(position2, (Y * R) / fraction4)
        .addScaledVector(vector, root),
      z(upper, shin, to2),
      z(shin, hock, to2),
      z(hock, paw, to2),
      paw.apply())
  }
  return S
}
var Vt = () => new Vector3(),
  mr = new Vector3(0, 1, 0)
function yr(/** @type {THREE.Object3D} */ bone, /** @type {number} */ frequency, /** @type {number} */ drag) {
  return {
    bone,
    frequency,
    drag,
    saved: new Quaternion(),
    bend: Vt(),
    rate: Vt(),
  }
}
function kc(/** @type {THREE.Object3D} */ n, /** @type {THREE.Object3D} */ e, /** @type {number} */ o, /** @type {boolean} */ t) {
  let r = (t ? 16 : 20) + 2.4 * Math.sin(o * 7.1)
  return {
    links: [yr(n, r, t ? 0.036 : 0.045), yr(e, r * 0.74, t ? 0.069 : 0.053)],
    last: Vt(),
    velocity: Vt(),
    seed: o * 3.74,
  }
}
function xr(/** @type {THREE.Object3D} */ n) {
  /** @type {ReturnType<typeof kc>[]} */
  let e = []
  n.traverse((f) => {
    if (!/** @type {THREE.Bone} */ (f).isBone) return
    let y = f.name.startsWith('Silk_')
    if (!y && !f.name.startsWith('Mane_')) return
    let v = f.children.find((u) => u.name.startsWith(y ? 'Thread_' : 'Wave_'))
    v && e.push(kc(f, v, e.length, y))
  })
  let o = !1,
    t = !1,
    r = Vt(),
    a = Vt(),
    s = Vt(),
    i = Vt(),
    position2 = Vt(),
    l = Vt(),
    quaternion4 = new Quaternion(),
    d = new Quaternion()
  function g() {
    if (t) {
      for (let f of e) for (let link of f.links) link.bone.quaternion.copy(link.saved)
      t = !1
    }
  }
  function m() {
    ;(g(), (o = !1))
    for (let f of e) {
      f.velocity.setScalar(0)
      for (let link of f.links) (link.bend.setScalar(0), link.rate.setScalar(0))
    }
  }
  function c(/** @type {number} */ f, /** @type {E.Frame} */ y) {
    if (f <= 0) return
    let v = Math.ceil(f * 120),
      u = f / v,
      w = y.phase === 'victory' ? clamp(1 - y.endAge * 0.48) : 1,
      b = y.hunt && y.phase === 'fight',
      x = b ? clamp(y.boss.speed / 13.9) : 0,
      T = 1 + x * 0.92
    for (let S of e) {
      let bone = S.links[0].bone,
        P = /** @type {THREE.Object3D} */ (bone.parent).scale.x < 0.03
      ;(r.setFromMatrixPosition(bone.matrixWorld),
        o && !P
          ? a
              .subVectors(r, S.last)
              .multiplyScalar(1 / f)
              .clampLength(0, 21)
          : a.setScalar(0),
        S.last.copy(r),
        s.subVectors(a, S.velocity).clampLength(0, 7.8),
        S.velocity.copy(a))
      for (let link of S.links) {
        let { bone: bone2, rate, bend, frequency, drag } = link
        if ((link.saved.copy(bone2.quaternion), P)) continue
        ;(quaternion4.setFromRotationMatrix(bone2.matrixWorld).normalize().invert(),
          position2
            .copy(s)
            .applyQuaternion(quaternion4)
            .multiplyScalar(-drag * 8),
          i.crossVectors(mr, position2),
          rate.add(i),
          position2
            .copy(a)
            .applyQuaternion(quaternion4)
            .multiplyScalar(-drag * 0.13 * T),
          x && (position2.x += 0.031 * x * Math.sin(11.7 * y.time + S.seed)),
          (position2.z +=
            w * (0.017 * Math.sin(y.time * 4.1 + S.seed) + 0.012 * Math.cos(y.time * 6.3 + S.seed * 0.43))),
          l.crossVectors(mr, position2),
          link !== S.links[0] && l.addScaledVector(S.links[0].bend, 0.39))
        let j = Math.exp(-(b ? 1.09 : 1.24) * frequency * u)
        for (let index = 0; index < v; index++)
          (rate
            .addScaledVector(l, u * frequency ** 2)
            .addScaledVector(bend, -u * frequency ** 2)
            .multiplyScalar(j),
            bend.addScaledVector(rate, u).clampLength(0, 0.22))
        let W = bend.length()
        W > 1e-5 && bone2.quaternion.multiply(d.setFromAxisAngle(i.copy(bend).normalize(), W))
      }
    }
    o = t = !0
  }
  return {
    restore: g,
    reset: m,
    update: c,
  }
}
var { clamp: clamp2, smoothstep: smoothstep2, lerp: lerp2, damp } = ze,
  /** @type {Record<string,number[]>} */
  vr = {
    lock06: [0, 9, 23, 34],
    tail: [0, 10, 33, 45],
    lock14: [2, 16, 43, 56],
    sundial: [0, 12, 47, 57],
    lock16: [0, 15, 35, 48],
    lock17: [0, 13, 30, 49],
    lock18: [2, 15, 45, 60],
  },
  zc = [
    0.156, 0.15, 0.136, 0.13, 0.125, 0.124, 0.124, 0.124, 0.123, 0.13, 0.171, 0.221, 0.252, 0.261, 0.239,
    0.193, 0.152, 0.137,
  ],
  Bn = 24,
  Gn = new Vector3(0, 1, 0)
function Tc(/** @type {E.Tail[]} */ n, /** @type {THREE.AnimationClip[]} */ e) {
  /** @type {Map<string,THREE.Vector3[][]>} */
  let map = new Map(),
    parent = /** @type {THREE.Object3D} */ (n[0].bone.parent),
    r = [/** @type {THREE.Object3D} */ (parent.parent), parent, ...n.map((i) => i.bone)],
    quaternion4 = new Quaternion(),
    s = new Quaternion()
  for (let i of e) {
    if (!vr[i.name]) continue
    let p = r.map((d) => /** @type {E.SampleTrack|undefined} */ (i.tracks.find((track) => track.name === d.name + '.quaternion'))?.createInterpolant()),
      l = Math.round(i.duration * Bn) + 1,
      /** @type {THREE.Vector3[][]} */
      h = Array.from(
        {
          length: l,
        },
        () => [],
      )
    for (let index = 0; index < l; index++) {
      quaternion4.identity()
      for (let index2 = 0; index2 < r.length; index2++) {
        let m = p[index2]?.evaluate(index / Bn)
        ;(quaternion4.multiply(m ? s.fromArray(m) : r[index2].quaternion),
          index2 >= 2 && h[index].push(Gn.clone().applyQuaternion(quaternion4)))
      }
    }
    map.set(i.name, h)
  }
  return map
}
function Sc(/** @type {string} */ n, /** @type {number} */ e) {
  return n === 'tail'
    ? e - 1.13 * smoothstep2(e, 12, 20) * (1 - smoothstep2(e, 27, 34))
    : n === 'lock16'
      ? e + 4.49 * smoothstep2(e, 14, 22) * (1 - smoothstep2(e, 25, 35))
      : e
}
function Pc(/** @type {THREE.Vector3[][]} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {THREE.Vector3} */ t) {
  let r = clamp2(e, 0, n.length - 1),
    a = Math.floor(r),
    s = r - a
  t.set(0, 0, 0)
  for (let index = -2; index <= 3; index++) {
    let p = n[clamp2(a + index, 0, n.length - 1)][o]
    t.addScaledVector(p, Math.exp(-0.61 * (index - s) ** 2))
  }
  return t.normalize()
}
function Ac(/** @type {E.Tail} */ n, /** @type {THREE.Vector3} */ e, /** @type {number} */ o, /** @type {number} */ t, /** @type {THREE.Vector3} */ r) {
  let { tangent, velocity } = n,
    i = Math.exp(-o * t)
  ;(r.subVectors(tangent, e),
    velocity.addScaledVector(r, o),
    tangent
      .copy(e)
      .addScaledVector(r, i)
      .addScaledVector(velocity, t * i),
    velocity.multiplyScalar(i).addScaledVector(e, o).addScaledVector(tangent, -o),
    tangent.lengthSq() < 1e-4 && tangent.copy(e),
    tangent.normalize(),
    velocity.addScaledVector(tangent, -tangent.dot(velocity)))
}
function Vc(/** @type {E.Tail} */ n, /** @type {number} */ e, /** @type {number} */ o) {
  let t = clamp2((o + n.padding - e) / n.length, -1, 1),
    { tangent, velocity } = n
  if (tangent.y >= t) return
  let magnitude = Math.hypot(tangent.x, tangent.z)
  ;(magnitude < 1e-6 && tangent.set(0, 0, -1),
    tangent.multiplyScalar(Math.sqrt(1 - t * t) / (magnitude < 1e-6 ? 1 : magnitude)),
    (tangent.y = t),
    (velocity.y = Math.max(0, velocity.y)))
}
function Cc(/** @type {E.Frame} */ n, /** @type {E.Position} */ position2) {
  if (n.boss.motion === 'lock12') return Math.min(0, position2.y)
  if (n.phase !== 'entry' || n.path >= 4) return 0
  let { upperSpan } = n.arena
  return n.path === 3 && position2.z < upperSpan.end ? 0 : upperSpan.y
}
function br(/** @type {THREE.Object3D} */ n, /** @type {THREE.AnimationClip[]} */ e = []) {
  let o = Array.from(
      {
        length: 18,
      },
      (P, V) => /** @type {THREE.Object3D} */ (n.getObjectByName('Tail_' + String(V).padStart(2, '0'))),
    ),
    t = o.map((bone, index) => ({
      bone,
      length: o[index + 1]?.position.length() ?? 0.392,
      padding: zc[index],
      rest: bone.quaternion.clone(),
      restAxis: Gn.clone().applyQuaternion(bone.quaternion),
      saved: bone.quaternion.clone(),
      tangent: new Vector3(),
      velocity: new Vector3(),
    })),
    r = Tc(t, e),
    quaternion4 = new Quaternion(),
    s = new Quaternion(),
    i = new Quaternion(),
    p = new Quaternion(),
    l = new Quaternion(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    c = new Vector3(),
    f = !0,
    y = !1,
    v = 0,
    u = 0,
    w = 0,
    b = 0,
    x = 0
  function T() {
    if (y) {
      for (let P of t) P.bone.quaternion.copy(P.saved)
      y = !1
    }
  }
  function S() {
    ;(T(), (f = !0), (u = w = b = x = v = 0))
  }
  function z(/** @type {number} */ P, /** @type {E.Frame} */ V) {
    let { motion, motionTime } = V.boss,
      F = clamp2(P, 0, 0.08),
      A = Cc(V, n.position),
      C = motionTime * Bn,
      j = Sc(motion, C) + 0.53,
      W = r.get(motion),
      I = vr[motion],
      _ = I ? smoothstep2(C, I[0], I[1]) * (1 - smoothstep2(C, I[2], I[3])) : 0,
      L = motion === 'lock16' ? smoothstep2(C, 18, 22) * (1 - smoothstep2(C, 24, 29)) : 0,
      R = smoothstep2(n.position.y - A, 0.1, 1.45),
      G = motion === 'defeat' ? smoothstep2(motionTime, 0.34, 1.8) : 0,
      Y = V.phase === 'fight' && V.hunt,
      X =
        Y && (Y.mode === 'watch' || Y.mode === 'stalk')
          ? Y.side * Math.sin(Math.PI * clamp2(Y.age / 0.59, 0, 1)) ** 2
          : 0
    ;(vector32.setFromMatrixPosition(o[0].matrixWorld),
      n.getWorldQuaternion(i),
      /** @type {THREE.Object3D} */ (o[0].parent).getWorldQuaternion(p),
      vector33.subVectors(vector32, vector3).applyQuaternion(l.copy(i).invert()))
    let Q = f || vector33.lengthSq() > 16
    Q || F === 0 ? vector33.set(0, 0, 0) : vector33.multiplyScalar(1 / F)
    let J = Math.max(motion === 'run' ? 0.84 : 0, smoothstep2(Math.abs(vector33.z), 1.1, 7.3), R)
    ;((u = Q ? J : damp(u, J, 8.4, F)),
      (w = damp(w, clamp2(vector33.y * 0.075, -0.42, 0.42), 9.6, F)),
      (x = damp(x, clamp2(-vector33.x * 0.115, -0.77, 0.77), 8, F)),
      (b = damp(b, V.attack && !V.attack.resolved ? 1 : 0, 7, F)),
      (v += F * (1 + b * 0.19 + u * 0.57) * (1 - G)),
      vector3.copy(vector32))
    let Z = vector32.y
    for (let index = 0; index < t.length; index++) {
      let K = t[index],
        { bone, tangent } = K
      K.saved.copy(bone.quaternion)
      let D = index / (t.length - 1),
        N = smoothstep2(D, 0.61, 1),
        se = Math.sin(2.51 * v - 3.46 * D) + 0.53 * Math.sin(1.47 * v - 5.27 * D + 0.64),
        angle =
          (0.12 + D * 0.56) * (1 - 0.66 * u) * (1 - G) * se + x * (0.22 + 0.65 * D) + G * 0.52 + N * X * 0.74,
        ee = -0.19 - 1.04 * Math.sin(Math.PI * D ** 0.76) + 0.98 * N,
        ce = -0.32 - 0.208 * Math.sin(4.18 * D) + 0.34 * N + 0.16 * R,
        angle2 = lerp2(ee, ce, u) - w * D + 0.14 * b - G * 0.76 + (1 - G) * 0.094 * D * Math.sin(3.2 * v - 5.8 * D),
        cosine = Math.cos(angle2)
      ;(c.set(cosine * Math.sin(angle), Math.sin(angle2), -cosine * Math.cos(angle)),
        c.applyQuaternion(i),
        _ > 0 &&
          (W ? Pc(W, j, index, vector34).applyQuaternion(i) : vector34.copy(Gn).transformDirection(bone.matrixWorld),
          L > 0 && ((vector34.y -= 0.14 * L * (0.65 + D)), vector34.normalize()),
          quaternion4.setFromUnitVectors(c, vector34),
          c.applyQuaternion(s.identity().slerp(quaternion4, _))),
        Q ? (tangent.copy(c), K.velocity.set(0, 0, 0)) : Ac(K, c, lerp2(32 - 21 * D, 65 - 14 * D, _), F, vector33),
        Vc(K, Z, A),
        (Z += tangent.y * K.length),
        vector33.copy(tangent).applyQuaternion(l.copy(p).invert()),
        bone.quaternion.setFromUnitVectors(K.restAxis, vector33).multiply(K.rest),
        p.multiply(bone.quaternion))
    }
    ;((f = !1), (y = !0))
  }
  return {
    restore: T,
    reset: S,
    update: z,
  }
}
function Fc(/** @type {E.Leg} */ leg) {
  return {
    leg,
    contact: new Vector3(),
    start: new Vector3(),
    heading: 0,
    from: 0,
    lift: 0,
    angle: 0,
    yaw: 0,
  }
}
function Dn(/** @type {THREE.Vector3} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ angle, /** @type {number} */ r, /** @type {number} */ a, /** @type {number} */ s) {
  let sine = Math.sin(angle),
    cosine = Math.cos(angle)
  n.set(e + cosine * r + sine * s, a, o - sine * r + cosine * s)
}
function _c(/** @type {E.Frame} */ n, /** @type {number|undefined} */ e) {
  let { boss, attack, phase } = n
  return phase !== 'fight' || boss.y > 0.045 || boss.y < -0.045 || boss.recovery?.interrupted || attack?.flight
    ? !1
    : n.grab
      ? !0
      : !(
          (e != null && e > -0.42) ||
          (attack &&
            !attack.coursing &&
            (attack.key === 'gold-claw' ||
              attack.key === 'hunt-swipe' ||
              attack.key === 'furrows' ||
              attack.kind === 'bite' ||
              attack.key === 'sun-dog') &&
            attack.wind - attack.elapsed < 0.49)
        )
}
function Mr(/** @type {E.Leg[]} */ n) {
  let e = n.map(Fc),
    map = new Map(e.map((z) => [z.leg, z])),
    vector3 = new Vector3(),
    /** @type {E.Frame|null} */
    r = null,
    a = 0,
    s = 0,
    i = 0,
    from = 0,
    from2 = 0,
    from3 = 0,
    progress = 0,
    g = 0,
    m = 0,
    c = 0,
    f = !1,
    y = 0,
    action = {
      weight: 0,
      bank: 0,
      beat: 0,
      side: 0,
    }
  function u() {
    ;((r = null),
      (action.weight = action.bank = action.beat = action.side = 0),
      (progress = from3 = from = from2 = g = m = c = 0),
      (f = !1),
      (y = 0))
  }
  function w(/** @type {E.Boss} */ position2, /** @type {number} */ P) {
    return e.some(({ leg, contact }) =>
      (leg.front ? leg.side : -leg.side) !== P
        ? !1
        : (Dn(vector3, position2.x, position2.z, position2.yaw, leg.side * (leg.front ? 0.42 : 0.405), leg.seat, leg.origin),
          vector3.distanceToSquared(contact) > 0.09 ** 2),
    )
  }
  function b(/** @type {number} */ z, /** @type {number} */ P, V = 0) {
    ;((g = P), (y = V), (m = 0))
    let magnitude = Math.hypot(from, from2)
    c = V ? 0.18 : clamp(0.506 / Math.max(0.1, Math.max(Math.abs(from3), Math.abs(z)) + magnitude * 0.32), 0.128, 0.245)
    for (let k of e) (k.start.copy(k.contact), (k.from = k.heading))
  }
  function x(/** @type {E.Boss} */ position2, /** @type {ReturnType<typeof Fc>} */ P) {
    let { leg, start, contact, from: from4 } = P,
      { side, front, origin, seat } = leg,
      I = front ? side === g : side !== g,
      _ = front ? 0 : 0.12,
      fraction = clamp((m / c - _) / 0.88),
      fraction2 = smoothStep(fraction)
    if (((P.lift = 0), I)) {
      let G = y ? 0 : c * (1 - m / c + 0.47),
        Y = position2.yaw + clamp(from3 * G, -0.75, 0.75),
        O = front ? 0.42 : 0.405,
        X = y ? origin : origin + (front ? 0.045 : -0.03) * side * Math.sign(from3)
      Dn(vector3, position2.x + from * G, position2.z + from2 * G, Y, side * (O + (y ? 0 : 0.069)), seat, X)
      let Q = Math.sin(Math.PI * fraction) ** 1.48
      contact.copy(start).lerp(vector3, fraction2)
      let magnitude = Math.hypot(vector3.x - start.x, vector3.z - start.z),
        Z = (front ? 0.31 : 0.24) * clamp(magnitude / 0.78, 0.37, 1)
      P.lift = Q * Z
      let B = Q * side * (front ? 0.118 : 0.092)
      ;((contact.x += Math.cos(position2.yaw) * B),
        (contact.z -= Math.sin(position2.yaw) * B),
        (P.heading = from4 + angleDelta(from4, Y) * fraction2),
        (P.angle = Q * (0.25 + 0.39 * Math.cos(fraction * Math.PI))))
    } else P.angle = 0
    P.yaw = angleDelta(position2.yaw, P.heading)
  }
  function T(/** @type {number} */ z, /** @type {E.Frame} */ P, /** @type {number|undefined} */ V) {
    let { boss } = P,
      k = r !== P,
      F = !k && z > 0 ? angleDelta(i, boss.yaw) / z : 0,
      A = k ? 0 : boss.x - a,
      C = k ? 0 : boss.z - s,
      j = !k && z > 0 ? Math.hypot(A, C) / z : 0,
      W = P.battle.freeze > 0
    if ((k && u(), (r = P), (a = boss.x), (s = boss.z), (i = boss.yaw), z <= 0 || W)) return action
    let fraction = 1 - Math.exp(-z * 27)
    ;((from = lerp(from, A / z, fraction)), (from2 = lerp(from2, C / z, fraction)), (from3 = lerp(from3, clamp(F, -5, 5), fraction)))
    let _ = _c(P, V) && j < 4.65,
      L = _ && Math.abs(F) > (f ? 0.28 : 0.63) && Math.abs(from3) > 0.21
    if (L && !f) {
      f = !0
      for (let Y of e) {
        let { leg } = Y,
          fraction2 = clamp(leg.paw.raw.x, -0.73, 0.73),
          fraction3 = clamp(leg.paw.raw.z, leg.origin - 0.46, leg.origin + 0.46)
        ;(Dn(Y.contact, boss.x - A, boss.z - C, boss.yaw - F * z, fraction2, leg.seat, fraction3), (Y.heading = boss.yaw - F * z))
      }
      b(F, Math.sign(F))
    }
    if (
      (f &&
        m >= c &&
        (L
          ? b(F, -g)
          : _ && j < 1.25 && y < 2 && w(boss, -g)
            ? b(0, -g, y + 1)
            : _ && j < 1.25 && !y && w(boss, g)
              ? b(0, g, 2)
              : (f = !1)),
      _ || (f = !1),
      (progress = clamp(progress + (Math.sign((f ? 1 : 0) - progress) * z) / (f ? 0.065 : _ ? 0.13 : 0.082))),
      (action.weight = smoothStep(progress)),
      f)
    ) {
      m = Math.min(c, m + z)
      for (let Y of e) x(boss, Y)
    }
    let G = c > 0 ? Math.sin((Math.PI * m) / c) : 0
    return ((action.bank = action.weight * clamp(from3 / 2.5, -1, 1)), (action.beat = G * action.weight), (action.side = g * action.beat), action)
  }
  function S(/** @type {E.Leg} */ z, /** @type {E.Boss} */ position2, /** @type {THREE.Vector3} */ V, /** @type {{yaw:number;angle:number}} */ M) {
    if (!action.weight) return
    let k = /** @type {ReturnType<typeof Fc>} */ (map.get(z)),
      F = k.contact.x - position2.x,
      A = k.contact.z - position2.z,
      sine = Math.sin(position2.yaw),
      cosine = Math.cos(position2.yaw),
      W = F * cosine - A * sine,
      I = F * sine + A * cosine
    vector3.set(W, z.seat - (z.front ? 0.027 : 0.008) + k.lift, I)
    let magnitude = Math.hypot(W - z.side * 0.43, I - z.origin),
      to2 = action.weight * (1 - smoothStep((magnitude - 0.99) / 0.43))
    return (
      to2 === 1 && (z.anchor.copy(k.contact), (z.grounded = k.lift < 0.015)),
      V.lerp(vector3, to2),
      (M.yaw = lerp(M.yaw, k.yaw, to2)),
      (M.angle = lerp(M.angle, k.angle, to2)),
      to2
    )
  }
  return {
    reset: u,
    update: T,
    step: S,
  }
}
function jc(/** @type {number} */ n) {
  let e = n % 11.8,
    o = e - (e < 3.96 ? 0.108 : e < 8.41 ? 3.96 : 8.41)
  return smoothStep(o / 0.052) * (1 - smoothStep((o - 0.08) / 0.094))
}
function Ic(/** @type {THREE.Object3D} */ n, /** @type {boolean} */ e) {
  /** @type {E.SavedBone[]} */
  let o = []
  function t(/** @type {string} */ l, /** @type {'quaternion'|'position'} */ h = 'quaternion') {
    let objectByName = /** @type {THREE.Object3D} */ (n.getObjectByName(l)),
      g = objectByName[h]
    return (
      o.push({
        value: g,
        saved: g.clone(),
      }),
      objectByName
    )
  }
  let r = t('Jaw'),
    a = ['L', 'R'].map((l) => /** @type {E.Eyelids} */ ({
      side: l === 'L' ? 1 : -1,
      ear: t('Ear_' + l),
      cheek: t('Whiskers_' + l),
      eye: t('Gaze_' + l, 'position'),
      upper: t('Upper_lid_' + l, 'position'),
      lower: t('Lower_lid_' + l, 'position'),
    }))
  for (let l of a) {
    let { eye, upper, lower } = l
    ;(o.push({
      value: eye.scale,
      saved: eye.scale.clone(),
    }),
      (l.closedUpper = upper.position.z + 0.032),
      (l.closedLower = lower.position.z - 0.017))
  }
  let s = !1
  function i() {
    if (s) for (let { saved, value } of o) /** @type {(x:THREE.Vector3|THREE.Quaternion)=>void} */ (value.copy)(saved)
    s = !1
  }
  function p(/** @type {E.Frame} */ l, /** @type {E.Expressions} */ h, /** @type {number} */ d, /** @type {number} */ g) {
    let impact = l.boss.impact,
      c = impact && impact.age < 0.24 && !l.grab ? (impact.strength ?? 0) * (1 - smoothStep((impact.age - 0.04) / 0.2)) : 0,
      f = rn(l)
    if (!f && !c) return
    let { attack, predator, battle } = l,
      clock = battle.clock,
      b = f ? qn(l) : 0,
      fraction = clamp(d - h.gaze, -0.48, 0.48),
      T = attack ? smoothStep(attack.elapsed / 0.14) : 1 - smoothStep((predator?.sinceStrike ?? 1) / 0.28)
    for (let { saved, value } of o) /** @type {(x:THREE.Vector3|THREE.Quaternion)=>void} */ (saved.copy)(value)
    ;((s = !0), f && Xa(r, l, b, g))
    let S = 0.24 * T + 0.14 * h.crouch + 0.26 * b,
      z = Math.max(0.49 * T, 0.36 * h.crouch, 0.52 * h.brake, 0.57 * b),
      P = jc(clock)
    for (let { side, ear, eye: eye2, upper: upper2, lower: lower2, cheek, closedUpper, closedLower } of a) {
      let I = (clock + (side > 0 ? 0.17 : 1.24)) % (side > 0 ? 3.15 : 4.7),
        _ = Math.sin(Math.PI * clamp(I / 0.18)) ** 2 * (1 - b),
        L = c * (1 + 0.24 * side * (impact?.side ?? 0))
      ;((ear.rotation.x += S + 0.18 * _ + 0.46 * L),
        (ear.rotation.z += side * (0.6 * S - 0.11 * _) - h.gaze * 0.18),
        (eye2.position.x += 0.027 * fraction),
        (eye2.position.z += h.pitch * 0.029))
      let R = Math.max(P, smoothStep((L - 0.26) / 0.62))
      ;((upper2.position.z = lerp(Math.min(closedUpper, upper2.position.z + 0.025 * z), closedUpper, R)),
        (lower2.position.z = lerp(Math.max(closedLower, lower2.position.z - 0.013 * z), closedLower, R)))
      let fraction2 = smoothStep(1 - (lower2.position.z - upper2.position.z) / 0.024)
      ;(fraction2 > 0 && ((eye2.scale.z *= 1 - fraction2 * 0.999), e && eye2.translateZ(0.098 * fraction2)),
        (cheek.rotation.y += side * (0.13 * T + 0.095 * b - 0.083 * h.rush + 0.013 * g)))
    }
  }
  return {
    update: p,
    restore: i,
  }
}
function kr(/** @type {THREE.Object3D} */ n, /** @type {boolean} */ e) {
  let o = Ic(n, e),
    t = /** @type {E.Expressions} */ ({})
  function r() {
    for (let i of ['gaze', 'pitch', 'breath', 'crouch', 'drive', 'brake', 'rush', 'brace', 'reach', 'twist'])
      t[/** @type {keyof E.Expressions} */ (i)] = 0
  }
  r()
  function a(/** @type {number} */ i, /** @type {E.Frame} */ p, /** @type {number} */ angle) {
    if (!rn(p)) return (r(), o.update(p, t, 0, 0), t)
    let { boss, player, hunt, attack } = p,
      { mode, effort, accel } = hunt,
      fraction = 1 - Math.exp(-i * 10.8),
      to2 = mode === 'stalk' ? 1 : mode === 'circle' ? 0.72 : mode === 'watch' ? 0.49 : mode === 'chase' ? 0.46 : 0
    if (attack?.retaliation) {
      let L = attack.kind === 'bite',
        fraction2 = smoothStep((attack.elapsed - attack.wind + (L ? 0.19 : 0.13)) / 0.14),
        to3 = lerp(L ? 0.77 : 1, L ? 0.09 : 0.31, fraction2)
      t.crouch = lerp(t.crouch, to3, 1 - Math.exp(-i * 26))
    } else t.crouch = lerp(t.crouch, to2, 1 - Math.exp(-i * 6.8))
    ;((t.drive = lerp(t.drive, clamp(accel / 5.2), fraction)), (t.brake = lerp(t.brake, clamp(-accel / 7), fraction)))
    let to4 = attack?.kind === 'rush' ? 1 : 0
    t.rush = lerp(t.rush, to4, fraction)
    let b = attack ?? hunt.last,
      x = /** @type {number} */ (b && (attack ? attack.elapsed - attack.wind : hunt.sinceStrike + b.active)),
      T = b?.damaged && x >= 0 ? smoothStep(x / 0.08) * (1 - smoothStep((x - 0.08) / 0.39)) : 0,
      S = b && !b.damaged && x > 0 ? smoothStep(x / 0.21) * (1 - smoothStep((x - 0.21) / 0.38)) : 0,
      z = b?.kind === 'swipe' ? b.side : 0,
      P = b?.side ?? 1,
      fraction3 = 1 - Math.exp(-i * 24)
    ;((t.brace = lerp(t.brace, T, fraction3)),
      (t.reach = lerp(t.reach, S, fraction3)),
      (t.twist = z * t.reach * 0.17 + P * t.brace * 0.11))
    let M = attack ? smoothStep((x + 0.28) / 0.2) : 1 - smoothStep((hunt.sinceStrike ?? 1) / 0.19),
      distance = distanceBetween(player, boss),
      angle2 = Math.atan2(Math.sin(angle) * distance, Math.max(0.86, Math.cos(angle) * distance - 1.48)),
      A = Math.abs(angle) > 2.62 ? Math.sign(t.gaze || angle) * 0.87 : angle2,
      C = 1 - M * (attack?.kind === 'bite' ? 0.91 : 0.59),
      j = clamp(A * 0.94, -0.94, 0.94) * C
    t.gaze += clamp((j - t.gaze) * (1 - Math.exp(-i * 17.8)), -8.6 * i, 8.6 * i)
    let angle3 = Math.atan2(boss.y + 0.82 - 0.37 * t.crouch - player.y, Math.max(1.15, distance - 1.8))
    t.pitch = lerp(t.pitch, clamp(angle3 - 0.047, -0.2, 0.3) * (1 - M), fraction)
    let angle4 = boss.gait.breath ?? 0,
      _ = Math.sin(angle4) + 0.16 * Math.sin(angle4 * 2 - 0.7)
    return (
      (t.breath = (0.016 + 0.027 * effort) * _ * (1 - 0.72 * M)),
      o.update(p, t, clamp(A, -1.25, 1.25), _),
      t
    )
  }
  function s(/** @type {number} */ i, /** @type {E.Frame} */ p, /** @type {number} */ gaze, /** @type {number} */ h, /** @type {number} */ pitch) {
    ;((t.gaze = gaze), (t.pitch = pitch))
    let g = Math.exp(-i * 15)
    ;((t.crouch *= g),
      (t.drive *= g),
      (t.brake *= g),
      (t.rush *= g),
      o.update(p, t, h, Math.sin(p.battle.clock * 2.91)))
  }
  return {
    update: a,
    track: s,
    reset: r,
    restore: o.restore,
  }
}
/** @type {Record<string,number>} */
var Wc = {
    HL: 0,
    FL: 0.24,
    HR: 0.5,
    FR: 0.74,
  },
  qc = new Set(['idle', 'run', 'walk', 'roar']),
  Uc = new Set(['defeat', 'tumble', 'lock04']),
  Lc = new Set([
    'pounce',
    'hunt-pounce',
    'bank-shot',
    'overrun',
    'compass-rose',
    'black-noon',
    'the-long-jump',
  ]),
  Rc = [0, 0.02, 0.08, 0.177, 0.27, 0.39, 0.59, 0.82, 0.865],
  Bc = [0.865, 0.84, 0.74, 0.59, 0.48, 0.37, 0.315, 0.27, 0.21, 0.153, 0.1, 0.055, 0.021, 0.005, 0],
  yt = (/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o)))
function zr(/** @type {number[]} */ n, /** @type {number} */ e) {
  let fraction = clamp(e, 0, n.length - 1),
    t = Math.floor(fraction)
  return lerp(n[t], n[t + 1] ?? n[t], fraction - t)
}
function Sr(/** @type {E.Boss} */ n, /** @type {E.Attack|null} */ e, /** @type {number} */ o, /** @type {E.Actions} */ t) {
  let { motion, motionTime, gait, recovery } = n
  if ((e?.running && (motion = 'run'), motion === 'run' || motion === 'walk')) {
    let duration = t.get(motion).getClip().duration
    motionTime = (gait.phase % 1) * duration
  } else if (motion === 'leap' && !e) {
    let p = o === 3 ? 1.27 : 0.95
    motionTime = motionTime < 0.57 ? ((motionTime / 0.57) * 16) / 24 : (16 + 17 * clamp((motionTime - 0.57) / p)) / 24 + Math.max(0, motionTime - 0.57 - p)
  } else if (recovery && motion !== 'defeat' && motion !== 'roar') {
    let duration2 = t.get(motion).getClip().duration,
      fraction = clamp(recovery.time / recovery.duration)
    if (motion === 'tumble')
      motionTime =
        recovery.time < 0.39
          ? recovery.time
          : recovery.time < 1.86
            ? lerp(0.39, 2.65, (recovery.time - 0.39) / 1.47)
            : lerp(2.65, duration2, clamp((recovery.time - 1.86) / 0.74))
    else {
      let h = Math.min(recovery.clipTime, duration2),
        d = Math.min((duration2 - h) * 1.29, Math.max(0.14, recovery.duration - 0.045))
      ;((motionTime = lerp(h, duration2, clamp(recovery.time / Math.max(0.001, d)))),
        (motionTime >= duration2 - 0.075 || fraction > 0.94) && fraction > 0.15 && ((motion = 'idle'), (motionTime = recovery.time)))
    }
  }
  return {
    motion,
    time: motionTime,
  }
}
function Tr(/** @type {E.Leg} */ n, /** @type {E.Gait} */ e, /** @type {THREE.Vector3} */ o, /** @type {number} */ fraction) {
  let { front, side, seat, id: i, origin } = n,
    l = e.lead < 0 ? 0.5 : 0,
    to2 = aa(front, side === (e.lead ?? 1)),
    d = (e.phase + l * fraction + 1 - lerp(Wc[i], to2, fraction)) % 1,
    g = lerp(0.59, 0.233, fraction),
    fraction2 = clamp((d - g) / (1 - g)),
    fraction3 = smoothStep(fraction2),
    f = Math.sin(Math.PI * fraction2) ** 1.44,
    y = (g * 0.5 - d + fraction3) / Math.max(0.8, e.step),
    v = fraction * f * Math.sin((fraction2 - 0.5) * Math.PI),
    u = y * e.forward + v * (front ? 0.44 : 0.55),
    yaw = e.turning * y,
    b = side * (front ? 0.409 : 0.389) + e.side * y,
    x = b * Math.cos(yaw) + origin * Math.sin(yaw) + f * side * 0.092,
    T = origin * Math.cos(yaw) - b * Math.sin(yaw) + clamp(u, -1.14, 1.14)
  return (
    o.set(x, seat + f * (front ? 0.218 + 0.438 * fraction : 0.178 + 0.371 * fraction), T),
    {
      angle: f * (0.46 + fraction * 0.5) * (0.58 + Math.cos(fraction2 * Math.PI)),
      yaw,
      contact: d < g,
    }
  )
}
function Gc(/** @type {number} */ n) {
  return n < 8
    ? -0.085 * smoothStep(n / 8)
    : n < 16
      ? -0.085 + 0.66 * ((n - 8) / 8) ** 2
      : n < 33
        ? lerp(0.575, -0.66, (n - 16) / 17)
        : -0.66 * (1 - clamp((n - 33) / 8)) ** 2
}

export { gr, xr, br, Mr, kr, qc, Uc, Lc, Rc, Bc, yt, zr, Sr, Tr, Gc }
