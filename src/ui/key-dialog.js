// 改键时先捕获设备输入，再按键盘或手柄规则检查组合与冲突。确认保存前可重置或取消。
/** @import * as App from '../../types/index.ts' */
import {
  gamepadButtonName,
  chordMask,
  gamepadChordName,
  createGamepadBindings,
} from '../input/gamepad-bindings.js'
import { paintEmblem, createSkillIcon } from './armory.js'
import { g as St } from '../skills/fusion.js'
import { keyLabel } from '../input/keyboard.js'
import { defaultWeapon } from '../config/rules.js'

var H = /** @template {keyof App.KeyShell} K @param {K} e */
  (e) => /** @type {App.KeyShell[K]} */ (document.getElementById(e)),
  sn = St({
    weapon: /** @type {App.Weapon} */ (defaultWeapon),
  }),
  me = {
    movementKeys: {
      forward: '前进',
      back: '后退',
      left: '左移',
      right: '右移',
      orbit: '旋转视角',
    },
    gameKeys: {
      menu: '菜单',
      restart: '重新开始',
      audio: '声音',
      perspective: '竞技场视角',
    },
    combatKeys: {
      ...Object.fromEntries(sn.map(({ id: e, name }) => [e, name])),
      jump: '跳跃 / 二段跳',
      swap: '切换武器',
      lock: '锁定目标',
      nextTarget: '下一个目标',
      previousTarget: '上一个目标',
    },
  },
  /** @type {Record<string,string>} */ on = {
    forward: '\u2191',
    back: '\u2193',
    left: '\u2190',
    right: '\u2192',
    orbit: '\u27F3',
  }

/** @param {string} e */
function Rn(e) {
  if (Object.hasOwn(on, e)) {
    let element = document.createElement('i')
    return ((element.textContent = on[e]), element)
  }
  if (Object.hasOwn(me.gameKeys, e)) {
    let t = /** @type {SVGElement} */ (/** @type {SVGElement} */ (H(/** @type {App.ShellId} */ (e)).querySelector('svg')).cloneNode(!0))
    return (t.querySelector('.slash')?.remove(), t)
  }
  return (
    createSkillIcon(e) ??
    Object.assign(document.createElement('div'), {
      className: 'icon',
    })
  )
}

/**
 * @param {string} e
 * @param {App.DialogOptions["glyph"]} [t]
 */
function $e(e, t) {
  let geometry = t?.(e) ?? Rn(e)
  return (geometry.setAttribute('aria-hidden', 'true'), geometry)
}

/**
 * @param {string} action
 * @param {string} textContent
 * @param {App.DialogOptions["glyph"]} [i]
 */
function Hn(action, textContent, i) {
  let divElement = document.createElement('div')
  ;((divElement.className = 'binding-row'), (divElement.dataset.action = action))
  let spanElement = document.createElement('span')
  return ((spanElement.textContent = textContent), divElement.append($e(action, i), spanElement), divElement)
}

/**
 * @param {string} e
 * @param {string} t
 * @param {string} i
 */
function rn(e, t, i) {
  let divElement = document.createElement('div')
  for (let textContent of [e, t || '\u2014', '\u2192', i || '\u2014']) {
    let spanElement = document.createElement('span')
    ;((spanElement.textContent = textContent), divElement.append(spanElement))
  }
  return divElement
}

/** @param {App.PadBindings} e */
function bindVibration(e) {
  let geometry = H('vibration')
  function i() {
    ;((geometry.textContent = e.vibration ? '开' : '关'), geometry.setAttribute('aria-pressed', String(e.vibration)))
  }
  geometry.onclick = () => {
    ;(e.setPreference('vibration', !e.vibration), i())
  }
  let n = /** @type {('sensitivity'|'deadzone')[]} */ (['sensitivity', 'deadzone']).map((r) => {
    let geometry2 = H(r),
      l = H(/** @type {`${typeof r}Value`} */ (r + 'Value'))
    function a() {
      /** @type {{value:string|number}} */ (geometry2).value = Math.round(e[r] * 100)
      let s = (geometry2.valueAsNumber - +geometry2.min) / (+geometry2.max - +geometry2.min)
      ;(geometry2.style.setProperty('--level', s * 100 + '%'),
        (l.value = geometry2.value + '%'),
        geometry2.setAttribute('aria-valuetext', l.value))
    }
    return (
      (geometry2.oninput = () => {
        ;(e.setPreference(r, Number(geometry2.value) / 100), a())
      }),
      a
    )
  })
  return () => {
    i()
    for (let r of n) r()
  }
}

/**
 * @param {import('../../types/index.ts').KeyBindings} e
 * @param {(open: boolean) => void} t
 * @param {() => readonly ({id: string, name: string} & Partial<App.SkillIcon>)[]} [i]
 * @param {boolean} [n]
 * @param {import('../../types/index.ts').PadBindings} [gamepadBindings]
 * @param {Omit<import('../../types/index.ts').DialogOptions, 'trigger'> & {trigger?: HTMLElement | null}} [options]
 */
function createKeyDialog(
  e,
  t,
  i = () => sn,
  n = !1,
  gamepadBindings = createGamepadBindings(),
  { trigger = H('settings'), glyph, onCapture } = {},
) {
  let /** @type {Record<string,string>} */ s = {
      ...me.movementKeys,
      ...me.gameKeys,
      ...me.combatKeys,
    },
    map = /** @type {Map<string, App.KeyLabel>} */ (new Map()),
    u = H('settingsDialog'),
    geometry = H('keyboardTab'),
    geometry2 = H('controllerTab'),
    b = bindVibration(gamepadBindings),
    m = H('bindingList'),
    element = H('keyCapture'),
    d = H('capturePrompt'),
    g = H('clearKey'),
    v = H('cancelKey'),
    E = H('keyConflict'),
    P = H('swapKeys'),
    /** @type {App.KeySlot[]} */ F = [],
    /** @type {App.KeyCapture | null} */ x = null,
    T = !1,
    /** @type {App.GamepadFamily} */ M = 'standard',
    W = /** @param {string} y @param {0 | 1} K */ (y, K) => (T ? gamepadBindings.chordFor(y) : e.keysFor(y)[K]),
    k = /** @param {App.AssignedKey} y */ (y) => (T ? gamepadChordName(/** @type {number | null | undefined} */ (y), M) : keyLabel(/** @type {string | null} */ (y)))
  function C() {
    if (T) {
      H('padMenu').textContent = gamepadBindings.labelFor('menu', M)
      let y = H('padSettings')
      ;(y && (y.textContent = gamepadBindings.labelFor('settings', M)), b())
    }
    for (let { id: y, row, index, button, savedKey, savedChord } of F) {
      if (((row.hidden = T && !gamepadBindings.actions.includes(y)), (button.hidden = T && index === 1), row.hidden || button.hidden)) {
        delete button.dataset.changed
        continue
      }
      let ee = W(y, index),
        te = k(ee)
      ;((button.textContent = te || '+'), button.classList.toggle('empty', !ee))
      let slot = T ? 'controller' : index ? 'alternate' : 'primary'
      ;((button.dataset.slot = slot),
        ee !== (T ? savedChord : savedKey) ? (button.dataset.changed = '') : delete button.dataset.changed,
        button.setAttribute('aria-label', [s[y], slot, te || 'unbound'].join(', ')))
    }
  }
  /** @param {boolean} y */
  function I(y) {
    ;((T = y),
      geometry.setAttribute('aria-pressed', String(!y)),
      geometry2.setAttribute('aria-pressed', String(y)),
      m.classList.toggle('controller', y))
    for (let q of /** @type {NodeListOf<HTMLElement>} */ (m.querySelectorAll('.pad-controls'))) q.hidden = !y
    ;((H('padOptions').hidden = !y),
      (s.orbit = y ? me.combatKeys.lock : n ? 'Center camera' : me.movementKeys.orbit))
    let K = /** @type {App.KeyLabel} */ (map.get('orbit'))
    ;((K.textContent = s.orbit),
      glyph && K.previousElementSibling.replaceWith($e(y ? 'lock' : 'orbit', glyph)),
      C(),
      (m.scrollTop = 0))
  }
  ;((geometry.onclick = () => I(!1)), (geometry2.onclick = () => I(!0)))
  function G() {
    ;((g.textContent = T ? 'Clear \xB7 ' + gamepadButtonName(9, M) : '清除'),
      (v.textContent = T ? 'Cancel \xB7 ' + gamepadButtonName(8, M) : '取消'))
  }
  /**
   * @param {App.KeyAction} action
   * @param {0 | 1} K
   * @param {HTMLButtonElement} button
   */
  function j(action, K, button) {
    let before = W(action, K)
    ;((x = {
      id: action,
      index: K,
      before,
      button,
    }),
      (button.dataset.editing = ''),
      (element.dataset.action = action),
      (element.dataset.slot = button.dataset.slot),
      (H('captureTitle').textContent = s[action]),
      onCapture?.(button.dataset.slot, k(before)),
      (d.textContent = T ? '手柄按键' : 'Press a key or mouse button'),
      G(),
      (g.hidden = !before),
      (P.hidden = !0),
      E.replaceChildren(),
      element.showModal())
  }
  function X() {
    x &&
      (delete x.button.dataset.editing,
      x.other && delete x.other.dataset.conflict,
      delete element.dataset.action,
      delete element.dataset.slot,
      (x = null),
      element.close())
  }
  /** @param {App.AssignedKey} y */
  function S(y) {
    ;(T ? gamepadBindings.assign(/** @type {App.KeyCapture} */ (x).id, /** @type {number | null} */ (y)) : e.assign(/** @type {App.KeyCapture} */ (x).id, /** @type {App.KeyCapture} */ (x).index, /** @type {string | null} */ (y)), C(), X())
  }
  /** @param {number | string} pending */
  function L(pending) {
    if (!k(pending)) {
      d.textContent = '按键不可用'
      return
    }
    let { id: K, before } = /** @type {App.KeyCapture} */ (x),
      D = F.find((U) => !U.row.hidden && !U.button.hidden && W(U.id, U.index) === pending)
    if (!D || D.id === K) return S(pending)
    ;((/** @type {App.KeyCapture} */ (x).pending = pending),
      (/** @type {App.KeyCapture} */ (x).other = D.button),
      (D.button.dataset.conflict = ''),
      (d.textContent = before ? 'Swap bindings?' : 'Move binding?'),
      E.replaceChildren(rn(s[K], k(before), k(pending)), rn(s[D.id], k(pending), k(before))),
      (g.hidden = !0),
      (P.hidden = !1),
      (P.textContent = before ? 'Swap' : '移动'),
      P.focus({
        preventScroll: !0,
      }))
  }
  for (let [y, K] of Object.entries(me))
    for (let q of /** @type {App.KeyAction[]} */ (Object.keys(K))) {
      if (!e.actions.includes(q)) continue
      let row = Hn(q, s[q], glyph)
      map.set(q, /** @type {App.KeyLabel} */ (row.querySelector('span')))
      for (let U of /** @type {const} */ ([0, 1])) {
        let buttonElement = document.createElement('button')
        ;((buttonElement.type = 'button'),
          buttonElement.setAttribute('aria-haspopup', 'dialog'),
          (buttonElement.onclick = () => j(q, U, buttonElement)),
          F.push({
            id: q,
            row,
            index: U,
            button: buttonElement,
          }),
          row.append(buttonElement))
      }
      H(/** @type {keyof typeof me} */ (y)).append(row)
    }
  ;(window.addEventListener(
    'keydown',
    (event) => {
      if (!u.open) return
      let { code } = event,
        q = ['Enter', 'Space', 'NumpadEnter'].includes(code)
      if (event.repeat && (q || code === 'Escape')) {
        event.preventDefault()
        return
      }
      if (code === 'Escape') {
        ;(event.preventDefault(), event.stopPropagation(), J())
        return
      }
      T ||
        !x ||
        x.pending ||
        code === 'Tab' ||
        event.metaKey ||
        event.isComposing ||
        (q && /** @type {Element} */ (event.target).closest?.('button')) ||
        (event.preventDefault(), event.stopPropagation(), event.repeat || L(code))
    },
    !0,
  ),
    element.addEventListener('pointerdown', (event) => {
      if (event.target === element) {
        let { top, bottom, left, right } = element.getBoundingClientRect()
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          ;(event.preventDefault(), X())
          return
        }
      }
      T ||
        !x ||
        x.pending ||
        event.pointerType !== 'mouse' ||
        (event.button === 0 && /** @type {Element} */ (event.target).closest('button')) ||
        (event.preventDefault(), L('Mouse' + event.button))
    }))
  for (let y of [u, element])
    for (let K of ['contextmenu', 'auxclick']) y.addEventListener(K, (event) => event.preventDefault())
  ;(window.addEventListener('blur', () => {
    x && X()
  }),
    (element.oncancel = (event) => {
      ;(event.preventDefault(), X())
    }),
    (g.onclick = () => S(null)),
    (P.onclick = () => S(/** @type {App.KeyCapture} */ (x).pending)),
    (v.onclick = X))
  /** @param {boolean} y */
  function z(y) {
    for (let K of [e, gamepadBindings]) y ? K.save() : K.cancel()
    ;(u.close(), t(!1))
  }
  function J() {
    x ? X() : u.open && z(!1)
  }
  function fe() {
    let y = i()
    for (let q of y) {
      let { id: D, name, weapon } = q
      s[D] = name
      let ee = map.get(D)
      if (!ee) continue
      ee.textContent = name
      let previousElementSibling = ee.previousElementSibling
      ;(glyph && !!weapon !== previousElementSibling.hasAttribute('data-kit') && previousElementSibling.replaceWith($e(D, weapon ? void 0 : glyph)),
        weapon && paintEmblem(/** @type {HTMLElement} */ (ee.previousElementSibling), /** @type {App.SkillIcon} */ (q)))
    }
    for (let q of F) ((q.savedKey = e.keysFor(q.id)[q.index]), (q.savedChord = gamepadBindings.chordFor(q.id)))
    let gamepad = document.documentElement.dataset.gamepad
    ;(gamepad && (M = gamepad),
      I(!!gamepad),
      u.showModal(),
      (T ? geometry2 : geometry).focus({
        preventScroll: !0,
      }),
      t(!0))
  }
  return (
    trigger && (trigger.onclick = fe),
    (u.oncancel = (event) => {
      ;(event.preventDefault(), z(!1))
    }),
    (H('resetKeys').onclick = () => {
      ;((T ? gamepadBindings : e).reset(), C())
    }),
    (H('closeSettings').onclick = H('cancelSettings').onclick = () => z(!1)),
    (H('saveSettings').onclick = () => z(!0)),
    {
      open: fe,
      back: J,
      /** @param {import('../../types/index.ts').GamepadInput} y */
      capture(y) {
        if (!u.open || (y.family && y.family !== M && ((M = y.family), T && C(), x && G()), !T || !x))
          return !1
        if (y.pressed.includes(8)) return (X(), !0)
        if (/** @type {App.KeyCapture} */ (x).pending) return !1
        if (y.pressed.includes(9)) return (/** @type {App.KeyCapture} */ (x).before && S(null), !0)
        for (let pressedItem of y.pressed) {
          let U = chordMask(pressedItem, y.modifiers)
          if (U) return (L(U), !0)
        }
        let K = [6, 7].filter((D) => y.modifiers & (1 << D)),
          textContent = K.length === 1 ? gamepadButtonName(K[0], M) + ' + \u2026' : '手柄按键'
        return (d.textContent !== textContent && (d.textContent = textContent), !0)
      },
    }
  )
}

export { createKeyDialog }
