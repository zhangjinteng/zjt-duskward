// 冲击强度由招式类型和命中力度决定。预编译离屏效果后需恢复原渲染目标及其层级。
/** @import * as THREE from 'three' */
import { dd as s, fd as BufferGeometry, nd as Mesh, ve as OrthographicCamera } from '../vendor/three-webgl.js'
/** @param {{technique?: string, impactPower?: number, kind: string}} e */
function g(e) {
  if (!e.technique || !(/** @type {number} */ (e.impactPower) > 0)) return 0
  let t = Math.min(1, /** @type {number} */ (e.impactPower) / 135)
  return e.kind === 'finish'
    ? 0.83 + 0.24 * t
    : e.kind === 'heavy' && /** @type {number} */ (e.impactPower) >= 55
      ? 0.18 + 0.26 * t
      : 0
}
async function y(/** @type {THREE.WebGLRenderer} */ renderer, /** @type {THREE.Scene} */ t, /** @type {THREE.PerspectiveCamera} */ h, /** @type {THREE.WebGLRenderTarget|null} */ m) {
  let renderTarget = renderer.getRenderTarget(),
    activeCubeFace = renderer.getActiveCubeFace(),
    activeMipmapLevel = renderer.getActiveMipmapLevel()
  try {
    return (renderer.setRenderTarget(m), await renderer.compileAsync(t, h))
  } finally {
    renderer.setRenderTarget(renderTarget, activeCubeFace, activeMipmapLevel)
  }
}
// 基类方法为空实现，合成器始终按统一接口向子类传入尺寸和读写缓冲。
/** @type {new () => import('./stage.ts').Pass} */
var n = class {
    constructor() {
      ;((this.isPass = !0),
        (this.enabled = !0),
        (this.needsSwap = !0),
        (this.clear = !1),
        (this.renderToScreen = !1))
    }
    setSize() {}
    render() {
      console.error('THREE.Pass: .render() must be implemented in derived pass.')
    }
    dispose() {}
  },
  orthographicCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1),
  r = class extends BufferGeometry {
    constructor() {
      ;(super(),
        this.setAttribute('position', new s([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
        this.setAttribute('uv', new s([0, 2, 0, 0, 2, 0], 2)))
    }
  },
  /** @type {THREE.BufferGeometry} */ d = new r(),
  c = class {
    constructor(/** @type {THREE.Material|null} */ t) {
      this._mesh = new Mesh(d, /** @type {THREE.Material} */ (t))
    }
    dispose() {
      this._mesh.geometry.dispose()
    }
    render(/** @type {THREE.WebGLRenderer} */ t) {
      t.render(this._mesh, orthographicCamera)
    }
    get material() {
      return this._mesh.material
    }
    set material(material2) {
      this._mesh.material = material2
    }
  }
export { n as a, c as b, g as c, y as d }
