// 受击姿态必须与当前骨架的关节数及步长匹配。切换预览时可取消不再需要的动作加载。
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
async function loadImpactClips(rig, loader) {
  let [catalog, buffer] = await W('solo-impacts', loader)
  if (catalog.count !== rig.count || catalog.stride !== rig.stride) throw new Error('Impact rig mismatch')
  let impacts = decodeClips(catalog, buffer)
  return K({
    load(o) {
      let impact = impacts[L(o)]
      if (!impact) throw new Error('Missing impact pose ' + o)
      return impact
    },
  })
}
async function Y(t, i) {
  let [{ hero }, e] = await Promise.all([readJson('cast/index', i), readBinary('cast/hero.poses', i)])
  if (hero.count !== t.count || hero.stride !== t.stride) throw new Error('Motion rig mismatch')
  let float32Array = new Float32Array(e)
  for (let o of Object.values(hero.clips)) {
    if (o.offset + (o.frames + 1) * hero.stride > float32Array.length) throw new Error('Incomplete hero poses')
    o.samples = float32Array
  }
  return hero.clips
}
function N(t, i) {
  let set = new Set(Object.keys(t.clips)),
    map = new Map(),
    n = 0,
    o
  function d(f) {
    for (let [l, u] of map) f(u, l) && (map.delete(l), u.controller.abort())
  }
  function g(f) {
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
  async function P(f, l, u, k) {
    if (!u()) return !1
    let x = ++n,
      map2 = new Map()
    o || map2.set('solo-impacts', (a) => loadImpactClips(t, a))
    function c(a, p) {
      map2.set(p.file, async (m) => (await H(t, a, p, m, i?.get(p.file))).poses)
    }
    let map3 = new Map([[f, l]])
    k && map3.set(k.id, k)
    for (let a of map3.keys()) {
      let clipOverride = clipOverrides.get(a)
      clipOverride ? c(a, clipOverride) : (map2.set('hero', (m) => Y(t, m)), map2.set('techniques', (m) => D(t, m)))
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
      y.push(map.get(a).promise)
    }
    let S
    try {
      S = await Promise.all(y)
    } catch (a) {
      if (n !== x || !u()) return !1
      throw a
    }
    if (n !== x || !u()) return !1
    ;(o || (o = S.shift()), g(S))
    for (let a of map.values()) a.installed = !0
    return (map3.has(o.combo.weapon) && (t.clips.feedback_combo = o.combo), !0)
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
async function Z() {
  let [t, i] = await Promise.all([readJson('cast/idles'), readBinary('cast/idles.poses')]),
    float32Array = new Float32Array(i)
  for (let clip of Object.values(t.hero.clips)) {
    if (clip.gripOffset == null) continue
    let n = clip.gripOffset + (clip.frames + 1) * clip.gripStride
    clip.grips = float32Array.subarray(clip.gripOffset, n)
  }
  return [t, i]
}
function $(t, i, s) {
  let clipOverride = clipOverrides.get(t)
  if (!(!clipOverride?.standalone || i?.clips[clipOverride.idle].samples)) return readBinary('cast/stances/' + t + '.poses', s)
}
function ee(t, i, s) {
  let clip = t.clips[i],
    n = (clip.frames + 1) * t.stride,
    o = (clip.frames + 1) * (clip.gripStride ?? 0)
  if (s.byteLength !== (n + o) * 4) throw new Error('Incomplete stance ' + i)
  ;((clip.samples = new Float32Array(s, 0, n)), o && (clip.grips = new Float32Array(s, n * 4, o)))
}
async function te(t, i, s, e) {
  let set = new Set()
  t.traverseVisible(({ material }) => {
    if (!(!material || material.userData?.kind)) for (let d of [material.map, material.normalMap]) d && !s.has(d) && set.add(d)
  })
  for (let o of set) {
    if ((await nextFrame(e), e?.aborted)) return
    ;(i.initTexture(o), s.add(o))
  }
}
function ke(t, i, s, e) {
  let n = e?.createStageCast ?? J,
    weakSet = new WeakSet(),
    map = new Map(),
    g,
    b,
    h,
    P,
    f,
    l,
    u
  function k() {
    ;(b?.clear(), map.clear(), h?.dispose(), P?.dispose(), (g = b = h = P = f = l = u = void 0))
  }
  async function x(weapon2, c) {
    if (c?.aborted) return
    ;(b?.clear(), (u ??= I()), u.outfit.clear(), (g ??= new B(void 0, u.cast)))
    let idle = V.weapons.get(weapon2).idle,
      y = weapon2 === 'hammer' && clipOverrides.get(weapon2).file,
      [S, a, p, m] = await Promise.allSettled([
        h ?? n(t, g, Z()),
        G(weapon2, u, c)(i),
        $(weapon2, g.hero, c),
        y && !map.has(y) ? readJson('motions/' + y, c) : null,
      ])
    ;((h = S.value), h && (b ??= N(g.hero, map)))
    let M = a.value
    if (c?.aborted || !h || !M || p.status === 'rejected' || m.status === 'rejected') {
      if ((M?.dispose(), !c?.aborted)) throw S.reason ?? a.reason ?? p.reason ?? m.reason
      return
    }
    let O = P
    ;((P = M), (f = l = void 0))
    try {
      let actor2 = createActor(0, 'hero', 0, 0, Q[weapon2])
      ;((actor2.weapon = weapon2),
        (actor2.clip = idle),
        p.value && ee(g.hero, actor2.clip, p.value),
        m.value && ((g.hero.clips[idle].previewProp = _(m.value.hammerModel)), map.set(y, m.value)),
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
    async loadSkills(r, c, w, y) {
      return l !== r ? !1 : b.load(r, c, w, y)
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
    motion(r) {
      return g.hero.clips[r]
    },
    get actor() {
      return f
    },
    get weapon() {
      return l
    },
    get angle() {
      return Q[l]
    },
    perform(r, c) {
      h.update(f, c, r)
    },
    pose(yaw, c, w, y = 0) {
      if (w) return h.update(w, c)
      ;((f.x = y), (f.yaw = yaw), (f.time += c), h.update(f, c))
    },
    dispose: k,
  }
}
export { ee as a, ke as b }
