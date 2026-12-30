// Use the exact production decoder, including DWG1 byte planes. Keep copied
// sources separate from all edits so export can compare individual channels.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { unpackAsset } from '../../src/core/assets.ts'
import manifest from '../../src/config/solo-assets.json' with { type: 'json' }

const dir = fileURLToPath(new URL('../output/cast/input/', import.meta.url))
mkdirSync(dir, {recursive: true})
const records = {}
for(const [path,[hash,size]] of Object.entries(manifest.files)) {
  if (!/^\/assets\/(cast|morrow)\/(index\.json|[^/]+\.jpg|[^/]+\.mesh\.pack|(?:skin|shell|dynamics)\.bin\.pack)$/.test(path)) continue
  const bytes = readFileSync(new URL('../../public/play/' + hash + path, import.meta.url))
  assert.equal(size,bytes.length,path)
  assert.equal(hash,createHash('sha256').update(bytes).digest('hex').slice(0,16),path)
  const name = path.split('/').pop().replace(/\.pack$/, '')
  const data = path.endsWith('.pack') ? Buffer.from(await unpackAsset(new Response(bytes))) : bytes
  writeFileSync(dir + name,data)
  records[name] = {path, hash, size, decoded: createHash('sha256').update(data).digest('hex')}
}
assert.equal(Object.keys(records).filter(p=>p.endsWith('.mesh')).length, 4)
writeFileSync(dir+'sources.json',JSON.stringify(records,null,2)+'\n')
