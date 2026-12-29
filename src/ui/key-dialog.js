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

var H = (e) => document.getElementById(e),
  sn = St({
    weapon: defaultWeapon,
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
      ...Object.fromEntries(sn.map(({ id: e, name: t }) => [e, t])),
      jump: '跳跃 / 二段跳',
      swap: '切换武器',
      lock: '锁定目标',
      nextTarget: '下一个目标',
      previousTarget: '上一个目标',
    },
  },
  on = {
    forward: '\u2191',
    back: '\u2193',
    left: '\u2190',
    right: '\u2192',
    orbit: '\u27F3',
  }

function Rn(e) {
  if (Object.hasOwn(on, e)) {
    let t = document.createElement('i')
    return ((t.textContent = on[e]), t)
  }
  if (Object.hasOwn(me.gameKeys, e)) {
    let t = H(e).querySelector('svg').cloneNode(!0)
    return (t.querySelector('.slash')?.remove(), t)
  }
  return (
    createSkillIcon(e) ??
    Object.assign(document.createElement('div'), {
      className: 'icon',
    })
  )
}

function $e(e, t) {
  let i = t?.(e) ?? Rn(e)
  return (i.setAttribute('aria-hidden', 'true'), i)
}

function Hn(e, t, i) {
  let n = document.createElement('div')
  ;((n.className = 'binding-row'), (n.dataset.action = e))
  let r = document.createElement('span')
  return ((r.textContent = t), n.append($e(e, i), r), n)
}

function rn(e, t, i) {
  let n = document.createElement('div')
  for (let r of [e, t || '\u2014', '\u2192', i || '\u2014']) {
    let o = document.createElement('span')
    ;((o.textContent = r), n.append(o))
  }
  return n
}

function bindVibration(e) {
  let t = H('vibration')
  function i() {
    ;((t.textContent = e.vibration ? '开' : '关'), t.setAttribute('aria-pressed', String(e.vibration)))
  }
  t.onclick = () => {
    ;(e.setPreference('vibration', !e.vibration), i())
  }
  let n = ['sensitivity', 'deadzone'].map((r) => {
    let o = H(r),
      l = H(r + '数值')
    function a() {
      o.value = Math.round(e[r] * 100)
      let s = (o.valueAsNumber - o.min) / (o.max - o.min)
      ;(o.style.setProperty('--level', s * 100 + '%'),
        (l.value = o.value + '%'),
        o.setAttribute('aria-valuetext', l.value))
    }
    return (
      (o.oninput = () => {
        ;(e.setPreference(r, Number(o.value) / 100), a())
      }),
      a
    )
  })
  return () => {
    i()
    for (let r of n) r()
  }
}

function createKeyDialog(
  e,
  t,
  i = () => sn,
  n = !1,
  r = createGamepadBindings(),
  { trigger: o = H('settings'), glyph: l, onCapture: a } = {},
) {
  let s = {
      ...me.movementKeys,
      ...me.gameKeys,
      ...me.combatKeys,
    },
    c = new Map(),
    u = H('settingsDialog'),
    f = H('keyboardTab'),
    h = H('controllerTab'),
    b = bindVibration(r),
    m = H('bindingList'),
    p = H('keyCapture'),
    d = H('capturePrompt'),
    g = H('clearKey'),
    v = H('cancelKey'),
    E = H('keyConflict'),
    P = H('swapKeys'),
    F = [],
    x = null,
    T = !1,
    M = 'standard',
    W = (y, K) => (T ? r.chordFor(y) : e.keysFor(y)[K]),
    k = (y) => (T ? gamepadChordName(y, M) : keyLabel(y))
  function C() {
    if (T) {
      H('padMenu').textContent = r.labelFor('menu', M)
      let y = H('padSettings')
      ;(y && (y.textContent = r.labelFor('settings', M)), b())
    }
    for (let { id: y, row: K, index: q, button: D, savedKey: U, savedChord: V } of F) {
      if (((K.hidden = T && !r.actions.includes(y)), (D.hidden = T && q === 1), K.hidden || D.hidden)) {
        delete D.dataset.changed
        continue
      }
      let ee = W(y, q),
        te = k(ee)
      ;((D.textContent = te || '+'), D.classList.toggle('empty', !ee))
      let Ee = T ? 'controller' : q ? 'alternate' : 'primary'
      ;((D.dataset.slot = Ee),
        ee !== (T ? V : U) ? (D.dataset.changed = '') : delete D.dataset.changed,
        D.setAttribute('aria-label', [s[y], Ee, te || 'unbound'].join(', ')))
    }
  }
  function I(y) {
    ;((T = y),
      f.setAttribute('aria-pressed', String(!y)),
      h.setAttribute('aria-pressed', String(y)),
      m.classList.toggle('controller', y))
    for (let q of m.querySelectorAll('.pad-controls')) q.hidden = !y
    ;((H('padOptions').hidden = !y),
      (s.orbit = y ? me.combatKeys.lock : n ? 'Center camera' : me.movementKeys.orbit))
    let K = c.get('orbit')
    ;((K.textContent = s.orbit),
      l && K.previousElementSibling.replaceWith($e(y ? 'lock' : 'orbit', l)),
      C(),
      (m.scrollTop = 0))
  }
  ;((f.onclick = () => I(!1)), (h.onclick = () => I(!0)))
  function G() {
    ;((g.textContent = T ? 'Clear \xB7 ' + gamepadButtonName(9, M) : '清除'),
      (v.textContent = T ? 'Cancel \xB7 ' + gamepadButtonName(8, M) : '取消'))
  }
  function j(y, K, q) {
    let D = W(y, K)
    ;((x = {
      id: y,
      index: K,
      before: D,
      button: q,
    }),
      (q.dataset.editing = ''),
      (p.dataset.action = y),
      (p.dataset.slot = q.dataset.slot),
      (H('captureTitle').textContent = s[y]),
      a?.(q.dataset.slot, k(D)),
      (d.textContent = T ? '手柄按键' : 'Press a key or mouse button'),
      G(),
      (g.hidden = !D),
      (P.hidden = !0),
      E.replaceChildren(),
      p.showModal())
  }
  function X() {
    x &&
      (delete x.button.dataset.editing,
      x.other && delete x.other.dataset.conflict,
      delete p.dataset.action,
      delete p.dataset.slot,
      (x = null),
      p.close())
  }
  function S(y) {
    ;(T ? r.assign(x.id, y) : e.assign(x.id, x.index, y), C(), X())
  }
  function L(y) {
    if (!k(y)) {
      d.textContent = '按键不可用'
      return
    }
    let { id: K, before: q } = x,
      D = F.find((U) => !U.row.hidden && !U.button.hidden && W(U.id, U.index) === y)
    if (!D || D.id === K) return S(y)
    ;((x.pending = y),
      (x.other = D.button),
      (D.button.dataset.conflict = ''),
      (d.textContent = q ? 'Swap bindings?' : 'Move binding?'),
      E.replaceChildren(rn(s[K], k(q), k(y)), rn(s[D.id], k(y), k(q))),
      (g.hidden = !0),
      (P.hidden = !1),
      (P.textContent = q ? 'Swap' : '移动'),
      P.focus({
        preventScroll: !0,
      }))
  }
  for (let [y, K] of Object.entries(me))
    for (let q of Object.keys(K)) {
      if (!e.actions.includes(q)) continue
      let D = Hn(q, s[q], l)
      c.set(q, D.querySelector('span'))
      for (let U of [0, 1]) {
        let V = document.createElement('button')
        ;((V.type = 'button'),
          V.setAttribute('aria-haspopup', 'dialog'),
          (V.onclick = () => j(q, U, V)),
          F.push({
            id: q,
            row: D,
            index: U,
            button: V,
          }),
          D.append(V))
      }
      H(y).append(D)
    }
  ;(window.addEventListener(
    'keydown',
    (y) => {
      if (!u.open) return
      let { code: K } = y,
        q = ['Enter', 'Space', 'NumpadEnter'].includes(K)
      if (y.repeat && (q || K === 'Escape')) {
        y.preventDefault()
        return
      }
      if (K === 'Escape') {
        ;(y.preventDefault(), y.stopPropagation(), J())
        return
      }
      T ||
        !x ||
        x.pending ||
        K === 'Tab' ||
        y.metaKey ||
        y.isComposing ||
        (q && y.target.closest?.('button')) ||
        (y.preventDefault(), y.stopPropagation(), y.repeat || L(K))
    },
    !0,
  ),
    p.addEventListener('pointerdown', (y) => {
      if (y.target === p) {
        let { top: K, bottom: q, left: D, right: U } = p.getBoundingClientRect()
        if (y.clientX < D || y.clientX > U || y.clientY < K || y.clientY > q) {
          ;(y.preventDefault(), X())
          return
        }
      }
      T ||
        !x ||
        x.pending ||
        y.pointerType !== 'mouse' ||
        (y.button === 0 && y.target.closest('button')) ||
        (y.preventDefault(), L('Mouse' + y.button))
    }))
  for (let y of [u, p])
    for (let K of ['contextmenu', 'auxclick']) y.addEventListener(K, (q) => q.preventDefault())
  ;(window.addEventListener('blur', () => {
    x && X()
  }),
    (p.oncancel = (y) => {
      ;(y.preventDefault(), X())
    }),
    (g.onclick = () => S(null)),
    (P.onclick = () => S(x.pending)),
    (v.onclick = X))
  function z(y) {
    for (let K of [e, r]) y ? K.save() : K.cancel()
    ;(u.close(), t(!1))
  }
  function J() {
    x ? X() : u.open && z(!1)
  }
  function fe() {
    let y = i()
    for (let q of y) {
      let { id: D, name: U, weapon: V } = q
      s[D] = U
      let ee = c.get(D)
      if (!ee) continue
      ee.textContent = U
      let te = ee.previousElementSibling
      ;(l && !!V !== te.hasAttribute('data-kit') && te.replaceWith($e(D, V ? void 0 : l)),
        V && paintEmblem(ee.previousElementSibling, q))
    }
    for (let q of F) ((q.savedKey = e.keysFor(q.id)[q.index]), (q.savedChord = r.chordFor(q.id)))
    let K = document.documentElement.dataset.gamepad
    ;(K && (M = K),
      I(!!K),
      u.showModal(),
      (T ? h : f).focus({
        preventScroll: !0,
      }),
      t(!0))
  }
  return (
    o && (o.onclick = fe),
    (u.oncancel = (y) => {
      ;(y.preventDefault(), z(!1))
    }),
    (H('resetKeys').onclick = () => {
      ;((T ? r : e).reset(), C())
    }),
    (H('closeSettings').onclick = H('cancelSettings').onclick = () => z(!1)),
    (H('saveSettings').onclick = () => z(!0)),
    {
      open: fe,
      back: J,
      capture(y) {
        if (!u.open || (y.family && y.family !== M && ((M = y.family), T && C(), x && G()), !T || !x))
          return !1
        if (y.pressed.includes(8)) return (X(), !0)
        if (x.pending) return !1
        if (y.pressed.includes(9)) return (x.before && S(null), !0)
        for (let D of y.pressed) {
          let U = chordMask(D, y.modifiers)
          if (U) return (L(U), !0)
        }
        let K = [6, 7].filter((D) => y.modifiers & (1 << D)),
          q = K.length === 1 ? gamepadButtonName(K[0], M) + ' + \u2026' : '手柄按键'
        return (d.textContent !== q && (d.textContent = q), !0)
      },
    }
  )
}

export { createKeyDialog }
