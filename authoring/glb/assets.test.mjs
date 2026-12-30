import assert from 'node:assert/strict'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { unpackAsset } from '../../src/core/assets.ts'
import { inventory, parse, repack, source } from './assets.mjs'

test('all released models decode and unmodified projects preserve the exact pack', async () => {
  const assets = []
  for (const path of inventory) {
    const item = await source(path)
    assert.ok((await repack(item, Buffer.from(item.raw))).equals(item.packed))
    assets.push(item.info)
  }
  assert.equal(new Set(assets.map(item => item.name)).size, 23)
  assert.equal(assets.filter(item => item.joints > 0).length, 17)
  assert.equal(assets.reduce((n, item) => n + item.joints, 0), 1953)
  assert.equal(assets.reduce((n, item) => n + item.actions.length, 0), 71)
})

function asset(name) {
  return source(inventory.find(path => path.endsWith('/' + name + '.glb.pack')))
}

function positionEdit(raw) {
  const { json, bin, binStart } = parse(Buffer.from(raw))
  const positions = json.accessors[json.meshes[0].primitives[0].attributes.POSITION]
  const offset = (json.bufferViews[positions.bufferView].byteOffset ?? 0) + (positions.byteOffset ?? 0)
  const coords = Array.from({ length: positions.count }, (_, i) => bin.readFloatLE(offset + i * 12))
  const vertex = coords.indexOf(Math.max(...coords))
  bin.writeFloatLE(coords[vertex] + 0.005, offset + vertex * 12)
  positions.min = [Infinity, Infinity, Infinity]
  positions.max = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < positions.count; i++) {
    for (let axis = 0; axis < 3; axis++) {
      const n = bin.readFloatLE(offset + i * 12 + axis * 4)
      positions.min[axis] = Math.min(positions.min[axis], n)
      positions.max[axis] = Math.max(positions.max[axis], n)
    }
  }
  const header = Buffer.from(JSON.stringify(json))
  // Force a changed BIN offset to exercise the DWG1 directory relocation.
  const padding = Buffer.alloc(8 + (4 - header.length % 4) % 4, 32)
  const edited = Buffer.concat([raw.subarray(0, 20), header, padding, raw.subarray(binStart - 8, binStart), bin])
  edited.writeUInt32LE(edited.length, 8)
  edited.writeUInt32LE(header.length + padding.length, 12)
  assert.notEqual(parse(edited).binStart, binStart)
  return edited
}

test('both packed formats survive a real vertex and bounds change via runtime decoder', async () => {
  const formats = new Set()
  for (const name of ['lion', 'base', 'male-warrior-champion', 'island']) {
    const item = await asset(name)
    const edited = positionEdit(item.raw)
    const packed = await repack(item, edited)
    formats.add(gunzipSync(packed).toString('ascii', 0, 4))
    assert.ok(Buffer.from(await unpackAsset(new Response(packed))).equals(edited))
  }
  assert.deepEqual(formats, new Set(['glTF', 'DWG1']))
})

test('reject binary skin edits, nonfinite positions, and altered hierarchy', async () => {
  const item = await asset('male-warrior-champion')
  for (const attribute of ['WEIGHTS_0', 'JOINTS_0', 'NORMAL', 'POSITION']) {
    const edited = Buffer.from(item.raw)
    const { json, bin } = parse(edited)
    const accessor = json.accessors[json.meshes[0].primitives[0].attributes[attribute]]
    const offset = (json.bufferViews[accessor.bufferView].byteOffset ?? 0) + (accessor.byteOffset ?? 0)
    bin.writeFloatLE(NaN, offset)
    await assert.rejects(repack(item, edited), /outside POSITION|Invalid vertex/)
  }
  const edited = Buffer.from(item.raw)
  const name = parse(item.raw).json.nodes[0].name
  const start = edited.indexOf(JSON.stringify(name))
  assert.ok(start >= 20)
  edited[start + 1] = 88
  await assert.rejects(repack(item, edited), /GLB structure changed/)
})
