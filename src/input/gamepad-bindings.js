import { keyName } from './keyboard.js'
var w = 'duskward.gamepad.v1',
  O = {
    xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', '菜单', 'LS', 'RS'],
    playstation: [
      '\u2715',
      '\u25CB',
      '\u25A1',
      '\u25B3',
      'L1',
      'R1',
      'L2',
      'R2',
      'Share',
      'Options',
      'L3',
      'R3',
    ],
    nintendo: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', '\u2212', '+', 'LS', 'RS'],
  },
  x = ['\u2191', '\u2193', '\u2190', '\u2192'],
  v = new Map([
    [8, 'settings'],
    [9, 'menu'],
    [12, 'zoomIn'],
    [13, 'zoomOut'],
  ]),
  f = 64,
  l = 128,
  modifierMask = f | l,
  R = new Set([0, 1, 2, 3, 4, 5, 10, 11, 14, 15]),
  p = {
    jump: 1,
    roll: 2,
    attack: 4,
    swap: 8,
    guard: 16,
    dash: 32,
    orbit: 2048,
    audio: 32768,
    arc: l | 4,
    sky: l | 8,
    lastLight: l | 1,
    undertow: l | 2,
    ult: l | 32,
    other_arc: f | 4,
    other_sky: f | 8,
    other_lastLight: f | 1,
    other_undertow: f | 2,
    other_ult: f | 32,
    other_guard: f | 16,
    other_attack: f | 16384,
  },
  _ = {
    deadzone: 0.16,
    sensitivity: 1,
    vibration: !0,
  },
  L = new Set()
for (let n of R) for (let t of [0, f, l]) L.add(t | (1 << n))
function gamepadButtonName(n, t) {
  return n >= 12 ? (x[n - 12] ?? '') : ((Object.hasOwn(O, t) ? O[t] : O.xbox)[n] ?? '')
}
function chordMask(n, t) {
  let a = t & modifierMask
  if (R.has(n) && a !== modifierMask) return a | (1 << n)
}
function gamepadChordName(n, t) {
  if (!n) return ''
  let a = n & modifierMask,
    c = gamepadButtonName(Math.log2(n ^ a), t)
  return a ? gamepadButtonName(Math.log2(a), t) + '+' + c : c
}
function k(n, t) {
  return n === 'vibration'
    ? typeof t == 'boolean'
    : Number.isFinite(t)
      ? n === 'deadzone'
        ? t >= 0.05 && t <= 0.4
        : n === 'sensitivity' && t >= 0.25 && t <= 2.5
      : !1
}
function z(n, t, a, c) {
  try {
    let b = n.localStorage,
      d = b.getItem(t) ?? (t !== w && b.getItem(w))
    if (!d) return
    let o = JSON.parse(d)
    if (!o?.bindings || Array.isArray(o.bindings)) return
    for (let s of ['deadzone', 'sensitivity', 'vibration']) if (!k(s, o[s])) return
    if (c) {
      let s = new Set(Object.values(o.bindings))
      for (let i of c) Object.hasOwn(o.bindings, i) || (o.bindings[i] = s.has(p[i]) ? null : p[i])
    }
    let u = new Set(),
      g = {}
    for (let s of a) {
      let i = o.bindings[s]
      if (((g[s] = i), i !== null)) {
        if (!L.has(i) || u.has(i)) return
        u.add(i)
      }
    }
    let { deadzone: h, sensitivity: e, vibration: r } = o
    return {
      bindings: g,
      deadzone: h,
      sensitivity: e,
      vibration: r,
    }
  } catch {}
}
function createGamepadBindings({ browser: n = globalThis, profile: t } = {}) {
  let a = t?.storageKey ?? w,
    c = Object.freeze(Object.keys(p).filter((e) => !t || t.actions.includes(e))),
    b = {
      ..._,
      bindings: Object.fromEntries(c.map((e) => [e, p[e]])),
    },
    d = z(n, a, c, t?.added) ?? b,
    o,
    u = new Map()
  function g(e) {
    ;((o = e), u.clear())
    for (let r of c) {
      let s = o.bindings[r]
      s && u.set(s, r)
    }
  }
  g(d)
  function h(e) {
    let r = keyName(e)
    if (Object.hasOwn(b.bindings, r)) return o.bindings[r]
    for (let [s, i] of v) if (r === i) return 1 << s
  }
  return {
    actions: c,
    storageKey: a,
    chordFor: h,
    ownerOf: (e) => u.get(e),
    actionFor: (e, r) => v.get(e) ?? u.get(chordMask(e, r)),
    labelFor: (e, r) => gamepadChordName(h(e), r),
    assign(e, r) {
      let s = keyName(e)
      if (!Object.hasOwn(b.bindings, s) || (r !== null && !L.has(r))) return !1
      let i = {
          ...o.bindings,
        },
        S = u.get(r)
      return (
        S && (i[S] = i[s]),
        (i[s] = r),
        g({
          ...o,
          bindings: i,
        }),
        !0
      )
    },
    get deadzone() {
      return o.deadzone
    },
    get sensitivity() {
      return o.sensitivity
    },
    get vibration() {
      return o.vibration
    },
    setPreference(e, r) {
      return k(e, r)
        ? ((o = {
            ...o,
            [e]: r,
          }),
          !0)
        : !1
    },
    reset: () => g(b),
    cancel: () => g(d),
    save() {
      d = o
      try {
        n.localStorage.setItem(a, JSON.stringify(d))
      } catch {}
    },
    reload() {
      ;((d = z(n, a, c, t?.added) ?? d), g(d))
    },
  }
}
export {
  modifierMask,
  gamepadButtonName,
  chordMask,
  gamepadChordName,
  createGamepadBindings,
}
