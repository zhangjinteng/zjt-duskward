// 加载、暂停、结算与异常提示共用覆盖层。切换状态时更新可用操作和初始焦点。
import { clearFightParams } from '../core/progress.ts'
import { loadoutName } from '../config/pairs.js'
import { weaponIcon } from './settings.js'
import { skillButtonInfo, tierIcon } from './armory.js'
import { orderedWeapons } from '../core/loadout.ts'
import { difficulties, formatTime } from '../config/roster.js'
import { matchLabel } from './skill-tips.js'
import { createPanorama } from './encounter-card.js'

/**
 * @param {import('../../types/index.ts').OverlayStats} summary
 * @param {import('../../types/index.ts').RoundDetails} [details]
 */
function resultStats({ won, time, health, flawless, record }, { locks, phase } = {}) {
  let { best, improved } = record,
    stats = [[won ? '通关用时' : '用时', formatTime(time)]],
    honors = []
  return (
    won
      ? (best && !improved && stats.push(['最佳通关', formatTime(best.time)]),
        best && stats.push(['通关次数', String(best.clears)]),
        improved && honors.push(['trophy', '新纪录']),
        flawless && honors.push(['easy', '无伤']))
      : (locks ? stats.push(['锁定数', locks.left + ' / ' + locks.total]) : phase && stats.push(['阶段', String(phase)]),
        stats.push(['首领生命值', Math.ceil(Math.max(0, Math.min(1, health)) * 100) + '%']),
        best && honors.push(['time', 'Best clear\u2009 \xB7 \u2009' + formatTime(best.time)])),
    {
      stats,
      honors,
    }
  )
}

/**
 * @param {string[]} e
 * @param {string} t
 */
function loadingTitle(e, t, i = '') {
  return (
    '<div class="loading-emblems">' +
    e.map(tierIcon).join('') +
    '</div><h2>' +
    t +
    '</h2>' +
    (i ? '<span>' + i + '</span>' : '')
  )
}

/**
 * @param {HTMLElement} e
 * @param {{boss:import('../../types/index.ts').BossCard, tier:import('../../types/index.ts').Tier, loadout:import('../../types/index.ts').Equipment}} fight
 */
function showLoading(e, { boss, tier, loadout }) {
  ;((/** @type {HTMLDivElement} */ (e.querySelector('#loadingHero')).innerHTML = loadingTitle(orderedWeapons(loadout), loadoutName(loadout))),
    (/** @type {HTMLDivElement} */ (e.querySelector('#loadingBoss')).innerHTML = loadingTitle([boss.id], boss.title, boss.epithet)),
    (/** @type {HTMLDivElement} */ (e.querySelector('#loadingTier')).innerHTML = tierIcon(tier) + difficulties[tier]),
    (/** @type {HTMLDivElement} */ (e.querySelector('#matchup')).hidden = !1))
  let geometry = /** @type {import('../../types/index.ts').ProgressMeter} */ (e.querySelector('#loadingStatus')),
    o = /** @type {import('../../types/index.ts').ProgressMeter} */ (e.querySelector('#loadingSteps')),
    l = /** @type {HTMLSpanElement} */ (e.querySelector('#loadingLabel'))
  ;((o.hidden = !1), geometry.setAttribute('aria-valuemax', 100))
  let a = 0,
    s = -1,
    c = 0,
    u = ['加载中', '加载中', '准备战场', '完成准备', '就绪']
  function f() {
    let b = a < 2 ? Math.floor(c * 80) + a * 4 : [86, 96, 100][a - 2]
    b <= s ||
      ((s = b),
      (l.textContent = u[a] + '  ' + s + '%'),
      geometry.setAttribute('aria-valuenow', s),
      geometry.setAttribute('aria-valuetext', l.textContent),
      o.style.setProperty('--loaded', s / 100))
  }
  f()
  function h() {
    ;((a = Math.min(4, a + 1)), f())
  }
  return (
    (h.transfer = /** @param {number} b @param {number} m */ (b, m) => {
      a >= 2 || !m || ((c = Math.min(1, b / m)), f())
    }),
    h
  )
}

var O = /** @template {import('../../types/platform.ts').ShellId} K @param {K} e */
  (e) => document.getElementById(e)

/**
 * @param {import('../../types/index.ts').OverlayStats} e
 * @param {import('../../types/index.ts').RoundDetails} [t]
 */
function showResult(e, t) {
  let { stats, honors } = resultStats(e, t)
  ;(O('result').replaceChildren(
    ...stats.map(([textContent, textContent2]) => {
      let divElement = document.createElement('div'),
        element = document.createElement('dt'),
        element2 = document.createElement('dd')
      return ((element.textContent = textContent), (element2.textContent = textContent2), divElement.append(element, element2), divElement)
    }),
  ),
    (O('honors').innerHTML = honors.map(([r, o]) => '<span>' + tierIcon(r) + o + '</span>').join('')),
    (O('honors').hidden = !honors.length))
}

/**
 * @param {import('../../types/index.ts').ClassChoice & { loadout: import('../../types/index.ts').Equipment }} fight
 * @returns {import('../../types/index.ts').Overlay}
 */
function createOverlay({ boss, tier, weapon, loadout }) {
  let geometry = O('overlay')
  O('rotate').dataset.boss = boss.id
  let o = O('opponent'),
    firstElementChild = /** @type {HTMLElement | null} */ (O('panorama').firstElementChild)
  ;(firstElementChild?.dataset.boss === boss.id ? o.replaceChildren(firstElementChild) : createPanorama(o)(boss),
    O('changeClass').remove(),
    geometry.prepend(O('gameBar')),
    (/** @type {HTMLElement} */ (O('splash').firstElementChild).className = 'portrait ' + weapon),
    (O('return').onclick = () => location.replace(clearFightParams(location.href))))
  /** @param {import('../../types/index.ts').RoundSummary["trial"]} u */
  function a(u) {
    u ? (geometry.dataset.trial = 'passed') : delete geometry.dataset.trial
    let f = O('raidNotice')
    f && (f.hidden = !u?.raid)
    let element = O('advance')
    if (!element) return
    let tier2 = u?.next
    ;((element.hidden = !tier2),
      tier2
        ? ((element.className = 'primary'),
          (element.dataset.tier = tier2),
          (element.innerHTML = '<span>' + difficulties[tier2] + '</span>'))
        : (delete element.dataset.tier, (element.textContent = '')))
  }
  /** @param {boolean} u */
  function s(u) {
    if (u) return O('resume')
    let f = O('advance')
    if (f && !f.hidden) return f
    let h = O('raidNotice')
    return h && !h.hidden ? (O('raidWaitlist') ?? O('retry')) : O('retry')
  }
  /**
   * @param {"pause" | "victory" | "defeat" | "error"} state
   * @param {string} textContent
   * @param {import('../../types/index.ts').OverlayStats} [h]
   * @param {import('../../types/index.ts').RoundDetails} [b]
   * @param {import('../../types/index.ts').RoundSummary["trial"]} [m]
   */
  function c(state, textContent, h, b, m = null) {
    let p = state === 'pause',
      d = state === 'victory' || state === 'defeat',
      g = state === 'victory' && boss.id === 'morrow' && !!m
    ;((geometry.dataset.state = state),
      geometry.setAttribute('aria-labelledby', 'headline'),
      a(g ? m : null),
      (O('splash').hidden = !d || g),
      (O('headline').textContent = textContent),
      (O('round').innerHTML = matchLabel({
        boss,
        tier,
        loadout,
      })),
      (O('insignia').hidden = !h),
      (O('result').hidden = !h),
      (O('honors').hidden = !0),
      h &&
        ((O('insignia').innerHTML = g
          ? weaponIcon('victory', '<g transform="translate(-24 -24)">' + skillButtonInfo('morrow') + '</g>')
          : weaponIcon(/** @type {Exclude<typeof state, "error">} */ (state))),
        showResult(h, b)),
      (O('resume').hidden = !p),
      (O('resultClass').hidden = !d),
      (O('retry').className = p || g ? 'secondary' : 'primary'),
      (O('guide').hidden = !p),
      (geometry.hidden = !1),
      s(p)?.focus({
        preventScroll: !0,
      }))
  }
  return {
    loading() {
      return (
        a(null),
        (geometry.dataset.state = 'loading'),
        (O('splash').hidden = !1),
        (geometry.hidden = !1),
        showLoading(O('loading'), {
          boss,
          tier,
          loadout,
        })
      )
    },
    hide() {
      ;(a(null), (geometry.hidden = !0))
    },
    initialFocus: s,
    bind({ pause, resume, retry, changeClass, advance, waitlist }) {
      ;((O('pause').onclick = pause),
        (O('resume').onclick = resume),
        (O('retry').onclick = retry),
        (O('resultClass').onclick = changeClass))
      let d = O('advance')
      d &&
        (d.onclick = () => {
          d.dataset.tier && advance?.(/** @type {import('../../types/index.ts').Tier} */ (d.dataset.tier))
        })
      let g = O('raidWaitlist')
      g && (g.onclick = () => waitlist?.(g))
    },
    paused(time, health, best, b) {
      c(
        'pause',
        'Paused',
        {
          time,
          health,
          record: {
            best,
          },
        },
        b,
      )
    },
    end(u, f) {
      if (u.won) {
        let h = boss.id === 'morrow' ? (u.trial ?? null) : null
        c('victory', h ? 'Trial passed' : '胜利', u, void 0, h)
      } else c('defeat', '战败', u, f)
    },
    failed(u) {
      ;(console.error(u), c('error', 'Arena unavailable'), (O('retry').onclick = () => location.reload()))
    },
  }
}

export { createOverlay }
