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
import { a as L } from '../rendering/visibility.js'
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
import { Ic as k, Vc as j } from '../vendor/three-webgl.js'
import '../animation/idle.js'
import '../core/assets.ts'
import { weaponLook } from '../config/rules.js'
import { defineGetters } from '../core/exports.js'
async function Z(t, s, a) {
  let c = y(0),
    p,
    l,
    u,
    m,
    i = await G(t, s, a, {
      propModel: K(s.model, c),
      nodeMaterial(e, n, { mannequin: g, atlas: x, skinMap: w }) {
        return g
          ? ((n.needsUpdate = !0), A(e, n, x, w))
          : ((m = J(n, c, {
              primary: l,
              alternate: u,
            })),
            m)
      },
    })
  return {
    wear(e, n) {
      ;(([l, u] = [n, ...availablePartners(n)].filter((g) => weaponLook(g).docks)),
        p?.dispose(),
        i.wear(e),
        (p = V(t.getObjectByName('fighter-body'), n)))
    },
    update(e, n, g) {
      ;((c.value += n),
        i.update(e, n, g),
        l && (m.visible = weaponLook(e.weapon).docks || !!(e.secondary && weaponLook(e.secondary).docks)),
        p.update(e))
    },
    dispose() {
      ;(p?.dispose(), i.dispose())
    },
  }
}
var C = {}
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
function ae(t, s) {
  let a = new D()
  return (
    (a.transparent = !0),
    (a.depthWrite = !1),
    (a.fragmentNode = ie(
      M(z.xy),
      P.xy,
      y(new j(t)),
      F,
      y(s.position),
      y(s.color).mul(U('intensity', 'float', s)),
    )),
    a
  )
}
var $ = B(`
fn coverage(light: vec4f) -> vec4f {
  let alpha = saturate(max(max(light.r, light.g), light.b) * .75);
  return vec4f(light.rgb / max(alpha, .0001), alpha);
}
`),
  _ = (...t) => $(X(...t))
function ne(t, s, a) {
  let { graphics: c, renderer: p, stageLamp: l } = a,
    u = T(() => t.getObjectByName('echo-batch-hero'), l),
    m = new k(),
    i = new k(),
    e
  function n(r, o) {
    let f = o.length()
    f && (m.lerp(r, f / (f + i.length())), i.add(o))
  }
  function g() {
    if (e) return
    e = Q(t, {
      setLight: n,
    })
    let r = t.getObjectByName('Hammer particle trails')
    r.material.fragmentNode = $(r.material.fragmentNode)
  }
  function x(r, o, f) {
    let b = o.resolveWeapon(r),
      d = r === 'hammer'
    ;(d && (b.prepare(createWeaponTrail), g()), N(t, _, O), u(!0))
    let h = t.getObjectByName('Combat skills'),
      te = [
        ...h.children,
        t.getObjectByName('Duskward \u2022 Combat light'),
        t.getObjectByName('echo-batch-hero'),
        d && t.getObjectByName('Hammer particle trails'),
      ].filter(Boolean),
      re = h.visible
    h.visible = !0
    try {
      let S = L(te, f)
      return !d || c.tier.shadow <= 256 ? S : Promise.all([S, e.prepare(p)])
    } finally {
      h.visible = re
    }
  }
  let w = {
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
  function ee(r) {
    ;((l.intensity = 0),
      u(!0),
      r?.setLight?.(m, i.setScalar(0)),
      e && (e.reset(), e.update(p, null, c.tier, !1, s)))
  }
  return {
    fields: w,
    prepare: x,
    update(r, o, f, b) {
      if (
        (N(t, _, O),
        m.copy(o.position),
        i
          .set(o.color.r, o.color.g, o.color.b)
          .multiplyScalar(b ? 0 : 0.52 * o.intensity)
          .clampLength(0, 3.5),
        e)
      ) {
        let h = !b && r.weapon === 'hammer'
        e.update(p, r, c.tier, h, s, c.tier.shadow > 256)
      }
      f?.setLight?.(m, i)
      let d = i.length()
      ;((l.intensity = 0),
        d > 0.001 && (l.position.copy(m), l.color.setRGB(i.x, i.y, i.z).multiplyScalar(1 / d), q(l, r, d)),
        u(!0))
    },
    reset: ee,
    dispose() {
      ;(u(!1), (l.intensity = 0), e?.dispose())
    },
  }
}
async function openClasses(t, s) {
  let a = await R(
    t,
    s,
    new I({
      canvas: t,
      powerPreference: 'high-performance',
      alpha: !0,
      antialias: !0,
    }),
  )
  return {
    ...a,
    createStageCast: Z,
    ...C,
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
