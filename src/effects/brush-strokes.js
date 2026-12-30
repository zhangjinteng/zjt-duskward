// 笔触几何通过顶点属性和索引缓冲提交。每帧只绘制实际写入的范围，避免复用上帧残留数据。
/** @import * as THREE from 'three' */
/** @import * as Wm from '../skills/weapon-motions/contracts.ts' */
/** @import * as Rig from './rig.ts' */
/** @import * as Lib from '../animation/library.ts' */
/** @import * as Fx from './contracts.ts' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as IdleTypes from '../animation/idle.ts' */
import {
  Cb as rn,
  Db as sn,
  Eb as ze,
  Fb as an,
  Fc as C,
  Gc as Vector2,
  Hc as Quaternion,
  Ic as Vector3,
  Jd as fn,
  Ma as on,
  Od as pn,
  Pd as hn,
  Qc as Matrix4,
  Rd as un,
  Tc as Group,
  Wd as mn,
  Zc as BufferAttribute,
  ae as MeshStandardMaterial,
  fd as BufferGeometry,
  gd as InterleavedBuffer,
  ge as MeshDepthMaterial,
  hd as InterleavedBufferAttribute,
  l as Ze,
  m as se,
  nd as Mesh,
  oa as en,
  qa as nn,
  qd as DataTexture,
  ue as PointLight,
} from '../vendor/three-webgl.js'
import {
  isHero,
  isEcho,
  createActor,
  setClip,
  clamp,
  lerp,
  angleDelta,
  smoothStep,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.ts'
import { weaponRegistry, isDeferredWeapon, weaponLook } from '../config/rules.js'
import { kt, Ct, dt, fe } from './brush-strokes/buffers.js'

var Tt = (/** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e) => smoothStep((t - n) / (e - n)),
  vo = (/** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ r) => Tt(t, n, e) * Tt(t, r, o),
  vector3 = new Vector3(0, 1, 0),
  vector32 = new Vector3(1, 0, 0)
function vt(/** @type {number} */ t) {
  let n = Math.imul((t + 1) | 0, 73244475)
  return ((n = Math.imul(n ^ (n >>> 16), 73244475)), ((n ^ (n >>> 16)) >>> 0) / 4294967296)
}
var Zt = 34,
  ko = 0.0015,
  array = new Array(2048)
function Mo(/** @type {number} */ seed) {
  let n = seed & (array.length - 1),
    position = (array[n] ??= {})
  if (position.seed === seed) return position
  position.seed = seed
  let angle = TAU * vt(seed)
  position.y = vt(seed + 1) * 2 - 1
  let root = Math.sqrt(1 - position.y * position.y)
  return (
    (position.x = Math.sin(angle) * root),
    (position.z = Math.cos(angle) * root),
    (position.speed = 0.22 + 0.78 * vt(seed + 2)),
    (position.life = 0.35 + 0.65 * vt(seed + 3)),
    (position.tail = 0.011 + 0.066 * vt(seed + 4) ** 3),
    (position.width = 0.004 + 0.017 * vt(seed + 5) ** 3),
    (position.delay = vt(seed + 6) * 0.065),
    (position.power = 0.63 + vt(seed + 7) * 2.6),
    position
  )
}
/** @typedef {InstanceType<typeof _n> & {t:number}} ActiveTrail */
var _n = class {
  constructor(/** @type {THREE.Object3D} */ n) {
    ;((this.group = new Group()),
      (this.group.name = 'Skill preview'),
      (this.light = new Ct(this.group, 2400)),
      (this.veil = new fe(this.group)),
      (this.lamp = new PointLight(16777215, 0, 5, 2)),
      this.group.add(this.lamp),
      n.add(this.group),
      (this.rotation = new Quaternion()),
      (this.floorY = 0),
      (this.vectors = /** @type {THREE.Vector3[]} */ ([])),
      (this.frames = /** @type {Wm.Frame[]} */ ([])),
      (this.trailKeys = /** @type {Fx.Snapshot[]} */ ([])),
      (this.trailCache = /** @type {Map<number,Fx.Snapshot>} */ (new Map())),
      (this.trailFrames = /** @type {Fx.Snapshot[]} */ ([])))
  }
  begin(/** @type {BoundariesTypes.TrailCamera} */ n, /** @type {Wm.Track|null} */ track, /** @type {number} */ o, /** @type {boolean|undefined} */ reduced, /** @type {number} */ strength, /** @type {number | false} */ held) {
    return track === this.track &&
      this.t === o &&
      this.reduced === reduced &&
      this.strength === strength &&
      this.held === held &&
      this.light.eye.equals(n.position) &&
      this.rotation.equals(n.quaternion)
      ? !1
      : (this.rotation.copy(n.quaternion),
        (this.strength = strength),
        (this.held = held),
        (this.vectorIndex = this.frameIndex = 0),
        track !== this.track && this.trailCache.clear(),
        (/** @type {Wm.Track|null|undefined} */ (this.track) = /** @type {Wm.Track|null} */ (track)),
        (this.t = o),
        (this.reduced = reduced),
        (this.kick = 0),
        (this.lamp.intensity = 0),
        (this.group.visible = !0),
        this.light.begin(n, o),
        this.veil.begin(n, o),
        (this.current = track ? this.at(o) : null),
        !0)
  }
  end(n = 1) {
    if (n < 1) {
      for (let e of [this.light, this.veil]) {
        let {
          data,
          count,
          buffer: { stride },
        } = e
        for (let a = 3; a < count * stride; a += stride) ((data[a] *= n), (data[a + 1] *= n), (data[a + 2] *= n))
        n || (e.count = 0)
      }
      ;((this.lamp.intensity *= n), (/** @type {number} */ (this.kick) *= n))
    }
    ;(this.light.end(), this.veil.end())
  }
  clear() {
    ;((this.track = /** @type {Wm.Track|null|undefined} */ (null)), (this.group.visible = !1), (this.lamp.intensity = 0))
  }
  dispose() {
    this.group.removeFromParent()
    for (let { mesh } of [this.light, this.veil]) (mesh.geometry.dispose(), mesh.material.dispose())
    this.lamp.dispose()
  }
  v(n = 0, e = 0, o = 0) {
    return (this.vectors[/** @type {number} */ (this.vectorIndex)++] ??= new Vector3()).set(n, e, o)
  }
  offset(/** @type {THREE.Vector3Like} */ n, /** @type {THREE.Vector3Like} */ e, /** @type {number} */ o) {
    return this.v().copy(n).addScaledVector(e, o)
  }
  floor(/** @type {IdleTypes.PlanarPoint} */ position, e = 0.016) {
    return this.v(position.x, this.floorY + e, position.z)
  }
  point(/** @type {number} */ n, /** @type {keyof Wm.Frame} */ e, o = this.v()) {
    return /** @type {Fx.MotionTrack} */ (this.track).point(n, e, o)
  }
  at(/** @type {number} */ n) {
    let e = /** @type {number} */ (this.frameIndex)++
    return (this.frames[e] = /** @type {Wm.Track} */ (this.track).sample(n, this.frames[e]))
  }
  illuminate(/** @type {THREE.Vector3Like} */ n, /** @type {Wm.RGB} */ e, /** @type {number} */ intensity) {
    intensity < this.lamp.intensity ||
      (this.lamp.position.copy(n), this.lamp.color.fromArray(e), (this.lamp.intensity = intensity))
  }
  line(/** @type {THREE.Vector3Like} */ n, /** @type {THREE.Vector3Like} */ e, /** @type {number} */ o, /** @type {Wm.RGB} */ r, /** @type {number} */ i) {
    i >= 0.001 && o && this.light.line(n, e, o, r, i, kt.beam)
  }
  glint(/** @type {THREE.Vector3Like} */ n, /** @type {number} */ e, /** @type {Wm.RGB} */ o, /** @type {number} */ r) {
    r < 0.001 ||
      !e ||
      (this.light.flare(n, e * 0.8, e * 0.8, o, r * 0.24),
      this.light.flare(n, e * 0.74, e * 0.74, o, r, kt.star),
      this.light.flare(n, e * 1.8, e * 0.046, o, r * 0.87))
  }
  flash(/** @type {THREE.Vector3Like} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {Wm.RGB} */ r) {
    if (e < 0 || e > 0.46) return
    let i = (1 - easeOutCubic(e / 0.46)) * (this.reduced ? 0.26 : 1)
    if (
      (this.illuminate(n, r, o * i * 2.45), this.glint(n, o * (0.25 + 0.28 * i), r, 1.61 * i), !this.reduced)
    ) {
      let a = o * (0.39 + 0.82 * easeOutCubic(e / 0.39))
      this.veil.flare(n, a, a, r, i, dt.impact, e)
    }
    /** @type {number} */ (this.kick) = Math.max(/** @type {number} */ (this.kick), o * i)
  }
  mist(/** @type {THREE.Vector3Like} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {Wm.RGB} */ r, i = 12) {
    if (!(e <= 0 || e >= 1.2 || !o || this.reduced))
      for (let index = 0; index < i; index++) {
        let angle = index * 2.4,
          progress = e / (0.63 + vt(index + 300) * 0.57),
          l = vo(progress, 0, 0.13, 0.27, 1)
        if (!l) continue
        let p = o * (0.3 + vt(index + 60) * 0.77) * easeOutCubic(progress),
          f = o * (0.08 + 0.25 * progress) * (0.75 + vt(index)),
          u = this.v(Math.sin(angle) * p, f * 0.45, Math.cos(angle) * p).add(n)
        ;((u.y = Math.max(u.y, f * 0.97)), this.veil.flare(u, f * 1.65, f, r, 0.83 * l, dt.mist, index * 3))
      }
  }
  burst(
    /** @type {THREE.Vector3Like} */ n,
    /** @type {number} */ e,
    /** @type {Wm.RGB} */ o,
    /** @type {number} */ r,
    /** @type {number} */ i,
    /** @type {NonNullable<Parameters<Wm.Fx["burst"]>[5]>} */ { axis, spread = 1, lift = 0.35, gravity = 6, life = 0.86, size = 1, seed = 0 } = {},
  ) {
    if (e <= 0 || e >= life || !size) return
    let m = this.v(),
      h = this.v(),
      g = this.v()
    for (let x = 0; x < r; x += this.reduced ? 4 : 1) {
      let position = Mo(seed + x * 11),
        w = e - position.delay,
        b = w / (life * position.life)
      if (b < 0 || b > 1) continue
      ;(g.set(position.x, position.y + lift, position.z).multiplyScalar(spread), axis && g.add(axis), g.multiplyScalar(i * position.speed))
      let v = w / (1 + w * 1.65)
      if ((h.copy(n).addScaledVector(g, v), (h.y -= gravity * w * w), h.y < 0)) continue
      let y = position.width * size,
        M = Math.min(w * 0.65, position.tail * (1 - b * 0.94))
      ;(m.copy(h).addScaledVector(g, -M / (1 + w * 1.65) ** 2), (m.y += 2 * gravity * w * M))
      let z = Tt(w, 0, 0.056) * (1 - b * b) * position.power
      ;(this.light.line(m, h, y, o, z * 1.22),
        x % 7 === 0 && this.light.flare(h, y * 5, y * 5, o, z * 0.56, kt.star))
    }
  }
  wave(/** @type {THREE.Vector3Like} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ r, /** @type {Wm.RGB} */ i, a = 1) {
    if (e < 0 || e >= r) return
    let progress = e / r
    this.veil.disc(n, o * (0.08 + 0.92 * easeOutCubic(progress)), i, a * (1 - progress) ** 1.55, dt.surge, progress)
  }
  arc(/** @type {THREE.Vector3Like} */ n, /** @type {THREE.Vector3Like} */ e, /** @type {number} */ o, /** @type {number} */ r, /** @type {number} */ i, /** @type {number} */ a, /** @type {Wm.RGB} */ c, /** @type {number} */ s, l = 48) {
    if (s < 0.001 || !o || !i || !a) return
    let p = this.v()
        .crossVectors(e, Math.abs(e.y) > 0.98 ? vector32 : vector3)
        .normalize(),
      f = this.v().crossVectors(e, p).normalize(),
      u = this.v(),
      m = this.v(),
      h = this.v(),
      g = this.v(),
      x = this.v(),
      k = this.v(),
      w = this.v(),
      b = this.v(),
      v = Math.min(l, Math.max(10, Math.ceil(Math.abs(i) * Math.sqrt(Math.abs(o) / (8 * ko)))))
    for (let index = 0; index <= v; index++) {
      let M = index / v,
        angle = r + i * M,
        cosine = Math.cos(angle),
        sine = Math.sin(angle)
      ;(u
        .copy(n)
        .addScaledVector(p, o * cosine)
        .addScaledVector(f, o * sine),
        m.copy(f).multiplyScalar(cosine).addScaledVector(p, -sine),
        h.crossVectors(m, g.subVectors(this.light.eye, u)).setLength(a * Math.sin(Math.PI * M)),
        w.subVectors(u, h),
        b.addVectors(u, h),
        index && this.light.quad(x, w, b, k, c, s, kt.beam),
        x.copy(w),
        k.copy(b))
    }
  }
  /** @this {ActiveTrail} */
  trail(/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ r, /** @type {Wm.RGB} */ i, a = 1, c = !1) {
    if (this.t <= n || this.t >= e + o) return
    let s = Math.min(e, this.t),
      l = Math.max(n, this.t - o),
      p = Math.max(16, Math.ceil((s - l) * 340)),
      fraction = clamp((this.t - e) / o),
      u = a * (1 - fraction) ** 1.42 * Tt(this.t, n, n + 0.042)
    if (u < 0.001) return
    let m = this.v(),
      h = this.v(),
      g = this.v(),
      from = this.v(),
      k = Math.floor(l * Zt) - 1,
      w = Math.floor(s * Zt) + 2
    for (let index = k; index <= w; index++) {
      let M = this.trailCache.get(index)
      if (!M) {
        let z = this.trailCache.size
        ;((M = /** @type {Wm.Track} */ (this.track).sample(index / Zt, this.trailFrames[z])),
          (M.offhandBase ??= new Vector3()),
          M.offhandBase.copy(M.shield).addScaledVector(M.normal, -M.base.distanceTo(M.tip)),
          (this.trailFrames[z] = M),
          this.trailCache.set(index, M))
      }
      this.trailKeys[index - k] = M
    }
    let b = this.v(),
      v = this.v()
    for (let index2 = 0; index2 <= p; index2++) {
      let M = index2 / p,
        z = index2 === p ? s : l + (s - l) * M,
        U = Math.floor(z * Zt),
        T = z * Zt - U,
        R = 1 - T
      ;(m.setScalar(0), h.setScalar(0))
      let V = T * T * T,
        S = R * R * R
      for (let index3 = 0; index3 < 4; index3++) {
        let trailKey = this.trailKeys[U - k + index3 - 1],
          F = (index3 === 0 ? S : index3 === 3 ? V : index3 === 1 ? 4 - 6 * T * T + 3 * V : 4 - 6 * R * R + 3 * S) / 6
        c
          ? (h.addScaledVector(trailKey.shield, F), m.addScaledVector(/** @type {THREE.Vector3} */ (trailKey.offhandBase), F))
          : (m.addScaledVector(trailKey.base, F), h.addScaledVector(trailKey.tip, F))
      }
      let to2 = Tt(M, 0.85, 1) * Tt(fraction, 0.27, 0)
      to2 && h.lerp(c ? /** @type {Wm.Frame} */ (this.current).shield : /** @type {Wm.Frame} */ (this.current).tip, to2)
      let E = Tt(M, 0, 0.46) * Tt(M, 1, 0.83 - fraction * 0.34),
        G = Math.sin(Math.PI * M) * (0.89 + 0.19 * M)
      ;(g.lerpVectors(m, h, 0.08),
        from.lerpVectors(m, h, 1 + r * G),
        g.lerp(from, 1 - E),
        index2 && this.veil.ribbon(b, g, from, v, i, u, (index2 - 1) / p, M))
      let W = b,
        D = v
      ;((b = g), (v = from), (g = W), (from = D))
    }
  }
}
var ct = {
    root: [0, -0.003502, 0, -0.003501],
    spine_02: [1, -0.013895, 1.164181, -0.003501],
    neck_01: [2, -0.045518, 1.488076, -0.003501],
    neck_02: [3, -0.034807, 1.53449, -0.003501],
    head: [4, -0.02451, 1.579111, -0.003501],
    thigh_twist_02_l: [5, -0.00817, 0.694435, -0.124881],
    thigh_r: [6, -0.003502, 0.983881, 0.094537],
    calf_r: [7, -0.010504, 0.549713, 0.122548],
    clavicle_r: [8, -0.045518, 1.460066, 0.052521],
    upperarm_r: [9, -0.052521, 1.425052, 0.171567],
    spine_04: [10, -0.02177, 1.258209, -0.003501],
    upperarm_l: [11, -0.052521, 1.425052, -0.178569],
    lowerarm_l: [12, -0.073529, 1.21497, -0.332628],
    lowerarm_r: [13, -0.073529, 1.214971, 0.325626],
    hand_r: [14, -0.005057, 1.030655, 0.478966],
    pinky_metacarpal_r: [15, -915e-6, 0.985508, 0.489735],
    pinky_01_r: [16, 0.004136, 0.930449, 0.502868],
    pinky_02_r: [17, 0.007813, 0.901951, 0.510223],
    pinky_03_r: [18, 0.014249, 0.878967, 0.512981],
    ring_metacarpal_r: [19, 0.004571, 0.99357, 0.497508],
    ring_01_r: [20, 0.019765, 0.935046, 0.526771],
    ring_02_r: [21, 0.027119, 0.903789, 0.542399],
    middle_metacarpal_r: [22, 0.009882, 1.001109, 0.504529],
    middle_01_r: [23, 0.036312, 0.948836, 0.549754],
    index_metacarpal_r: [24, 0.01988, 1.004585, 0.515994],
    index_01_r: [25, 0.055618, 0.967223, 0.569059],
    thumb_01_r: [26, 0.037232, 1.024221, 0.516658],
    thumb_02_r: [27, 0.070327, 1.019624, 0.552512],
    thumb_03_r: [28, 0.101584, 1.015947, 0.584688],
    hand_l: [29, -0.022323, 1.030251, -0.483131],
    index_metacarpal_l: [30, -0.001465, 1.004924, -0.518887],
    index_01_l: [31, 0.028427, 0.968627, -0.57013],
    middle_metacarpal_l: [32, -0.010869, 1.001125, -0.507675],
    middle_01_l: [33, 0.009396, 0.949596, -0.551099],
    thumb_01_l: [34, 0.013021, 1.023001, -0.51938],
    thumb_02_l: [35, 0.04202, 1.019376, -0.552005],
    thumb_03_l: [36, 0.072832, 1.015751, -0.583723],
    pinky_metacarpal_l: [37, -0.021914, 0.984521, -0.49293],
    pinky_01_l: [38, -0.021416, 0.928752, -0.504881],
    pinky_02_l: [39, -0.017791, 0.901565, -0.51213],
    pinky_03_l: [40, -0.012354, 0.878909, -0.515755],
    ring_metacarpal_l: [41, -0.015292, 0.994396, -0.500355],
    ring_01_l: [42, -0.004198, 0.937815, -0.527537],
    thigh_l: [43, -0.003502, 0.983881, -0.101539],
    calf_l: [44, -0.010504, 0.549713, -0.136553],
    clavicle_l: [45, -0.045518, 1.460065, -0.059523],
    spine_05: [46, -0.031512, 1.341019, -0.003501],
    pelvis: [47, -0.003502, 1.0329, -0.003501],
    spine_03: [48, -0.017507, 1.221973, -0.003501],
    index_02_r: [49, 0.074924, 0.942401, 0.592042],
    index_03_r: [50, 0.09423, 0.920337, 0.614106],
    middle_02_l: [51, 0.022083, 0.916971, -0.572848],
    middle_03_l: [52, 0.039301, 0.887972, -0.590973],
    middle_02_r: [53, 0.049183, 0.91666, 0.570898],
    middle_03_r: [54, 0.067569, 0.887241, 0.589285],
    index_02_l: [55, 0.047458, 0.943252, -0.591879],
    index_03_l: [56, 0.066488, 0.920596, -0.613629],
    foot_r: [57, -0.045518, 0.122548, 0.164564],
    ball_r: [58, 0.087535, 0.017507, 0.171567],
    spine_01: [59, -0.010504, 1.10993, -0.003501],
    ring_03_r: [60, 0.037232, 0.874371, 0.55435],
    ring_02_l: [61, -573e-6, 0.90519, -0.543849],
    ring_03_l: [62, 0.009396, 0.875285, -0.55563],
    foot_l: [63, -0.045518, 0.122547, -0.171566],
    ball_l: [64, 0.087534, 0.017507, -0.17857],
  },
  Fe = [
    ['root', 'pelvis'],
    ['pelvis', 'spine_01'],
    ['spine_01', 'spine_02'],
    ['spine_02', 'spine_03'],
    ['spine_03', 'spine_04'],
    ['spine_04', 'spine_05'],
    ['spine_05', 'neck_01'],
    ['neck_01', 'neck_02'],
    ['neck_02', 'head'],
    ['spine_05', 'clavicle_l'],
    ['clavicle_l', 'upperarm_l'],
    ['upperarm_l', 'lowerarm_l'],
    ['lowerarm_l', 'hand_l'],
    ['hand_l', 'index_metacarpal_l'],
    ['index_metacarpal_l', 'index_01_l'],
    ['index_01_l', 'index_02_l'],
    ['index_02_l', 'index_03_l'],
    ['hand_l', 'middle_metacarpal_l'],
    ['middle_metacarpal_l', 'middle_01_l'],
    ['middle_01_l', 'middle_02_l'],
    ['middle_02_l', 'middle_03_l'],
    ['hand_l', 'thumb_01_l'],
    ['thumb_01_l', 'thumb_02_l'],
    ['thumb_02_l', 'thumb_03_l'],
    ['hand_l', 'pinky_metacarpal_l'],
    ['pinky_metacarpal_l', 'pinky_01_l'],
    ['pinky_01_l', 'pinky_02_l'],
    ['pinky_02_l', 'pinky_03_l'],
    ['hand_l', 'ring_metacarpal_l'],
    ['ring_metacarpal_l', 'ring_01_l'],
    ['ring_01_l', 'ring_02_l'],
    ['ring_02_l', 'ring_03_l'],
    ['spine_05', 'clavicle_r'],
    ['clavicle_r', 'upperarm_r'],
    ['upperarm_r', 'lowerarm_r'],
    ['lowerarm_r', 'hand_r'],
    ['hand_r', 'pinky_metacarpal_r'],
    ['pinky_metacarpal_r', 'pinky_01_r'],
    ['pinky_01_r', 'pinky_02_r'],
    ['pinky_02_r', 'pinky_03_r'],
    ['hand_r', 'ring_metacarpal_r'],
    ['ring_metacarpal_r', 'ring_01_r'],
    ['ring_01_r', 'ring_02_r'],
    ['ring_02_r', 'ring_03_r'],
    ['hand_r', 'middle_metacarpal_r'],
    ['middle_metacarpal_r', 'middle_01_r'],
    ['middle_01_r', 'middle_02_r'],
    ['middle_02_r', 'middle_03_r'],
    ['hand_r', 'index_metacarpal_r'],
    ['index_metacarpal_r', 'index_01_r'],
    ['index_01_r', 'index_02_r'],
    ['index_02_r', 'index_03_r'],
    ['hand_r', 'thumb_01_r'],
    ['thumb_01_r', 'thumb_02_r'],
    ['thumb_02_r', 'thumb_03_r'],
    ['pelvis', 'thigh_r'],
    ['thigh_r', 'calf_r'],
    ['calf_r', 'foot_r'],
    ['foot_r', 'ball_r'],
    ['pelvis', 'thigh_l'],
    ['thigh_l', 'calf_l'],
    ['calf_l', 'foot_l'],
    ['foot_l', 'ball_l'],
    ['thigh_l', 'thigh_twist_02_l'],
  ]
function Er(/** @type {Rig.Actor} */ t) {
  if (
    t.dashing ||
    t.pitch ||
    t.impactPose?.weight ||
    t.motionState?.action ||
    t.motionState?.aerial ||
    t.motionPose?.recovering
  )
    return 0
  let footwork = t.footwork
  if (footwork) return footwork.full ? 1 - C.smoothstep(footwork.weight, 0.015, 0.6) : 0
  let { clip, previewClip } = t
  return t.stride || clip.includes('_to_') || clip.includes('_cnt')
    ? 0
    : previewClip?.group === 'Idle' ||
        (previewClip?.group === 'Handling' && /(?:^|_)idle(?:_|$)/.test(clip)) ||
        /(?:^|_)idle(?:_combat|_[a-d]|_?\d+)?$/.test(clip)
      ? 1
      : 0
}
function Gr(/** @type {THREE.Vector3} */ position, /** @type {THREE.Vector3} */ n, /** @type {THREE.Vector3} */ e) {
  let o = e.length(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    a = new Vector3(),
    c = new Vector3(),
    s = new Vector3(),
    quaternion = new Quaternion()
  function p(/** @type {THREE.Vector3} */ w, /** @type {THREE.Quaternion} */ b, /** @type {THREE.Vector3} */ v, /** @type {number} */ y) {
    ;(c.copy(e).applyQuaternion(b), a.subVectors(w, c), vector33.subVectors(v, a))
    let M = vector33.length()
    if (
      M < 1e-5 ||
      M <= Math.abs(o - y) ||
      (vector33.divideScalar(M), vector34.copy(c).projectOnPlane(vector33), vector34.lengthSq() < 1e-9)
    )
      return
    let z = Math.min(o, (o * o - y * y + M * M) / (2 * M))
    ;(s
      .copy(vector33)
      .multiplyScalar(z)
      .addScaledVector(vector34.normalize(), Math.sqrt(Math.max(0, o * o - z * z))),
      w.addVectors(a, s),
      b.premultiply(quaternion.setFromUnitVectors(c.normalize(), s.normalize())))
  }
  let f = new Vector3(),
    quaternion2 = new Quaternion(),
    m = new Vector3(0, 1, 0),
    h = n.clone().sub(position),
    g = new Vector3(),
    x = Math.sign(position.z),
    k = [
      [0.139, 0, 0.158],
      [0.18, 0.002, 0.16],
      [0.205, 0.007, 0.153],
      [0.214, 0.015, 0.158],
      [0.213, 0.014, 0.165],
      [0.213, 0.014, 0.15],
      [0.20847, 0.01549, 0.14137],
    ].map(([w, b, v]) => new Vector3(w, b, v * x).sub(n))
  return (/** @type {THREE.Vector3} */ w, /** @type {THREE.Quaternion} */ position2, /** @type {THREE.Quaternion} */ rotation, /** @type {number|null|undefined} */ y, /** @type {THREE.Vector3} */ M, /** @type {THREE.Quaternion} */ z) => {
    if (y == null || w.y - y > 0.25) return
    let U = w.y,
      T = M.distanceTo(w),
      R = position.y + y - w.y
    f.set(1, 0, 0).applyQuaternion(position2)
    let V = 2 * (position2.x * position2.x + position2.z * position2.z),
      S =
        (1 - C.smoothstep(Math.abs(R), 0.028, 0.055)) *
        (1 - C.smoothstep(V, 0.034, 0.095)) *
        C.smoothstep(f.y, -0.26, -0.08)
    if (
      (S && (quaternion2.setFromAxisAngle(m, Math.atan2(-f.z, f.x)), (w.y += S * R), position2.slerp(quaternion2, S), rotation.slerp(quaternion2, S)),
      S < 1)
    ) {
      let I = w.y + g.copy(h).applyQuaternion(position2).y,
        E = w.y - position.y * (1 - V)
      for (let G of k) E = Math.min(E, I + g.copy(G).applyQuaternion(rotation).y)
      w.y += C.clamp(y - E, 0, 0.085)
    }
    w.y !== U && p(M, z, w, T)
  }
}
var kn = (/** @type {readonly number[]} */ [t, n, e, o]) => `vec4(${n},${e},${o},${t}.)`,
  pe = {
    foot_l: [-0.0099426, 0.0823763, -0.1408767],
    foot_r: [-0.0098483, 0.0823823, 0.1408756],
  }
function Cr(/** @type {Rig.Data} */ t, /** @type {number} */ n, /** @type {THREE.Matrix4} */ e, /** @type {keyof typeof ct} */ o, /** @type {IdleTypes.PlanarPoint&{weight?:number}} */ { x: r, z: i, weight = 1 }, c = 0, vector33 = new Vector3()) {
  let [l, p, f, u] = ct[o],
    m = n + l * 12
  vector33.set(
    t[m] * p + t[m + 1] * f + t[m + 2] * u + t[m + 3],
    t[m + 4] * p + t[m + 5] * f + t[m + 6] * u + t[m + 7],
    t[m + 8] * p + t[m + 9] * f + t[m + 10] * u + t[m + 11],
  ).applyMatrix4(e)
  let h = (r - vector33.x) * weight,
    g = (i - vector33.z) * weight,
    x = Math.max(0, f + c - vector33.y) * weight
  return ((e.elements[12] += h), (e.elements[13] += x), (e.elements[14] += g), vector33.set(h, x, g))
}
var Mn = (/** @type {boolean} */ t) => `
if (${t ? '(section < .5 || abs(section - 4.) < .5)' : 'section < .5'} && position.y < .21 && bootPlant.x > 0.) {
  vec4 ankle = position.z < 0. ? ${kn(ct.foot_l)} : ${kn(ct.foot_r)};
  mat3x4 foot = boneRows(ankle.w);
  vec3 pivot = vec4(ankle.xyz,1.) * foot;
  vec2 heading = vec2(foot[0].x,foot[2].x);
  vec2 forward = dot(heading,heading) > .00001 ? normalize(heading) : vec2(1.,0.);
  vec2 side = vec2(-forward.y,forward.x);
  vec2 bindXZ = ${
    t
      ? `position.z < 0. ?
    vec2(${pe.foot_l[0]},${pe.foot_l[2]}) : vec2(${pe.foot_r[0]},${pe.foot_r[2]})`
      : 'ankle.xz'
  };
  vec2 origin = pivot.xz - forward*bindXZ.x - side*bindXZ.y;
  mat3x4 level = mat3x4(vec4(forward.x,0.,side.x,origin.x),
    vec4(0.,1.,0.,bootPlant.y),vec4(forward.y,0.,side.y,origin.y));
  float weight = bootPlant.x*(1.-smoothstep(.088,.21,position.y));
  jointRows = jointRows*(1.-weight)+level*weight;
}
`
function Ao(/** @type {Rig.Skin} */ { attributes: { position, section }, index }) {
  let map = new Map(),
    uint32Array = new Uint32Array(position.count)
  for (let index2 = 0; index2 < position.count; index2++) {
    if (section.getX(index2) !== 0 && section.getX(index2) !== 4) continue
    let l = position.getX(index2) + ',' + position.getY(index2) + ',' + position.getZ(index2)
    ;(map.has(l) || map.set(l, index2), (uint32Array[index2] = map.get(l)))
  }
  let map2 = new Map()
  function a(/** @type {number} */ s, /** @type {number} */ l) {
    if (s === l) return
    let p = Math.min(s, l) * position.count + Math.max(s, l),
      f = (map2.get(p) ?? 0) + (s < l ? 1 : -1)
    f ? map2.set(p, f) : map2.delete(p)
  }
  for (let s = 0; s < index.count; s += 3) {
    let l = index.getX(s)
    if (section.getX(l) !== 0 && section.getX(l) !== 4) continue
    let p = uint32Array[l],
      f = uint32Array[index.getX(s + 1)],
      u = uint32Array[index.getX(s + 2)]
    ;(a(p, f), a(f, u), a(u, p))
  }
  let map3 = new Map()
  for (let [s, l] of map2) {
    let p = Math.floor(s / position.count),
      f = s % position.count,
      u = l > 0 ? f : p
    map3.has(u) || map3.set(u, [])
    for (let index3 = 0; index3 < Math.abs(l); index3++) map3.get(u).push(u === p ? f : p)
  }
  return map3
}
function An(/** @type {Rig.Skin} */ geometry) {
  let { position, paletteIndex, paletteWeight, section } = geometry.attributes,
    { stride, array: array2 } = position.data,
    c = Ao(geometry),
    /** @type {number[]} */ s = [],
    /** @type {number[]} */ l = [],
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    u = new Vector3(),
    map = new Map(),
    h = [],
    g = (/** @type {number} */ v) => {
      let y = v * stride,
        M = position.count + s.length / stride
      return (s.push(...array2.subarray(y, y + stride)), (s[s.length - stride + section.offset] = -1), M)
    }
  function x(/** @type {number[]} */ v, /** @type {number[]} */ y) {
    let M = (/** @type {number} */ I, /** @type {number} */ E) =>
      vector33.fromBufferAttribute(position, v[I % v.length]).distanceToSquared(vector34.fromBufferAttribute(position, y[E % y.length]))
    y.reverse()
    let z = v.map(g),
      U = y.map(g),
      T = 0
    for (let index = 1; index < y.length; index++) M(0, index) < M(0, T) && (T = index)
    let R = T + y.length,
      V = 0,
      S = T
    for (; V < v.length || S < R;) {
      let I = z[V % v.length],
        E = U[S % y.length]
      S === R || (V < v.length && M(V + 1, S) <= M(V, S + 1))
        ? (V++, l.push(I, z[V % v.length], E))
        : (S++, l.push(I, U[S % y.length], E))
    }
  }
  for (let v of c.keys()) {
    let rim = [],
      M = new Vector3(),
      z = new Vector3(),
      map2 = new Map(),
      T = v
    do {
      ;(rim.push(T), vector33.fromBufferAttribute(position, T), M.add(vector33))
      for (let index = 0; index < 4; index++) {
        let component = paletteIndex.getComponent(T, index),
          component2 = paletteWeight.getComponent(T, index)
        component2 && map2.set(component, (map2.get(component) ?? 0) + component2)
      }
      let W = c.get(T)
      ;(W.length === 1 && c.delete(T),
        (T = W.pop()),
        vector34.fromBufferAttribute(position, T),
        z.add(u.crossVectors(vector33, vector34)))
    } while (T !== v)
    let root = Math.sqrt(z.length() / (2 * Math.PI))
    if (!root) continue
    z.normalize()
    let { uv: V } = geometry.attributes,
      S = Math.floor(V.getX(v) * 7) + 7 * Math.floor(V.getY(v) * 6),
      chest = S === 23 && Math.abs(z.z) > 0.9,
      E = (S === 24 || S === 25) && z.z * M.z < 0,
      cap = {
        rim,
        center: M,
        normal: z,
        radius: root,
        influence: map2,
      }
    if (chest || E) {
      let W = Math.sign(M.z),
        D = map.get(W)
      D
        ? D.chest !== chest
          ? (x(D.cap.rim, rim), map.delete(W))
          : h.push(cap)
        : map.set(W, {
            chest,
            cap,
          })
    } else h.push(cap)
  }
  for (let { cap: cap2 } of map.values()) h.push(cap2)
  for (let { rim: rim2, center, normal, radius, influence } of h) {
    center.divideScalar(rim2.length).addScaledVector(normal, radius * 0.33)
    let T = [...influence].sort((I, E) => E[1] - I[1]).slice(0, 4),
      R = T.reduce((I, [, E]) => I + E, 0),
      /** @type {number} */ V = position.count + s.length / stride,
      /** @type {number} */ S = s.length
    ;(s.push(...new Float32Array(stride)),
      center.toArray(s, S + position.offset),
      normal.toArray(s, S + geometry.attributes.normal.offset),
      (s[S + section.offset] = -1))
    for (let index2 = 0; index2 < T.length; index2++) ((s[S + paletteIndex.offset + index2] = T[index2][0]), (s[S + paletteWeight.offset + index2] = T[index2][1] / R))
    for (let index3 = 0; index3 < rim2.length; index3++) (g(rim2[index3]), l.push(V, V + 1 + index3, V + 1 + ((index3 + 1) % rim2.length)))
  }
  let float32Array = new Float32Array(array2.length + s.length)
  ;(float32Array.set(array2), float32Array.set(s, array2.length))
  let interleavedBuffer = new InterleavedBuffer(float32Array, stride)
  for (let [v, y] of Object.entries(geometry.attributes)) {
    if (y.data !== position.data) continue
    let interleavedBufferAttribute = new InterleavedBufferAttribute(interleavedBuffer, y.itemSize, y.offset)
    geometry.setAttribute(v, interleavedBufferAttribute)
  }
  let uint32Array = new Uint32Array(geometry.index.count + l.length)
  ;(uint32Array.set(geometry.index.array), uint32Array.set(l, geometry.index.count), geometry.setIndex(new BufferAttribute(uint32Array, 1)))
}
var set = new Set([0, 1, 2, 3, 7, 12, 18, 19, 23, 31, 32, 33, 34, 35, 36]),
  set2 = new Set([21, 22, 23, 31]),
  pelvi = ct.pelvis[0],
  Fo = ct.spine_01[0],
  { smoothstep } = C
function Sn(/** @type {Rig.Attributes} */ { section, uv: n }, /** @type {number} */ e) {
  let o = section.getX(e)
  return o !== 0 && o !== 4 ? -1 : Math.floor(n.getX(e) * 7) + 7 * Math.floor(n.getY(e) * 6)
}
function Po(/** @type {Rig.Skin} */ { attributes }) {
  let { position, paletteIndex, paletteWeight } = attributes
  for (let index = 0; index < position.count; index++) {
    let i = position.getY(index)
    if (i <= 0.96 || i >= 1.185 || !set2.has(Sn(attributes, index))) continue
    let a = smoothstep(i, 0.96, 1.035) * (1 - smoothstep(i, 1.133, 1.185)),
      c = smoothstep(i, 1.013, 1.145),
      map = new Map([
        [pelvi, a * (1 - c)],
        [Fo, a * c],
      ])
    if (a < 1)
      for (let index2 = 0; index2 < 4; index2++) {
        let component = paletteIndex.getComponent(index, index2),
          m = paletteWeight.getComponent(index, index2) * (1 - a)
        m > 0 && map.set(component, (map.get(component) ?? 0) + m)
      }
    let l = [...map].sort((f, u) => u[1] - f[1]).slice(0, 4),
      p = l.reduce((f, [, u]) => f + u, 0)
    for (let index3 = 0; index3 < 4; index3++)
      (paletteIndex.setComponent(index, index3, l[index3]?.[0] ?? 0), paletteWeight.setComponent(index, index3, (l[index3]?.[1] ?? 0) / p))
  }
}
var weakMap = new WeakMap()
function jr(/** @type {ArrayBuffer} */ t) {
  if (t.byteLength !== 2048 * 4096 * 2) throw new Error('Invalid Manny finish')
  let dataTexture = new DataTexture(new Uint8Array(t), 2048, 4096, on)
  return (
    (dataTexture.generateMipmaps = !0),
    (dataTexture.minFilter = nn),
    (dataTexture.magFilter = en),
    (dataTexture.anisotropy = 4),
    (dataTexture.needsUpdate = !0),
    dataTexture
  )
}
function Or(/** @type {Rig.Skin} */ geometry, /** @type {ArrayBuffer|undefined} */ n) {
  let { data } = geometry.attributes.position,
    buffer = data.array.buffer,
    r = weakMap.get(buffer)
  if (r) {
    for (let [i, a] of Object.entries(r.attributes)) geometry.setAttribute(i, a)
    geometry.setIndex(r.index)
    return
  }
  if (n) {
    let interleavedBuffer = new InterleavedBuffer(new Float32Array(geometry.attributes.position.count * 8), 8)
    ;(interleavedBuffer.array.set(new Float32Array(n)),
      geometry.setAttribute('extraIndex', new InterleavedBufferAttribute(interleavedBuffer, 4, 0)),
      geometry.setAttribute('extraWeight', new InterleavedBufferAttribute(interleavedBuffer, 4, 4)))
  } else {
    ;((data.array = data.array.slice()), Po(geometry), An(geometry))
    let uint8Array = new Uint8Array(geometry.attributes.position.count)
    for (let index = 0; index < uint8Array.length; index++) uint8Array[index] = set.has(Sn(geometry.attributes, index)) ? 1 : 0
    geometry.setAttribute('ivory', new BufferAttribute(uint8Array, 1))
  }
  weakMap.set(buffer, {
    attributes: {
      ...geometry.attributes,
    },
    index: geometry.index,
  })
}
var Vn = (/** @type {THREE.Texture|null|undefined} */ t) => `
if (surface.w < .5 || abs(surface.w - 4.) < .5) {
  ${t ? 'vec2 enamel = texture2D(shellAtlas, shellUV).rg; float vIvory = enamel.r;' : ''}
  float lining = ${t ? '1. - enamel.g' : 'surface.w < -.5 ? 1. : 0.'};
  vec3 graphite = vec3(.046,.064,.093);
  diffuseColor.rgb = mix(graphite, vec3(.77,.795,.825), vIvory) + (vec3(.023,.032,.048) - graphite) * lining;
  metalnessFactor = mix(.38,.095,vIvory);
  roughnessFactor = mix(.475,.35,vIvory);
  totalEmissiveRadiance += vec3(.006,.009,.014) * (1. - vIvory);
}
`,
  Fn = `
uniform highp sampler2D skinMap;
attribute vec4 extraIndex;
attribute vec4 extraWeight;
mat3x4 skinRows(float index) {
  ivec2 p = ivec2(int(index)*3, gl_InstanceID);
  return mat3x4(texelFetch(skinMap,p,0),texelFetch(skinMap,p+ivec2(1,0),0),
    texelFetch(skinMap,p+ivec2(2,0),0));
}
mat3x4 mannequinRows() {
  if (section > .5 && abs(section - 4.) > .5) return bodyRows();
  mat3x4 rows = skinRows(paletteIndex.x)*paletteWeight.x;
  if (paletteWeight.y>0.) rows += skinRows(paletteIndex.y)*paletteWeight.y;
  if (paletteWeight.z>0.) rows += skinRows(paletteIndex.z)*paletteWeight.z;
  if (paletteWeight.w>0.) rows += skinRows(paletteIndex.w)*paletteWeight.w;
  if (extraWeight.x>0.) rows += skinRows(extraIndex.x)*extraWeight.x;
  if (extraWeight.y>0.) rows += skinRows(extraIndex.y)*extraWeight.y;
  if (extraWeight.z>0.) rows += skinRows(extraIndex.z)*extraWeight.z;
  if (extraWeight.w>0.) rows += skinRows(extraIndex.w)*extraWeight.w;
  return rows;
}
`
var Pn = `varying vec2 vRelic;
`,
  Ie = {
    key: 'solo.relics',
    vertexHeader: Pn,
    vertex: 'vRelic=uv;',
    header: Pn,
    surface: `{
    vec2 p=vRelic;
    vec2 pixel=max(fwidth(p),vec2(.0001));
    float etch=1.-smoothstep(.006,.029,pixel.x+pixel.y);
    float rim=1.-clamp(abs(dot(normalize(vViewPosition),nonPerturbedNormal)),0.,1.);
    float activeLight=surface.z>1.5 ? 1. : .36;
    if(tag>4.5 && tag<8.5){
      normal=nonPerturbedNormal;
      vec3 velvet=vec3(.022,.009,.061);
      vec3 orchid=vec3(.60,.09,1.88);
      vec3 moon=vec3(1.73,1.28,3.18);
      float gleam=smoothstep(.78,1.,cos(17.*p.x-3.15*fireTime));
      vec2 ray=abs(p-vec2(.059,.088))/vec2(.028,.049);
      float star=1.-smoothstep(.63,1.1,max(ray.x,ray.y)+min(ray.x,ray.y)*3.4);
      vec2 knot=abs(fract(p*vec2(14.,25.)+.5)-.5);
      float thread=etch*(1.-smoothstep(.03,.13,abs(knot.x+knot.y-.47)));
      metalnessFactor=.68;
      roughnessFactor=.28-.07*gleam;
      if(tag>7.5){
        float glow=.86+.14*cos(fireTime*2.8+11.*p.x);
        diffuseColor.rgb=vec3(.36,.13,.79);
        totalEmissiveRadiance+=activeLight*(orchid*glow+moon*(star+gleam*.56+rim*.46));
      }else{
        vec3 alloy=tag<5.5 ? velvet : tag<6.5 ? vec3(.93,.49,.13) : vec3(.53,.45,.79);
        diffuseColor.rgb=mix(alloy,vec3(.99,.72,.4),thread*.66);
        totalEmissiveRadiance+=activeLight*(orchid*(rim*.36+thread*.22)+moon*(gleam*.19+star));
      }
    }else if(tag>.5 && tag<3.5){
      normal=nonPerturbedNormal;
      vec3 ink=vec3(.012,.014,.026);
      vec3 gilt=vec3(.94,.49,.12);
      float heat=surface.z>1.5 ? .35 : 1.;
      float gleam=pow(max(0.,cos(5.1*p.x-2.1*fireTime)),36.);
      if(tag<1.5){
        float detail=1.-smoothstep(.06,.5,pixel.y);
        float fold=.011*sin(42.*p.x)+.007*sin(94.*p.x);
        float edge=smoothstep(.26+fold,.31+fold,p.y);
        float ridge=1.-smoothstep(.01,.04,p.y);
        float seam=detail*(1.-smoothstep(.004,.013+pixel.y*.4,abs(p.y-.195)));
        float bright=max(ridge*.57,edge);
        vec3 steel=mix(vec3(.04,.055,.095),vec3(.27,.31,.38),smoothstep(.02,.25,p.y));
        diffuseColor.rgb=mix(mix(steel,vec3(.79,.88,1.),bright),gilt,seam);
        metalnessFactor=.82;
        roughnessFactor=.31-.095*bright;
        vec3 silver=vec3(.8,.91,1.)*(.045+.56*bright+.27*rim);
        totalEmissiveRadiance+=heat*(silver+vec3(1.3,.145,.019)*seam+gleam*(.35+bright)*vec3(1.6,.94,.47));
      }else if(tag<2.5){
        diffuseColor.rgb=mix(ink,gilt,p.y);
        metalnessFactor=.8;
        roughnessFactor=.28;
        totalEmissiveRadiance+=gilt*p.y*(.15+.36*rim+.21*gleam);
      }else{
        float red=1.-smoothstep(.054,.061,abs(p.x+.126));
        vec3 silk=mix(ink,vec3(.53,.008,.021),red);
        diffuseColor.rgb=mix(silk,vec3(.89,.79,.6),p.y);
        metalnessFactor=.06;
        roughnessFactor=.64;
        totalEmissiveRadiance+=diffuseColor.rgb*(.23+.12*rim);
      }
    }
  }`,
  }
var he = Object.freeze({
    bare: -2,
    hybrid: -1,
    solo: 0,
    pair: 1,
    nodachi: 2,
    gunner: 3,
  }),
  In = -2,
  Io = `
uniform highp sampler2D poseMap;
attribute vec4 paletteIndex;
attribute vec4 paletteWeight;
attribute float section;
attribute vec4 pulse;
varying vec4 surface;

mat3x4 boneRows(float index) {
  ivec2 texel = ivec2(int(index) * 3, gl_InstanceID);
  return mat3x4(
    texelFetch(poseMap,texel,0),
    texelFetch(poseMap,texel + ivec2(1,0),0),
    texelFetch(poseMap,texel + ivec2(2,0),0)
  );
}
bool bladeSection(){return section>.5 && section<3.5;}
bool casterSection(){return section>4.5 && section<8.5;}
bool inactiveProp(){
  if(pulse.w==${he.nodachi}.0)return bladeSection();
  if(pulse.w==${he.gunner}.0)return casterSection();
  return (pulse.z>1.5 || pulse.z<${In}.0) ? bladeSection() : casterSection();
}
mat3x4 bodyRows(){
  if(pulse.w>.5 && inactiveProp())return boneRows(paletteIndex.y);
  mat3x4 rows=boneRows(paletteIndex.x)*paletteWeight.x;
  if(paletteWeight.y>0.0)rows+=boneRows(paletteIndex.y)*paletteWeight.y;
  if(paletteWeight.z>0.0)rows+=boneRows(paletteIndex.z)*paletteWeight.z;
  if(paletteWeight.w>0.0)rows+=boneRows(paletteIndex.w)*paletteWeight.w;
  return rows;
}
`,
  To = `
bool heldSection=bladeSection() || casterSection();
bool hidden=(pulse.w==0.0 && section>8.5) || (pulse.w<.5 && inactiveProp())
  || (pulse.w>1.5 && heldSection && !inactiveProp())
  || (pulse.w==${he.bare}.0 && (heldSection || section>8.5));
transformed=hidden ? vec3(0.0) : vec4(transformed,1.0)*jointRows;
`,
  Tn = (/** @type {string} */ t) => `
if(${t}<.995) {
  float threshold=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
  if(threshold>${t})discard;
}
#include <alphatest_fragment>
`
function Kr(/** @type {THREE.Material} */ t, /** @type {Lib.Uniform} */ viewOpacity) {
  let onBeforeCompile = t.onBeforeCompile,
    o = t.customProgramCacheKey()
  ;((t.customProgramCacheKey = () => o + '.obstruction'),
    (t.onBeforeCompile = (material, i) => {
      ;(onBeforeCompile.call(t, material, i),
        (material.uniforms.viewOpacity = viewOpacity),
        (material.fragmentShader =
          `uniform float viewOpacity;
` + material.fragmentShader.replace('#include <alphatest_fragment>', Tn('viewOpacity'))))
    }))
}
var Bn = `
float tag=surface.w;
if(tag>8.5) {
  normal=nonPerturbedNormal;
  metalnessFactor=tag<9.5 ? .1 : .7;
  roughnessFactor=tag<9.5 ? .53 : .27;
  diffuseColor.rgb=tag<9.5 ? vec3(.018,.026,.042) : vec3(.98,.5,.09);
  if(tag>10.5)totalEmissiveRadiance+=tag<11.5 ? vec3(3.9,1.5,.2) : vec3(.05,1.9,3.6);
}
`,
  Bo = {
    ...Ie,
    surface: Bn + Ie.surface,
  },
  Ro =
    Bn +
    `else if(tag>4.5) {
  normal=nonPerturbedNormal;
  metalnessFactor=.72;
  roughnessFactor=.27;
  diffuseColor.rgb=tag<5.5 ? vec3(.023,.04,.083) : tag<6.5 ? vec3(.95,.45,.077) : vec3(.5,.76,.97);
  if(tag>7.5) {
    totalEmissiveRadiance+=vec3(.05,2.24,4.95)*(surface.z>1.5 ? 1.0+.15*sin(5.9*fireTime) : .48);
  }
} else if(tag>.5 && tag<=3.5) {
  if(tag<1.5) {
    diffuseColor.rgb=vec3(.84,.85,.88);
    totalEmissiveRadiance+=surface.z>1.5 ? vec3(1.54,.64,.095) : vec3(3.65,1.86,.4);
  } else {
    diffuseColor.rgb=tag<2.5 ? vec3(.64,.28,.039) : vec3(.026,.019,.014);
  }
}
`,
  Uo = `
vec3 pigment=diffuseColor.rgb;
float glow=smoothstep(.47,.82,(pigment.r-min(pigment.g,pigment.b))/max(.001,pigment.r))*smoothstep(.035,.36,pigment.r);
totalEmissiveRadiance+=glow*vec3(1.0,.058+min(.6,pigment.g*.69),.008)*(3.8+.49*sin(fireTime*4.0+vViewPosition.y*5.0));
diffuseColor.rgb*=1.18;
`,
  Eo = (/** @type {string} */ t) => `
float contour=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float rim=pow(contour,2.3);
outgoingLight+=vec3(.28,.5,.86)*rim*max(.0,dot(normal,normalize(vec3(-.84,.67,.34))));
outgoingLight+=vec3(.84,.26,.058)*rim*max(.0,dot(normal,normalize(vec3(.94,.37,.1))));
outgoingLight+=${t}*vec3(1.93,.76,.23)*(.34+.85*contour);
`,
  echo = `
float contour=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float flare=pow(contour,1.65);
outgoingLight=surface.z>1.5 ? vec3(.02,.46,1.21)+vec3(.69,3.9,5.35)*flare : vec3(1.13,.3,.025)+vec3(6.0,3.4,.74)*flare;
diffuseColor.a=clamp(surface.y*(.58+.82*flare),0.0,1.0);
`,
  previewEcho =
    echo +
    `
if(surface.z<=${In}.0) {
  float facet=smoothstep(-.47,.94,dot(normal,normalize(vec3(-.54,.73,.41))));
  float contact=clamp(surface.x*1.8,0.,1.);
  vec3 bronze=mix(vec3(.37,.067,.009),vec3(1.66,.52,.084),facet);
  vec3 heat=vec3(2.36,.92,.21)+vec3(2.15,2.63,1.57)*flare;
  outgoingLight=bronze+vec3(5.74,3.19,.65)*flare+contact*heat;
}
`,
  wraith = `
float edge=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float rim=pow(edge,1.75);
bool pistol=surface.z>1.5;
vec3 accent=pistol ? vec3(.014,.48,1.) : vec3(1.,.33,.027);
vec3 halo=pistol ? vec3(.29,2.24,3.4) : vec3(4.6,2.05,.32);
float light=clamp(dot(outgoingLight,vec3(.2126,.7152,.0722)),0.0,1.0);
float facet=max(0.,dot(normal,normalize(vec3(.32,.81,.49))));
bool edgeMetal=pistol ? surface.w>7.5 : surface.w>.5 && surface.w<1.5;
outgoingLight=accent*(.16+1.1*light+.4*facet)+halo*rim;
if(edgeMetal)outgoingLight+=halo*1.46;
`,
  /** @type {Record<string,string>} */ Lo = {
    echo,
    previewEcho,
    wraith,
  }
/** @template {THREE.MeshStandardMaterial|THREE.MeshDepthMaterial} T */ function Un(/** @type {T} */ t, /** @type {string} */ n, /** @type {THREE.DataTexture} */ e, /** @type {Lib.Uniform} */ fireTime, /** @type {Lib.Finish|undefined} */ material, /** @type {boolean} */ i, /** @type {THREE.Texture|null|undefined} */ a, /** @type {THREE.Texture|false|null|undefined} */ c) {
  let s = i && n !== 'depth'
  return (
    (t.customProgramCacheKey = () => 'duskward.' + (material?.key ?? n) + (c ? '.enamel' : i ? '.mannequin' : '')),
    (t.onBeforeCompile = (material2) => {
      ;((material2.uniforms.poseMap = {
        value: e,
      }),
        c &&
          (material2.uniforms.skinMap = {
            value: c,
          }),
        a &&
          (material2.uniforms.shellAtlas = {
            value: a,
          }),
        (material2.uniforms.fireTime = fireTime),
        material && Object.assign(material2.uniforms, material.uniforms))
      let drape = material?.drape
      if (
        (drape && Object.assign(material2.uniforms, drape.uniforms),
        (material2.vertexShader =
          (material?.vertexHeader ?? '') +
          (drape?.vertexHeader ?? '') +
          Io +
          (c ? Fn : '') +
          (i
            ? `attribute vec2 bootPlant;
`
            : '') +
          (a
            ? `varying vec2 shellUV;
`
            : s
              ? `attribute float ivory; varying float vIvory;
`
              : '') +
          material2.vertexShader
            .replace(
              '#include <skinbase_vertex>',
              `mat3x4 jointRows=${c ? 'mannequinRows' : 'bodyRows'}(); surface=vec4(pulse.xyz,section);` +
                (i ? Mn(!!c) : '') +
                (a ? 'shellUV=vec2(uv.x,(uv.y+step(3.5,section))*.5);' : s ? 'vIvory=ivory;' : '') +
                (material?.vertex ?? ''),
            )
            .replace(
              '#include <skinnormal_vertex>',
              'objectNormal=normalize(vec4(objectNormal,0.0)*jointRows);',
            )
            .replace('#include <skinning_vertex>', To + (drape?.afterSkin ?? ''))),
        (n === 'hero' || n === 'depth' || n === 'wraith') &&
          (material2.fragmentShader = material2.fragmentShader.replace('#include <alphatest_fragment>', Tn('surface.y'))),
        n === 'depth')
      ) {
        material2.fragmentShader =
          `varying vec4 surface;
` + material2.fragmentShader
        return
      }
      material2.fragmentShader =
        `varying vec4 surface;
uniform float fireTime;
` +
        (a
          ? `uniform sampler2D shellAtlas; varying vec2 shellUV;
`
          : s
            ? `varying float vIvory;
`
            : '') +
        (material?.header ?? '') +
        material2.fragmentShader
          .replace(
            '#include <emissivemap_fragment>',
            (material?.surface ?? (n === 'boss' ? Uo : Ro)) + (s ? Vn(a) : ''),
          )
          .replace(
            '#include <opaque_fragment>',
            (Lo[n] ?? Eo('surface.x')) +
              `
#include <opaque_fragment>`,
          )
    }),
    t
  )
}
function Jr(/** @type {string} */ t, /** @type {(Pick<Lib.DrawMaps,'albedo'> & Partial<Lib.DrawMaps>)|undefined} */ n, /** @type {THREE.DataTexture} */ e, /** @type {Lib.Uniform} */ o, /** @type {Lib.Finish|undefined} */ r, /** @type {boolean} */ i, /** @type {THREE.Texture|null|undefined} */ a, /** @type {THREE.Texture|false|null|undefined} */ c) {
  let s = t === 'boss',
    transparent = t === 'echo' || t === 'previewEcho',
    meshStandardMaterial = new MeshStandardMaterial({
      map: n?.albedo ?? null,
      normalMap: n?.normal ?? null,
      normalScale: new Vector2(0.61, -0.61),
      metalness: s ? 0.38 : 0.075,
      roughness: s ? 0.4 : 0.57,
      transparent,
      depthWrite: !transparent,
      blending: transparent ? se : Ze,
    })
  return Un(meshStandardMaterial, t, e, o, r ?? (t === 'hero' ? Bo : void 0), i, a, c)
}
function ti(/** @type {THREE.DataTexture} */ t, /** @type {Lib.Finish['drape']} */ drape, /** @type {boolean} */ e, /** @type {THREE.Texture|false|null|undefined} */ o) {
  let r = drape && {
    key: drape.key + '.depth',
    drape,
  }
  return Un(
    new MeshDepthMaterial({
      depthPacking: an,
    }),
    'depth',
    t,
    {
      value: 0,
    },
    r,
    e,
    void 0,
    o,
  )
}
var ue = 0.015,
  qo = 0.045,
  Wo = 0.04
function En(/** @type {Rig.Bone[]} */ t, /** @type {Rig.Bind} */ n, /** @type {string} */ e) {
  let o = (/** @type {string} */ a) => /** @type {Rig.Bone} */ (t.find((c) => c.bone === /** @type {number} */ (n[a]?.[0]) * 8)),
    r = n['foot_' + e],
    toe = new Vector3().fromArray(n['ball_' + e], 1).sub(new Vector3().fromArray(r, 1))
  return {
    thigh: o('thigh_' + e),
    calf: o('calf_' + e),
    ankle: o('foot_' + e),
    ball: o('ball_' + e),
    twist: e === 'l' ? o('thigh_twist_02_l') : null,
    toe,
    heel: r[2],
  }
}
function Gn(/** @type {Rig.Bone[]} */ t, /** @type {Rig.Bind} */ n = ct) {
  let e = En(t, n, 'l'),
    o = En(t, n, 'r'),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    a = new Vector3(),
    c = new Vector3(),
    s = new Vector3(),
    l = new Vector3(),
    p = new Vector3(),
    f = new Vector3(),
    u = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion()
  function g(/** @type {Rig.Leg} */ F, /** @type {Float32Array} */ B, /** @type {number} */ A) {
    let q = A + F.ankle.bone,
      j = B[A + F.ankle.marker + 1],
      L = f.copy(F.toe).applyQuaternion(quaternion.fromArray(B, q)).y * B[q + 7]
    return j + Math.min(-F.heel, L - Wo)
  }
  function x(/** @type {THREE.Vector3} */ F, /** @type {Rig.Bone} */ B, /** @type {Float32Array} */ A, /** @type {number} */ q) {
    let j = q + B.bone
    ;(F.copy(B.center)
      .applyQuaternion(quaternion.fromArray(A, j))
      .multiplyScalar(-A[j + 7]),
      F.add(f.fromArray(A, j + 4)))
  }
  function k(/** @type {Rig.Bone} */ F, /** @type {Float32Array} */ B, /** @type {number} */ A, /** @type {THREE.Vector3Like} */ q, /** @type {THREE.Vector3Like} */ j) {
    let L = A + F.bone
    ;(quaternion.fromArray(B, L).premultiply(quaternion2).normalize().toArray(B, L),
      f
        .fromArray(B, L + 4)
        .sub(q)
        .applyQuaternion(quaternion2)
        .add(j)
        .toArray(B, L + 4))
  }
  function w(/** @type {number} */ F, /** @type {number} */ B) {
    if (p.y + l.y * F < B) {
      ;(f.set(0, 1, 0).projectOnPlane(s).normalize(), u.crossVectors(s, f))
      let A = u.dot(l)
      if (f.y > 1e-6 && Math.abs(A) > 1e-6) {
        let fraction = C.clamp((B - p.y) / (F * f.y), -1, 1)
        l.copy(f)
          .multiplyScalar(fraction)
          .addScaledVector(u, Math.sign(A) * Math.sqrt(1 - fraction * fraction))
      }
    }
    p.addScaledVector(l, F)
  }
  function b(/** @type {Rig.Leg} */ F, /** @type {Float32Array} */ B, /** @type {number} */ A, /** @type {number} */ q, j = 0, L = 0) {
    ;(x(vector33, F.thigh, B, A), x(vector34, F.calf, B, A), a.fromArray(B, A + F.ankle.marker), (c.copy(a).y += q))
    let Z = vector34.distanceToSquared(vector33),
      rt = vector34.distanceToSquared(a)
    if (j || L) {
      let it = Math.sqrt(Z) + Math.sqrt(rt),
        root = Math.sqrt(Math.max(0, it * it - (c.y - vector33.y) ** 2))
      f.set(a.x - vector33.x, 0, a.z - vector33.z)
      let et = Math.min(root * 0.9999, Math.max(f.length(), root * 0.98))
      ;((f.x += j),
        (f.z += L),
        f.clampLength(0, et),
        (c.x = vector33.x + f.x),
        (c.z = vector33.z + f.z),
        (j = c.x - a.x),
        (L = c.z - a.z))
    }
    ;(s.subVectors(a, vector33).normalize(), l.subVectors(vector34, vector33).projectOnPlane(s), s.subVectors(c, vector33))
    let X = s.length()
    if (X < 1e-6 || (s.multiplyScalar(1 / X), l.projectOnPlane(s), l.lengthSq() < 1e-10)) return
    l.normalize()
    let tt = (Z - rt + X * X) / (2 * X)
    tt * tt >= Z ||
      (p.copy(vector33).addScaledVector(s, tt),
      w(Math.sqrt(Z - tt * tt), Math.min(qo, vector34.y + q)),
      quaternion2.setFromUnitVectors(f.subVectors(vector34, vector33).normalize(), u.subVectors(p, vector33).normalize()),
      k(F.thigh, B, A, vector33, vector33),
      F.twist && k(F.twist, B, A, vector33, vector33),
      quaternion2.setFromUnitVectors(f.subVectors(a, vector34).normalize(), u.subVectors(c, p).normalize()),
      k(F.calf, B, A, vector34, p),
      F.calf.marker >= 0 && p.toArray(B, A + F.calf.marker),
      f.set(j, q, L),
      v(B, A + F.ankle.bone + 4),
      v(B, A + F.ball.bone + 4),
      v(B, A + F.ankle.marker))
  }
  function v(/** @type {Float32Array} */ F, /** @type {number} */ B) {
    ;((F[B] += f.x), (F[B + 1] += f.y), (F[B + 2] += f.z))
  }
  function y() {
    return {
      samples: Array.from(
        {
          length: 26,
        },
        () => /** @type {Rig.FootSample} */ ({}),
      ),
      cursor: 0,
      count: 0,
      clock: 0,
    }
  }
  function M(/** @type {Rig.FootHistory} */ F, /** @type {number} */ B, /** @type {number} */ A, /** @type {number} */ q, /** @type {number} */ j) {
    let L = 0.2 + 3.35 * C.smoothstep(q, 0.09, 0.14)
    F.clock += j
    for (let index = F.count; index > 0; index--) {
      let samples = F.samples,
        sample = samples[(F.cursor + samples.length - index) % samples.length],
        tt = F.clock - sample.time
      if (tt > 0.16 || (index > 1 && (q > 0.11 || sample.y > 0.11))) continue
      let it = (B - sample.x) * 0.5,
        J = (A - sample.z) * 0.5,
        et = Math.hypot(it, J) + tt * L
      ;((u.x += it - sample.dx), (u.z += J - sample.dz), u.clampLength(0, et), (u.x += sample.dx - it), (u.z += sample.dz - J))
    }
  }
  let z = [e, o]
  function U(/** @type {Float32Array} */ F, /** @type {number} */ B, /** @type {number} */ A, /** @type {number} */ q, j = 0, L = 0) {
    b(z[A], F, B, q, j, L)
  }
  let quaternion3 = new Quaternion(),
    quaternion4 = new Quaternion(),
    V = new Vector3(),
    S = new Vector3(0, 1, 0),
    I = new Vector3(),
    E = new Quaternion(),
    G = 0.15
  /** @param {number} [q] */ function W(/** @type {Rig.FootTransition} */ position, /** @type {Pick<Rig.Actor,'x'|'z'|'yaw'|'displayYaw'>} */ position2, /** @type {number} */ A, q) {
    let { current, from, fade, push, turning } = position,
      yaw2 = position2.displayYaw ?? position2.yaw
    ;(I.set(position.x - position2.x, 0, position.z - position2.z).applyAxisAngle(S, -yaw2), quaternion4.setFromAxisAngle(S, position.yaw - yaw2))
    let marker = e.ankle.marker,
      marker2 = o.ankle.marker,
      et = from[marker + 1] > from[marker2 + 1] ? e : o,
      lt = from[marker + 2] > from[marker2 + 2] ? e : o,
      fraction = C.clamp(0.13 + from[lt.ankle.marker + 2] * 0.58, 0.1, 0.42)
    if (turning) {
      position.turnAge += /** @type {number} */ (q)
      let angle = position2.yaw - yaw2,
        angle2 = Math.atan2(Math.sin(angle), Math.cos(angle))
      E.setFromAxisAngle(S, C.clamp(angle2, -0.32, 0.32))
    }
    for (let _ of z) {
      let O = fade
      turning
        ? (O = position.swingLeft === (_ === e) ? position.turnAge / G : 0)
        : push && _ === lt
          ? (O = (fade - fraction) / (1 - fraction))
          : !push && !position.entry && (O = _ === et ? fade / 0.45 : (fade - 0.45) / 0.55)
      let fraction2 = C.clamp(O, 0, 1),
        to2 = C.smoothstep(fraction2, 0, 1),
        { marker: marker3, bone } = _.ankle
      ;(V.fromArray(from, marker3).applyQuaternion(quaternion4).add(I),
        u.fromArray(from, A + marker3),
        quaternion.fromArray(from, A + bone),
        turning && (u.applyQuaternion(E), quaternion.premultiply(E)))
      let P = push ? 0.105 : 0.16 * C.smoothstep(V.distanceTo(u), 0.05, 0.42)
      ;(V.lerp(u, to2),
        (V.y += P * 4 * fraction2 * (1 - fraction2)),
        a.fromArray(current, marker3),
        quaternion3.fromArray(from, bone).premultiply(quaternion4).slerp(quaternion, to2),
        quaternion2.copy(quaternion3).multiply(quaternion.fromArray(current, bone).conjugate()),
        k(_.ankle, current, 0, a, a),
        k(_.ball, current, 0, a, a),
        V.sub(a),
        b(_, current, 0, V.y, V.x, V.z))
    }
    turning &&
      position.turnAge >= G &&
      (from.set(current), (position.x = position2.x), (position.z = position2.z), (position.yaw = yaw2), (position.swingLeft = !position.swingLeft), (position.turnAge = 0))
  }
  function D(/** @type {Rig.Plant} */ F, /** @type {Rig.Clip&Required<Pick<Rig.Clip,'footLocks'>>} */ footClip, /** @type {number} */ A, /** @type {IdleTypes.PoseActor} */ position, /** @type {number} */ j, /** @type {number} */ L, /** @type {number} */ Z, /** @type {number} */ rt) {
    let X = F.current,
      tt = C.clamp(A / footClip.seconds, 0, 1) * footClip.frames,
      it = F.footClip === footClip && Z < 0.1
    ;((F.feet ??= z.map(y)), (F.footClip = footClip))
    for (let index = 0; index < z.length; index++) {
      let et = z[index],
        lt = F.feet[index],
        footLock = footClip.footLocks[index]
      if (!footLock.length) continue
      let _ = Math.min(Math.floor(tt), footLock.length / 2 - 2),
        bone = et.ankle.bone
      ;(f
        .copy(et.toe)
        .applyQuaternion(quaternion.fromArray(X, bone))
        .multiplyScalar(X[bone + 7]),
        f.add(a.fromArray(X, et.ankle.marker)))
      let $ = position.x + f.x * j + f.z * L,
        nt = position.z + f.z * j - f.x * L,
        N = _ * 2,
        at = C.lerp(footLock[N], footLock[N + 2], tt - _) * 0.001,
        P = C.lerp(footLock[N + 1], footLock[N + 3], tt - _) * 0.001
      ;(u
        .set(at * j + P * L, 0, P * j - at * L)
        .clampLength(0, 0.54)
        .multiplyScalar(rt),
        it || (lt.count = 0),
        M(lt, $, nt, f.y, Z),
        u.clampLength(0, 0.54 * rt))
      let st = (lt.cursor + lt.samples.length - 1) % lt.samples.length,
        ut = it && Z === 0,
        sample = lt.samples[ut ? st : lt.cursor]
      ;((sample.x = $), (sample.z = nt), (sample.y = f.y), (sample.time = lt.clock))
      let marker = et.ankle.marker,
        ne = X[marker],
        ve = X[marker + 2]
      u.lengthSq() > 1e-8 && b(et, X, 0, 0, u.x * j - u.z * L, u.z * j + u.x * L)
      let Gt = X[marker] - ne,
        zt = X[marker + 2] - ve
      ;((sample.dx = Gt * j + zt * L),
        (sample.dz = zt * j - Gt * L),
        !ut &&
          ((lt.count = Math.min(lt.count + 1, lt.samples.length)),
          (lt.cursor = (lt.cursor + 1) % lt.samples.length)))
    }
  }
  function K(/** @type {Rig.Leg} */ F, /** @type {Float32Array} */ B, /** @type {number} */ A, /** @type {Float32Array} */ q, /** @type {number} */ j, /** @type {Float32Array} */ L, /** @type {number} */ Z, /** @type {number} */ rt) {
    let X = g(F, B, A)
    if (X >= -ue) return
    let tt = g(F, q, j),
      it = g(F, L, Z),
      J = tt + (it - tt) * rt,
      et = Math.min(0, J) - X
    if (et <= ue) return
    let lt = Math.min(-X, J) - X
    b(F, B, A, lt * C.smoothstep(et, ue, 2 * ue))
  }
  function Y(/** @type {Float32Array} */ F, /** @type {number} */ B, /** @type {Float32Array} */ A, /** @type {number} */ q, /** @type {Float32Array} */ j, /** @type {number} */ L, /** @type {number} */ Z) {
    ;(K(e, F, B, A, q, j, L, Z), K(o, F, B, A, q, j, L, Z))
  }
  return {
    groundFeet: Y,
    anchorFeet: D,
    step: W,
    adjustFoot: U,
  }
}
var gt = {
  right: {
    center: [0.045, 0.958, 0.487],
    axis: [0.598, 0.484, 0.638],
  },
  left: {
    center: [0.022, 0.959, -0.492],
    axis: [0.499, 0.41, -0.764],
  },
}
function me(/** @type {Rig.Skeleton&{grip:Rig.Grip;bind:Rig.Bind}} */ { centers, keys, count, bind, grip }) {
  let i = (count - 1) * 8,
    a = count * 8 + keys.indexOf('tip') * 3,
    c = count * 8 + keys.indexOf('base') * 3,
    s = new Vector3().fromArray(centers, (count - 1) * 3),
    l = new Vector3().fromArray(grip.shaft),
    p = grip.tip && new Vector3().fromArray(grip.tip).sub(s),
    f = U(bind.hand_l[0], grip.left),
    u = U(bind.hand_r[0], grip.right),
    m = T(),
    h = T(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    k = new Vector3(),
    w = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    quaternion3 = new Quaternion(),
    M = new Vector3(),
    z = new Vector3()
  function U(/** @type {number} */ V, /** @type {Rig.Data} */ S) {
    let I = new Vector3().fromArray(S).sub(new Vector3().fromArray(centers, V * 3))
    return (/** @type {THREE.Vector3} */ E, /** @type {Float32Array} */ G, /** @type {number} */ W) => {
      let D = W + V * 8
      return E.copy(I)
        .multiplyScalar(G[D + 7])
        .applyQuaternion(quaternion2.fromArray(G, D))
        .add(M.fromArray(G, D + 4))
    }
  }
  function T() {
    return {
      right: new Vector3(),
      left: new Vector3(),
      tip: new Vector3(),
      base: new Vector3(),
    }
  }
  function R(/** @type {{right:THREE.Vector3;left:THREE.Vector3;tip:THREE.Vector3;base:THREE.Vector3}} */ V, /** @type {Float32Array} */ S, /** @type {number} */ I) {
    let E = I + i
    return (
      quaternion3.fromArray(S, E).conjugate(),
      z.fromArray(S, E + 4),
      u(V.right, S, I).sub(z).applyQuaternion(quaternion3),
      f(V.left, S, I).sub(z).applyQuaternion(quaternion3),
      V.tip
        .fromArray(S, I + a)
        .sub(z)
        .applyQuaternion(quaternion3),
      V.base
        .fromArray(S, I + c)
        .sub(z)
        .applyQuaternion(quaternion3),
      M.copy(V.left)
        .addScaledVector(s, S[E + 7])
        .addScaledVector(l, -S[E + 7]),
      Math.hypot(M.x, M.z)
    )
  }
  return /** @param {number} [Y] */ (/** @type {Float32Array} */ V, /** @type {number} */ S, /** @type {Float32Array} */ I, /** @type {number} */ E, /** @type {Float32Array} */ G, /** @type {number} */ W, /** @type {number} */ to2, K = !0, Y) => {
    let F = Math.max(R(m, I, E), R(h, G, W))
    if ((u(w, V, S), quaternion.fromArray(V, S + i), m.right.lerp(h.right, to2), K && F < 0.23)) {
      ;(vector34.copy(m.left).lerp(h.left, to2).sub(m.right).applyQuaternion(quaternion), f(vector33, V, S).sub(w))
      let B = Math.min(vector33.length(), vector34.length()),
        A = C.smoothstep(B, 0.09, 0.27) * (1 - C.smoothstep(F, 0.04, 0.23))
      ;(quaternion2.setFromUnitVectors(vector34.normalize(), vector33.normalize()),
        quaternion3.identity().slerp(quaternion2, A),
        quaternion.premultiply(quaternion3).toArray(V, S + i))
    }
    if (Y != null && p) {
      vector34.copy(p)
        .multiplyScalar(V[S + i + 7])
        .sub(m.right)
        .applyQuaternion(quaternion)
      let B = Y - w.y
      if (vector34.y < B) {
        let magnitude = Math.hypot(vector34.x, vector34.z)
        if (magnitude > 1e-6) {
          let q = Math.asin(Math.min(1, B / vector34.length())) - Math.atan2(vector34.y, magnitude)
          ;(vector33.set(-vector34.z / magnitude, 0, vector34.x / magnitude), quaternion.premultiply(quaternion2.setFromAxisAngle(vector33, q)).toArray(V, S + i))
        }
      }
    }
    ;(k.copy(w).sub(m.right.applyQuaternion(quaternion)),
      k.toArray(V, S + i + 4),
      m.tip
        .lerp(h.tip, to2)
        .applyQuaternion(quaternion)
        .add(k)
        .toArray(V, S + a),
      m.base
        .lerp(h.base, to2)
        .applyQuaternion(quaternion)
        .add(k)
        .toArray(V, S + c))
  }
}
function de() {
  let quaternion = new Quaternion()
  return function (/** @type {THREE.Quaternion} */ position, /** @type {THREE.Quaternion} */ position2, /** @type {number} */ r, /** @type {Float32Array|undefined} */ i, a = 0) {
    let c = position.dot(position2),
      s = c < 0 ? -1 : 1
    if (i) {
      quaternion.copy(position).conjugate().multiply(position2)
      let f = quaternion.x * i[a] + quaternion.y * i[a + 1] + quaternion.z * i[a + 2] + quaternion.w * i[a + 3]
      ;(f !== 0 && Math.abs(c) < 0.99999 && (s = f < 0 ? -1 : 1),
        (i[a] = quaternion.x * s),
        (i[a + 1] = quaternion.y * s),
        (i[a + 2] = quaternion.z * s),
        (i[a + 3] = quaternion.w * s))
    }
    let l = 1 - r,
      p = r * s
    if (c * s < 0.9995) {
      let f = Math.acos(c * s)
      ;((l = Math.sin(l * f)), (p = Math.sin(p * f)))
    }
    return (position.set(position.x * l + position2.x * p, position.y * l + position2.y * p, position.z * l + position2.z * p, position.w * l + position2.w * p).normalize(), position)
  }
}
/** @type {Record<string,string>} */ var Qo = {
    pelvis: 'hips',
    spine_05: 'chest',
    head: 'head',
    foot_l: 'leftFoot',
    foot_r: 'rightFoot',
    calf_l: 'leftKnee',
    calf_r: 'rightKnee',
  },
  Cn = ['l', 'r'].flatMap((t) => [
    ['pelvis', 'thigh_' + t],
    ['thigh_' + t, 'calf_' + t],
    ['calf_' + t, 'foot_' + t],
    ['foot_' + t, 'ball_' + t],
  ]),
  Xo = ['l', 'r'].flatMap((t) => {
    let /** @type {string[][]} */ n = [],
      e = (/** @type {string} */ o, /** @type {string} */ r) => n.push([o + '_' + t, r + '_' + t])
    ;(e('upperarm', 'lowerarm'), e('lowerarm', 'hand'))
    for (let o of ['upperarm', 'lowerarm']) (e(o, o + '_twist_01'), e(o, o + '_twist_02'))
    for (let o of ['index', 'middle', 'ring', 'pinky', 'thumb']) {
      let r = o === 'thumb' ? 'hand' : o + '_metacarpal'
      ;(r !== 'hand' && e('hand', r), e(r, o + '_01'), e(o + '_01', o + '_02'), e(o + '_02', o + '_03'))
    }
    return n
  })
function Ho(/** @type {Rig.Skeleton} */ { count, hands, centers, keys, bind }) {
  if (!bind && (count !== Fe.length + 2 || hands?.left?.index !== ct.hand_l[0] || hands?.right?.index !== ct.hand_r[0]))
    return null
  let /** @type {Rig.Bind} */ i = bind ?? ct
  return (bind ? (bind.index_metacarpal_l ? [...Cn, ...Xo] : Cn) : Fe).map(([c, s]) => {
    let [l, p, f, u] = i[s],
      [m] = i[c],
      vector33 = new Vector3(p, f, u),
      g = keys.indexOf(Qo[s])
    return {
      bone: l * 8,
      parent: m * 8,
      offset: vector33.clone().sub(new Vector3().fromArray(centers, m * 3)),
      center: new Vector3().fromArray(centers, l * 3).sub(vector33),
      marker: g === -1 ? -1 : count * 8 + g * 3,
    }
  })
}
function Ln(/** @type {Rig.Skeleton} */ t) {
  let { count, stride } = t,
    o = Ho(t),
    r = o && Gn(o, t.bind),
    i = t.grip && t.bind && me(/** @type {Rig.Skeleton & {grip:Rig.Grip;bind:Rig.Bind}} */ (t)),
    a = Array.from(
      {
        length: count,
      },
      (h, g) => g,
    ).filter((h) => !o?.some(({ bone }) => h * 8 === bone)),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    quaternion3 = new Quaternion(),
    p = de(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  /** @param {Float32Array} [y] */ function m(/** @type {Float32Array} */ h, /** @type {number} */ g, /** @type {Float32Array} */ x, /** @type {number} */ k, /** @type {Float32Array} */ w, /** @type {number} */ b, /** @type {number} */ v, y) {
    if (v === 0 || v === 1) {
      let M = v === 0 ? x : w,
        z = v === 0 ? k : b
      for (let index = 0; index < stride; index++) h[g + index] = M[z + index]
      return
    }
    for (let index2 = count * 8; index2 < stride; index2++) h[g + index2] = x[k + index2] + (w[b + index2] - x[k + index2]) * v
    for (let M of a) {
      let z = M * 8
      ;(quaternion.fromArray(x, k + z), quaternion2.fromArray(w, b + z), p(quaternion, quaternion2, v, y, z / 2), quaternion.toArray(h, g + z))
      for (let index3 = z + 4; index3 < z + 8; index3++) h[g + index3] = x[k + index3] + (w[b + index3] - x[k + index3]) * v
    }
    if (o) {
      for (let M of o) {
        let { bone, parent, marker } = M,
          R = g + bone
        ;(quaternion.fromArray(x, k + bone),
          quaternion2.fromArray(w, b + bone),
          !t.bind && bone === ct.pelvis[0] * 8
            ? (p(quaternion, quaternion2, v, y, bone / 2), vector33.fromArray(h, g + marker))
            : (quaternion.premultiply(quaternion3.fromArray(x, k + parent).conjugate()),
              quaternion2.premultiply(quaternion3.fromArray(w, b + parent).conjugate()),
              p(quaternion, quaternion2, v, y, bone / 2),
              quaternion3.fromArray(h, g + parent),
              quaternion.premultiply(quaternion3).normalize(),
              vector33
                .copy(M.offset)
                .applyQuaternion(quaternion3)
                .multiplyScalar(h[g + parent + 7]),
              vector33.add(vector34.fromArray(h, g + parent + 4)),
              marker >= 0 && vector33.toArray(h, g + marker)),
          quaternion.toArray(h, R))
        let V = x[k + bone + 7] + (w[b + bone + 7] - x[k + bone + 7]) * v
        ;((h[R + 7] = V),
          vector34
            .copy(M.center)
            .applyQuaternion(quaternion)
            .multiplyScalar(V)
            .add(vector33)
            .toArray(h, R + 4))
      }
      ;(i?.(h, g, x, k, w, b, v), /** @type {ReturnType<typeof Gn>} */ (r).groundFeet(h, g, x, k, w, b, v))
    }
  }
  return {
    blend: m,
    anchorFeet: r?.anchorFeet,
    step: r?.step,
    adjustFoot: r?.adjustFoot,
  }
}
function qn(/** @type {Rig.Skeleton} */ { count, keys, hands }) {
  if (hands?.right?.index !== ct.hand_r[0] || count <= ct.spine_01[0] || !keys.includes('hips')) return
  let o = ct.pelvis[0] * 8,
    r = count * 8,
    i = r + keys.indexOf('hips') * 3,
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  function p(/** @type {Float32Array} */ w, /** @type {number} */ b) {
    vector34.fromArray(w, b).applyQuaternion(quaternion).add(vector33).toArray(w, b)
  }
  function f(/** @type {Float32Array} */ w, /** @type {Float32Array} */ b) {
    quaternion.fromArray(w, o).multiply(quaternion2.fromArray(b, o).conjugate()).normalize()
    let v = 1 - C.smoothstep(Math.abs(quaternion.w), Math.cos(Math.PI / 4), Math.cos(Math.PI / 12))
    if (v) {
      ;(v < 1 && quaternion.slerp(quaternion2.identity(), 1 - v), vector33.fromArray(w, i).sub(vector34.fromArray(b, i).applyQuaternion(quaternion)))
      for (let y = 0; y < r; y += 8) (quaternion2.fromArray(b, y).premultiply(quaternion).toArray(b, y), p(b, y + 4))
      for (let y = r; y < b.length; y += 3) p(b, y)
    }
  }
  let u = hands.right.index * 8,
    m = r - 8,
    quaternion3 = new Quaternion(),
    quaternion4 = new Quaternion()
  function x(/** @type {Float32Array} */ w, /** @type {THREE.Quaternion} */ b) {
    return b.fromArray(w, u).conjugate().multiply(quaternion2.fromArray(w, m))
  }
  function k(/** @type {Float32Array} */ w, /** @type {Float32Array} */ b, /** @type {Float32Array} */ v, /** @type {number} */ y) {
    x(b, quaternion3).slerp(x(v, quaternion4), y).premultiply(quaternion2.fromArray(w, u)).normalize().toArray(w, m)
  }
  return {
    align: f,
    blade: k,
  }
}
function Wn(/** @type {Rig.Bind} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {ReturnType<typeof Gn>['adjustFoot']} */ o, /** @type {(data:Float32Array,index:number,amount:number)=>void} */ r) {
  let i = [n, e],
    a = [t.foot_l[0] * 8, t.foot_r[0] * 8],
    quaternion = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  function p(/** @type {Float32Array} */ h, /** @type {number} */ g, /** @type {Rig.Data} */ x) {
    let k = a[g]
    return vector34
      .fromArray(x)
      .applyQuaternion(quaternion.fromArray(h, k))
      .multiplyScalar(h[k + 7])
      .add(vector33.fromArray(h, i[g]))
  }
  function f(/** @type {Float32Array} */ h, /** @type {Rig.Pivot} */ { side, sole, x: k, z: w }, /** @type {number} */ b, /** @type {number} */ v, /** @type {number} */ y, M = y) {
    if (!y) return
    let position = p(h, side, sole)
    o(h, 0, side, (0.02 - position.y) * M, (b + k - position.x) * y, (v + w - position.z) * y)
  }
  function u(/** @type {Float32Array} */ h, /** @type {Rig.Pivot} */ g, /** @type {Rig.PivotStep} */ position) {
    let { side, entry } = g,
      { time } = position,
      v = C.smoothstep(time, entry.start, entry.plant) * (1 - C.smoothstep(time, entry.release, entry.end))
    if (v) {
      let position2 = p(h, 1 - side, entry.sole),
        M = position.x + entry.x - position2.x,
        z = position.z + position.reach * entry.fraction - position2.z
      o(h, 0, 1 - side, 0, M * v, z * v)
    }
    f(h, g, position.endX, position.endZ, C.smoothstep(time, g.reach, g.land))
  }
  function m(/** @type {Float32Array} */ h, /** @type {Rig.Pivot} */ g, /** @type {Rig.PivotStep} */ position) {
    let { side, recovery } = g
    if (position.time < g.end) {
      let W = 1 - C.smoothstep(position.time, g.release, g.end),
        D = 1 - C.smoothstep(position.time, g.roll, g.release)
      return f(h, g, position.x, position.z, W, D)
    }
    let { start, plant, release, end, sole, x: U, z: T } = recovery
    if (position.time <= start || position.time >= end) return
    let position2 = p(h, side, sole),
      V = position.x + U - position2.x,
      S = position.z + T - position2.z,
      I = C.smoothstep(position.time, release, end),
      E = C.smoothstep(position.time, start, plant) * (1 - I),
      G = 0.16 * C.smoothstep(Math.hypot(V, S), 0.1, 0.6) * 4 * I * (1 - I)
    o(h, 0, side, G, V * E, S * E)
  }
  return (/** @type {Float32Array} */ h, /** @type {Rig.Pivot} */ g, /** @type {Rig.PivotStep} */ position) => {
    if (position.entry) return u(h, g, position)
    if (position.recovery) return m(h, g, position)
    let { side, sole, x: b, z: v } = g,
      { plant, orbit, tuck, load, yaw: yaw2 } = position,
      position2 = p(h, side, sole),
      cosine = Math.cos(yaw2),
      sine = Math.sin(yaw2),
      I = (position.x + cosine * b + sine * v - b) * plant,
      E = (position.z + cosine * v - sine * b - v) * plant,
      G = 0.35
    ;(r(h, 0, (b - position2.x) * orbit + I * G), r(h, 1, -load), r(h, 2, (v - position2.z) * orbit + E * G))
    let W = (0.02 - position2.y) * orbit
    ;(o(h, 0, side, load + tuck + W, I * (1 - G), E * (1 - G)), o(h, 0, 1 - side, load * 0.6 + tuck * 0.45))
  }
}
var jo = ct.pelvis[0] * 8,
  Qn = ct.spine_01[0] * 8,
  cosine2 = Math.cos((30 * Math.PI) / 360),
  cosine3 = Math.cos((120 * Math.PI) / 360)
function Oo(/** @type {Float32Array} */ t, /** @type {number} */ angle, /** @type {number} */ e) {
  let cosine = Math.cos(angle),
    sine = Math.sin(angle),
    cosine4 = Math.cos(angle * 0.5),
    sine2 = Math.sin(angle * 0.5),
    c = 1,
    s = c * (1 - cosine) - angle * 0.8,
    l = -c * sine
  function p(/** @type {number} */ f) {
    let u = t[f + 1],
      m = t[f + 2]
    ;((t[f + 1] = u * cosine - m * sine + s), (t[f + 2] = u * sine + m * cosine + l))
  }
  for (let f = 0; f < e; f += 8) {
    let u = t[f],
      m = t[f + 1],
      h = t[f + 2],
      g = t[f + 3]
    ;((t[f] = cosine4 * u + sine2 * g),
      (t[f + 1] = cosine4 * m - sine2 * h),
      (t[f + 2] = cosine4 * h + sine2 * m),
      (t[f + 3] = cosine4 * g - sine2 * u),
      p(f + 4))
  }
  for (let f = e; f < t.length; f += 3) p(f)
}
function Do(/** @type {Float32Array} */ t, /** @type {Float32Array} */ n, /** @type {Float32Array} */ e, /** @type {number} */ o) {
  for (let r = 0, i = 0; r < n.length; r += 3, i += 8) {
    let a = t[i],
      c = t[i + 1],
      s = t[i + 2],
      l = t[i + 3],
      p = t[i + 7],
      f = a * a,
      u = c * c,
      m = s * s,
      h = a * c,
      g = a * s,
      x = c * s,
      k = l * a,
      w = l * c,
      b = l * s,
      v = n[r],
      y = n[r + 1],
      M = n[r + 2]
    ;((e[o] = (1 - 2 * (u + m)) * p),
      (e[o + 1] = 2 * (h - b) * p),
      (e[o + 2] = 2 * (g + w) * p),
      (e[o + 4] = 2 * (h + b) * p),
      (e[o + 5] = (1 - 2 * (f + m)) * p),
      (e[o + 6] = 2 * (x - k) * p),
      (e[o + 8] = 2 * (g - w) * p),
      (e[o + 9] = 2 * (x + k) * p),
      (e[o + 10] = (1 - 2 * (f + u)) * p))
    for (let index = 0; index < 3; index++) ((e[o + 3] = t[i + 4 + index] - e[o] * v - e[o + 1] * y - e[o + 2] * M), (o += 4))
  }
}
function Lt(/** @type {Rig.Actor} */ position, /** @type {Rig.Marker} */ n, /** @type {Rig.Data} */ e, /** @type {Float32Array} */ o, /** @type {number} */ r, /** @type {number} */ i, /** @type {number} */ a) {
  let c = o[r] * e[0] + o[r + 1] * e[1] + o[r + 2] * e[2] + o[r + 3],
    s = o[r + 4] * e[0] + o[r + 5] * e[1] + o[r + 6] * e[2] + o[r + 7],
    l = o[r + 8] * e[0] + o[r + 9] * e[1] + o[r + 10] * e[2] + o[r + 11]
  ;(position[n] ??= new Vector3()).set(position.x + i * c + a * l, position.y + s, position.z + i * l - a * c)
}
function Yo(/** @type {Float32Array} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {readonly Rig.Socket[]} */ o) {
  let r = n + e * 12
  for (let { joint, transform } of o) {
    let c = n + joint * 12
    for (let s = 0; s < 3; s++, c += 4) {
      let l = t[c],
        p = t[c + 1],
        f = t[c + 2]
      for (let u = 0; u < 16; u += 4) t[r++] = l * transform[u] + p * transform[u + 1] + f * transform[u + 2]
      t[r - 1] += t[c + 3]
    }
  }
}
function Hn(/** @type {Rig.Rig} */ t, /** @type {Float32Array|null} */ n, /** @type {readonly Rig.Socket[]|null} */ e = null, /** @type {Lib.Deform|null} */ o = null, /** @type {Rig.MotionFactory|null} */ r = null) {
  let { clips, count, keys, stride, hands, strideBones } = t,
    f = count + (e?.length ?? 0),
    float32Array = new Float32Array(t.centers),
    weakMap2 = new WeakMap(),
    { blend, anchorFeet, step, adjustFoot } = Ln(t),
    w = t.bind && t.footwork,
    b =
      t.bladeMarkers?.nodachi &&
      hands &&
      !t.grip &&
      me({
        ...t,
        bind: ct,
        grip: {
          right: gt.right.center,
          left: gt.left.center,
          shaft: t.bladeMarkers.nodachi.base,
          tip: t.bladeMarkers.nodachi.tip,
        },
      }),
    hadBlade = !1,
    float32Array2 = new Float32Array(stride),
    M = clips.hammer_dmg_f && new Float32Array(stride * 2),
    z = count * 8,
    U = z + keys.indexOf('hips') * 3,
    T = z + keys.indexOf('leftFoot') * 3,
    R = z + keys.indexOf('rightFoot') * 3,
    V = w && Wn(/** @type {Rig.Bind} */ (t.bind), T, R, /** @type {ReturnType<typeof Gn>['adjustFoot']} */ (adjustFoot), j),
    S = z - 8,
    I = new Vector3().fromArray(float32Array, (count - 1) * 3),
    quaternion = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    quaternion2 = new Quaternion()
  function K(/** @type {Float32Array} */ Q, /** @type {number} */ _) {
    return vector33.copy(I)
      .applyQuaternion(quaternion2.fromArray(Q, _))
      .multiplyScalar(Q[_ + 7])
  }
  /** @param {Float32Array} [at] @param {number} [st] */ function Y(/** @type {Float32Array} */ Q, /** @type {Rig.Clip} */ _, /** @type {Float32Array} */ O, /** @type {number} */ $, /** @type {number} */ nt, /** @type {number} */ to2, at, P = !1, st) {
    if ((blend(Q, 0, O, $, O, nt, to2, at), !(to2 === 0 || to2 === 1))) {
      if (hadBlade) return /** @type {ReturnType<typeof me>} */ (b)(Q, 0, O, P ? nt : $, O, nt, to2, !0, st)
      weaponLook(_.weapon).gripBlend &&
        (vector34.copy(K(O, $ + S)).lerp(K(O, nt + S), to2),
        vector34.subVectors(K(Q, S), vector34),
        (Q[S + 4] += vector34.x),
        (Q[S + 5] += vector34.y),
        (Q[S + 6] += vector34.z))
    }
  }
  function F(/** @type {Float32Array} */ Q, /** @type {Rig.Clip} */ _, /** @type {number} */ O, /** @type {boolean} */ $) {
    $ && _.cycle && (_ = _.cycle)
    let nt = $ ? O % _.seconds : O,
      N = Math.min(1, Math.max(0, nt / _.seconds)) * _.frames,
      at = Math.min(Math.floor(N), _.frames - 1),
      P = _.offset + at * stride
    ;(Y(Q, _, /** @type {Float32Array} */ (_.samples ?? n), P, P + stride, N - at), _.poseHeight && j(Q, 1, -_.poseHeight(nt)))
  }
  let /** @type {Float32Array} */ B, /** @type {Float32Array} */ A
  function q(/** @type {Rig.Walk} */ Q, /** @type {Float32Array} */ _, /** @type {number} */ O, /** @type {boolean|undefined} */ $) {
    if ((B || ((B = new Float32Array(stride * 2)), (A = B.subarray(stride))), !Q.weight)) {
      $ && F(float32Array2, clips[Q.idle], O, !0)
      return
    }
    let nt = 0
    for (let track of Q.tracks) {
      if (!track.weight) continue
      let clip = clips[track.clip]
      ;(nt === 0
        ? F(float32Array2, clip, track.time, !0)
        : (B.set(float32Array2), F(A, clip, track.time, !0), Y(float32Array2, clip, B, 0, stride, track.weight / (nt + track.weight))),
        (nt += track.weight))
    }
    ;(!nt || Q.weight < 0.999) &&
      (B.set(float32Array2),
      $ ? F(A, clips[Q.idle], O, !0) : A.set(_),
      nt ? Y(float32Array2, clips[Q.tracks[0].clip], B, 0, stride, 1 - Q.weight) : float32Array2.set(A))
  }
  function j(/** @type {Float32Array} */ Q, /** @type {number} */ _, /** @type {number} */ O) {
    for (let $ = 4 + _; $ < z; $ += 8) Q[$] += O
    for (let $ = z + _; $ < stride; $ += 3) Q[$] += O
  }
  function L(/** @type {Float32Array} */ Q, /** @type {Float32Array} */ _ = float32Array2) {
    for (let index = 0; index < 3; index++) (j(Q, index, _[U + index] - Q[U + index]), (Q[T + index] = _[T + index]), (Q[R + index] = _[R + index]))
    for (let strideBone of strideBones) {
      let $ = strideBone * 8
      for (let index2 = $; index2 < $ + 8; index2++) Q[index2] = _[index2]
    }
  }
  function Z(/** @type {Float32Array} */ Q) {
    if (!hands || z <= Qn) return L(Q)
    let _ = Math.abs(quaternion2.fromArray(Q, Qn).dot(quaternion.fromArray(float32Array2, jo)))
    if (_ >= cosine2) return L(Q)
    if (_ <= cosine3) return
    let fraction = smoothStep((_ - cosine3) / (cosine2 - cosine3))
    ;(blend(A, 0, Q, 0, float32Array2, 0, fraction), L(Q, A))
  }
  let rt = qn(t),
    /** @type {Float32Array} */ X,
    /** @type {Float32Array} */ tt,
    /** @type {Float32Array} */ it,
    /** @type {Float32Array} */ J
  function et(/** @type {Float32Array} */ Q, /** @type {Rig.Reaction} */ _, /** @type {number|undefined} */ O) {
    if (
      (X ||
        ((X = new Float32Array(stride * 3)),
        (tt = X.subarray(0, stride)),
        (it = X.subarray(stride, stride * 2)),
        (J = X.subarray(stride * 2))),
      tt.set(Q),
      F(it, _.clip, _.time, !1),
      _.airborne > 0)
    ) {
      F(J, _.airClip, _.time, !1)
      let $ = it[U + 1] - J[U + 1]
      ;(j(J, 1, $), blend(it, 0, X, stride, X, stride * 2, _.airborne))
    }
    ;(_.planted && rt?.align(tt, it),
      blend(Q, 0, X, 0, X, stride, _.weight),
      hadBlade &&
        (_.planted && rt?.blade(Q, tt, it, _.weight),
        /** @type {ReturnType<typeof me>} */ (b)(Q, 0, X, 0, X, stride, _.weight, !0, _.planted ? O : void 0)),
      _.planted && L(Q, tt))
  }
  function lt(/** @type {Float32Array} */ Q, /** @type {Rig.Recoil} */ _) {
    let O = _.age / _.duration,
      $ = _.strength * smoothStep(O / 0.19) * (1 - smoothStep((O - 0.32) / 0.68))
    ;(F(M, clips.hammer_dmg_f, 0.04 + O * 0.21, !1), M.set(Q, stride), blend(Q, 0, M, stride, M, 0, $))
  }
  // Ors supplies a complete pose from his own motion packs. Skip sampling
  // the discarded base animation but keep the same palette and world anchors.
  if (n === null && o) {
    return (/** @type {Rig.Actor} */ actor, /** @type {number} */ _dt, /** @type {Float32Array} */ palette, /** @type {number} */ slot) => {
      const yaw = actor.displayYaw ?? actor.yaw
      writePose(actor, palette, slot * f * 12, Math.cos(yaw), Math.sin(yaw), /** @type {NonNullable<Lib.Stage['bossDeform']> & ((a:Rig.Actor,x:null,t:Rig.Rig)=>Float32Array)} */ (o)(actor, null, t))
    }
  }
  return function (/** @type {Rig.Actor} */ actor2, /** @type {number} */ O, /** @type {Float32Array} */ $, /** @type {number} */ nt) {
    hadBlade = /** @type {ReturnType<typeof me>|false} */ (b) && (actor2.visualWeapon ?? actor2.weapon) === 'nodachi' && !actor2.bare
    let N = actor2.footwork && clips[actor2.footwork.tracks[0].clip] ? actor2.footwork : null,
      movement = N ?? (actor2.stride ? clips[actor2.stride.clip] : null),
      P = weakMap2.get(actor2)
    P ||
      ((P = {
        motion: r && isHero(actor2) ? r(clips) : null,
        clip: null,
        movement,
        current: new Float32Array(stride),
        fade: 1,
        from: new Float32Array(stride * 2),
      }),
      weakMap2.set(actor2, P))
    let motionPose = P.motion?.update(/** @type {Rig.Actor & import("../characters/wardrobe/contracts.ts").MotionActor} */ (actor2), /** @type {(Rig.Walk & import("../characters/wardrobe/contracts.ts").Locomotion)|null} */ (N), O),
      ut = motionPose ?? actor2,
      clip = clips[ut.clip]
    if (!clip) throw new Error('Unknown ' + actor2.side + ' animation ' + ut.clip)
    let yt = N?.full && !motionPose?.recovering,
      clip2 = yt ? N : clip,
      ve = P.movement !== movement && !motionPose?.recovering
    ;((P.clip !== clip2 || ve || motionPose?.restart) &&
      ((P.footClip = null),
      (P.planted = !!N && P.movement === N && (!motionPose || P.weight > 0.9)),
      (P.fade = !P.clip || (isEcho(actor2) && !actor2.smoothEcho) ? 1 : 0),
      w &&
        ((P.push = clip === clips[w.clip]),
        (P.entry = w.entries[ut.clip]),
        (P.step = P.push || P.entry || (clip === clips[w.idle] && !N)),
        (P.turning = yt && P.clip !== null),
        (P.turnAge = 0),
        (P.swingLeft = /** @type {number} */ (actor2.displayYaw) > P.lastYaw),
        (P.x = P.lastX),
        (P.z = P.lastZ),
        (P.yaw = P.lastYaw)),
      (P.duration = motionPose?.duration ?? P.entry ?? (P.step ? 0.34 : actor2.side === 'boss' ? 0.095 : 0.066)),
      motionPose && !P.fade && (motionPose.serial++, (P.history ??= new Float32Array(count * 4)), P.history.fill(0)),
      (P.drawing = hadBlade && !P.hadBlade),
      (P.clip = clip2),
      P.from.set(P.current)),
      (P.hadBlade = hadBlade),
      (P.movement = movement),
      (P.weight = N?.weight),
      yt || F(P.current, clip, ut.time, ut.loop),
      N && (q(N, P.current, ut.time, yt), yt && P.current.set(float32Array2)))
    let Gt = actor2.y === 0 ? actor2.bladeFloor : void 0,
      impactPose = actor2.impactPose
    if (
      (impactPose?.from && (F(P.current, clips[impactPose.from.base], impactPose.from.time, !1), et(P.current, impactPose.from, Gt)),
      impactPose?.weight && et(P.current, impactPose, Gt),
      actor2.pitch && Oo(P.current, actor2.pitch, z),
      actor2.recoil && clip === clips.hammer_idle && !o?.handlesRecoil?.(actor2) && lt(P.current, actor2.recoil),
      N && !yt && N.weight > 0 && !actor2.fullBodyAccent
        ? Z(P.current)
        : !N && movement && movement !== clip && (F(float32Array2, /** @type {Rig.Clip} */ (movement), /** @type {NonNullable<Rig.Actor["stride"]>} */ (actor2.stride).time, !0), L(P.current)),
      P.fade < 1)
    ) {
      if (((P.fade = Math.min(1, P.fade + (motionPose?.delta ?? O) / P.duration)), motionPose?.outgoing)) {
        let { clip: clip3, time } = motionPose.outgoing
        ;((P.previous ??= P.from.subarray(0, stride)), F(P.previous, clips[clip3], time, !1))
      }
      ;(P.from.set(P.current, stride),
        Y(P.current, clip, P.from, 0, stride, smoothStep(P.fade), P.history, P.drawing, Gt),
        P.step && P.fade < 1 && /** @type {ReturnType<typeof Gn>["step"]} */ (step)(P, actor2, stride),
        P.planted && /** @type {number} */ (N?.weight) > 0 && !actor2.fullBodyAccent && Z(P.current))
    }
    ;(P.turning && (P.from.set(P.current, stride), /** @type {ReturnType<typeof Gn>["step"]} */ (step)(P, actor2, stride, O)),
      motionPose &&
        ((motionPose.fade = smoothStep(P.fade)), (motionPose.blendPoses = P.fade < 1 ? P.from : null), (actor2.motionPose = motionPose)))
    let jt = nt * f * 12,
      lastYaw = actor2.displayYaw ?? actor2.yaw
    w && ((P.lastX = actor2.x), (P.lastZ = actor2.z), (P.lastYaw = lastYaw))
    let cosine = Math.cos(lastYaw),
      sine = Math.sin(lastYaw),
      _e = motionPose?.outgoing && P.fade < 1 ? motionPose.outgoing : ut,
      clip4 = clips[_e.clip],
      De = (_e === ut ? smoothStep(P.fade) : 1 - smoothStep(P.fade)) * (1 - (N?.weight ?? 0))
    ;(clip4.footLocks && De > 0 && !actor2.motionState?.aerial && actor2.y <= 0.001
      ? /** @type {ReturnType<typeof Gn>["anchorFeet"]} */ (anchorFeet)(P, /** @type {Rig.Clip&Required<Pick<Rig.Clip,"footLocks">>} */ (clip4), _e.time, actor2, cosine, sine, motionPose?.delta ?? O, De)
      : (P.footClip = null),
      clip4.pivot && actor2.pivotStep && /** @type {ReturnType<typeof Wn>} */ (V)(P.current, clip4.pivot, actor2.pivotStep))
    writePose(actor2, $, jt, cosine, sine, o?.(actor2, P.current, /** @type {Rig.Rig&Parameters<Lib.Deform>[2]} */ (t)) ?? P.current)
  }
  function writePose(/** @type {Rig.Actor} */ position, /** @type {Float32Array} */ $, /** @type {number} */ jt, /** @type {number} */ St, /** @type {number} */ Vt, /** @type {Float32Array} */ re) {
    ;(Do(re, float32Array, $, jt), e && position.secondary && Yo($, jt, count, e))
    let ke = z
    for (let xt of keys) {
      let _t = re[ke++],
        mo = re[ke++],
        Ye = re[ke++]
      ;(position[xt]?.isVector3 || (position[xt] = new Vector3()),
        position[xt].set(position.x + St * _t + Vt * Ye, position.y + mo, position.z + St * Ye - Vt * _t))
    }
    let Me = /** @type {Rig.Weapon} */ (position.visualWeapon ?? position.weapon)
    if (weaponLook(Me).twinHands) {
      let xt = jt + /** @type {Rig.Hands} */ (hands).left.index * 12,
        _t = jt + /** @type {Rig.Hands} */ (hands).right.index * 12
      ;(Lt(position, 'leftHand', /** @type {Rig.Hands} */ (hands).left.wrist, $, xt, St, Vt),
        Lt(position, 'rightHand', /** @type {Rig.Hands} */ (hands).right.wrist, $, _t, St, Vt),
        Lt(position, 'leftTip', /** @type {Rig.Hands} */ (hands).left.tip, $, xt, St, Vt),
        Lt(position, 'rightTip', /** @type {Rig.Hands} */ (hands).right.tip, $, _t, St, Vt),
        /** @type {THREE.Vector3} */ (position.tip).copy(/** @type {THREE.Vector3} */ (position.rightTip)),
        /** @type {THREE.Vector3} */ (position.base).copy(/** @type {THREE.Vector3} */ (position.rightHand)))
    } else if (t.bladeMarkers?.[Me]) {
      let bladeMarker = t.bladeMarkers[Me],
        _t = jt + (count - 1) * 12
      ;(Lt(position, 'base', bladeMarker.base, $, _t, St, Vt), Lt(position, 'tip', bladeMarker.tip, $, _t, St, Vt))
    }
  }
}
var $o = {
  base: [0, 0.1, 0],
  tip: [0.05, 1.23, 0],
}
function Ti(/** @type {Pick<Rig.GripRig,'bladeMarkers'>} */ t, /** @type {string} */ n) {
  return t.bladeMarkers?.[n] ?? $o
}
var jn = new Vector3(0, 1, 0),
  No = new Vector3(1, 1, 1)
function ht(/** @type {THREE.Matrix4} */ t, /** @type {Float32Array} */ n, /** @type {number} */ e) {
  return t.set(
    n[e],
    n[e + 1],
    n[e + 2],
    n[e + 3],
    n[e + 4],
    n[e + 5],
    n[e + 6],
    n[e + 7],
    n[e + 8],
    n[e + 9],
    n[e + 10],
    n[e + 11],
    0,
    0,
    0,
    1,
  )
}
function Be(/** @type {THREE.Vector3|null|undefined} */ nock) {
  let vector33 = new Vector3(),
    vector34 = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion()
  function i(/** @type {Rig.GripSamples} */ a, /** @type {number} */ c, s = 0) {
    let { grips, gripStride, frames } = a,
      u = c * frames,
      m = Math.min(Math.floor(u), frames - 1),
      to2 = u - m,
      g = m * gripStride + s,
      x = g + gripStride
    ;(vector33.fromArray(grips, g).lerp(vector34.fromArray(grips, x), to2),
      quaternion.fromArray(grips, g + 3).slerp(quaternion2.fromArray(grips, x + 3), to2),
      nock?.fromArray(grips, g + 7).lerp(vector34.fromArray(grips, x + 7), to2))
  }
  return {
    position: vector33,
    rotation: quaternion,
    nock,
    read: i,
  }
}
/** @param {THREE.Vector3} [e] */ function Kt(/** @type {Rig.Hand} */ t, /** @type {number} */ n, e) {
  let vector33 = new Vector3(),
    r = Be(e)
  return (/** @type {THREE.Matrix4} */ matrix, /** @type {Float32Array} */ a, /** @type {number} */ c, /** @type {Rig.PropClip|Rig.GripSamples} */ s, /** @type {number} */ l) => {
    ;(r.read(/** @type {Rig.GripSamples} */ (s), l, n),
      ht(matrix, a, (c + t.index) * 12),
      vector33.fromArray(t.wrist).applyMatrix4(matrix),
      matrix.compose(r.position.add(vector33), r.rotation, No))
  }
}
function Jt(/** @type {number} */ t, /** @type {THREE.Matrix4} */ n) {
  return (/** @type {THREE.Matrix4} */ e, /** @type {Float32Array} */ o, /** @type {number} */ r) => ht(e, o, (r + t) * 12).multiply(n)
}
function Re(/** @type {Pick<Rig.Skeleton,'centers'>} */ t) {
  let quaternion = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    r = new Vector3()
  return (/** @type {THREE.Matrix4} */ matrix, /** @type {Float32Array} */ a, /** @type {number} */ c, /** @type {number} */ s) => {
    let l = c + s * 8
    quaternion.fromArray(a, l)
    let p = a[l + 7]
    return (
      vector34.fromArray(t.centers, s * 3).applyQuaternion(quaternion),
      r.fromArray(a, l + 4).addScaledVector(vector34, -p),
      matrix.compose(r, quaternion, vector33.setScalar(p))
    )
  }
}
function On(/** @type {Rig.GripRig} */ t, /** @type {Rig.Hand} */ n, /** @type {THREE.Matrix4} */ e) {
  let o = t.count - 1,
    r = Jt(o, e),
    i = Re(t),
    matrix4 = new Matrix4(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  function l(/** @type {THREE.Vector3} */ p, /** @type {Float32Array} */ f, /** @type {number} */ u) {
    ;(p.setFromMatrixPosition(e).applyMatrix4(i(matrix4, f, u, o)), p.applyMatrix4(i(matrix4, f, u, n.index).invert()))
  }
  return (/** @type {THREE.Matrix4} */ p, /** @type {Float32Array} */ f, /** @type {number} */ u, /** @type {Rig.PropClip|Rig.GripSamples} */ m, /** @type {number} */ h) => {
    if ((r(p, f, u), !m?.samples)) return
    let g = h * /** @type {number} */ (m.frames),
      x = Math.min(Math.floor(g), /** @type {number} */ (m.frames) - 1),
      k = /** @type {number} */ (m.offset) + x * t.stride
    ;(l(vector33, m.samples, k),
      l(vector34, m.samples, k + t.stride),
      ht(matrix4, f, (u + n.index) * 12),
      p.setPosition(vector33.lerp(vector34, g - x).applyMatrix4(matrix4)))
  }
}
function Dn(/** @type {Rig.GripRig} */ t, /** @type {Rig.Side} */ n, /** @type {THREE.Vector3|null|undefined} */ e, /** @type {THREE.Matrix4|null|undefined} */ o) {
  let hand = t.hands[n],
    i = n === 'left',
    a = !i && o && new Quaternion().setFromRotationMatrix(o),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    quaternion3 = new Quaternion(),
    p = de(),
    float32Array = new Float32Array(4),
    u = hand.index * 8,
    m = (t.count - 1) * 8,
    vector33 = new Vector3(),
    matrix4 = new Matrix4(),
    vector34 = new Vector3(),
    k = new Vector3(),
    quaternion4 = new Quaternion(),
    b = e && new Vector3(),
    v = Be(e && new Vector3()),
    /** @type {Rig.GripActor|null|undefined} */ y,
    /** @type {number} */ M,
    /** @type {Rig.Sample|undefined} */ z,
    /** @type {boolean|number|undefined} */ U,
    /** @type {boolean} */ T
  return /** @param {Rig.Sample} [E] @param {Rig.PropClip} [G] */ (/** @type {THREE.Matrix4} */ matrix, /** @type {Float32Array} */ V, /** @type {number} */ S, /** @type {Rig.GripActor|undefined} */ I, E, G) => {
    let motionPose = I?.motionPose
    if (!motionPose) {
      y = null
      return
    }
    let D = i && /** @type {Rig.PropClip} */ (G).gripStride
    ;((y !== I || M !== motionPose.serial) &&
      (float32Array.fill(0),
      (T = y === I && motionPose.serial === M + 1),
      (U = T && (D || E !== z || U)),
      T && v.rotation.copy(quaternion4),
      U && (v.position.copy(k), v.nock?.copy(/** @type {THREE.Vector3} */ (b))),
      (y = I),
      (M = motionPose.serial),
      (z = E)),
      ht(matrix4, V, (S + hand.index) * 12),
      vector33.fromArray(hand.wrist).applyMatrix4(matrix4),
      matrix.decompose(k, quaternion4, vector34),
      k.sub(vector33),
      motionPose.fade >= 1 && (U = !1))
    let K = a && (!G || G.gripStride),
      blendPoses = motionPose.blendPoses,
      to2 = 1 - motionPose.fade
    if (U) {
      let A = /** @type {Rig.GripClip|undefined} */ (D && motionPose.outgoing && t.clips[motionPose.outgoing.clip])
      ;(A?.gripStride && v.read(A, C.clamp(/** @type {NonNullable<Rig.Motion["outgoing"]>} */ (motionPose.outgoing).time / A.seconds, 0, 1)),
        k.lerp(v.position, to2),
        blendPoses || quaternion4.slerp(v.rotation, to2),
        e?.lerp(/** @type {THREE.Vector3} */ (v.nock), to2))
    }
    let B = blendPoses && (K || U)
    ;(B &&
      (quaternion.setFromRotationMatrix(matrix4).normalize(),
      K && quaternion4.fromArray(/** @type {Float32Array} */ (blendPoses), t.stride + m).multiply(/** @type {THREE.Quaternion} */ (a)),
      K || D ? quaternion2.fromArray(/** @type {Float32Array} */ (blendPoses), t.stride + u) : quaternion2.copy(quaternion),
      quaternion4.premultiply(quaternion2.conjugate()),
      K && (!T || motionPose.outgoing) ? quaternion3.fromArray(/** @type {Float32Array} */ (blendPoses), m).multiply(/** @type {THREE.Quaternion} */ (a)) : quaternion3.copy(v.rotation),
      quaternion3.premultiply(quaternion2.fromArray(/** @type {Float32Array} */ (blendPoses), u).conjugate()),
      quaternion4
        .copy(p(quaternion3, quaternion4, motionPose.fade, float32Array))
        .premultiply(quaternion)
        .normalize()),
      (U || B) && matrix.compose(vector33.add(k), quaternion4, vector34),
      b?.copy(/** @type {THREE.Vector3} */ (e)))
  }
}
function Yn(/** @type {Rig.ReadHand} */ t, /** @type {Rig.ReadHand} */ n, /** @type {boolean} */ e) {
  let matrix4 = new Matrix4(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    a = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion()
  return (/** @type {THREE.Matrix4} */ l, /** @type {Float32Array} */ p, /** @type {number} */ f) => {
    ;(t(l, p, f), n(matrix4, p, f), vector33.setFromMatrixPosition(l), vector34.setFromMatrixPosition(matrix4).sub(vector33))
    let u = vector34.length(),
      m = 1 - C.smoothstep(u, e ? 0.84 : 0.24, e ? 0.95 : 0.36)
    if (!m || u < 0.04) return
    ;(vector34.multiplyScalar((e ? 1 : -1) / u), a.copy(jn).transformDirection(l))
    let h = m * C.smoothstep(a.dot(vector34), 0.66, 0.9)
    h &&
      (quaternion.setFromUnitVectors(a, vector34),
      quaternion2.identity().slerp(quaternion, h),
      l.premultiply(matrix4.makeRotationFromQuaternion(quaternion2)).setPosition(vector33))
  }
}
function $n(/** @type {THREE.Mesh[]} */ t, /** @type {Rig.ReadHand|null} */ n, /** @type {Rig.Joints|undefined} */ e) {
  let o = [new Vector3(0, -0.75, -0.213), new Vector3(0, 0.75, -0.213)],
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    matrix4 = new Matrix4()
  return /** @param {THREE.Matrix4} [s] @param {Float32Array} [l] @param {number} [p] */ (/** @type {THREE.Vector3} */ c, s, l, p) => {
    if (s && c.z < -0.22) {
      ;(e ? vector34.lerpVectors(e.index_02_r, e.middle_02_r, 0.5) : (/** @type {Rig.ReadHand} */ (n)(matrix4, /** @type {Float32Array} */ (l), /** @type {number} */ (p)), vector34.setFromMatrixPosition(matrix4)),
        vector34.applyMatrix4(matrix4.copy(s).invert()))
      let f = vector34.distanceTo(c),
        u = 1 - (e ? C.smoothstep(f, 0.28, 0.39) : C.smoothstep(f, 0.16, 0.26))
      c.lerp(vector34, u * C.smoothstep(-c.z, 0.22, 0.37))
    }
    for (let index = 0; index < t.length; index++) {
      let u = t[index]
      ;(vector33.subVectors(o[index], c),
        u.position.lerpVectors(o[index], c, 0.5),
        (u.scale.y = vector33.length()),
        u.quaternion.setFromUnitVectors(jn, vector33.normalize()))
    }
  }
}
function Ue(/** @type {Record<string,Rig.Clip>} */ t, /** @type {Rig.Clip} */ n, /** @type {number} */ e, /** @type {Rig.Walk} */ o, /** @type {(clip:Rig.Clip,time:number,weight:number)=>void} */ r) {
  let i = 0
  for (let track of o.tracks) !o.weight || !track.weight || ((i += track.weight), r(t[track.clip], track.time, track.weight / i))
  ;(!i || o.weight < 0.999) && r(n, e, i ? 1 - o.weight : 1)
}
function Nn(/** @type {Record<string,Rig.Clip>} */ t, /** @type {number} */ gripStride) {
  let vector33 = new Vector3(),
    quaternion = new Quaternion(),
    vector34 = new Vector3(),
    i = Be(gripStride === 10 ? new Vector3() : null),
    float32Array = new Float32Array(gripStride * 2),
    c = {
      frames: 1,
      grips: float32Array,
      gripStride,
    }
  function s(/** @type {Rig.Clip} */ l, /** @type {number} */ p, /** @type {number} */ to2) {
    ;(i.read(/** @type {Rig.GripClip} */ (l), (p % l.seconds) / l.seconds),
      vector33.lerp(i.position, to2),
      quaternion.slerp(i.rotation, to2),
      i.nock && vector34.lerp(i.nock, to2))
  }
  return (/** @type {Rig.Clip} */ l, /** @type {number} */ p, /** @type {Rig.Walk|null|undefined} */ f, /** @type {Rig.Motion|null|undefined} */ u) => {
    if (!f?.full || u?.recovering) return l
    let m = u ? (t[f.idle] ?? l) : l
    return !f.weight && m === l
      ? l
      : (Ue(t, m, u?.time ?? p, f, s), vector33.toArray(float32Array), quaternion.toArray(float32Array, 3), gripStride === 10 && vector34.toArray(float32Array, 7), c)
  }
}
function Kn(/** @type {readonly THREE.BufferGeometry[]} */ t, n = !1) {
  let e = t[0].index !== null,
    set3 = new Set(Object.keys(t[0].attributes)),
    set4 = new Set(Object.keys(t[0].morphAttributes)),
    /** @type {Rig.MeshMorphs} */ i = {},
    /** @type {Record<string,Rig.Attribute[][]>} */ a = {},
    morphTargetsRelative = t[0].morphTargetsRelative,
    bufferGeometry = new BufferGeometry()
  bufferGeometry.morphTargetsRelative = morphTargetsRelative
  let l = 0
  for (let p = 0; p < t.length; ++p) {
    let geometry = t[p],
      u = 0,
      m = 0
    if (e !== (geometry.index !== null))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.',
        ),
        null
      )
    for (let h in geometry.attributes) {
      if (!set3.has(h))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '. All geometries must have compatible attributes; make sure "' +
              h +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        )
      ;(i[h] === void 0 && (i[h] = []), i[h].push(geometry.attributes[h]), u++)
    }
    if (u !== set3.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. Make sure all geometries have the same number of attributes.',
        ),
        null
      )
    if (morphTargetsRelative !== geometry.morphTargetsRelative)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. .morphTargetsRelative must be consistent throughout all geometries.',
        ),
        null
      )
    for (let h in geometry.morphAttributes) {
      if (!set4.has(h))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '.  .morphAttributes must be consistent throughout all geometries.',
          ),
          null
        )
      if (/** @type {Rig.MeshMorphs} */ (geometry.morphAttributes)[h].length !== /** @type {Rig.MeshMorphs} */ (t[0].morphAttributes)[h].length)
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '. All geometries must have the same number of morph targets for the "' +
              h +
              '" morph attribute.',
          ),
          null
        )
      ;(a[h] === void 0 && (a[h] = []), a[h].push(/** @type {Rig.MeshMorphs} */ (geometry.morphAttributes)[h]), m++)
    }
    if (m !== set4.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. Make sure all geometries have the same number of morph attributes.',
        ),
        null
      )
    if (n) {
      let h
      if (e) h = /** @type {THREE.BufferAttribute} */ (geometry.index).count
      else if (geometry.attributes.position !== void 0) h = geometry.attributes.position.count
      else
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '. The geometry must have either an index or a position attribute',
          ),
          null
        )
      ;(bufferGeometry.addGroup(l, h, p), (l += h))
    }
  }
  if (e) {
    let p = 0,
      f = []
    for (let u = 0; u < t.length; ++u) {
      let m = /** @type {THREE.BufferAttribute} */ (t[u].index)
      for (let h = 0; h < m.count; ++h) f.push(m.getX(h) + p)
      p += t[u].attributes.position.count
    }
    bufferGeometry.setIndex(f)
  }
  for (let p in i) {
    let f = Zn(i[p])
    if (!f)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
            p +
            ' attribute.',
        ),
        null
      )
    bufferGeometry.setAttribute(p, f)
  }
  for (let p in a) {
    let f = a[p][0].length
    if (f !== 0) {
      ;((bufferGeometry.morphAttributes = bufferGeometry.morphAttributes || {}), (/** @type {Rig.MeshMorphs} */ (bufferGeometry.morphAttributes)[p] = []))
      for (let u = 0; u < f; ++u) {
        let m = []
        for (let g = 0; g < a[p].length; ++g) m.push(a[p][g][u])
        let h = Zn(m)
        if (!h)
          return (
            console.error(
              'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
                p +
                ' morphAttribute.',
            ),
            null
          )
        ;/** @type {Rig.MeshMorphs} */ (bufferGeometry.morphAttributes)[p].push(h)
      }
    }
  }
  return bufferGeometry
}
function Zn(/** @type {Rig.Attribute[]} */ t) {
  let n,
    e,
    o,
    /** @type {number|undefined} */ gpuType = -1,
    i = 0
  for (let l = 0; l < t.length; ++l) {
    let p = t[l]
    if ((n === void 0 && (n = p.array.constructor), n !== p.array.constructor))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.',
        ),
        null
      )
    if ((e === void 0 && (e = p.itemSize), e !== p.itemSize))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.',
        ),
        null
      )
    if ((o === void 0 && (o = p.normalized), o !== p.normalized))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.',
        ),
        null
      )
    if ((gpuType === -1 && (gpuType = p.gpuType), gpuType !== p.gpuType))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.',
        ),
        null
      )
    i += p.count * e
  }
  let a = new /** @type {THREE.TypedArrayConstructor} */ (n)(i),
    bufferAttribute = new BufferAttribute(a, /** @type {number} */ (e), o),
    s = 0
  for (let l = 0; l < t.length; ++l) {
    let p = t[l]
    if (p.isInterleavedBufferAttribute) {
      let f = s / /** @type {number} */ (e)
      for (let index = 0, m = p.count; index < m; index++)
        for (let index2 = 0; index2 < /** @type {number} */ (e); index2++) {
          let component = p.getComponent(index, index2)
          bufferAttribute.setComponent(index + f, index2, component)
        }
    } else a.set(p.array, s)
    s += p.count * /** @type {number} */ (e)
  }
  return (gpuType !== void 0 && (bufferAttribute.gpuType = /** @type {THREE.AttributeGPUType} */ (gpuType)), bufferAttribute)
}
function Gi(/** @type {THREE.BufferGeometry} */ geometry, /** @type {number} */ n) {
  if (n === rn)
    return (
      console.warn('THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.'),
      geometry
    )
  if (n === ze || n === sn) {
    let index = geometry.getIndex()
    if (index === null) {
      let i = [],
        attribute = geometry.getAttribute('position')
      if (attribute !== void 0) {
        for (let index2 = 0; index2 < attribute.count; index2++) i.push(index2)
        ;(geometry.setIndex(i), (index = /** @type {THREE.BufferAttribute} */ (geometry.getIndex())))
      } else
        return (
          console.error(
            'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.',
          ),
          geometry
        )
    }
    let o = index.count - 2,
      r = []
    if (n === ze) for (let index3 = 1; index3 <= o; index3++) (r.push(index.getX(0)), r.push(index.getX(index3)), r.push(index.getX(index3 + 1)))
    else
      for (let index4 = 0; index4 < o; index4++)
        index4 % 2 === 0
          ? (r.push(index.getX(index4)), r.push(index.getX(index4 + 1)), r.push(index.getX(index4 + 2)))
          : (r.push(index.getX(index4 + 2)), r.push(index.getX(index4 + 1)), r.push(index.getX(index4)))
    return (
      r.length / 3 !== o &&
        console.error(
          'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.',
        ),
      geometry.setIndex(r),
      geometry.clearGroups(),
      geometry
    )
  } else return (console.error('THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:', n), geometry)
}
var Wt = 0.0155,
  ge = new Vector3(0, 1, 0),
  Zo = new Vector3(1, 1, 1)
function Jn(/** @type {THREE.Matrix4} */ t, /** @type {Float32Array} */ n, /** @type {number} */ e) {
  let elements = t.elements
  for (let index = 0; index < 3; index++)
    ((n[e++] = elements[index]), (n[e++] = elements[index + 4]), (n[e++] = elements[index + 8]), (n[e++] = elements[index + 12]))
}
function to(/** @type {Rig.GripRig} */ t, /** @type {Rig.Side} */ n, /** @type {number} */ e, /** @type {number} */ o) {
  let hand = t.hands[n],
    i = new Vector3().fromArray(gt[n].center),
    a = new Vector3().fromArray(gt[n].axis).normalize(),
    c = /** @type {NonNullable<Rig.GripRig['gripPose']>} */ (t.gripPose)[n].map(([V, S]) => ({
      index: V,
      relative: new Matrix4().fromArray(S),
    })),
    matrix4 = new Matrix4(),
    matrix42 = new Matrix4(),
    matrix43 = new Matrix4(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    m = new Vector3(),
    h = new Vector3(),
    g = new Vector3(),
    x = new Vector3(),
    k = new Vector3(),
    w = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    quaternion3 = new Quaternion(),
    quaternion4 = new Quaternion(),
    /** @type {number} */ z
  function U(/** @type {Float32Array} */ V, /** @type {number} */ S, /** @type {THREE.Vector3} */ I, /** @type {THREE.Vector3} */ E, /** @type {number} */ G) {
    ;(ht(matrix4, V, (S + hand.index) * 12), vector33.fromArray(hand.wrist).applyMatrix4(matrix4), m.copy(a).transformDirection(matrix4))
    let W = m.dot(E),
      D = W < 0 ? -1 : 1,
      K = C.smoothstep(Math.abs(W), 0.25, 0.59)
    if (!K) return 0
    ;(m.multiplyScalar(D), quaternion.setFromUnitVectors(m, E), vector34.copy(i).applyMatrix4(matrix4).sub(vector33).applyQuaternion(quaternion))
    let Y = h.subVectors(vector33, I).dot(E)
    ;((z = C.clamp(Y, e + (D > 0 ? 0.045 : 0.1), o - (D > 0 ? 0.1 : 0.045))),
      h.copy(I).addScaledVector(E, z).sub(vector33),
      x.copy(h).addScaledVector(E, Y - z))
    let F = Math.max(vector34.distanceTo(x), Math.abs(Y - z)),
      B = K * (1 - C.smoothstep(F, G, G + 0.05))
    if (!B) return 0
    let angle = Math.atan2(g.crossVectors(vector34, x).dot(E), vector34.dot(x))
    return (
      quaternion2.setFromAxisAngle(E, C.clamp(angle, -0.45, 0.45)),
      vector34.applyQuaternion(quaternion2),
      g.subVectors(vector34, h),
      quaternion2.multiply(quaternion),
      B
    )
  }
  function T(/** @type {THREE.Quaternion} */ V, /** @type {THREE.Vector3} */ S, /** @type {THREE.Vector3} */ I) {
    ;(quaternion2.premultiply(V), vector34.applyQuaternion(V), h.copy(S).addScaledVector(I, z), g.addVectors(vector33, vector34).sub(h))
  }
  function R(/** @type {Float32Array} */ V, /** @type {number} */ S, /** @type {number} */ to2, E = 0) {
    if ((E && (to2 *= 1 - E * C.smoothstep(g.length(), 0.026, 0.055)), !!to2)) {
      ;(quaternion3.identity().slerp(quaternion2, to2),
        matrix4.premultiply(matrix42.makeRotationFromQuaternion(quaternion3)),
        w.fromArray(hand.wrist).applyMatrix4(matrix4),
        w.subVectors(vector33, w),
        E && w.addScaledVector(g, -to2 * E),
        w.add(k.setFromMatrixPosition(matrix4)),
        matrix4.setPosition(w),
        Jn(matrix4, V, (S + hand.index) * 12))
      for (let { index, relative } of c) {
        let D = (S + index) * 12
        ;(matrix42.multiplyMatrices(matrix4, relative),
          to2 < 1 &&
            (ht(matrix43, V, D),
            w.setFromMatrixPosition(matrix43).lerp(k.setFromMatrixPosition(matrix42), to2),
            quaternion3.setFromRotationMatrix(matrix43).slerp(quaternion4.setFromRotationMatrix(matrix42), to2),
            matrix42.compose(w, quaternion3, Zo)),
          Jn(matrix42, V, D))
      }
    }
  }
  return {
    measure: U,
    rotate: T,
    apply: R,
    wrist: vector33,
    socket: vector34,
    shift: g,
  }
}
function Ko(/** @type {ReturnType<typeof to>} */ t, /** @type {ReturnType<typeof to>} */ n, /** @type {number|undefined} */ e) {
  let o = e && Math.cos(e * 0.5),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    a = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    matrix4 = new Matrix4()
  return (/** @type {THREE.Matrix4} */ p, /** @type {THREE.Vector3} */ f, /** @type {THREE.Vector3} */ u, /** @type {number} */ m) => {
    ;(vector33.subVectors(n.wrist, t.wrist), vector34.subVectors(n.socket, t.socket))
    let h = vector33.dot(u),
      g = vector33.lengthSq() - vector34.lengthSq()
    if (g <= 0 || Math.abs(h) <= 0.07) return
    let x = Math.sign(h) * Math.sqrt(g)
    ;(a.copy(u).multiplyScalar(x).sub(vector34).normalize(), vector33.normalize())
    let k = m * C.smoothstep(Math.abs(h), 0.07, 0.13) * C.smoothstep(a.dot(vector33), 0.7, 0.87)
    k &&
      (quaternion.setFromUnitVectors(a, vector33),
      e && quaternion.w < /** @type {number} */ (o) ? quaternion2.identity().slerp(quaternion, (k * e) / (2 * Math.acos(quaternion.w))) : quaternion2.identity().slerp(quaternion, k),
      p.premultiply(matrix4.makeRotationFromQuaternion(quaternion2)),
      u.applyQuaternion(quaternion2),
      t.rotate(quaternion2, f, u),
      n.rotate(quaternion2, f, u))
  }
}
function eo(/** @type {Rig.GripRig} */ t, /** @type {THREE.Object3D} */ n, /** @type {Rig.Side} */ e, /** @type {number} */ o, /** @type {number} */ r, /** @type {boolean} */ i = !1, /** @type {Rig.Data|null|undefined} */ a = null, /** @type {number|undefined} */ c) {
  if (!t.gripPose) return
  let s = to(t, e, o, r),
    l = i && to(t, 'left', o, r),
    p = i && Ko(s, /** @type {ReturnType<typeof to>} */ (l), c),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    m = new Vector3(),
    matrix4 = new Matrix4(),
    g = new Vector3()
  return (
    a && g.fromArray(a),
    n.updateMatrix(),
    (/** @type {Float32Array} */ x, /** @type {number} */ k, /** @type {THREE.Matrix4} */ w) => {
      ;(matrix4.multiplyMatrices(w, n.matrix), vector34.copy(ge).transformDirection(matrix4), vector33.copy(g).applyMatrix4(matrix4))
      let b = s.measure(x, k, vector33, vector34, 0.08),
        v = r > 0.6 ? 0.1 + 0.08 * (1 - b) : 0.1,
        y = l && l.measure(x, k, vector33, vector34, v)
      ;(!b && !y) ||
        (m.setFromMatrixPosition(w),
        b && y && /** @type {ReturnType<typeof Ko>} */ (p)(w, vector33, vector34, b * y),
        b && (m.addScaledVector(s.shift, b), s.apply(x, k, b)),
        y &&
          (m.addScaledVector(/** @type {ReturnType<typeof to>} */ (l).shift, y * (1 - b)),
          b && (/** @type {ReturnType<typeof to>} */ (l).shift.sub(s.shift), /** @type {ReturnType<typeof to>} */ (l).shift.addScaledVector(vector34, -/** @type {ReturnType<typeof to>} */ (l).shift.dot(vector34))),
          /** @type {ReturnType<typeof to>} */ (l).apply(x, k, y, b)),
        w.setPosition(m))
    }
  )
}
function no(/** @type {Pick<Rig.GripRig,'hands'>} */ t) {
  let matrix4 = new Matrix4(),
    { right, left } = t.hands,
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    a = new Vector3()
  function c(/** @type {Float32Array} */ s, /** @type {number} */ l, /** @type {Record<Rig.Side,THREE.Vector3>|null|undefined} */ p) {
    p
      ? (vector34.copy(p.right), a.copy(p.left))
      : (ht(matrix4, s, (l + right.index) * 12),
        vector33.fromArray(right.wrist).applyMatrix4(matrix4),
        vector34.fromArray(gt.right.center).applyMatrix4(matrix4),
        ht(matrix4, s, (l + left.index) * 12),
        a.fromArray(gt.left.center).applyMatrix4(matrix4))
  }
  return {
    sample: c,
    wrist: vector33,
    right: vector34,
    left: a,
  }
}
function qt(/** @type {Rig.Contact} */ t, /** @type {Rig.Contact} */ n, /** @type {number} */ e) {
  if (!e) return Object.assign(t, n)
  let o = n.weight * (1 - e)
  ;((t.weight = t.weight * e + o), t.weight && (t.height += ((n.height - t.height) * o) / t.weight))
}
function Jo(/** @type {Rig.GripRig} */ t, /** @type {Rig.Clip&{samples:Float32Array}} */ n, /** @type {THREE.Vector3} */ e, /** @type {ReturnType<typeof Re>} */ o) {
  let vector33 = new Vector3(),
    vector34 = new Vector3(),
    a = new Vector3(),
    matrix4 = new Matrix4(),
    s = new Vector3().fromArray(gt.right.center),
    l = new Vector3().fromArray(gt.left.center),
    { frames, seconds, samples } = n,
    float32Array = new Float32Array(frames + 1),
    h = (frames / seconds) * 0.075,
    g = 0
  for (let index = 0; index <= frames + 1; index++) {
    if (index <= frames) {
      let w = n.offset + index * t.stride
      if (
        (a.copy(s).applyMatrix4(o(matrix4, samples, w, t.hands.right.index)),
        vector33.copy(e).transformDirection(matrix4),
        vector34
          .copy(l)
          .applyMatrix4(o(matrix4, samples, w, t.hands.left.index))
          .sub(a),
        vector34.normalize().dot(vector33) > 0.7)
      )
        continue
    }
    let k = index - 1
    if (k - g >= h)
      for (let index2 = g; index2 <= k; index2++) {
        let b = Math.min(g ? index2 - g : h, k < frames ? k - index2 : h)
        float32Array[index2] = C.smoothstep(b, 0, h)
      }
    g = index + 1
  }
  return float32Array
}
function tr(/** @type {Rig.GripRig} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {THREE.Matrix4|null|undefined} */ o, /** @type {THREE.Vector3|false} */ r) {
  let matrix4 = new Matrix4(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    s = new Vector3(),
    l = Re(t),
    p = /** @type {WeakMap<Rig.Clip,Float32Array>} */ (r && new WeakMap())
  /** @param {THREE.Vector3|false} [R] */ function f(/** @type {Rig.Side} */ T, R) {
    let V = t.hands[T].index,
      S = new Vector3().fromArray(gt[T].center),
      I = new Vector3().fromArray(gt[T].axis)
    return (/** @type {Rig.Contact} */ E, /** @type {Float32Array} */ G, /** @type {number} */ W, /** @type {boolean} */ D, /** @type {number} */ K) => {
      ;(D ? l(matrix4, G, W, V) : ht(matrix4, G, (W + V) * 12), R && (E.facing = s.copy(R).transformDirection(matrix4).dot(vector34)))
      let Y = Math.abs(s.copy(I).transformDirection(matrix4).dot(vector34))
      ;(s.copy(S).applyMatrix4(matrix4).sub(vector33), (E.height = C.clamp(s.dot(vector34), n + 0.04, e - 0.04)))
      let F = s.addScaledVector(vector34, -E.height).length(),
        B = Math.max(1 - C.smoothstep(F, 0.075, 0.14), C.smoothstep(Y, 0.18, 0.56))
      E.weight = B * (1 - C.smoothstep(F, K, K + 0.085))
    }
  }
  let u = f('right', r),
    m = f('left'),
    h = {
      right: /** @type {Rig.Contact} */ ({}),
      left: /** @type {Rig.Contact} */ ({}),
      guide: 0,
    },
    g = {
      right: /** @type {Rig.Contact} */ ({}),
      left: /** @type {Rig.Contact} */ ({}),
      guide: 0,
    },
    x = {
      right: /** @type {Rig.Contact} */ ({}),
      left: /** @type {Rig.Contact} */ ({}),
    },
    k = {
      right: /** @type {Rig.Contact} */ ({}),
      left: /** @type {Rig.Contact} */ ({}),
    },
    /** @type {Rig.Motion|null|undefined} */ w,
    /** @type {number|undefined} */ b
  /** @param {Pick<Rig.Pair,'right'|'left'>} pair @param {Float32Array} V @param {number} S @param {THREE.Matrix4} [I] */ function v({ right, left }, V, S, I) {
    let E = !I
    ;((I ??= l(matrix4, V, S, t.count - 1).multiply(/** @type {THREE.Matrix4} */ (o))),
      vector33.setFromMatrixPosition(I),
      vector34.copy(ge).transformDirection(I),
      u(right, V, S, E, e < 0.1 ? 0.27 : 0.16),
      m(left, V, S, E, 0.11 + (1 - right.weight) * 0.09))
  }
  function y(/** @type {Rig.Pair} */ T, /** @type {Rig.Clip&{samples:Float32Array}} */ R, /** @type {number} */ V) {
    if (!T.right.weight) return
    p.has(R) || p.set(R, Jo(t, R, /** @type {THREE.Vector3} */ (r), l))
    let S = /** @type {Float32Array} */ (p.get(R)),
      I = V * R.frames,
      E = Math.min(Math.floor(I), R.frames - 1)
    ;((T.left.weight = C.lerp(S[E], S[E + 1], I - E)),
      (T.guide = Math.max(T.left.weight, 1 - C.smoothstep(T.right.facing, 0.998, 1))))
  }
  function M(/** @type {Rig.Contact} */ T, /** @type {Rig.Contact} */ R, /** @type {Rig.Contact} */ V, /** @type {number} */ fraction) {
    R.weight < 1 || V.weight < 1 || ((T.weight = 1), (T.height = C.lerp(R.height, V.height, fraction)))
  }
  function z(/** @type {Rig.Clip} */ T, /** @type {number} */ R) {
    let V = R * T.frames,
      S = Math.min(Math.floor(V), T.frames - 1),
      I = T.offset + S * t.stride
    return (v(x, /** @type {Float32Array} */ (T.samples), I), v(k, /** @type {Float32Array} */ (T.samples), I + t.stride), V - S)
  }
  function U(/** @type {Rig.Clip} */ T, /** @type {number} */ R, /** @type {number} */ V) {
    let S = z(T, (R % T.seconds) / T.seconds)
    ;(qt(k.right, x.right, S), qt(k.left, x.left, S), qt(h.right, k.right, 1 - V), qt(h.left, k.left, 1 - V))
  }
  return (/** @type {Float32Array} */ T, /** @type {number} */ R, /** @type {THREE.Matrix4} */ V, /** @type {Rig.GripActor} */ S, /** @type {Rig.Clip} */ I, /** @type {number} */ E) => {
    let motionPose = S.motionPose,
      W = o && motionPose?.blendPoses
    if (W && (/** @type {Rig.Motion} */ (motionPose).outgoing || w !== motionPose || b !== /** @type {Rig.Motion} */ (motionPose).serial))
      if (!/** @type {Rig.Motion} */ (motionPose).outgoing && w === motionPose && /** @type {number} */ (b) + 1 === /** @type {Rig.Motion} */ (motionPose).serial)
        (Object.assign(g.right, h.right), Object.assign(g.left, h.left), (g.guide = h.guide))
      else {
        ;(v(g, W, 0), (g.guide = 0))
        let Y = /** @type {Rig.Clip|undefined} */ (r && /** @type {Rig.Motion} */ (motionPose).outgoing && t.clips[/** @type {Rig.Motion} */ (motionPose).outgoing.clip])
        Y?.socketPack && Y.samples && y(g, /** @type {Rig.Clip&{samples:Float32Array}} */ (Y), Math.min(1, /** @type {NonNullable<Rig.Motion["outgoing"]>} */ (/** @type {Rig.Motion} */ (motionPose).outgoing).time / Y.seconds))
      }
    let footwork = S.footwork,
      K = o && I.samples && !S.impactPose?.weight
    if (((h.guide = 0), K && footwork?.full && footwork.weight && !motionPose?.recovering && (!motionPose || motionPose.clip === S.clip)))
      Ue(t.clips, t.clips[/** @type {Rig.Walk} */ (footwork).idle], motionPose?.time ?? S.time, /** @type {Rig.Walk} */ (footwork), U)
    else if ((W ? v(h, W, t.stride) : v(h, T, R, V), K && r && I.socketPack)) y(h, /** @type {Rig.Clip&{samples:Float32Array}} */ (I), E)
    else if (K && h.right.weight < 1 && h.left.weight < 1) {
      let Y = z(I, E)
      ;(M(h.right, x.right, k.right, Y), M(h.left, x.left, k.left, Y))
    }
    return (
      I.keepPrimaryGrip && (h.right.weight = 1),
      W &&
        (qt(h.right, g.right, /** @type {Rig.Motion} */ (motionPose).fade),
        qt(h.left, g.left, /** @type {Rig.Motion} */ (motionPose).fade),
        (h.guide = C.lerp(g.guide, h.guide, /** @type {Rig.Motion} */ (motionPose).fade))),
      (w = motionPose),
      (b = motionPose?.serial),
      h
    )
  }
}
function oo(/** @type {Rig.GripRig} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {THREE.Matrix4|null|undefined} */ o, /** @type {THREE.Vector3|false} */ r) {
  let i = tr(t, n, e, o, r),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    s = new Vector3(),
    l = new Vector3(),
    quaternion = new Quaternion(),
    matrix4 = new Matrix4(),
    u = new Vector3()
  return (/** @type {Float32Array} */ m, /** @type {number} */ h, /** @type {THREE.Matrix4} */ g, /** @type {Rig.GripActor} */ x, /** @type {Rig.Clip} */ k, /** @type {number} */ w) => {
    let { right, left, guide } = i(m, h, g, x, k, w),
      handGrips = /** @type {Record<Rig.Side,THREE.Vector3>} */ (x.handGrips)
    if (!right.weight && !left.weight) return
    ;(vector33.setFromMatrixPosition(g), vector34.copy(ge).transformDirection(g), u.copy(vector34))
    let z = right.weight * left.weight
    if (
      (guide &&
        (ht(matrix4, m, (h + t.hands.right.index) * 12), u.lerp(s.copy(/** @type {THREE.Vector3} */ (r)).transformDirection(matrix4), guide).normalize()),
      z)
    ) {
      s.subVectors(handGrips.left, handGrips.right)
      let U = s.length()
      s.divideScalar(U || 1)
      let T = u.dot(s)
      T < 0 && s.negate()
      let R = Math.abs(T),
        from = C.smoothstep(R, 0.72, 0.93) * C.smoothstep(Math.abs(right.height - left.height), 0.06, 0.12)
      if (guide) {
        let to2 = C.smoothstep(U, 0.04, 0.1) * C.smoothstep(R, 0.15, 0.45)
        from = C.lerp(from, to2, guide)
      }
      u.lerp(s, z * from).normalize()
    }
    ;((guide || z) && (quaternion.setFromUnitVectors(vector34, u), g.premultiply(matrix4.makeRotationFromQuaternion(quaternion)), vector34.copy(u)),
      l.copy(handGrips.left).addScaledVector(vector34, -left.height),
      vector33.lerp(l, left.weight),
      l.copy(handGrips.right).addScaledVector(vector34, -right.height),
      g.setPosition(vector33.lerp(l, right.weight)))
  }
}
var er = {
  standard: {
    setback: 0.24,
    depth: 0.63,
    rake: 0.11,
    aimed: !1,
  },
  bow: {
    setback: 0.18,
    depth: 0.63,
    rake: 0,
    aimed: !0,
  },
  caster: {
    setback: 0.33,
    depth: 0.36,
    rake: 0.25,
    aimed: !0,
  },
}
function ro(/** @type {Rig.Joints} */ t, /** @type {Rig.Side} */ n, /** @type {THREE.Vector3} */ e, /** @type {keyof typeof er} */ o) {
  let { setback, depth, rake, aimed } = er[o],
    s = (/** @type {string} */ G) => t[G + '_' + n[0]],
    l = s('hand'),
    p = s('index_01'),
    f = s('pinky_01'),
    u = s('middle_01'),
    m = s('ring_01'),
    h = s('middle_03'),
    g = s('ring_03'),
    x = s('pinky_02'),
    k = s('index_02'),
    w = n === 'left' ? -1 : 1,
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    y = new Vector3(),
    M = new Vector3(),
    z = new Vector3(),
    U = new Vector3(),
    T = new Vector3(),
    R = new Vector3(),
    V = new Vector3(),
    S = new Vector3(),
    quaternion = new Quaternion(),
    matrix4 = new Matrix4()
  return (/** @type {THREE.Matrix4} */ G, /** @type {boolean|undefined} */ W) => {
    ;(vector33.lerpVectors(u, m, 0.5), vector34.subVectors(p, f))
    let D = vector34.length()
    ;(vector34.normalize(), y.subVectors(vector33, l))
    let K = y.length()
    ;(M.crossVectors(vector34, y).normalize(), y.crossVectors(M, vector34), M.multiplyScalar(w))
    let Y = V.lerpVectors(h, g, 0.5).sub(vector33).dot(M)
    ;(U.copy(vector33)
      .addScaledVector(y, -setback * K)
      .addScaledVector(M, depth * C.clamp(Y, 0.045, 0.067)),
      T.copy(e).applyMatrix4(G))
    let to2 = W ? 1 - C.smoothstep(T.distanceTo(U), 0.23, 0.41) : 1
    if (!to2) return !0
    if ((z.copy(ge).transformDirection(G), vector34.addScaledVector(M, rake), aimed)) {
      S.setFromMatrixColumn(G, 2).normalize()
      let A = S.dot(y)
      Math.abs(A) > 0.5 ? vector34.addScaledVector(y, -S.dot(vector34) / A) : vector34.addScaledVector(S, -S.dot(vector34))
    } else {
      let A = V.subVectors(k, x).dot(y) / Math.max(0.001, D)
      vector34.addScaledVector(y, C.clamp(A * 0.5, -0.45, 0.45))
    }
    vector34.normalize()
    let B = C.smoothstep(z.dot(vector34), 0.65, 0.9) * to2
    return (
      B &&
        (vector34.lerpVectors(z, vector34, B).normalize(),
        quaternion.setFromUnitVectors(z, vector34),
        G.premultiply(matrix4.makeRotationFromQuaternion(quaternion))),
      R.setFromMatrixPosition(G).sub(V.copy(e).applyMatrix4(G)),
      G.setPosition(R.add(T.lerp(U, to2))),
      to2 < 1
    )
  }
}
var Ee = {
    ebony: {
      color: 2372168,
      metalness: 0.7,
      roughness: 0.37,
    },
    silver: {
      color: 12047078,
      metalness: 0.72,
      roughness: 0.23,
    },
    gold: {
      color: 14721876,
      metalness: 0.72,
      roughness: 0.29,
    },
    ice: {
      color: 12647167,
      emissive: 1556220,
      emissiveIntensity: 2.1,
    },
    ember: {
      color: 16770732,
      emissive: 16748589,
      emissiveIntensity: 1.85,
    },
  },
  ft = (/** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e) => new un().scale(t, n, e),
  Qt = (/** @type {number} */ t, /** @type {number} */ n) => new mn(t, n, 5, 32),
  At = (/** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ e) => new fn(t, t, n, 10).translate(0, e, 0),
  Rt = 0.09,
  qe = 1,
  io = 0.08,
  fo = 0.72,
  /** @type {[number,number,number]} */ We = [0, 0.014, 0.104],
  Mt = {
    height: 0.084,
    center: 0.232,
    radius: 0.236,
  }
function bt(/** @type {number[][]} */ t, /** @type {number} */ depth, e = 0.003) {
  let o = new pn(t.map((/** @type {readonly number[]} */ [r, i]) => new Vector2(r, i)))
  return new hn(o, {
    depth,
    bevelThickness: e,
    bevelSize: e,
    bevelSegments: 1,
  }).translate(0, 0, -depth / 2)
}
function we(/** @type {Rig.Part} */ t, n = qe, e = 1, o = 0.217) {
  ;(t('ebony', At(Wt, o + 0.118, (0.118 - o) / 2)),
    t('gold', ft(0.041, 0.069, 0.041).translate(0, -o, 0)),
    t(
      'silver',
      bt(
        [
          [-0.043, 0],
          [-0.054, 0.14],
          [-0.028, 0.76],
          [0, 1],
          [0.029, 0.77],
          [0.054, 0.14],
          [0.043, 0],
        ],
        0.022,
      )
        .scale(e, n, 1)
        .translate(0, Rt, 0),
    ),
    t('ember', ft(0.022 * e, n * 0.455, 0.039).translate(0, Rt + n * 0.455, 0)),
    t(
      'gold',
      bt(
        [
          [-0.19, 0.166],
          [-0.111, 0.07],
          [0, 0.045],
          [0.111, 0.07],
          [0.19, 0.166],
          [0.08, 0.119],
          [0, 0.167],
          [-0.08, 0.119],
        ],
        0.042,
      ).scale(e, 1, 1),
    ),
    t('ebony', ft(0.064, 0.094, 0.055).translate(0, 0.112, 0)),
    t('ember', ft(0.027, 0.048, 0.073).translate(0, 0.112, 0)))
}
function Bt(/** @type {Rig.Part} */ t) {
  ;(t('ebony', At(Wt, 0.186, -0.039)),
    t('gold', At(0.021, 0.014, -0.128)),
    t(
      'ebony',
      bt(
        [
          [-0.065, 0.042],
          [0.045, 0.042],
          [0.32, 0.07],
          [0.38, 0.141],
          [0.109, 0.105],
          [-0.08, 0.141],
        ],
        0.058,
      ).rotateY(-Math.PI / 2),
    ),
    t('gold', Qt(0.058, 0.011).translate(0, 0.085, 0.205)),
    t('gold', Qt(0.045, 0.007).translate(0, 0.085, 0.311)),
    t('ice', ft(0.045, 0.047, Mt.radius).translate(0, Mt.height, Mt.center)))
  for (let n of [-1, 1])
    (t(
      'silver',
      bt(
        [
          [-0.085, 0.168],
          [0.22, 0.098],
          [0.315, 0.137],
          [0.095, 0.174],
        ],
        0.018,
      )
        .rotateY(-Math.PI / 2)
        .translate(0.032 * n, 0, 0),
    ),
      t('gold', ft(0.018, 0.047, 0.067).translate(n * 0.033, 0.09, 0.013)))
}
function te(/** @type {Rig.Part} */ t) {
  let n = [
    [0, 0.51],
    [-0.16, 0.406],
    [-0.379, 0.36],
    [-0.357, 0.036],
    [-0.256, -0.23],
    [0, -0.535],
    [0.256, -0.23],
    [0.357, 0.036],
    [0.379, 0.36],
    [0.16, 0.406],
  ]
  ;(t('gold', bt(n, 0.064, 0.012)),
    t('ebony', bt(n, 0.087).scale(0.93, 0.925, 1)),
    t('gold', Qt(0.234, 0.008).translate(0, 0, -0.047)),
    t('ebony', At(Wt, 0.24, -0.04).translate(-0.1, 0, -0.134)))
  for (let e of [-1, 1]) {
    ;(t('gold', ft(0.044, 0.045, 0.085).translate(-0.1, -0.04 + e * 0.105, -0.085)),
      t('silver', ft(0.027, 0.09, 0.016).translate(0, 0.233 * e, -0.046)),
      t(
        'silver',
        bt(
          [
            [0.01, 0.02],
            [0.29, 0.308],
            [0.256, 0.137],
            [0.12, 0.034],
            [0.26, 0.073],
            [0.182, -0.105],
            [0.046, -0.221],
          ].map(([o, r]) => [e * o, r]),
          0.017,
        ).translate(0, 0, 0.057),
      ))
    for (let o of [0.088, 0.29]) t('gold', ft(0.018, 0.024, 0.019).translate(0.31 * e, o, 0.046))
  }
  ;(t('gold', ft(0.066, 0.442, 0.086).translate(0, 0, 0.038)),
    t('gold', Qt(0.134, 0.014).translate(0, 0.014, 0.081)),
    t('ebony', ft(0.108, 0.183, 0.07).translate(0, 0.014, 0.091)),
    t('ice', ft(0.058, 0.118, 0.087).translate(...We)))
}
function Xt(/** @type {Rig.Part} */ t) {
  t('ebony', At(Wt, 0.38, 0))
  for (let n of [-1, 1]) {
    let e = [
      [0, 0.09],
      [0.066, 0.17],
      [0.04, 0.38],
      [-0.18, 0.74],
      [-0.15, 0.88],
      [-0.265, 0.755],
      [-0.043, 0.34],
      [-0.069, 0.21],
    ].map(([o, r]) => [o, n * r])
    ;(t('gold', bt(e, 0.037).rotateY(-Math.PI / 2)),
      t('ice', ft(0.029, 0.144, 0.025).translate(0, n * 0.245, 0.047)),
      t(
        'ebony',
        At(0.016, 0.427, 0)
          .rotateX(-n * 0.49)
          .translate(0, n * 0.558, -0.111),
      ))
  }
}
function ee(/** @type {Rig.Part} */ t, /** @type {number} */ n, /** @type {number} */ e) {
  t('ebony', At(Wt, n + e, (n - e) / 2))
  for (let o of [n, n - 0.14, -e + 0.1]) t('gold', At(0.032, 0.046, o))
  t('gold', ft(0.042, 0.111, 0.042).translate(0, -e, 0))
}
function Qe(/** @type {Rig.Part} */ t) {
  ;(ee(t, 0.857, 0.78),
    t('gold', Qt(0.147, 0.017).translate(0, 1.018, 0)),
    t('silver', Qt(0.168, 0.008).rotateY(1.15).translate(0, 1.018, 0)),
    t('ice', ft(0.069, 0.128, 0.069).translate(0, 1.018, 0)))
}
function Xe(/** @type {Rig.Part} */ t) {
  ;(ee(t, 1.11, 0.81),
    t('silver', ft(0.079, 0.272, 0.034).translate(0, 1.305, 0)),
    t('ice', ft(0.026, 0.211, 0.044).translate(0, 1.29, 0)))
}
var po = 1.02
function He(/** @type {Rig.Part} */ t) {
  ;(ee(t, 1.03, po),
    t(
      'silver',
      bt(
        [
          [-0.16, 0.95],
          [0.023, 1.16],
          [0.44, 1.078],
          [0.723, 0.897],
          [0.971, 0.516],
          [0.62, 0.816],
          [0.345, 0.918],
          [0.14, 0.919],
        ],
        0.036,
      ).rotateY(-Math.PI / 2),
    ),
    t('ice', ft(0.058, 0.067, 0.383).rotateX(0.188).translate(0, 1.023, 0.322)))
}
function je(/** @type {Rig.Part} */ t) {
  ;(ee(t, 0.89, 0.78),
    t(
      'ebony',
      bt(
        [
          [-0.325, 0.72],
          [-0.31, 1.058],
          [0, 1.122],
          [0.31, 1.058],
          [0.325, 0.72],
        ],
        0.304,
        0.026,
      ).rotateY(-Math.PI / 2),
      'steel',
    ))
  for (let n of [-1, 1])
    (t(
      'gold',
      At(0.197, 0.059, 0)
        .rotateX(Math.PI / 2)
        .translate(0, 0.898, n * 0.292),
    ),
      t('ice', ft(0.035, 0.143, 0.097).translate(n * 0.175, 0.908, 0)))
}
function Ge(/** @type {Rig.Part} */ t) {
  ;(ee(t, 0.626, 0.19),
    t(
      'silver',
      bt(
        [
          [-0.124, 0.6],
          [-0.046, 0.727],
          [0.196, 0.68],
          [0.341, 0.764],
          [0.355, 0.47],
          [0.259, 0.269],
          [0.189, 0.433],
          [0.015, 0.473],
        ],
        0.059,
      ).rotateY(-Math.PI / 2),
    ),
    t('ember', ft(0.053, 0.128, 0.075).translate(0, 0.58, 0.205)))
}
var map4 = new Map([[we, qe]])
/** @param {number} [e] */ function ye(/** @type {number} */ t, /** @type {number} */ n, e) {
  let o = (/** @type {Rig.Part} */ r) => we(r, t, n, e)
  return (map4.set(o, t), o)
}
var xe = ye(0.31, 0.59),
  /** @type {Readonly<Record<string,Rig.Draw>>} */ Ht = Object.freeze({
    sword: we,
    katana: ye(1.06, 0.59, 0.3),
    greatsword: ye(1.334, 1.78, 0.5),
    'dual-swords': ye(0.79, 0.88),
    'dual-axes': Ge,
    axe: Ge,
    staff: Qe,
    spear: Xe,
    scythe: He,
    hammer: je,
    knife: xe,
    doubleknife: xe,
    rock: (/** @type {Rig.Part} */ t) => t('silver', ft(0.077, 0.072, 0.081)),
  })
function nr(/** @type {Rig.Group} */ t, /** @type {Rig.Group} */ n) {
  let matrix4 = new Matrix4()
  return (
    n.updateMatrix(),
    (/** @type {Rig.Markers} */ o, /** @type {THREE.Matrix4} */ r) => {
      ;(matrix4.multiplyMatrices(r, t.parent.matrix).multiply(t.matrix),
        o.base.set(0, Rt, 0).applyMatrix4(matrix4),
        o.tip.set(0, Rt + qe, 0).applyMatrix4(matrix4),
        matrix4.multiplyMatrices(r, n.parent.matrix).multiply(n.matrix),
        (o.leftTip ??= new Vector3()).set(0, Mt.height, Mt.center + Mt.radius).applyMatrix4(matrix4))
    }
  )
}
function or(/** @type {Rig.ModelRig} */ t, /** @type {Float32Array} */ n, /** @type {THREE.Group} */ e, /** @type {THREE.Group} */ o) {
  let r
  return (/** @type {Float32Array} */ i, /** @type {number} */ a) => {
    r ??= Le(t, n, 'left', !0)
    let c = (a * (t.count + t.sockets.length) + t.count) * 12
    ;(ht(e.matrix, i, c),
      ht(o.matrix, i, c + 12).multiply(r),
      (e.matrixWorldNeedsUpdate = o.matrixWorldNeedsUpdate = !0))
  }
}
function rr(/** @type {Rig.Group} */ t, /** @type {Rig.Group} */ n) {
  let matrix4 = new Matrix4()
  return (
    t.updateMatrix(),
    n.updateMatrix(),
    (/** @type {Rig.Anchors} */ o, /** @type {THREE.Matrix4} */ r) => {
      ;(matrix4.multiplyMatrices(r, t.parent.matrix).multiply(t.matrix),
        o.base.set(0, Rt, 0).applyMatrix4(matrix4),
        o.tip.set(0, Rt + fo, 0).applyMatrix4(matrix4),
        matrix4.multiplyMatrices(r, n.parent.matrix).multiply(n.matrix),
        o.shield.fromArray(We).applyMatrix4(matrix4),
        o.normal.set(0, 0, 1).transformDirection(matrix4),
        o.up.set(0, 1, 0).transformDirection(matrix4))
    }
  )
}
var ir = new Map([
  [Qe, [0, 1.018, 0]],
  [Xe, [0, 1.305 + 0.272, 0]],
  [He, [0, 0.516, 0.971]],
  [je, [0, 0.898, 0.325]],
  [Ge, [0, 0.47, 0.355]],
  [te, We],
  [Ht.rock, [0, 0, 0.081]],
  [Bt, [0, Mt.height, Mt.center + Mt.radius]],
])
function sr(/** @type {Rig.Item[]} */ t, /** @type {THREE.Vector3|undefined} */ n) {
  let matrix4 = new Matrix4(),
    o = t.map(({ anchor, item, draw }) => {
      item.updateMatrix()
      let vector33 = new Vector3(),
        vector34 = new Vector3()
      map4.has(draw)
        ? ((vector33.y = Rt), (vector34.y = Rt + /** @type {number} */ (map4.get(draw))))
        : draw !== Xt && (vector34.fromArray(draw.tip ?? /** @type {Rig.Data} */ (ir.get(draw))), draw === Bt && (vector33.y = Mt.height))
      let l = draw === te || draw === Xt || draw === Bt,
        direction = l ? new Vector3(0, 0, 1) : vector34.clone().sub(vector33).normalize(),
        f = l ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0)
      return {
        anchor,
        item,
        base: vector33,
        tip: vector34,
        direction,
        up: f,
      }
    })
  return (/** @type {Rig.Anchors} */ r, /** @type {THREE.Matrix4} */ i) => {
    let a = o.length > 2 && o[2].anchor.visible ? o[2] : o[0]
    ;(matrix4.multiplyMatrices(i, a.anchor.matrix).multiply(a.item.matrix),
      r.base.copy(n ?? a.base).applyMatrix4(matrix4),
      r.tip.copy(a.tip).applyMatrix4(matrix4))
    let c = o[1]
    c
      ? (matrix4.multiplyMatrices(i, c.anchor.matrix).multiply(c.item.matrix), r.shield.copy(c.tip).applyMatrix4(matrix4))
      : n && r.shield.set(0, 0.75, -0.213).applyMatrix4(matrix4)
    let s = c ?? a
    ;(r.normal.copy(s.direction).transformDirection(matrix4), r.up.copy(s.up).transformDirection(matrix4))
  }
}
function Le(/** @type {Rig.ModelRig} */ t, /** @type {Float32Array} */ n, /** @type {Rig.Side} */ e, o = !1) {
  let hand = t.hands[e],
    i = Hn(t, n),
    float32Array = new Float32Array(t.count * 12),
    actor2 = createActor(0, 'hero', 0, 0, 0)
  ;(setClip(actor2, 'gun_fire_' + e[0], 0), i(actor2, 0, float32Array, 0))
  let s = ht(new Matrix4(), float32Array, hand.index * 12),
    position = new Vector3(...hand.wrist).applyMatrix4(s)
  return (
    o || (position.x += e === 'right' ? 0.012 : -0.012),
    (position.z += o ? 0.075 : 0.09),
    s.invert().multiply(new Matrix4().makeTranslation(position))
  )
}
function ar(/** @type {Rig.Draw} */ t, /** @type {Rig.Materials|undefined} */ n) {
  let /** @type {Map<Rig.Tint,THREE.BufferGeometry[]>} */ map = new Map()
  t((r, i) => {
    ;(map.has(r) || map.set(r, []), /** @type {THREE.BufferGeometry[]} */ (map.get(r)).push(i.index ? i.toNonIndexed() : i))
  })
  let group = new Group()
  for (let [r, i] of map) {
    let a = n?.(r, Ee[r]) ?? new MeshStandardMaterial(Ee[r]),
      mesh = new Mesh(/** @type {THREE.BufferGeometry} */ (Kn(i)), a)
    ;((mesh.castShadow = !0), (mesh.receiveShadow = !0), group.add(mesh))
  }
  return group
}
var /** @type {Map<string|undefined,number>} */ so = new Map([
  ['枪与剑', 0],
  ['剑与盾', Math.PI / 2],
  ['双剑', Math.PI / 2],
  ['法杖', 0],
  ['长枪', 0],
  ['镰刀', 0],
  ['大剑', Math.PI],
])
function lr(/** @type {string|undefined} */ t) {
  return so.has(t) ? new Matrix4().makeRotationY(-Math.PI / 2).multiply(new Matrix4().makeRotationX(/** @type {number} */ (so.get(t)))) : null
}
/** @type {Map<Rig.Draw,Rig.Handle>} */ var cr = new Map([
  [He, [0.125 - po, 0.84, !0]],
  [Xe, [-0.685, 0.93, !0]],
  [Qe, [-0.655, 0.68, !0]],
  [je, [-0.67, 0.71, !0]],
  [Xt, [-0.17, 0.17]],
  [Bt, [-0.122, 0.042]],
  [te, [-0.14, 0.06, !1, [-0.1, -0.04, -0.134]]],
  [Ht.greatsword, [-0.46, 0.045, !0]],
  [Ht.katana, [-0.27, 0.045, !0]],
])
function fr(/** @type {string} */ t, /** @type {string} */ n) {
  if (t.endsWith('_dynamictwinaxe_equip')) return [0.38, 1]
  if (t.endsWith('_dynamictwinaxe_unequip')) return [0, 0.48]
  if (t.endsWith('_dynamicgreatsword_getsword')) return [0.52, 1]
  if (t.endsWith('_dynamicgreatsword_putsword')) return [0, 0.6]
  if ((n === 'left' && t.endsWith('_withoutshield')) || (n === 'right' && t.endsWith('_shield_unarmed')))
    return null
  let e = n === 'left' ? 'shield' : 'sword'
  return t.includes('_get_' + e + '_') ? [0.5, 1] : t.includes('_put_' + e + '_') ? [0, 0.5] : [0, 1]
}
var pr = new Set(['dual-swords', 'dual-axes', 'doubleknife']),
  hr = (/** @type {Rig.Part} */ t) => we(t, fo, 0.88),
  ao = new Quaternion(0.012, 0.67226, 0.08372, 0.73547).normalize(),
  lo = new Vector3(-0.04, -0.01, -0.085)
function ur(/** @type {Rig.Prop} */ { attach, offhand, main, shield }, /** @type {string} */ r) {
  let i = r.replace(/[-_]shield$/, '')
  ;(main(i), pr.has(i) && attach('left', Ht[i], offhand(0.32)), r.endsWith('shield') && shield())
}
function co(/** @type {Rig.Prop} */ { attach, palm }, /** @type {boolean} */ e) {
  ;(attach('right', Ht.katana, palm('right', 0.32), [0, e ? 0.5 : 1]),
    attach('left', xe, palm('left', 0.32), [e ? 0.91 : 0, 1]),
    e && attach('right', xe, palm('right', 0.32), [0.91, 1]))
}
/** @type {Record<string, Rig.Model>} */ var mr = {
  fists() {},
  bow(/** @type {Rig.Prop} */ { info, geometry, gripStride, attach, palm, joints }) {
    let a = geometry ? [-1, 1].map(() => new Mesh(At(0.003, 1, 0), new MeshStandardMaterial(Ee.ice))) : [],
      c = $n(a, joints ? null : palm('right'), joints),
      vector33 = new Vector3(0, 0, -0.213)
    c(vector33)
    let l = gripStride ? Kt(info.hands.left, 0, vector33) : palm('left'),
      p = attach('left', Xt, l)
    return (
      geometry && p.add(...a),
      {
        nock: vector33,
        finishGrip: /** @param {Float32Array} [u] @param {number} [m] */ (u, m) => c(vector33, p.parent.matrix, u, m),
      }
    )
  },
  gunner(/** @type {Rig.Prop} */ { info, attach }) {
    ;(attach('right', Bt, Kt(info.hands.right, 0)).position.set(-0.025, 0, -0.01),
      attach('left', Bt, Kt(info.hands.left, 7)).position.set(0.025, 0, -0.01))
  },
  'knife-katana': (/** @type {Rig.Prop} */ t) => co(t, !1),
  'katana-to-knives': (/** @type {Rig.Prop} */ t) => co(t, !0),
  'gun-sword'(/** @type {Rig.Prop} */ { info, poses, gripStride, attach, offhand, main }) {
    let a = main('sword'),
      c = attach('left', Bt, offhand())
    return (
      gripStride && c.position.set(0.016, -0.01, 0.035),
      {
        markers: nr(a, c),
        stow: or(info, poses, a.parent, c.parent),
      }
    )
  },
  'sword-shield'(/** @type {Rig.Prop} */ { main, shield }) {
    return {
      anchors: rr(main('sword', hr), shield()),
    }
  },
}
function dr(/** @type {Rig.Trace|undefined} */ t, /** @type {ReturnType<typeof no>|null} */ n) {
  let e = /** @type {Rig.Anchors} */ ({
    shield: new Vector3(),
    normal: new Vector3(),
    up: new Vector3(),
  })
  return (/** @type {Rig.Markers} */ o, /** @type {THREE.Matrix4} */ r) => {
    if (
      ((e.base = o.base),
      (e.tip = o.tip),
      n &&
        ((o.leftTip ??= new Vector3()).copy(n.left).applyMatrix4(r),
        (o.rightTip ??= new Vector3()).copy(n.right).applyMatrix4(r),
        !t))
    ) {
      ;(o.rightHand ? o.base.copy(o.rightHand) : o.base.copy(/** @type {ReturnType<typeof no>} */ (n).wrist).applyMatrix4(r), o.tip.copy(/** @type {THREE.Vector3} */ (o.rightTip)))
      return
    }
    ;(/** @type {Rig.Trace} */ (t)(e, r), n || (o.leftTip ??= new Vector3()).copy(e.shield))
  }
}
var gr = () => new Matrix4().makeRotationZ(Math.PI / 2)
function Ki(/** @type {string} */ t, /** @type {Rig.ModelRig} */ info, /** @type {Float32Array} */ poses, /** @type {Rig.PropClip} */ o = {}, /** @type {Rig.ModelOptions} */ { geometry = !0, combat = !1, model, clock, joints } = {}) {
  let group = new Group()
  group.name = 'preview-' + t
  let /** @type {Rig.Item[]} */ p = [],
    { pack, id: u = '', gripStride } = o,
    h = /** @type {Rig.PropClip['previewProp']} */ (t === o.weapon && o.previewProp),
    g = h ? void 0 : model,
    x = h?.socket ?? (t === 'hammer' ? gr() : lr(o.socketPack ?? pack)),
    k = gripStride ? Nn(info.clips, gripStride) : null,
    vector33 = new Vector3(),
    vector34 = new Vector3()
  /** @param {number[]} [window] @returns {Rig.Group} */ function v(/** @type {Rig.Side} */ side, /** @type {Rig.Draw} */ draw, /** @type {Rig.Sample} */ sample, window) {
    let group2 = new Group()
    group2.matrixAutoUpdate = !1
    let rt = h ? model?.previewMaterials?.[t] : void 0,
      item = geometry ? (g?.(/** @type {Rig.Weapon} */ (t), side, /** @type {Lib.Uniform} */ (clock)) ?? ar(draw, rt)) : new Group()
    return (
      group2.add(item),
      group.add(group2),
      p.push(/** @type {Rig.Item} */ ({
        anchor: group2,
        item,
        draw,
        sample,
        side,
        window,
      })),
      /** @type {Rig.Group} */ (item)
    )
  }
  function y(/** @type {Rig.Side} */ A, /** @type {number} */ q) {
    return Le(info, poses, A).multiply(new Matrix4().makeRotationX(q))
  }
  function M(/** @type {Rig.Side} */ A, q = 0) {
    return Jt(info.hands[A].index, y(A, q))
  }
  function z(/** @type {string} */ A) {
    if (x && !joints && t === 'gun-sword') return On(info, info.hands.right, x)
    if (x) return Jt(info.count - 1, x)
    let q = M('right', A === 'spear' ? io : 0.32)
    return t === A && ['katana', 'sword', 'axe', 'greatsword', 'spear'].includes(A) && o.weapon !== 'throwing'
      ? Yn(q, M('left'), A === 'spear')
      : q
  }
  function U(A = 0) {
    return gripStride ? Kt(info.hands.left, 0) : M('left', A)
  }
  function T(/** @type {string} */ A, /** @type {Rig.Draw} */ q = h?.draw ?? Ht[A]) {
    if (!q) throw new Error('Unknown preview prop ' + t)
    return v('right', q, z(A))
  }
  function R() {
    let A = v('left', te, U())
    return (
      gripStride || A.quaternion.copy(ao),
      u.includes('_bigshield') && A.scale.setScalar(1.22),
      A.position.set(0.1, 0.04, 0.134).multiply(A.scale).applyQuaternion(A.quaternion),
      gripStride && A.position.add(lo),
      A
    )
  }
  function V() {
    let A = Le(info, poses, 'left')
      .multiply(new Matrix4().makeRotationFromQuaternion(ao))
      .multiply(new Matrix4().makeTranslation(lo.clone().negate()))
    return Jt(info.hands.left.index, A)
  }
  let S = {
      info,
      poses,
      geometry,
      gripStride,
      attach: v,
      palm: M,
      offhand: U,
      main: T,
      shield: R,
      joints,
    },
    { markers, stow, anchors, nock, finishGrip } = (mr[t] ?? ur)(S, t) ?? {},
    anchors2 = anchors
  ;(!geometry || combat) && !anchors2 && p.length && (anchors2 = sr(p, nock))
  for (let A of p) {
    let { item, side, draw } = A
    if (t === 'rock') continue
    ;(combat &&
      gripStride &&
      (t === 'dual-swords' || t === 'sword-shield') &&
      ((A.tracked = A.sample), (A.palm = draw === te ? V() : M(side, 0.32))),
      gripStride && (side === 'left' || A.palm) && (A.transition = Dn(info, side, nock, x)))
    let [Z, rt, X, tt] = h?.handle ?? cr.get(draw) ?? [-0.19, 0.045, t === 'sword' || t === 'axe'],
      it = X && p.length === 1 && o.weapon !== 'throwing'
    if ((joints || (A.fit = eo(info, item, side, Z, rt, it, tt, h?.maxSupportTurn)), combat && it)) {
      let J = t === 'spear' && new Vector3(0, 1, 0).transformDirection(y('right', io))
      A.pair = oo(info, Z, rt, x, J)
    } else if (combat || joints) {
      item.updateMatrix()
      let J = tt ? new Vector3(...tt) : new Vector3(0, draw === Xt ? 0 : -0.035, 0)
      if (((A.grip = J.applyMatrix4(item.matrix)), joints)) {
        let /** @type {keyof typeof er} */ et = draw === Xt ? 'bow' : draw === Bt ? 'caster' : 'standard'
        A.align = ro(joints, side, A.grip, et)
      }
    }
  }
  function Y(/** @type {Rig.PropClip} */ A) {
    o = A
    for (let q of p)
      (q.palm && (q.sample = o.gripStride ? /** @type {Rig.Sample} */ (q.tracked) : q.palm),
        (q.active = q.window ?? fr(o.id ?? '', q.side)))
  }
  Y(o)
  let offhand = p.length > 1 || !!nock,
    B = combat && !offhand ? no(info) : null
  return {
    root: group,
    select: Y,
    stow,
    anchors: anchors2,
    markers: markers ?? (combat ? dr(anchors2, B) : void 0),
    offhand,
    /** @param {Rig.GripActor} [L] */ update(/** @type {Float32Array} */ A, q = 0, j = 0, L) {
      let Z = q * (info.count + info.sockets.length),
        rt = o.seconds ? clamp(j / o.seconds) : 0,
        motionPose = L?.motionPose,
        it = (motionPose ? motionPose.clip === /** @type {Rig.GripActor} */ (L).clip : combat) && k && o.gripStride ? k(/** @type {Rig.Clip} */ (o), j, L?.footwork, motionPose) : o
      B?.sample(A, Z, L?.handGrips)
      for (let J of p) {
        let {
          anchor,
          sample,
          transition,
          active,
          fit,
          align,
          pair,
          side: side2,
          grip,
        } = J
        if (((anchor.visible = active !== null && rt >= active[0] && rt <= active[1]), !anchor.visible)) continue
        ;(sample(anchor.matrix, A, Z, it, it === o ? rt : 0), transition?.(anchor.matrix, A, Z, L, sample, o))
        let P = o.releasesBlades || (/** @type {number} */ (motionPose?.fade) < 1 && J.released)
        !joints && gripStride && finishGrip?.(A, Z)
        let handGrip = L?.handGrips?.[side2]
        if (pair && handGrip) pair(A, Z, anchor.matrix, /** @type {Rig.GripActor} */ (L), /** @type {Rig.Clip} */ (o), rt)
        else if (align) J.released = align(anchor.matrix, P)
        else if (handGrip && grip) {
          vector33.copy(grip).applyMatrix4(anchor.matrix).sub(handGrip)
          let ut = P ? clamp((vector33.length() - 0.23) / 0.18) : 0
          ;((J.released = ut > 0),
            vector34.setFromMatrixPosition(anchor.matrix).addScaledVector(vector33, ut - 1),
            anchor.matrix.setPosition(vector34))
        } else fit?.(A, Z, anchor.matrix)
        anchor.matrixWorldNeedsUpdate = !0
      }
      joints && finishGrip?.()
    },
    dispose() {
      ;(group.removeFromParent(),
        group.traverse((mesh) => {
          /** @type {THREE.Mesh<THREE.BufferGeometry, THREE.Material>} */ (mesh).isMesh && (/** @type {THREE.Mesh<THREE.BufferGeometry, THREE.Material>} */ (mesh).geometry.dispose(), /** @type {THREE.Mesh<THREE.BufferGeometry, THREE.Material>} */ (mesh).material.dispose())
        }))
    },
  }
}
function Ji(/** @type {THREE.BufferGeometry} */ geometry) {
  let section = geometry.attributes.section
  return /** @type {THREE.BufferAttribute} */ (geometry.index).array.findIndex((/** @type {number} */ e) => {
    let o = section.getX(e)
    return o !== 0 && o !== 4
  })
}
var ho = (/** @type {string} */ t) => 'review_' + t
function yr(/** @type {readonly (readonly number[])[]|undefined} */ t, /** @type {number} */ n, /** @type {Pick<IdleTypes.PoseActor,"x"|"y"|"z"|"yaw">} */ position) {
  if (!t) {
    position.x = position.y = position.z = position.yaw = 0
    return
  }
  let o = 0,
    r = t.length - 1
  for (; r - o > 1;) {
    let s = (o + r) >> 1
    t[s][0] <= n ? (o = s) : (r = s)
  }
  let i = t[o],
    a = t[r],
    fraction = a[0] === i[0] ? 0 : clamp((n - i[0]) / (a[0] - i[0]))
  ;((position.x = lerp(i[1], a[1], fraction)),
    (position.y = lerp(i[2], a[2], fraction)),
    (position.z = lerp(i[3], a[3], fraction)),
    (position.yaw = i[4] + angleDelta(i[4], a[4]) * fraction))
}
var xr = 13.5,
  wr = new Set(['gunner', 'fists']),
  vr = (/** @type {Rig.Weapon} */ t) => weaponRegistry.has(t) && !isDeferredWeapon(t),
  angle3 = Math.PI / 10
function br(/** @type {readonly Rig.Actor[]} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {number} */ r, /** @type {number} */ angle, /** @type {number} */ angle2, /** @type {number} */ from, /** @type {boolean} */ s, l = 1, p = 1 / 0) {
  let sine = Math.sin(angle),
    cosine = Math.cos(angle),
    sine2 = Math.sin(angle2),
    cosine4 = Math.cos(angle2),
    g = s ? 1.16 : 0.54,
    x = from
  for (let index = s ? 0 : 1; index < t.length; index++) {
    let position = t[index],
      b = position.x - e,
      v = position.z - r,
      y = b * sine + v * cosine,
      M = (Math.abs(b * cosine - v * sine) + g) / n,
      z = position.y - o + 1,
      U = Math.abs(z * cosine4 - y * sine2) + cosine4 + 0.35 * Math.abs(sine2),
      T = y * cosine4 + z * sine2 + 0.34 * cosine4 + Math.abs(sine2),
      R = Math.max(M, U / l) * 1.072,
      V = R + T * Math.tan(angle3),
      to2 = V <= p * Math.tan(angle3) ? V : R / Math.max(0.1, 1 - T / p)
    x = Math.max(x, lerp(from, to2, position.previewTarget ? 1 : smoothStep(position.opacity / 0.107)))
  }
  return x
}
function _r(/** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ angle, /** @type {number} */ angle2, /** @type {number} */ r) {
  let i = t * Math.sin(angle) + n * Math.cos(angle),
    a = t * Math.cos(angle) - n * Math.sin(angle),
    c = Math.sqrt(Math.max(0, xr ** 2 - a * a)) - i,
    s = Math.max(1, c / Math.max(0.001, Math.cos(angle2)))
  if (r <= s - 1) return r
  let fraction = clamp((s + 1 - r) * 0.5)
  return s - fraction * fraction
}
var uo = class {
  constructor(/** @type {Rig.Review} */ n) {
    ;((this.clip = n),
      (this.hero = /** @type {Rig.Actor & {weapon:Rig.Weapon;motionPreview:boolean}} */ (createActor(0, 'hero', 0, 0, 0))),
      (this.hero.weapon = n.weapon),
      (this.hero.previewClip = n),
      (this.hero.motionPreview = !!n.grips || /_target_0\d$/.test(n.id) || !vr(n.weapon)),
      (this.boss = createActor(1, 'boss', 0, -18, 0)),
      (this.actors = [this.hero]),
      (this.events = /** @type {BoundariesTypes.TrailContact[]} */ ([])),
      (this.clock = this.visualTime = 0))
    let e = n.travel?.map((r) => r[2]) ?? [0]
    ;((this.base = Math.min(0, ...e)), (this.height = Math.max(...e) - this.base))
    let o = (/** @type {number} */ r) => {
      let i = n.travel?.map((a) => a[r]) ?? [0]
      return (Math.min(...i) + Math.max(...i)) / 2
    }
    ;((this.centerX = o(1)), (this.centerZ = o(3)), this.seek(0))
  }
  seek(/** @type {number} */ n) {
    let { hero, clip } = this
    ;((this.clock = clamp(n, 0, clip.seconds)),
      yr(clip.travel, this.clock, hero),
      (hero.x -= this.centerX),
      (hero.z -= this.centerZ),
      (hero.y += (clip.lift ?? 0) - this.base),
      setClip(hero, ho(clip.id), this.clock))
  }
  focusHeight(/** @type {number} */ n) {
    return (
      1.01 + this.height * 0.17 + n * 0.66 + (this.clip.lift ?? 0) * 0.34 + (this.clip.framing?.focus ?? 0)
    )
  }
  frameHeight() {
    return (wr.has(this.hero.weapon) ? 3.15 : 3.95) + this.height * 0.43 + (this.clip.framing?.height ?? 0)
  }
  castZoom(/** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ o, /** @type {BoundariesTypes.Position} */ position, /** @type {number} */ i, a = !1) {
    if (!a && this.actors.length < 2) return i
    let c = this.hero.x + position.x,
      s = this.hero.z + position.z,
      l = this.focusHeight(this.hero.y) + position.y,
      p = this.frameHeight() * Math.max(1, 1.03 / n) * 0.5
    return br(this.actors, n, c, l, s, e, o, i * p, a) / p
  }
  frame(/** @type {THREE.PerspectiveCamera} */ camera, /** @type {number} */ angle, /** @type {number} */ angle2, /** @type {number} */ r, /** @type {BoundariesTypes.Position} */ position) {
    let a = this.hero.x + (position?.x ?? 0),
      c = this.hero.z + (position?.z ?? 0),
      s = this.focusHeight(this.hero.y) + (position?.y ?? 0),
      l = this.frameHeight() * r * Math.max(1, 1.03 / camera.aspect) * 0.5,
      p = l / Math.tan(angle3),
      f = position ? _r(a, c, angle, angle2, p) : p
    camera.fov = f === p ? 36 : (360 / Math.PI) * Math.atan(l / f)
    let u = f * Math.cos(angle2)
    ;(camera.position.set(a + u * Math.sin(angle), s + f * Math.sin(angle2), c + u * Math.cos(angle)),
      camera.lookAt(a, s, c),
      camera.updateProjectionMatrix(),
      camera.updateMatrixWorld())
  }
}
function hs(/** @type {THREE.Group} */ t, /** @type {readonly (readonly [keyof Wm.Frame,string])[]} */ n, /** @type {number} */ e) {
  let o = Array.from(
      {
        length: e,
      },
      () => {
        let /** @type {Partial<Record<keyof Wm.Frame,THREE.Vector3>> & {root:THREE.Vector3; time?:number}} */ m = {
          root: new Vector3(),
        }
        for (let [h] of n) m[h] = new Vector3()
        return /** @type {Wm.Frame & {time:number}} */ (m)
      },
    ),
    r = n.some(([m]) => m === 'shield'),
    quaternion = new Quaternion(),
    /** @type {Wm.Track} */ a,
    c = 0,
    s = 0,
    l = (/** @type {number} */ m) => o[(c + m) % o.length]
  function p(/** @type {THREE.Vector3Like|null} */ m, /** @type {Wm.Track} */ h, /** @type {number} */ time, /** @type {THREE.Quaternion} */ x) {
    if (((a = h), quaternion.copy(x), !m)) return
    ;(!s || l(s - 1).time !== time) && (s === o.length ? (c = (c + 1) % o.length) : s++)
    let k = l(s - 1)
    ;((k.time = time), k.root.copy(m))
    for (let [w, b] of n) /** @type {THREE.Vector3Like & Record<string,THREE.Vector3Like>} */ (m)[b] ? k[w].copy(/** @type {THREE.Vector3Like & Record<string,THREE.Vector3Like>} */ (m)[b]) : /** @type {Fx.MotionTrack} */ (a).point(time, w, k[w]).applyQuaternion(t.quaternion).add(m)
  }
  function f(/** @type {number} */ m, /** @type {keyof Wm.Frame} */ h, /** @type {THREE.Vector3} */ g) {
    let x = 0,
      k = s - 1
    for (; k - x > 1;) {
      let y = (x + k) >> 1
      l(y).time <= m ? (x = y) : (k = y)
    }
    let w = l(x),
      b = l(k),
      v = w === b ? 0 : Math.max(0, Math.min(1, (m - w.time) / (b.time - w.time)))
    return g.lerpVectors(w[h], b[h], v).sub(t.position).applyQuaternion(quaternion)
  }
  function u(/** @type {number} */ m, /** @type {Wm.Frame|undefined} */ h) {
    let g = a.sample(m, h)
    f(m, 'root', g.root)
    for (let [x] of n) f(m, x, g[x])
    return (r || (g.shield.y += g.root.y), g)
  }
  return {
    sample: u,
    point: f,
    record: p,
    reset() {
      s = 0
    },
  }
}
export {
  kt as a,
  Ct as b,
  dt as c,
  Tt as d,
  vo as e,
  vector3 as f,
  vector32 as g,
  vt as h,
  _n as i,
  ct as j,
  Er as k,
  Gr as l,
  pe as m,
  Cr as n,
  jr as o,
  Or as p,
  he as q,
  In as r,
  Tn as s,
  Kr as t,
  Eo as u,
  Jr as v,
  ti as w,
  gt as x,
  de as y,
  Ln as z,
  Kn as A,
  Gi as B,
  Hn as C,
  Ti as D,
  ht as E,
  Kt as F,
  Dn as G,
  Wt as H,
  Le as I,
  gr as J,
  Ki as K,
  Ji as L,
  ho as M,
  yr as N,
  br as O,
  _r as P,
  uo as Q,
  hs as R,
}
