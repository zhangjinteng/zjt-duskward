import assert from 'node:assert/strict'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

const { a: bosses } = await gameModule('config/roster.js', 'chunk-57UDN2WY.js')
const {
  a: pairKey,
  b: createLoadout,
  c: normalizeLoadout,
  d: sameLoadout,
  e: orderedWeapons,
} = await gameModule('core/loadout.ts', 'chunk-243RCTK4.js')
const {
  a: createProgress,
  b: canChallengeMorrow,
  c: morrowTrial,
  d: clearFightParams,
  e: makeRematchUrl,
  f: createFight,
  g: readRematch,
} = await gameModule('core/progress.ts', 'chunk-EP3GXMIL.js')

const rules = { pairs: new Set(['gunner+nodachi']) }
const dual = createLoadout(['nodachi', 'gunner'], 'nodachi', rules)
const solo = createLoadout(['bow'], 'bow')
const encounter = (id, tier) => ({ boss: bosses.find(boss => boss.id === id), tier })
const warden = encounter('warden', 'easy')

function storage(initial = null) {
  return {
    raw: initial,
    writes: 0,
    getItem(key) {
      assert.equal(key, 'duskward.solo.v1')
      return this.raw
    },
    setItem(key, value) {
      assert.equal(key, 'duskward.solo.v1')
      this.raw = value
      this.writes++
    },
  }
}

test('双武器按名称排序存储，重赛时保留起手武器', () => {
  assert.equal(pairKey(['nodachi', 'gunner']), 'gunner+nodachi')
  assert.equal(pairKey(['bow']), null)
  assert.deepEqual(dual, { sets: ['gunner', 'nodachi'], opener: 'nodachi' })
  assert.ok(Object.isFrozen(dual) && Object.isFrozen(dual.sets))
  assert.deepEqual(orderedWeapons(dual), ['nodachi', 'gunner'])
  assert.ok(sameLoadout(dual, normalizeLoadout(dual, rules)))
  assert.equal(sameLoadout(dual, createLoadout(dual.sets, 'gunner', rules)), false)
  for (const sets of [[], ['toString'], ['bow', 'bow'], ['bow', 'gunner'], [...dual.sets, 'bow']]) {
    assert.equal(createLoadout(sets, sets[0], rules), null)
  }
  assert.equal(normalizeLoadout(dual), null)
  assert.equal(createLoadout(dual.sets, 'bow', rules), null)
})

test('沿用旧存档并仅在首次读取时迁移单武器字段', () => {
  const legacy = { boss: 'warden', tier: 'easy', weapon: 'bow' }
  const scores = { 'warden/easy': { time: 23.5, weapon: 'bow', clears: 1 } }
  const localStorage = storage(JSON.stringify({ choice: legacy, scores }))
  const progress = createProgress({ localStorage }, rules)
  const choice = { boss: 'warden', tier: 'easy', loadout: solo }
  assert.deepEqual(progress.choice, choice)
  assert.ok(Object.isFrozen(progress.choice))
  assert.deepEqual(JSON.parse(localStorage.raw), { choice, scores })
  progress.rememberFight(warden)
  progress.equip(encounter('vesper', 'easy'), dual)
  progress.equip(encounter('lion', 'unknown'), dual)
  assert.equal(createProgress({ localStorage }, rules).best(warden).time, 23.5)
  assert.equal(localStorage.writes, 1)
  progress.equip(warden, dual)
  progress.rememberFight(encounter('lion', 'hard'))
  assert.deepEqual(createProgress({ localStorage }, rules).choice, {
    boss: 'lion', tier: 'hard', loadout: dual,
  })
})

test('最佳通关只替换更快的装备和时间，累计无伤标记与通关次数', () => {
  const localStorage = storage()
  const progress = createProgress({ localStorage }, rules)
  const first = createFight(warden, dual)
  const second = createFight(warden, solo)
  const clear = { won: true, time: 49.25 }
  for (const time of [-1, 0, NaN, Infinity]) {
    assert.deepEqual(progress.finish(first, { won: true, time }), { best: null, improved: false })
  }
  assert.equal(localStorage.writes, 0)
  assert.equal(progress.finish(first, clear).improved, true)
  assert.deepEqual(progress.finish(second, { ...clear, flawless: true }), {
    best: { time: 49.25, weapon: 'nodachi', loadout: dual, flawless: true, clears: 2 },
    improved: false,
  })
  progress.finish(first, { time: 10, won: false })
  assert.equal(localStorage.writes, 2)
  assert.equal(progress.finish(second, { won: true, time: 40 }).improved, true)
  const restored = createProgress({ localStorage }, rules)
  assert.deepEqual(restored.best(warden), { time: 40, weapon: 'bow', flawless: true, clears: 3 })
  assert.equal(restored.best(encounter('warden', 'hard')), null)
  assert.equal(restored.best(encounter('lion', 'easy')), null)
})

test('损坏的存档和不可用的存储不会中断本局战绩', () => {
  const blocked = { get localStorage() { throw new Error('denied') } }
  for (const host of [{ localStorage: storage('{') }, blocked]) {
    const progress = createProgress(host, rules)
    assert.equal(progress.choice, undefined)
    progress.equip(warden, solo)
    progress.finish(createFight(warden, solo), { won: true, time: 5 })
    assert.equal(progress.best(warden).time, 5)
    assert.deepEqual(progress.choice.loadout, solo)
  }
})

test('莫罗按普通、困难、梦魇逐级解锁，访客仅在有效期内跳过门槛', () => {
  const records = createProgress({ localStorage: storage() })
  const nightmare = encounter('morrow', 'nightmare')
  assert.equal(canChallengeMorrow(records, 'easy'), true)
  assert.equal(canChallengeMorrow(records, 'hard'), false)
  assert.equal(createFight(nightmare, solo, records), null)
  assert.equal(canChallengeMorrow({ ...records, guestUntil: Date.now() - 1 }, 'nightmare'), false)
  assert.equal(canChallengeMorrow({ ...records, guestUntil: Infinity }, 'nightmare'), true)
  assert.equal(canChallengeMorrow({ ...records, guestUntil: Infinity }, 'unknown'), false)
  for (const tier of ['easy', 'hard']) {
    assert.equal(canChallengeMorrow(records, 'nightmare'), false)
    records.finish(createFight(encounter('morrow', tier), solo, records), { won: true, time: 22 })
  }
  assert.equal(createFight(nightmare, solo, records).weapon, 'bow')
  assert.deepEqual(morrowTrial('easy'), { next: 'hard', raid: false })
  assert.deepEqual(morrowTrial('hard'), { next: 'nightmare', raid: false })
  assert.deepEqual(morrowTrial('nightmare'), { next: undefined, raid: true })
  assert.equal(morrowTrial('unknown'), null)
})

test('重赛链接保留渲染设置，拒绝无效或未解锁的关卡和装备', () => {
  const base = new URL('https://example.test/?renderer=fallback&weapon=bow&skills=1&mode=hard#guest')
  const url = makeRematchUrl(base, warden, dual)
  assert.equal(url.searchParams.get('rematch'), 'nodachi,gunner')
  assert.equal(base.searchParams.get('weapon'), 'bow')
  assert.equal(clearFightParams(url).href, 'https://example.test/?renderer=fallback#guest')
  const fight = readRematch(url.searchParams, rules)
  assert.deepEqual(fight, { ...warden, loadout: dual, weapon: 'nodachi' })
  assert.ok(Object.isFrozen(fight))
  for (const query of [
    'boss=warden&mode=easy',
    'boss=warden&rematch=bow',
    'boss=vesper&mode=easy&rematch=bow',
    'boss=morrow&mode=hard&rematch=bow',
    'boss=warden&mode=easy&rematch=bow,gunner',
  ]) {
    assert.equal(readRematch(new URLSearchParams(query), rules), null)
  }
})
