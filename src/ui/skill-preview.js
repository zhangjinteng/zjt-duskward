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
      a = l.getBoundingClientRect()
    if (
      (n?.cancel(), e.toggleAttribute('data-combo', o), i.matches || document.hidden || !a.width || !a.height)
    )
      return
    let s = l.getBoundingClientRect()
    if (!s.width || !s.height) return
    let c = a.left - s.left + (a.width - s.width) / 2,
      u = a.top - s.top + (a.height - s.height) / 2,
      f = Math.min(a.width, a.height) / Math.min(s.width, s.height),
      h = `translate(${c}px,${u}px) scale(${f})`
    ;((n = t.animate(
      [
        {
          transform: h,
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
      await new Promise((b) => {
        n.onfinish = n.oncancel = b
      }))
  }
}

function createComboPlayback(e, t) {
  let i = classLayout(ue('armory')),
    n = ['gameBar', 'classPanel', 'comboEditor', 'turntable'].map(ue),
    r = ue('comboPlayback'),
    o = ue('stopCombo'),
    l = ue('comboSteps'),
    a = ue('comboCurrent'),
    s
  o.onclick = t
  function c(m) {
    let p = document.createElement('li'),
      d = document.createElement('i')
    return (
      paintEmblem(d, m),
      (p.dataset.binding = m.binding),
      m.hold && (p.dataset.hold = m.hold),
      m.aerial && (p.dataset.aerial = 'true'),
      p.setAttribute('aria-label', m.name),
      p.append(d, document.createElement('b')),
      p
    )
  }
  function u() {
    let m = document.documentElement.dataset.gamepad
    for (let p of l.children) {
      let [d] = bindingLabels(p.dataset.binding, e.bindings, e.layout, m),
        g = p.dataset.aerial && bindingLabels('jump', e.bindings, e.layout, m)[0],
        v = p.dataset.hold
      p.lastElementChild.textContent = g ? g + ' \u2192 ' + d : v ? d + ' \xB7 ' + v + 's' : d
    }
  }
  function f(m, p) {
    s = m
    let { weapon: d } = p[0],
      g = ue('comboHero')
    g.innerHTML = tierIcon(d)
    let v = p.find((F) => F.weapon !== d),
      E = v && pairName(d, v.weapon)
    ;(g.append(E ? E + ' \xB7 ' + weapons[d] : weapons[d]), l.replaceChildren(...p.map(c)), u())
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
    for (let d of l.children)
      d === l.children[p] && d.dataset.binding === m
        ? (d.setAttribute('aria-current', 'step'), (a.textContent = d.getAttribute('aria-label')))
        : d.removeAttribute('aria-current')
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
  let t = pe('skillPopover'),
    i = t.querySelector('dl'),
    n,
    r,
    o
  function l() {
    ;(clearTimeout(o), n?.removeAttribute('aria-describedby'), (n = r = null), (t.hidden = !0))
  }
  function a(c, u) {
    ;(l(), (n = c), (r = u))
    let { action: f, key: h } = u(),
      b = e(f)
    ;(n.setAttribute('aria-describedby', t.id),
      paintEmblem(t.querySelector('i'), f),
      (t.querySelector('strong').textContent = f.name),
      (t.querySelector('h3').textContent = b.category),
      (t.querySelector('p').textContent = b.description),
      (t.querySelector('b').textContent = h ?? ''),
      i.replaceChildren())
    for (let [E, P] of b.facts) {
      let F = document.createElement('dt'),
        x = document.createElement('dd')
      ;((F.textContent = E), (x.textContent = P), i.append(F, x))
    }
    t.hidden = !1
    let m = c.getBoundingClientRect(),
      p = c.closest('#comboEditor, #classPanel'),
      d = Math.max(8, p.getBoundingClientRect().left - 8),
      g = m.left + (m.width - t.offsetWidth) / 2,
      v = m.top - t.offsetHeight - 12
    ;((t.style.left = Math.max(8, Math.min(Math.max(d, g), innerWidth - t.offsetWidth - 8)) + 'px'),
      (t.style.top =
        Math.max(8, v > 8 ? v : Math.min(innerHeight - t.offsetHeight - 8, m.bottom + 12)) + 'px'))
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
          n === c && l()
        }),
      c.addEventListener('click', () => a(c, u)))
  }
  return {
    hide: l,
    describe: s,
    refresh() {
      n && (a(n, r), (o = setTimeout(l, 3200)))
    },
  }
}

function createSkillPreview(e, t, i, n, r) {
  let o = createSkillPopover(n),
    l = pe('armory'),
    a = pe('stopSkill'),
    s = createComboPlayback(e, u),
    c
  function u() {
    ;(o.hide(), t()?.stop(), s.leave(), (a.hidden = !0), (c = void 0))
    for (let h of l.querySelectorAll('[data-playing]')) delete h.dataset.playing
  }
  function f(h, b, m = !1) {
    let p = t()
    if (!p) return
    let d = !h && b === pe('watchCombo'),
      { selected: g, partner: v, steps: E } = r(d, h, i()),
      P = Be(g.id, v?.id, g.skills).map((M) => (m && M.binding === h ? airVariant(M) : M)),
      F = E ? E.map((M) => M.binding) : h ? [h] : ['arc', 'sky', 'lastLight', 'undertow', 'ult']
    ;(b ? o.hide() : o.refresh(), e.stopPreview(), p.stop())
    let x = b && s.enter(b, E ?? F.map((M) => P.find((W) => W.binding === M)))
    function T(M, W) {
      for (let C of l.querySelectorAll('[data-playing]')) delete C.dataset.playing
      if (((c = M), (a.hidden = !M || s.active), !M)) return s.leave()
      if (s.active) return s.show(M, W)
      let k = P.find((C) => C.binding === M)
      pe('playingName').textContent = k.name
      for (let C of l.querySelectorAll('[data-binding="' + M + '"]')) C.dataset.playing = 'true'
    }
    ;(T(F[0]),
      p.play(g, F, e.skillAudio, T, x, {
        aerial: m,
        partner: v,
      }))
  }
  return (
    (a.onclick = u),
    (pe('watchCombo').onclick = pe('playCombo').onclick = (h) => f(null, h.currentTarget)),
    window.addEventListener('resize', o.hide),
    l.addEventListener('scroll', o.hide, !0),
    l.addEventListener('pointerdown', (h) => {
      h.target.closest('[aria-describedby=skillPopover]') || o.hide()
    }),
    {
      describe: o.describe,
      play: f,
      stop: u,
      refresh: s.refresh,
      get active() {
        return !!c
      },
      get full() {
        return s.active
      },
    }
  )
}

var Ge = (e) => document.getElementById(e)

function createSkillList(e, t) {
  let i = Ge('classSkills'),
    n = Ge('groundSkills'),
    r = Ge('airSkills'),
    o = [],
    l,
    a,
    s = !1
  function c(m, p) {
    let d = Ge(m)
    ;((d.hidden = !p), (d.textContent = p ?? ''))
  }
  function u(m) {
    let { action: p, cooldown: d, hold: g } = o[m]
    for (let [v, E] of Array.from(i.children).entries())
      ((E.tabIndex = v === m ? 0 : -1), E.setAttribute('aria-pressed', String(v === m)))
    ;(c('skillName', p.name),
      c('skillRole', s ? o[m].key : p.role),
      c('skillHold', g && 'Hold ' + g),
      c('skillCooldown', p.charges ? p.charges + ' \xD7 ' + d : d && 'Cooldown ' + d))
  }
  function f() {
    i.replaceChildren(
      ...o.map(({ action: m }, p) => {
        let d = document.createElement('button'),
          g = s && o.some((E, P) => P !== p && E.action.name === m.name)
        d.setAttribute('aria-label', g ? m.name + ' \xB7 ' + m.role : m.name)
        let v = document.createElement('i')
        if ((paintEmblem(v, m), d.append(v), s)) {
          let E = document.createElement('span')
          ;((E.textContent = m.name), d.append(E))
        }
        return (
          d.append(document.createElement('kbd')),
          t.describe(d, () => o[p]),
          (d.onclick = () => {
            ;(u(p), t.play(m.binding, d, s))
          }),
          d
        )
      }),
    )
  }
  i.onkeydown = (m) => {
    let p = {
      ArrowLeft: -1,
      ArrowRight: 1,
    }[m.code]
    if (!p || m.ctrlKey || m.metaKey || m.altKey) return
    m.preventDefault()
    let g = (Array.from(i.children).indexOf(m.target) + p + o.length) % o.length
    ;(u(g),
      i.children[g].focus({
        preventScroll: !0,
      }))
  }
  function h(m) {
    !a || s === m || (t.stop(), (s = m), b(...a))
  }
  ;((n.onclick = () => h(!1)), (r.onclick = () => h(!0)))
  function b(m, p, d) {
    a = [m, p, d]
    let g = (P) => skillDetails(m, e.bindings, e.layout, document.documentElement.dataset.gamepad, p, P, d),
      v = g(!0)
    ;((r.disabled = !v.length),
      (s = s && !r.disabled),
      n.setAttribute('aria-pressed', String(!s)),
      r.setAttribute('aria-pressed', String(s)),
      i.toggleAttribute('data-aerial', s),
      (o = s ? v : g(!1)))
    let E =
      m +
      '/' +
      d?.id +
      '/' +
      s +
      '/' +
      o.map(({ action: P }) => P.id + (P.classic ? '-classic' : '') + (P.charges ? '-charges' : '')).join('/')
    if (E !== l) {
      l = E
      f()
      u(0)
      if (!s) warmAirPreview(v)
    }
    o.forEach(({ action: P, key: F }, x) => {
      let T = i.children[x],
        M = T.lastElementChild
      ;((M.textContent = F),
        M.classList.toggle('long', F.length > 5),
        T.setAttribute('aria-description', F),
        (T.dataset.binding = P.binding),
        s && T.tabIndex === 0 && c('skillRole', F))
    })
  }
  return b
}

export { createSkillPreview, createSkillList }
