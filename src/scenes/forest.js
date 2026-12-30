// 预览场景复用地表材质与纹理，按角色位置更新地面参数。切换展示状态时同步前景可见性。
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
import { e as d } from '../effects/instancing.js'
import { b as Z, f as _ } from './citadel.js'
import '../shaders/forge-glsl.js'
import '../core/random.ts'
import { nextFrame } from '../core/next-frame.ts'
import {
  Ic as Vector3,
  Jb as D,
  Lc as Texture,
  Le as J,
  Mc as Vector4,
  Tc as Group,
  Zd as q,
  _d as ShaderMaterial,
  ia as Y,
  nd as Mesh,
  qe as j,
} from '../vendor/three-webgl.js'
import { fetchAsset, loadTexture, texturePath } from '../core/assets.ts'
import '../core/exports.ts'
var $ = 128,
  groundOffset = -0.009
function te(/** @type {THREE.Vector3} */ o, /** @type {{x:number;y?:number;z:number}|null|undefined} */ position) {
  position ? o.set(position.x, position.y ?? 0, position.z) : o.set(100, 0, 100)
}
async function se(/** @type {string} */ o, /** @type {boolean} */ t, /** @type {AbortSignal|undefined} */ h) {
  if (!globalThis.createImageBitmap) return loadTexture(new j(), o)
  let r = await fetchAsset(o, h)
  if (!r.ok) throw new Error('Forest texture unavailable ' + o)
  let imageBitmap = await createImageBitmap(await r.blob(), {
      ...(t && {
        resizeWidth: 1024,
        resizeHeight: 1024,
        resizeQuality: 'high',
      }),
      imageOrientation: t ? 'from-image' : 'flipY',
      colorSpaceConversion: 'none',
      premultiplyAlpha: 'none',
    }),
    texture = new Texture(imageBitmap)
  return ((texture.flipY = !1), (texture.needsUpdate = !0), texture)
}
function oe(/** @type {THREE.Texture} */ o) {
  ;(o.dispose(), o.image?.close?.())
}
/**
 * @param {import("three").Scene} o
 * @param {import("three").WebGLRenderer | import('../../types/index.ts').GpuRenderer} t
 * @param {import("three").Camera} h
 * @param {AbortSignal} [r]
 * @param {ReturnType<typeof import("./forest-gpu.js").forestView>} [a]
 */
async function previewArena(o, t, h, r, a) {
  if (r?.aborted) return
  let /** @type {THREE.Texture[]} */ l = [],
    w = !1
  async function B(/** @type {string} */ e, u = !1) {
    let n = await se(e, u, r)
    return (w ? oe(n) : l.push(n), n)
  }
  /** @returns {undefined} */
  function v() {
    ;((w = !0), l.forEach(oe))
  }
  let texture, C
  try {
    ;[texture, C] = await Promise.all([B(texturePath('basalt'), !0), d.textures(B)])
  } catch (e) {
    if ((v(), r?.aborted)) return
    throw e
  }
  if (r?.aborted) return v()
  let M = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    group = new Group(),
    group2 = new Group(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    uTime = a?.clock ?? {
      value: 0,
    },
    uHeight = {
      value: $,
    },
    U = Z(),
    g = Array.from(
      {
        length: d.impactCapacity,
      },
      () => new Vector4(0, 0, 0, 0),
    ),
    E = {
      ...C,
      uTime,
      uNoise: {
        value: U,
      },
      uHeight,
      uQuakes: {
        value: g,
      },
    },
    /** @type {ReturnType<typeof _>|undefined} */ S,
    /** @type {THREE.Group} */ x,
    y = 0
  group.add(group2)
  function G() {
    for (let e of g) e.w = 0
    ;((x.visible = !1), a?.reset(), (y = 0), (uTime.value = 0))
  }
  function re() {
    w || group.parent || (G(), (o.userData.groundOffset = groundOffset), o.add(group))
  }
  function H() {
    ;(group.parent && delete o.userData.groundOffset, group.removeFromParent())
  }
  /** @returns {undefined} */
  function p() {
    w ||
      (H(),
      group.traverse((mesh) => {
        ;(/** @type {THREE.InstancedMesh<THREE.BufferGeometry,THREE.Material>} */ (mesh).isInstancedMesh && /** @type {THREE.InstancedMesh<THREE.BufferGeometry,THREE.Material>} */ (mesh).dispose(), /** @type {THREE.InstancedMesh<THREE.BufferGeometry,THREE.Material>} */ (mesh).geometry?.dispose(), /** @type {THREE.InstancedMesh<THREE.BufferGeometry,THREE.Material>} */ (mesh).material?.dispose())
      }),
      S?.dispose(),
      U.dispose(),
      v())
  }
  function k(/** @type {number} */ e, /** @type {number} */ u, /** @type {number} */ n, c = 1) {
    !group.parent ||
      M?.matches ||
      !Number.isFinite(e + u + n + c) ||
      c <= 0 ||
      ((x.visible = !0), g[y].set(e, u, n, c), (y = (y + 1) % g.length))
  }
  /**
   * @param {number} e
   * @param {(import('../../types/index.ts').PlanarPoint & { y?: number }) | null} [u]
   * @param {(import('../../types/index.ts').PlanarPoint & { y?: number }) | null} [n]
   * @param {readonly import('../../types/index.ts').TerrainHit[]} [c]
   */
  function ie(e, u, n, c) {
    if (
      group.parent &&
      ((e < uTime.value || (x.visible && M?.matches)) && G(),
      (uTime.value = M?.matches ? 0 : e),
      (uHeight.value = t.domElement.height),
      te(vector3, u),
      te(vector32, n),
      !!c?.length)
    )
      for (let position of c)
        position.technique ||
          (position.kind === 'finish'
            ? k(position.x, position.z, e, 1.1)
            : position.kind === 'land'
              ? k(position.x, position.z, e, 0.52)
              : position.kind === 'heavy' && (position.y ?? 0) < 0.65 && k(position.x, position.z, e, 0.8))
  }
  try {
    ;((texture.colorSpace = D),
      (texture.flipY = !1),
      (texture.wrapS = texture.wrapT = Y),
      (texture.anisotropy = Math.min(4, (a ? /** @type {BoundariesTypes.GpuRenderer} */ (t) : /** @type {THREE.WebGLRenderer} */ (t).capabilities).getMaxAnisotropy())))
    let e = a ?? d,
      u = performance.now()
    for (let m of e.exterior(group2, E)) {
      if (m) t.initTexture(m)
      else if (performance.now() - u < 3) continue
      if ((await nextFrame(r), r?.aborted)) return p()
      u = performance.now()
    }
    t.initTexture(texture)
    let n = a ? (/** @type {THREE.Object3D} */ m) => a.prepare(/** @type {BoundariesTypes.GpuRenderer} */ (t), m, h, o) : (/** @type {THREE.Group} */ m) => t.compileAsync(m, h, o)
    if ((await n(group2), r?.aborted || ((S = _(/** @type {THREE.WebGLRenderer} */ (t), group2, $, a?.CubeTarget)), await nextFrame(r), r?.aborted)))
      return p()
    let c = {
      ...E,
      uReflections: {
        value: /** @type {THREE.WebGLCubeRenderTarget} */ (S).texture,
      },
    }
    x = e.foreground(group, c)
    let i = {
        ...c,
        uStone: {
          value: texture,
        },
        uHero: {
          value: vector3,
        },
        uBoss: {
          value: vector32,
        },
      },
      ae = a
        ? a.floor(i)
        : new ShaderMaterial({
            ...d.floor,
            lights: !0,
            uniforms: {
              ...q.clone(J.lights),
              ...i,
            },
          }),
      mesh = new Mesh(d.ground().rotateX(-Math.PI / 2), ae)
    return (
      (mesh.receiveShadow = !0),
      (mesh.position.y = groundOffset),
      group.add(mesh),
      await n(group),
      r?.aborted
        ? p()
        : {
            show: re,
            hide: H,
            update: ie,
            dispose: p,
            setLight: a?.setLight,
          }
    )
  } catch (e) {
    if ((p(), r?.aborted)) return
    throw e
  }
}
export { previewArena }
