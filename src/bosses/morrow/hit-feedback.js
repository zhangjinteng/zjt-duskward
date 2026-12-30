// 命中标记、碎裂音效与镜头避障。
/** @import * as THREE from 'three' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import { bosses } from '../../config/roster.js'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  _d as ShaderMaterial,
  dd as ce,
  j as ze,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { h as Ts } from '../../audio/mixer.js'
import { voiceClips } from '../../skills/labels.js'
import { distanceBetween, yawTowards, angleDelta, confineActor } from '../../animation/idle.ts'
import { Ue, groundOffset, front } from './reflection.js'

var Nk = `
  attribute vec4 mark;
  varying vec2 vLocal;
  varying float vIndex;
  void main() {
    vIndex = float(gl_InstanceID) - 1.;
    vec2 axis = mark.zw;
    vec2 right = vec2(axis.y,-axis.x);
    vLocal = position.xy * vec2(2.08,3.75);
    vec2 at = mark.xy - axis * .95 + right * vLocal.x;
    gl_Position = projectionMatrix * viewMatrix * vec4(at.x,3.75+vLocal.y,at.y,1.);
    if (cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
  }`,
  Yk = `
  varying vec2 vLocal;
  varying float vIndex;
  uniform float uRise, uLock, uClose, uTime, uReduced, uTurn;
  float ink(float d, float size) {
    float w = max(.002,.58*fwidth(d));
    return 1.-smoothstep(size-w,size+w,abs(d));
  }
  void main() {
    float t = uTime*(1.-uReduced);
    float height = .44-.73*abs(vIndex);
    vec2 p = vLocal-vec2(0.,height);
    float open = uRise * (1.-uClose);
    float radius = mix(.11,.76,open);
    float r = length(p);
    vec2 n = p / max(.001,r);
    float a = atan(n.y,n.x);
    float d = r-radius;
    float flare = pow(max(0.,dot(n,vec2(-.6,.8))),12.);
    float penumbra = exp(-abs(d)*5.);
    float plasma = .52+.21*cos(a*13.-t*2.)+.11*sin(a*38.+t*3.)+.13*cos(a*57.-t*4.);
    float disk = smoothstep(-.026,.008,d);
    float rim = ink(d,.014)*(.42+flare);
    float ring = ink(d-.15,.008)*smoothstep(.22,.32,sin(a*4.+t));
    float teeth = ink(d-.23,.044)*smoothstep(.92,.99,cos(a*64.+t*1.7));
    float arc = ink(d-.32,.006)*smoothstep(.11,.14,cos(a*2.+t*.58));
    float shard = abs(p.x)+abs(d-.36)*.38;
    float diamond = ink(shard-.064,.009)*step(.02,p.y);
    vec3 gold = mix(vec3(1.,.34,.062),vec3(.1,.52,1.),uTurn);
    vec3 pearl = vec3(1.,.85,.64);
    vec3 fire = mix(vec3(.81,.043,.017),vec3(.074,.27,.86),uTurn);
    float haze = exp(-abs(d)*2.2);
    vec3 col = fire*(haze*.34+plasma*penumbra*1.21);
    col += gold*exp(-abs(d)*29.)*(plasma+.54+4.*flare);
    col *= disk;
    col += pearl*(rim*3.2+.84*ring+.7*teeth+.56*arc+diamond*1.3);
    col += pearl*exp(-length(p-radius*vec2(-.6,.8))*17.)*2.7;
    float x = abs(p.x);
    float shaft = exp(-x*7.)*(.13+.24*uLock);
    float ray = ink(x,.009)*(.23+uLock);
    float streak = exp(-abs(p.y)*66.)*exp(-x*1.5);
    col += (gold*shaft + pearl*ray) * disk;
    col += pearl*streak*(.28+uLock);
    // Fine sparks hanging underneath the corona brighten on the chime.
    float cell = floor(p.x*32.);
    float seed = fract(sin(cell*7.157)*591.);
    float mote = fract(seed*71.+p.y*.52-t*(.17+.21*seed));
    float dust = exp(-mote*27.-abs(fract(p.x*32.)-.5)*5.);
    col += gold*(.6+uLock)*dust*step(p.y,.0)*disk*exp(-x);
    float fade = (1.-smoothstep(1.25,2.07,x))*(1.-smoothstep(2.6,3.74,abs(vLocal.y)));
    float alpha = clamp(haze*2.1+.43*exp(-x*1.7)+.85*(1.-disk)+2.*ray+streak+dust,0.,1.);
    gl_FragColor = vec4(col,alpha*fade*smoothstep(.0,.28,open));
    ${ie}
  }`
function Jf(/** @type {THREE.Scene} */ t, /** @type {ContractsTypes.ForgeUniforms} */ e) {
  let instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setAttribute('position', new ce([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)),
    instancedBufferGeometry.setIndex([0, 1, 2, 0, 2, 3]))
  let a = new InstancedBufferAttribute(new Float32Array(12), 4).setUsage(et)
  ;(instancedBufferGeometry.setAttribute('mark', a), (instancedBufferGeometry.instanceCount = 3))
  let uniforms = {
      uTime: e.uTime,
      uTurn: e.uInversion,
      uRise: {
        value: 0,
      },
      uLock: {
        value: 0,
      },
      uClose: {
        value: 0,
      },
      uReduced: {
        value: 0,
      },
    },
    shaderMaterial = new ShaderMaterial({
      vertexShader: Nk,
      fragmentShader: Yk,
      uniforms,
      transparent: !0,
      depthWrite: !1,
      side: ze,
    })
  shaderMaterial.forceSinglePass = !0
  let mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = 'False Reflection eclipses'), (mesh.frustumCulled = !1), t.add(mesh))
  function s() {
    ;((e.uShadow.value = 0), (mesh.visible = !1))
  }
  function c(/** @type {number} */ u, /** @type {DuelTypes.Split | null} */ f, /** @type {boolean} */ d) {
    let stage = f?.stage,
      progress = /** @type {number} */ (f?.progress),
      uShadow = e.uShadow
    if (
      ((uShadow.value = f ? (stage === 'vanish' ? K.smoothstep(progress, 0, 1) : 1) : Math.max(0, uShadow.value - u * 2.7)),
      (mesh.visible = !!f && stage !== 'vanish'),
      !!mesh.visible)
    ) {
      ;((uniforms.uReduced.value = d ? 1 : 0),
        (uniforms.uRise.value = stage === 'rise' ? K.smoothstep(progress, 0, 0.88) : 1),
        (uniforms.uLock.value = stage === 'commit' ? progress : stage === 'strike' ? 1 : 0),
        (uniforms.uClose.value = stage === 'strike' ? K.smoothstep(progress, 0, 1) : 0))
      for (let index = 0; index < 3; index++) {
        let { startX, startZ, yaw } = /** @type {DuelTypes.Split} */ (f).points[index]
        a.setXYZW(index, startX, startZ, Math.sin(yaw), Math.cos(yaw))
      }
      a.needsUpdate = !0
    }
  }
  function l() {
    ;(mesh.removeFromParent(), instancedBufferGeometry.dispose(), shaderMaterial.dispose())
  }
  return (
    s(),
    {
      update: c,
      reset: s,
      dispose: l,
    }
  )
}
var Hg = 3,
  Qf = 4,
  Ug = Hg + Qf,
  Vg = 112,
  jf = 28,
  Xk = -2,
  Kk = -1,
  Zk = 0,
  Jk = 1,
  $g = {
    fracture: 2,
    reversal: 3,
    vanish: 4,
  },
  ed = [0.86, 1.04, 0.62],
  Qk = `
  attribute vec4 mark;
  attribute vec2 phase;
  attribute vec4 chip;
  attribute vec3 body;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vGlass;

  mat2 turn(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }

  void main() {
    float kind = mark.w;
    float t = phase.x;
    bool signal = kind == 0. || kind == 1.;
    bool shatter = kind == 2. || kind == 3.;
    vec3 p = position;
    vGlass = vec4(kind,t,phase.y,chip.w);
    vLocal = p.xz;
    if (chip.w == 0.) {
      if (cameraPosition.y < 0.) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      if (signal) {
        vLocal = vec2(.77*p.x,.82+1.28*p.z);
        p.xz = turn(-mark.z)*vLocal;
      } else {
        p.xz *= shatter ? 1.72 : 1.22;
      }
      p.y = ${groundOffset + 0.011};
    } else {
      if (signal || kind == -2. || (!shatter && gl_VertexID >= ${6 + 6 * jf})) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      float a = chip.x+dot(mark.xy,vec2(.63,.41));
      float speed = chip.y;
      float seed = chip.z;
      float spin = a+(.5-seed)*t*21.;
      p.yz = turn(spin)*p.yz;
      p.xy = turn(t*(4.+speed*7.)-a)*p.xy;
      p.xz = turn(a*7.+spin)*p.xz;
      vec2 direction = vec2(cos(a),sin(a));
      if (shatter) {
        float time = t*(kind == 3. ? ${ed[1]} : ${ed[0]});
        float impulse = 1.-exp(-4.1*time);
        float lift = kind == 3. ? 1.52 : .35;
        p *= 1.-smoothstep(.36,1.,t);
        p += body;
        p.xz += direction*impulse*(.28+1.86*speed);
        p.y += time*(lift+2.6*seed-4.9*time);
        vGlass.z *= 1.-smoothstep(.28,1.,t);
      } else {
        bool sinking = kind == 4.;
        float rise = sinking ? 1.-t : t;
        float progress = clamp((rise-.22*seed)/.78,0.,1.);
        p *= .66;
        p.xz += direction*(.27+.46*speed+.17*progress);
        p.y += (.43+.97*seed)*progress;
        vGlass.z *= smoothstep(0.,.12,progress)*(1.-smoothstep(.42,1.,progress));
      }
    }
    p.xz += mark.xy;
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  jk = `
  uniform samplerCube uSky;
  uniform float uReduced;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vGlass;
  const vec3 ice = vec3(.35,.74,1.2);
  const vec3 pearl = vec3(1.3,1.12,.91);
  const vec3 amber = vec3(1.7,.62,.11);

  float line(float d, float width) {
    float aa = min(.04,.52*fwidth(d));
    return 1.-smoothstep(max(0.,width-aa),width+aa+.003,abs(d));
  }

  // A single continuous vein under the true knight. The missing middle
  // and displaced tips on a false image must still read in monochrome.
  vec4 fissure(vec2 p, float truth, float t) {
    float z = p.y;
    float cut = abs(fract(1.37*z+.25)-.5)-.25;
    float x = p.x+.21*cut+.036*(abs(fract(z*3.6)-.5)-.25);
    x += (1.-truth)*.135*smoothstep(.48,1.,z);
    float span = smoothstep(-.14,.04,z)*(1.-smoothstep(1.76,1.96,z));
    float gap = smoothstep(.43,.56,z)*(1.-smoothstep(1.,1.12,z));
    float on = span*(1.-gap*(1.-truth));
    float vein = line(x,.023+.018*truth)*on;
    float glow = exp(-abs(x)*13.)*on;
    // Leave negative space around the facet so it survives glints and
    // the floor reflection at a grazing angle, even without color.
    float tip = abs(p.x)+.52*abs(z-1.48);
    float jewel = truth*(line(tip-.215,.021)+.9*(1.-smoothstep(.057,.088,tip)));
    float socket = truth*(1.-smoothstep(.24,.34,tip));
    vein *= 1.-socket;
    glow *= 1.-socket;
    float sweep = 1.75*smoothstep(.0,.85,t);
    float gleam = exp(-abs(z-sweep)*9.)*truth*(1.-uReduced);
    float flash = exp(-abs(p.x)*4.5-abs(z-.08)*16.)*truth;
    float contact = line(z-.08,.028)*exp(-abs(p.x)*4.4)*truth;
    vec3 tint = mix(ice,amber,truth);
    float core = max(vein,max(jewel,contact));
    vec3 col = tint*(.45*glow+.57*flash+.33*core);
    col += mix(ice,pearl,truth)*core*(.68+.91*gleam+.76*truth);
    float alpha = core+.56*glow+flash*.72+.23*exp(-tip*7.)*truth;
    return vec4(col,min(1.,alpha+.82*socket)*mix(.65,1.,truth));
  }

  vec4 ripple(vec2 p, float kind, float t) {
    float r = length(p);
    float pulse = mix(t*(2.-t),.68,uReduced);
    float reach = kind == -2. ? 1.-pulse : pulse;
    float front = r-.89*reach;
    float rim = line(front,.017);
    float veil = exp(-abs(front)*15.);
    float halo = exp(-r*5.);
    vec3 tint = kind == 3. ? amber : ice;
    float fade = (1.-smoothstep(.38,1.,t));
    if (kind < 0.) fade *= smoothstep(.0,.09,t);
    float light = .46*veil+.67*rim+halo;
    return vec4(tint*light+.34*pearl*rim,min(.91,light)*fade);
  }

  void main() {
    float kind = floor(vGlass.x+.5);
    float t = vGlass.y;
    if (vGlass.w > 0.) {
      if (vPoint.y <= 0.) discard;
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = pow(max(0.,dot(ray,vec3(-.36,.63,.68))),12.);
      float shine = pow(abs(dot(n,vec3(.43,.84,.33))),8.);
      vec3 tint = kind == 3. ? amber : ice;
      vec3 col = textureCube(uSky,ray).rgb*.73+tint*(.055+.4*shine+.19*vGlass.w);
      col += pearl*(2.3*glint+.82*exp(-t*9.));
      gl_FragColor = vec4(col,.92*smoothstep(.0,.06,vPoint.y));
    } else {
      if (dot(vPoint.xz,vPoint.xz) > ${Ue * Ue}) discard;
      if (kind == 0. || kind == 1.) gl_FragColor = fissure(vLocal,kind,t);
      else gl_FragColor = ripple(vLocal,kind,t);
    }
    gl_FragColor.a *= vGlass.z;
    ${ie}
  }`
function e6() {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    e = seededRandom(7408),
    n = [-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1],
    a = Array(18).fill(0),
    i = Array(24).fill(0)
  for (let index = 0; index < Vg; index++) {
    let o = 0.04 + 1.84 * ((index * 0.618034) % 1),
      s = 1 - Math.min(1, Math.abs(o - 1.4) * 3),
      c = o < 0.89 ? 0.096 : o > 1.64 ? 0.11 : 0.21 + 0.15 * s,
      l = index % 2 ? 0.15 : -0.15,
      u = (e() * 2 - 1) * c + (o < 0.89 ? l : 0),
      f = (e() * 2 - 1) * 0.16,
      d = e(),
      p = 0.036 + 0.13 * d * d,
      h = index * 2.399963 + e() * 0.51,
      m = e(),
      v = e(),
      x = [0, p, 0],
      g = [-p * 0.5, 0, 0],
      y = [0.16 * p, -p * 0.8, 0.1 * p],
      w = [0.35 * p, -0.2 * p, 0.28 * p]
    n.push(...x, ...g, ...y, ...x, ...y, ...w)
    for (let index2 = 0; index2 < 6; index2++) (i.push(h, m, v, 0.01 + 0.99 * d), a.push(u, o, f))
  }
  return (
    instancedBufferGeometry.setAttribute('position', new ce(n, 3)),
    instancedBufferGeometry.setAttribute('body', new ce(a, 3)),
    instancedBufferGeometry.setAttribute('chip', new ce(i, 4)),
    instancedBufferGeometry.setAttribute('mark', new InstancedBufferAttribute(new Float32Array(Ug * 4), 4).setUsage(et)),
    instancedBufferGeometry.setAttribute('phase', new InstancedBufferAttribute(new Float32Array(Ug * 2), 2).setUsage(et)),
    instancedBufferGeometry
  )
}
function td(/** @type {THREE.Scene} */ t) {
  let geometry = e6(),
    { mark, phase } = geometry.attributes,
    uniforms = {
      uSky: {
        value: t.environment,
      },
      uReduced: {
        value: 0,
      },
    },
    shaderMaterial = new ShaderMaterial({
      vertexShader: Qk,
      fragmentShader: jk,
      uniforms,
      transparent: !0,
      depthWrite: !1,
      side: ze,
    })
  shaderMaterial.forceSinglePass = !0
  let mesh = new Mesh(geometry, shaderMaterial)
  ;((mesh.name = 'False Reflection glass'), (mesh.frustumCulled = !1), (mesh.renderOrder = 4), t.add(mesh))
  let float32Array = new Float32Array(Qf * 4),
    /** @type {number} */ c
  function l() {
    ;((c = geometry.instanceCount = 0), (mesh.visible = !1))
  }
  function u(/** @type {number} */ p, /** @type {number} */ h, m = 'fracture') {
    c === Qf && (float32Array.copyWithin(0, 4), c--)
    let v = c++ * 4
    ;((float32Array[v] = p), (float32Array[v + 1] = h), (float32Array[v + 2] = $g[/** @type {keyof typeof $g} */ (m)]), (float32Array[v + 3] = 0))
  }
  function f(/** @type {number} */ p, /** @type {DuelTypes.Split | null} */ h, /** @type {boolean} */ m) {
    if (!h && !c) return l()
    let stage = h?.stage,
      x = h?.progress ?? 0,
      instanceCount = 0,
      y = 0
    if (stage === 'vanish') (mark.setXYZW(instanceCount, /** @type {DuelTypes.Split} */ (h).origin.x, /** @type {DuelTypes.Split} */ (h).origin.z, 0, Xk), phase.setXY(instanceCount++, x, 1))
    else if (h) {
      let M = stage === 'rise',
        k = stage === 'strike' ? 1 - K.smoothstep(x, 0.55, 1) : 1
      for (let index = 0; index < Hg; index++) {
        let { x: P, z: b, yaw } = h.points[index]
        ;(mark.setXYZW(instanceCount, P, b, yaw, M ? Kk : index === h.real ? Jk : Zk),
          phase.setXY(instanceCount++, M || stage === 'read' ? x : 1, h.points[index].spent ? 0 : k))
      }
      M && (y = jf)
    }
    let w = 0
    for (let M = 0; M < c * 4; M += 4) {
      let k = float32Array[M + 2],
        z = float32Array[M + 3] + p / ed[k - 2]
      if (z >= 1) continue
      let P = w++ * 4
      ;((float32Array[P] = float32Array[M]),
        (float32Array[P + 1] = float32Array[M + 1]),
        (float32Array[P + 2] = k),
        (float32Array[P + 3] = z),
        mark.setXYZW(instanceCount, float32Array[P], float32Array[P + 1], 0, k),
        phase.setXY(instanceCount++, z, 1),
        (y = Math.max(y, k === $g.vanish ? jf : Vg)))
    }
    ;((c = w),
      (geometry.instanceCount = instanceCount),
      (mesh.visible = instanceCount > 0),
      mesh.visible &&
        ((uniforms.uReduced.value = m ? 1 : 0),
        geometry.setDrawRange(0, 6 + (m ? 0 : 6 * y)),
        (mark.needsUpdate = phase.needsUpdate = !0)))
  }
  function d() {
    ;(mesh.removeFromParent(), geometry.dispose(), shaderMaterial.dispose())
  }
  return (
    l(),
    {
      update: f,
      burst: u,
      reset: l,
      dispose: d,
    }
  )
}
var t6 = `
  attribute vec4 mark;
  attribute vec3 extent;
  attribute float phantom;
  varying float vPhantom;
  varying vec2 vPoint;
  varying vec2 vLocal;
  varying vec3 vExtent;
  void main() {
    vExtent = extent;
    vPhantom = phantom;
    vLocal = position.xz * extent.xy;
    vec2 forward = mark.zw;
    vec2 right = vec2(forward.y,-forward.x);
    vPoint = mark.xy + right*vLocal.x + forward*vLocal.y;
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint.x,${groundOffset + 0.006},vPoint.y,1.);
  }`,
  a6 = `
  uniform float uCommit, uStrike, uReduced;
  varying float vPhantom;
  varying vec2 vPoint;
  varying vec2 vLocal;
  varying vec3 vExtent;
  float line(float d, float width) {
    float aa = min(.06,.6*fwidth(d));
    return 1.-smoothstep(max(0.,width-aa),width+aa+.003,abs(d));
  }
  void main() {
    float x = abs(vLocal.x), z = vLocal.y;
    float side = vExtent.x-x;
    float edge = min(side,min(z,vExtent.y-z));
    float rim = line(edge,.028);
    float bevel = exp(-edge*12.);
    float inset = line(side-.115,.009)*smoothstep(.06,.41,edge+min(z,vExtent.y-z));
    float strength = smoothstep(.0,.24,uCommit);
    float heat = .38*uCommit+.62*uStrike;
    float spread = mix(smoothstep(-.18,.04,uCommit-z/vExtent.y),1.,uReduced);

    // A pair of glints runs down the edges first. The cut between them
    // reaches the locked target at contact, even on a shortened lane.
    float along = z-vExtent.z*uStrike;
    float front = along+.24*side*(1.-smoothstep(.67,1.,uStrike));
    float glow = exp(-abs(front)*5.);
    float sweep = line(front,.035);
    float moving = (1.-uReduced)*smoothstep(0.,.14,uStrike);
    float flash = moving*(glow*(.19+.72*bevel)+sweep*(.34+.6*bevel));
    float lip = rim*(.53+.44*heat)+inset*(.13+.25*heat);
    vec3 garnet = vec3(.44,.005,.014);
    vec3 ember = mix(vec3(1.2,.036,.025),vec3(1.86,.46,.065),heat);
    vec3 col = garnet*(.09+.22*bevel+.24*heat*bevel);
    col += ember*(lip+.14*bevel)+vec3(1.82,.93,.42)*flash;
    float alpha = .055+.16*bevel+lip+flash;
    if (dot(vPoint,vPoint) > ${Ue * Ue}) discard;
    float dissolve = 1.-smoothstep(.0,.42,uStrike);
    float echo = mix(.2,.65,1.-smoothstep(.15,.82,z/vExtent.z))*dissolve;
    float opacity = mix(1.,echo,vPhantom);
    gl_FragColor = vec4(col,strength*min(.95,alpha)*(.45+.55*spread)*opacity);
    ${ie}
  }`
function ad(/** @type {THREE.Scene} */ t) {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    n = new InstancedBufferAttribute(new Float32Array(12), 4).setUsage(et),
    a = new InstancedBufferAttribute(new Float32Array(9), 3).setUsage(et)
  ;(instancedBufferGeometry.setAttribute('position', new ce([-1, 0, 0, -1, 0, 1, 1, 0, 1, 1, 0, 0], 3)),
    instancedBufferGeometry.setIndex([0, 1, 2, 2, 3, 0]),
    instancedBufferGeometry.setAttribute('mark', n),
    instancedBufferGeometry.setAttribute('extent', a))
  let i = new InstancedBufferAttribute(new Float32Array(3), 1).setUsage(et)
  ;(instancedBufferGeometry.setAttribute('phantom', i), (instancedBufferGeometry.instanceCount = 3))
  let uniforms = {
      uCommit: {
        value: 0,
      },
      uStrike: {
        value: 0,
      },
      uReduced: {
        value: 0,
      },
    },
    shaderMaterial = new ShaderMaterial({
      vertexShader: t6,
      fragmentShader: a6,
      uniforms,
      transparent: !0,
      depthWrite: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = 'False Reflection lanes'), (mesh.renderOrder = 2), (mesh.frustumCulled = !1), t.add(mesh))
  function c() {
    mesh.visible = !1
  }
  function l(/** @type {number} */ f, /** @type {DuelTypes.Split | null} */ d, /** @type {boolean} */ p) {
    let h = d?.stage === 'strike'
    if (!h && d?.stage !== 'commit') return c()
    ;((mesh.visible = !0),
      (uniforms.uCommit.value = h ? 1 : /** @type {DuelTypes.Split} */ (d).progress),
      (uniforms.uStrike.value = h ? /** @type {DuelTypes.Split} */ (d).progress : 0),
      (uniforms.uReduced.value = p ? 1 : 0))
    for (let index = 0; index < instancedBufferGeometry.instanceCount; index++) {
      let { startX, startZ, yaw, halfWidth, length, targetDistance } = /** @type {DuelTypes.Split} */ (d).points[index]
      ;(n.setXYZW(index, startX, startZ, Math.sin(yaw), Math.cos(yaw)), a.setXYZ(index, halfWidth, length, targetDistance), i.setX(index, +(index !== /** @type {DuelTypes.Split} */ (d).real)))
    }
    n.needsUpdate = a.needsUpdate = i.needsUpdate = !0
  }
  function u() {
    ;(mesh.removeFromParent(), instancedBufferGeometry.dispose(), shaderMaterial.dispose())
  }
  return (
    c(),
    {
      update: l,
      reset: c,
      dispose: u,
    }
  )
}
var mL = /** @type {(typeof bosses)[number]} */ (bosses.find((bosse) => bosse.id === 'morrow')).name
var preload = [
  ...voiceClips,
  'music_victory',
  'hero_swing',
  'hero_swing_heavy',
  'dash',
  'evade',
  'block',
  'parry',
  'land',
  'hit_boss',
  'hit_boss_heavy',
  'armor_ring',
  'hit_hero',
  'boss_swing',
  'sk_spin',
  'sk_skyfall',
  'sk_trinity_charge',
  'sk_trinity_split',
  'sk_trinity_cut',
  'sk_trinity_dive',
  'sk_trinity_slam',
]
function Yg(/** @type {PresentationTypes.Mixer} */ t, /** @type {THREE.PerspectiveCamera} */ e, /** @type {{step(position:IdleTypes.PlanarPoint,reduced:boolean):void}} */ n) {
  let /** @type {ReturnType<typeof Ts> | null} */ a,
    /** @type {GainNode | null} */ i,
    /** @type {StereoPannerNode | null} */ r,
    o = !1,
    s = !1
  function c() {
    if (s || o || !t.audible || !t.levels.effects) return
    ;(a ||
      ((i = /** @type {AudioContext} */ (t.ctx).createGain()),
      (r = /** @type {AudioContext} */ (t.ctx).createStereoPanner?.()),
      i.connect(r ?? t.effects),
      r?.connect(/** @type {GainNode} */ (t.effects)),
      (a = Ts(/** @type {AudioContext} */ (t.ctx), i, t.voices, async (/** @type {string} */ x) => {
        let g = await t.sampleFile(x)
        return (g && ((s = !0), t.clips?.set('morrow_step_return', [g])), g)
      }))),
      (o = !0))
    let v = a.prepare('light')
    return Promise.resolve(v).finally(() => {
      o = !1
    })
  }
  function l(/** @type {number} */ v, /** @type {number} */ x) {
    if (!a || !t.audible || !t.levels.effects || t.voices.size >= 22) return
    let currentTime = /** @type {AudioContext} */ (t.ctx).currentTime
    ;(/** @type {{gain:Partial<AudioParam>}} */ (i).gain.setTargetAtTime ? /** @type {GainNode} */ (i).gain.setTargetAtTime(v, currentTime, 0.006) : (/** @type {GainNode} */ (i).gain.value = v),
      r && (r.pan.setTargetAtTime ? r.pan.setTargetAtTime(x, currentTime, 0.006) : (r.pan.value = x)),
      a.play('light'))
  }
  function u(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {DuelTypes.DuelEvent} */ x) {
    let position2 = /** @type {{leftFoot?:IdleTypes.PlanarPoint;rightFoot?:IdleTypes.PlanarPoint}} */ (x.actor)[/** @type {'leftFoot'|'rightFoot'} */ (x.foot)] ?? x
    n.step(position2, !1)
    let y = position2.x - position.x,
      w = position2.z - position.z,
      magnitude = Math.hypot(y, w),
      elements = e.matrixWorld.elements
    l(0.68 / (1 + 0.026 * magnitude * magnitude), (0.65 * (y * elements[0] + w * elements[2])) / Math.max(2.5, magnitude))
  }
  let answer = (/** @type {number} */ v) => l(0.79, 0.84 * Math.sign(v) * e.matrixWorld.elements[0]),
    /** @type {number | undefined} */ d
  function p(/** @type {import('./stage-types.ts').TimedEnding} */ v) {
    if (!v || v.done || v.time < v.timing.walkAt || v.time >= v.timing.cross) return
    let x = (v.time - v.timing.turnAt) / 1.0667,
      g = Math.floor((x - 0.2) * 2)
    ;(d != null && g > d && l(0.86 / (1 + v.distance * 0.125), g % 2 ? -0.1 : 0.1), (d = g))
  }
  function h() {
    ;((d = void 0), a?.reset())
  }
  function m() {
    ;(h(), i?.disconnect(), r?.disconnect(), (i = r = a = null), (o = s = !1))
  }
  return {
    prepare: c,
    step: u,
    answer,
    departure: p,
    reset: h,
    dispose: m,
  }
}
function createFractureAudio(/** @type {PresentationTypes.Mixer} */ t) {
  function e(/** @type {string} */ c, /** @type {number} */ l, /** @type {number} */ u, f = 0) {
    t.audible && t.levels.effects &&  /** @type {NonNullable<typeof t.hall>} */ (t.hall).play(c, l, u, f)
  }
  let n = seededRandom(19507),
    a = 0,
    i = 0,
    r = !1
  function o() {
    e('crack', 0.072, 0.91 + 0.18 * n(), 0.32 * n() - 0.16)
  }
  function s(/** @type {PresentationTypes.FractureState | null} */ c, /** @type {number} */ l) {
    if (!c?.active) {
      ;((a = i = 0), (r = !1))
      return
    }
    if (l <= 0 || r) return
    let { distance, stress, falling, cleared, onBridge } = c
    if (falling || (onBridge && !cleared && stress >= 1)) {
      ;((r = !0), e('collapse', 0.19, 0.96))
      return
    }
    if (!onBridge || cleared) return
    stress < 0.2 && (i = 0)
    let m = stress >= 0.78 ? 2 : stress >= 0.48 ? 1 : 0
    m > i
      ? ((i = m), (a = Math.max(a, distance + 0.87)), e('crack', m === 1 ? 0.14 : 0.2, m === 1 ? 0.85 : 0.67))
      : a === 0
        ? ((a = distance + 0.87), e('crack', 0.145, 1))
        : distance >= a &&
          ((a = distance + 1.27 + 0.65 * n()),
          e('scatter', 0.05 + 0.025 * n(), 0.76 + 0.44 * n(), 0.66 * n() - 0.33))
  }
  return {
    update: s,
    step: o,
  }
}
function jc(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2) {
  return Math.atan2(position2.x - position.x, position.z - position2.z)
}
function el(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ angle, /** @type {number} */ a, /** @type {number} */ i) {
  let magnitude = Math.hypot(position2.x, position2.z)
  if (magnitude && magnitude + a > i) {
    let angle2 = Math.atan2(-position2.x, position2.z),
      s = (magnitude ** 2 + a ** 2 - i ** 2) / (2 * magnitude * a),
      c = Math.acos(K.clamp(s, -1, 1))
    angle = angle2 + K.clamp(angleDelta(angle2, angle), -c, c)
  }
  ;((position.x = position2.x + a * Math.sin(angle)), (position.z = position2.z - a * Math.cos(angle)))
}
var eo = 1.9
function n6(/** @type {RuntimeTypes.Heading} */ position, /** @type {IdleTypes.PlanarPoint} */ e, /** @type {number} */ angle, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ radius) {
  let o = a * 4.7 * Math.max(0, 1.86 - i),
    actor = {
      x: position.x + o * Math.sin(position.yaw),
      z: position.z + o * Math.cos(position.yaw),
    }
  confineActor(actor, radius)
  let c = angleDelta(angle, jc(position, e)) < 0 ? -1 : 1,
    angle2 = angle + c * 0.46,
    position2 = {
      x: actor.x + 5 * Math.sin(angle2),
      z: actor.z - 5 * Math.cos(angle2),
    }
  if (Math.hypot(position2.x, position2.z) <= radius) return position2
  let f = actor.x * Math.cos(angle) + actor.z * Math.sin(angle) > 0 ? -1 : 1,
    angle3 = angle + f * 0.58,
    p = actor.x * Math.sin(angle3) - actor.z * Math.cos(angle3),
    h = actor.x * Math.cos(angle3) + actor.z * Math.sin(angle3),
    m = Math.sqrt(Math.max(0, radius ** 2 - h ** 2)) - p
  return (el(position2, actor, angle3, K.clamp(m, eo, 5), radius), position2)
}
function Kg(/** @type {number} */ radius, /** @type {RuntimeTypes.Heading} */ target, /** @type {{yaw:number}} */ n) {
  let image = {
      x: 0,
      y: 0,
      z: 0,
      yaw: 0,
      opacity: 0,
    },
    i = 0,
    /** @type {IdleTypes.PlanarPoint | null} */ position = null,
    /** @type {number | null} */ previous = null
  /** @param {PresentationTypes.CameraCheckpoint} [f] */
  function s(f) {
    ;((i = f?.appearance ?? 0),
      (previous = f?.previous ?? null),
      (position = f?.landing
        ? {
            ...f.landing,
          }
        : null),
      f && Object.assign(image, f.image))
  }
  function c() {
    return {
      appearance: i,
      previous,
      landing: position && {
        ...position,
      },
      image: {
        ...image,
      },
    }
  }
  function l(/** @type {number} */ f, /** @type {number} */ d) {
    let p = 1.95 * (1 - 2 * K.smoothstep(target.x, 5, 9))
    ;((image.x = target.x + f + p), (image.z = -target.z - d), (image.yaw = Math.PI - target.yaw), confineActor(image, radius))
  }
  function u(/** @type {number} */ f, /** @type {number} */ d, /** @type {number} */ p, /** @type {number} */ h, /** @type {number} */ m, /** @type {boolean} */ v) {
    let fraction = K.smoothstep(d, 1.29, 1.49)
    if (!fraction && !position && !f && previous !== null) return ((image.opacity = i), image)
    let from = image.x,
      from2 = image.z,
      w = (fraction === 1 && !position) || (!fraction && position),
      M = previous !== null && f > 0 && !w && (!fraction || v)
    ;((fraction < 1 || !position) && l(p, h),
      fraction
        ? ((position ??= n6(target, image, n.yaw, v ? 0 : m, d, radius)), (image.x = K.lerp(image.x, position.x, fraction)), (image.z = K.lerp(image.z, position.z, fraction)))
        : (position = null))
    let distance = distanceBetween(target, image),
      z = jc(target, image),
      angle = angleDelta(previous ?? z, z),
      b = (v ? 4.75 : 8.5) * f
    if (
      (M && Math.abs(angle) > b
        ? el(image, target,  /** @type {number} */ (previous) + Math.sign(angle) * b, Math.max(eo, distance * Math.cos(angle)), radius)
        : distance < eo && el(image, target, z, eo, radius),
      M && !fraction)
    ) {
      let magnitude = Math.hypot(image.x - from, image.z - from2),
        C = f * 11
      magnitude > C &&
        ((image.x = K.lerp(from, image.x, C / magnitude)),
        (image.z = K.lerp(from2, image.z, C / magnitude)),
        distanceBetween(target, image) < eo && el(image, target, jc(target, image), eo, radius))
    }
    return (
      (previous = jc(target, image)),
      fraction && (image.yaw = yawTowards(image, target)),
      fraction === 1 && ((/** @type {IdleTypes.PlanarPoint} */ (position).x = image.x), (/** @type {IdleTypes.PlanarPoint} */ (position).z = image.z)),
      (i = Math.min(1, Math.max(i + f * 2, (12.5 - target.z) / 2))),
      (image.opacity = i),
      image
    )
  }
  return {
    update: u,
    reset: s,
    snapshot: c,
    image,
  }
}
var i6 = {
    floor: [0, 3.15, 10.6, 0, 2.57, -6],
    bridge: [0, 2.55, 34, 0, 3, 0],
    overlook: [9, 15, 19, 0, 1, 0],
    wide: [15.3, 7.3, 15.3, 0, 2.2, 0],
    reverse: [0, 4, -11, 0, 2.7, 9],
  },
  ss = 12.06,
  to = 1.87,
  root4 = Math.sqrt(ss * ss - to * to)
function r6(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ e, /** @type {number} */ n) {
  let a = position.x + e,
    i = position.z + n
  if (i >= root4 && (Math.abs(a) <= to || (position.z >= root4 && Math.abs(position.x) <= to)))
    ((position.x = K.clamp(a, -to, to)), (position.z = Math.min(i, front - 0.6)))
  else {
    let r = ss / Math.max(Math.hypot(a, i), ss)
    ;((position.x = a * r), (position.z = i * r))
  }
}
function o6(/** @type {THREE.PerspectiveCamera} */ camera) {
  let /** @type {number} */ angle, /** @type {number} */ pitch, /** @type {number} */ distance, /** @type {number} */ i, /** @type {number} */ r, /** @type {number} */ o
  function s(/** @type {string} */ f) {
    let [d, p, h, m, v, x] = i6[/** @type {keyof typeof i6} */ (f)]
    ;((i = m),
      (r = v),
      (o = x),
      (angle = Math.atan2(d - m, h - x)),
      (distance = Math.hypot(d - m, p - v, h - x)),
      (pitch = Math.asin((p - v) / distance)),
      camera.view?.enabled && camera.clearViewOffset(),
      (camera.fov = f === 'wide' ? 68 : 54),
      camera.updateProjectionMatrix())
  }
  function c(/** @type {number} */ f, /** @type {number} */ d) {
    ;((angle -= 0.0052 * f), (pitch = K.clamp(pitch + 0.0045 * d, -0.06, 1.47)))
  }
  function l(/** @type {number} */ f) {
    distance = K.clamp(distance * Math.exp(0.00125 * f), 2.65, 36)
  }
  function u() {
    let sine = Math.sin(angle),
      cosine = Math.cos(angle),
      p = distance * Math.cos(pitch),
      h = Math.max(0.4, r + distance * Math.sin(pitch))
    if (h < 19) {
      let m = K.smoothstep(cosine, 0.91, 0.982),
        v = Math.max(m, K.smoothstep(h, 15, 19)),
        x = K.lerp(22.3, 46, v),
        g = i * sine + o * cosine,
        y = i * cosine - o * sine
      p = Math.min(p, Math.sqrt(x * x - y * y) - g)
    }
    ;(camera.position.set(i + p * sine, h, o + p * cosine), camera.lookAt(i, r, o), camera.updateMatrixWorld())
  }
  return {
    select: s,
    orbit: c,
    zoom: l,
    update: u,
    snapshot: () => ({
      angle,
      pitch,
      distance,
    }),
    restore(/** @type {{angle:number,pitch:number,distance:number}} */ f) {
      ;({ angle, pitch, distance } = f)
    },
  }
}
var os = 13.2,
  arenaLimit2 = front + 13,
  s6 = {
    x: 0,
    z: 0,
  }

export { Jf, td, ad, preload, Yg, createFractureAudio, Kg, ss, r6, o6, os, arenaLimit2, s6 }
