import { b as K } from '../skills/guard.js'
import { a as I, c as B, e as G } from '../characters/wardrobe.js'
import { d as W, e as D, f as H } from './motion-rig.js'
import { c as J } from './skeleton.js'
import { a as _, i as z } from './moves.js'
import { clipOverrides, decodeClips } from './clips.js'
import { d as V } from './locomotion.js'
import { nextFrame } from '../core/next-frame.ts'
import { M as L } from '../effects/brush-strokes.js'
import { createActor } from './idle.js'
import { readJson, readBinary } from '../core/assets.ts'
async function X(t, i) {
  let [s, e] = await W('solo-impacts', i)
  if (s.count !== t.count || s.stride !== t.stride) throw new Error('Impact rig mismatch')
  let n = decodeClips(s, e)
  return K({
    load(o) {
      let d = n[L(o)]
      if (!d) throw new Error('Missing impact pose ' + o)
      return d
    },
  })
}
async function Y(t, i) {
  let [{ hero: s }, e] = await Promise.all([readJson('cast/index', i), readBinary('cast/hero.poses', i)])
  if (s.count !== t.count || s.stride !== t.stride) throw new Error('Motion rig mismatch')
  let n = new Float32Array(e)
  for (let o of Object.values(s.clips)) {
    if (o.offset + (o.frames + 1) * s.stride > n.length) throw new Error('Incomplete hero poses')
    o.samples = n
  }
  return s.clips
}
function N(t, i) {
  let s = new Set(Object.keys(t.clips)),
    e = new Map(),
    n = 0,
    o
  function d(f) {
    for (let [l, u] of e) f(u, l) && (e.delete(l), u.controller.abort())
  }
  function g(f) {
    for (let l of Object.keys(t.clips)) s.has(l) || delete t.clips[l]
    for (let l of f) for (let [u, k] of Object.entries(l)) s.has(u) || (t.clips[u] = k)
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
      r = new Map()
    o || r.set('solo-impacts', (a) => X(t, a))
    function c(a, p) {
      r.set(p.file, async (m) => (await H(t, a, p, m, i?.get(p.file))).poses)
    }
    let w = new Map([[f, l]])
    k && w.set(k.id, k)
    for (let a of w.keys()) {
      let p = clipOverrides.get(a)
      p ? c(a, p) : (r.set('hero', (m) => Y(t, m)), r.set('techniques', (m) => D(t, m)))
    }
    for (let [a, p] of z(w, {
      paired: !!k,
    }))
      c(a, p)
    d((a, p) => !r.has(p))
    let y = []
    for (let [a, p] of r) {
      if (!e.has(a)) {
        let m = new AbortController(),
          M = p(m.signal).catch((O) => {
            throw (e.get(a)?.controller === m && e.delete(a), O)
          })
        e.set(a, {
          promise: M,
          controller: m,
          installed: !1,
        })
      }
      y.push(e.get(a).promise)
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
    for (let a of e.values()) a.installed = !0
    return (w.has(o.combo.weapon) && (t.clips.feedback_combo = o.combo), !0)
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
    s = new Float32Array(i)
  for (let e of Object.values(t.hero.clips)) {
    if (e.gripOffset == null) continue
    let n = e.gripOffset + (e.frames + 1) * e.gripStride
    e.grips = s.subarray(e.gripOffset, n)
  }
  return [t, i]
}
function $(t, i, s) {
  let e = clipOverrides.get(t)
  if (!(!e?.standalone || i?.clips[e.idle].samples)) return readBinary('cast/stances/' + t + '.poses', s)
}
function ee(t, i, s) {
  let e = t.clips[i],
    n = (e.frames + 1) * t.stride,
    o = (e.frames + 1) * (e.gripStride ?? 0)
  if (s.byteLength !== (n + o) * 4) throw new Error('Incomplete stance ' + i)
  ;((e.samples = new Float32Array(s, 0, n)), o && (e.grips = new Float32Array(s, n * 4, o)))
}
async function te(t, i, s, e) {
  let n = new Set()
  t.traverseVisible(({ material: o }) => {
    if (!(!o || o.userData?.kind)) for (let d of [o.map, o.normalMap]) d && !s.has(d) && n.add(d)
  })
  for (let o of n) {
    if ((await nextFrame(e), e?.aborted)) return
    ;(i.initTexture(o), s.add(o))
  }
}
function ke(t, i, s, e) {
  let n = e?.createStageCast ?? J,
    o = new WeakSet(),
    d = new Map(),
    g,
    b,
    h,
    P,
    f,
    l,
    u
  function k() {
    ;(b?.clear(), d.clear(), h?.dispose(), P?.dispose(), (g = b = h = P = f = l = u = void 0))
  }
  async function x(r, c) {
    if (c?.aborted) return
    ;(b?.clear(), (u ??= I()), u.outfit.clear(), (g ??= new B(void 0, u.cast)))
    let w = V.weapons.get(r).idle,
      y = r === 'hammer' && clipOverrides.get(r).file,
      [S, a, p, m] = await Promise.allSettled([
        h ?? n(t, g, Z()),
        G(r, u, c)(i),
        $(r, g.hero, c),
        y && !d.has(y) ? readJson('motions/' + y, c) : null,
      ])
    ;((h = S.value), h && (b ??= N(g.hero, d)))
    let M = a.value
    if (c?.aborted || !h || !M || p.status === 'rejected' || m.status === 'rejected') {
      if ((M?.dispose(), !c?.aborted)) throw S.reason ?? a.reason ?? p.reason ?? m.reason
      return
    }
    let O = P
    ;((P = M), (f = l = void 0))
    try {
      let v = createActor(0, 'hero', 0, 0, Q[r])
      ;((v.weapon = r),
        (v.clip = w),
        p.value && ee(g.hero, v.clip, p.value),
        m.value && ((g.hero.clips[w].previewProp = _(m.value.hammerModel)), d.set(y, m.value)),
        h.wear(P, r),
        h.update(v, 0))
      let R = await Promise.allSettled([i.compileAsync(t, s), te(t, i, o, c)])
      if (c?.aborted) return
      let q = R.find((U) => U.status === 'rejected')
      if (q) throw q.reason
      ;((f = v), (l = r))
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
    pose(r, c, w, y = 0) {
      if (w) return h.update(w, c)
      ;((f.x = y), (f.yaw = r), (f.time += c), h.update(f, c))
    },
    dispose: k,
  }
}
export { ee as a, ke as b }
