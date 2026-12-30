// 组装环境、角色与技能效果并交给渲染器。地表痕迹和光照随当前战斗画面更新。
import {
  shaderSource1,
  shaderSource2,
  vertexSource3,
  vertexSource4,
  vertexSource5,
  vertexSource6,
  vertexSource7,
  fragmentSource8,
  fragmentSource9,
  fragmentSource10,
} from '../shaders/environment-sources.ts'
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
import { a as withWarmupVisibility } from '../rendering/visibility.js'
import { seededRandom } from '../core/random.ts'
import { a as ea } from '../effects/beam.js'
import { b as Js, c as zo, g as Ks } from '../animation/motion-rig.js'
import { k as na } from '../effects/particles.js'
import { e as ta } from '../animation/skeleton.js'
import { observeViewport } from '../rendering/viewport.js'
import { A as $s } from '../effects/brush-strokes.js'
import {
  Be as InstancedBufferGeometry,
  Fb as Vs,
  Fc as ze,
  Gc as Vector2,
  Hc as Quaternion,
  Hd as qs,
  He as go,
  Ic as Vector3,
  Id as Us,
  Jb as Go,
  Jd as Tt,
  Ka as As,
  Kd as Ls,
  Ld as Rs,
  Mc as Vector4,
  Md as CatmullRomCurve3,
  Ne as WebGLRenderer,
  Oc as WebGLRenderTarget,
  Od as Bs,
  Pd as Gs,
  Qc as Matrix4,
  Qd as jt,
  Rc as Euler,
  Rd as ut,
  Sc as Object3D,
  Sd as ge,
  Tc as Group,
  Td as Ds,
  Vc as Color,
  Vd as Yt,
  Wc as FogExp2,
  Wd as ht,
  Xc as Scene,
  Xd as Eo,
  Zc as BufferAttribute,
  _ as ks,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  ca as zs,
  dd as dt,
  e as ws,
  fd as BufferGeometry,
  fe as MeshLambertMaterial,
  ge as MeshDepthMaterial,
  h as vs,
  i as bs,
  ia as no,
  j as be,
  ja as Ts,
  kd as SpriteMaterial,
  l as Ms,
  ld as Sprite,
  m as De,
  md as MeshBasicMaterial,
  nc as Re,
  nd as Mesh,
  ne as Os,
  oa as vt,
  od as SkinnedMesh,
  qa as Dt,
  qd as DataTexture,
  qe as Ys,
  ra as Ss,
  rd as Ws,
  re as HemisphereLight,
  sd as InstancedBufferAttribute,
  se as PerspectiveCamera,
  td as InstancedMesh,
  ue as PointLight,
  we as DirectionalLight,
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
} from '../animation/idle.ts'
import { assetUrl } from '../core/assets.ts'
import { defineGetters } from '../core/exports.ts'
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
  upperSpan: () => position,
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
  position = {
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
var Wi = position.y + 0.0365,
  pa = Ee - 3
function fa(n, e) {
  return n * n + e * e <= 17.5 * 17.5 || (Math.abs(n) <= 5.3 * 0.5 && e > 0 && e < Ee)
    ? 0
    : Math.abs(n - position.x) > 1.6 || e < position.end || e > pa || (e > position.far && e < position.near)
      ? null
      : Wi
}
var clipToFloor = (n) => `
  if (${n}.y > 1.) {
    if (abs(${n}.x - (${position.x.toFixed(3)})) > 1.59 ||
      ${n}.z < ${position.end.toFixed(3)} || ${n}.z > ${pa.toFixed(3)} ||
      (${n}.z > ${position.far.toFixed(3)} && ${n}.z < ${position.near.toFixed(3)})) { discard; }
  } else if (length(${n}.xz) > ${(17.5).toFixed(3)} &&
    (abs(${n}.x) > ${(5.3 / 2).toFixed(3)} || ${n}.z < 0. || ${n}.z > ${Ee.toFixed(3)})) { discard; }`
var ua = Object.freeze({
  id: 'lion-arena',
  ...Tn,
  floorAt: fa,
})
function ha(n, e) {
  let uint8Array = new Uint8Array(n * n * 4)
  for (let s = 0; s < uint8Array.length; s += 4) ((uint8Array[s] = 171), (uint8Array[s + 1] = 137), (uint8Array[s + 2] = 128))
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
      for (let index = c; index < y; index++)
        for (let index2 = m; index2 < f; index2++) {
          let z = index2 + 0.5 - s,
            P = index + 0.5 - i,
            V = (z * b - P * u) / x,
            M = (P * v - z * w) / x
          if (V < 0 || M < 0 || V + M > 1) continue
          let k = (index * n + index2) * 4,
            F = g * (0.85 + 0.16 * M + 0.1 * e())
          ;((uint8Array[k] = Math.min(255, 255 * F)),
            (uint8Array[k + 1] = Math.min(255, 246 * F * F)),
            (uint8Array[k + 2] = Math.min(255, 213 * F)),
            (uint8Array[k + 3] = 255))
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
    for (let index = -3; index <= 3; index++) {
      let c = index * 0.615,
        f = 0.73 - 0.043 * index ** 2,
        y = d(0, f, c)
      for (let v of [1, -1]) {
        let u = (0.083 - 0.0033 * index ** 2) * v,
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
    let dataTexture = new DataTexture(uint8Array, n, n)
    return (
      (dataTexture.generateMipmaps = !0),
      (dataTexture.minFilter = Dt),
      (dataTexture.magFilter = vt),
      (dataTexture.anisotropy = 2),
      (dataTexture.needsUpdate = !0),
      dataTexture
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
  for (let index = 0; index < 42; index++) {
    let angle = index * 2.399963,
      a = 103 * Math.sqrt(index / 42),
      s = 128 + a * Math.sin(angle),
      i = 128 + a * Math.cos(angle),
      p = (36 + 23 * n()) * (1.07 - 0.0031 * a)
    o.draw(s, i, p, -angle + n() * 1.9 - 0.95, 0.73 + 0.22 * n() + a * 0.0013)
  }
  return {
    leaf: e.texture(),
    spray: o.texture(),
  }
}
function ga(n, e, o, mapleTime) {
  let geometry = new ge(1, 1, 2, 2).rotateX(-Math.PI / 2),
    position2 = geometry.attributes.position
  for (let index = 0; index < position2.count; index++) position2.setY(index, 0.082 - 0.26 * position2.getX(index) ** 2 - 0.36 * position2.getZ(index) ** 2)
  geometry.computeVertexNormals()
  let s = {
      map: o,
      alphaTest: 0.29,
      side: be,
    },
    meshLambertMaterial = new MeshLambertMaterial(s),
    meshDepthMaterial = new MeshDepthMaterial({
      ...s,
      depthPacking: Vs,
    })
  for (let d of [meshLambertMaterial, meshDepthMaterial])
    ((d.onBeforeCompile = (material) => {
      ;(d === meshLambertMaterial &&
        (material.fragmentShader = material.fragmentShader.replace(
          '#include <opaque_fragment>',
          `#if NUM_DIR_LIGHTS > 0
            float sunward = max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.);
            outgoingLight += diffuseColor.rgb * vec3(.26, .23, .11) * (.65 + 3. * pow(sunward, 4.));
          #endif
          #include <opaque_fragment>`,
        )),
        (material.uniforms.mapleTime = mapleTime),
        (material.vertexShader =
          `uniform float mapleTime;
` +
          material.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
          vec3 centre = instanceMatrix[3].xyz;
          float sway = sin(dot(centre.xz,vec2(.9,.4)) - mapleTime * 2.);
          float flick = sin(3.7*mapleTime + dot(centre,vec3(4.2, 6.1, 1.7)) + 1.42*position.x);
          transformed.y += sway * .024 + flick * (.017 + .061 * dot(position.xz,position.xz));`,
          )))
    }),
      (d.customProgramCacheKey = () => 'scarlet-maple-sway'))
  let instancedMesh = new InstancedMesh(geometry, meshLambertMaterial, e.length),
    object3D = new Object3D()
  ;(e.forEach(({ origin, angle, pitch, tilt, width, hue }, index2) => {
    ;(object3D.position.copy(origin),
      object3D.rotation.set(pitch, angle, tilt, 'YXZ'),
      object3D.scale.set(width, width * 0.92, width * 0.82),
      object3D.updateMatrix(),
      instancedMesh.setMatrixAt(index2, object3D.matrix),
      instancedMesh.setColorAt(index2, hue))
  }),
    (instancedMesh.customDepthMaterial = meshDepthMaterial),
    (instancedMesh.name = 'Scarlet maple canopy'),
    (instancedMesh.castShadow = !0),
    (instancedMesh.receiveShadow = !0),
    n.add(instancedMesh))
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
    uint8Array = new Uint8Array(e * e * 4)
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
  for (let index = 0; index < e * e; index++) {
    let i = (index % e) / e,
      p = Math.floor(index / e) / e,
      l = r(i * 4, p * 4, 4),
      h = r(i * 16, p * 16, 16),
      d = r(i * 64, p * 64, 64),
      g = Math.abs(Math.sin(Math.PI * (i * 3 - p * 2 + l * 1.4 + h * 0.26 + d * 0.086 + o[index] * 0.023))),
      m = 0.46 * Math.exp(-g * 7) + Math.exp(-g * 61),
      c = 220 + l * 26 + h * 24 + d * 15 + o[index] * 17 - m * (26 + l * 46)
    ;((uint8Array[index * 4] = Math.min(255, c + 14)),
      (uint8Array[index * 4 + 1] = Math.min(255, c + 1)),
      (uint8Array[index * 4 + 2] = Math.min(255, c - 7 + l * 16)),
      (uint8Array[index * 4 + 3] = 255))
  }
  let dataTexture = new DataTexture(uint8Array, e, e)
  return (
    (dataTexture.wrapS = dataTexture.wrapT = no),
    (dataTexture.generateMipmaps = !0),
    (dataTexture.colorSpace = Go),
    (dataTexture.anisotropy = 4),
    (dataTexture.minFilter = Ss),
    (dataTexture.magFilter = vt),
    (dataTexture.needsUpdate = !0),
    dataTexture
  )
}
function ma() {
  let bumpMap = qi()
  function e(color, roughness = 0.72) {
    return new MeshStandardMaterial({
      color,
      map: bumpMap,
      roughness,
    })
  }
  function o(color, emissive) {
    return new MeshStandardMaterial({
      color,
      metalness: 0.48,
      roughness: 0.29,
      emissive,
    })
  }
  return {
    marble: new MeshStandardMaterial({
      vertexColors: !0,
      map: bumpMap,
      roughness: 0.54,
      bumpMap,
      bumpScale: 0.022,
    }),
    ivory: e(16774366),
    stone: e(15128518),
    shadow: e(11575448),
    joints: e(7759460),
    dark: new MeshStandardMaterial({
      color: 4929841,
      roughness: 0.62,
    }),
    gold: o(16759892, 3478788),
    aged: o(12088626, 1641220),
    bright: o(16768399, 5974796),
    distant: new MeshLambertMaterial({
      color: 13741472,
    }),
    far: new MeshLambertMaterial({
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
      h = new Color(15853279).multiplyScalar(i)
    for (let [d, g, m] of s)
      (n.push(d, g, m), e.push(d * 0.32 + p, m * 0.32 - p * 0.63), o.push(h.r, h.g, h.b))
    for (let index = 1; index < s.length - 1; index++) t.push(l, l + index, l + index + 1)
  }
  function a() {
    let bufferGeometry = new BufferGeometry()
    return (
      bufferGeometry.setAttribute('position', new dt(n, 3)),
      bufferGeometry.setAttribute('uv', new dt(e, 2)),
      bufferGeometry.setAttribute('color', new dt(o, 3)),
      bufferGeometry.setIndex(t),
      bufferGeometry.computeVertexNormals(),
      bufferGeometry
    )
  }
  return {
    stone: r,
    geometry: a,
  }
}
function It(n, receiveShadow = !0) {
  let map = new Map(),
    t = new qs(),
    r = new Tt(1, 1, 1, 16),
    object3D = new Object3D(),
    matrix4 = new Matrix4()
  function i(g, m, c, f = 0) {
    matrix4.makeRotationY(f).setPosition(g, m, c)
  }
  function p(g, m, c, f, y, v = 1, u = 1, w = 1, b = 0, x = 0, T = 0) {
    ;(object3D.position.set(c, f, y),
      object3D.scale.set(v, u, w),
      object3D.rotation.set(T, b, x, 'YXZ'),
      object3D.updateMatrix(),
      map.has(g) || map.set(g, new Map()))
    let S = map.get(g)
    ;(S.has(m) || S.set(m, []), S.get(m).push(object3D.matrix.clone().premultiply(matrix4)))
  }
  let box = (...g) => p(t, ...g),
    post = (g, m, c, f, y, v) => p(r, g, m, c, f, y, v, y)
  function d() {
    for (let [g, m] of map)
      for (let [c, f] of m) {
        let instancedMesh = new InstancedMesh(g, c, f.length)
        ;(f.forEach((v, index) => instancedMesh.setMatrixAt(index, v)),
          (instancedMesh.castShadow = instancedMesh.receiveShadow = receiveShadow),
          instancedMesh.computeBoundingSphere(),
          n.add(instancedMesh))
      }
    map.clear()
  }
  return {
    at: i,
    place: p,
    box,
    post,
    finish: d,
  }
}
function Zo(n = 18) {
  let context = new Bs()
  context.moveTo(-1, 0)
  for (let index = 1; index <= n; index++) {
    let angle = (Math.PI * index) / n
    context.lineTo(-Math.cos(angle), Math.max(0, Math.sin(angle)))
  }
  return (
    context.lineTo(1, 1.16),
    context.lineTo(-1, 1.16),
    context.closePath(),
    new Gs(context, {
      depth: 1,
      bevelEnabled: !1,
    }).translate(0, 0, -0.5)
  )
}
function Qt(n, e, o, castShadow = !1) {
  let mesh = new Mesh(e, o)
  return ((mesh.castShadow = castShadow), (mesh.receiveShadow = !0), n.add(mesh), mesh)
}
function Ho(n) {
  let set = new Set()
  n.traverse((o) => {
    o.isMesh && set.add(o.material)
  })
  for (let o of set) {
    let onBeforeCompile = o.onBeforeCompile,
      r = o.customProgramCacheKey()
    ;((o.onBeforeCompile = (material, s) => {
      ;(onBeforeCompile.call(o, material, s),
        (material.fragmentShader = material.fragmentShader.replace(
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
var paving = (n) => n.getObjectByName('Sundial paving')?.material,
  leafSprite = (n, e) => n.getObjectByName('Fallen and drifting maple leaves')?.material.map ?? Qo(e).leaf,
  ya = Object.freeze({
    ...ua,
    clipToFloor,
    surfaces: Nt,
    paving,
    leafSprite,
  })
var ao = position.x,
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
  for (let index = 0; index < p; index++) {
    let d = s + index * l
    for (let index2 = 0; index2 < 5; index2++) {
      let m = -a + (index2 === 0 ? 0 : index2 * 1.18 - (index % 2 ? 0.59 : 0)),
        c = Math.min(a, m + (index2 === 0 && index % 2 ? 0.59 : 1.18)),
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
  for (let index3 = 0; index3 < Pn; index3++) {
    let d = 17.5 + index3 * Sn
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
    for (let index = 0; index < v; index++) {
      let z = (index + 0.5) * y,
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
    for (let index2 = 0; index2 <= v; index2++) {
      let z = index2 * y
      ;(b.box(x, z, -22, 0, y * 0.181, 43.58, u),
        b.box(x, z, -T - 0.78, 0, y * 0.24, 0.61, u + 0.5),
        b.box(x, z, -0.411, 0, y * 0.239, 0.646, u + 0.62),
        b.box(w ? e.gold : x, z, -T - 0.39, 0, y * 0.221, 0.158, u + 0.44),
        !w &&
          index2 % 3 === 0 &&
          (b.box(x, z, 0.437, 0, y * 0.157, 0.889, u), b.place(p, x, z, 1.78, 0, 0.54, 2.24, 0.54)))
    }
  }
  let p = new Ls(1, 1, 6)
  ;(i(0, -0.116, 17.5, -Math.PI / 2, Wt / 8, 8, 4.82, !0),
    i(ao, position.y, position.end, -Math.PI / 2, (position.far - position.end) / 2, 2, 2.64, !0))
  let l = Ee - 3
  i(ao, position.y, position.near, -Math.PI / 2, (l - position.near) / 6, 6, 2.64, !0)
  let h = seededRandom(461)
  for (let [g, m] of [
    [position.end, position.far],
    [position.near, l],
  ])
    for (let c = g + 0.4; c < m; c += 0.965)
      for (let f of [-1, 1])
        (r.at(ao, position.y, c),
          r.box(e.aged, f * 1.377, 0.044, 0, 0.218, 0.103, 0.945),
          h() > 0.53 && r.box(e.ivory, f * 1.395, 0.154, 0, 0.214, 0.168, 0.925))
  r.at(ao, position.y, (position.near + position.far) / 2)
  let d = new jt(1)
  for (let index = 0; index < 32; index++) {
    let m = index % 2 ? 1 : -1,
      c = 0.05 + h() ** 3 * 0.474
    r.place(
      d,
      index % 4 ? e.stone : e.aged,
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
    [ao, position.far - 1, position.y - 0.14, 3.73],
    [ao, position.near + 1, position.y - 0.14, 3.73],
    [ao, position.end + 1, position.y - 0.14, 3.73],
    [0, 17.5 + Wt / 8, -0.25, 5.62],
    [0, 17.5 + (5 * Wt) / 8, -0.25, 5.62],
    [0, Ee - Wt / 8, -0.25, 5.62],
  ])
    s.push([g, c - f * 1.76, m, f, f * 3.6, f, Math.PI / 2])
  return (r.finish(), a.finish(), s)
}
async function Jo(n, e, o, receiveShadow = !1) {
  let { scene } = await zo('app/raid-blockout/scenery/' + e),
    a = scene.children[0],
    { geometry, material } = a
  geometry.computeBoundingBox()
  let size = geometry.boundingBox.getSize(new Vector3()),
    center = geometry.boundingBox.getCenter(new Vector3())
  geometry.translate(-center.x, -center.y, -center.z)
  let object3D = new Object3D(),
    instancedMesh = new InstancedMesh(geometry, material, o.length)
  ;((instancedMesh.name = 'Ascent ' + e), (instancedMesh.castShadow = instancedMesh.receiveShadow = receiveShadow))
  for (let [g, [m, c, f, y, v, u, w]] of o.entries())
    (object3D.position.set(m, c, f),
      object3D.scale.set(y / size.x, v / size.y, u / size.z),
      (object3D.rotation.y = w),
      object3D.updateMatrix(),
      instancedMesh.setMatrixAt(g, object3D.matrix))
  ;(instancedMesh.computeBoundingSphere(), n.add(instancedMesh))
}
async function xa(n, e) {
  let o = Bi(n, e)
  Ri(n, e)
  let t = []
  for (let index = 0; index < Pn; index++)
    for (let a of [-1, 1])
      t.push([a * 2.632, 0.609, 17.5 + Sn * (index + 0.5), Sn + 0.016, 1.204, 0.397, (-a * Math.PI) / 2])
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
  n.fog = new FogExp2(14852247, 0.0047)
  let directionalLight = new DirectionalLight(16764305, 4.82)
  ;((directionalLight.castShadow = !0),
    directionalLight.shadow.mapSize.set(2048, 2048),
    Object.assign(directionalLight.shadow.camera, {
      left: -17.5 - 5,
      right: 17.5 + 5,
      bottom: -26,
      top: 26,
      near: 1,
      far: 135,
    }),
    directionalLight.shadow.camera.updateProjectionMatrix(),
    (directionalLight.shadow.bias = -23e-5),
    (directionalLight.shadow.normalBias = 0.022),
    (directionalLight.shadow.radius = 2))
  let hemisphereLight = new HemisphereLight(16773097, 12236011, 1.06)
  return (
    n.add(directionalLight, directionalLight.target, hemisphereLight),
    {
      setShadowSize(t) {
        let shadow = directionalLight.shadow,
          a = t || 1
        shadow.mapSize.x !== a &&
          (shadow.mapSize.set(a, a), (shadow.intensity = t ? 1 : 0), (shadow.autoUpdate = t > 0), (shadow.needsUpdate = !0))
      },
      update({ player, dark, dawn, adjust }) {
        let i = Math.max(0, Math.round((player.z - 17.5) * 4) / 4)
        ;(directionalLight.target.position.set(0, 0, i),
          directionalLight.position.set(-46.2, 17.1, i - 34.2),
          (hemisphereLight.intensity = 1.06 + dawn * 0.69 - dark * 0.39),
          hemisphereLight.color.setRGB(0.98 - 0.62 * dark, 0.9 - 0.41 * dark, 1),
          directionalLight.color.setRGB(1, 0.61 + dawn * 0.21 + 0.14 * dark, 0.29 + dawn * 0.39 + 0.56 * dark),
          (directionalLight.intensity += (4.82 * (1 - 0.84 * dark + dawn * 0.24) - directionalLight.intensity) * adjust))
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
  let catmullRomCurve3 = new CatmullRomCurve3(va.map(([t, r]) => new Vector3(n * t, r, 0))),
    catmullRomCurve32 = new CatmullRomCurve3(va.map(([, t, r, a]) => new Vector3(r, a, t)))
  return (t, angle, a = 0) => {
    let point = catmullRomCurve3.getPoint(t),
      point2 = catmullRomCurve32.getPoint(t),
      tangent = catmullRomCurve3.getTangent(t),
      l = 1 + 0.044 * Math.cos(angle * 10),
      h = Math.cos(angle) * (point2.x * l + a)
    return point.add(new Vector3(tangent.y * h, -tangent.x * h, Math.sin(angle) * (point2.y * l + a)))
  }
}
function ba(n, e, o) {
  let bufferGeometry = new BufferGeometry(),
    r = [],
    a = [],
    s = [],
    i = 42,
    p = 40
  for (let index = 0; index <= i; index++)
    for (let index2 = 0; index2 <= p; index2++) {
      let d = index / i,
        g = e + (o - e) * d,
        m = index * (p + 1) + index2
      ;(r.push(...n(g, (index2 * TAU) / p).toArray()),
        a.push(index2 / p, index / 26),
        index2 < p && index < i && s.push(m, m + p + 1, m + 1, m + 1, m + p + 1, m + p + 2))
    }
  return (
    bufferGeometry.setAttribute('position', new dt(r, 3)),
    bufferGeometry.setAttribute('uv', new dt(a, 2)),
    bufferGeometry.setIndex(s),
    bufferGeometry.computeVertexNormals(),
    bufferGeometry
  )
}
function Ma(n) {
  let e = Gi(n),
    o = (a, s) => new Eo(new CatmullRomCurve3(a), Math.max(9, a.length), s, 6),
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
  for (let index = 0; index < 10; index++) {
    let s = ((index + 0.5) * TAU) / 10
    r.push([
      o(
        t(31, (i) => e(0.058 + 0.86 * i, s + 0.145 * Math.sin(4 * i) * n, 0.014)),
        0.021,
      ),
      index % 2 ? 'gold' : 'aged',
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
      let catmullRomCurve3 = new CatmullRomCurve3(
        [
          [5.09, 0.12, 0.17],
          [4.37, 0.5, 0.19],
          [3.95, 1.2, 0.174],
          [3.71, 2.23, 0.14],
          [3.39, 3.028, 0.17],
        ].map(([p, l, h]) => new Vector3(p * n, l, h * a)),
      )
      ;(r.push([new Eo(catmullRomCurve3, 20, 0.14, 8), 'stone']),
        r.push([
          new Eo(new CatmullRomCurve3(t(18, (p) => catmullRomCurve3.getPoint(p).add(new Vector3(0, 0.008, 0.128 * a)))), 20, 0.033, 6),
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
    group = new Group()
  ;((group.name = 'Sun gates'), group.scale.setScalar(1.46), n.add(group))
  let p = It(group),
    l = new ht(r, 0.064, 10, 120),
    h = new ht(r + 0.081, 0.012, 6, 120),
    d = new Tt(1, 1, 1, 12),
    g = new ut(1),
    m = new jt(1, 1)
  for (let { x: c, z: f, yaw } of zn) {
    p.at(c / 1.46, 0, f / 1.46, yaw)
    for (let [v, u] of s) p.place(v, o[u], 0, 0, 0)
    ;(p.place(l, o.gold, 0, t, 0), p.place(h, o.bright, 0, t, 0))
    for (let index = 0; index < 48; index++) {
      let angle = (index * TAU) / 48,
        w = index % 6 === 0
      p.place(
        g,
        w ? o.bright : o.aged,
        Math.cos(angle) * 2.06,
        t + Math.sin(angle) * 2.06,
        0,
        w ? 0.137 : 0.079,
        w ? 0.091 : 0.033,
        0.084,
        0,
        angle,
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
        for (let index2 = 0; index2 < 16; index2++) {
          let angle2 = (TAU * index2) / 16
          p.place(
            g,
            o.gold,
            v * 3.02 + 0.37 * Math.cos(angle2),
            3.49 + 0.37 * Math.sin(angle2),
            0.444 * w,
            index2 % 2 ? 0.168 : 0.312,
            0.047,
            0.054,
            0,
            angle2,
          )
        }
      }
      ;(p.place(d, o.aged, v * 2.45, t, 0, 0.102, 0.764, 0.102, 0, Math.PI / 2),
        p.place(g, o.gold, v * 2.316, t, 0, 0.229, 0.187, 0.187),
        p.place(g, o.bright, v * 2.112, t, 0, 0.127, 0.25, 0.129),
        p.box(o.aged, u, 0.498, -0.841, 1.509, 0.155, 0.02))
      for (let index3 = -3; index3 <= 3; index3++) p.place(g, o.bright, u + index3 * 0.2, 0.494, -0.86, 0.081, 0.069, 0.039)
    }
  }
  ;(p.finish(), Ho(group))
}
var vertexShader = `
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
  }
`,
  vertexShader2 = `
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
  Sa = shaderSource1,
  fragmentShader =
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
  fragmentShader2 =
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
  let uniforms = {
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
  function t(p, l, renderOrder, d) {
    let shaderMaterial = new ShaderMaterial({
        uniforms,
        toneMapped: !1,
        ...d,
      }),
      mesh = new Mesh(l, shaderMaterial)
    ;((mesh.frustumCulled = !1),
      (mesh.renderOrder = renderOrder),
      (mesh.name = p),
      (mesh.userData.environment = !0),
      o.push(mesh),
      n.add(mesh))
  }
  ;(t('Sunset', new Yt(1, 32, 18), 900, {
    vertexShader,
    fragmentShader: fragmentShader2,
    depthWrite: !1,
    side: bs,
  }),
    t('Cloud sea', new ge(448, 448, 96, 96), 895, {
      vertexShader: vertexShader2,
      fragmentShader,
    }),
    t('Drifting mist', new ge(448, 448, 52, 52), -10, {
      vertexShader: vertexShader2,
      fragmentShader,
      defines: {
        VAPOR: 1,
      },
      transparent: !0,
      depthWrite: !1,
    }))
  let r = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    a = new Ys()
  function s(p, l, wrapT) {
    return new Promise((d) => {
      let g = '/app/lion-arena/sky-' + l + '.webp',
        texture = a.load(
          assetUrl(g),
          () => d(!0),
          void 0,
          () => d(!1),
        )
      ;((texture.colorSpace = Go), (texture.wrapS = no), (texture.wrapT = wrapT), (uniforms[p].value = texture))
    })
  }
  async function i() {
    if (typeof document > 'u') return !1
    let p = await Promise.all([s('ridges', 'horizon', Ts), s('ocean', 'sea', no)])
    return ((uniforms.loaded.value = Number(p.every(Boolean))), !!uniforms.loaded.value)
  }
  return {
    ready: i(),
    update(p, l, h = 0, d = 0) {
      ;((uniforms.night.value = d), (uniforms.overview.value = ze.clamp(h, 0, 1)), (uniforms.seconds.value = r?.matches ? 0 : p))
    },
    dispose() {
      for (let mesh of o) (n.remove(mesh), mesh.geometry.dispose(), mesh.material.dispose())
      ;(uniforms.ridges.value?.dispose(), uniforms.ocean.value?.dispose())
    },
  }
}
var color2 = new Color('#725547'),
  color3 = new Color('#332326'),
  color4 = new Color('#8c862e'),
  Xi = new Color('#90817b'),
  Va = [13896962, 10684677, 12588036, 16133891, 16729349, 16391682]
function Ni() {
  let uint8Array = new Uint8Array(65536),
    o = seededRandom(9206)
  for (let index = 0; index < 128; index++)
    for (let index2 = 0; index2 < 128; index2++) {
      let s = (index2 + index * 128) * 4,
        i = (index2 * TAU) / 128,
        p = (index * TAU) / 128,
        l = i + 0.052 * Math.sin(p * 2 + i * 3) + 0.033 * Math.cos(p * 4 - i * 6),
        h = Math.pow(0.5 + 0.5 * Math.cos(l * 17 - p * 2), 6),
        sine = Math.sin(8 * l + Math.sin(3 * p + l * 3)),
        g = 202 - 93 * h + 23 * sine + 28 * Math.cos(34 * l) + o() * 43
      ;((uint8Array[s] = uint8Array[s + 1] = uint8Array[s + 2] = Math.min(255, g)), (uint8Array[s + 3] = 255))
    }
  let dataTexture = new DataTexture(uint8Array, 128, 128)
  return (
    (dataTexture.generateMipmaps = !0),
    (dataTexture.magFilter = vt),
    (dataTexture.minFilter = Dt),
    (dataTexture.wrapS = dataTexture.wrapT = no),
    (dataTexture.needsUpdate = !0),
    dataTexture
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
    vector3 = new Vector3(),
    color = new Color(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    y = new Vector3()
  function v(z, P, V = 5, M = 2) {
    let k = r.length / 3,
      catmullRomCurve3 = new CatmullRomCurve3(z),
      A = z.length - 1,
      C = o() * TAU,
      j = M * A
    ;(catmullRomCurve3.getTangent(0, vector32), vector33.set(Math.abs(vector32.y) > 0.9 ? 1 : 0, Math.abs(vector32.y) > 0.9 ? 0 : 1, 0))
    for (let index = 0; index <= j; index++) {
      let I = index / j,
        _ = Math.min(A - 1, Math.floor(I * A)),
        L = ze.lerp(P[_], P[_ + 1], I * A - _)
      ;(catmullRomCurve3.getPoint(I, vector3),
        catmullRomCurve3.getTangent(I, vector32),
        vector34.crossVectors(vector32, vector33).normalize(),
        vector33.crossVectors(vector34, vector32).normalize())
      for (let index2 = 0; index2 < V; index2++) {
        let angle = (TAU * index2) / V + C,
          angle2 = angle * 4 + I * 4.5,
          O = Math.cos(angle2) * 0.09 + Math.sin(angle * 3 - I * 5) * 0.06,
          X = L * (1 + O)
        if (
          (y.copy(vector33).multiplyScalar(Math.cos(angle)).addScaledVector(vector34, Math.sin(angle)),
          color.copy(color3).lerp(color2, 0.65 + 1.95 * O + 0.12 * o()),
          color.multiplyScalar((0.65 + 0.27 * y.y) * (0.55 + 0.45 * Math.min(1, vector3.y * 2))),
          y.y > 0.3 && vector3.y < 0.66 && color.lerp(color4, (0.66 - vector3.y) * 0.38 * o()),
          y.multiplyScalar(X).add(vector3),
          p.push(0.39 * Math.sin(angle + I * 0.48) + C, 1.5 * I),
          r.push(y.x, y.y, y.z),
          a.push(color.r * 1.34, color.g * 1.32, color.b * 1.31),
          index < j)
        ) {
          let Q = k + index * V,
            J = Q + index2,
            Z = Q + ((index2 + 1) % V)
          s.push(J, Z, J + V, J + V, Z, Z + V)
        }
      }
    }
  }
  function u(position2, P, angle, M = !1) {
    let position3 = (P < 0.31 ? h : l).attributes.position,
      F = P * (M ? 0.67 : 0.71 + o() * 0.29),
      A = P * (M ? 0.211 : 0.58 + o() * 0.65),
      C = 0.78 + o() * 0.27
    for (let index = 0; index < position3.count; index++) {
      let W = position3.getX(index),
        I = position3.getY(index),
        _ = position3.getZ(index),
        L = Math.cos(W * 12 + I * 21 + angle) * Math.sin(I * 4.9 - _ * 12),
        R = 1 + L * 0.17,
        G = W * P * R,
        Y = _ * F * R,
        O = ze.smoothstep(I + L * 0.65, 0.18, 0.66)
      ;(color.copy(Xi).lerp(color4, M ? 1 : O * 0.82),
        color.multiplyScalar(C * (0.62 + I * 0.42 + L * 0.23) * (M ? 0.56 : 1)),
        p.push((W + I + _) * 0.147, (_ + W - I) * 1.14),
        s.push(r.length / 3),
        r.push(
          position2.x + G * Math.cos(angle) - Y * Math.sin(angle),
          position2.y + I * A * R,
          position2.z + Y * Math.cos(angle) + G * Math.sin(angle),
        ),
        a.push(color.r, color.g, color.b))
    }
  }
  function w(from, P, V) {
    let M = 7 + Math.floor(V * 3),
      k = TAU * o(),
      F = o() * 0.26
    for (let index = 0; index < M; index++) {
      let angle = k + index * 2.399963,
        j = Math.sqrt((index + 0.35) / M) * V,
        W = Math.cos(angle) * j,
        I = Math.sin(angle) * j * 0.88,
        from2 = new Vector3(W, 0.27 - 0.29 * j + o() * 0.14, I).add(P),
        position2 = P.clone().lerp(from2, 0.58)
      ;((position2.x += 0.063 * Math.sin(angle)), (position2.y -= 0.094))
      let R = P.clone().lerp(from, 0.05 + 0.28 * o())
      v([R, position2, from2], [0.026, 0.017, 0.0035], 4, 1)
      for (let index2 = 0; index2 < 4; index2++) {
        let angle2 = angle + index2 * 2.399963,
          O = index2 < 1 ? 0 : 0.14 + o() * 0.22,
          X = index2 >= 1,
          origin = new Vector3(O * Math.cos(angle2), (X ? 0.08 : -0.055) + o() * 0.21, O * Math.sin(angle2)).add(from2),
          J = X ? 1.07 + F + 0.22 * o() : 0.41 + o() * 0.3,
          Z = new Color(Va[Math.floor(o() * Va.length)])
        ;(Z.multiplyScalar(J * (0.59 + 0.18 * P.y)),
          i.push({
            origin,
            hue: Z,
            width: (0.41 + o() * 0.25) * (0.8 + 0.29 * V),
            angle: angle2,
            tilt: (o() - 0.5) * 1.24,
            pitch: o() * 1.18 - 0.25,
          }))
      }
    }
  }
  function b(position2, P) {
    let angle = Math.atan2(position2.x, position2.z) + (o() - 0.5) * 0.36,
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      F = (P % 2 ? 1 : -1) * (1.045 + o() * 0.135),
      A = 0.86 + o() * 0.15,
      C = (o() - 0.33) * 0.12,
      j = (_, L, R) => {
        let G = _ * F + L * C
        return new Vector3(position2.x + cosine * G + sine * R, L * A, position2.z - sine * G + cosine * R)
      }
    u(j(0, -0.046, 0.05), 1.68, -angle, !0)
    for (let index = 0; index < 39; index++) {
      let angle2 = index * 2.399963,
        R = 0.45 + o() * 1.11,
        G = index < 8 ? 0.2 + o() * 0.27 : 0.07 + o() * 0.18
      u(j(Math.cos(angle2) * R, 0.16 - R * 0.095, Math.sin(angle2) * R * 0.7), G, angle2)
    }
    for (let index2 = 0; index2 < 10; index2++) {
      let angle3 = (TAU * index2) / 10 + 0.28 * o(),
        cosine2 = Math.cos(angle3),
        G = Math.sin(angle3) * 0.83,
        Y = 1.15 + o() * 0.48
      v(
        [
          j(0.2, 0.57, 0),
          j(0.38 * cosine2 + 0.06, 0.43, G * 0.44),
          j(0.72 * cosine2 + 0.1, 0.22 + o() * 0.1, G * 0.76 + 0.16 * cosine2),
          j(1.07 * cosine2, 0.14, G + 0.06 * cosine2),
          j(Y * cosine2 - 0.07, -0.04, Y * G),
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
        from = j(L + o() * 0.32 - 0.16, R + o() * 0.32 - 0.16, G + o() * 0.32 - 0.16),
        position3 = O.clone().lerp(from, 0.35),
        from2 = O.clone().lerp(from, 0.62)
      ;((position3.y -= 0.084 + 0.12 * o()),
        (position3.x += 0.12 * Math.sin(_ * 1.7)),
        (from2.z += 0.23 * Math.sign(L)),
        (from2.y += 0.14 * o()))
      let B = from2.clone().lerp(from, 0.65)
      ;((B.y -= 0.056 + o() * 0.22),
        v(
          [O, position3, from2, B, from],
          [0.133, 0.1, 0.072, 0.041, 0.019].map((oe) => oe * X),
          8,
          2,
        ),
        w(from2, from, Y))
      let position4 = from.clone().lerp(from2, 0.7)
      ;((position4.y += _ < 7 ? 0.046 : 0.19),
        (position4.z += Math.sign(G) * 0.42),
        v([position3, from2, position4], [0.046, 0.031, 0.01]),
        w(from2, position4, Y * 0.69))
    }
  }
  e.forEach((z, index) => b(z.clone().divideScalar(t), index))
  for (let z of i) (z.origin.multiplyScalar(t), (z.width *= t))
  ;(l.dispose(), h.dispose())
  let bufferGeometry = new BufferGeometry()
  ;(bufferGeometry.setAttribute('position', new dt(r, 3)),
    bufferGeometry.setAttribute('color', new dt(a, 3)),
    bufferGeometry.setAttribute('uv', new dt(p, 2)),
    bufferGeometry.setIndex(s),
    bufferGeometry.scale(t, t, t),
    bufferGeometry.computeVertexNormals())
  let meshStandardMaterial = new MeshStandardMaterial({
      vertexColors: !0,
      roughness: 0.91,
      map: Ni(),
    }),
    mesh = new Mesh(bufferGeometry, meshStandardMaterial)
  return ((mesh.name = 'Maples and root stones'), (mesh.receiveShadow = mesh.castShadow = !0), n.add(mesh), i)
}
var smoothstep = ze.smoothstep,
  Fa = [15150085, 16336650, 10422531, 12065033, 13241857, 16740108],
  Qi = new Color('#251e23'),
  Zi = new Color(4.2, 0.74, 0.028),
  An = Ee - 3 - 17.5,
  Hi = 5.3 * 0.5 - 0.25,
  Zt = (12 + 0.474 * (17.5 - 12)) * Math.SQRT1_2,
  $i = [new Vector3(-Zt, 0, -Zt), new Vector3(Zt, 0, -Zt), new Vector3(Zt, 0, Zt), new Vector3(-Zt, 0, Zt)]
function Ji(n, e, o, t) {
  let geometry = new ge(1, 1, 2, 1).rotateX(-Math.PI / 2)
  ;(geometry.attributes.position.setY(1, 0.082), geometry.attributes.position.setY(4, 0.031), geometry.computeVertexNormals())
  let meshLambertMaterial = new MeshLambertMaterial({
      map: e,
      alphaTest: 0.28,
      side: be,
    }),
    s = () => new Color(Fa[Math.floor(t() * Fa.length)]),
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
    object3D = new Object3D(),
    color = new Color()
  function f(patch, homeX, homeZ, P) {
    i.push({
      patch,
      x: homeX,
      z: homeZ,
      y: 0.013 + t() * 0.008,
      size: P,
      spin: t() * TAU,
      hue: s().multiplyScalar(0.63 + t() * 0.62),
      rustled: -1 / 0,
      struck: -1 / 0,
      homeX,
      homeZ,
      dx: 0,
      dz: 0,
      lift: 0,
      glowing: !1,
    })
  }
  for (let index = 0; index < 1510; index++) {
    let angle = TAU * t(),
      z = index < 710,
      P = 0.6 + 0.24 * Math.cos(angle * 4) + 0.1 * Math.cos(angle * 18),
      V = 17.5 - 0.46 - (z ? 11.7 * P * t() ** 1.8 : (17.5 - 1.5) * t() ** 1.46)
    f(z ? h : d, Math.cos(angle) * V, Math.sin(angle) * V, 0.14 + 0.18 * t())
  }
  for (let index2 = 0; index2 < 65; index2++) {
    let S = 17.5 + t() * (An - 1),
      z = (t() > 0.5 ? 1 : -1) * (Hi - 1.2 * t() ** 3)
    for (let index3 = 0; index3 < 8; index3++) f(g, z + (t() - 0.5) * 0.47, S + t() * 0.96, 0.12 + 0.12 * t())
  }
  for (let index4 = 0; index4 < 124; index4++) f(g, (5.3 - 0.4) * (t() - 0.5), 17.5 + t() * An, 0.15 + 0.16 * t())
  for (let T = 0; T < 242; T++) {
    let S = T < 95,
      z = T >= 165,
      origin = o[Math.floor(t() * o.length)].origin,
      V = S ? origin.x : z ? -7 + t() * 8 : (2 * t() - 1) * 17.5 - 4,
      M = S ? origin.y : 3.1 + t() * 4.3,
      k = S ? origin.z : z ? 17.5 + t() * An : (2 * t() - 1) * 17.5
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
  let instancedMesh = new InstancedMesh(geometry, meshLambertMaterial, i.length + p.length)
  ;((instancedMesh.name = 'Fallen and drifting maple leaves'), (instancedMesh.receiveShadow = !0), (instancedMesh.frustumCulled = !1))
  let v = instancedMesh.instanceMatrix.setUsage(Re)
  n.add(instancedMesh)
  function u(T, S, z, P, V, M, k, F) {
    ;(object3D.position.set(S, z, P),
      object3D.scale.setScalar(Math.max(V, 1e-4)),
      object3D.rotation.set(M, k, F, 'YXZ'),
      object3D.updateMatrix(),
      instancedMesh.setMatrixAt(T, object3D.matrix))
  }
  ;(i.forEach((position2, S) => {
    ;(u(S, position2.x, position2.y, position2.z, position2.size, 0, position2.spin, 0), instancedMesh.setColorAt(S, position2.hue))
  }),
    p.forEach((T, S) => instancedMesh.setColorAt(i.length + S, T.hue)),
    instancedMesh.instanceColor.setUsage(Re))
  function w(position2, S) {
    let z = Yo(position2)
    if (!z) return
    let P = 7.4 * z
    for (let position3 of i) {
      let M = position3.x - position2.x,
        k = position3.z - position2.z,
        F = M * M + k * k
      if (F > P * P || S - position3.struck < 1) continue
      let root = Math.sqrt(F),
        C = z * (1 - root / P),
        j = ((2.3 + 0.8 * Math.cos(position3.spin)) * C) / Math.max(0.1, root)
      ;((position3.struck = S + root * 0.031),
        (position3.dx = M * j),
        (position3.dz = k * j),
        (position3.lift = (1.9 + 0.91 * Math.sin(position3.spin)) * C))
    }
  }
  let b = 0
  function x(rustled, position2, position3, P, V) {
    if (rustled < b) for (let position4 of i) ((position4.x = position4.homeX), (position4.z = position4.homeZ), (position4.struck = -1 / 0), (position4.airborne = !0))
    if (((b = rustled), V)) for (let A of V) w(A, rustled)
    let M = P?.heat ?? 0,
      k = !1
    if (!v.updateRanges.length) for (let A of l) ((A.first = 1 / 0), (A.end = 0))
    for (let A = 0; A < i.length; A++) {
      let C = i[A]
      rustled - C.struck >= 1 &&
        C.struck !== -1 / 0 &&
        ((C.x += C.dx), (C.z += C.dz), (C.struck = -1 / 0), (C.airborne = !0))
      let { x: j, y: W, z: I, spin, size } = C,
        touched = position2 && (j - position2.x) ** 2 + (I - position2.z) ** 2 < 0.42
      ;(touched && !C.touched && (C.rustled = rustled), (C.touched = touched), rustled < C.rustled && (C.rustled = -1 / 0))
      let G = (rustled - C.rustled) / 0.77,
        Y = position3 && I > 17.5 - 0.1 ? I - position3.z : -10,
        X =
          M > 0 && j * j + I * I < 144 && P.reaches(C)
            ? M
            : Y > -1.5 && Y < 5
              ? smoothstep(Y, -1.5, 0.45) *
                (1 - smoothstep(Y, 4.4, 5)) *
                smoothstep(Math.abs(j - position3.x) - position3.radius, 0, 0.14) *
                position3.strength
              : 0,
        Q = rustled - C.struck,
        J = Q >= 0 && Q < 1
      if (!J && X <= 0 && !C.glowing && G >= 1 && !C.airborne) continue
      ;((C.patch.first = Math.min(C.patch.first, A)),
        (C.patch.end = Math.max(C.patch.end, A + 1)),
        (C.glowing || X > 0) &&
          (color
            .copy(C.hue)
            .lerp(Zi, smoothstep(X, 0, 0.3))
            .lerp(Qi, smoothstep(X, 0.32, 0.77)),
          instancedMesh.setColorAt(A, color),
          (k = !0),
          (C.glowing = X > 0)),
        (C.airborne = G < 1 || J))
      let Z = J ? 6.75 * Q * (1 - Q) ** 2 : 0,
        B = J ? 1 - (1 - Q) ** 3 : 0,
        K = G < 1 ? Math.sin(Math.PI * G) : 0,
        sine = Math.sin(X * Math.PI),
        ne = K * 0.17 + sine * 0.35
      u(
        A,
        j + ne * Math.sin(spin) + B * C.dx,
        W + ne + Z * C.lift,
        I + 0.87 * ne * Math.cos(spin) + B * C.dz,
        size * (1 - smoothstep(X, 0.58, 1)),
        K + sine * 2.55 + Z * spin,
        spin + 3 * ne + Z * C.lift * 4,
        ne * Math.sin(spin) * 5,
      )
    }
    for (let A = 0; A < p.length; A++) {
      let C = p[A],
        j = (C.phase + rustled / C.life) % 1,
        W = j * C.life,
        angle2 = C.pitch + W * 1.87,
        _ = W * C.speed + 0.51 * Math.sin(angle2),
        L = C.y * (1 - j) + 0.29 * Math.sin(angle2),
        R = smoothstep(j, 0, 0.12) * smoothstep(L, 0, 0.45) * (1 - smoothstep(j, 0.92, 1))
      u(
        i.length + A,
        C.x + _,
        Math.max(0.09, L),
        C.z + 0.3 * _ + 0.61 * Math.cos(angle2),
        C.size * R,
        0.92 * Math.sin(angle2 * 1.34),
        angle2,
        0.51 + 1.41 * Math.sin(angle2 * 1.55),
      )
    }
    k && (instancedMesh.instanceColor.needsUpdate = !0)
    let itemSize = v.itemSize
    v.clearUpdateRanges()
    for (let { first, end } of l) end > first && v.addUpdateRange(first * itemSize, (end - first) * itemSize)
    ;(v.addUpdateRange(i.length * itemSize, p.length * itemSize), (v.needsUpdate = !0))
  }
  return x
}
function _a(n) {
  let e = seededRandom(15203),
    { leaf, spray } = Qo(e),
    r = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
    a = {
      value: 0,
    },
    group = new Group()
  n.add(group)
  let i = Ca(group, $i, e, 1.25)
  ;(ga(group, i, spray, a), Ho(group))
  let p = Ji(n, leaf, i, e)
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
    r = (m, angle, f = 0) => [Math.sin(angle) * m, f, Math.cos(angle) * m],
    a = [0.42, 1.27, 2.32, 3.53]
  for (let m of [5.76, 9, 12, 17.02, 17.5]) {
    let c = a.at(-1),
      f = Math.ceil((m - c) / 1.51)
    for (let index = 1; index <= f; index++) a.push(index === f ? m : c + (index * (m - c)) / f)
  }
  let s = 0
  for (let [m, c] of a.entries()) {
    let f = m === 0 ? 16 : Math.max(12, Math.round((TAU * c) / 24.36) * 12),
      y = Math.max(2, Math.ceil(216 / f)),
      v = (m % 2) * 0.5
    for (let index2 = 0; index2 < f; index2++) {
      let w = ((index2 + v) * TAU) / f,
        b = 0.005 / Math.max(0.6, c),
        x = TAU / f - 2 * b,
        T = (0.917 + t() * 0.11) * (c > 12 ? 0.39 : 1),
        S = t() * 21,
        z = (t() - 0.5) * 0.002,
        P = s + 0.005,
        V = c - 0.005
      for (let index3 = 0; index3 < y; index3++) {
        let k = w + b + (x * index3) / y,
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
  for (let index4 = 0; index4 < h; index4++) {
    let c = (index4 * TAU) / h,
      f = index4 % 12 === 0,
      y = f ? 0.082 : index4 % 3 === 0 ? 0.04 : 0.024,
      v = f ? 0.66 : index4 % 3 === 0 ? 0.34 : 0.16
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
    let angle = h * s
    o.at(Math.sin(angle) * 17.5, 0, Math.cos(angle) * 17.5, angle)
  }
  for (let index = 0; index < a; index++) {
    if (
      (l(index),
      o.place(t, e.stone, 0, -3.42, -0.82, p, 2.64, 1.03),
      o.place(r, e.gold, 0, -3.42, -0.245, p, 2.64, 2),
      o.place(r, e.ivory, 0, -3.42, -0.27, p + 0.16, 2.86, 2),
      o.box(e.stone, 0, -0.45, -0.49, i, 0.46, 0.73),
      o.box(e.aged, 0, -0.61, -0.14, i, 0.065, 0.12),
      o.box(e.ivory, 0, -0.21, -0.36, i, 0.15, 0.85),
      o.box(e.ivory, 0, -0.939, -0.01, 0.3, 0.71, 0.36),
      o.box(e.gold, 0, -1.35, 0, 0.137, 0.19, 0.13),
      index !== 0)
    ) {
      ;(o.box(e.ivory, 0, 0.048, -0.28, i + 0.04, 0.118, 0.51),
        o.box(e.shadow, 0, 0.188, -0.28, i, 0.192, 0.276),
        o.box(e.ivory, 0, 0.308, -0.28, i + 0.057, 0.108, 0.43),
        o.box(e.gold, 0, 0.243, -0.43, i, 0.036, 0.045))
      for (let index2 = -5; index2 <= 5; index2++) o.box(e.stone, (index2 * i) / 12, 0.172, -0.41, 0.104, 0.147, 0.097)
    }
    ;(l(index + 0.5),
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
    ready = Promise.all([xa(n, t), o.ready])
  ;(ja(n, t), ka(n, t))
  let a = _a(n)
  return {
    ready,
    setShadowSize: e.setShadowSize,
    dispose: o.dispose,
    update(s) {
      ;(e.update(s),
        o.update(s.time, s.camera, s.overview, s.dark),
        a.update(s.time, s.player, s.shade, s.scorch, s.events))
    },
  }
}
var jn = new Vector3(0, 1, 0),
  Wa = new Quaternion().setFromAxisAngle(jn, -Math.PI * 0.5),
  euler = new Euler(0, 0, 0, 'YXZ'),
  quaternion = new Quaternion(),
  quaternion2 = new Quaternion(),
  quaternion3 = new Quaternion(),
  Vn = new Vector3(),
  tt = new Vector3(),
  Pt = new Vector3(),
  Co = new Vector3(),
  rt = class {
    constructor(indices, o, t, r) {
      ;((this.indices = indices),
        (this.pivot = new Vector3(o, t, r)),
        (this.position = new Vector3()),
        (this.orientation = new Quaternion()),
        (this.physical = new Quaternion()),
        (this.last = new Quaternion()),
        (this.rotation = new Quaternion()))
    }
    at(e, o) {
      return o.subVectors(e, this.pivot).applyQuaternion(this.rotation).add(this.position)
    }
    align(e) {
      ;(this.orientation.copy(e), this.rotation.multiplyQuaternions(e, Wa))
    }
    read(e, o, t) {
      ;(e && e.at(this.pivot, this.position),
        this.physical.copy(o.quaternion).premultiply(quaternion3).normalize(),
        this.align(this.physical),
        t && this.last.copy(this.orientation))
    }
    recover(e, o, t) {
      ;(quaternion2.copy(e.physical).invert().multiply(this.physical),
        this.align(quaternion2.slerp(o, t).premultiply(e.orientation)))
    }
    bend(e, o, t, r, a) {
      ;(e.at(this.pivot, this.position), this.recover(e, quaternion.setFromEuler(euler.set(o, t, r)), a))
    }
    aim(e, o, t, r) {
      ;(Pt.subVectors(o, this.pivot).applyQuaternion(Wa).normalize(),
        this.recover(e, quaternion.setFromUnitVectors(Pt, t.normalize()), r))
    }
    redirect(e, o) {
      this.align(quaternion.setFromUnitVectors(e, Vn.copy(o).normalize()).multiply(this.orientation))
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
        fraction = clamp((o - this.position.y) / t, -1, 1),
        a = Math.sqrt(1 - fraction * fraction) / Math.max(1e-5, Math.hypot(Pt.x, Pt.z))
      ;(Vn.set(Pt.x * a, fraction, Pt.z * a),
        this.align(quaternion.setFromUnitVectors(Pt.normalize(), Vn).multiply(this.orientation)))
    }
    write(e, o, to2) {
      for (let indice of this.indices)
        (this.at(tt.fromArray(o.centers, indice * 3), tt),
          to2 < 1
            ? (quaternion.fromArray(e, indice * 8)
                .slerp(this.rotation, to2)
                .toArray(e, indice * 8),
              Co.fromArray(e, indice * 8 + 4)
                .lerp(tt, to2)
                .toArray(e, indice * 8 + 4))
            : (this.rotation.toArray(e, indice * 8), tt.toArray(e, indice * 8 + 4)))
    }
  },
  en = class extends rt {
    constructor(...e) {
      ;(super(...e),
        (this.socket = new Vector3()),
        (this.delta = new Quaternion()),
        (this.grasp = new Vector3()),
        (this.arc = new Quaternion()))
    }
    write(e, o, t) {
      let indice = this.indices[0],
        a = 8 * indice
      if (
        (quaternion.fromArray(e, a),
        this.socket
          .copy(this.pivot)
          .sub(tt.fromArray(o.centers, 3 * indice))
          .applyQuaternion(quaternion)
          .add(tt.fromArray(e, a + 4)),
        this.grasp.lerpVectors(this.socket, this.position, t),
        this.delta.multiplyQuaternions(this.rotation, quaternion.invert()),
        t < 1)
      ) {
        let { x: s, y: i, z: p, w: l } = this.delta,
          h = this.delta.dot(this.arc) < 0 ? -1 : 1
        this.arc.set(h * s, h * i, h * p, h * l)
        let magnitude = Math.hypot(s, i, p),
          angle = Math.atan2(magnitude, this.arc.w) * t,
          m = Math.sin(angle) / Math.max(1e-8, magnitude)
        this.delta.set(this.arc.x * m, this.arc.y * m, this.arc.z * m, Math.cos(angle))
      } else this.arc.identity()
      for (let indice2 of this.indices)
        (quaternion.fromArray(e, 8 * indice2)
          .premultiply(this.delta)
          .toArray(e, 8 * indice2),
          this.follow(e, 8 * indice2 + 4))
    }
    follow(e, o) {
      tt.fromArray(e, o).sub(this.socket).applyQuaternion(this.delta).add(this.grasp).toArray(e, o)
    }
  },
  et = new Vector3(),
  At = new Vector3(),
  Ao = new Vector3(),
  Cn = new Vector3(),
  Vo = new Vector3(),
  Ko = new Vector3(),
  Fn = new Vector3(),
  tn = class {
    constructor(top, middle, t) {
      ;((this.top = top),
        (this.middle = middle),
        (this.end = t),
        (this.first = top.pivot.distanceTo(middle.pivot)),
        (this.second = middle.pivot.distanceTo(t.pivot)),
        (this.upper = new Vector3()),
        (this.lower = new Vector3()),
        (this.plant = new Vector3()),
        (this.guide = new Vector3()))
    }
    reach(e, o, t, to2, a, to3) {
      let { top, middle, end, first, second, upper, lower, plant } = this
      ;(e.at(top.pivot, top.position),
        top.aim(e, middle.pivot, upper, a),
        middle.aim(e, end.pivot, lower, a),
        Ko.subVectors(middle.pivot, top.pivot).applyQuaternion(top.rotation).normalize(),
        Fn.subVectors(end.pivot, middle.pivot).applyQuaternion(middle.rotation).normalize(),
        Vo.copy(top.position).addScaledVector(Ko, first).addScaledVector(Fn, second),
        Vo.lerp(plant, to2),
        (Vo.y = Math.max(Vo.y, t)),
        et.subVectors(Vo, top.position))
      let fraction = clamp(et.length(), Math.abs(first - second) + 0.001, first + second)
      et.normalize()
      let y = (first * first - second * second + fraction * fraction) / (2 * fraction),
        root = Math.sqrt(Math.max(0, first * first - y * y))
      ;(At.copy(Ko).lerp(this.guide, to3),
        At.addScaledVector(et, -At.dot(et)),
        At.lengthSq() < 1e-8 &&
          (Co.set(Math.sign(top.pivot.z), 0, 1).applyQuaternion(e.orientation),
          At.copy(Co).addScaledVector(et, -Co.dot(et))),
        At.normalize())
      let u = o - top.position.y - y * et.y
      if (root * At.y < u) {
        Ao.copy(jn).addScaledVector(et, -et.y)
        let fraction2 = clamp(u / Math.max(root * Ao.length(), 1e-5), -1, 1)
        ;(Ao.normalize(), Cn.crossVectors(et, Ao))
        let b = Cn.dot(to3 > 0.5 ? this.guide : At) < 0 ? -1 : 1
        At.copy(Ao)
          .multiplyScalar(fraction2)
          .addScaledVector(Cn, b * Math.sqrt(1 - fraction2 * fraction2))
      }
      ;(upper.copy(et).multiplyScalar(y).addScaledVector(At, root),
        lower.copy(et).multiplyScalar(fraction).sub(upper),
        top.redirect(Ko, upper),
        middle.position.addVectors(top.position, upper),
        middle.redirect(Fn, lower),
        end.position.addVectors(middle.position, lower))
    }
  }
function Ua(n) {
  let leg = new tn(
      new rt(n ? [43, 5] : [6], -0.004, 0.984, n ? -0.102 : 0.095),
      new rt(n ? [44] : [7], -0.011, 0.55, n ? -0.137 : 0.123),
      new rt(n ? [63, 64] : [57, 58], -0.046, 0.123, n ? -0.172 : 0.165),
    ),
    arm = new tn(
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
    leg,
    arm,
    side: n ? 'left' : 'right',
    sign: n ? 1 : -1,
    toe: new Vector3(0.088, 0.018, n ? -0.179 : 0.172),
    tip: new Vector3(),
  }
}
function La() {
  let waist = new rt([48, 1, 59], -0.018, 1.222, -0.004),
    pelvis = new rt([47], -0.004, 1.033, -0.004),
    chest = new rt([10, 46, 8, 45], -0.022, 1.258, -0.004),
    neck = new rt([2, 3, 4], -0.046, 1.488, -0.004),
    vector3 = new Vector3(-0.032, 1.341, -0.004),
    vector32 = new Vector3(-0.025, 1.579, -0.004),
    limbs = [Ua(!0), Ua(!1)],
    i = [
      [waist, null, 'waist'],
      [pelvis, waist, 'pelvis'],
      [chest, waist, 'chest'],
      [neck, chest, 'neck'],
    ]
  for (let { leg, arm, side } of limbs)
    i.push(
      [leg.top, pelvis, side + 'Thigh'],
      [leg.middle, leg.top, side + 'Shin'],
      [leg.end, leg.middle, side + 'Foot'],
      [arm.top, chest, side + 'Arm'],
      [arm.middle, arm.top, side + 'Forearm'],
      [arm.end, arm.middle, side + 'Hand'],
    )
  let p
  function l(d, g, m, c) {
    ;(quaternion3.setFromAxisAngle(jn, -d.yaw), waist.position.copy(g).sub(d).applyQuaternion(quaternion3))
    for (let [f, y, v] of i) f.read(y, m[v], c)
  }
  function h(d, g, to2) {
    ;((p ??= new Float32Array(g.stride)), p.set(d))
    for (let [f] of i) f.write(p, g, to2)
    let c = g.count * 8
    for (let f of g.keys)
      (f === 'tip' || f === 'base'
        ? limbs[1].arm.end.follow(p, c)
        : (f === 'hips'
            ? tt.copy(pelvis.position)
            : f === 'chest'
              ? chest.at(vector3, tt)
              : f === 'head'
                ? neck.at(vector32, tt)
                : f === 'leftFoot' || f === 'rightFoot'
                  ? tt.copy(limbs[f === 'leftFoot' ? 0 : 1].leg.end.position)
                  : tt.fromArray(d, c),
          Co.fromArray(d, c).lerp(tt, to2).toArray(p, c)),
        (c += 3))
    return p
  }
  return {
    waist,
    pelvis,
    chest,
    neck,
    limbs,
    read: l,
    write: h,
  }
}
var xo = new Vector3(0, 1, 0),
  Ra = Math.PI * 0.5
function on(n, to2, fraction) {
  return lerp(Math.min(n, to2), to2, fraction)
}
function Ba() {
  let n = La(),
    { waist, pelvis, chest, neck } = n,
    vector3 = new Vector3(),
    quaternion4 = new Quaternion(),
    i = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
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
    ;(quaternion4.copy(h.ragdoll.parts.waist.quaternion).normalize(),
      g === void 0 &&
        (vector3.copy(xo).applyQuaternion(quaternion4),
        (g = Math.hypot(vector3.x, vector3.z) > 0.14 ? Math.atan2(vector3.x, vector3.z) : u.yaw),
        (m = angleDelta(g, u.yaw))),
      (m += angleDelta(g + m, u.yaw)))
    let fraction = smoothStep(b / 0.305),
      fraction2 = smoothStep((b - 0.225) / 0.335),
      fraction3 = smoothStep((b - 0.5) / 0.48),
      z = fraction2 * (1 - fraction3),
      P = g + m * smoothStep((b - 0.31) / 0.61),
      V = Ra - 0.645 * fraction2 - (Ra - 0.645) * fraction3,
      M = -u.y,
      fraction4 = smoothStep(b / 0.16),
      F = smoothStep(b / 0.43),
      A = smoothStep(b / 0.37),
      C = (b - c) * 11
    ;((c = b),
      i.setFromEuler(euler2.set(V, P, 0)),
      quaternion4.slerp(i, fraction),
      waist.align(quaternion4.premultiply(i.setFromAxisAngle(xo, -u.yaw))),
      (waist.position.y = lerp(waist.position.y, M + 0.273 + 0.216 * fraction2 + 0.702 * fraction3, fraction) + 0.21 * fraction * (1 - fraction)),
      pelvis.bend(waist, -0.29 * z, -h.side * 0.16 * z, 0, F),
      chest.bend(waist, 0.125 * z, h.side * 0.18 * z, 0.08 * h.side * z, A),
      neck.bend(chest, -0.49 * (1 - fraction3), 0, 0, A))
    for (let { leg, arm, sign, side, toe, tip } of n.limbs) {
      let G = sign * h.side,
        Y = smoothStep((b - 0.41 + 0.07 * G) / 0.33),
        O = on(leg.middle.position.y, M + 0.087, fraction4),
        X = on(leg.end.position.y, M + 0.125, fraction4),
        Q = on(arm.middle.position.y, M + 0.087, fraction4),
        J = on(arm.end.position.y, M + 0.14, fraction4),
        angle = 0.135 + 0.81 * z + 0.26 * z * G,
        angle2 = 0.29 + 0.86 * z - 0.12 * z * G
      ;(leg.upper.set(sign * (0.18 + 0.25 * z), -Math.cos(angle), Math.sin(angle)),
        leg.lower.set(sign * 0.12, -Math.cos(angle2), -Math.sin(angle2)),
        leg.guide.set(sign * 0.6, -0.19, 1).applyAxisAngle(xo, P - u.yaw),
        leg.plant.set(0.205 * sign, M + 0.125, 0.155 * G - 0.066).applyAxisAngle(xo, angleDelta(u.yaw, P) * 0.5),
        leg.reach(pelvis, O, X, Y, F, smoothStep(b / 0.28)),
        leg.end.aim(pelvis, toe, leg.lower.set(sign * 0.16, -0.67, 0.73), F),
        leg.top.limit(pelvis, leg.middle.pivot, O, C),
        leg.middle.limit(leg.top, leg.end.pivot, X, C),
        leg.end.limit(leg.middle, toe, M + 0.074 - 0.25 * (1 - fraction4), C))
      let K = smoothStep((b - 0.08) / 0.27) * (1 - smoothStep((b - 0.505 + 0.037 * G) / 0.26))
      ;(arm.upper.set(sign * (0.57 - 0.27 * fraction3), -0.56 - 0.35 * fraction3, 0.14 - 0.28 * fraction3),
        arm.lower.set(sign * (0.11 - 0.36 * K), -0.14 - 0.59 * fraction3, 0.95 - 0.36 * fraction3),
        arm.guide.set(sign * 0.85, -0.18, -0.45).applyAxisAngle(xo, P - u.yaw),
        arm.plant.set(0.292 * sign, M + 0.154, 0.295 + 0.05 * G).applyAxisAngle(xo, g - u.yaw),
        arm.reach(chest, Q, J, K, A, smoothStep(b / 0.21)),
        arm.end.bend(arm.middle, -0.31 * K, 0.16 * sign, 0, A))
      let oe = C * 1.32
      ;(arm.top.limit(chest, arm.middle.pivot, Q, oe),
        arm.middle.limit(arm.top, arm.end.pivot, J, oe),
        arm.end.limit(arm.middle, tip.fromArray(w.hands[side].tip), M + 0.102 - 0.6 * (1 - fraction4), C))
    }
  }
  function v(u, w, b) {
    if (!h?.ragdoll || u !== l) return
    let { parts } = h.ragdoll,
      T = h.phase === 'hold',
      S = h.fatal ? 0 : (h.getUp ?? 0),
      z = T ? h.grip : 1 - smoothStep((S - 0.705) / 0.295)
    if (z !== 0)
      return (
        (S <= 0 || S < c) && (c = 0),
        n.read(u, T && d ? d : parts.waist.position, parts, !c),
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
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    quaternion4 = new Quaternion(),
    g = Math.sign(o.rest.x),
    m = [o, t, r].map((link, index) => {
      let part = n.parts[index + 1]
      return {
        link,
        next: part,
        bind: new Vector3().subVectors(part.rest, link.rest).normalize(),
      }
    })
  return (c) => {
    let f = o.position.y - a.position.y,
      to2 = c * smoothStep((f - 0.62) / 0.48) * (1 - smoothStep((s.position.y - 0.06) / 0.32))
    if (to2 <= 0) return
    let angle =
      0.15 + 1.04 * smoothStep((1.43 - f) / 0.66) + clamp((o.position.z - a.position.z) * 0.2, -0.25, 0.16)
    ;(vector3
      .set(-0.055 * g, Math.cos(angle), -Math.sin(angle))
      .normalize()
      .multiplyScalar(i)
      .add(a.position),
      vector32.subVectors(o.position, a.position))
    let w = vector32.length()
    if (w + i > p) {
      vector32.divideScalar(w)
      let b = (i ** 2 + w ** 2 - p ** 2) / (2 * w)
      vector3.sub(a.position)
      let x = vector3.dot(vector32)
      ;(x < b &&
        (vector3.addScaledVector(vector32, -x).setLength(Math.sqrt(Math.max(0, i ** 2 - b ** 2))),
        vector3.addScaledVector(vector32, Math.min(i, b))),
        vector3.add(a.position))
    }
    ;(r.position.lerp(vector3, to2), e(n, to2))
    for (let { link, next, bind } of m)
      (vector32.subVectors(next.position, link.position).normalize(),
        quaternion4.setFromUnitVectors(bind, vector32).multiply(link.base),
        link.orientation.slerp(quaternion4, to2))
  }
}
function Ga(n, e, o) {
  let t = e.filter((i) => !i.front).map((i) => oc(i, o)),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    quaternion4 = new Quaternion()
  function s(from, to2, l, h, d, g) {
    for (let index = 0; index < 6; index++) {
      let c = n[index],
        f = Math.min(index / 3, 1),
        y = index < 4 ? f : index === 4 ? 1.14 : 1.34
      ;((c.position.y += lerp(from, to2, f)), (c.position.z += y * d), (c.position.x += y * g))
      let v = l * (index < 4 ? f : 0.46)
      ;(quaternion4.setFromEuler(euler2.set((from - to2) * 0.45, h * f, v)), c.orientation.premultiply(quaternion4))
    }
    for (let m of e) {
      let [c, f] = m.parts,
        y = m.front ? to2 + l * c.rest.x : from,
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
    let { attack, hunt, grab } = i,
      g = attack ?? hunt?.last,
      m = 1 - (grab?.grip ?? 0)
    if (
      g?.hunting &&
      !g.retaliation &&
      !i.boss.recovery?.interrupted &&
      m > 0 &&
      (attack || hunt.sinceStrike < 0.45)
    ) {
      let c = attack ? attack.elapsed - attack.wind : hunt.sinceStrike + g.active,
        side = g.side
      if (g.kind === 'pounce') {
        let y = Ht(c + g.airTime, -g.lockAt, -0.13, 0.056),
          v = Ht(c + g.airTime, -0.12, 0.047, 0.21),
          u = Ht(c, -0.036, 0.086, 0.26),
          w = Ht(c, 0.078, 0.216, 0.45)
        s(
          -0.153 * y - 0.137 * w,
          -0.11 * y + 0.1 * v - 0.185 * u,
          -side * 0.09 * u,
          0,
          0.128 * v - 0.098 * u,
          side * 0.067 * u,
        )
      } else if (g.kind === 'swipe') {
        let y = Ht(c, -g.wind, -0.2, 0.06),
          v = Ht(c, -0.11, 0.17, 0.427) * (g.damaged ? 1 - 0.45 * smoothStep(c / 0.16) : 1)
        s(
          -0.077 * y,
          -0.122 * y - 0.087 * v,
          side * (0.193 * y - 0.146 * v),
          side * (0.205 * y - 0.299 * v),
          -0.096 * y + 0.13 * v,
          -side * (0.149 * y + 0.07 * v),
        )
      } else if (g.kind === 'rush' || g.kind === 'bite') {
        let y = g.kind === 'rush',
          v = m * Ht(c, -g.wind, y ? -0.083 : -0.21, y ? 0.32 : -0.04),
          u = m * Ht(c, -0.15, 0.013, 0.23)
        s(
          -0.115 * v,
          -0.143 * v,
          -side * (y ? 0.173 : 0.064) * v,
          -side * 0.1 * v,
          -0.145 * v + 0.114 * u,
          side * 0.075 * v,
        )
      }
    }
    for (let c of t) c(m * (1 - p))
  }
}
var set2 = new Set(['paws', 'hunt']),
  set3 = new Set(['mane', 'orb', 'gate', 'eclipse']),
  nn = (n) => !!n.hunting || set2.has(n.family),
  Ea = (n) => !n.hunting && (n.family === 'tail' || set3.has(n.family)),
  In = (n) => n.family === 'paws' || n.key === 'hunt-swipe' || n.key === 'hunt-bite',
  Oa = (n) => set3.has(n.family) || n.key === 'fault-line'
var sn = new Vector3(0, 1, 0)
function Wn(n, e, o) {
  let vector3 = new Vector3(),
    vector32 = new Vector3(),
    quaternion4 = new Quaternion(),
    s = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    p,
    l,
    h,
    d
  function g() {
    p = null
  }
  function m(f, y, v, u) {
    vector3.set(1, 0, 0).applyQuaternion(f.orientation)
    let fraction = clamp(angleDelta(Math.atan2(vector3.x, vector3.z), y) * v, -u, u)
    return (f.orientation.premultiply(quaternion4.setFromAxisAngle(sn, fraction)), fraction)
  }
  function c(f, y, v, u = null) {
    let { boss, player, attack } = y
    vector3.set(1, 0, 0).applyQuaternion(o.orientation)
    let angle = Math.atan2(vector3.x, vector3.z),
      S = -Math.asin(clamp(vector3.y, -1, 1))
    ;(p !== boss && ((p = boss), (l = boss.yaw), (h = clamp(angle, -0.92, 0.92)), (d = clamp(S, -0.35, 0.48))),
      (h -= angleDelta(l, boss.yaw)),
      (l = boss.yaw))
    let z = player.x - boss.x,
      P = player.z - boss.z,
      V = z * Math.cos(boss.yaw) - P * Math.sin(boss.yaw),
      M = z * Math.sin(boss.yaw) + P * Math.cos(boss.yaw),
      k = V - o.position.x,
      F = M - o.position.z,
      C =
        M < 0 && Math.abs(V) < -0.32 * M
          ? Math.sign(boss.gait.turning || h || V || 1) * 1.21
          : Math.atan2(k, Math.max(0.14, F)),
      j = u === null ? 1.23 - 0.27 * v : 0.91,
      fraction = clamp(C, -j, j),
      I = boss.y + o.position.y + 0.17 - player.y - 1.23,
      magnitude = Math.hypot(k, F),
      angle2 = Math.atan2(I, u === null ? Math.max(0.72, magnitude - 0.26) : magnitude + 0.55),
      R = 1 - Math.exp(-f * 23)
    ;((h += clamp((fraction - h) * R, -9.7 * f, 9.7 * f)),
      (d += clamp((clamp(angle2, -0.96, 0.7) - d) * R, -5.4 * f, 5.4 * f)))
    let G = attack ? attack.elapsed - attack.wind : 1,
      X =
        (1 -
          (attack && ((nn(attack) && attack.key !== 'burrow') || attack.key === 'sun-dog')
            ? smoothStep((G + 0.215) / 0.152) * (1 - smoothStep((G - 0.097) / 0.26))
            : 0) *
            (attack?.kind === 'bite' ? 0.97 : 0.58)) *
        (1 - (y.grab?.grip ?? 0)),
      Q = u ?? X * (attack?.flight ? 0.71 : 0.94),
      J = u === null ? m(n, 0.22 * h, Q * 0.68, 0.192) : 0,
      Z = m(e, 0.55 * h, Q * 0.88, 0.43)
    ;(vector32.copy(e.position),
      e.position
        .sub(n.position)
        .applyAxisAngle(sn, J * 0.76)
        .add(n.position),
      o.position
        .sub(vector32)
        .applyAxisAngle(sn, Z * (u === null ? 0.67 : 0.17))
        .add(e.position))
    let B = clamp(angleDelta(angle, h), -1.63, 1.63) * Q,
      K = clamp(d - S, -1.11, 0.67) * Q * 0.94
    ;(vector3.set(1, 0, 0).applyAxisAngle(sn, h * 0.55),
      e.orientation.premultiply(quaternion4.setFromAxisAngle(vector3, 0.31 * d * Q)),
      s.setFromEuler(euler2.set(S, angle, 0)).invert(),
      quaternion4.setFromEuler(euler2.set(S + K, angle + B, 0)).multiply(s),
      o.orientation.premultiply(quaternion4))
  }
  return {
    reset: g,
    update: c,
  }
}
var set4 = new Set(['break', 'stagger', 'countered', 'defeat', 'tumble', 'roar', 'lock12', 'lock04']),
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
  let boss = n?.boss
  return (
    n?.phase === 'fight' &&
    (n.hunt || n.integrated) &&
    !an(n) &&
    !boss.recovery?.interrupted &&
    !set4.has(boss.motion)
  )
}
function qn(n) {
  let { boss, attack, predator, player } = n,
    fraction = smoothStep((boss.speed - 1.7) / 6.4),
    s = 1 - smoothStep((distanceBetween(boss, player) - 3.5) / 5.7),
    i = attack
      ? smoothStep(attack.elapsed / (attack.retaliation ? 0.095 : 0.18)) *
        (1 - smoothStep((attack.elapsed - attack.wind - 0.04) / 0.27))
      : 0
  return Math.max(0.18 + 0.2 * s + 0.32 * fraction + 0.1 * predator.effort, i, n.grab?.grip ?? 0)
}
function Xa(n, e, o, t) {
  let attack = e.attack,
    a = Ya[attack?.kind],
    s = 0.077 + o * (0.21 + 0.045 * t),
    i = Math.max(n.rotation.x, s)
  if (!a) {
    n.rotation.x = i
    return
  }
  let { elapsed, wind } = attack,
    h = wind - elapsed,
    d = attack.kind === 'bite',
    g = attack.retaliation ? 0.077 : 0.093,
    fraction = d ? smoothStep((g - h) / (g - 0.005)) : smoothStep((0.055 - h) / 0.16),
    fraction2 = smoothStep(elapsed / (wind * (attack.retaliation ? 0.29 : 0.48))),
    to2 = d ? 0 : 0.09,
    to3 = 0.077 + lerp((a + (attack.retaliation ? 0.12 : 0)) * fraction2, to2, fraction),
    fraction3 = smoothStep(elapsed / (attack.retaliation ? 0.08 : 0.13)) * (1 - smoothStep((-h - 0.12) / 0.19))
  n.rotation.x = lerp(i, to3, fraction3)
}
function ac(geometry, e) {
  let bufferGeometry = new BufferGeometry(),
    t = geometry.attributes.position.clone()
  ;(bufferGeometry.setIndex(geometry.index), bufferGeometry.setAttribute('position', t), bufferGeometry.computeVertexNormals())
  let r = bufferGeometry.attributes.normal.clone()
  for (let index = 0; index < t.count; index++)
    t.setXYZ(index, t.getX(index) + e.getX(index), t.getY(index) + e.getY(index), t.getZ(index) + e.getZ(index))
  bufferGeometry.computeVertexNormals()
  let normal = bufferGeometry.attributes.normal
  for (let index2 = 0; index2 < normal.array.length; index2++) normal.array[index2] -= r.array[index2]
  return normal
}
function Un(n, e) {
  return n.getX(e) < 0.0725 && n.getY(e) > 0.673 && n.getY(e) < 0.856
}
function rc(n, e) {
  let o = n.skeleton.bones.indexOf(e),
    { geometry } = n,
    { position: position2, skinIndex, uv: s } = geometry.attributes,
    bufferAttribute = new BufferAttribute(new Float32Array(position2.count * 3), 3)
  bufferAttribute.name = 'Snarl'
  for (let index = 0; index < position2.count; index++) {
    if (skinIndex.getX(index) !== o || Un(s, index)) continue
    let l = position2.getX(index),
      h = position2.getY(index),
      d = position2.getZ(index),
      g = smoothStep((l - 86) / 8) * (1 - smoothStep((Math.abs(h) - 8) / 6)),
      c =
        smoothStep((d - 84) / 4) *
        (1 - smoothStep((d - 92) / 8)) *
        g *
        (0.3 + 0.7 * smoothStep(Math.abs(h) / 5))
    bufferAttribute.setXYZ(index, -1.12 * c, h * 0.073 * c, 2.35 * c)
  }
  return (
    (geometry.morphTargetsRelative = !0),
    (geometry.morphAttributes.position = [bufferAttribute]),
    (geometry.morphAttributes.normal = [ac(geometry, bufferAttribute)]),
    n.updateMorphTargets(),
    n.morphTargetInfluences
  )
}
function Na(n, e) {
  let [, , , o, t, r, a] = n,
    s = rc(e, r.joint),
    i = r.base.clone().invert(),
    p = i.clone().multiply(a.base),
    l = new Vector3(1, 0, 0).applyQuaternion(i),
    h = a.control.rotation.x,
    d = Wn(o, t, r),
    g = Wn(o, t, r),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    quaternion4 = new Quaternion(),
    f,
    y,
    from = 0,
    from2 = 0
  function w(P) {
    s[0] = from * (1 - P)
  }
  function b() {
    ;(d.reset(), (f = null), (from = from2 = 0), w(1))
  }
  function x() {
    ;(b(), g.reset())
  }
  function T(P, V) {
    let { side, kind, damaged, wind } = P
    if (V >= 0.38) return
    let C = smoothStep((V + wind) / 0.13) * (1 - smoothStep((V + 0.18) / 0.145)),
      j = smoothStep((V + 0.14) / 0.115) * (1 - smoothStep((V - 0.025) / 0.13)),
      W = smoothStep((V + 0.053) / 0.148) * (1 - smoothStep((V - 0.164) / 0.216)),
      I = kind === 'bite'
    I && damaged && f !== P && ((f = P), (y = V))
    let _ = f === P ? smoothStep((V - y - 0.014) / 0.103) * (1 - smoothStep((V - 0.15) / 0.23)) : 0,
      L = side * (I ? 0.185 * C - 0.26 * _ : -0.14 * C + 0.12 * W),
      R = side * (I ? 0.112 * C - 0.24 * _ : -0.046 * C + 0.215 * W),
      G = I ? -0.049 * C + 0.067 * j - 0.127 * _ : -0.061 * W
    ;(quaternion4.setFromEuler(euler2.set(0.48 * G, 0.51 * R, 0.5 * L)),
      t.position.sub(o.position).applyQuaternion(quaternion4).add(o.position),
      t.orientation.premultiply(quaternion4),
      r.position.sub(o.position).applyQuaternion(quaternion4).add(o.position),
      quaternion4.setFromEuler(euler2.set(G, R, L)),
      r.orientation.premultiply(quaternion4),
      I &&
        ((r.position.z += 0.075 * j - 0.095 * _),
        (r.position.x -= side * 0.085 * _),
        (t.position.z += 0.038 * j - 0.047 * _)))
  }
  function S(P, V) {
    if (V.phase !== 'fight' || !an(V) || V.grab) return
    let { age, duration } = V.boss.reaction,
      F = smoothStep((age - 0.27) / 0.21) * smoothStep((duration - age - 0.08) / 0.29)
    F > 0 ? g.update(P, V, 0, F * 0.78) : g.reset()
  }
  function z(P, V, M) {
    if (!rn(V)) {
      b()
      return
    }
    g.reset()
    let { attack } = V,
      to2 = qn(V)
    if (
      ((from = lerp(from, to2, 1 - Math.exp(-P * (to2 > from ? 21 : 9)))),
      w(0),
      attack && !Ya[attack.kind] && !attack.running && !attack.coursing)
    ) {
      ;((from2 = 0), d.update(P, V, M))
      return
    }
    let fraction = clamp(a.control.rotation.x - h, 0, attack?.retaliation ? 0.81 : 0.7)
    ;(quaternion4.setFromAxisAngle(l, fraction).multiply(p),
      a.orientation.copy(quaternion4),
      (from2 = lerp(from2, M * (0.6 + 0.4 * to2), 1 - Math.exp(-P * 17))),
      from2 > 0.001 &&
        ((o.position.y -= 0.047 * from2),
        (o.position.z += 0.03 * from2),
        o.orientation.premultiply(quaternion4.setFromEuler(euler2.set(0.03 * from2, 0, 0))),
        (t.position.y -= 0.118 * from2),
        (t.position.z += 0.08 * from2),
        t.orientation.premultiply(quaternion4.setFromEuler(euler2.set(0.059 * from2, 0, 0))),
        (r.position.y -= 0.205 * from2),
        (r.position.z += 0.119 * from2)),
      d.update(P, V, M))
    let C = attack ?? V.hunt?.last
    C?.retaliation && T(C, attack ? attack.elapsed - attack.wind : C.active + V.hunt.sinceStrike)
  }
  return {
    reset: x,
    update: z,
    relax: w,
    reacquire: S,
  }
}
function Qa(n, e, o) {
  let { position: position2, skinIndex, uv: a } = n.geometry.attributes,
    s = n.skeleton.bones.indexOf(e),
    i = [null, null]
  for (let index = 0; index < position2.count; index++) {
    if (skinIndex.getX(index) !== s || !Un(a, index)) continue
    let l = position2.getY(index) < 0 ? 0 : 1
    i[l]
      ? o * (position2.getZ(index) - i[l].z) > 0 && i[l].fromBufferAttribute(position2, index)
      : (i[l] = new Vector3().fromBufferAttribute(position2, index))
  }
  if (!i[0] || !i[1]) throw new Error('Missing canine pair for ' + e.name)
  return i[0].lerp(i[1], 0.5).applyMatrix4(n.bindMatrix).applyMatrix4(n.skeleton.boneInverses[s])
}
function Za({ age, release, shake: shake2, side, local }, a) {
  let s = age - release,
    i = local.y - 1.29
  return (
    (a.heave = smoothStep((s + 0.19) / 0.17) * (1 - smoothStep((s - 0.036) / 0.23))),
    (a.opening = smoothStep((s + 0.009) / 0.055) * (1 - smoothStep((s - 0.102) / 0.17))),
    (a.yaw = clamp(Math.atan2(local.x, local.z - 0.92) * 1.24, -0.95, 0.95)),
    (a.pitch = 0.046 - 0.4 * i - 0.111 * a.heave),
    (a.roll = -0.245 * shake2 - 0.104 * side * a.heave),
    a
  )
}
function Ha(n, e) {
  let [, , o, t, r] = n,
    vector3 = new Vector3(0, 0.374, -0.074),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    p = {},
    quaternion4 = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    d = new Quaternion(),
    g = !1
  function m() {
    ;(g && e.quaternion.copy(d), (g = !1))
  }
  function c(y) {
    let { grip, local, shake: shake2 } = y,
      { pitch, yaw, roll, opening } = Za(y, p)
    ;(d.copy(e.quaternion),
      (g = !0),
      (e.rotation.x += (0.39 + 0.32 * opening - e.rotation.x) * grip),
      e.updateMatrix(),
      quaternion4.setFromEuler(euler2.set(pitch, yaw, roll)).multiply(r.base),
      r.facing.slerp(quaternion4, grip),
      vector33.copy(vector3).applyMatrix4(e.matrix).multiply(r.scale).applyQuaternion(r.facing),
      r.target.lerp(vector33.negate().add(local), grip),
      vector33.lerpVectors(o.target, r.target, 0.54),
      (vector33.x -= 0.06 * shake2),
      (vector33.y += 0.09),
      t.target.lerp(vector33, grip),
      quaternion4.setFromEuler(euler2.set(0.47 * pitch, 0.69 * yaw, 0.51 * roll)).multiply(t.base),
      t.facing.slerp(quaternion4, grip),
      t.apply(),
      r.apply())
  }
  function f() {
    vector32.copy(vector3).applyMatrix4(e.matrixWorld)
  }
  return {
    restore: m,
    pose: c,
    track: f,
    grip: vector32,
  }
}
function $a(n, e, o, t) {
  let [r, a, s, i, p, l, h] = n,
    d = Qa(o, l.joint, -1),
    g = Qa(o, h.joint, 1),
    m = l.base.clone().invert(),
    c = h.rest.clone().sub(l.rest).applyQuaternion(m),
    f = m.clone().multiply(h.base),
    y = new Vector3(1, 0, 0).applyQuaternion(m),
    quaternion4 = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    S = new Vector3(),
    z = new Vector3(),
    P = new Vector3(),
    V = {}
  function M() {
    ;(P.copy(d).applyMatrix4(l.joint.matrixWorld), P.lerp(vector32.copy(g).applyMatrix4(h.joint.matrixWorld), 0.5))
  }
  function k(C, j, W, I, _) {
    ;(quaternion4.setFromEuler(euler2.set(W, I, _)).multiply(C.base), C.orientation.slerp(quaternion4, j))
  }
  function F(C, to2) {
    let { front, parts } = C,
      _ = front ? i : r,
      [L, R, G] = parts
    ;(quaternion4.copy(_.base).invert().premultiply(_.orientation),
      vector32.subVectors(L.rest, _.rest).applyQuaternion(quaternion4).add(_.position),
      front && (vector32.y -= 0.047))
    let Y = L.rest.distanceTo(R.rest) + R.rest.distanceTo(G.rest),
      O = vector32.distanceTo(G.position),
      X = 0.147,
      Q = Y - X
    if (O > Q) {
      let J = Y - X * Math.exp((Q - O) / X)
      vector32.lerp(G.position, 1 - J / O)
    }
    ;(L.position.lerp(vector32, to2), t(C, to2))
    for (let index = 0; index < 2; index++) {
      let part = parts[index],
        part2 = parts[index + 1]
      ;(vector3.subVectors(part2.rest, part.rest).normalize(),
        vector33.subVectors(part2.position, part.position).normalize(),
        quaternion4.setFromUnitVectors(vector3, vector33).multiply(part.base),
        part.orientation.slerp(quaternion4, to2))
    }
    C.plant()
  }
  function A(C) {
    let { age, local, grip, shake: shake2 } = C,
      { heave, opening, pitch, yaw, roll } = Za(C, V),
      to2 = grip * smoothStep(age / 0.163),
      Q = local.y - 1.29,
      J = 0.757 + 0.024 * Math.sin(26 * age) - 0.035 * Math.abs(shake2)
    ;(quaternion4.setFromAxisAngle(y, J + 0.365 * opening).multiply(f),
      h.orientation.slerp(quaternion4, grip),
      k(l, grip, pitch, yaw, roll),
      vector32.copy(g).multiply(h.scale).applyQuaternion(h.orientation).add(c),
      vector32.lerp(vector3.copy(d).multiply(l.scale), 0.5).applyQuaternion(l.orientation),
      z.subVectors(local, vector32),
      l.position.lerp(z, grip),
      S.set(0.17 * shake2, 1.405 + 0.291 * Q + 0.083 * heave, 0.79 + 0.074 * heave),
      vector33.subVectors(z, S))
    let Z = vector33.length()
    ;(S.addScaledVector(vector33, (Z - clamp(Z, 1.025, 1.204)) / Math.max(0.001, Z)),
      vector34.set(-0.084 * shake2, 1.578 + 0.114 * Q + 0.057 * heave, -0.89 + 0.063 * heave),
      r.position.lerp(vector34, to2),
      k(r, to2, -0.017 * Q, -0.082 * shake2, 0.065 * shake2),
      vector32.lerpVectors(vector34, S, 0.258),
      (vector32.y -= 0.074),
      a.position.lerp(vector32, to2),
      k(a, to2, -0.045 * Q, 0.069 * yaw, 0.038 * shake2),
      vector32.lerpVectors(vector34, S, 0.596),
      (vector32.y -= 0.099),
      s.position.lerp(vector32, to2),
      k(s, to2, -0.087 * Q, 0.198 * yaw, 0.017 * shake2),
      i.position.lerp(S, to2),
      k(i, to2, -0.16 * Q - 0.075 * heave, 0.37 * yaw, -0.127 * shake2),
      vector32.lerpVectors(S, z, 0.58),
      (vector32.x -= 0.067 * shake2),
      (vector32.y += 0.098 + 0.055 * (1 - smoothStep((Z - 1) / 0.19))),
      p.position.lerp(vector32, grip),
      k(p, grip, 0.47 * pitch, 0.69 * yaw, 0.51 * roll))
    for (let B of e) F(B, to2)
  }
  return {
    grip: P,
    track: M,
    pose: A,
  }
}
var ic = new Vector3(0, 0, 1),
  cc = new Vector3(1, 0, 0),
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
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    quaternion4 = new Quaternion(),
    d = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ')
  function m(f, y, v, to2, w, b) {
    let [x, T, S, z, P] = f.parts,
      fraction = smoothStep(Math.max(b, to2, w * 0.5) / 0.62),
      M = S.rest.distanceTo(z.rest),
      k = P.rest.distanceTo(z.rest)
    ;(vector33.copy(P.position),
      P.position.lerp(vector3.set(y * 0.475, 0.021, -0.89 - v * 0.1), to2),
      (P.position.y += w * 0.088),
      vector33.subVectors(P.position, vector33),
      vector32.set(-y * 0.05, 0.75 + 0.17 * w, -0.66 + 0.24 * w).normalize(),
      vector3.copy(P.position).addScaledVector(vector32, k),
      z.position.add(vector33).lerp(vector3, fraction),
      vector32.set(-y * 0.065, 1, -0.085 - 0.22 * w - 0.225 * to2).normalize(),
      vector3.copy(z.position).addScaledVector(vector32, M),
      S.position.add(vector33).lerp(vector3, fraction),
      vector3.copy(T.position),
      T.position.set(y * 0.09, 0, 0.75).add(x.position),
      o(f, 1),
      T.position.lerp(vector3, 1 - fraction))
  }
  function c(f, y, v, u, w, to2, x) {
    let { broken, front, age } = y,
      { parts, plant } = f,
      front2 = f.front,
      k = Math.sign(parts[0].rest.x),
      F = k !== v,
      A = broken ? v : -v,
      C = k === (front2 ? A : -A),
      j = front2 ? 0.04 : 0.105,
      W = front2 ? 0.18 : broken ? 0.26 : 0.2,
      fraction = clamp((age - j) / (W - j)),
      _ = front2 ? (F ? 0.22 : 0.56) : F ? 0.2 : 0.4,
      L = front2 && x?.kind === 'swipe',
      R = L && k === -x.side,
      G = (w - _) / 0.38,
      Y = R && !F ? ra(x, x.elapsed) : 0,
      fraction2 = clamp(Math.max(G, Y)),
      fraction3 = smoothStep((age - W) / (broken ? 0.11 : 0.05)),
      J = (C ? smoothStep(fraction) : front2 && broken ? fraction3 : 0) * (1 - smoothStep(fraction2)),
      Z = C ? Math.sin(Math.PI * fraction) ** 2 : 0,
      B = C ? 1 : front2 && broken ? 0.76 : 0,
      K = L && !F ? 0 : Math.sin(Math.PI * fraction2) ** 2 * B,
      oe = (Z + K) * u,
      to3 = J * (broken ? 1 : u * 0.74),
      D = Math.max(to2, to3)
    if (D <= 0) return
    let N = front2 ? a : r
    if (
      (d.copy(N.base).invert().premultiply(N.orientation),
      vector3.subVectors(parts[0].rest, N.rest).applyQuaternion(d).add(N.position),
      front2 && (vector3.y -= 0.1),
      parts[0].position.lerp(vector3, D),
      front2)
    ) {
      let H = k * (0.57 + (F ? 0.12 : 0.04) + fraction3 * 0.09),
        ee = (broken && !F ? 1.81 : 1.4) - 0.16 * front + fraction3 * 0.13
      ;(parts[1].position.lerp(vector3.set(H, F ? 0.24 : 0.66, ee - 0.86), to2),
        parts[2].position.lerp(vector3.set(H, F && broken ? 0.23 : 0.28, ee), to3),
        parts[3].position.lerp(vector3.set(H + k * 0.01, 0.16, ee + 0.19), to3))
      let ce = 4 * to2 * (1 - to2)
      ;((parts[2].position.y += oe * 0.21 + ce * 0.11),
        (parts[3].position.y += oe * 0.18),
        o(f, D),
        F && (parts[1].position.y = Math.max(0.29, parts[1].position.y)))
    } else m(f, k, front, to3, oe, to2)
    for (let index = 0; index < parts.length - 1; index++) {
      let part = parts[index],
        part2 = parts[index + 1]
      ;(vector32.subVectors(part2.rest, part.rest).normalize(),
        vector33.subVectors(part2.position, part.position).normalize(),
        quaternion4.setFromUnitVectors(vector32, vector33).multiply(part.base),
        part.orientation.slerp(quaternion4, 1 - (1 - D) ** 2))
    }
    let se = parts.at(-1)
    se.orientation.slerp(se.base, D).premultiply(quaternion4.setFromAxisAngle(cc, 0.33 * oe))
    let $ = C ? smoothStep((age - W + 0.065) / 0.065) : 1
    plant(front2 ? 0 : $ * (1 - K) * smoothStep(to2 / 0.77))
  }
  return function (y, v) {
    if (!y || y.age <= 0 || y.age >= y.duration) return
    let { side, front, power, serial, age, duration, broken } = y,
      P = Math.abs(side) < 0.18 ? (serial % 2 ? 1 : -1) : Math.sign(side),
      V = 0.44 + 0.56 * clamp((power - 0.38) / 0.62),
      M = broken ? 1 : (y.support ?? 1),
      k = broken ? 0.84 + 0.11 * V : (0.27 + 0.3 * M) * V,
      F = broken ? 0.29 : 0.18,
      A = Math.min(duration * 0.54, broken ? 0.57 : 0.28),
      C = 1 - clamp((duration - age) / A),
      j = v ? smoothStep(v.elapsed / Math.min(0.14, v.wind * 0.33)) : 0,
      W = Lt(C, 0.24, 0.63, 1) * V * (1 - j),
      I = Lt(C, 0.02, 0.39, 0.91) * V * (1 - j),
      _ = smoothStep((age - F + 0.07) / 0.14) * (1 - smoothStep(C / 0.64)),
      L = Math.sin(19 * age + serial) * 0.012 * _,
      R = broken ? Lt(C, 0, 0.18, 0.44) * (1 - j) : 0,
      G = P * (0.6 + Math.abs(side) * 0.4 + 0.28 * Math.max(0, -front)),
      Y = broken ? P * V * (0.08 * Lt(age, 0.05, 0.16, 0.31) + 0.091 * Lt(C, 0.17, 0.37, 0.65)) : 0,
      O,
      X
    for (let [Z, position2] of lc.entries()) {
      let K = n[Z],
        oe = Z / 5,
        ne = F + (broken ? 0.08 : 0.034) * Math.max(0, 1 - Z / 3),
        fraction = clamp((age - 0.054) / (ne - 0.054)),
        N = lerp(smoothStep(fraction), fraction ** 2, 0.68),
        fraction2 = smoothStep((C - 0.06) / (0.69 - oe * 0.21)),
        fraction3 = k * N * (1 - fraction2)
      ;(K === a && (O = fraction3), K === r && (X = fraction3))
      let H = Lt(age, 0, 0.074 + 0.035 * (1 - oe), ne) * V,
        ee = Lt(age, ne, ne + 0.052, ne + 0.15) * V,
        ce = 0.23 + 0.77 * oe,
        ie = G * (0.07 + oe * 0.36),
        pe = Math.sin(5.4 * age - 1.6 * oe) * (broken ? 0.041 : 0.02) * _,
        ke = (1 - oe) ** 3,
        Le = Math.max(0, -front) * ke,
        to2 = position2.y - Le * 0.05 + ce * L + (ce + 0.66 * ke) * pe
      vector3.set(-ie, to2, position2.z - front * (0.13 + 0.08 * oe) - Le * 0.107)
      let to3 = broken ? fraction3 * (1 - 0.18 * oe ** 4) : fraction3,
        we = lerp(K.position.y, to2, fraction3)
      ;(K.position.lerp(vector3, to3),
        (K.position.y = we),
        (K.position.x += side * (0.17 * W - 0.26 * H) * ce + Y * ke),
        (K.position.y += ce * (0.104 * W + 0.074 * ee - 0.075 * H - 0.079 * R)),
        (K.position.z += (front * -0.26 * H + 0.18 * W) * ce),
        euler2.set(position2.pitch, position2.yaw * G, position2.roll * P),
        quaternion4.setFromEuler(euler2).multiply(K.base),
        K.orientation.slerp(quaternion4, to3),
        euler2.set(
          -ce * (0.18 * H + 0.19 * I - 0.105 * W),
          G * ce * (0.38 * I - 0.35 * H),
          P * ce * (0.22 * H - 0.18 * W + 0.092 * R),
        ),
        K.orientation.premultiply(quaternion4.setFromEuler(euler2)))
    }
    let Q = Lt(age, 0.025, 0.142, F + 0.14) * 0.3 + 0.15 * _ + 0.72 * Lt(C, 0, 0.47, 0.91)
    s.orientation.slerp(t, O * (1 - j))
    let fraction4 = clamp(1.1 - s.orientation.angleTo(t), 0, Q * V * (1 - j))
    if ((s.orientation.premultiply(quaternion4.setFromAxisAngle(ic, fraction4)), M > 0.001))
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
  uc = new Vector3(1, 0, 0),
  Ka = new Vector3(0, 0, 1),
  wo = (n, e, o) => smoothStep(n / e) * (1 - smoothStep((n - e) / (o - e)))
function er(n, e) {
  let [o, , , t, , r, a] = n,
    s = [...n, ...e.flatMap((_) => _.parts)],
    map = new Map(
      s.map((_) => [
        _,
        {
          point: new Vector3(),
          facing: new Quaternion(),
        },
      ]),
    ),
    quaternion4 = new Quaternion(),
    l = new Quaternion(),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    f = r.base.clone().invert().multiply(a.base),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    v,
    u,
    w,
    b,
    x,
    T
  function S(_, L, battle) {
    if (!_ || _.age >= 0.46) return
    if (v !== _) {
      v = _
      let we = battle?.events?.findLast(
        ({ actor, impact }) => impact && actor && (actor === battle.hero || isPrimaryEcho(actor)),
      )
      if (
        ((u = we?.impact),
        (x = we?.weapon === 'gunner'),
        (T = x && we.kind !== 'heavy' && u.weight < 0.58),
        we && isPrimaryEcho(we.actor))
      ) {
        let angle = yawTowards(battle.boss, we.actor) - battle.boss.yaw
        ;((w = Math.cos(angle)), (b = Math.sin(angle)))
      } else ((w = _.front), (b = _.side))
    }
    let { strength, age, serial, damage = 0 } = _,
      fraction = smoothStep((damage - 48) / 92),
      fraction2 = u?.overhead ? 1 : _.overhead ? fraction : 0,
      Z = L && L.serial === serial ? smoothStep(L.age / 0.062) : 0,
      B = L?.broken ? smoothStep((L.age - 0.08) / 0.14) : 0,
      K = u ? (0.25 + 0.9 * u.weight) * (u.armored ? 0.55 : 1) : strength,
      oe = K * (1 - lerp(0.61 * Z, 0.38 * B, fraction2)) * (matches ? 0.63 : 1),
      ne = u && !matches ? 0.015 + 0.013 * K : 0,
      D = T ? age * 2.8 : age,
      N = D + ne * (1 - clamp(D / 0.067)),
      se = (we, ve) => {
        let Se = (N - we) / (1 + 0.22 * fraction)
        return oe * (1 + ve * fraction) * (wo(Se, 0.056, 0.205) - 0.21 * wo(Se, 0.217, 0.335))
      },
      $ = se(0.038, 0.42),
      H = se(0.012, 0.64),
      ee = se(0, 0.98),
      ce = u ? u.side * (0.32 + 0.16 * u.weight) : (serial % 2 ? 1 : -1) * (0.18 + 0.12 * fraction),
      ie = 1 - 0.8 * fraction2,
      pe = (b + ce * (1 - Math.abs(b))) * ie,
      ke = u ? ce * (1 - Math.abs(b)) * ie : 0,
      Le = fraction * (0.58 + 0.42 * w) * (1 - fraction2),
      $e = 0.079 + (x ? 0.105 : 0.025) * fraction2
    function _e(we, ve, Se, Je, Oe = 0) {
      ;((we.position.x -= ve * (b * 0.22 * ie + ke * 0.126)),
        (we.position.y += ve * (Oe - $e)),
        (we.position.z -= ve * w * 0.19 * ie),
        euler2.set(-ve * Se * (0.51 + w * 0.49), -ve * Je * pe, ve * 0.14 * pe),
        we.orientation.premultiply(quaternion4.setFromEuler(euler2)))
    }
    if (
      (_e(o, $ * 0.15, 0.04, 0.04),
      _e(n[1], $ * 0.31, 0.07, 0.05),
      _e(n[2], H * 0.42, 0.07, 0.06),
      _e(t, H * 0.67, 0.12, 0.09),
      _e(n[4], H * 0.85, 0.15 - 0.17 * fraction2, 0.14, 0.11 * Le),
      _e(r, ee, 0.23 - 0.32 * fraction2, 0.27, 0.18 * Le),
      u && !battle.state?.grab && battle.state?.attack?.kind !== 'bite')
    ) {
      let we = oe * wo(N - 0.021, 0.076, 0.231) * (0.09 + 0.21 * fraction),
        ve = Math.max(0, 1.04 - a.orientation.angleTo(f))
      a.orientation.premultiply(quaternion4.setFromAxisAngle(Ka, Math.min(ve, we)))
    }
    for (let we of e) {
      let ve = we.front ? H * (0.57 + 0.19 * pe * Math.sign(we.parts[0].rest.x)) : $ * 0.12
      ;(_e(we.parts[0], ve, 0.08, 0.07), _e(we.parts[1], ve * 0.35, 0.05, 0.03))
    }
  }
  let side, P, V, M, age
  function F(_, L, R) {
    for (let [G, Y] of map) (Y.point.copy(G.position), Y.facing.copy(G.orientation))
    ;(map.get(a).facing.premultiply(quaternion4.copy(r.orientation).invert()),
      vector32.set(0, 1, 0).applyQuaternion(quaternion4.copy(t.base).invert().premultiply(t.orientation)),
      (P = Math.abs(vector32.x) > 0.84 && t.position.y < 1.12),
      (side = P ? -Math.sign(vector32.x) || 1 : Math.sign(_?.side) || 1),
      (V = Math.max(0, L)),
      (M = P ? 0 : clamp(R / 14) * 0.68),
      (age = 0))
  }
  function A(_, L, R) {
    for (let [G, Y] of pc.entries()) {
      let [O, X, Q, J, Z] = Y.crouch,
        [B, K, oe, ne, D] = Y.rest,
        N = n[G],
        se = map.get(N),
        $ = _ - Y.lag,
        to2 = P ? 0 : smoothStep(Math.min(_ / 0.23, ($ + 0.15) / 0.55)),
        fraction = clamp(($ - 0.27) / 0.5),
        from = P ? smoothStep(_ / 0.52) : smoothStep(fraction),
        ie = P ? 0 : wo($ - 0.77, 0.087, 0.27),
        pe = P ? 0 : wo($ - 0.77, 0.059, 0.205),
        ke = N === r ? 0.074 : 0.035
      ;(vector33.set(O * side, X, Q), vector34.set(B * side, K + ie * ke, oe), N.position.copy(se.point).lerp(vector33, to2))
      let fraction2 = P ? from : lerp(from, fraction * fraction, 0.81),
        $e = lerp(N.position.y, vector34.y, fraction2)
      ;(N.position.lerp(vector34, from),
        (N.position.y = $e + L + pe * (N === r ? 0.066 : 0.048)),
        (N.position.x -= side * pe * 0.047),
        (N.position.z += R),
        quaternion4.setFromEuler(euler2.set(Z, -side * 0.07, J * side)).multiply(N.base),
        l
          .setFromEuler(euler2.set(D - ie * ke, side * (N === r ? 0.18 : -0.06), side * (ne + ie * 0.038)))
          .multiply(N.base),
        N.orientation.copy(se.facing).slerp(quaternion4, to2).slerp(l, from))
    }
    ;(a.orientation.copy(map.get(a).facing).slerp(f, smoothStep(_ / 0.59)),
      a.orientation.multiply(quaternion4.setFromAxisAngle(uc, 0.04 * wo(_ - 0.73, 0.12, 0.36))))
  }
  function C({ parts, front }, to2) {
    let [G, Y, O] = parts,
      X = G.rest.distanceTo(Y.rest),
      Q = Y.rest.distanceTo(O.rest)
    vector32.subVectors(O.position, G.position)
    let J = Math.max(0.001, vector32.length())
    vector32.divideScalar(J)
    let fraction = clamp((X * X - Q * Q + J * J) / (2 * J), -X, X),
      root = Math.sqrt(Math.max(0, X * X - fraction * fraction))
    ;(vector3.subVectors(Y.position, G.position),
      (vector3.z += front ? -0.22 : 0.25),
      vector3.addScaledVector(vector32, -vector3.dot(vector32)).normalize(),
      vector34.copy(G.position).addScaledVector(vector32, fraction).addScaledVector(vector3, root),
      (vector34.y = Math.max(0.23, vector34.y)),
      Y.position.lerp(vector34, to2))
  }
  function j(_, L, R, G) {
    let { front, parts, plant } = _,
      Q = front ? t : o,
      J = Math.sign(parts[0].rest.x),
      Z = J === side,
      B = front ? fc : dc,
      K = Z ? B.upper : B.lower,
      oe = L - (front ? 0 : 0.135) - (Z ? 0.066 : 0),
      to2 = P ? 0 : smoothStep(Math.min(L / 0.21, (oe + 0.05) / 0.47)),
      to3 = P ? smoothStep(L / 0.51) : smoothStep((oe - 0.28) / 0.61),
      to4 = 1 - (1 - to2) * (1 - to3)
    ;(l.copy(Q.base).invert().premultiply(Q.orientation),
      vector34.subVectors(parts[0].rest, Q.rest).applyQuaternion(l).add(Q.position),
      parts[0].position.copy(map.get(parts[0]).point).lerp(vector34, to4),
      (parts[0].position.y += (1 - to4) * R),
      (parts[0].position.z += (1 - to4) * G))
    for (let index = 1; index < parts.length; index++) {
      let part = parts[index],
        H = map.get(part)
      ;(vector33.fromArray(B.folded[index - 1]),
        (vector33.x *= J),
        vector34.fromArray(K[index - 1]),
        (vector34.x *= side),
        part.position.copy(H.point).lerp(vector33, to2).lerp(vector34, to3),
        (part.position.y += R),
        (part.position.z += G))
    }
    ;(C(_, to4), l.setFromAxisAngle(Ka, side * lerp(0.2, 1.51, to3)))
    for (let index2 = 0; index2 < parts.length; index2++) {
      let part2 = parts[index2],
        part3 = parts[index2 + 1]
      ;(part3 &&
        (vector3.subVectors(part3.rest, part2.rest).normalize().applyQuaternion(l),
        vector32.subVectors(part3.position, part2.position).normalize(),
        quaternion4.setFromUnitVectors(vector3, vector32).multiply(l)),
        part2.orientation
          .copy(quaternion4)
          .multiply(part2.base)
          .slerp(map.get(part2).facing, 1 - to4))
    }
    plant()
  }
  function W(_, L) {
    age = Math.max(age, _)
    let R = ca(V),
      G = R > 0 ? V * (1 - clamp(age / R) ** 2) : 0,
      time = age - R,
      O = M * (1 - (1 - clamp(age / 0.77)) ** 2)
    A(time, G, O)
    for (let X of e) j(X, time, G, O)
    return (
      !P &&
        L &&
        age < 0.38 &&
        S({
          ...L,
          strength: L.strength * 0.8,
          damage: 0,
          age,
        }),
      {
        side,
        time,
      }
    )
  }
  let stagger = Ja(n, e, C, f)
  return {
    recoil: S,
    stagger,
    capture: F,
    collapse: W,
    foldJoint: C,
  }
}
function tr(n, e) {
  let o = e.skeleton.bones.filter((bone) => /^bone(?:0[1-9]|1[0-57-9]|2[0-7]|32)_/.test(bone.name)),
    t = o.filter((k) => /^bone0[14]_/.test(k.name)),
    r = e.skeleton.bones.find((bone) => bone.name.startsWith('bip01_neck_')),
    a = e.skeleton.bones.find((bone) => bone.name.startsWith('bip01_head_')),
    s = e.skeleton.bones.filter((bone) => bone.name.startsWith('bip01_tail')),
    i = [3, 7, 11, 15].map((k) => n.getObjectByName('Tail_' + String(k).padStart(2, '0'))),
    objectByName = n.getObjectByName('Tail_17'),
    matrix4 = new Matrix4(),
    quaternion4 = new Quaternion(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    f = new Vector3(),
    y = new Vector3(),
    v = new Vector3(1, 0, 0),
    u = 0,
    w = s.map(() => new Vector3()),
    b = i.map(() => new Vector3()),
    x = [
      [-0.6, -0.5, -0.62],
      [-0.09, -0.59, -0.78],
      [0.51, -0.31, -0.8],
      [0.93, -0.08, -0.36],
    ],
    T = n
      .getObjectsByProperty('isBone', !0)
      .filter((k) => k.name.startsWith('Lock_'))
      .map((lock) => ({
        lock,
        position: lock.position.clone(),
        rotation: lock.quaternion.clone(),
        scale: lock.scale.clone(),
      }))
  function S() {
    for (let index = 0; index < b.length; index++)
      (vector3.setFromMatrixPosition(s[index].matrixWorld),
        b[index]
          .setFromMatrixPosition(s[index + 1].matrixWorld)
          .sub(vector3)
          .normalize())
  }
  function z() {
    for (let k of o) k.matrixWorldAutoUpdate = !0
    for (let k of s) k.matrixWorldAutoUpdate = !0
    objectByName.matrixWorldAutoUpdate = !0
    for (let { lock } of T) lock.matrixWorldAutoUpdate = !0
  }
  function P(k) {
    let F = k.attack && !k.hunt,
      A = k.spent.length - (F ? 1 : 0)
    if (A <= 0) return
    let C = 1 - (0.32 * A) / (k.spent.length + k.remaining.length)
    ;(vector3.setFromMatrixPosition(r.matrixWorld).lerp(vector32.setFromMatrixPosition(a.matrixWorld), 0.5),
      matrix4.makeScale(C, C, C).setPosition(vector3.multiplyScalar(1 - C)))
    for (let j of o) ((j.matrixWorldAutoUpdate = !1), j.matrixWorld.premultiply(matrix4))
  }
  function V({ time }) {
    v.set(1, 0, 0).applyQuaternion(n.quaternion)
    let fraction = smoothStep(time / 0.41)
    for (let { lock, position: position2, rotation, scale } of T) {
      if (lock.scale.x < 0.01) continue
      ;(f.copy(lock.position).lerp(position2, fraction),
        quaternion4.copy(lock.quaternion).slerp(rotation, fraction),
        y.copy(lock.scale).lerp(scale, fraction),
        lock.matrixWorld.compose(f, quaternion4, y).premultiply(lock.parent.matrixWorld),
        vector3.setFromMatrixPosition(lock.matrixWorld))
      let fraction2 = smoothStep((0.6 - vector3.y) / 0.38),
        _ = smoothStep((time - 0.36) / 0.38) * fraction2,
        L = smoothStep((time - 0.56) / 0.65) * (1 - fraction2),
        R =
          0.046 *
          Math.sin(19 * (time - 0.74)) *
          smoothStep((time - 0.46) / 0.28) *
          (1 - smoothStep((time - 0.76) / 0.49))
      ;(y.set(1, 1 - 0.31 * _, 1),
        quaternion4.setFromAxisAngle(v, R - 0.19 * L),
        matrix4.compose(f.set(0, 0, 0), quaternion4, y),
        (vector3.y += _ * 0.144),
        (lock.matrixWorldAutoUpdate = !1),
        lock.matrixWorld.premultiply(matrix4).setPosition(vector3),
        lock.updateMatrixWorld(!0))
    }
  }
  function M(k, to2, A) {
    let gait = k?.boss.gait
    ;(A || (u = clamp((gait?.forward ?? 0) * 0.057, 0, 0.7) * (1 - to2)),
      v.set(1, 0, 0).applyQuaternion(n.quaternion))
    for (let _ of t) {
      vector3.setFromMatrixPosition(_.matrixWorld)
      let L = _.name.startsWith('bone01'),
        fraction = clamp((vector3.y - n.position.y - 0.12) / (L ? 1.86 : 1.38), 0.31, L ? 0.49 : 0.64)
      ;(y.set(0.87, fraction, 0.87),
        quaternion4.setFromAxisAngle(v, 0.14 + u * (A ? 1 - smoothStep(A.time / 0.43) : 1)),
        matrix4.compose(f.set(0, 0, 0), quaternion4, y),
        (_.matrixWorldAutoUpdate = !1),
        _.matrixWorld.premultiply(matrix4).setPosition(vector3),
        _.updateMatrixWorld(!0))
    }
    ;(k?.profile && P(k), A && V(A))
    for (let index = 0; index < s.length; index++) w[index].setFromMatrixPosition(s[index].matrixWorld)
    vector3.copy(w[0])
    let j = k?.phase === 'entry' && k.path < 4 && n.position.z > k.arena.upperSpan.end,
      W = Math.min(n.position.y, j ? k.arena.upperSpan.y : 0) + 0.16
    for (let index2 = 0; index2 < i.length; index2++) {
      let L = s[index2]
      vector33.subVectors(w[index2 + 1], w[index2])
      let R = vector33.length()
      if ((vector33.normalize(), A)) {
        let fraction2 = smoothStep((A.time - 0.16 - 0.085 * index2) / 0.82)
        ;(f.fromArray(x[index2]),
          (f.x *= A.side),
          f.applyQuaternion(n.quaternion),
          vector34.copy(b[index2]).lerp(f, fraction2).normalize())
      } else (vector34.setFromMatrixPosition(i[index2].matrixWorld).sub(vector3).normalize(), vector34.lerp(vector33, to2).normalize())
      let G = A && index2 < 3 ? 0.079 : W,
        fraction3 = clamp((G - vector3.y) / R, -1, 1)
      if (vector34.y < fraction3) {
        let O = Math.sqrt(1 - fraction3 * fraction3) / Math.max(1e-4, Math.hypot(vector34.x, vector34.z))
        vector34.set(vector34.x * O, fraction3, vector34.z * O)
      }
      ;(vector32.copy(vector3).addScaledVector(vector34, R),
        quaternion4.setFromUnitVectors(vector33, vector34),
        (L.matrixWorldAutoUpdate = !1),
        L.matrixWorld.premultiply(matrix4.makeRotationFromQuaternion(quaternion4)).setPosition(vector3),
        vector3.copy(vector32))
    }
    let I = s.at(-1)
    ;((I.matrixWorldAutoUpdate = !1),
      I.matrixWorld.setPosition(vector3),
      (objectByName.matrixWorldAutoUpdate = !1),
      objectByName.matrixWorld.setPosition(vector3))
  }
  return {
    update: M,
    restore: z,
    capture: S,
  }
}
function hc(geometry, e) {
  let bufferGeometry = new BufferGeometry(),
    t = [...new Set(e)],
    map = new Map(t.map((a, index) => [a, index]))
  bufferGeometry.setIndex(e.map((a) => map.get(a)))
  for (let [a, s] of Object.entries(geometry.attributes)) {
    let { array, itemSize, normalized } = s,
      constructor = new array.constructor(t.length * itemSize)
    for (let index = 0; index < t.length; index++) {
      let g = t[index] * itemSize
      constructor.set(array.subarray(g, g + itemSize), index * itemSize)
    }
    bufferGeometry.setAttribute(a, new BufferAttribute(constructor, itemSize, normalized))
  }
  return bufferGeometry
}
function Ln(n, e, o = -1 / 0) {
  let geometry = n.geometry,
    array = geometry.index.array,
    skinIndex = geometry.attributes.skinIndex,
    bones = n.skeleton.bones,
    i = []
  for (let p = 0; p < array.length; p += 3)
    geometry.attributes.position.getY(array[p]) > o && e.test(bones[skinIndex.getX(array[p])].name) && i.push(array[p], array[p + 1], array[p + 2])
  return i
}
function or(n) {
  let { position: position2 } = n.geometry.attributes,
    vector3 = new Vector3()
  for (let index = 0; index < position2.count; index++) {
    vector3.fromBufferAttribute(position2, index)
    let fraction = smoothStep((Math.abs(vector3.x) - 0.13) / 0.145),
      fraction2 = smoothStep((vector3.z - 2.3) / 0.245),
      fraction3 = smoothStep((vector3.y - 2.29) / 0.25)
    ;((vector3.x *= 1.12 + 0.12 * fraction), (vector3.y += 0.105 + 0.028 * fraction2 + 0.027 * fraction3))
    let i = (1 - smoothStep(Math.abs(vector3.x) / 0.12)) * Math.sin(Math.PI * fraction2)
    ;((vector3.z += 0.16 + 0.045 * i - 0.035 * fraction2 - 0.085 * fraction - 0.028 * fraction3), position2.setXYZ(index, vector3.x, vector3.y, vector3.z))
  }
  n.geometry.computeVertexNormals()
}
function nr(n) {
  for (let mesh of n.getObjectsByProperty('isSkinnedMesh', !0)) {
    let o = mesh.material.name
    if (o === 'Sable') {
      let mesh2 = mesh.clone()
      ;((mesh.visible = !1),
        (mesh2.geometry = hc(mesh.geometry, Ln(mesh, /^(Upper_lid|Lower_lid)_/))),
        or(mesh2),
        (mesh2.material = mesh.material.clone()),
        (mesh2.material.name = 'Lids'),
        mesh.parent.add(mesh2))
    } else
      o === 'Gold'
        ? (mesh.geometry.setIndex(Ln(mesh, /^Head$/)), mesh.geometry.translate(0, 0.173, 0.106))
        : (o === 'Porcelain' || o === 'Inlay' || o === 'Eye') &&
          (o !== 'Eye' && mesh.geometry.setIndex(Ln(mesh, /^Head$/, 1.9)), or(mesh))
  }
}
function sr(mesh) {
  ;((mesh.frustumCulled = !1), (mesh.castShadow = mesh.receiveShadow = !0))
  let material = mesh.material
  ;((material.transparent = !1),
    (material.depthWrite = !0),
    (material.alphaTest = 0.36),
    (material.roughness = 0.64),
    material.normalScale.setScalar(0.72),
    (material.onBeforeCompile = (material2) => {
      let t = `varying float enamelMask;
`
      ;((material2.vertexShader =
        t +
        material2.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      bool dentalIsland = uv.x < .0725 && uv.y > .673 && uv.y < .856;
      enamelMask = dentalIsland && position.x > 89.7 && position.x < 96.7 && position.z < 96. ? 1. : 0.;
    `,
        )),
        (material2.fragmentShader =
          t +
          material2.fragmentShader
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
var Ie = () => new Vector3(),
  Rn = () => new Quaternion(),
  gc = 2,
  mc = 10.5 / 30
function ar(n, e) {
  for (let [o, opposite] of n.parts.entries()) {
    let part = e.parts[o]
    ;((opposite.opposite = part),
      (part.opposite = opposite),
      (opposite.inverseRest = opposite.base.clone().invert()),
      (part.inverseRest = part.base.clone().invert()))
  }
}
function yc(control, joint, o, t) {
  let r = joint.matrixWorld.clone(),
    a = control.matrixWorld.clone()
  o && r.setPosition(Ie().setFromMatrixPosition(a).add(o))
  let local = a.invert().multiply(r)
  return {
    control,
    joint,
    local,
    socket: t ? local.clone().invert() : null,
    position: Ie(),
    orientation: Rn(),
    scale: Ie(),
    native: Ie(),
    facing: Rn(),
    rest: Ie().setFromMatrixPosition(joint.matrixWorld),
    base: Rn().setFromRotationMatrix(new Matrix4().extractRotation(joint.matrixWorld)),
  }
}
function xc(n, e) {
  let { position: position2, skinIndex, skinWeight } = n.geometry.attributes,
    skeleton = n.skeleton,
    s = e.slice(-3).map((p) => {
      let l = skeleton.bones.indexOf(p.joint)
      return {
        j: p,
        index: l,
        bind: skeleton.boneInverses[l],
        height: new Matrix4(),
      }
    }),
    i = []
  for (let index = 0; index < position2.count; index++) {
    let l = skinIndex.getX(index)
    if (l !== s[1].index && l !== s[2].index) continue
    let influences = []
    for (let index2 = 0; index2 < 4; index2++) {
      let component = skinWeight.getComponent(index, index2)
      if (!component) continue
      let m = s.find((c) => c.index === skinIndex.getComponent(index, index2))
      influences.push({
        w: component,
        pose: m.height.elements,
      })
    }
    i.push({
      influences,
      local: Ie().fromBufferAttribute(position2, index).applyMatrix4(n.bindMatrix),
    })
  }
  return (p = 0) => {
    for (let { j: h, bind, height } of s) height.compose(h.position, h.orientation, h.scale).multiply(bind)
    let l = -1 / 0
    for (let { local, influences: influences2 } of i) {
      let g = 0
      for (let { w: m, pose } of influences2) g += m * (pose[1] * local.x + pose[5] * local.y + pose[9] * local.z + pose[13])
      l = Math.max(l, -g)
    }
    if ((l < 0 && (l = Math.max(-0.09, l) * p), l)) for (let h of s) h.j.position.y += l
  }
}
function rr(n, front, o, t) {
  let r = n.toLowerCase() + '_',
    a = (front ? 'F' : 'H') + n,
    s = (m, c, f, y) => o(r + m, c + '_' + a, f, y),
    parts = front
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
    p = parts.slice(0, -1).map((m, index) => {
      let part = parts[index + 1],
        axis = Ie().subVectors(part.rest, m.rest).normalize()
      return {
        start: m,
        end: part,
        axis,
      }
    }),
    l = parts.at(-1),
    h = Ie()
  function d() {
    front && parts[2].position.lerp(l.position, 0.16)
    for (let { start, end, axis } of p)
      (h.subVectors(end.position, start.position).normalize(),
        start.orientation.setFromUnitVectors(axis, h).multiply(start.base))
  }
  function g(m) {
    let c = front ? 0.183 : 0.026,
      fraction = smoothStep((l.position.y - c - 0.068) / 0.37),
      y = m * (1 - fraction)
    if (y)
      for (let index = 0; index < parts.length; index++) {
        let part = parts[index],
          to2 = y * (index === 0 ? 0.46 : index === 1 ? 0.82 : 1)
        ;(part.native.lerp(part.position, to2),
          part.facing.slerp(part.orientation, to2),
          index >= 2 && (part.native.y -= y * (front ? 0.025 : 0.012)))
      }
  }
  return {
    parts,
    front,
    articulate: d,
    followGallop: g,
    plant: xc(t, parts),
  }
}
function ir(n, e) {
  nr(n)
  let scene = e.scene,
    objectByProperty = scene.getObjectByProperty('isSkinnedMesh', !0)
  ;(sr(objectByProperty),
    scene.rotation.set(Math.PI, -Math.PI / 2, 0, 'YXZ'),
    scene.scale.setScalar(2.29),
    scene.position.set(0, 0.047, 0.085),
    n.add(scene),
    n.updateMatrixWorld(!0))
  let r = [],
    a = (D, N, se, $ = !1) => {
      let H = objectByProperty.skeleton.bones.find((bone) => bone.name.startsWith('bip01_' + D + '_')),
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
    objectByName = n.getObjectByName('Eclipse'),
    d = objectByName.matrix.clone(),
    material = n.getObjectsByProperty('isSkinnedMesh', !0).find((D) => D.material.name === 'Eye').material,
    m = material.color.clone(),
    translation = new Matrix4().makeTranslation(0, 0.16, 0.11),
    f = s.control.matrixWorld.clone().invert().multiply(translation).multiply(s.control.matrixWorld),
    y = r.slice(),
    v = ['L', 'R'].flatMap((D) => [rr(D, !0, a, objectByProperty), rr(D, !1, a, objectByProperty)])
  ;(ar(v[0], v[2]), ar(v[1], v[3]))
  let u = Na(y, objectByProperty),
    battle = er(y, v),
    b = Ga(y, v, battle.foldJoint),
    x = $a(y, v, objectByProperty, battle.foldJoint),
    matrix4 = new Matrix4(),
    S = !1,
    z = !1,
    P = 0,
    V = 0,
    M = [],
    k = tr(n, objectByProperty),
    F = new go(scene),
    map = new Map(
      e.animations.map((animation) => {
        let N = F.clipAction(animation).play()
        return ((N.paused = !0), (N.weight = 0), [animation.name, N])
      }),
    ),
    matrix42 = new Matrix4(),
    matrix43 = new Matrix4(),
    quaternion4 = new Quaternion(),
    I = map.get('idle'),
    _ = map.get('gallop'),
    L = map.get('roar'),
    R = map.get('crouch'),
    G = 0,
    Y = 0,
    O = 0,
    X = 0,
    Q = 0
  function J() {
    S && (material.color.copy(m), (S = z = !1))
    for (let D of r)
      ((D.joint.matrixWorldAutoUpdate = !0), D.socket && (D.control.matrixWorldAutoUpdate = !0))
    ;(k.restore(), (objectByName.matrixWorldAutoUpdate = !0))
  }
  function Z() {
    ;(J(), u.reset(), (G = Y = O = X = Q = 0), (L.time = R.time = P = V = 0))
  }
  function B(D, N, se, $) {
    let gait = N?.boss.gait,
      attack = N?.attack,
      ce = attack?.flight || se === 'leap' || attack?.kind === 'pounce',
      ie = gait?.forward ?? 0,
      pe = ce ? 0 : gait ? smoothStep((ie - 3.65) / 3.4) * gait.weight : se === 'run' ? 1 : 0,
      ke = se === 'idle' && !N?.attack ? (1 - (gait?.weight ?? 0)) * (N?.phase === 'fight' ? 0.25 : 0.92) : 0,
      Le = attack && (attack.key === 'totality' || attack.key === 'black-rain' || attack.key === 'last-breath'),
      $e = attack && (attack.key === 'inhale' || attack.key === 'thunderhead'),
      _e = 1 - (gait?.weight ?? 0),
      we = se === 'roar' ? 1 : Le ? 0.83 * _e : 0,
      ve = se === 'crouch' ? 1 : $e ? 0.8 * _e : 0,
      Se = 1 - Math.exp(-D * (ce ? 36 : 17))
    ;((G += (pe - G) * Se), (Y += (ke - Y) * Se), (O += (we - O) * Se), (X += (ve - X) * Se), (Q += D))
    let Je = gait?.lead < 0 && G > 0.001,
      duration = _.getClip().duration,
      We = gait ? gait.phase + (Je ? 0.5 : 0) : 0,
      ye = Math.min(1, G + Y + O + X)
    ;((I.time = Q % I.getClip().duration), (_.time = gait ? (mc + (We * duration) / gc) % duration : Q % duration))
    let Uo = attack ? 1.47 * clamp(attack.elapsed / attack.wind) + Math.max(0, attack.elapsed - attack.wind) * 1.72 : $
    ;(we && (L.time = Math.min(L.getClip().duration - 0.001, Uo)),
      ve && (R.time = Math.min(R.getClip().duration - 0.001, Uo)))
    let Ft = Math.max(0.18, ye)
    ;((_.weight = G / Ft),
      (L.weight = O / Ft),
      (R.weight = X / Ft),
      (I.weight = Math.max(0, 1 - _.weight - L.weight - R.weight)),
      F.update(0),
      n.updateMatrixWorld(!0),
      matrix43.copy(n.matrixWorld).invert())
    for (let he of r) {
      let Rt = Je && he.opposite ? he.opposite : he
      ;(matrix42.multiplyMatrices(matrix43, Rt.joint.matrixWorld).decompose(he.native, he.facing, he.scale),
        Rt !== he &&
          ((he.native.x *= -1),
          he.facing.multiply(Rt.inverseRest),
          (he.facing.y *= -1),
          (he.facing.z *= -1),
          he.facing.multiply(he.base)),
        matrix42.multiplyMatrices(matrix43, he.control.matrixWorld)
          .multiply(he.local)
          .decompose(he.position, he.orientation, he.scale))
    }
    for (let he of v) (he.articulate(), gait && G > 0.001 && !ce && he.followGallop(G / Ft))
    ;(i.orientation.premultiply(quaternion4.copy(s.orientation).invert()),
      i.facing.premultiply(quaternion4.copy(s.facing).invert()))
    let yn = N?.phase === 'fight' ? 1 - 0.34 * ye : 1
    for (let he of r)
      he !== i && (he.position.lerp(he.native, ye), he.orientation.slerp(he.facing, he === s ? ye * yn : ye))
    b(N, G)
    for (let he of v) he.plant()
    ;(i.orientation.slerp(i.facing, ye), u.update(D, N, G))
    let reaction = N?.boss.reaction,
      impact = N?.boss.impact
    ;(battle.stagger(reaction, attack?.retaliation ? attack : null),
      reaction?.broken && u.reacquire(D, N),
      battle.recoil(impact, reaction, N?.battle),
      N?.grab?.grip && x.pose(N.grab),
      (P = n.position.y),
      (V = ie),
      oe(N))
  }
  function K(D, N) {
    if (z && (n.updateWorldMatrix(!0, !1), n.matrixWorld.equals(matrix4))) return
    if (!S) {
      ;(battle.capture(N?.boss.impact, P, V), k.capture(), (M.length = 0))
      for (let action of map.values())
        M.push({
          action,
          weight: action.weight,
          time: action.time,
        })
    }
    ;((S = !0), k.restore())
    let se = battle.collapse(D, N?.boss.impact),
      fraction = smoothStep((se.time - 0.07) / 0.71)
    u.relax(fraction)
    for (let H of M) {
      let { action: action2, weight, time } = H
      ;((action2.weight = weight * (1 - fraction)), action2 === I && ((action2.weight += fraction), (action2.time = time * (1 - fraction))))
    }
    ;(F.update(0),
      material.color.copy(m).multiplyScalar(1 - 0.993 * smoothStep((se.time - 0.18) / 0.54)),
      n.updateMatrixWorld(!0),
      oe(N, se),
      se.time >= 1.3 && (matrix4.copy(n.matrixWorld), (z = !0)))
  }
  function oe(D, N) {
    ;(quaternion4.multiplyQuaternions(s.orientation, l),
      i.position.copy(p).applyQuaternion(quaternion4).add(s.position),
      i.orientation.premultiply(s.orientation))
    for (let se of r) {
      let { control, joint, socket, position: position2, orientation, scale } = se
      ;((joint.matrixWorldAutoUpdate = !1),
        joint.matrixWorld.compose(position2, orientation, scale).premultiply(n.matrixWorld),
        socket && ((control.matrixWorldAutoUpdate = !1), control.matrixWorld.multiplyMatrices(joint.matrixWorld, socket)))
    }
    ;(n.updateMatrixWorld(!0),
      (objectByName.matrixWorldAutoUpdate = !1),
      objectByName.matrixWorld.multiplyMatrices(s.control.matrixWorld, f).multiply(N ? d : objectByName.matrix),
      k.update(D, D ? G : 1, N),
      x.track())
  }
  function ne() {
    ;(F.stopAllAction(), F.uncacheRoot(scene), objectByProperty.material.map.dispose(), objectByProperty.material.normalMap.dispose())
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
function pr(n, e, position2, position3) {
  let r = mt(e, -0.23, 0.05, 0.46),
    a = mt(e, 0.08, 0.39, 0.74),
    s = mt(e, 0.48, 0.87, 1.14),
    i = mt(e, 0.5, 0.77, 1.05),
    p = n?.side ?? 1
  return (
    (position3.y += 0.164 * r - 0.13 * s),
    (position2.y += 0.126 * s - 0.091 * r),
    (position3.z += 0.135 * a - 0.101 * i),
    (position2.z += 0.197 * i - 0.121 * a),
    (position2.x += 0.103 * p * i),
    (position3.x -= 0.09 * p * s),
    -0.15 * r + 0.136 * s
  )
}
function fr(n, e, o, position2, position3, a) {
  let { front, side, seat } = n,
    l = (e?.side ?? 1) === side,
    h = !!e?.ascent,
    d = h && e.elapsed < e.ascent.peak,
    g = h && !d,
    m = o - (l ? 0 : front ? 0.068 : 0.052),
    c = g ? 1 : smoothStep((m + (front ? 0.29 : 0.08)) / (front ? 0.24 : 0.23)),
    f = d ? 0 : smoothStep((o - (front ? 0.77 : 0.81)) / (front ? 0.214 : 0.27)),
    weight = c * (1 - f)
  if (weight < 0.001) return
  let v = front ? smoothStep((m - 0.055) / 0.33) : smoothStep((m + 0.056) / 0.29),
    u = front ? mt(m, -0.25, 0.037, 0.38) : mt(m, 0.41, 0.765, 1.17),
    w = v * (1 - smoothStep((m - (front ? 0.54 : 0.32)) / (front ? 0.51 : 0.39))),
    b = front ? mt(m, 0.46, 0.655, 0.9) : mt(m, 0.49, 0.787, 1.1),
    fraction = h ? (d ? smoothStep((o - 0.56) / 0.44) : 1 - smoothStep(o / 0.31)) : 0,
    from = front ? 1.52 + 1.18 * w - 0.92 * u - 0.28 * b : -1.49 - 1.38 * w + 0.98 * u,
    from2 = front ? 0.16 + 0.68 * u + 0.74 * w + 0.24 * b : 0.69 * w + 0.86 * b,
    angle = front ? 1.14 * u - 0.37 * w + 0.43 * b : 1.69 * w + 0.72 * b
  return (
    (from = lerp(from, front ? 1.42 : -0.82, fraction)),
    (from2 = lerp(from2, front ? 0.86 : 0.13, fraction)),
    (angle = lerp(angle, front ? 0.54 : 0.24, fraction)),
    (position2.z = lerp(position2.z, from + (l ? 0.11 : -0.14), weight)),
    (position2.y = lerp(position2.y, seat + from2 + (l ? 0 : 0.135) * (1 - fraction), weight)),
    (position2.x = lerp(position2.x, side * (0.44 + 0.18 * b + 0.085 * w), weight)),
    front || ((position3.z += (a.raw.z - n.upper.raw.z - 0.048) * weight), (position3.y += (a.raw.y - n.upper.raw.y - 0.037) * weight)),
    {
      angle,
      weight,
      yaw: side * (0.18 * u - 0.105 * w),
    }
  )
}
function dr(n, e, position2, t) {
  if (!e || e.running || e.coursing || e.flight || (!cr.has(e.key) && !vc.has(e.key))) return
  let { front, side, seat } = n,
    p = (e.side ?? (e.id % 2 ? 1 : -1)) === side,
    l = cr.has(e.key) && p && front,
    h = e.elapsed - e.wind,
    d = Math.min(0.76, e.wind * 0.72),
    g = front ? (p ? 0.22 : 0) : p ? 0.085 : 0.35,
    m = l ? mt(h / d, -0.87, -0.28, 0.06) : mt(h / d, -1 + g, -0.8 + g, -0.57 + g),
    c = smoothStep((h / d + 0.96 - g) / 0.39) * (1 - smoothStep((h - 0.04) / 0.3)),
    f = mt(h, -0.16, 0.027, 0.33),
    y = (front ? 0.29 : 0.23) * (p ? 1 : -1),
    weight = (1 - t) * Math.max(m, c, f)
  if (weight < 0.005) return
  let u = l ? 0.59 * f + 0.18 * m : y * c
  return (
    (position2.y = Math.max(position2.y, seat + (l ? 0.97 : front ? 0.3 : 0.21) * m * (1 - t))),
    (position2.x += side * (0.16 * c + 0.135 * m) * (1 - t)),
    (position2.z += (u - (l ? 0.22 : 0.11) * m) * (1 - t)),
    {
      angle: (l ? 0.87 : 0.54) * m - 0.16 * f,
      weight,
      yaw: side * 0.14 * c,
    }
  )
}
var it = () => new Vector3(),
  ur = new Vector3(0, 1, 0),
  bc = new Vector3(1, 0, 0),
  hr = new Vector3(1, 1, 1)
function gr(n) {
  let e = [],
    map = new Map(),
    matrix4 = new Matrix4(),
    quaternion4 = new Quaternion(),
    euler2 = new Euler(),
    matrix42 = new Matrix4()
  function i(d) {
    let objectByName = n.getObjectByName(d),
      m = map.get(objectByName.parent),
      raw = it(),
      f = new Quaternion(),
      scale = it(),
      target = it(),
      u = new Quaternion(),
      matrix43 = new Matrix4(),
      matrix44 = new Matrix4(),
      x = it(),
      T = new Quaternion(),
      S = it()
    function z() {
      ;(x.copy(objectByName.position),
        T.copy(objectByName.quaternion),
        S.copy(objectByName.scale),
        matrix43.compose(x, T, S),
        m && matrix43.premultiply(m.original),
        matrix43.decompose(raw, f, scale),
        f.normalize(),
        target.copy(raw),
        u.copy(f),
        matrix44.copy(matrix43))
    }
    function P() {
      ;(objectByName.position.copy(x), objectByName.quaternion.copy(T), objectByName.scale.copy(S))
    }
    function V() {
      ;(matrix44.compose(target, u, scale),
        matrix4.copy(matrix44),
        m && matrix4.premultiply(matrix42.copy(m.pose).invert()),
        matrix4.decompose(objectByName.position, objectByName.quaternion, objectByName.scale),
        objectByName.quaternion.normalize())
    }
    function M(F, A, C, j = 0, W = 0, I = 0) {
      ;(target.set(F, A, C).add(raw), u.premultiply(quaternion4.setFromEuler(euler2.set(j, W, I, 'YXZ'))), V())
    }
    z()
    let k = {
      name: d,
      node: objectByName,
      raw,
      orientation: f,
      target,
      facing: u,
      scale,
      original: matrix43,
      pose: matrix44,
      rest: raw.clone(),
      base: f.clone(),
      sample: z,
      restore: P,
      apply: V,
      offset: M,
    }
    return (e.push(k), map.set(objectByName, k), k)
  }
  let base = i('Root'),
    spine = lionSpine.map(i),
    legs = ['FL', 'FR', 'HL', 'HR'].map((d) => Mc(d, i))
  return {
    base,
    spine,
    legs,
    sample() {
      for (let d of e) d.sample()
    },
    restore() {
      for (let d of e) d.restore()
    },
  }
}
function Mc(n, e) {
  let [upper, shin, hock, paw] = ['Upper', 'Shin', 'Hock', 'Paw'].map((V) => e(V + '_' + n)),
    front = n[0] === 'F',
    side = n[1] === 'L' ? 1 : -1,
    seat = front ? 0.168 : 0.159,
    l = upper.rest.distanceTo(shin.rest),
    h = shin.rest.distanceTo(hock.rest),
    d = hock.rest.distanceTo(paw.rest),
    g = it(),
    vector = it(),
    position2 = it(),
    from = it(),
    y = it(),
    v = it(),
    quaternion4 = new Quaternion(),
    w = new Quaternion(),
    b = new Quaternion(),
    origin = front ? 1.193 : -1.383,
    anchor = it(),
    S = {
      id: n,
      upper,
      shin,
      hock,
      paw,
      side,
      front,
      seat,
      origin,
      anchor,
      grounded: !1,
      solve: P,
    }
  function z(V, M, to2) {
    ;(v.subVectors(M.raw, V.raw).normalize(),
      y.subVectors(M.target, V.target).normalize(),
      V.facing.copy(V.orientation).premultiply(quaternion4.setFromUnitVectors(v, y)),
      to2 > 0 &&
        (v.subVectors(M.rest, V.rest).normalize(),
        quaternion4.setFromUnitVectors(v, y).multiply(V.base),
        V.facing.slerp(quaternion4, to2)),
      V.scale.lerp(hr, to2),
      V.apply())
  }
  function P(position3, to2, k, F, A, C) {
    let j = position3.z - origin
    ;(paw.target.copy(position3),
      paw.facing.slerp(w.setFromAxisAngle(bc, k).multiply(paw.base).premultiply(b.setFromAxisAngle(ur, F)), to2),
      paw.scale.lerp(hr, to2))
    let fraction = clamp((position3.y - seat) * 1.7),
      fraction2 = clamp(j * (front ? 0.24 : 0.054), -0.255, 0.255)
    ;(upper.target.add(C),
      (upper.target.x += clamp((position3.x - upper.rest.x) * 0.23, -0.13, 0.13) * to2),
      (upper.target.z += to2 * fraction2),
      (upper.target.y += to2 * (front ? 0.09 : 0.047) * fraction),
      g.subVectors(hock.raw, paw.raw).normalize())
    let angle = front
      ? clamp(-0.24 - 0.79 * j + 0.23 * fraction, -1.32, 0.89)
      : clamp(-0.17 - 0.95 * j - (0.08 + 0.99 * clamp((j + 0.77) / 0.58)) * fraction, -1.34, 1.3)
    ;(from.set(-0.04 * side, Math.cos(angle), Math.sin(angle)).applyAxisAngle(ur, F),
      g.lerp(from, to2).normalize(),
      hock.target.copy(position3).addScaledVector(g, d),
      position2.subVectors(hock.target, upper.target))
    let L = position2.length() - l - h + 0.017
    if (L > 0) {
      let fraction3 = clamp(L / (d + 0.04))
      ;(g.lerp(from.subVectors(upper.target, paw.target).normalize(), fraction3).normalize(),
        hock.target.copy(position3).addScaledVector(g, d),
        position2.subVectors(hock.target, upper.target))
      let J = Math.max(0, position2.length() - l - h + 0.009)
      ;(upper.target.addScaledVector(position2.normalize(), Math.min(A ? 0.28 : 0.2, J)),
        position2.subVectors(hock.target, upper.target))
    }
    let R = Math.max(position2.length(), 0.01)
    position2.normalize()
    let fraction4 = clamp(R, Math.abs(l - h) + 0.005, l + h - 0.001),
      Y = (l * l - h * h + fraction4 * fraction4) / (2 * fraction4),
      root = Math.sqrt(Math.max(1e-4, l * l - Y * Y))
    ;(vector.subVectors(shin.raw, upper.raw),
      from.subVectors(hock.raw, upper.raw).normalize(),
      vector.addScaledVector(from, -vector.dot(from)).normalize())
    let X = front ? -1 : 1
    ;(vector.lerp(from.set(side * 0.093, position2.z * X, -position2.y * X).normalize(), to2),
      vector.addScaledVector(position2, -vector.dot(position2)).normalize(),
      shin.target
        .copy(upper.target)
        .addScaledVector(position2, (Y * R) / fraction4)
        .addScaledVector(vector, root),
      z(upper, shin, to2),
      z(shin, hock, to2),
      z(hock, paw, to2),
      paw.apply())
  }
  return S
}
var Vt = () => new Vector3(),
  mr = new Vector3(0, 1, 0)
function yr(bone, frequency, drag) {
  return {
    bone,
    frequency,
    drag,
    saved: new Quaternion(),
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
    position2 = Vt(),
    l = Vt(),
    quaternion4 = new Quaternion(),
    d = new Quaternion()
  function g() {
    if (t) {
      for (let f of e) for (let link of f.links) link.bone.quaternion.copy(link.saved)
      t = !1
    }
  }
  function m() {
    ;(g(), (o = !1))
    for (let f of e) {
      f.velocity.setScalar(0)
      for (let link of f.links) (link.bend.setScalar(0), link.rate.setScalar(0))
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
      let bone = S.links[0].bone,
        P = bone.parent.scale.x < 0.03
      ;(r.setFromMatrixPosition(bone.matrixWorld),
        o && !P
          ? a
              .subVectors(r, S.last)
              .multiplyScalar(1 / f)
              .clampLength(0, 21)
          : a.setScalar(0),
        S.last.copy(r),
        s.subVectors(a, S.velocity).clampLength(0, 7.8),
        S.velocity.copy(a))
      for (let link of S.links) {
        let { bone: bone2, rate, bend, frequency, drag } = link
        if ((link.saved.copy(bone2.quaternion), P)) continue
        ;(quaternion4.setFromRotationMatrix(bone2.matrixWorld).normalize().invert(),
          position2
            .copy(s)
            .applyQuaternion(quaternion4)
            .multiplyScalar(-drag * 8),
          i.crossVectors(mr, position2),
          rate.add(i),
          position2
            .copy(a)
            .applyQuaternion(quaternion4)
            .multiplyScalar(-drag * 0.13 * T),
          x && (position2.x += 0.031 * x * Math.sin(11.7 * y.time + S.seed)),
          (position2.z +=
            w * (0.017 * Math.sin(y.time * 4.1 + S.seed) + 0.012 * Math.cos(y.time * 6.3 + S.seed * 0.43))),
          l.crossVectors(mr, position2),
          link !== S.links[0] && l.addScaledVector(S.links[0].bend, 0.39))
        let j = Math.exp(-(b ? 1.09 : 1.24) * frequency * u)
        for (let index = 0; index < v; index++)
          (rate
            .addScaledVector(l, u * frequency ** 2)
            .addScaledVector(bend, -u * frequency ** 2)
            .multiplyScalar(j),
            bend.addScaledVector(rate, u).clampLength(0, 0.22))
        let W = bend.length()
        W > 1e-5 && bone2.quaternion.multiply(d.setFromAxisAngle(i.copy(bend).normalize(), W))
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
var { clamp: clamp2, smoothstep: smoothstep2, lerp: lerp2, damp } = ze,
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
  Gn = new Vector3(0, 1, 0)
function Tc(n, e) {
  let map = new Map(),
    parent = n[0].bone.parent,
    r = [parent.parent, parent, ...n.map((i) => i.bone)],
    quaternion4 = new Quaternion(),
    s = new Quaternion()
  for (let i of e) {
    if (!vr[i.name]) continue
    let p = r.map((d) => i.tracks.find((track) => track.name === d.name + '.quaternion')?.createInterpolant()),
      l = Math.round(i.duration * Bn) + 1,
      h = Array.from(
        {
          length: l,
        },
        () => [],
      )
    for (let index = 0; index < l; index++) {
      quaternion4.identity()
      for (let index2 = 0; index2 < r.length; index2++) {
        let m = p[index2]?.evaluate(index / Bn)
        ;(quaternion4.multiply(m ? s.fromArray(m) : r[index2].quaternion),
          index2 >= 2 && h[index].push(Gn.clone().applyQuaternion(quaternion4)))
      }
    }
    map.set(i.name, h)
  }
  return map
}
function Sc(n, e) {
  return n === 'tail'
    ? e - 1.13 * smoothstep2(e, 12, 20) * (1 - smoothstep2(e, 27, 34))
    : n === 'lock16'
      ? e + 4.49 * smoothstep2(e, 14, 22) * (1 - smoothstep2(e, 25, 35))
      : e
}
function Pc(n, e, o, t) {
  let r = clamp2(e, 0, n.length - 1),
    a = Math.floor(r),
    s = r - a
  t.set(0, 0, 0)
  for (let index = -2; index <= 3; index++) {
    let p = n[clamp2(a + index, 0, n.length - 1)][o]
    t.addScaledVector(p, Math.exp(-0.61 * (index - s) ** 2))
  }
  return t.normalize()
}
function Ac(n, e, o, t, r) {
  let { tangent, velocity } = n,
    i = Math.exp(-o * t)
  ;(r.subVectors(tangent, e),
    velocity.addScaledVector(r, o),
    tangent
      .copy(e)
      .addScaledVector(r, i)
      .addScaledVector(velocity, t * i),
    velocity.multiplyScalar(i).addScaledVector(e, o).addScaledVector(tangent, -o),
    tangent.lengthSq() < 1e-4 && tangent.copy(e),
    tangent.normalize(),
    velocity.addScaledVector(tangent, -tangent.dot(velocity)))
}
function Vc(n, e, o) {
  let t = clamp2((o + n.padding - e) / n.length, -1, 1),
    { tangent, velocity } = n
  if (tangent.y >= t) return
  let magnitude = Math.hypot(tangent.x, tangent.z)
  ;(magnitude < 1e-6 && tangent.set(0, 0, -1),
    tangent.multiplyScalar(Math.sqrt(1 - t * t) / (magnitude < 1e-6 ? 1 : magnitude)),
    (tangent.y = t),
    (velocity.y = Math.max(0, velocity.y)))
}
function Cc(n, position2) {
  if (n.boss.motion === 'lock12') return Math.min(0, position2.y)
  if (n.phase !== 'entry' || n.path >= 4) return 0
  let { upperSpan } = n.arena
  return n.path === 3 && position2.z < upperSpan.end ? 0 : upperSpan.y
}
function br(n, e = []) {
  let o = Array.from(
      {
        length: 18,
      },
      (P, V) => n.getObjectByName('Tail_' + String(V).padStart(2, '0')),
    ),
    t = o.map((bone, index) => ({
      bone,
      length: o[index + 1]?.position.length() ?? 0.392,
      padding: zc[index],
      rest: bone.quaternion.clone(),
      restAxis: Gn.clone().applyQuaternion(bone.quaternion),
      saved: bone.quaternion.clone(),
      tangent: new Vector3(),
      velocity: new Vector3(),
    })),
    r = Tc(t, e),
    quaternion4 = new Quaternion(),
    s = new Quaternion(),
    i = new Quaternion(),
    p = new Quaternion(),
    l = new Quaternion(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    c = new Vector3(),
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
    let { motion, motionTime } = V.boss,
      F = clamp2(P, 0, 0.08),
      A = Cc(V, n.position),
      C = motionTime * Bn,
      j = Sc(motion, C) + 0.53,
      W = r.get(motion),
      I = vr[motion],
      _ = I ? smoothstep2(C, I[0], I[1]) * (1 - smoothstep2(C, I[2], I[3])) : 0,
      L = motion === 'lock16' ? smoothstep2(C, 18, 22) * (1 - smoothstep2(C, 24, 29)) : 0,
      R = smoothstep2(n.position.y - A, 0.1, 1.45),
      G = motion === 'defeat' ? smoothstep2(motionTime, 0.34, 1.8) : 0,
      Y = V.phase === 'fight' && V.hunt,
      X =
        Y && (Y.mode === 'watch' || Y.mode === 'stalk')
          ? Y.side * Math.sin(Math.PI * clamp2(Y.age / 0.59, 0, 1)) ** 2
          : 0
    ;(vector32.setFromMatrixPosition(o[0].matrixWorld),
      n.getWorldQuaternion(i),
      o[0].parent.getWorldQuaternion(p),
      vector33.subVectors(vector32, vector3).applyQuaternion(l.copy(i).invert()))
    let Q = f || vector33.lengthSq() > 16
    Q || F === 0 ? vector33.set(0, 0, 0) : vector33.multiplyScalar(1 / F)
    let J = Math.max(motion === 'run' ? 0.84 : 0, smoothstep2(Math.abs(vector33.z), 1.1, 7.3), R)
    ;((u = Q ? J : damp(u, J, 8.4, F)),
      (w = damp(w, clamp2(vector33.y * 0.075, -0.42, 0.42), 9.6, F)),
      (x = damp(x, clamp2(-vector33.x * 0.115, -0.77, 0.77), 8, F)),
      (b = damp(b, V.attack && !V.attack.resolved ? 1 : 0, 7, F)),
      (v += F * (1 + b * 0.19 + u * 0.57) * (1 - G)),
      vector3.copy(vector32))
    let Z = vector32.y
    for (let index = 0; index < t.length; index++) {
      let K = t[index],
        { bone, tangent } = K
      K.saved.copy(bone.quaternion)
      let D = index / (t.length - 1),
        N = smoothstep2(D, 0.61, 1),
        se = Math.sin(2.51 * v - 3.46 * D) + 0.53 * Math.sin(1.47 * v - 5.27 * D + 0.64),
        angle =
          (0.12 + D * 0.56) * (1 - 0.66 * u) * (1 - G) * se + x * (0.22 + 0.65 * D) + G * 0.52 + N * X * 0.74,
        ee = -0.19 - 1.04 * Math.sin(Math.PI * D ** 0.76) + 0.98 * N,
        ce = -0.32 - 0.208 * Math.sin(4.18 * D) + 0.34 * N + 0.16 * R,
        angle2 = lerp2(ee, ce, u) - w * D + 0.14 * b - G * 0.76 + (1 - G) * 0.094 * D * Math.sin(3.2 * v - 5.8 * D),
        cosine = Math.cos(angle2)
      ;(c.set(cosine * Math.sin(angle), Math.sin(angle2), -cosine * Math.cos(angle)),
        c.applyQuaternion(i),
        _ > 0 &&
          (W ? Pc(W, j, index, vector34).applyQuaternion(i) : vector34.copy(Gn).transformDirection(bone.matrixWorld),
          L > 0 && ((vector34.y -= 0.14 * L * (0.65 + D)), vector34.normalize()),
          quaternion4.setFromUnitVectors(c, vector34),
          c.applyQuaternion(s.identity().slerp(quaternion4, _))),
        Q ? (tangent.copy(c), K.velocity.set(0, 0, 0)) : Ac(K, c, lerp2(32 - 21 * D, 65 - 14 * D, _), F, vector33),
        Vc(K, Z, A),
        (Z += tangent.y * K.length),
        vector33.copy(tangent).applyQuaternion(l.copy(p).invert()),
        bone.quaternion.setFromUnitVectors(K.restAxis, vector33).multiply(K.rest),
        p.multiply(bone.quaternion))
    }
    ;((f = !1), (y = !0))
  }
  return {
    restore: T,
    reset: S,
    update: z,
  }
}
function Fc(leg) {
  return {
    leg,
    contact: new Vector3(),
    start: new Vector3(),
    heading: 0,
    from: 0,
    lift: 0,
    angle: 0,
    yaw: 0,
  }
}
function Dn(n, e, o, angle, r, a, s) {
  let sine = Math.sin(angle),
    cosine = Math.cos(angle)
  n.set(e + cosine * r + sine * s, a, o - sine * r + cosine * s)
}
function _c(n, e) {
  let { boss, attack, phase } = n
  return phase !== 'fight' || boss.y > 0.045 || boss.y < -0.045 || boss.recovery?.interrupted || attack?.flight
    ? !1
    : n.grab
      ? !0
      : !(
          (e != null && e > -0.42) ||
          (attack &&
            !attack.coursing &&
            (attack.key === 'gold-claw' ||
              attack.key === 'hunt-swipe' ||
              attack.key === 'furrows' ||
              attack.kind === 'bite' ||
              attack.key === 'sun-dog') &&
            attack.wind - attack.elapsed < 0.49)
        )
}
function Mr(n) {
  let e = n.map(Fc),
    map = new Map(e.map((z) => [z.leg, z])),
    vector3 = new Vector3(),
    r = null,
    a = 0,
    s = 0,
    i = 0,
    from = 0,
    from2 = 0,
    from3 = 0,
    progress = 0,
    g = 0,
    m = 0,
    c = 0,
    f = !1,
    y = 0,
    action = {
      weight: 0,
      bank: 0,
      beat: 0,
      side: 0,
    }
  function u() {
    ;((r = null),
      (action.weight = action.bank = action.beat = action.side = 0),
      (progress = from3 = from = from2 = g = m = c = 0),
      (f = !1),
      (y = 0))
  }
  function w(position2, P) {
    return e.some(({ leg, contact }) =>
      (leg.front ? leg.side : -leg.side) !== P
        ? !1
        : (Dn(vector3, position2.x, position2.z, position2.yaw, leg.side * (leg.front ? 0.42 : 0.405), leg.seat, leg.origin),
          vector3.distanceToSquared(contact) > 0.09 ** 2),
    )
  }
  function b(z, P, V = 0) {
    ;((g = P), (y = V), (m = 0))
    let magnitude = Math.hypot(from, from2)
    c = V ? 0.18 : clamp(0.506 / Math.max(0.1, Math.max(Math.abs(from3), Math.abs(z)) + magnitude * 0.32), 0.128, 0.245)
    for (let k of e) (k.start.copy(k.contact), (k.from = k.heading))
  }
  function x(position2, P) {
    let { leg, start, contact, from: from4 } = P,
      { side, front, origin, seat } = leg,
      I = front ? side === g : side !== g,
      _ = front ? 0 : 0.12,
      fraction = clamp((m / c - _) / 0.88),
      fraction2 = smoothStep(fraction)
    if (((P.lift = 0), I)) {
      let G = y ? 0 : c * (1 - m / c + 0.47),
        Y = position2.yaw + clamp(from3 * G, -0.75, 0.75),
        O = front ? 0.42 : 0.405,
        X = y ? origin : origin + (front ? 0.045 : -0.03) * side * Math.sign(from3)
      Dn(vector3, position2.x + from * G, position2.z + from2 * G, Y, side * (O + (y ? 0 : 0.069)), seat, X)
      let Q = Math.sin(Math.PI * fraction) ** 1.48
      contact.copy(start).lerp(vector3, fraction2)
      let magnitude = Math.hypot(vector3.x - start.x, vector3.z - start.z),
        Z = (front ? 0.31 : 0.24) * clamp(magnitude / 0.78, 0.37, 1)
      P.lift = Q * Z
      let B = Q * side * (front ? 0.118 : 0.092)
      ;((contact.x += Math.cos(position2.yaw) * B),
        (contact.z -= Math.sin(position2.yaw) * B),
        (P.heading = from4 + angleDelta(from4, Y) * fraction2),
        (P.angle = Q * (0.25 + 0.39 * Math.cos(fraction * Math.PI))))
    } else P.angle = 0
    P.yaw = angleDelta(position2.yaw, P.heading)
  }
  function T(z, P, V) {
    let { boss } = P,
      k = r !== P,
      F = !k && z > 0 ? angleDelta(i, boss.yaw) / z : 0,
      A = k ? 0 : boss.x - a,
      C = k ? 0 : boss.z - s,
      j = !k && z > 0 ? Math.hypot(A, C) / z : 0,
      W = P.battle.freeze > 0
    if ((k && u(), (r = P), (a = boss.x), (s = boss.z), (i = boss.yaw), z <= 0 || W)) return action
    let fraction = 1 - Math.exp(-z * 27)
    ;((from = lerp(from, A / z, fraction)), (from2 = lerp(from2, C / z, fraction)), (from3 = lerp(from3, clamp(F, -5, 5), fraction)))
    let _ = _c(P, V) && j < 4.65,
      L = _ && Math.abs(F) > (f ? 0.28 : 0.63) && Math.abs(from3) > 0.21
    if (L && !f) {
      f = !0
      for (let Y of e) {
        let { leg } = Y,
          fraction2 = clamp(leg.paw.raw.x, -0.73, 0.73),
          fraction3 = clamp(leg.paw.raw.z, leg.origin - 0.46, leg.origin + 0.46)
        ;(Dn(Y.contact, boss.x - A, boss.z - C, boss.yaw - F * z, fraction2, leg.seat, fraction3), (Y.heading = boss.yaw - F * z))
      }
      b(F, Math.sign(F))
    }
    if (
      (f &&
        m >= c &&
        (L
          ? b(F, -g)
          : _ && j < 1.25 && y < 2 && w(boss, -g)
            ? b(0, -g, y + 1)
            : _ && j < 1.25 && !y && w(boss, g)
              ? b(0, g, 2)
              : (f = !1)),
      _ || (f = !1),
      (progress = clamp(progress + (Math.sign((f ? 1 : 0) - progress) * z) / (f ? 0.065 : _ ? 0.13 : 0.082))),
      (action.weight = smoothStep(progress)),
      f)
    ) {
      m = Math.min(c, m + z)
      for (let Y of e) x(boss, Y)
    }
    let G = c > 0 ? Math.sin((Math.PI * m) / c) : 0
    return ((action.bank = action.weight * clamp(from3 / 2.5, -1, 1)), (action.beat = G * action.weight), (action.side = g * action.beat), action)
  }
  function S(z, position2, V, M) {
    if (!action.weight) return
    let k = map.get(z),
      F = k.contact.x - position2.x,
      A = k.contact.z - position2.z,
      sine = Math.sin(position2.yaw),
      cosine = Math.cos(position2.yaw),
      W = F * cosine - A * sine,
      I = F * sine + A * cosine
    vector3.set(W, z.seat - (z.front ? 0.027 : 0.008) + k.lift, I)
    let magnitude = Math.hypot(W - z.side * 0.43, I - z.origin),
      to2 = action.weight * (1 - smoothStep((magnitude - 0.99) / 0.43))
    return (
      to2 === 1 && (z.anchor.copy(k.contact), (z.grounded = k.lift < 0.015)),
      V.lerp(vector3, to2),
      (M.yaw = lerp(M.yaw, k.yaw, to2)),
      (M.angle = lerp(M.angle, k.angle, to2)),
      to2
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
    let objectByName = n.getObjectByName(l),
      g = objectByName[h]
    return (
      o.push({
        value: g,
        saved: g.clone(),
      }),
      objectByName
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
    let { eye, upper, lower } = l
    ;(o.push({
      value: eye.scale,
      saved: eye.scale.clone(),
    }),
      (l.closedUpper = upper.position.z + 0.032),
      (l.closedLower = lower.position.z - 0.017))
  }
  let s = !1
  function i() {
    if (s) for (let { saved, value } of o) value.copy(saved)
    s = !1
  }
  function p(l, h, d, g) {
    let impact = l.boss.impact,
      c = impact && impact.age < 0.24 && !l.grab ? (impact.strength ?? 0) * (1 - smoothStep((impact.age - 0.04) / 0.2)) : 0,
      f = rn(l)
    if (!f && !c) return
    let { attack, predator, battle } = l,
      clock = battle.clock,
      b = f ? qn(l) : 0,
      fraction = clamp(d - h.gaze, -0.48, 0.48),
      T = attack ? smoothStep(attack.elapsed / 0.14) : 1 - smoothStep((predator?.sinceStrike ?? 1) / 0.28)
    for (let { saved, value } of o) saved.copy(value)
    ;((s = !0), f && Xa(r, l, b, g))
    let S = 0.24 * T + 0.14 * h.crouch + 0.26 * b,
      z = Math.max(0.49 * T, 0.36 * h.crouch, 0.52 * h.brake, 0.57 * b),
      P = jc(clock)
    for (let { side, ear, eye: eye2, upper: upper2, lower: lower2, cheek, closedUpper, closedLower } of a) {
      let I = (clock + (side > 0 ? 0.17 : 1.24)) % (side > 0 ? 3.15 : 4.7),
        _ = Math.sin(Math.PI * clamp(I / 0.18)) ** 2 * (1 - b),
        L = c * (1 + 0.24 * side * (impact?.side ?? 0))
      ;((ear.rotation.x += S + 0.18 * _ + 0.46 * L),
        (ear.rotation.z += side * (0.6 * S - 0.11 * _) - h.gaze * 0.18),
        (eye2.position.x += 0.027 * fraction),
        (eye2.position.z += h.pitch * 0.029))
      let R = Math.max(P, smoothStep((L - 0.26) / 0.62))
      ;((upper2.position.z = lerp(Math.min(closedUpper, upper2.position.z + 0.025 * z), closedUpper, R)),
        (lower2.position.z = lerp(Math.max(closedLower, lower2.position.z - 0.013 * z), closedLower, R)))
      let fraction2 = smoothStep(1 - (lower2.position.z - upper2.position.z) / 0.024)
      ;(fraction2 > 0 && ((eye2.scale.z *= 1 - fraction2 * 0.999), e && eye2.translateZ(0.098 * fraction2)),
        (cheek.rotation.y += side * (0.13 * T + 0.095 * b - 0.083 * h.rush + 0.013 * g)))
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
  function a(i, p, angle) {
    if (!rn(p)) return (r(), o.update(p, t, 0, 0), t)
    let { boss, player, hunt, attack } = p,
      { mode, effort, accel } = hunt,
      fraction = 1 - Math.exp(-i * 10.8),
      to2 = mode === 'stalk' ? 1 : mode === 'circle' ? 0.72 : mode === 'watch' ? 0.49 : mode === 'chase' ? 0.46 : 0
    if (attack?.retaliation) {
      let L = attack.kind === 'bite',
        fraction2 = smoothStep((attack.elapsed - attack.wind + (L ? 0.19 : 0.13)) / 0.14),
        to3 = lerp(L ? 0.77 : 1, L ? 0.09 : 0.31, fraction2)
      t.crouch = lerp(t.crouch, to3, 1 - Math.exp(-i * 26))
    } else t.crouch = lerp(t.crouch, to2, 1 - Math.exp(-i * 6.8))
    ;((t.drive = lerp(t.drive, clamp(accel / 5.2), fraction)), (t.brake = lerp(t.brake, clamp(-accel / 7), fraction)))
    let to4 = attack?.kind === 'rush' ? 1 : 0
    t.rush = lerp(t.rush, to4, fraction)
    let b = attack ?? hunt.last,
      x = b && (attack ? attack.elapsed - attack.wind : hunt.sinceStrike + b.active),
      T = b?.damaged && x >= 0 ? smoothStep(x / 0.08) * (1 - smoothStep((x - 0.08) / 0.39)) : 0,
      S = b && !b.damaged && x > 0 ? smoothStep(x / 0.21) * (1 - smoothStep((x - 0.21) / 0.38)) : 0,
      z = b?.kind === 'swipe' ? b.side : 0,
      P = b?.side ?? 1,
      fraction3 = 1 - Math.exp(-i * 24)
    ;((t.brace = lerp(t.brace, T, fraction3)),
      (t.reach = lerp(t.reach, S, fraction3)),
      (t.twist = z * t.reach * 0.17 + P * t.brace * 0.11))
    let M = attack ? smoothStep((x + 0.28) / 0.2) : 1 - smoothStep((hunt.sinceStrike ?? 1) / 0.19),
      distance = distanceBetween(player, boss),
      angle2 = Math.atan2(Math.sin(angle) * distance, Math.max(0.86, Math.cos(angle) * distance - 1.48)),
      A = Math.abs(angle) > 2.62 ? Math.sign(t.gaze || angle) * 0.87 : angle2,
      C = 1 - M * (attack?.kind === 'bite' ? 0.91 : 0.59),
      j = clamp(A * 0.94, -0.94, 0.94) * C
    t.gaze += clamp((j - t.gaze) * (1 - Math.exp(-i * 17.8)), -8.6 * i, 8.6 * i)
    let angle3 = Math.atan2(boss.y + 0.82 - 0.37 * t.crouch - player.y, Math.max(1.15, distance - 1.8))
    t.pitch = lerp(t.pitch, clamp(angle3 - 0.047, -0.2, 0.3) * (1 - M), fraction)
    let angle4 = boss.gait.breath ?? 0,
      _ = Math.sin(angle4) + 0.16 * Math.sin(angle4 * 2 - 0.7)
    return (
      (t.breath = (0.016 + 0.027 * effort) * _ * (1 - 0.72 * M)),
      o.update(p, t, clamp(A, -1.25, 1.25), _),
      t
    )
  }
  function s(i, p, gaze, h, pitch) {
    ;((t.gaze = gaze), (t.pitch = pitch))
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
  let fraction = clamp(e, 0, n.length - 1),
    t = Math.floor(fraction)
  return lerp(n[t], n[t + 1] ?? n[t], fraction - t)
}
function Sr(n, e, o, t) {
  let { motion, motionTime, gait, recovery } = n
  if ((e?.running && (motion = 'run'), motion === 'run' || motion === 'walk')) {
    let duration = t.get(motion).getClip().duration
    motionTime = (gait.phase % 1) * duration
  } else if (motion === 'leap' && !e) {
    let p = o === 3 ? 1.27 : 0.95
    motionTime = motionTime < 0.57 ? ((motionTime / 0.57) * 16) / 24 : (16 + 17 * clamp((motionTime - 0.57) / p)) / 24 + Math.max(0, motionTime - 0.57 - p)
  } else if (recovery && motion !== 'defeat' && motion !== 'roar') {
    let duration2 = t.get(motion).getClip().duration,
      fraction = clamp(recovery.time / recovery.duration)
    if (motion === 'tumble')
      motionTime =
        recovery.time < 0.39
          ? recovery.time
          : recovery.time < 1.86
            ? lerp(0.39, 2.65, (recovery.time - 0.39) / 1.47)
            : lerp(2.65, duration2, clamp((recovery.time - 1.86) / 0.74))
    else {
      let h = Math.min(recovery.clipTime, duration2),
        d = Math.min((duration2 - h) * 1.29, Math.max(0.14, recovery.duration - 0.045))
      ;((motionTime = lerp(h, duration2, clamp(recovery.time / Math.max(0.001, d)))),
        (motionTime >= duration2 - 0.075 || fraction > 0.94) && fraction > 0.15 && ((motion = 'idle'), (motionTime = recovery.time)))
    }
  }
  return {
    motion,
    time: motionTime,
  }
}
function Tr(n, e, o, fraction) {
  let { front, side, seat, id: i, origin } = n,
    l = e.lead < 0 ? 0.5 : 0,
    to2 = aa(front, side === (e.lead ?? 1)),
    d = (e.phase + l * fraction + 1 - lerp(Wc[i], to2, fraction)) % 1,
    g = lerp(0.59, 0.233, fraction),
    fraction2 = clamp((d - g) / (1 - g)),
    fraction3 = smoothStep(fraction2),
    f = Math.sin(Math.PI * fraction2) ** 1.44,
    y = (g * 0.5 - d + fraction3) / Math.max(0.8, e.step),
    v = fraction * f * Math.sin((fraction2 - 0.5) * Math.PI),
    u = y * e.forward + v * (front ? 0.44 : 0.55),
    yaw = e.turning * y,
    b = side * (front ? 0.409 : 0.389) + e.side * y,
    x = b * Math.cos(yaw) + origin * Math.sin(yaw) + f * side * 0.092,
    T = origin * Math.cos(yaw) - b * Math.sin(yaw) + clamp(u, -1.14, 1.14)
  return (
    o.set(x, seat + f * (front ? 0.218 + 0.438 * fraction : 0.178 + 0.371 * fraction), T),
    {
      angle: f * (0.46 + fraction * 0.5) * (0.58 + Math.cos(fraction2 * Math.PI)),
      yaw,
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
    maul = o ? null : Ha(t.spine, n.getObjectByName('Jaw')),
    a = xr(n),
    s = br(n, e),
    i = kr(n, o),
    p = Mr(t.legs),
    [l, h, d, g, m] = t.spine,
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    u = new Vector3(),
    w = new Vector3(),
    b = new Vector3(),
    x = !1,
    T = new Vector3(),
    from = 0,
    from2 = 0
  function P() {
    ;(maul?.restore(), i.restore(), s.restore(), a.restore(), x && t.restore(), (x = !1))
  }
  function V() {
    ;(P(), i.reset(), p.reset(), s.reset(), a.reset(), (from = from2 = 0))
    for (let leg of t.legs) ((leg.grounded = !1), (leg.previousStep = null))
  }
  function M(F, position2, C, j) {
    let cosine = Math.cos(position2.yaw),
      sine = Math.sin(position2.yaw)
    if (!C || j < 0.18) {
      F.grounded = !1
      return
    }
    F.grounded || (F.anchor.set(position2.x + cosine * vector3.x + sine * vector3.z, F.seat, position2.z - sine * vector3.x + cosine * vector3.z), (F.grounded = !0))
    let _ = F.anchor.x - position2.x,
      L = F.anchor.z - position2.z
    vector33.set(cosine * _ - sine * L, F.seat, sine * _ + cosine * L)
    let R = vector33.distanceTo(vector3),
      to2 = smoothStep((j - 0.18) / 0.59) * (1 - smoothStep((R - 0.18) / 0.57))
    vector3.lerp(vector33, to2)
  }
  function k(F, A, C) {
    let { boss, attack, player, path } = A,
      { gait, recovery } = boss,
      G = Uc.has(boss.motion) || boss.motion === 'lock12',
      clock = A.battle.clock,
      O = A.hunt && A.phase === 'fight' && !recovery?.interrupted,
      X = lr(boss, attack, path),
      Q = X == null ? 0 : Math.sin(Math.PI * clamp(X)),
      J = O ? A.hunt.last : null,
      Z = attack ? attack.elapsed - attack.wind : J ? J.active + A.hunt.sinceStrike : (recovery?.time ?? 0),
      B = attack?.key ?? J?.key ?? recovery?.move,
      K = Lc.has(B) && !recovery?.interrupted,
      oe = B === 'gold-claw' || B === 'hunt-swipe',
      ne =
        O && attack?.kind === 'pounce'
          ? yt(Z + attack.airTime, -0.34, -0.16, 0)
          : attack
            ? yt(Z, O ? -Math.min(0.73, attack.wind) : -0.73, -0.29, -0.076)
            : 0,
      D = attack || J || (recovery && !recovery.interrupted) ? yt(Z, -0.165, 0.045, 0.33) : 0,
      N = K ? yt(Z, -0.016, 0.116, 0.418) : 0,
      se = K ? yt(Z, 0.07, 0.247, 0.55) : 0,
      $ = O && (B === 'pounce' || B === 'hunt-pounce'),
      H = $ && attack ? yt(attack.elapsed / attack.lockAt, 0.21, 0.57, 0.84) : 0,
      ee = $ ? yt(Z, -0.033, 0.116, 0.33) : 0,
      ce = gait.weight * (1 - 0.79 * Math.max(H, ee)),
      ie = ce * gait.gallop,
      pe = ce - ie,
      angle = (gait.phase + (gait.lead < 0 ? 0.5 * gait.gallop : 0)) * TAU,
      cosine = Math.cos(angle - 0.38 * TAU),
      sine = Math.sin(angle + 0.13),
      cosine2 = Math.cos(angle - 0.14 * TAU),
      cosine3 = Math.cos(angle - 0.65 * TAU),
      ve = pe * Math.sin(angle * 2 - 0.43),
      lean = gait.lean,
      angle2 = angleDelta(boss.yaw, yawTowards(boss, player)),
      Oe = qc.has(C.motion) && !attack
    t.sample()
    let action = p.update(F, A, X),
      ye = O ? i.update(F, A, angle2) : null,
      Uo = A.integrated && A.phase === 'fight' && !G && !recovery?.interrupted,
      fraction = 1 - Math.exp(-F * 11)
    if (ye) ((from = ye.gaze), (from2 = ye.pitch))
    else if (Uo) {
      let Be = player.x - boss.x,
        pt = player.z - boss.z,
        he = Math.max(0.61, Be * Math.sin(boss.yaw) + pt * Math.cos(boss.yaw) - m.raw.z),
        Rt = Be * Math.cos(boss.yaw) - pt * Math.sin(boss.yaw) - m.raw.x
      T.set(0, 1, 0).applyQuaternion(m.orientation)
      let angle3 = Math.atan2(T.x, T.z),
        Ro = Math.abs(angle2) > 2.62 ? Math.sign(from || angle2) * 0.68 : Math.atan2(Rt, he),
        fraction2 = clamp(angleDelta(angle3, Ro), -0.96, 0.96),
        eo = attack?.flight ? 0.48 : 1 - 0.32 * D
      from = lerp(from, fraction2 * eo, fraction)
      let angle4 = Math.atan2(boss.y + m.raw.y - player.y - 1.36, Math.hypot(he, Rt))
      ;((from2 = lerp(from2, clamp(angle4 - 0.14, -0.24, 0.24) * eo, fraction)), i.track(F, A, from, fraction2, from2))
    } else
      ((from = lerp(from, clamp(angle2, -0.88, 0.88) * (Oe ? 0.74 : 0.52), fraction)),
        (from2 *= 1 - fraction),
        boss.impact?.age < 0.24 && A.phase === 'fight' && i.track(F, A, from, from, from2))
    let yn = ye ? ye.breath : Math.sin(clock * 2.91) * 0.018
    if (((x = !0), !G)) {
      let Be = 0.077 * ie * cosine,
        pt = Oe ? smoothStep(gait.weight) * 0.072 : 0,
        he = pe * 0.071 * Math.sin(angle + 0.64),
        Rt = ne * 0.108 - D * 0.135 + N * 0.086,
        Lo = (attack?.side ?? 1) * ne,
        ps = -cosine * ie * 0.102,
        Ro = ie * (0.181 * cosine - 0.026)
      ;(vector34.set(
        -lean * 0.072 - he * 0.76,
        -0.082 * ie * cosine2 - 0.038 * ve - 0.081 * ne - 0.102 * se - pt * 0.45,
        -Ro + 0.047 * D - 0.046 * ne,
      ),
        u.set(
          lean * 0.131 + he - 0.042 * Lo,
          -0.122 * ie * cosine3 + 0.037 * ve - 0.049 * ne - 0.074 * D - 0.09 * N + yn - pt,
          Ro - Rt + 0.083 * Q,
        ),
        ye &&
          ((vector34.y -= 0.169 * ye.crouch + 0.13 * ye.drive + 0.095 * ye.brake),
          (vector34.z += 0.1 * ye.brake - 0.048 * ye.drive),
          (u.y += 0.285 * H + 0.36 * ee),
          oe && (u.y += 0.226 * yt(Z, -0.09, 0.11, 0.36)),
          (B === 'vice' || B === 'hunt-bite') && (u.y += 0.094 * yt(Z, -0.13, 0, 0.17)),
          (u.y -= 0.271 * ye.crouch + 0.123 * ye.brake + 0.24 * ye.rush + 0.059 * ye.reach),
          (u.z += 0.063 * ye.crouch + 0.097 * ye.drive + 0.127 * ye.reach - 0.138 * ye.brace),
          (u.x -= ye.twist * 0.54)),
        (vector34.x += action.bank * 0.17 + action.side * 0.075),
        (vector34.z -= 0.067 * action.beat),
        (vector34.y -= action.weight * 0.115 + 0.094 * action.beat),
        (u.x += 0.046 * action.bank - 0.105 * action.side),
        (u.z += action.weight * 0.08),
        (u.y -= action.weight * 0.126 + 0.063 * action.beat))
      let Kt = !O && X != null ? pr(attack, X, vector34, u) : 0,
        recoil = boss.recoil,
        xn = recoil ? Math.sin(Math.PI * Math.sqrt(clamp(recoil.age / recoil.duration))) * recoil.strength : 0,
        bo = A.integrated && !(o && boss.impact) ? Math.max(xn, 0.33 * boss.flash) : 0
      ;((u.z -= Math.cos(angle2) * 0.158 * bo),
        (u.x -= Math.sin(angle2) * 0.158 * bo),
        (u.y -= 0.069 * bo),
        l.offset(
          vector34.x,
          vector34.y,
          vector34.z,
          -Be - 0.046 * ne + 0.055 * se + Kt * 0.64,
          -lean * 0.13 - 0.051 * sine * ie - action.bank * 0.175,
          0.06 * lean + 0.039 * pe * Math.sin(angle),
        ),
        h.offset(
          lerp(vector34.x, u.x, 0.32),
          lerp(vector34.y, u.y, 0.32) + ps,
          lerp(vector34.z, u.z, 0.32),
          -0.023 * ie * cosine + Kt,
          lean * 0.053,
          -0.04 * lean,
        ),
        d.offset(
          u.x,
          u.y,
          u.z,
          Be + 0.045 * ne + 0.095 * N + Kt - 0.108 * bo,
          from * 0.24 + 0.07 * lean - (ye?.twist ?? 0),
          -0.163 * lean - 0.061 * pe * Math.sin(angle) - 0.041 * Lo + action.side * 0.088,
        ))
      let fs = 0.061 * ie * cosine3 + 0.036 * D + 0.046 * N + 0.59 * Kt - 0.14 * bo,
        ds = 0.45 * ie * u.y,
        us = ye ? 0.145 * ye.crouch + 0.144 * ye.rush + 0.063 * ye.drive - 0.207 * H - 0.11 * ee : 0
      ;(g.offset(
        u.x + from * 0.11,
        u.y - ds - 0.055 * ie - us * 0.5,
        u.z + 0.041 * ie,
        fs,
        from * 0.51,
        -lean * 0.081,
      ),
        m.offset(
          u.x + from * 0.26,
          u.y - ds * 1.66 - 0.136 * ie - 0.049 * ne - 0.061 * N + 0.032 * Q - us,
          u.z + 0.078 * ie - 0.06 * from * from,
          fs - 0.033 * Q + 0.038 * ne + from2,
          from - (ye?.twist ?? 0),
          -0.063 * lean,
        ),
        A.grab?.grip && maul?.pose(A.grab))
      for (let leg of t.legs) {
        let { front, side, seat, paw } = leg,
          Si = front ? u : vector34
        if ((vector32.copy(Si), O)) {
          let Ze = ia(leg, vector3, A),
            grip = A.grab?.grip
          ;(grip && ((vector3.y = lerp(vector3.y, seat, grip)), (Ze.angle *= 1 - grip)),
            M(leg, boss, (Ze.contact || grip) && vector3.y < seat + 0.028, 1),
            p.step(leg, boss, vector3, Ze),
            (leg.previousStep ??= {
              goal: new Vector3(),
              angle: 0,
              yaw: 0,
            }),
            leg.previousStep.goal.copy(vector3),
            (leg.previousStep.angle = Ze.angle),
            (leg.previousStep.yaw = Ze.yaw),
            leg.solve(vector3, 1, Ze.angle, Ze.yaw, ie > 0.2 || attack?.flight, vector32))
          continue
        }
        vector3.copy(paw.raw)
        let Pi = front && ((oe && side > 0) || B === 'furrows'),
          fraction3 = smoothStep((vector3.y - seat - 0.03) / 0.25),
          to2 = Pi ? gait.weight * (1 - fraction3) : gait.weight,
          Bt = Tr(leg, gait, w, 0),
          wn = Tr(leg, gait, b, 1)
        vector3.lerp(w.lerp(b, gait.gallop), to2)
        let Gt = lerp(Bt.angle, wn.angle, gait.gallop),
          yaw = lerp(Bt.yaw, wn.yaw, gait.gallop),
          gs = gait.gallop > 0.5 ? wn.contact : Bt.contact,
          from3 = to2,
          po = X != null ? fr(leg, attack, X, vector3, vector32, l) : dr(leg, attack, vector3, to2)
        if (
          (po &&
            ((from3 = lerp(from3, 1, po.weight)),
            (Gt = lerp(Gt, po.angle, po.weight)),
            (yaw = lerp(yaw, po.yaw, po.weight)),
            (gs = !1)),
          !A.hunt && oe && front && side === 1 && ((vector3.z += D * 0.135), (vector3.x -= D * 0.106)),
          !A.hunt && oe && !(front && side === 1))
        ) {
          let Ze = front ? -0.14 : side > 0 ? 0.056 : 0.155,
            fraction4 = clamp((Z + 0.34 - Ze) / 0.39),
            sine2 = Math.sin(fraction4 * Math.PI)
          ;((vector3.y += sine2 * 0.23),
            (vector3.z += 0.32 * Math.sin(TAU * (fraction4 - 0.5))),
            (from3 = Math.max(from3, sine2)),
            (Gt = 0.42 * sine2))
        }
        if (B === 'overrun' && attack && Z >= 0) {
          let Ze = smoothStep((Z - (front ? 0.015 : 0.16)) / (front ? 0.198 : 0.22))
          ;((vector3.z += (front ? 0.13 : -0.157) * Math.sin(Math.PI * Ze)),
            front || (vector3.y += 0.123 * Math.sin(Math.PI * Ze) ** 2))
        }
        let Vi = gs && to2 > 0.18 && vector3.y < seat + 0.051
        if (
          (M(leg, boss, Vi, to2),
          boss.y < 0.2 && vector3.y < seat - 0.002 && (vector3.y = seat),
          from3 < 0.001 && !action.weight && vector3.distanceToSquared(paw.raw) < 1e-6 && vector32.lengthSq() < 1e-5)
        )
          continue
        let to3 = leg.previousStep ? 1 - smoothStep((attack?.elapsed ?? recovery?.time ?? A.endAge) / 0.16) : 0
        if (
          (to3 > 0
            ? (vector3.lerp(leg.previousStep.goal, to3),
              (from3 = lerp(from3, 1, to3)),
              (Gt = lerp(Gt, leg.previousStep.angle, to3)),
              (yaw = lerp(yaw, leg.previousStep.yaw, to3)))
            : (leg.previousStep = null),
          action.weight)
        ) {
          ;((Bt.angle = Gt), (Bt.yaw = yaw))
          let Ze = p.step(leg, boss, vector3, Bt)
          ;((from3 = lerp(from3, 1, Ze)), (Gt = Bt.angle), (yaw = Bt.yaw))
        }
        leg.solve(vector3, from3, Gt, yaw, ie > 0.2 && !to3, vector32)
      }
    }
    if (
      (((!O && C.motion === 'pounce') || (C.motion === 'leap' && !attack)) &&
        (t.base.node.position.z += Gc(C.time * 24)),
      C.motion === 'tumble')
    ) {
      let Be = C.time * 24,
        pt = Be < 64 ? zr(Rc, Be) : zr(Bc, Be - 64)
      t.base.node.position.y += pt + 0.095 * yt(Be, 6.6, 8.4, 12.8) + 0.035 * yt(Be, 64, 68, 72)
    }
    if (recovery?.drop) {
      let Be = clamp(Math.sqrt((2 * recovery.drop) / 22), 0.16, 0.52),
        pt = 1 - clamp(recovery.time / Be) ** 2
      t.base.node.position.y += recovery.drop * pt
    }
    ;(n.updateMatrixWorld(!0), s.update(F, A), a.update(F, A))
  }
  return {
    restore: P,
    reset: V,
    update: k,
    maul,
  }
}
var En = new Set(['idle', 'walk', 'run'])
function Dc(n, e) {
  let map = new Map()
  for (let t of ['claw', 'pounce', 'lock02']) {
    let clip = e.get(t).getClip(),
      a = clip.tracks.filter((track) => !track.name.startsWith('Lock_'))
    map.set(t, n.clipAction(new Os(t, clip.duration, a)))
  }
  return (
    map.set('clawRight', n.clipAction(Ar(map.get('claw').getClip()))),
    map.set('counteredRight', n.clipAction(Ar(e.get('countered').getClip()))),
    map
  )
}
function Ar(n) {
  let e = n.clone()
  for (let track of e.tracks) {
    if (/^(Silk|Thread|Tail)_/.test(track.name)) continue
    track.name = track.name.replace(/(_[FH]?)([LR])\./, (r, a, s) => a + (s === 'L' ? 'R.' : 'L.'))
    let t = track.values
    if (track.name.endsWith('.position')) for (let r = 0; r < t.length; r += 3) t[r] *= -1
    else if (track.name.endsWith('.quaternion'))
      for (let r = 0; r < t.length; r += 4) ((t[r + 1] *= -1), (t[r + 2] *= -1))
  }
  return e
}
function Ec() {
  let uint8Array = new Uint8Array(65536)
  for (let index = 0; index < 16384; index++) {
    let a = ((index % 128) + 0.5) / 128 - 0.5,
      s = (Math.floor(index / 128) + 0.5) / 128 - 0.5,
      i = Math.hypot(a, s) * 0.51,
      angle = Math.atan2(s, a),
      l = 0.7 + 0.18 * Math.cos(angle * 7) + 0.12 * Math.cos(angle * 23),
      h = Math.exp(-(((i - 0.114) / 0.006) ** 2)),
      d = Math.exp(-Math.max(0, i - 0.114) * 33) * l,
      g = ze.smoothstep(i, 0.104, 0.113)
    uint8Array.set([255, 90 + 125 * h, 12 + 97 * h, Math.min(255, (255 * h + 127 * d) * g)], index * 4)
  }
  let dataTexture = new DataTexture(uint8Array, 128, 128)
  ;((dataTexture.magFilter = vt), (dataTexture.minFilter = Dt), (dataTexture.generateMipmaps = !0), (dataTexture.needsUpdate = !0))
  let sprite = new Sprite(
    new SpriteMaterial({
      map: dataTexture,
      transparent: !0,
      blending: De,
      depthWrite: !1,
      color: new Color(2.65, 2.34, 1.67),
    }),
  )
  return (sprite.scale.setScalar(0.51), sprite)
}
async function Vr(n = new Js(), e = !1) {
  let [{ scene, animations }, r] = await Promise.all([
      zo('app/bosses/lion/lion', n),
      e ? zo('app/bosses/lion/base', n) : null,
    ]),
    objectByName = scene.getObjectByName('Eclipse'),
    s
  scene.traverse((mesh) => {
    if (
      mesh.isSkinnedMesh &&
      ((mesh.frustumCulled = !1),
      (mesh.castShadow = mesh.receiveShadow = !0),
      mesh.material.name === 'Sable'
        ? (mesh.material.color.setRGB(1.74, 1.81, 2.03),
          (mesh.material.roughness = 0.52),
          (mesh.material.onBeforeCompile = (material) => {
            material.fragmentShader = material.fragmentShader.replace(
              '#include <opaque_fragment>',
              `
          float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
          vec3 sheen = mix(vec3(.029,.045,.086),vec3(.238,.112,.043),smoothstep(-.6,.83,normal.y-normal.x*.64));
          outgoingLight += sheen * edge + vec3(.004,.003,.004);
          #include <opaque_fragment>
        `,
            )
          }))
        : (mesh.material.name === 'Gold' || mesh.material.name === 'Silk') &&
          (mesh.material.name === 'Silk' && (s = mesh),
          mesh.material.color.multiplyScalar(1.26),
          mesh.material.emissive.setRGB(0.098, 0.041, 0.004)),
      mesh.material.name === 'Eclipse' || mesh.material.name === 'Eye')
    ) {
      let vertexColors = mesh.material.name === 'Eye',
        color = vertexColors ? new Color(2.2, 1.9, 1.6) : new Color(591114)
      ;(mesh.material.dispose(),
        (mesh.material = new MeshBasicMaterial({
          name: mesh.material.name,
          color,
          vertexColors,
          side: be,
        })))
    }
  })
  let i = Ec()
  objectByName.add(i)
  let p = r && ir(scene, r),
    l = Pr(scene, animations, !!p),
    grip = p?.grip ?? l.maul.grip,
    d = animations.find((animation) => animation.name === 'lock10')
  d.tracks = d.tracks.filter((track) => track.name !== 'Root.quaternion')
  let g = new go(scene),
    map = new Map(animations.map((animation) => [animation.name, g.clipAction(animation)])),
    c = Dc(g, map),
    f = Array.from(
      {
        length: 48,
      },
      (M, k) => scene.getObjectByName('Lock_' + String(k + 1).padStart(2, '0')),
    ),
    map2 = new Map(),
    v,
    u,
    w,
    b,
    x
  function T(M) {
    let k = f[M - 1]
    !k || map2.has(k) || (map2.set(k, k.scale.clone()), k.scale.setScalar(1e-4))
  }
  function S() {
    for (let [M, k] of map2) M.scale.copy(k)
  }
  function z() {
    ;(p?.reset(),
      l.reset(),
      S(),
      map2.clear(),
      g.stopAllAction(),
      (u = v = void 0),
      (i.material.rotation = 0),
      P(0))
  }
  function P(M, motion = 'idle', time, A) {
    if (((s.visible = !A?.profile || map2.size < f.length), p && (A?.phase === 'victory' || motion === 'defeat'))) {
      ;((x = A?.phase === 'victory' ? Math.max(A.endAge, time ?? 0) : (time ?? x + M)), p.collapse(x, A))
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
          ? Sr(A.boss, A.attack, A.path, map)
          : {
              motion,
              time,
            }
    ;((motion = C.motion), (time = C.time))
    let j = A?.hunt && (A.attack ?? A.hunt.last),
      W = j?.side < 0 && (motion === 'claw' || motion === 'countered'),
      _ = (j && c.get(W ? motion + 'Right' : motion)) || map.get(motion) || map.get('idle')
    v !== _ &&
      (u?.stop(),
      (u = v),
      (v = _.reset().setEffectiveWeight(1).play()),
      (v.paused = !0),
      (w = u ? 0 : 1),
      (b = 0))
    let duration = v.getClip().duration
    if (((b = Math.max(0, time ?? b + M)), (v.time = En.has(v.getClip().name) ? b % duration : Math.min(b, duration)), u)) {
      let clip = u.getClip()
      u.time = En.has(clip.name) ? (u.time + M) % clip.duration : Math.min(u.time + M, clip.duration)
      let G = motion === 'idle' ? 0.26 : motion === 'tumble' ? 0.1 : En.has(clip.name) ? 0.166 : 0.154
      w = Math.min(1, w + M / G)
      let Y = ze.smoothstep(w, 0, 1)
      ;(u.setEffectiveWeight(1 - Y), v.setEffectiveWeight(Y), w === 1 && (u.stop(), (u = void 0)))
    }
    g.update(0)
    for (let [R, G] of map2) (G.copy(R.scale), R.scale.setScalar(1e-4))
    ;(A && l.update(M, A, C),
      p?.update(M, A, motion, b),
      p || (A || scene.updateMatrixWorld(!0), l.maul.track()),
      (i.material.rotation += M * 0.38))
  }
  function V() {
    ;(p?.dispose(),
      l.reset(),
      g.stopAllAction(),
      g.uncacheRoot(scene),
      scene.traverse((mesh) => {
        mesh.isSkinnedMesh && (mesh.geometry.dispose(), mesh.material.dispose(), mesh.skeleton.dispose())
      }),
      i.material.map.dispose(),
      i.material.dispose())
  }
  return (
    P(0),
    {
      root: scene,
      orb: objectByName,
      grip,
      update: P,
      spend: T,
      reset: z,
      dispose: V,
      runClip: map.get('run').getClip(),
    }
  )
}
function Cr(n) {
  let shade = n?.shade
  return shade
    ? {
        heat: ze.smoothstep(n.elapsed - n.wind, -0.45, 0.06),
        reaches: (o) => !Xt(shade, o) && !Xt(n.cover, o),
      }
    : null
}
var On = (n) => !!((n?.key === 'totality' || n?.flood) && n.resolved)
function Fr(n, e) {
  if (n.profile && n.phase === 'exposed') return 0.62
  let { attack } = n
  if (attack?.key === 'black-noon' || attack?.key === 'duskfall') return 0.93
  if (On(attack)) return 0.52
  let t = n.phase === 'fight' && (!n.hunt || n.integrated) ? 0.19 : 0
  return Math.max(t + e * 0.6, attack?.resolved && Oa(attack) ? 0.54 : 0)
}
var Yn = shaderSource2,
  ln = 144,
  _r = 64,
  Oc = ({ radius }) =>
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
    if(dot(ground,ground)>${(radius + 0.6) ** 2}){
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
  fragmentShader3 = `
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
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new ge(2, 2)
  ;(instancedBufferGeometry.setIndex(geometry.index), instancedBufferGeometry.setAttribute('position', geometry.attributes.position))
  function r(y) {
    let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(_r * 4), 4, !1, ln)
    return (instancedBufferGeometry.setAttribute(y, instancedBufferAttribute.setUsage(Re)), instancedBufferAttribute)
  }
  let a = r('origin'),
    s = r('bounds'),
    i = r('state'),
    mesh = new Mesh(
      instancedBufferGeometry,
      new ShaderMaterial({
        uniforms: {
          arenaRadius: {
            value: e.radius,
          },
        },
        vertexShader: Oc(e),
        fragmentShader: fragmentShader3,
        transparent: !0,
        blending: De,
        depthWrite: !1,
        side: be,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = 'Lion \xB7 fire showers'),
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    (mesh.renderOrder = 6),
    n.add(mesh))
  let l,
    born = 0,
    d = 0,
    edge = 0,
    set = new Set(),
    c = []
  function f(y, v, u, w, b, x) {
    if (d >= _r) return
    let { x: T, z: S, yaw = 0 } = y
    ;(a.setXYZW(d, T, S, Math.sin(yaw), Math.cos(yaw)),
      y.shape === 'arc'
        ? s.setXYZW(d, y.outer, y.inner ?? 0, y.arc ?? Math.PI, x)
        : s.setXYZW(d, y.width, y.length, 0, x),
      i.setXYZW(d, v, u, w, b),
      d++)
  }
  return {
    begin(y, v) {
      ;(v < born && (c.length = 0), (v < born || l !== y) && set.clear(), (l = y), (born = v), (edge = d = 0))
    },
    add(y, kind, u) {
      let power = kind === 1 ? 0.29 : Math.min(1.37, 0.51 + u * 0.27)
      ;(f(y, kind, l.id, l.elapsed, -Math.min(2.4, u), edge),
        y.active &&
          !set.has(edge) &&
          (set.add(edge),
          c.push({
            zone: {
              ...y,
            },
            kind,
            id: l.id,
            born,
            power,
            edge,
          })),
        edge++)
    },
    flush() {
      for (; c.length && born - c[0].born > 0.89;) c.shift()
      for (let y of c) f(y.zone, y.kind, y.id, born - y.born, y.power, y.edge)
      ;((mesh.visible = d > 0),
        (instancedBufferGeometry.instanceCount = d * ln),
        d && (a.needsUpdate = s.needsUpdate = i.needsUpdate = !0))
    },
  }
}
var vertexShader3 = vertexSource3,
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
  Nc = ({ radius }) =>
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
    if(dot(floorPoint,floorPoint)>${(radius + 0.024) ** 2}) discard;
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
  Qc = ({ radius }) =>
    qr +
    `
  void main() {
    if(dot(floorPoint,floorPoint)>${(radius + 0.024) ** 2}) discard;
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
function Ir(n, e, uniforms, t) {
  let r = t ? 64 : 32,
    instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new ge(2, 2, t ? 112 : 1, t ? 8 : 1)
  instancedBufferGeometry.setIndex(geometry.index)
  for (let h of ['position', 'uv']) instancedBufferGeometry.setAttribute(h, geometry.attributes[h])
  let i = ['origin', 'bounds', 'state'].map((h) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(r * 4), 4)
      return (instancedBufferAttribute.setUsage(Re), instancedBufferGeometry.setAttribute(h, instancedBufferAttribute), instancedBufferAttribute)
    }),
    mesh = new Mesh(
      instancedBufferGeometry,
      new ShaderMaterial({
        uniforms,
        defines: t
          ? {
              WALL: 1,
            }
          : {},
        vertexShader: vertexShader3,
        fragmentShader: t ? Qc(e) : Nc(e),
        transparent: !0,
        side: be,
        depthWrite: !1,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = t ? 'Lion \xB7 moving edges' : 'Lion \xB7 threat outlines'),
    (mesh.renderOrder = t ? 5 : 3),
    (mesh.frustumCulled = !1),
    n.add(mesh))
  let instanceCount = 0
  return {
    add(h, d, g = 0, m = 0) {
      let { x: c, z: f, yaw = 0, active = !1 } = h
      ;(i[0].setXYZW(instanceCount, c, f, Math.sin(yaw), Math.cos(yaw)),
        h.shape === 'arc'
          ? i[1].setXYZW(instanceCount, h.outer, h.inner ?? 0, h.arc ?? Math.PI, 0)
          : i[1].setXYZW(instanceCount, h.width, h.length, 0, m),
        i[2].setXYZW(instanceCount, d, Number(active), g, 0),
        instanceCount++)
    },
    flush() {
      if (((instancedBufferGeometry.instanceCount = instanceCount), (mesh.visible = instanceCount > 0), instanceCount)) for (let h of i) h.needsUpdate = !0
      instanceCount = 0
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
  map3 = new Map([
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
function Nn({ radius }, e, o) {
  if (e.sunMarks)
    for (let sunMark of e.sunMarks) {
      let a = la(sunMark, e.elapsed)
      a && o(a)
    }
  if (e.zones) {
    if (e.key === 'fault-line') {
      let r = 0
      for (; r < e.zones.length;) {
        let zone = e.zones[r],
          s = r + 1
        for (; s < e.zones.length && e.zones[s].active === zone.active;) s++
        let { x: i, z: p, yaw, width, kind, shape, active } = zone
        ;(o({
          x: i,
          z: p,
          yaw,
          width,
          kind,
          shape,
          active,
          length: zone.length * (s - r),
        }),
          (r = s))
      }
      return
    }
    for (let zone2 of e.zones) zone2.kind !== 'flood' && o(zone2)
    return
  }
  let resolved = e.resolved
  if (e.track) {
    if (
      (o({
        ...e.track,
        shape: 'strip',
        width: e.reach,
        kind: 'high',
        active: resolved,
      }),
      e.key === 'black-noon' && !resolved)
    ) {
      let { x: r, z: a, yaw: yaw2 } = e.track,
        i = e.wave ?? -4
      o({
        x: r + Math.sin(yaw2) * i - Math.cos(yaw2) * radius * 2,
        z: a + Math.cos(yaw2) * i + Math.sin(yaw2) * radius * 2,
        yaw: yaw2 + Math.PI / 2,
        length: radius * 4,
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
      active: resolved,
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
    let { key } = d,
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
      f >= 3 || (key === 'scissors' && m.shape === 'arc'))
    )
      return
    let v = m.shape === 'arc',
      u = map3.get(key),
      w = Math.max(1.48, u ?? 0),
      b = m.active ? 1 : 0.19 + 0.81 * o.progress.value,
      x = y ? (key === 'tail-scythe' ? 0.38 : To.height) : Math.max(1.08, w * b)
    ;(a.add(m, f, x),
      !(key === 'fracture' && !m.active && !y) &&
        (v || u || y
          ? (r.add(m, f, x),
            key === 'halo' &&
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
  $c = new Color(1, 0.245, 0.026),
  Jc = new Color(0.427, 0.079, 1),
  Kc = new Color(0.058, 0.65, 1),
  e0 = new Color(1, 0.054, 0.093),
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
var vertexShader4 = vertexSource4,
  fragmentShader4 =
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
function i0(n, uniforms) {
  let geometry = new ge(2, 2, 46, 1),
    instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(geometry.index),
    instancedBufferGeometry.setAttribute('position', geometry.attributes.position),
    instancedBufferGeometry.setAttribute('uv', geometry.attributes.uv),
    (instancedBufferGeometry.instanceCount = 18))
  let shaderMaterial = new ShaderMaterial({
      uniforms,
      vertexShader: vertexShader4,
      fragmentShader: fragmentShader4,
      transparent: !0,
      depthWrite: !1,
      side: be,
      forceSinglePass: !0,
      toneMapped: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return ((mesh.name = 'Solar prominences'), (mesh.frustumCulled = !1), (mesh.renderOrder = 5), n.add(mesh), mesh)
}
function c0(n, uniforms) {
  let shaderMaterial = new ShaderMaterial({
      uniforms,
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
    mesh = new Mesh(new ge(2, 2), shaderMaterial)
  return ((mesh.name = 'Crown eclipse'), (mesh.renderOrder = 6), n.add(mesh), mesh)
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
        value: new Vector3(),
      },
      crest: {
        value: new Vector3(),
      },
      forward: {
        value: new Vector3(),
      },
      hue: {
        value: new Color(),
      },
    },
    t = i0(n, o),
    r = c0(n, o),
    color = new Color(0.27, 0.099, 0.011),
    pointLight = new PointLight(16754762, 0, 8, 2),
    objectByName = e.root.getObjectByName('Chest'),
    p = e.root
      .getObjectsByProperty('isSkinnedMesh', !0)
      .filter((h) => ['Inlay', 'Gold', 'Silk'].includes(h.material.name))
      .map((h) => ({
        material: h.material,
        base: h.material.emissive.clone(),
        power: h.material.name === 'Silk' ? 2.6 : h.material.name === 'Inlay' ? 1.36 : 0.23,
      })),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  return (
    n.add(pointLight),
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
          (matches ? 0.64 : 1)
      ;((t.visible = v > 0.015), (r.visible = t.visible && e.orb.visible))
      for (let { material, base, power } of p)
        (material.emissive.copy(base),
          g &&
            material.emissive
              .copy(_o(g.key))
              .multiplyScalar(v * power)
              .add(base),
          h.profile && material.name === 'Silk' && material.emissive.add(color))
      if (((pointLight.intensity = 0), h.profile && h.phase === 'exposed'))
        return (
          pointLight.position.set(h.sun.x, 0.94, h.sun.z),
          pointLight.color.setHex(16757829),
          (pointLight.intensity = matches ? 4 : 4 + 0.45 * Math.sin(4 * h.time)),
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
        u.shoulder.value.setFromMatrixPosition(objectByName.matrixWorld),
        u.crest.value.setFromMatrixPosition(e.orb.matrixWorld),
        r.position.copy(u.crest.value),
        r.quaternion.copy(d.quaternion),
        r.scale.setScalar(0.84 + 0.89 * v + 0.8 * c),
        pointLight.position.copy(u.crest.value).addScaledVector(u.forward.value, -0.72),
        (pointLight.position.y += 0.67),
        pointLight.color.copy(u.hue.value),
        (pointLight.intensity = v * v * (f ? 33 : 16)),
        v
      )
    }
  )
}
var l0 = vertexSource5,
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
    geometry = new ge(2, 2),
    instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(geometry.index), instancedBufferGeometry.setAttribute('position', geometry.attributes.position))
  let s = ['blast', 'tint', 'fan'].map((g) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(e * 4), 4, !1, t)
      return (instancedBufferGeometry.setAttribute(g, instancedBufferAttribute.setUsage(Re)), instancedBufferAttribute)
    }),
    [i, p, l] = s,
    shaderMaterial = new ShaderMaterial({
      defines: {
        BURST_COUNT: t + '.0',
      },
      vertexShader: l0,
      fragmentShader: p0,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return (
    (mesh.frustumCulled = !1),
    (mesh.name = 'Solar ejecta'),
    (mesh.visible = !1),
    (mesh.renderOrder = 6),
    n.add(mesh),
    (g) => {
      let m = 0
      for (let position2 of g)
        position2.age >= 1.24 ||
          position2.age < 0 ||
          (i.setXYZW(m, position2.x, position2.y, position2.z, position2.size),
          p.setXYZW(m, position2.hue.r, position2.hue.g, position2.hue.b, position2.vertical),
          l.setXYZW(m++, position2.age, position2.yaw, position2.seed, position2.angle))
      if (((instancedBufferGeometry.instanceCount = m * t), (mesh.visible = m > 0), m)) for (let c of s) c.needsUpdate = !0
    }
  )
}
function Xe(n, e, o, t, r) {
  let instancedMesh = new InstancedMesh(o, t, r)
  return (
    (instancedMesh.name = e),
    instancedMesh.instanceMatrix.setUsage(Re),
    instancedMesh.setColorAt(0, new Color()),
    instancedMesh.instanceColor.setUsage(Re),
    (instancedMesh.frustumCulled = !1),
    (instancedMesh.count = 0),
    (instancedMesh.visible = !1),
    n.add(instancedMesh),
    instancedMesh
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
  for (let index = 0; index < o; index++) {
    let angle = ((index + 0.36 * e()) * TAU) / o,
      d = 0.38 + e() * 0.17,
      g = Math.sin(angle) * d,
      m = Math.cos(angle) * d,
      c = 0.84 + e() * 0.12
    ;(a.push([g * c, 0, m * c]),
      s.push([g, -0.026 - e() * 0.054, m]),
      i.push([g * (0.82 + 0.31 * e()), -0.11 - 0.34 * e(), m * (0.84 + 0.25 * e())]),
      p.push([g * 0.71, -1.55, m * 0.79]))
  }
  for (let index2 = 0; index2 < o; index2++) {
    let h = (index2 + 1) % o
    ;(t.stone([[0, 0, 0], a[index2], a[h]], 0.97, r),
      t.stone([a[index2], s[index2], s[h], a[h]], 0.61 + e() * 0.42, r),
      t.stone([s[index2], i[index2], s[h]], 0.39 + e() * 0.23, r),
      t.stone([s[h], i[index2], i[h]], 0.24 + e() * 0.32, r),
      t.stone([i[index2], p[index2], p[h], i[h]], 0.12 + 0.12 * e(), r))
  }
  return t.geometry()
}
function Hn(n, e) {
  let o =
    e.paving(n)?.clone() ??
    new MeshStandardMaterial({
      vertexColors: !0,
      roughness: 0.57,
    })
  return (
    (o.flatShading = !0),
    (o.onBeforeCompile = (material) => {
      let r = `varying vec3 slabPoint, heat;
`
      ;((material.vertexShader =
        r +
        material.vertexShader.replace(
          '#include <color_vertex>',
          `
      vColor = vec4(color, 1.);
      slabPoint = position;
      heat = instanceColor;
    `,
        )),
        (material.fragmentShader =
          r +
          material.fragmentShader.replace(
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
  for (let index = 0; index < Qn; index++) {
    let angle = ((index + n() * 0.62) * TAU) / Qn,
      r = n() > 0.4,
      reach = 1.57 + 0.72 * n(),
      delay = 0.04 + 0.076 * n(),
      yaw = angle + 0.54 * (n() - 0.5),
      width = 0.56 + 0.45 * n()
    ;(e.push({
      angle,
      yaw,
      reach,
      delay,
      width,
      variant: index % jo,
      depth: 0.91 + 0.53 * n(),
      height: (r ? 0.52 : 0.2) + n() * 0.49,
      tilt: 0.32 + 0.49 * n(),
      roll: 0.47 * (n() - 0.5),
      speed: 0.145 + n() * 0.14,
      settle: 0.73 + 0.31 * n(),
    }),
      r &&
        e.push({
          angle: angle + 0.17,
          yaw: yaw + 0.39,
          reach: reach + 0.6,
          delay: delay + 0.04,
          width: width * 0.46,
          variant: (index + 1) % jo,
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
  let { radius, surfaces } = e,
    a = seededRandom(7127),
    s = Hn(n, e),
    uint16Array = new Uint16Array(jo),
    p = Array.from(
      {
        length: jo,
      },
      (g, m) => {
        let mesh = Xe(n, 'Fractured paving', Zn(surfaces, a, 5 + m), s, o * Math.ceil(Qn / jo) * 2)
        return ((mesh.castShadow = mesh.receiveShadow = !0), mesh)
      },
    ),
    l = Array.from(
      {
        length: o,
      },
      () => f0(a),
    ),
    object3D = new Object3D(),
    color = new Color()
  return function (m) {
    uint16Array.fill(0)
    for (let [c, position2] of m.entries())
      if (!(position2.stone !== !0 || !(position2.age >= 0 && position2.age < 1.42)))
        for (let y of l[c]) {
          let v = position2.age - y.delay
          if (v <= 0) continue
          let u = 1 - smoothStep((position2.age - y.settle) / (1.42 - y.settle)),
            w = u * easeOutCubic(v / y.speed) * (1 - 0.18 * smoothStep((v - y.speed) / 0.19)),
            angle = y.angle + position2.yaw,
            x = Math.min(y.height * position2.size, 1.03 - 0.17 * position2.size * y.depth * y.tilt),
            T = x * y.tilt * 0.56,
            fraction = clamp(y.reach * Math.sqrt(position2.size), 1.45, 3 - T),
            sine = Math.sin(angle),
            cosine = Math.cos(angle),
            V = position2.x + sine * fraction,
            M = position2.z + cosine * fraction,
            k = smoothStep((v + 0.04) / 0.072) * u * (0.26 + 1.17 * Math.exp(-3.2 * v))
          if ((color.copy(position2.hue).multiplyScalar(k), Math.hypot(V, M) > radius - T - 0.61 * y.depth * position2.size)) continue
          ;(object3D.position.set(V + sine * T * w, -0.045 + x * w, M + cosine * T * w),
            object3D.rotation.set(y.tilt * w, y.yaw + position2.yaw, y.roll * w, 'YXZ'),
            object3D.scale.set(y.width * position2.size, Math.max(0.49, x), y.depth * position2.size),
            object3D.updateMatrix())
          let F = p[y.variant],
            A = uint16Array[y.variant]++
          ;(F.setMatrixAt(A, object3D.matrix), F.setColorAt(A, color))
        }
    for (let [c, f] of p.entries()) Ce(f, uint16Array[c])
  }
}
var d0 = new Set(['thunderhead', 'molt', 'fracture']),
  u0 = new Set(['fault-line', 'stone-skip', 'black-rain', 'sunspots', 'duskfall']),
  h0 = new Set(['skewer', 'falling-leaf', 'false-moon', 'needles-eye']),
  dn = 24
function Dr(n, e) {
  let { innerRing, outerRing, radius } = e,
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = seededRandom(8241),
    i = Br(n, dn, matches),
    p = Gr(n, e, dn),
    l = Array.from(
      {
        length: dn,
      },
      () => ({
        age: 10,
      }),
    ),
    impulse2 = {
      center: new Vector3(),
      age: 2,
      strength: 0,
    },
    pointLight = new PointLight(16747317, 0, 11, 2)
  n.add(pointLight)
  let g = 0,
    m,
    c = 0
  function f(T, S, z, P, strength, vertical, yaw, angle, stone = !1, C = 0) {
    let j = l[g++ % dn]
    if (
      (Object.assign(j, {
        x: T,
        y: S,
        z,
        age: -C,
        size: strength * (matches ? 0.71 : 1),
        hue: _o(P),
        seed: s() * 64,
        vertical,
        yaw,
        angle,
        stone,
      }),
      C || strength < 0.42)
    )
      return
    ;(impulse2.age > 0.21 || impulse2.strength < strength) && (impulse2.center.set(T, S + 0.43, z), (impulse2.age = 0), (impulse2.strength = strength))
    let intensity = 96 * strength * strength * (matches ? 0.23 : 1)
    pointLight.intensity < intensity && (pointLight.position.set(T, S + 1.16, z), pointLight.color.copy(j.hue), (pointLight.intensity = intensity))
  }
  function y(T, S, z, P, V) {
    for (let index = 0; index < P; index++) {
      let k = (index * TAU) / P,
        position2 = st(S, k, z)
      distanceBetween(Ke, position2) > radius ||
        f(position2.x, 0.08, position2.z, T, 0.49, 0.64, k + (V ? Math.PI : 0), 1.19, !1, 0.056 * (index % 3))
    }
  }
  function v(T) {
    let shade = T.shade
    for (let index = 0; index < 6; index++) {
      let P = index * 2.4,
        V = shade.width + P * shade.flare + 0.61
      for (let M of [-1, 1]) {
        let position2 = st(shade, shade.yaw, P, M * V)
        if (distanceBetween(Ke, position2) > radius || Xt(T.cover, position2)) continue
        let distance = distanceBetween(T.gate, position2),
          A = (2 * distance) / (Fo + Math.sqrt(Math.max(0, Fo ** 2 - 4 * pn * distance)))
        f(position2.x, 0.095, position2.z, 'totality', 0.45, 0.23, shade.yaw + M * 0.86, 1.36, !1, A)
      }
    }
  }
  function u(T, position2) {
    if (!T || u0.has(T.key)) return
    if (T.shade) return v(T)
    if (T.key === 'halo') return y(T.key, Ke, (innerRing + outerRing) * 0.5, 16, !1)
    if (T.key === 'high-water') return y(T.key, Ke, radius - 0.49, 16, !0)
    if (h0.has(T.key)) {
      let C = T.key === 'false-moon'
      return f(T.target.x, 0.091, T.target.z, T.key, C ? 1.31 : 0.88, C ? 0.12 : 0.79, T.direction, TAU, C)
    }
    let angle = fn(T, position2),
      P = $t.has(T.key),
      V = d0.has(T.key),
      M = T.hunting ? 0.57 : P ? 1.23 : V ? 0.95 : In(T) ? 0.59 : 0.72,
      k = P ? 0.87 : In(T) ? 2.26 : 1.27,
      F = position2.x + Math.sin(angle) * k,
      A = position2.z + Math.cos(angle) * k
    if (
      (f(F, 0.085, A, T.key, M, P ? 0.04 : V ? 0.49 : 0.21, angle, P || V ? TAU : 2.34, P && !T.hunting),
      T.key === 'thunderhead' || T.key === 'last-breath')
    ) {
      let C = T.key === 'thunderhead' ? 6 : 4
      for (let index = 1; index <= C; index++) {
        let W = index * 2.5,
          position3 = st(T.origin, angle, W, (index % 2 ? 1 : -1) * W * 0.14)
        if (distanceBetween(Ke, position3) > radius) break
        let _ = T.key === 'thunderhead' ? (W / T.reach) * T.active : index * 0.087
        f(position3.x, 0.1, position3.z, T.key, 0.53, 0.81, angle, 2.4, !1, _)
      }
    }
  }
  function w(T, position2, z, P, V) {
    f(position2.x, position2.y + 0.075, position2.z, T.key, P, 0.06, z, 1.95, V)
  }
  function b(T, S) {
    let attack = S.attack
    ;((impulse2.age += T), (pointLight.intensity *= Math.exp(-12 * T)))
    for (let P of l) P.age < 1.5 && (P.age += T)
    if ((attack !== m && ((c = 0), (m = attack)), attack?.key === 'fault-line' && attack.live)) {
      let P = attack.length / attack.count
      for (; c < attack.count && c <= attack.progress * (attack.count + 2);) {
        let position2 = st(attack.origin, attack.direction, (c++ + 0.5) * P)
        distanceBetween(Ke, position2) <= radius && f(position2.x, 0.08, position2.z, 'fault-line', 0.51, 0.46, attack.direction, TAU)
      }
    }
    if (
      (attack?.key === 'stone-skip' &&
        attack.live &&
        attack.objects.length > 1 &&
        c === 0 &&
        (c++, f(attack.end.x, 0.09, attack.end.z, 'stone-skip', 1.05, 0.28, attack.direction, 2.42, !0)),
      attack?.key === 'duskfall' &&
        attack.live &&
        attack.ceiling <= 0.121 &&
        c === 0 &&
        (c++, y(attack.key, Ke, innerRing - 0.19, 12, !1), f(0, 0.08, 0, 'duskfall', 1.51, 0.21, attack.direction, TAU, !0)),
      attack?.key === 'black-rain' && attack.rain)
    )
      for (; c < attack.waves && attack.elapsed >= attack.wind + c * attack.interval;) {
        for (let P = c; P < attack.rain.length; P += attack.waves) {
          let position3 = attack.rain[P]
          f(position3.x, 0.059, position3.z, attack.key, 0.45, 0.95, 0, TAU)
        }
        c++
      }
    if (attack?.key === 'sunspots' && attack.live && c === 0) {
      c++
      for (let object of attack.objects) f(object.x, 0.08, object.z, attack.key, 0.55, 0.78, 0, TAU)
    }
    for (let event of S.battle.events)
      !event.technique &&
        event.kind === 'finish' &&
        !(S.hunt && !S.integrated) &&
        f(event.x, 0.11, event.z, 'black-noon', 1.27, 0.33, event.actor.yaw, TAU, !0)
    ;(p(l), i(l))
  }
  function x() {
    for (let T of l) T.age = 10
    ;((impulse2.age = 2), (impulse2.strength = 0), (pointLight.intensity = g = c = 0), (m = null), p(l), i(l))
  }
  return {
    impact: u,
    paw: w,
    update: b,
    reset: x,
    impulse: impulse2,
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
function y0(n, { radius }) {
  let shaderMaterial = new ShaderMaterial({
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
        if(length(world)>${radius.toFixed(2)}) discard;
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
    t = Xe(n, 'Impact fractures', new ge(2, 2).rotateX(-Math.PI / 2), shaderMaterial, 6)
  return ((t.renderOrder = 2), t)
}
function Er(n, e, o) {
  let { radius } = e,
    r = y0(n, e),
    a = Xe(
      n,
      'Splintered marble',
      new Rs(1),
      new MeshStandardMaterial({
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
    object3D = new Object3D(),
    color = new Color(),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    g = 0,
    m = 0
  function c(position2, b, x, T) {
    f(position2.x, position2.z, b, 0.42 + 2.52 * x, 2, T)
  }
  function f(w, b, angle, reach, slash, palette) {
    Object.assign(i[m++ % i.length], {
      age: 0,
      x: w,
      z: b,
      angle,
      reach,
      slash,
      palette,
    })
    let P = Math.min(1.25, reach * 0.19),
      V = Math.floor((matches ? 12 : 42) * P),
      M = slash === 2
    o.scatter(
      {
        x: w,
        z: b,
        y: M ? 0 : 0.02,
      },
      Math.sin(angle),
      Math.cos(angle),
      P,
      M,
    )
    for (let index = 0; index < V; index++) {
      let angle2 = angle + (p() - 0.5) * (M ? 1.79 : slash ? 2.6 : TAU),
        A = p(),
        C = p(),
        j = P * (3.3 + C * 9.7),
        W = 0.24 + P * p()
      Object.assign(s[g++ % s.length], {
        age: -0.06 * A,
        x: w + W * Math.sin(angle2),
        z: b + W * Math.cos(angle2),
        dx: j * Math.sin(angle2),
        dz: j * Math.cos(angle2),
        up: (1.9 + 5.4 * A) * P,
        size: (0.044 + p() ** 3 * 0.207) * P,
        shape: 0.23 + p() * 0.49,
        spin: (p() - 0.5) * 36,
        tone: C > 0.74 ? 13086087 : C < 0.34 ? 5456972 : 10055256,
      })
    }
  }
  function y(w, position2) {
    if (!w) return
    let x = g0.has(w.key),
      T = $t.has(w.key)
    if (!x && !T && !m0.has(w.key)) return
    let angle = fn(w, position2),
      z = x ? Math.min(3.7, (w.reach ?? 4.1) * 0.52) : T ? 0.87 : 1.53,
      P = T ? (w.hunting ? 3.19 : 5.89) : x ? 3.36 : 4.23
    return (
      f(
        w.key === 'skewer' ? w.target.x : position2.x + Math.sin(angle) * z,
        w.key === 'skewer' ? w.target.z : position2.z + Math.cos(angle) * z,
        angle,
        P,
        x,
        w.key === 'black-noon' || w.key === 'tail-scythe',
      ),
      T ? 0.094 : x ? 0.036 : 0.06
    )
  }
  function v(w, b) {
    for (let position2 of b) {
      if (position2.technique) {
        let S = Yo(position2)
        if (!S) continue
        let weapon = position2.actor.weapon,
          P = weapon === 'scythe' || weapon === 'dual-swords' || weapon === 'nodachi',
          V = weapon === 'bow' || weapon === 'staff' || weapon === 'dual-swords'
        f(position2.x, position2.z, position2.actor.yaw, (matches ? 3.5 : 6.4) * S, P, weapon === 'scythe' ? 2 : +V)
        continue
      }
      ;(position2.kind === 'finish' && f(position2.x, position2.z, position2.actor.yaw, 7.47, !1, !0),
        position2.kind === 'land' &&
          position2.actor?.side === 'hero' &&
          position2.actor.trail &&
          f(position2.x, position2.z, position2.actor.yaw, 2.57, !0, !0))
    }
    let x = 0
    for (let position3 of i) {
      let age = position3.age
      age >= 1.77 ||
        ((position3.age += w),
        object3D.position.set(position3.x, 0.024 + 3e-4 * x, position3.z),
        object3D.rotation.set(0, position3.angle, 0),
        position3.slash === 2 ? object3D.scale.set(position3.reach * 0.62, 1, position3.reach) : object3D.scale.setScalar(position3.reach),
        object3D.updateMatrix(),
        r.setMatrixAt(x, object3D.matrix),
        r.setColorAt(x++, color.setRGB(age, +position3.slash, +position3.palette)))
    }
    ;(Ce(r, x), (x = 0))
    for (let position4 of s) {
      if (position4.age > 1.33) continue
      position4.age += w
      let age2 = position4.age
      if (age2 < 0) continue
      let z = position4.up / 10.8,
        P = Math.max(0, age2 - z),
        V = (1 - Math.exp(-3.4 * Math.min(age2, z))) / 3.4 + 0.072 * (1 - Math.exp(-3.1 * P)),
        M = position4.x + position4.dx * V,
        k = position4.z + position4.dz * V
      if (M * M + k * k > radius * radius) continue
      let F = P ? Math.max(0, P * (position4.up * 0.32 - 10.8 * P)) : age2 * (position4.up - 10.8 * age2),
        A = position4.size * (1 - smoothStep((P - 0.16) / 0.31))
      if (!A) continue
      object3D.position.set(M, F + A * 0.34, k)
      let C = position4.spin * (age2 - P + 0.39 * Math.min(0.22, P))
      ;(object3D.rotation.set(C, position4.spin + C * 0.53, C * 0.73),
        object3D.scale.set(A, A * position4.shape, A * 0.81),
        object3D.updateMatrix(),
        a.setMatrixAt(x, object3D.matrix),
        a.setColorAt(x++, color.setHex(position4.tone)))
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
  let matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    position2 = {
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
    let { tip, velocity } = n.slash(),
      w = t(tip.x, tip.z)
    if (w === null || tip.y > w + 0.066) {
      g || (p = 0)
      return
    }
    if (g) {
      ;((g = !1), (position2.x = tip.x), (position2.y = w), (position2.z = tip.z))
      let S = s.hunting ? 0.31 : 0.68
      if ((n.scatter(position2, velocity.x, velocity.z, S * (matches ? 0.45 : 1), !0), !s.hunting)) {
        let angle = Math.atan2(velocity.x, velocity.z)
        if ((o.paw(s, position2, angle, S, !1), !matches)) return 0.032
      }
      return
    }
    let b = tip.x - position2.x,
      x = tip.z - position2.z,
      magnitude = Math.hypot(b, x)
    if (!(magnitude < 0.078)) {
      if (magnitude > 0.81) {
        p = 0
        return
      }
      ;((position2.x = tip.x), (position2.z = tip.z), n.scrape(position2, b, x, magnitude, 0.92, !0), matches || n.scatter(position2, b, x, 0.29, !0))
    }
  }
  function y(v, u) {
    if (!p) return 0
    let { paws: paws2 } = n,
      { boss, battle } = u
    if (
      (battle.freeze || (i -= v),
      !paws2 || i <= 0 || u.phase !== 'fight' || boss.motion === 'countered' || (u.attack && u.attack !== s))
    )
      return (m(), 0)
    if (h) return f() ?? 0
    let T = 0
    for (let index = 0; index < 2; index++) {
      let z = 1 << index,
        P = paws2[index]
      if (!(z & p) || !P.planted || (d && P.plantAge > 0.07)) continue
      p &= ~z
      let { sole, side, drop } = P,
        F = l && !s.hunting,
        C = (F ? 1 : l ? 0.77 : d ? 0.52 : 0.8) * (0.87 + 0.13 * Math.min(1, drop * 0.16)),
        j = boss.yaw + side * (d ? 0.73 : 0.44),
        W = C * (matches ? 0.68 : 1),
        I = s.key === 'black-noon' || s.key === 'compass-rose'
      ;(e.gouge(sole, j, W, I), d || o.paw(s, sole, j, C * (g ? 0.8 : 0.6), g && F && !matches))
      let magnitude = Math.hypot(sole.x - u.player.x, sole.z - u.player.z)
      ;(g && !matches && (T = 0.094 * C * Math.min(1, 7 / Math.max(1, magnitude))), (g = !1))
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
  let shaderMaterial = new ShaderMaterial({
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
    r = Xe(n, 'Contact shadows and scrapes', new ge(1, 1).rotateX(-Math.PI / 2), shaderMaterial, t + 8)
  r.renderOrder = -2
  let a = Array.from(
      {
        length: t,
      },
      () => ({
        life: 0,
      }),
    ),
    object3D = new Object3D(),
    color = new Color(),
    p = 0,
    l = 0
  function h(c, f, y, v, u, w, b, x = !1) {
    y === null ||
      b < 0.001 ||
      (object3D.position.set(c, y + 0.028, f),
      (object3D.rotation.y = v),
      object3D.scale.set(u, 1, w),
      object3D.updateMatrix(),
      r.setMatrixAt(l, object3D.matrix),
      r.setColorAt(l++, color.setRGB(b, +x, c + f)))
  }
  function d(position2, f, y, v, force, claw = !1) {
    let position3 = a[p++ % t]
    ;((position3.life = position3.duration = 0.48 + force * 0.75),
      (position3.x = position2.x - f * 0.5),
      (position3.z = position2.z - y * 0.5),
      (position3.y = position2.y),
      (position3.yaw = Math.atan2(f, y)),
      (position3.length = claw ? v + 0.18 : v * 1.7 + 0.29),
      (position3.claw = claw),
      (position3.force = force))
  }
  function g(c) {
    for (let position2 of a) {
      if (position2.life <= 0) continue
      let y = Math.max(0, position2.life - c) / position2.duration
      ;((position2.life -= c),
        position2.claw
          ? h(position2.x, position2.z, position2.y, position2.yaw, 0.39, position2.length, y * 0.9 * position2.force, 2)
          : h(position2.x, position2.z, position2.y, position2.yaw, 0.51, position2.length, y * 0.61 * position2.force, !0))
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
    uint8Array = new Uint8Array(64 ** 2)
  function r(s, i) {
    let p = Math.floor(s),
      l = Math.floor(i),
      h = (d, g) => o[(d & 63) + 64 * (g & 63)]
    return ze.lerp(ze.lerp(h(p, l), h(p + 1, l), s - p), ze.lerp(h(p, l + 1), h(p + 1, l + 1), s - p), i - l)
  }
  for (let index = 0; index < uint8Array.length; index++) {
    let i = ((index % 64) + 0.5) / 64,
      p = (Math.floor(index / 64) + 0.5) / 64,
      l = 0.56 * r(5 * i, 5 * p) + 0.3 * r(13 * i, 13 * p) + 0.14 * r(32 * i, 32 * p),
      h = Math.hypot(i - 0.5, p - 0.5) * 2
    uint8Array[index] = clamp((1 - h) * (l * 1.88 + 0.19) + (l - 0.5) * 0.39) * 255
  }
  let dataTexture = new DataTexture(uint8Array, 64, 64, As)
  return ((dataTexture.generateMipmaps = !0), (dataTexture.minFilter = Dt), (dataTexture.magFilter = vt), (dataTexture.needsUpdate = !0), dataTexture)
}
function b0() {
  return new ShaderMaterial({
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
      new MeshLambertMaterial({
        flatShading: !0,
      }),
      r.length,
    ),
    object3D = new Object3D(),
    color = new Color(),
    l = [12886924, 16307626, 11175024, 9729128, 7231317],
    h = 0,
    d = 0
  function g(position2, y, v, u, w = !1) {
    let b = w ? 1 : Math.ceil(3.5 * u),
      x = Math.ceil((w ? 3 : 12) * u),
      angle = Math.atan2(y, v)
    for (let index = 0; index < x + b; index++) {
      let z = index < b,
        position3 = z ? t[h++ % t.length] : r[d++ % r.length],
        angle2 = angle + (o() - 0.5) * (w ? 1.27 : 1.86 + u * 4.4),
        M = 0.09 + o() * 0.15,
        k = (z ? 0.43 : 0.93) * (1.2 + 5.4 * u) * (0.55 + 0.6 * o())
      ;((position3.x = position2.x + Math.sin(angle2) * M),
        (position3.z = position2.z + Math.cos(angle2) * M),
        (position3.base = position2.y),
        (position3.fresh = !0),
        (position3.y = position2.y + (z ? 0.056 : 0.038)),
        (position3.vx = Math.sin(angle2) * k),
        (position3.vz = Math.cos(angle2) * k),
        (position3.vy = z ? 0.18 + u * 0.58 : (0.46 + u * 3.45) * (0.48 + o())),
        (position3.angle = o() * TAU),
        (position3.spin = (o() - 0.5) * (z ? 2 : 37)),
        (position3.size = (z ? 0.88 : 0.059) * (0.22 + u) * (0.54 + o() * 0.68)),
        (position3.strength = (w ? 0.66 : 1) * (0.24 + 0.48 * u)),
        (position3.life = position3.duration = 0.21 + o() * 0.19 + u * (z ? 0.52 : 0.42)),
        (position3.tone = z ? 0.81 + o() * 0.33 : l[Math.floor(o() * l.length)]))
    }
  }
  function m(f) {
    let y = 0,
      v = Math.exp(-f * 3.4)
    for (let position2 of t) {
      if (position2.life <= 0) continue
      let w = position2.fresh ? 0 : f
      if (((position2.fresh = !1), (position2.life -= w), position2.life <= 0)) continue
      let b = 1 - position2.life / position2.duration
      ;((position2.x += (position2.vx + 0.4 * b) * w),
        (position2.y += position2.vy * w),
        (position2.z += position2.vz * w),
        (position2.vx *= v),
        (position2.vz *= v),
        (position2.vy *= Math.sqrt(v)),
        (position2.angle += position2.spin * w))
      let x = position2.size * (0.39 + 1.31 * Math.sqrt(b))
      ;(object3D.position.set(position2.x, position2.y, position2.z),
        object3D.rotation.set(0, 0, position2.angle),
        object3D.scale.set(x, x * 0.88, 1),
        object3D.updateMatrix(),
        a.setMatrixAt(y, object3D.matrix),
        a.setColorAt(y++, color.setRGB(position2.strength * (1 - b) ** 1.7, position2.tone, 0)))
    }
    ;(Ce(a, y), (y = 0))
    for (let position3 of r) {
      if (position3.life <= 0) continue
      let w = position3.fresh ? 0 : f
      if (((position3.fresh = !1), (position3.life -= w), position3.life <= 0)) continue
      ;((position3.x += position3.vx * w),
        (position3.z += position3.vz * w),
        (position3.y += w * (position3.vy - 10.5 * w)),
        (position3.vy -= w * 21),
        position3.y < position3.base + position3.size * 0.3 &&
          e.floorAt(position3.x, position3.z) === position3.base &&
          ((position3.y = position3.base + position3.size * 0.3),
          (position3.vy = -position3.vy * 0.32),
          (position3.vx *= 0.61),
          (position3.vz *= 0.61),
          (position3.spin *= 0.49)),
        (position3.angle += position3.spin * w))
      let b = position3.size * clamp(position3.life * 6)
      ;(object3D.position.set(position3.x, position3.y, position3.z),
        object3D.rotation.set(position3.angle, position3.angle * 0.58, position3.angle * 0.43),
        object3D.scale.set(b, 0.47 * b, 0.79 * b),
        object3D.updateMatrix(),
        s.setMatrixAt(y, object3D.matrix),
        s.setColorAt(y++, color.setHex(position3.tone)))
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
        p: new Vector3(),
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
  let bufferGeometry = new BufferGeometry(),
    t = e * (Jt + 2)
  function r(f, y) {
    let bufferAttribute = new BufferAttribute(new Float32Array(t * 2 * y), y)
    return (bufferAttribute.setUsage(Re), bufferGeometry.setAttribute(f, bufferAttribute), bufferAttribute)
  }
  let a = r('position', 3),
    s = r('line', 3),
    i = r('edge', 4),
    p = []
  for (let index = 0; index < t - 1; index++) {
    let y = index * 2
    p.push(y, y + 1, y + 2, y + 1, y + 3, y + 2)
  }
  bufferGeometry.setIndex(p)
  let shaderMaterial = new ShaderMaterial({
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
  shaderMaterial.forceSinglePass = !0
  let mesh = new Mesh(bufferGeometry, shaderMaterial)
  ;((mesh.name = 'Claw and tail trails'),
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    (mesh.renderOrder = 5),
    n.add(mesh))
  let vector3 = new Vector3(),
    g = 0
  function m(f, y, v, u) {
    if (y < 2) return
    let w = v + (u + 1) * 0.023
    for (let index2 = -1; index2 <= y; index2++) {
      let x = Math.max(0, Math.min(index2, y - 1)),
        { p: position2, width, u: z, light } = f[x]
      vector3.subVectors(f[Math.min(x + 1, y - 1)].p, f[Math.max(0, x - 1)].p)
      let V = index2 === x ? Math.max(1e-4, width) : 0
      for (let index3 = 0; index3 < 2; index3++)
        (a.setXYZ(g, position2.x, position2.y, position2.z), s.setXYZ(g, vector3.x, vector3.y, vector3.z), i.setXYZW(g++, index3 ? V : -V, z, light, w))
    }
  }
  function c(f) {
    ;((shaderMaterial.uniforms.seconds.value += f),
      (mesh.visible = g > 0),
      mesh.visible && (bufferGeometry.setDrawRange(0, (g / 2 - 1) * 6), (a.needsUpdate = s.needsUpdate = i.needsUpdate = !0)),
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
  map4 = new Map([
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
  map4.set(n, z0)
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
  map4.set(n, Kn)
function Qr(n) {
  let e = un(),
    vector3 = new Vector3(),
    t = [new Vector3(), new Vector3()],
    r,
    a,
    angle,
    i,
    p,
    l
  function h(c, f, y) {
    let v = c.elapsed - c.wind,
      u = map4.get(c.key)
    if (!u) return
    let w = v - (u.impact ?? 0)
    if (
      !(w < -0.218 || w > 0.39) &&
      (c !== r && ((r = c), (a = u), (i = y === 1 && u !== vo ? -1 : 1), (l = !1)), (p = w), !l)
    )
      if (((l = p >= 0), (angle = f.root.rotation.y), vector3.copy(f.root.position), u === Io))
        t[0].set(0, 0.36, 0).applyMatrix4(f.jaw.matrixWorld)
      else if (u === vo) t[0].set(0, 0.62, -0.37).applyMatrix4(f.head.matrixWorld)
      else
        for (let index = 0; index < 2; index++) {
          let paw = f.paws[(u === hn ? 2 : 0) + index]
          t[index].set(0, 0.345, -0.018).applyMatrix4(paw.toes[1].matrixWorld)
        }
  }
  function d(position2, f, y, v) {
    let { span, fall, curl, bow, width } = a,
      S = a === $n || a === Jn,
      z = a === Io,
      P = p - Math.abs(y) * 0.023,
      fraction = smoothStep((P + 0.211) / 0.254),
      fraction2 = smoothStep((P - 0.035) / 0.32)
    if (fraction < 0.003 || fraction2 >= 1) return
    let k = 1 - (1 - clamp((P + 0.045) / 0.41)) ** 2,
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      C = (position2.x - vector3.x) * cosine - (position2.z - vector3.z) * sine,
      j = 0,
      W = Math.max(0.72, position2.y)
    S
      ? ((j = clamp((-f * C) / span, -0.6, 0.6)), (W = Math.max(0.82, position2.y + fall * j - curl * j * j)))
      : a === hn || a === vo
        ? ((j = -0.4), (W = position2.y - 0.16))
        : z || ((j = clamp((1.09 - position2.y) / fall, -0.59, 0.76)), (W = position2.y + fall * j))
    let I = (y === 0 ? 1 : 0.64) * smoothStep(fraction / 0.28),
      _ = S ? 0.414 : 0.32,
      L = a.throw * k
    for (let index = 0; index < Jt; index++) {
      let G = e[index],
        fraction3 = index / (Jt - 1),
        O = lerp(0.035 * Math.abs(y) + fraction2 * 0.79, fraction, fraction3),
        X = O * 2 - 1,
        Q = _ * y * (0.7 + 0.54 * Math.sin(Math.PI * O)),
        J = -span * (X - j) * f,
        Z = W - fall * X + curl * X * X,
        B = bow * (j * j - X * X) + L * (1 - 0.65 * X * X)
      ;(S
        ? ((Z += Q + 0.16 * k), (B += 0.51 * Q), (J -= 0.54 * k * f))
        : z
          ? ((J += f * 0.4), (Z = W + (y === 0 ? 0.91 : -0.65) * (0.68 - X)), (B += 0.31))
          : ((J += f * (Q + 0.29 * k)), (B += (a === hn ? -0.88 : 0.61) * (X - j) + 0.23 * Q)),
        G.p.set(position2.x + cosine * J + sine * B, Math.max(0.045, Z), position2.z - sine * J + cosine * B))
      let sine2 = Math.sin(Math.PI * fraction3)
      ;((G.u = O),
        (G.width = width * I * Math.sqrt(sine2) * (0.77 + 0.55 * fraction3) * (1 - 0.46 * fraction2)),
        (G.light = (1 - fraction2) * Math.min(1, fraction * 4) * Math.min(1, sine2 * 5.2)))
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
        for (let index = 0; index < 2; index++) {
          let w = t[a === Io ? 0 : index]
          ;(d(w, index ? -1 : 1, 1, 6 + index), d(w, index ? -1 : 1, 0, 8 + index))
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
      anchor: new Vector3(),
    })),
    length: 0,
  })
function Jr(n, e, power, yaw, life) {
  let { data, length } = n
  if (length && e.distanceToSquared(data[0].anchor) < 15e-6) return
  ;(length < 2 || data[1].age - data[0].age >= 0.016) && (data.unshift(data.pop()), (n.length = Math.min(length + 1, Jt)))
  let i = data[0]
  ;(i.anchor.copy(e), (i.age = 0), (i.power = power), (i.yaw = yaw), (i.life = life))
}
function Kr(n, e) {
  let { data } = n
  for (let index = 0; index < n.length; index++) data[index].age += e
  for (; n.length && data[n.length - 1].age >= data[n.length - 1].life;) n.length--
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
    vector3 = new Vector3(),
    s = 0
  function i(g, m, c, f, tail = !1) {
    let v = t[g]
    ;(vector3.set(0, c, -0.018).applyMatrix4(m.matrixWorld),
      (vector3.y = Math.max(vector3.y, 0.055)),
      Jr(v, vector3, f, 0, tail ? 0.27 : 0.176),
      (v.tail = tail))
  }
  function p(g, m, c, f) {
    for (let y of t) Kr(y, g)
    if (m) {
      let { key, wind, elapsed } = m,
        w = elapsed - wind,
        b = elapsed / wind
      key === 'tail-scythe' && b > 0.7 && w <= 0.15 && i(0, c.tail, 0.326, 1, !0)
      let x = (key === 'gold-claw' || key === 'hunt-swipe') && b > 0.7 && w < (m.hunting ? 0.22 : 0.11),
        T = key === 'furrows' && b > 0.68 && w < 0.6,
        S = key === 'mule-kick' && b > 0.72 && w < 0.08,
        z = T0.has(key) && w > -0.34 && w < 0.042
      if (x || T || S || z) {
        let P = (x ? 1 : 0.76) * clamp((b - 0.68) * 6.5)
        for (let index = 0; index < (x ? 1 : 2); index++) {
          let paw = c.paws[index + (S ? 2 : x ? f : 0)]
          for (let index2 = 0; index2 < 4; index2++) i(index * 4 + index2, paw.toes[index2], S ? 0.318 : 0.347, P)
        }
      }
    }
    for (let index3 = 0; index3 < t.length; index3++) {
      let { data, length, tail } = t[index3]
      for (let index4 = 0; index4 < length; index4++) {
        let x = data[index4]
        ;(x.p.copy(x.anchor),
          (x.u = x.age / x.life),
          (x.light = x.power * (1 - x.u) * clamp((length - index4 - 1) / 1.8)),
          (x.width = (tail ? 0.47 : 0.078) * x.light))
      }
      e.write(data, length, tail ? 2 : 0, index3)
    }
  }
  function l(g, m, c, f) {
    let flight = f?.flight,
      v = f?.key === 'headlong' || f?.key === 'hunt-rush' || f?.key === 'cutoff',
      u = Math.max(smoothStep((c - 2.4) / 5.7), flight ? 0.89 : 0, v ? 0.69 * smoothStep((c - 0.8) / 3) : 0)
    for (let index = 0; index < r.length; index++) {
      let b = r[index]
      Kr(b, g)
      let x = m.mane[index],
        T = x ? null : m.paws[index - m.mane.length],
        S = index % 2 ? -1 : 1,
        bone = T ? T.ankle : x(),
        P = Math.floor(index / 2)
      if (u > 0.035 && bone) {
        b.bone !== bone && ((b.length = 0), (b.bone = bone))
        let k = T ? smoothStep((T.point.y - 0.035) / 0.37) : 1,
          F = u * (T ? 0.17 + 0.83 * k : 1)
        vector3.setFromMatrixPosition(bone.matrixWorld)
        let A = T ? 0.18 + 0.1 * u : 0.37 + u * 0.21 - 0.052 * P + 0.028 * S
        Jr(b, vector3, F, m.root.rotation.y, Math.min(A, 9 / Math.max(1, c)))
      }
      let { data, length } = b
      for (let index2 = 0; index2 < length; index2++) {
        let F = data[index2],
          fraction = clamp(F.age / F.life)
        F.u = fraction
        let angle = fraction * (6.7 + 0.81 * P) - s * 8.6 + 1.99 * index,
          j = fraction * F.power * (T ? 0.67 : 1.32),
          W = S * j * (0.61 + 0.34 * Math.sin(angle)),
          I = -j * (0.73 + 0.13 * P),
          _ = j * (0.32 + 0.31 * Math.cos(angle * 1.39) + 0.14 * Math.sin(2.3 * angle)),
          cosine = Math.cos(F.yaw),
          sine = Math.sin(F.yaw)
        F.p.set(F.anchor.x + cosine * W + sine * I, Math.max(0.065, F.anchor.y + _), F.anchor.z - sine * W + cosine * I)
        let fraction2 = clamp((length - index2 - 1) / 3),
          Y = 0.86 + 0.14 * Math.sin(angle * 1.7)
        ;((F.light = F.power * (1 - smoothStep(fraction)) * fraction2),
          (F.width =
            (T ? 0.16 : 0.31 - 0.033 * P) * Y * Math.sqrt(F.light) * (0.67 + 0.6 * Math.sin(Math.PI * fraction))))
      }
      e.write(data, length, 1, index)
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
var smoothstep3 = ze.smoothstep
function oi(n, e) {
  let o, t, r, a, s, i, p
  function l() {
    ;((o = t = s = !1), (a = r = i = p = 0))
  }
  function h(m, c, f) {
    let { boss, battle, attack, phase } = m,
      b = boss.gait?.turning ?? 0
    if (
      ((t = battle?.freeze > 0),
      (o = phase === 'fight' && c > 0 && boss.y < 0.1 && !boss.gait?.airborne && !attack?.flight && !t),
      !o)
    )
      return
    p = Math.max(0, p - c)
    let x = Math.abs(b)
    if (((r = Math.max(smoothstep3(x, 1.75, 2.79), smoothstep3(x * f, 3.8, 6.45))), r < 0.12)) {
      ;((i += c), i > 0.125 && (a = 0))
      return
    }
    i = 0
    let T = -Math.sign(b)
    a !== T && ((a = T), (s = !1))
  }
  function d(battle, c, f, y) {
    if (!o || !c.front) return !1
    let { boss } = battle,
      { reaction, yaw } = boss,
      dragForce,
      angle,
      T
    if (reaction) {
      let { age, serial, broken, side, front } = reaction
      if (c.braced === reaction || (!broken && (reaction.power < 0.56 || reaction.support < 0.35))) return !1
      let A = Math.abs(side) < 0.18 ? (serial % 2 ? 1 : -1) : Math.sign(side),
        C = c.side === -A
      if (!broken && !C) return !1
      let j = broken && C,
        W = j ? 0.278 : 0.168
      if (age < W) return f && age > W - 0.05
      if (age > W + 0.105) return !1
      ;((c.braced = reaction),
        (dragForce = (0.38 + 0.36 * reaction.power) * (j ? 1.14 : broken ? 0.64 : 0.91)),
        (angle = yaw + Math.atan2(side, front) + Math.PI),
        (!broken || j) && (T = 'brace'))
    } else {
      if (s || p || r < 0.29 || c.side !== a || (!f && y < 0.43)) return !1
      ;((s = !0), (dragForce = 0.26 + 0.27 * r), (angle = yaw + a * Math.PI * 0.5), (T = 'scuff'))
    }
    let { sole, drag } = c
    return (
      e.kick(sole, Math.sin(angle), Math.cos(angle), dragForce),
      drag.copy(sole),
      (c.dragTime = 0.143),
      (c.dragForce = dragForce),
      T && (!p || T === 'brace') && (battle.emit(T, sole, 0.53 + 0.64 * dragForce), (p = T === 'brace' ? 0.37 : 0.26)),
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
    let { drag, sole, dragForce } = m,
      w = sole.x - drag.x,
      b = sole.z - drag.z,
      magnitude = Math.hypot(w, b)
    magnitude < 0.055 ||
      magnitude > 0.52 ||
      (n.scrape(sole, w, b, magnitude, dragForce, !0),
      m.dragTime > 0.06 && magnitude > 0.095 && e.kick(sole, w, b, dragForce * 0.52, !0),
      drag.copy(sole))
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
var Ue = () => new Vector3(),
  smoothstep4 = ze.smoothstep
function P0(root) {
  let e = (p) => root.getObjectByName(p),
    paws2 = ['FL', 'FR', 'HL', 'HR'].map((p, index) => ({
      ankle: e('Paw_' + p),
      toes: [1, 2, 3, 4].map((h) => e('Toe' + h + '_' + p)),
      front: index < 2,
      side: index % 2 ? -1 : 1,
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
    chest = e('Chest'),
    jaw = e('Jaw') ?? chest,
    head = e('Head') ?? chest
  function s(p, l) {
    let h = e('Thread_' + p),
      d = e('Lock_' + p),
      g = e('Wave_' + l)
    return () => (d?.scale.x < 0.03 ? g : h)
  }
  let mane = [
    s('03', '01_L'),
    s('04', '01_R'),
    s('13', '03_L'),
    s('14', '03_R'),
    s('21', '00_L'),
    s('22', '00_R'),
  ]
  return {
    root,
    paws: paws2,
    tail: e('Tail_17'),
    chest,
    hips: e('Pelvis'),
    mane,
    jaw,
    head,
    place: A0(root),
  }
}
function A0(n) {
  let objectByName = n.getObjectByName('Chest'),
    o = n
      .getObjectsByProperty('isSkinnedMesh', !0)
      .filter((d) => d.visible && ['Coat', 'Porcelain'].includes(d.material.name)),
    t = [
      [n.getObjectByName('Head') ?? objectByName, 0.77],
      [objectByName, 1.05],
      [n.getObjectByName('Pelvis'), 0.78],
    ],
    position2 = Ue(),
    a = Ue(),
    position3 = Ue(),
    i = Ue(),
    position4 = Ue()
  function l(d, g, m) {
    g.chest ? i.copy(g.chest) : i.set(g.x, g.y + 1.3, g.z)
    let c = 1 / 0,
      joint
    for (let [T, S] of t) {
      ;(position2.setFromMatrixPosition(T.matrixWorld), a.subVectors(i, position2))
      let z = a.length()
      z - S >= c || ((joint = T), (c = z - S), position3.copy(position2).addScaledVector(a.normalize(), Math.min(S, z * 0.85)))
    }
    let y = {
      ...d,
      x: position3.x,
      y: position3.y,
      z: position3.z,
      joint,
    }
    if (!m || !d.impact || !o.length) return y
    let { side, overhead } = d.impact,
      angle = g.displayYaw ?? g.yaw,
      b = d.kind === 'bolt' || overhead ? 0 : (side ?? 0) * 0.145
    ;(position2.copy(position3),
      (position2.x += Math.cos(angle) * b),
      (position2.z -= Math.sin(angle) * b),
      (position2.y += overhead ? 0.3 : Math.max(-0.25, Math.min(0.25, (d.y - position2.y) * 0.54))))
    let x = 1.21
    for (let coat of o) {
      let S = coat.geometry.attributes.position.count,
        z = Math.ceil(S / (coat.material.name === 'Coat' ? 256 : 64))
      for (let vertex = 0; vertex < S; vertex += z) {
        coat.getVertexPosition(vertex, position4).applyMatrix4(coat.matrixWorld)
        let V = position4.distanceToSquared(position2)
        V >= x || ((x = V), (y.coat = coat), (y.vertex = vertex), (y.x = position4.x), (y.y = position4.y), (y.z = position4.z))
      }
    }
    return y
  }
  let h = []
  return function (g, m) {
    let { boss, player, battle } = g
    ;(boss.chest?.setFromMatrixPosition(objectByName.matrixWorld), (h.length = 0))
    for (let event of battle.events)
      if (!(g.hunt && event.actor === boss && event.kind === 'death'))
        if (
          event.kind === 'parry' &&
          boss.motion === 'countered' &&
          m &&
          Math.hypot(m.tip.x - player.x, m.tip.z - player.z) < 1.6
        )
          h.push({
            ...event,
            x: m.tip.x,
            y: m.tip.y,
            z: m.tip.z,
          })
        else if (
          (event.kind === 'hit' ||
            event.kind === 'heavy' ||
            event.kind === 'bolt' ||
            event.kind === 'cut' ||
            event.kind === 'finish') &&
          (event.actor === player || event.actor?.side === 'hero') &&
          Math.hypot(event.x - boss.x, event.z - boss.z) < 0.61
        )
          h.push(l(event, event.actor, g.profile))
        else if (event.kind === 'hurt' || event.kind === 'parry') {
          player.chest ? position2.copy(player.chest) : position2.set(player.x, player.y + 1.18, player.z)
          let u = event.kind === 'parry' ? 0.49 : 0.15
          h.push({
            ...event,
            x: position2.x + Math.sin(player.yaw) * u,
            y: position2.y,
            z: position2.z + Math.cos(player.yaw) * u,
          })
        } else h.push(event)
    return h
  }
}
function ni(n, e, o) {
  let { floorAt } = e,
    r = Yr(n, e),
    a = Xr(n, e, o),
    s = oi(r, a),
    i = ei(n),
    p = Ue(),
    position2 = Ue(),
    h = Ue(),
    position3 = Ue(),
    position4 = Ue(),
    m = Ue(),
    from = Ue(),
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
    let L = floorAt(A.x, A.z)
    if (L === null) return
    let R = Math.max(0, A.y - L - _),
      G = 1 + R * 0.19
    r.draw(A.x, A.z, L, C, j * G, W * G, I / (1 + R * R * 1.45))
  }
  function T(A, C) {
    if (!C) return x(A, A.yaw, 1.88, 1.48, 0.69, 0)
    let { point, age, release, land } = C,
      L = smoothstep4(age, release, land - 0.1),
      R = C.phase === 'ground' ? (1 - smoothstep4(point.y, 0.4, 1.17)) * (1 - C.getUp) : L,
      G = A.yaw + angleDelta(A.yaw, C.yaw + Math.PI) * R,
      Y = smoothstep4(age, 0, 0.16) * (1 - L),
      O = 1.18 - 0.85 * R - 0.43 * Y
    x(point, G, 1.88 - 0.22 * R, 1.48 + 1.41 * R, 0.69 + 0.16 * R, O)
  }
  function S(A, battle, j, W, I, _) {
    let { front, sole } = A,
      G = smoothstep4(j, 1, 10),
      Y = smoothstep4(W, 0.7, 7.7),
      O = (front ? 1 : 0.8) * (0.18 + 0.42 * G + 0.28 * Y + 0.21 * _),
      X = I ? (front ? 0.55 : 0.32) + 0.23 * Y : O * 0.22,
      Q = front && _ > 0.32,
      J = Q ? 1 : -1
    if (
      ((I || j > 1.55 || Y > 0.4) && a.kick(sole, position2.x * J, position2.z * J, X),
      battle.emit(I ? 'landing' : 'pad', sole, I ? X : O),
      Q)
    ) {
      let B = 0.08 + 0.22 * _,
        K = B / Math.max(0.001, Math.hypot(position2.x, position2.z))
      ;(r.scrape(sole, position2.x * K, position2.z * K, B, _ * 0.76), a.kick(sole, position2.x, position2.z, 0.4 * _, !0), battle.emit('skid', sole, _))
    }
    if (!I) return 0
    A.braking = 0.22
    let magnitude = Math.hypot(sole.x - battle.player.x, sole.z - battle.player.z)
    return (front ? 0.072 : 0.026) * X * (1 - smoothstep4(magnitude, 4, 19))
  }
  function z(A, battle, j, W, I) {
    let { front, toes, ankle, last, sole } = A
    ;(position4.set(0, 0.054, front ? 0.15 : 0.14).applyMatrix4(ankle.matrixWorld),
      m.set(0, 0.18, 0.065).applyMatrix4(toes[1].matrixWorld),
      from.set(0, 0.18, 0.065).applyMatrix4(toes[2].matrixWorld),
      m.lerp(from, 0.5))
    let O = A.point.lerpVectors(position4, m, 0.46)
    O.y = Math.min(position4.y, m.y)
    let X = floorAt(O.x, O.z),
      Q = X === null ? 1 / 0 : O.y - X,
      planted = Q < (A.planted ? 0.097 : 0.041) && Q > -0.36,
      angle = Math.atan2(m.x - position4.x, m.z - position4.z),
      B = Math.max(0, Q),
      K = (front ? 1 : 0.91) + B * 0.65
    Q > -0.36 && B < 0.56 && r.draw(O.x, O.z, X, angle, K, K * 1.44, 0.79 / (1 + 51 * B * B))
    let oe = O.x - last.x,
      ne = O.z - last.z,
      magnitude = Math.hypot(oe, ne),
      N = magnitude / Math.max(0.001, j),
      se = (last.y - O.y) / Math.max(0.001, j),
      $ = planted && !A.planted,
      H = battle.hunt && battle.phase !== 'entry',
      ee = H && $ && A.airborne
    !u || planted ? (A.airborne = !1) : H && battle.boss.y > 0.14 && (A.airborne = !0)
    let ce = u ? A.swing : 0,
      drop = u ? Math.max(0, se, A.descent * Math.exp(-j * 8)) : 0,
      pe = 0
    if (
      ((A.plantAge += j),
      (A.braking = Math.max(0, A.braking - j)),
      planted && sole.set(O.x, X, O.z),
      $ && (A.drop = drop),
      u && j > 0 && magnitude < 3 && battle.boss.y > -0.32)
    ) {
      let $e = H ? smoothstep4(-battle.hunt.accel, 2.1, 6.9) * smoothstep4(W, 1.6, 5.5) : 0,
        _e = $ && A.plantAge > 0.092
      if (planted && !ee && s.brace(battle, A, _e, N)) A.plantAge = 0
      else if (H && (ee || (_e && (ce > 0.09 || W > 1.6)))) ((A.plantAge = 0), (pe = S(A, battle, W, drop, ee, $e)))
      else if (!H && _e && (drop > 0.67 || W > 1.6 || ce > 0.87)) {
        A.plantAge = 0
        let Oe = ce >= 0.87 && !I,
          We = Oe
            ? (front ? 0.74 : 0.46) + 0.26 * smoothstep4(drop, 1, 13)
            : 0.075 + 0.087 * smoothstep4(W, 1.4, 9.7) + 0.095 * smoothstep4(drop, 1, 6)
        ;(a.kick(sole, W > 1 ? -position2.x : -oe, W > 1 ? -position2.z : -ne, We),
          Oe && ((A.braking = 0.29), (pe = (front ? 0.059 : 0.026) * We)))
      }
      let ve = battle.attack?.key === 'furrows' && front && battle.attack.live,
        Se = A.braking > 0 || (H ? $e > 0.3 : !I && W > 2 && battle.attack?.live),
        Je = planted && A.planted && A.dragTime <= 0 && ((Se && N > 2.7) || ve)
      if ((s.scrape(A, j, planted), Je && magnitude > 0.012)) {
        let Oe = ve ? 0.93 : 0.22 + 0.54 * smoothstep4(N, 3, 11)
        ;(r.scrape(sole, oe, ne, magnitude, Oe),
          (A.skid += magnitude),
          A.skid > 0.205 &&
            (a.kick(sole, H ? oe : -oe, H ? ne : -ne, Oe * 0.56, !0), H && battle.emit('skid', sole, Oe), (A.skid = 0)))
      } else A.skid = 0
    }
    A.planted = planted
    let ke = battle.boss.motion === 'leap' && battle.boss.motionTime > 0.57,
      Le = X === null ? (ke ? O.y : 0) : Q
    return ((A.descent = planted ? 0 : drop), (A.swing = planted ? 0 : Math.max(ce, Le)), last.copy(O), pe)
  }
  function P(A, C) {
    let j = C?.key === 'tail-scythe' && C.elapsed > C.wind * 0.6,
      W = h.set(0, 0.326, 0).applyMatrix4(v.tail.matrixWorld),
      I = W.x - position3.x,
      _ = W.z - position3.z,
      magnitude = Math.hypot(I, _)
    ;(j &&
      w &&
      W.y < 0.21 &&
      magnitude < 2.8 &&
      magnitude > A * 1.8 &&
      (f.set(W.x, 0, W.z),
      r.scrape(f, I, _, magnitude, 0.57),
      (b += magnitude),
      b > 0.53 && (a.kick(f, -I, -_, 0.27, !0), (b = 0))),
      position3.copy(W),
      (w = j))
  }
  function V(A, C, j) {
    let { player, boss, attack } = C
    T(player, C.grab)
    let L = 0
    if (j?.root) {
      v?.root !== j.root && ((v = P0(j.root)), (u = !1))
      let R = j.root.position
      position2.subVectors(R, p)
      let G = Math.hypot(position2.x, position2.z) / Math.max(A, 0.001)
      ;(position2.lengthSq() > 14 && (u = !1), u ? s.update(C, A, G) : s.reset())
      let Y = attack?.running || boss.motion === 'run' || boss.motion === 'walk' || boss.motion === 'lock07'
      ;(f.setFromMatrixPosition(v.chest.matrixWorld),
        x(f, boss.yaw, 3.5, 4.38, 0.44, 1.52),
        f.setFromMatrixPosition(v.hips.matrixWorld),
        x(f, boss.yaw, 2.53, 3.34, 0.35, 1.55))
      for (let paw of v.paws) L = Math.max(L, z(paw, C, A, G, Y))
      let O = (attack ?? C.hunt?.last)?.side === -1 ? 1 : 0
      ;(f.set(0, 0.345, -0.018).applyMatrix4(v.paws[O].toes[1].matrixWorld),
        (f.y = Math.max(f.y, 0.055)),
        u && A > 0 && f.distanceToSquared(y.tip) > 1e-6
          ? y.velocity.subVectors(f, y.tip).normalize()
          : u || y.velocity.set(0, 0, 0),
        y.tip.copy(f),
        u || i.reset(),
        i.update(A, C, v, O, u ? G : 0),
        P(A, attack),
        p.copy(R),
        (u = !0))
    } else (u && i.reset(), (u = !1), x(boss, boss.yaw, 4.8, 7, 0.62, 0))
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
var V0 = vertexSource6,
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
    instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new ge(2, 2)
  ;(instancedBufferGeometry.setIndex(geometry.index), instancedBufferGeometry.setAttribute('position', geometry.attributes.position))
  let s = ['center', 'birth', 'strike', 'pigment'].map((m) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(e * 4), 4, !1, t)
      return (instancedBufferGeometry.setAttribute(m, instancedBufferAttribute.setUsage(Re)), instancedBufferAttribute)
    }),
    [i, p, l, h] = s,
    shaderMaterial = new ShaderMaterial({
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
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return (
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    (mesh.name = 'Contact flares'),
    (mesh.renderOrder = 9),
    n.add(mesh),
    (m) => {
      let c = 0
      for (let { at: position2, start, dir, seed, age, profile } of m)
        age > 0.63 ||
          (i.setXYZW(c, position2.x, position2.y, position2.z, age),
          p.setXYZW(c, start.x, start.y, start.z, seed),
          l.setXYZW(c, dir.x, dir.y, dir.z, profile.size * (o ? 0.66 : 1)),
          h.setXYZW(c++, ...profile.tint, profile.kind))
      if (((instancedBufferGeometry.instanceCount = c * t), (mesh.visible = c > 0), c)) for (let f of s) f.needsUpdate = !0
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
  let { kind } = n
  if (kind === 'hurt') return Ne.hurt
  if (kind === 'parry') return Ne.guard
  if (e.profile && n.joint && n.impact?.weight > 0) {
    let { weight, armored } = n.impact
    return kind === 'finish'
      ? Ne.finish
      : kind === 'bolt' && !n.finisher && weight < 0.55
        ? Ne.bolt
        : kind === 'cut' || armored || weight < 0.52
          ? Ne.graze
          : weight >= 0.75 || kind === 'heavy'
            ? Ne.break
            : Ne.strike
  }
  if (
    !(n.technique || n.impact === null) &&
    !(kind !== 'hit' && kind !== 'heavy' && kind !== 'bolt' && kind !== 'cut') &&
    !(n.actor !== e.player && n.actor?.side !== 'hero')
  )
    return o || e.battle.attack?.id === 'counter' || n.skill === 'counter'
      ? Ne.counter
      : kind === 'bolt'
        ? n.finisher
          ? Ne.volley
          : Ne.bolt
        : kind === 'heavy'
          ? Ne.heavy
          : Ne.hit
}
function j0() {
  return {
    start: new Vector3(),
    at: new Vector3(),
    local: new Vector3(),
    dir: new Vector3(),
    age: 1,
  }
}
function ai(n, e) {
  let matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    t = Array.from(
      {
        length: os,
      },
      j0,
    ),
    r = si(n, os, matches),
    impulse2 = {
      center: new Vector3(),
      age: 1,
      strength: 0,
    },
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    l = 0,
    h = !1,
    d
  function g() {
    for (let f of t) ((f.age = 1), (f.joint = f.marker = f.surface = null))
    ;((d = null), (l = 0), (impulse2.age = 1), (impulse2.strength = 0), (h = !1), r(t))
  }
  function m(position2, profile, v, u) {
    let w = t[l % os]
    ;((w.seed = ++l * 1.97), (w.age = 0), (w.profile = profile))
    let b = profile === Ne.hurt || profile === Ne.guard,
      position3 = b ? v.boss : (position2.actor ?? v.player)
    if (
      (w.start.set(position2.x, position2.y, position2.z),
      w.at.copy(w.start),
      (w.surface = position2.coat),
      (w.vertex = position2.vertex),
      (w.joint = w.surface ? null : position2.joint),
      (w.marker = b ? v.player.chest : null),
      w.joint
        ? w.local.copy(w.at).applyMatrix4(matrix4.copy(w.joint.matrixWorld).invert())
        : w.marker && w.local.subVectors(w.at, w.marker),
      position3.chest ? w.dir.subVectors(w.start, position3.chest) : w.dir.set(position2.x - position3.x, position2.y - position3.y - 1.25, position2.z - position3.z),
      w.dir.normalize(),
      profile.kind === 5)
    ) {
      let angle = position3.displayYaw ?? position3.yaw,
        S = position2.impact.side ?? 1
      ;(w.dir.multiplyScalar(-0.66),
        (w.dir.x += Math.cos(angle) * S * 0.72),
        (w.dir.z -= Math.sin(angle) * S * 0.72),
        (w.dir.y = position2.impact.overhead ? -0.32 : 0.41),
        position2.kind !== 'bolt' && vector32.lengthSq() > 0.01 && w.dir.addScaledVector(vector32, 0.22))
    } else
      b && u && w.at.distanceToSquared(u.tip) < 2.8 && u.velocity.lengthSq() > 0.1
        ? w.dir.lerp(u.velocity, 0.76)
        : !b && profile.kind !== 4 && vector32.lengthSq() > 0.01 && w.dir.lerp(vector32, 0.78)
    return (
      w.dir.lengthSq() < 0.01 && w.dir.set(Math.sin(position3.yaw), 0.1, Math.cos(position3.yaw)),
      w.dir.normalize(),
      (impulse2.age > 0.14 || impulse2.strength <= profile.ripple) && ((d = w), (impulse2.age = 0), (impulse2.strength = profile.ripple)),
      profile.shake
    )
  }
  function c(f, y, v, u, position2) {
    impulse2.age += f
    for (let S of t)
      S.age > 0.63 ||
        ((S.age += f),
        S.surface
          ? S.surface.getVertexPosition(S.vertex, S.at).applyMatrix4(S.surface.matrixWorld)
          : S.joint
            ? S.at.copy(S.local).applyMatrix4(S.joint.matrixWorld)
            : S.marker && S.at.addVectors(S.local, S.marker))
    let { player } = y
    ;(vector32.setScalar(0),
      player.tip && (h && vector3.distanceToSquared(player.tip) < 16 && vector32.subVectors(player.tip, vector3).normalize(), vector3.copy(player.tip)),
      (h = !!player.tip))
    let x = 0,
      T = !1
    if (y.phase !== 'entry') {
      for (let position3 of v) {
        let z = _0(position3, y, position2)
        !z || !Number.isFinite(position3.x + position3.y + position3.z) || ((x = Math.max(x, m(position3, z, y, u))), (T = !0))
      }
      if (position2 && !T) {
        let S = position2.chest ?? {
          x: position2.x,
          y: (position2.y ?? 0) + 1.25,
          z: position2.z,
        }
        x = m(S, Ne.counter, y, u)
      }
    }
    if ((d && impulse2.center.copy(d.at), !matches))
      for (let S of t) {
        if (S.age > 0.17) continue
        let intensity = (S.profile.kind === 5 ? 6.5 : 11) * S.profile.size ** 2 * Math.exp(-16 * S.age)
        intensity <= e.intensity ||
          ((e.intensity = intensity),
          e.color.setRGB(...S.profile.tint),
          e.position.copy(S.at).addScaledVector(S.dir, -0.26))
      }
    return (r(t), matches ? 0 : x)
  }
  return {
    update: c,
    reset: g,
    impulse: impulse2,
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
function ii({ floorAt }, e, o, t, r) {
  let matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = seededRandom(87341),
    i = [],
    impulse2 = {
      age: 1,
      center: new Vector3(),
      strength: 0,
    },
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    d,
    g
  function m(w, position2, x) {
    Object.hasOwn(ri, w) &&
      i.push({
        name: w,
        x: position2.x,
        y: position2.y ?? 0,
        z: position2.z,
        weight: clamp(x, 0.5, 1.4),
      })
  }
  function c(position2, b, x, T) {
    let S = Math.round(b.spark * T * (matches ? 0.35 : 1)),
      floor = floorAt(position2.x, position2.z)
    for (let index = 0; index < S; index++) {
      let position3 = r(),
        angle = x + (s() - 0.5) * b.spread,
        k = b.speed * T * (0.35 + s() * 0.65),
        F = 0.04 + 0.21 * s()
      ;((position3.x = position2.x + Math.sin(angle) * F),
        (position3.z = position2.z + Math.cos(angle) * F),
        (position3.y = position2.y + 0.049 + 0.094 * s()),
        (position3.dx = k * Math.sin(angle)),
        (position3.dz = k * Math.cos(angle)),
        (position3.dy = b.lift * (0.17 + s() * 0.83)),
        (position3.floor = floor),
        (position3.fresh = !0),
        (position3.life = position3.duration = 0.097 + s() * (0.082 + 0.016 * b.speed)),
        (position3.hue = index % 5 ? b.color : 16774607),
        (position3.size = (0.006 + s() * 0.009) * T))
    }
  }
  function f(w, { boss, grab }) {
    let { x: T, y: S, z, name, weight } = w,
      M = ri[name],
      angle = grab?.yaw ?? boss.yaw,
      F = Math.sign(grab?.shake) || grab?.side || 1,
      A = name === 'wrench' ? boss.yaw + F * TAU * 0.25 : angle
    if (
      (c(w, M, A, weight),
      M.ripple && ((impulse2.age = 0), (impulse2.strength = M.ripple * weight), impulse2.center.set(T, S + 0.18, z)),
      M.light &&
        !matches &&
        t.intensity < M.light * weight &&
        (t.position.set(T, S + 0.42, z), t.color.setHex(M.color), (t.intensity = M.light * weight)),
      name === 'slam')
    ) {
      o.strike(T, z, angle, 3.86 * weight, !1, !1)
      for (let C of [-1, 1]) {
        let sine = Math.sin(angle + C * 1.18),
          cosine = Math.cos(angle + C * 1.18)
        ;(vector32.set(T + 0.46 * sine, S, z + 0.46 * cosine), e.scatter(vector32, sine, cosine, 0.79 * weight))
      }
    } else name === 'bounce' && e.scatter(w, Math.sin(angle), Math.cos(angle), 0.64 * weight)
  }
  function y(w) {
    if (!w || w.phase === 'hold') {
      d = null
      return
    }
    let { point, age, land } = w,
      S = w.phase === 'ground'
    if (d !== w || g !== w.phase || (S && point.y > 0.64)) {
      ;((d = w), (g = w.phase), vector3.copy(point))
      return
    }
    let z = S ? 0.21 : 0.54,
      P = vector3.distanceTo(point)
    if (P > 4) {
      vector3.copy(point)
      return
    }
    let angle = Math.atan2(point.x - vector3.x, point.z - vector3.z),
      M = Math.sin(angle) * z,
      k = Math.cos(angle) * z
    for (let F = P; F >= z; F -= z)
      if ((vector3.lerp(point, z / F), S)) {
        let fraction = clamp(1 - (age - land) / 0.67),
          C = floorAt(vector3.x, vector3.z)
        if (C === null || fraction < 0.15) continue
        ;(vector32.set(vector3.x, C, vector3.z),
          e.scrape(vector32, M, k, z, fraction),
          e.scatter(vector32, -M, -k, 0.54 * fraction, !0),
          c(vector32, W0, angle + Math.PI, fraction))
      } else c(vector3, I0, angle + Math.PI, 0.8)
  }
  function v(w, b) {
    impulse2.age += w
    for (let x of i) f(x, b)
    ;((i.length = 0), y(b.grab))
  }
  function u() {
    ;((d = null), (i.length = 0), (impulse2.age = 1), (impulse2.strength = 0))
  }
  return {
    burst: m,
    update: v,
    reset: u,
    impulse: impulse2,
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
function U0(n, position2, position3, t, r) {
  let sine = Math.sin(position2.yaw),
    cosine = Math.cos(position2.yaw)
  function i(c, f) {
    let objectByName = t?.getObjectByName(c)
    return objectByName ? new Vector3().setFromMatrixPosition(objectByName.matrixWorld) : new Vector3(position2.x + sine * f, 0, position2.z + cosine * f)
  }
  let position4 = i('Chest', 1.04),
    l = i('Pelvis', -0.95),
    h = new Vector3().subVectors(position4, l)
  ;((h.y = 0), h.lengthSq() < 0.04 && h.set(sine, 0, cosine), h.normalize())
  let vector3 = new Vector3()
  function g(c, f, y) {
    vector3.set(c.x + h.z * f, 0, c.z - h.x * f)
    let v = n(vector3.x, vector3.z)
    v !== null && ((vector3.y = v), r(vector3, h.z * f, -h.x * f, y))
  }
  ;(g(position4, 0, 1.03), g(l, 0, 0.73))
  for (let c of [-1, 1]) (g(position4, c * 0.68, 0.59), g(l, c * 0.46, 0.39))
  let magnitude = Math.hypot(position4.x - position3.x, position4.z - position3.z)
  return 0.088 * (1 - ze.smoothstep(magnitude, 3.4, 22))
}
function li(n, e) {
  let { floorAt } = e,
    t = seededRandom(33921),
    r = ni(n, e, t),
    a = Er(n, e, r),
    s = Dr(n, e),
    i = Or(r, a, s, floorAt),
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
      new MeshBasicMaterial({
        transparent: !0,
        depthWrite: !1,
        blending: De,
        toneMapped: !1,
      }),
      p.length,
    ),
    object3D = new Object3D(),
    color = new Color(),
    vector3 = new Vector3(),
    vector32 = new Vector3(0, 1, 0),
    pointLight = new PointLight(16757331, 0, 5)
  n.add(pointLight)
  let f = ai(n, pointLight),
    y = ii(e, r, a, pointLight, T),
    v = [],
    u,
    w = 0,
    b = 0,
    x = 0
  function T() {
    return p[b++ % p.length]
  }
  function S(M, point, attack, A = 1) {
    ;(y.burst(M, point, A),
      M === 'collapse' && (u = point),
      (M === 'land' || M === 'counter' || Object.hasOwn(ci, M)) &&
        v.push({
          name: M,
          point,
          attack,
        }))
  }
  function z({ name, point, attack }, A) {
    if (name === 'land' && attack?.caught) return
    if (
      (name === 'swipe' || name === 'land'
        ? i.start(attack, A) || (s.impact(attack, point), (w = Math.max(w, a.impact(attack, point) ?? 0)))
        : name === 'flood' && s.impact(attack, point),
      name === 'land')
    ) {
      if (point === A.sun) {
        let X = vector3.set(point.x, 0, point.z)
        ;(r.scatter(X, 0, 0, 0.86), (w = Math.max(w, 0.047)))
      }
      return
    }
    let C = name === 'swipe',
      j = r.slash(),
      { color: W, sparks, power, shake: shake2 } = ci[name],
      R = name === 'evade' || name === 'win' ? 0.24 : 1.16,
      position2 = vector3.set(point.x, (point.y ?? 0) + R, point.z)
    C && j && position2.copy(j.tip)
    let Y = C && j ? Math.atan2(j.velocity.x, j.velocity.z) : 0,
      floor = floorAt(position2.x, position2.z)
    for (let index = 0; index < sparks; index++) {
      let angle = C ? Y + (t() - 0.5) * 1.2 : t() * TAU,
        J = (1.7 + t() * 5.4) * power,
        position3 = T()
      ;((position3.x = position2.x),
        (position3.y = position2.y),
        (position3.fresh = !0),
        (position3.z = position2.z),
        (position3.dx = Math.sin(angle) * J),
        (position3.dy = C ? -t() * 5 : (t() * 6.2 - 1.4) * power),
        (position3.dz = Math.cos(angle) * J),
        (position3.floor = floor),
        (position3.life = position3.duration = (C ? 0.066 : 0.14) + t() * 0.18 * power),
        (position3.hue = W),
        (position3.size = 0.009 + t() * 0.015))
    }
    ;(pointLight.intensity < power * 9 && ((pointLight.intensity = power * 9), pointLight.color.setHex(W), pointLight.position.set(position2.x, position2.y + 0.19, position2.z)),
      name === 'flood' && (w = Math.max(w, shake2)),
      (x = Math.max(x, shake2)))
  }
  function P(M, k, F) {
    pointLight.intensity *= Math.exp(-17 * M)
    let A = u ? U0(floorAt, u, k.player, F?.root, r.scatter) : 0
    ;((u = null), y.update(M, k))
    let C = r.update(M, k, F),
      j = r.events(k)
    if (((w = Math.max(C, A)), (x = Math.max(x * Math.exp(-14 * M), w)), k.hunt && !k.integrated)) {
      ;(f.reset(), (pointLight.intensity = 0))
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
    for (let position2 of p) {
      if (position2.life <= 0) continue
      let _ = position2.fresh ? 0 : M
      if (((position2.fresh = !1), (position2.life -= _), position2.life <= 0)) continue
      ;((position2.x += position2.dx * _),
        (position2.z += position2.dz * _),
        (position2.y += position2.dy * _),
        (position2.dy -= _ * 23),
        position2.floor !== null &&
          position2.y < position2.floor &&
          floorAt(position2.x, position2.z) === position2.floor &&
          ((position2.y = position2.floor + 0.013), (position2.dy *= -0.28), (position2.dx *= 0.67), (position2.dz *= 0.67)))
      let fraction = clamp((1.8 * position2.life) / position2.duration)
      vector3.set(position2.dx, position2.dy, position2.dz)
      let R = Math.min(0.21, vector3.length() * 0.015)
      ;(object3D.position.set(position2.x, position2.y, position2.z),
        object3D.scale.set(position2.size * fraction, fraction * R, position2.size * fraction),
        object3D.quaternion.setFromUnitVectors(vector32, vector3.normalize()),
        object3D.updateMatrix(),
        l.setMatrixAt(W, object3D.matrix),
        l.setColorAt(W++, color.setHex(position2.hue).multiplyScalar(fraction * 1.84)))
    }
    return (Ce(l, W), j)
  }
  function V() {
    ;(r.reset(), i.reset(), y.reset(), f.reset(), a.reset(), s.reset(), (v.length = 0), (u = null))
    for (let M of p) M.life = 0
    ;((w = x = pointLight.intensity = b = 0), Ce(l, 0))
  }
  return {
    burst: S,
    slash: r.slash,
    get impulse() {
      if (y.impulse.age < 0.36) return y.impulse
      let impulse2 = f.impulse,
        impulse3 = s.impulse
      return impulse2.age < 0.36 && impulse2.strength > 0 && (impulse3.age > 0.14 || impulse2.strength >= impulse3.strength) ? impulse2 : impulse3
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
function pi(n, { radius }) {
  let uniforms = {
      seconds: {
        value: 0,
      },
      charge: {
        value: 0,
      },
      hero: {
        value: new Vector2(),
      },
    },
    shaderMaterial = new ShaderMaterial({
      uniforms,
      vertexShader: L0,
      fragmentShader: R0,
      transparent: !0,
      depthWrite: !1,
      blending: De,
      side: be,
      forceSinglePass: !0,
    }),
    mesh = new Mesh(new Tt(radius + 0.23, radius + 0.065, 1.15, 224, 1, !0), shaderMaterial)
  return (
    (mesh.name = 'Brass rim \xB7 heat'),
    (mesh.position.y = 0.575),
    n.add(mesh),
    (a, s) => {
      ;((mesh.visible = a.integrated && a.phase === 'fight'),
        (uniforms.seconds.value = a.time),
        (uniforms.charge.value = s),
        uniforms.hero.value.set(a.player.x, a.player.z))
    }
  )
}
function B0(n, { bridgeStart, radius }, t) {
  if (!t?.runClip) return () => {}
  let objectByProperty = t.root.getObjectByProperty('name', 'Root'),
    a = t.root.getObjectsByProperty('isSkinnedMesh', !0).find((c) => c.material.name === 'Sable'),
    s = objectByProperty.clone(),
    map = new Map()
  s.traverse((c) => {
    c.isBone ? ((c.matrixWorldAutoUpdate = !0), map.set(c.name, c)) : (c.visible = !1)
  })
  let p = new Ws(
      a.skeleton.bones.map((bone) => map.get(bone.name)),
      a.skeleton.boneInverses,
    ),
    group = new Group()
  group.name = 'Lion \xB7 returning shadow'
  let meshBasicMaterial = new MeshBasicMaterial({
    color: 1576734,
    side: be,
  })
  meshBasicMaterial.onBeforeCompile = (material) => {
    material.vertexShader = material.vertexShader.replace(
      '#include <skinning_vertex>',
      `#include <skinning_vertex>
 transformed.x -= .61 * transformed.y;`,
    )
  }
  let skinnedMesh = new SkinnedMesh(a.geometry, meshBasicMaterial)
  ;((skinnedMesh.frustumCulled = !1), skinnedMesh.bind(p, a.bindMatrix), group.add(s, skinnedMesh), n.add(group))
  let g = new go(group),
    m = g.clipAction(t.runClip).play()
  return (
    (m.paused = !0),
    (position2, f) => {
      if (((group.visible = f > 0), !group.visible)) return
      let v = f * 7.63,
        u = Math.max(1, Math.hypot(position2.x, position2.z - radius)),
        angle = Math.atan2(-position2.x, radius - position2.z),
        b = Math.min(v / u, 1),
        x = lerp(position2.z, radius, b) + Math.max(v - u, 0)
      if (((group.visible = x < bridgeStart), !group.visible)) return
      let T = 0.225 * smoothStep(f / 0.18)
      ;(group.position.set(lerp(position2.x, 0, b), 0.052, x),
        (group.rotation.y = angle * (1 - smoothStep((v - u + 1.28) / 2.56))),
        group.scale.set(T, 0.005, T),
        (m.time = ((v / 0.98) % 1) * t.runClip.duration),
        g.update(0))
    }
  )
}
function fi(n, e, o) {
  let t = B0(n, e, o),
    vector3 = new Vector3(),
    a,
    s = [-1, 1].map((side) => {
      let group = new Group(),
        l = new Yt(0.54, 24, 18, 0, Math.PI)
      l.rotateY(side * Math.PI * 0.5)
      let mesh = new Mesh(
          l,
          new MeshBasicMaterial({
            color: 591388,
            side: be,
          }),
        ),
        mesh2 = new Mesh(
          new Us(0.54, 28),
          new MeshBasicMaterial({
            color: 16767610,
            side: be,
            toneMapped: !1,
          }),
        )
      return (
        (mesh2.rotation.y = Math.PI * 0.5),
        group.add(mesh, mesh2),
        n.add(group),
        {
          part: group,
          side,
        }
      )
    })
  return (i, p, l) => {
    let h = !i.hunt && i.phase === 'victory'
    ;(h || (a = void 0), h && a !== i && ((a = i), i.sun ? vector3.set(i.sun.x, 0.7, i.sun.z) : vector3.copy(p)))
    let endAge = i.endAge,
      visible = h && endAge < 1.23
    for (let { part, side } of s) {
      if (((part.visible = visible), !visible)) continue
      let fraction = smoothStep(endAge / 0.62)
      ;(part.position.copy(vector3),
        part.quaternion.copy(l.quaternion),
        part.translateX(side * (0.012 + fraction * 0.94)),
        part.translateY(0.57 * fraction - 0.68 * endAge * endAge),
        part.rotateY(-side * 0.82 * fraction),
        part.rotateZ(side * 0.61 * fraction),
        part.scale.setScalar(0.81 * (1 - smoothStep((endAge - 0.42) / 0.81))))
    }
    t(vector3, h ? endAge - 0.43 : 0)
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
  let map = new Map(),
    set = new Set([...di.values()].flat())
  for (let a of set) {
    let objectByName = n.root.getObjectByName(a)
    if (!objectByName) continue
    let points = Array.from(
      {
        length: 14,
      },
      () => new Vector3(),
    )
    map.set(a, {
      bone: objectByName,
      points,
    })
  }
  let r
  return (a) => {
    let s = di.get(a?.key)
    if (!s) return
    let i = a.active > 0.37 ? 0.11 : 0.19,
      p = a.wind - a.elapsed,
      fraction = smoothStep(1 - p / (a.key === 'bank-shot' || a.key === 'the-long-jump' ? a.wind * 0.7 : 0.51))
    for (let h of s) {
      let d = map.get(h)
      if (!d) continue
      let { points: points2, bone } = d
      if (r !== a) for (let points2Item of points2) points2Item.t = -1 / 0
      if (a.elapsed !== points2[0].t) {
        let c = points2.pop()
        ;(bone.getWorldPosition(c), (c.t = a.elapsed), points2.unshift(c))
      }
      for (let index = 1; index < points2.length; index++) {
        let f = (1 - (a.elapsed - points2[index].t) / i) * fraction
        if (f <= 0 || !Number.isFinite(f)) break
        let y = (a.key === 'tail-scythe' ? 0.087 : 0.057) * f
        e(points2[index - 1], points2[index], y, a.key === 'tail-scythe' ? 7532031 : 16762233, f * 0.92)
      }
    }
    r = a
  }
}
function D0({ radius }, e, o) {
  let yaw = e.track.yaw,
    fraction = clamp((e.elapsed - 0.62) / 0.19)
  if (fraction)
    for (let index = 0; index < 152; index++) {
      let s = (index * 0.617 + e.elapsed * (1 + (index % 3))) % 1,
        position2 = st(e.track, yaw, e.wave + Math.sin(index) * To.width * 0.4, radius * Math.sin(index * 71.15)),
        p = 0.021 * (1 - s) * fraction
      position2.x ** 2 + position2.z ** 2 > radius * radius ||
        o.add(position2.x, 0.06 + 0.42 * s, position2.z, p, p * 11, p, -0.94, yaw, 0, index % 3 ? 16761449 : 6614015, 1.38)
    }
}
function E0(n, e, o) {
  let { radius } = n,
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
      let fraction = clamp(g.elapsed / g.wind),
        v = Math.round(14 + 94 * smoothStep(fraction)),
        u = 0.092 + 0.54 * smoothStep((fraction - 0.34) / 0.64)
      for (let index = 0; index < v; index++) {
        let b = a[index],
          x = s[index % s.length],
          T = x.shape === 'arc',
          S = T ? 2 * x.outer * x.arc : x.length,
          z = (b.phase + g.elapsed * (1.3 + b.shift)) % 1,
          P = (b.shift + (g.elapsed * b.speed) / Math.max(S, 1.5)) % 1,
          V = b.phase * 0.14,
          M = T ? x.yaw + x.arc * (2 * P - 1) : x.yaw,
          position2 = T ? st(x, M, x.outer - V) : st(x, M, x.length * P, Math.sign(b.phase - 0.5) * (x.width - V))
        if (position2.x * position2.x + position2.z * position2.z > radius * radius) continue
        let F = T ? M + Math.PI * 0.5 : M,
          A = x.active ? 1 : u,
          C = 4 * z * (1 - z),
          j = b.width * C,
          hue = x.kind === 'low' ? 12185087 : index % 4 ? 16756040 : 16772541
        e.add(
          position2.x,
          0.05 + C * b.phase * (0.043 + A * 0.22),
          position2.z,
          j,
          j * (3 + b.speed * 0.68),
          j,
          1.4 - 0.28 * z,
          F,
          0,
          hue,
          A * C,
        )
        let I = g.key === 'fault-line' && x.shape === 'strip'
        f &&
          !I &&
          x.active &&
          i.length < 37 &&
          index % 2 &&
          i.push({
            x: position2.x,
            z: position2.z,
            angle: b.spin,
            speed: b.speed * 0.26,
            rise: b.phase * 3.64 + 1.34,
            size: b.width * 4.81,
            hue,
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
    objectByName = e?.root.getObjectByName('Tail_17'),
    vector3 = new Vector3(),
    vector32 = new Vector3()
  return (d, g) => {
    if ((s(d, g), !d)) return
    i(d)
    let fraction = clamp(d.elapsed / d.wind)
    if (d.key === 'tail-scythe' || d.key === 'sundial') {
      let c = d.key === 'tail-scythe',
        fraction2 = c ? smoothStep((fraction - 0.58) / 0.47) : fraction,
        y = d.direction + lerp(-d.arc, d.arc, fraction2),
        position2 = st(d.origin, y, d.reach)
      if (
        (c && objectByName ? objectByName.getWorldPosition(vector3) : vector3.set(d.origin.x, 0.09, d.origin.z),
        vector32.set(position2.x, c ? 0.18 : 0.09, position2.z),
        o(vector3, vector32, c ? 0.043 : 0.062, c ? 6937855 : 16761449, c ? fraction2 : 0.87),
        c)
      )
        for (let index = 0; index < 52; index++) {
          let w = (index * 0.618 + d.elapsed * 3) % 1,
            position3 = st(d.origin, y - w * 0.61, d.reach * (1 - 0.17 * ((index * 0.482) % 1))),
            x = 0.024 * (1 - w)
          t.add(position3.x, 0.06 + 0.29 * w, position3.z, x, x * 6, x, 1.49, y, 0, 7533567, fraction2)
        }
    }
    if ((d.key === 'black-noon' && !d.resolved && D0(n, d, t), d.key === 'pinwheel')) {
      let c = d.axis + d.side * 1.68 * d.progress
      for (let index2 = 0; index2 < 3; index2++)
        r.add(0, 1.27, 0, 1.25, 1.25, 1.25, Math.PI / 2 + index2 * 0.27, c + index2 * 2.08, 0, 16761449, 1.14)
    }
  }
}
function hi(n, e) {
  let { radius } = e,
    t = seededRandom(58960),
    r = e.leafSprite(n, t),
    geometry = new ge(1, 1, 2, 1).rotateX(-Math.PI / 2)
  ;(geometry.attributes.position.setY(1, 0.11), geometry.attributes.position.setY(4, 0.058))
  let s = Xe(
    n,
    'Lion \xB7 windblown leaves',
    geometry,
    new MeshLambertMaterial({
      map: r,
      alphaTest: 0.41,
      side: be,
      emissive: 1180674,
    }),
    384,
  )
  s.receiveShadow = !0
  let object3D = new Object3D(),
    color = new Color(0.85, 0.022, 0.005),
    l = new Color(1.6, 0.28, 0.009),
    h = new Color(2.5, 1.25, 0.18),
    d = Array.from(
      {
        length: s.instanceMatrix.count,
      },
      () => ({
        a: t(),
        b: t(),
        c: t(),
        spin: t() * TAU,
        ember: color.clone().lerp(l, t() ** 0.59),
        leaf: color.clone().multiplyScalar(0.43 + t() * 0.77),
      }),
    ),
    g = 0
  function m(position2, angle, b, x, T, S, z, P) {
    let V = position2.x + Math.sin(angle) * b + Math.cos(angle) * x,
      M = position2.z + Math.cos(angle) * b - Math.sin(angle) * x
    V * V + M * M > (radius + 1.8) ** 2 ||
      (object3D.position.set(V, T, M),
      object3D.scale.setScalar(S),
      object3D.rotation.set(z, z * 2.39, z * 0.67),
      object3D.updateMatrix(),
      s.setMatrixAt(g, object3D.matrix),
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
    for (let zone of u.zones) {
      if (zone.shape !== 'strip') continue
      let b = Math.max(0, Math.round(zone.length * 4.96))
      for (let index = 0; index < b; index++) {
        let T = d[index],
          angle = T.spin + u.elapsed * (4.5 + T.b * 2),
          angle2 = zone.length * T.a * 0.43 - u.elapsed * 5.7
        m(
          zone,
          zone.yaw,
          zone.length * T.a,
          (Math.sin(angle) * 0.47 + Math.cos(angle2) * 0.49) * zone.width,
          0.31 + T.c * 2.41 + 0.19 * Math.cos(angle) + 0.11 * Math.sin(angle2),
          (0.19 + T.b * 0.23) * smoothStep(u.winding / 0.37),
          angle,
          mo(zone) ? T.leaf : T.ember,
        )
      }
    }
  }
  function v(u) {
    let w = smoothStep((u.winding - 0.93) / 0.07) + smoothStep(u.progress) * 5.5,
      b = Math.min(u.elapsed, 0.34) + w
    for (let x of d) {
      let spin = x.spin,
        S = (0.33 + 0.67 * x.a) * 10 + w * (3 + 1.9 * x.b)
      m(
        u.origin,
        spin,
        S,
        0.48 * Math.sin(spin + b * 6),
        0.41 + x.c * 2.5 + 0.37 * Math.cos(b * 3.4 + spin),
        (0.18 + 0.13 * x.b) * smoothStep(u.elapsed / 0.21) * smoothStep((1 - u.progress) / 0.17),
        b * 3.6 + x.spin,
        x.leaf,
      )
    }
  }
  return (u) => {
    if (((g = 0), u?.key === 'inhale' && f(u), u?.key === 'falling-leaf')) {
      let object = u.objects[0]
      ;(object3D.position.set(object.x, object.y, object.z),
        object3D.rotation.set(1.49, object.yaw, Math.cos(u.winding * TAU * 2) * 0.74, 'YXZ'),
        object3D.scale.setScalar(2.21),
        object3D.updateMatrix(),
        s.setMatrixAt(g, object3D.matrix),
        s.setColorAt(g, h),
        g++)
    }
    ;(u?.key === 'red-wind' && y(u), u?.key === 'last-breath' && v(u), Ce(s, g))
  }
}
var O0 = vertexSource7,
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
function ns(n, WAKE) {
  let o = WAKE ? 32 : 64,
    t = WAKE ? 24 : 52,
    geometry = new ge(2, 2, t),
    instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(geometry.index),
    instancedBufferGeometry.setAttribute('position', geometry.attributes.position),
    instancedBufferGeometry.setAttribute('uv', geometry.attributes.uv))
  let [s, i, p, l] = ['rootPoint', 'tipPoint', 'helix', 'energy'].map((y) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(4 * o), 4)
      return (instancedBufferAttribute.setUsage(Re), instancedBufferGeometry.setAttribute(y, instancedBufferAttribute), instancedBufferAttribute)
    }),
    shaderMaterial = new ShaderMaterial({
      defines: {
        SEGMENT_STEP: 1 / t,
        WAKE,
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
      blending: WAKE ? Ms : De,
      vertexShader: O0,
      fragmentShader: Y0,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = WAKE ? 'Lion \xB7 eclipse wakes' : 'Lion \xB7 solar filaments'),
    (mesh.visible = !1),
    (mesh.frustumCulled = !1),
    (mesh.renderOrder = WAKE ? 4 : 6),
    n.add(mesh))
  let color = new Color(),
    instanceCount = 0
  function c(position2, position3, u, w, b, x, T, S = 0, z = 1.47) {
    if (instanceCount >= o || w < 0.006) return
    let magnitude = Math.hypot(position2.x - position3.x, position2.y - position3.y, position2.z - position3.z)
    if (magnitude < 0.04) return
    let V = WAKE ? 0 : Math.min(b * 0.65, magnitude * 0.035)
    ;(s.setXYZW(instanceCount, position2.x, position2.y, position2.z, b),
      i.setXYZW(instanceCount, position3.x, position3.y, position3.z, V),
      p.setXYZW(instanceCount, x, T, z * 2 * Math.PI, S),
      color.setHex(u),
      l.setXYZW(instanceCount, color.r, color.g, color.b, w),
      instanceCount++)
  }
  function f(y) {
    ;((mesh.visible = instanceCount > 0),
      (instancedBufferGeometry.instanceCount = instanceCount),
      instanceCount &&
        ((shaderMaterial.uniforms.seconds.value = y),
        (s.needsUpdate = i.needsUpdate = p.needsUpdate = l.needsUpdate = !0)),
      (instanceCount = 0))
  }
  return {
    add: c,
    flush: f,
  }
}
function gi(
  sunAge = {
    value: -1,
  },
) {
  return new ShaderMaterial({
    toneMapped: !1,
    uniforms: {
      seconds: {
        value: 0,
      },
      sunAge,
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
  let geometry = new jt(1, n),
    attribute = geometry.getAttribute('position'),
    vector3 = new Vector3()
  for (let index = 0; index < attribute.count; index++) {
    vector3.fromBufferAttribute(attribute, index)
    let { x: a, y: s, z: i } = vector3,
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
    ;(vector3.multiplyScalar(l * (1 + 0.12 * p)), attribute.setXYZ(index, vector3.x * 0.93 + 0.17 * vector3.y, vector3.y + 0.14 * vector3.z, vector3.z))
  }
  return (geometry.computeVertexNormals(), geometry)
}
function mi() {
  let meshStandardMaterial = new MeshStandardMaterial({
    roughness: 0.44,
    metalness: 0.33,
    flatShading: !0,
  })
  return (
    (meshStandardMaterial.onBeforeCompile = (material) => {
      let o = `varying vec3 mineral;
varying float cut;
`
      ;((material.vertexShader =
        o +
        material.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      mineral=position;
      cut=float(gl_InstanceID)*3.482;
    `,
        )),
        (material.fragmentShader =
          o +
          Te +
          material.fragmentShader.replace(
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
    meshStandardMaterial
  )
}
var Ct = 16751130,
  as = 7595263,
  Qe = 16731154,
  rs = 12737023
function Fe(n, position2, angle, t, r) {
  return n.set(position2.x + Math.sin(angle) * t, r, position2.z + Math.cos(angle) * t)
}
function yi(n, { gateHeight, innerRing, outerRing, radius }, a) {
  let s = ns(n, !1),
    i = ns(n, !0),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    g = new Vector3(),
    m = new Vector3()
  function c(x, T, S, z, P, V = 0) {
    s.add(x, T, S, z, 0.19 + P * 0.14, V, P * 0.13)
    for (let index = 0; index < 2; index++) s.add(x, T, S, z * 0.72, 0.14 + P * 0.09, V, P, Math.PI * index, 1.86)
  }
  function f(x, T, S, z, P, V) {
    ;(i.add(x, T, S, z * 0.86, P, V, P * 0.19),
      s.add(x, T, S, z * 0.86, P * 0.19, V, P * 0.29, 0.7, 1.21),
      s.add(x, T, S, z * 0.48, P * 0.15, V, P * 0.48, 3.97, 1.72))
  }
  function y(x, T, S, z, P, V, M, k) {
    for (let index = 0; index < k; index++) {
      let A = V + (TAU * index) / k
      ;(Fe(vector3, x, A, S, T),
        Fe(vector32, x, A + TAU / k, S, T),
        s.add(vector3, vector32, z, P, 0.21, M * (0.61 + 0.31 * Math.sin(A * 3)), 0.21, A, 1.12))
    }
  }
  function v(x, T, S, z, P, V, M) {
    let fraction = clamp(S - 0.32)
    ;(g.lerpVectors(x, T, S),
      m.lerpVectors(x, T, fraction),
      (g.y += 4 * z * S * (1 - S)),
      (m.y += 4 * z * fraction * (1 - fraction)),
      a(g, P, M),
      f(m, g, Qe, V, P * 1.14, z * (S - fraction) ** 2))
  }
  function u(x, T, S, z) {
    let elapsed = x.elapsed,
      fraction = smoothStep((x.winding - 0.22) / 0.68)
    for (let index = 0; index < x.objects.length; index++) {
      let object = x.objects[index]
      if (object.type === 'orb') {
        if (x.key === 'black-rain') {
          let F = 1 - clamp((object.y - 0.29) / 6.53),
            A = Math.sin(object.x * 2.17 + object.z * 8.34) * Math.PI
          ;(Fe(vector34, object, A, 2.2, 6.82 + 0.54 * Math.sin(A + elapsed * 3)),
            v(vector34, vector33.set(object.x, 0.29, object.z), F, 0.97, object.size * fraction, S, z))
          continue
        }
        if (x.key === 'sunspots') {
          if (
            (vector34.set(x.gate.x, gateHeight, x.gate.z),
            v(vector34, object, smoothStep(x.winding), 7.55, object.size, S * (1 - smoothStep(x.progress / 0.28)), z),
            x.live)
          ) {
            let outer = x.zones[index * 2 + 1].outer
            y(object, 0.16, outer, Qe, S * 0.74, elapsed, 0.62, 8)
          }
          continue
        }
        if ((a(object, object.size, z), x.key === 'black-marble' || x.key === 'orbit' || x.key === 'fracture')) {
          let F =
              x.key === 'orbit'
                ? Math.atan2(object.x - x.origin.x, object.z - x.origin.z) + (x.side * Math.PI) / 2
                : Math.atan2(object.x - x.origin.x, object.z - x.origin.z),
            A = Math.min(9, 2.4 + object.size * 4) * smoothStep(x.progress / 0.18)
          ;(Fe(vector3, object, F, -A, object.y + object.size * 0.49),
            f(vector3, object, rs, S, object.size * 1.32, 0.46),
            x.key === 'orbit' && c(T, object, Qe, S * 0.73, 0.27, 0.68))
        }
        if (x.key === 'false-moon') {
          let fraction2 = smoothStep((x.winding - 0.27) / 0.73),
            outer2 = x.zones[0].outer
          for (let index2 = 0; index2 < 5; index2++) {
            let j = (TAU * index2) / 5 + elapsed * 1.62
            ;(Fe(vector3, object, j, outer2 * (1 - smoothStep(x.progress)), 0.09),
              Fe(vector32, object, j + 1.8, object.size * 0.91, object.y),
              f(vector3, vector32, Qe, S * fraction2 * 0.87, 1.15, 1.24))
          }
          y(object, object.y, 2.81, Ct, S * fraction2, -elapsed, 1.16, 8)
        }
      }
    }
    if (x.key === 'fracture' && x.objects.length === 2) {
      let M = x.zones.at(-1).kind === 'low' ? as : Qe
      c(x.objects[0], x.objects[1], M, S, 0.16)
    }
    if (x.key === 'shadow-bite')
      for (let zone of x.zones)
        (Fe(vector3, zone, zone.yaw, 0, 0.22), Fe(vector32, zone, zone.yaw, zone.length, 0.61), f(vector3, vector32, rs, S, 1.34, 0.86))
  }
  function w(x, from, S, z) {
    let gate = x.gate
    if (!gate) return
    let fraction = smoothStep(x.elapsed / 0.61)
    ;(vector3.set(gate.x, gateHeight, gate.z).lerp(from, 1 - fraction), (vector3.y += 2.52 * Math.sin(fraction * Math.PI)))
    let fraction2 = smoothStep((z - 0.61) / 0.39)
    if (x.key === 'black-noon' || x.shade) {
      let k = x.key === 'black-noon' ? as : Ct
      if (
        (c(from, vector3, k, S * (0.27 + 0.52 * fraction2), 0.86, 1.28),
        x.other && c(from, vector32.set(x.other.x, gateHeight, x.other.z), Ct, S * fraction2, 0.87, 2.14),
        x.shade)
      ) {
        let F = gate.yaw + Math.PI
        for (let index = 0; index < 7; index++) {
          let C = F + (index - 3) * 0.25 + 0.12 * Math.sin(x.elapsed * 5 + index)
          ;(Fe(vector32, gate, C, radius * (0.5 + 0.47 * fraction2), 0.25), s.add(vector3, vector32, Ct, S * fraction2 * 0.42, 0.45, 1.78, 0.6, index))
        }
      }
    }
    if ((x.key === 'bank-shot' || x.key === 'the-long-jump') && x.flight) {
      let gate2 = x.ascent.gate,
        fraction3 = smoothStep((x.elapsed - x.ascent.peak + 0.24) / 0.35)
      for (let A = -1; A <= 1; A += 2)
        (Fe(vector3, gate2, gate.yaw + (A * Math.PI) / 2, 2.33, gateHeight),
          Fe(vector32, from, gate.yaw + (A * Math.PI) / 2, 0.79, from.y),
          f(vector3, vector32, Ct, S * fraction3, 1.1, 2.07))
    }
    if (
      x.key === 'needles-eye' &&
      (vector32.set(x.target.x, 0.21, x.target.z), c(vector3, vector32, Ct, S * (0.19 + 0.77 * fraction2), 0.98 - 0.76 * fraction2), x.live)
    )
      for (let index2 = 0; index2 < 8; index2++)
        (Fe(vector33, x.target, (TAU * index2) / 8, 2.12, 0.14), s.add(vector32, vector33, Qe, S, 0.38, 2.52, 0.24, index2))
    if (x.key === 'scissors')
      for (let index3 = 0; index3 < x.walls.length; index3++) {
        let { gate: gate3 } = x.walls[index3]
        ;(vector3.set(gate3.x, gateHeight, gate3.z), c(vector3, x.objects[index3], Ct, S * (0.31 + 0.62 * fraction2), 0.47))
      }
  }
  function b(x, T, S, z, P) {
    let elapsed = x.elapsed
    if (x.key === 'halo' || x.key === 'duskfall') {
      let M = x.key === 'halo' ? outerRing : innerRing,
        k = x.key === 'halo' ? 0.17 : x.ceiling
      if (
        (y(Ke, k, M, Ct, z * P, elapsed * 0.22, 1.32, 16),
        x.key === 'halo' && y(Ke, 0.21, innerRing, Qe, z * P, -elapsed * 0.28, 2.15, 12),
        x.key === 'duskfall')
      )
        for (let index = 0; index < 9; index++) {
          let A = elapsed * 0.49 + (TAU * index) / 9
          ;(Fe(vector3, Ke, A, innerRing, k), Fe(vector32, Ke, A + 0.69, innerRing * 0.17, k + 0.67), f(vector32, vector3, Qe, z * 0.83, 1.35, 0.51))
        }
    }
    if (x.key === 'thunderhead' || x.key === 'molt' || x.key === 'high-water') {
      let zone = x.zones[0],
        k = zone.kind === 'low',
        F = z * (x.live ? 1 : 0.29 * P),
        A = k ? 20 : 12
      for (let index2 = 0; index2 < A; index2++) {
        let j = zone.yaw - zone.arc + (2 * zone.arc * index2) / A,
          outer = zone.outer
        ;(Fe(vector3, zone, j, outer, 0.21),
          Fe(vector32, zone, j + (2 * zone.arc) / A, outer, 0.21),
          s.add(vector3, vector32, k ? as : Qe, F, 0.27, k ? 0.09 : 0.49, k ? 0.047 : 0.24, index2))
      }
    }
    if (
      ((x.key === 'glass-house' || x.key === 'tax-of-light') &&
        (vector3.set(x.focus.x, x.key === 'glass-house' ? 2.1 : 0.78, x.focus.z),
        x.key === 'tax-of-light'
          ? c(vector3, vector32.set(T.player.x, T.player.y + 0.79, T.player.z), Qe, z, 0.36, 0.73)
          : (c(S, vector3, Qe, z * 0.41, 0.32, 2.16),
            y(x.target, 3.45 * P, x.cageRadius, Qe, z * 0.72, elapsed * 0.32, 0.43, 12))),
      x.key === 'red-wind' || x.key === 'meridian' || x.key === 'compass-rose' || x.key === 'pinwheel')
    )
      for (let zone2 of x.zones) {
        if (mo(zone2) || zone2.length < 0.08) continue
        let k = x.key === 'meridian' ? 2.18 : 1.1
        ;(Fe(vector3, zone2, zone2.yaw, 0, k * 0.28),
          Fe(vector32, zone2, zone2.yaw, zone2.length, k),
          c(vector3, vector32, x.key === 'red-wind' ? Qe : Ct, z * (0.14 + 0.56 * P), 0.36, k * 0.62))
      }
    if (x.key === 'inhale' || x.key === 'last-breath') {
      let M = x.key === 'inhale'
      for (let index3 = 0; index3 < 7; index3++) {
        let F = x.direction + (index3 - 3) * (M ? 0.081 : 0.16)
        ;(Fe(vector3, x.origin, F, 1.81, 1.56),
          Fe(vector32, x.origin, F, M ? x.reach : 16, 0.39 + Math.sin(index3 * 4 + elapsed * 3) * 0.31),
          f(M ? vector32 : vector3, M ? vector3 : vector32, M ? rs : Qe, z * P * 0.48, 1.17, 0.16))
      }
    }
    if (x.key === 'skewer' || x.key === 'falling-leaf') {
      let object = x.objects[0]
      ;(vector3.set(object.x, object.y + 3.28, object.z), c(vector3, object, Ct, z, 0.64 * (1 - P * 0.76)))
    }
    if (x.key === 'broadside' || x.key === 'gutter' || x.key === 'stone-skip')
      for (let object2 of x.objects) {
        if (x.key === 'stone-skip' && !x.live) continue
        let k = x.key === 'stone-skip' && object2.size < 0.5,
          F = k ? Math.atan2(object2.x - x.end.x, object2.z - x.end.z) : object2.yaw,
          A = k ? Math.min(2.1, Math.hypot(object2.x - x.end.x, object2.z - x.end.z)) : Math.min(4.3, x.progress * 18)
        ;(Fe(vector3, object2, F, -A, object2.y + 0.36), f(vector3, object2, Qe, z * 0.78, 0.64, 0.12))
      }
  }
  return (x, T, S, z) => {
    if (T) {
      let fraction = smoothStep(T.elapsed / T.wind),
        fraction2 = smoothStep((T.wind + T.active - T.elapsed) / 0.12),
        M = smoothStep(T.elapsed / 0.19) * fraction2
      ;(T.extra && (u(T, S, M, z), b(T, x, S, M, fraction)), w(T, S, M, fraction))
    }
    ;(s.flush(x.time), i.flush(x.time))
  }
}
function X0(n, e) {
  let o = n(),
    t = (angle, i, p) => [Math.sin(angle) * i, p, Math.cos(angle) * i],
    r = 16,
    a = TAU / r
  for (let index = 0; index < r; index++) {
    let i = index * a + 0.013,
      p = i + a - 0.026,
      l = 0.92 + 0.08 * e(),
      h = 0.064 + 0.042 * e(),
      d = index % 2 ? 0.34 : 0.16,
      g = e() * 21,
      m = [t(i, d, h), t(i, l - 0.09, h), t(p, l - 0.08, h), t(p, d, h)],
      c = [t(i, d, 0), t(i, l, 0), t(p, l, 0), t(p, d, 0)],
      f = [t(i, d, -0.12), t(i, l - 0.03, -0.11), t(p, l - 0.08, -0.14), t(p, d, -0.12)]
    o.stone(m, 0.76 + 0.24 * e(), g)
    for (let index2 = 0; index2 < 4; index2++) {
      let v = (index2 + 1) % 4
      ;(o.stone([m[index2], c[index2], c[v], m[v]], 0.62, g), o.stone([c[index2], f[index2], f[v], c[v]], 0.23, g))
    }
    o.stone(f.reverse(), 0.32, g)
  }
  return o.geometry()
}
function xi(n, e, o, t, r, a) {
  let s = seededRandom(1893),
    i = Hn(n, e),
    slabs = o(n, 'slabs', Zn(e.surfaces, s, 7), i, 24),
    discs = o(n, 'discs', X0(e.surfaces, s), i, 1),
    vector3 = new Vector3(0, 1, 0),
    d = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    quaternion4 = new Quaternion(),
    c = new Quaternion(),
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
    let sine = Math.sin(b.direction),
      cosine = Math.cos(b.direction),
      S = 7,
      z = b.count - b.zones.length,
      P = (S - 1) / 2
    for (let index = 0; index < b.zones.length; index++) {
      let zone = b.zones[index]
      if (!zone.active) break
      let k = (2 * zone.width) / S,
        fraction = easeOutCubic(zone.rise * 0.78)
      if (fraction < 0.001) continue
      let A = fraction * (0.42 + 0.74 * zone.rise)
      for (let index2 = 0; index2 < S; index2++) {
        let j = f[((z + index) * S + index2) % f.length],
          W = (index2 - P) * k,
          I = (0.5 + j.offset) * zone.length,
          _ = zone.x + W * cosine + I * sine,
          L = zone.z - W * sine + I * cosine
        if (_ * _ + L * L > e.radius ** 2) continue
        let R = index2 - P,
          Y = (1 - 0.16 * Math.abs(R)) * j.height * fraction * (a ? 1.12 : 1.94),
          O = b.direction + j.yaw * (Math.abs(R) === P ? 0.8 : 3.3),
          X = j.offset < 0 ? -1 : 1
        ;(y(_, L, b.direction, k, zone.length * 0.85, fraction),
          slabs.add(
            _,
            Y - 0.05,
            L,
            k * 1.21,
            Y + 0.38,
            zone.length * j.depth,
            -j.pitch * fraction * X,
            X < 0 ? O + Math.PI : O,
            -R * 0.083 * fraction * X,
            16733980,
            A,
          ))
      }
    }
  }
  function u(position2) {
    let fraction = easeOutCubic(position2.rise)
    if (fraction < 0.001) return
    let sine = Math.sin(position2.yaw),
      cosine = Math.cos(position2.yaw),
      z = (position2.width * 2) / 5
    for (let index = 0; index < 5; index++) {
      let V = f[index],
        M = (index - 2) * z,
        k = position2.x - sine * 0.55 + cosine * M,
        F = position2.z - cosine * 0.55 - sine * M
      if (k * k + F * F > e.radius ** 2) continue
      let A = V.height * (1.48 - 0.24 * Math.abs(index - 2)) * fraction
      ;(y(k, F, position2.yaw, z * 1.25, 0.94, fraction),
        slabs.add(
          k,
          A - 0.04,
          F,
          z * 1.42,
          A + 0.34,
          0.97 * V.depth,
          -V.pitch * fraction,
          position2.yaw + V.yaw,
          V.offset,
          16757814,
          0.53 * fraction,
        ))
    }
  }
  function w(b, x) {
    let { x: T, y: S, z, yaw, size } = x,
      { rise, flight } = b
    if (rise < 0.001) return
    let F = a ? 0 : 5.7 * flight + 1.12 * rise,
      A = a ? 0 : Math.sin(flight * TAU) * 0.26,
      C = rise * 0.34 * (1 - flight),
      j = size * (0.84 + 0.16 * rise)
    ;(quaternion4.setFromEuler(euler2.set(C, yaw, A)),
      quaternion4.multiply(c.setFromAxisAngle(vector3, F)),
      discs.add(T, S, z, j, j, j, quaternion4, 0, 0, 16745001, 1.15 * rise),
      y(T, z, yaw, size * 1.34, size * 1.29, 0.92 * rise),
      quaternion4.multiply(d),
      r.add(T, S, z, j, j, j * 0.42, quaternion4, 0, 0, 16761172, rise))
  }
  return {
    slabs,
    discs,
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
  return new ShaderMaterial({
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
  return new ShaderMaterial({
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
var Q0 = fragmentSource8,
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
    object3D = new Object3D(),
    color = new Color()
  function l(d, g, m, c, f, y, v, u, w, b, x = 1) {
    s >= r ||
      (object3D.position.set(d, g, m),
      object3D.scale.set(c, f, y),
      v?.isQuaternion ? object3D.quaternion.copy(v) : object3D.rotation.set(v, u, w, 'YXZ'),
      object3D.updateMatrix(),
      a.setMatrixAt(s, object3D.matrix),
      a.setColorAt(s, color.setHex(b).multiplyScalar(x)),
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
  let group = new Group(),
    shaderMaterial = new ShaderMaterial({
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
  n.add(group)
  let r
  ;(e?.root.traverse((mesh) => {
    if (
      !mesh.isSkinnedMesh ||
      (mesh.skeleton.bones[mesh.geometry.attributes.skinIndex.getX(0)] === e.orb && (r = mesh),
      !mesh.visible || !['Sable', 'Coat', 'Porcelain', 'Gold'].includes(mesh.material.name))
    )
      return
    let skinnedMesh = new SkinnedMesh(mesh.geometry, shaderMaterial)
    ;((skinnedMesh.name = 'Lion \xB7 apparition'),
      (skinnedMesh.bindMode = zs),
      skinnedMesh.bind(mesh.skeleton, mesh.bindMatrix),
      (skinnedMesh.frustumCulled = !1),
      group.add(skinnedMesh))
  }),
    (group.matrixAutoUpdate = !1))
  let matrix4 = new Matrix4()
  return (visible, position2) => {
    ;(r && (r.visible = visible),
      (group.visible = !!position2),
      !(!position2 || !e) &&
        (matrix4.copy(e.root.matrixWorld).invert(),
        group.matrix.makeRotationY(position2.yaw).setPosition(position2.x, position2.y, position2.z).multiply(matrix4),
        (group.matrixWorldNeedsUpdate = !0)))
  }
}
function J0(n) {
  let mesh = new Mesh(
    new ge(2, 2),
    new ShaderMaterial({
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
    (mesh.name = 'Lion \xB7 sun star'),
    (mesh.renderOrder = 7),
    n.add(mesh),
    (o, t, r, a) => {
      ;((mesh.visible = r > 0),
        mesh.visible &&
          (mesh.position.copy(o),
          mesh.scale.setScalar(r),
          mesh.quaternion.copy(t.quaternion),
          (mesh.material.uniforms.intensity.value = a)))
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
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  return (i) => {
    if (!i || i.elapsed > 0.87) return
    let [p, l, h] = o[i.id - 1]
    if (!(!p || !l || !h)) {
      ;(p.getWorldPosition(vector3), l.getWorldPosition(vector32), h.getWorldPosition(vector33))
      for (let index = 0; index < 31; index++) {
        let fraction = clamp((i.elapsed - 0.006 * index) / 0.57)
        if (fraction === 0 || fraction === 1) continue
        let fraction2 = smoothStep(fraction / 0.62)
        vector34.copy(vector3)
          .lerp(vector32, fraction2)
          .lerp(vector33, fraction2 * fraction2)
        let c = Math.max(0, fraction - 0.36),
          angle = 2.4 * index + 0.48 * fraction,
          y = 0.026 * (1 - c) * Math.sin(fraction * Math.PI)
        e.add(
          vector34.x + Math.cos(angle) * c * 0.91,
          vector34.y + 1.81 * c,
          vector34.z + Math.sin(angle) * c * 0.91,
          y,
          y * 4,
          y,
          angle * 0.15,
          angle,
          c,
          index % 4 ? io : co,
          1.61,
        )
      }
    }
  }
}
function wi(n, e, o) {
  let { gateHeight, radius } = e,
    a = xt(n, 'sparks', new ut(), new MeshBasicMaterial(qo), 400),
    material = N0(),
    material2 = is(Q0, !0),
    material3 = is(Z0),
    l = is(H0),
    h = new ge(2, 2),
    d = xt(n, 'rays', new ge(2, 1), material, 138),
    g = xt(n, 'solar', h, material2, 40),
    m = xt(n, 'pool', h, l, 40),
    c = xt(
      n,
      'gems',
      new ut(),
      new MeshStandardMaterial({
        metalness: 0.49,
        roughness: 0.23,
        emissive: 6501120,
      }),
      64,
    ),
    meshStandardMaterial = new MeshStandardMaterial({
      map: e.paving(n)?.map ?? null,
      roughness: 0.63,
      metalness: 0.051,
      flatShading: !0,
    }),
    y = xt(n, 'rubble', ss(1), meshStandardMaterial, 64),
    v = xt(n, 'satellites', ss(5), mi(), 6),
    u = xt(n, 'ceiling', h, material3, 1),
    material4 = gi(material2.uniforms.sunAge),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    x = xt(n, 'spheres', new Yt(1, 28, 18), material4, 48),
    T = yi(n, e, X),
    S = xt(n, 'halos', new ht(1, 0.017, 6, 64), new MeshBasicMaterial(qo), 64),
    z = xi(n, e, xt, m, S, matches),
    P = J0(n),
    V = K0(o, a),
    M = $0(n, o),
    k = hi(n, e),
    F = fi(n, e, o),
    A = [a, d, c, z.slabs, y, v, z.discs, u, x, S, g, m],
    vector3 = new Vector3(0, 1, 0),
    vector32 = new Vector3(),
    quaternion4 = new Quaternion(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    L = new Vector3(),
    objectByName = o?.root.getObjectByName('Paw_FL'),
    G = ui(e, o, O, a, S, y),
    objectByName2 = o?.root.getObjectByName('Jaw')
  function O(position2, position3, oe, ne, D = 1) {
    vector32.subVectors(position3, position2)
    let N = vector32.length()
    N < 0.005 ||
      (quaternion4.setFromUnitVectors(vector3, vector32.normalize()),
      d.add((position2.x + position3.x) * 0.5, (position2.y + position3.y) * 0.5, (position2.z + position3.z) * 0.5, oe, N, oe, quaternion4, 0, 0, ne, D))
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
  function Q(B, from, oe, ne) {
    let fraction = smoothStep(B.elapsed / 0.61)
    ;(L.set(B.gate.x, gateHeight, B.gate.z).lerp(from, 1 - fraction),
      (L.y += 2.52 * Math.sin(fraction * Math.PI)),
      X(L, 0.26 + fraction * 0.58, oe),
      vector33.set(B.gate.x, gateHeight, B.gate.z))
    let fraction2 = clamp(B.elapsed / B.wind),
      fraction3 = smoothStep((fraction2 - 0.37) / 0.65)
    for (let index = 0; index < 58; index++) {
      let H = (index + 0.49 * Math.sin(index * 39.7)) / 57 - 0.5,
        angle = B.gate.yaw + Math.PI + H * 2.07,
        ce = radius * (0.33 + 0.17 * (1 - 2 * Math.abs(H)) + 0.123 * Math.sin(index * 71 + ne * 2.4))
      ;(vector34.set(vector33.x + Math.sin(angle) * ce, 0.13, vector33.z + Math.cos(angle) * ce),
        vector34.lerp(vector33, 1 - fraction3),
        fraction3 > 0.025 &&
          O(vector33, vector34, 0.013 + 0.019 * (index % 3), index % 3 ? io : co, 0.036 + 0.17 * fraction3 + 0.25 * Number(B.resolved)))
    }
    for (let index2 = 0; index2 < 226; index2++) {
      let H = (ne * 1.3 + index2 * 0.618) % 1,
        angle2 = B.gate.yaw + Math.PI + Math.sin(index2 * 16.2) * 1.07,
        ce = radius * (0.14 + 1.68 * H),
        ie = B.gate.x + Math.sin(angle2) * ce,
        pe = B.gate.z + Math.cos(angle2) * ce
      if (
        ie * ie + pe * pe > radius * radius ||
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
      let ke = (0.007 + 0.011 * (index2 % 3)) * fraction3
      a.add(
        ie,
        0.13 + 1.43 * (0.5 + 0.5 * Math.sin(index2 + ne * 2)),
        pe,
        ke,
        ke * 8,
        ke,
        1.57,
        angle2,
        0,
        index2 % 3 ? io : co,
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
    for (let index = 0; index < 9; index++) {
      let H = index / 9,
        ee = (index + 1) / 9
      ;(vector33.set(oe + 0.16 * Math.sin(index * 4), N * H, ne + 0.15 * Math.sin(index * 7)),
        vector34.set(oe + 0.16 * Math.sin((index + 1) * 4), N * ee, ne + 0.15 * Math.sin((index + 1) * 7)),
        O(vector33, vector34, 0.036, gn, se))
    }
    if (D)
      for (let index2 = 0; index2 < 20; index2++) {
        let angle = (TAU * index2) / 20,
          ee = B.target.x + B.cageRadius * Math.cos(angle),
          ce = B.target.z + B.cageRadius * Math.sin(angle)
        if (Math.hypot(ee - oe, ce - ne) < 0.6) continue
        let ie = N * 0.5 * smoothStep(B.elapsed / B.wind)
        c.add(ee, ie, ce, 0.053, ie, 0.053, 0, angle, 0, 12816639)
      }
  }
  function Z(B, K) {
    let echo,
      flash = 0
    if (B.sunMarks)
      for (let sunMark of B.sunMarks) {
        if (B.elapsed > sunMark.end) continue
        let fraction = clamp(B.elapsed / sunMark.impact),
          fraction2 = clamp((B.elapsed - sunMark.impact) / (sunMark.end - sunMark.impact)),
          $ = 0.32 + (1 - fraction * fraction) * 5.6,
          H = sunMark.kind === 'low' ? gn : io,
          ee = 0.19 + fraction * 0.14
        ;(c.add(sunMark.x, $, sunMark.z, ee, ee * 2.2, ee, 0, K * 4, 0, H),
          vector33.set(sunMark.x, 0.07, sunMark.z),
          vector34.set(sunMark.x, $ + fraction2 * 4.5, sunMark.z),
          O(vector33, vector34, fraction2 > 0 ? 0.34 : 0.027, H, 0.48 + fraction * 0.73))
      }
    ;(B.key === 'fault-line' && z.ridge(B), B.key === 'gutter' && z.shelter(B.bank))
    for (let D of B.objects ?? []) {
      let { type, x: se, y: $, z: H, size, yaw } = D
      if ((type === 'echo' && (echo = D), type === 'rock')) {
        if (B.key === 'duskfall') {
          u.add(se, $, H, size, size, 1, -Math.PI / 2, yaw, 0, 2300978)
          continue
        }
        if (B.key === 'stone-skip' && size > 0.5) {
          z.skip(B, D)
          continue
        }
        if (B.key === 'black-marble') {
          let pe = size * 0.83 * smoothStep((B.winding - 0.5) / 0.55 + B.progress * 3.1)
          pe > 0 &&
            v.add(se, $, H, pe * 0.76, pe * 1.23, pe * 0.73, K * 1.45 + yaw, yaw, K * 0.81 - yaw * 0.5, 16773885)
          continue
        }
        m.add(
          se,
          0.027,
          H,
          size * 1.85,
          size * 1.7,
          1,
          -Math.PI / 2,
          yaw,
          0,
          co,
          0.91 / (1 + Math.max($, 0) * 0.42),
        )
        let ie = B.key === 'stone-skip' && !matches ? B.progress * 22 : 0
        y.add(
          se,
          $,
          H,
          size,
          size * 0.86,
          size,
          0.16 * Math.sin(se * 14) + ie,
          yaw,
          0.18 * Math.cos(H * 19),
          14728343,
        )
      }
      if (type === 'shard') {
        let ie = B.key === 'broadside' || B.key === 'shadow-bite' || B.key === 'gutter',
          pe = B.key === 'falling-leaf' ? 0.07 : 0.53
        ;(c.add(se, $, H, size * pe, size * 1.67, size * 0.21, ie ? Math.PI / 2 : 0, yaw, 0, io),
          ['headlong', 'hunt-rush', 'skewer', 'falling-leaf'].includes(B.key) &&
            (L.set(se, $, H), (flash = 1.25)))
      }
    }
    if (B.key === 'fracture' && B.objects.length >= 2) {
      let [position2, position3] = B.objects
      ;(vector33.set(position2.x, position2.y, position2.z),
        vector34.set(position3.x, position3.y, position3.z),
        O(vector33, vector34, 0.08, B.zones.at(-1).kind === 'low' ? gn : 16728859, 1.3),
        O(vector33, vector34, 0.026, co, 1.2))
    }
    if (
      (B.key === 'needles-eye' &&
        (vector33.set(B.gate.x, gateHeight, B.gate.z),
        vector34.set(B.target.x, 0.07, B.target.z),
        O(vector33, vector34, B.live ? 0.35 : 0.023, io, B.live ? 0.87 : 0.43),
        O(vector33, vector34, B.live ? 0.061 : 0.013, co, B.live ? 1.06 : 0.47)),
      B.focus && !B.disarmed && (J(B, K), (flash = 1.06)),
      B.key === 'tax-of-light' && B.focus)
    ) {
      vector33.set(B.focus.x, 0.46, B.focus.z)
      let position4 = B.zones.find((zone) => zone.kind === 'guide')
      position4 &&
        (vector34.set(position4.x, 0.33, position4.z),
        vector33.distanceTo(vector34) < 0.36 &&
          vector34.set(position4.x + Math.sin(position4.yaw) * position4.length, 0.33, position4.z + Math.cos(position4.yaw) * position4.length),
        O(vector33, vector34, 0.037, 16745813))
    }
    return {
      echo,
      flash,
    }
  }
  return (B, K, from, ne) => {
    let D = B.hunt ? null : B.attack,
      time = B.time,
      se = !B.hunt && B.phase === 'exposed',
      $ = se && !!B.profile
    ;((material2.uniforms.sunAge.value = $ ? (matches ? 1 : Math.max(0, B.battle.clock - B.exposedAt)) : -1),
      (material.uniforms.seconds.value = material2.uniforms.seconds.value = material3.uniforms.seconds.value = time))
    let visible = (B.integrated || !B.hunt) && !se && B.phase !== 'victory' && !D?.shade && !D?.detachedOrb
    ;(K.children[0] && (K.children[0].visible = B.boss.motion !== 'countered'),
      (K.visible = visible),
      (material4.uniforms.seconds.value = time),
      T(B, D, from, ne))
    let { echo, flash } = D ? Z(D, time) : {}
    M(visible, echo)
    let ie = flash ?? 0
    ;(se &&
      (L.set(B.sun.x, $ && matches ? 0.75 : 0.75 + 0.098 * Math.sin(time * 4), B.sun.z),
      X(L, 0.51, ne),
      (ie = $ ? 0.42 : 0.88)),
      D?.shade && Q(D, from, ne, time),
      D?.key === 'black-noon' &&
        (L.copy(from),
        (ie = 1.14 + smoothStep((D.elapsed - 0.59) / 0.31) * 0.77),
        g.add(from.x, from.y, from.z, 0.86, 0.86, 0.86, ne.quaternion, 0, 0, gn, 0.83)),
      (D?.key === 'gold-claw' || D?.key === 'hunt-swipe') &&
        objectByName &&
        (objectByName.getWorldPosition(L).lerp(from, 1 - smoothStep((D.elapsed - 0.21) / 0.38)),
        (ie = 0.76 + 0.87 * smoothStep((D.elapsed - 0.43) / 0.17))),
      D?.key === 'sun-dog' && objectByName2 && (objectByName2.getWorldPosition(L), (ie = 1.23)),
      G(D, B))
    let pe = D ? D.wind - D.elapsed : 0,
      ke =
        D?.focus || se
          ? 0.65 + 0.16 * Math.sin(8 * time)
          : D?.key === 'black-noon'
            ? 0.45 + 0.37 * smoothStep((D.elapsed - 0.69) / 0.3)
            : 0.18 + 0.88 * smoothStep((0.4 - pe) / 0.19)
    ;(P(L, ne, ie * (0.61 + 0.34 * ke), ke), V(D), k(D), F(B, from, ne))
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
  tl = fragmentSource9
function vi(n, e) {
  let uniforms = {
      close: {
        value: 0,
      },
      gold: {
        value: 0,
      },
    },
    mesh = new Mesh(
      new ge(2, 2),
      new ShaderMaterial({
        uniforms,
        vertexShader: el,
        fragmentShader: tl,
        transparent: !0,
        depthWrite: !1,
        depthTest: !1,
        toneMapped: !1,
      }),
    )
  ;((mesh.name = 'Lion \xB7 closing jaws'), (mesh.renderOrder = 12), (mesh.visible = !1), n.add(mesh))
  let objectByName = e?.root.getObjectByName('Jaw'),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    position2 = {
      kind: 'high',
      shape: 'arc',
      outer: Xo.bite,
    },
    i = {
      zones: [position2],
      key: 'hunt-bite',
    }
  return ({ boss, attack, phase, grab, profile }) => {
    let m = profile && phase === 'fight' && !grab && attack?.seizes && !attack.evaded && !attack.damaged && !attack.disarmed
    if (((mesh.visible = !!m && attack.elapsed < attack.wind), !m)) return
    let c = boss.x + Math.sin(boss.yaw) * Xo.reach,
      f = boss.z + Math.cos(boss.yaw) * Xo.reach
    if (
      (mesh.visible &&
        (objectByName ? objectByName.getWorldPosition(mesh.position) : mesh.position.set(c, boss.y + 1.2, f),
        (mesh.position.y += 1.42),
        (uniforms.close.value = matches ? 0 : smoothStep01(1 - (attack.wind - attack.elapsed) / 0.36)),
        (uniforms.gold.value = +(attack.seizes === 'gold'))),
      !!attack.hunting)
    )
      return (
        (position2.x = c),
        (position2.z = f),
        (position2.active = attack.live),
        (i.id = attack.id),
        (i.elapsed = attack.elapsed),
        (i.wind = attack.wind),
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
  nl = ({ radius, gateHeight }) =>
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
    float q=progress*${radius * 1.9}-${radius.toFixed(2)}+x;
    float fuse=exp(-d*8.)*.36+wisp(d,.031)*.59;
    return fuse*(.59+1.2*exp(-abs(q)))*smoothstep(-2.,0.,q)*step(0.,x);
  }
  void main(){
    if(length(world)>${radius + 0.025})discard;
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
      vec3 reflection=normalize(vec3(v.x,${gateHeight},v.y));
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
function mn(n, position2) {
  position2 ? n.set(position2.x, position2.z, Math.sin(position2.yaw), Math.cos(position2.yaw)) : n.set(0, 0, 0, 0)
}
function bi(n, uniforms, o, t, r) {
  let mesh = new Mesh(
    new ge(t, r).rotateX(-Math.PI / 2),
    new ShaderMaterial({
      vertexShader: ol,
      fragmentShader: o,
      uniforms,
      depthWrite: !1,
      transparent: !0,
    }),
  )
  return ((mesh.position.y = 0.036), (mesh.renderOrder = 2), n.add(mesh), mesh)
}
function il(n, e) {
  let { radius, gates, gateRadius, gateHeight } = e,
    s = gates.map((gate) => {
      let g = (2 * gateRadius) / 0.47,
        mesh = new Mesh(
          new ge(g, g),
          new ShaderMaterial({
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
      ;((mesh.name = 'Lion \xB7 gate light'), (mesh.rotation.y = gate.yaw), mesh.position.set(gate.x, gateHeight, gate.z))
      let mesh2 = new Mesh(
        new Tt(0.038, 0.009, 1, 8),
        new MeshBasicMaterial({
          color: 16763751,
          transparent: !0,
          depthWrite: !1,
          blending: De,
        }),
      )
      return (
        n.add(mesh, mesh2),
        {
          g: gate,
          plane: mesh,
          beam: mesh2,
        }
      )
    }),
    vector3 = new Vector3(0, 1, 0),
    vector32 = new Vector3(),
    l = {
      arenaRadius: {
        value: radius,
      },
      gateHeight: {
        value: gateHeight,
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
        value: new Vector4(),
      },
      cover: {
        value: new Vector4(),
      },
      gate: {
        value: new Vector4(),
      },
      other: {
        value: new Vector4(),
      },
      shape: {
        value: new Vector2(),
      },
      spare: {
        value: new Vector2(),
      },
    },
    h = bi(n, l, nl(e), 2 * radius + 1, 2 * radius + 1)
  return (
    (h.name = 'Lion \xB7 solar shelter'),
    (d, g, m) => {
      h.visible = !!d?.gate
      for (let { g: c, plane, beam } of s) {
        let visible = d?.gate === c || d?.other === c
        if (((plane.visible = visible), (beam.visible = !1), !visible)) continue
        let fraction = clamp(d.elapsed / d.wind)
        if (((plane.material.uniforms.progress.value = fraction), (plane.material.uniforms.seconds.value = g), fraction > 0.78))
          continue
        ;((beam.visible = !0), vector32.subVectors(plane.position, m))
        let fraction2 = smoothStep(fraction * 3.1)
        ;((beam.scale.y = vector32.length() * fraction2),
          beam.position.copy(m).addScaledVector(vector32, fraction2 * 0.5),
          beam.quaternion.setFromUnitVectors(vector3, vector32.normalize()),
          (beam.material.opacity = 0.58 * (1 - smoothStep((fraction - 0.18) / 0.6))))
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
function cl({ boss, player, plate }) {
  let t = plate.x - boss.x,
    r = plate.z - boss.z,
    sine = Math.sin(boss.yaw),
    cosine = Math.cos(boss.yaw),
    fraction = clamp(t * sine + r * cosine, -0.86, 1.52),
    magnitude = Math.hypot(t - fraction * sine, r - fraction * cosine, boss.y),
    magnitude2 = Math.hypot(plate.x - player.x, plate.z - player.z, player.y)
  return 1 - smoothStep(Math.min((magnitude - 1.08) / 0.9, (magnitude2 - 0.82) / 0.72))
}
function ll(n) {
  let group = new Group()
  group.name = 'Lion \xB7 shelter plate'
  let meshStandardMaterial = new MeshStandardMaterial({
      color: 16431971,
      metalness: 0.51,
      roughness: 0.33,
      emissive: 7418634,
    }),
    meshBasicMaterial = new MeshBasicMaterial({
      color: 16771729,
    }),
    mesh = new Mesh(new ut(0.76), meshStandardMaterial),
    mesh2 = new Mesh(new ht(0.615, 0.037, 6, 4), meshBasicMaterial),
    mesh3 = new Mesh(
      new Yt(0.234, 18, 12),
      new MeshStandardMaterial({
        emissive: 12870663,
        color: 16757560,
      }),
    )
  ;((mesh3.scale.z = 4.2), group.add(mesh, mesh2, mesh3), n.add(group))
  let i = 0,
    p
  return (l) => {
    if (((group.visible = !!l.plate), l.plate !== p && ((i = l.time), (p = l.plate)), !l.plate)) return
    let cover = l.attack?.cover,
      d = cover ? 0 : cl(l),
      angle = -d * Math.PI * 0.5
    ;(group.position.set(l.plate.x, 0.076 + 0.684 * Math.cos(angle), l.plate.z),
      group.scale.set(0.68 + 0.45 * d, 1.13, 0.19 - 0.145 * d).multiplyScalar(smoothStep((l.time - i) / 0.17)),
      group.rotation.set(angle, cover?.yaw ?? l.time * 0.81, 0, 'YXZ'),
      mesh2.scale.setScalar(1 + 0.39 * d))
  }
}
function Mi(n, e, o) {
  let vector4 = new Vector4(),
    r = bi(
      n,
      {
        lane: {
          value: vector4,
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
    vector3 = new Vector3()
  return (d, g, m) => {
    if (((r.visible = !!d.shade), d.shade)) {
      let { x: y, z: v, radius, strength } = d.shade
      ;((r.position.z = v + 2), vector4.set(y, radius, v, strength))
    }
    g.getWorldPosition(vector3)
    let c = d.hunt || d.grab ? null : d.attack
    a(c, d.time, vector3)
    let f = l(d)
    ;(s(c ?? f, d.time), i(d), p(d, g, vector3, m))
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
    prepare: (l) => withWarmupVisibility(p, l),
    pose(l, h) {
      let { boss } = l
      ;(o.root.position.set(boss.x, boss.y, boss.z),
        (o.root.rotation.y = boss.yaw),
        o.update(h, boss.motion, boss.motionTime, l),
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
function ls(uniforms, e) {
  return new oa(
    new ShaderMaterial({
      depthTest: !1,
      depthWrite: !1,
      vertexShader: pl,
      uniforms,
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
  ul = fragmentSource10
function Ti(canvas, e) {
  if (e || !canvas.extensions.has('EXT_color_buffer_float'))
    return {
      target: null,
      setSize() {},
      applyTier() {},
      dispose() {},
      readTargets() {
        let { width, height } = canvas.domElement
        return {
          width,
          height,
          samples: 0,
          hdr: !1,
          fxaa: !1,
          bloomLevels: 0,
          fallback: e ? null : 'no-float-target',
        }
      },
      render: (W, I) => canvas.render(W, I),
    }
  let context = canvas.getContext(),
    r = context.getInternalformatParameter(context.RENDERBUFFER, context.RGBA16F, context.SAMPLES)?.some((W) => W >= 2) ? 2 : 0,
    a = (depthBuffer = !1) =>
      new WebGLRenderTarget(1, 1, {
        depthBuffer,
        resolveDepthBuffer: !1,
        storeMultisampledDepthBuffer: !1,
        type: Ps,
        samples: depthBuffer ? r : 0,
      }),
    target = a(!0),
    i = Array.from(
      {
        length: 5,
      },
      () => a(),
    ),
    p = i.slice(1).map(() => a()),
    texel = {
      value: new Vector2(),
    },
    source = {
      value: null,
    },
    extract = {
      value: !1,
    },
    detail = {
      value: null,
    },
    aspect = {
      value: 1,
    },
    shock = {
      value: new Vector4(),
    },
    power = {
      value: 0,
    },
    y = ls(
      {
        texel,
        source,
        extract,
      },
      fl,
    ),
    v = ls(
      {
        texel,
        source,
        detail,
      },
      dl,
    ),
    scatter = {
      value: p[0].texture,
    },
    w = ls(
      {
        texel,
        source,
        aspect,
        shock,
        power,
        scatter,
      },
      ul,
    ),
    vector2 = new Vector2(),
    vector3 = new Vector3(),
    matches = matchMedia('(prefers-reduced-motion: reduce)').matches,
    samples = target.samples,
    bloomLevels = 5,
    P = !1,
    V = !1,
    fallback = null
  function k(W) {
    let I = W.bloom ? (W.samples ? 5 : 4) : 0,
      _ = Math.min(W.samples, r)
    return (
      (fallback = W.samples && !_ ? 'no-msaa' : null),
      samples === _ && bloomLevels === I ? P : ((samples = _), (bloomLevels = I), (scatter.value = bloomLevels ? p[0].texture : null), (P = !0), !0)
    )
  }
  function F(W, I) {
    let _ = target.width !== W || target.height !== I
    if (!(!P && !_)) {
      ;(_ ? target.setSize(W, I) : target.samples !== samples && target.dispose(),
        (target.samples = samples),
        (P = !1),
        bloomLevels ? vector2.set(W, I).multiplyScalar(bloomLevels === i.length ? 1 : 0.5) : vector2.set(1, 1))
      for (let index = 0; index < i.length; index++)
        (vector2.multiplyScalar(0.5).ceil(), i[index].setSize(vector2.x, vector2.y), p[index]?.setSize(vector2.x, vector2.y))
    }
  }
  function A(W, I, _) {
    ;((source.value = I.texture), texel.value.set(1 / I.width, 1 / I.height), canvas.setRenderTarget(_), W.render(canvas))
  }
  function C(W) {
    for (let index = 0; index < W; index++) ((extract.value = index === 0), A(y, index ? i[index - 1] : target, i[index]))
    let I = i[W - 1]
    for (let index2 = W - 2; index2 >= 0; index2--) ((detail.value = i[index2].texture), A(v, I, p[index2]), (I = p[index2]))
    V = !0
  }
  function j(W, I, _) {
    if (
      (canvas.setRenderTarget(target),
      canvas.render(W, I),
      bloomLevels ? C(bloomLevels) : V || C(2),
      (aspect.value = I.aspect),
      (power.value = bloomLevels ? (matches ? 0.28 : 0.53) : 0),
      (shock.value.w = 0),
      !matches && _ && _.age < 0.36 && (vector3.copy(_.center).project(I), vector3.z > 0 && vector3.z < 1))
    ) {
      let L = _.age / 0.36
      shock.value.set(vector3.x * 0.5 + 0.5, vector3.y * 0.5 + 0.5, 0.028 + L * (1.12 - 0.36 * L), _.strength * (1 - L) ** 2)
    }
    A(w, target, null)
  }
  return {
    target,
    render: j,
    setSize: F,
    applyTier: k,
    readTargets() {
      let { width, height, samples: samples2 } = target
      return {
        width,
        height,
        samples: samples2,
        hdr: !0,
        fxaa: !1,
        bloomLevels,
        fallback,
      }
    },
    dispose() {
      for (let W of [target, ...i, ...p]) W.dispose()
      for (let W of [y, v, w]) (W.material.dispose(), W.dispose())
    },
  }
}
function hl(n, camera, renderer, renderer2, r) {
  let a = r ? 96e4 : 238e4,
    vector2 = new Vector2()
  function i() {
    let { clientWidth, clientHeight } = n,
      h = Math.min(devicePixelRatio, r ? 1 : 1.65, Math.sqrt(a / (clientWidth * clientHeight)))
    ;(renderer.setPixelRatio(h),
      renderer.setSize(clientWidth, clientHeight, !1),
      renderer.getDrawingBufferSize(vector2),
      renderer2.setSize(vector2.x, vector2.y),
      (camera.aspect = clientWidth / clientHeight),
      camera.updateProjectionMatrix())
  }
  return (
    i(),
    window.addEventListener('resize', i),
    {
      dispose() {
        ;(window.removeEventListener('resize', i), renderer2.dispose())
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
  let scene = new Scene(),
    perspectiveCamera = new PerspectiveCamera(44, 1, 0.075, 430),
    backdrop = a?.backdrop,
    scenery = Ia(backdrop ?? scene)
  backdrop && ((scene.fog = backdrop.fog), scene.add(backdrop))
  let h = Ba(),
    d,
    g,
    vector3 = new Vector3(),
    [c, lion] = await Promise.all([ta(scene, t, h.pose, o?.(n), a), Vr(void 0, e), scenery.ready]),
    view = zi(scene, ya, lion),
    skills = r(scene, (...S) => g(...S), {
      targetChest: vector3,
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
      camera: perspectiveCamera,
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
    let { battle, boss } = S
    ;(view.pose(S, z), d !== battle && (skills.reset(), (d = battle), (g = ea(battle)), (boss.chest = vector3)), (w.length = 0))
    for (let actor of battle.actors) actor !== boss && w.push(actor)
    ;(h.update(S, lion), c(w, z))
    let F = view.strike(S, z)
    ;(P?.project(S, z, F, view.fx), skills.update(w, F, z, perspectiveCamera, battle.clock))
    let A = view.cast(S, perspectiveCamera),
      C = On(S.attack),
      trinity = battle.trinity,
      W =
        trinity?.fusion && battle.party.length === 3
          ? ze.smoothstep(trinity.t, 0, 0.17) * (1 - ze.smoothstep(trinity.t, 1.54, 1.8))
          : 0,
      I = Math.max(W * 0.96, Fr(S, A))
    ;((b.adjust = z > 0 ? 1 - Math.exp(-z * 9) : 1),
      (b.dark += (I - b.dark) * b.adjust),
      (b.dawn = S.phase === 'victory' ? ze.smoothstep(S.endAge, 0.4, 4.2) : 0),
      (b.time = S.time),
      (b.player = S.player),
      (b.events = battle.events),
      (b.shade = S.shade),
      (b.scorch = Cr(S.attack)),
      (b.overview = S.overview ?? 1),
      (n.toneMappingExposure +=
        ((C ? 1.04 : 1.04 - 0.125 * b.dark) - 0.12 * W - n.toneMappingExposure) * b.adjust),
      scenery.update(b),
      V(S, z, b))
  }
  function T() {
    ;(skills.dispose(), c.dispose(), lion.dispose(), scenery.dispose())
  }
  return {
    scene,
    camera: perspectiveCamera,
    lion,
    view,
    scenery,
    skills,
    draw: x,
    dispose: T,
  }
}
async function _u(canvas, e = !1, o = !0, t, r = new Ks(), weaponFX, s) {
  let webGLRenderer = new WebGLRenderer({
    canvas,
    antialias: !s && !e,
    powerPreference: 'high-performance',
  })
  ;((webGLRenderer.toneMapping = ks),
    (webGLRenderer.toneMappingExposure = 1.05),
    (webGLRenderer.shadowMap.enabled = !!s || !e),
    (webGLRenderer.shadowMap.type = ws))
  let p = Ti(webGLRenderer, !s && e),
    l,
    h
  try {
    l = await ml(webGLRenderer, o, t, r, (x, T, S) =>
      na(x, T, {
        ...S,
        weaponFX,
      }),
    )
    let { camera, scenery } = l
    h = s ? gl(canvas, camera, webGLRenderer, p, scenery, s) : hl(canvas, camera, webGLRenderer, p, e)
  } catch (w) {
    throw (l?.dispose(), p.dispose(), webGLRenderer.dispose(), w)
  }
  let { scene, camera: camera2, view, lion } = l,
    draw = (w, b, x) => l.draw(w, b, x, y)
  function y() {
    p.render(scene, camera2, view.fx.impulse)
  }
  async function v() {
    ;(await sa(webGLRenderer, scene, camera2, p.target), view.prepare(y))
  }
  function u() {
    ;(h.dispose(), l.dispose())
  }
  return {
    scene,
    fx: view.fx,
    renderer: webGLRenderer,
    camera: camera2,
    draw,
    render: y,
    lion,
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
  position as e,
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
