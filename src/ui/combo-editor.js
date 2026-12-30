// 编辑期间维护独立草稿。更换槽位后重新计算候选技能与终结技，取消时丢弃本次修改。
/** @import * as App from '../../types/index.ts' */
import {
  slots,
  choicesFor,
  hasClassic,
  finisherNames,
  resolveBuild,
  swapSkill,
  skillPlan,
} from '../skills/configure.js'
import '../combat/combos.js'
import { bindingLabels } from './icons.js'
import { paintEmblem } from './armory.js'
import './skill-description.js'
import '../skills/fusion.js'
import '../animation/locomotion.js'
import '../skills/projectiles.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.ts'
import { weapons } from '../config/roster.js'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import '../effects/skills.js'
import '../skills/weapon-motions.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../config/clip-names.js'
import { airVariant } from '../skills/labels.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
var r = /** @template {import('../../types/platform.ts').ShellId} K @param {K} d */
  (d) => document.getElementById(d),
  A = /** @param {Element} geometry @param {boolean} F */ (geometry, F) => geometry.setAttribute('aria-pressed', String(F))
/**
 * @param {Pick<import('../../types/index.ts').Settings, "bindings" | "layout">} d
 * @param {(draft: import('../../types/index.ts').BuildOrder | null) => void} F
 * @param {import('../../types/index.ts').ComboPreview} s
 */
function createComboEditor(d, F, s) {
  let S = r('comboEditor'),
    f = /** @type {App.ComboList} */ (r('comboChain')),
    p = /** @type {App.ComboList} */ (r('comboLibrary')),
    g = r('comboFinish'),
    L = r('editCombo'),
    geometry = r('previewAir'),
    /** @type {App.Weapon} */ weapon,
    /** @type {App.BuildOrder} */ c,
    /** @type {0 | 1 | 2 | 3} */ a,
    /** @type {App.PreviewSkill[]} */ b,
    /** @type {string[]} */ y
  /** @param {App.PreviewSkill} action */
  function q(action) {
    let t = c.order.indexOf(action.id)
    return {
      action,
      key: y[t],
    }
  }
  function C() {
    let gamepad = document.documentElement.dataset.gamepad
    y = /** @type {readonly App.Binding[]} */ (slots).map((slot) => bindingLabels(slot, d.bindings, d.layout, gamepad)[0])
    let { order } = c
    for (let [n, geometry2] of Array.from(f.children).entries()) {
      let l = /** @type {App.PreviewSkill} */ (b.find((m) => m.id === order[n]))
      ;(paintEmblem(geometry2.firstElementChild, l),
        (geometry2.lastElementChild.textContent = y[n]),
        geometry2.setAttribute('aria-label', y[n] + ' \xB7 ' + l.name),
        (geometry2.dataset.binding = slots[n]),
        A(geometry2, n === a))
    }
    b.forEach((n, index) => {
      let l = p.children[index],
        m = order.indexOf(n.id)
      ;((l.dataset.equipped = String(m !== -1)),
        (l.lastElementChild.textContent = m !== -1 ? y[m] : ''),
        A(l, m === a))
    })
    let fighter = /** @type {App.PreviewSkill} */ (b.find((n) => n.id === order[a]))
    ;((geometry.hidden = !fighter.airSkill),
      fighter.airSkill && geometry.setAttribute('aria-label', 'Preview ' + fighter.airSkill.name),
      (r('comboMove').textContent = fighter.name),
      (r('comboTiming').textContent = fighter.cooldown ? 'Cooldown ' + fighter.cooldown + 's' : ''),
      (r('mainFinish').dataset.binding = c.classic ? '' : 'ult'),
      (r('altFinish').dataset.binding = c.classic ? 'ult' : ''),
      A(r('mainFinish'), !c.classic),
      A(r('altFinish'), c.classic))
  }
  /** @param {App.PreviewSkill} e */
  function M(e) {
    let buttonElement = document.createElement('button'),
      element = document.createElement('i'),
      spanElement = document.createElement('span'),
      element2 = document.createElement('b')
    if ((paintEmblem(element, e), (spanElement.textContent = e.name), e.airSkill)) {
      let smallElement = document.createElement('small')
      ;((smallElement.textContent = /** @type {string} */ (e.airSkill.name)), spanElement.append(smallElement))
    }
    return (
      buttonElement.append(element, spanElement, element2),
      s.describe(buttonElement, () => q(e)),
      (buttonElement.onclick = () => {
        ;((c.order = swapSkill(c.order, a, e.id)), C(), s.play(/** @type {App.Binding} */ (slots[a])))
      }),
      buttonElement
    )
  }
  /** @param {boolean} e */
  function E(e) {
    ;(s.stop(),
      (S.hidden = !0),
      (r('classPanel').hidden = !1),
      F(e ? c : null),
      L.focus({
        preventScroll: !0,
      }))
  }
  ;(f.replaceChildren(
    .../** @type {readonly App.Binding[]} */ (slots).map((slot, index) => {
      let buttonElement = document.createElement('button')
      return (
        buttonElement.append(document.createElement('i'), document.createElement('b')),
        s.describe(buttonElement, () => q(/** @type {App.PreviewSkill} */ (b.find((n) => n.id === c.order[index])))),
        (buttonElement.onclick = () => {
          ;((a = /** @type {typeof a} */ (index)), C(), s.play(slot))
        }),
        buttonElement
      )
    }),
  ),
    s.describe(geometry, () => {
      let action = /** @type {App.PreviewSkill} */ (airVariant(/** @type {App.PreviewSkill} */ (b.find((o) => o.id === c.order[a])))),
        [t] = bindingLabels('jump', d.bindings, d.layout, document.documentElement.dataset.gamepad)
      return {
        action,
        key: t + ' \u2192 ' + y[a],
      }
    }),
    (geometry.onclick = () => s.play(/** @type {App.Binding} */ (slots[a]), geometry, !0)),
    (r('previewMove').onclick = (event) => s.play(/** @type {App.Binding} */ (slots[a]), /** @type {HTMLButtonElement} */ (event.currentTarget))),
    (r('resetCombo').onclick = () => {
      ;(s.stop(), (c = resolveBuild(weapon)), C())
    }),
    (r('cancelCombo').onclick = () => E(!1)),
    (r('applyCombo').onclick = () => E(!0)))
  for (let e of g.querySelectorAll('button'))
    (s.describe(e, () => {
      let t = skillPlan(weapon, {
          ...c,
          classic: e.id === 'altFinish',
        }),
        o = t.skills.findIndex((skill) => skill.id === 'ult'),
        action = {
          ...t.skills[o],
          index: o,
          weapon,
          binding: /** @type {const} */ ('ult'),
        },
        [i] = bindingLabels('ult', d.bindings, d.layout, document.documentElement.dataset.gamepad)
      return {
        action,
        key: i,
      }
    }),
      (e.onclick = () => {
        ;((c.classic = e.id === 'altFinish'), C(), s.play('ult', e))
      }))
  /** @param {KeyboardEvent} e */
  function N(e) {
    let { code, target } = e
    if (code === 'Escape') E(!1)
    else if (code === 'KeyF' && !e.repeat) E(!0)
    else {
      let n = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -2,
        ArrowDown: 2,
      }[code]
      if (!n) return !1
      let parentNode = /** @type {App.ComboList} */ (/** @type {HTMLElement} */ (target).parentNode),
        l = Array.from(parentNode.children).indexOf(/** @type {App.ComboButton} */ (target))
      if (parentNode === f && code === 'ArrowDown') /** @type {HTMLButtonElement} */ (p.querySelector('[aria-pressed="true"]')).focus()
      else if (parentNode === p && l < 2 && code === 'ArrowUp') f.children[a].focus()
      else if (parentNode === p || parentNode === f) {
        let m = parentNode.children[l + n]
        m
          ? (m.focus(), parentNode === f && m.click())
          : parentNode === p && code === 'ArrowDown' && r(g.hidden ? 'applyCombo' : 'mainFinish').focus()
      } else return !1
    }
    return !0
  }
  return {
    get active() {
      return !S.hidden
    },
    get initial() {
      return f.children[a]
    },
    /** @returns {import('../../types/index.ts').BuildOrder | undefined} */
    get draft() {
      return c
    },
    cancel: () => E(!1),
    refresh: C,
    keydown: N,
    /**
     * @param {import('../../types/index.ts').Weapon} e
     * @param {unknown} t
     * @param {boolean} o
     */
    open(e, t, o) {
      if (
        ((weapon = e),
        (a = 0),
        (c = resolveBuild(weapon, t)),
        (b = choicesFor(weapon).map((n) => ({
          ...n,
          weapon,
        }))),
        (r('comboClass').textContent = weapons[weapon]),
        (g.hidden = o || !hasClassic(weapon)),
        !g.hidden)
      ) {
        let [textContent, textContent2] = finisherNames(weapon)
        ;((r('mainFinish').textContent = textContent), (r('altFinish').textContent = /** @type {string} */ (textContent2)))
      }
      ;(p.replaceChildren(...b.map(M)),
        (p.scrollTop = 0),
        (r('classPanel').hidden = !0),
        (S.hidden = !1),
        C(),
        f.firstElementChild.focus({
          preventScroll: !0,
        }))
    },
  }
}
export { createComboEditor }
