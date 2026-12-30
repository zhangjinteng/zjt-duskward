// Separate from the web build. Rebuilds the disposable references under output/.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { existsSync } from 'node:fs'

const cwd = fileURLToPath(new URL('../', import.meta.url))
const python = process.env.DUSKWARD_PYTHON ?? resolve(cwd, '.work/blender/bin/python')
const phase = process.argv[2] ?? 'all'
if (!['models', 'motion', 'layers', 'library', 'all'].includes(phase)) throw Error('Use models, motion, layers, library or all')
function run(executable, ...args) {
  console.log('>', executable, ...args)
  execFileSync(executable, args, { cwd, stdio: 'inherit' })
}
const blender = (...args) => run(python, ...args)
const node = (...args) => run(process.execPath, '--experimental-strip-types', ...args)

if (phase === 'library') {
  blender('authoring/motion/rig.py', 'library', '--output', 'authoring/output/motion/library/rig.blend')
  blender('authoring/motion/check_library.py')
  console.log('PASS library')
}
if (phase === 'models' || phase === 'all') {
  node('authoring/cast/decode.mjs')
  blender('authoring/cast/workshop.py', 'build')
  blender('authoring/cast/export.py', '--check', '--probe')
  node('authoring/cast/verify.mjs', '--check')
  node('authoring/glb/assets.mjs', 'prepare')
  blender('authoring/glb/studio.py', 'build')
  blender('authoring/glb/studio.py', 'verify')
  node('--test', 'authoring/glb/assets.test.mjs')
  console.log('PASS models')
}
if (phase === 'motion' || phase === 'all') {
  if (!existsSync(resolve(cwd, 'authoring/output/cast/base.blend'))) {
    throw Error('Generate the reference meshes first with npm run verify:models')
  }
  node('authoring/motion/extract.mjs')
  blender('authoring/motion/rig.py', 'audit')
  blender('authoring/motion/rig.py', 'build')
  blender('authoring/motion/export.py', '--verify')
  node('authoring/motion/pack.mjs', '--verify')
  blender('authoring/motion/test_edit.py')
  console.log('PASS motion')
}

if (phase === 'layers' || phase === 'all') {
  if (!existsSync(resolve(cwd, 'authoring/output/motion/rig.blend'))) {
    throw Error('Run npm run verify:models and npm run verify:motion first')
  }
  blender('authoring/test_sculpt.py')
  blender('authoring/motion/test_layers.py')
  blender('authoring/catalog.py')
  console.log('PASS layers')
}
