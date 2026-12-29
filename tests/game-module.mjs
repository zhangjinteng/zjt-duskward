import { globSync, readFileSync } from 'node:fs'
import { parse, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { DUSKWARD_BASELINE: baseline, DUSKWARD_DIST: dist } = process.env
if (baseline && dist) throw new Error('Choose either DUSKWARD_BASELINE or DUSKWARD_DIST')

// Fail on missing or ambiguous output so a broken build cannot pass via src/.
export function gameModule(source, original, extract, suffix = '') {
  if (dist) {
    const { dir, name } = parse(source)
    const folder = resolve(dist, 'play', dir)
    const files = globSync(name + '-????????.js', { cwd: folder })
    if (files.length !== 1) throw new Error(`Expected one built module for ${source}, found ${files.length}`)
    return import(pathToFileURL(resolve(folder, files[0])).href + suffix)
  }
  if (baseline) {
    const file = resolve(baseline, 'play', original)
    if (!extract) return import(pathToFileURL(file).href + suffix)
    const code = extract(readFileSync(file, 'utf8'))
    return import('data:text/javascript,' + encodeURIComponent(code))
  }
  return import(new URL('../src/' + source + suffix, import.meta.url))
}
