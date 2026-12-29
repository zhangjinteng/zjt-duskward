import test from 'node:test'
import assert from 'node:assert/strict'
import { gameModule } from './game-module.mjs'

const { createFrameLoop } = await gameModule('core/frame-loop.ts', 'session-MHXTAT6M.js', session => {
  // Release 53935be inlined the frame loop before the rumble presets.
  const start = session.indexOf('var Ee=Object.freeze({immortal:')
  const end = session.indexOf('var Re={hit:{duration:')
  assert.ok(start >= 0 && end > start, 'Missing frame loop in 53935be')
  return session.slice(start, end) + ';export { Le as createFrameLoop }'
})

const step = 1 / 120

function simulation(overrides = {}, capture = {}) {
  let clock = 0
  let next
  let controls
  const events = []
  const browser = {
    document: { hidden: false },
    performance: { now: () => clock },
    requestAnimationFrame(fn) { next = fn },
  }
  const hooks = {
    step,
    longest: 0.083,
    poll(dt) { events.push(['poll', dt]) },
    begin(dt) { events.push(['begin', dt]) },
    update(dt) { events.push(['tick', dt]) },
    render(dt, at) { events.push(['render', dt, at]) },
    redraw(at) { events.push(['redraw', at]) },
    paused(on) { events.push(['pause', on]) },
    protect() { events.push(['protect']) },
    ...overrides,
  }
  const loop = createFrameLoop(hooks, {
    browser,
    connect(_, ui) {
      controls = ui
      return { rendered() { events.push(['paint']) }, ...capture }
    },
  })
  loop.start()
  return {
    browser, loop, controls, events,
    frame(at) {
      clock = at
      const call = next
      next = undefined
      call(at)
    },
    scheduled: () => !!next,
    values(name) { return events.filter(([kind]) => kind === name).map(([, value]) => value) },
  }
}

test('不同刷新率下的 120 Hz 固定步长累计次数与原版一致', () => {
  // Recorded from 53935be. At 144 Hz the fractional remainder spills into the next second.
  for (const [fps, count] of [[15, 120], [30, 120], [60, 120], [120, 120], [144, 119], [240, 120]]) {
    const { frame, values } = simulation()
    for (let i = 1; i <= fps; i++) frame(i * 1000 / fps)
    assert.equal(values('poll').length, fps)
    assert.equal(values('render').length, fps)
    assert.deepEqual(values('tick'), Array(count).fill(step), String(fps))
  }
})

test('渲染限帧不会合并输入轮询，长帧最多补算 83 毫秒', () => {
  const { frame, values } = simulation({ ceiling: () => 60 })
  for (const at of [8, 16, 17, 18, 34, 235, 236, 251, 252]) frame(at)
  assert.deepEqual(values('poll'), [0.008, 0.008, 0.001, 0.001, 0.016, 0.201, 0.001, 0.015, 0.001])
  assert.deepEqual(values('render'), [0.017, 0.017, 0.083, 0.017])
  assert.equal(values('tick').length, 16)
})

test('暂停、手动单步和恢复保留原来的不足一步的余量，不补算隐藏的时间', () => {
  const { frame, controls, loop, browser, values } = simulation()
  frame(7)
  controls.pause(true)
  assert.equal(loop.paused, true)
  frame(30)
  frame(40)
  assert.equal(controls.step(), true)
  frame(55)
  loop.invalidate()
  frame(65)
  browser.document.hidden = true
  frame(500)
  browser.document.hidden = false
  assert.deepEqual(values('redraw'), [30, 65])
  assert.equal(values('tick').length, 2)
  loop.pause(false)
  assert.equal(controls.step(), false)
  frame(502)
  assert.equal(values('tick').length, 3)
  assert.deepEqual(values('render'), [0.007, 1 / 60, 0.002])
  assert.deepEqual(values('pause'), [true, false])
})

test('重新开战时 reset 清除余量，sync 忽略限帧且重置输入时钟', () => {
  const { frame, loop, values } = simulation({
    ceiling: () => 60,
    nominal: 1 / 60,
    rate: () => 0.5,
  })
  frame(4)
  loop.sync()
  frame(5)
  frame(205)
  loop.reset()
  loop.sync()
  frame(209)
  frame(226)
  assert.deepEqual(values('poll'), [0.004, 0, 0.2, 0, 0.017])
  assert.deepEqual(values('render'), [step, 0.0415, step, 0.0085])
  assert.equal(values('tick').length, 7)
})

test('逐帧顺序保持输入、逻辑、绘制，冻结时只重绘', () => {
  let frozen = false
  const { frame, events } = simulation({ frozen: () => frozen }, { immortal: true, capturing: true })
  frame(17)
  frozen = true
  frame(20)
  assert.deepEqual(events.map(([type]) => type), [
    'poll', 'begin', 'tick', 'protect', 'tick', 'protect', 'render', 'paint',
    'poll', 'redraw', 'paint',
  ])
})

test('帧开始时拒绝推进仍然绘制当前状态，下一帧不补算该段时间', () => {
  let ready = false
  const { frame, values } = simulation({ begin: () => ready })
  frame(40)
  ready = true
  frame(50)
  assert.deepEqual(values('render'), [0.04, 0.01])
  assert.deepEqual(values('tick'), [step])
})

test('帧处理失败时通知游戏并停止调度', () => {
  const failure = new Error('frame error')
  const errors = []
  const { frame, scheduled } = simulation({
    update() { throw failure },
    failed(error) { errors.push(error) },
  })
  frame(10)
  assert.deepEqual(errors, [failure])
  assert.equal(scheduled(), false)
})
