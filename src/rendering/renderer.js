import { makeRematchUrl } from '../core/progress.ts'
import { warmRenderer } from './adaptive-resolution.js'
import { disposeGraphics } from './dispose.js'
function g(r, e, a = globalThis) {
  return ['warden', 'lion'].includes(r.boss.id) && supportsWebGPU(e, a)
}
function supportsWebGPU(r, e = globalThis) {
  if (!e.navigator?.gpu?.requestAdapter) return !1
  let a = r.get('renderer')
  return a ? a === 'webgpu-ultra' : !e.matchMedia?.('(pointer: coarse)').matches
}
function G(r, e) {
  let a = makeRematchUrl(r, e, e.loadout)
  return (a.searchParams.set('renderer', 'fallback'), a)
}
function h(r) {
  return r === 'lion' ? import('./lion-gpu.js') : import('./warden-gpu.js')
}
function preloadRenderer(r, e, a = globalThis, l = h) {
  if (g(r, e, a)) return l(r.boss.id).catch(() => {})
}
async function createRenderer(
  { canvas: r, choice: e, params: a, create: l, available: w, advance: x, load: y = h },
  o = globalThis,
) {
  let s = !0,
    i = !1,
    c
  function C(t) {
    i ||
      ((i = !0),
      (c = t),
      !s &&
        (console.warn('Combat renderer lost, reopening in WebGL', t),
        o.location.replace(G(o.location.href, e))))
  }
  let f = 0
  function p(t) {
    t <= f || ((f = t), x())
  }
  async function u(t) {
    let n = await l(r, t)
    try {
      if ((p(1), n.reset(), n.draw(0, !1), await n.prepare(), p(2), await warmRenderer(n, w, o), t && i))
        throw c ?? new Error('WebGPU device lost during loading')
      return (
        (s = !1),
        {
          canvas: r,
          encounter: n,
        }
      )
    } catch (U) {
      throw (disposeGraphics(n.graphics), U)
    }
  }
  if (!g(e, a, o)) return u()
  try {
    let { createCombatView: t } = await y(e.boss.id)
    return await u((...n) => t(...n, C))
  } catch (t) {
    ;((i = !0), console.warn('WebGPU unavailable, loading WebGL', t))
    let n = r.cloneNode(!1)
    return (r.replaceWith(n), (r = n), u())
  }
}
export { supportsWebGPU, preloadRenderer, createRenderer }
