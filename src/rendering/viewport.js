// 根据容器尺寸、像素比和像素预算计算实际绘制尺寸。尺寸变化时同步相机投影和后处理目标。
/**
 * @param {number} width
 * @param {number} height
 * @param {number} pixelRatio
 * @param {number} maxPixels
 * @param {number} [scale]
 */
function pixelScale(width, height, pixelRatio, maxPixels, scale = 1) {
  let factor = scale * Math.min(pixelRatio, Math.sqrt(maxPixels / (width * height)))
  return {
    width: Math.max(2, Math.round(width * factor)),
    height: Math.max(2, Math.round(height * factor)),
  }
}
/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ aspect: number, updateProjectionMatrix(): void }} camera
 * @param {{ setSize(width: number, height: number, updateStyle: boolean): void }} renderer
 * @param {{ setSize(width: number, height: number): void }} resize
 * @param {number} maxPixels
 * @param {Pick<HTMLElement, "title"> | null} [options]
 */
function observeViewport(canvas, camera, renderer, resize, maxPixels, options) {
  let scale = 1,
    dirty = !0,
    force = !1,
    lastRatio = 0,
    lastWidth = 0,
    lastHeight = 0,
    invalidate = () => {
      dirty = !0
    },
    observer = new ResizeObserver(invalidate)
  observer.observe(canvas)
  /** @type {[EventTarget | null, string][]} */
  let listeners = [
    [window.visualViewport, 'resize'],
    [window, 'resize'],
    [window, 'orientationchange'],
    [window, 'pageshow'],
    [document, 'fullscreenchange'],
    [document, 'webkitfullscreenchange'],
    [document, 'visibilitychange'],
    [canvas, 'webglcontextrestored'],
  ]
  for (let [l, d] of listeners) l?.addEventListener(d, invalidate)
  function k(l = !1) {
    if (((force ||= l), !dirty && !force && lastRatio === window.devicePixelRatio)) return !1
    let { width, height } = canvas.getBoundingClientRect()
    if (!(width > 0 && height > 0)) return !1
    ;((dirty = !1), (lastRatio = window.devicePixelRatio))
    let { width: width2, height: height2 } = pixelScale(width, height, lastRatio, maxPixels, scale),
      aspect = width / height,
      F = aspect !== camera.aspect
    F && ((camera.aspect = aspect), camera.updateProjectionMatrix())
    let x = lastWidth !== width2 || lastHeight !== height2
    return !x && !force
      ? F
      : (x && renderer.setSize(width2, height2, !1),
        resize.setSize(width2, height2),
        (force = !1),
        (lastWidth = width2),
        (lastHeight = height2),
        options && (options.title = width2 + ' \xD7 ' + height2),
        !0)
  }
  return {
    sync: k,
    dispose() {
      observer.disconnect()
      for (let [l, d] of listeners) l?.removeEventListener(d, invalidate)
    },
    /** @param {number} l */
    setPixelLimit(l) {
      maxPixels !== l && ((maxPixels = l), invalidate())
    },
    scale() {
      return ((scale = scale === 1 ? 0.75 : scale === 0.75 ? 0.5 : 1), invalidate(), scale)
    },
  }
}
/**
 * @param {HTMLElement} geometry
 * @param {(isIOS: boolean) => void} n
 */
function watchOrientation(geometry, n) {
  /** @type {Partial<Pick<HTMLElement,"requestFullscreen"|"webkitRequestFullscreen">>} */
  let documentElement = document.documentElement,
    c = () => !!(document.fullscreenElement || document.webkitFullscreenElement),
    o = () =>
      !!(
        (document.fullscreenEnabled !== !1 && documentElement.requestFullscreen) ||
        (document.webkitFullscreenEnabled !== !1 && documentElement.webkitRequestFullscreen)
      ),
    r = window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)'),
    i =
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  function s() {
    let a = c(),
      title = a ? 'Exit fullscreen' : '全屏'
    ;((geometry.hidden = !a && (r.matches || navigator.standalone === !0 || (!o() && !i))),
      (geometry.title = title),
      geometry.setAttribute('aria-label', title),
      geometry.setAttribute('aria-pressed', String(a)))
  }
  async function u() {
    try {
      c()
        ? document.exitFullscreen
          ? await document.exitFullscreen()
          : await /** @type {NonNullable<Document["webkitExitFullscreen"]>} */ (document.webkitExitFullscreen)()
        : documentElement.requestFullscreen && document.fullscreenEnabled !== !1
          ? await documentElement.requestFullscreen({
              navigationUI: 'hide',
            })
          : documentElement.webkitRequestFullscreen && document.webkitFullscreenEnabled !== !1
            ? await documentElement.webkitRequestFullscreen()
            : n(i)
    } catch {
      c() || n(i)
    }
    s()
  }
  ;((geometry.onclick = u),
    document.addEventListener('fullscreenchange', s),
    document.addEventListener('webkitfullscreenchange', s),
    r.addEventListener('change', s),
    s())
}
export { pixelScale, observeViewport, watchOrientation }
