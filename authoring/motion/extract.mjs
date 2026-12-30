// Node 24+. Reuse production pose decoding, socket composition, corrective
// drivers and Ors take lengths without adding authoring exports to the game.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { fileURLToPath } from 'node:url'
import { unpackAsset } from '../../src/core/assets.ts'
import manifest from '../../src/config/solo-assets.json' with { type: 'json' }

const root = fileURLToPath(new URL('../output/motion/tracks/', import.meta.url))
mkdirSync(root, { recursive: true })
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex')
// The Blender library builder memory-maps tracks while it works. Replacing
// each file atomically avoids truncating a mapped file on a concurrent audit.
function publish(path, data) {
  const tmp = path + '.' + process.pid + '.tmp'
  writeFileSync(tmp, data)
  renameSync(tmp, path)
}
function source(path) {
  const [hash, size] = manifest.files[path]
  const bytes = readFileSync(new URL('../../public/play/' + hash + path, import.meta.url))
  assert.equal(bytes.length, size, path)
  assert.equal(sha(bytes).slice(0, 16), hash, path)
  return bytes
}
const extra = {
  '/animation/skeleton.js': 'Tt',
  '/animation/hammer.js': 'Rt, Dt, Yt',
  '/effects/brush-strokes.js': 'Do, Yo, Fe',
}
const hooks = registerHooks({
  load(url, ctx, next) {
    const mod = next(url, ctx)
    for (const [key, names] of Object.entries(extra)) {
      if (url.endsWith(key)) return { ...mod, source: mod.source.toString() + '\nexport {' + names + '}\n' }
    }
    return mod
  },
})
const { Do: compose, Yo: sockets, Fe: hierarchy, j: heroBind } = await import('../../src/effects/brush-strokes.js')
const { Tt: shellSolver } = await import('../../src/animation/skeleton.js')
const { Rt: loadFall, Dt: loadMoves, Yt: armor } = await import('../../src/animation/hammer.js')
hooks.deregister()

const index = JSON.parse(source('/assets/cast/index.json'))
const idle = JSON.parse(source('/assets/cast/idles.json')).hero
const shell = index.geometry.hero.shell
const solve = shellSolver(shell)
const groups = []
const summary = { packs: 0, clips: 0, samples: 0, eventKeys: 0, gripSamples: 0 }
function rig(kind) {
  const { count, stride, centers, keys, bind = heroBind } = index[kind]
  const joints = Array(count).fill(null)
  assert.equal(stride, count * 8 + keys.length * 3)
  for (const [name, [id, ...head]] of Object.entries(bind)) {
    assert.equal(joints[id], null)
    let parent
    if (kind === 'hero') parent = hierarchy.find(([, child]) => child === name)?.[0]
    else {
      const bone = shell.bones.find(([boneName]) => boneName === name)
      parent = name === 'neutral_bone' ? 'root' : shell.bones[bone[1]]?.[0]
    }
    joints[id] = { name, head, parent: parent ?? null }
  }
  // Armor and weapon pivots are inferred. The world transform of each slot is
  // read directly from the asset, independently of its editing parent.
  const parents = {
    cuirass: 'spine_04',
    helmet: 'head',
    shoulder: 'upperarm',
    elbow: 'lowerarm',
    knee: 'calf',
    tasset: 'thigh',
    chainFront: 'pelvis',
    chainBack: 'pelvis',
    hammer: 'hand_r',
    blade: 'hand_r',
  }
  const props = kind === 'hero' ? ['blade'] : armor
  for (const [i, name] of props.entries()) {
    const id = count - props.length + i
    const [part, side] = name.split('_')
    const parent = parents[part] + (side ? '_' + side : '')
    assert.ok(bind[parent], parent)
    assert.equal(joints[id], null)
    joints[id] = { name, head: centers.slice(id * 3, id * 3 + 3), parent }
  }
  assert.ok(joints.every((j) => j && (j.name === 'root' || j.parent)))
  return {
    count,
    stride,
    keys,
    centers,
    joints,
    sockets: index[kind].sockets ?? [],
    ...(kind === 'hero' ? { shell, markers: index.hero.bladeMarkers } : {}),
  }
}
const rigs = { hero: rig('hero'), boss: rig('boss') }

function catalog(path, kind, data) {
  if (path.startsWith('/app/')) {
    // Decode the two takes separately. Runtime extends hammerfall using an
    // idle tail only when both have been loaded. Never duplicate that suffix.
    const target = { stride: index.boss.stride, clips: {} }
    ;(path.includes('hammerfall') ? loadFall : loadMoves)(target, data.buffer)
    return target.clips
  }
  if (path.includes('/motions/')) {
    const { clips, stride, count } = JSON.parse(source(path.replace(/\.bin\.pack$/, '.json')))
    assert.equal(count, index.hero.count)
    assert.equal(stride, index.hero.stride)
    // src/animation/moves.js reads poses and grips interleaved per clip,
    // followed by separate event time tables and 24 channels per event.
    let cursor = 0
    for (const c of clips) {
      c.offset = cursor
      cursor += (c.frames + 1) * stride
      if (c.gripStride) {
        c.gripOffset = cursor
        cursor += (c.frames + 1) * c.gripStride
      }
    }
    for (const c of clips)
      if (c.anchors) {
        c.eventOffset = cursor
        cursor += c.anchors * 25
      }
    assert.equal(cursor, data.length, path)
    return Object.fromEntries(clips.map((c) => [c.id, c]))
  }
  if (path.includes('/stances/')) {
    const stem = 'review_' + path.split('/').at(-1).split('.')[0].replaceAll('-', '_') + '_'
    const matches = Object.entries(idle.clips).filter(([name]) => name.startsWith(stem))
    assert.equal(matches.length, 1, stem)
    const [name, c] = matches[0]
    if (c.gripStride) c.gripOffset = (c.frames + 1) * idle.stride
    return { [name]: c }
  }
  if (path.endsWith('/idles.poses.pack')) {
    return Object.fromEntries(Object.entries(idle.clips).filter(([name, c]) => c.offset || name === 'gun_fire_l'))
  }
  return path.endsWith('/hands.poses.pack') ? index.hero.handClips : index[kind].clips
}

async function extract(path) {
  const bytes = source(path)
  const data = new Float32Array(await unpackAsset(new Response(bytes), true))
  assert.ok(data.every(Number.isFinite), path)
  const kind = path.startsWith('/app/') || path.endsWith('/boss.poses.pack') ? 'boss' : 'hero'
  const id = path.split('/').at(-1).split('.')[0]
  assert.match(id, /^[a-zA-Z0-9_-]+$/)
  assert.ok(!groups.some((g) => g.id === id), id)
  const { count, centers, stride, sockets: mounts } = rigs[kind]
  const clips = []
  const spans = []
  let total = 0
  for (const [name, c] of Object.entries(catalog(path, kind, data))) {
    const { frames, seconds, offset, gripOffset, gripStride, anchors, eventOffset, weapon } = c
    assert.ok(seconds > 0 && Number.isSafeInteger(frames) && frames > 0, id + '/' + name)
    clips.push({ name, frames, seconds, offset, start: total, gripOffset, gripStride, anchors, eventOffset, weapon })
    total += frames + 1
    spans.push([offset, (frames + 1) * stride])
    if (gripStride) {
      spans.push([gripOffset, (frames + 1) * gripStride])
      summary.gripSamples += frames + 1
    }
    if (anchors) {
      spans.push([eventOffset, anchors * 25])
      summary.eventKeys += anchors
    }
  }
  let cursor = 0
  for (const [start, length] of spans.sort(([a], [b]) => a - b)) {
    assert.equal(start, cursor, id + ' gap or overlap')
    cursor += length
  }
  assert.equal(cursor, data.length, id)
  const bones = count + mounts.length + (kind === 'hero' ? shell.bones.length : 0)
  const palette = new Float32Array(total * bones * 12)
  const pivot = Float32Array.from(centers)
  for (const c of clips)
    for (let f = 0; f <= c.frames; f++) {
      const offset = c.offset + f * stride
      const sample = data.subarray(offset, offset + stride)
      const start = (c.start + f) * bones * 12
      compose(sample, pivot, palette, start)
      if (kind === 'hero') {
        sockets(palette, start, count, mounts)
        solve(palette, start, palette.subarray(start + (count + mounts.length) * 12), 0)
      }
    }
  assert.ok(palette.every(Number.isFinite), id + ' invalid skin matrix')
  publish(root + id + '.f32', data)
  publish(root + id + '.skin', palette)
  groups.push({ id, path, kind, bones, total, clips, source: sha(bytes), decoded: sha(data), skin: sha(palette) })
  summary.packs++
  summary.clips += clips.length
  summary.samples += total
}

for (const path of Object.keys(manifest.files).sort()) {
  if (/^\/(assets\/(cast\/.+\.poses|motions\/.+\.bin)|app\/motions\/hammer-unreal\/ors-[\w-]+)\.pack$/.test(path))
    await extract(path)
}
publish(root + 'index.json', JSON.stringify({ summary, rigs, groups }, null, 2) + '\n')
console.log(summary)
