// 贴图、材质缓存和衣装预设。
/** @import * as THREE from 'three' */
import { nextFrame } from '../../core/next-frame.ts'
import {
  Gc as Vector2,
  Jb as pn,
  Lc as Texture,
  Vc as Color,
  ae as MeshStandardMaterial,
  be as MeshPhysicalMaterial,
  ia as sn,
  j as ut,
  m as rn,
  qe as ue,
} from '../../vendor/three-webgl.js'
import { fetchAsset, loadTexture, readBinary } from '../../core/assets.ts'

var Qn = '/wardrobe/maps/presets.json'
/** @import * as Wardrobe from './contracts.ts' */
/** @returns {Promise<Wardrobe.Presets>} */
async function loadWardrobePresets() {
  let n = await fetchAsset(Qn)
  if (!n.ok) throw new Error('Class appearance unavailable')
  return n.json()
}
/** @returns {{ cast: Wardrobe.TextureCache; outfit: Wardrobe.TextureCache; has(name: string): boolean; clear(): void }} */
function Ys() {
  let cast = createTextureCache(),
    outfit = createTextureCache()
  return {
    cast,
    outfit,
    has(r) {
      let a = r.startsWith('/assets/') && r.endsWith('.pack') ? r.slice(8, -5) : r
      return cast.has(a) || outfit.has(a)
    },
    clear() {
      ;(cast.clear(), outfit.clear())
    },
  }
}
function createTextureCache() {
  let /** @type {Map<string, Promise<Wardrobe.CachedAsset>>} */ map = new Map(),
    o = new ue()
  // 每个资源路径仅对应一种加载器，按路径复用相同类型的 Promise。
  /** @template {Wardrobe.CachedAsset} T @param {string} a @param {(path: string) => Promise<T>} t */
  function r(a, t) {
    if (!map.has(a)) {
      let e = t(a).catch((c) => {
        throw (map.get(a) === e && map.delete(a), c)
      })
      map.set(a, e)
    }
    return /** @type {Promise<T>} */ (map.get(a))
  }
  return {
    has: (/** @type {string} */ a) => map.has(a),
    presets: () => r(Qn, loadWardrobePresets),
    readRig: (/** @type {string} */ a) => r(a, readBinary),
    async texture(/** @type {string} */ a) {
      let t = await r(a, async (/** @type {string} */ c) => (await loadTexture(o, c)).image),
        texture = new Texture(t)
      return ((texture.needsUpdate = !0), texture)
    },
    clear: () => map.clear(),
  }
}
function Jo(/** @type {string} */ kind, /** @type {string} */ o, /** @type {Wardrobe.SurfacePreset} */ r) {
  if (kind === o)
    return {
      kind: 'outfit',
      key: o,
    }
  if (kind.startsWith('hair-accessory-'))
    return {
      kind: 'accessory',
      key: kind,
    }
  if (kind === 'eyes' || kind === 'lashes')
    return {
      kind,
      key: r[kind],
    }
  if (kind === 'cornea')
    return {
      kind: 'cornea',
    }
  if (kind.startsWith('hair-') || kind === 'beard')
    return {
      kind: 'hair',
      key: kind,
    }
  let a = kind.split('-')[1]
  if (a === 'face' || a === 'body')
    return {
      kind: r[a].endsWith('-chain') ? 'mail' : 'skin',
      key: r[a],
    }
  throw new Error('Unknown character material ' + kind)
}
/** @returns {Wardrobe.SurfaceChannel[]} */
function $o(/** @type {string} */ n) {
  return n === 'cornea' ? [] : ['outfit', 'skin', 'mail'].includes(n) ? ['color', 'normal', 'orm'] : ['color']
}
function tr(/** @type {THREE.MeshPhysicalMaterialParameters} */ n) {
  let meshPhysicalMaterial = new MeshPhysicalMaterial({
    ...n,
    metalness: 0,
    roughness: 0.78,
    specularIntensity: 0.56,
    aoMapIntensity: 0.36,
    normalScale: new Vector2(0.5, 0.5),
  })
  return (
    (meshPhysicalMaterial.customProgramCacheKey = () => 'wardrobe-skin'),
    (meshPhysicalMaterial.onBeforeCompile = (material) => {
      material.fragmentShader = material.fragmentShader
        .replace(
          '#include <roughnessmap_fragment>',
          `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor, .43, .73);
      `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
        float wrap = 1. - saturate(dot(normal, normalize(vViewPosition)));
        vec3 scatter = diffuseColor.rgb * vec3(.21, .085, .046);
        outgoingLight += scatter * (.28 + wrap * wrap);
        #include <opaque_fragment>
      `,
        )
    }),
    meshPhysicalMaterial
  )
}
function er(/** @type {THREE.MeshPhysicalMaterial} */ n, /** @type {string} */ o) {
  let r = n.color.set(o)
  ;(r.multiplyScalar(2.35 / Math.max(1, r.r * 1.75, r.g * 1.75, r.b * 1.75)),
    n.sheenColor.copy(r).lerp(new Color(16773855), 0.24))
}
function nr(/** @type {Wardrobe.SurfaceRequest['surface']} */ n, /** @type {Wardrobe.SurfaceMaps} */ o, /** @type {boolean} */ alphaToCoverage) {
  let { kind } = n
  if (kind === 'cornea')
    return new MeshPhysicalMaterial({
      color: 526604,
      roughness: 0.14,
      specularIntensity: 0.68,
      transparent: !0,
      opacity: 0.18,
      depthWrite: !1,
      blending: rn,
    })
  let t = {
    map: o.color,
  }
  if (kind === 'eyes')
    return new MeshPhysicalMaterial({
      ...t,
      roughness: 0.38,
      clearcoat: 0.7,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.18,
    })
  let e = {
    side: ut,
    alphaToCoverage,
  }
  if (kind === 'accessory')
    return new MeshStandardMaterial({
      ...t,
      ...e,
      alphaTest: 0.35,
      roughness: 0.63,
    })
  if (kind === 'lashes')
    return new MeshStandardMaterial({
      ...t,
      ...e,
      alphaTest: 0.2,
      roughness: 0.84,
    })
  if (kind === 'hair')
    return new MeshPhysicalMaterial({
      ...t,
      ...e,
      alphaTest: alphaToCoverage ? 0.14 : 0.35,
      roughness: 0.59,
      specularIntensity: 0.42,
      sheen: 0.34,
      sheenRoughness: 0.6,
    })
  let c = {
    ...t,
    normalMap: o.normal,
    roughnessMap: o.orm,
    aoMap: o.orm,
  }
  return kind === 'skin'
    ? tr(c)
    : new MeshStandardMaterial({
        ...c,
        ...e,
        alphaTest: 0.35,
        metalness: 1,
        metalnessMap: o.orm,
        roughness: 0.97,
        aoMapIntensity: 0.75,
        normalScale: new Vector2(0.88, 0.88),
      })
}
/** @param {AbortSignal} [a] */
function de(/** @type {THREE.WebGLRenderer & {samples?: number} | import('three/webgpu').WebGPURenderer & {capabilities?: never}} */ canvas, /** @type {Wardrobe.TextureCache | undefined} */ o, /** @type {Wardrobe.Presets['textureAliases'] | undefined} */ r, a) {
  let t = o ? null : new ue(),
    /** @type {Map<string, Wardrobe.SurfaceTexture>} */ map = new Map(),
    c = Math.min((canvas.capabilities ?? canvas).getMaxAnisotropy(), 4)
  async function i(/** @type {string} */ s, /** @type {string} */ l) {
    a?.throwIfAborted()
    let f = '/wardrobe/maps/' + s + '.webp',
      texture = await (o ? o.texture(f) : loadTexture(/** @type {THREE.TextureLoader} */ (t), f))
    return (
      l === 'color' && (texture.colorSpace = pn),
      (texture.flipY = !1),
      (texture.wrapS = texture.wrapT = sn),
      (texture.anisotropy = c),
      texture
    )
  }
  return {
    loadRig: o?.loadRig,
    readRig:
      a && o?.readRig
        ? async (/** @type {string} */ s) => {
            let rig = await o.readRig(s)
            return (a.throwIfAborted(), rig)
          }
        : o?.readRig,
    multisample:
      canvas.samples != null ? canvas.samples > 0 : (/** @type {{ getContextAttributes(): WebGLContextAttributes }} */ (canvas.getContext())?.getContextAttributes?.().antialias ?? !1),
    acquire(/** @type {string} */ s, /** @type {string} */ l) {
      let f = s + '-' + l,
        u = r?.[f] ?? f,
        p = map.get(u)
      return (
        p ||
          ((p = {
            name: u,
            ready: i(u, l),
            users: 0,
            uploaded: !1,
          }),
          map.set(u, p)),
        p.users++,
        p
      )
    },
    release(/** @type {Wardrobe.SurfaceTexture} */ s) {
      --s.users > 0 ||
        (map.delete(s.name),
        s.ready.then(
          (l) => l.dispose(),
          () => {},
        ))
    },
    async upload(/** @type {readonly Wardrobe.SurfaceTexture[]} */ s) {
      let l = 0
      for (let f of s) {
        if (f.uploaded) continue
        let ready = await f.ready
        ;(l >= 2 ** 21 && (await nextFrame(a), (l = 0)),
          a?.throwIfAborted(),
          canvas.initTexture(ready),
          (l += ready.image.width * ready.image.height),
          (f.uploaded = !0))
      }
    },
  }
}
async function or(/** @type {Wardrobe.SurfaceRequest['surface']} */ n, /** @type {Wardrobe.SurfaceResources} */ o, /** @type {Wardrobe.SurfaceTexture[]} */ r) {
  let /** @type {Wardrobe.SurfaceMaps} */ a = {},
    e = (
      await Promise.allSettled(
        $o(n.kind).map(async (c) => {
          let i = o.acquire(/** @type {string} */ (n.key), c)
          ;(r.push(i), (a[c] = await i.ready))
        }),
      )
    ).find((c) => c.status === 'rejected')
  if (e) throw e.reason
  return a
}
/** @type {(root: Wardrobe.Root, id: string, preset: Wardrobe.SurfacePreset, resources: ReturnType<typeof de>) => Promise<Wardrobe.SurfaceSet>} */
async function Hn(n, o, r, a) {
  let /** @type {Map<string, Wardrobe.PreparedSurface | null>} */ map = new Map(),
    /** @type {Wardrobe.GarmentMesh[]} */ e = []
  n.traverse((i) => {
    /** @type {Partial<Wardrobe.GarmentMesh>} */ (i).isMesh && (e.push(/** @type {Wardrobe.GarmentMesh} */ (i)), map.set(/** @type {Wardrobe.GarmentMesh} */ (i).material.name, null))
  })
  async function c(/** @type {Wardrobe.SurfacePreset} */ i) {
    let /** @type {Wardrobe.SurfaceRequest[]} */ s = [],
      /** @type {Wardrobe.SurfaceTexture[]} */ l = []
    for (let [f, previous] of map) {
      let surface = Jo(f, o, i)
      ;(previous && previous.key === surface.key) ||
        s.push({
          name: f,
          surface,
          previous,
          entries: [],
        })
    }
    if (s.length) {
      try {
        let u = (
          await Promise.allSettled(
            s.map(async (p) => {
              p.maps = await or(p.surface, a, p.entries)
            }),
          )
        ).find((p) => p.status === 'rejected')
        if (u) throw u.reason
        for (let p of s) l.push(...p.entries)
        await a.upload(l)
      } catch (f) {
        for (let u of s) for (let p of u.entries) a.release(p)
        throw f
      }
      for (let { name, surface: surface2, previous: previous2, entries, maps } of /** @type {Required<Wardrobe.SurfaceRequest>[]} */ (s)) {
        let material = previous2?.material
        if (material) {
          ;((material.map = /** @type {THREE.Texture} */ (maps.color)),
            maps.normal && (material.normalMap = maps.normal),
            maps.orm && (material.aoMap = material.roughnessMap = maps.orm))
          for (let g of /** @type {Wardrobe.PreparedSurface} */ (previous2).entries) a.release(g)
        } else ((material = nr(surface2, maps, a.multisample)), (material.name = name), (material.userData.kind = surface2.kind))
        map.set(name, {
          key: surface2.key,
          material,
          entries,
        })
      }
    }
  }
  await c(r)
  for (let mesh of e) {
    let s = mesh.material.name
    ;((mesh.material = /** @type {Wardrobe.PreparedSurface} */ (map.get(s)).material),
      (mesh.castShadow = !['cornea', 'eyes', 'lashes'].includes(s)),
      (mesh.receiveShadow = !0),
      (mesh.frustumCulled = !1))
  }
  return {
    refresh: c,
    style({ hairColor, skinColor }) {
      for (let { material } of /** @type {Iterable<Wardrobe.PreparedSurface>} */ (map.values()))
        (material.userData.kind === 'skin' && material.color.set(skinColor), material.userData.kind === 'hair' && er(/** @type {THREE.MeshPhysicalMaterial} */ (material), hairColor))
    },
    dispose() {
      for (let { material, entries } of /** @type {Iterable<Wardrobe.PreparedSurface>} */ (map.values())) {
        material.dispose()
        for (let l of entries) a.release(l)
      }
    },
  }
}

export { loadWardrobePresets, Ys, de, Hn }
