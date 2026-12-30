// 打开职业预览时选择渲染后端并准备场景，把对应的计时器和角色资源交给舞台。
/** @import * as App from '../../types/index.ts' */
/** @import * as GPU from 'three/webgpu' */
/** @import * as Preview from '../scenes/training-types.ts' */
/** @import * as THREE from 'three' */
import {
  a as R,
  d as T,
  e as q,
  g as A,
  i as V,
  j as J,
  k as K,
  l as Q,
  m as N,
  n as X,
  o as O,
  p as Y,
} from '../rendering/gpu-pipeline.js'
import {
  Ca as D,
  O as M,
  Pa as B,
  Ra as E,
  X as P,
  Xa as I,
  ca as z,
  ea as F,
  q as y,
  ua as U,
} from '../vendor/three-webgpu.js'
import { availablePartners } from '../config/pairs.js'
import '../animation/cloth.js'
import { a as withWarmupVisibility } from '../rendering/visibility.js'
import '../skills/fusion.js'
import { c as G } from '../animation/skeleton.js'
import { createWeaponTrail } from '../effects/weapon-trails.js'
import '../config/outfits.js'
import '../core/loadout.ts'
import '../config/roster.js'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import '../effects/hammer.js'
import '../effects/brush-strokes.js'
import { Ic as Vector3, Vc as Color } from '../vendor/three-webgl.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import { weaponLook } from '../config/rules.js'
import { defineGetters } from '../core/exports.ts'
/**
 * @param {import("three").Scene} t
 * @param {InstanceType<typeof import("./wardrobe.js").c>} s
 * @param {import('../animation/library.ts').CastRequest} a
 */
async function Z(t, s, a) {
  let c = y(0),
    /** @type {ReturnType<typeof V>} */ p,
    /** @type {App.Weapon} */ primary,
    /** @type {App.Weapon | undefined} */ alternate,
    /** @type {ReturnType<typeof J>} */ m,
    i = await G(t, s, a, {
      propModel: K(s.model, c),
      nodeMaterial(e, n, { mannequin, atlas, skinMap }) {
        return mannequin
          ? ((n.needsUpdate = !0), A(e, n, atlas, /** @type {GPU.DataTexture | undefined} */ (skinMap)))
          : ((m = J(n, c, {
              primary,
              alternate,
            })),
            m)
      },
    })
  return {
    /**
     * @param {Awaited<ReturnType<ReturnType<typeof import("./wardrobe.js").e>>>} e
     * @param {import('../../types/index.ts').Weapon} n
     */
    wear(e, n) {
      ;(([primary, alternate] = [n, ...availablePartners(n)].filter((g) => weaponLook(g).docks)),
        p?.dispose(),
        i.wear(e),
        (p = V(/** @type {THREE.Group} */ (t.getObjectByName('fighter-body')), n)))
    },
    /**
     * @param {import('../../types/index.ts').PoseActor & { weapon: import('../../types/index.ts').Weapon, secondary?: import('../../types/index.ts').Weapon | null }} e
     * @param {number} n
     * @param {readonly import('../../types/index.ts').PoseActor[]} [g]
     */
    update(e, n, g) {
      ;((c.value += n),
        i.update(e, n, g),
        primary && (m.visible = weaponLook(e.weapon).docks || !!(e.secondary && weaponLook(e.secondary).docks)),
        p.update(e))
    },
    dispose() {
      ;(p?.dispose(), i.dispose())
    },
  }
}
/** @type {{shadow:typeof E; stageEffects:typeof ne; stageStone:typeof ae}} */
var C = /** @type {{shadow:typeof E; stageEffects:typeof ne; stageStone:typeof ae}} */ ({})
defineGetters(C, {
  shadow: () => E,
  stageEffects: () => ne,
  stageStone: () => ae,
})
var ie = B(`
fn inlay(point: vec2f, pixel: vec2f, metal: vec3f, world: vec3f, lamp: vec3f, energy: vec3f) -> vec4f {
  let r = length(point);
  let edge = max(.001,fwidth(r));
  let a = atan2(point.y,point.x+.000001);
  let rays = abs(fract(a*7.63944+.5)-.5);
  let mark = abs(fract(a*1.90986+.5)-.5);
  let veins = rock(point*17.+rock(point*5.)*.93);
  let noise = .48*veins+.27*rock(point*50.)+.25*grain(pixel);
  let light = .4+.6*smoothstep(-.32,1.,point.y);
  let slate = vec3f(.038,.04,.056)*(.22+1.28*noise)*light;
  let seam = min(abs(r-.86),abs(r-.98));
  var line = min(seam,min(abs(r-.967),abs(r-.78)));
  line = min(line,abs(abs(r-.916)+.55*mark-.034));
  line = min(line,max(.08*rays,abs(r-.896)-.013));
  let inset = 1.-smoothstep(.001,.002+edge,line);
  let groove = 1.-smoothstep(.003,.006+edge,seam);
  var color = slate+metal*light*(.13+noise)*(.8*inset+groove+.22*exp(-58.*seam));
  color += metal*.046*light*noise*exp(-abs(point.x)*2.);
  color *= 1.-.94*exp(-dot(point,point)*6.);
  let delta = lamp-world;
  color += energy*(.043+.13*noise)/(1.+dot(delta,delta));
  return vec4f(color,1.-smoothstep(1.14,2.65,r));
}

fn grain(p: vec2f) -> f32 {
  var s = fract(p.xyx*vec3f(.1031,.103,.0973));
  s += dot(s,s.yzx+33.33);
  return fract((s.x+s.y)*s.z);
}

fn rock(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(grain(i),grain(i+vec2f(1.,0.)),f.x),mix(grain(i+vec2f(0.,1.)),grain(i+1.),f.x),f.y);
}
`)
/** @param {number} t @param {THREE.PointLight} s */
function ae(t, s) {
  let material = new D()
  return (
    (material.transparent = !0),
    (material.depthWrite = !1),
    (material.fragmentNode = ie(
      M(z.xy),
      P.xy,
      y(new Color(t)),
      F,
      y(s.position),
      y(s.color).mul(U('intensity', 'float', s)),
    )),
    material
  )
}
var $ = B(`
fn coverage(light: vec4f) -> vec4f {
  let alpha = saturate(max(max(light.r, light.g), light.b) * .75);
  return vec4f(light.rgb / max(alpha, .0001), alpha);
}
`),
  /** @type {App.BrushShader} */ _ = (...t) => $(X(...t))
/**
 * @param {THREE.Object3D} t
 * @param {THREE.PerspectiveCamera} s
 * @param {{graphics: App.ResolutionController; renderer:GPU.WebGPURenderer; stageLamp:THREE.PointLight}} a
 */
function ne(t, s, a) {
  let { graphics, renderer, stageLamp } = a,
    u = T(() => /** @type {App.LitTarget | undefined} */ (t.getObjectByName('echo-batch-hero')), stageLamp),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    /** @type {ReturnType<typeof Q>} */ e
  function n(/** @type {THREE.Vector3Like} */ from, /** @type {THREE.Vector3} */ o) {
    let f = o.length()
    f && (vector3.lerp(from, f / (f + vector32.length())), vector32.add(o))
  }
  function g() {
    if (e) return
    e = Q(t, {
      setLight: n,
    })
    let objectByName = /** @type {GPU.Mesh<GPU.BufferGeometry, GPU.NodeMaterial & {fragmentNode:GPU.Node<'vec4'>}>} */ (t.getObjectByName('Hammer particle trails'))
    objectByName.material.fragmentNode = $(objectByName.material.fragmentNode)
  }
  /** @param {App.Weapon} r @param {ReturnType<typeof import('../effects/particles.js').k>} o @param {Preview.Compile} f */
  function x(r, o, f) {
    let weapon = o.resolveWeapon(r),
      d = r === 'hammer'
    ;(d && (/** @type {NonNullable<typeof weapon>} */ (weapon).prepare(createWeaponTrail), g()), N(t, _, O), u(!0))
    let objectByName = /** @type {THREE.Group} */ (t.getObjectByName('Combat skills')),
      te = [
        ...objectByName.children,
        t.getObjectByName('Duskward \u2022 Combat light'),
        t.getObjectByName('echo-batch-hero'),
        d && t.getObjectByName('Hammer particle trails'),
      ].filter(Boolean),
      visible = objectByName.visible
    objectByName.visible = !0
    try {
      let S = withWarmupVisibility(/** @type {(App.WarmNode & THREE.Object3D)[]} */ (te), f)
      return !d || graphics.tier.shadow <= 256 ? S : Promise.all([S, e.prepare(renderer)])
    } finally {
      objectByName.visible = visible
    }
  }
  /** @type {Omit<ReturnType<typeof Q>["fields"], "clear"> & {clear():void}} */
  let fields = {
    begin(r, o) {
      ;(g(), e.fields.begin(r, o))
    },
    clear() {
      e?.reset()
    },
    sun(r, o) {
      e.fields.sun(r, o)
    },
    crystal(r, o, f) {
      e.fields.crystal(r, o, f)
    },
  }
  /** @param {Preview.Arena | null} [r] */
  function ee(r) {
    ;((stageLamp.intensity = 0),
      u(!0),
      r?.setLight?.(vector3, vector32.setScalar(0)),
      e && (e.reset(), e.update(renderer, null, graphics.tier, !1, s)))
  }
  return {
    fields,
    prepare: x,
    /** @param {Preview.Actor} r @param {THREE.PointLight} o @param {Preview.Arena | null | undefined} f @param {boolean} b */
    update(r, o, f, b) {
      if (
        (N(t, _, O),
        vector3.copy(o.position),
        vector32
          .set(o.color.r, o.color.g, o.color.b)
          .multiplyScalar(b ? 0 : 0.52 * o.intensity)
          .clampLength(0, 3.5),
        e)
      ) {
        let h = !b && r.weapon === 'hammer'
        e.update(renderer, r, graphics.tier, h, s, graphics.tier.shadow > 256)
      }
      f?.setLight?.(vector3, vector32)
      let d = vector32.length()
      ;((stageLamp.intensity = 0),
        d > 0.001 && (stageLamp.position.copy(vector3), stageLamp.color.setRGB(vector32.x, vector32.y, vector32.z).multiplyScalar(1 / d), q(stageLamp, r, d)),
        u(!0))
    },
    reset: ee,
    dispose() {
      ;(u(!1), (stageLamp.intensity = 0), e?.dispose())
    },
  }
}
/**
 * @param {HTMLCanvasElement} canvas
 * @param {import('../../types/index.ts').DeviceLost} s
 */
async function openClasses(canvas, s) {
  let a = await R(
    canvas,
    s,
    new I({
      canvas,
      powerPreference: 'high-performance',
      alpha: !0,
      antialias: !0,
    }),
  )
  return {
    ...a,
    createStageCast: Z,
    ...C,
    /** @param {boolean} [c] */
    backend(c) {
      return {
        name: 'WebGPU Classes/' + a.device.adapterInfo?.architecture,
        timer: Y(a.device, c ? 12 : 1),
      }
    },
    forest: () => import('../scenes/forest-gpu.js'),
  }
}
export { openClasses }
