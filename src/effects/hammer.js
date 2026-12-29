import {
  M as Ct,
  N as Ft,
  b as Bt,
  c as ft,
  d as P,
  e as j,
  f as O,
  g as At,
  h as q,
} from './brush-strokes.js'
import { B as Ut, Ic as _t, p as Yt, x as Tt } from '../vendor/three-webgl.js'
import {
  createActor,
  setClip,
  clamp,
  lerp,
  smoothStep,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.js'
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
  mo = `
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
    constructor(o) {
      super(o, 768)
      let { material: s } = this.mesh
      ;((this.mesh.name = 'Hammer fragments'),
        (this.mesh.renderOrder = 18),
        (s.uniforms.strength = {
          value: 1,
        }),
        Object.assign(s, {
          fragmentShader: mo,
          blending: Yt,
          blendSrc: Tt,
          blendDst: Ut,
        }))
    }
    end(o) {
      ;((this.mesh.material.uniforms.strength.value = o), super.end())
    }
    dispose() {
      ;(this.mesh.removeFromParent(), this.mesh.material.dispose(), this.mesh.geometry.dispose())
    }
  }
var G = [1, 0.36, 0.044],
  E = [1, 0.85, 0.52],
  Z = [0.045, 0.51, 1.28],
  H = [0.51, 1, 1.34],
  ct = [0.46, 0.081, 1.15],
  N = [1.23, 0.128, 0.021],
  Rt = [0.12, 0.089, 0.135]
function tt(t, o, s, e, a, i, u, h, n = !1) {
  if (a < 0.005 || e < 0.002 || h <= 0.005) return
  let c = t.layer,
    d = t
      .v()
      .crossVectors(Math.abs(s.y) > 0.91 ? At : O, s)
      .normalize(),
    p = t.v().crossVectors(s, d),
    r = Math.cos(i),
    l = Math.sin(i),
    f = t.v().copy(d).multiplyScalar(r).addScaledVector(p, l),
    g = t.v().copy(p).multiplyScalar(r).addScaledVector(d, -l),
    m = t.offset(o, s, a).addScaledVector(g, e * 0.22),
    v = t.offset(o, s, -a * 0.58),
    y = n ? et : ot,
    V = t.v().subVectors(c.eye, o),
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
  ;(c.quad(Y, B, m, m, u, h * (k ? 0.57 : 0.27), y, -1, 1, 1.1),
    c.quad(Y, B, v, v, u, h * 0.11, y, -1, 1, 0.3),
    b
      ? (c.quad(B, L, m, m, u, h * 0.13, y, -1, 1, 0.95), c.quad(Y, U, m, m, u, h * 0.36, y, -1, 1, 0.52))
      : (c.quad(B, L, v, v, u, h * 0.21, y), c.quad(Y, U, v, v, u, h * 0.32, y)),
    t.line(Y, m, Math.min(e * 0.13, 0.023), u, h * (n ? 2.6 : 0.97)))
}
function vo(t, o, s, e, a, i, u, h, n) {
  let c = easeOutCubic(i / 0.31),
    d = a * (0.81 + 0.44 * q(u + 1)),
    p = t.offset(o, s, a * 0.054),
    r = t.v(),
    l = t.v(),
    f = q(u + 2) < 0.5 ? 1 : -1,
    g = a * (0.007 + 0.009 * q(u + 3))
  for (let y = 1; y <= 5; y++) {
    let V = (y - 1) / 5
    if (c <= V) break
    let b = (q(u + 4 + y) - 0.5) * 0.19 + (y === 2 ? f * 0.075 : 0)
    ;(r
      .copy(o)
      .addScaledVector(s, d * (y / 5))
      .addScaledVector(e, a * b),
      r.lerp(p, clamp(1 - (c - V) * 5)),
      t.line(p, r, g * (1 - V), h, n * (1 - 0.82 * V)),
      p.copy(r),
      y === 2 && l.copy(r))
  }
  if (c <= 0.47) return
  let m = (c - 0.47) / 0.53
  p.copy(l)
  let v = a * (0.22 + q(u + 10) * 0.33)
  for (let y = 1; y <= 2; y++) {
    let V = (y - 1) / 2
    if (m <= V) return
    ;(r
      .copy(l)
      .addScaledVector(s, a * (0.154 * y + 0.12 * q(u + y + 11)))
      .addScaledVector(e, (f * v * y) / 2)
      .lerp(p, clamp(1 - 2 * (m - V))),
      t.line(p, r, g * (0.55 - 0.5 * V), h, n * (0.65 - 0.5 * V)),
      p.copy(r))
  }
}
function vt(t, o, s, e, a, i, u) {
  return t
    .offset(o, s, a)
    .addScaledVector(e, i * a)
    .setY(o.y + u)
}
function yt(t, o, s, e, a) {
  let i = t.layer.eye
  ;(s.x - o.x) * (i.z - o.z) <= (s.z - o.z) * (i.x - o.x) ||
    t.layer.quad(t.floor(o, 0.002), t.floor(s, 0.002), s, o, e, a, ot, -1, 1, 1.52)
}
var Xt = [0, 0, 0]
function yo(t, o, s, e, a, i, u, h, n, c, d) {
  let p = 0.098 + 0.051 * q(n + 1),
    r = 0.19 + 0.092 * q(n + 2),
    l = h - p - r,
    f = (h - p) / (h < p ? p : r),
    g = clamp(l / 0.123),
    m = l > 0 ? 0.2 + 0.51 * g * (1 - g) : 1 - (f < 0 ? 1 : 0.8) * f * f,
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
function go(t, o, s, e, a, i, u, h, n) {
  let c = t.v(),
    d = t.v(),
    p = t.v()
  for (let r = 0; r < h; r++) {
    let l = i + r * 41,
      f = a - 0.046 - 0.078 * q(l + 12)
    if (f <= 0) continue
    let g = (TAU * (r + q(l + 13))) / h
    c.set(Math.sin(g), 0, Math.cos(g))
    let m = s * (0.16 + 0.49 * q(l + 2)) * (1 - 0.79 * Math.max(0, e.dot(c))),
      v = Math.sqrt((8 * m) / 26),
      y = f - v,
      V = s * (0.83 + 0.46 * q(l + 4))
    if (y < v * 0.25 + 0.13) {
      let b = clamp((y * 4) / v),
        M = clamp(f / v),
        S = m * (4 * M * (1 - M) + 0.25 * b * (1 - b)),
        w = s * (0.016 + 0.026 * q(l + 7)) * j(f, 0, 0.063, v * 1.25, v * 1.25 + 0.13)
      ;(p.copy(o).addScaledVector(c, V * (0.26 + 0.74 * M + 0.11 * b * (1 - 0.36 * b))),
        (p.y += S + w * 0.52),
        S < s * 0.12 && t.layer.disc(t.floor(p), w * 2.46, Xt, 1, lt, 0.58 * P(S, s * 0.12, 0)),
        d
          .copy(c)
          .setY(Math.sin(f * 12 + l))
          .normalize(),
        tt(t, p, d, w, w * 1.58, g + f * 12, u, n * (0.082 + 0.38 * (1 - M))))
    }
    if (y > 0 && y < 0.37 && r % 2 === 0) {
      let b = y / 0.37,
        M = s * (0.036 + 0.14 * b)
      ;(p.copy(o).addScaledVector(c, V * (1 + 0.12 * b)),
        (p.y += M * 0.78),
        t.veil.flare(p, M * 1.5, M, Rt, 0.58 * j(b, 0, 0.16, 0.33, 1), ft.mist, r * 4))
    }
  }
}
function zt(t, o, s, e, a, i, u, h) {
  let n = s / (u ? 1.34 : 0.86)
  if (n < 0 || n >= 1) return
  let c = P(n, 1, 0.56),
    d = t.floor(o)
  if ((t.layer.disc(d, e * 0.87, a, h * c, Ht, n), n < 0.55)) {
    let y = e * (0.13 + 1.2 * easeOutCubic(n / 0.55))
    t.layer.disc(t.floor(d, 0.039), y, a, 2.15 * (1 - n / 0.55) ** 2 * h, rt, n / 0.55)
  }
  let p = t.v().subVectors(t.layer.eye, o).setY(0).normalize(),
    r = t.v(),
    l = t.v(),
    f = t.reduced ? 5 : u ? 13 : 7,
    g = q(i) * TAU,
    m = TAU / f,
    v = Math.round((Math.atan2(-p.z, -p.x) - g) / m)
  for (let y = 0; y < f; y++) {
    let V = (v + (y % 2 ? (y + 1) / 2 : -y / 2) + 2 * f) % f,
      b = i + 79 * V,
      M = g + V * m,
      S = n - 0.018 - 0.063 * q(b)
    if (S <= 0) continue
    if (V % 2 === 0) {
      let k = M + m * 0.5
      ;(r.set(Math.cos(k), 0, Math.sin(k)), l.set(-r.z, 0, r.x), vo(t, d, r, l, e, S, b, a, h * c * 0.97))
    }
    let w = M - m * (0.39 + 0.22 * q(b + 16)),
      I = M + m * (0.61 - 0.22 * q(i + 79 * ((V + 1) % f) + 16)),
      z = (w + I) * 0.5
    ;(r.set(Math.cos(z), 0, Math.sin(z)),
      l.set(-r.z, 0, r.x),
      yo(t, d, r, l, p, e, Math.tan((I - w) * 0.5), S, b, a, h))
  }
  t.reduced ||
    (go(t, d, e, p, u ? s : s * 1.32, i, a, u ? 10 : 4, h), t.mist(d, s * 1.36, e * 0.73, Rt, u ? 8 : 4))
}
function ut(t, o, s, e, a, i, u) {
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
function Gt(t, o, s, e, a, i) {
  if (s < 0 || s > 1.13) return
  let u = t.v().subVectors(t.layer.eye, o).setY(0).normalize(),
    h = t.reduced ? 4 : 7,
    n = t.v(),
    c = t.v()
  for (let d = 0; d < h; d++) {
    let p = (TAU * (d + 0.43 * q(d + 17))) / h
    n.set(Math.sin(p), 0, Math.cos(p))
    let r = s - 0.07 - 0.134 * q(d + 42),
      l = j(r, 0, 0.119, 0.224, 0.66 + 0.26 * q(d + 11))
    if (!l) continue
    let f = 1 - 0.92 * Math.max(0, n.dot(u)),
      g = e * (0.31 + 0.28 * q(77 + d))
    c.copy(o)
      .addScaledVector(n, g)
      .setY(t.floorY + 0.014)
    let m = l * f * e * (0.44 + 0.63 * q(d + 3)),
      v = e * (0.054 + 0.057 * q(d + 12)) * l * Math.sqrt(f)
    if (
      (n
        .multiplyScalar(0.27 + 0.75 * q(d))
        .setY(1)
        .normalize(),
      i)
    )
      tt(t, c, n, v, m, p, a, 1.21, !0)
    else {
      tt(t, c, n, v * 0.91, m * 0.51, p, a, 0.18 * l)
      let y = j(r, 0, 0.083, 0.142, 0.58)
      ut(t, c, n, m * (0.54 + 0.71 * y), v * 1.22, a, 0.84 * y)
    }
  }
}
var bt = [1, 0.48, 0.095],
  fo = [0.018, 0.13, 0.29],
  Vt = [
    [0.028, 0.55, 0.72, 0.98],
    [0.165, 0.26, 0.87, 0.55],
    [0.242, -0.016, 0.81, 0.19],
    [0.156, -0.305, 0.68, -0.16],
    [0.045, -0.58, 0.446, -0.52],
    [0.018, -0.88, 0.085, -0.81],
  ]
function bo(t, o, s, e, a, i, u) {
  let { t: h, held: n, reduced: c } = t,
    d = j(h, 0.085, 0.45, i.charge, i.charge + 0.27)
  if (!d) return
  let p = t.v().copy(o.forward).addScaledVector(e, -0.52).normalize()
  e.crossVectors(O, p)
  let r = P(h, 0.1, i.charge) * t.strength,
    l = c ? 0 : 0.5 + 0.5 * Math.sin(6 * (h + n)),
    f = c ? 0 : j(a, 0, 0.044, 0.067, 0.184),
    g = t
      .v()
      .lerpVectors(o.tip, s, d)
      .addScaledVector(p, -0.086 * d - 0.104 * f),
    m = t.v().subVectors(t.layer.eye, g).dot(e) > 0 ? -1 : 1
  for (let M = 0; M < 2; M++) {
    let S = M ? -m : m
    for (let w = 0; w < Vt.length - 1; w++) {
      let I = (u === i.blockTimes[1] ? Vt.length - 2 - w : w) * 0.027,
        z = j(a, I, I + 0.036, I + 0.058, I + 0.25) * (c ? 0.3 : 1),
        k = P(h, 0.09 + w * 0.047, 0.37 + w * 0.047) * P(h, i.charge + 0.26 - w * 0.022, i.charge)
      if (k < 0.01) continue
      let [_, Y, B, L] = Vt[w],
        [U, F, T, C] = Vt[w + 1],
        A = S * k,
        W = t.offset(g, p, -0.072 * z),
        D = (0.58 + 0.42 * k) * A,
        J = t.offset(W, e, _ * A).addScaledVector(O, Y * k),
        X = t
          .offset(W, e, B * D)
          .addScaledVector(O, L * k)
          .addScaledVector(p, -0.22 * k),
        st = t
          .offset(W, e, T * D * 0.94)
          .addScaledVector(O, (C - 0.02) * k)
          .addScaledVector(p, -0.23 * k),
        pt = t.offset(W, e, U * A).addScaledVector(O, (F - 0.02) * k),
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
  let v = t.offset(g, O, 0.76 * d),
    y = t.offset(g, O, -0.72 * d),
    V = t.offset(g, p, 0.125 * d),
    b = d * (0.64 + 0.44 * r + 0.19 * l)
  for (let M = 0; M < 2; M++) {
    let S = t.offset(g, e, (M ? -m : m) * 0.234 * d)
    ;(t.layer.quad(S, y, V, v, Z, b * (M ? 0.87 : 0.44), et, -1, 1, 1.06),
      t.line(v, S, 0.032, bt, b),
      t.line(S, y, 0.032, bt, b))
  }
  ;(t.line(v, V, 0.018, H, b),
    t.line(y, V, 0.018, H, b),
    t.glint(V, 0.18 * d, H, b),
    t.illuminate(g, Z, b * 1.57))
}
function Jt(t, o, s, e, a, i, u) {
  let h = P(a, -0.139, 0.139),
    n = P(a, 0.007, 0.258),
    c = j(a, -0.139, -0.024, 0.077, 0.232) * (u ? 0.65 : 1)
  if (!c) return
  let d = o.forward,
    p = t.v().copy(d).addScaledVector(e, 0.35).addScaledVector(O, -0.56).normalize(),
    r = t.reduced ? 12 : u ? 17 : 24,
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.v()
  for (let v = 0; v <= r; v++) {
    let y = v / r,
      b = lerp(n, h, y) * 2 - 1,
      M = Math.sin(Math.PI * y),
      S = b * 0.59 + b * b * 0.69 + (u ? 0.15 : 0),
      w = (u ? 0.085 : 0.263) * M * c
    ;(g
      .copy(s)
      .addScaledVector(d, S)
      .addScaledVector(e, -b * 0.84)
      .addScaledVector(O, 1.04 * b),
      m.copy(g).addScaledVector(p, w),
      g.addScaledVector(p, -w * 0.62),
      v &&
        (t.layer.quad(l, g, m, f, i, c, x, (v - 1) / r, y, u ? 0.64 : 0.12),
        t.line(f, m, 0.014 * M, u ? Z : E, c * 1.54)))
    let I = l,
      z = f
    ;((l = g), (f = m), (g = I), (m = z))
  }
  u || t.glint(l, 0.135, i, c)
}
function qt(t, o, s, e, a, i, u) {
  let h = t.offset(o.root, o.forward, 1.05).setY(1.07),
    n = t.v().crossVectors(O, o.forward).normalize()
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
var Kt = new WeakMap()
function Vo(t) {
  let o = Kt.get(t)
  return (
    o ||
      ((o = {
        positions: Array.from(
          {
            length: 49,
          },
          () => new _t(),
        ),
        lengths: new Float32Array(49),
      }),
      Kt.set(t, o)),
    o
  )
}
function Qt(t, o, s, e, a, i, u = !1) {
  let h = t.t,
    n = Math.min(h, s),
    c = Math.max(o, h - i)
  if (c >= n) return
  let d = P(h, o, o + 0.098) * P(h, s + i, s),
    { positions: p, lengths: r } = Vo(t),
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.reduced ? 16 : Math.min(48, Math.ceil((n - c) * 137) + 1),
    v = 0
  for (let T = 0; T <= m; T++) {
    let C = lerp(c, n, T / m),
      A = p[T]
    t.point(C, 'tip', A)
    let W = 0.026 * Math.min(1, (n - C) * 18)
    ;(W > 1e-4 &&
      (t.point(Math.max(o, C - W), 'tip', f),
      t.point(Math.min(n, C + W), 'tip', g),
      A.multiplyScalar(0.54).addScaledVector(f, 0.23).addScaledVector(g, 0.23)),
      T && (v += A.distanceTo(p[T - 1])),
      (r[T] = v))
  }
  if (v < 0.038) return
  let y = a * (t.reduced ? 0.55 : 1) * P(v, 0, 1.13),
    V = t.reduced ? 11 : Math.min(38, Math.max(8, Math.ceil(v * 6))),
    b = t.v(),
    M = t.v(),
    S = t.v(),
    w = t.v(),
    I = t.v(),
    z = t.v(),
    k = t.v(),
    _ = t.v(),
    Y = t.v(),
    B = t.v(),
    L = 1
  for (let T = 0; T <= V; T++) {
    let C = T / V,
      A = v * C
    for (; L < m && r[L] < A;) L++
    let W = r[L] - r[L - 1]
    ;(_.lerpVectors(p[L - 1], p[L], W > 1e-6 ? (A - r[L - 1]) / W : 1),
      k.subVectors(p[Math.min(m, L + 1)], p[Math.max(0, L - 2)]),
      z.crossVectors(k, l.subVectors(t.layer.eye, _)).normalize(),
      T && z.dot(I) < 0 && z.negate(),
      T && z.lerp(I, 0.38).normalize(),
      I.copy(z))
    let D = Math.sin(C * Math.PI) ** 0.62
    if (
      (z.multiplyScalar(y * D),
      S.copy(_).addScaledVector(z, -0.93),
      w.copy(_).addScaledVector(z, 1.16),
      Y.copy(_).addScaledVector(z, 1.19 + 0.21 * Math.sin(h * 8 - C * 5.6)),
      T)
    ) {
      let st = D * d
      ;(t.layer.quad(b, S, w, M, e, d * 1.47, x, (T - 1) / V, C, u && !t.reduced ? -1 : 1.7),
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
  for (let T = 0; T < 17; T++) {
    let C = lerp(o, s, (T + 0.34) / 17),
      A = h - C
    if (A <= 0 || A > 0.27) continue
    let W = d * Math.sin((Math.PI * A) / 0.27)
    ;(t.point(C, 'tip', U),
      k.subVectors(t.point(C + 0.013, 'tip', F), U).normalize(),
      (k.y += (q(55 + T) - 0.36) * 2),
      (k.x += q(21 + T) - 0.5),
      U.addScaledVector(k, A * 1.42),
      F.copy(U).addScaledVector(k, 0.065 * W),
      t.line(U, F, 0.011, e, W * 1.05))
  }
}
function dt(t, o, s, e, a, i, u, h = 0.18) {
  if (i <= 0.005) return
  let n = t.v().copy(o),
    c = t.v(),
    d = t.v(),
    p = t.reduced ? 0 : (t.t + t.held) * 15,
    r = u + 37 * Math.floor(p),
    l = smoothStep(p - Math.floor(p)),
    f = (v) => lerp(q(r + v), q(r + 37 + v), l),
    g = t.reduced ? 5 : 11,
    m = t.v().subVectors(s, o).cross(O).normalize()
  m.lengthSq() || m.copy(t.light.right)
  for (let v = 1; v <= g; v++) {
    let y = v / g,
      V = Math.sin(Math.PI * y) * h
    ;(c.lerpVectors(o, s, y).addScaledVector(m, V * (f(v) * 1.5 - 0.27)),
      (c.y += V * (f(-v) - 0.28)),
      t.line(n, c, a * 2.75, e, 0.52 * i),
      t.line(n, c, a * 0.74, H, 1.46 * i),
      v % 3 === 0 &&
        !t.reduced &&
        (d.lerpVectors(n, c, 2).addScaledVector(m, -V * 1.56), t.line(n, d, a * 0.33, e, 0.9 * i)),
      n.copy(c))
  }
}
function Nt(t, o, s, e, a, i, u, h = 28) {
  let n = Math.sin(u),
    c = Math.cos(u),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = t.v(),
    f = t.layer.right,
    g = t.v().subVectors(t.layer.eye, o).normalize()
  for (let m = 0; m <= h; m++) {
    let v = m / h,
      y = e + v * 4.83,
      V = Math.sin(y),
      b = Math.cos(y)
    ;(r
      .copy(o)
      .addScaledVector(f, b * s)
      .addScaledVector(t.layer.up, V * n * s),
      r.addScaledVector(g, c * V * s),
      l.lerpVectors(o, r, 1 + 0.098 * Math.sin(v * Math.PI)),
      m &&
        (t.layer.quad(d, r, l, p, a, i, x, (m - 1) / h, v, e),
        t.line(d, r, 0.008 * s, a, i * Math.sin(Math.PI * v))),
      d.copy(r),
      p.copy(l))
  }
}
function $t(t, o, s) {
  let { t: e, held: a, strength: i, current: u } = t,
    h = e + a,
    n = P(e, 0, o.charge) * (0.36 + 0.64 * i) * P(e, o.charge + 0.32, o.charge)
  if (!n) return
  let c = t.reduced ? 0 : h,
    d = 0.24 + n * 0.48,
    p = u.tip
  if (
    (t.light.flare(p, d * 1.24, d * 1.24, s, n * 0.48),
    t.glint(p, 0.12 + d * 0.27, E, n * (0.81 + 0.22 * Math.sin(c * 7))),
    t.illuminate(p, s, n * 2.65),
    Nt(t, p, d * 0.92, c * 5, s, n, 0.46),
    Nt(t, p, d * 1.32, -c * 4, E, n * 0.72, -0.55),
    t.reduced)
  )
    return
  let r = t.v(),
    l = t.v(),
    f = t.v()
  for (let g = 0; g < 34; g++) {
    let m = (c * 0.94 + q(77 * g)) % 1,
      v = g * 2.4 + m * 0.99,
      y = (1 - m) * 1.72 + 0.21
    ;(r.set(Math.sin(v) * y, Math.cos(v * 2.7) * y * 0.63, Math.cos(v) * y),
      l.copy(p).add(r),
      f.copy(l).addScaledVector(r, 0.09),
      t.line(f, l, 0.014, s, 1.74 * n * Math.sin(m * Math.PI)),
      g % 5 === 0 && t.light.flare(l, 0.029, 0.029, E, n))
  }
  i > 0.89 && dt(t, u.base, u.tip, s, 0.013, n, 99, 0.16)
}
function xt(t, o, s, e, a, i) {
  let u = t.reduced ? 4 : 9,
    h = t.v(),
    n = t.v(),
    c = t.v()
  for (let d = 0; d < u; d++) {
    let p = (TAU * d) / u + 0.27
    ;(c.copy(t.layer.right).multiplyScalar(Math.cos(p)).addScaledVector(t.layer.up, Math.sin(p)),
      h.copy(o).addScaledVector(c, e * 0.11),
      n
        .copy(o)
        .addScaledVector(c, e * (0.48 + q(d) * 0.52))
        .addScaledVector(s, e * 0.42),
      t.line(h, n, 0.008 * e, i, a),
      t.line(h, n, 0.0022 * e, E, a * 2))
  }
}
function Mo(t, o, s, e, a) {
  let i = t.v(),
    u = t.v(),
    h = t.v()
  for (let n = 0; n < (t.reduced ? 6 : 27); n++) {
    let c = (q(n * 35 + 23) + e * (0.46 + 0.32 * q(n))) % 1,
      d = j(c, 0, 0.22, 0.82, 1) * a,
      p = n * 2.4 - 4.6 * c * c,
      r = s * (1.1 - 0.76 * c + 0.22 * q(n + 1)),
      l = Math.sin(p),
      f = Math.cos(p)
    ;(i.set(o.x + r * l, lerp(0.03, o.y + r * 0.29 * l, P(c, 0, 0.89)), o.z + r * f),
      h.set(-f, 1.4 - 1.9 * c, l).normalize())
    let g = (0.019 + 0.077 * q(136 + n)) * d
    ;(tt(t, i, h, g, g * 1.42, e * 3.2 + n, c > 0.6 ? G : ct, 0.28 + c * 0.38),
      u.copy(i).addScaledVector(h, -g * 3.4),
      t.line(i, u, g * 0.16, G, d * 0.75))
  }
  if (!t.reduced)
    for (let n = 0; n < 90; n++) {
      let c = (e * (0.56 + q(n + 12) * 0.39) + q(n * 71 + 5)) % 1,
        d = ((n % 3) * TAU) / 3 + q(n * 39) * 1.05 + c * (1.6 + c) + e * 0.68,
        p = Math.sin(c * Math.PI) * a,
        r = s * (0.438 + (1 - c) * (0.32 + q(n + 47) * 0.45)),
        l = Math.cos(d),
        f = Math.sin(d),
        g = 0.57 + 0.37 * q(39 * n + 2)
      ;(i
        .copy(o)
        .addScaledVector(t.layer.right, l * r)
        .addScaledVector(t.layer.up, (g * f + l * 0.21) * r),
        u
          .copy(i)
          .addScaledVector(t.layer.right, (f + 0.17 * l) * 0.069 * r)
          .addScaledVector(t.layer.up, (-l * g + f * 0.21) * 0.069 * r),
        t.line(i, u, 0.004 + 0.007 * q(n + 88), n % 4 ? G : ct, p * 1.26),
        n % 9 === 0 && t.glint(i, 0.062, E, p))
    }
}
function to(t, o, s, e = 2.66) {
  let { t: a, held: i, strength: u, reduced: h } = t,
    n = o.beats.at(-1),
    c = a - n,
    d = h ? 0 : a + i,
    p = j(a, 0.08, 0.62, n - 0.085, n + 0.012) * (0.57 + 0.43 * u)
  if (!p) return
  let r = P(c, -0.46, 0),
    l = t.v().lerpVectors(t.current.root, s, P(c, -1.81, -0.46)),
    f = t.v().subVectors(l, t.layer.eye).setY(0).normalize()
  ;(l.addScaledVector(f, (1 - r) * 1.52),
    (l.y = lerp(e + 0.13 * Math.sin(d * 2) + 0.42 * P(c, -1.63, -0.73), Math.max(0.32, s.y), r)))
  let g = 0
  for (let y of o.beats) g += j(a, y - 0.05, y + 0.045, y + 0.058, y + 0.33)
  let m = (1.25 + 2 * P(a, 0.44, n - 0.71) + 0.16 * g) * (1 - 0.81 * r) * p
  ;(t.fields?.sun(l, m), t.layer.flare(l, m, m, E, p, Zt, d), Mo(t, l, m, d, p))
  let v = t.floor(l)
  ;(t.illuminate(t.offset(v, O, 1.68), N, p * (1.19 + g * 0.82 + r * 3)),
    t.glint(
      t.offset(l, t.layer.right, m * 0.369).addScaledVector(t.layer.up, 0.012 * m),
      0.25 + m * 0.097,
      E,
      p * (0.72 + g),
    ))
}
function oo(t, o, s, e) {
  if (s >= 1.11 || t.reduced) return
  let a = t.floor(o, 0.04),
    i = t.v().subVectors(t.layer.eye, a).setY(0).normalize(),
    u = t.v(),
    h = t.v(),
    n = t.v(),
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = 19
  for (let f = 0; f < 7; f++) {
    let g = f % 2 === 0,
      m = q(f * 37 + 54),
      v = (s - 0.04 - m * 0.14) / (0.69 + m * 0.23)
    if (v <= 0 || v >= 1) continue
    let y = g ? N : ct,
      V = j(v, 0, 0.135, 0.38, 1) * e,
      b = (f * TAU) / 7 + m * 0.39,
      M = 1 - 0.88 * P(Math.cos(b) * i.x + Math.sin(b) * i.z, -0.19, 0.76),
      S = P(v, 0, 0.4) * M * (1.55 + 1.45 * m) * e,
      w = (1.47 + 1.42 * m + v * 0.87) * e,
      I = P(v, 0, 0.48),
      z = P(v, 0.29, 1) * I
    for (let k = 0; k <= l; k++) {
      let _ = k / l,
        Y = lerp(z, I, _),
        B = b + (Y - 0.5) * 1.36 + v * 0.27,
        L = Math.sin(Math.PI * Y)
      ;(u.set(Math.cos(B), 0, Math.sin(B)),
        h.copy(a).addScaledVector(u, w + L * 0.59),
        (h.y += S * L * (0.77 + 0.42 * Y)))
      let U = (0.2 + m * 0.17) * Math.sin(Math.PI * _) * Math.sqrt(M) * V
      ;(p
        .copy(h)
        .addScaledVector(u, -U)
        .addScaledVector(O, -U * L),
        r
          .copy(h)
          .addScaledVector(u, U)
          .addScaledVector(O, U * L),
        k &&
          (t.layer.quad(c, p, r, d, y, V * (0.46 + 0.65 * M), it, (k - 1) / l, _, f * 5.67),
          t.line(n, h, U * 0.041, g ? G : ct, V)),
        n.copy(h))
      let F = c,
        T = d
      ;((c = p), (d = r), (p = F), (r = T))
    }
    t.glint(h, 0.12, g ? G : ct, V)
  }
}
var Pt = [0.027, 0.045, 0.33],
  It = [0.21, 0.118, 1.27],
  mt = [0.047, 0.93, 1.35],
  So = [mt, Pt, It, Z, Pt, Z]
function kt(t, o, s, e, a, i, u) {
  return (e.subVectors(o, t).cross(a.subVectors(s, t)), e.dot(i.subVectors(u, t)) > 0)
}
function wo(t, o, s, e, a, i) {
  let u = e * 0.237,
    h = t.offset(o, s, e * 0.39),
    n = t.offset(o, s, e * 0.71),
    c = t.offset(o, s, e),
    d = t.v(-s.y, s.x, 0).normalize(),
    p = t.v().crossVectors(s, d),
    r = t.v().subVectors(t.layer.eye, o),
    l = t.v(),
    f = t.v(),
    g = t.v(),
    m = t.v(),
    v = t.v(),
    y = t.v(),
    V = t.v()
  for (let M = 0; M <= 6; M++) {
    let S = a + (M * TAU) / 6
    if (
      (v.copy(d).multiplyScalar(Math.cos(S)).addScaledVector(p, Math.sin(S)),
      f.copy(h).addScaledVector(v, u),
      g.copy(n).addScaledVector(v, u * 0.72),
      M)
    ) {
      let w = So[M - 1]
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
  for (let M = 0; M <= 20; M++) {
    let S = M / 20,
      w = b + S * 4.21,
      I = Math.sin(S * Math.PI)
    if (
      (f
        .copy(h)
        .addScaledVector(d, u * 1.49 * Math.cos(w))
        .addScaledVector(p, u * 1.49 * Math.sin(w)),
      f.addScaledVector(s, (S - 0.5) * u * 1.4),
      M)
    ) {
      let z = P(V.subVectors(f, h).dot(r), -u * 0.8, -u * 0.31)
      t.line(l, f, I * u * 0.045, E, i * 1.81 * z)
    }
    l.copy(f)
  }
}
function zo(t, o, s, e, a, i, u, h) {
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
  for (let b = 0; b <= m; b++) {
    let M = b / m,
      S = M * 5.7 + a * 1.7 - y * 4,
      w = (a || 1) * Math.sin(M * 2.46) * 0.73 + 0.15 * Math.sin(S),
      I = e * (0.08 + 0.27 * Math.sin(M * Math.PI)) * (0.83 + 0.13 * Math.cos(S))
    if (
      (l.copy(o).addScaledVector(s, e * 0.63 + V * M),
      l.addScaledVector(n, e * M * w * (1 - 0.71 * i)),
      p.copy(l).addScaledVector(n, -I),
      r.copy(l).addScaledVector(n, I),
      f.copy(l).addScaledVector(n, I * (1.11 + 0.34 * Math.sin(S))),
      b)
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
function qo(t, o, s, e, a, i) {
  if (a < -0.79 || i <= 0) return
  let u = t.reduced ? 1 : 3
  for (let h = 0; h < u; h++) {
    let n = e * 37 + h * 21,
      c = e || (h % 2 ? 1 : -1),
      d = a - 0.095 - h * 0.085,
      p = P(d, -0.83, -0.39)
    if (!p) continue
    let r = clamp(1 + d / 0.39),
      l = t.offset(o, O, (e < 0 ? 0.26 : -0.45) + 0.33 * h)
    ;((l.z += c * (0.38 + 0.14 * h)), (l.x += 0.31 * h))
    let f = t.floor(s)
    ;((f.z += c * (0.42 + 0.21 * h)), (f.x += q(n) * 1.39 - 0.28))
    let g = t.v().lerpVectors(l, f, r * r),
      m = t.v().subVectors(l, f).normalize(),
      v = p * i * (0.37 + 0.4 * q(n + 11))
    ;(g.addScaledVector(m, v * 0.42), tt(t, g, m, v * 0.21, v, h + e, h % 2 ? mt : Z, 1.27, !0))
    let y = j(d, -0.5, -0.22, 0, 0.12)
    ;(y && t.line(g, l, 0.015, H, y), d > 0 && d < 0.23 && t.glint(f, 0.25, H, P(d, 0.23, 0)))
  }
}
function ko(t, o, s, e) {
  let a = t.v(),
    i = t.v(),
    u = t.v(),
    h = t.v(),
    n = t.reduced ? 14 : 32
  for (let c = 0; c <= n; c++) {
    let d = c / n,
      p = d * e,
      r = 4 * p * (1 - p),
      l = Math.sin(d * Math.PI)
    ;(i.lerpVectors(o, s, p),
      (i.y += 0.41 + 2.07 * r),
      (i.x += 1.69 * r),
      u.copy(i).addScaledVector(O, 0.21 * l),
      c &&
        (t.layer.quad(a, i, u, h, It, e * 1.19, x, d - 1 / n, d, 0.75),
        t.line(a, i, 0.009 * l, mt, e),
        c % 5 || t.glint(u, 0.079, E, e * l)),
      a.copy(i),
      h.copy(u))
  }
}
function eo(t, o, s) {
  let e = t.t,
    a = o.beats.at(-1)
  if (e <= o.beats[0] || e >= a + 1.31) return
  let i = P(e, o.beats[1], o.pauses[2]),
    u = j(e, o.beats[2], o.pauses[2], a - 0.45, a - 0.16),
    h
  for (let n = 0; n < 3; n++) {
    let c = o.beats[n]
    if (e <= c) break
    let d = n === 2 ? 0 : n ? 1 : -1,
      p = n === 2 ? 0 : n ? 0.19 : 0.081,
      r = e - a - p,
      l = t.reduced ? 0 : Math.min(e, a + p),
      f = P(r, 1.1, 0.49)
    if (!f) continue
    let g = easeOutCubic((e - c) / 0.51),
      m = clamp(1 + r / 0.455),
      v = t.v(
        1.84 + (d === 1 ? -0.6 : 0.54) * i,
        (d ? 3.41 + 0.48 * i : 4.93) + 0.16 * Math.sin(l * 4 + n),
        d < 0 ? lerp(-2.59, -1.42, i) : d > 0 ? lerp(1.79, 5.45, i) : s.z + 0.05 - 2.2 * (1 - i),
      )
    ;(n === 0 && (h = v), n === 1 && u > 0.005 && ko(t, h, v, u))
    let y = t.floor(s)
    d ? ((y.z += d < 0 ? -4.1 : 1.83), (y.x += d < 0 ? 1.32 : 0.95)) : (y.x += 0.37)
    let V = t.point(c, 'tip'),
      b = t.v().lerpVectors(V, v, g)
    ;((b.y += 0.89 * Math.sin(g * Math.PI)), b.lerp(y, m * m))
    let M = t.v(0.27, 1, (d || 1) * (0.39 - 0.2 * m)).normalize(),
      S = (d ? 1.53 : 2.05) * P(e, c, c + 0.27) * f,
      w = 1 + 0.32 * j(r, -0.43, -0.14, 0, 0.09)
    S < 0.005 ||
      (t.fields?.crystal(n, b, S),
      r > -0.11 && t.layer.disc(y, 0.57 * S, Pt, 1, lt, 0.72 * P(r, -0.11, 0)),
      qo(t, v, y, d, r, f),
      zo(t, b, M, S, d, m, r, w * P(e, c, c + 0.4)),
      wo(t, b, M, S, n + 2.74 * l, w),
      r > 0 &&
        r < 0.31 &&
        (t.glint(y, 0.71, H, P(r, 0.31, 0)),
        t.burst(y, r, mt, 12, 4.2, {
          axis: O,
          life: 0.31,
          seed: n * 59,
        })))
  }
}
var Po = [0.157, 0.104, 0.082],
  Io = [1.13, 0.235, 0.041],
  Mt = [0.028, 0.92, 0.82]
function Lo(t, o) {
  let { t: s, reduced: e, current: a } = t,
    i = 32 / 60,
    u = 101 / 60,
    h = j(s, i, i + 0.12, u, u + 0.19)
  if (h) {
    let r = e ? 12 : 34,
      l = Math.max(i, Math.min(u, s - (e ? 0.15 : 0.39))),
      f = t.v(),
      g = t.v(),
      m = t.v(),
      v = t.v(),
      y = t.v(),
      V = t.v()
    for (let b = 0; b < (e ? 1 : 2); b++) {
      let M = b ? Mt : Z
      for (let S = 0; S <= r; S++) {
        let w = S / r,
          I = lerp(l, Math.min(s, u), w)
        ;(t.point(I, 'tip', f), t.point(I, 'base', g), g.subVectors(f, g).normalize())
        let z = Math.sin(Math.PI * w),
          k = (b ? 0.13 : 0.38) * Math.sqrt(z) * h
        ;(f.addScaledVector(g, b ? -1.11 : 0.04),
          y.copy(f).addScaledVector(g, -k),
          V.copy(f).addScaledVector(g, k),
          S &&
            (t.layer.quad(m, y, V, v, M, h * (b ? 0.7 : 1.28), x, (S - 1) / r, w, b + 0.7),
            t.line(v, V, 0.012 * z, H, h * z)),
          m.copy(y),
          v.copy(V))
      }
    }
    ;(t.illuminate(a.tip, Z, 1.82 * h), t.glint(a.tip, 0.24, H, h * 0.93))
  }
  let n = s - u
  if (n >= 0 && n < 0.26) {
    let r = t.point(u, 'base'),
      l = P(n, 0.26, 0.015),
      f = 0.29 + easeOutCubic(n / 0.26)
    ;(t.layer.flare(r, f, f * 0.72, Mt, l * 0.78, rt, n / 0.26),
      t.glint(r, 0.38, H, l),
      e || xt(t, r, a.forward, f, l, H))
  }
  let c = j(s, u, u + 0.17, o - 0.14, o)
  if (!c || (t.light.flare(a.tip, 0.48, 0.48, Mt, 0.4 * c), e)) return
  let d = t.v(),
    p = t.v()
  for (let r = 0; r < 22; r++) {
    let l = (s * 2.8 + q(17 * r)) % 1,
      f = l * (0.18 + 0.36 * q(r + 5))
    ;(t.point(s - 0.25 * l, 'tip', d),
      (d.x += Math.sin(r * 2.4) * f),
      (d.y += Math.cos(r * 2.4) * f),
      p.copy(d),
      (p.z -= (0.1 + 0.5 * q(r + 1)) * l),
      t.line(d, p, 0.012, r % 3 ? Mt : H, c * Math.sin(l * Math.PI)))
  }
}
function Yo(t, o, s) {
  let { t: e, reduced: a } = t,
    i = e < o + 0.27,
    u = i ? o : s,
    h = j(e, i ? 0 : s - 0.17, i ? 0.15 : s - 0.011, u + 0.04, u + 0.22)
  if (!h) return
  let n = a ? 8 : 17,
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = t.v(),
    f = i ? 0.35 : 0.16
  for (let m = -1; m <= 1; m += 2)
    for (let v = 0; v <= n; v++) {
      let y = v / n,
        V = 1 - y,
        b = Math.sin(Math.PI * y)
      t.point(Math.max(0, e - V * f), 'chest', c)
      let M = 0.23 * b * h
      ;((c.x += m * (0.28 + 0.79 * V * V + 0.28 * b)),
        (c.y += 0.08 + 0.47 * V * V - 0.32 * b),
        (c.z += 0.36 * y * y),
        r.set(c.x - m * M, c.y - M, c.z + M),
        l.set(c.x + m * M, c.y + M, c.z - M),
        v &&
          (t.layer.quad(d, r, l, p, Io, 0.94 * h, it, (v - 1) / n, y, m * 2.1),
          t.line(p, l, 0.012 * b, E, h * b * 0.91)),
        d.copy(r),
        p.copy(l))
    }
  if (a) return
  for (let m = 0; m < 30; m++) {
    let v = u - (i ? 0.52 : 0.085) * q(m + 17),
      y = e - v
    if (y <= 0 || y > 0.32) continue
    t.point(v, 'root', c)
    let V = m % 2 ? 1 : -1,
      b = V * (0.64 + q(33 * m) * 2.5),
      M = 1 + q(m + 13) * 3
    ;((c.x += V * 0.13 + y * b),
      (c.z -= y * M),
      (c.y = t.floorY + 0.031 + y * (0.7 + q(m) * 2 - y * 7)),
      !(c.y < t.floorY) &&
        (l.set(c.x + 0.036 * b, c.y + 0.016, c.z - 0.036 * M),
        t.line(c, l, 0.013, G, h * Math.sin((Math.PI * y) / 0.32) * 1.72)))
  }
  let g = i ? 0.14 : u - 0.079
  t.mist(t.point(g, 'root'), (e - g) * 3, 1.19, Po, 7)
}
function To(t, o, s, e) {
  let { t: a, reduced: i } = t,
    u = j(a, s.time - 0.025, s.time + 0.15, e.time, e.time + 0.22)
  if (!u) return
  let h = t.floor(s.p),
    n = t.floor(e.p),
    c = o - s.time,
    d = e.time - o,
    p = t.point(o, 'chest').y - t.floorY,
    r = t.v(),
    l = t.v(),
    f = t.v(),
    g = i ? 4 : 11
  for (let z = 0; z < g; z++) {
    let k = q(37 * z + 7),
      _ = easeOutCubic((a - s.time - 0.14 * k) / (c - 0.14 * k)),
      Y = clamp((a - o) / (d - 0.12 * k)),
      B = Y * Y * Y,
      L = _ * (1 - B),
      U = z * 2.4 + L * 2.71,
      F = Math.sin(U),
      T = Math.cos(U),
      C = 0.43 + 0.82 * k + L * 0.27
    ;(r.lerpVectors(h, n, 0.32 * _ + 0.68 * B),
      (r.x += C * F),
      (r.z += C * T),
      (r.y += L * p * (0.39 + 0.54 * q(z + 15))))
    let A = u * (0.054 + 0.055 * k) * P(L, 0, 0.13)
    if (
      (l.set(T * 0.64, 1, -F * 0.64).normalize(),
      tt(t, r, l, A, A * (1.32 + k), U + L * 3, Z, 0.49 + L * 0.31),
      i)
    )
      continue
    let W = _ * (1 - _) * 4 - B
    ;(f.copy(r).addScaledVector(l, -A * (1 + W * 7)), t.line(r, f, A * 0.21, H, u * Math.abs(W) * 1.24))
  }
  let m = P(a, o, e.time),
    v = p * P(a, s.time - 0.08, o - 0.14) * (1 - m)
  if (v < 0.01) return
  let y = t.v(),
    V = t.v(),
    b = t.v(),
    M = t.v(),
    S = i ? 10 : 20,
    w = a >= o,
    I = u * P(Math.abs(a - o), 0, 0.15) * P(v, 0, 1.1)
  for (let z = -1; z <= 1; z += 2)
    for (let k = 0; k <= S; k++) {
      let _ = k / S,
        Y = Math.sin(_ * Math.PI),
        B = 2.14 * _ + 2.79 * m - 0.83,
        L = z * Math.cos(B),
        U = z * Math.sin(B),
        F = (0.56 + 0.76 * Y) * u
      ;(r.lerpVectors(h, n, 0.42 * _ + 0.58 * m), (r.y += _ * v), (r.x += F * L), (r.z += F * U))
      let T = Y * 0.21 * u
      if ((b.set(r.x - T * U, r.y - T, r.z + T * L), M.set(r.x + T * U, r.y + T, r.z - T * L), k)) {
        let C = (k - 1) / S
        ;(t.layer.quad(y, b, M, V, Z, I * 0.83, x, w ? 1 - C : C, w ? 1 - _ : _, z),
          t.line(V, M, 0.009 * Y, H, u * Y * 0.72 * P(v, 0, 0.81)))
      }
      ;(y.copy(b), V.copy(M))
    }
}
function co(t, o, s) {
  let e = s[0],
    a = s.at(-1)
  o.key === 'throw'
    ? Lo(t, a.time)
    : o.key === 'pursuit'
      ? Yo(t, e.time, a.time)
      : o.key === 'launch' && To(t, o.pauses[0], e, a)
}
var ao = [1.17, 0.052, 0.011],
  Uo = [0.28, 0.105, 0.041]
function _o(t, o, s, e, a) {
  let i = P(s, 0, 0.26) * P(e, 0.42, 0.13)
  if (!i) return
  let u = t.v(),
    h = t.v(),
    n = t.reduced ? 6 : 9,
    c = (3.42 + 0.57 * P(e, -0.41, 0)) * a,
    d = t.reduced ? 0 : s * 1.74
  for (let p = 0; p < n; p++) {
    let r = ((p + 0.36 * q(p)) * TAU) / n
    u.copy(o)
    for (let l = 1; l <= 5; l++) {
      let f = l / 5,
        g = r + (0.31 * q(p * 31 + l) - 0.155),
        m = c * f * (0.92 + 0.16 * q(4 + p)),
        v = 0.5 + 0.5 * Math.sin(TAU * (d + f * 0.94 + p * 0.27)),
        y = lerp(v ** 4, P(e, 0.34, 0.12), P(e, 0.09 * f - 0.03, 0.09 * f + 0.036)),
        V = (0.19 + 0.86 * y) * i * P(s, 0.19 * f, 0.19 * f + 0.13)
      ;(h.set(o.x + Math.cos(g) * m, o.y, o.z + Math.sin(g) * m),
        t.line(u, h, 0.037 - 0.019 * f, G, V * 1.52),
        t.line(u, h, 0.157 - 0.08 * f, ao, V * 0.55 * P(y, 0.045, 0.63)),
        l === 4 && !t.reduced && t.light.flare(h, 0.084, 0.084, E, V),
        u.copy(h))
    }
  }
  t.illuminate(t.offset(o, O, 0.44), N, i * (1.93 + 0.46 * Math.cos(d * TAU)))
}
function Bo(t, o, s, e) {
  if (s <= 0 || s >= 1.09) return
  let a = t.v().subVectors(t.layer.eye, o).setY(0).normalize(),
    i = t.v(),
    u = t.v(),
    h = t.v(),
    n = t.v(),
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v(),
    l = t.v()
  for (let f = 0; f < (t.reduced ? 1 : 3); f++) {
    let g = 0.061 + f * 0.146,
      m = s - g
    if (m <= 0 || m > 0.71) continue
    let v = t.reduced ? 12 : 16 + f * 4,
      y = e * (2.06 + 0.88 * f)
    for (let V = 0; V < v; V++) {
      let b = V * 19 + f * 51,
        M = m - 0.086 * q(b),
        S = j(M, 0, 0.116, 0.145, 0.52 + 0.098 * q(b + 1))
      if (!S) continue
      let w = (TAU * (V + f * 0.52)) / v
      ;(i.set(Math.cos(w), 0, Math.sin(w)), u.set(-i.z, 0, i.x))
      let I = i.dot(a),
        k = (0.61 + 0.69 * q(b + 3)) * (1 - 0.83 * P(I, -0.34, 0.7)) * S * e * (t.reduced ? 0.28 : 1),
        _ = y * (Math.PI / v) * (0.78 + 0.18 * q(b + 2)),
        Y = e * (0.67 + 0.2 * q(b + 4)) * P(S, 0, 0.4)
      ;(h.copy(o).addScaledVector(i, y + 0.13 * q(b + 5)),
        n.copy(h).addScaledVector(u, -_),
        c.copy(h).addScaledVector(u, _ * 0.95),
        d.copy(c).addScaledVector(i, Y).addScaledVector(u, 0.085),
        p
          .copy(n)
          .addScaledVector(i, Y * 0.86)
          .addScaledVector(u, -0.094))
      let B = 0.24 * k
      ;(r.copy(n).addScaledVector(O, k).addScaledVector(i, B),
        l
          .copy(c)
          .addScaledVector(O, k * (0.63 + 0.38 * q(b + 6)))
          .addScaledVector(i, B * 0.46))
      let L = P(M, 0.51, 0.11) * S,
        U = (0.025 + 0.15 * L) * S
      ;(I < 0.18 && t.layer.quad(n, c, l, r, N, U + 0.35 * L, ot, -1, 1, 1.14),
        u.dot(a) > 0 ? t.layer.quad(c, d, l, l, N, U, ot) : t.layer.quad(n, p, r, r, N, U, ot),
        t.layer.quad(r, l, d, p, G, U * 0.49, ot, -1, 1, 0.44),
        t.line(r, l, 0.022 * S, G, 1.71 * L),
        t.line(n, c, 0.116 * S, N, 1.64 * L),
        !t.reduced &&
          V % 2 === 0 &&
          (h
            .copy(d)
            .lerp(p, 0.5)
            .addScaledVector(O, 0.13 + 0.45 * M),
          t.veil.flare(h, 0.85, 0.36 + 0.6 * M, Uo, 0.66 * S, ft.mist, b)))
    }
  }
}
function so(t, o, s) {
  let e = t.t - o.time,
    a = j(t.t, s, s + 0.21, o.time - 0.32, o.time + 0.025)
  if (a) {
    let n = t.reduced ? 12 : 23,
      c = Math.min(t.t, o.time - 0.305),
      d = Math.max(s, t.t - 0.61),
      p = t.v(),
      r = t.v(),
      l = t.v(),
      f = t.v(),
      g = t.v(),
      m = t.v(),
      v = o.last ? 0.42 : 0.31
    for (let y = -1; y <= 1; y += 2)
      for (let V = 0; V <= n; V++) {
        let b = V / n,
          M = lerp(d, c, b),
          S = P(M, s, o.time - 0.32)
        t.point(M, 'tip', p)
        let w = Math.sin(S * Math.PI) * P(b, 1, 0.61),
          I = y * w
        ;((p.x += I * (0.32 + 0.64 * S)), (p.y += w * (0.28 + y * 0.37)), (p.z -= w * (0.48 + y * 0.32)))
        let z = v * Math.sin(b * Math.PI) ** 0.65 * a
        ;(r.set(y * 0.44, 0.17 + S, -0.91 + S * 0.86).setLength(z),
          l.copy(p).sub(r),
          f.copy(p).add(r),
          V &&
            (t.layer.quad(g, l, f, m, y > 0 ? N : ao, a * 1.27, it, (V - 1) / n, b, y * 2.72),
            y > 0 && t.line(m, f, z * 0.042, G, a * 1.52)),
          g.copy(l),
          m.copy(f))
      }
    ;(t.illuminate(t.current.tip, N, a * 1.7), t.glint(t.current.tip, v * 0.74, G, a))
  }
  if (e <= 0 || e > 0.78 || t.reduced) return
  let i = t.v(),
    u = t.v(),
    h = t.floor(o.p)
  for (let n = 0; n < 16; n++) {
    let c = (e - 0.015 * n) / 0.53
    if (c <= 0 || c >= 1) continue
    let d = j(c, 0, 0.21, 0.38, 1),
      p = n % 2 ? 1 : -1,
      r = easeOutCubic(c)
    ;(i.set(p * (o.last ? 1 : 0.37), 0.18 + q(n + 5) * 0.55, o.last ? 0.46 : 1).normalize(),
      u.copy(h),
      (u.x += p * (0.27 + 0.125 * n)),
      (u.z += 0.52 + r * (o.last ? 0.42 : 1.6) - 0.066 * n),
      ut(t, u, i, d * (0.97 + 0.9 * q(n * 41)), 0.26 * d, N, 0.96 * d))
  }
}
function no(t, o, s) {
  let e = s[0],
    a = s[1]
  if (o.key === 'break') (so(t, e, 0.135), so(t, a, o.pauses[0]))
  else if (t.t > e.time) {
    let i = 0.64 + 0.36 * t.strength,
      u = t.t - a.time,
      h = t.floor(e.p, 0.028)
    ;(_o(t, h, t.t - e.time + t.held, u, i), Bo(t, h, u, i))
  }
}
function ro(t, o, s, e) {
  let { t: a, reduced: i, held: u, strength: h } = t,
    n = o.key === 'surge',
    c = j(a, o.charge - 0.13, o.charge + 0.24, s - 0.05, s + 0.33)
  if (!c) return
  let d = t.current.root,
    p = t.v().subVectors(t.at(Math.max(0, a - 0.18)).root, d),
    r = t.v().subVectors(t.layer.eye, d).setY(0).normalize(),
    l = t.v(),
    f = t.v(),
    g = i ? 19 : 40,
    m = i ? 0 : (a + u) * (n ? 7.6 : -8.65),
    v = (0.72 + 0.28 * h) * (0.56 + 0.44 * c),
    y = n ? H : G,
    V = P(a, o.charge + 0.14, s),
    b = t.v(),
    M = t.v(),
    S = t.v(),
    w = t.v()
  for (let I = 0; I < (i ? 1 : 3); I++) {
    let z = I === 2,
      k = z ? (n ? Z : G) : e,
      _ = z ? 4.09 : 5.33
    for (let Y = 0; Y <= g; Y++) {
      let B = Y / g,
        L = 1 - B,
        U = m + (I * TAU) / 3 + (n ? -L : L) * _,
        F = Math.sin(U),
        T = Math.cos(U),
        C = P(F * r.x + T * r.z, -0.39, 0.81),
        A = (z ? 1.26 + 0.43 * B : 2.32 - 0.87 * B + 0.14 * I) * v,
        W = Math.sin(Math.PI * B) ** 0.54,
        D = (z ? 0.24 : 0.52) * W * v * (1 - 0.38 * C)
      ;(l.copy(d).addScaledVector(p, L * L * 0.93), (l.x += A * F), (l.z += A * T))
      let J = 0.12 * Math.sin(U * 2 + m * 0.2)
      l.y += n ? 0.18 + (1.15 + V) * L + I * 0.23 + J : 0.18 + L * (1 - C * 0.66) * 1.12 + I * 0.082 + J
      let X = n ? 0.28 : 0.72
      if (
        (S.set(l.x - D * F * X, l.y - D * 0.68, l.z - D * T * X),
        w.set(l.x + D * F * X, l.y + D, l.z + D * T * X),
        Y)
      ) {
        let nt = (1 - 0.57 * C) * c
        ;(t.layer.quad(b, S, w, M, k, nt * (z ? 0.8 : 1.21), it, (Y - 1) / g, B, I * 3.59),
          z || t.line(M, w, 0.009 * W, y, nt * W * 1.39))
      }
      let st = b,
        pt = M
      ;((b = S), (M = w), (S = st), (w = pt))
    }
  }
  if ((n && dt(t, t.floor(d), t.current.tip, e, 0.022, c, 84, 0.51), !i))
    for (let I = 0; I < 62; I++) {
      let z = ((a + u) * (1.42 + q(I) * 0.7) + q(I * 13)) % 1,
        k = m * 0.74 + I * 2.4,
        _ = Math.sin(k),
        Y = Math.cos(k),
        B = v * (1.17 + 0.86 * q(I + 1) + z * 0.73)
      ;(l.copy(d).addScaledVector(p, 0.89 * z),
        (l.x += B * _),
        (l.z += B * Y),
        (l.y += 0.07 + (0.28 + q(I * 18 + 3) * 1.93) * z * (n ? 1.48 : 1)))
      let L = Math.sin(z * Math.PI) * c,
        U = (n ? -1 : 1) * (0.027 + 0.16 * q(I + 7))
      ;(f.set(l.x + Y * U, l.y - 0.055 * L, l.z - _ * U),
        t.line(l, f, 0.011, y, L * 1.4),
        I % 7 === 0 && t.light.flare(l, 0.044, 0.044, n ? H : E, L))
    }
}
function Lt(t, o, s, e = o.sample(t.beats[s])) {
  let a = e.tip
  return t.key === 'execute' && !s
    ? a.set(0.1, 1.05, e.root.z + 1.04)
    : t.key === 'wave'
      ? a
          .copy(e.root)
          .addScaledVector(e.forward, 4.8 + s * 0.62)
          .setY(1.02)
      : t.blockTimes?.includes(t.beats[s])
        ? a.copy(e.root).addScaledVector(e.forward, 1.05).setY(1.07)
        : a
}
function jo() {
  let t = createActor(112, 'hero', 0, 0, 0)
  return (o) => {
    let { clock: s, clip: e } = o
    ;(Ft(e.victim.travel, s, t),
      (t.z += 1 - o.centerZ),
      (t.yaw = 0),
      (t.opacity = 0.225 * P(s, e.seconds, e.seconds - 0.45)),
      (t.flash = 0.23 * j(s, 0.31, 0.347, 0.37, 0.48) + 0.32 * j(s, 1.08, 1.1, 1.14, 1.31)),
      setClip(t, Ct(e.victim.id), s),
      (o.actors[1] = t),
      (o.actors.length = 2))
  }
}
function io(t, o, s, e) {
  let a = createActor(112 + o, 'hero', 0, 0, Math.PI),
    i = t[0],
    u = t.at(-1),
    { key: h, seconds: n } = s,
    c = e ? (e < 0 ? 0.97 : 1.41) : s.lift,
    d = e ? 1.54 : s.push,
    p = Math.min(0.29 + Math.sqrt(c * 0.16 + u.y * 0.12), n - u.time - 0.045),
    r = u.time + p,
    l = Math.min(n, r + (u.time === s.beats.at(-1) ? 0.53 : 0.03)),
    f = i.time - (e ? 0.68 : o ? 0.78 : 1.13),
    g = e ? Math.sign(e) * 0.73 : u.x * 0.26,
    m = e ? 0.63 : 1,
    v = h === 'launch' || h === 'surge' || h === 'comet' || h === 'air' || h === 'skybreak',
    y = s.stylized && h === 'world' && !e,
    V = Math.PI + e * 0.28,
    b = i.time - 0.47
  return (M, S) => {
    let w = M.clock
    if (w < f || w >= l) return
    let I = t.findLastIndex((St) => St.time <= w),
      z = t[Math.max(0, I)],
      k = t[I + 1] ?? z,
      _ = w - z.time,
      Y = (S ? 0.45 : 1) * (0.58 + 0.42 * (M.charge ?? 1)),
      B = k.time - z.time,
      L = B ? clamp(_ / B) : 0,
      U = clamp((w - u.time) / p),
      F = 4 * U * (1 - U),
      T = 4 * L * (1 - L),
      C = Math.min(0.34, B || p),
      A = j(_, 0, 0.045, 0.088, C) * Y,
      W = L * (1.55 - 0.55 * L),
      D = d * Y * U * (1.49 - 0.49 * U),
      J = e ? Math.sign(e) : z.side,
      st = (v ? (h === 'launch' ? 2.25 : 0.57) : z.loft) * T * Y,
      pt = B ? 0.16 * T : 0.25 * F
    a.x = lerp(z.x, k.x, W) + g * D + e + J * pt * Y
    let nt = v && k.z < z.z ? 0.32 * j(_, 0, 0.065, 0.1, C) * Y : 0
    ;((a.z = lerp(z.z, k.z, W) + e * 0.35 + m * D + nt),
      (a.y = lerp(z.y, k.y, L) * (1 - U * U) + st + F * c * Y),
      I < 0 && (a.y = i.y * P(w, b, i.time)),
      (a.opacity = (e ? 0.14 : 0.23) * j(w, f, f + 0.41, l - 0.29, l)),
      y && t.length === 6 && (a.opacity *= 1 + j(w, t[2].time, t[2].time + 0.14, t[4].time, u.time)))
    let ht = 0.35 * A + (B ? 0.19 * T : 0.61 * F) * Y
    if (
      ((a.hitYaw = V),
      (a.yaw = V - J * ht),
      (a.tumbling = Y * c > 0.99),
      (a.flash = A * 0.2),
      (a.impactTime = z.time),
      (a.landing = r),
      k.block && k.time >= w && k.time - w < 0.394)
    )
      setClip(a, 'combo_attack_01_01', 0.394 + w - k.time)
    else if (w >= r) (setClip(a, 'gun_hit', w - r), (a.impactTime = r))
    else if (I < 0)
      i.y > 0.25 && w > b ? setClip(a, 'combo_attack_01_01', w - b) : setClip(a, 'idle_combat', w, !0)
    else if (z.block) setClip(a, 'combo_attack_01_01', 0.394 + _)
    else if (_ < 0.81 || a.y > 0 || z === u) {
      let St = -(0.17 * A + 0.39 * F * Y + 0.23 * T * Y) * P(a.y, 0, 0.49),
        uo =
          ((s.stylized && h === 'chain' && I === 1) || (y && I >= 2 && I <= 4)) && _ > 0.23
            ? 0.23 + 0.13 * (1 - Math.exp((0.23 - _) / 0.13))
            : _
      setClip(a, z.low ? 'gun_hit' : 'hit_combat_f', uo, !1, St)
    } else setClip(a, 'idle_combat', w, !0)
    ;(z.block && _ >= 0 && (M.hero.flash = 0.29 * A), M.actors.push(a))
  }
}
function Ge(t, o) {
  if (o.key === 'execute') return jo()
  let s = []
  for (let [a, i] of o.beats.entries()) {
    let u = t.sample(i),
      h = Lt(o, t, a, u),
      n = o.blockTimes?.includes(i),
      c = t
        .sample(i + 0.037)
        .tip.sub(t.sample(i - 0.037).tip)
        .normalize(),
      d = {
        side: n || o.key === 'wave' ? 0 : c.x,
        loft: 0,
        time: i,
        block: n,
        x: h.x * 0.85,
        z: Math.max(u.root.z + 0.96, h.z + (n ? 0.79 : 0.12)),
        y: Math.max(0, h.y - 1.26),
        low: h.y < 0.91,
      },
      p = s.at(-1)
    if (p && Math.abs(p.at(-1).z - d.z) < 4.25) {
      let r = p.at(-1),
        l = Math.hypot(d.x - r.x, d.z - r.z)
      ;((r.loft = r.block || l < 0.74 ? 0 : Math.min(0.62, l * 0.17)),
        o.stylized && o.key === 'chain' && a === 2 && (r.loft = 1.48),
        o.stylized &&
          o.key === 'world' &&
          (a === 3 && (r.loft = 0.88), a === 4 && (r.loft = 1.08), a === 5 && (r.loft = 0.41)),
        p.push(d))
    } else s.push([d])
  }
  let e = s.map((a, i) => io(a, i, o, 0))
  if (['comet', 'world', 'quake', 'break', 'plunge'].includes(o.key)) {
    let a = s.at(-1).slice(-1)
    for (let i of [-1.38, 1.38]) e.push(io(a, e.length, o, i))
  }
  return (a, i) => {
    ;((a.actors.length = 1), (a.hero.flash = 0))
    for (let u of e) u(a, i)
  }
}
var Ao = [0.16, 0.095, 0.95],
  Co = [0.022, 0.85, 0.86],
  lo = [Z, Co, Ao]
function po(t, o, s, e) {
  let { time: a, start: i, p: u } = o,
    h = t.t - i,
    n = a - i
  if (h < 0 || h > n + 0.46) return
  let c = t.at(i),
    d = Math.min(1, h / n),
    p = P(t.t, a + 0.21, a),
    r = P(d, 0, 0.27),
    l = c.tip,
    f = c.forward,
    g = t.v().crossVectors(O, f),
    m = s === 1 ? -1 : 1,
    v = t
      .v()
      .lerpVectors(l, u, d)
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
    _ = P(t.t, a, a + 0.23)
  if (p > 0 && r > 0) {
    for (let F = 0; F < k; F++) {
      let T = F ? -y : y
      V.copy(g).multiplyScalar(Math.sin(T)).addScaledVector(O, Math.cos(T))
      let C = (1.42 + s * 0.16) * r * (1 + 0.18 * _),
        A = t.reduced ? 10 : 23
      for (let W = 0; W <= A; W++) {
        let D = W / A,
          J = (D - 0.5) * 2,
          X = 1 - J * J
        ;(S.copy(v)
          .addScaledVector(V, J * C)
          .addScaledVector(f, -J * J * C * 0.94),
          S.addScaledVector(g, J * J * J * m * 0.35),
          w
            .copy(S)
            .addScaledVector(f, -X * C * (0.59 + 0.18 * d))
            .addScaledVector(g, -J * X * 0.41),
          z
            .copy(S)
            .addScaledVector(f, 0.11 * X)
            .addScaledVector(g, 0.15 * Math.sin(D * 6.28) * X),
          W &&
            (t.layer.quad(b, S, w, M, e, 1.69 * p, x, (W - 1) / A, D, s),
            t.line(b, S, 0.026 * X, H, 1.47 * X * p),
            t.line(I, z, 0.008 * X, F ? H : E, p * X)),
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
  for (let F = 0; F < 27; F++) {
    let T = F / 27,
      C = h - n * T,
      A = j(C, 0, 0.028, 0.058, 0.29 + 0.16 * q(F))
    if (!A) continue
    let W = F % 2 ? 1 : -1,
      D = Math.sin(T * Math.PI)
    ;(Y.lerpVectors(l, u, T).addScaledVector(g, m * D * 0.43),
      (Y.y += D * (s === 2 ? 0.71 : -0.21)),
      L.copy(g)
        .multiplyScalar(0.27 * W)
        .addScaledVector(O, q(29 + F) - 0.25),
      U.copy(Y)
        .setY(0.038)
        .addScaledVector(g, 0.14 * W),
      F % 3 === 0 &&
        (B.copy(U).addScaledVector(f, 0.49),
        t.line(U, B, 0.019, e, A * 1.52),
        L.addScaledVector(f, 0.52).normalize(),
        tt(t, U, L, 0.062 * A, 0.49 * A, F + C, e, 1.64, !0)),
      Y.addScaledVector(L, W * C * 3.82),
      B.copy(Y).addScaledVector(f, lerp(0.41, 0.12, C / 0.45)),
      t.line(Y, B, 0.011, H, A * 0.94),
      F % 5 === 0 && t.glint(B, 0.08, e, 0.92 * A))
  }
}
var Fo = new WeakMap(),
  Oo = new WeakMap(),
  Ho = {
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
function Wo(t, o) {
  let { beats: s, blockTimes: e, key: a } = t
  return s.map((u, h) => {
    let n = Lt(t, o, h),
      c = o.sample(u - 0.023),
      d = o
        .sample(u + 0.023)
        .tip.sub(c.tip)
        .normalize()
    ;(a === 'wave' || (a === 'execute' && !h)) && d.copy(c.forward)
    let p = h === s.length - 1,
      r = e?.includes(u),
      l = p && !t.details.cooldown,
      f = t.hitStops[h] / 0.052,
      g = r ? 0.64 : l ? 2.24 : (p ? 1.23 : 0.94) * Math.sqrt(f),
      m = t.order * 171 + h * 53,
      v = p && t.floorHit ? o.sample(t.floorHit).tip : null
    return {
      p: n,
      floorPoint: v,
      axis: d,
      time: u,
      last: p,
      block: r,
      major: l,
      size: g,
      seed: m,
      start: t.hits[h] ?? u,
    }
  })
}
function Eo(t, o, s, e, a) {
  if (t.reduced || s >= 0.235) return
  let { axis: i, seed: u } = o,
    h = o.contact ?? o.p,
    n = t.v().crossVectors(i, t.v().subVectors(t.layer.eye, h)).normalize(),
    c = t.v(),
    d = t.v(),
    p = t.v(),
    r = t.v()
  for (let l = 0; l < 11; l++) {
    let f = u + 29 * l,
      g = s / (0.129 + 0.106 * q(f))
    if (g >= 1) continue
    let m = easeOutCubic(g),
      v = P(g, 1, 0.09),
      y = e * (0.37 + 1.07 * q(f + 4)),
      V = l % 2 ? 1 : -1
    ;(r
      .copy(i)
      .multiplyScalar(l < 8 ? 1 : -0.39)
      .addScaledVector(n, V * (0.17 + q(f + 1) * 1.6))
      .normalize(),
      d.copy(h).addScaledVector(r, y * (0.1 + 0.9 * m)),
      c.copy(h).addScaledVector(r, y * m * m),
      p
        .copy(c)
        .addScaledVector(r, y * 0.19 * v)
        .addScaledVector(n, V * e * (0.016 + q(f + 6) * 0.048) * v),
      t.line(c, d, e * 0.014 * v, E, v * 1.65),
      t.line(p, d, e * 0.026 * v, a, v * 1.34),
      t.line(c, p, e * 0.013 * v, a, v))
  }
}
function Zo(t, o, s, e, a) {
  let { axis: i } = o,
    u = o.contact ?? o.p,
    h = s / 0.26
  if (h >= 1) return
  let n = t.v().subVectors(t.layer.eye, u).normalize(),
    c = t.v().crossVectors(i, n)
  c.lengthSq() < 0.001 ? c.copy(t.layer.right) : c.normalize()
  let d = t.v().crossVectors(n, c),
    p = e * (0.46 + easeOutCubic(h) * 1.14),
    r = t.offset(u, n, 0.18)
  ;(d.multiplyScalar(p), c.multiplyScalar(p * 1.07))
  let l = t.v().copy(r).sub(d).sub(c),
    f = t.v().copy(r).add(d).sub(c),
    g = t.v().copy(r).add(d).add(c),
    m = t.v().copy(r).sub(d).add(c)
  t.layer.quad(l, f, g, m, a, 1.12, Dt, -1, 1, h)
}
function Do(t, o, s, e, a) {
  if (t.reduced || s >= 0.16) return
  let i = o.p,
    u = t.v().subVectors(t.layer.eye, i).normalize(),
    h = t.v().crossVectors(u, o.axis)
  ;(h.lengthSq() < 0.01 && h.copy(t.layer.right), h.normalize())
  let n = t.v().crossVectors(h, u),
    c = Math.min(1.64, e) * P(s, 0.16, 0.018),
    d = t.offset(i, u, 0.24),
    p = [1, 0.78, 0.33]
  for (let r of [-1, 1]) {
    let l = t.offset(d, n, r * c * (r > 0 ? 1.7 : 0.77)),
      f = t.offset(d, h, r * c * 0.76).addScaledVector(n, r * 0.24 * c)
    ;(t.line(d, l, 0.049 * c, a, c * 2), t.line(d, l, 0.014 * c, p, c * 3), t.line(d, f, 0.016 * c, p, c * 2))
  }
}
function Ro(t, o, s, e, { key: a, charge: i, floorHit: u, stylized: h }) {
  let { axis: n, time: c, last: d, major: p, block: r, seed: l, size: f } = o,
    g = o.contact ?? o.p,
    m = t.t - c + (c < i && t.t >= i ? t.held : 0)
  if (m < 0 || m > 1.35) return
  let v = s === Z || s === H,
    y = f * e,
    V = t.reduced ? 0.32 : 1,
    b = P(m, 0.115, 0.012) * V
  if (b) {
    let S = t.offset(g, t.v().subVectors(t.layer.eye, g).normalize(), 0.15)
    ;(t.illuminate(S, s, (1.2 + y) * b),
      t.glint(S, 0.31 * y, E, b * 1.15),
      t.light.flare(S, y * 0.77, y * 0.17, s, b * 0.52))
  }
  if ((h && Do(t, o, m, y, s), Eo(t, o, m, y, s), !t.reduced && !r && !p)) Zo(t, o, m, y, s)
  else if (m < 0.38) {
    let S = m / 0.38,
      w = y * (0.31 + 1.17 * easeOutCubic(S))
    t.layer.flare(g, w, w * 0.92, s, V * (1 - S) ** 2 * 0.87, rt, S)
  }
  if (
    (t.burst(g, m, s, p ? 64 : d ? 38 : 22, 6.4 * y, {
      axis: n,
      lift: 0.38,
      spread: 1.22,
      life: 0.58,
      seed: l,
      size: 0.9,
    }),
    t.burst(g, m, v ? H : E, p ? 26 : 14, 4.8 * y, {
      axis: O,
      lift: 0.18,
      spread: 1.5,
      gravity: 12,
      seed: l + 94,
      life: 0.87,
      size: 0.85,
    }),
    r)
  )
    return
  if (o.floorPoint) {
    let S = t.t - u
    if (S < 0) return
    let w = t.floor(o.floorPoint)
    zt(t, w, S, 2.64, s, l, !0, e)
    let I = P(S, 0.18, 0.018) * V
    ;(t.light.flare(w, 1.43, 0.19, s, I * 1.19),
      t.burst(w, S, E, 28, 6.1, {
        axis: O,
        spread: 1.42,
        gravity: 17,
        life: 0.52,
        size: 0.78,
        seed: l,
      }))
    return
  }
  if (o.p.y > 1.52 || a === 'skybreak' || a === 'air') return
  let M = p || a === 'quake' || a === 'break' || a === 'plunge' || (a === 'throw' && d)
  if (M || d || o.p.y < 0.96) {
    let S = p ? 4.43 : M ? 2.83 : d ? 2.12 : 1.38
    ;(zt(t, o.p, m, S * e, s, l, M, e),
      !p && a !== 'break' && a !== 'quake' && (M || (d && a === 'surge')) && Gt(t, o.p, m, S * e, s, v))
  }
  if (p) {
    let S = j(m, 0, 0.05, 0.13, 0.63) * V * e
    if ((ut(t, t.floor(g), O, 5.7 * S, 0.63, s, 0.74 * S), a === 'world')) oo(t, g, m, e)
    else if (m < 0.24)
      for (let w = 0; w < 3; w++) {
        let I = t.v(g.x + Math.sin(w * 1.6) * 2.42, 5.36 + q(w), g.z + Math.cos(w * 1.6) * 2.42)
        dt(t, g, I, Z, 0.018, S * 0.54 * P(m, 0.24, 0.1), w * 17, 0.82)
      }
  }
}
var ho = [0.0016, 0.001, 0.009]
function Xo(t, o, s) {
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
function Go(t, o, s, e) {
  let a = t.t,
    i = j(a, o - 0.68, o - 0.31, o, o + 0.21)
  if (!i) return
  let u = t.current.tip,
    h = t.offset(u, O, 2.37 * i),
    n = t.v(),
    c = t.v()
  for (let d = 0; d < 21; d++) {
    let p = (TAU * d) / 21,
      r = q(d + 27),
      l = (d * 0.33 + (t.reduced ? 0 : a * 2.7)) % 1
    ;(n
      .set(Math.sin(p), 0.41 + l * 3, Math.cos(p))
      .multiplyScalar(0.26 + 0.67 * r)
      .add(u),
      c.copy(n).addScaledVector(O, -0.74 * r),
      t.line(n, c, 0.008 + 0.017 * r, e, 1.18 * i * Math.sin(l * Math.PI)))
  }
  ;(ut(t, u, O, 2.6 * i, 0.37, e, i * 1.55),
    dt(t, s, h, e, 0.017, i, 89, 0.54),
    t.layer.disc(t.floor(s), 1.69 * i, e, i, rt, 0))
}
function h0(t, o, s, e) {
  let a = o.stylized ? Oo : Fo,
    i = e?.cues ?? a.get(t.track)
  i || ((i = Wo(o, t.track)), a.set(t.track, i))
  let u = e?.tail,
    { t: h, current: n } = t,
    { key: c, blockTimes: d } = o,
    p = Ho[c],
    { time: r, p: l } = i.at(-1),
    f = o.charge ? 0.61 + 0.39 * t.strength : 1
  e || Xo(t, c, r)
  for (let g = 1; g < (s?.length ?? 0); g++) {
    let m = s[g],
      v = Math.max(0, m.y - t.floorY)
    t.layer.disc(t.floor(m), 0.66 + 0.18 * v, ho, 1, lt, (m.opacity * 2.18) / (1 + v))
  }
  if ((!u && o.charge && c !== 'guard' && $t(t, o, p), d)) {
    let g = j(h, 0, d[0] - 0.07, o.charge ?? d.at(-1), (o.charge ?? d.at(-1)) + 0.27),
      m = d.findLast((v) => v <= h)
    g && qt(t, n, g, m == null ? 1 : h - m + t.held, p, o, m)
  }
  if (!u || i.at(-1).contact)
    switch (c) {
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
        ro(t, o, r, p)
        break
    }
  if (h > r)
    for (let g = 1; g < (s?.length ?? 0); g++) {
      let m = s[g],
        v = h - m.landing
      if (!(v >= 0 && v < 0.51)) continue
      let y = t.floor(m)
      if (
        (t.mist(y, v * 2, 1.25, [0.12, 0.105, 0.094], 6),
        t.burst(y, v, p, 18, 3.5, {
          axis: O,
          life: 0.39,
          size: 0.64,
          seed: g * 76,
        }),
        g === 1 && (l.y > 1.52 || c === 'air' || c === 'skybreak'))
      ) {
        let V = P(v, 0.46, 0.04)
        t.layer.disc(y, 1.48 * easeOutCubic(v / 0.46), p, V, rt, 1 - V)
      }
    }
  for (let g = 0; g < i.length; g++) {
    let m = i[g],
      v = c === 'wave' ? m.start : m.time,
      y = c === 'wave' ? lo[g] : c === 'world' && g % 2 === 0 ? ct : c === 'air' && g === 1 ? H : p
    if (
      (c === 'wave' && po(t, m, g, y), !u && (!e || v >= e.offset) && !m.block && !(c === 'execute' && !g))
    ) {
      let V = c === 'skybreak' || c === 'air' ? 0.53 : m.last ? 0.43 : 0.32,
        b = Math.max(0, v - V, g ? i[g - 1].time + 0.061 : 0),
        M = j(h, b, v - 0.068, v, v + 0.16)
      ;(M &&
        (t.glint(n.tip, 0.21 * m.size, y, M * 0.91),
        t.illuminate(n.tip, y, M * 1.59),
        (c === 'parry' || c === 'skybreak') && dt(t, n.base, n.tip, y, 0.015, M, 51, 0.21)),
        Qt(t, b, v + 0.089, y, (m.last ? 0.41 : 0.29) * f, m.major ? 0.358 : 0.274, o.stylized))
    }
    ;(!e || m.contact) && Ro(t, m, y, f, o)
  }
}
export { Ot as a, Lt as b, Ge as c, Wo as d, h0 as e }
