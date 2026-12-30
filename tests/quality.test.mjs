import test from 'node:test'
import assert from 'node:assert/strict'
import { graphicsPresets, resolveGraphics } from '../src/config/graphics.ts'
import { createFrameLimiter } from '../src/config/resolution.ts'
import { bossTexture } from '../src/config/quality.ts'
import { a as mobilityRecharge, b as withEvasionRules } from '../src/config/evasion.ts'

// These are source-level configuration tests. Keep the web entry graph unchanged.
function sampleFrames(graphics, count, ms) {
  const changes = []
  for (let index = 0; index < count; index++) {
    const change = graphics.sample(ms)
    if (change) changes.push([index + 1, graphics.level, change.shadow])
  }
  return changes
}

test('固定画质保留 performance 兼容项，帧耗时不会触发切换', () => {
  for (const [name, level] of [['high', 0], ['medium', 1], ['low', 3], ['performance', 3]]) {
    const graphics = resolveGraphics(graphicsPresets, name)
    assert.equal(graphics.preset, name === 'performance' ? 'low' : name)
    assert.equal(graphics.level, level)
    assert.equal(graphics.tier, graphicsPresets.tiers[level])
    assert.deepEqual(sampleFrames(graphics, 100, 100), [])
    assert.deepEqual(sampleFrames(graphics, 2500, 16), [])
  }
})

test('自动降级跳过预热三帧，持续低于 16 FPS 可跨两档，低于 20 FPS 才关闭泛光', () => {
  const graphics = resolveGraphics(graphicsPresets, 'auto')
  assert.deepEqual(sampleFrames(graphics, 13, 100), [[13, 2, 768]])
  assert.equal(graphics.tier.bloom, true)
  assert.deepEqual(sampleFrames(graphics, 23, 50), [])
  assert.deepEqual(sampleFrames(graphics, 20, 50.1), [[20, 3, 512]])
  assert.equal(graphics.tier.bloom, false)
  assert.equal(graphics.tier.fxaa, false)
  assert.deepEqual(sampleFrames(graphics, 120, 120), [])
  const edge = resolveGraphics(graphicsPresets, 'other')
  assert.equal(edge.preset, 'auto')
  assert.deepEqual(sampleFrames(edge, 19, 62.5), [[19, 1, 1024]])
})

test('暂停或异常耗时重置窗口，满一秒也需至少六次有效采样', () => {
  for (const invalid of [0, -1, 500, Infinity, NaN]) {
    const graphics = resolveGraphics(graphicsPresets)
    assert.deepEqual(sampleFrames(graphics, 8, 250), [])
    assert.equal(graphics.sample(invalid), undefined)
    assert.deepEqual(sampleFrames(graphics, 9, 250), [[9, 2, 768]])
  }
})

test('逐级恢复需连续稳定 8、16、32 秒，重置采样不会重置恢复门槛', () => {
  const graphics = resolveGraphics(graphicsPresets)
  sampleFrames(graphics, 13, 100)
  sampleFrames(graphics, 13, 100)
  assert.equal(graphics.level, 3)
  for (const [seconds, level, shadow] of [[8, 2, 768], [16, 1, 1024], [32, 0, 2048]]) {
    graphics.reset()
    const count = 3 + seconds * 64
    assert.deepEqual(sampleFrames(graphics, count, 1000 / 64), [[count, level, shadow]])
  }
})

test('高刷新率使用十二次采样的中位数，原生模式和离开战斗时解除限帧', () => {
  const limiter = createFrameLimiter()
  for (const interval of [0.15, 0.001, ...Array(9).fill(1 / 120)]) limiter.observe(interval, true)
  assert.equal(limiter.ceiling(), Infinity)
  limiter.observe(1 / 120, true)
  assert.equal(limiter.ceiling(), 80)
  assert.equal(limiter.nativeMs, 1000 * (1 / 120))
  limiter.observe(1 / 120, true, 'native')
  assert.equal(limiter.ceiling(), Infinity)
  assert.equal(limiter.nativeMs, undefined)
  for (let i = 0; i < 12; i++) limiter.observe(1 / 240, true)
  assert.equal(limiter.ceiling(), 1 / ((1 / 240) * 3.5))
  limiter.observe(1 / 240, false)
  assert.equal(limiter.ceiling(), Infinity)
  for (let i = 0; i < 12; i++) limiter.observe(1 / 60, true)
  assert.equal(limiter.nativeMs, undefined)
})

test('首领纹理沿用尺寸、显存提示与粗指针回退边界', () => {
  const compact = 'boss-albedo-compact'
  assert.equal(bossTexture(6144, 'auto', {}), 'boss-albedo')
  assert.equal(bossTexture(6143, 'high', {}), compact)
  for (const preset of ['medium', 'low']) assert.equal(bossTexture(Infinity, preset, {}), compact)
  assert.equal(bossTexture(Infinity, 'high', { navigator: { deviceMemory: 4 } }), compact)
  assert.equal(bossTexture(Infinity, 'high', {
    navigator: { deviceMemory: 8 },
    matchMedia: query => ({ matches: query === '(pointer: coarse)' }),
  }), compact)
})

async function loadSettings(host, suffix) {
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'window')
  Object.defineProperty(globalThis, 'window', { value: host, configurable: true })
  try {
    return (await import('../src/config/graphics.ts?' + suffix)).graphicsSettings
  } finally {
    if (prior) Object.defineProperty(globalThis, 'window', prior)
    else delete globalThis.window
  }
}

test('地址栏画质只临时生效，主动选择才持久化，自动档按场景存档', async () => {
  const data = new Map([['duskward.solo.graphics.v1', 'high'], ['duskward.solo.frameRate.v1', 'native']])
  const changes = []
  const host = {
    localStorage: { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) },
    location: new URL('https://example.test/?quality=auto&other=1#test'),
    history: { state: 1, replaceState: (state, _, url) => changes.push([state, url.href]) },
  }
  const settings = await loadSettings(host, 'override')
  const unsubscribe = settings.subscribe(preset => changes.push(preset))
  assert.equal(settings.value, 'auto')
  assert.equal(settings.frameRate, 'native')
  settings.selectFrameRate('invalid')
  assert.equal(settings.frameRate, 'native')
  settings.selectFrameRate('balanced')
  assert.equal(data.get('duskward.solo.frameRate.v1'), 'balanced')
  const record = { renderer: 'GPU', ratio: 1, width: 1920, height: 1080, level: 1 }
  settings.remember('lion', record)
  assert.equal(settings.recall('lion'), null)
  settings.select('auto')
  settings.select('auto')
  settings.select('performance')
  assert.equal(data.get('duskward.solo.graphics.v1'), 'auto')
  settings.remember('lion', record)
  assert.deepEqual(settings.recall('lion'), record)
  assert.equal(settings.recall('warden'), null)
  unsubscribe()
  settings.select('medium')
  settings.remember('warden', record)
  assert.equal(settings.recall('warden'), null)
  assert.deepEqual(changes, [[1, 'https://example.test/?other=1#test'], 'auto'])
})

test('存储访问被拒绝时仍可在本次会话选择画质和帧率', async () => {
  const settings = await loadSettings({
    get localStorage() { throw new Error('blocked') },
  }, 'blocked')
  assert.equal(settings.value, 'auto')
  settings.select('low')
  settings.selectFrameRate('native')
  assert.equal(settings.value, 'low')
  assert.equal(settings.frameRate, 'native')
  assert.equal(settings.recall('morrow'), null)
})

test('完美翻滚窗口和能量返还不变，困难和噩梦沿用共享充能与首领韧性覆盖', () => {
  const evade = { moves: ['roll'], within: 0.15, power: 20, refund: 0.38, energy: 0.05 }
  assert.equal(mobilityRecharge('easy'), 0)
  assert.deepEqual(withEvasionRules({ tier: 'easy' }), { tier: 'easy', evade })
  for (const tier of ['hard', 'nightmare']) {
    const rules = Object.freeze({ tier, jumpCancel: true })
    const result = withEvasionRules(rules, { rangedBasicPoise: 0.5 })
    assert.equal(mobilityRecharge(tier), 1.65)
    assert.deepEqual(result.evade, { ...evade, refund: 0.65 })
    assert.deepEqual(result.solo, { recharge: 1.65, rangedBasicEnergy: 0.5, rangedBasicPoise: 0.5 })
    assert.equal(withEvasionRules(rules).solo.rangedBasicPoise, 1)
    assert.equal(result.jumpCancel, true)
    assert.ok(Object.isFrozen(result.evade) && Object.isFrozen(result.solo))
  }
})
