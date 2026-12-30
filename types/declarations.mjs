// Optional editor output. This script never runs in the game build.
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = fileURLToPath(new URL('../', import.meta.url))
process.chdir(root)
const base = join(root, '.work/typecheck')
const finalDir = join(base, 'declarations')
const local = (path) => relative(root, path).split(sep).join('/')
const config = ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile)
if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'))

function check(diagnostics) {
  if (diagnostics.length)
    throw new Error(
      ts.formatDiagnostics(diagnostics, {
        getCanonicalFileName: (file) => file,
        getCurrentDirectory: () => root,
        getNewLine: () => '\n',
      }),
    )
}

// Map a module and a distinctive destructured property to its option contract.
// Require exact matches so future renames cannot silently skip an annotation.
const optionsByModule = {
  'src/audio/mixer.js': { fighterVoice: 'AudioOptions' },
  'src/combat/damage.js': { sprint: 'PlantOptions' },
  'src/effects/brush-strokes.js': { gravity: 'BurstOptions', joints: 'PropOptions' },
  'src/effects/particles.js': { weaponFX: 'ParticleOptions' },
  'src/input/controller.js': { initial: 'ControllerOptions' },
  'src/input/gamepad-bindings.js': { profile: 'BindingsOptions' },
  'src/input/keyboard.js': { profile: 'KeyboardOptions' },
  'src/rendering/camera.js': { arenaLimit: 'CameraOptions' },
  'src/rendering/gpu-pipeline.js': { findLamp: 'LightOptions' },
  'src/ui/armory.js': { inspect: 'SkillButtonOptions' },
  'src/ui/hud.js': { reduced: 'HudOptions' },
  'src/ui/key-dialog.js': { onCapture: 'DialogOptions' },
}

const localAliases = {
  'src/audio/playback.js': ['gain'],
  'src/skills/weapon-motions.js': ['voice', 'pitch'],
  'src/bosses/lion/camera.js': ['gap', 'priority', 'resonant', 'hold'],
}

const webgpu = 'src/vendor/three-webgpu.js'
function memoryView(path, source) {
  const module = local(path)
  // TS9006 needs names for two real bound WebXR handlers. Their public
  // declarations below are type-only. The actual JS exports never change.
  if (module === webgpu) return source + '\nexport { GN, IN };\n'
  const contracts = optionsByModule[module] ?? {}
  const fields = /^src\/skills\/weapon-motions\/[^/]+\.js$/.test(module)
    ? localAliases['src/skills/weapon-motions.js']
    : localAliases[module] ?? []
  if (!fields.length && !Object.keys(contracts).length) return source
  const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  const edits = []
  const matched = new Set()
  function visit(node) {
    if (
      ts.isParameter(node) &&
      ts.isObjectBindingPattern(node.name) &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer) &&
      !node.initializer.properties.length
    ) {
      for (const element of node.name.elements) {
        const key = (element.propertyName ?? element.name).getText(file)
        if (!Object.hasOwn(contracts, key)) continue
        if (matched.has(key)) throw new Error('Ambiguous option ' + module + ' ' + key)
        matched.add(key)
        const annotation = "/** @type {import('../../types/options.ts')." + contracts[key] + '} */ ({})'
        edits.push([node.initializer.getStart(file), node.initializer.end, annotation])
      }
    }
    // TS 5.9 can incorrectly export function-local parameter names from
    // nested namespaces. Retain the initializer type without changing its value.
    if (
      (ts.isPropertyAssignment(node) || ts.isShorthandPropertyAssignment(node)) &&
      ts.isIdentifier(node.name) &&
      fields.includes(node.name.text)
    ) {
      const shorthand = ts.isShorthandPropertyAssignment(node)
      const value = shorthand ? node.name : node.initializer
      if (ts.isIdentifier(value)) {
        const text = value.getText(file)
        const field = shorthand ? text + ': ' : ''
        edits.push([
          value.getStart(file),
          value.end,
          field + '/** @type {typeof ' + text + '} */ (' + text + ')',
        ])
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  for (const key of Object.keys(contracts))
    if (!matched.has(key)) throw new Error('Unmatched option ' + module + ' ' + key)
  for (const [start, end, expression] of edits.sort((a, b) => b[0] - a[0]))
    source = source.slice(0, start) + expression + source.slice(end)
  return source
}

// Anonymous class declarations otherwise contain colliding synthetic fields
// for private #names inherited from different JS classes. These are not JS keys.
function publicDeclarations(path, source) {
  if (!source.includes('__#private@#')) return source
  const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest)
  const edits = []
  function visit(node) {
    if (
      (ts.isPropertySignature(node) || ts.isMethodSignature(node)) &&
      ts.isStringLiteral(node.name) &&
      node.name.text.startsWith('__#private@#')
    ) {
      edits.push([node.pos, node.end])
      return
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  for (const [start, end] of edits.reverse()) source = source.slice(0, start) + source.slice(end)
  return source
}

function emit(outDir) {
  const parsed = ts.parseJsonConfigFileContent(
    {
      ...config.config,
      include: ['src/**/*.js', 'src/**/*.ts', 'types/index.ts'],
    },
    ts.sys,
    root,
    {
      rootDir: root,
      outDir,
      declaration: true,
      emitDeclarationOnly: true,
      noEmit: false,
      noEmitOnError: true,
      declarationMap: false,
    },
  )
  check(parsed.errors)
  const host = ts.createCompilerHost(parsed.options)
  const read = host.readFile.bind(host)
  host.readFile = (path) => {
    const source = read(path)
    return source === undefined ? source : memoryView(path, source)
  }
  const program = ts.createProgram(parsed.fileNames, parsed.options, host)
  const modules = new Map()
  const result = program.emit(
    undefined,
    (path, text, _bom, _error, sources) => {
      if (!path.endsWith('.d.ts') || sources?.length !== 1) throw new Error('Unexpected emit ' + path)
      const source = local(sources[0].fileName)
      if (source === webgpu) {
        text = text.replace(/^export (function|class) (GN|IN)\b/gm, 'declare $1 $2')
        text += '\nexport type { GN, IN };\n'
      }
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, publicDeclarations(path, text))
      modules.set(source, path)
    },
    undefined,
    true,
  )
  check(result.diagnostics)
  if (result.emitSkipped) throw new Error('Declaration output skipped')
  const missing = parsed.fileNames.map(local).filter((file) => !file.endsWith('.d.ts') && !modules.has(file))
  if (missing.length) throw new Error('Missing declarations for ' + missing.join(', '))
  return { modules, options: parsed.options }
}

function verify(outDir, { modules, options }) {
  // Reparse all emitted files as an independent consumer. In particular do not
  // reuse the game's skipLibCheck, which would mask errors inside a .d.ts file.
  const consumer = {
    ...options,
    noEmit: true,
    emitDeclarationOnly: false,
    skipLibCheck: false,
    allowJs: false,
  }
  const host = ts.createCompilerHost(consumer)
  const read = host.readFile.bind(host)
  const test = join(outDir, 'types/contracts.test.ts')
  // Run the same positive and negative examples against emitted interfaces.
  // Relative imports resolve only inside the staging directory.
  host.readFile = (path) => read(path === test ? join(root, 'types/contracts.test.ts') : path)
  const program = ts.createProgram([...modules.values(), test], consumer, host)
  check(ts.getPreEmitDiagnostics(program))
  const rows = []
  for (const [source, path] of modules) {
    const file = program.getSourceFile(path)
    if (!file) throw new Error('Unreadable declaration ' + path)
    let any = 0
    function count(node) {
      if (node.kind === ts.SyntaxKind.AnyKeyword) any++
      ts.forEachChild(node, count)
    }
    count(file)
    const scope = source.startsWith('types/')
      ? 'contracts'
      : source.startsWith('src/vendor/')
        ? 'vendor'
        : source.endsWith('.ts')
          ? 'typescript'
          : 'javascript'
    rows.push({ source, declaration: relative(outDir, path).split(sep).join('/'), scope, any })
  }
  rows.sort((a, b) => a.source.localeCompare(b.source, 'en'))
  function stats(subset) {
    return {
      modules: subset.length,
      modulesWithAny: subset.filter((row) => row.any > 0).length,
      anyKeywords: subset.reduce((sum, row) => sum + row.any, 0),
    }
  }
  const summary = {
    business: stats(rows.filter((row) => row.scope === 'javascript' || row.scope === 'typescript')),
  }
  for (const group of ['typescript', 'javascript', 'contracts', 'vendor'])
    summary[group] = stats(rows.filter((row) => row.scope === group))
  // Limit inferred any per module. New modules and all typed code start at zero.
  // A reduction in one declaration must never hide a regression in another.
  const limits = JSON.parse(readFileSync(join(root, 'types/any-budget.json'), 'utf8'))
  const regressions = []
  for (const { source, scope, any } of rows) {
    if (scope === 'vendor') continue
    const limit = scope === 'javascript' ? limits[source] ?? 0 : 0
    if (!Number.isSafeInteger(limit) || limit < 0 || any > limit)
      regressions.push(source + ' exposes ' + any + ' any keywords (limit ' + limit + ')')
  }
  if (regressions.length) throw new Error(regressions.join('\n'))
  const report = { typescript: ts.version, summary, modules: rows }
  writeFileSync(join(outDir, 'coverage.json'), JSON.stringify(report, null, 2) + '\n')
  return summary
}

mkdirSync(base, { recursive: true })
const staging = mkdtempSync(join(base, 'declarations-'))
try {
  const summary = verify(staging, emit(staging))
  rmSync(finalDir, { force: true, recursive: true })
  renameSync(staging, finalDir)
  console.table(summary)
  console.log(local(resolve(finalDir, 'coverage.json')))
} finally {
  rmSync(staging, { force: true, recursive: true })
}
