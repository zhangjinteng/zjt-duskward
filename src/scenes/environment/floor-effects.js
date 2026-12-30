/** @import * as E from './contracts.ts' */
// 依地表高度更新招式范围和痕迹。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { C as Xt, o as Ke, q as st } from '../../animation/lion.js'
import { c as Yo } from '../../effects/impact.js'
import { seededRandom } from '../../core/random.ts'
import {
  Fc as ze,
  Ic as Vector3,
  Ka as As,
  Ld as Rs,
  Rd as ut,
  Sc as Object3D,
  Sd as ge,
  Vc as Color,
  Zc as BufferAttribute,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  fd as BufferGeometry,
  fe as MeshLambertMaterial,
  j as be,
  nc as Re,
  nd as Mesh,
  oa as vt,
  qa as Dt,
  qd as DataTexture,
  ue as PointLight,
} from '../../vendor/three-webgl.js'
import { clamp, distanceBetween, smoothStep, q as TAU } from '../../animation/idle.ts'
import { In } from './animation-data.js'
import { Te, Fo, pn, $t, _o, fn, Br, Xe, Ce, Gr, d0, u0, h0, dn } from './hazard-materials.js'

function Dr(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
  let { innerRing, outerRing, radius } = e,
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    s = seededRandom(8241),
    i = Br(n, dn, matches),
    p = Gr(n, e, dn),
    l = Array.from(
      {
        length: dn,
      },
      () => /** @type {E.Ejecta} */ ({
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
    /** @type {E.Attack|null} */
    m,
    c = 0
  function f(/** @type {number} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {string} */ P, /** @type {number} */ strength, /** @type {number} */ vertical, /** @type {number} */ yaw, /** @type {number} */ angle, stone = !1, C = 0) {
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
  function y(/** @type {string} */ T, /** @type {IdleTypes.PlanarPoint} */ S, /** @type {number} */ z, /** @type {number} */ P, /** @type {boolean} */ V) {
    for (let index = 0; index < P; index++) {
      let k = (index * TAU) / P,
        position2 = st(S, k, z)
      distanceBetween(Ke, position2) > radius ||
        f(position2.x, 0.08, position2.z, T, 0.49, 0.64, k + (V ? Math.PI : 0), 1.19, !1, 0.056 * (index % 3))
    }
  }
  function v(/** @type {E.Attack} */ T) {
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
  function u(/** @type {E.Attack|undefined} */ T, /** @type {IdleTypes.PlanarPoint} */ position2) {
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
  function w(/** @type {E.Attack} */ T, /** @type {BoundariesTypes.Position} */ position2, /** @type {number} */ z, /** @type {number} */ P, /** @type {boolean} */ V) {
    f(position2.x, position2.y + 0.075, position2.z, T.key, P, 0.06, z, 1.95, V)
  }
  function b(/** @type {number} */ T, /** @type {E.Frame} */ S) {
    let attack = S.attack
    ;((impulse2.age += T), (pointLight.intensity *= Math.exp(-12 * T)))
    for (let P of l) P.age < 1.5 && (P.age += T)
    if ((attack !== m && ((c = 0), (m = attack)), attack?.key === 'fault-line' && attack.live)) {
      let P = /** @type {E.Attack} */ (attack).length / /** @type {E.Attack} */ (attack).count
      for (; c < /** @type {E.Attack} */ (attack).count && c <= /** @type {E.Attack} */ (attack).progress * (/** @type {E.Attack} */ (attack).count + 2);) {
        let position2 = st(/** @type {E.Attack} */ (attack).origin, /** @type {E.Attack} */ (attack).direction, (c++ + 0.5) * P)
        distanceBetween(Ke, position2) <= radius && f(position2.x, 0.08, position2.z, 'fault-line', 0.51, 0.46, /** @type {E.Attack} */ (attack).direction, TAU)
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
      for (; c < /** @type {E.Attack} */ (attack).waves && /** @type {E.Attack} */ (attack).elapsed >= /** @type {E.Attack} */ (attack).wind + c * /** @type {E.Attack} */ (attack).interval;) {
        for (let P = c; P < /** @type {E.Attack} */ (attack).rain.length; P += /** @type {E.Attack} */ (attack).waves) {
          let position3 = /** @type {E.Attack} */ (attack).rain[P]
          f(position3.x, 0.059, position3.z, /** @type {E.Attack} */ (attack).key, 0.45, 0.95, 0, TAU)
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
function y0(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ { radius }) {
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
function Er(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {E.Ground} */ o) {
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
      () => /** @type {E.StoneChip} */ ({
        age: 10,
      }),
    ),
    i = Array.from(
      {
        length: r.instanceMatrix.count,
      },
      () => /** @type {E.Crack} */ ({
        age: 10,
      }),
    ),
    p = seededRandom(42991),
    object3D = new Object3D(),
    color = new Color(),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    g = 0,
    m = 0
  function c(/** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ b, /** @type {number} */ x, /** @type {boolean} */ T) {
    f(position2.x, position2.z, b, 0.42 + 2.52 * x, 2, T)
  }
  function f(/** @type {number} */ w, /** @type {number} */ b, /** @type {number} */ angle, /** @type {number} */ reach, /** @type {number|boolean} */ slash, /** @type {number|boolean} */ palette) {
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
  function y(/** @type {E.Attack|undefined} */ w, /** @type {IdleTypes.PlanarPoint} */ position2) {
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
  function v(/** @type {number} */ w, /** @type {readonly E.Hit[]} */ b) {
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
function Or(/** @type {E.Ground} */ n, /** @type {E.Fractures} */ e, /** @type {E.Bursts} */ o, /** @type {E.Layout['floorAt']} */ t) {
  let matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
    position2 = {
      x: 0,
      y: 0,
      z: 0,
    },
    /** @type {E.Attack|null} */
    s,
    /** @type {number} */ i,
    /** @type {number} */ p,
    /** @type {boolean} */ l,
    /** @type {boolean} */ h,
    /** @type {boolean} */ d,
    /** @type {boolean} */ g
  function m() {
    ;((s = null), (p = i = 0))
  }
  function c(/** @type {E.Attack|undefined} */ v, /** @type {E.Frame} */ u) {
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
    let { tip, velocity } = /** @type {{tip:THREE.Vector3;velocity:THREE.Vector3}} */ (n.slash()),
      w = t(tip.x, tip.z)
    if (w === null || tip.y > w + 0.066) {
      g || (p = 0)
      return
    }
    if (g) {
      ;((g = !1), (position2.x = tip.x), (position2.y = w), (position2.z = tip.z))
      let S = /** @type {E.Attack} */ (s).hunting ? 0.31 : 0.68
      if ((n.scatter(position2, velocity.x, velocity.z, S * (matches ? 0.45 : 1), !0), !/** @type {E.Attack} */ (s).hunting)) {
        let angle = Math.atan2(velocity.x, velocity.z)
        if ((o.paw(/** @type {E.Attack} */ (s), position2, angle, S, !1), !matches)) return 0.032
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
  function y(/** @type {number} */ v, /** @type {E.Frame} */ u) {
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
        P = /** @type {NonNullable<E.Ground["paws"]>} */ (paws2)[index]
      if (!(z & p) || !P.planted || (d && P.plantAge > 0.07)) continue
      p &= ~z
      let { sole, side, drop } = P,
        F = l && !/** @type {E.Attack} */ (s).hunting,
        C = (F ? 1 : l ? 0.77 : d ? 0.52 : 0.8) * (0.87 + 0.13 * Math.min(1, drop * 0.16)),
        j = boss.yaw + side * (d ? 0.73 : 0.44),
        W = C * (matches ? 0.68 : 1),
        I = /** @type {E.Attack} */ (s).key === 'black-noon' || /** @type {E.Attack} */ (s).key === 'compass-rose'
      ;(e.gouge(sole, j, W, I), d || o.paw(/** @type {E.Attack} */ (s), sole, j, C * (g ? 0.8 : 0.6), g && F && !matches))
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
function Yr(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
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
      () => /** @type {E.Scrape} */ ({
        life: 0,
      }),
    ),
    object3D = new Object3D(),
    color = new Color(),
    p = 0,
    l = 0
  function h(/** @type {number} */ c, /** @type {number} */ f, /** @type {number|null} */ y, /** @type {number} */ v, /** @type {number} */ u, /** @type {number} */ w, /** @type {number} */ b, /** @type {boolean|number} */ x = !1) {
    y === null ||
      b < 0.001 ||
      (object3D.position.set(c, y + 0.028, f),
      (object3D.rotation.y = v),
      object3D.scale.set(u, 1, w),
      object3D.updateMatrix(),
      r.setMatrixAt(l, object3D.matrix),
      r.setColorAt(l++, color.setRGB(b, +x, c + f)))
  }
  function d(/** @type {E.Position} */ position2, /** @type {number} */ f, /** @type {number} */ y, /** @type {number} */ v, /** @type {number} */ force, claw = !1) {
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
  function g(/** @type {number} */ c) {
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
  function r(/** @type {number} */ s, /** @type {number} */ i) {
    let p = Math.floor(s),
      l = Math.floor(i),
      h = (/** @type {number} */ d, /** @type {number} */ g) => o[(d & 63) + 64 * (g & 63)]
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
function Xr(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {()=>number} */ o) {
  let t = Array.from(
      {
        length: 56,
      },
      () => /** @type {E.Shard} */ ({
        life: 0,
      }),
    ),
    r = Array.from(
      {
        length: 128,
      },
      () => /** @type {E.Shard} */ ({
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
  function g(/** @type {E.Position} */ position2, /** @type {number} */ y, /** @type {number} */ v, /** @type {number} */ u, w = !1) {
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
  function m(/** @type {number} */ f) {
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
      () => /** @type {E.TrailPoint} */ ({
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
function Nr(/** @type {THREE.Scene} */ n, /** @type {number} */ e) {
  let bufferGeometry = new BufferGeometry(),
    t = e * (Jt + 2)
  function r(/** @type {string} */ f, /** @type {number} */ y) {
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
  function m(/** @type {E.TrailPoint[]} */ f, /** @type {number} */ y, /** @type {number} */ v, /** @type {number} */ u) {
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
  function c(/** @type {number} */ f) {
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

export { Dr, Er, Or, Yr, Xr, Jt, un, Nr }
