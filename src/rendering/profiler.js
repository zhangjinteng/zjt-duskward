// 把渲染统计、设备信息和资源时序整理为性能记录。资源自身大小与网络实际传输字节分别统计。
/** @import * as App from '../../types/index.ts' */
import './gpu-timer.js'
import '../core/exports.ts'
var k = [33.4, 50, 100]
var v = /** @param {number} e */ (e) => Math.round(e * 100) / 100
/**
 * @param {number[]} e
 * @param {number} t
 */
function b(e, t) {
  return e[Math.min(e.length - 1, Math.max(0, Math.ceil(t * e.length) - 1))]
}
/** @param {number[]} e */
function y(e) {
  if (!e.length) return null
  let t = e.toSorted((r, o) => r - o),
    n = e.reduce((r, o) => r + o, 0)
  return {
    count: e.length,
    mean: v(n / e.length),
    median: v(b(t, 0.5)),
    p95: v(b(t, 0.95)),
    p99: v(b(t, 0.99)),
    worst: v(/** @type {number} */ (t.at(-1))),
  }
}
/**
 * @param {App.FrameProfile[]} e
 * @param {"geometries" | "textures" | "programs" | "heap"} t
 */
function T(e, t) {
  let n = e.map((r) => r[t]).filter(/** @type {(n: number | null | undefined) => n is number} */ (Number.isFinite))
  return n.length
    ? {
        start: n[0],
        end: n.at(-1),
        peak: Math.max(...n),
        change: /** @type {number} */ (n.at(-1)) - n[0],
      }
    : null
}
/**
 * @template {string | number | null} V
 * @param {App.FrameProfile[]} e
 * @param {(s:App.FrameProfile) => V} t
 */
function q(e, t) {
  let /** @type {{value:V, frames:number}[]} */ n = []
  for (let r of e) {
    let o = t(r)
    n.at(-1)?.value === o
      ? /** @type {{frames:number}} */ (n.at(-1)).frames++
      : n.push({
          value: o,
          frames: 1,
        })
  }
  return n
}
/** @param {App.FrameProfile[]} e */
function M(e) {
  let t = e.map((r) => r.interval).filter(/** @type {(n: number | null | undefined) => n is number} */ (Number.isFinite)),
    n = /** @param {"cpu" | "gpu" | "calls" | "triangles"} r */ (r) => e.map((o) => o[r]).filter(/** @type {(n: number | null | undefined) => n is number} */ (Number.isFinite))
  return {
    frames: e.length,
    duration: v(t.reduce((r, o) => r + o, 0)),
    interval: y(t),
    hitches: k.map((over) => ({
      over,
      frames: t.filter((o) => o > over).length,
    })),
    cpu: y(n('cpu')),
    gpu: y(n('gpu')),
    calls: y(n('calls')),
    triangles: y(n('triangles')),
    resolutions: q(e, (r) => r.width + 'x' + r.height),
    levels: q(e, (r) => r.level),
    growth: {
      geometries: T(e, 'geometries'),
      textures: T(e, 'textures'),
      programs: T(e, 'programs'),
      heap: T(e, 'heap'),
    },
  }
}
var B = 5e3,
  N = 2048,
  R = /** @param {number} e */ (e) => Math.round(e * 100) / 100
/**
 * @param {Partial<App.FrameState>} e
 * @param {App.ProfileGraphics | undefined} t
 * @param {string} n
 */
function P(e, t, n) {
  return (
    (e.preset = t?.preset ?? n),
    (e.level = t?.level ?? null),
    (e.pixels = t?.tier?.pixels ?? null),
    (e.visible = globalThis.document ? document.visibilityState === 'visible' : null),
    (e.focused = globalThis.document?.hasFocus?.() ?? null),
    e
  )
}
/**
 * @param {App.TargetSample[]} e
 * @param {App.ProfileGraphics | undefined} t
 * @param {App.RenderSample} n
 * @param {boolean} r
 */
function U(e, t, n, r) {
  if (!t?.readTargets) return
  let o = e.at(-1),
    { width, height, level } = n,
    preset = t.preset
  if (o && !r && o.level === level && o.preset === preset && o.canvas[0] === width && o.canvas[1] === height) {
    o.frames++
    return
  }
  e.push({
    frame: o ? o.frame + o.frames : 0,
    frames: 1,
    level,
    preset,
    canvas: [width, height],
    requested: {
      ...t.tier,
    },
    ...t.readTargets(),
  })
}
/**
 * @param {import('../../types/index.ts').ProfileGraphics | undefined} graphics
 * @param {boolean} [t]
 */
function renderStats(graphics, t = !0) {
  let /** @type {App.RendererStats | null} */ n = null,
    /** @type {App.RendererStats | undefined} */ r
  function o() {
    if (!t) return
    let /** @type {App.RendererStats | undefined} */ info = graphics?.renderer?.info
    ;(info?.autoReset && ((n = info), (info.autoReset = !1)), n?.reset())
  }
  /**
   * @param {import('../../types/index.ts').RenderSample} [l]
   * @param {import('../../types/index.ts').TargetSample[]} [i]
   */
  function a(l, i) {
    if (
      (n && (n.autoReset = !0),
      l &&
        t &&
        ((l.calls = n?.render.drawCalls ?? n?.render.calls ?? null),
        (l.triangles = n?.render.triangles ?? null)),
      (n = null),
      !l)
    )
      return
    let /** @type {App.RendererStats | undefined} */ info = graphics?.renderer?.info
    ;((l.geometries = info?.memory?.geometries ?? null),
      (l.textures = info?.memory?.textures ?? null),
      (l.programs = info?.programs?.length ?? info?.memory?.programs ?? null),
      info?.memory?.total != null && (l.rendererBytes = info.memory.total),
      U(/** @type {App.TargetSample[]} */ (i), graphics, l, info !== r),
      (r = info))
  }
  return {
    begin: o,
    end: a,
  }
}
/**
 * @param {import('../../types/index.ts').BackendRenderer | null | undefined} canvas
 * @returns {string | null}
 */
function localRenderer(canvas) {
  if (!canvas || !['localhost', '127.0.0.1', '[::1]'].includes(globalThis.location?.hostname)) return null
  if (canvas.isWebGPURenderer) return 'WebGPU \xB7 ' + (/** @type {typeof canvas.backend & {device:GPUDevice}} */ (canvas.backend).device.adapterInfo?.architecture || 'unknown')
  let context = canvas.getContext?.()
  if (!context) return null
  let extension = context.getExtension('WEBGL_debug_renderer_info')
  return context.getParameter(extension?.UNMASKED_RENDERER_WEBGL ?? context.RENDERER)
}
/** @param {App.FrameProfile[]} e */
function L(e) {
  let /** @type {(App.FrameState & {frames:number})[]} */ t = []
  for (let { preset, level, pixels, visible, focused } of e) {
    let i = t.at(-1)
    i && i.preset === preset && i.level === level && i.pixels === pixels && i.visible === visible && i.focused === focused
      ? i.frames++
      : t.push({
          preset,
          level,
          pixels,
          visible,
          focused,
          frames: 1,
        })
  }
  return t
}
/**
 * @param {App.FrameProfile[]} e
 * @param {App.ProfileHeader} t
 * @param {number} window
 * @param {App.TargetSample[]} renderTargets
 */
function W(e, t, window, renderTargets) {
  let {
    frames,
    duration,
    interval,
    cpu,
    gpu,
    calls,
    triangles,
    hitches,
    resolutions,
    growth,
  } = M(e)
  if (!interval || !duration) return
  let g = e.map((u) => u.interval).filter(/** @type {(n: number | null | undefined) => n is number} */ (Number.isFinite)),
    E = g.sort((u, x) => x - u).slice(0, Math.ceil(g.length / 100)),
    S = E.reduce((u, x) => u + x, 0),
    w = e
      .map((u) => u.gap)
      .filter(/** @type {(n: number | null | undefined) => n is number} */ (Number.isFinite))
      .sort((u, x) => u - x),
    c = {
      ...t,
      qualityRequest: /** @type {App.FrameProfile} */ (e.at(-1)).preset,
      states: L(e),
      renderTargets,
      window,
      frames,
      durationMs: duration,
      fps: R((1e3 * interval.count) / duration),
      onePercentLow: R((1e3 * E.length) / S),
      intervalMs: interval,
      cpuMs: cpu,
      betweenFramesMs: {
        median: R(b(w, 0.5)),
        p95: R(b(w, 0.95)),
        worst: R(/** @type {number} */ (w.at(-1))),
      },
      gpuMs: gpu,
      calls,
      triangles,
      over16_7ms: g.filter((u) => u > 16.7).length,
      overDoubleMedian: g.filter((u) => u > interval.median * 2).length,
      hitches,
      resolutions,
      devicePixelRatio: globalThis.devicePixelRatio ?? null,
      heapBytes: performance.memory?.usedJSHeapSize ?? null,
      growth,
    }
  console.info('Solo profile ' + JSON.stringify(c))
}
/**
 * @param {Pick<HTMLCanvasElement, "width" | "height">} e
 * @param {Pick<import('../../types/index.ts').Fight, "boss" | "tier" | "weapon">} t
 * @param {string} [screen]
 * @param {import('../../types/index.ts').ProfileGraphics} [graphics]
 */
function createProfile(e, t, screen = 'combat', graphics) {
  let o = {
      screen,
      scene: graphics?.scene ?? (screen === 'combat' ? t.boss.id : screen),
      boss: t.boss.id,
      difficulty: t.tier,
      weapon: t.weapon,
      qualityRequest:
        graphics?.preset ?? (new URLSearchParams(globalThis.location?.search).get('quality') || 'auto'),
      userAgent: globalThis.navigator?.userAgent ?? null,
      renderer: localRenderer(graphics?.renderer),
    },
    entriesByType = /** @type {PerformanceResourceTiming[]} */ (performance.getEntriesByType('resource'))
  console.info(
    'Solo load ' +
      JSON.stringify({
        ...o,
        ...P({}, graphics, o.qualityRequest),
        resources: entriesByType.length,
        bytes: entriesByType.reduce((c, u) => c + u.encodedBodySize, 0),
        transferBytes: entriesByType.reduce((c, u) => c + u.transferSize, 0),
      }),
  )
  let /** @type {App.FrameProfile[]} */ l = Array.from(
      {
        length: N,
      },
      () => ({
        interval: null,
        gap: null,
        cpu: 0,
        gpu: null,
        width: 0,
        height: 0,
        level: null,
        pixels: null,
        preset: null,
        visible: null,
        focused: null,
        calls: null,
        triangles: null,
        geometries: null,
        textures: null,
        programs: null,
      }),
    ),
    i = 0,
    s = 0,
    m = null,
    /** @type {number | null} */ f = null,
    /** @type {number | null} */ p = null,
    /** @type {number | null} */ d = null,
    /** @type {App.TargetSample[]} */ h = [],
    g = renderStats(graphics)
  function E() {
    ;(g.end(), (i = s = 0), (h.length = 0), (m = f = p = d = null))
  }
  function S(c = performance.now()) {
    ;((d = c), P(l[i], graphics, o.qualityRequest), g.begin())
  }
  function w() {
    if (d === null) return
    let c = l[i++]
    ;((c.interval = f === null ? null : d - f),
      (c.gap = p === null ? null : Math.max(0, d - p)),
      (p = performance.now()),
      (c.cpu = p - d))
    let gpuMs = graphics?.gpuMs
    ;((c.gpu = /** @type {(n: number | null | undefined) => n is number} */ (Number.isFinite)(gpuMs) && gpuMs >= 0 ? gpuMs : null),
      (c.width = e.width),
      (c.height = e.height),
      g.end(c, h),
      (m ??= d),
      (f = d),
      (d = null),
      !(f - m < B && i < N) && (W(l.slice(0, i), o, ++s, h), (h.length = 0), (m = f), (i = 0)))
  }
  return {
    begin: S,
    end: w,
    reset: E,
  }
}
export { createProfile, localRenderer, renderStats }
