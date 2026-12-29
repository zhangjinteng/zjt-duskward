import{Ic as y,gd as xt,nc as yr,fd as Jt,Zc as at,hd as Te,_d as wr,m as Nt,j as vr,nd as bt,B as xr,x as br,p as _r,Tc as De,ue as kr,Hc as O,Fc as X,qd as Mr,Ma as zr,qa as Ar,oa as Sr,ae as _t,l as Vr,Gc as er,ge as Pr,Fb as Rr,Qc as oe,Cb as Ur,Eb as Ft,Db as Fr,Rd as Tr,Wd as Ir,Jd as qr,Od as Cr,Pd as Wr}from"../vendor/three-webgl-CoCH-0n9.js";import{smoothStep as Ae,q as Er,easeOutCubic as Oe,clamp as Ce,isHero as Lr,isEcho as jr,createActor as dt,setClip as tr,lerp as Je,angleDelta as Xr}from"../animation/idle-CJiOQn_X.js";import{weaponLook as Tt,weaponRegistry as Dr,isDeferredWeapon as Gr}from"../config/rules-DQTklLhL.js";var Hr=`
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
}`,$r=`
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
}`,ze=()=>new y,Qe=10,Se={flare:0,blade:1,jet:2,beam:3,dust:4,warning:5,wave:6,shaft:7,speed:8,seal:9,star:10,molten:11},rr=class{constructor(e,t=8192){let r=new Uint16Array(t*6);for(let o=0;o<t;o++){let n=o*4;r.set([n,n+1,n+2,n,n+2,n+3],o*6)}this.data=new Float32Array(t*4*Qe),this.buffer=new xt(this.data,Qe).setUsage(yr);let i=new Jt;i.setIndex(new at(r,1)),i.setAttribute("position",new Te(this.buffer,3,0)),i.setAttribute("radiance",new Te(this.buffer,3,3)),i.setAttribute("uv",new Te(this.buffer,2,6)),i.setAttribute("brush",new Te(this.buffer,2,8)),i.setDrawRange(0,0);let a=new wr({vertexShader:Hr,fragmentShader:$r,uniforms:{clock:{value:0}},side:vr,depthWrite:!1,transparent:!0,blending:Nt});a.forceSinglePass=!0,this.mesh=new bt(i,a),this.mesh.name="Duskward • Combat light",this.mesh.frustumCulled=!1,this.mesh.renderOrder=21,this.mesh.visible=!1,e.add(this.mesh),this.eye=ze(),this.right=ze(),this.up=ze(),this.from=ze(),this.normal=ze(),this.a=ze(),this.b=ze(),this.c=ze(),this.d=ze(),this.count=0}begin(e,t){this.mesh.material.uniforms.clock.value=t,this.eye.copy(e.position),this.up.set(0,1,0).applyQuaternion(e.quaternion),this.right.set(1,0,0).applyQuaternion(e.quaternion),this.count=0}vertex(e,t,r,i,a,o,n){let s=this.data,l=this.count++*Qe;s[l++]=e.x,s[l++]=e.y,s[l++]=e.z,s[l++]=t[0]*r,s[l++]=t[1]*r,s[l++]=t[2]*r,s[l++]=i,s[l++]=a,s[l++]=o,s[l]=n}quad(e,t,r,i,a,o,n,s=-1,l=1,c=0){if(this.count>=this.buffer.count||o<.001)return;let p=n===Se.blade||n===Se.molten?0:-1;this.vertex(e,a,o,s,p,n,c),this.vertex(t,a,o,l,p,n,c),this.vertex(r,a,o,l,1,n,c),this.vertex(i,a,o,s,1,n,c)}flare(e,t,r,i,a,o=Se.flare,n=0){let{a:s,b:l,c,d:p,up:f,right:d}=this;s.copy(e).addScaledVector(d,-t).addScaledVector(f,-r),l.copy(e).addScaledVector(d,t).addScaledVector(f,-r),c.copy(e).addScaledVector(d,t).addScaledVector(f,r),p.copy(e).addScaledVector(d,-t).addScaledVector(f,r),this.quad(s,l,c,p,i,a,o,-1,1,n)}line(e,t,r,i,a,o=Se.flare,n=-1,s=1){let{a:l,b:c,c:p,d:f,normal:d,from:u}=this;d.subVectors(t,e).cross(u.subVectors(this.eye,e)).setLength(r),l.subVectors(e,d),c.subVectors(t,d),p.addVectors(t,d),f.addVectors(e,d),this.quad(l,c,p,f,i,a,o,n,s)}disc(e,t,r,i,a=Se.wave,o=0){let{x:n,y:s,z:l}=e;this.a.set(n-t,s,l-t),this.b.set(n+t,s,l-t),this.c.set(n+t,s,l+t),this.d.set(n-t,s,l+t),this.quad(this.a,this.b,this.c,this.d,r,i,a,-1,1,o)}end(){this.mesh.visible=this.count>0,this.mesh.geometry.setDrawRange(0,this.count/4*6),this.count&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*Qe),this.buffer.needsUpdate=!0)}},me={silk:0,seal:2,surge:3,glass:4,mist:5,blade:6,impact:7,feather:9,scales:10,gilt:11},Br=`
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
}`,Yr=class extends rr{constructor(e){super(e,3072),this.mesh.name="Skill surfaces",this.mesh.renderOrder=19,Object.assign(this.mesh.material,{fragmentShader:Br,blending:_r,blendSrc:br,blendDst:xr})}ribbon(e,t,r,i,a,o,n,s){if(o<.001||this.count+8>this.buffer.count)return;let l=this.a.lerpVectors(e,i,.75),c=this.b.lerpVectors(t,r,.75);this.vertex(e,a,o,n,-1,me.silk,0),this.vertex(t,a,o,s,-1,me.silk,0),this.vertex(c,a,o,s,.5,me.silk,0),this.vertex(l,a,o,n,.5,me.silk,0),this.vertex(l,a,o,n,.5,me.silk,0),this.vertex(c,a,o,s,.5,me.silk,0),this.vertex(r,a,o,s,1,me.silk,0),this.vertex(i,a,o,n,1,me.silk,0)}plane(e,t,r,i,a,o,n,s,l=0){this.a.copy(e).addScaledVector(t,-i).addScaledVector(r,-a),this.b.copy(e).addScaledVector(t,i).addScaledVector(r,-a),this.c.copy(e).addScaledVector(t,i).addScaledVector(r,a),this.d.copy(e).addScaledVector(t,-i).addScaledVector(r,a),this.quad(this.a,this.b,this.c,this.d,o,n,s,-1,1,l)}},Pe=(e,t,r)=>Ae((e-t)/(r-t)),Or=(e,t,r,i,a)=>Pe(e,t,r)*Pe(e,a,i),Qr=new y(0,1,0),Kr=new y(1,0,0);function ge(e){let t=Math.imul(e+1|0,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}var Xe=34,Zr=.0015,It=new Array(2048);function Jr(e){let t=e&It.length-1,r=It[t]??={};if(r.seed===e)return r;r.seed=e;let i=Er*ge(e);r.y=ge(e+1)*2-1;let a=Math.sqrt(1-r.y*r.y);return r.x=Math.sin(i)*a,r.z=Math.cos(i)*a,r.speed=.22+.78*ge(e+2),r.life=.35+.65*ge(e+3),r.tail=.011+.066*ge(e+4)**3,r.width=.004+.017*ge(e+5)**3,r.delay=ge(e+6)*.065,r.power=.63+ge(e+7)*2.6,r}var xi=class{constructor(e){this.group=new De,this.group.name="Skill preview",this.light=new rr(this.group,2400),this.veil=new Yr(this.group),this.lamp=new kr(16777215,0,5,2),this.group.add(this.lamp),e.add(this.group),this.rotation=new O,this.floorY=0,this.vectors=[],this.frames=[],this.trailKeys=[],this.trailCache=new Map,this.trailFrames=[]}begin(e,t,r,i,a,o){return t===this.track&&this.t===r&&this.reduced===i&&this.strength===a&&this.held===o&&this.light.eye.equals(e.position)&&this.rotation.equals(e.quaternion)?!1:(this.rotation.copy(e.quaternion),this.strength=a,this.held=o,this.vectorIndex=this.frameIndex=0,t!==this.track&&this.trailCache.clear(),this.track=t,this.t=r,this.reduced=i,this.kick=0,this.lamp.intensity=0,this.group.visible=!0,this.light.begin(e,r),this.veil.begin(e,r),this.current=t?this.at(r):null,!0)}end(e=1){if(e<1){for(let t of[this.light,this.veil]){let{data:r,count:i,buffer:{stride:a}}=t;for(let o=3;o<i*a;o+=a)r[o]*=e,r[o+1]*=e,r[o+2]*=e;e||(t.count=0)}this.lamp.intensity*=e,this.kick*=e}this.light.end(),this.veil.end()}clear(){this.track=null,this.group.visible=!1,this.lamp.intensity=0}dispose(){this.group.removeFromParent();for(let{mesh:e}of[this.light,this.veil])e.geometry.dispose(),e.material.dispose();this.lamp.dispose()}v(e=0,t=0,r=0){return(this.vectors[this.vectorIndex++]??=new y).set(e,t,r)}offset(e,t,r){return this.v().copy(e).addScaledVector(t,r)}floor(e,t=.016){return this.v(e.x,this.floorY+t,e.z)}point(e,t,r=this.v()){return this.track.point(e,t,r)}at(e){let t=this.frameIndex++;return this.frames[t]=this.track.sample(e,this.frames[t])}illuminate(e,t,r){r<this.lamp.intensity||(this.lamp.position.copy(e),this.lamp.color.fromArray(t),this.lamp.intensity=r)}line(e,t,r,i,a){a>=.001&&r&&this.light.line(e,t,r,i,a,Se.beam)}glint(e,t,r,i){i<.001||!t||(this.light.flare(e,t*.8,t*.8,r,i*.24),this.light.flare(e,t*.74,t*.74,r,i,Se.star),this.light.flare(e,t*1.8,t*.046,r,i*.87))}flash(e,t,r,i){if(t<0||t>.46)return;let a=(1-Oe(t/.46))*(this.reduced?.26:1);if(this.illuminate(e,i,r*a*2.45),this.glint(e,r*(.25+.28*a),i,1.61*a),!this.reduced){let o=r*(.39+.82*Oe(t/.39));this.veil.flare(e,o,o,i,a,me.impact,t)}this.kick=Math.max(this.kick,r*a)}mist(e,t,r,i,a=12){if(!(t<=0||t>=1.2||!r||this.reduced))for(let o=0;o<a;o++){let n=o*2.4,s=t/(.63+ge(o+300)*.57),l=Or(s,0,.13,.27,1);if(!l)continue;let c=r*(.3+ge(o+60)*.77)*Oe(s),p=r*(.08+.25*s)*(.75+ge(o)),f=this.v(Math.sin(n)*c,p*.45,Math.cos(n)*c).add(e);f.y=Math.max(f.y,p*.97),this.veil.flare(f,p*1.65,p,i,.83*l,me.mist,o*3)}}burst(e,t,r,i,a,{axis:o,spread:n=1,lift:s=.35,gravity:l=6,life:c=.86,size:p=1,seed:f=0}={}){if(t<=0||t>=c||!p)return;let d=this.v(),u=this.v(),h=this.v();for(let w=0;w<i;w+=this.reduced?4:1){let v=Jr(f+w*11),_=t-v.delay,x=_/(c*v.life);if(x<0||x>1)continue;h.set(v.x,v.y+s,v.z).multiplyScalar(n),o&&h.add(o),h.multiplyScalar(a*v.speed);let b=_/(1+_*1.65);if(u.copy(e).addScaledVector(h,b),u.y-=l*_*_,u.y<0)continue;let m=v.width*p,g=Math.min(_*.65,v.tail*(1-x*.94));d.copy(u).addScaledVector(h,-g/(1+_*1.65)**2),d.y+=2*l*_*g;let S=Pe(_,0,.056)*(1-x*x)*v.power;this.light.line(d,u,m,r,S*1.22),w%7===0&&this.light.flare(u,m*5,m*5,r,S*.56,Se.star)}}wave(e,t,r,i,a,o=1){if(t<0||t>=i)return;let n=t/i;this.veil.disc(e,r*(.08+.92*Oe(n)),a,o*(1-n)**1.55,me.surge,n)}arc(e,t,r,i,a,o,n,s,l=48){if(s<.001||!r||!a||!o)return;let c=this.v().crossVectors(t,Math.abs(t.y)>.98?Kr:Qr).normalize(),p=this.v().crossVectors(t,c).normalize(),f=this.v(),d=this.v(),u=this.v(),h=this.v(),w=this.v(),v=this.v(),_=this.v(),x=this.v(),b=Math.min(l,Math.max(10,Math.ceil(Math.abs(a)*Math.sqrt(Math.abs(r)/(8*Zr)))));for(let m=0;m<=b;m++){let g=m/b,S=i+a*g,V=Math.cos(S),I=Math.sin(S);f.copy(e).addScaledVector(c,r*V).addScaledVector(p,r*I),d.copy(p).multiplyScalar(V).addScaledVector(c,-I),u.crossVectors(d,h.subVectors(this.light.eye,f)).setLength(o*Math.sin(Math.PI*g)),_.subVectors(f,u),x.addVectors(f,u),m&&this.light.quad(w,_,x,v,n,s,Se.beam),w.copy(_),v.copy(x)}}trail(e,t,r,i,a,o=1,n=!1){if(this.t<=e||this.t>=t+r)return;let s=Math.min(t,this.t),l=Math.max(e,this.t-r),c=Math.max(16,Math.ceil((s-l)*340)),p=Ce((this.t-t)/r),f=o*(1-p)**1.42*Pe(this.t,e,e+.042);if(f<.001)return;let d=this.v(),u=this.v(),h=this.v(),w=this.v(),v=Math.floor(l*Xe)-1,_=Math.floor(s*Xe)+2;for(let m=v;m<=_;m++){let g=this.trailCache.get(m);if(!g){let S=this.trailCache.size;g=this.track.sample(m/Xe,this.trailFrames[S]),g.offhandBase??=new y,g.offhandBase.copy(g.shield).addScaledVector(g.normal,-g.base.distanceTo(g.tip)),this.trailFrames[S]=g,this.trailCache.set(m,g)}this.trailKeys[m-v]=g}let x=this.v(),b=this.v();for(let m=0;m<=c;m++){let g=m/c,S=m===c?s:l+(s-l)*g,V=Math.floor(S*Xe),I=S*Xe-V,F=1-I;d.setScalar(0),u.setScalar(0);let q=I*I*I,P=F*F*F;for(let $=0;$<4;$++){let J=this.trailKeys[V-v+$-1],Y=($===0?P:$===3?q:$===1?4-6*I*I+3*q:4-6*F*F+3*P)/6;n?(u.addScaledVector(J.shield,Y),d.addScaledVector(J.offhandBase,Y)):(d.addScaledVector(J.base,Y),u.addScaledVector(J.tip,Y))}let z=Pe(g,.85,1)*Pe(p,.27,0);z&&u.lerp(n?this.current.shield:this.current.tip,z);let U=Pe(g,0,.46)*Pe(g,1,.83-p*.34),C=Math.sin(Math.PI*g)*(.89+.19*g);h.lerpVectors(d,u,.08),w.lerpVectors(d,u,1+i*C),h.lerp(w,1-U),m&&this.veil.ribbon(x,h,w,b,a,f,(m-1)/c,g);let E=x,D=b;x=h,b=w,h=E,w=D}}},ce={root:[0,-.003502,0,-.003501],spine_02:[1,-.013895,1.164181,-.003501],neck_01:[2,-.045518,1.488076,-.003501],neck_02:[3,-.034807,1.53449,-.003501],head:[4,-.02451,1.579111,-.003501],thigh_twist_02_l:[5,-.00817,.694435,-.124881],thigh_r:[6,-.003502,.983881,.094537],calf_r:[7,-.010504,.549713,.122548],clavicle_r:[8,-.045518,1.460066,.052521],upperarm_r:[9,-.052521,1.425052,.171567],spine_04:[10,-.02177,1.258209,-.003501],upperarm_l:[11,-.052521,1.425052,-.178569],lowerarm_l:[12,-.073529,1.21497,-.332628],lowerarm_r:[13,-.073529,1.214971,.325626],hand_r:[14,-.005057,1.030655,.478966],pinky_metacarpal_r:[15,-915e-6,.985508,.489735],pinky_01_r:[16,.004136,.930449,.502868],pinky_02_r:[17,.007813,.901951,.510223],pinky_03_r:[18,.014249,.878967,.512981],ring_metacarpal_r:[19,.004571,.99357,.497508],ring_01_r:[20,.019765,.935046,.526771],ring_02_r:[21,.027119,.903789,.542399],middle_metacarpal_r:[22,.009882,1.001109,.504529],middle_01_r:[23,.036312,.948836,.549754],index_metacarpal_r:[24,.01988,1.004585,.515994],index_01_r:[25,.055618,.967223,.569059],thumb_01_r:[26,.037232,1.024221,.516658],thumb_02_r:[27,.070327,1.019624,.552512],thumb_03_r:[28,.101584,1.015947,.584688],hand_l:[29,-.022323,1.030251,-.483131],index_metacarpal_l:[30,-.001465,1.004924,-.518887],index_01_l:[31,.028427,.968627,-.57013],middle_metacarpal_l:[32,-.010869,1.001125,-.507675],middle_01_l:[33,.009396,.949596,-.551099],thumb_01_l:[34,.013021,1.023001,-.51938],thumb_02_l:[35,.04202,1.019376,-.552005],thumb_03_l:[36,.072832,1.015751,-.583723],pinky_metacarpal_l:[37,-.021914,.984521,-.49293],pinky_01_l:[38,-.021416,.928752,-.504881],pinky_02_l:[39,-.017791,.901565,-.51213],pinky_03_l:[40,-.012354,.878909,-.515755],ring_metacarpal_l:[41,-.015292,.994396,-.500355],ring_01_l:[42,-.004198,.937815,-.527537],thigh_l:[43,-.003502,.983881,-.101539],calf_l:[44,-.010504,.549713,-.136553],clavicle_l:[45,-.045518,1.460065,-.059523],spine_05:[46,-.031512,1.341019,-.003501],pelvis:[47,-.003502,1.0329,-.003501],spine_03:[48,-.017507,1.221973,-.003501],index_02_r:[49,.074924,.942401,.592042],index_03_r:[50,.09423,.920337,.614106],middle_02_l:[51,.022083,.916971,-.572848],middle_03_l:[52,.039301,.887972,-.590973],middle_02_r:[53,.049183,.91666,.570898],middle_03_r:[54,.067569,.887241,.589285],index_02_l:[55,.047458,.943252,-.591879],index_03_l:[56,.066488,.920596,-.613629],foot_r:[57,-.045518,.122548,.164564],ball_r:[58,.087535,.017507,.171567],spine_01:[59,-.010504,1.10993,-.003501],ring_03_r:[60,.037232,.874371,.55435],ring_02_l:[61,-573e-6,.90519,-.543849],ring_03_l:[62,.009396,.875285,-.55563],foot_l:[63,-.045518,.122547,-.171566],ball_l:[64,.087534,.017507,-.17857]},qt=[["root","pelvis"],["pelvis","spine_01"],["spine_01","spine_02"],["spine_02","spine_03"],["spine_03","spine_04"],["spine_04","spine_05"],["spine_05","neck_01"],["neck_01","neck_02"],["neck_02","head"],["spine_05","clavicle_l"],["clavicle_l","upperarm_l"],["upperarm_l","lowerarm_l"],["lowerarm_l","hand_l"],["hand_l","index_metacarpal_l"],["index_metacarpal_l","index_01_l"],["index_01_l","index_02_l"],["index_02_l","index_03_l"],["hand_l","middle_metacarpal_l"],["middle_metacarpal_l","middle_01_l"],["middle_01_l","middle_02_l"],["middle_02_l","middle_03_l"],["hand_l","thumb_01_l"],["thumb_01_l","thumb_02_l"],["thumb_02_l","thumb_03_l"],["hand_l","pinky_metacarpal_l"],["pinky_metacarpal_l","pinky_01_l"],["pinky_01_l","pinky_02_l"],["pinky_02_l","pinky_03_l"],["hand_l","ring_metacarpal_l"],["ring_metacarpal_l","ring_01_l"],["ring_01_l","ring_02_l"],["ring_02_l","ring_03_l"],["spine_05","clavicle_r"],["clavicle_r","upperarm_r"],["upperarm_r","lowerarm_r"],["lowerarm_r","hand_r"],["hand_r","pinky_metacarpal_r"],["pinky_metacarpal_r","pinky_01_r"],["pinky_01_r","pinky_02_r"],["pinky_02_r","pinky_03_r"],["hand_r","ring_metacarpal_r"],["ring_metacarpal_r","ring_01_r"],["ring_01_r","ring_02_r"],["ring_02_r","ring_03_r"],["hand_r","middle_metacarpal_r"],["middle_metacarpal_r","middle_01_r"],["middle_01_r","middle_02_r"],["middle_02_r","middle_03_r"],["hand_r","index_metacarpal_r"],["index_metacarpal_r","index_01_r"],["index_01_r","index_02_r"],["index_02_r","index_03_r"],["hand_r","thumb_01_r"],["thumb_01_r","thumb_02_r"],["thumb_02_r","thumb_03_r"],["pelvis","thigh_r"],["thigh_r","calf_r"],["calf_r","foot_r"],["foot_r","ball_r"],["pelvis","thigh_l"],["thigh_l","calf_l"],["calf_l","foot_l"],["foot_l","ball_l"],["thigh_l","thigh_twist_02_l"]];function bi(e){if(e.dashing||e.pitch||e.impactPose?.weight||e.motionState?.action||e.motionState?.aerial||e.motionPose?.recovering)return 0;let t=e.footwork;if(t)return t.full?1-X.smoothstep(t.weight,.015,.6):0;let{clip:r,previewClip:i}=e;return e.stride||r.includes("_to_")||r.includes("_cnt")?0:i?.group==="Idle"||i?.group==="Handling"&&/(?:^|_)idle(?:_|$)/.test(r)||/(?:^|_)idle(?:_combat|_[a-d]|_?\d+)?$/.test(r)?1:0}function _i(e,t,r){let i=r.length(),a=new y,o=new y,n=new y,s=new y,l=new y,c=new O;function p(x,b,m,g){s.copy(r).applyQuaternion(b),n.subVectors(x,s),a.subVectors(m,n);let S=a.length();if(S<1e-5||S<=Math.abs(i-g)||(a.divideScalar(S),o.copy(s).projectOnPlane(a),o.lengthSq()<1e-9))return;let V=Math.min(i,(i*i-g*g+S*S)/(2*S));l.copy(a).multiplyScalar(V).addScaledVector(o.normalize(),Math.sqrt(Math.max(0,i*i-V*V))),x.addVectors(n,l),b.premultiply(c.setFromUnitVectors(s.normalize(),l.normalize()))}let f=new y,d=new O,u=new y(0,1,0),h=t.clone().sub(e),w=new y,v=Math.sign(e.z),_=[[.139,0,.158],[.18,.002,.16],[.205,.007,.153],[.214,.015,.158],[.213,.014,.165],[.213,.014,.15],[.20847,.01549,.14137]].map(([x,b,m])=>new y(x,b,m*v).sub(t));return(x,b,m,g,S,V)=>{if(g==null||x.y-g>.25)return;let I=x.y,F=S.distanceTo(x),q=e.y+g-x.y;f.set(1,0,0).applyQuaternion(b);let P=2*(b.x*b.x+b.z*b.z),z=(1-X.smoothstep(Math.abs(q),.028,.055))*(1-X.smoothstep(P,.034,.095))*X.smoothstep(f.y,-.26,-.08);if(z&&(d.setFromAxisAngle(u,Math.atan2(-f.z,f.x)),x.y+=z*q,b.slerp(d,z),m.slerp(d,z)),z<1){let U=x.y+w.copy(h).applyQuaternion(b).y,C=x.y-e.y*(1-P);for(let E of _)C=Math.min(C,U+w.copy(E).applyQuaternion(m).y);x.y+=X.clamp(g-C,0,.085)}x.y!==I&&p(S,V,x,F)}}var Ct=([e,t,r,i])=>`vec4(${t},${r},${i},${e}.)`,Ke={foot_l:[-.0099426,.0823763,-.1408767],foot_r:[-.0098483,.0823823,.1408756]};function ki(e,t,r,i,{x:a,z:o,weight:n=1},s=0,l=new y){let[c,p,f,d]=ce[i],u=t+c*12;l.set(e[u]*p+e[u+1]*f+e[u+2]*d+e[u+3],e[u+4]*p+e[u+5]*f+e[u+6]*d+e[u+7],e[u+8]*p+e[u+9]*f+e[u+10]*d+e[u+11]).applyMatrix4(r);let h=(a-l.x)*n,w=(o-l.z)*n,v=Math.max(0,f+s-l.y)*n;return r.elements[12]+=h,r.elements[13]+=v,r.elements[14]+=w,l.set(h,v,w)}var Nr=e=>`
if (${e?"(section < .5 || abs(section - 4.) < .5)":"section < .5"} && position.y < .21 && bootPlant.x > 0.) {
  vec4 ankle = position.z < 0. ? ${Ct(ce.foot_l)} : ${Ct(ce.foot_r)};
  mat3x4 foot = boneRows(ankle.w);
  vec3 pivot = vec4(ankle.xyz,1.) * foot;
  vec2 heading = vec2(foot[0].x,foot[2].x);
  vec2 forward = dot(heading,heading) > .00001 ? normalize(heading) : vec2(1.,0.);
  vec2 side = vec2(-forward.y,forward.x);
  vec2 bindXZ = ${e?`position.z < 0. ?
    vec2(${Ke.foot_l[0]},${Ke.foot_l[2]}) : vec2(${Ke.foot_r[0]},${Ke.foot_r[2]})`:"ankle.xz"};
  vec2 origin = pivot.xz - forward*bindXZ.x - side*bindXZ.y;
  mat3x4 level = mat3x4(vec4(forward.x,0.,side.x,origin.x),
    vec4(0.,1.,0.,bootPlant.y),vec4(forward.y,0.,side.y,origin.y));
  float weight = bootPlant.x*(1.-smoothstep(.088,.21,position.y));
  jointRows = jointRows*(1.-weight)+level*weight;
}
`;function ea({attributes:{position:e,section:t},index:r}){let i=new Map,a=new Uint32Array(e.count);for(let l=0;l<e.count;l++){if(t.getX(l)!==0&&t.getX(l)!==4)continue;let c=e.getX(l)+","+e.getY(l)+","+e.getZ(l);i.has(c)||i.set(c,l),a[l]=i.get(c)}let o=new Map;function n(l,c){if(l===c)return;let p=Math.min(l,c)*e.count+Math.max(l,c),f=(o.get(p)??0)+(l<c?1:-1);f?o.set(p,f):o.delete(p)}for(let l=0;l<r.count;l+=3){let c=r.getX(l);if(t.getX(c)!==0&&t.getX(c)!==4)continue;let p=a[c],f=a[r.getX(l+1)],d=a[r.getX(l+2)];n(p,f),n(f,d),n(d,p)}let s=new Map;for(let[l,c]of o){let p=Math.floor(l/e.count),f=l%e.count,d=c>0?f:p;s.has(d)||s.set(d,[]);for(let u=0;u<Math.abs(c);u++)s.get(d).push(d===p?f:p)}return s}function ta(e){let{position:t,paletteIndex:r,paletteWeight:i,section:a}=e.attributes,{stride:o,array:n}=t.data,s=ea(e),l=[],c=[],p=new y,f=new y,d=new y,u=new Map,h=[],w=m=>{let g=m*o,S=t.count+l.length/o;return l.push(...n.subarray(g,g+o)),l[l.length-o+a.offset]=-1,S};function v(m,g){let S=(U,C)=>p.fromBufferAttribute(t,m[U%m.length]).distanceToSquared(f.fromBufferAttribute(t,g[C%g.length]));g.reverse();let V=m.map(w),I=g.map(w),F=0;for(let U=1;U<g.length;U++)S(0,U)<S(0,F)&&(F=U);let q=F+g.length,P=0,z=F;for(;P<m.length||z<q;){let U=V[P%m.length],C=I[z%g.length];z===q||P<m.length&&S(P+1,z)<=S(P,z+1)?(P++,c.push(U,V[P%m.length],C)):(z++,c.push(U,I[z%g.length],C))}}for(let m of s.keys()){let g=[],S=new y,V=new y,I=new Map,F=m;do{g.push(F),p.fromBufferAttribute(t,F),S.add(p);for(let $=0;$<4;$++){let J=r.getComponent(F,$),Y=i.getComponent(F,$);Y&&I.set(J,(I.get(J)??0)+Y)}let D=s.get(F);D.length===1&&s.delete(F),F=D.pop(),f.fromBufferAttribute(t,F),V.add(d.crossVectors(p,f))}while(F!==m);let q=Math.sqrt(V.length()/(2*Math.PI));if(!q)continue;V.normalize();let{uv:P}=e.attributes,z=Math.floor(P.getX(m)*7)+7*Math.floor(P.getY(m)*6),U=z===23&&Math.abs(V.z)>.9,C=(z===24||z===25)&&V.z*S.z<0,E={rim:g,center:S,normal:V,radius:q,influence:I};if(U||C){let D=Math.sign(S.z),$=u.get(D);$?$.chest!==U?(v($.cap.rim,g),u.delete(D)):h.push(E):u.set(D,{chest:U,cap:E})}else h.push(E)}for(let{cap:m}of u.values())h.push(m);for(let{rim:m,center:g,normal:S,radius:V,influence:I}of h){g.divideScalar(m.length).addScaledVector(S,V*.33);let F=[...I].sort((U,C)=>C[1]-U[1]).slice(0,4),q=F.reduce((U,[,C])=>U+C,0),P=t.count+l.length/o,z=l.length;l.push(...new Float32Array(o)),g.toArray(l,z+t.offset),S.toArray(l,z+e.attributes.normal.offset),l[z+a.offset]=-1;for(let U=0;U<F.length;U++)l[z+r.offset+U]=F[U][0],l[z+i.offset+U]=F[U][1]/q;for(let U=0;U<m.length;U++)w(m[U]),c.push(P,P+1+U,P+1+(U+1)%m.length)}let _=new Float32Array(n.length+l.length);_.set(n),_.set(l,n.length);let x=new xt(_,o);for(let[m,g]of Object.entries(e.attributes)){if(g.data!==t.data)continue;let S=new Te(x,g.itemSize,g.offset);e.setAttribute(m,S)}let b=new Uint32Array(e.index.count+c.length);b.set(e.index.array),b.set(c,e.index.count),e.setIndex(new at(b,1))}var ra=new Set([0,1,2,3,7,12,18,19,23,31,32,33,34,35,36]),aa=new Set([21,22,23,31]),ia=ce.pelvis[0],oa=ce.spine_01[0],{smoothstep:pt}=X;function ar({section:e,uv:t},r){let i=e.getX(r);return i!==0&&i!==4?-1:Math.floor(t.getX(r)*7)+7*Math.floor(t.getY(r)*6)}function la({attributes:e}){let{position:t,paletteIndex:r,paletteWeight:i}=e;for(let a=0;a<t.count;a++){let o=t.getY(a);if(o<=.96||o>=1.185||!aa.has(ar(e,a)))continue;let n=pt(o,.96,1.035)*(1-pt(o,1.133,1.185)),s=pt(o,1.013,1.145),l=new Map([[ia,n*(1-s)],[oa,n*s]]);if(n<1)for(let f=0;f<4;f++){let d=r.getComponent(a,f),u=i.getComponent(a,f)*(1-n);u>0&&l.set(d,(l.get(d)??0)+u)}let c=[...l].sort((f,d)=>d[1]-f[1]).slice(0,4),p=c.reduce((f,[,d])=>f+d,0);for(let f=0;f<4;f++)r.setComponent(a,f,c[f]?.[0]??0),i.setComponent(a,f,(c[f]?.[1]??0)/p)}}var Wt=new WeakMap;function Mi(e){if(e.byteLength!==2048*4096*2)throw new Error("Invalid Manny finish");let t=new Mr(new Uint8Array(e),2048,4096,zr);return t.generateMipmaps=!0,t.minFilter=Ar,t.magFilter=Sr,t.anisotropy=4,t.needsUpdate=!0,t}function zi(e,t){let{data:r}=e.attributes.position,i=r.array.buffer,a=Wt.get(i);if(a){for(let[o,n]of Object.entries(a.attributes))e.setAttribute(o,n);e.setIndex(a.index);return}if(t){let o=new xt(new Float32Array(e.attributes.position.count*8),8);o.array.set(new Float32Array(t)),e.setAttribute("extraIndex",new Te(o,4,0)),e.setAttribute("extraWeight",new Te(o,4,4))}else{r.array=r.array.slice(),la(e),ta(e);let o=new Uint8Array(e.attributes.position.count);for(let n=0;n<o.length;n++)o[n]=ra.has(ar(e.attributes,n))?1:0;e.setAttribute("ivory",new at(o,1))}Wt.set(i,{attributes:{...e.attributes},index:e.index})}var na=e=>`
if (surface.w < .5 || abs(surface.w - 4.) < .5) {
  ${e?"vec2 enamel = texture2D(shellAtlas, shellUV).rg; float vIvory = enamel.r;":""}
  float lining = ${e?"1. - enamel.g":"surface.w < -.5 ? 1. : 0."};
  vec3 graphite = vec3(.046,.064,.093);
  diffuseColor.rgb = mix(graphite, vec3(.77,.795,.825), vIvory) + (vec3(.023,.032,.048) - graphite) * lining;
  metalnessFactor = mix(.38,.095,vIvory);
  roughnessFactor = mix(.475,.35,vIvory);
  totalEmissiveRadiance += vec3(.006,.009,.014) * (1. - vIvory);
}
`,sa=`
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
`,Et=`varying vec2 vRelic;
`,Lt={key:"solo.relics",vertexHeader:Et,vertex:"vRelic=uv;",header:Et,surface:`{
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
  }`},ut=Object.freeze({bare:-2,hybrid:-1,solo:0,pair:1,nodachi:2,gunner:3}),ir=-2,ca=`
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
  if(pulse.w==${ut.nodachi}.0)return bladeSection();
  if(pulse.w==${ut.gunner}.0)return casterSection();
  return (pulse.z>1.5 || pulse.z<${ir}.0) ? bladeSection() : casterSection();
}
mat3x4 bodyRows(){
  if(pulse.w>.5 && inactiveProp())return boneRows(paletteIndex.y);
  mat3x4 rows=boneRows(paletteIndex.x)*paletteWeight.x;
  if(paletteWeight.y>0.0)rows+=boneRows(paletteIndex.y)*paletteWeight.y;
  if(paletteWeight.z>0.0)rows+=boneRows(paletteIndex.z)*paletteWeight.z;
  if(paletteWeight.w>0.0)rows+=boneRows(paletteIndex.w)*paletteWeight.w;
  return rows;
}
`,fa=`
bool heldSection=bladeSection() || casterSection();
bool hidden=(pulse.w==0.0 && section>8.5) || (pulse.w<.5 && inactiveProp())
  || (pulse.w>1.5 && heldSection && !inactiveProp())
  || (pulse.w==${ut.bare}.0 && (heldSection || section>8.5));
transformed=hidden ? vec3(0.0) : vec4(transformed,1.0)*jointRows;
`,or=e=>`
if(${e}<.995) {
  float threshold=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
  if(threshold>${e})discard;
}
#include <alphatest_fragment>
`;function Ai(e,t){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+".obstruction",e.onBeforeCompile=(a,o)=>{r.call(e,a,o),a.uniforms.viewOpacity=t,a.fragmentShader=`uniform float viewOpacity;
`+a.fragmentShader.replace("#include <alphatest_fragment>",or("viewOpacity"))}}var lr=`
float tag=surface.w;
if(tag>8.5) {
  normal=nonPerturbedNormal;
  metalnessFactor=tag<9.5 ? .1 : .7;
  roughnessFactor=tag<9.5 ? .53 : .27;
  diffuseColor.rgb=tag<9.5 ? vec3(.018,.026,.042) : vec3(.98,.5,.09);
  if(tag>10.5)totalEmissiveRadiance+=tag<11.5 ? vec3(3.9,1.5,.2) : vec3(.05,1.9,3.6);
}
`,pa={...Lt,surface:lr+Lt.surface},ha=lr+`else if(tag>4.5) {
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
`,da=`
vec3 pigment=diffuseColor.rgb;
float glow=smoothstep(.47,.82,(pigment.r-min(pigment.g,pigment.b))/max(.001,pigment.r))*smoothstep(.035,.36,pigment.r);
totalEmissiveRadiance+=glow*vec3(1.0,.058+min(.6,pigment.g*.69),.008)*(3.8+.49*sin(fireTime*4.0+vViewPosition.y*5.0));
diffuseColor.rgb*=1.18;
`,ua=e=>`
float contour=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float rim=pow(contour,2.3);
outgoingLight+=vec3(.28,.5,.86)*rim*max(.0,dot(normal,normalize(vec3(-.84,.67,.34))));
outgoingLight+=vec3(.84,.26,.058)*rim*max(.0,dot(normal,normalize(vec3(.94,.37,.1))));
outgoingLight+=${e}*vec3(1.93,.76,.23)*(.34+.85*contour);
`,nr=`
float contour=1.0-clamp(abs(dot(normalize(vViewPosition),normal)),0.0,1.0);
float flare=pow(contour,1.65);
outgoingLight=surface.z>1.5 ? vec3(.02,.46,1.21)+vec3(.69,3.9,5.35)*flare : vec3(1.13,.3,.025)+vec3(6.0,3.4,.74)*flare;
diffuseColor.a=clamp(surface.y*(.58+.82*flare),0.0,1.0);
`,ma=nr+`
if(surface.z<=${ir}.0) {
  float facet=smoothstep(-.47,.94,dot(normal,normalize(vec3(-.54,.73,.41))));
  float contact=clamp(surface.x*1.8,0.,1.);
  vec3 bronze=mix(vec3(.37,.067,.009),vec3(1.66,.52,.084),facet);
  vec3 heat=vec3(2.36,.92,.21)+vec3(2.15,2.63,1.57)*flare;
  outgoingLight=bronze+vec3(5.74,3.19,.65)*flare+contact*heat;
}
`,ga=`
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
`,ya={echo:nr,previewEcho:ma,wraith:ga};function sr(e,t,r,i,a,o,n,s){let l=o&&t!=="depth";return e.customProgramCacheKey=()=>"duskward."+(a?.key??t)+(s?".enamel":o?".mannequin":""),e.onBeforeCompile=c=>{c.uniforms.poseMap={value:r},s&&(c.uniforms.skinMap={value:s}),n&&(c.uniforms.shellAtlas={value:n}),c.uniforms.fireTime=i,a&&Object.assign(c.uniforms,a.uniforms);let p=a?.drape;if(p&&Object.assign(c.uniforms,p.uniforms),c.vertexShader=(a?.vertexHeader??"")+(p?.vertexHeader??"")+ca+(s?sa:"")+(o?`attribute vec2 bootPlant;
`:"")+(n?`varying vec2 shellUV;
`:l?`attribute float ivory; varying float vIvory;
`:"")+c.vertexShader.replace("#include <skinbase_vertex>",`mat3x4 jointRows=${s?"mannequinRows":"bodyRows"}(); surface=vec4(pulse.xyz,section);`+(o?Nr(!!s):"")+(n?"shellUV=vec2(uv.x,(uv.y+step(3.5,section))*.5);":l?"vIvory=ivory;":"")+(a?.vertex??"")).replace("#include <skinnormal_vertex>","objectNormal=normalize(vec4(objectNormal,0.0)*jointRows);").replace("#include <skinning_vertex>",fa+(p?.afterSkin??"")),(t==="hero"||t==="depth"||t==="wraith")&&(c.fragmentShader=c.fragmentShader.replace("#include <alphatest_fragment>",or("surface.y"))),t==="depth"){c.fragmentShader=`varying vec4 surface;
`+c.fragmentShader;return}c.fragmentShader=`varying vec4 surface;
uniform float fireTime;
`+(n?`uniform sampler2D shellAtlas; varying vec2 shellUV;
`:l?`varying float vIvory;
`:"")+(a?.header??"")+c.fragmentShader.replace("#include <emissivemap_fragment>",(a?.surface??(t==="boss"?da:ha))+(l?na(n):"")).replace("#include <opaque_fragment>",(ya[t]??ua("surface.x"))+`
#include <opaque_fragment>`)},e}function Si(e,t,r,i,a,o,n,s){let l=e==="boss",c=e==="echo"||e==="previewEcho",p=new _t({map:t?.albedo??null,normalMap:t?.normal??null,normalScale:new er(.61,-.61),metalness:l?.38:.075,roughness:l?.4:.57,transparent:c,depthWrite:!c,blending:c?Nt:Vr});return sr(p,e,r,i,a??(e==="hero"?pa:void 0),o,n,s)}function Vi(e,t,r,i){let a=t&&{key:t.key+".depth",drape:t};return sr(new Pr({depthPacking:Rr}),"depth",e,{value:0},a,r,void 0,i)}var Ze=.015,wa=.045,va=.04;function jt(e,t,r){let i=n=>e.find(s=>s.bone===t[n]?.[0]*8),a=t["foot_"+r],o=new y().fromArray(t["ball_"+r],1).sub(new y().fromArray(a,1));return{thigh:i("thigh_"+r),calf:i("calf_"+r),ankle:i("foot_"+r),ball:i("ball_"+r),twist:r==="l"?i("thigh_twist_02_l"):null,toe:o,heel:a[2]}}function xa(e,t=ce){let r=jt(e,t,"l"),i=jt(e,t,"r"),a=new y,o=new y,n=new y,s=new y,l=new y,c=new y,p=new y,f=new y,d=new y,u=new O,h=new O;function w(R,T,M){let j=M+R.ankle.bone,B=T[M+R.ankle.marker+1],L=f.copy(R.toe).applyQuaternion(u.fromArray(T,j)).y*T[j+7];return B+Math.min(-R.heel,L-va)}function v(R,T,M,j){let B=j+T.bone;R.copy(T.center).applyQuaternion(u.fromArray(M,B)).multiplyScalar(-M[B+7]),R.add(f.fromArray(M,B+4))}function _(R,T,M,j,B){let L=M+R.bone;u.fromArray(T,L).premultiply(h).normalize().toArray(T,L),f.fromArray(T,L+4).sub(j).applyQuaternion(h).add(B).toArray(T,L+4)}function x(R,T){if(p.y+c.y*R<T){f.set(0,1,0).projectOnPlane(l).normalize(),d.crossVectors(l,f);let M=d.dot(c);if(f.y>1e-6&&Math.abs(M)>1e-6){let j=X.clamp((T-p.y)/(R*f.y),-1,1);c.copy(f).multiplyScalar(j).addScaledVector(d,Math.sign(M)*Math.sqrt(1-j*j))}}p.addScaledVector(c,R)}function b(R,T,M,j,B=0,L=0){v(a,R.thigh,T,M),v(o,R.calf,T,M),n.fromArray(T,M+R.ankle.marker),s.copy(n).y+=j;let K=o.distanceToSquared(a),ie=o.distanceToSquared(n);if(B||L){let ae=Math.sqrt(K)+Math.sqrt(ie),Z=Math.sqrt(Math.max(0,ae*ae-(s.y-a.y)**2));f.set(n.x-a.x,0,n.z-a.z);let ne=Math.min(Z*.9999,Math.max(f.length(),Z*.98));f.x+=B,f.z+=L,f.clampLength(0,ne),s.x=a.x+f.x,s.z=a.z+f.z,B=s.x-n.x,L=s.z-n.z}l.subVectors(n,a).normalize(),c.subVectors(o,a).projectOnPlane(l),l.subVectors(s,a);let H=l.length();if(H<1e-6||(l.multiplyScalar(1/H),c.projectOnPlane(l),c.lengthSq()<1e-10))return;c.normalize();let te=(K-ie+H*H)/(2*H);te*te>=K||(p.copy(a).addScaledVector(l,te),x(Math.sqrt(K-te*te),Math.min(wa,o.y+j)),h.setFromUnitVectors(f.subVectors(o,a).normalize(),d.subVectors(p,a).normalize()),_(R.thigh,T,M,a,a),R.twist&&_(R.twist,T,M,a,a),h.setFromUnitVectors(f.subVectors(n,o).normalize(),d.subVectors(s,p).normalize()),_(R.calf,T,M,o,p),R.calf.marker>=0&&p.toArray(T,M+R.calf.marker),f.set(B,j,L),m(T,M+R.ankle.bone+4),m(T,M+R.ball.bone+4),m(T,M+R.ankle.marker))}function m(R,T){R[T]+=f.x,R[T+1]+=f.y,R[T+2]+=f.z}function g(){return{samples:Array.from({length:26},()=>({})),cursor:0,count:0,clock:0}}function S(R,T,M,j,B){let L=.2+3.35*X.smoothstep(j,.09,.14);R.clock+=B;for(let K=R.count;K>0;K--){let ie=R.samples,H=ie[(R.cursor+ie.length-K)%ie.length],te=R.clock-H.time;if(te>.16||K>1&&(j>.11||H.y>.11))continue;let ae=(T-H.x)*.5,Z=(M-H.z)*.5,ne=Math.hypot(ae,Z)+te*L;d.x+=ae-H.dx,d.z+=Z-H.dz,d.clampLength(0,ne),d.x+=H.dx-ae,d.z+=H.dz-Z}}let V=[r,i];function I(R,T,M,j,B=0,L=0){b(V[M],R,T,j,B,L)}let F=new O,q=new O,P=new y,z=new y(0,1,0),U=new y,C=new O,E=.15;function D(R,T,M,j){let{current:B,from:L,fade:K,push:ie,turning:H}=R,te=T.displayYaw??T.yaw;U.set(R.x-T.x,0,R.z-T.z).applyAxisAngle(z,-te),q.setFromAxisAngle(z,R.yaw-te);let ae=r.ankle.marker,Z=i.ankle.marker,ne=L[ae+1]>L[Z+1]?r:i,le=L[ae+2]>L[Z+2]?r:i,k=X.clamp(.13+L[le.ankle.marker+2]*.58,.1,.42);if(H){R.turnAge+=j;let W=T.yaw-te,G=Math.atan2(Math.sin(W),Math.cos(W));C.setFromAxisAngle(z,X.clamp(G,-.32,.32))}for(let W of V){let G=K;H?G=R.swingLeft===(W===r)?R.turnAge/E:0:ie&&W===le?G=(K-k)/(1-k):!ie&&!R.entry&&(G=W===ne?K/.45:(K-.45)/.55);let N=X.clamp(G,0,1),Q=X.smoothstep(N,0,1),{marker:ee,bone:A}=W.ankle;P.fromArray(L,ee).applyQuaternion(q).add(U),d.fromArray(L,M+ee),u.fromArray(L,M+A),H&&(d.applyQuaternion(C),u.premultiply(C));let re=ie?.105:.16*X.smoothstep(P.distanceTo(d),.05,.42);P.lerp(d,Q),P.y+=re*4*N*(1-N),n.fromArray(B,ee),F.fromArray(L,A).premultiply(q).slerp(u,Q),h.copy(F).multiply(u.fromArray(B,A).conjugate()),_(W.ankle,B,0,n,n),_(W.ball,B,0,n,n),P.sub(n),b(W,B,0,P.y,P.x,P.z)}H&&R.turnAge>=E&&(L.set(B),R.x=T.x,R.z=T.z,R.yaw=te,R.swingLeft=!R.swingLeft,R.turnAge=0)}function $(R,T,M,j,B,L,K,ie){let H=R.current,te=X.clamp(M/T.seconds,0,1)*T.frames,ae=R.footClip===T&&K<.1;R.feet??=V.map(g),R.footClip=T;for(let Z=0;Z<V.length;Z++){let ne=V[Z],le=R.feet[Z],k=T.footLocks[Z];if(!k.length)continue;let W=Math.min(Math.floor(te),k.length/2-2),G=ne.ankle.bone;f.copy(ne.toe).applyQuaternion(u.fromArray(H,G)).multiplyScalar(H[G+7]),f.add(n.fromArray(H,ne.ankle.marker));let N=j.x+f.x*B+f.z*L,Q=j.z+f.z*B-f.x*L,ee=W*2,A=X.lerp(k[ee],k[ee+2],te-W)*.001,re=X.lerp(k[ee+1],k[ee+3],te-W)*.001;d.set(A*B+re*L,0,re*B-A*L).clampLength(0,.54).multiplyScalar(ie),ae||(le.count=0),S(le,N,Q,f.y,K),d.clampLength(0,.54*ie);let fe=(le.cursor+le.samples.length-1)%le.samples.length,de=ae&&K===0,pe=le.samples[de?fe:le.cursor];pe.x=N,pe.z=Q,pe.y=f.y,pe.time=le.clock;let Fe=ne.ankle.marker,lt=H[Fe],je=H[Fe+2];d.lengthSq()>1e-8&&b(ne,H,0,0,d.x*B-d.z*L,d.z*B+d.x*L);let _e=H[Fe]-lt,Ve=H[Fe+2]-je;pe.dx=_e*B+Ve*L,pe.dz=Ve*B-_e*L,!de&&(le.count=Math.min(le.count+1,le.samples.length),le.cursor=(le.cursor+1)%le.samples.length)}}function J(R,T,M,j,B,L,K,ie){let H=w(R,T,M);if(H>=-Ze)return;let te=w(R,j,B),ae=w(R,L,K),Z=te+(ae-te)*ie,ne=Math.min(0,Z)-H;if(ne<=Ze)return;let le=Math.min(-H,Z)-H;b(R,T,M,le*X.smoothstep(ne,Ze,2*Ze))}function Y(R,T,M,j,B,L,K){J(r,R,T,M,j,B,L,K),J(i,R,T,M,j,B,L,K)}return{groundFeet:Y,anchorFeet:$,step:D,adjustFoot:I}}var xe={right:{center:[.045,.958,.487],axis:[.598,.484,.638]},left:{center:[.022,.959,-.492],axis:[.499,.41,-.764]}};function cr({centers:e,keys:t,count:r,bind:i,grip:a}){let o=(r-1)*8,n=r*8+t.indexOf("tip")*3,s=r*8+t.indexOf("base")*3,l=new y().fromArray(e,(r-1)*3),c=new y().fromArray(a.shaft),p=a.tip&&new y().fromArray(a.tip).sub(l),f=I(i.hand_l[0],a.left),d=I(i.hand_r[0],a.right),u=F(),h=F(),w=new y,v=new y,_=new y,x=new y,b=new O,m=new O,g=new O,S=new y,V=new y;function I(P,z){let U=new y().fromArray(z).sub(new y().fromArray(e,P*3));return(C,E,D)=>{let $=D+P*8;return C.copy(U).multiplyScalar(E[$+7]).applyQuaternion(m.fromArray(E,$)).add(S.fromArray(E,$+4))}}function F(){return{right:new y,left:new y,tip:new y,base:new y}}function q(P,z,U){let C=U+o;return g.fromArray(z,C).conjugate(),V.fromArray(z,C+4),d(P.right,z,U).sub(V).applyQuaternion(g),f(P.left,z,U).sub(V).applyQuaternion(g),P.tip.fromArray(z,U+n).sub(V).applyQuaternion(g),P.base.fromArray(z,U+s).sub(V).applyQuaternion(g),S.copy(P.left).addScaledVector(l,z[C+7]).addScaledVector(c,-z[C+7]),Math.hypot(S.x,S.z)}return(P,z,U,C,E,D,$,J=!0,Y)=>{let R=Math.max(q(u,U,C),q(h,E,D));if(d(x,P,z),b.fromArray(P,z+o),u.right.lerp(h.right,$),J&&R<.23){v.copy(u.left).lerp(h.left,$).sub(u.right).applyQuaternion(b),f(w,P,z).sub(x);let T=Math.min(w.length(),v.length()),M=X.smoothstep(T,.09,.27)*(1-X.smoothstep(R,.04,.23));m.setFromUnitVectors(v.normalize(),w.normalize()),g.identity().slerp(m,M),b.premultiply(g).toArray(P,z+o)}if(Y!=null&&p){v.copy(p).multiplyScalar(P[z+o+7]).sub(u.right).applyQuaternion(b);let T=Y-x.y;if(v.y<T){let M=Math.hypot(v.x,v.z);if(M>1e-6){let j=Math.asin(Math.min(1,T/v.length()))-Math.atan2(v.y,M);w.set(-v.z/M,0,v.x/M),b.premultiply(m.setFromAxisAngle(w,j)).toArray(P,z+o)}}}_.copy(x).sub(u.right.applyQuaternion(b)),_.toArray(P,z+o+4),u.tip.lerp(h.tip,$).applyQuaternion(b).add(_).toArray(P,z+n),u.base.lerp(h.base,$).applyQuaternion(b).add(_).toArray(P,z+s)}}function fr(){let e=new O;return function(t,r,i,a,o=0){let n=t.dot(r),s=n<0?-1:1;if(a){e.copy(t).conjugate().multiply(r);let p=e.x*a[o]+e.y*a[o+1]+e.z*a[o+2]+e.w*a[o+3];p!==0&&Math.abs(n)<.99999&&(s=p<0?-1:1),a[o]=e.x*s,a[o+1]=e.y*s,a[o+2]=e.z*s,a[o+3]=e.w*s}let l=1-i,c=i*s;if(n*s<.9995){let p=Math.acos(n*s);l=Math.sin(l*p),c=Math.sin(c*p)}return t.set(t.x*l+r.x*c,t.y*l+r.y*c,t.z*l+r.z*c,t.w*l+r.w*c).normalize(),t}}var ba={pelvis:"hips",spine_05:"chest",head:"head",foot_l:"leftFoot",foot_r:"rightFoot",calf_l:"leftKnee",calf_r:"rightKnee"},Xt=["l","r"].flatMap(e=>[["pelvis","thigh_"+e],["thigh_"+e,"calf_"+e],["calf_"+e,"foot_"+e],["foot_"+e,"ball_"+e]]),_a=["l","r"].flatMap(e=>{let t=[],r=(i,a)=>t.push([i+"_"+e,a+"_"+e]);r("upperarm","lowerarm"),r("lowerarm","hand");for(let i of["upperarm","lowerarm"])r(i,i+"_twist_01"),r(i,i+"_twist_02");for(let i of["index","middle","ring","pinky","thumb"]){let a=i==="thumb"?"hand":i+"_metacarpal";a!=="hand"&&r("hand",a),r(a,i+"_01"),r(i+"_01",i+"_02"),r(i+"_02",i+"_03")}return t});function ka({count:e,hands:t,centers:r,keys:i,bind:a}){if(!a&&(e!==qt.length+2||t?.left?.index!==ce.hand_l[0]||t?.right?.index!==ce.hand_r[0]))return null;let o=a??ce;return(a?a.index_metacarpal_l?[...Xt,..._a]:Xt:qt).map(([n,s])=>{let[l,c,p,f]=o[s],[d]=o[n],u=new y(c,p,f),h=i.indexOf(ba[s]);return{bone:l*8,parent:d*8,offset:u.clone().sub(new y().fromArray(r,d*3)),center:new y().fromArray(r,l*3).sub(u),marker:h===-1?-1:e*8+h*3}})}function Ma(e){let{count:t,stride:r}=e,i=ka(e),a=i&&xa(i,e.bind),o=e.grip&&e.bind&&cr(e),n=Array.from({length:t},(h,w)=>w).filter(h=>!i?.some(({bone:w})=>h*8===w)),s=new O,l=new O,c=new O,p=fr(),f=new y,d=new y;function u(h,w,v,_,x,b,m,g){if(m===0||m===1){let S=m===0?v:x,V=m===0?_:b;for(let I=0;I<r;I++)h[w+I]=S[V+I];return}for(let S=t*8;S<r;S++)h[w+S]=v[_+S]+(x[b+S]-v[_+S])*m;for(let S of n){let V=S*8;s.fromArray(v,_+V),l.fromArray(x,b+V),p(s,l,m,g,V/2),s.toArray(h,w+V);for(let I=V+4;I<V+8;I++)h[w+I]=v[_+I]+(x[b+I]-v[_+I])*m}if(i){for(let S of i){let{bone:V,parent:I,marker:F}=S,q=w+V;s.fromArray(v,_+V),l.fromArray(x,b+V),!e.bind&&V===ce.pelvis[0]*8?(p(s,l,m,g,V/2),f.fromArray(h,w+F)):(s.premultiply(c.fromArray(v,_+I).conjugate()),l.premultiply(c.fromArray(x,b+I).conjugate()),p(s,l,m,g,V/2),c.fromArray(h,w+I),s.premultiply(c).normalize(),f.copy(S.offset).applyQuaternion(c).multiplyScalar(h[w+I+7]),f.add(d.fromArray(h,w+I+4)),F>=0&&f.toArray(h,w+F)),s.toArray(h,q);let P=v[_+V+7]+(x[b+V+7]-v[_+V+7])*m;h[q+7]=P,d.copy(S.center).applyQuaternion(s).multiplyScalar(P).add(f).toArray(h,q+4)}o?.(h,w,v,_,x,b,m),a.groundFeet(h,w,v,_,x,b,m)}}return{blend:u,anchorFeet:a?.anchorFeet,step:a?.step,adjustFoot:a?.adjustFoot}}function za({count:e,keys:t,hands:r}){if(r?.right?.index!==ce.hand_r[0]||e<=ce.spine_01[0]||!t.includes("hips"))return;let i=ce.pelvis[0]*8,a=e*8,o=a+t.indexOf("hips")*3,n=new O,s=new O,l=new y,c=new y;function p(x,b){c.fromArray(x,b).applyQuaternion(n).add(l).toArray(x,b)}function f(x,b){n.fromArray(x,i).multiply(s.fromArray(b,i).conjugate()).normalize();let m=1-X.smoothstep(Math.abs(n.w),Math.cos(Math.PI/4),Math.cos(Math.PI/12));if(m){m<1&&n.slerp(s.identity(),1-m),l.fromArray(x,o).sub(c.fromArray(b,o).applyQuaternion(n));for(let g=0;g<a;g+=8)s.fromArray(b,g).premultiply(n).toArray(b,g),p(b,g+4);for(let g=a;g<b.length;g+=3)p(b,g)}}let d=r.right.index*8,u=a-8,h=new O,w=new O;function v(x,b){return b.fromArray(x,d).conjugate().multiply(s.fromArray(x,u))}function _(x,b,m,g){v(b,h).slerp(v(m,w),g).premultiply(s.fromArray(x,d)).normalize().toArray(x,u)}return{align:f,blade:_}}function Aa(e,t,r,i,a){let o=[t,r],n=[e.foot_l[0]*8,e.foot_r[0]*8],s=new O,l=new y,c=new y;function p(h,w,v){let _=n[w];return c.fromArray(v).applyQuaternion(s.fromArray(h,_)).multiplyScalar(h[_+7]).add(l.fromArray(h,o[w]))}function f(h,{side:w,sole:v,x:_,z:x},b,m,g,S=g){if(!g)return;let V=p(h,w,v);i(h,0,w,(.02-V.y)*S,(b+_-V.x)*g,(m+x-V.z)*g)}function d(h,w,v){let{side:_,entry:x}=w,{time:b}=v,m=X.smoothstep(b,x.start,x.plant)*(1-X.smoothstep(b,x.release,x.end));if(m){let g=p(h,1-_,x.sole),S=v.x+x.x-g.x,V=v.z+v.reach*x.fraction-g.z;i(h,0,1-_,0,S*m,V*m)}f(h,w,v.endX,v.endZ,X.smoothstep(b,w.reach,w.land))}function u(h,w,v){let{side:_,recovery:x}=w;if(v.time<w.end){let D=1-X.smoothstep(v.time,w.release,w.end),$=1-X.smoothstep(v.time,w.roll,w.release);return f(h,w,v.x,v.z,D,$)}let{start:b,plant:m,release:g,end:S,sole:V,x:I,z:F}=x;if(v.time<=b||v.time>=S)return;let q=p(h,_,V),P=v.x+I-q.x,z=v.z+F-q.z,U=X.smoothstep(v.time,g,S),C=X.smoothstep(v.time,b,m)*(1-U),E=.16*X.smoothstep(Math.hypot(P,z),.1,.6)*4*U*(1-U);i(h,0,_,E,P*C,z*C)}return(h,w,v)=>{if(v.entry)return d(h,w,v);if(v.recovery)return u(h,w,v);let{side:_,sole:x,x:b,z:m}=w,{plant:g,orbit:S,tuck:V,load:I,yaw:F}=v,q=p(h,_,x),P=Math.cos(F),z=Math.sin(F),U=(v.x+P*b+z*m-b)*g,C=(v.z+P*m-z*b-m)*g,E=.35;a(h,0,(b-q.x)*S+U*E),a(h,1,-I),a(h,2,(m-q.z)*S+C*E);let D=(.02-q.y)*S;i(h,0,_,I+V+D,U*(1-E),C*(1-E)),i(h,0,1-_,I*.6+V*.45)}}var Sa=ce.pelvis[0]*8,Dt=ce.spine_01[0]*8,Gt=Math.cos(30*Math.PI/360),ht=Math.cos(120*Math.PI/360);function Va(e,t,r){let i=Math.cos(t),a=Math.sin(t),o=Math.cos(t*.5),n=Math.sin(t*.5),s=1,l=s*(1-i)-t*.8,c=-s*a;function p(f){let d=e[f+1],u=e[f+2];e[f+1]=d*i-u*a+l,e[f+2]=d*a+u*i+c}for(let f=0;f<r;f+=8){let d=e[f],u=e[f+1],h=e[f+2],w=e[f+3];e[f]=o*d+n*w,e[f+1]=o*u-n*h,e[f+2]=o*h+n*u,e[f+3]=o*w-n*d,p(f+4)}for(let f=r;f<e.length;f+=3)p(f)}function Pa(e,t,r,i){for(let a=0,o=0;a<t.length;a+=3,o+=8){let n=e[o],s=e[o+1],l=e[o+2],c=e[o+3],p=e[o+7],f=n*n,d=s*s,u=l*l,h=n*s,w=n*l,v=s*l,_=c*n,x=c*s,b=c*l,m=t[a],g=t[a+1],S=t[a+2];r[i]=(1-2*(d+u))*p,r[i+1]=2*(h-b)*p,r[i+2]=2*(w+x)*p,r[i+4]=2*(h+b)*p,r[i+5]=(1-2*(f+u))*p,r[i+6]=2*(v-_)*p,r[i+8]=2*(w-x)*p,r[i+9]=2*(v+_)*p,r[i+10]=(1-2*(f+d))*p;for(let V=0;V<3;V++)r[i+3]=e[o+4+V]-r[i]*m-r[i+1]*g-r[i+2]*S,i+=4}}function Ie(e,t,r,i,a,o,n){let s=i[a]*r[0]+i[a+1]*r[1]+i[a+2]*r[2]+i[a+3],l=i[a+4]*r[0]+i[a+5]*r[1]+i[a+6]*r[2]+i[a+7],c=i[a+8]*r[0]+i[a+9]*r[1]+i[a+10]*r[2]+i[a+11];(e[t]??=new y).set(e.x+o*s+n*c,e.y+l,e.z+o*c-n*s)}function Ra(e,t,r,i){let a=t+r*12;for(let{joint:o,transform:n}of i){let s=t+o*12;for(let l=0;l<3;l++,s+=4){let c=e[s],p=e[s+1],f=e[s+2];for(let d=0;d<16;d+=4)e[a++]=c*n[d]+p*n[d+1]+f*n[d+2];e[a-1]+=e[s+3]}}}function Ua(e,t,r=null,i=null,a=null){let{clips:o,count:n,keys:s,stride:l,hands:c,strideBones:p}=e,f=n+(r?.length??0),d=new Float32Array(e.centers),u=new WeakMap,{blend:h,anchorFeet:w,step:v,adjustFoot:_}=Ma(e),x=e.bind&&e.footwork,b=e.bladeMarkers?.nodachi&&c&&!e.grip&&cr({...e,bind:ce,grip:{right:xe.right.center,left:xe.left.center,shaft:e.bladeMarkers.nodachi.base,tip:e.bladeMarkers.nodachi.tip}}),m=!1,g=new Float32Array(l),S=o.hammer_dmg_f&&new Float32Array(l*2),V=n*8,I=V+s.indexOf("hips")*3,F=V+s.indexOf("leftFoot")*3,q=V+s.indexOf("rightFoot")*3,P=x&&Aa(e.bind,F,q,_,B),z=V-8,U=new y().fromArray(d,(n-1)*3),C=new O,E=new y,D=new y,$=new O;function J(k,W){return E.copy(U).applyQuaternion($.fromArray(k,W)).multiplyScalar(k[W+7])}function Y(k,W,G,N,Q,ee,A,re=!1,fe){if(h(k,0,G,N,G,Q,ee,A),!(ee===0||ee===1)){if(m)return b(k,0,G,re?Q:N,G,Q,ee,!0,fe);Tt(W.weapon).gripBlend&&(D.copy(J(G,N+z)).lerp(J(G,Q+z),ee),D.subVectors(J(k,z),D),k[z+4]+=D.x,k[z+5]+=D.y,k[z+6]+=D.z)}}function R(k,W,G,N){N&&W.cycle&&(W=W.cycle);let Q=N?G%W.seconds:G,ee=Math.min(1,Math.max(0,Q/W.seconds))*W.frames,A=Math.min(Math.floor(ee),W.frames-1),re=W.offset+A*l;Y(k,W,W.samples??t,re,re+l,ee-A),W.poseHeight&&B(k,1,-W.poseHeight(Q))}let T,M;function j(k,W,G,N){if(T||(T=new Float32Array(l*2),M=T.subarray(l)),!k.weight){N&&R(g,o[k.idle],G,!0);return}let Q=0;for(let ee of k.tracks){if(!ee.weight)continue;let A=o[ee.clip];Q===0?R(g,A,ee.time,!0):(T.set(g),R(M,A,ee.time,!0),Y(g,A,T,0,l,ee.weight/(Q+ee.weight))),Q+=ee.weight}(!Q||k.weight<.999)&&(T.set(g),N?R(M,o[k.idle],G,!0):M.set(W),Q?Y(g,o[k.tracks[0].clip],T,0,l,1-k.weight):g.set(M))}function B(k,W,G){for(let N=4+W;N<V;N+=8)k[N]+=G;for(let N=V+W;N<l;N+=3)k[N]+=G}function L(k,W=g){for(let G=0;G<3;G++)B(k,G,W[I+G]-k[I+G]),k[F+G]=W[F+G],k[q+G]=W[q+G];for(let G of p){let N=G*8;for(let Q=N;Q<N+8;Q++)k[Q]=W[Q]}}function K(k){if(!c||V<=Dt)return L(k);let W=Math.abs($.fromArray(k,Dt).dot(C.fromArray(g,Sa)));if(W>=Gt)return L(k);if(W<=ht)return;let G=Ae((W-ht)/(Gt-ht));h(M,0,k,0,g,0,G),L(k,M)}let ie=za(e),H,te,ae,Z;function ne(k,W,G){if(H||(H=new Float32Array(l*3),te=H.subarray(0,l),ae=H.subarray(l,l*2),Z=H.subarray(l*2)),te.set(k),R(ae,W.clip,W.time,!1),W.airborne>0){R(Z,W.airClip,W.time,!1);let N=ae[I+1]-Z[I+1];B(Z,1,N),h(ae,0,H,l,H,l*2,W.airborne)}W.planted&&ie?.align(te,ae),h(k,0,H,0,H,l,W.weight),m&&(W.planted&&ie?.blade(k,te,ae,W.weight),b(k,0,H,0,H,l,W.weight,!0,W.planted?G:void 0)),W.planted&&L(k,te)}function le(k,W){let G=W.age/W.duration,N=W.strength*Ae(G/.19)*(1-Ae((G-.32)/.68));R(S,o.hammer_dmg_f,.04+G*.21,!1),S.set(k,l),h(k,0,S,l,S,0,N)}return function(k,W,G,N){m=b&&(k.visualWeapon??k.weapon)==="nodachi"&&!k.bare;let Q=k.footwork&&o[k.footwork.tracks[0].clip]?k.footwork:null,ee=Q??(k.stride?o[k.stride.clip]:null),A=u.get(k);A||(A={motion:a&&Lr(k)?a(o):null,clip:null,movement:ee,current:new Float32Array(l),fade:1,from:new Float32Array(l*2)},u.set(k,A));let re=A.motion?.update(k,Q,W),fe=re??k,de=o[fe.clip];if(!de)throw new Error("Unknown "+k.side+" animation "+fe.clip);let pe=Q?.full&&!re?.recovering,Fe=pe?Q:de,lt=A.movement!==ee&&!re?.recovering;(A.clip!==Fe||lt||re?.restart)&&(A.footClip=null,A.planted=!!Q&&A.movement===Q&&(!re||A.weight>.9),A.fade=!A.clip||jr(k)&&!k.smoothEcho?1:0,x&&(A.push=de===o[x.clip],A.entry=x.entries[fe.clip],A.step=A.push||A.entry||de===o[x.idle]&&!Q,A.turning=pe&&A.clip!==null,A.turnAge=0,A.swingLeft=k.displayYaw>A.lastYaw,A.x=A.lastX,A.z=A.lastZ,A.yaw=A.lastYaw),A.duration=re?.duration??A.entry??(A.step?.34:k.side==="boss"?.095:.066),re&&!A.fade&&(re.serial++,A.history??=new Float32Array(n*4),A.history.fill(0)),A.drawing=m&&!A.hadBlade,A.clip=Fe,A.from.set(A.current)),A.hadBlade=m,A.movement=ee,A.weight=Q?.weight,pe||R(A.current,de,fe.time,fe.loop),Q&&(j(Q,A.current,fe.time,pe),pe&&A.current.set(g));let je=k.y===0?k.bladeFloor:void 0,_e=k.impactPose;if(_e?.from&&(R(A.current,o[_e.from.base],_e.from.time,!1),ne(A.current,_e.from,je)),_e?.weight&&ne(A.current,_e,je),k.pitch&&Va(A.current,k.pitch,V),k.recoil&&de===o.hammer_idle&&!i?.handlesRecoil?.(k)&&le(A.current,k.recoil),Q&&!pe&&Q.weight>0&&!k.fullBodyAccent?K(A.current):!Q&&ee&&ee!==de&&(R(g,ee,k.stride.time,!0),L(A.current)),A.fade<1){if(A.fade=Math.min(1,A.fade+(re?.delta??W)/A.duration),re?.outgoing){let{clip:ue,time:we}=re.outgoing;A.previous??=A.from.subarray(0,l),R(A.previous,o[ue],we,!1)}A.from.set(A.current,l),Y(A.current,de,A.from,0,l,Ae(A.fade),A.history,A.drawing,je),A.step&&A.fade<1&&v(A,k,l),A.planted&&Q?.weight>0&&!k.fullBodyAccent&&K(A.current)}A.turning&&(A.from.set(A.current,l),v(A,k,l,W)),re&&(re.fade=Ae(A.fade),re.blendPoses=A.fade<1?A.from:null,k.motionPose=re);let Ve=N*f*12,nt=k.displayYaw??k.yaw;x&&(A.lastX=k.x,A.lastZ=k.z,A.lastYaw=nt);let ke=Math.cos(nt),Me=Math.sin(nt),st=re?.outgoing&&A.fade<1?re.outgoing:fe,Be=o[st.clip],Rt=(st===fe?Ae(A.fade):1-Ae(A.fade))*(1-(Q?.weight??0));Be.footLocks&&Rt>0&&!k.motionState?.aerial&&k.y<=.001?w(A,Be,st.time,k,ke,Me,re?.delta??W,Rt):A.footClip=null,Be.pivot&&k.pivotStep&&P(A.current,Be.pivot,k.pivotStep);let Ye=i?.(k,A.current,e)??A.current;Pa(Ye,d,G,Ve),r&&k.secondary&&Ra(G,Ve,n,r);let ct=V;for(let ue of s){let we=Ye[ct++],gr=Ye[ct++],Ut=Ye[ct++];k[ue]?.isVector3||(k[ue]=new y),k[ue].set(k.x+ke*we+Me*Ut,k.y+gr,k.z+ke*Ut-Me*we)}let ft=k.visualWeapon??k.weapon;if(Tt(ft).twinHands){let ue=Ve+c.left.index*12,we=Ve+c.right.index*12;Ie(k,"leftHand",c.left.wrist,G,ue,ke,Me),Ie(k,"rightHand",c.right.wrist,G,we,ke,Me),Ie(k,"leftTip",c.left.tip,G,ue,ke,Me),Ie(k,"rightTip",c.right.tip,G,we,ke,Me),k.tip.copy(k.rightTip),k.base.copy(k.rightHand)}else if(e.bladeMarkers?.[ft]){let ue=e.bladeMarkers[ft],we=Ve+(n-1)*12;Ie(k,"base",ue.base,G,we,ke,Me),Ie(k,"tip",ue.tip,G,we,ke,Me)}}}var Fa={base:[0,.1,0],tip:[.05,1.23,0]};function Pi(e,t){return e.bladeMarkers?.[t]??Fa}var pr=new y(0,1,0),Ta=new y(1,1,1);function he(e,t,r){return e.set(t[r],t[r+1],t[r+2],t[r+3],t[r+4],t[r+5],t[r+6],t[r+7],t[r+8],t[r+9],t[r+10],t[r+11],0,0,0,1)}function kt(e){let t=new y,r=new y,i=new O,a=new O;function o(n,s,l=0){let{grips:c,gripStride:p,frames:f}=n,d=s*f,u=Math.min(Math.floor(d),f-1),h=d-u,w=u*p+l,v=w+p;t.fromArray(c,w).lerp(r.fromArray(c,v),h),i.fromArray(c,w+3).slerp(a.fromArray(c,v+3),h),e?.fromArray(c,w+7).lerp(r.fromArray(c,v+7),h)}return{position:t,rotation:i,nock:e,read:o}}function Ne(e,t,r){let i=new y,a=kt(r);return(o,n,s,l,c)=>{a.read(l,c,t),he(o,n,(s+e.index)*12),i.fromArray(e.wrist).applyMatrix4(o),o.compose(a.position.add(i),a.rotation,Ta)}}function et(e,t){return(r,i,a)=>he(r,i,(a+e)*12).multiply(t)}function hr(e){let t=new O,r=new y,i=new y,a=new y;return(o,n,s,l)=>{let c=s+l*8;t.fromArray(n,c);let p=n[c+7];return i.fromArray(e.centers,l*3).applyQuaternion(t),a.fromArray(n,c+4).addScaledVector(i,-p),o.compose(a,t,r.setScalar(p))}}function Ia(e,t,r){let i=e.count-1,a=et(i,r),o=hr(e),n=new oe,s=new y,l=new y;function c(p,f,d){p.setFromMatrixPosition(r).applyMatrix4(o(n,f,d,i)),p.applyMatrix4(o(n,f,d,t.index).invert())}return(p,f,d,u,h)=>{if(a(p,f,d),!u?.samples)return;let w=h*u.frames,v=Math.min(Math.floor(w),u.frames-1),_=u.offset+v*e.stride;c(s,u.samples,_),c(l,u.samples,_+e.stride),he(n,f,(d+t.index)*12),p.setPosition(s.lerp(l,w-v).applyMatrix4(n))}}function qa(e,t,r,i){let a=e.hands[t],o=t==="left",n=!o&&i&&new O().setFromRotationMatrix(i),s=new O,l=new O,c=new O,p=fr(),f=new Float32Array(4),d=a.index*8,u=(e.count-1)*8,h=new y,w=new oe,v=new y,_=new y,x=new O,b=r&&new y,m=kt(r&&new y),g,S,V,I,F;return(q,P,z,U,C,E)=>{let D=U?.motionPose;if(!D){g=null;return}let $=o&&E.gripStride;(g!==U||S!==D.serial)&&(f.fill(0),F=g===U&&D.serial===S+1,I=F&&($||C!==V||I),F&&m.rotation.copy(x),I&&(m.position.copy(_),m.nock?.copy(b)),g=U,S=D.serial,V=C),he(w,P,(z+a.index)*12),h.fromArray(a.wrist).applyMatrix4(w),q.decompose(_,x,v),_.sub(h),D.fade>=1&&(I=!1);let J=n&&(!E||E.gripStride),Y=D.blendPoses,R=1-D.fade;if(I){let M=$&&D.outgoing&&e.clips[D.outgoing.clip];M?.gripStride&&m.read(M,X.clamp(D.outgoing.time/M.seconds,0,1)),_.lerp(m.position,R),Y||x.slerp(m.rotation,R),r?.lerp(m.nock,R)}let T=Y&&(J||I);T&&(s.setFromRotationMatrix(w).normalize(),J&&x.fromArray(Y,e.stride+u).multiply(n),J||$?l.fromArray(Y,e.stride+d):l.copy(s),x.premultiply(l.conjugate()),J&&(!F||D.outgoing)?c.fromArray(Y,u).multiply(n):c.copy(m.rotation),c.premultiply(l.fromArray(Y,d).conjugate()),x.copy(p(c,x,D.fade,f)).premultiply(s).normalize()),(I||T)&&q.compose(h.add(_),x,v),b?.copy(r)}}function Ca(e,t,r){let i=new oe,a=new y,o=new y,n=new y,s=new O,l=new O;return(c,p,f)=>{e(c,p,f),t(i,p,f),a.setFromMatrixPosition(c),o.setFromMatrixPosition(i).sub(a);let d=o.length(),u=1-X.smoothstep(d,r?.84:.24,r?.95:.36);if(!u||d<.04)return;o.multiplyScalar((r?1:-1)/d),n.copy(pr).transformDirection(c);let h=u*X.smoothstep(n.dot(o),.66,.9);h&&(s.setFromUnitVectors(n,o),l.identity().slerp(s,h),c.premultiply(i.makeRotationFromQuaternion(l)).setPosition(a))}}function Wa(e,t,r){let i=[new y(0,-.75,-.213),new y(0,.75,-.213)],a=new y,o=new y,n=new oe;return(s,l,c,p)=>{if(l&&s.z<-.22){r?o.lerpVectors(r.index_02_r,r.middle_02_r,.5):(t(n,c,p),o.setFromMatrixPosition(n)),o.applyMatrix4(n.copy(l).invert());let f=o.distanceTo(s),d=1-(r?X.smoothstep(f,.28,.39):X.smoothstep(f,.16,.26));s.lerp(o,d*X.smoothstep(-s.z,.22,.37))}for(let f=0;f<e.length;f++){let d=e[f];a.subVectors(i[f],s),d.position.lerpVectors(i[f],s,.5),d.scale.y=a.length(),d.quaternion.setFromUnitVectors(pr,a.normalize())}}}function dr(e,t,r,i,a){let o=0;for(let n of i.tracks)!i.weight||!n.weight||(o+=n.weight,a(e[n.clip],n.time,n.weight/o));(!o||i.weight<.999)&&a(t,r,o?1-i.weight:1)}function Ea(e,t){let r=new y,i=new O,a=new y,o=kt(t===10?new y:null),n=new Float32Array(t*2),s={frames:1,grips:n,gripStride:t};function l(c,p,f){o.read(c,p%c.seconds/c.seconds),r.lerp(o.position,f),i.slerp(o.rotation,f),o.nock&&a.lerp(o.nock,f)}return(c,p,f,d)=>{if(!f?.full||d?.recovering)return c;let u=d?e[f.idle]??c:c;return!f.weight&&u===c?c:(dr(e,u,d?.time??p,f,l),r.toArray(n),i.toArray(n,3),t===10&&a.toArray(n,7),s)}}function La(e,t=!1){let r=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},n={},s=e[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=s;let c=0;for(let p=0;p<e.length;++p){let f=e[p],d=0,u=0;if(r!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;n[h]===void 0&&(n[h]=[]),n[h].push(f.morphAttributes[h]),u++}if(u!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(r)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,p),c+=h}}if(r){let p=0,f=[];for(let d=0;d<e.length;++d){let u=e[d].index;for(let h=0;h<u.count;++h)f.push(u.getX(h)+p);p+=e[d].attributes.position.count}l.setIndex(f)}for(let p in o){let f=Ht(o[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;l.setAttribute(p,f)}for(let p in n){let f=n[p][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[p]=[];for(let d=0;d<f;++d){let u=[];for(let w=0;w<n[p].length;++w)u.push(n[p][w][d]);let h=Ht(u);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;l.morphAttributes[p].push(h)}}}return l}function Ht(e){let t,r,i,a=-1,o=0;for(let c=0;c<e.length;++c){let p=e[c];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=p.itemSize),r!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=p.gpuType),a!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=p.count*r}let n=new t(o),s=new at(n,r,i),l=0;for(let c=0;c<e.length;++c){let p=e[c];if(p.isInterleavedBufferAttribute){let f=l/r;for(let d=0,u=p.count;d<u;d++)for(let h=0;h<r;h++){let w=p.getComponent(d,h);s.setComponent(d+f,h,w)}}else n.set(p.array,l);l+=p.count*r}return a!==void 0&&(s.gpuType=a),s}function Ri(e,t){if(t===Ur)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Ft||t===Fr){let r=e.getIndex();if(r===null){let o=[],n=e.getAttribute("position");if(n!==void 0){for(let s=0;s<n.count;s++)o.push(s);e.setIndex(o),r=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=r.count-2,a=[];if(t===Ft)for(let o=1;o<=i;o++)a.push(r.getX(0)),a.push(r.getX(o)),a.push(r.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(r.getX(o)),a.push(r.getX(o+1)),a.push(r.getX(o+2))):(a.push(r.getX(o+2)),a.push(r.getX(o+1)),a.push(r.getX(o)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(a),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}var He=.0155,it=new y(0,1,0),ja=new y(1,1,1);function $t(e,t,r){let i=e.elements;for(let a=0;a<3;a++)t[r++]=i[a],t[r++]=i[a+4],t[r++]=i[a+8],t[r++]=i[a+12]}function Bt(e,t,r,i){let a=e.hands[t],o=new y().fromArray(xe[t].center),n=new y().fromArray(xe[t].axis).normalize(),s=e.gripPose[t].map(([P,z])=>({index:P,relative:new oe().fromArray(z)})),l=new oe,c=new oe,p=new oe,f=new y,d=new y,u=new y,h=new y,w=new y,v=new y,_=new y,x=new y,b=new O,m=new O,g=new O,S=new O,V;function I(P,z,U,C,E){he(l,P,(z+a.index)*12),f.fromArray(a.wrist).applyMatrix4(l),u.copy(n).transformDirection(l);let D=u.dot(C),$=D<0?-1:1,J=X.smoothstep(Math.abs(D),.25,.59);if(!J)return 0;u.multiplyScalar($),b.setFromUnitVectors(u,C),d.copy(o).applyMatrix4(l).sub(f).applyQuaternion(b);let Y=h.subVectors(f,U).dot(C);V=X.clamp(Y,r+($>0?.045:.1),i-($>0?.1:.045)),h.copy(U).addScaledVector(C,V).sub(f),v.copy(h).addScaledVector(C,Y-V);let R=Math.max(d.distanceTo(v),Math.abs(Y-V)),T=J*(1-X.smoothstep(R,E,E+.05));if(!T)return 0;let M=Math.atan2(w.crossVectors(d,v).dot(C),d.dot(v));return m.setFromAxisAngle(C,X.clamp(M,-.45,.45)),d.applyQuaternion(m),w.subVectors(d,h),m.multiply(b),T}function F(P,z,U){m.premultiply(P),d.applyQuaternion(P),h.copy(z).addScaledVector(U,V),w.addVectors(f,d).sub(h)}function q(P,z,U,C=0){if(C&&(U*=1-C*X.smoothstep(w.length(),.026,.055)),!!U){g.identity().slerp(m,U),l.premultiply(c.makeRotationFromQuaternion(g)),x.fromArray(a.wrist).applyMatrix4(l),x.subVectors(f,x),C&&x.addScaledVector(w,-U*C),x.add(_.setFromMatrixPosition(l)),l.setPosition(x),$t(l,P,(z+a.index)*12);for(let{index:E,relative:D}of s){let $=(z+E)*12;c.multiplyMatrices(l,D),U<1&&(he(p,P,$),x.setFromMatrixPosition(p).lerp(_.setFromMatrixPosition(c),U),g.setFromRotationMatrix(p).slerp(S.setFromRotationMatrix(c),U),c.compose(x,g,ja)),$t(c,P,$)}}}return{measure:I,rotate:F,apply:q,wrist:f,socket:d,shift:w}}function Xa(e,t,r){let i=r&&Math.cos(r*.5),a=new y,o=new y,n=new y,s=new O,l=new O,c=new oe;return(p,f,d,u)=>{a.subVectors(t.wrist,e.wrist),o.subVectors(t.socket,e.socket);let h=a.dot(d),w=a.lengthSq()-o.lengthSq();if(w<=0||Math.abs(h)<=.07)return;let v=Math.sign(h)*Math.sqrt(w);n.copy(d).multiplyScalar(v).sub(o).normalize(),a.normalize();let _=u*X.smoothstep(Math.abs(h),.07,.13)*X.smoothstep(n.dot(a),.7,.87);_&&(s.setFromUnitVectors(n,a),r&&s.w<i?l.identity().slerp(s,_*r/(2*Math.acos(s.w))):l.identity().slerp(s,_),p.premultiply(c.makeRotationFromQuaternion(l)),d.applyQuaternion(l),e.rotate(l,f,d),t.rotate(l,f,d))}}function Da(e,t,r,i,a,o=!1,n=null,s){if(!e.gripPose)return;let l=Bt(e,r,i,a),c=o&&Bt(e,"left",i,a),p=o&&Xa(l,c,s),f=new y,d=new y,u=new y,h=new oe,w=new y;return n&&w.fromArray(n),t.updateMatrix(),(v,_,x)=>{h.multiplyMatrices(x,t.matrix),d.copy(it).transformDirection(h),f.copy(w).applyMatrix4(h);let b=l.measure(v,_,f,d,.08),m=a>.6?.1+.08*(1-b):.1,g=c&&c.measure(v,_,f,d,m);!b&&!g||(u.setFromMatrixPosition(x),b&&g&&p(x,f,d,b*g),b&&(u.addScaledVector(l.shift,b),l.apply(v,_,b)),g&&(u.addScaledVector(c.shift,g*(1-b)),b&&(c.shift.sub(l.shift),c.shift.addScaledVector(d,-c.shift.dot(d))),c.apply(v,_,g,b)),x.setPosition(u))}}function Ga(e){let t=new oe,{right:r,left:i}=e.hands,a=new y,o=new y,n=new y;function s(l,c,p){p?(o.copy(p.right),n.copy(p.left)):(he(t,l,(c+r.index)*12),a.fromArray(r.wrist).applyMatrix4(t),o.fromArray(xe.right.center).applyMatrix4(t),he(t,l,(c+i.index)*12),n.fromArray(xe.left.center).applyMatrix4(t))}return{sample:s,wrist:a,right:o,left:n}}function qe(e,t,r){if(!r)return Object.assign(e,t);let i=t.weight*(1-r);e.weight=e.weight*r+i,e.weight&&(e.height+=(t.height-e.height)*i/e.weight)}function Ha(e,t,r,i){let a=new y,o=new y,n=new y,s=new oe,l=new y().fromArray(xe.right.center),c=new y().fromArray(xe.left.center),{frames:p,seconds:f,samples:d}=t,u=new Float32Array(p+1),h=p/f*.075,w=0;for(let v=0;v<=p+1;v++){if(v<=p){let x=t.offset+v*e.stride;if(n.copy(l).applyMatrix4(i(s,d,x,e.hands.right.index)),a.copy(r).transformDirection(s),o.copy(c).applyMatrix4(i(s,d,x,e.hands.left.index)).sub(n),o.normalize().dot(a)>.7)continue}let _=v-1;if(_-w>=h)for(let x=w;x<=_;x++){let b=Math.min(w?x-w:h,_<p?_-x:h);u[x]=X.smoothstep(b,0,h)}w=v+1}return u}function $a(e,t,r,i,a){let o=new oe,n=new y,s=new y,l=new y,c=hr(e),p=a&&new WeakMap;function f(F,q){let P=e.hands[F].index,z=new y().fromArray(xe[F].center),U=new y().fromArray(xe[F].axis);return(C,E,D,$,J)=>{$?c(o,E,D,P):he(o,E,(D+P)*12),q&&(C.facing=l.copy(q).transformDirection(o).dot(s));let Y=Math.abs(l.copy(U).transformDirection(o).dot(s));l.copy(z).applyMatrix4(o).sub(n),C.height=X.clamp(l.dot(s),t+.04,r-.04);let R=l.addScaledVector(s,-C.height).length(),T=Math.max(1-X.smoothstep(R,.075,.14),X.smoothstep(Y,.18,.56));C.weight=T*(1-X.smoothstep(R,J,J+.085))}}let d=f("right",a),u=f("left"),h={right:{},left:{},guide:0},w={right:{},left:{},guide:0},v={right:{},left:{}},_={right:{},left:{}},x,b;function m({right:F,left:q},P,z,U){let C=!U;U??=c(o,P,z,e.count-1).multiply(i),n.setFromMatrixPosition(U),s.copy(it).transformDirection(U),d(F,P,z,C,r<.1?.27:.16),u(q,P,z,C,.11+(1-F.weight)*.09)}function g(F,q,P){if(!F.right.weight)return;p.has(q)||p.set(q,Ha(e,q,a,c));let z=p.get(q),U=P*q.frames,C=Math.min(Math.floor(U),q.frames-1);F.left.weight=X.lerp(z[C],z[C+1],U-C),F.guide=Math.max(F.left.weight,1-X.smoothstep(F.right.facing,.998,1))}function S(F,q,P,z){q.weight<1||P.weight<1||(F.weight=1,F.height=X.lerp(q.height,P.height,z))}function V(F,q){let P=q*F.frames,z=Math.min(Math.floor(P),F.frames-1),U=F.offset+z*e.stride;return m(v,F.samples,U),m(_,F.samples,U+e.stride),P-z}function I(F,q,P){let z=V(F,q%F.seconds/F.seconds);qe(_.right,v.right,z),qe(_.left,v.left,z),qe(h.right,_.right,1-P),qe(h.left,_.left,1-P)}return(F,q,P,z,U,C)=>{let E=z.motionPose,D=i&&E?.blendPoses;if(D&&(E.outgoing||x!==E||b!==E.serial))if(!E.outgoing&&x===E&&b+1===E.serial)Object.assign(w.right,h.right),Object.assign(w.left,h.left),w.guide=h.guide;else{m(w,D,0),w.guide=0;let Y=a&&E.outgoing&&e.clips[E.outgoing.clip];Y?.socketPack&&Y.samples&&g(w,Y,Math.min(1,E.outgoing.time/Y.seconds))}let $=z.footwork,J=i&&U.samples&&!z.impactPose?.weight;if(h.guide=0,J&&$?.full&&$.weight&&!E?.recovering&&(!E||E.clip===z.clip))dr(e.clips,e.clips[$.idle],E?.time??z.time,$,I);else if(D?m(h,D,e.stride):m(h,F,q,P),J&&a&&U.socketPack)g(h,U,C);else if(J&&h.right.weight<1&&h.left.weight<1){let Y=V(U,C);S(h.right,v.right,_.right,Y),S(h.left,v.left,_.left,Y)}return U.keepPrimaryGrip&&(h.right.weight=1),D&&(qe(h.right,w.right,E.fade),qe(h.left,w.left,E.fade),h.guide=X.lerp(w.guide,h.guide,E.fade)),x=E,b=E?.serial,h}}function Ba(e,t,r,i,a){let o=$a(e,t,r,i,a),n=new y,s=new y,l=new y,c=new y,p=new O,f=new oe,d=new y;return(u,h,w,v,_,x)=>{let{right:b,left:m,guide:g}=o(u,h,w,v,_,x),S=v.handGrips;if(!b.weight&&!m.weight)return;n.setFromMatrixPosition(w),s.copy(it).transformDirection(w),d.copy(s);let V=b.weight*m.weight;if(g&&(he(f,u,(h+e.hands.right.index)*12),d.lerp(l.copy(a).transformDirection(f),g).normalize()),V){l.subVectors(S.left,S.right);let I=l.length();l.divideScalar(I||1);let F=d.dot(l);F<0&&l.negate();let q=Math.abs(F),P=X.smoothstep(q,.72,.93)*X.smoothstep(Math.abs(b.height-m.height),.06,.12);if(g){let z=X.smoothstep(I,.04,.1)*X.smoothstep(q,.15,.45);P=X.lerp(P,z,g)}d.lerp(l,V*P).normalize()}(g||V)&&(p.setFromUnitVectors(s,d),w.premultiply(f.makeRotationFromQuaternion(p)),s.copy(d)),c.copy(S.left).addScaledVector(s,-m.height),n.lerp(c,m.weight),c.copy(S.right).addScaledVector(s,-b.height),w.setPosition(n.lerp(c,b.weight))}}var Ya={standard:{setback:.24,depth:.63,rake:.11,aimed:!1},bow:{setback:.18,depth:.63,rake:0,aimed:!0},caster:{setback:.33,depth:.36,rake:.25,aimed:!0}};function Oa(e,t,r,i){let{setback:a,depth:o,rake:n,aimed:s}=Ya[i],l=E=>e[E+"_"+t[0]],c=l("hand"),p=l("index_01"),f=l("pinky_01"),d=l("middle_01"),u=l("ring_01"),h=l("middle_03"),w=l("ring_03"),v=l("pinky_02"),_=l("index_02"),x=t==="left"?-1:1,b=new y,m=new y,g=new y,S=new y,V=new y,I=new y,F=new y,q=new y,P=new y,z=new y,U=new O,C=new oe;return(E,D)=>{b.lerpVectors(d,u,.5),m.subVectors(p,f);let $=m.length();m.normalize(),g.subVectors(b,c);let J=g.length();S.crossVectors(m,g).normalize(),g.crossVectors(S,m),S.multiplyScalar(x);let Y=P.lerpVectors(h,w,.5).sub(b).dot(S);I.copy(b).addScaledVector(g,-a*J).addScaledVector(S,o*X.clamp(Y,.045,.067)),F.copy(r).applyMatrix4(E);let R=D?1-X.smoothstep(F.distanceTo(I),.23,.41):1;if(!R)return!0;if(V.copy(it).transformDirection(E),m.addScaledVector(S,n),s){z.setFromMatrixColumn(E,2).normalize();let M=z.dot(g);Math.abs(M)>.5?m.addScaledVector(g,-z.dot(m)/M):m.addScaledVector(z,-z.dot(m))}else{let M=P.subVectors(_,v).dot(g)/Math.max(.001,$);m.addScaledVector(g,X.clamp(M*.5,-.45,.45))}m.normalize();let T=X.smoothstep(V.dot(m),.65,.9)*R;return T&&(m.lerpVectors(V,m,T).normalize(),U.setFromUnitVectors(V,m),E.premultiply(C.makeRotationFromQuaternion(U))),q.setFromMatrixPosition(E).sub(P.copy(r).applyMatrix4(E)),E.setPosition(q.add(F.lerp(I,R))),R<1}}var mt={ebony:{color:2372168,metalness:.7,roughness:.37},silver:{color:12047078,metalness:.72,roughness:.23},gold:{color:14721876,metalness:.72,roughness:.29},ice:{color:12647167,emissive:1556220,emissiveIntensity:2.1},ember:{color:16770732,emissive:16748589,emissiveIntensity:1.85}},se=(e,t,r)=>new Tr().scale(e,t,r),We=(e,t)=>new Ir(e,t,5,32),be=(e,t,r)=>new qr(e,e,t,10).translate(0,r,0),Ue=.09,Mt=1,Yt=.08,ur=.72,zt=[0,.014,.104],ve={height:.084,center:.232,radius:.236};function ye(e,t,r=.003){let i=new Cr(e.map(([a,o])=>new er(a,o)));return new Wr(i,{depth:t,bevelThickness:r,bevelSize:r,bevelSegments:1}).translate(0,0,-t/2)}function ot(e,t=Mt,r=1,i=.217){e("ebony",be(He,i+.118,(.118-i)/2)),e("gold",se(.041,.069,.041).translate(0,-i,0)),e("silver",ye([[-.043,0],[-.054,.14],[-.028,.76],[0,1],[.029,.77],[.054,.14],[.043,0]],.022).scale(r,t,1).translate(0,Ue,0)),e("ember",se(.022*r,t*.455,.039).translate(0,Ue+t*.455,0)),e("gold",ye([[-.19,.166],[-.111,.07],[0,.045],[.111,.07],[.19,.166],[.08,.119],[0,.167],[-.08,.119]],.042).scale(r,1,1)),e("ebony",se(.064,.094,.055).translate(0,.112,0)),e("ember",se(.027,.048,.073).translate(0,.112,0))}function Re(e){e("ebony",be(He,.186,-.039)),e("gold",be(.021,.014,-.128)),e("ebony",ye([[-.065,.042],[.045,.042],[.32,.07],[.38,.141],[.109,.105],[-.08,.141]],.058).rotateY(-Math.PI/2)),e("gold",We(.058,.011).translate(0,.085,.205)),e("gold",We(.045,.007).translate(0,.085,.311)),e("ice",se(.045,.047,ve.radius).translate(0,ve.height,ve.center));for(let t of[-1,1])e("silver",ye([[-.085,.168],[.22,.098],[.315,.137],[.095,.174]],.018).rotateY(-Math.PI/2).translate(.032*t,0,0)),e("gold",se(.018,.047,.067).translate(t*.033,.09,.013))}function Ge(e){let t=[[0,.51],[-.16,.406],[-.379,.36],[-.357,.036],[-.256,-.23],[0,-.535],[.256,-.23],[.357,.036],[.379,.36],[.16,.406]];e("gold",ye(t,.064,.012)),e("ebony",ye(t,.087).scale(.93,.925,1)),e("gold",We(.234,.008).translate(0,0,-.047)),e("ebony",be(He,.24,-.04).translate(-.1,0,-.134));for(let r of[-1,1]){e("gold",se(.044,.045,.085).translate(-.1,-.04+r*.105,-.085)),e("silver",se(.027,.09,.016).translate(0,.233*r,-.046)),e("silver",ye([[.01,.02],[.29,.308],[.256,.137],[.12,.034],[.26,.073],[.182,-.105],[.046,-.221]].map(([i,a])=>[r*i,a]),.017).translate(0,0,.057));for(let i of[.088,.29])e("gold",se(.018,.024,.019).translate(.31*r,i,.046))}e("gold",se(.066,.442,.086).translate(0,0,.038)),e("gold",We(.134,.014).translate(0,.014,.081)),e("ebony",se(.108,.183,.07).translate(0,.014,.091)),e("ice",se(.058,.118,.087).translate(...zt))}function Ee(e){e("ebony",be(He,.38,0));for(let t of[-1,1]){let r=[[0,.09],[.066,.17],[.04,.38],[-.18,.74],[-.15,.88],[-.265,.755],[-.043,.34],[-.069,.21]].map(([i,a])=>[i,t*a]);e("gold",ye(r,.037).rotateY(-Math.PI/2)),e("ice",se(.029,.144,.025).translate(0,t*.245,.047)),e("ebony",be(.016,.427,0).rotateX(-t*.49).translate(0,t*.558,-.111))}}function $e(e,t,r){e("ebony",be(He,t+r,(t-r)/2));for(let i of[t,t-.14,-r+.1])e("gold",be(.032,.046,i));e("gold",se(.042,.111,.042).translate(0,-r,0))}function At(e){$e(e,.857,.78),e("gold",We(.147,.017).translate(0,1.018,0)),e("silver",We(.168,.008).rotateY(1.15).translate(0,1.018,0)),e("ice",se(.069,.128,.069).translate(0,1.018,0))}function St(e){$e(e,1.11,.81),e("silver",se(.079,.272,.034).translate(0,1.305,0)),e("ice",se(.026,.211,.044).translate(0,1.29,0))}var mr=1.02;function Vt(e){$e(e,1.03,mr),e("silver",ye([[-.16,.95],[.023,1.16],[.44,1.078],[.723,.897],[.971,.516],[.62,.816],[.345,.918],[.14,.919]],.036).rotateY(-Math.PI/2)),e("ice",se(.058,.067,.383).rotateX(.188).translate(0,1.023,.322))}function Pt(e){$e(e,.89,.78),e("ebony",ye([[-.325,.72],[-.31,1.058],[0,1.122],[.31,1.058],[.325,.72]],.304,.026).rotateY(-Math.PI/2),"steel");for(let t of[-1,1])e("gold",be(.197,.059,0).rotateX(Math.PI/2).translate(0,.898,t*.292)),e("ice",se(.035,.143,.097).translate(t*.175,.908,0))}function gt(e){$e(e,.626,.19),e("silver",ye([[-.124,.6],[-.046,.727],[.196,.68],[.341,.764],[.355,.47],[.259,.269],[.189,.433],[.015,.473]],.059).rotateY(-Math.PI/2)),e("ember",se(.053,.128,.075).translate(0,.58,.205))}var yt=new Map([[ot,Mt]]);function tt(e,t,r){let i=a=>ot(a,e,t,r);return yt.set(i,e),i}var rt=tt(.31,.59),Le=Object.freeze({sword:ot,katana:tt(1.06,.59,.3),greatsword:tt(1.334,1.78,.5),"dual-swords":tt(.79,.88),"dual-axes":gt,axe:gt,staff:At,spear:St,scythe:Vt,hammer:Pt,knife:rt,doubleknife:rt,rock:e=>e("silver",se(.077,.072,.081))});function Qa(e,t){let r=new oe;return t.updateMatrix(),(i,a)=>{r.multiplyMatrices(a,e.parent.matrix).multiply(e.matrix),i.base.set(0,Ue,0).applyMatrix4(r),i.tip.set(0,Ue+Mt,0).applyMatrix4(r),r.multiplyMatrices(a,t.parent.matrix).multiply(t.matrix),(i.leftTip??=new y).set(0,ve.height,ve.center+ve.radius).applyMatrix4(r)}}function Ka(e,t,r,i){let a;return(o,n)=>{a??=wt(e,t,"left",!0);let s=(n*(e.count+e.sockets.length)+e.count)*12;he(r.matrix,o,s),he(i.matrix,o,s+12).multiply(a),r.matrixWorldNeedsUpdate=i.matrixWorldNeedsUpdate=!0}}function Za(e,t){let r=new oe;return e.updateMatrix(),t.updateMatrix(),(i,a)=>{r.multiplyMatrices(a,e.parent.matrix).multiply(e.matrix),i.base.set(0,Ue,0).applyMatrix4(r),i.tip.set(0,Ue+ur,0).applyMatrix4(r),r.multiplyMatrices(a,t.parent.matrix).multiply(t.matrix),i.shield.fromArray(zt).applyMatrix4(r),i.normal.set(0,0,1).transformDirection(r),i.up.set(0,1,0).transformDirection(r)}}var Ja=new Map([[At,[0,1.018,0]],[St,[0,1.305+.272,0]],[Vt,[0,.516,.971]],[Pt,[0,.898,.325]],[gt,[0,.47,.355]],[Ge,zt],[Le.rock,[0,0,.081]],[Re,[0,ve.height,ve.center+ve.radius]]]);function Na(e,t){let r=new oe,i=e.map(({anchor:a,item:o,draw:n})=>{o.updateMatrix();let s=new y,l=new y;yt.has(n)?(s.y=Ue,l.y=Ue+yt.get(n)):n!==Ee&&(l.fromArray(n.tip??Ja.get(n)),n===Re&&(s.y=ve.height));let c=n===Ge||n===Ee||n===Re,p=c?new y(0,0,1):l.clone().sub(s).normalize(),f=c?new y(0,1,0):new y(1,0,0);return{anchor:a,item:o,base:s,tip:l,direction:p,up:f}});return(a,o)=>{let n=i.length>2&&i[2].anchor.visible?i[2]:i[0];r.multiplyMatrices(o,n.anchor.matrix).multiply(n.item.matrix),a.base.copy(t??n.base).applyMatrix4(r),a.tip.copy(n.tip).applyMatrix4(r);let s=i[1];s?(r.multiplyMatrices(o,s.anchor.matrix).multiply(s.item.matrix),a.shield.copy(s.tip).applyMatrix4(r)):t&&a.shield.set(0,.75,-.213).applyMatrix4(r);let l=s??n;a.normal.copy(l.direction).transformDirection(r),a.up.copy(l.up).transformDirection(r)}}function wt(e,t,r,i=!1){let a=e.hands[r],o=Ua(e,t),n=new Float32Array(e.count*12),s=dt(0,"hero",0,0,0);tr(s,"gun_fire_"+r[0],0),o(s,0,n,0);let l=he(new oe,n,a.index*12),c=new y(...a.wrist).applyMatrix4(l);return i||(c.x+=r==="right"?.012:-.012),c.z+=i?.075:.09,l.invert().multiply(new oe().makeTranslation(c))}function ei(e,t){let r=new Map;e((a,o)=>{r.has(a)||r.set(a,[]),r.get(a).push(o.index?o.toNonIndexed():o)});let i=new De;for(let[a,o]of r){let n=t?.(a,mt[a])??new _t(mt[a]),s=new bt(La(o),n);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}return i}var Ot=new Map([["枪与剑",0],["剑与盾",Math.PI/2],["双剑",Math.PI/2],["法杖",0],["长枪",0],["镰刀",0],["大剑",Math.PI]]);function ti(e){return Ot.has(e)?new oe().makeRotationY(-Math.PI/2).multiply(new oe().makeRotationX(Ot.get(e))):null}var ri=new Map([[Vt,[.125-mr,.84,!0]],[St,[-.685,.93,!0]],[At,[-.655,.68,!0]],[Pt,[-.67,.71,!0]],[Ee,[-.17,.17]],[Re,[-.122,.042]],[Ge,[-.14,.06,!1,[-.1,-.04,-.134]]],[Le.greatsword,[-.46,.045,!0]],[Le.katana,[-.27,.045,!0]]]);function ai(e,t){if(e.endsWith("_dynamictwinaxe_equip"))return[.38,1];if(e.endsWith("_dynamictwinaxe_unequip"))return[0,.48];if(e.endsWith("_dynamicgreatsword_getsword"))return[.52,1];if(e.endsWith("_dynamicgreatsword_putsword"))return[0,.6];if(t==="left"&&e.endsWith("_withoutshield")||t==="right"&&e.endsWith("_shield_unarmed"))return null;let r=t==="left"?"shield":"sword";return e.includes("_get_"+r+"_")?[.5,1]:e.includes("_put_"+r+"_")?[0,.5]:[0,1]}var ii=new Set(["dual-swords","dual-axes","doubleknife"]),oi=e=>ot(e,ur,.88),Qt=new O(.012,.67226,.08372,.73547).normalize(),Kt=new y(-.04,-.01,-.085);function li({attach:e,offhand:t,main:r,shield:i},a){let o=a.replace(/[-_]shield$/,"");r(o),ii.has(o)&&e("left",Le[o],t(.32)),a.endsWith("shield")&&i()}function Zt({attach:e,palm:t},r){e("right",Le.katana,t("right",.32),[0,r?.5:1]),e("left",rt,t("left",.32),[r?.91:0,1]),r&&e("right",rt,t("right",.32),[.91,1])}var ni={fists(){},bow({info:e,geometry:t,gripStride:r,attach:i,palm:a,joints:o}){let n=t?[-1,1].map(()=>new bt(be(.003,1,0),new _t(mt.ice))):[],s=Wa(n,o?null:a("right"),o),l=new y(0,0,-.213);s(l);let c=r?Ne(e.hands.left,0,l):a("left"),p=i("left",Ee,c);return t&&p.add(...n),{nock:l,finishGrip:(f,d)=>s(l,p.parent.matrix,f,d)}},gunner({info:e,attach:t}){t("right",Re,Ne(e.hands.right,0)).position.set(-.025,0,-.01),t("left",Re,Ne(e.hands.left,7)).position.set(.025,0,-.01)},"knife-katana":e=>Zt(e,!1),"katana-to-knives":e=>Zt(e,!0),"gun-sword"({info:e,poses:t,gripStride:r,attach:i,offhand:a,main:o}){let n=o("sword"),s=i("left",Re,a());return r&&s.position.set(.016,-.01,.035),{markers:Qa(n,s),stow:Ka(e,t,n.parent,s.parent)}},"sword-shield"({main:e,shield:t}){return{anchors:Za(e("sword",oi),t())}}};function si(e,t){let r={shield:new y,normal:new y,up:new y};return(i,a)=>{if(r.base=i.base,r.tip=i.tip,t&&((i.leftTip??=new y).copy(t.left).applyMatrix4(a),(i.rightTip??=new y).copy(t.right).applyMatrix4(a),!e)){i.rightHand?i.base.copy(i.rightHand):i.base.copy(t.wrist).applyMatrix4(a),i.tip.copy(i.rightTip);return}e(r,a),t||(i.leftTip??=new y).copy(r.shield)}}var ci=()=>new oe().makeRotationZ(Math.PI/2);function Ui(e,t,r,i={},{geometry:a=!0,combat:o=!1,model:n,clock:s,joints:l}={}){let c=new De;c.name="preview-"+e;let p=[],{pack:f,id:d="",gripStride:u}=i,h=e===i.weapon&&i.previewProp,w=h?void 0:n,v=h?.socket??(e==="hammer"?ci():ti(i.socketPack??f)),_=u?Ea(t.clips,u):null,x=new y,b=new y;function m(M,j,B,L){let K=new De;K.matrixAutoUpdate=!1;let ie=h?n?.previewMaterials?.[e]:void 0,H=a?w?.(e,M,s)??ei(j,ie):new De;return K.add(H),c.add(K),p.push({anchor:K,item:H,draw:j,sample:B,side:M,window:L}),H}function g(M,j){return wt(t,r,M).multiply(new oe().makeRotationX(j))}function S(M,j=0){return et(t.hands[M].index,g(M,j))}function V(M){if(v&&!l&&e==="gun-sword")return Ia(t,t.hands.right,v);if(v)return et(t.count-1,v);let j=S("right",M==="spear"?Yt:.32);return e===M&&["katana","sword","axe","greatsword","spear"].includes(M)&&i.weapon!=="throwing"?Ca(j,S("left"),M==="spear"):j}function I(M=0){return u?Ne(t.hands.left,0):S("left",M)}function F(M,j=h?.draw??Le[M]){if(!j)throw new Error("Unknown preview prop "+e);return m("right",j,V(M))}function q(){let M=m("left",Ge,I());return u||M.quaternion.copy(Qt),d.includes("_bigshield")&&M.scale.setScalar(1.22),M.position.set(.1,.04,.134).multiply(M.scale).applyQuaternion(M.quaternion),u&&M.position.add(Kt),M}function P(){let M=wt(t,r,"left").multiply(new oe().makeRotationFromQuaternion(Qt)).multiply(new oe().makeTranslation(Kt.clone().negate()));return et(t.hands.left.index,M)}let z={info:t,poses:r,geometry:a,gripStride:u,attach:m,palm:S,offhand:I,main:F,shield:q,joints:l},{markers:U,stow:C,anchors:E,nock:D,finishGrip:$}=(ni[e]??li)(z,e)??{},J=E;(!a||o)&&!J&&p.length&&(J=Na(p,D));for(let M of p){let{item:j,side:B,draw:L}=M;if(e==="rock")continue;o&&u&&(e==="dual-swords"||e==="sword-shield")&&(M.tracked=M.sample,M.palm=L===Ge?P():S(B,.32)),u&&(B==="left"||M.palm)&&(M.transition=qa(t,B,D,v));let[K,ie,H,te]=h?.handle??ri.get(L)??[-.19,.045,e==="sword"||e==="axe"],ae=H&&p.length===1&&i.weapon!=="throwing";if(l||(M.fit=Da(t,j,B,K,ie,ae,te,h?.maxSupportTurn)),o&&ae){let Z=e==="spear"&&new y(0,1,0).transformDirection(g("right",Yt));M.pair=Ba(t,K,ie,v,Z)}else if(o||l){j.updateMatrix();let Z=te?new y(...te):new y(0,L===Ee?0:-.035,0);if(M.grip=Z.applyMatrix4(j.matrix),l){let ne=L===Ee?"bow":L===Re?"caster":"standard";M.align=Oa(l,B,M.grip,ne)}}}function Y(M){i=M;for(let j of p)j.palm&&(j.sample=i.gripStride?j.tracked:j.palm),j.active=j.window??ai(i.id??"",j.side)}Y(i);let R=p.length>1||!!D,T=o&&!R?Ga(t):null;return{root:c,select:Y,stow:C,anchors:J,markers:U??(o?si(J,T):void 0),offhand:R,update(M,j=0,B=0,L){let K=j*(t.count+t.sockets.length),ie=i.seconds?Ce(B/i.seconds):0,H=L?.motionPose,te=(H?H.clip===L.clip:o)&&_&&i.gripStride?_(i,B,L?.footwork,H):i;T?.sample(M,K,L?.handGrips);for(let ae of p){let{anchor:Z,sample:ne,transition:le,active:k,fit:W,align:G,pair:N,side:Q,grip:ee}=ae;if(Z.visible=k!==null&&ie>=k[0]&&ie<=k[1],!Z.visible)continue;ne(Z.matrix,M,K,te,te===i?ie:0),le?.(Z.matrix,M,K,L,ne,i);let A=i.releasesBlades||H?.fade<1&&ae.released;!l&&u&&$?.(M,K);let re=L?.handGrips?.[Q];if(N&&re)N(M,K,Z.matrix,L,i,ie);else if(G)ae.released=G(Z.matrix,A);else if(re&&ee){x.copy(ee).applyMatrix4(Z.matrix).sub(re);let fe=A?Ce((x.length()-.23)/.18):0;ae.released=fe>0,b.setFromMatrixPosition(Z.matrix).addScaledVector(x,fe-1),Z.matrix.setPosition(b)}else W?.(M,K,Z.matrix);Z.matrixWorldNeedsUpdate=!0}l&&$?.()},dispose(){c.removeFromParent(),c.traverse(M=>{M.isMesh&&(M.geometry.dispose(),M.material.dispose())})}}}function Fi(e){let t=e.attributes.section;return e.index.array.findIndex(r=>{let i=t.getX(r);return i!==0&&i!==4})}var fi=e=>"review_"+e;function pi(e,t,r){if(!e){r.x=r.y=r.z=r.yaw=0;return}let i=0,a=e.length-1;for(;a-i>1;){let l=i+a>>1;e[l][0]<=t?i=l:a=l}let o=e[i],n=e[a],s=n[0]===o[0]?0:Ce((t-o[0])/(n[0]-o[0]));r.x=Je(o[1],n[1],s),r.y=Je(o[2],n[2],s),r.z=Je(o[3],n[3],s),r.yaw=o[4]+Xr(o[4],n[4])*s}var hi=13.5,di=new Set(["gunner","fists"]),ui=e=>Dr.has(e)&&!Gr(e),vt=Math.PI/10;function mi(e,t,r,i,a,o,n,s,l,c=1,p=1/0){let f=Math.sin(o),d=Math.cos(o),u=Math.sin(n),h=Math.cos(n),w=l?1.16:.54,v=s;for(let _=l?0:1;_<e.length;_++){let x=e[_],b=x.x-r,m=x.z-a,g=b*f+m*d,S=(Math.abs(b*d-m*f)+w)/t,V=x.y-i+1,I=Math.abs(V*h-g*u)+h+.35*Math.abs(u),F=g*h+V*u+.34*h+Math.abs(u),q=Math.max(S,I/c)*1.072,P=q+F*Math.tan(vt),z=P<=p*Math.tan(vt)?P:q/Math.max(.1,1-F/p);v=Math.max(v,Je(s,z,x.previewTarget?1:Ae(x.opacity/.107)))}return v}function gi(e,t,r,i,a){let o=e*Math.sin(r)+t*Math.cos(r),n=e*Math.cos(r)-t*Math.sin(r),s=Math.sqrt(Math.max(0,hi**2-n*n))-o,l=Math.max(1,s/Math.max(.001,Math.cos(i)));if(a<=l-1)return a;let c=Ce((l+1-a)*.5);return l-c*c}var Ti=class{constructor(e){this.clip=e,this.hero=dt(0,"hero",0,0,0),this.hero.weapon=e.weapon,this.hero.previewClip=e,this.hero.motionPreview=!!e.grips||/_target_0\d$/.test(e.id)||!ui(e.weapon),this.boss=dt(1,"boss",0,-18,0),this.actors=[this.hero],this.events=[],this.clock=this.visualTime=0;let t=e.travel?.map(i=>i[2])??[0];this.base=Math.min(0,...t),this.height=Math.max(...t)-this.base;let r=i=>{let a=e.travel?.map(o=>o[i])??[0];return(Math.min(...a)+Math.max(...a))/2};this.centerX=r(1),this.centerZ=r(3),this.seek(0)}seek(e){let{hero:t,clip:r}=this;this.clock=Ce(e,0,r.seconds),pi(r.travel,this.clock,t),t.x-=this.centerX,t.z-=this.centerZ,t.y+=(r.lift??0)-this.base,tr(t,fi(r.id),this.clock)}focusHeight(e){return 1.01+this.height*.17+e*.66+(this.clip.lift??0)*.34+(this.clip.framing?.focus??0)}frameHeight(){return(di.has(this.hero.weapon)?3.15:3.95)+this.height*.43+(this.clip.framing?.height??0)}castZoom(e,t,r,i,a,o=!1){if(!o&&this.actors.length<2)return a;let n=this.hero.x+i.x,s=this.hero.z+i.z,l=this.focusHeight(this.hero.y)+i.y,c=this.frameHeight()*Math.max(1,1.03/e)*.5;return mi(this.actors,e,n,l,s,t,r,a*c,o)/c}frame(e,t,r,i,a){let o=this.hero.x+(a?.x??0),n=this.hero.z+(a?.z??0),s=this.focusHeight(this.hero.y)+(a?.y??0),l=this.frameHeight()*i*Math.max(1,1.03/e.aspect)*.5,c=l/Math.tan(vt),p=a?gi(o,n,t,r,c):c;e.fov=p===c?36:360/Math.PI*Math.atan(l/p);let f=p*Math.cos(r);e.position.set(o+f*Math.sin(t),s+p*Math.sin(r),n+f*Math.cos(t)),e.lookAt(o,s,n),e.updateProjectionMatrix(),e.updateMatrixWorld()}};function Ii(e,t,r){let i=Array.from({length:r},()=>{let u={root:new y};for(let[h]of t)u[h]=new y;return u}),a=t.some(([u])=>u==="shield"),o=new O,n,s=0,l=0,c=u=>i[(s+u)%i.length];function p(u,h,w,v){if(n=h,o.copy(v),!u)return;(!l||c(l-1).time!==w)&&(l===i.length?s=(s+1)%i.length:l++);let _=c(l-1);_.time=w,_.root.copy(u);for(let[x,b]of t)u[b]?_[x].copy(u[b]):n.point(w,x,_[x]).applyQuaternion(e.quaternion).add(u)}function f(u,h,w){let v=0,_=l-1;for(;_-v>1;){let g=v+_>>1;c(g).time<=u?v=g:_=g}let x=c(v),b=c(_),m=x===b?0:Math.max(0,Math.min(1,(u-x.time)/(b.time-x.time)));return w.lerpVectors(x[h],b[h],m).sub(e.position).applyQuaternion(o)}function d(u,h){let w=n.sample(u,h);f(u,"root",w.root);for(let[v]of t)f(u,v,w[v]);return a||(w.shield.y+=w.root.y),w}return{sample:d,point:f,record:p,reset(){l=0}}}export{La as A,Ri as B,Ua as C,Pi as D,he as E,Ne as F,qa as G,He as H,wt as I,ci as J,Ui as K,Fi as L,fi as M,pi as N,mi as O,gi as P,Ti as Q,Ii as R,Se as a,rr as b,me as c,Pe as d,Or as e,Qr as f,Kr as g,ge as h,xi as i,ce as j,bi as k,_i as l,Ke as m,ki as n,Mi as o,zi as p,ut as q,ir as r,or as s,Ai as t,ua as u,Si as v,Vi as w,xe as x,fr as y,Ma as z};
