import test from 'node:test'
import assert from 'node:assert/strict'
import manifest from '../src/config/solo-assets.json' with { type: 'json' }
import { gameModule } from './game-module.mjs'

const check = process.env.DUSKWARD_BASELINE ? test.skip : test
const files = Object.keys(manifest.files)
const catalog = {
  size: path => manifest.files[path]?.[1],
  group: name => manifest.groups[name]?.map(i => files[i]),
}

check('三场战斗优先获取索引，按实际装备选择动作包', async () => {
  const { encounterAssets } = await gameModule('core/preloader.ts')
  const plan = (id, opener) => encounterAssets({
    boss: { id, load() {} },
    tier: 'easy',
    loadout: opener && { opener, sets: [opener] },
  }, catalog)
  assert.deepEqual(encounterAssets({ boss: { id: 'locked' } }, catalog), [])
  for (const id of ['warden', 'lion', 'morrow']) {
    assert.deepEqual(plan(id).slice(0, 2), ['/assets/cast/index.json', '/assets/cast/hero.mesh.pack'])
    for (const weapon of ['bow', 'nodachi', 'gun-sword']) {
      const paths = plan(id, weapon)
      assert.deepEqual(paths.slice(0, 3), [
        '/assets/cast/index.json', '/wardrobe/maps/presets.json', '/assets/cast/hero.mesh.pack',
      ])
      assert.equal(paths.length, new Set(paths).size)
      assert.ok(!paths.includes('/assets/cast/boss.poses.pack'))
      const hands = weapon === 'bow' && id !== 'morrow'
      assert.equal(paths.includes('/assets/cast/hands.poses.pack'), hands)
      assert.equal(paths.includes('/assets/cast/hero.poses.pack'), !hands)
      if (id === 'warden') assert.ok(paths.includes('/app/motions/hammer-unreal/ors-moves.pack'))
    }
  }
})

async function pendingTransfers() {
  const { createAssetLoader } = await gameModule('core/assets.ts')
  const gate = Promise.withResolvers()
  const calls = []
  const loader = createAssetLoader({
    size: () => 1,
    url: path => path,
    request(url, { signal, priority }) {
      calls.push({ url, signal, priority })
      return gate.promise.then(() => {
        signal.throwIfAborted()
        return new Response('x')
      })
    },
  })
  return { loader, calls, finish: gate.resolve }
}

check('职业预览复用预测等待期内的请求，保留前台槽位，出战时填满队列', async () => {
  const { loader, calls, finish } = await pendingTransfers()
  const paths = ['hero', 'boss', 'arena', 'cloth', 'bow']
  loader.retain(paths)
  assert.equal(calls.length, 0)
  const preview = loader.read('hero')
  loader.select(paths)
  assert.equal(loader.read('hero'), preview)
  assert.deepEqual(calls.map(c => c.priority), ['auto', 'low'])
  const bow = loader.read('bow')
  assert.deepEqual(calls.map(c => c.url), ['hero', 'boss', 'bow'])
  let progress
  loader.select(paths, (...counts) => { progress = counts })
  assert.equal(calls.length, 4)
  assert.equal(loader.read('bow'), bow)
  finish()
  await Promise.all(paths.map(path => loader.read(path)))
  assert.deepEqual(progress, [5, 5])
  assert.deepEqual(calls.map(c => c.url), ['hero', 'boss', 'bow', 'arena', 'cloth'])
  loader.clear()
})

check('切换首领时取消过时预测，保留未完成的预览，释放旧数据', async () => {
  const { loader, calls, finish } = await pendingTransfers()
  loader.select(['hero', 'old', 'queued'])
  const hero = loader.read('hero')
  loader.retain(['new'])
  assert.equal(calls[0].signal.aborted, false)
  assert.equal(calls[1].signal.aborted, true)
  assert.equal(loader.read('queued'), undefined)
  const next = loader.read('new')
  loader.clear()
  finish()
  assert.equal(await (await hero).text(), 'x')
  assert.equal(await (await next).text(), 'x')
  assert.equal(loader.read('hero'), undefined)
  assert.equal(loader.read('new'), undefined)
  assert.equal(calls.length, 3)
})
