/** @import * as E from './contracts.ts' */
// 场地光束、门和战斗特效装配。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { fragmentSource9 } from '../../shaders/environment-sources.ts'
import { C as Xt, H as Xo } from '../../animation/lion.js'
import { a as withWarmupVisibility } from '../../rendering/visibility.js'
import {
  Gc as Vector2,
  Hc as Quaternion,
  Ic as Vector3,
  Jd as Tt,
  Mc as Vector4,
  Rd as ut,
  Sd as ge,
  Tc as Group,
  Vd as Yt,
  Wd as ht,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  j as be,
  m as De,
  md as MeshBasicMaterial,
  nd as Mesh,
} from '../../vendor/three-webgl.js'
import { smoothStep01 } from '../../combat/unit.js'
import { clamp, smoothStep, q as TAU } from '../../animation/idle.ts'
import { Te, Xn, Ur, Fo, pn, Rr } from './hazard-materials.js'
import { li, pi, fi, ui } from './impact.js'
import { hi, gi, ss, mi, yi, xi, io, co, gn, qo, N0, is, Q0, Z0, H0, xt, $0, J0, K0 } from './solar-effects.js'

function wi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {E.Model} */ o) {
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
  function O(/** @type {THREE.Vector3} */ position2, /** @type {THREE.Vector3} */ position3, /** @type {number} */ oe, /** @type {number} */ ne, D = 1) {
    vector32.subVectors(position3, position2)
    let N = vector32.length()
    N < 0.005 ||
      (quaternion4.setFromUnitVectors(vector3, vector32.normalize()),
      d.add((position2.x + position3.x) * 0.5, (position2.y + position3.y) * 0.5, (position2.z + position3.z) * 0.5, oe, N, oe, quaternion4, 0, 0, ne, D))
  }
  function X(/** @type {E.Position} */ B, /** @type {number} */ K, /** @type {THREE.PerspectiveCamera} */ oe) {
    if (K <= 0.001) return
    let { x: ne, y: D, z: N } = B
    x.add(ne, D, N, K, K, K, 0, 0, 0, 526357)
    let se = K * 2.42
    g.add(ne, D, N, se, se, se, oe.quaternion, 0, 0, io)
    let $ = K * 1.72 + Math.max(0, D - K) * 0.15
    m.add(ne, 0.028, N, $, $, 1, -Math.PI / 2, 0, 0, co, 1 / (1 + Math.max(0, D - K) * 0.28))
  }
  function Q(/** @type {E.Attack} */ B, /** @type {THREE.Vector3} */ from, /** @type {THREE.PerspectiveCamera} */ oe, /** @type {number} */ ne) {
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
  function J(/** @type {E.Attack} */ B, /** @type {number} */ K) {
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
  function Z(/** @type {E.Attack} */ B, /** @type {number} */ K) {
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
        O(vector33, vector34, 0.08, /** @type {E.Zone} */ (B.zones.at(-1)).kind === 'low' ? gn : 16728859, 1.3),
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
  return (/** @type {E.Frame} */ B, /** @type {THREE.Object3D} */ K, /** @type {THREE.Vector3} */ from, /** @type {THREE.PerspectiveCamera} */ ne) => {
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
      (L.set(/** @type {E.Point} */ (B.sun).x, $ && matches ? 0.75 : 0.75 + 0.098 * Math.sin(time * 4), /** @type {E.Point} */ (B.sun).z),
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
function vi(/** @type {THREE.Scene} */ n, /** @type {E.Model} */ e) {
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
    position2 = /** @type {E.Outline} */ ({
      kind: 'high',
      shape: 'arc',
      outer: Xo.bite,
    }),
    i = /** @type {E.Attack} */ ({
      zones: [position2],
      key: 'hunt-bite',
    })
  return (/** @type {E.Frame} */ { boss, attack, phase, grab, profile }) => {
    let m = profile && phase === 'fight' && !grab && attack?.seizes && !attack.evaded && !attack.damaged && !attack.disarmed
    if (((mesh.visible = !!m && /** @type {E.Attack} */ (attack).elapsed < /** @type {E.Attack} */ (attack).wind), !m)) return
    let c = boss.x + Math.sin(boss.yaw) * Xo.reach,
      f = boss.z + Math.cos(boss.yaw) * Xo.reach
    if (
      (mesh.visible &&
        (objectByName ? objectByName.getWorldPosition(mesh.position) : mesh.position.set(c, boss.y + 1.2, f),
        (mesh.position.y += 1.42),
        (uniforms.close.value = matches ? 0 : smoothStep01(1 - (/** @type {E.Attack} */ (attack).wind - /** @type {E.Attack} */ (attack).elapsed) / 0.36)),
        (uniforms.gold.value = +(/** @type {E.Attack} */ (attack).seizes === 'gold'))),
      !!/** @type {E.Attack} */ (attack).hunting)
    )
      return (
        (position2.x = c),
        (position2.z = f),
        (position2.active = /** @type {E.Attack} */ (attack).live),
        (i.id = /** @type {E.Attack} */ (attack).id),
        (i.elapsed = /** @type {E.Attack} */ (attack).elapsed),
        (i.wind = /** @type {E.Attack} */ (attack).wind),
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
  nl = (/** @type {E.Layout} */ { radius, gateHeight }) =>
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
function mn(/** @type {THREE.Vector4} */ n, /** @type {(E.Point&{yaw:number})|null} */ position2) {
  position2 ? n.set(position2.x, position2.z, Math.sin(position2.yaw), Math.cos(position2.yaw)) : n.set(0, 0, 0, 0)
}
function bi(/** @type {THREE.Scene} */ n, /** @type {E.Uniforms} */ uniforms, /** @type {string} */ o, /** @type {number} */ t, /** @type {number} */ r) {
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
function il(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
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
    (/** @type {E.Attack|null} */ d, /** @type {number} */ g, /** @type {THREE.Vector3} */ m) => {
      h.visible = !!d?.gate
      for (let { g: c, plane, beam } of s) {
        let visible = d?.gate === c || d?.other === c
        if (((plane.visible = visible), (beam.visible = !1), !visible)) continue
        let fraction = clamp(/** @type {E.Attack} */ (d).elapsed / /** @type {E.Attack} */ (d).wind)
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
        ((l.progress.value = clamp(/** @type {E.Attack} */ (d).elapsed / /** @type {E.Attack} */ (d).wind)),
        (l.seconds.value = g),
        (l.impact.value = /** @type {E.Attack} */ (d).elapsed >= /** @type {E.Attack} */ (d).wind ? 1 : 0),
        (l.release.value = /** @type {E.Attack} */ (d).elapsed - /** @type {E.Attack} */ (d).wind),
        mn(l.gate.value, /** @type {E.Attack} */ (d).gate),
        mn(l.other.value, /** @type {E.Attack} */ (d).other),
        mn(l.shadow.value, /** @type {E.Attack} */ (d).shade),
        mn(l.cover.value, /** @type {E.Attack} */ (d).cover),
        l.shape.value.set(/** @type {E.Attack} */ (d).shade?.width ?? 0, /** @type {E.Attack} */ (d).shade?.flare ?? 0),
        l.spare.value.set(/** @type {E.Attack} */ (d).cover?.width ?? 0, /** @type {E.Attack} */ (d).cover?.flare ?? 0))
    }
  )
}
/** @param {E.Frame & {plate:E.Point}} options */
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
function ll(/** @type {THREE.Scene} */ n) {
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
    /** @type {E.Frame['plate']} */ p
  return (/** @type {E.Frame} */ l) => {
    if (((group.visible = !!l.plate), l.plate !== p && ((i = l.time), (p = l.plate)), !l.plate)) return
    let cover = l.attack?.cover,
      d = cover ? 0 : cl(/** @type {E.Frame & {plate:E.Point}} */ (l)),
      angle = -d * Math.PI * 0.5
    ;(group.position.set(l.plate.x, 0.076 + 0.684 * Math.cos(angle), l.plate.z),
      group.scale.set(0.68 + 0.45 * d, 1.13, 0.19 - 0.145 * d).multiplyScalar(smoothStep((l.time - i) / 0.17)),
      group.rotation.set(angle, cover?.yaw ?? l.time * 0.81, 0, 'YXZ'),
      mesh2.scale.setScalar(1 + 0.39 * d))
  }
}
function Mi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {E.Model} */ o) {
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
  return (/** @type {E.Frame} */ d, /** @type {THREE.Object3D} */ g, /** @type {THREE.PerspectiveCamera} */ m) => {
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
function ki(/** @type {THREE.Object3D} */ n) {
  return /** @type {THREE.SkinnedMesh} */ (n).isMesh && !/** @type {THREE.SkinnedMesh} */ (n).isSkinnedMesh
}
function zi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {E.Model} */ o) {
  n.add(o.root)
  let t = n.children.length,
    r = pi(n, e),
    a = Rr(n, o),
    s = Mi(n, e, o),
    i = li(n, e),
    p = n.children.slice(t).filter((l) => ki(l) || (/** @type {THREE.Group} */ (l).isGroup && l.children.every(ki)))
  return {
    fx: i,
    prepare: (/** @type {()=>void|Promise<void>} */ l) => withWarmupVisibility(/** @type {(THREE.Object3D & import('../../../types/index.ts').WarmNode)[]} */ (p), l),
    pose(/** @type {E.Frame} */ l, /** @type {number} */ h) {
      let { boss } = l
      ;(o.root.position.set(boss.x, boss.y, boss.z),
        (o.root.rotation.y = boss.yaw),
        o.update(h, boss.motion, boss.motionTime, l),
        o.root.updateMatrixWorld(!0))
    },
    strike(/** @type {E.Frame} */ l, /** @type {number} */ h) {
      return i.update(h, l, o)
    },
    cast(/** @type {E.Frame} */ l, /** @type {THREE.PerspectiveCamera} */ h) {
      s(l, o.orb, h)
      let d = a(l, h)
      return (r(l, d), d)
    },
  }
}

export { zi }
