/** @import * as Mo from './stage-types.ts' */
// 镜面显隐、角色蒙皮数据和实例几何。
/** @import * as ContractsTypes from '../../characters/wardrobe/contracts.ts' */
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as LocalContractsTypes from './contracts.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { shaderSource3 } from '../../shaders/morrow-sources.ts'
import { reservedSkills } from '../../ui/settings.js'
import { a as ie, b as Kt } from '../../shaders/forge-glsl.js'
import { b as Qd, d as cp } from '../../characters/wardrobe.js'
import { a as Zd } from '../../animation/motion-rig.js'
import { L as Jd, s as Ud, v as Vd } from '../../effects/brush-strokes.js'
import {
  Bd as Points,
  Be as InstancedBufferGeometry,
  Fc as K,
  Ha as yd,
  Hc as Quaternion,
  Ic as Vector3,
  Jb as Md,
  Jd as fr,
  Qc as Matrix4,
  Rd as Ld,
  Sc as Object3D,
  Sd as Aa,
  Tc as Group,
  Zc as BufferAttribute,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  gd as InterleavedBuffer,
  hd as InterleavedBufferAttribute,
  j as ze,
  m as Rt,
  md as MeshBasicMaterial,
  nc as et,
  nd as Mesh,
  qd as DataTexture,
  qe as Id,
  sd as InstancedBufferAttribute,
  td as InstancedMesh,
  ya as ds,
} from '../../vendor/three-webgl.js'
import { distanceXZ } from '../../combat/unit.js'
import { loadTexture, assetRoot, readBinary } from '../../core/assets.ts'
import { groundOffset } from './reflection.js'

function K3(/** @type {THREE.InstancedMesh} */ t) {
  let geometry = t.geometry,
    n = Jd(geometry)
  if (n < 0) throw new Error('Missing echo props')
  geometry.setDrawRange(n, 1 / 0)
}
function Z3(/** @type {Mo.Outfit} */ t, /** @type {ContractsTypes.BindPose} */ e) {
  let n = Zd(t.root),
    group = new Group()
  ;((group.name = 'Mirror fighter \xB7 ' + t.weapon), (group.matrixAutoUpdate = !1), group.add(n))
  /** @type {Set<THREE.Skeleton>} */
  let set = new Set(),
    /** @type {Map<THREE.Material,THREE.Material>} */
    map = new Map(),
    o = {
      value: 1,
    },
    floorOnly = {
      value: 0,
    },
    c = {
      value: 0,
    },
    l = {
      value: 0,
    }
  function u(/** @type {THREE.Material} */ d) {
    if (map.has(d)) return /** @type {THREE.Material} */ (map.get(d))
    let p = d.clone()
    map.set(d, p)
    let h = d.customProgramCacheKey()
    return (
      (p.customProgramCacheKey = () => h + '.mirrorFighter'),
      (p.onBeforeCompile = (material, v) => {
        ;(d.onBeforeCompile(material, v),
          Object.assign(material.uniforms, {
            mirrorFade: o,
            floorOnly,
            mirrorLure: c,
            mirrorLight: l,
          }),
          (material.vertexShader =
            `uniform float floorOnly,mirrorLure;
` +
            material.vertexShader.replace(
              '#include <project_vertex>',
              `
        #include <project_vertex>
        if ((floorOnly>.5 && cameraPosition.y>0.) || (mirrorLure>.5 && cameraPosition.y<0.))
          gl_Position=vec4(2.,2.,2.,1.);
      `,
            )),
          (material.fragmentShader =
            `uniform float mirrorFade,mirrorLight;
` +
            material.fragmentShader.replace('#include <alphatest_fragment>', Ud('mirrorFade')).replace(
              '#include <opaque_fragment>',
              `
          float rim=pow(max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition)))),2.);
          outgoingLight+=mix(vec3(.12,.52,.85),vec3(1.,.4,.08),mirrorLight)*(.09+.82*rim);
          #include <opaque_fragment>
        `,
            )))
      }),
      p
    )
  }
  n.traverse((mesh) => {
    /** @type {THREE.SkinnedMesh} */ (mesh).isMesh &&
      ((mesh.castShadow = !1),
      /** @type {THREE.SkinnedMesh} */ (mesh).skeleton && set.add(/** @type {THREE.SkinnedMesh} */ (mesh).skeleton),
      (/** @type {THREE.SkinnedMesh} */ (mesh).material = Array.isArray(/** @type {THREE.SkinnedMesh} */ (mesh).material) ? /** @type {THREE.SkinnedMesh} */ (mesh).material.map(u) : u(/** @type {THREE.SkinnedMesh} */ (mesh).material)))
  })
  let rig = Qd(n, e)
  return {
    group,
    rig,
    opacity: o,
    floorOnly,
    lure: c,
    light: l,
    dispose() {
      group.removeFromParent()
      for (let d of map.values()) d.dispose()
      for (let d of set) d.dispose()
    },
  }
}
async function L1(/** @type {THREE.WebGLRenderer} */ t, /** @type {Parameters<typeof cp>[1] | undefined} */ e, /** @type {ContractsTypes.Weapon} */ n, /** @type {import("../../../types/index.ts").Tier} */ a, /** @type {LocalContractsTypes.Library} */ i, /** @type {ContractsTypes.Weapon|null} */ r) {
  let guests = reservedSkills(a, n, r),
    s = [n, ...guests],
    c = await Promise.allSettled(s.map((p) => cp(p, e, t))),
    l = c.find((p) => p.status === 'rejected')
  if (l) {
    for (let p of c) /** @type {{value?:Mo.Outfit}} */ (p).value?.dispose()
    throw l.reason
  }
  let u = /** @type {PromiseFulfilledResult<Mo.Outfit>[]} */ (c).map(({ value }) => ({
      template: value,
      slots: /** @type {ReturnType<typeof Z3>[]} */ ([]),
      used: 0,
    })),
    /** @type {THREE.InstancedMesh|undefined} */
    f
  /** @param {PresentationTypes.Frame|null} [g] @param {boolean} [y] */
  function d(/** @type {PresentationTypes.EchoSurface} */ p, /** @type {Mo.MirrorActor[]} */ h, /** @type {number} */ m, /** @type {number} */ v, /** @type {number} */ x, g, y) {
    let { batch, poses } = p
    batch !== f && (K3(batch), (f = batch))
    let { data, width: width2 } = poses.image,
      pulse = batch.geometry.attributes.pulse
    for (let T of u) T.used = 0
    let b = null
    for (let index = m; index < batch.count; index++) {
      if (v === index + 2 || pulse.getY(index) <= 0) continue
      let C = h[index + 1],
        S = g ? C?.witnessIndex : null,
        _ =
          S != null && u.length > 1
            ? (u.find((R) => R.template.weapon === C.weapon && !/** @type {PresentationTypes.Frame} */ (g).opening) ?? u[1 + (S % 2)])
            : u[0],
        L = (_.slots[_.used++] ??= Z3(_.template, /** @type {import("../../animation/library.ts").Index["hero"]} */ (i.hero))),
        { group } = L
      ;(group.parent !== batch && batch.add(group),
        batch.getMatrixAt(index, group.matrix),
        (group.matrixWorldNeedsUpdate = !0),
        (L.opacity.value = pulse.getY(index)),
        (L.floorOnly.value = +(v === 1)),
        (L.lure.value = +(index === x)),
        (L.light.value = Math.min(1, pulse.getX(index) * 3)),
        L.rig.update(
          C?.wardrobePose ??
            C ?? {
              y: 0,
            },
          /** @type {Float32Array} */ (data).subarray(index * width2 * 4, (index + 1) * width2 * 4),
        ),
        (group.visible = !0),
        y && index === batch.count - 1 && ((b = group), (group.visible = !1)))
    }
    for (let T of u) for (let used = T.used; used < T.slots.length; used++) T.slots[used].group.visible = !1
    return b
  }
  return {
    guests,
    update: d,
    dispose() {
      for (let p of u) {
        for (let slot of p.slots) slot.dispose()
        p.template.dispose()
      }
    },
  }
}
var J3 = shaderSource3,
  matrix43 = new Matrix4(),
  quaternion = new Quaternion()
function Q3(/** @type {ArrayLike<number>} */ t, /** @type {number} */ e, /** @type {Float32Array} */ n, /** @type {number} */ a) {
  let i = t[e],
    r = t[e + 1],
    o = t[e + 2],
    s = t[e + 3],
    c = t[e + 4],
    l = t[e + 5],
    u = t[e + 6],
    f = t[e + 7],
    d = t[e + 8],
    p = t[e + 9],
    h = t[e + 10],
    m = t[e + 11]
  if (
    !(
      Math.abs(i * i + r * r + o * o - 1) +
        Math.abs(c * c + l * l + u * u - 1) +
        Math.abs(i * c + r * l + o * u) +
        Math.abs(r * u - o * l - d) +
        Math.abs(o * c - i * u - p) +
        Math.abs(i * l - r * c - h) <
      0.001
    ) ||
    !Number.isFinite(s + f + m)
  )
    return !1
  matrix43.set(i, r, o, 0, c, l, u, 0, d, p, h, 0, 0, 0, 0, 1)
  let { x, y: g, z: y, w } = quaternion.setFromRotationMatrix(matrix43).normalize()
  return (
    quaternion.toArray(n, a),
    (n[a + 4] = 0.5 * (s * w + f * y - m * g)),
    (n[a + 5] = 0.5 * (f * w + m * x - s * y)),
    (n[a + 6] = 0.5 * (m * w + s * g - f * x)),
    (n[a + 7] = -0.5 * (s * x + f * g + m * y)),
    !0
  )
}
function D1(/** @type {Mo.Armor} */ t, /** @type {THREE.Texture|false|null} */ e) {
  let { geometry, material } = t,
    { paletteIndex, paletteWeight } = geometry.attributes
  if (!/** @type {THREE.DataTexture|null} */ (e)?.isDataTexture || !paletteIndex || !paletteWeight || material.isNodeMaterial) return
  let o = /** @type {THREE.DataTexture} */ (e).image.width / 3,
    s = Math.min(t.instanceMatrix.count, /** @type {THREE.DataTexture} */ (e).image.height),
    /** @type {Set<number>} */
    set = new Set()
  for (let index = 0; index < paletteIndex.count; index++)
    for (let index2 = 0; index2 < 4; index2++) paletteWeight.getComponent(index, index2) > 0 && set.add(paletteIndex.getComponent(index, index2))
  let l = Array.from(set),
    float32Array = new Float32Array(o * 8 * s),
    dataTexture = new DataTexture(float32Array, o * 2, s, yd, ds),
    volumeRows = {
      value: 0,
    },
    onBeforeCompile = material.onBeforeCompile,
    h = material.customProgramCacheKey()
  ;((material.customProgramCacheKey = () => h + '.volume'),
    (material.onBeforeCompile = function (material2, y) {
      onBeforeCompile.call(this, material2, y)
      let w = 'mat3x4 jointRows=mannequinRows();'
      !material2.vertexShader.includes(w) ||
        !material2.vertexShader.includes('void main()') ||
        ((material2.uniforms.volumeMap = {
          value: dataTexture,
        }),
        (material2.uniforms.volumeRows = volumeRows),
        (material2.vertexShader = material2.vertexShader
          .replace(
            'void main()',
            J3 +
              `
void main()`,
          )
          .replace(w, 'mat3x4 jointRows=armorRows();')))
    }))
  let m = -1,
    v = 0,
    onBeforeRender = t.onBeforeRender
  ;((t.onBeforeRender = function (...g) {
    if ((onBeforeRender.apply(this, g), !(m === /** @type {THREE.DataTexture} */ (e).version && v === t.count))) {
      ;((m = /** @type {THREE.DataTexture} */ (e).version), (v = t.count), (volumeRows.value = 0))
      for (let index3 = 0; index3 < Math.min(v, s); index3++) {
        let w = !0
        for (let M of l) {
          let k = index3 * o + M
          if (!Q3(/** @type {Float32Array} */ (/** @type {THREE.DataTexture} */ (e).image.data), k * 12, float32Array, k * 8)) {
            w = !1
            break
          }
        }
        w && (volumeRows.value |= 1 << index3)
      }
      dataTexture.needsUpdate = !0
    }
  }),
    material.addEventListener('dispose', () => dataTexture.dispose()))
}
function I1(/** @type {ArrayBuffer} */ t, /** @type {number} */ e, /** @type {Float32Array} */ n, /** @type {number} */ a, i = !1) {
  let [r, o, s] = new Uint32Array(t, e, 3),
    c = new Vector3().fromArray(new Float32Array(t, e + 12, 3)),
    l = r * 6,
    u = o * 6
  if (((e += 24), i)) {
    let int16Array = new Int16Array(t, e, u)
    for (let index = 0; index < u; index++) n[l + index] += int16Array[index] / 16384
    e += int16Array.byteLength
  }
  let f = n.slice(l, l + u),
    int16Array2 = new Int16Array(t, e, u * 3),
    matrix4 = new Matrix4(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    g = new Vector3()
  c.x -= 0.17
  let y = 0,
    w = 0,
    M = 0,
    k = 0,
    z = 0,
    P = 0
  return {
    end: e + int16Array2.byteLength,
    first: l,
    size: u,
    move(/** @type {THREE.Matrix4} */ b, /** @type {ArrayLike<number>} */ T, /** @type {number} */ C) {
      let S = s * 12
      if (
        (matrix4
          .set(
            T[S],
            T[S + 1],
            T[S + 2],
            T[S + 3],
            T[S + 4],
            T[S + 5],
            T[S + 6],
            T[S + 7],
            T[S + 8],
            T[S + 9],
            T[S + 10],
            T[S + 11],
            0,
            0,
            0,
            1,
          )
          .premultiply(b),
        vector3.copy(c).applyMatrix4(matrix4),
        vector33.subVectors(vector3, vector32),
        vector32.copy(vector3),
        !(C > 0 && C <= 0.15) || vector33.lengthSq() > 2.25)
      )
        y = w = M = k = 0
      else {
        ;(vector34.setFromMatrixColumn(matrix4, 0).setY(0).normalize(), g.set(-vector34.z, 0, vector34.x), vector33.multiplyScalar(1 / C))
        let I = Math.max(-1, Math.min(1, -vector33.dot(g) * 0.24)),
          G = Math.min(1, Math.max(0, vector33.dot(vector34) * 0.13) + Math.max(0, -vector33.y * 0.12) + 0.16 * Math.abs(I)),
          H = Math.ceil(C * 120),
          Z = C / H
        for (let index2 = 0; index2 < H; index2++)
          ((M += ((I - y) * a - 1.12 * M) * a * Z),
            (k += ((G - w) * a - 1.12 * k) * a * Z),
            (y += M * Z),
            (w += k * Z))
      }
      let _ = Math.max(1, Math.abs(y) + Math.max(0, w)),
        L = Math.round((1e3 * y) / _) / 1e3,
        A = Math.round((1e3 * Math.max(0, w)) / _) / 1e3
      if (L === z && A === P) return !1
      ;((z = L), (P = A))
      let R = Math.abs(L) / 16384,
        F = A / 16384,
        D = L < 0 ? u : 0
      for (let index3 = 0; index3 < u; index3++) n[l + index3] = f[index3] + R * int16Array2[D + index3] + F * int16Array2[2 * u + index3]
      return !0
    },
  }
}
function B1(/** @type {THREE.BufferGeometry} */ geometry, /** @type {ArrayBuffer} */ e) {
  let [n, a] = new Uint32Array(e, 0, 2),
    data = /** @type {THREE.InterleavedBufferAttribute} */ (geometry.attributes.position).data
  if (n !== 844579917 || a !== data.count) throw new Error('Morrow dynamics do not match the armor mesh')
  let float32Array = new Float32Array(a * 6)
  for (let index = 0; index < a; index++) for (let index2 = 0; index2 < 6; index2++) float32Array[6 * index + index2] = data.array[data.stride * index + index2]
  let interleavedBuffer = new InterleavedBuffer(float32Array, 6)
  ;(geometry.setAttribute('position', new InterleavedBufferAttribute(interleavedBuffer, 3, 0)), geometry.setAttribute('normal', new InterleavedBufferAttribute(interleavedBuffer, 3, 3)))
  let s = I1(e, 8, float32Array, 14, !0),
    c = I1(e, s.end, float32Array, 19)
  if (c.first + c.size !== s.first || s.first + s.size !== float32Array.length || c.end !== e.byteLength)
    throw new Error('Invalid dynamic armor ranges')
  let /** @type {number|undefined} */ l
  return /** @param {PresentationTypes.EchoSurface} [u] @param {THREE.Matrix4} [f] */ (u, f) => {
    if (!f) {
      l = void 0
      return
    }
    let d = /** @type {PresentationTypes.EchoSurface} */ (u).clock.value
    if (l === d) return
    let p = l === void 0 ? 0 : d - l
    l = d
    let data2 = /** @type {Float32Array} */ (/** @type {PresentationTypes.EchoSurface & {skinMap:THREE.DataTexture}} */ (u).skinMap.image.data),
      m = s.move(f, data2, p),
      v = c.move(f, data2, p)
    ;(!m && !v) || (interleavedBuffer.clearUpdateRanges(), interleavedBuffer.addUpdateRange(c.first, c.size + s.size), (interleavedBuffer.needsUpdate = !0))
  }
}
var Ys = 3
/** @param {Mo.ArmorFactory} [n] */
async function E1(/** @type {PresentationTypes.Uniform<number>} */ t, /** @type {Record<string,THREE.IUniform>} */ uniforms, n) {
  let a = new Id(),
    [i, r, albedo, s] = await Promise.all([
      readBinary('morrow/armor.mesh'),
      readBinary('morrow/dynamics.bin'),
      loadTexture(a, assetRoot + 'morrow/albedo.jpg'),
      loadTexture(a, assetRoot + 'morrow/metallic-roughness.jpg'),
    ]),
    [c, l] = new Uint32Array(i, 0, 2),
    interleavedBuffer = new InterleavedBuffer(new Float32Array(i, 8, c * 16), 16),
    bufferGeometry = new BufferGeometry()
  for (let [g, y, w] of /** @type {[string,number,number][]} */ ([
    ['position', 3, 0],
    ['normal', 3, 3],
    ['uv', 2, 6],
    ['paletteIndex', 4, 8],
    ['paletteWeight', 4, 12],
  ]))
    bufferGeometry.setAttribute(g, new InterleavedBufferAttribute(interleavedBuffer, y, w))
  bufferGeometry.setIndex(new BufferAttribute(new Uint32Array(i, 8 + interleavedBuffer.array.byteLength, l), 1))
  let d = B1(bufferGeometry, r),
    instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(4 * Ys), 4)
  ;(bufferGeometry.setAttribute('extraWeight', instancedBufferAttribute),
    bufferGeometry.setAttribute('extraIndex', instancedBufferAttribute),
    bufferGeometry.setAttribute('section', new InstancedBufferAttribute(new Float32Array(Ys), 1)),
    (albedo.colorSpace = Md),
    (albedo.anisotropy = s.anisotropy = 4))
  let h = {
      key: 'morrow.armor',
      uniforms,
      header: `uniform float counterLight, crossingGlass, splitActive; varying float armorHeight, armorRow;
`,
      vertexHeader: `varying float armorHeight, armorRow;
`,
      vertex:
        'armorRow=float(gl_InstanceID); armorHeight=(modelMatrix*instanceMatrix*vec4(vec4(position,1.)*jointRows,1.)).y;',
      surface: `
      // Preserve the floor clue even when all three bodies are dressed.
      if(armorRow>.5 && splitActive>.5 && cameraPosition.y<0.) discard;
      // The mirror hall has no environment probe. Keep silver and green
      // readable with a cool overhead reflection and a warm grazing edge.
      vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
      float sky=max(0.,dot(n,normalize(vec3(-.4,.8,.45))));
      float armorRim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      vec3 tint=mix(vec3(.38,.65,1.),vec3(1.,.68,.4),smoothstep(-.6,.6,n.x));
      totalEmissiveRadiance+=diffuseColor.rgb*(.46+1.32*sky)+tint*(.33*armorRim+.34*pow(sky,14.));
      totalEmissiveRadiance+=counterLight*vec3(2.6,.63,.12)*(.31+1.65*armorRim);
      totalEmissiveRadiance+=vec3(1.,.8,.52)*3.5*crossingGlass*exp(-abs(armorHeight)*34.);`,
    },
    /** @type {Mo.Armor} */ m
  /** @param {PresentationTypes.EchoSurface} surface */
  function v({ batch, poses, skinMap, clock }) {
    ;(d(),
      m?.material.dispose(),
      m?.dispose(),
      m?.removeFromParent(),
      bufferGeometry.setAttribute('pulse', batch.geometry.attributes.pulse))
    let k = n
      ? n({
          poses,
          skinMap,
          clock,
          albedo,
          orm: s,
          uniforms,
        })
      : Vd(
          'hero',
          {
            albedo,
          },
          poses,
          clock,
          h,
          !1,
          null,
          skinMap,
        )
    ;((k.metalnessMap = k.roughnessMap = s),
      (k.metalness = k.roughness = 1),
      (k.side = ze),
      (m = new InstancedMesh(bufferGeometry, k, Ys)),
      n || D1(m, skinMap),
      (m.frustumCulled = !1),
      (m.name = 'Morrow armor'),
      batch.add(m))
  }
  let matrix4 = new Matrix4()
  return {
    update(/** @type {PresentationTypes.EchoSurface} */ g, /** @type {boolean} */ y, w = 0) {
      if (
        (m?.parent !== g.batch && v(g),
        (m.count = y ? Math.min(Ys, g.batch.count, 1 + w) : 0),
        (m.visible = m.count > 0),
        (t.value = m.count),
        !m.visible)
      )
        d()
      else {
        for (let index = 0; index < m.count; index++) (g.batch.getMatrixAt(index, matrix4), index === 0 && d(g, matrix4), m.setMatrixAt(index, matrix4))
        m.instanceMatrix.needsUpdate = !0
      }
    },
    dispose() {
      ;(m?.removeFromParent(), m?.material.dispose(), m?.dispose(), bufferGeometry.dispose(), albedo.dispose(), s.dispose())
    },
  }
}
var j3 = `
  attribute vec4 pad;
  varying vec2 p;
  varying float state;
  void main() {
    p = position.xz;
    state = pad.w;
    vec2 at = pad.xy+p*pad.z;
    gl_Position = projectionMatrix*viewMatrix*vec4(at.x,${groundOffset + 0.014},at.y,1.);
  }`,
  e4 = `
  varying vec2 p;
  varying float state;
  uniform float fade, fracture;
  float wire(float d, float width) {
    float aa = clamp(.56*fwidth(d),.002,.028);
    return 1.-smoothstep(max(0.,width-aa),width+aa,abs(d));
  }
  void main() {
    float r = length(p);
    if (r > 1.) discard;
    float a = atan(p.y,p.x+.00001);
    float ready = max(state,0.);
    float broken = max(-state,0.);

    // Fold the eight lancets of the rose window along their lead seams.
    float sector = .785398163;
    float theta = abs(mod(a+.5*sector,sector)-.5*sector);
    vec2 q = r*vec2(cos(theta),sin(theta));
    float arch = length(q-vec2(.49,-.176))-.356;
    float point = abs(q.x-.47)*.45+q.y;
    float lead = wire(arch,.013)+wire(point-.115,.009);
    float jewel = abs(p.x)+abs(p.y);
    float stud = wire(jewel-.212,.014);
    float gem = 1.-smoothstep(.10,.185,jewel);
    float petal = 1.-smoothstep(-.036,.002,arch);
    float pane = .16+.54*petal+.30*step(point,.115);
    vec3 glass = mix(vec3(.017,.026,.105),vec3(.085,.22,.56),pane);
    glass += vec3(.16,.056,.31)*petal*smoothstep(.26,.76,r);
    glass *= 1.-.72*min(1.,lead);
    float flute = abs(q.x-.892)+1.62*q.y;
    float rim = wire(r-.98,.021)+.54*wire(r-.92,.008);
    float trim = wire(flute-.077,.01)+.45*wire(r-.828,.008);
    float halo = exp(-13.*(1.-r));
    float light = 1.32*rim+.64*trim+.17*lead+.95*stud+.38*halo+1.67*gem;
    vec3 gold = vec3(1.4,.81,.29);
    vec3 col = glass + gold*light + vec3(.63,.72,.94)*(.76*rim+gem);
    col += ready*gold*(.19+.48*petal+.85*halo);
    float opacity = .52+.14*pane+.24*ready+.68*light;

    // The occulted landing loses its whole rim and central jewel on the
    // selection tick. Jagged seams then race out to the disconnected lip.
    if (broken > .5) {
      float spoke = floor(a/sector+.5);
      float seed = fract(.618*mod(spoke,8.)+.22);
      float side = r*sin(a-sector*spoke);
      float kink = (.5-abs(fract(r*3.+seed)*2.-1.))*.15;
      float ray = side+r*(kink+.23*(seed-.5));
      float branch = ray-.61*max(0.,r-.28-.25*seed);
      float seam = min(abs(ray),abs(branch));
      float front = 1.-smoothstep(fracture,fracture+.105,r);
      float gap = smoothstep(.016,.093,seam);
      float crack = wire(seam,.01)*front;
      float crossCut = wire(abs(p.x)-abs(p.y),.036)*(1.-smoothstep(.39,.64,r));
      float shards = gap*(.12+.18*seed+.8*rim+.34*halo+.12*petal);
      col = vec3(1.4,.018,.046)*(shards+crack+crossCut)+vec3(.53,.17,.08)*crossCut;
      opacity = .62+.36*min(1.,rim*gap+crack+crossCut);
    }
    gl_FragColor = vec4(col,fade*min(.98,opacity));
    ${ie}
  }`
function W1(/** @type {THREE.Scene} */ t) {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(8), 4)
  ;(instancedBufferGeometry.setAttribute('position', new ce([-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1], 3)),
    instancedBufferGeometry.setIndex([0, 1, 2, 2, 3, 0]),
    instancedBufferGeometry.setAttribute('pad', instancedBufferAttribute.setUsage(et)),
    (instancedBufferGeometry.instanceCount = 2))
  let fade = {
      value: 1,
    },
    fracture = {
      value: 0,
    },
    shaderMaterial = new ShaderMaterial({
      vertexShader: j3,
      fragmentShader: e4,
      uniforms: {
        fade,
        fracture,
      },
      transparent: !0,
      depthWrite: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = 'Morrow landing glass'), (mesh.frustumCulled = mesh.visible = !1), (mesh.renderOrder = 12), t.add(mesh))
  function s() {
    mesh.visible = !1
  }
  function c(/** @type {DuelTypes.BattleView} */ u, /** @type {boolean} */ f) {
    let aerial = u.foe.mind.aerial
    if (!aerial || aerial.frame >= aerial.land + 24) return s()
    ;((mesh.visible = !0),
      (fade.value = 1 - K.smoothstep(aerial.frame, aerial.land, aerial.land + 24)),
      (fracture.value = aerial.burned < 0 ? 0 : f ? 1 : K.clamp((aerial.frame - aerial.burnAt) / 14, 0, 1)))
    for (let index = 0; index < 2; index++) {
      let { x: h, z: m, radius } = aerial.pads[index],
        x = aerial.frame >= aerial.land ? aerial.landed === index && !aerial.missed : Math.hypot(/** @type {DuelTypes.Actor} */ (u.hero).x - h, /** @type {DuelTypes.Actor} */ (u.hero).z - m) <= radius
      instancedBufferAttribute.setXYZW(index, h, m, radius, index === aerial.burned ? -1 : +x)
    }
    instancedBufferAttribute.needsUpdate = !0
  }
  function l() {
    ;(mesh.removeFromParent(), instancedBufferGeometry.dispose(), shaderMaterial.dispose())
  }
  return {
    update: c,
    reset: s,
    dispose: l,
  }
}
var t4 = `
  varying vec2 p;
  void main() {
    p = position.xy;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  Kn = `
  varying vec2 p;
  uniform float fade, armed, progress;
  float edge(float d, float w) {
    float aa = clamp(.66*fwidth(d),.001,.06);
    return 1.-smoothstep(max(.0,w-aa),w+aa,abs(d));
  }
  vec3 steel = vec3(.35,1.36,2.4);
  vec3 fire = vec3(2.7,.14,.044);
  vec3 gold = vec3(2.6,1.47,.36);
`,
  a4 =
    Kn +
    `
  uniform float locked;
  void main() {
    float r = length(p);
    float angle = abs(atan(p.y,p.x+.00001));
    float facet = abs(mod(angle+.392699,.785398)-.392699);
    float d = r-1.;
    float track = smoothstep(.062,.083,facet);
    float barb = edge(r-.64-1.03*facet,.036)*(1.-smoothstep(.22,.28,facet));
    float tooth = mix(.56*track,1.,locked)*barb*(1.-armed);
    float seal = edge(abs(p.x)+abs(p.y)-.82,.029)*armed;
    float t = 3.141593*progress;
    float crescents = edge(d+.109,.031)*smoothstep(-.04,.04,t-angle)*locked;
    float spark = exp(-12.*abs(angle-t)-7.*abs(d))*locked;
    float flare = exp(-abs(d)*9.);
    float rim = edge(d,.028+.021*locked)*mix(track,1.,locked);
    float bright = rim+tooth+seal+crescents+.32*flare;
    vec3 tint = mix(mix(steel,fire,locked),gold,armed);
    vec3 c = tint*(bright+.065*locked)+vec3(2.2,1.8,1.2)*(spark+.34*seal);
    gl_FragColor = vec4(c,fade*min(.96,bright+spark+(.08+.21*locked)*step(r,1.)));
    ${ie}
  }`,
  n4 =
    Kn +
    `
  void main() {
    float r = length(p);
    float diamond = abs(p.x)+abs(p.y);
    float core = 1.-smoothstep(.31,.42,diamond);
    float ink = 1.-smoothstep(.45,.60,diamond);
    float wire = edge(diamond-.47,.054)+.72*edge(r-.73,.026);
    vec3 hue = mix(steel+vec3(.88),gold,armed);
    gl_FragColor = vec4(hue*(wire+armed*core),fade*min(1.,wire+ink));
    ${ie}
  }`,
  G1 =
    Kn +
    `
  void main() {
    float x = p.x;
    float y = p.y+.46*x*x;
    float tip = max(.0,1.-x*x);
    float cut = edge(y,.028*tip);
    float flame = max(.0,1.-abs(y+.18*tip)/(.21*tip+.001));
    float facet = abs(fract(x*3.6+y*2.8)-.5);
    float seam = edge(facet-.18,.045)*smoothstep(.04,.32,tip)*max(.0,1.-abs(y+.14*tip)/(.26*tip+.001));
    float spine = edge(y+.29*tip,.014);
    float tail = .16*edge(y+.54*tip,.007)+.29*spine+.32*seam;
    float rim = exp(-abs(y)*9.);
    float a = min(1.,cut+.67*flame*flame+.62*rim+tail)*smoothstep(.0,.19,tip);
    vec3 tint = mix(fire,gold,armed);
    vec3 prism = mix(steel,vec3(1.9,2.1,2.4),armed);
    vec3 c = tint*(.31+flame+tail+rim)+vec3(3.2)*cut+prism*(spine*(.4+.6*armed)+.52*seam);
    gl_FragColor = vec4(c,fade*a);
    ${ie}
  }`,
  i4 =
    Kn +
    `
  uniform float mode; // 0 = launch slip, 1 = airDash intercept, 2 = airSlam plunge
  uniform float reduced;
  void main() {
    float u = p.x * .5 + .5;
    float v = p.y;
    float taper = sin(3.14159 * u);
    float bow = v + .22 * (1. - taper);
    float edgeLip = edge(bow, .042 * taper);
    float body = exp(-abs(bow) * 8.5) * taper;
    float shard = abs(fract(u * 5.2 - v * 2.4 - progress * 2.2 * (1. - reduced)) - .5);
    float crack = edge(shard - .16, .045) * body * (1. - .55 * reduced);
    vec3 col = mode < .5 ? steel : mode < 1.5 ? mix(steel, gold, smoothstep(.2, .85, u)) : mix(steel, fire, smoothstep(.15, .8, u));
    vec3 outCol = col * (.45 * body + .75 * crack) + vec3(2.4, 2.2, 1.9) * edgeLip;
    float a = fade * min(.88, edgeLip + .58 * body + .42 * crack) * smoothstep(.0, .14, min(u, 1. - u));
    if (a <= .003) discard;
    gl_FragColor = vec4(outCol, a);
    ${ie}
  }`,
  r4 =
    Kn +
    `
  void main() {
    float r = length(p);
    float diamond = abs(p.x) + abs(p.y);
    float rim = edge(r - .88, .036) + .75 * edge(diamond - .58, .042);
    float glow = exp(-r * 3.6) * .28;
    vec3 tint = mix(steel, fire, armed);
    float a = fade * min(.52, rim * .65 + glow) * step(r, 1.);
    if (a <= .003) discard;
    gl_FragColor = vec4(tint * (rim + glow), a);
    ${ie}
  }`
function o4(/** @type {THREE.Group} */ t) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setAttribute('position', new ce([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)),
    instancedBufferGeometry.setIndex([0, 1, 2, 2, 3, 0]),
    (instancedBufferGeometry.instanceCount = 2))
  let float32Array = new Float32Array(8),
    float32Array2 = new Float32Array(2),
    flow = {
      value: 0,
    },
    guide = {
      value: 0,
    },
    shaderMaterial = new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      uniforms: {
        sites: {
          value: float32Array,
        },
        foot: {
          value: float32Array2,
        },
        flow,
        guide,
      },
      vertexShader: `
      uniform vec4 sites[2];
      uniform vec2 foot;
      uniform float guide;
      varying vec2 p;
      varying vec4 path;
      void main() {
        vec4 site = sites[gl_InstanceID];
        vec2 delta = (foot-site.xy)/site.z;
        float span = length(delta);
        vec2 dir = span > .001 ? delta/span : vec2(0.,1.);
        float farEdge = site.w < 0. ? 1. : mix(1.,max(1.,span),guide);
        float along = mix(-1.,farEdge,position.y);
        p = dir*along+vec2(-dir.y,dir.x)*position.x;
        path = vec4(position.x,along,span,site.w);
        vec2 at = site.xy+p*site.z;
        gl_Position = projectionMatrix*viewMatrix*vec4(at.x,.023,at.y,1.);
      }`,
      fragmentShader:
        Kn +
        `
      uniform float flow,guide;
      varying vec4 path;
      void main() {
        float r = length(p);
        vec2 q = abs(p);
        float x = min(q.x,q.y), y = max(q.x,q.y);
        float stroke;
        vec3 hue;
        if (path.w < 0.) {
          stroke = edge(y-x,.062)*(1.-smoothstep(.67,.87,r));
          hue = fire;
        } else {
          float point = edge(y-.58-x*.87,.035)*(1.-smoothstep(.24,.32,x));
          float rim = edge(r-.955,.027);
          float shaft = abs(path.x);
          float wave = mod(path.y-.155-.78*shaft+flow,.43)-.215;
          float arrow = edge(wave,.044)*(1.-smoothstep(.13,.19,shaft));
          float trail = smoothstep(1.,1.08,path.y)*smoothstep(.20,.35,path.z-path.y);
          stroke = mix(point,rim,path.w)+guide*trail*(arrow+.42*edge(shaft,.008));
          hue = gold;
        }
        gl_FragColor = vec4(hue*stroke, min(.98,stroke));
        ${ie}
      }`,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = 'Morrow landing signals'),
    (mesh.renderOrder = 15),
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    t.add(mesh))
  function c(/** @type {Mo.Aerial} */ u, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ d, /** @type {boolean} */ p) {
    if (
      ((mesh.visible = u.frame >= u.strike && u.frame < u.land && (!u.nightmare || u.burned >= 0)), !!mesh.visible)
    ) {
      ;((float32Array2[0] = position.x),
        (float32Array2[1] = position.z),
        (guide.value = +(u.burned >= 0 && d < 0)),
        (flow.value = p || !guide.value ? 0 : (u.frame - u.burnAt) / 52))
      for (let index = 0; index < 2; index++) {
        let pad = u.pads[index],
          v = index * 4
        ;((float32Array[v] = pad.x),
          (float32Array[v + 1] = pad.z),
          (float32Array[v + 2] = pad.radius),
          (float32Array[v + 3] = index === u.burned ? -1 : +(index === d)))
      }
    }
  }
  function l() {
    mesh.visible = !1
  }
  return {
    update: c,
    hide: l,
  }
}
function s4(/** @type {THREE.Group} */ t) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setAttribute(
    'position',
    new ce([0, 1, 0, 0.14, 0, 0, 0, 0, 0.13, -0.14, 0, 0, 0, 0, -0.13, 0, -0.66, 0], 3),
  ),
    instancedBufferGeometry.setIndex([0, 2, 1, 0, 3, 2, 0, 4, 3, 0, 1, 4, 5, 1, 2, 5, 2, 3, 5, 3, 4, 5, 4, 1]),
    (instancedBufferGeometry.instanceCount = 78))
  let age = {
      value: 0,
    },
    armed = {
      value: 0,
    },
    strikeDir = {
      value: new Vector3(1, 0, 0),
    },
    shaderMaterial = new ShaderMaterial({
      uniforms: {
        age,
        armed,
        strikeDir,
      },
      transparent: !0,
      depthWrite: !1,
      vertexShader: `
      uniform float age,armed;
      uniform vec3 strikeDir;
      varying vec4 tint;
      void main(){
        float k = float(gl_InstanceID);
        float spin = k*2.39996;
        float speed = fract(k*.618);
        float drift = fract(k*.372);
        float t = clamp((age-.16*drift)*1.2,0.,1.);
        float size = (.034+.3*speed*speed)*sin(3.14159*t);
        float angle = k+t*7.;
        vec3 baseAxis = vec3(cos(spin),0.,sin(spin));
        // Bias aerial splinters along the strike plane rather than a uniform circular puff.
        float side = mod(k,2.)*2.-1.;
        vec3 plane = normalize(strikeDir * (side*(.72+.58*speed)) + baseAxis * .48);
        vec3 axis = normalize(mix(baseAxis, plane, .72));
        vec3 normal = normalize(vec3(-axis.z,0.,axis.x)+vec3(.0001,0.,0.));
        vec3 chip = axis*(position.y*cos(angle)-position.x*sin(angle))+normal*position.z;
        chip.y = position.x*cos(angle)+position.y*sin(angle);
        vec3 launch = axis*(t*(3.1+5.2*speed));
        launch.y = t*(8.6*drift-2.35-4.85*t);
        vec3 col = mix(vec3(2.,.24,.035),vec3(.49,1.57,2.42),armed);
        tint = vec4(col*(.56+.4*sin(angle)+position.z*2.)+vec3(.3*speed),1.-t*t);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(launch+chip*size,1.);
      }`,
      fragmentShader: `
      varying vec4 tint;
      void main() {
        gl_FragColor = tint;
        ${ie}
      }`,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return (
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    t.add(mesh),
    /** @param {IdleTypes.PlanarPoint} [position2] */ (/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ c, /** @type {number} */ l, /** @type {boolean} */ u, /** @type {boolean} */ f, position2) => {
      if (
        ((mesh.visible = !f && l >= 0 && l < 60),
        mesh.position.set(position.x, c, position.z),
        (age.value = l / 60),
        (armed.value = +u),
        position2 && Number.isFinite(position2.x) && Number.isFinite(position2.z))
      ) {
        let magnitude = Math.hypot(/** @type {IdleTypes.PlanarPoint} */ (position2).x, /** @type {IdleTypes.PlanarPoint} */ (position2).z)
        magnitude > 0.001 && strikeDir.value.set(/** @type {IdleTypes.PlanarPoint} */ (position2).x / magnitude, 0, /** @type {IdleTypes.PlanarPoint} */ (position2).z / magnitude)
      }
    }
  )
}
function c4(/** @type {THREE.Group} */ t) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  ;((instancedBufferGeometry.instanceCount = 112),
    instancedBufferGeometry.setAttribute('position', new ce([0, 1, 0, -0.35, -0.72, 0, 0.28, -0.32, 0, 0.02, -0.11, 0.15], 3)),
    instancedBufferGeometry.setIndex([0, 1, 3, 1, 2, 3, 2, 0, 3]))
  let time = {
      value: 0,
    },
    hit = {
      value: 0,
    },
    mode = {
      value: 0,
    },
    rupture = {
      value: 0,
    },
    shaderMaterial = new ShaderMaterial({
      uniforms: {
        time,
        hit,
        mode,
        rupture,
      },
      transparent: !0,
      depthWrite: !1,
      side: ze,
      vertexShader: `
      uniform float time, hit, mode, rupture;
      varying vec4 tint;
      void main() {
        float k=float(gl_InstanceID), s=fract(k*.317), h=fract(k*.7411);
        float rise=smoothstep(0.,1.,time-.31*s);
        float fall=smoothstep(-.45,.04,hit);
        float burst=clamp(hit,0.,1.);
        float angle=k*2.39996+rise*.88+.13*time+burst*.3;
        vec3 radial=vec3(cos(angle),0.,sin(angle));
        vec3 side=vec3(-radial.z,0.,radial.x);
        float r=(2.8+s*2.9)*(1.-.66*fall)+burst*(5.+7.*h);
        float y=rise*(1.+6.6*h)*(1.-fall)+burst*(1.-burst)*(1.+11.*s);
        float spin=k+rise*2.9+time*.15+burst*7.;
        vec2 q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*position.xy;
        vec3 chip=side*q.x+vec3(0.,q.y,0.)+radial*position.z;
        vec3 point=radial*r+vec3(0.,y,0.)+chip*(.12+.46*s*s)*rise;
        if(mode>1.5) {
          // Two counter-rotating helices fold inwards on the second lift.
          float th=h*6.283+time*1.8+rupture*3.+s*3.;
          float radius=(5.7-2.1*rupture+.8*h)*(1.-fall)+burst*9.;
          point=vec3(cos(th)*radius,y+rise*rupture*(2.+s*3.),sin(th)*radius)+chip*(.13+s*.62)*rise;
        } else if(mode>.5) {
          // Paired curtains of glass explode out along the cutting edge.
          point.x=(mod(k,2.)*2.-1.)*(3.5+h+rupture*3.+burst*4.)+chip.x*.45;
          point.z=radial.z*3.+chip.z*.32;
          point.y+=chip.y*.44*rise;
        }
        float glint=pow(abs(cos(spin+position.x)),18.);
        vec3 ice=mix(vec3(.12,.35,.65),vec3(2.8,1.08,.24),fall);
        if(mode>1.5) ice=mix(vec3(.36,.08,.88),vec3(3.,.06,.012),rupture);
        else if(mode>.5) ice=mix(vec3(.06,.52,1.25),vec3(2.95,1.3,.2),rupture);
        tint=vec4(ice*(.55+position.z*8.)+glint*3.,rise*(1.-smoothstep(.35,.95,burst))*.85);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,
      fragmentShader: `
      varying vec4 tint;
      void main(){
        gl_FragColor=tint;
        ${ie}
      }`,
    })
  shaderMaterial.forceSinglePass = !0
  let mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return (
    (mesh.frustumCulled = !1),
    t.add(mesh),
    (/** @type {Mo.Aerial|null} */ c) => {
      ;((mesh.visible = !!c && c.frame >= c.launch),
        mesh.visible &&
          (mesh.position.set(/** @type {Mo.Aerial} */ (c).origin.x, groundOffset, /** @type {Mo.Aerial} */ (c).origin.z),
          (time.value = (/** @type {Mo.Aerial} */ (c).frame - /** @type {Mo.Aerial} */ (c).launch) / 60),
          (mode.value = /** @type {Mo.Aerial} */ (c).gravity ? 0 : /** @type {Mo.Aerial} */ (c).nightmare ? 2 : 1),
          (mesh.rotation.y = /** @type {Mo.Aerial} */ (c).gravity ? 0 : /** @type {Mo.Aerial} */ (c).yaw),
          (rupture.value = /** @type {Mo.Aerial} */ (c).nightmare
            ? K.smoothstep(/** @type {Mo.Aerial} */ (c).frame, /** @type {Mo.Aerial} */ (c).burnAt, /** @type {Mo.Aerial} */ (c).burnAt + 35) *
              (1 - K.smoothstep(/** @type {Mo.Aerial} */ (c).frame, /** @type {Mo.Aerial} */ (c).land - 48, /** @type {Mo.Aerial} */ (c).land))
            : K.smoothstep(/** @type {Mo.Aerial} */ (c).frame, /** @type {Mo.Aerial} */ (c).strike - 5, /** @type {Mo.Aerial} */ (c).strike + 16)),
          (hit.value = (/** @type {Mo.Aerial} */ (c).frame - (/** @type {Mo.Aerial} */ (c).gravity ? /** @type {Mo.Aerial} */ (c).land : /** @type {Mo.Aerial} */ (c).dive)) / 60)))
    }
  )
}
var l4 =
    Kn +
    `
  void main() {
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spoke=abs(sin(13.*theta+sin(theta*5.)+sin(43.*r)*.19));
    float front=1.-pow(1.-progress,3.);
    float shock=exp(-48.*abs(front-r));
    float veins=(1.-smoothstep(.0,.08,spoke*r))*(1.-smoothstep(front,front+.04,r));
    float flash=exp(-r*8.-progress*9.);
    float power=shock+.6*veins+flash*2.;
    gl_FragColor=vec4(mix(gold,steel,armed)*power+2.*flash,fade*min(1.,power)*(1.-smoothstep(.74,1.,r)));
    ${ie}
  }`,
  u4 =
    Kn +
    `
  void main(){
    float x=p.x, y=p.y;
    float cut=abs(y+.23*x);
    float back=abs(y-.23*x);
    float width=.002+.012*(1.-progress);
    float core=edge(cut,width)+armed*edge(back,width);
    float glow=exp(-cut*32.)+armed*exp(-back*32.);
    float spark=exp(-length(p)*12.)*(1.-progress);
    float span=1.-smoothstep(.56,1.,abs(x));
    vec3 c=3.*core+mix(steel,gold,armed)*(glow+spark*3.);
    gl_FragColor=vec4(c,fade*span*min(1.,core+glow+spark));
    ${ie}
  }`,
  f4 =
    Kn +
    `
  void main(){
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spiral=theta*5.+log(r+.08)*12.-progress*18.;
    float stream=pow(.5+.5*sin(spiral+sin(theta*8.+r*27.)),5.);
    float ring=exp(-48.*abs(r-.39));
    float fireline=(.12+.88*stream)*exp(-5.*abs(r-.39));
    vec3 c=mix(vec3(.34,.06,.83),fire,stream)*fireline+vec3(3.,.56,.18)*ring;
    c*=smoothstep(.31,.39,r);
    gl_FragColor=vec4(c,fade*(1.-smoothstep(.45,1.,r))*min(1.,.68+ring+stream));
    ${ie}
  }`
function su(/** @type {THREE.Scene} */ t) {
  let e = W1(t),
    group = new Group()
  ;((group.name = 'Morrow aerial duel'), t.add(group))
  let a = s4(group),
    i = c4(group),
    r = o4(group)
  function o(/** @type {string} */ fragmentShader3, T = group, /** @type {Record<string,THREE.IUniform>|null} */ C = null) {
    let shaderMaterial = new ShaderMaterial({
      vertexShader: t4,
      fragmentShader: fragmentShader3,
      transparent: !0,
      depthWrite: !1,
      side: ze,
      uniforms: {
        fade: {
          value: 1,
        },
        armed: {
          value: 0,
        },
        progress: {
          value: 0,
        },
        ...(C ?? {}),
      },
    })
    shaderMaterial.forceSinglePass = !0
    let mesh = new Mesh(new Aa(2, 2), shaderMaterial)
    return ((mesh.renderOrder = 17), T.add(mesh), mesh)
  }
  let s = o(u4),
    c = o(f4)
  ;((s.name = 'Morrow gravity cut'),
    (c.name = 'Morrow condemned glass'),
    (c.rotation.x = -Math.PI / 2),
    (c.renderOrder = 13))
  let l = o(l4)
  ;((l.rotation.x = -Math.PI / 2), l.scale.setScalar(9))
  let u = o(a4),
    f = o(n4),
    d = o(G1),
    p = o(G1)
  ;((u.name = 'Morrow aerial mark'),
    (f.name = 'Morrow aerial projection'),
    (u.material.uniforms.locked = {
      value: 0,
    }),
    (u.rotation.x = f.rotation.x = -Math.PI / 2))
  let mesh = new Mesh(
    new fr(0.012, 0.028, 1, 6),
    new MeshBasicMaterial({
      color: 11198463,
      transparent: !0,
      opacity: 0.64,
      depthWrite: !1,
    }),
  )
  ;((mesh.renderOrder = 16), group.add(mesh))
  let group2 = new Group()
  ;((group2.name = 'Morrow air pursuit'), (group2.visible = !1), group.add(group2))
  let v = o(i4, group2, {
    mode: {
      value: 0,
    },
    reduced: {
      value: 0,
    },
  })
  ;((v.name = 'Morrow air pursuit arc'), (v.renderOrder = 17))
  let x = o(r4, group2)
  ;((x.name = 'Morrow air pursuit shadow'), (x.rotation.x = -Math.PI / 2), (x.renderOrder = 1))
  function g(/** @type {THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>} */ b, /** @type {number} */ T, /** @type {boolean} */ C, S = 0) {
    b.visible = T > 0
    let uniforms = b.material.uniforms
    ;((uniforms.fade.value = T), (uniforms.armed.value = +C), (uniforms.progress.value = S))
  }
  function y() {
    ;((u.visible = f.visible = d.visible = p.visible = mesh.visible = !1),
      a(
        {
          x: 0,
          z: 0,
        },
        0,
        -1,
        !1,
        !0,
      ),
      r.hide(),
      e.reset())
  }
  function w() {
    ;((group2.visible = !1), (v.visible = !1), (x.visible = !1))
  }
  function M() {
    ;((group.visible = !1), y(), w())
  }
  function k(/** @type {DuelTypes.BattleView} */ b, /** @type {Mo.Pursuit} */ T, /** @type {boolean} */ C) {
    let boss2 = b.boss
    if (!boss2 || !Number.isFinite(boss2.x) || !Number.isFinite(boss2.z)) return M()
    ;(y(), (group.visible = !0), (group2.visible = !0))
    let stage = T.stage,
      L = stage === 'launch' ? 0 : stage === 'airSlam' ? 2 : 1,
      A = L === 2,
      warning = b.foe?.mind?.warning,
      angle = Number.isFinite(warning?.yaw)
        ? /** @type {NonNullable<typeof warning>} */ (warning).yaw
        : Number.isFinite(T.launchYaw)
          ? T.launchYaw
          : Number.isFinite(boss2.yaw)
            ? boss2.yaw
            : 0,
      D = Math.max(0, Number.isFinite(boss2.y) ? boss2.y : 0),
      fraction = K.clamp(D / 0.45 + (stage === 'airDash' || A ? 0.55 : 0), 0, 1),
      uniforms = v.material.uniforms
    ;((uniforms.mode.value = L), (uniforms.reduced.value = C ? 1 : 0))
    let H = stage === 'evasiveLand' ? fraction * 0.5 : fraction * (C ? 0.55 : 0.92)
    ;(g(v, H, A, (T.frame ?? 0) / 30),
      v.position.set(boss2.x + Math.sin(angle) * 0.45, Math.max(0.55, D + 0.78), boss2.z + Math.cos(angle) * 0.45))
    let Z = L === 0 ? -0.22 : A ? -0.38 : -0.26
    ;(v.rotation.set(Z, angle, A ? -0.38 : 0.18, 'YXZ'),
      v.scale.set(A ? 2.15 : 2.55, A ? 0.72 : 0.56, 1),
      g(x, K.smoothstep(D, 0.08, 0.55) * (C ? 0.55 : 0.85), A, 0),
      x.position.set(boss2.x, groundOffset + 0.004, boss2.z),
      x.scale.setScalar(0.72 + 0.22 * Math.min(2.5, D) * 0.4))
  }
  function z(/** @type {DuelTypes.BattleView} */ b, /** @type {boolean} */ T) {
    let mind = b?.foe?.mind,
      aerial = /** @type {Mo.Aerial} */ (mind?.aerial)
    if (
      ((l.visible = s.visible = c.visible = !1),
      i(T ? null : aerial),
      !aerial || aerial.frame > Math.max(aerial.land + (aerial.gravity ? 57 : 24), aerial.dive + 43))
    ) {
      let q = b?.result ? null : mind?.airPursuit?.active
      return q ? k(b, q, T) : M()
    }
    ;(w(), aerial.gravity || aerial.frame >= aerial.land + 24 ? e.reset() : e.update(b, T))
    let { frame: frame2, lock: lock2, draw: draw2, mark, strike: strike2, reversed, land } = aerial,
      hero = /** @type {DuelTypes.Actor} */ (b.hero),
      { smoothstep, clamp: clamp2 } = K
    group.visible = !0
    let N = smoothstep(frame2, draw2 - 10, draw2) * (1 - smoothstep(frame2, strike2, strike2 + 13)),
      B = aerial.gravity ? !!aerial.escapedAt : frame2 >= strike2 ? reversed : !!aerial.contact && distanceXZ(hero, mark) <= mark.radius
    ;((u.material.uniforms.locked.value = +(frame2 >= lock2)),
      g(u, N, B, T ? +(frame2 >= lock2) : clamp2((frame2 - lock2) / (strike2 - lock2), 0, 1)),
      u.scale.setScalar(mark.radius),
      u.position.set(mark.x, hero.y + 0.025, mark.z))
    let Y = aerial.pads.findIndex((pad, /** @type {number} */ index) => aerial.burned !== index && distanceXZ(hero, pad) <= pad.radius)
    if (
      (aerial.gravity || frame2 >= land ? r.hide() : r.update(aerial, hero, Y, T),
      g(f, aerial.gravity ? 0 : smoothstep(hero.y, 0, 0.38), Y >= 0),
      f.scale.setScalar(0.71),
      f.position.set(hero.x, 0.038, hero.z),
      (mesh.visible = !aerial.gravity && hero.y > 0.16),
      !aerial.gravity && !aerial.nightmare)
    ) {
      let q = clamp2((frame2 - strike2) / 36, 0, 1)
      ;(g(s, frame2 >= strike2 ? (1 - q) * (T ? 0.32 : 1) : 0, reversed, q),
        s.position.set(mark.x, aerial.impactY ?? hero.y + 1, mark.z),
        (s.rotation.y = aerial.yaw),
        s.scale.set(4.5 + (T ? 0 : 5 * smoothstep(q, 0, 0.4)), 3, 1))
    } else if (aerial.burned >= 0) {
      let pad = aerial.pads[aerial.burned],
        Q = clamp2((frame2 - aerial.burnAt) / (land - aerial.burnAt), 0, 1)
      ;(c.position.set(pad.x, groundOffset + 0.019, pad.z),
        c.scale.setScalar(T ? 3.6 : 2.1 + 2.12 * smoothstep(Q, 0, 0.26)),
        g(c, smoothstep(Q, 0, 0.09) * (1 - smoothstep(frame2, land, land + 18)), !1, T ? 0 : Q))
    }
    if (!aerial.gravity && frame2 >= aerial.dive) {
      let q = clamp2((frame2 - aerial.dive) / 43, 0, 1)
      ;(l.position.set(b.boss.x, groundOffset + 0.022, b.boss.z), g(l, (1 - q) * (T ? 0.24 : 1), reversed, T ? 0.55 : q))
    }
    if (aerial.gravity && frame2 >= land) {
      let q = clamp2((frame2 - land) / 45, 0, 1)
      ;(l.position.set(aerial.origin.x, groundOffset + 0.022, aerial.origin.z),
        g(l, (1 - q) * (T ? 0.24 : 1), !!aerial.escapedAt, T ? 0.55 : q))
    }
    ;(mesh.position.set(hero.x, 0.5 * hero.y, hero.z), (mesh.scale.y = hero.y))
    let J = frame2 - strike2,
      E = smoothstep(J, -9, 0) * (1 - smoothstep(J, 2, 24)),
      O = T ? 1 : 0.28 + 0.72 * smoothstep(J, -9, 5),
      U = aerial.impactY ?? hero.y + 1
    for (let q of [d, p]) {
      let Q = q === p
      ;(g(q, Q && !reversed ? 0 : E * (T ? 0.45 : 1), Q),
        q.position.set(mark.x, U, mark.z),
        q.rotation.set(0.28, -Math.atan2(aerial.right.z, aerial.right.x), Q ? 0.58 : -0.45, 'YXZ'),
        q.scale.set(3.32 * O, 0.92 * O, 1))
    }
    frame2 < strike2
      ? a(aerial.origin, 0.1, frame2 - aerial.launch, !0, T, aerial.right)
      : frame2 < land
        ? a(mark, U, J, reversed, T, aerial.right)
        : a(aerial.gravity ? aerial.origin : hero, 0.18, frame2 - land, !aerial.missed, T, aerial.right)
  }
  function P() {
    ;(e.dispose(),
      group.removeFromParent(),
      group.traverse((mesh2) => {
        ;(/** @type {Mo.Surface} */ (mesh2).geometry?.dispose(), /** @type {Mo.Surface} */ (mesh2).material?.dispose())
      }))
  }
  return (
    M(),
    {
      update: z,
      reset: M,
      dispose: P,
    }
  )
}
var cu = `
    vec3 mist(vec3 point){
      vec2 wind = vec2(.026,.009)*uTime;
      vec2 p = point.xz*.14+wind;
      float n = cloud(p*.6);
      float foam = cloud(p*2.6+n*2.4-wind*.43);
      float depth = cloud(p+.63*foam+.48*n);
      float ridge = .37*foam+.63*depth;
      float height = smoothstep(.12,.93,ridge+.04*(point.y+6.));
      float rim = smoothstep(.4,.8,foam+.26*depth);
      float sunset = exp(-abs(p.x)*.43)*smoothstep(.0,4.,-p.y);
      vec3 high = mix(vec3(.64,.89,.95),vec3(1.42,.64,.34),sunset);
      vec3 c = mix(vec3(.036,.098,.164),high,.11*foam+height*height*.94);
      c += vec3(.19,.3,.36)*rim*(.14+n);
      c = mix(c,vec3(.17,.31,.38),smoothstep(31.,80.,length(point.xz)));
      c *= mix(vec3(1.),vec3(.29,.28,.51),smoothstep(.68,1.96,uPhase));
      return c;
    }`,
  d4 = {
    vertexShader: `
    varying vec3 vPoint;
    ${Kt}
    void main(){
      vec3 p = position;
      p.y = -7.1 + 5.8*(cloud(p.xz*.085 + vec2(.025*uTime,.0))-.5);
      p.y += 1.55*sin(dot(p.xz,vec2(.19,.091))+.054*uTime);
      vPoint = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    varying vec3 vPoint;
    uniform float uPhase;
    ${Kt}
    ${cu}
    void main() {
      float fade = 1.-smoothstep(40.,82.,length(vPoint.xz));
      gl_FragColor = vec4(mist(vPoint), fade);
      ${ie}
    }`,
  }
function p4(/** @type {Mo.Uniforms} */ t, /** @type {THREE.CubeTexture} */ e) {
  let instancedMesh = new InstancedMesh(
      new Ld(1),
      new ShaderMaterial({
        uniforms: {
          ...t,
          uSky: {
            value: e,
          },
        },
        vertexShader: `
      uniform float uTime;
      uniform float uPhase;
      varying vec3 vPoint;
      void main(){
        float seed = float(gl_InstanceID);
        float ascent = smoothstep(1.09,1.96,uPhase);
        float t = uTime*.13 + seed*1.93;
        float age = fract(.48+.618034*seed+uTime*.023);
        float turn = .018*uTime+ascent*.39;
        mat2 rotate = mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
        vec2 origin = rotate*instanceMatrix[3].xz;
        float scale = smoothstep(.0,.14,min(age,1.-age));
        if(origin.y>0.) scale *= smoothstep(3.8,5.7,abs(origin.x));
        vec3 p = position*scale;
        float a = t*1.5;
        p.xz = mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
        p = (instanceMatrix*vec4(p,1.)).xyz;
        p.y += 1.16*sin(t) + ascent*13.*age;
        p.xz = rotate*p.xz;
        p.y -= (1.-ascent)*12.;
        vPoint = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
        fragmentShader: `
      uniform samplerCube uSky;
      varying vec3 vPoint;
      void main(){
        vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
        vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
        vec3 c = vec3(.045,.066,.122)+textureCube(uSky,ray).rgb*vec3(.48,.75,.96);
        c += vec3(1.6,.5,.08)*pow(max(0.,-ray.z),12.);
        gl_FragColor = vec4(c, 1.);
        ${ie}
      }`,
      }),
      166,
    ),
    object3D = new Object3D()
  for (let index = 0; index < instancedMesh.count; index++) {
    let angle = index * 2.39996323,
      o = 15.9 + 6.2 * Math.cos(index * 6.73) ** 2,
      s = 0.058 + 0.23 * Math.sin(index * 15.21) ** 6
    ;(object3D.position.set(Math.sin(angle) * o, -4 + 1.3 * Math.cos(angle * 3), Math.cos(angle) * o),
      object3D.rotation.set(0.53 * Math.sin(angle), angle, 0.66 * Math.cos(index)),
      object3D.scale.set(s, s * (2.4 + 1.15 * Math.sin(angle)), s * 0.37),
      object3D.updateMatrix(),
      instancedMesh.setMatrixAt(index, object3D.matrix))
  }
  return ((instancedMesh.name = 'Rising glass'), (instancedMesh.frustumCulled = !1), instancedMesh)
}
function h4(/** @type {Mo.Uniforms} */ uniforms) {
  let e = []
  for (let index = 0; index < 670; index++) {
    let angle = 2.39996323 * index,
      o = 10.7 + 12.6 * Math.sin(index * 4.34) ** 2
    e.push(Math.sin(angle) * o, (index * 0.754877666) % 1, Math.cos(angle) * o)
  }
  let bufferGeometry = new BufferGeometry()
  bufferGeometry.setAttribute('position', new ce(e, 3))
  let points = new Points(
    bufferGeometry,
    new ShaderMaterial({
      uniforms,
      transparent: !0,
      depthWrite: !1,
      blending: Rt,
      vertexShader: `
      uniform float uTime;
      uniform float uPhase;
      varying float vLight;
      void main(){
        float t = .31*uTime+position.y*73.;
        float h = fract(position.y+uTime*(.018+.013*sin(position.x)));
        vec3 p = vec3(position.x+.62*cos(t), h*12.-1.,position.z+.35*sin(t));
        vec4 view = modelViewMatrix*vec4(p,1.);
        vLight = smoothstep(1.2,4.,-view.z)*sin(h*3.14159)*(.43+.32*sin(t*3.)+.12*uPhase);
        gl_Position = projectionMatrix*view;
        gl_PointSize = clamp((36.+14.*cos(position.z))/max(.1,-view.z),1.6,13.);
      }`,
      fragmentShader: `
      uniform float uPhase;
      varying float vLight;
      void main(){
        vec2 uv = gl_PointCoord-.5;
        vec3 c = mix(vec3(1.,.74,.33), vec3(.33,.98,1.), smoothstep(.08,1.,uPhase));
        c = mix(c,vec3(1.,.42,.23),smoothstep(1.3,1.99,uPhase));
        gl_FragColor = vec4(c,vLight*exp(-dot(uv,uv)*18.));
        ${ie}
      }`,
    }),
  )
  return ((points.name = 'Embers'), points)
}
function O1(/** @type {THREE.Scene} */ t, /** @type {Mo.Uniforms} */ uniforms, /** @type {THREE.CubeTexture} */ n) {
  let mesh = new Mesh(
    new Aa(192, 192, 96, 96).rotateX(-Math.PI / 2),
    new ShaderMaterial({
      ...d4,
      uniforms,
      transparent: !0,
      depthWrite: !1,
    }),
  )
  ;((mesh.name = 'Cloud sea'), (mesh.renderOrder = -3))
  let i = p4(uniforms, n)
  return (
    t.add(mesh, h4(uniforms), i),
    (/** @type {number} */ r) => {
      i.visible = r > 1.09
    }
  )
}

export { L1, E1, su, cu, O1 }
