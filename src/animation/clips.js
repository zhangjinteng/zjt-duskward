// 先核对骨骼数量和每帧步长，再按片段顺序切分姿态与握把数据。交换片段时也要同步二进制偏移。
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
  t as idle2,
  v as S,
} from '../skills/techniques.js'
import { M as y } from '../effects/brush-strokes.js'
var duelClipIds = Object.freeze([...new Set([...S, ...E, ...x, ...C, ...k, ...g, w('hit_combat_death')])])
var duelPack = {
  file: 'gun-sword-duel',
  clips: duelClipIds,
  idle: idle2,
}
/** @type {Map<import('../../types/index.ts').Weapon, import('../../types/index.ts').ClipOverride>} */
var clipOverrides = new Map([['gun-sword', duelPack]]),
  /** @type {import('../../types/index.ts').Weapon | null} */
  clipSource = null
/** @param {import('../../types/index.ts').Weapon | null | undefined} source */
function setClipSource(source) {
  clipSource = source ?? null
}
var requiredMotions = Object.freeze([..._, ...I]),
  requiredTechniques = Object.freeze([...requiredMotions, M])
/**
 * @param {import('../../types/index.ts').MotionPack} catalog
 * @param {Pick<import('../../types/index.ts').Rig, "count" | "stride">} rig
 * @param {boolean} [strict]
 * @returns {import('../../types/index.ts').MotionPack}
 */
function validateClips(catalog, rig, strict = !1) {
  let { stride, count, clips } = catalog
  if (
    !Number.isSafeInteger(count) ||
    count <= 0 ||
    !Number.isSafeInteger(stride) ||
    stride < count * 8 ||
    count !== rig.count ||
    stride !== rig.stride
  )
    throw new Error('Motion rig mismatch')
  let byId = new Map(clips.map((clip) => [clip.id, clip]))
  if (byId.size !== clips.length) throw new Error('Duplicate motion ID')
  let selected = requiredTechniques.map((requiredTechnique) => {
    let a = byId.get(requiredTechnique)
    if (!a) throw new Error('Missing technique ' + requiredTechnique)
    let { weapon, frames, seconds, gripStride = 0 } = a,
      h = requiredTechnique.startsWith('gun_')
    if (
      weapon !== (h ? 'gunner' : 'nodachi') ||
      gripStride !== (h ? 14 : 0) ||
      !Number.isSafeInteger(frames) ||
      frames < 1 ||
      !Number.isFinite(seconds) ||
      seconds <= 0
    )
      throw new Error('Invalid technique ' + requiredTechnique)
    return {
      id: requiredTechnique,
      weapon,
      frames,
      seconds,
      gripStride,
    }
  })
  if (strict && (clips.length !== selected.length || selected.some(({ id: r }, index) => r !== clips[index].id)))
    throw new Error('Unexpected technique catalog')
  return {
    stride,
    count,
    clips: selected,
  }
}
/**
 * @template {ArrayBuffer | ArrayBufferView} T
 * @param {import('../../types/index.ts').MotionPack} catalog
 * @param {(path: string) => Promise<T>} read
 * @returns {Promise<T[]>}
 */
async function loadClipSamples(catalog, read) {
  let tracks = catalog.clips.flatMap(({ id: o, frames, gripStride }) => {
    let c = /** @returns {[path:string, bytes:number]} */ (/** @type {string} */ r, /** @type {number} */ a) => [o + r, (frames + 1) * a * Float32Array.BYTES_PER_ELEMENT],
      p = [c('.poses', catalog.stride)]
    return (gripStride && p.push(c('.grips', gripStride)), p)
  })
  return Promise.all(
    tracks.map(async ([o, t]) => {
      let e = await read(o)
      if (e.byteLength !== t) throw new Error('Invalid motion track ' + o)
      return e
    }),
  )
}
// 每段在末尾额外保留一帧用于插值，握把样本紧随骨骼样本。
/**
 * @param {Pick<import('../../types/index.ts').MotionPack, "stride" | "clips">} catalog
 * @param {(floats: number) => Float32Array} take
 * @returns {Record<string, import('../../types/index.ts').Motion & import('../../types/index.ts').DecodedClip>}
 */
function mapClips({ stride, clips }, take) {
  let /** @type {Record<string, import('./library.ts').Decoded>} */ mapped = {}
  for (let clip of clips) {
    let sampleCount = clip.frames + 1,
      samples = take(sampleCount * stride),
      grips = clip.gripStride ? take(sampleCount * clip.gripStride) : null
    mapped[y(clip.id)] = {
      ...clip,
      samples,
      grips,
      offset: 0,
    }
  }
  return mapped
}
/**
 * @param {Pick<import('../../types/index.ts').MotionPack, "stride" | "clips">} catalog
 * @param {ArrayBuffer} buffer
 */
function decodeClips(catalog, buffer) {
  let byteOffset = 0,
    decoded = mapClips(catalog, (t) => {
      if (byteOffset + t * Float32Array.BYTES_PER_ELEMENT > buffer.byteLength) throw new Error('Incomplete motion data')
      let float32Array = new Float32Array(buffer, byteOffset, t)
      return ((byteOffset += float32Array.byteLength), float32Array)
    })
  if (byteOffset !== buffer.byteLength) throw new Error('Unexpected motion data')
  return decoded
}
export {
  clipOverrides,
  clipSource as b,
  setClipSource,
  validateClips,
  loadClipSamples,
  mapClips,
  decodeClips,
}
