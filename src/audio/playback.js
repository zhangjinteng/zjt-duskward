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
function O(r, o, v, u) {
  let t = new AbortController(),
    { signal: i } = t,
    e = u.reduce((n, a) => n * a.at.length, 1),
    f = u.map(({ file: n }) => ({
      file: n,
    })),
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
    ;(n && a >= l && a++,
      (l = a),
      f.forEach((p, y) => {
        let { at: A } = u[y]
        ;((p.time = A[a % A.length]), (a = Math.floor(a / A.length)), (p.done = !1), (p.started = !1))
      }))
  }
  async function s(n) {
    n.loading = !0
    try {
      let p = await (await fetchGameAsset('audio/' + n.file, i)).arrayBuffer()
      ;(i.throwIfAborted(), (n.buffer = await o.decodeAudioData(p)))
    } catch {
      n.done = !0
    } finally {
      n.loading = !1
    }
    c()
  }
  function c() {
    if (i.aborted || g || r.paused || r.seeking) return
    let n = r.currentTime
    ;(n < m - 0.1 && k(), (m = n))
    for (let a of f) {
      let p = a.time - n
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
      let y = o.createBufferSource()
      ;((y.buffer = a.buffer),
        y.connect(v),
        (y.onended = () => {
          ;(y.disconnect(), (a.source = null), (a.done = !0))
        }),
        y.start(o.currentTime + Math.max(0, p), Math.max(0, -p)),
        (a.started = !0),
        (a.source = y))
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
      signal: i,
    }),
    r.addEventListener('timeupdate', c, {
      signal: i,
    }),
    r.addEventListener('waiting', d, {
      signal: i,
    }),
    r.addEventListener('pause', d, {
      signal: i,
    }),
    r.addEventListener('seeking', _, {
      signal: i,
    }),
    r.addEventListener('seeked', c, {
      signal: i,
    }),
    {
      pause: d,
      dispose() {
        ;(t.abort(), _())
      },
    }
  )
}
function $(r, o) {
  let v = 1,
    u = 0
  function t(e, f) {
    let l = r.currentTime
    ;(l < u && e >= v) ||
      ((v = e),
      (u = l + f + h.recover * 3),
      o.cancelScheduledValues(l),
      o.setTargetAtTime(e, l, h.dip),
      o.setTargetAtTime(1, l + f, h.recover))
  }
  function i() {
    if (!u) return
    u = 0
    let e = r.currentTime
    ;(o.cancelScheduledValues(e), o.setTargetAtTime(1, e, h.dip))
  }
  return {
    duck: t,
    restore: i,
  }
}
function L(r, o, v, u) {
  let t = new r.Audio()
  ;((t.preload = 'none'), (t.loop = !u.onEnded), (t.src = u.src ?? assetRoot + 'audio/' + u.file))
  let i = o.createMediaElementSource(t),
    e = o.createGain()
  ;((e.gain.value = 0), i.connect(e).connect(v))
  let f = u.phrases?.length ? O(t, o, e, u.phrases) : null,
    l
  function m(g = !1) {
    ;(r.clearTimeout(l),
      f?.pause(),
      (t.onended = t.onerror = null),
      t.pause(),
      g && t.currentTime && (t.currentTime = 0),
      e.gain.cancelScheduledValues(0),
      (e.gain.value = 0))
  }
  return {
    get playing() {
      return !t.paused
    },
    get position() {
      return t.currentTime
    },
    prepare() {
      t.preload = 'auto'
    },
    play() {
      return (u.onEnded && (t.onended = t.onerror = u.onEnded), t.play())
    },
    fadeIn(g) {
      ;(r.clearTimeout(l), e.gain.setTargetAtTime(u.gain, o.currentTime, g ? h.fadeOut : h.fadeIn))
    },
    fadeOut() {
      ;(e.gain.setTargetAtTime(0, o.currentTime, h.fadeOut), (l = r.setTimeout(m, h.tail * 1e3)))
    },
    pause: m,
    dispose() {
      ;(m(), f?.dispose(), i.disconnect(), e.disconnect(), t.removeAttribute('src'), t.load())
    },
  }
}
function j(r, o, v, u) {
  let t = new Map(),
    i,
    e
  function f() {
    e && (r.clearTimeout(e.timer), e.stream.pause(), (e = null))
  }
  function l({ rewind: s = !1 } = {}) {
    f()
    for (let c of t.values()) c.pause(s)
    i = null
  }
  function m(s) {
    ;(i?.fadeOut(), s?.fadeIn(!!i), (i = s), (e = null))
  }
  function g(s, c = 0) {
    s && !t.has(s) && t.set(s, L(r, o, v, s))
    let d = s ? t.get(s) : null
    if (e?.stream === d || (f(), i === d)) return
    if (!d || d.playing) return m(d)
    let x = {
      stream: d,
    }
    if (((e = x), i && c)) {
      let n = (((d.position - i.position) % c) + c) % c
      if (n > 0.02 && n < c - 0.02) {
        ;(d.prepare(), (x.timer = r.setTimeout(() => _(x), n * 1e3)))
        return
      }
    }
    _(x)
  }
  function _(s) {
    if (s !== e) return
    let c = s.stream
    s.started = c.play().then(
      () => {
        s === e && m(c)
      },
      (d) => {
        s === e && ((e = null), c.pause(), u?.(d))
      },
    )
  }
  function k() {
    ;(f(), (i = null))
    for (let s of t.values()) s.dispose()
    t.clear()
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
var M = (r) => 'music/' + r + '.mp3',
  T = (r, o) => ({
    file: M(r),
    gain: o,
  }),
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
