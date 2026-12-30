// Regenerate private source maps for an already-built distribution. Fail if
// changing the map setting or editing the source would change the shipped JS.
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const outDir = resolve(root, '.work/debug/map-build')
const dist = resolve(root, 'dist')
const scripts = dir => globSync('play/**/*.js', { cwd: dir }).sort()
const files = scripts(dist)
assert(files.length, 'Build dist first')
assert.equal(globSync('**/*.map', { cwd: dist }).length, 0, 'Do not publish source maps')

await build({ root, logLevel: 'error', build: { copyPublicDir: false, sourcemap: 'hidden', outDir } })
assert.deepEqual(scripts(outDir), files)
let withMappings = 0
for (const path of files) {
  const code = readFileSync(resolve(outDir, path))
  assert(code.equals(readFileSync(resolve(dist, path))), 'Stale distribution for ' + path)
  const map = JSON.parse(readFileSync(resolve(outDir, path + '.map'), 'utf8'))
  assert.equal(map.version, 3)
  if (map.mappings) {
    assert(map.sources.length > 0 && map.sources.length === map.sourcesContent.length)
    withMappings++
  }
}
assert(withMappings > 0)
console.log('Verified', files.length, 'scripts against dist,', withMappings, 'nonempty maps under .work/debug/map-build')
