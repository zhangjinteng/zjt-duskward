function pixelScale(e, n, t, c, o = 1) {
  let r = o * Math.min(t, Math.sqrt(c / (e * n)))
  return {
    width: Math.max(2, Math.round(e * r)),
    height: Math.max(2, Math.round(n * r)),
  }
}
function observeViewport(e, n, t, c, o, r) {
  let i = 1,
    s = !0,
    u = !1,
    a = 0,
    f = 0,
    v = 0,
    w = () => {
      s = !0
    },
    b = new ResizeObserver(w)
  b.observe(e)
  let p = [
    [window.visualViewport, 'resize'],
    [window, 'resize'],
    [window, 'orientationchange'],
    [window, 'pageshow'],
    [document, 'fullscreenchange'],
    [document, 'webkitfullscreenchange'],
    [document, 'visibilitychange'],
    [e, 'webglcontextrestored'],
  ]
  for (let [l, d] of p) l?.addEventListener(d, w)
  function k(l = !1) {
    if (((u ||= l), !s && !u && a === window.devicePixelRatio)) return !1
    let { width: d, height: m } = e.getBoundingClientRect()
    if (!(d > 0 && m > 0)) return !1
    ;((s = !1), (a = window.devicePixelRatio))
    let { width: h, height: g } = pixelScale(d, m, a, o, i),
      E = d / m,
      F = E !== n.aspect
    F && ((n.aspect = E), n.updateProjectionMatrix())
    let x = f !== h || v !== g
    return !x && !u
      ? F
      : (x && t.setSize(h, g, !1),
        c.setSize(h, g),
        (u = !1),
        (f = h),
        (v = g),
        r && (r.title = h + ' \xD7 ' + g),
        !0)
  }
  return {
    sync: k,
    dispose() {
      b.disconnect()
      for (let [l, d] of p) l?.removeEventListener(d, w)
    },
    setPixelLimit(l) {
      o !== l && ((o = l), w())
    },
    scale() {
      return ((i = i === 1 ? 0.75 : i === 0.75 ? 0.5 : 1), w(), i)
    },
  }
}
function watchOrientation(e, n) {
  let t = document.documentElement,
    c = () => !!(document.fullscreenElement || document.webkitFullscreenElement),
    o = () =>
      !!(
        (document.fullscreenEnabled !== !1 && t.requestFullscreen) ||
        (document.webkitFullscreenEnabled !== !1 && t.webkitRequestFullscreen)
      ),
    r = window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)'),
    i =
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  function s() {
    let a = c(),
      f = a ? 'Exit fullscreen' : '全屏'
    ;((e.hidden = !a && (r.matches || navigator.standalone === !0 || (!o() && !i))),
      (e.title = f),
      e.setAttribute('aria-label', f),
      e.setAttribute('aria-pressed', String(a)))
  }
  async function u() {
    try {
      c()
        ? document.exitFullscreen
          ? await document.exitFullscreen()
          : await document.webkitExitFullscreen()
        : t.requestFullscreen && document.fullscreenEnabled !== !1
          ? await t.requestFullscreen({
              navigationUI: 'hide',
            })
          : t.webkitRequestFullscreen && document.webkitFullscreenEnabled !== !1
            ? await t.webkitRequestFullscreen()
            : n(i)
    } catch {
      c() || n(i)
    }
    s()
  }
  ;((e.onclick = u),
    document.addEventListener('fullscreenchange', s),
    document.addEventListener('webkitfullscreenchange', s),
    r.addEventListener('change', s),
    s())
}
export { pixelScale, observeViewport, watchOrientation }
