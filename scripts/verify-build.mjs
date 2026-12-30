// Run from any directory after vite build. Only reads build and source files.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { parseAst } from 'vite'
import { moduleEntries } from './module-entries.mjs'

// Ask V8 to parse and link ESM (including named exports) without running the game.
if (!vm.SourceTextModule && !process.execArgv.includes('--experimental-vm-modules')) {
  const child = spawnSync(process.execPath, [
    '--experimental-vm-modules', '--disable-warning=ExperimentalWarning', fileURLToPath(import.meta.url),
  ], { stdio: 'inherit' })
  if (child.error) throw child.error
  process.exit(child.status ?? 1)
}

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const assets = join(root, 'public')
const readText = file => readFileSync(join(dist, file), 'utf8')

function inventory(base) {
  const files = new Set()
  for (const entry of readdirSync(base, { recursive: true, withFileTypes: true })) {
    const file = relative(base, join(entry.parentPath, entry.name)).split(sep).join('/')
    assert(!entry.name.startsWith('.') && !/[\\\r\n]/.test(file), 'Hidden or unsafe path: ' + file)
    assert(entry.isFile() || entry.isDirectory(), 'Link or special file: ' + file)
    if (entry.isFile()) files.add(file)
  }
  return files
}

const output = inventory(dist)
const source = inventory(assets)
const sums = new Map()
const checksum = createHash('sha256')
let byteCount = 0

// Match "find * -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum" in dist.
const sorted = [...output].sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)))
for (const file of source) assert(output.has(file), 'Missing public asset: ' + file)
for (const file of sorted) {
  const data = readFileSync(join(dist, file))
  if (source.has(file)) {
    assert(/^(?:crest\.svg|(?:app|art|assets|fonts|play)\/.+\.(?:svg|webp|jpg|png|ttf|pack|mp3|json|webmanifest))$/.test(file),
      'Unexpected public file: ' + file)
    assert(data.equals(readFileSync(join(assets, file))), 'Asset differs from public: ' + file)
  } else {
    assert(file === 'index.html' || /^play\/.+-[\w-]{8}\.(?:js|css)$/.test(file),
      'Unexpected file in dist: ' + file)
  }
  assert(!/(?:^|\/)(?:src|tests|node_modules|scripts|package\.json|tsconfig\.json)(?:\/|$)/.test(file),
    'Development file in dist: ' + file)
  const hash = createHash('sha256').update(data).digest('hex')
  checksum.update(hash + '  ' + file + '\n')
  sums.set(file, { hash, size: data.length })
  byteCount += data.length
}

const html = readText('index.html')
const injected = [...html.matchAll(/<script\b[^>]*\bid=["']solo-assets["'][^>]*>([\s\S]*?)<\/script>/gi)]
assert.equal(injected.length, 1, 'Expected one embedded solo-assets manifest')
assert(/\btype=["']application\/json["']/.test(injected[0][0]), 'Unexpected manifest type')
const manifest = JSON.parse(injected[0][1])
const original = JSON.parse(readFileSync(join(root, 'src/config/solo-assets.json'), 'utf8'))
// A plain deep equality comparison would not catch reordered keys. Groups use indices.
assert(JSON.stringify(original) === JSON.stringify(manifest), 'Embedded manifest changed content or order')
const files = Object.entries(manifest.files)
const packs = new Set()
for (const [path, [id, size]] of files) {
  const file = 'play/' + id + path
  const actual = sums.get(file)
  assert(actual, 'Missing manifest asset: ' + file)
  assert.equal(actual.size, size, 'Manifest size mismatch: ' + file)
  assert.equal(actual.hash.slice(0, 16), id, 'Manifest digest mismatch: ' + file)
  if (path.endsWith('.pack')) packs.add(file)
}
for (const file of output) {
  if (file.endsWith('.pack')) assert(packs.has(file), 'Unlisted pack: ' + file)
}
for (const [name, indices] of Object.entries(manifest.groups)) {
  assert(indices.every(index => Number.isInteger(index) && index >= 0 && index < files.length),
    'Invalid manifest group: ' + name)
}

const origin = 'https://build.invalid'
function resolveFile(from, href) {
  const url = new URL(href, origin + '/' + from)
  assert.equal(url.origin, origin, 'Unexpected remote dependency in ' + from + ': ' + href)
  const file = decodeURIComponent(url.pathname.slice(1)) || 'index.html'
  assert(output.has(file), 'Broken link in ' + from + ': ' + href)
  return file
}

const entries = new Set()
const initialScripts = new Set()
const styles = new Set()
for (const [tag] of html.matchAll(/<(?:script|link|img|source|video|audio|meta)\b[^>]*>/gi)) {
  const href = tag.match(/\b(?:src|href|poster)=["']([^"']+)["']/i)?.[1]
    ?? (/\b(?:og|twitter):image/.test(tag) && tag.match(/\bcontent=["']([^"']+)["']/i)?.[1])
  if (!href || href.startsWith('data:')) continue
  const file = resolveFile('index.html', href)
  if (tag.startsWith('<script')) {
    assert(tag.includes('type="module"') && file.endsWith('.js'), 'Unexpected script: ' + tag)
    entries.add(file)
  }
  if (file.endsWith('.js') || file.endsWith('.css')) {
    assert(html.indexOf(tag) < injected[0].index, 'Late startup tag: ' + file)
    if (file.endsWith('.js')) initialScripts.add(file)
  }
  if (tag.includes('rel="stylesheet"')) styles.add(file)
  if (tag.includes('rel="manifest"')) {
    for (const icon of JSON.parse(readText(file)).icons) resolveFile(file, icon.src)
  }
}
assert.equal(entries.size, 1, 'Expected a single game entry point')
const [main] = entries
assert(/^play\/main-/.test(main), 'Missing game entry script')
assert(styles.size, 'Missing game stylesheet')

for (const file of styles) {
  const css = readText(file)
  assert(file.endsWith('.css') && css.length > 0, 'Invalid stylesheet: ' + file)
  for (const [, href] of css.matchAll(/url\(\s*["']?([^"'()\s]+)["']?\s*\)/gi)) {
    if (href.startsWith('data:') || href.startsWith('#')) continue
    const asset = resolveFile(file, href)
    assert(sums.get(asset).size > 0, 'Empty CSS asset: ' + asset)
  }
}

const modules = new Map()
let importCount = 0
function getModule(file) {
  if (modules.has(file)) return modules.get(file)
  const code = readText(file)
  assert(file.endsWith('.js') && code.length > 0, 'Invalid game module: ' + file)
  const module = new vm.SourceTextModule(code, { identifier: file })
  modules.set(file, module)
  // V8 links only static imports. Queue Vite's literal lazy imports independently.
  for (const [, href] of code.matchAll(/\bimport\s*\(\s*["']([^"']+)["']/g)) {
    entries.add(resolveFile(file, href))
    importCount++
  }
  for (const [, href] of code.matchAll(/["'](play\/[\w./-]+\.(?:css|js))["']/g)) {
    resolveFile('index.html', href) // Vite preload paths are relative to the base URL.
  }
  return module
}

for (const file of entries) {
  const module = getModule(file)
  if (module.status === 'unlinked') {
    await module.link((href, from) => {
      assert(/^(?:\.\.?\/|\/)/.test(href), 'Bare module import in ' + from.identifier + ': ' + href)
      return getModule(resolveFile(from.identifier, href))
    })
  }
  if (file === main) {
    // The first link visits static imports only. Keep every one discoverable
    // from the head, and avoid dragging either rendering engine into the menu.
    assert.deepEqual(initialScripts, new Set(modules.keys()), 'Startup preloads and static graph differ')
    const bytes = [...initialScripts].reduce((sum, path) => sum + sums.get(path).size, 0)
    // Preserve the request count and uncompressed boot budget of 61068b4.
    assert(initialScripts.size <= 3 && bytes <= 176820, 'Startup module budget exceeded')
    console.log('Startup:', initialScripts.size, 'JS requests,', bytes, 'bytes')
  }
}

// Named API entries may be standalone Rollup facades. Accept only declarative
// re-exports from the linked game graph, never a separate copy of executable code.
const live = new Set(modules.keys())
for (const source of moduleEntries) {
  const prefix = 'play/' + source.slice(0, -3) + '-'
  const matches = sorted.filter(path => path.startsWith(prefix) && /^[\w-]{8}\.js$/.test(path.slice(prefix.length)))
  assert.equal(matches.length, 1, 'Expected one production API for ' + source)
  const [file] = matches
  if (live.has(file)) continue
  const { body } = parseAst(readText(file))
  assert(body.some(node => node.type === 'ExportNamedDeclaration'), 'Empty facade: ' + file)
  for (const node of body) {
    assert(node.type === 'ImportDeclaration' ||
      (node.type === 'ExportNamedDeclaration' && !node.declaration), 'Non-facade code: ' + file)
  }
  await getModule(file).link(href => {
    const target = resolveFile(file, href)
    assert(live.has(target), 'Facade must reference a live module: ' + target)
    return modules.get(target)
  })
}
for (const file of output) {
  if (file.endsWith('.js')) assert(modules.has(file), 'Unreachable JS module: ' + file)
  if (file.endsWith('.css')) assert(styles.has(file), 'Unreachable stylesheet: ' + file)
}

console.log('Verified', source.size, 'public files,', files.length, 'manifest entries,', packs.size, 'packs')
console.log('Linked', modules.size, 'JS modules,', importCount, 'dynamic imports,', styles.size, 'stylesheets')
console.log('dist:', output.size, 'files,', byteCount, 'bytes')
console.log('SHA256SUMS SHA-256:', checksum.digest('hex'))
