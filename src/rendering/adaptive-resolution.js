// 结合帧间隔、提交耗时和可用的 GPU 计时调整分辨率。重置后忽略旧批次的异步结果，避免误降档。
/** @import * as App from '../../types/index.ts' */
import { createGpuTimer } from './gpu-timer.js'
import { graphicsSettings } from '../config/graphics.ts'
import { pixelScale } from './viewport.js'
var frameBudgetMs = 16.666666666666668
function createFrameSampler({ high = 0, detailScale = 1 } = {}) {
  let /** @type {number} */ a,
    /** @type {number} */ s,
    /** @type {number} */ h,
    /** @type {number} */ S,
    d = frameBudgetMs,
    /** @type {number} */ r,
    /** @type {number} */ e,
    /** @type {number} */ c,
    /** @type {number} */ x,
    /** @type {number} */ M,
    /** @type {number} */ m,
    /** @type {number} */ l,
    /** @type {number} */ N,
    /** @type {number} */ f,
    /** @type {number} */ y,
    /** @type {number} */ b,
    /** @type {number} */ E,
    F = 0,
    /** @type {number} */ W,
    /** @type {number} */ B
  function q() {
    ;((h = S = 0), (r = e = c = x = M = m = 0), (l = N = f = y = 0))
  }
  function p() {
    ;(q(), (a = s = 0), (b = E = W = 0), (B = 2))
  }
  p()
  /**
   * @param {number} P
   * @param {number} w
   * @param {number | null} T
   * @param {number} v
   * @param {number} J
   */
  function I(P, w, T, v, J, L = !1, C = frameBudgetMs) {
    if (!(P > 0 && P < 180)) return (p(), 0)
    if (B > 0) return (B--, 0)
    if (
      ((e += Math.min(60, P)),
      r++,
      (S += w),
      P > 20 && c++,
      P > frameBudgetMs * 1.1 && x++,
      Math.abs(P - 2 * frameBudgetMs) < frameBudgetMs * 0.2 && m++,
      w > frameBudgetMs * 0.8 && M++,
      T != null && (l++, (h += T), T > frameBudgetMs * 0.94 && N++, T < frameBudgetMs * 0.85 && y++, T < frameBudgetMs * 0.68 && f++),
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
    v === high && (d = Math.min(a ? d : frameBudgetMs, D))
    let V = l >= Math.max(4, r / 16),
      t = Math.min(d, C),
      o = (h / l) * (C < d ? detailScale : 1)
    a = U && !L && !j && V && D < d * 1.05 && S / r < t * 0.65 && o < t * 0.48 ? a + e : 0
    let A = K || D > d * 1.08 || !V || h / l > t * 0.8
    if (((s = v < high && !L && A ? s + 1 : 0), q(), v < J && (s >= 2 || (b && (Q || b >= 2 || L)))))
      return ((F = 14e3), p(), 1)
    let z = v > high ? E >= 9e3 : a >= 5100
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
/** @type {{high:number, medium:number, low:number, auto?: undefined}} */
var u = {
  high: 1,
  medium: 3,
  low: 4,
}
/** @param {{detail: number, samples: number, fxaa: boolean, lowShadow: number}} options */
function Y({ detail, samples, fxaa, lowShadow }) {
  let h = {
    shadow: 2048,
    bloom: !0,
    fxaa,
    samples,
  }
  return [
    {
      ...h,
      pixels: detail,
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
      fxaa,
      samples: 0,
    },
    {
      pixels: 960 * 540,
      shadow: lowShadow,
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
/**
 * @param {Pick<Window, "innerWidth" | "innerHeight" | "devicePixelRatio">} browser
 * @param {string} renderer2
 */
function Z(browser, renderer2) {
  return {
    width: browser.innerWidth,
    height: browser.innerHeight,
    ratio: browser.devicePixelRatio,
    renderer: renderer2,
  }
}
/**
 * @param {ReturnType<typeof Z> | null | undefined} graphics
 * @param {ReturnType<typeof Z>} graphics2
 */
function ne(graphics, graphics2) {
  return (
    graphics != null &&
    graphics.renderer === graphics2.renderer &&
    graphics.ratio === graphics2.ratio &&
    Math.abs(graphics.width - graphics2.width) < graphics.width * 0.2 &&
    Math.abs(graphics.height - graphics2.height) < graphics.height * 0.2
  )
}
/**
 * @param {import('../../types/index.ts').GraphicsScene} scene
 * @returns {import('../../types/index.ts').ResolutionController}
 */
function createResolutionController(scene, browser = globalThis, a = graphicsSettings) {
  let s = oe[scene],
    frameSampler = createFrameSampler({
      high: u.high,
      detailScale: s[0].pixels / s[u.high].pixels,
    }),
    S = new URLSearchParams(browser.location?.search).get('profile') === '1',
    d = browser.matchMedia?.('(pointer: coarse)').matches ? u.medium : u.high,
    r = a.value,
    level2 = u[r] ?? d,
    c = level2,
    x = !1,
    /** @type {App.BackendRenderer} */ canvas,
    /** @type {App.HighQualityTimer | null} */ m,
    /** @type {number | null} */ l,
    /** @type {() => void} */ N,
    /** @type {ReturnType<typeof Z>} */ graphics,
    /** @type {number | null} */ y,
    /** @type {number | null} */ b,
    /** @type {number} */ E,
    /** @type {number | undefined} */ F,
    W = 0,
    B = 0,
    q = !1,
    p = !1,
    /** @type {number} */ I,
    /** @type {number} */ P
  function w() {
    ;((b = l = null), B++, frameSampler.reset())
  }
  function T() {
    ;((r = a.value), (p = !1))
    // A cache miss or a stale record is discarded by the level and viewport checks below.
    let t = /** @type {App.ResolutionRecord | null} */ (a.recall(scene))
    ;((x = !m || d !== u.high),
      (y = Number.isInteger(t?.level) && /** @type {App.ResolutionRecord} */ (t).level >= u.high && s[/** @type {App.ResolutionRecord} */ (t).level] && ne(t, graphics) ? /** @type {App.ResolutionRecord} */ (t).level : null),
      (c = u[r] ?? y ?? d),
      w())
  }
  let /** @type {{width: number, height: number} | undefined} */ v
  /**
   * @param {number} width
   * @param {number} height
   */
  function J(width, height) {
    ;(width === v?.width && height === v.height) ||
      ((v = {
        width,
        height,
      }),
      w())
  }
  function L() {
    q = !0
  }
  function C() {
    // Only WebGL2 renderers install this context-restoration callback.
    let context = /** @type {WebGL2RenderingContext} */ (canvas.getContext())
    ;((m = createGpuTimer(context)), (graphics = Z(browser, context.getParameter(context.RENDERER))), T())
  }
  /**
   * @param {App.BackendRenderer} t
   * @param {() => void} [o]
   * @param {Parameters<App.ResolutionController["connect"]>[2]} [g]
   */
  function G(t, o, g) {
    ;((canvas = t),
      g ? ((m = g.timer), (graphics = Z(browser, g.name)), T()) : C(),
      (level2 = c),
      browser.addEventListener('resize', L),
      g || canvas.domElement.addEventListener('webglcontextrestored', C),
      (N = a.subscribe(() => {
        ;(T(), o?.())
      })))
  }
  function O() {
    if (q || graphics.ratio !== browser.devicePixelRatio) {
      ;(w(), (q = !1))
      let t = Z(browser, graphics.renderer)
      ne(graphics, t) || ((graphics = t), T())
    }
    if (level2 !== c) return ((level2 = c), w(), s[level2])
  }
  /**
   * @param {number} t
   * @param {number} gpu
   * @param {App.GpuSample | null} [g]
   */
  function j(t, gpu, g) {
    !Number.isFinite(gpu) || gpu <= 0 || gpu >= 500 || (g && (g.gpu = gpu), t === B && (l = gpu))
  }
  function K() {
    ;((p = r === 'auto'), (P = 0), w())
  }
  function H() {
    ;((p = !1), w())
  }
  /** @param {number} [t] */
  function U(t) {
    ;(!S && r !== 'auto') ||
      ((F = t),
      (l = null),
      (E = browser.performance.now()),
      p && !P && (I = E),
      m && (m.pending && m.collect(j), (p || S || W++ % 6 === 0) && m.pending < 4 && m.begin()))
  }
  /** @param {number} t */
  function Q(t) {
    let o = level2 + t
    if (o < u.high && x) return level2
    if (o >= u.medium || level2 >= u.medium) return o
    let domElement = canvas.domElement,
      A = v?.width ?? domElement.clientWidth,
      z = v?.height ?? domElement.clientHeight,
      _ = scene === 'classes' ? Math.min(2, graphics.ratio) : graphics.ratio,
      $ = pixelScale(A, z, _, s[level2].pixels)
    for (; o >= 0 && o < u.medium;) {
      let k = pixelScale(A, z, _, s[o].pixels)
      if ($.width !== k.width || $.height !== k.height) return o
      o += t
    }
    return t > 0 ? u.medium : u.high
  }
  /** @param {App.GpuSample | null} [t] */
  function D(t) {
    if ((m?.end(B, t), r !== 'auto')) return
    if (browser.document.hidden) {
      H()
      return
    }
    // The first frame's interval is discarded by the null check on b below.
    let o = E - /** @type {number} */ (b),
      g = b == null
    b = E
    let A = browser.performance.now()
    if (!g && o > 50 && l == null && browser.document.hasFocus?.() === !1) w()
    else if (!g) {
      let z = frameSampler.sample(o, A - E, l, level2, s.length - 1, p, F)
      ;(z && (z > 0 && level2 < u.high && (x = !0), (c = Q(z))),
        frameSampler.stable &&
          level2 >= u.high &&
          y !== level2 &&
          ((y = level2),
          a.remember(scene, {
            ...graphics,
            level: level2,
          })))
    }
    p && (++P >= se || A - I >= re || level2 !== c) && H()
  }
  function V() {
    ;(N?.(),
      browser.removeEventListener('resize', L),
      canvas.domElement.removeEventListener('webglcontextrestored', C),
      m?.dispose())
  }
  return {
    scene,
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
      return level2
    },
    get tier() {
      return s[level2]
    },
    get preset() {
      return r
    },
    get frameRate() {
      return a.frameRate
    },
    get renderer() {
      return canvas
    },
    get gpuMs() {
      return l
    },
    get probing() {
      return p
    },
  }
}
/**
 * @param {{ graphics: import('../../types/index.ts').ResolutionController, sync(): void, redraw(): void }} i
 * @param {() => boolean} n
 * @returns {Promise<void> | undefined}
 */
function warmRenderer(i, n, browser = globalThis) {
  let { graphics } = i
  if (!(graphics.preset !== 'auto' || !n()))
    return new Promise((h, S) => {
      let /** @type {number} */ d
      graphics.startProbe()
      let r = browser.setTimeout(e, re)
      /** @param {Parameters<typeof S>[0]} [x] */
      function e(x) {
        ;(browser.clearTimeout(r), browser.cancelAnimationFrame(d), graphics.stopProbe(), x ? S(x) : h())
      }
      function c() {
        try {
          if (!n() || graphics.preset !== 'auto') return e()
          if ((i.sync(), graphics.begin(), i.redraw(), graphics.end(), !graphics.probing)) return (i.sync(), e())
          d = browser.requestAnimationFrame(c)
        } catch (x) {
          e(x)
        }
      }
      d = browser.requestAnimationFrame(c)
    })
}
export { createResolutionController, warmRenderer }
