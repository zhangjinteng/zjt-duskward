// 菜单音乐等待音频上下文可用后启动，离开时取消待执行的播放并释放连接。
/** @import * as App from '../../types/index.ts' */
import { a as be, c as lt, d as ut } from './playback.js'

var beatDuration = 60 / 128

/**
 * @param {{ audio: import('../../types/index.ts').VoiceMixer, skillAudio: { onPlayback(listener: (active: boolean) => void): void } }} e
 * @param {import('../../types/index.ts').PlatformListener & { connected: Promise<void> }} t
 * @param {EventTarget} i
 */
function createMusic(e, t, i) {
  let /** @type {ReturnType<typeof createMenuMusic> | null} */ n
  return (
    e.skillAudio.onPlayback((r) => n?.preview(r)),
    {
      /** @param {"classes" | "encounters"} r */
      select(r) {
        ;((n ??= createMenuMusic(e.audio, t, i)), n.select(r))
      },
      loading() {
        n?.loading()
      },
      /** @param {PromiseLike<unknown>} [r] */
      leave(r) {
        ;(n?.dispose(r), (n = null))
      },
    }
  )
}

/**
 * @param {App.VoiceMixer} e
 * @param {App.PlatformListener & { connected: Promise<void> }} t
 * @param {EventTarget} i
 * @param {Window & typeof globalThis} browser
 * @param {{encounters: App.MusicTrack, classes?: App.MusicTrack}} [r]
 */
function createMenuMusic(e, t, i, browser = window, r = ut) {
  let abortController = new AbortController(),
    l = {
      signal: abortController.signal,
    },
    a = {
      classes: r.encounters,
      ...r,
    },
    /** @type {'classes' | 'encounters'} */ s = 'encounters',
    /** @type {AudioContext} */ battle,
    /** @type {GainNode} */ u,
    /** @type {App.TrackPlayer} */ f,
    /** @type {number | undefined} */ h,
    /** @type {number | undefined} */ b,
    /** @type {number | undefined} */ m,
    p = !1,
    d = !1,
    g = !1,
    v = !1,
    E = !1
  function P() {
    ;(abortController.abort(),
      W(),
      browser.clearTimeout(m),
      browser.clearTimeout(b),
      f?.dispose(),
      battle && ((battle.onstatechange = null), u.disconnect(), battle.close().catch(() => {})))
  }
  /** @param {number} k */
  function F(k) {
    let C = s === 'classes' && a.classes === a.encounters,
      I = E && e.enabled('effects') && e.level('effects') > 0,
      j = k * (p ? 0.7 : C ? 0.75 : 1) * (I ? 0.5 : 1)
    h !== j &&
      (h == null
        ? (u.gain.value = j)
        : u.gain.setTargetAtTime(j, battle.currentTime, j < h && !p ? be.dip : be.recover),
      (h = j))
  }
  function x(k = !1) {
    if (!d || abortController.signal.aborted) return
    let C = e.enabled('music') ? e.volume * e.level('music') : 0
    if (!g || browser.document.hidden || !C) return b || m ? P() : f?.silence()
    if (b || m) return
    let I = a[s]
    if (!I) return f?.select(null)
    if (!battle) {
      if (!browser.AudioContext) return
      try {
        battle = new browser.AudioContext()
      } catch {
        return
      }
      ;((u = battle.createGain()),
        u.connect(battle.destination),
        (f = lt(browser, battle, u, (j) => {
          v = /** @type {DOMException} */ (j).name === 'NotAllowedError'
        })),
        (battle.onstatechange = () => {
          battle.state === 'running' && x()
        }))
    }
    F(C)
    let G = v ? 0 : beatDuration
    if (k) ((v = !1), battle.state !== 'running' && battle.resume().catch(() => {}))
    else if (v || battle.state !== 'running') return
    ;(!p || !f.active) && f.select(I, G)
  }
  function T() {
    b ||
      abortController.signal.aborted ||
      (browser.clearTimeout(m),
      u.gain.setTargetAtTime(0, battle.currentTime, be.fadeOut),
      (b = browser.setTimeout(P, be.tail * 1e3)))
  }
  /** @param {MouseEvent | KeyboardEvent} k */
  function M(k) {
    /** @type {KeyboardEvent} */ (k).repeat ||
      k.metaKey ||
      k.altKey ||
      k.ctrlKey ||
      (k.type === 'pointerup' && /** @type {Element} */ (k.target).closest?.('button')) ||
      x(!0)
  }
  let W = t.listen((k, C) => {
    ;((g = !k && C), x())
  })
  return (
    t.connected.then(() => {
      ;((d = !0), x())
    }),
    browser.addEventListener('keydown', M, l),
    browser.addEventListener('click', M, l),
    browser.addEventListener('pointerup', M, l),
    browser.document.addEventListener('visibilitychange', () => x(), l),
    i.addEventListener('input', () => x(), l),
    {
      /** @param {"classes" | "encounters"} k */
      select(k) {
        ;((s = k), s !== 'classes' && (E = !1), x())
      },
      /** @param {boolean} k */
      preview(k) {
        ;((E = s === 'classes' && k), x())
      },
      loading() {
        ;((p = !0), f?.active && f.cancel(), x())
      },
      /** @param {PromiseLike<unknown>} [k] */
      dispose(k) {
        if (!(b || m || abortController.signal.aborted)) {
          if (!f?.active || battle.state !== 'running') return P()
          if ((f.cancel(), !k)) return T()
          ;((m = browser.setTimeout(T, be.tail * 1e3)), k.then(T, T))
        }
      },
    }
  )
}

export { createMusic }
