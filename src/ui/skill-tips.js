// 先把难度对应的位移规则应用到技能，再格式化冷却、完美时机与对战标签。
import {
  loadoutRules,
  pairName,
  loadoutName,
  availablePartners,
} from '../config/pairs.js'
import { bindingLabels } from './icons.js'
import { tierIcon } from './armory.js'
import { f as Be } from '../skills/fusion.js'
import { createLoadout } from '../core/loadout.ts'
import { difficulties, weapons } from '../config/roster.js'
import { a as ht } from '../config/evasion.ts'
import { airVariant } from '../skills/labels.js'
import { isMobilityAction } from '../combat/mobility.ts'

/**
 * @param {readonly import('../../types/index.ts').BookSkill[]} e
 * @param {import('../../types/index.ts').Tier} t
 * @returns {readonly import('../../types/index.ts').BookSkill[]}
 */
function applyEvasion(e, t) {
  let cooldown = ht(t)
  return cooldown
    ? e.map((n) =>
        isMobilityAction(n.id)
          ? {
              ...n,
              cooldown,
              charges: 2,
            }
          : n,
      )
    : e
}

/** @param {number} [e] */
function formatCooldown(e) {
  return /** @type {number} */ (e) > 0 ? e + 's' : null
}

/** @param {import('../../types/index.ts').BookSkill} timing */
function formatPerfectTiming({ perfectStart, perfectEnd, limit }) {
  return perfectStart != null ? perfectStart + '\u2013' + perfectEnd + 's' : formatCooldown(limit)
}

/**
 * @param {import('../../types/index.ts').Weapon} e
 * @param {import('../../types/index.ts').KeyBindings} t
 * @param {import('../../types/index.ts').PadBindings} i
 * @param {import('../../types/index.ts').GamepadFamily | null | undefined} n
 * @param {readonly import('../../types/index.ts').BookSkill[]} [r]
 * @param {boolean} [o]
 * @param {import('../../types/index.ts').BookPreview | null} [l]
 * @returns {import('../../types/index.ts').TipRow[]}
 */
function skillDetails(e, t, i, n, r, o = !1, l) {
  let a = Be(e, l?.id, r, l?.skills),
    s = o ? /** @type {import('../../types/index.ts').DisplaySkill[]} */ (a.map(airVariant).filter(Boolean)) : a,
    c = o ? bindingLabels('jump', t, i, n)[0] + ' \u2192 ' : ''
  return s.map((action) => ({
    action,
    key: c + bindingLabels(action.binding, t, i, n)[0],
    cooldown: formatCooldown(action.cooldown),
    hold: formatPerfectTiming(action),
    description: action.description,
  }))
}

/**
 * @param {HTMLElement} e
 * @param {HTMLButtonElement} geometry
 * @param {(value: import('../../types/index.ts').Equipment) => void} i
 * @param {(id: import('../../types/index.ts').Weapon) => void} n
 * @returns {(weapon: import('../../types/index.ts').Weapon, partner?: import('../../types/index.ts').Weapon | null) => void}
 */
function createSkillButtons(e, geometry, i, n) {
  let /** @type {import('../../types/index.ts').Weapon | undefined} */ r
  /**
   * @param {import('../../types/index.ts').Weapon} l
   * @param {import('../../types/index.ts').Weapon} a
   */
  function o(l, a) {
    let buttonElement = document.createElement('button')
    return (
      (buttonElement.type = 'button'),
      (buttonElement.value = a),
      (buttonElement.innerHTML = tierIcon(a)),
      buttonElement.append(pairName(l, a)),
      (buttonElement.title = weapons[l] + ' + ' + weapons[a]),
      (buttonElement.onclick = () => {
        let c = buttonElement.getAttribute('aria-pressed') === 'true'
        i(/** @type {import('../../types/index.ts').Equipment} */ (createLoadout(c ? [l] : [l, a], l, loadoutRules)))
      }),
      buttonElement
    )
  }
  return (
    (geometry.onclick = () => n(/** @type {import('../../types/index.ts').Weapon} */ (geometry.value))),
    (l, a) => {
      if (l !== r) {
        let s = availablePartners(l).map((c) => o(l, c))
        ;(e.replaceChildren(...s), (e.hidden = !s.length), (r = l))
      }
      for (let childrenItem of e.children) childrenItem.setAttribute('aria-pressed', String(/** @type {HTMLButtonElement} */ (childrenItem).value === a))
      ;((geometry.hidden = !a),
        a && ((geometry.value = a), (geometry.title = 'Open with ' + weapons[a]), geometry.setAttribute('aria-label', geometry.title)))
    }
  )
}

/** @param {{ boss: Pick<import('../../types/index.ts').BossCard, "id" | "name">, tier: import('../../types/index.ts').Tier, weapon?: import('../../types/index.ts').Weapon, loadout?: import('../../types/index.ts').Equipment | null }} match */
function matchLabel({ boss, tier, weapon, loadout }) {
  let r = [
      [boss.id, boss.name],
      [tier, difficulties[tier]],
    ],
    o = loadout?.opener ?? weapon
  return (
    o && r.push([o, loadout ? loadoutName(loadout) : weapons[o]]),
    r.map(([l, a]) => '<span>' + tierIcon(l) + a + '</span>').join('')
  )
}

export { skillDetails, matchLabel, applyEvasion, createSkillButtons }
