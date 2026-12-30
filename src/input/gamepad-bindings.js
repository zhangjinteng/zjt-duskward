// 组合键由修饰键掩码和主按钮共同标识。分配时检查已有归属，保存和取消分别处理草稿与持久配置。
/** @import * as App from '../../types/index.ts' */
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
  /** @type {Map<number, App.PadAction>} */
  map = new Map([
    [8, 'settings'],
    [9, 'menu'],
    [12, 'zoomIn'],
    [13, 'zoomOut'],
  ]),
  f = 64,
  l = 128,
  modifierMask = f | l,
  set = new Set([0, 1, 2, 3, 4, 5, 10, 11, 14, 15]),
  /** @type {Record<string, number>} */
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
  set2 = new Set()
for (let n of set) for (let t of [0, f, l]) set2.add(t | (1 << n))
/**
 * @param {number} n
 * @param {import('../../types/index.ts').GamepadFamily} [t]
 * @returns {string}
 */
function gamepadButtonName(n, t) {
  return n >= 12 ? (x[n - 12] ?? '') : ((Object.hasOwn(O, /** @type {string} */ (t)) ? O[/** @type {keyof typeof O} */ (t)] : O.xbox)[n] ?? '')
}
/**
 * @param {number} n
 * @param {number} t
 */
function chordMask(n, t) {
  let a = t & modifierMask
  if (set.has(n) && a !== modifierMask) return a | (1 << n)
}
/**
 * @param {number | null | undefined} n
 * @param {import('../../types/index.ts').GamepadFamily} [t]
 * @returns {string}
 */
function gamepadChordName(n, t) {
  if (!n) return ''
  let a = n & modifierMask,
    c = gamepadButtonName(Math.log2(n ^ a), t)
  return a ? gamepadButtonName(Math.log2(a), t) + '+' + c : c
}
/**
 * @param {string} n
 * @param {number | boolean} t
 */
function k(n, t) {
  return n === 'vibration'
    ? typeof t == 'boolean'
    : Number.isFinite(t)
      ? n === 'deadzone'
        ? /** @type {number} */ (t) >= 0.05 && /** @type {number} */ (t) <= 0.4
        : n === 'sensitivity' && /** @type {number} */ (t) >= 0.25 && /** @type {number} */ (t) <= 2.5
      : !1
}
/**
 * @param {NonNullable<App.BindingsOptions["browser"]>} browser
 * @param {string} t
 * @param {readonly string[]} a
 * @param {Iterable<string>} [c]
 * @returns {App.PadProfile | undefined}
 */
function z(browser, t, a, c) {
  try {
    // The surrounding try/catch also handles a disabled storage API.
    let localStorage = /** @type {Pick<Storage, 'getItem'>} */ (browser.localStorage),
      d = localStorage.getItem(t) ?? (t !== w && localStorage.getItem(w))
    if (!d) return
    let o = JSON.parse(d)
    if (!o?.bindings || Array.isArray(o.bindings)) return
    for (let s of ['deadzone', 'sensitivity', 'vibration']) if (!k(s, o[s])) return
    if (c) {
      let set3 = new Set(Object.values(o.bindings))
      for (let i of c) Object.hasOwn(o.bindings, i) || (o.bindings[i] = set3.has(p[i]) ? null : p[i])
    }
    let set4 = new Set(),
      /** @type {App.PadProfile["bindings"]} */
      bindings = {}
    for (let s of a) {
      let binding = o.bindings[s]
      if (((bindings[s] = binding), binding !== null)) {
        if (!set2.has(binding) || set4.has(binding)) return
        set4.add(binding)
      }
    }
    let { deadzone: deadzone2, sensitivity: sensitivity2, vibration: vibration2 } = o
    return {
      bindings,
      deadzone: deadzone2,
      sensitivity: sensitivity2,
      vibration: vibration2,
    }
  } catch {}
}
/**
 * @param {import('../../types/index.ts').BindingsOptions} [options]
 * @returns {import('../../types/index.ts').PadBindings}
 */
function createGamepadBindings({ browser = globalThis, profile } = {}) {
  let storageKey = profile?.storageKey ?? w,
    actions = Object.freeze(/** @type {App.KeyAction[]} */ (Object.keys(p)).filter((e) => !profile || profile.actions.includes(e))),
    b = {
      ..._,
      bindings: Object.fromEntries(actions.map((action) => [action, p[action]])),
    },
    d = z(browser, storageKey, actions, profile?.added) ?? b,
    /** @type {App.PadProfile} */ o,
    /** @type {Map<number | null | undefined, App.KeyAction>} */
    map2 = new Map()
  /** @param {App.PadProfile} e */
  function g(e) {
    ;((o = e), map2.clear())
    for (let action of actions) {
      let binding = o.bindings[action]
      binding && map2.set(binding, action)
    }
  }
  g(d)
  /** @param {string} e */
  function h(e) {
    let r = keyName(e)
    if (Object.hasOwn(b.bindings, r)) return o.bindings[r]
    for (let [s, i] of map) if (r === i) return 1 << s
  }
  return {
    actions,
    storageKey,
    chordFor: h,
    ownerOf: (e) => map2.get(e),
    actionFor: (e, r) => map.get(e) ?? map2.get(chordMask(e, r)),
    labelFor: (e, r) => gamepadChordName(h(e), r),
    assign(e, r) {
      let s = keyName(e)
      if (!Object.hasOwn(b.bindings, s) || (r !== null && !set2.has(r))) return !1
      let bindings = {
          ...o.bindings,
        },
        S = map2.get(r)
      return (
        S && (bindings[S] = bindings[s]),
        (bindings[s] = r),
        g({
          ...o,
          bindings,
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
        /** @type {Pick<Storage, 'setItem'>} */ (browser.localStorage).setItem(storageKey, JSON.stringify(d))
      } catch {}
    },
    reload() {
      ;((d = z(browser, storageKey, actions, profile?.added) ?? d), g(d))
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
