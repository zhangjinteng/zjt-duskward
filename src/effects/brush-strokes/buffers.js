// @ts-check
// 亮光与实体笔触共享 10 个浮点分量的顶点布局。每个四边形写入四个顶点、六个索引。
import {
  B as tn, Ic as Vector3, Zc as BufferAttribute, _d as ShaderMaterial,
  fd as BufferGeometry, gd as InterleavedBuffer, hd as InterleavedBufferAttribute,
  j as Ne, m as se, nc as ln, nd as Mesh, p as Ke, x as Je,
} from '../../vendor/three-webgl.js'

var vertexShader = `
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
  fragmentShader = `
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
  Pt = () => new Vector3(),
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
    /** @param {import('three').Object3D} n @param {number} [e] 最大四边形数量 */
    constructor(n, e = 8192) {
      let uint16Array = new Uint16Array(e * 6)
      for (let index = 0; index < e; index++) {
        let c = index * 4
        uint16Array.set([c, c + 1, c + 2, c, c + 2, c + 3], index * 6)
      }
      ;((this.data = new Float32Array(e * 4 * ce)), (this.buffer = new InterleavedBuffer(this.data, ce).setUsage(/** @type {typeof import('three').DynamicDrawUsage} */ (ln))))
      let bufferGeometry = new BufferGeometry()
      ;(bufferGeometry.setIndex(new BufferAttribute(uint16Array, 1)),
        bufferGeometry.setAttribute('position', new InterleavedBufferAttribute(this.buffer, 3, 0)),
        bufferGeometry.setAttribute('radiance', new InterleavedBufferAttribute(this.buffer, 3, 3)),
        bufferGeometry.setAttribute('uv', new InterleavedBufferAttribute(this.buffer, 2, 6)),
        bufferGeometry.setAttribute('brush', new InterleavedBufferAttribute(this.buffer, 2, 8)),
        bufferGeometry.setDrawRange(0, 0))
      let shaderMaterial = new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          clock: {
            value: 0,
          },
        },
        side: /** @type {typeof import('three').DoubleSide} */ (Ne),
        depthWrite: !1,
        transparent: !0,
        blending: /** @type {typeof import('three').AdditiveBlending} */ (se),
      })
      ;((shaderMaterial.forceSinglePass = !0),
        (this.mesh = new Mesh(bufferGeometry, shaderMaterial)),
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
    /** @param {Pick<import('three').Camera, 'position' | 'quaternion'>} n @param {number} e 时钟（秒） */
    begin(n, e) {
      ;((/** @type {import('three').IUniform<number>} */ (this.mesh.material.uniforms.clock).value = e),
        this.eye.copy(n.position),
        this.up.set(0, 1, 0).applyQuaternion(n.quaternion),
        this.right.set(1, 0, 0).applyQuaternion(n.quaternion),
        (this.count = 0))
    }
    /** @param {import('three').Vector3Like} position @param {readonly [number, number, number, ...number[]]} e @param {number} o 亮度
     * @param {number} r @param {number} i @param {number} a @param {number} c */
    vertex(position, e, o, r, i, a, c) {
      let data = this.data,
        l = this.count++ * ce
      ;((data[l++] = position.x),
        (data[l++] = position.y),
        (data[l++] = position.z),
        (data[l++] = e[0] * o),
        (data[l++] = e[1] * o),
        (data[l++] = e[2] * o),
        (data[l++] = r),
        (data[l++] = i),
        (data[l++] = a),
        (data[l] = c))
    }
    /** @param {import('three').Vector3Like} n @param {import('three').Vector3Like} e @param {import('three').Vector3Like} o @param {import('three').Vector3Like} r
     * @param {readonly [number, number, number, ...number[]]} i @param {number} a @param {number} c */
    quad(n, e, o, r, i, a, c, s = -1, l = 1, p = 0) {
      if (this.count >= this.buffer.count || a < 0.001) return
      let f = c === kt.blade || c === kt.molten ? 0 : -1
      ;(this.vertex(n, i, a, s, f, c, p),
        this.vertex(e, i, a, l, f, c, p),
        this.vertex(o, i, a, l, 1, c, p),
        this.vertex(r, i, a, s, 1, c, p))
    }
    /** @param {import('three').Vector3Like} n @param {number} e @param {number} o @param {readonly [number, number, number, ...number[]]} r @param {number} i */
    flare(n, e, o, r, i, flare = kt.flare, c = 0) {
      let { a: s, b: l, c: p, d: f, up: u, right } = this
      ;(s.copy(n).addScaledVector(right, -e).addScaledVector(u, -o),
        l.copy(n).addScaledVector(right, e).addScaledVector(u, -o),
        p.copy(n).addScaledVector(right, e).addScaledVector(u, o),
        f.copy(n).addScaledVector(right, -e).addScaledVector(u, o),
        this.quad(s, l, p, f, r, i, flare, -1, 1, c))
    }
    /** @param {import('three').Vector3Like} n @param {import('three').Vector3Like} e @param {number} o @param {readonly [number, number, number, ...number[]]} r @param {number} i */
    line(n, e, o, r, i, flare = kt.flare, c = -1, s = 1) {
      let { a: l, b: p, c: f, d: u, normal, from } = this
      ;(normal.subVectors(e, n).cross(from.subVectors(this.eye, n)).setLength(o),
        l.subVectors(n, normal),
        p.subVectors(e, normal),
        f.addVectors(e, normal),
        u.addVectors(n, normal),
        this.quad(l, p, f, u, r, i, flare, c, s))
    }
    /** @param {import('three').Vector3Like} n @param {number} e @param {readonly [number, number, number, ...number[]]} o @param {number} r */
    disc(n, e, o, r, wave = kt.wave, a = 0) {
      let { x: c, y: s, z: l } = n
      ;(this.a.set(c - e, s, l - e),
        this.b.set(c + e, s, l - e),
        this.c.set(c + e, s, l + e),
        this.d.set(c - e, s, l + e),
        this.quad(this.a, this.b, this.c, this.d, o, r, wave, -1, 1, a))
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
  fragmentShader2 = `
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
    /** @param {import('three').Object3D} n */
    constructor(n) {
      ;(super(n, 3072),
        (this.mesh.name = 'Skill surfaces'),
        (this.mesh.renderOrder = 19),
        Object.assign(this.mesh.material, {
          fragmentShader: fragmentShader2,
          blending: Ke,
          blendSrc: Je,
          blendDst: tn,
        }))
    }
    /** @param {import('three').Vector3Like} n @param {import('three').Vector3Like} e @param {import('three').Vector3Like} o @param {import('three').Vector3Like} r
     * @param {readonly [number, number, number, ...number[]]} i @param {number} a @param {number} c @param {number} s */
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
    /** @param {import('three').Vector3Like} n @param {import('three').Vector3Like} e @param {import('three').Vector3Like} o @param {number} r @param {number} i
     * @param {readonly [number, number, number, ...number[]]} a @param {number} c @param {number} s */
    plane(n, e, o, r, i, a, c, s, l = 0) {
      ;(this.a.copy(n).addScaledVector(e, -r).addScaledVector(o, -i),
        this.b.copy(n).addScaledVector(e, r).addScaledVector(o, -i),
        this.c.copy(n).addScaledVector(e, r).addScaledVector(o, i),
        this.d.copy(n).addScaledVector(e, -r).addScaledVector(o, i),
        this.quad(this.a, this.b, this.c, this.d, a, c, s, -1, 1, l))
    }
  }

export { kt, Ct, dt, fe }
