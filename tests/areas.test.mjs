import assert from 'node:assert/strict'
import test from 'node:test'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

// The public combat entry is exercised by replay.test.mjs. The geometry helpers
// are internal, so avoid adding a separate browser entry just to expose them.
if (!process.env.DUSKWARD_DIST && !process.env.DUSKWARD_BASELINE) {
  const {
    validateMove, indexMoves, advanceCues, circleArea, outsideArea, frontalArea, stripArea, sectorArea, inArea,
  } = await import(process.env.DUSKWARD_ACTIONS
    ? pathToFileURL(resolve(process.env.DUSKWARD_ACTIONS)).href
    : '../src/combat/actions.ts')

  test('圆、正面、条带和扇形在精确边界保留各自的容差', () => {
    const start = { x: 0, z: 0 }
    const end = { x: 0, z: 2 }
    const strip = stripArea(start, end, 2)
    assert.equal(inArea(circleArea(start, 2), end), false)
    assert.equal(inArea(frontalArea(start, 2), end), true)
    assert.equal(inArea(outsideArea(start, 2), end), false)
    assert.equal(inArea(strip, end), true)
    assert.equal(inArea(strip, { x: 1, z: 2 }), false)
    assert.equal(inArea(strip, { x: 1, z: 2.25 }, 0.25), true)
    const sector = sectorArea(start, 0, 1, 2, 0.2)
    assert.equal(inArea(sector, end), true)
    assert.equal(inArea(sector, start), false)
    const union = { shape: 'union', parts: [strip, sector] }
    assert.equal(inArea(union, start), true)
    assert.throws(() => inArea({ shape: 'unknown' }, end), RangeError)
  })

  test('多段攻击在同一模拟步依次触发，战斗结束后不再补发', () => {
    const state = { result: null }
    const cursor = { next: 0 }
    const sequence = [{ at: 0.11 }, { at: 0.11 }, { at: 0.12 }]
    const order = []
    const emit = (battle, _actor, action, cue, index) => {
      assert.equal(action.next, index)
      assert.equal(cue, sequence[index])
      order.push(index)
      if (index === 1) battle.result = '胜利'
    }
    for (const elapsed of [0.10, 0.13, 0.2]) advanceCues(state, {}, cursor, sequence, elapsed, emit)
    assert.deepEqual(order, [0, 1])
    assert.equal(cursor.next, 2)
  })

  test('无序命中、无效伤害、重复动作编号和错误回调均在注册时拒绝', () => {
    const move = { id: 'edge', hits: [{ at: 0.25, power: 1 }] }
    assert(Object.isFrozen(validateMove(move)))
    assert.throws(() => validateMove({ ...move, hits: [...move.hits, { at: 0.1, power: 1 }] }), RangeError)
    assert.throws(() => validateMove({ ...move, hits: [{ at: 0.25, power: 0 }] }), RangeError)
    assert.throws(() => validateMove({ ...move, begin: true }), TypeError)
    assert.throws(() => indexMoves('test', [move, move]), RangeError)
  })
}
