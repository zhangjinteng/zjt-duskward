import './gpu-timer.js'
import '../core/exports.js'
var k = [33.4, 50, 100]
var v = (e) => Math.round(e * 100) / 100
function b(e, t) {
  return e[Math.min(e.length - 1, Math.max(0, Math.ceil(t * e.length) - 1))]
}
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
    worst: v(t.at(-1)),
  }
}
function T(e, t) {
  let n = e.map((r) => r[t]).filter(Number.isFinite)
  return n.length
    ? {
        start: n[0],
        end: n.at(-1),
        peak: Math.max(...n),
        change: n.at(-1) - n[0],
      }
    : null
}
function q(e, t) {
  let n = []
  for (let r of e) {
    let o = t(r)
    n.at(-1)?.value === o
      ? n.at(-1).frames++
      : n.push({
          value: o,
          frames: 1,
        })
  }
  return n
}
function M(e) {
  let t = e.map((r) => r.interval).filter(Number.isFinite),
    n = (r) => e.map((o) => o[r]).filter(Number.isFinite)
  return {
    frames: e.length,
    duration: v(t.reduce((r, o) => r + o, 0)),
    interval: y(t),
    hitches: k.map((r) => ({
      over: r,
      frames: t.filter((o) => o > r).length,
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
  R = (e) => Math.round(e * 100) / 100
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
function U(e, t, n, r) {
  if (!t?.readTargets) return
  let o = e.at(-1),
    { width: a, height: l, level: i } = n,
    s = t.preset
  if (o && !r && o.level === i && o.preset === s && o.canvas[0] === a && o.canvas[1] === l) {
    o.frames++
    return
  }
  e.push({
    frame: o ? o.frame + o.frames : 0,
    frames: 1,
    level: i,
    preset: s,
    canvas: [a, l],
    requested: {
      ...t.tier,
    },
    ...t.readTargets(),
  })
}
function renderStats(e, t = !0) {
  let n = null,
    r
  function o() {
    if (!t) return
    let l = e?.renderer?.info
    ;(l?.autoReset && ((n = l), (l.autoReset = !1)), n?.reset())
  }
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
    let s = e?.renderer?.info
    ;((l.geometries = s?.memory?.geometries ?? null),
      (l.textures = s?.memory?.textures ?? null),
      (l.programs = s?.programs?.length ?? s?.memory?.programs ?? null),
      s?.memory?.total != null && (l.rendererBytes = s.memory.total),
      U(i, e, l, s !== r),
      (r = s))
  }
  return {
    begin: o,
    end: a,
  }
}
function localRenderer(e) {
  if (!e || !['localhost', '127.0.0.1', '[::1]'].includes(globalThis.location?.hostname)) return null
  if (e.isWebGPURenderer) return 'WebGPU \xB7 ' + (e.backend.device.adapterInfo?.architecture || 'unknown')
  let t = e.getContext?.()
  if (!t) return null
  let n = t.getExtension('WEBGL_debug_renderer_info')
  return t.getParameter(n?.UNMASKED_RENDERER_WEBGL ?? t.RENDERER)
}
function L(e) {
  let t = []
  for (let { preset: n, level: r, pixels: o, visible: a, focused: l } of e) {
    let i = t.at(-1)
    i && i.preset === n && i.level === r && i.pixels === o && i.visible === a && i.focused === l
      ? i.frames++
      : t.push({
          preset: n,
          level: r,
          pixels: o,
          visible: a,
          focused: l,
          frames: 1,
        })
  }
  return t
}
function W(e, t, n, r) {
  let {
    frames: o,
    duration: a,
    interval: l,
    cpu: i,
    gpu: s,
    calls: m,
    triangles: f,
    hitches: p,
    resolutions: d,
    growth: h,
  } = M(e)
  if (!l || !a) return
  let g = e.map((u) => u.interval).filter(Number.isFinite),
    E = g.sort((u, x) => x - u).slice(0, Math.ceil(g.length / 100)),
    S = E.reduce((u, x) => u + x, 0),
    w = e
      .map((u) => u.gap)
      .filter(Number.isFinite)
      .sort((u, x) => u - x),
    c = {
      ...t,
      qualityRequest: e.at(-1).preset,
      states: L(e),
      renderTargets: r,
      window: n,
      frames: o,
      durationMs: a,
      fps: R((1e3 * l.count) / a),
      onePercentLow: R((1e3 * E.length) / S),
      intervalMs: l,
      cpuMs: i,
      betweenFramesMs: {
        median: R(b(w, 0.5)),
        p95: R(b(w, 0.95)),
        worst: R(w.at(-1)),
      },
      gpuMs: s,
      calls: m,
      triangles: f,
      over16_7ms: g.filter((u) => u > 16.7).length,
      overDoubleMedian: g.filter((u) => u > l.median * 2).length,
      hitches: p,
      resolutions: d,
      devicePixelRatio: globalThis.devicePixelRatio ?? null,
      heapBytes: performance.memory?.usedJSHeapSize ?? null,
      growth: h,
    }
  console.info('Solo profile ' + JSON.stringify(c))
}
function createProfile(e, t, n = 'combat', r) {
  let o = {
      screen: n,
      scene: r?.scene ?? (n === 'combat' ? t.boss.id : n),
      boss: t.boss.id,
      difficulty: t.tier,
      weapon: t.weapon,
      qualityRequest:
        r?.preset ?? (new URLSearchParams(globalThis.location?.search).get('quality') || 'auto'),
      userAgent: globalThis.navigator?.userAgent ?? null,
      renderer: localRenderer(r?.renderer),
    },
    a = performance.getEntriesByType('resource')
  console.info(
    'Solo load ' +
      JSON.stringify({
        ...o,
        ...P({}, r, o.qualityRequest),
        resources: a.length,
        bytes: a.reduce((c, u) => c + u.encodedBodySize, 0),
        transferBytes: a.reduce((c, u) => c + u.transferSize, 0),
      }),
  )
  let l = Array.from(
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
    f = null,
    p = null,
    d = null,
    h = [],
    g = renderStats(r)
  function E() {
    ;(g.end(), (i = s = 0), (h.length = 0), (m = f = p = d = null))
  }
  function S(c = performance.now()) {
    ;((d = c), P(l[i], r, o.qualityRequest), g.begin())
  }
  function w() {
    if (d === null) return
    let c = l[i++]
    ;((c.interval = f === null ? null : d - f),
      (c.gap = p === null ? null : Math.max(0, d - p)),
      (p = performance.now()),
      (c.cpu = p - d))
    let u = r?.gpuMs
    ;((c.gpu = Number.isFinite(u) && u >= 0 ? u : null),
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
