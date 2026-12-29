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
  O = new Map()
for (let [n, c] of [
  ['drawcut', 'lastLight'],
  ['tempest', 'lastLight'],
  ['sweep', 'undertow'],
  ['starfall', 'undertow'],
])
  (O.set(n, c), O.set('other_' + n, 'other_' + c))
var keyName = (n) => O.get(n) ?? n,
  p = new Map(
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
for (let n of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') p.set('Key' + n, n)
for (let n = 0; n <= 9; n++) (p.set('Digit' + n, String(n)), p.set('Numpad' + n, 'Num ' + n))
for (let n = 1; n <= 24; n++) p.set('F' + n, 'F' + n)
function keyLabel(n) {
  return p.get(n) ?? ''
}
var M = Object.freeze([null, null])
function A(n, c, i, y, g) {
  try {
    let f = n.localStorage,
      m = f.getItem(c) ?? (c !== y && f.getItem(y))
    if (!m) return
    let e = JSON.parse(m)
    if (!e || typeof e != 'object' || Array.isArray(e)) return
    if ((Object.hasOwn(e, 'pause') && !Object.hasOwn(e, 'menu') && (e.menu = e.pause), g)) {
      let t = new Set(Object.values(e).flat())
      for (let o of g) Object.hasOwn(e, o) || (e[o] = u[o].map((l) => (t.has(l) ? null : l)))
    }
    if (i.includes('swap') && !Object.hasOwn(e, 'swap')) {
      let t = new Set(Object.values(e).flat()),
        o = e.jump?.[0] === 'KeyQ' && e.jump[1] === null,
        l = e.roll?.[0] === 'Space' && e.roll[1] === null
      ;(o && l && !t.has('KeyC') && ((e.jump = u.jump), (e.roll = u.roll), t.delete('KeyQ')),
        (e.swap = [['KeyQ', 'KeyX', 'KeyZ'].find((d) => !t.has(d)) ?? null, null]))
    }
    if (!Object.hasOwn(e, 'lock')) {
      e.orbit?.[0] === 'Mouse2' && e.orbit[1] === 'Mouse1' && (e.orbit = u.orbit)
      let t = new Set(Object.values(e).flat())
      for (let o of ['lock', 'nextTarget', 'previousTarget']) e[o] = u[o].map((l) => (t.has(l) ? null : l))
    }
    let s = i.every((t) => !t.startsWith('other_') || !Object.hasOwn(e, t)),
      a = new Set(Object.values(e).flat())
    for (let t of ['lastLight', 'undertow', 'other_lastLight', 'other_undertow']) {
      if (Object.hasOwn(e, t)) continue
      let o = [u[t][0], 'KeyB', 'KeyN', 'Digit7', 'Digit8', 'KeyJ', 'KeyK'].find((l) => !a.has(l))
      ;((e[t] = [o ?? null, null]), a.add(o))
    }
    let h = new Set(),
      r = {}
    for (let t of i) {
      let o =
        s && t.startsWith('other_') && !Object.hasOwn(e, t) ? u[t].map((l) => (a.has(l) ? null : l)) : e?.[t]
      if (!Array.isArray(o) || o.length !== 2) return
      for (let l of o)
        if (l !== null) {
          if (h.has(l) || !p.has(l)) return
          h.add(l)
        }
      r[t] = Object.freeze(o)
    }
    return r
  } catch {}
}
function createKeyboardBindings({ benchmark: n = !0, browser: c = globalThis, profile: i } = {}) {
  let y = n ? 'duskward.benchmark.keys.v1' : 'duskward.keys.v1',
    g = i?.storageKey ?? y,
    f = Object.keys(u).filter((r) => (n || r !== 'perspective') && (!i || i.actions.includes(r))),
    m = Object.fromEntries(f.map((r) => [r, Object.freeze(u[r])])),
    e = A(c, g, f, y, i?.added) ?? m,
    s,
    a = new Map()
  function h(r) {
    ;((s = r), a.clear(), a.set('Escape', 'menu'))
    for (let t of f) for (let o of s[t]) o && a.set(o, t)
  }
  return (
    h(e),
    {
      actions: Object.freeze(f),
      keysFor(r) {
        let t = keyName(r)
        return Object.hasOwn(s, t) ? s[t] : M
      },
      actionFor: (r) => a.get(r),
      assign(r, t, o) {
        let l = keyName(r)
        if (!Object.hasOwn(s, l) || (t !== 0 && t !== 1) || (o !== null && !p.has(o))) return !1
        let d = s[l][t]
        if (d === o) return !0
        let w = {
          ...s,
        }
        function K(k, N, L) {
          let j = [...w[k]]
          ;((j[N] = L), (w[k] = Object.freeze(j)))
        }
        let b = a.get(o)
        return (b && K(b, s[b].indexOf(o), d), K(l, t, o), h(w), !0)
      },
      reset: () => h(m),
      cancel: () => h(e),
      save() {
        e = s
        try {
          c.localStorage.setItem(g, JSON.stringify(e))
        } catch {}
      },
    }
  )
}
export { keyName, keyLabel, createKeyboardBindings }
