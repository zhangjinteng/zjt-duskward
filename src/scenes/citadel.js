// 角色位置与地面冲击写入场景材质参数。阴影尺寸和反射目标变化时要同步更新引用。
/** @import * as THREE from 'three' */
import { c as st, d as ut, e as ft, f as lt, g as ct } from '../shaders/forge-glsl.js'
import {
  Bd as Points,
  De as nt,
  Hd as $,
  Ic as Vector3,
  Jb as X,
  Ka as _,
  Le as it,
  Mc as Vector4,
  Me as WebGLCubeRenderTarget,
  Sd as tt,
  Tc as Group,
  Vc as Color,
  Wc as FogExp2,
  Xc as Scene,
  Zc as BufferAttribute,
  Zd as et,
  _d as ShaderMaterial,
  dd as p,
  fd as BufferGeometry,
  i as P,
  ia as D,
  j as z,
  m as E,
  nd as Mesh,
  oa as V,
  qa as G,
  qd as DataTexture,
  qe as rt,
  re as HemisphereLight,
  sa as j,
  we as DirectionalLight,
  za as O,
} from '../vendor/three-webgl.js'
import { loadTexture, texturePath, readBinary } from '../core/assets.ts'
async function Ft() {
  let binary = await readBinary('citadel.bin'),
    e = 0
  /** @template {Uint32Array|Float32Array|Int8Array|Uint8Array} T @param {new (b:ArrayBuffer,o:number,l:number)=>T} u */
  function t(u, /** @type {number} */ f) {
    let c = new u(binary, e, f)
    return ((e += c.byteLength), c)
  }
  let [r, s, a] = t(Uint32Array, 3),
    fires = Array.from(
      {
        length: a,
      },
      () => t(Float32Array, 4),
    ),
    bufferGeometry = new BufferGeometry()
  if (
    (bufferGeometry.setIndex(new BufferAttribute(t(Uint32Array, s), 1)),
    bufferGeometry.setAttribute('position', new BufferAttribute(t(Float32Array, r * 3), 3)),
    bufferGeometry.setAttribute('surface', new BufferAttribute(t(Int8Array, r * 4), 4, !0)),
    bufferGeometry.setAttribute('finishData', new BufferAttribute(t(Uint8Array, r * 4), 4)),
    bufferGeometry.setAttribute('firelight', new BufferAttribute(t(Uint8Array, r), 1)),
    e !== binary.byteLength)
  )
    throw new Error('Unexpected arena format')
  return {
    walls: bufferGeometry,
    fires,
  }
}
function mt(/** @type {number} */ o) {
  return () => ((o = (Math.imul(o, 1664525) + 1013904223) >>> 0), o / 4294967296)
}
function bt() {
  let uint8Array = new Uint8Array(65536),
    e = mt(73571)
  for (let index = 0; index < uint8Array.length; index++) uint8Array[index] = e() * 256
  let dataTexture = new DataTexture(uint8Array, 256, 256, _)
  return (
    (dataTexture.wrapS = dataTexture.wrapT = D),
    (dataTexture.generateMipmaps = !0),
    (dataTexture.minFilter = G),
    (dataTexture.magFilter = V),
    (dataTexture.needsUpdate = !0),
    dataTexture
  )
}
function gt(/** @type {Float32Array[] | number[][]} */ o) {
  let e = [],
    t = [],
    r = [],
    s = [],
    a = []
  for (let [i, [u, f, c, w]] of o.entries()) {
    for (let index = 0; index < 4; index++)
      (e.push(u, f, c), r.push(w), t.push(index % 2 === 0 ? -1 : 1, index < 2 ? 0 : 1), s.push(i))
    let d = 4 * i
    a.push(d, d + 1, d + 2, d + 2, d + 1, d + 3)
  }
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new p(e, 3)),
    bufferGeometry.setAttribute('flameSize', new p(r, 1)),
    bufferGeometry.setAttribute('uv', new p(t, 2)),
    bufferGeometry.setAttribute('seed', new p(s, 1)),
    bufferGeometry.setIndex(a),
    bufferGeometry
  )
}
function yt(/** @type {Float32Array[] | number[][]} */ o) {
  let e = [],
    t = [],
    r = mt(17516)
  for (let [a, n, i, u] of o)
    for (let index = 0; index < 55; index++)
      (e.push(a + r() - 0.5, n + 0.08, i + r() - 0.5),
        t.push(0.25 + r() * 0.65, r(), u * (0.8 + r() * 1.92), 0.011 + r() * 0.027))
  for (let index2 = 0; index2 < 256; index2++) {
    let angle = r() * Math.PI * 2,
      i = Math.sqrt(r()) * 14
    ;(e.push(Math.cos(angle) * i, -0.2, Math.sin(angle) * i),
      t.push(0.065 + r() * 0.12, r(), 2 + r() * 5, 0.0035 + r() * 0.009))
  }
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new p(e, 3)), bufferGeometry.setAttribute('spark', new p(t, 4)), bufferGeometry)
}
function At(/** @type {THREE.Scene} */ o) {
  let directionalLight = new DirectionalLight(11128831, 4.5)
  ;(directionalLight.position.set(-11, 19, -15),
    (directionalLight.castShadow = !0),
    Object.assign(directionalLight.shadow.camera, {
      left: -13.5,
      right: 13.5,
      bottom: -13.5,
      top: 13.5,
      near: 1,
      far: 52,
    }),
    directionalLight.shadow.camera.updateProjectionMatrix(),
    (directionalLight.shadow.bias = -27e-5),
    (directionalLight.shadow.normalBias = 0.017),
    (directionalLight.shadow.radius = 2))
  let directionalLight2 = new DirectionalLight(16753504, 2.05)
  directionalLight2.position.set(-7, 4, 9)
  let directionalLight3 = new DirectionalLight(16774127, 1.32),
    lights = [new HemisphereLight(11917311, 13933711, 1.05), directionalLight, directionalLight2, directionalLight3]
  ;(o.add(...lights), (o.fog = new FogExp2(4939637, 0.018)))
  let vector3 = new Vector3()
  function i(/** @type {THREE.Camera} */ u, /** @type {number} */ f) {
    ;(u.getWorldDirection(vector3),
      directionalLight3.position.set(-vector3.x - 0.67, 0.83 - vector3.y * 0.5, -vector3.z + 0.14),
      (directionalLight2.intensity = 2.05 + 0.085 * Math.sin(f * 7.6) + 0.045 * Math.sin(f * 13.4)))
  }
  return {
    update: i,
    moon: directionalLight,
    lights,
  }
}
var R = 256
function ht(/** @type {THREE.WebGLRenderer & {isWebGPURenderer?:boolean}} */ o, /** @type {THREE.Group} */ e, t = R, /** @type {typeof THREE.WebGLCubeRenderTarget | typeof import('three/webgpu').CubeRenderTarget} */ r = WebGLCubeRenderTarget) {
  let s = new r(t, {
      type: o.isWebGPURenderer || o.extensions.has('EXT_color_buffer_float') ? O : j,
      minFilter: G,
      generateMipmaps: !0,
    }),
    a = new nt(0.1, 92, /** @type {THREE.WebGLCubeRenderTarget} */ (s))
  a.position.y = 1
  let scene = new Scene()
  scene.background = new Color(1517110)
  let parent = e.parent
  scene.add(e)
  try {
    return (a.update(o, scene), s)
  } catch (u) {
    throw (s.dispose(), u)
  } finally {
    ;(scene.remove(e), parent?.add(e))
  }
}
/** @type {typeof Ft | null} */
var xt = null
/** @typedef {typeof Ft | (()=>{walls:THREE.BufferGeometry;fires:number[][]})} Build */
/** @param {{build?:Build; uniforms?:Record<string,THREE.IUniform>;sky?:THREE.ShaderMaterialParameters;masonry?:THREE.ShaderMaterialParameters;floor?:THREE.ShaderMaterialParameters;ground?:THREE.BufferGeometry;decorate?:(g:THREE.Group,u:Record<string,THREE.IUniform>)=>void}} [material] */
async function Lt(/** @type {THREE.Scene} */ o, /** @type {THREE.WebGLRenderer} */ e, material = {}) {
  let [{ walls, fires }, texture] = await Promise.all([
    /** @type {Build} */ (material.build ?? xt)(),
    loadTexture(new rt(), texturePath('basalt')),
  ])
  ;((texture.colorSpace = X),
    (texture.flipY = !1),
    (texture.wrapS = texture.wrapT = D),
    (texture.anisotropy = Math.min(8, e.capabilities.getMaxAnisotropy())))
  let uTime = {
      value: 0,
    },
    uHeight = {
      value: e.domElement.height,
    },
    uniforms = {
      uTime,
      uNoise: {
        value: bt(),
      },
      ...material.uniforms,
    },
    f = {
      transparent: !0,
      depthWrite: !1,
      blending: E,
    },
    group = new Group(),
    mesh = new Mesh(
      new $(2, 2, 2),
      new ShaderMaterial({
        ...(material.sky ?? st),
        uniforms,
        side: P,
        depthWrite: !1,
      }),
    )
  ;((mesh.frustumCulled = !1), (mesh.renderOrder = 1))
  let mesh2 = new Mesh(
      walls,
      new ShaderMaterial({
        ...(material.masonry ?? ut),
        uniforms,
        side: z,
      }),
    ),
    mesh3 = new Mesh(
      gt(fires),
      new ShaderMaterial({
        ...ft,
        ...f,
        uniforms,
        side: z,
        forceSinglePass: !0,
      }),
    )
  ;(group.add(mesh2, mesh, mesh3),
    material.decorate &&
      ((uHeight.value = R),
      material.decorate(group, {
        ...uniforms,
        uHeight,
      })))
  let y = ht(e, group),
    uReflections = {
      value: y.texture,
    }
  ;((o.environment = uReflections.value), (o.environmentIntensity = 0.57), o.add(group))
  let points = new Points(
    yt(fires),
    new ShaderMaterial({
      ...lt,
      ...f,
      uniforms: {
        uTime,
        uHeight,
      },
    }),
  )
  o.add(points)
  let A = At(o),
    vector3 = new Vector3(100, 0, 100),
    vector32 = new Vector3(100, 0, 100),
    x = Array.from(
      {
        length: 3,
      },
      () => new Vector4(0, 0, 0, 0),
    ),
    k = 0,
    mesh4 = new Mesh(
      material.ground ?? new tt(50, 50).rotateX(-Math.PI / 2),
      new ShaderMaterial({
        ...(material.floor ?? ct),
        lights: !0,
        uniforms: {
          ...et.clone(it.lights),
          ...uniforms,
          uStone: {
            value: texture,
          },
          uReflections,
          uHero: {
            value: vector3,
          },
          uBoss: {
            value: vector32,
          },
          uQuakes: {
            value: x,
          },
        },
      }),
    )
  return (
    (mesh4.receiveShadow = !0),
    (mesh4.position.y = -0.009),
    (o.userData.groundOffset = mesh4.position.y),
    o.add(mesh4),
    {
      restoreReflections() {
        let l = uHeight.value
        try {
          uHeight.value = R
          let b = ht(e, group.clone())
          ;(y.dispose(), (y = b), (o.environment = uReflections.value = b.texture))
        } finally {
          uHeight.value = l
        }
      },
      dispose() {
        ;(y.dispose(), A.moon.shadow.dispose())
      },
      setShadowSize(/** @type {number} */ l) {
        A.moon.shadow.mapSize.set(l, l)
      },
      setShadows(/** @type {boolean} */ castShadow) {
        A.moon.castShadow = castShadow
      },
      /** @param {number[]} [M] @param {number[]} [H] */
      update(/** @type {number} */ l, /** @type {number} */ b, /** @type {THREE.Camera} */ U, M, H) {
        if (l < uTime.value) for (let wt of x) wt.w = 0
        ;((uTime.value = l),
          (uHeight.value = e.domElement.height),
          M && vector3.fromArray(M),
          H && vector32.fromArray(H),
          A.update(U, l))
      },
      impact(/** @type {number} */ l, /** @type {number} */ b, /** @type {number} */ U, /** @type {number} */ M) {
        ;(x[k].set(l, b, U, M), (k = (k + 1) % x.length))
      },
    }
  )
}
export { Ft as a, bt as b, gt as c, yt as d, At as e, ht as f, Lt as g }
