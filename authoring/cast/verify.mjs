import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { unpackAsset } from '../../src/core/assets.ts'
import manifest from '../../src/config/solo-assets.json' with { type:'json' }

const folder = new URL('../output/cast/', import.meta.url)
const patch = JSON.parse(readFileSync(new URL('patch/files.json', folder)))
const check = process.argv.includes('--check')
const required = ['cast/hero.mesh', 'cast/boss.mesh', 'cast/hammer.mesh', 'cast/skin.bin', 'morrow/armor.mesh']
assert.deepEqual(Object.keys(patch).sort(), required.map(key => '/assets/'+key+'.pack').sort())
for (const [path,[key,size]] of Object.entries(patch)) {
  assert.match(key,/^[a-f0-9]{16}$/)
  const payload = readFileSync(new URL('patch/play/'+key+path, folder))
  assert.equal(payload.length,size)
  assert.equal(createHash('sha256').update(payload).digest('hex').slice(0,16),key)
  const original = readFileSync(new URL('input/'+path.split('/').pop().slice(0,-5),folder))
  const decoded = Buffer.from(await unpackAsset(new Response(payload)))
  assert.equal(decoded.length,original.length)
  if (check) {
    assert.deepEqual(manifest.files[path],patch[path])
    assert.ok(decoded.equals(original),path)
  }
}
console.log(check ? 'Cast verified: 5 identical packages' : 'Cast patch decoded with production codec')
