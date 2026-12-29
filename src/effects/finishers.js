import { a as Xe } from '../animation/hammer.js'
import { b as $e } from '../animation/cloth.js'
import { bossTexture } from '../config/quality.js'
import { a as R, b as j, c as et, d as tt } from './impact.js'
import { g as Ze } from '../scenes/citadel.js'
import { a as k, b as Z, c as Qe, g as qe } from '../shaders/forge-glsl.js'
import { k as Je } from './particles.js'
import { g as Ye } from '../animation/skeleton.js'
import { graphicsPresets, resolveGraphics, graphicsSettings } from '../config/graphics.js'
import { observeViewport } from '../rendering/viewport.js'
import { s as je } from './brush-strokes.js'
import {
  $ as Pe,
  $d as Ve,
  Bd as Ne,
  Fc as he,
  Fe as Ge,
  Gc as P,
  Ic as C,
  Id as He,
  Kc as Le,
  Mb as Ae,
  Mc as pe,
  Ne as Oe,
  Oc as V,
  Qc as ke,
  Td as Ie,
  Vc as N,
  X as _e,
  Xc as Re,
  Y as Ce,
  Z as De,
  Zc as me,
  Zd as O,
  _ as ie,
  _d as z,
  aa as ze,
  ba as Fe,
  dd as H,
  e as Te,
  fd as G,
  j as ye,
  k as Me,
  m as W,
  md as Ue,
  nc as Be,
  nd as q,
  sa as Ee,
  za as Q,
} from '../vendor/three-webgl.js'
import { distanceBetween } from '../animation/idle.js'
import { useWebP } from '../core/assets.ts'
var U = Math.PI * 2,
  ve = U / 12,
  B = [5392976, 0],
  D = [2235945, 0],
  J = [8615029, 0],
  _ = [13207107, 1],
  A = [16762219, 1],
  ee = [16741148, 2],
  ot = [10098220, 3],
  ae = [16761445, 3],
  wt = [16745488, 4],
  F = [3419973, 5],
  it = [16742202, 5],
  St = [3552328, 6]
function Tt() {
  let n = [],
    e = [],
    o = [],
    a = [],
    t = new N(),
    i,
    r,
    s
  function l(p, g) {
    ;((i = g), (r = Math.cos(p)), (s = Math.sin(p)))
  }
  function c(p, g, v) {
    return [r * p + s * (i - v), g, s * p - r * (i - v)]
  }
  function u([p, g], v, S, T, M) {
    let m = n.length / 3
    t.setHex(p)
    for (let [w, x, b, y = w, E = x] of M ? [v, S, T, M] : [v, S, T])
      (n.push(...c(w, x, b)), e.push(t.r, t.g, t.b, g), a.push(y, E))
    ;(o.push(m, m + 1, m + 2), M && o.push(m, m + 2, m + 3))
  }
  function f(p, g, v, S, T, M, m) {
    let w = p - S / 2,
      x = p + S / 2,
      b = v - M,
      y = g + T,
      E = [w, g, v],
      L = [x, g, v],
      I = [x, y, v],
      fe = [w, y, v]
    ;(u(m, E, L, I, fe),
      u(m, [w, g, b], E, fe, [w, y, b]),
      u(m, L, [x, g, b], [x, y, b], I),
      u(m, fe, I, [x, y, b], [w, y, b]),
      u(m, E, [w, g, b], [x, g, b], L))
  }
  function h(p, g, v, S = 8) {
    for (let T = 0; T < S; T++) {
      let M = (m, [w, x]) => {
        let b = (U * (m + 0.5)) / S
        return [p + x * Math.sin(b), w, g + x * Math.cos(b)]
      }
      for (let m = 1; m < v.length; m++) {
        let w = v[m - 1],
          x = v[m]
        u(x[2], M(T, w), M(T + 1, w), M(T + 1, x), M(T, x))
      }
    }
  }
  function d() {
    let p = new G()
    return (
      p.setAttribute('position', new H(n, 3)),
      p.setAttribute('finishData', new H(e, 4)),
      p.setAttribute('uv', new H(a, 2)),
      p.setIndex(o),
      p.computeVertexNormals(),
      p
    )
  }
  return {
    align: l,
    point: c,
    face: u,
    ledge: f,
    shaft: h,
    build: d,
  }
}
function at({ face: n, ledge: e }, o, a, t, i, r, s) {
  for (let l of [-1, 1]) {
    let u = function (f, h, d) {
        let p = t * (1 - f * f) + h * (1 - f)
        return [o + l * p, a + f * (i + h), r + d]
      },
      c = o + l * t
    ;(e(c, -0.55, r, 0.51 * s, a + 0.6, 0.64 * s, B),
      e(c, 0, r + 0.08, 0.21 * s, a, 0.14 * s, _),
      e(c, a - 0.29, r + 0.12, 0.86 * s, 0.34, 0.9, A))
    for (let f = 0; f < 10; f++) {
      let h = f * 0.1,
        d = h + 0.1,
        p = (g, v, S, T) => n(T, u(h, g, S), u(d, g, S), u(d, v, S), u(h, v, S))
      ;(p(-0.42 * s, 0.4 * s, 0, f % 2 ? B : J),
        p(-0.29 * s, -0.23 * s, 0.018, A),
        p(0.16 * s, 0.25 * s, 0.018, _),
        n(D, u(h, -0.42 * s, 0), u(h, -0.42 * s, -0.58), u(d, -0.42 * s, -0.58), u(d, -0.42 * s, 0)))
    }
  }
}
function yt({ face: n, ledge: e }) {
  e(0, -5, -1.74, 9.8, 15.7, 1, D)
  let o = 3.98
  function a(i, r, s) {
    let l = Math.sin(i) * r,
      c = Math.cos(i) * r
    return [l, o + c, s, l, c]
  }
  for (let i = 0; i < 80; i++) {
    let r = (U * i) / 80,
      s = r + U / 80
    n(wt, [0, o, -1.58, 0, 0], a(r, 3.77, -1.58), a(s, 3.77, -1.58))
    for (let [l, c, u, f] of [
      [3.52, 0.84, -1.24, B],
      [3.5, 0.09, -1.21, A],
      [3.72, 0.28, -1.19, D],
      [4.01, 0.065, -1.17, _],
      [3.78, 0.085, -1.15, ee],
      [2.81, 0.17, -1.06, _],
      [2.84, 0.039, -1.02, A],
      [1.76, 0.17, -0.94, D],
      [1.87, 0.03, -0.91, A],
    ])
      n(f, a(r, l, u), a(r, l + c, u), a(s, l + c, u), a(s, l, u))
    i % 2 === 0 &&
      n(
        i % 4 === 0 ? D : _,
        a(r - 0.037, 3.62, -0.88),
        a(r, i % 4 === 0 ? 2.16 : 2.66, -0.88),
        a(r + 0.037, 3.62, -0.88),
      )
  }
  let t = (i, r, s, l) => n(l, [-i, o, s], [0, o - r, s], [i, o, s], [0, o + r, s])
  ;(t(1.13, 2.92, -0.82, D), t(0.73, 2.41, -0.79, _), t(0.63, 2.19, -0.77, D), t(0.27, 1.48, -0.73, ee))
  for (let i of [-1, 1])
    for (let r of [4.28, 4.61])
      (e(r * i, -3.2, -0.3, 0.28, 13.91, 0.81, _), e(r * i, -3.2, -0.25, 0.1, 11.04, 0.07, ee))
}
function Mt({ face: n, ledge: e }) {
  e(0, 8.79, 1.46, 2.1, 0.13, 0.18, _)
  let o = (i) => 2.52 + Math.abs(i) * 1.23 + 0.07 * Math.cos(i * 31),
    a = (i, r, s = 0) => [i, r, 1.42 + s + Math.sin(i * 12) * 0.059]
  for (let i = 0; i < 18; i++) {
    let r = -0.81 + i * 0.09,
      s = r + 0.09,
      l = o(r),
      c = o(s)
    ;(n(i === 1 || i === 16 ? ae : ot, a(r, l), a(s, c), a(s, 8.8), a(r, 8.8)),
      n(ae, a(r, l + 0.2, 0.014), a(s, c + 0.2, 0.014), a(s, c + 0.28, 0.014), a(r, l + 0.28, 0.014)))
  }
  let t = (i, r, s, l) => n(l, [-i, 5.99, s], [0, 5.99 - r, s], [i, 5.99, s], [0, 5.99 + r, s])
  ;(t(0.5, 1.63, 1.52, ae), t(0.4, 1.29, 1.54, ot), t(0.14, 0.73, 1.56, ae))
}
function _t(n, e, o) {
  let { align: a, shaft: t, point: i } = n
  ;(a((o + 0.5) * ve, 19.46),
    t(0, 0, [
      [-5, 1.63],
      [0.43, 1.63, D],
      [0.67, 1.49, _],
      [1.23, 1.49, B],
      [1.38, 1.53, A],
      [1.68, 1.22, J],
      [8.95, 1.15, B],
      [9.1, 1.43, _],
      [9.48, 1.43, J],
      [9.59, 1.56, A],
      [10.28, 1.89, D],
      [10.57, 1.9, _],
      [11.01, 1.3, J],
      [12.27, 1.28, B],
      [12.54, 1.31, _],
      [17 + (o % 3), 0, D],
    ]))
  for (let r of [-1, 1])
    t(
      r * 1.06,
      0.69,
      [
        [0.36, 0.34],
        [1.57, 0.34, D],
        [1.72, 0.29, A],
        [8.74, 0.24, J],
        [8.86, 0.31, A],
        [9.43, 0.31, _],
        [11.77, 0, D],
      ],
      6,
    )
  ;(Mt(n),
    a((o + 0.5) * ve, 17.62),
    t(
      0,
      0,
      [
        [-5, 1.21],
        [-0.12, 1.21, D],
        [0.11, 1.12, _],
        [0.34, 0.8, B],
        [0.41, 0.83, A],
        [0.93, 0.63, D],
        [1.26, 0.66, _],
        [1.62, 1.07, B],
        [1.7, 1.08, A],
        [1.86, 1.08, _],
        [1.92, 0.93, D],
        [1.94, 0, ee],
      ],
      10,
    ),
    e.push([...i(0, 1.8, 0), 2.55]))
}
function st({ align: n, face: e }, o, a, t) {
  n(0, 0)
  function i(r) {
    let s = (U * (r % t)) / t,
      l = Math.sin(9 * s + o) + 0.52 * Math.sin(17 * s - o),
      c = Math.abs(Math.sin(31 * s)) + 0.41 * Math.cos(73 * s) + 0.25 * Math.sin(111 * s),
      u = a + 4.21 * l + 3.5 * c,
      f = o + 5 * Math.sin(s * 12 + o) + 2 * c
    return [f * Math.sin(s), u, -f * Math.cos(s)]
  }
  for (let r = 0; r < t; r++) {
    let s = i(r),
      l = i(r + 1)
    e(St, [s[0], -6, s[2]], [l[0], -6, l[2]], l, s)
  }
}
function Ct({ align: n, face: e }, o, a, t) {
  let i = Math.tan(Math.PI / a) * o
  for (let r = 0; r < a; r++) {
    n(((r + 0.5) * U) / a, o)
    for (let s = -5; s < 5; s++) {
      let l = (s * i) / 5,
        c = ((s + 1) * i) / 5,
        u = (f) => t - 0.57 - 5.77 * (f / i) ** 4
      e(F, [l, u(l), 0], [c, u(c), 0], [c, t, 0], [l, t, 0])
    }
    e(F, [-i, t + 0.09, 0], [i, t + 0.09, 0], [i, t + 0.17, 0], [-i, t + 0.17, 0])
  }
}
function rt({ face: n, shaft: e }, o, a, t, i) {
  let r = o - 2.08
  e(
    0,
    0,
    [
      [-5, t],
      [r, t, F],
      [r + 0.24, t + 0.13, F],
      [r + 0.42, t * 0.82, F],
      [o, t * 0.82, F],
      [o + 0.25, t * 1.17, F],
      [o + 0.52, t * 1.17, F],
      [o + 0.7, t * 0.8, F],
      [o + a * 0.61, 0.22, F],
      [o + a * 0.68, 0.36, F],
      [o + a, 0, F],
    ],
    6,
  )
  let s = t * 0.73
  for (let l of [-1, 1]) {
    let c = l * t,
      u = o + a * 0.54
    if (
      (n(F, [c * 0.68, r, s], [c * 1.29, r - 1.7, s], [c * 1.13, o + 0.68, s], [c * 0.89, o + 0.61, s]),
      n(F, [c * 0.77, o + 0.59, s], [c * 1.26, o + 0.59, s], [c, u, s]),
      i)
    ) {
      let f = c * 0.22,
        h = o - 0.81
      ;(n(
        it,
        [f - 0.065, h - 0.5, s],
        [f + 0.065, h - 0.5, s],
        [f + 0.06, h + 0.35, s],
        [f - 0.06, h + 0.35, s],
      ),
        n(it, [f - 0.06, h + 0.34, s], [f + 0.06, h + 0.34, s], [f, h + 0.57, s]))
    }
  }
}
function Dt(n) {
  let { align: e } = n,
    o = 24,
    a = 35
  Ct(n, a, o, 2.75)
  for (let t = 0; t < o; t++) {
    let i = 2.68 + 6.36 * Math.sin(16.76 * t + 0.34) ** 4
    ;(e((t * U) / o, a), rt(n, i, 3.36 + 1.73 * Math.sin(25.67 * t), 0.77 + 0.29 * (t % 2), t % 4 !== 0))
  }
  for (let t = 0; t < 19; t++) {
    let i = 4.2 + 7.74 * Math.sin(t * 13.2 + 1.7) ** 2
    ;(e(((t + 0.42) * U) / 19, 46 + 3 * Math.sin(18.43 * t)),
      rt(n, i, 3.87 + 2.72 * Math.cos(14.16 * t), 1.57, t % 3 === 0))
  }
  ;(st(n, 63, 3.29, 384), st(n, 88, 8.55, 512))
}
function Pt(n) {
  let { face: e, align: o } = n
  o(0, 0)
  let a = (t, i, r) => [i * Math.sin(t), r, -i * Math.cos(t)]
  for (let t = 0; t < 144; t++) {
    let i = (t * U) / 144,
      r = i + U / 144
    for (let [s, l, c, u, f] of [
      [12.56, -0.018, 12.68, 0.046, _],
      [12.68, 0.046, 12.97, 0.046, B],
      [12.97, 0.046, 13.04, -0.04, A],
      [13.04, -0.04, 13.04, -0.44, D],
      [13.04, -0.44, 13.09, -0.51, ee],
      [13.09, -0.51, 12.28, -4, B],
      [17.98, -3.8, 17.98, -0.27, D],
      [17.98, -0.27, 18.13, -0.15, _],
      [18.13, -0.15, 24, -0.16, B],
    ])
      e(f, a(i, s, l), a(r, s, l), a(r, c, u), a(i, c, u))
  }
}
function nt() {
  let n = Tt(),
    e = []
  Pt(n)
  for (let o = 0; o < 12; o++) {
    if ((n.align(o * ve, 18.8), o % 3 === 0)) yt(n)
    else {
      for (let t of [-1, 1]) at(n, t * 1.95, 3.85, 1.84, 4.73, -0.41, 0.55)
      ;(n.ledge(0, -0.1, 0, 10.32, 0.72, 1.41, B), n.ledge(0, 0.62, 0.21, 10.32, 0.14, 1.48, _))
    }
    ;(at(n, 0, 5.53, 4.31, 6.59, 0.45, 1.4), _t(n, e, o))
  }
  return (
    Dt(n),
    {
      walls: n.build(),
      fires: e,
    }
  )
}
var lt = {
    vertexShader: Qe.vertexShader,
    fragmentShader: `
    varying vec3 vRay;
    uniform float uHeat;
    ${Z}
    void main() {
      vec3 ray = normalize(vRay);
      float y = max(ray.y, -.12);
      vec2 q = ray.xz / (.26 + y);
      vec2 shift = uTime * vec2(.017,-.011);
      float cloudbank = cloud(q*1.43 + shift + cloud(q*3.28 + shift*1.36));
      float ash = smoothstep(.28,.7,cloudbank);
      vec3 blue = mix(vec3(.057,.06,.14),vec3(.006,.013,.048),smoothstep(.12,.69,y));
      vec3 dusk = mix(vec3(.19,.055,.034),vec3(.119,.043,.069),smoothstep(-.02,.2,y));
      float band = 1.-smoothstep(.033,.29,y+.224*(cloudbank-.5));
      vec3 col = mix(blue,dusk,band)*(.36+.83*ash);
      float layers = field(q*vec2(1.7,3.8)+shift);
      col += vec3(.059,.023,.009)*layers*band*(.58+.5*uHeat);
      float d = distance(ray,normalize(vec3(.42,.277,-1.)));
      vec3 corona = vec3(1.,.281,.057)*(.36+.64*ash);
      col += corona*(.0031/(.024+d*d)+.52*exp(-158.*abs(d-.072)));
      col = mix(vec3(.032,.021,.055),col,smoothstep(.069,.073,d));
      gl_FragColor = vec4(col,1.);
      ${k}
    }
  `,
  },
  ge = `
  uniform vec4 uImpulse;
  float resonance(vec2 p) {
    if (uImpulse.w <= 0.) return 0.;
    float delta = distance(p, uImpulse.xy) - uImpulse.z;
    float pulse = 1.-smoothstep(0.,3.6,abs(delta+.75));
    return uImpulse.w * pulse*pulse;
  }
`,
  ct = {
    vertexShader: `
    attribute vec4 finishData;
    uniform float uTime;
    varying vec3 vPoint;
    varying vec3 vNormal;
    varying vec4 vFinish;
    varying vec2 vBoard;
    void main(){
      vBoard = uv;
      vFinish = finishData;
      vPoint = position;
      vNormal = normal;
      if (finishData.w == 3.) {
        float wave = sin(4.6 * uv.x + 1.35 * uv.y + 2.4 * uTime);
        vPoint.xz += .13 * wave * normalize(position.xz) * (1. - smoothstep(2.2,8.8,position.y));
      }
      gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
    }
  `,
    fragmentShader: `
    varying vec3 vPoint;
    varying vec3 vNormal;
    varying vec4 vFinish;
    varying vec2 vBoard;
    uniform float uHeat;
    ${Z}
    ${ge}
    vec3 horizon(vec3 p, vec3 n) {
      float reach = length(p.xz);
      float depth = smoothstep(29.,93.,reach);
      float elevation = p.y/max(1.,reach);
      vec2 uv = vec2(dot(p.xz,vec2(.111,-.159)),p.y*.51);
      vec2 wind = vec2(uTime*.043,.0);
      float smoke = cloud(uv+wind);
      float fog = 1.-smoothstep(.009,.205,elevation+.13*(smoke-.5));
      float slope = .5+.5*dot(n,vec3(-.41,.26,-.87));
      vec3 rock = mix(vec3(.008,.009,.021),vec3(.044,.038,.076),depth);
      rock *= .55+.67*slope+.25*smoke;
      vec3 air = mix(vec3(.071,.029,.037),vec3(.146,.052,.043),depth);
      vec3 col = mix(rock, air, (.19+.67*fog)*(.59+.53*smoke));
      if (vFinish.w < 5.5) {
        float stone = field(uv*vec2(4.58,1.86));
        float edge = smoothstep(.88,.98,abs(sin(uv.y*7.1)));
        col *= .77+.34*stone+.12*edge;
        col += vec3(.305,.081,.011)*smoothstep(.4,.85,vFinish.r)*(.63+.37*smoke);
      }
      return col;
    }

    vec3 carving(vec3 p, vec3 n, float weather) {
      float x = vBoard.x;
      float h = p.y;
      float rise = h*1.62 + .023*(weather-.5);
      float row = abs(fract(rise+.5)-.5);
      float col = abs(fract(.78*x + floor(rise)*.5)-.5);
      float seam = min(row,.88*col);
      float mortar = 1.-smoothstep(.004,.023+fwidth(h),seam);
      float flutes = pow(.5+.5*cos(28.*x),3.) * (1.-smoothstep(.042,.14,fwidth(x)));
      float cuff = 1.-smoothstep(.01,.044,abs(abs(fract(.51*h)-.5)-.414));
      float wall = 1.-smoothstep(.31,.9,abs(n.y));
      float carved = wall*(.22+.71*smoothstep(1.52,2.4,h));
      float shade = 1.-(.59*mortar+.35*flutes)*carved;
      return vec3(shade) + vec3(.37,.16,.029)*cuff*carved;
    }

    void main(){
      vec3 p = vPoint;
      vec3 pigment = vFinish.rgb;
      vec3 n = gl_FrontFacing ? normalize(vNormal) : -normalize(vNormal);
      if (vFinish.w > 4.5) {
        gl_FragColor = vec4(horizon(p,n),1.);
        ${k}
        return;
      }
      vec3 eye = normalize(cameraPosition - p);
      vec2 uv = p.xz + vec2(.23,-.87)*p.y;
      float grain = field(uv*37.);
      float soot = field(uv*1.2) * .67 + field(vec2(uv.x*7.4,p.y*1.84)) * .33;
      float moon = max(0.,dot(n,vec3(-.412,.71,-.571)));
      float side = 1. - min(1.,abs(dot(n,eye)));
      float fire = exp(-.16*abs(p.y-.18)) * (.43+.57*max(0.,-n.y));
      float pool = .33 + .67 * pow(abs(sin(6.*atan(p.x,p.z+.0001))),12.);
      float glow = fire*pool*(1.+.4*uHeat);
      float wind = 1. + .074*sin(7.8*uTime+uv.x) - .03*cos(12.1*uTime-uv.y);
      vec3 key = vec3(.079,.128,.256)*(.43+moon+.71*side*side);
      key += vec3(.85,.189,.024)*wind*glow;
      vec3 stone = pigment*key*(.38+.87*soot+.27*grain);
      vec3 engraving = carving(p,n,soot);
      if (vFinish.w > 3.5) {
        float r = length(vBoard);
        vec2 flow = vBoard * .93 - vec2(.29,1.3)*uTime;
        float plume = cloud(flow + field(flow*1.6));
        float shell = smoothstep(.0,3.6,r);
        float heart = smoothstep(.27,.8,plume + .19 - .14*shell);
        vec3 molten = mix(vec3(.42,.014,.002),vec3(3.6,.322,.016),heart);
        molten += vec3(4.2,1.96,.3) * pow(heart,3.) * (1. - .84*shell);
        stone = molten * (.354 + .169*uHeat) * wind;
      } else if (vFinish.w > 2.5) {
        float ripple = .65 + .21*sin(vBoard.x * 15.) + .11*grain;
        stone += pigment * ripple * vec3(.54,.22,.17);
      } else if (vFinish.w > 1.5) {
        stone = vec3(2.32,.39,.048) * (.51 + .22*grain + .26*soot) * wind * (1.+.37*uHeat);
      } else if (vFinish.w > .5) {
        stone += pigment*(.126+.38*moon+.4*side*side)*(.58+.56*grain);
        stone *= mix(vec3(1.),engraving,.38);
      } else {
        stone *= engraving;
      }
      float surge = resonance(p.xz) * exp(-.38*max(0.,p.y));
      stone += surge * vec3(1.,.109,.006) * (.19 + .54*soot + .24*vFinish.w);
      float distanceFog = smoothstep(8.,51.,distance(cameraPosition,p));
      float veil = field(uv*.32+vec2(uTime*.024,-uTime*.037));
      vec3 mist = vec3(.031,.024,.058);
      mist += vec3(.097,.022,.006)*fire*(.3+.7*pool)*(.45+.8*veil);
      gl_FragColor = vec4(mix(stone,mist,.42*distanceFog),1.);
      ${k}
    }
  `,
  },
  ut = {
    vertexShader: `
    varying vec2 lake;
    void main() {
      lake = position.xz;
      gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
    }
  `,
    fragmentShader: `
    uniform float uHeat;
    varying vec2 lake;
    ${Z}
    ${ge}
    void main() {
      vec2 p = lake * .77;
      vec2 wind = vec2(.055,-.095) * uTime;
      float drift = cloud(p + wind);
      float value = cloud(2.92 * p + 2.32 * drift - wind * 1.13);
      float lines = 1. - smoothstep(.01,.088,abs(value-.54));
      vec3 color = mix(vec3(.087,.004,.008),vec3(1.12,.102,.009),smoothstep(.32,.74,drift));
      color += vec3(2.71,.68,.065)*lines*lines*(.26+.74*drift);
      color += resonance(lake) * vec3(2.46,.32,.016)*(.46+.54*lines);
      color *= (1. - smoothstep(16.8,26.,length(lake))) * (.88+.64*uHeat);
      gl_FragColor = vec4(color,1.);
      ${k}
    }
  `,
  },
  ft = {
    vertexShader: qe.vertexShader,
    fragmentShader: `
    #include <common>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 vWorld;
    uniform float uHeat;
    uniform sampler2D uStone;
    uniform samplerCube uReflections;
    uniform vec3 uHero;
    uniform vec3 uBoss;
    uniform vec4 uQuakes[3];
    ${ge}
    ${Z}

    float contact(vec3 center,float radius){
      vec2 delta = vWorld.xz-center.xz;
      return exp(-dot(delta,delta)/(radius*radius)-max(0.,center.y)*1.4);
    }

    float line(float distanceToLine,float width,float aa){
      return min(1.,width/aa)*(1.-smoothstep(max(.0,width-aa),width+aa,abs(distanceToLine)));
    }

    vec3 sigil(float r,float turn,float aa){
      float sector = turn*12.;
      float phase = floor(sector+.5);
      float angle = (sector-phase)*PI/6.;
      vec2 local = vec2(cos(angle),sin(angle))*r;
      float side = abs(local.y);
      float ridge = 5.36-1.53*mod(phase,2.);
      float ray = side - min((local.x-1.19)*.25,(ridge-local.x)*.35/(ridge-2.6));
      float leaf = line(ray,.017,aa);
      float facet = (1.-smoothstep(-aa,aa,ray))*(.3+.68*smoothstep(-aa,aa,local.y));
      float ring = min(abs(r-5.74),abs(r-11.83));
      float rail = min(abs(ring-.138),abs(ring-.267));
      float inner = min(abs(r-.84),abs(r-1.06));
      float cut = min(abs(ray),min(rail,min(inner,ring)));
      float outer = abs(local.x-11.45)+side*.63-.42;
      float filigree = max(line(outer,.026,aa),line(outer+.186,.023,aa));
      float dash = abs(fract(sector * 6.+.5)-.5)*r*PI2/72.;
      float teeth = line(dash,.036,aa)*line(ring-.191,.074,aa);
      float inlay = max(leaf,line(ring,.032,aa));
      inlay = max(inlay,max(line(inner,.019,aa),line(rail,.012,aa)));
      inlay = max(inlay,max(teeth,filigree));
      return vec3(inlay,facet,line(cut,.069,aa));
    }

    vec3 reflected(vec3 ray,float wet){
      float b = dot(vWorld.xz,ray.xz);
      float a = max(.0001,dot(ray.xz,ray.xz));
      float c = dot(vWorld.xz,vWorld.xz)-18.5*18.5;
      float dist = (-b + sqrt(max(0.,b*b-a*c)))/a;
      vec3 dir = vWorld+ray*dist-vec3(0.,1.,0.);
      return min(vec3(2.45),textureCube(uReflections,dir,3.1-1.66*wet).rgb);
    }

    void main(){
      vec2 p = vWorld.xz;
      float r = length(p);
      float angle = atan(p.y,p.x+.00001)/PI2;
      float aa = max(.001, .54*max(length(dFdx(p)),length(dFdy(p))));
      float row = floor(r/1.46);
      float count = 4.*(row+1.);
      float arc = abs(fract(angle*count+mod(row,2.)*.5)-.5)*r*PI2/count;
      float seam = min(arc,abs(fract(r/1.46+.5)-.5)*1.46);
      float gap = line(seam,.016,aa)*smoothstep(.78,1.44,r);
      vec2 uv = p*.142;
      float h = texture2D(uStone,uv).g;
      vec2 d = vec2(.00104,0.);
      vec2 slope = h - vec2(texture2D(uStone,uv+d).g,texture2D(uStone,uv+d.yx).g);
      float grit = field(p*44.);
      float wear = .57*field(p*.92)+.43*field(p*4.31);
      float polish = smoothstep(.25,.78,.4*field(p*.35)+.6*wear+.1*grit);
      vec3 n = normalize(vec3(slope.x*3.71,1.,slope.y*3.71));
      vec3 eye = normalize(cameraPosition-vWorld);
      vec3 facet = normalize(mix(vec3(0.,1.,0.),n,.35-.21*polish));
      float fresnel = pow(1.-clamp(dot(eye,facet),0.,1.),3.);
      vec3 reflection = reflected(reflect(-eye,facet),polish);
      vec3 moon = vec3(-.412,.71,-.571);
      float bright = max(0.,dot(moon,n));
      float spec = pow(max(0.,dot(normalize(moon+eye),n)),18.+72.*polish);
      float shade = .15+.85*getShadowMask();
      float rough = (.59+.54*grit+.34*wear)*(.021+.33*h);
      vec3 basalt = vec3(.36,.432,.65)*rough*(.46+bright*shade);
      vec3 etch = sigil(r,angle,aa);
      basalt *= (1.-.72*gap)*(1.-.59*etch.z);
      basalt += vec3(.036,.059,.103)*spec*shade;
      basalt += reflection*(.055+.25*fresnel)*(.16+.84*polish);
      float gold = etch.x*smoothstep(.11,.47,.33*grit+.41*wear+2.*h);
      vec3 brass = vec3(.251,.114,.032)*shade*(.56+.57*bright+.51*grit+1.32*spec);
      brass += vec3(.48,.29,.12)*reflection;
      vec3 color = mix(basalt,brass,.9*gold+.095*etch.y*(1.-gold));
      float pressure = resonance(p);
      color += pressure*vec3(1.,.127,.007)*(.72*gap+1.38*gold+.11*etch.y+.064*grit);
      color += vec3(1.,.158,.008)*(.078+uHeat*.18)*exp(-1.94*abs(r-12.54));
      color += vec3(.097,.054,.016)*contact(uHero,1.08);
      color += vec3(.246,.042,.006)*contact(uBoss,1.57)*(.79+.78*uHeat);
      color *= (1.-.78*contact(uHero,.56))*(1.-.9*contact(uBoss,.94));
      for(int i=0;i<3;i++){
        vec4 quake = uQuakes[i];
        float age = uTime-quake.z;
        if(quake.w==0. || age<0. || age>2.65) continue;
        vec2 delta = p-quake.xy;
        float dist = length(delta);
        float front = clamp(age*14.,.001,9.);
        float wave = (dist-front+.4*(wear-.5))/(.11+age*.31);
        float cracks = max(1.-smoothstep(.014,.048,h),gap);
        float flash = (1.-smoothstep(.0,.91,dist/front))*(.035+3.8*cracks);
        flash += exp(-wave*wave)*(1.-smoothstep(.12,.83,age))*(.043+1.2*cracks+.38*grit);
        vec3 fire = quake.w>0.?vec3(1.,.137,.016):vec3(1.,.56,.17);
        color += fire*abs(quake.w)*exp(-1.31*age)*flash;
      }
      float mist = 1.-exp(-.012*max(0.,distance(cameraPosition,vWorld)-5.));
      gl_FragColor = vec4(mix(color,vec3(.057,.046,.078),mist),1.);
      ${k}
    }
  `,
  }
function zt() {
  let n = [],
    e = []
  for (let a = 0; a < 5; a++) {
    let t = n.length / 3
    ;(n.push(-1, 0, a, 1, 0, a, -1, 1, a, 1, 1, a), e.push(t, t + 1, t + 2, t + 2, t + 1, t + 3))
  }
  let o = new G()
  return (o.setAttribute('position', new H(n, 3)), o.setIndex(e), o)
}
function ht(n, { uHeat: e, uPulse: o, uShown: a, uNoise: t }) {
  let i = new C(),
    r = new C(),
    s = new C(),
    l = new z({
      uniforms: {
        uHeat: e,
        uPulse: o,
        uShown: a,
        uNoise: t,
        uLeft: {
          value: i,
        },
        uRight: {
          value: r,
        },
        uFacing: {
          value: s,
        },
      },
      transparent: !0,
      blending: W,
      depthWrite: !1,
      vertexShader: `
      uniform vec3 uLeft;
      uniform vec3 uRight;
      uniform vec3 uFacing;
      uniform float uHeat;
      varying vec2 vUv;
      varying float vSeed;
      void main() {
        vUv = position.xy;
        vSeed = position.z;
        float side = (position.z - 2.)*.5;
        float heat = smoothstep(.2,.94,uHeat);
        vec3 span = uLeft-uRight;
        vec3 root = mix(uRight,uLeft,side*.74+.5) - uFacing*.29;
        vec3 reach = span*side*(.25+.18*heat) - uFacing*.24;
        reach.y += .76 + .54*heat;
        vec4 mv = viewMatrix * vec4(root + reach*position.y,1.);
        mv.x += position.x*(.17+.12*heat);
        gl_Position = projectionMatrix * mv;
      }
    `,
      fragmentShader: `
      uniform float uHeat;
      uniform float uPulse;
      uniform float uShown;
      uniform sampler2D uNoise;
      varying vec2 vUv;
      varying float vSeed;
      float grain(vec2 p) {
        return texture2D(uNoise,p/256.).r;
      }
      void main(){
        vec2 stream = vec2(73.*vSeed, uPulse*-3.1);
        vec2 uv = vUv*vec2(2.,3.);
        float bend = .61*(grain(uv+stream)-.5);
        float noise = .63*grain(uv*2.+stream) + .37*grain(uv*4.+2.*stream);
        float h = vUv.y;
        float body = 1.-abs(vUv.x+bend*h)-h*1.22+.9*(noise-.5);
        float wisp = smoothstep(.065,.71,body);
        float margin = smoothstep(.0,.24,h)*(1.-smoothstep(.62,1.,abs(vUv.x)));
        margin *= 1.-smoothstep(.71,1.,h);
        vec3 flame = mix(vec3(.68,.014,.001),vec3(1.82,.16,.007),wisp*wisp);
        float flare = (.34+.38*uHeat)*uShown;
        gl_FragColor = vec4(flame*wisp*margin*flare,1.);
        ${k}
      }
    `,
    }),
    c = new q(zt(), l)
  return (
    (c.name = 'Warden mantle fire'),
    (c.frustumCulled = !1),
    n.add(c),
    function (f, h) {
      ;((c.visible = !!f), f && (i.copy(f.leftShoulder), r.copy(f.rightShoulder), s.copy(h)))
    }
  )
}
function pt(n) {
  return {
    key: 'forge.warden',
    drape: $e(),
    uniforms: {
      uHeat: n,
    },
    header: `uniform float uHeat;
`,
    surface: `
      if (surface.w < -1.5) {
        metalnessFactor = 0.;
        roughnessFactor = .91;
      } else {
        vec3 paint = diffuseColor.rgb;
        float ember = smoothstep(.69,.91,1.-max(paint.g,paint.b)/max(paint.r,.001));
        ember *= smoothstep(.19,.48,paint.r);
        float pulseHeat = .88 + .12*sin(4.3*fireTime + 33.*vMapUv.y);
        if (surface.w > -.5) diffuseColor.rgb *= vec3(.43,.45,.52);
        metalnessFactor = .48;
        roughnessFactor = .57 - .11*smoothstep(.12,.58,paint.g);
        totalEmissiveRadiance += vec3(1.,.055,.004)*ember*pulseHeat*(.54+.38*uHeat);
      }
    `,
  }
}
function Ft() {
  let n = [],
    e = [],
    o = []
  function a(s, l, c) {
    return [l * Math.sin(s), l * Math.cos(s), c]
  }
  function t(s, l, c, u) {
    let f = n.length / 3
    ;(n.push(...s, ...l, ...c), e.push(u, u, u), o.push(f, f + 1, f + 2))
  }
  let i = Math.PI / 18
  for (let s = -12; s <= 12; s++) {
    let l = i * s,
      c = l - i * 0.48,
      u = l + i * 0.48
    for (let [d, p, g] of [
      [0.51, 0.541, 0.19],
      [0.541, 0.554, 1],
      [0.572, 0.588, 0.51],
    ]) {
      let v = a(c, d, 0),
        S = a(u, d, 0),
        T = a(c, p, 0),
        M = a(u, p, 0)
      ;(t(v, S, T, g), t(T, S, M, g))
    }
    if (s % 2 || Math.abs(s) === 12) continue
    let f = a(l, s === 0 ? 0.94 : s % 4 ? 0.697 : 0.83, -0.109),
      h = a(l, 0.583, 0.042)
    ;(t(a(c, 0.55, 0), h, f, 0.35),
      t(a(u, 0.55, 0), h, f, 0.08),
      t(a(l - 0.013, 0.627, 0.045), a(l + 0.013, 0.627, 0.045), f, 1))
  }
  let r = new G()
  return (r.setAttribute('position', new H(n, 3)), r.setAttribute('facet', new H(e, 1)), r.setIndex(o), r)
}
function Et(n) {
  let e = new q(
    Ft(),
    new z({
      uniforms: n,
      side: ye,
      vertexShader: `
      attribute float facet;
      uniform float uHeat;
      varying float flare;
      varying float height;
      void main() {
        vec3 p = position;
        float spike = smoothstep(.62,.78,length(p.xy));
        p.xy *= 1. + (.13 + .21*spike)*uHeat;
        flare = facet;
        height = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }
    `,
      fragmentShader: `
      varying float flare;
      varying float height;
      uniform float uHeat;
      uniform float uPulse;
      uniform float uShown;
      void main(){
        ${je('uShown')}
        float glow = .83 + .17*sin(6.*height + uPulse*3.4);
        vec3 metal = vec3(.12,.09,.085) * flare;
        float vein = smoothstep(.43,1.,flare);
        vec3 coal = vec3(1.,.049,.003);
        gl_FragColor = vec4(metal + coal*vein*(.24+.59*uHeat)*glow,1.);
        ${k}
      }
    `,
    }),
  )
  return ((e.name = 'Warden crown'), (e.frustumCulled = !1), e)
}
function At(n) {
  let e = new G(),
    o = new Float32Array(336)
  for (let l = 0; l < o.length; l++) o[l] = (l * 0.618033989 + Math.sin(l * 92.47) + 1) % 1
  e.setAttribute('spark', new me(o, 3))
  let a = new me(new Float32Array(o.length), 3).setUsage(Be)
  e.setAttribute('position', a)
  let t = new z({
      uniforms: n,
      transparent: !0,
      blending: W,
      depthWrite: !1,
      vertexShader: `
      attribute vec3 spark;
      uniform float uHeat;
      uniform float uPulse;
      uniform float uShown;
      uniform float uHeight;
      varying float strength;
      void main(){
        float progress = fract(uPulse*1.34 + spark.x);
        float intensity = .31 + .69*uHeat;
        vec3 p = position;
        p.y += progress*(.41+spark.y)*intensity;
        p.xz += progress*vec2(sin(spark.y*64.+progress),cos(spark.z*54.+progress))*.32;
        vec4 view = viewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix*view;
        strength = sin(progress*3.14159)*intensity*uShown*smoothstep(.5,2.1,-view.z);
        gl_PointSize = clamp(.026*uHeight*(.31+spark.z)*projectionMatrix[1][1]/max(.5,-view.z),1.,12.);
      }
    `,
      fragmentShader: `
      varying float strength;
      void main() {
        vec2 at = gl_PointCoord*2.-1.;
        float falloff = max(0.,1.-dot(at,at));
        gl_FragColor = vec4(vec3(1.65,.13,.008)*strength*falloff*falloff,1.);
        ${k}
      }
    `,
    }),
    i = new Ne(e, t)
  ;((i.name = 'Warden sparks'), (i.frustumCulled = !1))
  let r = -1
  function s(l, c) {
    let u = n.uPulse.value * 1.34,
      f = !1
    for (let h = 0; h < a.count; h++) {
      let d = o[h * 3]
      if (!c && Math.floor(r + d) === Math.floor(u + d)) continue
      let p = h % 4 === 0 ? l.leftShoulder : h % 4 === 1 ? l.rightShoulder : l.head
      ;(a.setXYZ(h, p.x + 0.46 * (o[h * 3 + 1] - 0.5), p.y + 0.2, p.z + 0.46 * (o[h * 3 + 2] - 0.5)),
        (f = !0))
    }
    ;((r = u), f && (a.needsUpdate = !0))
  }
  return {
    cloud: i,
    update: s,
  }
}
function mt(n, e, o) {
  let a = Et(e),
    t = o ? null : At(e),
    i = o ? null : ht(n, e),
    r = new C(),
    s = new C(),
    l = new C(),
    c = new C(0, 1, 0),
    u = new ke()
  return (
    n.add(a),
    t && n.add(t.cloud),
    function (h, d) {
      if (
        ((a.visible = !!h?.head && e.uShown.value > 0.003), t && (t.cloud.visible = a.visible), !a.visible)
      ) {
        i?.(null)
        return
      }
      ;(r.subVectors(h.leftShoulder, h.rightShoulder).normalize(),
        s.subVectors(h.neck, h.hips).normalize().lerp(c, 0.77),
        l.crossVectors(r, s).normalize(),
        s.crossVectors(l, r),
        u.makeBasis(r, s, l),
        a.quaternion.setFromRotationMatrix(u),
        a.position.copy(h.head).addScaledVector(l, -0.25).addScaledVector(s, 0.062),
        t?.update(h, d),
        i?.(h, l))
    }
  )
}
function Bt(n, e) {
  let o = new Ie(10, 31, 96).rotateX(-Math.PI / 2),
    a = new q(
      o,
      new z({
        ...ut,
        uniforms: e,
      }),
    )
  ;((a.position.y = -3.55), (a.renderOrder = 0.5), n.add(a))
}
function oo(n, e, o, a = Xe) {
  let t = {
      value: 0,
    },
    i = {
      value: 0,
    },
    r = {
      value: 1,
    },
    s = {
      value: e.domElement.height,
    },
    l = {
      value: null,
    },
    c = new pe(0, 0, 0, 0),
    u = new pe(0, 0, 0, 0),
    f = {
      value: c,
    },
    d = mt(
      n,
      {
        uHeat: t,
        uPulse: i,
        uShown: r,
        uHeight: s,
        uNoise: l,
      },
      o,
    ),
    p = {
      build: nt,
      ground: new He(12.66, 144).rotateX(-Math.PI / 2),
      decorate(w, x) {
        ;((l.value = x.uNoise.value), Bt(w, x))
      },
      uniforms: {
        uHeat: t,
        uImpulse: f,
      },
      sky: lt,
      floor: ft,
      masonry: ct,
    },
    g,
    v = 1
  function S(w, x, b) {
    let { boss: y, visualTime: E } = w,
      L = g !== y || E < i.value
    g = y
    let I = ((y.phase ?? 1) - 1) * 0.5
    ;(L
      ? ((t.value = I), (v = 1))
      : ((t.value = he.damp(t.value, I, 3.7, x)), (v = he.damp(v, y.hp <= 0 ? 0 : 1, 6.3, x))),
      (i.value = E),
      (s.value = e.domElement.height),
      (r.value = v * b * (y.opacity ?? 1)),
      d(y, L))
  }
  let T = pt(t)
  T.albedo = bossTexture(e.capabilities?.maxTextureSize ?? 0, graphicsSettings.value)
  let M = (w) => a(w, l, c)
  function m(w) {
    f.value = w ? c : u
  }
  return {
    scenery: p,
    bossFinish: T,
    bossFX: M,
    update: S,
    effects: m,
  }
}
var X = new C()
function dt(n) {
  let e = document.createElement('i')
  return (
    (e.className = 'lock-marker'),
    (e.hidden = !0),
    document.body.append(e),
    {
      dispose() {
        e.remove()
      },
      update(o, a) {
        a && X.set(a.x, a.y + 1.25, a.z).project(o)
        let t = !!a && X.z < 1 && Math.abs(X.x) < 1 && Math.abs(X.y) < 1
        if ((e.hidden === t && (e.hidden = !t), !t)) return
        let i = n.getBoundingClientRect(),
          r = i.left + (X.x * 0.5 + 0.5) * i.width,
          s = i.top + (0.5 - X.y * 0.5) * i.height
        e.style.transform = 'translate(' + r.toFixed(1) + 'px,' + s.toFixed(1) + 'px)'
      },
    }
  )
}
var $ = {
  name: 'CopyShader',
  uniforms: {
    tDiffuse: {
      value: null,
    },
    opacity: {
      value: 1,
    },
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`,
}
var K = class extends R {
  constructor(e, o = 'tDiffuse') {
    ;(super(),
      (this.textureID = o),
      (this.uniforms = null),
      (this.material = null),
      e instanceof z
        ? ((this.uniforms = e.uniforms), (this.material = e))
        : e &&
          ((this.uniforms = O.clone(e.uniforms)),
          (this.material = new z({
            name: e.name !== void 0 ? e.name : 'unspecified',
            defines: Object.assign({}, e.defines),
            uniforms: this.uniforms,
            vertexShader: e.vertexShader,
            fragmentShader: e.fragmentShader,
          }))),
      (this._fsQuad = new j(this.material)))
  }
  render(e, o, a) {
    ;(this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = a.texture),
      (this._fsQuad.material = this.material),
      this.renderToScreen
        ? (e.setRenderTarget(null), this._fsQuad.render(e))
        : (e.setRenderTarget(o),
          this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
          this._fsQuad.render(e)))
  }
  dispose() {
    ;(this.material.dispose(), this._fsQuad.dispose())
  }
}
var te = class extends R {
    constructor(e, o) {
      ;(super(),
        (this.scene = e),
        (this.camera = o),
        (this.clear = !0),
        (this.needsSwap = !1),
        (this.inverse = !1))
    }
    render(e, o, a) {
      let t = e.getContext(),
        i = e.state
      ;(i.buffers.color.setMask(!1),
        i.buffers.depth.setMask(!1),
        i.buffers.color.setLocked(!0),
        i.buffers.depth.setLocked(!0))
      let r, s
      ;(this.inverse ? ((r = 0), (s = 1)) : ((r = 1), (s = 0)),
        i.buffers.stencil.setTest(!0),
        i.buffers.stencil.setOp(t.REPLACE, t.REPLACE, t.REPLACE),
        i.buffers.stencil.setFunc(t.ALWAYS, r, 4294967295),
        i.buffers.stencil.setClear(s),
        i.buffers.stencil.setLocked(!0),
        e.setRenderTarget(a),
        this.clear && e.clear(),
        e.render(this.scene, this.camera),
        e.setRenderTarget(o),
        this.clear && e.clear(),
        e.render(this.scene, this.camera),
        i.buffers.color.setLocked(!1),
        i.buffers.depth.setLocked(!1),
        i.buffers.color.setMask(!0),
        i.buffers.depth.setMask(!0),
        i.buffers.stencil.setLocked(!1),
        i.buffers.stencil.setFunc(t.EQUAL, 1, 4294967295),
        i.buffers.stencil.setOp(t.KEEP, t.KEEP, t.KEEP),
        i.buffers.stencil.setLocked(!0))
    }
  },
  re = class extends R {
    constructor() {
      ;(super(), (this.needsSwap = !1))
    }
    render(e) {
      ;(e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1))
    }
  }
var ne = class {
  constructor(e, o) {
    if (((this.renderer = e), (this._pixelRatio = e.getPixelRatio()), o === void 0)) {
      let a = e.getSize(new P())
      ;((this._width = a.width),
        (this._height = a.height),
        (o = new V(this._width * this._pixelRatio, this._height * this._pixelRatio, {
          type: Q,
        })),
        (o.texture.name = 'EffectComposer.rt1'))
    } else ((this._width = o.width), (this._height = o.height))
    ;((this.renderTarget1 = o),
      (this.renderTarget2 = o.clone()),
      (this.renderTarget2.texture.name = 'EffectComposer.rt2'),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2),
      (this.renderToScreen = !0),
      (this.passes = []),
      (this.copyPass = new K($)),
      (this.copyPass.material.blending = Me),
      (this.timer = new Ge()))
  }
  swapBuffers() {
    let e = this.readBuffer
    ;((this.readBuffer = this.writeBuffer), (this.writeBuffer = e))
  }
  addPass(e) {
    ;(this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio))
  }
  insertPass(e, o) {
    ;(this.passes.splice(o, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio))
  }
  removePass(e) {
    let o = this.passes.indexOf(e)
    o !== -1 && this.passes.splice(o, 1)
  }
  isLastEnabledPass(e) {
    for (let o = e + 1; o < this.passes.length; o++) if (this.passes[o].enabled) return !1
    return !0
  }
  render(e) {
    ;(this.timer.update(), e === void 0 && (e = this.timer.getDelta()))
    let o = this.renderer.getRenderTarget(),
      a = !1
    for (let t = 0, i = this.passes.length; t < i; t++) {
      let r = this.passes[t]
      if (r.enabled !== !1) {
        if (
          ((r.renderToScreen = this.renderToScreen && this.isLastEnabledPass(t)),
          r.render(this.renderer, this.writeBuffer, this.readBuffer, e, a),
          r.needsSwap)
        ) {
          if (a) {
            let s = this.renderer.getContext(),
              l = this.renderer.state.buffers.stencil
            ;(l.setFunc(s.NOTEQUAL, 1, 4294967295),
              this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e),
              l.setFunc(s.EQUAL, 1, 4294967295))
          }
          this.swapBuffers()
        }
        te !== void 0 && (r instanceof te ? (a = !0) : r instanceof re && (a = !1))
      }
    }
    this.renderer.setRenderTarget(o)
  }
  reset(e) {
    if (e === void 0) {
      let o = this.renderer.getSize(new P())
      ;((this._pixelRatio = this.renderer.getPixelRatio()),
        (this._width = o.width),
        (this._height = o.height),
        (e = this.renderTarget1.clone()),
        e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio))
    }
    ;(this.renderTarget1.dispose(),
      this.renderTarget2.dispose(),
      (this.renderTarget1 = e),
      (this.renderTarget2 = e.clone()),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2))
  }
  setSize(e, o) {
    ;((this._width = e), (this._height = o))
    let a = this._width * this._pixelRatio,
      t = this._height * this._pixelRatio
    ;(this.renderTarget1.setSize(a, t), this.renderTarget2.setSize(a, t))
    for (let i = 0; i < this.passes.length; i++) this.passes[i].setSize(a, t)
  }
  setPixelRatio(e) {
    ;((this._pixelRatio = e), this.setSize(this._width, this._height))
  }
  dispose() {
    ;(this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose())
  }
}
var le = class extends R {
  constructor(e, o, a = null, t = null, i = null) {
    ;(super(),
      (this.scene = e),
      (this.camera = o),
      (this.overrideMaterial = a),
      (this.clearColor = t),
      (this.clearAlpha = i),
      (this.clear = !0),
      (this.clearDepth = !1),
      (this.needsSwap = !1),
      (this.isRenderPass = !0),
      (this._oldClearColor = new N()))
  }
  render(e, o, a) {
    let t = e.autoClear
    e.autoClear = !1
    let i, r
    ;(this.overrideMaterial !== null &&
      ((r = this.scene.overrideMaterial), (this.scene.overrideMaterial = this.overrideMaterial)),
      this.clearColor !== null &&
        (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())),
      this.clearAlpha !== null && ((i = e.getClearAlpha()), e.setClearAlpha(this.clearAlpha)),
      this.clearDepth == !0 && e.clearDepth(),
      e.setRenderTarget(this.renderToScreen ? null : a),
      this.clear === !0 && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
      e.render(this.scene, this.camera),
      this.clearColor !== null && e.setClearColor(this._oldClearColor),
      this.clearAlpha !== null && e.setClearAlpha(i),
      this.overrideMaterial !== null && (this.scene.overrideMaterial = r),
      (e.autoClear = t))
  }
}
var vt = {
  name: 'LuminosityHighPassShader',
  uniforms: {
    tDiffuse: {
      value: null,
    },
    luminosityThreshold: {
      value: 1,
    },
    smoothWidth: {
      value: 1,
    },
    defaultColor: {
      value: new N(0),
    },
    defaultOpacity: {
      value: 0,
    },
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`,
}
var Y = class n extends R {
  constructor(e, o = 1, a, t) {
    ;(super(),
      (this.strength = o),
      (this.radius = a),
      (this.threshold = t),
      (this.resolution = e !== void 0 ? new P(e.x, e.y) : new P(256, 256)),
      (this.clearColor = new N(0, 0, 0)),
      (this.needsSwap = !1),
      (this.renderTargetsHorizontal = []),
      (this.renderTargetsVertical = []),
      (this.nMips = 5))
    let i = Math.round(this.resolution.x / 2),
      r = Math.round(this.resolution.y / 2)
    ;((this.renderTargetBright = new V(i, r, {
      type: Q,
      depthBuffer: !1,
    })),
      (this.renderTargetBright.texture.name = 'UnrealBloomPass.bright'),
      (this.renderTargetBright.texture.generateMipmaps = !1))
    for (let u = 0; u < this.nMips; u++) {
      let f = new V(i, r, {
        type: Q,
        depthBuffer: !1,
      })
      ;((f.texture.name = 'UnrealBloomPass.h' + u),
        (f.texture.generateMipmaps = !1),
        this.renderTargetsHorizontal.push(f))
      let h = new V(i, r, {
        type: Q,
        depthBuffer: !1,
      })
      ;((h.texture.name = 'UnrealBloomPass.v' + u),
        (h.texture.generateMipmaps = !1),
        this.renderTargetsVertical.push(h),
        (i = Math.round(i / 2)),
        (r = Math.round(r / 2)))
    }
    let s = vt
    ;((this.highPassUniforms = O.clone(s.uniforms)),
      (this.highPassUniforms.luminosityThreshold.value = t),
      (this.highPassUniforms.smoothWidth.value = 0.01),
      (this.materialHighPassFilter = new z({
        uniforms: this.highPassUniforms,
        vertexShader: s.vertexShader,
        fragmentShader: s.fragmentShader,
      })),
      (this.separableBlurMaterials = []))
    let l = [6, 10, 14, 18, 22]
    ;((i = Math.round(this.resolution.x / 2)), (r = Math.round(this.resolution.y / 2)))
    for (let u = 0; u < this.nMips; u++)
      (this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),
        (this.separableBlurMaterials[u].uniforms.invSize.value = new P(1 / i, 1 / r)),
        (i = Math.round(i / 2)),
        (r = Math.round(r / 2)))
    ;((this.compositeMaterial = this._getCompositeMaterial(this.nMips)),
      (this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture),
      (this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture),
      (this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture),
      (this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture),
      (this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture),
      (this.compositeMaterial.uniforms.bloomStrength.value = o),
      (this.compositeMaterial.uniforms.bloomRadius.value = 0.1))
    let c = [1, 0.8, 0.6, 0.4, 0.2]
    ;((this.compositeMaterial.uniforms.bloomFactors.value = c),
      (this.bloomTintColors = [
        new C(1, 1, 1),
        new C(1, 1, 1),
        new C(1, 1, 1),
        new C(1, 1, 1),
        new C(1, 1, 1),
      ]),
      (this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors),
      (this.copyUniforms = O.clone($.uniforms)),
      (this.blendMaterial = new z({
        uniforms: this.copyUniforms,
        vertexShader: $.vertexShader,
        fragmentShader: $.fragmentShader,
        premultipliedAlpha: !0,
        blending: W,
        depthTest: !1,
        depthWrite: !1,
        transparent: !0,
      })),
      (this._oldClearColor = new N()),
      (this._oldClearAlpha = 1),
      (this._basic = new Ue()),
      (this._fsQuad = new j(null)))
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose()
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose()
    this.renderTargetBright.dispose()
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose()
    ;(this.compositeMaterial.dispose(),
      this.blendMaterial.dispose(),
      this._basic.dispose(),
      this._fsQuad.dispose())
  }
  setSize(e, o) {
    let a = Math.round(e / 2),
      t = Math.round(o / 2)
    this.renderTargetBright.setSize(a, t)
    for (let i = 0; i < this.nMips; i++)
      (this.renderTargetsHorizontal[i].setSize(a, t),
        this.renderTargetsVertical[i].setSize(a, t),
        (this.separableBlurMaterials[i].uniforms.invSize.value = new P(1 / a, 1 / t)),
        (a = Math.round(a / 2)),
        (t = Math.round(t / 2)))
  }
  render(e, o, a, t, i) {
    ;(e.getClearColor(this._oldClearColor), (this._oldClearAlpha = e.getClearAlpha()))
    let r = e.autoClear
    ;((e.autoClear = !1),
      e.setClearColor(this.clearColor, 0),
      i && e.state.buffers.stencil.setTest(!1),
      this.renderToScreen &&
        ((this._fsQuad.material = this._basic),
        (this._basic.map = a.texture),
        e.setRenderTarget(null),
        e.clear(),
        this._fsQuad.render(e)),
      (this.highPassUniforms.tDiffuse.value = a.texture),
      (this.highPassUniforms.luminosityThreshold.value = this.threshold),
      (this._fsQuad.material = this.materialHighPassFilter),
      e.setRenderTarget(this.renderTargetBright),
      e.clear(),
      this._fsQuad.render(e))
    let s = this.renderTargetBright
    for (let l = 0; l < this.nMips; l++)
      ((this._fsQuad.material = this.separableBlurMaterials[l]),
        (this.separableBlurMaterials[l].uniforms.colorTexture.value = s.texture),
        (this.separableBlurMaterials[l].uniforms.direction.value = n.BlurDirectionX),
        e.setRenderTarget(this.renderTargetsHorizontal[l]),
        e.clear(),
        this._fsQuad.render(e),
        (this.separableBlurMaterials[l].uniforms.colorTexture.value =
          this.renderTargetsHorizontal[l].texture),
        (this.separableBlurMaterials[l].uniforms.direction.value = n.BlurDirectionY),
        e.setRenderTarget(this.renderTargetsVertical[l]),
        e.clear(),
        this._fsQuad.render(e),
        (s = this.renderTargetsVertical[l]))
    ;((this._fsQuad.material = this.compositeMaterial),
      (this.compositeMaterial.uniforms.bloomStrength.value = this.strength),
      (this.compositeMaterial.uniforms.bloomRadius.value = this.radius),
      (this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors),
      e.setRenderTarget(this.renderTargetsHorizontal[0]),
      e.clear(),
      this._fsQuad.render(e),
      (this._fsQuad.material = this.blendMaterial),
      (this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture),
      i && e.state.buffers.stencil.setTest(!0),
      this.renderToScreen
        ? (e.setRenderTarget(null), this._fsQuad.render(e))
        : (e.setRenderTarget(a), this._fsQuad.render(e)),
      e.setClearColor(this._oldClearColor, this._oldClearAlpha),
      (e.autoClear = r))
  }
  _getSeparableBlurMaterial(e) {
    let o = [],
      a = e / 3
    for (let r = 0; r < e; r++) o.push((0.39894 * Math.exp((-0.5 * r * r) / (a * a))) / a)
    let t = [],
      i = []
    for (let r = 1; r < e; r += 2) {
      let s = o[r],
        l = r + 1 < e ? o[r + 1] : 0,
        c = s + l
      ;(t.push((r * s + (r + 1) * l) / c), i.push(c))
    }
    return new z({
      defines: {
        KERNEL_PAIRS: t.length,
      },
      uniforms: {
        colorTexture: {
          value: null,
        },
        invSize: {
          value: new P(0.5, 0.5),
        },
        direction: {
          value: new P(0.5, 0.5),
        },
        centerWeight: {
          value: o[0],
        },
        gaussianOffsets: {
          value: t,
        },
        gaussianWeights: {
          value: i,
        },
      },
      vertexShader: `

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`,
    })
  }
  _getCompositeMaterial(e) {
    return new z({
      defines: {
        NUM_MIPS: e,
      },
      uniforms: {
        blurTexture1: {
          value: null,
        },
        blurTexture2: {
          value: null,
        },
        blurTexture3: {
          value: null,
        },
        blurTexture4: {
          value: null,
        },
        blurTexture5: {
          value: null,
        },
        bloomStrength: {
          value: 1,
        },
        bloomFactors: {
          value: null,
        },
        bloomTintColors: {
          value: null,
        },
        bloomRadius: {
          value: 0,
        },
      },
      vertexShader: `

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`,
    })
  }
}
Y.BlurDirectionX = new P(1, 0)
Y.BlurDirectionY = new P(0, 1)
var oe = {
  name: 'OutputShader',
  uniforms: {
    tDiffuse: {
      value: null,
    },
    toneMappingExposure: {
      value: 1,
    },
  },
  vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`,
}
var ce = class extends R {
  constructor() {
    ;(super(),
      (this.isOutputPass = !0),
      (this.uniforms = O.clone(oe.uniforms)),
      (this.material = new Ve({
        name: oe.name,
        uniforms: this.uniforms,
        vertexShader: oe.vertexShader,
        fragmentShader: oe.fragmentShader,
      })),
      (this._fsQuad = new j(this.material)),
      (this._outputColorSpace = null),
      (this._toneMapping = null))
  }
  render(e, o, a) {
    ;((this.uniforms.tDiffuse.value = a.texture),
      (this.uniforms.toneMappingExposure.value = e.toneMappingExposure),
      (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) &&
        ((this._outputColorSpace = e.outputColorSpace),
        (this._toneMapping = e.toneMapping),
        (this.material.defines = {}),
        Le.getTransfer(this._outputColorSpace) === Ae && (this.material.defines.SRGB_TRANSFER = ''),
        this._toneMapping === _e
          ? (this.material.defines.LINEAR_TONE_MAPPING = '')
          : this._toneMapping === Ce
            ? (this.material.defines.REINHARD_TONE_MAPPING = '')
            : this._toneMapping === De
              ? (this.material.defines.CINEON_TONE_MAPPING = '')
              : this._toneMapping === ie
                ? (this.material.defines.ACES_FILMIC_TONE_MAPPING = '')
                : this._toneMapping === ze
                  ? (this.material.defines.AGX_TONE_MAPPING = '')
                  : this._toneMapping === Fe
                    ? (this.material.defines.NEUTRAL_TONE_MAPPING = '')
                    : this._toneMapping === Pe && (this.material.defines.CUSTOM_TONE_MAPPING = ''),
        (this.material.needsUpdate = !0)),
      this.renderToScreen === !0
        ? (e.setRenderTarget(null), this._fsQuad.render(e))
        : (e.setRenderTarget(o),
          this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
          this._fsQuad.render(e)))
  }
  dispose() {
    ;(this.material.dispose(), this._fsQuad.dispose())
  }
}
var gt = {
  name: 'FXAAShader',
  uniforms: {
    tDiffuse: {
      value: null,
    },
    resolution: {
      value: new P(1 / 1024, 1 / 512),
    },
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`,
}
var ue = class extends K {
  constructor() {
    super(gt)
  }
  setSize(e, o) {
    this.material.uniforms.resolution.value.set(1 / e, 1 / o)
  }
}
function xt(n, e, o, a) {
  let { hero: t, boss: i } = e,
    { aspect: r } = n,
    s = r <= 1,
    l = a ? 0 : e.visualTime,
    c = o === 'hero',
    u = o === 'ult',
    f = c ? t.x : u ? i.x : (t.x + i.x) / 2,
    h = c ? t.z : u ? i.z : (t.z + i.z) / 2,
    d = c ? 1.06 : u ? 2.56 : 1.48 + t.y * 0.36,
    p = u ? 11.5 : Math.max(5.5, distanceBetween(t, i) + 3.6),
    g = c
      ? s
        ? 6.2
        : 2.85
      : Math.max(s ? (u ? 21 : 12 + t.y) : u ? 9.4 : 5.4 + t.y, p / ((s ? 0.92 : 0.5) * r)),
    v = c ? 3.49 + 0.12 * Math.sin(l * 0.7) : 1.13 + 0.2 * Math.sin(l * 1.45),
    S = c ? 0.105 : u ? 0.4 : 0.24
  n.fov = c ? 35 : Math.max(40, (360 / Math.PI) * Math.atan(g / 24))
  let T = g / (2 * Math.tan((n.fov * Math.PI) / 360)),
    M = T * Math.cos(S)
  ;(n.position.set(f + M * Math.sin(v), d + T * Math.sin(S), h + M * Math.cos(v)),
    n.lookAt(f, d, h),
    n.setViewOffset(r, 1, s ? 0 : -0.215 * r, s ? 0.28 : 0, r, 1),
    n.updateMatrixWorld())
}
var Lt = {
    slam: 1,
    heavy: -0.3,
    finish: -1.3,
    land: -0.94,
  },
  bt = (n) => [n.x, n.y, n.z]
function kt(n, e, o) {
  let { aspect: a } = n,
    t = o ? 0 : e.visualTime,
    i = a <= 1,
    r = Math.sin(t * 0.23),
    s = (i ? 4.9 : 4.35) + 0.12 * r,
    l = -0.4 + 0.07 * Math.cos(t * 0.18),
    { x: c, z: u } = e.boss,
    f = i ? 0 : Math.min(2.35, 0.69 * a)
  ;((n.fov = i ? 45 : 40),
    n.position.set(c + s * Math.sin(l), 1.42 + r * 0.08, u + s * Math.cos(l)),
    n.lookAt(c - f * Math.cos(l), i ? 1.51 : 2.02, u + f * Math.sin(l)),
    n.updateProjectionMatrix(),
    n.updateMatrixWorld())
}
function Rt(n, e, o, a, t, i, r = !1) {
  let { camera: s } = o,
    l = !r || r === 'combo' || r === 'impact',
    c = !r && o.actionMode && !o.high
  ;(s.view?.enabled && !c && (l || r === 'warden') && s.clearViewOffset(), c && o.follow(n, e))
  let u = c ? o.bossVisibility(n.hero, n.boss) : 1
  return (
    a.update(n.actors, e, u),
    t?.update(n, e, u),
    r === 'warden' ? kt(s, n, o.reduced) : l ? c || o.update(n, e, i) : xt(s, n, r, o.reduced),
    u
  )
}
function Ut(n, e) {
  for (let o of n.events) {
    let a = o.technique ? -1.3 * et(o) : Lt[o.kind]
    a && !o.cinder && e.impact(o.x, o.z, n.visualTime, a)
  }
}
function Nt(n, e, o, a, t) {
  let { canvas: i, resolution: r, maxPixels: s, quality: l, profile: c = graphicsPresets } = t,
    u = t.graphics ?? resolveGraphics(c, l),
    f = n.extensions.has('EXT_color_buffer_float') || n.extensions.has('EXT_color_buffer_half_float'),
    h = f
      ? void 0
      : new V(1, 1, {
          type: Ee,
        }),
    d = new ne(n, h),
    p = f && new Y(new P(512, 288), 0.52, 0.43, 1.1),
    g = new ue()
  ;(d.addPass(new le(e, o)), p && d.addPass(p), d.addPass(new ce()), d.addPass(g))
  let v = observeViewport(i, o, n, d, s, r),
    S = t.graphics && a.restoreReflections
  S && i.addEventListener('webglcontextrestored', S)
  function T(m) {
    ;(a.setShadowSize(m.shadow),
      p && (p.enabled = m.bloom),
      (g.enabled = m.fxaa),
      v.setPixelLimit(t.graphics ? m.pixels : Math.min(s, m.pixels)))
  }
  function M() {
    ;(S && i.removeEventListener('webglcontextrestored', S), v.dispose(), a.dispose?.())
    for (let m of d.passes) m.dispose()
    ;(p && p.materialHighPassFilter.dispose(), d.dispose())
  }
  try {
    ;(T(u.tier), v.sync())
  } catch (m) {
    throw (M(), m)
  }
  return {
    scale: v.scale,
    dispose: M,
    readTargets() {
      let { width: m, height: w, samples: x } = d.readBuffer
      return {
        width: m,
        height: w,
        samples: x,
        hdr: f,
        fxaa: g.enabled,
        bloomLevels: p.enabled ? p.nMips : 0,
        fallback: f ? null : 'no-float-target',
      }
    },
    async prepare() {
      if ((await tt(n, e, o, d.readBuffer), !(!t.graphics || u.preset !== 'auto' || g.enabled))) {
        ;((g.enabled = !0), p && (p.enabled = !0))
        try {
          d.render(0)
        } finally {
          T(u.tier)
        }
      }
    },
    sync(m) {
      let w = u.sample(m)
      w && T(w)
      let x = v.sync()
      return (x && u.reset(), x || !!w)
    },
    render: (m) => d.render(m),
  }
}
async function ai(n, e, o, a = {}) {
  let t = new Oe({
    canvas: n,
    powerPreference: 'high-performance',
    alpha: !1,
  })
  try {
    return await Ht(t, n, e, o, a)
  } catch (i) {
    throw (a.graphics?.renderer && a.graphics.dispose(), t.dispose(), i)
  }
}
async function Ht(
  n,
  e,
  o,
  a,
  {
    library: t,
    accents: i,
    weaponFX: r,
    body: s,
    castFactory: l = Ye,
    scenery: c,
    createStage: u,
    graphics: f,
  },
) {
  ;((n.debug.onShaderError = (b, y, E, L) => {
    let I = [b.getProgramInfoLog(y), b.getShaderInfoLog(E), b.getShaderInfoLog(L)].filter(Boolean).join(' ')
    throw new Error('Shader compilation failed. ' + I)
  }),
    (n.shadowMap.enabled = !0),
    (n.shadowMap.type = Te),
    (n.toneMapping = ie),
    (n.toneMappingExposure = 1.05))
  let h = new Re(),
    d = o.camera,
    p = u?.(h, n, o.reduced),
    g = s?.(n, a) ?? null,
    [v, S, T] = await Promise.all([Ze(h, n, p?.scenery ?? c), l(h, t, g, p?.bossFinish), g]),
    M = Je(h, i, {
      weaponFX: r,
      bossFX: p?.bossFX,
    }),
    m = M.prepare,
    w = dt(e)
  f?.connect(n)
  let x = Nt(n, h, d, v, {
    canvas: e,
    graphics: f,
    resolution: document.getElementById('scale'),
    profile: p?.profile,
    maxPixels: useWebP && matchMedia('(pointer:coarse)').matches ? 1048576 : 2073600,
    quality: !useWebP && !t ? 'high' : a.get('quality'),
  })
  return {
    dressed: !!T,
    dispose: x.dispose,
    readTargets: x.readTargets,
    scale: x.scale,
    prepare: x.prepare,
    sync: x.sync,
    orbit(b, y) {
      o.orbit(b, y)
    },
    redraw() {
      x.render(0)
    },
    reset() {
      M.reset()
    },
    render(b, y, E, L = !1) {
      ;(Rt(b, y, o, S, p, E, L),
        Ut(b, v),
        v.update(b.visualTime, y, d, bt(b.hero), bt(b.boss)),
        M.update(b.actors, b.events, y, d, b.clock, b.dangers),
        w.update(d, L ? null : b.lock),
        m ? (m(() => x.render(y)), (m = null)) : x.render(y))
    },
  }
}
export { nt as a, pt as b, mt as c, oo as d, dt as e, Rt as f, Ut as g, ai as h }
