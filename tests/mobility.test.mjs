import test from 'node:test'
import assert from 'node:assert/strict'
import { gameModule } from './game-module.mjs'

const {
  a: cooldownReady,
  b: isMobilityAction,
  c: resetMobility,
  d: mobilityCharges,
  e: spendMobility,
  f: reduceMobilityCooldown,
} = await gameModule('combat/mobility.ts', 'chunk-BRCOZLNI.js')

// Baseline 53935be, hard/nightmare solo rules. Decks retain other skill timers.
function createUnit() {
  const deck = () => ({ cooldown: { skill: 8 }, lastUse: { skill: 2 } })
  const unit = { clock: 0, decks: { nodachi: deck(), bow: deck() } }
  resetMobility(unit, { solo: { recharge: 1.65 } })
  return unit
}

function checkDecks(unit, deadline, lastUse) {
  for (const deck of Object.values(unit.decks)) {
    assert.deepEqual(deck.cooldown, { skill: 8, dash: deadline, roll: deadline })
    assert.deepEqual(deck.lastUse, { skill: 2, ...lastUse })
  }
}

test('只有冲刺和翻滚共享位移次数，普通难度不会创建充能池', () => {
  assert.deepEqual(['dash', 'roll', 'dodge', 'jump', undefined].filter(isMobilityAction), ['dash', 'roll'])
  const unit = {}
  resetMobility(unit, {})
  assert.deepEqual(unit, {})
  resetMobility(unit, { solo: { recharge: 1.65 } })
  assert.deepEqual(unit.mobility, { recharge: 1.65, fullAt: 0, duration: 0, recovery: 0 })
  assert.equal(mobilityCharges(unit.mobility, 0), 2)
})

test('可释放判定与充能显示沿用 1 纳秒误差边界', () => {
  assert.equal(cooldownReady(1e-9, 0), true)
  assert.equal(cooldownReady(1.01e-9, 0), false)
  const pool = { fullAt: 3.3, recharge: 1.65 }
  for (const [time, count] of [[1.65, 1], [3.3, 2]]) {
    assert.equal(mobilityCharges(pool, time - 2e-9), count - 1)
    assert.equal(mobilityCharges(pool, time - 0.5e-9), count)
    assert.equal(mobilityCharges(pool, time), count)
  }
})

test('双武器切换时冲刺和翻滚共用恢复时间与顺序充能队列', () => {
  const unit = createUnit()
  spendMobility(unit, 'dash')
  assert.deepEqual(unit.mobility, { recharge: 1.65, fullAt: 1.65, duration: 0.32, recovery: 0.32 })
  assert.equal(mobilityCharges(unit.mobility, 0), 1)
  checkDecks(unit, 0.32, { dash: 0 })
  assert.equal(cooldownReady(unit.decks.bow.cooldown.roll, 0.319), false)
  unit.clock = 0.32
  assert.equal(cooldownReady(unit.decks.bow.cooldown.roll, unit.clock), true)
  spendMobility(unit, 'roll')
  assert.deepEqual(unit.mobility, { recharge: 1.65, fullAt: 3.3, duration: 0.4, recovery: 0.72 })
  assert.equal(mobilityCharges(unit.mobility, unit.clock), 0)
  checkDecks(unit, 1.65, { dash: 0, roll: 0.32 })
})

test('完美闪避返还充能但不能提前结束后摇，满充能后重新开始计时', () => {
  const unit = createUnit()
  spendMobility(unit, 'dash')
  unit.clock = 0.32
  spendMobility(unit, 'roll')
  unit.clock = 0.42
  reduceMobilityCooldown(unit, 0.65)
  assert.equal(unit.mobility.fullAt, 2.65)
  checkDecks(unit, 1, { dash: 0, roll: 0.32 })
  unit.clock = 1
  spendMobility(unit, 'roll')
  assert.equal(unit.mobility.fullAt, 4.3)
  checkDecks(unit, 2.65, { dash: 0, roll: 1 })
  unit.clock = 1.1
  reduceMobilityCooldown(unit, 99)
  assert.equal(unit.mobility.fullAt, 1.1)
  assert.equal(mobilityCharges(unit.mobility, unit.clock), 2)
  checkDecks(unit, 1.4, { dash: 0, roll: 1 })
  unit.clock = 4
  spendMobility(unit, 'dash')
  assert.equal(unit.mobility.fullAt, 5.65)
  checkDecks(unit, 4.32, { dash: 4, roll: 1 })
})
