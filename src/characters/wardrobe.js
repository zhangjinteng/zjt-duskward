// 按当前装备读取清单、二进制姿态与招式。预加载和实际装配必须使用一致的武器组合。
import { b as Sn, c as An, g as jn } from '../animation/motion-rig.js'
import { a as he, b as je } from '../animation/skeleton.js'
import { b as Nn, c as En, d as Ln, e as On, f as Dn, i as Un } from '../animation/moves.js'
import { d as Bn } from '../animation/locomotion.js'
import { A as Be, j as Rn } from '../skills/techniques.js'
import { outfits } from '../config/outfits.js'
import { nextFrame } from '../core/next-frame.ts'
import { c as Wn } from '../skills/hammer.js'
import { a as Ie } from '../skills/attack-preview.js'
import {
  D as Cn,
  E as jt,
  F as Tn,
  G as Pn,
  H as In,
  I as Vn,
  L as qn,
  M as zt,
  j as tt,
  s as vn,
  u as _n,
  y as zn,
} from '../effects/brush-strokes.js'
import {
  Bb as un,
  Fc as R,
  Gc as Vector2,
  Hc as Quaternion,
  He as xn,
  Ic as Vector3,
  Jb as pn,
  Jd as xt,
  Lc as Texture,
  Ma as ln,
  Nd as QuadraticBezierCurve3,
  Od as ce,
  Pd as le,
  Qc as Matrix4,
  Qd as yn,
  Rd as fe,
  Tc as Group,
  Vc as Color,
  Wd as kt,
  Yc as Box3,
  Zc as BufferAttribute,
  ad as dn,
  ae as MeshStandardMaterial,
  be as MeshPhysicalMaterial,
  dd as Z,
  fd as BufferGeometry,
  ia as sn,
  j as ut,
  m as rn,
  nc as Ve,
  nd as Mesh,
  oa as an,
  od as SkinnedMesh,
  qa as cn,
  qd as DataTexture,
  qe as ue,
  yb as fn,
} from '../vendor/three-webgl.js'
import { smoothStep01 } from '../combat/unit.js'
import { angleDelta } from '../animation/idle.ts'
import { fetchAsset, loadTexture, readJson, readBinary } from '../core/assets.ts'
import { weaponLook } from '../config/rules.js'
var Qn = '/wardrobe/maps/presets.json'
async function me() {
  let n = await fetchAsset(Qn)
  if (!n.ok) throw new Error('Class appearance unavailable')
  return n.json()
}
function Ys() {
  let cast = Gn(),
    outfit = Gn()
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
function Gn() {
  let map = new Map(),
    o = new ue()
  function r(a, t) {
    if (!map.has(a)) {
      let e = t(a).catch((c) => {
        throw (map.get(a) === e && map.delete(a), c)
      })
      map.set(a, e)
    }
    return map.get(a)
  }
  return {
    has: (a) => map.has(a),
    presets: () => r(Qn, me),
    readRig: (a) => r(a, readBinary),
    async texture(a) {
      let t = await r(a, async (c) => (await loadTexture(o, c)).image),
        texture = new Texture(t)
      return ((texture.needsUpdate = !0), texture)
    },
    clear: () => map.clear(),
  }
}
function Jo(kind, o, r) {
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
function $o(n) {
  return n === 'cornea' ? [] : ['outfit', 'skin', 'mail'].includes(n) ? ['color', 'normal', 'orm'] : ['color']
}
function tr(n) {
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
function er(n, o) {
  let r = n.color.set(o)
  ;(r.multiplyScalar(2.35 / Math.max(1, r.r * 1.75, r.g * 1.75, r.b * 1.75)),
    n.sheenColor.copy(r).lerp(new Color(16773855), 0.24))
}
function nr(n, o, alphaToCoverage) {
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
function de(canvas, o, r, a) {
  let t = o ? null : new ue(),
    map = new Map(),
    c = Math.min((canvas.capabilities ?? canvas).getMaxAnisotropy(), 4)
  async function i(s, l) {
    a?.throwIfAborted()
    let f = '/wardrobe/maps/' + s + '.webp',
      texture = await (o ? o.texture(f) : loadTexture(t, f))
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
        ? async (s) => {
            let rig = await o.readRig(s)
            return (a.throwIfAborted(), rig)
          }
        : o?.readRig,
    multisample:
      canvas.samples != null ? canvas.samples > 0 : (canvas.getContext()?.getContextAttributes?.().antialias ?? !1),
    acquire(s, l) {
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
    release(s) {
      --s.users > 0 ||
        (map.delete(s.name),
        s.ready.then(
          (l) => l.dispose(),
          () => {},
        ))
    },
    async upload(s) {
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
async function or(n, o, r) {
  let a = {},
    e = (
      await Promise.allSettled(
        $o(n.kind).map(async (c) => {
          let i = o.acquire(n.key, c)
          ;(r.push(i), (a[c] = await i.ready))
        }),
      )
    ).find((c) => c.status === 'rejected')
  if (e) throw e.reason
  return a
}
async function Hn(n, o, r, a) {
  let map = new Map(),
    e = []
  n.traverse((i) => {
    i.isMesh && (e.push(i), map.set(i.material.name, null))
  })
  async function c(i) {
    let s = [],
      l = []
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
      for (let { name, surface: surface2, previous: previous2, entries, maps } of s) {
        let material = previous2?.material
        if (material) {
          ;((material.map = maps.color),
            maps.normal && (material.normalMap = maps.normal),
            maps.orm && (material.aoMap = material.roughnessMap = maps.orm))
          for (let g of previous2.entries) a.release(g)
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
    ;((mesh.material = map.get(s).material),
      (mesh.castShadow = !['cornea', 'eyes', 'lashes'].includes(s)),
      (mesh.receiveShadow = !0),
      (mesh.frustumCulled = !1))
  }
  return {
    refresh: c,
    style({ hairColor, skinColor }) {
      for (let { material } of map.values())
        (material.userData.kind === 'skin' && material.color.set(skinColor), material.userData.kind === 'hair' && er(material, hairColor))
    },
    dispose() {
      for (let { material, entries } of map.values()) {
        material.dispose()
        for (let l of entries) a.release(l)
      }
    },
  }
}
var { clamp } = R,
  At = 1 / 120,
  Ft = 4,
  mt = (n) => (Number.isFinite(n) ? n : 0)
function Xn(n, o, r, a) {
  let t = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    float64Array = new Float64Array(Ft * r),
    float64Array2 = new Float64Array(float64Array.length),
    float64Array3 = new Float64Array(Ft),
    float64Array4 = new Float64Array(Ft),
    l = new Float64Array(r),
    f = new Float64Array(r),
    quaternion = new Quaternion(),
    p = 0,
    h = 0,
    d = 0,
    m = 1,
    g = 0,
    w = 0,
    y = 0,
    x = !1
  for (let v of o) {
    let fraction = clamp(1.35 - v.panel.length * 0.7, 0.62, 1.23)
    v.flex = fraction * (0.49 * 0.81 ** v.depth)
  }
  function b(v, k, z, P) {
    let pelvis = v?.positions?.pelvis,
      thigh_l = v?.positions?.thigh_l,
      thigh_r = v?.positions?.thigh_r,
      _ = mt(thigh_l?.x - thigh_r?.x),
      F = mt(thigh_l?.z - thigh_r?.z),
      root = Math.sqrt(_ * _ + F * F),
      j = root > 0.04 ? _ / root : m,
      q = root > 0.04 ? F / root : g,
      W = mt(pelvis?.x),
      E = mt(pelvis?.y),
      O = mt(pelvis?.z)
    if (!P) {
      let D = mt(v?.velocityX) + (0.75 * (W - p)) / k,
        U = mt(v?.velocityZ ?? v?.speed) + (0.75 * (O - d)) / k,
        H = mt(v?.verticalSpeed) + (E - h) / k,
        angle = Math.atan2(g * j - m * q, m * j + g * q)
      ;((float64Array3[0] = clamp((D * j + U * q) / 7, -1, 1)),
        (float64Array3[1] = clamp((U * j - D * q) / 7, -1, 1)),
        (float64Array3[2] = clamp((mt(z) + 0.55 * angle) / (5 * k), -1, 1)),
        (float64Array3[3] = clamp(-H / 7, -0.25, 1)))
    }
    ;((p = W), (h = E), (d = O), (m = j), (g = q))
  }
  function M(v) {
    let k = Math.min(v, 8 * At)
    for (; k > 0;) {
      let P = Math.min(k, At - y)
      for (let index = 0; index < Ft; index++) float64Array4[index] += float64Array3[index] * P
      if (((k -= P), (y += P), y < At - 1e-10)) break
      for (let index2 = 0; index2 < float64Array.length; index2++) {
        let A = index2 < Ft ? float64Array4[index2] / At : float64Array[index2 - Ft]
        ;((float64Array2[index2] += ((A - float64Array[index2]) * 440 - float64Array2[index2] * 29) * At), (float64Array[index2] += float64Array2[index2] * At))
      }
      ;(float64Array4.fill(0), (y = 0), (w += At))
    }
    let z = R.smoothstep(w, 0, 0.28)
    for (let index3 = 0; index3 < r; index3++) {
      let C = w - index3 * 0.085
      ;((l[index3] = z * (0.102 * Math.sin(C * 2.4) + 0.038 * Math.sin(C * 4.6))),
        (f[index3] = z * (0.036 * Math.sin(C * 3.1) + 0.019 * Math.sin(C * 6.8))))
    }
  }
  return function (k, z, P) {
    if (!n.visible || !o.length || !Number.isFinite(k) || k < 0) return
    let matches = t?.matches
    if (!k && !P?.reset && !matches) return
    let A = !x || P?.reset || k > 0.16 || matches
    ;(b(P, k, z, A),
      A ? ((w = y = 0), (x = !0), float64Array4.fill(0), float64Array2.fill(0), float64Array.fill(0), l.fill(0), f.fill(0)) : M(k),
      a(P))
    for (let index = 0; index < o.length; index++) {
      let {
        bone,
        rest,
        depth,
        pitch,
        panel,
        reach,
        radial,
        axis,
        outward,
        flex,
      } = o[index]
      if ((bone.quaternion.copy(rest), reach && panel.lift && bone.quaternion.multiply(quaternion.setFromAxisAngle(pitch, panel.lift * reach)), A))
        continue
      let H = depth * Ft,
        J = float64Array[H],
        at = float64Array[H + 1],
        wt = float64Array[H + 2],
        _t = float64Array[H + 3],
        Gt = l[depth] * radial.z + f[depth] * radial.x,
        Ae = at * radial.x - J * radial.z,
        ee = -at * radial.z - J * radial.x,
        Vt = flex * clamp(Gt + 0.2 * Ae - 0.17 * wt, -0.32, 0.32),
        qt = flex * clamp(0.105 * ee + 0.145 * _t + f[depth] * 0.55, -0.025, 0.215)
      ;(quaternion.set(axis.x * Vt + outward.x * qt, axis.y * Vt + outward.y * qt, axis.z * Vt + outward.z * qt, 2).normalize(),
        bone.quaternion.multiply(quaternion))
    }
  }
}
var pt = 1 / 120,
  Zn = /_(belt)_(?:(?:back|side)_)?0[2-9](?:_[lr])?$/,
  Kn = /_(cloak|cloth|skirt|jacket|ropes|belt_acs)(?:_(?:skirt|back|side|front|mid))*_\d+(?:_[lr]|_mid)?$/
function Yn(n, o) {
  let objectByName = n.getObjectByName('thigh_' + o),
    objectByName2 = objectByName?.getObjectByName('calf_' + o)
  if (!objectByName2 || objectByName2.parent !== objectByName) return () => 0
  let worldQuaternion = objectByName.parent.getWorldQuaternion(new Quaternion()),
    vector3 = new Vector3()
  function c() {
    return (vector3.copy(objectByName2.position).applyQuaternion(objectByName.quaternion).applyQuaternion(worldQuaternion), Math.atan2(vector3.z, -vector3.y))
  }
  let i = c()
  return () => R.clamp(c() - i, -1.1, 1.2)
}
function rr(n, o, position, a) {
  let t = n.name,
    e = o === 'cloak',
    worldPosition = n.getWorldPosition(new Vector3()),
    position2 = worldPosition.clone(),
    vector3 = new Vector3()
  n.traverseVisible((x) => {
    !x.isBone || !(Kn.test(x.name) || (a && Zn.test(x.name))) || (x.getWorldPosition(vector3).y < position2.y && position2.copy(vector3))
  })
  let wide = !e && Math.abs(position.x) > 0.76 && position2.y < 0.6,
    front = !wide && (t.includes('_front_') || (!t.includes('_back_') && position.z > 0.42)),
    back = !wide && (t.includes('_back_') || position.z < -0.42),
    side = t.includes('_mid_') ? 0 : t.endsWith('_l') ? 1 : t.endsWith('_r') ? -1 : 0,
    followsLeg = !e && !n.parent.name.startsWith('thigh_') && o !== 'belt' && o !== 'belt_acs' && o !== 'ropes',
    drag = e ? 0.24 : front ? -0.036 : back ? 0.16 : 0.1,
    axis = new Vector3(1, 0, wide ? Math.sign(position.x) : 0).normalize(),
    g = worldPosition.y - position2.y,
    w = wide ? Math.abs(position2.x - worldPosition.x) : worldPosition.z - position2.z,
    drape = a && g > 0.3 ? R.clamp(Math.atan2(w, g), 0, 0.55) : 0
  return {
    side,
    followsLeg,
    front,
    back,
    wide,
    drag,
    axis,
    hem: position2.y,
    lift: 0,
    drape,
    length: g,
  }
}
function sr(n, o, r, a) {
  let t = n.side > 0 ? o : r,
    e = a - Math.max(0, n.hem - 0.37),
    c = n.front ? R.clamp(e * 5, 0, 1.6) : R.clamp(e * 2.7, 0, 0.95)
  return n.wide
    ? Math.max(c, 0.1 * (Math.abs(t) - n.drape))
    : n.front
      ? -Math.max(c, n.side ? t : Math.max(o, r))
      : n.back
        ? Math.max(c, (n.side ? -t : -Math.min(o, r)) - n.drape)
        : -t * 0.35
}
function Jn(n, o, { reactiveCloth = !1 } = {}) {
  let a = [],
    t = [],
    map = new Map(),
    c = [],
    quaternion = new Quaternion()
  n.traverseVisible((bone) => {
    if (!bone.isBone || o.has(bone.name)) return
    let x = Kn.exec(bone.name) || (reactiveCloth && Zn.exec(bone.name))
    if (!x || bone.name.startsWith('knee_') || (reactiveCloth && x[1] === 'cloak')) return
    let b = map.get(bone.parent),
      depth = b ? b.depth + 1 : 0,
      radial = b?.radial ?? bone.getWorldPosition(new Vector3()).setY(0).normalize()
    radial.lengthSq() || (radial.z = -1)
    let k = bone.getWorldQuaternion(new Quaternion()).invert(),
      axis = radial.clone().applyQuaternion(k),
      panel = b?.panel ?? rr(bone, x[1], radial, reactiveCloth),
      pitch = panel.axis.clone().applyQuaternion(k)
    ;(!b && panel.followsLeg && c.push(panel),
      map.set(bone, {
        depth,
        radial,
        panel,
      }),
      (t[depth] ??= {
        bend: 0,
        velocity: 0,
        wind: 0,
        trail: 0,
        speed: 0,
      }))
    let gain = (x[1] === 'cloak' ? 0.032 : 0.018) * Math.min(1, 0.22 + depth * 0.22),
      drag = panel.drag * 0.78 ** depth,
      reach = depth === 0 ? 0.82 : depth === 1 ? 0.15 : 0,
      outward = reactiveCloth && new Vector3(-radial.z, 0, radial.x).applyQuaternion(k)
    a.push({
      depth,
      radial,
      outward,
      bone,
      rest: bone.quaternion.clone(),
      axis,
      gain,
      across: radial.z,
      layer: t[depth],
      pitch,
      panel,
      drag,
      reach,
    })
  })
  let s = Yn(n, 'l'),
    l = Yn(n, 'r'),
    objectByName = n.getObjectByName('pelvis'),
    vector3 = new Vector3(0, 1, 0)
  objectByName?.parent &&
    (vector3.applyQuaternion(objectByName.parent.getWorldQuaternion(new Quaternion()).invert()),
    vector3.multiply(objectByName.parent.getWorldScale(new Vector3())))
  let p = objectByName ? objectByName.position.dot(vector3) : 0
  function h(y) {
    if (!c.length) return
    let x = y ? s() : 0,
      b = y ? l() : 0,
      M = y && objectByName ? p - objectByName.position.dot(vector3) : 0
    for (let index = 0; index < c.length; index++) c[index].lift = sr(c[index], x, b, M)
  }
  if (reactiveCloth) return Xn(n, a, t.length, h)
  let d = 0,
    m = 0,
    g = 0,
    w = 0
  return function (x, b = 0, M) {
    if (!a.length || !n.visible || !(x > 0) || !Number.isFinite(x)) return
    let v = Number.isFinite(b) ? R.clamp(-b / x / 5, -1, 1) : 0,
      k = Number.isFinite(M?.speed) ? Math.max(0, M.speed) : 0,
      z = Number.isFinite(M?.verticalSpeed) ? M.verticalSpeed : 0,
      P = Math.min(1, k / 14 + Math.max(0.025 * z, -0.08 * z)),
      C = Math.min(x, pt * 8)
    for (; C > 0;) {
      let A = Math.min(C, pt - m)
      if (((C -= A), (g += v * A), (w += P * A), (m += A), m < pt - 1e-10)) break
      let S = g / pt,
        _ = w / pt
      ;((m = g = w = 0), (d += pt))
      for (let index = 0; index < t.length; index++) {
        let I = t[index]
        ;((I.velocity += ((S - I.bend) * 484 - I.velocity * 32) * pt),
          (I.bend += I.velocity * pt),
          (S = I.bend),
          (I.speed += ((_ - I.trail) * 484 - I.speed * 32) * pt),
          (I.trail += I.speed * pt),
          (_ = I.trail))
      }
    }
    h(M)
    for (let index2 = 0; index2 < t.length; index2++) {
      let S = d - index2 * 0.09
      t[index2].wind = 0.22 * Math.sin(S * 1.76) + 0.11 * Math.sin(S * 3.4)
    }
    for (let index3 = 0; index3 < a.length; index3++) {
      let {
          bone,
          rest,
          axis,
          gain,
          across,
          layer,
          pitch,
          panel,
          drag,
          reach,
        } = a[index3],
        fraction = R.clamp(layer.bend + across * layer.wind, -1, 1),
        H = panel.lift * reach + layer.trail * drag
      ;(bone.quaternion.copy(rest),
        H && bone.quaternion.multiply(quaternion.setFromAxisAngle(pitch, H)),
        quaternion.setFromAxisAngle(axis, fraction * gain),
        bone.quaternion.multiply(quaternion))
    }
  }
}
var Ne = Object.freeze({
  sweep: 0.43,
  impact: 0.73,
  release: 0.66,
  stride: 0.93,
  recovery: 1.23,
  lifetime: 2.2,
})
var Ee = 0.223
function $n(n, o, r) {
  let a = Math.floor(o * 2)
  if (r > 0.55 && a !== Math.floor(n * 2)) return a % 2 ? 'r' : 'l'
}
function $(n, o) {
  ;((n.enabled = o > 0), n.setEffectiveWeight(o))
}
function ge(n, o) {
  let r = n.find((a) => a.name === o)
  if (!r?.tracks.length || !(r.duration > 0)) throw new Error('Missing movement clip ' + o)
  return r
}
function ar(n, o, r, a, t) {
  let e = n.clipAction(ge(r, 'walk')),
    c = n.clipAction(ge(r, 'sprint')),
    i = ['wave', 'cheer', 'bow'].map((x) => n.clipAction(ge(r, x), void 0, un)),
    actions = [e, c, ...i]
  for (let x of [o, ...actions]) x.paused = !0
  let l = e.getClip().duration / 3,
    duration = c.getClip().duration,
    u = a === 'female',
    p = l * (u ? 2.56 : 2.39),
    h = t * (u ? 5.62 : 5.23),
    d = duration * (u ? 7.86 : 7.38),
    m = 0.78,
    g = 0
  function w() {
    ;((m = 0.78), (g = 0))
  }
  function y(x, fighter, M) {
    for (let _ of i) {
      let clip = _.getClip()
      fighter.action === clip.name
        ? ((_.time = Math.min(fighter.time, clip.duration)), $(_, Math.min(1, _.weight + x / 0.08)))
        : _.enabled && $(_, Math.max(0, _.weight - x / 0.11))
    }
    if (M === 0) {
      ;($(e, 0), $(o, 0), $(c, 0), w())
      return
    }
    let v = fighter.action === 'run' && fighter.speed > 0.1
    v && (g = R.damp(g, fighter.speed, 27, x))
    let k = 1 - R.smoothstep(g, 2.4, 5.4),
      z = R.smoothstep(g, 6, 8.15),
      P = 1 - k - z,
      C = k * p + P * h + z * d,
      A = m
    v && (m += Math.min(0.45, (x * fighter.speed) / C))
    let S = $n(A, m, M)
    return (
      (m %= 3),
      (e.time = (m * l + 0.323) % e.getClip().duration),
      (o.time = (m * t + Ee) % o.getClip().duration),
      (c.time = (m * duration + 0.215) % duration),
      $(e, M * k),
      $(o, M * P),
      $(c, M * z),
      S
    )
  }
  return {
    actions,
    reset: w,
    update: y,
  }
}
function to(n, o, r, a, t) {
  let e = ['run', 'jump', 'dash', 'double', 'tide'].map((b) => n.clipAction(ge(r, b))),
    [c, i, s, l, f] = e,
    u = c.getClip().duration / 3,
    p = t && ar(n, c, t, a, u)
  p && e.push(...p.actions)
  let h = a === 'female' ? 5.62 : 5.16
  for (let b of [i, s, l, f]) (b.setLoop(fn, 1), (b.clampWhenFinished = !0), (b.paused = !0))
  for (let b of e) ($(b, 0), b.play())
  let d = 0,
    m = 0,
    g = 0,
    w = 0
  function y() {
    ;(p?.reset(), (d = m = g = w = 0), $(o, 1))
    for (let b of e) ($(b, 0), (b.time = 0))
    n.update(0)
  }
  function x(b, fighter) {
    let v = fighter.action === 'dash',
      k = fighter.action === 'jump' || fighter.action === 'double',
      fraction = R.clamp(fighter.speed / h, 0, 1.25),
      P = fighter.action === 'run' ? Math.min(1, p ? fighter.speed / 1.35 : fraction * 1.8) : 0
    ;((d = R.damp(d, P, 27, b)),
      Math.abs(d - P) < 0.001 && (d = P),
      (c.timeScale = Math.max(0.45, fraction)),
      v
        ? ((g = Math.min(1, g + b / 0.042)), (s.time = Math.min(fighter.time, s.getClip().duration)))
        : (g = Math.max(0, g - b / 0.09)),
      k
        ? ((m = Math.min(1, m + b / 0.08)), (i.time = 0.08 + 0.64 * fighter.flightProgress))
        : m > 0 && ((i.time = Math.min(i.getClip().duration, i.time + b)), (m = Math.max(0, m - b / 0.12))))
    let time = fighter.doubleTime ?? -1,
      A = R.smoothstep(time, 0, 0.07) * (1 - R.smoothstep(time, 0.54, 0.7))
    ;(A > 0 && (l.time = time),
      fighter.casting
        ? ((f.time = Math.min(fighter.tideTime, f.getClip().duration)),
          (w = R.smoothstep(f.time, 0, 0.095) * (1 - R.smoothstep(f.time, Ne.stride, Ne.recovery))))
        : (w = Math.max(0, w - b / 0.06)))
    let S = (1 - A) * (1 - g) * (1 - w),
      _ = S * (1 - m)
    ;($(f, w), $(l, (1 - w) * A), $(s, (1 - w) * (1 - A) * g), $(i, S * m), $(o, _ * (1 - d)))
    let F = _ * d
    if (p) return p.update(b, fighter, F)
    if (($(c, F), fighter.action !== 'run' || fighter.speed <= 0.1)) return
    let I = c.time + b * c.timeScale
    return $n((c.time - Ee) / u, (I - Ee) / u, F)
  }
  return {
    reset: y,
    update: x,
    dashDuration: s.getClip().duration,
  }
}
var De = new Sn(),
  map2 = new Map(),
  vector32 = new Vector3(0, 0, 1),
  quaternion2 = new Quaternion()
function eo(n) {
  if (!map2.has(n)) {
    let o = De.loadAsync('/wardrobe/rigs/' + n + '.glb')
      .then(({ animations }) => animations)
      .catch((r) => {
        throw (map2.delete(n), r)
      })
    map2.set(n, o)
  }
  return map2.get(n)
}
function no(n, o) {
  let r = [],
    map = new Map()
  return (
    n.traverse((node) => {
      if (!node.isBone || o.has(node.name) || !/hair|ponytail|braid|bangs|bun/i.test(node.name)) return
      let e = (map.get(node.parent) ?? 0) + 1
      map.set(node, e)
      let c = node.getWorldQuaternion(new Quaternion()).invert(),
        axis = vector32.clone().applyQuaternion(c),
        back = new Vector3(1, 0, 0).applyQuaternion(c),
        l = node.name.endsWith('_l') ? 1 : -1,
        gain = 0.027 / Math.sqrt(e)
      r.push({
        node,
        axis,
        back,
        gain,
        rest: node.quaternion.clone(),
        phase: -e * 0.43 + l * 0.17,
      })
    }),
    r
  )
}
function cr(n, o, r) {
  let a = new xn(n),
    t = a.clipAction(o).play()
  ;(a.update(0), n.updateMatrixWorld(!0))
  let set = new Set(o.tracks.map((track) => track.name.split('.')[0])),
    c = no(n, set),
    i = Jn(n, set, r),
    s = []
  n.traverse((m) => {
    if (m.morphTargetDictionary)
      for (let [g, w] of Object.entries(m.morphTargetDictionary))
        /eyeBlink(Left|Right)$/i.test(g) &&
          s.push({
            weights: m.morphTargetInfluences,
            index: w,
          })
  })
  let l = 0,
    f = 0,
    u = 0,
    p,
    h = 0
  function d(m, g = 0, w) {
    if (
      (Number.isFinite(g) || (g = 0), i(m, g, w), !(m > 0) || !Number.isFinite(m) || (!s.length && !c.length))
    )
      return
    if (((h += m), s.length)) {
      let x = (h + 1.83) % 4.57,
        b = x < 0.072 ? R.smoothstep(x, 0, 0.072) : 1 - R.smoothstep(x, 0.072, 0.205)
      for (let M of s) M.weights[M.index] = b
    }
    ;((f += R.clamp(g, -0.3, 0.3) * 34),
      (f -= 100 * l * m),
      (f *= Math.exp(-12 * m)),
      (l = R.clamp(l + f * m, -1.4, 1.4)))
    let y = w ? Math.min(2.8, w.speed * 0.22 + Math.abs(w.verticalSpeed) * 0.07) : 0
    u = R.damp(u, y, 12, m)
    for (let { node, axis, back, gain, phase, rest } of c) {
      let P = 0.47 * Math.sin(h * 1.76 + phase) + 0.19 * Math.sin(h * 3.4 + phase)
      ;(quaternion2.setFromAxisAngle(axis, gain * (P + l)),
        node.quaternion.copy(rest).multiply(quaternion2),
        u > 0.001 && node.quaternion.multiply(quaternion2.setFromAxisAngle(back, gain * u)))
    }
  }
  return {
    updateDetails: d,
    async prepareMovement(m, { travel = !1 } = {}) {
      if (!p) {
        let [w, y] = await Promise.all([eo('motion-' + m), travel ? eo('travel-' + m) : void 0])
        p = to(a, t, w, m.split('-')[0], y)
      }
      return p.dashDuration
    },
    resetMovement() {
      ;(p?.reset(), (l = f = u = 0))
    },
    setHair(m) {
      c = m ? no(m, set) : []
    },
    update(m, g = 0, w) {
      if (!(m > 0) || !Number.isFinite(m)) return
      let y = w && p?.update(m, w)
      return (a.update(m), d(m, g, w), y)
    },
    dispose() {
      ;(a.stopAllAction(), a.uncacheRoot(n))
    },
  }
}
function lr(n) {
  n.updateMatrixWorld(!0)
  let o = new Box3().setFromObject(n, !0),
    height = o.max.y - o.min.y
  if (!(height > 1.25 && height < 2.65)) throw new Error('Character scale')
  ;((n.position.y -= o.min.y), n.updateMatrixWorld(!0))
  let objectByName = n.getObjectByName('head'),
    eyeHeight = objectByName ? objectByName.getWorldPosition(new Vector3()).y + 0.04 : height * 0.91
  return {
    height,
    eyeHeight,
  }
}
async function Oe(n, o, r) {
  let a = 'wardrobe/rigs/' + n,
    { scene, animations } = await (r.loadRig ? r.loadRig(a, De) : An(a, De, r.readRig)),
    set = new Set(),
    set2 = new Set()
  scene.traverse((mesh) => {
    mesh.isMesh && (set.add(mesh.material), set2.add(mesh.geometry), mesh.skeleton && set2.add(mesh.skeleton))
  })
  let surfaces
  function l() {
    ;(scene.removeFromParent(), surfaces?.dispose())
    for (let set2Item of set2) set2Item.dispose()
  }
  try {
    return (
      (surfaces = await Hn(scene, n, o, r)),
      {
        id: n,
        root: scene,
        animations,
        surfaces,
        dispose: l,
      }
    )
  } catch (f) {
    throw (l(), f)
  } finally {
    for (let f of set) f.dispose()
  }
}
async function ye(n, o) {
  let [r, a] = await Promise.allSettled([Oe(n.id, n.preset, o), n.hair ? Oe(n.hair, n.preset, o) : null]),
    t = r.value,
    e = a.value,
    c
  function i() {
    ;(c?.dispose(), e?.dispose(), t?.dispose())
  }
  try {
    let p = function () {
        ;(e && (objectByName.add(e.root), e.root.updateWorldMatrix(!0, !0)), c.setHair(e?.root))
      },
      h = function (g) {
        ;(e?.surfaces.style(g), t.surfaces.style(g))
      }
    if (r.status === 'rejected') throw r.reason
    if (a.status === 'rejected') throw a.reason
    let { id: s, root } = t,
      objectByName = root.getObjectByName('head')
    if (!objectByName) throw new Error('Missing head joint on ' + s)
    c = cr(root, t.animations[0], n)
    let u = lr(root)
    ;(p(), h(n))
    let materials = n.materials
    async function m(g) {
      if (
        (materials !== g.materials && (await t.surfaces.refresh(g.preset), (materials = g.materials)),
        (e?.id ?? null) !== g.hair)
      ) {
        let w = g.hair ? await Oe(g.hair, g.preset, o) : null
        ;(e?.dispose(), (e = w), p())
      }
      h(g)
    }
    return {
      id: s,
      root,
      ...u,
      update: c.update,
      updateDetails: c.updateDetails,
      customize: m,
      dispose: i,
      prepareMovement: (g) => c.prepareMovement(s, g),
      resetMovement: c.resetMovement,
    }
  } catch (s) {
    throw (i(), s)
  }
}
var Ct = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2),
  Bt = Object.fromEntries(Object.entries(tt).map(([n, o]) => [n, new Vector3().fromArray(o, 1)]))
function be(n, o, r) {
  return new Vector3().subVectors(n[r], n[o]).normalize()
}
function oo(n, o) {
  let r = be(n, 'hand' + o, 'middle_01' + o),
    a = be(n, 'pinky_01' + o, 'index_01' + o),
    t = new Vector3().crossVectors(r, a).normalize()
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(r, a.crossVectors(t, r), t))
}
function fr(n) {
  let o = {}
  function r(a, t, e) {
    let c = be(n, a, t).applyQuaternion(e)
    o[a] = new Quaternion().setFromUnitVectors(c, be(Bt, a, t)).multiply(e)
  }
  for (let a of ['_l', '_r']) {
    ;(r('clavicle' + a, 'upperarm' + a, Ct),
      r('upperarm' + a, 'lowerarm' + a, Ct),
      r('lowerarm' + a, 'hand' + a, Ct),
      r('thigh' + a, 'calf' + a, Ct),
      r('calf' + a, 'foot' + a, Ct),
      r('foot' + a, 'ball' + a, Ct),
      (o['ball' + a] = o['foot' + a]))
    let t = oo(Bt, a).multiply(oo(n, a).invert())
    o['hand' + a] = t
    for (let e of ['thumb', 'index', 'middle', 'ring', 'pinky'])
      ((o[e + '_metacarpal' + a] = t),
        r(e + '_01' + a, e + '_02' + a, t),
        r(e + '_02' + a, e + '_03' + a, t),
        (o[e + '_03' + a] = o[e + '_02' + a]))
  }
  return o
}
function ur(n, o) {
  let r = []
  for (let index = -1; index <= 1; index++)
    for (let index2 = -1; index2 <= 1; index2++) for (let index3 = -1; index3 <= 1; index3++) (index || index2 || index3) && r.push(new Vector3(index, index2, index3))
  let a = [],
    vector3 = new Vector3()
  if (
    (n.traverse((e) => {
      if (!e.isSkinnedMesh) return
      let { bones, boneInverses } = e.skeleton,
        { position, skinIndex, skinWeight } = e.geometry.attributes,
        map = new Map()
      if (
        (bones.forEach((bone, index4) => {
          ;/^(foot|ball)_[lr]$/.test(bone.name) &&
            o[bone.name]?.bone === bone &&
            map.set(
              index4,
              r.map(() => ({
                score: -1 / 0,
              })),
            )
        }),
        !!map.size)
      ) {
        for (let index4 = 0; index4 < position.count; index4++) {
          let h = map.get(skinIndex.getX(index4))
          if (!(!h || skinWeight.getX(index4) < 0.5)) {
            vector3.fromBufferAttribute(position, index4).applyMatrix4(e.bindMatrix)
            for (let d = 0; d < r.length; d++) {
              let score = vector3.dot(r[d])
              score > h[d].score && ((h[d].score = score), (h[d].index = index4))
            }
          }
        }
        for (let p of new Set([...map.values()].flat().map((h) => h.index))) {
          if (p === void 0) continue
          vector3.fromBufferAttribute(position, p).applyMatrix4(e.bindMatrix)
          let h = []
          for (let d = 0; d < 4; d++) {
            let component = skinWeight.getComponent(p, d)
            if (!component) continue
            let component2 = skinIndex.getComponent(p, d),
              joint = o[bones[component2].name]
            if (!joint) continue
            let local = vector3.clone().applyMatrix4(boneInverses[component2]).multiplyScalar(joint.scale)
            h.push({
              joint,
              local,
              weight: component,
            })
          }
          h.length && a.push(h)
        }
      }
    }),
    !a.length)
  )
    throw new Error('Missing combat footwear')
  return a
}
function xe(n, [o, r, a, t]) {
  let e = o * 12 + 4
  return n[e] * r + n[e + 1] * a + n[e + 2] * t + n[e + 3]
}
function ro(n, o) {
  if (
    o.count < Object.keys(tt).length ||
    o.hands.right.index !== tt.hand_r[0] ||
    o.hands.left.index !== tt.hand_l[0]
  )
    throw new Error('Unexpected combat palette')
  let objectByName = n.getObjectByName('pelvis')
  if (!objectByName?.parent) throw new Error('Missing combat pelvis')
  let map = new Map()
  n.traverse((w) => {
    w.isSkinnedMesh && w.skeleton.bones.forEach((bone, index) => map.set(bone, w.skeleton.boneInverses[index]))
  })
  let t = {},
    e = {},
    c = []
  objectByName.traverse((bone) => {
    let y = bone.name
    if (!tt[y] || y.includes('_twist_') || !map.has(bone)) return
    let matrix = map.get(bone).clone().invert(),
      quaternion = new Quaternion(),
      vector3 = new Vector3()
    ;((e[y] = new Vector3()), matrix.decompose(e[y], quaternion, vector3))
    let parent = t[bone.parent.name]
    if (!parent && bone !== objectByName) throw new Error('Missing combat parent of ' + y)
    let k = {
      bone,
      parent,
      rest: quaternion,
      scale: vector3.x,
      index: tt[y][0] * 12,
      rotation: new Quaternion(),
      position: new Vector3(),
      offset: bone.position.clone().multiplyScalar(parent?.scale ?? 1),
    }
    ;((t[y] = k), c.push(k))
  })
  for (let w of Object.keys(tt))
    if (w !== 'root' && !w.includes('_twist_') && !t[w]) throw new Error('Missing combat joint ' + w)
  let i = fr(e)
  for (let { bone, rest } of c) rest.premultiply(i[bone.name] ?? Ct)
  let s = ur(n, t)
  objectByName.parent.updateWorldMatrix(!0, !1)
  let l = objectByName.parent.matrixWorld.clone()
  n.parent && l.premultiply(n.parent.matrixWorld.clone().invert())
  let f = l.clone().invert(),
    u = new Quaternion().setFromRotationMatrix(new Matrix4().extractRotation(l)),
    p = e.pelvis.y / Bt.pelvis.y,
    matrix4 = new Matrix4(),
    vector3 = new Vector3()
  function m(w, y) {
    for (let C of c) {
      let { index, bone: bone2, parent, rotation, rest: rest2, offset, position } = C
      ;(jt(matrix4, y, index),
        parent
          ? position.copy(offset).applyQuaternion(parent.rotation).add(parent.position)
          : position.copy(Bt.pelvis).applyMatrix4(matrix4).multiplyScalar(p),
        rotation.setFromRotationMatrix(matrix4.extractRotation(matrix4)).multiply(rest2).normalize(),
        bone2.quaternion
          .copy(parent?.rotation ?? u)
          .invert()
          .multiply(rotation))
    }
    let position2 = t.pelvis.position,
      b = w.y ?? 0,
      M = Math.min(
        position2.y - 0.115,
        t.head.position.y - 0.095,
        t.spine_05.position.y - 0.135,
        t.calf_l.position.y - 0.045,
        t.calf_r.position.y - 0.045,
      ),
      v = 1 / 0
    for (let C of s) {
      let A = 0
      for (let { joint, local, weight } of C)
        A += weight * (vector3.copy(local).applyQuaternion(joint.rotation).y + joint.position.y)
      v = Math.min(v, A)
    }
    let k = Math.min(
        xe(y, tt.foot_l) - Bt.foot_l.y,
        xe(y, tt.foot_r) - Bt.foot_r.y,
        xe(y, tt.ball_l) - 0.04,
        xe(y, tt.ball_r) - 0.04,
      ),
      z = 1 - R.smoothstep(Math.max(k, b), 0.015, 0.18),
      P = Math.max(-Math.min(v, M) - b, -v * z)
    for (let C of c) C.position.y += P
    objectByName.position.copy(position2).applyMatrix4(f)
  }
  return {
    positions: Object.fromEntries(c.map(({ bone: bone2, position }) => [bone2.name, position])),
    update: m,
  }
}
function so(n, o, r, a) {
  let hand = n.hands[o],
    e = o === 'left',
    c = Tn(hand, e ? 7 : 0),
    i = new Matrix4().makeTranslation(e ? 0.025 : -0.025, 0, -0.01).multiply(r.clone().invert()),
    s = a.clone().sub(new Vector3(...hand.wrist)),
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    quaternion = new Quaternion(),
    quaternion3 = new Quaternion(),
    quaternion4 = new Quaternion(),
    d = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    w = zn(),
    float32Array = new Float32Array(4),
    x,
    b,
    M = !1,
    v = !1
  return (k, z, P, C) => {
    let motionPose = k.motionPose,
      S = motionPose ?? k,
      clip = n.clips?.[S.clip],
      F =
        clip?.weapon === 'gunner' &&
        clip.gripStride === 14 &&
        clip.seconds > 0 &&
        clip.frames > 0 &&
        clip.grips?.length === 14 * (clip.frames + 1)
    ;(x !== k || b !== motionPose?.serial) &&
      ((M = x === k && motionPose?.serial === b + 1 && v),
      M ? (d.copy(quaternion4), vector34.copy(vector33)) : (d.identity(), vector34.set(0, 0, 0)),
      float32Array.fill(0),
      (x = k),
      (b = motionPose?.serial))
    let I = motionPose?.fade < 1
    if (((v = F || (M && I)), !v)) return !1
    if ((quaternion3.setFromRotationMatrix(P).normalize(), F)) {
      let j = S.loop ? S.time % clip.seconds : S.time
      ;(c(matrix4, z, 0, clip, R.clamp(j / clip.seconds, 0, 1)),
        matrix4.multiply(i),
        motionPose?.blendPoses ? quaternion.fromArray(motionPose.blendPoses, n.stride + hand.index * 8) : quaternion.copy(quaternion3),
        quaternion.conjugate(),
        quaternion4.setFromRotationMatrix(matrix4).premultiply(quaternion).normalize(),
        vector3.fromArray(hand.wrist).applyMatrix4(P),
        vector33.copy(a).applyMatrix4(matrix4).sub(vector3).applyQuaternion(quaternion).sub(s),
        vector33.multiplyScalar(R.smoothstep(vector33.length(), 0.055, 0.13)))
    } else (quaternion4.identity(), vector33.set(0, 0, 0))
    return (
      I && (quaternion4.copy(w(quaternion.copy(d), quaternion4, motionPose.fade, float32Array)), vector33.lerp(vector34, 1 - motionPose.fade)),
      C.add(vector3.copy(vector33).applyQuaternion(quaternion3)),
      P.makeRotationFromQuaternion(quaternion3.multiply(quaternion4)),
      !0
    )
  }
}
var pr = {
  hips: 'pelvis',
  chest: 'spine_05',
  head: 'head',
  leftFoot: 'foot_l',
  rightFoot: 'foot_r',
  leftHand: 'hand_l',
  rightHand: 'hand_r',
}
function Ue(n, o, position) {
  ;((n[o + 3] += position.x), (n[o + 7] += position.y), (n[o + 11] += position.z))
}
function io(n, o, r) {
  let elements = r.elements
  for (let index = 0; index < 3; index++) {
    let e = o + index * 4
    ;((n[e] = elements[index]), (n[e + 1] = elements[index + 4]), (n[e + 2] = elements[index + 8]), (n[e + 3] = elements[index + 12]))
  }
}
function hr(n, o, { joint }, a) {
  let t = Object.keys(tt).find((p) => tt[p][0] === joint),
    e = n[t],
    c = new Vector3().fromArray(tt[t], 1),
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    vector33 = new Vector3(),
    f = joint * 12,
    u = (o.count + a) * 12
  return (p) => {
    ;(jt(matrix4, p, f), vector33.copy(c).applyMatrix4(matrix4), vector3.subVectors(e, vector33), Ue(p, f, vector3), Ue(p, u, vector3))
  }
}
function ao(n, o, r, a) {
  let t = (F) => n[F + '_' + a[0]],
    from = t('hand'),
    c = t('middle_01'),
    i = t('ring_01'),
    s = t('index_01'),
    l = t('pinky_01'),
    f = t('middle_03'),
    u = t('ring_03'),
    p = a === 'left' ? -1 : 1,
    vector3 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    g = new Vector3(),
    w = new Vector3(),
    matrix4 = new Matrix4(),
    hand = o.hands[a],
    b = hand.index * 12,
    M = Vn(o, r, a, !0),
    v = new Vector3(0, -0.03, 0.003).applyMatrix4(M),
    k,
    z = a + 'Tip',
    P = {
      center: vector3,
      closure: 0,
    }
  function C() {
    ;(vector33.subVectors(c, from), vector34.subVectors(s, l).cross(vector33).normalize().multiplyScalar(p), g.subVectors(f, from))
    let F = g.dot(vector34) * 0.5
    return (
      g.sub(vector33),
      (P.closure = 1 - R.smoothstep(g.dot(vector33.normalize()), 0.015, 0.045)),
      vector3.lerpVectors(i, c, 0.5),
      vector3.lerp(from, 0.22).addScaledVector(vector34, F),
      P
    )
  }
  function A(F, I, j, q) {
    ;(jt(matrix4, I, b), C(), q && (k ??= so(o, a, M, v)))
    let W = q && k(F, I, matrix4, vector3)
    ;(w.subVectors(vector3, g.copy(v).applyMatrix4(matrix4)),
      W && io(I, b, matrix4),
      Ue(I, b, w),
      (F[z] ??= new Vector3()).fromArray(hand.tip).applyMatrix4(matrix4).add(w).applyMatrix4(j))
  }
  function S() {
    vector3.addVectors(c, i).add(f).add(u).multiplyScalar(0.25)
  }
  function _() {
    ;(g.copy(vector3), S(), vector3.lerp(from, 0.15).lerp(g, 1 - P.closure))
  }
  return {
    grip: C,
    place: A,
    center: vector3,
    knuckles: S,
    centerGrip: _,
  }
}
function mr(n, o, r) {
  let a = (n.count - 1) * 12,
    t = Pn(n, 'right', null, new Matrix4()),
    matrix4 = new Matrix4(),
    matrix42 = new Matrix4(),
    quaternion = new Quaternion(),
    quaternion3 = new Quaternion(),
    vector3 = new Vector3(),
    vector33 = new Vector3()
  return (u, p, h) => {
    ;(jt(matrix4, p, a), t(matrix4, p, 0, u))
    let d = u.visualWeapon ?? u.weapon,
      m = Cn(n, d),
      center = o.grip().center,
      w = r.grip()
    ;(n.bladeMarkers?.[d] && o.centerGrip(), vector33.subVectors(center, w.center))
    let y = vector33.length()
    if (w.closure && y > 0.06 && y < 0.26) {
      ;(vector33.normalize(), vector3.set(0, 1, 0).transformDirection(matrix4))
      let x =
        w.closure *
        R.smoothstep(y, 0.06, 0.1) *
        (1 - R.smoothstep(y, 0.2, 0.26)) *
        R.smoothstep(vector3.dot(vector33), 0.75, 0.93)
      ;(quaternion.setFromUnitVectors(vector3, vector33), quaternion3.identity().slerp(quaternion, x), matrix4.premultiply(matrix42.makeRotationFromQuaternion(quaternion3)))
    }
    if (n.bladeMarkers?.[d] && u.secondary && u.motionPose?.blendPoses && !u.motionState?.action) {
      ;(vector33.fromArray(m.tip), (vector33.y += 0.018))
      let x = (0.015 - center.y - u.y) / vector33.length()
      ;(vector33.transformDirection(matrix4),
        vector33.y < x &&
          x < 1 &&
          (vector3.set(vector33.x, 0, vector33.z).setLength(Math.sqrt(1 - x * x)),
          (vector3.y = x),
          quaternion.setFromUnitVectors(vector33, vector3),
          matrix4.premultiply(matrix42.makeRotationFromQuaternion(quaternion))))
    }
    ;(matrix4.setPosition(center.addScaledVector(vector3.setFromMatrixColumn(matrix4, 1), 0.018)),
      io(p, a, matrix4),
      u.base.fromArray(m.base).applyMatrix4(matrix4).applyMatrix4(h),
      u.tip.fromArray(m.tip).applyMatrix4(matrix4).applyMatrix4(h))
  }
}
function co(n, o, r) {
  let matrix4 = new Matrix4(),
    t = Object.entries(pr).map(([f, u]) => ({
      key: f,
      position: n[u],
    })),
    e = ao(n, o, r, 'left'),
    c = ao(n, o, r, 'right'),
    i = mr(o, c, e),
    s = {
      left: e.center,
      right: c.center,
    },
    l = o.sockets.map((socket, index) => hr(n, o, socket, index))
  return function (position, p) {
    matrix4.makeRotationY(position.displayYaw ?? position.yaw).setPosition(position.x, position.y, position.z)
    for (let { key, position: position2 } of t) (position[key] ??= new Vector3()).copy(position2).applyMatrix4(matrix4)
    if (position.secondary) for (let d of l) d(p)
    let h = weaponLook(position.visualWeapon ?? position.weapon)
    ;((position.handGrips = h.handGrips ? s : null),
      h.poseGrip
        ? (e.knuckles(), c.knuckles())
        : h.twinHands || h.handGrips
          ? (e.place(position, p, matrix4, h.twinHands),
            c.place(position, p, matrix4, h.twinHands),
            position.base.copy(position.rightHand),
            position.tip.copy(position.rightTip))
          : (i(position, p, matrix4), h.offhand && e.place(position, p, matrix4)))
  }
}
function gr(n) {
  let o = {
      value: 0,
    },
    r = {
      value: 1,
    },
    set = new Set()
  n.traverse(({ isMesh, material }) => {
    isMesh && !material.transparent && set.add(material)
  })
  for (let t of set) {
    let onBeforeCompile = t.onBeforeCompile,
      c = t.customProgramCacheKey()
    ;((t.customProgramCacheKey = () => c + '.fighter'),
      (t.onBeforeCompile = (material, s) => {
        ;(onBeforeCompile.call(t, material, s),
          (material.uniforms.hitFlash = o),
          (material.uniforms.bodyOpacity = r),
          (material.fragmentShader =
            `uniform float hitFlash;
uniform float bodyOpacity;
` +
            material.fragmentShader.replace('#include <alphatest_fragment>', vn('bodyOpacity')).replace(
              '#include <opaque_fragment>',
              _n('hitFlash') +
                `
#include <opaque_fragment>`,
            )))
      }))
  }
  return {
    flash: o,
    opacity: r,
  }
}
function wr(n, o) {
  let group = new Group()
  ;((group.name = 'fighter-body'), group.add(n.root))
  let { flash, opacity } = gr(n.root),
    e = {
      speed: 0,
      velocityX: 0,
      velocityZ: 0,
      verticalSpeed: 0,
      height: 0,
      reset: !0,
      positions: null,
    }
  return {
    bind(c, i, s, l) {
      let f = qn(i.geometry)
      if (f < 0) throw new Error('Missing fighter props')
      let u = ro(n.root, s)
      e.positions = u.positions
      let p = co(u.positions, s, l)
      ;(i.geometry.setDrawRange(f, 1 / 0), c.add(group))
      let h = null
      return {
        joints: u.positions,
        pose(position, m, g) {
          let angle = position.displayYaw ?? position.yaw,
            y = h === position && m > 0,
            x = y ? angleDelta(group.rotation.y, angle) : 0,
            b = y ? (position.x - group.position.x) / m : 0,
            M = y ? (position.z - group.position.z) / m : 0
          if (((e.speed = Math.min(14, Math.hypot(b, M))), o || n.usesVelocity)) {
            let cosine = Math.cos(angle),
              sine = Math.sin(angle)
            ;((e.velocityX = b * cosine - M * sine), (e.velocityZ = b * sine + M * cosine))
          }
          ;((e.verticalSpeed = y ? (position.y - group.position.y) / m : 0),
            (e.height = position.y),
            (e.reset = !y),
            u.update(position, g),
            n.updateDetails(m, x, e),
            o?.update(m, x, e),
            p(position, g),
            group.position.set(position.x, position.y, position.z),
            (group.rotation.y = angle),
            (flash.value = position.flash ?? 0),
            (opacity.value = position.opacity ?? 1),
            (group.visible = opacity.value > 0),
            (h = position))
        },
        rest() {
          ;((group.visible = !1), (h = null))
        },
        release() {
          group.removeFromParent()
        },
      }
    },
    dispose() {
      ;(group.removeFromParent(), o?.dispose(), n.dispose())
    },
  }
}
async function lo(n, o, r, a, t) {
  let e = await ye(n, de(o, a, n.textureAliases, t))
  try {
    return (t?.throwIfAborted(), wr(e, r?.(e.root)))
  } catch (c) {
    throw (e.dispose(), c)
  }
}
function fo(n) {
  let { skeleton } = n,
    map = new Map(skeleton.bones.map((bone, index) => [bone.name, index])),
    a = [],
    t = [],
    e = [],
    c = [],
    i = [],
    color = new Color(),
    vector3 = new Vector3(),
    f = n.bindMatrix.clone().invert()
  function u(m) {
    if (!map.has(m)) throw new Error('Missing costume joint ' + m)
    return map.get(m)
  }
  function p(m) {
    return new Vector3().setFromMatrixPosition(skeleton.boneInverses[u(m)].clone().invert())
  }
  function h(m, g, w) {
    let y = a.length / 3
    for (let index = 0; index <= g; index++)
      for (let index2 = 0; index2 <= m; index2++) {
        let [M, v, k, z, P = z, C = 0] = w(index2 / m, index / g, index2, index)
        if (
          (vector3.copy(M).applyMatrix4(f),
          a.push(vector3.x, vector3.y, vector3.z),
          color.setHex(v).multiplyScalar(k),
          t.push(color.r, color.g, color.b),
          c.push(u(z), u(P), 0, 0),
          i.push(1 - C, C, 0, 0),
          !index2 || !index)
        )
          continue
        let A = y + index * (m + 1) + index2,
          S = A - m - 1
        e.push(S - 1, S, A - 1, A - 1, S, A)
      }
  }
  function d(m) {
    let bufferGeometry = new BufferGeometry()
    ;(bufferGeometry.setAttribute('position', new Z(a, 3)),
      bufferGeometry.setAttribute('color', new Z(t, 3)),
      bufferGeometry.setAttribute('skinIndex', new dn(c, 4)),
      bufferGeometry.setAttribute('skinWeight', new Z(i, 4)),
      bufferGeometry.setIndex(e),
      bufferGeometry.computeVertexNormals())
    let meshStandardMaterial = new MeshStandardMaterial({
        vertexColors: !0,
        metalness: 0.29,
        roughness: 0.38,
        side: ut,
      }),
      skinnedMesh = new SkinnedMesh(bufferGeometry, meshStandardMaterial)
    return (
      (skinnedMesh.name = m),
      (skinnedMesh.castShadow = skinnedMesh.receiveShadow = !0),
      (skinnedMesh.frustumCulled = !1),
      skinnedMesh.bind(skeleton, n.bindMatrix),
      n.add(skinnedMesh),
      {
        dispose() {
          ;(skinnedMesh.removeFromParent(), bufferGeometry.dispose(), meshStandardMaterial.dispose())
        },
      }
    )
  }
  return {
    surface: h,
    point: p,
    mount: d,
  }
}
var { abs, sin, cos, PI: Xe } = Math,
  Tt = 2 * Xe,
  Et = 16759896,
  Ge = 16772269,
  Pt = 11164188,
  mo = 4206906,
  Ht = 1576730,
  uo = (n) => Math.sign(n) * Math.pow(abs(n), 0.72)
function Qe(n, from, r) {
  let a = from.clone().sub(n).normalize(),
    t = new Vector3().crossVectors(r, a).normalize(),
    e = new Vector3().crossVectors(a, t)
  return (to2, i, s) => n.clone().lerp(from, to2).addScaledVector(t, i).addScaledVector(e, s)
}
function po({ surface, point }, r, a, t, e) {
  let c = r + '_01_' + a,
    i = r + '_02_' + a,
    s = r === 'thumb',
    l = Qe(point(c), point(i), t),
    f = s ? 0.022 : 0.018,
    u = [
      [-0.19, 0.7, Pt],
      [-0.08, 1.08, Et],
      [0.14, 1.15, Ge],
      [0.24, 1.06, mo],
      [0.83, 0.95, Ht],
      [0.95, 0.87, Et],
      [1.05, 0.7, Pt],
    ]
  surface(8, u.length - 1, (d, m, g, w) => {
    let [y, x, b] = u[w],
      M = d * Tt,
      v = abs(cos(M)) ** 6
    return [l(y, e + f * 0.87 * x * sin(M), f * x * cos(M) * (1.12 + v * 0.21)), b, 0.58 + 0.84 * v, c]
  })
  let p = r + '_03_' + a,
    h = Qe(point(i), point(p), t)
  surface(7, 3, (d, m, g, w) => {
    let y = f * (w === 3 ? 0.68 : 0.86)
    return [h(m * 1.17, y * sin(d * Tt), y * cos(d * Tt)), w === 2 ? Pt : Ht, 1, i]
  })
}
function yr({ surface }, o, r) {
  let a = [
    [-0.15, 0.045, 0.042, Pt],
    [-0.06, 0.058, 0.05, Et],
    [0.035, 0.061, 0.051, Ge],
    [0.13, 0.057, 0.046, Ht],
    [0.5, 0.066, 0.047, mo],
    [0.82, 0.069, 0.045, Ht],
    [0.9, 0.071, 0.044, Et],
    [0.97, 0.067, 0.042, Pt],
    [1.06, 0.059, 0.026, Ht],
  ]
  surface(16, a.length - 1, (t, e, c, i) => {
    let [s, l, f, u] = a[i],
      p = t * Tt
    return [r(s, l * uo(sin(p)), f * uo(cos(p)) + 0.004), u, c % 2 ? 0.68 : 1.28, o]
  })
  for (let t of [-1, 1])
    surface(2, 8, (e, c) => {
      let i = e === 0.5,
        s = t * (0.035 * sin(c * Xe) + (0.013 + (e - 0.5) * 0.018) * c)
      return [r(0.12 + 0.8 * c, s, 0.055 - 0.007 * c + (i ? 0.009 : 0)), i ? Ge : Pt, i ? 1.48 : 0.82, o]
    })
  surface(6, 2, (t, e) => {
    let c = e === 0.5 ? 0.016 : 0.001
    return [
      r(0.22 + e * 0.57, c * sin(t * Tt), 0.06 + c * cos(t * Tt)),
      e === 0.5 ? 16738308 : Et,
      2 + cos(t * Tt) * 1.6,
      o,
    ]
  })
}
function ho({ point, surface }, r) {
  let a = 'hand_' + r,
    t = point(a),
    e = point('middle_01_' + r).lerp(point('ring_01_' + r), 0.5),
    c = point('index_01_' + r).sub(point('pinky_01_' + r)),
    i = new Vector3().crossVectors(e.clone().sub(t), c).normalize()
  i.dot(point('thumb_01_' + r).sub(t)) > 0 && i.negate()
  let s = Qe(t, e, i)
  yr(
    {
      surface,
    },
    a,
    s,
  )
  let l = ['index', 'middle', 'ring', 'pinky']
  for (let [f, u] of l.entries()) {
    let p = (f - 1.5) * 0.009 * (r === 'l' ? 1 : -1)
    po(
      {
        surface,
        point,
      },
      u,
      r,
      i,
      p,
    )
    let h = (f - 1.5) * 0.031
    surface(2, 4, (d, m) => {
      let g = d === 0.5
      return [
        s(
          0.46 + 0.66 * m,
          h * (0.57 + 0.43 * m) + (d - 0.5) * 0.024 * sin(m * Xe),
          0.05 + (g ? 0.013 : 0) - 0.011 * abs(h / 0.048) - 0.024 * m ** 5,
        ),
        g ? Et : Pt,
        g ? 1.55 : 0.66,
        a,
      ]
    })
  }
  po(
    {
      surface,
      point,
    },
    'thumb',
    r,
    i,
    0,
  )
}
function go(n) {
  ;(ho(n, 'l'), ho(n, 'r'))
}
var { cos: cos2, sin: sin2, PI: bt, abs: abs2 } = Math,
  Xt = bt * 2,
  Yt = 16758335,
  br = 16769953
function Me(n) {
  return n < 1.26
    ? ['spine_02', 'spine_04', R.smoothstep(n, 1.05, 1.26)]
    : ['spine_04', 'spine_05', R.smoothstep(n, 1.26, 1.41)]
}
function Mr({ surface }, o) {
  ;(surface(18, 24, (t, e, c) => {
    let i = 2 * t - 1,
      s = o ? 0.52 : 0.24,
      l = (e - 0.5) * (o ? 0.32 : 0.403) + i * 0.065,
      f = 1.55 - s * (1 - e) - i * 0.047 * e + 0.014 * sin2(bt * t),
      u = sin2(bt * (8 * t + 1.35 * e)) * 0.009 + 0.005 * cos2(bt * (3 * t - 1.9 * e)),
      p =
        (o ? 0.187 : 0.182) +
        0.033 * (1 - e) -
        0.103 * (l / 0.24) ** 2 -
        0.095 * (1 - e) ** 8 +
        u -
        0.14 * e ** 9,
      h = c === 1 || c === 17 || c === 4
    return [
      new Vector3(l, f, p),
      h ? Yt : o ? 16476429 : 2112907,
      h ? 1.32 : 0.71 + 29 * u + 0.24 * sin2(e * 12),
      ...Me(f),
    ]
  }),
    o &&
      surface(40, 14, (t, e, c, i) => {
        let s = Xt * t,
          l = 0.12 * sin2(s * 2 + 4.2 * e),
          f = cos2((e + l) * 5 * bt + 0.8 * sin2(s * 2)),
          u = 0.174 + 0.013 * (1 - e) + 0.008 * f
        return [
          new Vector3(
            u * sin2(s),
            1.032 + e * 0.102 + 0.034 * sin2(s) - 0.014 * cos2(2 * s + 4 * e),
            0.026 + (u + 0.004) * cos2(s),
          ),
          i === 1 || i === 13 ? Yt : 16476429,
          0.82 + 0.34 * f,
          'spine_02',
        ]
      }))
}
function vr({ surface }) {
  for (let index = -9; index <= 9; index++) {
    let r = index * 0.181,
      vector3 = new Vector3(0.176 * sin2(r), 1.541 - 0.168 * cos2(r), 0.005 + 0.225 * cos2(r)),
      t = index === 0 ? 0.033 : 0.0245
    surface(8, 6, (e, c) => {
      let i = t * sin2(bt * c),
        s = vector3.clone().add(new Vector3(i * sin2(Xt * e), t * cos2(bt * c), i * cos2(Xt * e))),
        l = index === 0 ? Yt : abs2(index) % 4 === 0 ? 8797971 : 2692380
      return [s, l, 0.42 + 0.95 * (1 - c), ...Me(vector3.y)]
    })
  }
}
function _r({ surface }, o) {
  let r = o ? 1.343 : 1.419,
    a = o ? 0.009 : 0.083,
    t = o ? 16735498 : 3312639
  for (let [e, c, i] of [
    [0.045, 0.204, Yt],
    [0.036, 0.212, 2365994],
    [0.025, 0.222, t],
  ])
    surface(8, 2, (s, l, f) => {
      let u = e * (l === 0.5 ? 1 : 0.13)
      return [
        new Vector3(a + u * sin2(Xt * s), r + u * 1.48 * cos2(Xt * s), c + (o ? 0.024 : 0) + 0.018 * (2 * l - 1)),
        i,
        (f % 2 ? 1.38 : 0.62) * (i === t ? 2.6 : 1),
        ...Me(r),
      ]
    })
  for (let e of [-1, 1])
    for (let index = 0; index < 3; index++)
      surface(2, 7, (i, s) => {
        let l = s * (0.064 + 0.024 * index)
        return [
          new Vector3(
            a + e * (0.012 + l),
            r + 0.078 * s * s - 0.02 * index + (i - 0.5) * 0.021 * sin2(s * bt),
            (o ? 0.238 : 0.214) + (i === 0.5 ? 0.005 : 0) - l * 0.32,
          ),
          i === 0.5 ? br : Yt,
          i === 0.5 ? 1.54 : 0.5,
          ...Me(r),
        ]
      })
}
function wo(n, o) {
  let r = o === 'fists'
  if (!r && o !== 'greatsword') return
  let a = n.getObjectsByProperty('isSkinnedMesh', !0).find((e) => e.material.userData.kind === 'outfit'),
    t = fo(a)
  return (Mr(t, r), r && (go(t), vr(t)), _r(t, r), t.mount(o + '-regalia'))
}
var kr = {
  nodachi: {
    wrist: 0.055,
    forearm: 0.081,
    shoulder: 0.117,
    layers: 3,
    flare: 0.052,
    side: 'r',
  },
  'sword-shield': {
    wrist: 0.048,
    forearm: 0.068,
    shoulder: 0.108,
    layers: 3,
    flare: 0.068,
  },
  bow: {
    wrist: 0.044,
    forearm: 0.061,
    shoulder: 0.086,
    layers: 2,
    flare: 0.045,
    side: 'l',
  },
  'dual-swords': {
    wrist: 0.042,
    forearm: 0.052,
    shoulder: 0.092,
    layers: 2,
    flare: 0.049,
  },
  gunner: {
    wrist: 0.04,
    forearm: 0.055,
    shoulder: 0.075,
    layers: 3,
    flare: 0.048,
  },
  'gun-sword': {
    wrist: 0.047,
    forearm: 0.07,
    shoulder: 0.109,
    layers: 3,
    flare: 0.077,
    side: 'r',
  },
  fists: {
    wrist: 0.062,
    forearm: 0.095,
    shoulder: 0.081,
    layers: 1,
    flare: 0.032,
  },
  scythe: {
    wrist: 0.044,
    forearm: 0.062,
    shoulder: 0.092,
    layers: 3,
    flare: 0.089,
  },
  staff: {
    wrist: 0.041,
    forearm: 0.052,
    shoulder: 0.076,
    layers: 2,
    flare: 0.039,
  },
  greatsword: {
    wrist: 0.057,
    forearm: 0.081,
    shoulder: 0.124,
    layers: 3,
    flare: 0.066,
  },
  spear: {
    wrist: 0.044,
    forearm: 0.061,
    shoulder: 0.094,
    layers: 2,
    flare: 0.054,
  },
  hammer: {
    wrist: 0.06,
    forearm: 0.088,
    shoulder: 0.133,
    layers: 3,
    flare: 0.051,
  },
}
function zr(n) {
  return {
    trim: new Color(n.trim).multiplyScalar(1.35),
    enamel: new Color(n.metal),
    accent: new Color(n.glow).multiplyScalar(1.85),
    shaded: new Color(n.metal).multiplyScalar(0.22),
  }
}
function yo(n, o, r) {
  let worldPosition = n.getWorldPosition(new Vector3()),
    t = o.getWorldPosition(new Vector3()).sub(worldPosition),
    e = t.length()
  t.normalize()
  let c = new Vector3().crossVectors(t, new Vector3(r, 0, 0)).normalize(),
    i = new Vector3().crossVectors(c, t),
    s = [],
    l = [],
    f = [],
    vector3 = new Vector3()
  function p(d, m, g, w = 0) {
    let y = s.length / 3
    for (let index = 0; index <= m; index++) {
      let b = (2 * index) / m - 1,
        M = 1 - Math.abs(b)
      for (let [v, k, z, P, C, A = 0, S = 1] of g) {
        let angle = w + A + b * d * S,
          F = k + P * M ** 4
        ;(vector3.copy(worldPosition).addScaledVector(t, v * e + M * z),
          vector3.addScaledVector(i, Math.cos(angle) * F).addScaledVector(c, Math.sin(angle) * F),
          s.push(vector3.x, vector3.y, vector3.z),
          l.push(C.r, C.g, C.b))
      }
      if (index)
        for (let index2 = 1; index2 < g.length; index2++) {
          let k = y + (index - 1) * g.length + index2,
            z = k + g.length
          f.push(k - 1, z - 1, z, k - 1, z, k)
        }
    }
  }
  function h(d) {
    let bufferGeometry = new BufferGeometry()
    ;(bufferGeometry.setAttribute('position', new Z(s, 3)),
      bufferGeometry.setAttribute('color', new Z(l, 3)),
      bufferGeometry.setIndex(f),
      bufferGeometry.applyMatrix4(n.matrixWorld.clone().invert()),
      bufferGeometry.computeVertexNormals())
    let mesh = new Mesh(bufferGeometry, d)
    return ((mesh.name = 'inlay-' + n.name), (mesh.castShadow = mesh.receiveShadow = !0), n.add(mesh), mesh)
  }
  return {
    panel: p,
    mesh: h,
  }
}
function Sr(n, { wrist, forearm }, { trim, enamel, accent, shaded }) {
  ;(n.panel(Math.PI, 18, [
    [0.17, forearm, -0.024, 0.01, trim],
    [0.21, forearm, -0.024, 0.01, trim],
    [0.24, forearm * 0.98, -0.024, 0.009, shaded],
    [0.59, wrist * 1.33, -0.035, 0.008, enamel],
    [0.61, wrist * 1.35, -0.035, 0.008, trim],
    [0.64, wrist * 1.33, -0.035, 0.008, shaded],
    [0.86, wrist, 0, 0.004, enamel],
    [0.89, wrist * 1.03, 0, 0.004, trim],
    [0.93, wrist, 0, 0.004, trim],
  ]),
    n.panel(0.24, 4, [
      [0.42, forearm + 0.005, -0.046, 0.019, trim],
      [0.42, forearm + 0.005, -0.02, 0.025, accent],
      [0.42, forearm + 0.005, 0.032, 0.015, trim],
    ]))
}
function Ar(n, { shoulder, layers, flare }, { trim, enamel, shaded }) {
  for (let index = 0; index < layers; index++) {
    let s = shoulder * (1 - 0.072 * index),
      l = index * 0.16,
      f = flare * (1 - 0.22 * index)
    n.panel(1.68 - 0.15 * index, 14, [
      [l - 0.12, s * 0.79, -f, f * 0.78, trim],
      [l - 0.095, s * 0.87, -f, f * 0.83, trim],
      [l - 0.03, s * 0.97, -f, f * 0.68, enamel],
      [l + 0.14, s, -f * 0.37, f * 0.42, shaded],
      [l + 0.18, s * 1.03, -f * 0.32, f * 0.42, trim],
      [l + 0.2, s * 1.03, -f * 0.32, f * 0.42, trim],
      [l + 0.22, s * 0.94, -f * 0.31, f * 0.27, shaded],
    ])
  }
}
function Fr(n, o, { trim, enamel, accent, shaded }) {
  let color = new Color(11756832),
    i = new Color(16771514).multiplyScalar(1.38),
    color2 = new Color(o ? 3547180 : 7636396),
    l = o ? 0.094 : 0.097,
    f = o ? 0.063 : 0.056
  n.panel(Math.PI, 24, [
    [0.1, l * 0.93, -0.018, 0.003, shaded],
    [0.13, l, -0.026, 0.006, color],
    [0.16, l, -0.022, 0.008, i],
    [0.2, l * 0.96, -0.024, 0.006, enamel],
    [0.42, l * 0.87, -0.014, 0.004, shaded],
    [0.66, f * 1.11, 0.025, 0.004, color2],
    [0.72, f * 1.08, 0.025, 0.005, shaded],
    [0.77, f * 1.1, 0.017, 0.006, trim],
    [0.79, f * 1.14, 0.014, 0.007, color],
    [0.83, f * 1.14, 0.012, 0.007, i],
    [0.86, f * 1.05, 0.009, 0.003, shaded],
    [0.94, f * 1.02, 0, 0, enamel],
    [0.97, f * 1.07, 0, 0, trim],
    [1.01, f, 0, 0, color],
  ])
  for (let index = 0; index < 6; index++) {
    let p = (index * Math.PI) / 3
    ;(n.panel(
      0.49,
      6,
      [
        [0.195, l * 0.973, -0.035, 0.01, color],
        [0.222, l * 0.965, -0.034, 0.012, i],
        [0.245, l * 0.95, -0.033, 0.01, color2],
        [0.46, l * 0.85, 0.016, 0.014, enamel],
        [0.525, l * 0.82, 0.03, 0.012, shaded],
        [0.545, l * 0.82, 0.037, 0.012, color],
        [0.57, l * 0.8, 0.038, 0.012, trim],
        [0.595, l * 0.77, 0.034, 0.01, color],
      ],
      p,
    ),
      n.panel(
        0.13,
        2,
        [
          [0.18, l * 1.09, 0.002, 0.005, color, 0, 0.05],
          [0.33, l * 1.06, 0.001, 0.009, i],
          [0.41, l * 1.01, 0.004, 0.007, accent, 0, 0.64],
          [0.59, l * 0.95, 0.023, 0.003, trim, 0, 0.05],
        ],
        p,
      ))
    for (let h of [-1, 1])
      n.panel(
        0.062,
        2,
        [
          [0.29, l * 1.06, 0, 0.002, trim, h * 0.09, 0.02],
          [0.34, l * 1.02, 0, 0.003, i, h * 0.26],
          [0.44, l * 0.952, 0, 0.003, color, h * 0.34, 0.76],
          [0.52, l * 0.916, 0, 0.004, trim, h * 0.21, 0.64],
          [0.64, l * 0.917, 0, 0.002, i, h * 0.05, 0.02],
        ],
        p,
      )
  }
}
function Cr(n, { trim, enamel, accent, shaded }) {
  let color = new Color(12043229)
  for (let index = 0; index < 3; index++) {
    let i = index * 0.19,
      s = 0.146 - 0.013 * index,
      l = 0.089 - 0.016 * index
    n.panel(1.85 - 0.13 * index, 20, [
      [i - 0.13, s * 0.55, -l, 0.042, shaded],
      [i - 0.07, s * 0.72, -l, 0.056, trim],
      [i, s * 0.92, -l, 0.051, color],
      [i + 0.09, s, -l * 0.57, 0.038, enamel],
      [i + 0.18, s * 0.96, 0.017, 0.024, shaded],
      [i + 0.192, s * 0.97, 0.023, 0.025, trim],
      [i + 0.216, s * 0.98, 0.028, 0.021, color],
      [i + 0.25, s * 0.9, 0.03, 0.015, shaded],
    ])
    for (let f of [-1, 1])
      n.panel(
        0.43,
        6,
        [
          [i, s * 0.94, -l * 0.8, 0.031, trim],
          [i + 0.06, s * 1.01, -l * 0.55, 0.031, color],
          [i + 0.115, s * 1.01, -l * 0.21, 0.024, enamel],
          [i + 0.18, s * 0.985, 0.015, 0.016, trim],
        ],
        f * 0.73,
      )
  }
  n.panel(0.19, 2, [
    [-0.03, 0.126, -0.087, 0.04, trim],
    [0.12, 0.168, -0.05, 0.039, accent],
    [0.22, 0.16, 0.01, 0.019, trim],
  ])
}
function Tr(n, { trim, enamel, shaded }) {
  let color = new Color(10376218),
    color2 = new Color(16767626)
  n.panel(Math.PI, 24, [
    [0.24, 0.091, 0, 0.012, shaded],
    [0.28, 0.098, -0.012, 0.016, trim],
    [0.31, 0.1, -0.009, 0.012, color],
    [0.34, 0.099, -0.009, 0.01, shaded],
    [0.51, 0.096, -0.004, 0.009, enamel],
    [0.59, 0.093, 0, 0.007, shaded],
    [0.61, 0.095, 0, 0.009, color2],
    [0.65, 0.094, 0, 0.01, color],
    [0.68, 0.088, 0, 0.01, shaded],
  ])
  for (let index = 0; index < 6; index++) {
    let i = (index * Math.PI) / 3
    for (let s of [-1, 1])
      n.panel(
        0.076,
        2,
        [
          [0.29, 0.104, -0.012, 0.004, color, 0, 0.01],
          [0.36, 0.104, -0.012, 0.005, trim, s * 0.31],
          [0.44, 0.104, -0.004, 0.006, color2, s * 0.37, 0.85],
          [0.51, 0.101, -0.002, 0.004, color, s * 0.26, 0.97],
          [0.59, 0.098, 0.006, 0.004, trim, 0, 0.01],
        ],
        i,
      )
    n.panel(
      0.16,
      2,
      [
        [0.34, 0.109, 0, 0.002, color, 0, 0.01],
        [0.43, 0.108, 0, 0.007, trim],
        [0.55, 0.103, 0, 0.003, color, 0, 0.01],
      ],
      i,
    )
  }
}
function xo(n, o, r) {
  let a = kr[o],
    t = zr(r),
    meshStandardMaterial = new MeshStandardMaterial({
      vertexColors: !0,
      metalness: 0.47,
      roughness: 0.32,
      side: ut,
    }),
    c = []
  n.updateWorldMatrix(!0, !0)
  for (let i of ['l', 'r']) {
    let s = (p) => n.getObjectByName(p + '_' + i),
      l = i === 'l' ? 1 : -1,
      f = yo(s('lowerarm'), s('hand'), l)
    if (
      (o === 'fists' || o === 'greatsword' ? Fr(f, o === 'fists', t) : Sr(f, a, t),
      c.push(f.mesh(meshStandardMaterial)),
      a.side && i !== a.side)
    )
      continue
    let u = yo(s('upperarm'), s('lowerarm'), l)
    ;(o === 'fists' ? Tr(u, t) : o === 'greatsword' ? Cr(u, t) : Ar(u, a, t), c.push(u.mesh(meshStandardMaterial)))
  }
  return {
    dispose() {
      for (let i of c) (i.removeFromParent(), i.geometry.dispose())
      meshStandardMaterial.dispose()
    },
  }
}
var Pr = `
  varying vec3 vRest;
  uniform vec3 enamel;
  uniform vec3 textile;
  uniform vec3 filigree;
  uniform vec3 crystal;
  uniform float mail;
`,
  Ir = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t,vec3(.22,.68,.10)));
  float aged = smoothstep(.04,.76,luma);
  float plate = max(smoothstep(.17,.66,metalnessFactor),smoothstep(.41,.68,luma));
  float bronze = smoothstep(.20,.55,(t.r-t.b)/max(.04,t.r))*smoothstep(.42,.78,luma);
  vec3 p = vec3(abs(vRest.x),vRest.y,vRest.z);
  float seam = p.y+p.x*.5+p.z*.22;
  vec2 q = vec2((p.x+.23*p.z)*21.,seam*13.);
  vec2 d = abs(fract(q)-.5);
  float distanceToThread = abs(d.x+d.y-.49);
  float threadWidth = clamp(fwidth(q.x)+fwidth(q.y),.012,1.);
  float thread = (1.-smoothstep(.015,.035+threadWidth*.38,distanceToThread))*(1.-smoothstep(.15,.58,threadWidth));
  float knot = (1.-smoothstep(.01,.045+threadWidth*.32,dot(d,d)))*(1.-smoothstep(.12,.5,threadWidth));
  float edging = smoothstep(.937,.99,cos(seam*82.))*(1.-smoothstep(.1,.48,threadWidth));
  float inlay = max(bronze,thread*.38+edging*.42)*plate;
  vec3 silk = textile*(.22+1.02*aged+thread*.31)+vec3(.003,.003,.01);
  vec3 ceramic = enamel*(.22+1.22*aged)+.006;
  vec3 lacquer = mix(silk,ceramic,plate);
  vec3 mesh = vec3(.012,.014,.025)+textile*(.031+.08*aged)+filigree*thread*.052;
  diffuseColor.rgb = mix(mix(lacquer,filigree*(.28+.81*aged),inlay),mesh,mail);
  metalnessFactor = mix(.1+.36*plate+.24*inlay,.31,mail);
  roughnessFactor = mix(clamp(roughnessFactor*.77+.08-.17*inlay,.24,.73),.63,mail);
  totalEmissiveRadiance += (filigree*inlay*.15+crystal*knot*.105+enamel*plate*.055)*(1.-mail);
`,
  midnight = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t, vec3(.22, .68, .10)));
  float raised = smoothstep(.15, .72, luma);
  float etched = smoothstep(.15,.64,(t.r-t.b)/max(.04,t.r))*smoothstep(.31,.77,luma);
  float plate = max(smoothstep(.22,.7,metalnessFactor), smoothstep(.42,.74,luma));
  vec3 clothBase = textile*(.125+raised*.64);
  vec3 steel = enamel*(.085+1.2*raised) + t*.1;
  float gold = etched*(.45+.55*plate);
  vec3 surface = mix(mix(clothBase, steel, plate),filigree*(.17+.88*raised),gold);
  diffuseColor.rgb = mix(surface, vec3(.007,.009,.019)+textile*raised*.07, mail);
  metalnessFactor = mix(.1 + .42*plate + .18*gold,.22,mail);
  roughnessFactor = mix(clamp(.65-.27*plate-.11*gold,.25,.7),.65,mail);
  totalEmissiveRadiance += (filigree*gold*.085+steel*.05)*(1.-mail);
`,
  saffron = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t, vec3(.22, .68, .10)));
  float raised = smoothstep(.13,.72,luma);
  float gold = smoothstep(.30,.67,(t.r-t.b)/max(.05,t.r))*smoothstep(.46,.81,luma);
  float hem = smoothstep(.84,1.05,vRest.y)*(1.-smoothstep(1.06,1.23,vRest.y));
  float sash = max(hem*.65, smoothstep(.116,.184,vRest.z)*smoothstep(.22,.46,vRest.y));
  float boot = 1.-smoothstep(.36,.52,vRest.y);
  float piping = smoothstep(.95,.99,cos(vRest.y*174.))*smoothstep(.05,.085,vRest.y);
  vec3 leather = enamel*(.15+raised*.7)+vec3(.004,.004,.009);
  vec3 silk = mix(leather,textile*(.32+raised*.6),sash);
  silk = mix(silk, leather*.74 + textile*.18 + filigree*piping*.44, boot);
  diffuseColor.rgb = mix(mix(silk,filigree*(.18+.89*raised),gold),leather*.64,mail);
  metalnessFactor = .06+.48*gold;
  roughnessFactor = .68-.37*gold;
  totalEmissiveRadiance += filigree*gold*.075;
`,
  astral = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t, vec3(.22,.68,.10)));
  float raised = smoothstep(.12,.68,luma);
  float skirt = 1.-smoothstep(.80,1.08,vRest.y);
  float pearls = smoothstep(.46,.75,luma);
  float gilding = smoothstep(.08,.43,(t.r-t.b)/max(.08,t.r))*smoothstep(.31,.58,luma);
  float front = smoothstep(.05,.13,vRest.z);
  float hem = 1.-smoothstep(.18,.72,vRest.y);
  vec3 violet = mix(vec3(.041,.01,.135), textile, .42+raised*.5);
  vec3 lace = mix(violet, enamel, (.45+raised*.4)*(1.-skirt*.85));
  vec3 silk = mix(lace, vec3(.052,.018,.159), hem*.85);
  silk = mix(silk, enamel, front*skirt*.48);
  vec3 woven = silk*(.21+1.25*raised);
  float arc = atan(vRest.x,-vRest.z+.00001);
  vec2 chart = vec2(arc*3.1831 + vRest.y*.75, vRest.y*9.);
  float thread = min(.4, fwidth(chart.x)+fwidth(chart.y));
  chart.x += .5*mod(floor(chart.y),2.);
  vec2 star = abs(fract(chart)-.5);
  float stitch = star.x*.98+star.y*.54+5.*star.x*star.y;
  float spread = smoothstep(.14,.21,length(vRest.xz));
  float glint = (1.-smoothstep(.028,.078+thread*.14,stitch))*skirt*spread*(1.-smoothstep(.12,.4,thread));
  float rim = 1.-abs(dot(normal, normalize(vViewPosition)));
  vec3 pearl = mix(enamel,filigree,gilding);
  diffuseColor.rgb = mix(woven,pearl*(.4+.7*raised),pearls) + filigree*glint*.64;
  metalnessFactor = .06 + .34*pearls + .18*gilding;
  roughnessFactor = .57-.28*pearls;
  totalEmissiveRadiance += (crystal*.11*rim*rim+filigree*glint*.37+silk*.06)*(1.-mail);
`,
  jr = {
    saffron,
    midnight,
    astral,
  }
function Br(n, o, r) {
  let onBeforeCompile = n.onBeforeCompile,
    t = n.customProgramCacheKey() + '.livery.' + (o.finish ?? 'brocade')
  ;((n.customProgramCacheKey = () => t),
    (n.onBeforeCompile = (material, c) => {
      ;(onBeforeCompile.call(n, material, c),
        (material.uniforms.enamel = {
          value: new Color(o.metal),
        }),
        (material.uniforms.textile = {
          value: new Color(o.cloth),
        }),
        (material.uniforms.filigree = {
          value: new Color(o.trim),
        }),
        (material.uniforms.crystal = {
          value: new Color(o.glow),
        }),
        (material.uniforms.mail = {
          value: Number(r),
        }),
        (material.vertexShader =
          `varying vec3 vRest;
` +
          material.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
vRest = position;`,
          )))
      let i = jr[o.finish] ?? Ir
      material.fragmentShader =
        Pr +
        material.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `{
` +
            i +
            `
}`,
        )
    }))
}
function bo(n, o) {
  let set = new Set()
  n.traverse(({ isMesh, material }) => {
    if (!isMesh || set.has(material)) return
    set.add(material)
    let { kind } = material.userData,
      c = kind === 'mail' || material.name.endsWith('-body')
    ;(kind === 'outfit' || c) && Br(material, o, c)
  })
}
var Q = (n, o, r) => new Vector3(n, o, r),
  basis = new Matrix4().makeBasis(Q(0, 0, -1), Q(1, 0, 0), Q(0, -1, 0)),
  G = 16760922,
  Ye = 16774632,
  ve = 14675967,
  ht = [-1, 1],
  { abs: abs3, cos: cos3, sin: sin3, PI: N } = Math
function Nr() {
  let n = [],
    o = [],
    r = [],
    color = new Color()
  function t(s, l, f, u, p = () => 1) {
    let h = n.length / 3
    for (let index = 0; index <= l; index++)
      for (let index2 = 0; index2 <= s; index2++) {
        let g = index2 / s,
          w = index / l,
          position = f(g, w)
        if ((color.setHex(u).multiplyScalar(p(g, w)), n.push(position.x, position.y, position.z), o.push(color.r, color.g, color.b), !index || !index2))
          continue
        let x = h + (index - 1) * (s + 1) + index2 - 1,
          b = x + s + 1
        r.push(x, x + 1, b, b, x + 1, b + 1)
      }
  }
  function e(s, l, f, u, p, h = 5) {
    let quadraticBezierCurve3 = new QuadraticBezierCurve3(Q(...s), Q(...l), Q(...f)),
      m = Q(...u),
      g = quadraticBezierCurve3.getTangent(0.5).cross(m).multiplyScalar(0.28)
    t(
      2,
      h,
      (w, y) => {
        let x = 0.008 + (1 - y) * (0.26 + 3.1 * y),
          b = w === 0.5 ? g : m
        return quadraticBezierCurve3.getPoint(y).addScaledVector(b, x * (w === 0 ? -1 : 1))
      },
      p,
      (w, y) => (w === 0.5 ? 1.55 : 0.55) * (0.6 + y),
    )
  }
  function c(s, l, f, u) {
    let [p, h, d] = s
    t(
      4,
      2,
      (m, g) => {
        let w = g === 0.5 ? l : 0.02
        return Q(p + w * sin3(m * N * 2), h + f * (2 * g - 1), d + w * cos3(m * N * 2))
      },
      u,
      (m, g) => (m === 0 ? 2.8 : 0.42) + g * 0.7,
    )
  }
  function i() {
    let bufferGeometry = new BufferGeometry()
    return (
      bufferGeometry.setAttribute('position', new Z(n, 3)),
      bufferGeometry.setAttribute('color', new Z(o, 3)),
      bufferGeometry.setIndex(r),
      bufferGeometry.computeVertexNormals(),
      bufferGeometry
    )
  }
  return {
    surface: t,
    plume: e,
    jewel: c,
    finish: i,
  }
}
function Er({ surface, jewel }, r, a) {
  let t = r === 'greatsword' || r === 'fists',
    e = r === 'gunner' || r === 'dual-swords',
    c = 9983781,
    hex = new Color(a.cloth).lerp(new Color(2431276), 0.75).getHex()
  function s(f, u, p = 0) {
    let h = abs3(f),
      d = sin3(u * N),
      m = 5.95 + 1.77 * d + 1.44 * u,
      g = 1.36 * f,
      w = (m + p) * sin3(g),
      y = (e ? 6.4 : 5.1) * h ** 1.18,
      x = -9.5 + 22.4 * u + y * (1 - u) ** 2 - 4.2 * h ** 1.65 * u,
      b = 7.35 + 3.15 * d - 0.23 * u,
      M = (0.35 + 0.32 * d) * (1 - h) ** 6
    return Q(w, x, 1.65 + (b + p) * cos3(g) + M)
  }
  surface(
    20,
    12,
    (f, u) => s(2 * f - 1, u),
    Ye,
    (f, u) => (1 - 0.4 * (2 * f - 1) ** 4) * (0.72 + 0.24 * u),
  )
  for (let f of ht) {
    let u = function (h, d, m, g, w, y, x = 6) {
      let quadraticBezierCurve3 = new QuadraticBezierCurve3(Q(...h, 0), Q(...d, 0), Q(...m, 0)),
        M = g >= 0.04
      surface(
        M ? 2 : 1,
        x,
        (v, k) => {
          let { x: z, y: P } = quadraticBezierCurve3.getPoint(k),
            tangent = quadraticBezierCurve3.getTangent(k),
            A = 0.03 + sin3(N * k),
            S = (2 * v - 1) * g * A,
            _ = v === 0.5 ? 0.13 * A : 0
          return s(f * (z - tangent.y * S), P + tangent.x * S * 0.6, y + _)
        },
        w,
        (v) => (v === 0.5 ? 1.4 : v ? 0.87 : 0.38),
      )
    }
    if (
      (surface(20, 1, (h, d) => s(2 * h - 1, f > 0 ? 1 : 0, -2.1 * d), 4401700),
      surface(20, 1, (h, d) => s(2 * h - 1, f > 0 ? 1 - 0.02 * d : 0.016 * d, 0.16), G),
      surface(1, 12, (h, d) => s(f * (1 - 0.04 * h), d, 0.2), G),
      t)
    ) {
      ;(u([0.015, 0.87], [0.25, 0.61], [0.82, 0.94], 0.042, G, 0.34),
        u([0.034, 0.56], [0.26, 0.77], [0.79, 0.82], 0.021, c, 0.2),
        u([0.034, 0.56], [0.16, 0.785], [0.74, 0.82], 0.012, G, 0.34),
        u([0.49, 0.74], [0.37, 0.62], [0.27, 0.59], 0.025, a.trim, 0.29),
        u([0.075, 0.03], [0.2, 0.32], [0.61, 0.55], 0.012, c, 0.22),
        u([0.61, 0.55], [0.81, 0.66], [0.91, 0.87], 0.04, G, 0.24),
        u([0.42, 0.41], [0.67, 0.42], [0.86, 0.32], 0.016, G, 0.18))
      continue
    }
    let p = (h) => 0.27 + 0.69 * h + 0.09 * sin3(2 * N * h)
    ;(surface(
      3,
      9,
      (h, d) => {
        let m = p(d)
        return s(f * (m + (0.98 - m) * h), 0.02 + 0.81 * d, 0.11 + 0.13 * sin3(N * h))
      },
      hex,
      (h, d) => 0.42 + h + d * 0.4,
    ),
      surface(
        2,
        9,
        (h, d) => s(f * (p(d) + 0.043 * h), 0.02 + 0.81 * d, h === 0.5 ? 0.34 : 0.2),
        G,
        (h) => (h === 0.5 ? 1.5 : 0.46),
      ),
      u([0.52, 0.14], [0.83, 0.24], [0.91, 0.59], 0.039, a.trim, 0.3),
      u([0.15, 0.08], [0.23, 0.32], [0.67, 0.51], 0.021, c, 0.19),
      u([0.025, 0.39], [0.19, 0.58], [0.95, 0.74], 0.093, hex, 0.28, 10),
      u([0.025, 0.39], [0.21, 0.66], [0.95, 0.74], 0.042, G, 0.43, 10),
      u([0.09, 0.52], [0.43, 0.86], [0.84, 0.86], 0.034, c, 0.21),
      u([0.24, 0.67], [0.36, 0.81], [0.19, 0.92], 0.024, G, 0.25),
      u([0.46, 0.59], [0.58, 0.47], [0.39, 0.43], 0.023, G, 0.31),
      u([0, 0.46], [0.22, 0.62], [0, 0.84], 0.047, G, 0.34))
  }
  if (t) return
  let l = s(0, 0.618, 0.27)
  ;(jewel(l.toArray(), 1.04, 2.31, c), (l.z += 0.54), jewel(l.toArray(), 0.78, 1.65, a.glow))
}
function Lr({ plume, jewel }, r) {
  for (let a of ht) {
    for (let index = 0; index < 6; index++)
      plume(
        [8 * a, 3 + index, 5],
        [17 * a, 3 + 2 * index, -9],
        [(19 - index) * a, 5 + index * 4, -22 + 2 * index],
        [1.5 * a, -3.3, -0.6],
        index % 3 ? Ye : G,
      )
    ;(plume([6 * a, -1, 8], [12 * a, 9, 6], [14 * a, 21, -2], [1.8 * a, -1, 1.9], G),
      plume([0, 8, 11.3], [7 * a, 13, 12], [12 * a, 9, 2], [0, 1.8, 0], G),
      plume([0, 7, 11.7], [2 * a, 14, 11.5], [7 * a, 17, 7], [1.4 * a, 0, 0.8], G),
      jewel([10 * a, 6, 6], 1.4, 2.9, r.glow))
  }
  ;(jewel([0, 11, 11.5], 2.3, 6.2, G), jewel([0, 11, 13.2], 1.1, 2.5, 16774320))
}
function Or({ surface, plume, jewel }, a) {
  function t(e, c) {
    return Q(c * sin3(e), 7 + c * cos3(e), -12 - 0.28 * c * cos3(e))
  }
  for (let e of [16.5, 17.7]) surface(48, 1, (c, i) => t(2 * N * c, e + 0.52 * i), e < 17 ? G : ve)
  for (let index = 0; index < 16; index++) {
    let c = (index * N) / 8,
      i = (s) => t(c, s).toArray()
    ;(plume(i(14), i(17), i(index % 2 ? 19 : 21), [cos3(c), -sin3(c), 0], ve, 3),
      index % 4 === 0 && jewel(i(18), 0.84, 1.7, a.glow))
  }
  for (let e of ht) {
    for (let index2 = 0; index2 < 6; index2++) {
      let i = (index2 * N) / 3
      plume(
        [11 * e, 5, 3],
        [12 * e, 5 + 3 * sin3(i), 3 + 3 * cos3(i)],
        [14 * e, 5 + 7 * sin3(i), 3 + 7 * cos3(i)],
        [0, cos3(i), -sin3(i)],
        G,
        3,
      )
    }
    ;(jewel([12 * e, 5, 3], 1.8, 2.3, ve),
      jewel([10 * e, -4, 4], 1.4, 2.8, a.glow),
      plume([10 * e, 4, 4], [10 * e, 1, 4], [10 * e, -4, 4], [0.32, 0, 0], G, 3))
  }
  jewel([0, 8, 11.55], 1, 2.5, a.glow)
}
function Dr({ surface, plume, jewel }, a, t) {
  function e(i, s, l = 0) {
    let f = abs3(i),
      u = 1.45 * f,
      p = 0.69 * cos3(i * N * 5 + s * 3) + 0.42 * sin3(i * 22 - 4 * s),
      d = (14.1 + 2 * f ** 3 + l + p + 1.2 * sin3(N * s)) * sin3(1.45 * i) * (1 - s ** 5 * 0.14),
      m = -16 + (29.2 + 6 * sin3(N * s) + l + p) * cos3(u) * (1 - s ** 3) - 4 * f * (1 - s) ** 4,
      g = 16 - 6 * f - (29 - 7 * f) * sin3(1.57 * s) + 1.3 * s * p + l * cos3(N * s)
    return Q(d, m, g)
  }
  ;(surface(
    24,
    12,
    (i, s) => e(2 * i - 1, s),
    a.cloth,
    (i, s) => 0.84 + 0.46 * cos3(10 * N * i + s * 3),
  ),
    surface(24, 1, (i, s) => e(2 * i - 1, 0, -1.8 * s), 1380638))
  for (let i of [0, 0.042]) surface(24, 1, (s, l) => e(2 * s - 1, i + 0.017 * l, 0.24), a.trim)
  let position = e(0, 0.79, 0.45)
  ;(jewel(position.toArray(), 1.9, 3.3, a.trim), jewel([position.x, position.y, position.z - 1.2], 1.2, 2.2, a.glow))
  for (let i of ht) {
    for (let s of [0.75, 0.8])
      surface(
        12,
        1,
        (l, f) => {
          let u = t ? 1 - (1 - l) ** 2 : l ** 1.8
          return e(i * l * 0.67, s - 0.19 * u + 0.012 * f, 0.62)
        },
        a.trim,
      )
    if (t) {
      for (let index = 0; index < 2; index++)
        surface(
          2,
          14,
          (l, f) => {
            let u = f * 14 + N * index
            return Q(i * (8.3 + 0.72 * cos3(u) + l * 1.7), 4 - 21 * f, 7 + 0.75 * sin3(u) + 2 * f)
          },
          ve,
          (l) => 0.95 - 0.8 * l,
        )
      jewel([9.2 * i, -16, 9], 1.6, 1.8, G)
    } else
      for (let index2 = 1; index2 <= 4; index2++) {
        let l = (i * index2) / 7,
          f = e(l, 0.148),
          { x: u, y: p, z: h } = f
        ;(plume(
          e(l, 0.155, -1.2).toArray(),
          [u, p + 3, h - 1],
          [u + 3 * i, p + 7, h - 3 - index2],
          [i * 1.6, -1.1, 1],
          a.trim,
        ),
          jewel(e(l, 0.14, 1).toArray(), 1.1, 1.9, a.glow))
      }
  }
  if (t) {
    let i = e(0.47, 0.22)
    for (let index3 = 0; index3 < 5; index3++)
      plume(
        i.toArray(),
        [18, 9 + 3.7 * index3, -1],
        [21 - index3, 7 + 4 * index3, -15],
        [1.9, -2.8, -0.8],
        index3 === 0 ? Ye : index3 % 2 ? 2315947 : 2398414,
      )
    ;(jewel(i.toArray(), 3.1, 3.9, G), jewel(e(0.47, 0.22, 2).toArray(), 1.8, 2.6, a.glow))
    for (let s of ht) surface(12, 1, (l, f) => e(s * (0.02 + l * 0.62), 0.04 + sin3(N * l) * 0.13 + 0.013 * f, 0.3), G)
  } else
    (surface(
      24,
      2,
      (i, s) => e((2 * i - 1) * 0.67, 0.12 + 0.058 * s, 0.48),
      a.trim,
      (i, s) => (s === 0.5 ? 1.4 : 0.55),
    ),
      jewel(e(0, 0.145, 0.8).toArray(), 2, 4, a.trim),
      jewel(e(0, 0.145, 2).toArray(), 1.3, 2.4, a.glow))
}
function Ur({ surface, plume, jewel }, a, t) {
  let c = t ? 12199477 : G,
    i = t ? 15 : 16
  ;(surface(
    18,
    8,
    (s, l) => {
      let f = 2 * N * s + l * 1.5,
        u = (5 + 0.55 * cos3(f * 6)) * (0.01 + sin3(N * l))
      return Q(u * cos3(f), i + (l - 0.5) * 12, -3 - 8 * l + u * sin3(f))
    },
    2563366,
    (s) => 0.9 + 0.48 * cos3(N * 12 * s),
  ),
    surface(
      16,
      2,
      (s, l) => Q(5.3 * cos3(2 * N * s), i - 3 + l * 1.8, -7 + 5.3 * sin3(2 * N * s)),
      c,
      (s, l) => (l === 0.5 ? 0.6 : 1.25),
    ))
  for (let s of ht)
    (plume([s, 12, 8], [8 * s, 12, 12], [9 * s, -4, 10], [1.4 * s, -0.6, 0.4], 2563366),
      t
        ? (plume([s, 15, -9], [13 * s, 22, -20], [6 * s, -12, -34], [3, 3, 0], 2563366, 8),
          plume([s, 15, -8], [5 * s, 18, -23], [14 * s, -16, -38], [2.5, 0, 0.6], c, 8))
        : (plume([0, 6, 11.9], [5 * s, 9, 11.8], [5 * s, 14, 10], [0.9 * s, -1, 0.4], G),
          plume([4 * s, 5, 10.7], [8 * s, 10, 8.9], [9 * s, 15, 4], [1.2, -0.5, 0.3], G),
          plume([0, 16, -6], [9 * s, 19, -10], [12 * s, 4, -22], [0.6, 1.2, 0.6], G)))
  t || jewel([0, 9, 11.25], 1.15, 3.3, a.glow)
}
function Gr({ surface, plume }, r) {
  let a = r ? [1445655, 2693922, 4665654] : [6779790, 11055044, 15330808],
    t = a[0]
  surface(
    28,
    9,
    (c, i) => {
      let s = 2 * N * c,
        l = (1 - i) * (1.6 - 0.59 * cos3(s))
      return Q(9.7 * sin3(s) * sin3(l), 6 + 11.4 * cos3(l), 10.7 * cos3(s) * sin3(l) - 1.3)
    },
    t,
    (c, i) => 0.7 + 0.26 * i + 0.18 * sin3(N * 28 * c),
  )
  function e(c, i, s, l, f) {
    let quadraticBezierCurve3 = new QuadraticBezierCurve3(Q(...c), Q(...i), Q(...s)),
      p = Q(...l),
      h = quadraticBezierCurve3.getTangent(0.5).cross(p).multiplyScalar(0.68)
    ;(h.dot(quadraticBezierCurve3.getPoint(0.5).sub(Q(0, 7, 0))) < 0 && h.negate(),
      surface(
        4,
        7,
        (d, m) => {
          let g = (1 - m) ** 0.72 * (0.6 + 2.8 * m) + 0.005
          return quadraticBezierCurve3
            .getPoint(m)
            .addScaledVector(p, (2 * d - 1) * g)
            .addScaledVector(h, (0.2 + sin3(d * N)) * g)
        },
        a[f],
        (d, m) => (0.52 + 0.7 * m) * (0.62 + 0.84 * sin3(N * d) + 0.28 * cos3(d * N * 4)),
      ))
  }
  for (let index = -5; index <= 5; index++) {
    let i = index * 1.57,
      s = 15.3 - 0.43 * abs3(i),
      l = 10.7 - abs3(i) * 0.85 + 2.2 * cos3(index * 2.6),
      f = 2.9 + 2.4 * sin3(index * 7.9),
      u = -13 - 2.2 * cos3(index)
    ;(e(
      [i, s - 4, 7.2],
      [i - 1.1, s + 7.3, 1.2],
      [i * 1.12 + f, l, u],
      [1.97, -0.13 * i, 0.32],
      1 + (abs3(index) % 2),
    ),
      plume(
        [i, s - 3.1, 8.1],
        [i - 2.2, s + 8.2, 1.4],
        [i + f * 1.26, l + 1.9, u - 0.6],
        [0.47, -0.07 * i, 0.1],
        a[2],
        7,
      ))
  }
  for (let c of ht) {
    for (let index2 = 0; index2 < 7; index2++) {
      let s = 12 - index2 * 2.18,
        l = -13.7 - 2.8 * sin3(index2),
        f = s - 5.7 + 2.8 * cos3(index2 * 2.6)
      ;(e(
        [c * 7.6, s, 4.7],
        [c * (12.4 - 0.22 * index2), s + 1.3, -4.4],
        [c * (8.6 + 1.9 * cos3(index2 * 2)), f, l],
        [0.25 * c, 1.9, 0.32],
        (index2 % 2) + 1,
      ),
        plume([c * 7.7, s, 5.1], [c * 13.8, s + 1.8, -4], [c * 9.6, f - 0.6, l], [0.21 * c, 0.43, 0.28], a[2], 8))
    }
    ;(e([c * 2.4, 13, 6.8], [c * 9.7, 16.2, 11.5], [c * 8.6, 1.4, 8.3], [1.24, -1.15, 0.32], 1),
      e([c * 6.6, 9, 6.7], [c * 11, 6.3, 6.6], [c * 8.85, -3, 4], [0.96, -0.2, 1.07], 2),
      plume([c * 3.3, 13, 8], [c * 11, 15, 13.5], [c * 7.4, 1, 9.6], [0.56, -0.61, 0.21], a[1], 9))
  }
  if (!r) {
    e([-3, 14, 6.3], [3, 18, 15], [6.5, 6.6, 9.2], [1.75, -1.8, 0.4], 2)
    return
  }
  surface(
    40,
    8,
    (c, i) => {
      let s = c * 2 * N,
        l = 0.24 * sin3(i * 4 * N + s)
      return Q((10.2 + l) * sin3(s), 8.4 + 5.6 * i - 1.2 * cos3(s) + 0.95 * sin3(s), (12.18 + l) * cos3(s) - 0.34)
    },
    12067850,
    (c, i) => 0.75 + 0.32 * sin3(4 * N * i + 2 * N * c),
  )
  for (let c of ht)
    (surface(
      24,
      2,
      (i, s) => {
        let l = c * i * 2.25,
          f = 11.1 - 1.2 * cos3(l) + 0.95 * sin3(l) + 1.02 * sin3(6 * l)
        return Q(10.65 * sin3(l), f + (s - 0.5) * 0.64, 12.69 * cos3(l) - 0.33)
      },
      G,
      (i, s) => (s === 0.5 ? 1.6 : 0.56),
    ),
      plume([0, 11, -11], [c * 11, 15, -23], [c * 15, c * 6, -37], [1.3, 1.51, -0.44], 14629641, 9))
}
function Qr({ plume, jewel, surface }, a, t) {
  let e = t === 'hammer',
    c = t === 'spear' ? 9901360 : a.cloth
  if (e)
    for (let i of ht)
      surface(
        10,
        14,
        (s, l) => {
          let f = 2 * N * s,
            u = (1 - l) * (3 + 0.33 * cos3(N * 14 * l))
          return Q(i * (7 + 6 * sin3(l * N * 0.8) + u * cos3(f)), 6 + 14 * l, 7 + u * sin3(f) - 9 * l * l)
        },
        a.trim,
        (s, l) => 0.63 + 0.4 * cos3(N * 14 * l) + 0.32 * cos3(2 * N * s),
      )
  surface(
    32,
    4,
    (i, s) => {
      let l = i * 2 * N
      return Q(10.7 * sin3(l), 9 + s * 1.7 - 2 * cos3(l), 11.8 * cos3(l))
    },
    a.trim,
    (i, s) => 0.82 + 0.35 * cos3(4 * N * s),
  )
  for (let i of ht)
    (jewel([i * 9, 7, 6], 1.6, 2.9, a.trim),
      jewel([i * 9, 7, 7], 0.92, 1.86, a.glow),
      e ||
        (plume([8 * i, 5, 8], [15 * i, 8, 2], [12 * i, 18, -8], [1.6 * i, -0.9, 1], a.trim),
        plume([9 * i, 6, 5], [15 * i, 10, -4], [15 * i, 12, -18], [1, -2, -0.75], c)),
      t === 'spear' && plume([0, 11, -10], [9 * i, 17, -19], [8 * i, -6, -29], [1.6, 0.4, -0.6], c, 9))
}
function Mo(n, o, r) {
  let objectByName = n.getObjectByName('head'),
    hood = outfits[o].hood,
    e = outfits[o].body === 'male',
    c = Nr()
  ;(Er(c, o, r),
    hood
      ? Dr(c, r, o === 'bow')
      : o === 'nodachi' || o === 'gun-sword'
        ? Ur(c, r, o === 'nodachi')
        : o === 'dual-swords' || o === 'staff'
          ? Or(c, r)
          : o === 'sword-shield'
            ? Lr(c, r)
            : o === 'fists' || o === 'greatsword'
              ? Gr(c, o === 'fists')
              : Qr(c, r, o))
  let meshStandardMaterial = new MeshStandardMaterial({
      vertexColors: !0,
      roughness: 0.36,
      metalness: 0.2,
      side: ut,
    }),
    mesh = new Mesh(c.finish(), meshStandardMaterial)
  ;((mesh.name = 'visage'),
    (mesh.castShadow = mesh.receiveShadow = !0),
    mesh.quaternion.setFromRotationMatrix(basis),
    e && mesh.scale.set(1.055, 1.055, 1.09))
  let l = []
  return (
    n.traverse((f) => {
      !f.visible ||
        (!(hood && f.parent === objectByName && f.isGroup) && !(f.isMesh && /_(CORNEA|EYES|LASHES)$/.test(f.name))) ||
        (l.push(f), (f.visible = !1))
    }),
    objectByName.add(mesh),
    {
      dispose() {
        ;(mesh.removeFromParent(), mesh.geometry.dispose(), meshStandardMaterial.dispose())
        for (let f of l) f.visible = !0
      },
    }
  )
}
var { PI: Kt, cos: cos4, sin: sin4, min, max, sqrt } = Math,
  zo = Kt * 2
function vo(n, o) {
  let r = n / 256,
    a = n * 2,
    mask = o ? o.slice() : new Uint8Array(a * n)
  function e(c) {
    let i = n * c
    function s([p, h, d], [m, g, w = d]) {
      let y = (128 + p) * r,
        x = h * r,
        b = (m - p) * r,
        M = (g - h) * r,
        v = 1 / max(0.001, b * b + M * M),
        k = max(d, w) * r + 1,
        z = max(0, Math.floor(y + min(0, b) - k)),
        P = min(n - 1, y + max(0, b) + k),
        C = max(0, Math.floor(x + min(0, M) - k)),
        A = min(n - 1, x + max(0, M) + k)
      for (let index = C; index <= A; index++) {
        let _ = index * a + i,
          F = index + 0.5 - x
        for (let index2 = z; index2 <= P; index2++) {
          let j = index2 + 0.5 - y,
            q = min(1, max(0, (j * b + F * M) * v)),
            W = (d + (w - d) * q) * r,
            E = W - sqrt((j - b * q) ** 2 + (F - M * q) ** 2)
          if (E <= -0.5) continue
          let O = min(1, E + 0.5) * (194 + (61 * E) / (W + 0.1))
          O > mask[_ + index2] && (mask[_ + index2] = O)
        }
      }
    }
    function l(p, h, d) {
      let m = p
      for (let index = 1; index <= 10; index++) {
        let w = index / 10,
          y = 1 - w,
          x = p.map((b, index2) => y * y * b + 2 * y * w * h[index2] + w * w * d[index2])
        ;(s(m, x), (m = x))
      }
    }
    function f(p, h, d, m, g) {
      let w = [p, h - m, g]
      for (let index = 1; index <= 52; index++) {
        let x = (index * zo) / 52,
          b = [p + sin4(x) * d, h - cos4(x) * m, g]
        ;(s(w, b), (w = b))
      }
    }
    function u(p, h, d, m) {
      ;(s([p, h - m, 0], [p, h, d]), s([p, h, d], [p, h + m, 0]))
    }
    return {
      thread: s,
      curl: l,
      ring: f,
      gem: u,
    }
  }
  return {
    mask,
    panel: e,
  }
}
function _o({ thread, curl, gem }, a) {
  for (let t of [-1, 1]) {
    let e = (c) => c * t
    ;(thread([e(124), 0, 2.8], [e(124), 188]), thread([e(117), 0, 0.76], [e(117), 183]))
    for (let c = 4; c < 160; c += 26)
      (curl([e(117), c, 0.3], [e(96), c + 7, 3.1], [e(117), c + 18, 0.3]),
        gem(e(113), c + 9, 1.8, 4),
        curl([e(111), c + 15, 0.3], [e(97), c + 15, 2.5], [e(100), c + 22, 0]))
    for (let c of [5, 158])
      (curl([e(123), c, 2.5], [e(94), c + 21, 1.8], [0, c + 21, 0.5]),
        curl([e(124), c, 1.3], [e(70), c + 8, 3.4], [e(61), c + 18, 0]),
        curl([e(99), c + 11, 0.8], [e(69), c + 4, 2.7], [e(51), c + 9, 0]))
    ;(curl([0, 179, 0.4], [e(34), 166, 4], [e(72), 165, 0.1]),
      a &&
        (curl([e(114), 35, 0.1], [e(98), 107, 3.7], [0, 166, 1.3]),
        curl([e(99), 101, 0.3], [e(89), 148, 4.2], [0, 175, 0.2]),
        curl([0, 166, 1], [e(22), 157, 4.8], [e(22), 125, 0]),
        curl([0, 61, 0], [e(42), 36, 5.1], [e(104), 26, 0]),
        thread([e(87), 103, 0.1], [e(49), 128, 4]),
        thread([e(49), 128, 4], [e(40), 145, 0.1])))
  }
  for (let [t, e] of [
    [181, 0.7],
    [186, 2.6],
    [201, 2],
    [206, 0.8],
    [246, 0.8],
    [251, 2.5],
  ])
    thread([-128, t, e], [128, t])
  for (let t = -80; t <= 80; t += 32) {
    gem(t, 226, 4.6, 10)
    for (let e of [-1, 1])
      (curl([t, 212, 0.9], [t + e * 7, 224, 2.6], [t + e * 16, 226, 0.5]),
        curl([t, 240, 0.9], [t + e * 7, 228, 2.6], [t + e * 16, 226, 0.5]))
  }
  for (let t of [-1, 1]) {
    ;(curl([96 * t, 226, 0.6], [106 * t, 210, 3.1], [128 * t, 210, 0.75]),
      curl([96 * t, 226, 0.6], [106 * t, 242, 3.1], [128 * t, 242, 0.75]),
      gem(102 * t, 226, 1.9, 4.6))
    for (let e = 9; e < 181; e += 8) gem(120 * t, e, 0.85, 2)
  }
  for (let t = -120; t <= 120; t += 12) gem(t, 177, 1.1, 2.4)
  if (a) for (let t = 52; t < 160; t += 32) gem(0, t, 4, 13)
}
function Xr({ curl, gem }, r) {
  for (let a of [-1, 1])
    if (r === 'thorn' || r === 'feather')
      for (let index = 0; index < 4; index++) {
        let e = 18 + index * 18,
          c = 112 - index * 8,
          i = r === 'thorn' ? c - 32 - 4 * index : c - 28
        curl([a * e, c, 0], [a * (e + 4), c - 19, 6], [a * (e + 24), i, 0])
      }
    else if (r === 'sun' || r === 'star')
      for (let t of [28, 52, 76]) {
        let e = 103 - t * 0.47
        ;(gem(a * t, e, 3.4, t === 52 ? 22 : 12),
          curl([a * (t - 11), e, 0], [a * t, e - 2, 4], [a * (t + 11), e - 11, 0]))
      }
    else
      (curl([a * 16, 114, 0], [a * 32, 75, 10], [a * 71, 63, 0]),
        curl([a * 27, 97, 0.7], [a * 69, 97, 8], [a * 82, 56, 0]),
        curl([a * 28, 78, 0.6], [a * 26, 66, 5], [a * 53, 55, 0]))
}
function Yr({ thread, ring, gem }, a) {
  let t = a === 'eclipse',
    e = a === 'star',
    c = e ? 8 : t ? 12 : 16
  ;(ring(0, 102, 48, 20, 1.2), ring(0, 102, 56, 24, e ? 0.6 : 1.7))
  for (let index = 0; index < c; index++) {
    let s = (zo * index) / c,
      l = (u, p) => [sin4(s) * u, 102 - cos4(s) * u * 0.45, p],
      f = index % 2 ? 83 : 101
    ;(thread(l(51, 0.2), l(64, e ? 5.6 : 3.75)),
      thread(l(64, e ? 5.6 : 3.75), l(f, 0)),
      e ? thread(l(0, index % 2 ? 3.6 : 7.1), l(f * 0.8, 0)) : t || thread(l(14, 3.1), l(40, 0)))
  }
  if (t) {
    for (let index2 = 0; index2 < 40; index2++) {
      let s = (l) => [34 * sin4(Kt * (l - 0.72)), 102 + 13 * cos4(Kt * (l - 0.72)), 8 * sin4(Kt * l)]
      thread(s(index2 / 40), s((index2 + 1) / 40))
    }
    ;(gem(11, 98, 3.9, 10), thread([-4, 98, 0], [11, 98, 2.7]), thread([11, 98, 2.7], [27, 98, 0]))
  } else e ? gem(0, 102, 9, 57) : ring(0, 102, 11, 4.4, 3.3)
}
function Zr({ curl, gem }) {
  for (let r of [-1, 1])
    (curl([0, 137, 1], [r * 74, 126, 13], [r * 39, 90, 0]),
      curl([r * 43, 118, 3], [r * 99, 113, 9], [r * 78, 81, 0]),
      curl([r * 67, 106, 2], [r * 61, 90, 7], [r * 102, 70, 0]),
      curl([r * 30, 102, 0], [r * 28, 79, 9], [r * 61, 61, 0]),
      curl([r * 71, 127, 0], [r * 43, 144, 6], [0, 151, 0]))
  ;(curl([0, 133, 0.1], [-41, 110, 15], [0, 84, 5]),
    curl([0, 84, 5], [25, 66, 6], [0, 48, 0]),
    curl([0, 124, 0], [32, 104, 10], [8, 91, 0]),
    gem(1, 108, 4, 12))
}
function Kr({ curl, gem, thread }, a) {
  for (let t of [-1, 1]) {
    if (a)
      (curl([0, 151, 0.3], [t * 93, 114, 15], [t * 32, 64, 0]),
        curl([t * 49, 108, 2], [t * 98, 94, 12], [t * 101, 61, 0]),
        curl([t * 49, 114, 3], [t * 48, 126, 10], [t * 92, 124, 0]),
        curl([t * 42, 110, 0], [t * 39, 89, 8], [0, 104, 1]),
        thread([t * 39, 85, 0], [t * 68, 96, 4]),
        thread([t * 68, 96, 4], [t * 71, 75, 0]))
    else {
      curl([0, 101, 0.5], [t * 73, 88, 8], [t * 105, 62, 0])
      for (let index = 0; index < 4; index++)
        curl(
          [t * (14 + index * 22), 134 - index * 9, 0],
          [t * (8 + index * 20), 110 - index * 4, 9.7],
          [t * (35 + index * 20), 95 - index * 4, 0],
        )
      curl([t * 11, 141, 0.2], [t * 81, 130, 4.6], [t * 88, 106, 0.1])
    }
    curl([0, 94, 0.2], [t * 23, 79, 6], [t * 41, 51, 0])
  }
  ;(gem(0, 74, 5.2, 17), gem(0, 120, 6.8, a ? 18 : 36))
}
var Jr = {
  lotus({ curl, gem }) {
    ;(gem(0, -2, 2.6, 11), curl([0, 9, 0.5], [13, 4, 4.8], [9, -10, 0]), curl([0, 11, 1], [14, 12, 3.1], [18, -3, 0]))
  },
  raven({ curl, thread, gem }) {
    ;(gem(0, 3, 2.8, 10),
      curl([0, 9, 0.4], [17, 1, 6.5], [6, -12, 0]),
      thread([10, 0, 1.9], [18, -6, 0]),
      curl([0, -4, 0.4], [5, -6, 2.7], [0, -11, 0]))
  },
  orbit({ ring, gem, thread }) {
    ;(ring(0, 0, 10, 10, 0.8),
      ring(0, 0, 17, 4.6, 0.65),
      gem(0, 0, 3.7, 14),
      thread([0, 0, 2], [8, 0, 0]),
      gem(8, -6, 1.4, 2.5))
  },
  crown({ thread, gem }) {
    ;(gem(0, -1, 3.4, 12),
      thread([0, 11, 0.6], [12, 4, 2.2]),
      thread([12, 4, 2.2], [16, -7, 0]),
      thread([4, 4, 1], [8, -9, 0]),
      thread([4, 4, 1], [15, -4, 0.3]))
  },
  lily({ curl, gem, thread }) {
    ;(gem(0, -2, 2.1, 12),
      curl([0, 4, 0.4], [10, -15, 6.2], [15, -2, 0]),
      curl([0, 4, 1.1], [7, 12, 3.4], [12, 5, 0]),
      thread([0, 4, 1.1], [7, 4, 0.3]),
      gem(0, 9, 1.8, 4.3))
  },
  forge({ thread, gem }) {
    ;(thread([0, -6, 1.7], [16, -6, 1.7]),
      thread([16, -6, 1.7], [6, 2, 1.4]),
      thread([6, 2, 1.4], [12, 10, 0.8]),
      thread([12, 10, 0.8], [0, 10, 1.4]),
      gem(0, 2, 2.7, 6),
      gem(6, -11, 1.4, 3))
  },
}
function ko(n, o, r) {
  let a = r ? 1 : 5.4,
    t = r ? 1 : 3.7,
    e = r ? 226 : 102
  for (let c of [-1, 1]) {
    let i = (l) => c * (r ? 128 - l : a * l),
      s = ([l, f, u]) => [i(l), e + t * f, u * t]
    o({
      thread: (l, f) => n.thread(s(l), s(f)),
      curl: (l, f, u) => n.curl(s(l), s(f), s(u)),
      ring: (l, f, u, p, h) => n.ring(i(l), e + t * f, u * a, p * t, h * t),
      gem: (l, f, u, p) => n.gem(i(l), e + t * f, u * a, p * t),
    })
  }
}
function $r({ thread, ring, gem, curl }, t) {
  for (let e of [-1, 1]) {
    let c = (s) => (128 - s) * e,
      i = (s, l, f) => [c(s), 226 + l, f]
    if (t === 'sun' || t === 'star') {
      t === 'sun' && ring(c(0), 226, 8.4, 6.8, 1.4)
      let s = t === 'sun' ? 8 : 4
      for (let index = 0; index <= s; index++) {
        let f = (index * Kt) / s,
          u = (p, h) => i(sin4(f) * 1.4 * p, cos4(f) * p, h)
        thread(u(s === 8 ? 8 : 0, s === 8 ? 1.6 : 2.6), u(index % 2 ? 10 : 14, 0))
      }
      gem(c(0), 226, 3.6, 5.8)
    } else if (t === 'eclipse')
      (curl(i(0, 10, 2.8), i(21, 9, 4.4), i(14, -9, 0)), gem(c(0), 223, 3.7, 7), thread(i(0, -3, 1.6), i(10, -3, 0)))
    else if (t === 'flame')
      (curl(i(0, 11, 1), i(19, 8, 5), i(12, -6, 0)), curl(i(0, 8, 0.4), i(6, 1, 5), i(0, -13, 0)))
    else if (t === 'feather') {
      gem(c(0), 226, 2.2, 13)
      for (let index2 = 0; index2 < 3; index2++) curl(i(3, index2 * 6 - 3, 0.5), i(12, index2 * 5 - 5, 3.5), i(16 - index2 * 2, index2 * 5 - 11, 0))
    } else (gem(c(0), 227, 3, 11), curl(i(0, 9, 0.6), i(15, 3, 4.1), i(18, -8, 0)), thread(i(11, 0, 2), i(7, -9, 0)))
  }
}
var Ze
function So(n, o) {
  if (Ze?.length !== n * n * 2) {
    let c = vo(n)
    ;(_o(c.panel(0), !1), _o(c.panel(1), !0), (Ze = c.mask))
  }
  let { mask, panel } = vo(n, Ze),
    t = panel(0)
  Xr(panel(1), o)
  let e = Jr[o]
  return e
    ? (ko(t, e, !0), ko(t, e, !1), mask)
    : ($r(t, o),
      o === 'flame' ? Zr(t) : o === 'feather' || o === 'thorn' ? Kr(t, o === 'thorn') : Yr(t, o),
      mask)
}
var K = 512,
  Ot = K * 2,
  Ke = 2 * Math.PI,
  ts = {
    flame: 6624816,
    sun: 7347763,
    feather: 1195363,
    star: 3360377,
    thorn: 4398420,
    eclipse: 6430753,
    lotus: 7875346,
    raven: 729644,
    orbit: 3744870,
    crown: 1517129,
    lily: 605243,
    forge: 4331813,
  }
function es() {
  let float32Array = new Float32Array(12288)
  for (let index = 0; index < 96; index++) {
    let r = (Ke * index) / 96,
      a = 0.6 * Math.sin(2 * r)
    for (let index2 = 0; index2 < 128; index2++) {
      let e = (Ke * index2) / 128,
        sine = Math.sin(2 * e - a),
        i = 0.63 * Math.cos(3 * r + e) + 0.35 * Math.sin(5 * e + r),
        s = Math.max(0, 1 - Math.abs(sine + i) * 5.1),
        l = Math.cos(r + e) * Math.sin(2 * e - r),
        cosine = Math.cos(((index2 + 2 * index) * Math.PI) / 2)
      float32Array[128 * index + index2] = 0.88 + 0.095 * l + 0.18 * s + 0.064 * cosine
    }
  }
  return float32Array
}
function ns() {
  let n = es(),
    float32Array = new Float32Array(K)
  for (let index = 0; index < K; index++) {
    let e = (index * Ke) / K
    float32Array[index] = 0.96 + 0.14 * Math.sin(3 * e + 0.4) + 0.05 * Math.sin(10 * e)
  }
  let uint8ClampedArray = new Uint8ClampedArray(K * K),
    a = 32637
  for (let index2 = 0; index2 < K; index2++) {
    let e = Math.max(0, (index2 - 264) / 116),
      c = index2 >= 388 ? 0.92 + 0.12 * Math.cos(index2 * 0.13) : 1.08 - (0.15 * index2) / K - 0.24 * e * e,
      i = Math.round(9 * Math.sin(index2 * 0.023)),
      s = (index2 % 96) * 128
    for (let index3 = 0; index3 < K; index3++) {
      a = (Math.imul(a, 1664525) + 1013904223) >>> 0
      let f = a / 4294967296 - 0.5,
        u = c * float32Array[(index3 + i) & (K - 1)],
        p = n[s + (index3 & 127)] + f * 0.13,
        h = u * p
      uint8ClampedArray[index2 * K + index3] = 130 * h * h
    }
  }
  return uint8ClampedArray
}
var os
function rs(n) {
  let o = (os ??= ns()),
    r = So(K, n),
    uint8ClampedArray = new Uint8ClampedArray(Ot * K * 2)
  for (let index = 0; index < K; index++) {
    let c = index * Ot
    for (let index2 = 0; index2 < Ot; index2++) {
      let s = c + index2,
        l = o[index * K + (index2 & (K - 1))],
        f = r[s],
        u = s > Ot ? r[s - Ot - 1] : 0,
        p = Math.max(u, index2 > 2 ? r[s - 3] : 0),
        h = index2 >= K ? 0.76 : 1
      if (((uint8ClampedArray[s * 2] = l * h * (1 - Math.max(f, 0.8 * p) / 255)), !f)) continue
      let d = ((index2 + index * 2) & 3) * 0.048,
        m = (f - u) * 0.0018
      uint8ClampedArray[s * 2 + 1] = Math.max(1, f * (0.34 + 0.0032 * l + d + m))
    }
  }
  let dataTexture = new DataTexture(new Uint8Array(uint8ClampedArray.buffer), Ot, K, ln)
  return (
    dataTexture.repeat.set(0.5, 1),
    (dataTexture.generateMipmaps = !0),
    (dataTexture.minFilter = cn),
    (dataTexture.magFilter = an),
    (dataTexture.anisotropy = 4),
    (dataTexture.needsUpdate = !0),
    dataTexture
  )
}
var ss = `
  vec2 brocade = texture2D(map, vMapUv, .25).rg;
  float bullion = brocade.g * (1.66 - .66 * brocade.g);
`,
  as = `
  float clothFacing = faceDirection * dot(normal, normalize(vViewPosition));
  vec3 silkDye = mix(lining, diffuseColor.rgb, smoothstep(-.16, .16, clothFacing));
  diffuseColor.rgb = silkDye * brocade.r + filigree * brocade.g;
  metalnessFactor = mix(.035, .56, bullion);
  roughnessFactor = mix(.74, .39, bullion);
  float nap = 1. - abs(clothFacing);
  float silk = nap * nap * (1. - bullion);
  vec3 edgeTint = sqrt(diffuseColor.rgb) * (.19 + .18 * abs(normal.y));
  totalEmissiveRadiance += diffuseColor.rgb * (.12 + .25 * bullion) + silk * edgeTint;
`
function Ao(n, o = {}) {
  let color = new Color(o.cloth ?? n.cloth).multiplyScalar(2),
    lining = new Color(ts[n.motif]).multiplyScalar(2),
    trim = new Color(o.trim ?? n.trim).multiplyScalar(1.22),
    meshStandardMaterial = new MeshStandardMaterial({
      color,
      map: rs(n.motif),
      side: ut,
    })
  return (
    (meshStandardMaterial.userData.brocade = {
      lining,
      trim,
    }),
    (meshStandardMaterial.onBeforeCompile = (material) => {
      ;((material.uniforms.lining = {
        value: lining,
      }),
        (material.uniforms.filigree = {
          value: trim,
        }),
        (material.fragmentShader =
          `uniform vec3 lining;
uniform vec3 filigree;
` + material.fragmentShader.replace('#include <map_fragment>', ss).replace('#include <emissivemap_fragment>', as)))
    }),
    meshStandardMaterial
  )
}
function is(n) {
  return Math.sign(n) * R.smoothstep(Math.abs(n), 0.08, 0.23)
}
function Fo() {
  let vector3 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    a,
    t
  function e(i, s, l) {
    ;(vector34.copy(i),
      vector3.subVectors(s, i),
      (t = vector3.dot(l)),
      vector3.addScaledVector(l, -t),
      (a = Math.max(1e-7, vector3.lengthSq())))
  }
  function c(i, s, l) {
    vector33.subVectors(i, vector34)
    let f = vector33.dot(s)
    vector33.addScaledVector(s, -f)
    let fraction = R.clamp((vector33.dot(vector3) + t * l) / a, 0, 1),
      p = vector33.addScaledVector(vector3, -fraction).lengthSq()
    return t * fraction - f + l - p / (2 * l)
  }
  return {
    fit: e,
    lift: c,
  }
}
function Co({ panels, rest }) {
  let r = Fo(),
    a = Fo(),
    vector3 = new Vector3(),
    e = []
  for (let { start, columns, rows } of panels)
    for (let l = start * 3; l < (start + rows * columns) * 3; l += 3) {
      let f = -rest[l + 1]
      f > 0.63 ||
        e.push({
          a: l,
          edge: is(rest[l]),
          travel: 0.075 + f * 0.8,
          lift: Math.max(0, 0.09 - f * 0.67),
          tuck: Math.max(0, 0.11 - f * 0.6),
        })
    }
  return function (i, s, { back, up: position, side }, p) {
    ;(r.fit(s.upperarm_l, s.lowerarm_l, back), a.fit(s.upperarm_r, s.lowerarm_r, back))
    for (let h of e) {
      let { a: d } = h
      vector3.fromArray(i, d)
      let m = 0.09,
        g = Math.max(r.lift(vector3, back, m), a.lift(vector3, back, m))
      if (g <= 0) continue
      let w = Math.min(h.travel, g),
        y = Math.min(g - w, h.lift),
        x = h.edge * Math.min(g - w, h.tuck)
      ;((i[d] += w * back.x + y * position.x - x * side.x),
        (i[d + 1] = Math.max(p, i[d + 1] + w * back.y + y * position.y - x * side.y)),
        (i[d + 2] += w * back.z + y * position.z - x * side.z))
    }
  }
}
var cs = 0.125
function ls({ points, radiusSq, matrix }, a) {
  let elements = matrix.elements,
    e = elements[13] - a
  if (e > 0 && e * e > radiusSq * (elements[1] ** 2 + elements[5] ** 2 + elements[9] ** 2)) return elements[13]
  let c = 0
  for (let i = 0; i < points.length; i += 3) c = Math.min(c, points[i] * elements[1] + points[i + 1] * elements[5] + points[i + 2] * elements[9])
  return Math.max(elements[13], a - c)
}
function To(n, o) {
  let map = new Map(),
    vector3 = new Vector3()
  function t(f, u, p, h) {
    let { bones, boneInverses } = f.skeleton,
      { skinIndex, skinWeight } = f.geometry.attributes
    for (let index = 0; index < 4; index++) {
      let component = skinIndex.getComponent(u, index)
      if (!p[component] || skinWeight.getComponent(u, index) < cs) continue
      let bone = bones[component]
      if (!map.has(bone)) {
        let matrix = o(bone),
          parent = o(bone.parent),
          z = bone.position.length() * bone.parent.getWorldScale(vector3).x
        map.set(bone, {
          bone,
          matrix,
          parent,
          length: z,
          rest: bone.position.clone(),
          points: [],
          radiusSq: 0,
        })
      }
      let M = map.get(bone)
      ;(vector3.copy(h).applyMatrix4(boneInverses[component]),
        M.points.push(vector3.x, vector3.y, vector3.z),
        (M.radiusSq = Math.max(M.radiusSq, vector3.lengthSq())))
    }
  }
  let e = []
  function c() {
    ;(n.traverse((f) => {
      let u = map.get(f)
      u && ((u.points = new Float32Array(u.points)), (u.prior = map.get(f.parent)), e.push(u))
    }),
      map.clear())
  }
  let matrix4 = new Matrix4()
  function s(f, position) {
    let p = !1
    for (let h of e) ((h.height = ls(h, f)), h.height > h.matrix.elements[13] && (p = !0))
    if (p) {
      for (let index = e.length - 1; index >= 0; index--) {
        let { prior, height, length } = e[index]
        prior && (prior.height = Math.max(prior.height, height - length))
      }
      for (let h of e) {
        let { matrix, parent, bone, height: height2, length: length2 } = h,
          elements = matrix.elements,
          elements2 = parent.elements
        if (height2 === elements[13] && !h.prior?.moved) {
          h.moved = !1
          continue
        }
        h.moved = !0
        let M = Math.min(Math.max(height2, elements2[13] - length2), elements2[13] + length2),
          root = Math.sqrt(Math.max(0, length2 * length2 - (M - elements2[13]) ** 2)),
          k = elements[12] - elements2[12],
          z = elements[14] - elements2[14],
          P = Math.max(0, root - Math.sqrt(k * k + z * z))
        ;(vector3.set(elements[12] - position.x, 0, elements[14] - position.z).setLength(P),
          (vector3.x += k),
          (vector3.z += z),
          vector3.lengthSq() < 1e-12 && vector3.set(0, 0, -1),
          vector3.setLength(root),
          (elements[12] = elements2[12] + vector3.x),
          (elements[13] = M),
          (elements[14] = elements2[14] + vector3.z),
          bone.position.setFromMatrixPosition(matrix).applyMatrix4(matrix4.copy(parent).invert()))
      }
    }
  }
  function l() {
    for (let { bone, rest } of e) bone.position.copy(rest)
  }
  return {
    add: t,
    prepare: c,
    settle: s,
    reset: l,
  }
}
var $t = 24,
  ke = 12,
  fs = /_(skirt|cloth|jacket)_/
function us(n, o) {
  let map = new Map(),
    vector3 = new Vector3()
  return (
    n.traverseVisible((t) => {
      if (!t.isSkinnedMesh) return
      let { bones, boneInverses } = t.skeleton,
        i = bones.map((bone) => fs.test(bone.name))
      if (!i.includes(!0)) return
      let { position, skinWeight, skinIndex } = t.geometry.attributes
      for (let index = 0; index < skinIndex.count; index++) {
        if (
          !i[skinIndex.getX(index)] ||
          (vector3.fromBufferAttribute(position, index).applyMatrix4(t.bindMatrix),
          o.add(t, index, i, vector3),
          vector3.z > -0.045 || vector3.y > 1.22)
        )
          continue
        let p = Math.round(vector3.y * ke) * 64 + Math.round(vector3.x * ke)
        if (map.get(p)?.z <= vector3.z) continue
        let influences = []
        for (let index2 = 0; index2 < 4; index2++) {
          let component = skinWeight.getComponent(index, index2)
          if (!component) continue
          let component2 = skinIndex.getComponent(index, index2),
            local = vector3.clone().applyMatrix4(boneInverses[component2])
          influences.push({
            bone: bones[component2],
            local,
            weight: component,
          })
        }
        map.set(p, {
          z: vector3.z,
          influences,
        })
      }
    }),
    [...map.values()]
  )
}
function Po(n) {
  let map = new Map()
  function r(bone) {
    if (map.has(bone)) return map.get(bone).matrix
    let parent = bone !== n && bone.parent ? r(bone.parent) : null,
      matrix4 = new Matrix4()
    return (
      map.set(bone, {
        bone,
        parent,
        matrix: matrix4,
      }),
      matrix4
    )
  }
  let a = To(n, r),
    t = us(n, a)
  a.prepare()
  for (let { influences } of t) for (let influence of influences) influence.matrix = r(influence.bone)
  if (!map.size) return
  let e = [...map.values()],
    float32Array = new Float32Array($t),
    vector3 = new Vector3(),
    vector33 = new Vector3()
  function l({ neck, back, up: h }, d, m) {
    a.reset()
    for (let { bone, parent, matrix } of e)
      (matrix.compose(bone.position, bone.quaternion, bone.scale), parent && matrix.premultiply(parent))
    ;(a.settle(d, m), float32Array.fill(0))
    for (let { influences: influences2 } of t) {
      vector33.set(0, 0, 0)
      for (let { local, matrix: matrix2, weight } of influences2) vector33.addScaledVector(vector3.copy(local).applyMatrix4(matrix2), weight)
      vector33.sub(neck)
      let w = vector33.dot(back)
      if (w < 0.08) continue
      let y = -vector33.dot(h) * ke,
        x = Math.floor(y)
      if (x < 1 || x >= $t - 1) continue
      let b = Math.min(0.93, w + 0.074),
        M = y - x
      ;((float32Array[x] = Math.max(float32Array[x], b - 0.095 * Math.max(0, M - 0.6))),
        (float32Array[x + 1] = Math.max(float32Array[x + 1], b - 0.095 * Math.max(0, 0.4 - M))))
    }
    for (let index = $t - 2; index > 1; index--) float32Array[index] = Math.max(float32Array[index], float32Array[index + 1] - 0.095)
    for (let index2 = 2; index2 < $t; index2++) float32Array[index2] = Math.max(float32Array[index2], float32Array[index2 - 1] - 0.095)
  }
  function f(u) {
    let p = u * ke
    if (p < 0 || p >= $t - 1) return 0
    let h = Math.floor(p)
    return float32Array[h] + (float32Array[h + 1] - float32Array[h]) * (p - h)
  }
  return {
    update: l,
    clearance: f,
    dispose: a.reset,
  }
}
function ps(geometry, o) {
  let { skinIndex } = geometry.attributes,
    a = o.map(({ name }) => name.includes('_champ_cloak_'))
  if (!a.includes(!0)) return
  let t = []
  for (let index = 0; index < skinIndex.count; index++) a[skinIndex.getX(index)] && t.push(index)
  if (!t.length) return
  let e = Uint32Array.from(
    {
      length: skinIndex.count,
    },
    (f, u) => u,
  )
  function c(f) {
    for (; f !== e[f];) ((e[f] = e[e[f]]), (f = e[f]))
    return f
  }
  let array = geometry.index.array
  for (let f = 0; f < array.length; f += 3) {
    let u = c(array[f])
    ;((e[c(array[f + 1])] = u), (e[c(array[f + 2])] = u))
  }
  let set = new Set(t.map(c)),
    uint8Array = new Uint8Array(e.length)
  for (let index2 = 0; index2 < e.length; index2++) {
    if (!set.has(c(index2))) continue
    let u = o[skinIndex.getX(index2)].name
    if (!u.includes('_champ_cloak_') && !u.startsWith('clavicle_')) return
    uint8Array[index2] = 1
  }
  return uint8Array
}
function Io(n) {
  let o = []
  return (
    n.traverse(({ isSkinnedMesh, geometry, skeleton }) => {
      if (!isSkinnedMesh || !geometry.index || geometry.groups.length) return
      let e = ps(geometry, skeleton.bones)
      if (!e) return
      let {
          index,
          drawRange: { start, count },
        } = geometry,
        l = index.array.slice(),
        f = 0
      for (let u of l) e[u] || (index.array[f++] = u)
      ;(geometry.setDrawRange(0, f),
        (index.needsUpdate = !0),
        o.push(() => {
          ;(index.array.set(l), geometry.setDrawRange(start, count), (index.needsUpdate = !0))
        }))
    }),
    () => {
      for (let r of o) r()
    }
  )
}
var qo = Math.PI * 2
function gt(n) {
  return {
    width: 0.48,
    flare: 0.69,
    length: 0.395,
    minClearance: 0.066,
    weight: 1.18,
    curve: 0.16,
    lift: 0.56,
    secondary: !0,
    ...n,
  }
}
function rt(n, o) {
  return {
    width: 0.116,
    flare: 0.178,
    length: 1.27,
    offset: 0.13 * n,
    spread: 0.43 * n,
    split: 0.12,
    bias: n * 0.045,
    minClearance: 0.045,
    lift: 0.76,
    weight: 0.64,
    secondary: !0,
    ...o,
  }
}
var Vo = {
  nodachi: {
    cloth: 11341088,
    trim: 16763768,
    motif: 'flame',
    height: 0.092,
    panels: [
      {
        width: 0.424,
        flare: 0.88,
        length: 1.33,
        offset: -0.034,
        spread: -0.135,
        bias: 0.205,
        split: 0.16,
        torn: 0.188,
        lift: 0.32,
        weight: 0.92,
      },
      gt({
        bias: -0.074,
        torn: 0.079,
        length: 0.443,
        lift: 0.6,
      }),
      rt(1, {
        length: 1.58,
        spread: 0.52,
        lift: 0.93,
        torn: 0.052,
        flare: 0.21,
      }),
      rt(1, {
        length: 1.02,
        width: 0.077,
        flare: 0.104,
        offset: 0.172,
        lift: 0.62,
        spread: 0.59,
      }),
    ],
  },
  'sword-shield': {
    cloth: 10032941,
    trim: 16763506,
    motif: 'sun',
    height: 0.054,
    panels: [
      {
        width: 0.484,
        flare: 1.16,
        length: 1.425,
        curve: 0.28,
        slit: 0.115,
        lift: 0.22,
        weight: 1.28,
      },
      gt({
        width: 0.525,
        flare: 0.752,
        length: 0.423,
        scallop: 0.041,
        weight: 1.3,
      }),
    ],
  },
  bow: {
    cloth: 1335678,
    trim: 16437647,
    motif: 'feather',
    height: 0.077,
    panels: [
      {
        width: 0.44,
        flare: 0.96,
        length: 1.43,
        curve: 0.414,
        slit: 0.18,
        scallop: 0.089,
        lift: 0.34,
        weight: 0.81,
      },
      gt({
        flare: 0.675,
        scallop: 0.092,
        curve: 0.128,
        lift: 0.59,
        weight: 0.86,
      }),
      rt(-1, {
        length: 0.94,
        spread: -0.39,
        width: 0.1,
        flare: 0.14,
      }),
    ],
  },
  'dual-swords': {
    cloth: 11656447,
    trim: 16772547,
    motif: 'star',
    height: 0.044,
    panels: [
      {
        width: 0.396,
        flare: 0.655,
        length: 0.892,
        curve: 0.35,
        slit: 0.13,
        lift: 0.41,
        weight: 0.87,
      },
      rt(-1, {
        width: 0.172,
        flare: 0.283,
        length: 1.32,
        spread: -0.426,
        lift: 0.55,
      }),
      rt(1, {
        width: 0.172,
        flare: 0.283,
        length: 1.48,
        spread: 0.467,
        lift: 0.675,
      }),
    ],
  },
  gunner: {
    cloth: 5251439,
    trim: 15256733,
    motif: 'thorn',
    height: 0.078,
    panels: [
      {
        width: 0.237,
        flare: 0.568,
        length: 1.394,
        offset: -0.117,
        spread: -0.212,
        bias: 0.113,
        curve: 0.224,
        torn: 0.092,
        lift: 0.32,
      },
      {
        width: 0.237,
        flare: 0.528,
        length: 1.224,
        offset: 0.117,
        spread: 0.217,
        bias: -0.12,
        curve: 0.158,
        torn: 0.116,
        lift: 0.42,
      },
      gt({
        width: 0.5,
        flare: 0.771,
        split: 0.106,
        scallop: 0.091,
        curve: 0.053,
      }),
    ],
  },
  'gun-sword': {
    cloth: 9843733,
    trim: 16756045,
    motif: 'eclipse',
    height: 0.071,
    panels: [
      {
        width: 0.392,
        flare: 0.794,
        length: 1.14,
        offset: -0.061,
        spread: -0.181,
        curve: 0.15,
        bias: 0.236,
        slit: 0.061,
        lift: 0.27,
        weight: 1.06,
      },
      gt({
        flare: 0.65,
        bias: 0.114,
        curve: 0.098,
        weight: 1.23,
      }),
      rt(1, {
        width: 0.177,
        flare: 0.289,
        length: 1.381,
        spread: 0.369,
        lift: 0.49,
        weight: 0.83,
      }),
    ],
  },
  fists: {
    cloth: 14049298,
    trim: 16764261,
    motif: 'lotus',
    height: 0.011,
    collar: !1,
    panels: [
      {
        width: 0.154,
        flare: 0.236,
        length: 1.19,
        offset: 0.123,
        spread: 0.255,
        bias: 0.113,
        split: 0.047,
        lift: 0.71,
        weight: 0.76,
      },
      rt(1, {
        length: 0.87,
        width: 0.091,
        offset: 0.145,
        flare: 0.128,
        spread: 0.48,
        lift: 0.64,
        weight: 0.73,
      }),
      rt(1, {
        length: 0.63,
        width: 0.076,
        offset: 0.088,
        spread: -0.18,
        lift: 0.72,
      }),
    ],
  },
  scythe: {
    cloth: 1061425,
    trim: 11517897,
    motif: 'raven',
    height: 0.093,
    panels: [
      {
        width: 0.234,
        flare: 0.47,
        offset: 0.135,
        spread: 0.246,
        length: 1.36,
        curve: 0.17,
        slit: 0.14,
        torn: 0.22,
        lift: 0.32,
        weight: 1.02,
      },
      gt({
        width: 0.228,
        flare: 0.33,
        offset: 0.14,
        spread: 0.19,
        length: 0.56,
        torn: 0.15,
        lift: 0.48,
        weight: 0.95,
      }),
      rt(1, {
        length: 1.36,
        spread: 0.48,
        torn: 0.095,
        lift: 0.67,
      }),
    ],
  },
  staff: {
    cloth: 9459638,
    trim: 16768938,
    motif: 'orbit',
    height: 0.035,
    stole: !0,
    panels: [
      {
        width: 0.14,
        flare: 0.206,
        offset: 0.176,
        spread: 0.275,
        length: 0.72,
        curve: 0.175,
        scallop: 0.039,
        lift: 0.295,
        weight: 0.83,
      },
      {
        width: 0.126,
        flare: 0.18,
        offset: -0.19,
        spread: -0.41,
        length: 0.72,
        curve: 0.175,
        scallop: 0.039,
        lift: 0.56,
        weight: 1.02,
      },
      rt(-1, {
        width: 0.081,
        offset: -0.177,
        flare: 0.12,
        length: 1.01,
        spread: -0.36,
        lift: 0.56,
      }),
      rt(1, {
        width: 0.081,
        offset: 0.177,
        flare: 0.12,
        length: 1.01,
        spread: 0.458,
        lift: 0.39,
        weight: 0.76,
      }),
    ],
  },
  greatsword: {
    cloth: 2372708,
    trim: 16174981,
    motif: 'crown',
    height: 0.052,
    stole: !0,
    panels: [
      {
        width: 0.499,
        flare: 0.94,
        length: 1.315,
        bias: -0.14,
        curve: 0.195,
        slit: 0.065,
        lift: 0.32,
        weight: 1.07,
      },
      gt({
        width: 0.49,
        flare: 0.69,
        length: 0.51,
        bias: 0.141,
        weight: 1.4,
      }),
      rt(-1, {
        length: 1.04,
        spread: -0.45,
        width: 0.17,
        flare: 0.2,
        weight: 0.93,
        lift: 0.56,
      }),
    ],
  },
  spear: {
    cloth: 943439,
    trim: 16764785,
    motif: 'lily',
    height: 0.055,
    panels: [
      {
        width: 0.23,
        flare: 0.49,
        offset: -0.133,
        length: 1.09,
        spread: -0.273,
        split: 0.133,
        bias: -0.14,
        curve: 0.11,
        lift: 0.35,
      },
      gt({
        width: 0.235,
        flare: 0.38,
        offset: -0.122,
        spread: -0.135,
        bias: 0.05,
        length: 0.39,
        lift: 0.61,
      }),
      rt(-1, {
        width: 0.14,
        flare: 0.209,
        length: 1.31,
        spread: -0.399,
        lift: 0.55,
      }),
    ],
  },
  hammer: {
    cloth: 7612440,
    trim: 14390086,
    motif: 'forge',
    height: 0.074,
    panels: [
      {
        width: 0.5,
        flare: 1.1,
        length: 1.18,
        slit: 0.145,
        torn: 0.14,
        lift: 0.26,
        weight: 1.34,
      },
      gt({
        width: 0.532,
        flare: 0.811,
        length: 0.472,
        weight: 1.44,
        torn: 0.082,
      }),
    ],
  },
}
function Ro(n) {
  return Vo[n] ?? Vo.nodachi
}
function jo(n, o, r) {
  n.push(o, o + 1, o + r, o + 1, o + r + 1, o + r)
}
function hs(n, o, r, a) {
  for (let index = 0; index <= 14; index++) {
    let i = index / 14
    for (let index2 = 0; index2 < 37; index2++) {
      let l = index2 / 36,
        angle = (l - 0.5) * qo,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        d = 0.018 * Math.sin(i * Math.PI * 5.65 + 2.83 * sine + 1.04 * cosine) + 0.006 * Math.sin(7 * angle + i * 5),
        m = n.height - i * (n.height + 0.071 + 0.045 * Math.abs(cosine)),
        g = 0.025 * sine + 0.015 * Math.sin(angle * 3 + i * 3),
        w = Math.pow(i, 0.77),
        y = 0.112 + (n.stole ? 0.075 : 0.189) * w + d,
        x = 0.101 + (n.stole ? 0.06 : 0.132) * w + d
      ;(index2 < 36 && index < 14 && jo(a, o.length / 3, 37),
        o.push(sine * y, m + g + (n.stole ? 0.037 * sine * i : 0), x * cosine + 0.015),
        r.push(l, 0.765 + 0.233 * i))
    }
  }
}
function ms(n, o, r, a, t, e) {
  let {
      width,
      flare,
      length,
      offset = 0,
      spread = 0,
      lift,
      split = 0,
      curve = 0,
      torn = 0,
      slit = 0,
      bias = 0,
      scallop = 0,
      secondary = !1,
      weight = 1,
      minClearance = 0,
    } = n,
    M = width < 0.2,
    columns = M ? 5 : width < 0.3 ? 11 : 21,
    k = Math.max(8, Math.ceil(length * 14)),
    z = o.length / 3,
    P = z + columns,
    C = columns * 3
  function A(S, _, F) {
    let I = o[S] - o[_],
      j = o[S + 1] - o[_ + 1],
      q = o[S + 2] - o[_ + 2],
      W = _ < P * 3 ? 0 : F * 0.5
    t.push(S, _, Math.hypot(I, j, q), F - W, W)
  }
  for (let index = 0; index < columns; index++) {
    let _ = index / (columns - 1),
      F = 2 * _ - 1,
      I = torn * (0.63 * Math.sin(index * 73.15) ** 4 + 0.37 * Math.cos(index * 37.88) ** 4),
      j = Math.abs(Math.sin(F * Math.PI * 3)),
      q = curve * F * F + split * (1 - Math.abs(F)) + I + bias * F + slit * Math.sin(F * Math.PI) ** 6 + scallop * j,
      W = q > 0 ? Math.min(3, (0.72 * length) / q) : 3,
      E = M ? 1 : width < 0.3 ? 2 : 3.5
    for (let index2 = 0; index2 < k; index2++) {
      let D = index2 / (k - 1),
        U = (z + index2 * columns + index) * 3,
        angle = qo * E * _ + 0.48 * Math.sin(4.1 * D + 3 * F),
        J = (M ? 0.013 : 0.033) * (0.78 + 0.66 * D) * (Math.cos(angle) + 0.32 * Math.sin(1.8 * angle + 4 * D)),
        at = D - (q / length) * D ** W
      ;((o[U] = offset + spread * at + F * (width + (flare - width) * at) * 0.5), (o[U + 1] = -0.019 - 0.024 * F * F - length * at))
      let _t = index2 === 0 && (e || M) ? 0.087 + 0.22 * minClearance - 0.11 * Math.abs(o[U]) : 0.168 + minClearance
      ;((o[U + 2] = _t + J - (M ? 0.012 : 0.062) * F * F),
        (r[(U / 3) * 2] = secondary ? 1 + _ : _),
        (r[(U / 3) * 2 + 1] = 0.742 * D),
        index < columns - 1 && index2 < k - 1 && jo(a, U / 3, columns))
    }
  }
  for (let index3 = 1; index3 < k; index3++)
    for (let index4 = 0; index4 < columns; index4++) {
      let F = (z + index3 * columns + index4) * 3
      ;(A(F, F - C, 0.96),
        index4 > 0 && A(F, F - 3, 0.86),
        index4 > 1 && A(F, F - 6, 0.27),
        index4 > 0 && A(F, F - C - 3, 0.29),
        index4 < columns - 1 && A(F, F - C + 3, 0.29),
        index3 >= 2 && A(F, F - C * 2, 0.33))
    }
  return {
    start: z,
    columns,
    rows: k,
    spread,
    lift,
    weight,
    minClearance,
  }
}
function Bo(n) {
  let o = [],
    r = [],
    a = [],
    t = []
  n.collar !== !1 && hs(n, o, r, a)
  let collarSize = o.length,
    c = n.stole || n.collar === !1
  return {
    panels: n.panels.map((panel) => ms(panel, o, r, a, t, c)),
    index: a,
    uv: r,
    collarSize,
    rest: new Float32Array(o),
    constraints: new Float32Array(t),
  }
}
var { clamp: clamp2 } = R,
  No = [
    ['pelvis', 'neck_01', 0.19],
    ['neck_01', 'head', 0.135],
    ['thigh_l', 'calf_l', 0.14],
    ['thigh_r', 'calf_r', 0.14],
    ['calf_l', 'foot_l', 0.107],
    ['calf_r', 'foot_r', 0.107],
    ['upperarm_l', 'lowerarm_l', 0.106],
    ['upperarm_r', 'lowerarm_r', 0.106],
  ],
  Wo = [...new Set(No.flatMap(([n, o]) => [n, o]))]
function ds(n) {
  let matrix4 = new Matrix4(),
    r = {},
    a = Wo.map((t) => {
      let objectByName = n.getObjectByName(t)
      if (!objectByName) throw new Error('Missing garment joint ' + t)
      return ((r[t] = new Vector3()), objectByName)
    })
  return () => {
    ;(n.updateWorldMatrix(!0, !0), n.parent ? matrix4.copy(n.parent.matrixWorld).invert() : matrix4.identity())
    for (let index = 0; index < a.length; index++) r[Wo[index]].setFromMatrixPosition(a[index].matrixWorld).applyMatrix4(matrix4)
    return r
  }
}
function gs(n, o, position, position2, t) {
  let e = position2.x - position.x,
    c = position2.y - position.y,
    i = position2.z - position.z,
    s = 1 / Math.max(1e-7, e * e + c * c + i * i),
    l = t * t,
    f = Math.min(position.y, position2.y) - t,
    u = Math.max(position.y, position2.y) + t,
    p = Math.min(position.z, position2.z) - t,
    h = Math.max(position.z, position2.z) + t
  for (let d = o; d < n.length; d += 3) {
    if (n[d + 1] < f || n[d + 1] > u || n[d + 2] < p || n[d + 2] > h) continue
    let m = n[d] - position.x,
      g = n[d + 1] - position.y,
      w = n[d + 2] - position.z,
      y = clamp2((m * e + g * c + w * i) * s, 0, 1),
      x = m - y * e,
      b = g - y * c,
      M = w - y * i,
      v = x * x + b * b + M * M
    if (v >= l) continue
    let k = t / Math.sqrt(v + 1e-10) - 1
    ;((n[d] += x * k), (n[d + 1] += b * k), (n[d + 2] += M * k))
  }
}
function ws(n, o) {
  for (let r = 0; r < o.length; r += 5) {
    let a = o[r],
      t = o[r + 1],
      e = n[t] - n[a],
      c = n[t + 1] - n[a + 1],
      i = n[t + 2] - n[a + 2],
      s = 1 - o[r + 2] / Math.sqrt(1e-10 + e * e + c * c + i * i),
      l = s * o[r + 3],
      f = s * o[r + 4]
    ;((n[a] += e * l),
      (n[a + 1] += c * l),
      (n[a + 2] += i * l),
      (n[t] -= e * f),
      (n[t + 1] -= c * f),
      (n[t + 2] -= i * f))
  }
}
function ys() {
  let vector3 = new Vector3(),
    vector33 = new Vector3(),
    r = {
      impulse: vector33,
      draft: 0,
      sway: 0,
    }
  return function (t, e, angle, position, position2, l) {
    let f = clamp2(Number.isFinite(t.velocityX) ? t.velocityX : 0, -14, 14),
      u = clamp2(Number.isFinite(t.verticalSpeed) ? t.verticalSpeed : 0, -16, 16),
      p = clamp2(Number.isFinite(t.velocityZ) ? t.velocityZ : t.speed || 0, -14, 14),
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      m = vector3.x * cosine - vector3.z * sine,
      g = vector3.z * cosine + vector3.x * sine
    l
      ? (vector3.set(f, u, p), vector33.set(0, 0, 0))
      : (vector33.set(m - f, vector3.y - u, g - p).multiplyScalar(1 - Math.exp(-32 * e)), vector3.set(m, vector3.y, g).sub(vector33))
    let w = -(f * position.x + p * position.z),
      y = -(f * position2.x + p * position2.z),
      x = clamp2(angle / Math.max(e, 0.001) / 7, -1, 1)
    return (
      (r.draft = clamp2((Math.hypot(f, p) * 0.58 + y * 0.48) / 9 - u * 0.075, -0.4, 1.42)),
      (r.sway = clamp2(w / 8, -1, 1) * 0.88 + x * 0.48),
      r
    )
  }
}
function xs(n, o, r, a, t) {
  let { start, columns, rows, weight = 1, lift, spread } = n,
    { side, up: position, back, trail } = t,
    m = columns * 3,
    float32Array = new Float32Array(rows * 2),
    w = spread * 3.8 + start * 0.007,
    y = (0.13 + 0.14 * weight) / rows,
    x = 1 / Math.sqrt(weight)
  return function (M, v, k, z, P) {
    let C = P ? 1 : z / (z + y),
      draft = M.draft,
      sway = M.sway
    for (let index = 1; index < rows; index++) {
      let F = index / (rows - 1),
        I = index * 2
      ;((draft = float32Array[I] + (draft - float32Array[I]) * C), (sway = float32Array[I + 1] + (sway - float32Array[I + 1]) * C), (float32Array[I] = draft), (float32Array[I + 1] = sway))
      let j = (0.52 + F * 0.66) * x,
        sine = Math.sin(3.6 * k - 5.5 * F + w),
        sine2 = Math.sin(7.4 * k - 9.2 * F - w),
        E = j * (0.21 * sine + 0.15 * sine2),
        O = lift + 0.78 * draft * x + 0.21 - 0.32 * weight * F,
        angle = clamp2(O + E - 0.61 * Math.abs(v), -0.08, 1.77),
        U = sway + j * (0.17 * sine2 - 0.18 * sine),
        sine3 = Math.sin(angle),
        cosine = Math.cos(angle),
        at = F * 0.76,
        wt = (back.x + (trail.x - back.x) * at) * sine3 - position.x * cosine + side.x * U,
        _t = (back.y + (trail.y - back.y) * at) * sine3 - position.y * cosine + side.y * U,
        Gt = (back.z + (trail.z - back.z) * at) * sine3 - position.z * cosine + side.z * U,
        Ae = 1 / Math.sqrt(1e-8 + wt * wt + _t * _t + Gt * Gt),
        ee = position.x * sine3 + back.x * cosine,
        Vt = position.y * sine3 + back.y * cosine,
        qt = position.z * sine3 + back.z * cosine,
        Yo = 6.2 * k - 8.3 * F + w,
        Zo = 12.8 * k - 14 * F - w,
        Ko = (4.4 + 5.7 * Math.abs(draft) + 3.6 * Math.abs(sway)) * j
      for (let index2 = 0; index2 < columns; index2++) {
        let ft = (start + index * columns + index2) * 3,
          Rt = ft - m,
          oe = (o[Rt + 1] - o[ft + 1]) * Ae,
          Fe = o[ft] - o[Rt],
          Ce = o[ft + 2] - o[Rt + 2],
          re = (index2 * 2) / (columns - 1) - 1,
          en = Math.sin(Yo + re * 3.2) + 0.7 * Math.sin(Zo - re * 5.6),
          Te = oe * en * F * 0.11 * x
        ;((r[ft] = r[Rt] + wt * oe + side.x * Fe + back.x * Ce + ee * Te),
          (r[ft + 1] = r[Rt + 1] + _t * oe + side.y * Fe + back.y * Ce + Vt * Te),
          (r[ft + 2] = r[Rt + 2] + Gt * oe + side.z * Fe + back.z * Ce + qt * Te))
        let Pe = en * (0.6 + re * re) * Ko
        ;((a[ft] = ee * Pe), (a[ft + 1] = Vt * Pe - 5.9 * weight), (a[ft + 2] = qt * Pe))
      }
    }
  }
}
function bs({ rest, collarSize, panels }, a, t) {
  let vector3 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    s = new Vector3(),
    l = new Vector3(),
    f = new Vector3(),
    u = ys(),
    p = {
      side: vector3,
      up: vector33,
      back: vector34,
      trail: f,
    },
    h = panels.map((panel) => xs(panel, rest, a, t, p))
  function d(g, w, y) {
    for (let x = g; x < w; x += 3) {
      let b = rest[x],
        M = rest[x + 1],
        v = rest[x + 2]
      ;((a[x] = s.x + vector3.x * b + vector33.x * M + vector34.x * v),
        (a[x + 1] = Math.max(y, s.y + vector3.y * b + vector33.y * M + vector34.y * v)),
        (a[x + 2] = s.z + vector3.z * b + vector33.z * M + vector34.z * v))
    }
  }
  function m(g, w, y, x, b, M, v) {
    ;(s.copy(g.neck_01),
      vector33.subVectors(s, g.pelvis).normalize(),
      vector3.subVectors(g.upperarm_l, g.upperarm_r).normalize(),
      vector34.crossVectors(vector33, vector3).normalize(),
      vector3.crossVectors(vector34, vector33),
      l.subVectors(g.thigh_l, g.thigh_r).normalize(),
      f.crossVectors(vector33, l).normalize())
    let k = Math.asin(clamp2(f.y, -1, 1)),
      z = u(w, y, x, vector3, vector34, M)
    d(0, collarSize, v)
    for (let index = 0; index < panels.length; index++) {
      let { start, columns } = panels[index]
      ;(d(start * 3, (start + columns) * 3, v), h[index](z, k, b, y, M))
    }
    return z.impulse
  }
  return {
    guide: m,
    back: vector34,
    neck: s,
    side: vector3,
    up: vector33,
  }
}
function Ms({ panels }, o, r) {
  let { neck, side, up: position, back } = r,
    i = 20,
    s = 16,
    l = 16,
    float32Array = new Float32Array(i * s),
    float32Array2 = new Float32Array(i * s),
    p = [...panels].sort((m, g) => m.minClearance - g.minClearance)
  function h(m, g, w) {
    ;((float32Array[m] += w * g), (float32Array2[m] += w))
  }
  function d(m, g, w, y) {
    let x = m[g] + w * (m[g + 1] - m[g]),
      b = m[g + i] + w * (m[g + i + 1] - m[g + i])
    return x + y * (b - x)
  }
  return function (g) {
    ;(float32Array.fill(0), float32Array2.fill(0))
    for (let { start, rows, columns, minClearance } of p) {
      let M = start + Math.min(10, rows) * columns,
        v = minClearance ? start + columns : start
      for (let index = v; index < M; index++) {
        let z = index * 3,
          P = o[z] - neck.x,
          C = o[z + 1] - neck.y,
          A = o[z + 2] - neck.z,
          S = (i - 1) / 2 + l * (side.x * P + side.y * C + side.z * A),
          _ = 3 - l * (position.x * P + position.y * C + position.z * A)
        if (S < 0 || S >= i - 1 || _ < 0 || _ >= s - 1) continue
        let F = Math.floor(S),
          I = Math.floor(_),
          j = I * i + F,
          q = back.x * P + back.y * C + back.z * A,
          W = S - F,
          E = _ - I
        if (!minClearance)
          (h(j, q, (1 - W) * (1 - E)),
            h(j + 1, q, W * (1 - E)),
            h(j + i, q, (1 - W) * E),
            h(j + i + 1, q, W * E))
        else {
          let O = d(float32Array2, j, W, E)
          if (O < 1e-4) continue
          let D = d(float32Array, j, W, E) / O - q + 0.042
          if (D <= 0 || D >= 0.17) continue
          let U = Math.min(D, 0.024, 0.17 - D) * Math.min(O * 2, 1)
          ;((o[z] += back.x * U), (o[z + 1] = Math.max(g, o[z + 1] + back.y * U)), (o[z + 2] += back.z * U))
        }
      }
    }
  }
}
function vs(n, o) {
  let float32Array = new Float32Array(n.rest.length)
  for (let { start, columns, rows, minClearance = 0 } of n.panels)
    for (let index = 1; index < rows; index++) {
      let s = index / (rows - 1)
      for (let index2 = 0; index2 < columns; index2++) {
        let f = (start + index * columns + index2) * 3,
          u = n.rest[(start + index2) * 3 + 1] - n.rest[f + 1],
          p = o ? 0.12 + 0.214 * Math.min(1, u * 1.89) : 0.113 + 0.084 * Math.min(1, u * 2.45)
        ;((float32Array[f] = s), (float32Array[f + 1] = Math.min(0.28 * s + 0.51 * s * s, 0.78 * u)), (float32Array[f + 2] = p + minClearance))
      }
    }
  return float32Array
}
function _s(n, o, r, a) {
  let { collarSize, constraints } = n,
    float32Array = new Float32Array(o.length),
    float32Array2 = new Float32Array(o.length),
    float32Array3 = new Float32Array(o.length),
    l = float32Array2.subarray(0, collarSize),
    f = bs(n, float32Array2, float32Array3),
    { guide, back, neck, up: position } = f,
    m = Ms(n, o, f),
    g = vs(n, r),
    w = Co(n),
    y = 0,
    x = 0,
    b = 0
  function M(k) {
    for (let z = collarSize; z < o.length; z += 3) {
      if (!g[z]) {
        ;((o[z] = float32Array2[z]), (o[z + 1] = float32Array2[z + 1]), (o[z + 2] = float32Array2[z + 2]))
        continue
      }
      let P = float32Array2[z] - o[z],
        C = float32Array2[z + 1] - o[z + 1],
        A = float32Array2[z + 2] - o[z + 2],
        S = g[z + 1],
        _ = P * P + C * C + A * A
      if (_ > S * S) {
        let O = 1 - S / Math.sqrt(_)
        ;((o[z] += P * O), (o[z + 1] += C * O), (o[z + 2] += A * O))
      }
      let F = o[z] - neck.x,
        I = o[z + 1] - neck.y,
        j = o[z + 2] - neck.z,
        q = -(F * position.x + I * position.y + j * position.z),
        W = Math.max(g[z + 2], a?.clearance(q) ?? 0),
        E = Math.min(W, neck.y - k) - (F * back.x + I * back.y + j * back.z)
      ;(E > 0 && ((o[z] += back.x * E), (o[z + 1] += back.y * E), (o[z + 2] += back.z * E)),
        (o[z + 1] = Math.max(k, o[z + 1])))
    }
  }
  function v(k, angle, position2) {
    let cosine = Math.cos(angle),
      sine = Math.sin(angle),
      S = Math.exp(-4.6 * k) * Math.min(2, k / x)
    for (let _ = collarSize; _ < o.length; _ += 3) {
      let F = g[_]
      if (!F) {
        ;((o[_] = float32Array2[_]), (o[_ + 1] = float32Array2[_ + 1]), (o[_ + 2] = float32Array2[_ + 2]))
        continue
      }
      let I = o[_],
        j = o[_ + 1],
        q = o[_ + 2],
        W = I - float32Array[_],
        E = j - float32Array[_ + 1],
        O = q - float32Array[_ + 2],
        D = 21 + 186 * (1 - F) ** 2,
        U = 0.16 + 0.68 * F,
        H = k * U,
        J = (W * cosine - O * sine) * S + H * position2.x,
        at = E * S + H * position2.y,
        wt = (O * cosine + W * sine) * S + H * position2.z
      ;((float32Array[_] = I + (I * (cosine - 1) - q * sine) * U),
        (float32Array[_ + 1] = j),
        (float32Array[_ + 2] = q + (q * (cosine - 1) + I * sine) * U),
        (o[_] = float32Array[_] + clamp2(J, -0.115, 0.115) + ((float32Array2[_] - I) * D + float32Array3[_]) * k * k),
        (o[_ + 1] = j + clamp2(at, -0.115, 0.115) + ((float32Array2[_ + 1] - j) * D + float32Array3[_ + 1]) * k * k),
        (o[_ + 2] = float32Array[_ + 2] + clamp2(wt, -0.115, 0.115) + ((float32Array2[_ + 2] - q) * D + float32Array3[_ + 2]) * k * k))
    }
  }
  return function (z, P, C, A) {
    let S = !x || A.reset || P > 0.16,
      _ = clamp2(P, 0, 1 / 15),
      F = S ? 1 : Math.max(1, Math.ceil(_ * 90 - 1e-7)),
      I = _ / F,
      j = clamp2(C / Math.max(_, 0.001), -4.2, 4.2)
    b = S ? 0 : R.damp(b, j, 19, _)
    let q = b * I,
      W = 0.021 - (Number.isFinite(A.height) ? Math.max(0, A.height) : 0)
    y = S ? 0 : y + _
    let E = guide(z, A, _, b * _, y, S, W)
    ;(a?.update(f, W, z.pelvis), S ? o.set(float32Array2) : o.set(l))
    for (let index = 0; index < F; index++) {
      ;(S || v(I, q, E), E.set(0, 0, 0))
      for (let index2 = 0; index2 < 3; index2++) {
        if ((ws(o, constraints), index2 !== 1)) for (let [U, H, J] of No) gs(o, collarSize, z[U], z[H], J)
        ;(M(W), index2 !== 1 && m(W))
      }
      x = I
    }
    ;(w(o, z, f, W), S && float32Array.set(o))
  }
}
function Eo(n, o, r = {}) {
  let a = Ro(o),
    t = Bo(a),
    mesh = new Mesh(new BufferGeometry(), Ao(a, r))
  ;((mesh.name = 'Class mantle'),
    (mesh.castShadow = mesh.receiveShadow = !0),
    (mesh.frustumCulled = !1),
    (mesh.matrixAutoUpdate = !1),
    n.updateMatrix(),
    mesh.matrix.copy(n.matrix).invert())
  let c = new BufferAttribute(new Float32Array(t.rest.length), 3).setUsage(Ve)
  ;(mesh.geometry.setAttribute('position', c),
    mesh.geometry.setAttribute('normal', new BufferAttribute(new Float32Array(t.rest.length), 3).setUsage(Ve)),
    mesh.geometry.setAttribute('uv', new Z(t.uv, 2)),
    mesh.geometry.setIndex(t.index))
  let i = o === 'nodachi' || o === 'sword-shield' || o === 'greatsword',
    s = Po(n),
    l = _s(t, c.array, i, s),
    f = ds(n),
    u = Io(n)
  function p(d, m = 0, g = {}) {
    !Number.isFinite(d) ||
      (d <= 0 && !g.reset) ||
      (l(g.positions ?? f(), d, Number.isFinite(m) ? m : 0, g),
      (c.needsUpdate = !0),
      mesh.geometry.computeVertexNormals())
  }
  function h() {
    ;(mesh.removeFromParent(),
      s?.dispose(),
      u(),
      mesh.geometry.dispose(),
      mesh.material.map.dispose(),
      mesh.material.dispose())
  }
  return (
    n.add(mesh),
    p(0, 0, {
      reset: !0,
    }),
    {
      update: p,
      dispose: h,
    }
  )
}
function ks(n) {
  let { gait, tracks } = n
  return tracks[gait.walk[0]].weight + tracks[gait.jog[0]].weight + tracks[gait.sprint].weight > 0.6
}
function zs(n, o, r) {
  let a = o.effect?.skill.hits.find((hit) => hit > r),
    t = a == null ? n.firstHit : a - r
  return t > 0 ? Math.min(0.15, Math.max(0.066, t * 0.6)) : 0.066
}
function Lo(n, o, r) {
  let a = {
      serial: 0,
      fade: 1,
    },
    fighter = {},
    e,
    outgoing,
    i
  function s(l, f, u) {
    let motionState = l.motionState,
      delta = motionState?.frozen ? 0 : u,
      free = motionState && !motionState.locked && !motionState.action && f?.full,
      m = free && f.weight > 0.18,
      g = fighter.weapon !== l.weapon || fighter.frame !== motionState,
      w = !g && motionState?.action === 'attack' && fighter.action === 'attack' && motionState.start !== fighter.start && fighter.clip === l.clip
    if (!free || g) e = outgoing = null
    else if (fighter.free)
      e
        ? ((e.time += delta),
          (e.elapsed += delta),
          (e.time >= e.end - e.release || (m && e.elapsed >= e.carry)) &&
            ((outgoing = a.fade === 1 && fighter.weight < 0.05 ? e : null), (e = null)))
        : outgoing && (a.fade === 1 ? (outgoing = null) : (outgoing.time += delta))
    else {
      let M = o(fighter, m && ks(f)),
        v = M && n[M.clip]
      v &&
        v.seconds > M.time + 0.04 &&
        ((e = M),
        M.clip === fighter.clip && (e.time += delta),
        (e.elapsed = 0),
        (e.end = v.seconds),
        (e.release = Math.min(0.2, (v.seconds - M.time) * 0.4)))
    }
    let y = w && l.time < fighter.time,
      x = y && fighter.time - l.time > 0.065
    ;((a.restart = x || (a.recovering && !free && a.clip === l.clip)),
      (a.delta = delta),
      (a.outgoing = outgoing),
      (a.recovering = !!e))
    let b = motionState?.action && r(l.clip, motionState)
    if (
      (free
        ? (a.duration = e?.blend ?? outgoing?.release ?? (m ? 0.16 : 0.24))
        : b
          ? (a.duration = 0.035)
          : fighter.free && motionState?.action && !motionState.locked
            ? (a.duration = zs(motionState, n[l.clip], l.time))
            : (a.duration = 0.066),
      (a.clip = e?.clip ?? l.clip),
      (a.time = e?.time ?? (b ? Math.max(0, l.time - b) : l.time)),
      (a.loop = !e && l.loop),
      (g || l.clip !== fighter.clip || motionState?.action !== 'attack' || w) && (i = null),
      y && !x)
    ) {
      let M = n[l.clip].effect?.skill.hits.find((hit) => hit > fighter.time),
        v = Math.min(M ?? 1 / 0, l.time + 0.12),
        k = l.time - delta
      i = {
        end: v,
        rate: (v - fighter.time) / (v - k),
      }
    }
    return (
      i && l.time < i.end ? (a.time = i.end - (i.end - l.time) * i.rate) : (i = null),
      (fighter.frame = motionState),
      (fighter.free = free),
      (fighter.weight = f?.weight ?? 0),
      (fighter.weapon = l.weapon),
      (fighter.clip = l.clip),
      (fighter.time = l.time),
      (fighter.action = motionState?.action),
      (fighter.start = motionState?.start),
      (fighter.section = motionState?.section),
      (fighter.aerial = motionState?.aerial),
      (fighter.airborne = l.y > 0.001),
      (fighter.locked = motionState?.locked),
      a
    )
  }
  return {
    update: s,
  }
}
var map3 = new Map(Wn.map((n) => [n.id, Dn(n)]))
map3.set('gun-sword', {
  roll: Be.roll.clips,
  dash: Be.dash.clips,
})
map3.set('nodachi', {
  roll: ['roll_combat_f_0'],
})
var set3 = new Set([
    ...Ie,
    'skill_04',
    'parry_l',
    'parry_counter_r',
    'attack_air_to_floor_02_end',
    ...[
      'nodachi_combo_attack_03_01',
      'nodachi_combo_attack_02_04',
      'nodachi_skill_06_stop',
      'gun_sword_combo_attack_01_01',
      'gun_sword_combo_attack_shoot_02',
      'gun_sword_combo_attack_05_02',
      ...Rn,
      'gun_sword_attack_air_to_floor_03_end',
      'gun_sword_aim_the_target_end',
      'gun_sword_skill_01_shoot',
      'gun_sword_parry_counter_attack_l',
      'gun_sword_parry_counter_attack_r',
    ].map(zt),
    ...['bow', 'dual-swords', 'fists', 'staff', 'hammer'].map((n) => map3.get(n).counter),
  ]),
  set4 = new Set(['fists_grz_skill_m', 'staff_combo_attack_02_all', 'spear_buff', 'scythe_combo_attack_04_all'])
function Mt(clip, time, blend = 0.1, carry = 0.1) {
  return {
    clip,
    time,
    blend,
    carry,
  }
}
function Fs(n, o, r) {
  let { action, weapon, clip, time, section, locked, airborne, aerial } = n
  if (locked || action === 'ult' || action === 'hurt') return
  let u = Ln(weapon)
  if (airborne) {
    let m = o && u.jumpToRun
    return u.landing ? Mt(zt(m || u.landing), On(weapon, !!m), 0.095, 0.14) : void 0
  }
  if (!action || aerial) return
  if (action === 'guard' && u.guard) return Mt(zt(u.guard), 0, 0.07)
  let p = map3.get(weapon)
  if (action === 'roll' || action === 'dash') {
    let m = p?.[action]
    return o && u[action] && clip === m?.[0] ? Mt(zt(u[action]), time, 0.08, 0.16) : m?.includes(clip) ? Mt(clip, time) : void 0
  }
  if (action === 'attack') {
    if (clip === 'gun_fire_r' || clip === 'gun_fire_l')
      return Mt(zt(clip === 'gun_fire_r' ? u.shotRight : u.shotLeft), 0, 0.04, 0.16)
    let m = Nn(weapon)
    if (section < m.length && !r[clip]?.effect?.skill?.skipReturn) {
      let g = m[section]
      return g && Mt(zt(g), En(weapon)[section], 0.15, 0.16)
    }
  }
  let h = r[clip]
  if (set3.has(clip)) return Mt(clip, time)
  let skill = h?.effect?.skill
  if (skill && skill.hits.at(-1) <= time && !set4.has(h.id)) return Mt(clip, time)
}
function Cs(n, fighter) {
  return n !== Ie[0] || fighter.action !== 'attack' || fighter.elapsed >= fighter.firstHit
    ? 0
    : fighter.offset * (1 - smoothStep01(fighter.elapsed / fighter.firstHit))
}
var Oo = (n) => Lo(n, (o, r) => Fs(o, r, n), Cs)
var Ts = new fe(),
  Ps = {
    plume: [
      [0, 1, 'gold'],
      [0.16, 0.78, 'silk'],
      [0.76, 0.56, 'gold'],
      [1, 0],
    ],
    quill: [
      [0, 1, 'ice'],
      [0.19, 0.93, 'ebony'],
      [0.62, 0.64, 'silver'],
      [1, 0],
    ],
    crown: [
      [0, 1, 'gold'],
      [0.64, 0.64, 'silver'],
      [1, 0],
    ],
    aurora: [
      [0, 1, 'opal'],
      [0.17, 0.98, 'ebony'],
      [0.32, 0.8, 'gold'],
      [0.39, 0.87, 'silver'],
      [0.71, 0.7, 'pearl'],
      [1, 0],
    ],
  }
function Je(n) {
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new Z(n, 3)), bufferGeometry.computeVertexNormals(), bufferGeometry)
}
function st(n, o = !1) {
  function r(i, s) {
    ;(o && s.rotateY(-Math.PI / 2), n(i, s))
  }
  function a(i, s, l, f, u, p, h, d = 0) {
    r(i, Ts.clone().scale(u, p, h).rotateZ(d).translate(s, l, f))
  }
  function t(i, s, l, f, u, p = 1) {
    r('gold', new kt(f, u, 4, 24).scale(1, p, 1).translate(i, s, l))
  }
  function e(i, s) {
    let l = typeof i == 'string' ? Ps[i] : i,
      map = new Map(),
      u = s.map(([p, h, d, m, g = 0], index) => {
        let y = s[Math.max(0, index - 1)],
          x = s[Math.min(s.length - 1, index + 1)],
          angle = Math.atan2(y[0] - x[0], x[1] - y[1]),
          M = d * Math.cos(angle),
          v = d * Math.sin(angle)
        return ([k, z], P, C) => [p + P * k * M, h + P * k * v, g + C * z * m]
      })
    for (let index = 1; index < l.length; index++) {
      let h = l[index - 1],
        d = l[index],
        m = h[2]
      map.has(m) || map.set(m, [])
      let g = map.get(m)
      for (let w of [-1, 1])
        for (let y of [-1, 1]) {
          let x = u[0](h, w, y),
            b = u[0](d, w, y)
          for (let index2 = 1; index2 < u.length; index2++) {
            let v = u[index2](d, w, y),
              k = u[index2](h, w, y)
            ;(w === y
              ? g.push(...x, ...b, ...v, ...v, ...k, ...x)
              : g.push(...x, ...k, ...v, ...v, ...b, ...x),
              (x = k),
              (b = v))
          }
        }
    }
    for (let [p, h] of map) r(p, Je(h))
  }
  function c(i, s, l = 0, f = 0, u = 0.0105) {
    let p = s - i
    n('ebony', new xt(u, u, p, 10).translate(l, i + p * 0.5, f))
    for (let h of [i, i + 0.014, s - 0.014, s])
      n('gold', new xt(u * 1.26, u * 1.26, 0.007, 10).translate(l, h, f))
  }
  return {
    ribbon: e,
    gem: a,
    hoop: t,
    binding: c,
  }
}
var lt = [-1, 1],
  Dt = [
    [0, 1, 'gold'],
    [1, 0],
  ],
  vt = [
    [0, 1, 'ebony'],
    [0.47, 0.84, 'bronze'],
    [0.69, 0.92, 'gold'],
    [1, 0],
  ],
  $e = [
    [0, 1, 'opal'],
    [1, 0],
  ],
  Is = [
    [0, 1, 'scarlet'],
    [0.68, 0.52, 'bronze'],
    [1, 0],
  ]
function Se(n, o) {
  for (let index = 1; index < o.length; index++) {
    let [a, t, e] = o[index - 1],
      [c, i] = o[index]
    n(e, new xt(i, t, c - a, 8, 1, !0).translate(0, (a + c) / 2, 0))
  }
}
function Do(n, o, r, a, t, e) {
  let c = [],
    i = e * 10,
    s = a * 0.52
  function l(u) {
    let angle = (u * Math.PI) / 5,
      h = o + ((r - o) * u) / i,
      d = (m, g) => [m * Math.cos(angle), h + g, -m * Math.sin(angle)]
    return [d(0.89 * a, -s), d(1.22 * a, 0), d(0.89 * a, s)]
  }
  let f = l(0)
  for (let index = 1; index <= i; index++) {
    let p = l(index)
    for (let index2 = 0; index2 < 2; index2++) c.push(...f[index2], ...p[index2], ...p[index2 + 1], ...f[index2], ...p[index2 + 1], ...f[index2 + 1])
    f = p
  }
  n(t, Je(c))
}
function te(n, o, r, { base, wrap, accent, weight = 1, braided = !1 }) {
  let s = In * weight,
    { gem } = st(n),
    f = r - o,
    u = Math.min(f * 0.16, 0.226),
    p = o + u,
    h = r - u
  ;(Se(n, [
    [o - 0.105, 0, 'gilt'],
    [o - 0.04, s * 2.36, 'bronze'],
    [o - 0.019, s * 2.14, 'gold'],
    [o, s * 2.29, 'ebony'],
    [o + 0.016, s * 1.76, 'gilt'],
    [o + 0.024, s * 1.88, 'iron'],
    [p - 0.024, 1.6 * s, 'gold'],
    [p - 0.013, 1.95 * s, 'bronze'],
    [p + 0.006, s, base],
    [h - 0.006, s, 'bronze'],
    [h + 0.013, 1.95 * s, 'gold'],
    [h + 0.024, s * 1.6, 'iron'],
    [r - 0.024, s * 1.95, 'gilt'],
    [r - 0.016, s * 2.22, 'ebony'],
    [r, s * 1.76, 'gold'],
    [r + 0.02, s * 2.51, 'bronze'],
    [r + 0.042, s * 1.7, 'gold'],
    [r + 0.09, 0],
  ]),
    Do(n, p, h, s, wrap, Math.max(2, Math.round((h - p) * 6))),
    braided && Do(n, h, p, s * 1.04, 'bronze', 5))
  for (let d of lt) {
    gem('ice', 0, o - 0.04, d * s * 1.93, 0.011, 0.027, 0.01)
    for (let m of [o + u / 2, r - u / 2])
      (gem('gilt', 0, m, d * s * 1.71, s * 0.9, u * 0.52, 0.01),
        gem(accent, 0, m, d * (s * 1.71 + 0.005), s * 0.58, u * 0.34, 0.009),
        gem('gilt', d * s * 1.71, m, 0, 0.01, u * 0.52, s * 0.9),
        gem(accent, d * (s * 1.71 + 0.005), m, 0, 0.009, u * 0.34, s * 0.58))
  }
  if (f > 1)
    for (let d of [p * 0.8 + h * 0.2, p * 0.2 + h * 0.8])
      Se(n, [
        [d - 0.038, s, 'gold'],
        [d - 0.021, s * 1.6, 'bronze'],
        [d + 0.021, s * 1.6, 'gilt'],
        [d + 0.038, s],
      ])
}
function Vs(n) {
  let { ribbon, gem } = st(n)
  ;(te(n, -0.46, 0.054, {
    base: 'midnight',
    wrap: 'bronze',
    accent: 'ice',
  }),
    ribbon(
      [
        [0, 0.93, 'midnight'],
        [0.27, 1, 'ebony'],
        [0.45, 0.79, 'iron'],
        [0.66, 0.91, 'silver'],
        [0.85, 0.69, 'blade'],
        [1, 0],
      ],
      [
        [0, 0.092, 0.062, 0.033],
        [0, 0.221, 0.128, 0.043],
        [0, 0.36, 0.11, 0.034],
        [0, 1.057, 0.084, 0.027],
        [0, 1.26, 0.068, 0.024],
        [0, 1.424, 6e-4, 6e-4],
      ],
    ))
  for (let t of lt) {
    ;(ribbon(vt, [
      [0, 0.107, 0.061, 0.042],
      [t * 0.093, 0.118, 0.071, 0.051],
      [t * 0.161, 0.137, 0.041, 0.04],
      [t * 0.188, 0.166, 0.017, 0.019],
      [t * 0.206, 0.214, 0.001, 0.001],
    ]),
      ribbon(vt, [
        [t * 0.116, 0.123, 0.041, 0.046],
        [t * 0.126, 0.187, 0.025, 0.024],
        [t * 0.111, 0.243, 0.016, 0.02],
        [t * 0.078, 0.319, 0.001, 0.001],
      ]),
      ribbon(Dt, [
        [t * 0.066, 0.098, 0.012, 0.026],
        [t * 0.115, 0.061, 0.009, 0.016],
        [t * 0.158, 0.053, 0.001, 0.001],
      ]))
    let e = (c, i) =>
      ribbon(
        c,
        i.map(([s, l, f, u, p]) => [s, l, f, u, t * p]),
      )
    ;(e($e, [
      [0, 0.178, 0.014, 0.011, 0.039],
      [-0.012, 0.325, 0.01, 0.008, 0.036],
      [0.006, 0.424, 0.007, 0.006, 0.033],
      [-0.014, 0.437, 0.005, 0.005, 0.033],
      [0.011, 0.627, 0.007, 0.005, 0.032],
      [-0.01, 0.777, 0.005, 0.005, 0.03],
      [0.006, 0.801, 0.005, 0.005, 0.03],
      [-0.006, 0.965, 0.004, 0.004, 0.028],
      [0, 1.224, 5e-4, 0.001, 0.024],
    ]),
      e($e, [
        [0.006, 0.425, 0.005, 0.004, 0.033],
        [0.046, 0.485, 0.004, 0.005, 0.029],
        [0.062, 0.588, 5e-4, 0.001, 0.031],
      ]),
      e($e, [
        [-0.007, 0.771, 0.004, 0.004, 0.03],
        [-0.039, 0.813, 0.003, 0.003, 0.025],
        [-0.048, 0.877, 5e-4, 0.001, 0.026],
      ]))
    for (let c of lt)
      e(Dt, [
        [0, 0.14, 0.019, 0.017, 0.038],
        [0.071 * c, 0.215, 0.015, 0.011, 0.042],
        [0.052 * c, 0.292, 0.008, 0.008, 0.034],
        [0.017 * c, 0.411, 0.001, 0.001, 0.035],
      ])
    ;(gem('gold', 0, 0.125, t * 0.048, 0.096, 0.117, 0.037),
      gem('midnight', 0, 0.125, t * 0.062, 0.075, 0.087, 0.033),
      gem('opal', 0, 0.125, t * 0.075, 0.043, 0.057, 0.035),
      gem('ice', 0, 0.125, t * 0.097, 0.013, 0.031, 0.017))
  }
}
function qs(n) {
  let { ribbon, gem } = st(n, !0)
  ;(te(n, -1.02, 0.838, {
    base: 'ebony',
    wrap: 'iron',
    accent: 'jade',
  }),
    ribbon(
      [
        [0, 1, 'ebony'],
        [0.27, 0.91, 'iron'],
        [0.38, 0.89, 'silver'],
        [0.44, 0.86, 'jade'],
        [0.81, 0.5, 'opal'],
        [1, 0],
      ],
      [
        [-0.162, 0.929, 0.001, 0.001],
        [-0.088, 1.015, 0.053, 0.037],
        [0.028, 1.067, 0.102, 0.058],
        [0.164, 1.058, 0.094, 0.045],
        [0.362, 1.012, 0.081, 0.037],
        [0.537, 0.942, 0.069, 0.031],
        [0.698, 0.828, 0.054, 0.024],
        [0.841, 0.689, 0.038, 0.017],
        [0.971, 0.516, 6e-4, 6e-4],
      ],
    ))
  for (let index = 0; index < 3; index++) {
    let e = 0.045 + 0.124 * index,
      c = 1.096 - 0.027 * index
    ribbon(vt, [
      [e, c, 0.042, 0.048],
      [e + 0.053, c + 0.051, 0.022, 0.022],
      [e + 0.093, c + 0.103 - 0.019 * index, 5e-4, 5e-4],
    ])
  }
  ribbon(vt, [
    [-0.05, 0.907, 0.002, 0.002],
    [-0.008, 0.975, 0.062, 0.061],
    [0.081, 1.004, 0.047, 0.055],
    [0.154, 0.979, 0.021, 0.028],
    [0.193, 0.914, 0.001, 0.001],
  ])
  for (let t of lt) {
    ribbon(vt, [
      [0, 0.831, 0.019, 0.021],
      [t * 0.039, 0.911, 0.032, 0.028],
      [t * 0.084, 0.974, 0.032, 0.031],
      [t * 0.165, 1.014, 0.001, 0.001],
    ])
    for (let index2 = 0; index2 < 3; index2++) {
      let c = 0.751 + 0.072 * index2
      ribbon(vt, [
        [0, c, 0.011, 0.018],
        [t * 0.023, c + 0.047, 0.017, 0.019],
        [t * (0.048 + index2 * 0.013), c + 0.066, 0.001, 0.001],
      ])
    }
    for (let index3 = 0; index3 < 3; index3++) {
      let c = 0.113 + index3 * 0.113,
        i = 1.007 - index3 * 0.023,
        s = (0.041 - index3 * 0.006) * t
      ribbon(Dt, [
        [c, i, 0.012, 0.008, s],
        [c + 0.022, i + 0.054, 0.009, 0.008, s],
        [c + 0.083, i + 0.087, 0.001, 0.001, s],
      ])
    }
    ;(gem('gold', 0, 1.037, t * 0.06, 0.065, 0.104, 0.031),
      gem('ebony', 0, 1.037, t * 0.073, 0.054, 0.084, 0.027),
      gem('opal', 0, 1.033, t * 0.089, 0.023, 0.058, 0.022))
  }
}
function Rs(n) {
  let { ribbon, gem } = st(n),
    a = 1.018
  te(n, -0.78, 0.743, {
    base: 'amethyst',
    wrap: 'gilt',
    accent: 'nebula',
    braided: !0,
  })
  let t = [
    [0, 1, 'gold'],
    [0.19, 0.78, 'amethyst'],
    [0.63, 0.67, 'gold'],
    [1, 0],
  ]
  for (let e of lt)
    (ribbon(t, [
      [0, 0.68, 0.001, 0.001],
      [e * 0.024, 0.786, 0.031, 0.025],
      [e * 0.062, 0.849, 0.025, 0.021],
      [e * 0.123, 0.893, 0.018, 0.013],
      [e * 0.155, 0.965, 0.001, 0.001],
    ]),
      ribbon(Dt, [
        [0, 0.692, 0.008, 0.022],
        [e * 0.03, 0.64, 0.006, 0.009],
        [0, 0.576, 0.001, 0.017],
      ]),
      gem('gold', e * 0.083, 0.841, 0, 0.004, 0.053, 0.004),
      gem('amethyst', e * 0.083, 0.777, 0, 0.018, 0.045, 0.018),
      gem('ice', e * 0.083, 0.771, 0, 0.009, 0.032, 0.021),
      gem('gold', 0, 0.831, 0.018 * e, 0.038, 0.061, 0.016),
      gem('amethyst', 0, 0.831, 0.025 * e, 0.029, 0.049, 0.021),
      gem('opal', 0, 0.831, 0.041 * e, 0.01, 0.027, 0.012))
  n('nebula', new yn(0.103, 1).translate(0, a, 0))
  for (let e of lt)
    (gem('ice', 0, a, e * 0.097, 0.015, 0.086, 0.018),
      gem('ice', 0, a, e * 0.095, 0.065, 0.013, 0.015),
      gem('opal', 0, a, e * 0.104, 0.026, 0.028, 0.014),
      gem('ice', e * 0.097, a, 0, 0.016, 0.078, 0.014),
      gem('opal', e * 0.097, a, 0, 0.017, 0.012, 0.065))
  for (let [e, c, i, s, l] of [
    [0.161, 0.009, 0, 0, 'gold'],
    [0.178, 0.006, 1.32, 0.46, 'gold'],
    [0.211, 0.0045, 1.13, -0.63, 'gold'],
    [0.101, 0.004, -0.49, -0.56, 'ice'],
  ])
    n(l, new kt(e, c, 4, 20).rotateX(i).rotateZ(s).translate(0, a, 0))
  for (let index = 0; index < 8; index++) {
    let angle = (Math.PI * index) / 4,
      i = Math.sin(angle) * 0.161,
      s = a + Math.cos(angle) * 0.161
    ;(gem('gold', i, s, 0, 0.023, index ? 0.034 : 0.067, 0.017, -angle),
      gem('opal', i, s, 0, 0.009, index ? 0.018 : 0.033, 0.022, -angle))
  }
}
function js(n) {
  let { ribbon, gem } = st(n)
  ;(te(n, -0.81, 0.962, {
    base: 'silk',
    wrap: 'gold',
    accent: 'scarlet',
    braided: !0,
  }),
    ribbon(
      [
        [0, 1, 'gold'],
        [0.12, 0.88, 'silk'],
        [0.43, 0.67, 'gold'],
        [0.51, 0.71, 'steel'],
        [0.74, 0.48, 'blade'],
        [1, 0],
      ],
      [
        [0, 1.026, 0.014, 0.019],
        [0, 1.174, 0.049, 0.037],
        [0, 1.285, 0.082, 0.038],
        [0, 1.371, 0.046, 0.029],
        [0, 1.466, 0.021, 0.018],
        [0, 1.577, 5e-4, 5e-4],
      ],
    ),
    Se(n, [
      [1.01, 0.026, 'gold'],
      [1.037, 0.041, 'scarlet'],
      [1.065, 0.039, 'gold'],
      [1.094, 0.018],
    ]))
  for (let t of lt)
    (ribbon(vt, [
      [0, 1.078, 0.019, 0.024],
      [t * 0.04, 1.145, 0.024, 0.021],
      [t * 0.085, 1.177, 0.016, 0.018],
      [t * 0.131, 1.173, 0.001, 0.001],
    ]),
      ribbon(vt, [
        [t * 0.047, 1.162, 0.017, 0.024],
        [t * 0.046, 1.22, 0.016, 0.022],
        [t * 0.081, 1.274, 0.017, 0.019],
        [t * 0.112, 1.285, 0.001, 0.001],
      ]),
      gem('gold', 0, 1.218, t * 0.039, 0.051, 0.112, 0.026),
      gem('scarlet', 0, 1.218, t * 0.048, 0.039, 0.086, 0.028),
      gem('opal', 0, 1.218, t * 0.067, 0.019, 0.049, 0.018),
      ribbon(Is, [
        [t * 0.012, 1.046, 0.016, 0.019, 0],
        [t * 0.055, 0.986, 0.03, 0.016, -0.013],
        [t * 0.068, 0.912, 0.028, 0.015, -0.055],
        [t * 0.057, 0.836, 0.021, 0.01, -0.126],
        [t * 0.041, 0.764 + 0.03 * t, 0.011, 0.009, -0.166],
        [t * 0.087, 0.686 + 0.05 * t, 0.001, 0.001, -0.187],
      ]),
      ribbon(Dt, [
        [0, 0.969, 0.003, 0.017],
        [t * 0.031, 0.912, 0.011, 0.012],
        [0, 0.869, 0.001, 0.017],
      ]),
      gem('gold', 0, 0.866, t * 0.017, 0.011, 0.052, 0.009),
      gem('silk', 0, 0.865, t * 0.025, 0.007, 0.036, 0.005))
}
function tn(n, o, r, depth) {
  let t = n * 0.5,
    e = o * 0.5,
    c = [
      new Vector2(t - r, e),
      new Vector2(t, e - r),
      new Vector2(t, r - e),
      new Vector2(t - r, -e),
      new Vector2(r - t, -e),
      new Vector2(-t, r - e),
      new Vector2(-t, e - r),
      new Vector2(r - t, e),
    ]
  return new le(new ce(c), {
    depth,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
  }).translate(0, 0, -0.5 * depth)
}
function Bs(n) {
  let { ribbon, gem } = st(n, !0),
    gem2 = st(n).gem,
    t = 0.898
  ;(te(n, -0.78, 0.634, {
    base: 'hide',
    wrap: 'bronze',
    accent: 'ebony',
    weight: 1.48,
  }),
    Se(n, [
      [0.676, 0.026, 'ebony'],
      [0.709, 0.05, 'gold'],
      [0.734, 0.087, 'iron'],
      [0.805, 0.098],
    ]),
    n('iron', tn(0.286, 0.318, 0.047, 0.518).translate(0, t, 0)))
  for (let e of lt) {
    let c = (i, s, l, f, u) => {
      n(i, tn(s, l, 0.049, f).translate(0, t, e * u))
    }
    ;(c('gold', 0.325, 0.351, 0.063, 0.242),
      c('bronze', 0.33, 0.357, 0.033, 0.244),
      c('iron', 0.295, 0.322, 0.052, 0.293),
      gem2('gold', 0, t, 0.325 * e, 0.072, 0.117, 0.009),
      gem2('ebony', 0, t, 0.333 * e, 0.057, 0.098, 0.011),
      gem2('ice', 0, t, 0.343 * e, 0.025, 0.046, 0.011))
    for (let i of [-0.247, 0.247])
      (gem('gold', i, t, e * 0.171, 0.027, 0.095, 0.016), gem('ice', i, t, e * 0.185, 0.01, 0.057, 0.007))
  }
  for (let [e, c, i, s] of [
    ['gold', 0.367, 0.309, 0.301],
    ['ebony', 0.35, 0.289, 0.314],
  ])
    n(
      e,
      tn(c, i, 0.026, s)
        .rotateY(-Math.PI / 2)
        .translate(0, t, 0),
    )
  for (let e of lt) {
    let c = e * 0.168,
      i = (s) =>
        ribbon(
          Dt,
          s.map(([l, f, u]) => [e * l, t + f, u, 0.013, c]),
        )
    ;(i([
      [-0.132, -0.004, 0.001],
      [-0.109, 0.06, 0.017],
      [-0.064, 0.091, 0.021],
      [0.002, 0.089, 0.018],
      [0.079, 0.043, 0.015],
      [0.094, -0.018, 0.021],
      [0.048, -0.083, 0.025],
      [-0.026, -0.093, 0.016],
      [-0.087, -0.05, 0.017],
      [-0.068, 0.003, 0.012],
      [-0.017, 0.029, 0.01],
      [0.032, 0.014, 0.001],
    ]),
      i([
        [-0.12, 0.04, 0.008],
        [-0.075, 0.013, 0.016],
        [-0.009, 0.062, 0.029],
        [0.038, 0.061, 0.009],
        [0.056, 0.039, 0.002],
      ]),
      i([
        [-0.022, 0.079, 0.012],
        [0.069, 0.114, 0.013],
        [0.125, 0.092, 0.001],
      ]),
      i([
        [0.021, 0.069, 0.007],
        [0.098, 0.076, 0.011],
        [0.147, 0.035, 0.001],
      ]),
      i([
        [0.049, -0.075, 0.009],
        [0.116, -0.067, 0.013],
        [0.143, -0.024, 0.001],
      ]))
    for (let s of lt) for (let l of lt) gem('gilt', s * 0.142, t + l * 0.097, c, 0.009, 0.016, 0.009)
    ;(gem('ice', e * -0.04, t + 0.067, e * 0.18, 0.019, 0.009, 0.009, 0.28 * e),
      gem('gold', 0, t - 0.033, e * 0.167, 0.04, 0.039, 0.018),
      gem('opal', 0, t - 0.033, e * 0.178, 0.025, 0.026, 0.017))
  }
}
var Uo = {
  greatsword: Vs,
  scythe: qs,
  spear: js,
  staff: Rs,
  hammer: Bs,
}
var Ws = `{
  vec3 p = vInlay.xyz;
  float grain = p.y + .46 * p.x + .61 * p.z;
  float etch = (abs(p.x) + abs(p.z)) * 26. - abs(p.y) * 13.;
  float span = max(.001, fwidth(etch));
  float inscribed = abs(fract(etch) - .5);
  float incision = 1. - smoothstep(max(0., .043 - .5 * span), .043 + .5 * span, inscribed);
  float pulse = .5 + .5 * cos(3.9 * grain - relicClock * 2.5);
  float flare = pow(max(0., cos(grain * 5. - relicClock * 1.86)), 24.);
  vec3 view = normalize(vViewPosition);
  float fresnel = 1. - clamp(abs(dot(normal, view)), 0., 1.);
  vec3 reflected = reflect(-view, normal);
  float arc = reflected.y + .38 * reflected.x + .4 * sin(grain * 12. + 1.1 * reflected.z);
  float focus = 1. / (1. + 8. * fwidth(arc));
  float glint = focus * exp(-19. * focus * abs(arc - .2)) + .26 * smoothstep(.15, .85, arc);
  float gleam = .09 + glint + fresnel * fresnel * .7;
  float engraved = etching * incision * min(1., .1 / span) * (1. - smoothstep(.26, .68, span));
  float patina = .72 + .28 * sin(24. * grain + 1.7 * reflected.y + .24 * cos(128. * grain));
  vec3 foil = vec3(1.,.56,.17);
  vec3 alloy = outgoingLight * .48 + vColor.rgb * (gleam + .32 * flare);
  alloy *= patina * (1. - .56 * engraved);
  alloy += foil * (glint + .16) * engraved * .31;
  if (sunburst > .5) {
    float r = length(p.xy);
    float a = atan(p.y, p.x);
    float rays = abs(fract(a * 3.81972 + .5) - .5);
    float depth = abs(p.z);
    float relief = smoothstep(.033, .041, depth);
    float band = abs(depth - .024);
    float border = min(band, abs(band - .005));
    float knot = abs(fract((p.y + abs(p.x) * .6) * 15.) - .5);
    float stud = abs(.06 * knot + depth - .018);
    float rings = min(abs(r-.314), abs(r-.271));
    float star = abs(.28 * rays + r - .297);
    float spokes = max(.082*rays, abs(r-.294)-.013);
    float gold = min(min(rings, star), spokes);
    float d = mix(min(border, stud), gold, relief);
    float footprint = max(.001, length(fwidth(p)));
    float line = (1. - smoothstep(.0009, .002 + .52 * footprint, d)) * min(1., .004 / footprint);
    float detail = smoothstep(9. * footprint, 20. * footprint, r);
    float rim = .22 + .71 * smoothstep(.016, .025, depth);
    float face = .8 + .2 * detail * cos(a * 48. + r * 42.);
    alloy *= mix(rim, face, relief);
    alloy += foil * (.55 * gleam + .29) * line;
  }
  float wave = pow(max(0., cos(grain * 19. - relicClock * 4.7)), 6.);
  float hot = vInlay.w * (.74 + 1.3 * pulse + 2.8 * flare + .84 * wave);
  outgoingLight = alloy + relicLight * hot + vec3(.4) * vInlay.w * (wave + flare);
}
#include <opaque_fragment>`
function Ns(relicClock, o, { shield, engraved }) {
  let meshStandardMaterial = new MeshStandardMaterial({
    vertexColors: !0,
    metalness: 0.71,
    roughness: shield ? 0.39 : 0.32,
  })
  return (
    (meshStandardMaterial.userData.shield = shield),
    (meshStandardMaterial.userData.engraved = engraved),
    (meshStandardMaterial.customProgramCacheKey = () => 'solo.relic'),
    (meshStandardMaterial.onBeforeCompile = (material) => {
      ;((material.uniforms.relicClock = relicClock),
        (material.uniforms.etching = {
          value: Number(engraved),
        }),
        (material.uniforms.sunburst = {
          value: Number(shield),
        }),
        (material.uniforms.relicLight = {
          value: new Color(o),
        }),
        (material.vertexShader =
          `attribute float enamel; varying vec4 vInlay;
` +
          material.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
vInlay = vec4(position, enamel);`,
          )),
        (material.fragmentShader =
          `uniform float etching; uniform float sunburst; uniform float relicClock; uniform vec3 relicLight; varying vec4 vInlay;
` + material.fragmentShader.replace('#include <opaque_fragment>', Ws)))
    }),
    meshStandardMaterial
  )
}
function Go(n, o, r, a) {
  let t = {
      gold: new Color(n.trim),
      bronze: new Color(n.trim).multiplyScalar(0.42),
      gilt: new Color(n.trim).multiplyScalar(1.65),
      hide: new Color(5711897),
      jade: new Color(756308),
      nebula: new Color(7878108),
      midnight: new Color(2438235),
      amethyst: new Color(6897085),
      scarlet: new Color(12063029),
      iron: new Color(4673641),
      silver: new Color(8951726),
      steel: new Color(11255e3).lerp(new Color(n.metal), 0.22),
      blade: new Color(15857407),
      pearl: new Color(15529727),
      ebony: new Color(2106681),
      silk: new Color(n.cloth),
      opal: new Color(n.glow),
      ice: new Color(n.glow).multiplyScalar(0.48),
    },
    e = [],
    c = [],
    i = [],
    s = []
  function l(p, geometry) {
    let { position, normal } = geometry.attributes,
      g = geometry.index,
      w = t[p],
      y = p === 'steel' || p === 'blade',
      x =
        {
          opal: 0.9,
          ice: 0.58,
          jade: 0.26,
          nebula: 0.31,
        }[p] ?? 0,
      b = g?.count ?? position.count
    for (let index = 0; index < b; index++) {
      let v = g ? g.getX(index) : index
      ;(e.push(position.getX(v), position.getY(v), position.getZ(v)), c.push(normal.getX(v), normal.getY(v), normal.getZ(v)))
      let k = y ? Math.abs(normal.getY(v)) : 0,
        z = y ? 1.25 + 1.65 * k : 1
      ;(i.push(w.r * z, w.g * z, w.b * z), s.push(x))
    }
    geometry.dispose()
  }
  a(l)
  let bufferGeometry = new BufferGeometry()
  ;(bufferGeometry.setAttribute('position', new Z(e, 3)),
    bufferGeometry.setAttribute('normal', new Z(c, 3)),
    bufferGeometry.setAttribute('color', new Z(i, 3)),
    bufferGeometry.setAttribute('enamel', new Z(s, 1)))
  let mesh = new Mesh(bufferGeometry, Ns(o, n.glow, r))
  return ((mesh.castShadow = mesh.receiveShadow = !0), new Group().add(mesh))
}
var Es = new fe(),
  Ut = [-1, 1]
function Ls(n) {
  return (o, r, a, t, e, c, i, s) => {
    let l = Es.clone()
      .scale(c, Math.hypot(t - r, e - a) / 2, s)
      .rotateZ(Math.atan2(r - t, e - a))
      .translate((r + t) / 2, (a + e) / 2, i)
    n(o, l)
  }
}
function Os(n) {
  let { ribbon, gem, binding } = st(n),
    t = Ls(n),
    e = [
      [0, 0.504],
      [0.144, 0.374],
      [0.337, 0.383],
      [0.36, 0.204],
      [0.326, 0.021],
      [0.257, -0.197],
      [0.149, -0.365],
      [0, -0.53],
    ],
    c = e.concat(
      e
        .slice(1, -1)
        .reverse()
        .map(([s, l]) => [-s, l]),
    )
  function i(s, l, depth, u) {
    let p = new ce(c.map(([h, d]) => new Vector2(l * h, l * d)))
    n(
      s,
      new le(p, {
        depth,
        bevelSize: u,
        bevelThickness: u,
        bevelSegments: 1,
      }).translate(0, 0, -depth / 2),
    )
  }
  ;(binding(-0.16, 0.08, -0.1, -0.134),
    i('gold', 1, 0.048, 0.009),
    i('ebony', 0.951, 0.073, 0.005),
    i('gold', 0.918, 0.078, 0.003),
    i('silk', 0.893, 0.087, 0.003))
  for (let s of Ut)
    (gem('gold', -0.1, -0.04 + s * 0.109, -0.09, 0.043, 0.037, 0.076),
      ribbon('crown', [
        [s * 0.122, -0.347, 0.003, 0.003, 0.049],
        [s * 0.286, -0.075, 0.018, 0.015, 0.054],
        [s * 0.339, 0.173, 0.024, 0.014, 0.056],
        [s * 0.339, 0.382, 0.018, 0.012, 0.052],
        [s * 0.397, 0.456, 0.001, 0.001, 0.05],
      ]),
      gem('ice', s * 0.301, 0.33, 0.05, 0.016, 0.036, 0.014))
  ;(gem('gold', 0, 0.014, 0.049, 0.075, 0.449, 0.048),
    gem('ebony', 0, 0.014, 0.09, 0.113, 0.181, 0.065),
    gem('gold', 0, 0.014, 0.132, 0.065, 0.11, 0.034))
  for (let s of [0.158, 0.304]) n('gold', new kt(s, 0.004, 4, 36).translate(0, 0.014, 0.051))
  for (let index = 0; index < 24; index++) {
    let angle = (Math.PI * index) / 12,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      p = index % 2 ? 0.188 : 0.23
    ;(t(index % 2 ? 'opal' : 'gold', sine * 0.131, 0.014 + cosine * 0.131, sine * p, 0.014 + cosine * p, 0.012, 0.074, 0.009),
      t('gold', sine * 0.218, cosine * 0.218, sine * 0.26, cosine * 0.26, 0.009, -0.052, 0.007))
  }
  for (let s of Ut) {
    for (let index2 = 0; index2 < 5; index2++) {
      let f = s * (0.315 - index2 * 0.023),
        u = 0.377 - index2 * 0.098
      ;(t('gold', s * 0.075, 0.035 - index2 * 0.055, f, u, 0.033, 0.068, 0.016),
        t('silk', s * 0.113, 0.055 - index2 * 0.061, f * 0.98, u - 0.018, 0.019, 0.078, 0.01))
    }
    ;(t('gold', 0.04 * s, 0.086, s * 0.074, 0.327, 0.018, 0.079, 0.014),
      t('gold', 0.058 * s, -0.138, s * 0.126, -0.278, 0.021, 0.055, 0.016))
  }
  ;(t('opal', 0, -0.385, 0, -0.152, 0.015, 0.089, 0.012),
    n('gold', new kt(0.065, 0.009, 5, 16).scale(1, 1.52, 1).translate(0, 0.014, 0.142)))
  for (let index3 = 0; index3 < 8; index3++) {
    let angle2 = (Math.PI * index3) / 4,
      cosine2 = Math.cos(angle2),
      sine2 = Math.sin(angle2)
    t('gold', 0.046 * cosine2, 0.014 + 0.062 * sine2, 0.108 * cosine2, 0.014 + 0.148 * sine2, 0.013, 0.133, 0.013)
  }
  ;(t('silk', 0, -0.061, 0, 0.089, 0.039, 0.158, 0.047), t('opal', 0, -0.023, 0, 0.051, 0.017, 0.194, 0.018))
}
function Ds(n) {
  let { ribbon, gem, hoop, binding } = st(n, !0)
  binding(-0.13, 0.13, 0, 0, 0.014)
  for (let e of Ut) {
    let c = (i, s) =>
      ribbon(
        i,
        s.map(([l, f, u, p]) => [l, e * f, u, p]),
      )
    ;(c('aurora', [
      [0, 0.085, 0.011, 0.013],
      [0.024, 0.171, 0.045, 0.03],
      [0.049, 0.255, 0.059, 0.033],
      [0.042, 0.354, 0.036, 0.023],
      [-0.046, 0.503, 0.04, 0.021],
      [-0.158, 0.648, 0.024, 0.019],
      [-0.213, 0.75, 0.032, 0.022],
      [-0.201, 0.835, 0.018, 0.014],
      [-0.135, 0.932, 0.001, 0.001],
    ]),
      c('plume', [
        [-0.004, 0.108, 0.01, 0.012],
        [-0.042, 0.213, 0.029, 0.021],
        [-0.037, 0.324, 0.02, 0.016],
        [-0.066, 0.469, 0.013, 0.011],
        [-0.164, 0.675, 0.002, 0.002],
      ]))
    for (let index = 0; index < 4; index++) {
      let s = 0.045 - 0.037 * index,
        l = 0.161 + 0.086 * index,
        f = 0.189 - 0.02 * index
      c(index % 2 ? 'quill' : 'plume', [
        [s, l, 0.018, 0.012],
        [s + f * 0.58, l + 0.062, 0.037, 0.024],
        [s + f * 0.88, l + 0.147, 0.023, 0.017],
        [s + f, l + 0.246, 0.001, 0.001],
      ])
    }
    ;(c('quill', [
      [-0.16, 0.645, 0.019, 0.015],
      [-0.268, 0.757, 0.021, 0.016],
      [-0.294, 0.829, 0.001, 0.001],
    ]),
      hoop(0.035, e * 0.242, 0, 0.066, 0.007, 1.23),
      gem('gold', 0.035, e * 0.242, 0, 0.047, 0.099, 0.042),
      gem('opal', 0.035, e * 0.242, 0, 0.034, 0.078, 0.062),
      gem('gold', -0.213, e * 0.75, 0, 0.046, 0.049, 0.031),
      gem('ice', -0.213, e * 0.75, 0, 0.028, 0.04, 0.04))
  }
}
function Us(n, o, r) {
  let { ribbon, gem, hoop, binding } = st(n),
    i = o === 'dual-swords',
    s = i ? 0.79 : o === 'gun-sword' ? 1 : 0.72,
    l = r === 'left' ? -1 : 1,
    f = i ? 0.078 * l : 0,
    u = i ? 0.81 : 1
  ;(binding(-0.203, 0.077),
    ribbon('aurora', [
      [0, 0.03, 0.012, 0.012],
      [0, 0.12, 0.066, 0.035],
      [0, 0.21, 0.052, 0.028],
      [f * 0.61, 0.09 + s * 0.44, u * 0.055, 0.021],
      [f * 0.7, 0.09 + s * 0.64, u * 0.05, 0.019],
      [f * 0.47, 0.09 + s * 0.85, u * 0.033, 0.014],
      [0, 0.09 + s, 0.001, 0.001],
    ]))
  for (let p of Ut) {
    let h = i && p !== l,
      d = h ? -0.16 : i ? 0.29 : 0.209
    ;(ribbon(i ? 'quill' : 'plume', [
      [0, 0.107, 0.027, 0.036],
      [p * 0.083, 0.088, 0.039, 0.028],
      [p * 0.141, 0.113 + (h ? -0.074 : 0), 0.024, 0.024],
      [p * 0.205, d, 0.001, 0.001],
    ]),
      ribbon('crown', [
        [0, 0.082, 0.019, 0.028],
        [p * 0.067, 0.139, 0.027, 0.023],
        [p * 0.096, 0.201, 0.02, 0.017],
        [p * 0.087, 0.29, 0.001, 0.001],
      ]),
      gem('gold', 0, 0.21, 0.028 * p, 0.023, 0.074, 0.012),
      gem('ice', 0, 0.19, 0.04 * p, 0.01, 0.042, 0.008),
      hoop(0, 0.106, 0.039 * p, 0.046, 0.006, 1.19))
  }
  ;(n(
    'gold',
    new xt(0.06, 0.06, 0.074, 8)
      .rotateX(Math.PI / 2)
      .scale(1, 1.16, 1)
      .translate(0, 0.106, 0),
  ),
    n(
      'ebony',
      new xt(0.041, 0.041, 0.086, 8)
        .rotateX(Math.PI / 2)
        .scale(1, 1.27, 1)
        .translate(0, 0.106, 0),
    ))
  for (let p of Ut)
    (gem('gold', 0, 0.106, 0.044 * p, 0.034, 0.048, 0.015), gem('opal', 0, 0.106, 0.053 * p, 0.023, 0.035, 0.016))
  ;(gem('gold', 0, -0.209, 0, 0.034, 0.061, 0.034), gem('ice', 0, -0.223, 0, 0.019, 0.046, 0.039))
}
function Gs(n) {
  let { ribbon, gem, hoop, binding } = st(n, !0)
  ;(binding(-0.125, 0.037),
    ribbon('aurora', [
      [-0.096, 0.13, 0.001, 0.001],
      [-0.041, 0.095, 0.041, 0.032],
      [0.058, 0.096, 0.07, 0.043],
      [0.235, 0.107, 0.043, 0.034],
      [0.325, 0.084, 0.042, 0.027],
      [0.468, 0.084, 0.001, 0.001],
    ]))
  for (let index = 0; index < 3; index++) {
    let c = 0.055 + 0.064 * index
    ribbon(index === 2 ? 'quill' : 'plume', [
      [c, 0.112, 0.024, 0.022],
      [c - 0.026, 0.167, 0.038, 0.034],
      [c - 0.079, 0.198, 0.021, 0.02],
      [c - 0.147, 0.267 - index * 0.038, 0.001, 0.001],
    ])
  }
  ribbon('crown', [
    [0.046, 0.07, 0.013, 0.017],
    [0.158, 0.043, 0.02, 0.025],
    [0.283, 0.041, 0.017, 0.013],
    [0.433, 0.008, 0.001, 0.001],
  ])
  for (let e of Ut)
    (hoop(0.07, 0.115, e * 0.037, 0.055, 0.006),
      gem('opal', 0.07, 0.115, e * 0.048, 0.022, 0.042, 0.016),
      gem('ice', 0.235, 0.106, e * 0.03, 0.008, 0.116, 0.009, 1.67))
}
function Qo(n, o, r) {
  let a = he[n]
  if (!a || n === 'gunner' || n === 'nodachi' || n === 'fists') return
  let shield = n === 'sword-shield' && o === 'left',
    e = Uo[n],
    c = Go(
      a,
      r,
      {
        shield,
        engraved: !e,
      },
      (i) => {
        n === 'bow'
          ? Ds(i)
          : shield
            ? Os(i)
            : n === 'gun-sword' && o === 'left'
              ? Gs(i)
              : n === 'dual-swords' || n === 'gun-sword' || n === 'sword-shield'
                ? Us(i, n, o)
                : e(i)
      },
    )
  return (
    o === 'right' && n === 'sword-shield' && (c.rotation.y = -Math.PI / 2),
    o === 'right' && n === 'gun-sword' && (c.rotation.y = Math.PI / 2),
    c
  )
}
var Ho = class extends jn {
  model = Qo
  createMotion = Oo
  #t
  #e
  #n
  constructor(o, sources) {
    ;(super(o), (this.sources = sources))
  }
  #o() {
    let standalone = this.standalone
    return [
      readJson('cast/index').then(
        (r) => (
          standalone &&
            (r.hero.clips = {
              ...r.hero.handClips,
            }),
          r
        ),
      ),
      readBinary(standalone ? 'cast/hands.poses' : 'cast/hero.poses'),
    ]
  }
  preloadCombat() {
    if (this.#t) return this
    let [o, r] = this.#o()
    this.#t = Promise.all([o, r])
    let a = o.then((t) => this.attach(t.hero))
    return (
      (this.#e = a.then(() => this.readTechniques())),
      (this.#n = a.then(() => this.#r())),
      Promise.all([this.#t, this.#e, this.#n]).catch(() => {}),
      this
    )
  }
  loadHero() {
    return this.#t ?? Promise.all(this.#o())
  }
  loadTechniques() {
    return this.#e ?? this.readTechniques()
  }
  load() {
    return this.#n ?? this.#r()
  }
  readTechniques() {
    return super.loadTechniques()
  }
  #r() {
    return super.load(
      Un(Bn.weapons, {
        paired: this.paired,
      }),
    )
  }
}
function Xo(n, o, r = !0) {
  let a = he[o]
  bo(n, a)
  let t = xo(n, o, a),
    e = Mo(n, o, a),
    c = r ? Eo(n, o, a) : null,
    i = wo(n, o)
  return {
    update: c?.update,
    dispose() {
      ;(i?.dispose(), c?.dispose(), e.dispose(), t.dispose())
    },
  }
}
async function mi(weapon, o, r) {
  let a = await (o?.cast.presets() ?? me()),
    t = je(weapon, a),
    e = await ye(t, de(r, o?.outfit, t.textureAliases))
  try {
    let c = Xo(e.root, weapon, !1)
    return {
      weapon,
      root: e.root,
      dispose() {
        ;(c.dispose(), e.dispose())
      },
    }
  } catch (c) {
    throw (e.dispose(), c)
  }
}
function di(n, o, r) {
  return async (a) => {
    let t = await (o?.cast.presets() ?? me())
    return (r?.throwIfAborted(), lo(je(n, t), a, (e) => Xo(e, n), o?.outfit, r))
  }
}
export { Ys as a, ro as b, Ho as c, mi as d, di as e }
