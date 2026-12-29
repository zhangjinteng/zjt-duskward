import {
  G as k,
  S as I,
  U as M,
  V as _,
  a as w,
  c as g,
  e as E,
  j as x,
  p as C,
  t as b,
  v as S,
} from '../skills/techniques.js'
import { M as y } from '../effects/brush-strokes.js'
var f = Object.freeze([...new Set([...S, ...E, ...x, ...C, ...k, ...g, w('hit_combat_death')])])
var q = {
  file: 'gun-sword-duel',
  clips: f,
  idle: b,
}
var clipOverrides = new Map([['gun-sword', q]]),
  N = null
function setClipSource(s) {
  N = s ?? null
}
var P = Object.freeze([..._, ...I]),
  L = Object.freeze([...P, M])
function validateClips(s, i, n = !1) {
  let { stride: o, count: t, clips: e } = s
  if (
    !Number.isSafeInteger(t) ||
    t <= 0 ||
    !Number.isSafeInteger(o) ||
    o < t * 8 ||
    t !== i.count ||
    o !== i.stride
  )
    throw new Error('Motion rig mismatch')
  let c = new Map(e.map((r) => [r.id, r]))
  if (c.size !== e.length) throw new Error('Duplicate motion ID')
  let p = L.map((r) => {
    let a = c.get(r)
    if (!a) throw new Error('Missing technique ' + r)
    let { weapon: u, frames: m, seconds: l, gripStride: d = 0 } = a,
      h = r.startsWith('gun_')
    if (
      u !== (h ? 'gunner' : 'nodachi') ||
      d !== (h ? 14 : 0) ||
      !Number.isSafeInteger(m) ||
      m < 1 ||
      !Number.isFinite(l) ||
      l <= 0
    )
      throw new Error('Invalid technique ' + r)
    return {
      id: r,
      weapon: u,
      frames: m,
      seconds: l,
      gripStride: d,
    }
  })
  if (n && (e.length !== p.length || p.some(({ id: r }, a) => r !== e[a].id)))
    throw new Error('Unexpected technique catalog')
  return {
    stride: o,
    count: t,
    clips: p,
  }
}
async function loadClipSamples(s, i) {
  let n = s.clips.flatMap(({ id: o, frames: t, gripStride: e }) => {
    let c = (r, a) => [o + r, (t + 1) * a * Float32Array.BYTES_PER_ELEMENT],
      p = [c('.poses', s.stride)]
    return (e && p.push(c('.grips', e)), p)
  })
  return Promise.all(
    n.map(async ([o, t]) => {
      let e = await i(o)
      if (e.byteLength !== t) throw new Error('Invalid motion track ' + o)
      return e
    }),
  )
}
function mapClips({ stride: s, clips: i }, n) {
  let o = {}
  for (let t of i) {
    let e = t.frames + 1,
      c = n(e * s),
      p = t.gripStride ? n(e * t.gripStride) : null
    o[y(t.id)] = {
      ...t,
      samples: c,
      grips: p,
      offset: 0,
    }
  }
  return o
}
function decodeClips(s, i) {
  let n = 0,
    o = mapClips(s, (t) => {
      if (n + t * Float32Array.BYTES_PER_ELEMENT > i.byteLength) throw new Error('Incomplete motion data')
      let e = new Float32Array(i, n, t)
      return ((n += e.byteLength), e)
    })
  if (n !== i.byteLength) throw new Error('Unexpected motion data')
  return o
}
export {
  clipOverrides,
  N as b,
  setClipSource,
  validateClips,
  loadClipSamples,
  mapClips,
  decodeClips,
}
