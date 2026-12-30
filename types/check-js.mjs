// Full program so calls across room, combat and rendering modules are checked together.
// The two bundled Three.js builds provide symbols but aren't application source.
import ts from 'typescript'
import { globSync, readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
process.chdir(root)
const vendor = new Set(['src/vendor/three-webgl.js', 'src/vendor/three-webgpu.js'])
const sources = globSync('src/**/*.js')
  .map((path) => path.replaceAll('\\', '/'))
  .sort()
const js = sources.filter((path) => !vendor.has(path))
if (!js.length || [...vendor].some((path) => !sources.includes(path))) throw new Error('Unexpected JS source tree')
const { compilerOptions } = JSON.parse(readFileSync('tsconfig.json', 'utf8'))
const { target, module, lib, moduleResolution, types, allowImportingTsExtensions } = compilerOptions
const config = ts.parseJsonConfigFileContent(
  {
    compilerOptions: {
      target,
      module,
      lib: [...lib, 'ES2024.Collection'],
      moduleResolution,
      types,
      allowImportingTsExtensions,
      noEmit: true,
      allowJs: true,
      checkJs: true,
      strict: true,
      isolatedModules: true,
      verbatimModuleSyntax: true,
      erasableSyntaxOnly: true,
    },
    include: ['src/**/*.ts', 'types/*.ts', ...js],
  },
  ts.sys,
  root,
)
const program = ts.createProgram(config.fileNames, config.options)
const errors = [...config.errors, ...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics()]
// Explicit JSDoc escape hatches can disappear from the emitted public API.
// Inspect the parsed tags too, without matching strings such as seizes: 'any'.
function rejectExplicitAny(file) {
  function visit(node) {
    if (node.kind === ts.SyntaxKind.AnyKeyword || node.kind === ts.SyntaxKind.JSDocAllType) {
      const { line } = file.getLineAndCharacterOfPosition(node.getStart(file))
      throw new Error(`Explicit any in ${file.fileName}:${line + 1}`)
    }
    for (const doc of node.jsDoc ?? []) visit(doc)
    ts.forEachChild(node, visit)
  }
  visit(file)
}

const counts = new Map()
for (const path of js) {
  const file = program.getSourceFile(path)
  if (!file) throw new Error('Missing JS module ' + path)
  if (/@ts-(?:ignore|nocheck|expect-error)\b/.test(file.text)) throw new Error('Type suppression in ' + path)
  rejectExplicitAny(file)
  const diagnostics = [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)]
  if (diagnostics.length) counts.set(relative(root, file.fileName), diagnostics.length)
  errors.push(...diagnostics)
}
if (process.argv.includes('--summary')) {
  for (const [path, count] of counts) console.log(path, count)
} else if (errors.length) {
  console.error(
    ts.formatDiagnostics(errors, {
      getCanonicalFileName: (file) => file,
      getCurrentDirectory: () => root,
      getNewLine: () => '\n',
    }),
  )
}
console.log(
  'strict + checkJs',
  js.length,
  'JS modules checked,',
  counts.size,
  'with diagnostics,',
  errors.length,
  'errors',
)
if (errors.length) process.exitCode = 1
