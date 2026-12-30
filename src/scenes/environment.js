/** @import * as E from './environment/contracts.ts' */
/** @import * as App from '../../types/index.ts' */
/** @import * as Fx from '../effects/contracts.ts' */
// 后处理、窗口同步和场景创建。
/** @import * as THREE from 'three' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
import { fragmentSource10 } from '../shaders/environment-sources.ts'
import '../animation/lion-rig.ts'
import '../animation/lion.js'
import { b as oa, d as sa } from '../effects/impact.js'
import '../rendering/visibility.js'
import '../core/random.ts'
import { a as ea } from '../effects/beam.js'
import { g as Ks } from '../animation/motion-rig.js'
import { k as na } from '../effects/particles.js'
import { e as ta } from '../animation/skeleton.js'
import { observeViewport } from '../rendering/viewport.js'
import '../effects/brush-strokes.js'
import { Fc as ze, Gc as Vector2, Ic as Vector3, Mc as Vector4, Ne as WebGLRenderer, Oc as WebGLRenderTarget, Xc as Scene, _ as ks, _d as ShaderMaterial, e as ws, se as PerspectiveCamera, za as Ps } from '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../core/exports.ts'
import { Ye, fe, Fi, at, position, _i, fa, ua } from './environment/arena-layout.js'
import { ya } from './environment/architecture.js'
import { Ia } from './environment/sky-and-body.js'
import { Ba, nn } from './environment/animation-data.js'
import './environment/bone-map.js'
import './environment/rig.js'
import { loadLionModel, Cr, On, Fr } from './environment/model-loader.js'
import { Fo, pn, $t } from './environment/hazard-materials.js'
import './environment/floor-effects.js'
import './environment/paw-trails.js'
import './environment/impact.js'
import './environment/solar-effects.js'
import { zi } from './environment/gate-effects.js'

var pl = `
  varying vec2 coord;
  void main(){
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`
function ls(/** @type {E.Uniforms} */ uniforms, /** @type {string} */ e) {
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
function createBloomPipeline(/** @type {THREE.WebGLRenderer} */ canvas, /** @type {boolean} */ e) {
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
      render: (/** @type {THREE.Scene} */ W, /** @type {THREE.PerspectiveCamera} */ I) => canvas.render(W, I),
    }
  let context = /** @type {WebGL2RenderingContext} */ (canvas.getContext()),
    r = context.getInternalformatParameter(context.RENDERBUFFER, context.RGBA16F, context.SAMPLES)?.some((/** @type {number} */ W) => W >= 2) ? 2 : 0,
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
      value: /** @type {THREE.Texture|null} */ (null),
    },
    extract = {
      value: !1,
    },
    detail = {
      value: /** @type {THREE.Texture|null} */ (null),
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
      value: /** @type {THREE.Texture|null} */ (p[0].texture),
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
    /** @type {string|null} */ fallback = null
  function k(/** @type {E.Tier} */ W) {
    let I = W.bloom ? (W.samples ? 5 : 4) : 0,
      _ = Math.min(W.samples, r)
    return (
      (fallback = W.samples && !_ ? 'no-msaa' : null),
      samples === _ && bloomLevels === I ? P : ((samples = _), (bloomLevels = I), (scatter.value = bloomLevels ? p[0].texture : null), (P = !0), !0)
    )
  }
  function F(/** @type {number} */ W, /** @type {number} */ I) {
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
  function A(/** @type {ReturnType<typeof ls>} */ W, /** @type {THREE.WebGLRenderTarget} */ I, /** @type {THREE.WebGLRenderTarget|null} */ _) {
    ;((source.value = I.texture), texel.value.set(1 / I.width, 1 / I.height), canvas.setRenderTarget(_), W.render(canvas))
  }
  function C(/** @type {number} */ W) {
    for (let index = 0; index < W; index++) ((extract.value = index === 0), A(y, index ? i[index - 1] : target, i[index]))
    let I = i[W - 1]
    for (let index2 = W - 2; index2 >= 0; index2--) ((detail.value = i[index2].texture), A(v, I, p[index2]), (I = p[index2]))
    V = !0
  }
  function j(/** @type {THREE.Scene} */ W, /** @type {THREE.PerspectiveCamera} */ I, /** @type {App.LionImpulse} */ _) {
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
function watchViewport(/** @type {HTMLCanvasElement} */ n, /** @type {THREE.PerspectiveCamera} */ camera, /** @type {THREE.WebGLRenderer} */ renderer, /** @type {E.Scaler} */ renderer2, /** @type {boolean} */ r) {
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
      setPixelLimit(/** @type {number} */ p) {
        a !== p && ((a = p), i())
      },
    }
  )
}
/** @template T */
function gl(/** @type {HTMLCanvasElement} */ n, /** @type {THREE.PerspectiveCamera} */ e, /** @type {E.Renderer} */ o, /** @type {E.Pipeline<T>} */ t, /** @type {Pick<ReturnType<typeof Ia>,'setShadowSize'>} */ r, /** @type {E.Tier} */ a) {
  let s = observeViewport(n, e, o, t, a.pixels)
  function i(/** @type {E.Tier} */ p) {
    r.setShadowSize(p.shadow)
    let l = t.applyTier(p)
    return (s.setPixelLimit(p.pixels), s.sync(/** @type {boolean|undefined} */ (l)))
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
/** @template {E.Renderer} R @template {E.Skills} T @param {E.SceneOptions} [a] */
async function ml(/** @type {R} */ n, /** @type {boolean} */ e, /** @type {E.PipelineFactory<R>|undefined} */ o, /** @type {InstanceType<typeof Ks>} */ t, /** @type {E.EffectsFactory<T>} */ r, a) {
  let scene = new Scene(),
    perspectiveCamera = new PerspectiveCamera(44, 1, 0.075, 430),
    backdrop = a?.backdrop,
    scenery = Ia(/** @type {THREE.Scene} */ (backdrop ?? scene))
  backdrop && ((scene.fog = /** @type {THREE.Fog|null} */ (backdrop.fog)), scene.add(backdrop))
  let h = Ba(),
    /** @type {BoundariesTypes.BeamScene} */ d,
    /** @type {E.DrawBeam} */
    g,
    vector3 = new Vector3(),
    [c, lion] = await Promise.all([ta(scene, /** @type {import("../animation/library.ts").Wardrobe} */ (t), h.pose, o?.(n), a), loadLionModel(void 0, e), scenery.ready]),
    view = zi(scene, ya, lion),
    skills = r(scene, /** @param {Parameters<E.DrawBeam>} S */ (...S) => g(...S), {
      targetChest: vector3,
      impactScale: {
        parry: 0.23,
        heavy: 0.27,
        bolt: 0.45,
        hit: 0.32,
        hurt: 0.21,
      },
    }),
    /** @type {Fx.Frame[]} */
    w = [],
    /** @type {Omit<E.Sky,"events"|"player">&{player:E.Point|null;events?:E.Hit[]}} */ b = {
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
  function x(/** @type {E.Frame} */ S, /** @type {number} */ z, /** @type {E.Recoil|undefined} */ P, /** @type {E.PostRender} */ V) {
    let { battle, boss } = S
    ;(view.pose(S, z), d !== battle && (skills.reset(), (d = battle), (g = ea(battle)), (boss.chest = vector3)), (w.length = 0))
    for (let actor of battle.actors) actor !== boss && w.push(/** @type {Fx.Frame} */ (actor))
    ;(h.update(S, lion), c(w, z))
    let F = view.strike(S, z)
    ;(P?.project(S, z, F, view.fx), skills.update(w, /** @type {Fx.Impact[]} */ (F), z, perspectiveCamera, battle.clock))
    let A = view.cast(S, perspectiveCamera),
      C = On(S.attack),
      trinity = battle.trinity,
      W =
        trinity?.fusion && /** @type {NonNullable<typeof battle.party>} */ (battle.party).length === 3
          ? ze.smoothstep(trinity.t, 0, 0.17) * (1 - ze.smoothstep(trinity.t, 1.54, 1.8))
          : 0,
      I = Math.max(W * 0.96, Fr(S, A))
    ;((b.adjust = z > 0 ? 1 - Math.exp(-z * 9) : 1),
      (b.dark += (I - b.dark) * b.adjust),
      (b.dawn = S.phase === 'victory' ? ze.smoothstep(S.endAge, 0.4, 4.2) : 0),
      (b.time = S.time),
      (b.player = S.player),
      (b.events = /** @type {E.Hit[]} */ (battle.events)),
      (b.shade = S.shade),
      (b.scorch = Cr(S.attack)),
      (b.overview = S.overview ?? 1),
      (n.toneMappingExposure +=
        ((C ? 1.04 : 1.04 - 0.125 * b.dark) - 0.12 * W - n.toneMappingExposure) * b.adjust),
      scenery.update(/** @type {E.Sky} */ (b)),
      V(S, z, /** @type {E.Sky} */ (b)))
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
/** @param {E.PipelineFactory<THREE.WebGLRenderer>} [t] @param {InstanceType<typeof Ks>} [r] @param {E.WeaponFx} [weaponFX] @param {E.Tier} [s] */
async function _u(/** @type {HTMLCanvasElement} */ canvas, e = !1, o = !0, t, r = new Ks(), weaponFX, s) {
  let webGLRenderer = new WebGLRenderer({
    canvas,
    antialias: !s && !e,
    powerPreference: 'high-performance',
  })
  ;((webGLRenderer.toneMapping = ks),
    (webGLRenderer.toneMappingExposure = 1.05),
    (webGLRenderer.shadowMap.enabled = !!s || !e),
    (webGLRenderer.shadowMap.type = ws))
  let p = createBloomPipeline(webGLRenderer, !s && e),
    /** @type {Awaited<ReturnType<typeof ml>>|undefined} */
    l,
    /** @type {ReturnType<typeof gl>|ReturnType<typeof watchViewport>} */
    h
  try {
    l = await ml(webGLRenderer, o, t, r, (/** @type {THREE.Scene} */ x, T, S) =>
      na(x, T, {
        ...S,
        weaponFX,
      }),
    )
    let { camera, scenery } = l
    h = s ? gl(canvas, camera, webGLRenderer, p, scenery, s) : watchViewport(canvas, camera, webGLRenderer, p, e)
  } catch (w) {
    throw (l?.dispose(), p.dispose(), webGLRenderer.dispose(), w)
  }
  let { scene, camera: camera2, view, lion } = /** @type {NonNullable<typeof l>} */ (l),
    draw = (/** @type {E.Frame} */ w, /** @type {number} */ b, /** @type {E.Recoil|undefined} */ x) => /** @type {NonNullable<typeof l>} */ (l).draw(w, b, x, y)
  function y() {
    p.render(scene, camera2, view.fx.impulse)
  }
  async function v() {
    ;(await sa(webGLRenderer, scene, camera2, p.target), view.prepare(y))
  }
  function u() {
    ;(h.dispose(), /** @type {NonNullable<typeof l>} */ (l).dispose())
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
