/** @import * as Mo from './stage-types.ts' */
// 塔、拱门、传送门与轨道装饰。
/** @import * as THREE from 'three' */
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
import { vertexSource7, vertexSource8 } from '../../shaders/morrow-sources.ts'
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  Gc as Vector2,
  Hd as ur,
  Ic as Vector3,
  Mc as Vector4,
  Qc as Matrix4,
  Tc as Group,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  j as ze,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { easeTraversalRange } from './traversal-math.js'
import { Bs, Rl, Fl } from './traversal.js'
import { nn, gt, ba, Dl } from './journey.js'
import { wr, groundOffset } from './reflection.js'
import { oc, Qn, R5, F5, D5, I5, B5 } from './rush-effects.js'

var Gm = `
  uniform vec4 uTrack;
  uniform vec2 uSignal;
  uniform vec3 uRunner;
  varying vec4 vSurface;
  varying vec3 vWorld;
  varying float vFire;
`,
  E5 = `
  ${Gm}
  attribute vec4 station;
  attribute vec4 surface;

  mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }

  void main() {
    float d = station.y, t = uTrack.z;
    vec3 p = position;
    float y = 0.;
    vFire = 0.;
    #ifdef TOWER
      p.z *= station.z;
      p.y *= 1. + station.w * (.56*smoothstep(.25,4.,p.y) + .28*smoothstep(4.,14.,-p.y));
      // Release the cap as a whole once the end is safely behind the
      // runner. Each pier pitches independently away from the other lane.
      float age = max(0.,uTrack.y-d-1.3*station.z);
      float slide = smoothstep(0.,14.,age);
      float angle = (.32+.36*station.w)*slide*uSignal.y;
      p.xy = turn(angle)*p.xy;
      p.yz = turn(angle*station.w)*p.yz;
      p.x -= 11.*slide*uSignal.y;
      y -= 53.*slide*slide;
    #endif
    #ifdef ARCH
      p.xy = turn(t*station.z+station.w)*p.xy;
      y = 1.5;
    #endif
    #ifdef PORTAL
      p *= station.w;
      p.xz = turn(1.11*station.z)*p.xz;
      y = 2.08;
      if (station.w > .99 && abs(uSignal.x-d)<.1) {
        vFire = .56+.44*smoothstep(-7.,-.4,uTrack.x-d);
      }
    #endif
    vWorld = p+vec3(station.x,y,${194}.-d);
    vSurface = surface;
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,
  W5 = `
  ${Gm}
  uniform samplerCube uSky;
  const vec3 silver = vec3(.6,.76,1.);
  const vec3 pearl = vec3(1.,.92,.74);
  const vec3 gold = vec3(1.,.44,.09);
  const vec3 ruby = vec3(1.,.025,.086);

  float tip(vec2 p) {
    p = vec2(abs(p.x)+.41,max(0.,p.y));
    return length(p)-1.41;
  }

  #ifdef PORTAL
  // Deep red glass catches the sky. A second layer of tracery behind
  // the face slides with the eye and opens as the knight approaches.
  vec3 windowLight(vec2 uv,vec3 reflection) {
    vec2 p = uv*vec2(1.,2.69);
    float edge = max(abs(p.x),pow(max(abs(p.y)-1.7,0.)/.99,2.)+abs(p.x))-1.;
    if (edge>0.) discard;
    vec2 q = p-vec2(.18*reflection.z,.4*reflection.y);
    float radius = length(q), a = atan(q.y,q.x);
    vec2 petal = radius*vec2(cos(mod(a+.314159,.628318)-.314159),sin(mod(a+.314159,.628318)-.314159));
    float rose = length((petal-vec2(.59,0.))*vec2(1.,1.97))-.31;
    float ring = abs(radius-.96);
    float cusp = abs(tip(vec2((abs(p.x)-.48)*2.73,(abs(p.y)-1.49)*3.06)));
    float leading = min(min(abs(rose),ring),abs(radius-.21));
    leading = min(leading,max(cusp,1.01-radius));
    float width = clamp(.64*fwidth(radius),.005,.13);
    float stroke = 1.-smoothstep(.006,.012+width,leading);
    float bloom = exp(-leading*12.)+exp(11.*edge);
    float glint = exp(-abs(q.x-.34*q.y+.45*reflection.x)*6.);
    vec3 sky = textureCube(uSky,reflection).rgb;
    vec3 c = sky*.69+silver*(.026+.13*glint);
    c += ruby*(.042+.18*bloom+.07*glint+.12*exp(-ring*6.));
    c += (.36+.44*glint)*stroke*mix(ruby,pearl,.48);
    c += vFire*(ruby*(.69+.84*bloom)+pearl*(.91*stroke+2.1*exp(-5.6*radius)));
    return c;
  }
  #endif

  void main() {
    vec3 delta = cameraPosition-vWorld;
    float distanceToEye = length(delta);
    vec3 eye = delta/max(.001,distanceToEye);
    vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    vec3 reflection = reflect(-eye,n);
    float kind = vSurface.z;
    vec2 uv = vSurface.xy*vec2(1.,vSurface.w);
    float pixel = clamp(.48*(fwidth(uv.x)+3.*fwidth(uv.y)),.018,.76);
    float shine = pow(max(0.,dot(reflection,normalize(vec3(-.38,.34,-1.)))),25.);
    float key = max(0.,dot(n,normalize(vec3(-.21,.6,-1.))));
    float edge = pow(clamp(1.-abs(dot(n,eye)),0.,1.),3.);
    vec3 c = silver*(.009+.03*key+.009*max(0.,n.y)+.07*key*edge);
    float rim = smoothstep(.9-pixel,1.,abs(uv.x))/(1.+5.*pixel);
    if (kind < .5) {
      c += silver*(.045*rim+.019*edge);
    } else if (kind < 1.5 || (kind>2.5 && kind<3.5)) {
      vec3 alloy = kind<1.5 ? gold : silver;
      c += alloy*(.052+.08*key+.14*edge+.14*rim+.48*key*edge)+pearl*shine;
    } else if (kind < 2.5) {
      vec2 p = vec2(uv.x*1.16,(fract(uv.y)-.61)*4.03);
      float arch = max(tip(p),-2.25-p.y);
      float pair = max(tip(vec2((abs(p.x)-.46)*2.57,(p.y+.4)*2.28)),-2.11-p.y);
      float oculus = length(p-vec2(0.,.68))-.29;
      float pane = 1.-smoothstep(-pixel,pixel,min(pair,oculus));
      float carve = 1.-smoothstep(0.,.076+pixel,abs(arch));
      float flame = .59+.16*sin(vWorld.y*3.63)+.13*cos(vWorld.z*3.8)+.12*key;
      #ifdef PORTAL
        c += ruby*pane*flame+silver*.14*carve;
      #else
        c += mix(gold,pearl,.39*pane)*pane*flame*(.66+.34*key)+gold*.22*carve;
      #endif
    } else if (kind < 4.5) {
      c += mix(gold,pearl,.61)*(.71+.82*key+1.12*edge);
    } else if (kind < 5.5) {
      c += ruby*(.57+.94*key+.88*edge+1.8*vFire)+pearl*(.13*rim+.44*shine+.39*vFire);
    }
    #ifdef PORTAL
      if (kind > 5.5) c = windowLight(vec2(uv.x,2.*uv.y-1.),reflection);
      c += ruby*(.024+vFire*.24)*(.31+.69*edge);
    #endif
    #ifdef ARCH
      c += ruby*(.022+.19*max(0.,n.y)*edge);
    #endif
    // Clear a narrow sightline on side orbits. The underside reflection
    // keeps its architecture intact and never hides a warning.
    if (cameraPosition.y>0.) {
      vec3 axis = cameraPosition-uRunner;
      float k = clamp(dot(axis,delta)/max(.01,dot(axis,axis)),0.,1.);
      if (length(delta-k*axis)<1.1) discard;
    }
    float mist = smoothstep(14.,95.,distanceToEye);
    c = mix(c,silver*.048,mist*.89);
    c *= uTrack.w;
    gl_FragColor = vec4(c,1.);
    ${ie}
  }`
function Om(/** @type {THREE.Scene} */ t, /** @type {THREE.CubeTexture} */ e) {
  let group = new Group()
  ;((group.name = 'Morrow | Pursuit'), (group.visible = !1), t.add(group))
  let uniforms = {
    uTrack: {
      value: new Vector4(),
    },
    uSignal: {
      value: new Vector2(),
    },
    uRunner: {
      value: new Vector3(),
    },
    uSky: {
      value: e,
    },
  }
  function i(/** @type {string} */ u, /** @type {string} */ f, /** @type {typeof F5} */ d, /** @type {number[]} */ p) {
    let shaderMaterial = new ShaderMaterial({
        vertexShader: E5,
        fragmentShader: W5,
        uniforms,
        defines: {
          [f]: 1,
        },
        side: ze,
      }),
      mesh = new Mesh(R5(d, p), shaderMaterial)
    return ((mesh.name = u), (mesh.frustumCulled = !1), group.add(mesh), mesh)
  }
  let r = i(
      'Hanging towers',
      'TOWER',
      F5,
      [
        -6, 15, 1.5, -0.3, -6, 21, 1.5, 0.4, -6, 34.5, 1.75, -0.5, -6, 41.5, 1.75, 0.67, -6, 48.5, 1.75, 0.03,
        -6, 65.5, 1.75, 0.34, -6, 72.5, 1.75, -0.57,
      ],
    ),
    o = i(
      'Turning vault',
      'ARCH',
      D5,
      [
        6, 13, 0.18, 0.14, 6, 22, 0.21, 0.49, 6, 35, 0.24, 0.91, 6, 44, -0.27, 0.44, 6, 59, -0.24, 0.18, 6,
        75, -0.2, 0.53,
      ],
    ),
    s = []
  for (let [u, f] of [
    [18, 0],
    [29, 1],
    [39, 0],
    [52, -1],
    [67, 1],
  ])
    for (let d of Qn) s.push(6 + 3.25 * d, u, d, f === d ? 1 : 0.72)
  let c = i('Suspended glass', 'PORTAL', I5, s)
  i('Suspended crossing', 'DAIS', B5, [0, 99, 0, 0])
  let l = (/** @type {CrossingTypes.Traverse|null} */ u, /** @type {boolean} */ f) => {
    if (((group.visible = u?.tier === 'hard' && u.reveal > 0 && u.launch < 0.38 && !u.drop), !group.visible)) return
    let { d, front: front2, clock, reveal, player } = /** @type {CrossingTypes.Traverse} */ (u)
    ;((r.visible = d < 92),
      (o.visible = c.visible = d < 95),
      uniforms.uTrack.value.set(d, front2, f ? 0 : clock, reveal),
      uniforms.uSignal.value.set(/** @type {CrossingTypes.Traverse} */ (u).cut?.at ?? -1, +!f),
      uniforms.uRunner.value.set(player.x, player.y + 1, player.z))
  }
  return (
    (l.dispose = () => {
      group.removeFromParent()
      for (let childrenItem of /** @type {Mo.Surface[]} */ (group.children)) (childrenItem.geometry?.dispose?.(), childrenItem.material?.dispose?.())
    }),
    l
  )
}
function G5() {
  let t = seededRandom(71809),
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    a = []
  function i(/** @type {number} */ s, /** @type {number} */ c, /** @type {number} */ l, /** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p) {
    ;(e.push(s, c, l), n.push(u, f, d, p))
  }
  function r(/** @type {number} */ s, /** @type {number} */ c, /** @type {number} */ l, /** @type {number} */ u, /** @type {number} */ f) {
    for (let index = 0; index <= f; index++) {
      let p = e.length / 3
      for (let h of [-1, 1]) i(h, 0, 0, l + (u * index) / f, s, c, 0)
      index && a.push(p - 2, p - 1, p, p, p - 1, p + 1)
    }
  }
  r(1, 0, 0, Math.PI * 2, 144)
  for (let s of [-1, 1]) {
    ;(r(s, 1, -1.3, 2.73, 88), r(s, 2, -1.48, 2.41, 76))
    for (let index = 0; index < 88; index++) {
      let l = index < 23,
        u = l ? (index - 11) * 0.115 : t() * 2.8 - 1.4,
        f = t(),
        d = l ? (index % 4 === 3 ? 1.6 : 0.63) + 0.27 * f : 0.025 + 0.22 * f ** 3,
        p = l ? 0.085 + 0.084 * f : d * 0.21,
        h = e.length / 3,
        m = (/** @type {number} */ v, /** @type {number} */ x, /** @type {number} */ g) => i(v, x, g, u, s, l ? 3 : 4, f)
      ;(m(-d * 0.79, 0, 0),
        m(d * 1.21, 0, 0),
        m(-d * 0.43, p, 0),
        m(-d * 0.33, 0, p * 0.82),
        m(-d * 0.32, -p, 0),
        m(-d * 0.38, 0, -p * 0.82))
      for (let index2 = 0; index2 < 4; index2++) {
        let x = h + 2 + index2,
          g = h + 2 + ((index2 + 1) % 4)
        a.push(h, x, g, h + 1, g, x)
      }
    }
  }
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new ce(e, 3)), bufferGeometry.setAttribute('orbit', new ce(n, 4)), bufferGeometry.setIndex(a), bufferGeometry)
}
var O5 = vertexSource7,
  q5 = `
  varying vec3 vWorld;
  varying vec4 vLight;
  void main() {
    float x=abs(vLight.x), kind=vLight.y, seed=vLight.z, alpha=vLight.w;
    vec3 pearl=vec3(1.,.92,.76), gold=vec3(1.,.49,.12), ice=vec3(.36,.72,1.);
    vec3 c;
    if (kind<2.5) {
      float aa=clamp(fwidth(x),.018,.55);
      float wire=1.-smoothstep(.042,.042+aa,x);
      float trace=1.-smoothstep(.017,.017+aa,abs(x-.34));
      float halo=exp(-5.*x);
      c=pearl*(wire*4.+trace)+mix(gold,ice,step(1.5,kind))*(halo*1.3+.18);
      alpha*=min(1.,wire+trace*.48+.8*halo);
    } else {
      vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
      vec3 ray=reflect(normalize(vWorld-cameraPosition),n);
      float shine=pow(abs(ray.y),9.);
      float glint=pow(max(0.,dot(ray,normalize(vec3(-.1,.34,-1.)))),14.);
      float streak=exp(-42.*abs(ray.y-ray.x*.12));
      c=ice*(.044+.67*shine)+gold*(.16+1.5*streak)+pearl*glint*4.;
      c+=step(3.5,kind)*mix(ice,pearl,seed)*1.68;
    }
    gl_FragColor=vec4(c,alpha);
    ${ie}
  }`
function qm(/** @type {THREE.Scene} */ t) {
  let uRunner = {
      value: new Vector3(),
    },
    uFlight = {
      value: 0,
    },
    mesh = new Mesh(
      G5(),
      new ShaderMaterial({
        uniforms: {
          uRunner,
          uFlight,
        },
        vertexShader: O5,
        fragmentShader: q5,
        side: ze,
        transparent: !0,
        depthWrite: !1,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = 'Morrow | Takeoff'), (mesh.frustumCulled = mesh.visible = !1), t.add(mesh))
  let i = (/** @type {CrossingTypes.Traverse|null} */ r, /** @type {boolean} */ o) => {
    if (!r || r.stage !== 'launch' || o) {
      mesh.visible = !1
      return
    }
    let { x: s, y: c, z: l } = r.player
    ;(mesh.visible || mesh.position.set(s, 0, 194 - /** @type {number} */ (r.takeoff)),
      (mesh.visible = !0),
      (uFlight.value = r.launch),
      uRunner.value.set(s, c, l).sub(mesh.position))
  }
  return (
    (i.dispose = () => {
      ;(mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose())
    }),
    i
  )
}
function U5() {
  let t = seededRandom(83041),
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    /** @type {number[]} */ a = [],
    i = 29,
    r = Array.from(
      {
        length: i,
      },
      (l, u) => ((u + t() * 0.67) * 2 * Math.PI) / i,
    )
  function o(/** @type {number[]} */ l, /** @type {number[]} */ u, /** @type {number[]} */ f) {
    let d = t(),
      p = (l[0] + u[0] + f[0]) / 3,
      h = (l[1] + u[1] + f[1]) / 3
    for (let m of [l, u, f]) (e.push(...m, 0), n.push(p, h, d))
    a.push(1, 0, 0, 0, 1, 0, 0, 0, 1)
  }
  let s
  for (let l of [0.06, 0.22, 0.52, 0.95, 1.65, 2.6]) {
    let u = r.map((f) => {
      let d = l * (0.81 + 0.38 * t()),
        angle = f + 0.058 * (t() - 0.5)
      return [d * Math.cos(angle), d * Math.sin(angle)]
    })
    if (s)
      for (let index = 0; index < i; index++) {
        let d = (index + 1) % i
        ;(o(s[index], u[index], u[d]), o(s[index], u[d], s[d]))
      }
    s = u
  }
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(e, 3)),
    bufferGeometry.setAttribute('center', new ce(n, 3)),
    bufferGeometry.setAttribute('bary', new ce(a, 3)),
    bufferGeometry
  )
}
var $5 = `
  attribute vec3 center;
  attribute vec3 bary;
  varying vec3 vEdge;
  varying vec3 vPoint;
  varying vec2 vAge;
  uniform float uAge;
  mat2 turn(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
  void main(){
    float seed=center.z;
    float age=clamp((uAge-.16*length(center.xy)-.14*seed)*.96,0.,1.);
    vec3 p=position-vec3(center.xy,0.);
    p.yz=turn(age*(seed-.52)*8.)*p.yz;
    p.xz=turn(age*6.*sin(seed*35.))*p.xz;
    p*=1.-smoothstep(.32,1.,age);
    p.xy+=center.xy+normalize(center.xy)*age*age*(.8+.62*seed);
    p.z+=age*(seed+.22)*.56;
    vEdge=bary;
    vAge=vec2(age,seed);
    vPoint=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  H5 = `
  varying vec3 vEdge;
  varying vec3 vPoint;
  varying vec2 vAge;
  uniform float uAge;
  void main(){
    vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 ray=reflect(normalize(vPoint-cameraPosition),n);
    float edge=min(vEdge.x,min(vEdge.y,vEdge.z));
    float wire=1.-smoothstep(.0,fwidth(edge)*1.07+.001,edge);
    float glint=pow(max(0.,dot(ray,normalize(vec3(-.12,.21,1.)))),24.);
    float fade=smoothstep(.02,.18,uAge)*(1.-smoothstep(.58,.91,vAge.x));
    vec3 silver=vec3(.42,.69,1.);
    vec3 c=silver*(.005+.035*vAge.y+glint*.24);
    c+=mix(silver,vec3(1.,.66,.31),step(.72,vAge.y))*wire*(.22+vAge.y+.34*glint);
    gl_FragColor=vec4(c,fade);
    ${ie}
  }`
function Um(/** @type {THREE.Scene} */ t) {
  let uAge = {
      value: 0,
    },
    mesh = new Mesh(
      U5(),
      new ShaderMaterial({
        vertexShader: $5,
        fragmentShader: H5,
        uniforms: {
          uAge,
        },
        side: ze,
        transparent: !0,
        depthWrite: !1,
      }),
    )
  ;((mesh.material.forceSinglePass = !0),
    (mesh.frustumCulled = !1),
    mesh.position.set(0, 3.6, 131),
    mesh.scale.setScalar(19),
    (mesh.visible = !1),
    t.add(mesh))
  let a = (/** @type {CrossingTypes.Traverse|null} */ i, /** @type {boolean} */ r) => {
    ;((mesh.visible = !r && /** @type {number} */ (/** @type {CrossingTypes.Traverse} */ (i)?.shattered) > 0 && /** @type {CrossingTypes.Traverse} */ (i).shattered < 1.68),
      mesh.visible && ((mesh.position.z = 194 - (/** @type {CrossingTypes.Traverse} */ (i).tier === 'hard' ? -12 : 63)), (uAge.value = /** @type {CrossingTypes.Traverse} */ (i).shattered)))
  }
  return (
    (a.dispose = () => {
      ;(mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose())
    }),
    a
  )
}
var lc = 40,
  $m = 100,
  Fo = 8 * lc,
  cc = 3 * $m,
  Vi = [-1, 1],
  Cn = 0,
  Ia = 1,
  _n = 2,
  Za = 3,
  _u = 4,
  sc = 5
function V5(/** @type {Mo.BuildPanel} */ t, /** @type {number[]} */ e) {
  /** @type {number[]} */
  let n = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ i = []
  /** @param {number[]|null} [p] */
  function r(/** @type {number} */ l, /** @type {number[]} */ u, /** @type {number[]} */ f, /** @type {number[]} */ d, p, h = 1) {
    let m = n.length / 3
    ;(l === _n && (h += (m * 0.618033) % 0.99),
      n.push(...u, ...f, ...d),
      a.push(-1, 0, l, h, 1, 0, l, h, p ? 1 : 0, 1, l, h),
      i.push(m, m + 1, m + 2),
      p && (n.push(...p), a.push(-1, 1, l, h), i.push(m, m + 2, m + 3)))
  }
  function o(/** @type {number} */ l, /** @type {number} */ u, /** @type {number} */ f, /** @type {number[][]} */ d) {
    let p = (/** @type {number} */ h, /** @type {number[]} */ [m, v]) => {
      let angle = ((h + 0.5) * Math.PI * 2) / f
      return [l + Math.cos(angle) * v, m, u + Math.sin(angle) * v]
    }
    for (let index = 0; index < f; index++)
      for (let index2 = 1; index2 < d.length; index2++) {
        let v = d[index2],
          x = d[index2 - 1],
          g = p(index, x),
          y = p(index + 1, x),
          w = p(index + 1, v),
          M = p(index, v)
        v[1] ? (x[1] ? r(v[2], g, y, w, M, v[3]) : r(v[2], w, M, g)) : r(v[2], g, y, w)
      }
  }
  function s(/** @type {number} */ l, /** @type {(v:number)=>number[][]} */ u, f = Cn) {
    let d = u(0)
    for (let index = 1; index <= l; index++) {
      let h = u(index / l)
      for (let index2 = 0; index2 < h.length; index2++) {
        let v = (index2 + 1) % h.length
        r(f, d[index2], h[index2], h[v], d[v])
      }
      d = h
    }
  }
  t({
    shaft: o,
    rib: s,
    face: r,
  })
  let instancedBufferGeometry = new InstancedBufferGeometry()
  return (
    instancedBufferGeometry.setAttribute('position', new ce(n, 3)),
    instancedBufferGeometry.setAttribute('surface', new ce(a, 4)),
    instancedBufferGeometry.setAttribute('path', new InstancedBufferAttribute(new Float32Array(e), 4)),
    (instancedBufferGeometry.instanceCount = e.length / 4),
    instancedBufferGeometry.setIndex(i),
    instancedBufferGeometry
  )
}
/** @param {Mo.PanelBuilder} panel */
function N5({ shaft, rib }) {
  shaft(0, 0, 8, [
    [-66, 0],
    [-47, 2.1, Za],
    [-44, 2.5, Ia],
    [-27, 3.1, _n, 3],
    [-26, 3.6, Cn],
    [-25.6, 3.6, Ia],
    [-24, 2.9, Cn],
    [-7, 2.8, _n, 2],
    [-6.5, 3.4, Ia],
    [-5.4, 2.4, Cn],
    [4, 2.1, _n],
    [4.4, 2.5, Ia],
    [15, 0.68, Za],
    [15.5, 0.91, _u],
    [26, 0, Za],
  ])
  for (let n of Vi) {
    for (let a of Vi)
      shaft(n * 1.95, a * 1.95, 4, [
        [-27, 0.61],
        [-6, 0.57, Cn],
        [-5, 0.83, Ia],
        [1, 0.46, _n],
        [10, 0, Za],
      ])
    for (let a of [!1, !0])
      rib(
        a ? 6 : 10,
        (/** @type {number} */ i) => {
          let r = n * (1 + (lc * 0.5 - 1) * i * i),
            o = -26 + (a ? 22 : 28) * i,
            s = a ? 0.24 : 1.32
          return [
            [-s, o, r],
            [s, o, r],
            [0, o + s * 1.9, r - n * s * (1 - i)],
          ]
        },
        a ? Ia : Cn,
      )
    shaft(0, 11 * n, 4, [
      [-9, 0],
      [-6, 0.38, Ia],
      [0.6, 0.28, Cn],
      [5, 0, Za],
    ])
  }
  for (let n of Vi)
    rib(6, (/** @type {number} */ a) => {
      let i = 1 + a * 14,
        r = -3 - 25 * a * a
      return [
        [i, r, n * 1.5 - 0.55],
        [i, r, n * 1.5 + 0.55],
        [i + 1, r + 1.1, n * 1.5],
      ]
    })
  shaft(15, 0, 5, [
    [-55, 0],
    [-29, 2.8, Za],
    [-26, 2.8, Ia],
    [-12, 1.4, _n, 2],
    [-1, 0, Za],
  ])
}
/** @param {Mo.PanelBuilder} panel */
function Y5({ shaft }) {
  ;(shaft(0, 0, 6, [
    [-46, 0],
    [-28, 3.2, Za],
    [-23, 3.7, Ia],
    [1, 3, _n, 4],
    [2, 3.5, Cn],
    [3, 2.4, Ia],
    [14, 0.6, Za],
    [21, 0, _u],
  ]),
    shaft(-2.4, 2.4, 4, [
      [-26, 1.35],
      [-7, 1, _n, 3],
      [7, 0, Za],
    ]))
}
/** @param {Mo.PanelBuilder} panel */
function X5({ shaft, rib }) {
  for (let n of Vi) {
    shaft(33 * n, 0, 8, [
      [-72, 0],
      [-39, 4.8, Za],
      [-38, 5.4, Ia],
      [-35, 4.6, Cn],
      [17, 4.1, _n, 5],
      [18, 5, Ia],
      [35, 2.5, _n, 2],
      [61, 0, Za],
    ])
    for (let a of Vi) {
      for (let i of [!1, !0])
        rib(
          16,
          (/** @type {number} */ r) => {
            let o = n * 33 * (1 - r * r),
              s = a * ((i ? 46 : 37) * r - 2),
              c = i ? 1.9 : 0.4
            return [
              [o, s, -c],
              [o, s, c],
              [o + n * c * (1 - r), s + a * c * 1.65, 0],
            ]
          },
          i ? Cn : _u,
        )
      for (let i of [14, 19, 24, 29]) {
        let r = Math.sqrt(1 - i / 33) * 37 - 3
        shaft(n * i, 0, 4, [
          [a * r, 0.42],
          [a * (r + 8), 0.52, Ia],
          [a * (r + 16), 0, Za],
        ])
      }
    }
  }
  for (let n of Vi)
    for (let a of [4.8, 4, 3, 1.6])
      rib(
        28,
        (/** @type {number} */ i) => {
          let angle = i * Math.PI * 2,
            cosine = Math.cos(angle),
            sine = Math.sin(angle),
            c = a === 4 ? 3 + 1.5 * Math.cos(7 * angle) : a === 3 ? 3 - 1.5 * Math.cos(7 * angle) : a
          return [
            [cosine * c, sine * c + 39 * n, -0.13],
            [cosine * c, sine * c + 39 * n, 0.13],
            [cosine * (c + 0.2), sine * (c + 0.2) + 39 * n, 0],
          ]
        },
        Ia,
      )
}
/** @param {Mo.PanelBuilder} panel */
function K5({ face }) {
  let e = [-0.55, -0.5, 0],
    n = [0.27, -1, 0.15],
    a = [0.26, 1, 0],
    i = [0, 0.4, 0.39]
  ;(face(sc, e, n, a), face(sc, e, a, i), face(sc, e, i, n), face(sc, n, i, a))
}
var Z5 = `
  uniform vec3 uTravel;
  uniform vec2 uRoll;
  uniform float uRetreat;
  uniform float uTime;
  attribute vec4 path;
  attribute vec4 surface;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying float vSeed;

  void main() {
    vec3 center = path.xyz;
    vec3 p = position * abs(path.w);
    if (path.x < 0.) p.x *= -1.;
    p.y *= sign(path.w);
    vSeed = fract(dot(path.xyz, vec3(.541,.383,.213)));
    #ifdef PORTAL
      center.z += uTravel.y*.91;
      center.y += 5.*sin(.016*uTravel.z);
    #else
      center.z -= uTravel.y;
      center.y += uTravel.z;
      #ifdef DEBRIS
        float a = vSeed*61. + uTime*(.12+.32*vSeed);
        p.xy = mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        center.x += sin(a*.71)*1.5;
        center.y += uTime*(.26+.5*vSeed);
      #endif
      // Wrap entire buildings behind the far fog. This also handles negative
      // travel while the arena climbs, and sudden jumps from phase selection.
      const vec2 span = vec2(${cc}.0,${Fo}.0);
      center.yz = mod(center.yz+span*.5,span)-span*.5;
      float extent = max(abs(center.y)/span.x,abs(center.z)/span.y);
      p *= 1.-smoothstep(.42,.5,extent);
      center.z += uTravel.y;
    #endif
    // Clear the near arches first, then pull the high city into depth.
    // Each bay leaves as a rigid assembly. The axial rose travels along Z.
    #ifdef PORTAL
      center.z *= 1.+uRetreat;
    #else
      center.x += sign(center.x)*uRetreat*(29.+.44*abs(center.x));
    #endif
    p += center;
    vec2 axis = vec2(uTravel.x,0.);
    p.xy = axis + mat2(uRoll.x,uRoll.y,-uRoll.y,uRoll.x)*(p.xy-axis);
    vPoint = p;
    vSurface = surface;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  J5 = `
  uniform float uLight;
  uniform float uPhase;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying float vSeed;

  // Intersect two circular arches. The same curve is used for the recess
  // and the smaller twin lights, with a circular opening in the spandrel.
  float cusp(vec2 p) {
    p = abs(vec2(p.x, max(0.,p.y)));
    return length(p + vec2(.58,0.)) - 1.58;
  }

  void main() {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 view = cameraPosition - vPoint;
    float depth = length(view);
    vec3 eye = view/depth;
    vec3 sun = normalize(vec3(.19,.41,-1.));
    float key = max(0., dot(n,sun));
    float rim = pow(max(0.,1.-abs(dot(n,eye))),3.);
    float catchLight = pow(max(0.,dot(reflect(-eye,n),sun)),24.);
    float dusk = clamp(1.-abs(1.-uPhase),0.,1.);
    vec3 silver = mix(vec3(.44,.68,1.),vec3(.88,.23,.16),dusk*.76);
    vec3 amber = vec3(1.,.52,.19);
    #ifdef DEBRIS
      vec3 color = mix(silver,amber,step(.83,vSeed))*(.024+.32*key*key+1.4*catchLight);
    #else
      float kind = vSurface.z;
      float trim = step(.5,kind)*(1.-step(1.5,kind));
      float roof = step(2.5,kind)*(1.-step(3.5,kind));
      float trimLight = step(3.5,kind);
      float light = .003+.014*key+.008*max(n.y,0.);
      vec3 color = silver*light;
      vec3 metal = mix(silver,amber,.68*trim);
      float polish = .12+.61*trim+.35*roof+.88*trimLight;
      color += metal*(.03*trim+.1*trimLight+polish*(rim*(.02+.21*key)+catchLight*.74));
      // Grooves and ribs are analytical. Compute the footprint outside the
      // material branch so it remains valid at primitive boundaries.
      vec2 uv = vSurface.xy*vec2(1.,floor(vSurface.w+.0001));
      vec2 pixel = fwidth(uv);
      float stroke = clamp(max(pixel.x,pixel.y*5.),.018,.7);
      float ridge = 1.-smoothstep(.0,.07+stroke,1.-abs(uv.x));
      color += metal*ridge*(.009+.036*key+.057*roof)/(1.+stroke*6.);
      if (kind > 1.5 && kind < 2.5) {
        vec2 p = vec2(uv.x*1.21,(fract(uv.y)-.62)*4.35);
        float cavity = max(cusp(p),-p.y-2.29);
        float arch = cusp(vec2((abs(p.x)-.46)*2.58,(p.y+.36)*2.35));
        float circle = length(vec2(p.x,p.y-.66))-.28;
        float tracery = max(min(arch,circle),-p.y-2.13);
        float cut = 1.-smoothstep(-stroke,stroke,cavity);
        float edge = 1.-smoothstep(0.,stroke+.11,abs(cavity));
        float lamp = 1.-smoothstep(-stroke,stroke,tracery);
        float seed = fract(vSeed*31.7+vSurface.w+floor(uv.y)*.613);
        vec3 pane = mix(silver,amber,step(.81,seed));
        float lit = .014 + .13*step(.62,seed)+.34*step(.93,seed);
        color = mix(color,color*.12+pane*lamp*lit,cut);
        color += silver*edge*(.022+.074*key)/(1.+stroke*5.);
      }
      float mist = .76*smoothstep(25.,122.,depth);
      float horizon = 1.-smoothstep(.03,.69,abs(eye.y));
      color = mix(color,silver*(.016+.061*horizon),mist);
    #endif
    color *= uLight*(1.-smoothstep(129.,174.,depth));
    gl_FragColor = vec4(color,1.);
    ${ie}
  }`
/** @param {PresentationTypes.MaterialFactory} [e] */
function Hm(/** @type {THREE.Group} */ t, e) {
  let group = new Group()
  ;((group.name = 'Morrow | Vault'), (group.visible = !1))
  let uniforms = {
      uTravel: {
        value: new Vector3(),
      },
      uRoll: {
        value: new Vector2(1, 0),
      },
      uTime: {
        value: 0,
      },
      uPhase: {
        value: 0,
      },
      uLight: {
        value: 0,
      },
      uRetreat: {
        value: 0,
      },
    },
    i = seededRandom(729703),
    r = [],
    o = [],
    s = []
  for (let l of Vi) {
    for (let u of [-1, 0, 1]) for (let index = 0; index < Fo / lc; index++) r.push(24 * l, u * $m - 2, index * lc + 7, 1)
    for (let index2 = 0; index2 < 96; index2++) {
      let f = 36 + i() ** 1.55 * 72,
        d = (0.55 + i() * 1.2) * (i() < 0.32 ? -1 : 1)
      o.push(f * l, i() * cc, i() * Fo, d)
    }
    for (let index3 = 0; index3 < 232; index3++) s.push(l * (23 + i() * 16), i() * cc, i() * Fo, 0.04 + i() ** 5 * 0.85)
  }
  function c(/** @type {string} */ l, /** @type {Mo.BuildPanel} */ u, /** @type {number[]} */ f, defines = {}) {
    let p =
        e?.(uniforms, defines, cc, Fo) ??
        new ShaderMaterial({
          vertexShader: Z5,
          fragmentShader: J5,
          uniforms,
          defines,
          side: ze,
        }),
      mesh = new Mesh(V5(u, f), p)
    ;((mesh.name = l), (mesh.frustumCulled = !1), group.add(mesh))
  }
  return (
    c('Flying buttresses', N5, r),
    c('Suspended city', Y5, o),
    c('Axial rose', X5, [0, 0, -82, 1, 0, 0, 93, 1], {
      PORTAL: 1,
    }),
    c('Falling stone', K5, s, {
      DEBRIS: 1,
    }),
    t.add(group),
    {
      root: group,
      update({
        x: l = 0,
        z: u = 0,
        drop = 0,
        twist = 0,
        light = 1,
        phase = 0,
        time = 0,
        reduced = !1,
        retreat = 0,
      }) {
        ;((group.visible = light > 0),
          (uniforms.uLight.value = light),
          (uniforms.uRetreat.value = reduced ? 0 : retreat),
          (uniforms.uPhase.value = phase),
          (uniforms.uTime.value = reduced ? 0 : time),
          uniforms.uTravel.value.set(Math.max(-1, Math.min(1, l)), u, drop),
          uniforms.uRoll.value.set(Math.cos(twist), Math.sin(twist)))
      },
      dispose() {
        group.removeFromParent()
        for (let childrenItem of /** @type {Mo.Surface[]} */ (group.children)) (childrenItem.geometry.dispose(), childrenItem.material.dispose())
      },
    }
  )
}
function Q5() {
  let t = seededRandom(36151),
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */
    i = [],
    r = [
      [1, 0],
      [0, 1],
      [0, 0],
    ]
  function o(/** @type {number} */ c, /** @type {number} */ l, /** @type {number[]} */ u, /** @type {number} */ f, /** @type {number} */ d) {
    let p = (Math.PI * 2) / c
    for (let h = 0; h < c; ++h) {
      let g = function (/** @type {number[]} */ w, /** @type {number[]} */ M, /** @type {number[]} */ k) {
          let z = (w[0] + M[0] + k[0]) / 3,
            P = (w[1] + M[1] + k[1]) / 3,
            b = t()
          ;[w, M, k].forEach(([T, C], index) => {
            ;(e.push(T, C, 0), n.push(z, P, b, l), a.push(T * sine - C * cosine, T * cosine + C * sine), i.push(...r[index]))
          })
        },
        angle = p * h,
        cosine = Math.cos(angle),
        sine = Math.sin(angle),
        y
      for (let index = 0; index < u.length; index++) {
        let M = []
        for (let index2 = 0; index2 <= f; index2++) {
          let z = index2 > 0 && index2 < f,
            P = z ? (t() - 0.5) * 0.72 : 0,
            angle2 = angle + (p - d) * ((index2 + P) / f - 0.5),
            T = u[index] + (z && index && index + 1 < u.length ? (t() - 0.5) * 0.073 : 0)
          if ((M.push([T * Math.cos(angle2), T * Math.sin(angle2)]), !index2 || !y)) continue
          let [C, S] = [/** @type {number[][]} */ (y)[index2 - 1], /** @type {number[][]} */ (y)[index2]],
            [_, L] = [M[index2 - 1], M[index2]]
          t() < 0.5 ? (u[index - 1] && g(C, S, L), g(C, L, _)) : (u[index - 1] && g(C, S, _), g(S, L, _))
        }
        y = M
      }
    }
  }
  ;(o(12, 0, [0, 0.195, 0.32, 0.49, 0.7, 0.86, 1.015], 5, 0),
    o(24, 1, [1.044, 1.128, 1.215], 4, 0.016),
    o(24, 2, [1.247, 1.392, 1.64], 3, 0.008))
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(e, 3)),
    bufferGeometry.setAttribute('cut', new ce(n, 4)),
    bufferGeometry.setAttribute('petal', new ce(a, 2)),
    bufferGeometry.setAttribute('edge', new ce(i, 2)),
    bufferGeometry
  )
}
var j5 = vertexSource8,
  ew = `
  uniform float uTime, uArmed, uMotion, uFade;
  varying vec2 vPetal;
  varying vec3 vEdge;
  varying vec4 vPane;

  // The derivatives keep the thin metal leading stable on approach.
  float line(float d, float width, float aa) {
    return 1.-smoothstep(width-aa,width+aa,abs(d));
  }

  void main() {
    float band = vPane.x, seed = vPane.y, t = vPane.w;
    vec2 p = vec2(abs(vPetal.x),vPetal.y);
    float r = length(p);
    float aa = max(.00015,.62*max(fwidth(p.x),fwidth(p.y)));
    vec3 borders = vEdge/max(fwidth(vEdge),vec3(.0001));
    float fracture = 1.-smoothstep(.15,1.04,min(min(borders.x,borders.y),borders.z));
    float glint = abs(vPane.z-.59*sin(.82*uTime));
    float bevel = exp(-13.*glint);
    float fire = uArmed*(.84+.16*cos(6.*uTime));
    vec3 ice = vec3(.21,.62,1.24);
    vec3 gilt = vec3(1.43,.71,.23);
    vec3 silver = vec3(.68,.88,1.);
    vec3 light = mix(ice,gilt,fire);
    vec3 col = vec3(.003,.009,.023)+ice*(.058*seed*seed+.11*bevel);
    float alpha = 1.;
    if (band < .5) {
      // A tall pointed arch encloses twin lancets and a trefoil. The
      // second contour forms a sloped metal bevel along the stonework.
      float arch = length(vec2(p.x+.34,p.y-.536))-.504;
      float pair = length(vec2(abs(p.x-.069)+.18,p.y-.488))-.237;
      vec2 bud = p-vec2(.035,.697);
      float trefoil = min(length(bud),length(p-vec2(.0,.755)))-.034;
      float lead = min(abs(arch),min(abs(pair),abs(trefoil)));
      float seam = abs(.25882*p.y-.96593*p.x);
      float tip = abs(p.x+.36*abs(.932-p.y)-.034);
      float trim = min(min(abs(r-.983),seam),tip);
      float frost = exp(-abs(pair)*26.)+exp(-abs(trefoil)*35.);
      col += ice*(.089+.17*seed+.27*fire)*frost;
      col += light*(.14*exp(-lead*48.)+.19*exp(-trim*67.));
      col *= .13+.87*smoothstep(.003,.016,lead);
      col += silver*(.31+bevel)*line(lead,.0024,aa);
      col += gilt*(.26+bevel)*line(arch+.021,.0021,aa);
      col += light*(.92+2.3*bevel)*line(trim,.0036,aa);
      col += light*(.33+fire)*line(r-.957,.002,aa);
      float lamp = length(p-vec2(.0,.718));
      col += silver*exp(-lamp*67.)*(2.+5.*fire);
      // Eclipse at the keystone, with a thin ring of light aimed inward.
      float cusp = length(vec2(p.x+.133,p.y-.212))-.18;
      col += gilt*line(cusp,.0035,aa)*(1.-smoothstep(.29,.35,r));
      float halo = abs(r-.221);
      col += light*exp(-halo*18.)*(.34+fire);
      col += silver*line(halo,.006,aa)*(1.2+fire);
      col *= .045+.955*smoothstep(.166,.213,r);
      col += light*(.92+1.8*fire)*exp(-abs(r-.178)*115.);
      col += silver*line(r-.181,.0019,aa)*(1.+fire);
    } else if (band < 1.5) {
      float jewel = p.x+abs(p.y-1.13)*.78;
      float rail = abs(r-1.13);
      float groove = min(abs(jewel-.054),abs(rail-.073));
      float key = abs(fract(p.x*34.+.5)-.5)/34.;
      col += gilt*(.36+.85*bevel)*line(groove,.0034,aa);
      col += light*line(key,.002,aa)*smoothstep(.063,.084,p.x)*line(rail,.041,aa);
      col += light*exp(-jewel*47.)*(1.3+4.*fire);
      col += silver*line(jewel,.012,aa)*2.;
    } else {
      float spire = p.x+.16*abs(p.y-1.294)-.052;
      float barb = abs(p.x-.088)+.25*abs(p.y-1.27)-.03;
      float point = min(spire,barb);
      alpha = 1.-smoothstep(0.,.026+aa,point);
      if (alpha<.008) discard;
      col += light*line(point,.003,aa)*1.1;
      col += gilt*line(p.x,.002,aa)*1.7;
      col += light*exp(-abs(point)*74.)*.23;
    }
    float spark = exp(-8.*t)*step(.0001,t)*(1.3+3.1*seed)*uMotion;
    col += light*fracture*(.03+.18*bevel+.12*fire+spark);
    col += silver*(spark*(.16+bevel)+.53*bevel*bevel*seed*seed);
    gl_FragColor = vec4(col,alpha*uFade);
    ${ie}
  }`
/** @param {PresentationTypes.MaterialFactory} [e] */
function Vm(/** @type {THREE.Scene} */ t, e) {
  let uniforms = {
      uTime: {
        value: 0,
      },
      uAge: {
        value: -1,
      },
      uMotion: {
        value: 1,
      },
      uArmed: {
        value: 0,
      },
      uFade: {
        value: 0,
      },
    },
    a =
      e?.(uniforms) ??
      new ShaderMaterial({
        uniforms,
        vertexShader: j5,
        fragmentShader: ew,
        side: ze,
        transparent: !0,
        depthWrite: !1,
      })
  a.forceSinglePass = !0
  let mesh = new Mesh(Q5(), a)
  ;((mesh.name = 'Morrow descent mirror'),
    (mesh.rotation.x = -Math.PI / 2),
    mesh.scale.setScalar(8.5),
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    t.add(mesh))
  let r = 0
  function o(/** @type {BoundariesTypes.Position} */ position, /** @type {number|null|undefined} */ l, /** @type {boolean|undefined} */ u, /** @type {number|undefined} */ f, /** @type {number} */ d, /** @type {boolean} */ p) {
    if (((mesh.visible = /** @type {number} */ (l) != null && /** @type {number} */ (l) < 45 && /** @type {number} */ (l) > -12 && /** @type {number} */ (f) < 0.75), !mesh.visible)) {
      r = 0
      return
    }
    if (/** @type {number} */ (f) < 0) r = /** @type {number} */ (l)
    else if (r > 0) {
      let x = Math.min(0.16, r * 0.014)
      ;((/** @type {number} */ (l) += r * (1 - K.smoothstep(/** @type {number} */ (f), 0, x))), (/** @type {number} */ (f) = Math.max(0, /** @type {number} */ (f) - x * 0.82)))
    }
    ;(mesh.position.set(position.x, position.y - /** @type {number} */ (l), position.z - 0.45 * /** @type {number} */ (l)),
      (uniforms.uTime.value = p ? 0 : d),
      (uniforms.uMotion.value = p ? 0 : 1),
      (uniforms.uArmed.value = u || /** @type {number} */ (f) >= 0 ? 1 : 0),
      (uniforms.uAge.value = /** @type {number} */ (f)))
    let h = 1 - K.smoothstep(/** @type {number} */ (l), 35, 45),
      m = K.smoothstep(/** @type {number} */ (l), -11, -2),
      v = 1 - K.smoothstep(/** @type {number} */ (f), 0.02, p ? 0.17 : 0.66)
    uniforms.uFade.value = h * m * v
  }
  function s() {
    ;(mesh.removeFromParent(), mesh.geometry.dispose(), a.dispose())
  }
  return {
    update: o,
    dispose: s,
  }
}
function Nm(t = !1) {
  let /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    /** @type {number[]} */ a = [],
    i = seededRandom(9921)
  function r(/** @type {number[]} */ s, /** @type {number[]} */ c, /** @type {number[]} */ l, /** @type {number} */ u, /** @type {number} */ f) {
    let d = (s[0] + c[0] + l[0]) / 3,
      p = (s[1] + c[1] + l[1]) / 3,
      h = i()
    for (let m of [s, c, l]) (e.push(m[0], m[1] - 194, 0), n.push(d, p, h), a.push(u, f))
  }
  if (t)
    for (let [s, c, l] of [
      [-73, 0, 0],
      [0, 24, -1],
      [31, 52, -1],
      [62, 88, -1],
      [0, 88, 1],
      [88, 128, 0],
    ]) {
      let u
      for (let index = s; index <= c; index++) {
        let d = l ? Bs(index) : 0,
          p = l ? Rl(index) : Fl(index),
          h = l ? l * Math.max(0, d - p) : -p,
          m = l ? l * (d + p) : p,
          v = [],
          x = l ? 5 : 10
        for (let index2 = 0; index2 <= x; index2++) {
          let y = (index2 + (index2 && index2 < x ? 0.3 * (i() - 0.5) : 0)) / x
          if ((v.push([h + (m - h) * y, index]), !u || !index2)) continue
          let w = [/** @type {number[][]} */ (u)[index2 - 1], /** @type {number[][]} */ (u)[index2], v[index2], v[index2 - 1]],
            M = [w.reduce((k, z) => k + z[0] * 0.25, 0), index - 0.7 + 0.4 * i()]
          for (let index3 = 0; index3 < 4; index3++) r(w[index3], w[(index3 + 1) % 4], M, s, c)
        }
        u = v
      }
    }
  else
    for (let [s, c] of nn) {
      let l
      for (let index4 = s; index4 <= c; index4++) {
        let f = []
        for (let d = 0; d <= 5; d++) {
          let p = Dl(index4),
            h = d === 0 || d === 5 || d === 2 || d === 3,
            m = d < 3 ? -1 : 1,
            v = [p, (p + gt.inner) * 0.5, gt.inner, gt.inner, (p + gt.inner) * 0.5, p][d],
            x = index4 === gt.from || index4 === gt.to || index4 === s || index4 === c
          if (
            (f.push([m * v + (h ? 0 : (i() - 0.5) * 0.46), index4 + (x || h ? 0 : (i() - 0.5) * 0.58)]), l && d)
          ) {
            let g = [/** @type {number[][]} */ (l)[d - 1], /** @type {number[][]} */ (l)[d], f[d], f[d - 1]],
              w = [g.reduce((M, k) => M + k[0] * 0.25, 0) + (i() - 0.5) * 0.18, index4 - 0.64 + i() * 0.28]
            for (let M = 0; M < 4; M++) r(g[M], g[(M + 1) % 4], w, s, c)
          }
        }
        l = f
      }
    }
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(e, 3)),
    bufferGeometry.setAttribute('pivot', new ce(n, 3)),
    bufferGeometry.setAttribute('panel', new ce(a, 2)),
    bufferGeometry
  )
}
var Km = `
  uniform vec4 uHunt;
  uniform vec3 uBreach;
  uniform vec3 uRoad;
  uniform vec4 uSlash;
  uniform vec3 uRace;
  varying vec3 vPoint;
  varying vec4 vMirror;
  varying vec3 vInfo;
  varying vec2 vEdge;
  varying vec2 vRoad;
`,
  Ym = `
  ${Km}
  attribute vec3 pivot;
  attribute vec2 panel;
  uniform mat4 textureMatrix;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    float seed = pivot.z;
    float d = position.y+${194}.;
    vRoad = vec2(position.x,d);
    float distanceLeft = panel.x-uRoad.x;
    float turn = smoothstep(9.,32.,distanceLeft)*(1.-uRace.z);
    if (uHunt.x>.5) turn=0.;
    float detach = clamp((uRoad.y-pivot.y+.7*seed)*.24,0.,2.);
    // The middle strip tears out before the split. Its two banks stay
    // coplanar, so the same mirror capture serves both possible routes.
    if (uHunt.x>.5 && pivot.y>89. && pivot.y<109.) {
      float outside = abs(pivot.x)-uHunt.y;
      float hole = 1.15-distance(pivot.xy,uBreach.xy);
      if (hole>0.) detach = max(detach,uBreach.z*(1.+hole+seed));
      detach = max(detach,clamp(outside*.56,0.,2.));
    }
    if (uHunt.x<.5 && pivot.y > ${gt.from}. && pivot.y < ${gt.to}. && abs(pivot.x) < ${gt.inner}) {
      float split = uRoad.x-73.-.27*(pivot.y-${gt.from}.)+seed;
      detach = max(detach,split*.27);
    }
    vec3 p = position;
    vec2 mid = vec2(pivot.x,pivot.y-${194}.);
    if ((uRoad.z < .01 && panel.x > 0.) || detach > 1.19 || pivot.y-uRoad.x > 61.) {
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    if (detach > 0.) {
      p.xy -= mid;
      p *= 1.-smoothstep(.1,1.14,detach);
      p.xz = rot(detach*(1.1+seed*9.))*p.xz;
      p.yz = rot(detach*(seed*6.-4.))*p.yz;
      p.xy += mid+vec2((seed-.5)*3.,seed-1.)*detach;
      p.z -= (9.+5.*seed)*detach*detach;
    }
    if (turn > 0.) {
      p.xz = rot(turn*1.43)*p.xz;
      p.z += turn*5.;
      p.x += turn*6.;
    }
    vInfo=vec3(turn,detach,seed);
    vEdge=vec2(d-panel.x,panel.y-d);
    vMirror=textureMatrix*vec4(p,1.);
    vPoint=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  Xm = `
  ${Km}
  uniform sampler2D tDiffuse;
  uniform sampler2D uCracks;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  float crack(vec2 p,float size){
    return texture2D(uCracks,p/size+.5).r*(1.-smoothstep(.32,.49,length(p)/size));
  }
  float cut(vec2 p){
    float x = abs(p.x);
    float lit = 1.-smoothstep(.89,.96,x);
    float seam = crack(p,4.)*(1.-smoothstep(.23,2.,length(p)));
    float arc = length(vec2(p.x,p.y*.78));
    float mark = lit*(.064+.33*seam)+exp(-abs(x-.91)*59.)*.45+exp(-x*25.)*.8;
    return mark*(1.-smoothstep(.22,1.85,abs(p.y)))+exp(-abs(arc-.9)*52.)*.79;
  }
  void main() {
    vec3 cold = vec3(.39,.7,1.);
    vec3 warm = vec3(1.,.58,.21);
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 c;
    #ifdef STATIC_MIRROR
      c=textureCube(uSky,reflect(-eye,vec3(0.,1.,0.))).rgb;
    #else
      c=texture2DProj(tDiffuse,vMirror).rgb;
    #endif
    float dist = ${194}.-vPoint.z;
    float bend = smoothstep(.0,.24,vInfo.x+vInfo.y);
    vec3 mirror = cold*(.014+.1*pow(vInfo.z,6.)*smoothstep(.0,.14,vInfo.y));
    mirror += cold*.037*(.5+.5*sin(vRoad.x*.94+vRoad.y*.13));
    c = mix(c*(.88-.46*uRoad.z)+cold*.008, mirror,bend);
    c *= 1.-.63*exp(-dot(vPoint.xz-uPlayer.xz,vPoint.xz-uPlayer.xz)*3.);
    // Footfall fractures are stamped in world space by glassFootfalls.
    float edge=min(vEdge.x,vEdge.y);
    float join=exp(-edge*3.)*uRoad.z;
    c += warm*join*(.6+1.7*crack(vec2(vPoint.x,edge),7.));
    if (uHunt.x>.5) {
      float d = vRoad.y;
      float x = abs(vRoad.x);
      vec3 ruby = vec3(1.,.069,.027);
      float seam = smoothstep(-18.,-14.,uRoad.x)*(1.-smoothstep(0.,10.,d))*smoothstep(-18.,-10.,d);
      c += ruby*seam*(.42*exp(-x*3.)+1.9*exp(-x*47.)+crack(vRoad,7.)*.8);
      float side = sign(vRoad.x);
      vec3 path = side<0. ? warm : vec3(.64,.31,1.);
      float arrow = abs(d+2.35-1.37*abs(x-2.35));
      c += path*exp(-arrow*13.)*(1.-smoothstep(.62,.86,abs(x-2.35)))*3.;
      if (d>=0. && d<=88.) {
        float center = (2.35+3.65*smoothstep(0.,12.,d))*(1.-smoothstep(76.,88.,d));
        float rim = abs(abs(x-center)-(1.36+1.04*smoothstep(0.,12.,d)));
        float shiver = max(0.,sin(.83*d-uHunt.w*3.));
        c += path*(.17+shiver*.47)*exp(-rim*12.)*smoothstep(0.,6.,d)*(1.-smoothstep(78.,88.,d));
      }
      if (d>89. && d<109.) {
        vec2 q = vRoad-vec2(0.,99.);
        float r = length(q);
        float ray = abs(sin(12.*atan(q.x,q.y)));
        float petals = abs(r-6.-2.6*ray);
        c += warm*(.23*exp(-petals*19.)+.55*exp(-abs(r-9.45)*26.)+.18*exp(-abs(r-5.9)*21.));
        c += ruby*exp(-abs(x-uHunt.y)*7.)*1.7;
        c += warm*crack(vRoad-uBreach.xy,5.)*2.;
      }
      if (uSlash.y>0.) {
        vec2 q = vRoad-uSlash.xy;
        float radius = uSlash.z;
        float lane = abs(q.x)-radius;
        float distanceToCut = abs(q.y);
        float window = 1.-smoothstep(2.,3.5,distanceToCut);
        float spark = pow(1.-smoothstep(.0,.18,abs(lane)),3.);
        float glow = .16+.35*exp(-distanceToCut*.76);
        float beat = exp(-abs(distanceToCut-uHunt.z*2.45)*11.);
        c += ruby*window*(glow*(1.-smoothstep(-.02,.02,lane))+spark*2.1+beat*step(lane,0.)*1.56);
      }
    }
    if (uHunt.x<.5 && vRoad.y > ${gt.from - 6}. && vRoad.y < ${gt.to + 6}.) {
      float x = abs(vRoad.x);
      float ends = max(${gt.from}.-vRoad.y,vRoad.y-${gt.to}.);
      float seam = abs(max(ends,${gt.inner}-x));
      float rim = exp(-seam*7.)*(1.-smoothstep(1.1,1.55,x));
      float tear = crack(vec2(vRoad.x,mod(vRoad.y,5.)-2.5),6.);
      float trace = abs(x-2.2+.21*sin(vRoad.y*.8));
      float arrow = exp(-abs(vRoad.y-86.1+.96*abs(x-2.2))*14.);
      float tip = arrow*(1.-smoothstep(.47,.81,abs(x-2.2)));
      float glint = exp(-trace*3.)*exp(-abs(vRoad.y-uRoad.x-5.)*.75);
      c += smoothstep(71.,79.,uRoad.x)*mix(cold,warm,.71)*(tip*2.6+rim*(.32+1.6*tear)+.27*glint);
    }
    if (vRoad.y > ${ba - 3}.) {
      vec2 q = vRoad-vec2(0.,${ba + 4}.);
      float r = length(q);
      float ray = abs(cos(atan(q.y,q.x)*8.));
      float arc = abs(r-1.97-.15*ray);
      float ring = exp(-abs(r-2.38)*26.)+.86*exp(-arc*41.);
      float flare = smoothstep(105.,118.,uRoad.x);
      float star = pow(ray,37.)*exp(-abs(r-1.86)*2.7);
      float vein = crack(q,9.)*(.44+1.7*star);
      c += warm*flare*(ring+star+vein+.13*exp(-arc*3.));
    }
    float pulse = abs(dist-uRace.x);
    c += cold*(exp(-pulse*3.)*1.9+crack(vec2(vPoint.x,dist-44.),18.)*4.)*uRace.y;
    c += cold*(.016+.32*pow(vInfo.z,5.))*smoothstep(.0,.12,vInfo.y)*exp(-vInfo.y*3.);
    float red = 0.;
    if (uHunt.x<.5) {
      red = cut(vec2(vPoint.x-uSlash.x,dist-uSlash.y));
      red += cut(vec2(vPoint.x-uSlash.z,dist-uSlash.w));
    }
    float warning = exp(-abs(dist-uRoad.x)*.48);
    c += vec3(3.,.088,.028)*red*(.75+1.48*warning);
    gl_FragColor=vec4(c,1.);
    ${ie}
  }`
function Zm(/** @type {THREE.Scene} */ t, /** @type {THREE.WebGLRenderer} */ e, /** @type {ContractsTypes.ForgeUniforms} */ n, /** @type {PresentationTypes.Hall} */ a, /** @type {THREE.CubeTexture} */ i) {
  let group = new Group()
  t.add(group)
  let clock = {
      value: 0,
    },
    uniforms = {
      uPlayer: n.uPlayer,
      uCracks: /** @type {THREE.ShaderMaterial} */ (a.floor.material).uniforms.uCracks,
      uSky: {
        value: i,
      },
      uBreach: {
        value: new Vector3(),
      },
      uHunt: {
        value: new Vector4(),
      },
      uRoad: {
        value: new Vector3(),
      },
      uRace: {
        value: new Vector3(),
      },
      uSlash: {
        value: new Vector4(),
      },
    },
    mesh = l(group)
  function l(/** @type {THREE.Group} */ g) {
    let mesh2 = new Mesh(
      Nm(),
      new ShaderMaterial({
        vertexShader: Ym,
        fragmentShader: Xm,
        uniforms: {
          ...uniforms,
          textureMatrix: {
            value: new Matrix4(),
          },
        },
        defines: {
          STATIC_MIRROR: 1,
        },
        side: ze,
      }),
    )
    return ((mesh2.rotation.x = -Math.PI / 2), (mesh2.position.y = groundOffset), g.add(mesh2), mesh2)
  }
  let shader = {
      vertexShader: Ym,
      fragmentShader: Xm,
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
    },
    mesh2 = wr(mesh, {
      shader,
      uniforms,
      clock,
      rate: 1,
      width: 1152,
      height: 1152,
      clipBias: 3e-4,
    })(!!e.extensions.has('EXT_color_buffer_float'))
  ;((/** @type {THREE.Material} */ (mesh2.material).side = ze), (mesh2.renderOrder = -2))
  let geometry = mesh.geometry,
    /** @type {THREE.BufferGeometry|undefined} */
    h,
    uGallery = {
      value: 0,
    },
    mesh3 = new Mesh(
      new ur(2.55, 0.075, 80),
      new ShaderMaterial({
        uniforms: {
          uSky: {
            value: i,
          },
          uRoad: uniforms.uRoad,
          uGallery,
        },
        vertexShader: `
      varying vec3 vPoint;
      void main(){
        vPoint=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,
        fragmentShader: `
      uniform samplerCube uSky;
      uniform vec3 uRoad;
      uniform float uGallery;
      varying vec3 vPoint;
      void main(){
        vec3 eye=normalize(cameraPosition-vPoint);
        vec3 c=textureCube(uSky,reflect(-eye,vec3(0.,-1.,0.))).rgb;
        float f=pow(1.-abs(eye.y),5.);
        gl_FragColor=vec4(c*.28+vec3(.009,.017,.029)*(.6+f),.86*max(uGallery,uRoad.z)*(1.-smoothstep(${ba - 8}.,${ba}.,uRoad.x)));
        ${ie}
      }`,
        transparent: !0,
        depthWrite: !1,
      }),
    )
  ;(mesh3.position.set(-4.35, 5.69, 94), group.add(mesh3))
  let x = (/** @type {CrossingTypes.Traverse|null} */ g, /** @type {boolean} */ y) => {
    if (((group.visible = !!g && g.drop === 0 && g.launch < 0.35), !group.visible)) return
    clock.value++
    let w = /** @type {CrossingTypes.Traverse} */ (g).tier === 'hard'
    ;((mesh2.geometry = w ? (h ??= Nm(!0)) : geometry),
      (uGallery.value = w && /** @type {CrossingTypes.Traverse} */ (g).opening && !/** @type {CrossingTypes.Traverse} */ (g).opening.done ? /** @type {CrossingTypes.Traverse} */ (g).opening.boss.opacity : 0),
      (mesh3.visible = w ? /** @type {CrossingTypes.Traverse} */ (g).d < -35 : /** @type {CrossingTypes.Traverse} */ (g).reveal > 0 && /** @type {CrossingTypes.Traverse} */ (g).d < ba),
      mesh3.position.set(w ? -2.35 : -4.35, w ? 5.29 : 5.69, 194 - (w ? -39 : 100)))
    let /** @type {{x:number;at:number;resolved?:boolean;returnX?:number}|null|undefined} */ M = /** @type {CrossingTypes.Traverse} */ (g).cut ?? /** @type {CrossingTypes.Traverse} */ (g).threat,
      k = /** @type {CrossingTypes.Traverse} */ (g).threat ? /** @type {number} */ (/** @type {CrossingTypes.Traverse} */ (g).threat.remaining) / 1.36 : M ? (M.at - /** @type {CrossingTypes.Traverse} */ (g).d) / 10 : 0
    ;(uniforms.uHunt.value.set(+w, /** @type {CrossingTypes.Traverse} */ (g).radius ?? 15, k, y ? 0 : /** @type {CrossingTypes.Traverse} */ (g).clock),
      uniforms.uBreach.value.set(/** @type {CrossingTypes.Traverse} */ (g).breach?.x ?? 0, /** @type {CrossingTypes.Traverse} */ (g).breach?.d ?? -100, /** @type {CrossingTypes.Traverse} */ (g).breach ? /** @type {CrossingTypes.Traverse} */ (g).clock - /** @type {CrossingTypes.Traverse} */ (g).breach.at : 0),
      w
        ? uniforms.uSlash.value.set(M?.x ?? 0, M && !M.resolved ? M.at : -100, /** @type {CrossingTypes.Traverse} */ (g).threat ? 1.47 : 1.55, 0)
        : uniforms.uSlash.value.set(M?.x ?? 0, M?.at ?? -20, M?.returnX ?? 0, M?.returnX != null ? M.at + 6 : -20),
      uniforms.uRoad.value.set(/** @type {CrossingTypes.Traverse} */ (g).d, /** @type {CrossingTypes.Traverse} */ (g).front, /** @type {CrossingTypes.Traverse} */ (g).reveal),
      uniforms.uRace.value.set(
        (w ? -26 : 49) - 14 * /** @type {CrossingTypes.Traverse} */ (g).shattered,
        /** @type {CrossingTypes.Traverse} */ (g).shattered < 0 ? 0 : 1 - easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (g).shattered, 0.6, 1.6),
        +y,
      ))
  }
  return (
    (x.dispose = () => {
      ;(group.removeFromParent(),
        mesh2 !== mesh && (mesh2.dispose?.(), /** @type {THREE.Material} */ (mesh2.material)?.dispose?.()),
        mesh.material.dispose(),
        geometry.dispose(),
        h?.dispose(),
        mesh3.geometry.dispose(),
        mesh3.material.dispose())
    }),
    x
  )
}
var tw = `
  uniform float uTime;
  uniform float uInversion;
  uniform vec4 uTransit;
  ${oc}
  attribute vec4 path;
  varying vec3 vPoint;
  varying vec2 vSpark;

  mat2 turn(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }

  void main() {
    float seed = path.w;
    float age = fract(path.z + uTime*(.024+.048*seed));
    float a = path.x + uTime*(.008+.016*seed);
    float ascent = smoothstep(.02,.78,uInversion);
    float rise = (1.-ascent)*(9.+seed*12.);
    float r = path.y + .78*sin(seed*92.+uTime*.36);
    vec3 center = vec3(sin(a)*r, -14.+age*33.-rise, cos(a)*r);
    center += (uSource-center)*ascent*age*age*.62;
    float size = .011+.22*pow(seed,9.);
    float fade = smoothstep(.0,.15,min(age,1.-age))*ascent*(1.-uTransit.z);
    if (uDuel.x > 0.) {
      float pull = smoothstep(.08+.22*seed,.62+.22*seed,uDuel.y);
      vec3 anchor = vec3(sin(a)*r,0.,cos(a)*r);
      // Hide the angle seam where two streams part behind the camera.
      float opposite = -dot(normalize(anchor.xz),normalize(uSource.xz));
      fade *= 1.-smoothstep(.96,1.,opposite)*smoothstep(.0,.16,pull);
      center = toEclipse(center,anchor,pull,seed);
      size *= 1.+1.9*pull;
      fade *= (1.-smoothstep(.55,.84,uDuel.x))*(1.-pull*pull);
    }
    if (center.z > 0.) fade *= smoothstep(3.,5.,abs(center.x));
    vec3 p = position*vec3(.68,1.62,.21)*size*fade;
    p.xy = turn(33.*seed+uTime*(.16+seed*.64))*p.xy;
    p.yz = turn(path.z*46.+uTime*.52)*p.yz;
    p.xz = turn(a+seed*33.)*p.xz;
    vPoint = center+p;
    vSpark = vec2(seed,fade);
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  aw = `
  uniform samplerCube uSky;
  uniform vec3 uSource;
  varying vec3 vPoint;
  varying vec2 vSpark;
  void main() {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
    float glint = max(0.,dot(ray,normalize(uSource-vPoint)));
    float light = pow(abs(dot(n,normalize(vec3(.23,.72,.47)))),9.);
    vec3 ice = vec3(.5,.74,1.);
    vec3 gold = vec3(1.,.67,.34);
    vec3 c = ice*.008 + textureCube(uSky,ray).rgb*.72;
    c += mix(ice,gold,step(.68,fract(vSpark.x*47.)))*(.09+light*.79+3.1*pow(glint,14.));
    gl_FragColor = vec4(c*vSpark.y,1.);
    ${ie}
  }`
/** @param {THREE.ShaderMaterial} [a] */
function Jm(/** @type {THREE.Scene} */ t, /** @type {ContractsTypes.ForgeUniforms} */ e, /** @type {THREE.CubeTexture} */ n, a) {
  let i = seededRandom(33163),
    r = []
  for (let index = 0; index < 1080; index++) r.push(i() * Math.PI * 2, 15 + i() ** 2 * 25, i(), i())
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    s = [-0.94, -0.41, 0],
    c = [0.6, -0.78, 0],
    l = [0.21, 1, 0],
    u = [0.15, 0, 0.85]
  ;(instancedBufferGeometry.setAttribute(
    'position',
    new ce([...s, ...c, ...l, ...s, ...l, ...u, ...s, ...u, ...c, ...c, ...u, ...l], 3),
  ),
    instancedBufferGeometry.setAttribute('path', new InstancedBufferAttribute(new Float32Array(r), 4)),
    (instancedBufferGeometry.instanceCount = r.length / 4))
  let mesh = new Mesh(
    instancedBufferGeometry,
    a ??
      new ShaderMaterial({
        vertexShader: tw,
        fragmentShader: aw,
        side: ze,
        uniforms: {
          ...e,
          uSky: {
            value: n,
          },
        },
      }),
  )
  ;((mesh.name = 'Inverted glass'), (mesh.frustumCulled = !1), (mesh.visible = !1), t.add(mesh))
  let d = (/** @type {number} */ p, h = 0) => {
    mesh.visible = e.uInversion.value > 0.02 && h < 1
  }
  return (
    (d.dispose = () => {
      ;(mesh.removeFromParent(), instancedBufferGeometry.dispose(), mesh.material.dispose())
    }),
    d
  )
}

export { Om, qm, Um, Hm, Vm, Zm, Jm }
