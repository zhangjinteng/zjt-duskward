import { lionSpine } from '../animation/lion-rig.ts'
import {
  C as Xt,
  F as la,
  H as Xo,
  J as To,
  a as aa,
  c as ra,
  d as ia,
  l as ca,
  o as Ke,
  q as st,
  v as mo,
} from '../animation/lion.js'
import { b as oa, c as Yo, d as sa } from '../effects/impact.js'
import { a as Hs } from '../rendering/visibility.js'
import { seededRandom } from '../core/random.ts'
import { a as ea } from '../effects/beam.js'
import { b as Js, c as zo, g as Ks } from '../animation/motion-rig.js'
import { k as na } from '../effects/particles.js'
import { e as ta } from '../animation/skeleton.js'
import { observeViewport } from '../rendering/viewport.js'
import { A as $s } from '../effects/brush-strokes.js'
import {
  Be as nt,
  Fb as Vs,
  Fc as ze,
  Gc as bt,
  Hc as re,
  Hd as qs,
  He as go,
  Ic as U,
  Id as Us,
  Jb as Go,
  Jd as Tt,
  Ka as As,
  Kd as Ls,
  Ld as Rs,
  Mc as Et,
  Md as Ot,
  Ne as Zs,
  Oc as Cs,
  Od as Bs,
  Pd as Gs,
  Qc as je,
  Qd as jt,
  Rc as Ae,
  Rd as ut,
  Sc as Ve,
  Sd as ge,
  Tc as ft,
  Td as Ds,
  Vc as le,
  Vd as Yt,
  Wc as Fs,
  Wd as ht,
  Xc as _s,
  Xd as Eo,
  Zc as uo,
  _ as ks,
  _d as ue,
  ae as qe,
  ca as zs,
  dd as dt,
  e as ws,
  fd as ot,
  fe as gt,
  ge as Es,
  h as vs,
  i as bs,
  ia as no,
  j as be,
  ja as Ts,
  kd as js,
  l as Ms,
  ld as Is,
  m as De,
  md as He,
  nc as Re,
  nd as de,
  ne as Os,
  oa as vt,
  od as Do,
  qa as Dt,
  qd as Mt,
  qe as Ys,
  ra as Ss,
  rd as Ws,
  re as Xs,
  sd as kt,
  se as Ns,
  td as zt,
  ue as ho,
  we as Qs,
  za as Ps,
} from '../vendor/three-webgl.js'
import { smoothStep01 } from '../combat/unit.js'
import {
  isPrimaryEcho,
  clamp,
  lerp,
  distanceBetween,
  yawTowards,
  angleDelta,
  smoothStep,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.js'
import { assetUrl } from '../core/assets.ts'
import { defineGetters } from '../core/exports.js'
var Tn = {}
defineGetters(Tn, {
  bridgeEnd: () => Ee,
  bridgeStart: () => _i,
  bridgeWidth: () => at,
  compassSpokes: () => Po,
  entryBossZ: () => Fi,
  gateHeight: () => Mn,
  gateRadius: () => kn,
  gateScale: () => so,
  gates: () => zn,
  innerRing: () => So,
  outerRadius: () => fe,
  outerRing: () => yo,
  plateShade: () => Ii,
  radius: () => Ye,
  shelter: () => ji,
  trimRadius: () => No,
  upperSpan: () => xe,
})
var Ye = 12,
  fe = 17.5,
  No = 17.02,
  Fi = 3.25,
  So = 5.76,
  yo = 9,
  Po = 16,
  at = 5.3,
  so = 1.46,
  Mn = 5.6794,
  kn = 2.99008
var zn = [
    {
      x: -13.76,
      z: 0,
      yaw: -Math.PI / 2,
    },
    {
      x: 0,
      z: -13.76,
      yaw: Math.PI,
    },
    {
      x: 13.76,
      z: 0,
      yaw: Math.PI / 2,
    },
  ],
  xe = {
    x: -7.7,
    y: 2.14,
    near: 17.5 + 31,
    far: 17.5 + 21,
    end: 17.5 + 7,
  },
  _i = 17.5 + 81,
  Ee = 17.5 + 88,
  ji = {
    width: 1.54,
    flare: 0.31,
  },
  Ii = {
    width: 1.06,
    flare: 0.121,
  }
var Wi = xe.y + 0.0365,
  pa = Ee - 3
function fa(n, e) {
  return n * n + e * e <= 17.5 * 17.5 || (Math.abs(n) <= 5.3 * 0.5 && e > 0 && e < Ee)
    ? 0
    : Math.abs(n - xe.x) > 1.6 || e < xe.end || e > pa || (e > xe.far && e < xe.near)
      ? null
      : Wi
}
var da = (n) => `
  if (${n}.y > 1.) {
    if (abs(${n}.x - (${xe.x.toFixed(3)})) > 1.59 ||
      ${n}.z < ${xe.end.toFixed(3)} || ${n}.z > ${pa.toFixed(3)} ||
      (${n}.z > ${xe.far.toFixed(3)} && ${n}.z < ${xe.near.toFixed(3)})) { discard; }
  } else if (length(${n}.xz) > ${(17.5).toFixed(3)} &&
    (abs(${n}.x) > ${(5.3 / 2).toFixed(3)} || ${n}.z < 0. || ${n}.z > ${Ee.toFixed(3)})) { discard; }`
var ua = Object.freeze({
  id: 'lion-arena',
  ...Tn,
  floorAt: fa,
})
function ha(n, e) {
  let o = new Uint8Array(n * n * 4)
  for (let s = 0; s < o.length; s += 4) ((o[s] = 171), (o[s + 1] = 137), (o[s + 2] = 128))
  function t([s, i], [p, l], [h, d], g) {
    let m = Math.max(0, Math.floor(Math.min(s, p, h))),
      c = Math.max(0, Math.floor(Math.min(i, l, d))),
      f = Math.min(n, Math.ceil(Math.max(s, p, h))),
      y = Math.min(n, Math.ceil(Math.max(i, l, d))),
      v = p - s,
      u = h - s,
      w = l - i,
      b = d - i,
      x = v * b - u * w
    if (!(Math.abs(x) < 1e-6))
      for (let T = c; T < y; T++)
        for (let S = m; S < f; S++) {
          let z = S + 0.5 - s,
            P = T + 0.5 - i,
            V = (z * b - P * u) / x,
            M = (P * v - z * w) / x
          if (V < 0 || M < 0 || V + M > 1) continue
          let k = (T * n + S) * 4,
            F = g * (0.85 + 0.16 * M + 0.1 * e())
          ;((o[k] = Math.min(255, 255 * F)),
            (o[k + 1] = Math.min(255, 246 * F * F)),
            (o[k + 2] = Math.min(255, 213 * F)),
            (o[k + 3] = 255))
        }
  }
  function r(s, i, p, l, h) {
    let d = (m, c, f = 0) => {
        let y = Math.cos(l + f) * p,
          v = Math.sin(l + f) * p
        return [s + y * m - v * c, i + y * c + v * m]
      },
      g = [s, i]
    t(d(-0.012, 0.04), d(0.01, 0.05), d(-0.08, -0.36), 0.61)
    for (let m = -3; m <= 3; m++) {
      let c = m * 0.615,
        f = 0.73 - 0.043 * m ** 2,
        y = d(0, f, c)
      for (let v of [1, -1]) {
        let u = (0.083 - 0.0033 * m ** 2) * v,
          w = d(u * 1.2, f * 0.39, c),
          b = d(u * 0.95, f * 0.155, c),
          x = h * (v > 0 ? 1 : 0.81)
        ;(t(g, b, w, x),
          t(g, w, y, x),
          t(w, d(u * 1.1, f * 0.63, c), d(0, f * 0.36, c), x * 1.03),
          t(b, d(u * 1.6, f * 0.33, c), d(0, f * 0.26, c), x * 0.96))
      }
      t(d(-0.005, 0, c), d(0.005, 0, c), y, h * 1.24)
    }
  }
  function a() {
    let s = new Mt(o, n, n)
    return (
      (s.generateMipmaps = !0),
      (s.minFilter = Dt),
      (s.magFilter = vt),
      (s.anisotropy = 2),
      (s.needsUpdate = !0),
      s
    )
  }
  return {
    draw: r,
    texture: a,
  }
}
function Qo(n) {
  let e = ha(128, n)
  e.draw(66, 43, 110, 0.12, 1.02)
  let o = ha(256, n)
  for (let t = 0; t < 42; t++) {
    let r = t * 2.399963,
      a = 103 * Math.sqrt(t / 42),
      s = 128 + a * Math.sin(r),
      i = 128 + a * Math.cos(r),
      p = (36 + 23 * n()) * (1.07 - 0.0031 * a)
    o.draw(s, i, p, -r + n() * 1.9 - 0.95, 0.73 + 0.22 * n() + a * 0.0013)
  }
  return {
    leaf: e.texture(),
    spray: o.texture(),
  }
}
function ga(n, e, o, t) {
  let r = new ge(1, 1, 2, 2).rotateX(-Math.PI / 2),
    a = r.attributes.position
  for (let d = 0; d < a.count; d++) a.setY(d, 0.082 - 0.26 * a.getX(d) ** 2 - 0.36 * a.getZ(d) ** 2)
  r.computeVertexNormals()
  let s = {
      map: o,
      alphaTest: 0.29,
      side: be,
    },
    i = new gt(s),
    p = new Es({
      ...s,
      depthPacking: Vs,
    })
  for (let d of [i, p])
    ((d.onBeforeCompile = (g) => {
      ;(d === i &&
        (g.fragmentShader = g.fragmentShader.replace(
          '#include <opaque_fragment>',
          `#if NUM_DIR_LIGHTS > 0
            float sunward = max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.);
            outgoingLight += diffuseColor.rgb * vec3(.26, .23, .11) * (.65 + 3. * pow(sunward, 4.));
          #endif
          #include <opaque_fragment>`,
        )),
        (g.uniforms.mapleTime = t),
        (g.vertexShader =
          `uniform float mapleTime;
` +
          g.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
          vec3 centre = instanceMatrix[3].xyz;
          float sway = sin(dot(centre.xz,vec2(.9,.4)) - mapleTime * 2.);
          float flick = sin(3.7*mapleTime + dot(centre,vec3(4.2, 6.1, 1.7)) + 1.42*position.x);
          transformed.y += sway * .024 + flick * (.017 + .061 * dot(position.xz,position.xz));`,
          )))
    }),
      (d.customProgramCacheKey = () => 'scarlet-maple-sway'))
  let l = new zt(r, i, e.length),
    h = new Ve()
  ;(e.forEach(({ origin: d, angle: g, pitch: m, tilt: c, width: f, hue: y }, v) => {
    ;(h.position.copy(d),
      h.rotation.set(m, g, c, 'YXZ'),
      h.scale.set(f, f * 0.92, f * 0.82),
      h.updateMatrix(),
      l.setMatrixAt(v, h.matrix),
      l.setColorAt(v, y))
  }),
    (l.customDepthMaterial = p),
    (l.name = 'Scarlet maple canopy'),
    (l.castShadow = !0),
    (l.receiveShadow = !0),
    n.add(l))
}
function qi() {
  let n = seededRandom(1633),
    e = 512,
    o = Float32Array.from(
      {
        length: e * e,
      },
      () => n() - 0.5,
    ),
    t = new Uint8Array(e * e * 4)
  function r(s, i, p) {
    let l = Math.floor(s),
      h = Math.floor(i),
      d = s - l,
      g = i - h,
      m = d * d * (3 - 2 * d),
      c = g * g * (3 - 2 * g),
      f = (y, v) => o[(y & (p - 1)) + e * (v & (p - 1))]
    return (1 - c) * (f(l, h) * (1 - m) + f(l + 1, h) * m) + c * (f(l, h + 1) * (1 - m) + f(l + 1, h + 1) * m)
  }
  for (let s = 0; s < e * e; s++) {
    let i = (s % e) / e,
      p = Math.floor(s / e) / e,
      l = r(i * 4, p * 4, 4),
      h = r(i * 16, p * 16, 16),
      d = r(i * 64, p * 64, 64),
      g = Math.abs(Math.sin(Math.PI * (i * 3 - p * 2 + l * 1.4 + h * 0.26 + d * 0.086 + o[s] * 0.023))),
      m = 0.46 * Math.exp(-g * 7) + Math.exp(-g * 61),
      c = 220 + l * 26 + h * 24 + d * 15 + o[s] * 17 - m * (26 + l * 46)
    ;((t[s * 4] = Math.min(255, c + 14)),
      (t[s * 4 + 1] = Math.min(255, c + 1)),
      (t[s * 4 + 2] = Math.min(255, c - 7 + l * 16)),
      (t[s * 4 + 3] = 255))
  }
  let a = new Mt(t, e, e)
  return (
    (a.wrapS = a.wrapT = no),
    (a.generateMipmaps = !0),
    (a.colorSpace = Go),
    (a.anisotropy = 4),
    (a.minFilter = Ss),
    (a.magFilter = vt),
    (a.needsUpdate = !0),
    a
  )
}
function ma() {
  let n = qi()
  function e(t, r = 0.72) {
    return new qe({
      color: t,
      map: n,
      roughness: r,
    })
  }
  function o(t, r) {
    return new qe({
      color: t,
      metalness: 0.48,
      roughness: 0.29,
      emissive: r,
    })
  }
  return {
    marble: new qe({
      vertexColors: !0,
      map: n,
      roughness: 0.54,
      bumpMap: n,
      bumpScale: 0.022,
    }),
    ivory: e(16774366),
    stone: e(15128518),
    shadow: e(11575448),
    joints: e(7759460),
    dark: new qe({
      color: 4929841,
      roughness: 0.62,
    }),
    gold: o(16759892, 3478788),
    aged: o(12088626, 1641220),
    bright: o(16768399, 5974796),
    distant: new gt({
      color: 13741472,
    }),
    far: new gt({
      color: 9864593,
    }),
  }
}
function Nt() {
  let n = [],
    e = [],
    o = [],
    t = []
  function r(s, i, p = 0) {
    let l = n.length / 3,
      h = new le(15853279).multiplyScalar(i)
    for (let [d, g, m] of s)
      (n.push(d, g, m), e.push(d * 0.32 + p, m * 0.32 - p * 0.63), o.push(h.r, h.g, h.b))
    for (let d = 1; d < s.length - 1; d++) t.push(l, l + d, l + d + 1)
  }
  function a() {
    let s = new ot()
    return (
      s.setAttribute('position', new dt(n, 3)),
      s.setAttribute('uv', new dt(e, 2)),
      s.setAttribute('color', new dt(o, 3)),
      s.setIndex(t),
      s.computeVertexNormals(),
      s
    )
  }
  return {
    stone: r,
    geometry: a,
  }
}
function It(n, e = !0) {
  let o = new Map(),
    t = new qs(),
    r = new Tt(1, 1, 1, 16),
    a = new Ve(),
    s = new je()
  function i(g, m, c, f = 0) {
    s.makeRotationY(f).setPosition(g, m, c)
  }
  function p(g, m, c, f, y, v = 1, u = 1, w = 1, b = 0, x = 0, T = 0) {
    ;(a.position.set(c, f, y),
      a.scale.set(v, u, w),
      a.rotation.set(T, b, x, 'YXZ'),
      a.updateMatrix(),
      o.has(g) || o.set(g, new Map()))
    let S = o.get(g)
    ;(S.has(m) || S.set(m, []), S.get(m).push(a.matrix.clone().premultiply(s)))
  }
  let l = (...g) => p(t, ...g),
    h = (g, m, c, f, y, v) => p(r, g, m, c, f, y, v, y)
  function d() {
    for (let [g, m] of o)
      for (let [c, f] of m) {
        let y = new zt(g, c, f.length)
        ;(f.forEach((v, u) => y.setMatrixAt(u, v)),
          (y.castShadow = y.receiveShadow = e),
          y.computeBoundingSphere(),
          n.add(y))
      }
    o.clear()
  }
  return {
    at: i,
    place: p,
    box: l,
    post: h,
    finish: d,
  }
}
function Zo(n = 18) {
  let e = new Bs()
  e.moveTo(-1, 0)
  for (let o = 1; o <= n; o++) {
    let t = (Math.PI * o) / n
    e.lineTo(-Math.cos(t), Math.max(0, Math.sin(t)))
  }
  return (
    e.lineTo(1, 1.16),
    e.lineTo(-1, 1.16),
    e.closePath(),
    new Gs(e, {
      depth: 1,
      bevelEnabled: !1,
    }).translate(0, 0, -0.5)
  )
}
function Qt(n, e, o, t = !1) {
  let r = new de(e, o)
  return ((r.castShadow = t), (r.receiveShadow = !0), n.add(r), r)
}
function Ho(n) {
  let e = new Set()
  n.traverse((o) => {
    o.isMesh && e.add(o.material)
  })
  for (let o of e) {
    let t = o.onBeforeCompile,
      r = o.customProgramCacheKey()
    ;((o.onBeforeCompile = (a, s) => {
      ;(t.call(o, a, s),
        (a.fragmentShader = a.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
         float lensDistance = length(vViewPosition);
         if (lensDistance < 6.4) {
           float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
           float edge = smoothstep(3.4,6.4,lensDistance);
           if (grain >= edge) discard;
         }`,
        )))
    }),
      (o.customProgramCacheKey = () => 'clear-sight:' + r))
  }
}
var Ui = (n) => n.getObjectByName('Sundial paving')?.material,
  Li = (n, e) => n.getObjectByName('Fallen and drifting maple leaves')?.material.map ?? Qo(e).leaf,
  ya = Object.freeze({
    ...ua,
    clipToFloor: da,
    surfaces: Nt,
    paving: Ui,
    leafSprite: Li,
  })
var ao = xe.x,
  Wt = Ee - 17.5,
  Pn = 20,
  Sn = Wt / Pn,
  $o = (17.5 + Ee) / 2
function Ri(n, e) {
  let o = It(n),
    t = Nt(),
    r = seededRandom(121),
    a = 5.3 / 2,
    s = 17.5 - 0.193,
    i = Ee - s,
    p = Math.ceil(i / 0.9),
    l = i / p
  o.box(e.joints, 0, -0.251, s + i / 2, 5.3 + 0.27, 0.49, i)
  for (let h = 0; h < p; h++) {
    let d = s + h * l
    for (let g = 0; g < 5; g++) {
      let m = -a + (g === 0 ? 0 : g * 1.18 - (h % 2 ? 0.59 : 0)),
        c = Math.min(a, m + (g === 0 && h % 2 ? 0.59 : 1.18)),
        f = m + 0.008,
        y = c - 0.008,
        v = d + 0.008,
        u = d + l - 0.008
      y > f &&
        t.stone(
          [
            [f, 0, v],
            [f, 0, u],
            [y, 0, u],
            [y, 0, v],
          ],
          0.81 + r() * 0.175,
          r() * 30,
        )
    }
  }
  Qt(n, t.geometry(), e.marble)
  for (let h of [-1, 1]) {
    for (let d of [1.835, 1.976]) o.box(e.aged, h * d, 0.002, $o, 0.028, 0.009, Wt)
    ;(o.box(e.ivory, h * a, -0.028, $o, 0.52, 0.182, Wt),
      o.box(e.aged, h * a, -0.291, $o, 0.418, 0.091, Wt),
      o.box(e.stone, h * a, -0.553, $o, 0.6, 0.228, Wt))
  }
  for (let h = 0; h < Pn; h++) {
    let d = 17.5 + h * Sn
    for (let g of [-1, 1])
      (o.box(e.gold, 1.91 * g, 0.011, d, 0.165, 0.007, 0.165, Math.PI / 4),
        o.box(e.dark, 1.91 * g, 0.016, d, 0.095, 0.005, 0.095, Math.PI / 4))
  }
  ;(o.box(e.gold, 0, 0.007, 17.5 - 0.005, 4.69, 0.022, 0.15),
    o.box(e.aged, 0, 0.005, 17.5 + 0.22, 4.7, 0.014, 0.046),
    o.finish())
}
function Bi(n, e) {
  let o = Zo(14),
    t = new ht(1, 0.027, 5, 19, Math.PI),
    r = It(n),
    a = It(n, !1),
    s = []
  function i(g, m, c, f, y, v, u, w = !1) {
    let b = w ? r : a,
      x = w ? e.stone : m > 0 ? e.distant : e.far,
      T = y * 0.52
    b.at(g, m, c, f)
    for (let S = 0; S < v; S++) {
      let z = (S + 0.5) * y,
        P = y * 0.41
      if (
        (b.place(o, x, z, -T - 0.81, 0, P, T, u),
        b.box(x, z, -0.449, 0, y + 0.005, 0.888, u + 0.12),
        b.box(w ? e.ivory : e.distant, z, -0.12, 0, y + 0.04, 0.313, u + 0.602),
        w)
      )
        for (let V of [-1, 1])
          (b.place(t, e.ivory, z, -T - 0.81, V * u * 0.5, P, T, 4),
            b.place(t, e.aged, z, -T - 0.81, V * (u * 0.5 + 0.057), P + 0.25, T + 0.22, 1.6),
            b.box(e.gold, z, -0.442, V * (u * 0.5 + 0.09), y, 0.057, 0.088))
    }
    for (let S = 0; S <= v; S++) {
      let z = S * y
      ;(b.box(x, z, -22, 0, y * 0.181, 43.58, u),
        b.box(x, z, -T - 0.78, 0, y * 0.24, 0.61, u + 0.5),
        b.box(x, z, -0.411, 0, y * 0.239, 0.646, u + 0.62),
        b.box(w ? e.gold : x, z, -T - 0.39, 0, y * 0.221, 0.158, u + 0.44),
        !w &&
          S % 3 === 0 &&
          (b.box(x, z, 0.437, 0, y * 0.157, 0.889, u), b.place(p, x, z, 1.78, 0, 0.54, 2.24, 0.54)))
    }
  }
  let p = new Ls(1, 1, 6)
  ;(i(0, -0.116, 17.5, -Math.PI / 2, Wt / 8, 8, 4.82, !0),
    i(ao, xe.y, xe.end, -Math.PI / 2, (xe.far - xe.end) / 2, 2, 2.64, !0))
  let l = Ee - 3
  i(ao, xe.y, xe.near, -Math.PI / 2, (l - xe.near) / 6, 6, 2.64, !0)
  let h = seededRandom(461)
  for (let [g, m] of [
    [xe.end, xe.far],
    [xe.near, l],
  ])
    for (let c = g + 0.4; c < m; c += 0.965)
      for (let f of [-1, 1])
        (r.at(ao, xe.y, c),
          r.box(e.aged, f * 1.377, 0.044, 0, 0.218, 0.103, 0.945),
          h() > 0.53 && r.box(e.ivory, f * 1.395, 0.154, 0, 0.214, 0.168, 0.925))
  r.at(ao, xe.y, (xe.near + xe.far) / 2)
  let d = new jt(1)
  for (let g = 0; g < 32; g++) {
    let m = g % 2 ? 1 : -1,
      c = 0.05 + h() ** 3 * 0.474
    r.place(
      d,
      g % 4 ? e.stone : e.aged,
      (h() - 0.5) * 3,
      -0.6 - h() ** 2 * 8,
      m * (3 + h() * 2),
      c,
      c * 0.71,
      c * 1.2,
      h() * 6,
      h() * 6,
    )
  }
  for (let g of [
    [-148, -5, -63, 0.33, 10, 8, 2.7],
    [-139, 6, -66, 0.33, 10, 4, 2.3],
    [-72, -8, -98, -0.18, 10.65, 11, 3],
    [21, -4, -96, 0.52, 9, 8, 2.63],
    [44, 4, -109.2, 0.52, 9, 4, 2.55],
    [88, 1, -39, -1.35, 8.5, 12, 2.7],
    [-98, -4, 5, -1.2, 9.85, 10, 3.15],
    [-106, 7, 16, -1.2, 9.85, 5, 2.97],
    [103, 8, 52, -1.98, 9.6, 9, 3.4],
    [-97, -3, Ee + 25, 0.2, 10.2, 14, 3.1],
    [-120, 9, Ee + 6, -0.312, 11, 5, 3.2],
    [42, -6, Ee - 21, -0.08, 10.5, 10, 2.9],
  ])
    i(...g)
  for (let [g, m, c, f] of [
    [ao, xe.far - 1, xe.y - 0.14, 3.73],
    [ao, xe.near + 1, xe.y - 0.14, 3.73],
    [ao, xe.end + 1, xe.y - 0.14, 3.73],
    [0, 17.5 + Wt / 8, -0.25, 5.62],
    [0, 17.5 + (5 * Wt) / 8, -0.25, 5.62],
    [0, Ee - Wt / 8, -0.25, 5.62],
  ])
    s.push([g, c - f * 1.76, m, f, f * 3.6, f, Math.PI / 2])
  return (r.finish(), a.finish(), s)
}
async function Jo(n, e, o, t = !1) {
  let { scene: r } = await zo('app/raid-blockout/scenery/' + e),
    a = r.children[0],
    { geometry: s, material: i } = a
  s.computeBoundingBox()
  let p = s.boundingBox.getSize(new U()),
    l = s.boundingBox.getCenter(new U())
  s.translate(-l.x, -l.y, -l.z)
  let h = new Ve(),
    d = new zt(s, i, o.length)
  ;((d.name = 'Ascent ' + e), (d.castShadow = d.receiveShadow = t))
  for (let [g, [m, c, f, y, v, u, w]] of o.entries())
    (h.position.set(m, c, f),
      h.scale.set(y / p.x, v / p.y, u / p.z),
      (h.rotation.y = w),
      h.updateMatrix(),
      d.setMatrixAt(g, h.matrix))
  ;(d.computeBoundingSphere(), n.add(d))
}
async function xa(n, e) {
  let o = Bi(n, e)
  Ri(n, e)
  let t = []
  for (let r = 0; r < Pn; r++)
    for (let a of [-1, 1])
      t.push([a * 2.632, 0.609, 17.5 + Sn * (r + 0.5), Sn + 0.016, 1.204, 0.397, (-a * Math.PI) / 2])
  await Promise.all([
    Jo(n, 'edge', t, !0),
    Jo(n, 'support', o, !0),
    Jo(n, 'island', [
      [-104, -9, -109, 44, 30, 42, 0.5],
      [71, -12, -42, 28, 19, 27, 0.64],
      [80, -6, 51, 41, 30, 40, -0.37],
      [-52, -14, 136, 38, 23, 36, -0.35],
    ]),
    Jo(n, 'cathedral', [
      [-104, 7.5, -110, 22, 27.5, 24, 0.86],
      [79.8, 9.15, 52, 19, 24, 22, -1.83],
    ]),
  ])
}
function wa(n) {
  n.fog = new Fs(14852247, 0.0047)
  let e = new Qs(16764305, 4.82)
  ;((e.castShadow = !0),
    e.shadow.mapSize.set(2048, 2048),
    Object.assign(e.shadow.camera, {
      left: -17.5 - 5,
      right: 17.5 + 5,
      bottom: -26,
      top: 26,
      near: 1,
      far: 135,
    }),
    e.shadow.camera.updateProjectionMatrix(),
    (e.shadow.bias = -23e-5),
    (e.shadow.normalBias = 0.022),
    (e.shadow.radius = 2))
  let o = new Xs(16773097, 12236011, 1.06)
  return (
    n.add(e, e.target, o),
    {
      setShadowSize(t) {
        let r = e.shadow,
          a = t || 1
        r.mapSize.x !== a &&
          (r.mapSize.set(a, a), (r.intensity = t ? 1 : 0), (r.autoUpdate = t > 0), (r.needsUpdate = !0))
      },
      update({ player: t, dark: r, dawn: a, adjust: s }) {
        let i = Math.max(0, Math.round((t.z - 17.5) * 4) / 4)
        ;(e.target.position.set(0, 0, i),
          e.position.set(-46.2, 17.1, i - 34.2),
          (o.intensity = 1.06 + a * 0.69 - r * 0.39),
          o.color.setRGB(0.98 - 0.62 * r, 0.9 - 0.41 * r, 1),
          e.color.setRGB(1, 0.61 + a * 0.21 + 0.14 * r, 0.29 + a * 0.39 + 0.56 * r),
          (e.intensity += (4.82 * (1 - 0.84 * r + a * 0.24) - e.intensity) * s))
      },
    }
  )
}
var va = [
  [3.55, 0.32, 0.99, 0.89],
  [3.47, 0.84, 0.91, 0.8],
  [3.31, 1.26, 0.74, 0.656],
  [3.12, 1.94, 0.602, 0.52],
  [3.05, 2.84, 0.518, 0.461],
  [2.99, 3.81, 0.451, 0.41],
  [2.8, 4.61, 0.408, 0.357],
  [2.42, 5.41, 0.33, 0.29],
  [1.891, 6.021, 0.242, 0.22],
  [1.29, 6.47, 0.14, 0.128],
  [0.59, 6.843, 0.009, 0.012],
]
function Gi(n) {
  let e = new Ot(va.map(([t, r]) => new U(n * t, r, 0))),
    o = new Ot(va.map(([, t, r, a]) => new U(r, a, t)))
  return (t, r, a = 0) => {
    let s = e.getPoint(t),
      i = o.getPoint(t),
      p = e.getTangent(t),
      l = 1 + 0.044 * Math.cos(r * 10),
      h = Math.cos(r) * (i.x * l + a)
    return s.add(new U(p.y * h, -p.x * h, Math.sin(r) * (i.y * l + a)))
  }
}
function ba(n, e, o) {
  let t = new ot(),
    r = [],
    a = [],
    s = [],
    i = 42,
    p = 40
  for (let l = 0; l <= i; l++)
    for (let h = 0; h <= p; h++) {
      let d = l / i,
        g = e + (o - e) * d,
        m = l * (p + 1) + h
      ;(r.push(...n(g, (h * TAU) / p).toArray()),
        a.push(h / p, l / 26),
        h < p && l < i && s.push(m, m + p + 1, m + 1, m + 1, m + p + 1, m + p + 2))
    }
  return (
    t.setAttribute('position', new dt(r, 3)),
    t.setAttribute('uv', new dt(a, 2)),
    t.setIndex(s),
    t.computeVertexNormals(),
    t
  )
}
function Ma(n) {
  let e = Gi(n),
    o = (a, s) => new Eo(new Ot(a), Math.max(9, a.length), s, 6),
    t = (a, s) =>
      Array.from(
        {
          length: a,
        },
        (i, p) => s(p / (a - 1)),
      ),
    r = [
      [ba(e, 0, 0.82), 'ivory'],
      [ba(e, 0.82, 1), 'gold'],
    ]
  for (let a = 0; a < 10; a++) {
    let s = ((a + 0.5) * TAU) / 10
    r.push([
      o(
        t(31, (i) => e(0.058 + 0.86 * i, s + 0.145 * Math.sin(4 * i) * n, 0.014)),
        0.021,
      ),
      a % 2 ? 'gold' : 'aged',
    ])
  }
  for (let a of [0.069, 0.083, 0.224, 0.474, 0.491, 0.817, 0.843])
    r.push([
      o(
        t(49, (s) => e(a, TAU * s, 0.012)),
        a === 0.224 ? 0.056 : 0.031,
      ),
      'gold',
    ])
  for (let a of [-1, 1])
    for (let s of [-1, 1]) {
      for (let p of [0.225, 0.475])
        for (let l of [0.36, 0.72, 1.08]) {
          let h = t(14, (d) => e(p + 0.155 * d, (a * Math.PI) / 2 + l * s * d ** 0.69, 0.041))
          r.push([o(h, 0.026), 'gold'])
        }
      let i = new Ot(
        [
          [5.09, 0.12, 0.17],
          [4.37, 0.5, 0.19],
          [3.95, 1.2, 0.174],
          [3.71, 2.23, 0.14],
          [3.39, 3.028, 0.17],
        ].map(([p, l, h]) => new U(p * n, l, h * a)),
      )
      ;(r.push([new Eo(i, 20, 0.14, 8), 'stone']),
        r.push([
          new Eo(new Ot(t(18, (p) => i.getPoint(p).add(new U(0, 0.008, 0.128 * a)))), 20, 0.033, 6),
          'gold',
        ]))
    }
  return r
}
function ka(n, e) {
  let o = {}
  for (let c of ['ivory', 'gold', 'aged', 'stone', 'shadow', 'bright']) o[c] = e[c].clone()
  let t = 5.6794 / 1.46,
    r = 2.99008 / 1.46,
    a = Map.groupBy([...Ma(1), ...Ma(-1)], (c) => c[1]),
    s = Array.from(a, ([c, f]) => [$s(f.map((y) => y[0])), c]),
    i = new ft()
  ;((i.name = 'Sun gates'), i.scale.setScalar(1.46), n.add(i))
  let p = It(i),
    l = new ht(r, 0.064, 10, 120),
    h = new ht(r + 0.081, 0.012, 6, 120),
    d = new Tt(1, 1, 1, 12),
    g = new ut(1),
    m = new jt(1, 1)
  for (let { x: c, z: f, yaw: y } of zn) {
    p.at(c / 1.46, 0, f / 1.46, y)
    for (let [v, u] of s) p.place(v, o[u], 0, 0, 0)
    ;(p.place(l, o.gold, 0, t, 0), p.place(h, o.bright, 0, t, 0))
    for (let v = 0; v < 48; v++) {
      let u = (v * TAU) / 48,
        w = v % 6 === 0
      p.place(
        g,
        w ? o.bright : o.aged,
        Math.cos(u) * 2.06,
        t + Math.sin(u) * 2.06,
        0,
        w ? 0.137 : 0.079,
        w ? 0.091 : 0.033,
        0.084,
        0,
        u,
      )
    }
    for (let v of [-1, 1]) {
      let u = 3.577 * v
      ;(p.box(o.shadow, u, 0.088, 0, 2.89, 0.176, 2.04),
        p.box(o.ivory, u, 0.206, 0, 2.72, 0.159, 1.933),
        p.box(o.gold, u, 0.332, 0, 2.48, 0.092, 1.729),
        p.box(o.stone, u, 0.515, 0, 2.328, 0.291, 1.665),
        p.box(o.ivory, u, 0.69, 0, 2.403, 0.108, 1.776))
      for (let w of [-1, 1]) {
        ;(p.place(d, o.aged, v * 3.02, 3.49, 0.442 * w, 0.337, 0.083, 0.337, 0, 0, Math.PI / 2),
          p.place(d, o.gold, v * 3.02, 3.49, 0.51 * w, 0.236, 0.088, 0.236, 0, 0, Math.PI / 2),
          p.place(m, o.bright, v * 3.02, 3.49, 0.569 * w, 0.135, 0.147, 0.062))
        for (let b = 0; b < 16; b++) {
          let x = (TAU * b) / 16
          p.place(
            g,
            o.gold,
            v * 3.02 + 0.37 * Math.cos(x),
            3.49 + 0.37 * Math.sin(x),
            0.444 * w,
            b % 2 ? 0.168 : 0.312,
            0.047,
            0.054,
            0,
            x,
          )
        }
      }
      ;(p.place(d, o.aged, v * 2.45, t, 0, 0.102, 0.764, 0.102, 0, Math.PI / 2),
        p.place(g, o.gold, v * 2.316, t, 0, 0.229, 0.187, 0.187),
        p.place(g, o.bright, v * 2.112, t, 0, 0.127, 0.25, 0.129),
        p.box(o.aged, u, 0.498, -0.841, 1.509, 0.155, 0.02))
      for (let w = -3; w <= 3; w++) p.place(g, o.bright, u + w * 0.2, 0.494, -0.86, 0.081, 0.069, 0.039)
    }
  }
  ;(p.finish(), Ho(i))
}
var Di = `
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
  }
`,
  za = `
  varying vec3 direction;
  varying vec2 weather;
  varying float relief;
  uniform sampler2D ocean;
  uniform float seconds;
  void main() {
    vec2 world = cameraPosition.xz + vec2(position.x, -position.y);
    vec2 wind = vec2(.33,.061) * seconds;
    weather = (world - wind) * vec2(1., -1.) / 186.;
    #ifdef VAPOR
      weather += vec2(.286 + seconds * .00052,.516);
      float height = -14.;
    #else
      float height = -21.;
    #endif
    relief = textureLod(ocean, weather, 3.).r - .35;
    vec3 pos = vec3(world.x, height + 4.8 * relief, world.y);
    direction = pos - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
  }
`,
  Sa = `
  uniform sampler2D ridges;
  uniform sampler2D ocean;
  uniform float seconds;
  uniform float loaded;
  uniform float overview;
  uniform float night;
  varying vec3 direction;

  vec2 skyAngles(vec3 ray) {
    float pitch = asin(clamp(ray.y,-1.,1.));
    float yaw = atan(ray.x, -ray.z);
    return vec2(yaw + .793 * sin(yaw) * overview, pitch + (.316 + pitch * .62) * overview);
  }

  vec3 background(vec2 view) {
    float angle = view.y;
    float longitude = view.x * .159154943 + .5;
    float drift = (1. - smoothstep(.005,.102,angle)) * sin(seconds*.042) * .004;
    vec2 uv = vec2(longitude + drift, (470. + angle * 977.84797) / 1400.);
    vec2 dx = dFdx(uv);
    vec2 dy = dFdy(uv);
    dx.x -= floor(dx.x + .5);
    dy.x -= floor(dy.x + .5);
    vec3 sky = textureGrad(ridges, uv, dx, dy).rgb;
    float luma = dot(sky,vec3(.213,.715,.072));
    sky = mix(vec3(luma),sky,1.14);
    sky *= vec3(1.03,.97,1.046) * (.909 + .22 * smoothstep(.11,.5,luma));
    sky.g += .088 * max(0.,sky.b - sky.r);
    sky = mix(max(sky,vec3(.002)), vec3(.003,.021,.039), smoothstep(.76,1.21,angle));
    vec3 base = mix(vec3(.82,.402,.29), vec3(.008,.05,.093), smoothstep(-.2,.4,angle));
    return mix(base, sky, loaded);
  }
`,
  Ta =
    Sa +
    `
  varying vec2 weather;
  varying float relief;
  void main() {
    vec3 ray = normalize(direction);
    float span = length(direction);
    vec3 sky = background(skyAngles(ray));
    vec3 clouds = texture2D(ocean, weather).rgb;
    float toward = pow(max(dot(ray.xz, vec2(-.80,-.59)), 0.), 3.);
    vec3 veil = mix(vec3(.35,.24,.265), vec3(1.,.49,.19), toward);
    vec3 light = vec3(1.,.917,.99) + vec3(.58,.187,-.037) * toward;
    clouds = mix(clouds * light, veil, min(.45, .09 + .00177 * span));
    float opacity = 1.;
    #ifdef VAPOR
      opacity = mix(.08, .48, smoothstep(.08,.91,clouds.r + .39 * relief));
      opacity *= 1. - smoothstep(105.,218.,span);
    #endif
    float local = 1. - smoothstep(92.,216.,span);
    gl_FragColor = vec4(mix(sky,clouds,local * loaded),opacity);
    gl_FragColor.rgb *= mix(vec3(1.), vec3(.014,.032,.108), night);
    #include <colorspace_fragment>
  }
`,
  Ei =
    Sa +
    `
  void main() {
    vec3 ray = normalize(direction);
    vec2 view = skyAngles(ray);
    vec2 offset = view - vec2(-.933557,.289159);
    float d = length(offset * vec2(.96,1.)) / (1. + .64 * overview);
    vec3 sky = background(view);
    float disc = 1. - smoothstep(.017,.019,d);
    float glare = exp(-abs(offset.y)*260.) * exp(-d*7.);
    sky += vec3(1.,.893,.67) * (.87 * exp(-d*56.) + .19 * glare);
    sky = mix(sky, vec3(2.6,2.13,1.72), disc);
    gl_FragColor = vec4(sky,1.);
    gl_FragColor.rgb *= mix(vec3(1.), vec3(.014,.032,.108), night);
    #include <colorspace_fragment>
  }
`
function Pa(n) {
  let e = {
      seconds: {
        value: 0,
      },
      overview: {
        value: 0,
      },
      night: {
        value: 0,
      },
      loaded: {
        value: 0,
      },
      ridges: {
        value: null,
      },
      ocean: {
        value: null,
      },
    },
    o = []
  function t(p, l, h, d) {
    let g = new ue({
        uniforms: e,
        toneMapped: !1,
        ...d,
      }),
      m = new de(l, g)
    ;((m.frustumCulled = !1),
      (m.renderOrder = h),
      (m.name = p),
      (m.userData.environment = !0),
      o.push(m),
      n.add(m))
  }
  ;(t('Sunset', new Yt(1, 32, 18), 900, {
    vertexShader: Di,
    fragmentShader: Ei,
    depthWrite: !1,
    side: bs,
  }),
    t('Cloud sea', new ge(448, 448, 96, 96), 895, {
      vertexShader: za,
      fragmentShader: Ta,
    }),
    t('Drifting mist', new ge(448, 448, 52, 52), -10, {
      vertexShader: za,
      fragmentShader: Ta,
      defines: {
        VAPOR: 1,
      },
      transparent: !0,
      depthWrite: !1,
    }))
  let r = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    a = new Ys()
  function s(p, l, h) {
    return new Promise((d) => {
      let g = '/app/lion-arena/sky-' + l + '.webp',
        m = a.load(
          assetUrl(g),
          () => d(!0),
          void 0,
          () => d(!1),
        )
      ;((m.colorSpace = Go), (m.wrapS = no), (m.wrapT = h), (e[p].value = m))
    })
  }
  async function i() {
    if (typeof document > 'u') return !1
    let p = await Promise.all([s('ridges', 'horizon', Ts), s('ocean', 'sea', no)])
    return ((e.loaded.value = Number(p.every(Boolean))), !!e.loaded.value)
  }
  return {
    ready: i(),
    update(p, l, h = 0, d = 0) {
      ;((e.night.value = d), (e.overview.value = ze.clamp(h, 0, 1)), (e.seconds.value = r?.matches ? 0 : p))
    },
    dispose() {
      for (let p of o) (n.remove(p), p.geometry.dispose(), p.material.dispose())
      ;(e.ridges.value?.dispose(), e.ocean.value?.dispose())
    },
  }
}
var Oi = new le('#725547'),
  Yi = new le('#332326'),
  Aa = new le('#8c862e'),
  Xi = new le('#90817b'),
  Va = [13896962, 10684677, 12588036, 16133891, 16729349, 16391682]
function Ni() {
  let e = new Uint8Array(65536),
    o = seededRandom(9206)
  for (let r = 0; r < 128; r++)
    for (let a = 0; a < 128; a++) {
      let s = (a + r * 128) * 4,
        i = (a * TAU) / 128,
        p = (r * TAU) / 128,
        l = i + 0.052 * Math.sin(p * 2 + i * 3) + 0.033 * Math.cos(p * 4 - i * 6),
        h = Math.pow(0.5 + 0.5 * Math.cos(l * 17 - p * 2), 6),
        d = Math.sin(8 * l + Math.sin(3 * p + l * 3)),
        g = 202 - 93 * h + 23 * d + 28 * Math.cos(34 * l) + o() * 43
      ;((e[s] = e[s + 1] = e[s + 2] = Math.min(255, g)), (e[s + 3] = 255))
    }
  let t = new Mt(e, 128, 128)
  return (
    (t.generateMipmaps = !0),
    (t.magFilter = vt),
    (t.minFilter = Dt),
    (t.wrapS = t.wrapT = no),
    (t.needsUpdate = !0),
    t
  )
}
function Ca(n, e, o, t) {
  let r = [],
    a = [],
    s = [],
    i = [],
    p = [],
    l = new jt(1, 1),
    h = new jt(1),
    d = new U(),
    g = new le(),
    m = new U(),
    c = new U(),
    f = new U(),
    y = new U()
  function v(z, P, V = 5, M = 2) {
    let k = r.length / 3,
      F = new Ot(z),
      A = z.length - 1,
      C = o() * TAU,
      j = M * A
    ;(F.getTangent(0, m), c.set(Math.abs(m.y) > 0.9 ? 1 : 0, Math.abs(m.y) > 0.9 ? 0 : 1, 0))
    for (let W = 0; W <= j; W++) {
      let I = W / j,
        _ = Math.min(A - 1, Math.floor(I * A)),
        L = ze.lerp(P[_], P[_ + 1], I * A - _)
      ;(F.getPoint(I, d),
        F.getTangent(I, m),
        f.crossVectors(m, c).normalize(),
        c.crossVectors(f, m).normalize())
      for (let R = 0; R < V; R++) {
        let G = (TAU * R) / V + C,
          Y = G * 4 + I * 4.5,
          O = Math.cos(Y) * 0.09 + Math.sin(G * 3 - I * 5) * 0.06,
          X = L * (1 + O)
        if (
          (y.copy(c).multiplyScalar(Math.cos(G)).addScaledVector(f, Math.sin(G)),
          g.copy(Yi).lerp(Oi, 0.65 + 1.95 * O + 0.12 * o()),
          g.multiplyScalar((0.65 + 0.27 * y.y) * (0.55 + 0.45 * Math.min(1, d.y * 2))),
          y.y > 0.3 && d.y < 0.66 && g.lerp(Aa, (0.66 - d.y) * 0.38 * o()),
          y.multiplyScalar(X).add(d),
          p.push(0.39 * Math.sin(G + I * 0.48) + C, 1.5 * I),
          r.push(y.x, y.y, y.z),
          a.push(g.r * 1.34, g.g * 1.32, g.b * 1.31),
          W < j)
        ) {
          let Q = k + W * V,
            J = Q + R,
            Z = Q + ((R + 1) % V)
          s.push(J, Z, J + V, J + V, Z, Z + V)
        }
      }
    }
  }
  function u(z, P, V, M = !1) {
    let k = (P < 0.31 ? h : l).attributes.position,
      F = P * (M ? 0.67 : 0.71 + o() * 0.29),
      A = P * (M ? 0.211 : 0.58 + o() * 0.65),
      C = 0.78 + o() * 0.27
    for (let j = 0; j < k.count; j++) {
      let W = k.getX(j),
        I = k.getY(j),
        _ = k.getZ(j),
        L = Math.cos(W * 12 + I * 21 + V) * Math.sin(I * 4.9 - _ * 12),
        R = 1 + L * 0.17,
        G = W * P * R,
        Y = _ * F * R,
        O = ze.smoothstep(I + L * 0.65, 0.18, 0.66)
      ;(g.copy(Xi).lerp(Aa, M ? 1 : O * 0.82),
        g.multiplyScalar(C * (0.62 + I * 0.42 + L * 0.23) * (M ? 0.56 : 1)),
        p.push((W + I + _) * 0.147, (_ + W - I) * 1.14),
        s.push(r.length / 3),
        r.push(
          z.x + G * Math.cos(V) - Y * Math.sin(V),
          z.y + I * A * R,
          z.z + Y * Math.cos(V) + G * Math.sin(V),
        ),
        a.push(g.r, g.g, g.b))
    }
  }
  function w(z, P, V) {
    let M = 7 + Math.floor(V * 3),
      k = TAU * o(),
      F = o() * 0.26
    for (let A = 0; A < M; A++) {
      let C = k + A * 2.399963,
        j = Math.sqrt((A + 0.35) / M) * V,
        W = Math.cos(C) * j,
        I = Math.sin(C) * j * 0.88,
        _ = new U(W, 0.27 - 0.29 * j + o() * 0.14, I).add(P),
        L = P.clone().lerp(_, 0.58)
      ;((L.x += 0.063 * Math.sin(C)), (L.y -= 0.094))
      let R = P.clone().lerp(z, 0.05 + 0.28 * o())
      v([R, L, _], [0.026, 0.017, 0.0035], 4, 1)
      for (let G = 0; G < 4; G++) {
        let Y = C + G * 2.399963,
          O = G < 1 ? 0 : 0.14 + o() * 0.22,
          X = G >= 1,
          Q = new U(O * Math.cos(Y), (X ? 0.08 : -0.055) + o() * 0.21, O * Math.sin(Y)).add(_),
          J = X ? 1.07 + F + 0.22 * o() : 0.41 + o() * 0.3,
          Z = new le(Va[Math.floor(o() * Va.length)])
        ;(Z.multiplyScalar(J * (0.59 + 0.18 * P.y)),
          i.push({
            origin: Q,
            hue: Z,
            width: (0.41 + o() * 0.25) * (0.8 + 0.29 * V),
            angle: Y,
            tilt: (o() - 0.5) * 1.24,
            pitch: o() * 1.18 - 0.25,
          }))
      }
    }
  }
  function b(z, P) {
    let V = Math.atan2(z.x, z.z) + (o() - 0.5) * 0.36,
      M = Math.cos(V),
      k = Math.sin(V),
      F = (P % 2 ? 1 : -1) * (1.045 + o() * 0.135),
      A = 0.86 + o() * 0.15,
      C = (o() - 0.33) * 0.12,
      j = (_, L, R) => {
        let G = _ * F + L * C
        return new U(z.x + M * G + k * R, L * A, z.z - k * G + M * R)
      }
    u(j(0, -0.046, 0.05), 1.68, -V, !0)
    for (let _ = 0; _ < 39; _++) {
      let L = _ * 2.399963,
        R = 0.45 + o() * 1.11,
        G = _ < 8 ? 0.2 + o() * 0.27 : 0.07 + o() * 0.18
      u(j(Math.cos(L) * R, 0.16 - R * 0.095, Math.sin(L) * R * 0.7), G, L)
    }
    for (let _ = 0; _ < 10; _++) {
      let L = (TAU * _) / 10 + 0.28 * o(),
        R = Math.cos(L),
        G = Math.sin(L) * 0.83,
        Y = 1.15 + o() * 0.48
      v(
        [
          j(0.2, 0.57, 0),
          j(0.38 * R + 0.06, 0.43, G * 0.44),
          j(0.72 * R + 0.1, 0.22 + o() * 0.1, G * 0.76 + 0.16 * R),
          j(1.07 * R, 0.14, G + 0.06 * R),
          j(Y * R - 0.07, -0.04, Y * G),
        ],
        [0.18, 0.125, 0.105, 0.065, 0.015],
        8,
      )
    }
    let W = [
      j(0, 0.14, 0),
      j(0.19, 0.5, 0),
      j(0.07, 0.87, 0.11),
      j(-0.29, 1.2, 0.14),
      j(-0.31, 1.43, 0),
      j(0.15, 1.7, -0.13),
      j(0.41, 1.98, -0.1),
      j(0.29, 2.27, 0.09),
      j(0.63, 2.54, 0.19),
      j(0.93, 2.82, 0.09),
      j(1.49, 2.93, 0.03),
    ]
    ;(v(W, [0.51, 0.36, 0.3, 0.248, 0.234, 0.191, 0.17, 0.13, 0.109, 0.068, 0.02], 19, 3),
      w(W[9], W[10], 0.8))
    let I = [
      [3, -2.3, 1.3, -0.2, 0.81],
      [4, -1.36, 1.49, -0.89, 0.57],
      [5, 1.78, 1.28, -0.68, 0.48],
      [5, -1.42, 2.32, 0.78, 0.69],
      [6, 2.14, 2.03, 0.47, 0.73],
      [6, -0.27, 1.84, 1.19, 0.43],
      [7, -1.28, 2.4, -0.15, 0.81],
      [7, 1.73, 2.82, -0.84, 0.76],
      [8, -0.18, 2.84, 0.59, 0.74],
      [9, 0.21, 3.04, -0.16, 0.69],
    ]
    for (let [_, L, R, G, Y] of I) {
      let O = W[_],
        X = 1.3 - _ * 0.1,
        Q = j(L + o() * 0.32 - 0.16, R + o() * 0.32 - 0.16, G + o() * 0.32 - 0.16),
        J = O.clone().lerp(Q, 0.35),
        Z = O.clone().lerp(Q, 0.62)
      ;((J.y -= 0.084 + 0.12 * o()),
        (J.x += 0.12 * Math.sin(_ * 1.7)),
        (Z.z += 0.23 * Math.sign(L)),
        (Z.y += 0.14 * o()))
      let B = Z.clone().lerp(Q, 0.65)
      ;((B.y -= 0.056 + o() * 0.22),
        v(
          [O, J, Z, B, Q],
          [0.133, 0.1, 0.072, 0.041, 0.019].map((oe) => oe * X),
          8,
          2,
        ),
        w(Z, Q, Y))
      let K = Q.clone().lerp(Z, 0.7)
      ;((K.y += _ < 7 ? 0.046 : 0.19),
        (K.z += Math.sign(G) * 0.42),
        v([J, Z, K], [0.046, 0.031, 0.01]),
        w(Z, K, Y * 0.69))
    }
  }
  e.forEach((z, P) => b(z.clone().divideScalar(t), P))
  for (let z of i) (z.origin.multiplyScalar(t), (z.width *= t))
  ;(l.dispose(), h.dispose())
  let x = new ot()
  ;(x.setAttribute('position', new dt(r, 3)),
    x.setAttribute('color', new dt(a, 3)),
    x.setAttribute('uv', new dt(p, 2)),
    x.setIndex(s),
    x.scale(t, t, t),
    x.computeVertexNormals())
  let T = new qe({
      vertexColors: !0,
      roughness: 0.91,
      map: Ni(),
    }),
    S = new de(x, T)
  return ((S.name = 'Maples and root stones'), (S.receiveShadow = S.castShadow = !0), n.add(S), i)
}
var qt = ze.smoothstep,
  Fa = [15150085, 16336650, 10422531, 12065033, 13241857, 16740108],
  Qi = new le('#251e23'),
  Zi = new le(4.2, 0.74, 0.028),
  An = Ee - 3 - 17.5,
  Hi = 5.3 * 0.5 - 0.25,
  Zt = (12 + 0.474 * (17.5 - 12)) * Math.SQRT1_2,
  $i = [new U(-Zt, 0, -Zt), new U(Zt, 0, -Zt), new U(Zt, 0, Zt), new U(-Zt, 0, Zt)]
function Ji(n, e, o, t) {
  let r = new ge(1, 1, 2, 1).rotateX(-Math.PI / 2)
  ;(r.attributes.position.setY(1, 0.082), r.attributes.position.setY(4, 0.031), r.computeVertexNormals())
  let a = new gt({
      map: e,
      alphaTest: 0.28,
      side: be,
    }),
    s = () => new le(Fa[Math.floor(t() * Fa.length)]),
    i = [],
    p = [],
    l = Array.from(
      {
        length: 3,
      },
      () => ({
        first: 1 / 0,
        end: 0,
      }),
    ),
    [h, d, g] = l,
    m = new Ve(),
    c = new le()
  function f(T, S, z, P) {
    i.push({
      patch: T,
      x: S,
      z,
      y: 0.013 + t() * 0.008,
      size: P,
      spin: t() * TAU,
      hue: s().multiplyScalar(0.63 + t() * 0.62),
      rustled: -1 / 0,
      struck: -1 / 0,
      homeX: S,
      homeZ: z,
      dx: 0,
      dz: 0,
      lift: 0,
      glowing: !1,
    })
  }
  for (let T = 0; T < 1510; T++) {
    let S = TAU * t(),
      z = T < 710,
      P = 0.6 + 0.24 * Math.cos(S * 4) + 0.1 * Math.cos(S * 18),
      V = 17.5 - 0.46 - (z ? 11.7 * P * t() ** 1.8 : (17.5 - 1.5) * t() ** 1.46)
    f(z ? h : d, Math.cos(S) * V, Math.sin(S) * V, 0.14 + 0.18 * t())
  }
  for (let T = 0; T < 65; T++) {
    let S = 17.5 + t() * (An - 1),
      z = (t() > 0.5 ? 1 : -1) * (Hi - 1.2 * t() ** 3)
    for (let P = 0; P < 8; P++) f(g, z + (t() - 0.5) * 0.47, S + t() * 0.96, 0.12 + 0.12 * t())
  }
  for (let T = 0; T < 124; T++) f(g, (5.3 - 0.4) * (t() - 0.5), 17.5 + t() * An, 0.15 + 0.16 * t())
  for (let T = 0; T < 242; T++) {
    let S = T < 95,
      z = T >= 165,
      P = o[Math.floor(t() * o.length)].origin,
      V = S ? P.x : z ? -7 + t() * 8 : (2 * t() - 1) * 17.5 - 4,
      M = S ? P.y : 3.1 + t() * 4.3,
      k = S ? P.z : z ? 17.5 + t() * An : (2 * t() - 1) * 17.5
    p.push({
      x: V,
      y: M,
      z: k,
      phase: t(),
      life: 3.7 + t() * 5.2,
      pitch: t() * TAU,
      speed: 0.42 + t() * 1.12,
      size: 0.13 + 0.18 * t(),
      hue: s().multiplyScalar(1.39 + t() * 0.5),
    })
  }
  let y = new zt(r, a, i.length + p.length)
  ;((y.name = 'Fallen and drifting maple leaves'), (y.receiveShadow = !0), (y.frustumCulled = !1))
  let v = y.instanceMatrix.setUsage(Re)
  n.add(y)
  function u(T, S, z, P, V, M, k, F) {
    ;(m.position.set(S, z, P),
      m.scale.setScalar(Math.max(V, 1e-4)),
      m.rotation.set(M, k, F, 'YXZ'),
      m.updateMatrix(),
      y.setMatrixAt(T, m.matrix))
  }
  ;(i.forEach((T, S) => {
    ;(u(S, T.x, T.y, T.z, T.size, 0, T.spin, 0), y.setColorAt(S, T.hue))
  }),
    p.forEach((T, S) => y.setColorAt(i.length + S, T.hue)),
    y.instanceColor.setUsage(Re))
  function w(T, S) {
    let z = Yo(T)
    if (!z) return
    let P = 7.4 * z
    for (let V of i) {
      let M = V.x - T.x,
        k = V.z - T.z,
        F = M * M + k * k
      if (F > P * P || S - V.struck < 1) continue
      let A = Math.sqrt(F),
        C = z * (1 - A / P),
        j = ((2.3 + 0.8 * Math.cos(V.spin)) * C) / Math.max(0.1, A)
      ;((V.struck = S + A * 0.031),
        (V.dx = M * j),
        (V.dz = k * j),
        (V.lift = (1.9 + 0.91 * Math.sin(V.spin)) * C))
    }
  }
  let b = 0
  function x(T, S, z, P, V) {
    if (T < b) for (let A of i) ((A.x = A.homeX), (A.z = A.homeZ), (A.struck = -1 / 0), (A.airborne = !0))
    if (((b = T), V)) for (let A of V) w(A, T)
    let M = P?.heat ?? 0,
      k = !1
    if (!v.updateRanges.length) for (let A of l) ((A.first = 1 / 0), (A.end = 0))
    for (let A = 0; A < i.length; A++) {
      let C = i[A]
      T - C.struck >= 1 &&
        C.struck !== -1 / 0 &&
        ((C.x += C.dx), (C.z += C.dz), (C.struck = -1 / 0), (C.airborne = !0))
      let { x: j, y: W, z: I, spin: _, size: L } = C,
        R = S && (j - S.x) ** 2 + (I - S.z) ** 2 < 0.42
      ;(R && !C.touched && (C.rustled = T), (C.touched = R), T < C.rustled && (C.rustled = -1 / 0))
      let G = (T - C.rustled) / 0.77,
        Y = z && I > 17.5 - 0.1 ? I - z.z : -10,
        X =
          M > 0 && j * j + I * I < 144 && P.reaches(C)
            ? M
            : Y > -1.5 && Y < 5
              ? qt(Y, -1.5, 0.45) *
                (1 - qt(Y, 4.4, 5)) *
                qt(Math.abs(j - z.x) - z.radius, 0, 0.14) *
                z.strength
              : 0,
        Q = T - C.struck,
        J = Q >= 0 && Q < 1
      if (!J && X <= 0 && !C.glowing && G >= 1 && !C.airborne) continue
      ;((C.patch.first = Math.min(C.patch.first, A)),
        (C.patch.end = Math.max(C.patch.end, A + 1)),
        (C.glowing || X > 0) &&
          (c
            .copy(C.hue)
            .lerp(Zi, qt(X, 0, 0.3))
            .lerp(Qi, qt(X, 0.32, 0.77)),
          y.setColorAt(A, c),
          (k = !0),
          (C.glowing = X > 0)),
        (C.airborne = G < 1 || J))
      let Z = J ? 6.75 * Q * (1 - Q) ** 2 : 0,
        B = J ? 1 - (1 - Q) ** 3 : 0,
        K = G < 1 ? Math.sin(Math.PI * G) : 0,
        oe = Math.sin(X * Math.PI),
        ne = K * 0.17 + oe * 0.35
      u(
        A,
        j + ne * Math.sin(_) + B * C.dx,
        W + ne + Z * C.lift,
        I + 0.87 * ne * Math.cos(_) + B * C.dz,
        L * (1 - qt(X, 0.58, 1)),
        K + oe * 2.55 + Z * _,
        _ + 3 * ne + Z * C.lift * 4,
        ne * Math.sin(_) * 5,
      )
    }
    for (let A = 0; A < p.length; A++) {
      let C = p[A],
        j = (C.phase + T / C.life) % 1,
        W = j * C.life,
        I = C.pitch + W * 1.87,
        _ = W * C.speed + 0.51 * Math.sin(I),
        L = C.y * (1 - j) + 0.29 * Math.sin(I),
        R = qt(j, 0, 0.12) * qt(L, 0, 0.45) * (1 - qt(j, 0.92, 1))
      u(
        i.length + A,
        C.x + _,
        Math.max(0.09, L),
        C.z + 0.3 * _ + 0.61 * Math.cos(I),
        C.size * R,
        0.92 * Math.sin(I * 1.34),
        I,
        0.51 + 1.41 * Math.sin(I * 1.55),
      )
    }
    k && (y.instanceColor.needsUpdate = !0)
    let F = v.itemSize
    v.clearUpdateRanges()
    for (let { first: A, end: C } of l) C > A && v.addUpdateRange(A * F, (C - A) * F)
    ;(v.addUpdateRange(i.length * F, p.length * F), (v.needsUpdate = !0))
  }
  return x
}
function _a(n) {
  let e = seededRandom(15203),
    { leaf: o, spray: t } = Qo(e),
    r = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    a = {
      value: 0,
    },
    s = new ft()
  n.add(s)
  let i = Ca(s, $i, e, 1.25)
  ;(ga(s, i, t, a), Ho(s))
  let p = Ji(n, o, i, e)
  return (
    p(0, null, null),
    {
      update(l, h, d, g, m) {
        ;((a.value = r?.matches ? 0 : l), p(a.value, r?.matches ? null : h, d, g, r?.matches ? null : m))
      },
    }
  )
}
function Ki(n, e) {
  let o = Nt(),
    t = seededRandom(9162),
    r = (m, c, f = 0) => [Math.sin(c) * m, f, Math.cos(c) * m],
    a = [0.42, 1.27, 2.32, 3.53]
  for (let m of [5.76, 9, 12, 17.02, 17.5]) {
    let c = a.at(-1),
      f = Math.ceil((m - c) / 1.51)
    for (let y = 1; y <= f; y++) a.push(y === f ? m : c + (y * (m - c)) / f)
  }
  let s = 0
  for (let [m, c] of a.entries()) {
    let f = m === 0 ? 16 : Math.max(12, Math.round((TAU * c) / 24.36) * 12),
      y = Math.max(2, Math.ceil(216 / f)),
      v = (m % 2) * 0.5
    for (let u = 0; u < f; u++) {
      let w = ((u + v) * TAU) / f,
        b = 0.005 / Math.max(0.6, c),
        x = TAU / f - 2 * b,
        T = (0.917 + t() * 0.11) * (c > 12 ? 0.39 : 1),
        S = t() * 21,
        z = (t() - 0.5) * 0.002,
        P = s + 0.005,
        V = c - 0.005
      for (let M = 0; M < y; M++) {
        let k = w + b + (x * M) / y,
          F = k + x / y
        o.stone([r(P, k, z), r(V, k, z), r(V, F, z), r(P, F, z)], T, S)
      }
    }
    s = c
  }
  Qt(n, o.geometry(), e.marble).name = 'Sundial paving'
  let i = Qt(n, new Tt(17.5, 17.5 - 0.08, 0.42, 288), e.joints)
  i.position.y = -0.215
  function p(m, c, f, y) {
    let v = Qt(n, new Ds(m - c * 0.5, m + c * 0.5, 288), f)
    ;((v.rotation.x = -Math.PI / 2), (v.position.y = y))
  }
  for (let [m, c] of [
    [0.46, 0.056],
    [0.57, 0.018],
    [3.53, 0.024],
    [5.76, 0.115],
    [9, 0.115],
    [12, 0.14],
    [12 + 0.28, 0.032],
    [17.02, 0.11],
  ])
    (p(m, c + 0.04, e.joints, 0.002), p(m, c, e.gold, 0.004))
  let l = It(n, !1),
    h = 192
  for (let m = 0; m < h; m++) {
    let c = (m * TAU) / h,
      f = m % 12 === 0,
      y = f ? 0.082 : m % 3 === 0 ? 0.04 : 0.024,
      v = f ? 0.66 : m % 3 === 0 ? 0.34 : 0.16
    if ((l.at(0, 0, 0, c), l.box(e.aged, 0, 0.003, 12 + 0.28 + v / 2, y, 0.008, v), f)) {
      ;(l.box(e.gold, 0, 0.006, 12 + 1.28, 0.24, 0.009, 0.24, Math.PI / 4),
        l.box(e.bright, 0, 0.012, 12 + 1.28, 0.11, 0.008, 0.11, Math.PI / 4))
      for (let u of [5.76, 9])
        (l.box(e.aged, 0, 0.007, u, 0.43, 0.008, 0.43, Math.PI / 4),
          l.box(e.bright, 0, 0.012, u, 0.29, 0.008, 0.29, Math.PI / 4),
          l.box(e.gold, 0, 0.017, u, 0.16, 0.008, 0.16, Math.PI / 4))
    }
  }
  let d = Nt(),
    g = Nt()
  for (let m = 0; m < 16; m++) {
    let c = (m * TAU) / 16,
      f = m % 4 === 0,
      y = f ? 6.81 : m % 2 === 0 ? 3.97 : 2.14,
      v = r(y, c, 0.014),
      u = r(0.17, c, 0.014),
      w = m % 2 ? 0.126 : 0.197
    ;(d.stone([u, v, r(1.26, c + w, 0.014)], 1), g.stone([u, r(1.26, c - w, 0.014), v], 1), l.at(0, 0, 0, c))
    let b = f ? 12 : 9
    ;(l.box(e.aged, 0, 0.003, (y + b) / 2, f ? 0.066 : 0.022, 0.004, b - y),
      l.box(e.gold, 0, 0.007, y + 0.44, 0.19, 0.009, 0.19, Math.PI / 4))
  }
  ;(Qt(n, d.geometry(), e.bright),
    Qt(n, g.geometry(), e.aged),
    l.post(e.aged, 0, 0.011, 0, 0.248, 0.018),
    l.post(e.bright, 0, 0.023, 0, 0.169, 0.009),
    l.finish())
}
function ec(n, e) {
  let o = It(n),
    t = Zo(),
    r = new ht(1, 0.032, 5, 24, Math.PI),
    a = Math.floor((TAU * (17.5 - 0.4)) / 5.3),
    s = TAU / a,
    i = 2 * (17.5 - 0.4) * Math.tan(s * 0.5),
    p = i / 2 - 0.36
  function l(h) {
    let d = h * s
    o.at(Math.sin(d) * 17.5, 0, Math.cos(d) * 17.5, d)
  }
  for (let h = 0; h < a; h++) {
    if (
      (l(h),
      o.place(t, e.stone, 0, -3.42, -0.82, p, 2.64, 1.03),
      o.place(r, e.gold, 0, -3.42, -0.245, p, 2.64, 2),
      o.place(r, e.ivory, 0, -3.42, -0.27, p + 0.16, 2.86, 2),
      o.box(e.stone, 0, -0.45, -0.49, i, 0.46, 0.73),
      o.box(e.aged, 0, -0.61, -0.14, i, 0.065, 0.12),
      o.box(e.ivory, 0, -0.21, -0.36, i, 0.15, 0.85),
      o.box(e.ivory, 0, -0.939, -0.01, 0.3, 0.71, 0.36),
      o.box(e.gold, 0, -1.35, 0, 0.137, 0.19, 0.13),
      h !== 0)
    ) {
      ;(o.box(e.ivory, 0, 0.048, -0.28, i + 0.04, 0.118, 0.51),
        o.box(e.shadow, 0, 0.188, -0.28, i, 0.192, 0.276),
        o.box(e.ivory, 0, 0.308, -0.28, i + 0.057, 0.108, 0.43),
        o.box(e.gold, 0, 0.243, -0.43, i, 0.036, 0.045))
      for (let d = -5; d <= 5; d++) o.box(e.stone, (d * i) / 12, 0.172, -0.41, 0.104, 0.147, 0.097)
    }
    ;(l(h + 0.5),
      o.box(e.stone, 0, -16.3, -0.8, 0.93, 31.2, 1.42),
      o.box(e.shadow, 0, -17, -0.05, 0.43, 30, 0.19))
    for (let d of [-0.63, -1.12, -3.28, -3.65, -11.8])
      (o.box(e.ivory, 0, d, -0.68, 1.19, 0.22, 1.65), o.box(e.aged, 0, d - 0.148, -0.68, 1, 0.065, 1.53))
    ;(o.box(e.stone, 0, 0.219, -0.09, 0.54, 0.55, 0.62),
      o.box(e.gold, 0, 0.477, -0.09, 0.573, 0.045, 0.637),
      o.box(e.ivory, 0, 0.56, -0.09, 0.64, 0.125, 0.72))
  }
  o.finish()
}
function ja(n, e) {
  ;(Ki(n, e), ec(n, e))
}
function Ia(n) {
  let e = wa(n),
    o = Pa(n),
    t = ma(),
    r = Promise.all([xa(n, t), o.ready])
  ;(ja(n, t), ka(n, t))
  let a = _a(n)
  return {
    ready: r,
    setShadowSize: e.setShadowSize,
    dispose: o.dispose,
    update(s) {
      ;(e.update(s),
        o.update(s.time, s.camera, s.overview, s.dark),
        a.update(s.time, s.player, s.shade, s.scorch, s.events))
    },
  }
}
var jn = new U(0, 1, 0),
  Wa = new re().setFromAxisAngle(jn, -Math.PI * 0.5),
  tc = new Ae(0, 0, 0, 'YXZ'),
  Ut = new re(),
  qa = new re(),
  _n = new re(),
  Vn = new U(),
  tt = new U(),
  Pt = new U(),
  Co = new U(),
  rt = class {
    constructor(e, o, t, r) {
      ;((this.indices = e),
        (this.pivot = new U(o, t, r)),
        (this.position = new U()),
        (this.orientation = new re()),
        (this.physical = new re()),
        (this.last = new re()),
        (this.rotation = new re()))
    }
    at(e, o) {
      return o.subVectors(e, this.pivot).applyQuaternion(this.rotation).add(this.position)
    }
    align(e) {
      ;(this.orientation.copy(e), this.rotation.multiplyQuaternions(e, Wa))
    }
    read(e, o, t) {
      ;(e && e.at(this.pivot, this.position),
        this.physical.copy(o.quaternion).premultiply(_n).normalize(),
        this.align(this.physical),
        t && this.last.copy(this.orientation))
    }
    recover(e, o, t) {
      ;(qa.copy(e.physical).invert().multiply(this.physical),
        this.align(qa.slerp(o, t).premultiply(e.orientation)))
    }
    bend(e, o, t, r, a) {
      ;(e.at(this.pivot, this.position), this.recover(e, Ut.setFromEuler(tc.set(o, t, r)), a))
    }
    aim(e, o, t, r) {
      ;(Pt.subVectors(o, this.pivot).applyQuaternion(Wa).normalize(),
        this.recover(e, Ut.setFromUnitVectors(Pt, t.normalize()), r))
    }
    redirect(e, o) {
      this.align(Ut.setFromUnitVectors(e, Vn.copy(o).normalize()).multiply(this.orientation))
    }
    limit(e, o, t, r) {
      e.at(this.pivot, this.position)
      let a = this.last.angleTo(this.orientation)
      ;(a > r && this.align(this.last.slerp(this.orientation, r / a)),
        this.clearFloor(o, t),
        this.last.copy(this.orientation))
    }
    clearFloor(e, o) {
      if ((Pt.subVectors(e, this.pivot).applyQuaternion(this.rotation), this.position.y + Pt.y >= o)) return
      let t = Pt.length(),
        r = clamp((o - this.position.y) / t, -1, 1),
        a = Math.sqrt(1 - r * r) / Math.max(1e-5, Math.hypot(Pt.x, Pt.z))
      ;(Vn.set(Pt.x * a, r, Pt.z * a),
        this.align(Ut.setFromUnitVectors(Pt.normalize(), Vn).multiply(this.orientation)))
    }
    write(e, o, t) {
      for (let r of this.indices)
        (this.at(tt.fromArray(o.centers, r * 3), tt),
          t < 1
            ? (Ut.fromArray(e, r * 8)
                .slerp(this.rotation, t)
                .toArray(e, r * 8),
              Co.fromArray(e, r * 8 + 4)
                .lerp(tt, t)
                .toArray(e, r * 8 + 4))
            : (this.rotation.toArray(e, r * 8), tt.toArray(e, r * 8 + 4)))
    }
  },
  en = class extends rt {
    constructor(...e) {
      ;(super(...e),
        (this.socket = new U()),
        (this.delta = new re()),
        (this.grasp = new U()),
        (this.arc = new re()))
    }
    write(e, o, t) {
      let r = this.indices[0],
        a = 8 * r
      if (
        (Ut.fromArray(e, a),
        this.socket
          .copy(this.pivot)
          .sub(tt.fromArray(o.centers, 3 * r))
          .applyQuaternion(Ut)
          .add(tt.fromArray(e, a + 4)),
        this.grasp.lerpVectors(this.socket, this.position, t),
        this.delta.multiplyQuaternions(this.rotation, Ut.invert()),
        t < 1)
      ) {
        let { x: s, y: i, z: p, w: l } = this.delta,
          h = this.delta.dot(this.arc) < 0 ? -1 : 1
        this.arc.set(h * s, h * i, h * p, h * l)
        let d = Math.hypot(s, i, p),
          g = Math.atan2(d, this.arc.w) * t,
          m = Math.sin(g) / Math.max(1e-8, d)
        this.delta.set(this.arc.x * m, this.arc.y * m, this.arc.z * m, Math.cos(g))
      } else this.arc.identity()
      for (let s of this.indices)
        (Ut.fromArray(e, 8 * s)
          .premultiply(this.delta)
          .toArray(e, 8 * s),
          this.follow(e, 8 * s + 4))
    }
    follow(e, o) {
      tt.fromArray(e, o).sub(this.socket).applyQuaternion(this.delta).add(this.grasp).toArray(e, o)
    }
  },
  et = new U(),
  At = new U(),
  Ao = new U(),
  Cn = new U(),
  Vo = new U(),
  Ko = new U(),
  Fn = new U(),
  tn = class {
    constructor(e, o, t) {
      ;((this.top = e),
        (this.middle = o),
        (this.end = t),
        (this.first = e.pivot.distanceTo(o.pivot)),
        (this.second = o.pivot.distanceTo(t.pivot)),
        (this.upper = new U()),
        (this.lower = new U()),
        (this.plant = new U()),
        (this.guide = new U()))
    }
    reach(e, o, t, r, a, s) {
      let { top: i, middle: p, end: l, first: h, second: d, upper: g, lower: m, plant: c } = this
      ;(e.at(i.pivot, i.position),
        i.aim(e, p.pivot, g, a),
        p.aim(e, l.pivot, m, a),
        Ko.subVectors(p.pivot, i.pivot).applyQuaternion(i.rotation).normalize(),
        Fn.subVectors(l.pivot, p.pivot).applyQuaternion(p.rotation).normalize(),
        Vo.copy(i.position).addScaledVector(Ko, h).addScaledVector(Fn, d),
        Vo.lerp(c, r),
        (Vo.y = Math.max(Vo.y, t)),
        et.subVectors(Vo, i.position))
      let f = clamp(et.length(), Math.abs(h - d) + 0.001, h + d)
      et.normalize()
      let y = (h * h - d * d + f * f) / (2 * f),
        v = Math.sqrt(Math.max(0, h * h - y * y))
      ;(At.copy(Ko).lerp(this.guide, s),
        At.addScaledVector(et, -At.dot(et)),
        At.lengthSq() < 1e-8 &&
          (Co.set(Math.sign(i.pivot.z), 0, 1).applyQuaternion(e.orientation),
          At.copy(Co).addScaledVector(et, -Co.dot(et))),
        At.normalize())
      let u = o - i.position.y - y * et.y
      if (v * At.y < u) {
        Ao.copy(jn).addScaledVector(et, -et.y)
        let w = clamp(u / Math.max(v * Ao.length(), 1e-5), -1, 1)
        ;(Ao.normalize(), Cn.crossVectors(et, Ao))
        let b = Cn.dot(s > 0.5 ? this.guide : At) < 0 ? -1 : 1
        At.copy(Ao)
          .multiplyScalar(w)
          .addScaledVector(Cn, b * Math.sqrt(1 - w * w))
      }
      ;(g.copy(et).multiplyScalar(y).addScaledVector(At, v),
        m.copy(et).multiplyScalar(f).sub(g),
        i.redirect(Ko, g),
        p.position.addVectors(i.position, g),
        p.redirect(Fn, m),
        l.position.addVectors(p.position, m))
    }
  }
function Ua(n) {
  let e = new tn(
      new rt(n ? [43, 5] : [6], -0.004, 0.984, n ? -0.102 : 0.095),
      new rt(n ? [44] : [7], -0.011, 0.55, n ? -0.137 : 0.123),
      new rt(n ? [63, 64] : [57, 58], -0.046, 0.123, n ? -0.172 : 0.165),
    ),
    o = new tn(
      new rt(n ? [11] : [9], -0.053, 1.425, n ? -0.179 : 0.172),
      new rt(n ? [12] : [13], -0.074, 1.215, n ? -0.333 : 0.326),
      n
        ? new en(
            [29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 51, 52, 55, 56, 61, 62],
            -0.022,
            1.03,
            -0.483,
          )
        : new en(
            [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 49, 50, 53, 54, 60, 65],
            -0.005,
            1.031,
            0.479,
          ),
    )
  return {
    leg: e,
    arm: o,
    side: n ? 'left' : 'right',
    sign: n ? 1 : -1,
    toe: new U(0.088, 0.018, n ? -0.179 : 0.172),
    tip: new U(),
  }
}
function La() {
  let n = new rt([48, 1, 59], -0.018, 1.222, -0.004),
    e = new rt([47], -0.004, 1.033, -0.004),
    o = new rt([10, 46, 8, 45], -0.022, 1.258, -0.004),
    t = new rt([2, 3, 4], -0.046, 1.488, -0.004),
    r = new U(-0.032, 1.341, -0.004),
    a = new U(-0.025, 1.579, -0.004),
    s = [Ua(!0), Ua(!1)],
    i = [
      [n, null, 'waist'],
      [e, n, 'pelvis'],
      [o, n, 'chest'],
      [t, o, 'neck'],
    ]
  for (let { leg: d, arm: g, side: m } of s)
    i.push(
      [d.top, e, m + 'Thigh'],
      [d.middle, d.top, m + 'Shin'],
      [d.end, d.middle, m + 'Foot'],
      [g.top, o, m + 'Arm'],
      [g.middle, g.top, m + 'Forearm'],
      [g.end, g.middle, m + 'Hand'],
    )
  let p
  function l(d, g, m, c) {
    ;(_n.setFromAxisAngle(jn, -d.yaw), n.position.copy(g).sub(d).applyQuaternion(_n))
    for (let [f, y, v] of i) f.read(y, m[v], c)
  }
  function h(d, g, m) {
    ;((p ??= new Float32Array(g.stride)), p.set(d))
    for (let [f] of i) f.write(p, g, m)
    let c = g.count * 8
    for (let f of g.keys)
      (f === 'tip' || f === 'base'
        ? s[1].arm.end.follow(p, c)
        : (f === 'hips'
            ? tt.copy(e.position)
            : f === 'chest'
              ? o.at(r, tt)
              : f === 'head'
                ? t.at(a, tt)
                : f === 'leftFoot' || f === 'rightFoot'
                  ? tt.copy(s[f === 'leftFoot' ? 0 : 1].leg.end.position)
                  : tt.fromArray(d, c),
          Co.fromArray(d, c).lerp(tt, m).toArray(p, c)),
        (c += 3))
    return p
  }
  return {
    waist: n,
    pelvis: e,
    chest: o,
    neck: t,
    limbs: s,
    read: l,
    write: h,
  }
}
var xo = new U(0, 1, 0),
  Ra = Math.PI * 0.5
function on(n, e, o) {
  return lerp(Math.min(n, e), e, o)
}
function Ba() {
  let n = La(),
    { waist: e, pelvis: o, chest: t, neck: r } = n,
    a = new U(),
    s = new re(),
    i = new re(),
    p = new Ae(0, 0, 0, 'YXZ'),
    l,
    h,
    d,
    g,
    m,
    c
  function f(u, w) {
    ;((l = u.player), h !== u.grab && ((g = void 0), (c = 0)), (h = u.grab), (d = w.grip))
  }
  function y(u, w, b) {
    ;(s.copy(h.ragdoll.parts.waist.quaternion).normalize(),
      g === void 0 &&
        (a.copy(xo).applyQuaternion(s),
        (g = Math.hypot(a.x, a.z) > 0.14 ? Math.atan2(a.x, a.z) : u.yaw),
        (m = angleDelta(g, u.yaw))),
      (m += angleDelta(g + m, u.yaw)))
    let x = smoothStep(b / 0.305),
      T = smoothStep((b - 0.225) / 0.335),
      S = smoothStep((b - 0.5) / 0.48),
      z = T * (1 - S),
      P = g + m * smoothStep((b - 0.31) / 0.61),
      V = Ra - 0.645 * T - (Ra - 0.645) * S,
      M = -u.y,
      k = smoothStep(b / 0.16),
      F = smoothStep(b / 0.43),
      A = smoothStep(b / 0.37),
      C = (b - c) * 11
    ;((c = b),
      i.setFromEuler(p.set(V, P, 0)),
      s.slerp(i, x),
      e.align(s.premultiply(i.setFromAxisAngle(xo, -u.yaw))),
      (e.position.y = lerp(e.position.y, M + 0.273 + 0.216 * T + 0.702 * S, x) + 0.21 * x * (1 - x)),
      o.bend(e, -0.29 * z, -h.side * 0.16 * z, 0, F),
      t.bend(e, 0.125 * z, h.side * 0.18 * z, 0.08 * h.side * z, A),
      r.bend(t, -0.49 * (1 - S), 0, 0, A))
    for (let { leg: j, arm: W, sign: I, side: _, toe: L, tip: R } of n.limbs) {
      let G = I * h.side,
        Y = smoothStep((b - 0.41 + 0.07 * G) / 0.33),
        O = on(j.middle.position.y, M + 0.087, k),
        X = on(j.end.position.y, M + 0.125, k),
        Q = on(W.middle.position.y, M + 0.087, k),
        J = on(W.end.position.y, M + 0.14, k),
        Z = 0.135 + 0.81 * z + 0.26 * z * G,
        B = 0.29 + 0.86 * z - 0.12 * z * G
      ;(j.upper.set(I * (0.18 + 0.25 * z), -Math.cos(Z), Math.sin(Z)),
        j.lower.set(I * 0.12, -Math.cos(B), -Math.sin(B)),
        j.guide.set(I * 0.6, -0.19, 1).applyAxisAngle(xo, P - u.yaw),
        j.plant.set(0.205 * I, M + 0.125, 0.155 * G - 0.066).applyAxisAngle(xo, angleDelta(u.yaw, P) * 0.5),
        j.reach(o, O, X, Y, F, smoothStep(b / 0.28)),
        j.end.aim(o, L, j.lower.set(I * 0.16, -0.67, 0.73), F),
        j.top.limit(o, j.middle.pivot, O, C),
        j.middle.limit(j.top, j.end.pivot, X, C),
        j.end.limit(j.middle, L, M + 0.074 - 0.25 * (1 - k), C))
      let K = smoothStep((b - 0.08) / 0.27) * (1 - smoothStep((b - 0.505 + 0.037 * G) / 0.26))
      ;(W.upper.set(I * (0.57 - 0.27 * S), -0.56 - 0.35 * S, 0.14 - 0.28 * S),
        W.lower.set(I * (0.11 - 0.36 * K), -0.14 - 0.59 * S, 0.95 - 0.36 * S),
        W.guide.set(I * 0.85, -0.18, -0.45).applyAxisAngle(xo, P - u.yaw),
        W.plant.set(0.292 * I, M + 0.154, 0.295 + 0.05 * G).applyAxisAngle(xo, g - u.yaw),
        W.reach(t, Q, J, K, A, smoothStep(b / 0.21)),
        W.end.bend(W.middle, -0.31 * K, 0.16 * I, 0, A))
      let oe = C * 1.32
      ;(W.top.limit(t, W.middle.pivot, Q, oe),
        W.middle.limit(W.top, W.end.pivot, J, oe),
        W.end.limit(W.middle, R.fromArray(w.hands[_].tip), M + 0.102 - 0.6 * (1 - k), C))
    }
  }
  function v(u, w, b) {
    if (!h?.ragdoll || u !== l) return
    let { parts: x } = h.ragdoll,
      T = h.phase === 'hold',
      S = h.fatal ? 0 : (h.getUp ?? 0),
      z = T ? h.grip : 1 - smoothStep((S - 0.705) / 0.295)
    if (z !== 0)
      return (
        (S <= 0 || S < c) && (c = 0),
        n.read(u, T && d ? d : x.waist.position, x, !c),
        S > 0 && y(u, b, S),
        n.write(w, b, z)
      )
  }
  return {
    pose: v,
    update: f,
  }
}
var Ht = (n, e, o, t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o)))
function oc(n, e) {
  let [o, t, r, a, s] = n.parts,
    i = r.rest.distanceTo(a.rest),
    p = o.rest.distanceTo(t.rest) + t.rest.distanceTo(r.rest),
    l = new U(),
    h = new U(),
    d = new re(),
    g = Math.sign(o.rest.x),
    m = [o, t, r].map((c, f) => {
      let y = n.parts[f + 1]
      return {
        link: c,
        next: y,
        bind: new U().subVectors(y.rest, c.rest).normalize(),
      }
    })
  return (c) => {
    let f = o.position.y - a.position.y,
      y = c * smoothStep((f - 0.62) / 0.48) * (1 - smoothStep((s.position.y - 0.06) / 0.32))
    if (y <= 0) return
    let u =
      0.15 + 1.04 * smoothStep((1.43 - f) / 0.66) + clamp((o.position.z - a.position.z) * 0.2, -0.25, 0.16)
    ;(l
      .set(-0.055 * g, Math.cos(u), -Math.sin(u))
      .normalize()
      .multiplyScalar(i)
      .add(a.position),
      h.subVectors(o.position, a.position))
    let w = h.length()
    if (w + i > p) {
      h.divideScalar(w)
      let b = (i ** 2 + w ** 2 - p ** 2) / (2 * w)
      l.sub(a.position)
      let x = l.dot(h)
      ;(x < b &&
        (l.addScaledVector(h, -x).setLength(Math.sqrt(Math.max(0, i ** 2 - b ** 2))),
        l.addScaledVector(h, Math.min(i, b))),
        l.add(a.position))
    }
    ;(r.position.lerp(l, y), e(n, y))
    for (let { link: b, next: x, bind: T } of m)
      (h.subVectors(x.position, b.position).normalize(),
        d.setFromUnitVectors(T, h).multiply(b.base),
        b.orientation.slerp(d, y))
  }
}
function Ga(n, e, o) {
  let t = e.filter((i) => !i.front).map((i) => oc(i, o)),
    r = new Ae(0, 0, 0, 'YXZ'),
    a = new re()
  function s(i, p, l, h, d, g) {
    for (let m = 0; m < 6; m++) {
      let c = n[m],
        f = Math.min(m / 3, 1),
        y = m < 4 ? f : m === 4 ? 1.14 : 1.34
      ;((c.position.y += lerp(i, p, f)), (c.position.z += y * d), (c.position.x += y * g))
      let v = l * (m < 4 ? f : 0.46)
      ;(a.setFromEuler(r.set((i - p) * 0.45, h * f, v)), c.orientation.premultiply(a))
    }
    for (let m of e) {
      let [c, f] = m.parts,
        y = m.front ? p + l * c.rest.x : i,
        v = m.front ? d - h * c.rest.x : 0
      ;((c.position.y += y),
        (c.position.z += v),
        m.front &&
          ((c.position.x += g),
          (f.position.y += y * 0.39),
          (f.position.z += v * 0.53),
          (f.position.x += g * 0.56)))
    }
  }
  return (i, p) => {
    if ((!i?.hunt && !i?.profile) || i.phase !== 'fight') return
    let { attack: l, hunt: h, grab: d } = i,
      g = l ?? h?.last,
      m = 1 - (d?.grip ?? 0)
    if (
      g?.hunting &&
      !g.retaliation &&
      !i.boss.recovery?.interrupted &&
      m > 0 &&
      (l || h.sinceStrike < 0.45)
    ) {
      let c = l ? l.elapsed - l.wind : h.sinceStrike + g.active,
        f = g.side
      if (g.kind === 'pounce') {
        let y = Ht(c + g.airTime, -g.lockAt, -0.13, 0.056),
          v = Ht(c + g.airTime, -0.12, 0.047, 0.21),
          u = Ht(c, -0.036, 0.086, 0.26),
          w = Ht(c, 0.078, 0.216, 0.45)
        s(
          -0.153 * y - 0.137 * w,
          -0.11 * y + 0.1 * v - 0.185 * u,
          -f * 0.09 * u,
          0,
          0.128 * v - 0.098 * u,
          f * 0.067 * u,
        )
      } else if (g.kind === 'swipe') {
        let y = Ht(c, -g.wind, -0.2, 0.06),
          v = Ht(c, -0.11, 0.17, 0.427) * (g.damaged ? 1 - 0.45 * smoothStep(c / 0.16) : 1)
        s(
          -0.077 * y,
          -0.122 * y - 0.087 * v,
          f * (0.193 * y - 0.146 * v),
          f * (0.205 * y - 0.299 * v),
          -0.096 * y + 0.13 * v,
          -f * (0.149 * y + 0.07 * v),
        )
      } else if (g.kind === 'rush' || g.kind === 'bite') {
        let y = g.kind === 'rush',
          v = m * Ht(c, -g.wind, y ? -0.083 : -0.21, y ? 0.32 : -0.04),
          u = m * Ht(c, -0.15, 0.013, 0.23)
        s(
          -0.115 * v,
          -0.143 * v,
          -f * (y ? 0.173 : 0.064) * v,
          -f * 0.1 * v,
          -0.145 * v + 0.114 * u,
          f * 0.075 * v,
        )
      }
    }
    for (let c of t) c(m * (1 - p))
  }
}
var nc = new Set(['paws', 'hunt']),
  Da = new Set(['mane', 'orb', 'gate', 'eclipse']),
  nn = (n) => !!n.hunting || nc.has(n.family),
  Ea = (n) => !n.hunting && (n.family === 'tail' || Da.has(n.family)),
  In = (n) => n.family === 'paws' || n.key === 'hunt-swipe' || n.key === 'hunt-bite',
  Oa = (n) => Da.has(n.family) || n.key === 'fault-line'
var sn = new U(0, 1, 0)
function Wn(n, e, o) {
  let t = new U(),
    r = new U(),
    a = new re(),
    s = new re(),
    i = new Ae(0, 0, 0, 'YXZ'),
    p,
    l,
    h,
    d
  function g() {
    p = null
  }
  function m(f, y, v, u) {
    t.set(1, 0, 0).applyQuaternion(f.orientation)
    let w = clamp(angleDelta(Math.atan2(t.x, t.z), y) * v, -u, u)
    return (f.orientation.premultiply(a.setFromAxisAngle(sn, w)), w)
  }
  function c(f, y, v, u = null) {
    let { boss: w, player: b, attack: x } = y
    t.set(1, 0, 0).applyQuaternion(o.orientation)
    let T = Math.atan2(t.x, t.z),
      S = -Math.asin(clamp(t.y, -1, 1))
    ;(p !== w && ((p = w), (l = w.yaw), (h = clamp(T, -0.92, 0.92)), (d = clamp(S, -0.35, 0.48))),
      (h -= angleDelta(l, w.yaw)),
      (l = w.yaw))
    let z = b.x - w.x,
      P = b.z - w.z,
      V = z * Math.cos(w.yaw) - P * Math.sin(w.yaw),
      M = z * Math.sin(w.yaw) + P * Math.cos(w.yaw),
      k = V - o.position.x,
      F = M - o.position.z,
      C =
        M < 0 && Math.abs(V) < -0.32 * M
          ? Math.sign(w.gait.turning || h || V || 1) * 1.21
          : Math.atan2(k, Math.max(0.14, F)),
      j = u === null ? 1.23 - 0.27 * v : 0.91,
      W = clamp(C, -j, j),
      I = w.y + o.position.y + 0.17 - b.y - 1.23,
      _ = Math.hypot(k, F),
      L = Math.atan2(I, u === null ? Math.max(0.72, _ - 0.26) : _ + 0.55),
      R = 1 - Math.exp(-f * 23)
    ;((h += clamp((W - h) * R, -9.7 * f, 9.7 * f)),
      (d += clamp((clamp(L, -0.96, 0.7) - d) * R, -5.4 * f, 5.4 * f)))
    let G = x ? x.elapsed - x.wind : 1,
      X =
        (1 -
          (x && ((nn(x) && x.key !== 'burrow') || x.key === 'sun-dog')
            ? smoothStep((G + 0.215) / 0.152) * (1 - smoothStep((G - 0.097) / 0.26))
            : 0) *
            (x?.kind === 'bite' ? 0.97 : 0.58)) *
        (1 - (y.grab?.grip ?? 0)),
      Q = u ?? X * (x?.flight ? 0.71 : 0.94),
      J = u === null ? m(n, 0.22 * h, Q * 0.68, 0.192) : 0,
      Z = m(e, 0.55 * h, Q * 0.88, 0.43)
    ;(r.copy(e.position),
      e.position
        .sub(n.position)
        .applyAxisAngle(sn, J * 0.76)
        .add(n.position),
      o.position
        .sub(r)
        .applyAxisAngle(sn, Z * (u === null ? 0.67 : 0.17))
        .add(e.position))
    let B = clamp(angleDelta(T, h), -1.63, 1.63) * Q,
      K = clamp(d - S, -1.11, 0.67) * Q * 0.94
    ;(t.set(1, 0, 0).applyAxisAngle(sn, h * 0.55),
      e.orientation.premultiply(a.setFromAxisAngle(t, 0.31 * d * Q)),
      s.setFromEuler(i.set(S, T, 0)).invert(),
      a.setFromEuler(i.set(S + K, T + B, 0)).multiply(s),
      o.orientation.premultiply(a))
  }
  return {
    reset: g,
    update: c,
  }
}
var sc = new Set(['break', 'stagger', 'countered', 'defeat', 'tumble', 'roar', 'lock12', 'lock04']),
  Ya = {
    bite: 0.68,
    pounce: 0.49,
    rush: 0.34,
    swipe: 0.41,
  }
function an(n) {
  return !n?.boss.reaction?.broken || n.attack?.retaliation
    ? !1
    : !(n.hunt?.provoked && n.hunt.mode === 'chase' && !n.boss.recovery)
}
function rn(n) {
  let e = n?.boss
  return (
    n?.phase === 'fight' &&
    (n.hunt || n.integrated) &&
    !an(n) &&
    !e.recovery?.interrupted &&
    !sc.has(e.motion)
  )
}
function qn(n) {
  let { boss: e, attack: o, predator: t, player: r } = n,
    a = smoothStep((e.speed - 1.7) / 6.4),
    s = 1 - smoothStep((distanceBetween(e, r) - 3.5) / 5.7),
    i = o
      ? smoothStep(o.elapsed / (o.retaliation ? 0.095 : 0.18)) *
        (1 - smoothStep((o.elapsed - o.wind - 0.04) / 0.27))
      : 0
  return Math.max(0.18 + 0.2 * s + 0.32 * a + 0.1 * t.effort, i, n.grab?.grip ?? 0)
}
function Xa(n, e, o, t) {
  let r = e.attack,
    a = Ya[r?.kind],
    s = 0.077 + o * (0.21 + 0.045 * t),
    i = Math.max(n.rotation.x, s)
  if (!a) {
    n.rotation.x = i
    return
  }
  let { elapsed: p, wind: l } = r,
    h = l - p,
    d = r.kind === 'bite',
    g = r.retaliation ? 0.077 : 0.093,
    m = d ? smoothStep((g - h) / (g - 0.005)) : smoothStep((0.055 - h) / 0.16),
    c = smoothStep(p / (l * (r.retaliation ? 0.29 : 0.48))),
    f = d ? 0 : 0.09,
    y = 0.077 + lerp((a + (r.retaliation ? 0.12 : 0)) * c, f, m),
    v = smoothStep(p / (r.retaliation ? 0.08 : 0.13)) * (1 - smoothStep((-h - 0.12) / 0.19))
  n.rotation.x = lerp(i, y, v)
}
function ac(n, e) {
  let o = new ot(),
    t = n.attributes.position.clone()
  ;(o.setIndex(n.index), o.setAttribute('position', t), o.computeVertexNormals())
  let r = o.attributes.normal.clone()
  for (let s = 0; s < t.count; s++)
    t.setXYZ(s, t.getX(s) + e.getX(s), t.getY(s) + e.getY(s), t.getZ(s) + e.getZ(s))
  o.computeVertexNormals()
  let a = o.attributes.normal
  for (let s = 0; s < a.array.length; s++) a.array[s] -= r.array[s]
  return a
}
function Un(n, e) {
  return n.getX(e) < 0.0725 && n.getY(e) > 0.673 && n.getY(e) < 0.856
}
function rc(n, e) {
  let o = n.skeleton.bones.indexOf(e),
    { geometry: t } = n,
    { position: r, skinIndex: a, uv: s } = t.attributes,
    i = new uo(new Float32Array(r.count * 3), 3)
  i.name = 'Snarl'
  for (let p = 0; p < r.count; p++) {
    if (a.getX(p) !== o || Un(s, p)) continue
    let l = r.getX(p),
      h = r.getY(p),
      d = r.getZ(p),
      g = smoothStep((l - 86) / 8) * (1 - smoothStep((Math.abs(h) - 8) / 6)),
      c =
        smoothStep((d - 84) / 4) *
        (1 - smoothStep((d - 92) / 8)) *
        g *
        (0.3 + 0.7 * smoothStep(Math.abs(h) / 5))
    i.setXYZ(p, -1.12 * c, h * 0.073 * c, 2.35 * c)
  }
  return (
    (t.morphTargetsRelative = !0),
    (t.morphAttributes.position = [i]),
    (t.morphAttributes.normal = [ac(t, i)]),
    n.updateMorphTargets(),
    n.morphTargetInfluences
  )
}
function Na(n, e) {
  let [, , , o, t, r, a] = n,
    s = rc(e, r.joint),
    i = r.base.clone().invert(),
    p = i.clone().multiply(a.base),
    l = new U(1, 0, 0).applyQuaternion(i),
    h = a.control.rotation.x,
    d = Wn(o, t, r),
    g = Wn(o, t, r),
    m = new Ae(0, 0, 0, 'YXZ'),
    c = new re(),
    f,
    y,
    v = 0,
    u = 0
  function w(P) {
    s[0] = v * (1 - P)
  }
  function b() {
    ;(d.reset(), (f = null), (v = u = 0), w(1))
  }
  function x() {
    ;(b(), g.reset())
  }
  function T(P, V) {
    let { side: M, kind: k, damaged: F, wind: A } = P
    if (V >= 0.38) return
    let C = smoothStep((V + A) / 0.13) * (1 - smoothStep((V + 0.18) / 0.145)),
      j = smoothStep((V + 0.14) / 0.115) * (1 - smoothStep((V - 0.025) / 0.13)),
      W = smoothStep((V + 0.053) / 0.148) * (1 - smoothStep((V - 0.164) / 0.216)),
      I = k === 'bite'
    I && F && f !== P && ((f = P), (y = V))
    let _ = f === P ? smoothStep((V - y - 0.014) / 0.103) * (1 - smoothStep((V - 0.15) / 0.23)) : 0,
      L = M * (I ? 0.185 * C - 0.26 * _ : -0.14 * C + 0.12 * W),
      R = M * (I ? 0.112 * C - 0.24 * _ : -0.046 * C + 0.215 * W),
      G = I ? -0.049 * C + 0.067 * j - 0.127 * _ : -0.061 * W
    ;(c.setFromEuler(m.set(0.48 * G, 0.51 * R, 0.5 * L)),
      t.position.sub(o.position).applyQuaternion(c).add(o.position),
      t.orientation.premultiply(c),
      r.position.sub(o.position).applyQuaternion(c).add(o.position),
      c.setFromEuler(m.set(G, R, L)),
      r.orientation.premultiply(c),
      I &&
        ((r.position.z += 0.075 * j - 0.095 * _),
        (r.position.x -= M * 0.085 * _),
        (t.position.z += 0.038 * j - 0.047 * _)))
  }
  function S(P, V) {
    if (V.phase !== 'fight' || !an(V) || V.grab) return
    let { age: M, duration: k } = V.boss.reaction,
      F = smoothStep((M - 0.27) / 0.21) * smoothStep((k - M - 0.08) / 0.29)
    F > 0 ? g.update(P, V, 0, F * 0.78) : g.reset()
  }
  function z(P, V, M) {
    if (!rn(V)) {
      b()
      return
    }
    g.reset()
    let { attack: k } = V,
      F = qn(V)
    if (
      ((v = lerp(v, F, 1 - Math.exp(-P * (F > v ? 21 : 9)))),
      w(0),
      k && !Ya[k.kind] && !k.running && !k.coursing)
    ) {
      ;((u = 0), d.update(P, V, M))
      return
    }
    let A = clamp(a.control.rotation.x - h, 0, k?.retaliation ? 0.81 : 0.7)
    ;(c.setFromAxisAngle(l, A).multiply(p),
      a.orientation.copy(c),
      (u = lerp(u, M * (0.6 + 0.4 * F), 1 - Math.exp(-P * 17))),
      u > 0.001 &&
        ((o.position.y -= 0.047 * u),
        (o.position.z += 0.03 * u),
        o.orientation.premultiply(c.setFromEuler(m.set(0.03 * u, 0, 0))),
        (t.position.y -= 0.118 * u),
        (t.position.z += 0.08 * u),
        t.orientation.premultiply(c.setFromEuler(m.set(0.059 * u, 0, 0))),
        (r.position.y -= 0.205 * u),
        (r.position.z += 0.119 * u)),
      d.update(P, V, M))
    let C = k ?? V.hunt?.last
    C?.retaliation && T(C, k ? k.elapsed - k.wind : C.active + V.hunt.sinceStrike)
  }
  return {
    reset: x,
    update: z,
    relax: w,
    reacquire: S,
  }
}
function Qa(n, e, o) {
  let { position: t, skinIndex: r, uv: a } = n.geometry.attributes,
    s = n.skeleton.bones.indexOf(e),
    i = [null, null]
  for (let p = 0; p < t.count; p++) {
    if (r.getX(p) !== s || !Un(a, p)) continue
    let l = t.getY(p) < 0 ? 0 : 1
    i[l]
      ? o * (t.getZ(p) - i[l].z) > 0 && i[l].fromBufferAttribute(t, p)
      : (i[l] = new U().fromBufferAttribute(t, p))
  }
  if (!i[0] || !i[1]) throw new Error('Missing canine pair for ' + e.name)
  return i[0].lerp(i[1], 0.5).applyMatrix4(n.bindMatrix).applyMatrix4(n.skeleton.boneInverses[s])
}
function Za({ age: n, release: e, shake: o, side: t, local: r }, a) {
  let s = n - e,
    i = r.y - 1.29
  return (
    (a.heave = smoothStep((s + 0.19) / 0.17) * (1 - smoothStep((s - 0.036) / 0.23))),
    (a.opening = smoothStep((s + 0.009) / 0.055) * (1 - smoothStep((s - 0.102) / 0.17))),
    (a.yaw = clamp(Math.atan2(r.x, r.z - 0.92) * 1.24, -0.95, 0.95)),
    (a.pitch = 0.046 - 0.4 * i - 0.111 * a.heave),
    (a.roll = -0.245 * o - 0.104 * t * a.heave),
    a
  )
}
function Ha(n, e) {
  let [, , o, t, r] = n,
    a = new U(0, 0.374, -0.074),
    s = new U(),
    i = new U(),
    p = {},
    l = new re(),
    h = new Ae(0, 0, 0, 'YXZ'),
    d = new re(),
    g = !1
  function m() {
    ;(g && e.quaternion.copy(d), (g = !1))
  }
  function c(y) {
    let { grip: v, local: u, shake: w } = y,
      { pitch: b, yaw: x, roll: T, opening: S } = Za(y, p)
    ;(d.copy(e.quaternion),
      (g = !0),
      (e.rotation.x += (0.39 + 0.32 * S - e.rotation.x) * v),
      e.updateMatrix(),
      l.setFromEuler(h.set(b, x, T)).multiply(r.base),
      r.facing.slerp(l, v),
      i.copy(a).applyMatrix4(e.matrix).multiply(r.scale).applyQuaternion(r.facing),
      r.target.lerp(i.negate().add(u), v),
      i.lerpVectors(o.target, r.target, 0.54),
      (i.x -= 0.06 * w),
      (i.y += 0.09),
      t.target.lerp(i, v),
      l.setFromEuler(h.set(0.47 * b, 0.69 * x, 0.51 * T)).multiply(t.base),
      t.facing.slerp(l, v),
      t.apply(),
      r.apply())
  }
  function f() {
    s.copy(a).applyMatrix4(e.matrixWorld)
  }
  return {
    restore: m,
    pose: c,
    track: f,
    grip: s,
  }
}
function $a(n, e, o, t) {
  let [r, a, s, i, p, l, h] = n,
    d = Qa(o, l.joint, -1),
    g = Qa(o, h.joint, 1),
    m = l.base.clone().invert(),
    c = h.rest.clone().sub(l.rest).applyQuaternion(m),
    f = m.clone().multiply(h.base),
    y = new U(1, 0, 0).applyQuaternion(m),
    v = new re(),
    u = new Ae(0, 0, 0, 'YXZ'),
    w = new U(),
    b = new U(),
    x = new U(),
    T = new U(),
    S = new U(),
    z = new U(),
    P = new U(),
    V = {}
  function M() {
    ;(P.copy(d).applyMatrix4(l.joint.matrixWorld), P.lerp(b.copy(g).applyMatrix4(h.joint.matrixWorld), 0.5))
  }
  function k(C, j, W, I, _) {
    ;(v.setFromEuler(u.set(W, I, _)).multiply(C.base), C.orientation.slerp(v, j))
  }
  function F(C, j) {
    let { front: W, parts: I } = C,
      _ = W ? i : r,
      [L, R, G] = I
    ;(v.copy(_.base).invert().premultiply(_.orientation),
      b.subVectors(L.rest, _.rest).applyQuaternion(v).add(_.position),
      W && (b.y -= 0.047))
    let Y = L.rest.distanceTo(R.rest) + R.rest.distanceTo(G.rest),
      O = b.distanceTo(G.position),
      X = 0.147,
      Q = Y - X
    if (O > Q) {
      let J = Y - X * Math.exp((Q - O) / X)
      b.lerp(G.position, 1 - J / O)
    }
    ;(L.position.lerp(b, j), t(C, j))
    for (let J = 0; J < 2; J++) {
      let Z = I[J],
        B = I[J + 1]
      ;(w.subVectors(B.rest, Z.rest).normalize(),
        x.subVectors(B.position, Z.position).normalize(),
        v.setFromUnitVectors(w, x).multiply(Z.base),
        Z.orientation.slerp(v, j))
    }
    C.plant()
  }
  function A(C) {
    let { age: j, local: W, grip: I, shake: _ } = C,
      { heave: L, opening: R, pitch: G, yaw: Y, roll: O } = Za(C, V),
      X = I * smoothStep(j / 0.163),
      Q = W.y - 1.29,
      J = 0.757 + 0.024 * Math.sin(26 * j) - 0.035 * Math.abs(_)
    ;(v.setFromAxisAngle(y, J + 0.365 * R).multiply(f),
      h.orientation.slerp(v, I),
      k(l, I, G, Y, O),
      b.copy(g).multiply(h.scale).applyQuaternion(h.orientation).add(c),
      b.lerp(w.copy(d).multiply(l.scale), 0.5).applyQuaternion(l.orientation),
      z.subVectors(W, b),
      l.position.lerp(z, I),
      S.set(0.17 * _, 1.405 + 0.291 * Q + 0.083 * L, 0.79 + 0.074 * L),
      x.subVectors(z, S))
    let Z = x.length()
    ;(S.addScaledVector(x, (Z - clamp(Z, 1.025, 1.204)) / Math.max(0.001, Z)),
      T.set(-0.084 * _, 1.578 + 0.114 * Q + 0.057 * L, -0.89 + 0.063 * L),
      r.position.lerp(T, X),
      k(r, X, -0.017 * Q, -0.082 * _, 0.065 * _),
      b.lerpVectors(T, S, 0.258),
      (b.y -= 0.074),
      a.position.lerp(b, X),
      k(a, X, -0.045 * Q, 0.069 * Y, 0.038 * _),
      b.lerpVectors(T, S, 0.596),
      (b.y -= 0.099),
      s.position.lerp(b, X),
      k(s, X, -0.087 * Q, 0.198 * Y, 0.017 * _),
      i.position.lerp(S, X),
      k(i, X, -0.16 * Q - 0.075 * L, 0.37 * Y, -0.127 * _),
      b.lerpVectors(S, z, 0.58),
      (b.x -= 0.067 * _),
      (b.y += 0.098 + 0.055 * (1 - smoothStep((Z - 1) / 0.19))),
      p.position.lerp(b, I),
      k(p, I, 0.47 * G, 0.69 * Y, 0.51 * O))
    for (let B of e) F(B, X)
  }
  return {
    grip: P,
    track: M,
    pose: A,
  }
}
var ic = new U(0, 0, 1),
  cc = new U(1, 0, 0),
  Lt = (n, e, o, t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o))),
  lc = [
    {
      y: 1.6,
      z: -0.97,
      pitch: 0.19,
      roll: 0.076,
      yaw: -0.058,
    },
    {
      y: 1.45,
      z: -0.58,
      pitch: 0.29,
      roll: 0.1,
      yaw: -0.04,
    },
    {
      y: 1.19,
      z: -0.09,
      pitch: 0.36,
      roll: 0.23,
      yaw: -0.09,
    },
    {
      y: 0.88,
      z: 0.63,
      pitch: 0.19,
      roll: 0.46,
      yaw: -0.15,
    },
    {
      y: 0.99,
      z: 1.34,
      pitch: 0.24,
      roll: 0.32,
      yaw: -0.21,
    },
    {
      y: 1.176,
      z: 1.81,
      pitch: 0.31,
      roll: 0.18,
      yaw: -0.31,
    },
  ]
function Ja(n, e, o, t) {
  let [r, , , a, , , s] = n,
    i = new U(),
    p = new U(),
    l = new U(),
    h = new re(),
    d = new re(),
    g = new Ae(0, 0, 0, 'YXZ')
  function m(f, y, v, u, w, b) {
    let [x, T, S, z, P] = f.parts,
      V = smoothStep(Math.max(b, u, w * 0.5) / 0.62),
      M = S.rest.distanceTo(z.rest),
      k = P.rest.distanceTo(z.rest)
    ;(l.copy(P.position),
      P.position.lerp(i.set(y * 0.475, 0.021, -0.89 - v * 0.1), u),
      (P.position.y += w * 0.088),
      l.subVectors(P.position, l),
      p.set(-y * 0.05, 0.75 + 0.17 * w, -0.66 + 0.24 * w).normalize(),
      i.copy(P.position).addScaledVector(p, k),
      z.position.add(l).lerp(i, V),
      p.set(-y * 0.065, 1, -0.085 - 0.22 * w - 0.225 * u).normalize(),
      i.copy(z.position).addScaledVector(p, M),
      S.position.add(l).lerp(i, V),
      i.copy(T.position),
      T.position.set(y * 0.09, 0, 0.75).add(x.position),
      o(f, 1),
      T.position.lerp(i, 1 - V))
  }
  function c(f, y, v, u, w, b, x) {
    let { broken: T, front: S, age: z } = y,
      { parts: P, plant: V } = f,
      M = f.front,
      k = Math.sign(P[0].rest.x),
      F = k !== v,
      A = T ? v : -v,
      C = k === (M ? A : -A),
      j = M ? 0.04 : 0.105,
      W = M ? 0.18 : T ? 0.26 : 0.2,
      I = clamp((z - j) / (W - j)),
      _ = M ? (F ? 0.22 : 0.56) : F ? 0.2 : 0.4,
      L = M && x?.kind === 'swipe',
      R = L && k === -x.side,
      G = (w - _) / 0.38,
      Y = R && !F ? ra(x, x.elapsed) : 0,
      O = clamp(Math.max(G, Y)),
      X = smoothStep((z - W) / (T ? 0.11 : 0.05)),
      J = (C ? smoothStep(I) : M && T ? X : 0) * (1 - smoothStep(O)),
      Z = C ? Math.sin(Math.PI * I) ** 2 : 0,
      B = C ? 1 : M && T ? 0.76 : 0,
      K = L && !F ? 0 : Math.sin(Math.PI * O) ** 2 * B,
      oe = (Z + K) * u,
      ne = J * (T ? 1 : u * 0.74),
      D = Math.max(b, ne)
    if (D <= 0) return
    let N = M ? a : r
    if (
      (d.copy(N.base).invert().premultiply(N.orientation),
      i.subVectors(P[0].rest, N.rest).applyQuaternion(d).add(N.position),
      M && (i.y -= 0.1),
      P[0].position.lerp(i, D),
      M)
    ) {
      let H = k * (0.57 + (F ? 0.12 : 0.04) + X * 0.09),
        ee = (T && !F ? 1.81 : 1.4) - 0.16 * S + X * 0.13
      ;(P[1].position.lerp(i.set(H, F ? 0.24 : 0.66, ee - 0.86), b),
        P[2].position.lerp(i.set(H, F && T ? 0.23 : 0.28, ee), ne),
        P[3].position.lerp(i.set(H + k * 0.01, 0.16, ee + 0.19), ne))
      let ce = 4 * b * (1 - b)
      ;((P[2].position.y += oe * 0.21 + ce * 0.11),
        (P[3].position.y += oe * 0.18),
        o(f, D),
        F && (P[1].position.y = Math.max(0.29, P[1].position.y)))
    } else m(f, k, S, ne, oe, b)
    for (let H = 0; H < P.length - 1; H++) {
      let ee = P[H],
        ce = P[H + 1]
      ;(p.subVectors(ce.rest, ee.rest).normalize(),
        l.subVectors(ce.position, ee.position).normalize(),
        h.setFromUnitVectors(p, l).multiply(ee.base),
        ee.orientation.slerp(h, 1 - (1 - D) ** 2))
    }
    let se = P.at(-1)
    se.orientation.slerp(se.base, D).premultiply(h.setFromAxisAngle(cc, 0.33 * oe))
    let $ = C ? smoothStep((z - W + 0.065) / 0.065) : 1
    V(M ? 0 : $ * (1 - K) * smoothStep(b / 0.77))
  }
  return function (y, v) {
    if (!y || y.age <= 0 || y.age >= y.duration) return
    let { side: u, front: w, power: b, serial: x, age: T, duration: S, broken: z } = y,
      P = Math.abs(u) < 0.18 ? (x % 2 ? 1 : -1) : Math.sign(u),
      V = 0.44 + 0.56 * clamp((b - 0.38) / 0.62),
      M = z ? 1 : (y.support ?? 1),
      k = z ? 0.84 + 0.11 * V : (0.27 + 0.3 * M) * V,
      F = z ? 0.29 : 0.18,
      A = Math.min(S * 0.54, z ? 0.57 : 0.28),
      C = 1 - clamp((S - T) / A),
      j = v ? smoothStep(v.elapsed / Math.min(0.14, v.wind * 0.33)) : 0,
      W = Lt(C, 0.24, 0.63, 1) * V * (1 - j),
      I = Lt(C, 0.02, 0.39, 0.91) * V * (1 - j),
      _ = smoothStep((T - F + 0.07) / 0.14) * (1 - smoothStep(C / 0.64)),
      L = Math.sin(19 * T + x) * 0.012 * _,
      R = z ? Lt(C, 0, 0.18, 0.44) * (1 - j) : 0,
      G = P * (0.6 + Math.abs(u) * 0.4 + 0.28 * Math.max(0, -w)),
      Y = z ? P * V * (0.08 * Lt(T, 0.05, 0.16, 0.31) + 0.091 * Lt(C, 0.17, 0.37, 0.65)) : 0,
      O,
      X
    for (let [Z, B] of lc.entries()) {
      let K = n[Z],
        oe = Z / 5,
        ne = F + (z ? 0.08 : 0.034) * Math.max(0, 1 - Z / 3),
        D = clamp((T - 0.054) / (ne - 0.054)),
        N = lerp(smoothStep(D), D ** 2, 0.68),
        se = smoothStep((C - 0.06) / (0.69 - oe * 0.21)),
        $ = k * N * (1 - se)
      ;(K === a && (O = $), K === r && (X = $))
      let H = Lt(T, 0, 0.074 + 0.035 * (1 - oe), ne) * V,
        ee = Lt(T, ne, ne + 0.052, ne + 0.15) * V,
        ce = 0.23 + 0.77 * oe,
        ie = G * (0.07 + oe * 0.36),
        pe = Math.sin(5.4 * T - 1.6 * oe) * (z ? 0.041 : 0.02) * _,
        ke = (1 - oe) ** 3,
        Le = Math.max(0, -w) * ke,
        $e = B.y - Le * 0.05 + ce * L + (ce + 0.66 * ke) * pe
      i.set(-ie, $e, B.z - w * (0.13 + 0.08 * oe) - Le * 0.107)
      let _e = z ? $ * (1 - 0.18 * oe ** 4) : $,
        we = lerp(K.position.y, $e, $)
      ;(K.position.lerp(i, _e),
        (K.position.y = we),
        (K.position.x += u * (0.17 * W - 0.26 * H) * ce + Y * ke),
        (K.position.y += ce * (0.104 * W + 0.074 * ee - 0.075 * H - 0.079 * R)),
        (K.position.z += (w * -0.26 * H + 0.18 * W) * ce),
        g.set(B.pitch, B.yaw * G, B.roll * P),
        h.setFromEuler(g).multiply(K.base),
        K.orientation.slerp(h, _e),
        g.set(
          -ce * (0.18 * H + 0.19 * I - 0.105 * W),
          G * ce * (0.38 * I - 0.35 * H),
          P * ce * (0.22 * H - 0.18 * W + 0.092 * R),
        ),
        K.orientation.premultiply(h.setFromEuler(g)))
    }
    let Q = Lt(T, 0.025, 0.142, F + 0.14) * 0.3 + 0.15 * _ + 0.72 * Lt(C, 0, 0.47, 0.91)
    s.orientation.slerp(t, O * (1 - j))
    let J = clamp(1.1 - s.orientation.angleTo(t), 0, Q * V * (1 - j))
    if ((s.orientation.premultiply(h.setFromAxisAngle(ic, J)), M > 0.001))
      for (let Z of e) c(Z, y, P, V * M, C, (Z.front ? O : X) * M, v)
  }
}
var pc = [
    {
      lag: 0.2,
      crouch: [-0.02, 1.45, -0.89, 0.2, 0.13],
      rest: [-0.43, 0.57, -0.89, 1.53, -0.03],
    },
    {
      lag: 0.16,
      crouch: [-0.04, 1.33, -0.49, 0.25, 0.22],
      rest: [-0.5, 0.51, -0.48, 1.49, -0.04],
    },
    {
      lag: 0.1,
      crouch: [-0.09, 1.21, 0.03, 0.32, 0.24],
      rest: [-0.6, 0.61, 0.05, 1.46, -0.12],
    },
    {
      lag: 0.04,
      crouch: [-0.15, 1.1, 0.68, 0.43, 0.19],
      rest: [-0.69, 0.75, 0.7, 1.44, -0.05],
    },
    {
      lag: 0,
      crouch: [-0.17, 1.22, 1.36, 0.48, 0.22],
      rest: [-0.77, 0.71, 1.39, 1.53, 0.09],
    },
    {
      lag: 0.06,
      crouch: [-0.18, 1.34, 1.82, 0.54, 0.37],
      rest: [-0.71, 0.64, 1.88, 1.54, 0.26],
    },
  ],
  fc = {
    folded: [
      [0.44, 0.63, 0.77],
      [0.43, 0.26, 1.54],
      [0.42, 0.16, 1.72],
    ],
    lower: [
      [-0.18, 0.22, 0.97],
      [0.33, 0.21, 1.68],
      [0.4, 0.2, 1.88],
    ],
    upper: [
      [-0.26, 0.76, 1.35],
      [0.08, 0.26, 1.99],
      [0.13, 0.21, 2.19],
    ],
  },
  dc = {
    folded: [
      [0.4, 0.91, -0.66],
      [0.42, 0.55, -1.26],
      [0.43, 0.26, -1.36],
      [0.43, 0.08, -1.15],
    ],
    lower: [
      [0.07, 0.24, -0.7],
      [0.47, 0.16, -1.27],
      [0.84, 0.16, -1.2],
      [0.95, 0.18, -0.93],
    ],
    upper: [
      [-0.04, 0.64, -0.59],
      [0.37, 0.22, -0.99],
      [0.68, 0.16, -0.76],
      [0.76, 0.18, -0.47],
    ],
  },
  uc = new U(1, 0, 0),
  Ka = new U(0, 0, 1),
  wo = (n, e, o) => smoothStep(n / e) * (1 - smoothStep((n - e) / (o - e)))
function er(n, e) {
  let [o, , , t, , r, a] = n,
    s = [...n, ...e.flatMap((_) => _.parts)],
    i = new Map(
      s.map((_) => [
        _,
        {
          point: new U(),
          facing: new re(),
        },
      ]),
    ),
    p = new re(),
    l = new re(),
    h = new Ae(0, 0, 0, 'YXZ'),
    d = new U(),
    g = new U(),
    m = new U(),
    c = new U(),
    f = r.base.clone().invert().multiply(a.base),
    y = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    v,
    u,
    w,
    b,
    x,
    T
  function S(_, L, R) {
    if (!_ || _.age >= 0.46) return
    if (v !== _) {
      v = _
      let we = R?.events?.findLast(
        ({ actor: ve, impact: Se }) => Se && ve && (ve === R.hero || isPrimaryEcho(ve)),
      )
      if (
        ((u = we?.impact),
        (x = we?.weapon === 'gunner'),
        (T = x && we.kind !== 'heavy' && u.weight < 0.58),
        we && isPrimaryEcho(we.actor))
      ) {
        let ve = yawTowards(R.boss, we.actor) - R.boss.yaw
        ;((w = Math.cos(ve)), (b = Math.sin(ve)))
      } else ((w = _.front), (b = _.side))
    }
    let { strength: G, age: Y, serial: O, damage: X = 0 } = _,
      Q = smoothStep((X - 48) / 92),
      J = u?.overhead ? 1 : _.overhead ? Q : 0,
      Z = L && L.serial === O ? smoothStep(L.age / 0.062) : 0,
      B = L?.broken ? smoothStep((L.age - 0.08) / 0.14) : 0,
      K = u ? (0.25 + 0.9 * u.weight) * (u.armored ? 0.55 : 1) : G,
      oe = K * (1 - lerp(0.61 * Z, 0.38 * B, J)) * (y ? 0.63 : 1),
      ne = u && !y ? 0.015 + 0.013 * K : 0,
      D = T ? Y * 2.8 : Y,
      N = D + ne * (1 - clamp(D / 0.067)),
      se = (we, ve) => {
        let Se = (N - we) / (1 + 0.22 * Q)
        return oe * (1 + ve * Q) * (wo(Se, 0.056, 0.205) - 0.21 * wo(Se, 0.217, 0.335))
      },
      $ = se(0.038, 0.42),
      H = se(0.012, 0.64),
      ee = se(0, 0.98),
      ce = u ? u.side * (0.32 + 0.16 * u.weight) : (O % 2 ? 1 : -1) * (0.18 + 0.12 * Q),
      ie = 1 - 0.8 * J,
      pe = (b + ce * (1 - Math.abs(b))) * ie,
      ke = u ? ce * (1 - Math.abs(b)) * ie : 0,
      Le = Q * (0.58 + 0.42 * w) * (1 - J),
      $e = 0.079 + (x ? 0.105 : 0.025) * J
    function _e(we, ve, Se, Je, Oe = 0) {
      ;((we.position.x -= ve * (b * 0.22 * ie + ke * 0.126)),
        (we.position.y += ve * (Oe - $e)),
        (we.position.z -= ve * w * 0.19 * ie),
        h.set(-ve * Se * (0.51 + w * 0.49), -ve * Je * pe, ve * 0.14 * pe),
        we.orientation.premultiply(p.setFromEuler(h)))
    }
    if (
      (_e(o, $ * 0.15, 0.04, 0.04),
      _e(n[1], $ * 0.31, 0.07, 0.05),
      _e(n[2], H * 0.42, 0.07, 0.06),
      _e(t, H * 0.67, 0.12, 0.09),
      _e(n[4], H * 0.85, 0.15 - 0.17 * J, 0.14, 0.11 * Le),
      _e(r, ee, 0.23 - 0.32 * J, 0.27, 0.18 * Le),
      u && !R.state?.grab && R.state?.attack?.kind !== 'bite')
    ) {
      let we = oe * wo(N - 0.021, 0.076, 0.231) * (0.09 + 0.21 * Q),
        ve = Math.max(0, 1.04 - a.orientation.angleTo(f))
      a.orientation.premultiply(p.setFromAxisAngle(Ka, Math.min(ve, we)))
    }
    for (let we of e) {
      let ve = we.front ? H * (0.57 + 0.19 * pe * Math.sign(we.parts[0].rest.x)) : $ * 0.12
      ;(_e(we.parts[0], ve, 0.08, 0.07), _e(we.parts[1], ve * 0.35, 0.05, 0.03))
    }
  }
  let z, P, V, M, k
  function F(_, L, R) {
    for (let [G, Y] of i) (Y.point.copy(G.position), Y.facing.copy(G.orientation))
    ;(i.get(a).facing.premultiply(p.copy(r.orientation).invert()),
      g.set(0, 1, 0).applyQuaternion(p.copy(t.base).invert().premultiply(t.orientation)),
      (P = Math.abs(g.x) > 0.84 && t.position.y < 1.12),
      (z = P ? -Math.sign(g.x) || 1 : Math.sign(_?.side) || 1),
      (V = Math.max(0, L)),
      (M = P ? 0 : clamp(R / 14) * 0.68),
      (k = 0))
  }
  function A(_, L, R) {
    for (let [G, Y] of pc.entries()) {
      let [O, X, Q, J, Z] = Y.crouch,
        [B, K, oe, ne, D] = Y.rest,
        N = n[G],
        se = i.get(N),
        $ = _ - Y.lag,
        H = P ? 0 : smoothStep(Math.min(_ / 0.23, ($ + 0.15) / 0.55)),
        ee = clamp(($ - 0.27) / 0.5),
        ce = P ? smoothStep(_ / 0.52) : smoothStep(ee),
        ie = P ? 0 : wo($ - 0.77, 0.087, 0.27),
        pe = P ? 0 : wo($ - 0.77, 0.059, 0.205),
        ke = N === r ? 0.074 : 0.035
      ;(m.set(O * z, X, Q), c.set(B * z, K + ie * ke, oe), N.position.copy(se.point).lerp(m, H))
      let Le = P ? ce : lerp(ce, ee * ee, 0.81),
        $e = lerp(N.position.y, c.y, Le)
      ;(N.position.lerp(c, ce),
        (N.position.y = $e + L + pe * (N === r ? 0.066 : 0.048)),
        (N.position.x -= z * pe * 0.047),
        (N.position.z += R),
        p.setFromEuler(h.set(Z, -z * 0.07, J * z)).multiply(N.base),
        l
          .setFromEuler(h.set(D - ie * ke, z * (N === r ? 0.18 : -0.06), z * (ne + ie * 0.038)))
          .multiply(N.base),
        N.orientation.copy(se.facing).slerp(p, H).slerp(l, ce))
    }
    ;(a.orientation.copy(i.get(a).facing).slerp(f, smoothStep(_ / 0.59)),
      a.orientation.multiply(p.setFromAxisAngle(uc, 0.04 * wo(_ - 0.73, 0.12, 0.36))))
  }
  function C({ parts: _, front: L }, R) {
    let [G, Y, O] = _,
      X = G.rest.distanceTo(Y.rest),
      Q = Y.rest.distanceTo(O.rest)
    g.subVectors(O.position, G.position)
    let J = Math.max(0.001, g.length())
    g.divideScalar(J)
    let Z = clamp((X * X - Q * Q + J * J) / (2 * J), -X, X),
      B = Math.sqrt(Math.max(0, X * X - Z * Z))
    ;(d.subVectors(Y.position, G.position),
      (d.z += L ? -0.22 : 0.25),
      d.addScaledVector(g, -d.dot(g)).normalize(),
      c.copy(G.position).addScaledVector(g, Z).addScaledVector(d, B),
      (c.y = Math.max(0.23, c.y)),
      Y.position.lerp(c, R))
  }
  function j(_, L, R, G) {
    let { front: Y, parts: O, plant: X } = _,
      Q = Y ? t : o,
      J = Math.sign(O[0].rest.x),
      Z = J === z,
      B = Y ? fc : dc,
      K = Z ? B.upper : B.lower,
      oe = L - (Y ? 0 : 0.135) - (Z ? 0.066 : 0),
      ne = P ? 0 : smoothStep(Math.min(L / 0.21, (oe + 0.05) / 0.47)),
      D = P ? smoothStep(L / 0.51) : smoothStep((oe - 0.28) / 0.61),
      N = 1 - (1 - ne) * (1 - D)
    ;(l.copy(Q.base).invert().premultiply(Q.orientation),
      c.subVectors(O[0].rest, Q.rest).applyQuaternion(l).add(Q.position),
      O[0].position.copy(i.get(O[0]).point).lerp(c, N),
      (O[0].position.y += (1 - N) * R),
      (O[0].position.z += (1 - N) * G))
    for (let se = 1; se < O.length; se++) {
      let $ = O[se],
        H = i.get($)
      ;(m.fromArray(B.folded[se - 1]),
        (m.x *= J),
        c.fromArray(K[se - 1]),
        (c.x *= z),
        $.position.copy(H.point).lerp(m, ne).lerp(c, D),
        ($.position.y += R),
        ($.position.z += G))
    }
    ;(C(_, N), l.setFromAxisAngle(Ka, z * lerp(0.2, 1.51, D)))
    for (let se = 0; se < O.length; se++) {
      let $ = O[se],
        H = O[se + 1]
      ;(H &&
        (d.subVectors(H.rest, $.rest).normalize().applyQuaternion(l),
        g.subVectors(H.position, $.position).normalize(),
        p.setFromUnitVectors(d, g).multiply(l)),
        $.orientation
          .copy(p)
          .multiply($.base)
          .slerp(i.get($).facing, 1 - N))
    }
    X()
  }
  function W(_, L) {
    k = Math.max(k, _)
    let R = ca(V),
      G = R > 0 ? V * (1 - clamp(k / R) ** 2) : 0,
      Y = k - R,
      O = M * (1 - (1 - clamp(k / 0.77)) ** 2)
    A(Y, G, O)
    for (let X of e) j(X, Y, G, O)
    return (
      !P &&
        L &&
        k < 0.38 &&
        S({
          ...L,
          strength: L.strength * 0.8,
          damage: 0,
          age: k,
        }),
      {
        side: z,
        time: Y,
      }
    )
  }
  let I = Ja(n, e, C, f)
  return {
    recoil: S,
    stagger: I,
    capture: F,
    collapse: W,
    foldJoint: C,
  }
}
function tr(n, e) {
  let o = e.skeleton.bones.filter((k) => /^bone(?:0[1-9]|1[0-57-9]|2[0-7]|32)_/.test(k.name)),
    t = o.filter((k) => /^bone0[14]_/.test(k.name)),
    r = e.skeleton.bones.find((k) => k.name.startsWith('bip01_neck_')),
    a = e.skeleton.bones.find((k) => k.name.startsWith('bip01_head_')),
    s = e.skeleton.bones.filter((k) => k.name.startsWith('bip01_tail')),
    i = [3, 7, 11, 15].map((k) => n.getObjectByName('Tail_' + String(k).padStart(2, '0'))),
    p = n.getObjectByName('Tail_17'),
    l = new je(),
    h = new re(),
    d = new U(),
    g = new U(),
    m = new U(),
    c = new U(),
    f = new U(),
    y = new U(),
    v = new U(1, 0, 0),
    u = 0,
    w = s.map(() => new U()),
    b = i.map(() => new U()),
    x = [
      [-0.6, -0.5, -0.62],
      [-0.09, -0.59, -0.78],
      [0.51, -0.31, -0.8],
      [0.93, -0.08, -0.36],
    ],
    T = n
      .getObjectsByProperty('isBone', !0)
      .filter((k) => k.name.startsWith('Lock_'))
      .map((k) => ({
        lock: k,
        position: k.position.clone(),
        rotation: k.quaternion.clone(),
        scale: k.scale.clone(),
      }))
  function S() {
    for (let k = 0; k < b.length; k++)
      (d.setFromMatrixPosition(s[k].matrixWorld),
        b[k]
          .setFromMatrixPosition(s[k + 1].matrixWorld)
          .sub(d)
          .normalize())
  }
  function z() {
    for (let k of o) k.matrixWorldAutoUpdate = !0
    for (let k of s) k.matrixWorldAutoUpdate = !0
    p.matrixWorldAutoUpdate = !0
    for (let { lock: k } of T) k.matrixWorldAutoUpdate = !0
  }
  function P(k) {
    let F = k.attack && !k.hunt,
      A = k.spent.length - (F ? 1 : 0)
    if (A <= 0) return
    let C = 1 - (0.32 * A) / (k.spent.length + k.remaining.length)
    ;(d.setFromMatrixPosition(r.matrixWorld).lerp(g.setFromMatrixPosition(a.matrixWorld), 0.5),
      l.makeScale(C, C, C).setPosition(d.multiplyScalar(1 - C)))
    for (let j of o) ((j.matrixWorldAutoUpdate = !1), j.matrixWorld.premultiply(l))
  }
  function V({ time: k }) {
    v.set(1, 0, 0).applyQuaternion(n.quaternion)
    let F = smoothStep(k / 0.41)
    for (let { lock: A, position: C, rotation: j, scale: W } of T) {
      if (A.scale.x < 0.01) continue
      ;(f.copy(A.position).lerp(C, F),
        h.copy(A.quaternion).slerp(j, F),
        y.copy(A.scale).lerp(W, F),
        A.matrixWorld.compose(f, h, y).premultiply(A.parent.matrixWorld),
        d.setFromMatrixPosition(A.matrixWorld))
      let I = smoothStep((0.6 - d.y) / 0.38),
        _ = smoothStep((k - 0.36) / 0.38) * I,
        L = smoothStep((k - 0.56) / 0.65) * (1 - I),
        R =
          0.046 *
          Math.sin(19 * (k - 0.74)) *
          smoothStep((k - 0.46) / 0.28) *
          (1 - smoothStep((k - 0.76) / 0.49))
      ;(y.set(1, 1 - 0.31 * _, 1),
        h.setFromAxisAngle(v, R - 0.19 * L),
        l.compose(f.set(0, 0, 0), h, y),
        (d.y += _ * 0.144),
        (A.matrixWorldAutoUpdate = !1),
        A.matrixWorld.premultiply(l).setPosition(d),
        A.updateMatrixWorld(!0))
    }
  }
  function M(k, F, A) {
    let C = k?.boss.gait
    ;(A || (u = clamp((C?.forward ?? 0) * 0.057, 0, 0.7) * (1 - F)),
      v.set(1, 0, 0).applyQuaternion(n.quaternion))
    for (let _ of t) {
      d.setFromMatrixPosition(_.matrixWorld)
      let L = _.name.startsWith('bone01'),
        R = clamp((d.y - n.position.y - 0.12) / (L ? 1.86 : 1.38), 0.31, L ? 0.49 : 0.64)
      ;(y.set(0.87, R, 0.87),
        h.setFromAxisAngle(v, 0.14 + u * (A ? 1 - smoothStep(A.time / 0.43) : 1)),
        l.compose(f.set(0, 0, 0), h, y),
        (_.matrixWorldAutoUpdate = !1),
        _.matrixWorld.premultiply(l).setPosition(d),
        _.updateMatrixWorld(!0))
    }
    ;(k?.profile && P(k), A && V(A))
    for (let _ = 0; _ < s.length; _++) w[_].setFromMatrixPosition(s[_].matrixWorld)
    d.copy(w[0])
    let j = k?.phase === 'entry' && k.path < 4 && n.position.z > k.arena.upperSpan.end,
      W = Math.min(n.position.y, j ? k.arena.upperSpan.y : 0) + 0.16
    for (let _ = 0; _ < i.length; _++) {
      let L = s[_]
      m.subVectors(w[_ + 1], w[_])
      let R = m.length()
      if ((m.normalize(), A)) {
        let O = smoothStep((A.time - 0.16 - 0.085 * _) / 0.82)
        ;(f.fromArray(x[_]),
          (f.x *= A.side),
          f.applyQuaternion(n.quaternion),
          c.copy(b[_]).lerp(f, O).normalize())
      } else (c.setFromMatrixPosition(i[_].matrixWorld).sub(d).normalize(), c.lerp(m, F).normalize())
      let G = A && _ < 3 ? 0.079 : W,
        Y = clamp((G - d.y) / R, -1, 1)
      if (c.y < Y) {
        let O = Math.sqrt(1 - Y * Y) / Math.max(1e-4, Math.hypot(c.x, c.z))
        c.set(c.x * O, Y, c.z * O)
      }
      ;(g.copy(d).addScaledVector(c, R),
        h.setFromUnitVectors(m, c),
        (L.matrixWorldAutoUpdate = !1),
        L.matrixWorld.premultiply(l.makeRotationFromQuaternion(h)).setPosition(d),
        d.copy(g))
    }
    let I = s.at(-1)
    ;((I.matrixWorldAutoUpdate = !1),
      I.matrixWorld.setPosition(d),
      (p.matrixWorldAutoUpdate = !1),
      p.matrixWorld.setPosition(d))
  }
  return {
    update: M,
    restore: z,
    capture: S,
  }
}
function hc(n, e) {
  let o = new ot(),
    t = [...new Set(e)],
    r = new Map(t.map((a, s) => [a, s]))
  o.setIndex(e.map((a) => r.get(a)))
  for (let [a, s] of Object.entries(n.attributes)) {
    let { array: i, itemSize: p, normalized: l } = s,
      h = new i.constructor(t.length * p)
    for (let d = 0; d < t.length; d++) {
      let g = t[d] * p
      h.set(i.subarray(g, g + p), d * p)
    }
    o.setAttribute(a, new uo(h, p, l))
  }
  return o
}
function Ln(n, e, o = -1 / 0) {
  let t = n.geometry,
    r = t.index.array,
    a = t.attributes.skinIndex,
    s = n.skeleton.bones,
    i = []
  for (let p = 0; p < r.length; p += 3)
    t.attributes.position.getY(r[p]) > o && e.test(s[a.getX(r[p])].name) && i.push(r[p], r[p + 1], r[p + 2])
  return i
}
function or(n) {
  let { position: e } = n.geometry.attributes,
    o = new U()
  for (let t = 0; t < e.count; t++) {
    o.fromBufferAttribute(e, t)
    let r = smoothStep((Math.abs(o.x) - 0.13) / 0.145),
      a = smoothStep((o.z - 2.3) / 0.245),
      s = smoothStep((o.y - 2.29) / 0.25)
    ;((o.x *= 1.12 + 0.12 * r), (o.y += 0.105 + 0.028 * a + 0.027 * s))
    let i = (1 - smoothStep(Math.abs(o.x) / 0.12)) * Math.sin(Math.PI * a)
    ;((o.z += 0.16 + 0.045 * i - 0.035 * a - 0.085 * r - 0.028 * s), e.setXYZ(t, o.x, o.y, o.z))
  }
  n.geometry.computeVertexNormals()
}
function nr(n) {
  for (let e of n.getObjectsByProperty('isSkinnedMesh', !0)) {
    let o = e.material.name
    if (o === 'Sable') {
      let t = e.clone()
      ;((e.visible = !1),
        (t.geometry = hc(e.geometry, Ln(e, /^(Upper_lid|Lower_lid)_/))),
        or(t),
        (t.material = e.material.clone()),
        (t.material.name = 'Lids'),
        e.parent.add(t))
    } else
      o === 'Gold'
        ? (e.geometry.setIndex(Ln(e, /^Head$/)), e.geometry.translate(0, 0.173, 0.106))
        : (o === 'Porcelain' || o === 'Inlay' || o === 'Eye') &&
          (o !== 'Eye' && e.geometry.setIndex(Ln(e, /^Head$/, 1.9)), or(e))
  }
}
function sr(n) {
  ;((n.frustumCulled = !1), (n.castShadow = n.receiveShadow = !0))
  let e = n.material
  ;((e.transparent = !1),
    (e.depthWrite = !0),
    (e.alphaTest = 0.36),
    (e.roughness = 0.64),
    e.normalScale.setScalar(0.72),
    (e.onBeforeCompile = (o) => {
      let t = `varying float enamelMask;
`
      ;((o.vertexShader =
        t +
        o.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      bool dentalIsland = uv.x < .0725 && uv.y > .673 && uv.y < .856;
      enamelMask = dentalIsland && position.x > 89.7 && position.x < 96.7 && position.z < 96. ? 1. : 0.;
    `,
        )),
        (o.fragmentShader =
          t +
          o.fragmentShader
            .replace(
              '#include <map_fragment>',
              `
      #include <map_fragment>
      vec3 albedo = diffuseColor.rgb;
      float fur = dot(albedo,vec3(.54,.36,.1));
      float dark = pow(max(fur,0.),.86);
      float fangs = enamelMask;
      float enamel = max(fangs, smoothstep(.46,.83,fur) * (1.-smoothstep(.04,.19,albedo.r-albedo.b)));
      vec3 soot = vec3(.006,.006,.009) + dark * vec3(.115,.118,.146);
      vec3 inside = vec3(.14,.022,.032) * (albedo.r + .22);
      float mouth = smoothstep(.37,.6,(albedo.r-albedo.g)/(albedo.r+.06)) * smoothstep(.49,.81,(albedo.b+.01)/(albedo.g+.025));
      diffuseColor.rgb = mix(mix(soot, inside, mouth), albedo * (1. + 1.55 * fangs), enamel);
    `,
            )
            .replace(
              '#include <opaque_fragment>',
              `
      float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
      vec3 sheen = mix(vec3(.034,.049,.09),vec3(.20,.104,.037),smoothstep(-.56,.84,normal.y-normal.x*.63));
      outgoingLight += sheen * edge * (.55 + dark);
      #include <opaque_fragment>
    `,
            )))
    }))
}
var Ie = () => new U(),
  Rn = () => new re(),
  gc = 2,
  mc = 10.5 / 30
function ar(n, e) {
  for (let [o, t] of n.parts.entries()) {
    let r = e.parts[o]
    ;((t.opposite = r),
      (r.opposite = t),
      (t.inverseRest = t.base.clone().invert()),
      (r.inverseRest = r.base.clone().invert()))
  }
}
function yc(n, e, o, t) {
  let r = e.matrixWorld.clone(),
    a = n.matrixWorld.clone()
  o && r.setPosition(Ie().setFromMatrixPosition(a).add(o))
  let s = a.invert().multiply(r)
  return {
    control: n,
    joint: e,
    local: s,
    socket: t ? s.clone().invert() : null,
    position: Ie(),
    orientation: Rn(),
    scale: Ie(),
    native: Ie(),
    facing: Rn(),
    rest: Ie().setFromMatrixPosition(e.matrixWorld),
    base: Rn().setFromRotationMatrix(new je().extractRotation(e.matrixWorld)),
  }
}
function xc(n, e) {
  let { position: o, skinIndex: t, skinWeight: r } = n.geometry.attributes,
    a = n.skeleton,
    s = e.slice(-3).map((p) => {
      let l = a.bones.indexOf(p.joint)
      return {
        j: p,
        index: l,
        bind: a.boneInverses[l],
        height: new je(),
      }
    }),
    i = []
  for (let p = 0; p < o.count; p++) {
    let l = t.getX(p)
    if (l !== s[1].index && l !== s[2].index) continue
    let h = []
    for (let d = 0; d < 4; d++) {
      let g = r.getComponent(p, d)
      if (!g) continue
      let m = s.find((c) => c.index === t.getComponent(p, d))
      h.push({
        w: g,
        pose: m.height.elements,
      })
    }
    i.push({
      influences: h,
      local: Ie().fromBufferAttribute(o, p).applyMatrix4(n.bindMatrix),
    })
  }
  return (p = 0) => {
    for (let { j: h, bind: d, height: g } of s) g.compose(h.position, h.orientation, h.scale).multiply(d)
    let l = -1 / 0
    for (let { local: h, influences: d } of i) {
      let g = 0
      for (let { w: m, pose: c } of d) g += m * (c[1] * h.x + c[5] * h.y + c[9] * h.z + c[13])
      l = Math.max(l, -g)
    }
    if ((l < 0 && (l = Math.max(-0.09, l) * p), l)) for (let h of s) h.j.position.y += l
  }
}
function rr(n, e, o, t) {
  let r = n.toLowerCase() + '_',
    a = (e ? 'F' : 'H') + n,
    s = (m, c, f, y) => o(r + m, c + '_' + a, f, y),
    i = e
      ? [
          s('upperarm', 'Upper', Ie().set(0, 0.19, -0.083)),
          s('forearm', 'Shin', Ie().set(0, 0.058, 0)),
          s('hand', 'Hock', Ie().set(0, -0.137, 0)),
          s('finger0', 'Paw', Ie().set(0, 0.015, 0.13), !0),
        ]
      : [
          s('thigh', 'Upper', Ie().set(0, 0.046, 0)),
          s('calf', 'Shin', Ie().set(0, -0.041, -0.092)),
          s('horselink', 'Hock', Ie()),
          s('foot', 'Paw', Ie().set(0, 0.089, 0), !0),
          s('toe0', 'Paw', Ie().set(0, -0.133, 0.189)),
        ],
    p = i.slice(0, -1).map((m, c) => {
      let f = i[c + 1],
        y = Ie().subVectors(f.rest, m.rest).normalize()
      return {
        start: m,
        end: f,
        axis: y,
      }
    }),
    l = i.at(-1),
    h = Ie()
  function d() {
    e && i[2].position.lerp(l.position, 0.16)
    for (let { start: m, end: c, axis: f } of p)
      (h.subVectors(c.position, m.position).normalize(),
        m.orientation.setFromUnitVectors(f, h).multiply(m.base))
  }
  function g(m) {
    let c = e ? 0.183 : 0.026,
      f = smoothStep((l.position.y - c - 0.068) / 0.37),
      y = m * (1 - f)
    if (y)
      for (let v = 0; v < i.length; v++) {
        let u = i[v],
          w = y * (v === 0 ? 0.46 : v === 1 ? 0.82 : 1)
        ;(u.native.lerp(u.position, w),
          u.facing.slerp(u.orientation, w),
          v >= 2 && (u.native.y -= y * (e ? 0.025 : 0.012)))
      }
  }
  return {
    parts: i,
    front: e,
    articulate: d,
    followGallop: g,
    plant: xc(t, i),
  }
}
function ir(n, e) {
  nr(n)
  let o = e.scene,
    t = o.getObjectByProperty('isSkinnedMesh', !0)
  ;(sr(t),
    o.rotation.set(Math.PI, -Math.PI / 2, 0, 'YXZ'),
    o.scale.setScalar(2.29),
    o.position.set(0, 0.047, 0.085),
    n.add(o),
    n.updateMatrixWorld(!0))
  let r = [],
    a = (D, N, se, $ = !1) => {
      let H = t.skeleton.bones.find((ce) => ce.name.startsWith('bip01_' + D + '_')),
        ee = yc(n.getObjectByName(N), H, se, $)
      return (r.push(ee), ee)
    }
  ;(a('pelvis', lionSpine[0], null, !0),
    a('spine', lionSpine[1]),
    a('spine1', lionSpine[1], null, !0),
    a('spine2', lionSpine[2], null, !0),
    a('neck', lionSpine[3], Ie().set(0, 0.075, -0.13), !0))
  let s = a('head', lionSpine[4], Ie(), !0),
    i = a('ponytail1', 'Jaw'),
    p = Ie().subVectors(i.rest, s.rest),
    l = s.base.clone().invert(),
    h = n.getObjectByName('Eclipse'),
    d = h.matrix.clone(),
    g = n.getObjectsByProperty('isSkinnedMesh', !0).find((D) => D.material.name === 'Eye').material,
    m = g.color.clone(),
    c = new je().makeTranslation(0, 0.16, 0.11),
    f = s.control.matrixWorld.clone().invert().multiply(c).multiply(s.control.matrixWorld),
    y = r.slice(),
    v = ['L', 'R'].flatMap((D) => [rr(D, !0, a, t), rr(D, !1, a, t)])
  ;(ar(v[0], v[2]), ar(v[1], v[3]))
  let u = Na(y, t),
    w = er(y, v),
    b = Ga(y, v, w.foldJoint),
    x = $a(y, v, t, w.foldJoint),
    T = new je(),
    S = !1,
    z = !1,
    P = 0,
    V = 0,
    M = [],
    k = tr(n, t),
    F = new go(o),
    A = new Map(
      e.animations.map((D) => {
        let N = F.clipAction(D).play()
        return ((N.paused = !0), (N.weight = 0), [D.name, N])
      }),
    ),
    C = new je(),
    j = new je(),
    W = new re(),
    I = A.get('idle'),
    _ = A.get('gallop'),
    L = A.get('roar'),
    R = A.get('crouch'),
    G = 0,
    Y = 0,
    O = 0,
    X = 0,
    Q = 0
  function J() {
    S && (g.color.copy(m), (S = z = !1))
    for (let D of r)
      ((D.joint.matrixWorldAutoUpdate = !0), D.socket && (D.control.matrixWorldAutoUpdate = !0))
    ;(k.restore(), (h.matrixWorldAutoUpdate = !0))
  }
  function Z() {
    ;(J(), u.reset(), (G = Y = O = X = Q = 0), (L.time = R.time = P = V = 0))
  }
  function B(D, N, se, $) {
    let H = N?.boss.gait,
      ee = N?.attack,
      ce = ee?.flight || se === 'leap' || ee?.kind === 'pounce',
      ie = H?.forward ?? 0,
      pe = ce ? 0 : H ? smoothStep((ie - 3.65) / 3.4) * H.weight : se === 'run' ? 1 : 0,
      ke = se === 'idle' && !N?.attack ? (1 - (H?.weight ?? 0)) * (N?.phase === 'fight' ? 0.25 : 0.92) : 0,
      Le = ee && (ee.key === 'totality' || ee.key === 'black-rain' || ee.key === 'last-breath'),
      $e = ee && (ee.key === 'inhale' || ee.key === 'thunderhead'),
      _e = 1 - (H?.weight ?? 0),
      we = se === 'roar' ? 1 : Le ? 0.83 * _e : 0,
      ve = se === 'crouch' ? 1 : $e ? 0.8 * _e : 0,
      Se = 1 - Math.exp(-D * (ce ? 36 : 17))
    ;((G += (pe - G) * Se), (Y += (ke - Y) * Se), (O += (we - O) * Se), (X += (ve - X) * Se), (Q += D))
    let Je = H?.lead < 0 && G > 0.001,
      Oe = _.getClip().duration,
      We = H ? H.phase + (Je ? 0.5 : 0) : 0,
      ye = Math.min(1, G + Y + O + X)
    ;((I.time = Q % I.getClip().duration), (_.time = H ? (mc + (We * Oe) / gc) % Oe : Q % Oe))
    let Uo = ee ? 1.47 * clamp(ee.elapsed / ee.wind) + Math.max(0, ee.elapsed - ee.wind) * 1.72 : $
    ;(we && (L.time = Math.min(L.getClip().duration - 0.001, Uo)),
      ve && (R.time = Math.min(R.getClip().duration - 0.001, Uo)))
    let Ft = Math.max(0.18, ye)
    ;((_.weight = G / Ft),
      (L.weight = O / Ft),
      (R.weight = X / Ft),
      (I.weight = Math.max(0, 1 - _.weight - L.weight - R.weight)),
      F.update(0),
      n.updateMatrixWorld(!0),
      j.copy(n.matrixWorld).invert())
    for (let he of r) {
      let Rt = Je && he.opposite ? he.opposite : he
      ;(C.multiplyMatrices(j, Rt.joint.matrixWorld).decompose(he.native, he.facing, he.scale),
        Rt !== he &&
          ((he.native.x *= -1),
          he.facing.multiply(Rt.inverseRest),
          (he.facing.y *= -1),
          (he.facing.z *= -1),
          he.facing.multiply(he.base)),
        C.multiplyMatrices(j, he.control.matrixWorld)
          .multiply(he.local)
          .decompose(he.position, he.orientation, he.scale))
    }
    for (let he of v) (he.articulate(), H && G > 0.001 && !ce && he.followGallop(G / Ft))
    ;(i.orientation.premultiply(W.copy(s.orientation).invert()),
      i.facing.premultiply(W.copy(s.facing).invert()))
    let yn = N?.phase === 'fight' ? 1 - 0.34 * ye : 1
    for (let he of r)
      he !== i && (he.position.lerp(he.native, ye), he.orientation.slerp(he.facing, he === s ? ye * yn : ye))
    b(N, G)
    for (let he of v) he.plant()
    ;(i.orientation.slerp(i.facing, ye), u.update(D, N, G))
    let Be = N?.boss.reaction,
      pt = N?.boss.impact
    ;(w.stagger(Be, ee?.retaliation ? ee : null),
      Be?.broken && u.reacquire(D, N),
      w.recoil(pt, Be, N?.battle),
      N?.grab?.grip && x.pose(N.grab),
      (P = n.position.y),
      (V = ie),
      oe(N))
  }
  function K(D, N) {
    if (z && (n.updateWorldMatrix(!0, !1), n.matrixWorld.equals(T))) return
    if (!S) {
      ;(w.capture(N?.boss.impact, P, V), k.capture(), (M.length = 0))
      for (let H of A.values())
        M.push({
          action: H,
          weight: H.weight,
          time: H.time,
        })
    }
    ;((S = !0), k.restore())
    let se = w.collapse(D, N?.boss.impact),
      $ = smoothStep((se.time - 0.07) / 0.71)
    u.relax($)
    for (let H of M) {
      let { action: ee, weight: ce, time: ie } = H
      ;((ee.weight = ce * (1 - $)), ee === I && ((ee.weight += $), (ee.time = ie * (1 - $))))
    }
    ;(F.update(0),
      g.color.copy(m).multiplyScalar(1 - 0.993 * smoothStep((se.time - 0.18) / 0.54)),
      n.updateMatrixWorld(!0),
      oe(N, se),
      se.time >= 1.3 && (T.copy(n.matrixWorld), (z = !0)))
  }
  function oe(D, N) {
    ;(W.multiplyQuaternions(s.orientation, l),
      i.position.copy(p).applyQuaternion(W).add(s.position),
      i.orientation.premultiply(s.orientation))
    for (let se of r) {
      let { control: $, joint: H, socket: ee, position: ce, orientation: ie, scale: pe } = se
      ;((H.matrixWorldAutoUpdate = !1),
        H.matrixWorld.compose(ce, ie, pe).premultiply(n.matrixWorld),
        ee && (($.matrixWorldAutoUpdate = !1), $.matrixWorld.multiplyMatrices(H.matrixWorld, ee)))
    }
    ;(n.updateMatrixWorld(!0),
      (h.matrixWorldAutoUpdate = !1),
      h.matrixWorld.multiplyMatrices(s.control.matrixWorld, f).multiply(N ? d : h.matrix),
      k.update(D, D ? G : 1, N),
      x.track())
  }
  function ne() {
    ;(F.stopAllAction(), F.uncacheRoot(o), t.material.map.dispose(), t.material.normalMap.dispose())
  }
  return {
    update: B,
    collapse: K,
    restore: J,
    reset: Z,
    dispose: ne,
    grip: x.grip,
  }
}
var wc = new Set([
    'pounce',
    'hunt-pounce',
    'bank-shot',
    'overrun',
    'compass-rose',
    'black-noon',
    'the-long-jump',
  ]),
  cr = new Set([
    'horn-hook',
    'stone-skip',
    'fault-line',
    'thunderhead',
    'falling-leaf',
    'black-marble',
    'black-rain',
    'sunspots',
    'glass-house',
    'pinwheel',
  ]),
  vc = new Set([
    'sundial',
    'skewer',
    'broadside',
    'inhale',
    'molt',
    'red-wind',
    'totality',
    'false-moon',
    'orbit',
    'shadow-bite',
    'meridian',
    'high-water',
    'needles-eye',
    'halo',
    'scissors',
    'duskfall',
    'tax-of-light',
    'last-breath',
    'fracture',
  ]),
  mt = (n, e, o, t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o)))
function lr(n, e, o) {
  if (n.motion === 'leap' && !e) return (n.motionTime - 0.57) / (o === 3 ? 1.27 : 0.95)
  if (!(!e || !wc.has(e.key))) {
    if (e.ascent && e.elapsed < e.ascent.peak) return (e.elapsed - e.ascent.takeoff) / e.ascent.climb
    if (e.key === 'pounce' || e.key === 'hunt-pounce') return 1 + (e.elapsed - e.wind) / e.airTime
    if (e.key === 'black-noon') return (e.elapsed - 0.79) / 0.79
    if (e.key === 'overrun') return 1 + (e.elapsed - e.wind) / ((e.wind * 26) / 46)
    if (e.key === 'compass-rose') return (e.winding - 0.22) / 0.78
    if (e.key === 'bank-shot') return 1 + (e.elapsed - e.wind) / e.inward
    if (e.key === 'the-long-jump') return 1 + (e.elapsed - e.wind) / e.down
  }
}
function pr(n, e, o, t) {
  let r = mt(e, -0.23, 0.05, 0.46),
    a = mt(e, 0.08, 0.39, 0.74),
    s = mt(e, 0.48, 0.87, 1.14),
    i = mt(e, 0.5, 0.77, 1.05),
    p = n?.side ?? 1
  return (
    (t.y += 0.164 * r - 0.13 * s),
    (o.y += 0.126 * s - 0.091 * r),
    (t.z += 0.135 * a - 0.101 * i),
    (o.z += 0.197 * i - 0.121 * a),
    (o.x += 0.103 * p * i),
    (t.x -= 0.09 * p * s),
    -0.15 * r + 0.136 * s
  )
}
function fr(n, e, o, t, r, a) {
  let { front: s, side: i, seat: p } = n,
    l = (e?.side ?? 1) === i,
    h = !!e?.ascent,
    d = h && e.elapsed < e.ascent.peak,
    g = h && !d,
    m = o - (l ? 0 : s ? 0.068 : 0.052),
    c = g ? 1 : smoothStep((m + (s ? 0.29 : 0.08)) / (s ? 0.24 : 0.23)),
    f = d ? 0 : smoothStep((o - (s ? 0.77 : 0.81)) / (s ? 0.214 : 0.27)),
    y = c * (1 - f)
  if (y < 0.001) return
  let v = s ? smoothStep((m - 0.055) / 0.33) : smoothStep((m + 0.056) / 0.29),
    u = s ? mt(m, -0.25, 0.037, 0.38) : mt(m, 0.41, 0.765, 1.17),
    w = v * (1 - smoothStep((m - (s ? 0.54 : 0.32)) / (s ? 0.51 : 0.39))),
    b = s ? mt(m, 0.46, 0.655, 0.9) : mt(m, 0.49, 0.787, 1.1),
    x = h ? (d ? smoothStep((o - 0.56) / 0.44) : 1 - smoothStep(o / 0.31)) : 0,
    T = s ? 1.52 + 1.18 * w - 0.92 * u - 0.28 * b : -1.49 - 1.38 * w + 0.98 * u,
    S = s ? 0.16 + 0.68 * u + 0.74 * w + 0.24 * b : 0.69 * w + 0.86 * b,
    z = s ? 1.14 * u - 0.37 * w + 0.43 * b : 1.69 * w + 0.72 * b
  return (
    (T = lerp(T, s ? 1.42 : -0.82, x)),
    (S = lerp(S, s ? 0.86 : 0.13, x)),
    (z = lerp(z, s ? 0.54 : 0.24, x)),
    (t.z = lerp(t.z, T + (l ? 0.11 : -0.14), y)),
    (t.y = lerp(t.y, p + S + (l ? 0 : 0.135) * (1 - x), y)),
    (t.x = lerp(t.x, i * (0.44 + 0.18 * b + 0.085 * w), y)),
    s || ((r.z += (a.raw.z - n.upper.raw.z - 0.048) * y), (r.y += (a.raw.y - n.upper.raw.y - 0.037) * y)),
    {
      angle: z,
      weight: y,
      yaw: i * (0.18 * u - 0.105 * w),
    }
  )
}
function dr(n, e, o, t) {
  if (!e || e.running || e.coursing || e.flight || (!cr.has(e.key) && !vc.has(e.key))) return
  let { front: r, side: a, seat: s } = n,
    p = (e.side ?? (e.id % 2 ? 1 : -1)) === a,
    l = cr.has(e.key) && p && r,
    h = e.elapsed - e.wind,
    d = Math.min(0.76, e.wind * 0.72),
    g = r ? (p ? 0.22 : 0) : p ? 0.085 : 0.35,
    m = l ? mt(h / d, -0.87, -0.28, 0.06) : mt(h / d, -1 + g, -0.8 + g, -0.57 + g),
    c = smoothStep((h / d + 0.96 - g) / 0.39) * (1 - smoothStep((h - 0.04) / 0.3)),
    f = mt(h, -0.16, 0.027, 0.33),
    y = (r ? 0.29 : 0.23) * (p ? 1 : -1),
    v = (1 - t) * Math.max(m, c, f)
  if (v < 0.005) return
  let u = l ? 0.59 * f + 0.18 * m : y * c
  return (
    (o.y = Math.max(o.y, s + (l ? 0.97 : r ? 0.3 : 0.21) * m * (1 - t))),
    (o.x += a * (0.16 * c + 0.135 * m) * (1 - t)),
    (o.z += (u - (l ? 0.22 : 0.11) * m) * (1 - t)),
    {
      angle: (l ? 0.87 : 0.54) * m - 0.16 * f,
      weight: v,
      yaw: a * 0.14 * c,
    }
  )
}
var it = () => new U(),
  ur = new U(0, 1, 0),
  bc = new U(1, 0, 0),
  hr = new U(1, 1, 1)
function gr(n) {
  let e = [],
    o = new Map(),
    t = new je(),
    r = new re(),
    a = new Ae(),
    s = new je()
  function i(d) {
    let g = n.getObjectByName(d),
      m = o.get(g.parent),
      c = it(),
      f = new re(),
      y = it(),
      v = it(),
      u = new re(),
      w = new je(),
      b = new je(),
      x = it(),
      T = new re(),
      S = it()
    function z() {
      ;(x.copy(g.position),
        T.copy(g.quaternion),
        S.copy(g.scale),
        w.compose(x, T, S),
        m && w.premultiply(m.original),
        w.decompose(c, f, y),
        f.normalize(),
        v.copy(c),
        u.copy(f),
        b.copy(w))
    }
    function P() {
      ;(g.position.copy(x), g.quaternion.copy(T), g.scale.copy(S))
    }
    function V() {
      ;(b.compose(v, u, y),
        t.copy(b),
        m && t.premultiply(s.copy(m.pose).invert()),
        t.decompose(g.position, g.quaternion, g.scale),
        g.quaternion.normalize())
    }
    function M(F, A, C, j = 0, W = 0, I = 0) {
      ;(v.set(F, A, C).add(c), u.premultiply(r.setFromEuler(a.set(j, W, I, 'YXZ'))), V())
    }
    z()
    let k = {
      name: d,
      node: g,
      raw: c,
      orientation: f,
      target: v,
      facing: u,
      scale: y,
      original: w,
      pose: b,
      rest: c.clone(),
      base: f.clone(),
      sample: z,
      restore: P,
      apply: V,
      offset: M,
    }
    return (e.push(k), o.set(g, k), k)
  }
  let p = i('Root'),
    l = lionSpine.map(i),
    h = ['FL', 'FR', 'HL', 'HR'].map((d) => Mc(d, i))
  return {
    base: p,
    spine: l,
    legs: h,
    sample() {
      for (let d of e) d.sample()
    },
    restore() {
      for (let d of e) d.restore()
    },
  }
}
function Mc(n, e) {
  let [o, t, r, a] = ['Upper', 'Shin', 'Hock', 'Paw'].map((V) => e(V + '_' + n)),
    s = n[0] === 'F',
    i = n[1] === 'L' ? 1 : -1,
    p = s ? 0.168 : 0.159,
    l = o.rest.distanceTo(t.rest),
    h = t.rest.distanceTo(r.rest),
    d = r.rest.distanceTo(a.rest),
    g = it(),
    m = it(),
    c = it(),
    f = it(),
    y = it(),
    v = it(),
    u = new re(),
    w = new re(),
    b = new re(),
    x = s ? 1.193 : -1.383,
    T = it(),
    S = {
      id: n,
      upper: o,
      shin: t,
      hock: r,
      paw: a,
      side: i,
      front: s,
      seat: p,
      origin: x,
      anchor: T,
      grounded: !1,
      solve: P,
    }
  function z(V, M, k) {
    ;(v.subVectors(M.raw, V.raw).normalize(),
      y.subVectors(M.target, V.target).normalize(),
      V.facing.copy(V.orientation).premultiply(u.setFromUnitVectors(v, y)),
      k > 0 &&
        (v.subVectors(M.rest, V.rest).normalize(),
        u.setFromUnitVectors(v, y).multiply(V.base),
        V.facing.slerp(u, k)),
      V.scale.lerp(hr, k),
      V.apply())
  }
  function P(V, M, k, F, A, C) {
    let j = V.z - x
    ;(a.target.copy(V),
      a.facing.slerp(w.setFromAxisAngle(bc, k).multiply(a.base).premultiply(b.setFromAxisAngle(ur, F)), M),
      a.scale.lerp(hr, M))
    let W = clamp((V.y - p) * 1.7),
      I = clamp(j * (s ? 0.24 : 0.054), -0.255, 0.255)
    ;(o.target.add(C),
      (o.target.x += clamp((V.x - o.rest.x) * 0.23, -0.13, 0.13) * M),
      (o.target.z += M * I),
      (o.target.y += M * (s ? 0.09 : 0.047) * W),
      g.subVectors(r.raw, a.raw).normalize())
    let _ = s
      ? clamp(-0.24 - 0.79 * j + 0.23 * W, -1.32, 0.89)
      : clamp(-0.17 - 0.95 * j - (0.08 + 0.99 * clamp((j + 0.77) / 0.58)) * W, -1.34, 1.3)
    ;(f.set(-0.04 * i, Math.cos(_), Math.sin(_)).applyAxisAngle(ur, F),
      g.lerp(f, M).normalize(),
      r.target.copy(V).addScaledVector(g, d),
      c.subVectors(r.target, o.target))
    let L = c.length() - l - h + 0.017
    if (L > 0) {
      let Q = clamp(L / (d + 0.04))
      ;(g.lerp(f.subVectors(o.target, a.target).normalize(), Q).normalize(),
        r.target.copy(V).addScaledVector(g, d),
        c.subVectors(r.target, o.target))
      let J = Math.max(0, c.length() - l - h + 0.009)
      ;(o.target.addScaledVector(c.normalize(), Math.min(A ? 0.28 : 0.2, J)),
        c.subVectors(r.target, o.target))
    }
    let R = Math.max(c.length(), 0.01)
    c.normalize()
    let G = clamp(R, Math.abs(l - h) + 0.005, l + h - 0.001),
      Y = (l * l - h * h + G * G) / (2 * G),
      O = Math.sqrt(Math.max(1e-4, l * l - Y * Y))
    ;(m.subVectors(t.raw, o.raw),
      f.subVectors(r.raw, o.raw).normalize(),
      m.addScaledVector(f, -m.dot(f)).normalize())
    let X = s ? -1 : 1
    ;(m.lerp(f.set(i * 0.093, c.z * X, -c.y * X).normalize(), M),
      m.addScaledVector(c, -m.dot(c)).normalize(),
      t.target
        .copy(o.target)
        .addScaledVector(c, (Y * R) / G)
        .addScaledVector(m, O),
      z(o, t, M),
      z(t, r, M),
      z(r, a, M),
      a.apply())
  }
  return S
}
var Vt = () => new U(),
  mr = new U(0, 1, 0)
function yr(n, e, o) {
  return {
    bone: n,
    frequency: e,
    drag: o,
    saved: new re(),
    bend: Vt(),
    rate: Vt(),
  }
}
function kc(n, e, o, t) {
  let r = (t ? 16 : 20) + 2.4 * Math.sin(o * 7.1)
  return {
    links: [yr(n, r, t ? 0.036 : 0.045), yr(e, r * 0.74, t ? 0.069 : 0.053)],
    last: Vt(),
    velocity: Vt(),
    seed: o * 3.74,
  }
}
function xr(n) {
  let e = []
  n.traverse((f) => {
    if (!f.isBone) return
    let y = f.name.startsWith('Silk_')
    if (!y && !f.name.startsWith('Mane_')) return
    let v = f.children.find((u) => u.name.startsWith(y ? 'Thread_' : 'Wave_'))
    v && e.push(kc(f, v, e.length, y))
  })
  let o = !1,
    t = !1,
    r = Vt(),
    a = Vt(),
    s = Vt(),
    i = Vt(),
    p = Vt(),
    l = Vt(),
    h = new re(),
    d = new re()
  function g() {
    if (t) {
      for (let f of e) for (let y of f.links) y.bone.quaternion.copy(y.saved)
      t = !1
    }
  }
  function m() {
    ;(g(), (o = !1))
    for (let f of e) {
      f.velocity.setScalar(0)
      for (let y of f.links) (y.bend.setScalar(0), y.rate.setScalar(0))
    }
  }
  function c(f, y) {
    if (f <= 0) return
    let v = Math.ceil(f * 120),
      u = f / v,
      w = y.phase === 'victory' ? clamp(1 - y.endAge * 0.48) : 1,
      b = y.hunt && y.phase === 'fight',
      x = b ? clamp(y.boss.speed / 13.9) : 0,
      T = 1 + x * 0.92
    for (let S of e) {
      let z = S.links[0].bone,
        P = z.parent.scale.x < 0.03
      ;(r.setFromMatrixPosition(z.matrixWorld),
        o && !P
          ? a
              .subVectors(r, S.last)
              .multiplyScalar(1 / f)
              .clampLength(0, 21)
          : a.setScalar(0),
        S.last.copy(r),
        s.subVectors(a, S.velocity).clampLength(0, 7.8),
        S.velocity.copy(a))
      for (let V of S.links) {
        let { bone: M, rate: k, bend: F, frequency: A, drag: C } = V
        if ((V.saved.copy(M.quaternion), P)) continue
        ;(h.setFromRotationMatrix(M.matrixWorld).normalize().invert(),
          p
            .copy(s)
            .applyQuaternion(h)
            .multiplyScalar(-C * 8),
          i.crossVectors(mr, p),
          k.add(i),
          p
            .copy(a)
            .applyQuaternion(h)
            .multiplyScalar(-C * 0.13 * T),
          x && (p.x += 0.031 * x * Math.sin(11.7 * y.time + S.seed)),
          (p.z +=
            w * (0.017 * Math.sin(y.time * 4.1 + S.seed) + 0.012 * Math.cos(y.time * 6.3 + S.seed * 0.43))),
          l.crossVectors(mr, p),
          V !== S.links[0] && l.addScaledVector(S.links[0].bend, 0.39))
        let j = Math.exp(-(b ? 1.09 : 1.24) * A * u)
        for (let I = 0; I < v; I++)
          (k
            .addScaledVector(l, u * A ** 2)
            .addScaledVector(F, -u * A ** 2)
            .multiplyScalar(j),
            F.addScaledVector(k, u).clampLength(0, 0.22))
        let W = F.length()
        W > 1e-5 && M.quaternion.multiply(d.setFromAxisAngle(i.copy(F).normalize(), W))
      }
    }
    o = t = !0
  }
  return {
    restore: g,
    reset: m,
    update: c,
  }
}
var { clamp: ro, smoothstep: ct, lerp: wr, damp: cn } = ze,
  vr = {
    lock06: [0, 9, 23, 34],
    tail: [0, 10, 33, 45],
    lock14: [2, 16, 43, 56],
    sundial: [0, 12, 47, 57],
    lock16: [0, 15, 35, 48],
    lock17: [0, 13, 30, 49],
    lock18: [2, 15, 45, 60],
  },
  zc = [
    0.156, 0.15, 0.136, 0.13, 0.125, 0.124, 0.124, 0.124, 0.123, 0.13, 0.171, 0.221, 0.252, 0.261, 0.239,
    0.193, 0.152, 0.137,
  ],
  Bn = 24,
  Gn = new U(0, 1, 0)
function Tc(n, e) {
  let o = new Map(),
    t = n[0].bone.parent,
    r = [t.parent, t, ...n.map((i) => i.bone)],
    a = new re(),
    s = new re()
  for (let i of e) {
    if (!vr[i.name]) continue
    let p = r.map((d) => i.tracks.find((g) => g.name === d.name + '.quaternion')?.createInterpolant()),
      l = Math.round(i.duration * Bn) + 1,
      h = Array.from(
        {
          length: l,
        },
        () => [],
      )
    for (let d = 0; d < l; d++) {
      a.identity()
      for (let g = 0; g < r.length; g++) {
        let m = p[g]?.evaluate(d / Bn)
        ;(a.multiply(m ? s.fromArray(m) : r[g].quaternion),
          g >= 2 && h[d].push(Gn.clone().applyQuaternion(a)))
      }
    }
    o.set(i.name, h)
  }
  return o
}
function Sc(n, e) {
  return n === 'tail'
    ? e - 1.13 * ct(e, 12, 20) * (1 - ct(e, 27, 34))
    : n === 'lock16'
      ? e + 4.49 * ct(e, 14, 22) * (1 - ct(e, 25, 35))
      : e
}
function Pc(n, e, o, t) {
  let r = ro(e, 0, n.length - 1),
    a = Math.floor(r),
    s = r - a
  t.set(0, 0, 0)
  for (let i = -2; i <= 3; i++) {
    let p = n[ro(a + i, 0, n.length - 1)][o]
    t.addScaledVector(p, Math.exp(-0.61 * (i - s) ** 2))
  }
  return t.normalize()
}
function Ac(n, e, o, t, r) {
  let { tangent: a, velocity: s } = n,
    i = Math.exp(-o * t)
  ;(r.subVectors(a, e),
    s.addScaledVector(r, o),
    a
      .copy(e)
      .addScaledVector(r, i)
      .addScaledVector(s, t * i),
    s.multiplyScalar(i).addScaledVector(e, o).addScaledVector(a, -o),
    a.lengthSq() < 1e-4 && a.copy(e),
    a.normalize(),
    s.addScaledVector(a, -a.dot(s)))
}
function Vc(n, e, o) {
  let t = ro((o + n.padding - e) / n.length, -1, 1),
    { tangent: r, velocity: a } = n
  if (r.y >= t) return
  let s = Math.hypot(r.x, r.z)
  ;(s < 1e-6 && r.set(0, 0, -1),
    r.multiplyScalar(Math.sqrt(1 - t * t) / (s < 1e-6 ? 1 : s)),
    (r.y = t),
    (a.y = Math.max(0, a.y)))
}
function Cc(n, e) {
  if (n.boss.motion === 'lock12') return Math.min(0, e.y)
  if (n.phase !== 'entry' || n.path >= 4) return 0
  let { upperSpan: o } = n.arena
  return n.path === 3 && e.z < o.end ? 0 : o.y
}
function br(n, e = []) {
  let o = Array.from(
      {
        length: 18,
      },
      (P, V) => n.getObjectByName('Tail_' + String(V).padStart(2, '0')),
    ),
    t = o.map((P, V) => ({
      bone: P,
      length: o[V + 1]?.position.length() ?? 0.392,
      padding: zc[V],
      rest: P.quaternion.clone(),
      restAxis: Gn.clone().applyQuaternion(P.quaternion),
      saved: P.quaternion.clone(),
      tangent: new U(),
      velocity: new U(),
    })),
    r = Tc(t, e),
    a = new re(),
    s = new re(),
    i = new re(),
    p = new re(),
    l = new re(),
    h = new U(),
    d = new U(),
    g = new U(),
    m = new U(),
    c = new U(),
    f = !0,
    y = !1,
    v = 0,
    u = 0,
    w = 0,
    b = 0,
    x = 0
  function T() {
    if (y) {
      for (let P of t) P.bone.quaternion.copy(P.saved)
      y = !1
    }
  }
  function S() {
    ;(T(), (f = !0), (u = w = b = x = v = 0))
  }
  function z(P, V) {
    let { motion: M, motionTime: k } = V.boss,
      F = ro(P, 0, 0.08),
      A = Cc(V, n.position),
      C = k * Bn,
      j = Sc(M, C) + 0.53,
      W = r.get(M),
      I = vr[M],
      _ = I ? ct(C, I[0], I[1]) * (1 - ct(C, I[2], I[3])) : 0,
      L = M === 'lock16' ? ct(C, 18, 22) * (1 - ct(C, 24, 29)) : 0,
      R = ct(n.position.y - A, 0.1, 1.45),
      G = M === 'defeat' ? ct(k, 0.34, 1.8) : 0,
      Y = V.phase === 'fight' && V.hunt,
      X =
        Y && (Y.mode === 'watch' || Y.mode === 'stalk')
          ? Y.side * Math.sin(Math.PI * ro(Y.age / 0.59, 0, 1)) ** 2
          : 0
    ;(d.setFromMatrixPosition(o[0].matrixWorld),
      n.getWorldQuaternion(i),
      o[0].parent.getWorldQuaternion(p),
      g.subVectors(d, h).applyQuaternion(l.copy(i).invert()))
    let Q = f || g.lengthSq() > 16
    Q || F === 0 ? g.set(0, 0, 0) : g.multiplyScalar(1 / F)
    let J = Math.max(M === 'run' ? 0.84 : 0, ct(Math.abs(g.z), 1.1, 7.3), R)
    ;((u = Q ? J : cn(u, J, 8.4, F)),
      (w = cn(w, ro(g.y * 0.075, -0.42, 0.42), 9.6, F)),
      (x = cn(x, ro(-g.x * 0.115, -0.77, 0.77), 8, F)),
      (b = cn(b, V.attack && !V.attack.resolved ? 1 : 0, 7, F)),
      (v += F * (1 + b * 0.19 + u * 0.57) * (1 - G)),
      h.copy(d))
    let Z = d.y
    for (let B = 0; B < t.length; B++) {
      let K = t[B],
        { bone: oe, tangent: ne } = K
      K.saved.copy(oe.quaternion)
      let D = B / (t.length - 1),
        N = ct(D, 0.61, 1),
        se = Math.sin(2.51 * v - 3.46 * D) + 0.53 * Math.sin(1.47 * v - 5.27 * D + 0.64),
        H =
          (0.12 + D * 0.56) * (1 - 0.66 * u) * (1 - G) * se + x * (0.22 + 0.65 * D) + G * 0.52 + N * X * 0.74,
        ee = -0.19 - 1.04 * Math.sin(Math.PI * D ** 0.76) + 0.98 * N,
        ce = -0.32 - 0.208 * Math.sin(4.18 * D) + 0.34 * N + 0.16 * R,
        ie = wr(ee, ce, u) - w * D + 0.14 * b - G * 0.76 + (1 - G) * 0.094 * D * Math.sin(3.2 * v - 5.8 * D),
        pe = Math.cos(ie)
      ;(c.set(pe * Math.sin(H), Math.sin(ie), -pe * Math.cos(H)),
        c.applyQuaternion(i),
        _ > 0 &&
          (W ? Pc(W, j, B, m).applyQuaternion(i) : m.copy(Gn).transformDirection(oe.matrixWorld),
          L > 0 && ((m.y -= 0.14 * L * (0.65 + D)), m.normalize()),
          a.setFromUnitVectors(c, m),
          c.applyQuaternion(s.identity().slerp(a, _))),
        Q ? (ne.copy(c), K.velocity.set(0, 0, 0)) : Ac(K, c, wr(32 - 21 * D, 65 - 14 * D, _), F, g),
        Vc(K, Z, A),
        (Z += ne.y * K.length),
        g.copy(ne).applyQuaternion(l.copy(p).invert()),
        oe.quaternion.setFromUnitVectors(K.restAxis, g).multiply(K.rest),
        p.multiply(oe.quaternion))
    }
    ;((f = !1), (y = !0))
  }
  return {
    restore: T,
    reset: S,
    update: z,
  }
}
function Fc(n) {
  return {
    leg: n,
    contact: new U(),
    start: new U(),
    heading: 0,
    from: 0,
    lift: 0,
    angle: 0,
    yaw: 0,
  }
}
function Dn(n, e, o, t, r, a, s) {
  let i = Math.sin(t),
    p = Math.cos(t)
  n.set(e + p * r + i * s, a, o - i * r + p * s)
}
function _c(n, e) {
  let { boss: o, attack: t, phase: r } = n
  return r !== 'fight' || o.y > 0.045 || o.y < -0.045 || o.recovery?.interrupted || t?.flight
    ? !1
    : n.grab
      ? !0
      : !(
          (e != null && e > -0.42) ||
          (t &&
            !t.coursing &&
            (t.key === 'gold-claw' ||
              t.key === 'hunt-swipe' ||
              t.key === 'furrows' ||
              t.kind === 'bite' ||
              t.key === 'sun-dog') &&
            t.wind - t.elapsed < 0.49)
        )
}
function Mr(n) {
  let e = n.map(Fc),
    o = new Map(e.map((z) => [z.leg, z])),
    t = new U(),
    r = null,
    a = 0,
    s = 0,
    i = 0,
    p = 0,
    l = 0,
    h = 0,
    d = 0,
    g = 0,
    m = 0,
    c = 0,
    f = !1,
    y = 0,
    v = {
      weight: 0,
      bank: 0,
      beat: 0,
      side: 0,
    }
  function u() {
    ;((r = null),
      (v.weight = v.bank = v.beat = v.side = 0),
      (d = h = p = l = g = m = c = 0),
      (f = !1),
      (y = 0))
  }
  function w(z, P) {
    return e.some(({ leg: V, contact: M }) =>
      (V.front ? V.side : -V.side) !== P
        ? !1
        : (Dn(t, z.x, z.z, z.yaw, V.side * (V.front ? 0.42 : 0.405), V.seat, V.origin),
          t.distanceToSquared(M) > 0.09 ** 2),
    )
  }
  function b(z, P, V = 0) {
    ;((g = P), (y = V), (m = 0))
    let M = Math.hypot(p, l)
    c = V ? 0.18 : clamp(0.506 / Math.max(0.1, Math.max(Math.abs(h), Math.abs(z)) + M * 0.32), 0.128, 0.245)
    for (let k of e) (k.start.copy(k.contact), (k.from = k.heading))
  }
  function x(z, P) {
    let { leg: V, start: M, contact: k, from: F } = P,
      { side: A, front: C, origin: j, seat: W } = V,
      I = C ? A === g : A !== g,
      _ = C ? 0 : 0.12,
      L = clamp((m / c - _) / 0.88),
      R = smoothStep(L)
    if (((P.lift = 0), I)) {
      let G = y ? 0 : c * (1 - m / c + 0.47),
        Y = z.yaw + clamp(h * G, -0.75, 0.75),
        O = C ? 0.42 : 0.405,
        X = y ? j : j + (C ? 0.045 : -0.03) * A * Math.sign(h)
      Dn(t, z.x + p * G, z.z + l * G, Y, A * (O + (y ? 0 : 0.069)), W, X)
      let Q = Math.sin(Math.PI * L) ** 1.48
      k.copy(M).lerp(t, R)
      let J = Math.hypot(t.x - M.x, t.z - M.z),
        Z = (C ? 0.31 : 0.24) * clamp(J / 0.78, 0.37, 1)
      P.lift = Q * Z
      let B = Q * A * (C ? 0.118 : 0.092)
      ;((k.x += Math.cos(z.yaw) * B),
        (k.z -= Math.sin(z.yaw) * B),
        (P.heading = F + angleDelta(F, Y) * R),
        (P.angle = Q * (0.25 + 0.39 * Math.cos(L * Math.PI))))
    } else P.angle = 0
    P.yaw = angleDelta(z.yaw, P.heading)
  }
  function T(z, P, V) {
    let { boss: M } = P,
      k = r !== P,
      F = !k && z > 0 ? angleDelta(i, M.yaw) / z : 0,
      A = k ? 0 : M.x - a,
      C = k ? 0 : M.z - s,
      j = !k && z > 0 ? Math.hypot(A, C) / z : 0,
      W = P.battle.freeze > 0
    if ((k && u(), (r = P), (a = M.x), (s = M.z), (i = M.yaw), z <= 0 || W)) return v
    let I = 1 - Math.exp(-z * 27)
    ;((p = lerp(p, A / z, I)), (l = lerp(l, C / z, I)), (h = lerp(h, clamp(F, -5, 5), I)))
    let _ = _c(P, V) && j < 4.65,
      L = _ && Math.abs(F) > (f ? 0.28 : 0.63) && Math.abs(h) > 0.21
    if (L && !f) {
      f = !0
      for (let Y of e) {
        let { leg: O } = Y,
          X = clamp(O.paw.raw.x, -0.73, 0.73),
          Q = clamp(O.paw.raw.z, O.origin - 0.46, O.origin + 0.46)
        ;(Dn(Y.contact, M.x - A, M.z - C, M.yaw - F * z, X, O.seat, Q), (Y.heading = M.yaw - F * z))
      }
      b(F, Math.sign(F))
    }
    if (
      (f &&
        m >= c &&
        (L
          ? b(F, -g)
          : _ && j < 1.25 && y < 2 && w(M, -g)
            ? b(0, -g, y + 1)
            : _ && j < 1.25 && !y && w(M, g)
              ? b(0, g, 2)
              : (f = !1)),
      _ || (f = !1),
      (d = clamp(d + (Math.sign((f ? 1 : 0) - d) * z) / (f ? 0.065 : _ ? 0.13 : 0.082))),
      (v.weight = smoothStep(d)),
      f)
    ) {
      m = Math.min(c, m + z)
      for (let Y of e) x(M, Y)
    }
    let G = c > 0 ? Math.sin((Math.PI * m) / c) : 0
    return ((v.bank = v.weight * clamp(h / 2.5, -1, 1)), (v.beat = G * v.weight), (v.side = g * v.beat), v)
  }
  function S(z, P, V, M) {
    if (!v.weight) return
    let k = o.get(z),
      F = k.contact.x - P.x,
      A = k.contact.z - P.z,
      C = Math.sin(P.yaw),
      j = Math.cos(P.yaw),
      W = F * j - A * C,
      I = F * C + A * j
    t.set(W, z.seat - (z.front ? 0.027 : 0.008) + k.lift, I)
    let _ = Math.hypot(W - z.side * 0.43, I - z.origin),
      L = v.weight * (1 - smoothStep((_ - 0.99) / 0.43))
    return (
      L === 1 && (z.anchor.copy(k.contact), (z.grounded = k.lift < 0.015)),
      V.lerp(t, L),
      (M.yaw = lerp(M.yaw, k.yaw, L)),
      (M.angle = lerp(M.angle, k.angle, L)),
      L
    )
  }
  return {
    reset: u,
    update: T,
    step: S,
  }
}
function jc(n) {
  let e = n % 11.8,
    o = e - (e < 3.96 ? 0.108 : e < 8.41 ? 3.96 : 8.41)
  return smoothStep(o / 0.052) * (1 - smoothStep((o - 0.08) / 0.094))
}
function Ic(n, e) {
  let o = []
  function t(l, h = 'quaternion') {
    let d = n.getObjectByName(l),
      g = d[h]
    return (
      o.push({
        value: g,
        saved: g.clone(),
      }),
      d
    )
  }
  let r = t('Jaw'),
    a = ['L', 'R'].map((l) => ({
      side: l === 'L' ? 1 : -1,
      ear: t('Ear_' + l),
      cheek: t('Whiskers_' + l),
      eye: t('Gaze_' + l, 'position'),
      upper: t('Upper_lid_' + l, 'position'),
      lower: t('Lower_lid_' + l, 'position'),
    }))
  for (let l of a) {
    let { eye: h, upper: d, lower: g } = l
    ;(o.push({
      value: h.scale,
      saved: h.scale.clone(),
    }),
      (l.closedUpper = d.position.z + 0.032),
      (l.closedLower = g.position.z - 0.017))
  }
  let s = !1
  function i() {
    if (s) for (let { saved: l, value: h } of o) h.copy(l)
    s = !1
  }
  function p(l, h, d, g) {
    let m = l.boss.impact,
      c = m && m.age < 0.24 && !l.grab ? (m.strength ?? 0) * (1 - smoothStep((m.age - 0.04) / 0.2)) : 0,
      f = rn(l)
    if (!f && !c) return
    let { attack: y, predator: v, battle: u } = l,
      w = u.clock,
      b = f ? qn(l) : 0,
      x = clamp(d - h.gaze, -0.48, 0.48),
      T = y ? smoothStep(y.elapsed / 0.14) : 1 - smoothStep((v?.sinceStrike ?? 1) / 0.28)
    for (let { saved: V, value: M } of o) V.copy(M)
    ;((s = !0), f && Xa(r, l, b, g))
    let S = 0.24 * T + 0.14 * h.crouch + 0.26 * b,
      z = Math.max(0.49 * T, 0.36 * h.crouch, 0.52 * h.brake, 0.57 * b),
      P = jc(w)
    for (let { side: V, ear: M, eye: k, upper: F, lower: A, cheek: C, closedUpper: j, closedLower: W } of a) {
      let I = (w + (V > 0 ? 0.17 : 1.24)) % (V > 0 ? 3.15 : 4.7),
        _ = Math.sin(Math.PI * clamp(I / 0.18)) ** 2 * (1 - b),
        L = c * (1 + 0.24 * V * (m?.side ?? 0))
      ;((M.rotation.x += S + 0.18 * _ + 0.46 * L),
        (M.rotation.z += V * (0.6 * S - 0.11 * _) - h.gaze * 0.18),
        (k.position.x += 0.027 * x),
        (k.position.z += h.pitch * 0.029))
      let R = Math.max(P, smoothStep((L - 0.26) / 0.62))
      ;((F.position.z = lerp(Math.min(j, F.position.z + 0.025 * z), j, R)),
        (A.position.z = lerp(Math.max(W, A.position.z - 0.013 * z), W, R)))
      let G = smoothStep(1 - (A.position.z - F.position.z) / 0.024)
      ;(G > 0 && ((k.scale.z *= 1 - G * 0.999), e && k.translateZ(0.098 * G)),
        (C.rotation.y += V * (0.13 * T + 0.095 * b - 0.083 * h.rush + 0.013 * g)))
    }
  }
  return {
    update: p,
    restore: i,
  }
}
function kr(n, e) {
  let o = Ic(n, e),
    t = {}
  function r() {
    for (let i of ['gaze', 'pitch', 'breath', 'crouch', 'drive', 'brake', 'rush', 'brace', 'reach', 'twist'])
      t[i] = 0
  }
  r()
  function a(i, p, l) {
    if (!rn(p)) return (r(), o.update(p, t, 0, 0), t)
    let { boss: h, player: d, hunt: g, attack: m } = p,
      { mode: c, effort: f, accel: y } = g,
      v = 1 - Math.exp(-i * 10.8),
      u = c === 'stalk' ? 1 : c === 'circle' ? 0.72 : c === 'watch' ? 0.49 : c === 'chase' ? 0.46 : 0
    if (m?.retaliation) {
      let L = m.kind === 'bite',
        R = smoothStep((m.elapsed - m.wind + (L ? 0.19 : 0.13)) / 0.14),
        G = lerp(L ? 0.77 : 1, L ? 0.09 : 0.31, R)
      t.crouch = lerp(t.crouch, G, 1 - Math.exp(-i * 26))
    } else t.crouch = lerp(t.crouch, u, 1 - Math.exp(-i * 6.8))
    ;((t.drive = lerp(t.drive, clamp(y / 5.2), v)), (t.brake = lerp(t.brake, clamp(-y / 7), v)))
    let w = m?.kind === 'rush' ? 1 : 0
    t.rush = lerp(t.rush, w, v)
    let b = m ?? g.last,
      x = b && (m ? m.elapsed - m.wind : g.sinceStrike + b.active),
      T = b?.damaged && x >= 0 ? smoothStep(x / 0.08) * (1 - smoothStep((x - 0.08) / 0.39)) : 0,
      S = b && !b.damaged && x > 0 ? smoothStep(x / 0.21) * (1 - smoothStep((x - 0.21) / 0.38)) : 0,
      z = b?.kind === 'swipe' ? b.side : 0,
      P = b?.side ?? 1,
      V = 1 - Math.exp(-i * 24)
    ;((t.brace = lerp(t.brace, T, V)),
      (t.reach = lerp(t.reach, S, V)),
      (t.twist = z * t.reach * 0.17 + P * t.brace * 0.11))
    let M = m ? smoothStep((x + 0.28) / 0.2) : 1 - smoothStep((g.sinceStrike ?? 1) / 0.19),
      k = distanceBetween(d, h),
      F = Math.atan2(Math.sin(l) * k, Math.max(0.86, Math.cos(l) * k - 1.48)),
      A = Math.abs(l) > 2.62 ? Math.sign(t.gaze || l) * 0.87 : F,
      C = 1 - M * (m?.kind === 'bite' ? 0.91 : 0.59),
      j = clamp(A * 0.94, -0.94, 0.94) * C
    t.gaze += clamp((j - t.gaze) * (1 - Math.exp(-i * 17.8)), -8.6 * i, 8.6 * i)
    let W = Math.atan2(h.y + 0.82 - 0.37 * t.crouch - d.y, Math.max(1.15, k - 1.8))
    t.pitch = lerp(t.pitch, clamp(W - 0.047, -0.2, 0.3) * (1 - M), v)
    let I = h.gait.breath ?? 0,
      _ = Math.sin(I) + 0.16 * Math.sin(I * 2 - 0.7)
    return (
      (t.breath = (0.016 + 0.027 * f) * _ * (1 - 0.72 * M)),
      o.update(p, t, clamp(A, -1.25, 1.25), _),
      t
    )
  }
  function s(i, p, l, h, d) {
    ;((t.gaze = l), (t.pitch = d))
    let g = Math.exp(-i * 15)
    ;((t.crouch *= g),
      (t.drive *= g),
      (t.brake *= g),
      (t.rush *= g),
      o.update(p, t, h, Math.sin(p.battle.clock * 2.91)))
  }
  return {
    update: a,
    track: s,
    reset: r,
    restore: o.restore,
  }
}
var Wc = {
    HL: 0,
    FL: 0.24,
    HR: 0.5,
    FR: 0.74,
  },
  qc = new Set(['idle', 'run', 'walk', 'roar']),
  Uc = new Set(['defeat', 'tumble', 'lock04']),
  Lc = new Set([
    'pounce',
    'hunt-pounce',
    'bank-shot',
    'overrun',
    'compass-rose',
    'black-noon',
    'the-long-jump',
  ]),
  Rc = [0, 0.02, 0.08, 0.177, 0.27, 0.39, 0.59, 0.82, 0.865],
  Bc = [0.865, 0.84, 0.74, 0.59, 0.48, 0.37, 0.315, 0.27, 0.21, 0.153, 0.1, 0.055, 0.021, 0.005, 0],
  yt = (n, e, o, t) => smoothStep((n - e) / (o - e)) * (1 - smoothStep((n - o) / (t - o)))
function zr(n, e) {
  let o = clamp(e, 0, n.length - 1),
    t = Math.floor(o)
  return lerp(n[t], n[t + 1] ?? n[t], o - t)
}
function Sr(n, e, o, t) {
  let { motion: r, motionTime: a, gait: s, recovery: i } = n
  if ((e?.running && (r = 'run'), r === 'run' || r === 'walk')) {
    let p = t.get(r).getClip().duration
    a = (s.phase % 1) * p
  } else if (r === 'leap' && !e) {
    let p = o === 3 ? 1.27 : 0.95
    a = a < 0.57 ? ((a / 0.57) * 16) / 24 : (16 + 17 * clamp((a - 0.57) / p)) / 24 + Math.max(0, a - 0.57 - p)
  } else if (i && r !== 'defeat' && r !== 'roar') {
    let p = t.get(r).getClip().duration,
      l = clamp(i.time / i.duration)
    if (r === 'tumble')
      a =
        i.time < 0.39
          ? i.time
          : i.time < 1.86
            ? lerp(0.39, 2.65, (i.time - 0.39) / 1.47)
            : lerp(2.65, p, clamp((i.time - 1.86) / 0.74))
    else {
      let h = Math.min(i.clipTime, p),
        d = Math.min((p - h) * 1.29, Math.max(0.14, i.duration - 0.045))
      ;((a = lerp(h, p, clamp(i.time / Math.max(0.001, d)))),
        (a >= p - 0.075 || l > 0.94) && l > 0.15 && ((r = 'idle'), (a = i.time)))
    }
  }
  return {
    motion: r,
    time: a,
  }
}
function Tr(n, e, o, t) {
  let { front: r, side: a, seat: s, id: i, origin: p } = n,
    l = e.lead < 0 ? 0.5 : 0,
    h = aa(r, a === (e.lead ?? 1)),
    d = (e.phase + l * t + 1 - lerp(Wc[i], h, t)) % 1,
    g = lerp(0.59, 0.233, t),
    m = clamp((d - g) / (1 - g)),
    c = smoothStep(m),
    f = Math.sin(Math.PI * m) ** 1.44,
    y = (g * 0.5 - d + c) / Math.max(0.8, e.step),
    v = t * f * Math.sin((m - 0.5) * Math.PI),
    u = y * e.forward + v * (r ? 0.44 : 0.55),
    w = e.turning * y,
    b = a * (r ? 0.409 : 0.389) + e.side * y,
    x = b * Math.cos(w) + p * Math.sin(w) + f * a * 0.092,
    T = p * Math.cos(w) - b * Math.sin(w) + clamp(u, -1.14, 1.14)
  return (
    o.set(x, s + f * (r ? 0.218 + 0.438 * t : 0.178 + 0.371 * t), T),
    {
      angle: f * (0.46 + t * 0.5) * (0.58 + Math.cos(m * Math.PI)),
      yaw: w,
      contact: d < g,
    }
  )
}
function Gc(n) {
  return n < 8
    ? -0.085 * smoothStep(n / 8)
    : n < 16
      ? -0.085 + 0.66 * ((n - 8) / 8) ** 2
      : n < 33
        ? lerp(0.575, -0.66, (n - 16) / 17)
        : -0.66 * (1 - clamp((n - 33) / 8)) ** 2
}
function Pr(n, e, o = !1) {
  let t = gr(n),
    r = o ? null : Ha(t.spine, n.getObjectByName('Jaw')),
    a = xr(n),
    s = br(n, e),
    i = kr(n, o),
    p = Mr(t.legs),
    [l, h, d, g, m] = t.spine,
    c = new U(),
    f = new U(),
    y = new U(),
    v = new U(),
    u = new U(),
    w = new U(),
    b = new U(),
    x = !1,
    T = new U(),
    S = 0,
    z = 0
  function P() {
    ;(r?.restore(), i.restore(), s.restore(), a.restore(), x && t.restore(), (x = !1))
  }
  function V() {
    ;(P(), i.reset(), p.reset(), s.reset(), a.reset(), (S = z = 0))
    for (let F of t.legs) ((F.grounded = !1), (F.previousStep = null))
  }
  function M(F, A, C, j) {
    let W = Math.cos(A.yaw),
      I = Math.sin(A.yaw)
    if (!C || j < 0.18) {
      F.grounded = !1
      return
    }
    F.grounded || (F.anchor.set(A.x + W * c.x + I * c.z, F.seat, A.z - I * c.x + W * c.z), (F.grounded = !0))
    let _ = F.anchor.x - A.x,
      L = F.anchor.z - A.z
    y.set(W * _ - I * L, F.seat, I * _ + W * L)
    let R = y.distanceTo(c),
      G = smoothStep((j - 0.18) / 0.59) * (1 - smoothStep((R - 0.18) / 0.57))
    c.lerp(y, G)
  }
  function k(F, A, C) {
    let { boss: j, attack: W, player: I, path: _ } = A,
      { gait: L, recovery: R } = j,
      G = Uc.has(j.motion) || j.motion === 'lock12',
      Y = A.battle.clock,
      O = A.hunt && A.phase === 'fight' && !R?.interrupted,
      X = lr(j, W, _),
      Q = X == null ? 0 : Math.sin(Math.PI * clamp(X)),
      J = O ? A.hunt.last : null,
      Z = W ? W.elapsed - W.wind : J ? J.active + A.hunt.sinceStrike : (R?.time ?? 0),
      B = W?.key ?? J?.key ?? R?.move,
      K = Lc.has(B) && !R?.interrupted,
      oe = B === 'gold-claw' || B === 'hunt-swipe',
      ne =
        O && W?.kind === 'pounce'
          ? yt(Z + W.airTime, -0.34, -0.16, 0)
          : W
            ? yt(Z, O ? -Math.min(0.73, W.wind) : -0.73, -0.29, -0.076)
            : 0,
      D = W || J || (R && !R.interrupted) ? yt(Z, -0.165, 0.045, 0.33) : 0,
      N = K ? yt(Z, -0.016, 0.116, 0.418) : 0,
      se = K ? yt(Z, 0.07, 0.247, 0.55) : 0,
      $ = O && (B === 'pounce' || B === 'hunt-pounce'),
      H = $ && W ? yt(W.elapsed / W.lockAt, 0.21, 0.57, 0.84) : 0,
      ee = $ ? yt(Z, -0.033, 0.116, 0.33) : 0,
      ce = L.weight * (1 - 0.79 * Math.max(H, ee)),
      ie = ce * L.gallop,
      pe = ce - ie,
      ke = (L.phase + (L.lead < 0 ? 0.5 * L.gallop : 0)) * TAU,
      Le = Math.cos(ke - 0.38 * TAU),
      $e = Math.sin(ke + 0.13),
      _e = Math.cos(ke - 0.14 * TAU),
      we = Math.cos(ke - 0.65 * TAU),
      ve = pe * Math.sin(ke * 2 - 0.43),
      Se = L.lean,
      Je = angleDelta(j.yaw, yawTowards(j, I)),
      Oe = qc.has(C.motion) && !W
    t.sample()
    let We = p.update(F, A, X),
      ye = O ? i.update(F, A, Je) : null,
      Uo = A.integrated && A.phase === 'fight' && !G && !R?.interrupted,
      Ft = 1 - Math.exp(-F * 11)
    if (ye) ((S = ye.gaze), (z = ye.pitch))
    else if (Uo) {
      let Be = I.x - j.x,
        pt = I.z - j.z,
        he = Math.max(0.61, Be * Math.sin(j.yaw) + pt * Math.cos(j.yaw) - m.raw.z),
        Rt = Be * Math.cos(j.yaw) - pt * Math.sin(j.yaw) - m.raw.x
      T.set(0, 1, 0).applyQuaternion(m.orientation)
      let Lo = Math.atan2(T.x, T.z),
        Ro = Math.abs(Je) > 2.62 ? Math.sign(S || Je) * 0.68 : Math.atan2(Rt, he),
        Kt = clamp(angleDelta(Lo, Ro), -0.96, 0.96),
        eo = W?.flight ? 0.48 : 1 - 0.32 * D
      S = lerp(S, Kt * eo, Ft)
      let xn = Math.atan2(j.y + m.raw.y - I.y - 1.36, Math.hypot(he, Rt))
      ;((z = lerp(z, clamp(xn - 0.14, -0.24, 0.24) * eo, Ft)), i.track(F, A, S, Kt, z))
    } else
      ((S = lerp(S, clamp(Je, -0.88, 0.88) * (Oe ? 0.74 : 0.52), Ft)),
        (z *= 1 - Ft),
        j.impact?.age < 0.24 && A.phase === 'fight' && i.track(F, A, S, S, z))
    let yn = ye ? ye.breath : Math.sin(Y * 2.91) * 0.018
    if (((x = !0), !G)) {
      let Be = 0.077 * ie * Le,
        pt = Oe ? smoothStep(L.weight) * 0.072 : 0,
        he = pe * 0.071 * Math.sin(ke + 0.64),
        Rt = ne * 0.108 - D * 0.135 + N * 0.086,
        Lo = (W?.side ?? 1) * ne,
        ps = -Le * ie * 0.102,
        Ro = ie * (0.181 * Le - 0.026)
      ;(v.set(
        -Se * 0.072 - he * 0.76,
        -0.082 * ie * _e - 0.038 * ve - 0.081 * ne - 0.102 * se - pt * 0.45,
        -Ro + 0.047 * D - 0.046 * ne,
      ),
        u.set(
          Se * 0.131 + he - 0.042 * Lo,
          -0.122 * ie * we + 0.037 * ve - 0.049 * ne - 0.074 * D - 0.09 * N + yn - pt,
          Ro - Rt + 0.083 * Q,
        ),
        ye &&
          ((v.y -= 0.169 * ye.crouch + 0.13 * ye.drive + 0.095 * ye.brake),
          (v.z += 0.1 * ye.brake - 0.048 * ye.drive),
          (u.y += 0.285 * H + 0.36 * ee),
          oe && (u.y += 0.226 * yt(Z, -0.09, 0.11, 0.36)),
          (B === 'vice' || B === 'hunt-bite') && (u.y += 0.094 * yt(Z, -0.13, 0, 0.17)),
          (u.y -= 0.271 * ye.crouch + 0.123 * ye.brake + 0.24 * ye.rush + 0.059 * ye.reach),
          (u.z += 0.063 * ye.crouch + 0.097 * ye.drive + 0.127 * ye.reach - 0.138 * ye.brace),
          (u.x -= ye.twist * 0.54)),
        (v.x += We.bank * 0.17 + We.side * 0.075),
        (v.z -= 0.067 * We.beat),
        (v.y -= We.weight * 0.115 + 0.094 * We.beat),
        (u.x += 0.046 * We.bank - 0.105 * We.side),
        (u.z += We.weight * 0.08),
        (u.y -= We.weight * 0.126 + 0.063 * We.beat))
      let Kt = !O && X != null ? pr(W, X, v, u) : 0,
        eo = j.recoil,
        xn = eo ? Math.sin(Math.PI * Math.sqrt(clamp(eo.age / eo.duration))) * eo.strength : 0,
        bo = A.integrated && !(o && j.impact) ? Math.max(xn, 0.33 * j.flash) : 0
      ;((u.z -= Math.cos(Je) * 0.158 * bo),
        (u.x -= Math.sin(Je) * 0.158 * bo),
        (u.y -= 0.069 * bo),
        l.offset(
          v.x,
          v.y,
          v.z,
          -Be - 0.046 * ne + 0.055 * se + Kt * 0.64,
          -Se * 0.13 - 0.051 * $e * ie - We.bank * 0.175,
          0.06 * Se + 0.039 * pe * Math.sin(ke),
        ),
        h.offset(
          lerp(v.x, u.x, 0.32),
          lerp(v.y, u.y, 0.32) + ps,
          lerp(v.z, u.z, 0.32),
          -0.023 * ie * Le + Kt,
          Se * 0.053,
          -0.04 * Se,
        ),
        d.offset(
          u.x,
          u.y,
          u.z,
          Be + 0.045 * ne + 0.095 * N + Kt - 0.108 * bo,
          S * 0.24 + 0.07 * Se - (ye?.twist ?? 0),
          -0.163 * Se - 0.061 * pe * Math.sin(ke) - 0.041 * Lo + We.side * 0.088,
        ))
      let fs = 0.061 * ie * we + 0.036 * D + 0.046 * N + 0.59 * Kt - 0.14 * bo,
        ds = 0.45 * ie * u.y,
        us = ye ? 0.145 * ye.crouch + 0.144 * ye.rush + 0.063 * ye.drive - 0.207 * H - 0.11 * ee : 0
      ;(g.offset(
        u.x + S * 0.11,
        u.y - ds - 0.055 * ie - us * 0.5,
        u.z + 0.041 * ie,
        fs,
        S * 0.51,
        -Se * 0.081,
      ),
        m.offset(
          u.x + S * 0.26,
          u.y - ds * 1.66 - 0.136 * ie - 0.049 * ne - 0.061 * N + 0.032 * Q - us,
          u.z + 0.078 * ie - 0.06 * S * S,
          fs - 0.033 * Q + 0.038 * ne + z,
          S - (ye?.twist ?? 0),
          -0.063 * Se,
        ),
        A.grab?.grip && r?.pose(A.grab))
      for (let Pe of t.legs) {
        let { front: _t, side: Bo, seat: lo, paw: hs } = Pe,
          Si = _t ? u : v
        if ((f.copy(Si), O)) {
          let Ze = ia(Pe, c, A),
            oo = A.grab?.grip
          ;(oo && ((c.y = lerp(c.y, lo, oo)), (Ze.angle *= 1 - oo)),
            M(Pe, j, (Ze.contact || oo) && c.y < lo + 0.028, 1),
            p.step(Pe, j, c, Ze),
            (Pe.previousStep ??= {
              goal: new U(),
              angle: 0,
              yaw: 0,
            }),
            Pe.previousStep.goal.copy(c),
            (Pe.previousStep.angle = Ze.angle),
            (Pe.previousStep.yaw = Ze.yaw),
            Pe.solve(c, 1, Ze.angle, Ze.yaw, ie > 0.2 || W?.flight, f))
          continue
        }
        c.copy(hs.raw)
        let Pi = _t && ((oe && Bo > 0) || B === 'furrows'),
          Ai = smoothStep((c.y - lo - 0.03) / 0.25),
          Mo = Pi ? L.weight * (1 - Ai) : L.weight,
          Bt = Tr(Pe, L, w, 0),
          wn = Tr(Pe, L, b, 1)
        c.lerp(w.lerp(b, L.gallop), Mo)
        let Gt = lerp(Bt.angle, wn.angle, L.gallop),
          to = lerp(Bt.yaw, wn.yaw, L.gallop),
          gs = L.gallop > 0.5 ? wn.contact : Bt.contact,
          wt = Mo,
          po = X != null ? fr(Pe, W, X, c, f, l) : dr(Pe, W, c, Mo)
        if (
          (po &&
            ((wt = lerp(wt, 1, po.weight)),
            (Gt = lerp(Gt, po.angle, po.weight)),
            (to = lerp(to, po.yaw, po.weight)),
            (gs = !1)),
          !A.hunt && oe && _t && Bo === 1 && ((c.z += D * 0.135), (c.x -= D * 0.106)),
          !A.hunt && oe && !(_t && Bo === 1))
        ) {
          let Ze = _t ? -0.14 : Bo > 0 ? 0.056 : 0.155,
            oo = clamp((Z + 0.34 - Ze) / 0.39),
            vn = Math.sin(oo * Math.PI)
          ;((c.y += vn * 0.23),
            (c.z += 0.32 * Math.sin(TAU * (oo - 0.5))),
            (wt = Math.max(wt, vn)),
            (Gt = 0.42 * vn))
        }
        if (B === 'overrun' && W && Z >= 0) {
          let Ze = smoothStep((Z - (_t ? 0.015 : 0.16)) / (_t ? 0.198 : 0.22))
          ;((c.z += (_t ? 0.13 : -0.157) * Math.sin(Math.PI * Ze)),
            _t || (c.y += 0.123 * Math.sin(Math.PI * Ze) ** 2))
        }
        let Vi = gs && Mo > 0.18 && c.y < lo + 0.051
        if (
          (M(Pe, j, Vi, Mo),
          j.y < 0.2 && c.y < lo - 0.002 && (c.y = lo),
          wt < 0.001 && !We.weight && c.distanceToSquared(hs.raw) < 1e-6 && f.lengthSq() < 1e-5)
        )
          continue
        let fo = Pe.previousStep ? 1 - smoothStep((W?.elapsed ?? R?.time ?? A.endAge) / 0.16) : 0
        if (
          (fo > 0
            ? (c.lerp(Pe.previousStep.goal, fo),
              (wt = lerp(wt, 1, fo)),
              (Gt = lerp(Gt, Pe.previousStep.angle, fo)),
              (to = lerp(to, Pe.previousStep.yaw, fo)))
            : (Pe.previousStep = null),
          We.weight)
        ) {
          ;((Bt.angle = Gt), (Bt.yaw = to))
          let Ze = p.step(Pe, j, c, Bt)
          ;((wt = lerp(wt, 1, Ze)), (Gt = Bt.angle), (to = Bt.yaw))
        }
        Pe.solve(c, wt, Gt, to, ie > 0.2 && !fo, f)
      }
    }
    if (
      (((!O && C.motion === 'pounce') || (C.motion === 'leap' && !W)) &&
        (t.base.node.position.z += Gc(C.time * 24)),
      C.motion === 'tumble')
    ) {
      let Be = C.time * 24,
        pt = Be < 64 ? zr(Rc, Be) : zr(Bc, Be - 64)
      t.base.node.position.y += pt + 0.095 * yt(Be, 6.6, 8.4, 12.8) + 0.035 * yt(Be, 64, 68, 72)
    }
    if (R?.drop) {
      let Be = clamp(Math.sqrt((2 * R.drop) / 22), 0.16, 0.52),
        pt = 1 - clamp(R.time / Be) ** 2
      t.base.node.position.y += R.drop * pt
    }
    ;(n.updateMatrixWorld(!0), s.update(F, A), a.update(F, A))
  }
  return {
    restore: P,
    reset: V,
    update: k,
    maul: r,
  }
}
var En = new Set(['idle', 'walk', 'run'])
function Dc(n, e) {
  let o = new Map()
  for (let t of ['claw', 'pounce', 'lock02']) {
    let r = e.get(t).getClip(),
      a = r.tracks.filter((s) => !s.name.startsWith('Lock_'))
    o.set(t, n.clipAction(new Os(t, r.duration, a)))
  }
  return (
    o.set('clawRight', n.clipAction(Ar(o.get('claw').getClip()))),
    o.set('counteredRight', n.clipAction(Ar(e.get('countered').getClip()))),
    o
  )
}
function Ar(n) {
  let e = n.clone()
  for (let o of e.tracks) {
    if (/^(Silk|Thread|Tail)_/.test(o.name)) continue
    o.name = o.name.replace(/(_[FH]?)([LR])\./, (r, a, s) => a + (s === 'L' ? 'R.' : 'L.'))
    let t = o.values
    if (o.name.endsWith('.position')) for (let r = 0; r < t.length; r += 3) t[r] *= -1
    else if (o.name.endsWith('.quaternion'))
      for (let r = 0; r < t.length; r += 4) ((t[r + 1] *= -1), (t[r + 2] *= -1))
  }
  return e
}
function Ec() {
  let e = new Uint8Array(65536)
  for (let r = 0; r < 16384; r++) {
    let a = ((r % 128) + 0.5) / 128 - 0.5,
      s = (Math.floor(r / 128) + 0.5) / 128 - 0.5,
      i = Math.hypot(a, s) * 0.51,
      p = Math.atan2(s, a),
      l = 0.7 + 0.18 * Math.cos(p * 7) + 0.12 * Math.cos(p * 23),
      h = Math.exp(-(((i - 0.114) / 0.006) ** 2)),
      d = Math.exp(-Math.max(0, i - 0.114) * 33) * l,
      g = ze.smoothstep(i, 0.104, 0.113)
    e.set([255, 90 + 125 * h, 12 + 97 * h, Math.min(255, (255 * h + 127 * d) * g)], r * 4)
  }
  let o = new Mt(e, 128, 128)
  ;((o.magFilter = vt), (o.minFilter = Dt), (o.generateMipmaps = !0), (o.needsUpdate = !0))
  let t = new Is(
    new js({
      map: o,
      transparent: !0,
      blending: De,
      depthWrite: !1,
      color: new le(2.65, 2.34, 1.67),
    }),
  )
  return (t.scale.setScalar(0.51), t)
}
async function Vr(n = new Js(), e = !1) {
  let [{ scene: o, animations: t }, r] = await Promise.all([
      zo('app/bosses/lion/lion', n),
      e ? zo('app/bosses/lion/base', n) : null,
    ]),
    a = o.getObjectByName('Eclipse'),
    s
  o.traverse((M) => {
    if (
      M.isSkinnedMesh &&
      ((M.frustumCulled = !1),
      (M.castShadow = M.receiveShadow = !0),
      M.material.name === 'Sable'
        ? (M.material.color.setRGB(1.74, 1.81, 2.03),
          (M.material.roughness = 0.52),
          (M.material.onBeforeCompile = (k) => {
            k.fragmentShader = k.fragmentShader.replace(
              '#include <opaque_fragment>',
              `
          float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
          vec3 sheen = mix(vec3(.029,.045,.086),vec3(.238,.112,.043),smoothstep(-.6,.83,normal.y-normal.x*.64));
          outgoingLight += sheen * edge + vec3(.004,.003,.004);
          #include <opaque_fragment>
        `,
            )
          }))
        : (M.material.name === 'Gold' || M.material.name === 'Silk') &&
          (M.material.name === 'Silk' && (s = M),
          M.material.color.multiplyScalar(1.26),
          M.material.emissive.setRGB(0.098, 0.041, 0.004)),
      M.material.name === 'Eclipse' || M.material.name === 'Eye')
    ) {
      let k = M.material.name === 'Eye',
        F = k ? new le(2.2, 1.9, 1.6) : new le(591114)
      ;(M.material.dispose(),
        (M.material = new He({
          name: M.material.name,
          color: F,
          vertexColors: k,
          side: be,
        })))
    }
  })
  let i = Ec()
  a.add(i)
  let p = r && ir(o, r),
    l = Pr(o, t, !!p),
    h = p?.grip ?? l.maul.grip,
    d = t.find((M) => M.name === 'lock10')
  d.tracks = d.tracks.filter((M) => M.name !== 'Root.quaternion')
  let g = new go(o),
    m = new Map(t.map((M) => [M.name, g.clipAction(M)])),
    c = Dc(g, m),
    f = Array.from(
      {
        length: 48,
      },
      (M, k) => o.getObjectByName('Lock_' + String(k + 1).padStart(2, '0')),
    ),
    y = new Map(),
    v,
    u,
    w,
    b,
    x
  function T(M) {
    let k = f[M - 1]
    !k || y.has(k) || (y.set(k, k.scale.clone()), k.scale.setScalar(1e-4))
  }
  function S() {
    for (let [M, k] of y) M.scale.copy(k)
  }
  function z() {
    ;(p?.reset(),
      l.reset(),
      S(),
      y.clear(),
      g.stopAllAction(),
      (u = v = void 0),
      (i.material.rotation = 0),
      P(0))
  }
  function P(M, k = 'idle', F, A) {
    if (((s.visible = !A?.profile || y.size < f.length), p && (A?.phase === 'victory' || k === 'defeat'))) {
      ;((x = A?.phase === 'victory' ? Math.max(A.endAge, F ?? 0) : (F ?? x + M)), p.collapse(x, A))
      return
    }
    ;((x = 0), p?.restore(), l.restore(), S())
    let C =
      p && an(A)
        ? {
            motion: 'idle',
            time: A.boss.motionTime,
          }
        : A
          ? Sr(A.boss, A.attack, A.path, m)
          : {
              motion: k,
              time: F,
            }
    ;((k = C.motion), (F = C.time))
    let j = A?.hunt && (A.attack ?? A.hunt.last),
      W = j?.side < 0 && (k === 'claw' || k === 'countered'),
      _ = (j && c.get(W ? k + 'Right' : k)) || m.get(k) || m.get('idle')
    v !== _ &&
      (u?.stop(),
      (u = v),
      (v = _.reset().setEffectiveWeight(1).play()),
      (v.paused = !0),
      (w = u ? 0 : 1),
      (b = 0))
    let L = v.getClip().duration
    if (((b = Math.max(0, F ?? b + M)), (v.time = En.has(v.getClip().name) ? b % L : Math.min(b, L)), u)) {
      let R = u.getClip()
      u.time = En.has(R.name) ? (u.time + M) % R.duration : Math.min(u.time + M, R.duration)
      let G = k === 'idle' ? 0.26 : k === 'tumble' ? 0.1 : En.has(R.name) ? 0.166 : 0.154
      w = Math.min(1, w + M / G)
      let Y = ze.smoothstep(w, 0, 1)
      ;(u.setEffectiveWeight(1 - Y), v.setEffectiveWeight(Y), w === 1 && (u.stop(), (u = void 0)))
    }
    g.update(0)
    for (let [R, G] of y) (G.copy(R.scale), R.scale.setScalar(1e-4))
    ;(A && l.update(M, A, C),
      p?.update(M, A, k, b),
      p || (A || o.updateMatrixWorld(!0), l.maul.track()),
      (i.material.rotation += M * 0.38))
  }
  function V() {
    ;(p?.dispose(),
      l.reset(),
      g.stopAllAction(),
      g.uncacheRoot(o),
      o.traverse((M) => {
        M.isSkinnedMesh && (M.geometry.dispose(), M.material.dispose(), M.skeleton.dispose())
      }),
      i.material.map.dispose(),
      i.material.dispose())
  }
  return (
    P(0),
    {
      root: o,
      orb: a,
      grip: h,
      update: P,
      spend: T,
      reset: z,
      dispose: V,
      runClip: m.get('run').getClip(),
    }
  )
}
function Cr(n) {
  let e = n?.shade
  return e
    ? {
        heat: ze.smoothstep(n.elapsed - n.wind, -0.45, 0.06),
        reaches: (o) => !Xt(e, o) && !Xt(n.cover, o),
      }
    : null
}
var On = (n) => !!((n?.key === 'totality' || n?.flood) && n.resolved)
function Fr(n, e) {
  if (n.profile && n.phase === 'exposed') return 0.62
  let { attack: o } = n
  if (o?.key === 'black-noon' || o?.key === 'duskfall') return 0.93
  if (On(o)) return 0.52
  let t = n.phase === 'fight' && (!n.hunt || n.integrated) ? 0.19 : 0
  return Math.max(t + e * 0.6, o?.resolved && Oa(o) ? 0.54 : 0)
}
var Yn = `
  vec3 flame(float kind,float move) {
    if(kind==1.) return vec3(.024,.69,1.28);
    if(kind==2.) return vec3(1.55,.73,.023);
    if(kind==3.) return vec3(.21,1.17,.76);
    if(move<7.) return vec3(1.41,.135,.012);
    if(move<13.) return vec3(1.53,.295,.021);
    if(move<19.) return vec3(1.3,.07,.108);
    if(move<25.) return vec3(1.48,.181,.016);
    if(move<31.) return vec3(.65,.059,1.47);
    if(move<37.) return vec3(1.47,.282,.074);
    if(move==41. || move==44. || move==47.) return vec3(.41,.127,1.49);
    return vec3(1.38,.048,.275);
  }
  vec3 core(float kind,float move) {
    if(kind==1.) return vec3(.63,1.25,1.55);
    if(kind==2.) return vec3(1.52,1.26,.66);
    if(kind==3.) return vec3(.74,1.42,1.29);
    if(move>=37. || (move>=26. && move<=30.)) return vec3(1.51,.73,1.28);
    return vec3(1.54,.84,.31);
  }
`,
  ln = 144,
  _r = 64,
  Oc = ({ radius: n }) =>
    Yn +
    `
  attribute vec4 origin, bounds, state;
  varying vec2 coord;
  varying vec3 emission;
  varying float opacity, shard;

  vec4 seed(float id) {
    vec4 n=fract((id+.23)*vec4(.1031,.103,.0973,.1099));
    n+=dot(n,n.wzxy+33.33);
    return fract((n.xxyz+n.yzzw)*n.zywx);
  }
  void main(){
    float index=mod(float(gl_InstanceID),${ln}.);
    vec4 rnd=seed(index+state.y*11.+bounds.w*37.);
    bool arc=bounds.z>0.;
    float lengthEdge=arc?2.*bounds.x*bounds.z:2.*bounds.y;
    float amount=ceil(clamp(lengthEdge*4.5,27.,${ln}.));
    bool burst=state.w>0.;
    float power=abs(state.w);
    float duration=.44+.39*rnd.x;
    float f=burst ? clamp((state.z-rnd.z*.05)/duration,0.,1.) : fract(state.z*(.72+rnd.x*.63)+rnd.z);
    if(index>=amount || f<=.0001 || f>=.9999){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float pos=(index+rnd.y)/amount;
    float spread=6.283185*rnd.w;
    float angle=arc?(pos*2.-1.)*bounds.z:0.;
    vec2 radial=vec2(sin(angle),cos(angle));
    vec2 tangent=vec2(radial.y,-radial.x);
    vec2 edge=arc?radial*bounds.x:vec2(sign(rnd.z-.5)*bounds.x,pos*bounds.y);
    if(!arc) {
      radial=vec2(sign(rnd.z-.5),0.);
      tangent=vec2(0.,1.);
    }
    float h;
    vec2 lateral;
    vec2 velocity;
    float lift;
    if(burst){
      float peak=(.51+2.34*rnd.w)*power;
      h=4.*peak*f*(1.-f);
      lift=4.*peak*(1.-2.*f);
      velocity=radial*(rnd.x*2.9-.77)+tangent*(rnd.y-.5)*3.65;
      lateral=velocity*f;
    } else {
      float twist=f*4.6+spread;
      lift=power*(.36+1.41*rnd.x);
      h=lift*f;
      velocity=tangent*(.63+rnd.w)-radial*sin(twist)*.67;
      lateral=tangent*(.63+rnd.w)*f+radial*cos(twist)*(.068+.17*f);
    }
    mat2 rot=mat2(origin.w,-origin.z,origin.z,origin.w);
    vec2 ground=origin.xy+rot*(edge+lateral);
    if(dot(ground,ground)>${(n + 0.6) ** 2}){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec4 eye=viewMatrix*vec4(ground.x,.06+h,ground.y,1.);
    vec2 delta=rot*velocity;
    vec2 dir=(mat3(viewMatrix)*vec3(delta.x,lift,delta.y)).xy;
    float speed=length(dir);
    dir/=max(.001,speed);
    vec2 perp=vec2(dir.y,-dir.x);
    shard=step(.8,rnd.y);
    float size=(.025+.041*rnd.z)*(1.+shard*.82)*(.8+.2*sin(spread+f*18.));
    float trail=burst ? .073+speed*.036 : .044+speed*.055;
    eye.xy+=perp*position.x*size+dir*position.y*trail;
    coord=position.xy;
    emission=mix(flame(state.x,state.y),core(state.x,state.y),rnd.x*.72);
    opacity=smoothstep(.1,1.56,-eye.z)*sin(3.141592*f)*(burst?1.26:.84);
    gl_Position=projectionMatrix*eye;
  }
`,
  Yc = `
  varying vec2 coord;
  varying vec3 emission;
  varying float opacity, shard;
  void main(){
    vec2 p=abs(coord);
    float d=mix(p.x*1.82+p.y*.89,p.x+p.y,shard);
    float coal=1.-smoothstep(.07,.62,d);
    float glow=1.-smoothstep(.09,1.,dot(p,p));
    float slash=shard*(1.-smoothstep(.34,.38,d));
    vec3 c=emission*(.81+.19*glow)+vec3(.84,.75,.57)*coal;
    gl_FragColor=vec4(c,opacity*(.19*glow+.72*coal+.54*slash));
    #include <colorspace_fragment>
  }
`
function jr(n, e) {
  let o = new nt(),
    t = new ge(2, 2)
  ;(o.setIndex(t.index), o.setAttribute('position', t.attributes.position))
  function r(y) {
    let v = new kt(new Float32Array(_r * 4), 4, !1, ln)
    return (o.setAttribute(y, v.setUsage(Re)), v)
  }
  let a = r('origin'),
    s = r('bounds'),
    i = r('state'),
    p = new de(
      o,
      new ue({
        uniforms: {
          arenaRadius: {
            value: e.radius,
          },
        },
        vertexShader: Oc(e),
        fragmentShader: Yc,
        transparent: !0,
        blending: De,
        depthWrite: !1,
        side: be,
        forceSinglePass: !0,
      }),
    )
  ;((p.name = 'Lion \xB7 fire showers'),
    (p.frustumCulled = !1),
    (p.visible = !1),
    (p.renderOrder = 6),
    n.add(p))
  let l,
    h = 0,
    d = 0,
    g = 0,
    m = new Set(),
    c = []
  function f(y, v, u, w, b, x) {
    if (d >= _r) return
    let { x: T, z: S, yaw: z = 0 } = y
    ;(a.setXYZW(d, T, S, Math.sin(z), Math.cos(z)),
      y.shape === 'arc'
        ? s.setXYZW(d, y.outer, y.inner ?? 0, y.arc ?? Math.PI, x)
        : s.setXYZW(d, y.width, y.length, 0, x),
      i.setXYZW(d, v, u, w, b),
      d++)
  }
  return {
    begin(y, v) {
      ;(v < h && (c.length = 0), (v < h || l !== y) && m.clear(), (l = y), (h = v), (g = d = 0))
    },
    add(y, v, u) {
      let w = v === 1 ? 0.29 : Math.min(1.37, 0.51 + u * 0.27)
      ;(f(y, v, l.id, l.elapsed, -Math.min(2.4, u), g),
        y.active &&
          !m.has(g) &&
          (m.add(g),
          c.push({
            zone: {
              ...y,
            },
            kind: v,
            id: l.id,
            born: h,
            power: w,
            edge: g,
          })),
        g++)
    },
    flush() {
      for (; c.length && h - c[0].born > 0.89;) c.shift()
      for (let y of c) f(y.zone, y.kind, y.id, h - y.born, y.power, y.edge)
      ;((p.visible = d > 0),
        (o.instanceCount = d * ln),
        d && (a.needsUpdate = s.needsUpdate = i.needsUpdate = !0))
    },
  }
}
var Xc = `
  uniform float seconds, progress;
  attribute vec4 origin;
  attribute vec4 bounds;
  attribute vec4 state;
  varying vec2 local;
  varying vec2 floorPoint;
  varying vec4 shape;
  varying vec4 phase;

  void main() {
    shape = bounds;
    phase = state;
    bool roundEdge = shape.z > 0.;
    float halfLength = shape.y * .5;
    float height = .032;
    #ifdef WALL
      local = uv;
      height = mix(height,phase.z,uv.y);
      float angle = position.x * shape.z;
      local.x *= roundEdge ? 2.*shape.z*shape.x : shape.y;
      vec2 normalEdge = roundEdge ? vec2(sin(angle),cos(angle)) : vec2(1.,0.);
      vec2 p = roundEdge ? normalEdge*shape.x : vec2(shape.w,uv.x*shape.y);
      float stream = local.x*1.54 - seconds*3.74 - uv.y*3.9;
      float drift = sin(stream)+.38*sin(stream*2.2+uv.y*6.);
      float plume = uv.y*min(1.,phase.z)*(.13+.16*progress);
      p += normalEdge*plume*drift;
      height *= 1.+uv.y*.11*sin(local.x*2.28+seconds*5.2)*step(.51,phase.z);
    #else
      vec2 p = roundEdge ? position.xy*(shape.x+.58) : position.xy*vec2(shape.x+.58,halfLength+.58)+vec2(0.,halfLength);
      local = p;
    #endif
    floorPoint = origin.xy + mat2(origin.w,-origin.z,origin.z,origin.w) * p;
    gl_Position = projectionMatrix * viewMatrix * vec4(floorPoint.x,height,floorPoint.y,1.);
  }
`,
  Te = `
  float ember(vec2 p) {
    vec3 n=fract(p.xyx*vec3(.1031,.103,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float wind(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(ember(i),ember(i+vec2(1.,0.)),f.x),
               mix(ember(i+vec2(0.,1.)),ember(i+1.),f.x),f.y);
  }
  float wisp(float d,float width) {
    float aa=clamp(fwidth(d),.003,.14);
    return (1.-smoothstep(width*.42,width+aa,abs(d)))*min(1.,1.65*width/aa);
  }
`,
  Xn = `
  const vec3 mint=vec3(.052,1.25,.39);
  float inward(float edge,float travel){
    float wing=abs(fract(travel*.62)-.5);
    return wisp(edge+.51-1.84*wing,.059)*(1.-smoothstep(.155,.2,wing));
  }
`,
  qr =
    Te +
    Yn +
    `
  uniform float moveId, progress, seconds, release;
  varying vec2 local;
  varying vec2 floorPoint;
  varying vec4 shape;
  varying vec4 phase;

  vec3 tint() { return flame(phase.x,moveId); }
  vec3 peak() { return core(phase.x,moveId); }
`,
  Nc = ({ radius: n }) =>
    qr +
    Xn +
    `
  uniform sampler2D marble;
  float split(vec2 p){
    vec2 cell=floor(p), v=fract(p);
    vec2 nearest=vec2(4.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 n=vec2(float(x),float(y));
      vec2 jitter=vec2(ember(cell+n),ember(cell+n+57.3))-.5;
      vec2 delta=n+.5+.79*jitter-v;
      float q=dot(delta,delta);
      nearest=vec2(min(nearest.x,q),min(nearest.y,max(nearest.x,q)));
    }
    return nearest.y-nearest.x;
  }

  vec2 seal(float r,float a,float edge,float grain){
    float outer=max(.01,shape.x);
    float girth=max(.001,shape.x-shape.y);
    float radius=r/outer;
    float charge=progress*progress;
    float count=moveId<13.?8.:(moveId<25.?12.:16.);
    float spin=moveId<26.?1.:-1.;
    float phaseAngle=a+spin*(.36*seconds+.61*charge);
    float petal=abs(fract(phaseAngle*count*.159155+.5)-.5)*2.;
    float scar=abs(edge+.31+.19*petal);
    float filigree=wisp(scar,.022)+.7*wisp(edge+.18,.018);
    float ring=wisp(edge+.67,.014);
    float crest=1.-smoothstep(.38,.44,petal);
    float compass=max(0.,1.-abs(edge+.42)*2.);
    float ray=wisp(petal*r,.043)*compass;
    float diamond=abs(edge+.41)+petal*.48;
    float ornament=filigree+ring*crest+ray+wisp(diamond-.16,.024);
    float sector=a*count*.5+spin*(r*1.84-seconds*2.73)+grain*.63;
    float helix=wisp(sin(sector),.057)*smoothstep(.13,.52,radius);
    float countdown=wisp(r-(shape.y+girth*(1.-charge)),.045);
    float breath=pow(.5+.5*cos(sector),4.)*smoothstep(.08,.6,radius);
    float space=smoothstep(.61,1.48,girth);
    return vec2(space*(ornament+.54*helix+.81*countdown),breath*space);
  }

  vec2 current(float edge,float grain){
    float speed=moveId==20.?-1.:1.;
    float dash=local.y-speed*seconds*4.4;
    float wing=abs(local.x);
    float taper=smoothstep(.31,1.02,shape.x);
    float wave=abs(fract((dash+wing*.64)*.55)-.5);
    float flight=wisp(wave-.12,.022)*(1.-smoothstep(.09,.63,wing))*taper;
    float rip=.38*grain+.22*sin(dash*2.1)+.09*sin(dash*4.7);
    float braid=wisp(edge+.23+rip*.46,.025)+.72*wisp(edge+.15,.016);
    float tooth=wisp(fract(dash*.77+wing*.83)-.5,.028)*exp(abs(min(0.,edge))*-2.4);
    float tail=pow(.5+.5*cos(dash*2.3+wing*2.6+grain),4.);
    return vec2(.77*braid+.82*tooth+flight,.78*tail);
  }

  float pad(vec2 p, vec2 center, vec2 span){
    return 1.-smoothstep(.68,1.09,length((p-center)/span));
  }
  void main(){
    if(dot(floorPoint,floorPoint)>${(n + 0.024) ** 2}) discard;
    bool roundEdge=shape.z>0.;
    float r=length(local);
    float a=atan(local.x,local.y+.000001);
    float edge=max(abs(local.x)-shape.x,max(-local.y,local.y-shape.y));
    if(roundEdge){
      edge=r-shape.x;
      if(shape.y>0.)edge=max(edge,shape.y-r);
      if(shape.z<3.14159)edge=max(edge,(abs(a)-shape.z)*r);
    }
    if(edge>.49)discard;
    float inside=1.-smoothstep(-.043,.028,edge);
    float line=wisp(edge,.029);
    float halo=exp(-abs(edge)*8.);
    float q=roundEdge?r:local.y;
    float travel=roundEdge?a*shape.x:local.y;
    vec2 rock=floorPoint;
    float grain=texture2D(marble,rock*.25).r;
    float broad=wind(rock*.79+moveId);
    float vein=wind(rock*4.41+grain*.43);
    float rough=.67*broad+.33*vein;
    float flash=phase.y*exp(-release*5.7);
    float incandescence=smoothstep(.46,.99,progress);
    float onset=.36+.64*smoothstep(0.,.13,progress);
    float rush=wind(vec2(travel*1.36-11.*seconds,moveId));
    float runner=smoothstep(.57,.98,rush);
    float thread=wisp(edge+.058+(rough-.48)*.29+(grain-.64)*.11,.014);
    float heat=onset*(.21+.49*incandescence+.29*phase.y+.56*flash);
    float branch=0.;
    float broken=0.;
    if(inside>.0 && phase.x<2.5){
      vec2 warp=vec2(broad+.33*vein,.26*grain+.17*vein);
      float shear=split(rock*1.23+warp*.68);
      float lead=clamp(q/(roundEdge?max(shape.x,.01):max(shape.y,.01)),0.,1.);
      float spread=incandescence*.46+progress*.68+.37*phase.y;
      float fill=smoothstep(-.1,.23,spread-lead*.66-.53*broad);
      float crack=(1.-smoothstep(.006,.043+flash*.043,shear))*fill;
      float hairline=(1.-smoothstep(.007,.034,abs(vein-.55)))*smoothstep(.5,.92,broad);
      branch=inside*(crack*(.27+.73*vein)+hairline*fill*.57);
      broken=inside*(1.-smoothstep(.013,.132,shear))*fill;
    }
    float scorch=inside*(.14+.13*progress+.079*phase.y)*(.41+rough);
    float undercut=wisp(edge+.024,.063)*.49;
    vec3 surface=mix(vec3(.047,.013,.008),vec3(.23,.057,.023),rough);
    if(phase.x==1.)surface=vec3(.011,.047,.075);
    vec3 fire=tint();
    vec3 hot=mix(peak(),vec3(1.59,1.49,1.31),flash);
    vec2 sigil=roundEdge ? seal(r,a,edge,broad) : current(edge,broad);
    float pulse=inside*sigil.x*onset*(.4+.38*progress+.34*phase.y);
    float corona=inside*sigil.y*(.41+.59*rough)*(.25+.46*incandescence);
    float lip=exp(-abs(edge)*3.9);
    surface=mix(surface,fire*.067,.51);
    if((moveId>=26. && moveId<=30.) || moveId>=37.)surface=vec3(.023,.005,.042)*(.63+rough);
    float energy=onset*(line*(.6+.3*rough+.74*runner)+thread*(.32+.61*runner));
    energy+=branch*heat*(.85+flash*.47)+halo*heat*(.16+.35*runner);
    energy+=pulse+corona*.31+lip*(.12+.19*incandescence);
    float amber=inside*(.13+.39*flash)*heat*rough;
    vec3 c=mix(surface,fire,clamp(energy+amber,0.,1.));
    c+=hot*(max(0.,energy-.61)+flash*.38*inside*rough);
    c+=hot*(pulse*.38+lip*runner*.41);
    float opacity=scorch+onset*(.31*halo+undercut)+energy*.64+broken*.21+corona*.21;
    opacity+=inside*(.083+.076*progress);
    if(phase.x==2.){
      float glint=wisp(edge+.093,.036);
      c+=hot*glint;
      opacity+=glint;
    }
    if(phase.x==3.) {
      float across=abs(local.x)-shape.x;
      float path=roundEdge || across>max(-local.y,local.y-shape.y)?travel:local.x;
      float arrow=inward(edge,path);
      c=vec3(.004,.085,.037)+mint*(line+.33*halo+arrow)+peak()*.28*runner*line;
      opacity=.57*inside+line*.91+halo*.21+arrow;
    }
    if(phase.x==4.) {
      float dash=1.-smoothstep(.24,.34,abs(fract(travel*1.47)-.5));
      c=vec3(.94,.78,.57);
      opacity=(.72*line+.25*halo)*dash;
    }
    if(moveId==8.){
      vec2 p=vec2(abs(local.x),local.y)/shape.x;
      float paw=pad(p,vec2(0.,-.18),vec2(.41,.26))
        +pad(p,vec2(.23,-.32),vec2(.23,.22))
        +pad(p,vec2(.16,.021),vec2(.2,.21))
        +pad(p,vec2(.166,.524),vec2(.143,.217))
        +pad(p,vec2(.48,.291),vec2(.15,.204));
      paw=min(1.,paw)*onset*(1.-flash);
      c=mix(c,vec3(.024,.011,.014),paw);
      opacity+=paw*.41;
    }
    if(moveId==29.){
      float mirror=1.-smoothstep(.32,.46,r);
      c=mix(c,vec3(.009,.012,.045)+wisp(r-.39,.015),mirror);
      opacity+=mirror*.53;
    }
    if(moveId==15.){
      float hand=wisp((a-mix(-shape.z,shape.z,progress))*r,.082)*inside;
      c=mix(c,vec3(.031,.018,.042),hand);
      opacity+=hand*.76;
    }
    gl_FragColor=vec4(c,min(.975,opacity));
    #include <colorspace_fragment>
  }
`,
  Qc = ({ radius: n }) =>
    qr +
    `
  void main() {
    if(dot(floorPoint,floorPoint)>${(n + 0.024) ** 2}) discard;
    float h=local.y;
    float x=local.x+moveId;
    float drift=x-seconds*2.75;
    float flash=phase.y*exp(-release*4.3);
    float lit=.33+.31*smoothstep(.18,.95,progress)+phase.y*.26+flash*.54;
    float warp=wind(vec2(drift*.89,h*1.43-seconds*2.8));
    float blend=wind(vec2(x*3.7+warp*2.2,h*4.7-seconds*4.3));
    float pulse=wind(vec2(x*.63-seconds*8.3,h*1.47+moveId));
    float fireline=x*1.31+.34*sin(drift*2.2)+h*(1.6*warp+.42*cos(x*1.4+seconds*3.6));
    float volume=wind(vec2(fireline,2.6*h-seconds*3.74));
    float lace=wind(vec2(fireline*3.7+volume*2.4,5.1*h-seconds*6.5));
    float tongue=.09+.42*warp+.32*volume+.19*lace;
    float hot=1.-smoothstep(tongue-.29,tongue+.04,h);
    float silk=wisp(h-.52*warp-.19*blend,.018)+.7*wisp(h-.32*warp+.11*blend,.026);
    float base=exp(-h*7.);
    float licks=pow(max(0.,blend*.44+volume*.59),3.)*hot;
    float sparks=pow(pulse,7.)*silk;
    float tilt=x*1.44+12.7*h-seconds*7.1+warp*2.;
    float spin=sin(tilt);
    float first=wisp(spin,.069);
    float veil=exp(-abs(spin)*3.1);
    float helix=(first+.41*veil)*smoothstep(.09,.78,pulse)*(1.-smoothstep(.62,.96,h));
    float edge=wisp(h-tongue+.13,.019)*smoothstep(.28,.68,volume);
    float streak=helix+silk*.44+edge*.79;
    float density=.76*base+.53*hot*volume+licks+.57*streak+sparks*1.4;
    vec3 light=tint();
    vec3 c=mix(light*.23,light,smoothstep(.02,.61,density));
    c+=peak()*(.63*base+.62*streak+.47*licks+.32*flash*hot);
    float alpha=lit*density;
    if(phase.x==1.) {
      float wing=abs(fract(local.x*.53)-.5);
      float tip=h+3.17*wing;
      float arrows=(wisp(tip-.45,.075)+wisp(tip-.865,.075))*(1.-smoothstep(.1,.132,wing));
      c=mix(c,vec3(.49,1.12,1.57),arrows);
      alpha+=arrows;
    } else {
      float spacing=moveId==41. ? .86 : .53;
      float rib=wisp(fract(local.x*spacing)-.5,.023);
      c+=peak()*.65*rib;
      alpha*=1.-.54*smoothstep(.17,.6,h);
      alpha+=rib*(.36+.34*lit);
    }
    alpha*=1.-smoothstep(.86,1.,h);
    gl_FragColor=vec4(c,min(.93,alpha)*smoothstep(.63,2.4,distance(cameraPosition.xz,floorPoint)));
    #include <colorspace_fragment>
  }
`
function Ir(n, e, o, t) {
  let r = t ? 64 : 32,
    a = new nt(),
    s = new ge(2, 2, t ? 112 : 1, t ? 8 : 1)
  a.setIndex(s.index)
  for (let h of ['position', 'uv']) a.setAttribute(h, s.attributes[h])
  let i = ['origin', 'bounds', 'state'].map((h) => {
      let d = new kt(new Float32Array(r * 4), 4)
      return (d.setUsage(Re), a.setAttribute(h, d), d)
    }),
    p = new de(
      a,
      new ue({
        uniforms: o,
        defines: t
          ? {
              WALL: 1,
            }
          : {},
        vertexShader: Xc,
        fragmentShader: t ? Qc(e) : Nc(e),
        transparent: !0,
        side: be,
        depthWrite: !1,
        forceSinglePass: !0,
      }),
    )
  ;((p.name = t ? 'Lion \xB7 moving edges' : 'Lion \xB7 threat outlines'),
    (p.renderOrder = t ? 5 : 3),
    (p.frustumCulled = !1),
    n.add(p))
  let l = 0
  return {
    add(h, d, g = 0, m = 0) {
      let { x: c, z: f, yaw: y = 0, active: v = !1 } = h
      ;(i[0].setXYZW(l, c, f, Math.sin(y), Math.cos(y)),
        h.shape === 'arc'
          ? i[1].setXYZW(l, h.outer, h.inner ?? 0, h.arc ?? Math.PI, 0)
          : i[1].setXYZW(l, h.width, h.length, 0, m),
        i[2].setXYZW(l, d, Number(v), g, 0),
        l++)
    },
    flush() {
      if (((a.instanceCount = l), (p.visible = l > 0), l)) for (let h of i) h.needsUpdate = !0
      l = 0
    },
  }
}
var Wr = {
    high: 0,
    low: 1,
    gold: 2,
    safe: 3,
    guide: 4,
  },
  Zc = new Map([
    ['snare', 0.89],
    ['thunderhead', 2.8],
    ['molt', 2.1],
    ['red-wind', 2.82],
    ['shadow-bite', 1.63],
    ['meridian', 4.6],
    ['compass-rose', 3.3],
    ['needles-eye', 2.1],
    ['halo', 2.6],
    ['scissors', 4.22],
    ['glass-house', 3.57],
    ['pinwheel', 2.7],
    ['last-breath', 2.47],
  ])
function Nn({ radius: n }, e, o) {
  if (e.sunMarks)
    for (let r of e.sunMarks) {
      let a = la(r, e.elapsed)
      a && o(a)
    }
  if (e.zones) {
    if (e.key === 'fault-line') {
      let r = 0
      for (; r < e.zones.length;) {
        let a = e.zones[r],
          s = r + 1
        for (; s < e.zones.length && e.zones[s].active === a.active;) s++
        let { x: i, z: p, yaw: l, width: h, kind: d, shape: g, active: m } = a
        ;(o({
          x: i,
          z: p,
          yaw: l,
          width: h,
          kind: d,
          shape: g,
          active: m,
          length: a.length * (s - r),
        }),
          (r = s))
      }
      return
    }
    for (let r of e.zones) r.kind !== 'flood' && o(r)
    return
  }
  let t = e.resolved
  if (e.track) {
    if (
      (o({
        ...e.track,
        shape: 'strip',
        width: e.reach,
        kind: 'high',
        active: t,
      }),
      e.key === 'black-noon' && !t)
    ) {
      let { x: r, z: a, yaw: s } = e.track,
        i = e.wave ?? -4
      o({
        x: r + Math.sin(s) * i - Math.cos(s) * n * 2,
        z: a + Math.cos(s) * i + Math.sin(s) * n * 2,
        yaw: s + Math.PI / 2,
        length: n * 4,
        width: To.width / 2,
        shape: 'strip',
        kind: 'low',
        active: e.elapsed >= 0.81,
      })
    }
  } else
    o({
      ...(e.key === 'pounce' || e.key === 'hunt-pounce' ? e.target : e.origin),
      yaw: e.direction,
      shape: 'arc',
      outer: e.reach,
      arc: e.arc ?? Math.PI,
      kind:
        e.key === 'gold-claw' || e.key === 'hunt-swipe' ? 'gold' : e.key === 'tail-scythe' ? 'low' : 'high',
      active: t,
    })
}
function Ur(n, e) {
  let o = {
      arenaRadius: {
        value: e.radius,
      },
      progress: {
        value: 0,
      },
      seconds: {
        value: 0,
      },
      moveId: {
        value: 0,
      },
      release: {
        value: 0,
      },
      marble: {
        value: e.paving(n)?.map ?? null,
      },
    },
    t = Ir(n, e, o, !1),
    r = Ir(n, e, o, !0),
    a = jr(n, e),
    s = [],
    i = [],
    p = [],
    l = [],
    h = [s, i, p, l],
    d
  function g(m) {
    let { key: c } = d,
      f = Wr[m.kind],
      y = m.kind === 'low'
    if (
      (m.kind === 'safe'
        ? l.push(m)
        : m.active
          ? (y ? i : p).push(m)
          : y || m.kind === 'guide'
            ? t.add(m, f)
            : s.push(m),
      f >= 3 || (c === 'scissors' && m.shape === 'arc'))
    )
      return
    let v = m.shape === 'arc',
      u = Zc.get(c),
      w = Math.max(1.48, u ?? 0),
      b = m.active ? 1 : 0.19 + 0.81 * o.progress.value,
      x = y ? (c === 'tail-scythe' ? 0.38 : To.height) : Math.max(1.08, w * b)
    ;(a.add(m, f, x),
      !(c === 'fracture' && !m.active && !y) &&
        (v || u || y
          ? (r.add(m, f, x),
            c === 'halo' &&
              r.add(
                {
                  ...m,
                  outer: m.inner,
                },
                f,
                x,
              ))
          : (r.add(m, f, x, -m.width), r.add(m, f, x, m.width))))
  }
  return (m, c) => {
    if ((a.begin(m, c), m && !m.shade)) {
      ;((o.progress.value = clamp(m.elapsed / m.wind)),
        (o.seconds.value = c),
        (o.release.value = Math.max(0, m.elapsed - m.wind)),
        (o.moveId.value = m.id),
        (d = m),
        Nn(e, m, g))
      for (let f of h) {
        for (let y of f) t.add(y, Wr[y.kind])
        f.length = 0
      }
    }
    ;(t.flush(), r.flush(), a.flush())
  }
}
var Fo = 111,
  pn = 69,
  Hc = new Set([
    'red-wind',
    'black-marble',
    'false-moon',
    'orbit',
    'black-rain',
    'shadow-bite',
    'high-water',
    'moving-shelter',
    'glass-house',
    'duskfall',
    'last-breath',
    'fracture',
  ]),
  $t = new Set([
    'pounce',
    'hunt-pounce',
    'bank-shot',
    'overrun',
    'burrow',
    'compass-rose',
    'black-noon',
    'the-long-jump',
  ]),
  $c = new le(1, 0.245, 0.026),
  Jc = new le(0.427, 0.079, 1),
  Kc = new le(0.058, 0.65, 1),
  e0 = new le(1, 0.054, 0.093),
  t0 = new Set(['tail-scythe', 'black-noon', 'compass-rose']),
  o0 = new Set([
    'snare',
    'sundial',
    'skewer',
    'stone-skip',
    'fault-line',
    'broadside',
    'scissors',
    'the-long-jump',
    'glass-house',
    'gutter',
    'sun-dog',
    'duskfall',
    'pinwheel',
    'tax-of-light',
    'last-breath',
    'fracture',
  ])
function _o(n) {
  return t0.has(n) ? Kc : Hc.has(n) ? Jc : o0.has(n) ? e0 : $c
}
var n0 = new Set(['black-rain', 'duskfall', 'sunspots', 'totality', 'moving-shelter']),
  s0 = new Set(['tail-scythe', 'sundial', 'orbit', 'halo', 'pinwheel', 'false-moon', 'compass-rose'])
function Lr(n) {
  return nn(n) ? 3 : n0.has(n.key) ? 2 : s0.has(n.key) ? 1 : 0
}
function fn(n, e) {
  return n.track?.yaw ?? n.direction ?? e.yaw ?? 0
}
var a0 = `
  uniform float seconds, force, outflow, spin, span, scatter;
  uniform vec3 shoulder, crest, forward;
  uniform float gesture;
  varying vec4 flame;
  varying float distanceFade;
  vec3 samplePath(float u,float side,float tier,float phase,float fan){
    vec3 lateral=vec3(forward.z,0.,-forward.x)*side;
    float bow=sin(u*3.14159);
    float stream=phase+u*6.5-seconds*5.3;
    float a=(.12+tier*.97+u*.63+spin)*3.14159;
    float spread=.26+u*span*(1.2+.24*fan+.19*sin(stream*.68));
    float lift=sin(a)*(.53+fan*.25)+tier*.94-.34;
    float curl=sin(a*.91+phase*.27)*bow;
    vec3 start=mix(shoulder,crest,tier*.77)+lateral*(.58-tier*.24);
    vec3 p=start+lateral*(spread*(1.-.39*tier)+bow*curl*.4);
    p.y+=span*(u*lift+bow*(.45+tier*.33))+.09*bow*sin(stream*1.41);
    p+=forward*span*(.21*bow*cos(stream)-u*(.56+.51*fan)+outflow*u*u*1.42);
    p.y+=scatter*u*u*.87;
    if(gesture==1.){
      float theta=side*(.63+u*4.2+tier*1.45)+seconds*1.88;
      float reach=.35+span*(.32*bow+u*(.32+.56*fan));
      vec3 orbit=shoulder+vec3(cos(theta)*reach,.13+span*u*(.33+.74*tier),sin(theta)*reach);
      orbit.y+=sin(theta*2.+tier)*.32+outflow*1.8*u;
      p=mix(start,orbit,smoothstep(0.,.54,u));
    }else if(gesture==2.){
      float curlAngle=u*4.4+phase+seconds*1.9;
      p=start+lateral*(.41+span*u*fan*.74+.54*bow*cos(curlAngle));
      p.y+=span*(u*(.67+.8*tier)+bow*sin(curlAngle)*.16);
      p-=forward*(.85+fan)*u;
    }else if(gesture==3.){
      p=start+lateral*(.21+u*span*(.69+tier*.28)+.31*bow*sin(stream));
      p.y+=span*(bow*(.27+.41*fan)-u*(1.-tier)*.55);
      p-=forward*u*span*(.91+fan);
    }
    return p;
  }
  void main(){
    float id=float(gl_InstanceID);
    float side=mod(id,2.)*2.-1.;
    float tier=floor(id*.5)/8.;
    float phase=id*17.213+spin*3.1;
    float fan=fract(phase*.186);
    float u=mix(outflow*.41,1.,uv.x);
    vec4 p=viewMatrix*vec4(samplePath(u,side,tier,phase,fan),1.);
    vec4 next=viewMatrix*vec4(samplePath(u+.01,side,tier,phase,fan),1.);
    vec2 tangent=next.xy*p.z-p.xy*next.z;
    vec2 perp=vec2(tangent.y,-tangent.x)/max(.00001,length(tangent));
    float width=span*(.058+.129*fan)*pow(max(0.,sin(uv.x*3.141593)),.62);
    p.xy+=perp*position.y*width;
    flame=vec4(uv.x,position.y,phase,fan);
    distanceFade=smoothstep(.58,2.63,-p.z)*(.56+.44*smoothstep(2.84,5.65,-p.z));
    gl_Position=projectionMatrix*p;
  }`,
  r0 =
    Te +
    `
  uniform vec3 hue;
  uniform float seconds, force, outflow;
  varying vec4 flame;
  varying float distanceFade;
  void main(){
    float s=flame.x;
    float x=flame.y;
    float seed=flame.z;
    float along=s*4.-seconds*4.2+seed;
    float twist=wind(vec2(along,x*.89+seed));
    float jet=wind(vec2(along*1.52+twist,x*3.+twist*2.));
    float silk=wind(vec2(along*3.+jet,x*11.+twist*5.));
    float bend=x+.63*(twist-.5)+.24*(jet-.5);
    float plume=smoothstep(.14,.87,.29*twist+.44*jet+.27*silk+.27*(1.-s)-abs(bend)*.58);
    float tongue=wisp(bend+.19*(silk-.5),.021+.08*jet);
    float gilt=wisp(bend-.61*(jet-.52)-.25,.031)*(.33+silk);
    float fold=exp(-abs(bend)*4.1);
    float stroke=tongue+.59*gilt+.25*fold;
    vec3 hot=mix(vec3(1.,.59,.19),vec3(.85,.8,1.),hue.b);
    vec3 fire=hue*(plume*1.36+3.2*stroke+.94*fold)+hot*(tongue*2.6+gilt*1.4);
    vec3 body=mix(vec3(.012,.003,.029),fire,clamp(stroke+plume*.91,0.,1.));
    float envelope=smoothstep(0.,.16,s)*(1.-smoothstep(.72,1.,s))*(1.-smoothstep(.77,1.,abs(x)));
    float opacity=clamp(.91*plume+stroke+fold*.41,0.,1.)*envelope*force*distanceFade;
    gl_FragColor=vec4(body,opacity);
    #include <colorspace_fragment>
  }`
function i0(n, e) {
  let o = new ge(2, 2, 46, 1),
    t = new nt()
  ;(t.setIndex(o.index),
    t.setAttribute('position', o.attributes.position),
    t.setAttribute('uv', o.attributes.uv),
    (t.instanceCount = 18))
  let r = new ue({
      uniforms: e,
      vertexShader: a0,
      fragmentShader: r0,
      transparent: !0,
      depthWrite: !1,
      side: be,
      forceSinglePass: !0,
      toneMapped: !1,
    }),
    a = new de(t, r)
  return ((a.name = 'Solar prominences'), (a.frustumCulled = !1), (a.renderOrder = 5), n.add(a), a)
}
function c0(n, e) {
  let o = new ue({
      uniforms: e,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader:
        Te +
        `
      varying vec2 p;
      uniform float seconds, force, outflow;
      uniform vec3 hue;
      void main(){
        float r=length(p);
        if(r>1.)discard;
        float a=atan(p.y,p.x+.0001);
        vec2 radial=p/max(r,.00001);
        float eddy=wind(radial*6.+seconds*.72);
        float rays=wind(radial*29.+eddy*1.7-r*3.+seconds*1.1);
        float thread=wind(radial*66.+eddy*3.+rays*1.8-r*5.+seconds*.85);
        float rim=.183+.006*eddy;
        float d=r-rim;
        float outside=smoothstep(-.008,.002,d);
        float flare=exp(-abs(d)*7.)*(.34+2.1*rays*rays+1.7*pow(thread,4.));
        float band=wisp(d,.009);
        float bend=p.y+.026*sin(a+.96*seconds)*p.x;
        float streak=exp(-abs(bend)*94.)*pow(max(0.,1.-abs(p.x)),1.7);
        vec3 shade=hue*(flare*2.6+band*9.+streak*4.);
        shade+=vec3(1.,.76,.43)*(band*4.7+flare*.21+streak*2.3);
        float opacity=clamp(.075+flare+.72*streak+band,0.,1.)*(1.-smoothstep(.52,1.,r));
        gl_FragColor=vec4(mix(vec3(.003,.001,.008),shade,outside),force*mix(1.,opacity,outside));
        #include <colorspace_fragment>
      }`,
    }),
    t = new de(new ge(2, 2), o)
  return ((t.name = 'Crown eclipse'), (t.renderOrder = 6), n.add(t), t)
}
function Rr(n, e) {
  let o = {
      gesture: {
        value: 0,
      },
      seconds: {
        value: 0,
      },
      force: {
        value: 0,
      },
      outflow: {
        value: 0,
      },
      spin: {
        value: 0,
      },
      span: {
        value: 0,
      },
      scatter: {
        value: 0,
      },
      shoulder: {
        value: new U(),
      },
      crest: {
        value: new U(),
      },
      forward: {
        value: new U(),
      },
      hue: {
        value: new le(),
      },
    },
    t = i0(n, o),
    r = c0(n, o),
    a = new le(0.27, 0.099, 0.011),
    s = new ho(16754762, 0, 8, 2),
    i = e.root.getObjectByName('Chest'),
    p = e.root
      .getObjectsByProperty('isSkinnedMesh', !0)
      .filter((h) => ['Inlay', 'Gold', 'Silk'].includes(h.material.name))
      .map((h) => ({
        material: h.material,
        base: h.material.emissive.clone(),
        power: h.material.name === 'Silk' ? 2.6 : h.material.name === 'Inlay' ? 1.36 : 0.23,
      })),
    l = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  return (
    n.add(s),
    (h, d) => {
      let g = h.hunt && !h.integrated ? null : h.attack,
        m = g ? clamp(g.elapsed / g.wind) : 0,
        c = g ? smoothStep((g.elapsed - g.wind) / (g.caught ? 0.18 : 0.45)) : 0,
        f = g && Ea(g),
        y = f ? 1 : g && $t.has(g.key) ? 0.85 : 0.54,
        v =
          (0.23 + 0.77 * smoothStep(m * 1.22)) *
          smoothStep((g?.elapsed ?? 0) / 0.16) *
          (1 - c) *
          y *
          (l ? 0.64 : 1)
      ;((t.visible = v > 0.015), (r.visible = t.visible && e.orb.visible))
      for (let { material: w, base: b, power: x } of p)
        (w.emissive.copy(b),
          g &&
            w.emissive
              .copy(_o(g.key))
              .multiplyScalar(v * x)
              .add(b),
          h.profile && w.name === 'Silk' && w.emissive.add(a))
      if (((s.intensity = 0), h.profile && h.phase === 'exposed'))
        return (
          s.position.set(h.sun.x, 0.94, h.sun.z),
          s.color.setHex(16757829),
          (s.intensity = l ? 4 : 4 + 0.45 * Math.sin(4 * h.time)),
          0
        )
      if (!t.visible) return 0
      let u = o
      return (
        (u.seconds.value = h.time),
        (u.force.value = v),
        (u.outflow.value = c),
        (u.span.value = (f ? 3.12 : 1.75) * (0.38 + 0.69 * v + c * 0.57)),
        (u.scatter.value = f ? 1 : 0),
        (u.gesture.value = Lr(g)),
        (u.spin.value = (g.id % 5) * 0.14 - 0.21 + m * 0.23),
        u.forward.value.set(Math.sin(h.boss.yaw), 0, Math.cos(h.boss.yaw)),
        u.hue.value.copy(_o(g.key)),
        u.shoulder.value.setFromMatrixPosition(i.matrixWorld),
        u.crest.value.setFromMatrixPosition(e.orb.matrixWorld),
        r.position.copy(u.crest.value),
        r.quaternion.copy(d.quaternion),
        r.scale.setScalar(0.84 + 0.89 * v + 0.8 * c),
        s.position.copy(u.crest.value).addScaledVector(u.forward.value, -0.72),
        (s.position.y += 0.67),
        s.color.copy(u.hue.value),
        (s.intensity = v * v * (f ? 33 : 16)),
        v
      )
    }
  )
}
var l0 = `
  attribute vec4 blast, tint, fan;
  varying vec2 local;
  varying vec3 heat;
  varying vec4 particle;
  vec4 random4(float k){
    vec4 v=fract((k+.7)*vec4(.1031,.103,.0973,.1099));
    v+=dot(v,v.wzxy+33.33);
    return fract((v.xxyz+v.yzzw)*v.zywx);
  }
  void main(){
    float id=mod(float(gl_InstanceID),BURST_COUNT);
    vec4 seed=random4(id+fan.z);
    float size=blast.w;
    float t=fan.x-seed.x*.064;
    float kind=id<28. ? 0. : id<52. ? 1. : 2.;
    float life=kind<.5 ? .26+seed.x*.26 : kind<1.5 ? .6+seed.x*.64 : .35+seed.y*.83;
    float age=clamp(t/life,0.,1.);
    if(t<0. || age>=1. || (size<.65 && mod(id,2.)>.5)){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float angle=fan.y+(seed.z-.5)*fan.w;
    vec2 dir=vec2(sin(angle),cos(angle));
    float impulse=1.-pow(1.-age,3.);
    float lift=seed.w;
    float speed=seed.y*.7+.3;
    float plume=tint.a;
    vec3 at=blast.xyz;
    vec2 across=vec2(1.,0.);
    vec2 extent;
    vec3 velocity=vec3(0.);
    if(kind<.5){
      float h=mix(.95+lift*3.4,2.+4.7*lift,plume);
      float d=mix(3.2+3.15*speed,.3+1.6*speed,plume);
      velocity=vec3(dir.x*d,h,dir.y*d)*size;
      float swell=impulse*(1.-age*age);
      at+=velocity*(impulse-.5*swell);
      extent=vec2(size*(.14+.31*seed.x)*(1.-age*.67),swell*.5);
    }else if(kind<1.5){
      float d=mix(.62+3.94*speed,.32+1.88*speed,plume);
      at.xz+=dir*size*(.32+d*impulse);
      at.y+=size*((.19+.8*seed.w)*age+(.24+plume*1.47)*impulse);
      float r=(.44+seed.w*.74)*(.25+impulse)*size;
      extent=vec2(r,r*(.54+.42*lift+plume*.52));
    }else{
      float d=(3.+seed.x*12.)*(1.-.54*plume);
      float h=1.65+seed.w*8.+plume*3.;
      velocity=vec3(dir.x*d*exp(-t*1.95),h-t*21.,dir.y*d*exp(-t*1.95))*size;
      at.xz+=dir*d*size*(1.-exp(-t*1.95))/1.95;
      at.y+=size*t*(h-t*10.5);
      extent=vec2(max(.012,size*(.014+seed.z*.023)),(.016+.024*seed.y)*(1.-age*.7));
    }
    vec4 pos=viewMatrix*vec4(at,1.);
    if(kind<.5 || kind>1.5){
      vec3 vel=mat3(viewMatrix)*velocity;
      vec2 axis=vel.xy-pos.xy*vel.z/min(-.01,pos.z);
      float projected=length(axis);
      across=vec2(axis.y,-axis.x)/max(projected,.001);
      extent.y*=projected;
      extent.x=max(extent.x,-pos.z*.00084);
    }
    vec2 move=position.xy*extent;
    pos.xy+=across*move.x+vec2(-across.y,across.x)*move.y;
    float vis=smoothstep(.75,3.75,-pos.z);
    if(kind<.5)vis*=.64+.36*seed.w;
    if(kind>1.5)vis*=smoothstep(-.04,.14,at.y);
    particle=vec4(kind,age,seed.y*139.4,vis);
    local=position.xy;
    heat=tint.rgb;
    gl_Position=projectionMatrix*pos;
  }`,
  p0 =
    Te +
    `
  varying vec2 local;
  varying vec3 heat;
  varying vec4 particle;
  void main(){
    float age=particle.y;
    vec2 p=local;
    float seed=particle.z;
    float f=1.-age;
    float fade=particle.w*smoothstep(0.,.23,f);
    vec3 core=mix(vec3(1.,.68,.36),vec3(.88,.77,1.),heat.b);
    vec3 color;
    float alpha;
    if(particle.x<.5){
      float n=wind(vec2(p.y*3.-age*6.+seed,p.x*1.4));
      float ripple=wind(vec2(p.y*7.-age*9.,p.x*5.+n*3.+seed));
      float edge=abs(p.x+.42*(n-.5)+.15*(ripple-.5));
      float width=(1.-p.y)*.33;
      float vein=wisp(edge,.023+width*.26);
      float live=1.-smoothstep(0.,.15+width,edge);
      float tongue=live*smoothstep(.07,.66,.34+.6*ripple+.22*n-edge);
      float fire=vein+1.65*tongue;
      float ends=1.-smoothstep(.68,1.,abs(p.y));
      color=heat*(1.9*fire+2.*f)+core*vein*3.6*f;
      alpha=(.47*fire+.27*exp(-edge*3.))*ends*(1.-age*age);
    }else if(particle.x<1.5){
      float r=length(p);
      if(r>1.)discard;
      vec2 uv=p*1.88+vec2(seed,age*-1.7);
      float w=wind(uv);
      float eddy=wind(uv*2.1+w*1.72);
      float grit=wind(uv*5.1+eddy*2.6);
      float dust=.46*w+.36*eddy+.18*grit;
      float density=dust+.26-.71*r-.32*age;
      float edge=smoothstep(.015,.24,density)*(1.-smoothstep(.53,1.,r));
      float burn=pow(max(0.,f-.23*p.y),3.)*smoothstep(.15,.61,dust);
      float boundary=wisp(density-.13,.061);
      vec3 ash=mix(vec3(.018,.009,.036),vec3(.19,.125,.131),dust);
      color=ash+heat*(burn*3.4+.67*boundary*f*f)+core*pow(burn,3.);
      alpha=.62*edge*f;
    }else{
      float d=dot(p,p);
      alpha=(1.-smoothstep(.04,1.,d))*f;
      color=heat*(6.+3.*f)+core*3.*(1.-d);
    }
    gl_FragColor=vec4(max(vec3(0.),color),clamp(alpha*fade,0.,1.));
    #include <colorspace_fragment>
  }`
function Br(n, e, o) {
  let t = o ? 64 : 192,
    r = new ge(2, 2),
    a = new nt()
  ;(a.setIndex(r.index), a.setAttribute('position', r.attributes.position))
  let s = ['blast', 'tint', 'fan'].map((g) => {
      let m = new kt(new Float32Array(e * 4), 4, !1, t)
      return (a.setAttribute(g, m.setUsage(Re)), m)
    }),
    [i, p, l] = s,
    h = new ue({
      defines: {
        BURST_COUNT: t + '.0',
      },
      vertexShader: l0,
      fragmentShader: p0,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
    }),
    d = new de(a, h)
  return (
    (d.frustumCulled = !1),
    (d.name = 'Solar ejecta'),
    (d.visible = !1),
    (d.renderOrder = 6),
    n.add(d),
    (g) => {
      let m = 0
      for (let c of g)
        c.age >= 1.24 ||
          c.age < 0 ||
          (i.setXYZW(m, c.x, c.y, c.z, c.size),
          p.setXYZW(m, c.hue.r, c.hue.g, c.hue.b, c.vertical),
          l.setXYZW(m++, c.age, c.yaw, c.seed, c.angle))
      if (((a.instanceCount = m * t), (d.visible = m > 0), m)) for (let c of s) c.needsUpdate = !0
    }
  )
}
function Xe(n, e, o, t, r) {
  let a = new zt(o, t, r)
  return (
    (a.name = e),
    a.instanceMatrix.setUsage(Re),
    a.setColorAt(0, new le()),
    a.instanceColor.setUsage(Re),
    (a.frustumCulled = !1),
    (a.count = 0),
    (a.visible = !1),
    n.add(a),
    a
  )
}
function Ce(n, e) {
  ;((n.count = e),
    (n.visible = e > 0),
    e && ((n.instanceMatrix.needsUpdate = !0), (n.instanceColor.needsUpdate = !0)))
}
var Qn = 14,
  jo = 3
function Zn(n, e, o) {
  let t = n(),
    r = e() * 21,
    a = [],
    s = [],
    i = [],
    p = []
  for (let l = 0; l < o; l++) {
    let h = ((l + 0.36 * e()) * TAU) / o,
      d = 0.38 + e() * 0.17,
      g = Math.sin(h) * d,
      m = Math.cos(h) * d,
      c = 0.84 + e() * 0.12
    ;(a.push([g * c, 0, m * c]),
      s.push([g, -0.026 - e() * 0.054, m]),
      i.push([g * (0.82 + 0.31 * e()), -0.11 - 0.34 * e(), m * (0.84 + 0.25 * e())]),
      p.push([g * 0.71, -1.55, m * 0.79]))
  }
  for (let l = 0; l < o; l++) {
    let h = (l + 1) % o
    ;(t.stone([[0, 0, 0], a[l], a[h]], 0.97, r),
      t.stone([a[l], s[l], s[h], a[h]], 0.61 + e() * 0.42, r),
      t.stone([s[l], i[l], s[h]], 0.39 + e() * 0.23, r),
      t.stone([s[h], i[l], i[h]], 0.24 + e() * 0.32, r),
      t.stone([i[l], p[l], p[h], i[h]], 0.12 + 0.12 * e(), r))
  }
  return t.geometry()
}
function Hn(n, e) {
  let o =
    e.paving(n)?.clone() ??
    new qe({
      vertexColors: !0,
      roughness: 0.57,
    })
  return (
    (o.flatShading = !0),
    (o.onBeforeCompile = (t) => {
      let r = `varying vec3 slabPoint, heat;
`
      ;((t.vertexShader =
        r +
        t.vertexShader.replace(
          '#include <color_vertex>',
          `
      vColor = vec4(color, 1.);
      slabPoint = position;
      heat = instanceColor;
    `,
        )),
        (t.fragmentShader =
          r +
          t.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            `
      #include <emissivemap_fragment>
      {
        float axis = slabPoint.z + slabPoint.y * .43;
        float crack = slabPoint.x - .14 * axis - .071 * abs(fract(axis * 4.1) - .5)
          - .18 * abs(fract(axis * 1.6 + .07) - .5) - .025 * abs(fract(axis * 13.) - .5);
        float fork = abs(crack + (axis + .08) * .67 + .057 * abs(fract(7.*axis)-.5));
        float d = min(abs(crack), max(fork, -axis - .08));
        float edge = max(.0025, fwidth(d));
        float seam = 1. - smoothstep(.002, .007 + edge, d);
        float molten = smoothstep(.04, .33, -slabPoint.y);
        diffuseColor.rgb *= 1. - .86 * (1. - smoothstep(.006, .024 + edge,d));
        totalEmissiveRadiance += heat * (1.82 * seam + .47 * exp(-d * 48.) + molten * .38);
      }
    `,
          )))
    }),
    o
  )
}
function f0(n) {
  let e = []
  for (let o = 0; o < Qn; o++) {
    let t = ((o + n() * 0.62) * TAU) / Qn,
      r = n() > 0.4,
      a = 1.57 + 0.72 * n(),
      s = 0.04 + 0.076 * n(),
      i = t + 0.54 * (n() - 0.5),
      p = 0.56 + 0.45 * n()
    ;(e.push({
      angle: t,
      yaw: i,
      reach: a,
      delay: s,
      width: p,
      variant: o % jo,
      depth: 0.91 + 0.53 * n(),
      height: (r ? 0.52 : 0.2) + n() * 0.49,
      tilt: 0.32 + 0.49 * n(),
      roll: 0.47 * (n() - 0.5),
      speed: 0.145 + n() * 0.14,
      settle: 0.73 + 0.31 * n(),
    }),
      r &&
        e.push({
          angle: t + 0.17,
          yaw: i + 0.39,
          reach: a + 0.6,
          delay: s + 0.04,
          width: p * 0.46,
          variant: (o + 1) % jo,
          depth: 0.48 + 0.23 * n(),
          height: 0.16 + n() * 0.3,
          tilt: 0.44 + n() * 0.28,
          roll: 0.72 * (n() - 0.5),
          speed: 0.13 + n() * 0.11,
          settle: 0.62 + n() * 0.34,
        }))
  }
  return e
}
function Gr(n, e, o) {
  let { radius: t, surfaces: r } = e,
    a = seededRandom(7127),
    s = Hn(n, e),
    i = new Uint16Array(jo),
    p = Array.from(
      {
        length: jo,
      },
      (g, m) => {
        let c = Xe(n, 'Fractured paving', Zn(r, a, 5 + m), s, o * Math.ceil(Qn / jo) * 2)
        return ((c.castShadow = c.receiveShadow = !0), c)
      },
    ),
    l = Array.from(
      {
        length: o,
      },
      () => f0(a),
    ),
    h = new Ve(),
    d = new le()
  return function (m) {
    i.fill(0)
    for (let [c, f] of m.entries())
      if (!(f.stone !== !0 || !(f.age >= 0 && f.age < 1.42)))
        for (let y of l[c]) {
          let v = f.age - y.delay
          if (v <= 0) continue
          let u = 1 - smoothStep((f.age - y.settle) / (1.42 - y.settle)),
            w = u * easeOutCubic(v / y.speed) * (1 - 0.18 * smoothStep((v - y.speed) / 0.19)),
            b = y.angle + f.yaw,
            x = Math.min(y.height * f.size, 1.03 - 0.17 * f.size * y.depth * y.tilt),
            T = x * y.tilt * 0.56,
            S = clamp(y.reach * Math.sqrt(f.size), 1.45, 3 - T),
            z = Math.sin(b),
            P = Math.cos(b),
            V = f.x + z * S,
            M = f.z + P * S,
            k = smoothStep((v + 0.04) / 0.072) * u * (0.26 + 1.17 * Math.exp(-3.2 * v))
          if ((d.copy(f.hue).multiplyScalar(k), Math.hypot(V, M) > t - T - 0.61 * y.depth * f.size)) continue
          ;(h.position.set(V + z * T * w, -0.045 + x * w, M + P * T * w),
            h.rotation.set(y.tilt * w, y.yaw + f.yaw, y.roll * w, 'YXZ'),
            h.scale.set(y.width * f.size, Math.max(0.49, x), y.depth * f.size),
            h.updateMatrix())
          let F = p[y.variant],
            A = i[y.variant]++
          ;(F.setMatrixAt(A, h.matrix), F.setColorAt(A, d))
        }
    for (let [c, f] of p.entries()) Ce(f, i[c])
  }
}
var d0 = new Set(['thunderhead', 'molt', 'fracture']),
  u0 = new Set(['fault-line', 'stone-skip', 'black-rain', 'sunspots', 'duskfall']),
  h0 = new Set(['skewer', 'falling-leaf', 'false-moon', 'needles-eye']),
  dn = 24
function Dr(n, e) {
  let { innerRing: o, outerRing: t, radius: r } = e,
    a = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = seededRandom(8241),
    i = Br(n, dn, a),
    p = Gr(n, e, dn),
    l = Array.from(
      {
        length: dn,
      },
      () => ({
        age: 10,
      }),
    ),
    h = {
      center: new U(),
      age: 2,
      strength: 0,
    },
    d = new ho(16747317, 0, 11, 2)
  n.add(d)
  let g = 0,
    m,
    c = 0
  function f(T, S, z, P, V, M, k, F, A = !1, C = 0) {
    let j = l[g++ % dn]
    if (
      (Object.assign(j, {
        x: T,
        y: S,
        z,
        age: -C,
        size: V * (a ? 0.71 : 1),
        hue: _o(P),
        seed: s() * 64,
        vertical: M,
        yaw: k,
        angle: F,
        stone: A,
      }),
      C || V < 0.42)
    )
      return
    ;(h.age > 0.21 || h.strength < V) && (h.center.set(T, S + 0.43, z), (h.age = 0), (h.strength = V))
    let W = 96 * V * V * (a ? 0.23 : 1)
    d.intensity < W && (d.position.set(T, S + 1.16, z), d.color.copy(j.hue), (d.intensity = W))
  }
  function y(T, S, z, P, V) {
    for (let M = 0; M < P; M++) {
      let k = (M * TAU) / P,
        F = st(S, k, z)
      distanceBetween(Ke, F) > r ||
        f(F.x, 0.08, F.z, T, 0.49, 0.64, k + (V ? Math.PI : 0), 1.19, !1, 0.056 * (M % 3))
    }
  }
  function v(T) {
    let S = T.shade
    for (let z = 0; z < 6; z++) {
      let P = z * 2.4,
        V = S.width + P * S.flare + 0.61
      for (let M of [-1, 1]) {
        let k = st(S, S.yaw, P, M * V)
        if (distanceBetween(Ke, k) > r || Xt(T.cover, k)) continue
        let F = distanceBetween(T.gate, k),
          A = (2 * F) / (Fo + Math.sqrt(Math.max(0, Fo ** 2 - 4 * pn * F)))
        f(k.x, 0.095, k.z, 'totality', 0.45, 0.23, S.yaw + M * 0.86, 1.36, !1, A)
      }
    }
  }
  function u(T, S) {
    if (!T || u0.has(T.key)) return
    if (T.shade) return v(T)
    if (T.key === 'halo') return y(T.key, Ke, (o + t) * 0.5, 16, !1)
    if (T.key === 'high-water') return y(T.key, Ke, r - 0.49, 16, !0)
    if (h0.has(T.key)) {
      let C = T.key === 'false-moon'
      return f(T.target.x, 0.091, T.target.z, T.key, C ? 1.31 : 0.88, C ? 0.12 : 0.79, T.direction, TAU, C)
    }
    let z = fn(T, S),
      P = $t.has(T.key),
      V = d0.has(T.key),
      M = T.hunting ? 0.57 : P ? 1.23 : V ? 0.95 : In(T) ? 0.59 : 0.72,
      k = P ? 0.87 : In(T) ? 2.26 : 1.27,
      F = S.x + Math.sin(z) * k,
      A = S.z + Math.cos(z) * k
    if (
      (f(F, 0.085, A, T.key, M, P ? 0.04 : V ? 0.49 : 0.21, z, P || V ? TAU : 2.34, P && !T.hunting),
      T.key === 'thunderhead' || T.key === 'last-breath')
    ) {
      let C = T.key === 'thunderhead' ? 6 : 4
      for (let j = 1; j <= C; j++) {
        let W = j * 2.5,
          I = st(T.origin, z, W, (j % 2 ? 1 : -1) * W * 0.14)
        if (distanceBetween(Ke, I) > r) break
        let _ = T.key === 'thunderhead' ? (W / T.reach) * T.active : j * 0.087
        f(I.x, 0.1, I.z, T.key, 0.53, 0.81, z, 2.4, !1, _)
      }
    }
  }
  function w(T, S, z, P, V) {
    f(S.x, S.y + 0.075, S.z, T.key, P, 0.06, z, 1.95, V)
  }
  function b(T, S) {
    let z = S.attack
    ;((h.age += T), (d.intensity *= Math.exp(-12 * T)))
    for (let P of l) P.age < 1.5 && (P.age += T)
    if ((z !== m && ((c = 0), (m = z)), z?.key === 'fault-line' && z.live)) {
      let P = z.length / z.count
      for (; c < z.count && c <= z.progress * (z.count + 2);) {
        let V = st(z.origin, z.direction, (c++ + 0.5) * P)
        distanceBetween(Ke, V) <= r && f(V.x, 0.08, V.z, 'fault-line', 0.51, 0.46, z.direction, TAU)
      }
    }
    if (
      (z?.key === 'stone-skip' &&
        z.live &&
        z.objects.length > 1 &&
        c === 0 &&
        (c++, f(z.end.x, 0.09, z.end.z, 'stone-skip', 1.05, 0.28, z.direction, 2.42, !0)),
      z?.key === 'duskfall' &&
        z.live &&
        z.ceiling <= 0.121 &&
        c === 0 &&
        (c++, y(z.key, Ke, o - 0.19, 12, !1), f(0, 0.08, 0, 'duskfall', 1.51, 0.21, z.direction, TAU, !0)),
      z?.key === 'black-rain' && z.rain)
    )
      for (; c < z.waves && z.elapsed >= z.wind + c * z.interval;) {
        for (let P = c; P < z.rain.length; P += z.waves) {
          let V = z.rain[P]
          f(V.x, 0.059, V.z, z.key, 0.45, 0.95, 0, TAU)
        }
        c++
      }
    if (z?.key === 'sunspots' && z.live && c === 0) {
      c++
      for (let P of z.objects) f(P.x, 0.08, P.z, z.key, 0.55, 0.78, 0, TAU)
    }
    for (let P of S.battle.events)
      !P.technique &&
        P.kind === 'finish' &&
        !(S.hunt && !S.integrated) &&
        f(P.x, 0.11, P.z, 'black-noon', 1.27, 0.33, P.actor.yaw, TAU, !0)
    ;(p(l), i(l))
  }
  function x() {
    for (let T of l) T.age = 10
    ;((h.age = 2), (h.strength = 0), (d.intensity = g = c = 0), (m = null), p(l), i(l))
  }
  return {
    impact: u,
    paw: w,
    update: b,
    reset: x,
    impulse: h,
  }
}
var g0 = new Set([
    'gold-claw',
    'hunt-swipe',
    'horn-hook',
    'furrows',
    'mule-kick',
    'tail-scythe',
    'sundial',
    'skewer',
  ]),
  m0 = new Set(['fault-line', 'thunderhead', 'molt', 'black-marble', 'halo', 'duskfall'])
function y0(n, { radius: e }) {
  let o = new ue({
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      vertexShader: `
      varying vec2 local, world;
      varying vec3 pulse;
      void main(){
        local=position.xz;
        vec4 p=instanceMatrix*vec4(position,1.);
        world=p.xz;
        pulse=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,
      fragmentShader:
        Te +
        `
      varying vec2 local, world;
      varying vec3 pulse;
      void main(){
        if(length(world)>${e.toFixed(2)}) discard;
        float age=pulse.x, slash=pulse.y, palette=pulse.z;
        vec2 p=local;
        float r=length(p);
        if(r>1.)discard;
        float emberNoise=wind(world*3.1);
        float vein=wind(world*9.4);
        p+=.05*(emberNoise-.5)+.018*(vein-.5);
        // Four claw cuts rooted at the pad, spreading as the marble gives.
        if(slash>1.5){
          float along=p.y+.05;
          float spacing=.135+.23*max(0.,along);
          float lane=clamp(floor(p.x/spacing)+.5,-1.5,1.5);
          float tip=.94-.12*abs(lane)+.07*lane+.12*(emberNoise-.5);
          float reach=smoothstep(-.12,.08,along)*(1.-smoothstep(tip-.27,tip,along));
          float front=1.-pow(1.-clamp(age*5.6,0.,1.),2.);
          float lag=front-along;
          float groove=p.x-spacing*lane+.04*along*along+.014*(vein-.5);
          float crack=abs(groove);
          float edge=max(.007,fwidth(groove));
          float line=1.-smoothstep(.006,.019+edge,crack);
          float lip=wisp(groove+.034,.012+edge*.5);
          float score=reach*smoothstep(-.08,.02,lag);
          float heat=score*exp(-age*6.6)*(.55+.69*vein);
          float wave=exp(-abs(lag)*22.)*heat;
          vec3 glow=mix(vec3(2.1,.65,.093),vec3(.31,1.21,2.),palette);
          vec3 stone=mix(vec3(.022,.011,.009),vec3(.92,.66,.41),lip);
          vec3 color=stone+glow*(heat*(1.65*line+.25*lip)+wave*1.15);
          float opacity=(line+.6*lip+.25*wisp(crack,.057))*score+.55*wave;
          gl_FragColor=vec4(color,min(.94,opacity)*(1.-smoothstep(.37,1.45,age)));
          #include <colorspace_fragment>
          return;
        }
        float a=atan(p.x,p.y+.00001);
        float radial=length(p);
        float blades=abs(fract((p.y+.42*p.x*p.x+.13*p.x)*4.8+.5)-.5);
        float talon=1.-smoothstep(.19,.35,abs(p.y+.42*p.x*p.x+.13*p.x));
        float q=a*2.86479+radial*.52+emberNoise*.38;
        float split=abs(fract(q)-.5)*max(r,.22);
        float fence=fract(sin(floor(q)*79.46)*183.6);
        float line=mix(split,blades*.18,slash);
        float mask=mix(1.-smoothstep(.28+.39*fence,.64+.35*fence,r),talon*(1.-smoothstep(.46,.96,r)),slash);
        float front=1.-pow(1.-min(1.,age*3.05),2.);
        float lag=front-radial;
        float pop=exp(-abs(lag)*20.)*(1.-smoothstep(.03,.39,age));
        float arrive=smoothstep(-.08,.02,lag);
        float hair=wisp(line,.012+.009*vein);
        float fissure=mask*arrive;
        float hot=exp(-max(0.,age-.22*r)*(3.1+3.7*vein));
        float energy=fissure*(hair+.38*wisp(line,.044))*hot*(.56+.69*emberNoise);
        float dust=pop*(.61+.43*vein)*(1.-smoothstep(.64,1.,r))*mix(1.,talon,slash);
        float fade=1.-smoothstep(.43,1.77,age);
        vec3 tint=palette>1.5 ? vec3(.057,1.14,.76) : mix(vec3(1.48,.29,.021),vec3(.19,.64,1.5),palette);
        vec3 base=vec3(.075,.024,.023)*(.62+vein);
        vec3 color=base+tint*(1.41*energy+.79*dust)+vec3(.97,.83,.58)*pow(energy,2.);
        float chip=fissure*(.81*wisp(line,.029)+.18*emberNoise);
        gl_FragColor=vec4(color,clamp(fade*(chip+1.7*energy+.64*dust),0.,.98));
        #include <colorspace_fragment>
      }`,
    }),
    t = Xe(n, 'Impact fractures', new ge(2, 2).rotateX(-Math.PI / 2), o, 6)
  return ((t.renderOrder = 2), t)
}
function Er(n, e, o) {
  let { radius: t } = e,
    r = y0(n, e),
    a = Xe(
      n,
      'Splintered marble',
      new Rs(1),
      new qe({
        roughness: 0.71,
        metalness: 0.14,
      }),
      168,
    ),
    s = Array.from(
      {
        length: a.instanceMatrix.count,
      },
      () => ({
        age: 10,
      }),
    ),
    i = Array.from(
      {
        length: r.instanceMatrix.count,
      },
      () => ({
        age: 10,
      }),
    ),
    p = seededRandom(42991),
    l = new Ve(),
    h = new le(),
    d = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    g = 0,
    m = 0
  function c(w, b, x, T) {
    f(w.x, w.z, b, 0.42 + 2.52 * x, 2, T)
  }
  function f(w, b, x, T, S, z) {
    Object.assign(i[m++ % i.length], {
      age: 0,
      x: w,
      z: b,
      angle: x,
      reach: T,
      slash: S,
      palette: z,
    })
    let P = Math.min(1.25, T * 0.19),
      V = Math.floor((d ? 12 : 42) * P),
      M = S === 2
    o.scatter(
      {
        x: w,
        z: b,
        y: M ? 0 : 0.02,
      },
      Math.sin(x),
      Math.cos(x),
      P,
      M,
    )
    for (let k = 0; k < V; k++) {
      let F = x + (p() - 0.5) * (M ? 1.79 : S ? 2.6 : TAU),
        A = p(),
        C = p(),
        j = P * (3.3 + C * 9.7),
        W = 0.24 + P * p()
      Object.assign(s[g++ % s.length], {
        age: -0.06 * A,
        x: w + W * Math.sin(F),
        z: b + W * Math.cos(F),
        dx: j * Math.sin(F),
        dz: j * Math.cos(F),
        up: (1.9 + 5.4 * A) * P,
        size: (0.044 + p() ** 3 * 0.207) * P,
        shape: 0.23 + p() * 0.49,
        spin: (p() - 0.5) * 36,
        tone: C > 0.74 ? 13086087 : C < 0.34 ? 5456972 : 10055256,
      })
    }
  }
  function y(w, b) {
    if (!w) return
    let x = g0.has(w.key),
      T = $t.has(w.key)
    if (!x && !T && !m0.has(w.key)) return
    let S = fn(w, b),
      z = x ? Math.min(3.7, (w.reach ?? 4.1) * 0.52) : T ? 0.87 : 1.53,
      P = T ? (w.hunting ? 3.19 : 5.89) : x ? 3.36 : 4.23
    return (
      f(
        w.key === 'skewer' ? w.target.x : b.x + Math.sin(S) * z,
        w.key === 'skewer' ? w.target.z : b.z + Math.cos(S) * z,
        S,
        P,
        x,
        w.key === 'black-noon' || w.key === 'tail-scythe',
      ),
      T ? 0.094 : x ? 0.036 : 0.06
    )
  }
  function v(w, b) {
    for (let T of b) {
      if (T.technique) {
        let S = Yo(T)
        if (!S) continue
        let z = T.actor.weapon,
          P = z === 'scythe' || z === 'dual-swords' || z === 'nodachi',
          V = z === 'bow' || z === 'staff' || z === 'dual-swords'
        f(T.x, T.z, T.actor.yaw, (d ? 3.5 : 6.4) * S, P, z === 'scythe' ? 2 : +V)
        continue
      }
      ;(T.kind === 'finish' && f(T.x, T.z, T.actor.yaw, 7.47, !1, !0),
        T.kind === 'land' &&
          T.actor?.side === 'hero' &&
          T.actor.trail &&
          f(T.x, T.z, T.actor.yaw, 2.57, !0, !0))
    }
    let x = 0
    for (let T of i) {
      let S = T.age
      S >= 1.77 ||
        ((T.age += w),
        l.position.set(T.x, 0.024 + 3e-4 * x, T.z),
        l.rotation.set(0, T.angle, 0),
        T.slash === 2 ? l.scale.set(T.reach * 0.62, 1, T.reach) : l.scale.setScalar(T.reach),
        l.updateMatrix(),
        r.setMatrixAt(x, l.matrix),
        r.setColorAt(x++, h.setRGB(S, +T.slash, +T.palette)))
    }
    ;(Ce(r, x), (x = 0))
    for (let T of s) {
      if (T.age > 1.33) continue
      T.age += w
      let S = T.age
      if (S < 0) continue
      let z = T.up / 10.8,
        P = Math.max(0, S - z),
        V = (1 - Math.exp(-3.4 * Math.min(S, z))) / 3.4 + 0.072 * (1 - Math.exp(-3.1 * P)),
        M = T.x + T.dx * V,
        k = T.z + T.dz * V
      if (M * M + k * k > t * t) continue
      let F = P ? Math.max(0, P * (T.up * 0.32 - 10.8 * P)) : S * (T.up - 10.8 * S),
        A = T.size * (1 - smoothStep((P - 0.16) / 0.31))
      if (!A) continue
      l.position.set(M, F + A * 0.34, k)
      let C = T.spin * (S - P + 0.39 * Math.min(0.22, P))
      ;(l.rotation.set(C, T.spin + C * 0.53, C * 0.73),
        l.scale.set(A, A * T.shape, A * 0.81),
        l.updateMatrix(),
        a.setMatrixAt(x, l.matrix),
        a.setColorAt(x++, h.setHex(T.tone)))
    }
    Ce(a, x)
  }
  function u() {
    for (let w of [i, s]) for (let b of w) b.age = 10
    ;(Ce(r, 0), Ce(a, 0))
  }
  return {
    impact: y,
    gouge: c,
    strike: f,
    update: v,
    reset: u,
  }
}
var x0 = new Set(['gold-claw', 'hunt-swipe']),
  w0 = new Set(['headlong', 'cutoff', 'hunt-rush'])
function Or(n, e, o, t) {
  let r = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    a = {
      x: 0,
      y: 0,
      z: 0,
    },
    s,
    i,
    p,
    l,
    h,
    d,
    g
  function m() {
    ;((s = null), (p = i = 0))
  }
  function c(v, u) {
    return !u.profile || !v || !n.paws
      ? !1
      : v === s
        ? !0
        : (m(),
          (l = $t.has(v.key) && v.key !== 'burrow'),
          (h = x0.has(v.key)),
          (d = w0.has(v.key)),
          !l && !h && !d && v.key !== 'furrows'
            ? !1
            : ((s = v), (g = !0), (p = 3), (i = h ? 0.55 : d ? 0.46 : 0.16), !0))
  }
  function f() {
    let { tip: v, velocity: u } = n.slash(),
      w = t(v.x, v.z)
    if (w === null || v.y > w + 0.066) {
      g || (p = 0)
      return
    }
    if (g) {
      ;((g = !1), (a.x = v.x), (a.y = w), (a.z = v.z))
      let S = s.hunting ? 0.31 : 0.68
      if ((n.scatter(a, u.x, u.z, S * (r ? 0.45 : 1), !0), !s.hunting)) {
        let z = Math.atan2(u.x, u.z)
        if ((o.paw(s, a, z, S, !1), !r)) return 0.032
      }
      return
    }
    let b = v.x - a.x,
      x = v.z - a.z,
      T = Math.hypot(b, x)
    if (!(T < 0.078)) {
      if (T > 0.81) {
        p = 0
        return
      }
      ;((a.x = v.x), (a.z = v.z), n.scrape(a, b, x, T, 0.92, !0), r || n.scatter(a, b, x, 0.29, !0))
    }
  }
  function y(v, u) {
    if (!p) return 0
    let { paws: w } = n,
      { boss: b, battle: x } = u
    if (
      (x.freeze || (i -= v),
      !w || i <= 0 || u.phase !== 'fight' || b.motion === 'countered' || (u.attack && u.attack !== s))
    )
      return (m(), 0)
    if (h) return f() ?? 0
    let T = 0
    for (let S = 0; S < 2; S++) {
      let z = 1 << S,
        P = w[S]
      if (!(z & p) || !P.planted || (d && P.plantAge > 0.07)) continue
      p &= ~z
      let { sole: V, side: M, drop: k } = P,
        F = l && !s.hunting,
        C = (F ? 1 : l ? 0.77 : d ? 0.52 : 0.8) * (0.87 + 0.13 * Math.min(1, k * 0.16)),
        j = b.yaw + M * (d ? 0.73 : 0.44),
        W = C * (r ? 0.68 : 1),
        I = s.key === 'black-noon' || s.key === 'compass-rose'
      ;(e.gouge(V, j, W, I), d || o.paw(s, V, j, C * (g ? 0.8 : 0.6), g && F && !r))
      let _ = Math.hypot(V.x - u.player.x, V.z - u.player.z)
      ;(g && !r && (T = 0.094 * C * Math.min(1, 7 / Math.max(1, _))), (g = !1))
    }
    return T
  }
  return (
    m(),
    {
      start: c,
      update: y,
      reset: m,
    }
  )
}
function Yr(n, e) {
  let o = new ue({
      transparent: !0,
      depthWrite: !1,
      vertexShader: `
      varying vec3 shape, world;
      varying vec2 patchUV;
      void main() {
        shape = instanceColor;
        patchUV = uv*2.-1.;
        world = (instanceMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.);
      }`,
      fragmentShader: `
      varying vec3 shape, world;
      varying vec2 patchUV;
      void main() {
        ${e.clipToFloor('world')}
        float density = 1.-smoothstep(.0,1.,length(patchUV));
        vec3 hue=vec3(.063,.032,.052);
        if (shape.y>1.5) {
          float x=patchUV.x*(1.+.06*patchUV.y)+.013*sin(7.*patchUV.y+shape.z);
          float score=abs(fract(x*2.)-.5);
          float aa=clamp(fwidth(x)*1.25,.015,.17);
          float claw=1.-smoothstep(.026,.079+aa,score);
          float grit=sin(51.*patchUV.y+41.*x)*sin(73.*patchUV.y-18.*x);
          density=(.08*density+claw*(.72+.28*grit))*(1.-smoothstep(.62,1.,abs(patchUV.y)));
          hue=vec3(.12,.065,.056);
        } else if (shape.y>.5) {
          float s=patchUV.x + .025*sin(12.*patchUV.y + shape.z*31.);
          float grooves=abs(fract(s*1.73+.5)-.5);
          float track=1.-smoothstep(.023,.134,grooves);
          float chip=sin(42.*patchUV.y + 15.*s)*sin(79.*patchUV.y-9.*s);
          density*= (.3 + .8*track) * (.78+.22*chip);
          hue=vec3(.16,.086,.073);
        } else {
          density = .46*density + .54*density*density*density;
        }
        gl_FragColor=vec4(hue,shape.x*density);
      }`,
    }),
    t = 48,
    r = Xe(n, 'Contact shadows and scrapes', new ge(1, 1).rotateX(-Math.PI / 2), o, t + 8)
  r.renderOrder = -2
  let a = Array.from(
      {
        length: t,
      },
      () => ({
        life: 0,
      }),
    ),
    s = new Ve(),
    i = new le(),
    p = 0,
    l = 0
  function h(c, f, y, v, u, w, b, x = !1) {
    y === null ||
      b < 0.001 ||
      (s.position.set(c, y + 0.028, f),
      (s.rotation.y = v),
      s.scale.set(u, 1, w),
      s.updateMatrix(),
      r.setMatrixAt(l, s.matrix),
      r.setColorAt(l++, i.setRGB(b, +x, c + f)))
  }
  function d(c, f, y, v, u, w = !1) {
    let b = a[p++ % t]
    ;((b.life = b.duration = 0.48 + u * 0.75),
      (b.x = c.x - f * 0.5),
      (b.z = c.z - y * 0.5),
      (b.y = c.y),
      (b.yaw = Math.atan2(f, y)),
      (b.length = w ? v + 0.18 : v * 1.7 + 0.29),
      (b.claw = w),
      (b.force = u))
  }
  function g(c) {
    for (let f of a) {
      if (f.life <= 0) continue
      let y = Math.max(0, f.life - c) / f.duration
      ;((f.life -= c),
        f.claw
          ? h(f.x, f.z, f.y, f.yaw, 0.39, f.length, y * 0.9 * f.force, 2)
          : h(f.x, f.z, f.y, f.yaw, 0.51, f.length, y * 0.61 * f.force, !0))
    }
    ;(Ce(r, l), (l = 0))
  }
  function m() {
    for (let c of a) c.life = 0
    ;((l = p = 0), Ce(r, 0))
  }
  return {
    draw: h,
    scrape: d,
    finish: g,
    reset: m,
  }
}
function v0() {
  let e = seededRandom(2382),
    o = Float32Array.from(
      {
        length: 64 ** 2,
      },
      () => e(),
    ),
    t = new Uint8Array(64 ** 2)
  function r(s, i) {
    let p = Math.floor(s),
      l = Math.floor(i),
      h = (d, g) => o[(d & 63) + 64 * (g & 63)]
    return ze.lerp(ze.lerp(h(p, l), h(p + 1, l), s - p), ze.lerp(h(p, l + 1), h(p + 1, l + 1), s - p), i - l)
  }
  for (let s = 0; s < t.length; s++) {
    let i = ((s % 64) + 0.5) / 64,
      p = (Math.floor(s / 64) + 0.5) / 64,
      l = 0.56 * r(5 * i, 5 * p) + 0.3 * r(13 * i, 13 * p) + 0.14 * r(32 * i, 32 * p),
      h = Math.hypot(i - 0.5, p - 0.5) * 2
    t[s] = clamp((1 - h) * (l * 1.88 + 0.19) + (l - 0.5) * 0.39) * 255
  }
  let a = new Mt(t, 64, 64, As)
  return ((a.generateMipmaps = !0), (a.minFilter = Dt), (a.magFilter = vt), (a.needsUpdate = !0), a)
}
function b0() {
  return new ue({
    uniforms: {
      noiseField: {
        value: v0(),
      },
    },
    transparent: !0,
    depthWrite: !1,
    vertexShader: `
      varying vec2 sheet;
      varying vec3 density;
      void main(){
        vec4 eye = modelViewMatrix * instanceMatrix[3];
        vec2 local = mat2(instanceMatrix) * position.xy;
        eye.xy += local;
        sheet = uv;
        density = instanceColor;
        density.x *= smoothstep(.34, 2.15, -eye.z);
        gl_Position = projectionMatrix * eye;
      }`,
    fragmentShader: `
      uniform sampler2D noiseField;
      varying vec2 sheet;
      varying vec3 density;
      void main(){
        float cloud = texture2D(noiseField,sheet).r;
        float fade = density.x * cloud * smoothstep(.01,.42,cloud);
        vec3 lit = mix(vec3(.39,.226,.161),vec3(1.,.784,.56),smoothstep(.1,.84,sheet.y+.17*cloud));
        gl_FragColor=vec4(lit*density.y,fade);
      }`,
  })
}
function Xr(n, e, o) {
  let t = Array.from(
      {
        length: 56,
      },
      () => ({
        life: 0,
      }),
    ),
    r = Array.from(
      {
        length: 128,
      },
      () => ({
        life: 0,
      }),
    ),
    a = Xe(n, 'Marble powder', new ge(), b0(), t.length),
    s = Xe(
      n,
      'Marble shards',
      new ut(1),
      new gt({
        flatShading: !0,
      }),
      r.length,
    ),
    i = new Ve(),
    p = new le(),
    l = [12886924, 16307626, 11175024, 9729128, 7231317],
    h = 0,
    d = 0
  function g(f, y, v, u, w = !1) {
    let b = w ? 1 : Math.ceil(3.5 * u),
      x = Math.ceil((w ? 3 : 12) * u),
      T = Math.atan2(y, v)
    for (let S = 0; S < x + b; S++) {
      let z = S < b,
        P = z ? t[h++ % t.length] : r[d++ % r.length],
        V = T + (o() - 0.5) * (w ? 1.27 : 1.86 + u * 4.4),
        M = 0.09 + o() * 0.15,
        k = (z ? 0.43 : 0.93) * (1.2 + 5.4 * u) * (0.55 + 0.6 * o())
      ;((P.x = f.x + Math.sin(V) * M),
        (P.z = f.z + Math.cos(V) * M),
        (P.base = f.y),
        (P.fresh = !0),
        (P.y = f.y + (z ? 0.056 : 0.038)),
        (P.vx = Math.sin(V) * k),
        (P.vz = Math.cos(V) * k),
        (P.vy = z ? 0.18 + u * 0.58 : (0.46 + u * 3.45) * (0.48 + o())),
        (P.angle = o() * TAU),
        (P.spin = (o() - 0.5) * (z ? 2 : 37)),
        (P.size = (z ? 0.88 : 0.059) * (0.22 + u) * (0.54 + o() * 0.68)),
        (P.strength = (w ? 0.66 : 1) * (0.24 + 0.48 * u)),
        (P.life = P.duration = 0.21 + o() * 0.19 + u * (z ? 0.52 : 0.42)),
        (P.tone = z ? 0.81 + o() * 0.33 : l[Math.floor(o() * l.length)]))
    }
  }
  function m(f) {
    let y = 0,
      v = Math.exp(-f * 3.4)
    for (let u of t) {
      if (u.life <= 0) continue
      let w = u.fresh ? 0 : f
      if (((u.fresh = !1), (u.life -= w), u.life <= 0)) continue
      let b = 1 - u.life / u.duration
      ;((u.x += (u.vx + 0.4 * b) * w),
        (u.y += u.vy * w),
        (u.z += u.vz * w),
        (u.vx *= v),
        (u.vz *= v),
        (u.vy *= Math.sqrt(v)),
        (u.angle += u.spin * w))
      let x = u.size * (0.39 + 1.31 * Math.sqrt(b))
      ;(i.position.set(u.x, u.y, u.z),
        i.rotation.set(0, 0, u.angle),
        i.scale.set(x, x * 0.88, 1),
        i.updateMatrix(),
        a.setMatrixAt(y, i.matrix),
        a.setColorAt(y++, p.setRGB(u.strength * (1 - b) ** 1.7, u.tone, 0)))
    }
    ;(Ce(a, y), (y = 0))
    for (let u of r) {
      if (u.life <= 0) continue
      let w = u.fresh ? 0 : f
      if (((u.fresh = !1), (u.life -= w), u.life <= 0)) continue
      ;((u.x += u.vx * w),
        (u.z += u.vz * w),
        (u.y += w * (u.vy - 10.5 * w)),
        (u.vy -= w * 21),
        u.y < u.base + u.size * 0.3 &&
          e.floorAt(u.x, u.z) === u.base &&
          ((u.y = u.base + u.size * 0.3),
          (u.vy = -u.vy * 0.32),
          (u.vx *= 0.61),
          (u.vz *= 0.61),
          (u.spin *= 0.49)),
        (u.angle += u.spin * w))
      let b = u.size * clamp(u.life * 6)
      ;(i.position.set(u.x, u.y, u.z),
        i.rotation.set(u.angle, u.angle * 0.58, u.angle * 0.43),
        i.scale.set(b, 0.47 * b, 0.79 * b),
        i.updateMatrix(),
        s.setMatrixAt(y, i.matrix),
        s.setColorAt(y++, p.setHex(u.tone)))
    }
    Ce(s, y)
  }
  function c() {
    for (let f of t) f.life = 0
    for (let f of r) f.life = 0
    ;(Ce(a, 0), Ce(s, 0), (h = d = 0))
  }
  return {
    kick: g,
    update: m,
    reset: c,
  }
}
var Jt = 40,
  un = () =>
    Array.from(
      {
        length: Jt,
      },
      () => ({
        p: new U(),
      }),
    ),
  M0 = `
  attribute vec3 line;
  attribute vec4 edge;
  varying vec4 strip;
  varying float seed;
  void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    vec3 tangent=mat3(modelViewMatrix)*line;
    vec2 delta=tangent.xy-eye.xy*tangent.z/min(-.1,eye.z);
    vec2 ortho=vec2(-delta.y,delta.x)*inversesqrt(.000001+dot(delta,delta));
    eye.xy+=ortho*edge.x;
    strip=vec4(sign(edge.x),edge.y,edge.z*smoothstep(.55,1.8,-eye.z),floor(edge.w));
    seed=fract(edge.w)*137.;
    gl_Position=projectionMatrix*eye;
  }`,
  k0 =
    Te +
    `
  uniform float seconds;
  varying vec4 strip;
  varying float seed;
  void main(){
    float x=strip.x;
    float u=strip.y;
    float light=strip.z;
    float d=abs(x);
    vec3 gold=vec3(3.1,.87,.086);
    vec3 ivory=vec3(6.4,4.55,1.91);
    vec3 color;
    float opacity;
    if(strip.w<.5){
      float spine=wisp(x,.23);
      color=mix(gold,ivory,spine);
      opacity=.64*spine+.32*(1.-d)*(1.-d);
    }else{
      float blade=step(1.5,strip.w);
      float flow=u*8.-seconds*mix(7.,12.,blade)+seed;
      float curl=wind(vec2(flow,x*1.85+seed))-.5;
      float fiber=wind(vec2(flow*2.1,x*8.3+1.4*curl));
      float grain=wind(vec2(3.7*flow,x*19.+curl*2.));
      float rip=.45*curl+.26*(fiber-.5)+.13*(grain-.5);
      float cut=x+.31+curl*mix(.4,.084,blade);
      float torn=x-.23+rip*(1.05-.49*blade)+.42*(1.-light);
      float body=smoothstep(-.125,.04,cut)*(1.-smoothstep(-.11,.07,torn));
      float crest=wisp(cut,.108);
      float rim=wisp(torn,.049)*smoothstep(.1,.74,grain);
      float braid=wisp(cut+.24+.12*curl,.036)*smoothstep(.3,.6,fiber);
      float splinter=wisp(x-.57+rip,.05)*smoothstep(.39,.74,fiber);
      float vein=smoothstep(.33,.67,fiber)*wisp(cut-.17-.21*curl,.03);
      float metal=crest+.52*rim+.6*braid+.58*splinter+.39*vein;
      float sheen=exp(-5.1*abs(cut))+.36*exp(-6.5*abs(torn));
      float halo=(.23+.18*fiber)*(1.-smoothstep(.32,1.,d));
      vec3 ash=mix(vec3(.004,.002,.017),vec3(.087,.022,.21),fiber*fiber);
      color=mix(vec3(.79,.20,.025),ash,body);
      color+=gold*sheen*(1.-.99*body);
      color+=mix(gold,ivory,clamp(crest+.19*braid,0.,1.))*metal;
      opacity=halo+body*.94+metal+.63*sheen;
      opacity*=1.-smoothstep(.82,1.,d);
      opacity*=smoothstep(.02,.25,light+.16*(grain-.5));
    }
    gl_FragColor=vec4(color,light*min(1.,opacity));
    #include <colorspace_fragment>
  }`
function Nr(n, e) {
  let o = new ot(),
    t = e * (Jt + 2)
  function r(f, y) {
    let v = new uo(new Float32Array(t * 2 * y), y)
    return (v.setUsage(Re), o.setAttribute(f, v), v)
  }
  let a = r('position', 3),
    s = r('line', 3),
    i = r('edge', 4),
    p = []
  for (let f = 0; f < t - 1; f++) {
    let y = f * 2
    p.push(y, y + 1, y + 2, y + 1, y + 3, y + 2)
  }
  o.setIndex(p)
  let l = new ue({
    uniforms: {
      seconds: {
        value: 0,
      },
    },
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1,
    side: be,
    vertexShader: M0,
    fragmentShader: k0,
  })
  l.forceSinglePass = !0
  let h = new de(o, l)
  ;((h.name = 'Claw and tail trails'),
    (h.frustumCulled = !1),
    (h.visible = !1),
    (h.renderOrder = 5),
    n.add(h))
  let d = new U(),
    g = 0
  function m(f, y, v, u) {
    if (y < 2) return
    let w = v + (u + 1) * 0.023
    for (let b = -1; b <= y; b++) {
      let x = Math.max(0, Math.min(b, y - 1)),
        { p: T, width: S, u: z, light: P } = f[x]
      d.subVectors(f[Math.min(x + 1, y - 1)].p, f[Math.max(0, x - 1)].p)
      let V = b === x ? Math.max(1e-4, S) : 0
      for (let M = 0; M < 2; M++)
        (a.setXYZ(g, T.x, T.y, T.z), s.setXYZ(g, d.x, d.y, d.z), i.setXYZW(g++, M ? V : -V, z, P, w))
    }
  }
  function c(f) {
    ;((l.uniforms.seconds.value += f),
      (h.visible = g > 0),
      h.visible && (o.setDrawRange(0, (g / 2 - 1) * 6), (a.needsUpdate = s.needsUpdate = i.needsUpdate = !0)),
      (g = 0))
  }
  return {
    write: m,
    finish: c,
  }
}
var $n = {
    span: 3.29,
    fall: 0.99,
    curl: 0.69,
    bow: 2.38,
    width: 0.55,
    throw: 1.28,
  },
  Jn = {
    span: 2.57,
    fall: 0.86,
    curl: 0.49,
    bow: 1.85,
    width: 0.41,
    throw: 0.62,
    impact: 0.136,
  },
  z0 = {
    span: 0.83,
    fall: 1.43,
    curl: 0.36,
    bow: 0.91,
    width: 0.4,
    throw: 0.83,
    impact: -0.042,
  },
  Kn = {
    span: 0.42,
    fall: 1.23,
    curl: 0.31,
    bow: 1.07,
    width: 0.37,
    throw: 1.38,
  },
  hn = {
    span: -0.68,
    fall: -1.09,
    curl: 0.16,
    bow: -0.61,
    width: 0.41,
    throw: -1.25,
    impact: 0.05,
  },
  vo = {
    span: 1.31,
    fall: -1.76,
    curl: -0.15,
    bow: 1.12,
    width: 0.54,
    throw: 1.28,
  },
  Io = {
    span: 0.47,
    fall: 0.96,
    curl: 0,
    bow: 0.83,
    width: 0.32,
    throw: 0.56,
  },
  es = new Map([
    ['gold-claw', $n],
    ['hunt-swipe', Jn],
    ['vice', Io],
    ['hunt-bite', Io],
    ['horn-hook', vo],
    ['furrows', Kn],
    ['mule-kick', hn],
  ])
for (let n of [
  'pounce',
  'bank-shot',
  'overrun',
  'compass-rose',
  'black-noon',
  'the-long-jump',
  'hunt-pounce',
])
  es.set(n, z0)
for (let n of [
  'stone-skip',
  'fault-line',
  'thunderhead',
  'falling-leaf',
  'black-marble',
  'black-rain',
  'sunspots',
  'glass-house',
  'pinwheel',
])
  es.set(n, Kn)
function Qr(n) {
  let e = un(),
    o = new U(),
    t = [new U(), new U()],
    r,
    a,
    s,
    i,
    p,
    l
  function h(c, f, y) {
    let v = c.elapsed - c.wind,
      u = es.get(c.key)
    if (!u) return
    let w = v - (u.impact ?? 0)
    if (
      !(w < -0.218 || w > 0.39) &&
      (c !== r && ((r = c), (a = u), (i = y === 1 && u !== vo ? -1 : 1), (l = !1)), (p = w), !l)
    )
      if (((l = p >= 0), (s = f.root.rotation.y), o.copy(f.root.position), u === Io))
        t[0].set(0, 0.36, 0).applyMatrix4(f.jaw.matrixWorld)
      else if (u === vo) t[0].set(0, 0.62, -0.37).applyMatrix4(f.head.matrixWorld)
      else
        for (let b = 0; b < 2; b++) {
          let x = f.paws[(u === hn ? 2 : 0) + b]
          t[b].set(0, 0.345, -0.018).applyMatrix4(x.toes[1].matrixWorld)
        }
  }
  function d(c, f, y, v) {
    let { span: u, fall: w, curl: b, bow: x, width: T } = a,
      S = a === $n || a === Jn,
      z = a === Io,
      P = p - Math.abs(y) * 0.023,
      V = smoothStep((P + 0.211) / 0.254),
      M = smoothStep((P - 0.035) / 0.32)
    if (V < 0.003 || M >= 1) return
    let k = 1 - (1 - clamp((P + 0.045) / 0.41)) ** 2,
      F = Math.cos(s),
      A = Math.sin(s),
      C = (c.x - o.x) * F - (c.z - o.z) * A,
      j = 0,
      W = Math.max(0.72, c.y)
    S
      ? ((j = clamp((-f * C) / u, -0.6, 0.6)), (W = Math.max(0.82, c.y + w * j - b * j * j)))
      : a === hn || a === vo
        ? ((j = -0.4), (W = c.y - 0.16))
        : z || ((j = clamp((1.09 - c.y) / w, -0.59, 0.76)), (W = c.y + w * j))
    let I = (y === 0 ? 1 : 0.64) * smoothStep(V / 0.28),
      _ = S ? 0.414 : 0.32,
      L = a.throw * k
    for (let R = 0; R < Jt; R++) {
      let G = e[R],
        Y = R / (Jt - 1),
        O = lerp(0.035 * Math.abs(y) + M * 0.79, V, Y),
        X = O * 2 - 1,
        Q = _ * y * (0.7 + 0.54 * Math.sin(Math.PI * O)),
        J = -u * (X - j) * f,
        Z = W - w * X + b * X * X,
        B = x * (j * j - X * X) + L * (1 - 0.65 * X * X)
      ;(S
        ? ((Z += Q + 0.16 * k), (B += 0.51 * Q), (J -= 0.54 * k * f))
        : z
          ? ((J += f * 0.4), (Z = W + (y === 0 ? 0.91 : -0.65) * (0.68 - X)), (B += 0.31))
          : ((J += f * (Q + 0.29 * k)), (B += (a === hn ? -0.88 : 0.61) * (X - j) + 0.23 * Q)),
        G.p.set(c.x + F * J + A * B, Math.max(0.045, Z), c.z - A * J + F * B))
      let K = Math.sin(Math.PI * Y)
      ;((G.u = O),
        (G.width = T * I * Math.sqrt(K) * (0.77 + 0.55 * Y) * (1 - 0.46 * M)),
        (G.light = (1 - M) * Math.min(1, V * 4) * Math.min(1, K * 5.2)))
    }
    n.write(e, Jt, 2, v)
  }
  function g(c, f, y, v) {
    if ((r && (p += c), f && h(f, y, v), !!r)) {
      if (p > 0.39 || (r !== f && p + (a.impact ?? 0) < -0.075)) return m()
      if (a === Jn || a === $n) {
        let u = t[i === 1 ? 0 : 1]
        ;(d(u, i, -1, 1), d(u, i, 1, 2), d(u, i, 0, 3))
      } else if (a === vo || (a === Kn && r.key !== 'furrows')) {
        let u = t[a === vo || i === 1 ? 0 : 1]
        ;(d(u, i, 1, 4), d(u, i, 0, 5))
      } else
        for (let u = 0; u < 2; u++) {
          let w = t[a === Io ? 0 : u]
          ;(d(w, u ? -1 : 1, 1, 6 + u), d(w, u ? -1 : 1, 0, 8 + u))
        }
    }
  }
  function m() {
    r = null
  }
  return {
    update: g,
    reset: m,
  }
}
var T0 = new Set(['pounce', 'hunt-pounce', 'bank-shot', 'black-noon', 'the-long-jump']),
  Zr = 8,
  Hr = 10,
  S0 = 4,
  $r = () => ({
    data: un().map((n) => ({
      ...n,
      anchor: new U(),
    })),
    length: 0,
  })
function Jr(n, e, o, t, r) {
  let { data: a, length: s } = n
  if (s && e.distanceToSquared(a[0].anchor) < 15e-6) return
  ;(s < 2 || a[1].age - a[0].age >= 0.016) && (a.unshift(a.pop()), (n.length = Math.min(s + 1, Jt)))
  let i = a[0]
  ;(i.anchor.copy(e), (i.age = 0), (i.power = o), (i.yaw = t), (i.life = r))
}
function Kr(n, e) {
  let { data: o } = n
  for (let t = 0; t < n.length; t++) o[t].age += e
  for (; n.length && o[n.length - 1].age >= o[n.length - 1].life;) n.length--
}
function ei(n) {
  let e = Nr(n, Zr + Hr + S0),
    o = Qr(e),
    t = Array.from(
      {
        length: Zr,
      },
      $r,
    ),
    r = Array.from(
      {
        length: Hr,
      },
      $r,
    ),
    a = new U(),
    s = 0
  function i(g, m, c, f, y = !1) {
    let v = t[g]
    ;(a.set(0, c, -0.018).applyMatrix4(m.matrixWorld),
      (a.y = Math.max(a.y, 0.055)),
      Jr(v, a, f, 0, y ? 0.27 : 0.176),
      (v.tail = y))
  }
  function p(g, m, c, f) {
    for (let y of t) Kr(y, g)
    if (m) {
      let { key: y, wind: v, elapsed: u } = m,
        w = u - v,
        b = u / v
      y === 'tail-scythe' && b > 0.7 && w <= 0.15 && i(0, c.tail, 0.326, 1, !0)
      let x = (y === 'gold-claw' || y === 'hunt-swipe') && b > 0.7 && w < (m.hunting ? 0.22 : 0.11),
        T = y === 'furrows' && b > 0.68 && w < 0.6,
        S = y === 'mule-kick' && b > 0.72 && w < 0.08,
        z = T0.has(y) && w > -0.34 && w < 0.042
      if (x || T || S || z) {
        let P = (x ? 1 : 0.76) * clamp((b - 0.68) * 6.5)
        for (let V = 0; V < (x ? 1 : 2); V++) {
          let M = c.paws[V + (S ? 2 : x ? f : 0)]
          for (let k = 0; k < 4; k++) i(V * 4 + k, M.toes[k], S ? 0.318 : 0.347, P)
        }
      }
    }
    for (let y = 0; y < t.length; y++) {
      let { data: v, length: u, tail: w } = t[y]
      for (let b = 0; b < u; b++) {
        let x = v[b]
        ;(x.p.copy(x.anchor),
          (x.u = x.age / x.life),
          (x.light = x.power * (1 - x.u) * clamp((u - b - 1) / 1.8)),
          (x.width = (w ? 0.47 : 0.078) * x.light))
      }
      e.write(v, u, w ? 2 : 0, y)
    }
  }
  function l(g, m, c, f) {
    let y = f?.flight,
      v = f?.key === 'headlong' || f?.key === 'hunt-rush' || f?.key === 'cutoff',
      u = Math.max(smoothStep((c - 2.4) / 5.7), y ? 0.89 : 0, v ? 0.69 * smoothStep((c - 0.8) / 3) : 0)
    for (let w = 0; w < r.length; w++) {
      let b = r[w]
      Kr(b, g)
      let x = m.mane[w],
        T = x ? null : m.paws[w - m.mane.length],
        S = w % 2 ? -1 : 1,
        z = T ? T.ankle : x(),
        P = Math.floor(w / 2)
      if (u > 0.035 && z) {
        b.bone !== z && ((b.length = 0), (b.bone = z))
        let k = T ? smoothStep((T.point.y - 0.035) / 0.37) : 1,
          F = u * (T ? 0.17 + 0.83 * k : 1)
        a.setFromMatrixPosition(z.matrixWorld)
        let A = T ? 0.18 + 0.1 * u : 0.37 + u * 0.21 - 0.052 * P + 0.028 * S
        Jr(b, a, F, m.root.rotation.y, Math.min(A, 9 / Math.max(1, c)))
      }
      let { data: V, length: M } = b
      for (let k = 0; k < M; k++) {
        let F = V[k],
          A = clamp(F.age / F.life)
        F.u = A
        let C = A * (6.7 + 0.81 * P) - s * 8.6 + 1.99 * w,
          j = A * F.power * (T ? 0.67 : 1.32),
          W = S * j * (0.61 + 0.34 * Math.sin(C)),
          I = -j * (0.73 + 0.13 * P),
          _ = j * (0.32 + 0.31 * Math.cos(C * 1.39) + 0.14 * Math.sin(2.3 * C)),
          L = Math.cos(F.yaw),
          R = Math.sin(F.yaw)
        F.p.set(F.anchor.x + L * W + R * I, Math.max(0.065, F.anchor.y + _), F.anchor.z - R * W + L * I)
        let G = clamp((M - k - 1) / 3),
          Y = 0.86 + 0.14 * Math.sin(C * 1.7)
        ;((F.light = F.power * (1 - smoothStep(A)) * G),
          (F.width =
            (T ? 0.16 : 0.31 - 0.033 * P) * Y * Math.sqrt(F.light) * (0.67 + 0.6 * Math.sin(Math.PI * A))))
      }
      e.write(V, M, 1, w)
    }
  }
  function h(g, m, c, f, y) {
    if (m.hunt && !m.integrated) return d()
    ;((s += g), l(g, c, y, m.attack), o.update(g, m.attack, c, f), p(g, m.attack, c, f), e.finish(g))
  }
  function d() {
    for (let g of t) g.length = 0
    for (let g of r) ((g.length = 0), (g.bone = null))
    ;(o.reset(), e.finish(0))
  }
  return {
    update: h,
    reset: d,
  }
}
var ti = ze.smoothstep
function oi(n, e) {
  let o, t, r, a, s, i, p
  function l() {
    ;((o = t = s = !1), (a = r = i = p = 0))
  }
  function h(m, c, f) {
    let { boss: y, battle: v, attack: u, phase: w } = m,
      b = y.gait?.turning ?? 0
    if (
      ((t = v?.freeze > 0),
      (o = w === 'fight' && c > 0 && y.y < 0.1 && !y.gait?.airborne && !u?.flight && !t),
      !o)
    )
      return
    p = Math.max(0, p - c)
    let x = Math.abs(b)
    if (((r = Math.max(ti(x, 1.75, 2.79), ti(x * f, 3.8, 6.45))), r < 0.12)) {
      ;((i += c), i > 0.125 && (a = 0))
      return
    }
    i = 0
    let T = -Math.sign(b)
    a !== T && ((a = T), (s = !1))
  }
  function d(m, c, f, y) {
    if (!o || !c.front) return !1
    let { boss: v } = m,
      { reaction: u, yaw: w } = v,
      b,
      x,
      T
    if (u) {
      let { age: P, serial: V, broken: M, side: k, front: F } = u
      if (c.braced === u || (!M && (u.power < 0.56 || u.support < 0.35))) return !1
      let A = Math.abs(k) < 0.18 ? (V % 2 ? 1 : -1) : Math.sign(k),
        C = c.side === -A
      if (!M && !C) return !1
      let j = M && C,
        W = j ? 0.278 : 0.168
      if (P < W) return f && P > W - 0.05
      if (P > W + 0.105) return !1
      ;((c.braced = u),
        (b = (0.38 + 0.36 * u.power) * (j ? 1.14 : M ? 0.64 : 0.91)),
        (x = w + Math.atan2(k, F) + Math.PI),
        (!M || j) && (T = 'brace'))
    } else {
      if (s || p || r < 0.29 || c.side !== a || (!f && y < 0.43)) return !1
      ;((s = !0), (b = 0.26 + 0.27 * r), (x = w + a * Math.PI * 0.5), (T = 'scuff'))
    }
    let { sole: S, drag: z } = c
    return (
      e.kick(S, Math.sin(x), Math.cos(x), b),
      z.copy(S),
      (c.dragTime = 0.143),
      (c.dragForce = b),
      T && (!p || T === 'brace') && (m.emit(T, S, 0.53 + 0.64 * b), (p = T === 'brace' ? 0.37 : 0.26)),
      !0
    )
  }
  function g(m, c, f) {
    if (m.dragTime <= 0 || t) return
    if (!o || !f) {
      m.dragTime = 0
      return
    }
    m.dragTime -= c
    let { drag: y, sole: v, dragForce: u } = m,
      w = v.x - y.x,
      b = v.z - y.z,
      x = Math.hypot(w, b)
    x < 0.055 ||
      x > 0.52 ||
      (n.scrape(v, w, b, x, u, !0),
      m.dragTime > 0.06 && x > 0.095 && e.kick(v, w, b, u * 0.52, !0),
      y.copy(v))
  }
  return (
    l(),
    {
      update: h,
      brace: d,
      scrape: g,
      reset: l,
    }
  )
}
var Ue = () => new U(),
  lt = ze.smoothstep
function P0(n) {
  let e = (p) => n.getObjectByName(p),
    o = ['FL', 'FR', 'HL', 'HR'].map((p, l) => ({
      ankle: e('Paw_' + p),
      toes: [1, 2, 3, 4].map((h) => e('Toe' + h + '_' + p)),
      front: l < 2,
      side: l % 2 ? -1 : 1,
      drag: Ue(),
      dragTime: 0,
      dragForce: 0,
      braced: null,
      point: Ue(),
      last: Ue(),
      sole: Ue(),
      planted: !1,
      airborne: !1,
      skid: 0,
      swing: 0,
      descent: 0,
      plantAge: 0,
      braking: 0,
    })),
    t = e('Chest'),
    r = e('Jaw') ?? t,
    a = e('Head') ?? t
  function s(p, l) {
    let h = e('Thread_' + p),
      d = e('Lock_' + p),
      g = e('Wave_' + l)
    return () => (d?.scale.x < 0.03 ? g : h)
  }
  let i = [
    s('03', '01_L'),
    s('04', '01_R'),
    s('13', '03_L'),
    s('14', '03_R'),
    s('21', '00_L'),
    s('22', '00_R'),
  ]
  return {
    root: n,
    paws: o,
    tail: e('Tail_17'),
    chest: t,
    hips: e('Pelvis'),
    mane: i,
    jaw: r,
    head: a,
    place: A0(n),
  }
}
function A0(n) {
  let e = n.getObjectByName('Chest'),
    o = n
      .getObjectsByProperty('isSkinnedMesh', !0)
      .filter((d) => d.visible && ['Coat', 'Porcelain'].includes(d.material.name)),
    t = [
      [n.getObjectByName('Head') ?? e, 0.77],
      [e, 1.05],
      [n.getObjectByName('Pelvis'), 0.78],
    ],
    r = Ue(),
    a = Ue(),
    s = Ue(),
    i = Ue(),
    p = Ue()
  function l(d, g, m) {
    g.chest ? i.copy(g.chest) : i.set(g.x, g.y + 1.3, g.z)
    let c = 1 / 0,
      f
    for (let [T, S] of t) {
      ;(r.setFromMatrixPosition(T.matrixWorld), a.subVectors(i, r))
      let z = a.length()
      z - S >= c || ((f = T), (c = z - S), s.copy(r).addScaledVector(a.normalize(), Math.min(S, z * 0.85)))
    }
    let y = {
      ...d,
      x: s.x,
      y: s.y,
      z: s.z,
      joint: f,
    }
    if (!m || !d.impact || !o.length) return y
    let { side: v, overhead: u } = d.impact,
      w = g.displayYaw ?? g.yaw,
      b = d.kind === 'bolt' || u ? 0 : (v ?? 0) * 0.145
    ;(r.copy(s),
      (r.x += Math.cos(w) * b),
      (r.z -= Math.sin(w) * b),
      (r.y += u ? 0.3 : Math.max(-0.25, Math.min(0.25, (d.y - r.y) * 0.54))))
    let x = 1.21
    for (let T of o) {
      let S = T.geometry.attributes.position.count,
        z = Math.ceil(S / (T.material.name === 'Coat' ? 256 : 64))
      for (let P = 0; P < S; P += z) {
        T.getVertexPosition(P, p).applyMatrix4(T.matrixWorld)
        let V = p.distanceToSquared(r)
        V >= x || ((x = V), (y.coat = T), (y.vertex = P), (y.x = p.x), (y.y = p.y), (y.z = p.z))
      }
    }
    return y
  }
  let h = []
  return function (g, m) {
    let { boss: c, player: f, battle: y } = g
    ;(c.chest?.setFromMatrixPosition(e.matrixWorld), (h.length = 0))
    for (let v of y.events)
      if (!(g.hunt && v.actor === c && v.kind === 'death'))
        if (
          v.kind === 'parry' &&
          c.motion === 'countered' &&
          m &&
          Math.hypot(m.tip.x - f.x, m.tip.z - f.z) < 1.6
        )
          h.push({
            ...v,
            x: m.tip.x,
            y: m.tip.y,
            z: m.tip.z,
          })
        else if (
          (v.kind === 'hit' ||
            v.kind === 'heavy' ||
            v.kind === 'bolt' ||
            v.kind === 'cut' ||
            v.kind === 'finish') &&
          (v.actor === f || v.actor?.side === 'hero') &&
          Math.hypot(v.x - c.x, v.z - c.z) < 0.61
        )
          h.push(l(v, v.actor, g.profile))
        else if (v.kind === 'hurt' || v.kind === 'parry') {
          f.chest ? r.copy(f.chest) : r.set(f.x, f.y + 1.18, f.z)
          let u = v.kind === 'parry' ? 0.49 : 0.15
          h.push({
            ...v,
            x: r.x + Math.sin(f.yaw) * u,
            y: r.y,
            z: r.z + Math.cos(f.yaw) * u,
          })
        } else h.push(v)
    return h
  }
}
function ni(n, e, o) {
  let { floorAt: t } = e,
    r = Yr(n, e),
    a = Xr(n, e, o),
    s = oi(r, a),
    i = ei(n),
    p = Ue(),
    l = Ue(),
    h = Ue(),
    d = Ue(),
    g = Ue(),
    m = Ue(),
    c = Ue(),
    f = Ue(),
    y = {
      tip: Ue(),
      velocity: Ue(),
    },
    v,
    u = !1,
    w = !1,
    b = 0
  function x(A, C, j, W, I, _) {
    let L = t(A.x, A.z)
    if (L === null) return
    let R = Math.max(0, A.y - L - _),
      G = 1 + R * 0.19
    r.draw(A.x, A.z, L, C, j * G, W * G, I / (1 + R * R * 1.45))
  }
  function T(A, C) {
    if (!C) return x(A, A.yaw, 1.88, 1.48, 0.69, 0)
    let { point: j, age: W, release: I, land: _ } = C,
      L = lt(W, I, _ - 0.1),
      R = C.phase === 'ground' ? (1 - lt(j.y, 0.4, 1.17)) * (1 - C.getUp) : L,
      G = A.yaw + angleDelta(A.yaw, C.yaw + Math.PI) * R,
      Y = lt(W, 0, 0.16) * (1 - L),
      O = 1.18 - 0.85 * R - 0.43 * Y
    x(j, G, 1.88 - 0.22 * R, 1.48 + 1.41 * R, 0.69 + 0.16 * R, O)
  }
  function S(A, C, j, W, I, _) {
    let { front: L, sole: R } = A,
      G = lt(j, 1, 10),
      Y = lt(W, 0.7, 7.7),
      O = (L ? 1 : 0.8) * (0.18 + 0.42 * G + 0.28 * Y + 0.21 * _),
      X = I ? (L ? 0.55 : 0.32) + 0.23 * Y : O * 0.22,
      Q = L && _ > 0.32,
      J = Q ? 1 : -1
    if (
      ((I || j > 1.55 || Y > 0.4) && a.kick(R, l.x * J, l.z * J, X),
      C.emit(I ? 'landing' : 'pad', R, I ? X : O),
      Q)
    ) {
      let B = 0.08 + 0.22 * _,
        K = B / Math.max(0.001, Math.hypot(l.x, l.z))
      ;(r.scrape(R, l.x * K, l.z * K, B, _ * 0.76), a.kick(R, l.x, l.z, 0.4 * _, !0), C.emit('skid', R, _))
    }
    if (!I) return 0
    A.braking = 0.22
    let Z = Math.hypot(R.x - C.player.x, R.z - C.player.z)
    return (L ? 0.072 : 0.026) * X * (1 - lt(Z, 4, 19))
  }
  function z(A, C, j, W, I) {
    let { front: _, toes: L, ankle: R, last: G, sole: Y } = A
    ;(g.set(0, 0.054, _ ? 0.15 : 0.14).applyMatrix4(R.matrixWorld),
      m.set(0, 0.18, 0.065).applyMatrix4(L[1].matrixWorld),
      c.set(0, 0.18, 0.065).applyMatrix4(L[2].matrixWorld),
      m.lerp(c, 0.5))
    let O = A.point.lerpVectors(g, m, 0.46)
    O.y = Math.min(g.y, m.y)
    let X = t(O.x, O.z),
      Q = X === null ? 1 / 0 : O.y - X,
      J = Q < (A.planted ? 0.097 : 0.041) && Q > -0.36,
      Z = Math.atan2(m.x - g.x, m.z - g.z),
      B = Math.max(0, Q),
      K = (_ ? 1 : 0.91) + B * 0.65
    Q > -0.36 && B < 0.56 && r.draw(O.x, O.z, X, Z, K, K * 1.44, 0.79 / (1 + 51 * B * B))
    let oe = O.x - G.x,
      ne = O.z - G.z,
      D = Math.hypot(oe, ne),
      N = D / Math.max(0.001, j),
      se = (G.y - O.y) / Math.max(0.001, j),
      $ = J && !A.planted,
      H = C.hunt && C.phase !== 'entry',
      ee = H && $ && A.airborne
    !u || J ? (A.airborne = !1) : H && C.boss.y > 0.14 && (A.airborne = !0)
    let ce = u ? A.swing : 0,
      ie = u ? Math.max(0, se, A.descent * Math.exp(-j * 8)) : 0,
      pe = 0
    if (
      ((A.plantAge += j),
      (A.braking = Math.max(0, A.braking - j)),
      J && Y.set(O.x, X, O.z),
      $ && (A.drop = ie),
      u && j > 0 && D < 3 && C.boss.y > -0.32)
    ) {
      let $e = H ? lt(-C.hunt.accel, 2.1, 6.9) * lt(W, 1.6, 5.5) : 0,
        _e = $ && A.plantAge > 0.092
      if (J && !ee && s.brace(C, A, _e, N)) A.plantAge = 0
      else if (H && (ee || (_e && (ce > 0.09 || W > 1.6)))) ((A.plantAge = 0), (pe = S(A, C, W, ie, ee, $e)))
      else if (!H && _e && (ie > 0.67 || W > 1.6 || ce > 0.87)) {
        A.plantAge = 0
        let Oe = ce >= 0.87 && !I,
          We = Oe
            ? (_ ? 0.74 : 0.46) + 0.26 * lt(ie, 1, 13)
            : 0.075 + 0.087 * lt(W, 1.4, 9.7) + 0.095 * lt(ie, 1, 6)
        ;(a.kick(Y, W > 1 ? -l.x : -oe, W > 1 ? -l.z : -ne, We),
          Oe && ((A.braking = 0.29), (pe = (_ ? 0.059 : 0.026) * We)))
      }
      let ve = C.attack?.key === 'furrows' && _ && C.attack.live,
        Se = A.braking > 0 || (H ? $e > 0.3 : !I && W > 2 && C.attack?.live),
        Je = J && A.planted && A.dragTime <= 0 && ((Se && N > 2.7) || ve)
      if ((s.scrape(A, j, J), Je && D > 0.012)) {
        let Oe = ve ? 0.93 : 0.22 + 0.54 * lt(N, 3, 11)
        ;(r.scrape(Y, oe, ne, D, Oe),
          (A.skid += D),
          A.skid > 0.205 &&
            (a.kick(Y, H ? oe : -oe, H ? ne : -ne, Oe * 0.56, !0), H && C.emit('skid', Y, Oe), (A.skid = 0)))
      } else A.skid = 0
    }
    A.planted = J
    let ke = C.boss.motion === 'leap' && C.boss.motionTime > 0.57,
      Le = X === null ? (ke ? O.y : 0) : Q
    return ((A.descent = J ? 0 : ie), (A.swing = J ? 0 : Math.max(ce, Le)), G.copy(O), pe)
  }
  function P(A, C) {
    let j = C?.key === 'tail-scythe' && C.elapsed > C.wind * 0.6,
      W = h.set(0, 0.326, 0).applyMatrix4(v.tail.matrixWorld),
      I = W.x - d.x,
      _ = W.z - d.z,
      L = Math.hypot(I, _)
    ;(j &&
      w &&
      W.y < 0.21 &&
      L < 2.8 &&
      L > A * 1.8 &&
      (f.set(W.x, 0, W.z),
      r.scrape(f, I, _, L, 0.57),
      (b += L),
      b > 0.53 && (a.kick(f, -I, -_, 0.27, !0), (b = 0))),
      d.copy(W),
      (w = j))
  }
  function V(A, C, j) {
    let { player: W, boss: I, attack: _ } = C
    T(W, C.grab)
    let L = 0
    if (j?.root) {
      v?.root !== j.root && ((v = P0(j.root)), (u = !1))
      let R = j.root.position
      l.subVectors(R, p)
      let G = Math.hypot(l.x, l.z) / Math.max(A, 0.001)
      ;(l.lengthSq() > 14 && (u = !1), u ? s.update(C, A, G) : s.reset())
      let Y = _?.running || I.motion === 'run' || I.motion === 'walk' || I.motion === 'lock07'
      ;(f.setFromMatrixPosition(v.chest.matrixWorld),
        x(f, I.yaw, 3.5, 4.38, 0.44, 1.52),
        f.setFromMatrixPosition(v.hips.matrixWorld),
        x(f, I.yaw, 2.53, 3.34, 0.35, 1.55))
      for (let X of v.paws) L = Math.max(L, z(X, C, A, G, Y))
      let O = (_ ?? C.hunt?.last)?.side === -1 ? 1 : 0
      ;(f.set(0, 0.345, -0.018).applyMatrix4(v.paws[O].toes[1].matrixWorld),
        (f.y = Math.max(f.y, 0.055)),
        u && A > 0 && f.distanceToSquared(y.tip) > 1e-6
          ? y.velocity.subVectors(f, y.tip).normalize()
          : u || y.velocity.set(0, 0, 0),
        y.tip.copy(f),
        u || i.reset(),
        i.update(A, C, v, O, u ? G : 0),
        P(A, _),
        p.copy(R),
        (u = !0))
    } else (u && i.reset(), (u = !1), x(I, I.yaw, 4.8, 7, 0.62, 0))
    return (r.finish(A), a.update(A), L)
  }
  function M() {
    return u ? y : null
  }
  function k(A) {
    return u ? v.place(A, y) : A.battle.events
  }
  function F() {
    ;(s.reset(), i.reset(), r.reset(), a.reset(), (u = w = !1), (v = null), (b = 0))
  }
  return {
    update: V,
    slash: M,
    events: k,
    reset: F,
    scatter: a.kick,
    scrape: r.scrape,
    get paws() {
      return u ? v.paws : null
    },
  }
}
var V0 = `
  attribute vec4 center, birth, strike, pigment;
  varying vec2 p;
  varying vec4 state, ink;
  varying float weight;

  vec4 scatter(float k) {
    vec4 q=fract(k*vec4(.1083,.1067,.0987,.0953));
    q+=dot(q,q.wzxy+29.37);
    return fract((q.xxyz+q.yzzw)*q.zywx);
  }

  vec2 unit(vec2 axis){
    return axis * inversesqrt(.00001 + dot(axis,axis));
  }

  void main(){
    float id=mod(float(gl_InstanceID),COUNT);
    vec4 seed=scatter(id+birth.w);
    float t=center.a;
    float mass=strike.w;
    float kind=pigment.w;
    bool guard=kind==2.;
    bool bullet=kind==4.;
    bool coat=kind==5.;
    float strong=smoothstep(.82,1.32,mass);
    vec3 dir=strike.xyz;
    vec4 eye;
    vec2 axis,extent;
    float stepAge;
    float size=min(1.,mass*.88);
    float layer=id<.5 ? 0. : id<7.5 ? 1. : 2.;
    if(id<.5){
      eye=viewMatrix*vec4(center.xyz,1.);
      stepAge=clamp(t/(.139+.143*mass),0.,1.);
      vec3 ray=mat3(viewMatrix)*dir;
      float tilt=sign(ray.x+.001)*(.37+.43*seed.y);
      axis=unit(ray.xy*.7+vec2(cos(tilt),sin(tilt)));
      float radius=min(mass*1.36,-eye.z*.155);
      extent=vec2(radius,radius);
      eye.z+=min(.25,-eye.z*.046);
    }else{
      bool shard=layer>1.5;
      if(coat && id>10.+mass*25.){
        gl_Position=vec4(2.,2.,2.,1.);
        return;
      }
      float life=shard ? .24+.37*seed.y : .105+.132*seed.z;
      float delay=shard ? seed.x*.052 : 0.;
      float age=t+.018-delay;
      stepAge=clamp(age/life,0.,1.);
      if(age<0. || stepAge>=1. || (bullet && id>18.) || (id>31. && mass<.95)){
        gl_Position=vec4(2.,2.,2.,1.);
        return;
      }
      float angle=seed.w*6.283185;
      vec3 side=normalize(vec3(dir.z+.002,0.,-dir.x));
      vec3 lift=cross(dir,side);
      vec3 drift=(side*cos(angle)+lift*sin(angle))*(.46+.68*seed.x);
      vec3 launch=drift+dir*((guard ? -1. : 1.)*(.42+seed.z*.89));
      float speed=(shard ? 4.4+7.7*seed.y : 12.+7.*seed.y)*(.48+.46*mass);
      if(coat){
        launch=dir*(.4+.75*seed.z)+drift*.85;
        speed*=shard ? 1.08 : .75;
      }
      float drag=shard ? 3.1 : 7.3;
      float travel=(1.-exp(-age*drag))/drag;
      vec3 gravity=vec3(0.,shard ? -17.5 : -4.,0.);
      vec3 v=launch*speed;
      vec3 at=birth.xyz+v*travel+.5*gravity*age*age;
      vec3 velocity=v*exp(-age*drag)+gravity*age;
      eye=viewMatrix*vec4(at,1.);
      vec3 ray=mat3(viewMatrix)*velocity;
      vec2 projected=ray.xy-eye.xy*ray.z/min(-.05,eye.z);
      axis=unit(projected);
      float width=shard ? .011+.021*seed.w : .046+.056*seed.y;
      float lengthScale=shard ? .012+.012*seed.x : .036;
      extent=vec2(clamp(length(projected)*lengthScale,.019,.84),max(width*size,-eye.z*.00108));
      if(coat && shard && seed.z>.57){
        // Thin, curved gold filaments travel with the outward spray.
        layer=3.;
        extent.x=max(extent.x,.21*size)*1.33;
        extent.y*=1.52;
      }
      extent*=1.-stepAge*.53;
    }
    float visibility=smoothstep(.59,2.9,-eye.z);
    vec2 offset=position.xy*extent;
    eye.xy+=axis*offset.x+vec2(-axis.y,axis.x)*offset.y;
    p=position.xy;
    state=vec4(layer,stepAge,seed.w*127.,visibility);
    ink=pigment;
    weight=strong;
    gl_Position=projectionMatrix*eye;
  }`,
  C0 =
    Te +
    `
  varying vec2 p;
  varying vec4 state, ink;
  varying float weight;

  float cut(vec2 q,float width,float bend){
    float curve=q.y+bend*q.x*q.x;
    float taper=1.-smoothstep(.12,1.,abs(q.x));
    return wisp(curve,width*taper)*taper;
  }

  void main(){
    float age=state.y;
    if(age>=1.)discard;
    float seed=state.z;
    float decay=1.-age;
    vec3 tint=ink.rgb;
    vec3 white=vec3(1.,.92,.78);
    float alpha;
    vec3 color;
    if(state.x<.5){
      float r=length(p);
      if(r>1.)discard;
      vec2 dir=p/max(.001,r);
      float cracks=wind(dir*4.1+seed);
      float noise=wind(13.*p+cracks*2.2+seed);
      float ridge=.13+.73*(1.-decay*decay);
      float wave=(r-ridge)+(.074*cracks+.056*noise-.061);
      float front=wisp(wave,.033+.017*cracks)+.58*wisp(wave+.117,.013);
      float fracture=smoothstep(.22,.56,cracks+.18*noise);
      float shock=front*fracture*decay*(.56+.44*weight);
      float burst=exp(-6.7*r)*pow(decay,2.)*(1.+cracks);
      float flare=exp(-18.*r*r)*decay;
      float flicker=smoothstep(.16,.52,noise+.34*decay);
      vec2 q=p/(.57+.47*smoothstep(0.,.35,age));
      float slash=cut(q,.046*decay,.12);
      float split=cut(q+vec2(.14,-.093),.016,-.084);
      float crossCut=cut(q.yx*1.19,.039*decay,-.17);
      if(ink.w==1.){
        slash+=cut(q+vec2(-.07,.117),.024*decay,.21);
        crossCut*=.31;
      }
      if(ink.w==2.) {
        shock*=1.28;
        crossCut*=1.41;
        split+=cut(q.yx+vec2(.08,.13),.024,.19);
      }
      if(ink.w==3.){
        tint=mix(tint,vec3(.13,.72,1.),smoothstep(-.09,.13,q.y));
        split+=cut(q+vec2(-.16,.112),.02,.22);
        crossCut+=cut(q.yx+vec2(.03,-.18),.022,-.26);
      }
      if(ink.w==4.) {
        slash*=.41;
        split*=.25;
        burst*=1.4;
      }
      if(ink.w==5.){
        // A short broken rim catches the hit. The lit edge peels away
        // before the weapon's own trail has finished drawing.
        shock*=.35+.64*weight;
        burst*=.66;
        flare*=.48;
        slash*=.46;
        crossCut*=.16;
        split*=.24;
      }
      float tear=(slash+.71*split+.91*crossCut)*decay*flicker;
      float flash=tear+1.67*burst+.53*shock;
      vec3 core=white*(5.5*flash+1.1*flare*decay);
      color=tint*(2.33*flare+3.7*shock+1.25*tear)+core;
      alpha=burst+1.35*tear+.92*shock+.53*flare;
      alpha*=1.-smoothstep(.84,1.,r);
    } else if(state.x<1.5) {
      float n=wind(vec2(p.x*3.+seed,p.y*2.-age*4.));
      float curve=p.y+.21*p.x*p.x+.23*(n-.5);
      float taper=1.-smoothstep(.33,1.,abs(p.x));
      float spine=wisp(curve,.19*taper);
      float ghost=wisp(curve-.43,.056)*n;
      float plume=exp(-3.5*abs(curve))*(.3+n);
      color=tint*(plume*2.4+1.2)+white*spine*3.9;
      alpha=(spine+ghost+.57*plume)*taper*decay;
    } else if(state.x>2.5){
      float arc=sin(seed)*.56*(1.-p.x*p.x);
      float line=abs(p.y-arc);
      float taper=1.-smoothstep(.29,1.,abs(p.x));
      float thread=1.-smoothstep(.015,.08+fwidth(line)*.8,line);
      color=mix(tint,white,.35*decay)*2.6;
      alpha=thread*taper*smoothstep(.04,.65,decay);
    } else {
      float d=abs(p.x*.91)+abs(p.y);
      float live=smoothstep(.06,.49,decay);
      color=tint*(2.4+4.6*decay)+white*3.6*decay*decay;
      alpha=live*(1.-smoothstep(.23,1.,d));
    }
    if(ink.w==5.) color*=vec3(.95,.79,.48);
    gl_FragColor=vec4(color,clamp(alpha,0.,1.)*state.w);
    #include <colorspace_fragment>
  }`
function si(n, e, o) {
  let t = o ? 14 : 54,
    r = new nt(),
    a = new ge(2, 2)
  ;(r.setIndex(a.index), r.setAttribute('position', a.attributes.position))
  let s = ['center', 'birth', 'strike', 'pigment'].map((m) => {
      let c = new kt(new Float32Array(e * 4), 4, !1, t)
      return (r.setAttribute(m, c.setUsage(Re)), c)
    }),
    [i, p, l, h] = s,
    d = new ue({
      defines: {
        COUNT: t + '.0',
      },
      vertexShader: V0,
      fragmentShader: C0,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      blending: De,
    }),
    g = new de(r, d)
  return (
    (g.frustumCulled = !1),
    (g.visible = !1),
    (g.name = 'Contact flares'),
    (g.renderOrder = 9),
    n.add(g),
    (m) => {
      let c = 0
      for (let { at: f, start: y, dir: v, seed: u, age: w, profile: b } of m)
        w > 0.63 ||
          (i.setXYZW(c, f.x, f.y, f.z, w),
          p.setXYZW(c, y.x, y.y, y.z, u),
          l.setXYZW(c, v.x, v.y, v.z, b.size * (o ? 0.66 : 1)),
          h.setXYZW(c++, ...b.tint, b.kind))
      if (((r.instanceCount = c * t), (g.visible = c > 0), c)) for (let f of s) f.needsUpdate = !0
    }
  )
}
var Wo = [1, 0.37, 0.031],
  F0 = [1, 0.09, 0.025],
  ts = [0.046, 0.67, 1],
  Ne = {
    hit: {
      kind: 0,
      tint: Wo,
      size: 0.76,
      shake: 0.009,
      ripple: 0.12,
    },
    heavy: {
      kind: 0,
      tint: Wo,
      size: 1.31,
      shake: 0.048,
      ripple: 0.53,
    },
    hurt: {
      kind: 1,
      tint: F0,
      size: 1.19,
      shake: 0.062,
      ripple: 0.51,
    },
    guard: {
      kind: 2,
      tint: ts,
      size: 1.28,
      shake: 0.061,
      ripple: 0.58,
    },
    counter: {
      kind: 3,
      tint: [0.98, 0.73, 0.18],
      size: 1.54,
      shake: 0.076,
      ripple: 0.73,
    },
    bolt: {
      kind: 4,
      tint: ts,
      size: 0.53,
      shake: 0.003,
      ripple: 0,
    },
    graze: {
      kind: 5,
      tint: Wo,
      size: 0.46,
      shake: 0.006,
      ripple: 0.055,
    },
    strike: {
      kind: 5,
      tint: Wo,
      size: 0.79,
      shake: 0.017,
      ripple: 0.17,
    },
    break: {
      kind: 5,
      tint: Wo,
      size: 1.16,
      shake: 0.039,
      ripple: 0.36,
    },
    finish: {
      kind: 5,
      tint: [1, 0.6, 0.105],
      size: 1.54,
      shake: 0.06,
      ripple: 0.66,
    },
    volley: {
      kind: 4,
      tint: ts,
      size: 0.88,
      shake: 0.014,
      ripple: 0.18,
    },
  },
  os = 12
function _0(n, e, o) {
  let { kind: t } = n
  if (t === 'hurt') return Ne.hurt
  if (t === 'parry') return Ne.guard
  if (e.profile && n.joint && n.impact?.weight > 0) {
    let { weight: r, armored: a } = n.impact
    return t === 'finish'
      ? Ne.finish
      : t === 'bolt' && !n.finisher && r < 0.55
        ? Ne.bolt
        : t === 'cut' || a || r < 0.52
          ? Ne.graze
          : r >= 0.75 || t === 'heavy'
            ? Ne.break
            : Ne.strike
  }
  if (
    !(n.technique || n.impact === null) &&
    !(t !== 'hit' && t !== 'heavy' && t !== 'bolt' && t !== 'cut') &&
    !(n.actor !== e.player && n.actor?.side !== 'hero')
  )
    return o || e.battle.attack?.id === 'counter' || n.skill === 'counter'
      ? Ne.counter
      : t === 'bolt'
        ? n.finisher
          ? Ne.volley
          : Ne.bolt
        : t === 'heavy'
          ? Ne.heavy
          : Ne.hit
}
function j0() {
  return {
    start: new U(),
    at: new U(),
    local: new U(),
    dir: new U(),
    age: 1,
  }
}
function ai(n, e) {
  let o = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    t = Array.from(
      {
        length: os,
      },
      j0,
    ),
    r = si(n, os, o),
    a = {
      center: new U(),
      age: 1,
      strength: 0,
    },
    s = new je(),
    i = new U(),
    p = new U(),
    l = 0,
    h = !1,
    d
  function g() {
    for (let f of t) ((f.age = 1), (f.joint = f.marker = f.surface = null))
    ;((d = null), (l = 0), (a.age = 1), (a.strength = 0), (h = !1), r(t))
  }
  function m(f, y, v, u) {
    let w = t[l % os]
    ;((w.seed = ++l * 1.97), (w.age = 0), (w.profile = y))
    let b = y === Ne.hurt || y === Ne.guard,
      x = b ? v.boss : (f.actor ?? v.player)
    if (
      (w.start.set(f.x, f.y, f.z),
      w.at.copy(w.start),
      (w.surface = f.coat),
      (w.vertex = f.vertex),
      (w.joint = w.surface ? null : f.joint),
      (w.marker = b ? v.player.chest : null),
      w.joint
        ? w.local.copy(w.at).applyMatrix4(s.copy(w.joint.matrixWorld).invert())
        : w.marker && w.local.subVectors(w.at, w.marker),
      x.chest ? w.dir.subVectors(w.start, x.chest) : w.dir.set(f.x - x.x, f.y - x.y - 1.25, f.z - x.z),
      w.dir.normalize(),
      y.kind === 5)
    ) {
      let T = x.displayYaw ?? x.yaw,
        S = f.impact.side ?? 1
      ;(w.dir.multiplyScalar(-0.66),
        (w.dir.x += Math.cos(T) * S * 0.72),
        (w.dir.z -= Math.sin(T) * S * 0.72),
        (w.dir.y = f.impact.overhead ? -0.32 : 0.41),
        f.kind !== 'bolt' && p.lengthSq() > 0.01 && w.dir.addScaledVector(p, 0.22))
    } else
      b && u && w.at.distanceToSquared(u.tip) < 2.8 && u.velocity.lengthSq() > 0.1
        ? w.dir.lerp(u.velocity, 0.76)
        : !b && y.kind !== 4 && p.lengthSq() > 0.01 && w.dir.lerp(p, 0.78)
    return (
      w.dir.lengthSq() < 0.01 && w.dir.set(Math.sin(x.yaw), 0.1, Math.cos(x.yaw)),
      w.dir.normalize(),
      (a.age > 0.14 || a.strength <= y.ripple) && ((d = w), (a.age = 0), (a.strength = y.ripple)),
      y.shake
    )
  }
  function c(f, y, v, u, w) {
    a.age += f
    for (let S of t)
      S.age > 0.63 ||
        ((S.age += f),
        S.surface
          ? S.surface.getVertexPosition(S.vertex, S.at).applyMatrix4(S.surface.matrixWorld)
          : S.joint
            ? S.at.copy(S.local).applyMatrix4(S.joint.matrixWorld)
            : S.marker && S.at.addVectors(S.local, S.marker))
    let { player: b } = y
    ;(p.setScalar(0),
      b.tip && (h && i.distanceToSquared(b.tip) < 16 && p.subVectors(b.tip, i).normalize(), i.copy(b.tip)),
      (h = !!b.tip))
    let x = 0,
      T = !1
    if (y.phase !== 'entry') {
      for (let S of v) {
        let z = _0(S, y, w)
        !z || !Number.isFinite(S.x + S.y + S.z) || ((x = Math.max(x, m(S, z, y, u))), (T = !0))
      }
      if (w && !T) {
        let S = w.chest ?? {
          x: w.x,
          y: (w.y ?? 0) + 1.25,
          z: w.z,
        }
        x = m(S, Ne.counter, y, u)
      }
    }
    if ((d && a.center.copy(d.at), !o))
      for (let S of t) {
        if (S.age > 0.17) continue
        let z = (S.profile.kind === 5 ? 6.5 : 11) * S.profile.size ** 2 * Math.exp(-16 * S.age)
        z <= e.intensity ||
          ((e.intensity = z),
          e.color.setRGB(...S.profile.tint),
          e.position.copy(S.at).addScaledVector(S.dir, -0.26))
      }
    return (r(t), o ? 0 : x)
  }
  return {
    update: c,
    reset: g,
    impulse: a,
  }
}
var ri = {
    clamp: {
      color: 16763510,
      spark: 17,
      speed: 6,
      spread: TAU,
      lift: 3.2,
      light: 6,
      ripple: 0.49,
    },
    wrench: {
      color: 16773069,
      spark: 8,
      speed: 8,
      spread: 1.23,
      lift: 2.6,
    },
    fling: {
      color: 16768671,
      spark: 20,
      speed: 12,
      spread: 1.64,
      lift: 4.8,
      light: 4,
      ripple: 0.32,
    },
    slam: {
      color: 16754760,
      spark: 43,
      speed: 17,
      spread: TAU,
      lift: 6.8,
      light: 19,
      ripple: 1.28,
    },
    bounce: {
      color: 16760174,
      spark: 12,
      speed: 8,
      spread: 3.6,
      lift: 3.7,
      light: 4,
    },
  },
  I0 = {
    color: 16772309,
    spark: 2,
    speed: 2.9,
    spread: 2.8,
    lift: 1.3,
  },
  W0 = {
    color: 16760424,
    spark: 4,
    speed: 5.2,
    spread: 2.5,
    lift: 2.2,
  }
function ii({ floorAt: n }, e, o, t, r) {
  let a = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = seededRandom(87341),
    i = [],
    p = {
      age: 1,
      center: new U(),
      strength: 0,
    },
    l = new U(),
    h = new U(),
    d,
    g
  function m(w, b, x) {
    Object.hasOwn(ri, w) &&
      i.push({
        name: w,
        x: b.x,
        y: b.y ?? 0,
        z: b.z,
        weight: clamp(x, 0.5, 1.4),
      })
  }
  function c(w, b, x, T) {
    let S = Math.round(b.spark * T * (a ? 0.35 : 1)),
      z = n(w.x, w.z)
    for (let P = 0; P < S; P++) {
      let V = r(),
        M = x + (s() - 0.5) * b.spread,
        k = b.speed * T * (0.35 + s() * 0.65),
        F = 0.04 + 0.21 * s()
      ;((V.x = w.x + Math.sin(M) * F),
        (V.z = w.z + Math.cos(M) * F),
        (V.y = w.y + 0.049 + 0.094 * s()),
        (V.dx = k * Math.sin(M)),
        (V.dz = k * Math.cos(M)),
        (V.dy = b.lift * (0.17 + s() * 0.83)),
        (V.floor = z),
        (V.fresh = !0),
        (V.life = V.duration = 0.097 + s() * (0.082 + 0.016 * b.speed)),
        (V.hue = P % 5 ? b.color : 16774607),
        (V.size = (0.006 + s() * 0.009) * T))
    }
  }
  function f(w, { boss: b, grab: x }) {
    let { x: T, y: S, z, name: P, weight: V } = w,
      M = ri[P],
      k = x?.yaw ?? b.yaw,
      F = Math.sign(x?.shake) || x?.side || 1,
      A = P === 'wrench' ? b.yaw + F * TAU * 0.25 : k
    if (
      (c(w, M, A, V),
      M.ripple && ((p.age = 0), (p.strength = M.ripple * V), p.center.set(T, S + 0.18, z)),
      M.light &&
        !a &&
        t.intensity < M.light * V &&
        (t.position.set(T, S + 0.42, z), t.color.setHex(M.color), (t.intensity = M.light * V)),
      P === 'slam')
    ) {
      o.strike(T, z, k, 3.86 * V, !1, !1)
      for (let C of [-1, 1]) {
        let j = Math.sin(k + C * 1.18),
          W = Math.cos(k + C * 1.18)
        ;(h.set(T + 0.46 * j, S, z + 0.46 * W), e.scatter(h, j, W, 0.79 * V))
      }
    } else P === 'bounce' && e.scatter(w, Math.sin(k), Math.cos(k), 0.64 * V)
  }
  function y(w) {
    if (!w || w.phase === 'hold') {
      d = null
      return
    }
    let { point: b, age: x, land: T } = w,
      S = w.phase === 'ground'
    if (d !== w || g !== w.phase || (S && b.y > 0.64)) {
      ;((d = w), (g = w.phase), l.copy(b))
      return
    }
    let z = S ? 0.21 : 0.54,
      P = l.distanceTo(b)
    if (P > 4) {
      l.copy(b)
      return
    }
    let V = Math.atan2(b.x - l.x, b.z - l.z),
      M = Math.sin(V) * z,
      k = Math.cos(V) * z
    for (let F = P; F >= z; F -= z)
      if ((l.lerp(b, z / F), S)) {
        let A = clamp(1 - (x - T) / 0.67),
          C = n(l.x, l.z)
        if (C === null || A < 0.15) continue
        ;(h.set(l.x, C, l.z),
          e.scrape(h, M, k, z, A),
          e.scatter(h, -M, -k, 0.54 * A, !0),
          c(h, W0, V + Math.PI, A))
      } else c(l, I0, V + Math.PI, 0.8)
  }
  function v(w, b) {
    p.age += w
    for (let x of i) f(x, b)
    ;((i.length = 0), y(b.grab))
  }
  function u() {
    ;((d = null), (i.length = 0), (p.age = 1), (p.strength = 0))
  }
  return {
    burst: m,
    update: v,
    reset: u,
    impulse: p,
  }
}
var ci = {
    evade: {
      color: 7722495,
      sparks: 8,
      power: 0.53,
      shake: 0,
    },
    win: {
      color: 16774607,
      sparks: 72,
      power: 2.4,
      shake: 0.083,
    },
    swipe: {
      color: 16758857,
      sparks: 10,
      power: 0.78,
      shake: 0.013,
    },
    flood: {
      color: 16757042,
      sparks: 46,
      power: 2.1,
      shake: 0.059,
    },
  },
  q0 = new Map([
    ['hit', 0.014],
    ['heavy', 0.038],
    ['hurt', 0.063],
    ['parry', 0.075],
  ])
function U0(n, e, o, t, r) {
  let a = Math.sin(e.yaw),
    s = Math.cos(e.yaw)
  function i(c, f) {
    let y = t?.getObjectByName(c)
    return y ? new U().setFromMatrixPosition(y.matrixWorld) : new U(e.x + a * f, 0, e.z + s * f)
  }
  let p = i('Chest', 1.04),
    l = i('Pelvis', -0.95),
    h = new U().subVectors(p, l)
  ;((h.y = 0), h.lengthSq() < 0.04 && h.set(a, 0, s), h.normalize())
  let d = new U()
  function g(c, f, y) {
    d.set(c.x + h.z * f, 0, c.z - h.x * f)
    let v = n(d.x, d.z)
    v !== null && ((d.y = v), r(d, h.z * f, -h.x * f, y))
  }
  ;(g(p, 0, 1.03), g(l, 0, 0.73))
  for (let c of [-1, 1]) (g(p, c * 0.68, 0.59), g(l, c * 0.46, 0.39))
  let m = Math.hypot(p.x - o.x, p.z - o.z)
  return 0.088 * (1 - ze.smoothstep(m, 3.4, 22))
}
function li(n, e) {
  let { floorAt: o } = e,
    t = seededRandom(33921),
    r = ni(n, e, t),
    a = Er(n, e, r),
    s = Dr(n, e),
    i = Or(r, a, s, o),
    p = Array.from(
      {
        length: 136,
      },
      () => ({
        life: 0,
      }),
    ),
    l = Xe(
      n,
      'Impact sparks',
      new ut(),
      new He({
        transparent: !0,
        depthWrite: !1,
        blending: De,
        toneMapped: !1,
      }),
      p.length,
    ),
    h = new Ve(),
    d = new le(),
    g = new U(),
    m = new U(0, 1, 0),
    c = new ho(16757331, 0, 5)
  n.add(c)
  let f = ai(n, c),
    y = ii(e, r, a, c, T),
    v = [],
    u,
    w = 0,
    b = 0,
    x = 0
  function T() {
    return p[b++ % p.length]
  }
  function S(M, k, F, A = 1) {
    ;(y.burst(M, k, A),
      M === 'collapse' && (u = k),
      (M === 'land' || M === 'counter' || Object.hasOwn(ci, M)) &&
        v.push({
          name: M,
          point: k,
          attack: F,
        }))
  }
  function z({ name: M, point: k, attack: F }, A) {
    if (M === 'land' && F?.caught) return
    if (
      (M === 'swipe' || M === 'land'
        ? i.start(F, A) || (s.impact(F, k), (w = Math.max(w, a.impact(F, k) ?? 0)))
        : M === 'flood' && s.impact(F, k),
      M === 'land')
    ) {
      if (k === A.sun) {
        let X = g.set(k.x, 0, k.z)
        ;(r.scatter(X, 0, 0, 0.86), (w = Math.max(w, 0.047)))
      }
      return
    }
    let C = M === 'swipe',
      j = r.slash(),
      { color: W, sparks: I, power: _, shake: L } = ci[M],
      R = M === 'evade' || M === 'win' ? 0.24 : 1.16,
      G = g.set(k.x, (k.y ?? 0) + R, k.z)
    C && j && G.copy(j.tip)
    let Y = C && j ? Math.atan2(j.velocity.x, j.velocity.z) : 0,
      O = o(G.x, G.z)
    for (let X = 0; X < I; X++) {
      let Q = C ? Y + (t() - 0.5) * 1.2 : t() * TAU,
        J = (1.7 + t() * 5.4) * _,
        Z = T()
      ;((Z.x = G.x),
        (Z.y = G.y),
        (Z.fresh = !0),
        (Z.z = G.z),
        (Z.dx = Math.sin(Q) * J),
        (Z.dy = C ? -t() * 5 : (t() * 6.2 - 1.4) * _),
        (Z.dz = Math.cos(Q) * J),
        (Z.floor = O),
        (Z.life = Z.duration = (C ? 0.066 : 0.14) + t() * 0.18 * _),
        (Z.hue = W),
        (Z.size = 0.009 + t() * 0.015))
    }
    ;(c.intensity < _ * 9 && ((c.intensity = _ * 9), c.color.setHex(W), c.position.set(G.x, G.y + 0.19, G.z)),
      M === 'flood' && (w = Math.max(w, L)),
      (x = Math.max(x, L)))
  }
  function P(M, k, F) {
    c.intensity *= Math.exp(-17 * M)
    let A = u ? U0(o, u, k.player, F?.root, r.scatter) : 0
    ;((u = null), y.update(M, k))
    let C = r.update(M, k, F),
      j = r.events(k)
    if (((w = Math.max(C, A)), (x = Math.max(x * Math.exp(-14 * M), w)), k.hunt && !k.integrated)) {
      ;(f.reset(), (c.intensity = 0))
      for (let I of j) x = Math.max(x, q0.get(I.kind) ?? 0)
    } else {
      let I
      for (let _ of v) _.name === 'counter' ? (I = _.point) : z(_, k)
      ;((w = Math.max(w, i.update(M, k))),
        (x = Math.max(x, w)),
        (x = Math.max(x, f.update(M, k, j, r.slash(), I))))
    }
    ;(a.update(M, k.profile ? j : k.battle.events), s.update(M, k), (v.length = 0))
    let W = 0
    for (let I of p) {
      if (I.life <= 0) continue
      let _ = I.fresh ? 0 : M
      if (((I.fresh = !1), (I.life -= _), I.life <= 0)) continue
      ;((I.x += I.dx * _),
        (I.z += I.dz * _),
        (I.y += I.dy * _),
        (I.dy -= _ * 23),
        I.floor !== null &&
          I.y < I.floor &&
          o(I.x, I.z) === I.floor &&
          ((I.y = I.floor + 0.013), (I.dy *= -0.28), (I.dx *= 0.67), (I.dz *= 0.67)))
      let L = clamp((1.8 * I.life) / I.duration)
      g.set(I.dx, I.dy, I.dz)
      let R = Math.min(0.21, g.length() * 0.015)
      ;(h.position.set(I.x, I.y, I.z),
        h.scale.set(I.size * L, L * R, I.size * L),
        h.quaternion.setFromUnitVectors(m, g.normalize()),
        h.updateMatrix(),
        l.setMatrixAt(W, h.matrix),
        l.setColorAt(W++, d.setHex(I.hue).multiplyScalar(L * 1.84)))
    }
    return (Ce(l, W), j)
  }
  function V() {
    ;(r.reset(), i.reset(), y.reset(), f.reset(), a.reset(), s.reset(), (v.length = 0), (u = null))
    for (let M of p) M.life = 0
    ;((w = x = c.intensity = b = 0), Ce(l, 0))
  }
  return {
    burst: S,
    slash: r.slash,
    get impulse() {
      if (y.impulse.age < 0.36) return y.impulse
      let M = f.impulse,
        k = s.impulse
      return M.age < 0.36 && M.strength > 0 && (k.age > 0.14 || M.strength >= k.strength) ? M : k
    },
    update: P,
    reset: V,
    get ground() {
      return w
    },
    get shake() {
      return x
    },
  }
}
var L0 = `
  varying vec3 wall;
  void main(){
    wall = (modelMatrix * vec4(position,1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(wall,1.);
  }
`,
  R0 =
    Te +
    `
  varying vec3 wall;
  uniform vec2 hero;
  uniform float seconds, charge;
  void main(){
    float proximity=1.-smoothstep(.52,4.5,length(wall.xz-hero));
    float front=smoothstep(2.8,6.5,length(cameraPosition.xz-wall.xz));
    float pulse=.24+proximity*.65+charge*.31;
    float h=max(0.,wall.y);
    vec2 p=wall.xz*1.4;
    vec2 tangent=normalize(vec2(-p.y,p.x));
    vec2 q=p+tangent*(seconds*-1.2-h*1.76);
    float swells=wind(p*.48+vec2(.26,-.37)*seconds);
    float ripple=wind(q*2.3+vec2(0.,h*2.2-seconds*.93));
    float crest=(.08+.53*swells*swells+.15*ripple)*pulse;
    float flare=exp(-h*4.8/(crest+.064));
    float arc=wisp(h-crest,.008)*smoothstep(.28,.72,swells);
    float heat=exp(-h*1.5/(crest+.06))*ripple;
    float veil=1.-smoothstep(.04,1.,h);
    vec3 gold=vec3(3.4,1.31,.22)*flare+vec3(1.8,.45,.06)*heat;
    gold+=vec3(2.2,1.36,.48)*(.35+pulse)*arc;
    gl_FragColor=vec4(gold,front*veil*(.55+.4*proximity+.13*charge));
    #include <colorspace_fragment>
  }
`
function pi(n, { radius: e }) {
  let o = {
      seconds: {
        value: 0,
      },
      charge: {
        value: 0,
      },
      hero: {
        value: new bt(),
      },
    },
    t = new ue({
      uniforms: o,
      vertexShader: L0,
      fragmentShader: R0,
      transparent: !0,
      depthWrite: !1,
      blending: De,
      side: be,
      forceSinglePass: !0,
    }),
    r = new de(new Tt(e + 0.23, e + 0.065, 1.15, 224, 1, !0), t)
  return (
    (r.name = 'Brass rim \xB7 heat'),
    (r.position.y = 0.575),
    n.add(r),
    (a, s) => {
      ;((r.visible = a.integrated && a.phase === 'fight'),
        (o.seconds.value = a.time),
        (o.charge.value = s),
        o.hero.value.set(a.player.x, a.player.z))
    }
  )
}
function B0(n, { bridgeStart: e, radius: o }, t) {
  if (!t?.runClip) return () => {}
  let r = t.root.getObjectByProperty('name', 'Root'),
    a = t.root.getObjectsByProperty('isSkinnedMesh', !0).find((c) => c.material.name === 'Sable'),
    s = r.clone(),
    i = new Map()
  s.traverse((c) => {
    c.isBone ? ((c.matrixWorldAutoUpdate = !0), i.set(c.name, c)) : (c.visible = !1)
  })
  let p = new Ws(
      a.skeleton.bones.map((c) => i.get(c.name)),
      a.skeleton.boneInverses,
    ),
    l = new ft()
  l.name = 'Lion \xB7 returning shadow'
  let h = new He({
    color: 1576734,
    side: be,
  })
  h.onBeforeCompile = (c) => {
    c.vertexShader = c.vertexShader.replace(
      '#include <skinning_vertex>',
      `#include <skinning_vertex>
 transformed.x -= .61 * transformed.y;`,
    )
  }
  let d = new Do(a.geometry, h)
  ;((d.frustumCulled = !1), d.bind(p, a.bindMatrix), l.add(s, d), n.add(l))
  let g = new go(l),
    m = g.clipAction(t.runClip).play()
  return (
    (m.paused = !0),
    (c, f) => {
      if (((l.visible = f > 0), !l.visible)) return
      let v = f * 7.63,
        u = Math.max(1, Math.hypot(c.x, c.z - o)),
        w = Math.atan2(-c.x, o - c.z),
        b = Math.min(v / u, 1),
        x = lerp(c.z, o, b) + Math.max(v - u, 0)
      if (((l.visible = x < e), !l.visible)) return
      let T = 0.225 * smoothStep(f / 0.18)
      ;(l.position.set(lerp(c.x, 0, b), 0.052, x),
        (l.rotation.y = w * (1 - smoothStep((v - u + 1.28) / 2.56))),
        l.scale.set(T, 0.005, T),
        (m.time = ((v / 0.98) % 1) * t.runClip.duration),
        g.update(0))
    }
  )
}
function fi(n, e, o) {
  let t = B0(n, e, o),
    r = new U(),
    a,
    s = [-1, 1].map((i) => {
      let p = new ft(),
        l = new Yt(0.54, 24, 18, 0, Math.PI)
      l.rotateY(i * Math.PI * 0.5)
      let h = new de(
          l,
          new He({
            color: 591388,
            side: be,
          }),
        ),
        d = new de(
          new Us(0.54, 28),
          new He({
            color: 16767610,
            side: be,
            toneMapped: !1,
          }),
        )
      return (
        (d.rotation.y = Math.PI * 0.5),
        p.add(h, d),
        n.add(p),
        {
          part: p,
          side: i,
        }
      )
    })
  return (i, p, l) => {
    let h = !i.hunt && i.phase === 'victory'
    ;(h || (a = void 0), h && a !== i && ((a = i), i.sun ? r.set(i.sun.x, 0.7, i.sun.z) : r.copy(p)))
    let d = i.endAge,
      g = h && d < 1.23
    for (let { part: m, side: c } of s) {
      if (((m.visible = g), !g)) continue
      let f = smoothStep(d / 0.62)
      ;(m.position.copy(r),
        m.quaternion.copy(l.quaternion),
        m.translateX(c * (0.012 + f * 0.94)),
        m.translateY(0.57 * f - 0.68 * d * d),
        m.rotateY(-c * 0.82 * f),
        m.rotateZ(c * 0.61 * f),
        m.scale.setScalar(0.81 * (1 - smoothStep((d - 0.42) / 0.81))))
    }
    t(r, h ? d - 0.43 : 0)
  }
}
var di = new Map([
  ['vice', ['Jaw']],
  ['hunt-bite', ['Jaw']],
  ['horn-hook', ['Head']],
  ['shoulder-roll', ['Upper_FL', 'Upper_FR']],
  ['furrows', ['Paw_FL', 'Paw_FR']],
  ['mule-kick', ['Paw_HL', 'Paw_HR']],
  ['headlong', ['Head']],
  ['hunt-rush', ['Head']],
  ['pounce', ['Paw_FL', 'Paw_FR']],
  ['hunt-pounce', ['Paw_FL', 'Paw_FR']],
  ['bank-shot', ['Paw_FL', 'Paw_FR']],
  ['cutoff', ['Upper_FL', 'Upper_FR']],
  ['overrun', ['Paw_HL', 'Paw_HR']],
  ['tail-scythe', ['Tail_17']],
  ['sundial', ['Tail_17']],
  ['skewer', ['Tail_17']],
  ['stone-skip', ['Tail_17']],
  ['fault-line', ['Tail_17']],
  ['black-noon', ['Paw_FL', 'Paw_FR']],
  ['the-long-jump', ['Paw_FL', 'Paw_FR']],
  ['gutter', ['Head']],
  ['sun-dog', ['Jaw']],
])
function G0(n, e) {
  if (!n) return () => {}
  let o = new Map(),
    t = new Set([...di.values()].flat())
  for (let a of t) {
    let s = n.root.getObjectByName(a)
    if (!s) continue
    let i = Array.from(
      {
        length: 14,
      },
      () => new U(),
    )
    o.set(a, {
      bone: s,
      points: i,
    })
  }
  let r
  return (a) => {
    let s = di.get(a?.key)
    if (!s) return
    let i = a.active > 0.37 ? 0.11 : 0.19,
      p = a.wind - a.elapsed,
      l = smoothStep(1 - p / (a.key === 'bank-shot' || a.key === 'the-long-jump' ? a.wind * 0.7 : 0.51))
    for (let h of s) {
      let d = o.get(h)
      if (!d) continue
      let { points: g, bone: m } = d
      if (r !== a) for (let c of g) c.t = -1 / 0
      if (a.elapsed !== g[0].t) {
        let c = g.pop()
        ;(m.getWorldPosition(c), (c.t = a.elapsed), g.unshift(c))
      }
      for (let c = 1; c < g.length; c++) {
        let f = (1 - (a.elapsed - g[c].t) / i) * l
        if (f <= 0 || !Number.isFinite(f)) break
        let y = (a.key === 'tail-scythe' ? 0.087 : 0.057) * f
        e(g[c - 1], g[c], y, a.key === 'tail-scythe' ? 7532031 : 16762233, f * 0.92)
      }
    }
    r = a
  }
}
function D0({ radius: n }, e, o) {
  let t = e.track.yaw,
    r = clamp((e.elapsed - 0.62) / 0.19)
  if (r)
    for (let a = 0; a < 152; a++) {
      let s = (a * 0.617 + e.elapsed * (1 + (a % 3))) % 1,
        i = st(e.track, t, e.wave + Math.sin(a) * To.width * 0.4, n * Math.sin(a * 71.15)),
        p = 0.021 * (1 - s) * r
      i.x ** 2 + i.z ** 2 > n * n ||
        o.add(i.x, 0.06 + 0.42 * s, i.z, p, p * 11, p, -0.94, t, 0, a % 3 ? 16761449 : 6614015, 1.38)
    }
}
function E0(n, e, o) {
  let { radius: t } = n,
    r = seededRandom(34187),
    a = Array.from(
      {
        length: 108,
      },
      () => ({
        shift: r(),
        phase: r(),
        speed: r() * 7 + 4,
        width: r() * 0.015 + 0.006,
        spin: r() * 6.28,
      }),
    ),
    s = [],
    i = []
  function p(g) {
    mo(g) || s.push(g)
  }
  let l,
    h,
    d = 0
  return (g, m) => {
    if (
      ((m.phase !== 'fight' || m.time < d) && ((i.length = 0), (l = void 0)),
      (d = m.time),
      (s.length = 0),
      g && !g.shade && Nn(n, g, p),
      s.length)
    ) {
      let f = g.elapsed >= g.wind && g !== l
      f && ((l = g), (h = m.time), (i.length = 0))
      let y = clamp(g.elapsed / g.wind),
        v = Math.round(14 + 94 * smoothStep(y)),
        u = 0.092 + 0.54 * smoothStep((y - 0.34) / 0.64)
      for (let w = 0; w < v; w++) {
        let b = a[w],
          x = s[w % s.length],
          T = x.shape === 'arc',
          S = T ? 2 * x.outer * x.arc : x.length,
          z = (b.phase + g.elapsed * (1.3 + b.shift)) % 1,
          P = (b.shift + (g.elapsed * b.speed) / Math.max(S, 1.5)) % 1,
          V = b.phase * 0.14,
          M = T ? x.yaw + x.arc * (2 * P - 1) : x.yaw,
          k = T ? st(x, M, x.outer - V) : st(x, M, x.length * P, Math.sign(b.phase - 0.5) * (x.width - V))
        if (k.x * k.x + k.z * k.z > t * t) continue
        let F = T ? M + Math.PI * 0.5 : M,
          A = x.active ? 1 : u,
          C = 4 * z * (1 - z),
          j = b.width * C,
          W = x.kind === 'low' ? 12185087 : w % 4 ? 16756040 : 16772541
        e.add(
          k.x,
          0.05 + C * b.phase * (0.043 + A * 0.22),
          k.z,
          j,
          j * (3 + b.speed * 0.68),
          j,
          1.4 - 0.28 * z,
          F,
          0,
          W,
          A * C,
        )
        let I = g.key === 'fault-line' && x.shape === 'strip'
        f &&
          !I &&
          x.active &&
          i.length < 37 &&
          w % 2 &&
          i.push({
            x: k.x,
            z: k.z,
            angle: b.spin,
            speed: b.speed * 0.26,
            rise: b.phase * 3.64 + 1.34,
            size: b.width * 4.81,
            hue: W,
          })
      }
    }
    if (!i.length) return
    let c = m.time - h
    if (c > 0.52) {
      i.length = 0
      return
    }
    for (let f of i) {
      let y = 0.04 + f.rise * c - 10 * c * c
      if (y < 0.017) continue
      let { x: v, z: u } = st(f, f.angle, f.speed * c),
        w = f.size * (1 - smoothStep(c / 0.5))
      ;(o.add(v, y, u, w, w * 0.49, w * 0.71, c * 14.36, f.angle, c * 8.76, 14335910),
        e.add(
          v,
          y + w * 0.52,
          u,
          w * 0.26,
          w * 0.7,
          w * 0.21,
          c * 16,
          f.angle,
          0,
          f.hue,
          0.87 * (1 - smoothStep(c / 0.25)),
        ))
    }
  }
}
function ui(n, e, o, t, r, a) {
  let s = E0(n, t, a),
    i = G0(e, o),
    p = e?.root.getObjectByName('Tail_17'),
    l = new U(),
    h = new U()
  return (d, g) => {
    if ((s(d, g), !d)) return
    i(d)
    let m = clamp(d.elapsed / d.wind)
    if (d.key === 'tail-scythe' || d.key === 'sundial') {
      let c = d.key === 'tail-scythe',
        f = c ? smoothStep((m - 0.58) / 0.47) : m,
        y = d.direction + lerp(-d.arc, d.arc, f),
        v = st(d.origin, y, d.reach)
      if (
        (c && p ? p.getWorldPosition(l) : l.set(d.origin.x, 0.09, d.origin.z),
        h.set(v.x, c ? 0.18 : 0.09, v.z),
        o(l, h, c ? 0.043 : 0.062, c ? 6937855 : 16761449, c ? f : 0.87),
        c)
      )
        for (let u = 0; u < 52; u++) {
          let w = (u * 0.618 + d.elapsed * 3) % 1,
            b = st(d.origin, y - w * 0.61, d.reach * (1 - 0.17 * ((u * 0.482) % 1))),
            x = 0.024 * (1 - w)
          t.add(b.x, 0.06 + 0.29 * w, b.z, x, x * 6, x, 1.49, y, 0, 7533567, f)
        }
    }
    if ((d.key === 'black-noon' && !d.resolved && D0(n, d, t), d.key === 'pinwheel')) {
      let c = d.axis + d.side * 1.68 * d.progress
      for (let f = 0; f < 3; f++)
        r.add(0, 1.27, 0, 1.25, 1.25, 1.25, Math.PI / 2 + f * 0.27, c + f * 2.08, 0, 16761449, 1.14)
    }
  }
}
function hi(n, e) {
  let { radius: o } = e,
    t = seededRandom(58960),
    r = e.leafSprite(n, t),
    a = new ge(1, 1, 2, 1).rotateX(-Math.PI / 2)
  ;(a.attributes.position.setY(1, 0.11), a.attributes.position.setY(4, 0.058))
  let s = Xe(
    n,
    'Lion \xB7 windblown leaves',
    a,
    new gt({
      map: r,
      alphaTest: 0.41,
      side: be,
      emissive: 1180674,
    }),
    384,
  )
  s.receiveShadow = !0
  let i = new Ve(),
    p = new le(0.85, 0.022, 0.005),
    l = new le(1.6, 0.28, 0.009),
    h = new le(2.5, 1.25, 0.18),
    d = Array.from(
      {
        length: s.instanceMatrix.count,
      },
      () => ({
        a: t(),
        b: t(),
        c: t(),
        spin: t() * TAU,
        ember: p.clone().lerp(l, t() ** 0.59),
        leaf: p.clone().multiplyScalar(0.43 + t() * 0.77),
      }),
    ),
    g = 0
  function m(u, w, b, x, T, S, z, P) {
    let V = u.x + Math.sin(w) * b + Math.cos(w) * x,
      M = u.z + Math.cos(w) * b - Math.sin(w) * x
    V * V + M * M > (o + 1.8) ** 2 ||
      (i.position.set(V, T, M),
      i.scale.setScalar(S),
      i.rotation.set(z, z * 2.39, z * 0.67),
      i.updateMatrix(),
      s.setMatrixAt(g, i.matrix),
      s.setColorAt(g, P),
      g++)
  }
  let c = d.slice(0, 91)
  function f(u) {
    for (let w of c) {
      let b = ((w.a + u.elapsed * (0.69 + 0.25 * w.c)) % 1) ** 1.68,
        x = w.spin + u.elapsed * 7.8,
        T = (1 - b) * 2.04
      m(
        u.origin,
        u.direction,
        11 - b * 9,
        T * Math.sin(x + b * 3.2),
        0.15 + b * 1.24 + w.b * 0.37,
        (0.19 + 0.17 * w.b) * smoothStep((1 - b) / 0.21) * smoothStep(b / 0.063),
        x,
        w.leaf,
      )
    }
  }
  function y(u) {
    for (let w of u.zones) {
      if (w.shape !== 'strip') continue
      let b = Math.max(0, Math.round(w.length * 4.96))
      for (let x = 0; x < b; x++) {
        let T = d[x],
          S = T.spin + u.elapsed * (4.5 + T.b * 2),
          z = w.length * T.a * 0.43 - u.elapsed * 5.7
        m(
          w,
          w.yaw,
          w.length * T.a,
          (Math.sin(S) * 0.47 + Math.cos(z) * 0.49) * w.width,
          0.31 + T.c * 2.41 + 0.19 * Math.cos(S) + 0.11 * Math.sin(z),
          (0.19 + T.b * 0.23) * smoothStep(u.winding / 0.37),
          S,
          mo(w) ? T.leaf : T.ember,
        )
      }
    }
  }
  function v(u) {
    let w = smoothStep((u.winding - 0.93) / 0.07) + smoothStep(u.progress) * 5.5,
      b = Math.min(u.elapsed, 0.34) + w
    for (let x of d) {
      let T = x.spin,
        S = (0.33 + 0.67 * x.a) * 10 + w * (3 + 1.9 * x.b)
      m(
        u.origin,
        T,
        S,
        0.48 * Math.sin(T + b * 6),
        0.41 + x.c * 2.5 + 0.37 * Math.cos(b * 3.4 + T),
        (0.18 + 0.13 * x.b) * smoothStep(u.elapsed / 0.21) * smoothStep((1 - u.progress) / 0.17),
        b * 3.6 + x.spin,
        x.leaf,
      )
    }
  }
  return (u) => {
    if (((g = 0), u?.key === 'inhale' && f(u), u?.key === 'falling-leaf')) {
      let w = u.objects[0]
      ;(i.position.set(w.x, w.y, w.z),
        i.rotation.set(1.49, w.yaw, Math.cos(u.winding * TAU * 2) * 0.74, 'YXZ'),
        i.scale.setScalar(2.21),
        i.updateMatrix(),
        s.setMatrixAt(g, i.matrix),
        s.setColorAt(g, h),
        g++)
    }
    ;(u?.key === 'red-wind' && y(u), u?.key === 'last-breath' && v(u), Ce(s, g))
  }
}
var O0 = `
  attribute vec4 rootPoint;
  attribute vec4 tipPoint;
  attribute vec4 helix;
  attribute vec4 energy;
  varying vec4 light;
  varying vec4 ribbon;
  uniform float seconds;

  vec2 crackle(vec2 p) {
    vec3 q=fract(p.xyx*vec3(.1139,.1271,.1923));
    q+=dot(q,q.yzx+17.39);
    return fract((q.xx+q.yz)*q.zy)-.5;
  }

  vec4 path(float t,vec3 u,vec3 v) {
    float bulge=4.*t*(1.-t);
    float angle=t*helix.z+helix.w+seconds*4.65;
    float flicker=seconds*19.+helix.w;
    vec2 n=vec2(t*67.31+helix.w,floor(flicker));
    vec2 jitter=mix(crackle(n),crackle(n+vec2(0.,1.)),smoothstep(.09,.92,fract(flicker)));
    vec2 coil=vec2(cos(angle),sin(angle))*helix.y;
    coil+=jitter*tipPoint.w;
    vec3 p=mix(rootPoint.xyz,tipPoint.xyz,t);
    p+=bulge*(u*coil.x+v*coil.y+vec3(0.,helix.x,0.));
    return modelViewMatrix*vec4(p,1.);
  }

  void main(){
    vec3 delta=tipPoint.xyz-rootPoint.xyz;
    float span=length(delta);
    vec3 axis=delta/max(.001,span);
    vec3 ref=abs(axis.y)>.93?vec3(0.,0.,1.):vec3(0.,1.,0.);
    vec3 u=normalize(cross(axis,ref));
    vec3 v=cross(u,axis);
    float t=uv.x;
    vec4 p=path(t,u,v);
    vec4 behind=path(max(0.,t-SEGMENT_STEP),u,v);
    vec4 ahead=path(min(1.,t+SEGMENT_STEP),u,v);
    vec2 direction=behind.xy*ahead.z-ahead.xy*behind.z;
    vec2 normal2d=vec2(direction.y,-direction.x)/max(length(direction),.000001);
    float taper=.22+.78*sqrt(max(0.,4.*t*(1.-t)));
    float width=max(rootPoint.w*taper,-p.z*.0042);
    p.xy+=normal2d*position.y*width;
    light=vec4(energy.rgb,energy.a*smoothstep(.75,3.6,-p.z)*taper);
    ribbon=vec4(position.y,t,t*span,helix.w);
    gl_Position=projectionMatrix*p;
  }
`,
  Y0 =
    Te +
    `
  varying vec4 light;
  varying vec4 ribbon;
  uniform float seconds;

  void main(){
    float x=ribbon.x;
    float s=ribbon.z;
    float seed=ribbon.w;
    float flow=s*1.2-seconds*8.1;
    float eddy=wind(vec2(flow*.71+seed,x*1.6+seconds*.7));
    float edge=1.-smoothstep(.55,1.,abs(x));
    float taper=smoothstep(0.,.08,ribbon.y)*smoothstep(0.,.06,1.-ribbon.y);
    #ifdef WAKE
      float whorl=wind(vec2(flow+eddy*2.8,x*4.1+seed+seconds*.92));
      float lace=wind(vec2(flow*2.7-eddy*3.,x*8.+seed+whorl*3.));
      float smoke=eddy*.36+whorl*.47+lace*.17;
      float spiral=abs(x+(whorl-.5)*.56+(lace-.5)*.22);
      float body=smoothstep(.07,.52,smoke-spiral*.34);
      float heat=smoothstep(.41,.77,smoke)*smoothstep(.2,.64,spiral);
      vec3 soot=mix(vec3(.006,.004,.017),vec3(.057,.022,.082),smoke*smoke);
      gl_FragColor=vec4(soot+light.rgb*heat*.52,body*light.a*edge*taper);
    #else
      float fleck=wind(vec2(flow*2.83+seed,eddy*2.+x*.66));
      float arc=x+.11*(eddy-.5);
      float filament=wisp(arc,.079+.04*fleck);
      float heat=exp(-abs(arc)*7.1);
      float fork=wisp(x+.67*(fleck-.5),.033)*eddy*eddy;
      float pulse=pow(.5+.5*cos(flow*.85+seed),6.);
      float outer=exp(-2.5*abs(x))*(.17+.25*eddy);
      float f=filament*.83+heat*.53+fork+outer;
      vec3 c=mix(light.rgb,vec3(1.29,1.18,.93),filament*.67+heat*.24);
      float intensity=(.57+.41*fleck+.63*pulse)*f*light.a;
      gl_FragColor=vec4(c,clamp(intensity*(.46+.54*taper)*edge,0.,1.));
    #endif
    #include <colorspace_fragment>
  }
`
function ns(n, e) {
  let o = e ? 32 : 64,
    t = e ? 24 : 52,
    r = new ge(2, 2, t),
    a = new nt()
  ;(a.setIndex(r.index),
    a.setAttribute('position', r.attributes.position),
    a.setAttribute('uv', r.attributes.uv))
  let [s, i, p, l] = ['rootPoint', 'tipPoint', 'helix', 'energy'].map((y) => {
      let v = new kt(new Float32Array(4 * o), 4)
      return (v.setUsage(Re), a.setAttribute(y, v), v)
    }),
    h = new ue({
      defines: {
        SEGMENT_STEP: 1 / t,
        WAKE: e,
      },
      uniforms: {
        seconds: {
          value: 0,
        },
      },
      transparent: !0,
      side: be,
      forceSinglePass: !0,
      depthWrite: !1,
      toneMapped: !1,
      blending: e ? Ms : De,
      vertexShader: O0,
      fragmentShader: Y0,
    }),
    d = new de(a, h)
  ;((d.name = e ? 'Lion \xB7 eclipse wakes' : 'Lion \xB7 solar filaments'),
    (d.visible = !1),
    (d.frustumCulled = !1),
    (d.renderOrder = e ? 4 : 6),
    n.add(d))
  let g = new le(),
    m = 0
  function c(y, v, u, w, b, x, T, S = 0, z = 1.47) {
    if (m >= o || w < 0.006) return
    let P = Math.hypot(y.x - v.x, y.y - v.y, y.z - v.z)
    if (P < 0.04) return
    let V = e ? 0 : Math.min(b * 0.65, P * 0.035)
    ;(s.setXYZW(m, y.x, y.y, y.z, b),
      i.setXYZW(m, v.x, v.y, v.z, V),
      p.setXYZW(m, x, T, z * 2 * Math.PI, S),
      g.setHex(u),
      l.setXYZW(m, g.r, g.g, g.b, w),
      m++)
  }
  function f(y) {
    ;((d.visible = m > 0),
      (a.instanceCount = m),
      m &&
        ((h.uniforms.seconds.value = y),
        (s.needsUpdate = i.needsUpdate = p.needsUpdate = l.needsUpdate = !0)),
      (m = 0))
  }
  return {
    add: c,
    flush: f,
  }
}
function gi(
  n = {
    value: -1,
  },
) {
  return new ue({
    toneMapped: !1,
    uniforms: {
      seconds: {
        value: 0,
      },
      sunAge: n,
    },
    vertexShader: `
      varying vec3 p;
      varying float facing;
      void main() {
        p=position;
        vec4 point=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);
        facing=dot(-normalize(point.xyz),n);
        gl_Position=projectionMatrix*point;
      }
    `,
    fragmentShader:
      Te +
      `
      varying vec3 p;
      varying float facing;
      uniform float seconds;
      uniform float sunAge;
      void main() {
        vec3 local=normalize(p);
        vec2 flow=vec2(local.x+local.z*.81,local.y+local.x*.16);
        float eddy=wind(flow*3.+vec2(seconds*.82,0.));
        float soot=wind(flow*vec2(8.,19.)+vec2(seconds*1.9,eddy*3.7));
        float rim=pow(1.-clamp(facing,0.,1.),3.3);
        float lava=pow(soot,4.)*smoothstep(.33,.87,eddy);
        vec3 c=vec3(.003,.002,.013)+vec3(.034,.007,.065)*soot*eddy;
        c+=vec3(.83,.13,.03)*lava*(.22+rim);
        c+=vec3(1.53,.66,.13)*rim*(.37+.92*eddy);
        if(sunAge>=0.){
          float heat=smoothstep(.06,.96,facing*.71+eddy*.27+soot*.24);
          c=mix(vec3(1.,.17,.015),vec3(1.,.97,.77),heat);
          c+=vec3(.31,.37,.17)*(lava+rim);
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `,
  })
}
function ss(n) {
  let e = new jt(1, n),
    o = e.getAttribute('position'),
    t = new U()
  for (let r = 0; r < o.count; r++) {
    t.fromBufferAttribute(o, r)
    let { x: a, y: s, z: i } = t,
      p =
        Math.sin(a * 5.1 + i * 2.94) * Math.sin(s * 4.3 - i * 3.81) +
        0.37 * Math.sin(a * 13.3 + i * 8.17 + s * 9),
      l =
        1 /
        Math.max(
          0.99,
          Math.abs(s - 0.32 * a) * 1.24,
          Math.abs(0.53 * a + 0.85 * i) * 1.41,
          0.96 * a - 0.77 * i,
          0.56 * s - 1.22 * i,
          -1.09 * a - 0.84 * s,
        )
    ;(t.multiplyScalar(l * (1 + 0.12 * p)), o.setXYZ(r, t.x * 0.93 + 0.17 * t.y, t.y + 0.14 * t.z, t.z))
  }
  return (e.computeVertexNormals(), e)
}
function mi() {
  let n = new qe({
    roughness: 0.44,
    metalness: 0.33,
    flatShading: !0,
  })
  return (
    (n.onBeforeCompile = (e) => {
      let o = `varying vec3 mineral;
varying float cut;
`
      ;((e.vertexShader =
        o +
        e.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      mineral=position;
      cut=float(gl_InstanceID)*3.482;
    `,
        )),
        (e.fragmentShader =
          o +
          Te +
          e.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            `
       #include <emissivemap_fragment>
       {
         vec2 q=vec2(mineral.x+mineral.z*.54,mineral.y-mineral.z*.65)+cut;
         float rock=wind(q*3.7);
         float detail=wind(q*14.6+1.7*rock);
         float chips=wind(q*52.+detail*1.47);
         float surface=.58*rock+.28*detail+.14*chips;
         float split=abs(fract(q.x*.93+q.y*.41+surface*.61)-.5);
         float branch=abs(fract(q.y*1.21-q.x*1.46+detail*.23+rock*.29)-.5);
         float seam=min(split,branch+.34*max(0.,.52-surface));
         float thread=wisp(seam,.014);
         float heat=pow(max(0.,1.-seam*3.42),3.);
         float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
         diffuseColor.rgb*=vec3(.052,.024,.11)*(.39+1.4*surface);
         vec3 lava=vec3(.58,.039,1.44)*(.81*heat+2.4*thread)+vec3(1.6,.55,.26)*thread;
         totalEmissiveRadiance+=lava*smoothstep(.05,.77,surface)+vec3(.52,.084,1.23)*edge*(.26+.81*surface);
       }
    `,
          )))
    }),
    n
  )
}
var Ct = 16751130,
  as = 7595263,
  Qe = 16731154,
  rs = 12737023
function Fe(n, e, o, t, r) {
  return n.set(e.x + Math.sin(o) * t, r, e.z + Math.cos(o) * t)
}
function yi(n, { gateHeight: e, innerRing: o, outerRing: t, radius: r }, a) {
  let s = ns(n, !1),
    i = ns(n, !0),
    p = new U(),
    l = new U(),
    h = new U(),
    d = new U(),
    g = new U(),
    m = new U()
  function c(x, T, S, z, P, V = 0) {
    s.add(x, T, S, z, 0.19 + P * 0.14, V, P * 0.13)
    for (let M = 0; M < 2; M++) s.add(x, T, S, z * 0.72, 0.14 + P * 0.09, V, P, Math.PI * M, 1.86)
  }
  function f(x, T, S, z, P, V) {
    ;(i.add(x, T, S, z * 0.86, P, V, P * 0.19),
      s.add(x, T, S, z * 0.86, P * 0.19, V, P * 0.29, 0.7, 1.21),
      s.add(x, T, S, z * 0.48, P * 0.15, V, P * 0.48, 3.97, 1.72))
  }
  function y(x, T, S, z, P, V, M, k) {
    for (let F = 0; F < k; F++) {
      let A = V + (TAU * F) / k
      ;(Fe(p, x, A, S, T),
        Fe(l, x, A + TAU / k, S, T),
        s.add(p, l, z, P, 0.21, M * (0.61 + 0.31 * Math.sin(A * 3)), 0.21, A, 1.12))
    }
  }
  function v(x, T, S, z, P, V, M) {
    let k = clamp(S - 0.32)
    ;(g.lerpVectors(x, T, S),
      m.lerpVectors(x, T, k),
      (g.y += 4 * z * S * (1 - S)),
      (m.y += 4 * z * k * (1 - k)),
      a(g, P, M),
      f(m, g, Qe, V, P * 1.14, z * (S - k) ** 2))
  }
  function u(x, T, S, z) {
    let P = x.elapsed,
      V = smoothStep((x.winding - 0.22) / 0.68)
    for (let M = 0; M < x.objects.length; M++) {
      let k = x.objects[M]
      if (k.type === 'orb') {
        if (x.key === 'black-rain') {
          let F = 1 - clamp((k.y - 0.29) / 6.53),
            A = Math.sin(k.x * 2.17 + k.z * 8.34) * Math.PI
          ;(Fe(d, k, A, 2.2, 6.82 + 0.54 * Math.sin(A + P * 3)),
            v(d, h.set(k.x, 0.29, k.z), F, 0.97, k.size * V, S, z))
          continue
        }
        if (x.key === 'sunspots') {
          if (
            (d.set(x.gate.x, e, x.gate.z),
            v(d, k, smoothStep(x.winding), 7.55, k.size, S * (1 - smoothStep(x.progress / 0.28)), z),
            x.live)
          ) {
            let F = x.zones[M * 2 + 1].outer
            y(k, 0.16, F, Qe, S * 0.74, P, 0.62, 8)
          }
          continue
        }
        if ((a(k, k.size, z), x.key === 'black-marble' || x.key === 'orbit' || x.key === 'fracture')) {
          let F =
              x.key === 'orbit'
                ? Math.atan2(k.x - x.origin.x, k.z - x.origin.z) + (x.side * Math.PI) / 2
                : Math.atan2(k.x - x.origin.x, k.z - x.origin.z),
            A = Math.min(9, 2.4 + k.size * 4) * smoothStep(x.progress / 0.18)
          ;(Fe(p, k, F, -A, k.y + k.size * 0.49),
            f(p, k, rs, S, k.size * 1.32, 0.46),
            x.key === 'orbit' && c(T, k, Qe, S * 0.73, 0.27, 0.68))
        }
        if (x.key === 'false-moon') {
          let F = smoothStep((x.winding - 0.27) / 0.73),
            A = x.zones[0].outer
          for (let C = 0; C < 5; C++) {
            let j = (TAU * C) / 5 + P * 1.62
            ;(Fe(p, k, j, A * (1 - smoothStep(x.progress)), 0.09),
              Fe(l, k, j + 1.8, k.size * 0.91, k.y),
              f(p, l, Qe, S * F * 0.87, 1.15, 1.24))
          }
          y(k, k.y, 2.81, Ct, S * F, -P, 1.16, 8)
        }
      }
    }
    if (x.key === 'fracture' && x.objects.length === 2) {
      let M = x.zones.at(-1).kind === 'low' ? as : Qe
      c(x.objects[0], x.objects[1], M, S, 0.16)
    }
    if (x.key === 'shadow-bite')
      for (let M of x.zones)
        (Fe(p, M, M.yaw, 0, 0.22), Fe(l, M, M.yaw, M.length, 0.61), f(p, l, rs, S, 1.34, 0.86))
  }
  function w(x, T, S, z) {
    let P = x.gate
    if (!P) return
    let V = smoothStep(x.elapsed / 0.61)
    ;(p.set(P.x, e, P.z).lerp(T, 1 - V), (p.y += 2.52 * Math.sin(V * Math.PI)))
    let M = smoothStep((z - 0.61) / 0.39)
    if (x.key === 'black-noon' || x.shade) {
      let k = x.key === 'black-noon' ? as : Ct
      if (
        (c(T, p, k, S * (0.27 + 0.52 * M), 0.86, 1.28),
        x.other && c(T, l.set(x.other.x, e, x.other.z), Ct, S * M, 0.87, 2.14),
        x.shade)
      ) {
        let F = P.yaw + Math.PI
        for (let A = 0; A < 7; A++) {
          let C = F + (A - 3) * 0.25 + 0.12 * Math.sin(x.elapsed * 5 + A)
          ;(Fe(l, P, C, r * (0.5 + 0.47 * M), 0.25), s.add(p, l, Ct, S * M * 0.42, 0.45, 1.78, 0.6, A))
        }
      }
    }
    if ((x.key === 'bank-shot' || x.key === 'the-long-jump') && x.flight) {
      let k = x.ascent.gate,
        F = smoothStep((x.elapsed - x.ascent.peak + 0.24) / 0.35)
      for (let A = -1; A <= 1; A += 2)
        (Fe(p, k, P.yaw + (A * Math.PI) / 2, 2.33, e),
          Fe(l, T, P.yaw + (A * Math.PI) / 2, 0.79, T.y),
          f(p, l, Ct, S * F, 1.1, 2.07))
    }
    if (
      x.key === 'needles-eye' &&
      (l.set(x.target.x, 0.21, x.target.z), c(p, l, Ct, S * (0.19 + 0.77 * M), 0.98 - 0.76 * M), x.live)
    )
      for (let k = 0; k < 8; k++)
        (Fe(h, x.target, (TAU * k) / 8, 2.12, 0.14), s.add(l, h, Qe, S, 0.38, 2.52, 0.24, k))
    if (x.key === 'scissors')
      for (let k = 0; k < x.walls.length; k++) {
        let { gate: F } = x.walls[k]
        ;(p.set(F.x, e, F.z), c(p, x.objects[k], Ct, S * (0.31 + 0.62 * M), 0.47))
      }
  }
  function b(x, T, S, z, P) {
    let V = x.elapsed
    if (x.key === 'halo' || x.key === 'duskfall') {
      let M = x.key === 'halo' ? t : o,
        k = x.key === 'halo' ? 0.17 : x.ceiling
      if (
        (y(Ke, k, M, Ct, z * P, V * 0.22, 1.32, 16),
        x.key === 'halo' && y(Ke, 0.21, o, Qe, z * P, -V * 0.28, 2.15, 12),
        x.key === 'duskfall')
      )
        for (let F = 0; F < 9; F++) {
          let A = V * 0.49 + (TAU * F) / 9
          ;(Fe(p, Ke, A, o, k), Fe(l, Ke, A + 0.69, o * 0.17, k + 0.67), f(l, p, Qe, z * 0.83, 1.35, 0.51))
        }
    }
    if (x.key === 'thunderhead' || x.key === 'molt' || x.key === 'high-water') {
      let M = x.zones[0],
        k = M.kind === 'low',
        F = z * (x.live ? 1 : 0.29 * P),
        A = k ? 20 : 12
      for (let C = 0; C < A; C++) {
        let j = M.yaw - M.arc + (2 * M.arc * C) / A,
          W = M.outer
        ;(Fe(p, M, j, W, 0.21),
          Fe(l, M, j + (2 * M.arc) / A, W, 0.21),
          s.add(p, l, k ? as : Qe, F, 0.27, k ? 0.09 : 0.49, k ? 0.047 : 0.24, C))
      }
    }
    if (
      ((x.key === 'glass-house' || x.key === 'tax-of-light') &&
        (p.set(x.focus.x, x.key === 'glass-house' ? 2.1 : 0.78, x.focus.z),
        x.key === 'tax-of-light'
          ? c(p, l.set(T.player.x, T.player.y + 0.79, T.player.z), Qe, z, 0.36, 0.73)
          : (c(S, p, Qe, z * 0.41, 0.32, 2.16),
            y(x.target, 3.45 * P, x.cageRadius, Qe, z * 0.72, V * 0.32, 0.43, 12))),
      x.key === 'red-wind' || x.key === 'meridian' || x.key === 'compass-rose' || x.key === 'pinwheel')
    )
      for (let M of x.zones) {
        if (mo(M) || M.length < 0.08) continue
        let k = x.key === 'meridian' ? 2.18 : 1.1
        ;(Fe(p, M, M.yaw, 0, k * 0.28),
          Fe(l, M, M.yaw, M.length, k),
          c(p, l, x.key === 'red-wind' ? Qe : Ct, z * (0.14 + 0.56 * P), 0.36, k * 0.62))
      }
    if (x.key === 'inhale' || x.key === 'last-breath') {
      let M = x.key === 'inhale'
      for (let k = 0; k < 7; k++) {
        let F = x.direction + (k - 3) * (M ? 0.081 : 0.16)
        ;(Fe(p, x.origin, F, 1.81, 1.56),
          Fe(l, x.origin, F, M ? x.reach : 16, 0.39 + Math.sin(k * 4 + V * 3) * 0.31),
          f(M ? l : p, M ? p : l, M ? rs : Qe, z * P * 0.48, 1.17, 0.16))
      }
    }
    if (x.key === 'skewer' || x.key === 'falling-leaf') {
      let M = x.objects[0]
      ;(p.set(M.x, M.y + 3.28, M.z), c(p, M, Ct, z, 0.64 * (1 - P * 0.76)))
    }
    if (x.key === 'broadside' || x.key === 'gutter' || x.key === 'stone-skip')
      for (let M of x.objects) {
        if (x.key === 'stone-skip' && !x.live) continue
        let k = x.key === 'stone-skip' && M.size < 0.5,
          F = k ? Math.atan2(M.x - x.end.x, M.z - x.end.z) : M.yaw,
          A = k ? Math.min(2.1, Math.hypot(M.x - x.end.x, M.z - x.end.z)) : Math.min(4.3, x.progress * 18)
        ;(Fe(p, M, F, -A, M.y + 0.36), f(p, M, Qe, z * 0.78, 0.64, 0.12))
      }
  }
  return (x, T, S, z) => {
    if (T) {
      let P = smoothStep(T.elapsed / T.wind),
        V = smoothStep((T.wind + T.active - T.elapsed) / 0.12),
        M = smoothStep(T.elapsed / 0.19) * V
      ;(T.extra && (u(T, S, M, z), b(T, x, S, M, P)), w(T, S, M, P))
    }
    ;(s.flush(x.time), i.flush(x.time))
  }
}
function X0(n, e) {
  let o = n(),
    t = (s, i, p) => [Math.sin(s) * i, p, Math.cos(s) * i],
    r = 16,
    a = TAU / r
  for (let s = 0; s < r; s++) {
    let i = s * a + 0.013,
      p = i + a - 0.026,
      l = 0.92 + 0.08 * e(),
      h = 0.064 + 0.042 * e(),
      d = s % 2 ? 0.34 : 0.16,
      g = e() * 21,
      m = [t(i, d, h), t(i, l - 0.09, h), t(p, l - 0.08, h), t(p, d, h)],
      c = [t(i, d, 0), t(i, l, 0), t(p, l, 0), t(p, d, 0)],
      f = [t(i, d, -0.12), t(i, l - 0.03, -0.11), t(p, l - 0.08, -0.14), t(p, d, -0.12)]
    o.stone(m, 0.76 + 0.24 * e(), g)
    for (let y = 0; y < 4; y++) {
      let v = (y + 1) % 4
      ;(o.stone([m[y], c[y], c[v], m[v]], 0.62, g), o.stone([c[y], f[y], f[v], c[v]], 0.23, g))
    }
    o.stone(f.reverse(), 0.32, g)
  }
  return o.geometry()
}
function xi(n, e, o, t, r, a) {
  let s = seededRandom(1893),
    i = Hn(n, e),
    p = o(n, 'slabs', Zn(e.surfaces, s, 7), i, 24),
    l = o(n, 'discs', X0(e.surfaces, s), i, 1),
    h = new U(0, 1, 0),
    d = new re().setFromAxisAngle(new U(1, 0, 0), -Math.PI / 2),
    g = new Ae(0, 0, 0, 'YXZ'),
    m = new re(),
    c = new re(),
    f = Array.from(
      {
        length: 43,
      },
      () => ({
        height: 0.66 + s() * 0.44,
        depth: 0.81 + s() * 0.27,
        yaw: (s() - 0.5) * 0.67,
        pitch: 0.12 + 0.29 * s(),
        offset: (s() - 0.5) * 0.19,
      }),
    )
  function y(b, x, T, S, z, P) {
    t.add(b, 0.026, x, S, z, 1, -Math.PI / 2, T, 0, 16777215, P)
  }
  function v(b) {
    if (!b.live) return
    let x = Math.sin(b.direction),
      T = Math.cos(b.direction),
      S = 7,
      z = b.count - b.zones.length,
      P = (S - 1) / 2
    for (let V = 0; V < b.zones.length; V++) {
      let M = b.zones[V]
      if (!M.active) break
      let k = (2 * M.width) / S,
        F = easeOutCubic(M.rise * 0.78)
      if (F < 0.001) continue
      let A = F * (0.42 + 0.74 * M.rise)
      for (let C = 0; C < S; C++) {
        let j = f[((z + V) * S + C) % f.length],
          W = (C - P) * k,
          I = (0.5 + j.offset) * M.length,
          _ = M.x + W * T + I * x,
          L = M.z - W * x + I * T
        if (_ * _ + L * L > e.radius ** 2) continue
        let R = C - P,
          Y = (1 - 0.16 * Math.abs(R)) * j.height * F * (a ? 1.12 : 1.94),
          O = b.direction + j.yaw * (Math.abs(R) === P ? 0.8 : 3.3),
          X = j.offset < 0 ? -1 : 1
        ;(y(_, L, b.direction, k, M.length * 0.85, F),
          p.add(
            _,
            Y - 0.05,
            L,
            k * 1.21,
            Y + 0.38,
            M.length * j.depth,
            -j.pitch * F * X,
            X < 0 ? O + Math.PI : O,
            -R * 0.083 * F * X,
            16733980,
            A,
          ))
      }
    }
  }
  function u(b) {
    let x = easeOutCubic(b.rise)
    if (x < 0.001) return
    let T = Math.sin(b.yaw),
      S = Math.cos(b.yaw),
      z = (b.width * 2) / 5
    for (let P = 0; P < 5; P++) {
      let V = f[P],
        M = (P - 2) * z,
        k = b.x - T * 0.55 + S * M,
        F = b.z - S * 0.55 - T * M
      if (k * k + F * F > e.radius ** 2) continue
      let A = V.height * (1.48 - 0.24 * Math.abs(P - 2)) * x
      ;(y(k, F, b.yaw, z * 1.25, 0.94, x),
        p.add(
          k,
          A - 0.04,
          F,
          z * 1.42,
          A + 0.34,
          0.97 * V.depth,
          -V.pitch * x,
          b.yaw + V.yaw,
          V.offset,
          16757814,
          0.53 * x,
        ))
    }
  }
  function w(b, x) {
    let { x: T, y: S, z, yaw: P, size: V } = x,
      { rise: M, flight: k } = b
    if (M < 0.001) return
    let F = a ? 0 : 5.7 * k + 1.12 * M,
      A = a ? 0 : Math.sin(k * TAU) * 0.26,
      C = M * 0.34 * (1 - k),
      j = V * (0.84 + 0.16 * M)
    ;(m.setFromEuler(g.set(C, P, A)),
      m.multiply(c.setFromAxisAngle(h, F)),
      l.add(T, S, z, j, j, j, m, 0, 0, 16745001, 1.15 * M),
      y(T, z, P, V * 1.34, V * 1.29, 0.92 * M),
      m.multiply(d),
      r.add(T, S, z, j, j, j * 0.42, m, 0, 0, 16761172, M))
  }
  return {
    slabs: p,
    discs: l,
    ridge: v,
    shelter: u,
    skip: w,
  }
}
var io = 16756787,
  co = 16772277,
  gn = 10219007,
  cs = {
    toneMapped: !1,
    fog: !1,
  },
  qo = {
    ...cs,
    transparent: !0,
    depthWrite: !1,
    blending: De,
  }
function N0() {
  return new ue({
    ...qo,
    side: be,
    forceSinglePass: !0,
    uniforms: {
      seconds: {
        value: 0,
      },
    },
    vertexShader: `
      varying vec3 hue;
      varying vec2 strandPoint;
      varying float span;
      void main(){
        span=length(instanceMatrix[1].xyz);
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,position.y,0.,1.);
        vec2 axis=(modelViewMatrix*vec4(instanceMatrix[1].xyz,0.)).xy;
        vec2 tangent=axis/max(length(axis),.00001);
        float width=length(instanceMatrix[0].xyz);
        p.xy+=vec2(tangent.y,-tangent.x)*position.x*width*5.;
        gl_Position=projectionMatrix*p;
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #else
          hue=vec3(1.);
        #endif
        strandPoint=vec2(position.x,position.y+.5);
      }
    `,
    fragmentShader:
      Te +
      `
      uniform float seconds;
      varying vec3 hue;
      varying vec2 strandPoint;
      varying float span;
      void main(){
        float u=strandPoint.x, v=strandPoint.y;
        float d=v*span;
        float taper=smoothstep(0.,min(span*.42,.53),min(d,span-d));
        float flow=wind(vec2(d*1.63-seconds*13.2,seconds));
        float pulse=pow(flow,3.);
        float ripple=wind(vec2(d*6.83-seconds*14.6,u*.83+flow))-.5;
        float line=u-ripple*.13*taper;
        float sharp=exp(-abs(line)*16.);
        float loose=exp(-abs(u)*4.)*(.28+.37*flow);
        float flame=exp(-abs(line-ripple*.69)*14.)*pulse;
        vec3 c=hue*(.38+.48*flow)+max(hue.r,hue.b)*vec3(.47,.44,.34)*(sharp+flame);
        float alpha=(.8*sharp+loose+flame)*(.22+.78*taper);
        gl_FragColor=vec4(c,alpha);
        #include <colorspace_fragment>
      }
    `,
  })
}
function is(n, e = !1) {
  return new ue({
    ...(e ? qo : cs),
    transparent: !0,
    depthWrite: !1,
    side: be,
    forceSinglePass: !0,
    uniforms: {
      seconds: {
        value: 0,
      },
      sunAge: {
        value: -1,
      },
    },
    vertexShader: `
      varying vec2 v;
      varying vec3 hue;
      void main(){
        v=position.xy;
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #else
          hue=vec3(1.);
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:
      Te +
      `
      varying vec2 v;
      varying vec3 hue;
      uniform float seconds;
      uniform float sunAge;
      void main(){
        ${n}
        #include <colorspace_fragment>
      }
    `,
  })
}
var Q0 = `
  float radius=length(v)*2.42;
  float aa=sunAge>=0. ? max(.014,fwidth(radius)) : 0.;
  if(radius<.96 || radius>2.41)discard;
  vec2 dir=normalize(v);
  float f=wind(dir*7.2+seconds*.79);
  float power=wind(dir*29.73+f*1.31-seconds*.93+radius*.81);
  float ray=pow(power,3.5);
  float d=abs(radius-1.);
  float arc=exp(-d*31.);
  float haze=exp(-d*4.79);
  float fire=exp(-d*1.83)*ray;
  float mask=smoothstep(.96,.99,radius)*(1.-smoothstep(1.7,2.4,radius));
  vec3 light=hue*(.51+.57*power)+vec3(.53,.54,.36)*(arc+fire);
  float alpha=mask*(arc+.49*haze+fire*.85);
  if(sunAge>=0.){
    float pulse=.5+.5*cos(4.*sunAge);
    float orbit=1.35+.1*pulse+.39*(1.-smoothstep(0.,.52,sunAge));
    float width=.012+.013*pulse;
    float ring=1.-smoothstep(width,width+aa,abs(radius-orbit));
    float axis=min(abs(dir.x),abs(dir.y));
    float point=abs(radius-orbit)*.33+axis;
    float tips=1.-smoothstep(.09,.09+aa,point);
    float seal=max(ring*(.66+.34*pulse),tips);
    float aura=pulse*(1.-smoothstep(.04,.48,abs(radius-orbit)));
    light=mix(light,vec3(1.,.69,.19),aura*.72);
    light=mix(light,vec3(1.,.91,.55),seal);
    alpha=max(alpha,seal)+aura*.28;
  }
  gl_FragColor=vec4(light,alpha);
`,
  Z0 = `
  float r=length(v);
  if(r>1.)discard;
  float fog=wind(v*1.73+seconds*.27);
  float tremor=wind(v*11.+fog*.86-seconds*.39);
  float edge=exp((r-1.)*38.);
  vec3 thin=vec3(.61,.4,.07)*edge;
  gl_FragColor=vec4(hue+thin,.13+.31*fog*tremor+.62*edge);
`,
  H0 = `
  float r=dot(v,v);
  float a=1.-smoothstep(0.,1.,r);
  gl_FragColor=vec4(vec3(.024,.016,.015),hue.r*a*a*.59);
`
function xt(n, e, o, t, r) {
  let a = Xe(n, 'Lion \xB7 ' + e, o, t, r)
  a.renderOrder = 6
  let s = 0,
    i = new Ve(),
    p = new le()
  function l(d, g, m, c, f, y, v, u, w, b, x = 1) {
    s >= r ||
      (i.position.set(d, g, m),
      i.scale.set(c, f, y),
      v?.isQuaternion ? i.quaternion.copy(v) : i.rotation.set(v, u, w, 'YXZ'),
      i.updateMatrix(),
      a.setMatrixAt(s, i.matrix),
      a.setColorAt(s, p.setHex(b).multiplyScalar(x)),
      s++)
  }
  function h() {
    ;(Ce(a, s), (s = 0))
  }
  return {
    add: l,
    flush: h,
  }
}
function $0(n, e) {
  let o = new ft(),
    t = new ue({
      ...cs,
      transparent: !0,
      side: vs,
      vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      varying float rim;
      varying float light;
      varying float height;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 mv=modelViewMatrix*vec4(transformed,1.);
        height=(modelMatrix*vec4(transformed,1.)).y;
        vec3 n=normalize(normalMatrix*objectNormal);
        light=max(0.,dot(n,normalize(vec3(-.5,.9,.4))));
        rim=pow(max(0.,1.-abs(dot(n,normalize(mv.xyz)))),2.);
        gl_Position=projectionMatrix*mv;
      }
    `,
      fragmentShader: `
      varying float rim;
      varying float height;
      varying float light;
      void main(){
        float streak=.5+.5*sin(height*36.);
        vec3 body=mix(vec3(.008,.043,.105),vec3(.05,.36,.54),light);
        vec3 edge=mix(vec3(.18,.81,1.),vec3(1.,.91,.69),rim);
        gl_FragColor=vec4(mix(body,edge,smoothstep(.03,.7,rim))+.025*streak,.77+.22*rim);
        #include <colorspace_fragment>
      }
    `,
    })
  n.add(o)
  let r
  ;(e?.root.traverse((s) => {
    if (
      !s.isSkinnedMesh ||
      (s.skeleton.bones[s.geometry.attributes.skinIndex.getX(0)] === e.orb && (r = s),
      !s.visible || !['Sable', 'Coat', 'Porcelain', 'Gold'].includes(s.material.name))
    )
      return
    let i = new Do(s.geometry, t)
    ;((i.name = 'Lion \xB7 apparition'),
      (i.bindMode = zs),
      i.bind(s.skeleton, s.bindMatrix),
      (i.frustumCulled = !1),
      o.add(i))
  }),
    (o.matrixAutoUpdate = !1))
  let a = new je()
  return (s, i) => {
    ;(r && (r.visible = s),
      (o.visible = !!i),
      !(!i || !e) &&
        (a.copy(e.root.matrixWorld).invert(),
        o.matrix.makeRotationY(i.yaw).setPosition(i.x, i.y, i.z).multiply(a),
        (o.matrixWorldNeedsUpdate = !0)))
  }
}
function J0(n) {
  let e = new de(
    new ge(2, 2),
    new ue({
      ...qo,
      uniforms: {
        intensity: {
          value: 0,
        },
      },
      vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      varying vec2 p;
      uniform float intensity;
      void main(){
        vec2 q=abs(p);
        float r=length(p);
        float diamond=exp(-abs(q.x+q.y-.32)*87.);
        float beam=exp(-min(q.x*1.6,q.y)*98.)*pow(max(0.,1.-r),2.);
        float a=exp(-7.*r)+diamond*.46+beam*1.35;
        gl_FragColor=vec4(1.,.73+.24*beam,.24+beam,min(1.,a*intensity));
        #include <colorspace_fragment>
      }
    `,
    }),
  )
  return (
    (e.name = 'Lion \xB7 sun star'),
    (e.renderOrder = 7),
    n.add(e),
    (o, t, r, a) => {
      ;((e.visible = r > 0),
        e.visible &&
          (e.position.copy(o),
          e.scale.setScalar(r),
          e.quaternion.copy(t.quaternion),
          (e.material.uniforms.intensity.value = a)))
    }
  )
}
function K0(n, e) {
  let o = Array.from(
      {
        length: 48,
      },
      (i, p) => {
        let l = String(p + 1).padStart(2, '0')
        return ['Lock_', 'Silk_', 'Thread_'].map((h) => n?.root.getObjectByName(h + l))
      },
    ),
    t = new U(),
    r = new U(),
    a = new U(),
    s = new U()
  return (i) => {
    if (!i || i.elapsed > 0.87) return
    let [p, l, h] = o[i.id - 1]
    if (!(!p || !l || !h)) {
      ;(p.getWorldPosition(t), l.getWorldPosition(r), h.getWorldPosition(a))
      for (let d = 0; d < 31; d++) {
        let g = clamp((i.elapsed - 0.006 * d) / 0.57)
        if (g === 0 || g === 1) continue
        let m = smoothStep(g / 0.62)
        s.copy(t)
          .lerp(r, m)
          .lerp(a, m * m)
        let c = Math.max(0, g - 0.36),
          f = 2.4 * d + 0.48 * g,
          y = 0.026 * (1 - c) * Math.sin(g * Math.PI)
        e.add(
          s.x + Math.cos(f) * c * 0.91,
          s.y + 1.81 * c,
          s.z + Math.sin(f) * c * 0.91,
          y,
          y * 4,
          y,
          f * 0.15,
          f,
          c,
          d % 4 ? io : co,
          1.61,
        )
      }
    }
  }
}
function wi(n, e, o) {
  let { gateHeight: t, radius: r } = e,
    a = xt(n, 'sparks', new ut(), new He(qo), 400),
    s = N0(),
    i = is(Q0, !0),
    p = is(Z0),
    l = is(H0),
    h = new ge(2, 2),
    d = xt(n, 'rays', new ge(2, 1), s, 138),
    g = xt(n, 'solar', h, i, 40),
    m = xt(n, 'pool', h, l, 40),
    c = xt(
      n,
      'gems',
      new ut(),
      new qe({
        metalness: 0.49,
        roughness: 0.23,
        emissive: 6501120,
      }),
      64,
    ),
    f = new qe({
      map: e.paving(n)?.map ?? null,
      roughness: 0.63,
      metalness: 0.051,
      flatShading: !0,
    }),
    y = xt(n, 'rubble', ss(1), f, 64),
    v = xt(n, 'satellites', ss(5), mi(), 6),
    u = xt(n, 'ceiling', h, p, 1),
    w = gi(i.uniforms.sunAge),
    b = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    x = xt(n, 'spheres', new Yt(1, 28, 18), w, 48),
    T = yi(n, e, X),
    S = xt(n, 'halos', new ht(1, 0.017, 6, 64), new He(qo), 64),
    z = xi(n, e, xt, m, S, b),
    P = J0(n),
    V = K0(o, a),
    M = $0(n, o),
    k = hi(n, e),
    F = fi(n, e, o),
    A = [a, d, c, z.slabs, y, v, z.discs, u, x, S, g, m],
    C = new U(0, 1, 0),
    j = new U(),
    W = new re(),
    I = new U(),
    _ = new U(),
    L = new U(),
    R = o?.root.getObjectByName('Paw_FL'),
    G = ui(e, o, O, a, S, y),
    Y = o?.root.getObjectByName('Jaw')
  function O(B, K, oe, ne, D = 1) {
    j.subVectors(K, B)
    let N = j.length()
    N < 0.005 ||
      (W.setFromUnitVectors(C, j.normalize()),
      d.add((B.x + K.x) * 0.5, (B.y + K.y) * 0.5, (B.z + K.z) * 0.5, oe, N, oe, W, 0, 0, ne, D))
  }
  function X(B, K, oe) {
    if (K <= 0.001) return
    let { x: ne, y: D, z: N } = B
    x.add(ne, D, N, K, K, K, 0, 0, 0, 526357)
    let se = K * 2.42
    g.add(ne, D, N, se, se, se, oe.quaternion, 0, 0, io)
    let $ = K * 1.72 + Math.max(0, D - K) * 0.15
    m.add(ne, 0.028, N, $, $, 1, -Math.PI / 2, 0, 0, co, 1 / (1 + Math.max(0, D - K) * 0.28))
  }
  function Q(B, K, oe, ne) {
    let D = smoothStep(B.elapsed / 0.61)
    ;(L.set(B.gate.x, t, B.gate.z).lerp(K, 1 - D),
      (L.y += 2.52 * Math.sin(D * Math.PI)),
      X(L, 0.26 + D * 0.58, oe),
      I.set(B.gate.x, t, B.gate.z))
    let N = clamp(B.elapsed / B.wind),
      se = smoothStep((N - 0.37) / 0.65)
    for (let $ = 0; $ < 58; $++) {
      let H = ($ + 0.49 * Math.sin($ * 39.7)) / 57 - 0.5,
        ee = B.gate.yaw + Math.PI + H * 2.07,
        ce = r * (0.33 + 0.17 * (1 - 2 * Math.abs(H)) + 0.123 * Math.sin($ * 71 + ne * 2.4))
      ;(_.set(I.x + Math.sin(ee) * ce, 0.13, I.z + Math.cos(ee) * ce),
        _.lerp(I, 1 - se),
        se > 0.025 &&
          O(I, _, 0.013 + 0.019 * ($ % 3), $ % 3 ? io : co, 0.036 + 0.17 * se + 0.25 * Number(B.resolved)))
    }
    for (let $ = 0; $ < 226; $++) {
      let H = (ne * 1.3 + $ * 0.618) % 1,
        ee = B.gate.yaw + Math.PI + Math.sin($ * 16.2) * 1.07,
        ce = r * (0.14 + 1.68 * H),
        ie = B.gate.x + Math.sin(ee) * ce,
        pe = B.gate.z + Math.cos(ee) * ce
      if (
        ie * ie + pe * pe > r * r ||
        Xt(B.shade, {
          x: ie,
          z: pe,
        }) ||
        Xt(B.cover, {
          x: ie,
          z: pe,
        })
      )
        continue
      let ke = (0.007 + 0.011 * ($ % 3)) * se
      a.add(
        ie,
        0.13 + 1.43 * (0.5 + 0.5 * Math.sin($ + ne * 2)),
        pe,
        ke,
        ke * 8,
        ke,
        1.57,
        ee,
        0,
        $ % 3 ? io : co,
        0.47 + 0.55 * Number(B.resolved),
      )
    }
  }
  function J(B, K) {
    let { x: oe, z: ne } = B.focus,
      D = B.key === 'glass-house',
      N = D ? 3.45 : 1.4,
      se = 0.84 + 0.29 * Math.sin(K * 9)
    ;(L.set(oe, N * 0.53, ne), c.add(oe, L.y, ne, 0.28, L.y, 0.28, 0, K * 2, 0, 9957119))
    for (let $ = 0; $ < 9; $++) {
      let H = $ / 9,
        ee = ($ + 1) / 9
      ;(I.set(oe + 0.16 * Math.sin($ * 4), N * H, ne + 0.15 * Math.sin($ * 7)),
        _.set(oe + 0.16 * Math.sin(($ + 1) * 4), N * ee, ne + 0.15 * Math.sin(($ + 1) * 7)),
        O(I, _, 0.036, gn, se))
    }
    if (D)
      for (let $ = 0; $ < 20; $++) {
        let H = (TAU * $) / 20,
          ee = B.target.x + B.cageRadius * Math.cos(H),
          ce = B.target.z + B.cageRadius * Math.sin(H)
        if (Math.hypot(ee - oe, ce - ne) < 0.6) continue
        let ie = N * 0.5 * smoothStep(B.elapsed / B.wind)
        c.add(ee, ie, ce, 0.053, ie, 0.053, 0, H, 0, 12816639)
      }
  }
  function Z(B, K) {
    let oe,
      ne = 0
    if (B.sunMarks)
      for (let D of B.sunMarks) {
        if (B.elapsed > D.end) continue
        let N = clamp(B.elapsed / D.impact),
          se = clamp((B.elapsed - D.impact) / (D.end - D.impact)),
          $ = 0.32 + (1 - N * N) * 5.6,
          H = D.kind === 'low' ? gn : io,
          ee = 0.19 + N * 0.14
        ;(c.add(D.x, $, D.z, ee, ee * 2.2, ee, 0, K * 4, 0, H),
          I.set(D.x, 0.07, D.z),
          _.set(D.x, $ + se * 4.5, D.z),
          O(I, _, se > 0 ? 0.34 : 0.027, H, 0.48 + N * 0.73))
      }
    ;(B.key === 'fault-line' && z.ridge(B), B.key === 'gutter' && z.shelter(B.bank))
    for (let D of B.objects ?? []) {
      let { type: N, x: se, y: $, z: H, size: ee, yaw: ce } = D
      if ((N === 'echo' && (oe = D), N === 'rock')) {
        if (B.key === 'duskfall') {
          u.add(se, $, H, ee, ee, 1, -Math.PI / 2, ce, 0, 2300978)
          continue
        }
        if (B.key === 'stone-skip' && ee > 0.5) {
          z.skip(B, D)
          continue
        }
        if (B.key === 'black-marble') {
          let pe = ee * 0.83 * smoothStep((B.winding - 0.5) / 0.55 + B.progress * 3.1)
          pe > 0 &&
            v.add(se, $, H, pe * 0.76, pe * 1.23, pe * 0.73, K * 1.45 + ce, ce, K * 0.81 - ce * 0.5, 16773885)
          continue
        }
        m.add(
          se,
          0.027,
          H,
          ee * 1.85,
          ee * 1.7,
          1,
          -Math.PI / 2,
          ce,
          0,
          co,
          0.91 / (1 + Math.max($, 0) * 0.42),
        )
        let ie = B.key === 'stone-skip' && !b ? B.progress * 22 : 0
        y.add(
          se,
          $,
          H,
          ee,
          ee * 0.86,
          ee,
          0.16 * Math.sin(se * 14) + ie,
          ce,
          0.18 * Math.cos(H * 19),
          14728343,
        )
      }
      if (N === 'shard') {
        let ie = B.key === 'broadside' || B.key === 'shadow-bite' || B.key === 'gutter',
          pe = B.key === 'falling-leaf' ? 0.07 : 0.53
        ;(c.add(se, $, H, ee * pe, ee * 1.67, ee * 0.21, ie ? Math.PI / 2 : 0, ce, 0, io),
          ['headlong', 'hunt-rush', 'skewer', 'falling-leaf'].includes(B.key) &&
            (L.set(se, $, H), (ne = 1.25)))
      }
    }
    if (B.key === 'fracture' && B.objects.length >= 2) {
      let [D, N] = B.objects
      ;(I.set(D.x, D.y, D.z),
        _.set(N.x, N.y, N.z),
        O(I, _, 0.08, B.zones.at(-1).kind === 'low' ? gn : 16728859, 1.3),
        O(I, _, 0.026, co, 1.2))
    }
    if (
      (B.key === 'needles-eye' &&
        (I.set(B.gate.x, t, B.gate.z),
        _.set(B.target.x, 0.07, B.target.z),
        O(I, _, B.live ? 0.35 : 0.023, io, B.live ? 0.87 : 0.43),
        O(I, _, B.live ? 0.061 : 0.013, co, B.live ? 1.06 : 0.47)),
      B.focus && !B.disarmed && (J(B, K), (ne = 1.06)),
      B.key === 'tax-of-light' && B.focus)
    ) {
      I.set(B.focus.x, 0.46, B.focus.z)
      let D = B.zones.find((N) => N.kind === 'guide')
      D &&
        (_.set(D.x, 0.33, D.z),
        I.distanceTo(_) < 0.36 &&
          _.set(D.x + Math.sin(D.yaw) * D.length, 0.33, D.z + Math.cos(D.yaw) * D.length),
        O(I, _, 0.037, 16745813))
    }
    return {
      echo: oe,
      flash: ne,
    }
  }
  return (B, K, oe, ne) => {
    let D = B.hunt ? null : B.attack,
      N = B.time,
      se = !B.hunt && B.phase === 'exposed',
      $ = se && !!B.profile
    ;((i.uniforms.sunAge.value = $ ? (b ? 1 : Math.max(0, B.battle.clock - B.exposedAt)) : -1),
      (s.uniforms.seconds.value = i.uniforms.seconds.value = p.uniforms.seconds.value = N))
    let H = (B.integrated || !B.hunt) && !se && B.phase !== 'victory' && !D?.shade && !D?.detachedOrb
    ;(K.children[0] && (K.children[0].visible = B.boss.motion !== 'countered'),
      (K.visible = H),
      (w.uniforms.seconds.value = N),
      T(B, D, oe, ne))
    let { echo: ee, flash: ce } = D ? Z(D, N) : {}
    M(H, ee)
    let ie = ce ?? 0
    ;(se &&
      (L.set(B.sun.x, $ && b ? 0.75 : 0.75 + 0.098 * Math.sin(N * 4), B.sun.z),
      X(L, 0.51, ne),
      (ie = $ ? 0.42 : 0.88)),
      D?.shade && Q(D, oe, ne, N),
      D?.key === 'black-noon' &&
        (L.copy(oe),
        (ie = 1.14 + smoothStep((D.elapsed - 0.59) / 0.31) * 0.77),
        g.add(oe.x, oe.y, oe.z, 0.86, 0.86, 0.86, ne.quaternion, 0, 0, gn, 0.83)),
      (D?.key === 'gold-claw' || D?.key === 'hunt-swipe') &&
        R &&
        (R.getWorldPosition(L).lerp(oe, 1 - smoothStep((D.elapsed - 0.21) / 0.38)),
        (ie = 0.76 + 0.87 * smoothStep((D.elapsed - 0.43) / 0.17))),
      D?.key === 'sun-dog' && Y && (Y.getWorldPosition(L), (ie = 1.23)),
      G(D, B))
    let pe = D ? D.wind - D.elapsed : 0,
      ke =
        D?.focus || se
          ? 0.65 + 0.16 * Math.sin(8 * N)
          : D?.key === 'black-noon'
            ? 0.45 + 0.37 * smoothStep((D.elapsed - 0.69) / 0.3)
            : 0.18 + 0.88 * smoothStep((0.4 - pe) / 0.19)
    ;(P(L, ne, ie * (0.61 + 0.34 * ke), ke), V(D), k(D), F(B, oe, ne))
    for (let Le of A) Le.flush()
  }
}
var el = `
  varying vec2 point;
  void main() {
    point = position.xy;
    vec4 face = modelViewMatrix * vec4(0., 0., 0., 1.);
    float scale = clamp(-face.z / projectionMatrix[1][1] * .094, .38, 1.6);
    face.xy += position.xy * scale;
    gl_Position = projectionMatrix * face;
  }
`,
  tl = `
  varying vec2 point;
  uniform float close, gold;

  float fill(float d) {
    float aa = max(.005, fwidth(d) * .68);
    return 1. - smoothstep(-aa, aa, d);
  }
  float tooth(vec2 p, float width) {
    float t = clamp(p.y, 0., 1.);
    float edge = abs(p.x + .11*t*t) - width*(1.-t);
    return fill(max(edge, max(-p.y, p.y-1.)));
  }
  void main() {
    vec2 p = vec2(abs(point.x), point.y);
    float r = length(p);
    float edge = abs(r-.71);
    float rim = fill(edge-.021) * smoothstep(.09,.22,p.x);
    float crest = fill(abs(p.x+abs(p.y)-.91)-.016) * (1.-smoothstep(.12,.32,min(p.x,abs(p.y))));
    float spikes = fill(abs(p.x-.76)*.28 + abs(p.y) - .057);
    float arch = .49 - .19*close - .66*p.x*p.x;
    float crown = fill(abs(abs(p.y) - arch) - .045) * fill(p.x-.49);
    float upper = tooth(vec2(p.x-.38, (arch-p.y)/.48), .117);
    float lower = tooth(vec2(p.x-.21, (arch+p.y)/.29), .087);
    float teeth = max(max(upper,lower), crown);
    vec3 ember = mix(vec3(1.,.058,.009), vec3(1.,.53,.032), gold);
    vec3 light = vec3(1.,.91,.64);
    vec3 ink = ember * (.065 + .43*exp(-15.*edge) + .24*close);
    vec3 color = mix(ink,ember,max(rim,spikes));
    color = mix(color,light,max(teeth,crest));
    float alpha = max(max(spikes,crest), .96*fill(r-.755)+.44*exp(-14.*edge));
    gl_FragColor = vec4(color, min(alpha,1.));
    #include <colorspace_fragment>
  }
`
function vi(n, e) {
  let o = {
      close: {
        value: 0,
      },
      gold: {
        value: 0,
      },
    },
    t = new de(
      new ge(2, 2),
      new ue({
        uniforms: o,
        vertexShader: el,
        fragmentShader: tl,
        transparent: !0,
        depthWrite: !1,
        depthTest: !1,
        toneMapped: !1,
      }),
    )
  ;((t.name = 'Lion \xB7 closing jaws'), (t.renderOrder = 12), (t.visible = !1), n.add(t))
  let r = e?.root.getObjectByName('Jaw'),
    a = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = {
      kind: 'high',
      shape: 'arc',
      outer: Xo.bite,
    },
    i = {
      zones: [s],
      key: 'hunt-bite',
    }
  return ({ boss: p, attack: l, phase: h, grab: d, profile: g }) => {
    let m = g && h === 'fight' && !d && l?.seizes && !l.evaded && !l.damaged && !l.disarmed
    if (((t.visible = !!m && l.elapsed < l.wind), !m)) return
    let c = p.x + Math.sin(p.yaw) * Xo.reach,
      f = p.z + Math.cos(p.yaw) * Xo.reach
    if (
      (t.visible &&
        (r ? r.getWorldPosition(t.position) : t.position.set(c, p.y + 1.2, f),
        (t.position.y += 1.42),
        (o.close.value = a ? 0 : smoothStep01(1 - (l.wind - l.elapsed) / 0.36)),
        (o.gold.value = +(l.seizes === 'gold'))),
      !!l.hunting)
    )
      return (
        (s.x = c),
        (s.z = f),
        (s.active = l.live),
        (i.id = l.id),
        (i.elapsed = l.elapsed),
        (i.wind = l.wind),
        i
      )
  }
}
var ol = `
  varying vec2 world;
  void main(){
    vec4 pos=modelMatrix*vec4(position,1.);
    world=pos.xz;
    gl_Position=projectionMatrix*viewMatrix*pos;
  }`,
  nl = ({ radius: n, gateHeight: e }) =>
    Te +
    Xn +
    `
  varying vec2 world;
  uniform float progress, seconds, impact, release;
  uniform vec4 shadow, cover, gate, other;
  uniform vec2 shape, spare;
  uniform sampler2D marble;
  vec2 field(vec4 wedge,vec2 params){
    vec2 offset=world-wedge.xy;
    float depth=dot(offset,wedge.zw);
    float side=dot(offset,wedge.wz*vec2(1.,-1.));
    float edge=abs(side)-params.x-params.y*max(0.,depth);
    return -depth>edge ? vec2(-depth,side) : vec2(edge,depth);
  }
  float seam(vec4 source){
    if(dot(source.zw,source.zw)<.5)return 0.;
    float x=dot(world,source.zw);
    float d=abs(dot(world,source.wz*vec2(1.,-1.)));
    float q=progress*${n * 1.9}-${n.toFixed(2)}+x;
    float fuse=exp(-d*8.)*.36+wisp(d,.031)*.59;
    return fuse*(.59+1.2*exp(-abs(q)))*smoothstep(-2.,0.,q)*step(0.,x);
  }
  void main(){
    if(length(world)>${n + 0.025})discard;
    float trace=seam(gate)+seam(other);
    if(shape.x==0.) {
      if(trace<.008)discard;
      gl_FragColor=vec4(1.,.61,.094,min(.94,trace));
    } else {
      vec2 shelter=field(shadow,shape);
      if(spare.x>0.){
        vec2 second=field(cover,spare);
        if(second.x<shelter.x)shelter=second;
      }
      float shade=shelter.x;
      float arrow=inward(shade,shelter.y);
      vec2 v=world-gate.xy;
      float l=length(v);
      float bearing=atan(dot(v,gate.wz*vec2(1.,-1.)),-dot(v,gate.zw));
      vec2 w=vec2(bearing*11.,l*.44-seconds*8.35);
      float stone=texture2D(marble,world*.235).r;
      float gust=wind(w*vec2(2.,.38));
      float cloud=wind(vec2(bearing*131.+gust,l*.11-seconds*2.7));
      float dust=wind(world*3.14+stone);
      float fire=pow(max(0.,cloud),5.);
      float ray=wisp(gust+.33*cloud-.71,.029);
      float current=wisp(shade+.24*(gust-.5)+.16*(dust-.5),.021);
      float edge=wisp(shade,.047);
      float halo=exp(-abs(shade)*2.43);
      float light=progress*progress;
      float speed=clamp(release,0.,.48);
      float beat=l-(speed*${Fo.toFixed(1)}-speed*speed*${pn.toFixed(1)});
      float front=impact*exp(-abs(beat+.67*gust+.34*dust)*.68);
      float fuse=exp(-abs(beat+3.8+cloud*1.2)*1.67)*impact;
      float surge=front+fuse*.4;
      float flood=light*.35+impact*.46+surge*.39;
      float rim=exp(-abs(shade)*1.46);
      float bands=wind(vec2(bearing*52.+gust*.44,l*.17-seconds*2.2));
      float braid=wind(vec2(bearing*166.+cloud*2.,l*.43-seconds*5.2));
      float threads=pow(max(0.,bands*.58+braid*.42),4.);
      float shelf=wind(world*1.3-vec2(seconds*1.8)+dust);
      float ash=wisp(shade+.12+(.11+.2*light)*shelf+.25*(gust-.5),.024);
      vec3 cool=vec3(.004,.085,.037)*(.51+stone*.34)+vec3(.012,.17,.064)*rim;
      cool+=mint*(ash+.17*rim*(.2+.8*shelf))*(.38+light);
      vec3 border=mint*(edge+.41*current+.24*halo+arrow);
      vec3 ochre=vec3(.38,.046,.006);
      vec3 amber=mix(ochre,vec3(1.47,.53,.041),smoothstep(.24,.8,bands*.56+gust*.22+cloud*.22));
      amber+=vec3(1.,.52,.095)*(.09+.32*light+4.2*threads)*flood;
      amber+=vec3(2.6,1.64,.53)*surge*(.56+dust);
      amber+=vec3(1.67,.58,.135)*rim*(shelf*.96+gust*.62)*flood;
      amber+=vec3(1.,.81,.58)*(.78*fire+ray*.57)*(.26+flood);
      vec3 reflection=normalize(vec3(v.x,${e},v.y));
      vec3 view=normalize(cameraPosition-vec3(world.x,0.,world.y));
      float mark=pow(max(0.,dot(reflection,view)),27.)*(.3+stone*.7);
      float sparkle=mark*(.24+light)*(.52+cloud+ray*.41);
      amber+=vec3(1.,.89,.67)*sparkle;
      float openAir=.05+flood*(.44+.34*gust+.21*cloud)+.19*fire*light+.19*ray*flood+.18*sparkle+.32*surge;
      vec3 color=mix(cool,amber,step(0.,shade))+border+trace;
      float alpha=mix(.87+.091*dust,openAir,step(0.,shade));
      gl_FragColor=vec4(color,min(1.,alpha+edge+halo*.37+trace));
    }
    #include <colorspace_fragment>
  }
`,
  sl = `
  varying vec2 point;
  void main(){
    point=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  al =
    Te +
    `
  varying vec2 point;
  uniform float progress, seconds;
  void main(){
    float r=length(point)/.47;
    if(r>2.02)discard;
    vec2 radial=point/max(length(point),.0001);
    float flares=wind(radial*7.8-seconds*.61);
    float peaks=wind(radial*31.+flares*.79+r*.16+seconds*.83);
    float spokes=pow(peaks,4.);
    float pattern=wind(point*13.-seconds*.65);
    float cell=wind(point*36.+pattern*2.35+seconds*1.2);
    float ring=abs(r-1.);
    float disc=1.-smoothstep(.979,1.005,r);
    float corona=exp(-ring*6.7);
    float arc=exp(-ring*62.);
    float flare=exp(-ring*(1.46+2.1*flares));
    float rays=spokes*flare*1.39+flares*.15*exp(-ring*2.);
    float phase=smoothstep(.12,1.,progress);
    float burn=smoothstep(.84-phase*.88,.88-phase*.88,r+.031*cell);
    float shine=phase*(.43*pattern+.49*cell+.22*flares);
    vec3 molten=mix(vec3(.92,.18,.015),vec3(1.22,.97,.63),clamp(shine+arc*.86,0.,1.));
    vec3 glow=mix(vec3(.088,.024,.011),molten,burn);
    glow+=vec3(1.,.57,.17)*rays+vec3(.97,.82,.43)*arc*phase;
    float flareup=smoothstep(.64,1.,progress);
    float loop=wisp(r-1.14-.13*(peaks-.5)-.087*(cell-.5),.013);
    float gust=pow(max(0.,wind(radial*47.+flares+r*.68-seconds*1.9)),5.);
    glow+=vec3(1.,.46,.093)*(rays*3.7+arc*4.9+loop*1.73+gust*flare*3.4)*phase;
    glow+=vec3(1.8,1.15,.46)*flareup*burn*(.33+cell*.71);
    float power=disc*(.44+burn*.4+shine*.29)+rays*phase+arc*.91+corona*(.24+.51*flares)+phase*(.57*loop+.74*gust*flare);
    gl_FragColor=vec4(glow,min(1.,power)*smoothstep(0.,.15,progress)*(1.-smoothstep(1.68,2.,r)));
    #include <colorspace_fragment>
  }
`,
  rl = `
  varying vec2 world;
  uniform vec4 lane;
  void main(){
    float gap=abs(world.x-lane.x)-lane.y;
    float v=world.y-lane.z;
    float wash=smoothstep(-1.5,.45,v)*(1.-smoothstep(4.4,5.,v))*lane.w;
    float edge=exp(-abs(gap)*22.);
    vec3 color=mix(vec3(.002,.037,.18),vec3(1.3,.52,.018),step(.0,gap));
    gl_FragColor=vec4(color+edge*.95,(.67+.33*edge)*wash);
    #include <colorspace_fragment>
  }
`
function mn(n, e) {
  e ? n.set(e.x, e.z, Math.sin(e.yaw), Math.cos(e.yaw)) : n.set(0, 0, 0, 0)
}
function bi(n, e, o, t, r) {
  let a = new de(
    new ge(t, r).rotateX(-Math.PI / 2),
    new ue({
      vertexShader: ol,
      fragmentShader: o,
      uniforms: e,
      depthWrite: !1,
      transparent: !0,
    }),
  )
  return ((a.position.y = 0.036), (a.renderOrder = 2), n.add(a), a)
}
function il(n, e) {
  let { radius: o, gates: t, gateRadius: r, gateHeight: a } = e,
    s = t.map((d) => {
      let g = (2 * r) / 0.47,
        m = new de(
          new ge(g, g),
          new ue({
            vertexShader: sl,
            fragmentShader: al,
            uniforms: {
              progress: {
                value: 0,
              },
              seconds: {
                value: 0,
              },
            },
            transparent: !0,
            side: be,
            depthWrite: !1,
            forceSinglePass: !0,
          }),
        )
      ;((m.name = 'Lion \xB7 gate light'), (m.rotation.y = d.yaw), m.position.set(d.x, a, d.z))
      let c = new de(
        new Tt(0.038, 0.009, 1, 8),
        new He({
          color: 16763751,
          transparent: !0,
          depthWrite: !1,
          blending: De,
        }),
      )
      return (
        n.add(m, c),
        {
          g: d,
          plane: m,
          beam: c,
        }
      )
    }),
    i = new U(0, 1, 0),
    p = new U(),
    l = {
      arenaRadius: {
        value: o,
      },
      gateHeight: {
        value: a,
      },
      progress: {
        value: 0,
      },
      seconds: {
        value: 0,
      },
      impact: {
        value: 0,
      },
      release: {
        value: 0,
      },
      marble: {
        value: e.paving(n)?.map ?? null,
      },
      shadow: {
        value: new Et(),
      },
      cover: {
        value: new Et(),
      },
      gate: {
        value: new Et(),
      },
      other: {
        value: new Et(),
      },
      shape: {
        value: new bt(),
      },
      spare: {
        value: new bt(),
      },
    },
    h = bi(n, l, nl(e), 2 * o + 1, 2 * o + 1)
  return (
    (h.name = 'Lion \xB7 solar shelter'),
    (d, g, m) => {
      h.visible = !!d?.gate
      for (let { g: c, plane: f, beam: y } of s) {
        let v = d?.gate === c || d?.other === c
        if (((f.visible = v), (y.visible = !1), !v)) continue
        let u = clamp(d.elapsed / d.wind)
        if (((f.material.uniforms.progress.value = u), (f.material.uniforms.seconds.value = g), u > 0.78))
          continue
        ;((y.visible = !0), p.subVectors(f.position, m))
        let w = smoothStep(u * 3.1)
        ;((y.scale.y = p.length() * w),
          y.position.copy(m).addScaledVector(p, w * 0.5),
          y.quaternion.setFromUnitVectors(i, p.normalize()),
          (y.material.opacity = 0.58 * (1 - smoothStep((u - 0.18) / 0.6))))
      }
      h.visible &&
        ((l.progress.value = clamp(d.elapsed / d.wind)),
        (l.seconds.value = g),
        (l.impact.value = d.elapsed >= d.wind ? 1 : 0),
        (l.release.value = d.elapsed - d.wind),
        mn(l.gate.value, d.gate),
        mn(l.other.value, d.other),
        mn(l.shadow.value, d.shade),
        mn(l.cover.value, d.cover),
        l.shape.value.set(d.shade?.width ?? 0, d.shade?.flare ?? 0),
        l.spare.value.set(d.cover?.width ?? 0, d.cover?.flare ?? 0))
    }
  )
}
function cl({ boss: n, player: e, plate: o }) {
  let t = o.x - n.x,
    r = o.z - n.z,
    a = Math.sin(n.yaw),
    s = Math.cos(n.yaw),
    i = clamp(t * a + r * s, -0.86, 1.52),
    p = Math.hypot(t - i * a, r - i * s, n.y),
    l = Math.hypot(o.x - e.x, o.z - e.z, e.y)
  return 1 - smoothStep(Math.min((p - 1.08) / 0.9, (l - 0.82) / 0.72))
}
function ll(n) {
  let e = new ft()
  e.name = 'Lion \xB7 shelter plate'
  let o = new qe({
      color: 16431971,
      metalness: 0.51,
      roughness: 0.33,
      emissive: 7418634,
    }),
    t = new He({
      color: 16771729,
    }),
    r = new de(new ut(0.76), o),
    a = new de(new ht(0.615, 0.037, 6, 4), t),
    s = new de(
      new Yt(0.234, 18, 12),
      new qe({
        emissive: 12870663,
        color: 16757560,
      }),
    )
  ;((s.scale.z = 4.2), e.add(r, a, s), n.add(e))
  let i = 0,
    p
  return (l) => {
    if (((e.visible = !!l.plate), l.plate !== p && ((i = l.time), (p = l.plate)), !l.plate)) return
    let h = l.attack?.cover,
      d = h ? 0 : cl(l),
      g = -d * Math.PI * 0.5
    ;(e.position.set(l.plate.x, 0.076 + 0.684 * Math.cos(g), l.plate.z),
      e.scale.set(0.68 + 0.45 * d, 1.13, 0.19 - 0.145 * d).multiplyScalar(smoothStep((l.time - i) / 0.17)),
      e.rotation.set(g, h?.yaw ?? l.time * 0.81, 0, 'YXZ'),
      a.scale.setScalar(1 + 0.39 * d))
  }
}
function Mi(n, e, o) {
  let t = new Et(),
    r = bi(
      n,
      {
        lane: {
          value: t,
        },
      },
      rl,
      e.bridgeWidth,
      8,
    )
  r.name = 'Lion \xB7 bridge shade'
  let a = il(n, e),
    s = Ur(n, e),
    i = ll(n),
    p = wi(n, e, o),
    l = vi(n, o),
    h = new U()
  return (d, g, m) => {
    if (((r.visible = !!d.shade), d.shade)) {
      let { x: y, z: v, radius: u, strength: w } = d.shade
      ;((r.position.z = v + 2), t.set(y, u, v, w))
    }
    g.getWorldPosition(h)
    let c = d.hunt || d.grab ? null : d.attack
    a(c, d.time, h)
    let f = l(d)
    ;(s(c ?? f, d.time), i(d), p(d, g, h, m))
  }
}
function ki(n) {
  return n.isMesh && !n.isSkinnedMesh
}
function zi(n, e, o) {
  n.add(o.root)
  let t = n.children.length,
    r = pi(n, e),
    a = Rr(n, o),
    s = Mi(n, e, o),
    i = li(n, e),
    p = n.children.slice(t).filter((l) => ki(l) || (l.isGroup && l.children.every(ki)))
  return {
    fx: i,
    prepare: (l) => Hs(p, l),
    pose(l, h) {
      let { boss: d } = l
      ;(o.root.position.set(d.x, d.y, d.z),
        (o.root.rotation.y = d.yaw),
        o.update(h, d.motion, d.motionTime, l),
        o.root.updateMatrixWorld(!0))
    },
    strike(l, h) {
      return i.update(h, l, o)
    },
    cast(l, h) {
      s(l, o.orb, h)
      let d = a(l, h)
      return (r(l, d), d)
    },
  }
}
var pl = `
  varying vec2 coord;
  void main(){
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`
function ls(n, e) {
  return new oa(
    new ue({
      depthTest: !1,
      depthWrite: !1,
      vertexShader: pl,
      uniforms: n,
      fragmentShader:
        `
      varying vec2 coord;
      uniform sampler2D source;
      uniform vec2 texel;
      ` + e,
    }),
  )
}
var fl = `
  uniform bool extract;
  vec3 readColor(vec2 uv){
    vec3 color=clamp(texture2D(source,uv).rgb,0.,20.);
    if(!extract)return color;
    float energy=max(color.r,max(color.g,color.b));
    float knee=clamp(energy-.7,0.,1.1);
    float excess=max(energy-1.25,knee*knee/2.2);
    return color*(excess/max(.001,energy));
  }
  void main(){
    vec2 d=texel*.94;
    vec3 color=readColor(coord)*4.;
    color+=readColor(coord+d)+readColor(coord-d);
    d.x*=-1.;
    color+=readColor(coord+d)+readColor(coord-d);
    gl_FragColor=vec4(color*.125,1.);
  }`,
  dl = `
  uniform sampler2D detail;
  vec3 tap(vec2 offset){
    return texture2D(source,coord+offset*texel).rgb;
  }
  void main(){
    vec3 color=tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(1.,1.))+tap(vec2(-1.,1.));
    color+=2.*(tap(vec2(0.,-1.))+tap(vec2(0.,1.))+tap(vec2(-1.,0.))+tap(vec2(1.,0.)));
    gl_FragColor=vec4(mix(texture2D(detail,coord).rgb,color/12.,.76),1.);
  }`,
  ul = `
  uniform sampler2D scatter;
  uniform vec4 shock;
  uniform float aspect, power;
  void main(){
    vec2 delta=coord-shock.xy;
    delta.x*=aspect;
    float r=length(delta);
    float phase=(r-shock.z)*14.;
    float lens=exp(-phase*phase)*shock.w;
    vec2 bend=vec2(delta.x/aspect,delta.y)/max(.01,r)*lens;
    vec2 point=coord+bend*.009;
    vec3 base=texture2D(source,point).rgb;
    if(lens>.01){
      base.r=texture2D(source,point+bend*.003).r;
      base.b=texture2D(source,point-bend*.003).b;
    }
    vec3 rgb=base;
    if(power>0.){
      vec3 halo=texture2D(scatter,point).rgb;
      vec2 axis=vec2(texel.x*11.,0.);
      vec3 streak=texture2D(scatter,point+axis).rgb+texture2D(scatter,point-axis).rgb;
      rgb+=power*(halo+.075*streak);
    }
    float edge=dot(coord-.5,coord-.5);
    rgb*=1.-.54*edge*edge;
    gl_FragColor=vec4(rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
function Ti(n, e) {
  if (e || !n.extensions.has('EXT_color_buffer_float'))
    return {
      target: null,
      setSize() {},
      applyTier() {},
      dispose() {},
      readTargets() {
        let { width: W, height: I } = n.domElement
        return {
          width: W,
          height: I,
          samples: 0,
          hdr: !1,
          fxaa: !1,
          bloomLevels: 0,
          fallback: e ? null : 'no-float-target',
        }
      },
      render: (W, I) => n.render(W, I),
    }
  let o = n.getContext(),
    r = o.getInternalformatParameter(o.RENDERBUFFER, o.RGBA16F, o.SAMPLES)?.some((W) => W >= 2) ? 2 : 0,
    a = (W = !1) =>
      new Cs(1, 1, {
        depthBuffer: W,
        resolveDepthBuffer: !1,
        storeMultisampledDepthBuffer: !1,
        type: Ps,
        samples: W ? r : 0,
      }),
    s = a(!0),
    i = Array.from(
      {
        length: 5,
      },
      () => a(),
    ),
    p = i.slice(1).map(() => a()),
    l = {
      value: new bt(),
    },
    h = {
      value: null,
    },
    d = {
      value: !1,
    },
    g = {
      value: null,
    },
    m = {
      value: 1,
    },
    c = {
      value: new Et(),
    },
    f = {
      value: 0,
    },
    y = ls(
      {
        texel: l,
        source: h,
        extract: d,
      },
      fl,
    ),
    v = ls(
      {
        texel: l,
        source: h,
        detail: g,
      },
      dl,
    ),
    u = {
      value: p[0].texture,
    },
    w = ls(
      {
        texel: l,
        source: h,
        aspect: m,
        shock: c,
        power: f,
        scatter: u,
      },
      ul,
    ),
    b = new bt(),
    x = new U(),
    T = matchMedia('(prefers-reduced-motion: reduce)').matches,
    S = s.samples,
    z = 5,
    P = !1,
    V = !1,
    M = null
  function k(W) {
    let I = W.bloom ? (W.samples ? 5 : 4) : 0,
      _ = Math.min(W.samples, r)
    return (
      (M = W.samples && !_ ? 'no-msaa' : null),
      S === _ && z === I ? P : ((S = _), (z = I), (u.value = z ? p[0].texture : null), (P = !0), !0)
    )
  }
  function F(W, I) {
    let _ = s.width !== W || s.height !== I
    if (!(!P && !_)) {
      ;(_ ? s.setSize(W, I) : s.samples !== S && s.dispose(),
        (s.samples = S),
        (P = !1),
        z ? b.set(W, I).multiplyScalar(z === i.length ? 1 : 0.5) : b.set(1, 1))
      for (let L = 0; L < i.length; L++)
        (b.multiplyScalar(0.5).ceil(), i[L].setSize(b.x, b.y), p[L]?.setSize(b.x, b.y))
    }
  }
  function A(W, I, _) {
    ;((h.value = I.texture), l.value.set(1 / I.width, 1 / I.height), n.setRenderTarget(_), W.render(n))
  }
  function C(W) {
    for (let _ = 0; _ < W; _++) ((d.value = _ === 0), A(y, _ ? i[_ - 1] : s, i[_]))
    let I = i[W - 1]
    for (let _ = W - 2; _ >= 0; _--) ((g.value = i[_].texture), A(v, I, p[_]), (I = p[_]))
    V = !0
  }
  function j(W, I, _) {
    if (
      (n.setRenderTarget(s),
      n.render(W, I),
      z ? C(z) : V || C(2),
      (m.value = I.aspect),
      (f.value = z ? (T ? 0.28 : 0.53) : 0),
      (c.value.w = 0),
      !T && _ && _.age < 0.36 && (x.copy(_.center).project(I), x.z > 0 && x.z < 1))
    ) {
      let L = _.age / 0.36
      c.value.set(x.x * 0.5 + 0.5, x.y * 0.5 + 0.5, 0.028 + L * (1.12 - 0.36 * L), _.strength * (1 - L) ** 2)
    }
    A(w, s, null)
  }
  return {
    target: s,
    render: j,
    setSize: F,
    applyTier: k,
    readTargets() {
      let { width: W, height: I, samples: _ } = s
      return {
        width: W,
        height: I,
        samples: _,
        hdr: !0,
        fxaa: !1,
        bloomLevels: z,
        fallback: M,
      }
    },
    dispose() {
      for (let W of [s, ...i, ...p]) W.dispose()
      for (let W of [y, v, w]) (W.material.dispose(), W.dispose())
    },
  }
}
function hl(n, e, o, t, r) {
  let a = r ? 96e4 : 238e4,
    s = new bt()
  function i() {
    let { clientWidth: p, clientHeight: l } = n,
      h = Math.min(devicePixelRatio, r ? 1 : 1.65, Math.sqrt(a / (p * l)))
    ;(o.setPixelRatio(h),
      o.setSize(p, l, !1),
      o.getDrawingBufferSize(s),
      t.setSize(s.x, s.y),
      (e.aspect = p / l),
      e.updateProjectionMatrix())
  }
  return (
    i(),
    window.addEventListener('resize', i),
    {
      dispose() {
        ;(window.removeEventListener('resize', i), t.dispose())
      },
      setPixelLimit(p) {
        a !== p && ((a = p), i())
      },
    }
  )
}
function gl(n, e, o, t, r, a) {
  let s = observeViewport(n, e, o, t, a.pixels)
  function i(p) {
    r.setShadowSize(p.shadow)
    let l = t.applyTier(p)
    return (s.setPixelLimit(p.pixels), s.sync(l))
  }
  try {
    i(a)
  } catch (p) {
    throw (s.dispose(), p)
  }
  return {
    applyTier: i,
    syncViewport: s.sync,
    readTargets: t.readTargets,
    dispose() {
      ;(s.dispose(), t.dispose())
    },
  }
}
async function ml(n, e, o, t, r, a) {
  let s = new _s(),
    i = new Ns(44, 1, 0.075, 430),
    p = a?.backdrop,
    l = Ia(p ?? s)
  p && ((s.fog = p.fog), s.add(p))
  let h = Ba(),
    d,
    g,
    m = new U(),
    [c, f] = await Promise.all([ta(s, t, h.pose, o?.(n), a), Vr(void 0, e), l.ready]),
    y = zi(s, ya, f),
    u = r(s, (...S) => g(...S), {
      targetChest: m,
      impactScale: {
        parry: 0.23,
        heavy: 0.27,
        bolt: 0.45,
        hit: 0.32,
        hurt: 0.21,
      },
    }),
    w = [],
    b = {
      camera: i,
      time: 0,
      player: null,
      shade: null,
      scorch: null,
      overview: 1,
      dark: 0,
      dawn: 0,
      adjust: 1,
    }
  function x(S, z, P, V) {
    let { battle: M, boss: k } = S
    ;(y.pose(S, z), d !== M && (u.reset(), (d = M), (g = ea(M)), (k.chest = m)), (w.length = 0))
    for (let _ of M.actors) _ !== k && w.push(_)
    ;(h.update(S, f), c(w, z))
    let F = y.strike(S, z)
    ;(P?.project(S, z, F, y.fx), u.update(w, F, z, i, M.clock))
    let A = y.cast(S, i),
      C = On(S.attack),
      j = M.trinity,
      W =
        j?.fusion && M.party.length === 3
          ? ze.smoothstep(j.t, 0, 0.17) * (1 - ze.smoothstep(j.t, 1.54, 1.8))
          : 0,
      I = Math.max(W * 0.96, Fr(S, A))
    ;((b.adjust = z > 0 ? 1 - Math.exp(-z * 9) : 1),
      (b.dark += (I - b.dark) * b.adjust),
      (b.dawn = S.phase === 'victory' ? ze.smoothstep(S.endAge, 0.4, 4.2) : 0),
      (b.time = S.time),
      (b.player = S.player),
      (b.events = M.events),
      (b.shade = S.shade),
      (b.scorch = Cr(S.attack)),
      (b.overview = S.overview ?? 1),
      (n.toneMappingExposure +=
        ((C ? 1.04 : 1.04 - 0.125 * b.dark) - 0.12 * W - n.toneMappingExposure) * b.adjust),
      l.update(b),
      V(S, z, b))
  }
  function T() {
    ;(u.dispose(), c.dispose(), f.dispose(), l.dispose())
  }
  return {
    scene: s,
    camera: i,
    lion: f,
    view: y,
    scenery: l,
    skills: u,
    draw: x,
    dispose: T,
  }
}
async function _u(n, e = !1, o = !0, t, r = new Ks(), a, s) {
  let i = new Zs({
    canvas: n,
    antialias: !s && !e,
    powerPreference: 'high-performance',
  })
  ;((i.toneMapping = ks),
    (i.toneMappingExposure = 1.05),
    (i.shadowMap.enabled = !!s || !e),
    (i.shadowMap.type = ws))
  let p = Ti(i, !s && e),
    l,
    h
  try {
    l = await ml(i, o, t, r, (x, T, S) =>
      na(x, T, {
        ...S,
        weaponFX: a,
      }),
    )
    let { camera: w, scenery: b } = l
    h = s ? gl(n, w, i, p, b, s) : hl(n, w, i, p, e)
  } catch (w) {
    throw (l?.dispose(), p.dispose(), i.dispose(), w)
  }
  let { scene: d, camera: g, view: m, lion: c } = l,
    f = (w, b, x) => l.draw(w, b, x, y)
  function y() {
    p.render(d, g, m.fx.impulse)
  }
  async function v() {
    ;(await sa(i, d, g, p.target), m.prepare(y))
  }
  function u() {
    ;(h.dispose(), l.dispose())
  }
  return {
    scene: d,
    fx: m.fx,
    renderer: i,
    camera: g,
    draw: f,
    render: y,
    lion: c,
    prepare: v,
    ...h,
    dispose: u,
  }
}
export {
  Ye as a,
  fe as b,
  Fi as c,
  at as d,
  xe as e,
  _i as f,
  fa as g,
  ua as h,
  ya as i,
  nn as j,
  Fo as k,
  pn as l,
  $t as m,
  gl as n,
  ml as o,
  _u as p,
}
