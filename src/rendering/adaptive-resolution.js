import { createGpuTimer } from './gpu-timer.js'
import { graphicsSettings } from '../config/graphics.js'
import { pixelScale } from './viewport.js'
var R = 16.666666666666668
function ie({ high: i = 0, detailScale: n = 1 } = {}) {
  let a,
    s,
    h,
    S,
    d = R,
    r,
    e,
    c,
    x,
    M,
    m,
    l,
    N,
    f,
    y,
    b,
    E,
    F = 0,
    W,
    B
  function q() {
    ;((h = S = 0), (r = e = c = x = M = m = 0), (l = N = f = y = 0))
  }
  function p() {
    ;(q(), (a = s = 0), (b = E = W = 0), (B = 2))
  }
  p()
  function I(P, w, T, v, J, L = !1, C = R) {
    if (!(P > 0 && P < 180)) return (p(), 0)
    if (B > 0) return (B--, 0)
    if (
      ((e += Math.min(60, P)),
      r++,
      (S += w),
      P > 20 && c++,
      P > R * 1.1 && x++,
      Math.abs(P - 2 * R) < R * 0.2 && m++,
      w > R * 0.8 && M++,
      T != null && (l++, (h += T), T > R * 0.94 && N++, T < R * 0.85 && y++, T < R * 0.68 && f++),
      L ? r < 4 : e < 850 || r < 12)
    )
      return 0
    let G = l >= 2,
      O = G && f >= l * 0.75,
      j = m >= r * 0.9 && G && y >= l * 0.9,
      K = !j && (x > r / 2 || (!L && c > r * 0.22)),
      H = K || (G && N > l / 2),
      U = (j || (x <= r * 0.06 && c <= r * 0.035)) && M <= r * 0.06 && (!G || f >= l * 0.9),
      Q = c > r * 0.7 && e / r > 28
    ;((F = Math.max(0, F - e)), (b = H && !O ? b + 1 : 0), (E = U ? E + e : 0), (W = H ? 0 : W + e))
    let D = e / r
    v === i && (d = Math.min(a ? d : R, D))
    let V = l >= Math.max(4, r / 16),
      t = Math.min(d, C),
      o = (h / l) * (C < d ? n : 1)
    a = U && !L && !j && V && D < d * 1.05 && S / r < t * 0.65 && o < t * 0.48 ? a + e : 0
    let A = K || D > d * 1.08 || !V || h / l > t * 0.8
    if (((s = v < i && !L && A ? s + 1 : 0), q(), v < J && (s >= 2 || (b && (Q || b >= 2 || L)))))
      return ((F = 14e3), p(), 1)
    let z = v > i ? E >= 9e3 : a >= 5100
    return v > 0 && !F && z ? ((F = 1e4), p(), -1) : 0
  }
  return {
    sample: I,
    reset: p,
    get stable() {
      return W >= 4200
    },
  }
}
var u = {
  high: 1,
  medium: 3,
  low: 4,
}
function Y({ detail: i, samples: n, fxaa: a, lowShadow: s }) {
  let h = {
    shadow: 2048,
    bloom: !0,
    fxaa: a,
    samples: n,
  }
  return [
    {
      ...h,
      pixels: i,
    },
    {
      ...h,
      pixels: 1920 * 1080,
    },
    {
      ...h,
      pixels: 1600 * 900,
    },
    {
      pixels: 1280 * 720,
      shadow: 1024,
      bloom: !0,
      fxaa: a,
      samples: 0,
    },
    {
      pixels: 960 * 540,
      shadow: s,
      bloom: !1,
      fxaa: !1,
      samples: 0,
    },
  ]
}
var oe = {
    warden: Y({
      detail: 32e5,
      samples: 0,
      fxaa: !0,
      lowShadow: 512,
    }),
    lion: Y({
      detail: 265e4,
      samples: 2,
      fxaa: !1,
      lowShadow: 0,
    }),
    morrow: Y({
      detail: 265e4,
      samples: 0,
      fxaa: !0,
      lowShadow: 512,
    }),
    classes: [
      {
        pixels: 1920 * 1080,
        shadow: 1024,
      },
      {
        pixels: 144e4,
        shadow: 1024,
      },
      {
        pixels: 105e4,
        shadow: 1024,
      },
      {
        pixels: 8e5,
        shadow: 512,
      },
      {
        pixels: 48e4,
        shadow: 256,
      },
    ],
  },
  re = 280,
  se = 12
function Z(i, n) {
  return {
    width: i.innerWidth,
    height: i.innerHeight,
    ratio: i.devicePixelRatio,
    renderer: n,
  }
}
function ne(i, n) {
  return (
    i != null &&
    i.renderer === n.renderer &&
    i.ratio === n.ratio &&
    Math.abs(i.width - n.width) < i.width * 0.2 &&
    Math.abs(i.height - n.height) < i.height * 0.2
  )
}
function createResolutionController(i, n = globalThis, a = graphicsSettings) {
  let s = oe[i],
    h = ie({
      high: u.high,
      detailScale: s[0].pixels / s[u.high].pixels,
    }),
    S = new URLSearchParams(n.location?.search).get('profile') === '1',
    d = n.matchMedia?.('(pointer: coarse)').matches ? u.medium : u.high,
    r = a.value,
    e = u[r] ?? d,
    c = e,
    x = !1,
    M,
    m,
    l,
    N,
    f,
    y,
    b,
    E,
    F,
    W = 0,
    B = 0,
    q = !1,
    p = !1,
    I,
    P
  function w() {
    ;((b = l = null), B++, h.reset())
  }
  function T() {
    ;((r = a.value), (p = !1))
    let t = a.recall(i)
    ;((x = !m || d !== u.high),
      (y = Number.isInteger(t?.level) && t.level >= u.high && s[t.level] && ne(t, f) ? t.level : null),
      (c = u[r] ?? y ?? d),
      w())
  }
  let v
  function J(t, o) {
    ;(t === v?.width && o === v.height) ||
      ((v = {
        width: t,
        height: o,
      }),
      w())
  }
  function L() {
    q = !0
  }
  function C() {
    let t = M.getContext()
    ;((m = createGpuTimer(t)), (f = Z(n, t.getParameter(t.RENDERER))), T())
  }
  function G(t, o, g) {
    ;((M = t),
      g ? ((m = g.timer), (f = Z(n, g.name)), T()) : C(),
      (e = c),
      n.addEventListener('resize', L),
      g || M.domElement.addEventListener('webglcontextrestored', C),
      (N = a.subscribe(() => {
        ;(T(), o?.())
      })))
  }
  function O() {
    if (q || f.ratio !== n.devicePixelRatio) {
      ;(w(), (q = !1))
      let t = Z(n, f.renderer)
      ne(f, t) || ((f = t), T())
    }
    if (e !== c) return ((e = c), w(), s[e])
  }
  function j(t, o, g) {
    !Number.isFinite(o) || o <= 0 || o >= 500 || (g && (g.gpu = o), t === B && (l = o))
  }
  function K() {
    ;((p = r === 'auto'), (P = 0), w())
  }
  function H() {
    ;((p = !1), w())
  }
  function U(t) {
    ;(!S && r !== 'auto') ||
      ((F = t),
      (l = null),
      (E = n.performance.now()),
      p && !P && (I = E),
      m && (m.pending && m.collect(j), (p || S || W++ % 6 === 0) && m.pending < 4 && m.begin()))
  }
  function Q(t) {
    let o = e + t
    if (o < u.high && x) return e
    if (o >= u.medium || e >= u.medium) return o
    let g = M.domElement,
      A = v?.width ?? g.clientWidth,
      z = v?.height ?? g.clientHeight,
      _ = i === 'classes' ? Math.min(2, f.ratio) : f.ratio,
      $ = pixelScale(A, z, _, s[e].pixels)
    for (; o >= 0 && o < u.medium;) {
      let k = pixelScale(A, z, _, s[o].pixels)
      if ($.width !== k.width || $.height !== k.height) return o
      o += t
    }
    return t > 0 ? u.medium : u.high
  }
  function D(t) {
    if ((m?.end(B, t), r !== 'auto')) return
    if (n.document.hidden) {
      H()
      return
    }
    let o = E - b,
      g = b == null
    b = E
    let A = n.performance.now()
    if (!g && o > 50 && l == null && n.document.hasFocus?.() === !1) w()
    else if (!g) {
      let z = h.sample(o, A - E, l, e, s.length - 1, p, F)
      ;(z && (z > 0 && e < u.high && (x = !0), (c = Q(z))),
        h.stable &&
          e >= u.high &&
          y !== e &&
          ((y = e),
          a.remember(i, {
            ...f,
            level: e,
          })))
    }
    p && (++P >= se || A - I >= re || e !== c) && H()
  }
  function V() {
    ;(N?.(),
      n.removeEventListener('resize', L),
      M.domElement.removeEventListener('webglcontextrestored', C),
      m?.dispose())
  }
  return {
    scene: i,
    connect: G,
    setViewport: J,
    reset: w,
    sample: O,
    begin: U,
    end: D,
    dispose: V,
    startProbe: K,
    stopProbe: H,
    get level() {
      return e
    },
    get tier() {
      return s[e]
    },
    get preset() {
      return r
    },
    get frameRate() {
      return a.frameRate
    },
    get renderer() {
      return M
    },
    get gpuMs() {
      return l
    },
    get probing() {
      return p
    },
  }
}
function warmRenderer(i, n, a = globalThis) {
  let { graphics: s } = i
  if (!(s.preset !== 'auto' || !n()))
    return new Promise((h, S) => {
      let d
      s.startProbe()
      let r = a.setTimeout(e, re)
      function e(x) {
        ;(a.clearTimeout(r), a.cancelAnimationFrame(d), s.stopProbe(), x ? S(x) : h())
      }
      function c() {
        try {
          if (!n() || s.preset !== 'auto') return e()
          if ((i.sync(), s.begin(), i.redraw(), s.end(), !s.probing)) return (i.sync(), e())
          d = a.requestAnimationFrame(c)
        } catch (x) {
          e(x)
        }
      }
      d = a.requestAnimationFrame(c)
    })
}
export { createResolutionController, warmRenderer }
