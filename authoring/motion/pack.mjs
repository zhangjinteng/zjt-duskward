// Build an isolated preview patch. No writes to the active manifest or assets.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { unpackAsset } from '../../src/core/assets.ts'
import manifest from '../../src/config/solo-assets.json' with { type: 'json' }

const root = fileURLToPath(new URL('../output/motion/', import.meta.url))
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex')
const json = (path) => JSON.parse(readFileSync(path))
const index = json(root + 'tracks/index.json')
const verify = process.argv[2] === '--verify'
const editsDir = resolve(process.argv[2] ?? root + 'edits')
const patchDir = resolve(process.argv[3] ?? root + 'patch')
const edits = verify ? {} : json(editsDir + '/edits.json')
const patch = {}
let checked = 0
for (const { path, id, source, decoded, kind, clips } of index.groups) {
  if (!verify && !Object.hasOwn(edits, id)) continue
  const [hash, size] = manifest.files[path]
  const input = readFileSync(new URL('../../public/play/' + hash + path, import.meta.url))
  assert.equal(sha(input), source, 'Source changed: ' + path)
  assert.equal(input.length, size, path)
  const original = readFileSync(root + 'tracks/' + id + '.f32')
  assert.equal(sha(original), decoded, 'Altered reference track: ' + id)
  const data = verify ? original : readFileSync(editsDir + '/' + id + '.f32')
  const digest = sha(data)
  if (!verify) {
    assert.equal(edits[id].edited, digest, id)
    assert.equal(edits[id].source, source, id)
    assert.equal(data.length, original.length, id)
  }
  let candidate = input
  if (digest !== decoded) {
    // Headerless float32 is a supported game pose stream. Use it only for
    // changed packs; untouched compressed DWP1 / DWP2 buffers are identical.
    const values = new Float32Array(data.buffer, data.byteOffset, data.length / 4)
    assert.ok(values.every(Number.isFinite), id)
    const { stride, count } = index.rigs[kind]
    for (const { offset, frames, name } of clips) {
      for (let frame = 0; frame <= frames; frame++) {
        for (let i = 0; i < count; i++) {
          const start = offset + frame * stride + i * 8
          const [x, y, z, w] = values.subarray(start, start + 4)
          assert.ok(Math.abs(Math.hypot(x, y, z, w) - 1) < 0.0001 && values[start + 7] > 0, name)
        }
      }
    }
    candidate = gzipSync(data, { level: 9 })
  }
  const result = Buffer.from(await unpackAsset(new Response(candidate), true))
  assert.ok(result.equals(data), 'Game decoder round-trip failed: ' + path)
  if (candidate !== input) {
    const key = sha(candidate).slice(0, 16)
    const target = patchDir + '/play/' + key + path
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, candidate)
    patch[path] = [key, candidate.length]
  }
  checked++
}
assert.equal(checked, verify ? index.summary.packs : Object.keys(edits).length)
if (!verify) {
  mkdirSync(patchDir, { recursive: true })
  writeFileSync(patchDir + '/files.json', JSON.stringify(patch, null, 2) + '\n')
}
console.log({ checked, changed: Object.keys(patch).length })
