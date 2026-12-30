// 按设备能力与战斗入口选择后端。初始化失败时先释放资源，再用新的画布尝试回退。
import { makeRematchUrl } from '../core/progress.ts'
import { warmRenderer } from './adaptive-resolution.js'
import { disposeGraphics } from './dispose.js'
function preferWebGPU(choice, params, browser = globalThis) {
  return ['warden', 'lion'].includes(choice.boss.id) && supportsWebGPU(params, browser)
}
function supportsWebGPU(params, browser = globalThis) {
  if (!browser.navigator?.gpu?.requestAdapter) return !1
  let renderer = params.get('renderer')
  return renderer ? renderer === 'webgpu-ultra' : !browser.matchMedia?.('(pointer: coarse)').matches
}
function fallbackURL(href, choice) {
  let url = makeRematchUrl(href, choice, choice.loadout)
  return (url.searchParams.set('renderer', 'fallback'), url)
}
function loadGPUView(bossId) {
  return bossId === 'lion' ? import('./lion-gpu.js') : import('./warden-gpu.js')
}
function preloadRenderer(choice, params, browser = globalThis, load = loadGPUView) {
  if (preferWebGPU(choice, params, browser)) return load(choice.boss.id).catch(() => {})
}
// 准备阶段失去 GPU 时换画布重试。战斗中失去设备时保留对局参数转到 WebGL。
async function createRenderer(
  { canvas, choice, params, create, available, advance, load = loadGPUView },
  browser = globalThis,
) {
  let preparing = !0,
    lost = !1,
    reason
  function onLoss(error) {
    lost ||
      ((lost = !0),
      (reason = error),
      !preparing &&
        (console.warn('Combat renderer lost, reopening in WebGL', error),
        browser.location.replace(fallbackURL(browser.location.href, choice))))
  }
  let progress = 0
  function report(step) {
    step <= progress || ((progress = step), advance())
  }
  async function setup(factory) {
    let encounter = await create(canvas, factory)
    try {
      if ((report(1), encounter.reset(), encounter.draw(0, !1), await encounter.prepare(), report(2), await warmRenderer(encounter, available, browser), factory && lost))
        throw reason ?? new Error('WebGPU device lost during loading')
      return (
        (preparing = !1),
        {
          canvas,
          encounter,
        }
      )
    } catch (error) {
      throw (disposeGraphics(encounter.graphics), error)
    }
  }
  if (!preferWebGPU(choice, params, browser)) return setup()
  try {
    let { createCombatView } = await load(choice.boss.id)
    return await setup((...n) => createCombatView(...n, onLoss))
  } catch (t) {
    ;((lost = !0), console.warn('WebGPU unavailable, loading WebGL', t))
    let n = canvas.cloneNode(!1)
    return (canvas.replaceWith(n), (canvas = n), setup())
  }
}
export { supportsWebGPU, preloadRenderer, createRenderer }
