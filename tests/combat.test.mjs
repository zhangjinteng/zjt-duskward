import assert from 'node:assert/strict'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

const { a: WardenBattle, b: createWarden } = await gameModule('bosses/warden-simulation.js', 'chunk-MGSPDWGS.js')
const { registerSoloClasses } = await gameModule('characters/solo.js', 'solo-HSTQUQAO.js')

registerSoloClasses()

// Recorded from release 53935be using the same fixed seed and input frames.
// Edges occur on odd simulation ticks so even 30 Hz can deliver them exactly.
const seed = 927
const actions = new Map([
  [1, 'dash'], [27, 'arc'], [107, 'guard'], [167, 'roll'], [213, 'jump'],
  [251, 'arc'], [343, 'sky'], [481, 'ult'],
])

function input(tick, firstSample = true) {
  const action = firstSample && actions.get(tick)
  return {
    x: 0,
    z: tick < 37 ? -1 : 0,
    attack: tick >= 91 && tick <= 440,
    skills: action ? [{ action }] : [],
  }
}

test('奥尔斯普通难度保留命中、格挡、空中连击和终结技时机', () => {
  const fight = createWarden({ seed })
  assert.equal(fight.tick, 1 / 60)
  const milestones = []
  const watched = new Set(['dash', 'arc', 'heavy', 'parry', 'roll', 'jump', 'hurt', 'charge', 'dive', 'finish'])
  for (let tick = 1; tick <= 600; tick++) {
    fight.step([input(tick)])
    const player = fight.unit('p1')
    for (const { kind } of fight.events) {
      if (watched.has(kind)) {
        milestones.push([tick, kind, player.health, fight.unit('warden').health, Math.round(player.energy * 1000)])
      }
    }
  }
  // Tick, event, player HP, boss HP, energy in thousandths.
  assert.deepEqual(milestones, [
    [1, 'dash', 246, 1650, 500],
    [27, 'arc', 246, 1632, 546],
    [41, 'heavy', 246, 1598, 632],
    [59, 'heavy', 246, 1556, 738],
    [116, 'parry', 246, 1543, 941],
    [133, 'heavy', 246, 1481, 1000],
    [167, 'roll', 246, 1481, 1000],
    [213, 'jump', 246, 1481, 1000],
    [247, 'heavy', 246, 1462.8, 1000],
    [319, 'hurt', 214, 1445.25, 1000],
    [422, 'heavy', 214, 1371.25, 1000],
    [457, 'hurt', 192, 1371.25, 1000],
    [481, 'charge', 192, 1371.25, 0],
    [579, 'dive', 192, 1263.25, 0],
    [593, 'finish', 192, 1127.25, 0],
  ])
})

test('反击窗口的前后边界各相差一个逻辑帧', () => {
  for (const [press, expected] of [[86, 'hurt'], [87, 'parry'], [116, 'parry'], [117, 'hurt']]) {
    const fight = createWarden({ seed })
    const impacts = []
    for (let tick = 1; tick <= 118; tick++) {
      const command = input(tick)
      if (tick === 107) command.skills = []
      if (tick === press) command.skills = [{ action: 'guard' }]
      fight.step([command])
      for (const { kind } of fight.events) {
        if (kind === 'hurt' || kind === 'parry') impacts.push(kind)
      }
    }
    assert.deepEqual(impacts, [expected], 'guard at tick ' + press)
  }
})

test('30、60 和 120 Hz 的逐帧输入产生相同的战斗状态', () => {
  const reference = createWarden({ seed })
  const samples = [30, 60, 120].map(hz => ({
    hz,
    battle: new WardenBattle('easy', 'nodachi', null, options => createWarden({ ...options, seed })),
  }))
  // Every 1/30 second, compare the game loop against two direct simulation steps.
  for (let tick = 1; tick <= 600; tick += 2) {
    reference.step([input(tick)])
    reference.step([input(tick + 1)])
    const digest = reference.digest()
    for (const { hz, battle } of samples) {
      for (let frame = 0; frame < hz / 30; frame++) {
        const sampleTick = tick + Math.floor(frame * 60 / hz)
        battle.step(1 / hz, input(sampleTick, frame === 0))
      }
      assert.equal(battle.combat.digest(), digest, `${hz} Hz @ tick ${tick + 1}`)
    }
  }
})

test('剑盾持续普攻并在满能量时释放终结技，保留三阶段切换和胜利时机', () => {
  const fight = createWarden({ seed, loadout: ['sword-shield'] })
  const player = fight.unit('p1')
  const boss = fight.unit('warden')
  const phases = []
  for (let tick = 1; tick <= 1538 && !fight.result; tick++) {
    fight.step([{ attack: true, skills: player.energy >= 1 ? [{ action: 'ult' }] : [] }])
    if (boss.mind.phase !== phases.at(-1)?.[1]) phases.push([tick, boss.mind.phase])
  }
  assert.deepEqual(phases, [[1, 1], [520, 2], [1071, 3]])
  assert.equal(fight.state.frame, 1538)
  assert.equal(fight.result, '胜利')
  assert.equal(player.health, 129)
  assert.equal(boss.health, 0)
})

for (const [tier, endTick, bossHealth] of [
  ['easy', 1652, 1127.25],
  ['hard', 717, 2101],
  ['nightmare', 551, 2780],
]) {
  test(`奥尔斯 ${tier} 的攻击节奏与终局`, () => {
    const fight = createWarden({ seed, tier })
    for (let tick = 1; tick <= endTick && !fight.result; tick++) fight.step([input(tick)])
    assert.equal(fight.state.frame, endTick)
    assert.equal(fight.result, '战败')
    assert.equal(fight.unit('p1').health, 0)
    assert.equal(fight.unit('warden').health, bossHealth)
  })
}

for (const [weapon, firstHit, playerHP, bossHP] of [
  ['nodachi', 103, 218, 1578.45],
  ['gunner', 75, 246, 1547.4],
  ['gun-sword', 106, 218, 1583.25],
  ['sword-shield', 146, 218, 1553.9],
  ['bow', 111, 246, 1554],
  ['dual-swords', 94, 246, 1507.6],
  ['fists', 108, 246, 1525.7],
  ['scythe', 105, 218, 1548.8],
  ['staff', 145, 218, 1592.2],
  ['greatsword', 146, 218, 1583.3],
  ['spear', 103, 218, 1545.35],
  ['hammer', 99, 218, 1552.7],
]) {
  test(`${weapon} 首击帧和四秒普攻伤害`, () => {
    const fight = createWarden({ seed, loadout: [weapon, null] })
    const boss = fight.unit('warden')
    let hitTick
    for (let tick = 1; tick <= 240; tick++) {
      fight.step([{ z: tick < 84 ? -1 : 0, attack: tick >= 70 }])
      if (boss.health < boss.maxHealth) hitTick ??= tick
    }
    assert.equal(hitTick, firstHit)
    assert.equal(fight.unit('p1').health, playerHP)
    assert.equal(Number(boss.health.toFixed(2)), bossHP)
  })
}
