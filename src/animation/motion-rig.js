// 克隆蒙皮模型后按新节点重建骨骼引用。采样时沿用动作包的关节顺序和帧步长。
/** @import * as Gl from './gltf.ts' */
/** @import * as Rig from '../effects/rig.ts' */
/** @import * as THREE from 'three' */
/** @import * as LibraryTypes from './library.ts' */
/** @import * as LoadoutTypes from '../core/loadout.ts' */
import {
  clipOverrides,
  b as clipSource,
  validateClips,
  loadClipSamples,
  mapClips,
  decodeClips,
} from './clips.js'
import { B as Te, K as Dt, M as Ft, q as j } from '../effects/brush-strokes.js'
import {
  Ab as se,
  Ad as PointsMaterial,
  Ae as B,
  Bd as Points,
  Ce as ImageBitmapLoader,
  Db as at,
  Eb as ct,
  Fc as ut,
  Gc as Vector2,
  Ge as vt,
  Hc as Quaternion,
  Ic as Vector3,
  Jb as D,
  Kb as L,
  Kc as oe,
  Lc as Texture,
  Qc as Matrix4,
  Sc as Object3D,
  Tc as Group,
  Vc as Color,
  Yc as Box3,
  Zc as BufferAttribute,
  ae as MeshStandardMaterial,
  be as MeshPhysicalMaterial,
  ed as Sphere,
  fd as BufferGeometry,
  gd as InterleavedBuffer,
  h as $e,
  hd as InterleavedBufferAttribute,
  ia as z,
  j as et,
  ja as tt,
  jd as Material,
  je as bt,
  ka as nt,
  ke as de,
  la as te,
  le as he,
  ma as st,
  md as MeshBasicMaterial,
  me as pe,
  na as rt,
  nd as Mesh,
  ne as Et,
  oa as q,
  od as SkinnedMesh,
  oe as St,
  pa as it,
  pd as Bone,
  pe as me,
  qa as ne,
  qe as Nt,
  rd as Tt,
  sd as InstancedBufferAttribute,
  se as PerspectiveCamera,
  td as InstancedMesh,
  te as SpotLight,
  ue as PointLight,
  ve as OrthographicCamera,
  wd as LineBasicMaterial,
  we as DirectionalLight,
  xd as Line,
  yd as LineSegments,
  zb as ot,
  zd as LineLoop,
} from '../vendor/three-webgl.js'
import { isHero } from './idle.ts'
import { readJson, readBinary } from '../core/assets.ts'
import { weaponRegistry } from '../config/rules.js'
function Kt(/** @type {THREE.Object3D} */ d) {
  let map = /** @type {Map<THREE.Object3D, THREE.Object3D>} */ (new Map()),
    map2 = /** @type {Map<THREE.Object3D, THREE.Object3D>} */ (new Map()),
    n = d.clone()
  return (
    jt(d, n, function (s, r) {
      ;(map.set(r, s), map2.set(s, r))
    }),
    n.traverse(function (s) {
      if (!/** @type {THREE.SkinnedMesh} */ (s).isSkinnedMesh) return
      let r = /** @type {THREE.SkinnedMesh} */ (s),
        o = /** @type {THREE.SkinnedMesh} */ (map.get(s)),
        bones = o.skeleton.bones
      ;((r.skeleton = o.skeleton.clone()),
        r.bindMatrix.copy(o.bindMatrix),
        (r.skeleton.bones = bones.map(function (i) {
          return /** @type {THREE.Bone} */ (map2.get(i))
        })),
        r.bind(r.skeleton, r.bindMatrix))
    }),
    n
  )
}
function jt(/** @type {THREE.Object3D} */ d, /** @type {THREE.Object3D} */ e, /** @type {(src: THREE.Object3D, dst: THREE.Object3D) => void} */ t) {
  t(d, e)
  for (let index = 0; index < d.children.length; index++) jt(d.children[index], e.children[index], t)
}
/** @param {AbortSignal} [e] @param {LibraryTypes.Pack|Promise<LibraryTypes.Pack>} [t] @returns {Promise<[LibraryTypes.Pack, ArrayBuffer]>} */
function Vt(/** @type {string} */ d, e, t) {
  let n = 'motions/' + d
  return Promise.all([t ?? /** @type {Promise<LibraryTypes.Pack>} */ (readJson(n, e)), readBinary(n + '.bin', e)])
}
/** @param {AbortSignal} [e] */
async function Yt(/** @type {LibraryTypes.RigInfo} */ d, e) {
  let [t, n] = await Vt('techniques', e)
  return decodeClips(validateClips(t, d, !0), n)
}
/** @param {AbortSignal} [n] @param {LibraryTypes.Pack|Promise<LibraryTypes.Pack>} [s] */
async function Qt(/** @type {LibraryTypes.RigInfo} */ d, /** @type {LoadoutTypes.Weapon} */ e, /** @type {LibraryTypes.Definition} */ t, n, s) {
  let { file, clips, unpack = decodeClips, requiresGrips = !0 } = t,
    [a, u] = await Vt(file, n, s)
  if (a.stride !== d.stride || a.count !== d.count) throw new Error('Motion rig mismatch')
  let poses = unpack(a, u)
  for (let clip of clips) {
    let pose = poses[t.pose ?? Ft(clip)]
    if (!pose || (requiresGrips && !pose.grips)) throw new Error('Incomplete ' + /** @type {{name:string}} */ (weaponRegistry.get(e)).name + ' pack')
  }
  return {
    poses,
    gripPose: a.gripPose,
  }
}
var ye = class {
    attach(/** @type {LibraryTypes.Hero} */ hero) {
      this.hero = hero
    }
    async loadTechniques() {
      Object.assign(/** @type {LibraryTypes.Hero} */ (this.hero).clips, await Yt(/** @type {LibraryTypes.Hero} */ (this.hero)))
    }
  },
  _e = class extends ye {
    #e
    constructor(/** @type {readonly LoadoutTypes.Weapon[]} */ e = clipSource ? [clipSource] : []) {
      ;(super(), (this.#e = [...e]))
    }
    get paired() {
      return this.#e.length === 2
    }
    get standalone() {
      return this.#e.length > 0 && this.#e.every((e) => clipOverrides.get(e)?.standalone)
    }
    async loadTechniques() {
      return this.standalone ? void 0 : super.loadTechniques()
    }
    /** @param {LibraryTypes.Uniform} [clock] @param {Rig.Joints | null} [r] @param {LibraryTypes.Model} [model] */
    bindProps(/** @type {THREE.Group} */ e, /** @type {LibraryTypes.Hero} */ t, /** @type {LibraryTypes.SkinData} */ n, clock, r, o = isHero, model = /** @type {this & {model?:LibraryTypes.Model}} */ (this).model) {
      let map = /** @type {Map<string,LibraryTypes.Item>} */ (new Map()),
        /** @type {LibraryTypes.Item | undefined} */ a
      function u(/** @type {LoadoutTypes.Weapon} */ f) {
        let h = map.get(f)
        if (!h) {
          let { idle, standalone: standalone2 } = /** @type {LibraryTypes.Definition & {idle:string}} */ (clipOverrides.get(f))
          ;((h = {
            props: Dt(f, /** @type {LibraryTypes.Hero & Rig.ModelRig} */ (t), n, t.clips[idle], {
              combat: standalone2,
              model,
              clock,
              joints: model ? /** @type {Rig.Joints|undefined} */ (r) : void 0,
            }),
          }),
            (h.props.root.matrixAutoUpdate = !1),
            map.set(f, h))
        }
        return (a !== h && a?.props.root.removeFromParent(), (a = h))
      }
      let l = (/** @type {LibraryTypes.PropActor} */ f, /** @type {Float32Array} */ h, /** @type {number} */ p, /** @type {THREE.Matrix4} */ g) => {
        if (!o(f)) return
        let clip = t.clips[f.clip]
        ;((f.previewClip = /** @type {ReadonlyMap<string|null|undefined,LibraryTypes.Definition>} */ (clipOverrides).has(clip?.weapon) || clip?.effect ? clip : null),
          (f.projectileClip = f.projectile ? t.clips[f.projectile.clip] : null))
        let R = f.gripPose ?? f.motionPose ?? f,
          selected = f.gripPose?.clip ?? t.clips[/** @type {string} */ (R.clip)],
          y = /** @type {ReadonlyMap<string|null|undefined,LibraryTypes.Definition>} */ (clipOverrides).has(selected?.weapon),
          A = y ? selected.weapon : [f.weapon, f.secondary].find((E) => /** @type {ReadonlyMap<string|null|undefined,LibraryTypes.Definition>} */ (clipOverrides).has(E))
        if (!A) {
          a?.props.root.removeFromParent()
          return
        }
        let w = u(/** @type {LoadoutTypes.Weapon} */ (A)),
          { props } = w,
          { root } = props
        return (
          root.parent || e.add(root),
          root.matrix.copy(g),
          (root.matrixWorldNeedsUpdate = !0),
          y
            ? ((root.name = 'preview-' + A),
              w.selected !== selected && (props.select(selected), (w.selected = selected)),
              props.update(h, p, R.loop ? R.time % selected.seconds : R.time, /** @type {LibraryTypes.PropActor & Rig.GripActor} */ (f)),
              props.markers?.(/** @type {LibraryTypes.PropActor & Rig.Markers} */ (f), g),
              f.secondary ? /** @type {Partial<Record<LoadoutTypes.Weapon,number>>} */ (j)[f.weapon === A ? f.secondary : f.weapon] : j.bare)
            : props.stow
              ? ((root.name = 'stowed-' + A), props.stow(h, p), j.hybrid)
              : (root.removeFromParent(), j.bare)
        )
      }
      return (
        (l.dispose = () => {
          for (let { props } of map.values()) props.dispose()
          map.clear()
        }),
        l
      )
    }
    async load(/** @type {Iterable<LibraryTypes.Entry>} */ e = []) {
      let t = [...clipOverrides, ...e].filter(([s]) => !this.#e.length || this.#e.includes(s)),
        n = await Promise.all(t.map(([s, r]) => Qt(/** @type {LibraryTypes.Hero} */ (this.hero), s, r)))
      for (let { poses, gripPose } of n) (Object.assign(/** @type {LibraryTypes.Hero} */ (this.hero).clips, poses), (/** @type {LibraryTypes.Hero} */ (this.hero).gripPose = gripPose))
    }
  },
  Tn = _e
var /** @type {new(manager?:THREE.LoadingManager)=>Gl.Loader} */ Q = class extends /** @type {typeof St<LibraryTypes.Gltf>} */ (St) {
  /** @param {THREE.LoadingManager} [e] */
  constructor(e) {
    ;(super(e),
      (this.dracoLoader = null),
      (this.ktx2Loader = null),
      (this.meshoptDecoder = null),
      (this.pluginCallbacks = /** @type {LibraryTypes.Plugin[]} */ ([])),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Le(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ie(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Oe(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ue(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ke(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new je(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ce(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new ke(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new ve(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new He(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ne(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new De(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Pe(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Be(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Fe(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ee(t)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new J(t, T.EXT_MESHOPT_COMPRESSION)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new J(t, T.KHR_MESHOPT_COMPRESSION)
      }),
      this.register(function (/** @type {LibraryTypes.Parser} */ t) {
        return new Ve(t)
      }))
  }
  /** @param {(event:ProgressEvent)=>void} [n] @param {(err:unknown)=>void} [s] */ load(/** @type {string} */ e, /** @type {(asset: LibraryTypes.Gltf)=>void} */ t, n, s) {
    let r = this,
      o
    if (this.resourcePath !== '') o = this.resourcePath
    else if (this.path !== '') {
      let a = B.extractUrlBase(e)
      o = B.resolveURL(a, this.path)
    } else o = B.extractUrlBase(e)
    this.manager.itemStart(e)
    let c = function (/** @type {unknown} */ a) {
        ;(s ? s(a) : console.error(a), r.manager.itemError(e), r.manager.itemEnd(e))
      },
      i = new me(this.manager)
    ;(i.setPriority(this.priority),
      i.setCache(this.cache),
      i.setPath(this.path),
      i.setResponseType('arraybuffer'),
      i.setRequestHeader(this.requestHeader),
      i.setWithCredentials(this.withCredentials),
      i.load(
        e,
        function (a) {
          try {
            r.parse(
              a,
              o,
              function (u) {
                ;(t(u), r.manager.itemEnd(e))
              },
              c,
            )
          } catch (u) {
            c(u)
          }
        },
        n,
        c,
      ))
  }
  setDRACOLoader(/** @type {LibraryTypes.GltfLoader['dracoLoader']} */ dracoLoader) {
    return ((this.dracoLoader = dracoLoader), this)
  }
  setKTX2Loader(/** @type {LibraryTypes.GltfLoader['ktx2Loader']} */ ktx2Loader) {
    return ((this.ktx2Loader = ktx2Loader), this)
  }
  setMeshoptDecoder(/** @type {LibraryTypes.GltfLoader['meshoptDecoder']} */ meshoptDecoder) {
    return ((this.meshoptDecoder = meshoptDecoder), this)
  }
  register(/** @type {LibraryTypes.Plugin} */ e) {
    return (this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this)
  }
  unregister(/** @type {LibraryTypes.Plugin} */ e) {
    return (
      this.pluginCallbacks.indexOf(e) !== -1 &&
        this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
      this
    )
  }
  /** @param {(err:Error|ErrorEvent)=>void} [s] */ parse(/** @type {string | ArrayBuffer} */ e, /** @type {string} */ t, /** @type {(asset: LibraryTypes.Gltf) => void} */ n, s) {
    let /** @type {Gl.Document} */ r,
      /** @type {Gl.Extensions} */ o = {},
      /** @type {Gl.Plugins} */ c = {},
      textDecoder = new TextDecoder()
    if (typeof e == 'string') r = JSON.parse(e)
    else if (e instanceof ArrayBuffer) {
      if (textDecoder.decode(new Uint8Array(e, 0, 4)) === Wt) {
        try {
          o[T.KHR_BINARY_GLTF] = new Ge(e)
        } catch (l) {
          s && s(/** @type {Error} */ (l))
          return
        }
        r = JSON.parse(/** @type {{content:string}} */ (o[T.KHR_BINARY_GLTF]).content)
      } else r = JSON.parse(textDecoder.decode(e))
    } else r = e
    if (r.asset === void 0 || /** @type {number} */ (/** @type {string | number} */ (r.asset.version[0])) < 2) {
      s && s(new Error('THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.'))
      return
    }
    let a = new Je(r, {
      path: t || this.resourcePath || '',
      crossOrigin: this.crossOrigin,
      priority: this.priority,
      cache: this.cache,
      withCredentials: this.withCredentials,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder,
    })
    a.fileLoader.setRequestHeader(this.requestHeader)
    for (let index = 0; index < this.pluginCallbacks.length; index++) {
      let l = this.pluginCallbacks[index](/** @type {LibraryTypes.Parser & InstanceType<typeof Je>} */ (a))
      ;(l.name || console.error('THREE.GLTFLoader: Invalid plugin found: missing name'),
        (c[l.name] = l),
        (o[l.name] = !0))
    }
    if (r.extensionsUsed)
      for (let u = 0; u < r.extensionsUsed.length; ++u) {
        let l = r.extensionsUsed[u],
          f = r.extensionsRequired || []
        switch (l) {
          case T.KHR_MATERIALS_UNLIT:
            o[l] = new Se()
            break
          case T.KHR_DRACO_MESH_COMPRESSION:
            o[l] = new ze(r, /** @type {Gl.Draco | null} */ (this.dracoLoader))
            break
          case T.KHR_TEXTURE_TRANSFORM:
            o[l] = new qe()
            break
          case T.KHR_MESH_QUANTIZATION:
            o[l] = new Xe()
            break
          default:
            f.indexOf(l) >= 0 &&
              c[l] === void 0 &&
              console.warn('THREE.GLTFLoader: Unknown extension "' + l + '".')
        }
      }
    ;(a.setExtensions(o), a.setPlugins(c), a.parse(n, s))
  }
  /** @returns {Promise<LibraryTypes.Gltf>} */
  parseAsync(/** @type {string | ArrayBuffer} */ e, /** @type {string} */ t) {
    let n = this
    return new Promise(function (s, r) {
      n.parse(e, t, s, r)
    })
  }
}
/** @returns {Gl.Cache} */ function Jt() {
  let /** @type {Record<string,object>} */ d = {}
  return /** @type {Gl.Cache} */ ({
    get: function (/** @type {string} */ e) {
      return d[e]
    },
    add: function (/** @type {string} */ e, /** @type {object} */ t) {
      d[e] = t
    },
    remove: function (/** @type {string} */ e) {
      delete d[e]
    },
    removeAll: function () {
      d = {}
    },
  })
}
function b(/** @type {LibraryTypes.Parser} */ d, /** @type {number} */ e, /** @type {string} */ t) {
  let material = d.json.materials[e]
  return material.extensions && material.extensions[t] ? material.extensions[t] : null
}
var T = /** @type {const} */ ({
    KHR_BINARY_GLTF: 'KHR_binary_glTF',
    KHR_DRACO_MESH_COMPRESSION: 'KHR_draco_mesh_compression',
    KHR_LIGHTS_PUNCTUAL: 'KHR_lights_punctual',
    KHR_MATERIALS_CLEARCOAT: 'KHR_materials_clearcoat',
    KHR_MATERIALS_DIFFUSE_ROUGHNESS: 'KHR_materials_diffuse_roughness',
    KHR_MATERIALS_DISPERSION: 'KHR_materials_dispersion',
    KHR_MATERIALS_IOR: 'KHR_materials_ior',
    KHR_MATERIALS_SHEEN: 'KHR_materials_sheen',
    KHR_MATERIALS_SPECULAR: 'KHR_materials_specular',
    KHR_MATERIALS_TRANSMISSION: 'KHR_materials_transmission',
    KHR_MATERIALS_IRIDESCENCE: 'KHR_materials_iridescence',
    KHR_MATERIALS_ANISOTROPY: 'KHR_materials_anisotropy',
    KHR_MATERIALS_UNLIT: 'KHR_materials_unlit',
    KHR_MATERIALS_VOLUME: 'KHR_materials_volume',
    KHR_TEXTURE_BASISU: 'KHR_texture_basisu',
    KHR_TEXTURE_TRANSFORM: 'KHR_texture_transform',
    KHR_MESH_QUANTIZATION: 'KHR_mesh_quantization',
    KHR_MATERIALS_EMISSIVE_STRENGTH: 'KHR_materials_emissive_strength',
    EXT_MATERIALS_BUMP: 'EXT_materials_bump',
    EXT_TEXTURE_WEBP: 'EXT_texture_webp',
    EXT_TEXTURE_AVIF: 'EXT_texture_avif',
    EXT_MESHOPT_COMPRESSION: 'EXT_meshopt_compression',
    KHR_MESHOPT_COMPRESSION: 'KHR_meshopt_compression',
    EXT_MESH_GPU_INSTANCING: 'EXT_mesh_gpu_instancing',
  }),
  Ee = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser),
        (this.name = T.KHR_LIGHTS_PUNCTUAL),
        (this.cache = {
          refs: {},
          uses: {},
        }))
    }
    _markDefs() {
      let parser = this.parser,
        t = this.parser.json.nodes || []
      for (let index = 0, s = t.length; index < s; index++) {
        let r = t[index]
        r.extensions &&
          r.extensions[this.name] &&
          r.extensions[this.name].light !== void 0 &&
          /** @type {Gl.Parser} */ (parser)._addNodeRef(this.cache, r.extensions[this.name].light)
      }
    }
    _loadLight(/** @type {number} */ e) {
      let parser = this.parser,
        n = 'light:' + e,
        /** @type {Promise<THREE.Light> | null | undefined} */ s = /** @type {Gl.Parser} */ (parser).cache.get(n)
      if (s) return s
      let json = parser.json,
        i = (((json.extensions && json.extensions[this.name]) || {}).lights || [])[e],
        a,
        color = new Color(16777215)
      i.color !== void 0 && color.setRGB(i.color[0], i.color[1], i.color[2], L)
      let distance = i.range !== void 0 ? i.range : 0
      switch (i.type) {
        case 'directional':
          ;((a = new DirectionalLight(color)), a.target.position.set(0, 0, -1), a.add(a.target))
          break
        case 'point':
          ;((a = new PointLight(color)), (a.distance = distance))
          break
        case 'spot':
          ;((a = new SpotLight(color)),
            (a.distance = distance),
            (i.spot = i.spot || {}),
            (i.spot.innerConeAngle = i.spot.innerConeAngle !== void 0 ? i.spot.innerConeAngle : 0),
            (i.spot.outerConeAngle = i.spot.outerConeAngle !== void 0 ? i.spot.outerConeAngle : Math.PI / 4),
            (a.angle = i.spot.outerConeAngle),
            (a.penumbra = 1 - i.spot.innerConeAngle / i.spot.outerConeAngle),
            a.target.position.set(0, 0, -1),
            a.add(a.target))
          break
        default:
          throw new Error('THREE.GLTFLoader: Unexpected light type: ' + i.type)
      }
      return (
        a.position.set(0, 0, 0),
        I(a, i),
        i.intensity !== void 0 && (a.intensity = i.intensity),
        (a.name = parser.createUniqueName(i.name || 'light_' + e)),
        (s = Promise.resolve(a)),
        /** @type {Gl.Parser} */ (parser).cache.add(n, s),
        s
      )
    }
    getDependency(/** @type {string} */ e, /** @type {number} */ t) {
      if (e === 'light') return this._loadLight(t)
    }
    createNodeAttachment(/** @type {number} */ e) {
      let t = this,
        parser = this.parser,
        node = parser.json.nodes[e],
        light = ((node.extensions && node.extensions[this.name]) || {}).light
      return light === void 0
        ? null
        : this._loadLight(light).then(function (/** @type {THREE.Light} */ i) {
            return /** @type {Gl.Parser} */ (parser)._getNodeRef(t.cache, light, i)
          })
    }
  },
  Se = class {
    constructor() {
      this.name = T.KHR_MATERIALS_UNLIT
    }
    getMaterialType() {
      return MeshBasicMaterial
    }
    extendParams(/** @type {Gl.MaterialOptions} */ e, /** @type {Gl.MaterialSource} */ t, /** @type {Gl.TextureLoader} */ n) {
      let s = []
      ;((e.color = new Color(1, 1, 1)), (e.opacity = 1))
      let pbrMetallicRoughness = t.pbrMetallicRoughness
      if (pbrMetallicRoughness) {
        if (Array.isArray(pbrMetallicRoughness.baseColorFactor)) {
          let baseColorFactor = pbrMetallicRoughness.baseColorFactor
          ;(e.color.setRGB(baseColorFactor[0], baseColorFactor[1], baseColorFactor[2], L), (e.opacity = baseColorFactor[3]))
        }
        pbrMetallicRoughness.baseColorTexture !== void 0 && s.push(n.assignTexture(e, 'map', pbrMetallicRoughness.baseColorTexture, D))
      }
      return Promise.all(s)
    }
  },
  Ne = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_EMISSIVE_STRENGTH))
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      return (
        n === null || (n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength)),
        Promise.resolve()
      )
    }
  },
  Le = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_CLEARCOAT))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      if (
        (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor),
        n.clearcoatTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'clearcoatMap', n.clearcoatTexture)),
        n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor),
        n.clearcoatRoughnessTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'clearcoatRoughnessMap', n.clearcoatRoughnessTexture)),
        n.clearcoatNormalTexture !== void 0 &&
          (s.push(this.parser.assignTexture(t, 'clearcoatNormalMap', n.clearcoatNormalTexture)),
          n.clearcoatNormalTexture.scale !== void 0))
      ) {
        let scale = n.clearcoatNormalTexture.scale
        t.clearcoatNormalScale = new Vector2(scale, scale)
      }
      return Promise.all(s)
    }
  },
  Ie = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_DIFFUSE_ROUGHNESS))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      return (
        (t.diffuseRoughness = n.diffuseRoughnessFactor !== void 0 ? n.diffuseRoughnessFactor : 0),
        n.diffuseRoughnessTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'diffuseRoughnessMap', n.diffuseRoughnessTexture)),
        Promise.all(s)
      )
    }
  },
  Oe = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_DISPERSION))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      return (n === null || (t.dispersion = n.dispersion !== void 0 ? n.dispersion : 0), Promise.resolve())
    }
  },
  Pe = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_IRIDESCENCE))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      return (
        n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor),
        n.iridescenceTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'iridescenceMap', n.iridescenceTexture)),
        n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor),
        n.iridescenceThicknessMinimum !== void 0 &&
          (t.iridescenceThicknessMinimum = n.iridescenceThicknessMinimum),
        n.iridescenceThicknessMaximum !== void 0 &&
          (t.iridescenceThicknessMaximum = n.iridescenceThicknessMaximum),
        n.iridescenceThicknessTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'iridescenceThicknessMap', n.iridescenceThicknessTexture)),
        Promise.all(s)
      )
    }
  },
  Ce = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_SHEEN))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      if (
        ((t.sheenColor = new Color(0, 0, 0)),
        (t.sheenRoughness = 0),
        (t.sheen = 1),
        n.sheenColorFactor !== void 0)
      ) {
        let sheenColorFactor = n.sheenColorFactor
        t.sheenColor.setRGB(sheenColorFactor[0], sheenColorFactor[1], sheenColorFactor[2], L)
      }
      return (
        n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor),
        n.sheenColorTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'sheenColorMap', n.sheenColorTexture, D)),
        n.sheenRoughnessTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'sheenRoughnessMap', n.sheenRoughnessTexture)),
        Promise.all(s)
      )
    }
  },
  ke = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_TRANSMISSION))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      return (
        n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor),
        n.transmissionTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'transmissionMap', n.transmissionTexture)),
        Promise.all(s)
      )
    }
  },
  ve = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_VOLUME))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      ;((t.thickness = n.thicknessFactor !== void 0 ? n.thicknessFactor : 0),
        n.thicknessTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'thicknessMap', n.thicknessTexture)),
        (t.attenuationDistance = n.attenuationDistance || 1 / 0))
      let r = n.attenuationColor || [1, 1, 1]
      return ((t.attenuationColor = new Color().setRGB(r[0], r[1], r[2], L)), Promise.all(s))
    }
  },
  He = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_IOR))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      return (
        n === null || ((t.ior = n.ior !== void 0 ? n.ior : 1.5), t.ior === 0 && (t.ior = 1e3)),
        Promise.resolve()
      )
    }
  },
  De = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_SPECULAR))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      ;((t.specularIntensity = n.specularFactor !== void 0 ? n.specularFactor : 1),
        n.specularTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'specularIntensityMap', n.specularTexture)))
      let r = n.specularColorFactor || [1, 1, 1]
      return (
        (t.specularColor = new Color().setRGB(r[0], r[1], r[2], L)),
        n.specularColorTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'specularColorMap', n.specularColorTexture, D)),
        Promise.all(s)
      )
    }
  },
  Fe = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.EXT_MATERIALS_BUMP))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      return (
        (t.bumpScale = n.bumpFactor !== void 0 ? n.bumpFactor : 1),
        n.bumpTexture !== void 0 && s.push(this.parser.assignTexture(t, 'bumpMap', n.bumpTexture)),
        Promise.all(s)
      )
    }
  },
  Be = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_MATERIALS_ANISOTROPY))
    }
    getMaterialType(/** @type {number} */ e) {
      return b(this.parser, e, this.name) !== null ? MeshPhysicalMaterial : null
    }
    extendMaterialParams(/** @type {number} */ e, /** @type {Gl.MaterialOptions} */ t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      return (
        n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength),
        n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation),
        n.anisotropyTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'anisotropyMap', n.anisotropyTexture)),
        Promise.all(s)
      )
    }
  },
  Ue = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.KHR_TEXTURE_BASISU))
    }
    loadTexture(/** @type {number} */ e) {
      let parser = this.parser,
        json = parser.json,
        texture = json.textures[e]
      if (!texture.extensions || !texture.extensions[this.name]) return null
      let extension = texture.extensions[this.name],
        ktx2Loader = parser.options.ktx2Loader
      if (!ktx2Loader) {
        if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error('THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures')
        return null
      }
      return parser.loadTextureImage(e, extension.source, ktx2Loader)
    }
  },
  Ke = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.EXT_TEXTURE_WEBP))
    }
    loadTexture(/** @type {number} */ e) {
      let t = this.name,
        parser = this.parser,
        json = parser.json,
        texture = json.textures[e]
      if (!texture.extensions || !texture.extensions[t]) return null
      let extension = texture.extensions[t],
        image = json.images[extension.source],
        textureLoader = parser.textureLoader
      if (image.uri) {
        let handler = parser.options.manager.getHandler(image.uri)
        handler !== null && (textureLoader = /** @type {typeof textureLoader} */ (handler))
      }
      return parser.loadTextureImage(e, extension.source, textureLoader)
    }
  },
  je = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.parser = parser), (this.name = T.EXT_TEXTURE_AVIF))
    }
    loadTexture(/** @type {number} */ e) {
      let t = this.name,
        parser = this.parser,
        json = parser.json,
        texture = json.textures[e]
      if (!texture.extensions || !texture.extensions[t]) return null
      let extension = texture.extensions[t],
        image = json.images[extension.source],
        textureLoader = parser.textureLoader
      if (image.uri) {
        let handler = parser.options.manager.getHandler(image.uri)
        handler !== null && (textureLoader = /** @type {typeof textureLoader} */ (handler))
      }
      return parser.loadTextureImage(e, extension.source, textureLoader)
    }
  },
  J = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser, /** @type {string} */ t) {
      ;((this.name = t), (this.parser = parser))
    }
    loadBufferView(/** @type {number} */ e) {
      let json = this.parser.json,
        bufferView = json.bufferViews[e]
      if (bufferView.extensions && bufferView.extensions[this.name]) {
        let extension = bufferView.extensions[this.name],
          dependency = this.parser.getDependency('buffer', extension.buffer),
          meshoptDecoder = this.parser.options.meshoptDecoder
        if (!meshoptDecoder || !meshoptDecoder.supported) {
          if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0)
            throw new Error(
              'THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files',
            )
          return null
        }
        return dependency.then(function (c) {
          let i = extension.byteOffset || 0,
            a = extension.byteLength || 0,
            u = extension.count,
            byteStride = extension.byteStride,
            uint8Array = new Uint8Array(c, i, a)
          return meshoptDecoder.decodeGltfBufferAsync
            ? meshoptDecoder.decodeGltfBufferAsync(u, byteStride, uint8Array, extension.mode, extension.filter).then(function (/** @type {Uint8Array} */ h) {
                return h.buffer
              })
            : meshoptDecoder.ready.then(function () {
                let arrayBuffer = new ArrayBuffer(u * byteStride)
                return (meshoptDecoder.decodeGltfBuffer(new Uint8Array(arrayBuffer), u, byteStride, uint8Array, extension.mode, extension.filter), arrayBuffer)
              })
        })
      } else return null
    }
  },
  Ve = class {
    constructor(/** @type {LibraryTypes.Parser} */ parser) {
      ;((this.name = T.EXT_MESH_GPU_INSTANCING), (this.parser = parser))
    }
    createNodeMesh(/** @type {number} */ e) {
      let json = this.parser.json,
        node = json.nodes[e]
      if (!node.extensions || !node.extensions[this.name] || node.mesh === void 0) return null
      let meshe = json.meshes[node.mesh]
      for (let primitive of meshe.primitives)
        if (
          primitive.mode !== N.TRIANGLES &&
          primitive.mode !== N.TRIANGLE_STRIP &&
          primitive.mode !== N.TRIANGLE_FAN &&
          primitive.mode !== void 0
        )
          return null
      let attributes = node.extensions[this.name].attributes,
        c = [],
        /** @type {Record<string,THREE.BufferAttribute>} */ i = {}
      for (let a in attributes) c.push(this.parser.getDependency('accessor', attributes[a]).then((u) => ((i[a] = u), i[a])))
      return c.length < 1
        ? null
        : (c.push(this.parser.createNodeMesh(e)),
          Promise.all(c).then((a) => {
            let u = /** @type {Gl.Instances} */ (a.pop()),
              l = u.isGroup ? u.children : [u],
              f = /** @type {THREE.BufferAttribute} */ (a[0]).count,
              h = []
            for (let mesh of l) {
              let matrix4 = new Matrix4(),
                vector3 = new Vector3(),
                quaternion = new Quaternion(),
                vector32 = new Vector3(1, 1, 1),
                instancedMesh = new InstancedMesh(mesh.geometry, mesh.material, f)
              for (let index = 0; index < f; index++)
                (i.TRANSLATION && vector3.fromBufferAttribute(i.TRANSLATION, index),
                  i.ROTATION && quaternion.fromBufferAttribute(i.ROTATION, index),
                  i.SCALE && vector32.fromBufferAttribute(i.SCALE, index),
                  instancedMesh.setMatrixAt(index, matrix4.compose(vector3, quaternion, vector32)))
              let geometry = null
              for (let w in i)
                if (w === '_COLOR_0') {
                  let M = i[w]
                  instancedMesh.instanceColor = new InstancedBufferAttribute(M.array, M.itemSize, M.normalized)
                } else if (w !== 'TRANSLATION' && w !== 'ROTATION' && w !== 'SCALE') {
                  if (geometry === null) {
                    let geometry2 = instancedMesh.geometry
                    ;((geometry = new BufferGeometry()), (geometry.name = geometry2.name))
                    for (let E in geometry2.attributes) geometry.setAttribute(E, geometry2.attributes[E])
                    for (let E in geometry2.morphAttributes) /** @type {Rig.MeshMorphs} */ (geometry.morphAttributes)[E] = /** @type {Rig.MeshMorphs} */ (geometry2.morphAttributes)[E]
                    ;(geometry2.index !== null && geometry.setIndex(geometry2.index),
                      (geometry.morphTargetsRelative = geometry2.morphTargetsRelative))
                    for (let group of geometry2.groups) geometry.addGroup(group.start, group.count, group.materialIndex)
                    ;(geometry2.boundingBox !== null && (geometry.boundingBox = geometry2.boundingBox.clone()),
                      geometry2.boundingSphere !== null && (geometry.boundingSphere = geometry2.boundingSphere.clone()),
                      (geometry.drawRange.start = geometry2.drawRange.start),
                      (geometry.drawRange.count = geometry2.drawRange.count),
                      (geometry.userData = Object.assign({}, geometry2.userData)),
                      (instancedMesh.geometry = geometry))
                  }
                  let M = i[w]
                  geometry.setAttribute(w, new InstancedBufferAttribute(M.array, M.itemSize, M.normalized))
                }
              ;(Object3D.prototype.copy.call(instancedMesh, mesh), this.parser.assignFinalMaterial(instancedMesh), h.push(instancedMesh))
            }
            return u.isGroup ? (u.clear(), u.add(...h), u) : h[0]
          }))
    }
  },
  Wt = 'glTF',
  G = 12,
  Gt = {
    JSON: 1313821514,
    BIN: 5130562,
  },
  Ge = class {
    constructor(/** @type {ArrayBuffer} */ e) {
      ;((this.name = T.KHR_BINARY_GLTF), (this.content = null), (this.body = null))
      let dataView = new DataView(e, 0, G),
        textDecoder = new TextDecoder()
      if (
        ((this.header = {
          magic: textDecoder.decode(new Uint8Array(e.slice(0, 4))),
          version: dataView.getUint32(4, !0),
          length: dataView.getUint32(8, !0),
        }),
        this.header.magic !== Wt)
      )
        throw new Error('THREE.GLTFLoader: Unsupported glTF-Binary header.')
      if (this.header.version < 2) throw new Error('THREE.GLTFLoader: Legacy binary file detected.')
      let s = this.header.length - G,
        dataView2 = new DataView(e, G),
        o = 0
      for (; o < s;) {
        let uint32 = dataView2.getUint32(o, !0)
        o += 4
        let uint322 = dataView2.getUint32(o, !0)
        if (((o += 4), uint322 === Gt.JSON)) {
          let uint8Array = new Uint8Array(e, G + o, uint32)
          this.content = textDecoder.decode(uint8Array)
        } else if (uint322 === Gt.BIN) {
          let a = G + o
          this.body = e.slice(a, a + uint32)
        }
        o += uint32
      }
      if (this.content === null) throw new Error('THREE.GLTFLoader: JSON content not found.')
    }
  },
  ze = class {
    constructor(/** @type {Gl.Document} */ json, /** @type {Gl.Draco|null} */ dracoLoader) {
      if (!dracoLoader) throw new Error('THREE.GLTFLoader: No DRACOLoader instance provided.')
      ;((this.name = T.KHR_DRACO_MESH_COMPRESSION),
        (this.json = json),
        (this.dracoLoader = dracoLoader),
        this.dracoLoader.preload())
    }
    decodePrimitive(/** @type {Gl.Primitive & {extensions:Record<string,{bufferView:number;attributes:Gl.Index}>}} */ geometry, /** @type {Gl.Reader} */ t) {
      let json = this.json,
        dracoLoader = this.dracoLoader,
        bufferView = geometry.extensions[this.name].bufferView,
        attributes = geometry.extensions[this.name].attributes,
        /** @type {Gl.Index} */ c = {},
        /** @type {Record<string,boolean>} */ i = {},
        /** @type {Record<string,string>} */ a = {}
      for (let u in attributes) {
        let l = Ye[u] || u.toLowerCase()
        c[l] = attributes[u]
      }
      for (let u in geometry.attributes) {
        let l = Ye[u] || u.toLowerCase()
        if (attributes[u] !== void 0) {
          let accessor = json.accessors[geometry.attributes[u]],
            h = U[accessor.componentType]
          ;((a[l] = h.name), (i[l] = accessor.normalized === !0))
        }
      }
      return t.getDependency('bufferView', bufferView).then(function (/** @type {ArrayBuffer} */ u) {
        return new Promise(function (l, f) {
          dracoLoader.decodeDracoFile(
            u,
            function (/** @type {THREE.BufferGeometry} */ geometry2) {
              for (let p in geometry2.attributes) {
                let attribute = geometry2.attributes[p],
                  normalized = i[p]
                normalized !== void 0 && (attribute.normalized = normalized)
              }
              l(geometry2)
            },
            c,
            a,
            L,
            f,
          )
        })
      })
    }
  },
  qe = class {
    constructor() {
      this.name = T.KHR_TEXTURE_TRANSFORM
    }
    extendTexture(/** @type {THREE.Texture} */ e, /** @type {Gl.Transform} */ t) {
      if (
        (t.texCoord === void 0 || t.texCoord === e.channel) &&
        t.offset === void 0 &&
        t.rotation === void 0 &&
        t.scale === void 0
      )
        return e
      if (
        ((e = e.clone()),
        t.texCoord !== void 0 && (e.channel = t.texCoord),
        t.offset !== void 0 && e.offset.fromArray(t.offset),
        t.rotation !== void 0 && (e.rotation = t.rotation),
        t.scale !== void 0 && e.repeat.fromArray(t.scale),
        t.rotation !== void 0)
      ) {
        let cosine = Math.cos(e.rotation),
          sine = Math.sin(e.rotation)
        ;(e.matrix.set(
          e.repeat.x * cosine,
          e.repeat.y * sine,
          e.offset.x,
          -e.repeat.x * sine,
          e.repeat.y * cosine,
          e.offset.y,
          0,
          0,
          1,
        ),
          (e.matrixAutoUpdate = !1))
      }
      return ((e.needsUpdate = !0), e)
    }
  },
  Xe = class {
    constructor() {
      this.name = T.KHR_MESH_QUANTIZATION
    }
  },
  Z = class extends bt {
    constructor(/** @type {THREE.TypedArray} */ e, /** @type {THREE.TypedArray} */ t, /** @type {number} */ n, /** @type {THREE.TypedArray} */ s) {
      super(e, t, n, s)
    }
    copySampleValue_(/** @type {number} */ e) {
      let resultBuffer = this.resultBuffer,
        sampleValues = this.sampleValues,
        valueSize = this.valueSize,
        r = e * valueSize * 3 + valueSize
      for (let index = 0; index !== valueSize; index++) resultBuffer[index] = sampleValues[r + index]
      return resultBuffer
    }
    interpolate_(/** @type {number} */ e, /** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ s) {
      let resultBuffer = this.resultBuffer,
        sampleValues = this.sampleValues,
        valueSize = this.valueSize,
        i = valueSize * 2,
        a = valueSize * 3,
        u = s - t,
        l = (n - t) / u,
        f = l * l,
        h = f * l,
        p = e * a,
        g = p - a,
        m = -2 * h + 3 * f,
        R = h - f,
        _ = 1 - m,
        y = R - f + l
      for (let index = 0; index !== valueSize; index++) {
        let sampleValue = sampleValues[g + index + valueSize],
          M = sampleValues[g + index + i] * u,
          sampleValue2 = sampleValues[p + index + valueSize],
          E = sampleValues[p + index] * u
        resultBuffer[index] = _ * sampleValue + y * M + m * sampleValue2 + R * E
      }
      return resultBuffer
    }
  },
  quaternion2 = new Quaternion(),
  We = class extends Z {
    interpolate_(/** @type {number} */ e, /** @type {number} */ t, /** @type {number} */ n, /** @type {number} */ s) {
      let r = super.interpolate_(e, t, n, s)
      return (quaternion2.fromArray(r).normalize().toArray(r), r)
    }
  },
  N = {
    FLOAT: 5126,
    FLOAT_MAT3: 35675,
    FLOAT_MAT4: 35676,
    FLOAT_VEC2: 35664,
    FLOAT_VEC3: 35665,
    FLOAT_VEC4: 35666,
    LINEAR: 9729,
    REPEAT: 10497,
    SAMPLER_2D: 35678,
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
    UNSIGNED_BYTE: 5121,
    UNSIGNED_SHORT: 5123,
  },
  U = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  },
  zt = {
    9728: te,
    9729: q,
    9984: st,
    9985: it,
    9986: rt,
    9987: ne,
  },
  qt = {
    33071: tt,
    33648: nt,
    10497: z,
  },
  we = {
    SCALAR: 1,
    VEC2: 2,
    VEC3: 3,
    VEC4: 4,
    MAT2: 4,
    MAT3: 9,
    MAT4: 16,
  },
  /** @type {Record<string,string>} */ Ye = {
    POSITION: 'position',
    NORMAL: 'normal',
    TANGENT: 'tangent',
    TEXCOORD_0: 'uv',
    TEXCOORD_1: 'uv1',
    TEXCOORD_2: 'uv2',
    TEXCOORD_3: 'uv3',
    COLOR_0: 'color',
    WEIGHTS_0: 'skinWeight',
    JOINTS_0: 'skinIndex',
  },
  C = {
    scale: 'scale',
    translation: 'position',
    rotation: 'quaternion',
    weights: 'morphTargetInfluences',
  },
  $t = {
    CUBICSPLINE: void 0,
    LINEAR: se,
    STEP: ot,
  },
  Me = {
    OPAQUE: 'OPAQUE',
    MASK: 'MASK',
    BLEND: 'BLEND',
  }
function en(/** @type {Gl.Cache} */ d) {
  return (
    d.DefaultMaterial === void 0 &&
      (d.DefaultMaterial = new MeshStandardMaterial({
        color: 16777215,
        emissive: 0,
        metalness: 1,
        roughness: 1,
        transparent: !1,
        depthTest: !0,
        side: $e,
      })),
    d.DefaultMaterial
  )
}
function v(/** @type {Gl.Extensions} */ d, /** @type {Gl.Decorated} */ e, /** @type {Gl.Properties} */ t) {
  for (let n in t.extensions)
    d[n] === void 0 &&
      ((e.userData.gltfExtensions = e.userData.gltfExtensions || {}),
      (e.userData.gltfExtensions[n] = t.extensions[n]))
}
function I(/** @type {Gl.Decorated} */ d, /** @type {Gl.Properties} */ e) {
  e.extras !== void 0 &&
    (typeof e.extras == 'object'
      ? Object.assign(d.userData, e.extras)
      : console.warn('THREE.GLTFLoader: Ignoring primitive type .extras, ' + e.extras))
}
function tn(/** @type {THREE.BufferGeometry} */ geometry, /** @type {Gl.Index[]} */ e, /** @type {Gl.Reader} */ t) {
  let n = !1,
    s = !1,
    r = !1
  for (let index = 0, u = e.length; index < u; index++) {
    let l = e[index]
    if (
      (l.POSITION !== void 0 && (n = !0),
      l.NORMAL !== void 0 && (s = !0),
      l.COLOR_0 !== void 0 && (r = !0),
      n && s && r)
    )
      break
  }
  if (!n && !s && !r) return Promise.resolve(geometry)
  let o = [],
    c = [],
    i = []
  for (let index2 = 0, u = e.length; index2 < u; index2++) {
    let l = e[index2]
    if (n) {
      let f = l.POSITION !== void 0 ? t.getDependency('accessor', l.POSITION) : geometry.attributes.position
      o.push(f)
    }
    if (s) {
      let f = l.NORMAL !== void 0 ? t.getDependency('accessor', l.NORMAL) : geometry.attributes.normal
      c.push(f)
    }
    if (r) {
      let f = l.COLOR_0 !== void 0 ? t.getDependency('accessor', l.COLOR_0) : geometry.attributes.color
      i.push(f)
    }
  }
  return Promise.all([Promise.all(o), Promise.all(c), Promise.all(i)]).then(function (a) {
    let position = a[0],
      normal = a[1],
      color = a[2]
    return (
      n && (geometry.morphAttributes.position = position),
      s && (geometry.morphAttributes.normal = normal),
      r && (geometry.morphAttributes.color = color),
      (geometry.morphTargetsRelative = !0),
      geometry
    )
  })
}
function nn(/** @type {THREE.Mesh|THREE.Points|THREE.Line} */ d, /** @type {Gl.Mesh} */ e) {
  if ((d.updateMorphTargets(), e.weights !== void 0))
    for (let index = 0, n = e.weights.length; index < n; index++) /** @type {number[]} */ (d.morphTargetInfluences)[index] = e.weights[index]
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    let targetNames = e.extras.targetNames
    if (/** @type {number[]} */ (d.morphTargetInfluences).length === targetNames.length) {
      d.morphTargetDictionary = {}
      for (let index2 = 0, s = targetNames.length; index2 < s; index2++) d.morphTargetDictionary[targetNames[index2]] = index2
    } else console.warn('THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.')
  }
}
function sn(/** @type {Gl.Primitive} */ geometry) {
  let e,
    geometry2 = geometry.extensions && geometry.extensions[T.KHR_DRACO_MESH_COMPRESSION]
  if (
    (geometry2
      ? (e = 'draco:' + geometry2.bufferView + ':' + geometry2.indices + ':' + be(geometry2.attributes))
      : (e = geometry.indices + ':' + be(geometry.attributes) + ':' + geometry.mode),
    geometry.targets !== void 0)
  )
    for (let index = 0, s = geometry.targets.length; index < s; index++) e += ':' + be(geometry.targets[index])
  return e
}
function be(/** @type {Gl.Index} */ d) {
  let e = '',
    t = Object.keys(d).sort()
  for (let index = 0, s = t.length; index < s; index++) e += t[index] + ':' + d[t[index]] + ';'
  return e
}
function Qe(/** @type {THREE.TypedArrayConstructor} */ d) {
  switch (d) {
    case Int8Array:
      return 1 / 127
    case Uint8Array:
      return 1 / 255
    case Int16Array:
      return 1 / 32767
    case Uint16Array:
      return 1 / 65535
    default:
      throw new Error('THREE.GLTFLoader: Unsupported normalized accessor component type.')
  }
}
function rn(/** @type {string} */ d) {
  return d.search(/\.jpe?g($|\?)/i) > 0 || d.search(/^data\:image\/jpeg/) === 0
    ? 'image/jpeg'
    : d.search(/\.webp($|\?)/i) > 0 || d.search(/^data\:image\/webp/) === 0
      ? 'image/webp'
      : d.search(/\.ktx2($|\?)/i) > 0 || d.search(/^data\:image\/ktx2/) === 0
        ? 'image/ktx2'
        : 'image/png'
}
var matrix42 = new Matrix4(),
  Je = class {
    constructor(/** @type {Gl.Document} */ json = /** @type {Gl.Document} */ ({}), /** @type {Gl.Options} */ options = /** @type {Gl.Options} */ ({})) {
      ;((this.json = json),
        (this.extensions = /** @type {Gl.Extensions & Gl.ExtensionHooks} */ ({})),
        (this.plugins = /** @type {Gl.Plugins} */ ({})),
        (this.options = options),
        (this.cache = new /** @type {typeof Jt & {new():Gl.Cache}} */ (Jt)()),
        (this.associations = new Map()),
        (this.primitiveCache = /** @type {Record<string,{primitive:Gl.Primitive;promise:Promise<THREE.BufferGeometry>}>} */ ({})),
        (this.nodeCache = /** @type {Record<number, Promise<THREE.Object3D>>} */ ({})),
        (this.meshCache = /** @type {Gl.Refs} */ ({
          refs: {},
          uses: {},
        })),
        (this.cameraCache = /** @type {Gl.Refs} */ ({
          refs: {},
          uses: {},
        })),
        (this.lightCache = /** @type {Gl.Refs} */ ({
          refs: {},
          uses: {},
        })),
        (this.sourceCache = /** @type {Record<number, Promise<THREE.Texture>>} */ ({})),
        (this.textureCache = /** @type {Partial<Record<string, Promise<Gl.Texture|null>>>} */ ({})),
        (this.nodeNamesUsed = /** @type {Gl.Index} */ ({})))
      let n = !1,
        s = -1,
        r = !1,
        /** @type {string|number} */ o = -1
      if (typeof navigator < 'u' && typeof navigator.userAgent < 'u') {
        let userAgent = navigator.userAgent
        n = /^((?!chrome|android).)*safari/i.test(userAgent) === !0
        let i = userAgent.match(/Version\/(\d+)/)
        ;((s = n && i ? parseInt(i[1], 10) : -1),
          (r = userAgent.indexOf('Firefox') > -1),
          (o = r ? /** @type {RegExpMatchArray} */ (userAgent.match(/Firefox\/([0-9]+)\./))[1] : -1))
      }
      ;(typeof createImageBitmap > 'u' || (n && s < 17) || (r && /** @type {number} */ (o) < 98)
        ? ((this.textureLoader = new Nt(this.options.manager)),
          this.textureLoader.setPriority(this.options.priority),
          this.textureLoader.setCache(this.options.cache))
        : ((this.textureLoader = new ImageBitmapLoader(this.options.manager)),
          this.textureLoader.setPriority(this.options.priority),
          this.textureLoader.setCache(this.options.cache)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setWithCredentials(this.options.withCredentials),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new me(this.options.manager)),
        this.fileLoader.setPriority(this.options.priority),
        this.fileLoader.setCache(this.options.cache),
        this.fileLoader.setResponseType('arraybuffer'),
        (this.options.withCredentials || this.options.crossOrigin === 'use-credentials') &&
          this.fileLoader.setWithCredentials(!0))
    }
    setExtensions(/** @type {Gl.Extensions} */ extensions) {
      this.extensions = /** @type {Gl.Extensions & Gl.ExtensionHooks} */ (extensions)
    }
    setPlugins(/** @type {Gl.Plugins} */ plugins) {
      this.plugins = plugins
    }
    /** @param {(err:Error|ErrorEvent)=>void} [t] */ parse(/** @type {(gltf:LibraryTypes.Gltf)=>void} */ e, t) {
      let parser = /** @type {LibraryTypes.Parser & this} */ (this),
        json = this.json,
        extensions = this.extensions
      ;(this.cache.removeAll(),
        (this.nodeCache = {}),
        this._invokeAll(function (o) {
          return o._markDefs && o._markDefs()
        }),
        Promise.all(
          this._invokeAll(function (o) {
            return o.beforeRoot && o.beforeRoot()
          }),
        )
          .then(function () {
            return Promise.all(/** @type {const} */ ([
              parser.getDependencies('scene'),
              parser.getDependencies('animation'),
              parser.getDependencies('camera'),
            ]))
          })
          .then(function (o) {
            let c = {
              scene: o[0][json.scene || 0],
              scenes: o[0],
              animations: o[1],
              cameras: o[2],
              asset: json.asset,
              parser,
              userData: {},
            }
            return (
              v(extensions, c, json),
              I(c, json),
              Promise.all(
                parser._invokeAll(function (i) {
                  return i.afterRoot && i.afterRoot(c)
                }),
              ).then(function () {
                for (let scene of c.scenes) scene.updateMatrixWorld()
                e(c)
              })
            )
          })
          .catch(t))
    }
    _markDefs() {
      let e = this.json.nodes || [],
        t = this.json.skins || [],
        n = this.json.meshes || []
      for (let index = 0, r = t.length; index < r; index++) {
        let joints = t[index].joints
        for (let index2 = 0, i = joints.length; index2 < i; index2++) e[joints[index2]].isBone = !0
      }
      for (let index3 = 0, r = e.length; index3 < r; index3++) {
        let o = e[index3]
        ;(o.mesh !== void 0 &&
          (this._addNodeRef(this.meshCache, o.mesh), o.skin !== void 0 && (n[o.mesh].isSkinnedMesh = !0)),
          o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera))
      }
    }
    _addNodeRef(/** @type {Gl.Refs} */ e, /** @type {number} */ t) {
      t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++)
    }
    _getNodeRef(/** @type {Gl.Refs} */ e, /** @type {number} */ t, /** @type {THREE.Object3D} */ n) {
      if (e.refs[t] <= 1) return n
      let s = n.clone(),
        r = (/** @type {THREE.Object3D} */ o, /** @type {THREE.Object3D} */ c) => {
          let association = this.associations.get(o)
          association != null && this.associations.set(c, association)
          for (let [a, u] of o.children.entries()) r(u, c.children[a])
        }
      return (r(n, s), (s.name += '_instance_' + e.uses[t]++), s)
    }
    /** @template T @returns {Exclude<NonNullable<T>,false> | null} @param {(plugin:Gl.Plugin)=>T} e */ _invokeOne(e) {
      let t = Object.values(this.plugins)
      t.push(this)
      for (let index = 0; index < t.length; index++) {
        let s = e(t[index])
        if (s) return /** @type {Exclude<NonNullable<T>,false>} */ (s)
      }
      return null
    }
    /** @template T @param {(plugin:Gl.Plugin)=>T} e */ _invokeAll(e) {
      let t = Object.values(this.plugins)
      t.unshift(this)
      let n = []
      for (let index = 0; index < t.length; index++) {
        let r = e(t[index])
        r && n.push(r)
      }
      return n
    }
    /** @template {keyof Gl.Dependency} K @param {K} e @param {number} t @returns {Promise<Gl.Dependency[K]>} */ getDependency(e, t) {
      let n = e + ':' + t,
        s = this.cache.get(n)
      if (!s) {
        switch (e) {
          case 'scene':
            s = this.loadScene(t)
            break
          case 'node':
            s = this._invokeOne(function (r) {
              return r.loadNode && r.loadNode(t)
            })
            break
          case 'mesh':
            s = this._invokeOne(function (r) {
              return r.loadMesh && r.loadMesh(t)
            })
            break
          case 'accessor':
            s = this.loadAccessor(t)
            break
          case 'bufferView':
            s = this._invokeOne(function (r) {
              return r.loadBufferView && r.loadBufferView(t)
            })
            break
          case 'buffer':
            s = this.loadBuffer(t)
            break
          case 'material':
            s = this._invokeOne(function (r) {
              return r.loadMaterial && r.loadMaterial(t)
            })
            break
          case 'texture':
            s = this._invokeOne(function (r) {
              return r.loadTexture && r.loadTexture(t)
            })
            break
          case 'skin':
            s = this.loadSkin(t)
            break
          case 'animation':
            s = this._invokeOne(function (r) {
              return r.loadAnimation && r.loadAnimation(t)
            })
            break
          case 'camera':
            s = this.loadCamera(t)
            break
          default:
            if (
              ((s = this._invokeOne(/** @this {Gl.Plugin | undefined} */ function (r) {
                return r != this && r.getDependency && r.getDependency(e, t)
              })),
              !s)
            )
              throw new Error('Unknown type: ' + e)
            break
        }
        this.cache.add(n, s)
      }
      return /** @type {Promise<Gl.Dependency[K]>} */ (s)
    }
    /** @template {keyof Gl.Dependency} K @param {K} e @returns {Promise<Gl.Dependency[K][]>} */ getDependencies(e) {
      let t = this.cache.get(e)
      if (!t) {
        let n = this,
          s = this.json[/** @type {Gl.Collection} */ (e + (e === 'mesh' ? 'es' : 's'))] || []
        ;((t = Promise.all(
          s.map(function (r, o) {
            return n.getDependency(e, o)
          }),
        )),
          this.cache.add(e, t))
      }
      return /** @type {Promise<Gl.Dependency[K][]>} */ (t)
    }
    loadBuffer(/** @type {number} */ e) {
      let buffer = this.json.buffers[e],
        fileLoader = this.fileLoader
      if (buffer.type && buffer.type !== 'arraybuffer')
        throw new Error('THREE.GLTFLoader: ' + buffer.type + ' buffer type is not supported.')
      if (buffer.uri === void 0 && e === 0) return Promise.resolve(this.extensions[T.KHR_BINARY_GLTF].body)
      let options = this.options
      return new Promise(function (r, o) {
        fileLoader.load(B.resolveURL(buffer.uri, options.path), r, void 0, function () {
          o(new Error('THREE.GLTFLoader: Failed to load buffer "' + buffer.uri + '".'))
        })
      })
    }
    loadBufferView(/** @type {number} */ e) {
      let bufferView = this.json.bufferViews[e]
      return this.getDependency('buffer', bufferView.buffer).then(function (n) {
        let s = bufferView.byteLength || 0,
          r = bufferView.byteOffset || 0
        return n.slice(r, r + s)
      })
    }
    loadAccessor(/** @type {number} */ e) {
      let t = this,
        json = this.json,
        accessor = this.json.accessors[e]
      if (accessor.bufferView === void 0 && accessor.sparse === void 0) {
        let o = we[accessor.type],
          c = U[accessor.componentType],
          i = accessor.normalized === !0,
          a = new c(accessor.count * o)
        return Promise.resolve(new BufferAttribute(a, o, i))
      }
      let r = []
      return (
        accessor.bufferView !== void 0 ? r.push(this.getDependency('bufferView', accessor.bufferView)) : r.push(null),
        accessor.sparse !== void 0 &&
          (r.push(this.getDependency('bufferView', accessor.sparse.indices.bufferView)),
          r.push(this.getDependency('bufferView', accessor.sparse.values.bufferView))),
        Promise.all(r).then(function (o) {
          let c = o[0],
            i = we[accessor.type],
            a = U[accessor.componentType],
            BYTES_PER_ELEMENT = a.BYTES_PER_ELEMENT,
            l = BYTES_PER_ELEMENT * i,
            f = accessor.byteOffset || 0,
            h = accessor.bufferView !== void 0 ? json.bufferViews[accessor.bufferView].byteStride : void 0,
            normalized = accessor.normalized === !0,
            g,
            m
          if (h && h !== l) {
            let R = Math.floor(f / h),
              _ = 'InterleavedBuffer:' + accessor.bufferView + ':' + accessor.componentType + ':' + R + ':' + accessor.count,
              y = /** @type {THREE.InterleavedBuffer|undefined} */ (t.cache.get(_))
            ;(y || ((g = new a(/** @type {ArrayBuffer} */ (c), R * h, (accessor.count * h) / BYTES_PER_ELEMENT)), (y = new InterleavedBuffer(g, h / BYTES_PER_ELEMENT)), t.cache.add(_, y)),
              (m = new InterleavedBufferAttribute(y, i, (f % h) / BYTES_PER_ELEMENT, normalized)))
          } else
            (c === null ? (g = new a(accessor.count * i)) : (g = new a(c, f, accessor.count * i)), (m = new BufferAttribute(g, i, normalized)))
          if (accessor.sparse !== void 0) {
            let SCALAR = we.SCALAR,
              _ = U[accessor.sparse.indices.componentType],
              y = accessor.sparse.indices.byteOffset || 0,
              A = accessor.sparse.values.byteOffset || 0,
              w = new _(/** @type {ArrayBuffer} */ (o[1]), y, accessor.sparse.count * SCALAR),
              M = new a(/** @type {ArrayBuffer} */ (o[2]), A, accessor.sparse.count * i)
            ;(c !== null && (m = new BufferAttribute(m.array.slice(), m.itemSize, m.normalized)), (m.normalized = !1))
            for (let index = 0, E = w.length; index < E; index++) {
              let H = w[index]
              if (
                (m.setX(H, M[index * i]),
                i >= 2 && m.setY(H, M[index * i + 1]),
                i >= 3 && m.setZ(H, M[index * i + 2]),
                i >= 4 && m.setW(H, M[index * i + 3]),
                i >= 5)
              )
                throw new Error('THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.')
            }
            m.normalized = normalized
          }
          return m
        })
      )
    }
    loadTexture(/** @type {number} */ e) {
      let json = this.json,
        options = this.options,
        source = json.textures[e].source,
        image = json.images[source],
        textureLoader = this.textureLoader
      if (image.uri) {
        let handler = options.manager.getHandler(image.uri)
        handler !== null && (textureLoader = /** @type {typeof textureLoader} */ (handler))
      }
      return this.loadTextureImage(e, source, textureLoader)
    }
    loadTextureImage(/** @type {number} */ textures, /** @type {number} */ t, /** @type {Gl.TextureSource} */ n) {
      let s = this,
        json = this.json,
        texture = json.textures[textures],
        image = json.images[t],
        i = (image.uri || image.bufferView) + ':' + texture.sampler
      if (this.textureCache[i]) return this.textureCache[i]
      let a = this.loadImageSource(t, n)
        .then(function (/** @type {Gl.Texture} */ texture2) {
          ;((texture2.flipY = !1),
            (texture2.name = texture.name || image.name || ''),
            texture2.name === '' &&
              typeof image.uri == 'string' &&
              image.uri.startsWith('data:image/') === !1 &&
              (texture2.name = image.uri))
          let texture3 = (json.samplers || {})[texture.sampler] || {}
          return (
            (texture2.magFilter = zt[texture3.magFilter] || q),
            (texture2.minFilter = zt[texture3.minFilter] || ne),
            (texture2.wrapS = qt[texture3.wrapS] || z),
            (texture2.wrapT = qt[texture3.wrapT] || z),
            (texture2.generateMipmaps = !texture2.isCompressedTexture && texture2.minFilter !== te && texture2.minFilter !== q),
            s.associations.set(texture2, {
              textures,
            }),
            texture2
          )
        })
        .catch(function () {
          return null
        })
      return ((this.textureCache[i] = a), a)
    }
    loadImageSource(/** @type {number} */ e, /** @type {Gl.TextureSource} */ t) {
      let n = this,
        json = this.json,
        options = this.options
      if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((f) => f.clone())
      let image = json.images[e],
        c = self.URL || self.webkitURL,
        /** @type {string|Promise<string>} */ i = image.uri || '',
        a = !1,
        /** @type {Promise<THREE.Texture>} */ u
      if (t.isKTX2Loader === !0 && image.bufferView !== void 0)
        u = n.getDependency('bufferView', image.bufferView).then(function (f) {
          return new Promise(function (h, p) {
            /** @type {NonNullable<Gl.TextureSource["parse"]>} */ (t.parse)(f, h, p)
          })
        })
      else {
        if (image.bufferView !== void 0)
          i = n.getDependency('bufferView', image.bufferView).then(function (f) {
            a = !0
            let blob = new Blob([f], {
              type: image.mimeType,
            })
            return ((i = c.createObjectURL(blob)), i)
          })
        else if (image.uri === void 0)
          throw new Error('THREE.GLTFLoader: Image ' + e + ' is missing URI and bufferView')
        u = Promise.resolve(i).then(function (f) {
          return new Promise(function (h, p) {
            let g = h
            ;(t.isImageBitmapLoader === !0 &&
              (g = function (m) {
                let texture = new Texture(m)
                ;((texture.needsUpdate = !0), h(texture))
              }),
              t.load(B.resolveURL(f, options.path), /** @type {(image:THREE.Texture|ImageBitmap)=>void} */ (g), void 0, p))
          })
        })
      }
      let l = u
        .then(function (/** @type {THREE.Texture} */ f) {
          return (
            a === !0 && c.revokeObjectURL(/** @type {string} */ (i)),
            I(f, image),
            (f.userData.mimeType = image.mimeType || rn(image.uri)),
            f
          )
        })
        .catch(function (f) {
          throw (console.error("THREE.GLTFLoader: Couldn't load texture", i), f)
        })
      return ((this.sourceCache[e] = l), l)
    }
    /** @param {string} [colorSpace] */ assignTexture(/** @type {Gl.MaterialOptions} */ e, /** @type {string} */ t, /** @type {Gl.TextureInfo} */ n, /** @type {string | undefined} */ colorSpace) {
      let r = this
      return this.getDependency('texture', n.index).then(function (texture) {
        if (!texture) return null
        if (
          (n.texCoord !== void 0 && n.texCoord > 0 && ((texture = texture.clone()), (texture.channel = n.texCoord)),
          r.extensions[T.KHR_TEXTURE_TRANSFORM])
        ) {
          let c = n.extensions !== void 0 ? n.extensions[T.KHR_TEXTURE_TRANSFORM] : void 0
          if (c) {
            let association = r.associations.get(texture)
            ;((texture = r.extensions[T.KHR_TEXTURE_TRANSFORM].extendTexture(texture, c)), r.associations.set(texture, association))
          }
        }
        return (colorSpace !== void 0 && (texture.colorSpace = colorSpace), (/** @type {Record<string,THREE.Texture>} */ (e)[t] = texture), texture)
      })
    }
    assignFinalMaterial(/** @type {Gl.Model} */ mesh) {
      let geometry = mesh.geometry,
        material = mesh.material,
        s = geometry.attributes.tangent === void 0,
        r = geometry.attributes.color !== void 0,
        o = geometry.attributes.normal === void 0
      if (mesh.isPoints) {
        let c = 'PointsMaterial:' + material.uuid,
          i = /** @type {THREE.PointsMaterial|undefined} */ (this.cache.get(c))
        ;(i ||
          ((i = new PointsMaterial()),
          Material.prototype.copy.call(i, material),
          i.color.copy(material.color),
          (i.map = material.map),
          (i.sizeAttenuation = !1),
          this.cache.add(c, i)),
          (material = i))
      } else if (mesh.isLine) {
        let c = 'LineBasicMaterial:' + material.uuid,
          i = /** @type {THREE.LineBasicMaterial|undefined} */ (this.cache.get(c))
        ;(i ||
          ((i = new LineBasicMaterial()),
          Material.prototype.copy.call(i, material),
          i.color.copy(material.color),
          (i.map = material.map),
          this.cache.add(c, i)),
          (material = i))
      }
      if (s || r || o) {
        let c = 'ClonedMaterial:' + material.uuid + ':'
        ;(s && (c += 'derivative-tangents:'), r && (c += 'vertex-colors:'), o && (c += 'flat-shading:'))
        let i = /** @type {Gl.Model["material"]|undefined} */ (this.cache.get(c))
        ;(i ||
          ((i = material.clone()),
          r && (i.vertexColors = !0),
          o && (i.flatShading = !0),
          s &&
            (i.normalScale && (i.normalScale.y *= -1),
            i.clearcoatNormalScale && (i.clearcoatNormalScale.y *= -1)),
          this.cache.add(c, i),
          this.associations.set(i, this.associations.get(material))),
          (material = i))
      }
      mesh.material = material
    }
    getMaterialType() {
      return MeshStandardMaterial
    }
    loadMaterial(/** @type {number} */ materials) {
      let t = this,
        json = this.json,
        extensions = this.extensions,
        material = json.materials[materials],
        /** @type {typeof THREE.MeshBasicMaterial|typeof THREE.MeshStandardMaterial|typeof THREE.MeshPhysicalMaterial} */ o,
        /** @type {Gl.MaterialOptions} */ material2 = {},
        i = material.extensions || {},
        a = []
      if (i[T.KHR_MATERIALS_UNLIT]) {
        let extension = extensions[T.KHR_MATERIALS_UNLIT]
        ;((o = extension.getMaterialType()), a.push(extension.extendParams(material2, material, t)))
      } else {
        let l = material.pbrMetallicRoughness || {}
        if (((material2.color = new Color(1, 1, 1)), (material2.opacity = 1), Array.isArray(l.baseColorFactor))) {
          let baseColorFactor = l.baseColorFactor
          ;(material2.color.setRGB(baseColorFactor[0], baseColorFactor[1], baseColorFactor[2], L), (material2.opacity = baseColorFactor[3]))
        }
        ;(l.baseColorTexture !== void 0 && a.push(t.assignTexture(material2, 'map', l.baseColorTexture, D)),
          (material2.metalness = l.metallicFactor !== void 0 ? l.metallicFactor : 1),
          (material2.roughness = l.roughnessFactor !== void 0 ? l.roughnessFactor : 1),
          l.metallicRoughnessTexture !== void 0 &&
            (a.push(t.assignTexture(material2, 'metalnessMap', l.metallicRoughnessTexture)),
            a.push(t.assignTexture(material2, 'roughnessMap', l.metallicRoughnessTexture))),
          (o = /** @type {typeof THREE.MeshStandardMaterial|typeof THREE.MeshPhysicalMaterial} */ (this._invokeOne(function (f) {
            return f.getMaterialType && f.getMaterialType(materials)
          }))),
          a.push(
            Promise.all(
              this._invokeAll(function (f) {
                return f.extendMaterialParams && f.extendMaterialParams(materials, material2)
              }),
            ),
          ))
      }
      material.doubleSided === !0 && (material2.side = et)
      let u = material.alphaMode || Me.OPAQUE
      if (
        (u === Me.BLEND
          ? ((material2.transparent = !0), (material2.depthWrite = !1))
          : ((material2.transparent = !1),
            u === Me.MASK && (material2.alphaTest = material.alphaCutoff !== void 0 ? material.alphaCutoff : 0.5)),
        material.normalTexture !== void 0 &&
          o !== MeshBasicMaterial &&
          (a.push(t.assignTexture(material2, 'normalMap', material.normalTexture)),
          (material2.normalScale = new Vector2(1, 1)),
          material.normalTexture.scale !== void 0))
      ) {
        let scale = /** @type {Gl.TextureInfo & {scale:number}} */ (material.normalTexture).scale
        ;/** @type {THREE.Vector2} */ (material2.normalScale).set(scale, scale)
      }
      if (
        (material.occlusionTexture !== void 0 &&
          o !== MeshBasicMaterial &&
          (a.push(t.assignTexture(material2, 'aoMap', material.occlusionTexture)),
          material.occlusionTexture.strength !== void 0 && (material2.aoMapIntensity = material.occlusionTexture.strength)),
        material.emissiveFactor !== void 0 && o !== MeshBasicMaterial)
      ) {
        let emissiveFactor = /** @type {number[]} */ (material.emissiveFactor)
        material2.emissive = new Color().setRGB(emissiveFactor[0], emissiveFactor[1], emissiveFactor[2], L)
      }
      return (
        material.emissiveTexture !== void 0 &&
          o !== MeshBasicMaterial &&
          a.push(t.assignTexture(material2, 'emissiveMap', material.emissiveTexture, D)),
        Promise.all(a).then(function () {
          let l = new o(material2)
          return (
            material.name && (l.name = material.name),
            I(l, material),
            t.associations.set(l, {
              materials,
            }),
            material.extensions && v(extensions, l, material),
            l
          )
        })
      )
    }
    createUniqueName(/** @type {string} */ e) {
      let t = vt.sanitizeNodeName(e || '')
      return t in this.nodeNamesUsed ? t + '_' + ++this.nodeNamesUsed[t] : ((this.nodeNamesUsed[t] = 0), t)
    }
    loadGeometries(/** @type {Gl.Primitive[]} */ e) {
      let t = this,
        extensions = this.extensions,
        primitiveCache = this.primitiveCache
      function r(/** @type {Gl.Primitive} */ c) {
        return extensions[T.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c, t).then(function (/** @type {THREE.BufferGeometry} */ i) {
          return Xt(i, c, t)
        })
      }
      let o = []
      for (let index = 0, i = e.length; index < i; index++) {
        let primitive = e[index],
          u = sn(primitive),
          l = primitiveCache[u]
        if (l) o.push(l.promise)
        else {
          let promise
          ;(primitive.extensions && primitive.extensions[T.KHR_DRACO_MESH_COMPRESSION]
            ? (promise = r(primitive))
            : (promise = Xt(new BufferGeometry(), primitive, t)),
            primitive.mode === N.TRIANGLE_STRIP
              ? (promise = promise.then((/** @type {THREE.BufferGeometry} */ h) => Te(h, at)))
              : primitive.mode === N.TRIANGLE_FAN && (promise = promise.then((/** @type {THREE.BufferGeometry} */ h) => Te(h, ct))),
            (primitiveCache[u] = {
              primitive,
              promise,
            }),
            o.push(promise))
        }
      }
      return Promise.all(o)
    }
    loadMesh(/** @type {number} */ meshes) {
      let t = this,
        json = this.json,
        extensions = this.extensions,
        meshe = json.meshes[meshes],
        primitives = meshe.primitives,
        c = []
      for (let index = 0, a = primitives.length; index < a; index++) {
        let u = primitives[index].material === void 0 ? en(this.cache) : this.getDependency('material', /** @type {number} */ (primitives[index].material))
        c.push(u)
      }
      return (
        c.push(t.loadGeometries(primitives)),
        Promise.all(c).then(async function (i) {
          let a = /** @type {Gl.Dependency["material"][]} */ (i.slice(0, i.length - 1)),
            u = /** @type {THREE.BufferGeometry[]} */ (i[i.length - 1]),
            l = []
          for (let index2 = 0, p = u.length; index2 < p; index2++) {
            let g = u[index2],
              primitive = primitives[index2],
              R,
              _ = a[index2]
            if (
              primitive.mode === N.TRIANGLES ||
              primitive.mode === N.TRIANGLE_STRIP ||
              primitive.mode === N.TRIANGLE_FAN ||
              primitive.mode === void 0
            ) {
              let y = meshe.isSkinnedMesh === !0,
                A = g.hasAttribute('skinIndex') && g.hasAttribute('skinWeight')
              ;(y &&
                A === !1 &&
                console.warn(
                  'THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.',
                ),
                (R = y && A ? new SkinnedMesh(g, _) : new Mesh(g, _)),
                /** @type {THREE.SkinnedMesh<THREE.BufferGeometry,Gl.Dependency['material']>} */ (R).isSkinnedMesh === !0 && /** @type {THREE.SkinnedMesh<THREE.BufferGeometry,Gl.Dependency['material']>} */ (R).normalizeSkinWeights())
            } else if (primitive.mode === N.LINES) R = new LineSegments(g, _)
            else if (primitive.mode === N.LINE_STRIP) R = new Line(g, _)
            else if (primitive.mode === N.LINE_LOOP) R = new LineLoop(g, _)
            else if (primitive.mode === N.POINTS) R = new Points(g, _)
            else throw new Error('THREE.GLTFLoader: Primitive mode unsupported: ' + primitive.mode)
            ;(Object.keys(R.geometry.morphAttributes).length > 0 && nn(R, meshe),
              (R.name = t.createUniqueName(meshe.name || 'mesh_' + meshes)),
              I(R, meshe),
              primitive.extensions && v(extensions, R, primitive),
              t.assignFinalMaterial(R),
              l.push(R))
          }
          for (let index3 = 0, p = l.length; index3 < p; index3++)
            t.associations.set(l[index3], {
              meshes,
              primitives: index3,
            })
          if (l.length === 1) return (meshe.extensions && v(extensions, l[0], meshe), l[0])
          let group = new Group()
          ;(meshe.extensions && v(extensions, group, meshe),
            t.associations.set(group, {
              meshes,
            }))
          for (let index4 = 0, p = l.length; index4 < p; index4++) group.add(l[index4])
          return group
        })
      )
    }
    loadCamera(/** @type {number} */ e) {
      let t,
        camera = this.json.cameras[e],
        s = camera[camera.type]
      if (!s) {
        console.warn('THREE.GLTFLoader: Missing camera parameters.')
        return
      }
      return (
        camera.type === 'perspective'
          ? (t = new PerspectiveCamera(ut.radToDeg(s.yfov), s.aspectRatio || 1, s.znear || 1, s.zfar || 2e6))
          : camera.type === 'orthographic' && (t = new OrthographicCamera(-s.xmag, s.xmag, s.ymag, -s.ymag, s.znear, s.zfar)),
        camera.name && (/** @type {THREE.Camera} */ (t).name = this.createUniqueName(camera.name)),
        I(/** @type {THREE.Camera} */ (t), camera),
        Promise.resolve(/** @type {THREE.Camera} */ (t))
      )
    }
    loadSkin(/** @type {number} */ e) {
      let skin = this.json.skins[e],
        n = []
      for (let index = 0, r = skin.joints.length; index < r; index++) n.push(this._loadNodeShallow(skin.joints[index]))
      return (
        skin.inverseBindMatrices !== void 0
          ? n.push(this.getDependency('accessor', skin.inverseBindMatrices))
          : n.push(null),
        Promise.all(n).then(function (s) {
          let r = /** @type {Gl.Attribute|null} */ (s.pop()),
            o = /** @type {THREE.Bone[]} */ (s),
            c = [],
            i = []
          for (let index2 = 0, u = o.length; index2 < u; index2++) {
            let l = o[index2]
            if (l) {
              c.push(l)
              let matrix4 = new Matrix4()
              ;(r !== null && matrix4.fromArray(r.array, index2 * 16), i.push(matrix4))
            } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', skin.joints[index2])
          }
          return new Tt(c, i)
        })
      )
    }
    loadAnimation(/** @type {number} */ e) {
      let json = this.json,
        n = this,
        animation = json.animations[e],
        r = animation.name ? animation.name : 'animation_' + e,
        o = [],
        c = [],
        i = [],
        a = [],
        u = []
      for (let index = 0, f = animation.channels.length; index < f; index++) {
        let channel = animation.channels[index],
          sampler = animation.samplers[channel.sampler],
          target = channel.target,
          node = target.node,
          R = animation.parameters !== void 0 ? animation.parameters[sampler.input] : sampler.input,
          _ = animation.parameters !== void 0 ? animation.parameters[sampler.output] : sampler.output
        target.node !== void 0 &&
          (o.push(this.getDependency('node', node)),
          c.push(this.getDependency('accessor', R)),
          i.push(this.getDependency('accessor', _)),
          a.push(sampler),
          u.push(target))
      }
      return Promise.all([
        Promise.all(o),
        Promise.all(c),
        Promise.all(i),
        Promise.all(a),
        Promise.all(u),
      ]).then(function (l) {
        let f = l[0],
          h = l[1],
          p = l[2],
          g = l[3],
          m = l[4],
          R = []
        for (let index2 = 0, A = f.length; index2 < A; index2++) {
          let w = f[index2],
            M = h[index2],
            x = p[index2],
            E = g[index2],
            H = m[index2]
          if (w === void 0) continue
          w.updateMatrix && w.updateMatrix()
          let $ = n._createAnimationTracks(w, M, x, E, H)
          if ($) for (let index3 = 0; index3 < $.length; index3++) R.push($[index3])
        }
        let _ = new Et(r, void 0, R)
        return (I(_, animation), _)
      })
    }
    createNodeMesh(/** @type {number} */ e) {
      let json = this.json,
        n = this,
        node = json.nodes[e]
      return node.mesh === void 0
        ? null
        : n.getDependency('mesh', node.mesh).then(function (r) {
            let o = n._getNodeRef(n.meshCache, /** @type {number} */ (node.mesh), r)
            return (
              node.weights !== void 0 &&
                o.traverse(function (c) {
                  if (/** @type {THREE.Mesh} */ (c).isMesh)
                    for (let index = 0, a = /** @type {number[]} */ (node.weights).length; index < a; index++)
                      /** @type {THREE.Mesh & {morphTargetInfluences:number[]}} */ (c).morphTargetInfluences[index] = /** @type {number[]} */ (node.weights)[index]
                }),
              o
            )
          })
    }
    loadNode(/** @type {number} */ e) {
      let json = this.json,
        n = this,
        node = json.nodes[e],
        r = n._loadNodeShallow(e),
        o = [],
        c = node.children || []
      for (let index = 0, u = c.length; index < u; index++) o.push(n.getDependency('node', c[index]))
      let i = node.skin === void 0 ? Promise.resolve(null) : n.getDependency('skin', node.skin)
      return Promise.all([r, Promise.all(o), i]).then(function (a) {
        let u = a[0],
          l = a[1],
          f = a[2]
        f !== null &&
          u.traverse(function (h) {
            /** @type {THREE.SkinnedMesh} */ (h).isSkinnedMesh && /** @type {THREE.SkinnedMesh} */ (h).bind(f, matrix42)
          })
        for (let index2 = 0, p = l.length; index2 < p; index2++) u.add(l[index2])
        if (u.userData.pivot !== void 0 && l.length > 0) {
          let pivot = u.userData.pivot,
            p = l[0]
          ;((u.pivot = new Vector3().fromArray(pivot)),
            (u.position.x -= pivot[0]),
            (u.position.y -= pivot[1]),
            (u.position.z -= pivot[2]),
            p.position.set(0, 0, 0),
            delete u.userData.pivot)
        }
        return u
      })
    }
    _loadNodeShallow(/** @type {number} */ nodes) {
      let json = this.json,
        extensions = this.extensions,
        s = this
      if (this.nodeCache[nodes] !== void 0) return this.nodeCache[nodes]
      let node = json.nodes[nodes],
        o = node.name ? s.createUniqueName(node.name) : '',
        c = [],
        i = s._invokeOne(function (a) {
          return a.createNodeMesh && a.createNodeMesh(nodes)
        })
      return (
        i && c.push(i),
        node.camera !== void 0 &&
          c.push(
            s.getDependency('camera', node.camera).then(function (a) {
              return s._getNodeRef(s.cameraCache, /** @type {number} */ (node.camera), a)
            }),
          ),
        s
          ._invokeAll(function (a) {
            return a.createNodeAttachment && a.createNodeAttachment(nodes)
          })
          .forEach(function (a) {
            c.push(a)
          }),
        (this.nodeCache[nodes] = Promise.all(c).then(function (a) {
          let u
          if (
            (node.isBone === !0
              ? (u = new Bone())
              : a.length > 1
                ? (u = new Group())
                : a.length === 1
                  ? (u = a[0])
                  : (u = new Object3D()),
            u !== a[0])
          )
            for (let index = 0, f = a.length; index < f; index++) u.add(a[index])
          if (
            (node.name && ((u.userData.name = node.name), (u.name = o)),
            I(u, node),
            node.extensions && v(extensions, u, node),
            node.matrix !== void 0)
          ) {
            let matrix4 = new Matrix4()
            ;(matrix4.fromArray(node.matrix), u.applyMatrix4(matrix4))
          } else
            (node.translation !== void 0 && u.position.fromArray(node.translation),
              node.rotation !== void 0 && u.quaternion.fromArray(node.rotation),
              node.scale !== void 0 && u.scale.fromArray(node.scale))
          if (!s.associations.has(u)) s.associations.set(u, {})
          else if (node.mesh !== void 0 && s.meshCache.refs[node.mesh] > 1) {
            let association = s.associations.get(u)
            s.associations.set(u, {
              ...association,
            })
          }
          return ((s.associations.get(u).nodes = nodes), u)
        })),
        this.nodeCache[nodes]
      )
    }
    loadScene(/** @type {number} */ e) {
      let extensions = this.extensions,
        scene = this.json.scenes[e],
        s = this,
        group = new Group()
      ;(scene.name && (group.name = s.createUniqueName(scene.name)), I(group, scene), scene.extensions && v(extensions, group, scene))
      let o = scene.nodes || [],
        c = []
      for (let index = 0, a = o.length; index < a; index++) c.push(s.getDependency('node', o[index]))
      return Promise.all(c).then(function (i) {
        for (let index2 = 0, l = i.length; index2 < l; index2++) {
          let f = i[index2]
          f.parent !== null ? group.add(Kt(f)) : group.add(f)
        }
        let a = (/** @type {THREE.Group} */ u) => {
          let map = new Map()
          for (let [f, h] of s.associations) (f instanceof Material || f instanceof Texture) && map.set(f, h)
          return (
            u.traverse((f) => {
              let association = s.associations.get(f)
              association != null && map.set(f, association)
            }),
            map
          )
        }
        return ((s.associations = a(group)), group)
      })
    }
    _createAnimationTracks(/** @type {Gl.Animated} */ e, /** @type {Gl.Attribute} */ t, /** @type {Gl.Attribute} */ n, /** @type {Gl.Sampler} */ s, /** @type {Gl.Target} */ r) {
      let o = [],
        c = e.name ? e.name : e.uuid,
        i = []
      function a(/** @type {Gl.Animated} */ h) {
        h.morphTargetInfluences && i.push(h.name ? h.name : h.uuid)
      }
      C[r.path] === C.weights ? (a(e), e.isGroup && e.children.forEach(a)) : i.push(c)
      let u
      switch (C[r.path]) {
        case C.weights:
          u = de
          break
        case C.rotation:
          u = he
          break
        case C.translation:
        case C.scale:
          u = pe
          break
        default:
          n.itemSize === 1 ? (u = de) : (u = pe)
          break
      }
      let l = s.interpolation !== void 0 ? $t[s.interpolation] : se,
        f = this._getArrayFromAccessor(n)
      for (let index = 0, p = i.length; index < p; index++) {
        let g = new u(i[index] + '.' + C[r.path], t.array, f, l)
        ;(s.interpolation === 'CUBICSPLINE' && this._createCubicSplineTrackInterpolant(g), o.push(g))
      }
      return o
    }
    _getArrayFromAccessor(/** @type {Gl.Attribute} */ e) {
      let array = e.array
      if (e.normalized) {
        let n = Qe(/** @type {THREE.TypedArrayConstructor} */ (array.constructor)),
          float32Array = new Float32Array(array.length)
        for (let index = 0, o = array.length; index < o; index++) float32Array[index] = array[index] * n
        array = float32Array
      }
      return array
    }
    _createCubicSplineTrackInterpolant(/** @type {Gl.Track} */ e) {
      ;((e.createInterpolant = function (/** @type {THREE.TypedArray} */ n) {
        let s = this instanceof he ? We : Z
        return new s(this.times, this.values, this.getValueSize() / 3, n)
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0))
    }
  }
function an(/** @type {THREE.BufferGeometry} */ geometry, /** @type {Gl.Primitive} */ geometry2, /** @type {Gl.Reader} */ t) {
  let attributes = geometry2.attributes,
    box3 = new Box3()
  if (attributes.POSITION !== void 0) {
    let accessor = t.json.accessors[attributes.POSITION],
      i = accessor.min,
      a = accessor.max
    if (i !== void 0 && a !== void 0) {
      if ((box3.set(new Vector3(i[0], i[1], i[2]), new Vector3(a[0], a[1], a[2])), accessor.normalized)) {
        let u = Qe(U[accessor.componentType])
        ;(box3.min.multiplyScalar(u), box3.max.multiplyScalar(u))
      }
    } else {
      console.warn('THREE.GLTFLoader: Missing min/max properties for accessor POSITION.')
      return
    }
  } else return
  let targets = geometry2.targets
  if (targets !== void 0) {
    let vector3 = new Vector3(),
      vector32 = new Vector3()
    for (let index = 0, u = targets.length; index < u; index++) {
      let target = targets[index]
      if (target.POSITION !== void 0) {
        let accessor2 = t.json.accessors[target.POSITION],
          h = accessor2.min,
          p = accessor2.max
        if (h !== void 0 && p !== void 0) {
          if (
            (vector32.setX(Math.max(Math.abs(h[0]), Math.abs(p[0]))),
            vector32.setY(Math.max(Math.abs(h[1]), Math.abs(p[1]))),
            vector32.setZ(Math.max(Math.abs(h[2]), Math.abs(p[2]))),
            accessor2.normalized)
          ) {
            let g = Qe(U[accessor2.componentType])
            vector32.multiplyScalar(g)
          }
          vector3.max(vector32)
        } else console.warn('THREE.GLTFLoader: Missing min/max properties for accessor POSITION.')
      }
    }
    box3.expandByVector(vector3)
  }
  geometry.boundingBox = box3
  let sphere = new Sphere()
  ;(box3.getCenter(sphere.center), (sphere.radius = box3.min.distanceTo(box3.max) / 2), (geometry.boundingSphere = sphere))
}
function Xt(/** @type {THREE.BufferGeometry} */ geometry, /** @type {Gl.Primitive} */ geometry2, /** @type {Gl.Reader} */ t) {
  let attributes = geometry2.attributes,
    s = []
  function r(/** @type {number} */ o, /** @type {string} */ c) {
    return t.getDependency('accessor', o).then(function (i) {
      geometry.setAttribute(c, i)
    })
  }
  for (let o in attributes) {
    let c = Ye[o] || o.toLowerCase()
    c in geometry.attributes || s.push(r(attributes[o], c))
  }
  if (geometry2.indices !== void 0 && !geometry.index) {
    let o = t.getDependency('accessor', geometry2.indices).then(function (c) {
      geometry.setIndex(/** @type {THREE.BufferAttribute} */ (c))
    })
    s.push(o)
  }
  return (
    oe.workingColorSpace !== L &&
      'COLOR_0' in attributes &&
      console.warn(
        `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`,
      ),
    I(geometry, geometry2),
    an(geometry, geometry2, t),
    Promise.all(s).then(function () {
      return geometry2.targets !== void 0 ? tn(geometry, geometry2.targets, t) : geometry
    })
  )
}
async function bn(/** @type {string} */ d, e = new Q(), t = readBinary) {
  let n = d + '.glb'
  return e.parseAsync(await t(n), '')
}
export { Kt as a, Q as b, bn as c, Vt as d, Yt as e, Qt as f, Tn as g }
