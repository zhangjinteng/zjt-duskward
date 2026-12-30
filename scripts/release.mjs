// Publish a verified static tree without checking out another branch over the working tree.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
const source = git('rev-parse', 'HEAD')
const releaseRef = 'refs/heads/release'
const initial = '53935be0edc8ea7e2b0c1708676e5c5ea7088970'
const publish = process.argv.includes('--push')
const sameRelease = process.argv.includes('--same-release')
if (sameRelease && !publish) throw new Error('--same-release requires --push')

function checkSource() {
  if (git('branch', '--show-current') !== 'main' || git('rev-parse', 'HEAD') !== source ||
      git('status', '--porcelain', '--untracked-files=all')) {
    throw new Error('Run from a clean main branch with all source changes committed')
  }
}
checkSource()
execFileSync('npm', ['run', 'verify'], { cwd: root, stdio: 'inherit' })
checkSource()

// The temporary index contains dist/ only, with no access to the real staging area.
const temp = mkdtempSync(join(tmpdir(), 'duskward-release-'))
try {
  const cwd = join(root, 'dist')
  const env = {
    ...process.env,
    GIT_DIR: git('rev-parse', '--absolute-git-dir'),
    GIT_WORK_TREE: cwd,
    GIT_INDEX_FILE: join(temp, 'index'),
  }
  const stage = (...args) => execFileSync('git', args, { cwd, env, encoding: 'utf8' }).trim()
  stage('read-tree', '--empty')
  stage('add', '--force', '--all', '--', '.')
  const tree = stage('write-tree')
  console.log('Source:', source, 'Static tree:', tree)
  if (publish) {
    const remote = git('ls-remote', '--heads', 'origin', releaseRef)
    if (remote) git('fetch', '--no-tags', 'origin', releaseRef)
    const parent = remote ? remote.split(/\s+/)[0] : initial
    const previous = git('rev-parse', parent + '^{tree}')
    if (sameRelease && (!remote || tree !== previous)) {
      throw new Error('Expected unchanged origin/release tree ' + previous + ', built ' + tree)
    }
    const commit = tree === previous ? parent :
      git('commit-tree', tree, '-p', parent, '-m', 'Build Duskward from ' + source)
    checkSource()
    // Both refs advance together, or neither one moves. Never force a non-fast-forward update.
    git('push', '--atomic', 'origin', source + ':refs/heads/main', commit + ':' + releaseRef)
    console.log('Published release:', commit)
  }
} finally {
  rmSync(temp, { recursive: true, force: true })
}
