import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { registerSoloClasses } from '../src/characters/solo.js'
import { c as Library } from '../src/characters/wardrobe.js'
import { weapons, bosses } from '../src/config/roster.js'
import { loadoutRules } from '../src/config/pairs.js'
import { f as displaySkills } from '../src/skills/fusion.js'
import { createLoadout } from '../src/core/loadout.ts'
import { unpackAsset } from '../src/core/assets.ts'
import { createKeyboardBindings } from '../src/input/keyboard.js'
import { createWardenSimulation } from '../src/bosses/warden-simulation.js'
import { combatFrame, presentation, isBoss, warden } from './combat.ts'
import { skillBook, keyboard } from './skills.ts'
import { movement, resolution, loadScene, frameCallbacks, isGraphics } from './rendering.ts'
import { readCast, verifyMesh, verifyMotions, verifyPoses } from './animation.ts'

registerSoloClasses()
const solo = createLoadout(['nodachi'], 'nodachi')
const seed = 927
const orders = new Map([
  [1, 'dash'],
  [60, 'arc'],
  [180, 'guard'],
  [280, 'sky'],
  [350, 'roll'],
])
function input(frame) {
  const action = orders.get(frame)
  return { x: 0, z: frame < 50 ? -1 : 0, attack: frame >= 40, skills: action ? [{ action }] : [] }
}

test('技能面板、双持融合、主副键位和 12 种武器的实战入口', () => {
  assert.equal(Object.keys(weapons).length, 12)
  for (const weapon of Object.keys(weapons)) {
    const { plan, slots, art } = skillBook(weapon)
    assert.equal(plan.skills.length, 9)
    assert.equal(art.length, slots.length)
    assert.ok(slots.every((s, i) => s.weapon === weapon && s.index === i && !s.fusion))
    const sim = warden('easy', createLoadout([weapon], weapon), seed)
    for (let i = 1; i <= 360; i++) assert.equal(sim.step(input(i)).hero.weapon, weapon)
  }
  for (const pair of loadoutRules.pairs) {
    const [a, b] = pair.split('+')
    for (const [primary, secondary] of [
      [a, b],
      [b, a],
    ]) {
      const { slots } = skillBook(primary, displaySkills(primary, secondary))
      assert.deepEqual(
        slots.filter((s) => s.fusion).map((s) => s.binding),
        ['ult'],
      )
      const sim = warden('easy', createLoadout([a, b], primary, loadoutRules), seed)
      assert.equal(sim.frame().hero.secondary, secondary)
      assert.equal(sim.step({ skills: [{ action: 'swap' }] }).hero.weapon, secondary)
    }
  }
  const keys = keyboard()
  for (const action of createKeyboardBindings().actions) assert.equal(keys.keysFor(action).length, 2)
  assert.equal(keys.assign('dash', 1, 'KeyW'), true)
  assert.equal(keys.keysFor('dash')[1], 'KeyW')
  assert.throws(() => skillBook('nodachi', []), /Missing or duplicate/)
})

test('逐帧对照直接调用和类型适配器，三种难度的战斗摘要不变', () => {
  for (const tier of ['easy', 'hard', 'nightmare']) {
    const raw = createWardenSimulation({ tier, seed, loadout: ['nodachi', null] })
    const checked = warden(tier, solo, seed)
    assert.equal(checked.tick, raw.tick)
    for (let i = 1; i <= 400; i++) {
      raw.step([input(i)])
      checked.step(input(i))
      assert.equal(checked.digest(), raw.digest())
    }
    assert.throws(() => checked.step({ x: NaN }), RangeError)
    assert.equal(checked.digest(), raw.digest())
  }
})

// Inject only a display sink. Real encounter modules own their combat, actor
// conversion, event streams and fixed tick. Morrow starts at the arena here.
for (const boss of bosses.filter((entry) => entry.load)) {
  test(boss.id + ' 战斗单位、事件、渲染角色和时钟', async (t) => {
    assert.ok(isBoss(boss.id))
    const { createEncounter } = await boss.load()
    t.mock.method(Math, 'random', () => seed / 2 ** 32)
    t.mock.method(Library.prototype, 'preloadCombat', function () {
      return this
    })
    t.mock.method(Library.prototype, 'loadTechniques', async () => {})
    t.mock.method(Library.prototype, 'load', async () => {})
    globalThis.matchMedia = () => ({ matches: false })
    t.after(() => {
      delete globalThis.matchMedia
    })
    const renderer = (_, { graphics }) => {
      if (graphics) graphics.connect = () => {}
      return {
        prepare() {},
        sync() {},
        render() {},
        redraw() {},
        reset() {},
        applyTier() {},
        fx: { reset() {}, burst() {} },
        lion: { reset() {}, spend() {} },
      }
    }
    const scene = await createEncounter(
      null,
      { tier: 'easy', loadout: solo },
      new URLSearchParams(),
      null,
      null,
      renderer,
    )
    t.after(() => scene.dispose?.())
    if (boss.id !== 'morrow') scene.reset()
    assert.ok(isGraphics(scene.graphics))
    const { battle } = scene
    const { combat } = battle
    const hz = boss.id === 'lion' ? 120 : 60
    assert.equal(combat.tick, 1 / hz)
    for (let tick = 1; tick <= hz * 12; tick++) {
      const sample = input(tick === 1 ? 1 : (tick * 60) / hz)
      if (boss.id === 'morrow') battle.step(combat.tick, sample)
      else scene.step(combat.tick, sample)
      const frame = combatFrame(combat.state, boss.id)
      assert.equal(frame.hero, combat.unit('p1'))
      assert.equal(frame.boss, combat.unit(boss.id))
      const view = presentation(boss.id, battle.hero, battle.boss)
      assert.ok(Number.isFinite(view.distance))
    }
    assert.throws(() => combatFrame({ ...combat.state, clock: NaN }, boss.id), TypeError)
  })
}

test('摄像机、分辨率、WebGL 加载顺序及帧回调', async (t) => {
  for (const id of ['warden', 'lion', 'morrow', 'classes']) assert.equal(resolution(id, 1024, 768).scene, id)
  assert.throws(() => resolution('warden', 0, 400), RangeError)
  const { axes, camera } = movement(3, 4)
  assert.ok(Math.abs(Math.hypot(axes.x, axes.z) - 1) < 1e-9)
  assert.ok(camera.camera.far > camera.camera.near)
  const calls = []
  globalThis.HTMLCanvasElement = class {}
  t.after(() => {
    delete globalThis.HTMLCanvasElement
  })
  const canvas = new HTMLCanvasElement()
  const result = await loadScene({
    canvas,
    choice: { boss: { id: 'warden' }, tier: 'easy', loadout: solo, weapon: solo.opener },
    params: new URLSearchParams('renderer=fallback'),
    available: () => false,
    advance: () => calls.push('advance'),
    create(node, view) {
      assert.equal(node, canvas)
      assert.equal(view, undefined)
      return Promise.resolve({
        graphics: resolution('warden', 1024, 768),
        reset() {
          calls.push('reset')
        },
        draw(dt, drag) {
          calls.push(['draw', dt, drag])
        },
        prepare() {
          calls.push('prepare')
        },
        step(dt, keys) {
          calls.push(['step', dt, keys])
        },
        sync() {
          calls.push('sync')
        },
        redraw() {
          calls.push('redraw')
        },
      })
    },
  })
  assert.equal(result.canvas, canvas)
  const hooks = frameCallbacks(
    result.scene,
    () => input(1),
    () => true,
  )
  hooks.update(1 / 120)
  hooks.render(1 / 60, 16)
  hooks.redraw(17)
  assert.deepEqual(calls, [
    'advance',
    'reset',
    ['draw', 0, false],
    'prepare',
    'advance',
    ['step', 1 / 120, input(1)],
    ['draw', 1 / 60, true],
    'redraw',
  ])
})

const { files } = JSON.parse(await readFile(new URL('../src/config/solo-assets.json', import.meta.url)))
async function asset(path) {
  const [hash, bytes] = files[path]
  const data = await readFile(new URL('../public/play/' + hash + path, import.meta.url))
  assert.equal(data.length, bytes, path)
  return data
}
const unpack = async (path, poses) => unpackAsset(new Response(await asset(path)), poses)
const cast = readCast(JSON.parse(await asset('/assets/cast/index.json')))

test('基础动作、蒙皮网格、关节层级、插槽与形变驱动', async () => {
  for (const name of ['hero', 'boss', 'hammer']) {
    const mesh = cast.geometry[name]
    const palette = name === 'hero' ? mesh.shell.bones.length : cast.boss.count
    const buffer = await unpack('/assets/cast/' + name + '.mesh.pack', false)
    verifyMesh(mesh, palette, buffer)
    assert.throws(() => verifyMesh(mesh, palette, buffer.slice(4)), RangeError)
    if (cast[name]) verifyPoses(cast[name], await unpack('/assets/cast/' + name + '.poses.pack', true))
  }
  const broken = structuredClone(cast)
  broken.geometry.hero.shell.bones[1][1] = 1
  assert.throws(() => readCast(broken), /hierarchy/)
})

test('完整动作库逐包校验姿态、握持、锁脚与锚点轨迹', async () => {
  const paths = Object.keys(files).filter(
    (key) => key.startsWith('/assets/motions/') && key.endsWith('.json'),
  )
  let clips = 0
  for (const path of paths) {
    const meta = JSON.parse(await asset(path))
    const buffer = await unpack(path.slice(0, -5) + '.bin.pack', true)
    const pack = verifyMotions(cast.hero, meta, buffer)
    if (!clips) {
      assert.throws(() => verifyMotions(cast.hero, meta, buffer.slice(4)), RangeError)
      assert.throws(() => verifyMotions(cast.hero, { ...meta, stride: 1 }, buffer), /rig mismatch/)
    }
    clips += pack.clips.length
  }
  assert.deepEqual([paths.length, clips], [206, 774])
})

test('直接接口与声明一致，逐项核对所有职业的招式顺序、动作表和可选终结技', async () => {
  const { defaultOrder, choicesFor, hasClassic, finisherNames, swapSkill, resolveBuild } =
    await import('../src/skills/configure.js')
  const { b: title, d: pairTitle, c: finish } = await import('../src/skills/fusion.js')
  const { c: movementFor, d: registry } = await import('../src/animation/locomotion.js')
  const { isSkill } = await import('./skills.ts')
  for (const id of Object.keys(weapons)) {
    const order = defaultOrder(id)
    assert.equal(typeof title(id), 'string')
    assert.equal(order.length, 4)
    assert.deepEqual(resolveBuild(id, { order: [null] }), { order: [...order], classic: false })
    const choices = choicesFor(id)
    assert.ok(choices.every(isSkill))
    if (id === 'gunner') {
      const links = choices.find((s) => s.id === 'sky').links
      assert.ok(links.at < links.until)
      assert.ok(links.into.includes('arc'))
    }
    if (id === 'nodachi') {
      const canChain = choices.find((s) => s.id === 'arc').opens
      assert.equal(canChain({ next: 1 }), false)
      assert.equal(canChain({ next: 2 }), true)
    }
    assert.ok(order.every((move) => choices.some((s) => s.id === move)))
    const next = swapSkill(order, 0, order[3])
    assert.deepEqual(next, [order[3], order[1], order[2], order[0]])
    const [normal, alternate] = finisherNames(id)
    assert.equal(typeof normal, 'string')
    assert.equal(typeof alternate, hasClassic(id) ? 'string' : 'undefined')
    const motion = movementFor(id)
    // Starter classes extend their air sets independently of the shared registry.
    const registered = registry.weapons.get(id).motion
    assert.equal(motion.gait.tracks[motion.gait.sprint].clip, registered.gait.tracks[registered.gait.sprint].clip)
    assert.ok(motion.gait.upper instanceof Set && motion.air instanceof Set)
    assert.equal(typeof motion.gait.tracks[motion.gait.sprint].clip, 'string')
    assert.equal(typeof motion.fall.clip, 'string')
    if (motion.fall.hold !== undefined) assert.equal(typeof motion.fall.hold, 'number')
  }
  for (const pair of loadoutRules.pairs) {
    const [a, b] = pair.split('+')
    assert.ok(pairTitle(a, b) === null || typeof pairTitle(a, b) === 'string')
    assert.equal(typeof finish(a, b).maxMarks, 'number')
  }
})

test('直接战斗接口区分免疫、跃过、格挡与受伤，手柄设置拒绝错误单位', async () => {
  const { createUnit, setAnimationClip, ga: classify } = await import('../src/combat/unit.js')
  const { createGamepadBindings } = await import('../src/input/gamepad-bindings.js')
  const unit = createUnit('p1', { health: 75, capacity: 120 })
  assert.deepEqual([unit.health, unit.maxHealth, unit.target], [75, 120, null])
  setAnimationClip(unit, 'idle_combat', -0.1, true)
  assert.deepEqual([unit.clip, unit.time, unit.loop], ['idle_combat', 0, true])
  const scene = { rules: { parryWindow: 0.25 } }
  assert.equal(classify(scene, unit, { power: 1 }), 'hurt')
  unit.immune = 1
  assert.equal(classify(scene, unit, { power: 1 }), 'immune')
  unit.clock = 1
  unit.y = 0.5
  assert.equal(classify(scene, unit, { clearance: 0.5 }), 'cleared')
  unit.action = { id: 'guard', start: 0.75 }
  assert.equal(classify(scene, unit, { parry: true }), 'parried')
  const pad = createGamepadBindings({ browser: {} })
  assert.equal(pad.setPreference('vibration', 1), false)
  assert.equal(pad.setPreference('vibration', false), true)
  assert.equal(pad.assign('guard', 'Space'), false)
})
