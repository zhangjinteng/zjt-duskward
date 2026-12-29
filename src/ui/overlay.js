import { clearFightParams } from '../core/progress.ts'
import { loadoutName } from '../config/pairs.js'
import { weaponIcon } from './settings.js'
import { skillButtonInfo, tierIcon } from './armory.js'
import { orderedWeapons } from '../core/loadout.ts'
import { difficulties, formatTime } from '../config/roster.js'
import { matchLabel } from './skill-tips.js'
import { createPanorama } from './encounter-card.js'

function resultStats({ won: e, time: t, health: i, flawless: n, record: r }, { locks: o, phase: l } = {}) {
  let { best: a, improved: s } = r,
    c = [[e ? '通关用时' : '用时', formatTime(t)]],
    u = []
  return (
    e
      ? (a && !s && c.push(['最佳通关', formatTime(a.time)]),
        a && c.push(['通关次数', String(a.clears)]),
        s && u.push(['trophy', '新纪录']),
        n && u.push(['easy', '无伤']))
      : (o ? c.push(['锁定数', o.left + ' / ' + o.total]) : l && c.push(['阶段', String(l)]),
        c.push(['首领生命值', Math.ceil(Math.max(0, Math.min(1, i)) * 100) + '%']),
        a && u.push(['time', 'Best clear\u2009 \xB7 \u2009' + formatTime(a.time)])),
    {
      stats: c,
      honors: u,
    }
  )
}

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

function showLoading(e, { boss: t, tier: i, loadout: n }) {
  ;((e.querySelector('#loadingHero').innerHTML = loadingTitle(orderedWeapons(n), loadoutName(n))),
    (e.querySelector('#loadingBoss').innerHTML = loadingTitle([t.id], t.title, t.epithet)),
    (e.querySelector('#loadingTier').innerHTML = tierIcon(i) + difficulties[i]),
    (e.querySelector('#matchup').hidden = !1))
  let r = e.querySelector('#loadingStatus'),
    o = e.querySelector('#loadingSteps'),
    l = e.querySelector('#loadingLabel')
  ;((o.hidden = !1), r.setAttribute('aria-valuemax', 100))
  let a = 0,
    s = -1,
    c = 0,
    u = ['加载中', '加载中', '准备战场', '完成准备', '就绪']
  function f() {
    let b = a < 2 ? Math.floor(c * 80) + a * 4 : [86, 96, 100][a - 2]
    b <= s ||
      ((s = b),
      (l.textContent = u[a] + '  ' + s + '%'),
      r.setAttribute('aria-valuenow', s),
      r.setAttribute('aria-valuetext', l.textContent),
      o.style.setProperty('--loaded', s / 100))
  }
  f()
  function h() {
    ;((a = Math.min(4, a + 1)), f())
  }
  return (
    (h.transfer = (b, m) => {
      a >= 2 || !m || ((c = Math.min(1, b / m)), f())
    }),
    h
  )
}

var O = (e) => document.getElementById(e)

function showResult(e, t) {
  let { stats: i, honors: n } = resultStats(e, t)
  ;(O('result').replaceChildren(
    ...i.map(([r, o]) => {
      let l = document.createElement('div'),
        a = document.createElement('dt'),
        s = document.createElement('dd')
      return ((a.textContent = r), (s.textContent = o), l.append(a, s), l)
    }),
  ),
    (O('honors').innerHTML = n.map(([r, o]) => '<span>' + tierIcon(r) + o + '</span>').join('')),
    (O('honors').hidden = !n.length))
}

function createOverlay({ boss: e, tier: t, weapon: i, loadout: n }) {
  let r = O('overlay')
  O('rotate').dataset.boss = e.id
  let o = O('opponent'),
    l = O('panorama').firstElementChild
  ;(l?.dataset.boss === e.id ? o.replaceChildren(l) : createPanorama(o)(e),
    O('changeClass').remove(),
    r.prepend(O('gameBar')),
    (O('splash').firstElementChild.className = 'portrait ' + i),
    (O('return').onclick = () => location.replace(clearFightParams(location.href))))
  function a(u) {
    u ? (r.dataset.trial = 'passed') : delete r.dataset.trial
    let f = O('raidNotice')
    f && (f.hidden = !u?.raid)
    let h = O('advance')
    if (!h) return
    let b = u?.next
    ;((h.hidden = !b),
      b
        ? ((h.className = 'primary'),
          (h.dataset.tier = b),
          (h.innerHTML = '<span>' + difficulties[b] + '</span>'))
        : (delete h.dataset.tier, (h.textContent = '')))
  }
  function s(u) {
    if (u) return O('resume')
    let f = O('advance')
    if (f && !f.hidden) return f
    let h = O('raidNotice')
    return h && !h.hidden ? (O('raidWaitlist') ?? O('retry')) : O('retry')
  }
  function c(u, f, h, b, m = null) {
    let p = u === 'pause',
      d = u === 'victory' || u === 'defeat',
      g = u === 'victory' && e.id === 'morrow' && !!m
    ;((r.dataset.state = u),
      r.setAttribute('aria-labelledby', 'headline'),
      a(g ? m : null),
      (O('splash').hidden = !d || g),
      (O('headline').textContent = f),
      (O('round').innerHTML = matchLabel({
        boss: e,
        tier: t,
        loadout: n,
      })),
      (O('insignia').hidden = !h),
      (O('result').hidden = !h),
      (O('honors').hidden = !0),
      h &&
        ((O('insignia').innerHTML = g
          ? weaponIcon('victory', '<g transform="translate(-24 -24)">' + skillButtonInfo('morrow') + '</g>')
          : weaponIcon(u)),
        showResult(h, b)),
      (O('resume').hidden = !p),
      (O('resultClass').hidden = !d),
      (O('retry').className = p || g ? 'secondary' : 'primary'),
      (O('guide').hidden = !p),
      (r.hidden = !1),
      s(p)?.focus({
        preventScroll: !0,
      }))
  }
  return {
    loading() {
      return (
        a(null),
        (r.dataset.state = 'loading'),
        (O('splash').hidden = !1),
        (r.hidden = !1),
        showLoading(O('loading'), {
          boss: e,
          tier: t,
          loadout: n,
        })
      )
    },
    hide() {
      ;(a(null), (r.hidden = !0))
    },
    initialFocus: s,
    bind({ pause: u, resume: f, retry: h, changeClass: b, advance: m, waitlist: p }) {
      ;((O('pause').onclick = u),
        (O('resume').onclick = f),
        (O('retry').onclick = h),
        (O('resultClass').onclick = b))
      let d = O('advance')
      d &&
        (d.onclick = () => {
          d.dataset.tier && m?.(d.dataset.tier)
        })
      let g = O('raidWaitlist')
      g && (g.onclick = () => p?.(g))
    },
    paused(u, f, h, b) {
      c(
        'pause',
        'Paused',
        {
          time: u,
          health: f,
          record: {
            best: h,
          },
        },
        b,
      )
    },
    end(u, f) {
      if (u.won) {
        let h = e.id === 'morrow' ? (u.trial ?? null) : null
        c('victory', h ? 'Trial passed' : '胜利', u, void 0, h)
      } else c('defeat', '战败', u, f)
    },
    failed(u) {
      ;(console.error(u), c('error', 'Arena unavailable'), (O('retry').onclick = () => location.reload()))
    },
  }
}

export { createOverlay }
