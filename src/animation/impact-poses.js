// 受击姿态必须与当前骨架的关节数及步长匹配。切换预览时可取消不再需要的动作加载。
/** @import * as LibraryTypes from './library.ts' */
/** @import * as LoadoutTypes from '../core/loadout.ts' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
/** @import * as THREE from 'three' */
import { b as K } from '../skills/guard.js'
import { a as I, c as B, e as G } from '../characters/wardrobe.js'
import { d as W, e as D, f as H } from './motion-rig.js'
import { c as J } from './skeleton.js'
import { a as _, i as z } from './moves.js'
import { clipOverrides, decodeClips } from './clips.js'
import { d as V } from './locomotion.js'
import { nextFrame } from '../core/next-frame.ts'
import { M as L } from '../effects/brush-strokes.js'
import { createActor } from './idle.ts'
import { readJson, readBinary } from '../core/assets.ts'
async function loadImpactClips(/** @type {LibraryTypes.RigInfo} */ rig, /** @type {AbortSignal} */ loader) {
  let [catalog, buffer] = await W('solo-impacts', loader)
  if (catalog.count !== rig.count || catalog.stride !== rig.stride) throw new Error('Impact rig mismatch')
  let impacts = decodeClips(catalog, buffer)
  return K({
    load(/** @type {string} */ o) {
      let impact = impacts[L(o)]
      if (!impact) throw new Error('Missing impact pose ' + o)
      return impact
    },
  })
}
async function Y(/** @type {LibraryTypes.RigInfo} */ t, /** @type {AbortSignal} */ i) {
  let [{ hero }, e] = await Promise.all([/** @type {Promise<LibraryTypes.Index>} */ (readJson('cast/index', i)), readBinary('cast/hero.poses', i)])
  if (hero.count !== t.count || hero.stride !== t.stride) throw new Error('Motion rig mismatch')
  let float32Array = new Float32Array(e)
  for (let o of Object.values(hero.clips)) {
    if (o.offset + (o.frames + 1) * hero.stride > float32Array.length) throw new Error('Incomplete hero poses')
    o.samples = float32Array
  }
  return hero.clips
}
function N(/** @type {LibraryTypes.Hero} */ t, /** @type {Map<string,LibraryTypes.Pack>} */ i) {
  let set = new Set(Object.keys(t.clips)),
    map = /** @type {Map<string, LibraryTypes.PendingClips>} */ (new Map()),
    n = 0,
    /** @type {LibraryTypes.Reactions | undefined} */ o
  function d(/** @type {(row:LibraryTypes.PendingClips, name:string) => boolean} */ f) {
    for (let [l, u] of map) f(u, l) && (map.delete(l), u.controller.abort())
  }
  function g(/** @type {Record<string,LibraryTypes.Clip>[]} */ f) {
    for (let l of Object.keys(t.clips)) set.has(l) || delete t.clips[l]
    for (let l of f) for (let [u, k] of Object.entries(l)) set.has(u) || (t.clips[u] = k)
  }
  function b() {
    let f = ++n
    queueMicrotask(() => {
      f === n && d((l) => !l.installed)
    })
  }
  function h() {
    ;(n++, d(() => !0), g([]))
  }
  async function P(/** @type {LoadoutTypes.Weapon} */ f, /** @type {LibraryTypes.Preview} */ l, /** @type {() => boolean} */ u, /** @type {LibraryTypes.Preview | undefined} */ k) {
    if (!u()) return !1
    let x = ++n,
      map2 = /** @type {Map<string, (signal: AbortSignal) => Promise<Record<string, LibraryTypes.Clip>>>} */ (new Map())
    o || map2.set('solo-impacts', (/** @type {AbortSignal} */ a) => loadImpactClips(t, a))
    function c(/** @type {LoadoutTypes.Weapon} */ a, /** @type {BoundariesTypes.ClipOverride} */ p) {
      map2.set(p.file, async (/** @type {AbortSignal} */ m) => (await H(t, a, p, m, i?.get(p.file))).poses)
    }
    let map3 = new Map([[f, l]])
    k && map3.set(k.id, k)
    for (let a of map3.keys()) {
      let clipOverride = clipOverrides.get(a)
      clipOverride ? c(a, clipOverride) : (map2.set('hero', (/** @type {AbortSignal} */ m) => Y(t, m)), map2.set('techniques', (/** @type {AbortSignal} */ m) => D(t, m)))
    }
    for (let [a, p] of z(map3, {
      paired: !!k,
    }))
      c(a, p)
    d((a, p) => !map2.has(p))
    let y = []
    for (let [a, p] of map2) {
      if (!map.has(a)) {
        let abortController = new AbortController(),
          promise = p(abortController.signal).catch((O) => {
            throw (map.get(a)?.controller === abortController && map.delete(a), O)
          })
        map.set(a, {
          promise,
          controller: abortController,
          installed: !1,
        })
      }
      y.push(/** @type {LibraryTypes.PendingClips} */ (map.get(a)).promise)
    }
    let S
    try {
      S = await Promise.all(y)
    } catch (a) {
      if (n !== x || !u()) return !1
      throw a
    }
    if (n !== x || !u()) return !1
    ;(o || (o = /** @type {LibraryTypes.Reactions} */ (S.shift())), g(S))
    for (let a of map.values()) a.installed = !0
    return (/** @type {ReadonlyMap<string,LibraryTypes.Preview>} */ (map3).has(o.combo.weapon) && (t.clips.feedback_combo = o.combo), !0)
  }
  return {
    load: P,
    cancel: b,
    clear: h,
    get responses() {
      return o
    },
  }
}
var Q = {
  nodachi: 0.34,
  'sword-shield': 0.34,
  bow: -0.16,
  'dual-swords': 0.65,
  gunner: -0.1,
  'gun-sword': -0.06,
  fists: 0.35,
  scythe: -0.21,
  staff: 0.24,
  greatsword: 0.113,
  spear: 0.28,
  hammer: -0.24,
}
/** @returns {LibraryTypes.CastRequest} */
async function Z() {
  let [t, i] = await Promise.all([/** @type {Promise<LibraryTypes.Index>} */ (readJson('cast/idles')), readBinary('cast/idles.poses')]),
    float32Array = new Float32Array(i)
  for (let clip of Object.values(t.hero.clips)) {
    if (clip.gripOffset == null) continue
    let n = clip.gripOffset + (clip.frames + 1) * /** @type {number} */ (clip.gripStride)
    clip.grips = float32Array.subarray(clip.gripOffset, n)
  }
  return [t, i]
}
function $(/** @type {LoadoutTypes.Weapon} */ t, /** @type {LibraryTypes.Hero | undefined} */ i, /** @type {AbortSignal} */ s) {
  let clipOverride = clipOverrides.get(t)
  if (!(!clipOverride?.standalone || i?.clips[/** @type {string} */ (clipOverride.idle)].samples)) return readBinary('cast/stances/' + t + '.poses', s)
}
function ee(/** @type {LibraryTypes.Hero} */ t, /** @type {string} */ i, /** @type {ArrayBuffer} */ s) {
  let clip = t.clips[i],
    n = (clip.frames + 1) * t.stride,
    o = (clip.frames + 1) * (clip.gripStride ?? 0)
  if (s.byteLength !== (n + o) * 4) throw new Error('Incomplete stance ' + i)
  ;((clip.samples = new Float32Array(s, 0, n)), o && (clip.grips = new Float32Array(s, n * 4, o)))
}
async function te(/** @type {THREE.Scene} */ t, /** @type {BoundariesTypes.BackendRenderer} */ i, /** @type {WeakSet<THREE.Texture>} */ s, /** @type {AbortSignal} */ e) {
  let set = /** @type {Set<THREE.Texture>} */ (new Set())
  t.traverseVisible((/** @type {import('./motions.ts').TextureSource} */ { material }) => {
    if (!(!material || material.userData?.kind)) for (let d of [material.map, material.normalMap]) d && !s.has(d) && set.add(d)
  })
  for (let o of set) {
    if ((await nextFrame(e), e?.aborted)) return
    ;(i.initTexture(o), s.add(o))
  }
}
function ke(/** @type {THREE.Scene} */ t, /** @type {BoundariesTypes.BackendRenderer} */ i, /** @type {THREE.PerspectiveCamera} */ s, /** @type {{createStageCast?: import('../characters/preview.ts').Backend['createStageCast']} | undefined} */ e) {
  let n = e?.createStageCast ?? J,
    weakSet = new WeakSet(),
    map = /** @type {Map<string, LibraryTypes.Pack>} */ (new Map()),
    /** @type {LibraryTypes.Wardrobe | undefined} */ g,
    /** @type {ReturnType<typeof N> | undefined} */ b,
    /** @type {Awaited<ReturnType<typeof J>> | undefined} */ h,
    /** @type {LibraryTypes.Outfit | undefined} */ P,
    /** @type {LibraryTypes.Actor | undefined} */ f,
    /** @type {LoadoutTypes.Weapon | undefined} */ l,
    /** @type {ReturnType<typeof I> | undefined} */ u
  function k() {
    ;(b?.clear(), map.clear(), h?.dispose(), P?.dispose(), (g = b = h = P = f = l = u = void 0))
  }
  async function x(/** @type {LoadoutTypes.Weapon} */ weapon2, /** @type {AbortSignal} */ c) {
    if (c?.aborted) return
    ;(b?.clear(), (u ??= I()), u.outfit.clear(), (g ??= new B(void 0, u.cast)))
    let idle = /** @type {BoundariesTypes.WeaponPlan} */ (V.weapons.get(weapon2)).idle,
      y = weapon2 === 'hammer' && /** @type {BoundariesTypes.ClipOverride} */ (clipOverrides.get(weapon2)).file,
      [S, a, p, m] = /** @type {[import('./motions.ts').Settled<Awaited<ReturnType<typeof J>>>,import('./motions.ts').Settled<LibraryTypes.Outfit|undefined>,import('./motions.ts').Settled<ArrayBuffer|undefined>,import('./motions.ts').Settled<LibraryTypes.Catalog|null>]} */ (await Promise.allSettled([
        h ?? n(t, g, Z()),
        G(weapon2, u, c)(i),
        $(weapon2, g.hero, c),
        y && !map.has(y) ? /** @type {Promise<LibraryTypes.Catalog>} */ (readJson('motions/' + y, c)) : null,
      ]))
    ;((h = S.value), h && (b ??= N(/** @type {LibraryTypes.Hero} */ (g.hero), map)))
    let M = a.value
    if (c?.aborted || !h || !M || p.status === 'rejected' || m.status === 'rejected') {
      if ((M?.dispose(), !c?.aborted)) throw S.reason ?? a.reason ?? p.reason ?? m.reason
      return
    }
    let O = P
    ;((P = M), (f = l = void 0))
    try {
      let /** @type {LibraryTypes.Actor} */ actor2 = createActor(0, 'hero', 0, 0, Q[weapon2])
      ;((actor2.weapon = weapon2),
        (actor2.clip = idle),
        p.value && ee(/** @type {LibraryTypes.Hero} */ (g.hero), actor2.clip, p.value),
        m.value && ((/** @type {LibraryTypes.Hero} */ (g.hero).clips[idle].previewProp = _(m.value.hammerModel)), map.set(/** @type {string} */ (y), m.value)),
        h.wear(P, weapon2),
        h.update(actor2, 0))
      let R = await Promise.allSettled([i.compileAsync(t, s), te(t, i, weakSet, c)])
      if (c?.aborted) return
      let q = R.find((U) => U.status === 'rejected')
      if (q) throw q.reason
      ;((f = actor2), (l = weapon2))
    } catch (v) {
      throw (k(), v)
    } finally {
      O?.dispose()
    }
  }
  return {
    prepare: x,
    async loadSkills(/** @type {LoadoutTypes.Weapon} */ r, /** @type {LibraryTypes.Preview} */ c, /** @type {() => boolean} */ w, /** @type {LibraryTypes.Preview | undefined} */ y) {
      return l !== r ? !1 : /** @type {ReturnType<typeof N>} */ (b).load(r, c, w, y)
    },
    cancelSkills() {
      b?.cancel()
    },
    get assets() {
      return u
    },
    get responses() {
      return b?.responses
    },
    motion(/** @type {string} */ r) {
      return /** @type {LibraryTypes.Hero} */ (/** @type {LibraryTypes.Wardrobe} */ (g).hero).clips[r]
    },
    get actor() {
      return f
    },
    get weapon() {
      return l
    },
    get angle() {
      return Q[/** @type {LoadoutTypes.Weapon} */ (l)]
    },
    perform(/** @type {LibraryTypes.Actor[]} */ r, /** @type {number} */ c) {
      /** @type {Awaited<ReturnType<typeof J>>} */ (h).update(/** @type {LibraryTypes.Actor} */ (f), c, r)
    },
    pose(/** @type {number} */ yaw, /** @type {number} */ c, /** @type {LibraryTypes.Actor | undefined} */ w, y = 0) {
      if (w) return /** @type {Awaited<ReturnType<typeof J>>} */ (h).update(w, c)
      ;((/** @type {LibraryTypes.Actor} */ (f).x = y), (/** @type {LibraryTypes.Actor} */ (f).yaw = yaw), (/** @type {LibraryTypes.Actor} */ (f).time += c), /** @type {Awaited<ReturnType<typeof J>>} */ (h).update(/** @type {LibraryTypes.Actor} */ (f), c))
    },
    dispose: k,
  }
}
export { ee as a, ke as b }
