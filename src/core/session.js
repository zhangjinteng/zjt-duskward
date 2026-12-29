import { createFrameLoop } from './frame-loop.ts'
import { createFrameLimiter } from '../config/resolution.js'
import { createController, createInputBuffer } from '../input/controller.js'
import {
  canChallengeMorrow,
  morrowTrial,
  makeRematchUrl,
  createFight,
} from './progress.ts'
import '../config/pairs.js'
import { updateGuide } from '../ui/icons.js'
import { createHud } from '../ui/hud.js'
import { createGamepadBindings } from '../input/gamepad-bindings.js'
import { tierIcon } from '../ui/armory.js'
import { skillShortcut } from '../ui/skill-description.js'
import '../skills/fusion.js'
import { b as se } from '../skills/target.js'
import { f as le, g as ue } from '../input/pointer.js'
import { disposeGraphics } from '../rendering/dispose.js'
import { sameLoadout } from './loadout.ts'
import '../config/roster.js'
import '../skills/get-skills.js'
import { createCombatAudio } from '../audio/skill-cues.js'
import '../audio/sample-bank.js'
import { createKeyboardBindings } from '../input/keyboard.js'
import './next-frame.ts'
import '../skills/hammer.js'
import '../effects/hammer.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../audio/mixer.js'
import '../config/clip-names.js'
import '../skills/labels.js'
import { clamp } from '../animation/idle.js'
import './assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import './exports.js'
var vibrationPatterns = {
  hit: {
    duration: 45,
    strongMagnitude: 0.08,
    weakMagnitude: 0.24,
  },
  heavy: {
    duration: 80,
    strongMagnitude: 0.35,
    weakMagnitude: 0.42,
  },
  hurt: {
    duration: 130,
    strongMagnitude: 0.56,
    weakMagnitude: 0.38,
  },
  parry: {
    duration: 100,
    strongMagnitude: 0.65,
    weakMagnitude: 0.8,
  },
  finish: {
    duration: 190,
    strongMagnitude: 0.8,
    weakMagnitude: 0.64,
  },
}
function createTouchControls({
  rig: t,
  actions: n,
  running: o,
  press: a,
  finish: u,
  browser: v = globalThis,
}) {
  let d =
      n.padLayout ??
      createGamepadBindings({
        browser: v,
      }),
    s = t.actionMode,
    i = new Map(),
    h = 0,
    w = 0,
    E = !1,
    L = createController({
      layout: d,
      browser: v,
      onDisconnect: n.disconnected,
      blockReconnect: !!n.disconnected,
      onChange(m) {
        ;((t.actionMode = s || !!m), n.controllerChanged?.(m, d))
      },
      onCancel() {
        h = w = 0
        for (let m of i.values()) u(m, !0)
        i.clear()
      },
    })
  L.reset()
  function y(m, p) {
    let l = L.poll(m)
    if (!l || p?.(l)) return
    if (l.pressed.includes(9) && !n.configuring?.()) return n.menu?.()
    if (!o()) return
    ;((h = l.x), (w = -l.y))
    let O = !!t.locked
    t.high || ((l.dx || l.dy) && le(t.look, O ? 0 : l.dx, l.dy), l.zoom && t.dolly(l.zoom))
    let C = O && Math.abs(l.look) > 0.6 ? Math.sign(l.look) : 0
    ;(C && !E && a(C > 0 ? 'nextTarget' : 'previousTarget'), (E = O && Math.abs(l.look) > (E ? 0.3 : 0.6)))
    for (let I of l.released) {
      let x = i.get(I)
      x && (i.delete(I), u(x))
    }
    for (let I of l.pressed) {
      let x = d.actionFor(I, l.modifiers)
      if (!x || x === 'settings' || x === 'zoomIn' || x === 'zoomOut') continue
      if (x === 'orbit') {
        ;(t.high || n.centerCamera?.(), a('lock'))
        continue
      }
      let D = {
        action: x,
      }
      ;(i.set(I, D), a(x, D))
    }
  }
  function g(m) {
    if (!L.family || !o()) return
    let p
    for (let { actor: l, kind: O, impact: C } of m.events) {
      if (l !== m.hero || C === null) continue
      let I =
        C && O !== 'finish'
          ? {
              duration: 28 + 54 * C.kick,
              strongMagnitude: 0.47 * C.kick,
              weakMagnitude: 0.12 + 0.36 * C.weight,
            }
          : vibrationPatterns[O]
      I && (!p || I.strongMagnitude > p.strongMagnitude) && (p = I)
    }
    p && L.rumble(p)
  }
  return {
    layout: d,
    poll: y,
    feedback: g,
    reset: L.reset,
    get active() {
      return !!L.family
    },
    get x() {
      return h
    },
    get y() {
      return w
    },
    get attacking() {
      for (let { action: m } of i.values()) if (m === 'attack') return !0
      return !1
    },
  }
}
var je = () => !0,
  _ = Object.freeze({
    lock: 'lock',
    nextTarget: 'next',
    previousTarget: 'previous',
  })
function Ie(t = je) {
  let n = new Map(),
    o = new Set(),
    a = [],
    u = null,
    v = 0
  function d(s) {
    if (o.has(s)) return !0
    for (let i of n.values()) if (i === s) return !0
    return !1
  }
  return {
    on: d,
    holds: (s) => n.has(s),
    press(s, i) {
      return n.has(s)
        ? !1
        : (n.set(s, i),
          o.add(i),
          t(i) &&
            a.push({
              key: s,
              action: i,
            }),
          !0)
    },
    release(s, i = !1) {
      let h = n.get(s)
      h !== void 0 &&
        (n.delete(s),
        t(h) &&
          a.push(
            i
              ? {
                  key: s,
                  up: !0,
                  cancel: i,
                }
              : {
                  key: s,
                  up: !0,
                },
          ))
    },
    order(s) {
      u = s
    },
    tap(s) {
      let i = 'tap' + v++
      ;(o.add(s),
        a.push(
          {
            key: i,
            action: s,
          },
          {
            key: i,
            up: !0,
          },
        ))
    },
    clear() {
      a = a.filter((s) => s.up)
      for (let [s, i] of n)
        t(i) &&
          a.push({
            key: s,
            up: !0,
            cancel: !0,
          })
      ;(n.clear(), o.clear(), (u = null))
    },
    drop() {
      ;((a = []), (u = null), n.clear(), o.clear())
    },
    read(s) {
      let i = {
        ...s,
        guard: d('guard'),
        attack: d('attack'),
        jump: o.has('jump'),
        dodge: o.has('dash') || o.has('roll'),
        skills: a,
      }
      return (u && (i.target = u), (a = []), (u = null), o.clear(), i)
    },
  }
}
var $ = new Set(['audio', 'perspective', 'menu', 'restart']),
  Ke = new Set(['forward', 'back', 'left', 'right', 'orbit']),
  q = {
    Mouse0: 1,
    Mouse1: 4,
    Mouse2: 2,
    Mouse3: 8,
    Mouse4: 16,
  },
  ee = Object.keys(q),
  qe = new Set(['Space', 'Enter', 'NumpadEnter'])
function preventDefault(t) {
  t.cancelable && t.preventDefault()
}
function bindControls(t, n, o, a = createKeyboardBindings()) {
  let u = new Set(),
    v = Ie(),
    d = document.getElementById('stick'),
    s = document.getElementById('dock'),
    i = null,
    h = null,
    w = 0,
    E = null,
    L = 0,
    y = 0,
    g = () => !o.configuring?.() && o.running(),
    m = () => !!p && !n.high && g(),
    p = n.actionMode ? ue(t, n.look, m, P) : null,
    l = createTouchControls({
      rig: n,
      actions: o,
      running: g,
      press: S,
      finish: x,
    }),
    O = (e) => u.has(e) || (w !== 0 && (w & q[e]) !== 0)
  function C(e) {
    let r = a.keysFor(e)
    return O(r[0]) || O(r[1])
  }
  let I = (e, r) => Number(C(e)) - Number(C(r))
  function x(e, r = !1) {
    v.release(e, r)
  }
  function D(e, r) {
    ;(o.unlock(), r == null ? v.tap(e) : v.press(r, e))
  }
  function S(e, r) {
    $.has(e)
      ? o[e]?.()
      : Object.hasOwn(_, e)
        ? v.order(_[e])
        : e === 'orbit' && m()
          ? (p.stopPan(), o.centerCamera())
          : Ke.has(e)
            ? o.unlock()
            : D(e, r)
  }
  function M() {
    ;((L = y = 0),
      (E = null),
      (d.firstElementChild.style.transform = 'none'),
      d.classList.remove('active'),
      (d.style.left = d.style.top = ''))
  }
  function T() {
    i !== null && ((i = null), delete s.dataset.reserve)
  }
  function P() {
    ;(p?.stopPan(), T(), l.reset(), v.clear(), u.clear(), (h = null), (w = 0), M())
  }
  function B() {
    p?.active ? p.release() : P()
  }
  ;(window.addEventListener('keydown', (e) => {
    if (o.configuring?.() || e.defaultPrevented || e.isComposing) return
    let { code: r } = e
    if (qe.has(r) && e.target.closest?.('button, a')) return
    let b = a.actionFor(r)
    if (m()) {
      if (!b && (r === 'AltLeft' || r === 'AltRight')) {
        ;(e.preventDefault(), e.repeat || (p.active ? p.release() : p.capture()))
        return
      }
      if (r === 'Tab' && !b) return B()
      if (r === 'Escape' && p.active) return p.release()
    }
    if (
      e.metaKey ||
      (e.altKey && !(b && r.startsWith('Alt'))) ||
      (e.ctrlKey && !(b && r.startsWith('Control')))
    ) {
      for (let F of u) x(F, !0)
      u.clear()
      return
    }
    !b ||
      (!$.has(b) && !o.running()) ||
      (e.preventDefault(), !e.repeat && ($.has(b) || p?.engage('keyboard'), u.add(r), S(b, r)))
  }),
    window.addEventListener(
      'keyup',
      (e) => {
        ;(u.delete(e.code), x(e.code))
      },
      !0,
    ),
    window.addEventListener(
      'wheel',
      (e) => {
        if (e.defaultPrevented || !(o.cameraActive?.() ?? g()) || (preventDefault(e), e.ctrlKey || e.metaKey))
          return
        let r = e.deltaMode ? (m() ? 20 : e.deltaMode === 1 ? 32 : 128) : 1
        n.dolly(e.deltaY * r, m())
      },
      {
        passive: !1,
      },
    ))
  function j(e) {
    if (e.pointerId !== E?.id) return
    let r = e.clientX - E.x,
      b = E.y - e.clientY,
      F = Math.hypot(r, b),
      K = clamp((F / E.travel - 0.12) / 0.88)
    ;((L = (r / Math.max(1, F)) * K),
      (y = (b / Math.max(1, F)) * K),
      (d.firstElementChild.style.transform = 'translate(' + L * E.travel + 'px,' + -y * E.travel + 'px)'))
  }
  function W(e, r) {
    if (E || e.button !== 0 || !g()) return
    ;(e.preventDefault(),
      e.currentTarget.setPointerCapture(e.pointerId),
      o.unlock(),
      r && ((d.style.left = e.clientX + 'px'), (d.style.top = e.clientY + 'px')),
      d.classList.add('active'))
    let b = d.getBoundingClientRect()
    ;((E = {
      id: e.pointerId,
      x: b.left + b.width / 2,
      y: b.top + b.height / 2,
      travel: Math.max(24, b.width * 0.32),
    }),
      j(e))
  }
  d.addEventListener('pointerdown', (e) => W(e, !1))
  function z(e, r) {
    let b = e?.dataset.skill
    !b || !g() || (i !== null && b !== 'swap' && T(), D(b, r))
  }
  ;(s.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !g()) return
    let r = e.target.closest('[data-skill]')
    if (!r || r.disabled) return
    e.preventDefault()
    let b = r.dataset.skill === 'swap'
    if (
      ((i !== null && !b ? s : r).setPointerCapture(e.pointerId),
      b && e.pointerType !== 'mouse' && 'chaining' in r.dataset)
    ) {
      i === null && (o.unlock(), (i = e.pointerId), (s.dataset.reserve = ''))
      return
    }
    z(r, e.pointerId)
  }),
    s.addEventListener('click', (e) => {
      e.detail === 0 && z(e.target.closest('[data-skill]'))
    }))
  function f(e) {
    let r = e & ~w,
      b = w & ~e
    if (b) for (let F of ee) b & q[F] && x(F)
    if (((w = e), !!r))
      for (let F of ee) {
        if (!(r & q[F])) continue
        let K = a.actionFor(F)
        if ((K && S(K, F), h === null)) return
      }
  }
  if (
    (t.addEventListener('auxclick', (e) => {
      a.actionFor('Mouse' + e.button) && e.preventDefault()
    }),
    p)
  ) {
    let e = Symbol()
    ;(t.addEventListener('mousedown', (r) => {
      if (!(!m() || r.button > 4 || r.sourceCapabilities?.firesTouchEvents)) {
        if ((r.preventDefault(), !p.active)) return p.capture()
        ;(p.engage('mouse'), (h = e), f(r.buttons || q['Mouse' + r.button]))
      }
    }),
      window.addEventListener('mouseup', (r) => {
        h === e && (f(r.buttons & w), w || (h = null))
      }))
  }
  t.addEventListener('pointerdown', (e) => {
    if (!(!g() || e.button > 4) && !(e.pointerType === 'mouse' && m())) {
      if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.42) {
        W(e, !0)
        return
      }
      ;(e.preventDefault(),
        t.focus({
          preventScroll: !0,
        }),
        t.setPointerCapture(e.pointerId),
        e.pointerType === 'mouse'
          ? ((h = e.pointerId), f(e.buttons || q['Mouse' + e.button]))
          : D('attack', e.pointerId))
    }
  })
  function A(e) {
    let r = e.type !== 'pointerup' && e.type !== 'pointermove'
    if (e.pointerId === i) {
      let b = !r && g() && 'reserve' in s.dataset
      ;(T(), b && D('swap'))
    }
    if ((x(e.pointerId, r), e.pointerId === h)) {
      for (let b of ee) x(b, r)
      ;((h = null), (w = 0))
    }
    e.pointerId === E?.id && M()
  }
  function X(e) {
    if (!g()) return
    let r = e.pointerId
    if (e.pointerType === 'mouse') {
      if (m()) {
        w && f(w & e.buttons)
        return
      }
      ;((!e.buttons || (r !== h && !(e.buttons & q.Mouse0))) && A(e),
        e.currentTarget === t && (r === h && f(e.buttons), C('orbit') && n.orbit(e.movementX, e.movementY)))
    }
    j(e)
  }
  for (let e of ['pointerdown', 'pointerup', 'pointercancel', 'lostpointercapture'])
    window.addEventListener(e, A, !0)
  for (let e of [t, d, s]) {
    e.addEventListener('pointermove', X)
    for (let r of ['touchstart', 'touchend', 'gesturestart', 'gesturechange', 'dblclick', 'contextmenu'])
      e.addEventListener(r, preventDefault, {
        passive: !1,
        capture: !0,
      })
    e.addEventListener('touchend', () => g() && o.unlock(), {
      passive: !0,
    })
  }
  return (
    window.addEventListener('blur', B),
    window.addEventListener('pagehide', B),
    window.addEventListener('orientationchange', B),
    {
      clear: P,
      layout: l.layout,
      poll(e, r) {
        ;(l.poll(e, r), p?.pan(e, l.active || n.locked))
      },
      feedback: l.feedback,
      capture() {
        l.active || p?.capture()
      },
      release: B,
      get dragging() {
        return C('orbit')
      },
      read() {
        return v.read(n.movement(L + l.x + I('right', 'left'), y + l.y + I('forward', 'back')))
      },
    }
  )
}
var Ge = '(orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 700px)'
function observeScreen(t, n, o) {
  let a = matchMedia(Ge)
  function u() {
    let v = a.matches && n()
    return (!t.hidden !== v && ((t.hidden = !v), o(v)), v)
  }
  return (a.addEventListener('change', u), u)
}
async function We(t, n, o) {
  try {
    await t.submit(n, o)
  } catch (a) {
    console.warn('排行榜提交失败', a)
  }
}
function saveResult({ battle: t, elapsed: n, flawless: o, choice: a, records: u, platform: v }) {
  let d = {
      won: t.result === '胜利',
      time: n,
      health: t.boss.hp,
      flawless: o,
    },
    s = !!(t.combat?.rules?.tier && t.combat.rules.tier !== a.tier)
  if (
    (a.boss.id === 'morrow' &&
      (!t.arrived || t.practiceDrill || t.foe?.mind?.focus || s || !canChallengeMorrow(u, a.tier))) ||
    !d.won ||
    !Number.isFinite(n) ||
    n <= 0
  )
    return {
      ...d,
      record: {
        best: u.best(a),
        improved: !1,
      },
    }
  let i = a.boss.id === 'morrow' ? morrowTrial(a.tier) : null
  if (u.guestUntil)
    return {
      ...d,
      trial: i,
      record: {
        best: null,
        improved: !1,
      },
    }
  let h = u.finish(a, d)
  return (
    We(v, a, n),
    i
      ? {
          ...d,
          record: h,
          trial: i,
        }
      : {
          ...d,
          record: h,
        }
  )
}
function Oe(t, n, o) {
  let a = t.ownerDocument,
    u = a.createElement('button'),
    v = a.createElement('kbd'),
    d = a.createElement('span')
  ;((d.className = 'tap'), (d.innerHTML = tierIcon('tap')))
  let s = a.createElement('span')
  ;((u.type = 'button'),
    (u.className = 'target-prompt'),
    (u.hidden = !0),
    u.setAttribute('aria-live', 'polite'),
    u.append(v, d, s),
    t.append(u))
  let i, h, w, E
  function L() {
    if (!i) return
    let { gamepad: g } = a.documentElement.dataset,
      m = i.binding,
      p = g ? o.labelFor(m, g) : skillShortcut(n, m)[0]
    ;((v.textContent = p ?? ''), (v.hidden = !v.textContent))
  }
  function y(g) {
    if (
      (i !== g &&
        ((i = g),
        (u.hidden = !g),
        g
          ? ((u.dataset.skill = g.binding), (t.dataset.prompt = g.binding), (s.textContent = g.label), L())
          : (delete t.dataset.prompt, delete u.dataset.skill)),
      !g)
    )
      return
    let { x: m, y: p, w: l } = g.position,
      O = l <= 0,
      C = O || Math.abs(m) > l,
      I = C ? (m < 0 ? 'left' : 'right') : p > l ? 'up' : '',
      x = C ? (m < 0 ? 0 : 100) : Math.round((1 + m / l) * 500) / 10,
      D = O ? 44 : Math.round((1 - Math.max(-1, Math.min(1, p / l))) * 500) / 10
    ;(I !== E && ((E = I), (u.dataset.edge = E)),
      x !== h && ((h = x), u.style.setProperty('--x', x + 'vw')),
      D !== w && ((w = D), u.style.setProperty('--y', D + 'dvh')))
  }
  return {
    update: y,
    relabel: L,
  }
}
var G = (t) => document.getElementById(t)
function start({
  canvas: t,
  encounter: n,
  choice: o,
  records: a,
  platform: u,
  settings: v,
  overlay: d,
  armory: s,
  profile: i,
  music: h,
  measure: w,
  startPaused: E = !1,
}) {
  let { rig: L, audio: y, graphics: g } = n,
    { bindings: m } = v
  v.attach(y)
  let p = createCombatAudio(y, o.boss.surface ?? 'body', n.bossScore),
    l = createHud(m),
    { dock: O, skills: C } = l,
    I = Oe(O, m, v.layout),
    x = updateGuide(G('controls'), m, v.layout),
    D = createInputBuffer(),
    S = G('hud'),
    M = G('rotate'),
    T,
    P,
    B,
    j,
    W,
    z,
    f = 'loading',
    A = !1,
    X = !1,
    e = () => !M.hidden || v.active || s.active
  function r() {
    let c = !A && !document.hidden
    w?.playing(c && !R.paused && f === 'fight')
    let k = X && c,
      Q = k && !R.paused,
      Ne = f === 'result' && y.streams?.ending
    ;((y.enabled = X), y.run(Q || (k && !!Ne)), Q && p.warm(), n.audible?.(Q))
  }
  function b() {
    ;(f === 'paused' || f === 'result') &&
      x(document.documentElement.dataset.gamepad, f === 'paused', n.battle)
  }
  function F() {
    f === 'fight' &&
      ((f = 'paused'),
      l.clear(),
      R.pause(!0),
      b(),
      d.paused(B, n.battle.boss.hp, a.best(o), z),
      (S.inert = !0))
  }
  function K() {
    ;(t.focus({
      preventScroll: !0,
    }),
      N.capture())
  }
  function Y() {
    A ||
      document.hidden ||
      f !== 'paused' ||
      e() ||
      J() ||
      ((f = 'fight'), (S.inert = !1), d.hide(), R.pause(!1), K())
  }
  function H() {
    if (!(A || document.hidden || e())) {
      if (
        (w?.reset(o),
        N.release(),
        l.clear(),
        f !== 'loading' &&
          n.reset({
            retry: !0,
          }),
        (f = 'fight'),
        (B = W = 0),
        (P = null),
        (z = void 0),
        (j = !0),
        y.reset(),
        p.prepare(n.battle.kit, void 0, n.battle.reserve),
        (S.hidden = S.inert = !1),
        d.hide(),
        R.reset(),
        R.sync(),
        J())
      )
        return h.leave()
      ;(R.pause(!1), h.leave(y.streams?.starting), K())
    }
  }
  function Se() {
    f !== 'result' ||
      A ||
      e() ||
      (y.run(!1),
      h.select('classes'),
      s.open(o, o.loadout, {
        cancel: () => h.leave(),
        fight(c, k) {
          if ((a.equip(o, c), !k && sameLoadout(c, o.loadout))) return H()
          ;(h.leave(), location.replace(makeRematchUrl(location.href, o, c)))
        },
      }))
  }
  function ze(c) {
    if (f !== 'result' || A || e() || !P?.won || P.trial?.next !== c) return
    let k = createFight(
      {
        boss: o.boss,
        tier: c,
      },
      o.loadout,
      a,
    )
    k && (a.equip(k, o.loadout), h.leave(), location.replace(makeRematchUrl(location.href, k, o.loadout)))
  }
  function Ae(c) {
    ;((f = 'ending'),
      N.release(),
      (P = saveResult({
        battle: c,
        elapsed: B,
        flawless: j,
        choice: o,
        records: a,
        platform: u,
      })),
      w?.finish(P.won),
      y.finishMusic(P.won, () => {
        f === 'result' && y.running && y.run(!1)
      }))
  }
  function Be(c) {
    if (f !== 'paused' && f !== 'result') return !1
    let k = f === 'paused'
    return (
      k && c.pressed.includes(9)
        ? Y()
        : D.update(c, {
            root: G('overlay'),
            initial: d.initialFocus?.(k) ?? G(k ? 'resume' : 'retry'),
            back: k ? Y : void 0,
          }),
      !0
    )
  }
  let N = bindControls(
      t,
      L,
      {
        running: () => f === 'fight',
        configuring: e,
        unlock: () => y.unlock(),
        controllerChanged(c, k) {
          ;(C.controllerChanged(c, k), I.relabel(), b(), n.controllerChanged?.(c, k))
        },
        padLayout: v.layout,
        disconnected: F,
        restart() {
          ;(f === 'paused' || f === 'result') && H()
        },
        audio: u.toggle,
        menu: () => (f === 'paused' ? Y() : F()),
        centerCamera: () => (n.centerCamera ? n.centerCamera() : L.center(n.battle.hero, n.battle.boss)),
      },
      m,
    ),
    U = createFrameLimiter(),
    R = createFrameLoop({
      ceiling: U.ceiling,
      canvas: t,
      step: 1 / 120,
      longest: 0.083,
      failed(c) {
        ;((f = 'failed'), l.clear(), w?.leave(), h.leave(), J(), R.pause(!0), (S.hidden = !0), d.failed(c))
      },
      paused(c) {
        ;(U.reset(), c && (N.release(), l.clear()), D.reset(), g?.reset(), i?.reset(), r())
      },
      frozen: () => A,
      poll(c) {
        let k = (f === 'fight' || f === 'ending') && !A && !document.hidden
        ;(U.observe(c, k, g?.frameRate),
          !(A || document.hidden || s.active) &&
            (e() || N.poll(Math.min(0.08, c), Be), n.sync?.() && R.invalidate()))
      },
      begin() {
        ;(g?.begin(U.nativeMs), i?.begin(performance.now()), (T = null))
      },
      update(c) {
        ;((T = T ? se(T) : N.read()), n.step(c, T))
        let { battle: k } = n
        if (P) {
          W += c
          return
        }
        ;(n.presenting || (B += c), k.hero.hp < 1 && (j = !1), k.result && !n.presenting && Ae(k))
      },
      render(c) {
        let { battle: k } = n
        ;(l.capture(k),
          (z = n.draw(c, N.dragging)),
          (z.name = o.boss.name),
          l.update(k, z, B, o.tier, z.disabled, {
            dt: c,
            camera: L?.camera,
            reduced: L?.reduced || void 0,
            cinematic: !!z.cinematic || !!z.approach,
            paused: f === 'paused',
            ended: f === 'result' || f === 'failed',
          }),
          S.classList.toggle('trial-cinematic', !!z.cinematic),
          S.classList.toggle('trial-approach', !!z.approach),
          I.update(z.prompt),
          p.update(k),
          k.events.length && (N.feedback(k), (k.events.length = 0)),
          g?.end(i?.gpuSample),
          i?.end(),
          P &&
            W > (P.won ? 2.4 : 1.15) &&
            ((f = 'result'),
            l.clear(),
            p.stop(),
            y.stopShots(),
            R.pause(!0),
            (S.hidden = !0),
            b(),
            d.end(P, z)))
      },
      redraw: n.redraw,
    }),
    J = observeScreen(
      M,
      () => f === 'fight' || f === 'paused',
      (c) => {
        if (((t.inert = G('overlay').inert = c), !c)) {
          f === 'paused' &&
            !e() &&
            G('resume').focus({
              preventScroll: !0,
            })
          return
        }
        ;(n.battle.forget(), n.battle.spent(), f === 'fight' ? F() : N.release())
      },
    ),
    V = () => R.invalidate()
  window.addEventListener('resize', V)
  function te(c) {
    c.persisted ||
      (window.removeEventListener('pagehide', te),
      window.removeEventListener('resize', V),
      t.removeEventListener('webglcontextrestored', V),
      document.removeEventListener('visibilitychange', re),
      l.dispose(),
      p.dispose(),
      y.stopShots(),
      y.streams?.dispose(),
      y.ctx?.close().catch(() => {}),
      disposeGraphics(g))
  }
  ;(window.addEventListener('pagehide', te), t.addEventListener('webglcontextrestored', V))
  function ne() {
    f === 'loading' && !A && !document.hidden ? (H(), E && F()) : r()
  }
  function re() {
    ;(i?.reset(), document.hidden && F(), ne())
  }
  ;(document.addEventListener('visibilitychange', re),
    d.bind({
      pause: F,
      resume: Y,
      retry: H,
      changeClass: Se,
      advance: ze,
      waitlist: (c) => v.openWaitlist?.(c),
    }))
  function ie() {
    ;(N.clear(), C.relabel(), I.relabel(), b(), n.relabel?.(m))
  }
  ;(v.onOpen(() => {
    ;(N.clear(), D.reset())
  }),
    v.onChange(ie),
    ie(),
    u.listen((c, k) => {
      ;(A !== c && g?.reset(), (A = c), (X = k), A && (i?.reset(), N.release()), ne())
    }),
    R.start())
}
export { start }
