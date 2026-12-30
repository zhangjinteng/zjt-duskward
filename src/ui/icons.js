// 按当前绑定生成图标与按键说明。切换武器或副手时同步更新操作指引中的对应节点。
/** @import * as App from '../../types/index.ts' */
import { paintEmblem, createSkillIcon, tierIcon } from './armory.js'
import { skillShortcut } from './skill-description.js'
import { a as h, b as u, f as d } from '../skills/fusion.js'
/** @type {Record<string, string>} */
var g = {
    swap: 'swap',
    move: 'move',
    menu: 'pause',
    audio: 'sound',
    restart: 'reset',
  },
  /** @type {Record<string, string>} */
  C = {
    forward: 'M12 21V3m-7 7 7-7 7 7',
    back: 'M12 3v18m-7-7 7 7 7-7',
    left: 'M21 12H3m7-7-7 7 7 7',
    right: 'M3 12h18m-7-7 7 7-7 7',
    orbit: 'M4 9a9 9 0 1 1 0 6M3 4v6h6m3-1 3 3-3 3-3-3z',
    lock: 'M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0ZM12 2v5m0 10v5M2 12h5m10 0h5m-10 0h.1',
    attack: 'M7 14 17 4l4-1-1 4-10 10m-6-6 9 9m-5-4-5 5',
    arc: 'M3 18Q6 5 21 3 10 8 9 20zM15 18l5-6',
    sky: 'M12 2l4 7-4 6-4-6zM12 15v7M5 11v7m14-7v7',
    guard: 'M12 2q4 3 8 3v6q0 6-8 11-8-5-8-11V5q4 0 8-3Zm0 5v10m-4-7h8',
    dash: 'm5 5 7 7-7 7m9-14 7 7-7 7M2 12h4',
    roll: 'M20 14a8 8 0 1 0-8 7h9M8 12a4 4 0 1 1 4 4H3',
    ult: 'm12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM4 4l2 2m12 0 2-2M4 20l2-2m12 0 2 2',
    lastLight: 'M2 16h20M6 16a6 6 0 0 1 12 0M12 2v4M4 6l2 2m12 0 2-2M8 20h8',
    undertow: 'M2 16q4 4 10-6 6-9 10-2-6-2-5 4 1 5 5 4M3 20q3 2 7 0t7 0q2 1 4 0',
    jump: 'M6 10l6-7 6 7m-6-7v14M4 16v3q8 4 16 0v-3',
  }
/** @param {string} e */
function icon(e) {
  let t = C[e.replace(/^other_/, '')]
  if (!t && !g[e]) return null
  let templateElement = document.createElement('template')
  return (
    (templateElement.innerHTML = t
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${t}"/></svg>`
      : tierIcon(g[e])),
    templateElement.content.firstElementChild
  )
}
/** @param {App.GuideAction} e */
function E(e) {
  if (e.weapon) {
    let element = document.createElement('i')
    return (paintEmblem(element, e), element)
  }
  return icon(e.binding) ?? createSkillIcon(e.binding)
}
/**
 * @param {string} e
 * @param {import('../../types/index.ts').KeyBindings} t
 * @param {import('../../types/index.ts').PadBindings} o
 * @param {import('../../types/index.ts').GamepadFamily | null} [c]
 * @returns {string[]}
 */
function bindingLabels(e, t, o, c) {
  if (c) return e === 'move' ? ['左摇杆'] : [o.labelFor(e === 'lock' ? 'orbit' : e, c) || '\u2014']
  let r = /** @param {string} i */ (i) => skillShortcut(t, i)[0] ?? '\u2014'
  return e === 'move' ? ['forward', 'left', 'back', 'right'].map(r) : [r(e)]
}
/**
 * @param {App.Weapon} e
 * @param {App.Weapon | null} t
 * @returns {App.GuideEntry[]}
 */
function j(e, t) {
  let o = {
      name: '移动',
      binding: 'move',
    },
    c = {
      name: '锁定目标',
      binding: 'lock',
    },
    r = {
      name: 'Jump',
      binding: 'jump',
    },
    i = d(e, t)
  if (!t) return [o, c, r, ...i]
  let s = d(t, e).filter((n) => n.reserve),
    m = /** @type {App.DisplaySkill} */ (i.find((n) => n.binding === 'dash')),
    a = /** @type {App.DisplaySkill} */ (i.find((n) => n.binding === 'roll'))
  return [
    {
      heading:  /** @type {`Active · ${string}`} */ ('Active \xB7 ' + u(e)),
    },
    o,
    r,
    m,
    ...i.filter((n) => n.reserve),
    {
      heading:  /** @type {`Reserve · ${string}`} */ ('Reserve \xB7 ' + u(t)),
    },
    c,
    {
      name: '切换武器',
      binding: 'swap',
    },
    a,
    ...s.map((n) => ({
      ...n,
      reserveBinding: h(/** @type {Parameters<typeof h>[0]} */ (n.binding)),
    })),
  ]
}
/**
 * @param {HTMLElement} e
 * @param {App.Weapon} t
 * @param {App.Weapon | null} o
 */
function y(e, t, o) {
  ;(e.classList.toggle('paired', !!o), e.replaceChildren())
  let c = []
  for (let r of j(t, o)) {
    if (r.heading) {
      let element = document.createElement('h4')
      ;((element.textContent = r.heading), e.append(element))
      continue
    }
    let divElement = document.createElement('div'),
      spanElement = document.createElement('span'),
      divElement2 = document.createElement('div'),
      geometry = /** @type {Element} */ (E(r))
    ;(geometry.setAttribute('aria-hidden', 'true'),
      (spanElement.textContent = r.name),
      divElement.append(geometry, spanElement, divElement2),
      e.append(divElement),
      c.push({
        keys: divElement2,
        binding: r.reserveBinding ?? r.binding,
      }))
  }
  return c
}
/**
 * @param {HTMLElement} e
 * @param {import('../../types/index.ts').KeyBindings} t
 * @param {import('../../types/index.ts').PadBindings} o
 * @returns {(family: import('../../types/index.ts').GamepadFamily | null | undefined, visible: boolean, fighter: Pick<import('../../types/index.ts').HudFighter, "weapon" | "secondary">) => void}
 */
function updateGuide(e, t, o) {
  let c = /** @type {HTMLElement} */ (document.querySelector('#resume kbd')),
    r = /** @type {HTMLElement} */ (document.querySelector('#retry kbd')),
    /** @type {App.Weapon} */ i,
    /** @type {ReturnType<typeof y>} */ s
  return (m, a, { weapon, secondary }) => {
    if (((r.textContent = m ? '' : (skillShortcut(t, 'restart')[0] ?? '')), !!a)) {
      ;(i !== weapon && ((s = y(e, weapon, secondary)), (i = weapon)), (c.textContent = m ? o.labelFor('menu', m) : 'Esc'))
      for (let { keys, binding } of s)
        keys.replaceChildren(
          ...bindingLabels(binding, t, o, m).map((textContent) => {
            let kbdElement = document.createElement('kbd')
            return ((kbdElement.textContent = textContent), kbdElement)
          }),
        )
    }
  }
}
export { icon, bindingLabels, updateGuide }
