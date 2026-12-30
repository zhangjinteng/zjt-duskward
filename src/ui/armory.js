// 先由技能与槽位生成图标和说明，再按当前输入设备显示快捷键。控制器切换时重新生成按键标签。
/** @import * as App from '../../types/index.ts' */
import {
  emblemsData,
  bossEmblemsData,
} from './emblems.ts'
import { skillShortcut } from './skill-description.js'
import { a as _, b as D, f as $ } from '../skills/fusion.js'
import { skillArt } from './skill-art.js'
import { airVariant } from '../skills/labels.js'
import { clamp } from '../animation/idle.ts'
import { isMobilityAction, mobilityCharges } from '../combat/mobility.ts'
import { fusionFinisher } from '../config/rules.js'
/**
 * @param {HTMLElement} element
 * @param {import('../../types/index.ts').SkillIcon} skill
 */
function paintEmblem(element, skill) {
  const art = skillArt(skill)
  element.dataset.kit = skill.weapon
  element.classList.toggle('fusion', !!skill.fusion)
  if (art.accent) element.dataset.fusion = art.accent
  else delete element.dataset.fusion
  if (art.overlay) element.style.setProperty('--fusion-icon', 'url(' + art.overlay + ')')
  else element.style.removeProperty('--fusion-icon')
  element.style.backgroundImage = 'url("' + art.url + '")'
  element.style.backgroundSize = art.size
  element.style.backgroundPosition = art.position
}
var N = class {
  /** @param {HTMLElement} gauge */
  constructor(gauge) {
    ;((this.gauge = gauge),
      (this.caption = /** @type {HTMLSpanElement} */ (this.gauge.querySelector('span'))),
      (this.fill = /** @type {HTMLElement} */ (this.gauge.querySelector('i'))),
      (this.zone = /** @type {HTMLElement} */ (this.gauge.querySelector('b'))))
  }
  /** @param {App.HudFighter} fighter */
  timing({ weapon, attack, clock, result, loadout }) {
    if (attack && !result) {
      let skill2 = /** @type {{skills: ReadonlyMap<string,App.GaugeSkill>}} */ (loadout.slots.get(weapon)).skills.get(attack.id),
        l = skill2?.timing?.(attack, clock)
      if (l) return this.showTiming(/** @type {App.GaugeSkill} */ (skill2), l.progress, l.stage, attack.aerial)
    }
    return (this.gauge.hidden || (this.gauge.hidden = !0), null)
  }
  /**
   * @param {App.GaugeSkill} t
   * @param {number} M
   * @param {string} n
   * @param {boolean} [r]
   */
  showTiming(t, M, n, r) {
    let textContent = (r && t.airSkill ? t.airSkill.name : t.name) + ' \xB7 ' + n
    return (
      this.caption.textContent !== textContent &&
        ((this.caption.textContent = textContent),
        (this.zone.hidden = t.perfectStart == null),
        this.zone.hidden ||
          ((this.zone.style.left = (/** @type {number} */ (t.perfectStart) * 100) / /** @type {number} */ (t.limit) + '%'),
          (this.zone.style.width = ((/** @type {number} */ (t.perfectEnd) - /** @type {number} */ (t.perfectStart)) * 100) / /** @type {number} */ (t.limit) + '%')),
        this.gauge.classList.toggle('perfect', n === '完美')),
      this.gauge.hidden && (this.gauge.hidden = !1),
      (this.fill.style.transform = 'scaleX(' + clamp(M) + ')'),
      t.id
    )
  }
}
var emblems = emblemsData
var bossEmblems = bossEmblemsData
var easy = `
  <path fill="#ac6c29" d="M24 2 44 9 41 27Q38 37 24 47 10 37 7 27L4 9Z"/>
  <path fill="#ffde91" d="M24 2 44 9 39 12 24 7 9 12 4 9Z"/>
  <path fill="#fff3bf" d="M4 9 9 12 11 26Q14 35 24 42V47Q10 37 7 27Z"/>
  <path fill="#f9bb58" d="M44 9 41 27Q38 37 24 47V42Q34 35 37 26L39 12Z"/>
  <path fill="#382410" d="M24 7 39 12 37 26Q34 35 24 42 14 35 11 26L9 12Z"/>
  <path fill="#82541e" d="M24 10 12 14 14 25 24 38Z"/>
  <path fill="#ffdc84" d="M24 10 27.5 20 36 22 27.5 25 24 37 20.5 25 12 22 20.5 20Z"/>
  <path fill="#fffbe0" d="M24 10V22H12L20.5 20ZM24 22H36L27.5 25 24 37Z"/>`,
  hard = `
  <path fill="#ffbc69" d="M5 36 8 18 17 9 24 5 31 9 40 18 43 36 29 46H19Z"/>
  <path fill="#92411c" d="M24 5 31 9 40 18 43 36 29 46H24Z"/>
  <path fill="#351810" d="M24 23 5 15 9 27 18 31 15 44 24 48 33 44 30 31 39 27 43 15Z"/>
  <path fill="#ffe1a3" d="M2 9 20 18 24 25 6 18ZM46 9 28 18 24 25 42 18Z"/>
  <path fill="#e37b36" d="M2 9 6 18 21 24 24 29 8 23Z M46 9 42 18 27 24 24 29 40 23Z"/>
  <path fill="#ffcb75" d="M24 1 30 8 27 28 24 38 21 28 18 8Z"/>
  <path fill="#cf5d22" d="M24 1 30 8 27 28 24 38Z"/>
  <path fill="#fff1c4" d="M24 1 18 8 24 18Z M8 26 16 32 13 40 5 36Z"/>
  <path fill="#ffa24f" d="M40 26 32 32 35 40 43 36Z"/>
  <path fill="#e58237" d="M5 36 13 40 16 32 16 46Z M43 36 35 40 32 32 32 46Z"/>`,
  nightmare = `
  <path fill="#ff7656" d="M17 19 8 10 14 12 16 4 21 10 24 0 27 10 32 4 34 12 40 10 31 19Z"/>
  <path fill="#fd482e" d="M13 29Q-1 25 2 2 6 15 18 17H30Q42 15 46 2 49 25 35 29Z"/>
  <path fill="#ffb789" d="M2 2Q6 15 18 17L13 21Q4 15 2 2ZM46 2Q42 15 30 17L35 21Q44 15 46 2Z"/>
  <path fill="#7b1517" d="M3 16 15 23 14 28Q6 25 3 16M45 16 33 23 34 28Q42 25 45 16"/>
  <path fill="#ff7656" d="M24 10 39 20 36 27 40 33 33 36 30 45 24 48 18 45 15 36 8 33 12 27 9 20Z"/>
  <path fill="#c62b27" d="M24 10 39 20 36 27 40 33 33 36 30 45 24 48Z"/>
  <path fill="#ffd7a2" d="M8 18 19 21 24 28 13 24ZM40 18 29 21 24 28 35 24ZM24 10 27 16 24 22 21 16Z"/>
  <path fill="#2a0c0c" d="M11 24 22 29 20 33 14 31ZM37 24 26 29 28 33 34 31ZM24 31 27 37H21ZM18 37 21 40 20 46ZM30 37 27 40 28 46ZM23 40H25L24 48Z"/>`,
  /** @type {Record<string,string>} */
  X = {
    easy,
    hard,
    nightmare,
  }
/** @type {Record<string,string>} */
var p2 = {
    tap: 'M7 10a5.5 5.5 0 1 1 9-1M10 14V6a1.5 1.5 0 0 1 3 0v5l5 1.4q2 .5 2 2.6l-1 6H9l-5-6q-1-2 1-2.5L10 16z',
    swap: 'M3 8h17l-5-5m6 13H4l5 5',
    air: 'M2 16l10-9 10 9-10-4zM6 20l6-4 6 4',
    chain: 'M3 12l4-4 4 4-4 4ZM13 12l4-4 4 4-4 4ZM9 12h6',
    rotate: 'M6 7c-3 1-5 2.6-5 4.8C1 15 6 18 12 18s11-3 11-6.2c0-2.2-2-3.8-5-4.8M8 14l4 4-4 4M10 5h4m-2-2v9',
    trophy: 'M7 3h10v6c0 4-3 6-5 6s-5-2-5-6zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v4m-5 2h10m-8 0 1-2h4l1 2',
    check: 'M4 12l5 5L21 5',
    info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 11h2v6m-2 0h4M12 6.5v2',
    time: 'M6 2h12M6 22h12M8 2v4q0 3 4 6-4 3-4 6v4m8 0v-4q0-3-4-6 4-3 4-6V2m-8 16h8M9 7h6',
    left: 'M15 5l-7 7 7 7',
    right: 'M9 5l7 7-7 7',
    mute: 'M3 9h4l6-5v16l-6-5H3zM17 9l5 6m0-6-5 6',
    music:
      'M9 17V5l12-3v12M9 9l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Zm12-3a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z',
    effects: 'M3 10v4m4-9v14M12 2v20m5-15v10m4-7v4',
    voices: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 1 0 14 0v-1m-7 8v4m-4 0h8',
    stop: 'M5 5h14v14H5z',
    play: 'M6 3l14 9L6 21Z',
    sound: 'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 5q7 7 0 14',
    graphics: 'M2 4h20v13H2zM12 17v4m-5 0h10M5 14l4-5 3 3 3-5 4 7',
    mail: 'M2 5h20v14H2zM2 6l10 7 10-7M2 19l7-8m13 8-7-8',
    external: 'M5 19 19 5M6 5h13v13',
    fullscreen: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
    keys: 'M2 5h20v14H2zM5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2M7 15h10',
    close: 'M5 5l14 14M5 19 19 5',
    pause: 'M8 5v14M16 5v14',
    lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
    reset: 'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
    move: 'M12 2v20M2 12h20M8 6l4-4 4 4M6 8l-4 4 4 4m2 2 4 4 4-4m2-10 4 4-4 4',
    look: 'M2 12Q12-3 22 12 12 27 2 12Zm14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 7 7M6 10h8m-4-4v8',
    controller:
      'M7 6h10q3 0 4 5l1 6q0 4-3 2l-4-4H9l-4 4q-3 2-3-2l1-6q1-5 4-5ZM7.5 8.5v5M5 11h5m4.5 1h2m0-2h2',
  },
  /** @type {Record<string,string>} */
  g2 = {
    ink: '#28150d',
    shade: '#683519',
    bronze: '#b26525',
    honey: '#ec9e3d',
    gold: '#ffcb68',
    light: '#ffe39c',
    ivory: '#fff9d9',
  }
/** @param {Record<string,string>} e */
function m2(e) {
  return Object.entries(e)
    .map(([t, M]) => '<path fill="' + g2[t] + '" d="' + M + '"/>')
    .join('')
}
var map = new Map(
  Object.entries({
    ...emblems,
    ...bossEmblems,
  }).map(([e, t]) => [e, m2(t)]),
)
/** @param {string} e */
function skillButtonInfo(e) {
  return map.get(e)
}
/** @param {string} e */
function tierIcon(e) {
  return Object.hasOwn(X, e)
    ? '<svg class="tier-emblem" aria-hidden="true" viewBox="0 0 48 48">' + X[e] + '</svg>'
    : map.has(e)
      ? '<svg class="emblem" aria-hidden="true" viewBox="0 0 48 48">' + skillButtonInfo(e) + '</svg>'
      : '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"><path d="' +
        p2[e] +
        '"/></svg>'
}
/** @type {Record<string,{name:string,path:string}>} */
var j = {
  jump: {
    name: '跳跃 / 二段跳',
    path: 'M7 15 16 5l9 10M16 6v17M6 25q10 5 20 0M9 19v3m14-3v3',
  },
  swap: {
    name: '切换武器',
    path: 'M2 15A14 14 0 0 1 26 6l2.8 4.2m-1-7.3 1 7.3-7-1.5M30 17A14 14 0 0 1 6 26l-2.8-4.2m1 7.3-1-7.3 7 1.5',
  },
}
/**
 * @template {keyof HTMLElementTagNameMap} K
 * @param {K} e
 * @param {string} className
 * @param {HTMLElement} M
 */
function c(e, className, M) {
  let element2 = document.createElement(e)
  return (className && (element2.className = className), M.append(element2), element2)
}
/**
 * @param {HTMLElement} e
 * @param {string} textContent
 */
function a2(e, textContent) {
  e.textContent !== textContent && (e.textContent = textContent)
}
/**
 * @param {HTMLElement} e
 * @param {string} t
 * @param {string} textContent
 * @returns {(fraction: number, maximum: number) => void}
 */
function o2(e, t, textContent) {
  let geometry = c('div', 'deck-meter ' + t, e)
  c('strong', 'deck-name', geometry).textContent = textContent
  let r = c('span', 'deck-number', geometry),
    Z = c('div', 'deck-channel', geometry),
    i = c('i', '', Z)
  ;(geometry.setAttribute('role', 'meter'), geometry.setAttribute('aria-label', textContent))
  let /** @type {number} */ l, /** @type {number} */ g
  return (h, o) => {
    let fraction = clamp(h)
    if (fraction === l && o === g) return
    ;(o !== g && geometry.setAttribute('aria-valuemax', String(o)),
      (g = o),
      (l = fraction),
      (i.style.transform = 'scaleX(' + fraction + ')'))
    let u = fraction * o,
      m = t === 'energy' ? Math.floor(u) : Math.ceil(u - 1e-8)
    ;(geometry.setAttribute('aria-valuenow', String(m)), a2(r, m + ' / ' + o))
  }
}
/** @param {HTMLElement} e */
function k2(e) {
  let t = c('div', 'deck-timing', e)
  ;((t.hidden = !0), c('span', '', t))
  let M = c('div', '', t)
  return (c('i', '', M), c('b', '', M), new N(t))
}
/** @param {string} e */
function createSkillIcon(e) {
  if (!j[e]) return null
  let t = 'http://www.w3.org/2000/svg',
    elementNS = document.createElementNS(t, 'svg'),
    elementNS2 = document.createElementNS(t, 'path')
  return (
    elementNS.setAttribute('viewBox', '0 0 32 32'),
    elementNS.setAttribute('aria-hidden', 'true'),
    elementNS2.setAttribute('d', j[e].path),
    elementNS.append(elementNS2),
    elementNS
  )
}
/**
 * @param {HTMLElement} e
 * @param {boolean} reserve
 * @returns {App.Deck}
 */
function Z2(e, reserve) {
  let group = c('div', 'deck-kit ' + (reserve ? 'reserve' : 'drawn'), e)
  group.setAttribute('role', 'group')
  let n = c('div', 'deck-keys', group)
  return {
    group,
    keys: n,
    reserve,
    slots: [],
  }
}
/**
 * @param {App.DeckButton} e
 * @param {App.DisplaySkill} skill2
 */
function c2(e, skill2) {
  ;((e.skill = skill2), e.describe(D(skill2.weapon) + ' \xB7 ' + skill2.name), paintEmblem(e.art, skill2))
}
/**
 * @param {App.Deck} e
 * @param {App.Weapon} kit
 * @param {App.Weapon | null} M
 * @param {(target:HTMLElement, binding:string, slot:string) => App.DeckButton} n
 * @param {HTMLElement} r
 */
function s2(e, kit, M, n, r) {
  let { group, slots, reserve } = e,
    g = D(kit)
  ;(group.setAttribute('aria-label', (reserve ? 'Secondary weapon' : 'Active weapon') + ' \xB7 ' + g),
    (group.dataset.kit = kit))
  let h = $(kit, M).filter((o) => !reserve || o.reserve)
  for (let [o, ground] of h.entries()) {
    let u = reserve ? _(/** @type {Parameters<typeof _>[0]} */ (ground.binding)) : ground.binding,
      m = u === 'dash' || u === 'roll',
      b = (slots[o] ??= /** @type {App.EquippedButton} */ (n(m ? r : e.keys, u, ground.binding)))
    ;((b.ground = ground), (b.air = ground.airSkill?.iconUrl && airVariant(ground)), c2(b, ground))
  }
}
/**
 * @param {App.EquippedButton} e
 * @param {number} t
 * @param {number} M
 */
function l2(e, t, M) {
  let n = Math.ceil(clamp(t) * 100)
  ;(e.tick !== n &&
    ((e.tick = n),
    (e.dial.style.background = n ? 'conic-gradient(#040812da ' + n + '%, transparent 0)' : '')),
    a2(e.dial, M <= 0.01 ? '' : M >= 3 ? String(Math.ceil(M)) : (Math.ceil(M * 10) / 10).toFixed(1)))
}
var v2 = () => !1
/**
 * @param {App.EquippedButton} e
 * @param {App.Mobility} t
 * @param {number} M
 */
function Q2(e, t, M) {
  if (!e.charges) {
    let meter = c('span', 'deck-charges', e.button)
    ;(meter.setAttribute('aria-hidden', 'true'), (e.meter = meter), (e.charges = [c('i', '', meter), c('i', '', meter)]))
  }
  let n = mobilityCharges(t, M)
  n !== e.count && ((e.count = n), e.button.setAttribute('aria-description', n + ' / 2'))
  let r = 2 - (t.fullAt - M) / t.recharge
  for (let index = 0; index < 2; index++) {
    let /** @type {HTMLElement & {fill?:number}} */ charge = e.charges[index],
      fill = index < n ? 100 : Math.floor(clamp(r - index) * 100)
    charge.fill !== fill && ((charge.fill = fill), charge.style.setProperty('--refill', fill + '%'))
  }
  return n
}
/**
 * @param {HTMLButtonElement} element2
 * @param {string} t
 * @param {NonNullable<App.SkillButtonOptions["press"]>} M
 * @param {NonNullable<App.SkillButtonOptions["release"]>} n
 */
function L2(element2, t, M, n) {
  let set = /** @type {Set<number>} */ (new Set())
  element2.addEventListener('pointerdown', (event) => {
    event.button !== 0 ||
      element2.disabled ||
      (event.preventDefault(),
      element2.setPointerCapture(event.pointerId),
      element2.classList.add('pressed'),
      set.add(event.pointerId),
      M(event.pointerId, t))
  })
  /** @param {PointerEvent} event */
  function Z(event) {
    set.delete(event.pointerId) && (set.size || element2.classList.remove('pressed'), n(event.pointerId))
  }
  for (let i of /** @type {const} */ (['pointerup', 'pointercancel', 'lostpointercapture'])) element2.addEventListener(i, Z)
  element2.addEventListener('click', (event) => {
    event.detail || element2.disabled || (M(t, t), n(t))
  })
}
/**
 * @param {App.Deck} e
 * @param {App.HudFighter} fighter
 * @param {string | null} M
 * @param {(id:string,reserve:boolean) => boolean} n
 */
function r2(e, fighter, M, n) {
  let { slots, reserve } = e,
    i = /** @type {App.Weapon} */ (reserve ? fighter.secondary : fighter.weapon),
    l = fighter.cooldownsFor(i),
    g = fighter.lastUseFor(i),
    h = !1
  for (let slot of slots) {
    let { id: s } = slot.ground
    if (slot.air) {
      let V = (
        s === 'ult'
          ? (fighter.trinity?.aerial ?? fighter.unit.y > 0.15)
          : fighter.attack?.id === s
            ? fighter.attack.aerial
            : fighter.unit.air > fighter.clock
      )
        ? slot.air
        : slot.ground
      slot.skill !== V && c2(slot, V)
    }
    let { button, skill: skill2 } = slot,
      disabled = n(s, reserve)
    button.disabled !== disabled && (button.disabled = disabled)
    let x = !reserve && M === s,
      H = g[s] ?? -1 / 0,
      A = l[s] ?? 0,
      v = x ? 0 : Math.max(0, A - fighter.clock),
      S = s === 'ult',
      O = S ? fighter.energy === 1 || fighter.charging : !reserve && (fighter.attack?.id === s || fighter.clock - H < 0.24),
      link = disabled ? 0 : fighter.linkFor(s, i)
    if (
      ((h ||= link > 1),
      slot.link !== link &&
        ((slot.link = link),
        link > 1
          ? (/** @type {{link?:number|string}} */ (button.dataset).link = /** @type {{link?:number|string}} */ (slot.dial.dataset).link = link)
          : (delete button.dataset.link, delete slot.dial.dataset.link)),
      button.classList.toggle('active', O),
      button.classList.toggle('follow', x),
      isMobilityAction(s) && fighter.unit?.mobility)
    ) {
      let mobility = /** @type {App.Mobility} */ (fighter.unit.mobility),
        V = Q2(slot, mobility, fighter.clock)
      l2(slot, v / (V && mobility.duration ? mobility.duration : mobility.recharge), V ? 0 : v)
      continue
    }
    slot.meter &&
      (slot.meter.remove(), button.removeAttribute('aria-description'), (slot.meter = slot.charges = slot.count = null))
    let P = S && !fighter.charging ? 1 - fighter.energy : v / Math.max(0.01, A - H)
    l2(slot, P, v)
  }
  return h
}
/**
 * @param {HTMLElement} element2
 * @param {import('../../types/index.ts').KeyBindings} t
 * @param {import('../../types/index.ts').SkillButtonOptions} [options]
 */
function renderSkillButtons(element2, t, { press, release, inspect } = {}) {
  element2.replaceChildren()
  let Z = k2(element2),
    i = c('div', 'deck-vitals', element2),
    l = o2(i, 'health', '生命'),
    g = o2(i, 'energy', '能量'),
    geometry = c('div', 'deck-marks', i)
  ;(geometry.setAttribute('role', 'meter'),
    geometry.setAttribute('aria-label', 'Cinder Marks'),
    geometry.setAttribute('aria-valuemax', String(fusionFinisher.maxMarks)))
  let o = Array.from(
      {
        length: fusionFinisher.maxMarks,
      },
      () => c('i', '', geometry),
    ),
    s = Z2(element2, !1),
    u = c('div', 'deck-keys mobility', element2),
    m = Z2(element2, !0),
    /** @type {App.Weapon} */ b,
    /** @type {App.Weapon | null} */ x,
    /** @type {number} */ H,
    /** @type {(() => void)[]} */ A = [],
    /** @type {{family:App.GamepadFamily, layout:App.PadBindings} | null} */ v
  function S() {
    for (let a of A) a()
  }
  /**
   * @param {import('../../types/index.ts').GamepadFamily | null} family
   * @param {import('../../types/index.ts').PadBindings} layout
   */
  function O(family, layout) {
    ;((v = family
      ? {
          family,
          layout,
        }
      : null),
      S())
  }
  /**
   * @param {HTMLElement} a
   * @param {string} skill2
   * @returns {App.DeckButton}
   */
  function k(a, skill2, slot = skill2) {
    let button = c('button', 'deck-slot', a)
    ;((button.type = 'button'), (button.dataset.skill = skill2), (button.dataset.slot = slot))
    let art2 = c('span', 'deck-art', button),
      skillIcon = createSkillIcon(skill2)
    skillIcon && button.append(skillIcon)
    let dial = c('span', 'deck-dial', button),
      element3 = c('kbd', '', button),
      /** @type {string} */ L
    function C() {
      let y = v ? [v.layout.labelFor(skill2, v.family)].filter(Boolean) : skillShortcut(t, skill2)
      ;((element3.textContent = (y[0] ?? '').replace('Mouse ', 'M').replace(' ', '')),
        (element3.hidden = !element3.textContent),
        element3.classList.toggle('compact', element3.textContent.length > 3),
        button.setAttribute('aria-label', y.length ? L + ' (' + y.join(' / ') + ')' : L))
    }
    A.push(C)
    /** @param {string} y */
    function I(y) {
      ;((L = y), C())
    }
    ;(j[skill2] && I(j[skill2].name), press && L2(button, skill2, press, /** @type {NonNullable<typeof release>} */ (release)))
    let /** @type {App.DeckButton} */ E = {
      button,
      art: art2,
      dial,
      describe: I,
    }
    return (inspect?.(button, skill2, () => E.skill ?? null), E)
  }
  let P = k(i, 'swap'),
    button = P.button,
    V = c('span', 'deck-art deck-partner', button),
    button2 = k(u, 'jump').button
  /**
   * @param {import('../../types/index.ts').HudFighter} fighter
   * @param {(action: string, reserve: boolean) => boolean} [p]
   */
  function d2(fighter, p = v2) {
    let { weapon, secondary } = fighter
    ;((b !== weapon || x !== secondary) &&
      ((b = weapon),
      (x = secondary),
      element2.classList.toggle('paired', !!secondary),
      (m.group.hidden = geometry.hidden = button.hidden = !secondary),
      s2(s, weapon, secondary, k, u),
      delete element2.dataset.reserve,
      secondary &&
        (s2(m, secondary, weapon, k, u),
        P.describe(j.swap.name + ' \xB7 ' + D(secondary)),
        paintEmblem(V, /** @type {App.EquippedButton} */ (m.slots.find((slot) => slot.skill.binding === 'attack')).skill))),
      l(fighter.hero.hp, fighter.heroHealth),
      g(fighter.energy, fighter.energyLimit))
    let F = Z.timing(fighter)
    r2(s, fighter, F, p)
    let air = fighter.canAirJump ? 'ready' : fighter.airSpent || fighter.hero.y > 0.06 ? 'spent' : 'ground'
    button2.dataset.air !== air && (button2.dataset.air = air)
    let disabled = p('jump', !1)
    if ((button2.disabled !== disabled && (button2.disabled = disabled), secondary)) {
      let Q = r2(m, fighter, F, p),
        disabled2 = p('swap', !0)
      button.disabled !== disabled2 && (button.disabled = disabled2)
      let C = !disabled2 && fighter.canSwap,
        I = !disabled2 && !!fighter.attack && fighter.attack.id !== 'hurt' && !fighter.charging
      I !== 'chaining' in button.dataset && (I ? (button.dataset.chaining = '') : delete button.dataset.chaining)
      let state = C ? 'ready' : Q ? 'link' : 'locked'
      if (
        (button.dataset.state !== state && ((button.dataset.state = state), button.setAttribute('aria-disabled', String(!C))),
        fighter.marks !== H)
      ) {
        ;((H = fighter.marks), geometry.setAttribute('aria-valuenow', String(H)))
        for (let index = 0; index < o.length; index++) o[index].classList.toggle('lit', index < H)
      }
    }
  }
  return {
    update: d2,
    controllerChanged: O,
    relabel: S,
  }
}
export {
  emblems,
  paintEmblem,
  createSkillIcon,
  renderSkillButtons,
  skillButtonInfo,
  tierIcon,
}
