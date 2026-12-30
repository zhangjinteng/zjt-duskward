// 菜单按帧读取手柄状态并响应焦点移动与确认。关闭界面后取消帧回调和事件监听。
import { createController, createInputBuffer } from './controller.js'

/**
 * @param {HTMLElement} root
 * @param {HTMLElement} initial
 * @param {{ active: boolean, layout: import('../../types/index.ts').PadBindings }} i
 * @param {import('../../types/index.ts').PlatformListener} n
 */
function bindMenuGamepad(root, initial, i, n, browser = window) {
  if (!browser.navigator.getGamepads) return () => {}
  let inputBuffer = createInputBuffer(),
    set = new Set(),
    a = {
      root,
      initial,
    },
    s,
    c,
    u,
    f,
    h,
    b = n.listen((g) => {
      f = g
    })
  function m(g) {
    if (f || root.hidden || i.active) (h || s.reset(), (h = !0))
    else {
      h = !1
      let v = s.poll((g - c) / 1e3)
      v && inputBuffer.update(v, a)
    }
    ;((c = g), set.size && (u = browser.requestAnimationFrame(m)))
  }
  function p({ gamepad }) {
    !gamepad?.connected ||
      gamepad.mapping !== 'standard' ||
      (set.add(gamepad.index),
      u == null &&
        ((s ??= createController({
          browser,
          layout: i.layout,
          onCancel: inputBuffer.reset,
        })),
        s.reset(),
        (c = browser.performance.now()),
        (u = browser.requestAnimationFrame(m))))
  }
  function d({ gamepad }) {
    ;(set.delete(gamepad.index), !set.size && (browser.cancelAnimationFrame(u), (u = null)))
  }
  ;(browser.addEventListener('gamepadconnected', p), browser.addEventListener('gamepaddisconnected', d))
  try {
    for (let gamepad of browser.navigator.getGamepads())
      p({
        gamepad,
      })
  } catch {}
  return () => {
    ;(b(),
      s?.dispose(),
      inputBuffer.reset(),
      browser.removeEventListener('gamepadconnected', p),
      browser.removeEventListener('gamepaddisconnected', d),
      browser.cancelAnimationFrame(u),
      set.clear())
  }
}

export { bindMenuGamepad }
