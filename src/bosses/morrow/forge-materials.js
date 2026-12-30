/** @import * as Mo from './stage-types.ts' */
/** @typedef {ReturnType<typeof y4>} Approach */
// 锻造场景材质、光照与脉冲参数。
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as THREE from 'three' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { shaderSource4 } from '../../shaders/morrow-sources.ts'
import { a as ie, b as Kt, c as Ms } from '../../shaders/forge-glsl.js'
import {
  $c as cr,
  Fc as K,
  Hd as ur,
  Mc as Vector4,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  i as fs,
  j as ze,
  m as Rt,
  nd as Mesh,
  re as HemisphereLight,
  we as DirectionalLight,
} from '../../vendor/three-webgl.js'
import { mirrorPaneCenter } from './mirror-panes.js'
import { cu } from './mirror-model.js'

var m4 = `
  uniform float uTime;
  attribute vec4 surface;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying vec2 vBoard;
  void main() {
    vec3 p = position;
    if (surface.w == 3.) {
      float sway = sin(p.x * 3. + 2.2 * uTime + 7.6 * uv.y);
      float ripple = sin(p.y * 4.1 + p.x * 3.3 + 4.1 * uTime);
      p += uv.y * vec3(.22 + .17 * sway, .09 * ripple, .34 + .2 * sway + .071 * ripple);
    }
    vPoint = p;
    vBoard = uv;
    vSurface = vec4(pow(surface.rgb / 255., vec3(2.2)), surface.w);
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,
  v4 = shaderSource4,
  g4 = `
  uniform float uPhase;
  uniform float uBreak;
  uniform vec3 uPlayer;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying vec2 vBoard;
  ${Kt}
  ${v4}
  void main() {
    vec3 p = vPoint;
    vec3 normal = normalize(cross(dFdx(p),dFdy(p)));
    vec3 view = normalize(cameraPosition - p);
    float dist = distance(p,cameraPosition);
    float kind = floor(vSurface.w + .5);
    vec2 q = p.xz + vec2(.323,.742) * p.y;
    float grain = field(q * 192.);
    float soot = field(q * 2.7);
    float weather = .32 * field(q * 19.) + .68 * soot;
    vec3 base = vSurface.rgb;
    float metal = kind == 1. ? 1. : 0.;
    if (kind == 4.) {
      base = paving(p, base, grain, weather);
      metal = smoothstep(.19,.43,base.x);
    }
    if (kind == 3.) {
      metal = embroidery(vBoard);
      base = mix(base, vec3(1.,.622,.256), metal);
      base *= (.8 + .35 * sin(25. * vBoard.x + vBoard.y*.84));
    }
    vec3 sun = normalize(vec3(-.23,.47,-1.));
    float ndl = max(0., dot(normal, sun));
    float rim = 1. - max(0., dot(view, normal));
    vec3 key = vec3(.94,.558,.27) * ndl;
    vec3 cool = vec3(.244,.446,.592) * (.68 + .39 * normal.y);
    cool += vec3(.036,.068,.098) * (1. - abs(normal.y));
    vec3 halfSun = normalize(view + sun);
    float spec = pow(max(0., dot(halfSun, normal)), mix(37., 95., metal));
    vec3 hue = mix(vec3(1., .372, .084), vec3(.081, .843, 1.), smoothstep(.35, 1.66, uPhase));
    float bay = clamp(floor((p.z - 20.) / 3.6 + .5), -2., 5.);
    float y = bay == 0. ? 1.73 : mix(1.30, 1.46, mod(bay, 2.));
    vec3 toFlame = vec3(sign(p.x)*2.46, y, 20. + 3.6 * bay) - p;
    float flame = (1. + .06 * sin(4. * uTime + bay)) / (.36 + dot(toFlame,toFlame));
    float lambert = max(0.,dot(normal, normalize(toFlame)));
    float aureole = pow(max(0.,dot(normal, normalize(view + normalize(toFlame)))), 21.);
    vec3 light = cool + key + hue * flame * (1.66 * lambert + 1.1 * aureole);
    vec3 color = base * light * (.71 + .27 * grain + .31 * weather);
    color += (.14 + 1.45 * metal) * spec * vec3(1.,.67,.37);
    color += metal * base * (.27 + .49 * rim * rim + .21 * uBreak);
    if (kind == 4.) {
      vec3 mirrorRay = reflect(-view, normal);
      float path = max(0., dot(mirrorRay, normalize(vec3(0., .136, -1.))));
      float flash = pow(path, 87.) * (.18 + weather + .24 * grain);
      color += vec3(.28,.148,.067) * flash * (1. - .53 * metal);
      vec2 d = p.xz - uPlayer.xz;
      color *= 1. - .86 * exp(-5.4 * dot(d,d) - max(0.,uPlayer.y) * 2.);
    }
    if (kind == 2.) color = hue * (2.15 + 1.68 * weather + 1.13 * flame) + .21;
    if (kind == 5.) color = base * (1.17 + .56 * weather + 1.44 * uBreak);
    float depth = smoothstep(4., 54., dist);
    float mist = 1. - (1. - .82 * depth) * smoothstep(-14., -.4, p.y);
    vec3 fog = mix(vec3(.111,.19,.25), vec3(.086,.29,.321), 1. - smoothstep(-14.,-5.,p.y));
    color = mix(color, fog, mist * (.83 + .28 * field(q * .39)));
    if (p.y > .14 && dist < 1.56) {
      float dither = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.005837))));
      if (dither > smoothstep(.42,1.56,dist)) discard;
    }
    gl_FragColor = vec4(color,1.);
    ${ie}
  }
`
function Xs(/** @type {Mo.Uniforms} */ uniforms) {
  return new ShaderMaterial({
    uniforms,
    vertexShader: m4,
    fragmentShader: g4,
    side: ze,
  })
}
function q1(/** @type {Mo.Uniforms} */ uniforms) {
  return new ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 vHalo;
      varying float vIntensity;
      uniform float uTime;
      void main() {
        vHalo = uv;
        vec4 p = modelViewMatrix * vec4(position, 1.);
        vIntensity = .59 * smoothstep(.68,1.8,-p.z) * (.94 + .06 * sin(uTime * 4. + position.z));
        p.xy += uv * vec2(.98, .83);
        p.z += .19;
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader: `
      uniform float uPhase;
      varying vec2 vHalo;
      varying float vIntensity;
      void main() {
        float r = length(vHalo);
        float shine = exp(-r*4.46) + .55 * exp(-r*r*33.);
        float streak = .22 * exp(-24. * abs(vHalo.y) - abs(vHalo.x) * 2.9);
        vec3 light = mix(vec3(1.,.31,.058), vec3(.023,.49,.62), smoothstep(.35,1.66,uPhase));
        gl_FragColor = vec4(light * (shine + streak) * (1.-smoothstep(.69,1.,r)), vIntensity);
        ${ie}
      }
    `,
    side: ze,
    forceSinglePass: !0,
    transparent: !0,
    depthWrite: !1,
    blending: Rt,
  })
}
var Na = [-1, 1],
  Tr = 2 * Math.PI,
  wi = 3.6,
  Qt = 20,
  sa = [2304825, 0],
  yt = [5661815, 0],
  jt = [10136246, 0],
  ct = [11696957, 1],
  Tt = [16369520, 1],
  x4 = [13096660, 1],
  lu = [16764265, 2],
  w4 = [1209189, 3],
  U1 = [3491413, 4],
  Zs = [7467732, 5]
/** @template T */
function Va(/** @type {number} */ t, /** @type {(t:number)=>T} */ e) {
  return Array.from(
    {
      length: t + 1,
    },
    (n, a) => e(a / t),
  )
}
function y4() {
  let /** @type {number[]} */ t = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    /** @type {number[]} */ a = []
  /** @param {Mo.Palette} palette @param {number[]} [h] */
  function i([l, u], /** @type {number[]} */ f, /** @type {number[]} */ d, /** @type {number[]} */ p, h) {
    let m = t.length / 3
    for (let [v, x, g, y = 0, w = 0] of h ? [f, d, p, h] : [f, d, p])
      (t.push(v, x, g), e.push(l >> 16, (l >> 8) & 255, l & 255, u), n.push(y, w))
    ;(a.push(m, m + 1, m + 2), h && a.push(m, m + 2, m + 3))
  }
  function r(/** @type {number[][]} */ l, /** @type {number[][]} */ u, /** @type {Mo.Palette} */ f) {
    for (let index = 0; index < l.length; index++) {
      let p = (index + 1) % l.length
      l[index] === l[p]
        ? i(f, l[index], u[index], u[p])
        : u[index] === u[p]
          ? i(f, l[index], u[index], l[p])
          : i(f, l[index], u[index], u[p], l[p])
    }
  }
  function o(/** @type {number} */ l, /** @type {number} */ u, /** @type {Mo.Profile} */ f, d = 8) {
    let p
    for (let [h, m, v] of f) {
      let x =
        m === 0
          ? Array(d).fill([l, h, u])
          : Array.from(
              {
                length: d,
              },
              (g, y) => {
                let angle = (Tr * (y + 0.5)) / d
                return [l + m * Math.sin(angle), h, u + m * Math.cos(angle)]
              },
            )
      ;(p && r(p, x, /** @type {Mo.Palette} */ (v)), (p = x))
    }
  }
  function s(/** @type {number[][]} */ l, /** @type {number} */ u, /** @type {number} */ f, /** @type {Mo.Palette} */ d, p = !1) {
    /** @type {Mo.Quad|undefined} */
    let h
    for (let index = 0; index < l.length; index++) {
      let v = l[Math.max(index - 1, 0)],
        x = l[Math.min(index + 1, l.length - 1)],
        g = p ? 2 : 0,
        angle = Math.atan2(x[1] - v[1], x[g] - v[g]),
        w = u * Math.sin(angle),
        M = -u * Math.cos(angle),
        [k, z, P] = l[index],
        b = (/** @type {number} */ C, /** @type {number} */ S) => (p ? [k + f * S, z + C * M, P + C * w] : [k + C * w, z + C * M, P + f * S]),
        /** @type {Mo.Quad} */
        T = [b(-1, 1), b(1, 1), b(1, -1), b(-1, -1)]
      ;(h ? r(h, T, d) : i(d, ...T), (h = T))
    }
    i(d, .../** @type {Mo.Quad} */ (h))
  }
  function c() {
    let bufferGeometry = new BufferGeometry()
    return (
      bufferGeometry.setAttribute('position', new ce(t, 3)),
      bufferGeometry.setAttribute('surface', new cr(e, 4)),
      bufferGeometry.setAttribute('uv', new ce(n, 2)),
      bufferGeometry.setIndex(a),
      bufferGeometry.computeBoundingSphere(),
      bufferGeometry
    )
  }
  return {
    face: i,
    rib: s,
    shaft: o,
    build: c,
  }
}
/** @param {Approach} surface */
function k4({ face, rib }) {
  let n = (/** @type {number} */ a) => Math.sqrt(160.0225 - a * a)
  for (let index = 0; index < 16; index++) {
    let i = (index - 8) * 0.32,
      r = i + 0.32,
      o = n(i),
      s = n(r)
    ;(face(ct, [i, -0.005, o - 0.012], [i, 0, o + 0.01], [r, 0, s + 0.01], [r, -0.005, s - 0.012]),
      face(U1, [i, 0, o + 0.01], [i, 0, 12.84], [r, 0, 12.84], [r, 0, s + 0.01]))
  }
  ;(face(U1, [-2.56, 0, 12.84], [2.56, 0, 12.84], [2.56, 0, 38], [-2.56, 0, 38]),
    face(sa, [-2.56, -0.9, 38], [-2.56, 0, 38], [2.56, 0, 38], [2.56, -0.9, 38]),
    face(sa, [-2.56, -0.9, 12.34], [2.56, -0.9, 12.34], [2.56, -0.9, 38], [-2.56, -0.9, 38]))
  for (let a of Na) {
    let i = (/** @type {number} */ r, /** @type {number} */ o, /** @type {number} */ s, /** @type {number} */ c, /** @type {number[]} */ l) =>
      rib(
        [
          [a * r, o, 12.36],
          [a * r, o, 38],
        ],
        s,
        c,
        l,
        !0,
      )
    ;(i(2.43, -0.45, 0.45, 0.13, yt),
      i(2.54, -0.16, 0.105, 0.11, jt),
      i(2.52, -0.34, 0.034, 0.09, ct),
      i(2.49, -0.77, 0.085, 0.14, sa),
      i(2.54, -0.88, 0.03, 0.1, Tt),
      i(2.42, 0.075, 0.075, 0.225, yt),
      i(2.42, 0.16, 0.026, 0.218, jt),
      i(2.42, 0.195, 0.013, 0.193, ct))
    for (let index2 = -2; index2 < 5; index2++) {
      let o = Qt + (index2 + 0.5) * wi
      for (let s of Na) {
        let c = (/** @type {number} */ l) => [
          2.36 * a,
          -3.36 + 2.48 * Math.sin(l * 1.42),
          o + s * 1.63 * Math.cos((l * Math.PI) / 2),
        ]
        ;(rib(Va(9, c), 0.24, 0.24, yt, !0),
          rib(
            Va(9, (/** @type {number} */ l) => {
              let [u, f, d] = c(l)
              return [u + a * 0.25, f, d]
            }),
            0.055,
            0.026,
            ct,
            !0,
          ))
      }
      for (let s of [-1.2, 0, 1.2]) {
        let c = o + s
        for (let l of Na)
          rib(
            Va(6, (/** @type {number} */ u) => [2.414 * a, 0.24 + 0.39 * (1 - u * u), c + l * u * 0.53]),
            0.061,
            0.076,
            jt,
            !0,
          )
        rib(
          [
            [2.41 * a, 0.2, c],
            [2.41 * a, 0.63, c],
          ],
          0.042,
          0.084,
          ct,
          !0,
        )
      }
      ;(rib(
        [
          [2.41 * a, 0.71, o - wi / 2],
          [2.41 * a, 0.71, o + wi / 2],
        ],
        0.068,
        0.161,
        yt,
        !0,
      ),
        rib(
          [
            [2.41 * a, 0.794, o - wi / 2],
            [2.41 * a, 0.794, o + wi / 2],
          ],
          0.016,
          0.158,
          Tt,
          !0,
        ))
    }
  }
}
/** @param {Approach} surface */
function $1({ shaft }, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i) {
  shaft(
    e,
    a,
    [
      [n - 1.38 * i, 0],
      [n - 0.74 * i, 0.123 * i, Tt],
      [n - 0.68 * i, 0.143 * i, ct],
      [n - 0.53 * i, 0.067 * i, sa],
      [n - 0.34 * i, 0.172 * i, Zs],
      [n - 0.075 * i, 0.034 * i, Zs],
      [n, 0, Tt],
    ],
    5,
  )
}
function M4(/** @type {Approach} */ t, /** @type {number[][]} */ e, /** @type {number} */ n, /** @type {number} */ a) {
  let { shaft, rib } = t,
    o = 2.46 * n,
    s = Qt + a * wi,
    c = a === 0 ? 0.27 : a % 2 ? 0 : -0.16
  shaft(
    o,
    s,
    [
      [-9.25 + 0.69 * Math.sin(a * 4), 0],
      [-5.8, 0.23, ct],
      [-5.24, 0.45, sa],
      [-5.06, 0.46, Tt],
      [-4.88, 0.34, jt],
      [-3.18, 0.32, yt],
      [-2.84, 0.52, yt],
      [-2.72, 0.52, ct],
      [-1.17, 0.41, sa],
      [-0.54, 0.54, yt],
      [-0.24, 0.36, jt],
      [0.1, 0.31, yt],
      [0.28, 0.31, jt],
      [0.33, 0.3, Tt],
      [0.45, 0.21, sa],
      [1 + c, 0.16, yt],
      [1.11 + c, 0.24, jt],
      [1.15 + c, 0.26, ct],
      [1.19 + c, 0.24, Tt],
      [1.23 + c, 0.13, sa],
      [1.48 + c, 0.174, lu],
      [1.73 + c, 0.103, lu],
      [1.75 + c, 0.215, ct],
      [1.79 + c, 0.19, Tt],
      [1.94 + c, 0.072, sa],
      [2.02 + c, 0.073, Tt],
      [2.26 + c, 0, ct],
    ],
    8,
  )
  for (let l of Na)
    for (let u of Na)
      rib(
        [
          [o + l * 0.126, 1.2 + c, s + u * 0.124],
          [o + l * 0.126, 1.76 + c, s + u * 0.124],
        ],
        0.018,
        0.018,
        ct,
      )
  if ((e.push([o, 1.46 + c, s]), a < 5)) {
    ;(rib(
      Va(15, (/** @type {number} */ l) => [n * 2.68, -2.5 - 6.8 * l * (1 - l), s + l * wi]),
      0.026,
      0.033,
      Tt,
      !0,
    ),
      $1(t, n * 2.68, -4.2, s + wi / 2, 1.57))
    for (let l of Na)
      shaft(
        2.414 * n,
        s + l * 1.2,
        [
          [0.2, 0.085],
          [0.28, 0.105, Tt],
          [0.54, 0.065, yt],
          [0.66, 0.105, jt],
        ],
        5,
      )
  }
}
/** @param {Approach} surface */
function b4({ face, rib, shaft }, /** @type {number} */ a) {
  let r = a * 5.05,
    o = 20.46
  rib(
    [
      [a * 3.27, 6.36, o],
      [a * 6.19, 6.36, o],
    ],
    0.043,
    0.049,
    ct,
  )
  for (let c of Na) {
    let l = r + c * 1.07
    shaft(
      l,
      o,
      [
        [6.36 - 0.22, 0],
        [6.36, 0.091, ct],
        [6.36 + 0.11, 0.093, Tt],
        [6.36 + 0.26, 0, Tt],
      ],
      5,
    )
  }
  let s = (/** @type {number} */ c, /** @type {number} */ l) => {
    let u = 2 * c - 1
    return [
      r + a * 0.819 * u,
      6.36 - l * (5 - 0.86 * Math.abs(u) + 0.08 * Math.sin(36 * c) * Math.pow(l, 8)),
      o + 0.078 * Math.sin(c * 25 + 0.36 * l),
      c,
      l,
    ]
  }
  for (let index = 0; index < 24; index++)
    for (let index2 = 0; index2 < 16; index2++) {
      let u = index / 24,
        f = index2 / 16,
        d = (index + 1) / 24,
        p = (index2 + 1) / 16
      face(w4, s(u, f), s(d, f), s(d, p), s(u, p))
    }
}
/** @param {Approach} surface */
function Ks({ shaft }, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ r) {
  shaft(
    e,
    n,
    [
      [a, r],
      [a + 0.085 * i, r, ct],
      [a + 0.145 * i, 0.73 * r, jt],
      [a + 0.23 * i, 0.51 * r, sa],
      [a + 0.25 * i, 0.76 * r, Tt],
      [a + 0.36 * i, 0.53 * r, yt],
      [a + 0.81 * i, 0.18 * r, yt],
      [a + 0.83 * i, 0.24 * r, ct],
      [a + 0.91 * i, 0.115 * r, Tt],
      [a + i, 0, Tt],
    ],
    6,
  )
}
function z4(/** @type {Approach} */ t, /** @type {number} */ e) {
  let { shaft, rib } = t,
    i = e * 3.49,
    r = e === -1
  shaft(i, Qt, [
    [-16, 0],
    [-10, 0.59, yt],
    [-9.1, 0.94, sa],
    [-8.8, 1.07, ct],
    [-8.4, 1.09, jt],
    [-7.7, 0.88, yt],
    [-3.6, 0.96, yt],
    [-2.9, 1.38, jt],
    [-2.77, 1.38, ct],
    [-1.23, 1.24, sa],
    [-0.67, 1.34, yt],
    [-0.23, 1.36, jt],
    [0.11, 1.15, yt],
    [0.18, 1.11, ct],
    [0.44, 1, jt],
    [1.21, 0.94, yt],
    [1.28, 1.01, ct],
    [1.37, 1.01, Tt],
    [1.54, 0.87, jt],
    [4.96, 0.69, yt],
    [5.17, 0.85, jt],
    [5.28, 0.88, Tt],
    [5.42, 0.99, yt],
    [5.56, 0.97, ct],
    [5.84, 0.74, sa],
    [7.91, 0.56, yt],
    [8.14, 0.72, jt],
    [8.22, 0.74, ct],
    [8.39, 0.57, sa],
    [8.39, 0, yt],
  ])
  for (let s of Na) {
    let c = Qt + 0.684 * s
    for (let u of Na) {
      let f = i + u * 0.318
      shaft(
        f,
        c,
        [
          [1.41, 0.182],
          [1.67, 0.165, ct],
          [1.84, 0.107, Tt],
          [4.86, 0.098, x4],
          [5, 0.126, ct],
          [5.3, 0.198, Tt],
          [5.38, 0.154, sa],
          [6.58, 0.084, jt],
          [7.64, 0, ct],
        ],
        6,
      )
    }
    let l = (/** @type {number} */ angle, /** @type {number} */ f, /** @type {number} */ d) => [i + f * Math.sin(angle), 3.45 + d * Math.cos(angle), Qt + s * 0.826]
    ;(rib(
      Va(4, (/** @type {number} */ u) => l(u * Tr, 0.285, 1.34)),
      0.038,
      0.022,
      Tt,
    ),
      rib(
        Va(4, (/** @type {number} */ u) => l(u * Tr, 0.134, 0.59)),
        0.028,
        0.024,
        Zs,
      ),
      Ks(t, i + e * 0.6, Qt + s * 0.41, 5.5, r && s === 1 ? 2.1 : 4.74, 0.318))
  }
  if (!r) Ks(t, i, Qt, 8.29, 6.5, 0.73)
  else
    for (let index = 0; index < 4; index++) {
      let c = 8.61 + 0.62 * index,
        l = 0.51 - 0.09 * index
      shaft(
        i + Math.sin(index) * 0.56,
        Qt + Math.cos(index) * 0.4,
        [
          [c, 0],
          [c + 0.28, l, yt],
          [c + 0.34, l, ct],
          [c + l + 0.5, 0, sa],
        ],
        5,
      )
    }
  let o = e * 6.68
  ;(shaft(o, Qt, [
    [-11, 0],
    [-6.21, 0.41, yt],
    [-4.1, 0.49, yt],
    [-3.8, 0.61, ct],
    [-2.12, 0.46, sa],
    [-0.31, 0.67, yt],
    [0.17, 0.67, jt],
    [0.24, 0.69, ct],
    [0.68, 0.41, yt],
    [4.49, 0.31, yt],
    [4.62, 0.49, Tt],
    [4.81, 0.48, jt],
  ]),
    Ks(t, o, Qt, 4.76, r ? 5.73 : 4.21, 0.56))
  for (let s of Na) {
    let c = (/** @type {number} */ l) => [o - e * l * 3.1, s > 0 ? 4.49 + 3.59 * l * l : -3.76 + 3.63 * Math.sin(l * 1.56), Qt]
    ;(rib(Va(12, c), 0.231, 0.36, yt),
      rib(
        Va(12, (/** @type {number} */ l) => {
          let [u, f] = c(l)
          return [u, f + s * 0.15, Qt]
        }),
        0.043,
        0.39,
        ct,
      ))
  }
  b4(t, e)
}
function S4(/** @type {Approach} */ t, /** @type {number[][]} */ e) {
  let { rib, shaft } = t,
    i = 3.26
  for (let r of Na) {
    z4(t, r)
    let o = (/** @type {number} */ s, /** @type {number} */ c, /** @type {number} */ l) => [r * (i + c) * (1 - s * s), 5.47 + (4.02 + 1.24 * c) * s, Qt + l]
    for (let [s, c, l, u] of /** @type {[number,number,number,Mo.Palette][]} */ ([
      [0, 0.565, 0.48, sa],
      [-0.354, 0.136, 0.58, jt],
      [-0.51, 0.056, 0.62, Tt],
      [-0.615, 0.041, 0.46, ct],
      [0.29, 0.194, 0.54, yt],
      [0.49, 0.084, 0.59, ct],
    ]))
      rib(
        Va(20, (/** @type {number} */ f) => o(f, s, 0)),
        c,
        l,
        u,
      )
    for (let index = 1; index < 13; index++) rib([o(index / 13, -0.29, 0), o(index / 13, 0.314, 0)], 0.026, 0.53, ct)
    for (let s of Na) {
      rib(
        Va(20, (/** @type {number} */ l) => o(l, -0.202, s * 0.5)),
        0.033,
        0.024,
        Tt,
      )
      let c = (/** @type {number} */ l) => {
        let angle = Tr * l,
          f = 0.968 + 0.071 * Math.cos(10 * angle)
        return [r * 2.158 + f * Math.cos(angle), 8.87 + f * Math.sin(angle), Qt + s * 0.13]
      }
      ;(rib(Va(60, c), 0.035, 0.045, ct),
        rib(
          Va(28, (/** @type {number} */ l) => [
            r * 2.158 + 0.795 * Math.cos(l * Tr),
            8.87 + 0.795 * Math.sin(l * Tr),
            Qt + s * 0.15,
          ]),
          0.026,
          0.024,
          Tt,
        ))
      for (let index2 = 0; index2 < 5; index2++) rib([c(index2 / 5), c((index2 + 2) / 5)], 0.024, 0.037, ct)
    }
    ;(rib(
      Va(24, (/** @type {number} */ s) => [r * 3.46 * s, 9.36 - s * 0.86 - 6.1 * s * (1 - s), Qt + 0.7]),
      0.023,
      0.024,
      Tt,
    ),
      $1(t, r * 1.73, 7.42, Qt + 0.7, 0.81))
  }
  ;(Ks(t, 0, Qt, 9.87, 3.04, 0.43),
    shaft(0, Qt, [
      [8.31, 0],
      [8.57, 0.17, Zs],
      [8.86, 0.17, lu],
      [9.49, 0.71, ct],
      [9.6, 0.716, Tt],
      [10.14, 0.3, yt],
    ]),
    e.push([0, 8.67, Qt]))
}
function H1(/** @type {THREE.Group} */ t, /** @type {Mo.Uniforms} */ e) {
  let n = y4(),
    /** @type {number[][]} */
    a = []
  k4(n)
  for (let o of Na) for (let index = -2; index <= 5; index++) M4(n, a, o, index)
  S4(n, a)
  let mesh = new Mesh(n.build(), Xs(e))
  mesh.name = 'Morrow | Approach'
  let mesh2 = new Mesh(P4(a), q1(e))
  ;((mesh2.name = 'Morrow | Lanterns'), t.add(mesh, mesh2))
}
function P4(/** @type {number[][]} */ t) {
  let e = [],
    n = [],
    a = []
  for (let r of t) {
    let o = e.length / 3
    ;(e.push(...r, ...r, ...r, ...r),
      n.push(-1, -1, -1, 1, 1, 1, 1, -1),
      a.push(o, o + 1, o + 2, o, o + 2, o + 3))
  }
  let bufferGeometry = new BufferGeometry()
  return (bufferGeometry.setAttribute('position', new ce(e, 3)), bufferGeometry.setAttribute('uv', new ce(n, 2)), bufferGeometry.setIndex(a), bufferGeometry)
}
function ea(/** @type {DuelTypes.Mind} */ t) {
  return !!(t?.final && !t.final.temporary)
}
var T4 = [
  {
    phase: 0.145,
    name: 'turn',
    gain: 0.19,
  },
  {
    phase: 1.06,
    name: 'strike',
    gain: 0.32,
  },
  {
    phase: 1.31,
    name: 'heartbeat',
    gain: 0.56,
  },
  {
    phase: 1.51,
    name: 'ascent',
    gain: 0.26,
  },
]
function V1(/** @type {PresentationTypes.Mixer} */ t) {
  return (/** @type {number} */ e, /** @type {number} */ n, a = 2) => {
    if (!(n <= e || !t.audible || !t.levels.effects))
      for (let i of T4)
        (i.name === 'turn' && a !== 1) || e >= i.phase || n < i.phase || /** @type {NonNullable<typeof t.hall>} */ (t.hall).play(i.name, i.gain)
  }
}
function uu(/** @type {Mo.Uniforms} */ t) {
  return (
    (t.uHallWave ??= {
      value: [new Vector4(0, 0, 0, 0), new Vector4(0, 0, 0, 0)],
    }),
    t.uHallWave.value
  )
}
var Qs = `
  uniform vec4 uHallWave[2];
  vec3 hallTint(float amplitude) {
    return abs(amplitude)*mix(vec3(.17,.52,1.),vec3(1.,.54,.16),step(0.,amplitude));
  }`,
  Js = 72,
  /** @type {Record<string,number>} */
  C4 = {
    reversal: 1,
    airReverse: 0.92,
    turnback: 0.84,
    shatter: 0.7,
    turnblade: -0.52,
    resonate: -0.38,
    release: -0.47,
    shear: -0.46,
    cleave: -0.52,
    perfectCut: -0.56,
    mirrorBurst: -0.34,
    egress: -0.42,
    slam: -0.44,
    airCrash: -0.54,
    vision: -0.26,
    survive: 0.28,
    restore: 0.58,
  }
function fu(/** @type {THREE.Scene} */ t, /** @type {Mo.Uniforms} */ e) {
  let [n, a] = uu(e),
    environmentIntensity = t.environmentIntensity,
    r = 0
  function o() {
    ;((r = 0), n.set(0, 0, 0, 0), a.copy(n), (t.environmentIntensity = environmentIntensity))
  }
  function s(/** @type {THREE.Vector4} */ f, /** @type {number} */ d) {
    f.w && ((f.z += d * Js), f.z >= 92 && (f.w = 0))
  }
  function c(/** @type {IdleTypes.PlanarPoint} */ position, /** @type {number} */ d) {
    if (n.w && n.z < Js * 0.135) {
      if (Math.abs(d) <= Math.abs(n.w)) return
    } else a.copy(n)
    n.set(position.x, position.z, 0, d)
  }
  function l(/** @type {THREE.Vector4} */ f) {
    let d = f.z / Js
    return Math.abs(f.w) * K.smoothstep(d, 0, 0.046) * (1 - K.smoothstep(d, 0.046, 0.24))
  }
  function u(/** @type {DuelTypes.BattleView} */ f, /** @type {number} */ d, /** @type {boolean} */ p) {
    let { foe, events } = f,
      { phase, split, stage, targetPhase } = foe.mind,
      w = stage === 'turn' && r < 1.31 && phase >= 1.31,
      M = targetPhase === 2 && phase < 1.31
    if (p || f.result || ea(foe.mind) || foe.mind.verdict || split || M) {
      ;(o(), (r = phase))
      return
    }
    if (((r = phase), !d)) return
    ;(s(n, d), s(a, d), w && (a.set(0, 0, 0, -0.78), n.set(0, 0, -Js * 0.215, 0.58)))
    let k = 0,
      z
    for (let event of /** @type {(DuelTypes.DuelEvent & {pane:number;cue:string;perfect:boolean})[]} */ (events)) {
      let b = event.kind === 'parry' ? (event.perfect ? 0.82 : 0.48) : event.kind === 'morrow' ? C4[event.cue] : 0
      b && Math.abs(b) > Math.abs(k) && ((k = b), (z = event.site ?? (event.pane >= 0 ? mirrorPaneCenter(event.pane) : event)))
    }
    ;(k && c(/** @type {IdleTypes.PlanarPoint} */ (z), k), (t.environmentIntensity = environmentIntensity * (1 + 0.61 * Math.max(l(n), l(a)))))
  }
  return {
    update: u,
    reset: o,
    dispose: o,
  }
}
var N1 = `
  uniform vec3 uSource;
  const vec3 silver = vec3(.58,.77,1.);
  const vec3 pearl = vec3(1.,.91,.74);
`,
  _4 = `
  varying vec3 vRay;
  uniform mat3 uRoll;
  uniform float uShadow;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  uniform float uPhase;
  uniform float uInversion;
  ${N1}
  ${Kt}
  ${Qs}

  // The same front that gilds the stone climbs into the gas beyond it.
  // Fold the light into the existing dust field so the stars catch in
  // succession even if the eclipse is behind the camera.
  vec3 afterglow(vec4 wave, vec3 ray, float vapor, float glints) {
    if (wave.w == 0. || wave.z <= 0.) return vec3(0.);
    float reach = wave.z + dot(normalize(vRay).xz,wave.xy);
    float crest = .008*(reach-25.);
    float fold = .18*(vapor-.5)+.055*ray.x*ray.z;
    float offset = ray.y + fold - crest;
    float hot = exp(-abs(offset)*68.);
    float veil = exp(-abs(offset)*12.);
    float curtain = .5+.5*sin(97.*ray.x+53.*ray.z+34.*vapor);
    float shaft = curtain*curtain*curtain*smoothstep(-.03,.1,offset);
    float curve = smoothstep(0.,16.,wave.z)*(1.-smoothstep(42.,92.,wave.z));
    float light = (.06+.23*shaft)*veil + hot*(.036+.14*vapor) + 3.*veil*glints;
    return hallTint(wave.w)*curve*light;
  }

  vec3 abyss(vec3 ray, float vapor, float alignment) {
    float horizon = exp(-abs(ray.y+.062)*4.8);
    float glow = pow(max(0.,alignment),4.);
    vec3 blue = vec3(.28,.51,.89);
    float light = (.021+.17*glow)*horizon;
    vec2 flow = ray.xz/(.39+abs(ray.y));
    float clouds = cloud(flow*3.6 + vapor + vec2(.017*uTime,0.));
    float fog = smoothstep(.21,.83,clouds*.61+vapor*.39);
    float curtain = field(normalize(ray.xz+vec2(.00001))*26.+vec2(.09*uTime,ray.y*.74));
    vec3 c = blue*(.0028+light*(.31+1.25*fog*fog));
    c += vec3(.41,.67,1.)*(.11+.89*curtain)*light*glow;
    c += vec3(1.,.56,.27)*(.007+.055*glow)*pow(horizon,5.)*(.2+fog);
    return c;
  }

  vec3 corona(vec2 uv,float r,float w,vec3 bg) {
    vec2 d = uv/max(r,.0001);
    float bend = field(d*21. + .09*uTime);
    float fire = field(d*83. - .17*uTime);
    float h = abs(r-1.);
    float flakes = .3+.7*max(0.,dot(d,vec2(-.8,.6)));
    float ring = 1.-smoothstep(.009,.018+w,h);
    float plasma = exp(-h*(7.+12.*bend));
    vec3 amber = vec3(1.,.48,.18);
    vec3 c = bg+silver*(.16*exp(-r*.52)+.62*exp(-r*1.53));
    c += amber*(.28+.8*fire)*exp(-h*(3.+6.*bend))*flakes;
    c += pearl*(ring*4.8 + plasma*(.98+1.2*fire))*flakes;
    c *= .009+.991*smoothstep(.937,1.,r);
    float belt = uv.y + uv.x*.145;
    float arc = abs(belt-.036*sin(uv.x*1.6));
    float spread = exp(-abs(uv.x)*.43);
    float dust = field(vec2(uv.x*1.3+uTime*.3,belt*48.));
    float disk = exp(-arc*7.)*spread;
    c += amber*disk*(.24+.76*dust)*(.31+.69*smoothstep(.6,1.,r));
    c += pearl*spread*exp(-arc*62.)*(.18+1.4*dust);
    c += pearl*exp(-length(uv-vec2(-.72,.69))*7.)*3.1;
    return c;
  }

  // Fixed celestial features make the rotation legible even when the
  // eclipse is behind the viewer. Use two offset grids to break repetition.
  float stars(vec2 p, float density) {
    vec2 cell = floor(p);
    vec3 h = fract(cell.xyx*vec3(.1031,.103,.0973));
    h += dot(h,h.yzx+33.33);
    vec3 seed = fract((h.xxy+h.yzz)*h.zyx);
    vec2 q = fract(p)-.15-.7*seed.xy;
    float focus = exp(-dot(q,q)*220.);
    return focus*smoothstep(1.-density,1.,seed.z);
  }

  void main() {
    // The clear mirror still needs a black sky in the reflected camera.
    if (uDuel.x >= 1.) {
      gl_FragColor = vec4(0.,0.,0.,1.);
      return;
    }
    vec3 ray = normalize(vRay)*uRoll;
    vec3 toLight = (uSource - cameraPosition)*uRoll;
    vec3 axis = normalize(toLight);
    vec3 side = normalize(cross(axis,vec3(0.,1.,0.)));
    vec3 up = cross(side,axis);
    float memory = smoothstep(.08,1.,uPhase);
    float turn = uInversion;
    float surge = 4.*turn*(1.-turn);
    float size = 1. + .82*memory + 1.45*turn + 1.7*surge;
    float rift = uTransit.x;
    float cosmos = max(rift,uTransit.y);
    size += rift*6.8 + 1.38*uTransit.y + 2.5*surge;
    size *= uDuel.z;
    vec2 uv = vec2(dot(ray,side),dot(ray,up))*length(toLight)/size;
    float r = length(uv);
    float w = max(.009,fwidth(r));
    float front = max(dot(axis,ray),0.);
    float mist = exp(-abs(ray.y+.015)*9.);
    vec2 flow = ray.xz/(.21+abs(ray.y)) + vec2(.014*uTime,0.);
    float vapor = cloud(flow*2.4+cloud(flow*.8));
    float veil = .61+.68*vapor;
    vec3 c = silver*(.0019+.012*mist*veil);
    float dusk = memory*(1.-turn);
    c += vec3(.47,.035,.023)*dusk*(.016+.122*mist*vapor);
    if (turn > 0.) {
      vec3 voidLight = abyss(ray,vapor,front);
      c = mix(c,voidLight,smoothstep(.0,.64,turn));
    }
    vec2 fieldPos = vec2(atan(ray.x,-ray.z),asin(clamp(ray.y,-1.,1.)));
    float belt = abs(ray.y+.21*ray.x+.052*ray.z);
    float streak = exp(-belt*17.);
    float sparks = stars(fieldPos*67.,.031) + stars(fieldPos*131.+9.,.062)*.53;
    vec3 fire = mix(vec3(1.,.29,.11),silver,smoothstep(.15,.81,turn));
    c += fire*(.2+.8*memory)*(sparks*(.21+streak+surge)+streak*veil*(.003+.052*memory+.13*surge));
    c += silver*surge*.036*veil;
    if (cosmos > .0) {
      float stream = abs(ray.y+.46*ray.x+.22*ray.z+.23*(vapor-.5));
      float lane = exp(-stream*5.);
      float nebula = pow(vapor,3.)*(.2+lane)*(.52+.48*front);
      vec3 aurora = mix(vec3(.12,.37,.93),vec3(.53,.26,.68),smoothstep(-.7,.8,ray.x));
      c += cosmos*(aurora*(.027+.83*nebula)+silver*(sparks*(.85+2.*lane)+.04*lane));
      c += cosmos*pearl*(pow(lane,5.)*nebula*.43+mist*front*.046);
    }
    for (int i=0; i<2; i++) c += afterglow(uHallWave[i],ray,vapor,sparks);
    c *= 1.-smoothstep(.03,.69,uDuel.x);
    if (front > .0) {
      float limb = abs(r-.64);
      float edge = 1.-smoothstep(.028,.028+w,limb);
      float flake = .56+.44*max(0.,dot(normalize(uv+vec2(.001)),vec2(-.6,.8)));
      float streak = exp(-abs(uv.y-.49)*32.-abs(uv.x+.44)*1.78);
      float glare = exp(-length(uv-vec2(-.415,.49))*5.);
      float halo = .087*exp(-r*.132)+.41*exp(-r*.64);
      float beam = exp(-abs(uv.x)*1.15-abs(uv.y)*.19);
      vec3 disc = c+silver*(halo*veil+.12*beam);
      disc += pearl*(edge*3.9+1.6*exp(-limb*9.))*flake;
      disc *= .033+.967*smoothstep(.48,.63,r);
      disc += pearl*(glare*6.+streak*.71);
      disc += vec3(1.,.051,.017)*memory*exp(-abs(r-.73)*10.)*(.47+.76*vapor);
      disc *= mix(vec3(1.),vec3(1.,.24,.16),memory*exp(-r*.32));
      if (turn > 0.) disc = mix(disc,corona(uv,r,w,c),smoothstep(.0,.56,turn));
      if (rift > .0) disc = mix(disc,corona(uv,r,w,c),smoothstep(.01,.19,rift));
      if (uDuel.y > .55) {
        // The contracting ring concentrates into a single pearl of light.
        float last = smoothstep(.66,.84,uDuel.y);
        float sliver = exp(-abs(uv.y)*1.7-abs(uv.x)*.084);
        disc += pearl*last*(5.*exp(-r*1.38)+.78*sliver);
      }
      c = mix(c,disc,smoothstep(.52,.95,front));
    }
    vec3 nightfall = mix(vec3(.13,.016,.021),vec3(.009,.026,.078),turn);
    vec3 shadow = nightfall*(.03+mist*veil*.48) + fire*sparks*.38;
    c = mix(c,shadow,uShadow)*(1.-uTransit.z);
    c *= 1.-smoothstep(uDuel.y > 0. ? .85 : .28,1.,uDuel.x);
    if (rift > .0 && rift < 1.) {
      float crack = abs(atan(uv.y,uv.x));
      float peel = length(vec2(ray.x,ray.y-.16))+.12*field(vec2(crack*12.,.5));
      c += silver*exp(-abs(peel-rift*1.4)*31.)*.49*sin(rift*3.14159);
    }
    gl_FragColor = vec4(c,1.);
    ${ie}
  }`,
  du = `
  varying vec3 vPoint;
  ${N1}
  vec3 stoneColor() {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 light = normalize(uSource-vPoint);
    float alignment = max(dot(n,light),0.);
    float glint = pow(max(dot(reflect(-eye,n),light),0.),42.);
    float edge = pow(1.-abs(dot(n,eye)),4.);
    float exposure = 1./(1.+.005*dot(uSource-vPoint,uSource-vPoint));
    float haze = exp(-abs(vPoint.y)*.24)*smoothstep(14.,62.,distance(cameraPosition,vPoint));
    vec3 c = silver*(.0013+.0045*haze+.012*exposure*alignment);
    c += silver*(.079*edge*alignment+.48*glint)*exposure;
    return c;
  }`,
  Y1 = `
  ${du}
  void main() {
    gl_FragColor = vec4(stoneColor(),1.);
    ${ie}
  }`
function X1(/** @type {THREE.Group} */ t, /** @type {Mo.Uniforms} */ uniforms) {
  uu(uniforms)
  let mesh = new Mesh(
    new ur(2, 2, 2),
    new ShaderMaterial({
      uniforms,
      vertexShader: Ms.vertexShader,
      fragmentShader: _4,
      side: fs,
      depthWrite: !1,
    }),
  )
  ;((mesh.frustumCulled = !1), (mesh.renderOrder = 2), t.add(mesh))
}
function K1(/** @type {THREE.Scene} */ t, /** @type {THREE.Vector3} */ e) {
  let directionalLight = new DirectionalLight(14083839, 3.5)
  directionalLight.position.copy(e)
  let hemisphereLight = new HemisphereLight(7375010, 14150911, 0.26)
  return (
    (t.environmentIntensity = 0.36),
    t.add(directionalLight, hemisphereLight),
    (/** @type {number} */ i, /** @type {{z:number} | null} */ r, o = 0) => {
      ;(directionalLight.position.copy(e),
        r && (directionalLight.position.z -= r.z),
        (directionalLight.intensity = 3.5 - 0.65 * i + 3.8 * i * (1 - i) + 0.42 * o),
        (hemisphereLight.intensity = 0.31 + i * 0.19 + (r ? 0.36 : 0) + 0.19 * o))
    }
  )
}
var Z1 = {
  vertexShader: `
    attribute vec4 finishData;
    uniform float uInversion;
    uniform mat3 uRoll;
    uniform vec4 uDuel;
    varying vec3 vPoint;
    varying vec4 vStone;
    varying float vDepth;
    void main() {
      vec3 p = position;
      float island = floor(finishData.w*.25);
      vStone = vec4(finishData.rgb/255.,finishData.w-island*4.);
      if (island > .5) {
        // Distant choir descends into view as the world rolls. Author it
        // overhead in the final pose, then transform with the nearer arches.
        p.xy *= -1.;
        float delay = island > 7.5 ? .16+.11*sin(position.x) : .36;
        float lift = smoothstep(delay,.94,uInversion);
        p.y -= (1.-lift)*78.;
        if (island > 7.5) p.y -= 12.;
      } else {
        // Keep the entire arcade rigid. The nearer piers must pass exactly
        // through horizontal at half turn, without jumping across the plane.
        p.y += smoothstep(.64,1.,uInversion)*2.7;
      }
      // Leave the approaching arena a clear corridor at the midpoint.
      p.xz *= 1.+1.32*4.*uInversion*(1.-uInversion);
      vDepth = length(p.xz);
      vPoint = uRoll*p;
      // The suspended choir rises, the lower arcade dives. The two
      // districts part on opposite helices outside the combat circle.
      if (uDuel.y > 0.) {
        float crown = step(.5,island);
        float direction = 2.*crown-1.;
        float travel = smoothstep(.03+.12*crown,.61+.09*crown,uDuel.y);
        float a = direction*travel*.72;
        vPoint.xz = mat2(cos(a),sin(a),-sin(a),cos(a))*vPoint.xz*(1.+travel*.42);
        vPoint.y += direction*travel*travel*(32.+13.*crown);
      }
      gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
    }`,
  fragmentShader: `
    varying float vDepth;
    varying vec4 vStone;
    uniform float uInversion;
    uniform float uPhase;
    uniform vec4 uTransit;
    uniform vec4 uDuel;
    uniform float uTime;
    ${du}
    ${Qs}

    // Light runs up the piers and then across the rose windows. Its front
    // catches metal inlay sharply, leaving a softer afterimage in the glass.
    vec3 resonance(vec4 wave, float edge, float facing) {
      if (wave.w == 0. || wave.z <= 0.) return vec3(0.);
      float lag = wave.z-length(vPoint.xz-wave.xy)-.91*abs(vPoint.y);
      float crest = exp(-abs(lag)*.36);
      float tail = smoothstep(-4.,2.,lag)*(1.-smoothstep(1.,28.,lag));
      float trim = step(.5,vStone.w);
      float enamel = step(1.5,vStone.w);
      float rim = (.25+.75*edge+.48*facing)*(.06+.61*trim);
      vec3 glow = hallTint(wave.w)*(rim*(crest+.22*tail)+enamel*(.97*crest+.63*tail));
      return glow*(1.-smoothstep(65.,92.,wave.z));
    }
    void main() {
      float wake = smoothstep(.09,.92,uPhase);
      float surge = 4.*uInversion*(1.-uInversion);
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 light = normalize(uSource-vPoint);
      vec3 eye = normalize(cameraPosition-vPoint);
      float distanceFade = smoothstep(23.,66.,vDepth);
      float facing = max(0.,dot(n,light));
      float edge = pow(1.-abs(dot(n,eye)),3.);
      float glint = pow(max(0.,dot(reflect(-eye,n),light)),24.);
      float polish = vStone.w > .5 ? 1. : .17;
      vec3 color = stoneColor();
      vec3 tint = mix(vec3(.59,.71,1.),vec3(1.,.37,.18),wake*(1.-uInversion));
      float wash = facing*.67+.3*max(0.,n.y)+.23*edge;
      color += tint*wash*(.003+.024*vStone.b*vStone.b)*(.48+.82*wake+surge);
      color += tint*polish*(.19*edge*facing+.58*glint)*(.11+wake);
      if (vStone.w >= 1.5) {
        float flame = .78+.22*sin(1.8*uTime+.38*vPoint.x+vPoint.y);
        vec3 enamel = mix(vec3(.22,.53,1.),vec3(1.,.54,.19),step(2.5,vStone.w));
        color += enamel*flame*(.017+wake*.13+surge*.49)*(.22+.79*facing);
      }
      float fog = exp(-abs(vPoint.y)*.061);
      float horizon = .22+.78*fog;
      vec3 mist = vec3(.22,.39,.65)*(.028+.064*wake+.08*surge);
      color = mix(color,mist*horizon,.52*distanceFade);
      color += silver*(.006+.012*wash)*uInversion;
      if (vStone.w > 1.5 && vDepth > 46.) {
        color += mix(vec3(.17,.52,1.),vec3(1.,.55,.17),step(2.5,vStone.w))*
          (.24+.23*sin(vPoint.y*.61+uTime*.45))*uInversion;
      }
      for (int i=0; i<2; i++) color += resonance(uHallWave[i],edge,facing);
      color *= 1.-.57*uInversion*smoothstep(.0,9.,-vPoint.y);
      if (uDuel.x > 0.) {
        // The last light passes through the actual tracery as it departs.
        float cut = abs(vPoint.y)-uDuel.y*60.+5.;
        float seam = exp(-.68*abs(cut))*smoothstep(.01,.19,uDuel.y);
        color += mix(silver,pearl,step(2.5,vStone.w))*seam*(.064+.48*edge+.12*polish);
        color *= 1.-smoothstep(.08,.7,uDuel.x);
      }
      gl_FragColor = vec4(color*(1.-uTransit.z),1.);
      ${ie}
    }`,
}
var J1 = {
    vertexShader: `
    attribute vec4 finishData;
    uniform float uPhase;
    varying vec4 vStone;
    varying vec3 vPoint;
    void main() {
      vPoint = position;
      float island = floor(finishData.w * .25);
      vStone = vec4(pow(finishData.rgb / 255.,vec3(2.2)), finishData.w - 4. * island);
      if (island > .5) {
        float stagger = abs(island-3.) * .1;
        float ascent = smoothstep(1.02 + stagger,1.78 + stagger,uPhase);
        if (ascent == 0.) {
          gl_Position = vec4(0.,0.,2.,1.);
          return;
        }
        vPoint.y -= 30. * (1. - ascent);
      }
      gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
    }
  `,
    fragmentShader: `
    varying vec3 vPoint;
    varying vec4 vStone;
    uniform float uPhase;
    uniform float uBreak;
    ${Kt}
    ${cu}

    void main() {
      vec3 p = vPoint;
      vec3 n = normalize(cross(dFdx(p),dFdy(p)));
      vec3 view = normalize(cameraPosition - p);
      vec2 plane = p.xz + p.y * vec2(.72,-.61);
      float fleck = field(plane * 19.);
      float stain = field(vec2(dot(p.xz,vec2(3.15,-4.1)),p.y*.84));
      float patina = .57 + .32*stain + .21*fleck + .13*field(plane * .83);
      float vertical = .5 + .5*n.y;
      float sky = .26 + .74 * vertical;
      float grazing = 1. - clamp(dot(n,view),0.,1.);
      vec3 sun = normalize(vec3(-.22,.44,-1.));
      float amber = max(0.,dot(n,sun));
      float edge = grazing*grazing * (.4 + .6*amber);
      float wash = exp(-abs(p.y-.6)*.30);
      vec3 cold = mix(vec3(.027,.093,.14),vec3(.31,.53,.65),sky*sky);
      vec3 sunTint = mix(vec3(1.,.49,.265),vec3(.98,.34,.43),.5*uPhase);
      vec3 fire = sunTint * (1.37*amber + .76*edge);
      vec3 up = vec3(.042,.51,.54) * wash * (1.-.77*vertical);
      float flare = uBreak * (.54 + .46*sin(1.9*p.y - uTime*7.));
      vec3 color = vStone.rgb * (cold + fire + up) * patina;

      if (vStone.w < .5) {
        float stripe = abs(fract(p.y*1.24 + .013*stain) - .5);
        float joint = 1.-smoothstep(.0,.022+fwidth(p.y),stripe);
        color *= 1. - joint * .33 * (1.-abs(n.y)) * (1.-smoothstep(.07,.24,fwidth(p.y)));
      } else if (vStone.w < 1.5) {
        float glint = pow(max(0.,dot(n,normalize(sun+view))),22.);
        color += vStone.rgb * (.15 + 1.3*edge + .34*amber + .8*flare + 3.8*glint);
      } else {
        float glass = .73 + .4*fleck + .33*stain;
        float warm = step(.9,vStone.r) * (1.-step(.74,vStone.b));
        vec3 jewel = mix(vStone.rgb,vec3(.077,.85,1.),warm*smoothstep(.35,1.66,uPhase));
        vec3 lit = jewel * (glass + .26*uPhase + 2.5*flare);
        color = lit * (vStone.w > 2.5 ? 2.2 : .82);
      }

      float depth = length(cameraPosition - p);
      float vapor = field(plane * .17 + uTime * vec2(.016,.033));
      float pool = 1.-smoothstep(-4.,3.6,p.y + 1.68*(vapor-.5));
      float veiling = 1. - exp(-.00033*depth*depth);
      vec3 distant = mix(vec3(.048,.102,.166),vec3(.135,.148,.207),smoothstep(3.,18.,p.y));
      vec3 fogTint = mix(distant,vec3(.086,.29,.321),pool * (.59+.41*vapor));
      if (p.y < -1.) {
        float sea = 1.-smoothstep(-5.2,-.9,p.y+.57*vapor);
        fogTint = mix(fogTint,mist(vec3(p.x,-7.,p.z)),sea);
      }
      float fog = clamp(veiling * .73 + .57*pool + .32*(1.-smoothstep(-6.,-1.,p.y)),0.,.98);
      gl_FragColor = vec4(mix(color,fogTint,fog),1.);
      ${ie}
    }
  `,
  },
  Q1 = {
    vertexShader: `
    varying vec2 vUv;
    varying vec3 vPoint;
    void main() {
      vUv = uv;
      vPoint = position;
      gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
    }
  `,
    fragmentShader: `
    varying vec2 vUv;
    varying vec3 vPoint;
    uniform float uBreak;
    uniform float uPhase;
    ${Kt}

    void main() {
      vec3 p = vPoint;
      float x = vUv.x;
      float fall = vUv.y;
      float seed = dot(p.xz,vec2(.13,.27));
      float streak = sqrt(.11 + fall);
      float ripple = field(vec2(x*9. + seed,streak*.8 - uTime*.81));
      float wave = streak * 3. - uTime * 4.6;
      float drops = field(vec2(x*33. + .8*ripple,wave));
      float silk = field(vec2(x*73. + .5*ripple,wave*1.32));
      float density = .32*ripple + .42*drops + .26*silk;
      float lip = 1.-smoothstep(.0,.39,fall);
      float veil = 1.-smoothstep(.56,1.,abs(x)+.41*(ripple-.45));
      veil *= smoothstep(-5.,-.7,p.y) * (.19 + .74*density + .22*lip);
      vec3 stream = mix(vec3(.046,.27,.31),vec3(.44,.87,.85),density);
      stream += vec3(.72,.79,.76)*(.35*lip + .63*smoothstep(.62,.92,density));
      gl_FragColor = vec4(stream * (.72+.1*uPhase+.28*uBreak),veil);
      ${ie}
    }
  `,
  }
var An = 2 * Math.PI,
  pu = 25.5,
  tc = (28 * An) / 360,
  Jn = (Math.PI - 2 * tc) / 5,
  Ar = Math.sin(Jn / 2) * pu,
  da = [-1, 1],
  js = 16
function dn(/** @type {number} */ t, e = 0) {
  return [t >> 16, (t >> 8) & 255, t & 255, e]
}
var aa = dn(2503750),
  Mt = dn(4546936),
  it = dn(7836835),
  $t = dn(12043199),
  Ra = dn(14406853),
  It = dn(10708545, 1),
  tt = dn(15315556, 1),
  Cr = dn(16759401, 3),
  tm = dn(2652055, 2),
  _r = dn(4571584, 2),
  hu = dn(12320747, 3)
function L4() {
  /** @type {number[]} */
  let t = [],
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ n = [],
    /** @type {number[]} */
    a = [],
    /** @type {number[]} */ i = [],
    /** @type {number[]} */ r = [],
    /** @type {number} */ o,
    /** @type {number} */ s,
    /** @type {number} */ c,
    /** @type {number} */ l,
    /** @type {number} */ u
  function f(/** @type {number} */ angle, /** @type {number} */ g, y = 0, w = 0) {
    ;((o = g), (l = y), (u = w), (s = Math.cos(angle)), (c = Math.sin(angle)))
  }
  function d(/** @type {number} */ x, /** @type {number} */ g, /** @type {number} */ y) {
    let w = o - y
    return [s * x + c * w, l + (u ? -g : g), c * x - s * w]
  }
  /** @param {Mo.Palette} palette @param {number[]} [P] */
  function p([x, g, y, w], /** @type {number[]} */ M, /** @type {number[]} */ k, /** @type {number[]} */ z, P) {
    let b = t.length / 3
    for (let T of P ? [M, k, z, P] : [M, k, z]) (t.push(...d(.../** @type {[number,number,number]} */ (T))), e.push(x, g, y, w + 4 * u))
    ;(n.push(b, b + 1, b + 2), P && n.push(b, b + 2, b + 3))
  }
  function h(/** @type {number} */ x, /** @type {number} */ g, /** @type {Mo.Profile} */ y, w = 8) {
    function M(/** @type {number} */ z) {
      let angle = ((z + 0.5) * An) / w,
        sine = Math.sin(angle),
        cosine = Math.cos(angle)
      return y.map(([C, S]) => [x + sine * S, C, g + cosine * S])
    }
    let k = M(0)
    for (let index = 1; index <= w; index++) {
      let P = M(index)
      for (let index2 = 1; index2 < y.length; index2++) {
        let T = /** @type {Mo.Palette} */ (y[index2][2])
        y[index2][1]
          ? y[index2 - 1][1]
            ? p(T, k[index2 - 1], P[index2 - 1], P[index2], k[index2])
            : p(T, k[index2 - 1], P[index2], k[index2])
          : p(T, k[index2 - 1], P[index2 - 1], k[index2])
      }
      k = P
    }
  }
  function m(/** @type {number} */ x, /** @type {number} */ g, /** @type {number} */ y, /** @type {number} */ w) {
    let M = a.length / 3
    for (let index = 0; index <= 10; index++) {
      let z = index / 10,
        P = z * z * (g + 5)
      for (let T of da) (a.push(...d(x + T * w * (1 + 0.44 * z), g - P, y + 1.9 * z)), i.push(T, P))
      let b = M + 2 * index
      index && r.push(b - 2, b, b + 1, b - 2, b + 1, b - 1)
    }
  }
  function v(/** @type {THREE.Group} */ x, /** @type {Mo.Uniforms} */ uniforms, /** @type {boolean} */ y, /** @type {number} */ w) {
    let bufferGeometry = new BufferGeometry()
    ;(bufferGeometry.setAttribute('position', new ce(t, 3)),
      bufferGeometry.setAttribute('finishData', new cr(e, 4)),
      bufferGeometry.setIndex(n),
      bufferGeometry.computeBoundingSphere())
    let mesh = new Mesh(
      bufferGeometry,
      new ShaderMaterial({
        ...(y ? Z1 : J1),
        uniforms,
        side: ze,
      }),
    )
    if (((mesh.name = 'Mirror cloister'), x.add(mesh), y))
      return (bufferGeometry.setDrawRange(0, w), (/** @type {boolean} */ b) => bufferGeometry.setDrawRange(0, b ? /** @type {THREE.BufferAttribute} */ (bufferGeometry.index).count : w))
    let bufferGeometry2 = new BufferGeometry()
    ;(bufferGeometry2.setAttribute('position', new ce(a, 3)), bufferGeometry2.setAttribute('uv', new ce(i, 2)), bufferGeometry2.setIndex(r))
    let mesh2 = new Mesh(
      bufferGeometry2,
      new ShaderMaterial({
        ...Q1,
        uniforms,
        transparent: !0,
        depthWrite: !1,
        side: ze,
        forceSinglePass: !0,
      }),
    )
    ;((mesh2.name = 'Spillways'), x.add(mesh2))
  }
  return {
    align: f,
    face: p,
    shaft: h,
    cascade: m,
    mount: v,
    get indexCount() {
      return n.length
    },
  }
}
function Ya(/** @type {ReturnType<typeof L4>} */ { shaft }, /** @type {number} */ e, /** @type {number} */ n, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ r) {
  shaft(
    e,
    a,
    [
      [n, i],
      [n + 0.13 * r, 1.17 * i, $t],
      [n + 0.17 * r, 1.17 * i, tt],
      [n + 0.24 * r, 0.93 * i, it],
      [n + 0.74 * r, 0.33 * i, Mt],
      [n + 0.78 * r, 0.46 * i, It],
      [n + 0.82 * r, 0.25 * i, tt],
      [n + r, 0, Ra],
    ],
    6,
  )
}

export {
  Xs,
  H1,
  ea,
  V1,
  fu,
  Y1,
  X1,
  K1,
  An,
  pu,
  tc,
  Jn,
  Ar,
  da,
  js,
  aa,
  Mt,
  it,
  $t,
  Ra,
  It,
  tt,
  Cr,
  tm,
  _r,
  hu,
  L4,
  Ya,
}
