// 锤头轨迹同时依赖持锤姿态和出招阶段。检查落点时要连同支点、方向与角色位移一起采样。
/** @import * as Forge from '../effects/forge.ts' */
/** @import * as Fx from '../effects/contracts.ts' */
/** @typedef {ReturnType<typeof se>} Basalt */
/** @typedef {ReturnType<typeof ee>} Flames */
/** @typedef {{basalt:Basalt;plumes:Flames;a:THREE.Vector3;b:THREE.Vector3}} Vent */
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from './idle.ts' */
import {
  vertexSource1,
} from '../shaders/hammer-sources.ts'
import { threatInfo, hammerMotion } from '../combat/hazards.js'
import { a as withWarmupVisibility } from '../rendering/visibility.js'
import { a as nt, b as Ct } from '../shaders/forge-glsl.js'
import { a as et, b as It, c as lt, g as Q, h as H, i as I, j as A } from '../effects/particles.js'
import { a as L, s as Ot, z as Bt } from '../effects/brush-strokes.js'
import {
  Be as InstancedBufferGeometry,
  Hc as Quaternion,
  Ic as Vector3,
  Ie as InstancedInterleavedBuffer,
  _d as ShaderMaterial,
  dd as st,
  hd as InterleavedBufferAttribute,
  j as _t,
  nc as Ft,
  nd as Mesh,
} from '../vendor/three-webgl.js'
import { canStagger } from '../combat/unit.js'
import { isPrimaryEcho, clamp, yawTowards, smoothStep } from './idle.ts'
import { fetchAsset, unpackAsset } from '../core/assets.ts'
var W = {
  clip: 'hammer_ue5_hammerfall',
  asset: '/app/motions/hammer-unreal/ors-hammerfall.pack',
  duration: 3.3,
}
function Rt(/** @type {Forge.Library} */ t, /** @type {ArrayBuffer} */ n) {
  let float32Array = new Float32Array(n),
    r = Math.round(W.duration * 60)
  if (float32Array.length !== (r + 1) * t.stride) throw new Error('Invalid Ors Hammerfall take')
  t.clips[W.clip] = {
    frames: r,
    seconds: W.duration,
    samples: float32Array,
    offset: 0,
  }
}
var E = /** @param {Forge.Choice} [l] */ (/** @type {string} */ t, /** @type {string} */ n, /** @type {number} */ duration, /** @type {string} */ move, /** @type {number} */ gap, l) => ({
    id: t,
    name: n,
    group: 'Attacks',
    duration,
    move,
    gap,
    ...l,
  }),
  /** @type {Forge.Move[]} */ we = [
    E('eruption-long', 'Eruption \xB7 Long', 3.5, 'eruption', 10, {
      z: -3.1,
    }),
    E('eruption-short', 'Eruption \xB7 Short', 3.5, 'eruption', 6, {
      z: -1.1,
    }),
    E('eruption-bait', 'Eruption \xB7 Baited', 4.8, 'eruption', 2, {
      escape: !0,
    }),
    E('plunge', '锤落', 2.8, 'plunge', 8, {
      z: -3,
    }),
    E('plunge-unreal', 'Hammerfall \xB7 Unreal', W.duration, 'plunge', 8, {
      z: -3,
      take: W.clip,
    }),
    E('plunge-fissure', 'Hammerfall \xB7 Fissure', 3.4, 'plunge', 8, {
      z: -3,
      phase: 2,
    }),
    E('plunge-cross', 'Hammerfall \xB7 Cross', 3.8, 'plunge', 8, {
      z: -3,
      tier: 'nightmare',
    }),
    E('sweep', 'Sweep \xB7 Planted', 3.2, 'sweep', 2),
    E('sweep-advance', 'Sweep \xB7 Advancing', 3.2, 'sweep', 4.2, {
      z: -1.1,
    }),
    E('kick', /** @type {Record<string,string>} */ (threatInfo.strike.labels).kick, 2.6, 'kick', 2.5),
    E('rising', /** @type {Record<string,string>} */ (threatInfo.strike.labels).rising, 3.4, 'rising', 5.5, {
      z: -2,
    }),
    E('breaker', /** @type {Record<string,string>} */ (threatInfo.strike.labels).breaker, 4.3, 'breaker', 7, {
      z: -3,
    }),
    E('charge', /** @type {Record<string,string>} */ (threatInfo.strike.labels).charge, 4.3, 'charge', 9.6, {
      z: -4.2,
    }),
    E('backstep', /** @type {Record<string,string>} */ (threatInfo.strike.labels).backstep, 6.4, 'backstep', 3.5, {
      z: -2.1,
      phase: 2,
    }),
    E('rush', /** @type {Record<string,string>} */ (threatInfo.strike.labels).rush, 2.7, 'rush', 7.8, {
      z: -3,
    }),
    E('spin', /** @type {Record<string,string>} */ (threatInfo.strike.labels).spin, 5.5, 'spin', 6, {
      z: -2.8,
      phase: 3,
    }),
    E('whirlwind', /** @type {Record<string,string>} */ (threatInfo.strike.labels).whirlwind, 7.8, 'whirlwind', 9, {
      z: -5,
      tier: 'nightmare',
      phase: 2,
    }),
    E('pursuit', /** @type {Record<string,string>} */ (threatInfo.strike.labels).pursuit, 5.2, 'pursuit', 10.5, {
      z: -4.2,
      tier: 'nightmare',
      phase: 3,
    }),
    E('counter', '反击', 3.2, 'counter', 2.2),
    E('crossing', 'Fissure \xB7 Double', 4, 'crossing', 4),
    E('crossing-triple', 'Fissure \xB7 Triple', 4, 'crossing', 4, {
      phase: 3,
    }),
    E('wave', '冲击波', 4, 'wave', 5, {
      phase: 2,
    }),
    E('wave-double', 'Double Shockwave', 4.6, 'wave', 5, {
      phase: 3,
    }),
    E('caldera', '火山口', 3.8, 'caldera', 10, {
      z: -4,
      phase: 2,
    }),
    E('refuge', /** @type {Record<string,string>} */ (threatInfo.nova.labels).refuge, 5.4, 'refuge', 9, {
      z: -4,
      tier: 'nightmare',
      phase: 2,
    }),
    E('backdraft', '逆火', 5.2, 'caldera', 7, {
      z: -4,
      phase: 3,
    }),
    {
      id: 'idle',
      name: 'Idle',
      group: '移动',
      duration: 2,
    },
    {
      id: 'jog',
      name: 'Jog',
      group: '移动',
      duration: 3,
      gap: 10,
      z: -4,
    },
    {
      id: 'turn-left',
      name: 'Turn Left',
      group: '移动',
      duration: 2,
      turn: 1,
    },
    {
      id: 'turn-right',
      name: 'Turn Right',
      group: '移动',
      duration: 2,
      turn: -1,
    },
    {
      id: 'hurt',
      name: 'Hurt',
      group: 'Reactions',
      duration: 1.8,
    },
    {
      id: 'stagger',
      name: '踉跄',
      group: 'Reactions',
      duration: 2.6,
    },
    {
      id: 'stagger-air',
      name: 'Midair Stagger',
      group: 'Reactions',
      duration: 3.4,
      move: 'eruption',
      gap: 10,
      z: -2,
    },
    {
      id: 'death',
      name: 'Death',
      group: 'Reactions',
      duration: 3.2,
    },
    {
      id: 'hurt-left',
      name: 'Hurt \xB7 Left',
      group: 'Reactions',
      duration: 1.6,
    },
    {
      id: 'hurt-right',
      name: 'Hurt \xB7 Right',
      group: 'Reactions',
      duration: 1.6,
    },
  ],
  ve = we.filter((t) => !t.take),
  ut = ve.map((base) => ({
    ...base,
    base,
    id: base.id + '-unreal',
    take: base.move === 'plunge' ? W.clip : 'hammer_ue5_' + base.id.replaceAll('-', '_'),
    trim: base.id === 'plunge-cross' ? 5 : 0,
    duration: base.id === 'plunge' ? W.duration : base.duration,
  })),
  Et = '/app/motions/hammer-unreal/ors-moves.pack',
  xe = ut.filter((t) => t.take !== W.clip)
function Dt(/** @type {Forge.Library} */ t, /** @type {ArrayBuffer} */ n) {
  let float32Array = new Float32Array(n),
    offset = 0
  for (let { take, duration } of xe) {
    let o = Math.round(duration * 60)
    ;((t.clips[take] = {
      frames: o,
      seconds: duration,
      samples: float32Array,
      offset,
    }),
      (offset += (o + 1) * t.stride))
  }
  if (offset !== float32Array.length) throw new Error('Invalid Ors move library')
  let clip = t.clips[W.clip]
  if (clip) {
    let l = Math.max(
        ...ut.filter((i) => i.move === 'plunge').map((i) => Math.round(i.duration * 60) + i.trim),
      ),
      o = t.clips.hammer_ue5_idle.offset + (clip.frames + 1 - 189) * t.stride,
      float32Array2 = new Float32Array((l + 1) * t.stride)
    ;(float32Array2.set(clip.samples),
      float32Array2.set(float32Array.subarray(o, o + (l - clip.frames) * t.stride), clip.samples.length),
      (t.clips[W.clip] = {
        ...clip,
        frames: l,
        seconds: l / 60,
        samples: float32Array2,
      }))
  }
}
async function xt(/** @type {string} */ t) {
  let n = await fetchAsset(t)
  if (!n.ok) throw new Error('Asset unavailable: ' + t)
  return unpackAsset(n, !0)
}
function Ht(/** @type {Forge.Rig} */ { bind, centers }, /** @type {string} */ e) {
  function r(/** @type {string} */ h) {
    let [z, V, k, P] = bind[h + '_' + e],
      local = new Vector3(V, k, P).sub(new Vector3().fromArray(centers, z * 3)),
      bones = [z * 8]
    for (let O of ['_twist_01_', '_twist_02_']) {
      let C = bind[h + O + e]
      C && bones.push(C[0] * 8)
    }
    return {
      offset: z * 8,
      local,
      bones,
    }
  }
  let s = r('upperarm'),
    l = r('lowerarm'),
    a = r('hand'),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    u = new Vector3(),
    g = new Vector3(),
    m = new Vector3(),
    f = new Vector3(),
    w = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    /** @type {number} */ x,
    /** @type {number} */ y
  function b(/** @type {Float32Array} */ h, /** @type {{offset:number;local:THREE.Vector3}} */ { offset, local }, /** @type {THREE.Vector3} */ k) {
    k.copy(local)
      .applyQuaternion(quaternion.fromArray(h, offset))
      .multiplyScalar(h[offset + 7])
      .add(f.fromArray(h, offset + 4))
  }
  function S(/** @type {Float32Array} */ h, /** @type {Float32Array} */ z, /** @type {number[]} */ V, /** @type {THREE.Vector3Like} */ k, /** @type {THREE.Vector3Like} */ P, /** @type {THREE.Vector3Like} */ _, /** @type {THREE.Vector3} */ j) {
    quaternion2.setFromUnitVectors(f.subVectors(P, k).normalize(), w.subVectors(j, _).normalize())
    for (let O of V)
      (quaternion.fromArray(h, O).premultiply(quaternion2).toArray(z, O),
        f
          .fromArray(h, O + 4)
          .sub(k)
          .applyQuaternion(quaternion2)
          .add(_)
          .toArray(z, O + 4))
  }
  function F(/** @type {Float32Array} */ h) {
    ;(b(h, s, vector3), b(h, l, vector32), b(h, a, vector33), (x = vector33.distanceTo(vector32)), (y = vector3.distanceTo(vector32)))
  }
  function T(/** @type {THREE.Vector3Like} */ h, /** @type {THREE.QuaternionLike} */ z) {
    g.copy(vector3).sub(h).applyQuaternion(z).add(h)
    let V = g.distanceTo(vector33)
    return V <= x + y && V >= Math.abs(x - y)
  }
  function M(/** @type {Float32Array} */ h, /** @type {Float32Array} */ z, /** @type {THREE.Vector3} */ V, /** @type {THREE.Quaternion} */ k) {
    ;(g.copy(vector3).sub(V).applyQuaternion(k).add(V),
      vector34.subVectors(vector3, vector33).normalize(),
      u.subVectors(vector32, vector33).projectOnPlane(vector34),
      vector34.subVectors(g, vector33))
    let P = vector34.length()
    if (P < 1e-6) return
    ;(vector34.normalize(), u.projectOnPlane(vector34).normalize())
    let _ = (x * x - y * y + P * P) / (2 * P),
      root = Math.sqrt(Math.max(0, x * x - _ * _))
    ;(m.copy(vector33).addScaledVector(vector34, _).addScaledVector(u, root),
      S(h, z, l.bones, vector33, vector32, vector33, m),
      S(h, z, s.bones, vector32, vector3, m, g))
  }
  return {
    read: F,
    reaches: T,
    apply: M,
  }
}
function bt(/** @type {Forge.Rig} */ t, n = !1) {
  let { count, stride, centers, keys, bind } = t,
    float32Array = new Float32Array(stride),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion(),
    m = (/** @type {string} */ h) => count * 8 + keys.indexOf(h) * 3,
    f = m('hips'),
    w = m('neck'),
    v = m('head'),
    d = ['chest', 'neck', 'head', 'leftShoulder', 'rightShoulder'].map(m),
    /** @type {{offset:number;weight:number}[]} */ x = [],
    /** @type {number[]} */ y = [],
    /** @type {ReturnType<typeof Ht>[]} */ b = [],
    /** @type {number[]} */ S = []
  if (n && bind) {
    for (let [h, , z] of Object.values(bind)) S[h] = z
    bind.hand_l && bind.hand_r && b.push(Ht(t, 'l'), Ht(t, 'r'))
  }
  for (let index = 0; index < count; index++) {
    let z = centers[index * 3 + 1] || S[index] || 0,
      fraction = smoothStep((z - 1.06) / 0.4)
    ;(fraction &&
      x.push({
        offset: index * 8,
        weight: fraction,
      }),
      n && z > 1.6 && y.push(index * 8))
  }
  function F(/** @type {number} */ h) {
    vector32.fromArray(float32Array, h).sub(vector3).applyQuaternion(quaternion).add(vector3).toArray(float32Array, h)
  }
  function T(/** @type {number} */ h) {
    ;(quaternion2.fromArray(float32Array, h).premultiply(quaternion).toArray(float32Array, h), F(h + 4))
  }
  function M(/** @type {THREE.Vector3Like} */ h, /** @type {number} */ z) {
    quaternion.setFromAxisAngle(h, z)
    for (let V of b) if (!V.reaches(vector3, quaternion)) return !1
    return !0
  }
  return (/** @type {Float32Array} */ h, /** @type {THREE.Vector3Like} */ z, /** @type {number} */ V, /** @type {THREE.Vector3Like} */ k, P = 0) => {
    ;(float32Array.set(h), vector3.fromArray(h, f), (vector3.z -= P), k && vector33.copy(k))
    for (let _ of b) _.read(h)
    if (b.length && !M(z, V)) {
      let _ = 0,
        j = V
      for (let index2 = 0; index2 < 12; index2++) {
        let C = (_ + j) / 2
        M(z, C) ? (_ = C) : (j = C)
      }
      ;(vector33.addScaledVector(z, 0.8 * (V - _)).clampLength(0, 0.3), (V = _))
    }
    for (let { offset, weight } of x) (quaternion.setFromAxisAngle(z, V * weight), T(offset))
    quaternion.setFromAxisAngle(z, V)
    for (let _ of d) F(_)
    for (let _ of b) _.apply(h, float32Array, vector3, quaternion)
    if (k && vector33.lengthSq() > 1e-7) {
      vector3.fromArray(float32Array, w)
      let _ = vector33.length()
      quaternion.setFromAxisAngle(vector33.normalize(), _)
      for (let j of y) T(j)
      F(v)
    }
    return float32Array
  }
}
function be(/** @type {number} */ t) {
  let n = smoothStep(t / 0.19) * (1 - smoothStep((t - 0.21) / 0.46)),
    e = smoothStep((t - 0.54) / 0.18) * (1 - smoothStep((t - 0.72) / 0.28))
  return n - 0.14 * e
}
function ze(/** @type {Forge.Rig} */ t, /** @type {number} */ n, /** @type {typeof Ut|undefined} */ e) {
  let r = bt(t, !0),
    s = e?.pose(t, r) ?? r,
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    /** @type {Forge.Impulse[]} */ o = Array.from(
      {
        length: 4,
      },
      () => ({
        force: new Vector3(),
        age: 1 / 0,
        duration: 0,
        overhead: !1,
      }),
    ),
    c = 0,
    i = 0
  return (/** @type {Forge.MountedWarden} */ p, /** @type {Forge.Actor} */ origin, /** @type {Float32Array} */ g, /** @type {number} */ m, /** @type {number} */ f) => {
    let { hero, foe, events } = p
    if (f <= 0 && i <= 0) return g
    i = Math.max(0, i - m)
    for (let F of o) F.age += m
    if (f > 0)
      for (let event of events) {
        let actor = event.actor
        if (!actor || (actor !== hero && !isPrimaryEcho(actor))) continue
        let impact = event.impact
        if (!impact) continue
        let h = o[c]
        c = (c + 1) % o.length
        let { side, weight } = impact
        if (
          ((h.age = Math.min(m, 1 / 60)), (h.duration = 0.15 + 0.24 * weight), (i = Math.max(i, h.duration)), e)
        ) {
          e.direct(h, origin, /** @type {Forge.Hit} */ (event), foe)
          continue
        }
        let angle = yawTowards(origin, actor) - (origin.displayYaw ?? origin.yaw),
          sine = Math.sin(angle),
          cosine = Math.cos(angle),
          j = impact.armored ? 0.46 : foe.cast || event.kind === 'cut' || event.kind === 'bolt' ? 0.72 : 1
        ;((h.overhead = impact.overhead),
          impact.overhead
            ? h.force.set(0.7, 0.08 * side, 0.04 * side)
            : h.force.set(-cosine + 0.36 * side * sine, 0.82 * side, sine + 0.36 * side * cosine),
          h.force.multiplyScalar((0.054 + 0.22 * weight) * j))
      }
    ;(vector3.setScalar(0), vector32.setScalar(0))
    let x = 0
    for (let { force, age, duration, overhead, recoil = be } of o) {
      if (age >= duration) continue
      let V = age / duration,
        k = recoil(V)
      ;(overhead && (x += Math.abs(k * force.x)),
        vector3.addScaledVector(force, k),
        vector32.addScaledVector(force, 0.47 * recoil((V - 0.065) / 0.935)))
    }
    let y = vector3.length(),
      b = Math.min(y, 0.37) * n
    if (b < 3e-4 && vector32.lengthSq() < 1e-7) return g
    vector32.clampLength(0, 0.18).multiplyScalar(n)
    let S = Math.min(1, x / Math.max(y, 0.001))
    return s(g, vector3.normalize(), b, vector32, S, foe)
  }
}
function Wt(/** @type {Forge.MountedWarden} */ t, n = !1, /** @type {typeof Ut} */ e) {
  let vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    a = n ? 0.32 : 1,
    foe = t.foe,
    health = foe.health,
    visualTime = t.visualTime,
    p = 1 / 0,
    u = 0,
    g,
    /** @type {ReturnType<typeof ze>|null|undefined} */ m,
    /** @type {Forge.Actor["recoil"]|null} */ f
  function w(/** @type {Forge.CombatEvent} */ x) {
    return x.impact !== void 0
  }
  function v(/** @type {Forge.Actor} */ origin, /** @type {IdleTypes.PlanarPoint} */ target) {
    let angle = yawTowards(origin, target) - origin.yaw
    return vector3.set(-Math.cos(angle), 0, Math.sin(angle))
  }
  function d(/** @type {Forge.Actor} */ x, /** @type {Float32Array} */ y, /** @type {Forge.Rig} */ b) {
    let { foe: foe2, hero, visualTime: visualTime2 } = t,
      M = visualTime2 - visualTime,
      h = health - foe2.health,
      z = foe !== foe2 || M < 0
    ;((foe = foe2), (visualTime = visualTime2), (health = foe2.health))
    let V = e && t.result === '胜利'
    if (
      (z || (t.result && !V) || (h > 0 && !t.events.some(w))
        ? ((m = null), (f = null))
        : h > 0 && ((f = x.recoil), (m ??= ze(b, a, e)), (p = 1 / 0), vector32.setScalar(0), vector33.setScalar(0)),
      m)
    )
      return m(t, x, y, M, h)
    let k = t.charging || x.clip.startsWith('hammer_dmg_')
    if (z || !k || t.result) p = 1 / 0
    else {
      p += M
      let C = h > 0 && t.events.findLast((q) => q.actor === hero && q.kind === 'finish' && /** @type {number} */ (q.impactPower) > 0)
      C && (v(x, hero), (p = Math.min(M, 1 / 60)), (u = (0.12 + 0.16 * smoothStep(/** @type {number} */ (C.impactPower) / 150)) * a))
    }
    let P = x.clip === 'hammer_idle' && x.recoil
    if (z || k || !canStagger(t.combat, foe2) || P) {
      if ((vector32.setScalar(0), vector33.setScalar(0), p < 0.42)) {
        let C = smoothStep(p / 0.068) * (1 - smoothStep((p - 0.068) / 0.17)),
          q = smoothStep((p - 0.19) / 0.09) * (1 - smoothStep((p - 0.28) / 0.14))
        return ((g ??= bt(b)), g(y, vector3, u * (C - 0.16 * q)))
      }
      return y
    }
    if (h <= 0 && vector32.lengthSq() < 1e-7 && vector33.lengthSq() < 1e-7) return y
    h > 0 && vector32.addScaledVector(v(x, hero), 0.125 + 0.155 * smoothStep(h / 85)).clampLength(0, 0.3)
    let _ = Math.exp(-14 * M),
      j = Math.exp(-64 * M)
    ;(vector33.multiplyScalar(j).addScaledVector(vector32, _ - j), vector32.multiplyScalar(_))
    let O = vector33.length() * a
    return O < 3e-4 ? y : ((g ??= bt(b)), g(y, vector3.copy(vector33).normalize(), O))
  }
  return ((d.handlesRecoil = (/** @type {Forge.Actor} */ x) => x.recoil === f || (health > t.foe.health && t.events.some(w))), d)
}
var Yt = [
  'cuirass',
  'helmet',
  'shoulder_l',
  'elbow_l',
  'knee_l',
  'tasset_l',
  'shoulder_r',
  'elbow_r',
  'knee_r',
  'tasset_r',
  'chainFront',
  'chainBack',
  'hammer',
]
function Me(/** @type {Forge.Rig} */ { count, keys, bind }) {
  let r = count - Yt.length,
    body = []
  for (let index = bind.pelvis[0] + 1; index < Math.min(bind.thigh_l[0], bind.thigh_r[0]); index++) body.push(index * 8)
  Yt.forEach((o, index2) => {
    ;/^(knee|tasset)_/.test(o) || body.push((r + index2) * 8)
  })
  let l = (/** @type {string} */ o) => count * 8 + keys.indexOf(o) * 3,
    anchors = ['head', 'chest', 'neck', 'leftShoulder', 'rightShoulder', 'base', 'tip'].map(l)
  return {
    body,
    anchors,
    hips: l('hips'),
  }
}
function pt(/** @type {Forge.Rig} */ t) {
  let { body, anchors, hips } = Me(t),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    quaternion = new Quaternion(),
    quaternion2 = new Quaternion()
  function c(/** @type {Float32Array} */ i, /** @type {number} */ p) {
    vector32.fromArray(i, p).sub(vector3).applyQuaternion(quaternion).add(vector3).toArray(i, p)
  }
  return (/** @type {Float32Array} */ i, /** @type {THREE.Vector3} */ p, /** @type {number} */ u, g = 0) => {
    ;(vector3.fromArray(i, hips), (vector3.z -= g), quaternion.setFromAxisAngle(p, u))
    for (let bodyItem of body) (quaternion2.fromArray(i, bodyItem).premultiply(quaternion).toArray(i, bodyItem), c(i, bodyItem + 4))
    for (let anchor of anchors) c(i, anchor)
  }
}
function Lt(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ angle) {
  return Math.cos(angle) * position.x + Math.sin(angle) * position.z
}
function Qt(/** @type {Forge.Actor} */ t, /** @type {Forge.Hit} */ { actor, kind, impact }) {
  if (kind === 'finish') return impact.overhead ? 'stagger-air' : 'stagger'
  let { travel, side } = impact
  if (!travel) return kind === 'bolt' ? 'hurt' : side > 0 ? 'hurt-left' : 'hurt-right'
  let a = (actor.displayYaw ?? actor.yaw) - (t.displayYaw ?? t.yaw),
    o = Lt(travel, a)
  return Math.abs(o) < 0.45 || Math.abs(travel.y) > 0.8 ? 'hurt' : o > 0 ? 'hurt-left' : 'hurt-right'
}
function ke(/** @type {number} */ t) {
  let n = smoothStep(t / 0.15) * (1 - smoothStep((t - 0.29) / 0.46)),
    e = smoothStep((t - 0.64) / 0.15) * (1 - smoothStep((t - 0.79) / 0.21))
  return n - 0.1 * e
}
function Se(/** @type {Forge.Impulse} */ t, /** @type {Forge.Actor} */ origin, /** @type {Forge.Hit} */ { actor, impact, kind, finisher, weapon }, /** @type {Forge.Warden} */ o) {
  let { force } = t,
    { travel, weight, side, armored } = impact
  if (((t.overhead = travel ? travel.y < -0.65 : impact.overhead), travel)) {
    let angle = (actor.displayYaw ?? actor.yaw) - (origin.displayYaw ?? origin.yaw),
      x = Lt(travel, angle),
      y = Math.cos(angle) * travel.z - Math.sin(angle) * travel.x
    force.set(0.7 * y - travel.y, 0.62 * x + 0.09 * side, -x)
  } else if (impact.overhead) force.set(1, 0.08 * side, 0.04 * side)
  else {
    let angle2 = yawTowards(origin, actor) - (origin.displayYaw ?? origin.yaw),
      sine = Math.sin(angle2),
      cosine = Math.cos(angle2)
    force.set(-cosine + 0.36 * side * sine, 0.82 * side, sine + 0.36 * side * cosine)
  }
  let m = kind === 'cut' || (kind === 'bolt' && !finisher),
    f = !m && (kind === 'heavy' || weight >= 0.7)
  t.recoil = f ? ke : void 0
  let w = 0.047 + 0.285 * weight ** 2 + (f ? 0.065 : 0),
    v = armored ? 0.47 : o.cast ? 0.78 : 1
  weapon === 'gunner' && !f && weight < 0.58
    ? ((t.duration = 0.107 + 0.074 * weight), force.setLength((0.057 + 0.13 * weight) * v))
    : force.setLength(w * v * (m ? 0.68 : 1))
}
function Ae(/** @type {Forge.Rig} */ t, /** @type {ReturnType<typeof bt>} */ n) {
  let e = pt(t),
    r = -1 / 0
  return (/** @type {Float32Array} */ s, /** @type {THREE.Vector3} */ l, /** @type {number} */ a, /** @type {THREE.Vector3} */ o, /** @type {number} */ c, /** @type {Forge.Warden} */ i) => {
    i.cast && (r = i.clock)
    let p = i.cast
        ? smoothStep(((i.clock - i.cast.start) * 60) / 8)
        : 1 - smoothStep(((i.clock - r) * 60) / 8),
      u = a * 0.82 * (1 - p),
      g = 0.62 * c,
      m = n(s, l, a - u, o, g)
    return (u > 0 && e(m, l, u, g), m)
  }
}
var Ut = {
  direct: Se,
  pose: Ae,
}
function Gt(/** @type {Forge.Hazard} */ { key, type, strike = 0, swing }) {
  switch (key) {
    case 'plunge':
      return type === 'lane' ? 'fracture' : 'floor'
    case 'kick':
      return 'boot'
    case 'rising':
    case 'sweep':
    case 'counter':
    case 'rush':
      return 'body'
    case 'breaker':
    case 'charge':
      return strike === 0 ? 'body' : 'floor'
    case 'spin':
      return strike < 2 ? 'body' : 'floor'
    case 'backstep':
      return strike < 3 ? 'body' : 'floor'
    case 'whirlwind':
      return swing ? 'body' : 'floor'
    default:
      return 'floor'
  }
}
var dt = (/** @type {{clock:number;finishedAt:number}} */ t) => 37 + Math.round(60 * (t.clock - t.finishedAt)),
  Xt = 86,
  Zt = 150
/** @type {Record<string,number[]>} */ var $t = {
  plunge: [88],
  eruption: [124],
  sweep: [69, 107],
  crossing: [84, 164],
  counter: [98],
  wave: [89, 169],
  caldera: [146, 241],
  refuge: [142],
  kick: [66],
  rising: [72],
  breaker: [77, 125],
  charge: [83, 126],
  backstep: [94, 138, 177, 239],
  rush: [80],
  spin: [84, 139, 182],
  whirlwind: [92, 137, 182, 227, 272, 322],
  pursuit: [86, 177],
}
function _e(/** @type {Forge.Warden&{cast:Forge.ActiveCast}} */ t, /** @type {readonly Forge.Hazard[]} */ n) {
  let { cast, mind } = t
  switch (cast.key) {
    case 'plunge':
      return mind.nightmare ? 'plunge-cross' : mind.phase > 1 ? 'plunge-fissure' : 'plunge'
    case 'sweep':
      return cast.scale ? 'sweep-advance' : 'sweep'
    case 'crossing':
      return mind.nightmare || mind.phase === 3 ? 'crossing-triple' : 'crossing'
    case 'wave':
      return cast.second ? 'wave-double' : 'wave'
    case 'caldera':
      return mind.phase === 3 ? 'backdraft' : 'caldera'
    case 'eruption': {
      if (cast.long) return 'eruption-long'
      let position = n.find((l) => l.id === cast.mark && l.owner === t.id)
      return position && t.clock >= /** @type {number} */ (cast.lock) && Math.hypot(position.x - cast.from.x, position.z - cast.from.z) < position.radius
        ? 'eruption-bait'
        : 'eruption-short'
    }
    default:
      return cast.key
  }
}
function mt(/** @type {number} */ t, /** @type {number} */ n) {
  let e = (n - t) * 60
  if (Math.abs(e - Math.round(e)) > 1e-7) return Math.ceil(e)
  let r = 0
  for (let s = t; s < n; s += 1 / 60) r++
  return r
}
function Fe(/** @type {Forge.ActiveCast} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ r) {
  let s = t.key === 'refuge',
    l = Math.min(t.impact - t.start - 0.746, s ? 1.6 : 1 / 0),
    a = mt(t.start, t.start + l * 0.65),
    o = s ? 71 : 74
  if (n < a) return 24 + Math.round(((o - 24) * n) / a)
  let c = s ? 100 : 86,
    i = e - (r - c)
  return n < i ? o + Math.round(((c - o) * (n - a)) / (i - a)) : r + n - e
}
function Ve(/** @type {Forge.ActiveCast} */ t, /** @type {number} */ n, /** @type {number[]} */ e) {
  let r = mt(t.start, t.impact),
    s = e[0]
  if (n < r)
    return t.key === 'caldera' || t.key === 'refuge' ? Fe(t, n, r, s) : 24 + Math.round(((s - 24) * n) / r)
  if (!t.follow || e.length === 1) return s + n - r
  let l = mt(t.start, t.follow)
  if (t.key === 'whirlwind') {
    if (t.index === t.sweeps && n >= l) return /** @type {number} */ (e.at(-1)) + n - l
    let i = s + n - r
    return t.sweeps === 3 && i >= 160 ? i + 90 : i
  }
  let a = t.index ?? 1
  if (n >= l) return e[a] + n - l
  let o = t.last ? mt(t.start, t.last) : r,
    c = e[a - 1]
  return c + Math.round(((e[a] - c) * (n - o)) / (l - o))
}
function Kt(/** @type {Forge.Warden} */ t, /** @type {readonly Forge.Hazard[]} */ n = []) {
  let { cast } = t
  if (!cast || !$t[cast.key]) return null
  let r = Math.round((t.clock - cast.start) * 60)
  return {
    id: _e(/** @type {Forge.Warden & {cast:Forge.ActiveCast}} */ (t), n),
    frame: Ve(cast, r, $t[cast.key]),
  }
}
async function Bn() {
  let [t, n] = await Promise.all([xt(W.asset), xt(Et)])
  return (/** @type {Forge.MountedWarden} */ e, /** @type {boolean} */ r) => {
    let s = Wt(e, r, Ut),
      /** @type {ReturnType<typeof Ie>|undefined} */ l
    /** @returns {Float32Array} */ function a(/** @type {Forge.Actor} */ o, /** @type {Float32Array|null} */ c, /** @type {Forge.Rig} */ i) {
      if (!l) {
        let p = {
          ...i,
          clips: {},
        }
        ;(Rt(p, t), Dt(p, n), (l = Ie(e, p, s)))
      }
      return s(o, l(o), i)
    }
    return ((a.handlesRecoil = () => !0), a)
  }
}
var zt = (/** @type {number} */ t) => Math.round(t * 60),
  Jt = (/** @type {Forge.Take} */ t, /** @type {number} */ n, /** @type {number} */ e) => t.offset + Math.min(t.frames, Math.max(0, n)) * e,
  Pe = new Vector3(1, 0, 0)
function Nt(/** @type {Forge.Frame} */ { id: t, frame, breath = 0 }) {
  return t === 'stagger'
    ? (0.45 + 0.04 * breath) * smoothStep((frame - 54) / 18) * (1 - smoothStep((frame - 76) / 21))
    : t === 'death'
      ? (0.21 * smoothStep((frame - 79) / 11) - 0.09 * smoothStep((frame - 90) / 9)) *
        (1 - smoothStep((frame - 112) / 19))
      : 0
}
function Te(/** @type {Forge.MountedWarden} */ t, /** @type {Forge.Actor} */ n, /** @type {Forge.Timed|null|undefined} */ e, /** @type {number} */ r, /** @type {Forge.Hit|false|undefined} */ contact, /** @type {Record<string,Forge.Take>} */ l) {
  if (
    !(t.trinity && t.trinity.target === t.foe.id) &&
    !(e?.caught && (t.foe.stun > 0 || n.clip === 'hammer_dmg_l_big'))
  )
    return
  let o = e?.caught ? r - e.start : 1 / 0
  if (contact && contact !== e?.contact && (o >= 10 || contact.kind === 'finish' || !e?.contact)) {
    let c = Qt(n, contact)
    return {
      id: c,
      frame: c === 'stagger-air' ? 129 : 38,
      caught: !0,
      contact,
    }
  }
  if (e?.caught && e.contact) {
    let frame = e.frame + r - e.tick
    if (frame < l[e.id].frames)
      return {
        id: e.id,
        frame,
        caught: !0,
        contact: e.contact,
      }
  }
  return {
    id: 'idle',
    frame: r % l.idle.frames,
    caught: !0,
  }
}
function Ie(/** @type {Forge.MountedWarden} */ t, /** @type {Forge.Library} */ n, /** @type {ReturnType<typeof Wt>} */ e) {
  let { stride } = n,
    s = Object.fromEntries(ut.map(({ base, take }) => [base.id, n.clips[take]])),
    l = pt(n),
    { blend, step, adjustFoot } = /** @type {{[K in keyof ReturnType<typeof Bt>]:NonNullable<ReturnType<typeof Bt>[K]>}} */ (Bt(n)),
    float32Array = new Float32Array(n.count * 4),
    float32Array2 = new Float32Array(stride),
    clip = {
      samples: new Float32Array(stride * 2),
      offset: 0,
      frames: 0,
    },
    /** @type {Forge.Transition} */ position = {
      current: float32Array2,
      from: clip.samples,
    },
    m = (/** @type {string} */ M) => n.count * 8 + n.keys.indexOf(M) * 3 + 1,
    f = m('leftFoot'),
    w = m('rightFoot'),
    /** @type {Forge.Warden|undefined} */ v,
    /** @type {Forge.Timed|null|undefined} */ position2,
    /** @type {{clip:Forge.Take; frame:number; brake?:boolean}|null|undefined} */ x,
    /** @type {number} */ y,
    /** @type {number} */ b,
    /** @type {number|null|undefined} */ S
  function F(/** @type {number} */ M, /** @type {number} */ h, /** @type {Float32Array} */ z, /** @type {number} */ V, /** @type {number} */ k) {
    let P = (/** @type {number} */ _) => clip.samples[_] * (1 - k) + z[V + _] * k - float32Array2[_]
    adjustFoot(float32Array2, 0, M, P(h), P(h - 1), P(h + 1))
  }
  /** @returns {Forge.Frame} */ function T(/** @type {Forge.Actor} */ M, /** @type {Forge.Warden} */ fighter, /** @type {number} */ z, /** @type {Forge.Hit|false|undefined} */ V) {
    if (t.result === '胜利')
      return {
        id: 'death',
        frame: dt(fighter),
      }
    let k = Kt(fighter, t.dangers)
    if (k)
      return {
        ...k,
        cast: fighter.cast,
      }
    let P = Te(t, M, position2, z, V, s)
    if (P) return P
    let _ = position2 ? z - position2.start : 0
    if (fighter.stun > 0 || M.clip === 'hammer_dmg_l_big') {
      if (position2?.id === 'eruption-bait' && position2.frame >= 120)
        return {
          id: position2.id,
          frame: Math.max(124, position2.frame + z - position2.tick),
        }
      if (M.y > 0 || position2?.id === 'stagger-air')
        return M.y > 0
          ? ((S = null),
            {
              id: 'stagger-air',
              frame: Math.min(129, 108 + (position2?.id === 'stagger-air' ? _ : 0)),
            })
          : ((S ??= z),
            {
              id: 'stagger-air',
              frame: 130 + z - S,
            })
      let O = position2?.id === 'stagger' ? _ : 0,
        C = t.charging ? 0 : Math.max(0, 21 - zt(fighter.stun)),
        q = Math.min(38 + O, 76 + C)
      if (q !== 76)
        return {
          id: 'stagger',
          frame: q,
        }
      let D = 0.5 - 0.5 * Math.cos(((O - 38) * Math.PI) / 38)
      return {
        id: 'stagger',
        frame: q,
        breath: D * smoothStep((fighter.stun - 0.35) / 0.07),
      }
    }
    if (M.clip === 'hammer_dmg_f' || (M.clip === hammerMotion.idle && M.recoil && !e?.handlesRecoil(M)))
      return {
        id: 'hurt',
        frame: 38 + (position2?.id === 'hurt' && position2.recoil === M.recoil ? _ : 0),
        recoil: M.recoil,
      }
    if (M.clip === hammerMotion.clip) {
      let C = 25 + (position2?.id === 'jog' ? _ : 0)
      return {
        id: 'jog',
        frame: C < 84 ? C : 42 + ((C - 84) % 42),
      }
    }
    let track = M.footwork?.tracks[0]
    return track
      ? {
          id: track.clip === hammerMotion.left ? 'turn-left' : 'turn-right',
          frame: 24 + zt(track.time),
        }
      : position2 && position2.id !== 'idle' && position2.id !== 'jog' && position2.frame < s[position2.id].frames
        ? {
            id: position2.id,
            frame: position2.frame + z - position2.tick,
          }
        : {
            id: 'idle',
            frame: z % s.idle.frames,
          }
  }
  return (/** @type {Forge.Actor} */ position3) => {
    let { foe } = t,
      tick = zt(foe.clock)
    v !== foe && ((v = foe), (position2 = x = S = null))
    let V =
      t.charging &&
      t.events.findLast(
        (q) =>
          q.impact &&
          /** @type {number} */ (q.damage ?? q.impactPower) > 0 &&
          (q.actor === t.hero || (q.actor && isPrimaryEcho(q.actor))),
      )
    if (position2?.tick === tick && (!V || position2.contact === V)) return float32Array2
    let position4 = /** @type {Forge.Timed} */ (T(position3, foe, tick, /** @type {Forge.Hit|false|undefined} */ (V))),
      P = s[position4.id],
      _ = Jt(P, position4.frame, stride),
      j =
        !position2 ||
        position4.id !== position2.id ||
        (position4.cast && position4.cast !== position2.cast) ||
        position4.contact !== position2.contact ||
        (position4.id === 'hurt' && position4.recoil !== position2.recoil)
    if (((position4.start = j ? tick : /** @type {Forge.Timed} */ (position2).start), (position4.tick = tick), position2 && (j || (position4.id === 'jog' && position4.frame < position2.frame)))) {
      let q = !j,
        D = /** @type {Forge.Timed} */ (position2).id === 'jog' && j,
        U = /** @type {Forge.Timed} */ (position2).id === 'idle' && (position4.id === 'jog' || position4.id.startsWith('turn-')),
        G = position4.id === 'stagger' || position4.id === 'stagger-air' || position4.id === 'death'
      ;(x || D || G || position4.caught || position4.id === 'hurt' || Nt(/** @type {Forge.Timed} */ (position2))
        ? (clip.samples.set(float32Array2),
          (x = {
            clip,
            frame: 0,
          }))
        : (x = {
            clip: s[/** @type {Forge.Timed} */ (position2).id],
            frame: /** @type {Forge.Timed} */ (position2).frame - /** @type {Forge.Timed} */ (position2).tick,
          }),
        D &&
          !G &&
          ((x.brake = !0),
          (position.x = /** @type {Forge.Timed} */ (position2).x),
          (position.z = /** @type {Forge.Timed} */ (position2).z),
          (position.yaw = /** @type {Forge.Timed} */ (position2).yaw),
          (position.entry = Math.min(float32Array2[f], float32Array2[w]) > 0.21)),
        (y = tick),
        position4.caught
          ? (b = position4.contact ? (position4.id === 'stagger-air' ? 10 : 5) : 13)
          : G
            ? (b = 5)
            : U
              ? (b = 1)
              : q
                ? (b = 13)
                : D
                  ? (b = 15)
                  : (b = position4.cast?.chain === 2 ? 20 : position4.cast?.chain === 3 ? 14 : 7),
        float32Array.fill(0))
    }
    let O = tick - y + 1
    if (x && O < b) {
      let q = Jt(x.clip, x.frame + tick, stride),
        fraction = smoothStep(O / b)
      if (
        (blend(float32Array2, 0, x.clip.samples, q, P.samples, _, fraction, float32Array),
        position4.caught &&
          (position4.id === 'hurt-left' || position4.id === 'hurt-right') &&
          (F(0, f, P.samples, _, fraction), F(1, w, P.samples, _, fraction)),
        x.brake)
      ) {
        position.fade = O / b
        for (let index = 0; index < stride; index++) position.from[stride + index] = P.samples[_ + index]
        step(/** @type {import('../effects/rig.ts').FootTransition} */ (position), position3, stride)
      }
    } else if (position4.breath) ((x = null), blend(float32Array2, 0, P.samples, _, P.samples, _ - 3 * stride, position4.breath))
    else {
      x = null
      for (let index2 = 0; index2 < stride; index2++) float32Array2[index2] = P.samples[_ + index2]
    }
    let C = Nt(position4)
    return (
      C && l(float32Array2, Pe, C),
      position4.id === 'jog' && ((position4.x = position3.x), (position4.z = position3.z), (position4.yaw = position3.displayYaw ?? position3.yaw)),
      (position2 = position4),
      float32Array2
    )
  }
}
function ht(/** @type {THREE.Object3D} */ t, /** @type {THREE.Mesh<THREE.InstancedBufferGeometry,THREE.ShaderMaterial>} */ mesh, /** @type {number} */ e, /** @type {string[]} */ r) {
  let { geometry } = mesh,
    l = 4 * r.length,
    instancedInterleavedBuffer = new InstancedInterleavedBuffer(new Float32Array(e * l), l)
  instancedInterleavedBuffer.setUsage(Ft)
  for (let [o, c] of r.entries()) geometry.setAttribute(c, new InterleavedBufferAttribute(instancedInterleavedBuffer, 4, o * 4))
  return (
    (geometry.instanceCount = 0),
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    t.add(mesh),
    {
      mesh,
      begin() {
        geometry.instanceCount = 0
      },
      end() {
        ;((mesh.visible = geometry.instanceCount > 0),
          mesh.visible &&
            (instancedInterleavedBuffer.clearUpdateRanges(), instancedInterleavedBuffer.addUpdateRange(0, geometry.instanceCount * l), (instancedInterleavedBuffer.needsUpdate = !0)))
      },
      dispose() {
        ;(mesh.removeFromParent(), mesh.material.dispose(), geometry.dispose())
      },
    }
  )
}
function ee(/** @type {THREE.Object3D} */ t, /** @type {string} */ n, /** @type {number} */ e, /** @type {number} */ renderOrder, /** @type {Forge.Noise} */ uNoise, /** @type {string} */ l, /** @type {string} */ a) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setAttribute('position', new st([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)),
    instancedBufferGeometry.setIndex([0, 1, 2, 0, 2, 3]))
  let mesh = new Mesh(
    instancedBufferGeometry,
    new ShaderMaterial({
      uniforms: {
        uNoise,
      },
      vertexShader:
        `attribute vec4 origin, shape, state;
` + l,
      fragmentShader: Ct + a,
      transparent: !0,
      depthWrite: !1,
      side: _t,
      forceSinglePass: !0,
    }),
  )
  return (
    (mesh.name = 'Ors \u2022 ' + n),
    (mesh.renderOrder = renderOrder),
    {
      ...ht(t, mesh, e, ['origin', 'shape', 'state']),
      put(/** @type {number} */ i, /** @type {number} */ p, /** @type {number} */ u, /** @type {number} */ g, /** @type {number} */ m, /** @type {number} */ f, /** @type {number} */ w, /** @type {number} */ v, /** @type {number} */ d, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ b) {
        if (instancedBufferGeometry.instanceCount === e) return
        let S = instancedBufferGeometry.instanceCount++
        ;(instancedBufferGeometry.attributes.origin.setXYZW(S, i, p, u, g),
          instancedBufferGeometry.attributes.shape.setXYZW(S, m, f, w, v),
          instancedBufferGeometry.attributes.state.setXYZW(S, d, x, y, b))
      },
    }
  )
}
var je = `
  varying vec4 local, params;
  varying vec3 floorPoint;
  void main(){
    vec2 offset = position.xy * shape.xy;
    vec2 p = origin.xz + vec2(shape.w,-shape.z)*offset.x + shape.zw*offset.y;
    local = vec4(offset, shape.xy);
    params = state;
    floorPoint = vec3(p, origin.w);
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, .003, p.y, 1.);
  }
`,
  Ce = `
  varying vec4 local, params;
  varying vec3 floorPoint;

  vec2 splitStone(vec2 grid) {
    vec2 cell = floor(grid), uv = fract(grid);
    vec2 best = vec2(8.);
    for (int y = -1; y <= 1; ++y) {
      for (int x = -1; x <= 1; ++x) {
        vec2 o = vec2(float(x), float(y));
        vec3 h = fract((cell+o).xyx * vec3(.1031,.103,.0973));
        h += dot(h, h.yzx + 33.33);
        vec2 site = .09 + .82 * fract((h.xx + h.yz)*h.zy);
        vec2 to = o + site - uv;
        float d = dot(to,to);
        best = vec2(min(best.x,d),min(best.y,max(best.x,d)));
      }
    }
    return sqrt(best);
  }

  void main(){
    vec2 p = local.xy;
    float r = length(p);
    float age = params.y;
    float width = local.z;
    float power = params.z;
    float kind = params.x;
    float inside = params.w;
    float aa = max(.002, .53*max(length(dFdx(p)),length(dFdy(p))));
    float border = 1.-smoothstep(12.4,12.65,length(floorPoint.xy));
    float cover = 1.-smoothstep(.72,1.,r/width);
    if(kind == 1.) cover = (1.-smoothstep(.67,1.,abs(p.x)/width))*(1.-smoothstep(.94,1.,abs(p.y)/local.w));
    if(kind >= 2.) cover = smoothstep(inside-.028,inside+.085,r)*(1.-smoothstep(.95,1.,r/width));
    if(kind == 3.) cover = (1.-smoothstep(.42,1.95,abs(r-inside)))*step(r,inside+.04);
    if(border*cover < .001) discard;
    vec2 uv = floorPoint.xy + floorPoint.z * 69.;
    float chips = field(uv * 19.);
    float wear = cloud(uv * 3.2) - .5;
    float fleck = field(uv * 8.6);
    float core = 0.;
    float front = 0.;
    float strength = 1.;
    vec2 grid = p;
    if(kind == 0.) {
      float radial = r / width;
      float rim = radial + .23*wear;
      core = 1.-smoothstep(.03,.24,rim);
      strength = 1.-smoothstep(.12,.96,rim);
      front = 1.-smoothstep(.015,.16,abs(rim-(.12+age*3.8)));
      grid *= 2.5/(.72+r*.8);
    } else if(kind == 1.) {
      float seam = abs(p.x+.53*(field(vec2(p.y*2.,floorPoint.z*79.))-.5)+.31*wear);
      core = 1.-smoothstep(.02,.21,seam);
      strength = 1.-smoothstep(.12,width,seam);
      grid *= vec2(2.3,1.27);
    } else if(kind == 2.) {
      strength = .52+.44*field(uv*1.4);
      core = 1.-smoothstep(.02,.44,abs(r-inside-.26+.27*wear));
      front = 1.-smoothstep(.03,.95,abs(r-inside-25.*age+.51*wear));
    } else {
      strength = 1.-smoothstep(.04,1.83,abs(r-inside));
      front = strength;
    }
    vec2 cells = splitStone(grid + floorPoint.z*31. + vec2(.274*wear, .185*(fleck-.5)) + .045*(chips-.5));
    float edge = cells.y-cells.x;
    float aperture = (.008+.077*strength)*(.32+fleck+.74*wear);
    float aaEdge = min(.28,aa*1.6);
    float split = 1.-smoothstep(aperture-aaEdge,aperture+aaEdge,edge);
    float bevel = 1.-smoothstep(aperture,aperture+.09+aaEdge,edge);
    float cut = max(split, core*(.64+.36*fleck));
    float heat = power*(.19 + .81*strength + .53*front)*(.58+wear*1.18+.4*chips);
    float cooling = kind == 3. ? .32 : exp(-1.73*age);
    float fire = heat*cooling;
    vec3 rock = vec3(.008,.006,.009) + vec3(.068,.049,.053)*(.5+wear)*chips;
    rock += vec3(.12,.11,.105)*max(0.,bevel-split)*fleck;
    vec3 molten = vec3(1.65,.024,.002) + vec3(2.1,.42,.014)*smoothstep(.57,1.21,fire);
    vec3 color = mix(rock,vec3(.006,.002,.003),cut);
    color += fire * (molten*cut + vec3(.42,.042,.004)*(bevel+core+front*.7));
    float mask = max(cut, max(bevel*.74, strength*(.49+wear)+front*.46));
    float fade = 1.-smoothstep(1.,4.1,age);
    gl_FragColor = vec4(color, min(1.,mask)*cover*border*fade);
    ${nt}
  }
`
function ne(/** @type {THREE.Object3D} */ t, /** @type {Forge.Noise} */ n) {
  return ee(t, 'Cooling fractures', 32, 16, n, je, Ce)
}
var Oe = `
  varying vec4 flow;
  varying vec4 params;
  void main(){
    float h = position.y*.5+.5;
    vec3 pos = origin.xyz + h * vec3(shape.z,shape.y,shape.w);
    vec4 v = viewMatrix * vec4(pos,1.);
    v.x += position.x * shape.x;
    flow = vec4(position.x,h,origin.w,smoothstep(1.2,4.7,-v.z));
    params = state;
    gl_Position = projectionMatrix * v;
  }
`,
  qe = `
  varying vec4 flow;
  varying vec4 params;
  void main(){
    float h = flow.y, t = params.y;
    vec2 wind = vec2(37., 93.) * flow.z;
    float fire = params.x;
    vec2 uv = flow.xy*vec2(3.15,4.23) + wind - vec2(.75, 2.3 + 7.6*fire)*t;
    float billow = cloud(uv) - .5;
    float bend = field(.71*uv + billow) - .5;
    float x = flow.x + (.47*bend + .83*billow)*(.47+h);
    float n = cloud(uv * vec2(3.81,2.1) + 1.7*billow + vec2(t, -t*3.));
    float detail = 1.37*billow+.98*(n-.5);
    float alpha;
    vec3 color;
    if(fire > .5){
      float tongue = 1.-abs(x)*1.37 - h*1.21 + detail*(.67+.74*h);
      tongue += .24*(field(uv*vec2(4.2,1.36)+bend)-.5);
      float flame = smoothstep(-.05,.58,tongue);
      float core = smoothstep(.16,.97,tongue + .23*n-.32*t);
      color = mix(vec3(.31,.012,.003),vec3(1.78,.112,.008),flame);
      color += vec3(3.15,1.17,.105)*core*core;
      alpha = smoothstep(-.18,.15,tongue)*(.57+.41*flame);
    } else {
      vec2 q = vec2(x,1.82*h-.78);
      float density = 1. - dot(q,q)*1.52 + detail*1.13;
      float light = clamp(.45+1.23*billow+.46*h,0.,1.);
      color = mix(vec3(.026,.019,.025),vec3(.19,.144,.122),light);
      color += vec3(1.62,.20,.018)*params.w*max(0.,1.-h*1.31)*(.51+.84*n);
      alpha = smoothstep(.04,.87,density)*.67;
    }
    alpha *= (1.-smoothstep(.7,1.,abs(flow.x))) * (1.-smoothstep(.74,1.,h));
    alpha *= smoothstep(0.,.112,h+.042*detail)*flow.w*params.z;
    gl_FragColor = vec4(color, min(.94,alpha));
    ${nt}
  }
`
function oe(/** @type {THREE.Object3D} */ t, /** @type {Forge.Noise} */ n) {
  return ee(t, 'Flame and ash', 160, 18, n, Oe, qe)
}
var re = 320,
  vertexShader = vertexSource1,
  fragmentShader = `
  varying vec3 worldPoint, split;
  varying vec2 furnace;
  varying float visibility;

  float crust(vec3 p) {
    p += .075 * sin(6.1 * p.yzx + sin(8. * p.zxy)) + .031 * sin(19. * p.zxy);
    vec3 q = abs(fract(p) - .5);
    float diagonal = dot(q, vec3(1.)) - .75;
    vec3 face = diagonal < 0. ? .5 - q : q;
    return min(abs(diagonal) * .57735, min(face.x, min(face.y, face.z)));
  }

  void main() {
    vec3 normal = normalize(cross(dFdx(worldPoint), dFdy(worldPoint)));
    ${Ot('visibility')}
    float light = max(0., dot(normal, vec3(-.41, .82, -.4)));
    float rim = 1. - max(0., dot(normal, normalize(cameraPosition - worldPoint)));
    float hot = abs(furnace.x);
    vec3 basalt = vec3(.012, .012, .019) + vec3(.109, .134, .19) * light;
    basalt *= .64 + .47 * furnace.y;
    basalt += vec3(.08, .096, .13) * rim * rim;
    basalt += vec3(.23, .038, .005) * hot * max(0., -normal.y);
    if (furnace.x < 0.) {
      vec3 p = split * 1.58 + furnace.y * 12.;
      float chips = crust(p * 3.08);
      float edge = crust(p + chips * .108);
      float lava = 1. - smoothstep(.004, .033 + .16 * chips, edge);
      float radiance = exp(-16. * edge);
      basalt *= .33 + 3.1 * chips;
      basalt += vec3(1.19, .035, .002) * hot * (radiance + .4 * rim * rim + .19 * exp(-50. * chips));
      basalt += vec3(3.1, .61, .035) * hot * hot * lava;
    } else {
      float grain = dot(split.xy, vec2(8., 13.)) + 48. * furnace.y;
      float vein = .79 + .081 * sin(grain) + .035 * sin(grain * 3.);
      float cut = 1. - smoothstep(.013, .145, abs(vein - split.z));
      float ember = cut * smoothstep(-.53, .65, cos(grain * .42));
      basalt += vec3(3.1, .33, .018) * hot * hot * ember;
    }
    gl_FragColor = vec4(basalt, 1.);
    ${nt}
  }
`
function Ee() {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  instancedBufferGeometry.setAttribute(
    'position',
    new st(
      [
        0.89, 0.16, 0.09, 0.12, 0.29, -0.72, -0.58, 0.37, -0.38, -0.89, 0.15, 0.26, 0.26, 0.39, 0.56, 0.66,
        -0.26, 0.19, 0.24, -0.33, -0.53, -0.54, -0.19, -0.48, -0.71, -0.28, 0.19, 0.14, -0.14, 0.64,
      ],
      3,
    ),
  )
  let n = [0, 1, 2, 0, 2, 4, 2, 3, 4, 5, 7, 6, 5, 9, 7, 7, 9, 8]
  for (let index = 0; index < 5; index++) {
    let r = (index + 1) % 5
    n.push(index, index + 5, r + 5, index, r + 5, r)
  }
  return (instancedBufferGeometry.setIndex(n), instancedBufferGeometry)
}
function se(/** @type {THREE.Object3D} */ t) {
  let geometry = Ee(),
    mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
      }),
    )
  mesh.name = 'Ors \u2022 Basalt shards'
  let r = ht(t, mesh, re, ['fragmentCenter', 'tumble']),
    { fragmentCenter, tumble } = geometry.attributes
  return {
    ...r,
    shard(/** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c, /** @type {number} */ i, /** @type {number} */ p, /** @type {number} */ u, /** @type {number} */ g, m = !1) {
      if (i <= 0 || u < 0 || geometry.instanceCount === re) return
      let f = geometry.instanceCount++
      ;(fragmentCenter.setXYZW(f, a, o, c, i), tumble.setXYZW(f, A(p), A(p + 163), u, m ? -g : g))
    },
  }
}
var /** @type {Fx.RGB} */ ae = [1, 0.09, 0.004],
  /** @type {Fx.RGB} */ De = [1, 0.36, 0.045]
function He(/** @type {Flames} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c) {
  let i = a * (2.5 + 2.8 * o)
  t.put(e, r + 0.34 * a, s, A(n), 1.54 * a, i * 1.19, 0.24, -0.13, 0, l, 0.72 * c, 0.38)
  for (let index = 0; index < 6; index++) {
    let u = n + 13 * index,
      angle = (Q * (index + A(u))) / 6 + l * 1.67,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      w = a * (0.43 + A(u + 1) * 0.28),
      v = a * (0.32 + A(u + 2) * 0.58),
      d = i * (0.47 + 0.61 * A(u + 3))
    t.put(e + sine * w, r - a * 0.44, s + cosine * w, A(u + 4), a * 0.83, d, cosine * v, -sine * v, 1, l * 0.63, 0.92 * c, 0)
  }
}
function ie(/** @type {Vent} */ { basalt, plumes, a: position, b: r }, /** @type {Forge.Volcanic} */ s, /** @type {Forge.Brush} */ l, /** @type {boolean} */ a) {
  let { x: o, z: c, id: i, clock, start, impact, lock = start } = s,
    f = clock - start,
    w = f / (impact - start),
    v = i * 107 + 37,
    d = I(0, 0.18, f)
  if (!d) return
  let x = 0.43 + 5.1 * (1 - w * w),
    y = I(9.5, 5.9, Math.hypot(o - l.eye.x, c - l.eye.z)),
    b = y * I(3.7, 1.7, x),
    S = d * (a ? 0.46 : 0.61 + 0.24 * I(lock - 0.18, lock + 0.17, clock)) * (1 - 0.21 * y - 0.26 * b),
    F = a ? 0.63 : (0.76 + w * 0.62) * (1 - 0.47 * y),
    T = I(impact - 0.063, impact, clock)
  if ((basalt.shard(o, x, c, S * (1 - 0.34 * T), v, a ? 0 : f * 0.24, F, !0), !a)) {
    ;(He(plumes, v, o, x, c, f, S * (1 - 0.6 * T), w, 1 - 0.31 * y - 0.32 * b),
      position.set(o, x - 0.15 * S, c),
      l.flare(position, S * 1.68, S * 1.5, ae, (0.48 - 0.36 * y) * F))
    for (let index = 0; index < 33; index++) {
      let h = v + index * 41,
        z = (f * (1.38 + A(h)) + A(h + 1)) % 1,
        angle = Q * A(h + 2) + z * 1.27,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        _ = S * (0.65 + (1.31 + A(h + 3)) * z * (1 - z) + T * 0.45),
        j = x + S * (z * (1.64 + 2.53 * w) - 0.47),
        O = I(0, 0.17, z) * I(1, 0.44, z)
      if ((position.set(o + sine * _, j, c + cosine * _), index < 8)) {
        let C = S * (0.11 + 0.16 * A(h + 4)) * O
        basalt.shard(position.x, j, position.z, C, h, f, F)
      } else {
        let C = S * (0.09 + 0.38 * A(h + 4))
        ;(r.set(position.x + cosine * C * 0.39, j + C, position.z - sine * C * 0.39),
          l.line(position, r, S * (0.009 + 0.019 * A(h + 5)), index % 3 ? ae : De, F * O * 4.3))
      }
    }
  }
}
var /** @type {Fx.RGB} */ ce = [1, 0.086, 0.004],
  /** @type {Fx.RGB} */ le = [1, 0.45, 0.066],
  ot = 13
function Mt(/** @type {Basalt} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c, /** @type {number} */ i, /** @type {number} */ p) {
  let u = c / ot,
    g = a - u,
    m = g < 0 ? a * (c - ot * a) : Math.max(0, g * (0.31 * c - ot * g)),
    f = Math.min(a, u) + 0.46 * Math.max(0, Math.min(g, 0.31 * u)),
    w = o * f,
    v = i * I(0.91, 0.31, g)
  if (v <= 0) return
  let d = e + s * w,
    x = r + l * w
  if (d * d + x * x > 160) return
  let y = m + v * (0.59 - 0.85 * I(0.23, 0.93, g))
  t.shard(d, y, x, v, n, Math.min(a, u * 1.32), p * I(0.85, 0.04, a))
}
function rt(/** @type {Forge.Brush} */ t, /** @type {THREE.Vector3} */ position, /** @type {THREE.Vector3} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c, /** @type {number} */ i, /** @type {number} */ p, /** @type {number} */ u, /** @type {number} */ g) {
  let m = l + i * (u - ot * i)
  if (m < 0.01) return
  let f = g * I(0.72, 0.07, i)
  if (f < 0.02) return
  let w = (p * i) / (1 + i),
    v = 0.007 + A(r) * 0.027,
    d = 0.006 + A(r + 1) ** 2 * 0.016
  ;(position.set(s + o * w, m, a + c * w),
    e.set(position.x - o * p * v, m - (u - 2 * ot * i) * v, position.z - c * p * v),
    t.line(position, e, d, r % 3 ? le : ce, f * 4.7),
    d > 0.013 && t.flare(position, d * 3.6, d * 3.6, ce, f * 0.79))
}
function fe(/** @type {Flames} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c, /** @type {number} */ i) {
  let p = 0.39 + 0.26 * A(n),
    u = a / p
  if (u < 0 || u >= 1) return
  let g = (0.1 + 0.9 * I(0, 0.27, u)) * I(1, 0.37, u),
    m = i * g
  t.put(e, 0.012, r, A(n + 3), o * (0.6 + 0.67 * u), c * g, s * m, l * m, 1, a, I(1, 0.48, u), 0)
}
function kt(/** @type {Flames} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c, /** @type {number} */ i) {
  let p = a / (0.76 + 0.46 * A(n))
  if (p <= 0 || p >= 1) return
  let u = c * (1 - (1 - p) ** 3),
    g = o * (0.45 + 0.89 * p),
    m = o * (0.47 + 0.86 * p),
    f = I(0, 0.12, p) * I(1, 0.18, p)
  t.put(
    e + s * u,
    0.02 + 0.27 * p * p,
    r + l * u,
    A(n + 1),
    g,
    m,
    s * 0.25,
    l * 0.25,
    0,
    a,
    f,
    i * I(0.68, 0, p),
  )
}
function We(/** @type {Forge.Eruption} */ position, /** @type {Basalt} */ n) {
  let { field, age, seed, power, spin, point } = position
  if (spin || field.type === 'wave' || point.y > 1.35) return
  let c = field.type === 'nova',
    i = field.type === 'lane',
    p = i ? 15 : c ? 44 : 13
  for (let index = 0; index < (i ? field.lanes.length : 1); index++) {
    let lane = field.lanes[index]
    for (let index2 = 0; index2 < p; index2++) {
      let f = 179 * field.id + index * 717 + index2 * 27,
        w = (index2 + A(f)) / p,
        v = index2 % 2 ? 1 : -1,
        angle = i ? lane.yaw : (w + seed) * Q,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        b = c ? field.inner + A(f + 1) * 1.04 + 0.32 : 0.36 + 0.57 * A(f + 1),
        S = i ? lane.x + lane.length * w * sine + v * cosine * 0.34 : (c ? position.x : point.x) + sine * b,
        F = i ? lane.z + lane.length * w * cosine - v * sine * 0.34 : (c ? position.z : point.z) + cosine * b
      if (S * S + F * F > 155) continue
      let T = age - A(f + 2) * 0.085
      if (T <= 0) continue
      let M = (0.12 + 0.24 * A(f + 3)) * Math.min(1.18, power),
        h = I(0, 0.11, T) * I(2.6, 0.62 + A(f + 4), T),
        z = M * (0.88 * h - 0.84 + 0.43 * I(0.34, 0.11, T) * h)
      n.shard(S, z, F, M, f, 0.06 * h, power * I(1.27, 0, T))
    }
  }
}
function Ye(/** @type {Forge.Eruption} */ t, /** @type {Vent} */ n, /** @type {Forge.Brush} */ e) {
  let { basalt, plumes, a: l, b: a } = n,
    { field, x: c, z: i, age, power, spin, point, seed } = t,
    { type, key, radius, yaw } = field,
    y = type === 'brand' || type === 'vent',
    b = spin || key === 'sweep' || type === 'counter' || (key === 'backstep' && field.strike === 2),
    S =
      key === 'rush' || key === 'pursuit' || key === 'breaker' || key === 'charge' || key === 'rising' || key === 'kick',
    F = spin ? 18 : y ? 44 : 28,
    T = radius * (y ? 0.76 : 0.88),
    M = b || y ? c : point.x,
    h = b || y ? i : point.z,
    angle = Math.atan2(point.x - c, point.z - i),
    V = type === 'brand'
  for (let index = 0; index < F; index++) {
    let P = field.id * 977 + index * 31,
      _ = (index + A(P)) / F,
      angle2 = b ? angle - Q * _ : S && index % 3 ? yaw + 3.1 * (_ - 0.5) : Q * (seed + _),
      sine = Math.sin(angle2),
      cosine = Math.cos(angle2),
      q = V && index % 4 === 0,
      D = age - (q ? 0 : b ? _ * 0.175 : A(P + 1) * 0.066)
    if (D < 0) continue
    let U = q ? 0.39 : b ? T * (0.82 + 0.21 * A(P + 2)) : y ? T * A(P + 2) : A(P + 2) * 0.43,
      G = M + U * sine,
      K = h + U * cosine,
      J = b ? -cosine * 0.87 + 0.4 * sine : sine,
      N = b ? sine * 0.87 + 0.4 * cosine : cosine,
      yt = (0.65 + A(P + 3) * 3.3) * (b ? 1.04 : power) + (q ? 3.4 : 0),
      wt = (2.6 + A(P + 4) * 5.38) * (y ? 1.26 : b ? 0.54 : power),
      ge = (0.048 + 0.181 * A(P + 5) ** 2) * (b ? 0.61 : power)
    if ((Mt(basalt, P, G, K, J, N, D, yt, wt, ge, y ? 1 : 0.78), index % 2 === 0)) {
      let vt = (b ? 1.25 : 0.55 + A(P + 7)) * power,
        ye = (y ? 1.48 + A(P + 6) * 2.32 : 0.62 + A(P + 6) * 1.2) * power
      fe(plumes, P, G, K, J, N, D, y ? 0.81 : 0.52, ye, vt)
    } else {
      let vt = b ? 0.57 : T * (0.73 + 0.31 * A(P + 8))
      kt(plumes, P, G, K, J, N, D, 0.81 + A(P + 9) * 0.76, vt, power)
    }
    D < 0.72 &&
      (rt(e, l, a, P, G, 0.08, K, J, N, D, 3 + yt * 1.8, wt * 1.17, power),
      rt(e, l, a, P + 8, G, 0.11, K, J, N, D, 6 + yt * 2.7, wt * 0.87, power))
  }
}
function ue(/** @type {Forge.Eruption} */ t, /** @type {Vent} */ n, /** @type {Forge.Brush} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ a, /** @type {number} */ o, /** @type {number} */ c, /** @type {number} */ i) {
  if (c < 0 || s * s + l * l > 155) return
  let { basalt, plumes, a: g, b: m } = n,
    f = 0.43 + A(r + 3) * 1.45,
    w = 3.9 + A(r + 4) * 5.8
  ;(Mt(basalt, r, s, l, a, o, c, f, w, 0.059 + 0.184 * A(r + 5) ** 2, 1),
    fe(plumes, r, s, l, a, o, c, 0.71 + A(r + 6) * 0.53, i, 0.31 + A(r + 7) * 0.54),
    r % 2 && kt(plumes, r, s, l, a, o, c, 1.43, f * 0.65, 1.06),
    rt(e, g, m, r, s, 0.065, l, a, o, c, f * 2.4, w * 1.26, t.power),
    rt(e, g, m, r + 1, s, 0.071, l, -a, -o, c, f * 1.9, w * 0.94, t.power))
}
function Le(/** @type {Forge.Eruption} */ position, /** @type {Vent} */ n, /** @type {Forge.Brush} */ e) {
  for (let lane of position.field.lanes) {
    let sine = Math.sin(lane.yaw),
      cosine = Math.cos(lane.yaw),
      a = Math.ceil(lane.length * 1.22),
      o = (position.x - lane.x) * sine + (position.z - lane.z) * cosine,
      c = Math.round((lane.yaw + position.field.id) * 851)
    for (let index = 0; index < a; index++) {
      let p = c + index * 41,
        u = (lane.length * (index + 0.25 + 0.5 * A(p))) / a,
        g = 0.62 * (A(p + 1) - 0.5),
        m = lane.x + u * sine + g * cosine,
        f = lane.z + u * cosine - g * sine,
        w = position.age - Math.abs(u - o) * 0.01,
        v = index % 2 ? 1 : -1
      ue(position, n, e, p, m, f, cosine * v, -sine * v, w, 1.15 + A(p + 2) * 2.68)
    }
  }
}
function Qe(/** @type {Forge.Eruption} */ position, /** @type {Vent} */ n, /** @type {Forge.Brush} */ e) {
  let { inner, radius, id: l } = position.field
  for (let index = 0; index < 86; index++) {
    let o = l * 977 + index * 41,
      angle = index * 2.39996323,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      u = position.field.key === 'refuge' && index % 2 === 0,
      g = u ? radius * Math.sqrt(A(o)) : inner + 0.6 + (index % 2 ? 0.44 * A(o) : (radius - inner - 0.6) * A(o)),
      m = (u ? 0 : position.x) + g * sine,
      f = (u ? 0 : position.z) + g * cosine
    if (u && Math.hypot(m - position.x, f - position.z) < inner + 0.6) continue
    let w = position.age - 0.023 * (g - inner) - A(o + 1) * 0.064
    ue(position, n, e, o, m, f, sine, cosine, w, 2.35 + A(o + 2) * 3.88)
  }
}
function Ue(/** @type {Forge.Eruption} */ position, /** @type {Vent} */ n, /** @type {Forge.Brush} */ e) {
  let { basalt, plumes, a: l, b: a } = n,
    { front, field } = position,
    i = field.radius / field.duration,
    p = Math.max(0, front - i * 0.58) / field.radius,
    u = Math.min(1, front / field.radius),
    g = Math.ceil(u * u * 216)
  for (let m = Math.floor(p * p * 216); m < g; m++) {
    let f = field.id * 227 + m * 61,
      w = field.radius * Math.sqrt((m + 0.5) / 216),
      v = ((front - w) * field.duration) / field.radius
    if (v <= 0 || v > 0.58) continue
    let angle = m * 2.39996323,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      b = position.x + sine * w,
      S = position.z + cosine * w
    b * b + S * S > 156 ||
      (Mt(basalt, f, b, S, sine, cosine, v, 0.91, 2.3 + A(f) * 1.55, 0.08 + 0.103 * A(f + 1), 0.4),
      m % 3 === 0 && kt(plumes, f, b, S, sine, cosine, v * 1.97, 1.3, 0.65, 0.15),
      rt(e, l, a, f, b, 0.08, S, sine, cosine, v, 4.2, 3.6 + A(f + 2) * 3.1, 0.88))
  }
}
function pe(/** @type {THREE.Object3D} */ t, /** @type {Forge.Noise} */ n) {
  let basalt = se(t),
    plumes = oe(t, n),
    position = H(),
    position2 = H(),
    a = {
      basalt,
      plumes,
      a: position,
      b: position2,
    }
  return {
    basalt,
    plumes,
    meshes: [basalt.mesh, plumes.mesh],
    begin() {
      ;(plumes.begin(), basalt.begin())
    },
    meteor(/** @type {Forge.Volcanic} */ o, /** @type {Forge.Brush} */ c, /** @type {boolean} */ i) {
      ie(a, o, c, i)
    },
    swing(/** @type {Forge.Trail} */ o, /** @type {Forge.Brush} */ c) {
      let i = o.get(0)
      for (let index = 1; index < o.size; index++) {
        let u = o.get(index - 1),
          g = o.get(index),
          m = i.time - g.time
        if (m > 0.19) break
        let f = u.time - g.time
        if (f < 0.001) continue
        let w = u.tip.distanceTo(g.tip) / f,
          v = I(4, 17, w) * o.sweep * I(0.19, 0.015, m)
        if (v < 0.02) continue
        let d = Math.round(g.time * 1e3)
        ;(position.lerpVectors(g.base, g.tip, 0.94), position2.subVectors(g.tip, u.tip).normalize())
        let x = 0.53 + 0.57 * A(d)
        plumes.put(position.x, position.y - 0.23 + m * 1.7, position.z, A(d + 1), 0.41, x, position2.x * 0.43, position2.z * 0.43, 1, m, 0.7 * v, 0)
        for (let index2 = 0; index2 < 3; index2++) {
          let b = d + index2 * 137
          ;(position.lerpVectors(g.base, g.tip, 0.78 + 0.29 * A(b + 2)),
            (position.y += 0.47 * (A(b + 3) - 0.5) + m * (1.2 + A(b + 4))),
            position2.lerpVectors(u.tip, g.tip, 1.3).sub(g.tip).clampLength(0, 0.18).add(position),
            c.line(position, position2, 0.009 + 0.012 * A(b + 5), le, v * 4.8))
        }
      }
    },
    draw(/** @type {Forge.Eruption} */ o, /** @type {Forge.Brush} */ c) {
      o.age < 2.71 && We(o, basalt)
      let { type } = o.field
      if (type === 'wave') return Ue(o, a, c)
      o.age > 1.89 || (type === 'lane' ? Le(o, a, c) : type === 'nova' ? Qe(o, a, c) : Ye(o, a, c))
    },
    end() {
      ;(plumes.end(), basalt.end())
    },
    dispose() {
      ;(plumes.dispose(), basalt.dispose())
    },
  }
}
var /** @type {Fx.RGB} */ Ge = [1, 0.13, 0.009],
  /** @type {Fx.RGB} */ Xe = [1, 0.42, 0.063],
  /** @type {Fx.RGB} */ Ze = [1, 0.77, 0.42],
  /** @type {Record<string,number>} */ $e = {
    plunge: 1.17,
    eruption: 1.36,
    counter: 1,
    rush: 1,
    crossing: 1.07,
    caldera: 1.25,
    refuge: 1.25,
    kick: 0.57,
    rising: 0.91,
  },
  Ke = 4.1
function Je(/** @type {Forge.Hazard} */ { key, strike, type, swing }) {
  return key === 'whirlwind'
    ? swing
      ? 0.55
      : 1.24
    : key === 'sweep'
      ? strike
        ? 1
        : 0.79
      : key === 'spin'
        ? /** @type {number} */ (strike) < 2
          ? 0.55
          : 1.24
        : key === 'backstep'
          ? strike === 3
            ? 1.12
            : 0.63
          : key === 'pursuit'
            ? strike
              ? 1.23
              : 0.89
            : key === 'breaker' || key === 'charge'
              ? strike
                ? 1.26
                : 0.76
              : type === 'wave'
                ? 1.09
                : ($e[key] ?? 0.84)
}
function Ne(/** @type {Flames} */ t, /** @type {Forge.Eruption} */ n) {
  let { x: e, z: r, field, age, power, seed, spin } = n,
    { radius, inner, type, lanes, yaw } = field
  if (type === 'lane')
    for (let lane of lanes) {
      let sine = Math.sin(lane.yaw),
        cosine = Math.cos(lane.yaw),
        d = lane.length * 0.5
      t.put(lane.x + d * sine, 0, lane.z + d * cosine, seed, radius, d, sine, cosine, 1, age, power, 0)
    }
  else if (type === 'wave')
    !n.cancelled &&
      n.front > 0 &&
      n.front <= radius + 1.95 &&
      t.put(e, 0, r, seed, n.front, n.front, 0, 1, 3, age, power, n.front)
  else if (type === 'nova' || spin) {
    let f = field.key === 'refuge' ? radius + Math.hypot(e, r) : radius
    t.put(e, 0, r, seed, f, f, 0, 1, 2, age, power, spin ? radius * 0.72 : inner)
  } else t.put(e, 0, r, seed, radius, radius, Math.sin(yaw), Math.cos(yaw), 0, age, power, 0)
  if (n.ground) {
    let { point } = n,
      w = 1.46 * power
    t.put(point.x, 0, point.z, seed, w, w, 0, 1, 0, age, power, 0)
  }
}
function tn(/** @type {Forge.Eruption} */ t, /** @type {readonly Forge.Hazard[]} */ n, /** @type {number} */ lastWave) {
  let { field } = t,
    s = field.radius / field.duration
  for (let a of n)
    if (a.volcanic && a.id === field.id) {
      ;((t.front = s * (/** @type {number} */ (a.clock) - a.impact)), (t.lastWave = lastWave))
      return
    }
  let l = lastWave - t.lastWave
  ;(t.front + s * (l + 1 / 60) < field.radius && (t.cancelled = !0), (t.front += s * l), (t.lastWave = lastWave))
}
/** @param {(brush:Forge.Brush,time:number,reduced:boolean,trail:Forge.Trail|undefined,vent:ReturnType<typeof pe>)=>void} [r] */ function de(
  /** @type {THREE.Object3D} */ t,
  /** @type {Forge.Noise} */ n = {
    value: null,
  },
  /** @type {THREE.Vector4} */ e,
  r,
) {
  let s = ne(t, n),
    l = pe(t, n),
    a = Array.from(
      {
        length: 12,
      },
      () => /** @type {Forge.Eruption|{point:THREE.Vector3;field:null}} */ ({
        point: H(),
        field: null,
      }),
    ),
    o = 0
  function c(/** @type {Fx.Impact} */ f, /** @type {number} */ lastWave, /** @type {THREE.PointLight} */ v, /** @type {boolean} */ d) {
    let { x, z: y, cinder, actor } = f
    if (!cinder) return !1
    let F = a[o]
    o = (o + 1) % a.length
    let power = Je(cinder) * (d ? 0.48 : 1),
      spin = cinder.swing || (cinder.key === 'spin' && /** @type {number} */ (cinder.strike) < 2),
      h = cinder.key === 'plunge' && cinder.type === 'lane',
      position = F.point.set(x, 0.12, y),
      V = cinder.key === 'kick' ? actor?.leftFoot : actor?.tip
    ;(!h && V && position.copy(V), !spin && position.y <= 1.35 && (position.y = 0.12))
    let ground = !h && !spin && cinder.type !== 'nova' && position.y < 1.24 && Math.hypot(position.x - x, position.z - y) > 0.8
    return (
      Object.assign(F, {
        x,
        z: y,
        field: cinder,
        spin,
        ground,
        power,
        seed: A(107 * cinder.id + 37),
        start: lastWave,
        front: 0,
        lastWave,
        cancelled: !1,
      }),
      v.position.copy(position),
      (v.position.y = Math.max(0.89, position.y)),
      v.color.setRGB(1, 0.16, 0.019),
      (v.intensity = Math.min(57, power * power * 36)),
      !0
    )
  }
  function i(/** @type {Forge.Brush} */ f, /** @type {number} */ w, /** @type {readonly Forge.Hazard[]} */ v, /** @type {boolean} */ d, /** @type {Forge.Trail|undefined} */ x) {
    ;(s.begin(), l.begin())
    for (let y of v)
      y.volcanic &&
        y.type === 'brand' &&
        !y.fired &&
        /** @type {number} */ (y.clock) >= y.start &&
        /** @type {number} */ (y.clock) < y.impact &&
        l.meteor(/** @type {Forge.Volcanic} */ (y), f, d)
    ;(!d && /** @type {number} */ (x?.sweep) > 0.02 && l.swing(/** @type {Forge.Trail} */ (x), f), e && (e.w = 0))
    for (let position of a) {
      if (!position.field) continue
      let { field, point, power } = position
      if (((position.age = w - position.start), position.age >= Ke)) {
        /** @type {{field:Forge.Volcanic | null}} */ (position).field = null
        continue
      }
      let T = field.type === 'wave'
      if ((T && tn(position, v, w), e && !d && !position.cancelled)) {
        let M = T ? position.front : position.age * 23,
          h = power * I(32, 1, M) * (T ? 0.61 : 0.87)
        h > e.w && e.set(position.x, position.z, M, h)
      }
      if ((Ne(s, position), !d && !position.cancelled && l.draw(position, f), position.age < 0.32)) {
        let M = power * Math.exp(-position.age * 17)
        ;(f.flare(point, 1.83, 0.84, Ge, M * 1.46),
          f.flare(point, 0.73, 0.56, Xe, M * 3.6),
          f.flare(point, 1.4, 1.4, Ze, M * 1.3, L.star))
      }
    }
    ;(r?.(f, w, d, x, l), s.end(), l.end())
  }
  function p() {
    for (let f of a) f.field = null
    ;((o = 0), e && (e.w = 0), s.begin(), s.end(), l.begin(), l.end())
  }
  function u(/** @type {Forge.Hazard} */ f) {
    return f.volcanic && f.fired && f.type !== 'wave'
  }
  function g() {
    ;(s.dispose(), l.dispose())
  }
  function m(/** @type {()=>void} */ f) {
    withWarmupVisibility([s.mesh, ...l.meshes], f)
  }
  return {
    trigger: c,
    draw: i,
    clear: p,
    replaces: u,
    dispose: g,
    prepare: m,
    trailBrush: L.molten,
  }
}
/** @type {("leftShoulder"|"rightShoulder"|"head")[]} */ var en = ['leftShoulder', 'rightShoulder', 'head'],
  /** @type {Fx.RGB} */ nn = [1, 0.88, 0.74]
function on(/** @type {Forge.Flash} */ t, /** @type {Forge.MountedBoss} */ n, /** @type {Forge.Hit} */ { actor, impact, kind, y: l }) {
  let { point, normal, axis, across } = t,
    { hips, chest } = n,
    angle = actor.displayYaw ?? actor.yaw,
    sine = Math.sin(angle),
    cosine = Math.cos(angle),
    { travel, overhead, side } = impact,
    x = travel ? travel.y < -0.65 : overhead,
    tip = actor.tip,
    b = kind !== 'bolt' && tip && chest.distanceToSquared(tip) < 1.8,
    S = b ? 0.5 * (/** @type {THREE.Vector3} */ (tip).y + l) : l,
    F = chest.distanceTo(hips),
    fraction = clamp(0.7 + (0.3 * (S - hips.y)) / Math.max(0.2, F) + (x ? 0.25 : 0), 0.6, 1)
  ;(point.lerpVectors(hips, chest, fraction),
    normal.set(actor.x - point.x, 0, actor.z - point.z),
    normal.lengthSq() < 0.01 && normal.set(-sine, 0, -cosine),
    normal.normalize(),
    x && normal.setY(0.45).normalize(),
    b && point.addScaledVector(axis.subVectors(/** @type {THREE.Vector3} */ (tip), point).projectOnPlane(normal), 0.1))
  let M = F * (0.41 + 0.26 * fraction),
    h
  for (let z of en) {
    let V = n[z]
    if (!V) continue
    axis.subVectors(V, point)
    let k = axis.dot(normal),
      P = (0.53 * F) ** 2 - (axis.lengthSq() - k * k)
    if (P <= 0) continue
    let _ = k + Math.sqrt(P)
    _ > M && ((M = _), (h = V))
  }
  ;(point.addScaledVector(normal, M + 0.025),
    h && normal.lerp(across.subVectors(point, h).normalize(), 0.65).normalize(),
    travel && (axis.set(cosine * travel.x + sine * travel.z, travel.y, cosine * travel.z - sine * travel.x), axis.addScaledVector(normal, -axis.dot(normal))),
    (!travel || axis.lengthSq() < 0.01) && (axis.set(normal.z * side, x ? -1 : 0.25, -normal.x * side), axis.addScaledVector(normal, -axis.dot(normal))),
    axis.normalize(),
    across.crossVectors(normal, axis))
}
function me(/** @type {Forge.MountedWarden} */ t) {
  let n = Array.from(
      {
        length: 8,
      },
      () => /** @type {Forge.Flash} */ ({
        point: H(),
        normal: H(),
        axis: H(),
        across: H(),
        start: -1 / 0,
      }),
    ),
    e = H(),
    r = H(),
    s = H(),
    l = 0
  function a(/** @type {Fx.Impact} */ i, /** @type {number} */ p, /** @type {THREE.PointLight} */ u, /** @type {boolean} */ g) {
    let { actor, impact } = i
    if (!impact || !(/** @type {number} */ (i.damage ?? i.impactPower) > 0) || !actor || (actor !== t.hero && !isPrimaryEcho(actor))) return !1
    let { boss } = /** @type {Forge.MountedWarden & {boss:Forge.MountedBoss}} */ (t)
    if (!boss?.chest || !boss.hips) return !1
    let v = n[l++ % n.length]
    ;(on(v, boss, /** @type {Forge.Hit} */ (i)), (v.start = p), (v.seed = l * 137), (v.weight = impact.weight), (v.authored = !!impact.travel))
    let intensity = 2 + 10 * v.weight ** 2
    return (
      !g &&
        !v.authored &&
        intensity > u.intensity &&
        (u.position.copy(v.point).addScaledVector(v.normal, 0.24),
        u.color.setRGB(1, 0.44, 0.12),
        (u.intensity = intensity)),
      v.point
    )
  }
  function o(/** @type {Forge.Brush} */ i, /** @type {number} */ p, /** @type {boolean} */ u) {
    for (let g of n) {
      let m = p - g.start
      if (m < 0 || m >= 0.4) continue
      let { axis, across, normal, point, weight, authored } = g
      if (!authored && m < 0.104) {
        let M = 0.13 + weight * 0.26,
          h = I(0.104, 0, m) * (u ? 0.44 : 1.2 + weight)
        i.flare(point, M, M, It, h, u ? L.flare : L.star)
      }
      if (u) continue
      let b = Math.round((7 + weight * 17) * (authored ? 0.5 : 1)),
        S = m + 0.012,
        F = 1 + 6 * S,
        T = S / F
      for (let index = 0; index < b; index++) {
        let h = g.seed + index * 5,
          z = m / (0.15 + 0.25 * A(h))
        if (z >= 1) continue
        let V = index % 3 === 0,
          k = (8 + weight * 9) * (0.72 + 0.7 * A(h + 1)) * (V ? 1.37 : 1),
          P = index % 4 ? 1 : -0.56
        if (
          (s
            .copy(axis)
            .multiplyScalar(P)
            .addScaledVector(across, 1.7 * (A(h + 2) - 0.5))
            .addScaledVector(normal, 0.36 + A(h + 3))
            .setLength(k),
          e.copy(point).addScaledVector(s, T),
          (e.y -= 7 * S * S),
          e.y < 0.03)
        )
          continue
        let _ = Math.min(S, 0.019 + 0.027 * A(h + 4))
        ;(r.copy(e).addScaledVector(s, -_ / (F * F)), (r.y += 14 * S * _))
        let j = (2.1 + weight) * (1 - z) ** 2,
          O = (0.013 + 0.009 * weight) * (V ? 1.32 : 1),
          C = z < 0.36 ? nn : z < 0.63 ? et : lt
        ;(i.line(e, r, O, C, j, L.beam), V && i.flare(e, O * 1.6, O * 1.6, C, j))
      }
    }
  }
  function c() {
    l = 0
    for (let i of n) i.start = -1 / 0
  }
  return {
    trigger: a,
    draw: o,
    clear: c,
  }
}
var gt = 7,
  X = 7
function rn(/** @type {Forge.Fracture} */ t, /** @type {number} */ n, /** @type {number} */ e, /** @type {number} */ r, /** @type {number} */ s, /** @type {number} */ l) {
  let { paths } = t
  for (let index = 0; index < gt; index++) {
    let c = l + index * 71,
      angle = r + (Q * (index + 0.52 * A(c))) / gt,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      g = s * (0.69 + 0.4 * A(c + 1))
    for (let index2 = 0; index2 <= X; index2++) {
      let f = index2 / X,
        w = g * (0.095 + 0.905 * f),
        v = (0.5 - A(c + 2 + index2)) * Math.min(0.42, 0.38 * w)
      paths[index * (X + 1) + index2].set(n + sine * w + cosine * v, 0.025, e + cosine * w - sine * v)
    }
  }
}
function sn(/** @type {Forge.Fracture} */ t, /** @type {number} */ n, /** @type {Forge.Brush} */ e, /** @type {ReturnType<typeof pe>} */ { basalt }, /** @type {THREE.Vector3} */ s) {
  let l = n * 6.5,
    a = I(0.64, 0.09, n)
  for (let index = 0; index < gt; index++) {
    let c = index * (X + 1)
    for (let index2 = 0; a && index2 < X; index2++) {
      let v = l * X - index2
      if (v <= 0) break
      let path = t.paths[c + index2],
        path2 = t.paths[c + index2 + 1]
      if (path2.x * path2.x + path2.z * path2.z > 158) break
      let y = 0.046 * (1 - index2 / X)
      ;(s.lerpVectors(path, path2, Math.min(v, 1)), e.line(path, s, y, v < 1.6 ? et : lt, a * 2.2, L.beam))
    }
    let i = t.seed + 23 * index,
      p = 3 + (i % 4),
      u = n - p / (6.5 * X)
    if (u <= 0) continue
    let path3 = t.paths[c + p]
    if (path3.x * path3.x + path3.z * path3.z > 154) continue
    let m = 0.13 + 0.16 * A(i),
      f = I(0, 0.065, u) * I(1.32, 0.36, u)
    f && basalt.shard(path3.x, m * (f - 0.83), path3.z, m, i, 0.066 * f, 0.87 * a)
  }
}
function he() {
  let t = () =>
      Array.from(
        {
          length: gt * (X + 1),
        },
        H,
      ),
    n = Array.from(
      {
        length: 4,
      },
      () => /** @type {Forge.Fracture} */ ({
        start: -1 / 0,
        paths: t(),
      }),
    ),
    e = Array.from(
      {
        length: 40,
      },
      () => /** @type {Forge.Dust} */ ({
        start: -1 / 0,
      }),
    ),
    r = H(),
    s = 0,
    l = 0,
    a = 0,
    o = -1 / 0
  function c(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {Forge.Volcanic} */ w, /** @type {number} */ v) {
    let d = n[s++ % n.length]
    ;((d.seed = w.id * 413), (d.start = v), rn(d, position.x, position.z, w.yaw, Math.min(4.2, w.radius * 1.19), d.seed))
  }
  function i(/** @type {number} */ f, /** @type {number} */ w, /** @type {number} */ v, /** @type {number} */ d, /** @type {number} */ x, /** @type {number} */ y) {
    let position = e[l++ % e.length]
    ;((position.x = f), (position.z = w), (position.dx = v), (position.dz = d), (position.start = y), (position.size = x), (position.seed = A(l * 73)))
  }
  function p(/** @type {Forge.Trail|undefined} */ f, /** @type {number} */ w, /** @type {Forge.Brush} */ v) {
    if (!f || f.sweep < 0.06 || f.size < 2) return
    let d = f.get(0)
    for (let index = 1; index < f.size; index++) {
      let y = f.get(index - 1),
        b = f.get(index),
        S = d.time - b.time,
        F = y.time - b.time
      if (S > 0.085) break
      if (F < 0.001) continue
      let T = y.tip.x - b.tip.x,
        M = y.tip.z - b.tip.z,
        magnitude = Math.hypot(T, M),
        z = magnitude / Math.max(F, 1 / 60)
      if (z > 85 || z < 4) continue
      let V = f.sweep * I(4, 16, z),
        k = V * I(0.085, 0, S)
      v.line(y.tip, b.tip, 0.044, et, k * 2, L.beam)
      let P = I(2.15, 0.37, y.tip.y)
      if (S <= 0.04 && P * V > 0.07 && y.time - o > 0.022) {
        let _ = (0.54 + 0.84 * V) / magnitude
        ;(i(y.tip.x, y.tip.z, T * _, M * _, 0.46 + 0.87 * V * P, w), (o = y.time))
      }
    }
  }
  function u(/** @type {IdleTypes.PlanarPoint|undefined} */ position, /** @type {number} */ w, /** @type {number} */ v) {
    if (position)
      for (let index = 0; index < 7; index++) {
        let angle = (Q * index) / 7
        i(position.x, position.z, Math.sin(angle) * w, Math.cos(angle) * w, w, v)
      }
  }
  function g(/** @type {Forge.MountedWarden} */ f, /** @type {Forge.Brush} */ w, /** @type {number} */ v, /** @type {Forge.Trail|undefined} */ d, /** @type {ReturnType<typeof pe>} */ x) {
    for (let S of n) {
      let F = v - S.start
      F >= 0 && F < 1.48 && sn(S, F, w, x, r)
    }
    let { boss, foe } = /** @type {Forge.MountedWarden & {boss:Forge.MountedBoss}} */ (f)
    if (f.result === '胜利') {
      let S = dt(foe)
      ;(S >= Xt && a === 0 && (u(boss.rightKnee, 0.69, v), (a = 1)),
        S >= Zt && a === 1 && (u(boss.leftKnee, 0.56, v), u(boss.chest, 1.21, v), (a = 2)))
    } else p(d, v, w)
    for (let position of e) {
      let F = v - position.start
      if (F < 0 || F >= 0.74) continue
      let T = F / (0.43 + 0.31 * position.seed)
      if (T >= 1) continue
      let M = 1 - (1 - T) ** 3,
        h = position.x + position.dx * M,
        z = position.z + position.dz * M
      if (h * h + z * z > 157) continue
      let V = I(0, 0.095, T) * I(1, 0.19, T)
      x.plumes.put(
        h,
        0.014,
        z,
        position.seed,
        position.size * (0.31 + T),
        position.size * (0.32 + 0.69 * T),
        position.dx * 0.32,
        position.dz * 0.32,
        0,
        F,
        V * 0.78,
        0.15 * (1 - T),
      )
    }
  }
  function m() {
    ;((s = l = a = 0), (o = -1 / 0))
    for (let f of n) f.start = -1 / 0
    for (let f of e) f.start = -1 / 0
  }
  return {
    slam: c,
    draw: g,
    clear: m,
  }
}
function bo(/** @type {Forge.MountedWarden} */ t, /** @type {THREE.Object3D} */ n, /** @type {Forge.Noise} */ e, /** @type {THREE.Vector4} */ r) {
  let s = me(t),
    l = he(),
    a = de(n, e, r, (i, /** @type {number} */ p, u, g, m) => {
      ;(s.draw(i, p, u), u || l.draw(t, i, p, g, m))
    })
  function o(/** @type {Fx.Impact} */ i, /** @type {number} */ p, /** @type {THREE.PointLight} */ u, /** @type {boolean} */ g) {
    let cinder = i.cinder
    if (!cinder) return !1
    let f = Gt(cinder)
    if (f === 'body' || f === 'boot') return !0
    if (cinder.type === 'strike') {
      if (t.events.some((event) => event.actor === t.hero && event.kind === 'parry')) return !0
      let tip = i.actor?.tip
      ;(tip &&
        tip.y < 1.35 &&
        tip.x ** 2 + tip.z ** 2 < 160 &&
        (i = {
          ...i,
          x: tip.x,
          z: tip.z,
        }),
        g || l.slam(i, /** @type {Forge.Volcanic} */ (cinder), p))
    }
    return a.trigger(i, p, u, g)
  }
  function c() {
    ;(l.clear(), s.clear(), a.clear())
  }
  return {
    ...a,
    contact: s.trigger,
    trigger: o,
    clear: c,
  }
}
export { de as a, Gt as b, dt as c, Xt as d, Zt as e, Bn as f, bo as g }
