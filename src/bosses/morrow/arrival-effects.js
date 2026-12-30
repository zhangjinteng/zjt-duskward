/** @import * as Mo from './stage-types.ts' */
// 登场特效、实例属性与粒子更新。
/** @import * as THREE from 'three' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { vertexSource2 } from '../../shaders/morrow-sources.ts'
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import { T as Ve } from '../../skills/techniques.js'
import { M as Ca } from '../../effects/brush-strokes.js'
import {
  Be as InstancedBufferGeometry,
  Ic as Vector3,
  Sd as Aa,
  Tc as Group,
  _d as ShaderMaterial,
  dd as ce,
  j as ze,
  m as Rt,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import {
  turnTowards,
  clampToRing,
  setAnimationClip,
  advanceLoopingClip,
  sinAngle,
  cosAngle,
  ha as resolveIncomingHit,
  lengthXZ,
  smoothStep01,
  distanceXZ,
  yawTo,
} from '../../combat/unit.js'
import { h as Ts } from '../../audio/mixer.js'
import { outerRadius, _s, pr } from './mirror-panes.js'
import { easeTraversalRange } from './traversal-math.js'
import { Ue } from './reflection.js'
import { Zl } from './crossing-effects.js'

var Ei = `
  uniform float clockTime, motion;
  varying vec2 p;
  const vec3 ice = vec3(.35,.64,1.);
  const vec3 pearl = vec3(.81,.92,1.);
  const vec3 gold = vec3(1.,.51,.17);
  float line(float d, float w) {
    return 1.-smoothstep(w,w+max(.0001,fwidth(d)),abs(d));
  }
`,
  Qx = `
  attribute vec4 anchor, light;
  varying vec4 lit;
  varying vec2 p;
  void main() {
    float a = anchor.w;
    vec3 right = vec3(cos(a),0.,-sin(a));
    p = position.xy*vec2(1.32,2.45);
    vec3 world = anchor.xyz + right*p.x + vec3(0.,p.y+1.69,0.);
    lit = vec4(light.xyz,dot(normalize(cameraPosition-world),right));
    gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
  }`,
  jx =
    Ei +
    `
  varying vec4 lit;
  void main() {
    vec2 q = abs(p-vec2(0.,.2));
    float d = min(min(1.09-q.x,2.04-q.y),(2.79-q.x-q.y)*.7071);
    float arc = length(p)-.68;
    float turn = lit.y, release = lit.z;
    float blaze = motion*exp(-7.*abs(p.x-.39*p.y+5.*(turn-release)-2.3));
    float sun = abs(p.x+.24*p.y+1.78*lit.w+.09*sin(.41*clockTime));
    float reflection = .068*exp(-5.*sun)+.021*exp(-12.*abs(sun-.22));
    float edge = exp(-abs(d)*14.);
    float pulse = .54+.28*sin(p.y*2.+clockTime*.51)+1.4*release;
    float crown = abs(p.x)+.22*abs(p.y-1.79);
    float serif = 1.-smoothstep(.049,.055,crown);
    vec3 c = ice*(.009+.19*exp(-dot(p,p)*1.9)+reflection+.013*edge);
    c += pearl*(.62*blaze+.55*line(d,.005)+.8*serif);
    c += gold*(line(d-.037,.009)*pulse+line(d-.103,.0017)*.21+.09*edge);
    c += gold*(.39*line(arc,.005)+.1*line(arc-.054,.002)+.12*exp(-9.*abs(arc)));
    c += gold*(.12*line(p.x,.002)*smoothstep(.74,1.44,q.y));
    c += ice*(.89*line(p.y+1.69,.002)+.08*exp(-abs(p.y+1.69)*7.));
    c += gold*release*exp(-abs(p.x)*5.)*1.61;
    gl_FragColor = vec4(c,lit.x*mix(edge,.985,step(0.,d)));
    ${ie}
  }`,
  e3 = vertexSource2,
  t3 =
    Ei +
    `
  varying float glow;
  void main() {
    float beam = exp(-5.*abs(p.x));
    vec3 c = mix(gold,pearl,beam);
    gl_FragColor = vec4(c,glow*sin(3.14159*p.y)*beam);
    ${ie}
  }`,
  a3 = `
  varying vec2 p;
  void main() {
    p = position.xy*vec2(4.5,2.96);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,0.,1.);
  }`,
  n3 =
    Ei +
    `
  uniform float show, split, vista;
  float hash(vec2 s) {
    vec3 k = fract(s.xyx*vec3(.1031,.1030,.0973));
    k += dot(k,k.yzx+33.33);
    return fract((k.x+k.y)*k.z);
  }
  float stars(vec2 s) {
    vec2 k = floor(s);
    float n = hash(k);
    vec2 v = fract(s)-.28-.49*vec2(fract(n*71.),fract(n*389.));
    return step(.953,n)*exp(-distance(v,vec2(0.))*27.)*(.4+1.3*sin(n*293.+clockTime*.4));
  }
  void main() {
    // Three facets along a natural fault. Moving both halves in opposing
    // directions exposes an incandescent beveled inner wall.
    vec2 v = mat2(.953,.303,-.303,.953)*p;
    float fault = v.x+.11*abs(v.y+.54)-.22*abs(v.y-.22)+.33*abs(v.y+.13)-.08;
    float span = split*(.024+.31*motion);
    float seam = abs(fault)-span;
    vec2 q = v-vec2(sign(fault)*span,0.);
    float r = length(q);
    float a = atan(q.y,q.x+.000001);
    float d = r-1., outside = smoothstep(-.006,.006,d);
    float star = max(0.,stars(v*79.)+stars(v*42.+17.)*.67);
    float e = .087*clockTime;
    float cloud = sin(15.*a+d*3.+e)+.66*sin(33.*a-d*5.-e)+.26*sin(73.*a+e);
    float ray = .5+.25*sin(117.*a+cloud*3.-e)+.25*cos(169.*a+e);
    float jets = (.66+.18*cloud+.41*ray)*exp(-abs(d)*(7.3-2.9*ray));
    float flare = length(q-vec2(-.711,.703));
    float stroke = exp(-abs(q.y-.703)*392.-abs(q.x+.711)*3.9);
    vec3 air = ice*(.087+.068*vista)*exp(-abs(d)*1.59);
    air += pearl*(.35*jets+.69*exp(-abs(d)*36.)+.48*star);
    air += gold*(.044+.054*cloud)*jets;
    vec3 stone = ice*(.00079+.0039*exp(-abs(q.y+.51*q.x-.33)*4.));
    stone += pearl*(.08*exp(-abs(d)*39.));
    vec3 c = mix(stone,air,outside);
    c += mix(pearl,gold,.19)*(.88*exp(-abs(d)*128.)+2.5*line(d,.004));
    c += vec3(1.,.82,.57)*(1.7*stroke+5.5*exp(-flare*23.));
    if (split>.0001) {
      float open = split*(1.-smoothstep(1.24,2.61,abs(v.y)));
      float world = length(vec2(v.x*1.1,v.y+.34))-.36;
      vec3 gulf = vec3(.16,.018,.005)+ice*(.41*star+.23*exp(-abs(v.y)*2.));
      gulf += gold*(1.41*exp(-abs(world)*29.)+line(world,.006));
      gulf *= mix(.053,1.,smoothstep(-.04,.0,world));
      c = mix(c,gulf,open*(1.-smoothstep(-.01,.0,seam)));
      c += gold*open*(.43*exp(-abs(seam)*7.)+2.8*line(seam,.006));
      c += pearl*open*exp(-abs(seam)*69.);
    }
    float skirt = (1.-smoothstep(1.56,2.96,abs(p.y)))*(1.-smoothstep(2.6,4.5,abs(p.x)));
    gl_FragColor = vec4(c,show*skirt);
    ${ie}
  }`,
  i3 = `
  attribute vec4 seed;
  uniform float split, motion;
  varying vec2 p;
  varying vec3 facet;
  void main() {
    float a = seed.x, h = seed.y*seed.y;
    float move = split*motion;
    float reach = 8.5+seed.w*13.-move*3.;
    vec3 origin = vec3(sin(a)*reach,.43+seed.z*3.+move*h*14.,-cos(a)*reach);
    float tilt = seed.w*3.+move*seed.z*2.;
    p = position.xy;
    vec2 v = p*vec2(.041+.41*seed.w,.16+.85*h);
    v = mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*v;
    vec3 world = origin+vec3(v.x,v.y,v.x*seed.z);
    facet = vec3(seed.z,h,.5+.5*sin(tilt*6.));
    gl_Position = projectionMatrix*modelViewMatrix*vec4(world,1.);
  }`,
  r3 =
    Ei +
    `
  varying vec3 facet;
  uniform float split;
  void main() {
    float d = min(1.-abs(p.y),.52-p.y*.47-abs(p.x));
    if (d<0.) discard;
    float l = facet.z;
    float horizon = p.y*.61+p.x*.14+facet.x-.8;
    float corona = length(vec2(.23*p.x+.7*facet.y,horizon))-.42;
    vec3 c = mix(ice,gold,step(.68,facet.x))*
      (.012+.39*pow(l,8.)+.17*exp(-8.*abs(corona))+(.23+l)*line(d,.016));
    c += pearl*(.58*line(corona,.003)+.08*exp(-abs(horizon)*39.));
    gl_FragColor = vec4(c,smoothstep(.0,.16+facet.y*.76,split));
    ${ie}
  }`,
  o3 = `
  attribute vec4 seed;
  uniform float attendance;
  varying vec2 p;
  varying vec4 suit;
  varying vec3 row;
  void main() {
    suit = fract(seed.zzww*vec4(32.73,128.9,46.34,73.54));
    float tier = seed.y, a = seed.x+.028*(suit.x-.5);
    float r = 15.4+tier*2.58+1.03*seed.z;
    vec3 foot = vec3(r*sin(a),.14+tier*.37+.23*suit.w,-r*cos(a));
    float light = smoothstep(.18*tier+.15*seed.w,.43+.17*tier,attendance);
    row = vec3(seed.z,seed.w,light*(1.-.26*tier)*(.73+.27*suit.x));
    p = position.xy*vec2(.88,1.83)+vec2(0.,1.47);
    float height = .9+.19*suit.z;
    float width = .81+.31*seed.z;
    vec3 v = foot+vec3(p.x*width*cos(a),p.y*height,p.x*width*sin(a));
    gl_Position = projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,
  s3 =
    Ei +
    `
  varying vec4 suit;
  varying vec3 row;

  float limb(vec2 v,vec2 a,vec2 b,float radius) {
    vec2 axis = b-a;
    return length(v-a-axis*clamp(dot(v-a,axis)/dot(axis,axis),0.,1.))-radius;
  }

  // The grip stays in the fist as the silhouette changes from a sword
  // at guard to a recurve bow, halberd or long pike with a split pennant.
  float weapon(vec2 v) {
    float y = v.y, u = v.x-(suit.y-.47)*.25*y;
    float h = .93+.29*suit.w;
    if (suit.x<.27) {
      float blade = max(abs(u)-.046+.087*max(y-.26,0.),abs(y-.41)-.39);
      float guard = max(abs(u)-.16,abs(y-.049+.19*abs(u))-.017);
      float grip = max(abs(u)-.02,abs(y+.084)-.15);
      return min(min(blade,guard),grip);
    }
    if (suit.x<.48) {
      float arc = u-.132+.28*y*y-.074*smoothstep(.57,.84,abs(y));
      return max(abs(y)-.896,min(abs(arc)-.022,abs(u+.012)-.006));
    }
    float shaft = max(abs(u)-.017,y-h);
    vec2 tip = vec2(u,y-h);
    if (suit.x<.71) {
      float axe = max(length(tip-vec2(.19,.06))-.215,.162-length(tip-vec2(.015,.083)));
      float hook = max(abs(tip.x+.004)-.16,abs(tip.y-.031+.29*tip.x)-.04);
      return min(min(shaft,hook),max(axe,tip.x-.24));
    }
    float blade = max(-tip.y-.085,abs(tip.x)+.29*abs(tip.y-.026)-.072);
    float ribbon = max(abs(tip.x+.128)-.14,abs(tip.y-.54*tip.x+.09)-.036);
    return min(shaft,min(blade,ribbon));
  }

  void main() {
    vec2 v = vec2(p.x*mix(1.,-1.,step(.5,row.y)),p.y);
    vec2 fist = vec2(.36+.058*row.x,1.08+.31*suit.y);
    float steel = weapon(v-fist);
    float d = steel, relief = 0.;
    if (abs(v.x)<.61 && v.y<2.16) {
      float u = v.x+.072*(suit.z-.5)*(1.45-v.y);
      float y = v.y+.029*sign(u)*(suit.w-.35);
      float w = abs(u);
      float waist = w-.164-.048*smoothstep(1.06,1.46,y);
      float chest = max(waist,y-1.56+.38*w);
      float arm = min(limb(v,vec2(.226,1.45),vec2(.286,1.128),.079),
                      limb(v,vec2(.286,1.128),fist,.066));
      arm = min(arm,limb(v,vec2(-.23,1.44),vec2(-.294,.91),.078));
      float trailing = (.105+.21*suit.y)*max(1.38-y,0.);
      float cape = max(y-1.53,abs(u+trailing*.51)-.243-trailing);
      float folds = .5+.5*sin(u*59.+y*4.+suit.y*9.);
      cape += .026*folds;

      // Overlapping spaulders, a turned collar and a recessed face under
      // either a pointed cowl or a crested, faceted helm.
      vec2 q = vec2(w-.209,y-1.442);
      float plate = length(q*vec2(.92,1.11))-.143;
      float lip = abs(q.y+.46*q.x-.034)-.01;
      float collar = max(w-.174,abs(y-1.545-w*.37)-.076);
      vec2 head = vec2(u+.084*(suit.y-.53),v.y-1.717);
      float chin = abs(head.x)-.107+.32*max(.0,-head.y);
      float helm = max(chin,length(head*vec2(.94,.77))-.115);
      if (suit.w<.31) {
        float hood = abs(head.x+.18*head.y)+.43*head.y-.116;
        helm = max(hood,-head.y-.148);
      } else if (suit.w>.68) {
        float fin = abs(abs(head.x)-.102-.32*head.y)+.14*head.y-.033;
        helm = min(helm,max(fin,-head.y-.036));
      }
      d = min(d,min(min(helm,collar),min(plate,min(arm,min(chest,cape)))));
      float visor = step(abs(head.x),.091)*exp(-abs(head.y-.26*abs(head.x))*93.);
      relief = .061*visor+.007*folds+.038*exp(-abs(plate)*43.)+.024*exp(-abs(collar)*52.);
      relief += .038*step(plate,.0)*exp(-abs(lip)*89.);
      if (suit.y>.52) {
        vec2 s = vec2(u+.305,y-1.048);
        float shield = max(abs(s.y+.073)-.441,abs(s.x)-.221+.47*max(.0,-s.y-.021));
        d = min(d,shield);
        if (shield<.0) relief = .038*exp(shield*34.)+.009*exp(-abs(s.x)*11.);
      }
    }
    float pixel = clamp(fwidth(d),.005,.052);
    float silhouette = 1.-smoothstep(-.46*pixel,.46*pixel,d);
    float rim = exp(-abs(d)/pixel*2.2);
    float facing = clamp((dFdy(d)-.47*dFdx(d))/pixel,.0,1.);
    float haze = exp(-1.08*abs(v.y-1.55)-.41*abs(v.x));
    float edge = 1.-smoothstep(.56,.88,abs(v.x));
    vec3 mist = ice*(.063+.087*suit.z)*haze;
    vec3 armor = ice*(.002+relief*.57+.001*row.x);
    vec3 light = mix(pearl,gold,.36*step(steel,.016));
    vec3 c = mix(mist,armor,silhouette)+light*rim*(.019+.17*facing)*(.31+.69*suit.z);
    float alpha = mix(.55*haze,.97,silhouette)*row.z*edge*smoothstep(.21,1.35,v.y);
    gl_FragColor = vec4(c,alpha);
    ${ie}
  }`
function c3() {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    e = [],
    n = []
  for (let [a, i] of [
    [-1, -1],
    [-1, 0],
    [1, 0],
    [1, -1],
  ])
    for (let index = 0; index <= 12; index++) {
      let o = e.length / 3
      ;(e.push(index / 6 - 1, i, a), index && o >= 13 && n.push(o - 14, o - 13, o, o - 14, o, o - 1))
    }
  return (instancedBufferGeometry.setAttribute('position', new ce(e, 3)), instancedBufferGeometry.setIndex(n), instancedBufferGeometry)
}
var l3 = `
  attribute vec4 seed;
  uniform float vista, motion;
  varying vec2 p;
  varying vec4 slab;
  void main() {
    float r = seed.w, tier = seed.z;
    float stagger = tier*.123+.07*abs(sin(seed.x*4.));
    float rise = smoothstep(stagger,stagger+.42,vista);
    float width = tier==.0 ? .87 : tier==1. ? 3.8 : tier==2. ? 1.76 : 4.52;
    float a = seed.x+position.x*seed.y;
    float depth = r+position.z*width;
    float y = -.17-tier*.4-(1.-rise)*motion*(4.+2.*sin(seed.x*4.));
    y += position.y*(2.+tier);
    vec3 world = vec3(depth*sin(a),y,-depth*cos(a));
    p = vec2(seed.y*position.x*r,position.z*width);
    slab = vec4(seed.y*r,width,position.y,rise);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(world,1.);
  }`,
  u3 =
    Ei +
    `
  varying vec4 slab;
  uniform float show;
  void main() {
    vec2 q = slab.xy-abs(p);
    float d = min(q.x,q.y), lip = slab.z;
    float beam = exp(-abs(p.x)*5.);
    float etch = min(abs(q.y-.074),abs(q.x-.086));
    float pool = exp(-abs(p.y)*.76);
    float jewel = abs(p.x)*.56+abs(p.y)*.34;
    float roll = abs(sin(p.x*.27+p.y*.13+clockTime*.041));
    float shine = .068+.43*pow(roll,4.);
    float turn = exp(-8.*abs(slab.w-.72));
    vec3 c = ice*(.009+.086*pool+.048*roll+.19*exp(-12.*d)+.28*turn);
    c += gold*(.27*beam+line(etch,.008)*shine+.19*line(jewel-.37,.011));
    c += pearl*(.51*line(d,.007)+.24*line(p.x,.009)+.72*line(jewel-.12,.013));
    c += gold*(.49*line(q.y-.2,.014)+.09*exp(-14.*abs(q.y-.2)));
    c *= exp(14.*lip);
    c += ice*(.12*beam*exp(2.*lip)+.24*line(lip+.088,.0019));
    gl_FragColor = vec4(c,slab.w*show);
    ${ie}
  }`,
  f3 = `
  attribute vec4 seed;
  uniform float motion, vista;
  varying vec2 p;
  varying vec2 pier;
  void main() {
    float a = seed.x, reach = seed.y, height = seed.z;
    float offset = .11+.27*seed.w+.19*abs(sin(4.*a));
    float reveal = smoothstep(offset,offset+.41,vista);
    float r = reach-abs(position.x)*1.1;
    p = position.xy;
    vec3 wall = vec3(sin(a),0.,-cos(a));
    vec3 v = wall*r+vec3(cos(a),0.,sin(a))*p.x*2.86;
    v.y = p.y*height-2.31-(1.-reveal)*motion*6.;
    pier = vec2(reveal,seed.w);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,
  d3 =
    Ei +
    `
  varying vec2 pier;
  uniform float show;
  void main() {
    float x = abs(p.x), y = abs(p.y);
    float peak = .84-x*x*.56-x*.23;
    float arch = min((peak-y)*.74,.84-x);
    float tower = min(.073-abs(x-.83),.99-y-2.*abs(x-.83));
    float lancet = min(.025-abs(x-.71),.73-y-2.2*abs(x-.71));
    float spire = max(tower,lancet);
    float d = max(min(arch+.027,.042-arch),spire);
    float glint = length(vec2((x-.83)*.3,(y-.861)*.82));
    float beacon = exp(-glint*49.);
    float glass = exp(-abs(p.x)*5.)*exp(-abs(y-.4)*3.);
    float backdrop = smoothstep(-.08,.012,arch);
    float depth = 1.-.46*pier.y;
    vec3 c = ice*(.017+.29*glass+.18*exp(-abs(arch)*13.)+.08*backdrop);
    c *= 1.-.93*step(0.,d);
    c += gold*(.55*line(arch-.067,.002)+1.7*beacon+.31*line(spire,.003));
    c += pearl*(.28*line(arch+.018,.002)+.73*line(arch-.026,.002)+.16*line(p.x,.001));
    float edge = smoothstep(-.14,.01,max(arch,spire));
    float fade = 1.-smoothstep(.44,1.,-p.y);
    gl_FragColor = vec4(depth*c,edge*fade*pier.x*show);
    ${ie}
  }`
function Xh(t = 1) {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new Aa(2, 2, 1, t)
  return (
    t > 1 && geometry.scale(1, 0.5, 1).translate(0, 0.5, 0),
    instancedBufferGeometry.setAttribute('position', geometry.attributes.position),
    instancedBufferGeometry.setIndex(geometry.index),
    (instancedBufferGeometry.instanceCount = 1),
    instancedBufferGeometry
  )
}
function Xl(/** @type {THREE.InstancedBufferGeometry} */ geometry, /** @type {string} */ e, /** @type {number[]} */ n) {
  let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(n), 4)
  return (geometry.setAttribute(e, instancedBufferAttribute), (geometry.instanceCount = n.length / 4), instancedBufferAttribute)
}
function Kl(/** @type {number[]} */ t, /** @type {(i:number,angle:number,step:number,index:number)=>number[]|void} */ e) {
  let n = []
  for (let [a, i] of t.entries())
    for (let index = 0; index < i; index++) {
      let o = e(a, ((index + 0.5) * Math.PI * 2) / i, Math.PI / i, index)
      o && n.push(...o)
    }
  return n
}
function Kh(/** @type {THREE.Scene} */ t) {
  let group = new Group()
  ;((group.visible = !1), (group.name = 'Morrow challenges'), t.add(group))
  let uniforms = /** @type {Mo.ArrivalUniforms} */ ({
    hand: {
      value: new Vector3(),
    },
    source: {
      value: Array.from(
        {
          length: 8,
        },
        () => new Vector3(),
      ),
    },
  })
  for (let x of ['clockTime', 'base', 'motion', 'show', 'split', 'attendance', 'vista'])
    uniforms[/** @type {Exclude<keyof Mo.ArrivalUniforms,"source"|"hand">} */ (x)] = {
      value: 0,
    }
  /** @param {number[]} [M] */
  function a(/** @type {string} */ x, /** @type {number} */ renderOrder, /** @type {string} */ vertexShader3, /** @type {string} */ fragmentShader3, M, k = Xh()) {
    M && Xl(k, 'seed', M)
    let shaderMaterial = new ShaderMaterial({
        uniforms,
        vertexShader: vertexShader3,
        fragmentShader: fragmentShader3,
        transparent: !0,
        depthWrite: !1,
        side: ze,
        forceSinglePass: !0,
      }),
      mesh = new Mesh(k, shaderMaterial)
    return ((mesh.frustumCulled = !1), (mesh.renderOrder = renderOrder), (mesh.name = x), group.add(mesh), mesh)
  }
  let i = seededRandom(117),
    r = a('Witness mirrors', -1, Qx, jx),
    o = Xl(r.geometry, 'anchor', Array(32).fill(0)),
    s = Xl(r.geometry, 'light', Array(32).fill(0)),
    c = a(
      'Dismissal',
      2,
      e3,
      t3,
      Array.from(
        {
          length: 144,
        },
        (x, g) => [g % 8, i(), i(), i()],
      ).flat(),
      Xh(24),
    )
  c.material.blending = Rt
  let l = a('Black eclipse', -8, a3, n3),
    u = a(
      'Broken skies',
      -3,
      i3,
      r3,
      Array.from(
        {
          length: 320,
        },
        () => [(i() - 0.5) * 2.84, i(), i(), i()],
      ).flat(),
    ),
    f = a(
      'Distant ranks',
      -4,
      o3,
      s3,
      Kl([78, 88, 99], (x, g) => [g, x, i(), i()]),
    ),
    d = a(
      'Outer glass',
      -5,
      l3,
      u3,
      Kl([32, 16, 48, 24], (x, g, /** @type {number} */ y) => [g, y * 0.976, x, [Ue + 1.04, 19.65, 26, 33.4][x]]),
      c3(),
    ),
    p = a(
      'Outer galleries',
      -6,
      f3,
      d3,
      Kl([24, 34, 51], (/** @type {number} */ x, /** @type {number} */ angle, y, /** @type {number} */ w) => {
        if (Math.cos(angle) > 0.86 || Math.cos(angle) < -0.62) return
        let M = 8 + x * 4.38 + (w % 3 === 0 ? 6.9 : 0)
        return [angle, [25.5, 38, 52][x], M * (1 - 0.78 * easeTraversalRange(-Math.cos(angle), -0.09, 0.72)), x * 0.5]
      }),
    )
  function h(/** @type {PresentationTypes.Frame & {ring?:THREE.Vector3}} */ x) {
    let { opening: opening2, ring, x: w, z: M, time, reduced } = x
    ;((c.visible = !opening2 && !reduced && time > 12.88 && time < 16.54), (r.visible = !1))
    for (let index = 0; index < 8; index++) {
      let b = Zl(x, index)
      ;(b.light > 0 && (r.visible = !0),
        o.setXYZW(index, b.paneX, b.y, b.paneZ, b.yaw + b.hinge),
        s.setXYZW(index, b.light, b.turn, b.dismiss, 0),
        uniforms.source.value[index].set(b.paneX, b.y + 1.69, b.paneZ))
    }
    ;((o.needsUpdate = s.needsUpdate = !0),
      c.visible && (ring ? uniforms.hand.value.copy(ring) : uniforms.hand.value.set(w, 0.93, M)))
  }
  function m(/** @type {PresentationTypes.Frame} */ x) {
    let { opening: opening2, time, x: w, z: M, yaw, reduced } = x,
      P = opening2 ? /** @type {CrossingTypes.Opening} */ (x).fade : easeTraversalRange(time, 2.29, 5.61),
      b = opening2 ? 1 : 1 - easeTraversalRange(time, 25.45, 27.64),
      T = opening2 ? 0 : easeTraversalRange(time, 20.36, 24.91),
      C = reduced ? 0 : T,
      S = opening2 ? 0 : easeTraversalRange(time, 13.68, 15.42) * (1 - easeTraversalRange(time, 16.58, 17.62)),
      _ = opening2 ? 0 : easeTraversalRange(time, 5.76, 9.28) * (1 - easeTraversalRange(time, 15.61, 18.16))
    if (
      ((uniforms.show.value = P * b),
      (uniforms.split.value = S),
      (uniforms.vista.value = T),
      (uniforms.attendance.value = _),
      (l.visible = P * b > 0),
      (u.visible = S > 0),
      (f.visible = _ > 0),
      (d.visible = p.visible = T * b > 0),
      l.scale.setScalar(opening2 ? 7.5 : 7.75 + C * 4.6),
      opening2)
    )
      (l.position.set(0, 8.5, -21), (l.rotation.y = 0))
    else {
      let L = 27 + C * 32
      ;(l.position.set(w - L * Math.sin(yaw), 9.7 + C * 1.64, M - L * Math.cos(yaw)),
        (l.rotation.y = yaw),
        f.position.set(w, 0, M),
        u.position.set(w, 0, M),
        (u.rotation.y = yaw),
        (d.rotation.y = p.rotation.y = yaw))
    }
  }
  function v() {
    group.visible = !1
    for (let childrenItem of group.children) childrenItem.visible = !1
  }
  return {
    update(/** @type {PresentationTypes.Frame | Mo.TimedEnding | null | undefined} */ x) {
      ;(v(),
        !(!x || x.done || !['hard', 'nightmare'].includes(/** @type {string} */ (x.tier))) &&
          ((group.visible = !0),
          (uniforms.base.value = x.time),
          (uniforms.motion.value = x.reduced ? 0 : 1),
          (uniforms.clockTime.value = x.reduced ? 0 : x.time),
          x.tier === 'hard' ? h(x) : m(/** @type {PresentationTypes.Frame} */ (x))))
    },
    reset: v,
    dispose() {
      group.removeFromParent()
      for (let childrenItem of /** @type {Mo.Surface[]} */ (group.children)) (childrenItem.geometry.dispose(), childrenItem.material.dispose())
    },
  }
}
/** @type {Record<string,[string,number]>} */
var p3 = {
  vanish: ['huntVanish', 0.22],
  split: ['huntSplit', 0.29],
  portal: ['huntPortal', 0.27],
  warn: ['huntWarn', 0.37],
  cut: ['huntCut', 0.36],
  clash: ['huntClash', 0.46],
  evade: ['huntEvade', 0.32],
  hit: ['huntHit', 0.43],
}
function Zh(/** @type {PresentationTypes.Mixer & {hall:NonNullable<PresentationTypes.Mixer["hall"]>}} */ t) {
  /** @type {ReturnType<typeof Ts>|undefined} */
  let e,
    /** @type {GainNode|undefined} */ n,
    /** @type {PannerNode|undefined} */
    a,
    /** @type {StereoPannerNode|undefined} */
    i,
    r = 0,
    /** @type {number|undefined} */ o
  function s() {
    let { ctx } = /** @type {typeof t & {ctx:AudioContext}} */ (t)
    n = ctx.createGain()
    let panner = ctx.createPanner?.()
    panner?.positionZ
      ? ((a = panner),
        (a.panningModel = 'HRTF'),
        (a.refDistance = 2),
        (a.rolloffFactor = 0.52),
        (a.positionY.value = -1))
      : (i = ctx.createStereoPanner?.())
    let p = a ?? i
    ;(n.connect(p ?? /** @type {GainNode} */ (t.effects)),
      p?.connect(/** @type {GainNode} */ (t.effects)),
      (e = Ts(ctx, n, t.voices, (h) => t.sampleFile(h))),
      e.prepare('light'))
  }
  function c(/** @type {AudioParam} */ f, /** @type {number} */ d, /** @type {number} */ p) {
    f.setTargetAtTime ? f.setTargetAtTime(d, p, 0.008) : (f.value = d)
  }
  function l() {
    ;(e?.reset(), (o = void 0), (r = 0))
  }
  function u() {
    ;(l(), n?.disconnect(), a?.disconnect(), i?.disconnect(), (n = a = i = e = void 0))
  }
  return {
    reset: l,
    dispose: u,
    update(/** @type {CrossingTypes.Traverse} */ f, /** @type {Mo.Cue|null} */ d) {
      if (!t?.audible || !t.levels.effects) {
        o != null && l()
        return
      }
      if (d) {
        let x = d.x - f.player.x,
          g = Math.max(-0.8, Math.min(0.8, Math.abs(x) > 0.5 ? x * 0.24 : 0.32 * (d.side || 0))),
          [y, w] = p3[d.kind]
        t.hall.play(y, w, 1, g)
      }
      if (
        f.stage !== 'run' ||
        f.d < -43 ||
        f.d >= -18 ||
        (e || s(), f.d < -35) ||
        ((o ??= f.clock + 0.14), f.clock < o)
      )
        return
      let p = (f.d + 35) / 17
      o = f.clock + 0.53 - 0.26 * p
      let h = r++ % 2 ? -0.22 : 0.22,
        m = 1.6 - 3.1 * p + h,
        currentTime = /** @type {AudioContext} */ (t.ctx).currentTime
      ;(a ? (c(a.positionX, m, currentTime), c(a.positionZ, 6 - 5 * p, currentTime)) : i && c(i.pan, m * 0.42, currentTime),
        c(/** @type {GainNode} */ (n).gain, (a ? 0.86 : 0.48) + 0.66 * p, currentTime),
        t.voices.size < 22 && /** @type {ReturnType<typeof Ts>} */ (e).play('light', !0))
    },
  }
}
var Jh = 4,
  /** @type {Record<string,number>} */
  Jl = {
    vanish: 0.76,
    split: 1.08,
    portal: 0.96,
    warn: 0.69,
    cut: 0.46,
    clash: 0.72,
    evade: 0.4,
    hit: 0.48,
  },
  Qh = Object.keys(Jl),
  h3 = Qh.map((t, index) => `const float ${t} = ${index}.;`).join(`
`)
function m3() {
  let t = [],
    e = [],
    n = [],
    a = seededRandom(46027)
  function i(/** @type {number} */ s, /** @type {number} */ c) {
    for (let index = 0; index <= c; index++) {
      let u = t.length / 3
      for (let f of [-1, 1]) (t.push(index / c, f, 0), e.push(s, 0, 0, 0))
      index && n.push(u - 2, u - 1, u, u, u - 1, u + 1)
    }
  }
  ;(i(0, 1), i(1, 72), i(2, 72))
  let still = n.length
  for (let index = 0; index < 112; index++) {
    let c = t.length / 3,
      l = a(),
      u = a(),
      f = index * 2.399963,
      d = 0.036 + 0.136 * l ** 3,
      p = (0.13 + 0.4 * a()) * d
    t.push(-0.72 * d, 0, 0, d, 0, 0, -0.19 * d, p, 0, -0.23 * d, -p * 0.28, 0.43 * p)
    for (let index2 = 0; index2 < 4; index2++) e.push(3, f, u, l)
    n.push(c, c + 1, c + 2, c, c + 1, c + 3)
  }
  let instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(n), instancedBufferGeometry.setAttribute('position', new ce(t, 3)), instancedBufferGeometry.setAttribute('piece', new ce(e, 4)))
  for (let s of ['origin', 'flow']) instancedBufferGeometry.setAttribute(s, new InstancedBufferAttribute(new Float32Array(4 * Jh), 4).setUsage(et))
  return {
    geometry: instancedBufferGeometry,
    still,
  }
}
var jh = `
  ${h3}
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vBurst;
  varying float vFade;
  uniform float uReduced;
`,
  vertexShader4 = `
  ${jh}
  attribute vec4 piece, origin, flow;
  mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float k=origin.w, t=flow.x, side=flow.y;
    float age=mix(t,.3,uReduced);
    float f=1.-exp(-age*7.);
    float layer=piece.x;
    float u=position.x, v=position.y;
    float width=1.-abs(u*2.-1.);
    float h=k==split ? .035 : k==vanish && origin.y>3. ? -1.04 : 1.04;
    vec3 p=position;
    vLocal=vec2(u,v);
    vBurst=vec4(k,t,layer,piece.w);
    vFade=1.-smoothstep(.28,1.,t);
    if (layer==0.) {
      vLocal.x=u*2.-1.;
      float size=k==split ? 2.6 : k==clash ? 2.1 : k==portal ? 1.7 : 1.18;
      p=vec3(vLocal*size,0.);
      if (k==portal) p.xz=turn(side*.89)*p.xz;
      if (k==split) p.y+=.52;
    } else if (layer<3.) {
      float b=layer-1.;
      float theta=u*6.283185;
      vec2 ray=vec2(cos(theta),sin(theta));
      if (k==split) {
        // The first shock travels across the deck. Its leading edge
        // tears a bright seam straight down the bridge.
        if (b<.5) {
          p=vec3(ray.x,0.,ray.y)*(.25+6.*f+v*.55);
          vFade*=1.-smoothstep(.12,.62,t);
        } else {
          p=vec3(v*(.24+.48*width),.02,2.-u*(5.+29.*smoothstep(0.,.6,age)));
          p.x+=.047*sin(u*93.)+.024*sin(u*243.)-origin.x*smoothstep(.02,.31,u);
          vFade*=smoothstep(0.,.18,width);
        }
      } else if (k==portal || k==vanish) {
        float open=k==portal ? smoothstep(0.,.15,age)*(1.-smoothstep(.54,1.,age)) : 1.-age;
        // Two pointed lancets with a narrow rim and a dim inner bevel.
        float taper=1.-.67*abs(ray.y);
        p=vec3(ray.x*taper*.83*open,ray.y*1.44,.02*b)*(.84+.16*b+v*.16);
        if (k==portal) p.xz=turn(side*.89)*p.xz;
        else p.xy=turn(age*(b-.5)*4.)*p.xy;
        vFade*=.55+.43*b;
      } else if (k==clash) {
        float r=.08+f*(1.3+.7*b);
        p=vec3(ray*(r+.24*v),0.);
        p.yz=turn(b*.82-.49)*p.yz;
        p.xy=turn(.36+age*b)*p.xy;
        vFade*=1.-smoothstep(.2,.76,t);
      } else if (k==warn) {
        float a=u*2.49+age*3.2+b*3.141593;
        p=vec3(cos(a),sin(a),0.)*(1.22-.78*age+.16*v);
        p.yz=turn(1.02)*p.yz;
        p.xy=turn(-.5*side)*p.xy;
        vFade*=smoothstep(.0,.6,width);
      } else {
        // The two shaving-thin edges sweep from the attacking pane,
        // then separate and carry a red wake past the point of impact.
        float lengthX=k==cut ? 5.55 : k==evade ? 4.57 : 2.25;
        float sweep=u*(.38+.62*f);
        float w=.065+.38*width*(1.-.64*b);
        p.x=-side*(sweep-(k==cut ? .1 : k==evade ? .21 : .5))*lengthX;
        p.y=(.57-sweep)*(k==evade ? .36 : 1.35)+v*w+.14*b;
        p.z=.65*sin(3.14159*u)+b*.42;
        vFade*=smoothstep(0.,.22,width)*(1.-.48*b);
      }
    } else {
      float a=piece.y, speed=piece.z, seed=piece.w;
      float seconds=flow.w*t;
      vec2 ray=vec2(sin(a),cos(a));
      p*=1.-smoothstep(.36,.98,t);
      if (k==vanish || k==portal) {
        float reach=k==portal ? .73*f : .15+1.31*f;
        p*=1.54;
        p.yz=turn(a+t*6.)*p.yz;
        p.xy=turn(seed*17.-9.*t)*p.xy;
        p.xz+=ray*(.17+reach*speed);
        p.y+=1.74*(seed-.5)+seconds*(2.62*speed-4.9*seconds);
        if (k==portal) p.x-=side*speed*f;
      } else {
        // Short, hot pieces stretch along the impact vector, then cool
        // and drop as individual mirror chips.
        float radius=k==split ? 5.3 : k==clash ? 3.3 : 1.94;
        p.x*=1.+speed*(3.-2.*t);
        p.yz=turn(seed*12.+seconds*16.)*p.yz;
        p.x+=k==warn ? (1.-t)*1.6 : (.09+.68*speed)*radius*(1.-exp(-3.4*t));
        p.xy=turn(a)*p.xy;
        p.yz=turn((seed-.5)*2.68)*p.yz;
        p.y+=k==warn ? 0. : seconds*((k==split ? 4.37 : 1.42)-4.9*seconds);
        if (k==cut) p.x-=side*(.78+2.83*seed)*f;
        if (k==warn || k==evade) vFade*=.46*step(.62,speed);
      }
    }
    p.yz=turn(-1.04*flow.z)*p.yz;
    vPoint=origin.xyz+vec3(0.,h,0.)+p;
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  fragmentShader4 = `
  ${jh}
  void main(){
    float k=vBurst.x,t=vBurst.y,layer=vBurst.z,seed=vBurst.w;
    vec3 gold=vec3(1.78,.63,.092), white=vec3(1.75,1.36,1.08);
    vec3 ruby=vec3(1.5,.025,.006), ice=vec3(.21,.7,1.34);
    vec3 hue=k==clash ? gold : k==vanish || k==evade ? ice : ruby;
    float alpha=vFade;
    vec3 c;
    if (layer==0.) {
      vec2 q=abs(vLocal);
      float r=length(q);
      float shaft=exp(-q.x*73.-q.y*3.6);
      float ray=exp(-q.y*112.-q.x*2.8);
      float hot=exp(-r*12.);
      float flare=ray+shaft+hot;
      float veil=exp(-r*4.9);
      float fade=exp(-t*(k==portal || k==warn ? 2.4 : 6.5));
      c=hue*(.47+veil*1.19)+white*flare*3.2;
      alpha*=min(1.,(veil+flare*2.)*fade)*(1.-smoothstep(.7,1.,r));
    } else if (layer<3.) {
      float v=abs(vLocal.y);
      float aa=clamp(fwidth(v)*.62,.015,.57);
      float edge=1.-smoothstep(.02,.058+aa,v);
      float halo=exp(-4.*v);
      float thread=1.-smoothstep(.009,.021+aa,abs(vLocal.y+.27));
      float glare=exp(-abs(vLocal.x-t*1.8)*18.)*(1.-uReduced);
      c=hue*(.28+1.6*halo+.6*glare)+white*(2.*edge+.48*thread);
      alpha*=min(1.,.67*halo+edge+.29*thread);
    } else {
      vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray=reflect(normalize(vPoint-cameraPosition),n);
      float glint=pow(max(0.,dot(ray,vec3(-.35,.73,.58))),17.);
      float shine=pow(abs(ray.y),7.);
      float heat=(.26+.74*seed)*exp(-3.1*t);
      c=ice*(.042+.32*shine)+mix(hue,gold,seed)*(.26+heat)+white*(glint*4.+heat);
      if (k!=vanish) alpha*=smoothstep(-.1,.02,vPoint.y);
    }
    if (alpha<.004) discard;
    gl_FragColor=vec4(c,alpha);
    ${ie}
  }`
function e1(/** @type {THREE.Scene} */ t, /** @type {PresentationTypes.Mixer} */ e) {
  let { geometry, still } = m3(),
    { origin, flow } = geometry.attributes,
    uReduced = {
      value: 0,
    },
    mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        vertexShader: vertexShader4,
        fragmentShader: fragmentShader4,
        uniforms: {
          uReduced,
        },
        transparent: !0,
        depthWrite: !1,
        side: ze,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = 'Morrow | Pursuit glass'),
    (geometry.instanceCount = 0),
    (mesh.visible = mesh.frustumCulled = !1),
    (mesh.renderOrder = 4),
    t.add(mesh))
  let c = Zh(/** @type {Parameters<typeof Zh>[0]} */ (e)),
    /** @type {Mo.CueState[]} */
    l = [],
    /** @type {CrossingTypes.Traverse|undefined} */
    u,
    /** @type {number} */ f,
    /** @type {Mo.Cue|null|undefined} */
    d,
    p = (/** @type {CrossingTypes.Traverse|null} */ h, /** @type {boolean} */ m) => {
      let v = h?.tier === 'hard'
      if (
        (u &&
          (!v || u !== h || h.clock < f) &&
          (c.reset(), (mesh.visible = !1), (geometry.instanceCount = l.length = 0), (u = d = void 0)),
        !v)
      )
        return
      ;((u = /** @type {CrossingTypes.Traverse} */ (h)), (f = /** @type {CrossingTypes.Traverse} */ (h).clock))
      let x = /** @type {Mo.Cue} */ (/** @type {CrossingTypes.Traverse} */ (h).fx),
        g = x && x !== d && Object.hasOwn(Jl, x.kind)
      if (g) {
        l.length === Jh && l.shift()
        let air = /** @type {CrossingTypes.Traverse} */ (h).stage === 'fall' || (/** @type {CrossingTypes.Traverse} */ (h).stage === 'miss' && /** @type {CrossingTypes.Traverse} */ (h).drop > 0),
          position = {
            ...x,
          }
        ;(x.kind === 'clash'
          ? air
            ? (position.x += x.side * 0.68)
            : (position.z -= 0.68)
          : x.kind === 'cut' && /** @type {CrossingTypes.Traverse} */ (h).stage === 'clash'
            ? ((position.x += x.side * 2.1), (position.z += 0.84))
            : x.kind === 'warn' && air && /** @type {CrossingTypes.Traverse} */ (h).rival && ((position.x = /** @type {CrossingTypes.Traverse} */ (h).rival.x), (position.y = /** @type {CrossingTypes.Traverse} */ (h).rival.y), (position.z = /** @type {CrossingTypes.Traverse} */ (h).rival.z)),
          l.push({
            fx: position,
            air,
            z: /** @type {CrossingTypes.Traverse} */ (h).player.z,
          }),
          (d = x))
      }
      c.update(/** @type {CrossingTypes.Traverse} */ (h), g ? x : null)
      let y = 0
      for (let w of l) {
        let { fx: position2, air: air2, z } = w,
          P = Jl[position2.kind],
          b = (f - position2.at) / P
        b >= 1 ||
          ((l[y] = w),
          origin.setXYZW(y, position2.x, position2.y, position2.z + (air2 ? /** @type {CrossingTypes.Traverse} */ (h).player.z - z : 0), Qh.indexOf(position2.kind)),
          flow.setXYZW(y, b, position2.side || 1, +air2, P),
          y++)
      }
      ;((geometry.instanceCount = l.length = y),
        (mesh.visible = !!y),
        y &&
          ((uReduced.value = m ? 1 : 0),
          geometry.setDrawRange(0, m ? still : /** @type {THREE.BufferAttribute} */ (geometry.index).count),
          (origin.needsUpdate = flow.needsUpdate = !0)))
    }
  return (
    (p.dispose = () => {
      ;(c.dispose(), mesh.removeFromParent(), geometry.dispose(), mesh.material.dispose())
    }),
    p
  )
}
function t1() {
  return {
    steps: [],
    recent: [],
    best: [],
    score: -1,
  }
}
function Ql(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Challenger} */ e) {
  let { x: n, y: a, z: i, yaw, clip, time, pitch, loop, trail, weapon, secondary } = e
  return {
    tick: battle2.state.frame,
    x: n,
    y: a,
    z: i,
    yaw,
    clip,
    time,
    pitch,
    loop,
    trail,
    weapon,
    secondary,
  }
}
function a1(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Duel} */ e, /** @type {DuelTypes.Challenger} */ fighter) {
  let book = t.book
  if (book) {
    if (fighter.held || fighter.ultimate || fighter.action?.id === 'hurt') {
      book.steps.length = book.recent.length = 0
      return
    }
    ;(book.steps.push(Ql(e, fighter)), book.steps.length > 54 && book.steps.shift())
  }
}
var La = (/** @type {DuelTypes.Recording} */ t, hit = t.hits[0]) => t.frames[hit.frame].tick
function n1(/** @type {DuelTypes.Mind} */ t, /** @type {DuelTypes.Recording} */ e) {
  let book = t.book
  if (!book) return
  let { recent } = book,
    i = recent.at(-1)
  if (e.pane < 0) {
    recent.length = 0
    return
  }
  if (i) {
    let o = La(e) - La(i, i.hits.at(-1))
    ;(o < 1 || o > 145) && (recent.length = 0)
  }
  ;(recent.push(e), recent.length > 3 && recent.shift())
  let score = recent.reduce(
    (/** @type {number} */ o, s, /** @type {number} */ c) =>
      o +
      80 +
      Math.min(120, s.damage) +
      (c && recent[c - 1].weapon !== s.weapon ? 65 : 0) +
      (s.outcome === 'hit' ? 28 : 0) +
      Math.min(12, s.hits.length * 3),
    0,
  )
  score >= book.score && ((book.best = recent.slice()), (book.score = score))
}
var target3 = {
    x: 0,
    z: 0,
  },
  Gi = 390,
  eu = 0.25,
  zo = 2.65
function tu(/** @type {DuelTypes.Mind} */ t) {
  t.book && ((t.phrase = t.book.best), (t.book = null))
}
/** @param {DuelTypes.Beat} [a] */
function Wi(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ e, /** @type {string} */ cue, a) {
  let position = a?.lane ?? e
  battle2.emit('morrow', e, position.x, 1, position.z, {
    cue,
    pane: a?.pane ?? -1,
    note: a?.index ?? 0,
    site: {
      x: position.x,
      z: position.z,
    },
  })
}
function w3(/** @type {DuelTypes.Mind} */ t, /** @type {string} */ e) {
  let phrase = /** @type {DuelTypes.Recording[]} */ (t.phrase),
    a = e === 'easy',
    i = e === 'nightmare',
    r = a ? 47 : i ? 31 : 36,
    o = La(phrase[0]),
    s = Math.max(113, o - phrase[0].frames[0].tick + 48),
    c = phrase.map((/** @type {DuelTypes.Recording} */ move, /** @type {number} */ index) => {
      let f = s + La(move) - o,
        until = s + La(move, move.hits.at(-1)) - o,
        p = La(move) - move.frames[0].tick
      return /** @type {DuelTypes.Beat} */ ({
        index,
        move,
        pane: move.pane,
        broken: t.panes[move.pane].broken,
        show: Math.max(15, f - Math.max(r + 39, p + 23)),
        lock: f - r,
        at: f,
        until,
        angle: a ? -0.64 : [-1.02, 1.02, -0.34][index],
        next: 0,
        pulse: -100,
        trap: !1,
      })
    })
  if (c.every((l) => l.broken))
    for (let l of c) ((l.show = 6 + 8 * l.index), (l.at = l.lock = l.until = l.show + 1))
  else if (i) {
    let l = /** @type {DuelTypes.Beat} */ (c.at(-1)),
      until = l.until + 42
    c.push(/** @type {DuelTypes.Beat} */ ({
      index: c.length,
      pane: -1,
      trap: !0,
      broken: !1,
      show: l.lock,
      lock: until - 32,
      at: until,
      until,
      pulse: -100,
      side: t.habit,
    }))
  }
  return c
}
function r1(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ target, /** @type {DuelTypes.Challenger} */ origin) {
  let mind = target.mind,
    beats = w3(mind, battle2.rules.tier)
  ;((mind.perfect = {
    frame: 0,
    beats,
    end: /** @type {DuelTypes.Beat} */ (beats.at(-1)).until + 39,
    yaw: yawTo(origin, target),
    locked: origin.locked,
    hits: 0,
    easy: battle2.rules.tier === 'easy',
  }),
    (mind.phrase = mind.recording = mind.flying = mind.chain = null),
    (mind.roll = null),
    (mind.read = mind.serial),
    (target.stun = target.y = target.trail = 0),
    (target.solid = target.present = !1),
    (origin.target = null),
    (origin.locked = !1),
    turnTowards(target, origin),
    Wi(battle2, target, 'perfectStart'))
}
function jl(/** @type {DuelTypes.Beat} */ t, /** @type {IdleTypes.PlanarPoint} */ target) {
  let lane = t.lane
  ;((lane.yaw = yawTo(lane, target)), (lane.travel = distanceXZ(lane, target)))
  let a = lane.travel + (t.move?.hits[0].reach > 6 ? 6.2 : 3.45)
  ;((lane.endX = lane.x + a * sinAngle(lane.yaw)), (lane.endZ = lane.z + a * cosAngle(lane.yaw)))
}
function y3(/** @type {NonNullable<DuelTypes.Mind['perfect']>} */ t, /** @type {DuelTypes.Beat} */ e, /** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ origin) {
  let angle = (lengthXZ(origin.x, origin.z) > outerRadius - 5 ? yawTo(origin, target3) : t.yaw) + (e.angle ?? 0),
    position2 = /** @type {DuelTypes.Beat["lane"]|undefined} */ (t.easy && t.beats[0].lane),
    unit = (e.lane = /** @type {DuelTypes.Beat["lane"]} */ ({
      x: position2?.x ?? origin.x + 5.2 * sinAngle(angle),
      z: position2?.z ?? origin.z + 5.2 * cosAngle(angle),
      width: e.trap ? 1.39 : e.move.hits[0].reach > 6 ? 0.91 : t.easy ? 1.05 : 1.19,
    }))
  if (e.trap) {
    ;((unit.x = position.x), (unit.z = position.z))
    let unit2 = {
      x: origin.x - 3.48 * e.side * cosAngle(t.yaw),
      z: origin.z + 3.48 * e.side * sinAngle(t.yaw),
    }
    ;(clampToRing(unit2, outerRadius), jl(e, e.side ? unit2 : origin))
  } else (clampToRing(unit, outerRadius), jl(e, origin))
}
function k3(/** @type {NonNullable<DuelTypes.Mind['perfect']>} */ t, /** @type {DuelTypes.Beat} */ e, /** @type {DuelTypes.Morrow} */ n, /** @type {DuelTypes.Challenger} */ a) {
  let i = t.beats
    .filter((beat) => beat !== e && !beat.broken && beat.lock <= t.frame && beat.until >= t.frame)
    .map((r) => r.lane)
  ;(i.push(e.lane),
    !pr(a, n, i, [], 2.15) && ((e.lane.width *= 0.72), pr(a, n, i, [], 2.15) || (e.broken = !0)))
}
/** @param {DuelTypes.Contact} [r] */
function i1(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Morrow} */ source, /** @type {DuelTypes.Challenger} */ fighter, /** @type {NonNullable<DuelTypes.Mind['perfect']>} */ a, /** @type {DuelTypes.Beat} */ i, r) {
  ;((i.pulse = a.frame), Wi(battle2, source, 'perfectCut', i))
  let { lane, move } = i
  if (
    (r?.bolt &&
      battle2.emit('bolt', source, lane.x + sinAngle(lane.yaw) * lane.travel, 1.25, lane.z + cosAngle(lane.yaw) * lane.travel, {
        ...r.bolt,
        weapon: move.weapon,
      }),
    i.resolved || !_s(lane, fighter))
  )
    return
  let power = i.trap
      ? 120
      : {
          easy: 52,
          hard: 72,
          nightmare: 90,
        }[battle2.rules.tier] + (r?.heavy ? 8 : 0),
    incomingHit = resolveIncomingHit(battle2, fighter, {
      source,
      power,
      parry: !0,
    })
  if (incomingHit !== 'immune') {
    if (((i.resolved = incomingHit), i.trap && incomingHit === 'parried')) {
      let mind = source.mind
      ;((source.present = source.solid = !0),
        (fighter.target = source.id),
        (fighter.locked = a.locked),
        (mind.resumed = fighter.clock),
        (mind.openUntil = Math.max(mind.openUntil, source.clock + zo)),
        (mind.deadline = Math.max(mind.deadline, source.clock + zo + 0.9)),
        (mind.fragmentAt = source.clock + zo + 1.2),
        (source.floor = mind.splits < 2 ? 0.18 * source.maxHealth : 1),
        Wi(battle2, source, 'perfectEnd'))
      return
    }
    ;(incomingHit === 'hurt' && (a.hits++, fighter.action?.id === 'hurt' && turnTowards(fighter, lane)),
      incomingHit === 'evaded' && Wi(battle2, source, 'evade', i))
  }
}
function M3(/** @type {DuelTypes.Morrow} */ actor, /** @type {IdleTypes.PlanarPoint} */ e, /** @type {NonNullable<DuelTypes.Mind['perfect']>} */ n, /** @type {number} */ delta) {
  let i = /** @type {DuelTypes.Beat} */ (n.beats.at(-1))
  if (!i.trap || n.frame < i.show) {
    ;(turnTowards(actor, e, 0.16), advanceLoopingClip(actor, Ve.idle, delta))
    return
  }
  let lane = i.lane,
    o = n.frame - i.at
  if (i.broken || o > 23) {
    ;((actor.present = !1), turnTowards(actor, e, 0.19), advanceLoopingClip(actor, Ve.idle, delta))
    return
  }
  if (((actor.yaw = lane.yaw), o < -15)) {
    advanceLoopingClip(actor, Ve.idle, delta)
    return
  }
  actor.present = !0
  let s = smoothStep01((o + 15) / 19) * Math.max(0, lane.travel - 0.65)
  ;((actor.x = lane.x + s * sinAngle(lane.yaw)),
    (actor.z = lane.z + s * cosAngle(lane.yaw)),
    clampToRing(actor, outerRadius),
    setAnimationClip(actor, 'combo_attack_01_02', 0.274 + o * delta),
    (actor.trail = o >= -8 && o <= 10 ? 1 : 0))
}
function o1(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ enemy, /** @type {DuelTypes.Challenger} */ n) {
  let perfect = /** @type {NonNullable<DuelTypes.Mind["perfect"]>} */ (enemy.mind.perfect),
    i = ++perfect.frame
  for (let beat of perfect.beats)
    i < beat.show ||
      i > beat.until ||
      (i === beat.show &&
        (y3(perfect, beat, enemy, n), Wi(t, enemy, beat.broken ? 'perfectGap' : beat.trap ? 'perfectTrap' : 'perfectDraw', beat)),
      !beat.broken &&
        (i <= beat.lock && !beat.side && jl(beat, n),
        i === beat.lock && (k3(perfect, beat, enemy, n), Wi(t, enemy, beat.broken ? 'perfectGap' : 'perfectLock', beat))))
  M3(enemy, n, perfect, t.tick)
  for (let beat2 of perfect.beats)
    if (!(beat2.broken || i < beat2.at || i > beat2.until)) {
      if (beat2.trap) i1(t, enemy, n, perfect, beat2)
      else {
        let move = beat2.move
        for (; beat2.next < move.hits.length && i - beat2.at === La(move, move.hits[beat2.next]) - La(move);) {
          let hit = move.hits[beat2.next++]
          if ((i1(t, enemy, n, perfect, beat2, hit), t.result || !enemy.mind.perfect)) return !1
        }
      }
      if (t.result || !enemy.mind.perfect) return !1
    }
  return i < perfect.end
    ? !1
    : ((enemy.present = enemy.solid = !0), (n.target = enemy.id), (n.locked = perfect.locked), Wi(t, enemy, 'perfectEnd'), !0)
}
var s1 = '04_Run/02_Run_Combat/',
  b3 = 'idle_combat'
/**
 * @param {string} t
 * @param {string} e
 * @param {number} n
 * @param {string} [fallback]
 * @returns {import('./contracts.ts').ClipSource}
 */
function Yn(t, e, n, fallback = b3) {
  let i = 'morrow_' + t
  return {
    id: i,
    clip: Ca(i),
    source: 'Nodachi/Animations/Sequence/' + e + '_Seq.fbx',
    end: n,
    fallback,
  }
}
var za = {
  sprint_stop: Yn('sprint_stop', s1 + '11_Run_Combat_Fast/01_RM/AS_Run_Combat_Fast_Stop', 1.05),
  brake: Yn('brake', s1 + '01_Run_Combat_F_0/01_RM/AS_Run_Combat_Stop_F_0', 1.5167),
  turn_l: Yn('turn_l', '09_Turn/02_Turn_Combat/AS_Turn_Combat_90_L', 0.7667),
  turn_r: Yn('turn_r', '09_Turn/02_Turn_Combat/AS_Turn_Combat_90_R', 0.7667),
  settle: Yn('settle', '03_Walk/02_Walk_Combat/06_Walk_Combat_B_180/01_RM/AS_Walk_Combat_Stop_B_180', 1.0833),
  brace_walk: Yn(
    'brace_walk',
    '03_Walk/03_Walk_Block/05_Walk_Block_B_180/01_RM/AS_Walk_Block_Loop_B_180',
    1.0667,
    'walk_combat_loop_b_180',
  ),
  break_guard: Yn('break_guard', '08_Hit/14_Block/AS_Block_Hit_Break', 1.0167, 'hit_combat_f'),
  dismiss: Yn('dismiss', '01_Idle/02_Idle_Combat/AS_Idle_Combat_to_Idle', 1.1),
  flourish: Yn('flourish', '02_Attack/10_Buff/AS_Buff', 1.6),
}
var Us = '08_Hit/14_Block/',
  z3 = '02_Attack/17_Parry_Counter_Attack/'
/**
 * @param {string} t
 * @param {string} e
 * @param {number} n
 * @param {string} [fallback]
 * @returns {import('./contracts.ts').ClipSource}
 */
function parryClip(t, e, n, fallback = 'parry_l') {
  let i = 'morrow_' + t
  return {
    id: i,
    clip: Ca(i),
    source: 'Nodachi/Animations/Sequence/' + e + '_Seq.fbx',
    end: n,
    fallback,
  }
}
var Ha = [
    parryClip('block_start', Us + 'AS_Block_Start', 0.5167),
    parryClip('block_hit', Us + 'AS_Block_Hit', 0.85),
    parryClip('block_end', Us + 'AS_Block_End', 0.6),
    parryClip('parry_r', Us + 'AS_Parry_R', 1.1),
    parryClip('parry_counter_l', z3 + 'AS_Parry_Counter_L', 1.85, 'parry_counter_r'),
  ],
  [$s, c1, S3, l1, P3] = Ha
function au(/** @type {DuelTypes.Morrow} */ t, /** @type {Pick<DuelTypes.Threat,'ranged'|'eta'>} */ e, /** @type {number} */ side, /** @type {boolean} */ a) {
  let parry = a && !e.ranged && e.eta >= 4 && e.eta <= 9
  return {
    parry,
    side,
    ranged: e.ranged,
    start: t.ticks,
    contacts: 0,
    heavyHits: 0,
    last: -1,
    active: parry ? 9 : e.ranged ? 32 : 18,
    spent: !1,
    turned: !1,
    hitStart: 0,
  }
}
function Hs(/** @type {DuelTypes.Duel} */ t, /** @type {DuelTypes.Morrow} */ actor, /** @type {ReturnType<typeof au>} */ n) {
  let a = actor.ticks - n.start,
    i = a * t.tick
  if (n.parry && n.turned)
    setAnimationClip(actor, n.side > 0 ? l1.clip : 'parry_l', (actor.ticks - n.last - (n.side > 0 ? 1 : 0)) * t.tick)
  else if (n.last >= 0) {
    let r = (actor.ticks - n.last) * t.tick
    !n.spent && r > 0.25
      ? setAnimationClip(actor, $s.clip, $s.end)
      : setAnimationClip(actor, c1.clip, Math.min(c1.end, (n.hitStart ?? 0) + r))
  } else
    a <= n.active
      ? setAnimationClip(actor, $s.clip, Math.min($s.end, i))
      : setAnimationClip(actor, S3.clip, (a - n.active) * t.tick)
  return n.turned ? actor.ticks >= n.last + 4 : a >= n.active + (n.contacts ? 7 : 13)
}
var nu = (/** @type {ReturnType<typeof au>} */ t) =>
  t.side > 0
    ? {
        clip: 'parry_counter_r',
        at: 0.2,
        windup: l1.clip,
        offset: 3,
      }
    : {
        clip: P3.clip,
        at: 0.15,
        windup: 'parry_l',
        offset: 4,
      }
function u1(/** @type {DuelTypes.Duel} */ battle2, /** @type {DuelTypes.Challenger} */ origin, /** @type {DuelTypes.Challenger} */ target, /** @type {DuelTypes.Marker} */ a, /** @type {ReturnType<typeof au>} */ i) {
  let r = origin.ticks + 1 - i.start
  if (
    r < (i.parry ? 4 : 3) ||
    r > i.active ||
    i.spent ||
    cosAngle(yawTo(origin, target) - origin.yaw) < (i.parry ? 0.54 : 0.34)
  )
    return !1
  let ranged = a.ranged
  if (!ranged && (target.y > 1.7 || a.area)) return !1
  if (!i.parry && !ranged && a.heavy && (i.heavyHits ?? 0) >= 1) return ((i.spent = !0), (i.active = r), !1)
  let turned = i.parry && !ranged && distanceXZ(origin, target) <= 3.55,
    l = i.last
  return (
    (i.turned = turned),
    (i.last = origin.ticks),
    i.contacts++,
    !ranged && a.heavy && (i.heavyHits = (i.heavyHits ?? 0) + 1),
    (i.hitStart = ranged && i.contacts > 1 && l >= 0 && origin.ticks - l < 16 ? 0.05 : 0.02),
    (i.spent = turned || (ranged ? i.contacts >= 3 : i.contacts >= 2)),
    i.spent && (i.active = r),
    battle2.emit('morrow', origin, origin.x + 0.51 * sinAngle(origin.yaw), 1.37, origin.z + 0.51 * cosAngle(origin.yaw), {
      cue: ranged ? 'deflect' : turned ? 'turnblade' : 'brace',
      yaw: origin.yaw,
      side: i.side,
    }),
    !0
  )
}

export { Kh, e1, t1, Ql, a1, La, n1, Gi, eu, zo, tu, r1, o1, za, Ha, au, Hs, nu, u1 }
