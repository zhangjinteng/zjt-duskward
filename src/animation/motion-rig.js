import {
  clipOverrides,
  b as Re,
  validateClips,
  loadClipSamples,
  mapClips,
  decodeClips,
} from './clips.js'
import { B as Te, K as Dt, M as Ft, q as j } from '../effects/brush-strokes.js'
import {
  Ab as se,
  Ad as wt,
  Ae as B,
  Bd as Mt,
  Ce as kt,
  Db as at,
  Eb as ct,
  Fc as ut,
  Gc as re,
  Ge as vt,
  Hc as ie,
  Ic as O,
  Jb as D,
  Kb as L,
  Kc as oe,
  Lc as ae,
  Qc as K,
  Sc as ce,
  Tc as X,
  Vc as P,
  Yc as lt,
  Zc as W,
  ae as fe,
  be as S,
  ed as ft,
  fd as ue,
  gd as dt,
  h as $e,
  hd as ht,
  ia as z,
  j as et,
  ja as tt,
  jd as Y,
  je as bt,
  ka as nt,
  ke as de,
  la as te,
  le as he,
  ma as st,
  md as F,
  me as pe,
  na as rt,
  nd as pt,
  ne as Et,
  oa as q,
  od as mt,
  oe as St,
  pa as it,
  pd as gt,
  pe as me,
  qa as ne,
  qe as Nt,
  rd as Tt,
  sd as le,
  se as Lt,
  td as Rt,
  te as It,
  ue as Ot,
  ve as Pt,
  wd as At,
  we as Ct,
  xd as xt,
  yd as yt,
  zb as ot,
  zd as _t,
} from '../vendor/three-webgl.js'
import { isHero } from './idle.js'
import { readJson, readBinary } from '../core/assets.ts'
import { weaponRegistry } from '../config/rules.js'
function Kt(d) {
  let e = new Map(),
    t = new Map(),
    n = d.clone()
  return (
    jt(d, n, function (s, r) {
      ;(e.set(r, s), t.set(s, r))
    }),
    n.traverse(function (s) {
      if (!s.isSkinnedMesh) return
      let r = s,
        o = e.get(s),
        c = o.skeleton.bones
      ;((r.skeleton = o.skeleton.clone()),
        r.bindMatrix.copy(o.bindMatrix),
        (r.skeleton.bones = c.map(function (i) {
          return t.get(i)
        })),
        r.bind(r.skeleton, r.bindMatrix))
    }),
    n
  )
}
function jt(d, e, t) {
  t(d, e)
  for (let n = 0; n < d.children.length; n++) jt(d.children[n], e.children[n], t)
}
function Vt(d, e, t) {
  let n = 'motions/' + d
  return Promise.all([t ?? readJson(n, e), readBinary(n + '.bin', e)])
}
async function Yt(d, e) {
  let [t, n] = await Vt('techniques', e)
  return decodeClips(validateClips(t, d, !0), n)
}
async function Qt(d, e, t, n, s) {
  let { file: r, clips: o, unpack: c = decodeClips, requiresGrips: i = !0 } = t,
    [a, u] = await Vt(r, n, s)
  if (a.stride !== d.stride || a.count !== d.count) throw new Error('Motion rig mismatch')
  let l = c(a, u)
  for (let f of o) {
    let h = l[t.pose ?? Ft(f)]
    if (!h || (i && !h.grips)) throw new Error('Incomplete ' + weaponRegistry.get(e).name + ' pack')
  }
  return {
    poses: l,
    gripPose: a.gripPose,
  }
}
var ye = class {
    attach(e) {
      this.hero = e
    }
    async loadTechniques() {
      Object.assign(this.hero.clips, await Yt(this.hero))
    }
  },
  _e = class extends ye {
    #e
    constructor(e = Re ? [Re] : []) {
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
    bindProps(e, t, n, s, r, o = isHero, c = this.model) {
      let i = new Map(),
        a
      function u(f) {
        let h = i.get(f)
        if (!h) {
          let { idle: p, standalone: g } = clipOverrides.get(f)
          ;((h = {
            props: Dt(f, t, n, t.clips[p], {
              combat: g,
              model: c,
              clock: s,
              joints: c ? r : void 0,
            }),
          }),
            (h.props.root.matrixAutoUpdate = !1),
            i.set(f, h))
        }
        return (a !== h && a?.props.root.removeFromParent(), (a = h))
      }
      let l = (f, h, p, g) => {
        if (!o(f)) return
        let m = t.clips[f.clip]
        ;((f.previewClip = clipOverrides.has(m?.weapon) || m?.effect ? m : null),
          (f.projectileClip = f.projectile ? t.clips[f.projectile.clip] : null))
        let R = f.gripPose ?? f.motionPose ?? f,
          _ = f.gripPose?.clip ?? t.clips[R.clip],
          y = clipOverrides.has(_?.weapon),
          A = y ? _.weapon : [f.weapon, f.secondary].find((E) => clipOverrides.has(E))
        if (!A) {
          a?.props.root.removeFromParent()
          return
        }
        let w = u(A),
          { props: M } = w,
          { root: x } = M
        return (
          x.parent || e.add(x),
          x.matrix.copy(g),
          (x.matrixWorldNeedsUpdate = !0),
          y
            ? ((x.name = 'preview-' + A),
              w.selected !== _ && (M.select(_), (w.selected = _)),
              M.update(h, p, R.loop ? R.time % _.seconds : R.time, f),
              M.markers?.(f, g),
              f.secondary ? j[f.weapon === A ? f.secondary : f.weapon] : j.bare)
            : M.stow
              ? ((x.name = 'stowed-' + A), M.stow(h, p), j.hybrid)
              : (x.removeFromParent(), j.bare)
        )
      }
      return (
        (l.dispose = () => {
          for (let { props: f } of i.values()) f.dispose()
          i.clear()
        }),
        l
      )
    }
    async load(e = []) {
      let t = [...clipOverrides, ...e].filter(([s]) => !this.#e.length || this.#e.includes(s)),
        n = await Promise.all(t.map(([s, r]) => Qt(this.hero, s, r)))
      for (let { poses: s, gripPose: r } of n) (Object.assign(this.hero.clips, s), (this.hero.gripPose = r))
    }
  },
  Tn = _e
var Q = class extends St {
  constructor(e) {
    ;(super(e),
      (this.dracoLoader = null),
      (this.ktx2Loader = null),
      (this.meshoptDecoder = null),
      (this.pluginCallbacks = []),
      this.register(function (t) {
        return new Le(t)
      }),
      this.register(function (t) {
        return new Ie(t)
      }),
      this.register(function (t) {
        return new Oe(t)
      }),
      this.register(function (t) {
        return new Ue(t)
      }),
      this.register(function (t) {
        return new Ke(t)
      }),
      this.register(function (t) {
        return new je(t)
      }),
      this.register(function (t) {
        return new Ce(t)
      }),
      this.register(function (t) {
        return new ke(t)
      }),
      this.register(function (t) {
        return new ve(t)
      }),
      this.register(function (t) {
        return new He(t)
      }),
      this.register(function (t) {
        return new Ne(t)
      }),
      this.register(function (t) {
        return new De(t)
      }),
      this.register(function (t) {
        return new Pe(t)
      }),
      this.register(function (t) {
        return new Be(t)
      }),
      this.register(function (t) {
        return new Fe(t)
      }),
      this.register(function (t) {
        return new Ee(t)
      }),
      this.register(function (t) {
        return new J(t, T.EXT_MESHOPT_COMPRESSION)
      }),
      this.register(function (t) {
        return new J(t, T.KHR_MESHOPT_COMPRESSION)
      }),
      this.register(function (t) {
        return new Ve(t)
      }))
  }
  load(e, t, n, s) {
    let r = this,
      o
    if (this.resourcePath !== '') o = this.resourcePath
    else if (this.path !== '') {
      let a = B.extractUrlBase(e)
      o = B.resolveURL(a, this.path)
    } else o = B.extractUrlBase(e)
    this.manager.itemStart(e)
    let c = function (a) {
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
  setDRACOLoader(e) {
    return ((this.dracoLoader = e), this)
  }
  setKTX2Loader(e) {
    return ((this.ktx2Loader = e), this)
  }
  setMeshoptDecoder(e) {
    return ((this.meshoptDecoder = e), this)
  }
  register(e) {
    return (this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this)
  }
  unregister(e) {
    return (
      this.pluginCallbacks.indexOf(e) !== -1 &&
        this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
      this
    )
  }
  parse(e, t, n, s) {
    let r,
      o = {},
      c = {},
      i = new TextDecoder()
    if (typeof e == 'string') r = JSON.parse(e)
    else if (e instanceof ArrayBuffer) {
      if (i.decode(new Uint8Array(e, 0, 4)) === Wt) {
        try {
          o[T.KHR_BINARY_GLTF] = new Ge(e)
        } catch (l) {
          s && s(l)
          return
        }
        r = JSON.parse(o[T.KHR_BINARY_GLTF].content)
      } else r = JSON.parse(i.decode(e))
    } else r = e
    if (r.asset === void 0 || r.asset.version[0] < 2) {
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
    for (let u = 0; u < this.pluginCallbacks.length; u++) {
      let l = this.pluginCallbacks[u](a)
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
            o[l] = new ze(r, this.dracoLoader)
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
  parseAsync(e, t) {
    let n = this
    return new Promise(function (s, r) {
      n.parse(e, t, s, r)
    })
  }
}
function Jt() {
  let d = {}
  return {
    get: function (e) {
      return d[e]
    },
    add: function (e, t) {
      d[e] = t
    },
    remove: function (e) {
      delete d[e]
    },
    removeAll: function () {
      d = {}
    },
  }
}
function b(d, e, t) {
  let n = d.json.materials[e]
  return n.extensions && n.extensions[t] ? n.extensions[t] : null
}
var T = {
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
  },
  Ee = class {
    constructor(e) {
      ;((this.parser = e),
        (this.name = T.KHR_LIGHTS_PUNCTUAL),
        (this.cache = {
          refs: {},
          uses: {},
        }))
    }
    _markDefs() {
      let e = this.parser,
        t = this.parser.json.nodes || []
      for (let n = 0, s = t.length; n < s; n++) {
        let r = t[n]
        r.extensions &&
          r.extensions[this.name] &&
          r.extensions[this.name].light !== void 0 &&
          e._addNodeRef(this.cache, r.extensions[this.name].light)
      }
    }
    _loadLight(e) {
      let t = this.parser,
        n = 'light:' + e,
        s = t.cache.get(n)
      if (s) return s
      let r = t.json,
        i = (((r.extensions && r.extensions[this.name]) || {}).lights || [])[e],
        a,
        u = new P(16777215)
      i.color !== void 0 && u.setRGB(i.color[0], i.color[1], i.color[2], L)
      let l = i.range !== void 0 ? i.range : 0
      switch (i.type) {
        case 'directional':
          ;((a = new Ct(u)), a.target.position.set(0, 0, -1), a.add(a.target))
          break
        case 'point':
          ;((a = new Ot(u)), (a.distance = l))
          break
        case 'spot':
          ;((a = new It(u)),
            (a.distance = l),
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
        (a.name = t.createUniqueName(i.name || 'light_' + e)),
        (s = Promise.resolve(a)),
        t.cache.add(n, s),
        s
      )
    }
    getDependency(e, t) {
      if (e === 'light') return this._loadLight(t)
    }
    createNodeAttachment(e) {
      let t = this,
        n = this.parser,
        r = n.json.nodes[e],
        c = ((r.extensions && r.extensions[this.name]) || {}).light
      return c === void 0
        ? null
        : this._loadLight(c).then(function (i) {
            return n._getNodeRef(t.cache, c, i)
          })
    }
  },
  Se = class {
    constructor() {
      this.name = T.KHR_MATERIALS_UNLIT
    }
    getMaterialType() {
      return F
    }
    extendParams(e, t, n) {
      let s = []
      ;((e.color = new P(1, 1, 1)), (e.opacity = 1))
      let r = t.pbrMetallicRoughness
      if (r) {
        if (Array.isArray(r.baseColorFactor)) {
          let o = r.baseColorFactor
          ;(e.color.setRGB(o[0], o[1], o[2], L), (e.opacity = o[3]))
        }
        r.baseColorTexture !== void 0 && s.push(n.assignTexture(e, 'map', r.baseColorTexture, D))
      }
      return Promise.all(s)
    }
  },
  Ne = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_EMISSIVE_STRENGTH))
    }
    extendMaterialParams(e, t) {
      let n = b(this.parser, e, this.name)
      return (
        n === null || (n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength)),
        Promise.resolve()
      )
    }
  },
  Le = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_CLEARCOAT))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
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
        let r = n.clearcoatNormalTexture.scale
        t.clearcoatNormalScale = new re(r, r)
      }
      return Promise.all(s)
    }
  },
  Ie = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_DIFFUSE_ROUGHNESS))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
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
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_DISPERSION))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
      let n = b(this.parser, e, this.name)
      return (n === null || (t.dispersion = n.dispersion !== void 0 ? n.dispersion : 0), Promise.resolve())
    }
  },
  Pe = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_IRIDESCENCE))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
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
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_SHEEN))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      if (
        ((t.sheenColor = new P(0, 0, 0)),
        (t.sheenRoughness = 0),
        (t.sheen = 1),
        n.sheenColorFactor !== void 0)
      ) {
        let r = n.sheenColorFactor
        t.sheenColor.setRGB(r[0], r[1], r[2], L)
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
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_TRANSMISSION))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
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
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_VOLUME))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      ;((t.thickness = n.thicknessFactor !== void 0 ? n.thicknessFactor : 0),
        n.thicknessTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'thicknessMap', n.thicknessTexture)),
        (t.attenuationDistance = n.attenuationDistance || 1 / 0))
      let r = n.attenuationColor || [1, 1, 1]
      return ((t.attenuationColor = new P().setRGB(r[0], r[1], r[2], L)), Promise.all(s))
    }
  },
  He = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_IOR))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
      let n = b(this.parser, e, this.name)
      return (
        n === null || ((t.ior = n.ior !== void 0 ? n.ior : 1.5), t.ior === 0 && (t.ior = 1e3)),
        Promise.resolve()
      )
    }
  },
  De = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_SPECULAR))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
      let n = b(this.parser, e, this.name)
      if (n === null) return Promise.resolve()
      let s = []
      ;((t.specularIntensity = n.specularFactor !== void 0 ? n.specularFactor : 1),
        n.specularTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'specularIntensityMap', n.specularTexture)))
      let r = n.specularColorFactor || [1, 1, 1]
      return (
        (t.specularColor = new P().setRGB(r[0], r[1], r[2], L)),
        n.specularColorTexture !== void 0 &&
          s.push(this.parser.assignTexture(t, 'specularColorMap', n.specularColorTexture, D)),
        Promise.all(s)
      )
    }
  },
  Fe = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.EXT_MATERIALS_BUMP))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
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
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_MATERIALS_ANISOTROPY))
    }
    getMaterialType(e) {
      return b(this.parser, e, this.name) !== null ? S : null
    }
    extendMaterialParams(e, t) {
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
    constructor(e) {
      ;((this.parser = e), (this.name = T.KHR_TEXTURE_BASISU))
    }
    loadTexture(e) {
      let t = this.parser,
        n = t.json,
        s = n.textures[e]
      if (!s.extensions || !s.extensions[this.name]) return null
      let r = s.extensions[this.name],
        o = t.options.ktx2Loader
      if (!o) {
        if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error('THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures')
        return null
      }
      return t.loadTextureImage(e, r.source, o)
    }
  },
  Ke = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.EXT_TEXTURE_WEBP))
    }
    loadTexture(e) {
      let t = this.name,
        n = this.parser,
        s = n.json,
        r = s.textures[e]
      if (!r.extensions || !r.extensions[t]) return null
      let o = r.extensions[t],
        c = s.images[o.source],
        i = n.textureLoader
      if (c.uri) {
        let a = n.options.manager.getHandler(c.uri)
        a !== null && (i = a)
      }
      return n.loadTextureImage(e, o.source, i)
    }
  },
  je = class {
    constructor(e) {
      ;((this.parser = e), (this.name = T.EXT_TEXTURE_AVIF))
    }
    loadTexture(e) {
      let t = this.name,
        n = this.parser,
        s = n.json,
        r = s.textures[e]
      if (!r.extensions || !r.extensions[t]) return null
      let o = r.extensions[t],
        c = s.images[o.source],
        i = n.textureLoader
      if (c.uri) {
        let a = n.options.manager.getHandler(c.uri)
        a !== null && (i = a)
      }
      return n.loadTextureImage(e, o.source, i)
    }
  },
  J = class {
    constructor(e, t) {
      ;((this.name = t), (this.parser = e))
    }
    loadBufferView(e) {
      let t = this.parser.json,
        n = t.bufferViews[e]
      if (n.extensions && n.extensions[this.name]) {
        let s = n.extensions[this.name],
          r = this.parser.getDependency('buffer', s.buffer),
          o = this.parser.options.meshoptDecoder
        if (!o || !o.supported) {
          if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
            throw new Error(
              'THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files',
            )
          return null
        }
        return r.then(function (c) {
          let i = s.byteOffset || 0,
            a = s.byteLength || 0,
            u = s.count,
            l = s.byteStride,
            f = new Uint8Array(c, i, a)
          return o.decodeGltfBufferAsync
            ? o.decodeGltfBufferAsync(u, l, f, s.mode, s.filter).then(function (h) {
                return h.buffer
              })
            : o.ready.then(function () {
                let h = new ArrayBuffer(u * l)
                return (o.decodeGltfBuffer(new Uint8Array(h), u, l, f, s.mode, s.filter), h)
              })
        })
      } else return null
    }
  },
  Ve = class {
    constructor(e) {
      ;((this.name = T.EXT_MESH_GPU_INSTANCING), (this.parser = e))
    }
    createNodeMesh(e) {
      let t = this.parser.json,
        n = t.nodes[e]
      if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null
      let s = t.meshes[n.mesh]
      for (let a of s.primitives)
        if (
          a.mode !== N.TRIANGLES &&
          a.mode !== N.TRIANGLE_STRIP &&
          a.mode !== N.TRIANGLE_FAN &&
          a.mode !== void 0
        )
          return null
      let o = n.extensions[this.name].attributes,
        c = [],
        i = {}
      for (let a in o) c.push(this.parser.getDependency('accessor', o[a]).then((u) => ((i[a] = u), i[a])))
      return c.length < 1
        ? null
        : (c.push(this.parser.createNodeMesh(e)),
          Promise.all(c).then((a) => {
            let u = a.pop(),
              l = u.isGroup ? u.children : [u],
              f = a[0].count,
              h = []
            for (let p of l) {
              let g = new K(),
                m = new O(),
                R = new ie(),
                _ = new O(1, 1, 1),
                y = new Rt(p.geometry, p.material, f)
              for (let w = 0; w < f; w++)
                (i.TRANSLATION && m.fromBufferAttribute(i.TRANSLATION, w),
                  i.ROTATION && R.fromBufferAttribute(i.ROTATION, w),
                  i.SCALE && _.fromBufferAttribute(i.SCALE, w),
                  y.setMatrixAt(w, g.compose(m, R, _)))
              let A = null
              for (let w in i)
                if (w === '_COLOR_0') {
                  let M = i[w]
                  y.instanceColor = new le(M.array, M.itemSize, M.normalized)
                } else if (w !== 'TRANSLATION' && w !== 'ROTATION' && w !== 'SCALE') {
                  if (A === null) {
                    let x = y.geometry
                    ;((A = new ue()), (A.name = x.name))
                    for (let E in x.attributes) A.setAttribute(E, x.attributes[E])
                    for (let E in x.morphAttributes) A.morphAttributes[E] = x.morphAttributes[E]
                    ;(x.index !== null && A.setIndex(x.index),
                      (A.morphTargetsRelative = x.morphTargetsRelative))
                    for (let E of x.groups) A.addGroup(E.start, E.count, E.materialIndex)
                    ;(x.boundingBox !== null && (A.boundingBox = x.boundingBox.clone()),
                      x.boundingSphere !== null && (A.boundingSphere = x.boundingSphere.clone()),
                      (A.drawRange.start = x.drawRange.start),
                      (A.drawRange.count = x.drawRange.count),
                      (A.userData = Object.assign({}, x.userData)),
                      (y.geometry = A))
                  }
                  let M = i[w]
                  A.setAttribute(w, new le(M.array, M.itemSize, M.normalized))
                }
              ;(ce.prototype.copy.call(y, p), this.parser.assignFinalMaterial(y), h.push(y))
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
    constructor(e) {
      ;((this.name = T.KHR_BINARY_GLTF), (this.content = null), (this.body = null))
      let t = new DataView(e, 0, G),
        n = new TextDecoder()
      if (
        ((this.header = {
          magic: n.decode(new Uint8Array(e.slice(0, 4))),
          version: t.getUint32(4, !0),
          length: t.getUint32(8, !0),
        }),
        this.header.magic !== Wt)
      )
        throw new Error('THREE.GLTFLoader: Unsupported glTF-Binary header.')
      if (this.header.version < 2) throw new Error('THREE.GLTFLoader: Legacy binary file detected.')
      let s = this.header.length - G,
        r = new DataView(e, G),
        o = 0
      for (; o < s;) {
        let c = r.getUint32(o, !0)
        o += 4
        let i = r.getUint32(o, !0)
        if (((o += 4), i === Gt.JSON)) {
          let a = new Uint8Array(e, G + o, c)
          this.content = n.decode(a)
        } else if (i === Gt.BIN) {
          let a = G + o
          this.body = e.slice(a, a + c)
        }
        o += c
      }
      if (this.content === null) throw new Error('THREE.GLTFLoader: JSON content not found.')
    }
  },
  ze = class {
    constructor(e, t) {
      if (!t) throw new Error('THREE.GLTFLoader: No DRACOLoader instance provided.')
      ;((this.name = T.KHR_DRACO_MESH_COMPRESSION),
        (this.json = e),
        (this.dracoLoader = t),
        this.dracoLoader.preload())
    }
    decodePrimitive(e, t) {
      let n = this.json,
        s = this.dracoLoader,
        r = e.extensions[this.name].bufferView,
        o = e.extensions[this.name].attributes,
        c = {},
        i = {},
        a = {}
      for (let u in o) {
        let l = Ye[u] || u.toLowerCase()
        c[l] = o[u]
      }
      for (let u in e.attributes) {
        let l = Ye[u] || u.toLowerCase()
        if (o[u] !== void 0) {
          let f = n.accessors[e.attributes[u]],
            h = U[f.componentType]
          ;((a[l] = h.name), (i[l] = f.normalized === !0))
        }
      }
      return t.getDependency('bufferView', r).then(function (u) {
        return new Promise(function (l, f) {
          s.decodeDracoFile(
            u,
            function (h) {
              for (let p in h.attributes) {
                let g = h.attributes[p],
                  m = i[p]
                m !== void 0 && (g.normalized = m)
              }
              l(h)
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
    extendTexture(e, t) {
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
        let n = Math.cos(e.rotation),
          s = Math.sin(e.rotation)
        ;(e.matrix.set(
          e.repeat.x * n,
          e.repeat.y * s,
          e.offset.x,
          -e.repeat.x * s,
          e.repeat.y * n,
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
    constructor(e, t, n, s) {
      super(e, t, n, s)
    }
    copySampleValue_(e) {
      let t = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        r = e * s * 3 + s
      for (let o = 0; o !== s; o++) t[o] = n[r + o]
      return t
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer,
        o = this.sampleValues,
        c = this.valueSize,
        i = c * 2,
        a = c * 3,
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
      for (let A = 0; A !== c; A++) {
        let w = o[g + A + c],
          M = o[g + A + i] * u,
          x = o[p + A + c],
          E = o[p + A] * u
        r[A] = _ * w + y * M + m * x + R * E
      }
      return r
    }
  },
  Zt = new ie(),
  We = class extends Z {
    interpolate_(e, t, n, s) {
      let r = super.interpolate_(e, t, n, s)
      return (Zt.fromArray(r).normalize().toArray(r), r)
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
  Ye = {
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
function en(d) {
  return (
    d.DefaultMaterial === void 0 &&
      (d.DefaultMaterial = new fe({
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
function v(d, e, t) {
  for (let n in t.extensions)
    d[n] === void 0 &&
      ((e.userData.gltfExtensions = e.userData.gltfExtensions || {}),
      (e.userData.gltfExtensions[n] = t.extensions[n]))
}
function I(d, e) {
  e.extras !== void 0 &&
    (typeof e.extras == 'object'
      ? Object.assign(d.userData, e.extras)
      : console.warn('THREE.GLTFLoader: Ignoring primitive type .extras, ' + e.extras))
}
function tn(d, e, t) {
  let n = !1,
    s = !1,
    r = !1
  for (let a = 0, u = e.length; a < u; a++) {
    let l = e[a]
    if (
      (l.POSITION !== void 0 && (n = !0),
      l.NORMAL !== void 0 && (s = !0),
      l.COLOR_0 !== void 0 && (r = !0),
      n && s && r)
    )
      break
  }
  if (!n && !s && !r) return Promise.resolve(d)
  let o = [],
    c = [],
    i = []
  for (let a = 0, u = e.length; a < u; a++) {
    let l = e[a]
    if (n) {
      let f = l.POSITION !== void 0 ? t.getDependency('accessor', l.POSITION) : d.attributes.position
      o.push(f)
    }
    if (s) {
      let f = l.NORMAL !== void 0 ? t.getDependency('accessor', l.NORMAL) : d.attributes.normal
      c.push(f)
    }
    if (r) {
      let f = l.COLOR_0 !== void 0 ? t.getDependency('accessor', l.COLOR_0) : d.attributes.color
      i.push(f)
    }
  }
  return Promise.all([Promise.all(o), Promise.all(c), Promise.all(i)]).then(function (a) {
    let u = a[0],
      l = a[1],
      f = a[2]
    return (
      n && (d.morphAttributes.position = u),
      s && (d.morphAttributes.normal = l),
      r && (d.morphAttributes.color = f),
      (d.morphTargetsRelative = !0),
      d
    )
  })
}
function nn(d, e) {
  if ((d.updateMorphTargets(), e.weights !== void 0))
    for (let t = 0, n = e.weights.length; t < n; t++) d.morphTargetInfluences[t] = e.weights[t]
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    let t = e.extras.targetNames
    if (d.morphTargetInfluences.length === t.length) {
      d.morphTargetDictionary = {}
      for (let n = 0, s = t.length; n < s; n++) d.morphTargetDictionary[t[n]] = n
    } else console.warn('THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.')
  }
}
function sn(d) {
  let e,
    t = d.extensions && d.extensions[T.KHR_DRACO_MESH_COMPRESSION]
  if (
    (t
      ? (e = 'draco:' + t.bufferView + ':' + t.indices + ':' + be(t.attributes))
      : (e = d.indices + ':' + be(d.attributes) + ':' + d.mode),
    d.targets !== void 0)
  )
    for (let n = 0, s = d.targets.length; n < s; n++) e += ':' + be(d.targets[n])
  return e
}
function be(d) {
  let e = '',
    t = Object.keys(d).sort()
  for (let n = 0, s = t.length; n < s; n++) e += t[n] + ':' + d[t[n]] + ';'
  return e
}
function Qe(d) {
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
function rn(d) {
  return d.search(/\.jpe?g($|\?)/i) > 0 || d.search(/^data\:image\/jpeg/) === 0
    ? 'image/jpeg'
    : d.search(/\.webp($|\?)/i) > 0 || d.search(/^data\:image\/webp/) === 0
      ? 'image/webp'
      : d.search(/\.ktx2($|\?)/i) > 0 || d.search(/^data\:image\/ktx2/) === 0
        ? 'image/ktx2'
        : 'image/png'
}
var on = new K(),
  Je = class {
    constructor(e = {}, t = {}) {
      ;((this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = t),
        (this.cache = new Jt()),
        (this.associations = new Map()),
        (this.primitiveCache = {}),
        (this.nodeCache = {}),
        (this.meshCache = {
          refs: {},
          uses: {},
        }),
        (this.cameraCache = {
          refs: {},
          uses: {},
        }),
        (this.lightCache = {
          refs: {},
          uses: {},
        }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = {}))
      let n = !1,
        s = -1,
        r = !1,
        o = -1
      if (typeof navigator < 'u' && typeof navigator.userAgent < 'u') {
        let c = navigator.userAgent
        n = /^((?!chrome|android).)*safari/i.test(c) === !0
        let i = c.match(/Version\/(\d+)/)
        ;((s = n && i ? parseInt(i[1], 10) : -1),
          (r = c.indexOf('Firefox') > -1),
          (o = r ? c.match(/Firefox\/([0-9]+)\./)[1] : -1))
      }
      ;(typeof createImageBitmap > 'u' || (n && s < 17) || (r && o < 98)
        ? ((this.textureLoader = new Nt(this.options.manager)),
          this.textureLoader.setPriority(this.options.priority),
          this.textureLoader.setCache(this.options.cache))
        : ((this.textureLoader = new kt(this.options.manager)),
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
    setExtensions(e) {
      this.extensions = e
    }
    setPlugins(e) {
      this.plugins = e
    }
    parse(e, t) {
      let n = this,
        s = this.json,
        r = this.extensions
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
            return Promise.all([
              n.getDependencies('scene'),
              n.getDependencies('animation'),
              n.getDependencies('camera'),
            ])
          })
          .then(function (o) {
            let c = {
              scene: o[0][s.scene || 0],
              scenes: o[0],
              animations: o[1],
              cameras: o[2],
              asset: s.asset,
              parser: n,
              userData: {},
            }
            return (
              v(r, c, s),
              I(c, s),
              Promise.all(
                n._invokeAll(function (i) {
                  return i.afterRoot && i.afterRoot(c)
                }),
              ).then(function () {
                for (let i of c.scenes) i.updateMatrixWorld()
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
      for (let s = 0, r = t.length; s < r; s++) {
        let o = t[s].joints
        for (let c = 0, i = o.length; c < i; c++) e[o[c]].isBone = !0
      }
      for (let s = 0, r = e.length; s < r; s++) {
        let o = e[s]
        ;(o.mesh !== void 0 &&
          (this._addNodeRef(this.meshCache, o.mesh), o.skin !== void 0 && (n[o.mesh].isSkinnedMesh = !0)),
          o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera))
      }
    }
    _addNodeRef(e, t) {
      t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++)
    }
    _getNodeRef(e, t, n) {
      if (e.refs[t] <= 1) return n
      let s = n.clone(),
        r = (o, c) => {
          let i = this.associations.get(o)
          i != null && this.associations.set(c, i)
          for (let [a, u] of o.children.entries()) r(u, c.children[a])
        }
      return (r(n, s), (s.name += '_instance_' + e.uses[t]++), s)
    }
    _invokeOne(e) {
      let t = Object.values(this.plugins)
      t.push(this)
      for (let n = 0; n < t.length; n++) {
        let s = e(t[n])
        if (s) return s
      }
      return null
    }
    _invokeAll(e) {
      let t = Object.values(this.plugins)
      t.unshift(this)
      let n = []
      for (let s = 0; s < t.length; s++) {
        let r = e(t[s])
        r && n.push(r)
      }
      return n
    }
    getDependency(e, t) {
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
              ((s = this._invokeOne(function (r) {
                return r != this && r.getDependency && r.getDependency(e, t)
              })),
              !s)
            )
              throw new Error('Unknown type: ' + e)
            break
        }
        this.cache.add(n, s)
      }
      return s
    }
    getDependencies(e) {
      let t = this.cache.get(e)
      if (!t) {
        let n = this,
          s = this.json[e + (e === 'mesh' ? 'es' : 's')] || []
        ;((t = Promise.all(
          s.map(function (r, o) {
            return n.getDependency(e, o)
          }),
        )),
          this.cache.add(e, t))
      }
      return t
    }
    loadBuffer(e) {
      let t = this.json.buffers[e],
        n = this.fileLoader
      if (t.type && t.type !== 'arraybuffer')
        throw new Error('THREE.GLTFLoader: ' + t.type + ' buffer type is not supported.')
      if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[T.KHR_BINARY_GLTF].body)
      let s = this.options
      return new Promise(function (r, o) {
        n.load(B.resolveURL(t.uri, s.path), r, void 0, function () {
          o(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'))
        })
      })
    }
    loadBufferView(e) {
      let t = this.json.bufferViews[e]
      return this.getDependency('buffer', t.buffer).then(function (n) {
        let s = t.byteLength || 0,
          r = t.byteOffset || 0
        return n.slice(r, r + s)
      })
    }
    loadAccessor(e) {
      let t = this,
        n = this.json,
        s = this.json.accessors[e]
      if (s.bufferView === void 0 && s.sparse === void 0) {
        let o = we[s.type],
          c = U[s.componentType],
          i = s.normalized === !0,
          a = new c(s.count * o)
        return Promise.resolve(new W(a, o, i))
      }
      let r = []
      return (
        s.bufferView !== void 0 ? r.push(this.getDependency('bufferView', s.bufferView)) : r.push(null),
        s.sparse !== void 0 &&
          (r.push(this.getDependency('bufferView', s.sparse.indices.bufferView)),
          r.push(this.getDependency('bufferView', s.sparse.values.bufferView))),
        Promise.all(r).then(function (o) {
          let c = o[0],
            i = we[s.type],
            a = U[s.componentType],
            u = a.BYTES_PER_ELEMENT,
            l = u * i,
            f = s.byteOffset || 0,
            h = s.bufferView !== void 0 ? n.bufferViews[s.bufferView].byteStride : void 0,
            p = s.normalized === !0,
            g,
            m
          if (h && h !== l) {
            let R = Math.floor(f / h),
              _ = 'InterleavedBuffer:' + s.bufferView + ':' + s.componentType + ':' + R + ':' + s.count,
              y = t.cache.get(_)
            ;(y || ((g = new a(c, R * h, (s.count * h) / u)), (y = new dt(g, h / u)), t.cache.add(_, y)),
              (m = new ht(y, i, (f % h) / u, p)))
          } else
            (c === null ? (g = new a(s.count * i)) : (g = new a(c, f, s.count * i)), (m = new W(g, i, p)))
          if (s.sparse !== void 0) {
            let R = we.SCALAR,
              _ = U[s.sparse.indices.componentType],
              y = s.sparse.indices.byteOffset || 0,
              A = s.sparse.values.byteOffset || 0,
              w = new _(o[1], y, s.sparse.count * R),
              M = new a(o[2], A, s.sparse.count * i)
            ;(c !== null && (m = new W(m.array.slice(), m.itemSize, m.normalized)), (m.normalized = !1))
            for (let x = 0, E = w.length; x < E; x++) {
              let H = w[x]
              if (
                (m.setX(H, M[x * i]),
                i >= 2 && m.setY(H, M[x * i + 1]),
                i >= 3 && m.setZ(H, M[x * i + 2]),
                i >= 4 && m.setW(H, M[x * i + 3]),
                i >= 5)
              )
                throw new Error('THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.')
            }
            m.normalized = p
          }
          return m
        })
      )
    }
    loadTexture(e) {
      let t = this.json,
        n = this.options,
        r = t.textures[e].source,
        o = t.images[r],
        c = this.textureLoader
      if (o.uri) {
        let i = n.manager.getHandler(o.uri)
        i !== null && (c = i)
      }
      return this.loadTextureImage(e, r, c)
    }
    loadTextureImage(e, t, n) {
      let s = this,
        r = this.json,
        o = r.textures[e],
        c = r.images[t],
        i = (c.uri || c.bufferView) + ':' + o.sampler
      if (this.textureCache[i]) return this.textureCache[i]
      let a = this.loadImageSource(t, n)
        .then(function (u) {
          ;((u.flipY = !1),
            (u.name = o.name || c.name || ''),
            u.name === '' &&
              typeof c.uri == 'string' &&
              c.uri.startsWith('data:image/') === !1 &&
              (u.name = c.uri))
          let f = (r.samplers || {})[o.sampler] || {}
          return (
            (u.magFilter = zt[f.magFilter] || q),
            (u.minFilter = zt[f.minFilter] || ne),
            (u.wrapS = qt[f.wrapS] || z),
            (u.wrapT = qt[f.wrapT] || z),
            (u.generateMipmaps = !u.isCompressedTexture && u.minFilter !== te && u.minFilter !== q),
            s.associations.set(u, {
              textures: e,
            }),
            u
          )
        })
        .catch(function () {
          return null
        })
      return ((this.textureCache[i] = a), a)
    }
    loadImageSource(e, t) {
      let n = this,
        s = this.json,
        r = this.options
      if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((f) => f.clone())
      let o = s.images[e],
        c = self.URL || self.webkitURL,
        i = o.uri || '',
        a = !1,
        u
      if (t.isKTX2Loader === !0 && o.bufferView !== void 0)
        u = n.getDependency('bufferView', o.bufferView).then(function (f) {
          return new Promise(function (h, p) {
            t.parse(f, h, p)
          })
        })
      else {
        if (o.bufferView !== void 0)
          i = n.getDependency('bufferView', o.bufferView).then(function (f) {
            a = !0
            let h = new Blob([f], {
              type: o.mimeType,
            })
            return ((i = c.createObjectURL(h)), i)
          })
        else if (o.uri === void 0)
          throw new Error('THREE.GLTFLoader: Image ' + e + ' is missing URI and bufferView')
        u = Promise.resolve(i).then(function (f) {
          return new Promise(function (h, p) {
            let g = h
            ;(t.isImageBitmapLoader === !0 &&
              (g = function (m) {
                let R = new ae(m)
                ;((R.needsUpdate = !0), h(R))
              }),
              t.load(B.resolveURL(f, r.path), g, void 0, p))
          })
        })
      }
      let l = u
        .then(function (f) {
          return (
            a === !0 && c.revokeObjectURL(i),
            I(f, o),
            (f.userData.mimeType = o.mimeType || rn(o.uri)),
            f
          )
        })
        .catch(function (f) {
          throw (console.error("THREE.GLTFLoader: Couldn't load texture", i), f)
        })
      return ((this.sourceCache[e] = l), l)
    }
    assignTexture(e, t, n, s) {
      let r = this
      return this.getDependency('texture', n.index).then(function (o) {
        if (!o) return null
        if (
          (n.texCoord !== void 0 && n.texCoord > 0 && ((o = o.clone()), (o.channel = n.texCoord)),
          r.extensions[T.KHR_TEXTURE_TRANSFORM])
        ) {
          let c = n.extensions !== void 0 ? n.extensions[T.KHR_TEXTURE_TRANSFORM] : void 0
          if (c) {
            let i = r.associations.get(o)
            ;((o = r.extensions[T.KHR_TEXTURE_TRANSFORM].extendTexture(o, c)), r.associations.set(o, i))
          }
        }
        return (s !== void 0 && (o.colorSpace = s), (e[t] = o), o)
      })
    }
    assignFinalMaterial(e) {
      let t = e.geometry,
        n = e.material,
        s = t.attributes.tangent === void 0,
        r = t.attributes.color !== void 0,
        o = t.attributes.normal === void 0
      if (e.isPoints) {
        let c = 'PointsMaterial:' + n.uuid,
          i = this.cache.get(c)
        ;(i ||
          ((i = new wt()),
          Y.prototype.copy.call(i, n),
          i.color.copy(n.color),
          (i.map = n.map),
          (i.sizeAttenuation = !1),
          this.cache.add(c, i)),
          (n = i))
      } else if (e.isLine) {
        let c = 'LineBasicMaterial:' + n.uuid,
          i = this.cache.get(c)
        ;(i ||
          ((i = new At()),
          Y.prototype.copy.call(i, n),
          i.color.copy(n.color),
          (i.map = n.map),
          this.cache.add(c, i)),
          (n = i))
      }
      if (s || r || o) {
        let c = 'ClonedMaterial:' + n.uuid + ':'
        ;(s && (c += 'derivative-tangents:'), r && (c += 'vertex-colors:'), o && (c += 'flat-shading:'))
        let i = this.cache.get(c)
        ;(i ||
          ((i = n.clone()),
          r && (i.vertexColors = !0),
          o && (i.flatShading = !0),
          s &&
            (i.normalScale && (i.normalScale.y *= -1),
            i.clearcoatNormalScale && (i.clearcoatNormalScale.y *= -1)),
          this.cache.add(c, i),
          this.associations.set(i, this.associations.get(n))),
          (n = i))
      }
      e.material = n
    }
    getMaterialType() {
      return fe
    }
    loadMaterial(e) {
      let t = this,
        n = this.json,
        s = this.extensions,
        r = n.materials[e],
        o,
        c = {},
        i = r.extensions || {},
        a = []
      if (i[T.KHR_MATERIALS_UNLIT]) {
        let l = s[T.KHR_MATERIALS_UNLIT]
        ;((o = l.getMaterialType()), a.push(l.extendParams(c, r, t)))
      } else {
        let l = r.pbrMetallicRoughness || {}
        if (((c.color = new P(1, 1, 1)), (c.opacity = 1), Array.isArray(l.baseColorFactor))) {
          let f = l.baseColorFactor
          ;(c.color.setRGB(f[0], f[1], f[2], L), (c.opacity = f[3]))
        }
        ;(l.baseColorTexture !== void 0 && a.push(t.assignTexture(c, 'map', l.baseColorTexture, D)),
          (c.metalness = l.metallicFactor !== void 0 ? l.metallicFactor : 1),
          (c.roughness = l.roughnessFactor !== void 0 ? l.roughnessFactor : 1),
          l.metallicRoughnessTexture !== void 0 &&
            (a.push(t.assignTexture(c, 'metalnessMap', l.metallicRoughnessTexture)),
            a.push(t.assignTexture(c, 'roughnessMap', l.metallicRoughnessTexture))),
          (o = this._invokeOne(function (f) {
            return f.getMaterialType && f.getMaterialType(e)
          })),
          a.push(
            Promise.all(
              this._invokeAll(function (f) {
                return f.extendMaterialParams && f.extendMaterialParams(e, c)
              }),
            ),
          ))
      }
      r.doubleSided === !0 && (c.side = et)
      let u = r.alphaMode || Me.OPAQUE
      if (
        (u === Me.BLEND
          ? ((c.transparent = !0), (c.depthWrite = !1))
          : ((c.transparent = !1),
            u === Me.MASK && (c.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)),
        r.normalTexture !== void 0 &&
          o !== F &&
          (a.push(t.assignTexture(c, 'normalMap', r.normalTexture)),
          (c.normalScale = new re(1, 1)),
          r.normalTexture.scale !== void 0))
      ) {
        let l = r.normalTexture.scale
        c.normalScale.set(l, l)
      }
      if (
        (r.occlusionTexture !== void 0 &&
          o !== F &&
          (a.push(t.assignTexture(c, 'aoMap', r.occlusionTexture)),
          r.occlusionTexture.strength !== void 0 && (c.aoMapIntensity = r.occlusionTexture.strength)),
        r.emissiveFactor !== void 0 && o !== F)
      ) {
        let l = r.emissiveFactor
        c.emissive = new P().setRGB(l[0], l[1], l[2], L)
      }
      return (
        r.emissiveTexture !== void 0 &&
          o !== F &&
          a.push(t.assignTexture(c, 'emissiveMap', r.emissiveTexture, D)),
        Promise.all(a).then(function () {
          let l = new o(c)
          return (
            r.name && (l.name = r.name),
            I(l, r),
            t.associations.set(l, {
              materials: e,
            }),
            r.extensions && v(s, l, r),
            l
          )
        })
      )
    }
    createUniqueName(e) {
      let t = vt.sanitizeNodeName(e || '')
      return t in this.nodeNamesUsed ? t + '_' + ++this.nodeNamesUsed[t] : ((this.nodeNamesUsed[t] = 0), t)
    }
    loadGeometries(e) {
      let t = this,
        n = this.extensions,
        s = this.primitiveCache
      function r(c) {
        return n[T.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c, t).then(function (i) {
          return Xt(i, c, t)
        })
      }
      let o = []
      for (let c = 0, i = e.length; c < i; c++) {
        let a = e[c],
          u = sn(a),
          l = s[u]
        if (l) o.push(l.promise)
        else {
          let f
          ;(a.extensions && a.extensions[T.KHR_DRACO_MESH_COMPRESSION]
            ? (f = r(a))
            : (f = Xt(new ue(), a, t)),
            a.mode === N.TRIANGLE_STRIP
              ? (f = f.then((h) => Te(h, at)))
              : a.mode === N.TRIANGLE_FAN && (f = f.then((h) => Te(h, ct))),
            (s[u] = {
              primitive: a,
              promise: f,
            }),
            o.push(f))
        }
      }
      return Promise.all(o)
    }
    loadMesh(e) {
      let t = this,
        n = this.json,
        s = this.extensions,
        r = n.meshes[e],
        o = r.primitives,
        c = []
      for (let i = 0, a = o.length; i < a; i++) {
        let u = o[i].material === void 0 ? en(this.cache) : this.getDependency('material', o[i].material)
        c.push(u)
      }
      return (
        c.push(t.loadGeometries(o)),
        Promise.all(c).then(async function (i) {
          let a = i.slice(0, i.length - 1),
            u = i[i.length - 1],
            l = []
          for (let h = 0, p = u.length; h < p; h++) {
            let g = u[h],
              m = o[h],
              R,
              _ = a[h]
            if (
              m.mode === N.TRIANGLES ||
              m.mode === N.TRIANGLE_STRIP ||
              m.mode === N.TRIANGLE_FAN ||
              m.mode === void 0
            ) {
              let y = r.isSkinnedMesh === !0,
                A = g.hasAttribute('skinIndex') && g.hasAttribute('skinWeight')
              ;(y &&
                A === !1 &&
                console.warn(
                  'THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.',
                ),
                (R = y && A ? new mt(g, _) : new pt(g, _)),
                R.isSkinnedMesh === !0 && R.normalizeSkinWeights())
            } else if (m.mode === N.LINES) R = new yt(g, _)
            else if (m.mode === N.LINE_STRIP) R = new xt(g, _)
            else if (m.mode === N.LINE_LOOP) R = new _t(g, _)
            else if (m.mode === N.POINTS) R = new Mt(g, _)
            else throw new Error('THREE.GLTFLoader: Primitive mode unsupported: ' + m.mode)
            ;(Object.keys(R.geometry.morphAttributes).length > 0 && nn(R, r),
              (R.name = t.createUniqueName(r.name || 'mesh_' + e)),
              I(R, r),
              m.extensions && v(s, R, m),
              t.assignFinalMaterial(R),
              l.push(R))
          }
          for (let h = 0, p = l.length; h < p; h++)
            t.associations.set(l[h], {
              meshes: e,
              primitives: h,
            })
          if (l.length === 1) return (r.extensions && v(s, l[0], r), l[0])
          let f = new X()
          ;(r.extensions && v(s, f, r),
            t.associations.set(f, {
              meshes: e,
            }))
          for (let h = 0, p = l.length; h < p; h++) f.add(l[h])
          return f
        })
      )
    }
    loadCamera(e) {
      let t,
        n = this.json.cameras[e],
        s = n[n.type]
      if (!s) {
        console.warn('THREE.GLTFLoader: Missing camera parameters.')
        return
      }
      return (
        n.type === 'perspective'
          ? (t = new Lt(ut.radToDeg(s.yfov), s.aspectRatio || 1, s.znear || 1, s.zfar || 2e6))
          : n.type === 'orthographic' && (t = new Pt(-s.xmag, s.xmag, s.ymag, -s.ymag, s.znear, s.zfar)),
        n.name && (t.name = this.createUniqueName(n.name)),
        I(t, n),
        Promise.resolve(t)
      )
    }
    loadSkin(e) {
      let t = this.json.skins[e],
        n = []
      for (let s = 0, r = t.joints.length; s < r; s++) n.push(this._loadNodeShallow(t.joints[s]))
      return (
        t.inverseBindMatrices !== void 0
          ? n.push(this.getDependency('accessor', t.inverseBindMatrices))
          : n.push(null),
        Promise.all(n).then(function (s) {
          let r = s.pop(),
            o = s,
            c = [],
            i = []
          for (let a = 0, u = o.length; a < u; a++) {
            let l = o[a]
            if (l) {
              c.push(l)
              let f = new K()
              ;(r !== null && f.fromArray(r.array, a * 16), i.push(f))
            } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[a])
          }
          return new Tt(c, i)
        })
      )
    }
    loadAnimation(e) {
      let t = this.json,
        n = this,
        s = t.animations[e],
        r = s.name ? s.name : 'animation_' + e,
        o = [],
        c = [],
        i = [],
        a = [],
        u = []
      for (let l = 0, f = s.channels.length; l < f; l++) {
        let h = s.channels[l],
          p = s.samplers[h.sampler],
          g = h.target,
          m = g.node,
          R = s.parameters !== void 0 ? s.parameters[p.input] : p.input,
          _ = s.parameters !== void 0 ? s.parameters[p.output] : p.output
        g.node !== void 0 &&
          (o.push(this.getDependency('node', m)),
          c.push(this.getDependency('accessor', R)),
          i.push(this.getDependency('accessor', _)),
          a.push(p),
          u.push(g))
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
        for (let y = 0, A = f.length; y < A; y++) {
          let w = f[y],
            M = h[y],
            x = p[y],
            E = g[y],
            H = m[y]
          if (w === void 0) continue
          w.updateMatrix && w.updateMatrix()
          let $ = n._createAnimationTracks(w, M, x, E, H)
          if ($) for (let ee = 0; ee < $.length; ee++) R.push($[ee])
        }
        let _ = new Et(r, void 0, R)
        return (I(_, s), _)
      })
    }
    createNodeMesh(e) {
      let t = this.json,
        n = this,
        s = t.nodes[e]
      return s.mesh === void 0
        ? null
        : n.getDependency('mesh', s.mesh).then(function (r) {
            let o = n._getNodeRef(n.meshCache, s.mesh, r)
            return (
              s.weights !== void 0 &&
                o.traverse(function (c) {
                  if (c.isMesh)
                    for (let i = 0, a = s.weights.length; i < a; i++)
                      c.morphTargetInfluences[i] = s.weights[i]
                }),
              o
            )
          })
    }
    loadNode(e) {
      let t = this.json,
        n = this,
        s = t.nodes[e],
        r = n._loadNodeShallow(e),
        o = [],
        c = s.children || []
      for (let a = 0, u = c.length; a < u; a++) o.push(n.getDependency('node', c[a]))
      let i = s.skin === void 0 ? Promise.resolve(null) : n.getDependency('skin', s.skin)
      return Promise.all([r, Promise.all(o), i]).then(function (a) {
        let u = a[0],
          l = a[1],
          f = a[2]
        f !== null &&
          u.traverse(function (h) {
            h.isSkinnedMesh && h.bind(f, on)
          })
        for (let h = 0, p = l.length; h < p; h++) u.add(l[h])
        if (u.userData.pivot !== void 0 && l.length > 0) {
          let h = u.userData.pivot,
            p = l[0]
          ;((u.pivot = new O().fromArray(h)),
            (u.position.x -= h[0]),
            (u.position.y -= h[1]),
            (u.position.z -= h[2]),
            p.position.set(0, 0, 0),
            delete u.userData.pivot)
        }
        return u
      })
    }
    _loadNodeShallow(e) {
      let t = this.json,
        n = this.extensions,
        s = this
      if (this.nodeCache[e] !== void 0) return this.nodeCache[e]
      let r = t.nodes[e],
        o = r.name ? s.createUniqueName(r.name) : '',
        c = [],
        i = s._invokeOne(function (a) {
          return a.createNodeMesh && a.createNodeMesh(e)
        })
      return (
        i && c.push(i),
        r.camera !== void 0 &&
          c.push(
            s.getDependency('camera', r.camera).then(function (a) {
              return s._getNodeRef(s.cameraCache, r.camera, a)
            }),
          ),
        s
          ._invokeAll(function (a) {
            return a.createNodeAttachment && a.createNodeAttachment(e)
          })
          .forEach(function (a) {
            c.push(a)
          }),
        (this.nodeCache[e] = Promise.all(c).then(function (a) {
          let u
          if (
            (r.isBone === !0
              ? (u = new gt())
              : a.length > 1
                ? (u = new X())
                : a.length === 1
                  ? (u = a[0])
                  : (u = new ce()),
            u !== a[0])
          )
            for (let l = 0, f = a.length; l < f; l++) u.add(a[l])
          if (
            (r.name && ((u.userData.name = r.name), (u.name = o)),
            I(u, r),
            r.extensions && v(n, u, r),
            r.matrix !== void 0)
          ) {
            let l = new K()
            ;(l.fromArray(r.matrix), u.applyMatrix4(l))
          } else
            (r.translation !== void 0 && u.position.fromArray(r.translation),
              r.rotation !== void 0 && u.quaternion.fromArray(r.rotation),
              r.scale !== void 0 && u.scale.fromArray(r.scale))
          if (!s.associations.has(u)) s.associations.set(u, {})
          else if (r.mesh !== void 0 && s.meshCache.refs[r.mesh] > 1) {
            let l = s.associations.get(u)
            s.associations.set(u, {
              ...l,
            })
          }
          return ((s.associations.get(u).nodes = e), u)
        })),
        this.nodeCache[e]
      )
    }
    loadScene(e) {
      let t = this.extensions,
        n = this.json.scenes[e],
        s = this,
        r = new X()
      ;(n.name && (r.name = s.createUniqueName(n.name)), I(r, n), n.extensions && v(t, r, n))
      let o = n.nodes || [],
        c = []
      for (let i = 0, a = o.length; i < a; i++) c.push(s.getDependency('node', o[i]))
      return Promise.all(c).then(function (i) {
        for (let u = 0, l = i.length; u < l; u++) {
          let f = i[u]
          f.parent !== null ? r.add(Kt(f)) : r.add(f)
        }
        let a = (u) => {
          let l = new Map()
          for (let [f, h] of s.associations) (f instanceof Y || f instanceof ae) && l.set(f, h)
          return (
            u.traverse((f) => {
              let h = s.associations.get(f)
              h != null && l.set(f, h)
            }),
            l
          )
        }
        return ((s.associations = a(r)), r)
      })
    }
    _createAnimationTracks(e, t, n, s, r) {
      let o = [],
        c = e.name ? e.name : e.uuid,
        i = []
      function a(h) {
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
      for (let h = 0, p = i.length; h < p; h++) {
        let g = new u(i[h] + '.' + C[r.path], t.array, f, l)
        ;(s.interpolation === 'CUBICSPLINE' && this._createCubicSplineTrackInterpolant(g), o.push(g))
      }
      return o
    }
    _getArrayFromAccessor(e) {
      let t = e.array
      if (e.normalized) {
        let n = Qe(t.constructor),
          s = new Float32Array(t.length)
        for (let r = 0, o = t.length; r < o; r++) s[r] = t[r] * n
        t = s
      }
      return t
    }
    _createCubicSplineTrackInterpolant(e) {
      ;((e.createInterpolant = function (n) {
        let s = this instanceof he ? We : Z
        return new s(this.times, this.values, this.getValueSize() / 3, n)
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0))
    }
  }
function an(d, e, t) {
  let n = e.attributes,
    s = new lt()
  if (n.POSITION !== void 0) {
    let c = t.json.accessors[n.POSITION],
      i = c.min,
      a = c.max
    if (i !== void 0 && a !== void 0) {
      if ((s.set(new O(i[0], i[1], i[2]), new O(a[0], a[1], a[2])), c.normalized)) {
        let u = Qe(U[c.componentType])
        ;(s.min.multiplyScalar(u), s.max.multiplyScalar(u))
      }
    } else {
      console.warn('THREE.GLTFLoader: Missing min/max properties for accessor POSITION.')
      return
    }
  } else return
  let r = e.targets
  if (r !== void 0) {
    let c = new O(),
      i = new O()
    for (let a = 0, u = r.length; a < u; a++) {
      let l = r[a]
      if (l.POSITION !== void 0) {
        let f = t.json.accessors[l.POSITION],
          h = f.min,
          p = f.max
        if (h !== void 0 && p !== void 0) {
          if (
            (i.setX(Math.max(Math.abs(h[0]), Math.abs(p[0]))),
            i.setY(Math.max(Math.abs(h[1]), Math.abs(p[1]))),
            i.setZ(Math.max(Math.abs(h[2]), Math.abs(p[2]))),
            f.normalized)
          ) {
            let g = Qe(U[f.componentType])
            i.multiplyScalar(g)
          }
          c.max(i)
        } else console.warn('THREE.GLTFLoader: Missing min/max properties for accessor POSITION.')
      }
    }
    s.expandByVector(c)
  }
  d.boundingBox = s
  let o = new ft()
  ;(s.getCenter(o.center), (o.radius = s.min.distanceTo(s.max) / 2), (d.boundingSphere = o))
}
function Xt(d, e, t) {
  let n = e.attributes,
    s = []
  function r(o, c) {
    return t.getDependency('accessor', o).then(function (i) {
      d.setAttribute(c, i)
    })
  }
  for (let o in n) {
    let c = Ye[o] || o.toLowerCase()
    c in d.attributes || s.push(r(n[o], c))
  }
  if (e.indices !== void 0 && !d.index) {
    let o = t.getDependency('accessor', e.indices).then(function (c) {
      d.setIndex(c)
    })
    s.push(o)
  }
  return (
    oe.workingColorSpace !== L &&
      'COLOR_0' in n &&
      console.warn(
        `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`,
      ),
    I(d, e),
    an(d, e, t),
    Promise.all(s).then(function () {
      return e.targets !== void 0 ? tn(d, e.targets, t) : d
    })
  )
}
async function bn(d, e = new Q(), t = readBinary) {
  let n = d + '.glb'
  return e.parseAsync(await t(n), '')
}
export { Kt as a, Q as b, bn as c, Vt as d, Yt as e, Qt as f, Tn as g }
