function d() {
  let e = 0,
    r = 0,
    s = 0,
    l = 0,
    n = 8e3,
    i = 3
  function o() {
    ;((e = r = s = l = 0), (i = 3))
  }
  function t(a, c, w) {
    if (!(a > 0 && a < 500)) return (o(), 0)
    if (i > 0) return (i--, 0)
    if (((e += a), r++, a > 35 && s++, e < 1e3 || r < 6)) return 0
    let f = (1e3 * r) / e,
      v = s * 2 >= r
    ;((l = f >= 55 && s === 0 ? l + e : 0), (e = r = s = 0))
    let p
    if (c < w && v && f < (c === 2 ? 20 : 28)) p = c === 0 && f < 16 ? 2 : 1
    else if (c > 0 && l >= n) ((p = -1), (n = Math.min(32e3, n * 2)))
    else return 0
    return (o(), p)
  }
  return {
    sample: t,
    reset: o,
  }
}
var R = ['high', 'medium', 'low'],
  M = {
    performance: 'low',
  },
  graphicsPresets = {
    filter: d,
    presets: {
      high: 0,
      medium: 1,
      low: 3,
    },
    tiers: [
      {
        pixels: 1920 * 1080,
        scale: 1,
        shadow: 2048,
        bloom: !0,
        fxaa: !0,
      },
      {
        pixels: 1280 * 720,
        scale: 1,
        shadow: 1024,
        bloom: !0,
        fxaa: !0,
      },
      {
        pixels: 960 * 540,
        scale: 1,
        shadow: 768,
        bloom: !0,
        fxaa: !0,
      },
      {
        pixels: 960 * 540,
        scale: 1,
        shadow: 512,
        bloom: !1,
        fxaa: !1,
      },
    ],
  }
function u(e) {
  let r = M[e] ?? e
  return R.includes(r) ? r : 'auto'
}
function resolveGraphics(e, r) {
  let { tiers: s, filter: l } = e,
    n = u(r),
    i = n === 'auto' ? l() : null,
    o = s.length - 1,
    t = i ? 0 : e.presets[n]
  return {
    preset: n,
    textures: s[t].textures,
    get level() {
      return t
    },
    get tier() {
      return s[t]
    },
    sample(a) {
      let c = i?.sample(a, t, o)
      if (c) return ((t += c), s[t])
    },
    reset() {
      i?.reset()
    },
  }
}
var g = 'duskward.solo.graphics.v1',
  x = 'duskward.solo.frameRate.v1',
  y = (e) => 'duskward.solo.auto.v2.' + e
function h(e, r) {
  try {
    return e.localStorage.getItem(r)
  } catch {
    return null
  }
}
function m(e, r, s) {
  try {
    e.localStorage.setItem(r, s)
  } catch {}
}
function S(e = globalThis) {
  let r = new Set(),
    s = new URLSearchParams(e.location?.search).get('quality'),
    l = s === 'auto' || u(s) !== 'auto',
    n = u(l ? s : h(e, g)),
    i = h(e, x) === 'native' ? 'native' : 'balanced'
  function o(t) {
    if (!(u(t) !== t || (!l && t === n))) {
      if (l && e.location?.href) {
        let a = new URL(e.location.href)
        a.searchParams.delete('quality')
        try {
          e.history.replaceState(e.history.state, '', a)
        } catch {}
      }
      ;((l = !1), (n = t), m(e, g, t))
      for (let a of r) a(t)
    }
  }
  return {
    get value() {
      return n
    },
    select: o,
    get frameRate() {
      return i
    },
    selectFrameRate(t) {
      t === i || (t !== 'balanced' && t !== 'native') || ((i = t), m(e, x, t))
    },
    subscribe(t) {
      return (r.add(t), () => r.delete(t))
    },
    recall(t) {
      try {
        return JSON.parse(h(e, y(t)))
      } catch {
        return null
      }
    },
    remember(t, a) {
      !l && n === 'auto' && m(e, y(t), JSON.stringify(a))
    },
  }
}
var graphicsSettings = S(globalThis.window ?? {})
export { graphicsPresets, resolveGraphics, graphicsSettings }
