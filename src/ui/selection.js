import { canChallengeMorrow, clearFightParams, createFight } from '../core/progress.ts'
import { loadoutName } from '../config/pairs.js'
import { tierIcon } from './armory.js'
import { bosses, difficulties, padTime, formatTime } from '../config/roster.js'
import { classImage, createPanorama, bindSwipe } from './encounter-card.js'
import { bindMenuGamepad } from '../input/menu-gamepad.js'

var B = (e) => document.getElementById(e),
  wrapIndex = (e, t) => (e + t) % t

function createChoices(e, t, i, n) {
  let r = B(e),
    o = t.map(([l, a], s) => {
      let c = document.createElement('button')
      return ((c.value = l), (c.innerHTML = i(l, a, s)), (c.onclick = () => n(l, s)), r.append(c), c)
    })
  return (l) => (
    o.forEach((a, s) => a.setAttribute('aria-pressed', String(t[s][0] === l))),
    o[t.findIndex(([a]) => a === l)]
  )
}

function addSparks() {
  for (let e = 0; e < 27; e++) {
    let t = document.createElement('i')
    ;((t.style.left = 30 + ((e * 29) % 70) + '%'),
      (t.style.animationDelay = -e * 0.77 + 's'),
      (t.style.animationDuration = 4 + ((e * 17) % 7) + 's'),
      B('sparks').append(t))
  }
}

function showSelection({
  choice: e,
  records: t,
  settings: i,
  platform: n,
  armory: r,
  launch: o,
  music: l,
  predict: a,
}) {
  let s = B('changeClass'),
    c = B('selection'),
    u = Object.keys(difficulties),
    f = bosses.indexOf(e.boss),
    h = f,
    b = createChoices(
      'tiers',
      Object.entries(difficulties),
      (S, L) => tierIcon(S) + '<span>' + L + '</span>',
      F,
    ),
    m = createChoices(
      'cards',
      bosses.map((S) => [S.id, S]),
      classImage,
      (S, L) => x(L),
    ),
    p = createPanorama(B('panorama')),
    d = B('brief'),
    g = B('cards'),
    v = () =>
      g.children[f].scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
      })
  function E(S) {
    ;(d.setAttribute('aria-expanded', String(S)),
      (B('tactics').hidden = !S && !d.hidden),
      (B('quote').hidden = S))
  }
  ;((d.onclick = () => E(B('tactics').hidden)), bindSwipe(c, (S) => x(f + S)))
  function P(S) {
    return e.boss.id !== 'morrow' || canChallengeMorrow(t, S)
  }
  function F(S) {
    if (!P(S)) return
    ;((e.tier = S),
      a?.({
        ...e,
        loadout: t.choice?.loadout,
      }),
      b(S),
      (c.dataset.tier = S))
    let L = t.best(e)
    B('best').textContent = formatTime(L?.time) + (L?.flawless ? ' \u2727' : '')
  }
  function x(S) {
    f = wrapIndex(S, bosses.length)
    let L = bosses[f]
    ;((e.boss = L),
      p(L),
      (c.dataset.boss = L.id),
      (B('current').textContent = padTime(f + 1)),
      (B('progress').style.transform = 'translateX(' + f * 100 + '%)'),
      (B('crest').innerHTML = tierIcon(L.id)),
      (B('name').textContent = L.title),
      (B('epithet').textContent = L.epithet),
      (B('quote').textContent = L.quote),
      (B('copy').textContent = L.copy),
      (B('phases').hidden = !L.phases),
      (B('phases').textContent = L.phases ? L.phases + ' 个阶段' : ''),
      B('threats').replaceChildren(
        ...(L.threats ?? []).map((J) => {
          let fe = document.createElement('span')
          return ((fe.textContent = J), fe)
        }),
      ),
      (d.hidden = !L.load),
      E(!1),
      (B('threats').hidden = !L.threats),
      (B('playable').hidden = !L.load),
      (B('locked').hidden = !!L.load))
    let z = m(L.id)
    if (
      (g.contains(document.activeElement) &&
        z.focus({
          preventScroll: !0,
        }),
      v(),
      !L.load)
    )
      return a?.({
        ...e,
      })
    h = f
    for (let J of B('tiers').children)
      ((J.disabled = !P(J.value)),
        (J.title = J.disabled ? 'Pass ' + difficulties[J.value === 'hard' ? 'easy' : 'hard'] : ''))
    F(P(e.tier) ? e.tier : u.filter(P).at(-1))
  }
  function T() {
    let S = t.choice?.loadout?.opener
    ;((s.hidden = !S),
      S &&
        ((B('classIcon').innerHTML = tierIcon(S)),
        (B('equippedClass').textContent = loadoutName(t.choice.loadout))))
  }
  function M(S) {
    if (!e.boss.load || c.hidden) return
    let L = createFight(e, t.choice?.loadout, t)
    if (!L || e.weapon !== L.weapon) return I()
    ;(window.removeEventListener('keydown', G),
      window.removeEventListener('resize', v),
      j(),
      t.rememberFight(L),
      o(L, S))
  }
  function W() {
    let S = t.choice?.loadout
    if (!S) return
    e.weapon = S.opener
    let L = clearFightParams(location.href)
    ;(L.href !== location.href && history.replaceState(history.state, '', L), T())
  }
  function k(S) {
    ;(t.equip(
      {
        boss: bosses[h],
        tier: e.tier,
      },
      S,
    ),
      W())
  }
  function C(S) {
    ;(S ? k(S) : W(),
      a?.({
        ...e,
        loadout: t.choice?.loadout,
      }),
      l.select('encounters'))
  }
  function I() {
    ;(l.select('classes'),
      r.open(e, t.choice?.loadout, {
        predict: (loadout) => a?.({ ...e, weapon: loadout.opener, loadout }),
        equip: C,
        cancel: () => C(),
        fight: e.boss.load
          ? (S, L, z) => {
              ;(k(S), M(z))
            }
          : null,
      }))
  }
  ;((s.onclick = I),
    (B('challenge').onclick = () => M()),
    (B('prev').onclick = () => x(f - 1)),
    (B('next').onclick = () => x(f + 1)))
  function G(S) {
    if (r.active || i.active || S.defaultPrevented || S.repeat || S.ctrlKey || S.metaKey || S.altKey) return
    let L = {
        KeyA: -1,
        ArrowLeft: -1,
        KeyD: 1,
        ArrowRight: 1,
      }[S.code],
      z = {
        KeyQ: -1,
        KeyE: 1,
      }[S.code]
    if (L) x(f + L)
    else if (S.code === 'Escape' && !e.boss.load) x(h)
    else if (S.code === 'Escape' && d.getAttribute('aria-expanded') === 'true') E(!1)
    else if (S.code === '主页键') x(0)
    else if (S.code === '结束键') x(bosses.length - 1)
    else if (i.bindings.actionFor(S.code) === 'audio') n.toggle()
    else if (e.boss.load) {
      if (z) {
        let J = u.filter(P)
        F(J[wrapIndex(J.indexOf(e.tier) + z, J.length)])
      } else if (S.code === 'KeyF' || (S.code === 'Enter' && S.target === document.body))
        B('challenge').click()
      else return
    } else return
    S.preventDefault()
  }
  ;(window.addEventListener('keydown', G), window.addEventListener('resize', v))
  let j = bindMenuGamepad(c, B('challenge'), i, n)
  ;(l.select('encounters'),
    (B('count').textContent = padTime(bosses.length)),
    (B('progress').style.width = 100 / bosses.length + '%'),
    T(),
    addSparks(),
    x(f))
  let X = new URL(location.href)
  X.searchParams.get('classes') === '1' &&
    (X.searchParams.delete('classes'), history.replaceState(history.state, '', X), I())
}

export { showSelection }
