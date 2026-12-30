// 手柄输入先归一化摇杆和按钮状态，再分发给当前界面。焦点切换时区分持续按住与刚刚按下。
/** @import * as App from '../../types/index.ts' */
import { modifierMask } from './gamepad-bindings.js'
/**
 * @param {string} t
 * @returns {App.GamepadFamily}
 */
function Q(t) {
  return /054c|dualshock|dualsense|playstation|sony|\bPS[345]\b/i.test(t)
    ? 'playstation'
    : /057e|nintendo|joy-con|switch pro/i.test(t)
      ? 'nintendo'
      : /045e|xbox|xinput|microsoft/i.test(t)
        ? 'xbox'
        : 'standard'
}
/**
 * @param {readonly number[]} t
 * @param {number} o
 * @param {number} e
 */
function j(t, o, e) {
  let i = t[o] || 0,
    s = t[o + 1] || 0,
    magnitude = Math.hypot(i, s)
  if (magnitude <= e || !Number.isFinite(magnitude)) return null
  let r = (Math.min(1, magnitude) - e) / ((1 - e) * magnitude)
  return {
    x: i * r,
    y: s * r,
  }
}
/**
 * @param {Gamepad} t
 * @param {number} o
 */
function Z(t, o) {
  let e = 0
  for (let index = 0; index < 16; index++) {
    let button = t.buttons[index]
    if (!button) continue
    let a = 1 << index
    ;(a & modifierMask && Number.isFinite(button.value) ? button.value >= (o & a ? 0.25 : 0.48) : button.pressed) && (e |= a)
  }
  return e
}
/** @param {number} t */
function B(t) {
  let o = []
  for (let e = 0; t; t >>>= 1, e++) t & 1 && o.push(e)
  return o
}
/**
 * @param {import('../../types/index.ts').ControllerHost} options
 * @returns {{ poll(seconds: number): import('../../types/index.ts').GamepadInput | null, reset(): void, rumble(effect: GamepadEffectParameters): void, dispose(): void, readonly family: import('../../types/index.ts').GamepadFamily | null }}
 */
function createController({
  layout,
  onChange,
  onCancel,
  onDisconnect,
  blockReconnect = !1,
  browser = globalThis,
}) {
  let r = browser.window ?? browser,
    document = browser.document,
    abortController = new AbortController(),
    m = {
      signal: abortController.signal,
    },
    /** @type {Map<number, App.PadState>} */ map = new Map(),
    /** @type {App.PadState | null} */ n = null,
    /** @type {string | null} */ p = null,
    v = !1,
    w = !1
  /** @param {App.PadState | null} d */
  function h(d) {
    if (d === n) return
    ;(n && onCancel?.(), (n = d))
    let gamepad = n?.family ?? null,
      dataset = document?.documentElement?.dataset
    ;(dataset && (gamepad ? (dataset.gamepad = gamepad) : delete dataset.gamepad), onChange?.(gamepad))
  }
  function M() {
    ;((v = !0), n && onCancel?.())
  }
  function b() {
    ;(w || M(), (w = !0))
  }
  /** @param {number} d */
  function l(d) {
    !map.delete(d) || n?.index !== d || (blockReconnect && (p = n.id), h(null), onDisconnect?.())
  }
  function g() {
    n && ((n.blocked = n.down), (n.blockMove ||= !!n.move), (n.blockLook ||= !!n.look), h(null))
  }
  for (let d of ['keydown', 'pointerdown', 'wheel'])
    r.addEventListener?.(d, g, {
      ...m,
      capture: !0,
      passive: !0,
    })
  ;(r.addEventListener?.(
    'mousemove',
    (event) => {
      n && !n.buttons && !n.move && !n.look && Math.abs(event.movementX) + Math.abs(event.movementY) > 2 && g()
    },
    m,
  ),
    r.addEventListener?.('gamepaddisconnected', (event) => l(event.gamepad.index), m),
    r.addEventListener?.('blur', b, m),
    r.addEventListener?.('pagehide', b, m),
    document?.addEventListener?.(
      'visibilitychange',
      () => {
        document.hidden && b()
      },
      m,
    ))
  /** @param {number} d */
  function z(d) {
    if (document?.hidden || document?.hasFocus?.() === !1) return (b(), null)
    w = !1
    let E
    try {
      E = browser.navigator?.getGamepads?.()
    } catch {
      E = null
    }
    for (let [y, A] of map) {
      let L = E?.[y]
      ;(!L?.connected || L.id !== A.id || L.mapping !== 'standard') && l(y)
    }
    let x = null
    for (let y of E ?? []) {
      if (!y?.connected || y.mapping !== 'standard') continue
      let { index, id: L } = y,
        C = v
      map.has(index) ||
        (L === p && ((p = null), (C = !0)),
        map.set(index, {
          index,
          id: L,
          family: Q(L),
          down: 0,
          buttons: 0,
          blocked: 0,
        }))
      let c = /** @type {App.PadState} */ (map.get(index)),
        down = Z(y, c.down),
        R = j(y.axes, 0, layout.deadzone),
        V = j(y.axes, 2, layout.deadzone)
      ;((c.blocked = C ? down : c.blocked & down),
        (c.blockMove = !!R && (C || c.blockMove)),
        (c.blockLook = !!V && (C || c.blockLook)),
        (c.down = down),
        (c.previous = C ? 0 : c.buttons),
        (c.buttons = down & ~c.blocked),
        (c.move = c.blockMove ? null : R),
        (c.look = c.blockLook ? null : V),
        (c.actuator = y.vibrationActuator),
        c !== n && (c.buttons & ~c.previous || (!n && !x && (c.move || c.look))) && (x = c))
    }
    if (((v = !1), x && !(n?.buttons || n?.move || n?.look) && h(x), !n)) return null
    let { buttons, previous, move, look, family: family2 } = /** @type {App.PadState & {previous:number}} */ (n),
      N = Math.max(0, Math.min(d, 0.1)),
      I = N * layout.sensitivity,
      O = +!!(buttons & 8192) - +!!(buttons & 4096)
    return {
      family: family2,
      dt: N,
      buttons,
      modifiers: n.down & modifierMask,
      pressed: B(buttons & ~previous),
      released: B(previous & ~buttons),
      x: move?.x ?? 0,
      y: move?.y ?? 0,
      look: look?.x ?? 0,
      dx: (look?.x ?? 0) * I * 1180,
      dy: (look?.y ?? 0) * I * 740,
      zoom: O * N * 900,
    }
  }
  /** @param {GamepadEffectParameters} d */
  function U(d) {
    if (!(!layout.vibration || !n?.actuator?.playEffect))
      try {
        n.actuator.playEffect('dual-rumble', d)?.catch(() => {})
      } catch {}
  }
  function J() {
    ;(abortController.abort(), map.clear(), h(null))
  }
  return {
    poll: z,
    reset: M,
    rumble: U,
    dispose: J,
    get family() {
      return n?.family ?? null
    },
  }
}
var $ = 'button, a[href], input:not([type="hidden"])',
  tt = '[hidden], [inert], [aria-hidden="true"], [aria-disabled="true"], :disabled',
  H = [0, -1],
  T = [0, 1],
  W = [-1, 0],
  X = [1, 0]
/**
 * @param {App.GamepadInput} state
 * @param {number[] | null} i
 */
function et({ buttons, x: o, y: e }, i) {
  if (buttons & 4096) return H
  if (buttons & 8192) return T
  if (buttons & 16384) return W
  if (buttons & 32768) return X
  if (i) {
    let s = o * i[0] + e * i[1]
    if (s >= 0.35 && s + 0.15 >= Math.max(Math.abs(o), Math.abs(e))) return i
  }
  return Math.max(Math.abs(o), Math.abs(e)) < 0.55
    ? null
    : Math.abs(o) > Math.abs(e)
      ? o > 0
        ? X
        : W
      : e > 0
        ? T
        : H
}
/** @param {Element} t */
function nt(t) {
  if (t.closest(tt)) return !1
  if (t.checkVisibility)
    return t.checkVisibility({
      opacityProperty: !0,
      visibilityProperty: !0,
    })
  let computedStyle = getComputedStyle(t)
  return t.getClientRects().length && computedStyle.visibility === 'visible' && computedStyle.opacity !== '0'
}
/**
 * @param {Document | HTMLElement} t
 * @param {Element | null} o
 */
function ot(t, o) {
  let e = t.ownerDocument ?? t,
    i = o?.closest('dialog[open]') ?? Array.from(e.querySelectorAll('dialog[open]')).at(-1)
  if (i && !t.contains(i) && !i.contains(t)) return []
  let s = i && t.contains(i) ? i : t
  return /** @type {HTMLElement[]} */ (Array.from(s.querySelectorAll($)).filter(nt))
}
/**
 * @param {HTMLElement} t
 * @param {number} o
 */
function it(t, o) {
  for (let parentElement = t.parentElement; parentElement; parentElement = parentElement.parentElement) {
    if (o ? parentElement.scrollWidth <= parentElement.clientWidth : parentElement.scrollHeight <= parentElement.clientHeight) continue
    let computedStyle = /** @type {Window} */ (parentElement.ownerDocument.defaultView).getComputedStyle(parentElement),
      s = o ? computedStyle.overflowX : computedStyle.overflowY
    if (s === 'auto' || s === 'scroll') return parentElement
  }
}
/**
 * @param {HTMLElement[]} t
 * @param {HTMLElement} o
 * @param {number[]} direction
 */
function st(t, o, [e, i]) {
  let boundingClientRect = o.getBoundingClientRect(),
    a = it(o, e),
    r,
    f = 1 / 0,
    k = !1
  for (let m of t) {
    if (m === o) continue
    let boundingClientRect2 = m.getBoundingClientRect(),
      n = boundingClientRect2.left - boundingClientRect.left + (boundingClientRect2.width - boundingClientRect.width) / 2,
      p = boundingClientRect2.top - boundingClientRect.top + (boundingClientRect2.height - boundingClientRect.height) / 2,
      v = n * e + p * i,
      w = (boundingClientRect.width + boundingClientRect2.width) / 2,
      h = (boundingClientRect.height + boundingClientRect2.height) / 2
    if (v < (e ? w : h) - 1) continue
    let M = Math.abs(e ? p : n),
      b = Math.max(0, M - (e ? h : w)),
      l = v + M * 0.5 + b * 3,
      g = !!a && b === 0 && a.contains(m)
    ;(g !== k ? g : l < f) && ((k = g), (f = l), (r = m))
  }
  return r
}
/** @param {HTMLElement} t */
function Y(t) {
  ;(t.focus({
    preventScroll: !0,
  }),
    t.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    }))
}
/**
 * @param {HTMLInputElement} t
 * @param {number} o
 */
function ct(t, o) {
  let e = t.value
  ;(o > 0 ? t.stepUp() : t.stepDown(),
    t.value !== e &&
      (t.dispatchEvent(
        new Event('input', {
          bubbles: !0,
        }),
      ),
      t.dispatchEvent(
        new Event('change', {
          bubbles: !0,
        }),
      )))
}
function createInputBuffer() {
  let /** @type {number[] | null} */ t, /** @type {number} */ o, /** @type {HTMLElement | Document | null} */ e, /** @type {Element | null} */ i
  function s() {
    ;((t = e = i = null), (o = 0))
  }
  /**
   * @param {import('../../types/index.ts').GamepadInput} r
   * @param {import('../../types/index.ts').ControllerOptions} [options]
   */
  function a(r, { root = document, initial, back } = {}) {
    let u = /** @type {Document} */ (root.ownerDocument ?? root),
      activeElement = u.activeElement,
      p = et(r, t),
      v = r.pressed.includes(0),
      w = r.pressed.includes(1),
      h = p && p === t
    h && (o -= r.dt)
    let M = p && (!h || o <= 0)
    if (((t = p), v || w || !h ? (o = 0.36) : M && (o = 0.11), w)) {
      ;((i = null), back?.())
      return
    }
    if (!M && !v && root === e && activeElement === i) return
    e = root
    let b = ot(root, activeElement),
      l = /** @type {HTMLElement | undefined} */ (
        /** @type {readonly (Element | null)[]} */ (b).includes(activeElement)
          ? activeElement
          : /** @type {readonly (HTMLElement | undefined)[]} */ (b).includes(initial) ? initial : b[0])
    if (!l) {
      i = activeElement
      return
    }
    if (v) {
      ;((i = null), l !== activeElement && Y(l), u.activeElement === l && (l === activeElement || l === initial) && l.click())
      return
    }
    let g = l
    ;(M && (/** @type {HTMLInputElement} */ (l).type === 'range' && /** @type {number[]} */ (p)[0] ? ct(/** @type {HTMLInputElement} */ (l), /** @type {number[]} */ (p)[0]) : (g = st(b, l, /** @type {number[]} */ (p)) ?? l)), g !== activeElement && Y(g), (i = g))
  }
  return {
    update: a,
    reset: s,
  }
}
export { createController, createInputBuffer }
