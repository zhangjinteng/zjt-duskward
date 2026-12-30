// 将首领、场景和粒子接入同一渲染管线。准备阶段确定可用效果和渲染目标，绘制沿用这些配置。
/** @import * as App from '../../types/index.ts' */
/** @import * as GPU from 'three/webgpu' */
import {
  a as Ye,
  b as Qe,
  c as Ze,
  d as et,
  e as ot,
  g as lt,
  i as it,
  j as ct,
} from '../characters/wardrobe-rig.js'
import { f as Je } from '../shaders/forge-wgsl.js'
import { a as Xe, c as Ke, g as tt, i as st, j as at, k as rt, p as nt } from './gpu-pipeline.js'
import {
  $ as K,
  Aa as ee,
  Ba as Re,
  Ca as pe,
  I as Y,
  K as I,
  O as f,
  Oa as ce,
  P as C,
  Pa as n,
  Qa as _e,
  R as U,
  Ta as He,
  U as ae,
  Ua as $e,
  Va as te,
  W as Ge,
  X as ge,
  Y as M,
  Z as N,
  ba as F,
  ca as x,
  da as J,
  ea as re,
  f as Te,
  fa as De,
  ga as _,
  h as ie,
  ha as j,
  i as Ee,
  j as k,
  ka as Oe,
  l as h,
  la as we,
  m,
  ma as Be,
  na as H,
  pa as Q,
  q as z,
  r as de,
  ra as fe,
  ua as We,
  va as ne,
  wa as ye,
  za as Z,
} from '../vendor/three-webgpu.js'
import '../animation/hammer.js'
import '../animation/cloth.js'
import '../combat/hazards.js'
import { b as Ve, g as xe, i as Ce, k as Ne, l as Fe, n as Ae, o as Ue } from '../scenes/environment.js'
import '../animation/lion.js'
import '../effects/impact.js'
import './visibility.js'
import '../shaders/forge-glsl.js'
import '../core/random.ts'
import '../effects/beam.js'
import '../animation/motion-rig.js'
import '../effects/particles.js'
import '../animation/skeleton.js'
import '../animation/clips.js'
import '../effects/weapon-trails.js'
import '../skills/projectiles.js'
import '../skills/techniques.js'
import '../combat/actions.ts'
import './viewport.js'
import '../config/outfits.js'
import '../skills/get-skills.js'
import '../effects/hammer.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import { Ic as Vector3, Mc as Vector4, Tc as Group, ae as MeshStandardMaterial, oa as Ie, qd as DataTexture } from '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
var es = n(`
fn surfaceReflection(image: texture_2d<f32>, s: sampler, st: vec2f, p: vec3f, eye: vec3f, dist: f32) -> vec4f {
  let rim = ${17.5};
  if (abs(p.y) > .00155 + dist * .000045 || dist >= 26. || dot(p.xz,p.xz) > rim * rim) {
    return vec4f(0.);
  }
  let elevation = abs(normalize(eye - p).y);
  let graze = pow(1. - elevation, 3.);
  let footprint = dist / (f32(textureDimensions(image).y) * max(.08, elevation));
  let grain = (1. - smoothstep(.04,.15,footprint)) * sin(p.z * 39. + p.x * 15.) * sin(p.x * 46. - p.z * 32.);
  let center = vec2f(st.x, 1. - st.y) + vec2f(.00036, .00082) * grain;
  let spread = vec2f(.0008, .0028) * (1. + graze);
  let a = textureSampleLevel(image, s, center, 0.);
  let b = textureSampleLevel(image, s, center - spread, 0.);
  let c = textureSampleLevel(image, s, center + spread, 0.);
  let radiance = .4 * a + .3 * (b + c);
  // A dark mane reflects as a dark silhouette on pale marble. Preserve the
  // existing three-tap blur and attenuate the tile only under the cast.
  let gloss = (.092 + .24 * graze) * (1. - smoothstep(16.,26.,dist)) * (1. - smoothstep(rim - 3.,rim,length(p.xz)));
  return gloss * vec4f(vec3f(1., .91, .83) * radiance.rgb / (1. + .35 * radiance.rgb), saturate(radiance.a));
}
`),
  ts = n(`
fn airScatter(p: vec3f, eye: vec3f, pixel: vec2f, t: f32) -> vec3f {
  let sun = normalize(vec3f(-46.2,17.1,-34.2));
  let ray = p - eye;
  let dist = length(ray);
  let dir = ray / max(.001, dist);
  let travel = min(24., dist);
  let across = normalize(vec3f(sun.z, 0., -sun.x));
  let up = cross(sun, across);
  let axis = across + up * .22;
  let halfSpan = max(vec2f(.0001), abs(dot(dir, axis)) * travel * vec2f(.56,1.42));
  let mid = eye + dir * (.5 * travel);
  let phase = dot(mid, axis) * vec2f(1.12,2.84) + vec2f(1.2,.19 * t);
  let shafts = .51 + dot(vec2f(.32,.17), cos(phase) * sin(halfSpan) / halfSpan);
  let direction = .19 + 1.84 * pow(max(dot(dir, sun), 0.), 4.);
  return vec3f(.0048,.0026,.0012) * shafts * direction * travel * smoothstep(1.,6.,travel);
}
`),
  shader = n(
    `
fn surfaceLight(p: vec3f, dist: f32, luma: f32, light: vec4f,
  lh: vec4f, lt: vec4f, rh: vec4f, rt: vec4f, a: vec4f, b: vec4f) -> vec2f {
  if (light.y < .5 || abs(p.y - light.z) > .017 + dist * .00005) { return vec2f(1., light.x); }
  let boots = max(forgeContact(p.xz, lh, lt, .16), forgeContact(p.xz, rh, rt, .16));
  let tool = forgeContact(p.xz, a, b, .36);
  let shadow = max(.46 * boots, .42 * tool) * (1. - smoothstep(.7,2.2,luma));
  return vec2f(1. - shadow, light.x);
}
`,
    [Je],
  )
/**
 * @param {GPU.Scene} a
 * @param {typeof Qe} t
 */
function dt(a, t) {
  let vector4 = new Vector4(1, 0, 0, 0),
    s = Array.from(
      {
        length: 6,
      },
      () => new Vector4(0, 0, 0, 0),
    ),
    fields = [vector4, ...s].map((p) => z(p)),
    finish = Ye(es, ts, {
      shader,
      fields,
    }),
    l = Ke(a),
    /** @type {GPU.Object3D | undefined | null} */ i,
    /** @type {ReturnType<typeof Qe> | undefined | null} */ d
  /**
   * @param {App.LionLight} p
   * @param {App.HeroWeapons} w
   * @param {boolean} g
   */
  function c(p, w, g) {
    if ((vector4.set(1 - 0.97 * p.dark + 0.24 * p.dawn, 0, 0, 0), !g || !p.player)) return
    let v = xe(/** @type {NonNullable<typeof p.player>} */ (p.player).x, /** @type {NonNullable<typeof p.player>} */ (p.player).z)
    if (
      v !== null &&
      (i?.parent || ((i = a.getObjectByName('fighter-body')), (d = i && t(i))), !!i?.visible)
    ) {
      ;(/** @type {ReturnType<typeof Qe>} */ (d)(s, v),
        w.primary === 'hammer' || w.alternate === 'hammer' ? l(s, v) : (s[4].setScalar(0), s[5].setScalar(0)),
        (vector4.z = v))
      for (let position of s) position.w <= 0 || (xe(position.x, position.z) !== v ? (position.w = 0) : (vector4.y = 1))
    }
  }
  return {
    finish,
    update: c,
    dispose() {
      i = d = null
    },
  }
}
var mt = n(`
  fn skyAngles(ray: vec3f, overview: f32) -> vec2f {
    let pitch = asin(clamp(ray.y,-1.,1.));
    let yaw = atan2(ray.x,-ray.z);
    return vec2f(yaw + .793*sin(yaw)*overview, pitch + (.316 + pitch*.62)*overview);
  }
`),
  ut = n(`
  fn panorama(ridges: texture_2d<f32>, s: sampler, view: vec2f, state: vec4f) -> vec3f {
    let angle = view.y;
    let longitude = view.x * .159154943 + .5;
    let drift = (1.-smoothstep(.005,.102,angle))*sin(state.x*.042)*.004;
    let coord = vec2f(longitude + drift, (470. + angle * 977.84797) / 1400.);
    // Wrap only the longitudinal gradient. Otherwise crossing the seam
    // selects the smallest mip and leaves a vertical stripe in the sky.
    let dx = dpdx(coord);
    let dy = dpdy(coord);
    let gradX = vec2f(dx.x-floor(dx.x+.5),dx.y);
    let gradY = vec2f(dy.x-floor(dy.x+.5),dy.y);
    var sky = textureSampleGrad(ridges,s,coord,gradX,gradY).rgb;
    let luma = dot(sky,vec3f(.213,.715,.072));
    sky = mix(vec3f(luma),sky,1.14);
    sky *= vec3f(1.03,.97,1.046) * (.909 + .22 * smoothstep(.11,.5,luma));
    sky.g += .088 * max(0.,sky.b - sky.r);
    sky = mix(max(sky,vec3f(.002)),vec3f(.003,.021,.039),smoothstep(.76,1.21,angle));
    let base = mix(vec3f(.82,.402,.29),vec3f(.008,.05,.093),smoothstep(-.2,.4,angle));
    return mix(base,sky,state.w);
  }
`),
  as = n(
    `
  fn sunset(ridges: texture_2d<f32>, s: sampler, direction: vec3f, state: vec4f) -> vec4f {
    let view = skyAngles(normalize(direction),state.y);
    let delta = view - vec2f(-.933557,.289159);
    let d = length(delta * vec2f(.96,1.)) / (1. + .64 * state.y);
    var sky = panorama(ridges,s,view,state);
    let disc = 1. - smoothstep(.017,.019,d);
    let glare = exp(-abs(delta.y)*260.) * exp(-d*7.);
    sky += vec3f(1.,.893,.67) * (.87*exp(-d*56.) + .19*glare);
    sky = mix(sky,vec3f(2.6,2.13,1.72),disc);
    return vec4f(sky * mix(vec3f(1.),vec3f(.014,.032,.108),state.z),1.);
  }
`,
    [mt, ut],
  ),
  rs = n(
    `
  fn cloudSea(ridges: texture_2d<f32>, s: sampler, ocean: texture_2d<f32>, repeatSea: sampler,
              direction: vec3f, wind: vec3f, state: vec4f, vapor: f32) -> vec4f {
    let ray = normalize(direction);
    let span = length(direction);
    let sky = panorama(ridges,s,skyAngles(ray,state.y),state);
    var clouds = textureSample(ocean,repeatSea,wind.xy).rgb;
    let toward = pow(max(dot(ray.xz,vec2f(-.80,-.59)),0.),3.);
    let veil = mix(vec3f(.35,.24,.265),vec3f(1.,.49,.19),toward);
    let light = vec3f(1.,.917,.99) + vec3f(.58,.187,-.037)*toward;
    clouds = mix(clouds*light,veil,min(.45,.09 + .00177*span));
    var opacity = 1.;
    if (vapor > .5) {
      opacity = mix(.08,.48,smoothstep(.08,.91,clouds.r + .39*wind.z));
      opacity *= 1. - smoothstep(105.,218.,span);
    }
    let cover = 1. - smoothstep(92.,216.,span);
    let color = mix(sky,clouds,cover*state.w);
    return vec4f(color * mix(vec3f(1.),vec3f(.014,.032,.108),state.z),opacity);
  }
`,
    [mt, ut],
  )
/**
 * @param {App.ForgeMesh} a
 * @param {GPU.Node<'vec4'>} vertexNode
 * @param {GPU.Node<'vec4'>} fragmentNode
 */
function ft(a, vertexNode, fragmentNode) {
  let material = new pe().copy(a.material)
  ;((material.name = a.name),
    (material.fog = !1),
    (material.vertexNode = vertexNode),
    (material.fragmentNode = fragmentNode),
    a.material.dispose(),
    (a.material = material))
}
/** @param {{value: GPU.Texture}} a */
function pt(a) {
  return (
    a.value?.image ||
      (a.value?.dispose(),
      (a.value = new DataTexture(Uint8Array.of(0, 0, 0, 255), 1, 1)),
      (a.value.minFilter = a.value.magFilter = Ie),
      (a.value.needsUpdate = !0)),
    Q(a.value)
  )
}
/**
 * @param {GPU.Group} a
 * @param {App.ForgeImpulse} t
 */
function vt(a, t) {
  let objectByName = /** @type {App.SkyMesh} */ (a.getObjectByName('Sunset')),
    uniforms = objectByName.material.uniforms,
    o = pt(uniforms.ridges),
    r = pt(uniforms.ocean),
    position = x,
    i = N.mul(m(position, 0))
  ft(objectByName, M.mul(m(i.xyz, 1)).xyww, as(o, fe(o), f(position), t))
  /**
   * @param {'Cloud sea'|'Drifting mist'} c
   * @param {boolean} p
   */
  function d(c, p) {
    let position2 = K.xz.add(k(position.x, position.y.negate())),
      g = k(0.33, 0.061).mul(t.x),
      v = position2.sub(g).mul(k(1, -1)).div(186)
    p && (v = v.add(k(t.x.mul(52e-5).add(0.286), 0.516)))
    let q = /** @type {GPU.TextureNode & App.LionHeight} */ (Q(uniforms.ocean.value, v)).level(3).r.sub(0.35),
      V = h(position2.x, q.mul(4.8).add(p ? -14 : -21), position2.y),
      S = M.mul(N.mul(m(V, 1)))
    ft(/** @type {App.ForgeMesh} */ (a.getObjectByName(c)), S, rs(o, fe(o), r, fe(r), f(V.sub(K)), f(h(v, q)), t, Number(p)))
  }
  return (
    d('Cloud sea', !1),
    d('Drifting mist', !0),
    () => t.value.set(uniforms.seconds.value, uniforms.overview.value, uniforms.night.value, uniforms.loaded.value)
  )
}
function os() {
  return k(ge.x, Ge.y.sub(ge.y))
    .dot(k(0.06711, 0.005837))
    .fract()
    .mul(52.982)
    .fract()
    .lessThan(I(3.4, 6.4, De.length()))
}
/**
 * @param {App.SurfaceMesh} a
 * @param {GPU.DirectionalLight} t
 * @param {GPU.Node<'float'>} e
 */
function ls(a, t, e) {
  let s = /** @type {ReturnType<typeof Z> & App.MatrixRows} */ (Z('instanceMatrix', 'mat4')),
    xyz = s.element(3).xyz,
    r = x,
    l = xyz.xz.dot(k(0.9, 0.4)).sub(e.mul(2)).sin(),
    i = e
      .mul(3.7)
      .add(xyz.dot(h(4.2, 6.1, 1.7)))
      .add(r.x.mul(1.42))
      .sin(),
    d = l.mul(0.024).add(i.mul(r.xz.dot(r.xz).mul(0.061).add(0.017))),
    c = new $e().copy(a.material)
  c.positionNode = J.add(s.element(1).xyz.mul(d))
  let p = _.negate().dot(_e(t)).max(0)
  return (
    (c.emissiveNode = de.rgb.mul(h(0.26, 0.23, 0.11)).mul(p.pow(4).mul(3).add(0.65))),
    /** @type {GPU.Material} */ (a.customDepthMaterial).dispose(),
    (a.customDepthMaterial = void 0),
    c
  )
}
/**
 * @template T
 * @param {GPU.Object3D} a
 * @param {() => T} t
 * @returns {T}
 */
function ht(a, t) {
  let /** @type {GPU.Object3D[]} */ e = []
  a.traverseVisible((s) => {
    !/** @type {App.LionBranch} */ (s).isMesh || !s.frustumCulled || (e.push(s), (s.frustumCulled = !1))
  })
  try {
    return t()
  } finally {
    for (let s of e) s.frustumCulled = !0
  }
}
/** @param {GPU.Group} a */
function xt(a) {
  let t = z(new Vector4()),
    e = vt(a, t),
    objectByName = a.getObjectByName('Scarlet maple canopy'),
    o = /** @type {GPU.DirectionalLight} */ (a.children.find((d) => /** @type {App.LionBranch} */ (d).isDirectionalLight && d.castShadow)),
    maskNode = os(),
    /** @type {Map<GPU.MeshStandardMaterial, App.LionShade>} */ map = new Map()
  /** @param {GPU.Object3D | undefined} d */
  function i(d) {
    if (!/** @type {App.LionBranch} */ (d).isMesh) return
    let material = /** @type {App.SurfaceMesh} */ (d).material
    if (!map.has(material)) {
      let p = /** @type {App.LionShade & {metalness: number, roughness: number}} */ (d === objectByName ? ls(/** @type {App.SurfaceMesh} */ (d), o, t.x) : new te().copy(material))
      ;(p.metalness > 0.4 && (p.roughness = Math.max(0.45, p.roughness)),
        (p.maskNode = maskNode),
        (p.maskShadowNode = Ee(!0)),
        map.set(material, p),
        material.dispose())
    }
    /** @type {App.ForgeMesh} */ (d).material = /** @type {App.LionShade} */ (map.get(material))
  }
  return (
    /** @type {GPU.Object3D} */ (a.getObjectByName('Sun gates')).traverse(i),
    i(a.getObjectByName('Maples and root stones')),
    i(objectByName),
    e(),
    e
  )
}
/** @param {GPU.MeshStandardNodeMaterial} a */
function is(a) {
  let position = x,
    position2 = j(),
    s = position2.x
      .lessThan(0.0725)
      .and(position2.y.greaterThan(0.673))
      .and(position2.y.lessThan(0.856))
      .and(position.x.greaterThan(89.7))
      .and(position.x.lessThan(96.7))
      .and(position.z.lessThan(96)),
    o = f(s.select(1, 0)),
    rgb = ne.rgb,
    l = rgb.dot(h(0.54, 0.36, 0.1)),
    i = l.max(0).pow(0.86),
    d = o.max(I(0.46, 0.83, l).mul(I(0.04, 0.19, rgb.r.sub(rgb.b)).oneMinus())),
    c = h(0.006, 0.006, 0.009).add(h(0.115, 0.118, 0.146).mul(i)),
    p = h(0.14, 0.022, 0.032).mul(rgb.r.add(0.22)),
    w = I(0.37, 0.6, rgb.r.sub(rgb.g).div(rgb.r.add(0.06))).mul(I(0.49, 0.81, rgb.b.add(0.01).div(rgb.g.add(0.025))))
  return ((a.colorNode = m(Y(Y(c, p, w), rgb.mul(o.mul(1.55).add(1)), d), /** @type {typeof ne & {a: GPU.Node<'float'>}} */ (ne).a)), i)
}
/** @param {GPU.Object3D} a */
function gt(a) {
  a.traverse((t) => {
    if (!/** @type {App.LionBranch} */ (t).isSkinnedMesh) return
    let material = /** @type {App.SurfaceMesh} */ (t).material
    if (
      ((material.name === 'Gold' || material.name === 'Silk') && (material.roughness = Math.max(material.roughness, 0.43)),
      !['Coat', 'Sable', 'Lids'].includes(material.name))
    )
      return
    let material2 = new te()
    MeshStandardMaterial.prototype.copy.call(material2, material)
    let o = H.dot(_).saturate().oneMinus().pow(3)
    if (material.name === 'Coat') {
      let r = is(material2),
        l = I(-0.56, 0.84, H.y.sub(H.x.mul(0.63))),
        i = Y(h(0.047, 0.066, 0.121), h(0.28, 0.149, 0.058), l),
        d = h(0.009, 0.014, 0.025).mul(Be.y.negate().saturate()).mul(r.oneMinus().max(0))
      material2.emissiveNode = ye.add(i.mul(o).mul(r.add(0.55))).add(d)
    } else {
      let r = I(-0.6, 0.83, H.y.sub(H.x.mul(0.64))),
        l = Y(h(0.029, 0.045, 0.086), h(0.238, 0.112, 0.043), r)
      material2.emissiveNode = ye.add(l.mul(o)).add(h(0.004, 0.003, 0.004))
    }
    ;((/** @type {App.ForgeMesh} */ (t).material = material2), material.dispose())
  })
}
/** @param {App.ForgeMesh} a */
function wt(a) {
  let material = a.material,
    material2 = new He({
      color: /** @type {GPU.MeshBasicMaterial} */ (material).color,
      side: material.side,
    })
  ;((material2.positionNode = J.sub(h(J.y.mul(0.61), 0, 0))), (a.material = material2), material.dispose())
}
/** @param {{value: number}} a */
function u(a) {
  return We('value', 'float', a)
}
/**
 * @param {GPU.ShaderMaterial} a
 * @param {GPU.Node<'vec4'>} fragmentNode
 * @param {GPU.Node<'vec4'> | null} [vertexNode]
 */
function y(a, fragmentNode, vertexNode = null) {
  let {
    uniforms,
    blending,
    side,
    fog,
    transparent,
    depthTest,
    depthWrite,
    forceSinglePass,
    toneMapped,
  } = a
  return Object.assign(new pe(), {
    uniforms,
    blending,
    side,
    fog,
    transparent,
    depthTest,
    depthWrite,
    forceSinglePass,
    toneMapped,
    fragmentNode,
    vertexNode,
  })
}
var b = ce(`
  fn ember(p: vec2f) -> f32 {
    var n = fract(p.xyx * vec3f(.1031, .103, .0973));
    n += dot(n, n.yzx + 33.33);
    return fract((n.x + n.y) * n.z);
  }
  fn wind(p: vec2f) -> f32 {
    let i = floor(p);
    var f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(ember(i), ember(i + vec2f(1., 0.)), f.x),
               mix(ember(i + vec2f(0., 1.)), ember(i + 1.), f.x), f.y);
  }
  fn wisp(d: f32, width: f32) -> f32 {
    let aa = clamp(fwidth(d), .003, .14);
    return (1. - smoothstep(width * .42, width + aa, abs(d))) * min(1., 1.65 * width / aa);
  }
`)
var ns = n(`
  fn solarPlume(u: f32, side: f32, tier: f32, phase: f32, fan: f32, seconds: f32,
    spin: f32, span: f32, outflow: f32, scatter: f32, gesture: f32,
    shoulder: vec3f, crest: vec3f, forward: vec3f) -> vec3f {
    let lateral = vec3f(forward.z, 0., -forward.x)*side;
    let bow = sin(u*3.14159);
    let stream = phase + u*6.5 - seconds*5.3;
    let start = mix(shoulder, crest, tier*.77) + lateral*(.58 - tier*.24);
    if (gesture == 1.) {
      let theta = side*(.63 + u*4.2 + tier*1.45) + seconds*1.88;
      let reach = .35 + span*(.32*bow + u*(.32 + .56*fan));
      var orbit = shoulder + vec3f(cos(theta)*reach, .13 + span*u*(.33 + .74*tier), sin(theta)*reach);
      orbit.y += sin(theta*2. + tier)*.32 + outflow*1.8*u;
      return mix(start, orbit, smoothstep(0., .54, u));
    }
    if (gesture == 2.) {
      let curlAngle = u*4.4 + phase + seconds*1.9;
      var p = start + lateral*(.41 + span*u*fan*.74 + .54*bow*cos(curlAngle));
      p.y += span*(u*(.67 + .8*tier) + bow*sin(curlAngle)*.16);
      return p - forward*(.85 + fan)*u;
    }
    if (gesture == 3.) {
      var p = start + lateral*(.21 + u*span*(.69 + tier*.28) + .31*bow*sin(stream));
      p.y += span*(bow*(.27 + .41*fan) - u*(1. - tier)*.55);
      return p - forward*u*span*(.91 + fan);
    }
    let a = (.12 + tier*.97 + u*.63 + spin)*3.14159;
    let spread = .26 + u*span*(1.2 + .24*fan + .19*sin(stream*.68));
    let lift = sin(a)*(.53 + fan*.25) + tier*.94 - .34;
    let curl = sin(a*.91 + phase*.27)*bow;
    var p = start + lateral*(spread*(1. - .39*tier) + bow*curl*.4);
    p.y += span*(u*lift + bow*(.45 + tier*.33)) + .09*bow*sin(stream*1.41) + scatter*u*u*.87;
    return p + forward*span*(.21*bow*cos(stream) - u*(.56 + .51*fan) + outflow*u*u*1.42);
  }`),
  cs = n(
    `
  fn silkFire(p: vec3f, hue: vec3f, seconds: f32, power: f32, fade: f32) -> vec4f {
    let s = p.x;
    let x = p.y;
    let along = s*4. - seconds*4.2 + p.z;
    let twist = wind(vec2f(along, x*.89 + p.z));
    let jet = wind(vec2f(along*1.52 + twist, x*3. + twist*2.));
    let silk = wind(vec2f(along*3. + jet, x*11. + twist*5.));
    let bend = x + .63*(twist - .5) + .24*(jet - .5);
    let plume = smoothstep(.14, .87, .29*twist + .44*jet + .27*silk + .27*(1. - s) - abs(bend)*.58);
    let tongue = wisp(bend + .19*(silk - .5), .021 + .08*jet);
    let gilt = wisp(bend - .61*(jet - .52) - .25, .031)*(.33 + silk);
    let fold = exp(-abs(bend)*4.1);
    let stroke = tongue + .59*gilt + .25*fold;
    let hot = mix(vec3f(1., .59, .19), vec3f(.85, .8, 1.), hue.b);
    let fire = hue*(plume*1.36 + 3.2*stroke + .94*fold) + hot*(tongue*2.6 + gilt*1.4);
    let body = mix(vec3f(.012, .003, .029), fire, clamp(stroke + plume*.91, 0., 1.));
    let envelope = smoothstep(0., .16, s)*(1. - smoothstep(.72, 1., s))*(1. - smoothstep(.77, 1., abs(x)));
    return vec4f(body, clamp(.91*plume + stroke + fold*.41, 0., 1.)*envelope*power*fade);
  }`,
    [b],
  )
/** @param {App.LionMaterial} material */
function yt(material) {
  let uniforms = material.uniforms,
    e = C.toFloat(),
    s = u(uniforms.spin),
    o = u(uniforms.seconds),
    r = u(uniforms.span),
    l = u(uniforms.outflow),
    i = e.mod(2).mul(2).sub(1),
    d = e.mul(0.5).floor().div(8),
    c = e.mul(17.213).add(s.mul(3.1)),
    p = c.mul(0.186).fract(),
    /** @type {App.SkipFirst<Parameters<typeof ns>>} */ w = [
      i,
      d,
      c,
      p,
      o,
      s,
      r,
      l,
      u(uniforms.scatter),
      u(uniforms.gesture),
      z(uniforms.shoulder.value),
      z(uniforms.crest.value),
      z(uniforms.forward.value),
    ],
    g = /** @param {GPU.Node<'float'>} se */ (se) => N.mul(m(ns(se, ...w), 1)),
    v = j().x,
    q = x.y,
    V = l.mul(0.41).mul(v.oneMinus()).add(v),
    S = g(V),
    A = g(V.add(0.01)),
    D = A.xy.mul(S.z).sub(S.xy.mul(A.z)),
    O = D.yx.mul(k(1, -1)).div(D.length().max(1e-5)),
    $ = r.mul(p.mul(0.129).add(0.058)).mul(v.mul(Math.PI).sin().max(0).pow(0.62)),
    B = S.add(m(O.mul(q).mul($), 0, 0)),
    L = S.z.negate(),
    T = I(0.58, 2.63, L).mul(I(2.84, 5.65, L).mul(0.44).add(0.56))
  return y(material, cs(f(h(v, q, c)), z(uniforms.hue.value), o, u(uniforms.force), f(T)), M.mul(B))
}
var ds = n(
  `
  fn eclipseCrown(p: vec2f, hue: vec3f, seconds: f32, power: f32) -> vec4f {
    let r = length(p);
    if (r > 1.) { discard; }
    let a = atan2(p.y, p.x + .0001);
    let radial = p/max(r, .00001);
    let eddy = wind(radial*6. + seconds*.72);
    let rays = wind(radial*29. + eddy*1.7 - r*3. + seconds*1.1);
    let strand = wind(radial*66. + eddy*3. + rays*1.8 - r*5. + seconds*.85);
    let d = r - (.183 + .006*eddy);
    let outside = smoothstep(-.008, .002, d);
    let flare = exp(-abs(d)*7.)*(.34 + 2.1*rays*rays + 1.7*pow(strand, 4.));
    let band = wisp(d, .009);
    let bend = p.y + .026*sin(a + .96*seconds)*p.x;
    let streak = exp(-abs(bend)*94.)*pow(max(0., 1. - abs(p.x)), 1.7);
    let shade = hue*(flare*2.6 + band*9. + streak*4.) + vec3f(1., .76, .43)*(band*4.7 + flare*.21 + streak*2.3);
    let opacity = clamp(.075 + flare + .72*streak + band, 0., 1.)*(1. - smoothstep(.52, 1., r));
    return vec4f(mix(vec3f(.003, .001, .008), shade, outside), power*mix(1., opacity, outside));
  }`,
  [b],
)
/** @param {App.LionMaterial} material */
function bt(material) {
  let uniforms = material.uniforms
  return y(material, ds(f(x.xy), z(uniforms.hue.value), u(uniforms.seconds), u(uniforms.force)))
}
var fs = n(`
  fn ejectaSeed(k: f32) -> vec4f {
    var v = fract((k + .7)*vec4f(.1031, .103, .0973, .1099));
    v += dot(v, v.wzxy + 33.33);
    return fract((v.xxyz + v.yzzw)*v.zywx);
  }`),
  ps = n(
    `
  fn launchEjecta(id: f32, point: vec2f, blast: vec4f, plume: f32, fan: vec4f, view: mat4x4f) -> mat4x4f {
    let seed = ejectaSeed(id + fan.z);
    let size = blast.w;
    let t = fan.x - seed.x*.064;
    let kind = select(select(2., 1., id < 52.), 0., id < 28.);
    let life = select(select(.35 + seed.y*.83, .6 + seed.x*.64, kind < 1.5), .26 + seed.x*.26, kind < .5);
    let age = clamp(t/life, 0., 1.);
    if (t < 0. || age >= 1. || (size < .65 && id % 2. > .5)) {
      return mat4x4f(vec4f(0., 0., 1., 1.), vec4f(0.), vec4f(0.), vec4f(0.));
    }
    let angle = fan.y + (seed.z - .5)*fan.w;
    let dir = vec2f(sin(angle), cos(angle));
    let impulse = 1. - pow(1. - age, 3.);
    let lift = seed.w;
    let speed = seed.y*.7 + .3;
    var at = blast.xyz;
    var across = vec2f(1., 0.);
    var extent: vec2f;
    var velocity = vec3f(0.);
    if (kind < .5) {
      let h = mix(.95 + lift*3.4, 2. + 4.7*lift, plume);
      let d = mix(3.2 + 3.15*speed, .3 + 1.6*speed, plume);
      velocity = vec3f(dir.x*d, h, dir.y*d)*size;
      let swell = impulse*(1. - age*age);
      at += velocity*(impulse - .5*swell);
      extent = vec2f(size*(.14 + .31*seed.x)*(1. - age*.67), swell*.5);
    } else if (kind < 1.5) {
      let d = mix(.62 + 3.94*speed, .32 + 1.88*speed, plume);
      let drift = dir*size*(.32 + d*impulse);
      at += vec3f(drift.x, size*((.19 + .8*seed.w)*age + (.24 + plume*1.47)*impulse), drift.y);
      let r = (.44 + seed.w*.74)*(.25 + impulse)*size;
      extent = vec2f(r, r*(.54 + .42*lift + plume*.52));
    } else {
      let d = (3. + seed.x*12.)*(1. - .54*plume);
      let h = 1.65 + seed.w*8. + plume*3.;
      let drag = exp(-t*1.95);
      velocity = vec3f(dir.x*d*drag, h - t*21., dir.y*d*drag)*size;
      let drift = dir*d*size*(1. - drag)/1.95;
      at += vec3f(drift.x, size*t*(h - t*10.5), drift.y);
      extent = vec2f(max(.012, size*(.014 + seed.z*.023)), (.016 + .024*seed.y)*(1. - age*.7));
    }
    let pos = view*vec4f(at, 1.);
    if (kind < .5 || kind > 1.5) {
      let vel = (view*vec4f(velocity, 0.)).xyz;
      let axis = vel.xy - pos.xy*vel.z/min(-.01, pos.z);
      let projected = length(axis);
      across = vec2f(axis.y, -axis.x)/max(projected, .001);
      extent.y *= projected;
      extent.x = max(extent.x, -pos.z*.00084);
    }
    let delta = point*extent;
    let xy = pos.xy + across*delta.x + vec2f(-across.y, across.x)*delta.y;
    var vis = smoothstep(.75, 3.75, -pos.z);
    if (kind < .5) { vis *= .64 + .36*seed.w; }
    if (kind > 1.5) { vis *= smoothstep(-.04, .14, at.y); }
    return mat4x4f(vec4f(xy, pos.zw), vec4f(kind, age, seed.y*139.4, vis), vec4f(0.), vec4f(0.));
  }`,
    [fs],
  ),
  ms = n(
    `
  fn scatterEjecta(p: vec2f, heat: vec3f, particle: vec4f) -> vec4f {
    let age = particle.y;
    let seed = particle.z;
    let f = 1. - age;
    let fade = particle.w*smoothstep(0., .23, f);
    let core = mix(vec3f(1., .68, .36), vec3f(.88, .77, 1.), heat.b);
    var color: vec3f;
    var alpha: f32;
    if (particle.x < .5) {
      let n = wind(vec2f(p.y*3. - age*6. + seed, p.x*1.4));
      let ripple = wind(vec2f(p.y*7. - age*9., p.x*5. + n*3. + seed));
      let edge = abs(p.x + .42*(n - .5) + .15*(ripple - .5));
      let width = (1. - p.y)*.33;
      let vein = wisp(edge, .023 + width*.26);
      let live = 1. - smoothstep(0., .15 + width, edge);
      let tongue = live*smoothstep(.07, .66, .34 + .6*ripple + .22*n - edge);
      let fire = vein + 1.65*tongue;
      let ends = 1. - smoothstep(.68, 1., abs(p.y));
      color = heat*(1.9*fire + 2.*f) + core*vein*3.6*f;
      alpha = (.47*fire + .27*exp(-edge*3.))*ends*(1. - age*age);
    } else if (particle.x < 1.5) {
      let r = length(p);
      if (r > 1.) { discard; }
      let q = p*1.88 + vec2f(seed, age* -1.7);
      let w = wind(q);
      let eddy = wind(q*2.1 + w*1.72);
      let grit = wind(q*5.1 + eddy*2.6);
      let dust = .46*w + .36*eddy + .18*grit;
      let density = dust + .26 - .71*r - .32*age;
      let edge = smoothstep(.015, .24, density)*(1. - smoothstep(.53, 1., r));
      let burn = pow(max(0., f - .23*p.y), 3.)*smoothstep(.15, .61, dust);
      let boundary = wisp(density - .13, .061);
      let ash = mix(vec3f(.018, .009, .036), vec3f(.19, .125, .131), dust);
      color = ash + heat*(burn*3.4 + .67*boundary*f*f) + core*pow(burn, 3.);
      alpha = .62*edge*f;
    } else {
      let d = dot(p, p);
      alpha = (1. - smoothstep(.04, 1., d))*f;
      color = heat*(6. + 3.*f) + core*3.*(1. - d);
    }
    return vec4f(max(vec3f(0.), color), clamp(alpha*fade, 0., 1.));
  }`,
    [b],
  )
/**
 * @param {App.LionMaterial} a
 * @param {App.LionAttributes} geometry
 */
function zt(a, geometry) {
  let { blast, tint, fan } = geometry.attributes,
    r = ie(blast.meshPerAttribute),
    l = C.div(r),
    i = /** @param {GPU.InstancedBufferAttribute} w */ (w) => /** @type {GPU.BufferNode<string, GPU.TypedArray> & App.ShaderRowBuffer} */ (ae(w.array, 'vec4', w.count)).element(l),
    d = i(tint),
    c = x.xy,
    p = /** @type {GPU.VarNode<'mat4',GPU.Node<'mat4'>> & App.MatrixRows} */ (ps(C.mod(r).toFloat(), c, i(blast), d.a, i(fan), N).toVar())
  return y(a, ms(f(c), f(d.rgb), f(p.element(1))), M.mul(p.element(0)))
}
var us = n(`
  fn crackle(p: vec2f) -> vec2f {
    var q = fract(p.xyx*vec3f(.1139, .1271, .1923));
    q += dot(q, q.yzx + 17.39);
    return fract((q.xx + q.yz)*q.zy) - .5;
  }`),
  vs = n(
    `
  fn arcPoint(t: f32, a: vec4f, b: vec4f, helix: vec4f, seconds: f32, u: vec3f, v: vec3f) -> vec3f {
    let angle = t*helix.z + helix.w + seconds*4.65;
    var coil = vec2f(cos(angle), sin(angle))*helix.y;
    if (b.w > 0.) {
      let flicker = seconds*19. + helix.w;
      let n = vec2f(t*67.31 + helix.w, floor(flicker));
      let jitter = mix(crackle(n), crackle(n + vec2f(0., 1.)), smoothstep(.09, .92, fract(flicker)));
      coil += jitter*b.w;
    }
    let bulge = 4.*t*(1. - t);
    return mix(a.xyz, b.xyz, t) + bulge*(u*coil.x + v*coil.y + vec3f(0., helix.x, 0.));
  }`,
    [us],
  ),
  hs = n(
    `
  fn eclipseWake(p: vec4f, light: vec4f, seconds: f32) -> vec4f {
    let x = p.x;
    let flow = p.z*1.2 - seconds*8.1;
    let eddy = wind(vec2f(flow*.71 + p.w, x*1.6 + seconds*.7));
    let whorl = wind(vec2f(flow + eddy*2.8, x*4.1 + p.w + seconds*.92));
    let lace = wind(vec2f(flow*2.7 - eddy*3., x*8. + p.w + whorl*3.));
    let smoke = eddy*.36 + whorl*.47 + lace*.17;
    let spiral = abs(x + (whorl - .5)*.56 + (lace - .5)*.22);
    let body = smoothstep(.07, .52, smoke - spiral*.34);
    let heat = smoothstep(.41, .77, smoke)*smoothstep(.2, .64, spiral);
    let soot = mix(vec3f(.006, .004, .017), vec3f(.057, .022, .082), smoke*smoke);
    let edge = 1. - smoothstep(.55, 1., abs(x));
    let taper = smoothstep(0., .08, p.y)*smoothstep(0., .06, 1. - p.y);
    return vec4f(soot + light.rgb*heat*.52, body*light.a*edge*taper);
  }`,
    [b],
  ),
  xs = n(
    `
  fn solarFilament(p: vec4f, light: vec4f, seconds: f32) -> vec4f {
    let x = p.x;
    let flow = p.z*1.2 - seconds*8.1;
    let eddy = wind(vec2f(flow*.71 + p.w, x*1.6 + seconds*.7));
    let fleck = wind(vec2f(flow*2.83 + p.w, eddy*2. + x*.66));
    let arc = x + .11*(eddy - .5);
    let line = wisp(arc, .079 + .04*fleck);
    let heat = exp(-abs(arc)*7.1);
    let fork = wisp(x + .67*(fleck - .5), .033)*eddy*eddy;
    let pulse = pow(.5 + .5*cos(flow*.85 + p.w), 6.);
    let halo = exp(-2.5*abs(x))*(.17 + .25*eddy);
    let f = line*.83 + heat*.53 + fork + halo;
    let c = mix(light.rgb, vec3f(1.29, 1.18, .93), line*.67 + heat*.24);
    let intensity = (.57 + .41*fleck + .63*pulse)*f*light.a;
    let edge = 1. - smoothstep(.55, 1., abs(x));
    let taper = smoothstep(0., .08, p.y)*smoothstep(0., .06, 1. - p.y);
    return vec4f(c, clamp(intensity*(.46 + .54*taper)*edge, 0., 1.));
  }`,
    [b],
  )
/** @param {App.LionMaterial} material */
function be(material) {
  let t = U('rootPoint', 'vec4'),
    e = U('tipPoint', 'vec4'),
    s = U('helix', 'vec4'),
    o = U('energy', 'vec4'),
    r = u(material.uniforms.seconds),
    l = e.xyz.sub(t.xyz),
    i = l.length(),
    d = l.div(i.max(0.001)),
    c = d.y
      .abs()
      .greaterThan(0.93)
      .select(h(0, 0, 1), h(0, 1, 0)),
    p = d.cross(c).normalize(),
    w = p.cross(d),
    g = /** @param {GPU.Node<'float'>} ve */ (ve) => F.mul(m(vs(ve, t, e, s, r, p, w), 1)),
    v = j().x,
    q = x.y,
    SEGMENT_STEP = material.defines.SEGMENT_STEP,
    S = g(v),
    A = g(v.sub(SEGMENT_STEP).max(0)),
    D = g(v.add(SEGMENT_STEP).min(1)),
    O = A.xy.mul(D.z).sub(D.xy.mul(A.z)),
    $ = O.yx.mul(k(1, -1)).div(O.length().max(1e-6)),
    B = v.mul(4).mul(v.oneMinus()).max(0).sqrt().mul(0.78).add(0.22),
    L = t.w.mul(B).max(S.z.mul(-0.0042)),
    T = S.add(m($.mul(q).mul(L), 0, 0)),
    se = f(m(o.rgb, o.a.mul(I(0.75, 3.6, S.z.negate())).mul(B))),
    R = f(m(q, v, v.mul(i), s.w)),
    E = material.defines.WAKE ? hs : xs
  return y(material, E(R, se, r), M.mul(T))
}
var gs = n(
  `
  fn eclipseSurface(p: vec3f, facing: f32, seconds: f32, sunAge: f32) -> vec4f {
    let n = normalize(p);
    let flow = vec2f(n.x + n.z*.81, n.y + n.x*.16);
    let eddy = wind(flow*3. + vec2f(seconds*.82, 0.));
    let soot = wind(flow*vec2f(8., 19.) + vec2f(seconds*1.9, eddy*3.7));
    let rim = pow(1. - clamp(facing, 0., 1.), 3.3);
    let lava = pow(soot, 4.)*smoothstep(.33, .87, eddy);
    var c = vec3f(.003, .002, .013) + vec3f(.034, .007, .065)*soot*eddy;
    c += vec3f(.83, .13, .03)*lava*(.22 + rim);
    c += vec3f(1.53, .66, .13)*rim*(.37 + .92*eddy);
    if (sunAge >= 0.) {
      let heat = smoothstep(.06, .96, facing*.71 + eddy*.27 + soot*.24);
      c = mix(vec3f(1., .17, .015), vec3f(1., .97, .77), heat);
      c += vec3f(.31, .37, .17)*(lava + rim);
    }
    return vec4f(c, 1.);
  }`,
  [b],
)
/** @param {App.LionMaterial} material */
function kt(material) {
  let { seconds, sunAge } = material.uniforms,
    s = F.mul(m(J, 1)),
    o = F.mul(m(Oe, 0)).xyz.normalize(),
    r = f(s.xyz.normalize().negate().dot(o))
  return y(material, gs(f(x), r, u(seconds), u(sunAge)), M.mul(s))
}
var ws = n(
  `
  fn obsidianSeams(p: vec3f, cut: f32) -> vec3f {
    let q = vec2f(p.x + p.z*.54, p.y - p.z*.65) + cut;
    let rock = wind(q*3.7);
    let detail = wind(q*14.6 + 1.7*rock);
    let chips = wind(q*52. + detail*1.47);
    let grain = .58*rock + .28*detail + .14*chips;
    let split = abs(fract(q.x*.93 + q.y*.41 + grain*.61) - .5);
    let branch = abs(fract(q.y*1.21 - q.x*1.46 + detail*.23 + rock*.29) - .5);
    let seam = min(split, branch + .34*max(0., .52 - grain));
    return vec3f(grain, wisp(seam,.014), pow(max(0., 1. - seam*3.42), 3.));
  }`,
  [b],
)
/** @param {GPU.Material} a */
function Mt(a) {
  let t = new te()
  MeshStandardMaterial.prototype.copy.call(t, a)
  let position = ws(f(x), f(C.toFloat().mul(3.482))).toVar(),
    s = position.x,
    o = position.y,
    r = position.z,
    l = H.dot(_).saturate().oneMinus().pow(3),
    i = h(0.58, 0.039, 1.44)
      .mul(r.mul(0.81).add(o.mul(2.4)))
      .add(h(1.6, 0.55, 0.26).mul(o))
  return (
    (t.colorNode = h(0.052, 0.024, 0.11).mul(s.mul(1.4).add(0.39))),
    (t.emissiveNode = i
      .mul(s.smoothstep(0.05, 0.77))
      .add(h(0.52, 0.084, 1.23).mul(l).mul(s.mul(0.81).add(0.26)))),
    t
  )
}
var ys = n(`
  fn marbleCrack(p: vec3f) -> vec2f {
    let axis = p.z + p.y*.43;
    let crack = p.x - .14*axis - .071*abs(fract(axis*4.1) - .5)
      - .18*abs(fract(axis*1.6 + .07) - .5) - .025*abs(fract(axis*13.) - .5);
    let fork = abs(crack + (axis + .08)*.67 + .057*abs(fract(7.*axis) - .5));
    let d = min(abs(crack), max(fork, -axis - .08));
    let edge = max(.0025, fwidth(d));
    let seam = 1. - smoothstep(.002, .007 + edge, d);
    let molten = smoothstep(.04, .33, -p.y);
    return vec2f(.14 + .86*smoothstep(.006, .024 + edge, d),
                 1.82*seam + .47*exp(-d*48.) + molten*.38);
  }`),
  ze = class extends te {
    setupDiffuseColor() {
      de.assign(m(/** @type {GPU.Node<'vec3'>} */ (this.colorNode), 1))
    }
  }
/** @param {GPU.Material} a */
function me(a) {
  let t = new ze()
  MeshStandardMaterial.prototype.copy.call(t, a)
  let position = ys(f(x)).toVar()
  return ((t.colorNode = ne.rgb.mul(Re().rgb).mul(position.x)), (t.emissiveNode = ee.rgb.mul(position.y)), t)
}
/** @type {Map<string,App.LionMaterialFactory>} */
var map2 = new Map(/** @type {[string,App.LionMaterialFactory][]} */ ([
  ['Solar prominences', yt],
  ['Crown eclipse', bt],
  ['Lion \xB7 eclipse wakes', be],
  ['Lion \xB7 solar filaments', be],
  ['Lion \xB7 spheres', kt],
  ['Lion \xB7 satellites', Mt],
  ['Lion \xB7 slabs', me],
  ['Lion \xB7 discs', me],
  ['Fractured paving', me],
  ['Solar ejecta', zt],
]))
/**
 * @param {GPU.Scene} a
 * @param {App.LionModel} t
 */
function qt(a, t) {
  gt(t.root)
  let /** @type {Map<GPU.Material, GPU.NodeMaterial>} */ map = new Map()
  a.traverse((mesh) => {
    if (!/** @type {App.LionBranch} */ (mesh).isMesh) return
    if (/** @type {App.LionBranch} */ (mesh).isSkinnedMesh && /** @type {GPU.Object3D} */ (mesh.parent).name === 'Lion \xB7 returning shadow') return wt(/** @type {App.ForgeMesh} */ (mesh))
    let o = map2.get(mesh.name)
    if (!o) return
    let material = /** @type {App.LionMesh} */ (mesh).material
    ;(map.has(material) || (map.set(material, o(material, /** @type {App.LionMesh} */ (mesh).geometry)), material.dispose()), (/** @type {App.ForgeMesh} */ (mesh).material = /** @type {GPU.NodeMaterial} */ (map.get(material))))
  })
}
var ue = ce(`
fn flame(kind: f32, moveId: f32) -> vec3f {
  if (kind==1.) { return vec3f(.024,.69,1.28); }
  if (kind==2.) { return vec3f(1.55,.73,.023); }
  if (kind==3.) { return vec3f(.21,1.17,.76); }
  if (moveId<7.) { return vec3f(1.41,.135,.012); }
  if (moveId<13.) { return vec3f(1.53,.295,.021); }
  if (moveId<19.) { return vec3f(1.3,.07,.108); }
  if (moveId<25.) { return vec3f(1.48,.181,.016); }
  if (moveId<31.) { return vec3f(.65,.059,1.47); }
  if (moveId<37.) { return vec3f(1.47,.282,.074); }
  if (moveId==41. || moveId==44. || moveId==47.) { return vec3f(.41,.127,1.49); }
  return vec3f(1.38,.048,.275);
}
fn core(kind: f32, moveId: f32) -> vec3f {
  if (kind==1.) { return vec3f(.63,1.25,1.55); }
  if (kind==2.) { return vec3f(1.52,1.26,.66); }
  if (kind==3.) { return vec3f(.74,1.42,1.29); }
  if (moveId>=37. || (moveId>=26. && moveId<=30.)) { return vec3f(1.51,.73,1.28); }
  return vec3f(1.54,.84,.31);
}
`),
  ke = ce(
    `
const mint = vec3f(.052,1.25,.39);
fn inward(edge: f32, travel: f32) -> f32 {
  let wing = abs(fract(travel*.62)-.5);
  return wisp(edge+.51-1.84*wing,.059)*(1.-smoothstep(.155,.2,wing));
}
`,
    [b],
  ),
  St = n(
    `
fn outline(floorPoint: vec2f, local: vec2f, shape: vec4f, phase: vec4f, limit: f32,
  progress: f32, seconds: f32, release: f32, moveId: f32, grain: f32) -> vec4f {
  if (dot(floorPoint,floorPoint)>limit) { discard; }
  let roundEdge = shape.z>0.;
  let r = length(local);
  let a = atan2(local.x,local.y+.000001);
  var edge = max(abs(local.x)-shape.x,max(-local.y,local.y-shape.y));
  if (roundEdge) {
    edge=r-shape.x;
    if (shape.y>0.) { edge=max(edge,shape.y-r); }
    if (shape.z<3.14159) { edge=max(edge,(abs(a)-shape.z)*r); }
  }
  if (edge>.49) { discard; }
  let inside = 1.-smoothstep(-.043,.028,edge);
  let line = wisp(edge,.029);
  let halo = exp(-abs(edge)*8.);
  let q = select(local.y,r,roundEdge);
  let travel = select(local.y,a*shape.x,roundEdge);
  let rock = floorPoint;
  let broad = wind(rock*.79+moveId);
  let vein = wind(rock*4.41+grain*.43);
  let rough = .67*broad+.33*vein;
  let flash = phase.y*exp(-release*5.7);
  let incandescence = smoothstep(.46,.99,progress);
  let onset = .36+.64*smoothstep(0.,.13,progress);
  let rush = wind(vec2f(travel*1.36-11.*seconds,moveId));
  let runner = smoothstep(.57,.98,rush);
  let thread = wisp(edge+.058+(rough-.48)*.29+(grain-.64)*.11,.014);
  let heat = onset*(.21+.49*incandescence+.29*phase.y+.56*flash);
  var branch = 0.;
  var broken = 0.;
  if (inside>.0 && phase.x<2.5) {
    let warp = vec2f(broad+.33*vein,.26*grain+.17*vein);
    let shear = split(rock*1.23+warp*.68);
    let lead = clamp(q/(max(select(shape.y,shape.x,roundEdge),.01)),0.,1.);
    let spread = incandescence*.46+progress*.68+.37*phase.y;
    let fill = smoothstep(-.1,.23,spread-lead*.66-.53*broad);
    let crack = (1.-smoothstep(.006,.043+flash*.043,shear))*fill;
    let hairline = (1.-smoothstep(.007,.034,abs(vein-.55)))*smoothstep(.5,.92,broad);
    branch=inside*(crack*(.27+.73*vein)+hairline*fill*.57);
    broken=inside*(1.-smoothstep(.013,.132,shear))*fill;
  }
  let scorch = inside*(.14+.13*progress+.079*phase.y)*(.41+rough);
  let undercut = wisp(edge+.024,.063)*.49;
  var surface = mix(vec3f(.047,.013,.008),vec3f(.23,.057,.023),rough);
  if (phase.x==1.) { surface=vec3f(.011,.047,.075); }
  let fire = flame(phase.x,moveId);
  let hot = mix(core(phase.x,moveId),vec3f(1.59,1.49,1.31),flash);
  var sigil: vec2f;
  if (roundEdge) {
    sigil = seal(r,a,edge,broad,shape,progress,moveId,seconds);
  } else {
    sigil = current(edge,broad,local,shape,moveId,seconds);
  }
  let pulse = inside*sigil.x*onset*(.4+.38*progress+.34*phase.y);
  let corona = inside*sigil.y*(.41+.59*rough)*(.25+.46*incandescence);
  let lip = exp(-abs(edge)*3.9);
  surface=mix(surface,fire*.067,.51);
  if ((moveId>=26. && moveId<=30.) || moveId>=37.) { surface=vec3f(.023,.005,.042)*(.63+rough); }
  var energy = onset*(line*(.6+.3*rough+.74*runner)+thread*(.32+.61*runner));
  energy+=branch*heat*(.85+flash*.47)+halo*heat*(.16+.35*runner);
  energy+=pulse+corona*.31+lip*(.12+.19*incandescence);
  let amber = inside*(.13+.39*flash)*heat*rough;
  var c = mix(surface,fire,clamp(energy+amber,0.,1.));
  c+=hot*(max(0.,energy-.61)+flash*.38*inside*rough);
  c+=hot*(pulse*.38+lip*runner*.41);
  var opacity = scorch+onset*(.31*halo+undercut)+energy*.64+broken*.21+corona*.21;
  opacity+=inside*(.083+.076*progress);
  if (phase.x==2.) {
    let glint = wisp(edge+.093,.036);
    c+=hot*glint;
    opacity+=glint;
  }
  if (phase.x==3.) {
    let across = abs(local.x)-shape.x;
    let path = select(local.x,travel,roundEdge || across>max(-local.y,local.y-shape.y));
    let arrow = inward(edge,path);
    c=vec3f(.004,.085,.037)+mint*(line+.33*halo+arrow)+core(phase.x,moveId)*.28*runner*line;
    opacity=.57*inside+line*.91+halo*.21+arrow;
  }
  if (phase.x==4.) {
    let dash = 1.-smoothstep(.24,.34,abs(fract(travel*1.47)-.5));
    c=vec3f(.94,.78,.57);
    opacity=(.72*line+.25*halo)*dash;
  }
  if (moveId==8.) {
    let p = vec2f(abs(local.x),local.y)/shape.x;
    var paw = pad(p,vec2f(0.,-.18),vec2f(.41,.26))
      +pad(p,vec2f(.23,-.32),vec2f(.23,.22))
      +pad(p,vec2f(.16,.021),vec2f(.2,.21))
      +pad(p,vec2f(.166,.524),vec2f(.143,.217))
      +pad(p,vec2f(.48,.291),vec2f(.15,.204));
    paw=min(1.,paw)*onset*(1.-flash);
    c=mix(c,vec3f(.024,.011,.014),paw);
    opacity+=paw*.41;
  }
  if (moveId==29.) {
    let mirror = 1.-smoothstep(.32,.46,r);
    c=mix(c,vec3f(.009,.012,.045)+wisp(r-.39,.015),mirror);
    opacity+=mirror*.53;
  }
  if (moveId==15.) {
    let hand = wisp((a-mix(-shape.z,shape.z,progress))*r,.082)*inside;
    c=mix(c,vec3f(.031,.018,.042),hand);
    opacity+=hand*.76;
  }
  return vec4f(c,min(.975,opacity));
}

fn split(p: vec2f) -> f32 {
  let cell = floor(p);
  let v = fract(p);
  var nearest = vec2f(4.);
  for (var y=-1; y<=1; y++) {
    for (var x=-1; x<=1; x++) {
      let n = vec2f(f32(x),f32(y));
      let jitter = vec2f(ember(cell+n),ember(cell+n+57.3))-.5;
      let delta = n+.5+.79*jitter-v;
      let q = dot(delta,delta);
      nearest=vec2f(min(nearest.x,q),min(nearest.y,max(nearest.x,q)));
    }
  }
  return nearest.y-nearest.x;
}

fn seal(r: f32, a: f32, edge: f32, grain: f32, shape: vec4f, progress: f32, moveId: f32, seconds: f32) -> vec2f {
  let outer = max(.01,shape.x);
  let girth = max(.001,shape.x-shape.y);
  let radius = r/outer;
  let charge = progress*progress;
  let count = select(select(16.,12.,moveId<25.),8.,moveId<13.);
  let spin = select(-1.,1.,moveId<26.);
  let phaseAngle = a+spin*(.36*seconds+.61*charge);
  let petal = abs(fract(phaseAngle*count*.159155+.5)-.5)*2.;
  let scar = abs(edge+.31+.19*petal);
  let filigree = wisp(scar,.022)+.7*wisp(edge+.18,.018);
  let ring = wisp(edge+.67,.014);
  let crest = 1.-smoothstep(.38,.44,petal);
  let compass = max(0.,1.-abs(edge+.42)*2.);
  let ray = wisp(petal*r,.043)*compass;
  let diamond = abs(edge+.41)+petal*.48;
  let ornament = filigree+ring*crest+ray+wisp(diamond-.16,.024);
  let sector = a*count*.5+spin*(r*1.84-seconds*2.73)+grain*.63;
  let helix = wisp(sin(sector),.057)*smoothstep(.13,.52,radius);
  let countdown = wisp(r-(shape.y+girth*(1.-charge)),.045);
  let breath = pow(.5+.5*cos(sector),4.)*smoothstep(.08,.6,radius);
  let space = smoothstep(.61,1.48,girth);
  return vec2f(space*(ornament+.54*helix+.81*countdown),breath*space);
}

fn current(edge: f32, grain: f32, local: vec2f, shape: vec4f, moveId: f32, seconds: f32) -> vec2f {
  let speed = select(1.,-1.,moveId==20.);
  let dash = local.y-speed*seconds*4.4;
  let wing = abs(local.x);
  let taper = smoothstep(.31,1.02,shape.x);
  let wave = abs(fract((dash+wing*.64)*.55)-.5);
  let flight = wisp(wave-.12,.022)*(1.-smoothstep(.09,.63,wing))*taper;
  let rip = .38*grain+.22*sin(dash*2.1)+.09*sin(dash*4.7);
  let braid = wisp(edge+.23+rip*.46,.025)+.72*wisp(edge+.15,.016);
  let tooth = wisp(fract(dash*.77+wing*.83)-.5,.028)*exp(abs(min(0.,edge))*-2.4);
  let tail = pow(.5+.5*cos(dash*2.3+wing*2.6+grain),4.);
  return vec2f(.77*braid+.82*tooth+flight,.78*tail);
}

fn pad(p: vec2f, center: vec2f, span: vec2f) -> f32 {
  return 1.-smoothstep(.68,1.09,length((p-center)/span));
}
`,
    [b, ue, ke],
  ),
  It = n(
    `
fn wall(floorPoint: vec2f, local: vec2f, shape: vec4f, phase: vec4f, limit: f32,
  progress: f32, seconds: f32, release: f32, moveId: f32, cameraPosition: vec3f) -> vec4f {
  if (dot(floorPoint,floorPoint)>limit) { discard; }
  let h = local.y;
  let x = local.x+moveId;
  let drift = x-seconds*2.75;
  let flash = phase.y*exp(-release*4.3);
  let lit = .33+.31*smoothstep(.18,.95,progress)+phase.y*.26+flash*.54;
  let warp = wind(vec2f(drift*.89,h*1.43-seconds*2.8));
  let blend = wind(vec2f(x*3.7+warp*2.2,h*4.7-seconds*4.3));
  let pulse = wind(vec2f(x*.63-seconds*8.3,h*1.47+moveId));
  let fireline = x*1.31+.34*sin(drift*2.2)+h*(1.6*warp+.42*cos(x*1.4+seconds*3.6));
  let volume = wind(vec2f(fireline,2.6*h-seconds*3.74));
  let lace = wind(vec2f(fireline*3.7+volume*2.4,5.1*h-seconds*6.5));
  let tongue = .09+.42*warp+.32*volume+.19*lace;
  let hot = 1.-smoothstep(tongue-.29,tongue+.04,h);
  let silk = wisp(h-.52*warp-.19*blend,.018)+.7*wisp(h-.32*warp+.11*blend,.026);
  let base = exp(-h*7.);
  let licks = pow(max(0.,blend*.44+volume*.59),3.)*hot;
  let sparks = pow(pulse,7.)*silk;
  let tilt = x*1.44+12.7*h-seconds*7.1+warp*2.;
  let spin = sin(tilt);
  let first = wisp(spin,.069);
  let veil = exp(-abs(spin)*3.1);
  let helix = (first+.41*veil)*smoothstep(.09,.78,pulse)*(1.-smoothstep(.62,.96,h));
  let edge = wisp(h-tongue+.13,.019)*smoothstep(.28,.68,volume);
  let streak = helix+silk*.44+edge*.79;
  let density = .76*base+.53*hot*volume+licks+.57*streak+sparks*1.4;
  let light = flame(phase.x,moveId);
  var c = mix(light*.23,light,smoothstep(.02,.61,density));
  c+=core(phase.x,moveId)*(.63*base+.62*streak+.47*licks+.32*flash*hot);
  var alpha = lit*density;
  if (phase.x==1.) {
    let wing = abs(fract(local.x*.53)-.5);
    let tip = h+3.17*wing;
    let arrows = (wisp(tip-.45,.075)+wisp(tip-.865,.075))*(1.-smoothstep(.1,.132,wing));
    c=mix(c,vec3f(.49,1.12,1.57),arrows);
    alpha+=arrows;
  } else {
    let spacing = select(.53,.86,moveId==41.);
    let rib = wisp(fract(local.x*spacing)-.5,.023);
    c+=core(phase.x,moveId)*.65*rib;
    alpha*=1.-.54*smoothstep(.17,.6,h);
    alpha+=rib*(.36+.34*lit);
  }
  alpha*=1.-smoothstep(.86,1.,h);
  return vec4f(c,min(.93,alpha)*smoothstep(.63,2.4,distance(cameraPosition.xz,floorPoint)));
}
`,
    [b, ue],
  )
var zs = n(`
fn seed(index: f32, state: vec4f, bounds: vec4f) -> vec4f {
  let id = index+state.y*11.+bounds.w*37.;
  var n = fract((id+.23)*vec4f(.1031,.103,.0973,.1099));
  n += dot(n,n.wzxy+33.33);
  return fract((n.xxyz+n.yzzw)*n.zywx);
}
`),
  ks = n(
    `
fn tint(state: vec4f, rnd: vec4f) -> vec4f {
  let c = mix(flame(state.x,state.y),core(state.x,state.y),rnd.x*.72);
  return vec4f(c,step(.8,rnd.y));
}
`,
    [ue],
  ),
  Ms = n(`
fn firePoint(index: f32, count: f32, origin: vec4f, bounds: vec4f, state: vec4f,
  rnd: vec4f, point: vec2f, view: mat4x4f, limit: f32) -> vec4f {
  let arc = bounds.z>0.;
  let lengthEdge = select(2.*bounds.y,2.*bounds.x*bounds.z,arc);
  let amount = ceil(clamp(lengthEdge*4.5,27.,count));
  let burst = state.w>0.;
  let power = abs(state.w);
  let duration = .44+.39*rnd.x;
  let f = select(fract(state.z*(.72+rnd.x*.63)+rnd.z),clamp((state.z-rnd.z*.05)/duration,0.,1.),burst);
  if (index>=amount || f<=.0001 || f>=.9999) { return vec4f(0.,0.,1.,0.); }

  let pos = (index+rnd.y)/amount;
  let spread = 6.283185*rnd.w;
  let angle = select(0.,(pos*2.-1.)*bounds.z,arc);
  var radial = vec2f(sin(angle),cos(angle));
  var tangent = vec2f(radial.y,-radial.x);
  let edge = select(vec2f(sign(rnd.z-.5)*bounds.x,pos*bounds.y),radial*bounds.x,arc);
  if (!arc) {
    radial = vec2f(sign(rnd.z-.5),0.);
    tangent = vec2f(0.,1.);
  }
  var h: f32;
  var lateral: vec2f;
  var velocity: vec2f;
  var lift: f32;
  if (burst) {
    let peak = (.51+2.34*rnd.w)*power;
    h = 4.*peak*f*(1.-f);
    lift = 4.*peak*(1.-2.*f);
    velocity = radial*(rnd.x*2.9-.77)+tangent*(rnd.y-.5)*3.65;
    lateral = velocity*f;
  } else {
    let twist = f*4.6+spread;
    lift = power*(.36+1.41*rnd.x);
    h = lift*f;
    velocity = tangent*(.63+rnd.w)-radial*sin(twist)*.67;
    lateral = tangent*(.63+rnd.w)*f+radial*cos(twist)*(.068+.17*f);
  }
  let rot = mat2x2f(origin.w,-origin.z,origin.z,origin.w);
  let ground = origin.xy+rot*(edge+lateral);
  if (dot(ground,ground)>limit) { return vec4f(0.,0.,1.,0.); }
  let eye = view*vec4f(ground.x,.06+h,ground.y,1.);
  let delta = rot*velocity;
  var dir = (view*vec4f(delta.x,lift,delta.y,0.)).xy;
  let speed = length(dir);
  dir /= max(.001,speed);
  let perp = vec2f(dir.y,-dir.x);
  let shard = step(.8,rnd.y);
  let size = (.025+.041*rnd.z)*(1.+shard*.82)*(.8+.2*sin(spread+f*18.));
  let trail = select(.044+speed*.055,.073+speed*.036,burst);
  let xy = eye.xy+perp*point.x*size+dir*point.y*trail;
  let opacity = smoothstep(.1,1.56,-eye.z)*sin(3.141592*f)*select(.84,1.26,burst);
  return vec4f(xy,eye.z,opacity);
}
`),
  qs = n(`
fn spark(coord: vec2f, emission: vec4f, opacity: f32) -> vec4f {
  let p = abs(coord);
  let d = mix(p.x*1.82+p.y*.89,p.x+p.y,emission.w);
  let coal = 1.-smoothstep(.07,.62,d);
  let glow = 1.-smoothstep(.09,1.,dot(p,p));
  let slash = emission.w*(1.-smoothstep(.34,.38,d));
  let c = emission.rgb*(.81+.19*glow)+vec3f(.84,.75,.57)*coal;
  return vec4f(c,opacity*(.19*glow+.72*coal+.54*slash));
}
`)
/** @param {App.LionMesh} mesh */
function Pt({ geometry, material }) {
  let attributes = geometry.attributes,
    meshPerAttribute = attributes.origin.meshPerAttribute,
    o = C.div(ie(meshPerAttribute)),
    r = C.mod(ie(meshPerAttribute)).toFloat(),
    l = /** @param {GPU.InstancedBufferAttribute} q */ (q) => /** @type {GPU.BufferNode<string, GPU.TypedArray> & App.ShaderRowBuffer} */ (ae(q.array, 'vec4', q.count)).element(o),
    i = l(attributes.origin),
    d = l(attributes.bounds),
    c = l(attributes.state),
    p = (material.uniforms.arenaRadius.value + 0.6) ** 2,
    w = zs(r, c, d),
    g = x.xy,
    v = Ms(r, meshPerAttribute, i, d, c, w, g, N, p)
  return y(material, qs(f(g), f(ks(c, w)), f(v.w)), M.mul(m(v.xyz, 1)))
}
var Lt = n(
    `
fn shelter(world: vec2f, cameraPosition: vec3f, radius: f32, gateHeight: f32, stone: f32,
  progress: f32, seconds: f32, impact: f32, release: f32, shadow: vec4f, cover: vec4f,
  gate: vec4f, other: vec4f, shape: vec2f, spare: vec2f) -> vec4f {
  if (length(world)>radius+.025) { discard; }
  let trace = seam(gate,world,progress,radius)+seam(other,world,progress,radius);
  if (shape.x==0.) {
    if (trace<.008) { discard; }
    return vec4f(1.,.61,.094,min(.94,trace));
  } else {
    var shelter = field(shadow,shape,world);
    if (spare.x>0.) {
      let second = field(cover,spare,world);
      if (second.x<shelter.x) { shelter=second; }
    }
    let shade = shelter.x;
    let arrow = inward(shade,shelter.y);
    let v = world-gate.xy;
    let l = length(v);
    let bearing = atan2(dot(v,gate.wz*vec2f(1.,-1.)),-dot(v,gate.zw));
    let w = vec2f(bearing*11.,l*.44-seconds*8.35);
    let gust = wind(w*vec2f(2.,.38));
    let cloud = wind(vec2f(bearing*131.+gust,l*.11-seconds*2.7));
    let dust = wind(world*3.14+stone);
    let fire = pow(max(0.,cloud),5.);
    let ray = wisp(gust+.33*cloud-.71,.029);
    let current = wisp(shade+.24*(gust-.5)+.16*(dust-.5),.021);
    let edge = wisp(shade,.047);
    let halo = exp(-abs(shade)*2.43);
    let light = progress*progress;
    let speed = clamp(release,0.,.48);
    let beat = l-(speed*${Ne.toFixed(1)}-speed*speed*${Fe.toFixed(1)});
    let front = impact*exp(-abs(beat+.67*gust+.34*dust)*.68);
    let fuse = exp(-abs(beat+3.8+cloud*1.2)*1.67)*impact;
    let surge = front+fuse*.4;
    let flood = light*.35+impact*.46+surge*.39;
    let rim = exp(-abs(shade)*1.46);
    let bands = wind(vec2f(bearing*52.+gust*.44,l*.17-seconds*2.2));
    let braid = wind(vec2f(bearing*166.+cloud*2.,l*.43-seconds*5.2));
    let threads = pow(max(0.,bands*.58+braid*.42),4.);
    let shelf = wind(world*1.3-vec2f(seconds*1.8)+dust);
    let ash = wisp(shade+.12+(.11+.2*light)*shelf+.25*(gust-.5),.024);
    var cool = vec3f(.004,.085,.037)*(.51+stone*.34)+vec3f(.012,.17,.064)*rim;
    cool+=mint*(ash+.17*rim*(.2+.8*shelf))*(.38+light);
    let border = mint*(edge+.41*current+.24*halo+arrow);
    let ochre = vec3f(.38,.046,.006);
    var amber = mix(ochre,vec3f(1.47,.53,.041),smoothstep(.24,.8,bands*.56+gust*.22+cloud*.22));
    amber+=vec3f(1.,.52,.095)*(.09+.32*light+4.2*threads)*flood;
    amber+=vec3f(2.6,1.64,.53)*surge*(.56+dust);
    amber+=vec3f(1.67,.58,.135)*rim*(shelf*.96+gust*.62)*flood;
    amber+=vec3f(1.,.81,.58)*(.78*fire+ray*.57)*(.26+flood);
    let reflection = normalize(vec3f(v.x,gateHeight,v.y));
    let view = normalize(cameraPosition-vec3f(world.x,0.,world.y));
    let mark = pow(max(0.,dot(reflection,view)),27.)*(.3+stone*.7);
    let sparkle = mark*(.24+light)*(.52+cloud+ray*.41);
    amber+=vec3f(1.,.89,.67)*sparkle;
    let openAir = .05+flood*(.44+.34*gust+.21*cloud)+.19*fire*light+.19*ray*flood+.18*sparkle+.32*surge;
    let color = mix(cool,amber,step(0.,shade))+border+trace;
    let alpha = mix(.87+.091*dust,openAir,step(0.,shade));
    return vec4f(color,min(1.,alpha+edge+halo*.37+trace));
  }
}

fn field(wedge: vec4f, params: vec2f, world: vec2f) -> vec2f {
  let offset = world-wedge.xy;
  let depth = dot(offset,wedge.zw);
  let side = dot(offset,wedge.wz*vec2f(1.,-1.));
  let edge = abs(side)-params.x-params.y*max(0.,depth);
  return select(vec2f(edge,depth),vec2f(-depth,side),-depth>edge);
}
fn seam(source: vec4f, world: vec2f, progress: f32, radius: f32) -> f32 {
  if (dot(source.zw,source.zw)<.5) { return 0.; }
  let x = dot(world,source.zw);
  let d = abs(dot(world,source.wz*vec2f(1.,-1.)));
  let q = progress*radius*1.9-radius+x;
  let fuse = exp(-d*8.)*.36+wisp(d,.031)*.59;
  return fuse*(.59+1.2*exp(-abs(q)))*smoothstep(-2.,0.,q)*step(0.,x);
}
`,
    [b, ke],
  ),
  jt = n(
    `
fn gate(point: vec2f, progress: f32, seconds: f32) -> vec4f {
  let r = length(point)/.47;
  if (r>2.02) { discard; }
  let radial = point/max(length(point),.0001);
  let flares = wind(radial*7.8-seconds*.61);
  let peaks = wind(radial*31.+flares*.79+r*.16+seconds*.83);
  let spokes = pow(peaks,4.);
  let pattern = wind(point*13.-seconds*.65);
  let cell = wind(point*36.+pattern*2.35+seconds*1.2);
  let ring = abs(r-1.);
  let disc = 1.-smoothstep(.979,1.005,r);
  let corona = exp(-ring*6.7);
  let arc = exp(-ring*62.);
  let flare = exp(-ring*(1.46+2.1*flares));
  let rays = spokes*flare*1.39+flares*.15*exp(-ring*2.);
  let phase = smoothstep(.12,1.,progress);
  let burn = smoothstep(.84-phase*.88,.88-phase*.88,r+.031*cell);
  let shine = phase*(.43*pattern+.49*cell+.22*flares);
  let molten = mix(vec3f(.92,.18,.015),vec3f(1.22,.97,.63),clamp(shine+arc*.86,0.,1.));
  var glow = mix(vec3f(.088,.024,.011),molten,burn);
  glow+=vec3f(1.,.57,.17)*rays+vec3f(.97,.82,.43)*arc*phase;
  let flareup = smoothstep(.64,1.,progress);
  let flareLoop = wisp(r-1.14-.13*(peaks-.5)-.087*(cell-.5),.013);
  let gust = pow(max(0.,wind(radial*47.+flares+r*.68-seconds*1.9)),5.);
  glow+=vec3f(1.,.46,.093)*(rays*3.7+arc*4.9+flareLoop*1.73+gust*flare*3.4)*phase;
  glow+=vec3f(1.8,1.15,.46)*flareup*burn*(.33+cell*.71);
  let power = disc*(.44+burn*.4+shine*.29)+rays*phase+arc*.91+corona*(.24+.51*flares)+phase*(.57*flareLoop+.74*gust*flare);
  return vec4f(glow,min(1.,power)*smoothstep(0.,.15,progress)*(1.-smoothstep(1.68,2.,r)));
}
`,
    [b],
  ),
  Vt = n(`
fn bridge(world: vec2f, lane: vec4f) -> vec4f {
  let gap = abs(world.x-lane.x)-lane.y;
  let v = world.y-lane.z;
  let wash = smoothstep(-1.5,.45,v)*(1.-smoothstep(4.4,5.,v))*lane.w;
  let edge = exp(-abs(gap)*22.);
  let color = mix(vec3f(.002,.037,.18),vec3f(1.3,.52,.018),step(.0,gap));
  return vec4f(color+edge*.95,(.67+.33*edge)*wash);
}
`),
  Ct = n(
    `
fn perimeter(wall: vec3f, cameraPosition: vec3f, hero: vec2f, seconds: f32, charge: f32) -> vec4f {
  let proximity = 1.-smoothstep(.52,4.5,length(wall.xz-hero));
  let front = smoothstep(2.8,6.5,length(cameraPosition.xz-wall.xz));
  let pulse = .24+proximity*.65+charge*.31;
  let h = max(0.,wall.y);
  let p = wall.xz*1.4;
  let tangent = normalize(vec2f(-p.y,p.x));
  let q = p+tangent*(seconds*-1.2-h*1.76);
  let swells = wind(p*.48+vec2f(.26,-.37)*seconds);
  let ripple = wind(q*2.3+vec2f(0.,h*2.2-seconds*.93));
  let crest = (.08+.53*swells*swells+.15*ripple)*pulse;
  let flare = exp(-h*4.8/(crest+.064));
  let arc = wisp(h-crest,.008)*smoothstep(.28,.72,swells);
  let heat = exp(-h*1.5/(crest+.06))*ripple;
  let veil = 1.-smoothstep(.04,1.,h);
  var gold = vec3f(3.4,1.31,.22)*flare+vec3f(1.8,.45,.06)*heat;
  gold+=vec3f(2.2,1.36,.48)*(.35+pulse)*arc;
  return vec4f(gold,front*veil*(.55+.4*proximity+.13*charge));
}
`,
    [b],
  ),
  Nt = n(`
fn jaws(point: vec2f, close: f32, gold: f32) -> vec4f {
  let p = vec2f(abs(point.x), point.y);
  let r = length(p);
  let edge = abs(r-.71);
  let rim = fill(edge-.021) * smoothstep(.09,.22,p.x);
  let crest = fill(abs(p.x+abs(p.y)-.91)-.016) * (1.-smoothstep(.12,.32,min(p.x,abs(p.y))));
  let spikes = fill(abs(p.x-.76)*.28 + abs(p.y) - .057);
  let arch = .49 - .19*close - .66*p.x*p.x;
  let crown = fill(abs(abs(p.y) - arch) - .045) * fill(p.x-.49);
  let upper = tooth(vec2f(p.x-.38, (arch-p.y)/.48), .117);
  let lower = tooth(vec2f(p.x-.21, (arch+p.y)/.29), .087);
  let teeth = max(max(upper,lower), crown);
  let ember = mix(vec3f(1.,.058,.009), vec3f(1.,.53,.032), gold);
  let light = vec3f(1.,.91,.64);
  let ink = ember * (.065 + .43*exp(-15.*edge) + .24*close);
  var color = mix(ink,ember,max(rim,spikes));
  color = mix(color,light,max(teeth,crest));
  let alpha = max(max(spikes,crest), .96*fill(r-.755)+.44*exp(-14.*edge));
  return vec4f(color, min(alpha,1.));
}

fn fill(d: f32) -> f32 {
  let aa = max(.005, fwidth(d) * .68);
  return 1. - smoothstep(-aa, aa, d);
}
fn tooth(p: vec2f, width: f32) -> f32 {
  let t = clamp(p.y, 0., 1.);
  let edge = abs(p.x + .11*t*t) - width*(1.-t);
  return fill(max(edge, max(-p.y, p.y-1.)));
}
`)
var Ft = n(
    `
fn strand(strandPoint: vec2f, hue: vec3f, span: f32, seconds: f32) -> vec4f {
  let u = strandPoint.x;
  let v = strandPoint.y;
  let d = v*span;
  let taper = smoothstep(0.,min(span*.42,.53),min(d,span-d));
  let flow = wind(vec2f(d*1.63-seconds*13.2,seconds));
  let pulse = pow(flow,3.);
  let ripple = wind(vec2f(d*6.83-seconds*14.6,u*.83+flow))-.5;
  let line = u-ripple*.13*taper;
  let sharp = exp(-abs(line)*16.);
  let loose = exp(-abs(u)*4.)*(.28+.37*flow);
  let flame = exp(-abs(line-ripple*.69)*14.)*pulse;
  let c = hue*(.38+.48*flow)+max(hue.r,hue.b)*vec3f(.47,.44,.34)*(sharp+flame);
  let alpha = (.8*sharp+loose+flame)*(.22+.78*taper);
  return vec4f(c,alpha);
}
`,
    [b],
  ),
  At = n(
    `
fn solar(v: vec2f, hue: vec3f, seconds: f32, sunAge: f32) -> vec4f {
  let radius = length(v)*2.42;
  let aa = max(.014,fwidth(radius));
  if (radius<.96 || radius>2.41) { discard; }
  let dir = normalize(v);
  let f = wind(dir*7.2+seconds*.79);
  let power = wind(dir*29.73+f*1.31-seconds*.93+radius*.81);
  let ray = pow(power,3.5);
  let d = abs(radius-1.);
  let arc = exp(-d*31.);
  let haze = exp(-d*4.79);
  let fire = exp(-d*1.83)*ray;
  let mask = smoothstep(.96,.99,radius)*(1.-smoothstep(1.7,2.4,radius));
  var light = hue*(.51+.57*power)+vec3f(.53,.54,.36)*(arc+fire);
  var alpha = mask*(arc+.49*haze+fire*.85);
  if (sunAge>=0.) {
    let pulse = .5+.5*cos(4.*sunAge);
    let orbit = 1.35+.1*pulse+.39*(1.-smoothstep(0.,.52,sunAge));
    let width = .012+.013*pulse;
    let ring = 1.-smoothstep(width,width+aa,abs(radius-orbit));
    let axis = min(abs(dir.x),abs(dir.y));
    let point = abs(radius-orbit)*.33+axis;
    let tips = 1.-smoothstep(.09,.09+aa,point);
    let seal = max(ring*(.66+.34*pulse),tips);
    let aura = pulse*(1.-smoothstep(.04,.48,abs(radius-orbit)));
    light=mix(light,vec3f(1.,.69,.19),aura*.72);
    light=mix(light,vec3f(1.,.91,.55),seal);
    alpha=max(alpha,seal)+aura*.28;
  }
  return vec4f(light,alpha);
}
`,
    [b],
  ),
  Ut = n(
    `
fn ceiling(v: vec2f, hue: vec3f, seconds: f32) -> vec4f {
  let r = length(v);
  if (r>1.) { discard; }
  let fog = wind(v*1.73+seconds*.27);
  let tremor = wind(v*11.+fog*.86-seconds*.39);
  let edge = exp((r-1.)*38.);
  let thin = vec3f(.61,.4,.07)*edge;
  return vec4f(hue+thin,.13+.31*fog*tremor+.62*edge);
}
`,
    [b],
  ),
  Tt = n(`
fn pool(v: vec2f, hue: vec3f) -> vec4f {
  let r = dot(v,v);
  let a = 1.-smoothstep(0.,1.,r);
  return vec4f(vec3f(.024,.016,.015),hue.r*a*a*.59);
}
`),
  Et = n(`
fn apparition(height: f32, light: f32, rim: f32) -> vec4f {
  let streak = .5+.5*sin(height*36.);
  let body = mix(vec3f(.008,.043,.105),vec3f(.05,.36,.54),light);
  let edge = mix(vec3f(.18,.81,1.),vec3f(1.,.91,.69),rim);
  return vec4f(mix(body,edge,smoothstep(.03,.7,rim))+.025*streak,.77+.22*rim);
}
`),
  Gt = n(`
fn star(p: vec2f, intensity: f32) -> vec4f {
  let q = abs(p);
  let r = length(p);
  let diamond = exp(-abs(q.x+q.y-.32)*87.);
  let beam = exp(-min(q.x*1.6,q.y)*98.)*pow(max(0.,1.-r),2.);
  let a = exp(-7.*r)+diamond*.46+beam*1.35;
  return vec4f(1.,.73+.24*beam,.24+beam,min(1.,a*intensity));
}
`)
var Ss = n(`
fn wallPoint(point: vec2f, st: vec2f, shape: vec4f, height: f32, seconds: f32, progress: f32) -> vec4f {
  let arc = shape.z > 0.;
  let angle = point.x*shape.z;
  let along = st.x*select(shape.y,2.*shape.z*shape.x,arc);
  let normal = select(vec2f(1.,0.),vec2f(sin(angle),cos(angle)),arc);
  var p = select(vec2f(shape.w,st.x*shape.y),normal*shape.x,arc);
  let stream = along*1.54-seconds*3.74-st.y*3.9;
  let drift = sin(stream)+.38*sin(stream*2.2+st.y*6.);
  let plume = st.y*min(1.,height)*(.13+.16*progress);
  p += normal*plume*drift;
  let rise = 1.+st.y*.11*sin(along*2.28+seconds*5.2)*step(.51,height);
  return vec4f(p,mix(.032,height,st.y)*rise,along);
}
`),
  Is = n(`
fn floorPoint(point: vec2f, shape: vec4f) -> vec4f {
  let halfLength = shape.y*.5;
  let strip = point*vec2f(shape.x+.58,halfLength+.58)+vec2f(0.,halfLength);
  return vec4f(select(strip,point*(shape.x+.58),shape.z>0.),.032,0.);
}
`)
/**
 * @param {Pick<App.LionUniforms,'marble'>} a
 * @param {GPU.Node<'vec2'>} t
 * @param {number} e
 */
function Ot(a, t, e) {
  let s = a.marble.value
  return s ? /** @type {GPU.TextureNode & App.LionHeight} */ (Q(s, t.mul(e))).level(0).r : Te(0.5)
}
/**
 * @param {App.LionMaterial} material
 * @param {boolean} t
 */
function Dt(material, t) {
  let uniforms = material.uniforms,
    s = u(uniforms.progress),
    o = u(uniforms.seconds),
    r = U('origin', 'vec4'),
    l = U('bounds', 'vec4'),
    i = U('state', 'vec4'),
    position = t ? Ss(x.xy, j(), l, i.z, o, s) : Is(x.xy, l),
    position2 = r.xy.add(k(r.w, r.z.negate()).mul(position.x)).add(r.zw.mul(position.y)),
    p = M.mul(N.mul(m(position2.x, position.z, position2.y, 1))),
    w = t ? k(position.w, j().y) : position.xy,
    g = f(position2),
    /** @type {App.SkipLast<Parameters<typeof It>>} */ v = [g, f(w), f(l), f(i), (uniforms.arenaRadius.value + 0.024) ** 2, s, o, u(uniforms.release), u(uniforms.moveId)]
  return y(material, t ? It(...v, K) : St(...v, Ot(uniforms, g, 0.25)), p)
}
/**
 * @param {App.LionMaterial} material
 * @param {GPU.Node<'vec3'>} t
 */
function Ps(material, t) {
  let e = /** @type {ReturnType<typeof Z> & App.MatrixRows} */ (Z('instanceMatrix', 'mat4')),
    s = F.mul(m(e.element(1).xyz, 0)).xy,
    o = s.yx.mul(k(1, -1)).div(s.length().max(1e-5)),
    r = e.element(0).xyz.length().mul(5),
    i = F.mul(e.mul(m(0, x.y, 0, 1))).add(m(o.mul(x.x).mul(r), 0, 0)),
    d = f(e.element(1).xyz.length()),
    c = f(x.xy.add(k(0, 0.5)))
  return y(material, Ft(c, t, d, u(material.uniforms.seconds)), M.mul(i))
}
/**
 * @param {App.LionMesh} a
 * @param {App.LionMaterial} material
 */
function Ls(a, material) {
  let uniforms = material.uniforms,
    s = f(x.xy)
  switch (a.name) {
    case 'Lion \xB7 threat outlines':
      return Dt(material, !1)
    case 'Lion \xB7 moving edges':
      return Dt(material, !0)
    case 'Lion \xB7 fire showers':
      return Pt(a)
    case 'Lion \xB7 bridge shade':
      return y(material, Vt(re.xz, z(uniforms.lane.value)))
    case 'Lion \xB7 gate light':
      return y(material, jt(j().mul(2).sub(1), u(uniforms.progress), u(uniforms.seconds)))
    case 'Lion \xB7 solar shelter':
      return y(
        material,
        Lt(
          re.xz,
          K,
          uniforms.arenaRadius.value,
          uniforms.gateHeight.value,
          Ot(uniforms, re.xz, 0.235),
          u(uniforms.progress),
          u(uniforms.seconds),
          u(uniforms.impact),
          u(uniforms.release),
          z(uniforms.shadow.value),
          z(uniforms.cover.value),
          z(uniforms.gate.value),
          z(uniforms.other.value),
          z(uniforms.shape.value),
          z(uniforms.spare.value),
        ),
      )
    case 'Brass rim \xB7 heat':
      return y(material, Ct(re, K, z(uniforms.hero.value), u(uniforms.seconds), u(uniforms.charge)))
    case 'Lion \xB7 closing jaws': {
      let o = F.mul(m(0, 0, 0, 1)),
        fraction = o.z.negate().div(/** @type {typeof M & App.MatrixColumn} */ (M).element(1).y).mul(0.094).clamp(0.38, 1.6),
        l = M.mul(o.add(m(x.xy.mul(fraction), 0, 0)))
      return y(material, Nt(s, u(uniforms.close), u(uniforms.gold)), l)
    }
    case 'Lion \xB7 sun star':
      return y(material, Gt(s, u(uniforms.intensity)))
    case 'Lion \xB7 rays':
      return Ps(material, ee)
    case 'Lion \xB7 solar':
      return y(material, At(s, ee, u(uniforms.seconds), u(uniforms.sunAge)))
    case 'Lion \xB7 ceiling':
      return y(material, Ut(s, ee, u(uniforms.seconds)))
    case 'Lion \xB7 pool':
      return y(material, Tt(s, ee))
    case 'Lion \xB7 apparition': {
      let o = we.dot(h(-0.5, 0.9, 0.4).normalize()).max(0),
        r = we.dot(_).abs().oneMinus().max(0).pow(2)
      return y(material, Et(re.y, f(o), f(r)))
    }
  }
}
/** @param {GPU.Scene} a */
function Bt(a) {
  let /** @type {Map<GPU.ShaderMaterial, GPU.NodeMaterial>} */ map = new Map()
  a.traverse((e) => {
    let material = /** @type {App.LionMesh} */ (e).material
    if (!material?.isShaderMaterial) return
    let material2 = map.get(material) ?? Ls(/** @type {App.LionMesh} */ (e), material)
    material2 && ((material2.fog = !1), map.set(material, material2), (/** @type {App.ForgeMesh} */ (e).material = material2))
  })
  for (let e of map.keys()) e.dispose()
}
var Wt = /** @param {App.LionTerrain} options */ ({ clipToFloor }) =>
    n(`
fn pawPrint(shape: vec3f, patchUV: vec2f, world: vec3f) -> vec4f {
  ${clipToFloor('world')}
  var density: f32 = 1.-smoothstep(.0, 1., length(patchUV));
  var hue = vec3f(.063, .032, .052);
  if (shape.y>1.5) {
    let x = patchUV.x*(1.+.06*patchUV.y)+.013*sin(7.0*patchUV.y+shape.z);
    let score = abs(fract(x*2.0)-.5);
    let aa = clamp(fwidth(x)*1.25, .015, .17);
    let claw = 1.-smoothstep(.026, .079+aa, score);
    let grit = sin(51.0*patchUV.y+41.0*x)*sin(73.0*patchUV.y-18.0*x);
    density = (.08*density+claw*(.72+.28*grit))*(1.-smoothstep(.62, 1., abs(patchUV.y)));
    hue = vec3f(.12, .065, .056);
  } else if (shape.y>.5) {
    let s = patchUV.x + .025*sin(12.0*patchUV.y + shape.z*31.0);
    let grooves = abs(fract(s*1.73+.5)-.5);
    let track = 1.-smoothstep(.023, .134, grooves);
    let chip = sin(42.0*patchUV.y + 15.0*s)*sin(79.0*patchUV.y-9.0*s);
    density *=  (.3 + .8*track) * (.78+.22*chip);
    hue = vec3f(.16, .086, .073);
  } else {
    density = .46*density + .54*density*density*density;
  }
  return vec4f(hue, shape.x*density);
}`),
  /** @type {(floor: App.LionTerrain) => (pulse: GPU.Node<'vec3'>, uv: GPU.Node<'vec2'>, world: GPU.Node<'vec2'>) => GPU.Node<'vec4'>} */
  Rt = ({ radius }) =>
    n(
      `
fn scar(pulse: vec3f, patchPoint: vec2f, world: vec2f) -> vec4f {
  if (length(world) > ${radius.toFixed(3)}) { discard; }
  let age = pulse.x;
  let slash = pulse.y;
  let palette = pulse.z;
  var p = patchPoint;
  let r = length(p);
  if (r>1.) { discard; }
  let emberNoise = wind(world*3.1);
  let vein = wind(world*9.4);
  p += .05*(emberNoise-.5)+.018*(vein-.5);
  // Four claw cuts rooted at the pad, spreading as the marble gives.
  if (slash>1.5) {
    let along = p.y+.05;
    let spacing = .135+.23*max(0., along);
    let lane = clamp(floor(p.x/spacing)+.5, -1.5, 1.5);
    let tip = .94-.12*abs(lane)+.07*lane+.12*(emberNoise-.5);
    let reach = smoothstep(-.12, .08, along)*(1.-smoothstep(tip-.27, tip, along));
    let front = 1.-pow(1.-clamp(age*5.6, 0., 1.), 2.0);
    let lag = front-along;
    let groove = p.x-spacing*lane+.04*along*along+.014*(vein-.5);
    let crack = abs(groove);
    let edge = max(.007, fwidth(groove));
    let line = 1.-smoothstep(.006, .019+edge, crack);
    let lip = wisp(groove+.034, .012+edge*.5);
    let score = reach*smoothstep(-.08, .02, lag);
    let heat = score*exp(-age*6.6)*(.55+.69*vein);
    let wave = exp(-abs(lag)*22.0)*heat;
    let glow = mix(vec3f(2.1, .65, .093), vec3f(.31, 1.21, 2.0), palette);
    let stone = mix(vec3f(.022, .011, .009), vec3f(.92, .66, .41), lip);
    let color = stone+glow*(heat*(1.65*line+.25*lip)+wave*1.15);
    let opacity = (line+.6*lip+.25*wisp(crack, .057))*score+.55*wave;
    return vec4f(color, min(.94, opacity)*(1.-smoothstep(.37, 1.45, age)));
  }
  let a = atan2(p.x, p.y+.00001);
  let radial = length(p);
  let blades = abs(fract((p.y+.42*p.x*p.x+.13*p.x)*4.8+.5)-.5);
  let talon = 1.-smoothstep(.19, .35, abs(p.y+.42*p.x*p.x+.13*p.x));
  let q = a*2.86479+radial*.52+emberNoise*.38;
  let split = abs(fract(q)-.5)*max(r, .22);
  let fence = fract(sin(floor(q)*79.46)*183.6);
  let line = mix(split, blades*.18, slash);
  let mask = mix(1.-smoothstep(.28+.39*fence, .64+.35*fence, r), talon*(1.-smoothstep(.46, .96, r)), slash);
  let front = 1.-pow(1.-min(1., age*3.05), 2.0);
  let lag = front-radial;
  let pop = exp(-abs(lag)*20.0)*(1.-smoothstep(.03, .39, age));
  let arrive = smoothstep(-.08, .02, lag);
  let hair = wisp(line, .012+.009*vein);
  let fissure = mask*arrive;
  let hot = exp(-max(0., age-.22*r)*(3.1+3.7*vein));
  let energy = fissure*(hair+.38*wisp(line, .044))*hot*(.56+.69*emberNoise);
  let dust = pop*(.61+.43*vein)*(1.-smoothstep(.64, 1., r))*mix(1., talon, slash);
  let fade = 1.-smoothstep(.43, 1.77, age);
  let tint = select(mix(vec3f(1.48, .29, .021), vec3f(.19, .64, 1.5), palette), vec3f(.057, 1.14, .76), palette>1.5);
  let base = vec3f(.075, .024, .023)*(.62+vein);
  let color = base+tint*(1.41*energy+.79*dust)+vec3f(.97, .83, .58)*pow(energy, 2.0);
  let chip = fissure*(.81*wisp(line, .029)+.18*emberNoise);
  return vec4f(color, clamp(fade*(chip+1.7*energy+.64*dust), 0., .98));
}`,
      [b],
    ),
  _t = n(
    `
fn clawStrip(strip: vec4f, seed: f32, seconds: f32) -> vec4f {
  let x = strip.x;
  let u = strip.y;
  let light = strip.z;
  let d = abs(x);
  let gold = vec3f(3.1, .87, .086);
  let ivory = vec3f(6.4, 4.55, 1.91);
  var color: vec3f;
  var opacity: f32;
  if (strip.w<.5) {
    let spine = wisp(x, .23);
    color = mix(gold, ivory, spine);
    opacity = .64*spine+.32*(1.-d)*(1.-d);
  } else {
    let blade = step(1.5, strip.w);
    let flow = u*8.0-seconds*mix(7.0, 12.0, blade)+seed;
    let curl = wind(vec2f(flow, x*1.85+seed))-.5;
    let fiber = wind(vec2f(flow*2.1, x*8.3+1.4*curl));
    let grain = wind(vec2f(3.7*flow, x*19.0+curl*2.0));
    let rip = .45*curl+.26*(fiber-.5)+.13*(grain-.5);
    let cut = x+.31+curl*mix(.4, .084, blade);
    let torn = x-.23+rip*(1.05-.49*blade)+.42*(1.-light);
    let body = smoothstep(-.125, .04, cut)*(1.-smoothstep(-.11, .07, torn));
    let crest = wisp(cut, .108);
    let rim = wisp(torn, .049)*smoothstep(.1, .74, grain);
    let braid = wisp(cut+.24+.12*curl, .036)*smoothstep(.3, .6, fiber);
    let splinter = wisp(x-.57+rip, .05)*smoothstep(.39, .74, fiber);
    let vein = smoothstep(.33, .67, fiber)*wisp(cut-.17-.21*curl, .03);
    let metal = crest+.52*rim+.6*braid+.58*splinter+.39*vein;
    let sheen = exp(-5.1*abs(cut))+.36*exp(-6.5*abs(torn));
    let halo = (.23+.18*fiber)*(1.-smoothstep(.32, 1., d));
    let ash = mix(vec3f(.004, .002, .017), vec3f(.087, .022, .21), fiber*fiber);
    color = mix(vec3f(.79, .20, .025), ash, body);
    color += gold*sheen*(1.-.99*body);
    color += mix(gold, ivory, clamp(crest+.19*braid, 0., 1.))*metal;
    opacity = halo+body*.94+metal+.63*sheen;
    opacity *= 1.-smoothstep(.82, 1., d);
    opacity *= smoothstep(.02, .25, light+.16*(grain-.5));
  }
  return vec4f(color, light*min(1., opacity));
}`,
    [b],
  ),
  Ht = n(
    `
fn contactFlare(p: vec2f, state: vec4f, ink: vec4f, weight: f32) -> vec4f {
  let age = state.y;
  if (age >= 1.) { discard; }
  let seed = state.z;
  let decay = 1.-age;
  var tint = ink.rgb;
  let white = vec3f(1., .92, .78);
  var alpha: f32;
  var color: vec3f;
  if (state.x<.5) {
    let r = length(p);
    if (r>1.) { discard; }
    let dir = p/max(.001, r);
    let cracks = wind(dir*4.1+seed);
    let noise = wind(13.0*p+cracks*2.2+seed);
    let ridge = .13+.73*(1.-decay*decay);
    let wave = (r-ridge)+(.074*cracks+.056*noise-.061);
    let front = wisp(wave, .033+.017*cracks)+.58*wisp(wave+.117, .013);
    let fracture = smoothstep(.22, .56, cracks+.18*noise);
    var shock = front*fracture*decay*(.56+.44*weight);
    var burst = exp(-6.7*r)*pow(decay, 2.0)*(1.+cracks);
    var flare = exp(-18.0*r*r)*decay;
    let flicker = smoothstep(.16, .52, noise+.34*decay);
    let q = p/(.57+.47*smoothstep(0., .35, age));
    var slash = cut(q, .046*decay, .12);
    var split = cut(q+vec2f(.14, -.093), .016, -.084);
    var crossCut = cut(q.yx*1.19, .039*decay, -.17);
    if (ink.w == 1.) {
      slash += cut(q+vec2f(-.07, .117), .024*decay, .21);
      crossCut *= .31;
    }
    if (ink.w == 2.0) {
      shock *= 1.28;
      crossCut *= 1.41;
      split += cut(q.yx+vec2f(.08, .13), .024, .19);
    }
    if (ink.w == 3.0) {
      tint = mix(tint, vec3f(.13, .72, 1.), smoothstep(-.09, .13, q.y));
      split += cut(q+vec2f(-.16, .112), .02, .22);
      crossCut += cut(q.yx+vec2f(.03, -.18), .022, -.26);
    }
    if (ink.w == 4.0) {
      slash *= .41;
      split *= .25;
      burst *= 1.4;
    }
    if (ink.w == 5.0) {
      // A short broken rim catches the hit. The lit edge peels away
      // before the weapon's own trail has finished drawing.
      shock *= .35+.64*weight;
      burst *= .66;
      flare *= .48;
      slash *= .46;
      crossCut *= .16;
      split *= .24;
    }
    let tear = (slash+.71*split+.91*crossCut)*decay*flicker;
    let flash = tear+1.67*burst+.53*shock;
    let core = white*(5.5*flash+1.1*flare*decay);
    color = tint*(2.33*flare+3.7*shock+1.25*tear)+core;
    alpha = burst+1.35*tear+.92*shock+.53*flare;
    alpha *= 1.-smoothstep(.84, 1., r);
  } else if (state.x<1.5) {
    let n = wind(vec2f(p.x*3.0+seed, p.y*2.0-age*4.0));
    let curve = p.y+.21*p.x*p.x+.23*(n-.5);
    let taper = 1.-smoothstep(.33, 1., abs(p.x));
    let spine = wisp(curve, .19*taper);
    let ghost = wisp(curve-.43, .056)*n;
    let plume = exp(-3.5*abs(curve))*(.3+n);
    color = tint*(plume*2.4+1.2)+white*spine*3.9;
    alpha = (spine+ghost+.57*plume)*taper*decay;
  } else if (state.x>2.5) {
    let arc = sin(seed)*.56*(1.-p.x*p.x);
    let line = abs(p.y-arc);
    let taper = 1.-smoothstep(.29, 1., abs(p.x));
    let thread = 1.-smoothstep(.015, .08+fwidth(line)*.8, line);
    color = mix(tint, white, .35*decay)*2.6;
    alpha = thread*taper*smoothstep(.04, .65, decay);
  } else {
    let d = abs(p.x*.91)+abs(p.y);
    let live = smoothstep(.06, .49, decay);
    color = tint*(2.4+4.6*decay)+white*3.6*decay*decay;
    alpha = live*(1.-smoothstep(.23, 1., d));
  }
  if (ink.w == 5.0) { color *= vec3f(.95, .79, .48); }
  return vec4f(color, clamp(alpha, 0., 1.)*state.w);
}
fn cut(q: vec2f, width: f32, bend: f32) -> f32 {
  let curve = q.y + bend*q.x*q.x;
  let taper = 1. - smoothstep(.12, 1., abs(q.x));
  return wisp(curve, width*taper)*taper;
}`,
    [b],
  )
var js = n(`
fn projectSpray(corner: vec2f, id: f32, center: vec4f, birth: vec4f, strike: vec4f, ink: vec4f,
                view: mat4x4f, projection: mat4x4f) -> mat4x4f {
  var q = fract((id + birth.w)*vec4f(.1083, .1067, .0987, .0953));
  q += dot(q, q.wzxy + 29.37);
  let seed = fract((q.xxyz + q.yzzw)*q.zywx);
  let t = center.w;
  let mass = strike.w;
  let dir = strike.xyz;
  let size = min(1., mass*.88);
  let coat = ink.w == 5.;
  var layer = select(1., 2., id > 7.5);
  var eye: vec4f;
  var axis: vec2f;
  var extent: vec2f;
  var progress: f32;
  if (id < .5) {
    layer = 0.;
    eye = view*vec4f(center.xyz, 1.);
    progress = clamp(t/(.139 + .143*mass), 0., 1.);
    let ray = (view*vec4f(dir, 0.)).xyz;
    let tilt = sign(ray.x + .001)*(.37 + .43*seed.y);
    axis = ray.xy*.7 + vec2f(cos(tilt), sin(tilt));
    extent = vec2f(min(mass*1.36, -eye.z*.155));
    eye.z += min(.25, -eye.z*.046);
  } else {
    let shard = layer > 1.5;
    let life = select(.105 + .132*seed.z, .24 + .37*seed.y, shard);
    let age = t + .018 - select(0., seed.x*.052, shard);
    progress = clamp(age/life, 0., 1.);
    if (age < 0. || progress >= 1. || (ink.w == 4. && id > 18.) ||
        (id > 31. && mass < .95) || (coat && id > 10. + mass*25.)) {
      return mat4x4f(vec4f(2., 2., 2., 1.), vec4f(0.), vec4f(0.), vec4f(0.));
    }
    let angle = seed.w*6.283185;
    let side = normalize(vec3f(dir.z + .002, 0., -dir.x));
    let lift = cross(dir, side);
    let drift = (side*cos(angle) + lift*sin(angle))*(.46 + .68*seed.x);
    var launch = drift + dir*select(1., -1., ink.w == 2.)*(.42 + seed.z*.89);
    var speed = select(12. + 7.*seed.y, 4.4 + 7.7*seed.y, shard)*(.48 + .46*mass);
    if (coat) {
      launch = dir*(.4 + .75*seed.z) + drift*.85;
      speed *= select(.75, 1.08, shard);
    }
    let drag = select(7.3, 3.1, shard);
    let travel = (1. - exp(-age*drag))/drag;
    let gravity = vec3f(0., select(-4., -17.5, shard), 0.);
    let v = launch*speed;
    let at = birth.xyz + v*travel + .5*gravity*age*age;
    let velocity = v*exp(-age*drag) + gravity*age;
    eye = view*vec4f(at, 1.);
    let ray = view*vec4f(velocity, 0.);
    axis = ray.xy - eye.xy*ray.z/min(-.05, eye.z);
    let width = select(.046 + .056*seed.y, .011 + .021*seed.w, shard);
    let streak = select(.036, .012 + .012*seed.x, shard);
    extent = vec2f(clamp(length(axis)*streak, .019, .84), max(width*size, -eye.z*.00108));
    if (coat && shard && seed.z > .57) {
      layer = 3.;
      extent = vec2f(max(extent.x, .21*size)*1.33, extent.y*1.52);
    }
    extent *= 1. - progress*.53;
  }
  axis *= inverseSqrt(.00001 + dot(axis, axis));
  let offset = corner*extent;
  eye += vec4f(axis*offset.x + vec2f(-axis.y, axis.x)*offset.y, 0., 0.);
  let state = vec4f(layer, progress, seed.w*127., smoothstep(.59, 2.9, -eye.z));
  return mat4x4f(projection*eye, state, ink, vec4f(corner, smoothstep(.82, 1.32, mass), 0.));
}`)
/** @param {App.LionMesh} mesh */
function Vs(mesh) {
  let attributes = mesh.geometry.attributes,
    meshPerAttribute = attributes.center.meshPerAttribute,
    s = C.div(meshPerAttribute).toUint()
  /** @param {GPU.InstancedBufferAttribute} attribute */
  function o({ array, count }) {
    return /** @type {GPU.BufferNode<string, GPU.TypedArray> & App.ShaderRowBuffer} */ (ae(array, 'vec4', count)).element(s)
  }
  let r = /** @type {GPU.VarNode<'mat4',GPU.Node<'mat4'>> & App.MatrixRows} */ (js(x.xy, C.mod(meshPerAttribute).toFloat(), o(attributes.center), o(attributes.birth), o(attributes.strike), o(attributes.pigment), N, M).toVar()),
    l = f(r.element(3))
  return y(mesh.material, Ht(l.xy, f(r.element(1)), f(r.element(2)), l.z), r.element(0))
}
/** @param {App.LionMesh} a */
function Cs(a) {
  let position = U('edge', 'vec4'),
    e = F.mul(m(x, 1)),
    s = F.mul(m(U('line', 'vec3'), 0)),
    position2 = s.xy.sub(e.xy.mul(s.z.div(e.z.min(-0.1)))),
    r = k(position2.y.negate(), position2.x).div(position2.dot(position2).add(1e-6).sqrt()),
    l = M.mul(e.add(m(r.mul(position.x), 0, 0))),
    i = f(m(position.x.sign(), position.y, position.z.mul(I(0.55, 1.8, e.z.negate())), position.w.floor()))
  return y(a.material, _t(i, f(position.w.fract().mul(137)), u(a.material.uniforms.seconds)), l)
}
/**
 * @param {App.LionMesh} a
 * @param {App.MatrixRows} t
 * @param {GPU.Node<'vec3'>} position
 */
function Ns(a, t, position) {
  let s = F.mul(t.element(3)),
    o = t.mul(m(x.xy, 0, 0)).xy,
    r = M.mul(s.add(m(o, 0, 0))),
    l = Q(a.material.uniforms.noiseField.value).r,
    i = position.x
      .mul(l)
      .mul(I(0.01, 0.42, l))
      .mul(f(I(0.34, 2.15, s.z.negate()))),
    d = Y(h(0.39, 0.226, 0.161), h(1, 0.784, 0.56), I(0.1, 0.84, j().y.add(l.mul(0.17))))
  return y(a.material, m(d.mul(position.y), i), r)
}
/**
 * @param {GPU.Scene} a
 * @param {App.LionTerrain} t
 */
function $t(a, t) {
  let e = Wt(t),
    s = Rt(t),
    o = /** @type {ReturnType<typeof Z> & App.MatrixRows} */ (Z('instanceMatrix', 'mat4')),
    r = f(/** @type {ReturnType<typeof Z> & GPU.Node<'vec3'>} */ (Z('instanceColor', 'vec3'))),
    l = o.mul(m(x, 1)),
    i = M.mul(F.mul(l)),
    /** @type {Record<string,(mesh: App.LionMesh) => GPU.NodeMaterial>} */ d = {
      'Contact flares': Vs,
      'Claw and tail trails': Cs,
      'Marble powder': (c) => Ns(c, o, r),
      'Impact fractures': (c) => y(c.material, s(r, f(x.xz), f(l.xz)), i),
      'Contact shadows and scrapes': (c) => y(c.material, e(r, j().mul(2).sub(1), f(l.xyz)), i),
    }
  for (let [c, p] of Object.entries(d)) {
    let objectByName = /** @type {App.LionMesh} */ (a.getObjectByName(c)),
      material = objectByName.material
    ;((/** @type {App.ForgeMesh} */ (objectByName).material = p(objectByName)), (objectByName.material.name = c), material.dispose())
  }
}
/**
 * @param {GPU.WebGPURenderer} a
 * @param {GPU.Scene} t
 * @param {GPU.Group} e
 * @returns {(camera: GPU.Camera) => void}
 */
function Fs(a, t, e) {
  let s = /** @type {GPU.DirectionalLight} */ (e.children.find((o) => /** @type {App.LionBranch} */ (o).isDirectionalLight && o.castShadow))
  return (
    t.add(s, s.target, ...e.children.filter((o) => /** @type {App.LionBranch} */ (o).isLight && o !== s)),
    (t.userData.groundOffset = 0),
    (o) => {
      let autoUpdate = s.shadow.autoUpdate
      ;((s.shadow.autoUpdate = !1), (e.visible = !1))
      try {
        a.render(t, o)
      } finally {
        ;((e.visible = !0), (s.shadow.autoUpdate = autoUpdate))
      }
    }
  )
}
/** @param {{refract: App.ImpactLens["sample"]}} a */
function As(a) {
  let t = z(new Vector4(0, 0, 0, 0)),
    e = z(1),
    vector3 = new Vector3(),
    refract = a.refract
  return (
    (a.refract = (r) => {
      let l = k(e, 1),
        i = j().sub(t.xy).mul(l),
        d = i.length(),
        c = d.sub(t.z).mul(14).pow2().negate().exp().mul(t.w),
        p = i.div(l).div(d.max(0.01)).mul(c.mul(0.009))
      return refract(r, j().add(p))
    }),
    /** @param {GPU.PerspectiveCamera} r @param {App.LionImpulse | null} l */ (r, l) => {
      if (((t.value.w = 0), !l || l.age >= 0.36 || (vector3.copy(l.center).project(r), vector3.z <= 0 || vector3.z >= 1)))
        return
      let i = /** @type {App.LionImpulse} */ (l).age / 0.36
      ;((e.value = r.aspect),
        t.value.set(
          0.5 + vector3.x * 0.5,
          0.5 - vector3.y * 0.5,
          0.028 + i * (1.12 - 0.36 * i),
          /** @type {App.LionImpulse} */ (l).strength * (1 - i) ** 2,
        ))
    }
  )
}
/**
 * @param {HTMLCanvasElement} a
 * @param {App.LionRenderOptions} t
 * @param {App.DeviceLost} e
 * @returns {Promise<App.LionGpuView>}
 */
async function createCombatView(a, t, e) {
  let { params, library, body, weaponFX, graphics, primary } = t,
    { renderer, device, detach } = await Xe(a, e),
    flags = et(params),
    matches = matchMedia('(prefers-reduced-motion: reduce)').matches,
    q = z(0),
    group = new Group(),
    /** @type {ReturnType<typeof lt> | undefined} */ impact,
    /** @type {ReturnType<typeof Ze>} */ pipeline,
    /** @type {ReturnType<typeof Ae<App.UltraTargets>>} */ D,
    /** @type {Awaited<ReturnType<typeof Ue<GPU.WebGPURenderer, ReturnType<typeof it>>>>} */ O,
    /** @type {ReturnType<typeof st> | undefined} */ $,
    /** @type {ReturnType<typeof dt>} */ B,
    /** @type {App.CombatTier} */ L,
    /** @type {App.LionFrame['battle']} */ T
  function se() {
    ;(detach(), D?.dispose(), pipeline?.dispose(), B?.dispose(), impact?.dispose(), $?.dispose(), O?.dispose())
  }
  try {
    let render = function (P = 0) {
        ;(/** @type {ReturnType<typeof lt>} */ (impact).update(renderer, T, L, !matches, camera, flags.particles), Kt(camera, matches ? null : view.fx.impulse), qe.render(T, P))
      },
      Jt = /** @param {App.LionFrame} P @param {number} G @param {App.LionLight} W */ function (P, G, W) {
        ;(T !== P.battle && ((T = P.battle), pipeline.reset()),
          ($ ??= st(/** @type {GPU.Object3D} */ (scene.getObjectByName('fighter-body')), primary)),
          $.update(T.hero),
          (q.value = T.visualTime),
          Yt(),
          B.update(W, T, flags.contacts),
          render(G))
      },
      /** @type {App.LightReceiver & {drawReflectedCast?: ReturnType<typeof Fs>; finish?: ReturnType<typeof dt>['finish']}} */ R = {
        setLight() {},
      }
    O = await Ue(renderer, !0, body, library, /** @param {GPU.Scene} P @param {App.WardenRenderOptions["accents"]} G @param {App.LionSkillParams} W */ (P, G, W) => ((impact = lt(P, R, t)), it(P, t, G, weaponFX, matches, impact, W)), {
      backdrop: group,
      propModel: rt(library.model, q),
      /**
       * @param {string} P
       * @param {GPU.DataTexture} G
       * @param {App.LionSkins} options
       */
      nodeMaterial(P, G, { mannequin, atlas, skinMap }) {
        return (
          P === 'wraith' && (G.needsUpdate = !0),
          mannequin ? tt(P === 'wraith' ? 'echo' : P, G, atlas, skinMap) : at(G, q, t)
        )
      },
    })
    let { scene, scenery, camera, view, lion, skills } = O,
      Yt = xt(group)
    ;(qt(scene, lion),
      Bt(scene),
      $t(scene, Ce),
      (R.drawReflectedCast = Fs(renderer, scene, group)),
      (B = dt(scene, Qe)),
      (R.finish = B.finish))
    let Kt = As(/** @type {ReturnType<typeof lt>} */ (impact))
    ;((pipeline = Ze(renderer, scene, camera, /** @type {import('../characters/wardrobe-gpu.ts').Reflections} */ (R), /** @type {ReturnType<typeof lt>} */ (impact), flags)),
      (D = Ae(
        a,
        camera,
        renderer,
        {
          setSize() {
            pipeline.reset()
          },
          /** @param {App.CombatTier} P */
          applyTier(P) {
            return L === P
              ? !1
              : ((L = P),
                pipeline.configure({
                  ...L,
                  fxaa: L.samples > 0 || L.bloom,
                }),
                !0)
          },
          readTargets() {
            return {
              renderer: 'webgpu-ultra',
              width: a.width,
              height: a.height,
              hdr: !0,
              samples: 0,
              taa: flags.aa && L.bloom,
              fxaa: !flags.aa && L.bloom,
              bloom: flags.bloom && L.bloom,
              reflections: flags.reflections && L.shadow >= 1024,
              ao: flags.ao && L.shadow >= 1024,
              fog: flags.fog && L.bloom,
              particles: flags.particles && !matches && !!/** @type {ReturnType<typeof lt>} */ (impact).fields,
            }
          },
          dispose() {},
        },
        scenery,
        graphics.tier,
      )))
    let qe = ct(
      /** @type {import('../characters/wardrobe-gpu.ts').Startup} */ ({
        renderer,
        device,
        pipeline,
        impact,
        reduced: matches,
        flags,
      }),
      /** @param {() => void} P @param {boolean} G */ (P, G) => {
        let objectByName = scene.getObjectByName('wraith-batch-hero')
        ht(group, () => {
          view.prepare(() => skills.prepare(() => ot(objectByName, P), G))
        })
      },
    )
    return {
      ...D,
      scene,
      fx: view.fx,
      renderer,
      camera,
      render,
      lion,
      prepare: qe.prepare,
      dispose: se,
      draw: (P, G, W) => O.draw(/** @type {import("../scenes/environment/contracts.ts").Frame} */ (P), G, W, Jt),
      backend: {
        name: 'WebGPU Ultra/' + device.adapterInfo?.architecture,
        timer: nt(device, params.get('profile') === '1' ? 12 : 1),
      },
    }
  } catch (R) {
    throw (se(), await renderer.dispose(), R)
  }
}
export { createCombatView }
