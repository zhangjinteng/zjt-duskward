// 重复场景物件共享几何与材质，位置等差异由实例属性携带。提交时按实际实例数限制绘制范围。
/** @import * as THREE from 'three' */
/** @typedef {THREE.ShaderMaterial['uniforms']} Uniforms */
/** @typedef {ReturnType<typeof be>} Terrain */
// 运行时的 InstancedBufferGeometry.copy 也支持拷贝普通平面，随后单独设置实例数。
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
import { a as W, b as j, g as $e } from '../shaders/forge-glsl.js'
import { seededRandom } from '../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Fc as se,
  Ic as Vector3,
  Id as Ae,
  Jb as ke,
  Ld as Fe,
  Md as CatmullRomCurve3,
  Qc as Matrix4,
  Sd as me,
  Tc as Group,
  Td as Be,
  Vd as Pe,
  _d as ShaderMaterial,
  dd as A,
  ed as Sphere,
  fd as BufferGeometry,
  i as Te,
  ia as ze,
  j as R,
  m as Se,
  nd as Mesh,
  sd as InstancedBufferAttribute,
  td as InstancedMesh,
} from '../vendor/three-webgl.js'
var ie = `
  uniform sampler2D uRock, uRockNormal;
  void sampleStone(vec3 p, vec3 weights, out vec3 albedo, out vec3 relief) {
    vec3 w = weights / max(.001, weights.x + weights.y + weights.z);
    albedo = texture2D(uRock, p.zy).rgb * w.x
           + texture2D(uRock, p.xz).rgb * w.y
           + texture2D(uRock, p.xy).rgb * w.z;
    vec2 x = 2. * texture2D(uRockNormal, p.zy).xy - 1.;
    vec2 y = 2. * texture2D(uRockNormal, p.xz).xy - 1.;
    vec2 z = 2. * texture2D(uRockNormal, p.xy).xy - 1.;
    relief = w.x * vec3(0., x.y, x.x) + w.y * vec3(y.x, 0., y.y) + w.z * vec3(z, 0.);
  }
`
var Ie = `
  uniform float uTime;
  uniform vec4 uQuakes[${4}];
  attribute float slot;
  attribute vec4 source;
  attribute vec4 motion;
  const float ground = -.009;
  const float tau = 6.28318531;

  mat2 rotate2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, s, -s, c);
  }

  float direction(vec4 quake) {
    return source.x + dot(quake.xy, vec2(2.37, -5.63)) + slot * 2.4;
  }

  float elapsed(vec4 quake) {
    return uTime - quake.z - .052 * source.y * quake.w;
  }

  vec3 flight(float age, float strength) {
    float duration = motion.y * sqrt(strength);
    float t = age / duration;
    const vec3 spans = vec3(1., .28, .085);
    const vec3 speeds = vec3(1., .52, .17);
    vec3 phase = clamp(t - vec3(0., spans.x, spans.x + spans.y), vec3(0.), spans);
    float travel = dot(phase, speeds);
    float arc = dot(phase, spans - phase);
    float rotation = tau * motion.w * travel / dot(spans, speeds);
    return vec3(motion.z * travel, 4.905 * duration * duration * arc, rotation);
  }
`,
  Ke = {
    vertexShader: `
    ${Ie}
    varying vec3 vWorld, vStone;
    varying float vTint;
    void main() {
      vec4 quake = uQuakes[int(slot)];
      float age = elapsed(quake);
      float strength = quake.w;
      if (strength <= source.z || age < 0.) {
        gl_Position = vec4(2., 2., 2., 1.);
        return;
      }
      vec3 p = position;
      float altitude = 0.;
      if (source.w == 0.) {
        float lift = smoothstep(0., .126, age) - .37 * smoothstep(.126, .325, age);
        lift *= .32 + .68 * smoothstep(.22, .92, strength);
        p.x -= motion.x;
        p.xy = rotate2(-motion.y * lift) * p.xy;
        p.zy = rotate2(motion.z * lift) * p.zy;
        p.x += motion.x + .086 * lift;
        p.y += .051 * lift;
      } else {
        vec3 hop = flight(age, strength);
        p.xy = rotate2(hop.z) * p.xy;
        p.xz = rotate2(.79 * hop.z) * p.xz;
        p.x += hop.x;
        altitude = hop.y;
      }
      mat2 orient = rotate2(direction(quake));
      p.x += source.y;
      p.xz = orient * p.xz;
      vWorld = p * strength + vec3(quake.x, ground + altitude, quake.y);
      vStone = position + vec3(source.xy, .47 * source.x);
      vTint = .78 + .4 * fract(12.27 * source.x);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorld, 1.);
    }
  `,
    fragmentShader: `
    ${ie}
    ${j}
    uniform vec3 uSun;
    varying vec3 vWorld, vStone;
    varying float vTint;
    void main() {
      vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
      vec3 local = normalize(cross(dFdx(vStone), dFdy(vStone)));
      vec3 albedo, relief;
      sampleStone(vStone * .62, local * local, albedo, relief);
      float grain = field((vStone.xz + .61 * vStone.y) * 95.);
      float top = smoothstep(.44, .93, local.y);
      float lichen = smoothstep(.024, .077, albedo.g - albedo.b) * top;
      vec3 stone = mix(vec3(.62, .51, .39), vec3(.89, .94, .95), top) * albedo.g;
      stone = mix(stone, vec3(.54, .72, .17) * albedo.g, lichen);
      n = normalize(n + (relief - n * dot(n, relief)) * .53);
      float sun = smoothstep(.48, .73, cloud(vWorld.xz * .63 + 11.3)) * max(0., dot(n, uSun));
      vec3 light = vec3(.94, 1.06, 1.24) * (.57 + .43 * n.y) + vec3(2.1, 1.8, .96) * sun;
      float contact = .38 + .62 * smoothstep(-.009, .104, vWorld.y);
      gl_FragColor = vec4(stone * vTint * (.69 + .65 * grain) * light * contact, 1.);
      ${W}
    }
  `,
  },
  et = {
    transparent: !0,
    depthWrite: !1,
    vertexShader: `
    ${Ie}
    varying vec2 vLocal;
    varying float vOpacity, vSeed, vAge;
    void main() {
      vec4 quake = uQuakes[int(slot)];
      float age = elapsed(quake);
      float strength = quake.w;
      if (strength <= source.z || age < 0.) {
        gl_Position = vec4(2., 2., 2., 1.);
        return;
      }
      vec2 radial = rotate2(direction(quake)) * vec2(1., 0.);
      vLocal = position.xy;
      vAge = age;
      vSeed = motion.w;
      if (source.w == 1.) {
        vec3 hop = flight(age, strength);
        vec2 offset = vLocal * motion.x * vec2(1.48, -2.07);
        vec2 p = quake.xy + (radial * (source.y + hop.x) + offset) * strength;
        vOpacity = .61 * (1. - smoothstep(.01, .4, hop.y));
        vAge = -1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, ground + .003, p.y, 1.);
        return;
      }
      float t = age / (motion.y * sqrt(strength));
      if (t >= 1.) {
        gl_Position = vec4(2., 2., 2., 1.);
        return;
      }
      float front = 1. - exp(-4. * t);
      vec2 p = quake.xy + radial * (source.y + motion.z * front) * strength;
      float size = motion.x * strength * (.34 + front * .89);
      float y = ground + size * (.08 + .24 * sin(t * 3.14159));
      vec4 eye = modelViewMatrix * vec4(p.x, y, p.y, 1.);
      eye.xy += vLocal * size * vec2(1., .54);
      vOpacity = smoothstep(.0, .09, t) * (1. - smoothstep(.16, 1., t)) * min(strength, 1.);
      gl_Position = projectionMatrix * eye;
    }
  `,
    fragmentShader: `
    ${j}
    varying vec2 vLocal;
    varying float vOpacity, vSeed, vAge;
    void main() {
      float edge = max(0., 1. - dot(vLocal, vLocal));
      vec3 color = vec3(.007, .009, .012);
      float alpha = edge * edge;
      if (vAge >= 0.) {
        vec2 uv = vLocal * 3.9 + vec2(vSeed, -vAge * 3.4);
        float billow = cloud(uv);
        float grit = field(uv * 6.5);
        alpha = edge * smoothstep(.14, .78, billow + .24 * grit) * .49;
        color = mix(vec3(.063, .049, .031), vec3(.37, .294, .182), billow + .29 * vLocal.y);
      }
      gl_FragColor = vec4(color, alpha * vOpacity);
      ${W}
    }
  `,
  }
function _e() {
  let v = /** @type {number[]} */ ([]),
    t = /** @type {number[]} */ ([]),
    a = /** @type {number[]} */ ([]),
    /** @type {number[]} */ faces = []
  function s(/** @type {number[]} */ l, /** @type {number[]} */ o, /** @type {number[]} */ i) {
    return (t.push(...o), a.push(...i), v.push(...l) / 3 - 1)
  }
  function c(/** @type {number[]} */ l, /** @type {number[]} */ o) {
    let i = s([-1, -1, 0], l, o)
    ;(s([1, -1, 0], l, o), s([1, 1, 0], l, o), s([-1, 1, 0], l, o), faces.push(i, i + 1, i + 2, i, i + 2, i + 3))
  }
  function f(/** @type {Uniforms} */ uniforms, /** @type {THREE.ShaderMaterialParameters} */ o, /** @type {THREE.Material|undefined} */ i) {
    let instancedBufferGeometry = new InstancedBufferGeometry()
    ;(instancedBufferGeometry.setAttribute('position', new A(v, 3)),
      instancedBufferGeometry.setAttribute('source', new A(t, 4)),
      instancedBufferGeometry.setAttribute('motion', new A(a, 4)))
    let r = Float32Array.from(
      {
        length: 4,
      },
      (h, u) => u,
    )
    ;(instancedBufferGeometry.setAttribute('slot', new InstancedBufferAttribute(r, 1)), (instancedBufferGeometry.instanceCount = 4), instancedBufferGeometry.setIndex(faces))
    let mesh = new Mesh(
      instancedBufferGeometry,
      i ??
        new ShaderMaterial({
          ...o,
          uniforms,
        }),
    )
    return ((mesh.frustumCulled = !1), mesh)
  }
  return {
    vertex: s,
    card: c,
    mesh: f,
    faces,
  }
}
/**
 * @param {import("three").Group} v
 * @param {import('../../types/index.ts').ForestForeground} t
 * @param {{ rubble: import("three").Material, dust: import("three").Material }} [a]
 */
function De(v, t, a) {
  let e = seededRandom(908737),
    s = 2 * Math.PI,
    c = _e(),
    f = _e()
  function l(/** @type {number[]} */ o, /** @type {number[]} */ i, /** @type {number} */ n, /** @type {number} */ r, /** @type {number} */ m) {
    let h = o[3] === 1,
      u = h ? 4 : 6,
      p = h ? m : -0.021,
      d = h ? -0.003 : -m,
      g = 0.8 * e() - 0.4,
      x = c.vertex([0, p, 0], o, i),
      y = c.vertex([0, d, 0], o, i)
    for (let index = 0; index < u; index++) {
      let angle = (-s * (index + 0.29 * e())) / u,
        b = Math.sin(angle) * r * (0.79 + 0.32 * e()),
        T = Math.cos(angle) * n * (0.81 + 0.38 * e()) + b * g,
        k = 0.69 + 0.24 * e(),
        z = c.vertex([T * k, p - 0.09 * m * e(), b * k], o, i)
      ;(c.vertex([T, p - m * (0.16 + 0.23 * e()), b], o, i), c.vertex([T * 0.8, d, b * 0.84], o, i))
      let C = x + 2 + ((index + 1) % u) * 3
      c.faces.push(x, z, C, y, C + 2, z + 2)
      for (let index2 = 0; index2 < 2; index2++) c.faces.push(z + index2, z + index2 + 1, C + index2, C + index2, z + index2 + 1, C + index2 + 1)
    }
  }
  for (let index = 0; index < 25; index++) {
    let i = (s * (index + 0.48 * e())) / 25,
      n = 0.5 + 0.5 * Math.sin(4 * i + 0.7),
      r = 1.05 + 0.29 * e() + 0.14 * n,
      m = 0.14 + 0.18 * e() + 0.072 * n,
      h = 0.43 + 0.47 * e() + 0.26 * n,
      u = 0.12 + e() * (0.95 - 0.4 * n)
    ;(l([i, r, u, 0], [m, h, 0.51 * e() - 0.25, 0], m, 0.12 + 0.115 * e(), m * 1.29),
      e() < 0.63 &&
        l(
          [i + 0.15, r + 0.29, 0.38 + 0.58 * e(), 0],
          [0.15, 0.41 + 0.49 * e(), 0.29, 0],
          0.13 + 0.098 * e(),
          0.104 + 0.064 * e(),
          0.24,
        ),
      f.card([i, r * 0.7, u, 2], [0.37 + 0.43 * e(), 0.38 + 0.38 * e(), 0.48 + 1.14 * e(), 128 * e()]))
  }
  for (let index2 = 0; index2 < 54; index2++) {
    let i = 0.021 + 0.094 * e() ** 2,
      n = [s * e(), 0.29 + 1.14 * e(), 0.12 + 0.87 * e(), 1],
      r = [i, 0.31 + 0.46 * e(), 0.79 + 2.25 * e(), (index2 % 2 ? 1 : -1) * (1 + (index2 % 3))]
    ;(l(n, r, i * 1.35, i, i * (0.49 + 0.77 * e())), f.card(n, r))
  }
  v.add(c.mesh(t, Ke, a?.rubble), f.mesh(t, et, a?.dust))
}
var ce = `
  uniform float uTime;
  uniform vec4 uQuakes[${4}];
  vec3 gust(vec3 p) {
    float breeze = sin(dot(p.xz,vec2(.39,.31)) - uTime*1.84) + .47*sin(p.z*1.2-uTime*2.9);
    vec3 drift = vec3(.115,-.034,.059) * breeze;
    for (int i=0; i<${4}; i++) {
      vec4 hit = uQuakes[i];
      if (hit.w < .3) continue;
      vec2 delta = p.xz - hit.xy;
      float distance = length(delta);
      float age = uTime - hit.z - distance/29.;
      if (age <= 0. || age > 1.2) continue;
      float wave = sin(13.*age) * exp(-age*3.9) * hit.w;
      vec2 dir = delta / max(.01,distance);
      drift += wave * vec3(dir.x,.42,dir.y) * .48;
    }
    return drift;
  }
`
var tt = {
  name: 'Sun shafts',
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vWorld;
    varying float vIntensity;
    attribute vec4 shaft;
    uniform vec3 uSun;
    void main() {
      vec3 base = vec3(shaft.x,0.,shaft.y);
      vec3 side = normalize(vec3(-base.z,0.,base.x));
      float y = uv.y * 15.;
      vWorld = base + uSun * y/uSun.y + side * shaft.z * (uv.x-.5) * (1.28-.58*uv.y);
      vUv = uv;
      vIntensity = shaft.w;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorld,1.);
    }
  `,
  fragmentShader: `
    ${j}
    varying vec2 vUv;
    varying vec3 vWorld;
    varying float vIntensity;
    void main() {
      float falloff = smoothstep(0.,.5,vUv.y) * (1. - smoothstep(.53,1.,vUv.y));
      float x = vUv.x-.5;
      float beam = exp(-x*x*27.) * (.79 + .32*field(vec2(x*31.,uTime*.14)));
      float mist = field(vWorld.xz*.78+uTime*.079);
      gl_FragColor = vec4(vec3(1.,.76,.34)*(.76+.53*mist),falloff*beam*vIntensity);
      ${W}
    }
  `,
  side: R,
  forceSinglePass: !0,
  depthWrite: !1,
  blending: Se,
  transparent: !0,
}
function ot(/** @type {Uniforms} */ uniforms) {
  let geometry = /** @type {THREE.InstancedBufferGeometry & { copy(source: THREE.BufferGeometry): THREE.InstancedBufferGeometry }} */ (new InstancedBufferGeometry()).copy(new me()),
    a = [
      [12.1, -6.4, 8.1, 0.119],
      [11.68, -6.7, 1.5, 0.139],
      [11.2, -7.5, 0.61, 0.13],
      [13.2, -5.29, 0.82, 0.13],
      [17.34, -8.14, 6.7, 0.085],
      [17.2, -9.13, 1.7, 0.096],
      [18.61, -6.8, 0.83, 0.068],
      [14.27, 4.71, 7.93, 0.082],
      [14.61, 4.52, 1.72, 0.089],
      [17, 7.1, 0.69, 0.121],
      [5.21, 15.74, 8.77, 0.129],
      [4.73, 15.11, 1.81, 0.094],
      [6.74, 15.5, 1.12, 0.083],
    ]
  ;((geometry.instanceCount = a.length),
    geometry.setAttribute('shaft', new InstancedBufferAttribute(new Float32Array(a.flat()), 4)),
    (geometry.boundingSphere = new Sphere(new Vector3(11, 7, -4), 28)))
  let mesh = new Mesh(
    geometry,
    new ShaderMaterial({
      uniforms,
      ...tt,
    }),
  )
  return ((mesh.renderOrder = -3), mesh)
}
var at = {
  name: 'Blowing leaves',
  side: R,
  vertexShader: `
    ${ce}
    attribute vec4 seed;
    varying vec3 vHue;
    mat2 turn(float angle) {
      float a = sin(angle), b = cos(angle);
      return mat2(b,a,-a,b);
    }
    void main() {
      vec3 home = vec3(seed.x,0.,seed.y);
      vec3 p = home;
      vec3 flow = gust(home);
      float t = uTime+seed.z;
      float phase = mod(t*(.42+.19*sin(seed.z)),11.);
      float aloft = smoothstep(0.,.48,phase) * (1.-smoothstep(10.5,11.,phase));
      float airborne = step(.62,seed.w);
      p.y = airborne*(11.-phase);
      p.xz += airborne*(vec2(.32,-.15)*phase + vec2(cos(t*1.62),sin(t*.96))*.72);
      p += flow*airborne;
      float spin = airborne*t*(1.71+.61*sin(seed.z));
      for (int i=0; i<${4}; i++) {
        vec4 q = uQuakes[i];
        if (q.w < .26) continue;
        vec2 delta = home.xz-q.xy;
        float d = length(delta);
        float age = (uTime-q.z-d/19.)/(.55+.17*cos(seed.z));
        float power = q.w*(1.-smoothstep(1.,6.7,d));
        float f = clamp(age,0.,1.);
        p.xz += delta/max(d,.001)*power*f*(2.-f)*1.72;
        p.y += power*(2.74+sin(seed.z))*f*(1.-f);
        spin += 6.2831853*f*step(.05,power);
      }
      float clear = smoothstep(2.2,6.8,distance(cameraPosition,p));
      vec3 local = position * (.076+.092*fract(17.1*seed.w)) * mix(1.,aloft*clear,airborne);
      local.xy = turn(spin)*local.xy;
      local.xz = turn(seed.z+spin*1.21)*local.xz;
      p += local;
      float sun = .44+.31*cos(seed.z)+airborne*(.37+.37*sin(t*2.1));
      vHue = mix(vec3(.41,.17,.014),vec3(1.31,.92,.084),seed.w)*sun*uv.y;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
    }
  `,
  fragmentShader: `
    varying vec3 vHue;
    void main() {
      gl_FragColor = vec4(vHue,1.);
      ${W}
    }
  `,
}
function nt(/** @type {Uniforms} */ uniforms) {
  let t = seededRandom(558234),
    instancedBufferGeometry = new InstancedBufferGeometry(),
    e = []
  for (let index = 0; index < 248; index++) {
    let angle = t() * Math.PI * 2,
      f = index < 133 ? 1.7 + 7 * t() : 7.5 + 7.9 * t(),
      l = index < 133 ? t() * 0.61 : 0.62 + t() * 0.38
    e.push(Math.sin(angle) * f, Math.cos(angle) * f, t() * 97, l)
  }
  return (
    (instancedBufferGeometry.instanceCount = e.length / 4),
    instancedBufferGeometry.setAttribute('seed', new InstancedBufferAttribute(new Float32Array(e), 4)),
    instancedBufferGeometry.setAttribute(
      'position',
      new A(
        [
          -0.55, 0.017, 0, -0.1, 0.086, 0, 0.58, 0.13, 0.06, -0.31, 0.061, 0.172, -0.25, 0.059, -0.182, 0.08,
          0.012, 0.212, 0.146, 0.03, -0.164, -0.74, 0.03, -0.02, -0.55, 0.014, -0.044,
        ],
        3,
      ),
    ),
    instancedBufferGeometry.setAttribute(
      'uv',
      new A([0, 0.41, 0, 0.86, 0, 1.27, 0, 1.12, 0, 0.75, 0, 1.13, 0, 0.72, 0, 0.48, 0, 0.43], 2),
    ),
    instancedBufferGeometry.setIndex([0, 1, 3, 3, 1, 5, 1, 2, 5, 0, 1, 4, 4, 1, 6, 1, 2, 6, 0, 7, 8]),
    (instancedBufferGeometry.boundingSphere = new Sphere(new Vector3(0, 5, 0), 23)),
    new Mesh(
      instancedBufferGeometry,
      new ShaderMaterial({
        uniforms,
        ...at,
      }),
    )
  )
}
/**
 * @param {import("three").Group} v
 * @param {import('../../types/index.ts').ForestForeground} t
 */
function Ce(v, t) {
  v.add(ot(t), nt(t))
}
var { sin, cos, PI: rt } = Math,
  we = 2 * rt,
  Ne = {
    name: 'Tree bark',
    vertexShader: `
    varying vec2 vBark;
    varying vec3 vWorld, vNormal;
    void main() {
      vBark = uv;
      vNormal = normal;
      vWorld = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }
  `,
    fragmentShader: `
    ${j}
    uniform vec3 uSun;
    uniform sampler2D uRock, uRockNormal;
    varying vec2 vBark;
    varying vec3 vWorld, vNormal;
    void main() {
      vec2 p = vBark * vec2(1.8,.39);
      p.x += .054*sin(p.y*5.) + .15*cloud(p*2.);
      vec3 wood = texture2D(uRock, p).rgb;
      vec2 grain = texture2D(uRockNormal,p).xy-.5;
      vec3 n = normalize(vNormal + vec3(grain.x,grain.y,-grain.x)*.87);
      float rings = .64*cloud(p*6.) + .36*field(p*35.);
      float root = 1.-smoothstep(.72,2.6,vWorld.y);
      float growth = cloud(vWorld.xz*2.2+vWorld.y);
      float dry = smoothstep(.17,.53,growth-.28*n.y-.14*root);
      vec3 fiber = vec3(.162,.078,.035)*(.31+wood.g*3.3)*smoothstep(.16,.66,rings);
      vec3 moss = vec3(.077,.123,.017)*(.27+wood.g*3.6)*(.46+.83*field(p*47.));
      vec3 color = mix(moss,fiber,dry);
      float top = smoothstep(-.26,.98,n.y);
      float lit = smoothstep(.31,.71,cloud(vWorld.xz*.73-vWorld.y*.66));
      vec3 eye = normalize(cameraPosition-vWorld);
      float rim = pow(1.-clamp(dot(eye,n),0.,1.),3.);
      float direct = max(0.,dot(n,uSun));
      color *= vec3(.74,.82,.97)*(.67+.41*top) + vec3(4.7,3.68,1.8)*direct*lit;
      color += vec3(.55,.38,.14)*rim*lit*direct;
      gl_FragColor = vec4(mix(color,vec3(.061,.111,.107),.134),1.);
      ${W}
    }
  `,
  },
  st = {
    name: 'Tree canopy',
    side: R,
    vertexShader: `
    ${ce}
    varying vec3 vTint;
    void main() {
      vec3 p = position;
      p += gust(p) * (.48 + .32*uv.y);
      p.y += uv.y*.036*sin(uTime*4.1+p.z*4.6+p.x*2.);
      vTint = mix(vec3(.012,.045,.009),vec3(.88,.93,.067),uv.x) * (.61+.54*uv.y);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
    }
  `,
    fragmentShader: `
    varying vec3 vTint;
    void main() {
      gl_FragColor = vec4(vTint,1.);
      ${W}
    }
  `,
  }
function je() {
  let /** @type {number[]} */ v = [],
    faces = /** @type {number[]} */ ([]),
    a = /** @type {number[]} */ ([])
  function e(/** @type {BoundariesTypes.Position} */ position, /** @type {number} */ f, /** @type {number} */ l) {
    return (a.push(f, l), v.push(position.x, position.y, position.z) / 3 - 1)
  }
  function s(/** @type {THREE.ShaderMaterialParameters} */ c, /** @type {Uniforms} */ uniforms) {
    let bufferGeometry = new BufferGeometry()
    return (
      bufferGeometry.setAttribute('position', new A(v, 3)),
      bufferGeometry.setAttribute('uv', new A(a, 2)),
      bufferGeometry.setIndex(faces),
      c === Ne && bufferGeometry.computeVertexNormals(),
      new Mesh(
        bufferGeometry,
        new ShaderMaterial({
          ...c,
          uniforms,
        }),
      )
    )
  }
  return {
    add: e,
    faces,
    mesh: s,
  }
}
function he(/** @type {ReturnType<typeof je>} */ v, /** @type {THREE.Vector3[]} */ t, /** @type {number[]} */ a, /** @type {number} */ e, /** @type {number} */ s) {
  let catmullRomCurve3 = new CatmullRomCurve3(t),
    f = (t.length - 1) * 2
  catmullRomCurve3.arcLengthDivisions = f * 4
  let l = catmullRomCurve3.computeFrenetFrames(f, !1),
    length = catmullRomCurve3.getLength(),
    vector3 = new Vector3()
  for (let index = 0; index <= f; index++) {
    let r = index / f,
      pointAt = catmullRomCurve3.getPointAt(r),
      h = Math.min(a.length - 2, Math.floor(r * (a.length - 1))),
      u = se.lerp(a[h], a[h + 1], r * (a.length - 1) - h)
    for (let index2 = 0; index2 <= e; index2++) {
      let d = (index2 * we) / e + s + 0.98 * r,
        g = 0.117 * sin(5 * d + s + 2 * r) + 0.08 * cos(9 * d + 5 * r) + 0.032 * sin(12 * d - 7 * r),
        x = u * (1 + g)
      vector3.copy(pointAt)
        .addScaledVector(l.normals[index], cos(d) * x)
        .addScaledVector(l.binormals[index], sin(d) * x)
      let y = v.add(vector3, (index2 / e) * Math.max(1, Math.round(a[0] * 4)), r * length)
      index && index2 && v.faces.push(y - e - 2, y - e - 1, y, y, y - 1, y - e - 2)
    }
  }
  return catmullRomCurve3
}
function it(/** @type {ReturnType<typeof je>} */ v, /** @type {THREE.Vector3} */ position, /** @type {number} */ a, /** @type {()=>number} */ e) {
  let vector3 = new Vector3(),
    c = 0.045 + 0.68 * e() ** 2
  for (let index = 0; index < 48; index++) {
    let d = function (/** @type {number} */ w, /** @type {number} */ S, /** @type {number} */ b, /** @type {number} */ T) {
        return (
          vector3.set(i + m * (cos(u) * w - sin(u) * S), n + m * (w * p + b), r + m * (sin(u) * w + cos(u) * S)),
          v.add(vector3, h * T, w)
        )
      },
      l = index * 2.4,
      root = Math.sqrt(e()),
      i = position.x + a * root * cos(l),
      n = position.y + a * (0.42 - 0.61 * root + e() * 0.44),
      r = position.z + a * root * sin(l),
      m = 0.14 + 0.19 * e(),
      h = c * (0.38 + e() ** 2) * (0.64 + 0.44 * root),
      u = l + e() * 1.22,
      p = e() * 0.92 - 0.62,
      g = d(0, 0, 0, 0.48),
      x = d(1, 0, -0.1, 1.26),
      y = d(0.44, 0, 0.114, 1.07)
    for (let w of [-1, 1]) {
      let S = d(0.41, w * 0.29, 0.27 * w, 0.92 + 0.31 * w)
      v.faces.push(g, S, y, y, S, x)
    }
  }
}
function* Ve(/** @type {THREE.Group} */ v, /** @type {Uniforms} */ t, /** @type {readonly {angle:number;height:number}[]} */ a) {
  let e = je(),
    s = je(),
    c = seededRandom(38205)
  for (let { angle, height } of a) {
    let r = function (/** @type {number} */ u, /** @type {number} */ p, /** @type {number} */ d) {
        let g = 18.65 - d
        return new Vector3(g * sin(angle) + u * cos(angle), p, -g * cos(angle) + u * sin(angle))
      },
      o = angle < 0 ? -1 : 1,
      i = sin(4.11 * angle),
      n = height * 0.65,
      m = [
        [0, 0, 0],
        [0.31, 1.42, 0.25],
        [0.04, 2.8, 0.21],
        [0.49 + 0.48 * i, 4.6, -0.19],
        [1.56 + 0.71 * i, 6.54 + 0.53 * i, 0.19],
        [0.78 + i, 9.51, -0.31],
        [2.15 * i, 15, 1.2],
      ],
      h = m.map(([u, p, d]) => r(u * o, p, d))
    he(
      e,
      h,
      [1.51, 0.84, 0.73, 0.66, 0.44, 0.24, 0.012].map((u) => u * n),
      32,
      c() * we,
    )
    for (let index = 0; index < 13; index++) {
      let p = (we * (index + c() * 0.66)) / 13,
        d = 2.51 + c() * 0.94,
        g = 2.51 + c() * 1.81,
        x = (/** @type {number} */ w, /** @type {number} */ S, /** @type {number} */ b) => r(0.21 * o + w * sin(p + b), S, w * cos(p + b)),
        y = [
          x(0.25, g, 0.61),
          x(0.99 * n, 2.26, 0.39),
          x(1.52, 1.38, 0.14),
          x(d * 0.85, 0.75, 0.27),
          x(d, -0.44, 0.19),
        ]
      he(
        e,
        y,
        [0.34, 0.48, 0.37, 0.19, 0.05].map((w) => w * n),
        12,
        p,
      )
    }
    for (let index2 = 0; index2 < 5; index2++) {
      let p = index2 % 2 ? o : -o,
        d = index2 === 0 ? 3 : index2 < 3 ? 4 : 5,
        g = h[d].y + c() * 1.24,
        x = 1.84 * c() - 0.49,
        y = (4.71 + c() * 3.22) * p,
        w = [
          h[d],
          r(m[d][0] * o + p * 1.23, g + 1.09, x),
          r(y * 0.54, g + 1.51, x + 0.69),
          r(y * 0.77, g + 0.93, x + 1.17),
          r(y, g + 2.05, x + 0.48),
        ],
        S = he(
          e,
          w,
          [0.53, 0.4, 0.245, 0.147, 0.029].map((b) => b * n),
          14,
          index2,
        )
      for (let index3 = 0; index3 < 9; index3++) {
        let pointAt = S.getPointAt(0.29 + c() * 0.7),
          from = pointAt.clone().add(new Vector3(3 * c() - 1.5, c() * 1.52 - 0.49, c() * 3 - 1.5)),
          z = pointAt.clone().lerp(from, 0.56)
        ;((z.y += 0.23), he(e, [pointAt, z, from], [0.073, 0.049, 0.011], 4, index3), it(s, from, 0.74 + c() * 0.94, c))
      }
    }
    yield
  }
  v.add(e.mesh(Ne, t), s.mesh(st, t))
}
var ct = {
  name: 'Mossy ledges',
  vertexShader: `
    varying vec3 vWorld;
    varying vec3 vNormalWS;
    varying float vOcclusion;
    attribute float exposure;
    void main() {
      vNormalWS = mat3(modelMatrix) * normal;
      vOcclusion = exposure;
      vWorld = (modelMatrix * vec4(position, 1.)).xyz;
      gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
    }
  `,
  fragmentShader: `
    varying vec3 vWorld;
    varying vec3 vNormalWS;
    varying float vOcclusion;
    ${ie}
    uniform vec3 uSun;
    ${j}
    float mottling(vec3 p, vec3 weights) {
      return dot(weights, vec3(field(p.zy), field(p.xz), field(p.xy)));
    }
    void main() {
      vec3 p = vWorld * vec3(.31, .26, .31);
      vec3 face = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
      vec3 n = normalize(mix(vNormalWS, face, .24));
      vec3 base, detail;
      sampleStone(p, n * n, base, detail);
      float weather = .65 * mottling(vWorld * 1.94, n*n) + .35 * mottling(vWorld * 7.3, n*n);
      float grain = mottling(vWorld * 48., n*n);
      float moss = smoothstep(.46, .84, weather + .19 * n.y + base.g - base.b);
      moss *= smoothstep(-.25, .56, n.y + .26 * (grain - .5) + .29 * (weather - .5));
      float upper = smoothstep(1., 6.8, vWorld.y);
      vec3 stone = base.g * vec3(.37, .48, .47);
      vec3 leaves = mix(vec3(.081, .164, .042), vec3(.147, .214, .05), upper);
      vec3 lichen = mix(vec3(.023, .057, .021), leaves, weather) * (.22 + 2.9 * base.g + .88 * grain);
      n = normalize(n + (detail - n * dot(n, detail)) * .75);
      vec2 uv = vWorld.xz - uSun.xz * vWorld.y / uSun.y;
      float sun = max(0., dot(uSun, n)) * smoothstep(.28, .7, cloud(uv * .42 + 73.));
      vec3 light = vec3(.47, .65, .79) * (.7 + .3 * n.y) + vec3(2.21, 1.78, 1.03) * sun;
      light += vec3(.36, .25, .104) * upper * moss;
      vec3 rgb = mix(stone, lichen, moss) * light * vOcclusion;
      float mist = .16 + .27 * (1. - smoothstep(-.42, 2.4, vWorld.y));
      gl_FragColor = vec4(mix(rgb, vec3(.055, .137, .161), mist), 1.);
      ${W}
    }
  `,
}
function lt(/** @type {Uniforms} */ uniforms, /** @type {number} */ t, /** @type {number} */ a, /** @type {number} */ e, /** @type {()=>number} */ s, /** @type {boolean} */ c) {
  let f = (41 - e) / a,
    l = [
      [-0.17, 0.22, -0.17, 0.38],
      [0.02, 0.15, 0.02, 0.29],
      [0.11, 0.125, 0.11, 0.255],
      [0.14, 0.07, 0.14, 0.215],
      [0.24, 0.065, 0.24, 0.216],
      [0.32, 0.042, 0.32, 0.174],
      [0.5, 0.028, 0.5, 0.162],
      [0.56, 0.005, 0.61, 0.145],
      [0.65, 0.025, 0.639, 0.113],
      [0.69, 0.007, 0.633, 0.012],
      [0.76, -0.014, 0.67, -0.051],
      [0.82, -0.026, 0.81, -0.085],
      [0.91, -0.022, 0.97, -0.092],
      [0.968, -0.023, 1.093, -0.115],
      [0.992, -0.05, 1.119, -0.148],
      [0.984, -0.15, 1.11, -0.26],
      [1.02, -0.3, 1.18, -0.39],
      [1.06, -0.45, 1.17, -0.58],
      [1.11, -0.67, 1.25, -0.76],
      [1.19, -0.72 * f, 1.33, -0.72 * f],
      [1.31, -f, 1.42, -f],
    ],
    o = [],
    i = [],
    n = [],
    r = [],
    m = 112,
    h = s() * 6.28,
    { smoothstep, lerp } = se
  for (let [b, [from, from2, to, to2]] of l.entries())
    for (let index = 0; index <= m; index++) {
      let M = (index / m - 0.5) * 2.88,
        fraction = c ? 0 : smoothstep(M, 0.017, 0.145),
        I = lerp(from, to, fraction),
        V = lerp(from2, to2, fraction),
        L = smoothstep(Math.abs(M), c ? 0.44 : 0.34, 1.08),
        fraction2 = smoothstep(Math.abs(M), 0.86, 1.42),
        de = smoothstep(-V, 0.18, f),
        xe = smoothstep(Math.abs(M + 0.184), 0.177, 0.263),
        H = smoothstep(Math.abs(M - 0.236), 0.112, 0.184),
        from3 = c ? smoothstep(Math.abs(M), 0.374, 0.48) : Math.min(xe, H),
        E = lerp(from3, 1, smoothstep(-V, 0.16, 0.51)),
        Y = Math.sin(17 * M + h + 0.8 * I) + 0.36 * Math.sin(41 * M + 4 * I - h),
        Z = 0.64 * (s() - 0.5) + 0.28 * Math.sin(56 * M + 7 * I),
        ee = 0.78 - 0.22 * Math.sin(7 * M + h) - 0.058 * Y,
        ve = (1 - smoothstep(I, 0.02, 0.46)) * L,
        re = lerp(I * (1 - L * ee * (1 - 0.64 * de)), -0.17, fraction2),
        fe = V + E * (0.065 * Y + 0.04 * Z + 0.17 * ve) - L * (0.11 + 0.48 * fraction2),
        ue = o.length / 3
      if (
        (o.push(
          (M + E * (0.013 * Math.sin(28 * M + h + 3 * I) + 0.005 * Z)) * t,
          (re + (0.005 + 0.032 * E) * (Y + 0.56 * Z)) * a,
          (fe + 0.012 * Z) * a,
        ),
        n.push(0.74 + 0.12 * Y + 0.13 * Z),
        from3 > 0.96 && b > 0 && b < 16 && fraction2 < 0.42 && r.push(ue),
        b < l.length - 1 && index < m)
      ) {
        let ye = ue + m + 1
        i.push(ue, ue + 1, ye, ye, ue + 1, ye + 1)
      }
    }
  let shrubs = [],
    g = seededRandom(Math.floor(a * 4786))
  for (let index2 = 21; index2 < m - 20; index2++) {
    let k = ((index2 % 4 === 0 ? 17 : 15) * (m + 1) + index2) * 3,
      z = 0.31 + 1.04 * g() ** 2
    shrubs.push({
      point: new Vector3(o[k], o[k + 1] - 0.153 * z, o[k + 2]),
      size: z,
    })
  }
  let geometry = new Fe(),
    position = geometry.attributes.position,
    w = t * (c ? 0.51 : 0.44)
  for (let index3 = 0; index3 < 78; index3++) {
    let /** @type {number} */ T = r[Math.floor(s() * r.length)] * 3,
      k = (Math.abs(o[T]) - w) / 1.42,
      z = Math.min(k, a * (0.066 + 0.124 * s() ** 2))
    if (z < 0.27) continue
    let C = 0.68 + s() * 0.65,
      F = s() * 0.34 - 0.17
    if (z > 0.42 && o[T + 1] > 0.42) {
      let M = o[T + 1] + z * (C * 0.69 - 0.31)
      shrubs.push({
        point: new Vector3(o[T], M, o[T + 2] - z * 0.09),
        size: 0.49 + g() * 0.86,
      })
    }
    for (let index4 = 0; index4 < position.count; index4++) {
      let O = position.getX(index4),
        I = position.getY(index4),
        V = position.getZ(index4),
        L = z * (1 + 0.09 * Math.sin(O * 7 + I * 11 + V * 9 + T))
      ;(i.push(o.length / 3),
        o.push(
          o[T] + L * (1.21 * O + I * F),
          o[T + 1] + L * (I * C - O * F - 0.23 + 0.67 * Math.min(I, 0)),
          o[T + 2] + L * (1.09 * V + 0.21 * I - 0.31),
        ),
        n.push(0.69 + 0.26 * smoothstep(I, -0.9, 0.46)))
    }
  }
  geometry.dispose()
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new A(o, 3)),
    bufferGeometry.setAttribute('exposure', new A(n, 1)),
    bufferGeometry.setIndex(i),
    bufferGeometry.computeVertexNormals(),
    {
      mesh: new Mesh(
        bufferGeometry,
        new ShaderMaterial({
          uniforms,
          ...ct,
        }),
      ),
      shrubs,
    }
  )
}
var vt = {
    name: 'Waterfall',
    vertexShader: `
    uniform float uTime;
    attribute vec2 stream;
    varying vec2 vUv;
    varying vec2 vFlow;
    void main() {
      vUv = uv;
      vFlow = vec2(stream.x, stream.y - uTime);
      float swell = sin(16. * vFlow.y + 6.4 * vFlow.x);
      vec3 p = position;
      p.x += uv.y * (.065 * swell + .075 * sin(8. * vFlow.y + vFlow.x));
      p.z += (.017 + .073 * uv.y) * sin(18. * vFlow.x + 11. * vFlow.y + swell);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
    }
  `,
    fragmentShader: `
    varying vec2 vUv;
    varying vec2 vFlow;
    ${j}
    void main() {
      float t = vUv.y;
      vec2 p = vFlow;
      float billow = field(p * vec2(3.8, 6.6));
      float bed = field(vec2(5.3 * p.x, 1.2 * t));
      p.x += (.018 + .19 * t) * (billow - .5);
      float ribbons = field(p * vec2(9., 1.4));
      float strands = field(p * vec2(37., 8.));
      float beads = field(p * vec2(78., 41.));
      float density = .24 * bed + .32 * ribbons + .24 * strands + .12 * beads + .08 * billow;
      float edge = abs(2. * vUv.x - 1.);
      float volume = 1. - smoothstep(.5, .99, edge + (billow - .5) * (.24 + .26 * t));
      volume *= (1. - smoothstep(.86, 1., edge)) * smoothstep(.01, .095, t + .055 * (bed - .5));
      float white = smoothstep(.34, .73, density + .072 * (strands - .5));
      vec3 deep = vec3(.025, .167, .196);
      vec3 froth = vec3(.86, 1.11, 1.16) * (.51 + .38 * strands + .17 * beads);
      vec3 rgb = mix(deep, froth, white);
      float opacity = volume * (.24 + .74 * smoothstep(.265, .63, density));
      opacity *= 1. - .42 * smoothstep(.56, 1., t);
      gl_FragColor = vec4(rgb, opacity);
      ${W}
    }
  `,
  },
  ft = {
    name: 'Waterfall spray',
    vertexShader: `
    attribute vec4 source;
    attribute vec4 motion;
    varying vec2 vLocal;
    varying float vSeed;
    varying float vAlpha;
    varying float vFoam;
    uniform float uTime;
    void main() {
      vLocal = position.xy;
      vSeed = motion.z;
      vFoam = motion.w;
      if (vFoam > 0.) {
        vec3 p = source.xyz + vec3(vLocal.x * source.w, 0., vLocal.y * vFoam);
        vAlpha = 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        return;
      }
      float age = fract(uTime * motion.x + motion.z);
      float size = source.w * (.6 + age);
      vec3 p = source.xyz;
      p.x += motion.y * age;
      p.y += source.w * age * (.76 + motion.y);
      p.z += age * source.w * .54;
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      eye.xy += size * position.xy * vec2(1.45, 1.);
      vAlpha = smoothstep(0., .28, age) * (1. - smoothstep(.38, 1., age));
      gl_Position = projectionMatrix * eye;
    }
  `,
    fragmentShader: `
    varying vec2 vLocal;
    varying float vSeed;
    varying float vAlpha;
    varying float vFoam;
    ${j}
    void main() {
      float plume = max(0., 1. - dot(vLocal, vLocal));
      float curl = field(6. * vLocal + vec2(vSeed, -uTime * 1.43));
      float vapor = field(17. * vLocal + vec2(vSeed, -uTime * 3.22));
      float opacity = vAlpha * plume * plume * (.084 + .18 * curl + .061 * vapor);
      if (vFoam > 0.) {
        float d = length(vLocal) + .16 * curl;
        float wave = .5 + .5 * sin(34. * d - 5.6 * uTime);
        opacity = plume * smoothstep(.23, .79, .41 * plume + .48 * vapor + .26 * wave);
      }
      gl_FragColor = vec4(vec3(.43, .72, .78), opacity);
      ${W}
    }
  `,
  }
function Le(/** @type {Uniforms} */ uniforms, /** @type {THREE.BufferGeometry} */ t, /** @type {THREE.ShaderMaterialParameters} */ a, /** @type {number} */ renderOrder) {
  let mesh = new Mesh(
    t,
    new ShaderMaterial({
      ...a,
      uniforms,
      transparent: !0,
      depthWrite: !1,
      side: R,
      forceSinglePass: !0,
    }),
  )
  return ((mesh.renderOrder = renderOrder), mesh)
}
function ge(/** @type {THREE.Group} */ v, /** @type {Uniforms} */ t, /** @type {number} */ angle, /** @type {number} */ e, /** @type {number} */ s, /** @type {number} */ c, f = 'split') {
  let l = f === 'cascade',
    o = l ? c * 0.71 : c,
    i = seededRandom(Math.round(angle * 19345) + 7),
    group = new Group()
  ;(group.position.set(Math.sin(angle) * e, -0.42, -Math.cos(angle) * e), (group.rotation.y = -angle))
  let /** @type {number[]} */ r = [],
    /** @type {number[]} */ m = [],
    /** @type {number[]} */ h = [],
    /** @type {number[]} */ u = [],
    /** @type {number[]} */ p = [],
    /** @type {number[]} */ d = []
  function g(/** @type {number} */ S, /** @type {number} */ b, /** @type {number} */ T, /** @type {number} */ k, /** @type {number} */ z, /** @type {number} */ C, /** @type {number} */ F) {
    let M = (b - z) * o,
      root = Math.sqrt(M / 4.905),
      I = (S + F) * s,
      V = Math.ceil(k * s * 7) + 5,
      L = 28,
      K = i() * 30
    for (let index = 0; index <= L; index++) {
      let N = index / L,
        E = N * root
      for (let index2 = 0; index2 <= V; index2++) {
        let Z = index2 / V,
          ee = (Z - 0.5) * k * s,
          ve = Math.sin(K + ee * 8.7) + 0.48 * Math.sin(ee * 17),
          re = r.length / 3
        if (
          (r.push(
            (S + N * F) * s + ee * (1 - 0.13 * Math.sin(4.2 * N) + 0.33 * N * N) + N * 0.113 * ve,
            b * o - 4.905 * E * E + 0.039 * ve,
            T * o + C * E + (0.072 + 0.066 * N) * ve + 0.129 * Math.cos(ee * 4.5),
          ),
          m.push(Z, N),
          h.push(K + ee, E),
          index < L && index2 < V)
        ) {
          let fe = re + V + 1
          u.push(re, fe, re + 1, re + 1, fe, fe + 1)
        }
      }
    }
    let de = T * o + C * root
    z === 0 && (p.push(I, 0.014, de, k * s * 0.73 + 0.76), d.push(0, 0, K, 1.82))
    let xe = V * (l ? 4 : 2)
    for (let index3 = 0; index3 < xe; index3++) {
      let N = (0.24 + 0.85 * i() ** 2) * (l ? 1.08 : Math.min(1, M / 5))
      ;(p.push(I + (i() - 0.5) * 1.55 * k * s, z * o + 0.03, de + i() * 0.54, N),
        d.push(0.24 + 0.43 * i(), (i() - 0.5) * 0.95, i() * 79, 0))
    }
  }
  l
    ? g(-0.016, 1, -0.068, 0.714, 0, 2.14, 0.014)
    : (g(-0.14, 1, -0.063, 0.31, 0, 1.77, -0.021),
      g(-0.302, 0.99, -0.05, 0.091, 0, 1.61, -0.066),
      g(0.19, 1.13, -0.166, 0.157, 0.64, 1.91, 0.039),
      g(0.225, 0.65, 0.111, 0.206, 0, 1.93, 0.048))
  let bufferGeometry = new BufferGeometry()
  ;(bufferGeometry.setAttribute('position', new A(r, 3)),
    bufferGeometry.setAttribute('uv', new A(m, 2)),
    bufferGeometry.setAttribute('stream', new A(h, 2)),
    bufferGeometry.setIndex(u))
  let geometry = /** @type {THREE.InstancedBufferGeometry & { copy(source: THREE.BufferGeometry): THREE.InstancedBufferGeometry }} */ (new InstancedBufferGeometry()).copy(new me(2, 2))
  ;((geometry.instanceCount = p.length / 4),
    geometry.setAttribute('source', new InstancedBufferAttribute(new Float32Array(p), 4)),
    geometry.setAttribute('motion', new InstancedBufferAttribute(new Float32Array(d), 4)),
    (geometry.boundingSphere = new Sphere(new Vector3(0, o * 0.33, 1), Math.hypot(s * 0.5, o * 0.45) + 3)))
  let w = lt(t, s, o, e, i, l)
  ;(group.add(w.mesh, Le(t, bufferGeometry, vt, -5), Le(t, geometry, ft, -4)), v.add(group), group.updateMatrix())
  for (let { point } of w.shrubs) point.applyMatrix4(group.matrix)
  return w.shrubs
}
var floor = {
  vertexShader: $e.vertexShader,
  fragmentShader: `
    #include <common>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 vWorld;
    uniform sampler2D uStone;
    uniform sampler2D uRock;
    uniform sampler2D uRockNormal;
    uniform sampler2D uNoise;
    uniform vec3 uSun;
    uniform vec3 uHero;
    uniform vec3 uBoss;
    uniform vec4 uQuakes[${4}];
    uniform float uTime;

    float field(vec2 uv) {
      return texture2D(uNoise, uv / 256.).r;
    }

    float contact(vec3 center, float size) {
      vec2 d = vWorld.xz - center.xz;
      return exp(-dot(d,d) / (size * size) - max(0.,center.y) * 1.18);
    }

    float canopy(vec2 p, float radius) {
      vec2 axis = normalize(uSun.xz);
      vec2 q = vec2(dot(p,axis) * uSun.y, dot(p,vec2(-axis.y,axis.x)));
      vec2 sway = vec2(.058,.03) * sin(.79*uTime + q.yx*.75);
      float opening = field(.47*q + 11.3);
      q += sway;
      float branches = .56 * field(q*1.64) + .44 * field(q*3.83);
      float leaves = .61 * field(q*8.17) + .39 * field(q*17.3);
      float gap = .43 * opening + .32 * branches + .25 * leaves;
      float threshold = .625 - .115 * smoothstep(2.,7.,radius);
      return smoothstep(threshold-.06,threshold+.08,gap) * (.46 + .54*opening);
    }

    vec3 fractured(vec3 stone, vec2 p, float joint, float weather, float grain) {
      float shade = 0., light = 0.;
      for (int i=0; i<${4}; i++) {
        vec4 hit = uQuakes[i];
        if (hit.w <= 0.) continue;
        float age = uTime - hit.z;
        vec2 delta = (p - hit.xy) / hit.w;
        float r = length(delta);
        if (r > 3.5 || r*hit.w > age*23.) continue;
        float reach = smoothstep(0., .067, age - .041*r*hit.w);
        float tear = .39*(field(delta*5.7)-.5) + .08*(field(p*23.)-.5);
        float a = atan(delta.y, delta.x+.00001) + dot(hit.xy,vec2(.376,.82));
        float spoke = abs(fract(a*1.750704 + tear + .17*sin(4.*a+r))-.5);
        float split = .036 + .035*grain + .076*(1.-smoothstep(.15,1.42,r));
        float lengthMask = 1. - smoothstep(1.32,2.98,r + .44*cos(5.*a)+.62*weather);
        float cracks = (1. - smoothstep(split*.28,split,spoke)) * lengthMask;
        float basin = 1.-smoothstep(.73,1.69,r+tear);
        float rim = 1.-smoothstep(.05,.39,abs(r-1.26+tear));
        float broken = max(cracks, max(.94*joint*basin,.61*rim));
        shade = max(shade,reach*min(.975,.45*basin + .89*broken));
        float wave = (r - age*13.+tear)*4.;
        light += hit.w * (broken * exp(-age*6.) * reach + .3*exp(-wave*wave)*lengthMask);
      }
      return mix(stone,vec3(.011,.006,.004)*grain,shade) + light*vec3(.94,.43,.13);
    }

    void main() {
      vec2 p = vWorld.xz;
      float radius = length(p);
      float rim = smoothstep(8.6,14.6,radius);
      vec2 erosion = vec2(field(p*.61),field(p.yx*.74+9.1)) - .5;
      float weather = field(p*1.38) * .67 + field(p*4.21) * .33;
      float grain = field(p*61.);
      vec2 uv = (p + .42*erosion + .047*(weather-.5)) * vec2(.103,.127);
      vec3 stone = texture2D(uStone,uv).rgb;
      vec2 bevel = vec2(.00126,0.);
      vec2 slope = stone.g - vec2(texture2D(uStone,uv+bevel).g, texture2D(uStone,uv+bevel.yx).g);
      float joint = 1. - smoothstep(.012,.048,stone.g);
      vec2 rockUv = p * .196 + .023 * erosion;
      vec3 rock = texture2D(uRock,rockUv).rgb;
      vec2 relief = texture2D(uRockNormal,rockUv).xy * 2. - 1.;
      vec2 tilt = slope * 3.35 + relief * (.29 + .23*rim);
      vec3 normal = normalize(vec3(tilt.x,1.,tilt.y));

      float damp = smoothstep(.41,.76,weather + .32*erosion.y);
      float growth = smoothstep(.018,.098,rock.g-rock.b);
      float moss = smoothstep(.34,.87, .56*joint + .56*rim + .32*growth + .36*damp + .25*(grain-.5));
      vec3 slab = mix(stone,vec3(stone.g),.34) * (1.03 + .47*(weather-.5) + .36*(grain-.5));
      slab *= .77 + 1.9*min(rock.g,.29);
      vec3 lichen = vec3(.47,.62,.094) * (.033 + min(rock.g,.24)) * (.63+.86*grain);
      vec3 base = mix(slab,lichen,moss) * (1.-.22*joint) * (1.-.16*damp);

      float shadow = getShadowMask();
      float sun = canopy(p,radius) * shadow;
      vec3 eye = normalize(cameraPosition-vWorld);
      vec3 halfDir = normalize(eye+uSun);
      float gloss = pow(max(dot(normal,halfDir),0.),mix(22.,74.,damp));
      float diffuse = max(dot(normal,uSun),0.);
      vec3 sky = vec3(1.12,1.2,1.4) * (.46+.54*shadow) * (1.-.38*rim);
      vec3 direct = vec3(7.2,5.5,3.2) * sun * mix(.28,1.,smoothstep(2.2,6.,radius));
      vec3 lit = base * (sky + direct * diffuse);
      lit += direct * gloss * (.014+.051*damp) * (1.-moss);
      lit *= (1.-.81*contact(uHero,.59)) * (1.-.88*contact(uBoss,.98));
      lit = fractured(lit,p,joint,weather,grain);
      float mist = .24 * smoothstep(8.,26.,distance(vWorld,cameraPosition));
      gl_FragColor = vec4(mix(lit,vec3(.111,.166,.162),mist),1.);
      ${W}
    }
  `,
}
var ne = Math.PI * 2,
  { cos: cos2, sin: sin2 } = Math,
  Oe = `
  uniform vec3 uSun;
  varying vec3 vWorld;
  varying vec3 vTint;
  ${j}
  float canopyLight(vec3 p) {
    vec2 q = p.xz - uSun.xz * (p.y / max(.25, uSun.y));
    return smoothstep(.43, .64, cloud(q * .92 + .04 * sin(q.yx + uTime * .6)));
  }
  vec3 moisture(vec3 color) {
    float d = max(0., distance(cameraPosition, vWorld) - 7.);
    return mix(color, vec3(.104, .194, .181), 1. - exp(-d * .009));
  }
`,
  He = {
    name: 'Forest rocks',
    vertexShader: `
    attribute vec3 tint;
    varying vec3 vTint, vWorld, vNormal;
    void main() {
      vTint = tint;
      vNormal = normal;
      vWorld = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,
    fragmentShader: `
    ${ie}
    varying vec3 vNormal;
    ${Oe}
    void main() {
      vec3 n = normalize(vNormal);
      vec3 p = vWorld * .42;
      vec3 albedo, relief;
      sampleStone(p, n*n*n*n, albedo, relief);
      float grain = field(vWorld.xz * 104. + 48. * vWorld.y);
      float growth = cloud(p.xz * 8. + p.y * 5.) + .13 * grain + .21 * n.y;
      float moss = smoothstep(.58, .78, growth + 1.35 * (albedo.g - albedo.b));
      n = normalize(n + (relief - n * dot(relief,n)) * .96);
      vec3 eye = normalize(cameraPosition - vWorld);
      float facing = max(0., dot(uSun,n));
      float rim = pow(1. - clamp(dot(eye,n), 0., 1.), 3.);
      float sun = canopyLight(vWorld);
      float dry = smoothstep(-.42,-.07,vWorld.y + grain * .038);
      vec3 stone = vec3(.95,.98,1.06) * dot(albedo,vec3(.26,.65,.09));
      vec3 lichen = vec3(.111,.159,.019) * (.34 + .86 * grain + 3. * albedo.g);
      vec3 surface = mix(stone,lichen,max(moss * dry, step(.001, vTint.g-vTint.r)));
      vec3 light = vec3(.41,.54,.71) * (.61 + .42 * n.y)
                 + vec3(1.94,1.53,.76) * sun * facing;
      float glint = pow(max(0., dot(n,normalize(eye+uSun))), 24.);
      vec3 color = surface * light * (.38 + .62 * dry) + vec3(.96,.81,.54) * sun *
                   (.14 * glint * (1. - moss) + .09 * rim * facing);
      gl_FragColor = vec4(moisture(color * vTint), 1.);
      ${W}
    }
  `,
  },
  Ue = {
    name: 'Understory',
    side: R,
    vertexShader: `
    attribute vec3 tint;
    varying vec3 vTint, vWorld;
    ${ce}
    void main() {
      vTint = tint;
      vec3 p = position;
      #ifdef USE_INSTANCING
        p = (instanceMatrix * vec4(position,1.)).xyz;
      #endif
      vec3 breeze = gust(p);
      float flick = sin(p.z * 5.3 - uTime * 2.8);
      vWorld = p + max(position.y,0.) * (.44*breeze + vec3(.018, -.007, .01)*flick);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorld,1.);
    }
  `,
    fragmentShader: `
    ${Oe}
    void main() {
      vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
      float sun = canopyLight(vWorld);
      float side = abs(dot(n,uSun));
      float scatter = max(0., dot(normalize(vWorld - cameraPosition), uSun));
      vec3 light = vec3(.42,.63,.66) + vec3(1.78,1.46,.64) * sun *
                   (.39 + side * .92 + scatter * scatter);
      gl_FragColor = vec4(moisture(vTint * light), 1.);
      ${W}
    }
  `,
  }
function be() {
  let v = /** @type {number[]} */ ([]),
    t = /** @type {number[]} */ ([]),
    faces = /** @type {number[]} */ ([])
  function e(/** @type {number} */ f, /** @type {number} */ l, /** @type {number} */ o, /** @type {number} */ i, n = i, r = i) {
    return (t.push(i, n, r), v.push(f, l, o) / 3 - 1)
  }
  function s(/** @type {number} */ f, /** @type {number} */ l, /** @type {number} */ o, /** @type {number} */ i) {
    faces.push(f, l, o, o, i, f)
  }
  /** @param {THREE.ShaderMaterialParameters} f @param {Uniforms} uniforms @param {THREE.Matrix4[]} [o] */
  function c(f, uniforms, o) {
    let bufferGeometry = new BufferGeometry()
    ;(bufferGeometry.setAttribute('position', new A(v, 3)),
      bufferGeometry.setAttribute('tint', new A(t, 3)),
      bufferGeometry.setIndex(faces),
      f === He && bufferGeometry.computeVertexNormals())
    let shaderMaterial = new ShaderMaterial({
      ...f,
      uniforms,
    })
    if (!o) return new Mesh(bufferGeometry, shaderMaterial)
    let instancedMesh = new InstancedMesh(bufferGeometry, shaderMaterial, o.length)
    return (o.forEach((/** @type {THREE.Matrix4} */ m, /** @type {number} */ index) => instancedMesh.setMatrixAt(index, m)), instancedMesh.computeBoundingSphere(), instancedMesh)
  }
  return {
    vertex: e,
    quad: s,
    faces,
    mesh: c,
  }
}
function ut(/** @type {Terrain} */ v, /** @type {()=>number} */ t) {
  for (let index = 0; index < 296; index++) {
    let s = (ne * index) / 296,
      c = 0.19 * sin2(s * 13) + 0.11 * cos2(s * 23) + 0.13 * t(),
      f = 15.07 + c,
      l = 0.034 + 0.068 * t(),
      o = (/** @type {number} */ r, /** @type {number} */ m, /** @type {number} */ h) => v.vertex(sin2(s) * r, m, -cos2(s) * r, h),
      i = o(14.18 + c, -0.052, 0.34)
    ;(o(14.62 + c * 0.28, 0.011, 0.85),
      o(f, l, 1),
      o(f + 0.13, l - 0.17, 0.83),
      o(f + 0.21 + t() * 0.3, -0.68, 0.48))
    let n = ((index + 1) % 296) * 5
    for (let index2 = 0; index2 < 4; index2++) v.quad(i + index2, n + index2, n + index2 + 1, i + index2 + 1)
  }
}
function le(/** @type {Terrain} */ v, /** @type {()=>number} */ t, /** @type {number} */ a, /** @type {number} */ e, /** @type {number} */ s, /** @type {number} */ c, f = !1) {
  let l = s > 2 ? 17 : s > 0.45 ? 10 : 7,
    o = 0.4 * t() - 0.2,
    i = s * (s > 2 ? 0.95 : 0.64 + 0.25 * t()),
    n = sin2(a),
    r = cos2(a),
    m = (/** @type {number} */ u, /** @type {number} */ p, /** @type {number} */ d, /** @type {number} */ g) => v.vertex(u, p, d, g, f ? g * 1.24 : g, g),
    h = m(n * e, c, -r * e, 1.13)
  for (let index = 0; index < l; index++) {
    let w = function (/** @type {number} */ T, /** @type {number} */ k, /** @type {number} */ z) {
        m(n * e + T * (r * g - n * x), k, -r * e + T * (n * g + r * x), z)
      },
      p = (ne * (index + 0.48 * t())) / l,
      d = 0.86 + t() * 0.22,
      g = cos2(p) * s * d,
      x = sin2(p) * i * d,
      y = c * (0.84 + 0.12 * t() + o * cos2(p))
    ;(w(1.08, e > 14.65 ? -0.59 : -0.06, 0.25),
      w(1, y * (0.28 + 0.38 * t()), 0.66),
      w(0.84, y * 0.92, 0.97),
      w(0.42 + 0.27 * t(), y, 1.06))
    let S = h + 1 + index * 4,
      b = h + 1 + ((index + 1) % l) * 4
    for (let index2 = 0; index2 < 3; index2++) v.quad(S + index2, S + index2 + 1, b + index2 + 1, b + index2)
    v.faces.push(h, b + 3, S + 3)
  }
}
function dt(/** @type {Terrain} */ v, /** @type {()=>number} */ t, /** @type {number} */ a, /** @type {number} */ e, /** @type {number} */ s) {
  let c = t() * ne
  for (let index = 0; index < 7; index++) {
    let h = function (/** @type {number} */ d, /** @type {number} */ g, /** @type {number} */ x, /** @type {number} */ y) {
        let w = g * s,
          S = n * d,
          b = r * d * (2.05 - 1.49 * d) + x * s
        return v.vertex(a + o * S - i * w, b, e + i * S + o * w, m * y, y * 0.29, 0.026 * y)
      },
      l = c + index * 2.4,
      o = cos2(l),
      i = sin2(l),
      n = s * (0.44 + 0.38 * t()),
      r = s * (1.21 - 0.105 * index),
      m = 0.054 + 0.134 * t(),
      u = h(0, -0.017, 0, 0.14),
      p = h(0, 0.017, 0, 0.14)
    for (let index2 = 1; index2 <= 5; index2++) {
      let g = index2 / 6,
        x = 0.19 + 0.95 * g,
        y = 0.016 * (1.2 - g),
        w = h(g, -y, 0, x),
        S = h(g, y, 0, x)
      if ((v.quad(u, p, S, w), index2 > 1))
        for (let b of [-1, 1]) {
          let T = b * 0.18 * sin2(g * 3.08),
            k = b === 1 ? S : w,
            z = h(g - 0.06, T * 0.63, 0.024, x),
            C = h(g + 0.16, T, 0.012, x * 1.4),
            F = h(g + 0.13, T * 0.41, 0.022, x * 0.69)
          v.quad(k, z, C, F)
        }
      ;((u = w), (p = S))
    }
    v.faces.push(u, p, h(1, 0, 0, 1.34))
  }
}
function Ge(/** @type {Terrain} */ v, /** @type {()=>number} */ t, /** @type {number} */ a, /** @type {number} */ e, /** @type {number} */ s) {
  for (let index = 0; index < 12; index++) {
    let f = index * 2.4 + t() * 0.6,
      l = cos2(f),
      o = sin2(f),
      i = s * (0.28 + 0.72 * t()),
      n = s * (0.42 + 0.6 * t()),
      r = s * (0.065 + 0.074 * t()),
      m = 0.13 + 0.19 * t(),
      h = v.vertex(a, -0.025, e, 0.006, 0.015, 0.002),
      u = v.vertex(a + l * i, n, e + o * i, 0.155, m, 0.027)
    for (let p of [-1, 1]) {
      let d = p * r,
        g = p === 1 ? 0.86 : 0.45
      v.faces.push(
        h,
        v.vertex(a + l * i * 0.55 - o * d, n * 0.77, e + o * i * 0.55 + l * d, 0.074 * g, m * g, 0.018 * g),
        u,
      )
    }
  }
}
function pt(/** @type {Terrain} */ v, /** @type {()=>number} */ t, /** @type {number} */ a, /** @type {number} */ e, /** @type {number} */ s) {
  let c = t() < 0.34
  for (let index = 0; index < 5; index++) {
    let l = index * 2.4,
      o = s * (0.16 + 0.58 * t()),
      i = a + o * cos2(l),
      n = e + o * sin2(l),
      r = s * (1.07 + t() * 0.68),
      m = s * (0.124 + t() * 0.061),
      h = v.vertex(i, r, n, 1, 0.32, 0.009),
      u = (/** @type {number} */ p, /** @type {number} */ d) => v.vertex((d ? i : a) + p * cos2(l), d || -0.02, (d ? n : e) + p * sin2(l), 0.053, 0.137, 0.009)
    v.quad(u(-0.013, 0), u(0.013, 0), u(0.007, r), u(-0.007, r))
    for (let index2 = 0; index2 < 7; index2++) {
      let d = (index2 * ne) / 7,
        g = (/** @type {number} */ x, /** @type {number} */ y) =>
          v.vertex(
            i + y * m * cos2(d + x),
            r + m * (0.21 + 0.78 * sin2(d + l)),
            n + y * m * sin2(d + x),
            1.2,
            c ? 0.62 : 1.09,
            c ? 0.03 : 0.81,
          )
      v.quad(h, g(-0.4, 0.79), g(0, 1), g(0.4, 0.79))
    }
  }
}
function Qe(/** @type {Terrain} */ v, /** @type {()=>number} */ t, /** @type {number} */ a, /** @type {number} */ e) {
  let s = 4 + t() * 13
  for (let index = 0; index < s; index++) {
    let u = function (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ S) {
        return v.vertex(
          o + r * (cos2(n) * x - sin2(n) * y),
          -0.006 + w * r,
          i + r * (sin2(n) * x + cos2(n) * y),
          0.85 * h * S,
          m * h * S,
          0.018 * S,
        )
      },
      f = a + 0.16 * (t() - 0.5),
      l = e + (t() - 0.5) * 1.62,
      o = l * sin2(f),
      i = -l * cos2(f),
      n = f + 3.1 * t(),
      r = 0.087 + t() * 0.122,
      m = 0.19 + t() * 0.29,
      h = 0.43 + 0.72 * t(),
      p = u(-0.55, 0, 0.025, 0.38),
      d = u(-0.11, 0, 0.018, 0.68),
      g = u(0.55, 0, 0.109, 1)
    for (let x of [-1, 1]) {
      let y = u(-0.072, 0.241 * x, 0.058 + 0.065 * t(), x === 1 ? 1.35 : 0.83)
      v.faces.push(p, y, d, d, y, g)
    }
  }
}
function mt(/** @type {()=>number} */ v) {
  let /** @type {THREE.Matrix4[]} */ instances = []
  function a(/** @type {number} */ e, /** @type {number} */ s, /** @type {number} */ c, /** @type {number} */ f) {
    let l = Math.min(f, (s - 13.57) / 0.88),
      rotationY = new Matrix4().makeRotationY(ne * v())
    ;(rotationY.scale(new Vector3(l, f, l)), rotationY.setPosition(s * sin2(e), c - 0.045, -s * cos2(e)), instances.push(rotationY))
  }
  return {
    place: a,
    instances,
  }
}
function ht(/** @type {Terrain} */ v, /** @type {ReturnType<typeof mt>} */ t, /** @type {()=>number} */ a, /** @type {number} */ e, /** @type {number} */ s) {
  let c = 0.37 + 0.38 * s
  le(v, a, e, 18.65, 3.18, c)
  for (let index = 0; index < 14; index++) {
    let l = (ne * (index + a() * 0.47)) / 14,
      o = 18.65 + 2.49 * sin2(l),
      i = e + 0.141 * cos2(l),
      n = 0.45 + 0.67 * a(),
      r = n * (0.42 + 0.84 * a())
    ;(le(v, a, i, o, n, r), sin2(l) < 0.25 && t.place(i, o, r, 0.75 + a() * 0.72))
  }
}
function* Ye(/** @type {THREE.Group} */ v, /** @type {Uniforms} */ t, /** @type {readonly {point:THREE.Vector3Like;size:number}[]} */ a) {
  let e = seededRandom(32871),
    s = be(),
    c = be(),
    f = mt(e),
    l = []
  ut(s, e)
  let o = [
    [-0.64, 0.62],
    [-0.34, 1.04],
    [0.03, 0.44],
    [0.217, 1.19],
    [0.58, 0.58],
    [0.79, 0.33],
    [1.74, 0.39],
    [1.93, 1.27],
    [2.12, 0.64],
    [2.34, 0.21],
    [2.67, 1.18],
    [3.1, 0.43],
    [-2.78, 1.23],
    [-2.46, 0.55],
    [-2.2, 0.92],
    [-1.79, 0.31],
    [-1.51, 0.72],
  ]
  for (let [angle, height] of o) {
    ;(yield,
      le(s, e, angle, 15.44, 0.56 + height * 0.8, height),
      height >= 1 &&
        (ht(s, f, e, angle, height),
        l.push({
          angle,
          height,
        })))
    for (let index = 0; index < 8; index++) {
      let h = index % 2 ? 1 : -1,
        u = angle + h * (0.028 + 0.075 * e()),
        p = 14.68 + 1.09 * e(),
        d = 0.08 + (0.25 + height * 0.42) * e(),
        g = d * (0.48 + 0.5 * e())
      ;(le(s, e, u, p, d, g), index < 2 && d > 0.29 && f.place(u, p, g, 0.43 + 0.74 * d))
    }
    for (let m of [-1, 1]) {
      let h = angle + m * (0.044 + 0.06 * e())
      f.place(h, 14.35, 0.01, 0.79 + 0.45 * e())
      for (let index2 = 0; index2 < 12; index2++) {
        let d = h + 0.088 * (e() - 0.5),
          g = 13.92 + 0.37 * e(),
          x = Math.min(0.22 + e() * 0.32, g - 13.55),
          y = g * sin2(d),
          w = -g * cos2(d)
        ;(Ge(c, e, y, w, x), (index2 === 0 || (index2 < 4 && e() < 0.28)) && pt(c, e, y, w, x))
      }
      let u = 0.4 + 0.96 * e()
      for (let index3 = 0; index3 < 7; index3++) {
        let d = h + 0.054 * (e() - 0.5),
          g = 14.21 - u * e(),
          x = 0.09 + 0.24 * e()
        le(s, e, d, g, x, x * 0.199, !0)
      }
      Qe(c, e, h, 12.95 - e() * 3.9)
    }
  }
  for (let index4 = 0; index4 < 74; index4++) {
    let r = ne * e(),
      m = 0.033 + 0.23 * e() ** 2
    ;(le(s, e, r, 14.18 + e() * 0.49, m, m * 0.53), index4 < 15 && Qe(c, e, r, 6.9 + 5.2 * e()))
  }
  for (let { point, size } of a) f.place(Math.atan2(point.x, -point.z), Math.hypot(point.x, point.z), point.y, size)
  let i = be()
  return (
    dt(i, e, 0, 0, 1),
    Ge(i, e, 0, 0, 0.47),
    v.add(s.mesh(He, t), c.mesh(Ue, t), i.mesh(Ue, t, f.instances)),
    l
  )
}
var vertexShader = `
  varying vec3 vWorld;
  varying vec2 vSky;
  void main() {
    vSky = uv;
    vWorld = (modelMatrix * vec4(position,1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld,1.);
  }
`,
  fragmentShader = `
  varying vec3 vWorld;
  varying vec2 vSky;
  uniform sampler2D uShore, uShrine;
  void main() {
    float height = (vWorld.y+.42)/40.;
    float u = (vSky.x-.35)*.63661977;
    float v = vSky.y;
    vec2 forest = vec2(.06+.88*(mod(u+.5,2.)-.5),v);
    vec2 temple = vec2(.06+.88*(mod(u-.5,2.)-.5),v);
    float blend = smoothstep(-.18,.18,-sin(3.14159265*u));
    vec3 tree = mix(texture2D(uShore,forest).rgb,texture2D(uShrine,temple).rgb,blend);
    vec2 overhead = vec2(.535,.821) + vWorld.xz*vec2(.006,.004);
    tree = mix(tree,texture2D(uShore,overhead).rgb,smoothstep(.452,.508,height));
    float wet = 1. - smoothstep(.0,.135,height);
    vec3 mist = mix(vec3(.038,.103,.116),vec3(.105,.178,.163),wet);
    vec3 leaves = tree * mix(vec3(.58,.74,.78),vec3(1.7,1.42,.94),smoothstep(.05,.36,height));
    gl_FragColor = vec4(mix(leaves,mist,.067+.094*wet),1.);
    ${W}
  }
`,
  fragmentShader2 = `
  ${j}
  varying vec3 vWorld;
  uniform vec3 uSun;
  uniform samplerCube uReflections;
  uniform vec4 uQuakes[${4}];
  void main() {
    vec2 p = vWorld.xz;
    vec2 t = uTime * vec2(.87,-.53);
    vec2 ripples = vec2(field(p*vec2(4.,7.)+t),field(p.yx*vec2(6.,3.)-t))-.5;
    vec2 swell = vec2(field(p*.87+t*.28),field(p.yx*.54-t*.17))-.5;
    vec2 slope = .047*ripples + .052*swell;
    for (int i=0;i<${4};i++) {
      vec4 q = uQuakes[i];
      if (q.w == 0.) continue;
      vec2 delta = p - q.xy;
      float front = length(delta) - (uTime-q.z)*29.;
      slope += .085*q.w*normalize(delta)*sin(front*6.)*exp(-front*front*.28);
    }
    vec3 normal = normalize(vec3(slope.x,1.,slope.y));
    vec3 eye = normalize(cameraPosition-vWorld);
    vec3 ray = reflect(-eye,normal);
    float b = dot(p,ray.xz);
    float a = max(.001,dot(ray.xz,ray.xz));
    float r = max(30.,length(p)+2.);
    float dist = (sqrt(max(.0,b*b-a*(dot(p,p)-r*r)))-b)/a;
    vec3 direction = vWorld + ray*dist;
    direction.y = max(-.8,direction.y-.38+5.*slope.x);
    vec3 sky = textureCube(uReflections,direction,.32).rgb;
    float fresnel = pow(1.-clamp(dot(normal,eye),0.,1.),4.);
    float light = smoothstep(.31,.69,cloud(.235*p+t*.052));
    float gleam = pow(max(0.,dot(ray,uSun)),110.);
    vec3 depth = mix(vec3(.006,.084,.092), vec3(.008,.45,.37), light);
    vec3 color = mix(depth,sky*1.31,.27+.52*fresnel);
    color *= mix(.43,1.,smoothstep(14.35,16.,length(p)));
    color += vec3(.36,.48,.38) * pow(max(0.,ripples.x+ripples.y),4.) + vec3(2.2,2.,1.5)*gleam;
    gl_FragColor = vec4(color,1.);
    ${W}
  }
`
function yt() {
  let geometry = new Pe(40, 96, 32, Math.PI / 2, Math.PI * 2, 0, Math.PI * 0.52),
    { uv: t } = geometry.attributes
  for (let index = 0; index < t.count; index++) {
    let e = (1 - 2 * t.getX(index)) * Math.PI,
      fraction = se.clamp(Math.PI * (0.52 * t.getY(index) - 0.02), -0.048, 0.54)
    t.setXY(index, e, 0.109 + fraction * (2 - 0.73 * fraction))
  }
  return geometry.translate(0, -0.42, 0)
}
function Ee(/** @type {THREE.Group} */ v, /** @type {Uniforms} */ uniforms) {
  let shaderMaterial = new ShaderMaterial({
    name: 'Far bank',
    vertexShader,
    fragmentShader,
    uniforms,
    side: Te,
  })
  v.add(new Mesh(yt(), shaderMaterial))
}
/**
 * @param {import("three").Group} v
 * @param {import('../../types/index.ts').ForestForeground} uniforms
 */
function Ze(v, uniforms) {
  let mesh = new Mesh(
    new Be(13.85, 41, 160).rotateX(-Math.PI / 2),
    new ShaderMaterial({
      name: 'Lake',
      vertexShader,
      fragmentShader: fragmentShader2,
      uniforms,
    }),
  )
  ;((mesh.position.y = -0.42), v.add(mesh))
}
function wt() {
  let /** @type {number[]} */ v = [],
    t = [],
    /** @type {number[]} */ a = []
  function e(/** @type {number} */ l, /** @type {number} */ o, /** @type {number} */ i, /** @type {number} */ n) {
    return (v.push(l, o, i), a.push(n) - 1)
  }
  let s = e(0, -0.022, 0.365, 0.31),
    c = e(0, 0.018, -0.33, 0.73)
  for (let [l, o] of [
    [0.25, 0.076],
    [0.072, 0.112],
    [-0.14, 0.084],
  ]) {
    let i = a.length
    for (let index = 0; index < 6; index++) {
      let angle = (Math.PI * index) / 3,
        cosine = Math.cos(angle),
        h = e(Math.sin(angle) * o, cosine * o, l, cosine < 0 && l > 0.2 ? 4.9 : 1 - 0.37 * cosine),
        u = i + ((index + 1) % 6)
      ;(i === 2 ? t.push(s, h, u) : t.push(h - 6, h, u, u, u - 6, h - 6), l < 0 && t.push(h, c, u))
    }
  }
  for (let l of [-1, 1]) {
    let o = e(0, 0.014, -0.345, 0.8),
      i = e(l * 0.148, 0.042, -0.498, 0.68),
      n = e(l * 0.065, 0, -0.147, 0.74)
    t.push(o, i, n, o, n, c)
    let r
    for (let [m, h, u, p] of [
      [0.032, 0.02, 0.174, -0.119],
      [0.237, 0.053, 0.221, -0.079],
      [0.465, 0.063, 0.207, -0.055],
      [0.68, 0.042, 0.106, -0.101],
      [0.884, 0.01, -0.073, -0.195],
    ]) {
      let d = e(l * m, h, u, 0.54)
      ;(e(l * m, h - 0.036, p, 1.55), r !== void 0 && t.push(r, d, d + 1, r, d + 1, r + 1), (r = d))
    }
    t.push(/** @type {number} */ (r), e(l, -0.018, -0.285, 1.13), /** @type {number} */ (r) + 1)
  }
  let instancedBufferGeometry = new InstancedBufferGeometry()
  return (instancedBufferGeometry.setAttribute('position', new A(v, 3)), instancedBufferGeometry.setAttribute('plumage', new A(a, 1)), instancedBufferGeometry.setIndex(t), instancedBufferGeometry)
}
var vertexShader2 = `
  uniform float uTime;
  uniform vec4 uQuakes[${4}];
  attribute vec4 route;
  attribute vec4 bird;
  attribute float plumage;
  varying vec3 vWorld;
  varying float vShade;

  vec3 circuit(float time) {
    float weave = time * 1.08 + route.z;
    float angle = route.x + time * route.y + .041 * sin(weave + .16 * bird.x);
    float radius = 19.2 + bird.y + 3.86 * sin(weave) + .37 * sin(1.38 * time + bird.x);
    float lift = 1. - cos(time * (.83 - .12 * route.y) + route.w);
    float height = 3.23 + bird.z + lift * (1.27 + .42 * lift) + .41 * sin(1.42 * time + bird.x);
    return vec3(radius * sin(angle), height, -radius * cos(angle));
  }

  vec3 flight(float time, out float alarm) {
    vec3 escape = vec3(0.);
    float weight = 0.;
    alarm = 0.;
    for (int i = 0; i < ${4}; i++) {
      vec4 quake = uQuakes[i];
      float age = time - quake.z;
      if (age < 0. || age > 2.6 || abs(quake.w) < .54) continue;
      vec2 away = circuit(quake.z).xz - quake.xy;
      float reach = length(away);
      float delay = .087 + .003 * reach + .048 * sin(bird.x);
      float force = smoothstep(.54, 1.12, abs(quake.w)) * (1. - smoothstep(19., 31., reach));
      float scatter = force * smoothstep(delay, delay + .74, age) * (1. - smoothstep(1.02, 2.56, age));
      vec2 outward = away / max(.01, reach);
      vec2 turn = 1.41 * outward + vec2(-outward.y, outward.x) * sin(2.7 * bird.x);
      escape += scatter * vec3(turn.x, 2.18 + .72 * cos(bird.x), turn.y);
      weight += scatter;
      alarm = max(alarm, scatter);
    }
    return circuit(time) + escape / max(1., weight);
  }

  void main() {
    float alarm, unused;
    const float stepTime = .103;
    vec3 point = flight(uTime, alarm);
    vec3 before = flight(uTime - stepTime, unused);
    vec3 after = flight(uTime + stepTime, unused);
    vec3 forward = normalize(after - before);
    vec3 right = normalize(cross(forward, vec3(0., 1., 0.)));
    vec3 up = cross(right, forward);
    vec3 acceleration = (after + before - 2. * point) / (stepTime * stepTime);
    float bank = clamp(atan(dot(acceleration, right) / 9.81), -.95, .95);
    vec3 span = cos(bank) * right - sin(bank) * up;
    vec3 back = cross(span, forward);

    float phase = uTime * (33.8 + 2.86 * sin(bird.x)) + bird.x + .93 * sin(2.4 * uTime + bird.x);
    float pulse = sin(2.27 * uTime + bird.x) + .41 * sin(4.36 * uTime - bird.x);
    float flap = max(alarm, smoothstep(-.17, .49, pulse));
    vec3 local = position;
    if (abs(local.x) > .16) {
      float arm = min(.465, abs(local.x));
      float hand = abs(local.x) - arm;
      float shoulder = .105 + .71 * flap * sin(phase);
      float wrist = -.17 + 1.18 * flap * sin(phase - .69);
      local.x = sign(local.x) * (arm * cos(shoulder) + hand * cos(wrist));
      local.y += arm * sin(shoulder) + hand * sin(wrist);
      local.z -= .18 * hand * flap * max(0., cos(phase));
    }
    point.y -= .014 * flap * sin(phase);
    vWorld = point + 1.96 * bird.w * (span * local.x + back * local.y + forward * local.z);
    vShade = plumage;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorld, 1.);
  }
`,
  fragmentShader3 = `
  uniform vec3 uSun;
  varying vec3 vWorld;
  varying float vShade;
  void main() {
    vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    float light = max(dot(n, uSun), 0.);
    float sky = .66 + .34 * n.y;
    vec3 dark = vec3(.016, .021, .026) * sky + vec3(.34, .24, .13) * light * light + vec3(.055,.051,.043)*max(0.,-n.y);
    float mist = .18 * smoothstep(9., 38., distance(cameraPosition, vWorld));
    gl_FragColor = vec4(mix(dark * vShade, vec3(.118, .167, .16), mist), 1.);
    ${W}
  }
`
/**
 * @param {import("three").Group} v
 * @param {import('../../types/index.ts').ForestForeground} uniforms
 */
function Je(v, uniforms) {
  let geometry = wt(),
    /** @type {number[]} */ e = [],
    s = /** @type {number[]} */ ([])
  function c(/** @type {number} */ f, /** @type {number} */ l, /** @type {number} */ o, /** @type {number} */ i, /** @type {number[][]} */ n) {
    for (let [r, m, h, u, p] of n) (e.push(f - r * l, l, o - r * 1.08, i - r * 0.83), s.push(m, h, u, p))
  }
  ;(c(0.025, 0.343, -2.46, -2.727, [
    [0, 0.49, 0.3, 0.27, 0.282],
    [0.17, 4.05, -0.86, -0.21, 0.25],
    [0.41, 2.09, 0.59, 0.93, 0.261],
    [0.53, 5.15, -0.47, 0.64, 0.244],
  ]),
    c(4.629, -0.398, -1.34, -6.603, [
      [0, 3.14, -0.61, -0.26, 0.269],
      [0.26, 1.19, 0.78, 0.63, 0.251],
      [0.48, 5.61, -0.29, 0.18, 0.281],
    ]),
    c(-2.068, 0.326, 1.03, -8.163, [
      [0, 1.86, -0.32, 0.24, 0.246],
      [0.34, 4.7, 0.7, 0.82, 0.258],
      [0.51, 0.7, -0.64, -0.18, 0.273],
    ]),
    c(-3.64, 0.291, 0.39, -1.18, [
      [0, 2.17, 0.37, -0.46, 0.254],
      [0.295, 0.27, -0.8, 0.15, 0.271],
    ]),
    (geometry.instanceCount = s.length / 4),
    geometry.setAttribute('route', new InstancedBufferAttribute(new Float32Array(e), 4)),
    geometry.setAttribute('bird', new InstancedBufferAttribute(new Float32Array(s), 4)),
    (geometry.boundingSphere = new Sphere(new Vector3(0, 7, 0), 29)),
    v.add(
      new Mesh(
        geometry,
        new ShaderMaterial({
          name: 'Swifts',
          uniforms,
          vertexShader: vertexShader2,
          fragmentShader: fragmentShader3,
          side: R,
        }),
      ),
    ))
}
var St = new Vector3(-0.14, 0.85, -0.87).normalize()
/** @param {(url: string) => Promise<import('../../types/index.ts').ForestTexture>} v */
async function zt(v) {
  let [t, a, e, s] = await Promise.all([
    v('/app/motions/forest/shore.webp'),
    v('/app/motions/forest/shrine.webp'),
    v('/app/haven/terrain/rock.webp'),
    v('/app/haven/terrain/rock-normal.webp'),
  ])
  for (let texture of [t, a, e]) texture.colorSpace = ke
  for (let texture2 of [e, s]) ((texture2.wrapS = texture2.wrapT = ze), (texture2.anisotropy = 4))
  return {
    uSun: {
      value: St,
    },
    uRock: {
      value: e,
    },
    uRockNormal: {
      value: s,
    },
    uShore: {
      value: t,
    },
    uShrine: {
      value: a,
    },
  }
}
/**
 * @param {import("three").Group} v
 * @param {import('../../types/index.ts').ForestExterior} t
 * @returns {Generator<import('../../types/index.ts').ForestTexture | undefined, void, void>}
 */
function* kt(v, t) {
  ;(Ee(v, t), yield t.uShore.value)
  let a = ge(v, t, 1.42, 29.5, 9.9, 7.35)
  ;(yield t.uShrine.value,
    a.push(...ge(v, t, -1.02, 29, 11.5, 8.4)),
    yield t.uRock.value,
    a.push(...ge(v, t, 2.26, 31, 7.8, 6.1, 'cascade')),
    yield t.uRockNormal.value)
  let e = yield* Ye(v, t, a)
  ;(yield, yield* Ve(v, t, e))
}
/**
 * @param {import("three").Group} v
 * @param {import('../../types/index.ts').ForestForeground} t
 */
function Mt(v, t) {
  ;(Ze(v, t), Ce(v, t), Je(v, t))
  let group = new Group()
  return (De(group, t), v.add(group), group)
}
var yo = {
  textures: zt,
  exterior: kt,
  foreground: Mt,
  impactCapacity: 4,
  floor,
  ground: () => new Ae(14.6, 160),
}
export { De as a, Ce as b, Ze as c, Je as d, yo as e }
