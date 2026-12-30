// 指针捕获期间把相对位移交给视角控制，释放或中止拖动时同步清除平移状态。
/** @type {(value: number, min: number, max: number) => number} */
var a = (t, n, e) => Math.max(n, Math.min(e, t))
var S = 1 / 120
var k = -0.24,
  v = 1.09,
  weakMap = new WeakMap()
function F() {
  return globalThis.matchMedia?.('(pointer: fine)').matches ?? !1
}
function N() {
  return {
    yaw: 0,
    pitch: 0.12,
    distance: 6.1,
    pose: -0.21,
    zoom: 1,
  }
}
/**
 * @param {import('../../types/index.ts').LookState | null} t
 * @param {number} [n]
 * @param {number} [e]
 */
function X(t, n = k, e = v) {
  t &&
    (n === k && e === v
      ? weakMap.delete(t)
      : weakMap.set(t, {
          min: n,
          max: e,
        }))
}
/** @param {import('../../types/index.ts').LookState | null} t */
function O(t) {
  t && weakMap.delete(t)
}
/**
 * @param {import('../../types/index.ts').LookState} t
 * @param {number} n
 */
function W(t, n) {
  Number.isFinite(n) && (t.distance = a(t.distance * Math.exp(a(n * 0.0013, -0.36, 0.36)), 2.25, 10))
}
/**
 * @param {import('../../types/index.ts').LookState} t
 * @param {number} n
 * @param {number} e
 */
function L(t, n, e) {
  if (!Number.isFinite(n) || !Number.isFinite(e)) return
  let angle = t.yaw + n * 0.0027
  t.yaw = Math.atan2(Math.sin(angle), Math.cos(angle))
  let o = weakMap.get(t)
  t.pitch = a(t.pitch + e * 0.0024, o?.min ?? k, o?.max ?? v)
}
/**
 * @param {number} t
 * @param {number} n
 * @param {number} e
 */
function l(t, n, e) {
  if (!Number.isFinite(t) || !Number.isFinite(n)) return 0
  let s = e < 0 ? t : n - 1 - t
  return Math.sign(e) * a(1 - s / 16, 0, 1)
}
/**
 * @param {HTMLElement} t
 * @param {import('../../types/index.ts').LookState} n
 * @param {() => boolean} e
 * @param {() => void} s
 */
function Y(t, n, e, s) {
  let ownerDocument = t.ownerDocument,
    defaultView = ownerDocument.defaultView,
    set = new Set(),
    c = 'cursor',
    d = 0,
    M = 0
  function u() {
    d = M = 0
  }
  /** @param {'cursor' | 'pending' | 'free' | 'locked'} aim */
  function f(aim) {
    ;((aim === 'cursor' || aim === 'locked') && u(), (c = aim), (t.dataset.aim = aim))
  }
  function x() {
    ;(f('cursor'), s(), ownerDocument.pointerLockElement === t && ownerDocument.exitPointerLock())
  }
  function z() {
    c === 'pending' && f('free')
  }
  /** @param {"start" | "keyboard" | "mouse"} i */
  function b(i) {
    if (
      !(c !== 'free' || set.has(i) || !e()) &&
      !(!t.requestPointerLock || defaultView?.navigator?.userActivation?.isActive === !1)
    ) {
      ;(set.add(i), f('pending'))
      try {
        t.requestPointerLock()?.catch(z)
      } catch {
        z()
      }
    }
  }
  function j() {
    !e() ||
      c !== 'cursor' ||
      (set.clear(),
      t.focus({
        preventScroll: !0,
      }),
      f('free'),
      b('start'))
  }
  return (
    ownerDocument.addEventListener('pointerlockchange', () => {
      if (ownerDocument.pointerLockElement === t) {
        if (!e() || c === 'cursor') return x()
        f('locked')
      } else c === 'locked' && x()
    }),
    ownerDocument.addEventListener('pointerlockerror', z),
    ownerDocument.addEventListener('mouseout', u),
    ownerDocument.addEventListener('mousemove', (event) => {
      if (c === 'cursor' || !e()) return
      if (c !== 'locked' && event.target !== t) return u()
      let { movementX, movementY } = event
      ;(L(n, movementX, movementY),
        !(c === 'locked' || !defaultView) &&
          (movementX && (d = l(event.clientX, defaultView.innerWidth, movementX)), movementY && (M = l(event.clientY, defaultView.innerHeight, movementY))))
    }),
    ownerDocument.addEventListener('visibilitychange', () => {
      ownerDocument.hidden && x()
    }),
    {
      capture: j,
      engage: b,
      /**
       * @param {number} i
       * @param {boolean} [h]
       */
      pan(i, h) {
        if (!d && !M) return
        if (h || !e()) return u()
        let r = a(i, 0, 0.08)
        L(n, d * 1120 * r, M * 680 * r)
      },
      stopPan: u,
      release: x,
      get active() {
        return c !== 'cursor'
      },
    }
  )
}
export { F as a, N as b, X as c, O as d, W as e, L as f, Y as g }
