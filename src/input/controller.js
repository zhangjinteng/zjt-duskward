import { modifierMask } from './gamepad-bindings.js'
function Q(t) {
  return /054c|dualshock|dualsense|playstation|sony|\bPS[345]\b/i.test(t)
    ? 'playstation'
    : /057e|nintendo|joy-con|switch pro/i.test(t)
      ? 'nintendo'
      : /045e|xbox|xinput|microsoft/i.test(t)
        ? 'xbox'
        : 'standard'
}
function j(t, o, e) {
  let i = t[o] || 0,
    s = t[o + 1] || 0,
    a = Math.hypot(i, s)
  if (a <= e || !Number.isFinite(a)) return null
  let r = (Math.min(1, a) - e) / ((1 - e) * a)
  return {
    x: i * r,
    y: s * r,
  }
}
function Z(t, o) {
  let e = 0
  for (let i = 0; i < 16; i++) {
    let s = t.buttons[i]
    if (!s) continue
    let a = 1 << i
    ;(a & modifierMask && Number.isFinite(s.value) ? s.value >= (o & a ? 0.25 : 0.48) : s.pressed) && (e |= a)
  }
  return e
}
function B(t) {
  let o = []
  for (let e = 0; t; t >>>= 1, e++) t & 1 && o.push(e)
  return o
}
function createController({
  layout: t,
  onChange: o,
  onCancel: e,
  onDisconnect: i,
  blockReconnect: s = !1,
  browser: a = globalThis,
}) {
  let r = a.window ?? a,
    f = a.document,
    k = new AbortController(),
    m = {
      signal: k.signal,
    },
    u = new Map(),
    n = null,
    p = null,
    v = !1,
    w = !1
  function h(d) {
    if (d === n) return
    ;(n && e?.(), (n = d))
    let E = n?.family ?? null,
      x = f?.documentElement?.dataset
    ;(x && (E ? (x.gamepad = E) : delete x.gamepad), o?.(E))
  }
  function M() {
    ;((v = !0), n && e?.())
  }
  function b() {
    ;(w || M(), (w = !0))
  }
  function l(d) {
    !u.delete(d) || n?.index !== d || (s && (p = n.id), h(null), i?.())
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
    (d) => {
      n && !n.buttons && !n.move && !n.look && Math.abs(d.movementX) + Math.abs(d.movementY) > 2 && g()
    },
    m,
  ),
    r.addEventListener?.('gamepaddisconnected', (d) => l(d.gamepad.index), m),
    r.addEventListener?.('blur', b, m),
    r.addEventListener?.('pagehide', b, m),
    f?.addEventListener?.(
      'visibilitychange',
      () => {
        f.hidden && b()
      },
      m,
    ))
  function z(d) {
    if (f?.hidden || f?.hasFocus?.() === !1) return (b(), null)
    w = !1
    let E
    try {
      E = a.navigator?.getGamepads?.()
    } catch {
      E = null
    }
    for (let [y, A] of u) {
      let L = E?.[y]
      ;(!L?.connected || L.id !== A.id || L.mapping !== 'standard') && l(y)
    }
    let x = null
    for (let y of E ?? []) {
      if (!y?.connected || y.mapping !== 'standard') continue
      let { index: A, id: L } = y,
        C = v
      u.has(A) ||
        (L === p && ((p = null), (C = !0)),
        u.set(A, {
          index: A,
          id: L,
          family: Q(L),
          down: 0,
          buttons: 0,
          blocked: 0,
        }))
      let c = u.get(A),
        P = Z(y, c.down),
        R = j(y.axes, 0, t.deadzone),
        V = j(y.axes, 2, t.deadzone)
      ;((c.blocked = C ? P : c.blocked & P),
        (c.blockMove = !!R && (C || c.blockMove)),
        (c.blockLook = !!V && (C || c.blockLook)),
        (c.down = P),
        (c.previous = C ? 0 : c.buttons),
        (c.buttons = P & ~c.blocked),
        (c.move = c.blockMove ? null : R),
        (c.look = c.blockLook ? null : V),
        (c.actuator = y.vibrationActuator),
        c !== n && (c.buttons & ~c.previous || (!n && !x && (c.move || c.look))) && (x = c))
    }
    if (((v = !1), x && !(n?.buttons || n?.move || n?.look) && h(x), !n)) return null
    let { buttons: F, previous: D, move: G, look: S, family: K } = n,
      N = Math.max(0, Math.min(d, 0.1)),
      I = N * t.sensitivity,
      O = +!!(F & 8192) - +!!(F & 4096)
    return {
      family: K,
      dt: N,
      buttons: F,
      modifiers: n.down & modifierMask,
      pressed: B(F & ~D),
      released: B(D & ~F),
      x: G?.x ?? 0,
      y: G?.y ?? 0,
      look: S?.x ?? 0,
      dx: (S?.x ?? 0) * I * 1180,
      dy: (S?.y ?? 0) * I * 740,
      zoom: O * N * 900,
    }
  }
  function U(d) {
    if (!(!t.vibration || !n?.actuator?.playEffect))
      try {
        n.actuator.playEffect('dual-rumble', d)?.catch(() => {})
      } catch {}
  }
  function J() {
    ;(k.abort(), u.clear(), h(null))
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
function et({ buttons: t, x: o, y: e }, i) {
  if (t & 4096) return H
  if (t & 8192) return T
  if (t & 16384) return W
  if (t & 32768) return X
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
function nt(t) {
  if (t.closest(tt)) return !1
  if (t.checkVisibility)
    return t.checkVisibility({
      opacityProperty: !0,
      visibilityProperty: !0,
    })
  let o = getComputedStyle(t)
  return t.getClientRects().length && o.visibility === 'visible' && o.opacity !== '0'
}
function ot(t, o) {
  let e = t.ownerDocument ?? t,
    i = o?.closest('dialog[open]') ?? Array.from(e.querySelectorAll('dialog[open]')).at(-1)
  if (i && !t.contains(i) && !i.contains(t)) return []
  let s = i && t.contains(i) ? i : t
  return Array.from(s.querySelectorAll($)).filter(nt)
}
function it(t, o) {
  for (let e = t.parentElement; e; e = e.parentElement) {
    if (o ? e.scrollWidth <= e.clientWidth : e.scrollHeight <= e.clientHeight) continue
    let i = e.ownerDocument.defaultView.getComputedStyle(e),
      s = o ? i.overflowX : i.overflowY
    if (s === 'auto' || s === 'scroll') return e
  }
}
function st(t, o, [e, i]) {
  let s = o.getBoundingClientRect(),
    a = it(o, e),
    r,
    f = 1 / 0,
    k = !1
  for (let m of t) {
    if (m === o) continue
    let u = m.getBoundingClientRect(),
      n = u.left - s.left + (u.width - s.width) / 2,
      p = u.top - s.top + (u.height - s.height) / 2,
      v = n * e + p * i,
      w = (s.width + u.width) / 2,
      h = (s.height + u.height) / 2
    if (v < (e ? w : h) - 1) continue
    let M = Math.abs(e ? p : n),
      b = Math.max(0, M - (e ? h : w)),
      l = v + M * 0.5 + b * 3,
      g = !!a && b === 0 && a.contains(m)
    ;(g !== k ? g : l < f) && ((k = g), (f = l), (r = m))
  }
  return r
}
function Y(t) {
  ;(t.focus({
    preventScroll: !0,
  }),
    t.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    }))
}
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
  let t, o, e, i
  function s() {
    ;((t = e = i = null), (o = 0))
  }
  function a(r, { root: f = document, initial: k, back: m } = {}) {
    let u = f.ownerDocument ?? f,
      n = u.activeElement,
      p = et(r, t),
      v = r.pressed.includes(0),
      w = r.pressed.includes(1),
      h = p && p === t
    h && (o -= r.dt)
    let M = p && (!h || o <= 0)
    if (((t = p), v || w || !h ? (o = 0.36) : M && (o = 0.11), w)) {
      ;((i = null), m?.())
      return
    }
    if (!M && !v && f === e && n === i) return
    e = f
    let b = ot(f, n),
      l = b.includes(n) ? n : b.includes(k) ? k : b[0]
    if (!l) {
      i = n
      return
    }
    if (v) {
      ;((i = null), l !== n && Y(l), u.activeElement === l && (l === n || l === k) && l.click())
      return
    }
    let g = l
    ;(M && (l.type === 'range' && p[0] ? ct(l, p[0]) : (g = st(b, l, p) ?? l)), g !== n && Y(g), (i = g))
  }
  return {
    update: a,
    reset: s,
  }
}
export { createController, createInputBuffer }
