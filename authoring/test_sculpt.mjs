// Validate actual shape-key exports with the production decoder, in scratch space.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { inventory, source, repack } from './glb/assets.mjs'
import { unpackAsset } from '../src/core/assets.ts'
import manifest from '../src/config/solo-assets.json' with { type: 'json' }

const root = process.argv[2]
const patch = JSON.parse(readFileSync(join(root, 'files.json')))
assert.equal(Object.keys(patch).length, 5)
for (const [path, [hash, size]] of Object.entries(patch)) {
  const packed = readFileSync(join(root, 'play', hash + path))
  assert.equal(packed.length, size)
  const [key] = manifest.files[path]
  const original = readFileSync(new URL('../public/play/' + key + path, import.meta.url))
  const decode = async bytes => Buffer.from(await unpackAsset(new Response(bytes)))
  const [before, after] = await Promise.all([decode(original), decode(packed)])
  assert.equal(before.length, after.length)
  if (path.endsWith('/skin.bin.pack')) {
    assert.ok(original.equals(packed), path)
  } else {
    assert.ok(!before.equals(after), path)
    const offset = path.endsWith('armor.mesh.pack') ? 8 : 0
    assert.ok(Math.abs(after.readFloatLE(offset) - before.readFloatLE(offset) - .004) < 1e-5)
    assert.ok(Math.abs(after.readFloatLE(offset+8) - before.readFloatLE(offset+8) - .01) < 1e-5)
  }
}
for (const path of inventory) {
  const original = await source(path)
  const edited = readFileSync(join(root, original.info.name+'.glb'))
  const packed = await repack(original, edited)
  assert.ok(!packed.equals(original.packed), path)
}
console.log('Repacked and decoded', inventory.length, 'GLBs and', Object.keys(patch).length, 'cast assets')
