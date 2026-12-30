/** @import * as Mo from './stage-types.ts' */
// 镜片裂纹、破碎、升起与倒放效果。
/** @import * as THREE from 'three' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { vertexSource5, vertexSource6 } from '../../shaders/morrow-sources.ts'
import { emblems } from '../../ui/armory.js'
import { a as ie, b as Kt } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Ed as CanvasTexture,
  Ic as Vector3,
  Id as gs,
  Jd as fr,
  Ka as kd,
  Mc as Vector4,
  Oc as WebGLRenderTarget,
  Qc as Matrix4,
  Sd as Aa,
  Tc as Group,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  j as ze,
  l as _i,
  m as Rt,
  nc as et,
  nd as Mesh,
  qd as DataTexture,
  sd as InstancedBufferAttribute,
  se as PerspectiveCamera,
  td as InstancedMesh,
  ud as cl,
  ya as ds,
} from '../../vendor/three-webgl.js'
import { Ye } from './mirror-panes.js'
import { nn, gt } from './journey.js'
import { wr, fn, yo, Ue, dh, hh, groundOffset, Nn, front, root, xh, Pn, qs, ko, wh } from './reflection.js'

var gu = 0.65,
  Y4 = `
  varying vec2 at;
  void main(){
    vec4 point = modelMatrix*vec4(position,1.);
    at = point.xz;
    gl_Position = projectionMatrix*viewMatrix*point;
  }`,
  um = `
  varying vec2 at;
  uniform float age, strength, nightmare, impulse;
  ${Kt}
  float glow(float d,float width) {
    float x=abs(d)/width;
    return 1./(1.+x*x);
  }
  float wire(float d) {
    return 1.-smoothstep(.005,.015+.64*fwidth(d),abs(d));
  }
`,
  X4 = `
  ${um}
  uniform float handAngle;
  float stars(vec2 p) {
    vec2 cell = floor(p);
    vec2 site = .13+.74*vec2(field(cell+.5),field(cell+78.5));
    vec2 d = fract(p)-site;
    float shine = field(cell+24.5);
    return (glow(length(d),.024)+.16*glow(d.x,.007)*glow(d.y,.072))*smoothstep(.86,1.,shine);
  }
  void main(){
    vec2 p = at*.094;
    float r = length(p);
    float t = age*.13;
    float angle = 2.71*log(.26+r)+t;
    vec2 arm = mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p;
    float nebula = cloud(arm*6. + cloud(arm*10.+t)*1.5);
    float gas = cloud(arm*20.+vec2(.74,1.6)*nebula);
    float bands = cloud(vec2(r*66.+gas*2.,arm.x*2.+t));
    float d = r-.475+.026*(gas-.5);
    vec3 cold = mix(vec3(.083,.27,.76),vec3(.45,.045,.98),nightmare);
    vec3 fire = mix(vec3(1.,.68,.33),vec3(1.,.058,.23),nightmare);
    vec3 c = vec3(.001,.002,.007)+cold*(.028+.91*pow(nebula,4.))*gas;
    float fine = .34+1.72*pow(bands,3.);
    c += mix(cold,fire,pow(gas,3.))*fine*(.92*glow(d,.185)+.11*glow(d-.6,.16));
    c += mix(cold,fire,.59)*glow(d,.042)*fine;
    c += fire*(.16*glow(d-.72,.015)+.51*glow(d-.33,.021))*pow(gas,2.);
    c += vec3(.64,.8,1.)*(1.44*stars(p*10.)+.48*stars(p*25.));
    c *= smoothstep(-.026,.012,d);
    if (nightmare>.5) {
      // A narrow edge-on disk passes in front of the lens. Its far side
      // bends up around the shadow. Dampen light inside the event horizon.
      vec2 q = mat2(.966,.259,-.259,.966)*p;
      float lane = abs(q.y-.04*sin(1.68*q.x));
      float rim = abs(length(vec2(q.x,q.y*1.4))-.67);
      float falloff = 1.-smoothstep(.32,1.42,abs(q.x));
      float plume = cloud(vec2(q.x*6.-age,lane*80.)+gas);
      c += fire*(.023+.32*impulse)*glow(d,.14);
      c += mix(fire,vec3(1.),.55)*(1.41*glow(d,.009)+.22*glow(rim,.015)*step(q.y,0.));
      c += falloff*(.24+.92*plume)*(.8*fire*glow(lane,.043)+vec3(1.,.62,.35)*glow(lane,.006));
    } else {
      // Hard is a celestial clock turning beneath the surviving teeth.
      // Its inner hand resets on the same simulation clock as the floor.
      float a=atan(p.y,p.x);
      float tick=abs(sin((a-t)*48.));
      float longTick=abs(sin((a-t)*8.));
      float lines = glow(r-.74,.003)+glow(r-.79,.003)+.5*glow(r-.89,.006);
      float bars = glow(tick,.16)*glow(r-.764,.029)+glow(longTick,.036)*glow(r-.776,.083);
      float spire = abs(sin(4.*a+t*2.))*r;
      float rim = glow(spire-.23*abs(r-1.36),.008)*smoothstep(.73,1.1,r)*(1.-smoothstep(1.4,1.67,r));
      float frame = smoothstep(.47,.6,r)*(1.-smoothstep(1.6,2.12,r));
      float hand=glow(sin(a+handAngle)*r,.007)*glow(r-.37,.22)*step(0.,cos(a+handAngle));
      c = mix(c,c*vec3(.21,.34,.51),frame*.67);
      c += fire*(.28*lines+.4*bars+.24*rim)*frame;
      c += mix(fire,vec3(1.),.64)*(.98*glow(d,.006)+hand+.75*glow(r,.043));
      c += fire*(.036+.33*impulse)*glow(d,.137);
    }
    gl_FragColor = vec4(c,strength*(1.-smoothstep(2.3,4.3,r)));
    ${ie}
  }`,
  K4 = `
  ${um}
  ${ko}
  uniform vec4 marks;
  uniform float beat, countdown, splitLight;
  uniform sampler2D uCracks;
  const float core = ${fn};
  const float radius = ${Ue};
  const float halfArc = .3926990817;
  void main(){
    float r=length(at);
    float a=atan(at.x,at.y);
    float id=r<core?8.:floor(mod(a,6.283185307)/.7853981634);
    bool first = abs(id-marks.x)<.5;
    bool other = abs(id-marks.y)<.5;
    bool marked = first || other;
    float sector = mod(a,2.*halfArc)-halfArc;
    float width = r*sin(halfArc-abs(sector));
    float side = abs(r*sin(sector));
    float along = r*cos(sector);
    float edge = r<core ? core-r : min(width,min(radius-r,r-core));
    if (r>radius || (!marked && countdown<.001) || floorDepth(at)>${Pn}) discard;
    vec3 cold = mix(vec3(.14,.61,1.),vec3(.44,.26,1.),nightmare);
    vec3 col = vec3(0.);
    // A silver wave converges on the centre at the exact tick of the strike.
    float wave = abs(r-radius*(1.-beat));
    col += cold*countdown*(.35*wire(wave)+.057*glow(wave,.29))*(.5+.5*sin(a*66.+r*.4));
    if (marked) {
      bool falsePath = other && splitLight>.5;
      vec3 light = first ? vec3(1.,.62,.19) : vec3(1.,.036,.095);
      light=mix(cold,light,splitLight);
      float center = id>7.5 ? r : length(vec2(side,along-${yo}));
      float ring = abs(center-1.08);
      float split = falsePath ? smoothstep(.13,.33,side) : 1.;
      float spine = side;
      if (falsePath) spine=abs(side-.27*abs(along-${yo}));
      float lance = spine-.035-.46*sin(clamp((along-6.4)*.56,0.,3.14159));
      float delta = abs(spine-.33*abs(along-11.32))+.33*abs(along-11.32);
      float ornament = (wire(lance)+.48*wire(lance-.14)+.64*wire(delta-.54))*step(6.4,along);
      float rim = .81*wire(edge)+.38*wire(edge-.145)+.27*glow(edge,.24);
      float rune = wire(ring)+.47*wire(ring-.21)+.62*glow(ring,.091);
      float flash = (.18*glow(spine,.066)+.17*glow(spine,.55))*smoothstep(1.1,2.,center);
      if(id>7.5){
        ornament = wire(center-2.14+.49*cos(a*8.)) + .44*wire(center-2.71+.23*cos(a*8.));
        flash = .41*glow(ring,.25);
      }
      float ray = .48+.34*field(vec2(spine*34.,r*1.7-age*4.));
      float cracks = texture2D(uCracks,at*.065+.5).r;
      float bright = (.11+.54*impulse)*glow(ring,.14);
      float value = .033+rim+split*(.64*rune+bright)+.52*ornament+flash*ray+
        (.01+.21*cracks)*(.42+impulse)*glow(center,2.3);
      col += (.12+.88*smoothstep(.37,1.07,center))*(light*value+vec3(1.,.84,.68)*(.23*ornament+.37*split*wire(ring)+.07*wire(edge)))*
        (first ? marks.z : marks.w);
    }
    gl_FragColor=vec4(col,strength*.79);
    ${ie}
  }`,
  Z4 = `
  varying vec2 v;
  void main(){
    v=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  J4 = `
  varying vec2 v;
  uniform float age, power, twin;
  ${Kt}
  void main(){
    float a = v.x*128.;
    float h = v.y;
    float seed = field(vec2(floor(a)+.5,.5));
    float lane = abs(fract(a)-.5);
    float streak = max(0.,1.-lane*6.);
    float y = fract(h*.76+seed*11.-age*(.24+.25*seed));
    float spark = (1.-smoothstep(.0,.113,abs(y-.22)))*streak*step(.62,seed);
    float band = pow(seed,4.)*(.43+streak)*pow(1.-h,3.);
    vec3 tint = mix(vec3(1.,.54,.14),vec3(1.,.015,.09),twin);
    vec3 c = tint*(.18*band+.13*exp(-h*13.)+2.*spark)+vec3(.62,.79,1.)*spark;
    gl_FragColor=vec4(c,power*(1.-h)*.53);
    ${ie}
  }`
function fm(/** @type {THREE.Scene} */ t, /** @type {Mo.Uniforms} */ e, /** @type {PresentationTypes.Cracks} */ uCracks) {
  let group = new Group()
  ;((group.name = '碎裂未来'), (group.visible = !1), t.add(group))
  let uniforms = {
    uFault: /** @type {Mo.Uniforms & Mo.Broken} */ (e).uFault,
    uFractureDepth: /** @type {Mo.Uniforms & Mo.Broken} */ (e).uFractureDepth,
    handAngle: {
      value: 0,
    },
    uCracks,
    uNoise: e.uNoise,
    age: {
      value: 0,
    },
    strength: {
      value: 0,
    },
    nightmare: {
      value: 0,
    },
    impulse: {
      value: 0,
    },
    beat: {
      value: 0,
    },
    countdown: {
      value: 0,
    },
    splitLight: {
      value: 0,
    },
    marks: {
      value: new Vector4(),
    },
  }
  function r(/** @type {number} */ u, /** @type {number} */ f, /** @type {string} */ fragmentShader3, /** @type {boolean} */ p) {
    let mesh = new Mesh(
      new Aa(u, u),
      new ShaderMaterial({
        uniforms,
        vertexShader: Y4,
        fragmentShader: fragmentShader3,
        transparent: !0,
        depthWrite: !1,
        blending: p ? Rt : _i,
      }),
    )
    return ((mesh.rotation.x = -Math.PI / 2), (mesh.position.y = f), (mesh.renderOrder = p ? 2 : -4), group.add(mesh), mesh)
  }
  r(96, -10, X4, !1)
  let mesh = r(Ue * 2, 0.009, K4, !0),
    s = new fr(0.76, 1.09, 5.6, 48, 1, !0),
    c = [0, 1].map((u) => {
      let mesh2 = new Mesh(
        s,
        new ShaderMaterial({
          uniforms: {
            ...uniforms,
            twin: {
              value: u,
            },
            power: {
              value: 0,
            },
          },
          vertexShader: Z4,
          fragmentShader: J4,
          transparent: !0,
          depthWrite: !1,
          blending: Rt,
          side: ze,
        }),
      )
      return ((mesh2.renderOrder = 3), group.add(mesh2), mesh2)
    })
  function l(/** @type {DuelTypes.Mind['future']|undefined} */ u, /** @type {boolean} */ f) {
    if (((group.visible = !!u), !u)) return
    let { tier, index, progress, stage, steps } = u,
      { site, twin } = steps[index],
      y = stage === 'preview',
      w = stage === 'run',
      M = stage === 'break' || stage === 'fall',
      k = y || M || (w && tier === 'easy'),
      z = steps[index - 1]?.site.id,
      P = k || (w && index > 0),
      b = y ? Math.min(1, progress * 9, (1 - progress) * 9) : M ? 1 : k ? 0.68 : 0.29
    uniforms.age.value = f ? 0 : u.clock
    let T = stage === 'lift' ? 0 : stage === 'rewind' ? 1 - progress : (index + (y || w ? progress : 1)) / steps.length
    ;((uniforms.handAngle.value = f ? 0 : Math.PI * (0.5 - 2 * T)),
      (uniforms.strength.value = u.strength),
      (uniforms.nightmare.value = +(tier === 'nightmare')),
      (uniforms.impulse.value = f ? 0 : M ? (1 - progress) ** 2 : y ? 1 - progress : 0),
      (uniforms.countdown.value = w && !f ? 1 : 0),
      (uniforms.beat.value = progress),
      (uniforms.splitLight.value = +k))
    let C = twin?.id ?? -1
    ;(w && index && tier === 'hard' && (C = (2 * z - site.id + 8) % 8),
      uniforms.marks.value.set(P ? site.id : -1, !P || M ? -1 : C, b, b),
      (mesh.position.y = y ? gu : 0.009),
      (mesh.visible = P || w))
    for (let [S, _] of c.entries()) {
      let position = S ? twin : site
      ;((_.visible = !!position && (y || (!S && M))),
        _.visible &&
          (_.position.set(/** @type {DuelTypes.VisionSite} */ (position).x, 2.8 + mesh.position.y, /** @type {DuelTypes.VisionSite} */ (position).z),
          (_.material.uniforms.power.value = b * (y ? 1 : 1 - progress))))
    }
  }
  return (
    (l.dispose = () => {
      ;(group.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose(), s.dispose())
      for (let u of c) u.material.dispose()
    }),
    l
  )
}
var Q4 = 1.85,
  j4 = 1.55,
  qi = 512
function wu(/** @type {number} */ t) {
  return Math.max(0, Math.min(qi - 1, Math.floor(((front - t) * qi) / (front - root))))
}
function dm(/** @type {number} */ origin) {
  return {
    origin,
    front,
    distance: 0,
    stress: 0,
    time: 0,
    active: !1,
    onBridge: !1,
    cleared: origin <= root,
    falling: !1,
    fallTime: 0,
    settle: 0,
    broken: 0,
    release: new Float32Array(qi),
    impact: null,
    previous: null,
  }
}
function xu(/** @type {PresentationTypes.Bridge} */ t, /** @type {number} */ e) {
  t.front = Math.min(t.front, Math.max(root, e))
  let broken = t.front === root ? qi : wu(t.front)
  ;(t.release.fill(t.time, t.broken, broken), (t.broken = broken))
}
function e5(/** @type {PresentationTypes.Bridge} */ t, /** @type {IdleTypes.PlanarPoint} */ position) {
  t?.onBridge &&
    ((t.previous = t.impact),
    (t.impact = {
      x: position.x ?? 0,
      z: position.z,
      time: t.time,
      turn: t.distance * 2.37,
    }))
}
function yu(/** @type {PresentationTypes.Bridge} */ t, /** @type {RuntimeTypes.Heading & {fallTime?:number; y:number}} */ position, /** @type {number} */ n) {
  if (!n || t.origin <= root) return
  if (t.cleared) {
    t.active && ((t.time += n), (t.settle += n), (t.active = t.settle < 1.6))
    return
  }
  let a = t.origin - position.z,
    i = Math.abs(position.x ?? 0) > Nn / 2 || position.z > front
  if (!(!t.active && a < 0.08 && !i)) {
    if (((t.active = !0), (t.time += n), !t.falling)) {
      if (position.z <= root) {
        ;((t.cleared = !0), (t.onBridge = !1), (t.distance = t.origin - root), (t.stress = 0), xu(t, root))
        return
      }
      if (!i) {
        t.onBridge = !0
        let r = Math.max(0, a - t.distance)
        if (
          ((t.distance += r),
          (!t.impact || (t.stress > 0.12 && Math.hypot(position.x - t.impact.x, position.z - t.impact.z) > 0.28)) &&
            e5(t, position),
          (t.stress = Math.min(1, Math.max(0, t.stress + (n - r / 1.1) / Q4))),
          xu(t, t.origin - t.distance + 0.64 - 0.29 * t.stress ** 2),
          t.stress < 1 && position.z < t.front)
        )
          return
      }
      ;((t.falling = !0), (t.dropZ = position.z), (t.onBridge = !1), (t.stress = 1))
    }
    return (
      (t.fallTime += n),
      (position.z = /** @type {number} */ (t.dropZ) + Math.max(0, 14.15 - /** @type {number} */ (t.dropZ)) * (1 - Math.exp(-3.4 * t.fallTime))),
      xu(t, position.z - 1.15 - Math.min(2, t.fallTime * 5)),
      (position.fallTime = t.fallTime),
      (position.y = -4.905 * t.fallTime ** 2),
      t.fallTime >= j4
    )
  }
}
var Rr = [0, 2, 1, 0, 3, 2]
function t5(/** @type {IdleTypes.PlanarPoint[]} */ t, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a) {
  let i = [],
    position = /** @type {IdleTypes.PlanarPoint} */ (t.at(-1)),
    o = e * position.x + n * position.z - a
  for (let position2 of t) {
    let c = e * position2.x + n * position2.z - a
    if (o > 0 != c > 0) {
      let l = o / (o - c)
      i.push({
        x: position.x + l * (position2.x - position.x),
        z: position.z + l * (position2.z - position.z),
      })
    }
    ;(c <= 0 && i.push(position2), (position = position2), (o = c))
  }
  return i
}
function a5(/** @type {()=>number} */ t, /** @type {(points:IdleTypes.PlanarPoint[])=>void} */ e) {
  let n = Nn / 2,
    a = [
      {
        x: -n,
        z: root,
      },
      {
        x: n,
        z: root,
      },
      {
        x: n,
        z: front,
      },
      {
        x: -n,
        z: front,
      },
    ],
    i = []
  for (let index = 0; index < 340; index++) {
    let o = (t() - 0.5) * Nn,
      s = root + t() * (front - root)
    if (
      (i.push({
        x: o,
        z: s,
      }),
      index % 5 === 0)
    )
      for (let index2 = 0; index2 < 3; index2++) {
        let l = o + (t() - 0.5) * 0.56,
          u = s + (t() - 0.5) * 0.42
        Math.abs(l) < n &&
          u > root &&
          u < front &&
          i.push({
            x: l,
            z: u,
          })
      }
  }
  for (let position of i) {
    let o = a
    for (let position2 of i) {
      if (position === position2) continue
      let c = position2.x - position.x,
        l = position2.z - position.z
      c * c + l * l > 6.25 || (o = t5(o, c, l, 0.5 * (c * (position.x + position2.x) + l * (position.z + position2.z))))
    }
    if (o.length > 4 && t() < 0.62) {
      let s = 2 + Math.floor(t() * (o.length - 3))
      ;(e(o.slice(0, s + 1)), e([o[0], ...o.slice(s)]))
    } else e(o)
  }
}
function pm() {
  let t = seededRandom(80421),
    geometry = xh(root),
    n = Array.from(geometry.attributes.position.array),
    a = Rr.map((l) => geometry.attributes.position.count + l)
  a.push(.../** @type {THREE.BufferAttribute} */ (geometry.index).array)
  let i = /** @type {THREE.BufferAttribute} */ (geometry.index).count,
    r = [],
    o = []
  for (let [l, u] of [
    [-1, root],
    [1, root],
    [1, front],
    [-1, front],
  ])
    n.push((l * Nn) / 2, -u, 0)
  for (let index = 0; index < n.length / 3; index++) (r.push(0, 0, 0, -1), o.push(0, 0))
  geometry.dispose()
  function s(/** @type {IdleTypes.PlanarPoint[]} */ l, u = !1) {
    let f = 0,
      d = 0,
      p = front
    for (let position of l) ((f += position.x), (d += position.z), (p = Math.min(p, position.z)))
    ;((f /= l.length), (d /= l.length))
    let h = t(),
      m = wu(Math.min(d, p + 0.32)),
      v = 0.012 + 0.013 * h,
      x = {
        x: f,
        z: d,
      }
    function g(/** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ M, /** @type {number} */ k, /** @type {number} */ z) {
      let P = n.length / 3
      return (n.push(position2.x, -position2.z, M), r.push(f, d, h, m), o.push(k, z), P)
    }
    if (u) {
      let [w, M, k] = l.map((/** @type {IdleTypes.PlanarPoint} */ z) => g(z, 0, 0, 2))
      a.push(w, M, k, k, M, w)
      return
    }
    let position2 = /** @type {IdleTypes.PlanarPoint} */ (l.at(-1))
    for (let position3 of l) {
      let M = position3.x - position2.x,
        k = position3.z - position2.z,
        z = Math.abs((f - position2.x) * k - (d - position2.z) * M) / Math.max(1e-5, Math.hypot(M, k)),
        P = (Math.abs(position2.x) === Nn / 2 && position2.x === position3.x) || (position2.z === root && position3.z === root),
        b = g(x, 0, P ? 1 : z, 0)
      ;(g(position3, 0, P ? 1 : 0, 0), g(position2, 0, P ? 1 : 0, 0), a.push(b, b + 1, b + 2))
      let T = g(position2, 0, 0, 1)
      ;(g(position3, 0, 0, 1), g(position3, -v, 0, 1), g(position2, -v, 0, 1), a.push(T, T + 1, T + 2, T + 2, T + 3, T))
      let C = g(x, -v, z, 3)
      ;(g(position2, -v, 0, 3), g(position3, -v, 0, 3), a.push(C, C + 1, C + 2), (position2 = position3))
    }
    for (let index2 = 0; index2 < 2; index2++) {
      let M = 0.009 + t() ** 3 * 0.077,
        k = f + (t() - 0.5) * 0.24
      s(
        [
          {
            x: k - M,
            z: d,
          },
          {
            x: k + M,
            z: d + M * 0.17,
          },
          {
            x: k,
            z: d - M * 0.55,
          },
        ],
        !0,
      )
    }
  }
  a5(t, s)
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(n, 3)),
    bufferGeometry.setAttribute('piece', new ce(r, 4)),
    bufferGeometry.setAttribute('detail', new ce(o, 2)),
    bufferGeometry.setIndex(a),
    bufferGeometry.setDrawRange(0, Rr.length + i),
    bufferGeometry
  )
}
function n5() {
  let t = seededRandom(1927),
    canvasElement = document.createElement('canvas'),
    context = /** @type {CanvasRenderingContext2D} */ (canvasElement.getContext('2d'))
  ;((canvasElement.width = canvasElement.height = 768), (context.fillStyle = '#000'), context.fillRect(0, 0, 768, 768), (context.lineJoin = 'round'))
  function a(/** @type {number} */ i, /** @type {number} */ r, /** @type {number} */ o, /** @type {number} */ s, /** @type {number} */ c, /** @type {number} */ l) {
    let u = Math.ceil(s / 9)
    for (let index = 0; index < u; index++) {
      let angle = o + (t() - 0.5) * 0.92,
        p = s / u
      ;(context.beginPath(),
        context.moveTo(i, r),
        (i += Math.cos(angle) * p),
        (r += Math.sin(angle) * p),
        context.lineTo(i, r),
        (context.lineWidth = c * (1 - (0.7 * index) / u)),
        (context.strokeStyle = 'rgba(255,255,255,' + (0.45 + 0.55 * t()) + ')'),
        context.stroke(),
        l && t() < 0.17 && a(i, r, angle + (t() < 0.5 ? -1 : 1) * (0.32 + t()), s * 0.31, c * 0.62, l - 1),
        (o += (t() - 0.5) * 0.32))
    }
  }
  for (let index = 0; index < 22; index++) a(384, 384, ((index + t()) * Math.PI) / 11, 82 + 273 * t(), 1.1 + t() * 2.6, 2)
  return new CanvasTexture(canvasElement)
}
function hm(/** @type {Mo.FloorUniforms} */ t, /** @type {THREE.BufferGeometry} */ e) {
  let n = e.drawRange.count,
    float32Array = new Float32Array(qi),
    dataTexture = new DataTexture(float32Array, qi, 1, kd, ds)
  dataTexture.needsUpdate = !0
  let vector4 = new Vector4(0, front, 0, 0),
    vector42 = new Vector4(),
    vector43 = new Vector4()
  ;((t.uDrops = {
    value: dataTexture,
  }),
    (t.uCracks = {
      value: n5(),
    }),
    (t.uGlass = {
      value: vector4,
    }),
    (t.uImpact = {
      value: vector42,
    }),
    (t.uPreviousImpact = {
      value: vector43,
    }))
  /** @type {Float32Array|undefined} */
  let c,
    l = 0
  function u(/** @type {THREE.Vector4} */ f, /** @type {PresentationTypes.BridgeImpact|null|undefined} */ position) {
    position ? f.set(position.x, position.z, position.time, position.turn) : f.set(100, 100, 0, 0)
  }
  return (/** @type {PresentationTypes.Bridge|null} */ f, /** @type {boolean} */ d) => {
    f?.active
      ? e.setDrawRange(Rr.length, /** @type {THREE.BufferAttribute} */ (e.index).count - Rr.length)
      : f?.cleared
        ? e.setDrawRange(Rr.length, n - Rr.length)
        : e.setDrawRange(0, n)
    let p = f?.broken ?? 0
    ;((l !== p || (p && c !== /** @type {PresentationTypes.Bridge} */ (f).release)) &&
      (p ? float32Array.set(/** @type {PresentationTypes.Bridge} */ (f).release) : float32Array.fill(0), (dataTexture.needsUpdate = !0), (l = p), (c = /** @type {PresentationTypes.Bridge} */ (f)?.release)),
      vector4.set(f?.time ?? 0, f?.front ?? front, f?.stress ?? 0, Number(d)),
      u(vector42, f?.impact),
      u(vector43, f?.previous))
  }
}
var mm = 8,
  ku = 16,
  vm = 1.24,
  i5 = vertexSource5,
  r5 = `
  ${ko}
  uniform float uPursuit;
  uniform sampler2D uCracks;
  uniform samplerCube uSky;
  uniform vec3 uSource;
  uniform vec4 uGlass;
  uniform float uPhase;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vCut;
  varying float vRecall;

  void main() {
    float t = vCut.x;
    vec3 ice = vec3(.38,.72,1.);
    float memory = vRecall*smoothstep(.08,.57,t);
    ice = mix(ice,vec3(1.,.34,.18),memory);
    if (vCut.w > 0.) {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = max(0.,dot(ray,normalize(uSource-vPoint)));
      vec3 c = textureCube(uSky,ray).rgb + ice*(.068+.41*vCut.z);
      c += vec3(.89,.95,1.)*(pow(glint,16.)*3.4+exp(-t*11.));
      gl_FragColor = vec4(c,.9*smoothstep(.0,.036,vPoint.y));
    } else {
      if (uPursuit>1.5) {
        float d = ${194}.-vPoint.z;
        float x = abs(vPoint.x);
        if (d< -6. || d>194. || x>4.8+3.2*smoothstep(112.,120.,d)) discard;
        if (d>=130. && d<168. && min(x,abs(x-5.4))>1.86) discard;
      } else if (vPoint.z > 38.) {
        float d = ${194}.-vPoint.z;
        if (uPursuit>.5) {
          float x = abs(vPoint.x);
          if (d>128. || (vPoint.x<0. && ((d>24. && d<31.) || (d>52. && d<62.)))) discard;
          if (d<0. && x>2.56+1.15*smoothstep(-14.,0.,d)) discard;
          if (d>=0. && d<88.) {
            float center = (2.35+3.65*smoothstep(0.,12.,d))*(1.-smoothstep(76.,88.,d));
            if (abs(x-center)>1.36+1.04*smoothstep(0.,12.,d)) discard;
          }
          if (d>=88. && x>2.56 && length(vec2(x,d-99.))>10.) discard;
        } else {
        float edge = min(d-${gt.from}.,${gt.to}.-d);
        float bank = mix(2.56,${gt.outer},clamp(1.+edge/${gt.flare}.,0.,1.));
        if (abs(vPoint.x)>bank || (edge>=0. && abs(vPoint.x)<${gt.inner})) discard;
        if ((d>${nn[0][1]}. && d<${nn[1][0]}.) || d>${nn[1][1]}.) discard;
        }
      } else if (vPoint.z > ${root} || dot(vPoint.xz,vPoint.xz) > ${Ue * Ue} ||
                 floorDepth(vPoint.xz) > ${Pn}) discard;
      float r = length(vLocal);
      float spread = mix(smoothstep(.0,.13,t),1.,uGlass.w);
      float radius = 1.04 * spread;
      float front = 1.-smoothstep(radius*.44,radius+.018,r);
      float fade = 1.-smoothstep(.24,${vm},t);
      if (vRecall > .5) fade = (.36+.64*exp(-2.7*t))*(1.-smoothstep(.84,.97,uPhase));
      float seam = 1.-smoothstep(.0,.0023+.75*fwidth(vCut.y),vCut.y);
      float fork = texture2D(uCracks,vLocal*.255+.5).r;
      float flash = exp(-t*8.);
      float fracture = max(fork*1.48,seam*(.13+.48*vCut.z));
      float sheen = exp(-r*4.4) * (.13+.27*flash);
      float opacity = (fracture+sheen)*front*fade;
      vec3 c = ice*(.41+1.7*flash+.48*vCut.z) + vec3(.52,.45,.33)*fork;
      gl_FragColor = vec4(c,clamp(opacity,0.,.96));
    }
    ${ie}
  }`
function o5() {
  let t = seededRandom(8590),
    e = [],
    n = [],
    a = 13,
    i = Array.from(
      {
        length: a,
      },
      (s, c) => ((c + t() * 0.78) * Math.PI * 2) / a,
    ),
    r = i.map(() => [0, 0])
  for (let s of [0.18, 0.46, 0.83, 1.56]) {
    let c = i.map((l) => {
      let u = s * (0.75 + 0.48 * t()),
        angle = l + (t() - 0.5) * 0.09
      return [u * Math.cos(angle), u * Math.sin(angle)]
    })
    for (let index = 0; index < a; index++) {
      let u = (index + 1) % a,
        f = [r[index], r[u], c[u], c[index]],
        d = f.reduce((m, v) => m + v[0], 0) / 4,
        p = f.reduce((m, v) => m + v[1], 0) / 4,
        h = t() ** 2
      for (let index2 = 0; index2 < 4; index2++) {
        let [v, x] = f[index2],
          [g, y] = f[(index2 + 1) % 4],
          w = g - v,
          M = y - x
        if (!w && !M) continue
        let k = Math.abs(w * (p - x) - M * (d - v)) / Math.hypot(w, M)
        ;(e.push(v, 0, x, g, 0, y, d, 0, p), n.push(0, h, 0, 0, 0, h, 0, 0, k, h, 0, 0))
      }
    }
    r = c
  }
  for (let index3 = 0; index3 < 22; index3++) {
    let c = 0.011 + 0.059 * t() ** 2,
      l = index3 * 2.399963 + t() * 0.45,
      u = t(),
      f = t()
    e.push(-c, 0, 0, c, 0, 0.17 * c, -0.3 * c, 0, -c * 0.67)
    for (let index4 = 0; index4 < 3; index4++) n.push(l, u, f, 1)
  }
  let instancedBufferGeometry = new InstancedBufferGeometry()
  return (
    instancedBufferGeometry.setAttribute('position', new ce(e, 3)),
    instancedBufferGeometry.setAttribute('facet', new ce(n, 4)),
    instancedBufferGeometry.setAttribute('stamp', new InstancedBufferAttribute(new Float32Array((mm + ku) * 4), 4).setUsage(et)),
    instancedBufferGeometry
  )
}
function gm(/** @type {THREE.Scene} */ t, /** @type {Mo.FloorUniforms} */ e) {
  let geometry = o5(),
    stamp = geometry.attributes.stamp,
    uLive = {
      value: 0,
    },
    r = {
      value: 0,
    },
    shaderMaterial = new ShaderMaterial({
      uniforms: {
        ...e,
        uLive,
        uPursuit: r,
      },
      vertexShader: i5,
      fragmentShader: r5,
      transparent: !0,
      depthWrite: !1,
      side: ze,
    })
  shaderMaterial.forceSinglePass = !0
  let mesh = new Mesh(geometry, shaderMaterial)
  ;((mesh.name = 'Glass footfalls'), (mesh.frustumCulled = !1), t.add(mesh))
  let float32Array = new Float32Array(512),
    uint16Array = new Uint16Array(ku),
    /** @type {number} */ u,
    /** @type {number} */ f,
    /** @type {number} */ d,
    /** @type {number} */ p,
    /** @type {number} */ h,
    /** @type {number} */ m
  function v() {
    ;((u = uLive.value = geometry.instanceCount = 0), (p = h = 0), (f = d = m = 0), (mesh.visible = !1))
  }
  function x(/** @type {IdleTypes.PlanarPoint} */ { x: k, z }, P = !0) {
    let array = stamp.array
    if (
      (u === mm && (array.copyWithin(0, 4, u * 4), u--),
      (f = (f + 2.399963) % (Math.PI * 2)),
      stamp.setXYZW(u++, k, z, 0, f),
      !P || m !== 0 || z > root || k * k + z * z > Ue * Ue)
    )
      return
    if (p * 4 === float32Array.length) {
      p /= 2
      for (let index = 1; index < p; index++) float32Array.copyWithin(index * 4, index * 8, index * 8 + 4)
    }
    let T = p++ * 4
    ;((float32Array[T] = k), (float32Array[T + 1] = z), (float32Array[T + 2] = d), (float32Array[T + 3] = f))
  }
  function g() {
    let k = Math.min(p, ku),
      z = (p - 1) / Math.max(1, k - 1)
    for (let index = 0; index < k; index++) {
      let T = (p - 1 - Math.round(index * z)) * 4,
        C = !1
      for (let index2 = 0; index2 < h; index2++) {
        let _ = float32Array[uint16Array[index2]] - float32Array[T],
          L = float32Array[uint16Array[index2] + 1] - float32Array[T + 1]
        _ * _ + L * L < 0.36 && (C = !0)
      }
      C || (uint16Array[h++] = T)
    }
  }
  function y(/** @type {number} */ k) {
    let z = float32Array[uint16Array[0] + 2],
      P = z - float32Array[uint16Array[h - 1] + 2],
      b = 0
    for (let index = 0; index < h; index++) {
      let C = uint16Array[index],
        S = index / Math.max(1, h - 1),
        _ = P ? (z - float32Array[C + 2]) / P : S,
        L = 0.13 + 0.45 * (0.72 * S + 0.28 * _)
      if (k < L) break
      stamp.setXYZW(u + b++, float32Array[C], float32Array[C + 1], (k - L) * 3.5, float32Array[C + 3])
    }
    return b
  }
  function w(/** @type {number} */ k) {
    d += k
    let z = e.uPhase?.value ?? 0
    if (
      (z <= 0 || z >= 0.97 || e.uGlass?.value.w ? (h = 0) : m === 0 && g(), (m = z), !u && !h && !mesh.visible)
    )
      return
    let array = stamp.array
    for (let index = 0; index < u; index++) array[index * 4 + 2] += k
    let b = 0
    for (; b < u && array[b * 4 + 2] >= vm;) b++
    ;(b && (array.copyWithin(0, b * 4, u * 4), (u -= b)),
      (uLive.value = u),
      (geometry.instanceCount = u + (h ? y(z) : 0)),
      (mesh.visible = geometry.instanceCount > 0),
      (stamp.needsUpdate = !0))
  }
  function M() {
    ;(mesh.removeFromParent(), geometry.dispose(), shaderMaterial.dispose())
  }
  return (
    v(),
    {
      step: x,
      update: w,
      reset: v,
      pursuit: r,
      dispose: M,
    }
  )
}
var s5 = `
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vPoint;
  void main(){
    vPoint=(modelMatrix*vec4(position,1.)).xyz;
    vMirror=textureMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  c5 = `
  varying vec3 vPoint;
  varying vec4 vMirror;
  uniform sampler2D uInlay;
  uniform sampler2D tDiffuse;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  uniform vec3 uImage;
  uniform float uPhase;
  uniform float uBreak;
  ${Kt}

  float contact(vec2 d){
    return exp(-dot(d,d)*4.1);
  }
  float vein(vec2 p,float r,float grain) {
    float angle=atan(p.x,p.y);
    float chip=(field(p*1.5)-.5)*.33+(grain-.5)*.095;
    float edge=abs(sin(angle*4.+.17*sin(r*2.7)+.33*chip)*r);
    float shard=abs(sin(r*1.5+cloud(p*.86)*2.6+chip));
    float split=min(edge,shard*2.+.19*max(0.,edge-2.6));
    return (1.-smoothstep(.002,.035+fwidth(split)*.38,split))*smoothstep(1.17,1.98,uPhase);
  }
  void main(){
    vec2 p=vPoint.xz;
    float r=length(p);
    float angle=atan(p.x,p.y);
    vec3 view=normalize(cameraPosition-vPoint);
    float grain=field(p*85.);
    float clouding=cloud(p*2.84);
    float marble=cloud(p*.67+clouding*.64);
    vec3 pattern=texture2D(uInlay,p/25.3+.5).rgb;
    float tile=length(fract(vec2(angle*5.09296,r*.554))*2.-1.);
    float edge=abs(sin(angle*16.))*r;
    float seam=min(edge*.14,abs(sin(r*1.743)));
    float joint=(1.-smoothstep(.002,.014+fwidth(seam)*.46,seam))*.66;
    vec2 ripple=(vec2(field(p*3.2),field(p*4.1+.3))-.5)*.0016;
    ripple+=vec2(.0035,.0015)*(clouding-.5);
    vec3 glass;
    #ifdef STATIC_MIRROR
      glass=textureCube(uSky,reflect(-view,vec3(0.,1.,0.))).rgb;
    #else
      glass=texture2D(tDiffuse,vMirror.xy/vMirror.w+ripple).rgb;
    #endif
    float fresnel=pow(1.-clamp(view.y,0.,1.),4.);
    float gloss=(.158+.375*fresnel)*(.66+.45*marble+.13*tile);
    vec3 base=vec3(.006,.016,.027)*(.46+marble+.18*grain);
    base+=vec3(.006,.095,.117)*pow(marble,3.);
    vec3 metal=mix(vec3(.87,.46,.137),vec3(.48,.82,.97),pattern.g);
    vec3 cold=vec3(.09,1.72,1.47);
    float light=.24+.51*grain+.39*marble+1.32*pow(abs(sin(4.*angle+1.)),24.);
    float glint=exp(-38.*abs(marble-.523));
    vec3 col=base+glass*gloss*vec3(.64,.82,1.);
    col+=vec3(.012,.033,.037)*glint;
    col*=1.-joint;
    col=mix(col,metal*light,clamp(pattern.r+pattern.g,0.,1.)*.82);
    col+=cold*(pattern.b*(.6+uPhase)+.065*exp(-abs(r-11.37)*3.));
    float radiance=exp(-abs(r-10.71)*4.);
    col+=mix(cold,vec3(1.51,.29,.06),smoothstep(1.,2.,uPhase))*(.11+.61*pattern.r)*radiance*min(uPhase,1.);
    col+=vec3(3.21,.58,.091)*vein(p,r,grain)*(.56+.8*clouding+uBreak);
    col*=1.-.9*max(contact(p-uPlayer.xz),contact(p-uImage.xz));
    col+=cold*(.006+.043*uBreak)*exp(-3.*abs(p.y));
    gl_FragColor=vec4(col,1.);
    ${ie}
  }`
function xm(/** @type {THREE.Scene} */ t, /** @type {THREE.WebGLRenderer} */ e, /** @type {Mo.Uniforms} */ n, /** @type {THREE.CubeTexture} */ a, /** @type {boolean} */ i) {
  i && qs(n)
  /** @type {Mo.FloorUniforms} */
  let uniforms = {
    ...n,
    uSky: {
      value: a,
    },
  }
  i ||
    (uniforms.uInlay = {
      value: dh(),
    })
  let o = i ? pm() : new gs(Ue, 192),
    s = i && hm(uniforms, o),
    steps = i ? gm(t, uniforms) : null,
    shader = {
      uniforms: {
        color: {
          value: null,
        },
        tDiffuse: {
          value: null,
        },
        textureMatrix: {
          value: new Matrix4(),
        },
      },
      vertexShader: i ? hh : s5,
      fragmentShader: i ? wh : c5,
    },
    mesh = new Mesh(
      o,
      new ShaderMaterial({
        ...shader,
        uniforms: {
          ...shader.uniforms,
          ...uniforms,
        },
        defines: {
          STATIC_MIRROR: 1,
        },
      }),
    )
  ;((mesh.rotation.x = -Math.PI / 2), (mesh.position.y = groundOffset), t.add(mesh))
  let clock = {
      value: 0,
    },
    d = 0,
    width2 = i ? 1280 : 896,
    height = i ? 1280 : 512,
    m = 1,
    v = 0,
    x = 1,
    /** @type {Mo.Floor} */ floor = wr(mesh, {
      shader,
      uniforms,
      clock,
      rate: 1,
      width: width2,
      height,
      clipBias: 3e-4,
    })(!!e.extensions.has('EXT_color_buffer_float'))
  i && (floor.renderOrder = -2)
  function w(/** @type {string} */ z) {
    let P =
      z === 'low'
        ? 0.45
        : z === 'medium'
          ? 0.7
          : z === 'high'
            ? 1
            : Math.max(0.45, Math.min(1, Number(z) || 1))
    if (((x = P <= 0.5 ? 2 : 1), Math.abs(P - m) < 0.04)) return
    m = P
    let renderTarget = floor.getRenderTarget?.()
    renderTarget && renderTarget.setSize(Math.max(256, Math.round(width2 * P)), Math.max(256, Math.round(height * P)))
  }
  function M(/** @type {number} */ z, /** @type {boolean} */ P, /** @type {PresentationTypes.Bridge | null} */ b, /** @type {boolean} */ T) {
    ;(i && (floor.material.transparent = n.uInversion.value > 0 || n.uHorizon?.value > 0),
      s && s(b, T),
      steps?.update(z),
      (d += z),
      P ? (v++, v >= x && ((v = 0), (d = 0), clock.value++)) : d >= 0.1 && ((d = 0), clock.value++))
  }
  function k() {
    ;(floor !== mesh && (floor.removeFromParent(), floor.dispose?.(), floor.material?.dispose?.()),
      mesh.removeFromParent(),
      mesh.material.dispose(),
      o.dispose(),
      uniforms.uInlay?.value?.dispose?.(),
      uniforms.uCracks?.value?.dispose?.(),
      uniforms.uDrops?.value?.dispose?.(),
      steps?.dispose?.())
  }
  return {
    update: M,
    steps,
    floor,
    backing: mesh,
    setQuality: w,
    dispose: k,
  }
}
var wm = 0,
  yi = 1,
  Xa = 2,
  ic = 3,
  Mu = 4,
  rc = 2 * Math.PI,
  ym = 13.35
function l5() {
  /** @type {number[]} */
  let t = [],
    /** @type {number[]} */ e = []
  function n(/** @type {number} */ l, /** @type {number[]} */ u, /** @type {number[]} */ f, /** @type {number[]} */ d) {
    ;(t.push(...u, ...f, ...d), e.push(l, l, l))
  }
  function a(/** @type {number} */ l, /** @type {number[]} */ u, /** @type {number[]} */ f, /** @type {number[]} */ d, /** @type {number[]} */ p) {
    ;(n(l, u, f, d), n(l, d, p, u))
  }
  function i(/** @type {number} */ l, /** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h, m = 0) {
    let v = [u - m, f - h, d],
      x = [u + m, f + h, d],
      g = [u - p, f, d],
      y = [u + p, f, d],
      w = [u, f, d + p * 0.89]
    for (let M of [w, [u, f, d - p * 0.89]]) (n(l, g, v, M), n(l, v, y, M), n(l, y, x, M), n(l, x, g, M))
  }
  function r(/** @type {number} */ l, /** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h) {
    let m = (/** @type {number} */ v, /** @type {number} */ x) => [l + Math.cos((v * rc) / 48) * x, u + Math.sin((v * rc) / 48) * x, f]
    for (let index = 0; index < 48; index++) a(h, m(index, d), m(index + 1, d), m(index + 1, d + p), m(index, d + p))
  }
  let o = []
  for (let index = 0; index <= 14; index++) {
    let u = index / 14
    o.push([1 - (1 - u) ** 2, 0.48 + 0.86 * u])
  }
  for (let index2 = 0; index2 <= 20; index2++) {
    let u = index2 / 20
    o.push([1 - u * u, 4.06 + 1.52 * u])
  }
  let s = [
    [1, 0],
    [1.025, 0.053, ic],
    [1.055, 0.053, yi],
    [1.084, 0.12, Xa],
    [1.15, 0.105, yi],
    [1.19, 0.147, Xa],
    [1.235, 0.063, Xa],
    [1.235, -0.15, yi],
    [1.145, -0.22, Xa],
    [1, -0.04, yi],
    [1, 0, ic],
  ]
  for (let l of [-1, 1]) {
    let u = (/** @type {number[]} */ [f, d], /** @type {number[]} */ [p, h]) => [f * l * p, 2.89 + (d - 2.89) * (1 + 0.54 * (p - 1)), h]
    for (let index3 = 1; index3 < o.length; index3++) {
      let d = o[index3 - 1],
        p = o[index3],
        h = u(d, s[0]),
        m = u(p, s[0])
      ;(m[0] && n(wm, h, m, [0, m[1], 0]), h[0] && n(wm, h, [0, m[1], 0], [0, h[1], 0]))
      for (let index4 = 1; index4 < s.length; index4++) {
        let x = s[index4 - 1],
          g = s[index4]
        a(g[2], u(d, x), u(p, x), u(p, g), u(d, g))
      }
    }
    ;(i(yi, l * 1.215, 2.34, 0, 0.164, 2.84),
      i(Xa, l * 1.217, 2.39, 0.147, 0.073, 2.34),
      i(ic, l * 1.214, 2.4, 0.222, 0.019, 1.77))
    for (let f of [1.22, 4.1]) (i(Xa, l * 1.21, f, 0.19, 0.184, 0.47), i(Mu, l * 1.21, f, 0.315, 0.092, 0.24))
    for (let f = 0; f < 3; f++) {
      let d = l * (1.34 - 0.248 * f)
      ;(i(yi, d, 4.58 + 0.42 * f, -0.055, 0.128, 0.95, l * 0.31),
        i(Xa, d, 4.69 + 0.42 * f, 0.06, 0.052, 0.895, l * 0.302),
        i(Xa, l * (1.05 - 0.28 * f), 0.53 - 0.19 * f, -0.06, 0.093, 0.57, -l * 0.18))
    }
    ;(i(yi, l * 0.46, 5.65, -0.05, 0.122, 0.92, l * 0.57),
      i(Xa, l * 0.46, 5.65, 0.065, 0.063, 0.937, l * 0.58))
  }
  ;(r(0, 5.65, 0.13, 0.387, 0.047, Xa),
    r(0, 5.65, 0.13, 0.324, 0.014, ic),
    i(yi, 0, 5.74, 0.145, 0.304, 1.076),
    i(Xa, 0, 5.74, 0.353, 0.195, 0.741),
    i(Mu, 0, 5.74, 0.46, 0.147, 0.343),
    i(Xa, 0, 0.415, 0.13, 0.25, 0.62),
    i(Mu, 0, 0.41, 0.355, 0.119, 0.282))
  for (let l = 0; l < 16; l++) {
    let angle = (rc * l) / 16
    i(Xa, 0.466 * Math.cos(angle), 5.65 + 0.466 * Math.sin(angle), 0.129, 0.022, 0.046)
  }
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(t, 3)),
    bufferGeometry.setAttribute('coat', new ce(e, 1)),
    bufferGeometry.computeVertexNormals(),
    bufferGeometry
  )
}
var u5 = vertexSource6,
  f5 = `
  varying vec2 vPane;
  varying float vCoat;
  varying vec3 vNormal;
  varying vec3 vPoint;
  uniform float uPhase;
  uniform float uBreak;
  uniform samplerCube uSky;
  ${Kt}
  float stroke(float d,float w) {
    return 1.-smoothstep(w,w+max(.001,fwidth(d)),abs(d));
  }
  void main() {
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 n = normalize(vNormal);
    if(dot(n,eye)<0.) n = -n;
    vec3 ray = reflect(-eye,n);
    float shine = max(0.,dot(ray,normalize(vec3(.24,.83,-.4))));
    float awake = smoothstep(.04,.97,uPhase);
    float end = smoothstep(1.1,2.,uPhase);
    vec3 fire = mix(vec3(.044,1.61,1.42),vec3(1.67,.47,.116),end);
    vec2 p = vPane;
    vec3 c;
    if(vCoat<.5) {
      float t = uTime*.094;
      float ripple = cloud(p*2.5-vec2(0.,t));
      float wave = field(p*3.34-t*.27);
      ray.xy += (vec2(ripple,wave)-.5)*(.05+.082*awake);
      vec3 image = textureCube(uSky,ray).rgb;
      float rim = pow(1.-abs(dot(n,eye)),2.);
      float d = abs(p.x)+pow(max(0.,p.y-1.14)/1.52,2.)+pow(max(0.,-p.y-1.58)/.86,2.);
      float edge = exp(-6.*abs(1.-d));
      float radius = length(p);
      float marks = stroke(d-.91,.004)+stroke(d-.875,.002)*.5;
      float seal = abs(p.x)+abs(p.y)*.35;
      marks += stroke(seal-.42,.004)+stroke(seal-.29,.003)+stroke(radius-.635,.005);
      marks += stroke(radius-.7,.004)+stroke(p.x,.003)*smoothstep(.47,1.22,abs(p.y));
      float eyelet = length(p*vec2(2.7,1.));
      float light = exp(-eyelet*4.)+2.*exp(-eyelet*17.);
      vec3 glass = mix(vec3(.004,.021,.03),vec3(.007,.071,.068),ripple);
      c = glass + image*vec3(.31,.72,.79)*(.45+.27*rim);
      c += fire*(.12+.55*awake)*edge*(.32+wave);
      c += mix(vec3(.71,.43,.15),fire,awake)*marks*(.31+.64*awake);
      c += fire*(light*(.1+awake+uBreak)+.066*awake*wave);
      c += fire*awake*.21*exp(-abs(p.x)*43.);
    } else {
      float diffuse = .46+.39*dot(n,normalize(vec3(-.37,.89,-.46)));
      float polish = textureCube(uSky,ray).r;
      c = vec3(.018,.032,.052)*diffuse + vec3(.027,.044,.06)*polish;
      if(vCoat>1.5) c = vec3(.69,.37,.087)*(.52*diffuse+polish);
      if(vCoat>2.5) c = vec3(.54,.83,.87)*(.42+polish);
      if(vCoat>3.5) c = fire*(.16+.78*diffuse+.8*awake);
      c += vec3(1.,.86,.48)*1.53*pow(shine,12.);
    }
    gl_FragColor = vec4(c,1.);
    ${ie}
  }`
function km(/** @type {THREE.Scene} */ t, /** @type {Mo.Uniforms} */ e, /** @type {THREE.CubeTexture} */ n) {
  let shaderMaterial = new ShaderMaterial({
      side: ze,
      vertexShader: u5,
      fragmentShader: f5,
      uniforms: {
        ...e,
        uSky: {
          value: n,
        },
      },
    }),
    instancedMesh = new InstancedMesh(l5(), shaderMaterial, 8),
    matrix4 = new Matrix4()
  for (let index = 0; index < instancedMesh.count; index++) {
    let angle = ((index + 0.5) * rc) / instancedMesh.count
    ;(matrix4.makeRotationY(angle + Math.PI), matrix4.setPosition(ym * Math.sin(angle), 0, ym * Math.cos(angle)), instancedMesh.setMatrixAt(index, matrix4))
  }
  ;((instancedMesh.name = 'Morrow \xB7 Eight mirrors'), (instancedMesh.frustumCulled = !1), t.add(instancedMesh))
}
var bu = 288,
  zu = 576,
  $i = {
    halfWidth: 1.29,
    halfHeight: 2.69,
    face: 0.052,
  }
function d5(/** @type {THREE.PerspectiveCamera} */ camera, /** @type {BoundariesTypes.Position} */ position, /** @type {THREE.Vector3} */ position2, /** @type {THREE.Vector3} */ position3) {
  let { halfWidth, halfHeight, face } = $i,
    s = position.x - position2.x,
    c = position.z - position2.z,
    near = position3.x * s + position3.z * c - face
  if (near <= 0.015) return !1
  ;(camera.position.copy(position).addScaledVector(position3, -2 * near), camera.rotation.set(0, Math.atan2(-position3.x, -position3.z), 0))
  let u = s * position3.z - c * position3.x,
    f = position2.y - position.y
  return (
    (camera.near = near),
    camera.projectionMatrix.makePerspective(u - halfWidth, u + halfWidth, f + halfHeight, f - halfHeight, near, camera.far, camera.coordinateSystem),
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(),
    camera.updateMatrixWorld(),
    !0
  )
}
function Su(/** @type {THREE.Frustum} */ t, /** @type {THREE.Vector3} */ position, /** @type {THREE.Vector3} */ position2, /** @type {BoundariesTypes.Position} */ position3) {
  let { halfWidth, halfHeight, face } = $i
  for (let plane of t.planes) {
    let normal = plane.normal,
      d = halfWidth * Math.abs(normal.x * position2.z - normal.z * position2.x) + halfHeight * Math.abs(normal.y) + face * Math.abs(normal.dot(position2))
    if (plane.distanceToPoint(position) < -d) return !1
  }
  let s = position3.x - position.x,
    c = position3.z - position.z,
    l = s * position2.x + c * position2.z
  if (Math.abs(l) <= 0.08) return !1
  if (l < 0) {
    if (Math.hypot(s, c) < 7 && position3.y < 8.5) return !1
    position2.negate()
  }
  return !0
}
var matrix44 = new Matrix4(),
  Mm = new cl(),
  Ui = new Vector3(),
  bm = new Vector3()
function Pu(/** @type {Mo.Glass} */ t, /** @type {THREE.Camera} */ camera) {
  let { uInversion, uPaneBreak } = t.material.uniforms
  if (camera.position.y < 0 || uInversion.value > 0) return -1
  ;(camera.updateMatrixWorld(),
    matrix44.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    Mm.setFromProjectionMatrix(matrix44, camera.coordinateSystem))
  let i = -1,
    r = 1 / 0
  for (let index = 0; index < t.count; index++) {
    if (
      uPaneBreak.value[index] > 0 ||
      (t.getMatrixAt(index, matrix44),
      Ui.setFromMatrixPosition(matrix44),
      bm.setFromMatrixColumn(matrix44, 2),
      !Su(Mm, Ui, bm, camera.position))
    )
      continue
    Ui.project(camera)
    let s = Ui.x * Ui.x + Ui.y * Ui.y
    s < r && ((i = index), (r = s))
  }
  return i
}
function zm(/** @type {THREE.Scene} */ t, /** @type {Mo.Glass} */ e, /** @type {THREE.Object3D} */ n, /** @type {THREE.Mesh} */ a, /** @type {Mo.ReflectionOptions} */ i = {}) {
  let r = (i.hidden ?? []).filter(Boolean),
    o = r.map(() => !0),
    s = bu,
    c = zu,
    l = 1,
    renderer = new (i.Target ?? WebGLRenderTarget)(s * 4, c * 2)
  renderer.scissorTest = !0
  let perspectiveCamera = new PerspectiveCamera(50, bu / zu, 0.01, 200)
  i.coordinateSystem && (perspectiveCamera.coordinateSystem = i.coordinateSystem)
  let matrix4 = new Matrix4(),
    matrix42 = new Matrix4(),
    h = new cl(),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    { uniforms } = e.material
  uniforms.uReflections.value = renderer.texture
  /** @type {PresentationTypes.MemoryImage["cast"]} */
  let g,
    y = -1,
    w = !0,
    M = 0,
    k = -1,
    uint8Array = new Uint8Array(8),
    uint8Array2 = new Uint8Array(8),
    /** @type {number[]} */ b = [],
    vector33 = new Vector3(),
    vector34 = new Vector3()
  function S(/** @type {THREE.WebGLRenderer} */ A, /** @type {PresentationTypes.MemoryImage} */ R) {
    let { mesh } = R,
      D = 2.4 / Math.max(perspectiveCamera.near, 5)
    vector33.subVectors(vector3, perspectiveCamera.position).multiplyScalar(D).add(vector3)
    let I = 1.74 * (1 + D)
    ;((vector33.y -= 0.97 * I),
      matrix42
        .makeRotationY(perspectiveCamera.rotation.y + 0.5)
        .scale(vector34.setScalar(I))
        .setPosition(vector33),
      mesh.setMatrixAt(mesh.count, matrix42),
      (mesh.instanceMatrix.needsUpdate = !0),
      mesh.count++,
      R.body && (R.body.matrix.copy(matrix42), (R.body.matrixWorldNeedsUpdate = !0), (R.body.visible = !0)))
    let equipment = R.equipment
    if (equipment) {
      equipment.visible = !0
      for (let childrenItem of equipment.children) (childrenItem.matrix.copy(matrix42), (childrenItem.matrixWorldNeedsUpdate = !0))
    }
    try {
      A.render(t, perspectiveCamera)
    } finally {
      ;(R.body && (R.body.visible = !1), equipment && (equipment.visible = !1), mesh.count--)
    }
  }
  function _(/** @type {THREE.WebGLRenderer} */ renderer2, /** @type {THREE.Object3D} */ R, /** @type {number} */ F, /** @type {PresentationTypes.MemoryImage|null|undefined} */ D) {
    return (
      e.getMatrixAt(F, matrix42),
      vector3.setFromMatrixPosition(matrix42),
      vector32.setFromMatrixColumn(matrix42, 2),
      !Su(h, vector3, vector32, R.position) || !d5(perspectiveCamera, R.position, vector3, vector32)
        ? !1
        : (renderer.viewport.set((F % 4) * s, Math.floor(F / 4) * c, s, c),
          renderer.scissor.copy(renderer.viewport),
          renderer2.setRenderTarget(renderer),
          F === y && D ? S(renderer2, D) : renderer2.render(t, perspectiveCamera),
          (uint8Array2[F] = 1),
          !0)
    )
  }
  function L(/** @type {Mo.Render} */ renderer2, /** @type {THREE.Camera} */ camera, /** @type {PresentationTypes.MemoryImage | null | undefined} */ F) {
    if (
      (F?.pane !== void 0
        ? ((g = null), (y = F.pane))
        : g !== F?.cast && ((g = F?.cast), (y = F ? Pu(e, camera) : -1)),
      uniforms.uPaneBreak.value[y] > 0 && (y = -1),
      uniforms.uMemory.value.set(y, y >= 0 ? (F?.strength ?? 0) : 0),
      uniforms.uInversion.value >= 0.11)
    )
      return
    let D = uniforms.uPhase?.value ?? 0
    ;(Math.abs(D - k) > 0.25 && (w = !0),
      (k = D),
      camera.updateMatrixWorld(),
      h.setFromProjectionMatrix(
        matrix4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
        camera.coordinateSystem,
      ),
      (b.length = 0))
    for (let index = 0; index < e.count; index++) {
      if (uniforms.uPaneBreak.value[index] >= 0.11) {
        uint8Array2[index] = 0
        continue
      }
      ;(e.getMatrixAt(index, matrix42),
        vector3.setFromMatrixPosition(matrix42),
        vector32.setFromMatrixColumn(matrix42, 2),
        Su(h, vector3, vector32, camera.position) && b.push(index))
    }
    if (!b.length) return
    let renderTarget = renderer2.getRenderTarget(),
      autoClearColor = renderer2.autoClearColor
    renderer2.isWebGPURenderer && (renderer2.autoClearColor = !1)
    let visible = a.visible,
      visible2 = n.visible
    for (let index2 = 0; index2 < r.length; index2++) ((o[index2] = r[index2].visible), (r[index2].visible = !1))
    ;((e.visible = n.visible = !1), (a.visible = !0))
    try {
      if (w) {
        for (let index3 = 0; index3 < b.length; index3++) _(renderer2, camera, b[index3], F)
        w = !1
      } else {
        let N = l <= 0.55 || i.distant?.(camera) ? 1 : 2,
          B = N
        ;(uint8Array.fill(0), y >= 0 && F && b.includes(y) && _(renderer2, camera, y, F) && (uint8Array[y] = 1))
        for (let index4 = 0; index4 < b.length; index4++) {
          let E = b[index4]
          !uint8Array2[E] && !uint8Array[E] && _(renderer2, camera, E, F) && ((uint8Array[E] = 1), B > 0 && B--)
        }
        let Y = b.length
        for (let J = 0; J < Y && B > 0; J++) {
          let E = b[(M + J) % Y]
          uint8Array[E] || (_(renderer2, camera, E, F) && ((uint8Array[E] = 1), B--))
        }
        M = (M + N) % Y
      }
    } finally {
      ;(renderer2.isWebGPURenderer && (renderer2.autoClearColor = autoClearColor),
        renderer2.setRenderTarget(renderTarget),
        (e.visible = !0),
        (n.visible = visible2),
        (a.visible = visible))
      for (let N = 0; N < r.length; N++) r[N].visible = o[N]
    }
  }
  return (
    (L.invalidate = () => {
      ;((w = !0), uint8Array2.fill(0), (g = void 0), (y = -1))
    }),
    (L.setQuality = (/** @type {string} */ A) => {
      let R = Math.max(
        0.45,
        Math.min(1, A === 'low' ? 0.5 : A === 'medium' ? 0.75 : A === 'high' ? 1 : Number(A) || 1),
      )
      Math.abs(R - l) < 0.04 ||
        ((l = R),
        (s = Math.max(96, Math.round(bu * l))),
        (c = Math.max(192, Math.round(zu * l))),
        renderer.setSize(s * 4, c * 2),
        (w = !0),
        uint8Array2.fill(0))
    }),
    (L.dispose = () => {
      renderer.dispose()
    }),
    L
  )
}
var Tu = Object.entries(emblems),
  Hi = 4,
  Sm = Math.ceil(Tu.length / Hi),
  map3 = new Map(Tu.map(([t], index) => [t, index + 1])),
  /** @type {Record<string,number>} */
  h5 = {
    ink: 19,
    shade: 50,
    bronze: 85,
    honey: 114,
    gold: 152,
    light: 203,
    ivory: 255,
  }
function m5() {
  if (typeof Path2D > 'u') return null
  let canvasElement = document.createElement('canvas'),
    e = 96
  ;((canvasElement.width = Hi * e), (canvasElement.height = Sm * e))
  let context = /** @type {CanvasRenderingContext2D} */ (canvasElement.getContext('2d'))
  for (let [i, [, r]] of Tu.entries()) {
    context.setTransform(1.92, 0, 0, 1.92, (i % Hi) * e + 2, Math.floor(i / Hi) * e + 2)
    for (let [o, s] of Object.entries(r)) {
      let c = h5[o]
      ;((context.fillStyle = `rgb(${c},${c},${c})`), context.fill(new Path2D(s)))
    }
  }
  let canvasTexture = new CanvasTexture(canvasElement)
  return ((canvasTexture.flipY = !1), canvasTexture)
}
function Pm() {
  let t = m5(),
    e = Array.from(
      {
        length: Ye,
      },
      () => new Vector4(0, 0, 0, 0),
    ),
    uniforms = {
      uCrests: {
        value: t,
      },
      uSeals: {
        value: e,
      },
    }
  function a(/** @type {DuelTypes.Mind|null} */ i) {
    for (let index = 0; index < e.length; index++) {
      let pane = i?.panes?.[index]
      if (!pane?.move || pane.broken || /** @type {DuelTypes.Mind} */ (i).stage === 'end') {
        e[index].set(0, 0, 0, 0)
        continue
      }
      let theft = /** @type {DuelTypes.Mind} */ (i).blades?.theft,
        c =
          theft?.pane === index && !theft.broken
            ? -0.25 - 0.75 * Math.min(1, /** @type {DuelTypes.Blades} */ (/** @type {DuelTypes.Mind} */ (i).blades).time / theft.lock)
            : /** @type {DuelTypes.Mind} */ (i).fragment?.pane === index
              ? -0.25 - 0.75 * /** @type {DuelTypes.Mind} */ (i).fragment.progress
              : /** @type {DuelTypes.Mind} */ (i).cast?.pane === index && /** @type {DuelTypes.Mind} */ (i).warning?.kind === 'predict'
                ? 0.25 + 0.75 * /** @type {DuelTypes.Mind} */ (i).warning.progress
                : 0,
        { move } = pane,
        u = Math.min(7, move.hits.length)
      e[index].set(map3.get(move.weapon) ?? -1, Math.min(1, pane.age / 1.05), move.air ? -u : u, c)
    }
  }
  return {
    uniforms,
    update: a,
    dispose: () => t?.dispose(),
  }
}
var Tm = `
  uniform sampler2D uCrests;
  vec3 inscribe(vec3 base, vec2 p, float edge, float seam, float reduced) {
    vec2 h = p-vec2(0.,1.53);
    float r = length(h);
    float age = vSeal.y;
    float charge = abs(vSeal.w);
    float recording = 1.-smoothstep(.15,1.,age);
    float gate = 1.-smoothstep(.51,.77,r);
    vec3 ink = vec3(.16,.76,1.32);
    if (vSeal.w>0.) ink = vec3(2.1,.77,.13);
    if (vSeal.w<0.) ink = vec3(2.3,.15,.032);
    float sweep = exp(-abs(p.y - (2.7-5.6*age))*5.) * (1.-reduced) * (1.-smoothstep(.84,1.,age));
    // Cut a recess for the relief. The facets above and below distinguish
    // aerial and grounded attacks. One light per contact, up to seven.
    float tile = floor(vSeal.x-.5);
    vec2 cell = vec2(mod(tile,${Hi}.),floor(tile/${Hi}.));
    vec2 uv = h * vec2(1.25,-1.25) + .5;
    float crest = texture2D(uCrests,(cell+clamp(uv,.005,.995))/vec2(${Hi}.,${Sm}.)).r;
    crest *= 1.-smoothstep(.38,.415,max(abs(h.x),abs(h.y)));
    if (vSeal.x < 0.) crest = 1.-smoothstep(.19,.27,abs(h.x)+abs(h.y));
    float n = abs(vSeal.z);
    float x = h.x/.159 + .5*(n-1.);
    float y = h.y + sign(vSeal.z)*(.66-.31*h.x*h.x);
    float pip = .16*abs(x-clamp(floor(x+.5),0.,n-1.))+.65*abs(y);
    float aa = min(.045,fwidth(r));
    float stars = 1.-smoothstep(.028,.054+.38*aa,pip);
    float halo = exp(-7.*r);
    float ring = 1.-smoothstep(.006,.017+.52*aa,abs(r-.5));
    float etch = (.35+charge+.25*recording)*(1.57*crest+1.15*stars+.67*ring+halo);
    float burn = .14*recording + .26*charge + sweep*.46;
    base *= 1.-.78*gate;
    base += ink*(etch + edge*(.15+burn*3.) + seam*burn + gate*.027 + .16*burn);
    base += vec3(1.,.95,.83)*(.33*stars+.52*crest)*charge;
    return base;
  }`

export { gu, fm, dm, yu, xm, km, $i, Pu, zm, Pm, Tm }
