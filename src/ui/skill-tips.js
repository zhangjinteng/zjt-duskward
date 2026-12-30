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

function formatCooldown(e) {
  return e > 0 ? e + 's' : null
}

function formatPerfectTiming({ perfectStart, perfectEnd, limit }) {
  return perfectStart != null ? perfectStart + '\u2013' + perfectEnd + 's' : formatCooldown(limit)
}

function skillDetails(e, t, i, n, r, o = !1, l) {
  let a = Be(e, l?.id, r, l?.skills),
    s = o ? a.map(airVariant).filter(Boolean) : a,
    c = o ? bindingLabels('jump', t, i, n)[0] + ' \u2192 ' : ''
  return s.map((action) => ({
    action,
    key: c + bindingLabels(action.binding, t, i, n)[0],
    cooldown: formatCooldown(action.cooldown),
    hold: formatPerfectTiming(action),
    description: action.description,
  }))
}

function createSkillButtons(e, geometry, i, n) {
  let r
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
        i(createLoadout(c ? [l] : [l, a], l, loadoutRules))
      }),
      buttonElement
    )
  }
  return (
    (geometry.onclick = () => n(geometry.value)),
    (l, a) => {
      if (l !== r) {
        let s = availablePartners(l).map((c) => o(l, c))
        ;(e.replaceChildren(...s), (e.hidden = !s.length), (r = l))
      }
      for (let childrenItem of e.children) childrenItem.setAttribute('aria-pressed', String(childrenItem.value === a))
      ;((geometry.hidden = !a),
        a && ((geometry.value = a), (geometry.title = 'Open with ' + weapons[a]), geometry.setAttribute('aria-label', geometry.title)))
    }
  )
}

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
