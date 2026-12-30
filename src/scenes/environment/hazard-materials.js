/** @import * as E from './contracts.ts' */
// 场地攻击的着色和实例数据。
/** @import * as THREE from 'three' */
import { shaderSource2, vertexSource3, vertexSource4, vertexSource5 } from '../../shaders/environment-sources.ts'
import { F as la, J as To } from '../../animation/lion.js'
import { seededRandom } from '../../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Ic as Vector3,
  Sc as Object3D,
  Sd as ge,
  Vc as Color,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  j as be,
  m as De,
  nc as Re,
  nd as Mesh,
  sd as InstancedBufferAttribute,
  td as InstancedMesh,
  ue as PointLight,
} from '../../vendor/three-webgl.js'
import { clamp, smoothStep, easeOutCubic, q as TAU } from '../../animation/idle.ts'
import { nn, Ea } from './animation-data.js'

var Yn = shaderSource2,
  ln = 144,
  _r = 64,
  Oc = (/** @type {E.Layout} */ { radius }) =>
    Yn +
    `
  attribute vec4 origin, bounds, state;
  varying vec2 coord;
  varying vec3 emission;
  varying float opacity, shard;

  vec4 seed(float id) {
    vec4 n=fract((id+.23)*vec4(.1031,.103,.0973,.1099));
    n+=dot(n,n.wzxy+33.33);
    return fract((n.xxyz+n.yzzw)*n.zywx);
  }
  void main(){
    float index=mod(float(gl_InstanceID),${ln}.);
    vec4 rnd=seed(index+state.y*11.+bounds.w*37.);
    bool arc=bounds.z>0.;
    float lengthEdge=arc?2.*bounds.x*bounds.z:2.*bounds.y;
    float amount=ceil(clamp(lengthEdge*4.5,27.,${ln}.));
    bool burst=state.w>0.;
    float power=abs(state.w);
    float duration=.44+.39*rnd.x;
    float f=burst ? clamp((state.z-rnd.z*.05)/duration,0.,1.) : fract(state.z*(.72+rnd.x*.63)+rnd.z);
    if(index>=amount || f<=.0001 || f>=.9999){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float pos=(index+rnd.y)/amount;
    float spread=6.283185*rnd.w;
    float angle=arc?(pos*2.-1.)*bounds.z:0.;
    vec2 radial=vec2(sin(angle),cos(angle));
    vec2 tangent=vec2(radial.y,-radial.x);
    vec2 edge=arc?radial*bounds.x:vec2(sign(rnd.z-.5)*bounds.x,pos*bounds.y);
    if(!arc) {
      radial=vec2(sign(rnd.z-.5),0.);
      tangent=vec2(0.,1.);
    }
    float h;
    vec2 lateral;
    vec2 velocity;
    float lift;
    if(burst){
      float peak=(.51+2.34*rnd.w)*power;
      h=4.*peak*f*(1.-f);
      lift=4.*peak*(1.-2.*f);
      velocity=radial*(rnd.x*2.9-.77)+tangent*(rnd.y-.5)*3.65;
      lateral=velocity*f;
    } else {
      float twist=f*4.6+spread;
      lift=power*(.36+1.41*rnd.x);
      h=lift*f;
      velocity=tangent*(.63+rnd.w)-radial*sin(twist)*.67;
      lateral=tangent*(.63+rnd.w)*f+radial*cos(twist)*(.068+.17*f);
    }
    mat2 rot=mat2(origin.w,-origin.z,origin.z,origin.w);
    vec2 ground=origin.xy+rot*(edge+lateral);
    if(dot(ground,ground)>${(radius + 0.6) ** 2}){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec4 eye=viewMatrix*vec4(ground.x,.06+h,ground.y,1.);
    vec2 delta=rot*velocity;
    vec2 dir=(mat3(viewMatrix)*vec3(delta.x,lift,delta.y)).xy;
    float speed=length(dir);
    dir/=max(.001,speed);
    vec2 perp=vec2(dir.y,-dir.x);
    shard=step(.8,rnd.y);
    float size=(.025+.041*rnd.z)*(1.+shard*.82)*(.8+.2*sin(spread+f*18.));
    float trail=burst ? .073+speed*.036 : .044+speed*.055;
    eye.xy+=perp*position.x*size+dir*position.y*trail;
    coord=position.xy;
    emission=mix(flame(state.x,state.y),core(state.x,state.y),rnd.x*.72);
    opacity=smoothstep(.1,1.56,-eye.z)*sin(3.141592*f)*(burst?1.26:.84);
    gl_Position=projectionMatrix*eye;
  }
`,
  fragmentShader3 = `
  varying vec2 coord;
  varying vec3 emission;
  varying float opacity, shard;
  void main(){
    vec2 p=abs(coord);
    float d=mix(p.x*1.82+p.y*.89,p.x+p.y,shard);
    float coal=1.-smoothstep(.07,.62,d);
    float glow=1.-smoothstep(.09,1.,dot(p,p));
    float slash=shard*(1.-smoothstep(.34,.38,d));
    vec3 c=emission*(.81+.19*glow)+vec3(.84,.75,.57)*coal;
    gl_FragColor=vec4(c,opacity*(.19*glow+.72*coal+.54*slash));
    #include <colorspace_fragment>
  }
`
function jr(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new ge(2, 2)
  ;(instancedBufferGeometry.setIndex(geometry.index), instancedBufferGeometry.setAttribute('position', geometry.attributes.position))
  function r(/** @type {string} */ y) {
    let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(_r * 4), 4, !1, ln)
    return (instancedBufferGeometry.setAttribute(y, instancedBufferAttribute.setUsage(Re)), instancedBufferAttribute)
  }
  let a = r('origin'),
    s = r('bounds'),
    i = r('state'),
    mesh = new Mesh(
      instancedBufferGeometry,
      new ShaderMaterial({
        uniforms: {
          arenaRadius: {
            value: e.radius,
          },
        },
        vertexShader: Oc(e),
        fragmentShader: fragmentShader3,
        transparent: !0,
        blending: De,
        depthWrite: !1,
        side: be,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = 'Lion \xB7 fire showers'),
    (mesh.frustumCulled = !1),
    (mesh.visible = !1),
    (mesh.renderOrder = 6),
    n.add(mesh))
  /** @type {E.Attack|null|undefined} */
  let l,
    born = 0,
    d = 0,
    edge = 0,
    set = new Set(),
    /** @type {{zone:E.Outline;kind:number;id:number;born:number;power:number;edge:number}[]} */
    c = []
  function f(/** @type {E.Outline} */ y, /** @type {number} */ v, /** @type {number} */ u, /** @type {number} */ w, /** @type {number} */ b, /** @type {number} */ x) {
    if (d >= _r) return
    let { x: T, z: S, yaw = 0 } = y
    ;(a.setXYZW(d, T, S, Math.sin(yaw), Math.cos(yaw)),
      y.shape === 'arc'
        ? s.setXYZW(d, /** @type {number} */ (y.outer), y.inner ?? 0, y.arc ?? Math.PI, x)
        : s.setXYZW(d, /** @type {number} */ (y.width), /** @type {number} */ (y.length), 0, x),
      i.setXYZW(d, v, u, w, b),
      d++)
  }
  return {
    begin(/** @type {E.Attack|null|undefined} */ y, /** @type {number} */ v) {
      ;(v < born && (c.length = 0), (v < born || l !== y) && set.clear(), (l = y), (born = v), (edge = d = 0))
    },
    add(/** @type {E.Outline} */ y, /** @type {number} */ kind, /** @type {number} */ u) {
      let power = kind === 1 ? 0.29 : Math.min(1.37, 0.51 + u * 0.27)
      ;(f(y, kind, /** @type {E.Attack} */ (l).id, /** @type {E.Attack} */ (l).elapsed, -Math.min(2.4, u), edge),
        y.active &&
          !set.has(edge) &&
          (set.add(edge),
          c.push({
            zone: {
              ...y,
            },
            kind,
            id: /** @type {E.Attack} */ (l).id,
            born,
            power,
            edge,
          })),
        edge++)
    },
    flush() {
      for (; c.length && born - c[0].born > 0.89;) c.shift()
      for (let y of c) f(y.zone, y.kind, y.id, born - y.born, y.power, y.edge)
      ;((mesh.visible = d > 0),
        (instancedBufferGeometry.instanceCount = d * ln),
        d && (a.needsUpdate = s.needsUpdate = i.needsUpdate = !0))
    },
  }
}
var vertexShader3 = vertexSource3,
  Te = `
  float ember(vec2 p) {
    vec3 n=fract(p.xyx*vec3(.1031,.103,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float wind(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(ember(i),ember(i+vec2(1.,0.)),f.x),
               mix(ember(i+vec2(0.,1.)),ember(i+1.),f.x),f.y);
  }
  float wisp(float d,float width) {
    float aa=clamp(fwidth(d),.003,.14);
    return (1.-smoothstep(width*.42,width+aa,abs(d)))*min(1.,1.65*width/aa);
  }
`,
  Xn = `
  const vec3 mint=vec3(.052,1.25,.39);
  float inward(float edge,float travel){
    float wing=abs(fract(travel*.62)-.5);
    return wisp(edge+.51-1.84*wing,.059)*(1.-smoothstep(.155,.2,wing));
  }
`,
  qr =
    Te +
    Yn +
    `
  uniform float moveId, progress, seconds, release;
  varying vec2 local;
  varying vec2 floorPoint;
  varying vec4 shape;
  varying vec4 phase;

  vec3 tint() { return flame(phase.x,moveId); }
  vec3 peak() { return core(phase.x,moveId); }
`,
  Nc = (/** @type {E.Layout} */ { radius }) =>
    qr +
    Xn +
    `
  uniform sampler2D marble;
  float split(vec2 p){
    vec2 cell=floor(p), v=fract(p);
    vec2 nearest=vec2(4.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 n=vec2(float(x),float(y));
      vec2 jitter=vec2(ember(cell+n),ember(cell+n+57.3))-.5;
      vec2 delta=n+.5+.79*jitter-v;
      float q=dot(delta,delta);
      nearest=vec2(min(nearest.x,q),min(nearest.y,max(nearest.x,q)));
    }
    return nearest.y-nearest.x;
  }

  vec2 seal(float r,float a,float edge,float grain){
    float outer=max(.01,shape.x);
    float girth=max(.001,shape.x-shape.y);
    float radius=r/outer;
    float charge=progress*progress;
    float count=moveId<13.?8.:(moveId<25.?12.:16.);
    float spin=moveId<26.?1.:-1.;
    float phaseAngle=a+spin*(.36*seconds+.61*charge);
    float petal=abs(fract(phaseAngle*count*.159155+.5)-.5)*2.;
    float scar=abs(edge+.31+.19*petal);
    float filigree=wisp(scar,.022)+.7*wisp(edge+.18,.018);
    float ring=wisp(edge+.67,.014);
    float crest=1.-smoothstep(.38,.44,petal);
    float compass=max(0.,1.-abs(edge+.42)*2.);
    float ray=wisp(petal*r,.043)*compass;
    float diamond=abs(edge+.41)+petal*.48;
    float ornament=filigree+ring*crest+ray+wisp(diamond-.16,.024);
    float sector=a*count*.5+spin*(r*1.84-seconds*2.73)+grain*.63;
    float helix=wisp(sin(sector),.057)*smoothstep(.13,.52,radius);
    float countdown=wisp(r-(shape.y+girth*(1.-charge)),.045);
    float breath=pow(.5+.5*cos(sector),4.)*smoothstep(.08,.6,radius);
    float space=smoothstep(.61,1.48,girth);
    return vec2(space*(ornament+.54*helix+.81*countdown),breath*space);
  }

  vec2 current(float edge,float grain){
    float speed=moveId==20.?-1.:1.;
    float dash=local.y-speed*seconds*4.4;
    float wing=abs(local.x);
    float taper=smoothstep(.31,1.02,shape.x);
    float wave=abs(fract((dash+wing*.64)*.55)-.5);
    float flight=wisp(wave-.12,.022)*(1.-smoothstep(.09,.63,wing))*taper;
    float rip=.38*grain+.22*sin(dash*2.1)+.09*sin(dash*4.7);
    float braid=wisp(edge+.23+rip*.46,.025)+.72*wisp(edge+.15,.016);
    float tooth=wisp(fract(dash*.77+wing*.83)-.5,.028)*exp(abs(min(0.,edge))*-2.4);
    float tail=pow(.5+.5*cos(dash*2.3+wing*2.6+grain),4.);
    return vec2(.77*braid+.82*tooth+flight,.78*tail);
  }

  float pad(vec2 p, vec2 center, vec2 span){
    return 1.-smoothstep(.68,1.09,length((p-center)/span));
  }
  void main(){
    if(dot(floorPoint,floorPoint)>${(radius + 0.024) ** 2}) discard;
    bool roundEdge=shape.z>0.;
    float r=length(local);
    float a=atan(local.x,local.y+.000001);
    float edge=max(abs(local.x)-shape.x,max(-local.y,local.y-shape.y));
    if(roundEdge){
      edge=r-shape.x;
      if(shape.y>0.)edge=max(edge,shape.y-r);
      if(shape.z<3.14159)edge=max(edge,(abs(a)-shape.z)*r);
    }
    if(edge>.49)discard;
    float inside=1.-smoothstep(-.043,.028,edge);
    float line=wisp(edge,.029);
    float halo=exp(-abs(edge)*8.);
    float q=roundEdge?r:local.y;
    float travel=roundEdge?a*shape.x:local.y;
    vec2 rock=floorPoint;
    float grain=texture2D(marble,rock*.25).r;
    float broad=wind(rock*.79+moveId);
    float vein=wind(rock*4.41+grain*.43);
    float rough=.67*broad+.33*vein;
    float flash=phase.y*exp(-release*5.7);
    float incandescence=smoothstep(.46,.99,progress);
    float onset=.36+.64*smoothstep(0.,.13,progress);
    float rush=wind(vec2(travel*1.36-11.*seconds,moveId));
    float runner=smoothstep(.57,.98,rush);
    float thread=wisp(edge+.058+(rough-.48)*.29+(grain-.64)*.11,.014);
    float heat=onset*(.21+.49*incandescence+.29*phase.y+.56*flash);
    float branch=0.;
    float broken=0.;
    if(inside>.0 && phase.x<2.5){
      vec2 warp=vec2(broad+.33*vein,.26*grain+.17*vein);
      float shear=split(rock*1.23+warp*.68);
      float lead=clamp(q/(roundEdge?max(shape.x,.01):max(shape.y,.01)),0.,1.);
      float spread=incandescence*.46+progress*.68+.37*phase.y;
      float fill=smoothstep(-.1,.23,spread-lead*.66-.53*broad);
      float crack=(1.-smoothstep(.006,.043+flash*.043,shear))*fill;
      float hairline=(1.-smoothstep(.007,.034,abs(vein-.55)))*smoothstep(.5,.92,broad);
      branch=inside*(crack*(.27+.73*vein)+hairline*fill*.57);
      broken=inside*(1.-smoothstep(.013,.132,shear))*fill;
    }
    float scorch=inside*(.14+.13*progress+.079*phase.y)*(.41+rough);
    float undercut=wisp(edge+.024,.063)*.49;
    vec3 surface=mix(vec3(.047,.013,.008),vec3(.23,.057,.023),rough);
    if(phase.x==1.)surface=vec3(.011,.047,.075);
    vec3 fire=tint();
    vec3 hot=mix(peak(),vec3(1.59,1.49,1.31),flash);
    vec2 sigil=roundEdge ? seal(r,a,edge,broad) : current(edge,broad);
    float pulse=inside*sigil.x*onset*(.4+.38*progress+.34*phase.y);
    float corona=inside*sigil.y*(.41+.59*rough)*(.25+.46*incandescence);
    float lip=exp(-abs(edge)*3.9);
    surface=mix(surface,fire*.067,.51);
    if((moveId>=26. && moveId<=30.) || moveId>=37.)surface=vec3(.023,.005,.042)*(.63+rough);
    float energy=onset*(line*(.6+.3*rough+.74*runner)+thread*(.32+.61*runner));
    energy+=branch*heat*(.85+flash*.47)+halo*heat*(.16+.35*runner);
    energy+=pulse+corona*.31+lip*(.12+.19*incandescence);
    float amber=inside*(.13+.39*flash)*heat*rough;
    vec3 c=mix(surface,fire,clamp(energy+amber,0.,1.));
    c+=hot*(max(0.,energy-.61)+flash*.38*inside*rough);
    c+=hot*(pulse*.38+lip*runner*.41);
    float opacity=scorch+onset*(.31*halo+undercut)+energy*.64+broken*.21+corona*.21;
    opacity+=inside*(.083+.076*progress);
    if(phase.x==2.){
      float glint=wisp(edge+.093,.036);
      c+=hot*glint;
      opacity+=glint;
    }
    if(phase.x==3.) {
      float across=abs(local.x)-shape.x;
      float path=roundEdge || across>max(-local.y,local.y-shape.y)?travel:local.x;
      float arrow=inward(edge,path);
      c=vec3(.004,.085,.037)+mint*(line+.33*halo+arrow)+peak()*.28*runner*line;
      opacity=.57*inside+line*.91+halo*.21+arrow;
    }
    if(phase.x==4.) {
      float dash=1.-smoothstep(.24,.34,abs(fract(travel*1.47)-.5));
      c=vec3(.94,.78,.57);
      opacity=(.72*line+.25*halo)*dash;
    }
    if(moveId==8.){
      vec2 p=vec2(abs(local.x),local.y)/shape.x;
      float paw=pad(p,vec2(0.,-.18),vec2(.41,.26))
        +pad(p,vec2(.23,-.32),vec2(.23,.22))
        +pad(p,vec2(.16,.021),vec2(.2,.21))
        +pad(p,vec2(.166,.524),vec2(.143,.217))
        +pad(p,vec2(.48,.291),vec2(.15,.204));
      paw=min(1.,paw)*onset*(1.-flash);
      c=mix(c,vec3(.024,.011,.014),paw);
      opacity+=paw*.41;
    }
    if(moveId==29.){
      float mirror=1.-smoothstep(.32,.46,r);
      c=mix(c,vec3(.009,.012,.045)+wisp(r-.39,.015),mirror);
      opacity+=mirror*.53;
    }
    if(moveId==15.){
      float hand=wisp((a-mix(-shape.z,shape.z,progress))*r,.082)*inside;
      c=mix(c,vec3(.031,.018,.042),hand);
      opacity+=hand*.76;
    }
    gl_FragColor=vec4(c,min(.975,opacity));
    #include <colorspace_fragment>
  }
`,
  Qc = (/** @type {E.Layout} */ { radius }) =>
    qr +
    `
  void main() {
    if(dot(floorPoint,floorPoint)>${(radius + 0.024) ** 2}) discard;
    float h=local.y;
    float x=local.x+moveId;
    float drift=x-seconds*2.75;
    float flash=phase.y*exp(-release*4.3);
    float lit=.33+.31*smoothstep(.18,.95,progress)+phase.y*.26+flash*.54;
    float warp=wind(vec2(drift*.89,h*1.43-seconds*2.8));
    float blend=wind(vec2(x*3.7+warp*2.2,h*4.7-seconds*4.3));
    float pulse=wind(vec2(x*.63-seconds*8.3,h*1.47+moveId));
    float fireline=x*1.31+.34*sin(drift*2.2)+h*(1.6*warp+.42*cos(x*1.4+seconds*3.6));
    float volume=wind(vec2(fireline,2.6*h-seconds*3.74));
    float lace=wind(vec2(fireline*3.7+volume*2.4,5.1*h-seconds*6.5));
    float tongue=.09+.42*warp+.32*volume+.19*lace;
    float hot=1.-smoothstep(tongue-.29,tongue+.04,h);
    float silk=wisp(h-.52*warp-.19*blend,.018)+.7*wisp(h-.32*warp+.11*blend,.026);
    float base=exp(-h*7.);
    float licks=pow(max(0.,blend*.44+volume*.59),3.)*hot;
    float sparks=pow(pulse,7.)*silk;
    float tilt=x*1.44+12.7*h-seconds*7.1+warp*2.;
    float spin=sin(tilt);
    float first=wisp(spin,.069);
    float veil=exp(-abs(spin)*3.1);
    float helix=(first+.41*veil)*smoothstep(.09,.78,pulse)*(1.-smoothstep(.62,.96,h));
    float edge=wisp(h-tongue+.13,.019)*smoothstep(.28,.68,volume);
    float streak=helix+silk*.44+edge*.79;
    float density=.76*base+.53*hot*volume+licks+.57*streak+sparks*1.4;
    vec3 light=tint();
    vec3 c=mix(light*.23,light,smoothstep(.02,.61,density));
    c+=peak()*(.63*base+.62*streak+.47*licks+.32*flash*hot);
    float alpha=lit*density;
    if(phase.x==1.) {
      float wing=abs(fract(local.x*.53)-.5);
      float tip=h+3.17*wing;
      float arrows=(wisp(tip-.45,.075)+wisp(tip-.865,.075))*(1.-smoothstep(.1,.132,wing));
      c=mix(c,vec3(.49,1.12,1.57),arrows);
      alpha+=arrows;
    } else {
      float spacing=moveId==41. ? .86 : .53;
      float rib=wisp(fract(local.x*spacing)-.5,.023);
      c+=peak()*.65*rib;
      alpha*=1.-.54*smoothstep(.17,.6,h);
      alpha+=rib*(.36+.34*lit);
    }
    alpha*=1.-smoothstep(.86,1.,h);
    gl_FragColor=vec4(c,min(.93,alpha)*smoothstep(.63,2.4,distance(cameraPosition.xz,floorPoint)));
    #include <colorspace_fragment>
  }
`
function Ir(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {E.Uniforms} */ uniforms, /** @type {boolean} */ t) {
  let r = t ? 64 : 32,
    instancedBufferGeometry = new InstancedBufferGeometry(),
    geometry = new ge(2, 2, t ? 112 : 1, t ? 8 : 1)
  instancedBufferGeometry.setIndex(geometry.index)
  for (let h of ['position', 'uv']) instancedBufferGeometry.setAttribute(h, geometry.attributes[h])
  let i = ['origin', 'bounds', 'state'].map((h) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(r * 4), 4)
      return (instancedBufferAttribute.setUsage(Re), instancedBufferGeometry.setAttribute(h, instancedBufferAttribute), instancedBufferAttribute)
    }),
    mesh = new Mesh(
      instancedBufferGeometry,
      new ShaderMaterial({
        uniforms,
        defines: t
          ? {
              WALL: 1,
            }
          : {},
        vertexShader: vertexShader3,
        fragmentShader: t ? Qc(e) : Nc(e),
        transparent: !0,
        side: be,
        depthWrite: !1,
        forceSinglePass: !0,
      }),
    )
  ;((mesh.name = t ? 'Lion \xB7 moving edges' : 'Lion \xB7 threat outlines'),
    (mesh.renderOrder = t ? 5 : 3),
    (mesh.frustumCulled = !1),
    n.add(mesh))
  let instanceCount = 0
  return {
    add(/** @type {E.Outline} */ h, /** @type {number} */ d, g = 0, m = 0) {
      let { x: c, z: f, yaw = 0, active = !1 } = h
      ;(i[0].setXYZW(instanceCount, c, f, Math.sin(yaw), Math.cos(yaw)),
        h.shape === 'arc'
          ? i[1].setXYZW(instanceCount, /** @type {number} */ (h.outer), h.inner ?? 0, h.arc ?? Math.PI, 0)
          : i[1].setXYZW(instanceCount, /** @type {number} */ (h.width), /** @type {number} */ (h.length), 0, m),
        i[2].setXYZW(instanceCount, d, Number(active), g, 0),
        instanceCount++)
    },
    flush() {
      if (((instancedBufferGeometry.instanceCount = instanceCount), (mesh.visible = instanceCount > 0), instanceCount)) for (let h of i) h.needsUpdate = !0
      instanceCount = 0
    },
  }
}
/** @type {Record<string,number>} */
var Wr = {
    high: 0,
    low: 1,
    gold: 2,
    safe: 3,
    guide: 4,
  },
  map3 = new Map([
    ['snare', 0.89],
    ['thunderhead', 2.8],
    ['molt', 2.1],
    ['red-wind', 2.82],
    ['shadow-bite', 1.63],
    ['meridian', 4.6],
    ['compass-rose', 3.3],
    ['needles-eye', 2.1],
    ['halo', 2.6],
    ['scissors', 4.22],
    ['glass-house', 3.57],
    ['pinwheel', 2.7],
    ['last-breath', 2.47],
  ])
/** @param {E.Layout} options @param {E.Attack} e @param {(zone:E.Outline)=>void} o */
function Nn({ radius }, e, o) {
  if (e.sunMarks)
    for (let sunMark of e.sunMarks) {
      let a = la(sunMark, e.elapsed)
      a && o(a)
    }
  if (e.zones) {
    if (e.key === 'fault-line') {
      let r = 0
      for (; r < e.zones.length;) {
        let zone = e.zones[r],
          s = r + 1
        for (; s < e.zones.length && e.zones[s].active === zone.active;) s++
        let { x: i, z: p, yaw, width, kind, shape, active } = zone
        ;(o({
          x: i,
          z: p,
          yaw,
          width,
          kind,
          shape,
          active,
          length: zone.length * (s - r),
        }),
          (r = s))
      }
      return
    }
    for (let zone2 of e.zones) zone2.kind !== 'flood' && o(zone2)
    return
  }
  let resolved = e.resolved
  if (e.track) {
    if (
      (o({
        ...e.track,
        shape: 'strip',
        width: e.reach,
        kind: 'high',
        active: resolved,
      }),
      e.key === 'black-noon' && !resolved)
    ) {
      let { x: r, z: a, yaw: yaw2 } = e.track,
        i = e.wave ?? -4
      o({
        x: r + Math.sin(yaw2) * i - Math.cos(yaw2) * radius * 2,
        z: a + Math.cos(yaw2) * i + Math.sin(yaw2) * radius * 2,
        yaw: yaw2 + Math.PI / 2,
        length: radius * 4,
        width: To.width / 2,
        shape: 'strip',
        kind: 'low',
        active: e.elapsed >= 0.81,
      })
    }
  } else
    o({
      ...(e.key === 'pounce' || e.key === 'hunt-pounce' ? e.target : e.origin),
      yaw: e.direction,
      shape: 'arc',
      outer: e.reach,
      arc: e.arc ?? Math.PI,
      kind:
        e.key === 'gold-claw' || e.key === 'hunt-swipe' ? 'gold' : e.key === 'tail-scythe' ? 'low' : 'high',
      active: resolved,
    })
}
function Ur(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
  let o = {
      arenaRadius: {
        value: e.radius,
      },
      progress: {
        value: 0,
      },
      seconds: {
        value: 0,
      },
      moveId: {
        value: 0,
      },
      release: {
        value: 0,
      },
      marble: {
        value: e.paving(n)?.map ?? null,
      },
    },
    t = Ir(n, e, o, !1),
    r = Ir(n, e, o, !0),
    a = jr(n, e),
    /** @type {E.Outline[]} */
    s = [],
    /** @type {E.Outline[]} */
    i = [],
    /** @type {E.Outline[]} */
    p = [],
    /** @type {E.Outline[]} */
    l = [],
    h = [s, i, p, l],
    /** @type {E.Attack} */
    d
  function g(/** @type {E.Outline} */ m) {
    let { key } = d,
      f = Wr[m.kind],
      y = m.kind === 'low'
    if (
      (m.kind === 'safe'
        ? l.push(m)
        : m.active
          ? (y ? i : p).push(m)
          : y || m.kind === 'guide'
            ? t.add(m, f)
            : s.push(m),
      f >= 3 || (key === 'scissors' && m.shape === 'arc'))
    )
      return
    let v = m.shape === 'arc',
      u = map3.get(key),
      w = Math.max(1.48, u ?? 0),
      b = m.active ? 1 : 0.19 + 0.81 * o.progress.value,
      x = y ? (key === 'tail-scythe' ? 0.38 : To.height) : Math.max(1.08, w * b)
    ;(a.add(m, f, x),
      !(key === 'fracture' && !m.active && !y) &&
        (v || u || y
          ? (r.add(m, f, x),
            key === 'halo' &&
              r.add(
                {
                  ...m,
                  outer: m.inner,
                },
                f,
                x,
              ))
          : (r.add(m, f, x, -/** @type {number} */ (m.width)), r.add(m, f, x, /** @type {number} */ (m.width)))))
  }
  return (/** @type {E.Attack|null|undefined} */ m, /** @type {number} */ c) => {
    if ((a.begin(m, c), m && !m.shade)) {
      ;((o.progress.value = clamp(/** @type {E.Attack} */ (m).elapsed / /** @type {E.Attack} */ (m).wind)),
        (o.seconds.value = c),
        (o.release.value = Math.max(0, /** @type {E.Attack} */ (m).elapsed - /** @type {E.Attack} */ (m).wind)),
        (o.moveId.value = /** @type {E.Attack} */ (m).id),
        (d = /** @type {E.Attack} */ (m)),
        Nn(e, /** @type {E.Attack} */ (m), g))
      for (let f of h) {
        for (let y of f) t.add(y, Wr[y.kind])
        f.length = 0
      }
    }
    ;(t.flush(), r.flush(), a.flush())
  }
}
var Fo = 111,
  pn = 69,
  Hc = new Set([
    'red-wind',
    'black-marble',
    'false-moon',
    'orbit',
    'black-rain',
    'shadow-bite',
    'high-water',
    'moving-shelter',
    'glass-house',
    'duskfall',
    'last-breath',
    'fracture',
  ]),
  $t = new Set([
    'pounce',
    'hunt-pounce',
    'bank-shot',
    'overrun',
    'burrow',
    'compass-rose',
    'black-noon',
    'the-long-jump',
  ]),
  $c = new Color(1, 0.245, 0.026),
  Jc = new Color(0.427, 0.079, 1),
  Kc = new Color(0.058, 0.65, 1),
  e0 = new Color(1, 0.054, 0.093),
  t0 = new Set(['tail-scythe', 'black-noon', 'compass-rose']),
  o0 = new Set([
    'snare',
    'sundial',
    'skewer',
    'stone-skip',
    'fault-line',
    'broadside',
    'scissors',
    'the-long-jump',
    'glass-house',
    'gutter',
    'sun-dog',
    'duskfall',
    'pinwheel',
    'tax-of-light',
    'last-breath',
    'fracture',
  ])
function _o(/** @type {string} */ n) {
  return t0.has(n) ? Kc : Hc.has(n) ? Jc : o0.has(n) ? e0 : $c
}
var n0 = new Set(['black-rain', 'duskfall', 'sunspots', 'totality', 'moving-shelter']),
  s0 = new Set(['tail-scythe', 'sundial', 'orbit', 'halo', 'pinwheel', 'false-moon', 'compass-rose'])
function Lr(/** @type {E.Attack} */ n) {
  return nn(n) ? 3 : n0.has(n.key) ? 2 : s0.has(n.key) ? 1 : 0
}
function fn(/** @type {E.Attack} */ n, /** @type {E.Point&{yaw?:number}} */ e) {
  return n.track?.yaw ?? n.direction ?? e.yaw ?? 0
}
var vertexShader4 = vertexSource4,
  fragmentShader4 =
    Te +
    `
  uniform vec3 hue;
  uniform float seconds, force, outflow;
  varying vec4 flame;
  varying float distanceFade;
  void main(){
    float s=flame.x;
    float x=flame.y;
    float seed=flame.z;
    float along=s*4.-seconds*4.2+seed;
    float twist=wind(vec2(along,x*.89+seed));
    float jet=wind(vec2(along*1.52+twist,x*3.+twist*2.));
    float silk=wind(vec2(along*3.+jet,x*11.+twist*5.));
    float bend=x+.63*(twist-.5)+.24*(jet-.5);
    float plume=smoothstep(.14,.87,.29*twist+.44*jet+.27*silk+.27*(1.-s)-abs(bend)*.58);
    float tongue=wisp(bend+.19*(silk-.5),.021+.08*jet);
    float gilt=wisp(bend-.61*(jet-.52)-.25,.031)*(.33+silk);
    float fold=exp(-abs(bend)*4.1);
    float stroke=tongue+.59*gilt+.25*fold;
    vec3 hot=mix(vec3(1.,.59,.19),vec3(.85,.8,1.),hue.b);
    vec3 fire=hue*(plume*1.36+3.2*stroke+.94*fold)+hot*(tongue*2.6+gilt*1.4);
    vec3 body=mix(vec3(.012,.003,.029),fire,clamp(stroke+plume*.91,0.,1.));
    float envelope=smoothstep(0.,.16,s)*(1.-smoothstep(.72,1.,s))*(1.-smoothstep(.77,1.,abs(x)));
    float opacity=clamp(.91*plume+stroke+fold*.41,0.,1.)*envelope*force*distanceFade;
    gl_FragColor=vec4(body,opacity);
    #include <colorspace_fragment>
  }`
function i0(/** @type {THREE.Scene} */ n, /** @type {E.Uniforms} */ uniforms) {
  let geometry = new ge(2, 2, 46, 1),
    instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(geometry.index),
    instancedBufferGeometry.setAttribute('position', geometry.attributes.position),
    instancedBufferGeometry.setAttribute('uv', geometry.attributes.uv),
    (instancedBufferGeometry.instanceCount = 18))
  let shaderMaterial = new ShaderMaterial({
      uniforms,
      vertexShader: vertexShader4,
      fragmentShader: fragmentShader4,
      transparent: !0,
      depthWrite: !1,
      side: be,
      forceSinglePass: !0,
      toneMapped: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return ((mesh.name = 'Solar prominences'), (mesh.frustumCulled = !1), (mesh.renderOrder = 5), n.add(mesh), mesh)
}
function c0(/** @type {THREE.Scene} */ n, /** @type {E.Uniforms} */ uniforms) {
  let shaderMaterial = new ShaderMaterial({
      uniforms,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader:
        Te +
        `
      varying vec2 p;
      uniform float seconds, force, outflow;
      uniform vec3 hue;
      void main(){
        float r=length(p);
        if(r>1.)discard;
        float a=atan(p.y,p.x+.0001);
        vec2 radial=p/max(r,.00001);
        float eddy=wind(radial*6.+seconds*.72);
        float rays=wind(radial*29.+eddy*1.7-r*3.+seconds*1.1);
        float thread=wind(radial*66.+eddy*3.+rays*1.8-r*5.+seconds*.85);
        float rim=.183+.006*eddy;
        float d=r-rim;
        float outside=smoothstep(-.008,.002,d);
        float flare=exp(-abs(d)*7.)*(.34+2.1*rays*rays+1.7*pow(thread,4.));
        float band=wisp(d,.009);
        float bend=p.y+.026*sin(a+.96*seconds)*p.x;
        float streak=exp(-abs(bend)*94.)*pow(max(0.,1.-abs(p.x)),1.7);
        vec3 shade=hue*(flare*2.6+band*9.+streak*4.);
        shade+=vec3(1.,.76,.43)*(band*4.7+flare*.21+streak*2.3);
        float opacity=clamp(.075+flare+.72*streak+band,0.,1.)*(1.-smoothstep(.52,1.,r));
        gl_FragColor=vec4(mix(vec3(.003,.001,.008),shade,outside),force*mix(1.,opacity,outside));
        #include <colorspace_fragment>
      }`,
    }),
    mesh = new Mesh(new ge(2, 2), shaderMaterial)
  return ((mesh.name = 'Crown eclipse'), (mesh.renderOrder = 6), n.add(mesh), mesh)
}
function Rr(/** @type {THREE.Scene} */ n, /** @type {E.Model} */ e) {
  let o = {
      gesture: {
        value: 0,
      },
      seconds: {
        value: 0,
      },
      force: {
        value: 0,
      },
      outflow: {
        value: 0,
      },
      spin: {
        value: 0,
      },
      span: {
        value: 0,
      },
      scatter: {
        value: 0,
      },
      shoulder: {
        value: new Vector3(),
      },
      crest: {
        value: new Vector3(),
      },
      forward: {
        value: new Vector3(),
      },
      hue: {
        value: new Color(),
      },
    },
    t = i0(n, o),
    r = c0(n, o),
    color = new Color(0.27, 0.099, 0.011),
    pointLight = new PointLight(16754762, 0, 8, 2),
    objectByName = /** @type {THREE.Object3D} */ (e.root.getObjectByName('Chest')),
    p = /** @type {THREE.SkinnedMesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>[]} */ (e.root
      .getObjectsByProperty('isSkinnedMesh', !0))
      .filter((h) => ['Inlay', 'Gold', 'Silk'].includes(h.material.name))
      .map((h) => ({
        material: h.material,
        base: h.material.emissive.clone(),
        power: h.material.name === 'Silk' ? 2.6 : h.material.name === 'Inlay' ? 1.36 : 0.23,
      })),
    matches = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  return (
    n.add(pointLight),
    (/** @type {E.Frame} */ h, /** @type {THREE.PerspectiveCamera} */ d) => {
      let g = h.hunt && !h.integrated ? null : h.attack,
        m = g ? clamp(g.elapsed / g.wind) : 0,
        c = g ? smoothStep((g.elapsed - g.wind) / (g.caught ? 0.18 : 0.45)) : 0,
        f = g && Ea(g),
        y = f ? 1 : g && $t.has(g.key) ? 0.85 : 0.54,
        v =
          (0.23 + 0.77 * smoothStep(m * 1.22)) *
          smoothStep((g?.elapsed ?? 0) / 0.16) *
          (1 - c) *
          y *
          (matches ? 0.64 : 1)
      ;((t.visible = v > 0.015), (r.visible = t.visible && e.orb.visible))
      for (let { material, base, power } of p)
        (material.emissive.copy(base),
          g &&
            material.emissive
              .copy(_o(g.key))
              .multiplyScalar(v * power)
              .add(base),
          h.profile && material.name === 'Silk' && material.emissive.add(color))
      if (((pointLight.intensity = 0), h.profile && h.phase === 'exposed'))
        return (
          pointLight.position.set(/** @type {E.Point} */ (h.sun).x, 0.94, /** @type {E.Point} */ (h.sun).z),
          pointLight.color.setHex(16757829),
          (pointLight.intensity = matches ? 4 : 4 + 0.45 * Math.sin(4 * h.time)),
          0
        )
      if (!t.visible) return 0
      let u = o
      return (
        (u.seconds.value = h.time),
        (u.force.value = v),
        (u.outflow.value = c),
        (u.span.value = (f ? 3.12 : 1.75) * (0.38 + 0.69 * v + c * 0.57)),
        (u.scatter.value = f ? 1 : 0),
        (u.gesture.value = Lr(/** @type {E.Attack} */ (g))),
        (u.spin.value = (/** @type {E.Attack} */ (g).id % 5) * 0.14 - 0.21 + m * 0.23),
        u.forward.value.set(Math.sin(h.boss.yaw), 0, Math.cos(h.boss.yaw)),
        u.hue.value.copy(_o(/** @type {E.Attack} */ (g).key)),
        u.shoulder.value.setFromMatrixPosition(objectByName.matrixWorld),
        u.crest.value.setFromMatrixPosition(e.orb.matrixWorld),
        r.position.copy(u.crest.value),
        r.quaternion.copy(d.quaternion),
        r.scale.setScalar(0.84 + 0.89 * v + 0.8 * c),
        pointLight.position.copy(u.crest.value).addScaledVector(u.forward.value, -0.72),
        (pointLight.position.y += 0.67),
        pointLight.color.copy(u.hue.value),
        (pointLight.intensity = v * v * (f ? 33 : 16)),
        v
      )
    }
  )
}
var l0 = vertexSource5,
  p0 =
    Te +
    `
  varying vec2 local;
  varying vec3 heat;
  varying vec4 particle;
  void main(){
    float age=particle.y;
    vec2 p=local;
    float seed=particle.z;
    float f=1.-age;
    float fade=particle.w*smoothstep(0.,.23,f);
    vec3 core=mix(vec3(1.,.68,.36),vec3(.88,.77,1.),heat.b);
    vec3 color;
    float alpha;
    if(particle.x<.5){
      float n=wind(vec2(p.y*3.-age*6.+seed,p.x*1.4));
      float ripple=wind(vec2(p.y*7.-age*9.,p.x*5.+n*3.+seed));
      float edge=abs(p.x+.42*(n-.5)+.15*(ripple-.5));
      float width=(1.-p.y)*.33;
      float vein=wisp(edge,.023+width*.26);
      float live=1.-smoothstep(0.,.15+width,edge);
      float tongue=live*smoothstep(.07,.66,.34+.6*ripple+.22*n-edge);
      float fire=vein+1.65*tongue;
      float ends=1.-smoothstep(.68,1.,abs(p.y));
      color=heat*(1.9*fire+2.*f)+core*vein*3.6*f;
      alpha=(.47*fire+.27*exp(-edge*3.))*ends*(1.-age*age);
    }else if(particle.x<1.5){
      float r=length(p);
      if(r>1.)discard;
      vec2 uv=p*1.88+vec2(seed,age*-1.7);
      float w=wind(uv);
      float eddy=wind(uv*2.1+w*1.72);
      float grit=wind(uv*5.1+eddy*2.6);
      float dust=.46*w+.36*eddy+.18*grit;
      float density=dust+.26-.71*r-.32*age;
      float edge=smoothstep(.015,.24,density)*(1.-smoothstep(.53,1.,r));
      float burn=pow(max(0.,f-.23*p.y),3.)*smoothstep(.15,.61,dust);
      float boundary=wisp(density-.13,.061);
      vec3 ash=mix(vec3(.018,.009,.036),vec3(.19,.125,.131),dust);
      color=ash+heat*(burn*3.4+.67*boundary*f*f)+core*pow(burn,3.);
      alpha=.62*edge*f;
    }else{
      float d=dot(p,p);
      alpha=(1.-smoothstep(.04,1.,d))*f;
      color=heat*(6.+3.*f)+core*3.*(1.-d);
    }
    gl_FragColor=vec4(max(vec3(0.),color),clamp(alpha*fade,0.,1.));
    #include <colorspace_fragment>
  }`
function Br(/** @type {THREE.Scene} */ n, /** @type {number} */ e, /** @type {boolean} */ o) {
  let t = o ? 64 : 192,
    geometry = new ge(2, 2),
    instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(geometry.index), instancedBufferGeometry.setAttribute('position', geometry.attributes.position))
  let s = ['blast', 'tint', 'fan'].map((g) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(e * 4), 4, !1, t)
      return (instancedBufferGeometry.setAttribute(g, instancedBufferAttribute.setUsage(Re)), instancedBufferAttribute)
    }),
    [i, p, l] = s,
    shaderMaterial = new ShaderMaterial({
      defines: {
        BURST_COUNT: t + '.0',
      },
      vertexShader: l0,
      fragmentShader: p0,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  return (
    (mesh.frustumCulled = !1),
    (mesh.name = 'Solar ejecta'),
    (mesh.visible = !1),
    (mesh.renderOrder = 6),
    n.add(mesh),
    (/** @type {E.Ejecta[]} */ g) => {
      let m = 0
      for (let position2 of g)
        position2.age >= 1.24 ||
          position2.age < 0 ||
          (i.setXYZW(m, position2.x, position2.y, position2.z, position2.size),
          p.setXYZW(m, position2.hue.r, position2.hue.g, position2.hue.b, position2.vertical),
          l.setXYZW(m++, position2.age, position2.yaw, position2.seed, position2.angle))
      if (((instancedBufferGeometry.instanceCount = m * t), (mesh.visible = m > 0), m)) for (let c of s) c.needsUpdate = !0
    }
  )
}
function Xe(/** @type {THREE.Scene} */ n, /** @type {string} */ e, /** @type {THREE.BufferGeometry} */ o, /** @type {THREE.Material} */ t, /** @type {number} */ r) {
  let instancedMesh = new InstancedMesh(o, t, r)
  return (
    (instancedMesh.name = e),
    instancedMesh.instanceMatrix.setUsage(Re),
    instancedMesh.setColorAt(0, new Color()),
    /** @type {THREE.InstancedBufferAttribute} */ (instancedMesh.instanceColor).setUsage(Re),
    (instancedMesh.frustumCulled = !1),
    (instancedMesh.count = 0),
    (instancedMesh.visible = !1),
    n.add(instancedMesh),
    instancedMesh
  )
}
function Ce(/** @type {THREE.InstancedMesh} */ n, /** @type {number} */ e) {
  ;((n.count = e),
    (n.visible = e > 0),
    e && ((n.instanceMatrix.needsUpdate = !0), (/** @type {THREE.InstancedBufferAttribute} */ (n.instanceColor).needsUpdate = !0)))
}
var Qn = 14,
  jo = 3
function Zn(/** @type {E.Layout['surfaces']} */ n, /** @type {()=>number} */ e, /** @type {number} */ o) {
  let t = n(),
    r = e() * 21,
    a = [],
    s = [],
    i = [],
    p = []
  for (let index = 0; index < o; index++) {
    let angle = ((index + 0.36 * e()) * TAU) / o,
      d = 0.38 + e() * 0.17,
      g = Math.sin(angle) * d,
      m = Math.cos(angle) * d,
      c = 0.84 + e() * 0.12
    ;(a.push([g * c, 0, m * c]),
      s.push([g, -0.026 - e() * 0.054, m]),
      i.push([g * (0.82 + 0.31 * e()), -0.11 - 0.34 * e(), m * (0.84 + 0.25 * e())]),
      p.push([g * 0.71, -1.55, m * 0.79]))
  }
  for (let index2 = 0; index2 < o; index2++) {
    let h = (index2 + 1) % o
    ;(t.stone([[0, 0, 0], a[index2], a[h]], 0.97, r),
      t.stone([a[index2], s[index2], s[h], a[h]], 0.61 + e() * 0.42, r),
      t.stone([s[index2], i[index2], s[h]], 0.39 + e() * 0.23, r),
      t.stone([s[h], i[index2], i[h]], 0.24 + e() * 0.32, r),
      t.stone([i[index2], p[index2], p[h], i[h]], 0.12 + 0.12 * e(), r))
  }
  return t.geometry()
}
function Hn(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
  let o =
    e.paving(n)?.clone() ??
    new MeshStandardMaterial({
      vertexColors: !0,
      roughness: 0.57,
    })
  return (
    (o.flatShading = !0),
    (o.onBeforeCompile = (material) => {
      let r = `varying vec3 slabPoint, heat;
`
      ;((material.vertexShader =
        r +
        material.vertexShader.replace(
          '#include <color_vertex>',
          `
      vColor = vec4(color, 1.);
      slabPoint = position;
      heat = instanceColor;
    `,
        )),
        (material.fragmentShader =
          r +
          material.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            `
      #include <emissivemap_fragment>
      {
        float axis = slabPoint.z + slabPoint.y * .43;
        float crack = slabPoint.x - .14 * axis - .071 * abs(fract(axis * 4.1) - .5)
          - .18 * abs(fract(axis * 1.6 + .07) - .5) - .025 * abs(fract(axis * 13.) - .5);
        float fork = abs(crack + (axis + .08) * .67 + .057 * abs(fract(7.*axis)-.5));
        float d = min(abs(crack), max(fork, -axis - .08));
        float edge = max(.0025, fwidth(d));
        float seam = 1. - smoothstep(.002, .007 + edge, d);
        float molten = smoothstep(.04, .33, -slabPoint.y);
        diffuseColor.rgb *= 1. - .86 * (1. - smoothstep(.006, .024 + edge,d));
        totalEmissiveRadiance += heat * (1.82 * seam + .47 * exp(-d * 48.) + molten * .38);
      }
    `,
          )))
    }),
    o
  )
}
function f0(/** @type {()=>number} */ n) {
  let e = []
  for (let index = 0; index < Qn; index++) {
    let angle = ((index + n() * 0.62) * TAU) / Qn,
      r = n() > 0.4,
      reach = 1.57 + 0.72 * n(),
      delay = 0.04 + 0.076 * n(),
      yaw = angle + 0.54 * (n() - 0.5),
      width = 0.56 + 0.45 * n()
    ;(e.push({
      angle,
      yaw,
      reach,
      delay,
      width,
      variant: index % jo,
      depth: 0.91 + 0.53 * n(),
      height: (r ? 0.52 : 0.2) + n() * 0.49,
      tilt: 0.32 + 0.49 * n(),
      roll: 0.47 * (n() - 0.5),
      speed: 0.145 + n() * 0.14,
      settle: 0.73 + 0.31 * n(),
    }),
      r &&
        e.push({
          angle: angle + 0.17,
          yaw: yaw + 0.39,
          reach: reach + 0.6,
          delay: delay + 0.04,
          width: width * 0.46,
          variant: (index + 1) % jo,
          depth: 0.48 + 0.23 * n(),
          height: 0.16 + n() * 0.3,
          tilt: 0.44 + n() * 0.28,
          roll: 0.72 * (n() - 0.5),
          speed: 0.13 + n() * 0.11,
          settle: 0.62 + n() * 0.34,
        }))
  }
  return e
}
function Gr(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {number} */ o) {
  let { radius, surfaces } = e,
    a = seededRandom(7127),
    s = Hn(n, e),
    uint16Array = new Uint16Array(jo),
    p = Array.from(
      {
        length: jo,
      },
      (g, m) => {
        let mesh = Xe(n, 'Fractured paving', Zn(surfaces, a, 5 + m), s, o * Math.ceil(Qn / jo) * 2)
        return ((mesh.castShadow = mesh.receiveShadow = !0), mesh)
      },
    ),
    l = Array.from(
      {
        length: o,
      },
      () => f0(a),
    ),
    object3D = new Object3D(),
    color = new Color()
  return function (/** @type {E.Ejecta[]} */ m) {
    uint16Array.fill(0)
    for (let [c, position2] of m.entries())
      if (!(position2.stone !== !0 || !(position2.age >= 0 && position2.age < 1.42)))
        for (let y of l[c]) {
          let v = position2.age - y.delay
          if (v <= 0) continue
          let u = 1 - smoothStep((position2.age - y.settle) / (1.42 - y.settle)),
            w = u * easeOutCubic(v / y.speed) * (1 - 0.18 * smoothStep((v - y.speed) / 0.19)),
            angle = y.angle + position2.yaw,
            x = Math.min(y.height * position2.size, 1.03 - 0.17 * position2.size * y.depth * y.tilt),
            T = x * y.tilt * 0.56,
            fraction = clamp(y.reach * Math.sqrt(position2.size), 1.45, 3 - T),
            sine = Math.sin(angle),
            cosine = Math.cos(angle),
            V = position2.x + sine * fraction,
            M = position2.z + cosine * fraction,
            k = smoothStep((v + 0.04) / 0.072) * u * (0.26 + 1.17 * Math.exp(-3.2 * v))
          if ((color.copy(position2.hue).multiplyScalar(k), Math.hypot(V, M) > radius - T - 0.61 * y.depth * position2.size)) continue
          ;(object3D.position.set(V + sine * T * w, -0.045 + x * w, M + cosine * T * w),
            object3D.rotation.set(y.tilt * w, y.yaw + position2.yaw, y.roll * w, 'YXZ'),
            object3D.scale.set(y.width * position2.size, Math.max(0.49, x), y.depth * position2.size),
            object3D.updateMatrix())
          let F = p[y.variant],
            A = uint16Array[y.variant]++
          ;(F.setMatrixAt(A, object3D.matrix), F.setColorAt(A, color))
        }
    for (let [c, f] of p.entries()) Ce(f, uint16Array[c])
  }
}
var d0 = new Set(['thunderhead', 'molt', 'fracture']),
  u0 = new Set(['fault-line', 'stone-skip', 'black-rain', 'sunspots', 'duskfall']),
  h0 = new Set(['skewer', 'falling-leaf', 'false-moon', 'needles-eye']),
  dn = 24

export { Te, Xn, Nn, Ur, Fo, pn, $t, _o, fn, Rr, Br, Xe, Ce, Zn, Hn, Gr, d0, u0, h0, dn }
