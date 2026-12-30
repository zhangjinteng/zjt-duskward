/** @import * as E from './contracts.ts' */
/** @import * as Mo from './stage-types.ts' */
// 刀光、落印与实例更新。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as DuelTypes from './duel.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  Ic as Vector3,
  _d as ShaderMaterial,
  dd as ce,
  j as ze,
  m as Rt,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { Ye, mirrorPaneCenter } from './mirror-panes.js'
import { Ue, groundOffset } from './reflection.js'
import { Ni, Ir, Io, Yi, fc, i0 } from './counter-effects.js'

var Fu = 48,
  o0 = `
  vec3 lightOf(float kind) {
    if (kind < .5) return vec3(1.8,.71,.105);
    if (kind < 1.5) return vec3(.125,.86,1.76);
    return kind < 2.5 ? vec3(1.72,.033,.092) : vec3(.73,.16,1.59);
  }`,
  ww = `
  attribute vec4 mark, shape, clock;
  varying vec2 vPoint, vLocal;
  varying vec4 vShape, vClock;
  void main() {
    vShape = shape;
    vClock = clock;
    vec2 p = position.xz * shape.x;
    if (shape.z < 1.5) p.y = (.5 + .5 * position.z) * shape.y;
    vLocal = p;
    vPoint = mark.xy + vec2(mark.w,-mark.z)*p.x + mark.zw*p.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint.x,${groundOffset + 0.007},vPoint.y,1.);
  }`,
  yw =
    o0 +
    `
  varying vec2 vPoint, vLocal;
  varying vec4 vShape, vClock;
  float wire(float d, float w) {
    float aa = min(.052,.58*fwidth(d));
    return 1.-smoothstep(max(0.,w-aa),w+aa+.002,abs(d));
  }

  // The one and two barbs still distinguish the cuts with motion reduced
  // or color absent. Only light travels. The entire strip hits at once.
  vec4 lane(vec3 tint, float lock, float hit) {
    float x = abs(vLocal.x), z = vLocal.y;
    float edge = min(vShape.x-x,min(z,vShape.y-z));
    float rail = wire(edge,.017+.021*lock);
    float bevel = exp(-max(0.,edge)*13.);
    float spine = wire(x,.011+.015*lock+.045*hit);
    float spacing = 2.65;
    float notch = mod(z+.78*x,spacing)-1.325;
    float barbs = wire(notch,.031) + step(.5,vShape.z)*wire(notch+.22,.031);
    barbs *= 1.-smoothstep(.29,.66,x/vShape.x);
    float arrow = vShape.w*vShape.y-z-.65*x;
    float wave = (1.-vClock.w)*smoothstep(0.,.035,vShape.w)*(1.-smoothstep(.97,1.,vShape.w));
    wave *= exp(-abs(arrow)*4.)+.38*exp(-abs(arrow-.62)*2.);
    float light = rail*(.72+.28*lock)+spine*(.38+.5*lock)+barbs*(.61+.36*lock);
    float seam = exp(-x*8.);
    vec3 color = tint*(.053+.13*bevel+.095*seam+light+.56*wave);
    color += vec3(1.,.93,.79)*(.55*wave+hit*(.74*seam+.22*rail));
    float alpha = .08+.061*lock+.26*bevel+.14*seam+.89*light+.5*wave+.43*hit*seam;
    return vec4(color,min(.98,alpha));
  }

  // The outer lip always marks the real radius. An engraved pair of arcs
  // burns shut inside it, leaving the center dark for feet and both lanes.
  vec4 eclipse(vec3 tint, float lock, float hit) {
    float reach = vShape.x, r = length(vLocal);
    float edge = reach-r;
    float a = abs(atan(vLocal.x,vLocal.y+.00001));
    float sector = vShape.z < 2.5 ? 1.5707963 : .7853982;
    float facet = abs(mod(a+.5*sector,sector)-.5*sector)*r;
    float diamond = wire(abs(edge-.19)+facet*1.42-.16,.021);
    float ray = wire(facet,.024)*(1.-smoothstep(.14,.5,edge));
    float ticks = abs(fract(10.185916*a+.5)-.5);
    float etch = wire(ticks,.072)*wire(edge-.083,.037);
    float rim = wire(edge,.033+.047*lock);
    float sweep = vShape.w*3.14159265-a;
    float arc = wire(edge-.185,.034)*(1.-diamond);
    float close = smoothstep(-.04,.02,sweep);
    float spark = exp(-8.*(abs(sweep)*reach+abs(edge-.185)))*(1.-vClock.w)*lock;
    float corona = exp(-max(0.,edge)*5.);
    float live = step(0.,vClock.y);
    float fissure = wire(facet+.13*abs(sin(9.*r+5.*a)),.024);
    float spokes = live*corona*fissure;
    float light = rim+.72*diamond+.36*ray+.4*etch+arc*(.19+.78*close)+spokes;
    vec3 core = mix(tint,vec3(2.1,.048,.031),step(1.5,vShape.z)*(1.-step(2.5,vShape.z))*lock);
    vec3 color = core*(.075+.29*corona+1.14*light+hit*.31);
    color += vec3(1.,.83,.72)*(spark+.25*hit*rim+.13*diamond);
    float alpha = .105+.055*lock+.31*corona+.85*light+spark+.15*hit+.14*live;
    return vec4(color,min(.96,alpha)*step(0.,edge));
  }

  void main() {
    float lock = step(0.,vClock.x);
    float hit = step(0.,vClock.y)*(1.-smoothstep(.015,.2,vClock.y))*(1.-vClock.w);
    vec3 tint = lightOf(vShape.z);
    vec4 mark = vShape.z < 1.5 ? lane(tint,lock,hit) : eclipse(tint,lock,hit);
    if (dot(vPoint,vPoint) > ${Ue * Ue} || mark.a <= 0.) discard;
    gl_FragColor = vec4(mark.rgb,mark.a*(1.-smoothstep(.015,.28,vClock.z)));
    ${ie}
  }`,
  kw =
    o0 +
    `
  attribute vec4 mark, shape, clock;
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    float id = mod(float(gl_InstanceID),${Fu}.);
    float age = clock.y;
    bool lane = shape.z < 1.5;
    vec2 dir = mark.zw;
    vec2 across = vec2(dir.y,-dir.x);
    vec3 p = vec3(mark.x,.021,mark.y);
    float side = mod(id,2.)*2.-1.;
    float energy = 1.-smoothstep(.02,.37,age);
    vec3 tint = lightOf(shape.z);
    if (lane && id < 2.) {
      float lift = 1.-exp(-17.*age);
      p.xz += dir*(.5+.5*position.x)*shape.y;
      p.xz += across*(side*(.046+.24*lift)+position.z*.022);
      p.y += .05+.89*lift+.1*position.y+side*.59*position.x*lift;
      vLight = vec4(tint+vec3(.66,.54,.43),.92*(1.-smoothstep(.02,.18,age)));
    } else {
      vec3 seed = fract((id+.37+shape.z*${Fu}.)*vec3(.618034,.32471,.75488));
      if (lane) {
        p.xz += dir*shape.y*seed.x;
        across *= side;
      } else {
        float a = 6.283185*seed.x;
        across = vec2(sin(a),cos(a));
        dir = vec2(-across.y,across.x);
        p.xz += across*shape.x*.94;
      }
      float speed = .62+seed.y*1.34;
      float rise = 2.23+seed.z*4.;
      float span = (.094+.27*seed.y*seed.y)*energy;
      float roll = (seed.z-.5)*.77+age*(seed.x-.51)*9.;
      float x = position.x*span;
      float y = position.y*span*.136;
      p.xz += across*(age*speed+x*sin(roll)+y*cos(roll))+dir*position.z*span*.105;
      p.y += age*(rise-10.*age)+x*cos(roll)-y*sin(roll);
      float facet = .27+abs(position.z)*1.6+.54*position.y;
      vLight = vec4(tint*max(.035,facet)+vec3(.18)*energy,energy);
    }
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  Mw = `
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    if (vPoint.y < .003 || dot(vPoint.xz,vPoint.xz) > ${Ue * Ue}) discard;
    gl_FragColor = vLight;
    ${ie}
  }`
function r0(/** @type {THREE.Scene} */ t, /** @type {boolean} */ e) {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    a = e ? Fu : 1,
    i = e
      ? [-1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, -1, 0, 0, 0, -1]
      : [-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1]
  ;(instancedBufferGeometry.setAttribute('position', new ce(i, 3)),
    instancedBufferGeometry.setIndex(
      e ? [0, 3, 2, 0, 4, 3, 0, 5, 4, 0, 2, 5, 1, 2, 3, 1, 3, 4, 1, 4, 5, 1, 5, 2] : [0, 1, 2, 2, 3, 0],
    ))
  let [r, o, s] = ['mark', 'shape', 'clock'].map((h) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(16), 4, !1, a)
      return (instancedBufferGeometry.setAttribute(h, instancedBufferAttribute.setUsage(et)), instancedBufferAttribute)
    }),
    shaderMaterial = new ShaderMaterial({
      vertexShader: e ? kw : ww,
      fragmentShader: e ? Mw : yw,
      transparent: !0,
      depthWrite: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = e ? 'Morrow blade splinters' : 'Morrow blade marks'),
    (mesh.renderOrder = e ? 23 : 22),
    (mesh.frustumCulled = !1),
    t.add(mesh))
  let u = 0
  function f(/** @type {Mo.Blade} */ position, /** @type {number} */ m, /** @type {number} */ v, /** @type {number} */ x, /** @type {number} */ g, /** @type {number} */ y, /** @type {number} */ w, /** @type {boolean} */ M, /** @type {number} */ k) {
    ;(r.setXYZW(u, position.x, position.z, v, x),
      o.setXYZW(u, m < 2 ? /** @type {number} */ (position.width) : /** @type {number} */ (position.radius), g, m, y),
      s.setXYZW(u, w - position.lock, w - k, w - (position.until ?? position.at), M ? 1 : 0),
      u++)
  }
  function d() {
    ;((instancedBufferGeometry.instanceCount = u * a),
      (mesh.visible = u > 0),
      u && (r.needsUpdate = o.needsUpdate = s.needsUpdate = !0),
      (u = 0))
  }
  function p() {
    ;(mesh.removeFromParent(), instancedBufferGeometry.dispose(), shaderMaterial.dispose())
  }
  return {
    add: f,
    flush: d,
    dispose: p,
  }
}
/** @param {import('three').Scene} t */
function Du(t) {
  let e = r0(t, !1),
    n = r0(t, !0),
    a = i0(t)
  /** @param {number} [p] */
  function i(/** @type {Mo.Blade|null} */ position, /** @type {number} */ u, /** @type {number} */ f, /** @type {boolean} */ d, p) {
    if (!position || position.broken || f >= (position.until ?? position.at) + 0.37) return
    let h = u < 2 ? /** @type {number} */ (position.endX) - position.x : 0,
      m = u < 2 ? /** @type {number} */ (position.endZ) - position.z : 1,
      magnitude = Math.hypot(h, m)
    if (magnitude < 0.001) return
    let x = Math.max(position.lock, p ?? position.lock),
      fraction = K.clamp((f - x) / Math.max(0.001, position.at - x), 0, 1),
      y = position.impact ?? position.at
    ;(f < (position.until ?? position.at) + 0.28 && e.add(position, u, h / magnitude, m / magnitude, magnitude, fraction, f, d, y),
      !d && f >= y && f < y + 0.37 && n.add(position, u, h / magnitude, m / magnitude, magnitude, fraction, f, d, y))
  }
  function r() {
    ;(e.flush(), n.flush())
  }
  function o() {
    ;(r(), a.reset())
  }
  /** @param {InstanceType<typeof import('./battle.js').rs>} l
   * @param {number} u 帧间隔（秒）
   * @param {boolean} f 减少动态效果 */
  function s(l, u, f) {
    a.update(l, u, f)
    let blades = l?.foe?.mind?.blades
    if (!blades) return r()
    let { theft, echo, lanes, time } = blades
    ;(i(theft, 2, time, f), i(/** @type {Mo.Blade|null} */ (echo), 3, time, f), i(/** @type {Required<DuelTypes.Lane>[]} */ (lanes)[0], 0, time, f), i(/** @type {Required<DuelTypes.Lane>[]} */ (lanes)[1], 1, time, f, /** @type {Required<DuelTypes.Lane>[]} */ (lanes)[0]?.at), e.flush(), n.flush())
  }
  function c() {
    ;(e.dispose(), n.dispose(), a.dispose())
  }
  return (
    o(),
    {
      update: s,
      reset: o,
      dispose: c,
    }
  )
}
var l0 = 4,
  u0 = 32,
  bw = 54,
  s0 = 0,
  dc = 1,
  Iu = 2,
  f0 = 3,
  c0 = 4,
  d0 = 5,
  Bu = 6,
  pc = 7,
  p0 = 8,
  Eu = 9,
  hc = 10,
  Bo = 11,
  h0 = 12,
  m0 = 13,
  v0 = 14,
  zw = [0.63, 0.98, 0.43, 0.85, 0.34, 0.38, 0.54, 0.43, 0.44, 0.46, 0.26, 0.42, 0.36, 0.4, 0.48],
  Sw = `
  attribute vec4 origin, axis, blade, motion;
  uniform vec3 hilt, span;
  uniform float reduced;
  varying vec3 vLight;
  varying vec4 vStroke;
  varying float vHeight;
  void main() {
    float u = position.x, edge = position.y, id = position.z;
    float side = mod(id,2.)*2.-1.;
    bool clampShut = axis.z == ${Iu}.;
    bool broken = axis.z == ${f0}.;
    bool flawless = axis.z == ${dc}.;
    bool bolt = axis.z == ${d0}.;
    bool parry = axis.z == ${Bu}.;
    bool rush = axis.z == ${Bo}.;
    bool wake = axis.z == ${pc}. || rush;
    bool hitCut = axis.z == ${p0}.;
    bool missed = axis.z == ${Eu}.;
    bool locked = axis.z == ${hc}.;
    bool mBurst = axis.z == ${h0}.;
    bool mExit = axis.z == ${m0}.;
    bool airSlam = axis.z == ${v0}.;
    float variant = motion.w;
    bool isAerial = variant > .5 && variant < 1.5;
    bool isFinisher = variant > 1.5 && variant < 2.5;
    bool isMirrorExit = variant > 2.5 && variant < 3.5;
    float life = origin.w;
    float t = mix(life,.32,reduced);
    float fade = (1.-smoothstep(.33,1.,life))*(1.-.34*reduced);
    float travel = 1.-exp(-6.*t);
    float reach = clampShut ? 1.13-.65*travel : .22+travel;
    float size = abs(axis.w)*mix(1.,.77,reduced);
    vec3 right = vec3(axis.y,0.,-axis.x)*sign(axis.w);
    vec3 forward = vec3(axis.x,0.,axis.y);
    vec3 up = vec3(0.,1.,0.);
    // Real sampled blade sweep tangent (world space) for directional slashes and shard ejection.
    float hasMotion = step(.05, dot(motion.xyz, motion.xyz));
    vec3 sweepAxis = hasMotion > .5 ? normalize(motion.xyz) : normalize(right*.88 + up*(.42*side) + forward*.2);
    vec3 sweepPerp = cross(sweepAxis, forward);
    if (length(sweepPerp) < .05) sweepPerp = cross(sweepAxis, up);
    sweepPerp = normalize(sweepPerp);
    // Only the travelling highlight follows the weapon. The free spray
    // retains the blade's angle at contact, even through a fast riposte.
    if (blade.w > 0.) {
      vec3 bevel = cross(blade.xyz,forward);
      if (dot(bevel,right)<0.) bevel = -bevel;
      right = normalize(right + .72*bevel);
      up = cross(forward,right)*sign(axis.w);
    }
    vec3 p = origin.xyz;
    vec3 gold = vec3(2.7,1.14,.16);
    vec3 ice = vec3(.19,1.16,2.65);
    vec3 azure = vec3(.34,1.08,2.55);
    vec3 crimson = vec3(2.55,.14,.038);
    vLight = clampShut ? vec3(2.32,.044,.017) : hitCut ? crimson : broken ? ice : gold;
    if (wake) {
      // Twin wakes just above the glass. The length comes directly from the
      // feet, so a stopped dash or lunge cannot leak its destination.
      float arc = sin(3.14159*u);
      float start = smoothstep(.36,.92,t);
      float along = mix(start,1.,u);
      float width = (rush ? .115 : .095)*arc*(1.-.75*t);
      float offset = side*((rush ? .09 : .07)+.13*arc+.07*t);
      p += forward*(axis.w*along) + right*(offset+edge*width);
      p.y += (.07+.13*arc)*(1.-u)+.03*edge*arc;
      vLight = rush ? mix(crimson,gold,u*u) : mix(ice,vec3(1.8,1.46,.77),u*u);
      vStroke = vec4(u,edge,t,fade*(rush ? .76 : .64)*step(id,1.)*smoothstep(.0,.23,axis.w)*(1.-reduced));
    } else if (id < 2. && (mBurst || mExit)) {
      // Fast directional fractured-glass streak on mirror burst and exit.
      float lead = 1.-exp(-9.*t);
      float tail = smoothstep(.18,.95,t);
      float along = mix(tail,lead,u)*size*(mExit ? 2.15 : 1.85);
      vec3 dirS = forward;
      vec3 perpS = cross(dirS, cameraPosition - p);
      float pLen = length(perpS);
      perpS = pLen > .0001 ? perpS / pLen : up;
      float width = (.032 + .078*sin(3.14159*u))*(1.-.58*t)*(side > 0. ? 1. : .68);
      p += dirS*along + right*(side*(.08 + .14*u)) + up*(.82 + .26*side*(1.-u)) + perpS*(edge*width);
      vLight = mExit ? mix(ice, crimson, smoothstep(.25,.9,u)) : mix(ice, vec3(2.1,2.28,2.45), u);
      vStroke = vec4(u,edge,t,fade*.88);
    } else if (id < 2. && airSlam) {
      // Downward-cleaving fractured aerial slam ribbon anchored cleanly above the glass floor.
      float spread = .16 + .32*travel;
      vec3 top = up*(1.48 - .36*travel) - forward*(.38 - .10*travel);
      vec3 bot = up*.06 + forward*(.26 + .62*travel);
      vec3 spine = mix(top, bot, u);
      vec3 diveDir = normalize(bot - top);
      vec3 worldPos = p + size*(spine + right*(side*spread*(1. - .38*u)));
      vec3 wing = cross(diveDir, cameraPosition - worldPos);
      float wLen = length(wing);
      wing = wLen > .0001 ? wing / wLen : right;
      float width = (.048 + .098*sin(3.14159*u))*(1.-.56*t);
      p = worldPos + wing*(edge*width*size);
      p.y = max(p.y, .05);
      vLight = side > 0. ? mix(azure, crimson, smoothstep(.2,.85,u)) : gold;
      vStroke = vec4(u,edge,t,fade*.92);
    } else if (blade.w > 0. && id < 1.) {
      // The cold edge catches at the contact, then runs out to the tip.
      // Camera-facing width keeps the reflection visible under the glass.
      float glide = min(1.,life*(bolt ? 4.8 : locked ? 4.2 : 3.1));
      float hot = 1.-smoothstep(.47,1.,glide);
      float center = mix(blade.w,.98,glide*(2.-glide)*(1.-reduced));
      p = hilt + span*u;
      vec3 eye = cameraPosition - p;
      vec3 normal = cross(span,eye);
      float width = (parry ? .094 : locked ? .078 : .066)*hot;
      p += normal/max(.0001,length(normal))*edge*width;
      p += eye/max(.0001,length(eye))*.028;
      vLight = (bolt || parry) ? ice : locked ? vec3(2.8,1.68,.5) : gold;
      vStroke = vec4(u-center,edge,-2.,hot*fade*.94*smoothstep(.0,.1,min(u,1.-u)));
    } else if (locked) {
      float a = 2.*u-1.;
      float flash = 1.-smoothstep(.18,1.,t);
      float spanL = size*(.28+.58*travel);
      vec3 dirL = side > 0. ? normalize(forward*.72+up*.69) : normalize(right*.86+up*.32);
      vec3 perpL = cross(dirL,cameraPosition-p);
      float pLen = length(perpL);
      perpL = pLen > .0001 ? perpL/pLen : up;
      float width = (.022+.062*sin(3.14159*u))*(1.-.55*t)*size;
      p += up*.92 + forward*.24 + dirL*(a*spanL) + perpL*(edge*width);
      vLight = vec3(2.85,1.58,.44);
      vStroke = vec4(u,edge,t,fade*flash*.9*step(id,1.));
    } else if (missed) {
      // Empty-air recovery sweep: cool hollow crescent with zero hit sparks.
      // Evade slips run brighter wind-ice; pure whiffs dissipate steel-silver.
      bool slipped = axis.w < 0.;
      float arcA = (u-.5)*(slipped ? 1.55 : 2.15) + .35*t*side;
      float rad = size*(.62+.58*travel)*(side > 0. ? 1. : .86);
      float width = (.035+.092*sin(3.14159*u))*(1.-.62*t)*size;
      vec3 sweepDir = forward*cos(arcA) + right*sin(arcA);
      p += sweepDir*(rad + edge*width) + up*(.86 + .16*side*cos(arcA) - .24*t);
      vLight = slipped ? vec3(.44,1.24,1.95) : vec3(.72,.85,1.08);
      vStroke = vec4(u,edge,t,fade*(slipped ? .76 : .62)*step(id,1.));
    } else if (id < 2. && hitCut) {
      // Blade-aligned directional fractured slash: follows real 3D sweep vector.
      float a = 2.*u-1.;
      float spread = isFinisher ? 1.24 : isMirrorExit ? 1.18 : isAerial ? 1.12 : .98;
      float cutReach = (.36 + 1.06*travel)*spread;
      vec3 slashDir = isFinisher && side < 0.
        ? normalize(sweepAxis*.78 - sweepPerp*.52 + forward*.22)
        : normalize(sweepAxis + forward*(.18*(1.-a*a)));
      vec3 slashNorm = cross(slashDir, cameraPosition - p);
      float snLen = length(slashNorm);
      slashNorm = snLen > .0001 ? slashNorm / snLen : sweepPerp;
      float width = ((isFinisher ? .062 : .046) + (isFinisher ? .122 : .098)*sin(3.14159*u))*(1.-.56*t);
      p += size*(slashDir*(a*cutReach) + slashNorm*(edge*width) + sweepPerp*(side*(isFinisher ? .11 : .055)*travel) + forward*(.24*travel));
      vLight = isAerial ? (side > 0. ? mix(azure, crimson, u*.7) : vec3(2.5,1.45,.42))
             : isMirrorExit ? (side > 0. ? mix(ice, crimson, smoothstep(.2,.85,u)) : vec3(2.35,2.4,2.6))
             : isFinisher ? (side > 0. ? crimson : gold)
             : (side > 0. ? crimson : vec3(2.75,.52,.11));
      vStroke = vec4(u,edge,t,fade);
    } else if (id < 2. && (bolt || parry)) {
      // Crossed-steel angular deflection: incoming cut splits cleanly on an oblique rebound tangent.
      float a = bolt ? u : 2.*u-1.;
      float lift = bolt ? .58*a-.14*a*a : .66*a*side;
      float along = bolt ? a*(1.54+.3*side) : a*1.12;
      vec3 tangent = right*along + up*lift + forward*(.16*a*a);
      vec3 normal = normalize(up - right*(bolt ? .58 : .66*side));
      float width = (.054+.088*sin(3.14159*u))*(1.-.62*t);
      p += size*(tangent*reach + normal*(edge*width+(bolt ? side*.042 : .0)));
      vLight = bolt || side>0. ? ice : gold;
      vStroke = vec4(u,edge,t,fade);
    } else if (id < 2.) {
      // Guard / perfect parry / caught / shattered: split bevel with crisp angular rebound.
      float a = (u-.5)*2.48 + .71*t - .19;
      float bend = sin(a), sweep = cos(a);
      float r = reach*(1.+.07*bend);
      float width = (flawless ? .25 : .22)*(.38+.62*sin(u*3.14159));
      float rim = r+width*edge;
      vec3 arc = right*(1.16*sweep)+up*bend+forward*(.42*bend+.24*sweep);
      p += size*(side*arc*rim+forward*travel*.39);
      if (flawless && side > 0.) vLight = ice;
      vStroke = vec4(u,edge,t,fade);
    } else {
      // Directional fractured glass filaments following actual blade motion or deflection tangent.
      vec3 seed = fract((id+.37)*vec3(.75488,.32472,.61803));
      float angle = (seed.x-.5)*2.25;
      float speed = .72+1.62*seed.z;
      float age = max(0.,t-.125*seed.y);
      float time = max(0.,age-(1.-u)*(.034+.14*seed.y));
      float radial = 1.-exp(-4.2*time);
      vec3 ejection = right*(side*cos(angle)) + up*sin(angle)
        + forward*(.29+1.52*(seed.y-.5));
      if (mBurst || mExit) {
        p.y += .72;
        ejection = forward*(1.25+1.15*seed.z) + right*(side*(.16+.34*seed.x)) + up*(.44*(seed.y-.35));
        vLight = mExit && seed.z < .45 ? crimson : ice;
      } else if (airSlam) {
        ejection = forward*(.72+.95*seed.z) + right*(side*(.52+.72*seed.x)) + up*(.35+.85*seed.y);
        vLight = seed.z < .45 ? azure : crimson;
      } else if (bolt || parry || flawless) {
        // Deflection throws a tight angular rebound fan along the glancing tangent (not radial).
        ejection = right*(.56+.78*seed.x)*(bolt ? 1. : side) + up*(.78*seed.y-.18) + forward*(.18+.52*seed.z);
        vLight = (bolt || parry || seed.z < .55) ? ice : gold;
      } else if (hitCut) {
        // Impact shards follow the real 3D blade sweep vector + forward follow-through.
        ejection = sweepAxis*(.78+.98*seed.z) + forward*(.62+.86*seed.x) + sweepPerp*(side*(.18+.44*seed.y));
        if (isAerial) vLight = seed.z < .55 ? azure : vec3(2.6,1.35,.32);
        else if (isMirrorExit) vLight = seed.z < .5 ? ice : crimson;
        else if (isFinisher) vLight = seed.z < .4 ? gold : crimson;
        else vLight = seed.z < .3 ? vec3(2.85,.62,.12) : crimson;
      }
      p += size*ejection*speed*radial;
      p.y += size*time*(1.72+seed.x-4.9*time);
      vec3 tangent = ejection*(4.2*speed*(1.-radial));
      tangent.y += 1.72+seed.x-9.8*time;
      vec3 normal = cross(tangent,cameraPosition-p);
      float width = (.011+.042*seed.y*seed.y)*(.09+.91*u);
      p += normal/max(.0001,length(normal))*edge*width*size;
      if ((flawless && seed.z < .45) || (parry && seed.z < .8)) vLight = ice;
      float heat = smoothstep(.0,.07,age)*(1.-smoothstep(.38+.22*seed.x,1.,age));
      vStroke = vec4(u,edge,-1.,heat*fade);
    }
    vHeight = p.y;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  Pw = `
  varying vec3 vLight;
  varying vec4 vStroke;
  varying float vHeight;
  float line(float d, float width) {
    float aa = min(.21,.55*fwidth(d));
    return 1.-smoothstep(max(.0,width-aa),width+aa,abs(d));
  }
  void main() {
    float u = vStroke.x, d = vStroke.y, age = vStroke.z;
    float alpha = vStroke.w*smoothstep(.02,.14,vHeight);
    vec3 pearl = vec3(2.6,2.34,1.77);
    vec3 col;
    if (age >= 0.) {
      float bevel = exp(-5.1*abs(d));
      float seam = line(d,.044);
      float split = abs(fract(7.*u+.33*d)-.5);
      float glass = line(d+.37+.28*split,.036);
      float prism = line(d-.24,.019);
      float glint = exp(-18.*abs(u-.09-1.35*age));
      float ray = exp(-11.*abs(d))*glint;
      float facet = max(0.,1.-abs(d+.23)/.27)*split;
      col = vLight*(bevel+.7*facet+ray) + pearl*(seam+.29*glass+glint)
          + vec3(.24,.92,1.97)*prism;
      float light = .65*bevel+.41*glass+.45*prism+facet+seam+ray;
      alpha *= min(.95,light)*smoothstep(.0,.18,min(u,1.-u));
    } else if (age < -1.5) {
      float catchLight = exp(-16.*abs(u));
      float core = line(d,.102);
      float halo = exp(-4.4*abs(d));
      col = mix(vLight,pearl,core)*(.63+1.04*catchLight);
      alpha *= min(1.,core+.68*halo)*(.25+.75*catchLight);
    } else {
      float core = line(d,.27*u);
      float spark = exp(-11.*abs(u-.88));
      col = vLight*(.36+u)+pearl*(.6*core+spark);
      alpha *= min(1.,core+.6*exp(-4.*abs(d)))*u*(1.-smoothstep(.87,1.,u));
    }
    gl_FragColor = vec4(col,alpha);
    ${ie}
  }`
function Tw() {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    e = [],
    n = []
  for (let index = 0; index < 2 + bw; index++) {
    let i = index < 2 ? u0 : 5
    for (let index2 = 0; index2 <= i; index2++) {
      let o = e.length / 3
      ;(e.push(index2 / i, -1, index, index2 / i, 1, index), index2 && n.push(o - 2, o - 1, o, o, o - 1, o + 1))
    }
  }
  ;(instancedBufferGeometry.setIndex(n), instancedBufferGeometry.setAttribute('position', new ce(e, 3)))
  for (let a of ['origin', 'axis', 'blade', 'motion'])
    instancedBufferGeometry.setAttribute(a, new InstancedBufferAttribute(new Float32Array(4 * l0), 4).setUsage(et))
  return instancedBufferGeometry
}
/** @param {import('three').Scene} t */
function Wu(t) {
  let geometry = Tw(),
    { origin, axis, blade, motion } = /** @type {Record<"origin"|"axis"|"blade"|"motion", THREE.InstancedBufferAttribute>} */ (geometry.attributes),
    reduced = {
      value: 0,
    },
    hilt = {
      value: new Vector3(),
    },
    span = {
      value: new Vector3(),
    },
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    d = !1,
    p = 1,
    h = 0,
    m = 1,
    shaderMaterial = new ShaderMaterial({
      vertexShader: Sw,
      fragmentShader: Pw,
      uniforms: {
        reduced,
        hilt,
        span,
      },
      side: ze,
      forceSinglePass: !0,
      transparent: !0,
      depthWrite: !1,
      blending: Rt,
    }),
    mesh = new Mesh(geometry, shaderMaterial)
  ;((mesh.name = 'Morrow split corona'), (mesh.frustumCulled = !1), (mesh.renderOrder = 18), t.add(mesh))
  function g() {
    ;((mesh.visible = !1), (geometry.instanceCount = 0), (d = !1), vector33.set(0, 0, 0), (p = 1), (h = 0), (m = 1))
  }
  function y(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {DuelTypes.Actor} */ position2, /** @type {number} */ _, /** @type {number} */ L, /** @type {number} */ A, R = 0) {
    let F = position2.x - position.x,
      D = position2.z - position.z,
      magnitude = Math.hypot(F, D),
      G = magnitude ? F / magnitude : Math.sin(position2.yaw),
      H = magnitude ? D / magnitude : Math.cos(position2.yaw),
      N = _ === s0 || _ === dc || _ === Iu ? Math.min(magnitude * 0.5, 0.59) : 0
    w(position.x + G * N, A, position.z + H * N, G, H, _, L, R)
  }
  function w(/** @type {number} */ C, /** @type {number} */ S, /** @type {number} */ _, /** @type {number} */ L, /** @type {number} */ A, /** @type {number} */ R, /** @type {number} */ F, D = 0) {
    geometry.instanceCount === l0 &&
      (origin.array.copyWithin(0, 4),
      axis.array.copyWithin(0, 4),
      blade.array.copyWithin(0, 4),
      motion.array.copyWithin(0, 4),
      geometry.instanceCount--)
    let I = geometry.instanceCount++
    if (
      (origin.setXYZW(I, C, S, _, 0),
      axis.setXYZW(I, L, A, R, F),
      blade.setXYZW(I, 0, 0, 0, 0),
      p <= 0.14 && vector33.lengthSq() > 0.01 ? motion.setXYZW(I, vector33.x, vector33.y, vector33.z, D) : motion.setXYZW(I, 0, 0, 0, D),
      R === hc)
    ) {
      let position = span.value,
        Y = position.lengthSq()
      if (Y >= 0.01 && Y <= 9 && Math.hypot(hilt.value.x - C, hilt.value.z - _) <= 1.85) {
        let root2 = Math.sqrt(Y)
        blade.setXYZW(I, position.x / root2, position.y / root2, position.z / root2, 0.42)
      }
      return
    }
    if (R < c0 || R > Bu) return
    let position2 = span.value,
      H = position2.lengthSq()
    if (H < 0.01) return
    vector3.set(C, S, _).sub(hilt.value)
    let Z = vector3.dot(position2) / H
    if (Z <= 0 || Z >= 1 || vector3.addScaledVector(position2, -Z).lengthSq() > 1e-6) return
    let root3 = Math.sqrt(H)
    blade.setXYZW(I, position2.x / root3, position2.y / root3, position2.z / root3, Z)
  }
  let M = (/** @type {number|undefined} */ C) => Number.isFinite(C),
    k = (/** @type {number|undefined} */ C, /** @type {number} */ S) => (Number.isFinite(C) ? /** @type {number} */ (C) : S),
    z = (/** @type {IdleTypes.PlanarPoint[]} */ C, /** @type {number} */ S, /** @type {number} */ _) => C.some((/** @type {IdleTypes.PlanarPoint} */ position) => Math.hypot(position.x - S, position.z - _) < 0.05)
  function P(/** @type {DuelTypes.Mind} */ C, /** @type {DuelTypes.Actor} */ S, /** @type {DuelTypes.DuelEvent} */ _) {
    if (_?.mirrorExit || C?.cast?.move?.mirrorExit === !0) return 3
    if (_?.airPursuit || _?.airborne || _?.slam) return 1
    let L = fc(C, S, null)
    return L === Yi
      ? 3
      : L === Ir
        ? 1
        : L === Io || _?.heavy || _?.fullLunge
          ? 2
          : L === Ni
            ? 4
            : m <= 0.06 && h > 0
              ? h
              : 0
  }
  /** @param {Mo.View} frame
   * @param {number} A 帧间隔（秒）
   * @param {boolean} R 减少动态效果 */
  function b({ events, hero, boss: boss2, foe }, A, R) {
    if (
      boss2?.base &&
      boss2.tip &&
      !boss2.bare &&
      M(boss2.base.x) &&
      M(boss2.base.y) &&
      M(boss2.base.z) &&
      M(boss2.tip.x) &&
      M(boss2.tip.y) &&
      M(boss2.tip.z)
    ) {
      if ((hilt.value.copy(boss2.base), span.value.subVectors(boss2.tip, boss2.base), d && A > 0)) {
        vector3.subVectors(boss2.tip, vector32)
        let E = vector3.length()
        E > 0.02 && E < 3 ? (vector33.copy(vector3).divideScalar(E), (p = 0)) : E >= 3 && (vector33.set(0, 0, 0), (p = 1))
      }
      ;(vector32.copy(boss2.tip), (d = !0))
    } else (span.value.set(0, 0, 0), (d = !1), vector33.set(0, 0, 0), (p = 1))
    A > 0 && ((p += A), (m += A))
    let mind = foe?.mind
    if (mind?.cast?.move || mind?.airPursuit?.active || mind?.aerial || mind?.execution || mind?.final) {
      let E = fc(mind, boss2, null)
      ;((h = E === Yi ? 3 : E === Ir ? 1 : E === Io ? 2 : 0), (m = 0))
    }
    if (!mesh.visible && !events.length) return
    reduced.value = +!!R
    let instanceCount = 0,
      G = !0
    for (let index = 0; index < geometry.instanceCount; index++) {
      let O = origin.getW(index) + A / zw[axis.getZ(index)]
      O >= 1 || (origin.copyAt(instanceCount, origin, index).setW(instanceCount, O), axis.copyAt(instanceCount, axis, index), blade.copyAt(instanceCount, blade, index), motion.copyAt(instanceCount++, motion, index))
    }
    geometry.instanceCount = instanceCount
    let H = (/** @type {DuelTypes.DuelEvent} */ E) => !E.actor || (E.actor !== boss2 && !E.actor.rival && (!hero || E.actor === hero)),
      Z = (/** @type {DuelTypes.DuelEvent} */ E) =>
        E.kind === 'morrow' &&
        E.cue === 'slam' &&
        !E.reversed &&
        !mind?.aerial &&
        !mind?.execution &&
        (E.airPursuit === 'slam' ||
          mind?.cast?.move?.airPursuit === 'slam' ||
          mind?.cast?.move?.slam === !0 ||
          mind?.airPursuit?.active?.stage === 'airSlam'),
      position = events.find(Z) ?? null,
      B = [],
      Y = [],
      J = !1
    for (let event of /** @type {Mo.Hit[]} */ (events)) {
      if (event.kind === 'parry' && H(event)) {
        let O = k(event.x, hero?.x),
          U = k(event.z, hero?.z)
        if (M(O) && M(U) && !z(Y, O, U)) {
          Y.push({
            x: O,
            z: U,
          })
          let q =
            M(event.x) && M(event.z)
              ? event
              : {
                  x: O,
                  z: U,
                }
          y(q, boss2, event.perfect ? dc : s0, event.perfect ? 1.46 : 0.81, k(event.y, 1.23), 4)
        }
      }
      if (event.kind === 'hurt' && H(event)) {
        let O = k(event.x, hero?.x),
          U = k(event.z, hero?.z)
        if (M(O) && M(U) && !z(B, O, U)) {
          B.push({
            x: O,
            z: U,
          })
          let q = boss2 && M(boss2.x) && M(boss2.z),
            Q = M(event.yaw) ? Math.sin(event.yaw) : q ? O - boss2.x : 0,
            he = M(event.yaw) ? Math.cos(event.yaw) : q ? U - boss2.z : 1,
            magnitude = Math.hypot(Q, he),
            angle = k(boss2?.yaw, 0),
            re = P(mind, boss2, event),
            we = re === 2 || re === 3 ? 1.22 : re === 1 ? 1.12 : event.fullLunge || event.heavy ? 1.18 : 0.86
          w(
            O,
            k(event.y, 1.15),
            U,
            magnitude > 0.001 ? Q / magnitude : Math.sin(angle),
            magnitude > 0.001 ? he / magnitude : Math.cos(angle),
            p0,
            we,
            re,
          )
        }
      }
      if (event.kind === 'morrow') {
        if (
          (event.cue === 'airReverse' && y(event, boss2, dc, 1.25, event.y + 1, 4),
          event.cue === 'caught' && y(event, hero, Iu, 0.86, 1.23, 2),
          event.cue === 'shatter' && y(event, hero, f0, 1.12, event.y || 1.23, 4),
          event.cue === 'brace' && y(event, hero, c0, 0.48, event.y, 4),
          event.cue === 'deflect' && y(event, hero, d0, event.side < 0 ? -0.75 : 0.75, event.y, 4),
          event.cue === 'turnblade' && y(event, hero, Bu, 1.06, event.y, 4),
          event.cue === 'quickstep' && !R)
        ) {
          let O = k(event.x, boss2?.x),
            U = k(event.z, boss2?.z),
            angle2 = k(event.yaw, k(boss2?.yaw, 0))
          M(O) && M(U) && w(O, k(event.y, 0.08), U, Math.sin(angle2), Math.cos(angle2), pc, 0, 0)
        }
        if (event.cue === 'castLock') {
          let O = k(event.x, boss2?.x),
            U = k(event.z, boss2?.z),
            angle3 = k(event.yaw, k(boss2?.yaw, 0))
          M(O) &&
            M(U) &&
            w(O, k(event.y, 0.08), U, Math.sin(angle3), Math.cos(angle3), hc, event.fullLunge ? 1.05 : 0.74, P(mind, boss2, event))
        }
        if (event.cue === 'swing' && event.fullLunge && !R) {
          let O = k(event.x, boss2?.x),
            U = k(event.z, boss2?.z),
            angle4 = k(event.yaw, k(boss2?.yaw, 0))
          M(O) && M(U) && w(O, k(event.y, 0.08), U, Math.sin(angle4), Math.cos(angle4), Bo, 0, 2)
        }
        if (event.cue === 'whiff' || event.cue === 'evade') {
          if (
            (event.cue === 'evade' && (J = !0),
            event.cue === 'whiff' &&
              position &&
              (event.slam ||
                event.airPursuit === 'slam' ||
                mind?.cast?.move?.slam === !0 ||
                mind?.cast?.move?.airPursuit === 'slam'))
          )
            continue
          let O = k(event.x, boss2?.x),
            U = k(event.z, boss2?.z),
            q = k(event.yaw, k(boss2?.yaw, 0))
          if (M(O) && M(U)) {
            let Q = event.fullLunge ? 1.24 : event.lunge ? 1.08 : 0.92
            w(O, k(event.y, 0.08), U, Math.sin(q), Math.cos(q), Eu, event.cue === 'evade' ? -Q : Q, 0)
          }
        }
        if (event.cue === 'mirrorBurst') {
          let O = k(event.x, boss2?.x),
            U = k(event.z, boss2?.z)
          if (M(O) && M(U)) {
            let position2 = Number.isInteger(event.pane) && event.pane >= 0 && event.pane < Ye ? mirrorPaneCenter(event.pane) : null,
              Q = position2 ? position2.x - O : Math.sin(k(boss2?.yaw, 0)),
              he = position2 ? position2.z - U : Math.cos(k(boss2?.yaw, 0)),
              magnitude2 = Math.hypot(Q, he)
            w(
              O,
              k(event.y, 0.08),
              U,
              magnitude2 > 0.001 ? Q / magnitude2 : 0,
              magnitude2 > 0.001 ? he / magnitude2 : 1,
              h0,
              Math.min(2.2, Math.max(0.9, magnitude2 * 0.38)),
              3,
            )
          }
        }
        if (event.cue === 'egress') {
          let position3 = Number.isInteger(event.pane) && event.pane >= 0 && event.pane < Ye ? mirrorPaneCenter(event.pane) : null,
            U = k(event.x, position3?.x ?? boss2?.x),
            q = k(event.z, position3?.z ?? boss2?.z),
            Q = M(position3?.yaw) ? /** @type {DuelTypes.VisualPose} */ (position3).yaw : k(event.yaw, k(boss2?.yaw, 0))
          M(U) && M(q) && w(U, k(event.y, 0.08), q, Math.sin(Q), Math.cos(Q), m0, 1.35, 3)
        }
      }
    }
    if (position && !B.length && !Y.length && !J) {
      let E = k(position.x, boss2?.x),
        O = k(position.z, boss2?.z),
        U = k(position.yaw, k(boss2?.yaw, 0))
      M(E) && M(O) && w(E, Math.max(0.08, k(position.y, 0.12)), O, Math.sin(U), Math.cos(U), v0, 1.18, 1)
    }
    for (let index2 = 0; index2 < geometry.instanceCount; index2++) {
      let O = axis.getZ(index2)
      if (O !== pc && O !== Bo && O !== Eu && O !== hc) {
        G = !1
        continue
      }
      if (
        (O !== pc && O !== Bo) ||
        !boss2 ||
        !M(boss2.x) ||
        !M(boss2.z) ||
        (foe && foe.mind.stage !== (O === Bo ? 'cast' : 'footwork'))
      )
        continue
      let U = boss2.x - origin.getX(index2),
        q = boss2.z - origin.getZ(index2),
        Q = U * axis.getX(index2) + q * axis.getY(index2)
      axis.setW(index2, Math.max(axis.getW(index2), Q))
    }
    ;(geometry.setDrawRange(0, R || G ? u0 * 12 : 1 / 0),
      (mesh.visible = geometry.instanceCount > 0),
      mesh.visible && (origin.needsUpdate = axis.needsUpdate = blade.needsUpdate = motion.needsUpdate = !0))
  }
  function T() {
    ;(mesh.removeFromParent(), geometry.dispose(), shaderMaterial.dispose())
  }
  return (
    g(),
    {
      update: b,
      reset: g,
      dispose: T,
    }
  )
}

export { Du, Wu }
