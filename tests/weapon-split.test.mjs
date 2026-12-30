import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

// 记录自 release 116dfbb。只比较数据和事件钩子的存在性，避免受压缩后的函数名影响。
const digest = value => createHash('sha256')
  .update(JSON.stringify(value, (_, field) => typeof field === 'function' ? '[hook]' : field))
  .digest('hex')

if (!process.env.DUSKWARD_BASELINE) {
  const { registerSoloClasses } = await gameModule('characters/solo.js')
  const { choicesFor, defaultOrder, skillPlan } = await gameModule('skills/build.js')
  const { weapons } = await gameModule('config/roster.js')
  registerSoloClasses()

  test('武器拆分保持所有可选技能和两套默认招式表', () => {
    const reference = {
      'nodachi': 'fa1288dd9cae417736a12c43ac15803b763247ea0e49bd3757813dfe87e6acb7',
      'sword-shield': '6dd2a01463c4450cf88ff38126a555966b48ed1d786693668e002caa3e771458',
      'bow': '9c1db32f2a0d6b66cbb6f7731495c412932df65dbcd0215493e9f04730569d58',
      'dual-swords': '0ea044f3468b80cab6e1ec0cdd9af5d46b48f547e61b3790b239c68b46a5f26f',
      'gunner': '397b42b5571a3ccfc9fead06a688b7e9cb2bbce104ca284fff05ae5652df28a5',
      'gun-sword': '2b4a9b09f2b24f7079ec87fa5622213606247cd90ec447339ecc37f556e30480',
      'fists': '8cfd1c1faafdb33ab35da4c5cb53f265c30ed3e26314ea1330cc5294215e0468',
      'scythe': '734ef2f5ac96a7c0b6e10bba54f3544000f5649df31f8c4afbf98b36ef9dab55',
      'staff': 'd5fd70f53a9b76cedf366d39810c6c67f18a98cf9cc6b40a9e5f123415cb2fe3',
      'greatsword': 'cc2cf5bbdac0cc394e62ec23535799c126521bf8cbd38e419eec049e48866f8d',
      'spear': 'f2a99c930b5e086a97760339e69e2e1cc637048ad6a2a78381385b98ff64f1b0',
      'hammer': '73e406a32024f2364b4d842f1dd614499295523760cfc26a426df98eaccca215',
    }
    assert.deepEqual(Object.keys(weapons), Object.keys(reference))
    for (const id of Object.keys(weapons)) {
      const order = defaultOrder(id)
      const plans = [true, false].map(classic => [...skillPlan(id, { order, classic }).moves])
      const values = [order, choicesFor(id), plans]
      assert.equal(digest(values), reference[id], id)
    }
  })
}

// 这些是纯开发侧入口，产物没有额外公开整张武器表。
if (!process.env.DUSKWARD_DIST && !process.env.DUSKWARD_BASELINE) {
  const weapons = await import('../src/skills/weapon-motions.js')
  const { qc: fists } = await import('../src/skills/weapon-motions/fists.js')
  const { u: shield, v: bow, x: dual, G: gunner, J: gunSword } = weapons
  const catalogs = [shield, bow, dual, gunner, gunSword, fists]

  test('片段索引、声画时刻、枪口和图标匹配六套武器目录', () => {
    let total = 0
    for (const { skills, details, icons, voice } of catalogs) {
      assert.equal(new Set(skills.map(skill => skill.clip)).size, skills.length)
      assert.ok(voice.pitch > 0)
      for (const [index, skill] of skills.entries()) {
        const { clip, hits, contacts = hits } = skill
        assert.equal(skill.order, index, clip)
        assert.equal(typeof skill.draw, 'function', clip)
        assert.ok(skill.label && details[clip].role && details[clip].cooldown >= 0, clip)
        if (icons) assert.ok(icons[clip] || skill.icon, clip)
        assert.ok(hits.length > 0, clip)
        assert.equal(hits.length, contacts.length, clip)
        for (const [i, hit] of hits.entries()) {
          assert.ok(Number.isFinite(hit) && hit >= 0 && Number.isFinite(contacts[i]) && contacts[i] >= hit, clip)
          if (!skill.rounds) continue
          assert.ok(Number.isInteger(skill.tapCount), clip)
          const round = skill.rounds[i]
          if (clip === 'gun_skill_l_jumptwistshot_b_all' && i >= 9) assert.equal(round.barrel, null, clip)
          else assert.ok(Number.isInteger(round.barrel), clip)
          assert.equal(round.fire, hit, clip)
          assert.equal(round.land, contacts[i], clip)
          assert.equal(round.hand, skill.targetAnchors[i], clip)
          assert.equal(round.point.length, 3, clip)
          assert.ok(round.point.every(Number.isFinite))
        }
        total += hits.length
      }
    }
    assert.equal(total, 481)
  })

  test('五组招式按接触时间结算，保持威力、音效和冷却契约', () => {
    const moves = [weapons._, weapons.aa, weapons.ca, weapons.ea, weapons.ga].flat()
    assert.equal(moves.length, 75)
    for (const { id, hits, skill, cooldown, audio } of moves) {
      const contacts = skill.contacts ?? skill.hits
      assert.equal(id, skill.clip)
      assert.ok(Number.isFinite(cooldown) && cooldown >= 0, id)
      assert.deepEqual(hits.map(hit => hit.at), contacts, id)
      assert.ok(hits.every(hit => Number.isFinite(hit.power) && hit.power >= 0), id)
      assert.equal(audio.clip, id)
      assert.equal(typeof audio.advance, 'function')
      assert.equal(typeof audio.play, 'function')
      assert.ok(audio.score.cues.every(cue => typeof cue.name === 'string' && Number.isFinite(cue.at)), id)
    }
  })

  test('技能装配拒绝缺失片段和无法对齐的威力表，忽略非命中反馈', () => {
    const { E: buildTechniques, Y: impact } = weapons
    const build = buildTechniques(bow, 'bow_')
    assert.throws(() => build('missing', [1]), /Unknown technique/)
    assert.throws(() => build('skill_01', []), /Missing impact strength/)
    assert.equal(impact({ kind: 'parry', damage: 80, armor: 1, index: 0 }), null)
    assert.deepEqual(impact({ kind: 'finish', armor: 1, damage: 100, index: 1, hand: 'right' }), {
      weight: 1, side: 1, armored: false, kick: 1, overhead: false,
    })
  })
}
