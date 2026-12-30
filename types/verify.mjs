import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const cwd = fileURLToPath(new URL('../', import.meta.url))
const run = (...args) => execFileSync(process.execPath, args, { cwd, stdio: 'inherit' })

run('node_modules/typescript/bin/tsc', '--project', 'types/tsconfig.json', '--noEmit')
run('--experimental-strip-types', '--no-experimental-webstorage', '--test', 'types/runtime.test.mjs')
