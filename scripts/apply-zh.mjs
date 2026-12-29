// Optional translation pass. Never run by the game or the build.
import { lstatSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import ts from 'typescript'

const { values: { write, help } } = parseArgs({
  options: { write: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
})
if (help) {
  console.log('node scripts/apply-zh.mjs [--write]\n默认预览 src 中匹配词典的界面文案。加 --write 才会修改源码。')
  process.exit(0)
}

const root = fileURLToPath(new URL('../', import.meta.url))
const src = join(root, 'src')
const dictionary = JSON.parse(readFileSync(new URL('./zh_map.json', import.meta.url), 'utf8'))
for (const [key, value] of Object.entries(dictionary)) {
  // A translated value may never be used as input on the next pass.
  if (!key || !value || typeof value !== 'string' || Object.hasOwn(dictionary, value)) {
    throw new Error('词典条目无效或会重复翻译 ' + JSON.stringify(key))
  }
}

function* sources(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    if (item.isSymbolicLink() || item.name === 'vendor' || item.name === 'shaders') continue
    const path = join(dir, item.name)
    if (item.isDirectory()) yield* sources(path)
    else if (item.isFile() && /\.[jt]s$/.test(item.name) && !item.name.endsWith('.d.ts')) yield path
  }
}

// Common dictionary words (e.g. Home / End) also occur as key codes. Only
// accept direct UI values, never object keys, arbitrary literals or GLSL.
const fields = new Set(['title', 'label', 'description', 'epithet', 'quote', 'copy', 'hint', 'tooltip', 'caption', 'subtitle'])
const properties = new Set(['textContent', 'innerText', 'title', 'placeholder', 'ariaLabel', 'alt'])
const attributes = new Set(['aria-label', 'placeholder', 'alt', 'title'])

function isDisplayText(node) {
  const parent = node.parent
  if (ts.isPropertyAssignment(parent)) {
    return parent.initializer === node && fields.has(parent.name.text)
  }
  if (ts.isBinaryExpression(parent)) {
    return parent.operatorToken.kind === ts.SyntaxKind.EqualsToken && parent.right === node &&
      ts.isPropertyAccessExpression(parent.left) && properties.has(parent.left.name.text)
  }
  if (!ts.isCallExpression(parent)) return false
  const fn = parent.expression
  if (ts.isIdentifier(fn) && fn.text === 'defineBoss') {
    // defineBoss(id, title, epithet, quote, copy, options)
    return parent.arguments.slice(1, 5).includes(node)
  }
  return ts.isPropertyAccessExpression(fn) && fn.name.text === 'setAttribute' &&
    parent.arguments[1] === node && ts.isStringLiteral(parent.arguments[0]) &&
    attributes.has(parent.arguments[0].text)
}

// Collect edits first so a parse error cannot leave a partial translation.
if (!lstatSync(src).isDirectory()) throw new Error('src 必须是项目中的实际目录')
const changes = new Map()
let hits = 0
for (const path of sources(src)) {
  const source = readFileSync(path, 'utf8')
  const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true)
  if (file.parseDiagnostics.length) throw new Error('无法解析 ' + relative(root, path))
  const edits = []
  function visit(node) {
    if (ts.isStringLiteral(node) && Object.hasOwn(dictionary, node.text) && isDisplayText(node)) {
      const start = node.getStart(file)
      const line = file.getLineAndCharacterOfPosition(start).line + 1
      const literal = JSON.stringify(dictionary[node.text])
      console.log(relative(root, path) + ':' + line, node.getText(file), '→', literal)
      edits.push({ start, end: node.end, literal })
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  if (!edits.length) continue
  hits += edits.length
  let output = source
  for (const { start, end, literal } of edits.reverse()) {
    output = output.slice(0, start) + literal + output.slice(end)
  }
  changes.set(path, output)
}

if (write) {
  for (const [path, text] of changes) writeFileSync(path, text, 'utf8')
}
console.log(write ? '已写入' : '仅预览，加 --write 可写入', changes.size, '个文件，匹配', hits, '处文案')
