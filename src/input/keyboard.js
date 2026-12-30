// 按键码用于查找动作，显示名称单独生成。改键时同步更新反向索引，取消时恢复上次保存的绑定。
/** @import * as App from '../../types/index.ts' */
/** @type {App.KeyMap} */
var u = {
    forward: ['KeyW', 'ArrowUp'],
    left: ['KeyA', 'ArrowLeft'],
    back: ['KeyS', 'ArrowDown'],
    right: ['KeyD', 'ArrowRight'],
    orbit: ['Mouse2', null],
    attack: ['Mouse0', 'KeyF'],
    arc: ['Digit1', null],
    sky: ['Digit2', null],
    guard: ['Digit3', null],
    dash: ['ShiftLeft', 'ShiftRight'],
    roll: ['KeyC', null],
    ult: ['KeyR', null],
    jump: ['Space', null],
    audio: ['KeyM', null],
    menu: ['KeyP', null],
    restart: ['KeyT', null],
    perspective: ['KeyV', null],
    swap: ['KeyQ', null],
    lock: ['Mouse1', 'KeyY'],
    nextTarget: ['Tab', null],
    previousTarget: ['Backquote', null],
    other_attack: ['KeyE', null],
    other_arc: ['Digit4', null],
    other_sky: ['Digit5', null],
    other_guard: ['Digit6', null],
    other_ult: ['KeyG', null],
    lastLight: ['KeyZ', null],
    undertow: ['KeyX', null],
    other_lastLight: ['KeyB', null],
    other_undertow: ['KeyN', null],
  },
  /** @type {Map<string, string>} */
  map = new Map()
for (let [n, c] of [
  ['drawcut', 'lastLight'],
  ['tempest', 'lastLight'],
  ['sweep', 'undertow'],
  ['starfall', 'undertow'],
])
  (map.set(n, c), map.set('other_' + n, 'other_' + c))
/**
 * @param {string} n
 * @returns {string}
 */
var keyName = (n) => map.get(n) ?? n,
  map2 = new Map(
    Object.entries({
      Mouse0: 'LMB',
      Mouse1: 'MMB',
      Mouse2: 'RMB',
      Mouse3: 'Mouse 4',
      Mouse4: 'Mouse 5',
      ArrowUp: '\u2191',
      ArrowDown: '\u2193',
      ArrowLeft: '\u2190',
      ArrowRight: '\u2192',
      ShiftLeft: 'L Shift',
      ShiftRight: 'R Shift',
      ControlLeft: 'L Ctrl',
      ControlRight: 'R Ctrl',
      AltLeft: 'L Alt',
      AltRight: 'R Alt',
      Space: 'Space',
      Tab: 'Tab',
      Enter: 'Enter',
      Backspace: 'Bksp',
      CapsLock: 'Caps',
      Delete: 'Del',
      Insert: 'Ins',
      Home: '主页键',
      End: '结束键',
      PageUp: 'PgUp',
      PageDown: 'PgDn',
      Backquote: '`',
      Minus: '-',
      Equal: '=',
      BracketLeft: '[',
      BracketRight: ']',
      Backslash: '\\',
      Semicolon: ';',
      Quote: "'",
      Comma: ',',
      Period: '.',
      Slash: '/',
      IntlBackslash: 'Intl \\',
      IntlYen: '\xA5',
      IntlRo: 'Ro',
      NumLock: 'Num',
      NumpadAdd: 'Num +',
      NumpadSubtract: 'Num -',
      NumpadMultiply: 'Num \xD7',
      NumpadDivide: 'Num /',
      NumpadDecimal: 'Num .',
      NumpadComma: 'Num ,',
      NumpadEqual: 'Num =',
      NumpadEnter: 'Num \u21B5',
      ScrollLock: 'ScrLk',
      Pause: '暂停',
    }),
  )
for (let n of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') map2.set('Key' + n, n)
for (let index = 0; index <= 9; index++) (map2.set('Digit' + index, String(index)), map2.set('Numpad' + index, 'Num ' + index))
for (let index2 = 1; index2 <= 24; index2++) map2.set('F' + index2, 'F' + index2)
/** @param {string | null | undefined} n */
function keyLabel(n) {
  return /** @type {ReadonlyMap<string | null | undefined,string>} */ (map2).get(n) ?? ''
}
/** @type {App.KeyPair} */
var M = Object.freeze([null, null])
/**
 * @param {NonNullable<App.BindingsOptions["browser"]>} browser
 * @param {string} c
 * @param {readonly string[]} i
 * @param {string} y
 * @param {Iterable<string>} [g]
 * @returns {App.KeyMap | undefined}
 */
function A(browser, c, i, y, g) {
  try {
    // The surrounding try/catch also handles a disabled storage API.
    let localStorage = /** @type {Pick<Storage, 'getItem'>} */ (browser.localStorage),
      m = localStorage.getItem(c) ?? (c !== y && localStorage.getItem(y))
    if (!m) return
    let e = JSON.parse(m)
    if (!e || typeof e != 'object' || Array.isArray(e)) return
    if ((Object.hasOwn(e, 'pause') && !Object.hasOwn(e, 'menu') && (e.menu = e.pause), g)) {
      let set = new Set(Object.values(e).flat())
      for (let o of g) Object.hasOwn(e, o) || (e[o] = u[o].map((l) => (set.has(l) ? null : l)))
    }
    if (i.includes('swap') && !Object.hasOwn(e, 'swap')) {
      let set2 = new Set(Object.values(e).flat()),
        o = e.jump?.[0] === 'KeyQ' && e.jump[1] === null,
        l = e.roll?.[0] === 'Space' && e.roll[1] === null
      ;(o && l && !set2.has('KeyC') && ((e.jump = u.jump), (e.roll = u.roll), set2.delete('KeyQ')),
        (e.swap = [['KeyQ', 'KeyX', 'KeyZ'].find((d) => !set2.has(d)) ?? null, null]))
    }
    if (!Object.hasOwn(e, 'lock')) {
      e.orbit?.[0] === 'Mouse2' && e.orbit[1] === 'Mouse1' && (e.orbit = u.orbit)
      let set3 = new Set(Object.values(e).flat())
      for (let o of ['lock', 'nextTarget', 'previousTarget']) e[o] = u[o].map((l) => (set3.has(l) ? null : l))
    }
    let s = i.every((t) => !t.startsWith('other_') || !Object.hasOwn(e, t)),
      set4 = new Set(Object.values(e).flat())
    for (let t of ['lastLight', 'undertow', 'other_lastLight', 'other_undertow']) {
      if (Object.hasOwn(e, t)) continue
      let o = [u[t][0], 'KeyB', 'KeyN', 'Digit7', 'Digit8', 'KeyJ', 'KeyK'].find((l) => !set4.has(l))
      ;((e[t] = [o ?? null, null]), set4.add(o))
    }
    let h = new Set(),
      /** @type {App.KeyMap} */
      r = {}
    for (let t of i) {
      let o =
        s && t.startsWith('other_') && !Object.hasOwn(e, t) ? u[t].map((l) => (set4.has(l) ? null : l)) : e?.[t]
      if (!Array.isArray(o) || o.length !== 2) return
      for (let l of o)
        if (l !== null) {
          if (h.has(l) || !map2.has(l)) return
          h.add(l)
        }
      r[t] = /** @type {App.KeyPair} */ (Object.freeze(o))
    }
    return r
  } catch {}
}
/**
 * @param {import('../../types/index.ts').KeyboardOptions} [options]
 * @returns {import('../../types/index.ts').KeyBindings}
 */
function createKeyboardBindings({ benchmark = !0, browser = globalThis, profile } = {}) {
  let y = benchmark ? 'duskward.benchmark.keys.v1' : 'duskward.keys.v1',
    g = profile?.storageKey ?? y,
    f = /** @type {App.KeyAction[]} */ (Object.keys(u)).filter((r) => (benchmark || r !== 'perspective') && (!profile || profile.actions.includes(r))),
    m = Object.fromEntries(f.map((r) => [r, Object.freeze(u[r])])),
    e = A(browser, g, f, y, profile?.added) ?? m,
    /** @type {App.KeyMap} */ s,
    /** @type {Map<string | null, App.KeyAction>} */
    map3 = new Map()
  /** @param {App.KeyMap} r */
  function h(r) {
    ;((s = r), map3.clear(), map3.set('Escape', 'menu'))
    for (let t of f) for (let o of s[t]) o && map3.set(o, t)
  }
  return (
    h(e),
    {
      actions: Object.freeze(f),
      keysFor(r) {
        let t = keyName(r)
        return Object.hasOwn(s, t) ? s[t] : M
      },
      actionFor: (r) => map3.get(r),
      assign(r, t, o) {
        let l = keyName(r)
        if (!Object.hasOwn(s, l) || (t !== 0 && t !== 1) || (o !== null && !map2.has(o))) return !1
        let d = s[l][t]
        if (d === o) return !0
        let w = {
          ...s,
        }
        /**
         * @param {string} k
         * @param {number} N
         * @param {string | null} L
         */
        function K(k, N, L) {
          let j = /** @type {[string | null, string | null]} */ ([...w[k]])
          ;((j[N] = L), (w[k] = Object.freeze(j)))
        }
        let b = map3.get(o)
        return (b && K(b, s[b].indexOf(o), d), K(l, t, o), h(w), !0)
      },
      reset: () => h(m),
      cancel: () => h(e),
      save() {
        e = s
        try {
          /** @type {Pick<Storage, 'setItem'>} */ (browser.localStorage).setItem(g, JSON.stringify(e))
        } catch {}
      },
    }
  )
}
export { keyName, keyLabel, createKeyboardBindings }
