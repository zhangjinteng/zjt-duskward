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
import '../combat/actions.js'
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
import '../animation/idle.js'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.js'
var r = (d) => document.getElementById(d),
  A = (d, F) => d.setAttribute('aria-pressed', String(F))
function createComboEditor(d, F, s) {
  let S = r('comboEditor'),
    f = r('comboChain'),
    p = r('comboLibrary'),
    g = r('comboFinish'),
    L = r('editCombo'),
    k = r('previewAir'),
    u,
    c,
    a,
    b,
    y
  function q(e) {
    let t = c.order.indexOf(e.id)
    return {
      action: e,
      key: y[t],
    }
  }
  function C() {
    let e = document.documentElement.dataset.gamepad
    y = slots.map((n) => bindingLabels(n, d.bindings, d.layout, e)[0])
    let { order: t } = c
    for (let [n, i] of Array.from(f.children).entries()) {
      let l = b.find((m) => m.id === t[n])
      ;(paintEmblem(i.firstElementChild, l),
        (i.lastElementChild.textContent = y[n]),
        i.setAttribute('aria-label', y[n] + ' \xB7 ' + l.name),
        (i.dataset.binding = slots[n]),
        A(i, n === a))
    }
    b.forEach((n, i) => {
      let l = p.children[i],
        m = t.indexOf(n.id)
      ;((l.dataset.equipped = String(m !== -1)),
        (l.lastElementChild.textContent = m !== -1 ? y[m] : ''),
        A(l, m === a))
    })
    let o = b.find((n) => n.id === t[a])
    ;((k.hidden = !o.airSkill),
      o.airSkill && k.setAttribute('aria-label', 'Preview ' + o.airSkill.name),
      (r('comboMove').textContent = o.name),
      (r('comboTiming').textContent = o.cooldown ? 'Cooldown ' + o.cooldown + 's' : ''),
      (r('mainFinish').dataset.binding = c.classic ? '' : 'ult'),
      (r('altFinish').dataset.binding = c.classic ? 'ult' : ''),
      A(r('mainFinish'), !c.classic),
      A(r('altFinish'), c.classic))
  }
  function M(e) {
    let t = document.createElement('button'),
      o = document.createElement('i'),
      n = document.createElement('span'),
      i = document.createElement('b')
    if ((paintEmblem(o, e), (n.textContent = e.name), e.airSkill)) {
      let l = document.createElement('small')
      ;((l.textContent = e.airSkill.name), n.append(l))
    }
    return (
      t.append(o, n, i),
      s.describe(t, () => q(e)),
      (t.onclick = () => {
        ;((c.order = swapSkill(c.order, a, e.id)), C(), s.play(slots[a]))
      }),
      t
    )
  }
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
    ...slots.map((e, t) => {
      let o = document.createElement('button')
      return (
        o.append(document.createElement('i'), document.createElement('b')),
        s.describe(o, () => q(b.find((n) => n.id === c.order[t]))),
        (o.onclick = () => {
          ;((a = t), C(), s.play(e))
        }),
        o
      )
    }),
  ),
    s.describe(k, () => {
      let e = airVariant(b.find((o) => o.id === c.order[a])),
        [t] = bindingLabels('jump', d.bindings, d.layout, document.documentElement.dataset.gamepad)
      return {
        action: e,
        key: t + ' \u2192 ' + y[a],
      }
    }),
    (k.onclick = () => s.play(slots[a], k, !0)),
    (r('previewMove').onclick = (e) => s.play(slots[a], e.currentTarget)),
    (r('resetCombo').onclick = () => {
      ;(s.stop(), (c = resolveBuild(u)), C())
    }),
    (r('cancelCombo').onclick = () => E(!1)),
    (r('applyCombo').onclick = () => E(!0)))
  for (let e of g.querySelectorAll('button'))
    (s.describe(e, () => {
      let t = skillPlan(u, {
          ...c,
          classic: e.id === 'altFinish',
        }),
        o = t.skills.findIndex((l) => l.id === 'ult'),
        n = {
          ...t.skills[o],
          index: o,
          weapon: u,
          binding: 'ult',
        },
        [i] = bindingLabels('ult', d.bindings, d.layout, document.documentElement.dataset.gamepad)
      return {
        action: n,
        key: i,
      }
    }),
      (e.onclick = () => {
        ;((c.classic = e.id === 'altFinish'), C(), s.play('ult', e))
      }))
  function N(e) {
    let { code: t, target: o } = e
    if (t === 'Escape') E(!1)
    else if (t === 'KeyF' && !e.repeat) E(!0)
    else {
      let n = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -2,
        ArrowDown: 2,
      }[t]
      if (!n) return !1
      let i = o.parentNode,
        l = Array.from(i.children).indexOf(o)
      if (i === f && t === 'ArrowDown') p.querySelector('[aria-pressed="true"]').focus()
      else if (i === p && l < 2 && t === 'ArrowUp') f.children[a].focus()
      else if (i === p || i === f) {
        let m = i.children[l + n]
        m
          ? (m.focus(), i === f && m.click())
          : i === p && t === 'ArrowDown' && r(g.hidden ? 'applyCombo' : 'mainFinish').focus()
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
    get draft() {
      return c
    },
    cancel: () => E(!1),
    refresh: C,
    keydown: N,
    open(e, t, o) {
      if (
        ((u = e),
        (a = 0),
        (c = resolveBuild(u, t)),
        (b = choicesFor(u).map((n) => ({
          ...n,
          weapon: u,
        }))),
        (r('comboClass').textContent = weapons[u]),
        (g.hidden = o || !hasClassic(u)),
        !g.hidden)
      ) {
        let [n, i] = finisherNames(u)
        ;((r('mainFinish').textContent = n), (r('altFinish').textContent = i))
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
