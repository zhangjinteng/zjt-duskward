import assert from 'node:assert/strict'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

const { registerSoloClasses } = await gameModule('characters/solo.js', 'solo-HSTQUQAO.js')
registerSoloClasses()

const options = { tier: 'easy', loadout: { sets: ['nodachi'], opener: 'nodachi' } }
const actions = new Map([[60, 'arc'], [180, 'guard'], [280, 'sky'], [350, 'dash'], [550, 'guard'], [690, 'roll']])

// Use the same input clock for Morrow (60 Hz) and Lion (120 Hz).
function input(tick, ticksPerFrame = 1) {
  const frame = tick / ticksPerFrame
  const action = tick === 1 ? 'dash' : actions.get(frame)
  return { x: 0, z: frame < 50 ? -1 : 0, attack: frame >= 40, skills: action ? [{ action }] : [] }
}

function setup(t) {
  if (Object.getOwnPropertyDescriptor(globalThis, 'localStorage')?.get) {
    t.mock.getter(globalThis, 'localStorage', () => undefined)
  }
  // The public encounter factories generate a uint32 seed internally.
  return t.mock.method(Math, 'random', () => 927 / 2 ** 32)
}

test('莫罗从镜像苏醒到处决和移形，保留招式记忆与命中帧', async t => {
  const random = setup(t)
  const { createEncounter } = await gameModule('bosses/morrow.js', 'morrow-TETE3ZUA.js')
  const encounter = await createEncounter(null, options, new URLSearchParams(), null, null, () => ({}))
  t.after(() => encounter.dispose())
  random.mock.restore()

  // Drive the arena battle directly, bypassing the opening cinematic and bridge.
  const { battle } = encounter
  assert.equal(battle.combat.tick, 1 / 60)
  const trace = []
  for (let tick = 1; tick <= 780; tick++) {
    battle.step(1 / 60, input(tick))
    const { mind, health } = battle.foe
    const hp = battle.unit.health
    if (mind.stage !== trace.at(-1)?.[1] || hp !== trace.at(-1)?.[2]) {
      trace.push([tick, mind.stage, hp, health, mind.memory.length])
    }
  }
  // Frame, stage, hero HP, boss HP, remembered actions. Recorded from 53935be.
  assert.deepEqual(trace, [
    [1, 'mirror', 246, 1900, 0], [16, 'step', 246, 1900, 0], [38, 'awaken', 246, 1900, 1],
    [93, 'hunt', 246, 1900, 2], [217, 'cast', 246, 1867, 6], [290, 'hunt', 246, 1821, 6],
    [358, 'execution', 246, 1797, 6], [477, 'execution', 174, 1770, 6], [562, 'hunt', 174, 1770, 6],
    [578, 'transit', 174, 1770, 6], [748, 'cast', 174, 1770, 6], [780, 'cast', 140, 1770, 6],
  ])
})

const lionTest = process.env.DUSKWARD_BASELINE
  ? '原版奥瑞尔因多个中文招式共用同一标识而无法加载'
  : '奥瑞尔的中文招式可独立注册，追击和金爪命中时机稳定'

test(lionTest, async t => {
  const random = setup(t)
  const loadLion = () => gameModule('bosses/lion.js', 'lion-54U46N6N.js')
  // Release 53935be failed on import because translated attacks all used "-".
  if (process.env.DUSKWARD_BASELINE) {
    await assert.rejects(loadLion(), { name: 'RangeError', message: 'Boss lion defines the move - twice' })
    return
  }

  const { createEncounter } = await loadLion()
  const { c: Library } = await gameModule('characters/wardrobe.js', 'chunk-WXWFJL7B.js')
  t.mock.method(Library.prototype, 'preloadCombat', function () { return this })
  globalThis.matchMedia = () => ({ matches: false })
  t.after(() => { delete globalThis.matchMedia })
  const renderer = (_, { graphics }) => {
    graphics.connect = () => {}
    return { applyTier() {}, fx: { reset() {}, burst() {} }, lion: { reset() {}, spend() {} } }
  }
  const encounter = await createEncounter(null, options, new URLSearchParams(), null, null, renderer)
  encounter.reset()
  random.mock.restore()

  const { combat, state } = encounter.battle
  assert.equal(combat.tick, 1 / 120)
  const keys = new Map(state.remaining.map(move => [move.id, move.key]))
  assert.deepEqual([1, 8, 13, 15, 25].map(id => keys.get(id)),
    ['gold-claw', 'pounce', 'tail-scythe', 'sundial', 'totality'])
  const hero = combat.unit('p1')
  const boss = combat.unit('lion')
  const hits = []
  for (let tick = 1; tick <= 1556; tick++) {
    const hp = hero.health
    encounter.step(1 / 120, input(tick, 2))
    if (hero.health !== hp) hits.push([tick, hero.health, boss.health])
  }
  // Post-fix regression trace ends with the previously colliding 金爪 (move 1).
  assert.deepEqual(state.spent, [33, 6, 20, 1])
  assert.deepEqual(hits, [[365, 205, 1927], [940, 162, 1752], [1289, 115, 1684], [1529, 83, 1652]])
})
