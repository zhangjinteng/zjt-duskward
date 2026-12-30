// 列表选择驱动技能弹层与连招播放。切换空中变体时同步准备预览图并更新说明。
import { pairName } from '../config/pairs.js'
import { bindingLabels } from './icons.js'
import { paintEmblem, tierIcon } from './armory.js'
import { warmAirPreview } from './skill-art.js'
import { f as Be } from '../skills/fusion.js'
import { weapons } from '../config/roster.js'
import { airVariant } from '../skills/labels.js'
import { skillDetails } from './skill-tips.js'

var ue = (e) => document.getElementById(e)

function classLayout(e) {
  let t = ue('classStage'),
    i = matchMedia('(prefers-reduced-motion: reduce)'),
    n
  return async function (o) {
    let l = t.querySelector('canvas'),
      boundingClientRect = l.getBoundingClientRect()
    if (
      (n?.cancel(), e.toggleAttribute('data-combo', o), i.matches || document.hidden || !boundingClientRect.width || !boundingClientRect.height)
    )
      return
    let boundingClientRect2 = l.getBoundingClientRect()
    if (!boundingClientRect2.width || !boundingClientRect2.height) return
    let c = boundingClientRect.left - boundingClientRect2.left + (boundingClientRect.width - boundingClientRect2.width) / 2,
      u = boundingClientRect.top - boundingClientRect2.top + (boundingClientRect.height - boundingClientRect2.height) / 2,
      f = Math.min(boundingClientRect.width, boundingClientRect.height) / Math.min(boundingClientRect2.width, boundingClientRect2.height),
      transform = `translate(${c}px,${u}px) scale(${f})`
    ;((n = t.animate(
      [
        {
          transform,
        },
        {
          transform: 'none',
        },
      ],
      {
        duration: o ? 440 : 390,
        easing: 'cubic-bezier(.22,.72,.22,1)',
      },
    )),
      await new Promise((oncancel) => {
        n.onfinish = n.oncancel = oncancel
      }))
  }
}

function createComboPlayback(e, onclick) {
  let i = classLayout(ue('armory')),
    n = ['gameBar', 'classPanel', 'comboEditor', 'turntable'].map(ue),
    r = ue('comboPlayback'),
    o = ue('stopCombo'),
    l = ue('comboSteps'),
    a = ue('comboCurrent'),
    s
  o.onclick = onclick
  function c(m) {
    let element = document.createElement('li'),
      element2 = document.createElement('i')
    return (
      paintEmblem(element2, m),
      (element.dataset.binding = m.binding),
      m.hold && (element.dataset.hold = m.hold),
      m.aerial && (element.dataset.aerial = 'true'),
      element.setAttribute('aria-label', m.name),
      element.append(element2, document.createElement('b')),
      element
    )
  }
  function u() {
    let gamepad = document.documentElement.dataset.gamepad
    for (let childrenItem of l.children) {
      let [d] = bindingLabels(childrenItem.dataset.binding, e.bindings, e.layout, gamepad),
        g = childrenItem.dataset.aerial && bindingLabels('jump', e.bindings, e.layout, gamepad)[0],
        hold = childrenItem.dataset.hold
      childrenItem.lastElementChild.textContent = g ? g + ' \u2192 ' + d : hold ? d + ' \xB7 ' + hold + 's' : d
    }
  }
  function f(m, p) {
    s = m
    let { weapon } = p[0],
      g = ue('comboHero')
    g.innerHTML = tierIcon(weapon)
    let v = p.find((F) => F.weapon !== weapon),
      E = v && pairName(weapon, v.weapon)
    ;(g.append(E ? E + ' \xB7 ' + weapons[weapon] : weapons[weapon]), l.replaceChildren(...p.map(c)), u())
    for (let F of n) F.inert = !0
    r.inert = !1
    let P = i(!0)
    return (
      o.focus({
        preventScroll: !0,
      }),
      P
    )
  }
  function h(m, p = 0) {
    for (let childrenItem of l.children)
      childrenItem === l.children[p] && childrenItem.dataset.binding === m
        ? (childrenItem.setAttribute('aria-current', 'step'), (a.textContent = childrenItem.getAttribute('aria-label')))
        : childrenItem.removeAttribute('aria-current')
  }
  function b() {
    if (s) {
      r.inert = !0
      for (let m of n) m.inert = !1
      ;(i(!1),
        s.focus({
          preventScroll: !0,
        }),
        (s = null))
    }
  }
  return {
    enter: f,
    show: h,
    refresh: u,
    leave: b,
    get active() {
      return !!s
    },
  }
}

var pe = (e) => document.getElementById(e)

function createSkillPopover(e) {
  let element = pe('skillPopover'),
    i = element.querySelector('dl'),
    geometry,
    r,
    o
  function l() {
    ;(clearTimeout(o), geometry?.removeAttribute('aria-describedby'), (geometry = r = null), (element.hidden = !0))
  }
  function a(c, u) {
    ;(l(), (geometry = c), (r = u))
    let { action, key } = u(),
      b = e(action)
    ;(geometry.setAttribute('aria-describedby', element.id),
      paintEmblem(element.querySelector('i'), action),
      (element.querySelector('strong').textContent = action.name),
      (element.querySelector('h3').textContent = b.category),
      (element.querySelector('p').textContent = b.description),
      (element.querySelector('b').textContent = key ?? ''),
      i.replaceChildren())
    for (let [textContent, textContent2] of b.facts) {
      let element2 = document.createElement('dt'),
        element3 = document.createElement('dd')
      ;((element2.textContent = textContent), (element3.textContent = textContent2), i.append(element2, element3))
    }
    element.hidden = !1
    let boundingClientRect = c.getBoundingClientRect(),
      p = c.closest('#comboEditor, #classPanel'),
      d = Math.max(8, p.getBoundingClientRect().left - 8),
      g = boundingClientRect.left + (boundingClientRect.width - element.offsetWidth) / 2,
      v = boundingClientRect.top - element.offsetHeight - 12
    ;((element.style.left = Math.max(8, Math.min(Math.max(d, g), innerWidth - element.offsetWidth - 8)) + 'px'),
      (element.style.top =
        Math.max(8, v > 8 ? v : Math.min(innerHeight - element.offsetHeight - 8, boundingClientRect.bottom + 12)) + 'px'))
  }
  function s(c, u) {
    ;((c.onpointerenter = (f) => {
      f.pointerType === 'mouse' && a(c, u)
    }),
      (c.onfocus = () => {
        c.matches(':focus-visible') && a(c, u)
      }),
      (c.onpointerleave = c.onblur =
        () => {
          geometry === c && l()
        }),
      c.addEventListener('click', () => a(c, u)))
  }
  return {
    hide: l,
    describe: s,
    refresh() {
      geometry && (a(geometry, r), (o = setTimeout(l, 3200)))
    },
  }
}

/**
 * @param {import('../../types/index.ts').Settings} e
 * @param {() => import('../../types/index.ts').ClassStage | undefined} t
 * @param {() => import('../../types/index.ts').BookPlan} i
 * @param {(skill: import('../../types/index.ts').BookSkill) => import('../../types/index.ts').SkillDescription} n
 * @param {import('../../types/index.ts').PreviewSequence} r
 * @returns {import('../../types/index.ts').SkillPreview}
 */
function createSkillPreview(e, t, i, n, r) {
  let skillPopover = createSkillPopover(n),
    l = pe('armory'),
    a = pe('stopSkill'),
    comboPlayback = createComboPlayback(e, u),
    c
  function u() {
    ;(skillPopover.hide(), t()?.stop(), comboPlayback.leave(), (a.hidden = !0), (c = void 0))
    for (let h of l.querySelectorAll('[data-playing]')) delete h.dataset.playing
  }
  function f(h, b, aerial = !1) {
    let p = t()
    if (!p) return
    let d = !h && b === pe('watchCombo'),
      { selected, partner, steps } = r(d, h, i()),
      P = Be(selected.id, partner?.id, selected.skills).map((M) => (aerial && M.binding === h ? airVariant(M) : M)),
      F = steps ? steps.map((step) => step.binding) : h ? [h] : ['arc', 'sky', 'lastLight', 'undertow', 'ult']
    ;(b ? skillPopover.hide() : skillPopover.refresh(), e.stopPreview(), p.stop())
    let x = b && comboPlayback.enter(b, steps ?? F.map((M) => P.find((W) => W.binding === M)))
    function T(M, W) {
      for (let C of l.querySelectorAll('[data-playing]')) delete C.dataset.playing
      if (((c = M), (a.hidden = !M || comboPlayback.active), !M)) return comboPlayback.leave()
      if (comboPlayback.active) return comboPlayback.show(M, W)
      let k = P.find((C) => C.binding === M)
      pe('playingName').textContent = k.name
      for (let C of l.querySelectorAll('[data-binding="' + M + '"]')) C.dataset.playing = 'true'
    }
    ;(T(F[0]),
      p.play(selected, F, e.skillAudio, T, x, {
        aerial,
        partner,
      }))
  }
  return (
    (a.onclick = u),
    (pe('watchCombo').onclick = pe('playCombo').onclick = (event) => f(null, event.currentTarget)),
    window.addEventListener('resize', skillPopover.hide),
    l.addEventListener('scroll', skillPopover.hide, !0),
    l.addEventListener('pointerdown', (event) => {
      event.target.closest('[aria-describedby=skillPopover]') || skillPopover.hide()
    }),
    {
      describe: skillPopover.describe,
      play: f,
      stop: u,
      refresh: comboPlayback.refresh,
      get active() {
        return !!c
      },
      get full() {
        return comboPlayback.active
      },
    }
  )
}

var Ge = (e) => document.getElementById(e)

/**
 * @param {import('../../types/index.ts').Settings} e
 * @param {import('../../types/index.ts').ComboPreview} t
 * @returns {(weapon: import('../../types/index.ts').Weapon, skills: readonly import('../../types/index.ts').BookSkill[], partner?: import('../../types/index.ts').BookPreview | null) => void}
 */
function createSkillList(e, t) {
  let i = Ge('classSkills'),
    geometry = Ge('groundSkills'),
    geometry2 = Ge('airSkills'),
    o = [],
    l,
    a,
    s = !1
  function c(m, p) {
    let d = Ge(m)
    ;((d.hidden = !p), (d.textContent = p ?? ''))
  }
  function u(m) {
    let { action, cooldown, hold } = o[m]
    for (let [v, geometry3] of Array.from(i.children).entries())
      ((geometry3.tabIndex = v === m ? 0 : -1), geometry3.setAttribute('aria-pressed', String(v === m)))
    ;(c('skillName', action.name),
      c('skillRole', s ? o[m].key : action.role),
      c('skillHold', hold && 'Hold ' + hold),
      c('skillCooldown', action.charges ? action.charges + ' \xD7 ' + cooldown : cooldown && 'Cooldown ' + cooldown))
  }
  function f() {
    i.replaceChildren(
      ...o.map(({ action }, index) => {
        let buttonElement = document.createElement('button'),
          g = s && o.some((fighter, index2) => index2 !== index && fighter.action.name === action.name)
        buttonElement.setAttribute('aria-label', g ? action.name + ' \xB7 ' + action.role : action.name)
        let element = document.createElement('i')
        if ((paintEmblem(element, action), buttonElement.append(element), s)) {
          let spanElement = document.createElement('span')
          ;((spanElement.textContent = action.name), buttonElement.append(spanElement))
        }
        return (
          buttonElement.append(document.createElement('kbd')),
          t.describe(buttonElement, () => o[index]),
          (buttonElement.onclick = () => {
            ;(u(index), t.play(action.binding, buttonElement, s))
          }),
          buttonElement
        )
      }),
    )
  }
  i.onkeydown = (event) => {
    let p = {
      ArrowLeft: -1,
      ArrowRight: 1,
    }[event.code]
    if (!p || event.ctrlKey || event.metaKey || event.altKey) return
    event.preventDefault()
    let g = (Array.from(i.children).indexOf(event.target) + p + o.length) % o.length
    ;(u(g),
      i.children[g].focus({
        preventScroll: !0,
      }))
  }
  function h(m) {
    !a || s === m || (t.stop(), (s = m), b(...a))
  }
  ;((geometry.onclick = () => h(!1)), (geometry2.onclick = () => h(!0)))
  function b(m, p, d) {
    a = [m, p, d]
    let g = (P) => skillDetails(m, e.bindings, e.layout, document.documentElement.dataset.gamepad, p, P, d),
      v = g(!0)
    ;((geometry2.disabled = !v.length),
      (s = s && !geometry2.disabled),
      geometry.setAttribute('aria-pressed', String(!s)),
      geometry2.setAttribute('aria-pressed', String(s)),
      i.toggleAttribute('data-aerial', s),
      (o = s ? v : g(!1)))
    let E =
      m +
      '/' +
      d?.id +
      '/' +
      s +
      '/' +
      o.map(({ action }) => action.id + (action.classic ? '-classic' : '') + (action.charges ? '-charges' : '')).join('/')
    if (E !== l) {
      l = E
      f()
      u(0)
      if (!s) warmAirPreview(v)
    }
    o.forEach(({ action, key }, index) => {
      let geometry3 = i.children[index],
        lastElementChild = geometry3.lastElementChild
      ;((lastElementChild.textContent = key),
        lastElementChild.classList.toggle('long', key.length > 5),
        geometry3.setAttribute('aria-description', key),
        (geometry3.dataset.binding = action.binding),
        s && geometry3.tabIndex === 0 && c('skillRole', key))
    })
  }
  return b
}

export { createSkillPreview, createSkillList }
