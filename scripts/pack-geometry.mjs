// Repack the current hero mesh with the same DWG1 codec as the boss.
// Dry run by default. Pass --write to replace the content-addressed pack.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { unpackAsset } from '../src/core/assets.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const manifest = join(root, 'src/config/solo-assets.json')
const data = JSON.parse(readFileSync(manifest, 'utf8'))
const mesh = '/assets/cast/hero.mesh.pack'
const id = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 16)
const location = path => join(root, 'public/play', data.files[path][0], path)
const { geometry } = JSON.parse(readFileSync(location('/assets/cast/index.json'), 'utf8'))

function encode(raw, { vertices, indices }) {
  // skeleton.js uses 17 interleaved float attributes and a uint32 index buffer.
  // Read the bit patterns directly so even signed zero survives the round trip.
  const stride = 17
  assert.equal(raw.length, (vertices * stride + indices) * 4)
  const ranges = [[0, vertices * stride, stride], [vertices * stride * 4, indices, 1]]
  const start = 16 + 12 * ranges.length
  const out = Buffer.alloc(start + raw.length)
  out.write('DWG1')
  out.writeUInt32LE(0xa107c6bd, 4)
  out.writeUInt32LE(raw.length, 8)
  out.writeUInt32LE(ranges.length, 12)
  let header = 16
  for (const [offset, count, components] of ranges) {
    out.writeUInt32LE(offset, header)
    out.writeUInt32LE(count, header + 4)
    out.writeUInt16LE(components, header + 8)
    out.writeUInt16LE(4, header + 10)
    header += 12
    let cursor = start + offset
    for (let axis = 0; axis < components; axis++) {
      let previous = 0
      for (let i = axis; i < count; i += components) {
        const word = raw.readUInt32LE(offset + i * 4)
        const delta = (word - previous) | 0
        previous = word
        const encoded = (delta << 1) ^ (delta >> 31)
        for (let plane = 0; plane < 4; plane++) {
          out[cursor + plane * count] = encoded >>> (plane * 8)
        }
        cursor++
      }
    }
  }
  return gzipSync(out, { level: 9 })
}

const before = location(mesh)
const original = readFileSync(before)
assert.deepEqual(data.files[mesh], [id(original), original.length])
const unpack = async bytes => Buffer.from(await unpackAsset(new Response(bytes)))
const raw = await unpack(original)
const packed = encode(raw, geometry.hero)
assert(raw.equals(await unpack(packed)), 'Decoded mesh changed')
console.log('Hero mesh verified:', original.length, '→', packed.length, 'bytes')

if (process.argv.includes('--write') && packed.length < original.length) {
  data.files[mesh] = [id(packed), packed.length]
  const after = location(mesh)
  mkdirSync(dirname(after), { recursive: true })
  writeFileSync(after, packed, { flag: 'wx' })
  writeFileSync(manifest, JSON.stringify(data, null, 2) + '\n')
  unlinkSync(before)
}
