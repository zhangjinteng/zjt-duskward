import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { gameModule } from './game-module.mjs'

test('DWG1 主角模型比原包减少至少 500 KB，解码后的顶点与索引逐字节保持一致', {
  skip: !!process.env.DUSKWARD_BASELINE,
}, async () => {
  const { unpackAsset } = await gameModule('core/assets.ts')
  const path = '/assets/cast/hero.mesh.pack'
  const { files } = JSON.parse(await readFile(new URL('../src/config/solo-assets.json', import.meta.url)))
  const [id, bytes] = files[path]
  const packed = await readFile(resolve(process.env.DUSKWARD_DIST || 'public', 'play', id + path))
  assert.equal(packed.length, bytes)
  assert.ok(bytes <= 2507612 - 500000)
  const mesh = await unpackAsset(new Response(packed))
  // Decoded SHA-256 of the pre-optimization mesh, /play/5db9395bafe6e0b0.
  assert.equal(createHash('sha256').update(new Uint8Array(mesh)).digest('hex'),
    'b85e7ab8881b9aaf8ceb3bc65854a4e0a525b837bfa57a071acbf74d937f8218')
})
