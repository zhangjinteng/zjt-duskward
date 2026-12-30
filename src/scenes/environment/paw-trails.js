/** @import * as E from './contracts.ts' */
/** @typedef {ReturnType<typeof P0>} Tracks */
/** @typedef {Tracks['paws'][number]} Paw */
// 跟踪爪部落点、刮痕和冲击。
/** @import * as THREE from 'three' */
import { vertexSource6 } from '../../shaders/environment-sources.ts'
import {
  Be as InstancedBufferGeometry,
  Fc as ze,
  Ic as Vector3,
  Sd as ge,
  _d as ShaderMaterial,
  m as De,
  nc as Re,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { clamp, lerp, angleDelta, smoothStep } from '../../animation/idle.ts'
import { Te } from './hazard-materials.js'
import { Yr, Xr, Jt, un, Nr } from './floor-effects.js'

var $n = {
    span: 3.29,
    fall: 0.99,
    curl: 0.69,
    bow: 2.38,
    width: 0.55,
    throw: 1.28,
  },
  Jn = {
    span: 2.57,
    fall: 0.86,
    curl: 0.49,
    bow: 1.85,
    width: 0.41,
    throw: 0.62,
    impact: 0.136,
  },
  z0 = {
    span: 0.83,
    fall: 1.43,
    curl: 0.36,
    bow: 0.91,
    width: 0.4,
    throw: 0.83,
    impact: -0.042,
  },
  Kn = {
    span: 0.42,
    fall: 1.23,
    curl: 0.31,
    bow: 1.07,
    width: 0.37,
    throw: 1.38,
  },
  hn = {
    span: -0.68,
    fall: -1.09,
    curl: 0.16,
    bow: -0.61,
    width: 0.41,
    throw: -1.25,
    impact: 0.05,
  },
  vo = {
    span: 1.31,
    fall: -1.76,
    curl: -0.15,
    bow: 1.12,
    width: 0.54,
    throw: 1.28,
  },
  Io = {
    span: 0.47,
    fall: 0.96,
    curl: 0,
    bow: 0.83,
    width: 0.32,
    throw: 0.56,
  },
  /** @type {Map<string,typeof vo & {impact?:number}>} */
  map4 = new Map([
    ['gold-claw', $n],
    ['hunt-swipe', Jn],
    ['vice', Io],
    ['hunt-bite', Io],
    ['horn-hook', vo],
    ['furrows', Kn],
    ['mule-kick', hn],
  ])
for (let n of [
  'pounce',
  'bank-shot',
  'overrun',
  'compass-rose',
  'black-noon',
  'the-long-jump',
  'hunt-pounce',
])
  map4.set(n, z0)
for (let n of [
  'stone-skip',
  'fault-line',
  'thunderhead',
  'falling-leaf',
  'black-marble',
  'black-rain',
  'sunspots',
  'glass-house',
  'pinwheel',
])
  map4.set(n, Kn)
function Qr(/** @type {ReturnType<typeof Nr>} */ n) {
  let e = un(),
    vector3 = new Vector3(),
    t = [new Vector3(), new Vector3()],
    /** @type {E.Attack|null} */
    r,
    /** @type {typeof vo & {impact?:number}} */
    a,
    /** @type {number} */ angle,
    /** @type {number} */ i,
    /** @type {number} */ p,
    /** @type {boolean} */ l
  function h(/** @type {E.Attack} */ c, /** @type {Tracks} */ f, /** @type {number} */ y) {
    let v = c.elapsed - c.wind,
      u = map4.get(c.key)
    if (!u) return
    let w = v - (u.impact ?? 0)
    if (
      !(w < -0.218 || w > 0.39) &&
      (c !== r && ((r = c), (a = u), (i = y === 1 && u !== vo ? -1 : 1), (l = !1)), (p = w), !l)
    )
      if (((l = p >= 0), (angle = f.root.rotation.y), vector3.copy(f.root.position), u === Io))
        t[0].set(0, 0.36, 0).applyMatrix4(f.jaw.matrixWorld)
      else if (u === vo) t[0].set(0, 0.62, -0.37).applyMatrix4(f.head.matrixWorld)
      else
        for (let index = 0; index < 2; index++) {
          let paw = f.paws[(u === hn ? 2 : 0) + index]
          t[index].set(0, 0.345, -0.018).applyMatrix4(paw.toes[1].matrixWorld)
        }
  }
  function d(/** @type {THREE.Vector3} */ position2, /** @type {number} */ f, /** @type {number} */ y, /** @type {number} */ v) {
    let { span, fall, curl, bow, width } = a,
      S = a === $n || a === Jn,
      z = a === Io,
      P = p - Math.abs(y) * 0.023,
      fraction = smoothStep((P + 0.211) / 0.254),
      fraction2 = smoothStep((P - 0.035) / 0.32)
    if (fraction < 0.003 || fraction2 >= 1) return
    let k = 1 - (1 - clamp((P + 0.045) / 0.41)) ** 2,
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      C = (position2.x - vector3.x) * cosine - (position2.z - vector3.z) * sine,
      j = 0,
      W = Math.max(0.72, position2.y)
    S
      ? ((j = clamp((-f * C) / span, -0.6, 0.6)), (W = Math.max(0.82, position2.y + fall * j - curl * j * j)))
      : a === hn || a === vo
        ? ((j = -0.4), (W = position2.y - 0.16))
        : z || ((j = clamp((1.09 - position2.y) / fall, -0.59, 0.76)), (W = position2.y + fall * j))
    let I = (y === 0 ? 1 : 0.64) * smoothStep(fraction / 0.28),
      _ = S ? 0.414 : 0.32,
      L = a.throw * k
    for (let index = 0; index < Jt; index++) {
      let G = e[index],
        fraction3 = index / (Jt - 1),
        O = lerp(0.035 * Math.abs(y) + fraction2 * 0.79, fraction, fraction3),
        X = O * 2 - 1,
        Q = _ * y * (0.7 + 0.54 * Math.sin(Math.PI * O)),
        J = -span * (X - j) * f,
        Z = W - fall * X + curl * X * X,
        B = bow * (j * j - X * X) + L * (1 - 0.65 * X * X)
      ;(S
        ? ((Z += Q + 0.16 * k), (B += 0.51 * Q), (J -= 0.54 * k * f))
        : z
          ? ((J += f * 0.4), (Z = W + (y === 0 ? 0.91 : -0.65) * (0.68 - X)), (B += 0.31))
          : ((J += f * (Q + 0.29 * k)), (B += (a === hn ? -0.88 : 0.61) * (X - j) + 0.23 * Q)),
        G.p.set(position2.x + cosine * J + sine * B, Math.max(0.045, Z), position2.z - sine * J + cosine * B))
      let sine2 = Math.sin(Math.PI * fraction3)
      ;((G.u = O),
        (G.width = width * I * Math.sqrt(sine2) * (0.77 + 0.55 * fraction3) * (1 - 0.46 * fraction2)),
        (G.light = (1 - fraction2) * Math.min(1, fraction * 4) * Math.min(1, sine2 * 5.2)))
    }
    n.write(e, Jt, 2, v)
  }
  function g(/** @type {number} */ c, /** @type {E.Attack|null} */ f, /** @type {Tracks} */ y, /** @type {number} */ v) {
    if ((r && (p += c), f && h(f, y, v), !!r)) {
      if (p > 0.39 || (r !== f && p + (a.impact ?? 0) < -0.075)) return m()
      if (a === Jn || a === $n) {
        let u = t[i === 1 ? 0 : 1]
        ;(d(u, i, -1, 1), d(u, i, 1, 2), d(u, i, 0, 3))
      } else if (a === vo || (a === Kn && r.key !== 'furrows')) {
        let u = t[a === vo || i === 1 ? 0 : 1]
        ;(d(u, i, 1, 4), d(u, i, 0, 5))
      } else
        for (let index = 0; index < 2; index++) {
          let w = t[a === Io ? 0 : index]
          ;(d(w, index ? -1 : 1, 1, 6 + index), d(w, index ? -1 : 1, 0, 8 + index))
        }
    }
  }
  function m() {
    r = null
  }
  return {
    update: g,
    reset: m,
  }
}
var T0 = new Set(['pounce', 'hunt-pounce', 'bank-shot', 'black-noon', 'the-long-jump']),
  Zr = 8,
  Hr = 10,
  S0 = 4,
  /** @type {()=>E.Trail} */
  $r = () => ({
    data: un().map((n) => /** @type {E.TrailSample} */ ({
      ...n,
      anchor: /** @type {THREE.Vector3} */ (new Vector3()),
    })),
    length: 0,
  })
function Jr(/** @type {E.Trail} */ n, /** @type {THREE.Vector3} */ e, /** @type {number} */ power, /** @type {number} */ yaw, /** @type {number} */ life) {
  let { data, length } = n
  if (length && e.distanceToSquared(data[0].anchor) < 15e-6) return
  ;(length < 2 || data[1].age - data[0].age >= 0.016) && (data.unshift(/** @type {E.TrailSample} */ (data.pop())), (n.length = Math.min(length + 1, Jt)))
  let i = data[0]
  ;(i.anchor.copy(e), (i.age = 0), (i.power = power), (i.yaw = yaw), (i.life = life))
}
function Kr(/** @type {E.Trail} */ n, /** @type {number} */ e) {
  let { data } = n
  for (let index = 0; index < n.length; index++) data[index].age += e
  for (; n.length && data[n.length - 1].age >= data[n.length - 1].life;) n.length--
}
function ei(/** @type {THREE.Scene} */ n) {
  let e = Nr(n, Zr + Hr + S0),
    o = Qr(e),
    t = Array.from(
      {
        length: Zr,
      },
      $r,
    ),
    r = Array.from(
      {
        length: Hr,
      },
      $r,
    ),
    vector3 = new Vector3(),
    s = 0
  function i(/** @type {number} */ g, /** @type {THREE.Object3D} */ m, /** @type {number} */ c, /** @type {number} */ f, tail = !1) {
    let v = t[g]
    ;(vector3.set(0, c, -0.018).applyMatrix4(m.matrixWorld),
      (vector3.y = Math.max(vector3.y, 0.055)),
      Jr(v, vector3, f, 0, tail ? 0.27 : 0.176),
      (v.tail = tail))
  }
  function p(/** @type {number} */ g, /** @type {E.Attack|null} */ m, /** @type {Tracks} */ c, /** @type {number} */ f) {
    for (let y of t) Kr(y, g)
    if (m) {
      let { key, wind, elapsed } = m,
        w = elapsed - wind,
        b = elapsed / wind
      key === 'tail-scythe' && b > 0.7 && w <= 0.15 && i(0, c.tail, 0.326, 1, !0)
      let x = (key === 'gold-claw' || key === 'hunt-swipe') && b > 0.7 && w < (m.hunting ? 0.22 : 0.11),
        T = key === 'furrows' && b > 0.68 && w < 0.6,
        S = key === 'mule-kick' && b > 0.72 && w < 0.08,
        z = T0.has(key) && w > -0.34 && w < 0.042
      if (x || T || S || z) {
        let P = (x ? 1 : 0.76) * clamp((b - 0.68) * 6.5)
        for (let index = 0; index < (x ? 1 : 2); index++) {
          let paw = c.paws[index + (S ? 2 : x ? f : 0)]
          for (let index2 = 0; index2 < 4; index2++) i(index * 4 + index2, paw.toes[index2], S ? 0.318 : 0.347, P)
        }
      }
    }
    for (let index3 = 0; index3 < t.length; index3++) {
      let { data, length, tail } = t[index3]
      for (let index4 = 0; index4 < length; index4++) {
        let x = data[index4]
        ;(x.p.copy(x.anchor),
          (x.u = x.age / x.life),
          (x.light = x.power * (1 - x.u) * clamp((length - index4 - 1) / 1.8)),
          (x.width = (tail ? 0.47 : 0.078) * x.light))
      }
      e.write(data, length, tail ? 2 : 0, index3)
    }
  }
  function l(/** @type {number} */ g, /** @type {Tracks} */ m, /** @type {number} */ c, /** @type {E.Attack|null} */ f) {
    let flight = f?.flight,
      v = f?.key === 'headlong' || f?.key === 'hunt-rush' || f?.key === 'cutoff',
      u = Math.max(smoothStep((c - 2.4) / 5.7), flight ? 0.89 : 0, v ? 0.69 * smoothStep((c - 0.8) / 3) : 0)
    for (let index = 0; index < r.length; index++) {
      let b = r[index]
      Kr(b, g)
      let x = /** @type {Tracks["mane"][number]|undefined} */ (m.mane[index]),
        T = x ? null : m.paws[index - m.mane.length],
        S = index % 2 ? -1 : 1,
        bone = T ? T.ankle : /** @type {Tracks["mane"][number]} */ (x)(),
        P = Math.floor(index / 2)
      if (u > 0.035 && bone) {
        b.bone !== bone && ((b.length = 0), (b.bone = bone))
        let k = T ? smoothStep((T.point.y - 0.035) / 0.37) : 1,
          F = u * (T ? 0.17 + 0.83 * k : 1)
        vector3.setFromMatrixPosition(bone.matrixWorld)
        let A = T ? 0.18 + 0.1 * u : 0.37 + u * 0.21 - 0.052 * P + 0.028 * S
        Jr(b, vector3, F, m.root.rotation.y, Math.min(A, 9 / Math.max(1, c)))
      }
      let { data, length } = b
      for (let index2 = 0; index2 < length; index2++) {
        let F = data[index2],
          fraction = clamp(F.age / F.life)
        F.u = fraction
        let angle = fraction * (6.7 + 0.81 * P) - s * 8.6 + 1.99 * index,
          j = fraction * F.power * (T ? 0.67 : 1.32),
          W = S * j * (0.61 + 0.34 * Math.sin(angle)),
          I = -j * (0.73 + 0.13 * P),
          _ = j * (0.32 + 0.31 * Math.cos(angle * 1.39) + 0.14 * Math.sin(2.3 * angle)),
          cosine = Math.cos(F.yaw),
          sine = Math.sin(F.yaw)
        F.p.set(F.anchor.x + cosine * W + sine * I, Math.max(0.065, F.anchor.y + _), F.anchor.z - sine * W + cosine * I)
        let fraction2 = clamp((length - index2 - 1) / 3),
          Y = 0.86 + 0.14 * Math.sin(angle * 1.7)
        ;((F.light = F.power * (1 - smoothStep(fraction)) * fraction2),
          (F.width =
            (T ? 0.16 : 0.31 - 0.033 * P) * Y * Math.sqrt(F.light) * (0.67 + 0.6 * Math.sin(Math.PI * fraction))))
      }
      e.write(data, length, 1, index)
    }
  }
  function h(/** @type {number} */ g, /** @type {E.Frame} */ m, /** @type {Tracks} */ c, /** @type {number} */ f, /** @type {number} */ y) {
    if (m.hunt && !m.integrated) return d()
    ;((s += g), l(g, c, y, m.attack), o.update(g, m.attack, c, f), p(g, m.attack, c, f), e.finish(g))
  }
  function d() {
    for (let g of t) g.length = 0
    for (let g of r) ((g.length = 0), (g.bone = null))
    ;(o.reset(), e.finish(0))
  }
  return {
    update: h,
    reset: d,
  }
}
var smoothstep3 = ze.smoothstep
function oi(/** @type {ReturnType<typeof Yr>} */ n, /** @type {ReturnType<typeof Xr>} */ e) {
  let /** @type {boolean} */ o, /** @type {boolean} */ t, /** @type {number} */ r, /** @type {number} */ a, /** @type {boolean} */ s, /** @type {number} */ i, /** @type {number} */ p
  function l() {
    ;((o = t = s = !1), (a = r = i = p = 0))
  }
  function h(/** @type {E.Frame} */ m, /** @type {number} */ c, /** @type {number} */ f) {
    let { boss, battle, attack, phase } = m,
      b = boss.gait?.turning ?? 0
    if (
      ((t = battle?.freeze > 0),
      (o = phase === 'fight' && c > 0 && boss.y < 0.1 && !boss.gait?.airborne && !attack?.flight && !t),
      !o)
    )
      return
    p = Math.max(0, p - c)
    let x = Math.abs(b)
    if (((r = Math.max(smoothstep3(x, 1.75, 2.79), smoothstep3(x * f, 3.8, 6.45))), r < 0.12)) {
      ;((i += c), i > 0.125 && (a = 0))
      return
    }
    i = 0
    let T = -Math.sign(b)
    a !== T && ((a = T), (s = !1))
  }
  function d(/** @type {E.Frame} */ battle, /** @type {Paw} */ c, /** @type {boolean} */ f, /** @type {number} */ y) {
    if (!o || !c.front) return !1
    let { boss } = battle,
      { reaction, yaw } = boss,
      dragForce,
      angle,
      T
    if (reaction) {
      let { age, serial, broken, side, front } = reaction
      if (c.braced === reaction || (!broken && (reaction.power < 0.56 || reaction.support < 0.35))) return !1
      let A = Math.abs(side) < 0.18 ? (serial % 2 ? 1 : -1) : Math.sign(side),
        C = c.side === -A
      if (!broken && !C) return !1
      let j = broken && C,
        W = j ? 0.278 : 0.168
      if (age < W) return f && age > W - 0.05
      if (age > W + 0.105) return !1
      ;((c.braced = reaction),
        (dragForce = (0.38 + 0.36 * reaction.power) * (j ? 1.14 : broken ? 0.64 : 0.91)),
        (angle = yaw + Math.atan2(side, front) + Math.PI),
        (!broken || j) && (T = 'brace'))
    } else {
      if (s || p || r < 0.29 || c.side !== a || (!f && y < 0.43)) return !1
      ;((s = !0), (dragForce = 0.26 + 0.27 * r), (angle = yaw + a * Math.PI * 0.5), (T = 'scuff'))
    }
    let { sole, drag } = c
    return (
      e.kick(sole, Math.sin(angle), Math.cos(angle), dragForce),
      drag.copy(sole),
      (c.dragTime = 0.143),
      (c.dragForce = dragForce),
      T && (!p || T === 'brace') && (battle.emit(T, sole, 0.53 + 0.64 * dragForce), (p = T === 'brace' ? 0.37 : 0.26)),
      !0
    )
  }
  function g(/** @type {Paw} */ m, /** @type {number} */ c, /** @type {boolean} */ f) {
    if (m.dragTime <= 0 || t) return
    if (!o || !f) {
      m.dragTime = 0
      return
    }
    m.dragTime -= c
    let { drag, sole, dragForce } = m,
      w = sole.x - drag.x,
      b = sole.z - drag.z,
      magnitude = Math.hypot(w, b)
    magnitude < 0.055 ||
      magnitude > 0.52 ||
      (n.scrape(sole, w, b, magnitude, dragForce, !0),
      m.dragTime > 0.06 && magnitude > 0.095 && e.kick(sole, w, b, dragForce * 0.52, !0),
      drag.copy(sole))
  }
  return (
    l(),
    {
      update: h,
      brace: d,
      scrape: g,
      reset: l,
    }
  )
}
var Ue = () => new Vector3(),
  smoothstep4 = ze.smoothstep
function P0(/** @type {THREE.Object3D} */ root) {
  let e = (/** @type {string} */ p) => /** @type {THREE.Object3D} */ (root.getObjectByName(p)),
    paws2 = ['FL', 'FR', 'HL', 'HR'].map((p, index) => ({
      ankle: e('Paw_' + p),
      toes: [1, 2, 3, 4].map((h) => e('Toe' + h + '_' + p)),
      front: index < 2,
      side: index % 2 ? -1 : 1,
      drag: Ue(),
      dragTime: 0,
      dragForce: 0,
      braced: /** @type {E.Frame['boss']['reaction']} */ (null),
      point: Ue(),
      last: Ue(),
      sole: Ue(),
      planted: !1,
      airborne: !1,
      skid: 0,
      swing: 0,
      descent: 0,
      plantAge: 0,
      braking: 0,
    })),
    chest = e('Chest'),
    jaw = e('Jaw') ?? chest,
    head = e('Head') ?? chest
  function s(/** @type {string} */ p, /** @type {string} */ l) {
    let h = e('Thread_' + p),
      d = e('Lock_' + p),
      g = e('Wave_' + l)
    return () => (d?.scale.x < 0.03 ? g : h)
  }
  let mane = [
    s('03', '01_L'),
    s('04', '01_R'),
    s('13', '03_L'),
    s('14', '03_R'),
    s('21', '00_L'),
    s('22', '00_R'),
  ]
  return {
    root,
    paws: /** @type {(typeof paws2[number] & {drop:number})[]} */ (paws2),
    tail: e('Tail_17'),
    chest,
    hips: e('Pelvis'),
    mane,
    jaw,
    head,
    place: A0(root),
  }
}
function A0(/** @type {THREE.Object3D} */ n) {
  let objectByName = /** @type {THREE.Object3D} */ (n.getObjectByName('Chest')),
    o = /** @type {E.Fur[]} */ (n
      .getObjectsByProperty('isSkinnedMesh', !0))
      .filter((d) => d.visible && ['Coat', 'Porcelain'].includes(d.material.name)),
    /** @type {[THREE.Object3D,number][]} */
    t = [
      [n.getObjectByName('Head') ?? objectByName, 0.77],
      [objectByName, 1.05],
      [/** @type {THREE.Object3D} */ (n.getObjectByName('Pelvis')), 0.78],
    ],
    position2 = Ue(),
    a = Ue(),
    position3 = Ue(),
    i = Ue(),
    position4 = Ue()
  function l(/** @type {E.Hit} */ d, /** @type {E.Actor} */ g, /** @type {E.Frame['profile']} */ m) {
    g.chest ? i.copy(g.chest) : i.set(g.x, g.y + 1.3, g.z)
    let c = 1 / 0,
      joint
    for (let [T, S] of t) {
      ;(position2.setFromMatrixPosition(T.matrixWorld), a.subVectors(i, position2))
      let z = a.length()
      z - S >= c || ((joint = T), (c = z - S), position3.copy(position2).addScaledVector(a.normalize(), Math.min(S, z * 0.85)))
    }
    let y = {
      ...d,
      x: position3.x,
      y: position3.y,
      z: position3.z,
      joint,
    }
    if (!m || !d.impact || !o.length) return y
    let { side, overhead } = d.impact,
      angle = g.displayYaw ?? g.yaw,
      b = d.kind === 'bolt' || overhead ? 0 : (side ?? 0) * 0.145
    ;(position2.copy(position3),
      (position2.x += Math.cos(angle) * b),
      (position2.z -= Math.sin(angle) * b),
      (position2.y += overhead ? 0.3 : Math.max(-0.25, Math.min(0.25, (d.y - position2.y) * 0.54))))
    let x = 1.21
    for (let coat of o) {
      let S = coat.geometry.attributes.position.count,
        z = Math.ceil(S / (coat.material.name === 'Coat' ? 256 : 64))
      for (let vertex = 0; vertex < S; vertex += z) {
        coat.getVertexPosition(vertex, position4).applyMatrix4(coat.matrixWorld)
        let V = position4.distanceToSquared(position2)
        V >= x || ((x = V), (y.coat = coat), (y.vertex = vertex), (y.x = position4.x), (y.y = position4.y), (y.z = position4.z))
      }
    }
    return y
  }
  /** @type {E.Hit[]} */
  let h = []
  return function (/** @type {E.Frame} */ g, /** @type {E.Slash} */ m) {
    let { boss, player, battle } = g
    ;(boss.chest?.setFromMatrixPosition(objectByName.matrixWorld), (h.length = 0))
    for (let event of battle.events)
      if (!(g.hunt && event.actor === boss && event.kind === 'death'))
        if (
          event.kind === 'parry' &&
          boss.motion === 'countered' &&
          m &&
          Math.hypot(m.tip.x - player.x, m.tip.z - player.z) < 1.6
        )
          h.push({
            ...event,
            x: m.tip.x,
            y: m.tip.y,
            z: m.tip.z,
          })
        else if (
          (event.kind === 'hit' ||
            event.kind === 'heavy' ||
            event.kind === 'bolt' ||
            event.kind === 'cut' ||
            event.kind === 'finish') &&
          (event.actor === player || event.actor?.side === 'hero') &&
          Math.hypot(event.x - boss.x, event.z - boss.z) < 0.61
        )
          h.push(l(event, event.actor, g.profile))
        else if (event.kind === 'hurt' || event.kind === 'parry') {
          player.chest ? position2.copy(player.chest) : position2.set(player.x, player.y + 1.18, player.z)
          let u = event.kind === 'parry' ? 0.49 : 0.15
          h.push({
            ...event,
            x: position2.x + Math.sin(player.yaw) * u,
            y: position2.y,
            z: position2.z + Math.cos(player.yaw) * u,
          })
        } else h.push(event)
    return h
  }
}
function ni(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {()=>number} */ o) {
  let { floorAt } = e,
    r = Yr(n, e),
    a = Xr(n, e, o),
    s = oi(r, a),
    i = ei(n),
    p = Ue(),
    position2 = Ue(),
    h = Ue(),
    position3 = Ue(),
    position4 = Ue(),
    m = Ue(),
    from = Ue(),
    f = Ue(),
    y = {
      tip: Ue(),
      velocity: Ue(),
    },
    /** @type {Tracks} */
    v,
    u = !1,
    w = !1,
    b = 0
  function x(/** @type {E.Position} */ A, /** @type {number} */ C, /** @type {number} */ j, /** @type {number} */ W, /** @type {number} */ I, /** @type {number} */ _) {
    let L = floorAt(A.x, A.z)
    if (L === null) return
    let R = Math.max(0, A.y - L - _),
      G = 1 + R * 0.19
    r.draw(A.x, A.z, L, C, j * G, W * G, I / (1 + R * R * 1.45))
  }
  function T(/** @type {E.Frame['player']} */ A, /** @type {E.Frame['grab']} */ C) {
    if (!C) return x(A, A.yaw, 1.88, 1.48, 0.69, 0)
    let { point, age, release, land } = C,
      L = smoothstep4(age, release, land - 0.1),
      R = C.phase === 'ground' ? (1 - smoothstep4(point.y, 0.4, 1.17)) * (1 - C.getUp) : L,
      G = A.yaw + angleDelta(A.yaw, C.yaw + Math.PI) * R,
      Y = smoothstep4(age, 0, 0.16) * (1 - L),
      O = 1.18 - 0.85 * R - 0.43 * Y
    x(point, G, 1.88 - 0.22 * R, 1.48 + 1.41 * R, 0.69 + 0.16 * R, O)
  }
  function S(/** @type {Paw} */ A, /** @type {E.Frame} */ battle, /** @type {number} */ j, /** @type {number} */ W, /** @type {boolean} */ I, /** @type {number} */ _) {
    let { front, sole } = A,
      G = smoothstep4(j, 1, 10),
      Y = smoothstep4(W, 0.7, 7.7),
      O = (front ? 1 : 0.8) * (0.18 + 0.42 * G + 0.28 * Y + 0.21 * _),
      X = I ? (front ? 0.55 : 0.32) + 0.23 * Y : O * 0.22,
      Q = front && _ > 0.32,
      J = Q ? 1 : -1
    if (
      ((I || j > 1.55 || Y > 0.4) && a.kick(sole, position2.x * J, position2.z * J, X),
      battle.emit(I ? 'landing' : 'pad', sole, I ? X : O),
      Q)
    ) {
      let B = 0.08 + 0.22 * _,
        K = B / Math.max(0.001, Math.hypot(position2.x, position2.z))
      ;(r.scrape(sole, position2.x * K, position2.z * K, B, _ * 0.76), a.kick(sole, position2.x, position2.z, 0.4 * _, !0), battle.emit('skid', sole, _))
    }
    if (!I) return 0
    A.braking = 0.22
    let magnitude = Math.hypot(sole.x - battle.player.x, sole.z - battle.player.z)
    return (front ? 0.072 : 0.026) * X * (1 - smoothstep4(magnitude, 4, 19))
  }
  function z(/** @type {Paw} */ A, /** @type {E.Frame} */ battle, /** @type {number} */ j, /** @type {number} */ W, /** @type {boolean} */ I) {
    let { front, toes, ankle, last, sole } = A
    ;(position4.set(0, 0.054, front ? 0.15 : 0.14).applyMatrix4(ankle.matrixWorld),
      m.set(0, 0.18, 0.065).applyMatrix4(toes[1].matrixWorld),
      from.set(0, 0.18, 0.065).applyMatrix4(toes[2].matrixWorld),
      m.lerp(from, 0.5))
    let O = A.point.lerpVectors(position4, m, 0.46)
    O.y = Math.min(position4.y, m.y)
    let X = floorAt(O.x, O.z),
      Q = X === null ? 1 / 0 : O.y - X,
      planted = Q < (A.planted ? 0.097 : 0.041) && Q > -0.36,
      angle = Math.atan2(m.x - position4.x, m.z - position4.z),
      B = Math.max(0, Q),
      K = (front ? 1 : 0.91) + B * 0.65
    Q > -0.36 && B < 0.56 && r.draw(O.x, O.z, X, angle, K, K * 1.44, 0.79 / (1 + 51 * B * B))
    let oe = O.x - last.x,
      ne = O.z - last.z,
      magnitude = Math.hypot(oe, ne),
      N = magnitude / Math.max(0.001, j),
      se = (last.y - O.y) / Math.max(0.001, j),
      $ = planted && !A.planted,
      H = battle.hunt && battle.phase !== 'entry',
      ee = H && $ && A.airborne
    !u || planted ? (A.airborne = !1) : H && battle.boss.y > 0.14 && (A.airborne = !0)
    let ce = u ? A.swing : 0,
      drop = u ? Math.max(0, se, A.descent * Math.exp(-j * 8)) : 0,
      pe = 0
    if (
      ((A.plantAge += j),
      (A.braking = Math.max(0, A.braking - j)),
      planted && sole.set(O.x, /** @type {number} */ (X), O.z),
      $ && (A.drop = drop),
      u && j > 0 && magnitude < 3 && battle.boss.y > -0.32)
    ) {
      let $e = H ? smoothstep4(-battle.hunt.accel, 2.1, 6.9) * smoothstep4(W, 1.6, 5.5) : 0,
        _e = $ && A.plantAge > 0.092
      if (planted && !ee && s.brace(battle, A, _e, N)) A.plantAge = 0
      else if (H && (ee || (_e && (ce > 0.09 || W > 1.6)))) ((A.plantAge = 0), (pe = S(A, battle, W, drop, ee, $e)))
      else if (!H && _e && (drop > 0.67 || W > 1.6 || ce > 0.87)) {
        A.plantAge = 0
        let Oe = ce >= 0.87 && !I,
          We = Oe
            ? (front ? 0.74 : 0.46) + 0.26 * smoothstep4(drop, 1, 13)
            : 0.075 + 0.087 * smoothstep4(W, 1.4, 9.7) + 0.095 * smoothstep4(drop, 1, 6)
        ;(a.kick(sole, W > 1 ? -position2.x : -oe, W > 1 ? -position2.z : -ne, We),
          Oe && ((A.braking = 0.29), (pe = (front ? 0.059 : 0.026) * We)))
      }
      let ve = battle.attack?.key === 'furrows' && front && battle.attack.live,
        Se = A.braking > 0 || (H ? $e > 0.3 : !I && W > 2 && battle.attack?.live),
        Je = planted && A.planted && A.dragTime <= 0 && ((Se && N > 2.7) || ve)
      if ((s.scrape(A, j, planted), Je && magnitude > 0.012)) {
        let Oe = ve ? 0.93 : 0.22 + 0.54 * smoothstep4(N, 3, 11)
        ;(r.scrape(sole, oe, ne, magnitude, Oe),
          (A.skid += magnitude),
          A.skid > 0.205 &&
            (a.kick(sole, H ? oe : -oe, H ? ne : -ne, Oe * 0.56, !0), H && battle.emit('skid', sole, Oe), (A.skid = 0)))
      } else A.skid = 0
    }
    A.planted = planted
    let ke = battle.boss.motion === 'leap' && battle.boss.motionTime > 0.57,
      Le = X === null ? (ke ? O.y : 0) : Q
    return ((A.descent = planted ? 0 : drop), (A.swing = planted ? 0 : Math.max(ce, Le)), last.copy(O), pe)
  }
  function P(/** @type {number} */ A, /** @type {E.Attack|null} */ C) {
    let j = C?.key === 'tail-scythe' && C.elapsed > C.wind * 0.6,
      W = h.set(0, 0.326, 0).applyMatrix4(v.tail.matrixWorld),
      I = W.x - position3.x,
      _ = W.z - position3.z,
      magnitude = Math.hypot(I, _)
    ;(j &&
      w &&
      W.y < 0.21 &&
      magnitude < 2.8 &&
      magnitude > A * 1.8 &&
      (f.set(W.x, 0, W.z),
      r.scrape(f, I, _, magnitude, 0.57),
      (b += magnitude),
      b > 0.53 && (a.kick(f, -I, -_, 0.27, !0), (b = 0))),
      position3.copy(W),
      (w = j))
  }
  function V(/** @type {number} */ A, /** @type {E.Frame} */ C, /** @type {E.Model|undefined} */ j) {
    let { player, boss, attack } = C
    T(player, C.grab)
    let L = 0
    if (j?.root) {
      v?.root !== j.root && ((v = P0(j.root)), (u = !1))
      let R = j.root.position
      position2.subVectors(R, p)
      let G = Math.hypot(position2.x, position2.z) / Math.max(A, 0.001)
      ;(position2.lengthSq() > 14 && (u = !1), u ? s.update(C, A, G) : s.reset())
      let Y = attack?.running || boss.motion === 'run' || boss.motion === 'walk' || boss.motion === 'lock07'
      ;(f.setFromMatrixPosition(v.chest.matrixWorld),
        x(f, boss.yaw, 3.5, 4.38, 0.44, 1.52),
        f.setFromMatrixPosition(v.hips.matrixWorld),
        x(f, boss.yaw, 2.53, 3.34, 0.35, 1.55))
      for (let paw of v.paws) L = Math.max(L, z(paw, C, A, G, Y))
      let O = (attack ?? C.hunt?.last)?.side === -1 ? 1 : 0
      ;(f.set(0, 0.345, -0.018).applyMatrix4(v.paws[O].toes[1].matrixWorld),
        (f.y = Math.max(f.y, 0.055)),
        u && A > 0 && f.distanceToSquared(y.tip) > 1e-6
          ? y.velocity.subVectors(f, y.tip).normalize()
          : u || y.velocity.set(0, 0, 0),
        y.tip.copy(f),
        u || i.reset(),
        i.update(A, C, v, O, u ? G : 0),
        P(A, attack),
        p.copy(R),
        (u = !0))
    } else (u && i.reset(), (u = !1), x(boss, boss.yaw, 4.8, 7, 0.62, 0))
    return (r.finish(A), a.update(A), L)
  }
  function M() {
    return u ? y : null
  }
  function k(/** @type {E.Frame} */ A) {
    return u ? v.place(A, y) : A.battle.events
  }
  function F() {
    ;(s.reset(), i.reset(), r.reset(), a.reset(), (u = w = !1), (/** @type {Tracks|null} */ (v) = null), (b = 0))
  }
  return {
    update: V,
    slash: M,
    events: k,
    reset: F,
    scatter: a.kick,
    scrape: r.scrape,
    get paws() {
      return u ? v.paws : null
    },
  }
}
var V0 = vertexSource6,
  C0 =
    Te +
    `
  varying vec2 p;
  varying vec4 state, ink;
  varying float weight;

  float cut(vec2 q,float width,float bend){
    float curve=q.y+bend*q.x*q.x;
    float taper=1.-smoothstep(.12,1.,abs(q.x));
    return wisp(curve,width*taper)*taper;
  }

  void main(){
    float age=state.y;
    if(age>=1.)discard;
    float seed=state.z;
    float decay=1.-age;
    vec3 tint=ink.rgb;
    vec3 white=vec3(1.,.92,.78);
    float alpha;
    vec3 color;
    if(state.x<.5){
      float r=length(p);
      if(r>1.)discard;
      vec2 dir=p/max(.001,r);
      float cracks=wind(dir*4.1+seed);
      float noise=wind(13.*p+cracks*2.2+seed);
      float ridge=.13+.73*(1.-decay*decay);
      float wave=(r-ridge)+(.074*cracks+.056*noise-.061);
      float front=wisp(wave,.033+.017*cracks)+.58*wisp(wave+.117,.013);
      float fracture=smoothstep(.22,.56,cracks+.18*noise);
      float shock=front*fracture*decay*(.56+.44*weight);
      float burst=exp(-6.7*r)*pow(decay,2.)*(1.+cracks);
      float flare=exp(-18.*r*r)*decay;
      float flicker=smoothstep(.16,.52,noise+.34*decay);
      vec2 q=p/(.57+.47*smoothstep(0.,.35,age));
      float slash=cut(q,.046*decay,.12);
      float split=cut(q+vec2(.14,-.093),.016,-.084);
      float crossCut=cut(q.yx*1.19,.039*decay,-.17);
      if(ink.w==1.){
        slash+=cut(q+vec2(-.07,.117),.024*decay,.21);
        crossCut*=.31;
      }
      if(ink.w==2.) {
        shock*=1.28;
        crossCut*=1.41;
        split+=cut(q.yx+vec2(.08,.13),.024,.19);
      }
      if(ink.w==3.){
        tint=mix(tint,vec3(.13,.72,1.),smoothstep(-.09,.13,q.y));
        split+=cut(q+vec2(-.16,.112),.02,.22);
        crossCut+=cut(q.yx+vec2(.03,-.18),.022,-.26);
      }
      if(ink.w==4.) {
        slash*=.41;
        split*=.25;
        burst*=1.4;
      }
      if(ink.w==5.){
        // A short broken rim catches the hit. The lit edge peels away
        // before the weapon's own trail has finished drawing.
        shock*=.35+.64*weight;
        burst*=.66;
        flare*=.48;
        slash*=.46;
        crossCut*=.16;
        split*=.24;
      }
      float tear=(slash+.71*split+.91*crossCut)*decay*flicker;
      float flash=tear+1.67*burst+.53*shock;
      vec3 core=white*(5.5*flash+1.1*flare*decay);
      color=tint*(2.33*flare+3.7*shock+1.25*tear)+core;
      alpha=burst+1.35*tear+.92*shock+.53*flare;
      alpha*=1.-smoothstep(.84,1.,r);
    } else if(state.x<1.5) {
      float n=wind(vec2(p.x*3.+seed,p.y*2.-age*4.));
      float curve=p.y+.21*p.x*p.x+.23*(n-.5);
      float taper=1.-smoothstep(.33,1.,abs(p.x));
      float spine=wisp(curve,.19*taper);
      float ghost=wisp(curve-.43,.056)*n;
      float plume=exp(-3.5*abs(curve))*(.3+n);
      color=tint*(plume*2.4+1.2)+white*spine*3.9;
      alpha=(spine+ghost+.57*plume)*taper*decay;
    } else if(state.x>2.5){
      float arc=sin(seed)*.56*(1.-p.x*p.x);
      float line=abs(p.y-arc);
      float taper=1.-smoothstep(.29,1.,abs(p.x));
      float thread=1.-smoothstep(.015,.08+fwidth(line)*.8,line);
      color=mix(tint,white,.35*decay)*2.6;
      alpha=thread*taper*smoothstep(.04,.65,decay);
    } else {
      float d=abs(p.x*.91)+abs(p.y);
      float live=smoothstep(.06,.49,decay);
      color=tint*(2.4+4.6*decay)+white*3.6*decay*decay;
      alpha=live*(1.-smoothstep(.23,1.,d));
    }
    if(ink.w==5.) color*=vec3(.95,.79,.48);
    gl_FragColor=vec4(color,clamp(alpha,0.,1.)*state.w);
    #include <colorspace_fragment>
  }`
function si(/** @type {THREE.Scene} */ n, /** @type {number} */ e, /** @type {boolean} */ o) {
  let t = o ? 14 : 54,
    instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new ge(2, 2)
  ;(instancedBufferGeometry.setIndex(geometry.index), instancedBufferGeometry.setAttribute('position', geometry.attributes.position))
  let s = ['center', 'birth', 'strike', 'pigment'].map((m) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(e * 4), 4, !1, t)
      return (instancedBufferGeometry.setAttribute(m, instancedBufferAttribute.setUsage(Re)), instancedBufferAttribute)
    }),
    [i, p, l, h] = s,
    shaderMaterial = new ShaderMaterial({
      defines: {
        COUNT: t + '.0',
      },
      vertexShader: V0,
      fragmentShader: C0,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      blending: De,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return (
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    (mesh.name = 'Contact flares'),
    (mesh.renderOrder = 9),
    n.add(mesh),
    (/** @type {E.Flash[]} */ m) => {
      let c = 0
      for (let { at: position2, start, dir, seed, age, profile } of m)
        age > 0.63 ||
          (i.setXYZW(c, position2.x, position2.y, position2.z, age),
          p.setXYZW(c, start.x, start.y, start.z, seed),
          l.setXYZW(c, dir.x, dir.y, dir.z, profile.size * (o ? 0.66 : 1)),
          h.setXYZW(c++, ...profile.tint, profile.kind))
      if (((instancedBufferGeometry.instanceCount = c * t), (mesh.visible = c > 0), c)) for (let f of s) f.needsUpdate = !0
    }
  )
}

export { ni, si }
