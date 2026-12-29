var a = (t, n, e) => Math.max(n, Math.min(e, t))
var S = 1 / 120
var k = -0.24,
  v = 1.09,
  g = new WeakMap()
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
function X(t, n = k, e = v) {
  t &&
    (n === k && e === v
      ? g.delete(t)
      : g.set(t, {
          min: n,
          max: e,
        }))
}
function O(t) {
  t && g.delete(t)
}
function W(t, n) {
  Number.isFinite(n) && (t.distance = a(t.distance * Math.exp(a(n * 0.0013, -0.36, 0.36)), 2.25, 10))
}
function L(t, n, e) {
  if (!Number.isFinite(n) || !Number.isFinite(e)) return
  let s = t.yaw + n * 0.0027
  t.yaw = Math.atan2(Math.sin(s), Math.cos(s))
  let o = g.get(t)
  t.pitch = a(t.pitch + e * 0.0024, o?.min ?? k, o?.max ?? v)
}
function l(t, n, e) {
  if (!Number.isFinite(t) || !Number.isFinite(n)) return 0
  let s = e < 0 ? t : n - 1 - t
  return Math.sign(e) * a(1 - s / 16, 0, 1)
}
function Y(t, n, e, s) {
  let o = t.ownerDocument,
    m = o.defaultView,
    w = new Set(),
    c = 'cursor',
    d = 0,
    M = 0
  function u() {
    d = M = 0
  }
  function f(i) {
    ;((i === 'cursor' || i === 'locked') && u(), (c = i), (t.dataset.aim = i))
  }
  function x() {
    ;(f('cursor'), s(), o.pointerLockElement === t && o.exitPointerLock())
  }
  function z() {
    c === 'pending' && f('free')
  }
  function b(i) {
    if (
      !(c !== 'free' || w.has(i) || !e()) &&
      !(!t.requestPointerLock || m?.navigator?.userActivation?.isActive === !1)
    ) {
      ;(w.add(i), f('pending'))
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
      (w.clear(),
      t.focus({
        preventScroll: !0,
      }),
      f('free'),
      b('start'))
  }
  return (
    o.addEventListener('pointerlockchange', () => {
      if (o.pointerLockElement === t) {
        if (!e() || c === 'cursor') return x()
        f('locked')
      } else c === 'locked' && x()
    }),
    o.addEventListener('pointerlockerror', z),
    o.addEventListener('mouseout', u),
    o.addEventListener('mousemove', (i) => {
      if (c === 'cursor' || !e()) return
      if (c !== 'locked' && i.target !== t) return u()
      let { movementX: h, movementY: r } = i
      ;(L(n, h, r),
        !(c === 'locked' || !m) &&
          (h && (d = l(i.clientX, m.innerWidth, h)), r && (M = l(i.clientY, m.innerHeight, r))))
    }),
    o.addEventListener('visibilitychange', () => {
      o.hidden && x()
    }),
    {
      capture: j,
      engage: b,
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
