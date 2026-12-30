import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import test from 'node:test'
import manifest from '../src/config/solo-assets.json' with { type: 'json' }
import { gameModule } from './game-module.mjs'

// Both renderers consume the same bone palette. Exercise the real packs and
// animation code, replacing only the network and browser image decoder.
test('奥尔斯独立动作跳过旧姿态包，逐帧保持骨骼矩阵、挂点和战斗状态', {
  skip: !!process.env.DUSKWARD_BASELINE,
}, async t => {
  const { registerSoloClasses } = await gameModule('characters/solo.js')
  const { a: WardenBattle, b: createWarden } = await gameModule('bosses/warden-simulation.js')
  const { f: loadMotion } = await gameModule('animation/hammer.js')
  const { f: loadCast } = await gameModule('animation/skeleton.js')
  const { C: bindPose } = await gameModule('effects/brush-strokes.js')
  const { qe: TextureLoader } = await gameModule('vendor/three-webgl.js')
  registerSoloClasses()
  const root = process.env.DUSKWARD_DIST || 'public'
  const requests = []
  t.mock.method(globalThis, 'fetch', async path => {
    requests.push(path)
    const [hash] = manifest.files[path]
    return new Response(await readFile(resolve(root, 'play', hash + path)))
  })
  t.mock.method(TextureLoader.prototype, 'loadAsync', async path => ({ path }))

  const legacy = '/assets/cast/boss.poses.pack'
  const oldCast = await loadCast()
  assert.ok(requests.includes(legacy))
  assert.ok(oldCast.boss.length > 0)
  requests.length = 0
  const [motion, cast] = await Promise.all([
    loadMotion(),
    loadCast(null, null, { albedo: 'boss-albedo-compact' }, { standaloneBoss: true }),
  ])
  assert.equal(cast.boss, null)
  assert.ok(!requests.includes(legacy))
  assert.ok(requests.includes('/app/motions/hammer-unreal/ors-hammerfall.pack'))
  assert.ok(requests.includes('/app/motions/hammer-unreal/ors-moves.pack'))
  assert.equal(cast.textures.boss.albedo.path, '/assets/cast/boss-albedo-compact.jpg')
  assert.deepEqual(cast.meta.boss, oldCast.meta.boss)

  function actor(data, tier, weapon, reduced) {
    const battle = new WardenBattle(tier, weapon, null, opts => createWarden({ ...opts, seed: 927 }))
    const sample = bindPose(data.meta.boss, data.boss, null, motion(battle, reduced))
    const matrices = new Float32Array(data.meta.boss.count * 12)
    const bytes = Buffer.from(matrices.buffer)
    return { battle, bytes, draw: dt => sample(battle.boss, dt, matrices, 0) }
  }

  for (const [tier, weapon, reduced, result] of [
    ['easy', 'sword-shield', false, '胜利'],
    ['nightmare', 'nodachi', true, '战败'],
  ]) {
    const before = actor(oldCast, tier, weapon, reduced)
    const after = actor(cast, tier, weapon, reduced)
    const phases = new Set()
    const clips = new Set()
    // Include idle at tick zero, hit stop, transitions and post-result animation.
    for (let tick = 0; tick <= 1800; tick++) {
      for (const { battle, draw } of [before, after]) {
        const input = weapon === 'sword-shield'
          ? { attack: true, skills: battle.unit.energy >= 1 ? [{ action: 'ult' }] : [] }
          : { x: 0, z: 0, skills: [] }
        if (tick) battle.step(1 / 60, input)
        draw(tick ? 1 / 60 : 0)
      }
      const label = tier + ' @ ' + tick
      assert.ok(before.bytes.equals(after.bytes), 'palette ' + label)
      assert.deepEqual(after.battle.boss, before.battle.boss, 'anchors ' + label)
      phases.add(after.battle.boss.phase)
      clips.add(after.battle.boss.clip)
    }
    assert.equal(after.battle.result, result)
    assert.equal(after.battle.combat.digest(), before.battle.combat.digest())
    assert.ok(clips.has('hammer_idle'))
    if (result === '胜利') {
      assert.deepEqual([...phases], [1, 2, 3])
      assert.ok(clips.has('hammer_die') && clips.has('hammer_die_loop'))
    }
  }
})
