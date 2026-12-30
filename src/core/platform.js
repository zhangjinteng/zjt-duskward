// 把访客身份、隐私偏好和会话事件转换成平台接口需要的数据。上报时注意时长字段使用毫秒。
/** @import * as App from '../../types/index.ts' */
import { createProgress } from './progress.ts'
import { tierIcon } from '../ui/armory.js'
import { watchOrientation } from '../rendering/viewport.js'
import { soundPreference } from '../audio/mixer.js'
import { bindWaitlistLinks } from '../ui/waitlist.js'

var guestSessionKey = 'duskward.guest'

/**
 * @param {Pick<Window, "history" | "location" | "sessionStorage">} browser
 * @param {URLSearchParams} t
 * @param {import('../../types/index.ts').LoadoutRules} i
 */
async function readGuestInvite(browser, t, i) {
  let hash = browser.location.hash,
    r = hash.startsWith('#invite=')
  if (!(!r && hash !== '#guest'))
    try {
      let o = r ? hash.slice(8) : browser.sessionStorage.getItem(guestSessionKey)
      if (!/^[A-Za-z0-9_-]{24}$/.test(o ?? '')) return
      if (r)
        try {
          ;(browser.sessionStorage.setItem(guestSessionKey, /** @type {string} */ (o)),
            browser.history.replaceState(browser.history.state, '', '?boss=morrow&mode=nightmare#guest'))
        } catch {}
      let l = {
        ok: !0,
        json: async () => ({
          expires: Date.now() + 864e5,
        }),
      }
      if (!l.ok) return
      let { expires } = await l.json()
      if (!Number.isFinite(expires) || expires <= Date.now()) return
      r && (t.set('boss', 'morrow'), t.set('mode', 'nightmare'), t.delete('rematch'))
      let progress = createProgress(
        {
          get localStorage() {
            return browser.sessionStorage
          },
        },
        i,
      )
      return Object.assign(progress, {
        guestUntil: expires,
      })
    } catch {
      return
    }
}

var wn = 'duskward.visitor'

var zn = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/**
 * @param {App.MetricsHost} browser
 * @returns {string}
 */
function localVisitorId(browser) {
  let t = Date.now()
  try {
    let /** @type {{ id: string, expires: number } | null} */ n = JSON.parse(/** @type {string} */ (browser.localStorage.getItem(wn)))
    if (/** @type {number} */ (n?.expires) > t && /** @type {NonNullable<typeof n>} */ (n).expires <= t + 2592e6 && zn.test(/** @type {NonNullable<typeof n>} */ (n).id)) return /** @type {NonNullable<typeof n>} */ (n).id
  } catch {}
  let i = browser.crypto.randomUUID()
  try {
    browser.localStorage.setItem(
      wn,
      JSON.stringify({
        id: i,
        expires: t + 2592e6,
      }),
    )
  } catch {}
  return i
}

/** @param {App.MetricsHost} browser */
function privacyRequested(browser) {
  let navigator = browser.navigator
  return (
    navigator.globalPrivacyControl ||
    [navigator.doNotTrack, navigator.msDoNotTrack, browser.doNotTrack].some((i) => i === '1' || i === 'yes')
  )
}

/** @param {App.MetricsHost} browser */
function createLocalMetrics(browser) {
  try {
    let c = function () {
        if (!(n || document.prerendering || document.hidden || privacyRequested(browser)))
          try {
            ;((n = localVisitorId(browser)), s('visit'))
          } catch {}
      },
      u = /** @param {App.FightMetric} p */ function (p) {
        let d = a === null ? 0 : browser.performance.now() - a
        ;(/** @type {App.FightVisit} */ (r).seq++,
          s(p, {
            .../** @type {App.FightVisit} */ (r),
            seconds: Math.floor((l + d) / 1e3),
          }))
      },
      f = /** @param {"start" | "beat"} p */ function (p) {
        ;((a = browser.performance.now()), (o = browser.setInterval(() => u('beat'), 2e4)), u(p))
      },
      h = /** @param {"pause" | "win" | "loss" | "leave"} p */ function (p) {
        r &&
          (a !== null && (browser.clearInterval(o), (l += browser.performance.now() - a), (a = null)),
          u(p),
          p !== 'pause' && (r = null))
      },
      pause = /** @param {boolean} p */ function (p) {
        r && (p && a !== null ? h('pause') : !p && a === null && !document.hidden && f('beat'))
      },
      begin = /** @param {App.Tier} mode @param {boolean} retry @param {string} boss */ function (mode, retry, boss) {
        if (!n || document.hidden || privacyRequested(browser)) return !1
        try {
          return (
            (r = {
              fight: browser.crypto.randomUUID(),
              mode,
              boss,
              seq: 0,
              retry,
            }),
            (l = 0),
            f('start'),
            !0
          )
        } catch {
          return ((r = null), !1)
        }
      }
    if (privacyRequested(browser) || !browser.crypto?.randomUUID || !browser.fetch) return
    let document = browser.document,
      i = browser.crypto.randomUUID(),
      /** @type {string} */ n,
      /** @type {App.FightVisit | null} */ r,
      /** @type {ReturnType<typeof setInterval>} */ o,
      /** @type {number} */ l,
      /** @type {number | null} */ a
    /**
     * @param {App.FightMetric | "visit" | "click"} p
     * @param {(App.FightVisit & {seconds:number}) | {placement:string}} [d]
     */
    async function s(p, d) {
      try {
        if (!n || privacyRequested(browser)) return
        void 0
      } catch {}
    }
    return (
      c(),
      document.addEventListener('prerenderingchange', c, {
        once: !0,
      }),
      document.addEventListener('visibilitychange', () => {
        document.hidden ? pause(!0) : c()
      }),
      browser.addEventListener('pagehide', (event) => {
        event.persisted ? pause(!0) : h('leave')
      }),
      {
        begin,
        pause,
        click: /** @param {string} placement */ (placement) =>
          s('click', {
            placement,
          }),
        finish: /** @param {boolean} p */ (p) => h(p ? 'win' : 'loss'),
        leave: () => h('leave'),
      }
    )
  } catch {}
}

/**
 * @param {{ onOpen(callback: () => void): void }} e
 * @returns {import('../../types/index.ts').SessionMetrics | undefined}
 */
function bindSessionMetrics(e, browser = globalThis) {
  let localMetrics = createLocalMetrics(browser)
  if (!localMetrics) return
  let waitlistDialogElement = browser.document.getElementById('waitlistDialog')
  e.onOpen(() => {
    waitlistDialogElement.open && localMetrics.click('game')
  })
  let /** @type {App.Encounter | null} */ r,
    o = !1
  /** @param {App.Encounter} s */
  function l(s) {
    ;(/** @type {NonNullable<typeof localMetrics>} */ (localMetrics).leave(), (r = s))
  }
  /** @param {boolean} s */
  function a(s) {
    if (!s || !r) return /** @type {NonNullable<typeof localMetrics>} */ (localMetrics).pause(!s)
    ;/** @type {NonNullable<typeof localMetrics>} */ (localMetrics).begin(r.tier, o, r.boss.id) && ((o = !0), (r = null))
  }
  return {
    reset: l,
    playing: a,
    finish: /** @type {NonNullable<typeof localMetrics>} */ (localMetrics).finish,
    leave: /** @type {NonNullable<typeof localMetrics>} */ (localMetrics).leave,
  }
}

/** @param {import('../../types/index.ts').HostPlatform | null} [e] */
function createPlatform(e = null) {
  let connected = e?.init() ?? Promise.resolve(),
    i = !1,
    n = !1,
    set = /** @type {Set<(paused: boolean, sound: boolean) => void>} */ (new Set()),
    o = soundPreference('sound'),
    l = document.querySelectorAll('.sound-settings')
  function a() {
    for (let f of l) {
      let h = f.querySelector('span') ?? f
      h.innerHTML = tierIcon(o && !n ? 'sound' : 'mute')
    }
    for (let f of set) f(i, o && !n)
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
  bindWaitlistLinks(c, e, connected)
  let fullscreenElement = document.getElementById('fullscreen')
  return (
    c || !document.fullscreenEnabled
      ? (fullscreenElement.hidden = !0)
      : watchOrientation(fullscreenElement, () =>
          fullscreenElement.focus({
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
      connected,
      measure: void 0,
      ready: () => connected.then(() => e?.ready()),
      toggle: s,
      /** @param {(paused: boolean, sound: boolean) => void} f */
      listen(f) {
        return (set.add(f), f(i, o && !n), () => set.delete(f))
      },
      /**
       * @param {Pick<import('../../types/index.ts').Fight, "boss" | "tier" | "weapon">} choice
       * @param {number} m
       * @returns {Promise<import('../../types/index.ts').SubmitScore | undefined>}
       */
      async submit({ boss, tier, weapon }, m) {
        if ((await connected, !e?.capabilities.includes('leaderboards'))) return
        let p = Math.round(m * 1e3),
          g = await /** @type {App.HostPlatform} */ (e).leaderboard(boss.id + '_' + tier).submit(p, {
            character: weapon,
            mode: tier,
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
