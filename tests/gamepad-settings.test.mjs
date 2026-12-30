import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

// These helpers are private to the production chunks and have no standalone entry.
if (!process.env.DUSKWARD_BASELINE && !process.env.DUSKWARD_DIST) {
  const html = readFileSync('index.html', 'utf8')
  globalThis.__MOTION_ICONS__ = []
  const { createKeyDialog } = await gameModule('ui/key-dialog.js')
  const { createGamepadBindings } = await gameModule('input/gamepad-bindings.js')

  test('手柄设置页使用真实 HTML 中的输出框，更新灵敏度、死区和进度并支持还原', (t) => {
    // Only the orbit binding is needed to switch tabs. Missing IDs must return
    // null, just as they would in a browser, rather than create new elements.
    function element(tag) {
      return {
        tag, children: [], dataset: {}, attributes: {},
        get valueAsNumber() { return Number(this.value) },
        setAttribute(key, value) { this.attributes[key] = value },
        style: { setProperty(key, value) { this[key] = value } },
        classList: { toggle() {} },
        addEventListener() {}, querySelectorAll() { return [] },
        append(...nodes) { this.children.push(...nodes) },
        querySelector(name) { return this.children.find(node => node.tag === name) },
      }
    }
    const ids = new Map()
    for (const [, tag, attrs] of html.matchAll(/<(\w+)\b([^>]*\bid="[^"]+"[^>]*)>/g)) {
      const node = element(tag)
      for (const [, key, value] of attrs.matchAll(/(\w+)="([^"]*)"/g)) node[key] = value
      ids.set(node.id, node)
    }
    const get = id => ids.get(id) ?? null
    globalThis.document = { getElementById: get, createElement: element }
    globalThis.window = { addEventListener() {} }
    t.after(() => { delete globalThis.window; delete globalThis.document })
    const pad = createGamepadBindings({ browser: {} })
    createKeyDialog({ actions: ['orbit'] }, () => {}, undefined, false, pad)
    get('controllerTab').onclick()
    function check(id, level) {
      const range = get(id)
      const output = get(id + 'Value')
      assert.equal(output.tag, 'output')
      assert.equal(output.for, id)
      assert.equal(output.value, level + '%')
      assert.equal(range.attributes['aria-valuetext'], output.value)
      assert.equal(pad[id], level / 100)
      const progress = (level - Number(range.min)) / (Number(range.max) - Number(range.min))
      assert.equal(range.style['--level'], progress * 100 + '%')
    }
    check('sensitivity', 100)
    check('deadzone', 16)
    for (const [id, values] of [['sensitivity', [25, 250, 130]], ['deadzone', [5, 40, 23]]]) {
      for (const value of values) {
        get(id).value = String(value)
        get(id).oninput()
        check(id, value)
      }
    }
    get('resetKeys').onclick()
    check('sensitivity', 100)
    check('deadzone', 16)
  })
}
