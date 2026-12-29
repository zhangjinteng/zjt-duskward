import { createProgress } from './progress.ts'
import { tierIcon } from '../ui/armory.js'
import { watchOrientation } from '../rendering/viewport.js'
import { soundPreference } from '../audio/mixer.js'
import { bindWaitlistLinks } from '../ui/waitlist.js'

var vn = 'duskward.guest'

async function readGuestInvite(e, t, i) {
  let n = e.location.hash,
    r = n.startsWith('#invite=')
  if (!(!r && n !== '#guest'))
    try {
      let o = r ? n.slice(8) : e.sessionStorage.getItem(vn)
      if (!/^[A-Za-z0-9_-]{24}$/.test(o ?? '')) return
      if (r)
        try {
          ;(e.sessionStorage.setItem(vn, o),
            e.history.replaceState(e.history.state, '', '?boss=morrow&mode=nightmare#guest'))
        } catch {}
      let l = {
        ok: !0,
        json: async () => ({
          expires: Date.now() + 864e5,
        }),
      }
      if (!l.ok) return
      let { expires: a } = await l.json()
      if (!Number.isFinite(a) || a <= Date.now()) return
      r && (t.set('boss', 'morrow'), t.set('mode', 'nightmare'), t.delete('rematch'))
      let s = createProgress(
        {
          get localStorage() {
            return e.sessionStorage
          },
        },
        i,
      )
      return Object.assign(s, {
        guestUntil: a,
      })
    } catch {
      return
    }
}

var wn = 'duskward.visitor'

var zn = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function localVisitorId(e) {
  let t = Date.now()
  try {
    let n = JSON.parse(e.localStorage.getItem(wn))
    if (n?.expires > t && n.expires <= t + 2592e6 && zn.test(n.id)) return n.id
  } catch {}
  let i = e.crypto.randomUUID()
  try {
    e.localStorage.setItem(
      wn,
      JSON.stringify({
        id: i,
        expires: t + 2592e6,
      }),
    )
  } catch {}
  return i
}

function privacyRequested(e) {
  let t = e.navigator
  return (
    t.globalPrivacyControl ||
    [t.doNotTrack, t.msDoNotTrack, e.doNotTrack].some((i) => i === '1' || i === 'yes')
  )
}

function createLocalMetrics(e) {
  try {
    let c = function () {
        if (!(n || t.prerendering || t.hidden || privacyRequested(e)))
          try {
            ;((n = localVisitorId(e)), s('visit'))
          } catch {}
      },
      u = function (p) {
        let d = a === null ? 0 : e.performance.now() - a
        ;(r.seq++,
          s(p, {
            ...r,
            seconds: Math.floor((l + d) / 1e3),
          }))
      },
      f = function (p) {
        ;((a = e.performance.now()), (o = e.setInterval(() => u('beat'), 2e4)), u(p))
      },
      h = function (p) {
        r &&
          (a !== null && (e.clearInterval(o), (l += e.performance.now() - a), (a = null)),
          u(p),
          p !== 'pause' && (r = null))
      },
      b = function (p) {
        r && (p && a !== null ? h('pause') : !p && a === null && !t.hidden && f('beat'))
      },
      m = function (p, d, g) {
        if (!n || t.hidden || privacyRequested(e)) return !1
        try {
          return (
            (r = {
              fight: e.crypto.randomUUID(),
              mode: p,
              boss: g,
              seq: 0,
              retry: d,
            }),
            (l = 0),
            f('start'),
            !0
          )
        } catch {
          return ((r = null), !1)
        }
      }
    if (privacyRequested(e) || !e.crypto?.randomUUID || !e.fetch) return
    let t = e.document,
      i = e.crypto.randomUUID(),
      n,
      r,
      o,
      l,
      a
    async function s(p, d) {
      try {
        if (!n || privacyRequested(e)) return
        void 0
      } catch {}
    }
    return (
      c(),
      t.addEventListener('prerenderingchange', c, {
        once: !0,
      }),
      t.addEventListener('visibilitychange', () => {
        t.hidden ? b(!0) : c()
      }),
      e.addEventListener('pagehide', (p) => {
        p.persisted ? b(!0) : h('leave')
      }),
      {
        begin: m,
        pause: b,
        click: (p) =>
          s('click', {
            placement: p,
          }),
        finish: (p) => h(p ? 'win' : 'loss'),
        leave: () => h('leave'),
      }
    )
  } catch {}
}

function bindSessionMetrics(e, t = globalThis) {
  let i = createLocalMetrics(t)
  if (!i) return
  let n = t.document.getElementById('waitlistDialog')
  e.onOpen(() => {
    n.open && i.click('game')
  })
  let r,
    o = !1
  function l(s) {
    ;(i.leave(), (r = s))
  }
  function a(s) {
    if (!s || !r) return i.pause(!s)
    i.begin(r.tier, o, r.boss.id) && ((o = !0), (r = null))
  }
  return {
    reset: l,
    playing: a,
    finish: i.finish,
    leave: i.leave,
  }
}

function createPlatform(e = null) {
  let t = e?.init() ?? Promise.resolve(),
    i = !1,
    n = !1,
    r = new Set(),
    o = soundPreference('sound'),
    l = document.querySelectorAll('.sound-settings')
  function a() {
    for (let f of l) {
      let h = f.querySelector('span') ?? f
      h.innerHTML = tierIcon(o && !n ? 'sound' : 'mute')
    }
    for (let f of r) f(i, o && !n)
  }
  function s() {
    ;((o = !o), soundPreference('sound', o), a())
  }
  ;(e?.onPause((f) => {
    ;((i = f), a())
  }),
    e?.audio.onHostMute((f) => {
      ;((n = f), a())
    }))
  let c = window.parent !== window
  bindWaitlistLinks(c, e, t)
  let u = document.getElementById('fullscreen')
  return (
    c || !document.fullscreenEnabled
      ? (u.hidden = !0)
      : watchOrientation(u, () =>
          u.focus({
            preventScroll: !0,
          }),
        ),
    a(),
    {
      get paused() {
        return i
      },
      get sound() {
        return o
      },
      connected: t,
      measure: void 0,
      ready: () => t.then(() => e?.ready()),
      toggle: s,
      listen(f) {
        return (r.add(f), f(i, o && !n), () => r.delete(f))
      },
      async submit({ boss: f, tier: h, weapon: b }, m) {
        if ((await t, !e?.capabilities.includes('leaderboards'))) return
        let p = Math.round(m * 1e3),
          g = await e.leaderboard(f.id + '_' + h).submit(p, {
            character: b,
            mode: h,
            duration_ms: p,
          })
        return (
          g.ok
            ? g.value.state !== 'ok' && console.warn('排行榜分数', g.value.state)
            : console.warn('排行榜提交失败', g.error),
          g
        )
      },
    }
  )
}

export { readGuestInvite, bindSessionMetrics, createPlatform }
