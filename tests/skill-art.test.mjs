import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

// The historical build predates this resolver. Its combat replays still run.
if (!process.env.DUSKWARD_BASELINE) {
  const root = process.env.DUSKWARD_DIST || 'public'
  if (!process.env.DUSKWARD_DIST) {
    globalThis.__MOTION_ICONS__ = globSync('**/*.svg', { cwd: root + '/app/motions' }).map((file) =>
      file.replaceAll('\\', '/').slice(0, -4),
    )
    test('用本地绘制指令复核原有及补全的矢量图标', () => {
      execFileSync(process.execPath, ['scripts/skill-icons.mjs', '--check'])
    })
  }
  const { canPredictImages, skillArt, warmSkillArt, warmSkillSheets, releaseHud } =
    await gameModule('ui/skill-art.js')
  const { registerSoloClasses } = await gameModule('characters/solo.js')
  const { choicesFor, defaultOrder, skillPlan } = await gameModule('skills/build.js')
  const { f: displaySkills } = await gameModule('skills/fusion.js')
  const { airVariant } = await gameModule('skills/labels.js')
  const { weapons } = await gameModule('config/roster.js')
  const { loadoutRules } = await gameModule('config/pairs.js')
  registerSoloClasses()

  function checkImage(url) {
    if (url.startsWith('data:image/svg+xml,')) return
    assert.match(url, /^\/(app|assets)\//)
    const bytes = readFileSync(root + url)
    if (url.endsWith('.svg')) {
      const svg = bytes.toString()
      assert.match(svg, /<svg\b[\s\S]+<\/svg>/, url)
      for (const [, id] of svg.matchAll(/(?:href="#|url\(#)([\w-]+)/g)) {
        assert.ok(svg.includes('id="' + id + '"'), url + ' is missing ' + id)
      }
    } else assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', url)
  }

  test('原有幻影刀图标保持路径和图集裁切，剑盾使用对应招式', () => {
    const deck = displaySkills('nodachi').map(skillArt)
    assert.deepEqual(
      deck.map((art) => art.url),
      [
        '/app/motions/solo/nodachi_combo_attack_01_all.svg',
        '/app/motions/solo/nodachi_skill_04.svg',
        ...Array(4).fill('/assets/skills.webp'),
        '/app/motions/solo/nodachi_ultimate_attack_all.svg',
        '/app/motions/drawcut.svg',
        '/app/motions/solo/nodachi_skill_06_sequence.svg',
      ],
    )
    assert.equal(deck[2].position, '66.66666666666667% 0%')
    assert.equal(deck[3].position, '100% 0%')
    assert.equal(skillArt(displaySkills('sword-shield')[1]).url, '/app/motions/sword-shield/rush.svg')
    assert.equal(skillArt(displaySkills('bow')[0]).url, '/app/motions/solo/bow_combo_attack_01_all.svg')
  })

  test('各职业技能、连招库、空中及经典变体使用有效图片', () => {
    const images = new Set()
    for (const weapon of Object.keys(weapons)) {
      const order = defaultOrder(weapon)
      const classic = skillPlan(weapon, { order, classic: true })
      const deck = displaySkills(weapon)
      assert.equal(new Set(deck.map(skillArt).map((a) => a.url + a.position)).size, deck.length, weapon)
      for (const move of [...deck, ...displaySkills(weapon, null, classic.skills), ...choicesFor(weapon)]) {
        const skill = { ...move, weapon }
        for (const variant of [skill, airVariant(skill)].filter(Boolean)) images.add(skillArt(variant).url)
      }
    }
    for (const url of images) checkImage(url)
  })

  test('隐藏页面、节流模式和慢速网络不预测图标', () => {
    const allowed = (connection, hidden = false) =>
      canPredictImages({ navigator: { connection }, document: { hidden } })
    assert.equal(allowed(undefined), true)
    assert.equal(allowed(undefined, true), false)
    assert.equal(allowed({ saveData: true }), false)
    assert.equal(allowed({ effectiveType: 'slow-2g' }), false)
    assert.equal(allowed({ effectiveType: '2g' }), false)
    assert.equal(allowed({ effectiveType: '4g' }), true)
  })

  test('出战时提升排队中的技能图标优先级，跳过已完成的请求并清理预加载链接', t => {
    const created = new Map()
    const links = new Set()
    globalThis.Image = class {
      set src(url) { created.set(url, this) }
    }
    globalThis.document = {
      head: { append(link) { links.add(link) } },
      createElement(tag) {
        assert.equal(tag, 'link')
        return { remove() { links.delete(this) } }
      },
    }
    t.after(() => {
      releaseHud()
      delete globalThis.Image
      delete globalThis.document
    })
    const kit = { sets: ['nodachi'], opener: 'nodachi' }
    warmSkillArt(kit, undefined, 'low')
    assert.equal(links.size, 0)
    const sheet = '/assets/skills.webp'
    created.get(sheet).complete = true
    warmSkillArt(kit, undefined, 'high')
    warmSkillArt(kit, undefined, 'high')
    const urls = [...links].map(link => link.href)
    assert.ok(!urls.includes(sheet))
    assert.ok(urls.includes('/app/motions/solo/nodachi_skill_04.svg'))
    assert.ok(urls.includes('/app/hud/skill_slot.webp'))
    assert.equal(links.size, new Set(urls).size)
    for (const link of links) {
      assert.equal(link.rel, 'preload')
      assert.equal(link.as, 'image')
      assert.equal(link.fetchPriority, 'high')
      assert.equal(created.get(link.href).fetchPriority, 'high')
    }
    releaseHud()
    assert.equal(links.size, 0)
  })

  test('单持与双持按装备预热，换手可复用图标，解码不阻塞启动', async (t) => {
    const requested = []
    globalThis.Image = class {
      set src(url) {
        requested.push(url)
      }
      decode() {
        return new Promise(() => {})
      }
    }
    t.after(() => {
      releaseHud()
      delete globalThis.Image
    })
    for (const sets of [
      ...Object.keys(weapons).map((w) => [w]),
      ...[...loadoutRules.pairs].map((k) => k.split('+')),
    ]) {
      for (const opener of sets) {
        requested.length = 0
        releaseHud()
        const loadout = { sets, opener }
        warmSkillSheets(loadout)
        warmSkillArt(loadout, (weapon) => skillPlan(weapon), 'low')
        const count = requested.length
        warmSkillSheets(loadout, 'high')
        assert.equal(warmSkillArt(loadout), undefined)
        assert.equal(requested.length, count)
        assert.equal(new Set(requested).size, count)
        assert.equal(requested.includes('/app/hud/pip_full.webp'), sets.length === 2)
        assert.equal(requested.includes('/app/hud/key_cap.webp'), sets.length === 2)
        for (const weapon of sets) {
          for (const skill of displaySkills(
            weapon,
            sets.find((w) => w !== weapon),
          )) {
            const { url, overlay } = skillArt(skill)
            if (!url.startsWith('data:')) assert.ok(requested.includes(url), url)
            if (skill.fusion) assert.ok(overlay && requested.includes(overlay) && overlay !== url)
          }
        }
        for (const url of requested) checkImage(url)
      }
    }
    releaseHud()
    requested.length = 0
    globalThis.Image = class {
      set src(url) {
        requested.push(url)
      }
      decode() {
        return Promise.reject(new Error('decode failed'))
      }
    }
    const loadout = { sets: ['bow'], opener: 'bow' }
    warmSkillSheets(loadout)
    await Promise.resolve()
    warmSkillSheets(loadout)
    assert.deepEqual(requested, ['/assets/skills.webp', '/assets/skills.webp'])
  })
}
