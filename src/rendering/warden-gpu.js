// 同步视口和画质后再绘制场景与特效。首领贴图还需满足当前设备支持的最大纹理尺寸。
/** @import * as App from '../../types/index.ts' */
/** @import * as GPU from 'three/webgpu' */
import { c as nt, d as lt, f as ct, g as ft, h as mt, j as pt } from '../characters/wardrobe-rig.js'
import {
  a as et,
  b as ee,
  c as tt,
  d as ot,
  e as rt,
  f as at,
  g as st,
  h as it,
} from '../shaders/forge-wgsl.js'
import { a as $e, p as dt } from './gpu-pipeline.js'
import {
  $ as Z,
  Ca as $,
  I as He,
  K as X,
  O as C,
  Pa as R,
  R as S,
  Ra as Qe,
  Sa as Ze,
  W as E,
  X as Xe,
  Y as I,
  Z as Y,
  _ as Ee,
  ca as q,
  ea as J,
  ha as O,
  ia as Ye,
  ja as Je,
  l as P,
  m as M,
  pa as ce,
  q as y,
  ra as _,
  ta as Ke,
} from '../vendor/three-webgpu.js'
import { a as Ae, b as Re, c as De, e as Ue, f as je, g as _e } from '../effects/finishers.js'
import '../animation/hammer.js'
import '../animation/cloth.js'
import '../combat/hazards.js'
import { bossTexture } from '../config/quality.ts'
import '../effects/impact.js'
import './visibility.js'
import { a as Ne, b as We, c as Ie, d as Oe, e as Ve } from '../scenes/citadel.js'
import '../shaders/forge-glsl.js'
import '../effects/particles.js'
import '../animation/skeleton.js'
import '../effects/weapon-trails.js'
import '../animation/locomotion.js'
import '../skills/projectiles.js'
import '../skills/techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.ts'
import { graphicsSettings } from '../config/graphics.ts'
import { observeViewport } from './viewport.js'
import '../config/outfits.js'
import '../skills/get-skills.js'
import '../effects/hammer.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import {
  Be as InstancedBufferGeometry,
  De as qe,
  Fc as ie,
  Hd as Se,
  Ic as Vector3,
  Id as Fe,
  Jb as we,
  Mc as Vector4,
  Sd as le,
  Tc as Group,
  Td as Le,
  Vc as Color,
  Xc as Scene,
  dd as Te,
  i as ge,
  ia as be,
  j,
  m as oe,
  nc as ke,
  nd as Mesh,
  qa as xe,
  qe as Pe,
  sd as InstancedBufferAttribute,
  za as ye,
} from '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../animation/idle.ts'
import { loadTexture, texturePath } from '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
var ut = {
  transparent: !0,
  depthWrite: !1,
  blending: oe,
}
/**
 * @param {string} e
 * @param {GPU.BufferGeometry} a
 * @param {GPU.Node<'vec4'>} fragmentNode
 * @param {Partial<GPU.NodeMaterial>} [l]
 */
function D(e, a, fragmentNode, l = {}) {
  let s = Object.assign(
      new $(),
      {
        name: e,
        fog: !1,
        fragmentNode,
      },
      l,
    ),
    mesh = new Mesh(a, s)
  return ((mesh.name = e), mesh)
}
/**
 * @param {GPU.BufferGeometry} geometry
 * @param {App.ForgeInputs} a
 * @param {GPU.Node<'float'>} o
 */
function Ct(geometry, a, o) {
  ;(geometry.setAttribute('firelight', new Te(geometry.attributes.firelight.array, 1)),
    (geometry.attributes.finishData.normalized = !0))
  let l = S('surface', 'vec4'),
    s = S('finishData', 'vec4'),
    r = s.w.mul(255),
    n = S('firelight', 'float').pow(2).div(1024),
    position = q,
    c = o.mul(3).add(position.y.mul(3)).add(position.x).add(position.z),
    f = r.round().equal(3).select(c.sin().mul(l.w), 0)
  return D('Citadel', geometry, ot(...a, Z, J, C(l.xyz), C(s.rgb.max(0.001).pow(2.2)), C(r), C(n)), {
    side: j,
    positionNode: position.add(P(0.09, 0, 0.077).mul(f)),
  })
}
/**
 * @param {GPU.BufferGeometry} e
 * @param {App.FlameRows} a
 * @param {GPU.TextureNode} o
 * @param {App.ForgeHeat} l
 * @param {Partial<ReturnType<typeof Bt>>} s
 */
function St(e, a, o, l, s) {
  let /** @type {App.ForgeInputs} */ r = [o, _(o), l],
    n = Y.mul(M(q, 0)),
    i = D('Sky', new Se(2, 2, 2), (s.sky ?? tt)(...r, C(q)), {
      vertexNode: I.mul(M(n.xyz, 1)).xyww,
      side: ge,
      depthWrite: !1,
    })
  ;((i.frustumCulled = !1), (i.renderOrder = 1))
  let c = (s.wall ?? Ct)(e, r, l),
    f = q,
    position = /** @type {typeof Ee & App.MatrixColumn} */ (Ee).element(0),
    v = P(position.x.add(1e-5), 0, position.z)
      .normalize()
      .mul(O().x.mul(0.55))
      .add(P(0, O().y.sub(0.023), 0)),
    b = D('Braziers', Ie(a), rt(...r, O(), S('seed', 'float')), {
      ...ut,
      side: j,
      forceSinglePass: !0,
      positionNode: f.add(v.mul(S('flameSize', 'float'))),
    }),
    p = new Group().add(c, i, b)
  return (s.decorate?.(p, r), p)
}
/** @param {GPU.BufferGeometry} geometry */
function fe(geometry) {
  let geometry2 = new le(1, 1),
    instancedBufferGeometry = new InstancedBufferGeometry()
  return (
    instancedBufferGeometry.setIndex(geometry2.index),
    instancedBufferGeometry.setAttribute('position', geometry2.attributes.position),
    instancedBufferGeometry.setAttribute('center', new InstancedBufferAttribute(geometry.attributes.position.array, 3)),
    instancedBufferGeometry.setAttribute('spark', new InstancedBufferAttribute(geometry.attributes.spark.array, geometry.attributes.spark.itemSize)),
    (instancedBufferGeometry.instanceCount = geometry.attributes.position.count),
    instancedBufferGeometry
  )
}
/**
 * @param {App.FlameRows} e
 * @param {App.ForgeHeat} a
 */
function Ft(e, a) {
  let o = fe(Oe(e)),
    position = S('spark', 'vec4'),
    s = a.mul(position.x).add(position.y).fract(),
    r = s.mul(4).add(position.y.mul(31)),
    n = s.mul(0.56).add(0.3),
    i = P(r.sin().mul(n), s.mul(position.z), r.cos().mul(n)),
    c = Y.mul(M(S('center', 'vec3').add(i), 1)),
    f = c.z.negate(),
    u = I.mul(c),
    fraction = position.w.mul(E.y).mul(/** @type {typeof I & App.MatrixColumn} */ (I).element(1).y).div(f.max(0.5)).clamp(1, 9),
    v = r.mul(6).add(a.mul(9)).sin().mul(0.26).add(0.74),
    b = C(s.mul(Math.PI).sin().mul(v).mul(f.smoothstep(0.3, 3.7))),
    p = q.xy.mul(2),
    g = C(p),
    w = g.dot(g).oneMinus().max(0).pow(2),
    h = D('Embers', o, M(P(4.8, 1.03, 0.094).mul(w).mul(b), 1), {
      ...ut,
      vertexNode: M(u.xy.add(p.mul(fraction).mul(u.w).div(E)), u.zw),
    })
  return ((h.frustumCulled = !1), h)
}
/**
 * @param {GPU.Scene} e
 * @param {GPU.WebGPURenderer} a
 * @param {Partial<ReturnType<typeof Bt>>} [o]
 */
async function ht(e, a, o = {}) {
  let [{ walls, fires }, texture] = await Promise.all([
    (o.build ?? Ne)(),
    loadTexture(new Pe(), texturePath('basalt')),
  ])
  ;((texture.colorSpace = we),
    (texture.flipY = !1),
    (texture.wrapS = texture.wrapT = be),
    (texture.anisotropy = Math.min(8, a.getMaxAnisotropy())))
  let n = y(0),
    noise = ce(We()),
    c = St(walls, fires, noise, n, o),
    f = new Ze(256, {
      type: ye,
      generateMipmaps: !0,
      minFilter: xe,
    }),
    { environment, environmentIntensity, fog } = e,
    { groundOffset } = e.userData,
    p = Ve(e),
    g = y(new Vector3(100, 0, 100)),
    w = y(new Vector3(100, 0, 100)),
    h = y(new Vector3()),
    x = y(new Vector3()),
    z = Array.from(
      {
        length: 3,
      },
      () => y(new Vector4(0, 0, 0, 0)),
    ),
    F = y(0),
    k = Array.from(
      {
        length: o.contacts ?? 6,
      },
      () => new Vector4(0, 0, 0, 0),
    ),
    L = 0,
    A = ce(texture),
    H = Ke(f.texture),
    shadowNode = Qe(p.moon)
  p.moon.shadow.shadowNode = shadowNode
  let te = o.ground ?? new le(50, 50).rotateX(-Math.PI / 2),
    B = D(
      'Basalt',
      te,
      /** @type {App.ForgeFloorShader} */ (o.floor ?? it)(
        noise,
        _(noise),
        n,
        A,
        _(A),
        H,
        _(H),
        Z,
        J,
        a.shadowMap.enabled ? /** @type {typeof shadowNode & {r: GPU.Node<'float'>}} */ (shadowNode).r : 1,
        g,
        w,
        h,
        x,
        .../** @type {[App.ForgeImpulse, App.ForgeImpulse, App.ForgeImpulse]} */ (z),
        F,
        .../** @type {App.SixVectors | App.ForgeFeet} */ (k.map((d) => y(d))),
      ),
    )
  ;((B.receiveShadow = !0), (e.userData.groundOffset = B.position.y = -0.009))
  let G = Ft(fires, n)
  function U() {
    for (let d of [c, B, G])
      (d.removeFromParent(),
        d.traverse((mesh) => {
          ;(/** @type {App.ForgeMesh} */ (mesh).geometry?.dispose(), /** @type {App.ForgeMesh} */ (mesh).material?.dispose())
        }))
    ;(e.remove(...p.lights),
      Object.assign(e, {
        environment,
        environmentIntensity,
        fog,
      }),
      groundOffset === void 0 ? delete e.userData.groundOffset : (e.userData.groundOffset = groundOffset),
      shadowNode.dispose(),
      f.dispose(),
      texture.dispose(),
      noise.value.dispose())
  }
  try {
    let scene = new Scene()
    ;((scene.background = new Color(1517110)), scene.add(c))
    let t = new qe(0.1, 92, f)
    ;((t.position.y = 1), t.update(a, scene))
  } catch (d) {
    throw (U(), d)
  }
  return (
    (e.environment = f.texture),
    (e.environmentIntensity = 0.57),
    e.add(c, B, G),
    {
      dispose: U,
      noise,
      /** @param {number} d */
      setShadowSize(d) {
        p.moon.shadow.mapSize.set(d, d)
      },
      /**
       * @param {GPU.Vector3} d
       * @param {GPU.Vector3} t
       */
      setLight(d, t) {
        ;(h.value.copy(d), x.value.copy(t))
      },
      /** @param {GPU.Camera} d */
      drawReflectedCast(d) {
        let shadow = p.moon.shadow,
          autoUpdate = shadow.autoUpdate
        ;((shadow.autoUpdate = !1), (c.visible = B.visible = G.visible = !1))
        try {
          a.render(e, d)
        } finally {
          ;((c.visible = B.visible = G.visible = !0), (shadow.autoUpdate = autoUpdate))
        }
      },
      /**
       * @param {number} d
       * @param {number} t
       * @param {GPU.Camera} T
       * @param {number[]} N
       * @param {number[]} W
       * @param {App.ForgeContacts} se
       * @param {boolean} pe
       */
      update(d, t, T, N, W, se, pe) {
        if (((F.value = pe ? 1 : 0), pe && se.sampleContacts(k), d < n.value))
          for (let zt of z) zt.value.w = 0
        ;((n.value = d), N && g.value.fromArray(N), W && w.value.fromArray(W), p.update(T, d))
      },
      /**
       * @param {number} d
       * @param {number} t
       * @param {number} T
       * @param {number} N
       */
      impact(d, t, T, N) {
        ;(z[L].value.set(d, t, T, N), (L = (L + 1) % z.length))
      },
    }
  )
}
var vt = {
    transparent: !0,
    blending: oe,
    depthWrite: !1,
    fog: !1,
  },
  Lt = R(`
  fn forgeDiadem(flare: f32, height: f32, pixel: vec2f, heat: f32, t: f32, shown: f32) -> vec4f {
    let threshold = fract(52.982*fract(dot(floor(pixel),vec2f(.06711056,.00583715))));
    if (shown < .995 && threshold > shown) { discard; }
    let glow = .83 + .17*sin(6.*height + t*3.4);
    let alloy = vec3f(.12,.09,.085)*flare;
    let vein = smoothstep(.43,1.,flare);
    return vec4f(alloy + vec3f(1.,.049,.003)*vein*(.24+.59*heat)*glow,1.);
  }`)
/**
 * @param {GPU.Mesh<GPU.BufferGeometry, GPU.Material>} e
 * @param {App.ForgeHeat} a
 * @param {App.ForgeHeat} o
 * @param {App.ForgeHeat} l
 */
function Pt(e, a, o, l) {
  let position = q,
    n = X(0.62, 0.78, position.xy.length()).mul(0.21).add(0.13).mul(a).add(1)
  ;(e.material.dispose(),
    (e.material = Object.assign(new $(), {
      fog: !1,
      side: j,
      positionNode: P(position.xy.mul(n), position.z),
      fragmentNode: Lt(S('facet', 'float'), C(position.y), Xe.xy, a, o, l),
    })))
}
var Mt = R(
  `
  fn forgeMantle(n: texture_2d<f32>, s: sampler, pos: vec3f, heat: f32, t: f32, shown: f32) -> vec4f {
    let stream = vec2f(73.*pos.z, t*-3.1);
    let coord = pos.xy*vec2f(2.,3.);
    let bend = .61*(forgeField(n,s,coord+stream)-.5);
    let noise = .63*forgeField(n,s,coord*2.+stream) + .37*forgeField(n,s,coord*4.+2.*stream);
    let h = pos.y;
    let body = 1.-abs(pos.x+bend*h)-h*1.22+.9*(noise-.5);
    let wisp = smoothstep(.065,.71,body);
    let margin = smoothstep(.0,.24,h)*(1.-smoothstep(.62,1.,abs(pos.x)))*(1.-smoothstep(.71,1.,h));
    let flame = mix(vec3f(.68,.014,.001),vec3f(1.82,.16,.007),wisp*wisp);
    return vec4f(flame*wisp*margin*(.34+.38*heat)*shown,1.);
  }`,
  [et],
)
/**
 * @param {GPU.Mesh<GPU.BufferGeometry, GPU.Material>} e
 * @param {App.ForgeHeat} a
 * @param {App.ForgeHeat} o
 * @param {App.ForgeHeat} l
 * @param {GPU.TextureNode} s
 */
function qt(e, a, o, l, s) {
  let { uLeft, uRight, uFacing } = /** @type {App.ForgeMantle} */ (e).material.uniforms,
    c = y(uLeft.value),
    f = y(uRight.value),
    u = y(uFacing.value),
    position = q,
    v = position.z.sub(2).mul(0.5),
    b = X(0.2, 0.94, a),
    p = He(f, c, v.mul(0.74).add(0.5)).sub(u.mul(0.29)),
    g = c
      .sub(f)
      .mul(v)
      .mul(b.mul(0.18).add(0.25))
      .sub(u.mul(0.24))
      .add(P(0, b.mul(0.54).add(0.76), 0)),
    w = Y.mul(M(p.add(g.mul(position.y)), 1)),
    h = M(position.x.mul(b.mul(0.12).add(0.17)), 0, 0, 0)
  ;(e.material.dispose(),
    (e.material = Object.assign(new $(), vt, {
      vertexNode: I.mul(w.add(h)),
      fragmentNode: Mt(s, _(s), C(position), a, o, l),
    })))
}
/**
 * @param {GPU.Mesh<GPU.BufferGeometry, GPU.Material>} mesh
 * @param {App.ForgeHeat} a
 * @param {App.ForgeHeat} o
 * @param {App.ForgeHeat} l
 */
function At(mesh, a, o, l) {
  let geometry = fe(mesh.geometry),
    r = /** @type {GPU.InstancedBufferAttribute} */ (geometry.attributes.center).setUsage(ke),
    position = S('spark', 'vec3'),
    i = o.mul(1.34).add(position.x).fract(),
    c = a.mul(0.69).add(0.31),
    f = S('center', 'vec3').add(
      i.mul(P(position.y.mul(64).add(i).sin().mul(0.32), position.y.add(0.41).mul(c), position.z.mul(54).add(i).cos().mul(0.32))),
    ),
    u = Y.mul(M(f, 1)),
    m = u.z.negate(),
    v = I.mul(u),
    fraction = E.y.mul(0.026).mul(position.z.add(0.31)).mul(/** @type {typeof I & App.MatrixColumn} */ (I).element(1).y).div(m.max(0.5)).clamp(1, 12),
    p = C(
      i
        .mul(Math.PI)
        .sin()
        .mul(c)
        .mul(l)
        .mul(X(0.5, 2.1, m)),
    ),
    g = q.xy.mul(2),
    w = C(g),
    h = w.dot(w).oneMinus().max(0).pow(2),
    x = D(mesh.name, geometry, M(P(1.65, 0.13, 0.008).mul(p).mul(h), 1), {
      ...vt,
      vertexNode: M(v.xy.add(g.mul(fraction).mul(v.w).div(E)), v.zw),
    })
  ;((x.frustumCulled = !1), /** @type {GPU.Object3D} */ (mesh.parent).add(x), mesh.removeFromParent(), mesh.material.dispose(), mesh.geometry.dispose())
  let position2 = /** @type {GPU.BufferAttribute} */ (mesh.geometry.attributes.position),
    F = -1
  return () => {
    ;((x.visible = mesh.visible), F !== position2.version && (r.needsUpdate = !0), (F = position2.version))
  }
}
/**
 * @param {GPU.Scene} e
 * @param {App.ForgeHeat} uHeat
 * @param {App.ForgeHeat} uPulse
 * @param {App.ForgeHeat} uShown
 * @param {GPU.TextureNode} uNoise
 * @param {boolean} r
 */
function gt(e, uHeat, uPulse, uShown, uNoise, r) {
  let group = new Group(),
    i = De(
      group,
      {
        uHeat,
        uPulse,
        uShown,
        uNoise,
      },
      r,
    )
  Pt(/** @type {App.ForgeMesh} */ (group.getObjectByName('Warden crown')), uHeat, uPulse, uShown)
  let /** @type {(() => void) | undefined} */ c
  return (
    r ||
      (qt(/** @type {App.ForgeMesh} */ (group.getObjectByName('Warden mantle fire')), uHeat, uPulse, uShown, uNoise),
      (c = At(/** @type {App.ForgeMesh} */ (group.getObjectByName('Warden sparks')), uHeat, uPulse, uShown))),
    e.add(group),
    {
      /**
       * @param {import('../effects/stage.ts').CrownPose} f
       * @param {boolean} u
       */
      update(f, u) {
        ;(i(f, u), c?.())
      },
      dispose() {
        group.removeFromParent()
        for (let childrenItem of /** @type {App.ForgeMesh[]} */ (group.children)) (childrenItem.material.dispose(), childrenItem.geometry.dispose())
      },
    }
  )
}
var me = R(`
  fn forgePressure(p: vec2f, impulse: vec4f) -> f32 {
    let d = distance(p, impulse.xy) - impulse.z;
    let ring = 1. - smoothstep(0., 3.6, abs(d + .75));
    return impulse.w * ring * ring;
  }`),
  bt = R(
    `
  fn forgeDusk(n: texture_2d<f32>, s: sampler, t: f32, pos: vec3f, heat: f32) -> vec4f {
    let ray = normalize(pos);
    let y = max(ray.y, -.12);
    let q = ray.xz / (.26 + y);
    let shift = t * vec2f(.017,-.011);
    let bank = forgeCloud(n,s,q*1.43 + shift + forgeCloud(n,s,q*3.28 + shift*1.36));
    let ash = smoothstep(.28,.7,bank);
    let blue = mix(vec3f(.057,.06,.14),vec3f(.006,.013,.048),smoothstep(.12,.69,y));
    let dusk = mix(vec3f(.19,.055,.034),vec3f(.119,.043,.069),smoothstep(-.02,.2,y));
    let band = 1.-smoothstep(.033,.29,y+.224*(bank-.5));
    var col = mix(blue,dusk,band)*(.36+.83*ash);
    col += vec3f(.059,.023,.009)*forgeField(n,s,q*vec2f(1.7,3.8)+shift)*band*(.58+.5*heat);
    let d = distance(ray,normalize(vec3f(.42,.277,-1.)));
    let corona = vec3f(1.,.281,.057)*(.36+.64*ash);
    col += corona*(.0031/(.024+d*d)+.52*exp(-158.*abs(d-.072)));
    return vec4f(mix(vec3f(.032,.021,.055),col,smoothstep(.069,.073,d)),1.);
  }`,
    [ee],
  ),
  xt = R(
    `
  fn forgeLava(n: texture_2d<f32>, s: sampler, t: f32, lake: vec2f,
    heat: f32, impulse: vec4f) -> vec4f {
    let p = lake * .77;
    let wind = vec2f(.055,-.095) * t;
    let drift = forgeCloud(n,s,p + wind);
    let value = forgeCloud(n,s,2.92 * p + 2.32 * drift - wind * 1.13);
    let lines = 1. - smoothstep(.01,.088,abs(value-.54));
    var color = mix(vec3f(.087,.004,.008),vec3f(1.12,.102,.009),smoothstep(.32,.74,drift));
    color += vec3f(2.71,.68,.065)*lines*lines*(.26+.74*drift);
    color += forgePressure(lake, impulse) * vec3f(2.46,.32,.016)*(.46+.54*lines);
    color *= (1. - smoothstep(16.8,26.,length(lake))) * (.88+.64*heat);
    return vec4f(color,1.);
  }`,
    [ee, me],
  ),
  yt = R(
    `
  fn forgeVault(n: texture_2d<f32>, s: sampler, t: f32, eye: vec3f,
    p: vec3f, normal: vec3f, pigment: vec4f, board: vec2f, heat: f32, impulse: vec4f) -> vec4f {
    let face = normalize(normal);
    let kind = pigment.w;
    let coord = p.xz + vec2f(.23,-.87)*p.y;
    let grain = forgeField(n,s,coord*37.);
    let soot = forgeField(n,s,coord*1.2)*.67 + forgeField(n,s,vec2f(coord.x*7.4,p.y*1.84))*.33;
    let veil = forgeField(n,s,coord*.32+vec2f(t*.024,-t*.037));
    let mortarWidth = fwidth(p.y);
    let fluteWidth = fwidth(board.x);
    if (kind > 4.5) {
      let reach = length(p.xz);
      let depth = smoothstep(29.,93.,reach);
      let elevation = p.y/max(1.,reach);
      let incline = .5+.5*dot(face,vec3f(-.41,.26,-.87));
      let fog = 1.-smoothstep(.009,.205,elevation+.13*(veil-.5));
      let rock = mix(vec3f(.008,.009,.021),vec3f(.044,.038,.076),depth) * (.55+.67*incline+.25*veil);
      let air = mix(vec3f(.071,.029,.037),vec3f(.146,.052,.043),depth);
      var skyline = mix(rock, air, (.19+.67*fog)*(.59+.53*veil));
      if (kind < 5.5) {
        let edge = smoothstep(.88,.98,abs(sin(p.y*3.62)));
        skyline *= .77+.34*soot+.12*edge;
        skyline += vec3f(.305,.081,.011)*smoothstep(.4,.85,pigment.r)*(.63+.37*veil);
      }
      return vec4f(skyline,1.);
    }
    let moon = max(0.,dot(face,vec3f(-.412,.71,-.571)));
    let side = 1. - min(1.,abs(dot(face,normalize(eye - p))));
    let fire = exp(-.16*abs(p.y-.18)) * (.43+.57*max(0.,-face.y));
    let pool = .33 + .67 * pow(abs(sin(6.*atan2(p.x,p.z+.0001))),12.);
    let wind = 1. + .074*sin(7.8*t+coord.x) - .03*cos(12.1*t-coord.y);
    let key = vec3f(.079,.128,.256)*(.43+moon+.71*side*side)
            + vec3f(.85,.189,.024)*wind*fire*pool*(1.+.4*heat);
    var stone = pigment.rgb*key*(.38+.87*soot+.27*grain);
    if (kind > 3.5) {
      let flow = board * .93 - vec2f(.29,1.3)*t;
      let eddy = textureSampleLevel(n,s,flow*1.6/256.,0.).r;
      let q = (flow + eddy)/256.;
      let turn = mat2x2f(1.72,1.25,-1.25,1.72);
      let plume = .56*textureSampleLevel(n,s,q,0.).r + .28*textureSampleLevel(n,s,turn*q,0.).r
                + .16*textureSampleLevel(n,s,turn*(turn*q),0.).r;
      let shell = smoothstep(0.,3.6,length(board));
      let heart = smoothstep(.27,.8,plume + .19 - .14*shell);
      var molten = mix(vec3f(.42,.014,.002),vec3f(3.6,.322,.016),heart);
      molten += vec3f(4.2,1.96,.3) * pow(heart,3.) * (1. - .84*shell);
      stone = molten * (.354 + .169*heat) * wind;
    } else if (kind > 2.5) {
      stone += pigment.rgb*(.65+.21*sin(board.x*15.)+.11*grain)*vec3f(.54,.22,.17);
    } else if (kind > 1.5) {
      stone = vec3f(2.32,.39,.048) * (.51 + .22*grain + .26*soot) * wind * (1.+.37*heat);
    } else {
      let rise = p.y*1.62+.023*(soot-.5);
      let row = abs(fract(rise+.5)-.5);
      let seam = min(row,.88*abs(fract(.78*board.x + floor(rise)*.5)-.5));
      let mortar = 1.-smoothstep(.004,.023+mortarWidth,seam);
      let flute = pow(.5+.5*cos(28.*board.x),3.) * (1.-smoothstep(.042,.14,fluteWidth));
      let cuff = 1.-smoothstep(.01,.044,abs(abs(fract(.51*p.y)-.5)-.414));
      let cut = (1.-smoothstep(.31,.9,abs(face.y)))*(.22+.71*smoothstep(1.52,2.4,p.y));
      let carving = vec3f(1.-(.59*mortar+.35*flute)*cut)+vec3f(.37,.16,.029)*cuff*cut;
      if (kind > .5) {
        stone += pigment.rgb*(.126+.38*moon+.4*side*side)*(.58+.56*grain);
        stone *= mix(vec3f(1.),carving,.38);
      } else { stone *= carving; }
    }
    let surge = forgePressure(p.xz, impulse) * exp(-.38*max(0.,p.y));
    stone += surge * vec3f(1.,.109,.006) * (.19 + .54*soot + .24*kind);
    let mist = vec3f(.031,.024,.058) + vec3f(.097,.022,.006)*fire*(.3+.7*pool)*(.45+.8*veil);
    return vec4f(mix(stone,mist,.42*smoothstep(8.,51.,distance(eye,p))),1.);
  }`,
    [ee, me],
  ),
  Rt = R(`
  fn forgeLine(d: f32, width: f32, aa: f32) -> f32 {
    return min(1.,width/aa)*(1.-smoothstep(max(0.,width-aa),width+aa,abs(d)));
  }`),
  Dt = R(
    `
  fn forgeCompass(r: f32, turn: f32, aa: f32) -> vec3f {
    let sector = turn*12.;
    let phase = floor(sector+.5);
    let angle = (sector-phase)*.5235987756;
    let x = cos(angle)*r;
    let y = sin(angle)*r;
    let side = abs(y);
    let ridge = 5.36-3.06*fract(phase*.5);
    let ray = side - min((x-1.19)*.25,(ridge-x)*.35/(ridge-2.6));
    let leaf = forgeLine(ray,.017,aa);
    let facet = (1.-smoothstep(-aa,aa,ray))*(.3+.68*smoothstep(-aa,aa,y));
    let ring = min(abs(r-5.74),abs(r-11.83));
    let rail = min(abs(ring-.138),abs(ring-.267));
    let inner = min(abs(r-.84),abs(r-1.06));
    let cut = min(abs(ray),min(rail,min(inner,ring)));
    let outer = abs(x-11.45)+side*.63-.42;
    let filigree = max(forgeLine(outer,.026,aa),forgeLine(outer+.186,.023,aa));
    let dash = abs(fract(sector * 6.+.5)-.5)*r*.08726646;
    let teeth = forgeLine(dash,.036,aa)*forgeLine(ring-.191,.074,aa);
    var brass = max(leaf,forgeLine(ring,.032,aa));
    brass = max(brass,max(forgeLine(inner,.019,aa),forgeLine(rail,.012,aa)));
    brass = max(brass,max(teeth,filigree));
    return vec3f(brass,facet,forgeLine(cut,.069,aa));
  }`,
    [Rt],
  ),
  wt = R(
    `
  fn forgePaving(n: texture_2d<f32>, s: sampler, t: f32,
    stone: texture_2d<f32>, rock: sampler, reflection: texture_cube<f32>, probe: sampler,
    eye: vec3f, point: vec3f, visibility: f32, hero: vec3f, boss: vec3f,
    lightPosition: vec3f, lightRgb: vec3f, q0: vec4f, q1: vec4f, q2: vec4f,
    contacts: f32, heelL: vec4f, toeL: vec4f, heelR: vec4f, toeR: vec4f,
    headA: vec4f, headB: vec4f, bossL: vec4f, ballL: vec4f, bossR: vec4f, ballR: vec4f,
    heat: f32, impulse: vec4f) -> vec4f {
    let p = point.xz;
    let r = length(p);
    let angle = atan2(p.y,p.x+.00001)/6.2831853;
    let aa = max(.001,.54*max(length(dpdx(p)),length(dpdy(p))));
    let row = floor(r/1.46);
    let count = 4.*(row+1.);
    let arc = abs(fract(angle*count+fract(row*.5))-.5)*r*6.2831853/count;
    let seam = min(arc,abs(fract(r/1.46+.5)-.5)*1.46);
    let gap = forgeLine(seam,.016,aa)*smoothstep(.78,1.44,r);
    let coord = p*.142;
    let h = textureSample(stone,rock,coord).g;
    let d = vec2f(.00104,0.);
    let slope = h - vec2f(textureSample(stone,rock,coord+d).g,textureSample(stone,rock,coord+d.yx).g);
    let grit = forgeField(n,s,p*44.);
    let wear = .57*forgeField(n,s,p*.92)+.43*forgeField(n,s,p*4.31);
    let polish = smoothstep(.25,.78,.4*forgeField(n,s,p*.35)+.6*wear+.1*grit);
    let normal = normalize(vec3f(slope.x*3.71,1.,slope.y*3.71));
    let view = normalize(eye-point);
    let facet = normalize(mix(vec3f(0.,1.,0.),normal,.35-.21*polish));
    let fresnel = pow(1.-saturate(dot(view,facet)),3.);
    let ray = reflect(-view,facet);
    let along = dot(p,ray.xz);
    let scale = max(.0001,dot(ray.xz,ray.xz));
    let dist = (-along + sqrt(max(0.,along*along-scale*(dot(p,p)-18.5*18.5))))/scale;
    let dir = point+ray*dist-vec3f(0.,1.,0.);
    let reflected = min(vec3f(2.45),textureSampleBias(reflection,probe,vec3f(-dir.x,dir.yz),3.1-1.66*polish).rgb);
    let moon = vec3f(-.412,.71,-.571);
    let bright = max(0.,dot(moon,normal));
    let spec = pow(max(0.,dot(normalize(moon+view),normal)),18.+72.*polish);
    let shade = .15+.85*visibility;
    let rough = (.59+.54*grit+.34*wear)*(.021+.33*h);
    var basalt = vec3f(.36,.432,.65)*rough*(.46+bright*shade);
    let etch = forgeCompass(r,angle,aa);
    basalt *= (1.-.72*gap)*(1.-.59*etch.z);
    basalt += vec3f(.036,.059,.103)*spec*shade;
    basalt += reflected*(.055+.25*fresnel)*(.16+.84*polish);
    let gold = etch.x*smoothstep(.11,.47,.33*grit+.41*wear+2.*h);
    var brass = vec3f(.251,.114,.032)*shade*(.56+.57*bright+.51*grit+1.32*spec);
    brass += vec3f(.48,.29,.12)*reflected;
    var color = mix(basalt,brass,.9*gold+.095*etch.y*(1.-gold));
    color += forgeHammerLight(lightPosition,lightRgb,point,color,normal,ray,polish,fresnel,grit);
    color += forgePressure(p,impulse)*vec3f(1.,.127,.007)*(.72*gap+1.38*gold+.11*etch.y+.064*grit);
    color += vec3f(1.,.158,.008)*(.078+heat*.18)*exp(-1.94*abs(r-12.54));
    let delta = p-hero.xz;
    let offset = p-boss.xz;
    let ranges = vec2f(dot(delta,delta),dot(offset,offset));
    let height = max(vec2f(0.),vec2f(hero.y,boss.y))*1.4;
    let aura = exp(-ranges/vec2f(1.1664,2.4649)-height);
    color += vec3f(.097,.054,.016)*aura.x;
    color += vec3f(.246,.042,.006)*aura.y*(.79+.78*heat);
    var ao = vec2f(.78,.9)*exp(-ranges/vec2f(.3136,.8836)-height);
    if (contacts > .5) {
      let boots = max(forgeContact(p,heelL,toeL,.18),forgeContact(p,heelR,toeR,.18));
      let hammer = forgeContact(p,headA,headB,.48);
      let greaves = max(forgeContact(p,bossL,ballL,.31),forgeContact(p,bossR,ballR,.31));
      ao = max(ao*vec2f(.42,.59),vec2f(max(boots,hammer),greaves)*(.72+.17*shade));
    }
    color *= (1.-ao.x)*(1.-ao.y);
    let shocks = array<vec4f,3>(q0,q1,q2);
    for (var i=0; i<3; i++) {
      let quake = shocks[i];
      let age = t-quake.z;
      if (quake.w==0. || age<0. || age>2.65) { continue; }
      let radius = distance(p,quake.xy);
      let front = clamp(age*14.,.001,9.);
      let wave = (radius-front+.4*(wear-.5))/(.11+age*.31);
      let cracks = max(1.-smoothstep(.014,.048,h),gap);
      var flash = (1.-smoothstep(.0,.91,radius/front))*(.035+3.8*cracks);
      flash += exp(-wave*wave)*(1.-smoothstep(.12,.83,age))*(.043+1.2*cracks+.38*grit);
      let fire = select(vec3f(1.,.56,.17),vec3f(1.,.137,.016),quake.w>0.);
      color += fire*abs(quake.w)*exp(-1.31*age)*flash;
    }
    let mist = 1.-exp(-.012*max(0.,distance(eye,point)-5.));
    return vec4f(mix(color,vec3f(.057,.046,.078),mist),1.);
  }`,
    [ee, Dt, me, at, st],
  )
/**
 * @param {App.ForgeHeat} e
 * @param {App.ForgeImpulse} a
 */
function Bt(e, a) {
  return {
    build: Ae,
    ground: new Fe(12.66, 144).rotateX(-Math.PI / 2),
    contacts: 10,
    floor: /** @type {(...o: App.ForgeFloor) => GPU.Node<'vec4'>} */ (...o) => wt(...o, e, a),
    sky: /** @type {typeof tt} */ (...o) => bt(...o, e),
    /**
     * @param {GPU.BufferGeometry} o
     * @param {App.ForgeInputs} l
     * @param {App.ForgeHeat} s
     */
    wall(o, l, s) {
      let r = S('finishData', 'vec4'),
        n = q,
        i = O().x.mul(4.6).add(O().y.mul(1.35)).add(s.mul(2.4)).sin(),
        c = r.w.equal(3).select(i.mul(0.13).mul(X(2.2, 8.8, n.y).oneMinus()), 0),
        position = n.xz.mul(c).div(n.xz.length().max(0.01)),
        u = C(Je).mul(Ye)
      return D('Forge vault', o, yt(...l, Z, J, u, r, O(), e, a), {
        side: j,
        positionNode: n.add(P(position.x, 0, position.y)),
      })
    },
    /**
     * @param {GPU.Group} o
     * @param {App.ForgeInputs} l
     */
    decorate(o, l) {
      let s = new Le(10, 31, 96).rotateX(-Math.PI / 2),
        r = D('Forge moat', s, xt(...l, J.xz, e, a))
      ;((r.renderOrder = 0.5), o.add(r))
    },
  }
}
/** @param {GPU.WebGPURenderer} e */
function de(e) {
  let a = /** @type {ReturnType<typeof Re<App.ForgeHeat>> & {albedo?: ReturnType<typeof bossTexture>}} */ (Re(y(0))),
    o = /** @type {App.RenderBackend} */ (e.backend)?.device?.limits?.maxTextureDimension2D ?? 0
  return ((a.albedo = bossTexture(o, graphicsSettings.value)), a)
}
/**
 * @param {GPU.Scene} e
 * @param {GPU.WebGPURenderer} a
 * @param {boolean} o
 */
async function kt(e, a, o, bossFinish = de(a)) {
  let uHeat = bossFinish.uniforms.uHeat,
    r = y(0),
    n = y(1),
    vector4 = new Vector4(0, 0, 0, 0),
    c = await ht(e, a, Bt(uHeat, y(vector4))),
    f = gt(e, uHeat, r, n, c.noise, o),
    /** @type {App.ForgeBoss | undefined} */ u,
    m = 1
  return {
    ...c,
    bossFinish,
    impulse: vector4,
    /**
     * @param {number} v
     * @param {number} b
     * @param {GPU.Camera} p
     * @param {number[]} g
     * @param {number[]} w
     * @param {App.ForgeContacts} h
     * @param {boolean} x
     * @param {App.WardenRenderOptions['battle']} z
     */
    update(v, b, p, g, w, h, x, z, F = 1) {
      let boss = z.boss,
        L = u !== boss || v < r.value
      u = boss
      let A = ((boss.phase ?? 1) - 1) * 0.5
      ;(L
        ? ((uHeat.value = A), (m = 1), (vector4.w = 0))
        : ((uHeat.value = ie.damp(uHeat.value, A, 3.7, b)), (m = ie.damp(m, boss.hp <= 0 ? 0 : 1, 6.3, b))),
        (r.value = v),
        (n.value = m * F * (boss.opacity ?? 1)),
        f.update(/** @type {App.ForgeBoss & import('../effects/stage.ts').CrownPose} */ (boss), L),
        c.update(v, b, p, g, w, h, x))
    },
    dispose() {
      ;(f.dispose(), c.dispose())
    },
  }
}
/**
 * @param {HTMLCanvasElement} e
 * @param {App.BattleCamera} a
 * @param {URLSearchParams} o
 * @param {App.WardenRenderOptions} l
 * @param {App.DeviceLost} s
 */
async function createCombatView(e, a, o, l, s) {
  let { battle, library, graphics, body, accents, weaponFX } = l,
    { renderer, device, detach } = await $e(e, s),
    { camera, reduced } = a,
    scene = new Scene(),
    flags = lt(o),
    /** @type {Awaited<ReturnType<typeof kt>> | undefined} */ x,
    /** @type {Awaited<ReturnType<typeof ct>>} */ z,
    /** @type {ReturnType<typeof mt>} */ F,
    /** @type {ReturnType<typeof ft>} */ impact,
    /** @type {ReturnType<typeof nt>} */ pipeline,
    /** @type {ReturnType<typeof observeViewport>} */ A,
    /** @type {ReturnType<typeof Ue>} */ H,
    /** @type {ReturnType<typeof pt>} */ V
  // ct waits for N, so the arena is installed before binding its render passes.
  /** @typedef {Awaited<ReturnType<typeof kt>>} Arena */
  function te() {
    ;(detach(), A?.dispose(), pipeline?.dispose(), F?.dispose(), impact?.dispose(), z?.dispose(), x?.dispose(), H?.dispose())
  }
  /** @param {App.CombatTier} t */
  function B(t) {
    ;(A.setPixelLimit(t.pixels), /** @type {Arena} */ (x).setShadowSize(t.shadow), pipeline.configure(t))
  }
  try {
    let t = de(renderer),
      T = body(renderer, o),
      N = kt(scene, renderer, reduced, t).then((W) => {
        x = W
      })
    ;((z = await ct(scene, library, T, t, battle, reduced, N)),
      (impact = ft(scene, /** @type {Arena} */ (x), battle)),
      (F = mt(scene, battle, accents, weaponFX, reduced, {
        impact,
        impulse: /** @type {Arena} */ (x).impulse,
        noise: /** @type {Arena} */ (x).noise,
      })),
      (pipeline = nt(renderer, scene, camera, /** @type {Arena} */ (x), impact, flags)),
      graphics.connect(renderer, void 0, {
        name: 'WebGPU Ultra/' + device.adapterInfo?.architecture,
        timer: dt(device, o.get('profile') === '1' ? 12 : 1),
      }),
      (A = observeViewport(
        e,
        camera,
        renderer,
        {
          setSize() {},
        },
        graphics.tier.pixels,
      )),
      B(graphics.tier),
      A.sync(),
      (H = Ue(e)),
      (V = pt(
        {
          renderer,
          device,
          pipeline,
          impact,
          reduced,
          flags,
        },
        /** @param {() => void} W @param {boolean} se */ (W, se) => {
          F.prepare(() => z.prepare(W), se)
        },
      )))
  } catch (t) {
    throw (graphics.renderer && graphics.dispose(), te(), await renderer.dispose(), t)
  }
  let G = [],
    U = []
  /** @param {number} t */
  function d(t) {
    ;(impact.update(renderer, battle, graphics.tier, !reduced, camera, flags.particles), V.render(battle, t))
  }
  return {
    dispose: te,
    /** @returns {App.UltraTargets} */
    readTargets() {
      let tier = graphics.tier
      return {
        renderer: 'webgpu-ultra',
        width: e.width,
        height: e.height,
        hdr: !0,
        samples: 0,
        taa: flags.aa && tier.fxaa,
        fxaa: !flags.aa && tier.fxaa,
        reflections: flags.reflections && tier.shadow >= 1024,
        ao: flags.ao && tier.shadow >= 1024,
        bloom: flags.bloom && tier.bloom,
        fog: flags.fog && tier.bloom,
        particles: flags.particles && !reduced && !!impact.fields,
      }
    },
    prepare: V.prepare,
    sync() {
      let t = graphics.sample()
      t && B(t)
      let T = A.sync()
      return (T && (graphics.reset(), pipeline.reset()), T || !!t)
    },
    redraw() {
      d(0)
    },
    reset() {
      ;(F.reset(), pipeline.reset())
    },
    /**
     * @param {App.WardenRenderOptions["battle"]} t
     * @param {number} T
     * @param {boolean} N
     */
    render(t, T, N) {
      // 骨架挂点在绘制前由角色装配写入。
      let W = je(/** @type {App.WardenRenderOptions['battle'] & import('../effects/stage.ts').StageFrame} */ (t), T, a, z, null, N)
      ;(_e(/** @type {App.WardenRenderOptions['battle'] & import('../effects/stage.ts').StageFrame} */ (t), /** @type {Arena} */ (x)),
        (G[0] = t.hero.x),
        (G[1] = t.hero.y),
        (G[2] = t.hero.z),
        (U[0] = t.boss.x),
        (U[1] = t.boss.y),
        (U[2] = t.boss.z),
        /** @type {Arena} */ (x).update(t.visualTime, T, camera, G, U, z, flags.contacts, t, W),
        F.update(/** @type {App.WardenRenderOptions['battle'] & import('../effects/stage.ts').StageFrame} */ (t).actors, /** @type {App.WardenRenderOptions['battle'] & import('../effects/stage.ts').StageFrame} */ (t).events, T, camera, t.clock, /** @type {App.WardenRenderOptions['battle'] & import('../effects/stage.ts').StageFrame} */ (t).dangers),
        H.update(camera, t.lock),
        d(T))
    },
  }
}
export { createCombatView }
