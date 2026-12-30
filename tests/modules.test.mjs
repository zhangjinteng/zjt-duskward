import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { globSync, readFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { test } from 'node:test'
import { parseAst } from 'rollup/parseAst'
import { gameModule } from './game-module.mjs'

if (!process.env.DUSKWARD_BASELINE) {
  test('拆分后公开战斗入口和角色装配入口保持兼容', async () => {
    for (const [file, names] of [
      ['bosses/morrow.js', ['createEncounter', 'createMorrowReadout']],
      ['bosses/lion.js', ['createEncounter', 'createLionReadout']],
      ['characters/wardrobe.js', ['a', 'b', 'c', 'd', 'e']],
    ]) {
      const api = await gameModule(file)
      assert.deepEqual(Object.keys(api).sort(), names.slice().sort())
      for (const name of names) assert.equal(typeof api[name], 'function')
    }
  })
}

if (!process.env.DUSKWARD_DIST && !process.env.DUSKWARD_BASELINE) {
  test('业务模块不重新堆积为大文件', () => {
    for (const file of globSync('src/**/*.js')) {
      if (file.startsWith('src/vendor/')) continue
      const lines = readFileSync(file, 'utf8').trimEnd().split('\n')
      assert.ok(lines.length <= 4000, 'Split a new responsibility out of ' + file)
    }
  })

  // Internal modules must stay reachable from their public entry, without back edges.
  for (const entry of ['bosses/morrow', 'bosses/lion', 'scenes/environment', 'characters/wardrobe', 'skills/weapon-motions', 'effects/brush-strokes']) {
    test(entry + ' 子模块按职责拆分且不形成循环依赖', () => {
      const directory = 'src/' + entry
      const pending = new Set()
      const seen = new Set()
      function walk(file) {
        assert(!pending.has(file), 'Circular dependency: ' + [...pending, file].join(' → '))
        if (seen.has(file)) return
        seen.add(file)
        pending.add(file)
        const body = readFileSync(file, 'utf8')
        for (const node of parseAst(body).body) {
          if (!node.source) continue
          const target = join(dirname(file), node.source.value)
          assert(target !== directory + '.js', 'Internal import of public entry from ' + file)
          if (target.startsWith(directory + '/') && target.endsWith('.js')) walk(target)
        }
        pending.delete(file)
      }
      walk(directory + '.js')
      for (const file of globSync(directory + '/**/*.js')) assert(seen.has(file), 'Detached module ' + file)
    })
  }

  test('随包图形引擎只新增类型注释', () => {
    for (const [name, baseline] of Object.entries({
      webgl: 'f9ec9f76a0303754d02790188de410b2585e2b18557b2e925b099dbba09c189f',
      webgpu: '0023b3eb79dda9dff15f1dcbc3855e426f96dd7464247860737948c45be53a7b',
    })) {
      const code = readFileSync('src/vendor/three-' + name + '.js', 'utf8')
      const stripped = code.replaceAll(/\/\*\* @type \{(?:typeof import\('three(?:\/(?:webgpu|tsl))?'\)\.\w+|import\('\.\.\/\.\.\/types\/platform\.ts'\)\.Wgsl(?:Factory|NodeConstructor)|\d+|"[\w-]+")\} \*\/ /g, '')
      assert.equal(createHash('sha256').update(stripped).digest('hex'), baseline)
    }
  })

  test('物理声明对应游戏内的实际类与原型', async () => {
    const cannon = await import('cannon-es')
    let count = 0
    for (const file of globSync('src/bosses/lion/physics-*.js')) {
      const runtime = await import('../' + file)
      const code = readFileSync(file, 'utf8')
      const links = code.matchAll(/@type \{(LocalConstructor<)?typeof import\('cannon-es'\)\.(\w+)(>?)\} \*\/ (\w+) = class/g)
      for (const [, prefix, type, suffix, key] of links) {
        const local = ['Ray', 'Equation', 'EventTarget', 'Box'].includes(type)
        assert.equal(prefix, local ? 'LocalConstructor<' : undefined)
        assert.equal(suffix, local ? '>' : '')
        const prototype = Class => Object.getOwnPropertyNames(Class.prototype).sort()
        assert.deepEqual(prototype(runtime[key]), prototype(cannon[type]), basename(file) + ' ' + type)
        count++
      }
    }
    assert.equal(count, 26)
  })

  test('战斗光与技能表面只提交本帧笔触，空帧清除上次绘制范围', async () => {
    const { Ct: Light, fe: Surface } = await import('../src/effects/brush-strokes/buffers.js')
    const { Xc: Scene, se: Camera, Ic: Vector } = await import('../src/vendor/three-webgl.js')
    for (const Batch of [Light, Surface]) {
      const batch = new Batch(new Scene())
      const camera = new Camera()
      batch.begin(camera, 1.5)
      batch.flare(new Vector(0, 1, 0), 1, 1, [1, 0.5, 0], 1)
      batch.end()
      const { mesh, buffer } = batch
      assert.equal(mesh.material.uniforms.clock.value, 1.5)
      assert.equal(mesh.visible, true)
      assert.equal(mesh.geometry.drawRange.count, 6)
      assert.equal(buffer.stride, 10)
      assert.equal(buffer.updateRanges[0].count, 40)
      assert.equal(mesh.material.side, 2)
      assert.equal(buffer.usage, 35048)
      assert.equal(mesh.material.blending, Batch === Light ? 2 : 5)
      batch.begin(camera, 1.6)
      batch.end()
      assert.equal(mesh.visible, false)
      assert.equal(mesh.geometry.drawRange.count, 0)
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  })

  test('莫罗回响在落印前预警，按记录时刻触发且只计一次闪避', async () => {
    const { createEchoRecorder, onCrossingPath } = await import('../src/bosses/morrow/traversal-math.js')
    assert.equal(onCrossingPath(-4.3, 17.4, 0), false)
    assert.equal(onCrossingPath(2, 144, 0), false)
    assert.equal(onCrossingPath(2, 144, 2), true)
    const action = {
      player: { x: 1, y: 0, yaw: 0, clip: 'run', loop: true, time: 0, dashing: false },
      d: 30, recordTime: 0, echoTime: 0, hazards: [], approach: { dodges: 0 },
    }
    const cues = []
    const tape = createEchoRecorder(action, cue => cues.push(cue), () => assert.fail('Unexpected fall'))
    tape.record(1, false)
    action.player.x = 2
    tape.record(1, true)
    action.d += 56
    action.player.dashing = true
    tape.replay(0.74)
    assert.equal(action.hazards.length, 0)
    tape.replay(0.01)
    assert.equal(action.hazards[0].age, -1.25)
    assert.equal(action.echo.x, 1)
    tape.replay(1.25)
    assert.equal(action.echo.x, 2)
    tape.replay(1 / 60)
    assert.deepEqual(cues, ['stamp'])
    assert.equal(action.approach.dodges, 1)
    tape.replay(0.55)
    assert.equal(action.hazards.length, 0)
  })

  test('奥瑞尔抓投释放后 16 个刚体保持有限值且产生有效落地接触', async () => {
    const { createRagdoll } = await import('../src/bosses/lion/ragdoll.js')
    const { ua: arena } = await import('../src/scenes/environment/arena-layout.js')
    const body = createRagdoll({
      point: { x: 0, y: 2, z: 0 }, initialYaw: 0, spin: 0, age: 0, release: 1,
      shake: 0, yaw: 0.3, velocity: 4, lift: 3, side: 1,
    }, arena)
    assert.equal(Object.keys(body.parts).length, 16)
    let landed = false
    for (let i = 0; i < 120; i++) {
      const hit = body.step(1 / 60, null)
      if (hit?.major) {
        assert.ok(hit.weight > 0 && body.parts[hit.part])
        assert.equal(hit.y, arena.floorAt(hit.x, hit.z))
        landed = true
      }
      for (const { position, quaternion } of Object.values(body.parts)) {
        assert.ok([...position.toArray(), ...quaternion.toArray()].every(Number.isFinite))
      }
    }
    assert.ok(landed)
  })
}
