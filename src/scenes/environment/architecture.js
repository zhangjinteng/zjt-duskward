/** @typedef {ReturnType<typeof createStoneMaterials>} Stones */
/** @typedef {'ivory'|'gold'|'aged'|'stone'|'shadow'|'bright'} GateFinish */
/** @typedef {[THREE.BufferGeometry, GateFinish]} GatePart */
// 石材、铺装、桥梁与建筑表面。
/** @import * as THREE from 'three' */
import { shaderSource1 } from '../../shaders/environment-sources.ts'
import { seededRandom } from '../../core/random.ts'
import { c as zo } from '../../animation/motion-rig.js'
import { A as $s } from '../../effects/brush-strokes.js'
import {
  Fb as Vs,
  Hd as qs,
  Ic as Vector3,
  Jb as Go,
  Jd as Tt,
  Kd as Ls,
  Md as CatmullRomCurve3,
  Od as Bs,
  Pd as Gs,
  Qc as Matrix4,
  Qd as jt,
  Rd as ut,
  Sc as Object3D,
  Sd as ge,
  Tc as Group,
  Vc as Color,
  Wc as FogExp2,
  Wd as ht,
  Xd as Eo,
  ae as MeshStandardMaterial,
  dd as dt,
  fd as BufferGeometry,
  fe as MeshLambertMaterial,
  ge as MeshDepthMaterial,
  ia as no,
  j as be,
  nd as Mesh,
  oa as vt,
  qa as Dt,
  qd as DataTexture,
  ra as Ss,
  re as HemisphereLight,
  td as InstancedMesh,
  we as DirectionalLight,
} from '../../vendor/three-webgl.js'
import { q as TAU } from '../../animation/idle.ts'
import { arenaGates, position, bridgeEnd, clipToFloor, ua } from './arena-layout.js'

function ha(/** @type {number} */ n, /** @type {()=>number} */ e) {
  let uint8Array = new Uint8Array(n * n * 4)
  for (let s = 0; s < uint8Array.length; s += 4) ((uint8Array[s] = 171), (uint8Array[s + 1] = 137), (uint8Array[s + 2] = 128))
  function t(/** @type {readonly [number, number]} */ [s, i], /** @type {readonly [number, number]} */ [p, l], /** @type {readonly [number, number]} */ [h, d], /** @type {number} */ g) {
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
  function r(/** @type {number} */ s, /** @type {number} */ i, /** @type {number} */ p, /** @type {number} */ l, /** @type {number} */ h) {
    /** @type {(x:number,y:number,angle?:number)=>[number,number]} */
    let d = (/** @type {number} */ m, /** @type {number} */ c, f = 0) => {
        let y = Math.cos(l + f) * p,
          v = Math.sin(l + f) * p
        return [s + y * m - v * c, i + y * c + v * m]
      },
      /** @type {[number,number]} */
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
function createLeafTextures(/** @type {()=>number} */ n) {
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
function ga(/** @type {THREE.Group} */ n, /** @type {{origin:THREE.Vector3;angle:number;pitch:number;tilt:number;width:number;hue:THREE.Color}[]} */ e, /** @type {THREE.DataTexture} */ o, /** @type {THREE.IUniform} */ mapleTime) {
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
  ;(e.forEach(({ origin, angle, pitch, tilt, width, hue }, /** @type {number} */ index2) => {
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
  function r(/** @type {number} */ s, /** @type {number} */ i, /** @type {number} */ p) {
    let l = Math.floor(s),
      h = Math.floor(i),
      d = s - l,
      g = i - h,
      m = d * d * (3 - 2 * d),
      c = g * g * (3 - 2 * g),
      f = (/** @type {number} */ y, /** @type {number} */ v) => o[(y & (p - 1)) + e * (v & (p - 1))]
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
function createStoneMaterials() {
  let bumpMap = qi()
  function e(/** @type {number} */ color, roughness = 0.72) {
    return new MeshStandardMaterial({
      color,
      map: bumpMap,
      roughness,
    })
  }
  function o(/** @type {number} */ color, /** @type {number} */ emissive) {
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
  let /** @type {number[]} */ n = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ o = [],
    /** @type {number[]} */ t = []
  function r(/** @type {number[][]} */ s, /** @type {number} */ i, p = 0) {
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
function It(/** @type {THREE.Object3D} */ n, receiveShadow = !0) {
  let map = new Map(),
    t = new qs(),
    r = new Tt(1, 1, 1, 16),
    object3D = new Object3D(),
    matrix4 = new Matrix4()
  function i(/** @type {number} */ g, /** @type {number} */ m, /** @type {number} */ c, f = 0) {
    matrix4.makeRotationY(f).setPosition(g, m, c)
  }
  function p(/** @type {THREE.BufferGeometry} */ g, /** @type {THREE.Material} */ m, /** @type {number} */ c, /** @type {number} */ f, /** @type {number} */ y, v = 1, u = 1, w = 1, b = 0, x = 0, T = 0) {
    ;(object3D.position.set(c, f, y),
      object3D.scale.set(v, u, w),
      object3D.rotation.set(T, b, x, 'YXZ'),
      object3D.updateMatrix(),
      map.has(g) || map.set(g, new Map()))
    let S = map.get(g)
    ;(S.has(m) || S.set(m, []), S.get(m).push(object3D.matrix.clone().premultiply(matrix4)))
  }
  let box = /** @param {[THREE.Material,number,number,number,number?,number?,number?,number?,number?,number?]} g */ (...g) => p(t, ...g),
    post = (/** @type {THREE.Material} */ g, /** @type {number} */ m, /** @type {number} */ c, /** @type {number} */ f, /** @type {number} */ y, /** @type {number} */ v) => p(r, g, m, c, f, y, v, y)
  function d() {
    for (let [g, m] of map)
      for (let [c, f] of m) {
        let instancedMesh = new InstancedMesh(g, c, f.length)
        ;(f.forEach((/** @type {THREE.Matrix4} */ v, /** @type {number} */ index) => instancedMesh.setMatrixAt(index, v)),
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
function Qt(/** @type {THREE.Object3D} */ n, /** @type {THREE.BufferGeometry} */ e, /** @type {THREE.Material} */ o, castShadow = !1) {
  let mesh = new Mesh(e, o)
  return ((mesh.castShadow = castShadow), (mesh.receiveShadow = !0), n.add(mesh), mesh)
}
function Ho(/** @type {THREE.Group} */ n) {
  /** @type {Set<THREE.Material>} */
  let set = new Set()
  n.traverse((o) => {
    /** @type {THREE.Mesh<THREE.BufferGeometry,THREE.Material>} */ (o).isMesh && set.add(/** @type {THREE.Mesh<THREE.BufferGeometry,THREE.Material>} */ (o).material)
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
var paving = (/** @type {THREE.Object3D} */ n) => /** @type {THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>|undefined} */ (n.getObjectByName('Sundial paving'))?.material,
  leafSprite = (/** @type {THREE.Object3D} */ n, /** @type {()=>number} */ e) => /** @type {THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>|undefined} */ (n.getObjectByName('Fallen and drifting maple leaves'))?.material.map ?? createLeafTextures(e).leaf,
  ya = Object.freeze({
    ...ua,
    clipToFloor,
    surfaces: Nt,
    paving,
    leafSprite,
  })
var ao = position.x,
  Wt = bridgeEnd - 17.5,
  Pn = 20,
  Sn = Wt / Pn,
  $o = (17.5 + bridgeEnd) / 2
function Ri(/** @type {THREE.Object3D} */ n, /** @type {Stones} */ e) {
  let o = It(n),
    t = Nt(),
    r = seededRandom(121),
    a = 5.3 / 2,
    s = 17.5 - 0.193,
    i = bridgeEnd - s,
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
function Bi(/** @type {THREE.Object3D} */ n, /** @type {Stones} */ e) {
  let o = Zo(14),
    t = new ht(1, 0.027, 5, 19, Math.PI),
    r = It(n),
    a = It(n, !1),
    s = []
  function i(/** @type {number} */ g, /** @type {number} */ m, /** @type {number} */ c, /** @type {number} */ f, /** @type {number} */ y, /** @type {number} */ v, /** @type {number} */ u, w = !1) {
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
  let l = bridgeEnd - 3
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
    [-97, -3, bridgeEnd + 25, 0.2, 10.2, 14, 3.1],
    [-120, 9, bridgeEnd + 6, -0.312, 11, 5, 3.2],
    [42, -6, bridgeEnd - 21, -0.08, 10.5, 10, 2.9],
  ])
    i(.../** @type {[number,number,number,number,number,number,number]} */ (g))
  for (let [g, m, c, f] of [
    [ao, position.far - 1, position.y - 0.14, 3.73],
    [ao, position.near + 1, position.y - 0.14, 3.73],
    [ao, position.end + 1, position.y - 0.14, 3.73],
    [0, 17.5 + Wt / 8, -0.25, 5.62],
    [0, 17.5 + (5 * Wt) / 8, -0.25, 5.62],
    [0, bridgeEnd - Wt / 8, -0.25, 5.62],
  ])
    s.push([g, c - f * 1.76, m, f, f * 3.6, f, Math.PI / 2])
  return (r.finish(), a.finish(), s)
}
async function Jo(/** @type {THREE.Scene} */ n, /** @type {string} */ e, /** @type {number[][]} */ o, receiveShadow = !1) {
  let { scene } = await zo('app/raid-blockout/scenery/' + e),
    a = /** @type {THREE.Mesh} */ (scene.children[0]),
    { geometry, material } = a
  geometry.computeBoundingBox()
  let size = /** @type {THREE.Box3} */ (geometry.boundingBox).getSize(new Vector3()),
    center = /** @type {THREE.Box3} */ (geometry.boundingBox).getCenter(new Vector3())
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
async function xa(/** @type {THREE.Scene} */ n, /** @type {Stones} */ e) {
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
function wa(/** @type {THREE.Scene} */ n) {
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
      setShadowSize(/** @type {number} */ t) {
        let shadow = directionalLight.shadow,
          a = t || 1
        shadow.mapSize.x !== a &&
          (shadow.mapSize.set(a, a), (shadow.intensity = t ? 1 : 0), (shadow.autoUpdate = t > 0), (shadow.needsUpdate = !0))
      },
      /** @param {{player:{z:number};dark:number;dawn:number;adjust:number}} options */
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
function Gi(/** @type {number} */ n) {
  let catmullRomCurve3 = new CatmullRomCurve3(va.map(([t, r]) => new Vector3(n * t, r, 0))),
    catmullRomCurve32 = new CatmullRomCurve3(va.map(([, t, r, a]) => new Vector3(r, a, t)))
  return (/** @type {number} */ t, /** @type {number} */ angle, a = 0) => {
    let point = catmullRomCurve3.getPoint(t),
      point2 = catmullRomCurve32.getPoint(t),
      tangent = catmullRomCurve3.getTangent(t),
      l = 1 + 0.044 * Math.cos(angle * 10),
      h = Math.cos(angle) * (point2.x * l + a)
    return point.add(new Vector3(tangent.y * h, -tangent.x * h, Math.sin(angle) * (point2.y * l + a)))
  }
}
function ba(/** @type {ReturnType<typeof Gi>} */ n, /** @type {number} */ e, /** @type {number} */ o) {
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
function Ma(/** @type {number} */ n) {
  let e = Gi(n),
    o = (/** @type {THREE.Vector3[]} */ a, /** @type {number} */ s) => new Eo(new CatmullRomCurve3(a), Math.max(9, a.length), s, 6),
    t = (/** @type {number} */ a, /** @type {(t:number)=>THREE.Vector3} */ s) =>
      Array.from(
        {
          length: a,
        },
        (i, p) => s(p / (a - 1)),
      ),
    /** @type {GatePart[]} */
    r = [
      [ba(e, 0, 0.82), 'ivory'],
      [ba(e, 0.82, 1), 'gold'],
    ]
  for (let index = 0; index < 10; index++) {
    let s = ((index + 0.5) * TAU) / 10
    r.push([
      o(
        t(31, (/** @type {number} */ i) => e(0.058 + 0.86 * i, s + 0.145 * Math.sin(4 * i) * n, 0.014)),
        0.021,
      ),
      index % 2 ? 'gold' : 'aged',
    ])
  }
  for (let a of [0.069, 0.083, 0.224, 0.474, 0.491, 0.817, 0.843])
    r.push([
      o(
        t(49, (/** @type {number} */ s) => e(a, TAU * s, 0.012)),
        a === 0.224 ? 0.056 : 0.031,
      ),
      'gold',
    ])
  for (let a of [-1, 1])
    for (let s of [-1, 1]) {
      for (let p of [0.225, 0.475])
        for (let l of [0.36, 0.72, 1.08]) {
          let h = t(14, (/** @type {number} */ d) => e(p + 0.155 * d, (a * Math.PI) / 2 + l * s * d ** 0.69, 0.041))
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
          new Eo(new CatmullRomCurve3(t(18, (/** @type {number} */ p) => catmullRomCurve3.getPoint(p).add(new Vector3(0, 0.008, 0.128 * a)))), 20, 0.033, 6),
          'gold',
        ]))
    }
  return r
}
function ka(/** @type {THREE.Scene} */ n, /** @type {Stones} */ e) {
  let o = /** @type {Record<GateFinish,THREE.MeshStandardMaterial>} */ ({})
  for (let c of /** @type {GateFinish[]} */ (['ivory', 'gold', 'aged', 'stone', 'shadow', 'bright'])) o[c] = e[c].clone()
  let t = 5.6794 / 1.46,
    r = 2.99008 / 1.46,
    a = Map.groupBy([...Ma(1), ...Ma(-1)], (c) => c[1]),
    /** @type {GatePart[]} */
    s = Array.from(a, ([c, f]) => [/** @type {THREE.BufferGeometry} */ ($s(f.map((y) => y[0]))), c]),
    group = new Group()
  ;((group.name = 'Sun gates'), group.scale.setScalar(1.46), n.add(group))
  let p = It(group),
    l = new ht(r, 0.064, 10, 120),
    h = new ht(r + 0.081, 0.012, 6, 120),
    d = new Tt(1, 1, 1, 12),
    g = new ut(1),
    m = new jt(1, 1)
  for (let { x: c, z: f, yaw } of arenaGates) {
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

export {
  createLeafTextures,
  ga,
  createStoneMaterials,
  Nt,
  It,
  Zo,
  Qt,
  Ho,
  ya,
  xa,
  wa,
  ka,
  vertexShader,
  vertexShader2,
  fragmentShader,
  fragmentShader2,
}
