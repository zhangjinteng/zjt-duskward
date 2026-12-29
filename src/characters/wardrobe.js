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
  Gc as et,
  Hc as X,
  He as xn,
  Ic as T,
  Jb as pn,
  Jd as xt,
  Lc as hn,
  Ma as ln,
  Nd as ie,
  Od as ce,
  Pd as le,
  Qc as Y,
  Qd as yn,
  Rd as fe,
  Tc as ae,
  Vc as V,
  Wd as kt,
  Yc as mn,
  Zc as qe,
  ad as dn,
  ae as nt,
  be as Qt,
  dd as Z,
  fd as it,
  ia as sn,
  j as ut,
  m as rn,
  nc as Ve,
  nd as yt,
  oa as an,
  od as gn,
  qa as cn,
  qd as wn,
  qe as ue,
  yb as fn,
} from '../vendor/three-webgl.js'
import { smoothStep01 } from '../combat/unit.js'
import { angleDelta } from '../animation/idle.js'
import { fetchAsset, loadTexture, readJson, readBinary } from '../core/assets.ts'
import { weaponLook } from '../config/rules.js'
var Qn = '/wardrobe/maps/presets.json'
async function me() {
  let n = await fetchAsset(Qn)
  if (!n.ok) throw new Error('Class appearance unavailable')
  return n.json()
}
function Ys() {
  let n = Gn(),
    o = Gn()
  return {
    cast: n,
    outfit: o,
    has(r) {
      let a = r.startsWith('/assets/') && r.endsWith('.pack') ? r.slice(8, -5) : r
      return n.has(a) || o.has(a)
    },
    clear() {
      ;(n.clear(), o.clear())
    },
  }
}
function Gn() {
  let n = new Map(),
    o = new ue()
  function r(a, t) {
    if (!n.has(a)) {
      let e = t(a).catch((c) => {
        throw (n.get(a) === e && n.delete(a), c)
      })
      n.set(a, e)
    }
    return n.get(a)
  }
  return {
    has: (a) => n.has(a),
    presets: () => r(Qn, me),
    readRig: (a) => r(a, readBinary),
    async texture(a) {
      let t = await r(a, async (c) => (await loadTexture(o, c)).image),
        e = new hn(t)
      return ((e.needsUpdate = !0), e)
    },
    clear: () => n.clear(),
  }
}
function Jo(n, o, r) {
  if (n === o)
    return {
      kind: 'outfit',
      key: o,
    }
  if (n.startsWith('hair-accessory-'))
    return {
      kind: 'accessory',
      key: n,
    }
  if (n === 'eyes' || n === 'lashes')
    return {
      kind: n,
      key: r[n],
    }
  if (n === 'cornea')
    return {
      kind: 'cornea',
    }
  if (n.startsWith('hair-') || n === 'beard')
    return {
      kind: 'hair',
      key: n,
    }
  let a = n.split('-')[1]
  if (a === 'face' || a === 'body')
    return {
      kind: r[a].endsWith('-chain') ? 'mail' : 'skin',
      key: r[a],
    }
  throw new Error('Unknown character material ' + n)
}
function $o(n) {
  return n === 'cornea' ? [] : ['outfit', 'skin', 'mail'].includes(n) ? ['color', 'normal', 'orm'] : ['color']
}
function tr(n) {
  let o = new Qt({
    ...n,
    metalness: 0,
    roughness: 0.78,
    specularIntensity: 0.56,
    aoMapIntensity: 0.36,
    normalScale: new et(0.5, 0.5),
  })
  return (
    (o.customProgramCacheKey = () => 'wardrobe-skin'),
    (o.onBeforeCompile = (r) => {
      r.fragmentShader = r.fragmentShader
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
    o
  )
}
function er(n, o) {
  let r = n.color.set(o)
  ;(r.multiplyScalar(2.35 / Math.max(1, r.r * 1.75, r.g * 1.75, r.b * 1.75)),
    n.sheenColor.copy(r).lerp(new V(16773855), 0.24))
}
function nr(n, o, r) {
  let { kind: a } = n
  if (a === 'cornea')
    return new Qt({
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
  if (a === 'eyes')
    return new Qt({
      ...t,
      roughness: 0.38,
      clearcoat: 0.7,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.18,
    })
  let e = {
    side: ut,
    alphaToCoverage: r,
  }
  if (a === 'accessory')
    return new nt({
      ...t,
      ...e,
      alphaTest: 0.35,
      roughness: 0.63,
    })
  if (a === 'lashes')
    return new nt({
      ...t,
      ...e,
      alphaTest: 0.2,
      roughness: 0.84,
    })
  if (a === 'hair')
    return new Qt({
      ...t,
      ...e,
      alphaTest: r ? 0.14 : 0.35,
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
  return a === 'skin'
    ? tr(c)
    : new nt({
        ...c,
        ...e,
        alphaTest: 0.35,
        metalness: 1,
        metalnessMap: o.orm,
        roughness: 0.97,
        aoMapIntensity: 0.75,
        normalScale: new et(0.88, 0.88),
      })
}
function de(n, o, r, a) {
  let t = o ? null : new ue(),
    e = new Map(),
    c = Math.min((n.capabilities ?? n).getMaxAnisotropy(), 4)
  async function i(s, l) {
    a?.throwIfAborted()
    let f = '/wardrobe/maps/' + s + '.webp',
      u = await (o ? o.texture(f) : loadTexture(t, f))
    return (
      l === 'color' && (u.colorSpace = pn),
      (u.flipY = !1),
      (u.wrapS = u.wrapT = sn),
      (u.anisotropy = c),
      u
    )
  }
  return {
    loadRig: o?.loadRig,
    readRig:
      a && o?.readRig
        ? async (s) => {
            let l = await o.readRig(s)
            return (a.throwIfAborted(), l)
          }
        : o?.readRig,
    multisample:
      n.samples != null ? n.samples > 0 : (n.getContext()?.getContextAttributes?.().antialias ?? !1),
    acquire(s, l) {
      let f = s + '-' + l,
        u = r?.[f] ?? f,
        p = e.get(u)
      return (
        p ||
          ((p = {
            name: u,
            ready: i(u, l),
            users: 0,
            uploaded: !1,
          }),
          e.set(u, p)),
        p.users++,
        p
      )
    },
    release(s) {
      --s.users > 0 ||
        (e.delete(s.name),
        s.ready.then(
          (l) => l.dispose(),
          () => {},
        ))
    },
    async upload(s) {
      let l = 0
      for (let f of s) {
        if (f.uploaded) continue
        let u = await f.ready
        ;(l >= 2 ** 21 && (await nextFrame(a), (l = 0)),
          a?.throwIfAborted(),
          n.initTexture(u),
          (l += u.image.width * u.image.height),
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
  let t = new Map(),
    e = []
  n.traverse((i) => {
    i.isMesh && (e.push(i), t.set(i.material.name, null))
  })
  async function c(i) {
    let s = [],
      l = []
    for (let [f, u] of t) {
      let p = Jo(f, o, i)
      ;(u && u.key === p.key) ||
        s.push({
          name: f,
          surface: p,
          previous: u,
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
      for (let { name: f, surface: u, previous: p, entries: h, maps: d } of s) {
        let m = p?.material
        if (m) {
          ;((m.map = d.color),
            d.normal && (m.normalMap = d.normal),
            d.orm && (m.aoMap = m.roughnessMap = d.orm))
          for (let g of p.entries) a.release(g)
        } else ((m = nr(u, d, a.multisample)), (m.name = f), (m.userData.kind = u.kind))
        t.set(f, {
          key: u.key,
          material: m,
          entries: h,
        })
      }
    }
  }
  await c(r)
  for (let i of e) {
    let s = i.material.name
    ;((i.material = t.get(s).material),
      (i.castShadow = !['cornea', 'eyes', 'lashes'].includes(s)),
      (i.receiveShadow = !0),
      (i.frustumCulled = !1))
  }
  return {
    refresh: c,
    style({ hairColor: i, skinColor: s }) {
      for (let { material: l } of t.values())
        (l.userData.kind === 'skin' && l.color.set(s), l.userData.kind === 'hair' && er(l, i))
    },
    dispose() {
      for (let { material: i, entries: s } of t.values()) {
        i.dispose()
        for (let l of s) a.release(l)
      }
    },
  }
}
var { clamp: St } = R,
  At = 1 / 120,
  Ft = 4,
  mt = (n) => (Number.isFinite(n) ? n : 0)
function Xn(n, o, r, a) {
  let t = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    e = new Float64Array(Ft * r),
    c = new Float64Array(e.length),
    i = new Float64Array(Ft),
    s = new Float64Array(Ft),
    l = new Float64Array(r),
    f = new Float64Array(r),
    u = new X(),
    p = 0,
    h = 0,
    d = 0,
    m = 1,
    g = 0,
    w = 0,
    y = 0,
    x = !1
  for (let v of o) {
    let k = St(1.35 - v.panel.length * 0.7, 0.62, 1.23)
    v.flex = k * (0.49 * 0.81 ** v.depth)
  }
  function b(v, k, z, P) {
    let C = v?.positions?.pelvis,
      A = v?.positions?.thigh_l,
      S = v?.positions?.thigh_r,
      _ = mt(A?.x - S?.x),
      F = mt(A?.z - S?.z),
      I = Math.sqrt(_ * _ + F * F),
      j = I > 0.04 ? _ / I : m,
      q = I > 0.04 ? F / I : g,
      W = mt(C?.x),
      E = mt(C?.y),
      O = mt(C?.z)
    if (!P) {
      let D = mt(v?.velocityX) + (0.75 * (W - p)) / k,
        U = mt(v?.velocityZ ?? v?.speed) + (0.75 * (O - d)) / k,
        H = mt(v?.verticalSpeed) + (E - h) / k,
        J = Math.atan2(g * j - m * q, m * j + g * q)
      ;((i[0] = St((D * j + U * q) / 7, -1, 1)),
        (i[1] = St((U * j - D * q) / 7, -1, 1)),
        (i[2] = St((mt(z) + 0.55 * J) / (5 * k), -1, 1)),
        (i[3] = St(-H / 7, -0.25, 1)))
    }
    ;((p = W), (h = E), (d = O), (m = j), (g = q))
  }
  function M(v) {
    let k = Math.min(v, 8 * At)
    for (; k > 0;) {
      let P = Math.min(k, At - y)
      for (let C = 0; C < Ft; C++) s[C] += i[C] * P
      if (((k -= P), (y += P), y < At - 1e-10)) break
      for (let C = 0; C < e.length; C++) {
        let A = C < Ft ? s[C] / At : e[C - Ft]
        ;((c[C] += ((A - e[C]) * 440 - c[C] * 29) * At), (e[C] += c[C] * At))
      }
      ;(s.fill(0), (y = 0), (w += At))
    }
    let z = R.smoothstep(w, 0, 0.28)
    for (let P = 0; P < r; P++) {
      let C = w - P * 0.085
      ;((l[P] = z * (0.102 * Math.sin(C * 2.4) + 0.038 * Math.sin(C * 4.6))),
        (f[P] = z * (0.036 * Math.sin(C * 3.1) + 0.019 * Math.sin(C * 6.8))))
    }
  }
  return function (k, z, P) {
    if (!n.visible || !o.length || !Number.isFinite(k) || k < 0) return
    let C = t?.matches
    if (!k && !P?.reset && !C) return
    let A = !x || P?.reset || k > 0.16 || C
    ;(b(P, k, z, A),
      A ? ((w = y = 0), (x = !0), s.fill(0), c.fill(0), e.fill(0), l.fill(0), f.fill(0)) : M(k),
      a(P))
    for (let S = 0; S < o.length; S++) {
      let {
        bone: _,
        rest: F,
        depth: I,
        pitch: j,
        panel: q,
        reach: W,
        radial: E,
        axis: O,
        outward: D,
        flex: U,
      } = o[S]
      if ((_.quaternion.copy(F), W && q.lift && _.quaternion.multiply(u.setFromAxisAngle(j, q.lift * W)), A))
        continue
      let H = I * Ft,
        J = e[H],
        at = e[H + 1],
        wt = e[H + 2],
        _t = e[H + 3],
        Gt = l[I] * E.z + f[I] * E.x,
        Ae = at * E.x - J * E.z,
        ee = -at * E.z - J * E.x,
        Vt = U * St(Gt + 0.2 * Ae - 0.17 * wt, -0.32, 0.32),
        qt = U * St(0.105 * ee + 0.145 * _t + f[I] * 0.55, -0.025, 0.215)
      ;(u.set(O.x * Vt + D.x * qt, O.y * Vt + D.y * qt, O.z * Vt + D.z * qt, 2).normalize(),
        _.quaternion.multiply(u))
    }
  }
}
var pt = 1 / 120,
  Zn = /_(belt)_(?:(?:back|side)_)?0[2-9](?:_[lr])?$/,
  Kn = /_(cloak|cloth|skirt|jacket|ropes|belt_acs)(?:_(?:skirt|back|side|front|mid))*_\d+(?:_[lr]|_mid)?$/
function Yn(n, o) {
  let r = n.getObjectByName('thigh_' + o),
    a = r?.getObjectByName('calf_' + o)
  if (!a || a.parent !== r) return () => 0
  let t = r.parent.getWorldQuaternion(new X()),
    e = new T()
  function c() {
    return (e.copy(a.position).applyQuaternion(r.quaternion).applyQuaternion(t), Math.atan2(e.z, -e.y))
  }
  let i = c()
  return () => R.clamp(c() - i, -1.1, 1.2)
}
function rr(n, o, r, a) {
  let t = n.name,
    e = o === 'cloak',
    c = n.getWorldPosition(new T()),
    i = c.clone(),
    s = new T()
  n.traverseVisible((x) => {
    !x.isBone || !(Kn.test(x.name) || (a && Zn.test(x.name))) || (x.getWorldPosition(s).y < i.y && i.copy(s))
  })
  let l = !e && Math.abs(r.x) > 0.76 && i.y < 0.6,
    f = !l && (t.includes('_front_') || (!t.includes('_back_') && r.z > 0.42)),
    u = !l && (t.includes('_back_') || r.z < -0.42),
    p = t.includes('_mid_') ? 0 : t.endsWith('_l') ? 1 : t.endsWith('_r') ? -1 : 0,
    h = !e && !n.parent.name.startsWith('thigh_') && o !== 'belt' && o !== 'belt_acs' && o !== 'ropes',
    d = e ? 0.24 : f ? -0.036 : u ? 0.16 : 0.1,
    m = new T(1, 0, l ? Math.sign(r.x) : 0).normalize(),
    g = c.y - i.y,
    w = l ? Math.abs(i.x - c.x) : c.z - i.z,
    y = a && g > 0.3 ? R.clamp(Math.atan2(w, g), 0, 0.55) : 0
  return {
    side: p,
    followsLeg: h,
    front: f,
    back: u,
    wide: l,
    drag: d,
    axis: m,
    hem: i.y,
    lift: 0,
    drape: y,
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
function Jn(n, o, { reactiveCloth: r = !1 } = {}) {
  let a = [],
    t = [],
    e = new Map(),
    c = [],
    i = new X()
  n.traverseVisible((y) => {
    if (!y.isBone || o.has(y.name)) return
    let x = Kn.exec(y.name) || (r && Zn.exec(y.name))
    if (!x || y.name.startsWith('knee_') || (r && x[1] === 'cloak')) return
    let b = e.get(y.parent),
      M = b ? b.depth + 1 : 0,
      v = b?.radial ?? y.getWorldPosition(new T()).setY(0).normalize()
    v.lengthSq() || (v.z = -1)
    let k = y.getWorldQuaternion(new X()).invert(),
      z = v.clone().applyQuaternion(k),
      P = b?.panel ?? rr(y, x[1], v, r),
      C = P.axis.clone().applyQuaternion(k)
    ;(!b && P.followsLeg && c.push(P),
      e.set(y, {
        depth: M,
        radial: v,
        panel: P,
      }),
      (t[M] ??= {
        bend: 0,
        velocity: 0,
        wind: 0,
        trail: 0,
        speed: 0,
      }))
    let S = (x[1] === 'cloak' ? 0.032 : 0.018) * Math.min(1, 0.22 + M * 0.22),
      _ = P.drag * 0.78 ** M,
      F = M === 0 ? 0.82 : M === 1 ? 0.15 : 0,
      I = r && new T(-v.z, 0, v.x).applyQuaternion(k)
    a.push({
      depth: M,
      radial: v,
      outward: I,
      bone: y,
      rest: y.quaternion.clone(),
      axis: z,
      gain: S,
      across: v.z,
      layer: t[M],
      pitch: C,
      panel: P,
      drag: _,
      reach: F,
    })
  })
  let s = Yn(n, 'l'),
    l = Yn(n, 'r'),
    f = n.getObjectByName('pelvis'),
    u = new T(0, 1, 0)
  f?.parent &&
    (u.applyQuaternion(f.parent.getWorldQuaternion(new X()).invert()),
    u.multiply(f.parent.getWorldScale(new T())))
  let p = f ? f.position.dot(u) : 0
  function h(y) {
    if (!c.length) return
    let x = y ? s() : 0,
      b = y ? l() : 0,
      M = y && f ? p - f.position.dot(u) : 0
    for (let v = 0; v < c.length; v++) c[v].lift = sr(c[v], x, b, M)
  }
  if (r) return Xn(n, a, t.length, h)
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
      for (let F = 0; F < t.length; F++) {
        let I = t[F]
        ;((I.velocity += ((S - I.bend) * 484 - I.velocity * 32) * pt),
          (I.bend += I.velocity * pt),
          (S = I.bend),
          (I.speed += ((_ - I.trail) * 484 - I.speed * 32) * pt),
          (I.trail += I.speed * pt),
          (_ = I.trail))
      }
    }
    h(M)
    for (let A = 0; A < t.length; A++) {
      let S = d - A * 0.09
      t[A].wind = 0.22 * Math.sin(S * 1.76) + 0.11 * Math.sin(S * 3.4)
    }
    for (let A = 0; A < a.length; A++) {
      let {
          bone: S,
          rest: _,
          axis: F,
          gain: I,
          across: j,
          layer: q,
          pitch: W,
          panel: E,
          drag: O,
          reach: D,
        } = a[A],
        U = R.clamp(q.bend + j * q.wind, -1, 1),
        H = E.lift * D + q.trail * O
      ;(S.quaternion.copy(_),
        H && S.quaternion.multiply(i.setFromAxisAngle(W, H)),
        i.setFromAxisAngle(F, U * I),
        S.quaternion.multiply(i))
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
    s = [e, c, ...i]
  for (let x of [o, ...s]) x.paused = !0
  let l = e.getClip().duration / 3,
    f = c.getClip().duration,
    u = a === 'female',
    p = l * (u ? 2.56 : 2.39),
    h = t * (u ? 5.62 : 5.23),
    d = f * (u ? 7.86 : 7.38),
    m = 0.78,
    g = 0
  function w() {
    ;((m = 0.78), (g = 0))
  }
  function y(x, b, M) {
    for (let _ of i) {
      let F = _.getClip()
      b.action === F.name
        ? ((_.time = Math.min(b.time, F.duration)), $(_, Math.min(1, _.weight + x / 0.08)))
        : _.enabled && $(_, Math.max(0, _.weight - x / 0.11))
    }
    if (M === 0) {
      ;($(e, 0), $(o, 0), $(c, 0), w())
      return
    }
    let v = b.action === 'run' && b.speed > 0.1
    v && (g = R.damp(g, b.speed, 27, x))
    let k = 1 - R.smoothstep(g, 2.4, 5.4),
      z = R.smoothstep(g, 6, 8.15),
      P = 1 - k - z,
      C = k * p + P * h + z * d,
      A = m
    v && (m += Math.min(0.45, (x * b.speed) / C))
    let S = $n(A, m, M)
    return (
      (m %= 3),
      (e.time = (m * l + 0.323) % e.getClip().duration),
      (o.time = (m * t + Ee) % o.getClip().duration),
      (c.time = (m * f + 0.215) % f),
      $(e, M * k),
      $(o, M * P),
      $(c, M * z),
      S
    )
  }
  return {
    actions: s,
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
  function x(b, M) {
    let v = M.action === 'dash',
      k = M.action === 'jump' || M.action === 'double',
      z = R.clamp(M.speed / h, 0, 1.25),
      P = M.action === 'run' ? Math.min(1, p ? M.speed / 1.35 : z * 1.8) : 0
    ;((d = R.damp(d, P, 27, b)),
      Math.abs(d - P) < 0.001 && (d = P),
      (c.timeScale = Math.max(0.45, z)),
      v
        ? ((g = Math.min(1, g + b / 0.042)), (s.time = Math.min(M.time, s.getClip().duration)))
        : (g = Math.max(0, g - b / 0.09)),
      k
        ? ((m = Math.min(1, m + b / 0.08)), (i.time = 0.08 + 0.64 * M.flightProgress))
        : m > 0 && ((i.time = Math.min(i.getClip().duration, i.time + b)), (m = Math.max(0, m - b / 0.12))))
    let C = M.doubleTime ?? -1,
      A = R.smoothstep(C, 0, 0.07) * (1 - R.smoothstep(C, 0.54, 0.7))
    ;(A > 0 && (l.time = C),
      M.casting
        ? ((f.time = Math.min(M.tideTime, f.getClip().duration)),
          (w = R.smoothstep(f.time, 0, 0.095) * (1 - R.smoothstep(f.time, Ne.stride, Ne.recovery))))
        : (w = Math.max(0, w - b / 0.06)))
    let S = (1 - A) * (1 - g) * (1 - w),
      _ = S * (1 - m)
    ;($(f, w), $(l, (1 - w) * A), $(s, (1 - w) * (1 - A) * g), $(i, S * m), $(o, _ * (1 - d)))
    let F = _ * d
    if (p) return p.update(b, M, F)
    if (($(c, F), M.action !== 'run' || M.speed <= 0.1)) return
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
  we = new Map(),
  ir = new T(0, 0, 1),
  Le = new X()
function eo(n) {
  if (!we.has(n)) {
    let o = De.loadAsync('/wardrobe/rigs/' + n + '.glb')
      .then(({ animations: r }) => r)
      .catch((r) => {
        throw (we.delete(n), r)
      })
    we.set(n, o)
  }
  return we.get(n)
}
function no(n, o) {
  let r = [],
    a = new Map()
  return (
    n.traverse((t) => {
      if (!t.isBone || o.has(t.name) || !/hair|ponytail|braid|bangs|bun/i.test(t.name)) return
      let e = (a.get(t.parent) ?? 0) + 1
      a.set(t, e)
      let c = t.getWorldQuaternion(new X()).invert(),
        i = ir.clone().applyQuaternion(c),
        s = new T(1, 0, 0).applyQuaternion(c),
        l = t.name.endsWith('_l') ? 1 : -1,
        f = 0.027 / Math.sqrt(e)
      r.push({
        node: t,
        axis: i,
        back: s,
        gain: f,
        rest: t.quaternion.clone(),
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
  let e = new Set(o.tracks.map((m) => m.name.split('.')[0])),
    c = no(n, e),
    i = Jn(n, e, r),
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
    for (let { node: x, axis: b, back: M, gain: v, phase: k, rest: z } of c) {
      let P = 0.47 * Math.sin(h * 1.76 + k) + 0.19 * Math.sin(h * 3.4 + k)
      ;(Le.setFromAxisAngle(b, v * (P + l)),
        x.quaternion.copy(z).multiply(Le),
        u > 0.001 && x.quaternion.multiply(Le.setFromAxisAngle(M, v * u)))
    }
  }
  return {
    updateDetails: d,
    async prepareMovement(m, { travel: g = !1 } = {}) {
      if (!p) {
        let [w, y] = await Promise.all([eo('motion-' + m), g ? eo('travel-' + m) : void 0])
        p = to(a, t, w, m.split('-')[0], y)
      }
      return p.dashDuration
    },
    resetMovement() {
      ;(p?.reset(), (l = f = u = 0))
    },
    setHair(m) {
      c = m ? no(m, e) : []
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
  let o = new mn().setFromObject(n, !0),
    r = o.max.y - o.min.y
  if (!(r > 1.25 && r < 2.65)) throw new Error('Character scale')
  ;((n.position.y -= o.min.y), n.updateMatrixWorld(!0))
  let a = n.getObjectByName('head'),
    t = a ? a.getWorldPosition(new T()).y + 0.04 : r * 0.91
  return {
    height: r,
    eyeHeight: t,
  }
}
async function Oe(n, o, r) {
  let a = 'wardrobe/rigs/' + n,
    { scene: t, animations: e } = await (r.loadRig ? r.loadRig(a, De) : An(a, De, r.readRig)),
    c = new Set(),
    i = new Set()
  t.traverse((f) => {
    f.isMesh && (c.add(f.material), i.add(f.geometry), f.skeleton && i.add(f.skeleton))
  })
  let s
  function l() {
    ;(t.removeFromParent(), s?.dispose())
    for (let f of i) f.dispose()
  }
  try {
    return (
      (s = await Hn(t, n, o, r)),
      {
        id: n,
        root: t,
        animations: e,
        surfaces: s,
        dispose: l,
      }
    )
  } catch (f) {
    throw (l(), f)
  } finally {
    for (let f of c) f.dispose()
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
        ;(e && (f.add(e.root), e.root.updateWorldMatrix(!0, !0)), c.setHair(e?.root))
      },
      h = function (g) {
        ;(e?.surfaces.style(g), t.surfaces.style(g))
      }
    if (r.status === 'rejected') throw r.reason
    if (a.status === 'rejected') throw a.reason
    let { id: s, root: l } = t,
      f = l.getObjectByName('head')
    if (!f) throw new Error('Missing head joint on ' + s)
    c = cr(l, t.animations[0], n)
    let u = lr(l)
    ;(p(), h(n))
    let d = n.materials
    async function m(g) {
      if (
        (d !== g.materials && (await t.surfaces.refresh(g.preset), (d = g.materials)),
        (e?.id ?? null) !== g.hair)
      ) {
        let w = g.hair ? await Oe(g.hair, g.preset, o) : null
        ;(e?.dispose(), (e = w), p())
      }
      h(g)
    }
    return {
      id: s,
      root: l,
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
var Ct = new X().setFromAxisAngle(new T(0, 1, 0), Math.PI / 2),
  Bt = Object.fromEntries(Object.entries(tt).map(([n, o]) => [n, new T().fromArray(o, 1)]))
function be(n, o, r) {
  return new T().subVectors(n[r], n[o]).normalize()
}
function oo(n, o) {
  let r = be(n, 'hand' + o, 'middle_01' + o),
    a = be(n, 'pinky_01' + o, 'index_01' + o),
    t = new T().crossVectors(r, a).normalize()
  return new X().setFromRotationMatrix(new Y().makeBasis(r, a.crossVectors(t, r), t))
}
function fr(n) {
  let o = {}
  function r(a, t, e) {
    let c = be(n, a, t).applyQuaternion(e)
    o[a] = new X().setFromUnitVectors(c, be(Bt, a, t)).multiply(e)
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
  for (let e = -1; e <= 1; e++)
    for (let c = -1; c <= 1; c++) for (let i = -1; i <= 1; i++) (e || c || i) && r.push(new T(e, c, i))
  let a = [],
    t = new T()
  if (
    (n.traverse((e) => {
      if (!e.isSkinnedMesh) return
      let { bones: c, boneInverses: i } = e.skeleton,
        { position: s, skinIndex: l, skinWeight: f } = e.geometry.attributes,
        u = new Map()
      if (
        (c.forEach((p, h) => {
          ;/^(foot|ball)_[lr]$/.test(p.name) &&
            o[p.name]?.bone === p &&
            u.set(
              h,
              r.map(() => ({
                score: -1 / 0,
              })),
            )
        }),
        !!u.size)
      ) {
        for (let p = 0; p < s.count; p++) {
          let h = u.get(l.getX(p))
          if (!(!h || f.getX(p) < 0.5)) {
            t.fromBufferAttribute(s, p).applyMatrix4(e.bindMatrix)
            for (let d = 0; d < r.length; d++) {
              let m = t.dot(r[d])
              m > h[d].score && ((h[d].score = m), (h[d].index = p))
            }
          }
        }
        for (let p of new Set([...u.values()].flat().map((h) => h.index))) {
          if (p === void 0) continue
          t.fromBufferAttribute(s, p).applyMatrix4(e.bindMatrix)
          let h = []
          for (let d = 0; d < 4; d++) {
            let m = f.getComponent(p, d)
            if (!m) continue
            let g = l.getComponent(p, d),
              w = o[c[g].name]
            if (!w) continue
            let y = t.clone().applyMatrix4(i[g]).multiplyScalar(w.scale)
            h.push({
              joint: w,
              local: y,
              weight: m,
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
  let r = n.getObjectByName('pelvis')
  if (!r?.parent) throw new Error('Missing combat pelvis')
  let a = new Map()
  n.traverse((w) => {
    w.isSkinnedMesh && w.skeleton.bones.forEach((y, x) => a.set(y, w.skeleton.boneInverses[x]))
  })
  let t = {},
    e = {},
    c = []
  r.traverse((w) => {
    let y = w.name
    if (!tt[y] || y.includes('_twist_') || !a.has(w)) return
    let x = a.get(w).clone().invert(),
      b = new X(),
      M = new T()
    ;((e[y] = new T()), x.decompose(e[y], b, M))
    let v = t[w.parent.name]
    if (!v && w !== r) throw new Error('Missing combat parent of ' + y)
    let k = {
      bone: w,
      parent: v,
      rest: b,
      scale: M.x,
      index: tt[y][0] * 12,
      rotation: new X(),
      position: new T(),
      offset: w.position.clone().multiplyScalar(v?.scale ?? 1),
    }
    ;((t[y] = k), c.push(k))
  })
  for (let w of Object.keys(tt))
    if (w !== 'root' && !w.includes('_twist_') && !t[w]) throw new Error('Missing combat joint ' + w)
  let i = fr(e)
  for (let { bone: w, rest: y } of c) y.premultiply(i[w.name] ?? Ct)
  let s = ur(n, t)
  r.parent.updateWorldMatrix(!0, !1)
  let l = r.parent.matrixWorld.clone()
  n.parent && l.premultiply(n.parent.matrixWorld.clone().invert())
  let f = l.clone().invert(),
    u = new X().setFromRotationMatrix(new Y().extractRotation(l)),
    p = e.pelvis.y / Bt.pelvis.y,
    h = new Y(),
    d = new T()
  function m(w, y) {
    for (let C of c) {
      let { index: A, bone: S, parent: _, rotation: F, rest: I, offset: j, position: q } = C
      ;(jt(h, y, A),
        _
          ? q.copy(j).applyQuaternion(_.rotation).add(_.position)
          : q.copy(Bt.pelvis).applyMatrix4(h).multiplyScalar(p),
        F.setFromRotationMatrix(h.extractRotation(h)).multiply(I).normalize(),
        S.quaternion
          .copy(_?.rotation ?? u)
          .invert()
          .multiply(F))
    }
    let x = t.pelvis.position,
      b = w.y ?? 0,
      M = Math.min(
        x.y - 0.115,
        t.head.position.y - 0.095,
        t.spine_05.position.y - 0.135,
        t.calf_l.position.y - 0.045,
        t.calf_r.position.y - 0.045,
      ),
      v = 1 / 0
    for (let C of s) {
      let A = 0
      for (let { joint: S, local: _, weight: F } of C)
        A += F * (d.copy(_).applyQuaternion(S.rotation).y + S.position.y)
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
    r.position.copy(x).applyMatrix4(f)
  }
  return {
    positions: Object.fromEntries(c.map(({ bone: w, position: y }) => [w.name, y])),
    update: m,
  }
}
function so(n, o, r, a) {
  let t = n.hands[o],
    e = o === 'left',
    c = Tn(t, e ? 7 : 0),
    i = new Y().makeTranslation(e ? 0.025 : -0.025, 0, -0.01).multiply(r.clone().invert()),
    s = a.clone().sub(new T(...t.wrist)),
    l = new Y(),
    f = new T(),
    u = new X(),
    p = new X(),
    h = new X(),
    d = new X(),
    m = new T(),
    g = new T(),
    w = zn(),
    y = new Float32Array(4),
    x,
    b,
    M = !1,
    v = !1
  return (k, z, P, C) => {
    let A = k.motionPose,
      S = A ?? k,
      _ = n.clips?.[S.clip],
      F =
        _?.weapon === 'gunner' &&
        _.gripStride === 14 &&
        _.seconds > 0 &&
        _.frames > 0 &&
        _.grips?.length === 14 * (_.frames + 1)
    ;(x !== k || b !== A?.serial) &&
      ((M = x === k && A?.serial === b + 1 && v),
      M ? (d.copy(h), g.copy(m)) : (d.identity(), g.set(0, 0, 0)),
      y.fill(0),
      (x = k),
      (b = A?.serial))
    let I = A?.fade < 1
    if (((v = F || (M && I)), !v)) return !1
    if ((p.setFromRotationMatrix(P).normalize(), F)) {
      let j = S.loop ? S.time % _.seconds : S.time
      ;(c(l, z, 0, _, R.clamp(j / _.seconds, 0, 1)),
        l.multiply(i),
        A?.blendPoses ? u.fromArray(A.blendPoses, n.stride + t.index * 8) : u.copy(p),
        u.conjugate(),
        h.setFromRotationMatrix(l).premultiply(u).normalize(),
        f.fromArray(t.wrist).applyMatrix4(P),
        m.copy(a).applyMatrix4(l).sub(f).applyQuaternion(u).sub(s),
        m.multiplyScalar(R.smoothstep(m.length(), 0.055, 0.13)))
    } else (h.identity(), m.set(0, 0, 0))
    return (
      I && (h.copy(w(u.copy(d), h, A.fade, y)), m.lerp(g, 1 - A.fade)),
      C.add(f.copy(m).applyQuaternion(p)),
      P.makeRotationFromQuaternion(p.multiply(h)),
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
function Ue(n, o, r) {
  ;((n[o + 3] += r.x), (n[o + 7] += r.y), (n[o + 11] += r.z))
}
function io(n, o, r) {
  let a = r.elements
  for (let t = 0; t < 3; t++) {
    let e = o + t * 4
    ;((n[e] = a[t]), (n[e + 1] = a[t + 4]), (n[e + 2] = a[t + 8]), (n[e + 3] = a[t + 12]))
  }
}
function hr(n, o, { joint: r }, a) {
  let t = Object.keys(tt).find((p) => tt[p][0] === r),
    e = n[t],
    c = new T().fromArray(tt[t], 1),
    i = new Y(),
    s = new T(),
    l = new T(),
    f = r * 12,
    u = (o.count + a) * 12
  return (p) => {
    ;(jt(i, p, f), l.copy(c).applyMatrix4(i), s.subVectors(e, l), Ue(p, f, s), Ue(p, u, s))
  }
}
function ao(n, o, r, a) {
  let t = (F) => n[F + '_' + a[0]],
    e = t('hand'),
    c = t('middle_01'),
    i = t('ring_01'),
    s = t('index_01'),
    l = t('pinky_01'),
    f = t('middle_03'),
    u = t('ring_03'),
    p = a === 'left' ? -1 : 1,
    h = new T(),
    d = new T(),
    m = new T(),
    g = new T(),
    w = new T(),
    y = new Y(),
    x = o.hands[a],
    b = x.index * 12,
    M = Vn(o, r, a, !0),
    v = new T(0, -0.03, 0.003).applyMatrix4(M),
    k,
    z = a + 'Tip',
    P = {
      center: h,
      closure: 0,
    }
  function C() {
    ;(d.subVectors(c, e), m.subVectors(s, l).cross(d).normalize().multiplyScalar(p), g.subVectors(f, e))
    let F = g.dot(m) * 0.5
    return (
      g.sub(d),
      (P.closure = 1 - R.smoothstep(g.dot(d.normalize()), 0.015, 0.045)),
      h.lerpVectors(i, c, 0.5),
      h.lerp(e, 0.22).addScaledVector(m, F),
      P
    )
  }
  function A(F, I, j, q) {
    ;(jt(y, I, b), C(), q && (k ??= so(o, a, M, v)))
    let W = q && k(F, I, y, h)
    ;(w.subVectors(h, g.copy(v).applyMatrix4(y)),
      W && io(I, b, y),
      Ue(I, b, w),
      (F[z] ??= new T()).fromArray(x.tip).applyMatrix4(y).add(w).applyMatrix4(j))
  }
  function S() {
    h.addVectors(c, i).add(f).add(u).multiplyScalar(0.25)
  }
  function _() {
    ;(g.copy(h), S(), h.lerp(e, 0.15).lerp(g, 1 - P.closure))
  }
  return {
    grip: C,
    place: A,
    center: h,
    knuckles: S,
    centerGrip: _,
  }
}
function mr(n, o, r) {
  let a = (n.count - 1) * 12,
    t = Pn(n, 'right', null, new Y()),
    e = new Y(),
    c = new Y(),
    i = new X(),
    s = new X(),
    l = new T(),
    f = new T()
  return (u, p, h) => {
    ;(jt(e, p, a), t(e, p, 0, u))
    let d = u.visualWeapon ?? u.weapon,
      m = Cn(n, d),
      g = o.grip().center,
      w = r.grip()
    ;(n.bladeMarkers?.[d] && o.centerGrip(), f.subVectors(g, w.center))
    let y = f.length()
    if (w.closure && y > 0.06 && y < 0.26) {
      ;(f.normalize(), l.set(0, 1, 0).transformDirection(e))
      let x =
        w.closure *
        R.smoothstep(y, 0.06, 0.1) *
        (1 - R.smoothstep(y, 0.2, 0.26)) *
        R.smoothstep(l.dot(f), 0.75, 0.93)
      ;(i.setFromUnitVectors(l, f), s.identity().slerp(i, x), e.premultiply(c.makeRotationFromQuaternion(s)))
    }
    if (n.bladeMarkers?.[d] && u.secondary && u.motionPose?.blendPoses && !u.motionState?.action) {
      ;(f.fromArray(m.tip), (f.y += 0.018))
      let x = (0.015 - g.y - u.y) / f.length()
      ;(f.transformDirection(e),
        f.y < x &&
          x < 1 &&
          (l.set(f.x, 0, f.z).setLength(Math.sqrt(1 - x * x)),
          (l.y = x),
          i.setFromUnitVectors(f, l),
          e.premultiply(c.makeRotationFromQuaternion(i))))
    }
    ;(e.setPosition(g.addScaledVector(l.setFromMatrixColumn(e, 1), 0.018)),
      io(p, a, e),
      u.base.fromArray(m.base).applyMatrix4(e).applyMatrix4(h),
      u.tip.fromArray(m.tip).applyMatrix4(e).applyMatrix4(h))
  }
}
function co(n, o, r) {
  let a = new Y(),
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
    l = o.sockets.map((f, u) => hr(n, o, f, u))
  return function (u, p) {
    a.makeRotationY(u.displayYaw ?? u.yaw).setPosition(u.x, u.y, u.z)
    for (let { key: d, position: m } of t) (u[d] ??= new T()).copy(m).applyMatrix4(a)
    if (u.secondary) for (let d of l) d(p)
    let h = weaponLook(u.visualWeapon ?? u.weapon)
    ;((u.handGrips = h.handGrips ? s : null),
      h.poseGrip
        ? (e.knuckles(), c.knuckles())
        : h.twinHands || h.handGrips
          ? (e.place(u, p, a, h.twinHands),
            c.place(u, p, a, h.twinHands),
            u.base.copy(u.rightHand),
            u.tip.copy(u.rightTip))
          : (i(u, p, a), h.offhand && e.place(u, p, a)))
  }
}
function gr(n) {
  let o = {
      value: 0,
    },
    r = {
      value: 1,
    },
    a = new Set()
  n.traverse(({ isMesh: t, material: e }) => {
    t && !e.transparent && a.add(e)
  })
  for (let t of a) {
    let e = t.onBeforeCompile,
      c = t.customProgramCacheKey()
    ;((t.customProgramCacheKey = () => c + '.fighter'),
      (t.onBeforeCompile = (i, s) => {
        ;(e.call(t, i, s),
          (i.uniforms.hitFlash = o),
          (i.uniforms.bodyOpacity = r),
          (i.fragmentShader =
            `uniform float hitFlash;
uniform float bodyOpacity;
` +
            i.fragmentShader.replace('#include <alphatest_fragment>', vn('bodyOpacity')).replace(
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
  let r = new ae()
  ;((r.name = 'fighter-body'), r.add(n.root))
  let { flash: a, opacity: t } = gr(n.root),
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
      ;(i.geometry.setDrawRange(f, 1 / 0), c.add(r))
      let h = null
      return {
        joints: u.positions,
        pose(d, m, g) {
          let w = d.displayYaw ?? d.yaw,
            y = h === d && m > 0,
            x = y ? angleDelta(r.rotation.y, w) : 0,
            b = y ? (d.x - r.position.x) / m : 0,
            M = y ? (d.z - r.position.z) / m : 0
          if (((e.speed = Math.min(14, Math.hypot(b, M))), o || n.usesVelocity)) {
            let v = Math.cos(w),
              k = Math.sin(w)
            ;((e.velocityX = b * v - M * k), (e.velocityZ = b * k + M * v))
          }
          ;((e.verticalSpeed = y ? (d.y - r.position.y) / m : 0),
            (e.height = d.y),
            (e.reset = !y),
            u.update(d, g),
            n.updateDetails(m, x, e),
            o?.update(m, x, e),
            p(d, g),
            r.position.set(d.x, d.y, d.z),
            (r.rotation.y = w),
            (a.value = d.flash ?? 0),
            (t.value = d.opacity ?? 1),
            (r.visible = t.value > 0),
            (h = d))
        },
        rest() {
          ;((r.visible = !1), (h = null))
        },
        release() {
          r.removeFromParent()
        },
      }
    },
    dispose() {
      ;(r.removeFromParent(), o?.dispose(), n.dispose())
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
  let { skeleton: o } = n,
    r = new Map(o.bones.map((m, g) => [m.name, g])),
    a = [],
    t = [],
    e = [],
    c = [],
    i = [],
    s = new V(),
    l = new T(),
    f = n.bindMatrix.clone().invert()
  function u(m) {
    if (!r.has(m)) throw new Error('Missing costume joint ' + m)
    return r.get(m)
  }
  function p(m) {
    return new T().setFromMatrixPosition(o.boneInverses[u(m)].clone().invert())
  }
  function h(m, g, w) {
    let y = a.length / 3
    for (let x = 0; x <= g; x++)
      for (let b = 0; b <= m; b++) {
        let [M, v, k, z, P = z, C = 0] = w(b / m, x / g, b, x)
        if (
          (l.copy(M).applyMatrix4(f),
          a.push(l.x, l.y, l.z),
          s.setHex(v).multiplyScalar(k),
          t.push(s.r, s.g, s.b),
          c.push(u(z), u(P), 0, 0),
          i.push(1 - C, C, 0, 0),
          !b || !x)
        )
          continue
        let A = y + x * (m + 1) + b,
          S = A - m - 1
        e.push(S - 1, S, A - 1, A - 1, S, A)
      }
  }
  function d(m) {
    let g = new it()
    ;(g.setAttribute('position', new Z(a, 3)),
      g.setAttribute('color', new Z(t, 3)),
      g.setAttribute('skinIndex', new dn(c, 4)),
      g.setAttribute('skinWeight', new Z(i, 4)),
      g.setIndex(e),
      g.computeVertexNormals())
    let w = new nt({
        vertexColors: !0,
        metalness: 0.29,
        roughness: 0.38,
        side: ut,
      }),
      y = new gn(g, w)
    return (
      (y.name = m),
      (y.castShadow = y.receiveShadow = !0),
      (y.frustumCulled = !1),
      y.bind(o, n.bindMatrix),
      n.add(y),
      {
        dispose() {
          ;(y.removeFromParent(), g.dispose(), w.dispose())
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
var { abs: He, sin: Wt, cos: Nt, PI: Xe } = Math,
  Tt = 2 * Xe,
  Et = 16759896,
  Ge = 16772269,
  Pt = 11164188,
  mo = 4206906,
  Ht = 1576730,
  uo = (n) => Math.sign(n) * Math.pow(He(n), 0.72)
function Qe(n, o, r) {
  let a = o.clone().sub(n).normalize(),
    t = new T().crossVectors(r, a).normalize(),
    e = new T().crossVectors(a, t)
  return (c, i, s) => n.clone().lerp(o, c).addScaledVector(t, i).addScaledVector(e, s)
}
function po({ surface: n, point: o }, r, a, t, e) {
  let c = r + '_01_' + a,
    i = r + '_02_' + a,
    s = r === 'thumb',
    l = Qe(o(c), o(i), t),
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
  n(8, u.length - 1, (d, m, g, w) => {
    let [y, x, b] = u[w],
      M = d * Tt,
      v = He(Nt(M)) ** 6
    return [l(y, e + f * 0.87 * x * Wt(M), f * x * Nt(M) * (1.12 + v * 0.21)), b, 0.58 + 0.84 * v, c]
  })
  let p = r + '_03_' + a,
    h = Qe(o(i), o(p), t)
  n(7, 3, (d, m, g, w) => {
    let y = f * (w === 3 ? 0.68 : 0.86)
    return [h(m * 1.17, y * Wt(d * Tt), y * Nt(d * Tt)), w === 2 ? Pt : Ht, 1, i]
  })
}
function yr({ surface: n }, o, r) {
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
  n(16, a.length - 1, (t, e, c, i) => {
    let [s, l, f, u] = a[i],
      p = t * Tt
    return [r(s, l * uo(Wt(p)), f * uo(Nt(p)) + 0.004), u, c % 2 ? 0.68 : 1.28, o]
  })
  for (let t of [-1, 1])
    n(2, 8, (e, c) => {
      let i = e === 0.5,
        s = t * (0.035 * Wt(c * Xe) + (0.013 + (e - 0.5) * 0.018) * c)
      return [r(0.12 + 0.8 * c, s, 0.055 - 0.007 * c + (i ? 0.009 : 0)), i ? Ge : Pt, i ? 1.48 : 0.82, o]
    })
  n(6, 2, (t, e) => {
    let c = e === 0.5 ? 0.016 : 0.001
    return [
      r(0.22 + e * 0.57, c * Wt(t * Tt), 0.06 + c * Nt(t * Tt)),
      e === 0.5 ? 16738308 : Et,
      2 + Nt(t * Tt) * 1.6,
      o,
    ]
  })
}
function ho({ point: n, surface: o }, r) {
  let a = 'hand_' + r,
    t = n(a),
    e = n('middle_01_' + r).lerp(n('ring_01_' + r), 0.5),
    c = n('index_01_' + r).sub(n('pinky_01_' + r)),
    i = new T().crossVectors(e.clone().sub(t), c).normalize()
  i.dot(n('thumb_01_' + r).sub(t)) > 0 && i.negate()
  let s = Qe(t, e, i)
  yr(
    {
      surface: o,
    },
    a,
    s,
  )
  let l = ['index', 'middle', 'ring', 'pinky']
  for (let [f, u] of l.entries()) {
    let p = (f - 1.5) * 0.009 * (r === 'l' ? 1 : -1)
    po(
      {
        surface: o,
        point: n,
      },
      u,
      r,
      i,
      p,
    )
    let h = (f - 1.5) * 0.031
    o(2, 4, (d, m) => {
      let g = d === 0.5
      return [
        s(
          0.46 + 0.66 * m,
          h * (0.57 + 0.43 * m) + (d - 0.5) * 0.024 * Wt(m * Xe),
          0.05 + (g ? 0.013 : 0) - 0.011 * He(h / 0.048) - 0.024 * m ** 5,
        ),
        g ? Et : Pt,
        g ? 1.55 : 0.66,
        a,
      ]
    })
  }
  po(
    {
      surface: o,
      point: n,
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
var { cos: dt, sin: ct, PI: bt, abs: xr } = Math,
  Xt = bt * 2,
  Yt = 16758335,
  br = 16769953
function Me(n) {
  return n < 1.26
    ? ['spine_02', 'spine_04', R.smoothstep(n, 1.05, 1.26)]
    : ['spine_04', 'spine_05', R.smoothstep(n, 1.26, 1.41)]
}
function Mr({ surface: n }, o) {
  ;(n(18, 24, (t, e, c) => {
    let i = 2 * t - 1,
      s = o ? 0.52 : 0.24,
      l = (e - 0.5) * (o ? 0.32 : 0.403) + i * 0.065,
      f = 1.55 - s * (1 - e) - i * 0.047 * e + 0.014 * ct(bt * t),
      u = ct(bt * (8 * t + 1.35 * e)) * 0.009 + 0.005 * dt(bt * (3 * t - 1.9 * e)),
      p =
        (o ? 0.187 : 0.182) +
        0.033 * (1 - e) -
        0.103 * (l / 0.24) ** 2 -
        0.095 * (1 - e) ** 8 +
        u -
        0.14 * e ** 9,
      h = c === 1 || c === 17 || c === 4
    return [
      new T(l, f, p),
      h ? Yt : o ? 16476429 : 2112907,
      h ? 1.32 : 0.71 + 29 * u + 0.24 * ct(e * 12),
      ...Me(f),
    ]
  }),
    o &&
      n(40, 14, (t, e, c, i) => {
        let s = Xt * t,
          l = 0.12 * ct(s * 2 + 4.2 * e),
          f = dt((e + l) * 5 * bt + 0.8 * ct(s * 2)),
          u = 0.174 + 0.013 * (1 - e) + 0.008 * f
        return [
          new T(
            u * ct(s),
            1.032 + e * 0.102 + 0.034 * ct(s) - 0.014 * dt(2 * s + 4 * e),
            0.026 + (u + 0.004) * dt(s),
          ),
          i === 1 || i === 13 ? Yt : 16476429,
          0.82 + 0.34 * f,
          'spine_02',
        ]
      }))
}
function vr({ surface: n }) {
  for (let o = -9; o <= 9; o++) {
    let r = o * 0.181,
      a = new T(0.176 * ct(r), 1.541 - 0.168 * dt(r), 0.005 + 0.225 * dt(r)),
      t = o === 0 ? 0.033 : 0.0245
    n(8, 6, (e, c) => {
      let i = t * ct(bt * c),
        s = a.clone().add(new T(i * ct(Xt * e), t * dt(bt * c), i * dt(Xt * e))),
        l = o === 0 ? Yt : xr(o) % 4 === 0 ? 8797971 : 2692380
      return [s, l, 0.42 + 0.95 * (1 - c), ...Me(a.y)]
    })
  }
}
function _r({ surface: n }, o) {
  let r = o ? 1.343 : 1.419,
    a = o ? 0.009 : 0.083,
    t = o ? 16735498 : 3312639
  for (let [e, c, i] of [
    [0.045, 0.204, Yt],
    [0.036, 0.212, 2365994],
    [0.025, 0.222, t],
  ])
    n(8, 2, (s, l, f) => {
      let u = e * (l === 0.5 ? 1 : 0.13)
      return [
        new T(a + u * ct(Xt * s), r + u * 1.48 * dt(Xt * s), c + (o ? 0.024 : 0) + 0.018 * (2 * l - 1)),
        i,
        (f % 2 ? 1.38 : 0.62) * (i === t ? 2.6 : 1),
        ...Me(r),
      ]
    })
  for (let e of [-1, 1])
    for (let c = 0; c < 3; c++)
      n(2, 7, (i, s) => {
        let l = s * (0.064 + 0.024 * c)
        return [
          new T(
            a + e * (0.012 + l),
            r + 0.078 * s * s - 0.02 * c + (i - 0.5) * 0.021 * ct(s * bt),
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
    trim: new V(n.trim).multiplyScalar(1.35),
    enamel: new V(n.metal),
    accent: new V(n.glow).multiplyScalar(1.85),
    shaded: new V(n.metal).multiplyScalar(0.22),
  }
}
function yo(n, o, r) {
  let a = n.getWorldPosition(new T()),
    t = o.getWorldPosition(new T()).sub(a),
    e = t.length()
  t.normalize()
  let c = new T().crossVectors(t, new T(r, 0, 0)).normalize(),
    i = new T().crossVectors(c, t),
    s = [],
    l = [],
    f = [],
    u = new T()
  function p(d, m, g, w = 0) {
    let y = s.length / 3
    for (let x = 0; x <= m; x++) {
      let b = (2 * x) / m - 1,
        M = 1 - Math.abs(b)
      for (let [v, k, z, P, C, A = 0, S = 1] of g) {
        let _ = w + A + b * d * S,
          F = k + P * M ** 4
        ;(u.copy(a).addScaledVector(t, v * e + M * z),
          u.addScaledVector(i, Math.cos(_) * F).addScaledVector(c, Math.sin(_) * F),
          s.push(u.x, u.y, u.z),
          l.push(C.r, C.g, C.b))
      }
      if (x)
        for (let v = 1; v < g.length; v++) {
          let k = y + (x - 1) * g.length + v,
            z = k + g.length
          f.push(k - 1, z - 1, z, k - 1, z, k)
        }
    }
  }
  function h(d) {
    let m = new it()
    ;(m.setAttribute('position', new Z(s, 3)),
      m.setAttribute('color', new Z(l, 3)),
      m.setIndex(f),
      m.applyMatrix4(n.matrixWorld.clone().invert()),
      m.computeVertexNormals())
    let g = new yt(m, d)
    return ((g.name = 'inlay-' + n.name), (g.castShadow = g.receiveShadow = !0), n.add(g), g)
  }
  return {
    panel: p,
    mesh: h,
  }
}
function Sr(n, { wrist: o, forearm: r }, { trim: a, enamel: t, accent: e, shaded: c }) {
  ;(n.panel(Math.PI, 18, [
    [0.17, r, -0.024, 0.01, a],
    [0.21, r, -0.024, 0.01, a],
    [0.24, r * 0.98, -0.024, 0.009, c],
    [0.59, o * 1.33, -0.035, 0.008, t],
    [0.61, o * 1.35, -0.035, 0.008, a],
    [0.64, o * 1.33, -0.035, 0.008, c],
    [0.86, o, 0, 0.004, t],
    [0.89, o * 1.03, 0, 0.004, a],
    [0.93, o, 0, 0.004, a],
  ]),
    n.panel(0.24, 4, [
      [0.42, r + 0.005, -0.046, 0.019, a],
      [0.42, r + 0.005, -0.02, 0.025, e],
      [0.42, r + 0.005, 0.032, 0.015, a],
    ]))
}
function Ar(n, { shoulder: o, layers: r, flare: a }, { trim: t, enamel: e, shaded: c }) {
  for (let i = 0; i < r; i++) {
    let s = o * (1 - 0.072 * i),
      l = i * 0.16,
      f = a * (1 - 0.22 * i)
    n.panel(1.68 - 0.15 * i, 14, [
      [l - 0.12, s * 0.79, -f, f * 0.78, t],
      [l - 0.095, s * 0.87, -f, f * 0.83, t],
      [l - 0.03, s * 0.97, -f, f * 0.68, e],
      [l + 0.14, s, -f * 0.37, f * 0.42, c],
      [l + 0.18, s * 1.03, -f * 0.32, f * 0.42, t],
      [l + 0.2, s * 1.03, -f * 0.32, f * 0.42, t],
      [l + 0.22, s * 0.94, -f * 0.31, f * 0.27, c],
    ])
  }
}
function Fr(n, o, { trim: r, enamel: a, accent: t, shaded: e }) {
  let c = new V(11756832),
    i = new V(16771514).multiplyScalar(1.38),
    s = new V(o ? 3547180 : 7636396),
    l = o ? 0.094 : 0.097,
    f = o ? 0.063 : 0.056
  n.panel(Math.PI, 24, [
    [0.1, l * 0.93, -0.018, 0.003, e],
    [0.13, l, -0.026, 0.006, c],
    [0.16, l, -0.022, 0.008, i],
    [0.2, l * 0.96, -0.024, 0.006, a],
    [0.42, l * 0.87, -0.014, 0.004, e],
    [0.66, f * 1.11, 0.025, 0.004, s],
    [0.72, f * 1.08, 0.025, 0.005, e],
    [0.77, f * 1.1, 0.017, 0.006, r],
    [0.79, f * 1.14, 0.014, 0.007, c],
    [0.83, f * 1.14, 0.012, 0.007, i],
    [0.86, f * 1.05, 0.009, 0.003, e],
    [0.94, f * 1.02, 0, 0, a],
    [0.97, f * 1.07, 0, 0, r],
    [1.01, f, 0, 0, c],
  ])
  for (let u = 0; u < 6; u++) {
    let p = (u * Math.PI) / 3
    ;(n.panel(
      0.49,
      6,
      [
        [0.195, l * 0.973, -0.035, 0.01, c],
        [0.222, l * 0.965, -0.034, 0.012, i],
        [0.245, l * 0.95, -0.033, 0.01, s],
        [0.46, l * 0.85, 0.016, 0.014, a],
        [0.525, l * 0.82, 0.03, 0.012, e],
        [0.545, l * 0.82, 0.037, 0.012, c],
        [0.57, l * 0.8, 0.038, 0.012, r],
        [0.595, l * 0.77, 0.034, 0.01, c],
      ],
      p,
    ),
      n.panel(
        0.13,
        2,
        [
          [0.18, l * 1.09, 0.002, 0.005, c, 0, 0.05],
          [0.33, l * 1.06, 0.001, 0.009, i],
          [0.41, l * 1.01, 0.004, 0.007, t, 0, 0.64],
          [0.59, l * 0.95, 0.023, 0.003, r, 0, 0.05],
        ],
        p,
      ))
    for (let h of [-1, 1])
      n.panel(
        0.062,
        2,
        [
          [0.29, l * 1.06, 0, 0.002, r, h * 0.09, 0.02],
          [0.34, l * 1.02, 0, 0.003, i, h * 0.26],
          [0.44, l * 0.952, 0, 0.003, c, h * 0.34, 0.76],
          [0.52, l * 0.916, 0, 0.004, r, h * 0.21, 0.64],
          [0.64, l * 0.917, 0, 0.002, i, h * 0.05, 0.02],
        ],
        p,
      )
  }
}
function Cr(n, { trim: o, enamel: r, accent: a, shaded: t }) {
  let e = new V(12043229)
  for (let c = 0; c < 3; c++) {
    let i = c * 0.19,
      s = 0.146 - 0.013 * c,
      l = 0.089 - 0.016 * c
    n.panel(1.85 - 0.13 * c, 20, [
      [i - 0.13, s * 0.55, -l, 0.042, t],
      [i - 0.07, s * 0.72, -l, 0.056, o],
      [i, s * 0.92, -l, 0.051, e],
      [i + 0.09, s, -l * 0.57, 0.038, r],
      [i + 0.18, s * 0.96, 0.017, 0.024, t],
      [i + 0.192, s * 0.97, 0.023, 0.025, o],
      [i + 0.216, s * 0.98, 0.028, 0.021, e],
      [i + 0.25, s * 0.9, 0.03, 0.015, t],
    ])
    for (let f of [-1, 1])
      n.panel(
        0.43,
        6,
        [
          [i, s * 0.94, -l * 0.8, 0.031, o],
          [i + 0.06, s * 1.01, -l * 0.55, 0.031, e],
          [i + 0.115, s * 1.01, -l * 0.21, 0.024, r],
          [i + 0.18, s * 0.985, 0.015, 0.016, o],
        ],
        f * 0.73,
      )
  }
  n.panel(0.19, 2, [
    [-0.03, 0.126, -0.087, 0.04, o],
    [0.12, 0.168, -0.05, 0.039, a],
    [0.22, 0.16, 0.01, 0.019, o],
  ])
}
function Tr(n, { trim: o, enamel: r, shaded: a }) {
  let t = new V(10376218),
    e = new V(16767626)
  n.panel(Math.PI, 24, [
    [0.24, 0.091, 0, 0.012, a],
    [0.28, 0.098, -0.012, 0.016, o],
    [0.31, 0.1, -0.009, 0.012, t],
    [0.34, 0.099, -0.009, 0.01, a],
    [0.51, 0.096, -0.004, 0.009, r],
    [0.59, 0.093, 0, 0.007, a],
    [0.61, 0.095, 0, 0.009, e],
    [0.65, 0.094, 0, 0.01, t],
    [0.68, 0.088, 0, 0.01, a],
  ])
  for (let c = 0; c < 6; c++) {
    let i = (c * Math.PI) / 3
    for (let s of [-1, 1])
      n.panel(
        0.076,
        2,
        [
          [0.29, 0.104, -0.012, 0.004, t, 0, 0.01],
          [0.36, 0.104, -0.012, 0.005, o, s * 0.31],
          [0.44, 0.104, -0.004, 0.006, e, s * 0.37, 0.85],
          [0.51, 0.101, -0.002, 0.004, t, s * 0.26, 0.97],
          [0.59, 0.098, 0.006, 0.004, o, 0, 0.01],
        ],
        i,
      )
    n.panel(
      0.16,
      2,
      [
        [0.34, 0.109, 0, 0.002, t, 0, 0.01],
        [0.43, 0.108, 0, 0.007, o],
        [0.55, 0.103, 0, 0.003, t, 0, 0.01],
      ],
      i,
    )
  }
}
function xo(n, o, r) {
  let a = kr[o],
    t = zr(r),
    e = new nt({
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
      c.push(f.mesh(e)),
      a.side && i !== a.side)
    )
      continue
    let u = yo(s('upperarm'), s('lowerarm'), l)
    ;(o === 'fists' ? Tr(u, t) : o === 'greatsword' ? Cr(u, t) : Ar(u, a, t), c.push(u.mesh(e)))
  }
  return {
    dispose() {
      for (let i of c) (i.removeFromParent(), i.geometry.dispose())
      e.dispose()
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
  Vr = `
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
  qr = `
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
  Rr = `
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
    saffron: qr,
    midnight: Vr,
    astral: Rr,
  }
function Br(n, o, r) {
  let a = n.onBeforeCompile,
    t = n.customProgramCacheKey() + '.livery.' + (o.finish ?? 'brocade')
  ;((n.customProgramCacheKey = () => t),
    (n.onBeforeCompile = (e, c) => {
      ;(a.call(n, e, c),
        (e.uniforms.enamel = {
          value: new V(o.metal),
        }),
        (e.uniforms.textile = {
          value: new V(o.cloth),
        }),
        (e.uniforms.filigree = {
          value: new V(o.trim),
        }),
        (e.uniforms.crystal = {
          value: new V(o.glow),
        }),
        (e.uniforms.mail = {
          value: Number(r),
        }),
        (e.vertexShader =
          `varying vec3 vRest;
` +
          e.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
vRest = position;`,
          )))
      let i = jr[o.finish] ?? Ir
      e.fragmentShader =
        Pr +
        e.fragmentShader.replace(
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
  let r = new Set()
  n.traverse(({ isMesh: a, material: t }) => {
    if (!a || r.has(t)) return
    r.add(t)
    let { kind: e } = t.userData,
      c = e === 'mail' || t.name.endsWith('-body')
    ;(e === 'outfit' || c) && Br(t, o, c)
  })
}
var Q = (n, o, r) => new T(n, o, r),
  Wr = new Y().makeBasis(Q(0, 0, -1), Q(1, 0, 0), Q(0, -1, 0)),
  G = 16760922,
  Ye = 16774632,
  ve = 14675967,
  ht = [-1, 1],
  { abs: Zt, cos: L, sin: B, PI: N } = Math
function Nr() {
  let n = [],
    o = [],
    r = [],
    a = new V()
  function t(s, l, f, u, p = () => 1) {
    let h = n.length / 3
    for (let d = 0; d <= l; d++)
      for (let m = 0; m <= s; m++) {
        let g = m / s,
          w = d / l,
          y = f(g, w)
        if ((a.setHex(u).multiplyScalar(p(g, w)), n.push(y.x, y.y, y.z), o.push(a.r, a.g, a.b), !d || !m))
          continue
        let x = h + (d - 1) * (s + 1) + m - 1,
          b = x + s + 1
        r.push(x, x + 1, b, b, x + 1, b + 1)
      }
  }
  function e(s, l, f, u, p, h = 5) {
    let d = new ie(Q(...s), Q(...l), Q(...f)),
      m = Q(...u),
      g = d.getTangent(0.5).cross(m).multiplyScalar(0.28)
    t(
      2,
      h,
      (w, y) => {
        let x = 0.008 + (1 - y) * (0.26 + 3.1 * y),
          b = w === 0.5 ? g : m
        return d.getPoint(y).addScaledVector(b, x * (w === 0 ? -1 : 1))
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
        return Q(p + w * B(m * N * 2), h + f * (2 * g - 1), d + w * L(m * N * 2))
      },
      u,
      (m, g) => (m === 0 ? 2.8 : 0.42) + g * 0.7,
    )
  }
  function i() {
    let s = new it()
    return (
      s.setAttribute('position', new Z(n, 3)),
      s.setAttribute('color', new Z(o, 3)),
      s.setIndex(r),
      s.computeVertexNormals(),
      s
    )
  }
  return {
    surface: t,
    plume: e,
    jewel: c,
    finish: i,
  }
}
function Er({ surface: n, jewel: o }, r, a) {
  let t = r === 'greatsword' || r === 'fists',
    e = r === 'gunner' || r === 'dual-swords',
    c = 9983781,
    i = new V(a.cloth).lerp(new V(2431276), 0.75).getHex()
  function s(f, u, p = 0) {
    let h = Zt(f),
      d = B(u * N),
      m = 5.95 + 1.77 * d + 1.44 * u,
      g = 1.36 * f,
      w = (m + p) * B(g),
      y = (e ? 6.4 : 5.1) * h ** 1.18,
      x = -9.5 + 22.4 * u + y * (1 - u) ** 2 - 4.2 * h ** 1.65 * u,
      b = 7.35 + 3.15 * d - 0.23 * u,
      M = (0.35 + 0.32 * d) * (1 - h) ** 6
    return Q(w, x, 1.65 + (b + p) * L(g) + M)
  }
  n(
    20,
    12,
    (f, u) => s(2 * f - 1, u),
    Ye,
    (f, u) => (1 - 0.4 * (2 * f - 1) ** 4) * (0.72 + 0.24 * u),
  )
  for (let f of ht) {
    let u = function (h, d, m, g, w, y, x = 6) {
      let b = new ie(Q(...h, 0), Q(...d, 0), Q(...m, 0)),
        M = g >= 0.04
      n(
        M ? 2 : 1,
        x,
        (v, k) => {
          let { x: z, y: P } = b.getPoint(k),
            C = b.getTangent(k),
            A = 0.03 + B(N * k),
            S = (2 * v - 1) * g * A,
            _ = v === 0.5 ? 0.13 * A : 0
          return s(f * (z - C.y * S), P + C.x * S * 0.6, y + _)
        },
        w,
        (v) => (v === 0.5 ? 1.4 : v ? 0.87 : 0.38),
      )
    }
    if (
      (n(20, 1, (h, d) => s(2 * h - 1, f > 0 ? 1 : 0, -2.1 * d), 4401700),
      n(20, 1, (h, d) => s(2 * h - 1, f > 0 ? 1 - 0.02 * d : 0.016 * d, 0.16), G),
      n(1, 12, (h, d) => s(f * (1 - 0.04 * h), d, 0.2), G),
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
    let p = (h) => 0.27 + 0.69 * h + 0.09 * B(2 * N * h)
    ;(n(
      3,
      9,
      (h, d) => {
        let m = p(d)
        return s(f * (m + (0.98 - m) * h), 0.02 + 0.81 * d, 0.11 + 0.13 * B(N * h))
      },
      i,
      (h, d) => 0.42 + h + d * 0.4,
    ),
      n(
        2,
        9,
        (h, d) => s(f * (p(d) + 0.043 * h), 0.02 + 0.81 * d, h === 0.5 ? 0.34 : 0.2),
        G,
        (h) => (h === 0.5 ? 1.5 : 0.46),
      ),
      u([0.52, 0.14], [0.83, 0.24], [0.91, 0.59], 0.039, a.trim, 0.3),
      u([0.15, 0.08], [0.23, 0.32], [0.67, 0.51], 0.021, c, 0.19),
      u([0.025, 0.39], [0.19, 0.58], [0.95, 0.74], 0.093, i, 0.28, 10),
      u([0.025, 0.39], [0.21, 0.66], [0.95, 0.74], 0.042, G, 0.43, 10),
      u([0.09, 0.52], [0.43, 0.86], [0.84, 0.86], 0.034, c, 0.21),
      u([0.24, 0.67], [0.36, 0.81], [0.19, 0.92], 0.024, G, 0.25),
      u([0.46, 0.59], [0.58, 0.47], [0.39, 0.43], 0.023, G, 0.31),
      u([0, 0.46], [0.22, 0.62], [0, 0.84], 0.047, G, 0.34))
  }
  if (t) return
  let l = s(0, 0.618, 0.27)
  ;(o(l.toArray(), 1.04, 2.31, c), (l.z += 0.54), o(l.toArray(), 0.78, 1.65, a.glow))
}
function Lr({ plume: n, jewel: o }, r) {
  for (let a of ht) {
    for (let t = 0; t < 6; t++)
      n(
        [8 * a, 3 + t, 5],
        [17 * a, 3 + 2 * t, -9],
        [(19 - t) * a, 5 + t * 4, -22 + 2 * t],
        [1.5 * a, -3.3, -0.6],
        t % 3 ? Ye : G,
      )
    ;(n([6 * a, -1, 8], [12 * a, 9, 6], [14 * a, 21, -2], [1.8 * a, -1, 1.9], G),
      n([0, 8, 11.3], [7 * a, 13, 12], [12 * a, 9, 2], [0, 1.8, 0], G),
      n([0, 7, 11.7], [2 * a, 14, 11.5], [7 * a, 17, 7], [1.4 * a, 0, 0.8], G),
      o([10 * a, 6, 6], 1.4, 2.9, r.glow))
  }
  ;(o([0, 11, 11.5], 2.3, 6.2, G), o([0, 11, 13.2], 1.1, 2.5, 16774320))
}
function Or({ surface: n, plume: o, jewel: r }, a) {
  function t(e, c) {
    return Q(c * B(e), 7 + c * L(e), -12 - 0.28 * c * L(e))
  }
  for (let e of [16.5, 17.7]) n(48, 1, (c, i) => t(2 * N * c, e + 0.52 * i), e < 17 ? G : ve)
  for (let e = 0; e < 16; e++) {
    let c = (e * N) / 8,
      i = (s) => t(c, s).toArray()
    ;(o(i(14), i(17), i(e % 2 ? 19 : 21), [L(c), -B(c), 0], ve, 3),
      e % 4 === 0 && r(i(18), 0.84, 1.7, a.glow))
  }
  for (let e of ht) {
    for (let c = 0; c < 6; c++) {
      let i = (c * N) / 3
      o(
        [11 * e, 5, 3],
        [12 * e, 5 + 3 * B(i), 3 + 3 * L(i)],
        [14 * e, 5 + 7 * B(i), 3 + 7 * L(i)],
        [0, L(i), -B(i)],
        G,
        3,
      )
    }
    ;(r([12 * e, 5, 3], 1.8, 2.3, ve),
      r([10 * e, -4, 4], 1.4, 2.8, a.glow),
      o([10 * e, 4, 4], [10 * e, 1, 4], [10 * e, -4, 4], [0.32, 0, 0], G, 3))
  }
  r([0, 8, 11.55], 1, 2.5, a.glow)
}
function Dr({ surface: n, plume: o, jewel: r }, a, t) {
  function e(i, s, l = 0) {
    let f = Zt(i),
      u = 1.45 * f,
      p = 0.69 * L(i * N * 5 + s * 3) + 0.42 * B(i * 22 - 4 * s),
      d = (14.1 + 2 * f ** 3 + l + p + 1.2 * B(N * s)) * B(1.45 * i) * (1 - s ** 5 * 0.14),
      m = -16 + (29.2 + 6 * B(N * s) + l + p) * L(u) * (1 - s ** 3) - 4 * f * (1 - s) ** 4,
      g = 16 - 6 * f - (29 - 7 * f) * B(1.57 * s) + 1.3 * s * p + l * L(N * s)
    return Q(d, m, g)
  }
  ;(n(
    24,
    12,
    (i, s) => e(2 * i - 1, s),
    a.cloth,
    (i, s) => 0.84 + 0.46 * L(10 * N * i + s * 3),
  ),
    n(24, 1, (i, s) => e(2 * i - 1, 0, -1.8 * s), 1380638))
  for (let i of [0, 0.042]) n(24, 1, (s, l) => e(2 * s - 1, i + 0.017 * l, 0.24), a.trim)
  let c = e(0, 0.79, 0.45)
  ;(r(c.toArray(), 1.9, 3.3, a.trim), r([c.x, c.y, c.z - 1.2], 1.2, 2.2, a.glow))
  for (let i of ht) {
    for (let s of [0.75, 0.8])
      n(
        12,
        1,
        (l, f) => {
          let u = t ? 1 - (1 - l) ** 2 : l ** 1.8
          return e(i * l * 0.67, s - 0.19 * u + 0.012 * f, 0.62)
        },
        a.trim,
      )
    if (t) {
      for (let s = 0; s < 2; s++)
        n(
          2,
          14,
          (l, f) => {
            let u = f * 14 + N * s
            return Q(i * (8.3 + 0.72 * L(u) + l * 1.7), 4 - 21 * f, 7 + 0.75 * B(u) + 2 * f)
          },
          ve,
          (l) => 0.95 - 0.8 * l,
        )
      r([9.2 * i, -16, 9], 1.6, 1.8, G)
    } else
      for (let s = 1; s <= 4; s++) {
        let l = (i * s) / 7,
          f = e(l, 0.148),
          { x: u, y: p, z: h } = f
        ;(o(
          e(l, 0.155, -1.2).toArray(),
          [u, p + 3, h - 1],
          [u + 3 * i, p + 7, h - 3 - s],
          [i * 1.6, -1.1, 1],
          a.trim,
        ),
          r(e(l, 0.14, 1).toArray(), 1.1, 1.9, a.glow))
      }
  }
  if (t) {
    let i = e(0.47, 0.22)
    for (let s = 0; s < 5; s++)
      o(
        i.toArray(),
        [18, 9 + 3.7 * s, -1],
        [21 - s, 7 + 4 * s, -15],
        [1.9, -2.8, -0.8],
        s === 0 ? Ye : s % 2 ? 2315947 : 2398414,
      )
    ;(r(i.toArray(), 3.1, 3.9, G), r(e(0.47, 0.22, 2).toArray(), 1.8, 2.6, a.glow))
    for (let s of ht) n(12, 1, (l, f) => e(s * (0.02 + l * 0.62), 0.04 + B(N * l) * 0.13 + 0.013 * f, 0.3), G)
  } else
    (n(
      24,
      2,
      (i, s) => e((2 * i - 1) * 0.67, 0.12 + 0.058 * s, 0.48),
      a.trim,
      (i, s) => (s === 0.5 ? 1.4 : 0.55),
    ),
      r(e(0, 0.145, 0.8).toArray(), 2, 4, a.trim),
      r(e(0, 0.145, 2).toArray(), 1.3, 2.4, a.glow))
}
function Ur({ surface: n, plume: o, jewel: r }, a, t) {
  let c = t ? 12199477 : G,
    i = t ? 15 : 16
  ;(n(
    18,
    8,
    (s, l) => {
      let f = 2 * N * s + l * 1.5,
        u = (5 + 0.55 * L(f * 6)) * (0.01 + B(N * l))
      return Q(u * L(f), i + (l - 0.5) * 12, -3 - 8 * l + u * B(f))
    },
    2563366,
    (s) => 0.9 + 0.48 * L(N * 12 * s),
  ),
    n(
      16,
      2,
      (s, l) => Q(5.3 * L(2 * N * s), i - 3 + l * 1.8, -7 + 5.3 * B(2 * N * s)),
      c,
      (s, l) => (l === 0.5 ? 0.6 : 1.25),
    ))
  for (let s of ht)
    (o([s, 12, 8], [8 * s, 12, 12], [9 * s, -4, 10], [1.4 * s, -0.6, 0.4], 2563366),
      t
        ? (o([s, 15, -9], [13 * s, 22, -20], [6 * s, -12, -34], [3, 3, 0], 2563366, 8),
          o([s, 15, -8], [5 * s, 18, -23], [14 * s, -16, -38], [2.5, 0, 0.6], c, 8))
        : (o([0, 6, 11.9], [5 * s, 9, 11.8], [5 * s, 14, 10], [0.9 * s, -1, 0.4], G),
          o([4 * s, 5, 10.7], [8 * s, 10, 8.9], [9 * s, 15, 4], [1.2, -0.5, 0.3], G),
          o([0, 16, -6], [9 * s, 19, -10], [12 * s, 4, -22], [0.6, 1.2, 0.6], G)))
  t || r([0, 9, 11.25], 1.15, 3.3, a.glow)
}
function Gr({ surface: n, plume: o }, r) {
  let a = r ? [1445655, 2693922, 4665654] : [6779790, 11055044, 15330808],
    t = a[0]
  n(
    28,
    9,
    (c, i) => {
      let s = 2 * N * c,
        l = (1 - i) * (1.6 - 0.59 * L(s))
      return Q(9.7 * B(s) * B(l), 6 + 11.4 * L(l), 10.7 * L(s) * B(l) - 1.3)
    },
    t,
    (c, i) => 0.7 + 0.26 * i + 0.18 * B(N * 28 * c),
  )
  function e(c, i, s, l, f) {
    let u = new ie(Q(...c), Q(...i), Q(...s)),
      p = Q(...l),
      h = u.getTangent(0.5).cross(p).multiplyScalar(0.68)
    ;(h.dot(u.getPoint(0.5).sub(Q(0, 7, 0))) < 0 && h.negate(),
      n(
        4,
        7,
        (d, m) => {
          let g = (1 - m) ** 0.72 * (0.6 + 2.8 * m) + 0.005
          return u
            .getPoint(m)
            .addScaledVector(p, (2 * d - 1) * g)
            .addScaledVector(h, (0.2 + B(d * N)) * g)
        },
        a[f],
        (d, m) => (0.52 + 0.7 * m) * (0.62 + 0.84 * B(N * d) + 0.28 * L(d * N * 4)),
      ))
  }
  for (let c = -5; c <= 5; c++) {
    let i = c * 1.57,
      s = 15.3 - 0.43 * Zt(i),
      l = 10.7 - Zt(i) * 0.85 + 2.2 * L(c * 2.6),
      f = 2.9 + 2.4 * B(c * 7.9),
      u = -13 - 2.2 * L(c)
    ;(e(
      [i, s - 4, 7.2],
      [i - 1.1, s + 7.3, 1.2],
      [i * 1.12 + f, l, u],
      [1.97, -0.13 * i, 0.32],
      1 + (Zt(c) % 2),
    ),
      o(
        [i, s - 3.1, 8.1],
        [i - 2.2, s + 8.2, 1.4],
        [i + f * 1.26, l + 1.9, u - 0.6],
        [0.47, -0.07 * i, 0.1],
        a[2],
        7,
      ))
  }
  for (let c of ht) {
    for (let i = 0; i < 7; i++) {
      let s = 12 - i * 2.18,
        l = -13.7 - 2.8 * B(i),
        f = s - 5.7 + 2.8 * L(i * 2.6)
      ;(e(
        [c * 7.6, s, 4.7],
        [c * (12.4 - 0.22 * i), s + 1.3, -4.4],
        [c * (8.6 + 1.9 * L(i * 2)), f, l],
        [0.25 * c, 1.9, 0.32],
        (i % 2) + 1,
      ),
        o([c * 7.7, s, 5.1], [c * 13.8, s + 1.8, -4], [c * 9.6, f - 0.6, l], [0.21 * c, 0.43, 0.28], a[2], 8))
    }
    ;(e([c * 2.4, 13, 6.8], [c * 9.7, 16.2, 11.5], [c * 8.6, 1.4, 8.3], [1.24, -1.15, 0.32], 1),
      e([c * 6.6, 9, 6.7], [c * 11, 6.3, 6.6], [c * 8.85, -3, 4], [0.96, -0.2, 1.07], 2),
      o([c * 3.3, 13, 8], [c * 11, 15, 13.5], [c * 7.4, 1, 9.6], [0.56, -0.61, 0.21], a[1], 9))
  }
  if (!r) {
    e([-3, 14, 6.3], [3, 18, 15], [6.5, 6.6, 9.2], [1.75, -1.8, 0.4], 2)
    return
  }
  n(
    40,
    8,
    (c, i) => {
      let s = c * 2 * N,
        l = 0.24 * B(i * 4 * N + s)
      return Q((10.2 + l) * B(s), 8.4 + 5.6 * i - 1.2 * L(s) + 0.95 * B(s), (12.18 + l) * L(s) - 0.34)
    },
    12067850,
    (c, i) => 0.75 + 0.32 * B(4 * N * i + 2 * N * c),
  )
  for (let c of ht)
    (n(
      24,
      2,
      (i, s) => {
        let l = c * i * 2.25,
          f = 11.1 - 1.2 * L(l) + 0.95 * B(l) + 1.02 * B(6 * l)
        return Q(10.65 * B(l), f + (s - 0.5) * 0.64, 12.69 * L(l) - 0.33)
      },
      G,
      (i, s) => (s === 0.5 ? 1.6 : 0.56),
    ),
      o([0, 11, -11], [c * 11, 15, -23], [c * 15, c * 6, -37], [1.3, 1.51, -0.44], 14629641, 9))
}
function Qr({ plume: n, jewel: o, surface: r }, a, t) {
  let e = t === 'hammer',
    c = t === 'spear' ? 9901360 : a.cloth
  if (e)
    for (let i of ht)
      r(
        10,
        14,
        (s, l) => {
          let f = 2 * N * s,
            u = (1 - l) * (3 + 0.33 * L(N * 14 * l))
          return Q(i * (7 + 6 * B(l * N * 0.8) + u * L(f)), 6 + 14 * l, 7 + u * B(f) - 9 * l * l)
        },
        a.trim,
        (s, l) => 0.63 + 0.4 * L(N * 14 * l) + 0.32 * L(2 * N * s),
      )
  r(
    32,
    4,
    (i, s) => {
      let l = i * 2 * N
      return Q(10.7 * B(l), 9 + s * 1.7 - 2 * L(l), 11.8 * L(l))
    },
    a.trim,
    (i, s) => 0.82 + 0.35 * L(4 * N * s),
  )
  for (let i of ht)
    (o([i * 9, 7, 6], 1.6, 2.9, a.trim),
      o([i * 9, 7, 7], 0.92, 1.86, a.glow),
      e ||
        (n([8 * i, 5, 8], [15 * i, 8, 2], [12 * i, 18, -8], [1.6 * i, -0.9, 1], a.trim),
        n([9 * i, 6, 5], [15 * i, 10, -4], [15 * i, 12, -18], [1, -2, -0.75], c)),
      t === 'spear' && n([0, 11, -10], [9 * i, 17, -19], [8 * i, -6, -29], [1.6, 0.4, -0.6], c, 9))
}
function Mo(n, o, r) {
  let a = n.getObjectByName('head'),
    t = outfits[o].hood,
    e = outfits[o].body === 'male',
    c = Nr()
  ;(Er(c, o, r),
    t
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
  let i = new nt({
      vertexColors: !0,
      roughness: 0.36,
      metalness: 0.2,
      side: ut,
    }),
    s = new yt(c.finish(), i)
  ;((s.name = 'visage'),
    (s.castShadow = s.receiveShadow = !0),
    s.quaternion.setFromRotationMatrix(Wr),
    e && s.scale.set(1.055, 1.055, 1.09))
  let l = []
  return (
    n.traverse((f) => {
      !f.visible ||
        (!(t && f.parent === a && f.isGroup) && !(f.isMesh && /_(CORNEA|EYES|LASHES)$/.test(f.name))) ||
        (l.push(f), (f.visible = !1))
    }),
    a.add(s),
    {
      dispose() {
        ;(s.removeFromParent(), s.geometry.dispose(), i.dispose())
        for (let f of l) f.visible = !0
      },
    }
  )
}
var { PI: Kt, cos: _e, sin: Jt, min: Lt, max: It, sqrt: Hr } = Math,
  zo = Kt * 2
function vo(n, o) {
  let r = n / 256,
    a = n * 2,
    t = o ? o.slice() : new Uint8Array(a * n)
  function e(c) {
    let i = n * c
    function s([p, h, d], [m, g, w = d]) {
      let y = (128 + p) * r,
        x = h * r,
        b = (m - p) * r,
        M = (g - h) * r,
        v = 1 / It(0.001, b * b + M * M),
        k = It(d, w) * r + 1,
        z = It(0, Math.floor(y + Lt(0, b) - k)),
        P = Lt(n - 1, y + It(0, b) + k),
        C = It(0, Math.floor(x + Lt(0, M) - k)),
        A = Lt(n - 1, x + It(0, M) + k)
      for (let S = C; S <= A; S++) {
        let _ = S * a + i,
          F = S + 0.5 - x
        for (let I = z; I <= P; I++) {
          let j = I + 0.5 - y,
            q = Lt(1, It(0, (j * b + F * M) * v)),
            W = (d + (w - d) * q) * r,
            E = W - Hr((j - b * q) ** 2 + (F - M * q) ** 2)
          if (E <= -0.5) continue
          let O = Lt(1, E + 0.5) * (194 + (61 * E) / (W + 0.1))
          O > t[_ + I] && (t[_ + I] = O)
        }
      }
    }
    function l(p, h, d) {
      let m = p
      for (let g = 1; g <= 10; g++) {
        let w = g / 10,
          y = 1 - w,
          x = p.map((b, M) => y * y * b + 2 * y * w * h[M] + w * w * d[M])
        ;(s(m, x), (m = x))
      }
    }
    function f(p, h, d, m, g) {
      let w = [p, h - m, g]
      for (let y = 1; y <= 52; y++) {
        let x = (y * zo) / 52,
          b = [p + Jt(x) * d, h - _e(x) * m, g]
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
    mask: t,
    panel: e,
  }
}
function _o({ thread: n, curl: o, gem: r }, a) {
  for (let t of [-1, 1]) {
    let e = (c) => c * t
    ;(n([e(124), 0, 2.8], [e(124), 188]), n([e(117), 0, 0.76], [e(117), 183]))
    for (let c = 4; c < 160; c += 26)
      (o([e(117), c, 0.3], [e(96), c + 7, 3.1], [e(117), c + 18, 0.3]),
        r(e(113), c + 9, 1.8, 4),
        o([e(111), c + 15, 0.3], [e(97), c + 15, 2.5], [e(100), c + 22, 0]))
    for (let c of [5, 158])
      (o([e(123), c, 2.5], [e(94), c + 21, 1.8], [0, c + 21, 0.5]),
        o([e(124), c, 1.3], [e(70), c + 8, 3.4], [e(61), c + 18, 0]),
        o([e(99), c + 11, 0.8], [e(69), c + 4, 2.7], [e(51), c + 9, 0]))
    ;(o([0, 179, 0.4], [e(34), 166, 4], [e(72), 165, 0.1]),
      a &&
        (o([e(114), 35, 0.1], [e(98), 107, 3.7], [0, 166, 1.3]),
        o([e(99), 101, 0.3], [e(89), 148, 4.2], [0, 175, 0.2]),
        o([0, 166, 1], [e(22), 157, 4.8], [e(22), 125, 0]),
        o([0, 61, 0], [e(42), 36, 5.1], [e(104), 26, 0]),
        n([e(87), 103, 0.1], [e(49), 128, 4]),
        n([e(49), 128, 4], [e(40), 145, 0.1])))
  }
  for (let [t, e] of [
    [181, 0.7],
    [186, 2.6],
    [201, 2],
    [206, 0.8],
    [246, 0.8],
    [251, 2.5],
  ])
    n([-128, t, e], [128, t])
  for (let t = -80; t <= 80; t += 32) {
    r(t, 226, 4.6, 10)
    for (let e of [-1, 1])
      (o([t, 212, 0.9], [t + e * 7, 224, 2.6], [t + e * 16, 226, 0.5]),
        o([t, 240, 0.9], [t + e * 7, 228, 2.6], [t + e * 16, 226, 0.5]))
  }
  for (let t of [-1, 1]) {
    ;(o([96 * t, 226, 0.6], [106 * t, 210, 3.1], [128 * t, 210, 0.75]),
      o([96 * t, 226, 0.6], [106 * t, 242, 3.1], [128 * t, 242, 0.75]),
      r(102 * t, 226, 1.9, 4.6))
    for (let e = 9; e < 181; e += 8) r(120 * t, e, 0.85, 2)
  }
  for (let t = -120; t <= 120; t += 12) r(t, 177, 1.1, 2.4)
  if (a) for (let t = 52; t < 160; t += 32) r(0, t, 4, 13)
}
function Xr({ curl: n, gem: o }, r) {
  for (let a of [-1, 1])
    if (r === 'thorn' || r === 'feather')
      for (let t = 0; t < 4; t++) {
        let e = 18 + t * 18,
          c = 112 - t * 8,
          i = r === 'thorn' ? c - 32 - 4 * t : c - 28
        n([a * e, c, 0], [a * (e + 4), c - 19, 6], [a * (e + 24), i, 0])
      }
    else if (r === 'sun' || r === 'star')
      for (let t of [28, 52, 76]) {
        let e = 103 - t * 0.47
        ;(o(a * t, e, 3.4, t === 52 ? 22 : 12),
          n([a * (t - 11), e, 0], [a * t, e - 2, 4], [a * (t + 11), e - 11, 0]))
      }
    else
      (n([a * 16, 114, 0], [a * 32, 75, 10], [a * 71, 63, 0]),
        n([a * 27, 97, 0.7], [a * 69, 97, 8], [a * 82, 56, 0]),
        n([a * 28, 78, 0.6], [a * 26, 66, 5], [a * 53, 55, 0]))
}
function Yr({ thread: n, ring: o, gem: r }, a) {
  let t = a === 'eclipse',
    e = a === 'star',
    c = e ? 8 : t ? 12 : 16
  ;(o(0, 102, 48, 20, 1.2), o(0, 102, 56, 24, e ? 0.6 : 1.7))
  for (let i = 0; i < c; i++) {
    let s = (zo * i) / c,
      l = (u, p) => [Jt(s) * u, 102 - _e(s) * u * 0.45, p],
      f = i % 2 ? 83 : 101
    ;(n(l(51, 0.2), l(64, e ? 5.6 : 3.75)),
      n(l(64, e ? 5.6 : 3.75), l(f, 0)),
      e ? n(l(0, i % 2 ? 3.6 : 7.1), l(f * 0.8, 0)) : t || n(l(14, 3.1), l(40, 0)))
  }
  if (t) {
    for (let i = 0; i < 40; i++) {
      let s = (l) => [34 * Jt(Kt * (l - 0.72)), 102 + 13 * _e(Kt * (l - 0.72)), 8 * Jt(Kt * l)]
      n(s(i / 40), s((i + 1) / 40))
    }
    ;(r(11, 98, 3.9, 10), n([-4, 98, 0], [11, 98, 2.7]), n([11, 98, 2.7], [27, 98, 0]))
  } else e ? r(0, 102, 9, 57) : o(0, 102, 11, 4.4, 3.3)
}
function Zr({ curl: n, gem: o }) {
  for (let r of [-1, 1])
    (n([0, 137, 1], [r * 74, 126, 13], [r * 39, 90, 0]),
      n([r * 43, 118, 3], [r * 99, 113, 9], [r * 78, 81, 0]),
      n([r * 67, 106, 2], [r * 61, 90, 7], [r * 102, 70, 0]),
      n([r * 30, 102, 0], [r * 28, 79, 9], [r * 61, 61, 0]),
      n([r * 71, 127, 0], [r * 43, 144, 6], [0, 151, 0]))
  ;(n([0, 133, 0.1], [-41, 110, 15], [0, 84, 5]),
    n([0, 84, 5], [25, 66, 6], [0, 48, 0]),
    n([0, 124, 0], [32, 104, 10], [8, 91, 0]),
    o(1, 108, 4, 12))
}
function Kr({ curl: n, gem: o, thread: r }, a) {
  for (let t of [-1, 1]) {
    if (a)
      (n([0, 151, 0.3], [t * 93, 114, 15], [t * 32, 64, 0]),
        n([t * 49, 108, 2], [t * 98, 94, 12], [t * 101, 61, 0]),
        n([t * 49, 114, 3], [t * 48, 126, 10], [t * 92, 124, 0]),
        n([t * 42, 110, 0], [t * 39, 89, 8], [0, 104, 1]),
        r([t * 39, 85, 0], [t * 68, 96, 4]),
        r([t * 68, 96, 4], [t * 71, 75, 0]))
    else {
      n([0, 101, 0.5], [t * 73, 88, 8], [t * 105, 62, 0])
      for (let e = 0; e < 4; e++)
        n(
          [t * (14 + e * 22), 134 - e * 9, 0],
          [t * (8 + e * 20), 110 - e * 4, 9.7],
          [t * (35 + e * 20), 95 - e * 4, 0],
        )
      n([t * 11, 141, 0.2], [t * 81, 130, 4.6], [t * 88, 106, 0.1])
    }
    n([0, 94, 0.2], [t * 23, 79, 6], [t * 41, 51, 0])
  }
  ;(o(0, 74, 5.2, 17), o(0, 120, 6.8, a ? 18 : 36))
}
var Jr = {
  lotus({ curl: n, gem: o }) {
    ;(o(0, -2, 2.6, 11), n([0, 9, 0.5], [13, 4, 4.8], [9, -10, 0]), n([0, 11, 1], [14, 12, 3.1], [18, -3, 0]))
  },
  raven({ curl: n, thread: o, gem: r }) {
    ;(r(0, 3, 2.8, 10),
      n([0, 9, 0.4], [17, 1, 6.5], [6, -12, 0]),
      o([10, 0, 1.9], [18, -6, 0]),
      n([0, -4, 0.4], [5, -6, 2.7], [0, -11, 0]))
  },
  orbit({ ring: n, gem: o, thread: r }) {
    ;(n(0, 0, 10, 10, 0.8),
      n(0, 0, 17, 4.6, 0.65),
      o(0, 0, 3.7, 14),
      r([0, 0, 2], [8, 0, 0]),
      o(8, -6, 1.4, 2.5))
  },
  crown({ thread: n, gem: o }) {
    ;(o(0, -1, 3.4, 12),
      n([0, 11, 0.6], [12, 4, 2.2]),
      n([12, 4, 2.2], [16, -7, 0]),
      n([4, 4, 1], [8, -9, 0]),
      n([4, 4, 1], [15, -4, 0.3]))
  },
  lily({ curl: n, gem: o, thread: r }) {
    ;(o(0, -2, 2.1, 12),
      n([0, 4, 0.4], [10, -15, 6.2], [15, -2, 0]),
      n([0, 4, 1.1], [7, 12, 3.4], [12, 5, 0]),
      r([0, 4, 1.1], [7, 4, 0.3]),
      o(0, 9, 1.8, 4.3))
  },
  forge({ thread: n, gem: o }) {
    ;(n([0, -6, 1.7], [16, -6, 1.7]),
      n([16, -6, 1.7], [6, 2, 1.4]),
      n([6, 2, 1.4], [12, 10, 0.8]),
      n([12, 10, 0.8], [0, 10, 1.4]),
      o(0, 2, 2.7, 6),
      o(6, -11, 1.4, 3))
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
function $r({ thread: n, ring: o, gem: r, curl: a }, t) {
  for (let e of [-1, 1]) {
    let c = (s) => (128 - s) * e,
      i = (s, l, f) => [c(s), 226 + l, f]
    if (t === 'sun' || t === 'star') {
      t === 'sun' && o(c(0), 226, 8.4, 6.8, 1.4)
      let s = t === 'sun' ? 8 : 4
      for (let l = 0; l <= s; l++) {
        let f = (l * Kt) / s,
          u = (p, h) => i(Jt(f) * 1.4 * p, _e(f) * p, h)
        n(u(s === 8 ? 8 : 0, s === 8 ? 1.6 : 2.6), u(l % 2 ? 10 : 14, 0))
      }
      r(c(0), 226, 3.6, 5.8)
    } else if (t === 'eclipse')
      (a(i(0, 10, 2.8), i(21, 9, 4.4), i(14, -9, 0)), r(c(0), 223, 3.7, 7), n(i(0, -3, 1.6), i(10, -3, 0)))
    else if (t === 'flame')
      (a(i(0, 11, 1), i(19, 8, 5), i(12, -6, 0)), a(i(0, 8, 0.4), i(6, 1, 5), i(0, -13, 0)))
    else if (t === 'feather') {
      r(c(0), 226, 2.2, 13)
      for (let s = 0; s < 3; s++) a(i(3, s * 6 - 3, 0.5), i(12, s * 5 - 5, 3.5), i(16 - s * 2, s * 5 - 11, 0))
    } else (r(c(0), 227, 3, 11), a(i(0, 9, 0.6), i(15, 3, 4.1), i(18, -8, 0)), n(i(11, 0, 2), i(7, -9, 0)))
  }
}
var Ze
function So(n, o) {
  if (Ze?.length !== n * n * 2) {
    let c = vo(n)
    ;(_o(c.panel(0), !1), _o(c.panel(1), !0), (Ze = c.mask))
  }
  let { mask: r, panel: a } = vo(n, Ze),
    t = a(0)
  Xr(a(1), o)
  let e = Jr[o]
  return e
    ? (ko(t, e, !0), ko(t, e, !1), r)
    : ($r(t, o),
      o === 'flame' ? Zr(t) : o === 'feather' || o === 'thorn' ? Kr(t, o === 'thorn') : Yr(t, o),
      r)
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
  let n = new Float32Array(12288)
  for (let o = 0; o < 96; o++) {
    let r = (Ke * o) / 96,
      a = 0.6 * Math.sin(2 * r)
    for (let t = 0; t < 128; t++) {
      let e = (Ke * t) / 128,
        c = Math.sin(2 * e - a),
        i = 0.63 * Math.cos(3 * r + e) + 0.35 * Math.sin(5 * e + r),
        s = Math.max(0, 1 - Math.abs(c + i) * 5.1),
        l = Math.cos(r + e) * Math.sin(2 * e - r),
        f = Math.cos(((t + 2 * o) * Math.PI) / 2)
      n[128 * o + t] = 0.88 + 0.095 * l + 0.18 * s + 0.064 * f
    }
  }
  return n
}
function ns() {
  let n = es(),
    o = new Float32Array(K)
  for (let t = 0; t < K; t++) {
    let e = (t * Ke) / K
    o[t] = 0.96 + 0.14 * Math.sin(3 * e + 0.4) + 0.05 * Math.sin(10 * e)
  }
  let r = new Uint8ClampedArray(K * K),
    a = 32637
  for (let t = 0; t < K; t++) {
    let e = Math.max(0, (t - 264) / 116),
      c = t >= 388 ? 0.92 + 0.12 * Math.cos(t * 0.13) : 1.08 - (0.15 * t) / K - 0.24 * e * e,
      i = Math.round(9 * Math.sin(t * 0.023)),
      s = (t % 96) * 128
    for (let l = 0; l < K; l++) {
      a = (Math.imul(a, 1664525) + 1013904223) >>> 0
      let f = a / 4294967296 - 0.5,
        u = c * o[(l + i) & (K - 1)],
        p = n[s + (l & 127)] + f * 0.13,
        h = u * p
      r[t * K + l] = 130 * h * h
    }
  }
  return r
}
var os
function rs(n) {
  let o = (os ??= ns()),
    r = So(K, n),
    a = new Uint8ClampedArray(Ot * K * 2)
  for (let e = 0; e < K; e++) {
    let c = e * Ot
    for (let i = 0; i < Ot; i++) {
      let s = c + i,
        l = o[e * K + (i & (K - 1))],
        f = r[s],
        u = s > Ot ? r[s - Ot - 1] : 0,
        p = Math.max(u, i > 2 ? r[s - 3] : 0),
        h = i >= K ? 0.76 : 1
      if (((a[s * 2] = l * h * (1 - Math.max(f, 0.8 * p) / 255)), !f)) continue
      let d = ((i + e * 2) & 3) * 0.048,
        m = (f - u) * 0.0018
      a[s * 2 + 1] = Math.max(1, f * (0.34 + 0.0032 * l + d + m))
    }
  }
  let t = new wn(new Uint8Array(a.buffer), Ot, K, ln)
  return (
    t.repeat.set(0.5, 1),
    (t.generateMipmaps = !0),
    (t.minFilter = cn),
    (t.magFilter = an),
    (t.anisotropy = 4),
    (t.needsUpdate = !0),
    t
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
  let r = new V(o.cloth ?? n.cloth).multiplyScalar(2),
    a = new V(ts[n.motif]).multiplyScalar(2),
    t = new V(o.trim ?? n.trim).multiplyScalar(1.22),
    e = new nt({
      color: r,
      map: rs(n.motif),
      side: ut,
    })
  return (
    (e.userData.brocade = {
      lining: a,
      trim: t,
    }),
    (e.onBeforeCompile = (c) => {
      ;((c.uniforms.lining = {
        value: a,
      }),
        (c.uniforms.filigree = {
          value: t,
        }),
        (c.fragmentShader =
          `uniform vec3 lining;
uniform vec3 filigree;
` + c.fragmentShader.replace('#include <map_fragment>', ss).replace('#include <emissivemap_fragment>', as)))
    }),
    e
  )
}
function is(n) {
  return Math.sign(n) * R.smoothstep(Math.abs(n), 0.08, 0.23)
}
function Fo() {
  let n = new T(),
    o = new T(),
    r = new T(),
    a,
    t
  function e(i, s, l) {
    ;(r.copy(i),
      n.subVectors(s, i),
      (t = n.dot(l)),
      n.addScaledVector(l, -t),
      (a = Math.max(1e-7, n.lengthSq())))
  }
  function c(i, s, l) {
    o.subVectors(i, r)
    let f = o.dot(s)
    o.addScaledVector(s, -f)
    let u = R.clamp((o.dot(n) + t * l) / a, 0, 1),
      p = o.addScaledVector(n, -u).lengthSq()
    return t * u - f + l - p / (2 * l)
  }
  return {
    fit: e,
    lift: c,
  }
}
function Co({ panels: n, rest: o }) {
  let r = Fo(),
    a = Fo(),
    t = new T(),
    e = []
  for (let { start: c, columns: i, rows: s } of n)
    for (let l = c * 3; l < (c + s * i) * 3; l += 3) {
      let f = -o[l + 1]
      f > 0.63 ||
        e.push({
          a: l,
          edge: is(o[l]),
          travel: 0.075 + f * 0.8,
          lift: Math.max(0, 0.09 - f * 0.67),
          tuck: Math.max(0, 0.11 - f * 0.6),
        })
    }
  return function (i, s, { back: l, up: f, side: u }, p) {
    ;(r.fit(s.upperarm_l, s.lowerarm_l, l), a.fit(s.upperarm_r, s.lowerarm_r, l))
    for (let h of e) {
      let { a: d } = h
      t.fromArray(i, d)
      let m = 0.09,
        g = Math.max(r.lift(t, l, m), a.lift(t, l, m))
      if (g <= 0) continue
      let w = Math.min(h.travel, g),
        y = Math.min(g - w, h.lift),
        x = h.edge * Math.min(g - w, h.tuck)
      ;((i[d] += w * l.x + y * f.x - x * u.x),
        (i[d + 1] = Math.max(p, i[d + 1] + w * l.y + y * f.y - x * u.y)),
        (i[d + 2] += w * l.z + y * f.z - x * u.z))
    }
  }
}
var cs = 0.125
function ls({ points: n, radiusSq: o, matrix: r }, a) {
  let t = r.elements,
    e = t[13] - a
  if (e > 0 && e * e > o * (t[1] ** 2 + t[5] ** 2 + t[9] ** 2)) return t[13]
  let c = 0
  for (let i = 0; i < n.length; i += 3) c = Math.min(c, n[i] * t[1] + n[i + 1] * t[5] + n[i + 2] * t[9])
  return Math.max(t[13], a - c)
}
function To(n, o) {
  let r = new Map(),
    a = new T()
  function t(f, u, p, h) {
    let { bones: d, boneInverses: m } = f.skeleton,
      { skinIndex: g, skinWeight: w } = f.geometry.attributes
    for (let y = 0; y < 4; y++) {
      let x = g.getComponent(u, y)
      if (!p[x] || w.getComponent(u, y) < cs) continue
      let b = d[x]
      if (!r.has(b)) {
        let v = o(b),
          k = o(b.parent),
          z = b.position.length() * b.parent.getWorldScale(a).x
        r.set(b, {
          bone: b,
          matrix: v,
          parent: k,
          length: z,
          rest: b.position.clone(),
          points: [],
          radiusSq: 0,
        })
      }
      let M = r.get(b)
      ;(a.copy(h).applyMatrix4(m[x]),
        M.points.push(a.x, a.y, a.z),
        (M.radiusSq = Math.max(M.radiusSq, a.lengthSq())))
    }
  }
  let e = []
  function c() {
    ;(n.traverse((f) => {
      let u = r.get(f)
      u && ((u.points = new Float32Array(u.points)), (u.prior = r.get(f.parent)), e.push(u))
    }),
      r.clear())
  }
  let i = new Y()
  function s(f, u) {
    let p = !1
    for (let h of e) ((h.height = ls(h, f)), h.height > h.matrix.elements[13] && (p = !0))
    if (p) {
      for (let h = e.length - 1; h >= 0; h--) {
        let { prior: d, height: m, length: g } = e[h]
        d && (d.height = Math.max(d.height, m - g))
      }
      for (let h of e) {
        let { matrix: d, parent: m, bone: g, height: w, length: y } = h,
          x = d.elements,
          b = m.elements
        if (w === x[13] && !h.prior?.moved) {
          h.moved = !1
          continue
        }
        h.moved = !0
        let M = Math.min(Math.max(w, b[13] - y), b[13] + y),
          v = Math.sqrt(Math.max(0, y * y - (M - b[13]) ** 2)),
          k = x[12] - b[12],
          z = x[14] - b[14],
          P = Math.max(0, v - Math.sqrt(k * k + z * z))
        ;(a.set(x[12] - u.x, 0, x[14] - u.z).setLength(P),
          (a.x += k),
          (a.z += z),
          a.lengthSq() < 1e-12 && a.set(0, 0, -1),
          a.setLength(v),
          (x[12] = b[12] + a.x),
          (x[13] = M),
          (x[14] = b[14] + a.z),
          g.position.setFromMatrixPosition(d).applyMatrix4(i.copy(m).invert()))
      }
    }
  }
  function l() {
    for (let { bone: f, rest: u } of e) f.position.copy(u)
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
  let r = new Map(),
    a = new T()
  return (
    n.traverseVisible((t) => {
      if (!t.isSkinnedMesh) return
      let { bones: e, boneInverses: c } = t.skeleton,
        i = e.map((u) => fs.test(u.name))
      if (!i.includes(!0)) return
      let { position: s, skinWeight: l, skinIndex: f } = t.geometry.attributes
      for (let u = 0; u < f.count; u++) {
        if (
          !i[f.getX(u)] ||
          (a.fromBufferAttribute(s, u).applyMatrix4(t.bindMatrix),
          o.add(t, u, i, a),
          a.z > -0.045 || a.y > 1.22)
        )
          continue
        let p = Math.round(a.y * ke) * 64 + Math.round(a.x * ke)
        if (r.get(p)?.z <= a.z) continue
        let h = []
        for (let d = 0; d < 4; d++) {
          let m = l.getComponent(u, d)
          if (!m) continue
          let g = f.getComponent(u, d),
            w = a.clone().applyMatrix4(c[g])
          h.push({
            bone: e[g],
            local: w,
            weight: m,
          })
        }
        r.set(p, {
          z: a.z,
          influences: h,
        })
      }
    }),
    [...r.values()]
  )
}
function Po(n) {
  let o = new Map()
  function r(u) {
    if (o.has(u)) return o.get(u).matrix
    let p = u !== n && u.parent ? r(u.parent) : null,
      h = new Y()
    return (
      o.set(u, {
        bone: u,
        parent: p,
        matrix: h,
      }),
      h
    )
  }
  let a = To(n, r),
    t = us(n, a)
  a.prepare()
  for (let { influences: u } of t) for (let p of u) p.matrix = r(p.bone)
  if (!o.size) return
  let e = [...o.values()],
    c = new Float32Array($t),
    i = new T(),
    s = new T()
  function l({ neck: u, back: p, up: h }, d, m) {
    a.reset()
    for (let { bone: g, parent: w, matrix: y } of e)
      (y.compose(g.position, g.quaternion, g.scale), w && y.premultiply(w))
    ;(a.settle(d, m), c.fill(0))
    for (let { influences: g } of t) {
      s.set(0, 0, 0)
      for (let { local: v, matrix: k, weight: z } of g) s.addScaledVector(i.copy(v).applyMatrix4(k), z)
      s.sub(u)
      let w = s.dot(p)
      if (w < 0.08) continue
      let y = -s.dot(h) * ke,
        x = Math.floor(y)
      if (x < 1 || x >= $t - 1) continue
      let b = Math.min(0.93, w + 0.074),
        M = y - x
      ;((c[x] = Math.max(c[x], b - 0.095 * Math.max(0, M - 0.6))),
        (c[x + 1] = Math.max(c[x + 1], b - 0.095 * Math.max(0, 0.4 - M))))
    }
    for (let g = $t - 2; g > 1; g--) c[g] = Math.max(c[g], c[g + 1] - 0.095)
    for (let g = 2; g < $t; g++) c[g] = Math.max(c[g], c[g - 1] - 0.095)
  }
  function f(u) {
    let p = u * ke
    if (p < 0 || p >= $t - 1) return 0
    let h = Math.floor(p)
    return c[h] + (c[h + 1] - c[h]) * (p - h)
  }
  return {
    update: l,
    clearance: f,
    dispose: a.reset,
  }
}
function ps(n, o) {
  let { skinIndex: r } = n.attributes,
    a = o.map(({ name: f }) => f.includes('_champ_cloak_'))
  if (!a.includes(!0)) return
  let t = []
  for (let f = 0; f < r.count; f++) a[r.getX(f)] && t.push(f)
  if (!t.length) return
  let e = Uint32Array.from(
    {
      length: r.count,
    },
    (f, u) => u,
  )
  function c(f) {
    for (; f !== e[f];) ((e[f] = e[e[f]]), (f = e[f]))
    return f
  }
  let i = n.index.array
  for (let f = 0; f < i.length; f += 3) {
    let u = c(i[f])
    ;((e[c(i[f + 1])] = u), (e[c(i[f + 2])] = u))
  }
  let s = new Set(t.map(c)),
    l = new Uint8Array(e.length)
  for (let f = 0; f < e.length; f++) {
    if (!s.has(c(f))) continue
    let u = o[r.getX(f)].name
    if (!u.includes('_champ_cloak_') && !u.startsWith('clavicle_')) return
    l[f] = 1
  }
  return l
}
function Io(n) {
  let o = []
  return (
    n.traverse(({ isSkinnedMesh: r, geometry: a, skeleton: t }) => {
      if (!r || !a.index || a.groups.length) return
      let e = ps(a, t.bones)
      if (!e) return
      let {
          index: c,
          drawRange: { start: i, count: s },
        } = a,
        l = c.array.slice(),
        f = 0
      for (let u of l) e[u] || (c.array[f++] = u)
      ;(a.setDrawRange(0, f),
        (c.needsUpdate = !0),
        o.push(() => {
          ;(c.array.set(l), a.setDrawRange(i, s), (c.needsUpdate = !0))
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
  for (let c = 0; c <= 14; c++) {
    let i = c / 14
    for (let s = 0; s < 37; s++) {
      let l = s / 36,
        f = (l - 0.5) * qo,
        u = Math.sin(f),
        p = Math.cos(f),
        d = 0.018 * Math.sin(i * Math.PI * 5.65 + 2.83 * u + 1.04 * p) + 0.006 * Math.sin(7 * f + i * 5),
        m = n.height - i * (n.height + 0.071 + 0.045 * Math.abs(p)),
        g = 0.025 * u + 0.015 * Math.sin(f * 3 + i * 3),
        w = Math.pow(i, 0.77),
        y = 0.112 + (n.stole ? 0.075 : 0.189) * w + d,
        x = 0.101 + (n.stole ? 0.06 : 0.132) * w + d
      ;(s < 36 && c < 14 && jo(a, o.length / 3, 37),
        o.push(u * y, m + g + (n.stole ? 0.037 * u * i : 0), x * p + 0.015),
        r.push(l, 0.765 + 0.233 * i))
    }
  }
}
function ms(n, o, r, a, t, e) {
  let {
      width: c,
      flare: i,
      length: s,
      offset: l = 0,
      spread: f = 0,
      lift: u,
      split: p = 0,
      curve: h = 0,
      torn: d = 0,
      slit: m = 0,
      bias: g = 0,
      scallop: w = 0,
      secondary: y = !1,
      weight: x = 1,
      minClearance: b = 0,
    } = n,
    M = c < 0.2,
    v = M ? 5 : c < 0.3 ? 11 : 21,
    k = Math.max(8, Math.ceil(s * 14)),
    z = o.length / 3,
    P = z + v,
    C = v * 3
  function A(S, _, F) {
    let I = o[S] - o[_],
      j = o[S + 1] - o[_ + 1],
      q = o[S + 2] - o[_ + 2],
      W = _ < P * 3 ? 0 : F * 0.5
    t.push(S, _, Math.hypot(I, j, q), F - W, W)
  }
  for (let S = 0; S < v; S++) {
    let _ = S / (v - 1),
      F = 2 * _ - 1,
      I = d * (0.63 * Math.sin(S * 73.15) ** 4 + 0.37 * Math.cos(S * 37.88) ** 4),
      j = Math.abs(Math.sin(F * Math.PI * 3)),
      q = h * F * F + p * (1 - Math.abs(F)) + I + g * F + m * Math.sin(F * Math.PI) ** 6 + w * j,
      W = q > 0 ? Math.min(3, (0.72 * s) / q) : 3,
      E = M ? 1 : c < 0.3 ? 2 : 3.5
    for (let O = 0; O < k; O++) {
      let D = O / (k - 1),
        U = (z + O * v + S) * 3,
        H = qo * E * _ + 0.48 * Math.sin(4.1 * D + 3 * F),
        J = (M ? 0.013 : 0.033) * (0.78 + 0.66 * D) * (Math.cos(H) + 0.32 * Math.sin(1.8 * H + 4 * D)),
        at = D - (q / s) * D ** W
      ;((o[U] = l + f * at + F * (c + (i - c) * at) * 0.5), (o[U + 1] = -0.019 - 0.024 * F * F - s * at))
      let _t = O === 0 && (e || M) ? 0.087 + 0.22 * b - 0.11 * Math.abs(o[U]) : 0.168 + b
      ;((o[U + 2] = _t + J - (M ? 0.012 : 0.062) * F * F),
        (r[(U / 3) * 2] = y ? 1 + _ : _),
        (r[(U / 3) * 2 + 1] = 0.742 * D),
        S < v - 1 && O < k - 1 && jo(a, U / 3, v))
    }
  }
  for (let S = 1; S < k; S++)
    for (let _ = 0; _ < v; _++) {
      let F = (z + S * v + _) * 3
      ;(A(F, F - C, 0.96),
        _ > 0 && A(F, F - 3, 0.86),
        _ > 1 && A(F, F - 6, 0.27),
        _ > 0 && A(F, F - C - 3, 0.29),
        _ < v - 1 && A(F, F - C + 3, 0.29),
        S >= 2 && A(F, F - C * 2, 0.33))
    }
  return {
    start: z,
    columns: v,
    rows: k,
    spread: f,
    lift: u,
    weight: x,
    minClearance: b,
  }
}
function Bo(n) {
  let o = [],
    r = [],
    a = [],
    t = []
  n.collar !== !1 && hs(n, o, r, a)
  let e = o.length,
    c = n.stole || n.collar === !1
  return {
    panels: n.panels.map((s) => ms(s, o, r, a, t, c)),
    index: a,
    uv: r,
    collarSize: e,
    rest: new Float32Array(o),
    constraints: new Float32Array(t),
  }
}
var { clamp: ot } = R,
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
  let o = new Y(),
    r = {},
    a = Wo.map((t) => {
      let e = n.getObjectByName(t)
      if (!e) throw new Error('Missing garment joint ' + t)
      return ((r[t] = new T()), e)
    })
  return () => {
    ;(n.updateWorldMatrix(!0, !0), n.parent ? o.copy(n.parent.matrixWorld).invert() : o.identity())
    for (let t = 0; t < a.length; t++) r[Wo[t]].setFromMatrixPosition(a[t].matrixWorld).applyMatrix4(o)
    return r
  }
}
function gs(n, o, r, a, t) {
  let e = a.x - r.x,
    c = a.y - r.y,
    i = a.z - r.z,
    s = 1 / Math.max(1e-7, e * e + c * c + i * i),
    l = t * t,
    f = Math.min(r.y, a.y) - t,
    u = Math.max(r.y, a.y) + t,
    p = Math.min(r.z, a.z) - t,
    h = Math.max(r.z, a.z) + t
  for (let d = o; d < n.length; d += 3) {
    if (n[d + 1] < f || n[d + 1] > u || n[d + 2] < p || n[d + 2] > h) continue
    let m = n[d] - r.x,
      g = n[d + 1] - r.y,
      w = n[d + 2] - r.z,
      y = ot((m * e + g * c + w * i) * s, 0, 1),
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
  let n = new T(),
    o = new T(),
    r = {
      impulse: o,
      draft: 0,
      sway: 0,
    }
  return function (t, e, c, i, s, l) {
    let f = ot(Number.isFinite(t.velocityX) ? t.velocityX : 0, -14, 14),
      u = ot(Number.isFinite(t.verticalSpeed) ? t.verticalSpeed : 0, -16, 16),
      p = ot(Number.isFinite(t.velocityZ) ? t.velocityZ : t.speed || 0, -14, 14),
      h = Math.cos(c),
      d = Math.sin(c),
      m = n.x * h - n.z * d,
      g = n.z * h + n.x * d
    l
      ? (n.set(f, u, p), o.set(0, 0, 0))
      : (o.set(m - f, n.y - u, g - p).multiplyScalar(1 - Math.exp(-32 * e)), n.set(m, n.y, g).sub(o))
    let w = -(f * i.x + p * i.z),
      y = -(f * s.x + p * s.z),
      x = ot(c / Math.max(e, 0.001) / 7, -1, 1)
    return (
      (r.draft = ot((Math.hypot(f, p) * 0.58 + y * 0.48) / 9 - u * 0.075, -0.4, 1.42)),
      (r.sway = ot(w / 8, -1, 1) * 0.88 + x * 0.48),
      r
    )
  }
}
function xs(n, o, r, a, t) {
  let { start: e, columns: c, rows: i, weight: s = 1, lift: l, spread: f } = n,
    { side: u, up: p, back: h, trail: d } = t,
    m = c * 3,
    g = new Float32Array(i * 2),
    w = f * 3.8 + e * 0.007,
    y = (0.13 + 0.14 * s) / i,
    x = 1 / Math.sqrt(s)
  return function (M, v, k, z, P) {
    let C = P ? 1 : z / (z + y),
      A = M.draft,
      S = M.sway
    for (let _ = 1; _ < i; _++) {
      let F = _ / (i - 1),
        I = _ * 2
      ;((A = g[I] + (A - g[I]) * C), (S = g[I + 1] + (S - g[I + 1]) * C), (g[I] = A), (g[I + 1] = S))
      let j = (0.52 + F * 0.66) * x,
        q = Math.sin(3.6 * k - 5.5 * F + w),
        W = Math.sin(7.4 * k - 9.2 * F - w),
        E = j * (0.21 * q + 0.15 * W),
        O = l + 0.78 * A * x + 0.21 - 0.32 * s * F,
        D = ot(O + E - 0.61 * Math.abs(v), -0.08, 1.77),
        U = S + j * (0.17 * W - 0.18 * q),
        H = Math.sin(D),
        J = Math.cos(D),
        at = F * 0.76,
        wt = (h.x + (d.x - h.x) * at) * H - p.x * J + u.x * U,
        _t = (h.y + (d.y - h.y) * at) * H - p.y * J + u.y * U,
        Gt = (h.z + (d.z - h.z) * at) * H - p.z * J + u.z * U,
        Ae = 1 / Math.sqrt(1e-8 + wt * wt + _t * _t + Gt * Gt),
        ee = p.x * H + h.x * J,
        Vt = p.y * H + h.y * J,
        qt = p.z * H + h.z * J,
        Yo = 6.2 * k - 8.3 * F + w,
        Zo = 12.8 * k - 14 * F - w,
        Ko = (4.4 + 5.7 * Math.abs(A) + 3.6 * Math.abs(S)) * j
      for (let ne = 0; ne < c; ne++) {
        let ft = (e + _ * c + ne) * 3,
          Rt = ft - m,
          oe = (o[Rt + 1] - o[ft + 1]) * Ae,
          Fe = o[ft] - o[Rt],
          Ce = o[ft + 2] - o[Rt + 2],
          re = (ne * 2) / (c - 1) - 1,
          en = Math.sin(Yo + re * 3.2) + 0.7 * Math.sin(Zo - re * 5.6),
          Te = oe * en * F * 0.11 * x
        ;((r[ft] = r[Rt] + wt * oe + u.x * Fe + h.x * Ce + ee * Te),
          (r[ft + 1] = r[Rt + 1] + _t * oe + u.y * Fe + h.y * Ce + Vt * Te),
          (r[ft + 2] = r[Rt + 2] + Gt * oe + u.z * Fe + h.z * Ce + qt * Te))
        let Pe = en * (0.6 + re * re) * Ko
        ;((a[ft] = ee * Pe), (a[ft + 1] = Vt * Pe - 5.9 * s), (a[ft + 2] = qt * Pe))
      }
    }
  }
}
function bs({ rest: n, collarSize: o, panels: r }, a, t) {
  let e = new T(),
    c = new T(),
    i = new T(),
    s = new T(),
    l = new T(),
    f = new T(),
    u = ys(),
    p = {
      side: e,
      up: c,
      back: i,
      trail: f,
    },
    h = r.map((g) => xs(g, n, a, t, p))
  function d(g, w, y) {
    for (let x = g; x < w; x += 3) {
      let b = n[x],
        M = n[x + 1],
        v = n[x + 2]
      ;((a[x] = s.x + e.x * b + c.x * M + i.x * v),
        (a[x + 1] = Math.max(y, s.y + e.y * b + c.y * M + i.y * v)),
        (a[x + 2] = s.z + e.z * b + c.z * M + i.z * v))
    }
  }
  function m(g, w, y, x, b, M, v) {
    ;(s.copy(g.neck_01),
      c.subVectors(s, g.pelvis).normalize(),
      e.subVectors(g.upperarm_l, g.upperarm_r).normalize(),
      i.crossVectors(c, e).normalize(),
      e.crossVectors(i, c),
      l.subVectors(g.thigh_l, g.thigh_r).normalize(),
      f.crossVectors(c, l).normalize())
    let k = Math.asin(ot(f.y, -1, 1)),
      z = u(w, y, x, e, i, M)
    d(0, o, v)
    for (let P = 0; P < r.length; P++) {
      let { start: C, columns: A } = r[P]
      ;(d(C * 3, (C + A) * 3, v), h[P](z, k, b, y, M))
    }
    return z.impulse
  }
  return {
    guide: m,
    back: i,
    neck: s,
    side: e,
    up: c,
  }
}
function Ms({ panels: n }, o, r) {
  let { neck: a, side: t, up: e, back: c } = r,
    i = 20,
    s = 16,
    l = 16,
    f = new Float32Array(i * s),
    u = new Float32Array(i * s),
    p = [...n].sort((m, g) => m.minClearance - g.minClearance)
  function h(m, g, w) {
    ;((f[m] += w * g), (u[m] += w))
  }
  function d(m, g, w, y) {
    let x = m[g] + w * (m[g + 1] - m[g]),
      b = m[g + i] + w * (m[g + i + 1] - m[g + i])
    return x + y * (b - x)
  }
  return function (g) {
    ;(f.fill(0), u.fill(0))
    for (let { start: w, rows: y, columns: x, minClearance: b } of p) {
      let M = w + Math.min(10, y) * x,
        v = b ? w + x : w
      for (let k = v; k < M; k++) {
        let z = k * 3,
          P = o[z] - a.x,
          C = o[z + 1] - a.y,
          A = o[z + 2] - a.z,
          S = (i - 1) / 2 + l * (t.x * P + t.y * C + t.z * A),
          _ = 3 - l * (e.x * P + e.y * C + e.z * A)
        if (S < 0 || S >= i - 1 || _ < 0 || _ >= s - 1) continue
        let F = Math.floor(S),
          I = Math.floor(_),
          j = I * i + F,
          q = c.x * P + c.y * C + c.z * A,
          W = S - F,
          E = _ - I
        if (!b)
          (h(j, q, (1 - W) * (1 - E)),
            h(j + 1, q, W * (1 - E)),
            h(j + i, q, (1 - W) * E),
            h(j + i + 1, q, W * E))
        else {
          let O = d(u, j, W, E)
          if (O < 1e-4) continue
          let D = d(f, j, W, E) / O - q + 0.042
          if (D <= 0 || D >= 0.17) continue
          let U = Math.min(D, 0.024, 0.17 - D) * Math.min(O * 2, 1)
          ;((o[z] += c.x * U), (o[z + 1] = Math.max(g, o[z + 1] + c.y * U)), (o[z + 2] += c.z * U))
        }
      }
    }
  }
}
function vs(n, o) {
  let r = new Float32Array(n.rest.length)
  for (let { start: a, columns: t, rows: e, minClearance: c = 0 } of n.panels)
    for (let i = 1; i < e; i++) {
      let s = i / (e - 1)
      for (let l = 0; l < t; l++) {
        let f = (a + i * t + l) * 3,
          u = n.rest[(a + l) * 3 + 1] - n.rest[f + 1],
          p = o ? 0.12 + 0.214 * Math.min(1, u * 1.89) : 0.113 + 0.084 * Math.min(1, u * 2.45)
        ;((r[f] = s), (r[f + 1] = Math.min(0.28 * s + 0.51 * s * s, 0.78 * u)), (r[f + 2] = p + c))
      }
    }
  return r
}
function _s(n, o, r, a) {
  let { collarSize: t, constraints: e } = n,
    c = new Float32Array(o.length),
    i = new Float32Array(o.length),
    s = new Float32Array(o.length),
    l = i.subarray(0, t),
    f = bs(n, i, s),
    { guide: u, back: p, neck: h, up: d } = f,
    m = Ms(n, o, f),
    g = vs(n, r),
    w = Co(n),
    y = 0,
    x = 0,
    b = 0
  function M(k) {
    for (let z = t; z < o.length; z += 3) {
      if (!g[z]) {
        ;((o[z] = i[z]), (o[z + 1] = i[z + 1]), (o[z + 2] = i[z + 2]))
        continue
      }
      let P = i[z] - o[z],
        C = i[z + 1] - o[z + 1],
        A = i[z + 2] - o[z + 2],
        S = g[z + 1],
        _ = P * P + C * C + A * A
      if (_ > S * S) {
        let O = 1 - S / Math.sqrt(_)
        ;((o[z] += P * O), (o[z + 1] += C * O), (o[z + 2] += A * O))
      }
      let F = o[z] - h.x,
        I = o[z + 1] - h.y,
        j = o[z + 2] - h.z,
        q = -(F * d.x + I * d.y + j * d.z),
        W = Math.max(g[z + 2], a?.clearance(q) ?? 0),
        E = Math.min(W, h.y - k) - (F * p.x + I * p.y + j * p.z)
      ;(E > 0 && ((o[z] += p.x * E), (o[z + 1] += p.y * E), (o[z + 2] += p.z * E)),
        (o[z + 1] = Math.max(k, o[z + 1])))
    }
  }
  function v(k, z, P) {
    let C = Math.cos(z),
      A = Math.sin(z),
      S = Math.exp(-4.6 * k) * Math.min(2, k / x)
    for (let _ = t; _ < o.length; _ += 3) {
      let F = g[_]
      if (!F) {
        ;((o[_] = i[_]), (o[_ + 1] = i[_ + 1]), (o[_ + 2] = i[_ + 2]))
        continue
      }
      let I = o[_],
        j = o[_ + 1],
        q = o[_ + 2],
        W = I - c[_],
        E = j - c[_ + 1],
        O = q - c[_ + 2],
        D = 21 + 186 * (1 - F) ** 2,
        U = 0.16 + 0.68 * F,
        H = k * U,
        J = (W * C - O * A) * S + H * P.x,
        at = E * S + H * P.y,
        wt = (O * C + W * A) * S + H * P.z
      ;((c[_] = I + (I * (C - 1) - q * A) * U),
        (c[_ + 1] = j),
        (c[_ + 2] = q + (q * (C - 1) + I * A) * U),
        (o[_] = c[_] + ot(J, -0.115, 0.115) + ((i[_] - I) * D + s[_]) * k * k),
        (o[_ + 1] = j + ot(at, -0.115, 0.115) + ((i[_ + 1] - j) * D + s[_ + 1]) * k * k),
        (o[_ + 2] = c[_ + 2] + ot(wt, -0.115, 0.115) + ((i[_ + 2] - q) * D + s[_ + 2]) * k * k))
    }
  }
  return function (z, P, C, A) {
    let S = !x || A.reset || P > 0.16,
      _ = ot(P, 0, 1 / 15),
      F = S ? 1 : Math.max(1, Math.ceil(_ * 90 - 1e-7)),
      I = _ / F,
      j = ot(C / Math.max(_, 0.001), -4.2, 4.2)
    b = S ? 0 : R.damp(b, j, 19, _)
    let q = b * I,
      W = 0.021 - (Number.isFinite(A.height) ? Math.max(0, A.height) : 0)
    y = S ? 0 : y + _
    let E = u(z, A, _, b * _, y, S, W)
    ;(a?.update(f, W, z.pelvis), S ? o.set(i) : o.set(l))
    for (let O = 0; O < F; O++) {
      ;(S || v(I, q, E), E.set(0, 0, 0))
      for (let D = 0; D < 3; D++) {
        if ((ws(o, e), D !== 1)) for (let [U, H, J] of No) gs(o, t, z[U], z[H], J)
        ;(M(W), D !== 1 && m(W))
      }
      x = I
    }
    ;(w(o, z, f, W), S && c.set(o))
  }
}
function Eo(n, o, r = {}) {
  let a = Ro(o),
    t = Bo(a),
    e = new yt(new it(), Ao(a, r))
  ;((e.name = 'Class mantle'),
    (e.castShadow = e.receiveShadow = !0),
    (e.frustumCulled = !1),
    (e.matrixAutoUpdate = !1),
    n.updateMatrix(),
    e.matrix.copy(n.matrix).invert())
  let c = new qe(new Float32Array(t.rest.length), 3).setUsage(Ve)
  ;(e.geometry.setAttribute('position', c),
    e.geometry.setAttribute('normal', new qe(new Float32Array(t.rest.length), 3).setUsage(Ve)),
    e.geometry.setAttribute('uv', new Z(t.uv, 2)),
    e.geometry.setIndex(t.index))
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
      e.geometry.computeVertexNormals())
  }
  function h() {
    ;(e.removeFromParent(),
      s?.dispose(),
      u(),
      e.geometry.dispose(),
      e.material.map.dispose(),
      e.material.dispose())
  }
  return (
    n.add(e),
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
  let { gait: o, tracks: r } = n
  return r[o.walk[0]].weight + r[o.jog[0]].weight + r[o.sprint].weight > 0.6
}
function zs(n, o, r) {
  let a = o.effect?.skill.hits.find((e) => e > r),
    t = a == null ? n.firstHit : a - r
  return t > 0 ? Math.min(0.15, Math.max(0.066, t * 0.6)) : 0.066
}
function Lo(n, o, r) {
  let a = {
      serial: 0,
      fade: 1,
    },
    t = {},
    e,
    c,
    i
  function s(l, f, u) {
    let p = l.motionState,
      h = p?.frozen ? 0 : u,
      d = p && !p.locked && !p.action && f?.full,
      m = d && f.weight > 0.18,
      g = t.weapon !== l.weapon || t.frame !== p,
      w = !g && p?.action === 'attack' && t.action === 'attack' && p.start !== t.start && t.clip === l.clip
    if (!d || g) e = c = null
    else if (t.free)
      e
        ? ((e.time += h),
          (e.elapsed += h),
          (e.time >= e.end - e.release || (m && e.elapsed >= e.carry)) &&
            ((c = a.fade === 1 && t.weight < 0.05 ? e : null), (e = null)))
        : c && (a.fade === 1 ? (c = null) : (c.time += h))
    else {
      let M = o(t, m && ks(f)),
        v = M && n[M.clip]
      v &&
        v.seconds > M.time + 0.04 &&
        ((e = M),
        M.clip === t.clip && (e.time += h),
        (e.elapsed = 0),
        (e.end = v.seconds),
        (e.release = Math.min(0.2, (v.seconds - M.time) * 0.4)))
    }
    let y = w && l.time < t.time,
      x = y && t.time - l.time > 0.065
    ;((a.restart = x || (a.recovering && !d && a.clip === l.clip)),
      (a.delta = h),
      (a.outgoing = c),
      (a.recovering = !!e))
    let b = p?.action && r(l.clip, p)
    if (
      (d
        ? (a.duration = e?.blend ?? c?.release ?? (m ? 0.16 : 0.24))
        : b
          ? (a.duration = 0.035)
          : t.free && p?.action && !p.locked
            ? (a.duration = zs(p, n[l.clip], l.time))
            : (a.duration = 0.066),
      (a.clip = e?.clip ?? l.clip),
      (a.time = e?.time ?? (b ? Math.max(0, l.time - b) : l.time)),
      (a.loop = !e && l.loop),
      (g || l.clip !== t.clip || p?.action !== 'attack' || w) && (i = null),
      y && !x)
    ) {
      let M = n[l.clip].effect?.skill.hits.find((z) => z > t.time),
        v = Math.min(M ?? 1 / 0, l.time + 0.12),
        k = l.time - h
      i = {
        end: v,
        rate: (v - t.time) / (v - k),
      }
    }
    return (
      i && l.time < i.end ? (a.time = i.end - (i.end - l.time) * i.rate) : (i = null),
      (t.frame = p),
      (t.free = d),
      (t.weight = f?.weight ?? 0),
      (t.weapon = l.weapon),
      (t.clip = l.clip),
      (t.time = l.time),
      (t.action = p?.action),
      (t.start = p?.start),
      (t.section = p?.section),
      (t.aerial = p?.aerial),
      (t.airborne = l.y > 0.001),
      (t.locked = p?.locked),
      a
    )
  }
  return {
    update: s,
  }
}
var ze = new Map(Wn.map((n) => [n.id, Dn(n)]))
ze.set('gun-sword', {
  roll: Be.roll.clips,
  dash: Be.dash.clips,
})
ze.set('nodachi', {
  roll: ['roll_combat_f_0'],
})
var Ss = new Set([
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
    ...['bow', 'dual-swords', 'fists', 'staff', 'hammer'].map((n) => ze.get(n).counter),
  ]),
  As = new Set(['fists_grz_skill_m', 'staff_combo_attack_02_all', 'spear_buff', 'scythe_combo_attack_04_all'])
function Mt(n, o, r = 0.1, a = 0.1) {
  return {
    clip: n,
    time: o,
    blend: r,
    carry: a,
  }
}
function Fs(n, o, r) {
  let { action: a, weapon: t, clip: e, time: c, section: i, locked: s, airborne: l, aerial: f } = n
  if (s || a === 'ult' || a === 'hurt') return
  let u = Ln(t)
  if (l) {
    let m = o && u.jumpToRun
    return u.landing ? Mt(zt(m || u.landing), On(t, !!m), 0.095, 0.14) : void 0
  }
  if (!a || f) return
  if (a === 'guard' && u.guard) return Mt(zt(u.guard), 0, 0.07)
  let p = ze.get(t)
  if (a === 'roll' || a === 'dash') {
    let m = p?.[a]
    return o && u[a] && e === m?.[0] ? Mt(zt(u[a]), c, 0.08, 0.16) : m?.includes(e) ? Mt(e, c) : void 0
  }
  if (a === 'attack') {
    if (e === 'gun_fire_r' || e === 'gun_fire_l')
      return Mt(zt(e === 'gun_fire_r' ? u.shotRight : u.shotLeft), 0, 0.04, 0.16)
    let m = Nn(t)
    if (i < m.length && !r[e]?.effect?.skill?.skipReturn) {
      let g = m[i]
      return g && Mt(zt(g), En(t)[i], 0.15, 0.16)
    }
  }
  let h = r[e]
  if (Ss.has(e)) return Mt(e, c)
  let d = h?.effect?.skill
  if (d && d.hits.at(-1) <= c && !As.has(h.id)) return Mt(e, c)
}
function Cs(n, o) {
  return n !== Ie[0] || o.action !== 'attack' || o.elapsed >= o.firstHit
    ? 0
    : o.offset * (1 - smoothStep01(o.elapsed / o.firstHit))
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
  let o = new it()
  return (o.setAttribute('position', new Z(n, 3)), o.computeVertexNormals(), o)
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
      f = new Map(),
      u = s.map(([p, h, d, m, g = 0], w) => {
        let y = s[Math.max(0, w - 1)],
          x = s[Math.min(s.length - 1, w + 1)],
          b = Math.atan2(y[0] - x[0], x[1] - y[1]),
          M = d * Math.cos(b),
          v = d * Math.sin(b)
        return ([k, z], P, C) => [p + P * k * M, h + P * k * v, g + C * z * m]
      })
    for (let p = 1; p < l.length; p++) {
      let h = l[p - 1],
        d = l[p],
        m = h[2]
      f.has(m) || f.set(m, [])
      let g = f.get(m)
      for (let w of [-1, 1])
        for (let y of [-1, 1]) {
          let x = u[0](h, w, y),
            b = u[0](d, w, y)
          for (let M = 1; M < u.length; M++) {
            let v = u[M](d, w, y),
              k = u[M](h, w, y)
            ;(w === y
              ? g.push(...x, ...b, ...v, ...v, ...k, ...x)
              : g.push(...x, ...k, ...v, ...v, ...b, ...x),
              (x = k),
              (b = v))
          }
        }
    }
    for (let [p, h] of f) r(p, Je(h))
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
  for (let r = 1; r < o.length; r++) {
    let [a, t, e] = o[r - 1],
      [c, i] = o[r]
    n(e, new xt(i, t, c - a, 8, 1, !0).translate(0, (a + c) / 2, 0))
  }
}
function Do(n, o, r, a, t, e) {
  let c = [],
    i = e * 10,
    s = a * 0.52
  function l(u) {
    let p = (u * Math.PI) / 5,
      h = o + ((r - o) * u) / i,
      d = (m, g) => [m * Math.cos(p), h + g, -m * Math.sin(p)]
    return [d(0.89 * a, -s), d(1.22 * a, 0), d(0.89 * a, s)]
  }
  let f = l(0)
  for (let u = 1; u <= i; u++) {
    let p = l(u)
    for (let h = 0; h < 2; h++) c.push(...f[h], ...p[h], ...p[h + 1], ...f[h], ...p[h + 1], ...f[h + 1])
    f = p
  }
  n(t, Je(c))
}
function te(n, o, r, { base: a, wrap: t, accent: e, weight: c = 1, braided: i = !1 }) {
  let s = In * c,
    { gem: l } = st(n),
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
    [p + 0.006, s, a],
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
    Do(n, p, h, s, t, Math.max(2, Math.round((h - p) * 6))),
    i && Do(n, h, p, s * 1.04, 'bronze', 5))
  for (let d of lt) {
    l('ice', 0, o - 0.04, d * s * 1.93, 0.011, 0.027, 0.01)
    for (let m of [o + u / 2, r - u / 2])
      (l('gilt', 0, m, d * s * 1.71, s * 0.9, u * 0.52, 0.01),
        l(e, 0, m, d * (s * 1.71 + 0.005), s * 0.58, u * 0.34, 0.009),
        l('gilt', d * s * 1.71, m, 0, 0.01, u * 0.52, s * 0.9),
        l(e, d * (s * 1.71 + 0.005), m, 0, 0.009, u * 0.34, s * 0.58))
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
  let { ribbon: o, gem: r } = st(n)
  ;(te(n, -0.46, 0.054, {
    base: 'midnight',
    wrap: 'bronze',
    accent: 'ice',
  }),
    o(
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
    ;(o(vt, [
      [0, 0.107, 0.061, 0.042],
      [t * 0.093, 0.118, 0.071, 0.051],
      [t * 0.161, 0.137, 0.041, 0.04],
      [t * 0.188, 0.166, 0.017, 0.019],
      [t * 0.206, 0.214, 0.001, 0.001],
    ]),
      o(vt, [
        [t * 0.116, 0.123, 0.041, 0.046],
        [t * 0.126, 0.187, 0.025, 0.024],
        [t * 0.111, 0.243, 0.016, 0.02],
        [t * 0.078, 0.319, 0.001, 0.001],
      ]),
      o(Dt, [
        [t * 0.066, 0.098, 0.012, 0.026],
        [t * 0.115, 0.061, 0.009, 0.016],
        [t * 0.158, 0.053, 0.001, 0.001],
      ]))
    let e = (c, i) =>
      o(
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
    ;(r('gold', 0, 0.125, t * 0.048, 0.096, 0.117, 0.037),
      r('midnight', 0, 0.125, t * 0.062, 0.075, 0.087, 0.033),
      r('opal', 0, 0.125, t * 0.075, 0.043, 0.057, 0.035),
      r('ice', 0, 0.125, t * 0.097, 0.013, 0.031, 0.017))
  }
}
function qs(n) {
  let { ribbon: o, gem: r } = st(n, !0)
  ;(te(n, -1.02, 0.838, {
    base: 'ebony',
    wrap: 'iron',
    accent: 'jade',
  }),
    o(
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
  for (let t = 0; t < 3; t++) {
    let e = 0.045 + 0.124 * t,
      c = 1.096 - 0.027 * t
    o(vt, [
      [e, c, 0.042, 0.048],
      [e + 0.053, c + 0.051, 0.022, 0.022],
      [e + 0.093, c + 0.103 - 0.019 * t, 5e-4, 5e-4],
    ])
  }
  o(vt, [
    [-0.05, 0.907, 0.002, 0.002],
    [-0.008, 0.975, 0.062, 0.061],
    [0.081, 1.004, 0.047, 0.055],
    [0.154, 0.979, 0.021, 0.028],
    [0.193, 0.914, 0.001, 0.001],
  ])
  for (let t of lt) {
    o(vt, [
      [0, 0.831, 0.019, 0.021],
      [t * 0.039, 0.911, 0.032, 0.028],
      [t * 0.084, 0.974, 0.032, 0.031],
      [t * 0.165, 1.014, 0.001, 0.001],
    ])
    for (let e = 0; e < 3; e++) {
      let c = 0.751 + 0.072 * e
      o(vt, [
        [0, c, 0.011, 0.018],
        [t * 0.023, c + 0.047, 0.017, 0.019],
        [t * (0.048 + e * 0.013), c + 0.066, 0.001, 0.001],
      ])
    }
    for (let e = 0; e < 3; e++) {
      let c = 0.113 + e * 0.113,
        i = 1.007 - e * 0.023,
        s = (0.041 - e * 0.006) * t
      o(Dt, [
        [c, i, 0.012, 0.008, s],
        [c + 0.022, i + 0.054, 0.009, 0.008, s],
        [c + 0.083, i + 0.087, 0.001, 0.001, s],
      ])
    }
    ;(r('gold', 0, 1.037, t * 0.06, 0.065, 0.104, 0.031),
      r('ebony', 0, 1.037, t * 0.073, 0.054, 0.084, 0.027),
      r('opal', 0, 1.033, t * 0.089, 0.023, 0.058, 0.022))
  }
}
function Rs(n) {
  let { ribbon: o, gem: r } = st(n),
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
    (o(t, [
      [0, 0.68, 0.001, 0.001],
      [e * 0.024, 0.786, 0.031, 0.025],
      [e * 0.062, 0.849, 0.025, 0.021],
      [e * 0.123, 0.893, 0.018, 0.013],
      [e * 0.155, 0.965, 0.001, 0.001],
    ]),
      o(Dt, [
        [0, 0.692, 0.008, 0.022],
        [e * 0.03, 0.64, 0.006, 0.009],
        [0, 0.576, 0.001, 0.017],
      ]),
      r('gold', e * 0.083, 0.841, 0, 0.004, 0.053, 0.004),
      r('amethyst', e * 0.083, 0.777, 0, 0.018, 0.045, 0.018),
      r('ice', e * 0.083, 0.771, 0, 0.009, 0.032, 0.021),
      r('gold', 0, 0.831, 0.018 * e, 0.038, 0.061, 0.016),
      r('amethyst', 0, 0.831, 0.025 * e, 0.029, 0.049, 0.021),
      r('opal', 0, 0.831, 0.041 * e, 0.01, 0.027, 0.012))
  n('nebula', new yn(0.103, 1).translate(0, a, 0))
  for (let e of lt)
    (r('ice', 0, a, e * 0.097, 0.015, 0.086, 0.018),
      r('ice', 0, a, e * 0.095, 0.065, 0.013, 0.015),
      r('opal', 0, a, e * 0.104, 0.026, 0.028, 0.014),
      r('ice', e * 0.097, a, 0, 0.016, 0.078, 0.014),
      r('opal', e * 0.097, a, 0, 0.017, 0.012, 0.065))
  for (let [e, c, i, s, l] of [
    [0.161, 0.009, 0, 0, 'gold'],
    [0.178, 0.006, 1.32, 0.46, 'gold'],
    [0.211, 0.0045, 1.13, -0.63, 'gold'],
    [0.101, 0.004, -0.49, -0.56, 'ice'],
  ])
    n(l, new kt(e, c, 4, 20).rotateX(i).rotateZ(s).translate(0, a, 0))
  for (let e = 0; e < 8; e++) {
    let c = (Math.PI * e) / 4,
      i = Math.sin(c) * 0.161,
      s = a + Math.cos(c) * 0.161
    ;(r('gold', i, s, 0, 0.023, e ? 0.034 : 0.067, 0.017, -c),
      r('opal', i, s, 0, 0.009, e ? 0.018 : 0.033, 0.022, -c))
  }
}
function js(n) {
  let { ribbon: o, gem: r } = st(n)
  ;(te(n, -0.81, 0.962, {
    base: 'silk',
    wrap: 'gold',
    accent: 'scarlet',
    braided: !0,
  }),
    o(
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
    (o(vt, [
      [0, 1.078, 0.019, 0.024],
      [t * 0.04, 1.145, 0.024, 0.021],
      [t * 0.085, 1.177, 0.016, 0.018],
      [t * 0.131, 1.173, 0.001, 0.001],
    ]),
      o(vt, [
        [t * 0.047, 1.162, 0.017, 0.024],
        [t * 0.046, 1.22, 0.016, 0.022],
        [t * 0.081, 1.274, 0.017, 0.019],
        [t * 0.112, 1.285, 0.001, 0.001],
      ]),
      r('gold', 0, 1.218, t * 0.039, 0.051, 0.112, 0.026),
      r('scarlet', 0, 1.218, t * 0.048, 0.039, 0.086, 0.028),
      r('opal', 0, 1.218, t * 0.067, 0.019, 0.049, 0.018),
      o(Is, [
        [t * 0.012, 1.046, 0.016, 0.019, 0],
        [t * 0.055, 0.986, 0.03, 0.016, -0.013],
        [t * 0.068, 0.912, 0.028, 0.015, -0.055],
        [t * 0.057, 0.836, 0.021, 0.01, -0.126],
        [t * 0.041, 0.764 + 0.03 * t, 0.011, 0.009, -0.166],
        [t * 0.087, 0.686 + 0.05 * t, 0.001, 0.001, -0.187],
      ]),
      o(Dt, [
        [0, 0.969, 0.003, 0.017],
        [t * 0.031, 0.912, 0.011, 0.012],
        [0, 0.869, 0.001, 0.017],
      ]),
      r('gold', 0, 0.866, t * 0.017, 0.011, 0.052, 0.009),
      r('silk', 0, 0.865, t * 0.025, 0.007, 0.036, 0.005))
}
function tn(n, o, r, a) {
  let t = n * 0.5,
    e = o * 0.5,
    c = [
      new et(t - r, e),
      new et(t, e - r),
      new et(t, r - e),
      new et(t - r, -e),
      new et(r - t, -e),
      new et(-t, r - e),
      new et(-t, e - r),
      new et(r - t, e),
    ]
  return new le(new ce(c), {
    depth: a,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
  }).translate(0, 0, -0.5 * a)
}
function Bs(n) {
  let { ribbon: o, gem: r } = st(n, !0),
    a = st(n).gem,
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
      a('gold', 0, t, 0.325 * e, 0.072, 0.117, 0.009),
      a('ebony', 0, t, 0.333 * e, 0.057, 0.098, 0.011),
      a('ice', 0, t, 0.343 * e, 0.025, 0.046, 0.011))
    for (let i of [-0.247, 0.247])
      (r('gold', i, t, e * 0.171, 0.027, 0.095, 0.016), r('ice', i, t, e * 0.185, 0.01, 0.057, 0.007))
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
        o(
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
    for (let s of lt) for (let l of lt) r('gilt', s * 0.142, t + l * 0.097, c, 0.009, 0.016, 0.009)
    ;(r('ice', e * -0.04, t + 0.067, e * 0.18, 0.019, 0.009, 0.009, 0.28 * e),
      r('gold', 0, t - 0.033, e * 0.167, 0.04, 0.039, 0.018),
      r('opal', 0, t - 0.033, e * 0.178, 0.025, 0.026, 0.017))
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
function Ns(n, o, { shield: r, engraved: a }) {
  let t = new nt({
    vertexColors: !0,
    metalness: 0.71,
    roughness: r ? 0.39 : 0.32,
  })
  return (
    (t.userData.shield = r),
    (t.userData.engraved = a),
    (t.customProgramCacheKey = () => 'solo.relic'),
    (t.onBeforeCompile = (e) => {
      ;((e.uniforms.relicClock = n),
        (e.uniforms.etching = {
          value: Number(a),
        }),
        (e.uniforms.sunburst = {
          value: Number(r),
        }),
        (e.uniforms.relicLight = {
          value: new V(o),
        }),
        (e.vertexShader =
          `attribute float enamel; varying vec4 vInlay;
` +
          e.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
vInlay = vec4(position, enamel);`,
          )),
        (e.fragmentShader =
          `uniform float etching; uniform float sunburst; uniform float relicClock; uniform vec3 relicLight; varying vec4 vInlay;
` + e.fragmentShader.replace('#include <opaque_fragment>', Ws)))
    }),
    t
  )
}
function Go(n, o, r, a) {
  let t = {
      gold: new V(n.trim),
      bronze: new V(n.trim).multiplyScalar(0.42),
      gilt: new V(n.trim).multiplyScalar(1.65),
      hide: new V(5711897),
      jade: new V(756308),
      nebula: new V(7878108),
      midnight: new V(2438235),
      amethyst: new V(6897085),
      scarlet: new V(12063029),
      iron: new V(4673641),
      silver: new V(8951726),
      steel: new V(11255e3).lerp(new V(n.metal), 0.22),
      blade: new V(15857407),
      pearl: new V(15529727),
      ebony: new V(2106681),
      silk: new V(n.cloth),
      opal: new V(n.glow),
      ice: new V(n.glow).multiplyScalar(0.48),
    },
    e = [],
    c = [],
    i = [],
    s = []
  function l(p, h) {
    let { position: d, normal: m } = h.attributes,
      g = h.index,
      w = t[p],
      y = p === 'steel' || p === 'blade',
      x =
        {
          opal: 0.9,
          ice: 0.58,
          jade: 0.26,
          nebula: 0.31,
        }[p] ?? 0,
      b = g?.count ?? d.count
    for (let M = 0; M < b; M++) {
      let v = g ? g.getX(M) : M
      ;(e.push(d.getX(v), d.getY(v), d.getZ(v)), c.push(m.getX(v), m.getY(v), m.getZ(v)))
      let k = y ? Math.abs(m.getY(v)) : 0,
        z = y ? 1.25 + 1.65 * k : 1
      ;(i.push(w.r * z, w.g * z, w.b * z), s.push(x))
    }
    h.dispose()
  }
  a(l)
  let f = new it()
  ;(f.setAttribute('position', new Z(e, 3)),
    f.setAttribute('normal', new Z(c, 3)),
    f.setAttribute('color', new Z(i, 3)),
    f.setAttribute('enamel', new Z(s, 1)))
  let u = new yt(f, Ns(o, n.glow, r))
  return ((u.castShadow = u.receiveShadow = !0), new ae().add(u))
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
  let { ribbon: o, gem: r, binding: a } = st(n),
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
  function i(s, l, f, u) {
    let p = new ce(c.map(([h, d]) => new et(l * h, l * d)))
    n(
      s,
      new le(p, {
        depth: f,
        bevelSize: u,
        bevelThickness: u,
        bevelSegments: 1,
      }).translate(0, 0, -f / 2),
    )
  }
  ;(a(-0.16, 0.08, -0.1, -0.134),
    i('gold', 1, 0.048, 0.009),
    i('ebony', 0.951, 0.073, 0.005),
    i('gold', 0.918, 0.078, 0.003),
    i('silk', 0.893, 0.087, 0.003))
  for (let s of Ut)
    (r('gold', -0.1, -0.04 + s * 0.109, -0.09, 0.043, 0.037, 0.076),
      o('crown', [
        [s * 0.122, -0.347, 0.003, 0.003, 0.049],
        [s * 0.286, -0.075, 0.018, 0.015, 0.054],
        [s * 0.339, 0.173, 0.024, 0.014, 0.056],
        [s * 0.339, 0.382, 0.018, 0.012, 0.052],
        [s * 0.397, 0.456, 0.001, 0.001, 0.05],
      ]),
      r('ice', s * 0.301, 0.33, 0.05, 0.016, 0.036, 0.014))
  ;(r('gold', 0, 0.014, 0.049, 0.075, 0.449, 0.048),
    r('ebony', 0, 0.014, 0.09, 0.113, 0.181, 0.065),
    r('gold', 0, 0.014, 0.132, 0.065, 0.11, 0.034))
  for (let s of [0.158, 0.304]) n('gold', new kt(s, 0.004, 4, 36).translate(0, 0.014, 0.051))
  for (let s = 0; s < 24; s++) {
    let l = (Math.PI * s) / 12,
      f = Math.sin(l),
      u = Math.cos(l),
      p = s % 2 ? 0.188 : 0.23
    ;(t(s % 2 ? 'opal' : 'gold', f * 0.131, 0.014 + u * 0.131, f * p, 0.014 + u * p, 0.012, 0.074, 0.009),
      t('gold', f * 0.218, u * 0.218, f * 0.26, u * 0.26, 0.009, -0.052, 0.007))
  }
  for (let s of Ut) {
    for (let l = 0; l < 5; l++) {
      let f = s * (0.315 - l * 0.023),
        u = 0.377 - l * 0.098
      ;(t('gold', s * 0.075, 0.035 - l * 0.055, f, u, 0.033, 0.068, 0.016),
        t('silk', s * 0.113, 0.055 - l * 0.061, f * 0.98, u - 0.018, 0.019, 0.078, 0.01))
    }
    ;(t('gold', 0.04 * s, 0.086, s * 0.074, 0.327, 0.018, 0.079, 0.014),
      t('gold', 0.058 * s, -0.138, s * 0.126, -0.278, 0.021, 0.055, 0.016))
  }
  ;(t('opal', 0, -0.385, 0, -0.152, 0.015, 0.089, 0.012),
    n('gold', new kt(0.065, 0.009, 5, 16).scale(1, 1.52, 1).translate(0, 0.014, 0.142)))
  for (let s = 0; s < 8; s++) {
    let l = (Math.PI * s) / 4,
      f = Math.cos(l),
      u = Math.sin(l)
    t('gold', 0.046 * f, 0.014 + 0.062 * u, 0.108 * f, 0.014 + 0.148 * u, 0.013, 0.133, 0.013)
  }
  ;(t('silk', 0, -0.061, 0, 0.089, 0.039, 0.158, 0.047), t('opal', 0, -0.023, 0, 0.051, 0.017, 0.194, 0.018))
}
function Ds(n) {
  let { ribbon: o, gem: r, hoop: a, binding: t } = st(n, !0)
  t(-0.13, 0.13, 0, 0, 0.014)
  for (let e of Ut) {
    let c = (i, s) =>
      o(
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
    for (let i = 0; i < 4; i++) {
      let s = 0.045 - 0.037 * i,
        l = 0.161 + 0.086 * i,
        f = 0.189 - 0.02 * i
      c(i % 2 ? 'quill' : 'plume', [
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
      a(0.035, e * 0.242, 0, 0.066, 0.007, 1.23),
      r('gold', 0.035, e * 0.242, 0, 0.047, 0.099, 0.042),
      r('opal', 0.035, e * 0.242, 0, 0.034, 0.078, 0.062),
      r('gold', -0.213, e * 0.75, 0, 0.046, 0.049, 0.031),
      r('ice', -0.213, e * 0.75, 0, 0.028, 0.04, 0.04))
  }
}
function Us(n, o, r) {
  let { ribbon: a, gem: t, hoop: e, binding: c } = st(n),
    i = o === 'dual-swords',
    s = i ? 0.79 : o === 'gun-sword' ? 1 : 0.72,
    l = r === 'left' ? -1 : 1,
    f = i ? 0.078 * l : 0,
    u = i ? 0.81 : 1
  ;(c(-0.203, 0.077),
    a('aurora', [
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
    ;(a(i ? 'quill' : 'plume', [
      [0, 0.107, 0.027, 0.036],
      [p * 0.083, 0.088, 0.039, 0.028],
      [p * 0.141, 0.113 + (h ? -0.074 : 0), 0.024, 0.024],
      [p * 0.205, d, 0.001, 0.001],
    ]),
      a('crown', [
        [0, 0.082, 0.019, 0.028],
        [p * 0.067, 0.139, 0.027, 0.023],
        [p * 0.096, 0.201, 0.02, 0.017],
        [p * 0.087, 0.29, 0.001, 0.001],
      ]),
      t('gold', 0, 0.21, 0.028 * p, 0.023, 0.074, 0.012),
      t('ice', 0, 0.19, 0.04 * p, 0.01, 0.042, 0.008),
      e(0, 0.106, 0.039 * p, 0.046, 0.006, 1.19))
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
    (t('gold', 0, 0.106, 0.044 * p, 0.034, 0.048, 0.015), t('opal', 0, 0.106, 0.053 * p, 0.023, 0.035, 0.016))
  ;(t('gold', 0, -0.209, 0, 0.034, 0.061, 0.034), t('ice', 0, -0.223, 0, 0.019, 0.046, 0.039))
}
function Gs(n) {
  let { ribbon: o, gem: r, hoop: a, binding: t } = st(n, !0)
  ;(t(-0.125, 0.037),
    o('aurora', [
      [-0.096, 0.13, 0.001, 0.001],
      [-0.041, 0.095, 0.041, 0.032],
      [0.058, 0.096, 0.07, 0.043],
      [0.235, 0.107, 0.043, 0.034],
      [0.325, 0.084, 0.042, 0.027],
      [0.468, 0.084, 0.001, 0.001],
    ]))
  for (let e = 0; e < 3; e++) {
    let c = 0.055 + 0.064 * e
    o(e === 2 ? 'quill' : 'plume', [
      [c, 0.112, 0.024, 0.022],
      [c - 0.026, 0.167, 0.038, 0.034],
      [c - 0.079, 0.198, 0.021, 0.02],
      [c - 0.147, 0.267 - e * 0.038, 0.001, 0.001],
    ])
  }
  o('crown', [
    [0.046, 0.07, 0.013, 0.017],
    [0.158, 0.043, 0.02, 0.025],
    [0.283, 0.041, 0.017, 0.013],
    [0.433, 0.008, 0.001, 0.001],
  ])
  for (let e of Ut)
    (a(0.07, 0.115, e * 0.037, 0.055, 0.006),
      r('opal', 0.07, 0.115, e * 0.048, 0.022, 0.042, 0.016),
      r('ice', 0.235, 0.106, e * 0.03, 0.008, 0.116, 0.009, 1.67))
}
function Qo(n, o, r) {
  let a = he[n]
  if (!a || n === 'gunner' || n === 'nodachi' || n === 'fists') return
  let t = n === 'sword-shield' && o === 'left',
    e = Uo[n],
    c = Go(
      a,
      r,
      {
        shield: t,
        engraved: !e,
      },
      (i) => {
        n === 'bow'
          ? Ds(i)
          : t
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
  constructor(o, r) {
    ;(super(o), (this.sources = r))
  }
  #o() {
    let o = this.standalone
    return [
      readJson('cast/index').then(
        (r) => (
          o &&
            (r.hero.clips = {
              ...r.hero.handClips,
            }),
          r
        ),
      ),
      readBinary(o ? 'cast/hands.poses' : 'cast/hero.poses'),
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
async function mi(n, o, r) {
  let a = await (o?.cast.presets() ?? me()),
    t = je(n, a),
    e = await ye(t, de(r, o?.outfit, t.textureAliases))
  try {
    let c = Xo(e.root, n, !1)
    return {
      weapon: n,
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
