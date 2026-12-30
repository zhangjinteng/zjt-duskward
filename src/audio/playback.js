// 播放按提示时间安排起音、淡入淡出和尾音。停止旧音源时同步清理结束回调和连接。
import { assetRoot, fetchGameAsset } from '../core/assets.ts'
var h = Object.freeze({
  lead: 0.055,
  fadeIn: 0.24,
  fadeOut: 0.13,
  tail: 0.8,
  rise: 0.22,
  fall: 0.08,
  dip: 0.025,
  recover: 0.23,
  retry: 10,
})
var S = 5,
  I = 0.8
/**
 * @param {HTMLAudioElement} r
 * @param {AudioContext} audio
 * @param {AudioNode} v
 * @param {NonNullable<import('../../types/index.ts').MusicTrack["phrases"]>} u
 */
function O(r, audio, v, u) {
  let abortController = new AbortController(),
    { signal } = abortController,
    e = u.reduce((n, a) => n * a.at.length, 1),
    /** @type {Array<{ file: string, source?: AudioBufferSourceNode | null, time?: number, done?: boolean, started?: boolean, loading?: boolean, buffer?: AudioBuffer }>} */
    f = u.map(({ file }) => ({
      file,
    })),
    /** @type {number | undefined} */
    l,
    m = 0,
    g = !0
  function _() {
    for (let n of f)
      n.source && ((n.source.onended = null), n.source.stop(), n.source.disconnect(), (n.source = null))
  }
  function k() {
    _()
    let n = l != null && e > 1,
      a = Math.floor(Math.random() * (n ? e - 1 : e))
    ;(n && a >= /** @type {number} */ (l) && a++,
      (l = a),
      f.forEach((p, index) => {
        let { at: A } = u[index]
        ;((p.time = A[a % A.length]), (a = Math.floor(a / A.length)), (p.done = !1), (p.started = !1))
      }))
  }
  /** @param {(typeof f)[number]} n */
  async function s(n) {
    n.loading = !0
    try {
      let p = await (await fetchGameAsset('audio/' + n.file, signal)).arrayBuffer()
      ;(signal.throwIfAborted(), (n.buffer = await audio.decodeAudioData(p)))
    } catch {
      n.done = !0
    } finally {
      n.loading = !1
    }
    c()
  }
  function c() {
    if (signal.aborted || g || r.paused || r.seeking) return
    let currentTime = r.currentTime
    ;(currentTime < m - 0.1 && k(), (m = currentTime))
    for (let a of f) {
      let p = /** @type {number} */ (a.time) - currentTime
      if (a.done || a.source || a.loading || p > S) continue
      if (!a.started && p < -0.1) {
        a.done = !0
        continue
      }
      if (!a.buffer) {
        s(a)
        continue
      }
      if (p > I || -p >= a.buffer.duration) continue
      let bufferSource = audio.createBufferSource()
      ;((bufferSource.buffer = a.buffer),
        bufferSource.connect(v),
        (bufferSource.onended = () => {
          ;(bufferSource.disconnect(), (a.source = null), (a.done = !0))
        }),
        bufferSource.start(audio.currentTime + Math.max(0, p), Math.max(0, -p)),
        (a.started = !0),
        (a.source = bufferSource))
    }
  }
  function d() {
    ;((g = !0), _())
  }
  function x() {
    ;((g = !1), c())
  }
  return (
    k(),
    r.addEventListener('playing', x, {
      signal,
    }),
    r.addEventListener('timeupdate', c, {
      signal,
    }),
    r.addEventListener('waiting', d, {
      signal,
    }),
    r.addEventListener('pause', d, {
      signal,
    }),
    r.addEventListener('seeking', _, {
      signal,
    }),
    r.addEventListener('seeked', c, {
      signal,
    }),
    {
      pause: d,
      dispose() {
        ;(abortController.abort(), _())
      },
    }
  )
}
/**
 * @param {BaseAudioContext} r
 * @param {AudioParam} o
 */
function $(r, o) {
  let v = 1,
    u = 0
  /**
   * @param {number} e
   * @param {number} f
   */
  function t(e, f) {
    let currentTime = r.currentTime
    ;(currentTime < u && e >= v) ||
      ((v = e),
      (u = currentTime + f + h.recover * 3),
      o.cancelScheduledValues(currentTime),
      o.setTargetAtTime(e, currentTime, h.dip),
      o.setTargetAtTime(1, currentTime + f, h.recover))
  }
  function i() {
    if (!u) return
    u = 0
    let currentTime = r.currentTime
    ;(o.cancelScheduledValues(currentTime), o.setTargetAtTime(1, currentTime, h.dip))
  }
  return {
    duck: t,
    restore: i,
  }
}
/**
 * @param {import('../../types/index.ts').AudioHost} r
 * @param {AudioContext} audio
 * @param {AudioNode} v
 * @param {import('../../types/index.ts').PlayableTrack} u
 */
function L(r, audio, v, u) {
  let audio2 = new r.Audio()
  ;((audio2.preload = 'none'), (audio2.loop = !u.onEnded), (audio2.src = u.src ?? assetRoot + 'audio/' + u.file))
  let mediaElementSource = audio.createMediaElementSource(audio2),
    gain = audio.createGain()
  ;((gain.gain.value = 0), mediaElementSource.connect(gain).connect(v))
  let f = u.phrases?.length ? O(audio2, audio, gain, u.phrases) : null,
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    l
  function m(g = !1) {
    ;(r.clearTimeout(l),
      f?.pause(),
      (audio2.onended = audio2.onerror = null),
      audio2.pause(),
      g && audio2.currentTime && (audio2.currentTime = 0),
      gain.gain.cancelScheduledValues(0),
      (gain.gain.value = 0))
  }
  return {
    get playing() {
      return !audio2.paused
    },
    get position() {
      return audio2.currentTime
    },
    prepare() {
      audio2.preload = 'auto'
    },
    play() {
      return (u.onEnded && (audio2.onended = audio2.onerror = u.onEnded), audio2.play())
    },
    /** @param {boolean} g */
    fadeIn(g) {
      ;(r.clearTimeout(l), gain.gain.setTargetAtTime(u.gain, audio.currentTime, g ? h.fadeOut : h.fadeIn))
    },
    fadeOut() {
      ;(gain.gain.setTargetAtTime(0, audio.currentTime, h.fadeOut), (l = r.setTimeout(m, h.tail * 1e3)))
    },
    pause: m,
    dispose() {
      ;(m(), f?.dispose(), mediaElementSource.disconnect(), gain.disconnect(), audio2.removeAttribute('src'), audio2.load())
    },
  }
}
/**
 * @param {Pick<typeof globalThis, 'Audio' | 'clearTimeout' | 'setTimeout'>} r
 * @param {AudioContext} o
 * @param {AudioNode} v
 * @param {(reason: unknown) => void} [u]
 * @returns {import('../../types/index.ts').TrackPlayer}
 */
function j(r, o, v, u) {
  /** @typedef {{stream: ReturnType<typeof L>, timer?: ReturnType<typeof setTimeout>, started?: Promise<void>}} TrackStart */
  /** @type {Map<import('../../types/index.ts').PlayableTrack, ReturnType<typeof L>>} */
  let map = new Map(),
    /** @type {ReturnType<typeof L> | null | undefined} */
    i,
    /** @type {TrackStart | null | undefined} */
    e
  function f() {
    e && (r.clearTimeout(e.timer), e.stream.pause(), (e = null))
  }
  function l({ rewind = !1 } = {}) {
    f()
    for (let c of map.values()) c.pause(rewind)
    i = null
  }
  /** @param {ReturnType<typeof L> | null | undefined} s */
  function m(s) {
    ;(i?.fadeOut(), s?.fadeIn(!!i), (i = s), (e = null))
  }
  /** @param {import('../../types/index.ts').PlayableTrack | null | undefined} s */
  function g(s, c = 0) {
    s && !map.has(s) && map.set(s, L(r, o, v, s))
    let stream = s ? map.get(s) : null
    if (e?.stream === stream || (f(), i === stream)) return
    if (!stream || stream.playing) return m(stream)
    /** @type {TrackStart} */
    let x = {
      stream,
    }
    if (((e = x), i && c)) {
      let n = (((stream.position - /** @type {ReturnType<typeof L>} */ (i).position) % c) + c) % c
      if (n > 0.02 && n < c - 0.02) {
        ;(stream.prepare(), (x.timer = r.setTimeout(() => _(x), n * 1e3)))
        return
      }
    }
    _(x)
  }
  /** @param {TrackStart} s */
  function _(s) {
    if (s !== e) return
    let stream = s.stream
    s.started = stream.play().then(
      () => {
        s === e && m(stream)
      },
      (d) => {
        s === e && ((e = null), stream.pause(), u?.(d))
      },
    )
  }
  function k() {
    ;(f(), (i = null))
    for (let s of map.values()) s.dispose()
    map.clear()
  }
  return {
    select: g,
    cancel: f,
    silence: l,
    dispose: k,
    get active() {
      return !!i
    },
    get starting() {
      return e?.started
    },
  }
}
var M = /** @param {string} r */ (r) => 'music/' + r + '.mp3',
  /** @type {(r: string, gain: number) => { file: string, gain: number }} */
  T = (r, gain) => ({
    file: M(r),
    gain,
  }),
  /** @type {{ encounters: import('../../types/index.ts').MusicTrack, classes: import('../../types/index.ts').MusicTrack & { phrases: NonNullable<import('../../types/index.ts').MusicTrack['phrases']> } }} */
  F = {
    encounters: T('encounters', 0.62),
    classes: {
      ...T('classes', 0.56),
      phrases: [
        {
          file: M('classes-call'),
          at: [22.37, 29.87],
        },
        {
          file: M('classes-reply'),
          at: [81.37, 88.87],
        },
        {
          file: M('classes-harmony'),
          at: [134.37],
        },
      ],
    },
  },
  G = {
    victory: {
      file: 'music_victory.mp3',
      gain: 0.48,
    },
    defeat: {
      file: 'music_defeat.mp3',
      gain: 0.48,
    },
  },
  H = [T('ors-vigil', 0.51), T('ors-caldera', 0.51), T('ors-last-toll', 0.51)],
  J = [T('aurel-pursuit', 0.5), T('aurel-last-lock', 0.66), T('aurel-sunrise', 0.5)]
var N = {
  evade: {
    files: ['evade_2.mp3', 'evade_3.mp3'],
    tail: 0.31,
  },
  dash: {
    files: ['dash_3.mp3', 'dash_4.mp3'],
    tail: 0.26,
  },
  parry: {
    files: ['parry_3.mp3'],
    gain: 0.82,
    tail: 0.24,
  },
  armor_ring: {
    gain: 0.62,
    tail: 0.13,
  },
  hit_boss_heavy: {
    gain: 0.84,
    tail: 0.32,
  },
  sk_skyfall: {
    gain: 0.74,
    tail: 0.63,
  },
  sk_trinity_charge: {
    gain: 0.68,
    tail: 0.49,
  },
  sk_trinity_split: {
    gain: 0.8,
    tail: 0.4,
  },
  sk_trinity_dive: {
    gain: 0.68,
    tail: 0.32,
  },
  sk_trinity_cut: {
    gain: 0.8,
    tail: 0.18,
  },
  sk_trinity_slam: {
    gain: 0.51,
    tail: 0.56,
  },
  link: {
    gain: 0.63,
    tail: 0.16,
  },
  prism: {
    gain: 0.72,
    tail: 0.28,
  },
  nova: {
    gain: 0.73,
    tail: 0.46,
  },
  wind: {
    gain: 0.76,
  },
}
export { h as a, $ as b, j as c, F as d, G as e, H as f, J as g, N as h }
