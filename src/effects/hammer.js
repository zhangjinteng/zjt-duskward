// 按蓄力、格挡和落锤时间安排特效。地面冲击点与空中锤头的位置需分别计算。
/** @import * as THREE from 'three' */
/** @import * as Wm from '../skills/weapon-motions/contracts.ts' */
/** @import * as Fx from './contracts.ts' */
/** @import * as IdleTypes from '../animation/idle.ts' */
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
import {
  M as Ct,
  N as Ft,
  b as Bt,
  c as ft,
  d as P,
  e as j,
  f as vector3,
  g as vector32,
  h as q,
} from './brush-strokes.js'
import { B as Ut, Ic as Vector3, p as Yt, x as Tt } from '../vendor/three-webgl.js'
import {
  createActor,
  setClip,
  clamp,
  lerp,
  smoothStep,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.ts'
var ot = 0,
  x = 2,
  Ht = 4,
  rt = 5,
  et = 6,
  Wt = 7,
  Et = 8,
  lt = 9,
  Zt = 10,
  it = 12,
  Dt = 13,
  fragmentShader = `
uniform float clock;
uniform float strength;
varying vec2 vUV;
varying vec3 vLight;
varying vec2 vBrush;
float sat(float f){return clamp(f,0.,1.);}
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float line(float d,float w){
  float aa=max(fwidth(d)*.54,.0001);
  return (1.-smoothstep(max(.0,w*.64-aa),w+aa,abs(d)))*min(1.,w*1.45/aa);
}
float sq(float x){return x*x;}
float fade(float v){return 1.-smoothstep(.76,1.,v);}
vec4 basalt(vec2 p,float heat){
  vec2 edge=abs(p);
  float dist=max(edge.x,edge.y);
  float grain=noise(p*31.);
  float f=noise(p*3.7)*.62+noise(p*12.)*.28+grain*.10;
  float edgeLight=smoothstep(.92,1.01,dist+.12*(f-.5)+.093*grain);
  float cracks=line(f+.31*p.y-.43,.014)*smoothstep(.6,1.4,heat);
  float shelf=floor(f*5.)*.2;
  vec3 stone=mix(vec3(.004,.003,.009),vec3(.087,.075,.11),shelf*shelf*(.61+.62*grain));
  vec3 hot=vLight*(.05+.27*f+heat*(edgeLight*1.8+cracks*1.23)*f);
  return vec4(stone+hot,1.);
}
vec4 sweep(vec2 p,float seed){
  float s=p.x;
  float t=s*6.+seed*2.5-clock*3.7;
  float f=noise(vec2(t,p.y*3.));
  float v=p.y+.15*(f-.5)*(1.-s);
  float y=abs(v);
  float threads=noise(vec2(t*.86,19.*v+s*.9));
  float env=smoothstep(0.,.62,s)*smoothstep(0.,.135,1.-s)*fade(abs(p.y));
  float wisp=v+.087*sin(7.*s+seed+clock*3.)+.13*(threads-.5);
  float veil=smoothstep(.15,.65,threads*.64+f*.33+.24*s);
  float white=line(wisp-.47,.052)+.57*line(wisp+.51,.017);
  float body=pow(sat(1.-y),1.6)*(.18+threads*1.23)*smoothstep(.08,.8,s+f*.27-.1);
  float helix=line(v-.56*sin(4.*s+seed),.023);
  vec3 stream=vLight*(body*(.57+.76*veil)+white*1.46+helix*.53)+min(length(vLight),1.)*vec3(.68,.83,1.)*sq(white);
  return vec4(stream*env,sat(env*(body*.75+white*.67))*min(length(vLight),1.));
}
vec4 shatter(vec2 p,float age){
  float r=length(p);
  vec2 d=p/max(.001,r);
  if(r>1.)return vec4(0.);
  float f=noise(p*5.+.7), g=noise(p*23.);
  float rad=r+.05*(f-.5)+.022*(g-.5);
  float cover=sat(age*5.5-rad*1.12);
  float cut=noise(d*4.8+p*1.54)+.116*(g-.5)+.041*(noise(p*54.)-.5);
  float lava=line(cut-.48,max(.001,.037*(1.-r)+.004))*.96;
  lava+=line(noise(p*6.4)+g*.13-.46,.028)*.52*fade(1.3*r);
  float a=fade(age)*fade(r)*sat(cover*6.)*fade(rad+age*.31);
  float crater=smoothstep(.08,.25,rad)*(1.-smoothstep(.57,.95,rad));
  vec3 molten=vLight*(lava*(.47+1.32*f)*crater+exp(-rad*7.)*1.3);
  return vec4((vec3(.028,.014,.04)*g+molten)*a,a*sat(.89+f*.1)*(.92-.47*age));
}
vec4 shock(vec2 p,float age){
  float r=length(p);
  vec2 d=p/max(.001,r);
  if(r<.46 || r>.966)return vec4(0.);
  float f=noise(8.*d+p*5.-age*1.9);
  float g=noise(31.*d-p*8.+age*7.);
  float delta=r-.765+.078*(f-.5)+.03*(g-.5);
  float rim=line(delta,.022)*(.58+f)+line(delta-.092,.006);
  float cloud=line(delta+.073,.19)*f*g;
  float spray=smoothstep(.45,.88,g)*line(delta+.065,.115);
  float a=rim+.73*cloud+.52*spray;
  return vec4((vLight*(a+.41*rim)+vec3(.14,.15,.18)*cloud),sat(a)*.53)*fade(age);
}
vec4 facet(vec2 p,float hot){
  float dist=max(abs(p.x),abs(p.y));
  float edge=smoothstep(.83,1.,dist);
  float beam=line(p.x+p.y*.22-.1,.08);
  float striation=noise(vec2(p.x*21.+p.y*3.,p.y*2.));
  vec3 color=vLight*(.21+.52*striation+.4*p.y+hot*(edge+beam*.32));
  return vec4(max(vec3(0.),color),.73+.27*edge);
}
vec4 flame(vec2 p,float age){
  vec2 xy=vec2(p.x,p.y*.5+.5);
  float n=noise(vec2(p.x*3.,xy.y*2.-clock*6.));
  float f=noise(vec2(p.x*9.+n,xy.y*3.-clock*9.));
  float fall=1.-xy.y;
  float d=abs(p.x+(n-.5)*xy.y*.64);
  float k=sat(1.-d*1.4/max(.01,fall))*(.28+n*.58+f*.6);
  k*=smoothstep(.0,.09,xy.y)*fall*fade(abs(p.x));
  return vec4(vLight*(k*2.7+sq(k)*1.25)+vec3(.65,.7,.86)*sq(k),sat(k)*.86);
}

vec2 rotateBy(vec2 v, float a) {
  float c=cos(a), s=sin(a);
  return vec2(c*v.x-s*v.y,s*v.x+c*v.y);
}
// Starlight wraps over a dark centre. Use Cartesian samples on a rotating
// unit circle to avoid a phase seam as the disk winds past the camera.
vec4 gravity(vec2 p, float phase){
  p=rotateBy(p,-.21-.085*sin(phase*1.5));
  float r=length(p);
  if (r>1.) return vec4(0.);
  vec2 d=p/max(r,.0001);
  float horizon=.365;
  float x=r-horizon;
  float turbulence=noise(rotateBy(d*8.,phase*.45-2.8*r));
  float corona=noise(rotateBy(d*24.,phase*.34-1.22*r)+turbulence);
  float veil=exp(-max(x,0.)*(9.-5.*turbulence))*pow(corona*.66+turbulence*.7,2.);
  float rim=line(x,.005)+.22*line(x-.018,.004);
  float day=smoothstep(-.003,.006,x);
  float heat=smoothstep(-.7,1.,d.x*.53+d.y*.84);
  vec3 hue=mix(vec3(.47,.045,1.12),vec3(1.5,.275,.014),heat);
  vec3 aura=hue*(veil*1.46+corona*exp(-abs(x)*39.)*1.6);
  vec3 dark=vec3(.001,.00015,.004)+hue*(.27*line(x+.024,.002)+.029*exp(-abs(x)*14.));
  vec3 sky=mix(dark,aura,day)+mix(vec3(1.7,.61,2.7),vec3(3.7,2.2,1.),heat)*rim;
  // Oblique plane with a lensed far side and a foreshortened near lip.
  vec2 disk=vec2(p.x,p.y*5.3+.25);
  float dist=length(disk);
  float flow=phase*1.98-.87*dist;
  vec2 plane=rotateBy(disk/max(.01,dist),flow);
  float f=noise(plane*3.6+dist*16.);
  float g=noise(plane*8.7+dist*47.+f*.7);
  float streak=pow(.59*f+.66*g,3.)+.17;
  float mask=smoothstep(.38,.46,dist)*(1.-smoothstep(.52,1.03,dist));
  float visible=mix(day,1.,1.-smoothstep(-.065,-.031,p.y));
  vec3 plasma=mix(vec3(.97,.13,.018),vec3(1.44,.81,.36),sat((.9-dist)*1.24+f*.38));
  float sheet=mask*visible*streak;
  float gleam=exp(-abs(p.y+.083)*98.)*exp(-abs(p.x-.37)*5.);
  float light=sheet*2.08+.88*gleam;
  sky+=plasma*light*.75+vec3(1.1,.84,.52)*sq(light)*.23;
  return vec4(sky,max(1.-day,sat(veil+sheet+.4*rim)))*fade(r)*vLight.r;
}
// Use a fast centre and slower outside strands to comb the wake into
// tongues of flame. A pinstripe on the hot side stays clean in motion.
vec4 rush(vec2 uv,float seed){
  float s=uv.x, y=uv.y;
  float run=s*5.3+seed-clock*3.45;
  float n=noise(vec2(run,y*3.));
  float tide=noise(vec2(run*.53,y*7.+n*2.));
  float v=y+.47*(n-.5)+.26*(tide-.5);
  float warp=noise(vec2(run*1.59,v*15.+n*3.));
  float filament=noise(vec2(run*1.88,v*37.+warp*2.));
  float mask=smoothstep(.0,.54,s)*(1.-smoothstep(.87,1.,s))*fade(abs(y));
  float crest=line(v-.22,.024)+.42*line(v-.37,.012);
  float plume=sat(1.-abs(v+.08)*1.2);
  float fire=smoothstep(.26,.94,plume*(.67*warp+.36*n+.37*tide+.35*filament));
  float smoke=.23*plume*warp;
  vec3 hot=mix(vLight,vLight*vec3(1.4,3.,4.6),fire);
  vec3 rgb=hot*(fire*1.4+smoke)+vLight*crest*1.45;
  return vec4(rgb,sat(fire*.73+smoke+crest*.42)*min(1.,length(vLight)))*mask;
}

// The face bows along the swing. The dense lip outruns a dark fold of
// compressed air, opening into separate ribs as it thins.
vec4 compressAir(vec2 p,float age){
  float y=p.y;
  float r=abs(y);
  float q=1.-sq(1.-age);
  float end=fade(r)*fade(abs(p.x));
  float grain=noise(vec2(y*12.,age*3.));
  float ridge=.09+.53*q-(.63+.31*q)*y*y;
  float d=p.x-ridge+(.014+.071*age)*(grain-.5);
  float width=(.051-.033*age)*(1.15-.68*r);
  float face=line(d,width);
  float split=line(d+.082+.075*grain+q*.08,width*.54);
  float rim=line(d-.062-q*.081,width*.42);
  float ribs=noise(vec2(y*43.+3.*d,grain+age*4.));
  float dust=sat(1.-abs(d+.15+grain*.12)*2.2)*sat(.24+ribs-.72*age);
  float core=face*(.66+.7*grain)+split*ribs+rim*.67;
  float flash=exp(-4.2*abs(d))*sq(1.-age);
  vec3 light=vLight*(core*1.7+.44*flash+.23*dust*ribs);
  light+=vec3(1.,.92,.72)*face*flash*.8;
  return vec4(light,sat(.76*dust+.51*core))*end*(1.-age);
}

void main(){
  float m=vBrush.x, a=vBrush.y;
  vec4 color;
  if(m<.5)color=basalt(vUV,a);
  else if(m<2.5)color=sweep(vUV,a);
  else if(m<4.5)color=shatter(vUV,a);
  else if(m<5.5)color=shock(vUV,a);
  else if(m<6.5)color=facet(vUV,a);
  else if(m<7.5)color=flame(vUV,a);
  else if(m<8.5){
    float w=a*(.59+.41*sat(.94*dot(vUV,vUV)));
    color=vec4(vLight*w,w);
  }
  else if(m<9.5)color=vec4(0.,0.,0., sq(sat(1.-dot(vUV,vUV)))*a);
  else if(m<10.5)color=gravity(vUV,a);
  else if(m<12.5)color=rush(vUV,a);
  else color=compressAir(vUV,a);
  gl_FragColor=color*strength;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  Ot = class extends Bt {
    constructor(/** @type {THREE.Group} */ o) {
      super(o, 768)
      let { material } = this.mesh
      ;((this.mesh.name = 'Hammer fragments'),
        (this.mesh.renderOrder = 18),
        (material.uniforms.strength = {
          value: 1,
        }),
        Object.assign(material, {
          fragmentShader,
          blending: Yt,
          blendSrc: Tt,
          blendDst: Ut,
        }))
    }
    /** @param {number} [o] */
    end(o) {
      ;((this.mesh.material.uniforms.strength.value = o), super.end())
    }
    dispose() {
      ;(this.mesh.removeFromParent(), this.mesh.material.dispose(), this.mesh.geometry.dispose())
    }
  }
var /** @type {Wm.RGB} */ G = [1, 0.36, 0.044],
  /** @type {Wm.RGB} */ E = [1, 0.85, 0.52],
  /** @type {Wm.RGB} */ Z = [0.045, 0.51, 1.28],
  /** @type {Wm.RGB} */ H = [0.51, 1, 1.34],
  /** @type {Wm.RGB} */ ct = [0.46, 0.081, 1.15],
  /** @type {Wm.RGB} */ N = [1.23, 0.128, 0.021],
  /** @type {Wm.RGB} */ Rt = [0.12, 0.089, 0.135]
function tt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {number} */ e, /** @type {number} */ a, /** @type {number} */ angle, /** @type {Wm.RGB} */ u, /** @type {number} */ h, n = !1) {
  if (a < 0.005 || e < 0.002 || h <= 0.005) return
  let layer = t.layer,
    d = t
      .v()
      .crossVectors(Math.abs(s.y) > 0.91 ? vector32 : vector3, s)
      .normalize(),
    p = t.v().crossVectors(s, d),
    cosine = Math.cos(angle),
    sine = Math.sin(angle),
    f = t.v().copy(d).multiplyScalar(cosine).addScaledVector(p, sine),
    g = t.v().copy(p).multiplyScalar(cosine).addScaledVector(d, -sine),
    m = t.offset(o, s, a).addScaledVector(g, e * 0.22),
    v = t.offset(o, s, -a * 0.58),
    y = n ? et : ot,
    V = t.v().subVectors(layer.eye, o),
    b = V.dot(s) > 0,
    M = e * 0.76,
    S = t.offset(o, f, -e),
    w = t.offset(o, g, -M),
    I = t.offset(o, f, e),
    z = t.offset(o, g, M),
    k = V.dot(f) > 0,
    _ = V.dot(g) > 0,
    Y = k ? I : S,
    B = _ ? z : w,
    L = k ? S : I,
    U = _ ? w : z
  ;(layer.quad(Y, B, m, m, u, h * (k ? 0.57 : 0.27), y, -1, 1, 1.1),
    layer.quad(Y, B, v, v, u, h * 0.11, y, -1, 1, 0.3),
    b
      ? (layer.quad(B, L, m, m, u, h * 0.13, y, -1, 1, 0.95), layer.quad(Y, U, m, m, u, h * 0.36, y, -1, 1, 0.52))
      : (layer.quad(B, L, v, v, u, h * 0.21, y), layer.quad(Y, U, v, v, u, h * 0.32, y)),
    t.line(Y, m, Math.min(e * 0.13, 0.023), u, h * (n ? 2.6 : 0.97)))
}
function vo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ u, /** @type {Wm.RGB} */ h, /** @type {number} */ n) {
  let fraction = easeOutCubic(i / 0.31),
    d = a * (0.81 + 0.44 * q(u + 1)),
    from = t.offset(o, s, a * 0.054),
    r = t.v(),
    l = t.v(),
    f = q(u + 2) < 0.5 ? 1 : -1,
    g = a * (0.007 + 0.009 * q(u + 3))
  for (let index = 1; index <= 5; index++) {
    let V = (index - 1) / 5
    if (fraction <= V) break
    let b = (q(u + 4 + index) - 0.5) * 0.19 + (index === 2 ? f * 0.075 : 0)
    ;(r
      .copy(o)
      .addScaledVector(s, d * (index / 5))
      .addScaledVector(e, a * b),
      r.lerp(from, clamp(1 - (fraction - V) * 5)),
      t.line(from, r, g * (1 - V), h, n * (1 - 0.82 * V)),
      from.copy(r),
      index === 2 && l.copy(r))
  }
  if (fraction <= 0.47) return
  let m = (fraction - 0.47) / 0.53
  from.copy(l)
  let v = a * (0.22 + q(u + 10) * 0.33)
  for (let index2 = 1; index2 <= 2; index2++) {
    let V = (index2 - 1) / 2
    if (m <= V) return
    ;(r
      .copy(l)
      .addScaledVector(s, a * (0.154 * index2 + 0.12 * q(u + index2 + 11)))
      .addScaledVector(e, (f * v * index2) / 2)
      .lerp(from, clamp(1 - 2 * (m - V))),
      t.line(from, r, g * (0.55 - 0.5 * V), h, n * (0.65 - 0.5 * V)),
      from.copy(r))
  }
}
function vt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ u) {
  return t
    .offset(o, s, a)
    .addScaledVector(e, i * a)
    .setY(o.y + u)
}
function yt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ position, /** @type {THREE.Vector3} */ position2, /** @type {Wm.RGB} */ e, /** @type {number} */ a) {
  let eye = t.layer.eye
  ;(position2.x - position.x) * (eye.z - position.z) <= (position2.z - position.z) * (eye.x - position.x) ||
    t.layer.quad(t.floor(position, 0.002), t.floor(position2, 0.002), position2, position, e, a, ot, -1, 1, 1.52)
}
var /** @type {Wm.RGB} */ Xt = [0, 0, 0]
function yo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e, /** @type {THREE.Vector3} */ a, /** @type {number} */ i, /** @type {number} */ u, /** @type {number} */ h, /** @type {number} */ n, /** @type {Wm.RGB} */ c, /** @type {number} */ d) {
  let p = 0.098 + 0.051 * q(n + 1),
    r = 0.19 + 0.092 * q(n + 2),
    l = h - p - r,
    f = (h - p) / (h < p ? p : r),
    fraction = clamp(l / 0.123),
    m = l > 0 ? 0.2 + 0.51 * fraction * (1 - fraction) : 1 - (f < 0 ? 1 : 0.8) * f * f,
    v = j(h, 0, 0.073, 0.59, 0.88)
  if (v < 0.015) return
  let y = (0.53 + q(n + 3) * 0.31) * i,
    V = y * (0.33 + 0.25 * q(n + 4)) * v,
    b = Math.max(0, a.dot(s)),
    M = (0.41 + 0.49 * q(n + 5)) * m * (1 - 0.84 * b * b) * (t.reduced ? 0.26 : 1),
    S = M * V,
    w = V * Math.sqrt(1 - M * M),
    I = y - w,
    z = u * (0.69 + q(n + 6) * 0.26) * v,
    k = t.offset(o, s, y - w * 0.5),
    _ = t.offset(k, s, -V * 0.94),
    Y = t.offset(k, s, V * 0.94),
    B = z * y * 1.72
  t.layer.quad(
    t.offset(_, e, -B),
    t.offset(_, e, B),
    t.offset(Y, e, B),
    t.offset(Y, e, -B),
    Xt,
    1,
    lt,
    -1,
    1,
    0.74 * v,
  )
  let L = vt(t, o, s, e, I + w * 0.27, -z, S * 0.81),
    U = vt(t, o, s, e, I, -z * 0.44, S),
    F = vt(t, o, s, e, I + w * 0.13, z * 0.86, S * (0.54 + 0.41 * q(n + 7))),
    T = vt(t, o, s, e, y, z * 0.76, 0),
    C = vt(t, o, s, e, y - w * 0.11, -z * 0.83, S * 0.14),
    A = d * v * (0.29 + 0.71 * P(h, 0.59, 0.09))
  ;(t.layer.quad(U, F, T, C, c, 0.018 + 0.077 * A, ot, -1, 1, 0.36),
    t.layer.quad(L, U, C, C, c, 0.017 + 0.13 * A, ot, -1, 1, 0.72),
    yt(t, L, U, c, 0.25 * A),
    yt(t, U, F, c, 0.34 * A),
    yt(t, F, T, c, 0.12 * A),
    yt(t, T, C, c, 0.043 * A),
    yt(t, C, L, c, 0.16 * A))
}
function go(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {number} */ s, /** @type {THREE.Vector3} */ e, /** @type {number} */ a, /** @type {number} */ i, /** @type {Wm.RGB} */ u, /** @type {number} */ h, /** @type {number} */ n) {
  let c = t.v(),
    d = t.v(),
    p = t.v()
  for (let index = 0; index < h; index++) {
    let l = i + index * 41,
      f = a - 0.046 - 0.078 * q(l + 12)
    if (f <= 0) continue
    let angle = (TAU * (index + q(l + 13))) / h
    c.set(Math.sin(angle), 0, Math.cos(angle))
    let m = s * (0.16 + 0.49 * q(l + 2)) * (1 - 0.79 * Math.max(0, e.dot(c))),
      root = Math.sqrt((8 * m) / 26),
      y = f - root,
      V = s * (0.83 + 0.46 * q(l + 4))
    if (y < root * 0.25 + 0.13) {
      let fraction = clamp((y * 4) / root),
        fraction2 = clamp(f / root),
        S = m * (4 * fraction2 * (1 - fraction2) + 0.25 * fraction * (1 - fraction)),
        w = s * (0.016 + 0.026 * q(l + 7)) * j(f, 0, 0.063, root * 1.25, root * 1.25 + 0.13)
      ;(p.copy(o).addScaledVector(c, V * (0.26 + 0.74 * fraction2 + 0.11 * fraction * (1 - 0.36 * fraction))),
        (p.y += S + w * 0.52),
        S < s * 0.12 && t.layer.disc(t.floor(p), w * 2.46, Xt, 1, lt, 0.58 * P(S, s * 0.12, 0)),
        d
          .copy(c)
          .setY(Math.sin(f * 12 + l))
          .normalize(),
        tt(t, p, d, w, w * 1.58, angle + f * 12, u, n * (0.082 + 0.38 * (1 - fraction2))))
    }
    if (y > 0 && y < 0.37 && index % 2 === 0) {
      let b = y / 0.37,
        M = s * (0.036 + 0.14 * b)
      ;(p.copy(o).addScaledVector(c, V * (1 + 0.12 * b)),
        (p.y += M * 0.78),
        t.veil.flare(p, M * 1.5, M, Rt, 0.58 * j(b, 0, 0.16, 0.33, 1), ft.mist, index * 4))
    }
  }
}
function zt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a, /** @type {number} */ i, /** @type {boolean} */ u, /** @type {number} */ h) {
  let n = s / (u ? 1.34 : 0.86)
  if (n < 0 || n >= 1) return
  let c = P(n, 1, 0.56),
    d = t.floor(o)
  if ((t.layer.disc(d, e * 0.87, a, h * c, Ht, n), n < 0.55)) {
    let y = e * (0.13 + 1.2 * easeOutCubic(n / 0.55))
    t.layer.disc(t.floor(d, 0.039), y, a, 2.15 * (1 - n / 0.55) ** 2 * h, rt, n / 0.55)
  }
  let position = t.v().subVectors(t.layer.eye, o).setY(0).normalize(),
    position2 = t.v(),
    l = t.v(),
    f = t.reduced ? 5 : u ? 13 : 7,
    g = q(i) * TAU,
    m = TAU / f,
    v = Math.round((Math.atan2(-position.z, -position.x) - g) / m)
  for (let index = 0; index < f; index++) {
    let V = (v + (index % 2 ? (index + 1) / 2 : -index / 2) + 2 * f) % f,
      b = i + 79 * V,
      M = g + V * m,
      S = n - 0.018 - 0.063 * q(b)
    if (S <= 0) continue
    if (V % 2 === 0) {
      let angle = M + m * 0.5
      ;(position2.set(Math.cos(angle), 0, Math.sin(angle)), l.set(-position2.z, 0, position2.x), vo(t, d, position2, l, e, S, b, a, h * c * 0.97))
    }
    let w = M - m * (0.39 + 0.22 * q(b + 16)),
      I = M + m * (0.61 - 0.22 * q(i + 79 * ((V + 1) % f) + 16)),
      angle2 = (w + I) * 0.5
    ;(position2.set(Math.cos(angle2), 0, Math.sin(angle2)),
      l.set(-position2.z, 0, position2.x),
      yo(t, d, position2, l, position, e, Math.tan((I - w) * 0.5), S, b, a, h))
  }
  t.reduced ||
    (go(t, d, e, position, u ? s : s * 1.32, i, a, u ? 10 : 4, h), t.mist(d, s * 1.36, e * 0.73, Rt, u ? 8 : 4))
}
function ut(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {number} */ e, /** @type {number} */ a, /** @type {Wm.RGB} */ i, /** @type {number} */ u) {
  if (e < 0.004 || u < 0.004) return
  let h = t.offset(o, s, e),
    n = t.v().crossVectors(s, t.v().subVectors(t.layer.eye, o)).setLength(a)
  ;(t.layer.quad(
    t.v().subVectors(o, n),
    t.v().addVectors(o, n),
    t.v().addVectors(h, n),
    t.v().subVectors(h, n),
    i,
    u,
    Wt,
  ),
    t.line(o, h, a * 0.054, i, 0.95 * u))
}
function Gt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a, /** @type {boolean} */ i) {
  if (s < 0 || s > 1.13) return
  let u = t.v().subVectors(t.layer.eye, o).setY(0).normalize(),
    h = t.reduced ? 4 : 7,
    vector = t.v(),
    c = t.v()
  for (let index = 0; index < h; index++) {
    let angle = (TAU * (index + 0.43 * q(index + 17))) / h
    vector.set(Math.sin(angle), 0, Math.cos(angle))
    let r = s - 0.07 - 0.134 * q(index + 42),
      l = j(r, 0, 0.119, 0.224, 0.66 + 0.26 * q(index + 11))
    if (!l) continue
    let f = 1 - 0.92 * Math.max(0, vector.dot(u)),
      g = e * (0.31 + 0.28 * q(77 + index))
    c.copy(o)
      .addScaledVector(vector, g)
      .setY(t.floorY + 0.014)
    let m = l * f * e * (0.44 + 0.63 * q(index + 3)),
      v = e * (0.054 + 0.057 * q(index + 12)) * l * Math.sqrt(f)
    if (
      (vector
        .multiplyScalar(0.27 + 0.75 * q(index))
        .setY(1)
        .normalize(),
      i)
    )
      tt(t, c, vector, v, m, angle, a, 1.21, !0)
    else {
      tt(t, c, vector, v * 0.91, m * 0.51, angle, a, 0.18 * l)
      let y = j(r, 0, 0.083, 0.142, 0.58)
      ut(t, c, vector, m * (0.54 + 0.71 * y), v * 1.22, a, 0.84 * y)
    }
  }
}
var /** @type {Wm.RGB} */ bt = [1, 0.48, 0.095],
  /** @type {Wm.RGB} */ fo = [0.018, 0.13, 0.29],
  Vt = [
    [0.028, 0.55, 0.72, 0.98],
    [0.165, 0.26, 0.87, 0.55],
    [0.242, -0.016, 0.81, 0.19],
    [0.156, -0.305, 0.68, -0.16],
    [0.045, -0.58, 0.446, -0.52],
    [0.018, -0.88, 0.085, -0.81],
  ]
function bo(/** @type {Fx.HammerBrush} */ t, /** @type {Wm.Frame} */ o, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e, /** @type {number} */ a, /** @type {Fx.Guard} */ i, /** @type {number|undefined} */ u) {
  let { t: h, held, reduced } = t,
    d = j(h, 0.085, 0.45, i.charge, i.charge + 0.27)
  if (!d) return
  let p = t.v().copy(o.forward).addScaledVector(e, -0.52).normalize()
  e.crossVectors(vector3, p)
  let r = P(h, 0.1, i.charge) * t.strength,
    l = reduced ? 0 : 0.5 + 0.5 * Math.sin(6 * (h + held)),
    f = reduced ? 0 : j(a, 0, 0.044, 0.067, 0.184),
    g = t
      .v()
      .lerpVectors(o.tip, s, d)
      .addScaledVector(p, -0.086 * d - 0.104 * f),
    m = t.v().subVectors(t.layer.eye, g).dot(e) > 0 ? -1 : 1
  for (let index = 0; index < 2; index++) {
    let S = index ? -m : m
    for (let index2 = 0; index2 < Vt.length - 1; index2++) {
      let I = (u === i.blockTimes[1] ? Vt.length - 2 - index2 : index2) * 0.027,
        z = j(a, I, I + 0.036, I + 0.058, I + 0.25) * (reduced ? 0.3 : 1),
        k = P(h, 0.09 + index2 * 0.047, 0.37 + index2 * 0.047) * P(h, i.charge + 0.26 - index2 * 0.022, i.charge)
      if (k < 0.01) continue
      let [_, Y, B, L] = Vt[index2],
        [U, F, T, C] = Vt[index2 + 1],
        A = S * k,
        W = t.offset(g, p, -0.072 * z),
        D = (0.58 + 0.42 * k) * A,
        J = t.offset(W, e, _ * A).addScaledVector(vector3, Y * k),
        X = t
          .offset(W, e, B * D)
          .addScaledVector(vector3, L * k)
          .addScaledVector(p, -0.22 * k),
        st = t
          .offset(W, e, T * D * 0.94)
          .addScaledVector(vector3, (C - 0.02) * k)
          .addScaledVector(p, -0.23 * k),
        pt = t.offset(W, e, U * A).addScaledVector(vector3, (F - 0.02) * k),
        nt = t
          .v()
          .lerpVectors(J, pt, 0.35)
          .addScaledVector(p, 0.056 * k),
        ht = t
          .v()
          .lerpVectors(X, st, 0.31)
          .addScaledVector(p, 0.075 * k),
        gt = k * (0.18 + 0.28 * r + 0.095 * l + z * 1.32)
      ;(t.layer.quad(nt, ht, st, pt, fo, k * (0.63 + 1.5 * z), et, -1, 1, 0.83),
        t.layer.quad(J, X, ht, nt, bt, k * (0.34 + 0.46 * z), et, -1, 1, 0.54),
        t.line(J, X, 0.013, E, gt),
        t.line(nt, ht, 0.027, Z, gt * 1.5),
        t.line(X, ht, 0.018, bt, gt),
        z > 0.01 && t.glint(X, 0.112, E, z))
    }
  }
  let v = t.offset(g, vector3, 0.76 * d),
    y = t.offset(g, vector3, -0.72 * d),
    V = t.offset(g, p, 0.125 * d),
    b = d * (0.64 + 0.44 * r + 0.19 * l)
  for (let index3 = 0; index3 < 2; index3++) {
    let S = t.offset(g, e, (index3 ? -m : m) * 0.234 * d)
    ;(t.layer.quad(S, y, V, v, Z, b * (index3 ? 0.87 : 0.44), et, -1, 1, 1.06),
      t.line(v, S, 0.032, bt, b),
      t.line(S, y, 0.032, bt, b))
  }
  ;(t.line(v, V, 0.018, H, b),
    t.line(y, V, 0.018, H, b),
    t.glint(V, 0.18 * d, H, b),
    t.illuminate(g, Z, b * 1.57))
}
function Jt(/** @type {Fx.HammerBrush} */ t, /** @type {Wm.Frame} */ o, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e, /** @type {number} */ a, /** @type {Wm.RGB} */ i, /** @type {boolean} */ u) {
  let to2 = P(a, -0.139, 0.139),
    from = P(a, 0.007, 0.258),
    c = j(a, -0.139, -0.024, 0.077, 0.232) * (u ? 0.65 : 1)
  if (!c) return
  let forward = o.forward,
    p = t.v().copy(forward).addScaledVector(e, 0.35).addScaledVector(vector3, -0.56).normalize(),
    r = t.reduced ? 12 : u ? 17 : 24,
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.v()
  for (let index = 0; index <= r; index++) {
    let fraction = index / r,
      b = lerp(from, to2, fraction) * 2 - 1,
      sine = Math.sin(Math.PI * fraction),
      S = b * 0.59 + b * b * 0.69 + (u ? 0.15 : 0),
      w = (u ? 0.085 : 0.263) * sine * c
    ;(g
      .copy(s)
      .addScaledVector(forward, S)
      .addScaledVector(e, -b * 0.84)
      .addScaledVector(vector3, 1.04 * b),
      m.copy(g).addScaledVector(p, w),
      g.addScaledVector(p, -w * 0.62),
      index &&
        (t.layer.quad(l, g, m, f, i, c, x, (index - 1) / r, fraction, u ? 0.64 : 0.12),
        t.line(f, m, 0.014 * sine, u ? Z : E, c * 1.54)))
    let I = l,
      z = f
    ;((l = g), (f = m), (g = I), (m = z))
  }
  u || t.glint(l, 0.135, i, c)
}
function qt(/** @type {Fx.HammerBrush} */ t, /** @type {Wm.Frame} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a, /** @type {Fx.Guard} */ i, /** @type {number|undefined} */ u) {
  let h = t.offset(o.root, o.forward, 1.05).setY(1.07),
    n = t.v().crossVectors(vector3, o.forward).normalize()
  if (i.key === 'guard') bo(t, o, h, n, e, i, u)
  else {
    let c = t.t - i.blockTimes[0],
      d = P(c, -0.27, 0) * s
    ;(t.line(o.base, o.tip, 0.033, a, d),
      t.glint(o.tip, 0.18, a, d),
      Jt(t, o, h, n, c, a, !1),
      t.reduced || Jt(t, o, h, n, c - 0.038, Z, !0))
  }
}
var weakMap = new WeakMap()
function Vo(/** @type {Fx.HammerBrush} */ t) {
  let o = weakMap.get(t)
  return (
    o ||
      ((o = {
        positions: Array.from(
          {
            length: 49,
          },
          () => new Vector3(),
        ),
        lengths: new Float32Array(49),
      }),
      weakMap.set(t, o)),
    o
  )
}
function Qt(/** @type {Fx.HammerBrush} */ t, /** @type {number} */ from, /** @type {number} */ to2, /** @type {Wm.RGB} */ e, /** @type {number} */ a, /** @type {number} */ i, u = !1) {
  let h = t.t,
    n = Math.min(h, to2),
    c = Math.max(from, h - i)
  if (c >= n) return
  let d = P(h, from, from + 0.098) * P(h, to2 + i, to2),
    { positions, lengths } = Vo(t),
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.reduced ? 16 : Math.min(48, Math.ceil((n - c) * 137) + 1),
    v = 0
  for (let index = 0; index <= m; index++) {
    let C = lerp(c, n, index / m),
      position = positions[index]
    t.point(C, 'tip', position)
    let W = 0.026 * Math.min(1, (n - C) * 18)
    ;(W > 1e-4 &&
      (t.point(Math.max(from, C - W), 'tip', f),
      t.point(Math.min(n, C + W), 'tip', g),
      position.multiplyScalar(0.54).addScaledVector(f, 0.23).addScaledVector(g, 0.23)),
      index && (v += position.distanceTo(positions[index - 1])),
      (lengths[index] = v))
  }
  if (v < 0.038) return
  let y = a * (t.reduced ? 0.55 : 1) * P(v, 0, 1.13),
    V = t.reduced ? 11 : Math.min(38, Math.max(8, Math.ceil(v * 6))),
    b = t.v(),
    M = t.v(),
    S = t.v(),
    w = t.v(),
    from2 = t.v(),
    vector = t.v(),
    position2 = t.v(),
    _ = t.v(),
    Y = t.v(),
    B = t.v(),
    L = 1
  for (let index2 = 0; index2 <= V; index2++) {
    let C = index2 / V,
      A = v * C
    for (; L < m && lengths[L] < A;) L++
    let W = lengths[L] - lengths[L - 1]
    ;(_.lerpVectors(positions[L - 1], positions[L], W > 1e-6 ? (A - lengths[L - 1]) / W : 1),
      position2.subVectors(positions[Math.min(m, L + 1)], positions[Math.max(0, L - 2)]),
      vector.crossVectors(position2, l.subVectors(t.layer.eye, _)).normalize(),
      index2 && vector.dot(from2) < 0 && vector.negate(),
      index2 && vector.lerp(from2, 0.38).normalize(),
      from2.copy(vector))
    let D = Math.sin(C * Math.PI) ** 0.62
    if (
      (vector.multiplyScalar(y * D),
      S.copy(_).addScaledVector(vector, -0.93),
      w.copy(_).addScaledVector(vector, 1.16),
      Y.copy(_).addScaledVector(vector, 1.19 + 0.21 * Math.sin(h * 8 - C * 5.6)),
      index2)
    ) {
      let st = D * d
      ;(t.layer.quad(b, S, w, M, e, d * 1.47, x, (index2 - 1) / V, C, u && !t.reduced ? -1 : 1.7),
        t.line(b, S, 0.009 * D, e, st * 1.28),
        t.line(B, Y, 0.005 * D, E, st * 1.5))
    }
    B.copy(Y)
    let J = b,
      X = M
    ;((b = S), (M = w), (S = J), (w = X))
  }
  if (t.reduced) return
  let U = t.v(),
    F = t.v()
  for (let index3 = 0; index3 < 17; index3++) {
    let C = lerp(from, to2, (index3 + 0.34) / 17),
      A = h - C
    if (A <= 0 || A > 0.27) continue
    let W = d * Math.sin((Math.PI * A) / 0.27)
    ;(t.point(C, 'tip', U),
      position2.subVectors(t.point(C + 0.013, 'tip', F), U).normalize(),
      (position2.y += (q(55 + index3) - 0.36) * 2),
      (position2.x += q(21 + index3) - 0.5),
      U.addScaledVector(position2, A * 1.42),
      F.copy(U).addScaledVector(position2, 0.065 * W),
      t.line(U, F, 0.011, e, W * 1.05))
  }
}
function dt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {Wm.RGB} */ e, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ u, h = 0.18) {
  if (i <= 0.005) return
  let n = t.v().copy(o),
    c = t.v(),
    d = t.v(),
    p = t.reduced ? 0 : (t.t + t.held) * 15,
    r = u + 37 * Math.floor(p),
    fraction = smoothStep(p - Math.floor(p)),
    f = (/** @type {number} */ v) => lerp(q(r + v), q(r + 37 + v), fraction),
    g = t.reduced ? 5 : 11,
    m = t.v().subVectors(s, o).cross(vector3).normalize()
  m.lengthSq() || m.copy(t.light.right)
  for (let index = 1; index <= g; index++) {
    let y = index / g,
      V = Math.sin(Math.PI * y) * h
    ;(c.lerpVectors(o, s, y).addScaledVector(m, V * (f(index) * 1.5 - 0.27)),
      (c.y += V * (f(-index) - 0.28)),
      t.line(n, c, a * 2.75, e, 0.52 * i),
      t.line(n, c, a * 0.74, H, 1.46 * i),
      index % 3 === 0 &&
        !t.reduced &&
        (d.lerpVectors(n, c, 2).addScaledVector(m, -V * 1.56), t.line(n, d, a * 0.33, e, 0.9 * i)),
      n.copy(c))
  }
}
function Nt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a, /** @type {number} */ i, /** @type {number} */ angle, h = 28) {
  let sine = Math.sin(angle),
    cosine = Math.cos(angle),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = t.v(),
    right = t.layer.right,
    g = t.v().subVectors(t.layer.eye, o).normalize()
  for (let index = 0; index <= h; index++) {
    let v = index / h,
      angle2 = e + v * 4.83,
      sine2 = Math.sin(angle2),
      cosine2 = Math.cos(angle2)
    ;(r
      .copy(o)
      .addScaledVector(right, cosine2 * s)
      .addScaledVector(t.layer.up, sine2 * sine * s),
      r.addScaledVector(g, cosine * sine2 * s),
      l.lerpVectors(o, r, 1 + 0.098 * Math.sin(v * Math.PI)),
      index &&
        (t.layer.quad(d, r, l, p, a, i, x, (index - 1) / h, v, e),
        t.line(d, r, 0.008 * s, a, i * Math.sin(Math.PI * v))),
      d.copy(r),
      p.copy(l))
  }
}
function $t(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.Hammer&{charge:number}} */ o, /** @type {Wm.RGB} */ s) {
  let { t: e, held, strength, current } = t,
    h = e + held,
    n = P(e, 0, o.charge) * (0.36 + 0.64 * strength) * P(e, o.charge + 0.32, o.charge)
  if (!n) return
  let c = t.reduced ? 0 : h,
    d = 0.24 + n * 0.48,
    tip = current.tip
  if (
    (t.light.flare(tip, d * 1.24, d * 1.24, s, n * 0.48),
    t.glint(tip, 0.12 + d * 0.27, E, n * (0.81 + 0.22 * Math.sin(c * 7))),
    t.illuminate(tip, s, n * 2.65),
    Nt(t, tip, d * 0.92, c * 5, s, n, 0.46),
    Nt(t, tip, d * 1.32, -c * 4, E, n * 0.72, -0.55),
    t.reduced)
  )
    return
  let r = t.v(),
    l = t.v(),
    f = t.v()
  for (let index = 0; index < 34; index++) {
    let m = (c * 0.94 + q(77 * index)) % 1,
      angle = index * 2.4 + m * 0.99,
      y = (1 - m) * 1.72 + 0.21
    ;(r.set(Math.sin(angle) * y, Math.cos(angle * 2.7) * y * 0.63, Math.cos(angle) * y),
      l.copy(tip).add(r),
      f.copy(l).addScaledVector(r, 0.09),
      t.line(f, l, 0.014, s, 1.74 * n * Math.sin(m * Math.PI)),
      index % 5 === 0 && t.light.flare(l, 0.029, 0.029, E, n))
  }
  strength > 0.89 && dt(t, current.base, current.tip, s, 0.013, n, 99, 0.16)
}
function xt(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {number} */ e, /** @type {number} */ a, /** @type {Wm.RGB} */ i) {
  let u = t.reduced ? 4 : 9,
    h = t.v(),
    n = t.v(),
    c = t.v()
  for (let index = 0; index < u; index++) {
    let angle = (TAU * index) / u + 0.27
    ;(c.copy(t.layer.right).multiplyScalar(Math.cos(angle)).addScaledVector(t.layer.up, Math.sin(angle)),
      h.copy(o).addScaledVector(c, e * 0.11),
      n
        .copy(o)
        .addScaledVector(c, e * (0.48 + q(index) * 0.52))
        .addScaledVector(s, e * 0.42),
      t.line(h, n, 0.008 * e, i, a),
      t.line(h, n, 0.0022 * e, E, a * 2))
  }
}
function Mo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ position, /** @type {number} */ s, /** @type {number} */ e, /** @type {number} */ a) {
  let i = t.v(),
    u = t.v(),
    h = t.v()
  for (let index = 0; index < (t.reduced ? 6 : 27); index++) {
    let c = (q(index * 35 + 23) + e * (0.46 + 0.32 * q(index))) % 1,
      d = j(c, 0, 0.22, 0.82, 1) * a,
      angle = index * 2.4 - 4.6 * c * c,
      r = s * (1.1 - 0.76 * c + 0.22 * q(index + 1)),
      sine = Math.sin(angle),
      cosine = Math.cos(angle)
    ;(i.set(position.x + r * sine, lerp(0.03, position.y + r * 0.29 * sine, P(c, 0, 0.89)), position.z + r * cosine),
      h.set(-cosine, 1.4 - 1.9 * c, sine).normalize())
    let g = (0.019 + 0.077 * q(136 + index)) * d
    ;(tt(t, i, h, g, g * 1.42, e * 3.2 + index, c > 0.6 ? G : ct, 0.28 + c * 0.38),
      u.copy(i).addScaledVector(h, -g * 3.4),
      t.line(i, u, g * 0.16, G, d * 0.75))
  }
  if (!t.reduced)
    for (let index2 = 0; index2 < 90; index2++) {
      let c = (e * (0.56 + q(index2 + 12) * 0.39) + q(index2 * 71 + 5)) % 1,
        angle2 = ((index2 % 3) * TAU) / 3 + q(index2 * 39) * 1.05 + c * (1.6 + c) + e * 0.68,
        p = Math.sin(c * Math.PI) * a,
        r = s * (0.438 + (1 - c) * (0.32 + q(index2 + 47) * 0.45)),
        cosine2 = Math.cos(angle2),
        sine2 = Math.sin(angle2),
        g = 0.57 + 0.37 * q(39 * index2 + 2)
      ;(i
        .copy(position)
        .addScaledVector(t.layer.right, cosine2 * r)
        .addScaledVector(t.layer.up, (g * sine2 + cosine2 * 0.21) * r),
        u
          .copy(i)
          .addScaledVector(t.layer.right, (sine2 + 0.17 * cosine2) * 0.069 * r)
          .addScaledVector(t.layer.up, (-cosine2 * g + sine2 * 0.21) * 0.069 * r),
        t.line(i, u, 0.004 + 0.007 * q(index2 + 88), index2 % 4 ? G : ct, p * 1.26),
        index2 % 9 === 0 && t.glint(i, 0.062, E, p))
    }
}
function to(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.Hammer} */ o, /** @type {THREE.Vector3} */ s, e = 2.66) {
  let { t: a, held, strength, reduced } = t,
    n = /** @type {number} */ (o.beats.at(-1)),
    c = a - n,
    d = reduced ? 0 : a + held,
    p = j(a, 0.08, 0.62, n - 0.085, n + 0.012) * (0.57 + 0.43 * strength)
  if (!p) return
  let fraction = P(c, -0.46, 0),
    l = t.v().lerpVectors(t.current.root, s, P(c, -1.81, -0.46)),
    f = t.v().subVectors(l, t.layer.eye).setY(0).normalize()
  ;(l.addScaledVector(f, (1 - fraction) * 1.52),
    (l.y = lerp(e + 0.13 * Math.sin(d * 2) + 0.42 * P(c, -1.63, -0.73), Math.max(0.32, s.y), fraction)))
  let g = 0
  for (let beat of o.beats) g += j(a, beat - 0.05, beat + 0.045, beat + 0.058, beat + 0.33)
  let m = (1.25 + 2 * P(a, 0.44, n - 0.71) + 0.16 * g) * (1 - 0.81 * fraction) * p
  ;(t.fields?.sun(l, m), t.layer.flare(l, m, m, E, p, Zt, d), Mo(t, l, m, d, p))
  let v = t.floor(l)
  ;(t.illuminate(t.offset(v, vector3, 1.68), N, p * (1.19 + g * 0.82 + fraction * 3)),
    t.glint(
      t.offset(l, t.layer.right, m * 0.369).addScaledVector(t.layer.up, 0.012 * m),
      0.25 + m * 0.097,
      E,
      p * (0.72 + g),
    ))
}
function oo(/** @type {Fx.HammerBrush} */ t, /** @type {IdleTypes.PlanarPoint} */ o, /** @type {number} */ s, /** @type {number} */ e) {
  if (s >= 1.11 || t.reduced) return
  let a = t.floor(o, 0.04),
    position = t.v().subVectors(t.layer.eye, a).setY(0).normalize(),
    u = t.v(),
    h = t.v(),
    n = t.v(),
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = 19
  for (let index = 0; index < 7; index++) {
    let g = index % 2 === 0,
      m = q(index * 37 + 54),
      v = (s - 0.04 - m * 0.14) / (0.69 + m * 0.23)
    if (v <= 0 || v >= 1) continue
    let y = g ? N : ct,
      V = j(v, 0, 0.135, 0.38, 1) * e,
      angle = (index * TAU) / 7 + m * 0.39,
      M = 1 - 0.88 * P(Math.cos(angle) * position.x + Math.sin(angle) * position.z, -0.19, 0.76),
      S = P(v, 0, 0.4) * M * (1.55 + 1.45 * m) * e,
      w = (1.47 + 1.42 * m + v * 0.87) * e,
      to2 = P(v, 0, 0.48),
      from = P(v, 0.29, 1) * to2
    for (let index2 = 0; index2 <= l; index2++) {
      let fraction = index2 / l,
        Y = lerp(from, to2, fraction),
        angle2 = angle + (Y - 0.5) * 1.36 + v * 0.27,
        sine = Math.sin(Math.PI * Y)
      ;(u.set(Math.cos(angle2), 0, Math.sin(angle2)),
        h.copy(a).addScaledVector(u, w + sine * 0.59),
        (h.y += S * sine * (0.77 + 0.42 * Y)))
      let U = (0.2 + m * 0.17) * Math.sin(Math.PI * fraction) * Math.sqrt(M) * V
      ;(p
        .copy(h)
        .addScaledVector(u, -U)
        .addScaledVector(vector3, -U * sine),
        r
          .copy(h)
          .addScaledVector(u, U)
          .addScaledVector(vector3, U * sine),
        index2 &&
          (t.layer.quad(c, p, r, d, y, V * (0.46 + 0.65 * M), it, (index2 - 1) / l, fraction, index * 5.67),
          t.line(n, h, U * 0.041, g ? G : ct, V)),
        n.copy(h))
      let F = c,
        T = d
      ;((c = p), (d = r), (p = F), (r = T))
    }
    t.glint(h, 0.12, g ? G : ct, V)
  }
}
var /** @type {Wm.RGB} */ Pt = [0.027, 0.045, 0.33],
  /** @type {Wm.RGB} */ It = [0.21, 0.118, 1.27],
  /** @type {Wm.RGB} */ mt = [0.047, 0.93, 1.35],
  So = [mt, Pt, It, Z, Pt, Z]
function kt(/** @type {THREE.Vector3} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {THREE.Vector3} */ e, /** @type {THREE.Vector3} */ a, /** @type {THREE.Vector3} */ i, /** @type {THREE.Vector3} */ u) {
  return (e.subVectors(o, t).cross(a.subVectors(s, t)), e.dot(i.subVectors(u, t)) > 0)
}
function wo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ position, /** @type {number} */ e, /** @type {number} */ a, /** @type {number} */ i) {
  let u = e * 0.237,
    h = t.offset(o, position, e * 0.39),
    n = t.offset(o, position, e * 0.71),
    c = t.offset(o, position, e),
    d = t.v(-position.y, position.x, 0).normalize(),
    p = t.v().crossVectors(position, d),
    r = t.v().subVectors(t.layer.eye, o),
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.v(),
    v = t.v(),
    y = t.v(),
    V = t.v()
  for (let index = 0; index <= 6; index++) {
    let angle = a + (index * TAU) / 6
    if (
      (v.copy(d).multiplyScalar(Math.cos(angle)).addScaledVector(p, Math.sin(angle)),
      f.copy(h).addScaledVector(v, u),
      g.copy(n).addScaledVector(v, u * 0.72),
      index)
    ) {
      let w = So[index - 1]
      ;(kt(f, l, o, y, v, V, t.layer.eye) &&
        (t.layer.quad(f, l, o, o, w, i * 1.36, et, -1, 1, 1.4), t.line(l, o, u * 0.032, H, i)),
        kt(l, f, g, y, v, V, t.layer.eye) &&
          (t.layer.quad(l, f, g, m, w, i * 0.91, et, -1, 1, 0.77),
          t.line(l, f, u * 0.05, H, i * 1.76),
          t.line(l, m, u * 0.031, mt, i)),
        kt(m, g, c, y, v, V, t.layer.eye) &&
          (t.layer.quad(m, g, c, c, w, i * 0.7, et, -1, 1, 0.8), t.line(m, c, u * 0.028, w, i)))
    }
    ;(l.copy(f), m.copy(g))
  }
  if ((t.glint(o, e * 0.177, H, i * 1.17), t.light.flare(h, e * 0.64, e * 0.64, Z, 0.19 * i), t.reduced))
    return
  r.normalize()
  let b = a * 1.55
  for (let index2 = 0; index2 <= 20; index2++) {
    let S = index2 / 20,
      angle2 = b + S * 4.21,
      sine = Math.sin(S * Math.PI)
    if (
      (f
        .copy(h)
        .addScaledVector(d, u * 1.49 * Math.cos(angle2))
        .addScaledVector(p, u * 1.49 * Math.sin(angle2)),
      f.addScaledVector(position, (S - 0.5) * u * 1.4),
      index2)
    ) {
      let z = P(V.subVectors(f, h).dot(r), -u * 0.8, -u * 0.31)
      t.line(l, f, sine * u * 0.045, E, i * 1.81 * z)
    }
    l.copy(f)
  }
}
function zo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {number} */ e, /** @type {number} */ a, /** @type {number} */ i, /** @type {number} */ u, /** @type {number} */ h) {
  if (h < 0.01 || u > 0.23) return
  let n = t.v().crossVectors(s, t.v().subVectors(t.layer.eye, o)).normalize(),
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.reduced ? 9 : 19,
    v = P(u, 0.24, 0),
    y = t.reduced ? 0 : t.t,
    V = e * (1.24 + 1.77 * i)
  for (let index = 0; index <= m; index++) {
    let M = index / m,
      angle = M * 5.7 + a * 1.7 - y * 4,
      w = (a || 1) * Math.sin(M * 2.46) * 0.73 + 0.15 * Math.sin(angle),
      I = e * (0.08 + 0.27 * Math.sin(M * Math.PI)) * (0.83 + 0.13 * Math.cos(angle))
    if (
      (l.copy(o).addScaledVector(s, e * 0.63 + V * M),
      l.addScaledVector(n, e * M * w * (1 - 0.71 * i)),
      p.copy(l).addScaledVector(n, -I),
      r.copy(l).addScaledVector(n, I),
      f.copy(l).addScaledVector(n, I * (1.11 + 0.34 * Math.sin(angle))),
      index)
    ) {
      let z = 1 - M,
        k = h * v * P(u, 0.23 - 0.1 * M, 0.02 - 0.02 * M)
      ;(t.layer.quad(p, c, d, r, a < 0 ? It : Z, k, x, z, z + 1 / m, a + 1.2),
        t.line(g, f, e * 0.004 * z, mt, k * 1.7),
        t.line(c, p, e * 0.003 * z, H, k))
    }
    ;(c.copy(p), d.copy(r), g.copy(f))
  }
}
function qo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {number} */ e, /** @type {number} */ a, /** @type {number} */ i) {
  if (a < -0.79 || i <= 0) return
  let u = t.reduced ? 1 : 3
  for (let index = 0; index < u; index++) {
    let n = e * 37 + index * 21,
      c = e || (index % 2 ? 1 : -1),
      d = a - 0.095 - index * 0.085,
      p = P(d, -0.83, -0.39)
    if (!p) continue
    let fraction = clamp(1 + d / 0.39),
      position = t.offset(o, vector3, (e < 0 ? 0.26 : -0.45) + 0.33 * index)
    ;((position.z += c * (0.38 + 0.14 * index)), (position.x += 0.31 * index))
    let position2 = t.floor(s)
    ;((position2.z += c * (0.42 + 0.21 * index)), (position2.x += q(n) * 1.39 - 0.28))
    let g = t.v().lerpVectors(position, position2, fraction * fraction),
      m = t.v().subVectors(position, position2).normalize(),
      v = p * i * (0.37 + 0.4 * q(n + 11))
    ;(g.addScaledVector(m, v * 0.42), tt(t, g, m, v * 0.21, v, index + e, index % 2 ? mt : Z, 1.27, !0))
    let y = j(d, -0.5, -0.22, 0, 0.12)
    ;(y && t.line(g, position, 0.015, H, y), d > 0 && d < 0.23 && t.glint(position2, 0.25, H, P(d, 0.23, 0)))
  }
}
function ko(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {THREE.Vector3} */ s, /** @type {number} */ e) {
  let a = t.v(),
    position = t.v(),
    u = t.v(),
    h = t.v(),
    n = t.reduced ? 14 : 32
  for (let index = 0; index <= n; index++) {
    let d = index / n,
      p = d * e,
      r = 4 * p * (1 - p),
      sine = Math.sin(d * Math.PI)
    ;(position.lerpVectors(o, s, p),
      (position.y += 0.41 + 2.07 * r),
      (position.x += 1.69 * r),
      u.copy(position).addScaledVector(vector3, 0.21 * sine),
      index &&
        (t.layer.quad(a, position, u, h, It, e * 1.19, x, d - 1 / n, d, 0.75),
        t.line(a, position, 0.009 * sine, mt, e),
        index % 5 || t.glint(u, 0.079, E, e * sine)),
      a.copy(position),
      h.copy(u))
  }
}
function eo(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.Hammer} */ o, /** @type {THREE.Vector3} */ s) {
  let e = t.t,
    a = /** @type {number} */ (o.beats.at(-1))
  if (e <= o.beats[0] || e >= a + 1.31) return
  let fraction = P(e, o.beats[1], /** @type {number[]} */ (o.pauses)[2]),
    u = j(e, o.beats[2], /** @type {number[]} */ (o.pauses)[2], a - 0.45, a - 0.16),
    h
  for (let index = 0; index < 3; index++) {
    let beat = o.beats[index]
    if (e <= beat) break
    let d = index === 2 ? 0 : index ? 1 : -1,
      p = index === 2 ? 0 : index ? 0.19 : 0.081,
      r = e - a - p,
      l = t.reduced ? 0 : Math.min(e, a + p),
      f = P(r, 1.1, 0.49)
    if (!f) continue
    let fraction2 = easeOutCubic((e - beat) / 0.51),
      fraction3 = clamp(1 + r / 0.455),
      v = t.v(
        1.84 + (d === 1 ? -0.6 : 0.54) * fraction,
        (d ? 3.41 + 0.48 * fraction : 4.93) + 0.16 * Math.sin(l * 4 + index),
        d < 0 ? lerp(-2.59, -1.42, fraction) : d > 0 ? lerp(1.79, 5.45, fraction) : s.z + 0.05 - 2.2 * (1 - fraction),
      )
    ;(index === 0 && (h = v), index === 1 && u > 0.005 && ko(t, /** @type {THREE.Vector3} */ (h), v, u))
    let from = t.floor(s)
    d ? ((from.z += d < 0 ? -4.1 : 1.83), (from.x += d < 0 ? 1.32 : 0.95)) : (from.x += 0.37)
    let V = t.point(beat, 'tip'),
      b = t.v().lerpVectors(V, v, fraction2)
    ;((b.y += 0.89 * Math.sin(fraction2 * Math.PI)), b.lerp(from, fraction3 * fraction3))
    let M = t.v(0.27, 1, (d || 1) * (0.39 - 0.2 * fraction3)).normalize(),
      S = (d ? 1.53 : 2.05) * P(e, beat, beat + 0.27) * f,
      w = 1 + 0.32 * j(r, -0.43, -0.14, 0, 0.09)
    S < 0.005 ||
      (t.fields?.crystal(index, b, S),
      r > -0.11 && t.layer.disc(from, 0.57 * S, Pt, 1, lt, 0.72 * P(r, -0.11, 0)),
      qo(t, v, from, d, r, f),
      zo(t, b, M, S, d, fraction3, r, w * P(e, beat, beat + 0.4)),
      wo(t, b, M, S, index + 2.74 * l, w),
      r > 0 &&
        r < 0.31 &&
        (t.glint(from, 0.71, H, P(r, 0.31, 0)),
        t.burst(from, r, mt, 12, 4.2, {
          axis: vector3,
          life: 0.31,
          seed: index * 59,
        })))
  }
}
var /** @type {Wm.RGB} */ Po = [0.157, 0.104, 0.082],
  /** @type {Wm.RGB} */ Io = [1.13, 0.235, 0.041],
  /** @type {Wm.RGB} */ Mt = [0.028, 0.92, 0.82]
function Lo(/** @type {Fx.HammerBrush} */ t, /** @type {number} */ o) {
  let { t: s, reduced, current } = t,
    i = 32 / 60,
    u = 101 / 60,
    h = j(s, i, i + 0.12, u, u + 0.19)
  if (h) {
    let r = reduced ? 12 : 34,
      l = Math.max(i, Math.min(u, s - (reduced ? 0.15 : 0.39))),
      f = t.v(),
      g = t.v(),
      m = t.v(),
      v = t.v(),
      y = t.v(),
      V = t.v()
    for (let index = 0; index < (reduced ? 1 : 2); index++) {
      let M = index ? Mt : Z
      for (let index2 = 0; index2 <= r; index2++) {
        let fraction = index2 / r,
          I = lerp(l, Math.min(s, u), fraction)
        ;(t.point(I, 'tip', f), t.point(I, 'base', g), g.subVectors(f, g).normalize())
        let sine = Math.sin(Math.PI * fraction),
          k = (index ? 0.13 : 0.38) * Math.sqrt(sine) * h
        ;(f.addScaledVector(g, index ? -1.11 : 0.04),
          y.copy(f).addScaledVector(g, -k),
          V.copy(f).addScaledVector(g, k),
          index2 &&
            (t.layer.quad(m, y, V, v, M, h * (index ? 0.7 : 1.28), x, (index2 - 1) / r, fraction, index + 0.7),
            t.line(v, V, 0.012 * sine, H, h * sine)),
          m.copy(y),
          v.copy(V))
      }
    }
    ;(t.illuminate(current.tip, Z, 1.82 * h), t.glint(current.tip, 0.24, H, h * 0.93))
  }
  let n = s - u
  if (n >= 0 && n < 0.26) {
    let r = t.point(u, 'base'),
      l = P(n, 0.26, 0.015),
      f = 0.29 + easeOutCubic(n / 0.26)
    ;(t.layer.flare(r, f, f * 0.72, Mt, l * 0.78, rt, n / 0.26),
      t.glint(r, 0.38, H, l),
      reduced || xt(t, r, current.forward, f, l, H))
  }
  let c = j(s, u, u + 0.17, o - 0.14, o)
  if (!c || (t.light.flare(current.tip, 0.48, 0.48, Mt, 0.4 * c), reduced)) return
  let position = t.v(),
    p = t.v()
  for (let index3 = 0; index3 < 22; index3++) {
    let l = (s * 2.8 + q(17 * index3)) % 1,
      f = l * (0.18 + 0.36 * q(index3 + 5))
    ;(t.point(s - 0.25 * l, 'tip', position),
      (position.x += Math.sin(index3 * 2.4) * f),
      (position.y += Math.cos(index3 * 2.4) * f),
      p.copy(position),
      (p.z -= (0.1 + 0.5 * q(index3 + 1)) * l),
      t.line(position, p, 0.012, index3 % 3 ? Mt : H, c * Math.sin(l * Math.PI)))
  }
}
function Yo(/** @type {Fx.HammerBrush} */ t, /** @type {number} */ o, /** @type {number} */ s) {
  let { t: e, reduced } = t,
    i = e < o + 0.27,
    u = i ? o : s,
    h = j(e, i ? 0 : s - 0.17, i ? 0.15 : s - 0.011, u + 0.04, u + 0.22)
  if (!h) return
  let n = reduced ? 8 : 17,
    position = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = t.v(),
    f = i ? 0.35 : 0.16
  for (let m = -1; m <= 1; m += 2)
    for (let index = 0; index <= n; index++) {
      let y = index / n,
        V = 1 - y,
        sine = Math.sin(Math.PI * y)
      t.point(Math.max(0, e - V * f), 'chest', position)
      let M = 0.23 * sine * h
      ;((position.x += m * (0.28 + 0.79 * V * V + 0.28 * sine)),
        (position.y += 0.08 + 0.47 * V * V - 0.32 * sine),
        (position.z += 0.36 * y * y),
        r.set(position.x - m * M, position.y - M, position.z + M),
        l.set(position.x + m * M, position.y + M, position.z - M),
        index &&
          (t.layer.quad(d, r, l, p, Io, 0.94 * h, it, (index - 1) / n, y, m * 2.1),
          t.line(p, l, 0.012 * sine, E, h * sine * 0.91)),
        d.copy(r),
        p.copy(l))
    }
  if (reduced) return
  for (let index2 = 0; index2 < 30; index2++) {
    let v = u - (i ? 0.52 : 0.085) * q(index2 + 17),
      y = e - v
    if (y <= 0 || y > 0.32) continue
    t.point(v, 'root', position)
    let V = index2 % 2 ? 1 : -1,
      b = V * (0.64 + q(33 * index2) * 2.5),
      M = 1 + q(index2 + 13) * 3
    ;((position.x += V * 0.13 + y * b),
      (position.z -= y * M),
      (position.y = t.floorY + 0.031 + y * (0.7 + q(index2) * 2 - y * 7)),
      !(position.y < t.floorY) &&
        (l.set(position.x + 0.036 * b, position.y + 0.016, position.z - 0.036 * M),
        t.line(position, l, 0.013, G, h * Math.sin((Math.PI * y) / 0.32) * 1.72)))
  }
  let g = i ? 0.14 : u - 0.079
  t.mist(t.point(g, 'root'), (e - g) * 3, 1.19, Po, 7)
}
function To(/** @type {Fx.HammerBrush} */ t, /** @type {number} */ o, /** @type {Fx.HammerCue} */ s, /** @type {Fx.HammerCue} */ e) {
  let { t: a, reduced } = t,
    u = j(a, s.time - 0.025, s.time + 0.15, e.time, e.time + 0.22)
  if (!u) return
  let h = t.floor(s.p),
    n = t.floor(e.p),
    c = o - s.time,
    d = e.time - o,
    p = t.point(o, 'chest').y - t.floorY,
    position = t.v(),
    l = t.v(),
    f = t.v(),
    g = reduced ? 4 : 11
  for (let index = 0; index < g; index++) {
    let k = q(37 * index + 7),
      fraction = easeOutCubic((a - s.time - 0.14 * k) / (c - 0.14 * k)),
      fraction2 = clamp((a - o) / (d - 0.12 * k)),
      B = fraction2 * fraction2 * fraction2,
      L = fraction * (1 - B),
      angle = index * 2.4 + L * 2.71,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      C = 0.43 + 0.82 * k + L * 0.27
    ;(position.lerpVectors(h, n, 0.32 * fraction + 0.68 * B),
      (position.x += C * sine),
      (position.z += C * cosine),
      (position.y += L * p * (0.39 + 0.54 * q(index + 15))))
    let A = u * (0.054 + 0.055 * k) * P(L, 0, 0.13)
    if (
      (l.set(cosine * 0.64, 1, -sine * 0.64).normalize(),
      tt(t, position, l, A, A * (1.32 + k), angle + L * 3, Z, 0.49 + L * 0.31),
      reduced)
    )
      continue
    let W = fraction * (1 - fraction) * 4 - B
    ;(f.copy(position).addScaledVector(l, -A * (1 + W * 7)), t.line(position, f, A * 0.21, H, u * Math.abs(W) * 1.24))
  }
  let m = P(a, o, e.time),
    v = p * P(a, s.time - 0.08, o - 0.14) * (1 - m)
  if (v < 0.01) return
  let y = t.v(),
    V = t.v(),
    b = t.v(),
    M = t.v(),
    S = reduced ? 10 : 20,
    w = a >= o,
    I = u * P(Math.abs(a - o), 0, 0.15) * P(v, 0, 1.1)
  for (let z = -1; z <= 1; z += 2)
    for (let index2 = 0; index2 <= S; index2++) {
      let _ = index2 / S,
        sine2 = Math.sin(_ * Math.PI),
        angle2 = 2.14 * _ + 2.79 * m - 0.83,
        L = z * Math.cos(angle2),
        U = z * Math.sin(angle2),
        F = (0.56 + 0.76 * sine2) * u
      ;(position.lerpVectors(h, n, 0.42 * _ + 0.58 * m), (position.y += _ * v), (position.x += F * L), (position.z += F * U))
      let T = sine2 * 0.21 * u
      if ((b.set(position.x - T * U, position.y - T, position.z + T * L), M.set(position.x + T * U, position.y + T, position.z - T * L), index2)) {
        let C = (index2 - 1) / S
        ;(t.layer.quad(y, b, M, V, Z, I * 0.83, x, w ? 1 - C : C, w ? 1 - _ : _, z),
          t.line(V, M, 0.009 * sine2, H, u * sine2 * 0.72 * P(v, 0, 0.81)))
      }
      ;(y.copy(b), V.copy(M))
    }
}
function co(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.Hammer} */ o, /** @type {Fx.HammerCue[]} */ s) {
  let e = s[0],
    a = /** @type {Fx.HammerCue} */ (s.at(-1))
  o.key === 'throw'
    ? Lo(t, a.time)
    : o.key === 'pursuit'
      ? Yo(t, e.time, a.time)
      : o.key === 'launch' && To(t, /** @type {number[]} */ (o.pauses)[0], e, a)
}
var /** @type {Wm.RGB} */ ao = [1.17, 0.052, 0.011],
  /** @type {Wm.RGB} */ Uo = [0.28, 0.105, 0.041]
function _o(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ position, /** @type {number} */ s, /** @type {number} */ e, /** @type {number} */ a) {
  let i = P(s, 0, 0.26) * P(e, 0.42, 0.13)
  if (!i) return
  let u = t.v(),
    h = t.v(),
    n = t.reduced ? 6 : 9,
    c = (3.42 + 0.57 * P(e, -0.41, 0)) * a,
    d = t.reduced ? 0 : s * 1.74
  for (let index = 0; index < n; index++) {
    let r = ((index + 0.36 * q(index)) * TAU) / n
    u.copy(position)
    for (let index2 = 1; index2 <= 5; index2++) {
      let f = index2 / 5,
        angle = r + (0.31 * q(index * 31 + index2) - 0.155),
        m = c * f * (0.92 + 0.16 * q(4 + index)),
        v = 0.5 + 0.5 * Math.sin(TAU * (d + f * 0.94 + index * 0.27)),
        y = lerp(v ** 4, P(e, 0.34, 0.12), P(e, 0.09 * f - 0.03, 0.09 * f + 0.036)),
        V = (0.19 + 0.86 * y) * i * P(s, 0.19 * f, 0.19 * f + 0.13)
      ;(h.set(position.x + Math.cos(angle) * m, position.y, position.z + Math.sin(angle) * m),
        t.line(u, h, 0.037 - 0.019 * f, G, V * 1.52),
        t.line(u, h, 0.157 - 0.08 * f, ao, V * 0.55 * P(y, 0.045, 0.63)),
        index2 === 4 && !t.reduced && t.light.flare(h, 0.084, 0.084, E, V),
        u.copy(h))
    }
  }
  t.illuminate(t.offset(position, vector3, 0.44), N, i * (1.93 + 0.46 * Math.cos(d * TAU)))
}
function Bo(/** @type {Fx.HammerBrush} */ t, /** @type {THREE.Vector3} */ o, /** @type {number} */ s, /** @type {number} */ e) {
  if (s <= 0 || s >= 1.09) return
  let a = t.v().subVectors(t.layer.eye, o).setY(0).normalize(),
    position = t.v(),
    u = t.v(),
    h = t.v(),
    n = t.v(),
    c = t.v(),
    d = t.v(),
    from = t.v(),
    r = t.v(),
    l = t.v()
  for (let index = 0; index < (t.reduced ? 1 : 3); index++) {
    let g = 0.061 + index * 0.146,
      m = s - g
    if (m <= 0 || m > 0.71) continue
    let v = t.reduced ? 12 : 16 + index * 4,
      y = e * (2.06 + 0.88 * index)
    for (let index2 = 0; index2 < v; index2++) {
      let b = index2 * 19 + index * 51,
        M = m - 0.086 * q(b),
        S = j(M, 0, 0.116, 0.145, 0.52 + 0.098 * q(b + 1))
      if (!S) continue
      let angle = (TAU * (index2 + index * 0.52)) / v
      ;(position.set(Math.cos(angle), 0, Math.sin(angle)), u.set(-position.z, 0, position.x))
      let I = position.dot(a),
        k = (0.61 + 0.69 * q(b + 3)) * (1 - 0.83 * P(I, -0.34, 0.7)) * S * e * (t.reduced ? 0.28 : 1),
        _ = y * (Math.PI / v) * (0.78 + 0.18 * q(b + 2)),
        Y = e * (0.67 + 0.2 * q(b + 4)) * P(S, 0, 0.4)
      ;(h.copy(o).addScaledVector(position, y + 0.13 * q(b + 5)),
        n.copy(h).addScaledVector(u, -_),
        c.copy(h).addScaledVector(u, _ * 0.95),
        d.copy(c).addScaledVector(position, Y).addScaledVector(u, 0.085),
        from
          .copy(n)
          .addScaledVector(position, Y * 0.86)
          .addScaledVector(u, -0.094))
      let B = 0.24 * k
      ;(r.copy(n).addScaledVector(vector3, k).addScaledVector(position, B),
        l
          .copy(c)
          .addScaledVector(vector3, k * (0.63 + 0.38 * q(b + 6)))
          .addScaledVector(position, B * 0.46))
      let L = P(M, 0.51, 0.11) * S,
        U = (0.025 + 0.15 * L) * S
      ;(I < 0.18 && t.layer.quad(n, c, l, r, N, U + 0.35 * L, ot, -1, 1, 1.14),
        u.dot(a) > 0 ? t.layer.quad(c, d, l, l, N, U, ot) : t.layer.quad(n, from, r, r, N, U, ot),
        t.layer.quad(r, l, d, from, G, U * 0.49, ot, -1, 1, 0.44),
        t.line(r, l, 0.022 * S, G, 1.71 * L),
        t.line(n, c, 0.116 * S, N, 1.64 * L),
        !t.reduced &&
          index2 % 2 === 0 &&
          (h
            .copy(d)
            .lerp(from, 0.5)
            .addScaledVector(vector3, 0.13 + 0.45 * M),
          t.veil.flare(h, 0.85, 0.36 + 0.6 * M, Uo, 0.66 * S, ft.mist, b)))
    }
  }
}
function so(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.HammerCue} */ o, /** @type {number} */ s) {
  let e = t.t - o.time,
    a = j(t.t, s, s + 0.21, o.time - 0.32, o.time + 0.025)
  if (a) {
    let n = t.reduced ? 12 : 23,
      c = Math.min(t.t, o.time - 0.305),
      d = Math.max(s, t.t - 0.61),
      position = t.v(),
      r = t.v(),
      l = t.v(),
      f = t.v(),
      g = t.v(),
      m = t.v(),
      v = o.last ? 0.42 : 0.31
    for (let y = -1; y <= 1; y += 2)
      for (let index = 0; index <= n; index++) {
        let fraction = index / n,
          M = lerp(d, c, fraction),
          S = P(M, s, o.time - 0.32)
        t.point(M, 'tip', position)
        let w = Math.sin(S * Math.PI) * P(fraction, 1, 0.61),
          I = y * w
        ;((position.x += I * (0.32 + 0.64 * S)), (position.y += w * (0.28 + y * 0.37)), (position.z -= w * (0.48 + y * 0.32)))
        let z = v * Math.sin(fraction * Math.PI) ** 0.65 * a
        ;(r.set(y * 0.44, 0.17 + S, -0.91 + S * 0.86).setLength(z),
          l.copy(position).sub(r),
          f.copy(position).add(r),
          index &&
            (t.layer.quad(g, l, f, m, y > 0 ? N : ao, a * 1.27, it, (index - 1) / n, fraction, y * 2.72),
            y > 0 && t.line(m, f, z * 0.042, G, a * 1.52)),
          g.copy(l),
          m.copy(f))
      }
    ;(t.illuminate(t.current.tip, N, a * 1.7), t.glint(t.current.tip, v * 0.74, G, a))
  }
  if (e <= 0 || e > 0.78 || t.reduced) return
  let i = t.v(),
    position2 = t.v(),
    h = t.floor(o.p)
  for (let index2 = 0; index2 < 16; index2++) {
    let progress = (e - 0.015 * index2) / 0.53
    if (progress <= 0 || progress >= 1) continue
    let d = j(progress, 0, 0.21, 0.38, 1),
      p = index2 % 2 ? 1 : -1,
      fraction2 = easeOutCubic(progress)
    ;(i.set(p * (o.last ? 1 : 0.37), 0.18 + q(index2 + 5) * 0.55, o.last ? 0.46 : 1).normalize(),
      position2.copy(h),
      (position2.x += p * (0.27 + 0.125 * index2)),
      (position2.z += 0.52 + fraction2 * (o.last ? 0.42 : 1.6) - 0.066 * index2),
      ut(t, position2, i, d * (0.97 + 0.9 * q(index2 * 41)), 0.26 * d, N, 0.96 * d))
  }
}
function no(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.Hammer} */ o, /** @type {Fx.HammerCue[]} */ s) {
  let e = s[0],
    a = s[1]
  if (o.key === 'break') (so(t, e, 0.135), so(t, a, /** @type {number[]} */ (o.pauses)[0]))
  else if (t.t > e.time) {
    let i = 0.64 + 0.36 * t.strength,
      u = t.t - a.time,
      h = t.floor(e.p, 0.028)
    ;(_o(t, h, t.t - e.time + t.held, u, i), Bo(t, h, u, i))
  }
}
function ro(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.Hammer & {charge:number}} */ o, /** @type {number} */ s, /** @type {Wm.RGB} */ e) {
  let { t: a, reduced, held, strength } = t,
    n = o.key === 'surge',
    c = j(a, o.charge - 0.13, o.charge + 0.24, s - 0.05, s + 0.33)
  if (!c) return
  let root = t.current.root,
    p = t.v().subVectors(t.at(Math.max(0, a - 0.18)).root, root),
    position = t.v().subVectors(t.layer.eye, root).setY(0).normalize(),
    position2 = t.v(),
    f = t.v(),
    g = reduced ? 19 : 40,
    m = reduced ? 0 : (a + held) * (n ? 7.6 : -8.65),
    v = (0.72 + 0.28 * strength) * (0.56 + 0.44 * c),
    y = n ? H : G,
    V = P(a, o.charge + 0.14, s),
    b = t.v(),
    M = t.v(),
    S = t.v(),
    w = t.v()
  for (let index = 0; index < (reduced ? 1 : 3); index++) {
    let z = index === 2,
      k = z ? (n ? Z : G) : e,
      _ = z ? 4.09 : 5.33
    for (let index2 = 0; index2 <= g; index2++) {
      let B = index2 / g,
        L = 1 - B,
        angle = m + (index * TAU) / 3 + (n ? -L : L) * _,
        sine = Math.sin(angle),
        cosine = Math.cos(angle),
        C = P(sine * position.x + cosine * position.z, -0.39, 0.81),
        A = (z ? 1.26 + 0.43 * B : 2.32 - 0.87 * B + 0.14 * index) * v,
        W = Math.sin(Math.PI * B) ** 0.54,
        D = (z ? 0.24 : 0.52) * W * v * (1 - 0.38 * C)
      ;(position2.copy(root).addScaledVector(p, L * L * 0.93), (position2.x += A * sine), (position2.z += A * cosine))
      let J = 0.12 * Math.sin(angle * 2 + m * 0.2)
      position2.y += n ? 0.18 + (1.15 + V) * L + index * 0.23 + J : 0.18 + L * (1 - C * 0.66) * 1.12 + index * 0.082 + J
      let X = n ? 0.28 : 0.72
      if (
        (S.set(position2.x - D * sine * X, position2.y - D * 0.68, position2.z - D * cosine * X),
        w.set(position2.x + D * sine * X, position2.y + D, position2.z + D * cosine * X),
        index2)
      ) {
        let nt = (1 - 0.57 * C) * c
        ;(t.layer.quad(b, S, w, M, k, nt * (z ? 0.8 : 1.21), it, (index2 - 1) / g, B, index * 3.59),
          z || t.line(M, w, 0.009 * W, y, nt * W * 1.39))
      }
      let st = b,
        pt = M
      ;((b = S), (M = w), (S = st), (w = pt))
    }
  }
  if ((n && dt(t, t.floor(root), t.current.tip, e, 0.022, c, 84, 0.51), !reduced))
    for (let index3 = 0; index3 < 62; index3++) {
      let z = ((a + held) * (1.42 + q(index3) * 0.7) + q(index3 * 13)) % 1,
        angle2 = m * 0.74 + index3 * 2.4,
        sine2 = Math.sin(angle2),
        cosine2 = Math.cos(angle2),
        B = v * (1.17 + 0.86 * q(index3 + 1) + z * 0.73)
      ;(position2.copy(root).addScaledVector(p, 0.89 * z),
        (position2.x += B * sine2),
        (position2.z += B * cosine2),
        (position2.y += 0.07 + (0.28 + q(index3 * 18 + 3) * 1.93) * z * (n ? 1.48 : 1)))
      let L = Math.sin(z * Math.PI) * c,
        U = (n ? -1 : 1) * (0.027 + 0.16 * q(index3 + 7))
      ;(f.set(position2.x + cosine2 * U, position2.y - 0.055 * L, position2.z - sine2 * U),
        t.line(position2, f, 0.011, y, L * 1.4),
        index3 % 7 === 0 && t.light.flare(position2, 0.044, 0.044, n ? H : E, L))
    }
}
function Lt(/** @type {Fx.Hammer} */ t, /** @type {Wm.Track} */ o, /** @type {number} */ s, e = o.sample(t.beats[s])) {
  let tip = e.tip
  return t.key === 'execute' && !s
    ? tip.set(0.1, 1.05, e.root.z + 1.04)
    : t.key === 'wave'
      ? tip
          .copy(e.root)
          .addScaledVector(e.forward, 4.8 + s * 0.62)
          .setY(1.02)
      : t.blockTimes?.includes(t.beats[s])
        ? tip.copy(e.root).addScaledVector(e.forward, 1.05).setY(1.07)
        : tip
}
function jo() {
  let actor = createActor(112, 'hero', 0, 0, 0)
  return (/** @type {Fx.HammerPreview} */ o) => {
    let { clock, clip } = o
    ;(Ft(clip.victim.travel, clock, actor),
      (actor.z += 1 - o.centerZ),
      (actor.yaw = 0),
      (actor.opacity = 0.225 * P(clock, clip.seconds, clip.seconds - 0.45)),
      (actor.flash = 0.23 * j(clock, 0.31, 0.347, 0.37, 0.48) + 0.32 * j(clock, 1.08, 1.1, 1.14, 1.31)),
      setClip(actor, Ct(clip.victim.id), clock),
      (o.actors[1] = actor),
      (o.actors.length = 2))
  }
}
function io(/** @type {Fx.Beat[]} */ t, /** @type {number} */ o, /** @type {Fx.Hammer} */ s, /** @type {number} */ e) {
  let /** @type {Fx.Victim} */ actor = createActor(112 + o, 'hero', 0, 0, Math.PI),
    i = t[0],
    position = /** @type {Fx.Beat} */ (t.at(-1)),
    { key, seconds } = s,
    c = e ? (e < 0 ? 0.97 : 1.41) : s.lift,
    d = e ? 1.54 : s.push,
    p = Math.min(0.29 + Math.sqrt(c * 0.16 + position.y * 0.12), seconds - position.time - 0.045),
    r = position.time + p,
    l = Math.min(seconds, r + (position.time === s.beats.at(-1) ? 0.53 : 0.03)),
    f = i.time - (e ? 0.68 : o ? 0.78 : 1.13),
    g = e ? Math.sign(e) * 0.73 : position.x * 0.26,
    m = e ? 0.63 : 1,
    v = key === 'launch' || key === 'surge' || key === 'comet' || key === 'air' || key === 'skybreak',
    y = s.stylized && key === 'world' && !e,
    hitYaw = Math.PI + e * 0.28,
    b = i.time - 0.47
  return (/** @type {Fx.HammerPreview} */ M, /** @type {boolean} */ S) => {
    let clock = M.clock
    if (clock < f || clock >= l) return
    let I = t.findLastIndex((St) => St.time <= clock),
      position2 = t[Math.max(0, I)],
      position3 = t[I + 1] ?? position2,
      _ = clock - position2.time,
      Y = (S ? 0.45 : 1) * (0.58 + 0.42 * (M.charge ?? 1)),
      B = position3.time - position2.time,
      fraction = B ? clamp(_ / B) : 0,
      fraction2 = clamp((clock - position.time) / p),
      F = 4 * fraction2 * (1 - fraction2),
      T = 4 * fraction * (1 - fraction),
      C = Math.min(0.34, B || p),
      A = j(_, 0, 0.045, 0.088, C) * Y,
      fraction3 = fraction * (1.55 - 0.55 * fraction),
      D = d * Y * fraction2 * (1.49 - 0.49 * fraction2),
      J = e ? Math.sign(e) : position2.side,
      st = (v ? (key === 'launch' ? 2.25 : 0.57) : position2.loft) * T * Y,
      pt = B ? 0.16 * T : 0.25 * F
    actor.x = lerp(position2.x, position3.x, fraction3) + g * D + e + J * pt * Y
    let nt = v && position3.z < position2.z ? 0.32 * j(_, 0, 0.065, 0.1, C) * Y : 0
    ;((actor.z = lerp(position2.z, position3.z, fraction3) + e * 0.35 + m * D + nt),
      (actor.y = lerp(position2.y, position3.y, fraction) * (1 - fraction2 * fraction2) + st + F * c * Y),
      I < 0 && (actor.y = i.y * P(clock, b, i.time)),
      (actor.opacity = (e ? 0.14 : 0.23) * j(clock, f, f + 0.41, l - 0.29, l)),
      y && t.length === 6 && (actor.opacity *= 1 + j(clock, t[2].time, t[2].time + 0.14, t[4].time, position.time)))
    let ht = 0.35 * A + (B ? 0.19 * T : 0.61 * F) * Y
    if (
      ((actor.hitYaw = hitYaw),
      (actor.yaw = hitYaw - J * ht),
      (actor.tumbling = Y * c > 0.99),
      (actor.flash = A * 0.2),
      (actor.impactTime = position2.time),
      (actor.landing = r),
      position3.block && position3.time >= clock && position3.time - clock < 0.394)
    )
      setClip(actor, 'combo_attack_01_01', 0.394 + clock - position3.time)
    else if (clock >= r) (setClip(actor, 'gun_hit', clock - r), (actor.impactTime = r))
    else if (I < 0)
      i.y > 0.25 && clock > b ? setClip(actor, 'combo_attack_01_01', clock - b) : setClip(actor, 'idle_combat', clock, !0)
    else if (position2.block) setClip(actor, 'combo_attack_01_01', 0.394 + _)
    else if (_ < 0.81 || actor.y > 0 || position2 === position) {
      let pitch = -(0.17 * A + 0.39 * F * Y + 0.23 * T * Y) * P(actor.y, 0, 0.49),
        time =
          ((s.stylized && key === 'chain' && I === 1) || (y && I >= 2 && I <= 4)) && _ > 0.23
            ? 0.23 + 0.13 * (1 - Math.exp((0.23 - _) / 0.13))
            : _
      setClip(actor, position2.low ? 'gun_hit' : 'hit_combat_f', time, !1, pitch)
    } else setClip(actor, 'idle_combat', clock, !0)
    ;(position2.block && _ >= 0 && (M.hero.flash = 0.29 * A), M.actors.push(actor))
  }
}
function Ge(/** @type {Wm.Track} */ t, /** @type {Fx.Hammer} */ o) {
  if (o.key === 'execute') return jo()
  let /** @type {Fx.Beat[][]} */ s = []
  for (let [a, time] of o.beats.entries()) {
    let u = t.sample(time),
      position = Lt(o, t, a, u),
      block = o.blockTimes?.includes(time),
      c = t
        .sample(time + 0.037)
        .tip.sub(t.sample(time - 0.037).tip)
        .normalize(),
      position2 = {
        side: block || o.key === 'wave' ? 0 : c.x,
        loft: 0,
        time,
        block,
        x: position.x * 0.85,
        z: Math.max(u.root.z + 0.96, position.z + (block ? 0.79 : 0.12)),
        y: Math.max(0, position.y - 1.26),
        low: position.y < 0.91,
      },
      /** @type {Fx.Beat[]|undefined} */ p = s.at(-1)
    if (p && Math.abs(/** @type {Fx.Beat} */ (p.at(-1)).z - position2.z) < 4.25) {
      let position3 = /** @type {Fx.Beat} */ (p.at(-1)),
        magnitude = Math.hypot(position2.x - position3.x, position2.z - position3.z)
      ;((position3.loft = position3.block || magnitude < 0.74 ? 0 : Math.min(0.62, magnitude * 0.17)),
        o.stylized && o.key === 'chain' && a === 2 && (position3.loft = 1.48),
        o.stylized &&
          o.key === 'world' &&
          (a === 3 && (position3.loft = 0.88), a === 4 && (position3.loft = 1.08), a === 5 && (position3.loft = 0.41)),
        p.push(position2))
    } else s.push([position2])
  }
  let e = s.map((a, index) => io(a, index, o, 0))
  if (['comet', 'world', 'quake', 'break', 'plunge'].includes(o.key)) {
    let a = /** @type {Fx.Beat[]} */ (s.at(-1)).slice(-1)
    for (let i of [-1.38, 1.38]) e.push(io(a, e.length, o, i))
  }
  return (/** @type {Fx.HammerPreview} */ a, /** @type {boolean} */ i) => {
    ;((a.actors.length = 1), (a.hero.flash = 0))
    for (let u of e) u(a, i)
  }
}
var /** @type {Wm.RGB} */ Ao = [0.16, 0.095, 0.95],
  /** @type {Wm.RGB} */ Co = [0.022, 0.85, 0.86],
  lo = [Z, Co, Ao]
function po(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.HammerCue} */ o, /** @type {number} */ s, /** @type {Wm.RGB} */ e) {
  let { time, start, p: u } = o,
    h = t.t - start,
    n = time - start
  if (h < 0 || h > n + 0.46) return
  let c = t.at(start),
    d = Math.min(1, h / n),
    p = P(t.t, time + 0.21, time),
    r = P(d, 0, 0.27),
    tip = c.tip,
    forward = c.forward,
    g = t.v().crossVectors(vector3, forward),
    m = s === 1 ? -1 : 1,
    v = t
      .v()
      .lerpVectors(tip, u, d)
      .addScaledVector(g, m * Math.sin(d * Math.PI) * 0.43)
  v.y += Math.sin(d * Math.PI) * (s === 2 ? 0.71 : -0.21)
  let y = m * (1.12 - 0.73 * r + 0.39 * d),
    V = t.v(),
    b = t.v(),
    M = t.v(),
    S = t.v(),
    w = t.v(),
    I = t.v(),
    z = t.v(),
    k = s === 2 ? 2 : 1,
    _ = P(t.t, time, time + 0.23)
  if (p > 0 && r > 0) {
    for (let index = 0; index < k; index++) {
      let angle = index ? -y : y
      V.copy(g).multiplyScalar(Math.sin(angle)).addScaledVector(vector3, Math.cos(angle))
      let C = (1.42 + s * 0.16) * r * (1 + 0.18 * _),
        A = t.reduced ? 10 : 23
      for (let index2 = 0; index2 <= A; index2++) {
        let D = index2 / A,
          J = (D - 0.5) * 2,
          X = 1 - J * J
        ;(S.copy(v)
          .addScaledVector(V, J * C)
          .addScaledVector(forward, -J * J * C * 0.94),
          S.addScaledVector(g, J * J * J * m * 0.35),
          w
            .copy(S)
            .addScaledVector(forward, -X * C * (0.59 + 0.18 * d))
            .addScaledVector(g, -J * X * 0.41),
          z
            .copy(S)
            .addScaledVector(forward, 0.11 * X)
            .addScaledVector(g, 0.15 * Math.sin(D * 6.28) * X),
          index2 &&
            (t.layer.quad(b, S, w, M, e, 1.69 * p, x, (index2 - 1) / A, D, s),
            t.line(b, S, 0.026 * X, H, 1.47 * X * p),
            t.line(I, z, 0.008 * X, index ? H : E, p * X)),
          b.copy(S),
          M.copy(w),
          I.copy(z))
      }
    }
    ;(t.glint(v, 0.25 * r, H, p), t.illuminate(v, e, p * 1.6))
  }
  if (t.reduced) return
  let Y = t.v(),
    B = t.v(),
    L = t.v(),
    U = t.v()
  for (let index3 = 0; index3 < 27; index3++) {
    let T = index3 / 27,
      C = h - n * T,
      A = j(C, 0, 0.028, 0.058, 0.29 + 0.16 * q(index3))
    if (!A) continue
    let W = index3 % 2 ? 1 : -1,
      sine = Math.sin(T * Math.PI)
    ;(Y.lerpVectors(tip, u, T).addScaledVector(g, m * sine * 0.43),
      (Y.y += sine * (s === 2 ? 0.71 : -0.21)),
      L.copy(g)
        .multiplyScalar(0.27 * W)
        .addScaledVector(vector3, q(29 + index3) - 0.25),
      U.copy(Y)
        .setY(0.038)
        .addScaledVector(g, 0.14 * W),
      index3 % 3 === 0 &&
        (B.copy(U).addScaledVector(forward, 0.49),
        t.line(U, B, 0.019, e, A * 1.52),
        L.addScaledVector(forward, 0.52).normalize(),
        tt(t, U, L, 0.062 * A, 0.49 * A, index3 + C, e, 1.64, !0)),
      Y.addScaledVector(L, W * C * 3.82),
      B.copy(Y).addScaledVector(forward, lerp(0.41, 0.12, C / 0.45)),
      t.line(Y, B, 0.011, H, A * 0.94),
      index3 % 5 === 0 && t.glint(B, 0.08, e, 0.92 * A))
  }
}
var /** @type {WeakMap<Wm.Track,Fx.HammerCue[]>} */ weakMap2 = new WeakMap(),
  /** @type {WeakMap<Wm.Track,Fx.HammerCue[]>} */ weakMap3 = new WeakMap(),
  /** @type {Record<string,Wm.RGB>} */ Ho = {
    chain: G,
    crush: N,
    launch: Z,
    pursuit: G,
    guard: Z,
    parry: H,
    spin: N,
    quake: G,
    break: N,
    skybreak: ct,
    throw: Z,
    surge: ct,
    wave: H,
    air: Z,
    plunge: H,
    execute: N,
    world: G,
    comet: Z,
  }
/** @returns {Fx.HammerCue[]} */
function Wo(/** @type {Fx.Hammer} */ t, /** @type {Wm.Track} */ o) {
  let { beats, blockTimes, key } = t
  return beats.map((/** @type {number} */ beat, /** @type {number} */ index) => {
    let n = Lt(t, o, index),
      c = o.sample(beat - 0.023),
      axis = o
        .sample(beat + 0.023)
        .tip.sub(c.tip)
        .normalize()
    ;(key === 'wave' || (key === 'execute' && !index)) && axis.copy(c.forward)
    let p = index === beats.length - 1,
      block = blockTimes?.includes(beat),
      major = p && !t.details.cooldown,
      f = t.hitStops[index] / 0.052,
      g = block ? 0.64 : major ? 2.24 : (p ? 1.23 : 0.94) * Math.sqrt(f),
      seed = t.order * 171 + index * 53,
      floorPoint = p && t.floorHit ? o.sample(t.floorHit).tip : null
    return {
      p: n,
      floorPoint,
      axis,
      time: beat,
      last: p,
      block,
      major,
      size: g,
      seed,
      start: t.hits[index] ?? beat,
    }
  })
}
function Eo(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.HammerCue} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a) {
  if (t.reduced || s >= 0.235) return
  let { axis, seed } = o,
    h = o.contact ?? o.p,
    n = t.v().crossVectors(axis, t.v().subVectors(t.layer.eye, h)).normalize(),
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v()
  for (let index = 0; index < 11; index++) {
    let f = seed + 29 * index,
      progress = s / (0.129 + 0.106 * q(f))
    if (progress >= 1) continue
    let fraction = easeOutCubic(progress),
      v = P(progress, 1, 0.09),
      y = e * (0.37 + 1.07 * q(f + 4)),
      V = index % 2 ? 1 : -1
    ;(r
      .copy(axis)
      .multiplyScalar(index < 8 ? 1 : -0.39)
      .addScaledVector(n, V * (0.17 + q(f + 1) * 1.6))
      .normalize(),
      d.copy(h).addScaledVector(r, y * (0.1 + 0.9 * fraction)),
      c.copy(h).addScaledVector(r, y * fraction * fraction),
      p
        .copy(c)
        .addScaledVector(r, y * 0.19 * v)
        .addScaledVector(n, V * e * (0.016 + q(f + 6) * 0.048) * v),
      t.line(c, d, e * 0.014 * v, E, v * 1.65),
      t.line(p, d, e * 0.026 * v, a, v * 1.34),
      t.line(c, p, e * 0.013 * v, a, v))
  }
}
function Zo(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.HammerCue} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a) {
  let { axis } = o,
    u = o.contact ?? o.p,
    progress = s / 0.26
  if (progress >= 1) return
  let n = t.v().subVectors(t.layer.eye, u).normalize(),
    vector = t.v().crossVectors(axis, n)
  vector.lengthSq() < 0.001 ? vector.copy(t.layer.right) : vector.normalize()
  let d = t.v().crossVectors(n, vector),
    p = e * (0.46 + easeOutCubic(progress) * 1.14),
    r = t.offset(u, n, 0.18)
  ;(d.multiplyScalar(p), vector.multiplyScalar(p * 1.07))
  let l = t.v().copy(r).sub(d).sub(vector),
    f = t.v().copy(r).add(d).sub(vector),
    g = t.v().copy(r).add(d).add(vector),
    m = t.v().copy(r).sub(d).add(vector)
  t.layer.quad(l, f, g, m, a, 1.12, Dt, -1, 1, progress)
}
function Do(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.HammerCue} */ o, /** @type {number} */ s, /** @type {number} */ e, /** @type {Wm.RGB} */ a) {
  if (t.reduced || s >= 0.16) return
  let i = o.p,
    u = t.v().subVectors(t.layer.eye, i).normalize(),
    h = t.v().crossVectors(u, o.axis)
  ;(h.lengthSq() < 0.01 && h.copy(t.layer.right), h.normalize())
  let n = t.v().crossVectors(h, u),
    c = Math.min(1.64, e) * P(s, 0.16, 0.018),
    d = t.offset(i, u, 0.24),
    /** @type {Wm.RGB} */ p = [1, 0.78, 0.33]
  for (let r of [-1, 1]) {
    let l = t.offset(d, n, r * c * (r > 0 ? 1.7 : 0.77)),
      f = t.offset(d, h, r * c * 0.76).addScaledVector(n, r * 0.24 * c)
    ;(t.line(d, l, 0.049 * c, a, c * 2), t.line(d, l, 0.014 * c, p, c * 3), t.line(d, f, 0.016 * c, p, c * 2))
  }
}
function Ro(/** @type {Fx.HammerBrush} */ t, /** @type {Fx.HammerCue} */ o, /** @type {Wm.RGB} */ s, /** @type {number} */ e, /** @type {Fx.Hammer} */ { key, charge, floorHit, stylized }) {
  let { axis, time, last, major, block, seed, size } = o,
    position = o.contact ?? o.p,
    m = t.t - time + (time < /** @type {number} */ (charge) && t.t >= /** @type {number} */ (charge) ? t.held : 0)
  if (m < 0 || m > 1.35) return
  let v = s === Z || s === H,
    y = size * e,
    V = t.reduced ? 0.32 : 1,
    b = P(m, 0.115, 0.012) * V
  if (b) {
    let S = t.offset(position, t.v().subVectors(t.layer.eye, position).normalize(), 0.15)
    ;(t.illuminate(S, s, (1.2 + y) * b),
      t.glint(S, 0.31 * y, E, b * 1.15),
      t.light.flare(S, y * 0.77, y * 0.17, s, b * 0.52))
  }
  if ((stylized && Do(t, o, m, y, s), Eo(t, o, m, y, s), !t.reduced && !block && !major)) Zo(t, o, m, y, s)
  else if (m < 0.38) {
    let progress = m / 0.38,
      w = y * (0.31 + 1.17 * easeOutCubic(progress))
    t.layer.flare(position, w, w * 0.92, s, V * (1 - progress) ** 2 * 0.87, rt, progress)
  }
  if (
    (t.burst(position, m, s, major ? 64 : last ? 38 : 22, 6.4 * y, {
      axis,
      lift: 0.38,
      spread: 1.22,
      life: 0.58,
      seed,
      size: 0.9,
    }),
    t.burst(position, m, v ? H : E, major ? 26 : 14, 4.8 * y, {
      axis: vector3,
      lift: 0.18,
      spread: 1.5,
      gravity: 12,
      seed: seed + 94,
      life: 0.87,
      size: 0.85,
    }),
    block)
  )
    return
  if (o.floorPoint) {
    let S = t.t - /** @type {number} */ (floorHit)
    if (S < 0) return
    let w = t.floor(o.floorPoint)
    zt(t, w, S, 2.64, s, seed, !0, e)
    let I = P(S, 0.18, 0.018) * V
    ;(t.light.flare(w, 1.43, 0.19, s, I * 1.19),
      t.burst(w, S, E, 28, 6.1, {
        axis: vector3,
        spread: 1.42,
        gravity: 17,
        life: 0.52,
        size: 0.78,
        seed,
      }))
    return
  }
  if (o.p.y > 1.52 || key === 'skybreak' || key === 'air') return
  let M = major || key === 'quake' || key === 'break' || key === 'plunge' || (key === 'throw' && last)
  if (M || last || o.p.y < 0.96) {
    let S = major ? 4.43 : M ? 2.83 : last ? 2.12 : 1.38
    ;(zt(t, o.p, m, S * e, s, seed, M, e),
      !major && key !== 'break' && key !== 'quake' && (M || (last && key === 'surge')) && Gt(t, o.p, m, S * e, s, v))
  }
  if (major) {
    let S = j(m, 0, 0.05, 0.13, 0.63) * V * e
    if ((ut(t, t.floor(position), vector3, 5.7 * S, 0.63, s, 0.74 * S), key === 'world')) oo(t, position, m, e)
    else if (m < 0.24)
      for (let index = 0; index < 3; index++) {
        let I = t.v(position.x + Math.sin(index * 1.6) * 2.42, 5.36 + q(index), position.z + Math.cos(index * 1.6) * 2.42)
        dt(t, position, I, Z, 0.018, S * 0.54 * P(m, 0.24, 0.1), index * 17, 0.82)
      }
  }
}
var /** @type {Wm.RGB} */ ho = [0.0016, 0.001, 0.009]
function Xo(/** @type {Fx.HammerBrush} */ t, /** @type {string} */ o, /** @type {number} */ s) {
  let e = t.t,
    a
  ;(o === 'world'
    ? (a = j(e, 0.09, 0.66, s - 0.08, s + 1.03) * (0.59 + 0.32 * P(e, s - 1.86, s - 0.3)))
    : o === 'comet'
      ? (a = j(e, 0.31, 2.06, s, s + 0.85) * 0.73)
      : (o === 'spin' || o === 'surge') && (a = j(e, 0.24, 0.92, s, s + 0.49) * 0.49),
    a &&
      t.layer.quad(
        t.v(-1, -1),
        t.v(1, -1),
        t.v(1, 1),
        t.v(-1, 1),
        ho,
        1,
        Et,
        -1,
        1,
        a * (t.reduced ? 0.33 : 1),
      ))
}
function Go(/** @type {Fx.HammerBrush} */ t, /** @type {number} */ o, /** @type {THREE.Vector3} */ s, /** @type {Wm.RGB} */ e) {
  let a = t.t,
    i = j(a, o - 0.68, o - 0.31, o, o + 0.21)
  if (!i) return
  let tip = t.current.tip,
    h = t.offset(tip, vector3, 2.37 * i),
    n = t.v(),
    c = t.v()
  for (let index = 0; index < 21; index++) {
    let angle = (TAU * index) / 21,
      r = q(index + 27),
      l = (index * 0.33 + (t.reduced ? 0 : a * 2.7)) % 1
    ;(n
      .set(Math.sin(angle), 0.41 + l * 3, Math.cos(angle))
      .multiplyScalar(0.26 + 0.67 * r)
      .add(tip),
      c.copy(n).addScaledVector(vector3, -0.74 * r),
      t.line(n, c, 0.008 + 0.017 * r, e, 1.18 * i * Math.sin(l * Math.PI)))
  }
  ;(ut(t, tip, vector3, 2.6 * i, 0.37, e, i * 1.55),
    dt(t, s, h, e, 0.017, i, 89, 0.54),
    t.layer.disc(t.floor(s), 1.69 * i, e, i, rt, 0))
}
/** @param {Fx.HammerBrush} t @param {Fx.Hammer} o @param {Fx.Victim[]} [s] @param {Fx.StrikeTrack} [e] */
function h0(t, o, s, e) {
  let a = o.stylized ? weakMap3 : weakMap2,
    i = e?.cues ?? a.get(t.track)
  i || ((i = Wo(o, t.track)), a.set(t.track, i))
  let tail = e?.tail,
    { t: h, current } = t,
    { key, blockTimes } = o,
    p = Ho[key],
    { time, p: l } = /** @type {Fx.HammerCue} */ (i.at(-1)),
    f = o.charge ? 0.61 + 0.39 * t.strength : 1
  e || Xo(t, key, time)
  for (let index = 1; index < (s?.length ?? 0); index++) {
    let m = /** @type {Fx.Victim[]} */ (s)[index],
      v = Math.max(0, m.y - t.floorY)
    t.layer.disc(t.floor(m), 0.66 + 0.18 * v, ho, 1, lt, (m.opacity * 2.18) / (1 + v))
  }
  if ((!tail && o.charge && key !== 'guard' && $t(t, /** @type {Fx.Hammer & {charge:number}} */ (o), p), blockTimes)) {
    let g = j(h, 0, blockTimes[0] - 0.07, o.charge ?? /** @type {number} */ (blockTimes.at(-1)), (o.charge ?? /** @type {number} */ (blockTimes.at(-1))) + 0.27),
      m = blockTimes.findLast((v) => v <= h)
    g && qt(t, current, g, m == null ? 1 : h - m + t.held, p, /** @type {Fx.Guard} */ (o), m)
  }
  if (!tail || /** @type {Fx.HammerCue} */ (i.at(-1)).contact)
    switch (key) {
      case 'world':
        to(t, o, l, e ? 4.55 : void 0)
        break
      case 'comet':
        eo(t, o, l)
        break
      case 'plunge':
        Go(t, i[0].time, i[0].p, p)
        break
      case 'throw':
      case 'launch':
      case 'pursuit':
        co(t, o, i)
        break
      case 'break':
      case 'quake':
        no(t, o, i)
        break
      case 'spin':
      case 'surge':
        ro(t, /** @type {Fx.Hammer & {charge:number}} */ (o), time, p)
        break
    }
  if (h > time)
    for (let index2 = 1; index2 < (s?.length ?? 0); index2++) {
      let m = /** @type {Fx.Victim[]} */ (s)[index2],
        v = h - /** @type {number} */ (m.landing)
      if (!(v >= 0 && v < 0.51)) continue
      let y = t.floor(m)
      if (
        (t.mist(y, v * 2, 1.25, [0.12, 0.105, 0.094], 6),
        t.burst(y, v, p, 18, 3.5, {
          axis: vector3,
          life: 0.39,
          size: 0.64,
          seed: index2 * 76,
        }),
        index2 === 1 && (l.y > 1.52 || key === 'air' || key === 'skybreak'))
      ) {
        let V = P(v, 0.46, 0.04)
        t.layer.disc(y, 1.48 * easeOutCubic(v / 0.46), p, V, rt, 1 - V)
      }
    }
  for (let index3 = 0; index3 < i.length; index3++) {
    let m = i[index3],
      v = key === 'wave' ? m.start : m.time,
      y = key === 'wave' ? lo[index3] : key === 'world' && index3 % 2 === 0 ? ct : key === 'air' && index3 === 1 ? H : p
    if (
      (key === 'wave' && po(t, m, index3, y), !tail && (!e || v >= e.offset) && !m.block && !(key === 'execute' && !index3))
    ) {
      let V = key === 'skybreak' || key === 'air' ? 0.53 : m.last ? 0.43 : 0.32,
        b = Math.max(0, v - V, index3 ? i[index3 - 1].time + 0.061 : 0),
        M = j(h, b, v - 0.068, v, v + 0.16)
      ;(M &&
        (t.glint(current.tip, 0.21 * m.size, y, M * 0.91),
        t.illuminate(current.tip, y, M * 1.59),
        (key === 'parry' || key === 'skybreak') && dt(t, current.base, current.tip, y, 0.015, M, 51, 0.21)),
        Qt(t, b, v + 0.089, y, (m.last ? 0.41 : 0.29) * f, m.major ? 0.358 : 0.274, o.stylized))
    }
    ;(!e || m.contact) && Ro(t, m, y, f, o)
  }
}
export { Ot as a, Lt as b, Ge as c, Wo as d, h0 as e }
