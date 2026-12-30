/** @import * as E from './contracts.ts' */
/** @typedef {ReturnType<typeof createStoneMaterials>} Stones */
/** @typedef {InstanceType<typeof rt>} Segment */
// 天空海面和角色几何构建。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { c as Yo } from '../../effects/impact.js'
import { seededRandom } from '../../core/random.ts'
import {
  Fc as ze,
  Hc as Quaternion,
  Ic as Vector3,
  Jb as Go,
  Jd as Tt,
  Md as CatmullRomCurve3,
  Qd as jt,
  Rc as Euler,
  Sc as Object3D,
  Sd as ge,
  Tc as Group,
  Td as Ds,
  Vc as Color,
  Vd as Yt,
  Wd as ht,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  dd as dt,
  fd as BufferGeometry,
  fe as MeshLambertMaterial,
  i as bs,
  ia as no,
  j as be,
  ja as Ts,
  nc as Re,
  nd as Mesh,
  oa as vt,
  qa as Dt,
  qd as DataTexture,
  qe as Ys,
  td as InstancedMesh,
} from '../../vendor/three-webgl.js'
import { clamp, q as TAU } from '../../animation/idle.ts'
import { assetUrl } from '../../core/assets.ts'
import { bridgeEnd } from './arena-layout.js'
import {
  createLeafTextures,
  ga,
  createStoneMaterials,
  Nt,
  It,
  Zo,
  Qt,
  Ho,
  xa,
  wa,
  ka,
  vertexShader,
  vertexShader2,
  fragmentShader,
  fragmentShader2,
} from './architecture.js'

function Pa(/** @type {THREE.Scene} */ n) {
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
        value: /** @type {THREE.Texture|null} */ (null),
      },
      ocean: {
        value: /** @type {THREE.Texture|null} */ (null),
      },
    },
    /** @type {THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>[]} */ o = []
  function t(/** @type {string} */ p, /** @type {THREE.BufferGeometry} */ l, /** @type {number} */ renderOrder, /** @type {THREE.ShaderMaterialParameters} */ d) {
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
  function s(/** @type {'ridges'|'ocean'} */ p, /** @type {string} */ l, /** @type {THREE.Wrapping} */ wrapT) {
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
    update(/** @type {number} */ p, /** @type {THREE.Camera} */ l, h = 0, d = 0) {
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
function Ca(/** @type {THREE.Group} */ n, /** @type {THREE.Vector3[]} */ e, /** @type {()=>number} */ o, /** @type {number} */ t) {
  let /** @type {number[]} */ r = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ s = [],
    /** @type {Parameters<typeof ga>[1]} */
    i = [],
    /** @type {number[]} */ p = [],
    l = new jt(1, 1),
    h = new jt(1),
    vector3 = new Vector3(),
    color = new Color(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    y = new Vector3()
  function v(/** @type {THREE.Vector3[]} */ z, /** @type {number[]} */ P, V = 5, M = 2) {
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
  function u(/** @type {THREE.Vector3} */ position2, /** @type {number} */ P, /** @type {number} */ angle, M = !1) {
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
  function w(/** @type {THREE.Vector3} */ from, /** @type {THREE.Vector3} */ P, /** @type {number} */ V) {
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
  function b(/** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ P) {
    let angle = Math.atan2(position2.x, position2.z) + (o() - 0.5) * 0.36,
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      F = (P % 2 ? 1 : -1) * (1.045 + o() * 0.135),
      A = 0.86 + o() * 0.15,
      C = (o() - 0.33) * 0.12,
      j = (/** @type {number} */ _, /** @type {number} */ L, /** @type {number} */ R) => {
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
  e.forEach((z, /** @type {number} */ index) => b(z.clone().divideScalar(t), index))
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
  An = bridgeEnd - 3 - 17.5,
  Hi = 5.3 * 0.5 - 0.25,
  Zt = (12 + 0.474 * (17.5 - 12)) * Math.SQRT1_2,
  $i = [new Vector3(-Zt, 0, -Zt), new Vector3(Zt, 0, -Zt), new Vector3(Zt, 0, Zt), new Vector3(-Zt, 0, Zt)]
function Ji(/** @type {THREE.Scene} */ n, /** @type {THREE.DataTexture} */ e, /** @type {ReturnType<typeof Ca>} */ o, /** @type {()=>number} */ t) {
  let geometry = new ge(1, 1, 2, 1).rotateX(-Math.PI / 2)
  ;(geometry.attributes.position.setY(1, 0.082), geometry.attributes.position.setY(4, 0.031), geometry.computeVertexNormals())
  let meshLambertMaterial = new MeshLambertMaterial({
      map: e,
      alphaTest: 0.28,
      side: be,
    }),
    s = () => new Color(Fa[Math.floor(t() * Fa.length)]),
    /** @type {E.Leaf[]} */
    i = [],
    /** @type {E.FallingLeaf[]} */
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
  function f(/** @type {E.LeafPatch} */ patch, /** @type {number} */ homeX, /** @type {number} */ homeZ, /** @type {number} */ P) {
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
  function u(/** @type {number} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {number} */ P, /** @type {number} */ V, /** @type {number} */ M, /** @type {number} */ k, /** @type {number} */ F) {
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
    /** @type {THREE.InstancedBufferAttribute} */ (instancedMesh.instanceColor).setUsage(Re))
  function w(/** @type {E.Hit} */ position2, /** @type {number} */ S) {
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
  /** @param {E.Scorch|null} [P] @param {E.Hit[]|null} [V] */
  function x(/** @type {number} */ rustled, /** @type {E.Point|null} */ position2, /** @type {E.Shade|null} */ position3, P, V) {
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
          M > 0 && j * j + I * I < 144 && /** @type {E.Scorch} */ (P).reaches(C)
            ? M
            : Y > -1.5 && Y < 5
              ? smoothstep(Y, -1.5, 0.45) *
                (1 - smoothstep(Y, 4.4, 5)) *
                smoothstep(Math.abs(j - /** @type {E.Shade} */ (position3).x) - /** @type {E.Shade} */ (position3).radius, 0, 0.14) *
                /** @type {E.Shade} */ (position3).strength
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
    k && (/** @type {THREE.InstancedBufferAttribute} */ (instancedMesh.instanceColor).needsUpdate = !0)
    let itemSize = v.itemSize
    v.clearUpdateRanges()
    for (let { first, end } of l) end > first && v.addUpdateRange(first * itemSize, (end - first) * itemSize)
    ;(v.addUpdateRange(i.length * itemSize, p.length * itemSize), (v.needsUpdate = !0))
  }
  return x
}
function _a(/** @type {THREE.Scene} */ n) {
  let e = seededRandom(15203),
    { leaf, spray } = createLeafTextures(e),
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
      update(/** @type {number} */ l, /** @type {E.Point} */ h, /** @type {E.Shade|null} */ d, /** @type {E.Scorch|null} */ g, /** @type {E.Hit[]} */ m) {
        ;((a.value = r?.matches ? 0 : l), p(a.value, r?.matches ? null : h, d, g, r?.matches ? null : m))
      },
    }
  )
}
function Ki(/** @type {THREE.Scene} */ n, /** @type {Stones} */ e) {
  let o = Nt(),
    t = seededRandom(9162),
    r = (/** @type {number} */ m, /** @type {number} */ angle, f = 0) => [Math.sin(angle) * m, f, Math.cos(angle) * m],
    a = [0.42, 1.27, 2.32, 3.53]
  for (let m of [5.76, 9, 12, 17.02, 17.5]) {
    let c = /** @type {number} */ (a.at(-1)),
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
  function p(/** @type {number} */ m, /** @type {number} */ c, /** @type {THREE.Material} */ f, /** @type {number} */ y) {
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
function ec(/** @type {THREE.Scene} */ n, /** @type {Stones} */ e) {
  let o = It(n),
    t = Zo(),
    r = new ht(1, 0.032, 5, 24, Math.PI),
    a = Math.floor((TAU * (17.5 - 0.4)) / 5.3),
    s = TAU / a,
    i = 2 * (17.5 - 0.4) * Math.tan(s * 0.5),
    p = i / 2 - 0.36
  function l(/** @type {number} */ h) {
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
function ja(/** @type {THREE.Scene} */ n, /** @type {Stones} */ e) {
  ;(Ki(n, e), ec(n, e))
}
function Ia(/** @type {THREE.Scene} */ n) {
  let e = wa(n),
    o = Pa(n),
    t = createStoneMaterials(),
    ready = Promise.all([xa(n, t), o.ready])
  ;(ja(n, t), ka(n, t))
  let a = _a(n)
  return {
    ready,
    setShadowSize: e.setShadowSize,
    dispose: o.dispose,
    update(/** @type {E.Sky} */ s) {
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
    constructor(/** @type {number[]} */ indices, /** @type {number | undefined} */ o, /** @type {number | undefined} */ t, /** @type {number | undefined} */ r) {
      ;((this.indices = indices),
        (this.pivot = new Vector3(o, t, r)),
        (this.position = new Vector3()),
        (this.orientation = new Quaternion()),
        (this.physical = new Quaternion()),
        (this.last = new Quaternion()),
        (this.rotation = new Quaternion()))
    }
    at(/** @type {THREE.Vector3} */ e, /** @type {THREE.Vector3} */ o) {
      return o.subVectors(e, this.pivot).applyQuaternion(this.rotation).add(this.position)
    }
    align(/** @type {THREE.Quaternion} */ e) {
      ;(this.orientation.copy(e), this.rotation.multiplyQuaternions(e, Wa))
    }
    read(/** @type {Segment|null} */ e, /** @type {E.BodyParts[keyof E.BodyParts]} */ o, /** @type {boolean} */ t) {
      ;(e && e.at(this.pivot, this.position),
        this.physical.copy(o.quaternion).premultiply(quaternion3).normalize(),
        this.align(this.physical),
        t && this.last.copy(this.orientation))
    }
    recover(/** @type {Segment} */ e, /** @type {THREE.Quaternion} */ o, /** @type {number} */ t) {
      ;(quaternion2.copy(e.physical).invert().multiply(this.physical),
        this.align(quaternion2.slerp(o, t).premultiply(e.orientation)))
    }
    bend(/** @type {Segment} */ e, /** @type {number} */ o, /** @type {number} */ t, /** @type {number} */ r, /** @type {number} */ a) {
      ;(e.at(this.pivot, this.position), this.recover(e, quaternion.setFromEuler(euler.set(o, t, r)), a))
    }
    aim(/** @type {Segment} */ e, /** @type {THREE.Vector3Like} */ o, /** @type {THREE.Vector3} */ t, /** @type {number} */ r) {
      ;(Pt.subVectors(o, this.pivot).applyQuaternion(Wa).normalize(),
        this.recover(e, quaternion.setFromUnitVectors(Pt, t.normalize()), r))
    }
    redirect(/** @type {THREE.Vector3} */ e, /** @type {THREE.Vector3Like} */ o) {
      this.align(quaternion.setFromUnitVectors(e, Vn.copy(o).normalize()).multiply(this.orientation))
    }
    limit(/** @type {Segment} */ e, /** @type {THREE.Vector3Like} */ o, /** @type {number} */ t, /** @type {number} */ r) {
      e.at(this.pivot, this.position)
      let a = this.last.angleTo(this.orientation)
      ;(a > r && this.align(this.last.slerp(this.orientation, r / a)),
        this.clearFloor(o, t),
        this.last.copy(this.orientation))
    }
    clearFloor(/** @type {THREE.Vector3Like} */ e, /** @type {number} */ o) {
      if ((Pt.subVectors(e, this.pivot).applyQuaternion(this.rotation), this.position.y + Pt.y >= o)) return
      let t = Pt.length(),
        fraction = clamp((o - this.position.y) / t, -1, 1),
        a = Math.sqrt(1 - fraction * fraction) / Math.max(1e-5, Math.hypot(Pt.x, Pt.z))
      ;(Vn.set(Pt.x * a, fraction, Pt.z * a),
        this.align(quaternion.setFromUnitVectors(Pt.normalize(), Vn).multiply(this.orientation)))
    }
    write(/** @type {Float32Array} */ e, /** @type {E.Posture} */ o, /** @type {number} */ to2) {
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
    /** @param {ConstructorParameters<typeof rt>} e */
    constructor(...e) {
      ;(super(...e),
        (this.socket = new Vector3()),
        (this.delta = new Quaternion()),
        (this.grasp = new Vector3()),
        (this.arc = new Quaternion()))
    }
    write(/** @type {Float32Array} */ e, /** @type {E.Posture} */ o, /** @type {number} */ t) {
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
    follow(/** @type {Float32Array} */ e, /** @type {number} */ o) {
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
    constructor(/** @type {Segment} */ top, /** @type {Segment} */ middle, /** @type {Segment} */ t) {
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
    reach(/** @type {Segment} */ e, /** @type {number} */ o, /** @type {number} */ t, /** @type {number} */ to2, /** @type {number} */ a, /** @type {number} */ to3) {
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
function Ua(/** @type {boolean} */ n) {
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
function createBodyRig() {
  let waist = new rt([48, 1, 59], -0.018, 1.222, -0.004),
    pelvis = new rt([47], -0.004, 1.033, -0.004),
    chest = new rt([10, 46, 8, 45], -0.022, 1.258, -0.004),
    neck = new rt([2, 3, 4], -0.046, 1.488, -0.004),
    vector3 = new Vector3(-0.032, 1.341, -0.004),
    vector32 = new Vector3(-0.025, 1.579, -0.004),
    limbs = [Ua(!0), Ua(!1)],
    /** @type {[Segment,Segment|null,string][]} */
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
  /** @type {Float32Array} */
  let p
  function l(/** @type {E.HeroBody} */ d, /** @type {THREE.Vector3Like} */ g, /** @type {Record<string,E.BodyParts[keyof E.BodyParts]>} */ m, /** @type {boolean} */ c) {
    ;(quaternion3.setFromAxisAngle(jn, -d.yaw), waist.position.copy(g).sub(d).applyQuaternion(quaternion3))
    for (let [f, y, v] of i) f.read(y, m[v], c)
  }
  function h(/** @type {Float32Array} */ d, /** @type {E.Posture} */ g, /** @type {number} */ to2) {
    ;((p ??= new Float32Array(g.stride)), p.set(d))
    for (let [f] of i) f.write(p, g, to2)
    let c = g.count * 8
    for (let f of g.keys)
      (f === 'tip' || f === 'base'
        ? /** @type {InstanceType<typeof en>} */ (limbs[1].arm.end).follow(p, c)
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

export { Ia, createBodyRig }
