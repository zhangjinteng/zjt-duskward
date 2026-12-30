/** @import * as Mo from './stage-types.ts' */
// 冲刺、突进和碎片飞溅。
/** @import * as THREE from 'three' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
import { a as ie, b as Kt, c as Ms } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  Gc as Vector2,
  Hd as ur,
  Ic as Vector3,
  Mc as Vector4,
  Qc as Matrix4,
  Sd as Aa,
  Tc as Group,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  i as fs,
  j as ze,
  m as Rt,
  nd as Mesh,
  sd as InstancedBufferAttribute,
  td as InstancedMesh,
} from '../../vendor/three-webgl.js'
import { Ye, to2, mirrorPaneCenter } from './mirror-panes.js'
import { $i, Pu, Pm, Tm } from './fracture-effects.js'

var Am = `
  uniform vec2 uExecution;
  vec3 gateTint(vec3 base, float t) {
    vec3 threat = mix(vec3(1.91,.12,.054),vec3(.19,.76,1.84),t);
    vec3 reversal = mix(vec3(2.56,.76,.068),vec3(2.,1.34,.45),t);
    return mix(base,mix(threat,reversal,uExecution.y),uExecution.x);
  }`,
  Cm = `
  ${Am}
  vec3 passage(vec3 base, vec2 p, float edge, float time) {
    float open = abs(vDoor);
    float exitLight = step(0.,vDoor);
    vec3 fire = mix(vec3(.09,.56,1.89),vec3(1.96,.46,.051),exitLight);
    fire = gateTint(fire,exitLight);
    vec3 white = mix(vec3(.59,.96,1.),vec3(1.,.89,.67),exitLight);
    vec2 h = vec2(p.x,(p.y+.65)*.49);
    float stream = time*(exitLight*2.-1.);
    float spread = max(.07,open);
    vec2 lens = vec2(h.x/spread,h.y);
    float angle = atan(lens.y,lens.x);
    float ripple = sin(5.*angle+stream*2.7)+.46*cos(13.*angle-stream*1.87);
    float width = length(lens)+ripple*.021;
    float d = (width-.88)*spread;
    float inside = 1.-smoothstep(-.025,.018,d);
    float flare = (1.-smoothstep(.87,1.09,abs(h.y)))*smoothstep(.0,.29,open);

    // Look down a receding throat. Each inner reflection moves farther
    // off axis as the player's camera passes the mouth of the gate.
    vec3 eye = normalize(cameraPosition-vPoint);
    vec2 side = normalize(vec2(vNormal.z,-vNormal.x)+vec2(.0001,0.));
    vec2 parallax = vec2(dot(eye.xz,side),eye.y);
    vec2 core = lens+parallax*.46*max(0.,.86-width);
    float r = length(core);
    float a = atan(core.y,core.x);
    float curl = a*3.-r*9.+stream*3.2;
    float depth = -log(max(.072,r));
    float eddy = depth*9.+stream*5.+.4*sin(5.*a-3.*depth+stream);
    float vein = pow(.5+.5*cos(eddy),14.);
    float fold = pow(.5+.5*cos(curl),4.);
    float falloff = smoothstep(.08,.76,r);
    float tunnel = (.018+.21*vein+.089*fold+.37*vein*fold)*falloff;
    float mist = exp(-abs(d)*7.);
    float lip = exp(-abs(d)*47.);
    float flash = pow(.5+.5*cos(angle*2.-stream*2.3),7.);
    float caustic = exp(-42.*abs(d-.089-.034*ripple))*(.14+.71*flash);
    float glint = pow(.5+.5*cos(7.*angle+stream*2.1),5.);
    base *= 1.-.98*flare*inside;
    base += fire*open*edge*.32;
    base += fire*flare*(tunnel*inside+mist*(.18+.14*glint+.39*flash)+caustic);
    base += white*flare*(lip*(.65+.5*glint+1.06*flash)+.29*caustic);
    return base;
  }`,
  v5 = `
  ${Am}
  uniform vec4 uEntry, uExit;
  uniform float uFlight, uTime;
  attribute vec4 spark;
  varying vec3 vColor;
  varying float vLight;
  varying vec3 vLens;
  void main() {
    vLens = vec3(0.);
    float seed = spark.x;
    float angle = spark.y;
    float wide = spark.z;
    float transfer = spark.w;
    vec3 p;
    float gold;
    if (transfer > 2.5) {
      // Three tapered strands braid between the two panes. Their head
      // follows the lens exactly, including the hold at either end.
      float head = mix(uFlight,clamp((uFlight-.12)*1.32,0.,1.),uExecution.x);
      float t = clamp(head-position.x*.47,0.,1.);
      float arc = 4.*t*(1.-t);
      float twist = angle+t*11.;
      float radius = (.05+position.x*.86)*arc;
      vec2 normal = normalize(uExit.zx-uEntry.zx)*vec2(-1.,1.);
      p = mix(uEntry.xyz,uExit.xyz,t);
      p.y += arc*mix(5.35,3.15,uExecution.x)+sin(twist)*radius;
      p.xz += normal*radius*cos(twist);
      vec4 eye = viewMatrix*vec4(p,1.);
      vec3 stepEye = mat3(viewMatrix)*(uExit.xyz-uEntry.xyz+
        vec3(0.,(1.-2.*t)*4.*mix(5.35,3.15,uExecution.x),0.));
      eye.xy += normalize(vec2(-stepEye.y,stepEye.x)+vec2(.0001,0.))*position.y*(.08+.15*seed);
      gl_Position = projectionMatrix*eye;
      vLens = vec3(position.xy,2.);
      vLight = arc*(1.-position.x)*smoothstep(0.,.22,1.-uFlight);
      vColor = gateTint(mix(vec3(.12,.59,1.93),vec3(1.8,.49,.11),t),t);
      if (cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vLens.xy = position.xy;
    if (transfer > .5) {
      // The handoff climbs above the combat area so it cannot be confused
      // with a ground warning, even between diametrically opposite panes.
      // A tight nucleus of facets leads a helix across the gap. The
      // camera follows the nucleus for the throw, never the trailing edge.
      float t = clamp((uFlight-.25*seed)*1.34,0.,1.);
      float flight = clamp((uFlight-.12)*1.32,0.,1.);
      // Echo the eclipse in a small moving lens facing the shared rig.
      if (transfer > 1.5 && uExecution.x > .5) {
        float peak = 4.*flight*(1.-flight);
        p = mix(uEntry.xyz,uExit.xyz,flight);
        p.y += peak*3.15;
        vec4 eye = viewMatrix*vec4(p,1.);
        int corner = gl_VertexID%6;
        vLens = vec3((corner==1 || corner==4 || corner==5) ? 1. : -1.,
          (corner==2 || corner==3 || corner==5) ? 1. : -1.,1.);
        eye.xy += vLens.xy*vec2(2.8,1.52);
        vLight = smoothstep(.0,.6,peak);
        vColor = mix(vec3(.21,.64,1.45),vec3(1.92,.67,.093),uExecution.y);
        gl_Position = projectionMatrix*eye;
        if (cameraPosition.y < 0. || vLight < .001) gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      float core = uExecution.x*step(seed,.45);
      float spread = .38+.68*wide;
      float tail = uExecution.x*(1.-core);
      t = mix(t,clamp(flight+.04-seed*.115,0.,1.),core);
      t = mix(t,clamp(flight-(seed-.65)*.98,0.,1.),tail);
      float arc = 4.*t*(1.-t);
      p = mix(uEntry.xyz,uExit.xyz,t);
      float height = mix(4.8+wide*1.25,3.15,uExecution.x);
      float corkscrew = angle+11.*t;
      p.y += arc*uExecution.x*spread*sin(corkscrew);
      p.y += arc*height;
      vec2 normal = normalize(uExit.zx-uEntry.zx)*vec2(-1.,1.);
      p.xz += arc*mix(vec2(cos(angle),sin(angle))*.89,normal*spread*cos(corkscrew),uExecution.x);
      vec3 tangent = normalize(uExit.xyz-uEntry.xyz+vec3(0.,(1.-2.*t)*4.*height,0.));
      p += position.x*tangent*(.07+arc*(.56+seed*.87))*(1.-.68*core);
      p.y += position.y*(.012+.024*wide + core*arc*(.024+.056*wide));
      p.xz += normal*core*arc*.045*position.y;
      gold = t;
      vLight = arc*(1.-uExecution.x*.38)*(1.-uExecution.x*smoothstep(.95,1.,uFlight));
    } else {
      float t = fract(uTime*(.85+.39*seed)+wide);
      gold = step(.5,seed);
      vec3 center = mix(uEntry.xyz,uExit.xyz,gold);
      vec3 n = normalize(vec3(-center.x,0.,-center.z));
      vec3 right = vec3(n.z,0.,-n.x);
      float radius = mix(1.-t,t,gold);
      float a = angle+2.*radius;
      float r = .35+radius*(.84+seed*.56);
      float glow = sin(t*3.14159);
      p = center + (r*cos(a)-position.x*sin(a)*.22)*right;
      p.y += r*sin(a)+position.x*cos(a)*.22+.061*position.y;
      p += n*(.08+.83*radius+.18*position.y);
      vLight = glow*mix(uEntry.w,uExit.w,gold);
    }
    vColor = gateTint(mix(vec3(.26,.74,1.41),vec3(1.67,.52,.14),gold),gold) + .24*wide;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    if (cameraPosition.y < 0. || vLight < .001) gl_Position = vec4(2.,2.,2.,1.);
  }`,
  g5 = `
  varying vec3 vColor;
  varying float vLight;
  varying vec3 vLens;
  void main() {
    if (vLens.z > 1.5) {
      float offset = abs(vLens.y);
      float strand = exp(-offset*17.);
      float glow = exp(-offset*3.);
      gl_FragColor = vec4(vColor*(.64+.73*strand)+vec3(.31)*strand,vLight*(.76*strand+.23*glow));
    } else if (vLens.z > .5) {
      vec2 p = vLens.xy*vec2(2.8,1.52);
      float r = length(p);
      float rim = abs(r-.31);
      float fringe = abs(length(p+vec2(.016,-.016))-.36);
      float crescent = 1.-smoothstep(-.32,.25,p.y+.34*p.x);
      float light = exp(-rim*8.)*(.19+.87*crescent)+exp(-rim*53.)*1.69;
      float streak = exp(-abs(p.y+.25)*45.-abs(p.x)*1.24);
      vec3 pearl = vec3(.39,.67,1.)*exp(-fringe*66.);
      float edge = (1.-smoothstep(.8,1.,max(abs(vLens.x),abs(vLens.y))));
      gl_FragColor = vec4(vColor*(light+streak)+vec3(.31)*light*light+pearl,vLight*edge);
    } else {
      float cut = exp(-abs(vLens.y)*9.);
      gl_FragColor = vec4(vColor*(.42+.57*cut)+vec3(.48)*cut,vLight*(.43+.44*cut));
    }
    ${ie}
  }`
function x5(/** @type {THREE.InstancedMesh} */ t, /** @type {PresentationTypes.Reflector['uniforms']} */ uniforms) {
  let n = [],
    a = [],
    i = seededRandom(673)
  for (let index = 0; index < 180; index++) {
    let c = i() * Math.PI * 2,
      l = i(),
      u = i()
    n.push(-0.91, 0, 0, 0.76, 0, 0, 0.22, -0.38, 0, 0.22, 0.41, 0, 0.76, 0, 0, -0.91, 0, 0)
    for (let index2 = 0; index2 < 6; index2++) a.push(l, c, u, index === 104 ? 2 : +(index >= 104))
  }
  for (let index3 = 0; index3 < 3; index3++)
    for (let index4 = 0; index4 < 32; index4++) {
      let l = index4 / 32,
        u = (index4 + 1) / 32
      n.push(l, -1, 0, u, -1, 0, l, 1, 0, l, 1, 0, u, -1, 0, u, 1, 0)
      for (let f = 0; f < 6; f++) a.push(index3 * 0.5, (index3 * Math.PI * 2) / 3, 0, 3)
    }
  let bufferGeometry = new BufferGeometry()
  ;(bufferGeometry.setAttribute('position', new ce(n, 3)), bufferGeometry.setAttribute('spark', new ce(a, 4)))
  let mesh = new Mesh(
    bufferGeometry,
    new ShaderMaterial({
      uniforms,
      vertexShader: v5,
      fragmentShader: g5,
      blending: Rt,
      transparent: !0,
      depthWrite: !1,
      side: ze,
      forceSinglePass: !0,
    }),
  )
  return ((mesh.name = 'Morrow \xB7 Mirror passage'), (mesh.visible = !1), (mesh.frustumCulled = !1), t.add(mesh), mesh)
}
function _m(/** @type {Mo.Glass} */ t) {
  let { uDoors, uTime, uExecution } = t.material.uniforms,
    vector4 = new Vector4(),
    vector42 = new Vector4(),
    uFlight = {
      value: 0,
    },
    mesh = x5(t, {
      uTime,
      uExecution,
      uEntry: {
        value: vector4,
      },
      uExit: {
        value: vector42,
      },
      uFlight,
    })
  function c(/** @type {number} */ f, /** @type {THREE.Vector4} */ d, /** @type {number} */ fraction, /** @type {number} */ h) {
    let { x: m, z: v } = mirrorPaneCenter(f),
      x = K.lerp(1, to2 / Math.hypot(m, v), fraction)
    ;(uDoors.value[f].set(fraction, h), d.set(m * x, 2, v * x, Math.abs(h)))
  }
  function l(/** @type {DuelTypes.Finish} */ { stage, progress, entry, exit, perfect, reversed }) {
    let smoothstep = K.smoothstep,
      g = stage === 'windup',
      y = stage === 'miss',
      w = stage === 'through',
      M = stage === 'exit',
      k = stage === 'recover',
      z = g ? smoothstep(progress, 0, 0.88) : y ? 1 - smoothstep(progress, 0, 1) : 1,
      P = M || k || (reversed && w) ? 0 : w ? 1 - smoothstep(progress, 0.12, 0.85) : z,
      b = k ? 1 - smoothstep(progress, 0, 0.6) : z,
      T = g || y ? 0.53 : stage === 'rush' ? 0.53 + 0.34 * progress : stage === 'clinch' ? 0.87 + 0.13 * progress : 1,
      C = w ? 0.33 + 0.67 * progress : M ? 1 - 0.58 * progress : k ? 0.42 : 0.33
    ;(uExecution.value.set(1, reversed || (stage === 'rush' && perfect) ? 1 : 0),
      c(entry.pane, vector4, P, -P * T),
      c(exit.pane, vector42, b, b * C),
      w && vector4.set(entry.x, 2, entry.z, P * T),
      (uFlight.value = w ? progress : M || k ? 1 : 0),
      !P && !b && (mesh.visible = !1))
  }
  let u = (/** @type {DuelTypes.Transit|null|undefined} */ f, /** @type {boolean} */ d, /** @type {DuelTypes.Finish|null|undefined} */ p) => {
    for (let b of uDoors.value) b.set(0, 0)
    if ((uExecution.value.set(0, 0), (mesh.visible = !!(f || p) && !d), p)) return l(p)
    if (!f) return
    let { stage, progress } = f,
      v = stage === 'run',
      x = stage === 'enter',
      g = stage === 'through',
      y = stage === 'exit',
      w = v ? K.smoothstep(progress, 0, 0.85) : 1,
      M = g ? 1 - K.smoothstep(progress, 0.3, 1) : v || x ? 1 : 0,
      k = stage === 'land' ? 1 - K.smoothstep(progress, 0, 1) : 1,
      z = v ? 0.7 : x ? 0.7 + 0.3 * progress : 1 - progress,
      P = v ? 0.25 : x ? 0.25 + 0.25 * progress : g ? 0.5 + 0.5 * progress : y ? 1 - 0.58 * progress : 0.42
    ;(c(f.entry, vector4, w * M, -w * M * z),
      c(f.exit, vector42, w * k, w * k * P),
      (uFlight.value = v ? 0 : x ? 0.22 * progress : g ? 0.22 + 0.62 * progress : y ? 0.84 + 0.16 * progress : 1))
  }
  return (
    (u.dispose = () => {
      ;(mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose())
    }),
    u
  )
}
var w5 = 12,
  y5 = 24,
  k5 = 24,
  Lm = 2 + w5,
  Cu = Lm + y5,
  Au = Cu + k5,
  M5 = `
  attribute vec4 shard;
  uniform vec3 uImage, uMark, uGhost;
  uniform vec2 uForward;
  uniform float uPressure, uImpact, uWake, uFloor, uFlash, uFade, uLock;
  varying vec3 vPoint;
  varying vec3 vCut;
  varying vec2 vGlint;
  varying float vIntensity, vIce;

  void main() {
    int id = gl_InstanceID;
    if (cameraPosition.y < 0. || (id < 2 && (uFlash == 0. || gl_VertexID >= 6))) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float side = float(id%2)*2.-1.;
    vec3 front = vec3(uForward.x,0.,uForward.y);
    vec3 right = vec3(front.z,0.,-front.x);
    vec3 up = vec3(0.,1.,0.);
    vGlint = vec2(2.);
    vIntensity = uFade;
    vIce = 0.;
    vCut = vec3(position.xy,shard.x);
    if (id < 2) {
      // A gold star at each shoulder on the first counter tick. The
      // clinch collapses both into a single spark at the point of contact.
      vGlint = vec2((gl_VertexID == 1 || gl_VertexID == 4 || gl_VertexID == 5) ? 1. : -1.,
                    (gl_VertexID == 2 || gl_VertexID == 3 || gl_VertexID == 5) ? 1. : -1.);
      vPoint = uPressure >= 0. ? uImage + front*.4 + up*1.38 + side*.65*right : uMark + up*1.15;
      vec4 eye = viewMatrix*vec4(vPoint,1.);
      eye.xy += vGlint*vec2(1.47,.58);
      vIntensity *= uFlash;
      gl_Position = projectionMatrix*eye;
      return;
    }

    float seed = shard.x;
    float angle = shard.y;
    float width = shard.z;
    float along = shard.w;
    float t = position.x;
    float tip = 1.-abs(2.*t-1.);
    float bevel = (.08+.92*sqrt(tip))*(1.16-.56*t);
    vec3 p;
    if (uPressure >= 0. && id < ${Cu}) {
      // Broken lenses turn edge-on and close around the shoulder line as
      // the mark settles. Small outer crescents cross the inner ones in depth.
      float close = smoothstep(.55,1.,uPressure);
      float open = sin(3.14159*uPressure);
      float outer = step(4.,along);
      float loose = step(float(${Lm}),float(id));
      float a = mix(-1.13+.544*along+.523*t,-.99+(along-4.)*.88+.80*t,outer);
      a = mix(a,-1.19+2.48*seed+.16*t,loose);
      a += (1.-2.*outer)*(.39*uPressure-.16)+.18*open*loose;
      vec3 axis = side*right*cos(a)+up*sin(a);
      float s = mix(.91+.13*open,.66,close)+.23*outer+.29*loose*width+.15*uFlash;
      float span = (.038+.052*width)*(1.-.63*outer)*(1.-.75*loose)*bevel;
      float lean = mix(-.44,.43,close) + .22*outer + .31*(width-.5);
      float distanceOut = s + position.y*span + .026*cos(a*3.);
      p = uImage + up*1.22 + axis*distanceOut;
      p += front*(lean+.33*sin(a*2.+outer*2.)+.39*loose*seed+span*position.z);
      vIntensity *= (1.-.28*loose)*(.82+.18*uLock);
    } else {
      // Facets freed from the arcs tumble independently in the wake.
      vec3 axis = right*cos(angle)+up*sin(angle);
      vec3 crosswise = -right*sin(angle)+up*cos(angle);
      float size = .046+.15*seed*seed;
      float x = (2.*t-1.)*size;
      float y = position.y*.24*size*bevel, z = position.z*.18*size*bevel;
      if (uPressure >= 0.) {
        // Nightmare's discarded lock loses its perimeter immediately.
        // Only cold splinters remain, even if both positions coincide.
        float age = smoothstep(.27,1.,uPressure);
        float a = angle+age*.26;
        vec3 outward = vec3(cos(a),0.,sin(a));
        vec3 tangent = vec3(-outward.z,0.,outward.x);
        p = uGhost + outward*(.31+.64*seed+.43*age+x) + tangent*y;
        p.y += .055+.17*age+width*.34*age+z+.52*x;
        vIce = 1.;
        vIntensity *= (.88-.54*age)*(1.-.58*uLock);
      } else if (uImpact >= 0.) {
        float travel = 1.-exp(-3.4*uImpact);
        float r = (.58+width*1.16)*travel;
        p = uMark + up*(1.17-.64*uImpact*uImpact);
        p += axis*(r+x) + front*((.48*seed-.24)*travel+z) + crosswise*y;
      } else if (uFloor >= 0.) {
        float d = (.42+1.68*width)*uFloor;
        p = uMark + right*(d*side+z) - front*(d+x);
        p.y += .08 + uFloor*(.71+1.96*seed-3.1*uFloor) + y;
      } else {
        float age = fract(seed+uWake*1.45);
        float spread = .37+age*(.23+.51*width);
        p = uMark + up*.83 - front*(.13+2.31*age+x*2.4);
        p += axis*(spread+y) + crosswise*z;
        vIntensity *= 1.-smoothstep(.36,1.,age);
      }
    }
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  b5 = `
  uniform vec3 uColor;
  uniform samplerCube uSky;
  uniform float uPressure, uFlash, uLock;
  varying vec3 vPoint, vCut;
  varying vec2 vGlint;
  varying float vIntensity, vIce;
  void main() {
    if (vPoint.y < .01) discard;
    if (vGlint.x < 1.5) {
      vec2 p = abs(vGlint);
      float halo = exp(-length(p*vec2(1.8,1.))*4.);
      float streak = exp(-p.x*2.6-p.y*37.) + .69*exp(-p.x*59.-p.y*4.);
      float star = streak + .48*halo;
      gl_FragColor = vec4(uColor*star + vec3(1.6)*star*star,vIntensity*min(1.,star*1.26));
    } else {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = pow(max(0.,dot(ray,normalize(vec3(-.34,.52,.72)))),12.);
      float band = exp(-abs(ray.y+.08)*9.);
      float cut = abs(vCut.y);
      float aa = min(.45,fwidth(cut)*.72);
      float rim = smoothstep(.87-aa,1.,cut);
      float spine = 1.-smoothstep(.0,.062+aa,cut);
      float fire = exp(-11.*abs(vCut.x-(1.65*uPressure-.4+.23*vCut.z)));
      float facet = sin(3.14159*vCut.x);
      float polish = .34+.66*facet*facet;
      vec3 tint = mix(uColor,vec3(.35,.69,1.),vIce);
      vec3 col = textureCube(uSky,ray).rgb*.71;
      col += tint*(.041+.091*band+.19*fire+.093*uFlash+.032*uLock);
      col += tint*(rim+.46*spine)*(.6+.51*fire+.78*uFlash+.22*uLock)*polish;
      col += vec3(.69,.83,1.)*(.21*band+.94*glint+.38*fire*rim);
      gl_FragColor = vec4(col,vIntensity);
    }
    ${ie}
  }`
function z5() {
  let t = []
  for (let index = 0; index < 8; index++) {
    let n = index / 8,
      a = (index + 1) / 8
    for (let i of [-1, 1]) t.push(n, i, 0, a, i, 0, n, 0, 0.74, n, 0, 0.74, a, i, 0, a, 0, 0.74)
  }
  return new ce(t, 3)
}
function Rm(/** @type {Mo.Glass} */ t) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  instancedBufferGeometry.setAttribute('position', z5())
  let n = seededRandom(4296),
    instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(Au * 4), 4)
  for (let index = 0; index < Au; index++) instancedBufferAttribute.setXYZW(index, n(), index * 2.39996, n(), Math.floor((index - 2) / 2))
  instancedBufferGeometry.setAttribute('shard', instancedBufferAttribute)
  let { uImage, uSky } = t.material.uniforms,
    uniforms = {
      uImage,
      uSky,
      uMark: {
        value: new Vector3(),
      },
      uGhost: {
        value: new Vector3(),
      },
      uForward: {
        value: new Vector2(),
      },
      uColor: {
        value: new Vector3(),
      },
      uPressure: {
        value: 0,
      },
      uImpact: {
        value: 0,
      },
      uWake: {
        value: 0,
      },
      uFloor: {
        value: 0,
      },
      uFlash: {
        value: 0,
      },
      uFade: {
        value: 0,
      },
      uLock: {
        value: 0,
      },
    },
    mesh = new Mesh(
      instancedBufferGeometry,
      new ShaderMaterial({
        uniforms,
        vertexShader: M5,
        fragmentShader: b5,
        depthWrite: !1,
        transparent: !0,
        side: ze,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = 'Morrow \xB7 Mirror Execution'),
    (mesh.visible = mesh.frustumCulled = !1),
    (mesh.renderOrder = 4),
    t.add(mesh))
  let c = (/** @type {DuelTypes.Finish|null|undefined} */ l, /** @type {boolean} */ u) => {
    let stage = l?.stage,
      d = stage === 'rush',
      p = d || stage === 'windup',
      h = stage === 'clinch',
      m = stage === 'recover',
      v = stage === 'launch' || stage === 'exit'
    if (((mesh.visible = p || (!u && (h || v || m))), !mesh.visible)) return
    let { mark, progress, reversed, ghost } = /** @type {DuelTypes.Finish} */ (l),
      { uPressure, uImpact, uWake, uFloor, uFlash, uFade, uColor, uForward } = uniforms,
      smoothstep = K.smoothstep
    ;((uPressure.value = p ? (u ? 0.55 : d ? 0.56 + 0.44 * progress : 0.56 * progress) : -1),
      (uImpact.value = h ? progress : -1),
      (uWake.value = v ? progress : -1),
      (uFloor.value = m ? progress * 2.8 : -1))
    let L = d && /** @type {DuelTypes.Finish} */ (l).perfect
    if (
      ((uFlash.value = L ? 1 : h ? 0.71 * (1 - smoothstep(progress, 0.04, 0.45)) : 0),
      (uFade.value = p
        ? d
          ? 1
          : smoothstep(progress, 0, 0.31)
        : m
          ? 1 - smoothstep(uFloor.value, 0.16, 1)
          : h
            ? 1 - smoothstep(progress, 0.34, 1)
            : smoothstep(progress, 0, 0.16) * (1 - smoothstep(progress, 0.82, 1))),
      !uFade.value)
    ) {
      mesh.visible = !1
      return
    }
    ;((instancedBufferGeometry.instanceCount = p && !ghost ? Cu : Au),
      uniforms.uGhost.value.set(ghost?.x ?? 0, ghost?.y ?? 0, ghost?.z ?? 0),
      (uniforms.uLock.value = p && /** @type {DuelTypes.Finish} */ (l).locked ? 1 : 0),
      uniforms.uMark.value.set(mark.x, mark.y ?? 0, mark.z),
      reversed || L
        ? uColor.value.set(2.7, 1.02, 0.096)
        : p || h
          ? uColor.value.set(1.98, 0.064, 0.031)
          : uColor.value.set(0.23, 0.68, 1.64))
    let angle = p ? /** @type {DuelTypes.Finish} */ (l).yaw : h ? /** @type {DuelTypes.Finish} */ (l).leadYaw : stage === 'launch' ? /** @type {DuelTypes.Finish} */ (l).launchYaw : /** @type {DuelTypes.Finish} */ (l).outYaw
    uForward.value.set(Math.sin(angle), Math.cos(angle))
  }
  return (
    (c.dispose = () => {
      ;(mesh.removeFromParent(), instancedBufferGeometry.dispose(), mesh.material.dispose())
    }),
    c
  )
}
var oc = `
  uniform vec4 uDuel;
  uniform vec3 uSource;
  vec3 toEclipse(vec3 p, vec3 anchor, float t, float seed) {
    vec2 a = normalize(anchor.xz);
    vec2 b = normalize(uSource.xz);
    float arc = atan(a.y*b.x-a.x*b.y,dot(a,b));
    float bend = t*(1.-t);
    float angle = arc*t + bend*(1.5+seed*1.4);
    float radius = mix(length(anchor.xz),length(uSource.xz),t)+bend*21.;
    vec2 side = mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*a;
    float y = mix(anchor.y,uSource.y,t)+bend*(seed*32.-9.);
    return vec3(side.x*radius,y,side.y*radius)+(p-anchor)*(1.-t);
  }
`
function S5() {
  let /** @type {number[]} */ t = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    a = seededRandom(1879),
    i = [-0.48, -2.65],
    r = [0.48, -2.65],
    o = [-1.11, -2.32],
    s = [1.11, -2.36],
    c = [-1.22, 1.85],
    l = [1.22, 1.85],
    u = [-0.15, 2.65],
    f = [0.15, 2.65],
    d = (/** @type {number[]} */ [g, y], /** @type {number[]} */ [w, M], /** @type {number} */ k) => [g + k * (w - g), y + k * (M - y)],
    p = [-0.24, 0.27],
    /** @type {[number[],number,...number[][]][]} */
    h = [
      [d(i, r, 0.76), 0.36, r, s],
      [d(s, l, 0.16), 0.72],
      [d(s, l, 0.52), 0.19],
      [d(s, l, 0.66), 0.53, l],
      [f, 0.16],
      [d(f, u, 0.69), 0.42, u],
      [c, 0.79],
      [d(c, o, 0.36), 0.3],
      [d(c, o, 0.59), 0.67],
      [d(c, o, 0.76), 0.17, o, i],
    ],
    m = h.map(([g, y]) => d(p, g, y))
  function v(/** @type {number[][]} */ g, /** @type {boolean} */ y) {
    let w = a(),
      M = [0, 1].map((k) => g.reduce((z, P) => z + P[k], 0) / g.length)
    for (let index = 0; index < g.length; index++) {
      let L = function (/** @type {number[]} */ A, /** @type {number} */ R, /** @type {number} */ F, /** @type {number} */ D) {
          ;(t.push(...A, R * 0.052), e.push(...M, w), n.push(F, D, T / magnitude, -b / magnitude))
        },
        z = g[index],
        P = g[(index + 1) % g.length],
        b = P[0] - z[0],
        T = P[1] - z[1],
        magnitude = Math.hypot(b, T),
        S = (b * (M[1] - z[1]) - T * (M[0] - z[0])) / magnitude,
        _ = Number(y && index > 0 && index < g.length - 2)
      for (let A of [1, -1]) (L(M, A, S, _), L(A > 0 ? z : P, A, 0, _), L(A > 0 ? P : z, A, 0, _))
      ;(L(z, 1, 0, 2 + _),
        L(z, -1, 0, 2 + _),
        L(P, -1, 0, 2 + _),
        L(P, -1, 0, 2 + _),
        L(P, 1, 0, 2 + _),
        L(z, 1, 0, 2 + _))
    }
  }
  h.forEach(([g, , ...y], index) => {
    let M = (index + 1) % h.length
    ;(v([p, m[index], m[M]], !1), v([m[index], g, ...y, h[M][0], m[M]], !0))
  })
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(t, 3)),
    bufferGeometry.setAttribute('piece', new ce(e, 3)),
    bufferGeometry.setAttribute('cut', new ce(n, 4)),
    bufferGeometry.computeVertexNormals(),
    bufferGeometry
  )
}
var Dm = `
  varying vec2 vFracture;
  varying vec3 vPoint;
  varying vec3 vNormal;
  varying vec3 vBevel;
  varying vec2 vCut;
  varying vec3 vTile;
  varying vec4 vGlass;
  varying vec4 vSeal;
  varying float vDoor;
`,
  P5 = `
  ${Dm}
  ${oc}
  uniform float uTime, uReduced;
  uniform float uInversion;
  uniform float uPaneBreak[${Ye}];
  uniform vec4 uSeals[${Ye}];
  uniform vec2 uDoors[${Ye}];
  uniform float uPhase;
  attribute vec3 piece;
  attribute vec4 cut;

  mat2 turn(float a) {
    return mat2(cos(a),-sin(a),sin(a),cos(a));
  }

  void main() {
    float id = float(gl_InstanceID);
    float burst = uPaneBreak[gl_InstanceID];
    vFracture = vec2(max(uInversion,burst),
      smoothstep(0.,.04,burst)*(1.-smoothstep(.06,.32,burst)));
    vSeal = uSeals[gl_InstanceID];
    vDoor = uDoors[gl_InstanceID].y;
    vec3 origin = instanceMatrix[3].xyz;
    // Never paint an upside-down copy of a mirror into the floor.
    vec2 toEye = cameraPosition.xz-origin.xz;
    float front = dot(toEye,instanceMatrix[2].xz);
    if (cameraPosition.y < 0. || (front < .08 && length(toEye)<7. && cameraPosition.y<8.5 && vFracture.x < .11)
        || (cut.y == 2. && vFracture.x == 0.)) {
      gl_Position = vec4(0.,0.,2.,1.);
      return;
    }
    float study = smoothstep(.03+.052*id,.36+.065*id,uPhase);
    float flip = mod(id,2.)*2.-1.;
    vec3 p = position;
    // Vary the actual point of impact on every pane. Coincident vertices
    // receive the same displacement, including both sides of an internal cut.
    vec2 shift = vec2(.39*sin(id*3.83),1.13*cos(id*4.16));
    vec2 shape = max(vec2(0.),1.-abs(p.xy)/vec2(1.10,2.1));
    p.xy += shift*(shape.x*shape.y);
    p.x *= flip;
    vTile = vec3(vec2(.5) + p.xy / vec2(${-2 * $i.halfWidth},${2 * $i.halfHeight}),id);
    p.x *= flip;
    vec3 n = normal;
    vec3 b = vec3(cut.zw,0.);
    float seed = fract(piece.z + id*.381966);
    float drift = uTime*(.32+.28*seed) + seed*39.;
    float release = smoothstep(.0,.48+.37*seed,vFracture.x);
    // Inversion lifts all the glass together. Only surviving memories
    // regroup at their original sites. A firing pane draws its cuts tight.
    float cluster = step(.5,abs(vSeal.x))*smoothstep(.54,.99,uInversion);
    float charge = mix(abs(vSeal.w),.48,uReduced);
    release = mix(release,.16-.135*charge,cluster);
    if (release > 0.) {
      float rise = .5+.5*sin(2.34*id-2.18);
      mat2 tip = turn(release*(.56*cos(drift)+.94*(seed-.5)));
      mat2 spin = turn(release*(.62*sin(drift)+.82*cos(seed*23.)));
      mat2 roll = turn(release*(.32*sin(drift*.73)+.34*sin(seed*26.)));
      p.xy -= piece.xy;
      p.xy *= 1.-cluster*(.18-.13*charge);
      p.yz = tip*p.yz;
      p.xz = spin*p.xz;
      p.xy = roll*p.xy;
      n.yz = tip*n.yz;
      n.xz = spin*n.xz;
      n.xy = roll*n.xy;
      b.yz = tip*b.yz;
      b.xz = spin*b.xz;
      b.xy = roll*b.xy;
      p.xy += piece.xy*(1.+vec2(.84+.32*cos(id*2.1),.25+.52*rise)*release);
      p.xz += piece.y*release*vec2(.26*sin(id*2.9),.43*cos(id*2.4));
      p += release*vec3(.19*sin(drift)+.41*sin(seed*13.),
        (1.-cluster)*(1.3+3.74*rise)+5.38*(seed-.5)+.47*cos(drift),
        -.73+1.4*sin(seed*31.4)+.72*sin(drift*.61));
    }
    p.x *= flip;
    n.x *= flip;
    b.x *= flip;
    p.z -= 5.9*release*(1.-cluster) + .25*cluster;
    p.y += release*release*(.82+3.8*seed);
    p.x += 2.1*release*release*sin(7.8*id+seed*5.4);
    vPoint = (instanceMatrix*vec4(p,1.)).xyz;
    if (uDuel.y > 0.) {
      // Every vertex on a shard follows the same orbit. The seals remain
      // intact in combat memory, even as the last marked panes splinter.
      float pull = smoothstep(.04+seed*.19,.59+.17*seed,uDuel.y);
      vPoint = toEclipse(vPoint,origin,pull,seed);
      vFracture.y += smoothstep(.0,.04,pull)*(1.-smoothstep(.04,.26,pull))*.44;
    }
    vNormal = mat3(instanceMatrix)*n;
    vBevel = mat3(instanceMatrix)*b;
    vCut = cut.xy;
    float lane = position.x*flip-.53*position.y+.73*sin(uTime*.4+id);
    vGlass = vec4(study,seed,front,lane);
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,
  T5 = `
  ${Dm}
  uniform float uTime, uReduced;
  ${Tm}
  ${Cm}
  uniform samplerCube uSky;
  uniform sampler2D uReflections;
  uniform vec2 uMemory, uCall, uReply;
  uniform vec3 uVision;
  uniform vec4 uBlades;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  uniform float uPhase;
  uniform vec3 uSource;
  const vec3 silver = vec3(.57,.77,1.);
  const vec3 pearl = vec3(1.,.88,.71);
  const vec3 crimson = vec3(1.,.057,.031);
  void main() {
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 light = normalize(uSource-vPoint);
    vec3 ray = reflect(-eye,n);
    float shine = max(0.,dot(ray,light));
    float fresnel = pow(clamp(1.-abs(dot(eye,n)),0.,1.),3.);
    float study = vGlass.x;
    float seed = vGlass.y;
    float watch = study*(1.-vFracture.x);
    float blur = max(.002,fwidth(vCut.x));
    float outer = mod(floor(vCut.y+.5),2.);
    float rim = 1.-smoothstep(.006,.016+blur*.62,vCut.x);
    float facet = 1.-smoothstep(.024,.041+blur*.55,vCut.x);
    float seam = 1.-smoothstep(.0,.004+blur*.53,vCut.x);
    float veil = exp(-abs(vGlass.w)*2.);
    float glint = pow(max(0.,dot(ray,normalize(vec3(-.41,.84,-.37)))),12.);
    vec3 c = textureCube(uSky,ray).rgb*.61;
    float id = vTile.z;
    if (vFracture.x < .11 && abs(vGlass.z) > .08 && vCut.y < 1.5) {
      vec2 cell = vec2(mod(id,4.),floor(id*.25));
      vec2 uv = clamp(vTile.xy,vec2(.001),vec2(.999));
      if (vGlass.z < 0.) uv.x = 1.-uv.x;
      vec3 reflection = texture2D(uReflections,(cell+uv)/vec2(4.,2.)).rgb;
      c = mix(reflection*vec3(.88,.95,1.),c,smoothstep(0.,.11,vFracture.x));
    }
    c += silver*(.002+.028*fresnel+.022*glint+.08*pow(shine,24.));
    c += silver*(1.-vFracture.x)*(.009*veil+.033*exp(-16.*abs(vGlass.w-.13)));
    float polish = .58+.42*sin(vTile.y*6.+id*7.);
    vec3 bevel = normalize(vBevel+.82*n);
    float face = abs(dot(bevel,light));
    float catchLight = pow(face,6.)+.41*pow(abs(bevel.y),4.);
    float edge = mix(study*seam,rim,outer);
    if (vCut.y>1.5) {
      c *= .31;
      edge = .52;
    }
    float reflection = .06*outer+(.12+.44*catchLight+.31*veil)*polish;
    // A narrow bevel catches a different angle of the sky than the pane.
    vec3 bevelRay = reflect(-eye,bevel);
    float highlight = pow(max(dot(bevelRay,light),0.),8.);
    vec3 metal = textureCube(uSky,bevelRay).rgb + pearl*(.012+.42*highlight+.17*catchLight);
    c = mix(c,metal,outer*facet*(1.-vFracture.x)*.86);
    c += silver*edge*reflection*(1.-vFracture.x);
    float wave = exp(-abs(uPhase-.24-id*.071-length(vTile.xy-.5)*.33)*21.);
    float spark = .5+.5*sin(11.*id+31.*vTile.x+vTile.y*23.);
    c += crimson*watch*(1.-outer)*seam*(.036+.27*seed+1.5*wave)*(.26+.74*spark);
    c += vec3(1.,.57,.32)*wave*(.042+edge*.56);
    float horizon = exp(-abs(ray.y+.07)*5.);
    float caustic = pow(shine,8.);
    float blue = (.024*abs(n.y)+.19*horizon+.16*glint)*(.21+.79*seed);
    vec3 glass = vec3(.36,.59,.97)*blue;
    glass += pearl*(.22*caustic+2.*pow(shine,32.));
    float cutShine = .015+.028*seed+.55*catchLight+.22*caustic;
    glass += edge*mix(silver,pearl,smoothstep(.68,.97,face))*cutShine;
    // The shards catch the turning sky as they leave the glass.
    c += vFracture.x*(glass + silver*(.011+.017*abs(n.y)));
    c += vFracture.x*vec3(.96,.36,.11)*pow(max(0.,dot(ray,light)),6.)*.64;
    // A broken prediction lights the cuts on this pane alone.
    c += pearl*vFracture.y*(.08+edge*(1.35+.91*seed));
    float chosen = (1.-step(.5,abs(uMemory.x-id)))*uMemory.y;
    float theft = (1.-step(.5,abs(uBlades.z-id)));
    // Separate the projected pose from the reflected lines behind it.
    c *= 1.-.48*theft;
    chosen *= 1.-.71*theft;
    c += mix(silver,vec3(1.,.5,.12),smoothstep(.5,.85,uMemory.y))*chosen*
      (1.94*rim+.24*seam+.035+.24*exp(-8.*abs(vCut.x)));
    vec2 local = (vTile.xy-.5)*vec2(${-2 * $i.halfWidth},${2 * $i.halfHeight});
    if (abs(vSeal.x)>.5 && vCut.y<1.5) c = inscribe(c,local,edge*(1.-.86*theft),seam,uReduced);
    // A single silver wave climbing from the foot of the answering glass.
    // Under reduced motion only the existing bevel catches the return.
    if (abs(id-uReply.x)<.5) {
      float d = length(local+vec2(0.,2.55));
      float pulse = exp(-abs(d-9.*uReply.y)*7.);
      float glow = 1.-smoothstep(.04,.46,uReply.y);
      c += vec3(.39,.75,1.12)*glow*(edge*.62+(1.-uReduced)*pulse*(.24+edge));
    }
    if (abs(vDoor)>.001) c = passage(c,local,edge,uTime*(1.-uReduced));
    if (abs(id-uCall.x)<.5 && uCall.y<1.) {
      vec2 h = abs(vTile.xy-.5);
      float fold = 1.32*uCall.y - h.y*1.75 - h.x*.39;
      if (fold < 0.) discard;
      c += vec3(2.6,1.17,.43)*exp(-21.*fold);
    }
    if (uBlades.w > 0.) {
      vec3 source = 1.-step(vec3(.5),abs(uBlades.xyz-id));
      vec3 flame = source.x*vec3(1.8,.71,.105)+source.y*vec3(.125,.86,1.76)+source.z*vec3(1.72,.033,.092);
      vec2 p = vTile.xy-.5;
      float sweep = exp(-26.*abs(p.y+.72-uBlades.w*1.45));
      float fold = exp(-abs(p.x)*(12.+42.*uBlades.w));
      float border = smoothstep(.43,.49,max(abs(p.x),abs(p.y)));
      c += flame*(rim*(.19+.75*border)+.15*fold+.27*sweep*(1.-uReduced))*uBlades.w;
    }
    if (uVision.z > 0.) {
      float bright = 1.-step(.5,abs(uVision.x-id));
      float falsehood = 1.-step(.5,abs(uVision.y-id));
      vec2 p = vTile.xy-.5;
      // A broken cathedral, briefly glimpsed in the reflection. The
      // impostor splits towards both jambs instead of a single spire.
      float x = abs(p.x);
      float h = clamp(.7-x*1.31,0.,.7);
      float tower = floor(18.*x);
      float skyline = h*(.24+.62*fract(sin(id+15.77*tower)*73.))+ .04;
      float ruins = smoothstep(skyline-.006,skyline+.008,vTile.y);
      float cut = abs(x-.34*falsehood*(.5-p.y));
      float arc = exp(-17.*abs(length(p*vec2(1.,1.7))-.32));
      float dust = pow(.5+.5*cos(62.*p.x+7.*p.y),12.);
      vec3 light = mix(pearl*vec3(1.,.75,.32),crimson,falsehood);
      float flame = (.34*arc+.44*exp(-cut*17.)+.11*dust)*ruins;
      vec3 broken = c*.19+silver*.036*ruins+light*(flame+.42*rim+.084*edge);
      c = mix(c,broken,uVision.z*(.24+.76*(bright+falsehood)));
      c += light*(bright+falsehood)*uVision.z*(.51*rim+.38*arc+exp(-cut*90.));
    }
    c *= 1.-smoothstep(.33,.76,uDuel.x);
    gl_FragColor = vec4(c*(1.-uTransit.z),1.);
    ${ie}
  }`
function Fm(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ angle) {
  let sine = Math.sin(angle),
    cosine = Math.cos(angle)
  return Math.atan2((position.x - e) * cosine - (position.z - n) * sine, Math.max(0.2, (position.x - e) * sine + (position.z - n) * cosine))
}
function Im(/** @type {THREE.Scene} */ t, /** @type {Mo.Uniforms} */ e, /** @type {THREE.CubeTexture} */ n) {
  let float32Array = new Float32Array(Ye),
    material = /** @type {(scene:THREE.Scene)=>ReturnType<typeof Pm>} */ (Pm)(t),
    vector2 = new Vector2(-1, 0),
    /** @type {Mo.Pane|undefined} */
    position,
    /** @type {Mo.ActiveBlades|null|undefined} */
    s,
    c = Array.from(
      {
        length: Ye,
      },
      () => new Vector2(),
    ),
    shaderMaterial = new ShaderMaterial({
      vertexShader: P5,
      fragmentShader: T5,
      side: ze,
      uniforms: {
        ...e,
        ...material.uniforms,
        uCall: {
          value: vector2,
        },
        uBlades: {
          value: new Vector4(-1, -1, -1, 0),
        },
        uReply: {
          value: new Vector2(-1, 0),
        },
        uVision: {
          value: new Vector3(-1, -1, 0),
        },
        uMemory: {
          value: new Vector2(-1, 0),
        },
        uSky: {
          value: n,
        },
        uReflections: {
          value: null,
        },
        uPaneBreak: {
          value: float32Array,
        },
        uDoors: {
          value: c,
        },
        uReduced: {
          value: 0,
        },
        uExecution: {
          value: new Vector2(),
        },
      },
    }),
    instancedMesh = new InstancedMesh(S5(), shaderMaterial, Ye),
    f = _m(instancedMesh),
    d = Rm(instancedMesh),
    matrix4 = new Matrix4()
  /** @param {IdleTypes.PlanarPoint} [position2] @param {THREE.Camera} [z] */
  function h(/** @type {number} */ w, /** @type {number} */ M, position2, z) {
    let P = K.smoothstep(M, 0.24, 0.91)
    for (let index = 0; index < Ye; index++) {
      if (float32Array[index] > 0) continue
      if (position?.pane === index) {
        ;(matrix4.makeRotationY(position.yaw), matrix4.setPosition(position.x, 2.86, position.z), instancedMesh.setMatrixAt(index, matrix4))
        continue
      }
      let position3 = mirrorPaneCenter(index),
        sine = Math.sin(Math.PI * K.smoothstep(M, 0.08 + 0.025 * index, 0.77 + 0.025 * index)),
        magnitude = Math.hypot(position3.x, position3.z),
        _ = K.lerp(magnitude + sine * 1.65, to2, c[index].x),
        L = (position3.x * _) / magnitude,
        A = (position3.z * _) / magnitude,
        yaw = position3.yaw,
        from = 2.86 + sine * (1.65 + 0.39 * (index % 3))
      if (z) {
        let angle = w * 0.42 + index * 2.39
        from += 0.058 * Math.sin(angle) + 0.081 * Math.sin(index * 4.14) + P * 0.091
        let G = position2 && Math.hypot(position2.x, position2.z) < 38,
          to3 = G ? 0.5 * (Fm(/** @type {IdleTypes.PlanarPoint} */ (position2), L, A, yaw) + Fm(z.position, L, A, yaw)) : 0,
          Z = K.smoothstep(M, 0.12 + index * 0.067, 0.48 + index * 0.067),
          fraction = (G && (index === 3 || index === 4) ? 1 : Z) * (1 - K.smoothstep(M, 1.19, 1.53)),
          Y = 0.23 * Math.sin(Math.PI * Z) * (index % 2 ? 1 : -1)
        yaw += K.lerp(0.22 * Math.sin(index * 4.73) + 0.06 * Math.sin(angle), to3, fraction) + Y
      }
      ;((yaw = K.lerp(yaw, position3.yaw, c[index].x)), (from = K.lerp(from, 2.65, c[index].x)))
      let D = s?.lanes.find((lane) => lane.pane === index && !lane.broken)
      if (D) {
        let angle2 = D.yaw - yaw,
          G = shaderMaterial.uniforms.uReduced.value || K.smoothstep(/** @type {Mo.ActiveBlades} */ (s).time, 0, 0.45)
        yaw += Math.atan2(Math.sin(angle2), Math.cos(angle2)) * G
      }
      ;(matrix4.makeRotationY(yaw), matrix4.setPosition(L, from, A), instancedMesh.setMatrixAt(index, matrix4))
    }
    instancedMesh.instanceMatrix.needsUpdate = !0
  }
  ;(h(0, 0), (instancedMesh.name = 'Morrow \xB7 Eight mirrors'), (instancedMesh.frustumCulled = !1), t.add(instancedMesh))
  function m(/** @type {THREE.Camera} */ w, /** @type {number} */ M) {
    if (M === void 0) {
      let k = shaderMaterial.uniforms.uMemory.value.x
      M = k >= 0 && !float32Array[k] ? k : Pu(instancedMesh, w)
    }
    return !Number.isInteger(M) || M < 0 || M >= Ye || float32Array[M] > 0 ? !1 : ((float32Array[M] = 0.001), !0)
  }
  function v(/** @type {number} */ w, /** @type {boolean} */ M) {
    for (let index = 0; index < Ye; index++) float32Array[index] > 0 && float32Array[index] < 1 && (float32Array[index] = M ? 1 : Math.min(1, float32Array[index] + w / 0.88))
  }
  /** @param {PresentationTypes.Reply|null} [k] */
  function x(/** @type {DuelTypes.Mind|null} */ w, M = !1, k) {
    let decoy = w?.arena?.decoy
    ;((k?.pane ?? -1) < 0 && decoy && !decoy.aborted && !M
      ? shaderMaterial.uniforms.uReply.value.set(/** @type {typeof decoy & {frame:number}} */ (decoy).pane, /** @type {typeof decoy & {frame:number}} */ (decoy).frame / 60)
      : shaderMaterial.uniforms.uReply.value.set(k?.pane ?? -1, k?.age ?? 0),
      (shaderMaterial.uniforms.uReduced.value = +M),
      (s = /** @type {Mo.ActiveBlades|null|undefined} */ (w?.blades)))
    let theft = s?.theft
    position = /** @type {Mo.Pane|undefined} */ (theft && !theft.broken ? theft.site : w?.cast?.site)
    let b = shaderMaterial.uniforms.uBlades.value
    if (s) {
      let [_, L] = s.lanes,
        A = (/** @type {(Pick<Mo.Blade,"at"|"broken"|"pane"|"until">)|null|undefined} */ R) => (R && !R.broken && /** @type {Mo.ActiveBlades} */ (s).time < (R.until ?? R.at) + 0.15 ? R.pane : -1)
      b.set(A(_), A(L), A(theft), Math.min(1, s.time))
    } else b.set(-1, -1, -1, 0)
    vector2.set(
      position?.pane ?? -1,
      M || !position
        ? 1
        : K.smoothstep(theft ? /** @type {Mo.ActiveBlades} */ (s).time / 0.32 : /** @type {DuelTypes.Mind & {cast:DuelTypes.Cast;warning:NonNullable<DuelTypes.Mind["warning"]>}} */ (w).fragment ? /** @type {DuelTypes.Mind & {cast:DuelTypes.Cast;warning:NonNullable<DuelTypes.Mind["warning"]>}} */ (w).cast.index / 12 : /** @type {DuelTypes.Mind & {cast:DuelTypes.Cast;warning:NonNullable<DuelTypes.Mind["warning"]>}} */ (w).warning.progress / 0.18, 0, 1),
    )
    let future = w?.future,
      C = future?.stage === 'preview' && future.steps[future.index]
    ;(shaderMaterial.uniforms.uVision.value.set(
      /** @type {Exclude<typeof C,false>} */ (C)?.site?.id ?? -1,
      /** @type {Exclude<typeof C,false>} */ (C)?.twin?.id ?? -1,
      C ? Math.min(1, /** @type {NonNullable<typeof future>} */ (future).progress * 8, 8 * (1 - /** @type {NonNullable<typeof future>} */ (future).progress)) : 0,
    ),
      material.update(w))
    let S = w?.stage === 'end' ? null : w
    ;(f(S?.transit, M, S?.execution), d(S?.execution, M))
  }
  function g() {
    ;(float32Array.fill(0), shaderMaterial.uniforms.uMemory.value.set(-1, 0), x(null))
  }
  function y() {
    ;(instancedMesh.removeFromParent(), instancedMesh.geometry.dispose(), shaderMaterial.dispose(), material.dispose?.(), f.dispose?.(), d.dispose?.())
  }
  return {
    panes: instancedMesh,
    pose: h,
    breakPane: m,
    advance: v,
    duelPanes: x,
    resetPanes: g,
    dispose: y,
  }
}
var Ro = 2 * Math.PI,
  A5 = `
  varying vec2 vCoord;
  uniform float uPhase;
  uniform float uBreak;
  ${Kt}
  void main(){
    vec2 p=vCoord*4.45;
    float r=length(p);
    float a=atan(p.y,p.x);
    vec2 radial=p/max(r,.001);
    float t=uTime*.057;
    float flare=cloud(vec2(a*21.,r*3.1-t*.92));
    float fire=cloud(radial*18.+vec2(t,r*2.7)+flare);
    float corona=1.+.014*fire+.006*flare;
    float h=r-corona;
    float glare=max(0.,1.-abs(h));
    float spray=pow(glare,4.3)*(fire+.35*flare);
    float rays=.34+.66*field(vec2(145.*a,r*.52-t));
    float gap=max(0.,h);
    float prominence=exp(-max(0.,h-.037*fire)*26.);
    vec3 gold=mix(vec3(1.,.36,.074),vec3(.35,1.,.84),smoothstep(.28,1.15,uPhase));
    gold=mix(gold,vec3(1.,.30,.104),smoothstep(1.3,2.,uPhase));
    vec3 halo=gold*(.35*exp(-gap*1.1)+2.1*spray*rays+exp(-gap*10.)+3.8*prominence);
    float limb=exp(-125.*abs(h));
    vec3 charcoal=vec3(.0019,.0035,.011)+vec3(.012,.014,.031)*cloud(p*4.-t);
    charcoal+=gold*(.008+.029*pow(min(r,1.),4.))*(.38+fire);
    float inside=1.-smoothstep(-.008,.004,h);
    vec3 lit=mix(halo,charcoal,inside);
    lit+=vec3(1.,.84,.46)*(5.4+uBreak*5.)*limb;
    float jewel=length(p-vec2(-.582,.822));
    lit+=vec3(1.,.72,.35)*(.47*exp(-jewel*6.)+4.*exp(-jewel*24.)+3.*exp(-abs(p.y-.822)*360.-jewel*3.));
    float fade=1.-smoothstep(1.01,3.95,r);
    float star=exp(-abs(p.x)*490.)*smoothstep(.92,1.06,r);
    float alpha=max(inside,fade*(.44+.51*exp(-gap*2.)));
    lit+=gold*star*3.;
    gl_FragColor=vec4(lit,alpha);
    ${ie}
  }`
function C5(/** @type {number} */ t) {
  /** @type {number[]} */
  let e = [],
    /** @type {number[]} */ n = []
  function a(/** @type {number} */ angle, /** @type {number} */ f, d = 0) {
    return [Math.cos(angle) * f, Math.sin(angle) * f, d]
  }
  function i(/** @type {number[]} */ u, /** @type {number[]} */ f, /** @type {number[]} */ d, /** @type {number} */ p) {
    ;(e.push(...u, ...f, ...d), n.push(p, p, p))
  }
  function r(/** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ m, /** @type {number} */ v) {
    let x = a(p, u - f, d),
      g = a(p, u + f, d)
    for (let index = 1; index <= v; index++) {
      let w = p + (index * h) / v,
        M = a(w, u - f, d),
        k = a(w, u + f, d)
      ;(i(x, g, M, m), i(g, k, M, m), (x = M), (g = k))
    }
  }
  function o(/** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h) {
    let m = a(u, f - p * 0.34, h),
      v = a(u, f + p, h),
      x = a(u + d / f, f, h),
      g = a(u - d / f, f, h),
      y = a(u, f + p * 0.18, h + 0.155)
    ;(i(g, v, y, 1), i(v, x, y, 2), i(x, m, y, 0), i(m, g, y, 3))
  }
  let s = [5.12, 6.64, 8.28][t],
    c = [12, 8, 4][t]
  ;(r(s, 0.083, 0, 0, Ro, 0, 224),
    r(s + 0.085, 0.021, 0.015, 0, Ro, 2, 224),
    r(s - 0.23, 0.019, 0, 0, Ro, 1, 224))
  for (let index = 0; index < c; index++) {
    let f = (index * Ro) / c,
      d = Ro / c
    ;(r(s + 0.36, 0.065, 0.01, f + 0.037, d - 0.074, 0, 48),
      r(s + 0.445, 0.011, 0.01, f + 0.037, d - 0.074, 3, 48))
    let p = 96 / c
    for (let index2 = 0; index2 < p; index2++) {
      let v = f + (index2 * d) / p
      o(v, s + 0.16, 0.034, index2 % 3 === 0 ? 0.19 : 0.095, 0.03)
    }
    let h = t === 2 ? 2.55 : 0.85
    ;(o(f, s + 0.4, 0.27, h, 0.07),
      o(f, s + 0.37, 0.135, h * 0.76, 0.25),
      o(f + d * 0.5, s - 0.23, 0.097, -0.53, 0.15))
    for (let m of [-1, 1]) {
      o(f + m * 0.05, s + 0.44, 0.052, 0.42, 0.07)
      for (let index3 = 0; index3 < 10; index3++) {
        let x = index3 * 0.1,
          g = x + 0.1,
          y = (/** @type {number} */ b) => f + m * (0.061 + 0.16 * b),
          w = (/** @type {number} */ b) => s + 0.45 + 0.64 * (1 - b) * (1 - b),
          M = a(y(x), w(x), 0.06),
          k = a(y(g), w(g), 0.06),
          z = a(y(x), w(x) - 0.047, 0.06),
          P = a(y(g), w(g) - 0.047, 0.06)
        ;(i(M, k, z, 1), i(z, k, P, 1))
      }
    }
  }
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new ce(e, 3)), bufferGeometry.setAttribute('coat', new ce(n, 1)), bufferGeometry)
}
function Bm(/** @type {THREE.Group} */ t, /** @type {Mo.Uniforms} */ uniforms) {
  let group = new Group()
  ;(group.position.set(0, 7.15, -32), t.add(group))
  let mesh = new Mesh(
    new Aa(36, 36),
    new ShaderMaterial({
      uniforms,
      transparent: !0,
      depthWrite: !1,
      vertexShader: `
      varying vec2 vCoord;
      void main(){
        vCoord=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: A5,
    }),
  )
  ;((mesh.position.z = -3.3), (mesh.renderOrder = -2), group.add(mesh))
  let shaderMaterial = new ShaderMaterial({
      side: ze,
      uniforms,
      vertexShader: `
      attribute float coat;
      varying float vCoat;
      varying vec3 vPoint;
      void main(){
        vCoat=coat;
        vPoint=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,
      fragmentShader: `
      varying float vCoat;
      varying vec3 vPoint;
      uniform float uTime;
      uniform float uPhase;
      void main(){
        vec3 c=vec3(.019,.022,.045);
        float streak=sin(dot(vPoint.xy,vec2(1.2,.68))-uTime*.52);
        if(vCoat>.5)c=vec3(.48,.18,.048)*(.8+.6*streak);
        if(vCoat>1.5)c=vec3(1.2,.63,.23)*(.93+.56*streak);
        if(vCoat>2.5)c=mix(vec3(1.64,.93,.39),vec3(.19,2.41,2.07),min(1.,uPhase));
        gl_FragColor=vec4(c,1.);
        ${ie}
      }`,
    }),
    r = [0, 1, 2].map((o) => new Mesh(C5(o), shaderMaterial))
  return (
    group.add(...r),
    (/** @type {number} */ o, /** @type {number} */ s) => {
      ;(r[0].rotation.set(0.19 + 0.11 * s, 0.2 * Math.sin(o * 0.12), o * 0.043 + s * 0.45),
        r[1].rotation.set(-0.19 - 0.21 * s, 0.42 * Math.cos(o * 0.11), -o * 0.021 - s * 0.52),
        r[2].rotation.set(0, 0.035 * Math.sin(o * 0.087), 0.019 * Math.sin(o * 0.24)),
        (group.position.y = 7.15 + s * 0.55))
    }
  )
}
var _5 = `
  varying vec3 vRay;
  uniform float uPhase;
  uniform float uBreak;
  ${Kt}
  float bank(vec2 p) {
    return cloud(p + 1.8 * cloud(1.3*p - vec2(uTime*.016,0.)));
  }
  void main(){
    vec3 d = normalize(vRay);
    float height = abs(d.y+.035);
    vec2 p = d.xz / (.155 + height) + vec2(.008*uTime,.0);
    float n = bank(p*1.2);
    float fold = bank(p*2.45+.32*n);
    float under = 1.-smoothstep(-.22,.07,d.y);
    float hazeBand = exp(-abs(d.y+.04)*4.6);
    vec3 night = mix(vec3(.006,.025,.066),vec3(.003,.013,.043),uPhase*.5);
    vec3 cold = mix(night,vec3(.11,.35,.43),hazeBand);
    vec3 dawn = mix(vec3(1.,.39,.14),vec3(.51,.16,.34),uPhase*.5);
    float sun = pow(max(0.,dot(d,normalize(vec3(0.,.14,-1.)))),8.);
    vec3 c = cold + dawn*(.26+1.25*sun)*hazeBand;
    float mass = smoothstep(.32,.68,n+.35*(fold-.5));
    vec3 shade = mix(vec3(.035,.044,.101), vec3(.13,.31,.37), under);
    vec3 soft = mix(shade,dawn*(.45+.84*sun),smoothstep(.37,.59,fold)*hazeBand);
    c = mix(c,soft,mass*.85);
    c += dawn * sun * (.73*exp(-abs(d.y-.06)*6.) + .15*fold);
    c += vec3(.13,.29,.31)*under*fold;
    vec2 s = (d.xz/(.5+abs(d.y)))*230.;
    float star = smoothstep(.982,1.,field(floor(s))) * (1.-smoothstep(.02,.23,length(fract(s)-.5)));
    c += vec3(.97,1.25,1.6)*star*smoothstep(.18,.61,d.y)*(1.-mass);
    float second = smoothstep(.0,.96,uPhase);
    float last = smoothstep(1.,1.98,uPhase);
    float aurora = .13 + .24*field(d.xz*5.1 + uTime*.012);
    float rays = field(d.xz*78. + .22*fold);
    float band = exp(-abs(d.y-aurora)*7.)*smoothstep(.03,.47,d.y);
    vec3 curtains = vec3(.018,.49,.45)*band*(.21+.79*rays);
    c *= mix(vec3(1.),vec3(.25,.52,.68),second);
    c += curtains * (.15+.85*second);
    c = mix(c,c*vec3(.87,.23,.42)+vec3(.51,.038,.016)*hazeBand*(.31+.9*sun)*fold,last);
    c += vec3(.08,.33,.35)*uBreak*hazeBand;
    gl_FragColor=vec4(c,1.);
    ${ie}
  }`
function Em(/** @type {THREE.Group} */ t, /** @type {Mo.Uniforms} */ uniforms) {
  let mesh = new Mesh(
    new ur(2, 2, 2),
    new ShaderMaterial({
      vertexShader: Ms.vertexShader,
      fragmentShader: _5,
      uniforms,
      side: fs,
      depthWrite: !1,
    }),
  )
  ;((mesh.frustumCulled = !1), (mesh.renderOrder = 2), t.add(mesh))
}
var Qn = [-1, 1],
  Wm = Math.PI * 2,
  Da = 0,
  _t = 1,
  Ka = 2,
  Et = 3,
  ki = 4,
  Fr = 5,
  L5 = 6
function R5(/** @type {(builder:PresentationTypes.GeometryBuilder) => void} */ t, /** @type {number[]} */ e) {
  /** @type {number[]} */
  let n = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ i = []
  /** @param {number[]|null} [h] */
  function r(/** @type {number} */ u, /** @type {number[]} */ f, /** @type {number[]} */ d, /** @type {number[]} */ p, h, m = 1) {
    let v = n.length / 3
    ;(n.push(...f, ...d, ...p),
      a.push(-1, 0, u, m, 1, 0, u, m, h ? 1 : 0, 1, u, m),
      i.push(v, v + 1, v + 2),
      h && (n.push(...h), a.push(-1, 1, u, m), i.push(v, v + 2, v + 3)))
  }
  function o(/** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number[][]} */ p) {
    function h(/** @type {number} */ v) {
      let angle = (Wm * (v + 0.5)) / d,
        cosine = Math.cos(angle),
        sine = Math.sin(angle)
      return p.map((/** @type {number[]} */ [w, M]) => [u + M * cosine, w, f + M * sine])
    }
    let m = h(0)
    for (let index = 1; index <= d; index++) {
      let x = h(index)
      for (let index2 = 1; index2 < p.length; index2++) {
        let [, y, w, M] = p[index2]
        y
          ? p[index2 - 1][1]
            ? r(w, m[index2 - 1], x[index2 - 1], x[index2], m[index2], M)
            : r(w, m[index2], x[index2], x[index2 - 1])
          : r(w, m[index2 - 1], x[index2 - 1], x[index2])
      }
      m = x
    }
  }
  function s(/** @type {number} */ u, /** @type {number} */ f, /** @type {(t:number) => number[][]} */ d) {
    let p = d(0)
    for (let index = 1; index <= f; index++) {
      let m = d(index / f)
      for (let index2 = 0; index2 < 3; index2++) {
        let x = (index2 + 1) % 3
        r(u, p[index2], m[index2], m[x], p[x])
      }
      p = m
    }
  }
  function c(/** @type {number} */ u, /** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ m, /** @type {number} */ v, x = 0) {
    s(u, v, (/** @type {number} */ g) => {
      let angle = Wm * g,
        w = (/** @type {number} */ k, /** @type {number} */ z) => [f + k * Math.cos(angle), d + k * Math.sin(angle), p + z],
        M = h + x * Math.cos(6 * angle)
      return [w(M - m, 0), w(M + m, 0), w(M, 1.7 * m)]
    })
  }
  t({
    shaft: o,
    rib: s,
    face: r,
    ring: c,
  })
  let instancedBufferGeometry = new InstancedBufferGeometry()
  return (
    instancedBufferGeometry.setAttribute('position', new ce(n, 3)),
    instancedBufferGeometry.setAttribute('surface', new ce(a, 4)),
    instancedBufferGeometry.setAttribute('station', new InstancedBufferAttribute(new Float32Array(e), 4)),
    (instancedBufferGeometry.instanceCount = e.length / 4),
    instancedBufferGeometry.setIndex(i),
    instancedBufferGeometry
  )
}
function F5(/** @type {PresentationTypes.GeometryBuilder} */ { shaft, rib }) {
  shaft(0, 0, 8, [
    [-42, 0],
    [-30, 0.66, Da],
    [-29, 0.87, _t],
    [-26, 1.02, Et],
    [-8, 1.42, Ka, 4],
    [-7.6, 1.68, _t],
    [-6.4, 1.45, Da],
    [-2.2, 1.72, Ka],
    [-1.8, 2.16, Da],
    [-1.68, 2.25, ki],
    [-0.62, 2.47, Da],
    [-0.42, 2.56, _t],
    [-0.12, 2.56, Et],
  ])
  for (let n of Qn) {
    shaft(n * 3.69, 0, 6, [
      [-23, 0],
      [-12, 0.42, Et],
      [-11, 0.59, _t],
      [-2, 0.47, Ka, 3],
      [-1.75, 0.65, _t],
      [-0.44, 0.49, Da],
      [0.04, 0.52, ki],
      [0.23, 0.57, _t],
      [1.95, 0.36, Ka],
      [2.1, 0.47, _t],
      [5.63, 0.08, Et],
      [6.01, 0.12, _t],
      [7.15, 0, ki],
    ])
    for (let a of Qn)
      (rib(Da, 6, (/** @type {number} */ i) => {
        let r = n * (1.39 + i * i * 2.28),
          o = -10 + 8.4 * i,
          s = a * (1.1 - 0.88 * i)
        return [
          [r, o, s - 0.21],
          [r, o, s + 0.21],
          [r + 0.55 * n, o - 0.69, s],
        ]
      }),
        shaft(n * 1.37, 1.38 * a, 4, [
          [-31, 0],
          [-22, 0.28, _t],
          [-6, 0.34, Et],
          [-2.2, 0.52, Ka],
          [-0.37, 0.69, _t],
        ]),
        rib(_t, 6, (/** @type {number} */ i) => {
          let r = -5.2 + 4.7 * i,
            o = a * (0.6 + 1.38 * i * i)
          return [
            [n * 1.56, r, o],
            [n * 1.85, r, o],
            [n * 1.74, r + 0.2, o - a * 0.26],
          ]
        }))
  }
}
function D5(/** @type {PresentationTypes.GeometryBuilder} */ { shaft, rib, ring }) {
  for (let a of Qn) {
    for (let r of Qn) {
      for (let [o, s, c, l, u] of [
        [Da, 6.67, 4.98, 0.46, 0],
        [Et, 6.25, 4.6, 0.15, 0.2],
        [Fr, 6.06, 4.42, 0.049, 0.26],
        [_t, 5.69, 4.13, 0.067, 0.1],
      ])
        rib(o, 13, (/** @type {number} */ f) => {
          let d = a * c * (1 - f * f),
            p = r * s * f,
            h = (/** @type {number} */ m, /** @type {number} */ v) => [d + a * m * (1 - f), p + r * m * f, u + v]
          return [h(l, -l), h(-l, -l), h(0, l)]
        })
      for (let o of [0.2, 0.37, 0.54, 0.71]) {
        let s = 4.39 * (1 - o * o),
          c = 6.03 * o
        rib(Et, 1, (/** @type {number} */ l) => {
          let u = 1 + 0.19 * l
          return [
            [a * s * u, r * c * u, 0.19],
            [a * (s + 0.11) * u, r * (c - 0.09) * u, 0.1],
            [a * s * u, r * c * u, -0.15],
          ]
        })
      }
    }
    let i = 6.39 * a
    ;(ring(Et, 0, i, 0.38, 0.67, 0.066, 36),
      ring(Fr, 0, i, 0.39, 0.39, 0.036, 48, 0.19),
      ring(ki, 0, i, 0.43, 0.14, 0.027, 18),
      shaft(0, 0.04, 5, [
        [a * 6.87, 0.31],
        [a * 7.69, 0.23, _t],
        [a * 9.86, 0, Et],
      ]),
      shaft(a * 4.52, 0.33, 5, [
        [-1.38, 0],
        [-0.26, 0.27, Et],
        [0, 0.42, Fr],
        [0.26, 0.27, Fr],
        [1.38, 0, Et],
      ]))
  }
}
function I5(/** @type {PresentationTypes.GeometryBuilder} */ { face, shaft, rib, ring }) {
  face(L5, [-1.18, -2.69, 0], [1.18, -2.69, 0], [1.18, 2.69, 0], [-1.18, 2.69, 0])
  for (let i of Qn) {
    for (let [r, o, s, c] of [
      [Da, 1.3, 0.09, -0.04],
      [Et, 1.24, 0.058, 0.04],
      [Fr, 1.15, 0.026, 0.065],
    ]) {
      rib(r, 1, (/** @type {number} */ l) => [
        [i * (o - s), l * 3.4 - 1.7, c],
        [i * (o + s), l * 3.4 - 1.7, c],
        [i * o, l * 3.4 - 1.7, c + s * 2],
      ])
      for (let l of Qn)
        rib(r, 8, (/** @type {number} */ u) => {
          let f = 1.7 + o * u * 0.84,
            d = i * o * (1 - u * u)
          return [
            [d - i * s * (1 - u), l * (f - u * s), c],
            [d + i * s * (1 - u), l * (f + u * s), c],
            [d, l * f, c + 2 * s],
          ]
        })
    }
    ;(shaft(i * 1.46, 0, 5, [
      [-3.68, 0],
      [-2, 0.14, Et],
      [-1.76, 0.23, _t],
      [1.76, 0.13, Ka, 3],
      [1.95, 0.25, _t],
      [3.36, 0.04, Et],
      [5.38, 0.023, _t],
    ]),
      ring(Et, 0, i * 2.94, 0, 0.38, 0.058, 28),
      ring(Fr, 0, i * 2.94, 0.03, 0.19, 0.048, 16))
  }
}
function B5(/** @type {PresentationTypes.GeometryBuilder} */ { shaft, rib, ring }) {
  shaft(0, 0, 24, [
    [-59, 0],
    [-38, 2.7, Et],
    [-36, 3.45, _t],
    [-26, 4.1, Ka, 2],
    [-25, 5, Da],
    [-10, 5.49, Ka, 3],
    [-7.4, 7.3, Da],
    [-3.05, 8.42, Ka],
    [-2.86, 9.03, _t],
    [-1.53, 9.54, Et],
    [-1.37, 9.66, ki],
    [-0.65, 9.91, Da],
    [-0.14, 10, _t],
  ])
  for (let a of Qn) {
    shaft(a * 12.8, 0, 8, [
      [-37, 0],
      [-17, 1.6, Et],
      [-16, 2.2, _t],
      [-3, 1.83, Ka, 3],
      [-2, 2.36, Da],
      [-1.75, 2.4, ki],
      [1.3, 1.72, Et],
      [9, 1.64, Ka, 2],
      [10, 1.96, _t],
      [15, 1.36, Ka],
      [15.25, 1.66, Et],
      [22, 0.39, Et],
      [22.62, 0.64, _t],
      [32, 0, ki],
    ])
    for (let i of Qn)
      (shaft(a * 11.66, 2.3 * i, 6, [
        [-23, 0],
        [-6, 0.81, Et],
        [4, 0.67, Ka, 3],
        [4.32, 0.91, _t],
        [9.4, 0.29, Da],
        [12.64, 0, _t],
      ]),
        rib(Et, 9, (/** @type {number} */ r) => {
          let o = a * (4.62 + 7.81 * r * r),
            s = -29 + 25 * r
          return [
            [o, s, i * 1.77],
            [o, s, i * 2.64],
            [o + a * 1.55, s - 1, i * 1.94],
          ]
        }),
        rib(i < 0 ? _t : Da, 12, (/** @type {number} */ r) => {
          let o = a * 12.8 * (1 - r * r),
            s = 6.4 + (14.14 + i * 1.25) * r
          return [
            [o, s, -0.68],
            [o, s, 0.68],
            [o + a * 0.9 * (1 - r), s + r * 1.63, 0],
          ]
        }))
  }
  ;(ring(_t, 0, 20.9, 1, 2, 0.14, 48),
    ring(ki, 0, 20.9, 1, 1.12, 0.052, 72, 0.68),
    ring(Et, 0, 20.9, 1, 0.36, 0.09, 28))
}

export { oc, Im, Bm, Em, Qn, R5, F5, D5, I5, B5 }
