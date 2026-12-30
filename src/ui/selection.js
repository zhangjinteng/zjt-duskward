// 菜单选项决定首领、难度和武器搭配。键盘与手柄共用选择流程，离开时移除输入绑定。
import { canChallengeMorrow, clearFightParams, createFight } from '../core/progress.ts'
import { loadoutName } from '../config/pairs.js'
import { tierIcon } from './armory.js'
import { bosses, difficulties, padTime, formatTime } from '../config/roster.js'
import { classImage, createPanorama, bindSwipe } from './encounter-card.js'
import { bindMenuGamepad } from '../input/menu-gamepad.js'

var B = /** @template {import('../../types/platform.ts').ShellId} K @param {K} e */
  (e) => document.getElementById(e),
  wrapIndex = /** @param {number} e @param {number} t */ (e, t) => (e + t) % t

/**
 * @template {string} K
 * @template V
 * @param {import('../../types/index.ts').ShellId} e
 * @param {[K, V][]} t
 * @param {(value: K, description: V, index: number) => string} i
 * @param {(value: K, index: number) => void} n
 * @returns {(value: K) => HTMLButtonElement}
 */
function createChoices(e, t, i, n) {
  let r = B(e),
    o = t.map(([l, a], index) => {
      let buttonElement = document.createElement('button')
      return ((buttonElement.value = l), (buttonElement.innerHTML = i(l, a, index)), (buttonElement.onclick = () => n(l, index)), r.append(buttonElement), buttonElement)
    })
  return (l) => (
    o.forEach((geometry, index) => geometry.setAttribute('aria-pressed', String(t[index][0] === l))),
    o[t.findIndex(([a]) => a === l)]
  )
}

function addSparks() {
  for (let index = 0; index < 27; index++) {
    let element = document.createElement('i')
    ;((element.style.left = 30 + ((index * 29) % 70) + '%'),
      (element.style.animationDelay = -index * 0.77 + 's'),
      (element.style.animationDuration = 4 + ((index * 17) % 7) + 's'),
      B('sparks').append(element))
  }
}

/** @param {import('../../types/index.ts').SelectionMenu} options */
function showSelection({
  choice,
  records,
  settings,
  platform,
  armory,
  launch,
  music,
  predict,
}) {
  let s = B('changeClass'),
    c = B('selection'),
    u = /** @type {import('../../types/index.ts').Tier[]} */ (Object.keys(difficulties)),
    f = bosses.indexOf(choice.boss),
    h = f,
    choices = createChoices(
      'tiers',
      /** @type {[import('../../types/index.ts').Tier, string][]} */ (Object.entries(difficulties)),
      (S, L) => tierIcon(S) + '<span>' + L + '</span>',
      F,
    ),
    choices2 = createChoices(
      'cards',
      bosses.map((bosse) => [bosse.id, bosse]),
      classImage,
      (S, L) => x(L),
    ),
    panorama = createPanorama(B('panorama')),
    geometry = B('brief'),
    g = B('cards'),
    v = () =>
      g.children[f].scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
      })
  /** @param {boolean} hidden */
  function E(hidden) {
    ;(geometry.setAttribute('aria-expanded', String(hidden)),
      (B('tactics').hidden = !hidden && !geometry.hidden),
      (B('quote').hidden = hidden))
  }
  ;((geometry.onclick = () => E(B('tactics').hidden)), bindSwipe(c, (S) => x(f + S)))
  /** @param {import('../../types/index.ts').Tier} S */
  function P(S) {
    return choice.boss.id !== 'morrow' || canChallengeMorrow(records, S)
  }
  /** @param {import('../../types/index.ts').Tier} tier */
  function F(tier) {
    if (!P(tier)) return
    ;((choice.tier = tier),
      predict?.({
        ...choice,
        loadout: records.choice?.loadout,
      }),
      choices(tier),
      (c.dataset.tier = tier))
    let L = records.best(choice)
    B('best').textContent = formatTime(L?.time) + (L?.flawless ? ' \u2727' : '')
  }
  /** @param {number} S */
  function x(S) {
    f = wrapIndex(S, bosses.length)
    let bosse = bosses[f]
    ;((choice.boss = bosse),
      panorama(bosse),
      (c.dataset.boss = bosse.id),
      (B('current').textContent = padTime(f + 1)),
      (B('progress').style.transform = 'translateX(' + f * 100 + '%)'),
      (B('crest').innerHTML = tierIcon(bosse.id)),
      (B('name').textContent = bosse.title),
      (B('epithet').textContent = bosse.epithet),
      (B('quote').textContent = bosse.quote),
      (B('copy').textContent = bosse.copy),
      (B('phases').hidden = !bosse.phases),
      (B('phases').textContent = bosse.phases ? bosse.phases + ' 个阶段' : ''),
      B('threats').replaceChildren(
        ...(bosse.threats ?? []).map((textContent) => {
          let spanElement = document.createElement('span')
          return ((spanElement.textContent = textContent), spanElement)
        }),
      ),
      (geometry.hidden = !bosse.load),
      E(!1),
      (B('threats').hidden = !bosse.threats),
      (B('playable').hidden = !bosse.load),
      (B('locked').hidden = !!bosse.load))
    let z = choices2(bosse.id)
    if (
      (g.contains(document.activeElement) &&
        z.focus({
          preventScroll: !0,
        }),
      v(),
      !bosse.load)
    )
      return predict?.({
        ...choice,
      })
    h = f
    for (let childrenItem of /** @type {HTMLCollectionOf<HTMLButtonElement & {value: import('../../types/index.ts').Tier}>} */ (B('tiers').children))
      ((childrenItem.disabled = !P(childrenItem.value)),
        (childrenItem.title = childrenItem.disabled ? 'Pass ' + difficulties[childrenItem.value === 'hard' ? 'easy' : 'hard'] : ''))
    F(P(choice.tier) ? choice.tier : /** @type {import('../../types/index.ts').Tier} */ (u.filter(P).at(-1)))
  }
  function T() {
    let opener = records.choice?.loadout?.opener
    ;((s.hidden = !opener),
      opener &&
        ((B('classIcon').innerHTML = tierIcon(opener)),
        (B('equippedClass').textContent = loadoutName(/** @type {import('../../types/index.ts').Equipment} */ (/** @type {import('../../types/index.ts').Choice} */ (records.choice).loadout)))))
  }
  /** @param {import('../../types/index.ts').WardrobeCache} [S] */
  function M(S) {
    if (!choice.boss.load || c.hidden) return
    let fight = createFight(choice, records.choice?.loadout, records)
    if (!fight || choice.weapon !== fight.weapon) return I()
    ;(window.removeEventListener('keydown', G),
      window.removeEventListener('resize', v),
      j(),
      records.rememberFight(fight),
      launch(/** @type {import('../../types/index.ts').RosterFight} */ (fight), S))
  }
  function W() {
    let loadout2 = records.choice?.loadout
    if (!loadout2) return
    choice.weapon = loadout2.opener
    let L = clearFightParams(location.href)
    ;(L.href !== location.href && history.replaceState(history.state, '', L), T())
  }
  /** @param {import('../../types/index.ts').Equipment} S */
  function k(S) {
    ;(records.equip(
      {
        boss: bosses[h],
        tier: choice.tier,
      },
      S,
    ),
      W())
  }
  /** @param {import('../../types/index.ts').Equipment} [S] */
  function C(S) {
    ;(S ? k(S) : W(),
      predict?.({
        ...choice,
        loadout: records.choice?.loadout,
      }),
      music.select('encounters'))
  }
  function I() {
    ;(music.select('classes'),
      armory.open(choice, records.choice?.loadout, {
        predict: (loadout) => predict?.({ ...choice, weapon: loadout.opener, loadout }),
        equip: C,
        cancel: () => C(),
        fight: choice.boss.load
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
  /** @param {KeyboardEvent} event */
  function G(event) {
    if (armory.active || settings.active || event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
    let L = {
        KeyA: -1,
        ArrowLeft: -1,
        KeyD: 1,
        ArrowRight: 1,
      }[event.code],
      z = {
        KeyQ: -1,
        KeyE: 1,
      }[event.code]
    if (L) x(f + L)
    else if (event.code === 'Escape' && !choice.boss.load) x(h)
    else if (event.code === 'Escape' && geometry.getAttribute('aria-expanded') === 'true') E(!1)
    else if (event.code === '主页键') x(0)
    else if (event.code === '结束键') x(bosses.length - 1)
    else if (settings.bindings.actionFor(event.code) === 'audio') platform.toggle()
    else if (choice.boss.load) {
      if (z) {
        let J = u.filter(P)
        F(J[wrapIndex(J.indexOf(choice.tier) + z, J.length)])
      } else if (event.code === 'KeyF' || (event.code === 'Enter' && event.target === document.body))
        B('challenge').click()
      else return
    } else return
    event.preventDefault()
  }
  ;(window.addEventListener('keydown', G), window.addEventListener('resize', v))
  let j = bindMenuGamepad(c, B('challenge'), settings, platform)
  ;(music.select('encounters'),
    (B('count').textContent = padTime(bosses.length)),
    (B('progress').style.width = 100 / bosses.length + '%'),
    T(),
    addSparks(),
    x(f))
  let uRL = new URL(location.href)
  uRL.searchParams.get('classes') === '1' &&
    (uRL.searchParams.delete('classes'), history.replaceState(history.state, '', uRL), I())
}

export { showSelection }
