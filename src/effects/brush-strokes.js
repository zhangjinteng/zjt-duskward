import {
  B as tn,
  Cb as rn,
  Db as sn,
  Eb as ze,
  Fb as an,
  Fc as C,
  Gc as ae,
  Hc as H,
  Ic as d,
  Jd as fn,
  Ma as on,
  Od as pn,
  Pd as hn,
  Qc as ot,
  Rd as un,
  Tc as Ut,
  Wd as mn,
  Zc as It,
  _d as dn,
  ae as Yt,
  fd as le,
  gd as Et,
  ge as gn,
  hd as wt,
  j as Ne,
  l as Ze,
  m as se,
  nc as ln,
  nd as Dt,
  oa as en,
  p as Ke,
  qa as nn,
  qd as cn,
  ue as yn,
  x as Je,
} from '../vendor/three-webgl.js'
import {
  isHero,
  isEcho,
  createActor,
  setClip,
  clamp,
  lerp,
  angleDelta,
  smoothStep,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.js'
import { weaponRegistry, isDeferredWeapon, weaponLook } from '../config/rules.js'
var yo = `
attribute vec3 radiance;
attribute vec2 brush;
varying vec2 vUV;
varying vec3 vLight;
varying vec2 vBrush;
void main() {
  vUV = uv;
  vBrush = brush;
  vec4 view = modelViewMatrix * vec4(position, 1.);
  bool screen = brush.x > 7.5 && brush.x < 8.5;
  gl_Position = screen ? vec4(position.xy, -.999, 1.) : projectionMatrix * view;
  vLight = radiance * (screen ? 1. : smoothstep(.34, 1.35, -view.z));
}`,
  xo = `
uniform float clock;
varying vec2 vUV;
varying vec3 vLight;
varying vec2 vBrush;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx + 33.33);
  return fract((q.x+q.y)*q.z);
}

float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
    mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}

float band(float d,float r,float thickness) {
  float footprint=max(fwidth(d),.0001);
  return (1.-smoothstep(thickness,thickness+footprint,abs(d-r))) *
    min(1.,thickness*3./footprint);
}

void main() {
  vec2 p=vUV;
  float a=vBrush.x;
  float t=vBrush.y;
  float across=clamp(1.-abs(p.y),0.,1.);
  float profile=across*across;
  vec3 glow=vLight;
  if(a < .5) {
    float edge=max(0.,1.-dot(p,p));
    glow*=edge*edge;
  } else if(a<1.5) {
    float mist=noise(p*vec2(17.,6.)+clock*vec2(-3.,1.5));
    float edge=exp(-abs(p.y-.875+.035*(mist-.5))*35.);
    float twist=pow(abs(sin(p.y*37.3+mist*1.5)),19.);
    float reach=smoothstep(.01,.73,p.y)*(1.-smoothstep(.937,1.,p.y));
    float sheet=.13+smoothstep(.05,.54,p.x)*(.24+.74*mist)+twist*.45;
    glow*=max(0.,1.-p.x)*reach*(sheet*(.43+.73*mist)+edge*vec3(4.,5.3,11.));
  } else if(a<2.5) {
    float fine=pow(profile,9.);
    float mist=noise(p*vec2(6.,18.)-vec2(clock*6.,0.));
    glow*=profile*(.25+mist*.36)+pow(profile,2.)*1.1+fine*vec3(3.2,4.5,13.);
  } else if(a<3.5) {
    glow*=profile;
  } else if(a<4.5) {
    float f=noise(p*2.7+vec2(clock*.3,-clock));
    float shape=clamp(1.-dot(p,p),0.,1.)*smoothstep(.1,.8,f);
    glow*=shape*shape;
  } else if(a<5.5) {
    float d=length(p);
    float theta=atan(p.y,p.x+.00001);
    float rim=band(d,.988,.006);
    float split=band(d,.937,.0024);
    float rune=smoothstep(.88,.9,d)*(1.-smoothstep(.94,.945,d))
        *pow(abs(cos(theta*16.+clock*.4)),42.);
    float fill=band(d,.98*t,.012);
    float pulse=.94+.06*sin(27.*clock);
    float red=step(d,.99)*(.026+.135*t+.28*pow(min(d,1.),6.));
    float sweep=.105*smoothstep(.98*t-.03,.98*t,d)*step(d,.989);
    glow*=pulse*(red+sweep+rim*2.+split*.74+rune*1.2+fill*1.15);
  } else if(a<6.5) {
    float d=length(p);
    float edge=band(d,.94,.011);
    float ripple=band(d,.83,.0033);
    float inner=step(d,.95)*pow(min(1.,d/.95),15.);
    glow*=edge*2.3+ripple*.42+inner*.46;
  } else if(a<7.5) {
    float streak=noise(vec2(p.y*37.,p.x*2.-clock*4.));
    float rays=noise(vec2(p.y*93.,p.x*5.-clock*7.));
    glow*=(1.-smoothstep(.52,1.,p.x))*profile*(.4+2.75*streak*streak+.72*rays+3.4*pow(profile,10.));
  } else if(a<8.5) {
    glow*=profile*max(0.,1.-p.x*p.x);
  } else if(a<9.5) {
    float d=length(p);
    float theta=atan(p.y,p.x+.00001)+t;
    float facets=cos(6.*theta);
    float ticks=step(.57,cos(48.*theta))*smoothstep(.795,.835,d)*(1.-smoothstep(.88,.9,d));
    float petals=band(d,.58+.14*facets,.008)+band(d,.58-.14*facets,.005);
    float gate=smoothstep(-.66,-.51,facets);
    float rim=band(d,.955,.008)*gate+band(d,.914,.002)+band(d,.79,.005)*.75;
    float nodes=length(vec2(d-.855,.15*sin(3.*theta)));
    glow*=rim+petals*.65+ticks*.53+band(nodes,.058,.009)*1.8+band(d,.367,.004);
  } else if(a<10.5) {
    vec2 q=abs(p);
    float light=1.-min(length(p),1.);
    float core=max(0.,1.-5.*dot(q,q));
    float ray=exp(-30.*min(q.x,q.y))+.55*exp(-32.*abs(q.x-q.y));
    glow*=core*core*core*vec3(2.8,2.1,1.25)+ray*light*light*3.;
  } else {
    float age=clamp(p.x,0.,1.);
    float run=age-clock*5.88;
    float eddy=noise(vec2(8.*run,p.y*6.-age*3.));
    float wake=noise(vec2(17.*run+eddy,29.*p.y+2.3*eddy));
    float sparks=noise(vec2(26.*run,p.y*91.+4.*eddy));
    float filaments=pow(sparks,5.)*(.45+2.*wake);
    float rim=exp(-abs(p.y-.86+.092*(eddy-.5))*33.);
    float heat=smoothstep(.32,.91,wake+.17*(eddy-.5)-age*.16);
    float mask=smoothstep(.22,.81,p.y)*(1.-smoothstep(.9,1.,p.y));
    float body=.083+heat*.9+filaments+rim*1.33;
    glow*=mask*(1.-age)*body*vec3(1.21,.72+rim*3.6+heat,.44+rim*8.);
  }
  gl_FragColor=vec4(glow,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #ifdef PREMULTIPLIED_ALPHA
    vec3 rgb=gl_FragColor.rgb;
    gl_FragColor.a=clamp(max(rgb.r,max(rgb.g,rgb.b))*.75,0.,1.);
  #endif
}`,
  Pt = () => new d(),
  ce = 10,
  kt = {
    flare: 0,
    blade: 1,
    jet: 2,
    beam: 3,
    dust: 4,
    warning: 5,
    wave: 6,
    shaft: 7,
    speed: 8,
    seal: 9,
    star: 10,
    molten: 11,
  },
  Ct = class {
    constructor(n, e = 8192) {
      let o = new Uint16Array(e * 6)
      for (let a = 0; a < e; a++) {
        let c = a * 4
        o.set([c, c + 1, c + 2, c, c + 2, c + 3], a * 6)
      }
      ;((this.data = new Float32Array(e * 4 * ce)), (this.buffer = new Et(this.data, ce).setUsage(ln)))
      let r = new le()
      ;(r.setIndex(new It(o, 1)),
        r.setAttribute('position', new wt(this.buffer, 3, 0)),
        r.setAttribute('radiance', new wt(this.buffer, 3, 3)),
        r.setAttribute('uv', new wt(this.buffer, 2, 6)),
        r.setAttribute('brush', new wt(this.buffer, 2, 8)),
        r.setDrawRange(0, 0))
      let i = new dn({
        vertexShader: yo,
        fragmentShader: xo,
        uniforms: {
          clock: {
            value: 0,
          },
        },
        side: Ne,
        depthWrite: !1,
        transparent: !0,
        blending: se,
      })
      ;((i.forceSinglePass = !0),
        (this.mesh = new Dt(r, i)),
        (this.mesh.name = 'Duskward \u2022 Combat light'),
        (this.mesh.frustumCulled = !1),
        (this.mesh.renderOrder = 21),
        (this.mesh.visible = !1),
        n.add(this.mesh),
        (this.eye = Pt()),
        (this.right = Pt()),
        (this.up = Pt()),
        (this.from = Pt()),
        (this.normal = Pt()),
        (this.a = Pt()),
        (this.b = Pt()),
        (this.c = Pt()),
        (this.d = Pt()),
        (this.count = 0))
    }
    begin(n, e) {
      ;((this.mesh.material.uniforms.clock.value = e),
        this.eye.copy(n.position),
        this.up.set(0, 1, 0).applyQuaternion(n.quaternion),
        this.right.set(1, 0, 0).applyQuaternion(n.quaternion),
        (this.count = 0))
    }
    vertex(n, e, o, r, i, a, c) {
      let s = this.data,
        l = this.count++ * ce
      ;((s[l++] = n.x),
        (s[l++] = n.y),
        (s[l++] = n.z),
        (s[l++] = e[0] * o),
        (s[l++] = e[1] * o),
        (s[l++] = e[2] * o),
        (s[l++] = r),
        (s[l++] = i),
        (s[l++] = a),
        (s[l] = c))
    }
    quad(n, e, o, r, i, a, c, s = -1, l = 1, p = 0) {
      if (this.count >= this.buffer.count || a < 0.001) return
      let f = c === kt.blade || c === kt.molten ? 0 : -1
      ;(this.vertex(n, i, a, s, f, c, p),
        this.vertex(e, i, a, l, f, c, p),
        this.vertex(o, i, a, l, 1, c, p),
        this.vertex(r, i, a, s, 1, c, p))
    }
    flare(n, e, o, r, i, a = kt.flare, c = 0) {
      let { a: s, b: l, c: p, d: f, up: u, right: m } = this
      ;(s.copy(n).addScaledVector(m, -e).addScaledVector(u, -o),
        l.copy(n).addScaledVector(m, e).addScaledVector(u, -o),
        p.copy(n).addScaledVector(m, e).addScaledVector(u, o),
        f.copy(n).addScaledVector(m, -e).addScaledVector(u, o),
        this.quad(s, l, p, f, r, i, a, -1, 1, c))
    }
    line(n, e, o, r, i, a = kt.flare, c = -1, s = 1) {
      let { a: l, b: p, c: f, d: u, normal: m, from: h } = this
      ;(m.subVectors(e, n).cross(h.subVectors(this.eye, n)).setLength(o),
        l.subVectors(n, m),
        p.subVectors(e, m),
        f.addVectors(e, m),
        u.addVectors(n, m),
        this.quad(l, p, f, u, r, i, a, c, s))
    }
    disc(n, e, o, r, i = kt.wave, a = 0) {
      let { x: c, y: s, z: l } = n
      ;(this.a.set(c - e, s, l - e),
        this.b.set(c + e, s, l - e),
        this.c.set(c + e, s, l + e),
        this.d.set(c - e, s, l + e),
        this.quad(this.a, this.b, this.c, this.d, o, r, i, -1, 1, a))
    }
    end() {
      ;((this.mesh.visible = this.count > 0),
        this.mesh.geometry.setDrawRange(0, (this.count / 4) * 6),
        this.count &&
          (this.buffer.clearUpdateRanges(),
          this.buffer.addUpdateRange(0, this.count * ce),
          (this.buffer.needsUpdate = !0)))
    }
  }
var dt = {
    silk: 0,
    seal: 2,
    surge: 3,
    glass: 4,
    mist: 5,
    blade: 6,
    impact: 7,
    feather: 9,
    scales: 10,
    gilt: 11,
  },
  wo = `
uniform float clock;
varying vec2 vUV;
varying vec3 vLight;
varying vec2 vBrush;

float hash(vec2 p) {
  vec3 p3 = fract(p.xyx * vec3(.1031, .11369, .13787));
  p3 += dot(p3, p3.yzx + 19.19);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 f = fract(p), i = floor(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1)), f.x), f.y);
}
float cloud(vec2 p) {
  mat2 m=mat2(1.68,1.21,-1.21,1.68);
  return .55*noise(p)+.29*noise(m*p)+.16*noise(m*m*p);
}
float stroke(float distance, float width) {
  float aa = max(.00001,fwidth(distance)*.7);
  return (1.-smoothstep(width-aa,width+aa,abs(distance)))*min(1.,width*1.9/aa);
}
float pulse(float distance, float width) {
  return exp(-abs(distance)/width);
}
vec4 silk(vec2 p, float age) {
  float x=p.x, y=.5+.5*p.y;
  float flow=2.4*x-clock*2.8-age;
  float n=cloud(vec2(flow,y*3.));
  float swirl=(n-.5)*(.44-.29*x);
  float rim=y-.866+swirl*.14;
  float strands=noise(vec2(flow*2.,y*38.+swirl*7.));
  float layer=cloud(vec2(flow*2.1,(y+swirl*.44)*12.));
  float feather=mix(.045,.16,layer);
  float ends=smoothstep(.0,.28+swirl*.32,x)*smoothstep(.0,feather,1.-x);
  float fade=ends*smoothstep(0.,.46,y)*(1.-smoothstep(.92,1.,y));
  float erosion=smoothstep(.28,.67,layer*.82+x*.24+y*.1);
  float fiber=pow(.5+.5*sin(y*53.+swirl*13.+flow),10.);
  float filaments=.08+.58*strands*strands+.36*fiber;
  float body=(.035+filaments*erosion)*(.34+n)*(.28+.59*y);
  float edge=pulse(rim,.045)+stroke(rim,.007)*1.93+stroke(rim+.087,.003)*.55;
  vec3 color=vLight*(body+edge+filaments*pulse(y-.58+swirl,.086)*.48);
  color+=mix(normalize(vLight+vec3(.00001)),vec3(1.),.42)*stroke(rim-.051,.0035)*length(vLight);
  return vec4(color*fade,.46*fade*erosion);
}

float petal(vec2 p, float width, float height) {
  return abs(p.x)/width+abs(p.y)/height-1.;
}
vec4 seal(vec2 p, float spin) {
  float r=length(p);
  float a=atan(p.y,p.x+.00001)+spin;
  float sector=3.14159265/6.;
  float q=mod(a+sector*.5,sector)-sector*.5;
  vec2 cell=r*vec2(sin(q),cos(q));
  float gold=stroke(r-.92,.003)+stroke(r-.89,.008)+stroke(r-.62,.003);
  float key=abs(q)*r;
  float ticks=stroke(sin(a*72.),.17)*smoothstep(.801,.81,r)*(1.-smoothstep(.87,.88,r));
  float needle=petal(cell-vec2(0.,.705),.045,.276);
  float leaf=petal(cell-vec2(0.,.56),.118,.21);
  gold+=stroke(needle,.079)+.63*stroke(leaf,.046)+ticks*.65;
  float petals=length(cell-vec2(.15,.36))-.323;
  float petals2=length(cell-vec2(-.15,.36))-.323;
  float knots=stroke(petals,.004)+stroke(petals2,.004);
  float cut=stroke(r-.773,.004)*smoothstep(.028,.05,key);
  float runes=stroke(petal(cell-vec2(0.,.86),.018,.032),.22);
  float light=pulse(r-.89,.085)+pulse(needle,.42)+.33*pulse(petals,.06);
  vec3 color=(gold*1.38+.1*light+runes*2.4)*vLight+
      vec3(.12,.54,1.)*length(vLight)*(.84*knots+cut+.39*stroke(r-.352,.004));
  return vec4(color,.15*(1.-smoothstep(.56,.94,r)));
}
vec4 surge(vec2 p, float age) {
  float r=length(p);
  vec2 dir=p/max(.001,r);
  float n=cloud(6.*p+2.*dir+clock*.45);
  float f=noise(dir*49.+n*1.5);
  float d=r-.80+.14*(n-.5)+.034*(f-.5);
  float wisps=noise(dir*24.+vec2(7.*d-4.*clock,n));
  float rim=pulse(d,.033)*(.65+f)+stroke(d,.006)*1.1;
  float wake=pulse(d+.1,.14)*(.14+.6*wisps)*smoothstep(.15,.7,f);
  float streak=pulse(r-.64,.21)*pow(f,6.)*1.8;
  float fade=(1.-smoothstep(.88,.995,r))*smoothstep(.12,.42,r);
  return vec4(vLight*(rim+wake+streak)*fade,.32*wake*fade);
}
vec4 glass(vec2 p,float age) {
  vec2 grid=p*vec2(4.8,2.35);
  vec2 tile=vec2(1.73205,1.);
  vec2 a=mod(grid,tile)-tile*.5, b=mod(grid+tile*.5,tile)-tile*.5;
  vec2 h=dot(a,a)<dot(b,b)?a:b;
  float edge=.5-max(abs(h.y),dot(abs(h),vec2(.866,.5)));
  float random=hash(floor((grid-h)*10.));
  float border=1.-max(abs(p.x),abs(p.y));
  float distanceToPulse=length(p*vec2(1.8,1.))-.15-age*2.1;
  float wave=pulse(distanceToPulse,.12);
  float facets=.13+.36*random+wave*1.24;
  float bevel=stroke(edge,.012)*facets+.3*stroke(edge-.052,.006)*wave;
  float fresnel=pow(abs(p.x),3.)+.52*pow(abs(p.y),3.);
  float strands=noise(vec2(grid.x*9.,grid.y*1.5-clock*2.));
  float fill=facets*(.07+.15*strands)+fresnel*.35;
  float outer=stroke(border-.035,.007)+.6*stroke(border-.066,.003);
  vec3 glow=vLight*(fill+bevel*1.4+fresnel*pulse(border,.07));
  glow+=vec3(1.,.58,.15)*outer*length(vLight);
  float fade=smoothstep(0.,.023,border);
  return vec4(glow*fade,fade*(.32+facets*.16));
}
vec4 mist(vec2 p,float seed) {
  float n=cloud(p*2.1+vec2(seed,-clock*.61));
  float f=cloud(4.*p+n*3.-clock*.37);
  float foam=smoothstep(.11,.81,1.-dot(p,p)+.6*(n-.5))*smoothstep(.16,.78,n*.33+f*.67);
  foam*=1.-smoothstep(.54,.99,dot(p,p));
  return vec4(vLight*foam*(.05+f*f*.65),foam*.9);
}
vec4 blade(vec2 p,float age) {
  float x=abs(p.x);
  float y=.5+.5*p.y;
  float width=min(.26+.095*y,y*2.1)+.09*smoothstep(.56,.74,y);
  float bevel=x/max(width,.001);
  float tip=max(x-width,y-.74);
  float ridge=stroke(p.x,.011)+stroke(x-width,.018)*1.4;
  float fuller=stroke(bevel-.55,.033)*smoothstep(.22,.43,y);
  float facet=.025+.105*step(0.,p.x)+.31*step(.69,bevel);
  float jewel=petal(vec2(p.x,y-.74),.24,.096);
  float wing=petal(vec2(p.x,y-.754-.106*x*x),.99,.042);
  float guard=petal(vec2(p.x,y-.72+.062*x),.71,.033);
  float pommel=petal(vec2(p.x,y-.943),.16,.057);
  float handle=max(x-.065,abs(y-.855)-.082);
  float hilt=min(min(wing,guard),min(pommel,handle));
  float sweep=pulse(y-fract(age*.73),.061);
  vec3 metal=vLight*(facet+ridge+fuller+.6*sweep)*step(tip,0.);
  vec3 aureate=vec3(1.,.43,.054)*length(vLight);
  float gold=step(hilt,0.)*(.25+.56*step(.026,x))+.62*stroke(hilt,.019)+stroke(jewel,.091);
  float runes=stroke(petal(vec2(p.x,mod(y,.093)-.0465),.084,.033),.18)*step(.28,y)*step(y,.65);
  vec3 color=metal+aureate*(gold+1.6*runes)+vLight*pulse(tip,.13)*.24;
  color=mix(color,vec3(.025,.35,.9)*length(vLight),step(jewel,-.12));
  float solid=step(min(min(tip,hilt),jewel),0.);
  return vec4(color,.97*solid);
}
vec4 impact(vec2 p,float age) {
  float r=length(p);
  vec2 dir=p/max(.001,r);
  float spread=noise(dir*12.5);
  float shard=pow(noise(dir*34.),6.);
  float core=pulse(r,.155);
  float ray=shard*(1.-smoothstep(.14,.39+.59*spread,r));
  float spike=pow(abs(dot(dir,vec2(.821,.571))),220.)*pulse(r,.32);
  float halo=pulse(r-.33-.7*age+.018*spread,.03);
  vec3 light=vLight*(.64*core+2.8*ray+1.84*spike+.19*halo*spread);
  return vec4(light*(1.-smoothstep(.82,.999,r)),0.);
}
vec4 feather(vec2 p, float pulseAt) {
  float u=p.x, v=abs(p.y);
  float split=u-.15*v*(1.22-u);
  float rake=split*40.+.22*sin(17.*split);
  float filaments=.5+.5*cos(6.283*rake);
  float grain=mix(filaments,.5,smoothstep(.14,.52,fwidth(rake)));
  float notch=smoothstep(.78,.99,noise(vec2(split*24.,sign(p.y)*4.)));
  float width=1.-.24*notch-.065*(1.-grain);
  float mask=(1.-smoothstep(width-.19,width,v))*smoothstep(0.,.23,u)*(1.-smoothstep(.90,1.,u));
  float keel=stroke(p.y,.052)*.82+pulse(v,.21)*.74;
  float bevel=stroke(v-width+.2,.045)*.48;
  float sheen=pulse(split-pulseAt,.094);
  float barbs=(.21+.38*grain)*(.63+.37*step(0.,p.y));
  vec3 light=mix(vLight,vLight.bgr,.05*u)*(barbs+bevel+.6*sheen);
  light+=mix(vLight,vec3(length(vLight)),.28)*(keel+.28*sheen);
  return vec4(light*mask,mask*(.7+.2*grain));
}
vec4 scales(vec2 p,float sector) {
  float u=p.x*26.;
  float v=sector+.5+.5*p.y;
  float row=floor(v);
  float y=fract(v)*2.-1.;
  float tile=u+.5*mod(row,2.)+.42*y*y;
  float x=fract(tile);
  float notch=abs(fract(tile+.5)-.5);
  float relief=pow(x,3.)*(1.-.62*y*y);
  float piping=stroke(notch,.032)*.67+pulse(notch,.072)*.46;
  float glint=pulse(x-.86,.06)*(.23+.77*abs(y));
  float light=.5+.5*cos(v*1.25664-2.51);
  float sweep=pulse(p.x-.92+fract(clock*2.21)*1.35,.085);
  float grain=noise(vec2(u*1.5,v*2.-clock*.71));
  vec3 gold=vLight.r*vec3(1.,.46,.069);
  vec3 base=vLight*(.086+.31*grain+.49*relief+.18*light);
  vec3 edge=gold*(piping+glint+.13*stroke(y,.063))*(.56+light*.44+sweep);
  float spine=stroke(abs(v-2.5)-1.5,.055)+pulse(abs(v-2.5)-1.5,.105);
  return vec4(base+edge+gold*(.78*spine+.37*sweep),.96);
}
vec4 gilt(vec2 p,float facet) {
  float bevel=stroke(abs(p.y)-.95,.061)+pulse(abs(p.y)-1.,.16);
  float brush=noise(vec2(p.x*4.-clock*1.3,p.y*9.+facet));
  float shine=pulse(p.y+.26*sin(p.x*3.+facet),.26);
  vec3 rim=mix(vLight,vec3(1.,.59,.12)*vLight.r,.62);
  vec3 face=vLight*(.16+.28*brush+.24*shine+.09*cos(facet));
  return vec4(face+rim*bevel*.58,.95);
}
void main() {
  float kind=vBrush.x;
  float a=vBrush.y;
  if(kind<1.) gl_FragColor=silk(vUV,a);
  else if(kind<2.5) gl_FragColor=seal(vUV,a);
  else if(kind<3.5) gl_FragColor=surge(vUV,a);
  else if(kind<4.5) gl_FragColor=glass(vUV,a);
  else if(kind<5.5) gl_FragColor=mist(vUV,a);
  else if(kind<6.5) gl_FragColor=blade(vUV,a);
  else if(kind<8.) gl_FragColor=impact(vUV,a);
  else if(kind<9.5) gl_FragColor=feather(vUV,a);
  else if(kind<10.5) gl_FragColor=scales(vUV,a);
  else gl_FragColor=gilt(vUV,a);
  gl_FragColor.a*=min(1.,length(vLight)*2.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  fe = class extends Ct {
    constructor(n) {
      ;(super(n, 3072),
        (this.mesh.name = 'Skill surfaces'),
        (this.mesh.renderOrder = 19),
        Object.assign(this.mesh.material, {
          fragmentShader: wo,
          blending: Ke,
          blendSrc: Je,
          blendDst: tn,
        }))
    }
    ribbon(n, e, o, r, i, a, c, s) {
      if (a < 0.001 || this.count + 8 > this.buffer.count) return
      let l = this.a.lerpVectors(n, r, 0.75),
        p = this.b.lerpVectors(e, o, 0.75)
      ;(this.vertex(n, i, a, c, -1, dt.silk, 0),
        this.vertex(e, i, a, s, -1, dt.silk, 0),
        this.vertex(p, i, a, s, 0.5, dt.silk, 0),
        this.vertex(l, i, a, c, 0.5, dt.silk, 0),
        this.vertex(l, i, a, c, 0.5, dt.silk, 0),
        this.vertex(p, i, a, s, 0.5, dt.silk, 0),
        this.vertex(o, i, a, s, 1, dt.silk, 0),
        this.vertex(r, i, a, c, 1, dt.silk, 0))
    }
    plane(n, e, o, r, i, a, c, s, l = 0) {
      ;(this.a.copy(n).addScaledVector(e, -r).addScaledVector(o, -i),
        this.b.copy(n).addScaledVector(e, r).addScaledVector(o, -i),
        this.c.copy(n).addScaledVector(e, r).addScaledVector(o, i),
        this.d.copy(n).addScaledVector(e, -r).addScaledVector(o, i),
        this.quad(this.a, this.b, this.c, this.d, a, c, s, -1, 1, l))
    }
  }
var Tt = (t, n, e) => smoothStep((t - n) / (e - n)),
  vo = (t, n, e, o, r) => Tt(t, n, e) * Tt(t, r, o),
  bo = new d(0, 1, 0),
  _o = new d(1, 0, 0)
function vt(t) {
  let n = Math.imul((t + 1) | 0, 73244475)
  return ((n = Math.imul(n ^ (n >>> 16), 73244475)), ((n ^ (n >>> 16)) >>> 0) / 4294967296)
}
var Zt = 34,
  ko = 0.0015,
  bn = new Array(2048)
function Mo(t) {
  let n = t & (bn.length - 1),
    e = (bn[n] ??= {})
  if (e.seed === t) return e
  e.seed = t
  let o = TAU * vt(t)
  e.y = vt(t + 1) * 2 - 1
  let r = Math.sqrt(1 - e.y * e.y)
  return (
    (e.x = Math.sin(o) * r),
    (e.z = Math.cos(o) * r),
    (e.speed = 0.22 + 0.78 * vt(t + 2)),
    (e.life = 0.35 + 0.65 * vt(t + 3)),
    (e.tail = 0.011 + 0.066 * vt(t + 4) ** 3),
    (e.width = 0.004 + 0.017 * vt(t + 5) ** 3),
    (e.delay = vt(t + 6) * 0.065),
    (e.power = 0.63 + vt(t + 7) * 2.6),
    e
  )
}
var _n = class {
  constructor(n) {
    ;((this.group = new Ut()),
      (this.group.name = 'Skill preview'),
      (this.light = new Ct(this.group, 2400)),
      (this.veil = new fe(this.group)),
      (this.lamp = new yn(16777215, 0, 5, 2)),
      this.group.add(this.lamp),
      n.add(this.group),
      (this.rotation = new H()),
      (this.floorY = 0),
      (this.vectors = []),
      (this.frames = []),
      (this.trailKeys = []),
      (this.trailCache = new Map()),
      (this.trailFrames = []))
  }
  begin(n, e, o, r, i, a) {
    return e === this.track &&
      this.t === o &&
      this.reduced === r &&
      this.strength === i &&
      this.held === a &&
      this.light.eye.equals(n.position) &&
      this.rotation.equals(n.quaternion)
      ? !1
      : (this.rotation.copy(n.quaternion),
        (this.strength = i),
        (this.held = a),
        (this.vectorIndex = this.frameIndex = 0),
        e !== this.track && this.trailCache.clear(),
        (this.track = e),
        (this.t = o),
        (this.reduced = r),
        (this.kick = 0),
        (this.lamp.intensity = 0),
        (this.group.visible = !0),
        this.light.begin(n, o),
        this.veil.begin(n, o),
        (this.current = e ? this.at(o) : null),
        !0)
  }
  end(n = 1) {
    if (n < 1) {
      for (let e of [this.light, this.veil]) {
        let {
          data: o,
          count: r,
          buffer: { stride: i },
        } = e
        for (let a = 3; a < r * i; a += i) ((o[a] *= n), (o[a + 1] *= n), (o[a + 2] *= n))
        n || (e.count = 0)
      }
      ;((this.lamp.intensity *= n), (this.kick *= n))
    }
    ;(this.light.end(), this.veil.end())
  }
  clear() {
    ;((this.track = null), (this.group.visible = !1), (this.lamp.intensity = 0))
  }
  dispose() {
    this.group.removeFromParent()
    for (let { mesh: n } of [this.light, this.veil]) (n.geometry.dispose(), n.material.dispose())
    this.lamp.dispose()
  }
  v(n = 0, e = 0, o = 0) {
    return (this.vectors[this.vectorIndex++] ??= new d()).set(n, e, o)
  }
  offset(n, e, o) {
    return this.v().copy(n).addScaledVector(e, o)
  }
  floor(n, e = 0.016) {
    return this.v(n.x, this.floorY + e, n.z)
  }
  point(n, e, o = this.v()) {
    return this.track.point(n, e, o)
  }
  at(n) {
    let e = this.frameIndex++
    return (this.frames[e] = this.track.sample(n, this.frames[e]))
  }
  illuminate(n, e, o) {
    o < this.lamp.intensity ||
      (this.lamp.position.copy(n), this.lamp.color.fromArray(e), (this.lamp.intensity = o))
  }
  line(n, e, o, r, i) {
    i >= 0.001 && o && this.light.line(n, e, o, r, i, kt.beam)
  }
  glint(n, e, o, r) {
    r < 0.001 ||
      !e ||
      (this.light.flare(n, e * 0.8, e * 0.8, o, r * 0.24),
      this.light.flare(n, e * 0.74, e * 0.74, o, r, kt.star),
      this.light.flare(n, e * 1.8, e * 0.046, o, r * 0.87))
  }
  flash(n, e, o, r) {
    if (e < 0 || e > 0.46) return
    let i = (1 - easeOutCubic(e / 0.46)) * (this.reduced ? 0.26 : 1)
    if (
      (this.illuminate(n, r, o * i * 2.45), this.glint(n, o * (0.25 + 0.28 * i), r, 1.61 * i), !this.reduced)
    ) {
      let a = o * (0.39 + 0.82 * easeOutCubic(e / 0.39))
      this.veil.flare(n, a, a, r, i, dt.impact, e)
    }
    this.kick = Math.max(this.kick, o * i)
  }
  mist(n, e, o, r, i = 12) {
    if (!(e <= 0 || e >= 1.2 || !o || this.reduced))
      for (let a = 0; a < i; a++) {
        let c = a * 2.4,
          s = e / (0.63 + vt(a + 300) * 0.57),
          l = vo(s, 0, 0.13, 0.27, 1)
        if (!l) continue
        let p = o * (0.3 + vt(a + 60) * 0.77) * easeOutCubic(s),
          f = o * (0.08 + 0.25 * s) * (0.75 + vt(a)),
          u = this.v(Math.sin(c) * p, f * 0.45, Math.cos(c) * p).add(n)
        ;((u.y = Math.max(u.y, f * 0.97)), this.veil.flare(u, f * 1.65, f, r, 0.83 * l, dt.mist, a * 3))
      }
  }
  burst(
    n,
    e,
    o,
    r,
    i,
    { axis: a, spread: c = 1, lift: s = 0.35, gravity: l = 6, life: p = 0.86, size: f = 1, seed: u = 0 } = {},
  ) {
    if (e <= 0 || e >= p || !f) return
    let m = this.v(),
      h = this.v(),
      g = this.v()
    for (let x = 0; x < r; x += this.reduced ? 4 : 1) {
      let k = Mo(u + x * 11),
        w = e - k.delay,
        b = w / (p * k.life)
      if (b < 0 || b > 1) continue
      ;(g.set(k.x, k.y + s, k.z).multiplyScalar(c), a && g.add(a), g.multiplyScalar(i * k.speed))
      let v = w / (1 + w * 1.65)
      if ((h.copy(n).addScaledVector(g, v), (h.y -= l * w * w), h.y < 0)) continue
      let y = k.width * f,
        M = Math.min(w * 0.65, k.tail * (1 - b * 0.94))
      ;(m.copy(h).addScaledVector(g, -M / (1 + w * 1.65) ** 2), (m.y += 2 * l * w * M))
      let z = Tt(w, 0, 0.056) * (1 - b * b) * k.power
      ;(this.light.line(m, h, y, o, z * 1.22),
        x % 7 === 0 && this.light.flare(h, y * 5, y * 5, o, z * 0.56, kt.star))
    }
  }
  wave(n, e, o, r, i, a = 1) {
    if (e < 0 || e >= r) return
    let c = e / r
    this.veil.disc(n, o * (0.08 + 0.92 * easeOutCubic(c)), i, a * (1 - c) ** 1.55, dt.surge, c)
  }
  arc(n, e, o, r, i, a, c, s, l = 48) {
    if (s < 0.001 || !o || !i || !a) return
    let p = this.v()
        .crossVectors(e, Math.abs(e.y) > 0.98 ? _o : bo)
        .normalize(),
      f = this.v().crossVectors(e, p).normalize(),
      u = this.v(),
      m = this.v(),
      h = this.v(),
      g = this.v(),
      x = this.v(),
      k = this.v(),
      w = this.v(),
      b = this.v(),
      v = Math.min(l, Math.max(10, Math.ceil(Math.abs(i) * Math.sqrt(Math.abs(o) / (8 * ko)))))
    for (let y = 0; y <= v; y++) {
      let M = y / v,
        z = r + i * M,
        U = Math.cos(z),
        T = Math.sin(z)
      ;(u
        .copy(n)
        .addScaledVector(p, o * U)
        .addScaledVector(f, o * T),
        m.copy(f).multiplyScalar(U).addScaledVector(p, -T),
        h.crossVectors(m, g.subVectors(this.light.eye, u)).setLength(a * Math.sin(Math.PI * M)),
        w.subVectors(u, h),
        b.addVectors(u, h),
        y && this.light.quad(x, w, b, k, c, s, kt.beam),
        x.copy(w),
        k.copy(b))
    }
  }
  trail(n, e, o, r, i, a = 1, c = !1) {
    if (this.t <= n || this.t >= e + o) return
    let s = Math.min(e, this.t),
      l = Math.max(n, this.t - o),
      p = Math.max(16, Math.ceil((s - l) * 340)),
      f = clamp((this.t - e) / o),
      u = a * (1 - f) ** 1.42 * Tt(this.t, n, n + 0.042)
    if (u < 0.001) return
    let m = this.v(),
      h = this.v(),
      g = this.v(),
      x = this.v(),
      k = Math.floor(l * Zt) - 1,
      w = Math.floor(s * Zt) + 2
    for (let y = k; y <= w; y++) {
      let M = this.trailCache.get(y)
      if (!M) {
        let z = this.trailCache.size
        ;((M = this.track.sample(y / Zt, this.trailFrames[z])),
          (M.offhandBase ??= new d()),
          M.offhandBase.copy(M.shield).addScaledVector(M.normal, -M.base.distanceTo(M.tip)),
          (this.trailFrames[z] = M),
          this.trailCache.set(y, M))
      }
      this.trailKeys[y - k] = M
    }
    let b = this.v(),
      v = this.v()
    for (let y = 0; y <= p; y++) {
      let M = y / p,
        z = y === p ? s : l + (s - l) * M,
        U = Math.floor(z * Zt),
        T = z * Zt - U,
        R = 1 - T
      ;(m.setScalar(0), h.setScalar(0))
      let V = T * T * T,
        S = R * R * R
      for (let K = 0; K < 4; K++) {
        let Y = this.trailKeys[U - k + K - 1],
          F = (K === 0 ? S : K === 3 ? V : K === 1 ? 4 - 6 * T * T + 3 * V : 4 - 6 * R * R + 3 * S) / 6
        c
          ? (h.addScaledVector(Y.shield, F), m.addScaledVector(Y.offhandBase, F))
          : (m.addScaledVector(Y.base, F), h.addScaledVector(Y.tip, F))
      }
      let I = Tt(M, 0.85, 1) * Tt(f, 0.27, 0)
      I && h.lerp(c ? this.current.shield : this.current.tip, I)
      let E = Tt(M, 0, 0.46) * Tt(M, 1, 0.83 - f * 0.34),
        G = Math.sin(Math.PI * M) * (0.89 + 0.19 * M)
      ;(g.lerpVectors(m, h, 0.08),
        x.lerpVectors(m, h, 1 + r * G),
        g.lerp(x, 1 - E),
        y && this.veil.ribbon(b, g, x, v, i, u, (y - 1) / p, M))
      let W = b,
        D = v
      ;((b = g), (v = x), (g = W), (x = D))
    }
  }
}
var ct = {
    root: [0, -0.003502, 0, -0.003501],
    spine_02: [1, -0.013895, 1.164181, -0.003501],
    neck_01: [2, -0.045518, 1.488076, -0.003501],
    neck_02: [3, -0.034807, 1.53449, -0.003501],
    head: [4, -0.02451, 1.579111, -0.003501],
    thigh_twist_02_l: [5, -0.00817, 0.694435, -0.124881],
    thigh_r: [6, -0.003502, 0.983881, 0.094537],
    calf_r: [7, -0.010504, 0.549713, 0.122548],
    clavicle_r: [8, -0.045518, 1.460066, 0.052521],
    upperarm_r: [9, -0.052521, 1.425052, 0.171567],
    spine_04: [10, -0.02177, 1.258209, -0.003501],
    upperarm_l: [11, -0.052521, 1.425052, -0.178569],
    lowerarm_l: [12, -0.073529, 1.21497, -0.332628],
    lowerarm_r: [13, -0.073529, 1.214971, 0.325626],
    hand_r: [14, -0.005057, 1.030655, 0.478966],
    pinky_metacarpal_r: [15, -915e-6, 0.985508, 0.489735],
    pinky_01_r: [16, 0.004136, 0.930449, 0.502868],
    pinky_02_r: [17, 0.007813, 0.901951, 0.510223],
    pinky_03_r: [18, 0.014249, 0.878967, 0.512981],
    ring_metacarpal_r: [19, 0.004571, 0.99357, 0.497508],
    ring_01_r: [20, 0.019765, 0.935046, 0.526771],
    ring_02_r: [21, 0.027119, 0.903789, 0.542399],
    middle_metacarpal_r: [22, 0.009882, 1.001109, 0.504529],
    middle_01_r: [23, 0.036312, 0.948836, 0.549754],
    index_metacarpal_r: [24, 0.01988, 1.004585, 0.515994],
    index_01_r: [25, 0.055618, 0.967223, 0.569059],
    thumb_01_r: [26, 0.037232, 1.024221, 0.516658],
    thumb_02_r: [27, 0.070327, 1.019624, 0.552512],
    thumb_03_r: [28, 0.101584, 1.015947, 0.584688],
    hand_l: [29, -0.022323, 1.030251, -0.483131],
    index_metacarpal_l: [30, -0.001465, 1.004924, -0.518887],
    index_01_l: [31, 0.028427, 0.968627, -0.57013],
    middle_metacarpal_l: [32, -0.010869, 1.001125, -0.507675],
    middle_01_l: [33, 0.009396, 0.949596, -0.551099],
    thumb_01_l: [34, 0.013021, 1.023001, -0.51938],
    thumb_02_l: [35, 0.04202, 1.019376, -0.552005],
    thumb_03_l: [36, 0.072832, 1.015751, -0.583723],
    pinky_metacarpal_l: [37, -0.021914, 0.984521, -0.49293],
    pinky_01_l: [38, -0.021416, 0.928752, -0.504881],
    pinky_02_l: [39, -0.017791, 0.901565, -0.51213],
    pinky_03_l: [40, -0.012354, 0.878909, -0.515755],
    ring_metacarpal_l: [41, -0.015292, 0.994396, -0.500355],
    ring_01_l: [42, -0.004198, 0.937815, -0.527537],
    thigh_l: [43, -0.003502, 0.983881, -0.101539],
    calf_l: [44, -0.010504, 0.549713, -0.136553],
    clavicle_l: [45, -0.045518, 1.460065, -0.059523],
    spine_05: [46, -0.031512, 1.341019, -0.003501],
    pelvis: [47, -0.003502, 1.0329, -0.003501],
    spine_03: [48, -0.017507, 1.221973, -0.003501],
    index_02_r: [49, 0.074924, 0.942401, 0.592042],
    index_03_r: [50, 0.09423, 0.920337, 0.614106],
    middle_02_l: [51, 0.022083, 0.916971, -0.572848],
    middle_03_l: [52, 0.039301, 0.887972, -0.590973],
    middle_02_r: [53, 0.049183, 0.91666, 0.570898],
    middle_03_r: [54, 0.067569, 0.887241, 0.589285],
    index_02_l: [55, 0.047458, 0.943252, -0.591879],
    index_03_l: [56, 0.066488, 0.920596, -0.613629],
    foot_r: [57, -0.045518, 0.122548, 0.164564],
    ball_r: [58, 0.087535, 0.017507, 0.171567],
    spine_01: [59, -0.010504, 1.10993, -0.003501],
    ring_03_r: [60, 0.037232, 0.874371, 0.55435],
    ring_02_l: [61, -573e-6, 0.90519, -0.543849],
    ring_03_l: [62, 0.009396, 0.875285, -0.55563],
    foot_l: [63, -0.045518, 0.122547, -0.171566],
    ball_l: [64, 0.087534, 0.017507, -0.17857],
  },
  Fe = [
    ['root', 'pelvis'],
    ['pelvis', 'spine_01'],
    ['spine_01', 'spine_02'],
    ['spine_02', 'spine_03'],
    ['spine_03', 'spine_04'],
    ['spine_04', 'spine_05'],
    ['spine_05', 'neck_01'],
    ['neck_01', 'neck_02'],
    ['neck_02', 'head'],
    ['spine_05', 'clavicle_l'],
    ['clavicle_l', 'upperarm_l'],
    ['upperarm_l', 'lowerarm_l'],
    ['lowerarm_l', 'hand_l'],
    ['hand_l', 'index_metacarpal_l'],
    ['index_metacarpal_l', 'index_01_l'],
    ['index_01_l', 'index_02_l'],
    ['index_02_l', 'index_03_l'],
    ['hand_l', 'middle_metacarpal_l'],
    ['middle_metacarpal_l', 'middle_01_l'],
    ['middle_01_l', 'middle_02_l'],
    ['middle_02_l', 'middle_03_l'],
    ['hand_l', 'thumb_01_l'],
    ['thumb_01_l', 'thumb_02_l'],
    ['thumb_02_l', 'thumb_03_l'],
    ['hand_l', 'pinky_metacarpal_l'],
    ['pinky_metacarpal_l', 'pinky_01_l'],
    ['pinky_01_l', 'pinky_02_l'],
    ['pinky_02_l', 'pinky_03_l'],
    ['hand_l', 'ring_metacarpal_l'],
    ['ring_metacarpal_l', 'ring_01_l'],
    ['ring_01_l', 'ring_02_l'],
    ['ring_02_l', 'ring_03_l'],
    ['spine_05', 'clavicle_r'],
    ['clavicle_r', 'upperarm_r'],
    ['upperarm_r', 'lowerarm_r'],
    ['lowerarm_r', 'hand_r'],
    ['hand_r', 'pinky_metacarpal_r'],
    ['pinky_metacarpal_r', 'pinky_01_r'],
    ['pinky_01_r', 'pinky_02_r'],
    ['pinky_02_r', 'pinky_03_r'],
    ['hand_r', 'ring_metacarpal_r'],
    ['ring_metacarpal_r', 'ring_01_r'],
    ['ring_01_r', 'ring_02_r'],
    ['ring_02_r', 'ring_03_r'],
    ['hand_r', 'middle_metacarpal_r'],
    ['middle_metacarpal_r', 'middle_01_r'],
    ['middle_01_r', 'middle_02_r'],
    ['middle_02_r', 'middle_03_r'],
    ['hand_r', 'index_metacarpal_r'],
    ['index_metacarpal_r', 'index_01_r'],
    ['index_01_r', 'index_02_r'],
    ['index_02_r', 'index_03_r'],
    ['hand_r', 'thumb_01_r'],
    ['thumb_01_r', 'thumb_02_r'],
    ['thumb_02_r', 'thumb_03_r'],
    ['pelvis', 'thigh_r'],
    ['thigh_r', 'calf_r'],
    ['calf_r', 'foot_r'],
    ['foot_r', 'ball_r'],
    ['pelvis', 'thigh_l'],
    ['thigh_l', 'calf_l'],
    ['calf_l', 'foot_l'],
    ['foot_l', 'ball_l'],
    ['thigh_l', 'thigh_twist_02_l'],
  ]
function Er(t) {
  if (
    t.dashing ||
    t.pitch ||
    t.impactPose?.weight ||
    t.motionState?.action ||
    t.motionState?.aerial ||
    t.motionPose?.recovering
  )
    return 0
  let n = t.footwork
  if (n) return n.full ? 1 - C.smoothstep(n.weight, 0.015, 0.6) : 0
  let { clip: e, previewClip: o } = t
  return t.stride || e.includes('_to_') || e.includes('_cnt')
    ? 0
    : o?.group === 'Idle' ||
        (o?.group === 'Handling' && /(?:^|_)idle(?:_|$)/.test(e)) ||
        /(?:^|_)idle(?:_combat|_[a-d]|_?\d+)?$/.test(e)
      ? 1
      : 0
}
function Gr(t, n, e) {
  let o = e.length(),
    r = new d(),
    i = new d(),
    a = new d(),
    c = new d(),
    s = new d(),
    l = new H()
  function p(w, b, v, y) {
    ;(c.copy(e).applyQuaternion(b), a.subVectors(w, c), r.subVectors(v, a))
    let M = r.length()
    if (
      M < 1e-5 ||
      M <= Math.abs(o - y) ||
      (r.divideScalar(M), i.copy(c).projectOnPlane(r), i.lengthSq() < 1e-9)
    )
      return
    let z = Math.min(o, (o * o - y * y + M * M) / (2 * M))
    ;(s
      .copy(r)
      .multiplyScalar(z)
      .addScaledVector(i.normalize(), Math.sqrt(Math.max(0, o * o - z * z))),
      w.addVectors(a, s),
      b.premultiply(l.setFromUnitVectors(c.normalize(), s.normalize())))
  }
  let f = new d(),
    u = new H(),
    m = new d(0, 1, 0),
    h = n.clone().sub(t),
    g = new d(),
    x = Math.sign(t.z),
    k = [
      [0.139, 0, 0.158],
      [0.18, 0.002, 0.16],
      [0.205, 0.007, 0.153],
      [0.214, 0.015, 0.158],
      [0.213, 0.014, 0.165],
      [0.213, 0.014, 0.15],
      [0.20847, 0.01549, 0.14137],
    ].map(([w, b, v]) => new d(w, b, v * x).sub(n))
  return (w, b, v, y, M, z) => {
    if (y == null || w.y - y > 0.25) return
    let U = w.y,
      T = M.distanceTo(w),
      R = t.y + y - w.y
    f.set(1, 0, 0).applyQuaternion(b)
    let V = 2 * (b.x * b.x + b.z * b.z),
      S =
        (1 - C.smoothstep(Math.abs(R), 0.028, 0.055)) *
        (1 - C.smoothstep(V, 0.034, 0.095)) *
        C.smoothstep(f.y, -0.26, -0.08)
    if (
      (S && (u.setFromAxisAngle(m, Math.atan2(-f.z, f.x)), (w.y += S * R), b.slerp(u, S), v.slerp(u, S)),
      S < 1)
    ) {
      let I = w.y + g.copy(h).applyQuaternion(b).y,
        E = w.y - t.y * (1 - V)
      for (let G of k) E = Math.min(E, I + g.copy(G).applyQuaternion(v).y)
      w.y += C.clamp(y - E, 0, 0.085)
    }
    w.y !== U && p(M, z, w, T)
  }
}
var kn = ([t, n, e, o]) => `vec4(${n},${e},${o},${t}.)`,
  pe = {
    foot_l: [-0.0099426, 0.0823763, -0.1408767],
    foot_r: [-0.0098483, 0.0823823, 0.1408756],
  }
function Cr(t, n, e, o, { x: r, z: i, weight: a = 1 }, c = 0, s = new d()) {
  let [l, p, f, u] = ct[o],
    m = n + l * 12
  s.set(
    t[m] * p + t[m + 1] * f + t[m + 2] * u + t[m + 3],
    t[m + 4] * p + t[m + 5] * f + t[m + 6] * u + t[m + 7],
    t[m + 8] * p + t[m + 9] * f + t[m + 10] * u + t[m + 11],
  ).applyMatrix4(e)
  let h = (r - s.x) * a,
    g = (i - s.z) * a,
    x = Math.max(0, f + c - s.y) * a
  return ((e.elements[12] += h), (e.elements[13] += x), (e.elements[14] += g), s.set(h, x, g))
}
var Mn = (t) => `
if (${t ? '(section < .5 || abs(section - 4.) < .5)' : 'section < .5'} && position.y < .21 && bootPlant.x > 0.) {
  vec4 ankle = position.z < 0. ? ${kn(ct.foot_l)} : ${kn(ct.foot_r)};
  mat3x4 foot = boneRows(ankle.w);
  vec3 pivot = vec4(ankle.xyz,1.) * foot;
  vec2 heading = vec2(foot[0].x,foot[2].x);
  vec2 forward = dot(heading,heading) > .00001 ? normalize(heading) : vec2(1.,0.);
  vec2 side = vec2(-forward.y,forward.x);
  vec2 bindXZ = ${
    t
      ? `position.z < 0. ?
    vec2(${pe.foot_l[0]},${pe.foot_l[2]}) : vec2(${pe.foot_r[0]},${pe.foot_r[2]})`
      : 'ankle.xz'
  };
  vec2 origin = pivot.xz - forward*bindXZ.x - side*bindXZ.y;
  mat3x4 level = mat3x4(vec4(forward.x,0.,side.x,origin.x),
    vec4(0.,1.,0.,bootPlant.y),vec4(forward.y,0.,side.y,origin.y));
  float weight = bootPlant.x*(1.-smoothstep(.088,.21,position.y));
  jointRows = jointRows*(1.-weight)+level*weight;
}
`
function Ao({ attributes: { position: t, section: n }, index: e }) {
  let o = new Map(),
    r = new Uint32Array(t.count)
  for (let s = 0; s < t.count; s++) {
    if (n.getX(s) !== 0 && n.getX(s) !== 4) continue
    let l = t.getX(s) + ',' + t.getY(s) + ',' + t.getZ(s)
    ;(o.has(l) || o.set(l, s), (r[s] = o.get(l)))
  }
  let i = new Map()
  function a(s, l) {
    if (s === l) return
    let p = Math.min(s, l) * t.count + Math.max(s, l),
      f = (i.get(p) ?? 0) + (s < l ? 1 : -1)
    f ? i.set(p, f) : i.delete(p)
  }
  for (let s = 0; s < e.count; s += 3) {
    let l = e.getX(s)
    if (n.getX(l) !== 0 && n.getX(l) !== 4) continue
    let p = r[l],
      f = r[e.getX(s + 1)],
      u = r[e.getX(s + 2)]
    ;(a(p, f), a(f, u), a(u, p))
  }
  let c = new Map()
  for (let [s, l] of i) {
    let p = Math.floor(s / t.count),
      f = s % t.count,
      u = l > 0 ? f : p
    c.has(u) || c.set(u, [])
    for (let m = 0; m < Math.abs(l); m++) c.get(u).push(u === p ? f : p)
  }
  return c
}
function An(t) {
  let { position: n, paletteIndex: e, paletteWeight: o, section: r } = t.attributes,
    { stride: i, array: a } = n.data,
    c = Ao(t),
    s = [],
    l = [],
    p = new d(),
    f = new d(),
    u = new d(),
    m = new Map(),
    h = [],
    g = (v) => {
      let y = v * i,
        M = n.count + s.length / i
      return (s.push(...a.subarray(y, y + i)), (s[s.length - i + r.offset] = -1), M)
    }
  function x(v, y) {
    let M = (I, E) =>
      p.fromBufferAttribute(n, v[I % v.length]).distanceToSquared(f.fromBufferAttribute(n, y[E % y.length]))
    y.reverse()
    let z = v.map(g),
      U = y.map(g),
      T = 0
    for (let I = 1; I < y.length; I++) M(0, I) < M(0, T) && (T = I)
    let R = T + y.length,
      V = 0,
      S = T
    for (; V < v.length || S < R;) {
      let I = z[V % v.length],
        E = U[S % y.length]
      S === R || (V < v.length && M(V + 1, S) <= M(V, S + 1))
        ? (V++, l.push(I, z[V % v.length], E))
        : (S++, l.push(I, U[S % y.length], E))
    }
  }
  for (let v of c.keys()) {
    let y = [],
      M = new d(),
      z = new d(),
      U = new Map(),
      T = v
    do {
      ;(y.push(T), p.fromBufferAttribute(n, T), M.add(p))
      for (let D = 0; D < 4; D++) {
        let K = e.getComponent(T, D),
          Y = o.getComponent(T, D)
        Y && U.set(K, (U.get(K) ?? 0) + Y)
      }
      let W = c.get(T)
      ;(W.length === 1 && c.delete(T),
        (T = W.pop()),
        f.fromBufferAttribute(n, T),
        z.add(u.crossVectors(p, f)))
    } while (T !== v)
    let R = Math.sqrt(z.length() / (2 * Math.PI))
    if (!R) continue
    z.normalize()
    let { uv: V } = t.attributes,
      S = Math.floor(V.getX(v) * 7) + 7 * Math.floor(V.getY(v) * 6),
      I = S === 23 && Math.abs(z.z) > 0.9,
      E = (S === 24 || S === 25) && z.z * M.z < 0,
      G = {
        rim: y,
        center: M,
        normal: z,
        radius: R,
        influence: U,
      }
    if (I || E) {
      let W = Math.sign(M.z),
        D = m.get(W)
      D
        ? D.chest !== I
          ? (x(D.cap.rim, y), m.delete(W))
          : h.push(G)
        : m.set(W, {
            chest: I,
            cap: G,
          })
    } else h.push(G)
  }
  for (let { cap: v } of m.values()) h.push(v)
  for (let { rim: v, center: y, normal: M, radius: z, influence: U } of h) {
    y.divideScalar(v.length).addScaledVector(M, z * 0.33)
    let T = [...U].sort((I, E) => E[1] - I[1]).slice(0, 4),
      R = T.reduce((I, [, E]) => I + E, 0),
      V = n.count + s.length / i,
      S = s.length
    ;(s.push(...new Float32Array(i)),
      y.toArray(s, S + n.offset),
      M.toArray(s, S + t.attributes.normal.offset),
      (s[S + r.offset] = -1))
    for (let I = 0; I < T.length; I++) ((s[S + e.offset + I] = T[I][0]), (s[S + o.offset + I] = T[I][1] / R))
    for (let I = 0; I < v.length; I++) (g(v[I]), l.push(V, V + 1 + I, V + 1 + ((I + 1) % v.length)))
  }
  let k = new Float32Array(a.length + s.length)
  ;(k.set(a), k.set(s, a.length))
  let w = new Et(k, i)
  for (let [v, y] of Object.entries(t.attributes)) {
    if (y.data !== n.data) continue
    let M = new wt(w, y.itemSize, y.offset)
    t.setAttribute(v, M)
  }
  let b = new Uint32Array(t.index.count + l.length)
  ;(b.set(t.index.array), b.set(l, t.index.count), t.setIndex(new It(b, 1)))
}
var zo = new Set([0, 1, 2, 3, 7, 12, 18, 19, 23, 31, 32, 33, 34, 35, 36]),
  So = new Set([21, 22, 23, 31]),
  Vo = ct.pelvis[0],
  Fo = ct.spine_01[0],
  { smoothstep: Pe } = C
function Sn({ section: t, uv: n }, e) {
  let o = t.getX(e)
  return o !== 0 && o !== 4 ? -1 : Math.floor(n.getX(e) * 7) + 7 * Math.floor(n.getY(e) * 6)
}
function Po({ attributes: t }) {
  let { position: n, paletteIndex: e, paletteWeight: o } = t
  for (let r = 0; r < n.count; r++) {
    let i = n.getY(r)
    if (i <= 0.96 || i >= 1.185 || !So.has(Sn(t, r))) continue
    let a = Pe(i, 0.96, 1.035) * (1 - Pe(i, 1.133, 1.185)),
      c = Pe(i, 1.013, 1.145),
      s = new Map([
        [Vo, a * (1 - c)],
        [Fo, a * c],
      ])
    if (a < 1)
      for (let f = 0; f < 4; f++) {
        let u = e.getComponent(r, f),
          m = o.getComponent(r, f) * (1 - a)
        m > 0 && s.set(u, (s.get(u) ?? 0) + m)
      }
    let l = [...s].sort((f, u) => u[1] - f[1]).slice(0, 4),
      p = l.reduce((f, [, u]) => f + u, 0)
    for (let f = 0; f < 4; f++)
      (e.setComponent(r, f, l[f]?.[0] ?? 0), o.setComponent(r, f, (l[f]?.[1] ?? 0) / p))
  }
}
var zn = new WeakMap()
function jr(t) {
  if (t.byteLength !== 2048 * 4096 * 2) throw new Error('Invalid Manny finish')
  let n = new cn(new Uint8Array(t), 2048, 4096, on)
  return (
    (n.generateMipmaps = !0),
    (n.minFilter = nn),
    (n.magFilter = en),
    (n.anisotropy = 4),
    (n.needsUpdate = !0),
    n
  )
}
function Or(t, n) {
  let { data: e } = t.attributes.position,
    o = e.array.buffer,
    r = zn.get(o)
  if (r) {
    for (let [i, a] of Object.entries(r.attributes)) t.setAttribute(i, a)
    t.setIndex(r.index)
    return
  }
  if (n) {
    let i = new Et(new Float32Array(t.attributes.position.count * 8), 8)
    ;(i.array.set(new Float32Array(n)),
      t.setAttribute('extraIndex', new wt(i, 4, 0)),
      t.setAttribute('extraWeight', new wt(i, 4, 4)))
  } else {
    ;((e.array = e.array.slice()), Po(t), An(t))
    let i = new Uint8Array(t.attributes.position.count)
    for (let a = 0; a < i.length; a++) i[a] = zo.has(Sn(t.attributes, a)) ? 1 : 0
    t.setAttribute('ivory', new It(i, 1))
  }
  zn.set(o, {
    attributes: {
      ...t.attributes,
    },
    index: t.index,
  })
}
var Vn = (t) => `
if (surface.w < .5 || abs(surface.w - 4.) < .5) {
  ${t ? 'vec2 enamel = texture2D(shellAtlas, shellUV).rg; float vIvory = enamel.r;' : ''}
  float lining = ${t ? '1. - enamel.g' : 'surface.w < -.5 ? 1. : 0.'};
  vec3 graphite = vec3(.046,.064,.093);
  diffuseColor.rgb = mix(graphite, vec3(.77,.795,.825), vIvory) + (vec3(.023,.032,.048) - graphite) * lining;
  metalnessFactor = mix(.38,.095,vIvory);
  roughnessFactor = mix(.475,.35,vIvory);
  totalEmissiveRadiance += vec3(.006,.009,.014) * (1. - vIvory);
}
`,
  Fn = `
uniform highp sampler2D skinMap;
attribute vec4 extraIndex;
attribute vec4 extraWeight;
mat3x4 skinRows(float index) {
  ivec2 p = ivec2(int(index)*3, gl_InstanceID);
  return mat3x4(texelFetch(skinMap,p,0),texelFetch(skinMap,p+ivec2(1,0),0),
    texelFetch(skinMap,p+ivec2(2,0),0));
}
mat3x4 mannequinRows() {
  if (section > .5 && abs(section - 4.) > .5) return bodyRows();
  mat3x4 rows = skinRows(paletteIndex.x)*paletteWeight.x;
  if (paletteWeight.y>0.) rows += skinRows(paletteIndex.y)*paletteWeight.y;
  if (paletteWeight.z>0.) rows += skinRows(paletteIndex.z)*paletteWeight.z;
  if (paletteWeight.w>0.) rows += skinRows(paletteIndex.w)*paletteWeight.w;
  if (extraWeight.x>0.) rows += skinRows(extraIndex.x)*extraWeight.x;
  if (extraWeight.y>0.) rows += skinRows(extraIndex.y)*extraWeight.y;
  if (extraWeight.z>0.) rows += skinRows(extraIndex.z)*extraWeight.z;
  if (extraWeight.w>0.) rows += skinRows(extraIndex.w)*extraWeight.w;
  return rows;
}
`
var Pn = `varying vec2 vRelic;
`,
  Ie = {
    key: 'solo.relics',
    vertexHeader: Pn,
    vertex: 'vRelic=uv;',
    header: Pn,
    surface: `{
    vec2 p=vRelic;
    vec2 pixel=max(fwidth(p),vec2(.0001));
    float etch=1.-smoothstep(.006,.029,pixel.x+pixel.y);
    float rim=1.-clamp(abs(dot(normalize(vViewPosition),nonPerturbedNormal)),0.,1.);
    float activeLight=surface.z>1.5 ? 1. : .36;
    if(tag>4.5 && tag<8.5){
      normal=nonPerturbedNormal;
      vec3 velvet=vec3(.022,.009,.061);
      vec3 orchid=vec3(.60,.09,1.88);
      vec3 moon=vec3(1.73,1.28,3.18);
      float gleam=smoothstep(.78,1.,cos(17.*p.x-3.15*fireTime));
      vec2 ray=abs(p-vec2(.059,.088))/vec2(.028,.049);
      float star=1.-smoothstep(.63,1.1,max(ray.x,ray.y)+min(ray.x,ray.y)*3.4);
      vec2 knot=abs(fract(p*vec2(14.,25.)+.5)-.5);
      float thread=etch*(1.-smoothstep(.03,.13,abs(knot.x+knot.y-.47)));
      metalnessFactor=.68;
      roughnessFactor=.28-.07*gleam;
      if(tag>7.5){
        float glow=.86+.14*cos(fireTime*2.8+11.*p.x);
        diffuseColor.rgb=vec3(.36,.13,.79);
        totalEmissiveRadiance+=activeLight*(orchid*glow+moon*(star+gleam*.56+rim*.46));
      }else{
        vec3 alloy=tag<5.5 ? velvet : tag<6.5 ? vec3(.93,.49,.13) : vec3(.53,.45,.79);
        diffuseColor.rgb=mix(alloy,vec3(.99,.72,.4),thread*.66);
        totalEmissiveRadiance+=activeLight*(orchid*(rim*.36+thread*.22)+moon*(gleam*.19+star));
      }
    }else if(tag>.5 && tag<3.5){
      normal=nonPerturbedNormal;
      vec3 ink=vec3(.012,.014,.026);
      vec3 gilt=vec3(.94,.49,.12);
      float heat=surface.z>1.5 ? .35 : 1.;
      float gleam=pow(max(0.,cos(5.1*p.x-2.1*fireTime)),36.);
      if(tag<1.5){
        float detail=1.-smoothstep(.06,.5,pixel.y);
        float fold=.011*sin(42.*p.x)+.007*sin(94.*p.x);
        float edge=smoothstep(.26+fold,.31+fold,p.y);
        float ridge=1.-smoothstep(.01,.04,p.y);
        float seam=detail*(1.-smoothstep(.004,.013+pixel.y*.4,abs(p.y-.195)));
        float bright=max(ridge*.57,edge);
        vec3 steel=mix(vec3(.04,.055,.095),vec3(.27,.31,.38),smoothstep(.02,.25,p.y));
        diffuseColor.rgb=mix(mix(steel,vec3(.79,.88,1.),bright),gilt,seam);
        metalnessFactor=.82;
        roughnessFactor=.31-.095*bright;
        vec3 silver=vec3(.8,.91,1.)*(.045+.56*bright+.27*rim);
        totalEmissiveRadiance+=heat*(silver+vec3(1.3,.145,.019)*seam+gleam*(.35+bright)*vec3(1.6,.94,.47));
      }else if(tag<2.5){
        diffuseColor.rgb=mix(ink,gilt,p.y);
        metalnessFactor=.8;
        roughnessFactor=.28;
        totalEmissiveRadiance+=gilt*p.y*(.15+.36*rim+.21*gleam);
      }else{
        float red=1.-smoothstep(.054,.061,abs(p.x+.126));
        vec3 silk=mix(ink,vec3(.53,.008,.021),red);
        diffuseColor.rgb=mix(silk,vec3(.89,.79,.6),p.y);
        metalnessFactor=.06;
        roughnessFactor=.64;
        totalEmissiveRadiance+=diffuseColor.rgb*(.23+.12*rim);
      }
    }
  }`,
  }
var he = Object.freeze({
    bare: -2,
    hybrid: -1,
    solo: 0,
    pair: 1,
    nodachi: 2,
    gunner: 3,
  }),
  In = -2,
  Io = `
uniform highp sampler2D poseMap;
attribute vec4 paletteIndex;
attribute vec4 paletteWeight;
attribute float section;
attribute vec4 pulse;
varying vec4 surface;

mat3x4 boneRows(float index) {
  ivec2 texel = ivec2(int(index) * 3, gl_InstanceID);
  return mat3x4(
    texelFetch(poseMap,texel,0),
    texelFetch(poseMap,texel + ivec2(1,0),0),
    texelFetch(poseMap,texel + ivec2(2,0),0)
  );
}
bool bladeSection(){return section>.5 && section<3.5;}
bool casterSection(){return section>4.5 && section<8.5;}
bool inactiveProp(){
  if(pulse.w==${he.nodachi}.0)return bladeSection();
  if(pulse.w==${he.gunner}.0)return casterSection();
  return (pulse.z>1.5 || pulse.z<${In}.0) ? bladeSection() : casterSection();
}
mat3x4 bodyRows(){
  if(pulse.w>.5 && inactiveProp())return boneRows(paletteIndex.y);
  mat3x4 rows=boneRows(paletteIndex.x)*paletteWeight.x;
  if(paletteWeight.y>0.0)rows+=boneRows(paletteIndex.y)*paletteWeight.y;
  if(paletteWeight.z>0.0)rows+=boneRows(paletteIndex.z)*paletteWeight.z;
  if(paletteWeight.w>0.0)rows+=boneRows(paletteIndex.w)*paletteWeight.w;
  return rows;
}
`,
  To = `
bool heldSection=bladeSection() || casterSection();
bool hidden=(pulse.w==0.0 && section>8.5) || (pulse.w<.5 && inactiveProp())
  || (pulse.w>1.5 && heldSection && !inactiveProp())
  || (pulse.w==${he.bare}.0 && (heldSection || section>8.5));
transformed=hidden ? vec3(0.0) : vec4(transformed,1.0)*jointRows;
`,
  Tn = (t) => `
if(${t}<.995) {
  float threshold=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
  if(threshold>${t})discard;
}
#include <alphatest_fragment>
`
function Kr(t, n) {
  let e = t.onBeforeCompile,
    o = t.customProgramCacheKey()
  ;((t.customProgramCacheKey = () => o + '.obstruction'),
    (t.onBeforeCompile = (r, i) => {
      ;(e.call(t, r, i),
        (r.uniforms.viewOpacity = n),
        (r.fragmentShader =
          `uniform float viewOpacity;
` + r.fragmentShader.replace('#include <alphatest_fragment>', Tn('viewOpacity'))))
    }))
}
var Bn = `
float tag=surface.w;
if(tag>8.5) {
  normal=nonPerturbedNormal;
  metalnessFactor=tag<9.5 ? .1 : .7;
  roughnessFactor=tag<9.5 ? .53 : .27;
  diffuseColor.rgb=tag<9.5 ? vec3(.018,.026,.042) : vec3(.98,.5,.09);
  if(tag>10.5)totalEmissiveRadiance+=tag<11.5 ? vec3(3.9,1.5,.2) : vec3(.05,1.9,3.6);
}
`,
  Bo = {
    ...Ie,
    surface: Bn + Ie.surface,
  },
  Ro =
    Bn +
    `else if(tag>4.5) {
  normal=nonPerturbedNormal;
  metalnessFactor=.72;
  roughnessFactor=.27;
  diffuseColor.rgb=tag<5.5 ? vec3(.023,.04,.083) : tag<6.5 ? vec3(.95,.45,.077) : vec3(.5,.76,.97);
  if(tag>7.5) {
    totalEmissiveRadiance+=vec3(.05,2.24,4.95)*(surface.z>1.5 ? 1.0+.15*sin(5.9*fireTime) : .48);
  }
} else if(tag>.5 && tag<=3.5) {
  if(tag<1.5) {
    diffuseColor.rgb=vec3(.84,.85,.88);
    totalEmissiveRadiance+=surface.z>1.5 ? vec3(1.54,.64,.095) : vec3(3.65,1.86,.4);
  } else {
    diffuseColor.rgb=tag<2.5 ? vec3(.64,.28,.039) : vec3(.026,.019,.014);
  }
}
`,
  Uo = `
vec3 pigment=diffuseColor.rgb;
float glow=smoothstep(.47,.82,(pigment.r-min(pigment.g,pigment.b))/max(.001,pigment.r))*smoothstep(.035,.36,pigment.r);
totalEmissiveRadiance+=glow*vec3(1.0,.058+min(.6,pigment.g*.69),.008)*(3.8+.49*sin(fireTime*4.0+vViewPosition.y*5.0));
diffuseColor.rgb*=1.18;
`,
  Eo = (t) => `
float contour=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float rim=pow(contour,2.3);
outgoingLight+=vec3(.28,.5,.86)*rim*max(.0,dot(normal,normalize(vec3(-.84,.67,.34))));
outgoingLight+=vec3(.84,.26,.058)*rim*max(.0,dot(normal,normalize(vec3(.94,.37,.1))));
outgoingLight+=${t}*vec3(1.93,.76,.23)*(.34+.85*contour);
`,
  Rn = `
float contour=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float flare=pow(contour,1.65);
outgoingLight=surface.z>1.5 ? vec3(.02,.46,1.21)+vec3(.69,3.9,5.35)*flare : vec3(1.13,.3,.025)+vec3(6.0,3.4,.74)*flare;
diffuseColor.a=clamp(surface.y*(.58+.82*flare),0.0,1.0);
`,
  Go =
    Rn +
    `
if(surface.z<=${In}.0) {
  float facet=smoothstep(-.47,.94,dot(normal,normalize(vec3(-.54,.73,.41))));
  float contact=clamp(surface.x*1.8,0.,1.);
  vec3 bronze=mix(vec3(.37,.067,.009),vec3(1.66,.52,.084),facet);
  vec3 heat=vec3(2.36,.92,.21)+vec3(2.15,2.63,1.57)*flare;
  outgoingLight=bronze+vec3(5.74,3.19,.65)*flare+contact*heat;
}
`,
  Co = `
float edge=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float rim=pow(edge,1.75);
bool pistol=surface.z>1.5;
vec3 accent=pistol ? vec3(.014,.48,1.) : vec3(1.,.33,.027);
vec3 halo=pistol ? vec3(.29,2.24,3.4) : vec3(4.6,2.05,.32);
float light=clamp(dot(outgoingLight,vec3(.2126,.7152,.0722)),0.0,1.0);
float facet=max(0.,dot(normal,normalize(vec3(.32,.81,.49))));
bool edgeMetal=pistol ? surface.w>7.5 : surface.w>.5 && surface.w<1.5;
outgoingLight=accent*(.16+1.1*light+.4*facet)+halo*rim;
if(edgeMetal)outgoingLight+=halo*1.46;
`,
  Lo = {
    echo: Rn,
    previewEcho: Go,
    wraith: Co,
  }
function Un(t, n, e, o, r, i, a, c) {
  let s = i && n !== 'depth'
  return (
    (t.customProgramCacheKey = () => 'duskward.' + (r?.key ?? n) + (c ? '.enamel' : i ? '.mannequin' : '')),
    (t.onBeforeCompile = (l) => {
      ;((l.uniforms.poseMap = {
        value: e,
      }),
        c &&
          (l.uniforms.skinMap = {
            value: c,
          }),
        a &&
          (l.uniforms.shellAtlas = {
            value: a,
          }),
        (l.uniforms.fireTime = o),
        r && Object.assign(l.uniforms, r.uniforms))
      let p = r?.drape
      if (
        (p && Object.assign(l.uniforms, p.uniforms),
        (l.vertexShader =
          (r?.vertexHeader ?? '') +
          (p?.vertexHeader ?? '') +
          Io +
          (c ? Fn : '') +
          (i
            ? `attribute vec2 bootPlant;
`
            : '') +
          (a
            ? `varying vec2 shellUV;
`
            : s
              ? `attribute float ivory; varying float vIvory;
`
              : '') +
          l.vertexShader
            .replace(
              '#include <skinbase_vertex>',
              `mat3x4 jointRows=${c ? 'mannequinRows' : 'bodyRows'}(); surface=vec4(pulse.xyz,section);` +
                (i ? Mn(!!c) : '') +
                (a ? 'shellUV=vec2(uv.x,(uv.y+step(3.5,section))*.5);' : s ? 'vIvory=ivory;' : '') +
                (r?.vertex ?? ''),
            )
            .replace(
              '#include <skinnormal_vertex>',
              'objectNormal=normalize(vec4(objectNormal,0.0)*jointRows);',
            )
            .replace('#include <skinning_vertex>', To + (p?.afterSkin ?? ''))),
        (n === 'hero' || n === 'depth' || n === 'wraith') &&
          (l.fragmentShader = l.fragmentShader.replace('#include <alphatest_fragment>', Tn('surface.y'))),
        n === 'depth')
      ) {
        l.fragmentShader =
          `varying vec4 surface;
` + l.fragmentShader
        return
      }
      l.fragmentShader =
        `varying vec4 surface;
uniform float fireTime;
` +
        (a
          ? `uniform sampler2D shellAtlas; varying vec2 shellUV;
`
          : s
            ? `varying float vIvory;
`
            : '') +
        (r?.header ?? '') +
        l.fragmentShader
          .replace(
            '#include <emissivemap_fragment>',
            (r?.surface ?? (n === 'boss' ? Uo : Ro)) + (s ? Vn(a) : ''),
          )
          .replace(
            '#include <opaque_fragment>',
            (Lo[n] ?? Eo('surface.x')) +
              `
#include <opaque_fragment>`,
          )
    }),
    t
  )
}
function Jr(t, n, e, o, r, i, a, c) {
  let s = t === 'boss',
    l = t === 'echo' || t === 'previewEcho',
    p = new Yt({
      map: n?.albedo ?? null,
      normalMap: n?.normal ?? null,
      normalScale: new ae(0.61, -0.61),
      metalness: s ? 0.38 : 0.075,
      roughness: s ? 0.4 : 0.57,
      transparent: l,
      depthWrite: !l,
      blending: l ? se : Ze,
    })
  return Un(p, t, e, o, r ?? (t === 'hero' ? Bo : void 0), i, a, c)
}
function ti(t, n, e, o) {
  let r = n && {
    key: n.key + '.depth',
    drape: n,
  }
  return Un(
    new gn({
      depthPacking: an,
    }),
    'depth',
    t,
    {
      value: 0,
    },
    r,
    e,
    void 0,
    o,
  )
}
var ue = 0.015,
  qo = 0.045,
  Wo = 0.04
function En(t, n, e) {
  let o = (a) => t.find((c) => c.bone === n[a]?.[0] * 8),
    r = n['foot_' + e],
    i = new d().fromArray(n['ball_' + e], 1).sub(new d().fromArray(r, 1))
  return {
    thigh: o('thigh_' + e),
    calf: o('calf_' + e),
    ankle: o('foot_' + e),
    ball: o('ball_' + e),
    twist: e === 'l' ? o('thigh_twist_02_l') : null,
    toe: i,
    heel: r[2],
  }
}
function Gn(t, n = ct) {
  let e = En(t, n, 'l'),
    o = En(t, n, 'r'),
    r = new d(),
    i = new d(),
    a = new d(),
    c = new d(),
    s = new d(),
    l = new d(),
    p = new d(),
    f = new d(),
    u = new d(),
    m = new H(),
    h = new H()
  function g(F, B, A) {
    let q = A + F.ankle.bone,
      j = B[A + F.ankle.marker + 1],
      L = f.copy(F.toe).applyQuaternion(m.fromArray(B, q)).y * B[q + 7]
    return j + Math.min(-F.heel, L - Wo)
  }
  function x(F, B, A, q) {
    let j = q + B.bone
    ;(F.copy(B.center)
      .applyQuaternion(m.fromArray(A, j))
      .multiplyScalar(-A[j + 7]),
      F.add(f.fromArray(A, j + 4)))
  }
  function k(F, B, A, q, j) {
    let L = A + F.bone
    ;(m.fromArray(B, L).premultiply(h).normalize().toArray(B, L),
      f
        .fromArray(B, L + 4)
        .sub(q)
        .applyQuaternion(h)
        .add(j)
        .toArray(B, L + 4))
  }
  function w(F, B) {
    if (p.y + l.y * F < B) {
      ;(f.set(0, 1, 0).projectOnPlane(s).normalize(), u.crossVectors(s, f))
      let A = u.dot(l)
      if (f.y > 1e-6 && Math.abs(A) > 1e-6) {
        let q = C.clamp((B - p.y) / (F * f.y), -1, 1)
        l.copy(f)
          .multiplyScalar(q)
          .addScaledVector(u, Math.sign(A) * Math.sqrt(1 - q * q))
      }
    }
    p.addScaledVector(l, F)
  }
  function b(F, B, A, q, j = 0, L = 0) {
    ;(x(r, F.thigh, B, A), x(i, F.calf, B, A), a.fromArray(B, A + F.ankle.marker), (c.copy(a).y += q))
    let Z = i.distanceToSquared(r),
      rt = i.distanceToSquared(a)
    if (j || L) {
      let it = Math.sqrt(Z) + Math.sqrt(rt),
        J = Math.sqrt(Math.max(0, it * it - (c.y - r.y) ** 2))
      f.set(a.x - r.x, 0, a.z - r.z)
      let et = Math.min(J * 0.9999, Math.max(f.length(), J * 0.98))
      ;((f.x += j),
        (f.z += L),
        f.clampLength(0, et),
        (c.x = r.x + f.x),
        (c.z = r.z + f.z),
        (j = c.x - a.x),
        (L = c.z - a.z))
    }
    ;(s.subVectors(a, r).normalize(), l.subVectors(i, r).projectOnPlane(s), s.subVectors(c, r))
    let X = s.length()
    if (X < 1e-6 || (s.multiplyScalar(1 / X), l.projectOnPlane(s), l.lengthSq() < 1e-10)) return
    l.normalize()
    let tt = (Z - rt + X * X) / (2 * X)
    tt * tt >= Z ||
      (p.copy(r).addScaledVector(s, tt),
      w(Math.sqrt(Z - tt * tt), Math.min(qo, i.y + q)),
      h.setFromUnitVectors(f.subVectors(i, r).normalize(), u.subVectors(p, r).normalize()),
      k(F.thigh, B, A, r, r),
      F.twist && k(F.twist, B, A, r, r),
      h.setFromUnitVectors(f.subVectors(a, i).normalize(), u.subVectors(c, p).normalize()),
      k(F.calf, B, A, i, p),
      F.calf.marker >= 0 && p.toArray(B, A + F.calf.marker),
      f.set(j, q, L),
      v(B, A + F.ankle.bone + 4),
      v(B, A + F.ball.bone + 4),
      v(B, A + F.ankle.marker))
  }
  function v(F, B) {
    ;((F[B] += f.x), (F[B + 1] += f.y), (F[B + 2] += f.z))
  }
  function y() {
    return {
      samples: Array.from(
        {
          length: 26,
        },
        () => ({}),
      ),
      cursor: 0,
      count: 0,
      clock: 0,
    }
  }
  function M(F, B, A, q, j) {
    let L = 0.2 + 3.35 * C.smoothstep(q, 0.09, 0.14)
    F.clock += j
    for (let Z = F.count; Z > 0; Z--) {
      let rt = F.samples,
        X = rt[(F.cursor + rt.length - Z) % rt.length],
        tt = F.clock - X.time
      if (tt > 0.16 || (Z > 1 && (q > 0.11 || X.y > 0.11))) continue
      let it = (B - X.x) * 0.5,
        J = (A - X.z) * 0.5,
        et = Math.hypot(it, J) + tt * L
      ;((u.x += it - X.dx), (u.z += J - X.dz), u.clampLength(0, et), (u.x += X.dx - it), (u.z += X.dz - J))
    }
  }
  let z = [e, o]
  function U(F, B, A, q, j = 0, L = 0) {
    b(z[A], F, B, q, j, L)
  }
  let T = new H(),
    R = new H(),
    V = new d(),
    S = new d(0, 1, 0),
    I = new d(),
    E = new H(),
    G = 0.15
  function W(F, B, A, q) {
    let { current: j, from: L, fade: Z, push: rt, turning: X } = F,
      tt = B.displayYaw ?? B.yaw
    ;(I.set(F.x - B.x, 0, F.z - B.z).applyAxisAngle(S, -tt), R.setFromAxisAngle(S, F.yaw - tt))
    let it = e.ankle.marker,
      J = o.ankle.marker,
      et = L[it + 1] > L[J + 1] ? e : o,
      lt = L[it + 2] > L[J + 2] ? e : o,
      Q = C.clamp(0.13 + L[lt.ankle.marker + 2] * 0.58, 0.1, 0.42)
    if (X) {
      F.turnAge += q
      let _ = B.yaw - tt,
        O = Math.atan2(Math.sin(_), Math.cos(_))
      E.setFromAxisAngle(S, C.clamp(O, -0.32, 0.32))
    }
    for (let _ of z) {
      let O = Z
      X
        ? (O = F.swingLeft === (_ === e) ? F.turnAge / G : 0)
        : rt && _ === lt
          ? (O = (Z - Q) / (1 - Q))
          : !rt && !F.entry && (O = _ === et ? Z / 0.45 : (Z - 0.45) / 0.55)
      let $ = C.clamp(O, 0, 1),
        nt = C.smoothstep($, 0, 1),
        { marker: N, bone: at } = _.ankle
      ;(V.fromArray(L, N).applyQuaternion(R).add(I),
        u.fromArray(L, A + N),
        m.fromArray(L, A + at),
        X && (u.applyQuaternion(E), m.premultiply(E)))
      let P = rt ? 0.105 : 0.16 * C.smoothstep(V.distanceTo(u), 0.05, 0.42)
      ;(V.lerp(u, nt),
        (V.y += P * 4 * $ * (1 - $)),
        a.fromArray(j, N),
        T.fromArray(L, at).premultiply(R).slerp(m, nt),
        h.copy(T).multiply(m.fromArray(j, at).conjugate()),
        k(_.ankle, j, 0, a, a),
        k(_.ball, j, 0, a, a),
        V.sub(a),
        b(_, j, 0, V.y, V.x, V.z))
    }
    X &&
      F.turnAge >= G &&
      (L.set(j), (F.x = B.x), (F.z = B.z), (F.yaw = tt), (F.swingLeft = !F.swingLeft), (F.turnAge = 0))
  }
  function D(F, B, A, q, j, L, Z, rt) {
    let X = F.current,
      tt = C.clamp(A / B.seconds, 0, 1) * B.frames,
      it = F.footClip === B && Z < 0.1
    ;((F.feet ??= z.map(y)), (F.footClip = B))
    for (let J = 0; J < z.length; J++) {
      let et = z[J],
        lt = F.feet[J],
        Q = B.footLocks[J]
      if (!Q.length) continue
      let _ = Math.min(Math.floor(tt), Q.length / 2 - 2),
        O = et.ankle.bone
      ;(f
        .copy(et.toe)
        .applyQuaternion(m.fromArray(X, O))
        .multiplyScalar(X[O + 7]),
        f.add(a.fromArray(X, et.ankle.marker)))
      let $ = q.x + f.x * j + f.z * L,
        nt = q.z + f.z * j - f.x * L,
        N = _ * 2,
        at = C.lerp(Q[N], Q[N + 2], tt - _) * 0.001,
        P = C.lerp(Q[N + 1], Q[N + 3], tt - _) * 0.001
      ;(u
        .set(at * j + P * L, 0, P * j - at * L)
        .clampLength(0, 0.54)
        .multiplyScalar(rt),
        it || (lt.count = 0),
        M(lt, $, nt, f.y, Z),
        u.clampLength(0, 0.54 * rt))
      let st = (lt.cursor + lt.samples.length - 1) % lt.samples.length,
        ut = it && Z === 0,
        pt = lt.samples[ut ? st : lt.cursor]
      ;((pt.x = $), (pt.z = nt), (pt.y = f.y), (pt.time = lt.clock))
      let yt = et.ankle.marker,
        ne = X[yt],
        ve = X[yt + 2]
      u.lengthSq() > 1e-8 && b(et, X, 0, 0, u.x * j - u.z * L, u.z * j + u.x * L)
      let Gt = X[yt] - ne,
        zt = X[yt + 2] - ve
      ;((pt.dx = Gt * j + zt * L),
        (pt.dz = zt * j - Gt * L),
        !ut &&
          ((lt.count = Math.min(lt.count + 1, lt.samples.length)),
          (lt.cursor = (lt.cursor + 1) % lt.samples.length)))
    }
  }
  function K(F, B, A, q, j, L, Z, rt) {
    let X = g(F, B, A)
    if (X >= -ue) return
    let tt = g(F, q, j),
      it = g(F, L, Z),
      J = tt + (it - tt) * rt,
      et = Math.min(0, J) - X
    if (et <= ue) return
    let lt = Math.min(-X, J) - X
    b(F, B, A, lt * C.smoothstep(et, ue, 2 * ue))
  }
  function Y(F, B, A, q, j, L, Z) {
    ;(K(e, F, B, A, q, j, L, Z), K(o, F, B, A, q, j, L, Z))
  }
  return {
    groundFeet: Y,
    anchorFeet: D,
    step: W,
    adjustFoot: U,
  }
}
var gt = {
  right: {
    center: [0.045, 0.958, 0.487],
    axis: [0.598, 0.484, 0.638],
  },
  left: {
    center: [0.022, 0.959, -0.492],
    axis: [0.499, 0.41, -0.764],
  },
}
function me({ centers: t, keys: n, count: e, bind: o, grip: r }) {
  let i = (e - 1) * 8,
    a = e * 8 + n.indexOf('tip') * 3,
    c = e * 8 + n.indexOf('base') * 3,
    s = new d().fromArray(t, (e - 1) * 3),
    l = new d().fromArray(r.shaft),
    p = r.tip && new d().fromArray(r.tip).sub(s),
    f = U(o.hand_l[0], r.left),
    u = U(o.hand_r[0], r.right),
    m = T(),
    h = T(),
    g = new d(),
    x = new d(),
    k = new d(),
    w = new d(),
    b = new H(),
    v = new H(),
    y = new H(),
    M = new d(),
    z = new d()
  function U(V, S) {
    let I = new d().fromArray(S).sub(new d().fromArray(t, V * 3))
    return (E, G, W) => {
      let D = W + V * 8
      return E.copy(I)
        .multiplyScalar(G[D + 7])
        .applyQuaternion(v.fromArray(G, D))
        .add(M.fromArray(G, D + 4))
    }
  }
  function T() {
    return {
      right: new d(),
      left: new d(),
      tip: new d(),
      base: new d(),
    }
  }
  function R(V, S, I) {
    let E = I + i
    return (
      y.fromArray(S, E).conjugate(),
      z.fromArray(S, E + 4),
      u(V.right, S, I).sub(z).applyQuaternion(y),
      f(V.left, S, I).sub(z).applyQuaternion(y),
      V.tip
        .fromArray(S, I + a)
        .sub(z)
        .applyQuaternion(y),
      V.base
        .fromArray(S, I + c)
        .sub(z)
        .applyQuaternion(y),
      M.copy(V.left)
        .addScaledVector(s, S[E + 7])
        .addScaledVector(l, -S[E + 7]),
      Math.hypot(M.x, M.z)
    )
  }
  return (V, S, I, E, G, W, D, K = !0, Y) => {
    let F = Math.max(R(m, I, E), R(h, G, W))
    if ((u(w, V, S), b.fromArray(V, S + i), m.right.lerp(h.right, D), K && F < 0.23)) {
      ;(x.copy(m.left).lerp(h.left, D).sub(m.right).applyQuaternion(b), f(g, V, S).sub(w))
      let B = Math.min(g.length(), x.length()),
        A = C.smoothstep(B, 0.09, 0.27) * (1 - C.smoothstep(F, 0.04, 0.23))
      ;(v.setFromUnitVectors(x.normalize(), g.normalize()),
        y.identity().slerp(v, A),
        b.premultiply(y).toArray(V, S + i))
    }
    if (Y != null && p) {
      x.copy(p)
        .multiplyScalar(V[S + i + 7])
        .sub(m.right)
        .applyQuaternion(b)
      let B = Y - w.y
      if (x.y < B) {
        let A = Math.hypot(x.x, x.z)
        if (A > 1e-6) {
          let q = Math.asin(Math.min(1, B / x.length())) - Math.atan2(x.y, A)
          ;(g.set(-x.z / A, 0, x.x / A), b.premultiply(v.setFromAxisAngle(g, q)).toArray(V, S + i))
        }
      }
    }
    ;(k.copy(w).sub(m.right.applyQuaternion(b)),
      k.toArray(V, S + i + 4),
      m.tip
        .lerp(h.tip, D)
        .applyQuaternion(b)
        .add(k)
        .toArray(V, S + a),
      m.base
        .lerp(h.base, D)
        .applyQuaternion(b)
        .add(k)
        .toArray(V, S + c))
  }
}
function de() {
  let t = new H()
  return function (e, o, r, i, a = 0) {
    let c = e.dot(o),
      s = c < 0 ? -1 : 1
    if (i) {
      t.copy(e).conjugate().multiply(o)
      let f = t.x * i[a] + t.y * i[a + 1] + t.z * i[a + 2] + t.w * i[a + 3]
      ;(f !== 0 && Math.abs(c) < 0.99999 && (s = f < 0 ? -1 : 1),
        (i[a] = t.x * s),
        (i[a + 1] = t.y * s),
        (i[a + 2] = t.z * s),
        (i[a + 3] = t.w * s))
    }
    let l = 1 - r,
      p = r * s
    if (c * s < 0.9995) {
      let f = Math.acos(c * s)
      ;((l = Math.sin(l * f)), (p = Math.sin(p * f)))
    }
    return (e.set(e.x * l + o.x * p, e.y * l + o.y * p, e.z * l + o.z * p, e.w * l + o.w * p).normalize(), e)
  }
}
var Qo = {
    pelvis: 'hips',
    spine_05: 'chest',
    head: 'head',
    foot_l: 'leftFoot',
    foot_r: 'rightFoot',
    calf_l: 'leftKnee',
    calf_r: 'rightKnee',
  },
  Cn = ['l', 'r'].flatMap((t) => [
    ['pelvis', 'thigh_' + t],
    ['thigh_' + t, 'calf_' + t],
    ['calf_' + t, 'foot_' + t],
    ['foot_' + t, 'ball_' + t],
  ]),
  Xo = ['l', 'r'].flatMap((t) => {
    let n = [],
      e = (o, r) => n.push([o + '_' + t, r + '_' + t])
    ;(e('upperarm', 'lowerarm'), e('lowerarm', 'hand'))
    for (let o of ['upperarm', 'lowerarm']) (e(o, o + '_twist_01'), e(o, o + '_twist_02'))
    for (let o of ['index', 'middle', 'ring', 'pinky', 'thumb']) {
      let r = o === 'thumb' ? 'hand' : o + '_metacarpal'
      ;(r !== 'hand' && e('hand', r), e(r, o + '_01'), e(o + '_01', o + '_02'), e(o + '_02', o + '_03'))
    }
    return n
  })
function Ho({ count: t, hands: n, centers: e, keys: o, bind: r }) {
  if (!r && (t !== Fe.length + 2 || n?.left?.index !== ct.hand_l[0] || n?.right?.index !== ct.hand_r[0]))
    return null
  let i = r ?? ct
  return (r ? (r.index_metacarpal_l ? [...Cn, ...Xo] : Cn) : Fe).map(([c, s]) => {
    let [l, p, f, u] = i[s],
      [m] = i[c],
      h = new d(p, f, u),
      g = o.indexOf(Qo[s])
    return {
      bone: l * 8,
      parent: m * 8,
      offset: h.clone().sub(new d().fromArray(e, m * 3)),
      center: new d().fromArray(e, l * 3).sub(h),
      marker: g === -1 ? -1 : t * 8 + g * 3,
    }
  })
}
function Ln(t) {
  let { count: n, stride: e } = t,
    o = Ho(t),
    r = o && Gn(o, t.bind),
    i = t.grip && t.bind && me(t),
    a = Array.from(
      {
        length: n,
      },
      (h, g) => g,
    ).filter((h) => !o?.some(({ bone: g }) => h * 8 === g)),
    c = new H(),
    s = new H(),
    l = new H(),
    p = de(),
    f = new d(),
    u = new d()
  function m(h, g, x, k, w, b, v, y) {
    if (v === 0 || v === 1) {
      let M = v === 0 ? x : w,
        z = v === 0 ? k : b
      for (let U = 0; U < e; U++) h[g + U] = M[z + U]
      return
    }
    for (let M = n * 8; M < e; M++) h[g + M] = x[k + M] + (w[b + M] - x[k + M]) * v
    for (let M of a) {
      let z = M * 8
      ;(c.fromArray(x, k + z), s.fromArray(w, b + z), p(c, s, v, y, z / 2), c.toArray(h, g + z))
      for (let U = z + 4; U < z + 8; U++) h[g + U] = x[k + U] + (w[b + U] - x[k + U]) * v
    }
    if (o) {
      for (let M of o) {
        let { bone: z, parent: U, marker: T } = M,
          R = g + z
        ;(c.fromArray(x, k + z),
          s.fromArray(w, b + z),
          !t.bind && z === ct.pelvis[0] * 8
            ? (p(c, s, v, y, z / 2), f.fromArray(h, g + T))
            : (c.premultiply(l.fromArray(x, k + U).conjugate()),
              s.premultiply(l.fromArray(w, b + U).conjugate()),
              p(c, s, v, y, z / 2),
              l.fromArray(h, g + U),
              c.premultiply(l).normalize(),
              f
                .copy(M.offset)
                .applyQuaternion(l)
                .multiplyScalar(h[g + U + 7]),
              f.add(u.fromArray(h, g + U + 4)),
              T >= 0 && f.toArray(h, g + T)),
          c.toArray(h, R))
        let V = x[k + z + 7] + (w[b + z + 7] - x[k + z + 7]) * v
        ;((h[R + 7] = V),
          u
            .copy(M.center)
            .applyQuaternion(c)
            .multiplyScalar(V)
            .add(f)
            .toArray(h, R + 4))
      }
      ;(i?.(h, g, x, k, w, b, v), r.groundFeet(h, g, x, k, w, b, v))
    }
  }
  return {
    blend: m,
    anchorFeet: r?.anchorFeet,
    step: r?.step,
    adjustFoot: r?.adjustFoot,
  }
}
function qn({ count: t, keys: n, hands: e }) {
  if (e?.right?.index !== ct.hand_r[0] || t <= ct.spine_01[0] || !n.includes('hips')) return
  let o = ct.pelvis[0] * 8,
    r = t * 8,
    i = r + n.indexOf('hips') * 3,
    a = new H(),
    c = new H(),
    s = new d(),
    l = new d()
  function p(w, b) {
    l.fromArray(w, b).applyQuaternion(a).add(s).toArray(w, b)
  }
  function f(w, b) {
    a.fromArray(w, o).multiply(c.fromArray(b, o).conjugate()).normalize()
    let v = 1 - C.smoothstep(Math.abs(a.w), Math.cos(Math.PI / 4), Math.cos(Math.PI / 12))
    if (v) {
      ;(v < 1 && a.slerp(c.identity(), 1 - v), s.fromArray(w, i).sub(l.fromArray(b, i).applyQuaternion(a)))
      for (let y = 0; y < r; y += 8) (c.fromArray(b, y).premultiply(a).toArray(b, y), p(b, y + 4))
      for (let y = r; y < b.length; y += 3) p(b, y)
    }
  }
  let u = e.right.index * 8,
    m = r - 8,
    h = new H(),
    g = new H()
  function x(w, b) {
    return b.fromArray(w, u).conjugate().multiply(c.fromArray(w, m))
  }
  function k(w, b, v, y) {
    x(b, h).slerp(x(v, g), y).premultiply(c.fromArray(w, u)).normalize().toArray(w, m)
  }
  return {
    align: f,
    blade: k,
  }
}
function Wn(t, n, e, o, r) {
  let i = [n, e],
    a = [t.foot_l[0] * 8, t.foot_r[0] * 8],
    c = new H(),
    s = new d(),
    l = new d()
  function p(h, g, x) {
    let k = a[g]
    return l
      .fromArray(x)
      .applyQuaternion(c.fromArray(h, k))
      .multiplyScalar(h[k + 7])
      .add(s.fromArray(h, i[g]))
  }
  function f(h, { side: g, sole: x, x: k, z: w }, b, v, y, M = y) {
    if (!y) return
    let z = p(h, g, x)
    o(h, 0, g, (0.02 - z.y) * M, (b + k - z.x) * y, (v + w - z.z) * y)
  }
  function u(h, g, x) {
    let { side: k, entry: w } = g,
      { time: b } = x,
      v = C.smoothstep(b, w.start, w.plant) * (1 - C.smoothstep(b, w.release, w.end))
    if (v) {
      let y = p(h, 1 - k, w.sole),
        M = x.x + w.x - y.x,
        z = x.z + x.reach * w.fraction - y.z
      o(h, 0, 1 - k, 0, M * v, z * v)
    }
    f(h, g, x.endX, x.endZ, C.smoothstep(b, g.reach, g.land))
  }
  function m(h, g, x) {
    let { side: k, recovery: w } = g
    if (x.time < g.end) {
      let W = 1 - C.smoothstep(x.time, g.release, g.end),
        D = 1 - C.smoothstep(x.time, g.roll, g.release)
      return f(h, g, x.x, x.z, W, D)
    }
    let { start: b, plant: v, release: y, end: M, sole: z, x: U, z: T } = w
    if (x.time <= b || x.time >= M) return
    let R = p(h, k, z),
      V = x.x + U - R.x,
      S = x.z + T - R.z,
      I = C.smoothstep(x.time, y, M),
      E = C.smoothstep(x.time, b, v) * (1 - I),
      G = 0.16 * C.smoothstep(Math.hypot(V, S), 0.1, 0.6) * 4 * I * (1 - I)
    o(h, 0, k, G, V * E, S * E)
  }
  return (h, g, x) => {
    if (x.entry) return u(h, g, x)
    if (x.recovery) return m(h, g, x)
    let { side: k, sole: w, x: b, z: v } = g,
      { plant: y, orbit: M, tuck: z, load: U, yaw: T } = x,
      R = p(h, k, w),
      V = Math.cos(T),
      S = Math.sin(T),
      I = (x.x + V * b + S * v - b) * y,
      E = (x.z + V * v - S * b - v) * y,
      G = 0.35
    ;(r(h, 0, (b - R.x) * M + I * G), r(h, 1, -U), r(h, 2, (v - R.z) * M + E * G))
    let W = (0.02 - R.y) * M
    ;(o(h, 0, k, U + z + W, I * (1 - G), E * (1 - G)), o(h, 0, 1 - k, U * 0.6 + z * 0.45))
  }
}
var jo = ct.pelvis[0] * 8,
  Qn = ct.spine_01[0] * 8,
  Xn = Math.cos((30 * Math.PI) / 360),
  Te = Math.cos((120 * Math.PI) / 360)
function Oo(t, n, e) {
  let o = Math.cos(n),
    r = Math.sin(n),
    i = Math.cos(n * 0.5),
    a = Math.sin(n * 0.5),
    c = 1,
    s = c * (1 - o) - n * 0.8,
    l = -c * r
  function p(f) {
    let u = t[f + 1],
      m = t[f + 2]
    ;((t[f + 1] = u * o - m * r + s), (t[f + 2] = u * r + m * o + l))
  }
  for (let f = 0; f < e; f += 8) {
    let u = t[f],
      m = t[f + 1],
      h = t[f + 2],
      g = t[f + 3]
    ;((t[f] = i * u + a * g),
      (t[f + 1] = i * m - a * h),
      (t[f + 2] = i * h + a * m),
      (t[f + 3] = i * g - a * u),
      p(f + 4))
  }
  for (let f = e; f < t.length; f += 3) p(f)
}
function Do(t, n, e, o) {
  for (let r = 0, i = 0; r < n.length; r += 3, i += 8) {
    let a = t[i],
      c = t[i + 1],
      s = t[i + 2],
      l = t[i + 3],
      p = t[i + 7],
      f = a * a,
      u = c * c,
      m = s * s,
      h = a * c,
      g = a * s,
      x = c * s,
      k = l * a,
      w = l * c,
      b = l * s,
      v = n[r],
      y = n[r + 1],
      M = n[r + 2]
    ;((e[o] = (1 - 2 * (u + m)) * p),
      (e[o + 1] = 2 * (h - b) * p),
      (e[o + 2] = 2 * (g + w) * p),
      (e[o + 4] = 2 * (h + b) * p),
      (e[o + 5] = (1 - 2 * (f + m)) * p),
      (e[o + 6] = 2 * (x - k) * p),
      (e[o + 8] = 2 * (g - w) * p),
      (e[o + 9] = 2 * (x + k) * p),
      (e[o + 10] = (1 - 2 * (f + u)) * p))
    for (let z = 0; z < 3; z++) ((e[o + 3] = t[i + 4 + z] - e[o] * v - e[o + 1] * y - e[o + 2] * M), (o += 4))
  }
}
function Lt(t, n, e, o, r, i, a) {
  let c = o[r] * e[0] + o[r + 1] * e[1] + o[r + 2] * e[2] + o[r + 3],
    s = o[r + 4] * e[0] + o[r + 5] * e[1] + o[r + 6] * e[2] + o[r + 7],
    l = o[r + 8] * e[0] + o[r + 9] * e[1] + o[r + 10] * e[2] + o[r + 11]
  ;(t[n] ??= new d()).set(t.x + i * c + a * l, t.y + s, t.z + i * l - a * c)
}
function Yo(t, n, e, o) {
  let r = n + e * 12
  for (let { joint: i, transform: a } of o) {
    let c = n + i * 12
    for (let s = 0; s < 3; s++, c += 4) {
      let l = t[c],
        p = t[c + 1],
        f = t[c + 2]
      for (let u = 0; u < 16; u += 4) t[r++] = l * a[u] + p * a[u + 1] + f * a[u + 2]
      t[r - 1] += t[c + 3]
    }
  }
}
function Hn(t, n, e = null, o = null, r = null) {
  let { clips: i, count: a, keys: c, stride: s, hands: l, strideBones: p } = t,
    f = a + (e?.length ?? 0),
    u = new Float32Array(t.centers),
    m = new WeakMap(),
    { blend: h, anchorFeet: g, step: x, adjustFoot: k } = Ln(t),
    w = t.bind && t.footwork,
    b =
      t.bladeMarkers?.nodachi &&
      l &&
      !t.grip &&
      me({
        ...t,
        bind: ct,
        grip: {
          right: gt.right.center,
          left: gt.left.center,
          shaft: t.bladeMarkers.nodachi.base,
          tip: t.bladeMarkers.nodachi.tip,
        },
      }),
    v = !1,
    y = new Float32Array(s),
    M = i.hammer_dmg_f && new Float32Array(s * 2),
    z = a * 8,
    U = z + c.indexOf('hips') * 3,
    T = z + c.indexOf('leftFoot') * 3,
    R = z + c.indexOf('rightFoot') * 3,
    V = w && Wn(t.bind, T, R, k, j),
    S = z - 8,
    I = new d().fromArray(u, (a - 1) * 3),
    E = new H(),
    G = new d(),
    W = new d(),
    D = new H()
  function K(Q, _) {
    return G.copy(I)
      .applyQuaternion(D.fromArray(Q, _))
      .multiplyScalar(Q[_ + 7])
  }
  function Y(Q, _, O, $, nt, N, at, P = !1, st) {
    if ((h(Q, 0, O, $, O, nt, N, at), !(N === 0 || N === 1))) {
      if (v) return b(Q, 0, O, P ? nt : $, O, nt, N, !0, st)
      weaponLook(_.weapon).gripBlend &&
        (W.copy(K(O, $ + S)).lerp(K(O, nt + S), N),
        W.subVectors(K(Q, S), W),
        (Q[S + 4] += W.x),
        (Q[S + 5] += W.y),
        (Q[S + 6] += W.z))
    }
  }
  function F(Q, _, O, $) {
    $ && _.cycle && (_ = _.cycle)
    let nt = $ ? O % _.seconds : O,
      N = Math.min(1, Math.max(0, nt / _.seconds)) * _.frames,
      at = Math.min(Math.floor(N), _.frames - 1),
      P = _.offset + at * s
    ;(Y(Q, _, _.samples ?? n, P, P + s, N - at), _.poseHeight && j(Q, 1, -_.poseHeight(nt)))
  }
  let B, A
  function q(Q, _, O, $) {
    if ((B || ((B = new Float32Array(s * 2)), (A = B.subarray(s))), !Q.weight)) {
      $ && F(y, i[Q.idle], O, !0)
      return
    }
    let nt = 0
    for (let N of Q.tracks) {
      if (!N.weight) continue
      let at = i[N.clip]
      ;(nt === 0
        ? F(y, at, N.time, !0)
        : (B.set(y), F(A, at, N.time, !0), Y(y, at, B, 0, s, N.weight / (nt + N.weight))),
        (nt += N.weight))
    }
    ;(!nt || Q.weight < 0.999) &&
      (B.set(y),
      $ ? F(A, i[Q.idle], O, !0) : A.set(_),
      nt ? Y(y, i[Q.tracks[0].clip], B, 0, s, 1 - Q.weight) : y.set(A))
  }
  function j(Q, _, O) {
    for (let $ = 4 + _; $ < z; $ += 8) Q[$] += O
    for (let $ = z + _; $ < s; $ += 3) Q[$] += O
  }
  function L(Q, _ = y) {
    for (let O = 0; O < 3; O++) (j(Q, O, _[U + O] - Q[U + O]), (Q[T + O] = _[T + O]), (Q[R + O] = _[R + O]))
    for (let O of p) {
      let $ = O * 8
      for (let nt = $; nt < $ + 8; nt++) Q[nt] = _[nt]
    }
  }
  function Z(Q) {
    if (!l || z <= Qn) return L(Q)
    let _ = Math.abs(D.fromArray(Q, Qn).dot(E.fromArray(y, jo)))
    if (_ >= Xn) return L(Q)
    if (_ <= Te) return
    let O = smoothStep((_ - Te) / (Xn - Te))
    ;(h(A, 0, Q, 0, y, 0, O), L(Q, A))
  }
  let rt = qn(t),
    X,
    tt,
    it,
    J
  function et(Q, _, O) {
    if (
      (X ||
        ((X = new Float32Array(s * 3)),
        (tt = X.subarray(0, s)),
        (it = X.subarray(s, s * 2)),
        (J = X.subarray(s * 2))),
      tt.set(Q),
      F(it, _.clip, _.time, !1),
      _.airborne > 0)
    ) {
      F(J, _.airClip, _.time, !1)
      let $ = it[U + 1] - J[U + 1]
      ;(j(J, 1, $), h(it, 0, X, s, X, s * 2, _.airborne))
    }
    ;(_.planted && rt?.align(tt, it),
      h(Q, 0, X, 0, X, s, _.weight),
      v &&
        (_.planted && rt?.blade(Q, tt, it, _.weight),
        b(Q, 0, X, 0, X, s, _.weight, !0, _.planted ? O : void 0)),
      _.planted && L(Q, tt))
  }
  function lt(Q, _) {
    let O = _.age / _.duration,
      $ = _.strength * smoothStep(O / 0.19) * (1 - smoothStep((O - 0.32) / 0.68))
    ;(F(M, i.hammer_dmg_f, 0.04 + O * 0.21, !1), M.set(Q, s), h(Q, 0, M, s, M, 0, $))
  }
  // Ors supplies a complete pose from his own motion packs. Skip sampling
  // the discarded base animation but keep the same palette and world anchors.
  if (n === null && o) {
    return (actor, _dt, palette, slot) => {
      const yaw = actor.displayYaw ?? actor.yaw
      writePose(actor, palette, slot * f * 12, Math.cos(yaw), Math.sin(yaw), o(actor, null, t))
    }
  }
  return function (_, O, $, nt) {
    v = b && (_.visualWeapon ?? _.weapon) === 'nodachi' && !_.bare
    let N = _.footwork && i[_.footwork.tracks[0].clip] ? _.footwork : null,
      at = N ?? (_.stride ? i[_.stride.clip] : null),
      P = m.get(_)
    P ||
      ((P = {
        motion: r && isHero(_) ? r(i) : null,
        clip: null,
        movement: at,
        current: new Float32Array(s),
        fade: 1,
        from: new Float32Array(s * 2),
      }),
      m.set(_, P))
    let st = P.motion?.update(_, N, O),
      ut = st ?? _,
      pt = i[ut.clip]
    if (!pt) throw new Error('Unknown ' + _.side + ' animation ' + ut.clip)
    let yt = N?.full && !st?.recovering,
      ne = yt ? N : pt,
      ve = P.movement !== at && !st?.recovering
    ;((P.clip !== ne || ve || st?.restart) &&
      ((P.footClip = null),
      (P.planted = !!N && P.movement === N && (!st || P.weight > 0.9)),
      (P.fade = !P.clip || (isEcho(_) && !_.smoothEcho) ? 1 : 0),
      w &&
        ((P.push = pt === i[w.clip]),
        (P.entry = w.entries[ut.clip]),
        (P.step = P.push || P.entry || (pt === i[w.idle] && !N)),
        (P.turning = yt && P.clip !== null),
        (P.turnAge = 0),
        (P.swingLeft = _.displayYaw > P.lastYaw),
        (P.x = P.lastX),
        (P.z = P.lastZ),
        (P.yaw = P.lastYaw)),
      (P.duration = st?.duration ?? P.entry ?? (P.step ? 0.34 : _.side === 'boss' ? 0.095 : 0.066)),
      st && !P.fade && (st.serial++, (P.history ??= new Float32Array(a * 4)), P.history.fill(0)),
      (P.drawing = v && !P.hadBlade),
      (P.clip = ne),
      P.from.set(P.current)),
      (P.hadBlade = v),
      (P.movement = at),
      (P.weight = N?.weight),
      yt || F(P.current, pt, ut.time, ut.loop),
      N && (q(N, P.current, ut.time, yt), yt && P.current.set(y)))
    let Gt = _.y === 0 ? _.bladeFloor : void 0,
      zt = _.impactPose
    if (
      (zt?.from && (F(P.current, i[zt.from.base], zt.from.time, !1), et(P.current, zt.from, Gt)),
      zt?.weight && et(P.current, zt, Gt),
      _.pitch && Oo(P.current, _.pitch, z),
      _.recoil && pt === i.hammer_idle && !o?.handlesRecoil?.(_) && lt(P.current, _.recoil),
      N && !yt && N.weight > 0 && !_.fullBodyAccent
        ? Z(P.current)
        : !N && at && at !== pt && (F(y, at, _.stride.time, !0), L(P.current)),
      P.fade < 1)
    ) {
      if (((P.fade = Math.min(1, P.fade + (st?.delta ?? O) / P.duration)), st?.outgoing)) {
        let { clip: xt, time: _t } = st.outgoing
        ;((P.previous ??= P.from.subarray(0, s)), F(P.previous, i[xt], _t, !1))
      }
      ;(P.from.set(P.current, s),
        Y(P.current, pt, P.from, 0, s, smoothStep(P.fade), P.history, P.drawing, Gt),
        P.step && P.fade < 1 && x(P, _, s),
        P.planted && N?.weight > 0 && !_.fullBodyAccent && Z(P.current))
    }
    ;(P.turning && (P.from.set(P.current, s), x(P, _, s, O)),
      st &&
        ((st.fade = smoothStep(P.fade)), (st.blendPoses = P.fade < 1 ? P.from : null), (_.motionPose = st)))
    let jt = nt * f * 12,
      be = _.displayYaw ?? _.yaw
    w && ((P.lastX = _.x), (P.lastZ = _.z), (P.lastYaw = be))
    let St = Math.cos(be),
      Vt = Math.sin(be),
      _e = st?.outgoing && P.fade < 1 ? st.outgoing : ut,
      oe = i[_e.clip],
      De = (_e === ut ? smoothStep(P.fade) : 1 - smoothStep(P.fade)) * (1 - (N?.weight ?? 0))
    ;(oe.footLocks && De > 0 && !_.motionState?.aerial && _.y <= 0.001
      ? g(P, oe, _e.time, _, St, Vt, st?.delta ?? O, De)
      : (P.footClip = null),
      oe.pivot && _.pivotStep && V(P.current, oe.pivot, _.pivotStep))
    writePose(_, $, jt, St, Vt, o?.(_, P.current, t) ?? P.current)
  }
  function writePose(_, $, jt, St, Vt, re) {
    ;(Do(re, u, $, jt), e && _.secondary && Yo($, jt, a, e))
    let ke = z
    for (let xt of c) {
      let _t = re[ke++],
        mo = re[ke++],
        Ye = re[ke++]
      ;(_[xt]?.isVector3 || (_[xt] = new d()),
        _[xt].set(_.x + St * _t + Vt * Ye, _.y + mo, _.z + St * Ye - Vt * _t))
    }
    let Me = _.visualWeapon ?? _.weapon
    if (weaponLook(Me).twinHands) {
      let xt = jt + l.left.index * 12,
        _t = jt + l.right.index * 12
      ;(Lt(_, 'leftHand', l.left.wrist, $, xt, St, Vt),
        Lt(_, 'rightHand', l.right.wrist, $, _t, St, Vt),
        Lt(_, 'leftTip', l.left.tip, $, xt, St, Vt),
        Lt(_, 'rightTip', l.right.tip, $, _t, St, Vt),
        _.tip.copy(_.rightTip),
        _.base.copy(_.rightHand))
    } else if (t.bladeMarkers?.[Me]) {
      let xt = t.bladeMarkers[Me],
        _t = jt + (a - 1) * 12
      ;(Lt(_, 'base', xt.base, $, _t, St, Vt), Lt(_, 'tip', xt.tip, $, _t, St, Vt))
    }
  }
}
var $o = {
  base: [0, 0.1, 0],
  tip: [0.05, 1.23, 0],
}
function Ti(t, n) {
  return t.bladeMarkers?.[n] ?? $o
}
var jn = new d(0, 1, 0),
  No = new d(1, 1, 1)
function ht(t, n, e) {
  return t.set(
    n[e],
    n[e + 1],
    n[e + 2],
    n[e + 3],
    n[e + 4],
    n[e + 5],
    n[e + 6],
    n[e + 7],
    n[e + 8],
    n[e + 9],
    n[e + 10],
    n[e + 11],
    0,
    0,
    0,
    1,
  )
}
function Be(t) {
  let n = new d(),
    e = new d(),
    o = new H(),
    r = new H()
  function i(a, c, s = 0) {
    let { grips: l, gripStride: p, frames: f } = a,
      u = c * f,
      m = Math.min(Math.floor(u), f - 1),
      h = u - m,
      g = m * p + s,
      x = g + p
    ;(n.fromArray(l, g).lerp(e.fromArray(l, x), h),
      o.fromArray(l, g + 3).slerp(r.fromArray(l, x + 3), h),
      t?.fromArray(l, g + 7).lerp(e.fromArray(l, x + 7), h))
  }
  return {
    position: n,
    rotation: o,
    nock: t,
    read: i,
  }
}
function Kt(t, n, e) {
  let o = new d(),
    r = Be(e)
  return (i, a, c, s, l) => {
    ;(r.read(s, l, n),
      ht(i, a, (c + t.index) * 12),
      o.fromArray(t.wrist).applyMatrix4(i),
      i.compose(r.position.add(o), r.rotation, No))
  }
}
function Jt(t, n) {
  return (e, o, r) => ht(e, o, (r + t) * 12).multiply(n)
}
function Re(t) {
  let n = new H(),
    e = new d(),
    o = new d(),
    r = new d()
  return (i, a, c, s) => {
    let l = c + s * 8
    n.fromArray(a, l)
    let p = a[l + 7]
    return (
      o.fromArray(t.centers, s * 3).applyQuaternion(n),
      r.fromArray(a, l + 4).addScaledVector(o, -p),
      i.compose(r, n, e.setScalar(p))
    )
  }
}
function On(t, n, e) {
  let o = t.count - 1,
    r = Jt(o, e),
    i = Re(t),
    a = new ot(),
    c = new d(),
    s = new d()
  function l(p, f, u) {
    ;(p.setFromMatrixPosition(e).applyMatrix4(i(a, f, u, o)), p.applyMatrix4(i(a, f, u, n.index).invert()))
  }
  return (p, f, u, m, h) => {
    if ((r(p, f, u), !m?.samples)) return
    let g = h * m.frames,
      x = Math.min(Math.floor(g), m.frames - 1),
      k = m.offset + x * t.stride
    ;(l(c, m.samples, k),
      l(s, m.samples, k + t.stride),
      ht(a, f, (u + n.index) * 12),
      p.setPosition(c.lerp(s, g - x).applyMatrix4(a)))
  }
}
function Dn(t, n, e, o) {
  let r = t.hands[n],
    i = n === 'left',
    a = !i && o && new H().setFromRotationMatrix(o),
    c = new H(),
    s = new H(),
    l = new H(),
    p = de(),
    f = new Float32Array(4),
    u = r.index * 8,
    m = (t.count - 1) * 8,
    h = new d(),
    g = new ot(),
    x = new d(),
    k = new d(),
    w = new H(),
    b = e && new d(),
    v = Be(e && new d()),
    y,
    M,
    z,
    U,
    T
  return (R, V, S, I, E, G) => {
    let W = I?.motionPose
    if (!W) {
      y = null
      return
    }
    let D = i && G.gripStride
    ;((y !== I || M !== W.serial) &&
      (f.fill(0),
      (T = y === I && W.serial === M + 1),
      (U = T && (D || E !== z || U)),
      T && v.rotation.copy(w),
      U && (v.position.copy(k), v.nock?.copy(b)),
      (y = I),
      (M = W.serial),
      (z = E)),
      ht(g, V, (S + r.index) * 12),
      h.fromArray(r.wrist).applyMatrix4(g),
      R.decompose(k, w, x),
      k.sub(h),
      W.fade >= 1 && (U = !1))
    let K = a && (!G || G.gripStride),
      Y = W.blendPoses,
      F = 1 - W.fade
    if (U) {
      let A = D && W.outgoing && t.clips[W.outgoing.clip]
      ;(A?.gripStride && v.read(A, C.clamp(W.outgoing.time / A.seconds, 0, 1)),
        k.lerp(v.position, F),
        Y || w.slerp(v.rotation, F),
        e?.lerp(v.nock, F))
    }
    let B = Y && (K || U)
    ;(B &&
      (c.setFromRotationMatrix(g).normalize(),
      K && w.fromArray(Y, t.stride + m).multiply(a),
      K || D ? s.fromArray(Y, t.stride + u) : s.copy(c),
      w.premultiply(s.conjugate()),
      K && (!T || W.outgoing) ? l.fromArray(Y, m).multiply(a) : l.copy(v.rotation),
      l.premultiply(s.fromArray(Y, u).conjugate()),
      w
        .copy(p(l, w, W.fade, f))
        .premultiply(c)
        .normalize()),
      (U || B) && R.compose(h.add(k), w, x),
      b?.copy(e))
  }
}
function Yn(t, n, e) {
  let o = new ot(),
    r = new d(),
    i = new d(),
    a = new d(),
    c = new H(),
    s = new H()
  return (l, p, f) => {
    ;(t(l, p, f), n(o, p, f), r.setFromMatrixPosition(l), i.setFromMatrixPosition(o).sub(r))
    let u = i.length(),
      m = 1 - C.smoothstep(u, e ? 0.84 : 0.24, e ? 0.95 : 0.36)
    if (!m || u < 0.04) return
    ;(i.multiplyScalar((e ? 1 : -1) / u), a.copy(jn).transformDirection(l))
    let h = m * C.smoothstep(a.dot(i), 0.66, 0.9)
    h &&
      (c.setFromUnitVectors(a, i),
      s.identity().slerp(c, h),
      l.premultiply(o.makeRotationFromQuaternion(s)).setPosition(r))
  }
}
function $n(t, n, e) {
  let o = [new d(0, -0.75, -0.213), new d(0, 0.75, -0.213)],
    r = new d(),
    i = new d(),
    a = new ot()
  return (c, s, l, p) => {
    if (s && c.z < -0.22) {
      ;(e ? i.lerpVectors(e.index_02_r, e.middle_02_r, 0.5) : (n(a, l, p), i.setFromMatrixPosition(a)),
        i.applyMatrix4(a.copy(s).invert()))
      let f = i.distanceTo(c),
        u = 1 - (e ? C.smoothstep(f, 0.28, 0.39) : C.smoothstep(f, 0.16, 0.26))
      c.lerp(i, u * C.smoothstep(-c.z, 0.22, 0.37))
    }
    for (let f = 0; f < t.length; f++) {
      let u = t[f]
      ;(r.subVectors(o[f], c),
        u.position.lerpVectors(o[f], c, 0.5),
        (u.scale.y = r.length()),
        u.quaternion.setFromUnitVectors(jn, r.normalize()))
    }
  }
}
function Ue(t, n, e, o, r) {
  let i = 0
  for (let a of o.tracks) !o.weight || !a.weight || ((i += a.weight), r(t[a.clip], a.time, a.weight / i))
  ;(!i || o.weight < 0.999) && r(n, e, i ? 1 - o.weight : 1)
}
function Nn(t, n) {
  let e = new d(),
    o = new H(),
    r = new d(),
    i = Be(n === 10 ? new d() : null),
    a = new Float32Array(n * 2),
    c = {
      frames: 1,
      grips: a,
      gripStride: n,
    }
  function s(l, p, f) {
    ;(i.read(l, (p % l.seconds) / l.seconds),
      e.lerp(i.position, f),
      o.slerp(i.rotation, f),
      i.nock && r.lerp(i.nock, f))
  }
  return (l, p, f, u) => {
    if (!f?.full || u?.recovering) return l
    let m = u ? (t[f.idle] ?? l) : l
    return !f.weight && m === l
      ? l
      : (Ue(t, m, u?.time ?? p, f, s), e.toArray(a), o.toArray(a, 3), n === 10 && r.toArray(a, 7), c)
  }
}
function Kn(t, n = !1) {
  let e = t[0].index !== null,
    o = new Set(Object.keys(t[0].attributes)),
    r = new Set(Object.keys(t[0].morphAttributes)),
    i = {},
    a = {},
    c = t[0].morphTargetsRelative,
    s = new le()
  s.morphTargetsRelative = c
  let l = 0
  for (let p = 0; p < t.length; ++p) {
    let f = t[p],
      u = 0,
      m = 0
    if (e !== (f.index !== null))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.',
        ),
        null
      )
    for (let h in f.attributes) {
      if (!o.has(h))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '. All geometries must have compatible attributes; make sure "' +
              h +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        )
      ;(i[h] === void 0 && (i[h] = []), i[h].push(f.attributes[h]), u++)
    }
    if (u !== o.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. Make sure all geometries have the same number of attributes.',
        ),
        null
      )
    if (c !== f.morphTargetsRelative)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. .morphTargetsRelative must be consistent throughout all geometries.',
        ),
        null
      )
    for (let h in f.morphAttributes) {
      if (!r.has(h))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '.  .morphAttributes must be consistent throughout all geometries.',
          ),
          null
        )
      if (f.morphAttributes[h].length !== t[0].morphAttributes[h].length)
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '. All geometries must have the same number of morph targets for the "' +
              h +
              '" morph attribute.',
          ),
          null
        )
      ;(a[h] === void 0 && (a[h] = []), a[h].push(f.morphAttributes[h]), m++)
    }
    if (m !== r.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            p +
            '. Make sure all geometries have the same number of morph attributes.',
        ),
        null
      )
    if (n) {
      let h
      if (e) h = f.index.count
      else if (f.attributes.position !== void 0) h = f.attributes.position.count
      else
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              p +
              '. The geometry must have either an index or a position attribute',
          ),
          null
        )
      ;(s.addGroup(l, h, p), (l += h))
    }
  }
  if (e) {
    let p = 0,
      f = []
    for (let u = 0; u < t.length; ++u) {
      let m = t[u].index
      for (let h = 0; h < m.count; ++h) f.push(m.getX(h) + p)
      p += t[u].attributes.position.count
    }
    s.setIndex(f)
  }
  for (let p in i) {
    let f = Zn(i[p])
    if (!f)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
            p +
            ' attribute.',
        ),
        null
      )
    s.setAttribute(p, f)
  }
  for (let p in a) {
    let f = a[p][0].length
    if (f !== 0) {
      ;((s.morphAttributes = s.morphAttributes || {}), (s.morphAttributes[p] = []))
      for (let u = 0; u < f; ++u) {
        let m = []
        for (let g = 0; g < a[p].length; ++g) m.push(a[p][g][u])
        let h = Zn(m)
        if (!h)
          return (
            console.error(
              'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
                p +
                ' morphAttribute.',
            ),
            null
          )
        s.morphAttributes[p].push(h)
      }
    }
  }
  return s
}
function Zn(t) {
  let n,
    e,
    o,
    r = -1,
    i = 0
  for (let l = 0; l < t.length; ++l) {
    let p = t[l]
    if ((n === void 0 && (n = p.array.constructor), n !== p.array.constructor))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.',
        ),
        null
      )
    if ((e === void 0 && (e = p.itemSize), e !== p.itemSize))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.',
        ),
        null
      )
    if ((o === void 0 && (o = p.normalized), o !== p.normalized))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.',
        ),
        null
      )
    if ((r === -1 && (r = p.gpuType), r !== p.gpuType))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.',
        ),
        null
      )
    i += p.count * e
  }
  let a = new n(i),
    c = new It(a, e, o),
    s = 0
  for (let l = 0; l < t.length; ++l) {
    let p = t[l]
    if (p.isInterleavedBufferAttribute) {
      let f = s / e
      for (let u = 0, m = p.count; u < m; u++)
        for (let h = 0; h < e; h++) {
          let g = p.getComponent(u, h)
          c.setComponent(u + f, h, g)
        }
    } else a.set(p.array, s)
    s += p.count * e
  }
  return (r !== void 0 && (c.gpuType = r), c)
}
function Gi(t, n) {
  if (n === rn)
    return (
      console.warn('THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.'),
      t
    )
  if (n === ze || n === sn) {
    let e = t.getIndex()
    if (e === null) {
      let i = [],
        a = t.getAttribute('position')
      if (a !== void 0) {
        for (let c = 0; c < a.count; c++) i.push(c)
        ;(t.setIndex(i), (e = t.getIndex()))
      } else
        return (
          console.error(
            'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.',
          ),
          t
        )
    }
    let o = e.count - 2,
      r = []
    if (n === ze) for (let i = 1; i <= o; i++) (r.push(e.getX(0)), r.push(e.getX(i)), r.push(e.getX(i + 1)))
    else
      for (let i = 0; i < o; i++)
        i % 2 === 0
          ? (r.push(e.getX(i)), r.push(e.getX(i + 1)), r.push(e.getX(i + 2)))
          : (r.push(e.getX(i + 2)), r.push(e.getX(i + 1)), r.push(e.getX(i)))
    return (
      r.length / 3 !== o &&
        console.error(
          'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.',
        ),
      t.setIndex(r),
      t.clearGroups(),
      t
    )
  } else return (console.error('THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:', n), t)
}
var Wt = 0.0155,
  ge = new d(0, 1, 0),
  Zo = new d(1, 1, 1)
function Jn(t, n, e) {
  let o = t.elements
  for (let r = 0; r < 3; r++)
    ((n[e++] = o[r]), (n[e++] = o[r + 4]), (n[e++] = o[r + 8]), (n[e++] = o[r + 12]))
}
function to(t, n, e, o) {
  let r = t.hands[n],
    i = new d().fromArray(gt[n].center),
    a = new d().fromArray(gt[n].axis).normalize(),
    c = t.gripPose[n].map(([V, S]) => ({
      index: V,
      relative: new ot().fromArray(S),
    })),
    s = new ot(),
    l = new ot(),
    p = new ot(),
    f = new d(),
    u = new d(),
    m = new d(),
    h = new d(),
    g = new d(),
    x = new d(),
    k = new d(),
    w = new d(),
    b = new H(),
    v = new H(),
    y = new H(),
    M = new H(),
    z
  function U(V, S, I, E, G) {
    ;(ht(s, V, (S + r.index) * 12), f.fromArray(r.wrist).applyMatrix4(s), m.copy(a).transformDirection(s))
    let W = m.dot(E),
      D = W < 0 ? -1 : 1,
      K = C.smoothstep(Math.abs(W), 0.25, 0.59)
    if (!K) return 0
    ;(m.multiplyScalar(D), b.setFromUnitVectors(m, E), u.copy(i).applyMatrix4(s).sub(f).applyQuaternion(b))
    let Y = h.subVectors(f, I).dot(E)
    ;((z = C.clamp(Y, e + (D > 0 ? 0.045 : 0.1), o - (D > 0 ? 0.1 : 0.045))),
      h.copy(I).addScaledVector(E, z).sub(f),
      x.copy(h).addScaledVector(E, Y - z))
    let F = Math.max(u.distanceTo(x), Math.abs(Y - z)),
      B = K * (1 - C.smoothstep(F, G, G + 0.05))
    if (!B) return 0
    let A = Math.atan2(g.crossVectors(u, x).dot(E), u.dot(x))
    return (
      v.setFromAxisAngle(E, C.clamp(A, -0.45, 0.45)),
      u.applyQuaternion(v),
      g.subVectors(u, h),
      v.multiply(b),
      B
    )
  }
  function T(V, S, I) {
    ;(v.premultiply(V), u.applyQuaternion(V), h.copy(S).addScaledVector(I, z), g.addVectors(f, u).sub(h))
  }
  function R(V, S, I, E = 0) {
    if ((E && (I *= 1 - E * C.smoothstep(g.length(), 0.026, 0.055)), !!I)) {
      ;(y.identity().slerp(v, I),
        s.premultiply(l.makeRotationFromQuaternion(y)),
        w.fromArray(r.wrist).applyMatrix4(s),
        w.subVectors(f, w),
        E && w.addScaledVector(g, -I * E),
        w.add(k.setFromMatrixPosition(s)),
        s.setPosition(w),
        Jn(s, V, (S + r.index) * 12))
      for (let { index: G, relative: W } of c) {
        let D = (S + G) * 12
        ;(l.multiplyMatrices(s, W),
          I < 1 &&
            (ht(p, V, D),
            w.setFromMatrixPosition(p).lerp(k.setFromMatrixPosition(l), I),
            y.setFromRotationMatrix(p).slerp(M.setFromRotationMatrix(l), I),
            l.compose(w, y, Zo)),
          Jn(l, V, D))
      }
    }
  }
  return {
    measure: U,
    rotate: T,
    apply: R,
    wrist: f,
    socket: u,
    shift: g,
  }
}
function Ko(t, n, e) {
  let o = e && Math.cos(e * 0.5),
    r = new d(),
    i = new d(),
    a = new d(),
    c = new H(),
    s = new H(),
    l = new ot()
  return (p, f, u, m) => {
    ;(r.subVectors(n.wrist, t.wrist), i.subVectors(n.socket, t.socket))
    let h = r.dot(u),
      g = r.lengthSq() - i.lengthSq()
    if (g <= 0 || Math.abs(h) <= 0.07) return
    let x = Math.sign(h) * Math.sqrt(g)
    ;(a.copy(u).multiplyScalar(x).sub(i).normalize(), r.normalize())
    let k = m * C.smoothstep(Math.abs(h), 0.07, 0.13) * C.smoothstep(a.dot(r), 0.7, 0.87)
    k &&
      (c.setFromUnitVectors(a, r),
      e && c.w < o ? s.identity().slerp(c, (k * e) / (2 * Math.acos(c.w))) : s.identity().slerp(c, k),
      p.premultiply(l.makeRotationFromQuaternion(s)),
      u.applyQuaternion(s),
      t.rotate(s, f, u),
      n.rotate(s, f, u))
  }
}
function eo(t, n, e, o, r, i = !1, a = null, c) {
  if (!t.gripPose) return
  let s = to(t, e, o, r),
    l = i && to(t, 'left', o, r),
    p = i && Ko(s, l, c),
    f = new d(),
    u = new d(),
    m = new d(),
    h = new ot(),
    g = new d()
  return (
    a && g.fromArray(a),
    n.updateMatrix(),
    (x, k, w) => {
      ;(h.multiplyMatrices(w, n.matrix), u.copy(ge).transformDirection(h), f.copy(g).applyMatrix4(h))
      let b = s.measure(x, k, f, u, 0.08),
        v = r > 0.6 ? 0.1 + 0.08 * (1 - b) : 0.1,
        y = l && l.measure(x, k, f, u, v)
      ;(!b && !y) ||
        (m.setFromMatrixPosition(w),
        b && y && p(w, f, u, b * y),
        b && (m.addScaledVector(s.shift, b), s.apply(x, k, b)),
        y &&
          (m.addScaledVector(l.shift, y * (1 - b)),
          b && (l.shift.sub(s.shift), l.shift.addScaledVector(u, -l.shift.dot(u))),
          l.apply(x, k, y, b)),
        w.setPosition(m))
    }
  )
}
function no(t) {
  let n = new ot(),
    { right: e, left: o } = t.hands,
    r = new d(),
    i = new d(),
    a = new d()
  function c(s, l, p) {
    p
      ? (i.copy(p.right), a.copy(p.left))
      : (ht(n, s, (l + e.index) * 12),
        r.fromArray(e.wrist).applyMatrix4(n),
        i.fromArray(gt.right.center).applyMatrix4(n),
        ht(n, s, (l + o.index) * 12),
        a.fromArray(gt.left.center).applyMatrix4(n))
  }
  return {
    sample: c,
    wrist: r,
    right: i,
    left: a,
  }
}
function qt(t, n, e) {
  if (!e) return Object.assign(t, n)
  let o = n.weight * (1 - e)
  ;((t.weight = t.weight * e + o), t.weight && (t.height += ((n.height - t.height) * o) / t.weight))
}
function Jo(t, n, e, o) {
  let r = new d(),
    i = new d(),
    a = new d(),
    c = new ot(),
    s = new d().fromArray(gt.right.center),
    l = new d().fromArray(gt.left.center),
    { frames: p, seconds: f, samples: u } = n,
    m = new Float32Array(p + 1),
    h = (p / f) * 0.075,
    g = 0
  for (let x = 0; x <= p + 1; x++) {
    if (x <= p) {
      let w = n.offset + x * t.stride
      if (
        (a.copy(s).applyMatrix4(o(c, u, w, t.hands.right.index)),
        r.copy(e).transformDirection(c),
        i
          .copy(l)
          .applyMatrix4(o(c, u, w, t.hands.left.index))
          .sub(a),
        i.normalize().dot(r) > 0.7)
      )
        continue
    }
    let k = x - 1
    if (k - g >= h)
      for (let w = g; w <= k; w++) {
        let b = Math.min(g ? w - g : h, k < p ? k - w : h)
        m[w] = C.smoothstep(b, 0, h)
      }
    g = x + 1
  }
  return m
}
function tr(t, n, e, o, r) {
  let i = new ot(),
    a = new d(),
    c = new d(),
    s = new d(),
    l = Re(t),
    p = r && new WeakMap()
  function f(T, R) {
    let V = t.hands[T].index,
      S = new d().fromArray(gt[T].center),
      I = new d().fromArray(gt[T].axis)
    return (E, G, W, D, K) => {
      ;(D ? l(i, G, W, V) : ht(i, G, (W + V) * 12), R && (E.facing = s.copy(R).transformDirection(i).dot(c)))
      let Y = Math.abs(s.copy(I).transformDirection(i).dot(c))
      ;(s.copy(S).applyMatrix4(i).sub(a), (E.height = C.clamp(s.dot(c), n + 0.04, e - 0.04)))
      let F = s.addScaledVector(c, -E.height).length(),
        B = Math.max(1 - C.smoothstep(F, 0.075, 0.14), C.smoothstep(Y, 0.18, 0.56))
      E.weight = B * (1 - C.smoothstep(F, K, K + 0.085))
    }
  }
  let u = f('right', r),
    m = f('left'),
    h = {
      right: {},
      left: {},
      guide: 0,
    },
    g = {
      right: {},
      left: {},
      guide: 0,
    },
    x = {
      right: {},
      left: {},
    },
    k = {
      right: {},
      left: {},
    },
    w,
    b
  function v({ right: T, left: R }, V, S, I) {
    let E = !I
    ;((I ??= l(i, V, S, t.count - 1).multiply(o)),
      a.setFromMatrixPosition(I),
      c.copy(ge).transformDirection(I),
      u(T, V, S, E, e < 0.1 ? 0.27 : 0.16),
      m(R, V, S, E, 0.11 + (1 - T.weight) * 0.09))
  }
  function y(T, R, V) {
    if (!T.right.weight) return
    p.has(R) || p.set(R, Jo(t, R, r, l))
    let S = p.get(R),
      I = V * R.frames,
      E = Math.min(Math.floor(I), R.frames - 1)
    ;((T.left.weight = C.lerp(S[E], S[E + 1], I - E)),
      (T.guide = Math.max(T.left.weight, 1 - C.smoothstep(T.right.facing, 0.998, 1))))
  }
  function M(T, R, V, S) {
    R.weight < 1 || V.weight < 1 || ((T.weight = 1), (T.height = C.lerp(R.height, V.height, S)))
  }
  function z(T, R) {
    let V = R * T.frames,
      S = Math.min(Math.floor(V), T.frames - 1),
      I = T.offset + S * t.stride
    return (v(x, T.samples, I), v(k, T.samples, I + t.stride), V - S)
  }
  function U(T, R, V) {
    let S = z(T, (R % T.seconds) / T.seconds)
    ;(qt(k.right, x.right, S), qt(k.left, x.left, S), qt(h.right, k.right, 1 - V), qt(h.left, k.left, 1 - V))
  }
  return (T, R, V, S, I, E) => {
    let G = S.motionPose,
      W = o && G?.blendPoses
    if (W && (G.outgoing || w !== G || b !== G.serial))
      if (!G.outgoing && w === G && b + 1 === G.serial)
        (Object.assign(g.right, h.right), Object.assign(g.left, h.left), (g.guide = h.guide))
      else {
        ;(v(g, W, 0), (g.guide = 0))
        let Y = r && G.outgoing && t.clips[G.outgoing.clip]
        Y?.socketPack && Y.samples && y(g, Y, Math.min(1, G.outgoing.time / Y.seconds))
      }
    let D = S.footwork,
      K = o && I.samples && !S.impactPose?.weight
    if (((h.guide = 0), K && D?.full && D.weight && !G?.recovering && (!G || G.clip === S.clip)))
      Ue(t.clips, t.clips[D.idle], G?.time ?? S.time, D, U)
    else if ((W ? v(h, W, t.stride) : v(h, T, R, V), K && r && I.socketPack)) y(h, I, E)
    else if (K && h.right.weight < 1 && h.left.weight < 1) {
      let Y = z(I, E)
      ;(M(h.right, x.right, k.right, Y), M(h.left, x.left, k.left, Y))
    }
    return (
      I.keepPrimaryGrip && (h.right.weight = 1),
      W &&
        (qt(h.right, g.right, G.fade),
        qt(h.left, g.left, G.fade),
        (h.guide = C.lerp(g.guide, h.guide, G.fade))),
      (w = G),
      (b = G?.serial),
      h
    )
  }
}
function oo(t, n, e, o, r) {
  let i = tr(t, n, e, o, r),
    a = new d(),
    c = new d(),
    s = new d(),
    l = new d(),
    p = new H(),
    f = new ot(),
    u = new d()
  return (m, h, g, x, k, w) => {
    let { right: b, left: v, guide: y } = i(m, h, g, x, k, w),
      M = x.handGrips
    if (!b.weight && !v.weight) return
    ;(a.setFromMatrixPosition(g), c.copy(ge).transformDirection(g), u.copy(c))
    let z = b.weight * v.weight
    if (
      (y &&
        (ht(f, m, (h + t.hands.right.index) * 12), u.lerp(s.copy(r).transformDirection(f), y).normalize()),
      z)
    ) {
      s.subVectors(M.left, M.right)
      let U = s.length()
      s.divideScalar(U || 1)
      let T = u.dot(s)
      T < 0 && s.negate()
      let R = Math.abs(T),
        V = C.smoothstep(R, 0.72, 0.93) * C.smoothstep(Math.abs(b.height - v.height), 0.06, 0.12)
      if (y) {
        let S = C.smoothstep(U, 0.04, 0.1) * C.smoothstep(R, 0.15, 0.45)
        V = C.lerp(V, S, y)
      }
      u.lerp(s, z * V).normalize()
    }
    ;((y || z) && (p.setFromUnitVectors(c, u), g.premultiply(f.makeRotationFromQuaternion(p)), c.copy(u)),
      l.copy(M.left).addScaledVector(c, -v.height),
      a.lerp(l, v.weight),
      l.copy(M.right).addScaledVector(c, -b.height),
      g.setPosition(a.lerp(l, b.weight)))
  }
}
var er = {
  standard: {
    setback: 0.24,
    depth: 0.63,
    rake: 0.11,
    aimed: !1,
  },
  bow: {
    setback: 0.18,
    depth: 0.63,
    rake: 0,
    aimed: !0,
  },
  caster: {
    setback: 0.33,
    depth: 0.36,
    rake: 0.25,
    aimed: !0,
  },
}
function ro(t, n, e, o) {
  let { setback: r, depth: i, rake: a, aimed: c } = er[o],
    s = (G) => t[G + '_' + n[0]],
    l = s('hand'),
    p = s('index_01'),
    f = s('pinky_01'),
    u = s('middle_01'),
    m = s('ring_01'),
    h = s('middle_03'),
    g = s('ring_03'),
    x = s('pinky_02'),
    k = s('index_02'),
    w = n === 'left' ? -1 : 1,
    b = new d(),
    v = new d(),
    y = new d(),
    M = new d(),
    z = new d(),
    U = new d(),
    T = new d(),
    R = new d(),
    V = new d(),
    S = new d(),
    I = new H(),
    E = new ot()
  return (G, W) => {
    ;(b.lerpVectors(u, m, 0.5), v.subVectors(p, f))
    let D = v.length()
    ;(v.normalize(), y.subVectors(b, l))
    let K = y.length()
    ;(M.crossVectors(v, y).normalize(), y.crossVectors(M, v), M.multiplyScalar(w))
    let Y = V.lerpVectors(h, g, 0.5).sub(b).dot(M)
    ;(U.copy(b)
      .addScaledVector(y, -r * K)
      .addScaledVector(M, i * C.clamp(Y, 0.045, 0.067)),
      T.copy(e).applyMatrix4(G))
    let F = W ? 1 - C.smoothstep(T.distanceTo(U), 0.23, 0.41) : 1
    if (!F) return !0
    if ((z.copy(ge).transformDirection(G), v.addScaledVector(M, a), c)) {
      S.setFromMatrixColumn(G, 2).normalize()
      let A = S.dot(y)
      Math.abs(A) > 0.5 ? v.addScaledVector(y, -S.dot(v) / A) : v.addScaledVector(S, -S.dot(v))
    } else {
      let A = V.subVectors(k, x).dot(y) / Math.max(0.001, D)
      v.addScaledVector(y, C.clamp(A * 0.5, -0.45, 0.45))
    }
    v.normalize()
    let B = C.smoothstep(z.dot(v), 0.65, 0.9) * F
    return (
      B &&
        (v.lerpVectors(z, v, B).normalize(),
        I.setFromUnitVectors(z, v),
        G.premultiply(E.makeRotationFromQuaternion(I))),
      R.setFromMatrixPosition(G).sub(V.copy(e).applyMatrix4(G)),
      G.setPosition(R.add(T.lerp(U, F))),
      F < 1
    )
  }
}
var Ee = {
    ebony: {
      color: 2372168,
      metalness: 0.7,
      roughness: 0.37,
    },
    silver: {
      color: 12047078,
      metalness: 0.72,
      roughness: 0.23,
    },
    gold: {
      color: 14721876,
      metalness: 0.72,
      roughness: 0.29,
    },
    ice: {
      color: 12647167,
      emissive: 1556220,
      emissiveIntensity: 2.1,
    },
    ember: {
      color: 16770732,
      emissive: 16748589,
      emissiveIntensity: 1.85,
    },
  },
  ft = (t, n, e) => new un().scale(t, n, e),
  Qt = (t, n) => new mn(t, n, 5, 32),
  At = (t, n, e) => new fn(t, t, n, 10).translate(0, e, 0),
  Rt = 0.09,
  qe = 1,
  io = 0.08,
  fo = 0.72,
  We = [0, 0.014, 0.104],
  Mt = {
    height: 0.084,
    center: 0.232,
    radius: 0.236,
  }
function bt(t, n, e = 0.003) {
  let o = new pn(t.map(([r, i]) => new ae(r, i)))
  return new hn(o, {
    depth: n,
    bevelThickness: e,
    bevelSize: e,
    bevelSegments: 1,
  }).translate(0, 0, -n / 2)
}
function we(t, n = qe, e = 1, o = 0.217) {
  ;(t('ebony', At(Wt, o + 0.118, (0.118 - o) / 2)),
    t('gold', ft(0.041, 0.069, 0.041).translate(0, -o, 0)),
    t(
      'silver',
      bt(
        [
          [-0.043, 0],
          [-0.054, 0.14],
          [-0.028, 0.76],
          [0, 1],
          [0.029, 0.77],
          [0.054, 0.14],
          [0.043, 0],
        ],
        0.022,
      )
        .scale(e, n, 1)
        .translate(0, Rt, 0),
    ),
    t('ember', ft(0.022 * e, n * 0.455, 0.039).translate(0, Rt + n * 0.455, 0)),
    t(
      'gold',
      bt(
        [
          [-0.19, 0.166],
          [-0.111, 0.07],
          [0, 0.045],
          [0.111, 0.07],
          [0.19, 0.166],
          [0.08, 0.119],
          [0, 0.167],
          [-0.08, 0.119],
        ],
        0.042,
      ).scale(e, 1, 1),
    ),
    t('ebony', ft(0.064, 0.094, 0.055).translate(0, 0.112, 0)),
    t('ember', ft(0.027, 0.048, 0.073).translate(0, 0.112, 0)))
}
function Bt(t) {
  ;(t('ebony', At(Wt, 0.186, -0.039)),
    t('gold', At(0.021, 0.014, -0.128)),
    t(
      'ebony',
      bt(
        [
          [-0.065, 0.042],
          [0.045, 0.042],
          [0.32, 0.07],
          [0.38, 0.141],
          [0.109, 0.105],
          [-0.08, 0.141],
        ],
        0.058,
      ).rotateY(-Math.PI / 2),
    ),
    t('gold', Qt(0.058, 0.011).translate(0, 0.085, 0.205)),
    t('gold', Qt(0.045, 0.007).translate(0, 0.085, 0.311)),
    t('ice', ft(0.045, 0.047, Mt.radius).translate(0, Mt.height, Mt.center)))
  for (let n of [-1, 1])
    (t(
      'silver',
      bt(
        [
          [-0.085, 0.168],
          [0.22, 0.098],
          [0.315, 0.137],
          [0.095, 0.174],
        ],
        0.018,
      )
        .rotateY(-Math.PI / 2)
        .translate(0.032 * n, 0, 0),
    ),
      t('gold', ft(0.018, 0.047, 0.067).translate(n * 0.033, 0.09, 0.013)))
}
function te(t) {
  let n = [
    [0, 0.51],
    [-0.16, 0.406],
    [-0.379, 0.36],
    [-0.357, 0.036],
    [-0.256, -0.23],
    [0, -0.535],
    [0.256, -0.23],
    [0.357, 0.036],
    [0.379, 0.36],
    [0.16, 0.406],
  ]
  ;(t('gold', bt(n, 0.064, 0.012)),
    t('ebony', bt(n, 0.087).scale(0.93, 0.925, 1)),
    t('gold', Qt(0.234, 0.008).translate(0, 0, -0.047)),
    t('ebony', At(Wt, 0.24, -0.04).translate(-0.1, 0, -0.134)))
  for (let e of [-1, 1]) {
    ;(t('gold', ft(0.044, 0.045, 0.085).translate(-0.1, -0.04 + e * 0.105, -0.085)),
      t('silver', ft(0.027, 0.09, 0.016).translate(0, 0.233 * e, -0.046)),
      t(
        'silver',
        bt(
          [
            [0.01, 0.02],
            [0.29, 0.308],
            [0.256, 0.137],
            [0.12, 0.034],
            [0.26, 0.073],
            [0.182, -0.105],
            [0.046, -0.221],
          ].map(([o, r]) => [e * o, r]),
          0.017,
        ).translate(0, 0, 0.057),
      ))
    for (let o of [0.088, 0.29]) t('gold', ft(0.018, 0.024, 0.019).translate(0.31 * e, o, 0.046))
  }
  ;(t('gold', ft(0.066, 0.442, 0.086).translate(0, 0, 0.038)),
    t('gold', Qt(0.134, 0.014).translate(0, 0.014, 0.081)),
    t('ebony', ft(0.108, 0.183, 0.07).translate(0, 0.014, 0.091)),
    t('ice', ft(0.058, 0.118, 0.087).translate(...We)))
}
function Xt(t) {
  t('ebony', At(Wt, 0.38, 0))
  for (let n of [-1, 1]) {
    let e = [
      [0, 0.09],
      [0.066, 0.17],
      [0.04, 0.38],
      [-0.18, 0.74],
      [-0.15, 0.88],
      [-0.265, 0.755],
      [-0.043, 0.34],
      [-0.069, 0.21],
    ].map(([o, r]) => [o, n * r])
    ;(t('gold', bt(e, 0.037).rotateY(-Math.PI / 2)),
      t('ice', ft(0.029, 0.144, 0.025).translate(0, n * 0.245, 0.047)),
      t(
        'ebony',
        At(0.016, 0.427, 0)
          .rotateX(-n * 0.49)
          .translate(0, n * 0.558, -0.111),
      ))
  }
}
function ee(t, n, e) {
  t('ebony', At(Wt, n + e, (n - e) / 2))
  for (let o of [n, n - 0.14, -e + 0.1]) t('gold', At(0.032, 0.046, o))
  t('gold', ft(0.042, 0.111, 0.042).translate(0, -e, 0))
}
function Qe(t) {
  ;(ee(t, 0.857, 0.78),
    t('gold', Qt(0.147, 0.017).translate(0, 1.018, 0)),
    t('silver', Qt(0.168, 0.008).rotateY(1.15).translate(0, 1.018, 0)),
    t('ice', ft(0.069, 0.128, 0.069).translate(0, 1.018, 0)))
}
function Xe(t) {
  ;(ee(t, 1.11, 0.81),
    t('silver', ft(0.079, 0.272, 0.034).translate(0, 1.305, 0)),
    t('ice', ft(0.026, 0.211, 0.044).translate(0, 1.29, 0)))
}
var po = 1.02
function He(t) {
  ;(ee(t, 1.03, po),
    t(
      'silver',
      bt(
        [
          [-0.16, 0.95],
          [0.023, 1.16],
          [0.44, 1.078],
          [0.723, 0.897],
          [0.971, 0.516],
          [0.62, 0.816],
          [0.345, 0.918],
          [0.14, 0.919],
        ],
        0.036,
      ).rotateY(-Math.PI / 2),
    ),
    t('ice', ft(0.058, 0.067, 0.383).rotateX(0.188).translate(0, 1.023, 0.322)))
}
function je(t) {
  ;(ee(t, 0.89, 0.78),
    t(
      'ebony',
      bt(
        [
          [-0.325, 0.72],
          [-0.31, 1.058],
          [0, 1.122],
          [0.31, 1.058],
          [0.325, 0.72],
        ],
        0.304,
        0.026,
      ).rotateY(-Math.PI / 2),
      'steel',
    ))
  for (let n of [-1, 1])
    (t(
      'gold',
      At(0.197, 0.059, 0)
        .rotateX(Math.PI / 2)
        .translate(0, 0.898, n * 0.292),
    ),
      t('ice', ft(0.035, 0.143, 0.097).translate(n * 0.175, 0.908, 0)))
}
function Ge(t) {
  ;(ee(t, 0.626, 0.19),
    t(
      'silver',
      bt(
        [
          [-0.124, 0.6],
          [-0.046, 0.727],
          [0.196, 0.68],
          [0.341, 0.764],
          [0.355, 0.47],
          [0.259, 0.269],
          [0.189, 0.433],
          [0.015, 0.473],
        ],
        0.059,
      ).rotateY(-Math.PI / 2),
    ),
    t('ember', ft(0.053, 0.128, 0.075).translate(0, 0.58, 0.205)))
}
var Ce = new Map([[we, qe]])
function ye(t, n, e) {
  let o = (r) => we(r, t, n, e)
  return (Ce.set(o, t), o)
}
var xe = ye(0.31, 0.59),
  Ht = Object.freeze({
    sword: we,
    katana: ye(1.06, 0.59, 0.3),
    greatsword: ye(1.334, 1.78, 0.5),
    'dual-swords': ye(0.79, 0.88),
    'dual-axes': Ge,
    axe: Ge,
    staff: Qe,
    spear: Xe,
    scythe: He,
    hammer: je,
    knife: xe,
    doubleknife: xe,
    rock: (t) => t('silver', ft(0.077, 0.072, 0.081)),
  })
function nr(t, n) {
  let e = new ot()
  return (
    n.updateMatrix(),
    (o, r) => {
      ;(e.multiplyMatrices(r, t.parent.matrix).multiply(t.matrix),
        o.base.set(0, Rt, 0).applyMatrix4(e),
        o.tip.set(0, Rt + qe, 0).applyMatrix4(e),
        e.multiplyMatrices(r, n.parent.matrix).multiply(n.matrix),
        (o.leftTip ??= new d()).set(0, Mt.height, Mt.center + Mt.radius).applyMatrix4(e))
    }
  )
}
function or(t, n, e, o) {
  let r
  return (i, a) => {
    r ??= Le(t, n, 'left', !0)
    let c = (a * (t.count + t.sockets.length) + t.count) * 12
    ;(ht(e.matrix, i, c),
      ht(o.matrix, i, c + 12).multiply(r),
      (e.matrixWorldNeedsUpdate = o.matrixWorldNeedsUpdate = !0))
  }
}
function rr(t, n) {
  let e = new ot()
  return (
    t.updateMatrix(),
    n.updateMatrix(),
    (o, r) => {
      ;(e.multiplyMatrices(r, t.parent.matrix).multiply(t.matrix),
        o.base.set(0, Rt, 0).applyMatrix4(e),
        o.tip.set(0, Rt + fo, 0).applyMatrix4(e),
        e.multiplyMatrices(r, n.parent.matrix).multiply(n.matrix),
        o.shield.fromArray(We).applyMatrix4(e),
        o.normal.set(0, 0, 1).transformDirection(e),
        o.up.set(0, 1, 0).transformDirection(e))
    }
  )
}
var ir = new Map([
  [Qe, [0, 1.018, 0]],
  [Xe, [0, 1.305 + 0.272, 0]],
  [He, [0, 0.516, 0.971]],
  [je, [0, 0.898, 0.325]],
  [Ge, [0, 0.47, 0.355]],
  [te, We],
  [Ht.rock, [0, 0, 0.081]],
  [Bt, [0, Mt.height, Mt.center + Mt.radius]],
])
function sr(t, n) {
  let e = new ot(),
    o = t.map(({ anchor: r, item: i, draw: a }) => {
      i.updateMatrix()
      let c = new d(),
        s = new d()
      Ce.has(a)
        ? ((c.y = Rt), (s.y = Rt + Ce.get(a)))
        : a !== Xt && (s.fromArray(a.tip ?? ir.get(a)), a === Bt && (c.y = Mt.height))
      let l = a === te || a === Xt || a === Bt,
        p = l ? new d(0, 0, 1) : s.clone().sub(c).normalize(),
        f = l ? new d(0, 1, 0) : new d(1, 0, 0)
      return {
        anchor: r,
        item: i,
        base: c,
        tip: s,
        direction: p,
        up: f,
      }
    })
  return (r, i) => {
    let a = o.length > 2 && o[2].anchor.visible ? o[2] : o[0]
    ;(e.multiplyMatrices(i, a.anchor.matrix).multiply(a.item.matrix),
      r.base.copy(n ?? a.base).applyMatrix4(e),
      r.tip.copy(a.tip).applyMatrix4(e))
    let c = o[1]
    c
      ? (e.multiplyMatrices(i, c.anchor.matrix).multiply(c.item.matrix), r.shield.copy(c.tip).applyMatrix4(e))
      : n && r.shield.set(0, 0.75, -0.213).applyMatrix4(e)
    let s = c ?? a
    ;(r.normal.copy(s.direction).transformDirection(e), r.up.copy(s.up).transformDirection(e))
  }
}
function Le(t, n, e, o = !1) {
  let r = t.hands[e],
    i = Hn(t, n),
    a = new Float32Array(t.count * 12),
    c = createActor(0, 'hero', 0, 0, 0)
  ;(setClip(c, 'gun_fire_' + e[0], 0), i(c, 0, a, 0))
  let s = ht(new ot(), a, r.index * 12),
    l = new d(...r.wrist).applyMatrix4(s)
  return (
    o || (l.x += e === 'right' ? 0.012 : -0.012),
    (l.z += o ? 0.075 : 0.09),
    s.invert().multiply(new ot().makeTranslation(l))
  )
}
function ar(t, n) {
  let e = new Map()
  t((r, i) => {
    ;(e.has(r) || e.set(r, []), e.get(r).push(i.index ? i.toNonIndexed() : i))
  })
  let o = new Ut()
  for (let [r, i] of e) {
    let a = n?.(r, Ee[r]) ?? new Yt(Ee[r]),
      c = new Dt(Kn(i), a)
    ;((c.castShadow = !0), (c.receiveShadow = !0), o.add(c))
  }
  return o
}
var so = new Map([
  ['枪与剑', 0],
  ['剑与盾', Math.PI / 2],
  ['双剑', Math.PI / 2],
  ['法杖', 0],
  ['长枪', 0],
  ['镰刀', 0],
  ['大剑', Math.PI],
])
function lr(t) {
  return so.has(t) ? new ot().makeRotationY(-Math.PI / 2).multiply(new ot().makeRotationX(so.get(t))) : null
}
var cr = new Map([
  [He, [0.125 - po, 0.84, !0]],
  [Xe, [-0.685, 0.93, !0]],
  [Qe, [-0.655, 0.68, !0]],
  [je, [-0.67, 0.71, !0]],
  [Xt, [-0.17, 0.17]],
  [Bt, [-0.122, 0.042]],
  [te, [-0.14, 0.06, !1, [-0.1, -0.04, -0.134]]],
  [Ht.greatsword, [-0.46, 0.045, !0]],
  [Ht.katana, [-0.27, 0.045, !0]],
])
function fr(t, n) {
  if (t.endsWith('_dynamictwinaxe_equip')) return [0.38, 1]
  if (t.endsWith('_dynamictwinaxe_unequip')) return [0, 0.48]
  if (t.endsWith('_dynamicgreatsword_getsword')) return [0.52, 1]
  if (t.endsWith('_dynamicgreatsword_putsword')) return [0, 0.6]
  if ((n === 'left' && t.endsWith('_withoutshield')) || (n === 'right' && t.endsWith('_shield_unarmed')))
    return null
  let e = n === 'left' ? 'shield' : 'sword'
  return t.includes('_get_' + e + '_') ? [0.5, 1] : t.includes('_put_' + e + '_') ? [0, 0.5] : [0, 1]
}
var pr = new Set(['dual-swords', 'dual-axes', 'doubleknife']),
  hr = (t) => we(t, fo, 0.88),
  ao = new H(0.012, 0.67226, 0.08372, 0.73547).normalize(),
  lo = new d(-0.04, -0.01, -0.085)
function ur({ attach: t, offhand: n, main: e, shield: o }, r) {
  let i = r.replace(/[-_]shield$/, '')
  ;(e(i), pr.has(i) && t('left', Ht[i], n(0.32)), r.endsWith('shield') && o())
}
function co({ attach: t, palm: n }, e) {
  ;(t('right', Ht.katana, n('right', 0.32), [0, e ? 0.5 : 1]),
    t('left', xe, n('left', 0.32), [e ? 0.91 : 0, 1]),
    e && t('right', xe, n('right', 0.32), [0.91, 1]))
}
var mr = {
  fists() {},
  bow({ info: t, geometry: n, gripStride: e, attach: o, palm: r, joints: i }) {
    let a = n ? [-1, 1].map(() => new Dt(At(0.003, 1, 0), new Yt(Ee.ice))) : [],
      c = $n(a, i ? null : r('right'), i),
      s = new d(0, 0, -0.213)
    c(s)
    let l = e ? Kt(t.hands.left, 0, s) : r('left'),
      p = o('left', Xt, l)
    return (
      n && p.add(...a),
      {
        nock: s,
        finishGrip: (u, m) => c(s, p.parent.matrix, u, m),
      }
    )
  },
  gunner({ info: t, attach: n }) {
    ;(n('right', Bt, Kt(t.hands.right, 0)).position.set(-0.025, 0, -0.01),
      n('left', Bt, Kt(t.hands.left, 7)).position.set(0.025, 0, -0.01))
  },
  'knife-katana': (t) => co(t, !1),
  'katana-to-knives': (t) => co(t, !0),
  'gun-sword'({ info: t, poses: n, gripStride: e, attach: o, offhand: r, main: i }) {
    let a = i('sword'),
      c = o('left', Bt, r())
    return (
      e && c.position.set(0.016, -0.01, 0.035),
      {
        markers: nr(a, c),
        stow: or(t, n, a.parent, c.parent),
      }
    )
  },
  'sword-shield'({ main: t, shield: n }) {
    return {
      anchors: rr(t('sword', hr), n()),
    }
  },
}
function dr(t, n) {
  let e = {
    shield: new d(),
    normal: new d(),
    up: new d(),
  }
  return (o, r) => {
    if (
      ((e.base = o.base),
      (e.tip = o.tip),
      n &&
        ((o.leftTip ??= new d()).copy(n.left).applyMatrix4(r),
        (o.rightTip ??= new d()).copy(n.right).applyMatrix4(r),
        !t))
    ) {
      ;(o.rightHand ? o.base.copy(o.rightHand) : o.base.copy(n.wrist).applyMatrix4(r), o.tip.copy(o.rightTip))
      return
    }
    ;(t(e, r), n || (o.leftTip ??= new d()).copy(e.shield))
  }
}
var gr = () => new ot().makeRotationZ(Math.PI / 2)
function Ki(t, n, e, o = {}, { geometry: r = !0, combat: i = !1, model: a, clock: c, joints: s } = {}) {
  let l = new Ut()
  l.name = 'preview-' + t
  let p = [],
    { pack: f, id: u = '', gripStride: m } = o,
    h = t === o.weapon && o.previewProp,
    g = h ? void 0 : a,
    x = h?.socket ?? (t === 'hammer' ? gr() : lr(o.socketPack ?? f)),
    k = m ? Nn(n.clips, m) : null,
    w = new d(),
    b = new d()
  function v(A, q, j, L) {
    let Z = new Ut()
    Z.matrixAutoUpdate = !1
    let rt = h ? a?.previewMaterials?.[t] : void 0,
      X = r ? (g?.(t, A, c) ?? ar(q, rt)) : new Ut()
    return (
      Z.add(X),
      l.add(Z),
      p.push({
        anchor: Z,
        item: X,
        draw: q,
        sample: j,
        side: A,
        window: L,
      }),
      X
    )
  }
  function y(A, q) {
    return Le(n, e, A).multiply(new ot().makeRotationX(q))
  }
  function M(A, q = 0) {
    return Jt(n.hands[A].index, y(A, q))
  }
  function z(A) {
    if (x && !s && t === 'gun-sword') return On(n, n.hands.right, x)
    if (x) return Jt(n.count - 1, x)
    let q = M('right', A === 'spear' ? io : 0.32)
    return t === A && ['katana', 'sword', 'axe', 'greatsword', 'spear'].includes(A) && o.weapon !== 'throwing'
      ? Yn(q, M('left'), A === 'spear')
      : q
  }
  function U(A = 0) {
    return m ? Kt(n.hands.left, 0) : M('left', A)
  }
  function T(A, q = h?.draw ?? Ht[A]) {
    if (!q) throw new Error('Unknown preview prop ' + t)
    return v('right', q, z(A))
  }
  function R() {
    let A = v('left', te, U())
    return (
      m || A.quaternion.copy(ao),
      u.includes('_bigshield') && A.scale.setScalar(1.22),
      A.position.set(0.1, 0.04, 0.134).multiply(A.scale).applyQuaternion(A.quaternion),
      m && A.position.add(lo),
      A
    )
  }
  function V() {
    let A = Le(n, e, 'left')
      .multiply(new ot().makeRotationFromQuaternion(ao))
      .multiply(new ot().makeTranslation(lo.clone().negate()))
    return Jt(n.hands.left.index, A)
  }
  let S = {
      info: n,
      poses: e,
      geometry: r,
      gripStride: m,
      attach: v,
      palm: M,
      offhand: U,
      main: T,
      shield: R,
      joints: s,
    },
    { markers: I, stow: E, anchors: G, nock: W, finishGrip: D } = (mr[t] ?? ur)(S, t) ?? {},
    K = G
  ;(!r || i) && !K && p.length && (K = sr(p, W))
  for (let A of p) {
    let { item: q, side: j, draw: L } = A
    if (t === 'rock') continue
    ;(i &&
      m &&
      (t === 'dual-swords' || t === 'sword-shield') &&
      ((A.tracked = A.sample), (A.palm = L === te ? V() : M(j, 0.32))),
      m && (j === 'left' || A.palm) && (A.transition = Dn(n, j, W, x)))
    let [Z, rt, X, tt] = h?.handle ?? cr.get(L) ?? [-0.19, 0.045, t === 'sword' || t === 'axe'],
      it = X && p.length === 1 && o.weapon !== 'throwing'
    if ((s || (A.fit = eo(n, q, j, Z, rt, it, tt, h?.maxSupportTurn)), i && it)) {
      let J = t === 'spear' && new d(0, 1, 0).transformDirection(y('right', io))
      A.pair = oo(n, Z, rt, x, J)
    } else if (i || s) {
      q.updateMatrix()
      let J = tt ? new d(...tt) : new d(0, L === Xt ? 0 : -0.035, 0)
      if (((A.grip = J.applyMatrix4(q.matrix)), s)) {
        let et = L === Xt ? 'bow' : L === Bt ? 'caster' : 'standard'
        A.align = ro(s, j, A.grip, et)
      }
    }
  }
  function Y(A) {
    o = A
    for (let q of p)
      (q.palm && (q.sample = o.gripStride ? q.tracked : q.palm),
        (q.active = q.window ?? fr(o.id ?? '', q.side)))
  }
  Y(o)
  let F = p.length > 1 || !!W,
    B = i && !F ? no(n) : null
  return {
    root: l,
    select: Y,
    stow: E,
    anchors: K,
    markers: I ?? (i ? dr(K, B) : void 0),
    offhand: F,
    update(A, q = 0, j = 0, L) {
      let Z = q * (n.count + n.sockets.length),
        rt = o.seconds ? clamp(j / o.seconds) : 0,
        X = L?.motionPose,
        it = (X ? X.clip === L.clip : i) && k && o.gripStride ? k(o, j, L?.footwork, X) : o
      B?.sample(A, Z, L?.handGrips)
      for (let J of p) {
        let {
          anchor: et,
          sample: lt,
          transition: Q,
          active: _,
          fit: O,
          align: $,
          pair: nt,
          side: N,
          grip: at,
        } = J
        if (((et.visible = _ !== null && rt >= _[0] && rt <= _[1]), !et.visible)) continue
        ;(lt(et.matrix, A, Z, it, it === o ? rt : 0), Q?.(et.matrix, A, Z, L, lt, o))
        let P = o.releasesBlades || (X?.fade < 1 && J.released)
        !s && m && D?.(A, Z)
        let st = L?.handGrips?.[N]
        if (nt && st) nt(A, Z, et.matrix, L, o, rt)
        else if ($) J.released = $(et.matrix, P)
        else if (st && at) {
          w.copy(at).applyMatrix4(et.matrix).sub(st)
          let ut = P ? clamp((w.length() - 0.23) / 0.18) : 0
          ;((J.released = ut > 0),
            b.setFromMatrixPosition(et.matrix).addScaledVector(w, ut - 1),
            et.matrix.setPosition(b))
        } else O?.(A, Z, et.matrix)
        et.matrixWorldNeedsUpdate = !0
      }
      s && D?.()
    },
    dispose() {
      ;(l.removeFromParent(),
        l.traverse((A) => {
          A.isMesh && (A.geometry.dispose(), A.material.dispose())
        }))
    },
  }
}
function Ji(t) {
  let n = t.attributes.section
  return t.index.array.findIndex((e) => {
    let o = n.getX(e)
    return o !== 0 && o !== 4
  })
}
var ho = (t) => 'review_' + t
function yr(t, n, e) {
  if (!t) {
    e.x = e.y = e.z = e.yaw = 0
    return
  }
  let o = 0,
    r = t.length - 1
  for (; r - o > 1;) {
    let s = (o + r) >> 1
    t[s][0] <= n ? (o = s) : (r = s)
  }
  let i = t[o],
    a = t[r],
    c = a[0] === i[0] ? 0 : clamp((n - i[0]) / (a[0] - i[0]))
  ;((e.x = lerp(i[1], a[1], c)),
    (e.y = lerp(i[2], a[2], c)),
    (e.z = lerp(i[3], a[3], c)),
    (e.yaw = i[4] + angleDelta(i[4], a[4]) * c))
}
var xr = 13.5,
  wr = new Set(['gunner', 'fists']),
  vr = (t) => weaponRegistry.has(t) && !isDeferredWeapon(t),
  Oe = Math.PI / 10
function br(t, n, e, o, r, i, a, c, s, l = 1, p = 1 / 0) {
  let f = Math.sin(i),
    u = Math.cos(i),
    m = Math.sin(a),
    h = Math.cos(a),
    g = s ? 1.16 : 0.54,
    x = c
  for (let k = s ? 0 : 1; k < t.length; k++) {
    let w = t[k],
      b = w.x - e,
      v = w.z - r,
      y = b * f + v * u,
      M = (Math.abs(b * u - v * f) + g) / n,
      z = w.y - o + 1,
      U = Math.abs(z * h - y * m) + h + 0.35 * Math.abs(m),
      T = y * h + z * m + 0.34 * h + Math.abs(m),
      R = Math.max(M, U / l) * 1.072,
      V = R + T * Math.tan(Oe),
      S = V <= p * Math.tan(Oe) ? V : R / Math.max(0.1, 1 - T / p)
    x = Math.max(x, lerp(c, S, w.previewTarget ? 1 : smoothStep(w.opacity / 0.107)))
  }
  return x
}
function _r(t, n, e, o, r) {
  let i = t * Math.sin(e) + n * Math.cos(e),
    a = t * Math.cos(e) - n * Math.sin(e),
    c = Math.sqrt(Math.max(0, xr ** 2 - a * a)) - i,
    s = Math.max(1, c / Math.max(0.001, Math.cos(o)))
  if (r <= s - 1) return r
  let l = clamp((s + 1 - r) * 0.5)
  return s - l * l
}
var uo = class {
  constructor(n) {
    ;((this.clip = n),
      (this.hero = createActor(0, 'hero', 0, 0, 0)),
      (this.hero.weapon = n.weapon),
      (this.hero.previewClip = n),
      (this.hero.motionPreview = !!n.grips || /_target_0\d$/.test(n.id) || !vr(n.weapon)),
      (this.boss = createActor(1, 'boss', 0, -18, 0)),
      (this.actors = [this.hero]),
      (this.events = []),
      (this.clock = this.visualTime = 0))
    let e = n.travel?.map((r) => r[2]) ?? [0]
    ;((this.base = Math.min(0, ...e)), (this.height = Math.max(...e) - this.base))
    let o = (r) => {
      let i = n.travel?.map((a) => a[r]) ?? [0]
      return (Math.min(...i) + Math.max(...i)) / 2
    }
    ;((this.centerX = o(1)), (this.centerZ = o(3)), this.seek(0))
  }
  seek(n) {
    let { hero: e, clip: o } = this
    ;((this.clock = clamp(n, 0, o.seconds)),
      yr(o.travel, this.clock, e),
      (e.x -= this.centerX),
      (e.z -= this.centerZ),
      (e.y += (o.lift ?? 0) - this.base),
      setClip(e, ho(o.id), this.clock))
  }
  focusHeight(n) {
    return (
      1.01 + this.height * 0.17 + n * 0.66 + (this.clip.lift ?? 0) * 0.34 + (this.clip.framing?.focus ?? 0)
    )
  }
  frameHeight() {
    return (wr.has(this.hero.weapon) ? 3.15 : 3.95) + this.height * 0.43 + (this.clip.framing?.height ?? 0)
  }
  castZoom(n, e, o, r, i, a = !1) {
    if (!a && this.actors.length < 2) return i
    let c = this.hero.x + r.x,
      s = this.hero.z + r.z,
      l = this.focusHeight(this.hero.y) + r.y,
      p = this.frameHeight() * Math.max(1, 1.03 / n) * 0.5
    return br(this.actors, n, c, l, s, e, o, i * p, a) / p
  }
  frame(n, e, o, r, i) {
    let a = this.hero.x + (i?.x ?? 0),
      c = this.hero.z + (i?.z ?? 0),
      s = this.focusHeight(this.hero.y) + (i?.y ?? 0),
      l = this.frameHeight() * r * Math.max(1, 1.03 / n.aspect) * 0.5,
      p = l / Math.tan(Oe),
      f = i ? _r(a, c, e, o, p) : p
    n.fov = f === p ? 36 : (360 / Math.PI) * Math.atan(l / f)
    let u = f * Math.cos(o)
    ;(n.position.set(a + u * Math.sin(e), s + f * Math.sin(o), c + u * Math.cos(e)),
      n.lookAt(a, s, c),
      n.updateProjectionMatrix(),
      n.updateMatrixWorld())
  }
}
function hs(t, n, e) {
  let o = Array.from(
      {
        length: e,
      },
      () => {
        let m = {
          root: new d(),
        }
        for (let [h] of n) m[h] = new d()
        return m
      },
    ),
    r = n.some(([m]) => m === 'shield'),
    i = new H(),
    a,
    c = 0,
    s = 0,
    l = (m) => o[(c + m) % o.length]
  function p(m, h, g, x) {
    if (((a = h), i.copy(x), !m)) return
    ;(!s || l(s - 1).time !== g) && (s === o.length ? (c = (c + 1) % o.length) : s++)
    let k = l(s - 1)
    ;((k.time = g), k.root.copy(m))
    for (let [w, b] of n) m[b] ? k[w].copy(m[b]) : a.point(g, w, k[w]).applyQuaternion(t.quaternion).add(m)
  }
  function f(m, h, g) {
    let x = 0,
      k = s - 1
    for (; k - x > 1;) {
      let y = (x + k) >> 1
      l(y).time <= m ? (x = y) : (k = y)
    }
    let w = l(x),
      b = l(k),
      v = w === b ? 0 : Math.max(0, Math.min(1, (m - w.time) / (b.time - w.time)))
    return g.lerpVectors(w[h], b[h], v).sub(t.position).applyQuaternion(i)
  }
  function u(m, h) {
    let g = a.sample(m, h)
    f(m, 'root', g.root)
    for (let [x] of n) f(m, x, g[x])
    return (r || (g.shield.y += g.root.y), g)
  }
  return {
    sample: u,
    point: f,
    record: p,
    reset() {
      s = 0
    },
  }
}
export {
  kt as a,
  Ct as b,
  dt as c,
  Tt as d,
  vo as e,
  bo as f,
  _o as g,
  vt as h,
  _n as i,
  ct as j,
  Er as k,
  Gr as l,
  pe as m,
  Cr as n,
  jr as o,
  Or as p,
  he as q,
  In as r,
  Tn as s,
  Kr as t,
  Eo as u,
  Jr as v,
  ti as w,
  gt as x,
  de as y,
  Ln as z,
  Kn as A,
  Gi as B,
  Hn as C,
  Ti as D,
  ht as E,
  Kt as F,
  Dn as G,
  Wt as H,
  Le as I,
  gr as J,
  Ki as K,
  Ji as L,
  ho as M,
  yr as N,
  br as O,
  _r as P,
  uo as Q,
  hs as R,
}
