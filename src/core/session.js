// 会话协调输入、模拟、绘制和结算。暂停、后台与重开时要同步处理帧时钟、监听器和渲染资源。
/** @import * as App from '../../types/index.ts' */
import { createFrameLoop } from './frame-loop.ts'
import { createFrameLimiter } from '../config/resolution.ts'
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
import { b as clearSkillTarget } from '../skills/target.js'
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
import { clamp } from '../animation/idle.ts'
import './assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import './exports.ts'
/** @type {Partial<Record<string,Required<Pick<GamepadEffectParameters,"duration" | "strongMagnitude" | "weakMagnitude">>>>} */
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
/** @param {App.TouchSession} options */
function createTouchControls({
  rig,
  actions,
  running,
  press,
  finish,
  browser = globalThis,
}) {
  let layout =
      actions.padLayout ??
      createGamepadBindings({
        browser,
      }),
    actionMode = rig.actionMode,
    map = /** @type {Map<number, {action:App.KeyAction}>} */ (new Map()),
    h = 0,
    w = 0,
    E = !1,
    controller = createController({
      layout,
      browser,
      onDisconnect: actions.disconnected,
      blockReconnect: !!actions.disconnected,
      onChange(m) {
        ;((rig.actionMode = actionMode || !!m), actions.controllerChanged?.(m, layout))
      },
      onCancel() {
        h = w = 0
        for (let m of map.values()) finish(m, !0)
        map.clear()
      },
    })
  controller.reset()
  /**
   * @param {number} m
   * @param {App.PadInterceptor} [p]
   */
  function y(m, p) {
    let position = controller.poll(m)
    if (!position || p?.(position)) return
    if (position.pressed.includes(9) && !actions.configuring?.()) return actions.menu?.()
    if (!running()) return
    ;((h = position.x), (w = -position.y))
    let O = !!rig.locked
    rig.high || ((position.dx || position.dy) && le(rig.look, O ? 0 : position.dx, position.dy), position.zoom && rig.dolly(position.zoom))
    let C = O && Math.abs(position.look) > 0.6 ? Math.sign(position.look) : 0
    ;(C && !E && press(C > 0 ? 'nextTarget' : 'previousTarget'), (E = O && Math.abs(position.look) > (E ? 0.3 : 0.6)))
    for (let releasedItem of position.released) {
      let x = map.get(releasedItem)
      x && (map.delete(releasedItem), finish(x))
    }
    for (let pressedItem of position.pressed) {
      let action = layout.actionFor(pressedItem, position.modifiers)
      if (!action || action === 'settings' || action === 'zoomIn' || action === 'zoomOut') continue
      if (action === 'orbit') {
        ;(rig.high || actions.centerCamera?.(), press('lock'))
        continue
      }
      let D = {
        action,
      }
      ;(map.set(pressedItem, D), press(action, D))
    }
  }
  /** @param {App.RumbleFrame} m */
  function g(m) {
    if (!controller.family || !running()) return
    let p
    for (let { actor, kind, impact } of m.events) {
      if (actor !== m.hero || impact === null) continue
      let I =
        impact && kind !== 'finish'
          ? {
              duration: 28 + 54 * impact.kick,
              strongMagnitude: 0.47 * impact.kick,
              weakMagnitude: 0.12 + 0.36 * impact.weight,
            }
          : vibrationPatterns[kind]
      I && (!p || I.strongMagnitude > p.strongMagnitude) && (p = I)
    }
    p && controller.rumble(p)
  }
  return {
    layout,
    poll: y,
    feedback: g,
    reset: controller.reset,
    get active() {
      return !!controller.family
    },
    get x() {
      return h
    },
    get y() {
      return w
    },
    get attacking() {
      for (let { action } of map.values()) if (action === 'attack') return !0
      return !1
    },
  }
}
var acceptAction = () => !0,
  targetKeys = Object.freeze({
    lock: 'lock',
    nextTarget: 'next',
    previousTarget: 'previous',
  })
// 按物理键跟踪长按，短按保留按下与抬起两条记录，交给模拟步按序消费。
/** @param {(action:App.SkillAction) => boolean} [accept] */
function createActionBuffer(accept = acceptAction) {
  let held = /** @type {Map<App.InputKey, App.SkillAction>} */ (new Map()),
    pressed = /** @type {Set<App.SkillAction>} */ (new Set()),
    /** @type {App.SkillEdge[]} */ pending = [],
    /** @type {App.Target | null} */ command = null,
    tapIndex = 0
  /** @param {App.SkillAction} s */
  function isPressed(s) {
    if (pressed.has(s)) return !0
    for (let i of held.values()) if (i === s) return !0
    return !1
  }
  return {
    on: isPressed,
    holds: /** @param {App.InputKey} s */ (s) => held.has(s),
    /**
     * @param {App.InputKey} s
     * @param {App.SkillAction} action
     */
    press(s, action) {
      return held.has(s)
        ? !1
        : (held.set(s, action),
          pressed.add(action),
          accept(action) &&
            pending.push({
              key: s,
              action,
            }),
          !0)
    },
    /** @param {App.InputKey} s */
    release(s, cancel = !1) {
      let h = held.get(s)
      h !== void 0 &&
        (held.delete(s),
        accept(h) &&
          pending.push(
            cancel
              ? {
                  key: s,
                  up: !0,
                  cancel,
                }
              : {
                  key: s,
                  up: !0,
                },
          ))
    },
    /** @param {App.Target} s */
    order(s) {
      command = s
    },
    /** @param {App.SkillAction} action */
    tap(action) {
      let i = 'tap' + tapIndex++
      ;(pressed.add(action),
        pending.push(
          {
            key: i,
            action,
          },
          {
            key: i,
            up: !0,
          },
        ))
    },
    clear() {
      pending = pending.filter((s) => s.up)
      for (let [s, i] of held)
        accept(i) &&
          pending.push({
            key: s,
            up: !0,
            cancel: !0,
          })
      ;(held.clear(), pressed.clear(), (command = null))
    },
    drop() {
      ;((pending = []), (command = null), held.clear(), pressed.clear())
    },
    /**
     * @param {App.PlanarPoint} s
     * @returns {App.FrameInput}
     */
    read(s) {
      let /** @type {Omit<App.FrameInput, "target"> & {target?:App.Target}} */ i = {
        ...s,
        guard: isPressed('guard'),
        attack: isPressed('attack'),
        jump: pressed.has('jump'),
        dodge: pressed.has('dash') || pressed.has('roll'),
        skills: pending,
      }
      return (command && (i.target = command), (pending = []), (command = null), pressed.clear(), i)
    },
  }
}
var set = new Set(['audio', 'perspective', 'menu', 'restart']),
  set2 = new Set(['forward', 'back', 'left', 'right', 'orbit']),
  /** @type {Record<string,number>} */
  q = {
    Mouse0: 1,
    Mouse1: 4,
    Mouse2: 2,
    Mouse3: 8,
    Mouse4: 16,
  },
  ee = Object.keys(q),
  set3 = new Set(['Space', 'Enter', 'NumpadEnter'])
/** @param {Event} event */
function preventDefault(event) {
  event.cancelable && event.preventDefault()
}
/**
 * @param {HTMLCanvasElement} t
 * @param {App.InputRig} rig
 * @param {App.SessionActions} actions
 */
function bindControls(t, rig, actions, keyboardBindings = createKeyboardBindings()) {
  let set4 = /** @type {Set<string>} */ (new Set()),
    actionBuffer = createActionBuffer(),
    stickElement = document.getElementById('stick'),
    dockElement = document.getElementById('dock'),
    /** @type {number | null} */ i = null,
    /** @type {number | symbol | null} */ h = null,
    w = 0,
    /** @type {{id:number, x:number, y:number, travel:number} | null} */ position = null,
    L = 0,
    y = 0,
    running = () => !actions.configuring?.() && actions.running(),
    m = () => !!p && !rig.high && running(),
    p = rig.actionMode ? ue(t, rig.look, m, P) : null,
    touchControls = createTouchControls({
      rig,
      actions,
      running,
      press: S,
      finish: x,
    }),
    O = /** @param {string | null} e */ (e) => /** @type {ReadonlySet<string | null>} */ (set4).has(e) || (w !== 0 && (w & q[/** @type {string} */ (e)]) !== 0)
  /** @param {string} e */
  function C(e) {
    let r = keyboardBindings.keysFor(e)
    return O(r[0]) || O(r[1])
  }
  let I = /** @param {string} e @param {string} r */ (e, r) => Number(C(e)) - Number(C(r))
  /** @param {App.InputKey} e */
  function x(e, r = !1) {
    actionBuffer.release(e, r)
  }
  /**
   * @param {App.SkillAction} e
   * @param {App.InputKey} [r]
   */
  function D(e, r) {
    ;(actions.unlock(), r == null ? actionBuffer.tap(e) : actionBuffer.press(r, e))
  }
  /**
   * @param {App.KeyAction} e
   * @param {App.InputKey} [r]
   */
  function S(e, r) {
    set.has(e)
      ? actions[/** @type {"audio" | "perspective" | "menu" | "restart"} */ (e)]?.()
      : Object.hasOwn(targetKeys, e)
        ? actionBuffer.order(targetKeys[/** @type {keyof typeof targetKeys} */ (e)])
        : e === 'orbit' && m()
          ? (/** @type {NonNullable<typeof p>} */ (p).stopPan(), actions.centerCamera())
          : set2.has(e)
            ? actions.unlock()
            : D(/** @type {App.SkillAction} */ (e), r)
  }
  function M() {
    ;((L = y = 0),
      (position = null),
      (/** @type {HTMLElement} */ (stickElement.firstElementChild).style.transform = 'none'),
      stickElement.classList.remove('active'),
      (stickElement.style.left = stickElement.style.top = ''))
  }
  function T() {
    i !== null && ((i = null), delete dockElement.dataset.reserve)
  }
  function P() {
    ;(p?.stopPan(), T(), touchControls.reset(), actionBuffer.clear(), set4.clear(), (h = null), (w = 0), M())
  }
  function B() {
    p?.active ? p.release() : P()
  }
  ;(window.addEventListener('keydown', (event) => {
    if (actions.configuring?.() || event.defaultPrevented || event.isComposing) return
    let { code } = event
    if (set3.has(code) && /** @type {Element} */ (event.target).closest?.('button, a')) return
    let b = keyboardBindings.actionFor(code)
    if (m()) {
      if (!b && (code === 'AltLeft' || code === 'AltRight')) {
        ;(event.preventDefault(), event.repeat || (/** @type {NonNullable<typeof p>} */ (p).active ? /** @type {NonNullable<typeof p>} */ (p).release() : /** @type {NonNullable<typeof p>} */ (p).capture()))
        return
      }
      if (code === 'Tab' && !b) return B()
      if (code === 'Escape' && /** @type {NonNullable<typeof p>} */ (p).active) return /** @type {NonNullable<typeof p>} */ (p).release()
    }
    if (
      event.metaKey ||
      (event.altKey && !(b && code.startsWith('Alt'))) ||
      (event.ctrlKey && !(b && code.startsWith('Control')))
    ) {
      for (let set4Item of set4) x(set4Item, !0)
      set4.clear()
      return
    }
    !b ||
      (!set.has(b) && !actions.running()) ||
      (event.preventDefault(), !event.repeat && (set.has(b) || p?.engage('keyboard'), set4.add(code), S(b, code)))
  }),
    window.addEventListener(
      'keyup',
      (event) => {
        ;(set4.delete(event.code), x(event.code))
      },
      !0,
    ),
    window.addEventListener(
      'wheel',
      (event) => {
        if (event.defaultPrevented || !(actions.cameraActive?.() ?? running()) || (preventDefault(event), event.ctrlKey || event.metaKey))
          return
        let r = event.deltaMode ? (m() ? 20 : event.deltaMode === 1 ? 32 : 128) : 1
        rig.dolly(event.deltaY * r, m())
      },
      {
        passive: !1,
      },
    ))
  /** @param {PointerEvent} event */
  function j(event) {
    if (event.pointerId !== position?.id) return
    let r = event.clientX - position.x,
      b = position.y - event.clientY,
      magnitude = Math.hypot(r, b),
      fraction = clamp((magnitude / position.travel - 0.12) / 0.88)
    ;((L = (r / Math.max(1, magnitude)) * fraction),
      (y = (b / Math.max(1, magnitude)) * fraction),
      (/** @type {HTMLElement} */ (stickElement.firstElementChild).style.transform = 'translate(' + L * position.travel + 'px,' + -y * position.travel + 'px)'))
  }
  /**
   * @param {PointerEvent} event
   * @param {boolean} r
   */
  function W(event, r) {
    if (position || event.button !== 0 || !running()) return
    ;(event.preventDefault(),
      /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId),
      actions.unlock(),
      r && ((stickElement.style.left = event.clientX + 'px'), (stickElement.style.top = event.clientY + 'px')),
      stickElement.classList.add('active'))
    let boundingClientRect = stickElement.getBoundingClientRect()
    ;((position = {
      id: event.pointerId,
      x: boundingClientRect.left + boundingClientRect.width / 2,
      y: boundingClientRect.top + boundingClientRect.height / 2,
      travel: Math.max(24, boundingClientRect.width * 0.32),
    }),
      j(event))
  }
  stickElement.addEventListener('pointerdown', (event) => W(event, !1))
  /**
   * @param {HTMLButtonElement | null} e
   * @param {number} [r]
   */
  function z(e, r) {
    let skill = e?.dataset.skill
    !skill || !running() || (i !== null && skill !== 'swap' && T(), D(/** @type {App.SkillAction} */ (skill), r))
  }
  ;(dockElement.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !running()) return
    let r = /** @type {HTMLButtonElement | null} */ (/** @type {Element} */ (event.target).closest('[data-skill]'))
    if (!r || r.disabled) return
    event.preventDefault()
    let b = r.dataset.skill === 'swap'
    if (
      ((i !== null && !b ? dockElement : r).setPointerCapture(event.pointerId),
      b && event.pointerType !== 'mouse' && 'chaining' in r.dataset)
    ) {
      i === null && (actions.unlock(), (i = event.pointerId), (dockElement.dataset.reserve = ''))
      return
    }
    z(r, event.pointerId)
  }),
    dockElement.addEventListener('click', (event) => {
      event.detail === 0 && z(/** @type {HTMLButtonElement | null} */ (/** @type {Element} */ (event.target).closest('[data-skill]')))
    }))
  /** @param {number} e */
  function f(e) {
    let r = e & ~w,
      b = w & ~e
    if (b) for (let F of ee) b & q[F] && x(F)
    if (((w = e), !!r))
      for (let F of ee) {
        if (!(r & q[F])) continue
        let K = keyboardBindings.actionFor(F)
        if ((K && S(K, F), h === null)) return
      }
  }
  if (
    (t.addEventListener('auxclick', (event) => {
      keyboardBindings.actionFor('Mouse' + event.button) && event.preventDefault()
    }),
    p)
  ) {
    let e = Symbol()
    ;(t.addEventListener('mousedown', (event) => {
      if (!(!m() || event.button > 4 || /** @type {MouseEvent & {sourceCapabilities?:{firesTouchEvents:boolean}}} */ (event).sourceCapabilities?.firesTouchEvents)) {
        if ((event.preventDefault(), !p.active)) return p.capture()
        ;(p.engage('mouse'), (h = e), f(event.buttons || q['Mouse' + event.button]))
      }
    }),
      window.addEventListener('mouseup', (event) => {
        h === e && (f(event.buttons & w), w || (h = null))
      }))
  }
  t.addEventListener('pointerdown', (event) => {
    if (!(!running() || event.button > 4) && !(event.pointerType === 'mouse' && m())) {
      if (event.pointerType === 'touch' && event.clientX < innerWidth * 0.42) {
        W(event, !0)
        return
      }
      ;(event.preventDefault(),
        t.focus({
          preventScroll: !0,
        }),
        t.setPointerCapture(event.pointerId),
        event.pointerType === 'mouse'
          ? ((h = event.pointerId), f(event.buttons || q['Mouse' + event.button]))
          : D('attack', event.pointerId))
    }
  })
  /** @param {PointerEvent} event */
  function A(event) {
    let r = event.type !== 'pointerup' && event.type !== 'pointermove'
    if (event.pointerId === i) {
      let b = !r && running() && 'reserve' in dockElement.dataset
      ;(T(), b && D('swap'))
    }
    if ((x(event.pointerId, r), event.pointerId === h)) {
      for (let b of ee) x(b, r)
      ;((h = null), (w = 0))
    }
    event.pointerId === position?.id && M()
  }
  /** @param {PointerEvent} event */
  function X(event) {
    if (!running()) return
    let pointerId = event.pointerId
    if (event.pointerType === 'mouse') {
      if (m()) {
        w && f(w & event.buttons)
        return
      }
      ;((!event.buttons || (pointerId !== h && !(event.buttons & q.Mouse0))) && A(event),
        event.currentTarget === t && (pointerId === h && f(event.buttons), C('orbit') && rig.orbit(event.movementX, event.movementY)))
    }
    j(event)
  }
  for (let e of /** @type {const} */ (['pointerdown', 'pointerup', 'pointercancel', 'lostpointercapture']))
    window.addEventListener(e, A, !0)
  for (let e of /** @type {HTMLElement[]} */ ([t, stickElement, dockElement])) {
    e.addEventListener('pointermove', X)
    for (let r of ['touchstart', 'touchend', 'gesturestart', 'gesturechange', 'dblclick', 'contextmenu'])
      e.addEventListener(r, preventDefault, {
        passive: !1,
        capture: !0,
      })
    e.addEventListener('touchend', () => running() && actions.unlock(), {
      passive: !0,
    })
  }
  return (
    window.addEventListener('blur', B),
    window.addEventListener('pagehide', B),
    window.addEventListener('orientationchange', B),
    {
      clear: P,
      layout: touchControls.layout,
      /** @param {number} e @param {App.PadInterceptor} [r] */
      poll(e, r) {
        ;(touchControls.poll(e, r), p?.pan(e, touchControls.active || rig.locked))
      },
      feedback: touchControls.feedback,
      capture() {
        touchControls.active || p?.capture()
      },
      release: B,
      get dragging() {
        return C('orbit')
      },
      read() {
        return actionBuffer.read(rig.movement(L + touchControls.x + I('right', 'left'), y + touchControls.y + I('forward', 'back')))
      },
    }
  )
}
var portraitQuery = '(orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 700px)'
/**
 * @param {HTMLElement} t
 * @param {() => boolean} n
 * @param {(inert:boolean) => void} o
 */
function observeScreen(t, n, o) {
  let a = matchMedia(portraitQuery)
  function u() {
    let v = a.matches && n()
    return (!t.hidden !== v && ((t.hidden = !v), o(v)), v)
  }
  return (a.addEventListener('change', u), u)
}
/**
 * @param {App.Platform} platform
 * @param {App.CombatSession["choice"]} choice
 * @param {number} elapsed
 */
async function submitRecord(platform, choice, elapsed) {
  try {
    await platform.submit(choice, elapsed)
  } catch (error) {
    console.warn('排行榜提交失败', error)
  }
}
/**
 * @param {App.ResultInput} input
 * @returns {App.RoundSummary}
 */
function saveResult({ battle, elapsed, flawless, choice, records, platform }) {
  let summary = {
      won: battle.result === '胜利',
      time: elapsed,
      health: battle.boss.hp,
      flawless,
    },
    changedTier = !!(battle.combat?.rules?.tier && battle.combat.rules.tier !== choice.tier)
  if (
    (choice.boss.id === 'morrow' &&
      (!battle.arrived || battle.practiceDrill || battle.foe?.mind?.focus || changedTier || !canChallengeMorrow(records, choice.tier))) ||
    !summary.won ||
    !Number.isFinite(elapsed) ||
    elapsed <= 0
  )
    return {
      ...summary,
      record: {
        best: records.best(choice),
        improved: !1,
      },
    }
  let trial = choice.boss.id === 'morrow' ? morrowTrial(choice.tier) : null
  if (records.guestUntil)
    return {
      ...summary,
      trial,
      record: {
        best: null,
        improved: !1,
      },
    }
  let record = records.finish(choice, summary)
  return (
    submitRecord(platform, choice, elapsed),
    trial
      ? {
          ...summary,
          record,
          trial,
        }
      : {
          ...summary,
          record,
        }
  )
}
/**
 * @param {HTMLElement} container
 * @param {App.KeyBindings} shortcuts
 * @param {App.PadBindings} layout
 */
function createTargetPrompt(container, shortcuts, layout) {
  let owner = container.ownerDocument,
    button = owner.createElement('button'),
    keyboard = owner.createElement('kbd'),
    tapIcon = owner.createElement('span')
  ;((tapIcon.className = 'tap'), (tapIcon.innerHTML = tierIcon('tap')))
  let label = owner.createElement('span')
  ;((button.type = 'button'),
    (button.className = 'target-prompt'),
    (button.hidden = !0),
    button.setAttribute('aria-live', 'polite'),
    button.append(keyboard, tapIcon, label),
    container.append(button))
  let /** @type {App.Prompt | null | undefined} */ prompt, /** @type {number} */ h, /** @type {number} */ w, /** @type {string} */ edge
  function L() {
    if (!prompt) return
    let { gamepad } = owner.documentElement.dataset,
      binding = prompt.binding,
      p = gamepad ? layout.labelFor(binding, gamepad) : skillShortcut(shortcuts, binding)[0]
    ;((keyboard.textContent = p ?? ''), (keyboard.hidden = !keyboard.textContent))
  }
  /** @param {App.Prompt | null} [g] */
  function y(g) {
    if (
      (prompt !== g &&
        ((prompt = g),
        (button.hidden = !g),
        g
          ? ((button.dataset.skill = g.binding), (container.dataset.prompt = g.binding), (label.textContent = g.label), L())
          : (delete container.dataset.prompt, delete button.dataset.skill)),
      !g)
    )
      return
    let { x: m, y: p, w: l } = g.position,
      O = l <= 0,
      C = O || Math.abs(m) > l,
      I = C ? (m < 0 ? 'left' : 'right') : p > l ? 'up' : '',
      x = C ? (m < 0 ? 0 : 100) : Math.round((1 + m / l) * 500) / 10,
      D = O ? 44 : Math.round((1 - Math.max(-1, Math.min(1, p / l))) * 500) / 10
    ;(I !== edge && ((edge = I), (button.dataset.edge = edge)),
      x !== h && ((h = x), button.style.setProperty('--x', x + 'vw')),
      D !== w && ((w = D), button.style.setProperty('--y', D + 'dvh')))
  }
  return {
    update: y,
    relabel: L,
  }
}
var elementById = /** @template {import('../../types/platform.ts').ShellId} K @param {K} id */
  (id) => document.getElementById(id)
/** @param {import('../../types/index.ts').CombatSession} options */
function start({
  canvas,
  encounter,
  choice,
  records,
  platform,
  settings,
  overlay,
  armory,
  profile,
  music,
  measure,
  startPaused = !1,
}) {
  let { rig, audio, graphics } = encounter,
    { bindings } = settings
  settings.attach(audio)
  let combatAudio = createCombatAudio(audio, choice.boss.surface ?? 'body', encounter.bossScore),
    hud = createHud(bindings),
    { dock, skills } = hud,
    targetPrompt = createTargetPrompt(dock, bindings, settings.layout),
    x = updateGuide(elementById('controls'), bindings, settings.layout),
    inputBuffer = createInputBuffer(),
    S = elementById('hud'),
    M = elementById('rotate'),
    /** @type {App.FrameInput | null} */ T,
    /** @type {App.RoundSummary | null} */ P,
    /** @type {number} */ elapsed,
    /** @type {boolean} */ flawless,
    /** @type {number} */ W,
    /** @type {App.SessionReadout | undefined} */ z,
    f = 'loading',
    A = !1,
    enabled = !1,
    configuring = () => !M.hidden || settings.active || armory.active
  function r() {
    let c = !A && !document.hidden
    measure?.playing(c && !frameLoop.paused && f === 'fight')
    let k = enabled && c,
      Q = k && !frameLoop.paused,
      Ne = f === 'result' && audio.streams?.ending
    ;((audio.enabled = enabled), audio.run(Q || (k && !!Ne)), Q && combatAudio.warm(), encounter.audible?.(Q))
  }
  function b() {
    ;(f === 'paused' || f === 'result') &&
      x(document.documentElement.dataset.gamepad, f === 'paused', encounter.battle)
  }
  function F() {
    f === 'fight' &&
      ((f = 'paused'),
      hud.clear(),
      frameLoop.pause(!0),
      b(),
      overlay.paused(elapsed, encounter.battle.boss.hp, records.best(choice), z),
      (S.inert = !0))
  }
  function K() {
    ;(canvas.focus({
      preventScroll: !0,
    }),
      N.capture())
  }
  function Y() {
    A ||
      document.hidden ||
      f !== 'paused' ||
      configuring() ||
      J() ||
      ((f = 'fight'), (S.inert = !1), overlay.hide(), frameLoop.pause(!1), K())
  }
  function H() {
    if (!(A || document.hidden || configuring())) {
      if (
        (measure?.reset(choice),
        N.release(),
        hud.clear(),
        f !== 'loading' &&
          encounter.reset({
            retry: !0,
          }),
        (f = 'fight'),
        (elapsed = W = 0),
        (P = null),
        (z = void 0),
        (flawless = !0),
        audio.reset(),
        combatAudio.prepare(encounter.battle.kit, void 0, encounter.battle.reserve),
        (S.hidden = S.inert = !1),
        overlay.hide(),
        frameLoop.reset(),
        frameLoop.sync(),
        J())
      )
        return music.leave()
      ;(frameLoop.pause(!1), music.leave(audio.streams?.starting), K())
    }
  }
  function Se() {
    f !== 'result' ||
      A ||
      configuring() ||
      (audio.run(!1),
      music.select('classes'),
      armory.open(choice, choice.loadout, {
        cancel: () => music.leave(),
        fight(c, k) {
          if ((records.equip(choice, c), !k && sameLoadout(c, choice.loadout))) return H()
          ;(music.leave(), location.replace(makeRematchUrl(location.href, choice, c)))
        },
      }))
  }
  /** @param {App.Tier} tier */
  function ze(tier) {
    if (f !== 'result' || A || configuring() || !P?.won || P.trial?.next !== tier) return
    let fight = createFight(
      {
        boss: choice.boss,
        tier,
      },
      choice.loadout,
      records,
    )
    fight && (records.equip(fight, choice.loadout), music.leave(), location.replace(makeRematchUrl(location.href, fight, choice.loadout)))
  }
  /** @param {App.SessionBattle} battle */
  function Ae(battle) {
    ;((f = 'ending'),
      N.release(),
      (P = saveResult({
        battle,
        elapsed,
        flawless,
        choice,
        records,
        platform,
      })),
      measure?.finish(P.won),
      audio.finishMusic(P.won, () => {
        f === 'result' && audio.running && audio.run(!1)
      }))
  }
  /** @param {App.GamepadInput} c */
  function Be(c) {
    if (f !== 'paused' && f !== 'result') return !1
    let k = f === 'paused'
    return (
      k && c.pressed.includes(9)
        ? Y()
        : inputBuffer.update(c, {
            root: elementById('overlay'),
            initial: overlay.initialFocus?.(k) ?? elementById(k ? 'resume' : 'retry'),
            back: k ? Y : void 0,
          }),
      !0
    )
  }
  let N = bindControls(
      canvas,
      rig,
      {
        running: () => f === 'fight',
        configuring,
        unlock: () => audio.unlock(),
        controllerChanged(c, k) {
          ;(skills.controllerChanged(c, k), targetPrompt.relabel(), b(), encounter.controllerChanged?.(c, k))
        },
        padLayout: settings.layout,
        disconnected: F,
        restart() {
          ;(f === 'paused' || f === 'result') && H()
        },
        audio: platform.toggle,
        menu: () => (f === 'paused' ? Y() : F()),
        centerCamera: () => (encounter.centerCamera ? encounter.centerCamera() : rig.center(encounter.battle.hero, encounter.battle.boss)),
      },
      bindings,
    ),
    frameLimiter = createFrameLimiter(),
    frameLoop = createFrameLoop({
      ceiling: frameLimiter.ceiling,
      canvas,
      step: 1 / 120,
      longest: 0.083,
      failed(c) {
        ;((f = 'failed'), hud.clear(), measure?.leave(), music.leave(), J(), frameLoop.pause(!0), (S.hidden = !0), overlay.failed(c))
      },
      paused(c) {
        ;(frameLimiter.reset(), c && (N.release(), hud.clear()), inputBuffer.reset(), graphics?.reset(), profile?.reset(), r())
      },
      frozen: () => A,
      poll(c) {
        let k = (f === 'fight' || f === 'ending') && !A && !document.hidden
        ;(frameLimiter.observe(c, k, graphics?.frameRate),
          !(A || document.hidden || armory.active) &&
            (configuring() || N.poll(Math.min(0.08, c), Be), encounter.sync?.() && frameLoop.invalidate()))
      },
      begin() {
        ;(graphics?.begin(frameLimiter.nativeMs), profile?.begin(performance.now()), (T = null))
      },
      update(delta) {
        ;((T = T ? /** @type {App.FrameInput} */ (clearSkillTarget(T)) : N.read()), encounter.step(delta, T))
        let { battle } = encounter
        if (P) {
          W += delta
          return
        }
        ;(encounter.presenting || (elapsed += delta), battle.hero.hp < 1 && (flawless = !1), battle.result && !encounter.presenting && Ae(battle))
      },
      render(c) {
        let { battle } = encounter
        ;(hud.capture(battle),
          (z = encounter.draw(c, N.dragging)),
          (z.name = choice.boss.name),
          hud.update(battle, z, elapsed, choice.tier, z.disabled, {
            dt: c,
            camera: rig?.camera,
            reduced: rig?.reduced || void 0,
            cinematic: !!z.cinematic || !!z.approach,
            paused: f === 'paused',
            ended: f === 'result' || f === 'failed',
          }),
          S.classList.toggle('trial-cinematic', !!z.cinematic),
          S.classList.toggle('trial-approach', !!z.approach),
          targetPrompt.update(z.prompt),
          combatAudio.update(battle),
          battle.events.length && (N.feedback(battle), (battle.events.length = 0)),
          graphics?.end(profile?.gpuSample),
          profile?.end(),
          P &&
            W > (P.won ? 2.4 : 1.15) &&
            ((f = 'result'),
            hud.clear(),
            combatAudio.stop(),
            audio.stopShots(),
            frameLoop.pause(!0),
            (S.hidden = !0),
            b(),
            overlay.end(P, z)))
      },
      redraw: encounter.redraw,
    }),
    J = observeScreen(
      M,
      () => f === 'fight' || f === 'paused',
      (inert) => {
        if (((canvas.inert = elementById('overlay').inert = inert), !inert)) {
          f === 'paused' &&
            !configuring() &&
            elementById('resume').focus({
              preventScroll: !0,
            })
          return
        }
        ;(encounter.battle.forget(), encounter.battle.spent(), f === 'fight' ? F() : N.release())
      },
    ),
    V = () => frameLoop.invalidate()
  window.addEventListener('resize', V)
  /** @param {PageTransitionEvent} c */
  function te(c) {
    c.persisted ||
      (window.removeEventListener('pagehide', te),
      window.removeEventListener('resize', V),
      canvas.removeEventListener('webglcontextrestored', V),
      document.removeEventListener('visibilitychange', re),
      hud.dispose(),
      combatAudio.dispose(),
      audio.stopShots(),
      audio.streams?.dispose(),
      audio.ctx?.close().catch(() => {}),
      disposeGraphics(graphics))
  }
  ;(window.addEventListener('pagehide', te), canvas.addEventListener('webglcontextrestored', V))
  function ne() {
    f === 'loading' && !A && !document.hidden ? (H(), startPaused && F()) : r()
  }
  function re() {
    ;(profile?.reset(), document.hidden && F(), ne())
  }
  ;(document.addEventListener('visibilitychange', re),
    overlay.bind({
      pause: F,
      resume: Y,
      retry: H,
      changeClass: Se,
      advance: ze,
      waitlist: (c) => settings.openWaitlist?.(c),
    }))
  function ie() {
    ;(N.clear(), skills.relabel(), targetPrompt.relabel(), b(), encounter.relabel?.(bindings))
  }
  ;(settings.onOpen(() => {
    ;(N.clear(), inputBuffer.reset())
  }),
    settings.onChange(ie),
    ie(),
    platform.listen((c, k) => {
      ;(A !== c && graphics?.reset(), (A = c), (enabled = k), A && (profile?.reset(), N.release()), ne())
    }),
    frameLoop.start())
}
export { start }
