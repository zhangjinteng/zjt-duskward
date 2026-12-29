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
import { a as ht } from '../config/evasion.js'
import { airVariant } from '../skills/labels.js'
import { isMobilityAction } from '../combat/mobility.ts'

function applyEvasion(e, t) {
  let i = ht(t)
  return i
    ? e.map((n) =>
        isMobilityAction(n.id)
          ? {
              ...n,
              cooldown: i,
              charges: 2,
            }
          : n,
      )
    : e
}

function formatCooldown(e) {
  return e > 0 ? e + 's' : null
}

function formatPerfectTiming({ perfectStart: e, perfectEnd: t, limit: i }) {
  return e != null ? e + '\u2013' + t + 's' : formatCooldown(i)
}

function skillDetails(e, t, i, n, r, o = !1, l) {
  let a = Be(e, l?.id, r, l?.skills),
    s = o ? a.map(airVariant).filter(Boolean) : a,
    c = o ? bindingLabels('jump', t, i, n)[0] + ' \u2192 ' : ''
  return s.map((u) => ({
    action: u,
    key: c + bindingLabels(u.binding, t, i, n)[0],
    cooldown: formatCooldown(u.cooldown),
    hold: formatPerfectTiming(u),
    description: u.description,
  }))
}

function createSkillButtons(e, t, i, n) {
  let r
  function o(l, a) {
    let s = document.createElement('button')
    return (
      (s.type = 'button'),
      (s.value = a),
      (s.innerHTML = tierIcon(a)),
      s.append(pairName(l, a)),
      (s.title = weapons[l] + ' + ' + weapons[a]),
      (s.onclick = () => {
        let c = s.getAttribute('aria-pressed') === 'true'
        i(createLoadout(c ? [l] : [l, a], l, loadoutRules))
      }),
      s
    )
  }
  return (
    (t.onclick = () => n(t.value)),
    (l, a) => {
      if (l !== r) {
        let s = availablePartners(l).map((c) => o(l, c))
        ;(e.replaceChildren(...s), (e.hidden = !s.length), (r = l))
      }
      for (let s of e.children) s.setAttribute('aria-pressed', String(s.value === a))
      ;((t.hidden = !a),
        a && ((t.value = a), (t.title = 'Open with ' + weapons[a]), t.setAttribute('aria-label', t.title)))
    }
  )
}

function matchLabel({ boss: e, tier: t, weapon: i, loadout: n }) {
  let r = [
      [e.id, e.name],
      [t, difficulties[t]],
    ],
    o = n?.opener ?? i
  return (
    o && r.push([o, n ? loadoutName(n) : weapons[o]]),
    r.map(([l, a]) => '<span>' + tierIcon(l) + a + '</span>').join('')
  )
}

export { skillDetails, matchLabel, applyEvasion, createSkillButtons }
