// Work only in authoring/output. The browser decoder is the final authority on every pack.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { gunzipSync, gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { unpackAsset } from '../../src/core/assets.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))
export const output = join(root, 'authoring/output/glb')
const { files } = JSON.parse(readFileSync(join(root, 'src/config/solo-assets.json')))
export const inventory = Object.keys(files).filter(p => p.endsWith('.glb.pack'))
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const unpack = async bytes => Buffer.from(await unpackAsset(new Response(bytes)))

function publicFile(path) {
  const [id, bytes] = files[path]
  const file = readFileSync(join(root, 'public/play', id + path))
  assert.equal(file.length, bytes, path)
  assert.equal(hash(file).slice(0, 16), id, path)
  return file
}

function writeOnce(path, bytes) {
  mkdirSync(dirname(path), { recursive: true })
  if (existsSync(path)) {
    assert.ok(readFileSync(path).equals(bytes), 'Refusing to overwrite changed file ' + path)
  } else {
    writeFileSync(path, bytes, { flag: 'wx' })
  }
}

export function parse(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF')
  assert.equal(bytes.readUInt32LE(4), 2)
  assert.equal(bytes.readUInt32LE(8), bytes.length)
  assert.equal(bytes.toString('ascii', 16, 20), 'JSON')
  const end = 20 + bytes.readUInt32LE(12)
  const json = JSON.parse(bytes.toString('utf8', 20, end))
  const bin = bytes.subarray(end + 8)
  assert.equal(bytes.readUInt32LE(end), bin.length)
  assert.equal(bytes.readUInt32LE(end + 4), 0x004e4942)
  assert.equal(json.buffers.length, 1)
  assert.ok(json.buffers[0].byteLength <= bin.length && bin.length - json.buffers[0].byteLength < 4)
  assert.ok(!json.buffers[0].uri && !json.images?.some(image => image.uri), 'External content')
  return { json, bin, binStart: end + 8 }
}

export async function source(path) {
  assert.ok(inventory.includes(path))
  const packed = publicFile(path)
  const raw = await unpack(packed)
  const name = basename(path, '.glb.pack')
  const { json } = parse(raw)
  const info = {
    name, path, sha256: hash(raw), packedSha256: hash(packed), bytes: packed.length,
    meshes: json.meshes.length,
    joints: json.skins?.[0].joints.length ?? 0,
    actions: (json.animations ?? []).map(clip => clip.name),
  }
  return { info, raw, packed }
}

// Validate only a same-topology POSITION edit. Nothing may rewrite animation tracks,
// skeleton names, weights, seams, normals, texture coordinates or triangle indices.
function checkChanges(before, after) {
  assert.equal(before.bin.length, after.bin.length)
  const ranges = before.json.meshes.flatMap(m => m.primitives.map(p => {
    const key = p.attributes.POSITION
    const accessor = before.json.accessors[key]
    const view = before.json.bufferViews[accessor.bufferView]
    const edited = after.json.accessors[key]
    const offset = (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0)
    assert.equal(accessor.type, 'VEC3')
    assert.equal(accessor.componentType, 5126)
    assert.ok(!accessor.sparse && !view.byteStride)
    const end = offset + accessor.count * 12
    if (!before.bin.subarray(offset, end).equals(after.bin.subarray(offset, end))) {
      const min = [Infinity, Infinity, Infinity]
      const max = min.map(() => -Infinity)
      for (let i = offset; i < end; i += 12) {
        for (let axis = 0; axis < 3; axis++) {
          const x = after.bin.readFloatLE(i + axis * 4)
          assert.ok(Number.isFinite(x), 'Invalid vertex')
          min[axis] = Math.min(min[axis], x)
          max[axis] = Math.max(max[axis], x)
        }
      }
      assert.deepEqual(edited.min, min)
      assert.deepEqual(edited.max, max)
      accessor.min = min
      accessor.max = max
    }
    return { offset, end }
  })).sort((a, b) => a.offset - b.offset)
  assert.deepEqual(after.json, before.json, 'GLB structure changed')
  let cursor = 0
  for (const { offset, end } of [...ranges, { offset: before.bin.length }]) {
    assert.ok(cursor <= offset)
    assert.ok(before.bin.subarray(cursor, offset).equals(after.bin.subarray(cursor, offset)),
      'Bytes outside POSITION have changed')
    cursor = end
  }
}

// The two lion files use DWG1. The encoded ranges reference absolute offsets.
// Shift their directory when a changed JSON bounds field moves the BIN chunk.
function encode(raw, packed, oldStart, newStart) {
  const original = gunzipSync(packed)
  if (original.toString('ascii', 0, 4) !== 'DWG1') return gzipSync(raw, { level: 9 })
  const start = 16 + original.readUInt32LE(12) * 12
  const bytes = Buffer.concat([original.subarray(0, start), raw])
  bytes.writeUInt32LE(raw.length, 8)
  for (let at = 16; at < start; at += 12) {
    const oldOffset = original.readUInt32LE(at)
    assert.ok(oldOffset >= oldStart)
    const offset = oldOffset + newStart - oldStart
    bytes.writeUInt32LE(offset, at)
    const count = original.readUInt32LE(at + 4)
    const components = original.readUInt16LE(at + 8)
    const size = original.readUInt16LE(at + 10)
    let cursor = start + offset
    for (let channel = 0; channel < components; channel++) {
      let previous = 0
      for (let i = channel; i < count; i += components) {
        const value = raw.readUIntLE(offset + i * size, size)
        let delta = (value - previous) | 0
        if (size === 2) delta = delta << 16 >> 16
        previous = value
        const signed = (delta << 1) ^ (delta >> 31)
        for (let b = 0; b < size; b++) bytes[cursor + b * count] = signed >>> (8 * b)
        cursor++
      }
    }
  }
  return gzipSync(bytes, { level: 9 })
}

export async function repack(original, edited) {
  if (original.raw.equals(edited)) return original.packed
  const before = parse(original.raw)
  const after = parse(edited)
  checkChanges(before, after)
  const packed = encode(edited, original.packed, before.binStart, after.binStart)
  assert.ok((await unpack(packed)).equals(edited), 'Runtime decoder mismatch')
  return packed
}

async function main([action, name, file]) {
  if (action === 'prepare') {
    const index = []
    for (const path of inventory) {
      const { info, raw } = await source(path)
      writeOnce(join(output, 'sources', info.name + '.glb'), raw)
      index.push(info)
    }
    assert.equal(new Set(index.map(r => r.name)).size, index.length)
    writeOnce(join(output, 'sources', 'index.json'), Buffer.from(JSON.stringify(index, null, 2) + '\n'))
    console.log('Decoded', index.length, 'GLBs into', output)
  } else if (action === 'pack' && name && file) {
    const item = await source(inventory.find(p => basename(p, '.glb.pack') === name))
    const packed = await repack(item, readFileSync(file))
    const id = hash(packed).slice(0, 16)
    const path = join(output, 'candidates', id + item.info.path)
    writeOnce(path, packed)
    console.log(JSON.stringify({ path, manifest: { [item.info.path]: [id, packed.length] },
      deltaBytes: packed.length - item.packed.length, original: item.packed.equals(packed) }))
  } else {
    throw new Error('Usage: node authoring/glb/assets.mjs prepare | pack ASSET_NAME EXPORTED.glb')
  }
}

if (import.meta.main) await main(process.argv.slice(2))
