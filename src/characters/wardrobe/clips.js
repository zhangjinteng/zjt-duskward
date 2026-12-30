// 动作混合、骨架加载与片段缓存。
/** @import * as THREE from 'three' */
/** @import * as ContractsTypes from './contracts.ts' */
import { b as Sn, c as An } from '../../animation/motion-rig.js'
import { Bb as un, Fc as R, Hc as Quaternion, He as xn, Ic as Vector3, Yc as Box3, yb as fn } from '../../vendor/three-webgl.js'
import { Hn } from './materials.js'
import { createClothUpdate } from './cloth.js'

var Ne = Object.freeze({
  sweep: 0.43,
  impact: 0.73,
  release: 0.66,
  stride: 0.93,
  recovery: 1.23,
  lifetime: 2.2,
})
var Ee = 0.223
/** @returns {'l'|'r'|undefined} */
function $n(/** @type {number} */ n, /** @type {number} */ o, /** @type {number} */ r) {
  let a = Math.floor(o * 2)
  if (r > 0.55 && a !== Math.floor(n * 2)) return a % 2 ? 'r' : 'l'
}
function $(/** @type {THREE.AnimationAction} */ n, /** @type {number} */ o) {
  ;((n.enabled = o > 0), n.setEffectiveWeight(o))
}
function ge(/** @type {readonly THREE.AnimationClip[]} */ n, /** @type {string} */ o) {
  let r = n.find((a) => a.name === o)
  if (!r?.tracks.length || !(r.duration > 0)) throw new Error('Missing movement clip ' + o)
  return r
}
/** @param {readonly THREE.AnimationClip[]} r */
function ar(/** @type {THREE.AnimationMixer} */ n, /** @type {THREE.AnimationAction} */ o, r, /** @type {string} */ a, /** @type {number} */ t) {
  let e = n.clipAction(ge(r, 'walk')),
    c = n.clipAction(ge(r, 'sprint')),
    i = ['wave', 'cheer', 'bow'].map((x) => n.clipAction(ge(r, x), void 0, un)),
    actions = [e, c, ...i]
  for (let x of [o, ...actions]) x.paused = !0
  let l = e.getClip().duration / 3,
    duration = c.getClip().duration,
    u = a === 'female',
    p = l * (u ? 2.56 : 2.39),
    h = t * (u ? 5.62 : 5.23),
    d = duration * (u ? 7.86 : 7.38),
    m = 0.78,
    g = 0
  function w() {
    ;((m = 0.78), (g = 0))
  }
  function y(/** @type {number} */ x, /** @type {Wardrobe.Travel} */ fighter, /** @type {number} */ M) {
    for (let _ of i) {
      let clip = _.getClip()
      fighter.action === clip.name
        ? ((_.time = Math.min(fighter.time, clip.duration)), $(_, Math.min(1, _.weight + x / 0.08)))
        : _.enabled && $(_, Math.max(0, _.weight - x / 0.11))
    }
    if (M === 0) {
      ;($(e, 0), $(o, 0), $(c, 0), w())
      return
    }
    let v = fighter.action === 'run' && fighter.speed > 0.1
    v && (g = R.damp(g, fighter.speed, 27, x))
    let k = 1 - R.smoothstep(g, 2.4, 5.4),
      z = R.smoothstep(g, 6, 8.15),
      P = 1 - k - z,
      C = k * p + P * h + z * d,
      A = m
    v && (m += Math.min(0.45, (x * fighter.speed) / C))
    let S = $n(A, m, M)
    return (
      (m %= 3),
      (e.time = (m * l + 0.323) % e.getClip().duration),
      (o.time = (m * t + Ee) % o.getClip().duration),
      (c.time = (m * duration + 0.215) % duration),
      $(e, M * k),
      $(o, M * P),
      $(c, M * z),
      S
    )
  }
  return {
    actions,
    reset: w,
    update: y,
  }
}
/** @param {readonly THREE.AnimationClip[]} r @param {readonly THREE.AnimationClip[] | undefined} t */
function to(/** @type {THREE.AnimationMixer} */ n, /** @type {THREE.AnimationAction} */ o, r, /** @type {string} */ a, t) {
  let e = ['run', 'jump', 'dash', 'double', 'tide'].map((b) => n.clipAction(ge(r, b))),
    [c, i, s, l, f] = e,
    u = c.getClip().duration / 3,
    p = t && ar(n, c, t, a, u)
  p && e.push(...p.actions)
  let h = a === 'female' ? 5.62 : 5.16
  for (let b of [i, s, l, f]) (b.setLoop(fn, 1), (b.clampWhenFinished = !0), (b.paused = !0))
  for (let b of e) ($(b, 0), b.play())
  let d = 0,
    m = 0,
    g = 0,
    w = 0
  function y() {
    ;(p?.reset(), (d = m = g = w = 0), $(o, 1))
    for (let b of e) ($(b, 0), (b.time = 0))
    n.update(0)
  }
  function x(/** @type {number} */ b, /** @type {Wardrobe.Travel} */ fighter) {
    let v = fighter.action === 'dash',
      k = fighter.action === 'jump' || fighter.action === 'double',
      fraction = R.clamp(fighter.speed / h, 0, 1.25),
      P = fighter.action === 'run' ? Math.min(1, p ? fighter.speed / 1.35 : fraction * 1.8) : 0
    ;((d = R.damp(d, P, 27, b)),
      Math.abs(d - P) < 0.001 && (d = P),
      (c.timeScale = Math.max(0.45, fraction)),
      v
        ? ((g = Math.min(1, g + b / 0.042)), (s.time = Math.min(fighter.time, s.getClip().duration)))
        : (g = Math.max(0, g - b / 0.09)),
      k
        ? ((m = Math.min(1, m + b / 0.08)), (i.time = 0.08 + 0.64 * /** @type {number} */ (fighter.flightProgress)))
        : m > 0 && ((i.time = Math.min(i.getClip().duration, i.time + b)), (m = Math.max(0, m - b / 0.12))))
    let time = fighter.doubleTime ?? -1,
      A = R.smoothstep(time, 0, 0.07) * (1 - R.smoothstep(time, 0.54, 0.7))
    ;(A > 0 && (l.time = time),
      fighter.casting
        ? ((f.time = Math.min(/** @type {number} */ (fighter.tideTime), f.getClip().duration)),
          (w = R.smoothstep(f.time, 0, 0.095) * (1 - R.smoothstep(f.time, Ne.stride, Ne.recovery))))
        : (w = Math.max(0, w - b / 0.06)))
    let S = (1 - A) * (1 - g) * (1 - w),
      _ = S * (1 - m)
    ;($(f, w), $(l, (1 - w) * A), $(s, (1 - w) * (1 - A) * g), $(i, S * m), $(o, _ * (1 - d)))
    let F = _ * d
    if (p) return p.update(b, fighter, F)
    if (($(c, F), fighter.action !== 'run' || fighter.speed <= 0.1)) return
    let I = c.time + b * c.timeScale
    return $n((c.time - Ee) / u, (I - Ee) / u, F)
  }
  return {
    reset: y,
    update: x,
    dashDuration: s.getClip().duration,
  }
}
var De = new Sn(),
  /** @type {Map<string, Promise<THREE.AnimationClip[]>>} */ map2 = new Map(),
  vector32 = new Vector3(0, 0, 1),
  quaternion2 = new Quaternion()
function eo(/** @type {string} */ n) {
  if (!map2.has(n)) {
    let o = De.loadAsync('/wardrobe/rigs/' + n + '.glb')
      .then(({ animations }) => animations)
      .catch((r) => {
        throw (map2.delete(n), r)
      })
    map2.set(n, o)
  }
  return /** @type {Promise<THREE.AnimationClip[]>} */ (map2.get(n))
}
/** @param {ReadonlySet<string>} o */
function no(/** @type {THREE.Object3D} */ n, o) {
  let /** @type {Wardrobe.HairJoint[]} */ r = [],
    /** @type {Map<THREE.Object3D | null, number>} */ map = new Map()
  return (
    n.traverse((node) => {
      if (!/** @type {Partial<THREE.Bone>} */ (node).isBone || o.has(node.name) || !/hair|ponytail|braid|bangs|bun/i.test(node.name)) return
      let e = (map.get(node.parent) ?? 0) + 1
      map.set(node, e)
      let c = node.getWorldQuaternion(new Quaternion()).invert(),
        axis = vector32.clone().applyQuaternion(c),
        back = new Vector3(1, 0, 0).applyQuaternion(c),
        l = node.name.endsWith('_l') ? 1 : -1,
        gain = 0.027 / Math.sqrt(e)
      r.push({
        node,
        axis,
        back,
        gain,
        rest: node.quaternion.clone(),
        phase: -e * 0.43 + l * 0.17,
      })
    }),
    r
  )
}
function cr(/** @type {THREE.Object3D} */ n, /** @type {THREE.AnimationClip} */ o, /** @type {ContractsTypes.Appearance} */ r) {
  let a = new xn(n),
    t = a.clipAction(o).play()
  ;(a.update(0), n.updateMatrixWorld(!0))
  let set = new Set(o.tracks.map((track) => track.name.split('.')[0])),
    c = no(n, set),
    i = createClothUpdate(n, set, r),
    /** @type {Array<{weights: number[]; index:number}>} */ s = []
  n.traverse(/** @param {THREE.Object3D & {morphTargetDictionary?: Record<string, number>; morphTargetInfluences?: number[]}} m */ (m) => {
    if (m.morphTargetDictionary)
      for (let [g, w] of Object.entries(m.morphTargetDictionary))
        /eyeBlink(Left|Right)$/i.test(g) &&
          s.push({
            weights: /** @type {number[]} */ (m.morphTargetInfluences),
            index: w,
          })
  })
  let l = 0,
    f = 0,
    u = 0,
    /** @type {ReturnType<typeof to> | undefined} */ p,
    h = 0
  /** @type {Wardrobe.ClothUpdate} */
  function d(m, g = 0, w) {
    if (
      (Number.isFinite(g) || (g = 0), i(m, g, w), !(m > 0) || !Number.isFinite(m) || (!s.length && !c.length))
    )
      return
    if (((h += m), s.length)) {
      let x = (h + 1.83) % 4.57,
        b = x < 0.072 ? R.smoothstep(x, 0, 0.072) : 1 - R.smoothstep(x, 0.072, 0.205)
      for (let M of s) M.weights[M.index] = b
    }
    ;((f += R.clamp(g, -0.3, 0.3) * 34),
      (f -= 100 * l * m),
      (f *= Math.exp(-12 * m)),
      (l = R.clamp(l + f * m, -1.4, 1.4)))
    let y = w ? Math.min(2.8, /** @type {number} */ (w.speed) * 0.22 + Math.abs(/** @type {number} */ (w.verticalSpeed)) * 0.07) : 0
    u = R.damp(u, y, 12, m)
    for (let { node, axis, back, gain, phase, rest } of c) {
      let P = 0.47 * Math.sin(h * 1.76 + phase) + 0.19 * Math.sin(h * 3.4 + phase)
      ;(quaternion2.setFromAxisAngle(axis, gain * (P + l)),
        node.quaternion.copy(rest).multiply(quaternion2),
        u > 0.001 && node.quaternion.multiply(quaternion2.setFromAxisAngle(back, gain * u)))
    }
  }
  return {
    updateDetails: d,
    async prepareMovement(/** @type {string} */ m, { travel = !1 } = {}) {
      if (!p) {
        let [w, y] = await Promise.all([eo('motion-' + m), travel ? eo('travel-' + m) : void 0])
        p = to(a, t, w, m.split('-')[0], y)
      }
      return p.dashDuration
    },
    resetMovement() {
      ;(p?.reset(), (l = f = u = 0))
    },
    setHair(/** @type {THREE.Object3D | undefined} */ m) {
      c = m ? no(m, set) : []
    },
    /** @param {number} m @param {Wardrobe.Travel} [w] */
    update(m, g = 0, w) {
      if (!(m > 0) || !Number.isFinite(m)) return
      let y = w && p?.update(m, w)
      return (a.update(m), d(m, g, w), y)
    },
    dispose() {
      ;(a.stopAllAction(), a.uncacheRoot(n))
    },
  }
}
function lr(/** @type {THREE.Object3D} */ n) {
  n.updateMatrixWorld(!0)
  let o = new Box3().setFromObject(n, !0),
    height = o.max.y - o.min.y
  if (!(height > 1.25 && height < 2.65)) throw new Error('Character scale')
  ;((n.position.y -= o.min.y), n.updateMatrixWorld(!0))
  let objectByName = n.getObjectByName('head'),
    eyeHeight = objectByName ? objectByName.getWorldPosition(new Vector3()).y + 0.04 : height * 0.91
  return {
    height,
    eyeHeight,
  }
}
/** @param {Wardrobe.SurfaceResources} r */
async function Oe(/** @type {string} */ n, /** @type {ContractsTypes.SurfacePreset} */ o, r) {
  let a = 'wardrobe/rigs/' + n,
    { scene, animations } = await (r.loadRig ? r.loadRig(a, De) : An(a, De, r.readRig)),
    /** @type {Set<THREE.Material>} */ set = new Set(),
    /** @type {Set<THREE.BufferGeometry | THREE.Skeleton>} */ set2 = new Set()
  scene.traverse(/** @param {Wardrobe.ModelNode} mesh */ (mesh) => {
    mesh.isMesh && (set.add(mesh.material), set2.add(mesh.geometry), mesh.skeleton && set2.add(mesh.skeleton))
  })
  let /** @type {ContractsTypes.SurfaceSet} */ surfaces
  function l() {
    ;(scene.removeFromParent(), surfaces?.dispose())
    for (let set2Item of set2) set2Item.dispose()
  }
  try {
    return (
      (surfaces = await Hn(scene, n, o, r)),
      {
        id: n,
        root: scene,
        animations,
        surfaces,
        dispose: l,
      }
    )
  } catch (f) {
    throw (l(), f)
  } finally {
    for (let f of set) f.dispose()
  }
}
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(appearance: Wardrobe.Appearance, resources: ReturnType<typeof import('./materials.js').de>) => Promise<Wardrobe.DressedRig>} */
async function ye(n, o) {
  let [r, a] = await Promise.allSettled([Oe(n.id, n.preset, o), n.hair ? Oe(n.hair, n.preset, o) : null]),
    t = /** @type {PromiseFulfilledResult<Awaited<ReturnType<typeof Oe>>>} */ (r).value,
    e = /** @type {PromiseFulfilledResult<Awaited<ReturnType<typeof Oe>> | null>} */ (a).value,
    /** @type {ReturnType<typeof cr>} */ c
  function i() {
    ;(c?.dispose(), e?.dispose(), t?.dispose())
  }
  try {
    let p = function () {
        ;(e && (/** @type {THREE.Object3D} */ (objectByName).add(e.root), e.root.updateWorldMatrix(!0, !0)), c.setHair(e?.root))
      },
      h = function (/** @type {ContractsTypes.Appearance} */ g) {
        ;(e?.surfaces.style(g), t.surfaces.style(g))
      }
    if (r.status === 'rejected') throw r.reason
    if (a.status === 'rejected') throw a.reason
    let { id: s, root } = t,
      objectByName = root.getObjectByName('head')
    if (!objectByName) throw new Error('Missing head joint on ' + s)
    c = cr(root, t.animations[0], n)
    let u = lr(root)
    ;(p(), h(n))
    let materials = n.materials
    async function m(/** @type {ContractsTypes.Appearance} */ g) {
      if (
        (materials !== g.materials && (await t.surfaces.refresh(g.preset), (materials = g.materials)),
        (e?.id ?? null) !== g.hair)
      ) {
        let w = g.hair ? await Oe(g.hair, g.preset, o) : null
        ;(e?.dispose(), (e = w), p())
      }
      h(g)
    }
    return {
      id: s,
      root,
      ...u,
      update: c.update,
      updateDetails: c.updateDetails,
      customize: m,
      dispose: i,
      prepareMovement: (g) => c.prepareMovement(s, g),
      resetMovement: c.resetMovement,
    }
  } catch (s) {
    throw (i(), s)
  }
}

export { ye }
