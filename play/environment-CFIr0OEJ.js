import{lionSpine as At}from"./animation/lion-rig-AO45euDs.js";import{b as or,T as ir,i as rr,c as nr,K as ca,Y as lr,m as ho,E as st,F as Je,H as uo,y as La}from"./lion-1oOfbZy3.js";import{g as ki,h as sr,H as cr,y as dr,i as pr}from"./arena-BQyefnQy.js";import{b as to,Q as fr,w as hr,I as ur,T as mr}from"./wardrobe-CFLZUz1W.js";import{s as Ve}from"./random-DsFF2c0-.js";import{C as gr,T as ne,c as G,l as ie,f as Ge,s as R,R as Wt,B as jo,S as zi,e as ao,aE as yr}from"./menu-gQqOKP6Z.js";import{bm as vr,j as wr}from"./skills-DaEBuGYs.js";import{qd as fa,qa as Wa,oa as ha,Sd as Me,j as Ie,fe as Et,ge as xr,Fb as br,td as ua,Sc as et,ia as ja,Jb as Si,ra as Mr,ae as Ne,Vc as he,fd as Ht,dd as kt,Hd as kr,Jd as ma,Qc as Ue,Od as zr,Pd as Sr,nd as ve,Wd as Nt,Kd as Pr,Qd as da,Ic as L,Wc as Fr,we as _r,re as Ar,Md as Xt,Xd as $a,Tc as Dt,Rd as Gt,_d as we,Vd as Ca,i as jr,qe as Ir,ja as Wr,Fc as Ae,nc as ct,Td as Cr,Hc as se,Rc as tt,Zc as mo,He as go,ne as qr,ld as Vr,kd as Tr,m as zt,md as gt,Be as Jt,sd as ga,ue as yo,Ld as Rr,Ka as Ur,Gc as Qt,rd as Lr,od as Pi,Id as $r,l as Or,h as Yr,ca as Xr,Mc as Yt,Oc as Zr,za as Er,Xc as Nr,se as Gr,Ne as Qr,_ as Br,e as Hr}from"./vendor/three-webgl-CoCH-0n9.js";import{a as Dr}from"./core/assets-BoU8BUMa.js";const Jr=`
  uniform sampler2D ridges;
  uniform sampler2D ocean;
  uniform float seconds;
  uniform float loaded;
  uniform float overview;
  uniform float night;
  varying vec3 direction;

  vec2 skyAngles(vec3 ray) {
    float pitch = asin(clamp(ray.y,-1.,1.));
    float yaw = atan(ray.x, -ray.z);
    return vec2(yaw + .793 * sin(yaw) * overview, pitch + (.316 + pitch * .62) * overview);
  }

  vec3 background(vec2 view) {
    float angle = view.y;
    float longitude = view.x * .159154943 + .5;
    float drift = (1. - smoothstep(.005,.102,angle)) * sin(seconds*.042) * .004;
    vec2 uv = vec2(longitude + drift, (470. + angle * 977.84797) / 1400.);
    vec2 dx = dFdx(uv);
    vec2 dy = dFdy(uv);
    dx.x -= floor(dx.x + .5);
    dy.x -= floor(dy.x + .5);
    vec3 sky = textureGrad(ridges, uv, dx, dy).rgb;
    float luma = dot(sky,vec3(.213,.715,.072));
    sky = mix(vec3(luma),sky,1.14);
    sky *= vec3(1.03,.97,1.046) * (.909 + .22 * smoothstep(.11,.5,luma));
    sky.g += .088 * max(0.,sky.b - sky.r);
    sky = mix(max(sky,vec3(.002)), vec3(.003,.021,.039), smoothstep(.76,1.21,angle));
    vec3 base = mix(vec3(.82,.402,.29), vec3(.008,.05,.093), smoothstep(-.2,.4,angle));
    return mix(base, sky, loaded);
  }
`,Kr=`
  vec3 flame(float kind,float move) {
    if(kind==1.) return vec3(.024,.69,1.28);
    if(kind==2.) return vec3(1.55,.73,.023);
    if(kind==3.) return vec3(.21,1.17,.76);
    if(move<7.) return vec3(1.41,.135,.012);
    if(move<13.) return vec3(1.53,.295,.021);
    if(move<19.) return vec3(1.3,.07,.108);
    if(move<25.) return vec3(1.48,.181,.016);
    if(move<31.) return vec3(.65,.059,1.47);
    if(move<37.) return vec3(1.47,.282,.074);
    if(move==41. || move==44. || move==47.) return vec3(.41,.127,1.49);
    return vec3(1.38,.048,.275);
  }
  vec3 core(float kind,float move) {
    if(kind==1.) return vec3(.63,1.25,1.55);
    if(kind==2.) return vec3(1.52,1.26,.66);
    if(kind==3.) return vec3(.74,1.42,1.29);
    if(move>=37. || (move>=26. && move<=30.)) return vec3(1.51,.73,1.28);
    return vec3(1.54,.84,.31);
  }
`,en=`
  uniform float seconds, progress;
  attribute vec4 origin;
  attribute vec4 bounds;
  attribute vec4 state;
  varying vec2 local;
  varying vec2 floorPoint;
  varying vec4 shape;
  varying vec4 phase;

  void main() {
    shape = bounds;
    phase = state;
    bool roundEdge = shape.z > 0.;
    float halfLength = shape.y * .5;
    float height = .032;
    #ifdef WALL
      local = uv;
      height = mix(height,phase.z,uv.y);
      float angle = position.x * shape.z;
      local.x *= roundEdge ? 2.*shape.z*shape.x : shape.y;
      vec2 normalEdge = roundEdge ? vec2(sin(angle),cos(angle)) : vec2(1.,0.);
      vec2 p = roundEdge ? normalEdge*shape.x : vec2(shape.w,uv.x*shape.y);
      float stream = local.x*1.54 - seconds*3.74 - uv.y*3.9;
      float drift = sin(stream)+.38*sin(stream*2.2+uv.y*6.);
      float plume = uv.y*min(1.,phase.z)*(.13+.16*progress);
      p += normalEdge*plume*drift;
      height *= 1.+uv.y*.11*sin(local.x*2.28+seconds*5.2)*step(.51,phase.z);
    #else
      vec2 p = roundEdge ? position.xy*(shape.x+.58) : position.xy*vec2(shape.x+.58,halfLength+.58)+vec2(0.,halfLength);
      local = p;
    #endif
    floorPoint = origin.xy + mat2(origin.w,-origin.z,origin.z,origin.w) * p;
    gl_Position = projectionMatrix * viewMatrix * vec4(floorPoint.x,height,floorPoint.y,1.);
  }
`,tn=`
  uniform float seconds, force, outflow, spin, span, scatter;
  uniform vec3 shoulder, crest, forward;
  uniform float gesture;
  varying vec4 flame;
  varying float distanceFade;
  vec3 samplePath(float u,float side,float tier,float phase,float fan){
    vec3 lateral=vec3(forward.z,0.,-forward.x)*side;
    float bow=sin(u*3.14159);
    float stream=phase+u*6.5-seconds*5.3;
    float a=(.12+tier*.97+u*.63+spin)*3.14159;
    float spread=.26+u*span*(1.2+.24*fan+.19*sin(stream*.68));
    float lift=sin(a)*(.53+fan*.25)+tier*.94-.34;
    float curl=sin(a*.91+phase*.27)*bow;
    vec3 start=mix(shoulder,crest,tier*.77)+lateral*(.58-tier*.24);
    vec3 p=start+lateral*(spread*(1.-.39*tier)+bow*curl*.4);
    p.y+=span*(u*lift+bow*(.45+tier*.33))+.09*bow*sin(stream*1.41);
    p+=forward*span*(.21*bow*cos(stream)-u*(.56+.51*fan)+outflow*u*u*1.42);
    p.y+=scatter*u*u*.87;
    if(gesture==1.){
      float theta=side*(.63+u*4.2+tier*1.45)+seconds*1.88;
      float reach=.35+span*(.32*bow+u*(.32+.56*fan));
      vec3 orbit=shoulder+vec3(cos(theta)*reach,.13+span*u*(.33+.74*tier),sin(theta)*reach);
      orbit.y+=sin(theta*2.+tier)*.32+outflow*1.8*u;
      p=mix(start,orbit,smoothstep(0.,.54,u));
    }else if(gesture==2.){
      float curlAngle=u*4.4+phase+seconds*1.9;
      p=start+lateral*(.41+span*u*fan*.74+.54*bow*cos(curlAngle));
      p.y+=span*(u*(.67+.8*tier)+bow*sin(curlAngle)*.16);
      p-=forward*(.85+fan)*u;
    }else if(gesture==3.){
      p=start+lateral*(.21+u*span*(.69+tier*.28)+.31*bow*sin(stream));
      p.y+=span*(bow*(.27+.41*fan)-u*(1.-tier)*.55);
      p-=forward*u*span*(.91+fan);
    }
    return p;
  }
  void main(){
    float id=float(gl_InstanceID);
    float side=mod(id,2.)*2.-1.;
    float tier=floor(id*.5)/8.;
    float phase=id*17.213+spin*3.1;
    float fan=fract(phase*.186);
    float u=mix(outflow*.41,1.,uv.x);
    vec4 p=viewMatrix*vec4(samplePath(u,side,tier,phase,fan),1.);
    vec4 next=viewMatrix*vec4(samplePath(u+.01,side,tier,phase,fan),1.);
    vec2 tangent=next.xy*p.z-p.xy*next.z;
    vec2 perp=vec2(tangent.y,-tangent.x)/max(.00001,length(tangent));
    float width=span*(.058+.129*fan)*pow(max(0.,sin(uv.x*3.141593)),.62);
    p.xy+=perp*position.y*width;
    flame=vec4(uv.x,position.y,phase,fan);
    distanceFade=smoothstep(.58,2.63,-p.z)*(.56+.44*smoothstep(2.84,5.65,-p.z));
    gl_Position=projectionMatrix*p;
  }`,an=`
  attribute vec4 blast, tint, fan;
  varying vec2 local;
  varying vec3 heat;
  varying vec4 particle;
  vec4 random4(float k){
    vec4 v=fract((k+.7)*vec4(.1031,.103,.0973,.1099));
    v+=dot(v,v.wzxy+33.33);
    return fract((v.xxyz+v.yzzw)*v.zywx);
  }
  void main(){
    float id=mod(float(gl_InstanceID),BURST_COUNT);
    vec4 seed=random4(id+fan.z);
    float size=blast.w;
    float t=fan.x-seed.x*.064;
    float kind=id<28. ? 0. : id<52. ? 1. : 2.;
    float life=kind<.5 ? .26+seed.x*.26 : kind<1.5 ? .6+seed.x*.64 : .35+seed.y*.83;
    float age=clamp(t/life,0.,1.);
    if(t<0. || age>=1. || (size<.65 && mod(id,2.)>.5)){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float angle=fan.y+(seed.z-.5)*fan.w;
    vec2 dir=vec2(sin(angle),cos(angle));
    float impulse=1.-pow(1.-age,3.);
    float lift=seed.w;
    float speed=seed.y*.7+.3;
    float plume=tint.a;
    vec3 at=blast.xyz;
    vec2 across=vec2(1.,0.);
    vec2 extent;
    vec3 velocity=vec3(0.);
    if(kind<.5){
      float h=mix(.95+lift*3.4,2.+4.7*lift,plume);
      float d=mix(3.2+3.15*speed,.3+1.6*speed,plume);
      velocity=vec3(dir.x*d,h,dir.y*d)*size;
      float swell=impulse*(1.-age*age);
      at+=velocity*(impulse-.5*swell);
      extent=vec2(size*(.14+.31*seed.x)*(1.-age*.67),swell*.5);
    }else if(kind<1.5){
      float d=mix(.62+3.94*speed,.32+1.88*speed,plume);
      at.xz+=dir*size*(.32+d*impulse);
      at.y+=size*((.19+.8*seed.w)*age+(.24+plume*1.47)*impulse);
      float r=(.44+seed.w*.74)*(.25+impulse)*size;
      extent=vec2(r,r*(.54+.42*lift+plume*.52));
    }else{
      float d=(3.+seed.x*12.)*(1.-.54*plume);
      float h=1.65+seed.w*8.+plume*3.;
      velocity=vec3(dir.x*d*exp(-t*1.95),h-t*21.,dir.y*d*exp(-t*1.95))*size;
      at.xz+=dir*d*size*(1.-exp(-t*1.95))/1.95;
      at.y+=size*t*(h-t*10.5);
      extent=vec2(max(.012,size*(.014+seed.z*.023)),(.016+.024*seed.y)*(1.-age*.7));
    }
    vec4 pos=viewMatrix*vec4(at,1.);
    if(kind<.5 || kind>1.5){
      vec3 vel=mat3(viewMatrix)*velocity;
      vec2 axis=vel.xy-pos.xy*vel.z/min(-.01,pos.z);
      float projected=length(axis);
      across=vec2(axis.y,-axis.x)/max(projected,.001);
      extent.y*=projected;
      extent.x=max(extent.x,-pos.z*.00084);
    }
    vec2 move=position.xy*extent;
    pos.xy+=across*move.x+vec2(-across.y,across.x)*move.y;
    float vis=smoothstep(.75,3.75,-pos.z);
    if(kind<.5)vis*=.64+.36*seed.w;
    if(kind>1.5)vis*=smoothstep(-.04,.14,at.y);
    particle=vec4(kind,age,seed.y*139.4,vis);
    local=position.xy;
    heat=tint.rgb;
    gl_Position=projectionMatrix*pos;
  }`,on=`
  attribute vec4 center, birth, strike, pigment;
  varying vec2 p;
  varying vec4 state, ink;
  varying float weight;

  vec4 scatter(float k) {
    vec4 q=fract(k*vec4(.1083,.1067,.0987,.0953));
    q+=dot(q,q.wzxy+29.37);
    return fract((q.xxyz+q.yzzw)*q.zywx);
  }

  vec2 unit(vec2 axis){
    return axis * inversesqrt(.00001 + dot(axis,axis));
  }

  void main(){
    float id=mod(float(gl_InstanceID),COUNT);
    vec4 seed=scatter(id+birth.w);
    float t=center.a;
    float mass=strike.w;
    float kind=pigment.w;
    bool guard=kind==2.;
    bool bullet=kind==4.;
    bool coat=kind==5.;
    float strong=smoothstep(.82,1.32,mass);
    vec3 dir=strike.xyz;
    vec4 eye;
    vec2 axis,extent;
    float stepAge;
    float size=min(1.,mass*.88);
    float layer=id<.5 ? 0. : id<7.5 ? 1. : 2.;
    if(id<.5){
      eye=viewMatrix*vec4(center.xyz,1.);
      stepAge=clamp(t/(.139+.143*mass),0.,1.);
      vec3 ray=mat3(viewMatrix)*dir;
      float tilt=sign(ray.x+.001)*(.37+.43*seed.y);
      axis=unit(ray.xy*.7+vec2(cos(tilt),sin(tilt)));
      float radius=min(mass*1.36,-eye.z*.155);
      extent=vec2(radius,radius);
      eye.z+=min(.25,-eye.z*.046);
    }else{
      bool shard=layer>1.5;
      if(coat && id>10.+mass*25.){
        gl_Position=vec4(2.,2.,2.,1.);
        return;
      }
      float life=shard ? .24+.37*seed.y : .105+.132*seed.z;
      float delay=shard ? seed.x*.052 : 0.;
      float age=t+.018-delay;
      stepAge=clamp(age/life,0.,1.);
      if(age<0. || stepAge>=1. || (bullet && id>18.) || (id>31. && mass<.95)){
        gl_Position=vec4(2.,2.,2.,1.);
        return;
      }
      float angle=seed.w*6.283185;
      vec3 side=normalize(vec3(dir.z+.002,0.,-dir.x));
      vec3 lift=cross(dir,side);
      vec3 drift=(side*cos(angle)+lift*sin(angle))*(.46+.68*seed.x);
      vec3 launch=drift+dir*((guard ? -1. : 1.)*(.42+seed.z*.89));
      float speed=(shard ? 4.4+7.7*seed.y : 12.+7.*seed.y)*(.48+.46*mass);
      if(coat){
        launch=dir*(.4+.75*seed.z)+drift*.85;
        speed*=shard ? 1.08 : .75;
      }
      float drag=shard ? 3.1 : 7.3;
      float travel=(1.-exp(-age*drag))/drag;
      vec3 gravity=vec3(0.,shard ? -17.5 : -4.,0.);
      vec3 v=launch*speed;
      vec3 at=birth.xyz+v*travel+.5*gravity*age*age;
      vec3 velocity=v*exp(-age*drag)+gravity*age;
      eye=viewMatrix*vec4(at,1.);
      vec3 ray=mat3(viewMatrix)*velocity;
      vec2 projected=ray.xy-eye.xy*ray.z/min(-.05,eye.z);
      axis=unit(projected);
      float width=shard ? .011+.021*seed.w : .046+.056*seed.y;
      float lengthScale=shard ? .012+.012*seed.x : .036;
      extent=vec2(clamp(length(projected)*lengthScale,.019,.84),max(width*size,-eye.z*.00108));
      if(coat && shard && seed.z>.57){
        // Thin, curved gold filaments travel with the outward spray.
        layer=3.;
        extent.x=max(extent.x,.21*size)*1.33;
        extent.y*=1.52;
      }
      extent*=1.-stepAge*.53;
    }
    float visibility=smoothstep(.59,2.9,-eye.z);
    vec2 offset=position.xy*extent;
    eye.xy+=axis*offset.x+vec2(-axis.y,axis.x)*offset.y;
    p=position.xy;
    state=vec4(layer,stepAge,seed.w*127.,visibility);
    ink=pigment;
    weight=strong;
    gl_Position=projectionMatrix*eye;
  }`,rn=`
  attribute vec4 rootPoint;
  attribute vec4 tipPoint;
  attribute vec4 helix;
  attribute vec4 energy;
  varying vec4 light;
  varying vec4 ribbon;
  uniform float seconds;

  vec2 crackle(vec2 p) {
    vec3 q=fract(p.xyx*vec3(.1139,.1271,.1923));
    q+=dot(q,q.yzx+17.39);
    return fract((q.xx+q.yz)*q.zy)-.5;
  }

  vec4 path(float t,vec3 u,vec3 v) {
    float bulge=4.*t*(1.-t);
    float angle=t*helix.z+helix.w+seconds*4.65;
    float flicker=seconds*19.+helix.w;
    vec2 n=vec2(t*67.31+helix.w,floor(flicker));
    vec2 jitter=mix(crackle(n),crackle(n+vec2(0.,1.)),smoothstep(.09,.92,fract(flicker)));
    vec2 coil=vec2(cos(angle),sin(angle))*helix.y;
    coil+=jitter*tipPoint.w;
    vec3 p=mix(rootPoint.xyz,tipPoint.xyz,t);
    p+=bulge*(u*coil.x+v*coil.y+vec3(0.,helix.x,0.));
    return modelViewMatrix*vec4(p,1.);
  }

  void main(){
    vec3 delta=tipPoint.xyz-rootPoint.xyz;
    float span=length(delta);
    vec3 axis=delta/max(.001,span);
    vec3 ref=abs(axis.y)>.93?vec3(0.,0.,1.):vec3(0.,1.,0.);
    vec3 u=normalize(cross(axis,ref));
    vec3 v=cross(u,axis);
    float t=uv.x;
    vec4 p=path(t,u,v);
    vec4 behind=path(max(0.,t-SEGMENT_STEP),u,v);
    vec4 ahead=path(min(1.,t+SEGMENT_STEP),u,v);
    vec2 direction=behind.xy*ahead.z-ahead.xy*behind.z;
    vec2 normal2d=vec2(direction.y,-direction.x)/max(length(direction),.000001);
    float taper=.22+.78*sqrt(max(0.,4.*t*(1.-t)));
    float width=max(rootPoint.w*taper,-p.z*.0042);
    p.xy+=normal2d*position.y*width;
    light=vec4(energy.rgb,energy.a*smoothstep(.75,3.6,-p.z)*taper);
    ribbon=vec4(position.y,t,t*span,helix.w);
    gl_Position=projectionMatrix*p;
  }
`,nn=`
  float radius=length(v)*2.42;
  float aa=sunAge>=0. ? max(.014,fwidth(radius)) : 0.;
  if(radius<.96 || radius>2.41)discard;
  vec2 dir=normalize(v);
  float f=wind(dir*7.2+seconds*.79);
  float power=wind(dir*29.73+f*1.31-seconds*.93+radius*.81);
  float ray=pow(power,3.5);
  float d=abs(radius-1.);
  float arc=exp(-d*31.);
  float haze=exp(-d*4.79);
  float fire=exp(-d*1.83)*ray;
  float mask=smoothstep(.96,.99,radius)*(1.-smoothstep(1.7,2.4,radius));
  vec3 light=hue*(.51+.57*power)+vec3(.53,.54,.36)*(arc+fire);
  float alpha=mask*(arc+.49*haze+fire*.85);
  if(sunAge>=0.){
    float pulse=.5+.5*cos(4.*sunAge);
    float orbit=1.35+.1*pulse+.39*(1.-smoothstep(0.,.52,sunAge));
    float width=.012+.013*pulse;
    float ring=1.-smoothstep(width,width+aa,abs(radius-orbit));
    float axis=min(abs(dir.x),abs(dir.y));
    float point=abs(radius-orbit)*.33+axis;
    float tips=1.-smoothstep(.09,.09+aa,point);
    float seal=max(ring*(.66+.34*pulse),tips);
    float aura=pulse*(1.-smoothstep(.04,.48,abs(radius-orbit)));
    light=mix(light,vec3(1.,.69,.19),aura*.72);
    light=mix(light,vec3(1.,.91,.55),seal);
    alpha=max(alpha,seal)+aura*.28;
  }
  gl_FragColor=vec4(light,alpha);
`,ln=`
  varying vec2 point;
  uniform float close, gold;

  float fill(float d) {
    float aa = max(.005, fwidth(d) * .68);
    return 1. - smoothstep(-aa, aa, d);
  }
  float tooth(vec2 p, float width) {
    float t = clamp(p.y, 0., 1.);
    float edge = abs(p.x + .11*t*t) - width*(1.-t);
    return fill(max(edge, max(-p.y, p.y-1.)));
  }
  void main() {
    vec2 p = vec2(abs(point.x), point.y);
    float r = length(p);
    float edge = abs(r-.71);
    float rim = fill(edge-.021) * smoothstep(.09,.22,p.x);
    float crest = fill(abs(p.x+abs(p.y)-.91)-.016) * (1.-smoothstep(.12,.32,min(p.x,abs(p.y))));
    float spikes = fill(abs(p.x-.76)*.28 + abs(p.y) - .057);
    float arch = .49 - .19*close - .66*p.x*p.x;
    float crown = fill(abs(abs(p.y) - arch) - .045) * fill(p.x-.49);
    float upper = tooth(vec2(p.x-.38, (arch-p.y)/.48), .117);
    float lower = tooth(vec2(p.x-.21, (arch+p.y)/.29), .087);
    float teeth = max(max(upper,lower), crown);
    vec3 ember = mix(vec3(1.,.058,.009), vec3(1.,.53,.032), gold);
    vec3 light = vec3(1.,.91,.64);
    vec3 ink = ember * (.065 + .43*exp(-15.*edge) + .24*close);
    vec3 color = mix(ink,ember,max(rim,spikes));
    color = mix(color,light,max(teeth,crest));
    float alpha = max(max(spikes,crest), .96*fill(r-.755)+.44*exp(-14.*edge));
    gl_FragColor = vec4(color, min(alpha,1.));
    #include <colorspace_fragment>
  }
`,sn=`
  uniform sampler2D scatter;
  uniform vec4 shock;
  uniform float aspect, power;
  void main(){
    vec2 delta=coord-shock.xy;
    delta.x*=aspect;
    float r=length(delta);
    float phase=(r-shock.z)*14.;
    float lens=exp(-phase*phase)*shock.w;
    vec2 bend=vec2(delta.x/aspect,delta.y)/max(.01,r)*lens;
    vec2 point=coord+bend*.009;
    vec3 base=texture2D(source,point).rgb;
    if(lens>.01){
      base.r=texture2D(source,point+bend*.003).r;
      base.b=texture2D(source,point-bend*.003).b;
    }
    vec3 rgb=base;
    if(power>0.){
      vec3 halo=texture2D(scatter,point).rgb;
      vec2 axis=vec2(texel.x*11.,0.);
      vec3 streak=texture2D(scatter,point+axis).rgb+texture2D(scatter,point-axis).rgb;
      rgb+=power*(halo+.075*streak);
    }
    float edge=dot(coord-.5,coord-.5);
    rgb*=1.-.54*edge*edge;
    gl_FragColor=vec4(rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;var Fi={};gr(Fi,{bridgeEnd:()=>Ye,bridgeStart:()=>xn,bridgeWidth:()=>gn,compassSpokes:()=>mn,entryBossZ:()=>fn,gateHeight:()=>vn,gateRadius:()=>wn,gateScale:()=>yn,gates:()=>_i,innerRing:()=>hn,outerRadius:()=>dn,outerRing:()=>un,plateShade:()=>Mn,radius:()=>cn,shelter:()=>bn,trimRadius:()=>pn,upperSpan:()=>fe});var cn=12,dn=17.5,pn=17.02,fn=3.25,hn=5.76,un=9,mn=16,gn=5.3,yn=1.46,vn=5.6794,wn=2.99008,_i=[{x:-13.76,z:0,yaw:-Math.PI/2},{x:0,z:-13.76,yaw:Math.PI},{x:13.76,z:0,yaw:Math.PI/2}],fe={x:-7.7,y:2.14,near:17.5+31,far:17.5+21,end:17.5+7},xn=17.5+81,Ye=17.5+88,bn={width:1.54,flare:.31},Mn={width:1.06,flare:.121},kn=fe.y+.0365,Ai=Ye-3;function zn(t,e){return t*t+e*e<=17.5*17.5||Math.abs(t)<=5.3*.5&&e>0&&e<Ye?0:Math.abs(t-fe.x)>1.6||e<fe.end||e>Ai||e>fe.far&&e<fe.near?null:kn}var Sn=t=>`
  if (${t}.y > 1.) {
    if (abs(${t}.x - (${fe.x.toFixed(3)})) > 1.59 ||
      ${t}.z < ${fe.end.toFixed(3)} || ${t}.z > ${Ai.toFixed(3)} ||
      (${t}.z > ${fe.far.toFixed(3)} && ${t}.z < ${fe.near.toFixed(3)})) { discard; }
  } else if (length(${t}.xz) > ${17.5.toFixed(3)} &&
    (abs(${t}.x) > ${(5.3/2).toFixed(3)} || ${t}.z < 0. || ${t}.z > ${Ye.toFixed(3)})) { discard; }`,Pn=Object.freeze({id:"lion-arena",...Fi,floorAt:zn});function Io(t,e){let o=new Uint8Array(t*t*4);for(let r=0;r<o.length;r+=4)o[r]=171,o[r+1]=137,o[r+2]=128;function a([r,n],[d,c],[y,f],u){let g=Math.max(0,Math.floor(Math.min(r,d,y))),s=Math.max(0,Math.floor(Math.min(n,c,f))),p=Math.min(t,Math.ceil(Math.max(r,d,y))),m=Math.min(t,Math.ceil(Math.max(n,c,f))),x=d-r,h=y-r,w=c-n,z=f-n,v=x*z-h*w;if(!(Math.abs(v)<1e-6))for(let M=s;M<m;M++)for(let P=g;P<p;P++){let S=P+.5-r,F=M+.5-n,A=(S*z-F*h)/v,k=(F*x-S*w)/v;if(A<0||k<0||A+k>1)continue;let b=(M*t+P)*4,W=u*(.85+.16*k+.1*e());o[b]=Math.min(255,255*W),o[b+1]=Math.min(255,246*W*W),o[b+2]=Math.min(255,213*W),o[b+3]=255}}function l(r,n,d,c,y){let f=(g,s,p=0)=>{let m=Math.cos(c+p)*d,x=Math.sin(c+p)*d;return[r+m*g-x*s,n+m*s+x*g]},u=[r,n];a(f(-.012,.04),f(.01,.05),f(-.08,-.36),.61);for(let g=-3;g<=3;g++){let s=g*.615,p=.73-.043*g**2,m=f(0,p,s);for(let x of[1,-1]){let h=(.083-.0033*g**2)*x,w=f(h*1.2,p*.39,s),z=f(h*.95,p*.155,s),v=y*(x>0?1:.81);a(u,z,w,v),a(u,w,m,v),a(w,f(h*1.1,p*.63,s),f(0,p*.36,s),v*1.03),a(z,f(h*1.6,p*.33,s),f(0,p*.26,s),v*.96)}a(f(-.005,0,s),f(.005,0,s),m,y*1.24)}}function i(){let r=new fa(o,t,t);return r.generateMipmaps=!0,r.minFilter=Wa,r.magFilter=ha,r.anisotropy=2,r.needsUpdate=!0,r}return{draw:l,texture:i}}function ji(t){let e=Io(128,t);e.draw(66,43,110,.12,1.02);let o=Io(256,t);for(let a=0;a<42;a++){let l=a*2.399963,i=103*Math.sqrt(a/42),r=128+i*Math.sin(l),n=128+i*Math.cos(l),d=(36+23*t())*(1.07-.0031*i);o.draw(r,n,d,-l+t()*1.9-.95,.73+.22*t()+i*.0013)}return{leaf:e.texture(),spray:o.texture()}}function Fn(t,e,o,a){let l=new Me(1,1,2,2).rotateX(-Math.PI/2),i=l.attributes.position;for(let f=0;f<i.count;f++)i.setY(f,.082-.26*i.getX(f)**2-.36*i.getZ(f)**2);l.computeVertexNormals();let r={map:o,alphaTest:.29,side:Ie},n=new Et(r),d=new xr({...r,depthPacking:br});for(let f of[n,d])f.onBeforeCompile=u=>{f===n&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`#if NUM_DIR_LIGHTS > 0
            float sunward = max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.);
            outgoingLight += diffuseColor.rgb * vec3(.26, .23, .11) * (.65 + 3. * pow(sunward, 4.));
          #endif
          #include <opaque_fragment>`)),u.uniforms.mapleTime=a,u.vertexShader=`uniform float mapleTime;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vec3 centre = instanceMatrix[3].xyz;
          float sway = sin(dot(centre.xz,vec2(.9,.4)) - mapleTime * 2.);
          float flick = sin(3.7*mapleTime + dot(centre,vec3(4.2, 6.1, 1.7)) + 1.42*position.x);
          transformed.y += sway * .024 + flick * (.017 + .061 * dot(position.xz,position.xz));`)},f.customProgramCacheKey=()=>"scarlet-maple-sway";let c=new ua(l,n,e.length),y=new et;e.forEach(({origin:f,angle:u,pitch:g,tilt:s,width:p,hue:m},x)=>{y.position.copy(f),y.rotation.set(g,u,s,"YXZ"),y.scale.set(p,p*.92,p*.82),y.updateMatrix(),c.setMatrixAt(x,y.matrix),c.setColorAt(x,m)}),c.customDepthMaterial=d,c.name="Scarlet maple canopy",c.castShadow=!0,c.receiveShadow=!0,t.add(c)}function _n(){let t=Ve(1633),e=512,o=Float32Array.from({length:e*e},()=>t()-.5),a=new Uint8Array(e*e*4);function l(r,n,d){let c=Math.floor(r),y=Math.floor(n),f=r-c,u=n-y,g=f*f*(3-2*f),s=u*u*(3-2*u),p=(m,x)=>o[(m&d-1)+e*(x&d-1)];return(1-s)*(p(c,y)*(1-g)+p(c+1,y)*g)+s*(p(c,y+1)*(1-g)+p(c+1,y+1)*g)}for(let r=0;r<e*e;r++){let n=r%e/e,d=Math.floor(r/e)/e,c=l(n*4,d*4,4),y=l(n*16,d*16,16),f=l(n*64,d*64,64),u=Math.abs(Math.sin(Math.PI*(n*3-d*2+c*1.4+y*.26+f*.086+o[r]*.023))),g=.46*Math.exp(-u*7)+Math.exp(-u*61),s=220+c*26+y*24+f*15+o[r]*17-g*(26+c*46);a[r*4]=Math.min(255,s+14),a[r*4+1]=Math.min(255,s+1),a[r*4+2]=Math.min(255,s-7+c*16),a[r*4+3]=255}let i=new fa(a,e,e);return i.wrapS=i.wrapT=ja,i.generateMipmaps=!0,i.colorSpace=Si,i.anisotropy=4,i.minFilter=Mr,i.magFilter=ha,i.needsUpdate=!0,i}function An(){let t=_n();function e(a,l=.72){return new Ne({color:a,map:t,roughness:l})}function o(a,l){return new Ne({color:a,metalness:.48,roughness:.29,emissive:l})}return{marble:new Ne({vertexColors:!0,map:t,roughness:.54,bumpMap:t,bumpScale:.022}),ivory:e(16774366),stone:e(15128518),shadow:e(11575448),joints:e(7759460),dark:new Ne({color:4929841,roughness:.62}),gold:o(16759892,3478788),aged:o(12088626,1641220),bright:o(16768399,5974796),distant:new Et({color:13741472}),far:new Et({color:9864593})}}function ra(){let t=[],e=[],o=[],a=[];function l(r,n,d=0){let c=t.length/3,y=new he(15853279).multiplyScalar(n);for(let[f,u,g]of r)t.push(f,u,g),e.push(f*.32+d,g*.32-d*.63),o.push(y.r,y.g,y.b);for(let f=1;f<r.length-1;f++)a.push(c,c+f,c+f+1)}function i(){let r=new Ht;return r.setAttribute("position",new kt(t,3)),r.setAttribute("uv",new kt(e,2)),r.setAttribute("color",new kt(o,3)),r.setIndex(a),r.computeVertexNormals(),r}return{stone:l,geometry:i}}function Bt(t,e=!0){let o=new Map,a=new kr,l=new ma(1,1,1,16),i=new et,r=new Ue;function n(u,g,s,p=0){r.makeRotationY(p).setPosition(u,g,s)}function d(u,g,s,p,m,x=1,h=1,w=1,z=0,v=0,M=0){i.position.set(s,p,m),i.scale.set(x,h,w),i.rotation.set(M,z,v,"YXZ"),i.updateMatrix(),o.has(u)||o.set(u,new Map);let P=o.get(u);P.has(g)||P.set(g,[]),P.get(g).push(i.matrix.clone().premultiply(r))}let c=(...u)=>d(a,...u),y=(u,g,s,p,m,x)=>d(l,u,g,s,p,m,x,m);function f(){for(let[u,g]of o)for(let[s,p]of g){let m=new ua(u,s,p.length);p.forEach((x,h)=>m.setMatrixAt(h,x)),m.castShadow=m.receiveShadow=e,m.computeBoundingSphere(),t.add(m)}o.clear()}return{at:n,place:d,box:c,post:y,finish:f}}function Ii(t=18){let e=new zr;e.moveTo(-1,0);for(let o=1;o<=t;o++){let a=Math.PI*o/t;e.lineTo(-Math.cos(a),Math.max(0,Math.sin(a)))}return e.lineTo(1,1.16),e.lineTo(-1,1.16),e.closePath(),new Sr(e,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)}function $t(t,e,o,a=!1){let l=new ve(e,o);return l.castShadow=a,l.receiveShadow=!0,t.add(l),l}function Wi(t){let e=new Set;t.traverse(o=>{o.isMesh&&e.add(o.material)});for(let o of e){let a=o.onBeforeCompile,l=o.customProgramCacheKey();o.onBeforeCompile=(i,r)=>{a.call(o,i,r),i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
         float lensDistance = length(vViewPosition);
         if (lensDistance < 6.4) {
           float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
           float edge = smoothstep(3.4,6.4,lensDistance);
           if (grain >= edge) discard;
         }`)},o.customProgramCacheKey=()=>"clear-sight:"+l}}var jn=t=>t.getObjectByName("Sundial paving")?.material,In=(t,e)=>t.getObjectByName("Fallen and drifting maple leaves")?.material.map??ji(e).leaf,Wn=Object.freeze({...Pn,clipToFloor:Sn,surfaces:ra,paving:jn,leafSprite:In}),_t=fe.x,mt=Ye-17.5,vo=20,oo=mt/vo,xa=(17.5+Ye)/2;function Cn(t,e){let o=Bt(t),a=ra(),l=Ve(121),i=5.3/2,r=17.5-.193,n=Ye-r,d=Math.ceil(n/.9),c=n/d;o.box(e.joints,0,-.251,r+n/2,5.3+.27,.49,n);for(let y=0;y<d;y++){let f=r+y*c;for(let u=0;u<5;u++){let g=-i+(u===0?0:u*1.18-(y%2?.59:0)),s=Math.min(i,g+(u===0&&y%2?.59:1.18)),p=g+.008,m=s-.008,x=f+.008,h=f+c-.008;m>p&&a.stone([[p,0,x],[p,0,h],[m,0,h],[m,0,x]],.81+l()*.175,l()*30)}}$t(t,a.geometry(),e.marble);for(let y of[-1,1]){for(let f of[1.835,1.976])o.box(e.aged,y*f,.002,xa,.028,.009,mt);o.box(e.ivory,y*i,-.028,xa,.52,.182,mt),o.box(e.aged,y*i,-.291,xa,.418,.091,mt),o.box(e.stone,y*i,-.553,xa,.6,.228,mt)}for(let y=0;y<vo;y++){let f=17.5+y*oo;for(let u of[-1,1])o.box(e.gold,1.91*u,.011,f,.165,.007,.165,Math.PI/4),o.box(e.dark,1.91*u,.016,f,.095,.005,.095,Math.PI/4)}o.box(e.gold,0,.007,17.5-.005,4.69,.022,.15),o.box(e.aged,0,.005,17.5+.22,4.7,.014,.046),o.finish()}function qn(t,e){let o=Ii(14),a=new Nt(1,.027,5,19,Math.PI),l=Bt(t),i=Bt(t,!1),r=[];function n(u,g,s,p,m,x,h,w=!1){let z=w?l:i,v=w?e.stone:g>0?e.distant:e.far,M=m*.52;z.at(u,g,s,p);for(let P=0;P<x;P++){let S=(P+.5)*m,F=m*.41;if(z.place(o,v,S,-M-.81,0,F,M,h),z.box(v,S,-.449,0,m+.005,.888,h+.12),z.box(w?e.ivory:e.distant,S,-.12,0,m+.04,.313,h+.602),w)for(let A of[-1,1])z.place(a,e.ivory,S,-M-.81,A*h*.5,F,M,4),z.place(a,e.aged,S,-M-.81,A*(h*.5+.057),F+.25,M+.22,1.6),z.box(e.gold,S,-.442,A*(h*.5+.09),m,.057,.088)}for(let P=0;P<=x;P++){let S=P*m;z.box(v,S,-22,0,m*.181,43.58,h),z.box(v,S,-M-.78,0,m*.24,.61,h+.5),z.box(v,S,-.411,0,m*.239,.646,h+.62),z.box(w?e.gold:v,S,-M-.39,0,m*.221,.158,h+.44),!w&&P%3===0&&(z.box(v,S,.437,0,m*.157,.889,h),z.place(d,v,S,1.78,0,.54,2.24,.54))}}let d=new Pr(1,1,6);n(0,-.116,17.5,-Math.PI/2,mt/8,8,4.82,!0),n(_t,fe.y,fe.end,-Math.PI/2,(fe.far-fe.end)/2,2,2.64,!0);let c=Ye-3;n(_t,fe.y,fe.near,-Math.PI/2,(c-fe.near)/6,6,2.64,!0);let y=Ve(461);for(let[u,g]of[[fe.end,fe.far],[fe.near,c]])for(let s=u+.4;s<g;s+=.965)for(let p of[-1,1])l.at(_t,fe.y,s),l.box(e.aged,p*1.377,.044,0,.218,.103,.945),y()>.53&&l.box(e.ivory,p*1.395,.154,0,.214,.168,.925);l.at(_t,fe.y,(fe.near+fe.far)/2);let f=new da(1);for(let u=0;u<32;u++){let g=u%2?1:-1,s=.05+y()**3*.474;l.place(f,u%4?e.stone:e.aged,(y()-.5)*3,-.6-y()**2*8,g*(3+y()*2),s,s*.71,s*1.2,y()*6,y()*6)}for(let u of[[-148,-5,-63,.33,10,8,2.7],[-139,6,-66,.33,10,4,2.3],[-72,-8,-98,-.18,10.65,11,3],[21,-4,-96,.52,9,8,2.63],[44,4,-109.2,.52,9,4,2.55],[88,1,-39,-1.35,8.5,12,2.7],[-98,-4,5,-1.2,9.85,10,3.15],[-106,7,16,-1.2,9.85,5,2.97],[103,8,52,-1.98,9.6,9,3.4],[-97,-3,Ye+25,.2,10.2,14,3.1],[-120,9,Ye+6,-.312,11,5,3.2],[42,-6,Ye-21,-.08,10.5,10,2.9]])n(...u);for(let[u,g,s,p]of[[_t,fe.far-1,fe.y-.14,3.73],[_t,fe.near+1,fe.y-.14,3.73],[_t,fe.end+1,fe.y-.14,3.73],[0,17.5+mt/8,-.25,5.62],[0,17.5+5*mt/8,-.25,5.62],[0,Ye-mt/8,-.25,5.62]])r.push([u,s-p*1.76,g,p,p*3.6,p,Math.PI/2]);return l.finish(),i.finish(),r}async function ba(t,e,o,a=!1){let{scene:l}=await to("app/raid-blockout/scenery/"+e),i=l.children[0],{geometry:r,material:n}=i;r.computeBoundingBox();let d=r.boundingBox.getSize(new L),c=r.boundingBox.getCenter(new L);r.translate(-c.x,-c.y,-c.z);let y=new et,f=new ua(r,n,o.length);f.name="Ascent "+e,f.castShadow=f.receiveShadow=a;for(let[u,[g,s,p,m,x,h,w]]of o.entries())y.position.set(g,s,p),y.scale.set(m/d.x,x/d.y,h/d.z),y.rotation.y=w,y.updateMatrix(),f.setMatrixAt(u,y.matrix);f.computeBoundingSphere(),t.add(f)}async function Vn(t,e){let o=qn(t,e);Cn(t,e);let a=[];for(let l=0;l<vo;l++)for(let i of[-1,1])a.push([i*2.632,.609,17.5+oo*(l+.5),oo+.016,1.204,.397,-i*Math.PI/2]);await Promise.all([ba(t,"edge",a,!0),ba(t,"support",o,!0),ba(t,"island",[[-104,-9,-109,44,30,42,.5],[71,-12,-42,28,19,27,.64],[80,-6,51,41,30,40,-.37],[-52,-14,136,38,23,36,-.35]]),ba(t,"cathedral",[[-104,7.5,-110,22,27.5,24,.86],[79.8,9.15,52,19,24,22,-1.83]])])}function Tn(t){t.fog=new Fr(14852247,.0047);let e=new _r(16764305,4.82);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-17.5-5,right:17.5+5,bottom:-26,top:26,near:1,far:135}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-23e-5,e.shadow.normalBias=.022,e.shadow.radius=2;let o=new Ar(16773097,12236011,1.06);return t.add(e,e.target,o),{setShadowSize(a){let l=e.shadow,i=a||1;l.mapSize.x!==i&&(l.mapSize.set(i,i),l.intensity=a?1:0,l.autoUpdate=a>0,l.needsUpdate=!0)},update({player:a,dark:l,dawn:i,adjust:r}){let n=Math.max(0,Math.round((a.z-17.5)*4)/4);e.target.position.set(0,0,n),e.position.set(-46.2,17.1,n-34.2),o.intensity=1.06+i*.69-l*.39,o.color.setRGB(.98-.62*l,.9-.41*l,1),e.color.setRGB(1,.61+i*.21+.14*l,.29+i*.39+.56*l),e.intensity+=(4.82*(1-.84*l+i*.24)-e.intensity)*r}}}var Wo=[[3.55,.32,.99,.89],[3.47,.84,.91,.8],[3.31,1.26,.74,.656],[3.12,1.94,.602,.52],[3.05,2.84,.518,.461],[2.99,3.81,.451,.41],[2.8,4.61,.408,.357],[2.42,5.41,.33,.29],[1.891,6.021,.242,.22],[1.29,6.47,.14,.128],[.59,6.843,.009,.012]];function Rn(t){let e=new Xt(Wo.map(([a,l])=>new L(t*a,l,0))),o=new Xt(Wo.map(([,a,l,i])=>new L(l,i,a)));return(a,l,i=0)=>{let r=e.getPoint(a),n=o.getPoint(a),d=e.getTangent(a),c=1+.044*Math.cos(l*10),y=Math.cos(l)*(n.x*c+i);return r.add(new L(d.y*y,-d.x*y,Math.sin(l)*(n.y*c+i)))}}function Co(t,e,o){let a=new Ht,l=[],i=[],r=[],n=42,d=40;for(let c=0;c<=n;c++)for(let y=0;y<=d;y++){let f=c/n,u=e+(o-e)*f,g=c*(d+1)+y;l.push(...t(u,y*ne/d).toArray()),i.push(y/d,c/26),y<d&&c<n&&r.push(g,g+d+1,g+1,g+1,g+d+1,g+d+2)}return a.setAttribute("position",new kt(l,3)),a.setAttribute("uv",new kt(i,2)),a.setIndex(r),a.computeVertexNormals(),a}function qo(t){let e=Rn(t),o=(i,r)=>new $a(new Xt(i),Math.max(9,i.length),r,6),a=(i,r)=>Array.from({length:i},(n,d)=>r(d/(i-1))),l=[[Co(e,0,.82),"ivory"],[Co(e,.82,1),"gold"]];for(let i=0;i<10;i++){let r=(i+.5)*ne/10;l.push([o(a(31,n=>e(.058+.86*n,r+.145*Math.sin(4*n)*t,.014)),.021),i%2?"gold":"aged"])}for(let i of[.069,.083,.224,.474,.491,.817,.843])l.push([o(a(49,r=>e(i,ne*r,.012)),i===.224?.056:.031),"gold"]);for(let i of[-1,1])for(let r of[-1,1]){for(let d of[.225,.475])for(let c of[.36,.72,1.08]){let y=a(14,f=>e(d+.155*f,i*Math.PI/2+c*r*f**.69,.041));l.push([o(y,.026),"gold"])}let n=new Xt([[5.09,.12,.17],[4.37,.5,.19],[3.95,1.2,.174],[3.71,2.23,.14],[3.39,3.028,.17]].map(([d,c,y])=>new L(d*t,c,y*i)));l.push([new $a(n,20,.14,8),"stone"]),l.push([new $a(new Xt(a(18,d=>n.getPoint(d).add(new L(0,.008,.128*i)))),20,.033,6),"gold"])}return l}function Un(t,e){let o={};for(let s of["ivory","gold","aged","stone","shadow","bright"])o[s]=e[s].clone();let a=5.6794/1.46,l=2.99008/1.46,i=Map.groupBy([...qo(1),...qo(-1)],s=>s[1]),r=Array.from(i,([s,p])=>[vr(p.map(m=>m[0])),s]),n=new Dt;n.name="Sun gates",n.scale.setScalar(1.46),t.add(n);let d=Bt(n),c=new Nt(l,.064,10,120),y=new Nt(l+.081,.012,6,120),f=new ma(1,1,1,12),u=new Gt(1),g=new da(1,1);for(let{x:s,z:p,yaw:m}of _i){d.at(s/1.46,0,p/1.46,m);for(let[x,h]of r)d.place(x,o[h],0,0,0);d.place(c,o.gold,0,a,0),d.place(y,o.bright,0,a,0);for(let x=0;x<48;x++){let h=x*ne/48,w=x%6===0;d.place(u,w?o.bright:o.aged,Math.cos(h)*2.06,a+Math.sin(h)*2.06,0,w?.137:.079,w?.091:.033,.084,0,h)}for(let x of[-1,1]){let h=3.577*x;d.box(o.shadow,h,.088,0,2.89,.176,2.04),d.box(o.ivory,h,.206,0,2.72,.159,1.933),d.box(o.gold,h,.332,0,2.48,.092,1.729),d.box(o.stone,h,.515,0,2.328,.291,1.665),d.box(o.ivory,h,.69,0,2.403,.108,1.776);for(let w of[-1,1]){d.place(f,o.aged,x*3.02,3.49,.442*w,.337,.083,.337,0,0,Math.PI/2),d.place(f,o.gold,x*3.02,3.49,.51*w,.236,.088,.236,0,0,Math.PI/2),d.place(g,o.bright,x*3.02,3.49,.569*w,.135,.147,.062);for(let z=0;z<16;z++){let v=ne*z/16;d.place(u,o.gold,x*3.02+.37*Math.cos(v),3.49+.37*Math.sin(v),.444*w,z%2?.168:.312,.047,.054,0,v)}}d.place(f,o.aged,x*2.45,a,0,.102,.764,.102,0,Math.PI/2),d.place(u,o.gold,x*2.316,a,0,.229,.187,.187),d.place(u,o.bright,x*2.112,a,0,.127,.25,.129),d.box(o.aged,h,.498,-.841,1.509,.155,.02);for(let w=-3;w<=3;w++)d.place(u,o.bright,h+w*.2,.494,-.86,.081,.069,.039)}}d.finish(),Wi(n)}var Ln=`
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
  }
`,Vo=`
  varying vec3 direction;
  varying vec2 weather;
  varying float relief;
  uniform sampler2D ocean;
  uniform float seconds;
  void main() {
    vec2 world = cameraPosition.xz + vec2(position.x, -position.y);
    vec2 wind = vec2(.33,.061) * seconds;
    weather = (world - wind) * vec2(1., -1.) / 186.;
    #ifdef VAPOR
      weather += vec2(.286 + seconds * .00052,.516);
      float height = -14.;
    #else
      float height = -21.;
    #endif
    relief = textureLod(ocean, weather, 3.).r - .35;
    vec3 pos = vec3(world.x, height + 4.8 * relief, world.y);
    direction = pos - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * vec4(pos,1.);
  }
`,Ci=Jr,To=Ci+`
  varying vec2 weather;
  varying float relief;
  void main() {
    vec3 ray = normalize(direction);
    float span = length(direction);
    vec3 sky = background(skyAngles(ray));
    vec3 clouds = texture2D(ocean, weather).rgb;
    float toward = pow(max(dot(ray.xz, vec2(-.80,-.59)), 0.), 3.);
    vec3 veil = mix(vec3(.35,.24,.265), vec3(1.,.49,.19), toward);
    vec3 light = vec3(1.,.917,.99) + vec3(.58,.187,-.037) * toward;
    clouds = mix(clouds * light, veil, min(.45, .09 + .00177 * span));
    float opacity = 1.;
    #ifdef VAPOR
      opacity = mix(.08, .48, smoothstep(.08,.91,clouds.r + .39 * relief));
      opacity *= 1. - smoothstep(105.,218.,span);
    #endif
    float local = 1. - smoothstep(92.,216.,span);
    gl_FragColor = vec4(mix(sky,clouds,local * loaded),opacity);
    gl_FragColor.rgb *= mix(vec3(1.), vec3(.014,.032,.108), night);
    #include <colorspace_fragment>
  }
`,$n=Ci+`
  void main() {
    vec3 ray = normalize(direction);
    vec2 view = skyAngles(ray);
    vec2 offset = view - vec2(-.933557,.289159);
    float d = length(offset * vec2(.96,1.)) / (1. + .64 * overview);
    vec3 sky = background(view);
    float disc = 1. - smoothstep(.017,.019,d);
    float glare = exp(-abs(offset.y)*260.) * exp(-d*7.);
    sky += vec3(1.,.893,.67) * (.87 * exp(-d*56.) + .19 * glare);
    sky = mix(sky, vec3(2.6,2.13,1.72), disc);
    gl_FragColor = vec4(sky,1.);
    gl_FragColor.rgb *= mix(vec3(1.), vec3(.014,.032,.108), night);
    #include <colorspace_fragment>
  }
`;function On(t){let e={seconds:{value:0},overview:{value:0},night:{value:0},loaded:{value:0},ridges:{value:null},ocean:{value:null}},o=[];function a(d,c,y,f){let u=new we({uniforms:e,toneMapped:!1,...f}),g=new ve(c,u);g.frustumCulled=!1,g.renderOrder=y,g.name=d,g.userData.environment=!0,o.push(g),t.add(g)}a("Sunset",new Ca(1,32,18),900,{vertexShader:Ln,fragmentShader:$n,depthWrite:!1,side:jr}),a("Cloud sea",new Me(448,448,96,96),895,{vertexShader:Vo,fragmentShader:To}),a("Drifting mist",new Me(448,448,52,52),-10,{vertexShader:Vo,fragmentShader:To,defines:{VAPOR:1},transparent:!0,depthWrite:!1});let l=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),i=new Ir;function r(d,c,y){return new Promise(f=>{let u="/app/lion-arena/sky-"+c+".webp",g=i.load(Dr(u),()=>f(!0),void 0,()=>f(!1));g.colorSpace=Si,g.wrapS=ja,g.wrapT=y,e[d].value=g})}async function n(){if(typeof document>"u")return!1;let d=await Promise.all([r("ridges","horizon",Wr),r("ocean","sea",ja)]);return e.loaded.value=Number(d.every(Boolean)),!!e.loaded.value}return{ready:n(),update(d,c,y=0,f=0){e.night.value=f,e.overview.value=Ae.clamp(y,0,1),e.seconds.value=l?.matches?0:d},dispose(){for(let d of o)t.remove(d),d.geometry.dispose(),d.material.dispose();e.ridges.value?.dispose(),e.ocean.value?.dispose()}}}var Yn=new he("#725547"),Xn=new he("#332326"),Ro=new he("#8c862e"),Zn=new he("#90817b"),Uo=[13896962,10684677,12588036,16133891,16729349,16391682];function En(){let t=new Uint8Array(65536),e=Ve(9206);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let i=(l+a*128)*4,r=l*ne/128,n=a*ne/128,d=r+.052*Math.sin(n*2+r*3)+.033*Math.cos(n*4-r*6),c=Math.pow(.5+.5*Math.cos(d*17-n*2),6),y=Math.sin(8*d+Math.sin(3*n+d*3)),f=202-93*c+23*y+28*Math.cos(34*d)+e()*43;t[i]=t[i+1]=t[i+2]=Math.min(255,f),t[i+3]=255}let o=new fa(t,128,128);return o.generateMipmaps=!0,o.magFilter=ha,o.minFilter=Wa,o.wrapS=o.wrapT=ja,o.needsUpdate=!0,o}function Nn(t,e,o,a){let l=[],i=[],r=[],n=[],d=[],c=new da(1,1),y=new da(1),f=new L,u=new he,g=new L,s=new L,p=new L,m=new L;function x(S,F,A=5,k=2){let b=l.length/3,W=new Xt(S),_=S.length-1,I=o()*ne,j=k*_;W.getTangent(0,g),s.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0);for(let V=0;V<=j;V++){let C=V/j,q=Math.min(_-1,Math.floor(C*_)),T=Ae.lerp(F[q],F[q+1],C*_-q);W.getPoint(C,f),W.getTangent(C,g),p.crossVectors(g,s).normalize(),s.crossVectors(p,g).normalize();for(let $=0;$<A;$++){let O=ne*$/A+I,Z=O*4+C*4.5,Y=Math.cos(Z)*.09+Math.sin(O*3-C*5)*.06,E=T*(1+Y);if(m.copy(s).multiplyScalar(Math.cos(O)).addScaledVector(p,Math.sin(O)),u.copy(Xn).lerp(Yn,.65+1.95*Y+.12*o()),u.multiplyScalar((.65+.27*m.y)*(.55+.45*Math.min(1,f.y*2))),m.y>.3&&f.y<.66&&u.lerp(Ro,(.66-f.y)*.38*o()),m.multiplyScalar(E).add(f),d.push(.39*Math.sin(O+C*.48)+I,1.5*C),l.push(m.x,m.y,m.z),i.push(u.r*1.34,u.g*1.32,u.b*1.31),V<j){let D=b+V*A,H=D+$,B=D+($+1)%A;r.push(H,B,H+A,H+A,B,B+A)}}}}function h(S,F,A,k=!1){let b=(F<.31?y:c).attributes.position,W=F*(k?.67:.71+o()*.29),_=F*(k?.211:.58+o()*.65),I=.78+o()*.27;for(let j=0;j<b.count;j++){let V=b.getX(j),C=b.getY(j),q=b.getZ(j),T=Math.cos(V*12+C*21+A)*Math.sin(C*4.9-q*12),$=1+T*.17,O=V*F*$,Z=q*W*$,Y=Ae.smoothstep(C+T*.65,.18,.66);u.copy(Zn).lerp(Ro,k?1:Y*.82),u.multiplyScalar(I*(.62+C*.42+T*.23)*(k?.56:1)),d.push((V+C+q)*.147,(q+V-C)*1.14),r.push(l.length/3),l.push(S.x+O*Math.cos(A)-Z*Math.sin(A),S.y+C*_*$,S.z+Z*Math.cos(A)+O*Math.sin(A)),i.push(u.r,u.g,u.b)}}function w(S,F,A){let k=7+Math.floor(A*3),b=ne*o(),W=o()*.26;for(let _=0;_<k;_++){let I=b+_*2.399963,j=Math.sqrt((_+.35)/k)*A,V=Math.cos(I)*j,C=Math.sin(I)*j*.88,q=new L(V,.27-.29*j+o()*.14,C).add(F),T=F.clone().lerp(q,.58);T.x+=.063*Math.sin(I),T.y-=.094;let $=F.clone().lerp(S,.05+.28*o());x([$,T,q],[.026,.017,.0035],4,1);for(let O=0;O<4;O++){let Z=I+O*2.399963,Y=O<1?0:.14+o()*.22,E=O>=1,D=new L(Y*Math.cos(Z),(E?.08:-.055)+o()*.21,Y*Math.sin(Z)).add(q),H=E?1.07+W+.22*o():.41+o()*.3,B=new he(Uo[Math.floor(o()*Uo.length)]);B.multiplyScalar(H*(.59+.18*F.y)),n.push({origin:D,hue:B,width:(.41+o()*.25)*(.8+.29*A),angle:Z,tilt:(o()-.5)*1.24,pitch:o()*1.18-.25})}}}function z(S,F){let A=Math.atan2(S.x,S.z)+(o()-.5)*.36,k=Math.cos(A),b=Math.sin(A),W=(F%2?1:-1)*(1.045+o()*.135),_=.86+o()*.15,I=(o()-.33)*.12,j=(q,T,$)=>{let O=q*W+T*I;return new L(S.x+k*O+b*$,T*_,S.z-b*O+k*$)};h(j(0,-.046,.05),1.68,-A,!0);for(let q=0;q<39;q++){let T=q*2.399963,$=.45+o()*1.11,O=q<8?.2+o()*.27:.07+o()*.18;h(j(Math.cos(T)*$,.16-$*.095,Math.sin(T)*$*.7),O,T)}for(let q=0;q<10;q++){let T=ne*q/10+.28*o(),$=Math.cos(T),O=Math.sin(T)*.83,Z=1.15+o()*.48;x([j(.2,.57,0),j(.38*$+.06,.43,O*.44),j(.72*$+.1,.22+o()*.1,O*.76+.16*$),j(1.07*$,.14,O+.06*$),j(Z*$-.07,-.04,Z*O)],[.18,.125,.105,.065,.015],8)}let V=[j(0,.14,0),j(.19,.5,0),j(.07,.87,.11),j(-.29,1.2,.14),j(-.31,1.43,0),j(.15,1.7,-.13),j(.41,1.98,-.1),j(.29,2.27,.09),j(.63,2.54,.19),j(.93,2.82,.09),j(1.49,2.93,.03)];x(V,[.51,.36,.3,.248,.234,.191,.17,.13,.109,.068,.02],19,3),w(V[9],V[10],.8);let C=[[3,-2.3,1.3,-.2,.81],[4,-1.36,1.49,-.89,.57],[5,1.78,1.28,-.68,.48],[5,-1.42,2.32,.78,.69],[6,2.14,2.03,.47,.73],[6,-.27,1.84,1.19,.43],[7,-1.28,2.4,-.15,.81],[7,1.73,2.82,-.84,.76],[8,-.18,2.84,.59,.74],[9,.21,3.04,-.16,.69]];for(let[q,T,$,O,Z]of C){let Y=V[q],E=1.3-q*.1,D=j(T+o()*.32-.16,$+o()*.32-.16,O+o()*.32-.16),H=Y.clone().lerp(D,.35),B=Y.clone().lerp(D,.62);H.y-=.084+.12*o(),H.x+=.12*Math.sin(q*1.7),B.z+=.23*Math.sign(T),B.y+=.14*o();let U=B.clone().lerp(D,.65);U.y-=.056+o()*.22,x([Y,H,B,U,D],[.133,.1,.072,.041,.019].map(oe=>oe*E),8,2),w(B,D,Z);let ee=D.clone().lerp(B,.7);ee.y+=q<7?.046:.19,ee.z+=Math.sign(O)*.42,x([H,B,ee],[.046,.031,.01]),w(B,ee,Z*.69)}}e.forEach((S,F)=>z(S.clone().divideScalar(a),F));for(let S of n)S.origin.multiplyScalar(a),S.width*=a;c.dispose(),y.dispose();let v=new Ht;v.setAttribute("position",new kt(l,3)),v.setAttribute("color",new kt(i,3)),v.setAttribute("uv",new kt(d,2)),v.setIndex(r),v.scale(a,a,a),v.computeVertexNormals();let M=new Ne({vertexColors:!0,roughness:.91,map:En()}),P=new ve(v,M);return P.name="Maples and root stones",P.receiveShadow=P.castShadow=!0,t.add(P),n}var ft=Ae.smoothstep,Lo=[15150085,16336650,10422531,12065033,13241857,16740108],Gn=new he("#251e23"),Qn=new he(4.2,.74,.028),Oa=Ye-3-17.5,Bn=5.3*.5-.25,bt=(12+.474*(17.5-12))*Math.SQRT1_2,Hn=[new L(-bt,0,-bt),new L(bt,0,-bt),new L(bt,0,bt),new L(-bt,0,bt)];function Dn(t,e,o,a){let l=new Me(1,1,2,1).rotateX(-Math.PI/2);l.attributes.position.setY(1,.082),l.attributes.position.setY(4,.031),l.computeVertexNormals();let i=new Et({map:e,alphaTest:.28,side:Ie}),r=()=>new he(Lo[Math.floor(a()*Lo.length)]),n=[],d=[],c=Array.from({length:3},()=>({first:1/0,end:0})),[y,f,u]=c,g=new et,s=new he;function p(M,P,S,F){n.push({patch:M,x:P,z:S,y:.013+a()*.008,size:F,spin:a()*ne,hue:r().multiplyScalar(.63+a()*.62),rustled:-1/0,struck:-1/0,homeX:P,homeZ:S,dx:0,dz:0,lift:0,glowing:!1})}for(let M=0;M<1510;M++){let P=ne*a(),S=M<710,F=.6+.24*Math.cos(P*4)+.1*Math.cos(P*18),A=17.5-.46-(S?11.7*F*a()**1.8:(17.5-1.5)*a()**1.46);p(S?y:f,Math.cos(P)*A,Math.sin(P)*A,.14+.18*a())}for(let M=0;M<65;M++){let P=17.5+a()*(Oa-1),S=(a()>.5?1:-1)*(Bn-1.2*a()**3);for(let F=0;F<8;F++)p(u,S+(a()-.5)*.47,P+a()*.96,.12+.12*a())}for(let M=0;M<124;M++)p(u,(5.3-.4)*(a()-.5),17.5+a()*Oa,.15+.16*a());for(let M=0;M<242;M++){let P=M<95,S=M>=165,F=o[Math.floor(a()*o.length)].origin,A=P?F.x:S?-7+a()*8:(2*a()-1)*17.5-4,k=P?F.y:3.1+a()*4.3,b=P?F.z:S?17.5+a()*Oa:(2*a()-1)*17.5;d.push({x:A,y:k,z:b,phase:a(),life:3.7+a()*5.2,pitch:a()*ne,speed:.42+a()*1.12,size:.13+.18*a(),hue:r().multiplyScalar(1.39+a()*.5)})}let m=new ua(l,i,n.length+d.length);m.name="Fallen and drifting maple leaves",m.receiveShadow=!0,m.frustumCulled=!1;let x=m.instanceMatrix.setUsage(ct);t.add(m);function h(M,P,S,F,A,k,b,W){g.position.set(P,S,F),g.scale.setScalar(Math.max(A,1e-4)),g.rotation.set(k,b,W,"YXZ"),g.updateMatrix(),m.setMatrixAt(M,g.matrix)}n.forEach((M,P)=>{h(P,M.x,M.y,M.z,M.size,0,M.spin,0),m.setColorAt(P,M.hue)}),d.forEach((M,P)=>m.setColorAt(n.length+P,M.hue)),m.instanceColor.setUsage(ct);function w(M,P){let S=ki(M);if(!S)return;let F=7.4*S;for(let A of n){let k=A.x-M.x,b=A.z-M.z,W=k*k+b*b;if(W>F*F||P-A.struck<1)continue;let _=Math.sqrt(W),I=S*(1-_/F),j=(2.3+.8*Math.cos(A.spin))*I/Math.max(.1,_);A.struck=P+_*.031,A.dx=k*j,A.dz=b*j,A.lift=(1.9+.91*Math.sin(A.spin))*I}}let z=0;function v(M,P,S,F,A){if(M<z)for(let _ of n)_.x=_.homeX,_.z=_.homeZ,_.struck=-1/0,_.airborne=!0;if(z=M,A)for(let _ of A)w(_,M);let k=F?.heat??0,b=!1;if(!x.updateRanges.length)for(let _ of c)_.first=1/0,_.end=0;for(let _=0;_<n.length;_++){let I=n[_];M-I.struck>=1&&I.struck!==-1/0&&(I.x+=I.dx,I.z+=I.dz,I.struck=-1/0,I.airborne=!0);let{x:j,y:V,z:C,spin:q,size:T}=I,$=P&&(j-P.x)**2+(C-P.z)**2<.42;$&&!I.touched&&(I.rustled=M),I.touched=$,M<I.rustled&&(I.rustled=-1/0);let O=(M-I.rustled)/.77,Z=S&&C>17.5-.1?C-S.z:-10,Y=k>0&&j*j+C*C<144&&F.reaches(I)?k:Z>-1.5&&Z<5?ft(Z,-1.5,.45)*(1-ft(Z,4.4,5))*ft(Math.abs(j-S.x)-S.radius,0,.14)*S.strength:0,E=M-I.struck,D=E>=0&&E<1;if(!D&&Y<=0&&!I.glowing&&O>=1&&!I.airborne)continue;I.patch.first=Math.min(I.patch.first,_),I.patch.end=Math.max(I.patch.end,_+1),(I.glowing||Y>0)&&(s.copy(I.hue).lerp(Qn,ft(Y,0,.3)).lerp(Gn,ft(Y,.32,.77)),m.setColorAt(_,s),b=!0,I.glowing=Y>0),I.airborne=O<1||D;let H=D?6.75*E*(1-E)**2:0,B=D?1-(1-E)**3:0,U=O<1?Math.sin(Math.PI*O):0,ee=Math.sin(Y*Math.PI),oe=U*.17+ee*.35;h(_,j+oe*Math.sin(q)+B*I.dx,V+oe+H*I.lift,C+.87*oe*Math.cos(q)+B*I.dz,T*(1-ft(Y,.58,1)),U+ee*2.55+H*q,q+3*oe+H*I.lift*4,oe*Math.sin(q)*5)}for(let _=0;_<d.length;_++){let I=d[_],j=(I.phase+M/I.life)%1,V=j*I.life,C=I.pitch+V*1.87,q=V*I.speed+.51*Math.sin(C),T=I.y*(1-j)+.29*Math.sin(C),$=ft(j,0,.12)*ft(T,0,.45)*(1-ft(j,.92,1));h(n.length+_,I.x+q,Math.max(.09,T),I.z+.3*q+.61*Math.cos(C),I.size*$,.92*Math.sin(C*1.34),C,.51+1.41*Math.sin(C*1.55))}b&&(m.instanceColor.needsUpdate=!0);let W=x.itemSize;x.clearUpdateRanges();for(let{first:_,end:I}of c)I>_&&x.addUpdateRange(_*W,(I-_)*W);x.addUpdateRange(n.length*W,d.length*W),x.needsUpdate=!0}return v}function Jn(t){let e=Ve(15203),{leaf:o,spray:a}=ji(e),l=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),i={value:0},r=new Dt;t.add(r);let n=Nn(r,Hn,e,1.25);Fn(r,n,a,i),Wi(r);let d=Dn(t,o,n,e);return d(0,null,null),{update(c,y,f,u,g){i.value=l?.matches?0:c,d(i.value,l?.matches?null:y,f,u,l?.matches?null:g)}}}function Kn(t,e){let o=ra(),a=Ve(9162),l=(g,s,p=0)=>[Math.sin(s)*g,p,Math.cos(s)*g],i=[.42,1.27,2.32,3.53];for(let g of[5.76,9,12,17.02,17.5]){let s=i.at(-1),p=Math.ceil((g-s)/1.51);for(let m=1;m<=p;m++)i.push(m===p?g:s+m*(g-s)/p)}let r=0;for(let[g,s]of i.entries()){let p=g===0?16:Math.max(12,Math.round(ne*s/24.36)*12),m=Math.max(2,Math.ceil(216/p)),x=g%2*.5;for(let h=0;h<p;h++){let w=(h+x)*ne/p,z=.005/Math.max(.6,s),v=ne/p-2*z,M=(.917+a()*.11)*(s>12?.39:1),P=a()*21,S=(a()-.5)*.002,F=r+.005,A=s-.005;for(let k=0;k<m;k++){let b=w+z+v*k/m,W=b+v/m;o.stone([l(F,b,S),l(A,b,S),l(A,W,S),l(F,W,S)],M,P)}}r=s}$t(t,o.geometry(),e.marble).name="Sundial paving";let n=$t(t,new ma(17.5,17.5-.08,.42,288),e.joints);n.position.y=-.215;function d(g,s,p,m){let x=$t(t,new Cr(g-s*.5,g+s*.5,288),p);x.rotation.x=-Math.PI/2,x.position.y=m}for(let[g,s]of[[.46,.056],[.57,.018],[3.53,.024],[5.76,.115],[9,.115],[12,.14],[12+.28,.032],[17.02,.11]])d(g,s+.04,e.joints,.002),d(g,s,e.gold,.004);let c=Bt(t,!1),y=192;for(let g=0;g<y;g++){let s=g*ne/y,p=g%12===0,m=p?.082:g%3===0?.04:.024,x=p?.66:g%3===0?.34:.16;if(c.at(0,0,0,s),c.box(e.aged,0,.003,12+.28+x/2,m,.008,x),p){c.box(e.gold,0,.006,12+1.28,.24,.009,.24,Math.PI/4),c.box(e.bright,0,.012,12+1.28,.11,.008,.11,Math.PI/4);for(let h of[5.76,9])c.box(e.aged,0,.007,h,.43,.008,.43,Math.PI/4),c.box(e.bright,0,.012,h,.29,.008,.29,Math.PI/4),c.box(e.gold,0,.017,h,.16,.008,.16,Math.PI/4)}}let f=ra(),u=ra();for(let g=0;g<16;g++){let s=g*ne/16,p=g%4===0,m=p?6.81:g%2===0?3.97:2.14,x=l(m,s,.014),h=l(.17,s,.014),w=g%2?.126:.197;f.stone([h,x,l(1.26,s+w,.014)],1),u.stone([h,l(1.26,s-w,.014),x],1),c.at(0,0,0,s);let z=p?12:9;c.box(e.aged,0,.003,(m+z)/2,p?.066:.022,.004,z-m),c.box(e.gold,0,.007,m+.44,.19,.009,.19,Math.PI/4)}$t(t,f.geometry(),e.bright),$t(t,u.geometry(),e.aged),c.post(e.aged,0,.011,0,.248,.018),c.post(e.bright,0,.023,0,.169,.009),c.finish()}function e0(t,e){let o=Bt(t),a=Ii(),l=new Nt(1,.032,5,24,Math.PI),i=Math.floor(ne*(17.5-.4)/5.3),r=ne/i,n=2*(17.5-.4)*Math.tan(r*.5),d=n/2-.36;function c(y){let f=y*r;o.at(Math.sin(f)*17.5,0,Math.cos(f)*17.5,f)}for(let y=0;y<i;y++){if(c(y),o.place(a,e.stone,0,-3.42,-.82,d,2.64,1.03),o.place(l,e.gold,0,-3.42,-.245,d,2.64,2),o.place(l,e.ivory,0,-3.42,-.27,d+.16,2.86,2),o.box(e.stone,0,-.45,-.49,n,.46,.73),o.box(e.aged,0,-.61,-.14,n,.065,.12),o.box(e.ivory,0,-.21,-.36,n,.15,.85),o.box(e.ivory,0,-.939,-.01,.3,.71,.36),o.box(e.gold,0,-1.35,0,.137,.19,.13),y!==0){o.box(e.ivory,0,.048,-.28,n+.04,.118,.51),o.box(e.shadow,0,.188,-.28,n,.192,.276),o.box(e.ivory,0,.308,-.28,n+.057,.108,.43),o.box(e.gold,0,.243,-.43,n,.036,.045);for(let f=-5;f<=5;f++)o.box(e.stone,f*n/12,.172,-.41,.104,.147,.097)}c(y+.5),o.box(e.stone,0,-16.3,-.8,.93,31.2,1.42),o.box(e.shadow,0,-17,-.05,.43,30,.19);for(let f of[-.63,-1.12,-3.28,-3.65,-11.8])o.box(e.ivory,0,f,-.68,1.19,.22,1.65),o.box(e.aged,0,f-.148,-.68,1,.065,1.53);o.box(e.stone,0,.219,-.09,.54,.55,.62),o.box(e.gold,0,.477,-.09,.573,.045,.637),o.box(e.ivory,0,.56,-.09,.64,.125,.72)}o.finish()}function t0(t,e){Kn(t,e),e0(t,e)}function a0(t){let e=Tn(t),o=On(t),a=An(),l=Promise.all([Vn(t,a),o.ready]);t0(t,a),Un(t,a);let i=Jn(t);return{ready:l,setShadowSize:e.setShadowSize,dispose:o.dispose,update(r){e.update(r),o.update(r.time,r.camera,r.overview,r.dark),i.update(r.time,r.player,r.shade,r.scorch,r.events)}}}var wo=new L(0,1,0),$o=new se().setFromAxisAngle(wo,-Math.PI*.5),o0=new tt(0,0,0,"YXZ"),ut=new se,Oo=new se,io=new se,Ya=new L,Oe=new L,ot=new L,na=new L,lt=class{constructor(t,e,o,a){this.indices=t,this.pivot=new L(e,o,a),this.position=new L,this.orientation=new se,this.physical=new se,this.last=new se,this.rotation=new se}at(t,e){return e.subVectors(t,this.pivot).applyQuaternion(this.rotation).add(this.position)}align(t){this.orientation.copy(t),this.rotation.multiplyQuaternions(t,$o)}read(t,e,o){t&&t.at(this.pivot,this.position),this.physical.copy(e.quaternion).premultiply(io).normalize(),this.align(this.physical),o&&this.last.copy(this.orientation)}recover(t,e,o){Oo.copy(t.physical).invert().multiply(this.physical),this.align(Oo.slerp(e,o).premultiply(t.orientation))}bend(t,e,o,a,l){t.at(this.pivot,this.position),this.recover(t,ut.setFromEuler(o0.set(e,o,a)),l)}aim(t,e,o,a){ot.subVectors(e,this.pivot).applyQuaternion($o).normalize(),this.recover(t,ut.setFromUnitVectors(ot,o.normalize()),a)}redirect(t,e){this.align(ut.setFromUnitVectors(t,Ya.copy(e).normalize()).multiply(this.orientation))}limit(t,e,o,a){t.at(this.pivot,this.position);let l=this.last.angleTo(this.orientation);l>a&&this.align(this.last.slerp(this.orientation,a/l)),this.clearFloor(e,o),this.last.copy(this.orientation)}clearFloor(t,e){if(ot.subVectors(t,this.pivot).applyQuaternion(this.rotation),this.position.y+ot.y>=e)return;let o=ot.length(),a=G((e-this.position.y)/o,-1,1),l=Math.sqrt(1-a*a)/Math.max(1e-5,Math.hypot(ot.x,ot.z));Ya.set(ot.x*l,a,ot.z*l),this.align(ut.setFromUnitVectors(ot.normalize(),Ya).multiply(this.orientation))}write(t,e,o){for(let a of this.indices)this.at(Oe.fromArray(e.centers,a*3),Oe),o<1?(ut.fromArray(t,a*8).slerp(this.rotation,o).toArray(t,a*8),na.fromArray(t,a*8+4).lerp(Oe,o).toArray(t,a*8+4)):(this.rotation.toArray(t,a*8),Oe.toArray(t,a*8+4))}},Yo=class extends lt{constructor(...t){super(...t),this.socket=new L,this.delta=new se,this.grasp=new L,this.arc=new se}write(t,e,o){let a=this.indices[0],l=8*a;if(ut.fromArray(t,l),this.socket.copy(this.pivot).sub(Oe.fromArray(e.centers,3*a)).applyQuaternion(ut).add(Oe.fromArray(t,l+4)),this.grasp.lerpVectors(this.socket,this.position,o),this.delta.multiplyQuaternions(this.rotation,ut.invert()),o<1){let{x:i,y:r,z:n,w:d}=this.delta,c=this.delta.dot(this.arc)<0?-1:1;this.arc.set(c*i,c*r,c*n,c*d);let y=Math.hypot(i,r,n),f=Math.atan2(y,this.arc.w)*o,u=Math.sin(f)/Math.max(1e-8,y);this.delta.set(this.arc.x*u,this.arc.y*u,this.arc.z*u,Math.cos(f))}else this.arc.identity();for(let i of this.indices)ut.fromArray(t,8*i).premultiply(this.delta).toArray(t,8*i),this.follow(t,8*i+4)}follow(t,e){Oe.fromArray(t,e).sub(this.socket).applyQuaternion(this.delta).add(this.grasp).toArray(t,e)}},$e=new L,it=new L,aa=new L,Xa=new L,oa=new L,Ma=new L,Za=new L,Xo=class{constructor(t,e,o){this.top=t,this.middle=e,this.end=o,this.first=t.pivot.distanceTo(e.pivot),this.second=e.pivot.distanceTo(o.pivot),this.upper=new L,this.lower=new L,this.plant=new L,this.guide=new L}reach(t,e,o,a,l,i){let{top:r,middle:n,end:d,first:c,second:y,upper:f,lower:u,plant:g}=this;t.at(r.pivot,r.position),r.aim(t,n.pivot,f,l),n.aim(t,d.pivot,u,l),Ma.subVectors(n.pivot,r.pivot).applyQuaternion(r.rotation).normalize(),Za.subVectors(d.pivot,n.pivot).applyQuaternion(n.rotation).normalize(),oa.copy(r.position).addScaledVector(Ma,c).addScaledVector(Za,y),oa.lerp(g,a),oa.y=Math.max(oa.y,o),$e.subVectors(oa,r.position);let s=G($e.length(),Math.abs(c-y)+.001,c+y);$e.normalize();let p=(c*c-y*y+s*s)/(2*s),m=Math.sqrt(Math.max(0,c*c-p*p));it.copy(Ma).lerp(this.guide,i),it.addScaledVector($e,-it.dot($e)),it.lengthSq()<1e-8&&(na.set(Math.sign(r.pivot.z),0,1).applyQuaternion(t.orientation),it.copy(na).addScaledVector($e,-na.dot($e))),it.normalize();let x=e-r.position.y-p*$e.y;if(m*it.y<x){aa.copy(wo).addScaledVector($e,-$e.y);let h=G(x/Math.max(m*aa.length(),1e-5),-1,1);aa.normalize(),Xa.crossVectors($e,aa);let w=Xa.dot(i>.5?this.guide:it)<0?-1:1;it.copy(aa).multiplyScalar(h).addScaledVector(Xa,w*Math.sqrt(1-h*h))}f.copy($e).multiplyScalar(p).addScaledVector(it,m),u.copy($e).multiplyScalar(s).sub(f),r.redirect(Ma,f),n.position.addVectors(r.position,f),n.redirect(Za,u),d.position.addVectors(n.position,u)}};function Zo(t){let e=new Xo(new lt(t?[43,5]:[6],-.004,.984,t?-.102:.095),new lt(t?[44]:[7],-.011,.55,t?-.137:.123),new lt(t?[63,64]:[57,58],-.046,.123,t?-.172:.165)),o=new Xo(new lt(t?[11]:[9],-.053,1.425,t?-.179:.172),new lt(t?[12]:[13],-.074,1.215,t?-.333:.326),t?new Yo([29,30,31,32,33,34,35,36,37,38,39,40,41,42,51,52,55,56,61,62],-.022,1.03,-.483):new Yo([14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,49,50,53,54,60,65],-.005,1.031,.479));return{leg:e,arm:o,side:t?"left":"right",sign:t?1:-1,toe:new L(.088,.018,t?-.179:.172),tip:new L}}function i0(){let t=new lt([48,1,59],-.018,1.222,-.004),e=new lt([47],-.004,1.033,-.004),o=new lt([10,46,8,45],-.022,1.258,-.004),a=new lt([2,3,4],-.046,1.488,-.004),l=new L(-.032,1.341,-.004),i=new L(-.025,1.579,-.004),r=[Zo(!0),Zo(!1)],n=[[t,null,"waist"],[e,t,"pelvis"],[o,t,"chest"],[a,o,"neck"]];for(let{leg:f,arm:u,side:g}of r)n.push([f.top,e,g+"Thigh"],[f.middle,f.top,g+"Shin"],[f.end,f.middle,g+"Foot"],[u.top,o,g+"Arm"],[u.middle,u.top,g+"Forearm"],[u.end,u.middle,g+"Hand"]);let d;function c(f,u,g,s){io.setFromAxisAngle(wo,-f.yaw),t.position.copy(u).sub(f).applyQuaternion(io);for(let[p,m,x]of n)p.read(m,g[x],s)}function y(f,u,g){d??=new Float32Array(u.stride),d.set(f);for(let[p]of n)p.write(d,u,g);let s=u.count*8;for(let p of u.keys)p==="tip"||p==="base"?r[1].arm.end.follow(d,s):(p==="hips"?Oe.copy(e.position):p==="chest"?o.at(l,Oe):p==="head"?a.at(i,Oe):p==="leftFoot"||p==="rightFoot"?Oe.copy(r[p==="leftFoot"?0:1].leg.end.position):Oe.fromArray(f,s),na.fromArray(f,s).lerp(Oe,g).toArray(d,s)),s+=3;return d}return{waist:t,pelvis:e,chest:o,neck:a,limbs:r,read:c,write:y}}var Ut=new L(0,1,0),Eo=Math.PI*.5;function ka(t,e,o){return ie(Math.min(t,e),e,o)}function r0(){let t=i0(),{waist:e,pelvis:o,chest:a,neck:l}=t,i=new L,r=new se,n=new se,d=new tt(0,0,0,"YXZ"),c,y,f,u,g,s;function p(h,w){c=h.player,y!==h.grab&&(u=void 0,s=0),y=h.grab,f=w.grip}function m(h,w,z){r.copy(y.ragdoll.parts.waist.quaternion).normalize(),u===void 0&&(i.copy(Ut).applyQuaternion(r),u=Math.hypot(i.x,i.z)>.14?Math.atan2(i.x,i.z):h.yaw,g=Ge(u,h.yaw)),g+=Ge(u+g,h.yaw);let v=R(z/.305),M=R((z-.225)/.335),P=R((z-.5)/.48),S=M*(1-P),F=u+g*R((z-.31)/.61),A=Eo-.645*M-(Eo-.645)*P,k=-h.y,b=R(z/.16),W=R(z/.43),_=R(z/.37),I=(z-s)*11;s=z,n.setFromEuler(d.set(A,F,0)),r.slerp(n,v),e.align(r.premultiply(n.setFromAxisAngle(Ut,-h.yaw))),e.position.y=ie(e.position.y,k+.273+.216*M+.702*P,v)+.21*v*(1-v),o.bend(e,-.29*S,-y.side*.16*S,0,W),a.bend(e,.125*S,y.side*.18*S,.08*y.side*S,_),l.bend(a,-.49*(1-P),0,0,_);for(let{leg:j,arm:V,sign:C,side:q,toe:T,tip:$}of t.limbs){let O=C*y.side,Z=R((z-.41+.07*O)/.33),Y=ka(j.middle.position.y,k+.087,b),E=ka(j.end.position.y,k+.125,b),D=ka(V.middle.position.y,k+.087,b),H=ka(V.end.position.y,k+.14,b),B=.135+.81*S+.26*S*O,U=.29+.86*S-.12*S*O;j.upper.set(C*(.18+.25*S),-Math.cos(B),Math.sin(B)),j.lower.set(C*.12,-Math.cos(U),-Math.sin(U)),j.guide.set(C*.6,-.19,1).applyAxisAngle(Ut,F-h.yaw),j.plant.set(.205*C,k+.125,.155*O-.066).applyAxisAngle(Ut,Ge(h.yaw,F)*.5),j.reach(o,Y,E,Z,W,R(z/.28)),j.end.aim(o,T,j.lower.set(C*.16,-.67,.73),W),j.top.limit(o,j.middle.pivot,Y,I),j.middle.limit(j.top,j.end.pivot,E,I),j.end.limit(j.middle,T,k+.074-.25*(1-b),I);let ee=R((z-.08)/.27)*(1-R((z-.505+.037*O)/.26));V.upper.set(C*(.57-.27*P),-.56-.35*P,.14-.28*P),V.lower.set(C*(.11-.36*ee),-.14-.59*P,.95-.36*P),V.guide.set(C*.85,-.18,-.45).applyAxisAngle(Ut,F-h.yaw),V.plant.set(.292*C,k+.154,.295+.05*O).applyAxisAngle(Ut,u-h.yaw),V.reach(a,D,H,ee,_,R(z/.21)),V.end.bend(V.middle,-.31*ee,.16*C,0,_);let oe=I*1.32;V.top.limit(a,V.middle.pivot,D,oe),V.middle.limit(V.top,V.end.pivot,H,oe),V.end.limit(V.middle,$.fromArray(w.hands[q].tip),k+.102-.6*(1-b),I)}}function x(h,w,z){if(!y?.ragdoll||h!==c)return;let{parts:v}=y.ragdoll,M=y.phase==="hold",P=y.fatal?0:y.getUp??0,S=M?y.grip:1-R((P-.705)/.295);if(S!==0)return(P<=0||P<s)&&(s=0),t.read(h,M&&f?f:v.waist.position,v,!s),P>0&&m(h,z,P),t.write(w,z,S)}return{pose:x,update:p}}var Mt=(t,e,o,a)=>R((t-e)/(o-e))*(1-R((t-o)/(a-o)));function n0(t,e){let[o,a,l,i,r]=t.parts,n=l.rest.distanceTo(i.rest),d=o.rest.distanceTo(a.rest)+a.rest.distanceTo(l.rest),c=new L,y=new L,f=new se,u=Math.sign(o.rest.x),g=[o,a,l].map((s,p)=>{let m=t.parts[p+1];return{link:s,next:m,bind:new L().subVectors(m.rest,s.rest).normalize()}});return s=>{let p=o.position.y-i.position.y,m=s*R((p-.62)/.48)*(1-R((r.position.y-.06)/.32));if(m<=0)return;let x=.15+1.04*R((1.43-p)/.66)+G((o.position.z-i.position.z)*.2,-.25,.16);c.set(-.055*u,Math.cos(x),-Math.sin(x)).normalize().multiplyScalar(n).add(i.position),y.subVectors(o.position,i.position);let h=y.length();if(h+n>d){y.divideScalar(h);let w=(n**2+h**2-d**2)/(2*h);c.sub(i.position);let z=c.dot(y);z<w&&(c.addScaledVector(y,-z).setLength(Math.sqrt(Math.max(0,n**2-w**2))),c.addScaledVector(y,Math.min(n,w))),c.add(i.position)}l.position.lerp(c,m),e(t,m);for(let{link:w,next:z,bind:v}of g)y.subVectors(z.position,w.position).normalize(),f.setFromUnitVectors(v,y).multiply(w.base),w.orientation.slerp(f,m)}}function l0(t,e,o){let a=e.filter(n=>!n.front).map(n=>n0(n,o)),l=new tt(0,0,0,"YXZ"),i=new se;function r(n,d,c,y,f,u){for(let g=0;g<6;g++){let s=t[g],p=Math.min(g/3,1),m=g<4?p:g===4?1.14:1.34;s.position.y+=ie(n,d,p),s.position.z+=m*f,s.position.x+=m*u;let x=c*(g<4?p:.46);i.setFromEuler(l.set((n-d)*.45,y*p,x)),s.orientation.premultiply(i)}for(let g of e){let[s,p]=g.parts,m=g.front?d+c*s.rest.x:n,x=g.front?f-y*s.rest.x:0;s.position.y+=m,s.position.z+=x,g.front&&(s.position.x+=u,p.position.y+=m*.39,p.position.z+=x*.53,p.position.x+=u*.56)}}return(n,d)=>{if(!n?.hunt&&!n?.profile||n.phase!=="fight")return;let{attack:c,hunt:y,grab:f}=n,u=c??y?.last,g=1-(f?.grip??0);if(u?.hunting&&!u.retaliation&&!n.boss.recovery?.interrupted&&g>0&&(c||y.sinceStrike<.45)){let s=c?c.elapsed-c.wind:y.sinceStrike+u.active,p=u.side;if(u.kind==="pounce"){let m=Mt(s+u.airTime,-u.lockAt,-.13,.056),x=Mt(s+u.airTime,-.12,.047,.21),h=Mt(s,-.036,.086,.26),w=Mt(s,.078,.216,.45);r(-.153*m-.137*w,-.11*m+.1*x-.185*h,-p*.09*h,0,.128*x-.098*h,p*.067*h)}else if(u.kind==="swipe"){let m=Mt(s,-u.wind,-.2,.06),x=Mt(s,-.11,.17,.427)*(u.damaged?1-.45*R(s/.16):1);r(-.077*m,-.122*m-.087*x,p*(.193*m-.146*x),p*(.205*m-.299*x),-.096*m+.13*x,-p*(.149*m+.07*x))}else if(u.kind==="rush"||u.kind==="bite"){let m=u.kind==="rush",x=g*Mt(s,-u.wind,m?-.083:-.21,m?.32:-.04),h=g*Mt(s,-.15,.013,.23);r(-.115*x,-.143*x,-p*(m?.173:.064)*x,-p*.1*x,-.145*x+.114*h,p*.075*x)}}for(let s of a)s(g*(1-d))}}var s0=new Set(["paws","hunt"]),qi=new Set(["mane","orb","gate","eclipse"]),Vi=t=>!!t.hunting||s0.has(t.family),c0=t=>!t.hunting&&(t.family==="tail"||qi.has(t.family)),No=t=>t.family==="paws"||t.key==="hunt-swipe"||t.key==="hunt-bite",d0=t=>qi.has(t.family)||t.key==="fault-line",za=new L(0,1,0);function Go(t,e,o){let a=new L,l=new L,i=new se,r=new se,n=new tt(0,0,0,"YXZ"),d,c,y,f;function u(){d=null}function g(p,m,x,h){a.set(1,0,0).applyQuaternion(p.orientation);let w=G(Ge(Math.atan2(a.x,a.z),m)*x,-h,h);return p.orientation.premultiply(i.setFromAxisAngle(za,w)),w}function s(p,m,x,h=null){let{boss:w,player:z,attack:v}=m;a.set(1,0,0).applyQuaternion(o.orientation);let M=Math.atan2(a.x,a.z),P=-Math.asin(G(a.y,-1,1));d!==w&&(d=w,c=w.yaw,y=G(M,-.92,.92),f=G(P,-.35,.48)),y-=Ge(c,w.yaw),c=w.yaw;let S=z.x-w.x,F=z.z-w.z,A=S*Math.cos(w.yaw)-F*Math.sin(w.yaw),k=S*Math.sin(w.yaw)+F*Math.cos(w.yaw),b=A-o.position.x,W=k-o.position.z,_=k<0&&Math.abs(A)<-.32*k?Math.sign(w.gait.turning||y||A||1)*1.21:Math.atan2(b,Math.max(.14,W)),I=h===null?1.23-.27*x:.91,j=G(_,-I,I),V=w.y+o.position.y+.17-z.y-1.23,C=Math.hypot(b,W),q=Math.atan2(V,h===null?Math.max(.72,C-.26):C+.55),T=1-Math.exp(-p*23);y+=G((j-y)*T,-9.7*p,9.7*p),f+=G((G(q,-.96,.7)-f)*T,-5.4*p,5.4*p);let $=v?v.elapsed-v.wind:1,O=(1-(v&&(Vi(v)&&v.key!=="burrow"||v.key==="sun-dog")?R(($+.215)/.152)*(1-R(($-.097)/.26)):0)*(v?.kind==="bite"?.97:.58))*(1-(m.grab?.grip??0)),Z=h??O*(v?.flight?.71:.94),Y=h===null?g(t,.22*y,Z*.68,.192):0,E=g(e,.55*y,Z*.88,.43);l.copy(e.position),e.position.sub(t.position).applyAxisAngle(za,Y*.76).add(t.position),o.position.sub(l).applyAxisAngle(za,E*(h===null?.67:.17)).add(e.position);let D=G(Ge(M,y),-1.63,1.63)*Z,H=G(f-P,-1.11,.67)*Z*.94;a.set(1,0,0).applyAxisAngle(za,y*.55),e.orientation.premultiply(i.setFromAxisAngle(a,.31*f*Z)),r.setFromEuler(n.set(P,M,0)).invert(),i.setFromEuler(n.set(P+H,M+D,0)).multiply(r),o.orientation.premultiply(i)}return{reset:u,update:s}}var p0=new Set(["break","stagger","countered","defeat","tumble","roar","lock12","lock04"]),Ti={bite:.68,pounce:.49,rush:.34,swipe:.41};function xo(t){return!t?.boss.reaction?.broken||t.attack?.retaliation?!1:!(t.hunt?.provoked&&t.hunt.mode==="chase"&&!t.boss.recovery)}function bo(t){let e=t?.boss;return t?.phase==="fight"&&(t.hunt||t.integrated)&&!xo(t)&&!e.recovery?.interrupted&&!p0.has(e.motion)}function Ri(t){let{boss:e,attack:o,predator:a,player:l}=t,i=R((e.speed-1.7)/6.4),r=1-R((Wt(e,l)-3.5)/5.7),n=o?R(o.elapsed/(o.retaliation?.095:.18))*(1-R((o.elapsed-o.wind-.04)/.27)):0;return Math.max(.18+.2*r+.32*i+.1*a.effort,n,t.grab?.grip??0)}function f0(t,e,o,a){let l=e.attack,i=Ti[l?.kind],r=.077+o*(.21+.045*a),n=Math.max(t.rotation.x,r);if(!i){t.rotation.x=n;return}let{elapsed:d,wind:c}=l,y=c-d,f=l.kind==="bite",u=l.retaliation?.077:.093,g=f?R((u-y)/(u-.005)):R((.055-y)/.16),s=R(d/(c*(l.retaliation?.29:.48))),p=f?0:.09,m=.077+ie((i+(l.retaliation?.12:0))*s,p,g),x=R(d/(l.retaliation?.08:.13))*(1-R((-y-.12)/.19));t.rotation.x=ie(n,m,x)}function h0(t,e){let o=new Ht,a=t.attributes.position.clone();o.setIndex(t.index),o.setAttribute("position",a),o.computeVertexNormals();let l=o.attributes.normal.clone();for(let r=0;r<a.count;r++)a.setXYZ(r,a.getX(r)+e.getX(r),a.getY(r)+e.getY(r),a.getZ(r)+e.getZ(r));o.computeVertexNormals();let i=o.attributes.normal;for(let r=0;r<i.array.length;r++)i.array[r]-=l.array[r];return i}function Ui(t,e){return t.getX(e)<.0725&&t.getY(e)>.673&&t.getY(e)<.856}function u0(t,e){let o=t.skeleton.bones.indexOf(e),{geometry:a}=t,{position:l,skinIndex:i,uv:r}=a.attributes,n=new mo(new Float32Array(l.count*3),3);n.name="Snarl";for(let d=0;d<l.count;d++){if(i.getX(d)!==o||Ui(r,d))continue;let c=l.getX(d),y=l.getY(d),f=l.getZ(d),u=R((c-86)/8)*(1-R((Math.abs(y)-8)/6)),g=R((f-84)/4)*(1-R((f-92)/8))*u*(.3+.7*R(Math.abs(y)/5));n.setXYZ(d,-1.12*g,y*.073*g,2.35*g)}return a.morphTargetsRelative=!0,a.morphAttributes.position=[n],a.morphAttributes.normal=[h0(a,n)],t.updateMorphTargets(),t.morphTargetInfluences}function m0(t,e){let[,,,o,a,l,i]=t,r=u0(e,l.joint),n=l.base.clone().invert(),d=n.clone().multiply(i.base),c=new L(1,0,0).applyQuaternion(n),y=i.control.rotation.x,f=Go(o,a,l),u=Go(o,a,l),g=new tt(0,0,0,"YXZ"),s=new se,p,m,x=0,h=0;function w(F){r[0]=x*(1-F)}function z(){f.reset(),p=null,x=h=0,w(1)}function v(){z(),u.reset()}function M(F,A){let{side:k,kind:b,damaged:W,wind:_}=F;if(A>=.38)return;let I=R((A+_)/.13)*(1-R((A+.18)/.145)),j=R((A+.14)/.115)*(1-R((A-.025)/.13)),V=R((A+.053)/.148)*(1-R((A-.164)/.216)),C=b==="bite";C&&W&&p!==F&&(p=F,m=A);let q=p===F?R((A-m-.014)/.103)*(1-R((A-.15)/.23)):0,T=k*(C?.185*I-.26*q:-.14*I+.12*V),$=k*(C?.112*I-.24*q:-.046*I+.215*V),O=C?-.049*I+.067*j-.127*q:-.061*V;s.setFromEuler(g.set(.48*O,.51*$,.5*T)),a.position.sub(o.position).applyQuaternion(s).add(o.position),a.orientation.premultiply(s),l.position.sub(o.position).applyQuaternion(s).add(o.position),s.setFromEuler(g.set(O,$,T)),l.orientation.premultiply(s),C&&(l.position.z+=.075*j-.095*q,l.position.x-=k*.085*q,a.position.z+=.038*j-.047*q)}function P(F,A){if(A.phase!=="fight"||!xo(A)||A.grab)return;let{age:k,duration:b}=A.boss.reaction,W=R((k-.27)/.21)*R((b-k-.08)/.29);W>0?u.update(F,A,0,W*.78):u.reset()}function S(F,A,k){if(!bo(A)){z();return}u.reset();let{attack:b}=A,W=Ri(A);if(x=ie(x,W,1-Math.exp(-F*(W>x?21:9))),w(0),b&&!Ti[b.kind]&&!b.running&&!b.coursing){h=0,f.update(F,A,k);return}let _=G(i.control.rotation.x-y,0,b?.retaliation?.81:.7);s.setFromAxisAngle(c,_).multiply(d),i.orientation.copy(s),h=ie(h,k*(.6+.4*W),1-Math.exp(-F*17)),h>.001&&(o.position.y-=.047*h,o.position.z+=.03*h,o.orientation.premultiply(s.setFromEuler(g.set(.03*h,0,0))),a.position.y-=.118*h,a.position.z+=.08*h,a.orientation.premultiply(s.setFromEuler(g.set(.059*h,0,0))),l.position.y-=.205*h,l.position.z+=.119*h),f.update(F,A,k);let I=b??A.hunt?.last;I?.retaliation&&M(I,b?b.elapsed-b.wind:I.active+A.hunt.sinceStrike)}return{reset:v,update:S,relax:w,reacquire:P}}function Qo(t,e,o){let{position:a,skinIndex:l,uv:i}=t.geometry.attributes,r=t.skeleton.bones.indexOf(e),n=[null,null];for(let d=0;d<a.count;d++){if(l.getX(d)!==r||!Ui(i,d))continue;let c=a.getY(d)<0?0:1;n[c]?o*(a.getZ(d)-n[c].z)>0&&n[c].fromBufferAttribute(a,d):n[c]=new L().fromBufferAttribute(a,d)}if(!n[0]||!n[1])throw new Error("Missing canine pair for "+e.name);return n[0].lerp(n[1],.5).applyMatrix4(t.bindMatrix).applyMatrix4(t.skeleton.boneInverses[r])}function Li({age:t,release:e,shake:o,side:a,local:l},i){let r=t-e,n=l.y-1.29;return i.heave=R((r+.19)/.17)*(1-R((r-.036)/.23)),i.opening=R((r+.009)/.055)*(1-R((r-.102)/.17)),i.yaw=G(Math.atan2(l.x,l.z-.92)*1.24,-.95,.95),i.pitch=.046-.4*n-.111*i.heave,i.roll=-.245*o-.104*a*i.heave,i}function g0(t,e){let[,,o,a,l]=t,i=new L(0,.374,-.074),r=new L,n=new L,d={},c=new se,y=new tt(0,0,0,"YXZ"),f=new se,u=!1;function g(){u&&e.quaternion.copy(f),u=!1}function s(m){let{grip:x,local:h,shake:w}=m,{pitch:z,yaw:v,roll:M,opening:P}=Li(m,d);f.copy(e.quaternion),u=!0,e.rotation.x+=(.39+.32*P-e.rotation.x)*x,e.updateMatrix(),c.setFromEuler(y.set(z,v,M)).multiply(l.base),l.facing.slerp(c,x),n.copy(i).applyMatrix4(e.matrix).multiply(l.scale).applyQuaternion(l.facing),l.target.lerp(n.negate().add(h),x),n.lerpVectors(o.target,l.target,.54),n.x-=.06*w,n.y+=.09,a.target.lerp(n,x),c.setFromEuler(y.set(.47*z,.69*v,.51*M)).multiply(a.base),a.facing.slerp(c,x),a.apply(),l.apply()}function p(){r.copy(i).applyMatrix4(e.matrixWorld)}return{restore:g,pose:s,track:p,grip:r}}function y0(t,e,o,a){let[l,i,r,n,d,c,y]=t,f=Qo(o,c.joint,-1),u=Qo(o,y.joint,1),g=c.base.clone().invert(),s=y.rest.clone().sub(c.rest).applyQuaternion(g),p=g.clone().multiply(y.base),m=new L(1,0,0).applyQuaternion(g),x=new se,h=new tt(0,0,0,"YXZ"),w=new L,z=new L,v=new L,M=new L,P=new L,S=new L,F=new L,A={};function k(){F.copy(f).applyMatrix4(c.joint.matrixWorld),F.lerp(z.copy(u).applyMatrix4(y.joint.matrixWorld),.5)}function b(I,j,V,C,q){x.setFromEuler(h.set(V,C,q)).multiply(I.base),I.orientation.slerp(x,j)}function W(I,j){let{front:V,parts:C}=I,q=V?n:l,[T,$,O]=C;x.copy(q.base).invert().premultiply(q.orientation),z.subVectors(T.rest,q.rest).applyQuaternion(x).add(q.position),V&&(z.y-=.047);let Z=T.rest.distanceTo($.rest)+$.rest.distanceTo(O.rest),Y=z.distanceTo(O.position),E=.147,D=Z-E;if(Y>D){let H=Z-E*Math.exp((D-Y)/E);z.lerp(O.position,1-H/Y)}T.position.lerp(z,j),a(I,j);for(let H=0;H<2;H++){let B=C[H],U=C[H+1];w.subVectors(U.rest,B.rest).normalize(),v.subVectors(U.position,B.position).normalize(),x.setFromUnitVectors(w,v).multiply(B.base),B.orientation.slerp(x,j)}I.plant()}function _(I){let{age:j,local:V,grip:C,shake:q}=I,{heave:T,opening:$,pitch:O,yaw:Z,roll:Y}=Li(I,A),E=C*R(j/.163),D=V.y-1.29,H=.757+.024*Math.sin(26*j)-.035*Math.abs(q);x.setFromAxisAngle(m,H+.365*$).multiply(p),y.orientation.slerp(x,C),b(c,C,O,Z,Y),z.copy(u).multiply(y.scale).applyQuaternion(y.orientation).add(s),z.lerp(w.copy(f).multiply(c.scale),.5).applyQuaternion(c.orientation),S.subVectors(V,z),c.position.lerp(S,C),P.set(.17*q,1.405+.291*D+.083*T,.79+.074*T),v.subVectors(S,P);let B=v.length();P.addScaledVector(v,(B-G(B,1.025,1.204))/Math.max(.001,B)),M.set(-.084*q,1.578+.114*D+.057*T,-.89+.063*T),l.position.lerp(M,E),b(l,E,-.017*D,-.082*q,.065*q),z.lerpVectors(M,P,.258),z.y-=.074,i.position.lerp(z,E),b(i,E,-.045*D,.069*Z,.038*q),z.lerpVectors(M,P,.596),z.y-=.099,r.position.lerp(z,E),b(r,E,-.087*D,.198*Z,.017*q),n.position.lerp(P,E),b(n,E,-.16*D-.075*T,.37*Z,-.127*q),z.lerpVectors(P,S,.58),z.x-=.067*q,z.y+=.098+.055*(1-R((B-1)/.19)),d.position.lerp(z,C),b(d,C,.47*O,.69*Z,.51*Y);for(let U of e)W(U,E)}return{grip:F,track:k,pose:_}}var v0=new L(0,0,1),w0=new L(1,0,0),ht=(t,e,o,a)=>R((t-e)/(o-e))*(1-R((t-o)/(a-o))),x0=[{y:1.6,z:-.97,pitch:.19,roll:.076,yaw:-.058},{y:1.45,z:-.58,pitch:.29,roll:.1,yaw:-.04},{y:1.19,z:-.09,pitch:.36,roll:.23,yaw:-.09},{y:.88,z:.63,pitch:.19,roll:.46,yaw:-.15},{y:.99,z:1.34,pitch:.24,roll:.32,yaw:-.21},{y:1.176,z:1.81,pitch:.31,roll:.18,yaw:-.31}];function b0(t,e,o,a){let[l,,,i,,,r]=t,n=new L,d=new L,c=new L,y=new se,f=new se,u=new tt(0,0,0,"YXZ");function g(p,m,x,h,w,z){let[v,M,P,S,F]=p.parts,A=R(Math.max(z,h,w*.5)/.62),k=P.rest.distanceTo(S.rest),b=F.rest.distanceTo(S.rest);c.copy(F.position),F.position.lerp(n.set(m*.475,.021,-.89-x*.1),h),F.position.y+=w*.088,c.subVectors(F.position,c),d.set(-m*.05,.75+.17*w,-.66+.24*w).normalize(),n.copy(F.position).addScaledVector(d,b),S.position.add(c).lerp(n,A),d.set(-m*.065,1,-.085-.22*w-.225*h).normalize(),n.copy(S.position).addScaledVector(d,k),P.position.add(c).lerp(n,A),n.copy(M.position),M.position.set(m*.09,0,.75).add(v.position),o(p,1),M.position.lerp(n,1-A)}function s(p,m,x,h,w,z,v){let{broken:M,front:P,age:S}=m,{parts:F,plant:A}=p,k=p.front,b=Math.sign(F[0].rest.x),W=b!==x,_=M?x:-x,I=b===(k?_:-_),j=k?.04:.105,V=k?.18:M?.26:.2,C=G((S-j)/(V-j)),q=k?W?.22:.56:W?.2:.4,T=k&&v?.kind==="swipe",$=T&&b===-v.side,O=(w-q)/.38,Z=$&&!W?or(v,v.elapsed):0,Y=G(Math.max(O,Z)),E=R((S-V)/(M?.11:.05)),D=(I?R(C):k&&M?E:0)*(1-R(Y)),H=I?Math.sin(Math.PI*C)**2:0,B=I?1:k&&M?.76:0,U=T&&!W?0:Math.sin(Math.PI*Y)**2*B,ee=(H+U)*h,oe=D*(M?1:h*.74),ae=Math.max(z,oe);if(ae<=0)return;let X=k?i:l;if(f.copy(X.base).invert().premultiply(X.orientation),n.subVectors(F[0].rest,X.rest).applyQuaternion(f).add(X.position),k&&(n.y-=.1),F[0].position.lerp(n,ae),k){let Q=b*(.57+(W?.12:.04)+E*.09),K=(M&&!W?1.81:1.4)-.16*P+E*.13;F[1].position.lerp(n.set(Q,W?.24:.66,K-.86),z),F[2].position.lerp(n.set(Q,W&&M?.23:.28,K),oe),F[3].position.lerp(n.set(Q+b*.01,.16,K+.19),oe);let J=4*z*(1-z);F[2].position.y+=ee*.21+J*.11,F[3].position.y+=ee*.18,o(p,ae),W&&(F[1].position.y=Math.max(.29,F[1].position.y))}else g(p,b,P,oe,ee,z);for(let Q=0;Q<F.length-1;Q++){let K=F[Q],J=F[Q+1];d.subVectors(J.rest,K.rest).normalize(),c.subVectors(J.position,K.position).normalize(),y.setFromUnitVectors(d,c).multiply(K.base),K.orientation.slerp(y,1-(1-ae)**2)}let N=F.at(-1);N.orientation.slerp(N.base,ae).premultiply(y.setFromAxisAngle(w0,.33*ee));let te=I?R((S-V+.065)/.065):1;A(k?0:te*(1-U)*R(z/.77))}return function(p,m){if(!p||p.age<=0||p.age>=p.duration)return;let{side:x,front:h,power:w,serial:z,age:v,duration:M,broken:P}=p,S=Math.abs(x)<.18?z%2?1:-1:Math.sign(x),F=.44+.56*G((w-.38)/.62),A=P?1:p.support??1,k=P?.84+.11*F:(.27+.3*A)*F,b=P?.29:.18,W=Math.min(M*.54,P?.57:.28),_=1-G((M-v)/W),I=m?R(m.elapsed/Math.min(.14,m.wind*.33)):0,j=ht(_,.24,.63,1)*F*(1-I),V=ht(_,.02,.39,.91)*F*(1-I),C=R((v-b+.07)/.14)*(1-R(_/.64)),q=Math.sin(19*v+z)*.012*C,T=P?ht(_,0,.18,.44)*(1-I):0,$=S*(.6+Math.abs(x)*.4+.28*Math.max(0,-h)),O=P?S*F*(.08*ht(v,.05,.16,.31)+.091*ht(_,.17,.37,.65)):0,Z,Y;for(let[H,B]of x0.entries()){let U=t[H],ee=H/5,oe=b+(P?.08:.034)*Math.max(0,1-H/3),ae=G((v-.054)/(oe-.054)),X=ie(R(ae),ae**2,.68),N=R((_-.06)/(.69-ee*.21)),te=k*X*(1-N);U===i&&(Z=te),U===l&&(Y=te);let Q=ht(v,0,.074+.035*(1-ee),oe)*F,K=ht(v,oe,oe+.052,oe+.15)*F,J=.23+.77*ee,le=$*(.07+ee*.36),re=Math.sin(5.4*v-1.6*ee)*(P?.041:.02)*C,ce=(1-ee)**3,ge=Math.max(0,-h)*ce,Pe=B.y-ge*.05+J*q+(J+.66*ce)*re;n.set(-le,Pe,B.z-h*(.13+.08*ee)-ge*.107);let Le=P?te*(1-.18*ee**4):te,ze=ie(U.position.y,Pe,te);U.position.lerp(n,Le),U.position.y=ze,U.position.x+=x*(.17*j-.26*Q)*J+O*ce,U.position.y+=J*(.104*j+.074*K-.075*Q-.079*T),U.position.z+=(h*-.26*Q+.18*j)*J,u.set(B.pitch,B.yaw*$,B.roll*S),y.setFromEuler(u).multiply(U.base),U.orientation.slerp(y,Le),u.set(-J*(.18*Q+.19*V-.105*j),$*J*(.38*V-.35*Q),S*J*(.22*Q-.18*j+.092*T)),U.orientation.premultiply(y.setFromEuler(u))}let E=ht(v,.025,.142,b+.14)*.3+.15*C+.72*ht(_,0,.47,.91);r.orientation.slerp(a,Z*(1-I));let D=G(1.1-r.orientation.angleTo(a),0,E*F*(1-I));if(r.orientation.premultiply(y.setFromAxisAngle(v0,D)),A>.001)for(let H of e)s(H,p,S,F*A,_,(H.front?Z:Y)*A,m)}}var M0=[{lag:.2,crouch:[-.02,1.45,-.89,.2,.13],rest:[-.43,.57,-.89,1.53,-.03]},{lag:.16,crouch:[-.04,1.33,-.49,.25,.22],rest:[-.5,.51,-.48,1.49,-.04]},{lag:.1,crouch:[-.09,1.21,.03,.32,.24],rest:[-.6,.61,.05,1.46,-.12]},{lag:.04,crouch:[-.15,1.1,.68,.43,.19],rest:[-.69,.75,.7,1.44,-.05]},{lag:0,crouch:[-.17,1.22,1.36,.48,.22],rest:[-.77,.71,1.39,1.53,.09]},{lag:.06,crouch:[-.18,1.34,1.82,.54,.37],rest:[-.71,.64,1.88,1.54,.26]}],k0={folded:[[.44,.63,.77],[.43,.26,1.54],[.42,.16,1.72]],lower:[[-.18,.22,.97],[.33,.21,1.68],[.4,.2,1.88]],upper:[[-.26,.76,1.35],[.08,.26,1.99],[.13,.21,2.19]]},z0={folded:[[.4,.91,-.66],[.42,.55,-1.26],[.43,.26,-1.36],[.43,.08,-1.15]],lower:[[.07,.24,-.7],[.47,.16,-1.27],[.84,.16,-1.2],[.95,.18,-.93]],upper:[[-.04,.64,-.59],[.37,.22,-.99],[.68,.16,-.76],[.76,.18,-.47]]},S0=new L(1,0,0),Bo=new L(0,0,1),Lt=(t,e,o)=>R(t/e)*(1-R((t-e)/(o-e)));function P0(t,e){let[o,,,a,,l,i]=t,r=[...t,...e.flatMap(q=>q.parts)],n=new Map(r.map(q=>[q,{point:new L,facing:new se}])),d=new se,c=new se,y=new tt(0,0,0,"YXZ"),f=new L,u=new L,g=new L,s=new L,p=l.base.clone().invert().multiply(i.base),m=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,x,h,w,z,v,M;function P(q,T,$){if(!q||q.age>=.46)return;if(x!==q){x=q;let ue=$?.events?.findLast(({actor:me,impact:ye})=>ye&&me&&(me===$.hero||jo(me)));if(h=ue?.impact,v=ue?.weapon==="gunner",M=v&&ue.kind!=="heavy"&&h.weight<.58,ue&&jo(ue.actor)){let me=zi($.boss,ue.actor)-$.boss.yaw;w=Math.cos(me),z=Math.sin(me)}else w=q.front,z=q.side}let{strength:O,age:Z,serial:Y,damage:E=0}=q,D=R((E-48)/92),H=h?.overhead?1:q.overhead?D:0,B=T&&T.serial===Y?R(T.age/.062):0,U=T?.broken?R((T.age-.08)/.14):0,ee=h?(.25+.9*h.weight)*(h.armored?.55:1):O,oe=ee*(1-ie(.61*B,.38*U,H))*(m?.63:1),ae=h&&!m?.015+.013*ee:0,X=M?Z*2.8:Z,N=X+ae*(1-G(X/.067)),te=(ue,me)=>{let ye=(N-ue)/(1+.22*D);return oe*(1+me*D)*(Lt(ye,.056,.205)-.21*Lt(ye,.217,.335))},Q=te(.038,.42),K=te(.012,.64),J=te(0,.98),le=h?h.side*(.32+.16*h.weight):(Y%2?1:-1)*(.18+.12*D),re=1-.8*H,ce=(z+le*(1-Math.abs(z)))*re,ge=h?le*(1-Math.abs(z))*re:0,Pe=D*(.58+.42*w)*(1-H),Le=.079+(v?.105:.025)*H;function ze(ue,me,ye,Fe,Qe=0){ue.position.x-=me*(z*.22*re+ge*.126),ue.position.y+=me*(Qe-Le),ue.position.z-=me*w*.19*re,y.set(-me*ye*(.51+w*.49),-me*Fe*ce,me*.14*ce),ue.orientation.premultiply(d.setFromEuler(y))}if(ze(o,Q*.15,.04,.04),ze(t[1],Q*.31,.07,.05),ze(t[2],K*.42,.07,.06),ze(a,K*.67,.12,.09),ze(t[4],K*.85,.15-.17*H,.14,.11*Pe),ze(l,J,.23-.32*H,.27,.18*Pe),h&&!$.state?.grab&&$.state?.attack?.kind!=="bite"){let ue=oe*Lt(N-.021,.076,.231)*(.09+.21*D),me=Math.max(0,1.04-i.orientation.angleTo(p));i.orientation.premultiply(d.setFromAxisAngle(Bo,Math.min(me,ue)))}for(let ue of e){let me=ue.front?K*(.57+.19*ce*Math.sign(ue.parts[0].rest.x)):Q*.12;ze(ue.parts[0],me,.08,.07),ze(ue.parts[1],me*.35,.05,.03)}}let S,F,A,k,b;function W(q,T,$){for(let[O,Z]of n)Z.point.copy(O.position),Z.facing.copy(O.orientation);n.get(i).facing.premultiply(d.copy(l.orientation).invert()),u.set(0,1,0).applyQuaternion(d.copy(a.base).invert().premultiply(a.orientation)),F=Math.abs(u.x)>.84&&a.position.y<1.12,S=F?-Math.sign(u.x)||1:Math.sign(q?.side)||1,A=Math.max(0,T),k=F?0:G($/14)*.68,b=0}function _(q,T,$){for(let[O,Z]of M0.entries()){let[Y,E,D,H,B]=Z.crouch,[U,ee,oe,ae,X]=Z.rest,N=t[O],te=n.get(N),Q=q-Z.lag,K=F?0:R(Math.min(q/.23,(Q+.15)/.55)),J=G((Q-.27)/.5),le=F?R(q/.52):R(J),re=F?0:Lt(Q-.77,.087,.27),ce=F?0:Lt(Q-.77,.059,.205),ge=N===l?.074:.035;g.set(Y*S,E,D),s.set(U*S,ee+re*ge,oe),N.position.copy(te.point).lerp(g,K);let Pe=F?le:ie(le,J*J,.81),Le=ie(N.position.y,s.y,Pe);N.position.lerp(s,le),N.position.y=Le+T+ce*(N===l?.066:.048),N.position.x-=S*ce*.047,N.position.z+=$,d.setFromEuler(y.set(B,-S*.07,H*S)).multiply(N.base),c.setFromEuler(y.set(X-re*ge,S*(N===l?.18:-.06),S*(ae+re*.038))).multiply(N.base),N.orientation.copy(te.facing).slerp(d,K).slerp(c,le)}i.orientation.copy(n.get(i).facing).slerp(p,R(q/.59)),i.orientation.multiply(d.setFromAxisAngle(S0,.04*Lt(q-.73,.12,.36)))}function I({parts:q,front:T},$){let[O,Z,Y]=q,E=O.rest.distanceTo(Z.rest),D=Z.rest.distanceTo(Y.rest);u.subVectors(Y.position,O.position);let H=Math.max(.001,u.length());u.divideScalar(H);let B=G((E*E-D*D+H*H)/(2*H),-E,E),U=Math.sqrt(Math.max(0,E*E-B*B));f.subVectors(Z.position,O.position),f.z+=T?-.22:.25,f.addScaledVector(u,-f.dot(u)).normalize(),s.copy(O.position).addScaledVector(u,B).addScaledVector(f,U),s.y=Math.max(.23,s.y),Z.position.lerp(s,$)}function j(q,T,$,O){let{front:Z,parts:Y,plant:E}=q,D=Z?a:o,H=Math.sign(Y[0].rest.x),B=H===S,U=Z?k0:z0,ee=B?U.upper:U.lower,oe=T-(Z?0:.135)-(B?.066:0),ae=F?0:R(Math.min(T/.21,(oe+.05)/.47)),X=F?R(T/.51):R((oe-.28)/.61),N=1-(1-ae)*(1-X);c.copy(D.base).invert().premultiply(D.orientation),s.subVectors(Y[0].rest,D.rest).applyQuaternion(c).add(D.position),Y[0].position.copy(n.get(Y[0]).point).lerp(s,N),Y[0].position.y+=(1-N)*$,Y[0].position.z+=(1-N)*O;for(let te=1;te<Y.length;te++){let Q=Y[te],K=n.get(Q);g.fromArray(U.folded[te-1]),g.x*=H,s.fromArray(ee[te-1]),s.x*=S,Q.position.copy(K.point).lerp(g,ae).lerp(s,X),Q.position.y+=$,Q.position.z+=O}I(q,N),c.setFromAxisAngle(Bo,S*ie(.2,1.51,X));for(let te=0;te<Y.length;te++){let Q=Y[te],K=Y[te+1];K&&(f.subVectors(K.rest,Q.rest).normalize().applyQuaternion(c),u.subVectors(K.position,Q.position).normalize(),d.setFromUnitVectors(f,u).multiply(c)),Q.orientation.copy(d).multiply(Q.base).slerp(n.get(Q).facing,1-N)}E()}function V(q,T){b=Math.max(b,q);let $=ir(A),O=$>0?A*(1-G(b/$)**2):0,Z=b-$,Y=k*(1-(1-G(b/.77))**2);_(Z,O,Y);for(let E of e)j(E,Z,O,Y);return!F&&T&&b<.38&&P({...T,strength:T.strength*.8,damage:0,age:b}),{side:S,time:Z}}let C=b0(t,e,I,p);return{recoil:P,stagger:C,capture:W,collapse:V,foldJoint:I}}function F0(t,e){let o=e.skeleton.bones.filter(b=>/^bone(?:0[1-9]|1[0-57-9]|2[0-7]|32)_/.test(b.name)),a=o.filter(b=>/^bone0[14]_/.test(b.name)),l=e.skeleton.bones.find(b=>b.name.startsWith("bip01_neck_")),i=e.skeleton.bones.find(b=>b.name.startsWith("bip01_head_")),r=e.skeleton.bones.filter(b=>b.name.startsWith("bip01_tail")),n=[3,7,11,15].map(b=>t.getObjectByName("Tail_"+String(b).padStart(2,"0"))),d=t.getObjectByName("Tail_17"),c=new Ue,y=new se,f=new L,u=new L,g=new L,s=new L,p=new L,m=new L,x=new L(1,0,0),h=0,w=r.map(()=>new L),z=n.map(()=>new L),v=[[-.6,-.5,-.62],[-.09,-.59,-.78],[.51,-.31,-.8],[.93,-.08,-.36]],M=t.getObjectsByProperty("isBone",!0).filter(b=>b.name.startsWith("Lock_")).map(b=>({lock:b,position:b.position.clone(),rotation:b.quaternion.clone(),scale:b.scale.clone()}));function P(){for(let b=0;b<z.length;b++)f.setFromMatrixPosition(r[b].matrixWorld),z[b].setFromMatrixPosition(r[b+1].matrixWorld).sub(f).normalize()}function S(){for(let b of o)b.matrixWorldAutoUpdate=!0;for(let b of r)b.matrixWorldAutoUpdate=!0;d.matrixWorldAutoUpdate=!0;for(let{lock:b}of M)b.matrixWorldAutoUpdate=!0}function F(b){let W=b.attack&&!b.hunt,_=b.spent.length-(W?1:0);if(_<=0)return;let I=1-.32*_/(b.spent.length+b.remaining.length);f.setFromMatrixPosition(l.matrixWorld).lerp(u.setFromMatrixPosition(i.matrixWorld),.5),c.makeScale(I,I,I).setPosition(f.multiplyScalar(1-I));for(let j of o)j.matrixWorldAutoUpdate=!1,j.matrixWorld.premultiply(c)}function A({time:b}){x.set(1,0,0).applyQuaternion(t.quaternion);let W=R(b/.41);for(let{lock:_,position:I,rotation:j,scale:V}of M){if(_.scale.x<.01)continue;p.copy(_.position).lerp(I,W),y.copy(_.quaternion).slerp(j,W),m.copy(_.scale).lerp(V,W),_.matrixWorld.compose(p,y,m).premultiply(_.parent.matrixWorld),f.setFromMatrixPosition(_.matrixWorld);let C=R((.6-f.y)/.38),q=R((b-.36)/.38)*C,T=R((b-.56)/.65)*(1-C),$=.046*Math.sin(19*(b-.74))*R((b-.46)/.28)*(1-R((b-.76)/.49));m.set(1,1-.31*q,1),y.setFromAxisAngle(x,$-.19*T),c.compose(p.set(0,0,0),y,m),f.y+=q*.144,_.matrixWorldAutoUpdate=!1,_.matrixWorld.premultiply(c).setPosition(f),_.updateMatrixWorld(!0)}}function k(b,W,_){let I=b?.boss.gait;_||(h=G((I?.forward??0)*.057,0,.7)*(1-W)),x.set(1,0,0).applyQuaternion(t.quaternion);for(let q of a){f.setFromMatrixPosition(q.matrixWorld);let T=q.name.startsWith("bone01"),$=G((f.y-t.position.y-.12)/(T?1.86:1.38),.31,T?.49:.64);m.set(.87,$,.87),y.setFromAxisAngle(x,.14+h*(_?1-R(_.time/.43):1)),c.compose(p.set(0,0,0),y,m),q.matrixWorldAutoUpdate=!1,q.matrixWorld.premultiply(c).setPosition(f),q.updateMatrixWorld(!0)}b?.profile&&F(b),_&&A(_);for(let q=0;q<r.length;q++)w[q].setFromMatrixPosition(r[q].matrixWorld);f.copy(w[0]);let j=b?.phase==="entry"&&b.path<4&&t.position.z>b.arena.upperSpan.end,V=Math.min(t.position.y,j?b.arena.upperSpan.y:0)+.16;for(let q=0;q<n.length;q++){let T=r[q];g.subVectors(w[q+1],w[q]);let $=g.length();if(g.normalize(),_){let Y=R((_.time-.16-.085*q)/.82);p.fromArray(v[q]),p.x*=_.side,p.applyQuaternion(t.quaternion),s.copy(z[q]).lerp(p,Y).normalize()}else s.setFromMatrixPosition(n[q].matrixWorld).sub(f).normalize(),s.lerp(g,W).normalize();let O=_&&q<3?.079:V,Z=G((O-f.y)/$,-1,1);if(s.y<Z){let Y=Math.sqrt(1-Z*Z)/Math.max(1e-4,Math.hypot(s.x,s.z));s.set(s.x*Y,Z,s.z*Y)}u.copy(f).addScaledVector(s,$),y.setFromUnitVectors(g,s),T.matrixWorldAutoUpdate=!1,T.matrixWorld.premultiply(c.makeRotationFromQuaternion(y)).setPosition(f),f.copy(u)}let C=r.at(-1);C.matrixWorldAutoUpdate=!1,C.matrixWorld.setPosition(f),d.matrixWorldAutoUpdate=!1,d.matrixWorld.setPosition(f)}return{update:k,restore:S,capture:P}}function _0(t,e){let o=new Ht,a=[...new Set(e)],l=new Map(a.map((i,r)=>[i,r]));o.setIndex(e.map(i=>l.get(i)));for(let[i,r]of Object.entries(t.attributes)){let{array:n,itemSize:d,normalized:c}=r,y=new n.constructor(a.length*d);for(let f=0;f<a.length;f++){let u=a[f]*d;y.set(n.subarray(u,u+d),f*d)}o.setAttribute(i,new mo(y,d,c))}return o}function Ea(t,e,o=-1/0){let a=t.geometry,l=a.index.array,i=a.attributes.skinIndex,r=t.skeleton.bones,n=[];for(let d=0;d<l.length;d+=3)a.attributes.position.getY(l[d])>o&&e.test(r[i.getX(l[d])].name)&&n.push(l[d],l[d+1],l[d+2]);return n}function Ho(t){let{position:e}=t.geometry.attributes,o=new L;for(let a=0;a<e.count;a++){o.fromBufferAttribute(e,a);let l=R((Math.abs(o.x)-.13)/.145),i=R((o.z-2.3)/.245),r=R((o.y-2.29)/.25);o.x*=1.12+.12*l,o.y+=.105+.028*i+.027*r;let n=(1-R(Math.abs(o.x)/.12))*Math.sin(Math.PI*i);o.z+=.16+.045*n-.035*i-.085*l-.028*r,e.setXYZ(a,o.x,o.y,o.z)}t.geometry.computeVertexNormals()}function A0(t){for(let e of t.getObjectsByProperty("isSkinnedMesh",!0)){let o=e.material.name;if(o==="Sable"){let a=e.clone();e.visible=!1,a.geometry=_0(e.geometry,Ea(e,/^(Upper_lid|Lower_lid)_/)),Ho(a),a.material=e.material.clone(),a.material.name="Lids",e.parent.add(a)}else o==="Gold"?(e.geometry.setIndex(Ea(e,/^Head$/)),e.geometry.translate(0,.173,.106)):(o==="Porcelain"||o==="Inlay"||o==="Eye")&&(o!=="Eye"&&e.geometry.setIndex(Ea(e,/^Head$/,1.9)),Ho(e))}}function j0(t){t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0;let e=t.material;e.transparent=!1,e.depthWrite=!0,e.alphaTest=.36,e.roughness=.64,e.normalScale.setScalar(.72),e.onBeforeCompile=o=>{let a=`varying float enamelMask;
`;o.vertexShader=a+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bool dentalIsland = uv.x < .0725 && uv.y > .673 && uv.y < .856;
      enamelMask = dentalIsland && position.x > 89.7 && position.x < 96.7 && position.z < 96. ? 1. : 0.;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 albedo = diffuseColor.rgb;
      float fur = dot(albedo,vec3(.54,.36,.1));
      float dark = pow(max(fur,0.),.86);
      float fangs = enamelMask;
      float enamel = max(fangs, smoothstep(.46,.83,fur) * (1.-smoothstep(.04,.19,albedo.r-albedo.b)));
      vec3 soot = vec3(.006,.006,.009) + dark * vec3(.115,.118,.146);
      vec3 inside = vec3(.14,.022,.032) * (albedo.r + .22);
      float mouth = smoothstep(.37,.6,(albedo.r-albedo.g)/(albedo.r+.06)) * smoothstep(.49,.81,(albedo.b+.01)/(albedo.g+.025));
      diffuseColor.rgb = mix(mix(soot, inside, mouth), albedo * (1. + 1.55 * fangs), enamel);
    `).replace("#include <opaque_fragment>",`
      float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
      vec3 sheen = mix(vec3(.034,.049,.09),vec3(.20,.104,.037),smoothstep(-.56,.84,normal.y-normal.x*.63));
      outgoingLight += sheen * edge * (.55 + dark);
      #include <opaque_fragment>
    `)}}var ke=()=>new L,Na=()=>new se,I0=2,W0=10.5/30;function Do(t,e){for(let[o,a]of t.parts.entries()){let l=e.parts[o];a.opposite=l,l.opposite=a,a.inverseRest=a.base.clone().invert(),l.inverseRest=l.base.clone().invert()}}function C0(t,e,o,a){let l=e.matrixWorld.clone(),i=t.matrixWorld.clone();o&&l.setPosition(ke().setFromMatrixPosition(i).add(o));let r=i.invert().multiply(l);return{control:t,joint:e,local:r,socket:a?r.clone().invert():null,position:ke(),orientation:Na(),scale:ke(),native:ke(),facing:Na(),rest:ke().setFromMatrixPosition(e.matrixWorld),base:Na().setFromRotationMatrix(new Ue().extractRotation(e.matrixWorld))}}function q0(t,e){let{position:o,skinIndex:a,skinWeight:l}=t.geometry.attributes,i=t.skeleton,r=e.slice(-3).map(d=>{let c=i.bones.indexOf(d.joint);return{j:d,index:c,bind:i.boneInverses[c],height:new Ue}}),n=[];for(let d=0;d<o.count;d++){let c=a.getX(d);if(c!==r[1].index&&c!==r[2].index)continue;let y=[];for(let f=0;f<4;f++){let u=l.getComponent(d,f);if(!u)continue;let g=r.find(s=>s.index===a.getComponent(d,f));y.push({w:u,pose:g.height.elements})}n.push({influences:y,local:ke().fromBufferAttribute(o,d).applyMatrix4(t.bindMatrix)})}return(d=0)=>{for(let{j:y,bind:f,height:u}of r)u.compose(y.position,y.orientation,y.scale).multiply(f);let c=-1/0;for(let{local:y,influences:f}of n){let u=0;for(let{w:g,pose:s}of f)u+=g*(s[1]*y.x+s[5]*y.y+s[9]*y.z+s[13]);c=Math.max(c,-u)}if(c<0&&(c=Math.max(-.09,c)*d),c)for(let y of r)y.j.position.y+=c}}function Jo(t,e,o,a){let l=t.toLowerCase()+"_",i=(e?"F":"H")+t,r=(g,s,p,m)=>o(l+g,s+"_"+i,p,m),n=e?[r("upperarm","Upper",ke().set(0,.19,-.083)),r("forearm","Shin",ke().set(0,.058,0)),r("hand","Hock",ke().set(0,-.137,0)),r("finger0","Paw",ke().set(0,.015,.13),!0)]:[r("thigh","Upper",ke().set(0,.046,0)),r("calf","Shin",ke().set(0,-.041,-.092)),r("horselink","Hock",ke()),r("foot","Paw",ke().set(0,.089,0),!0),r("toe0","Paw",ke().set(0,-.133,.189))],d=n.slice(0,-1).map((g,s)=>{let p=n[s+1],m=ke().subVectors(p.rest,g.rest).normalize();return{start:g,end:p,axis:m}}),c=n.at(-1),y=ke();function f(){e&&n[2].position.lerp(c.position,.16);for(let{start:g,end:s,axis:p}of d)y.subVectors(s.position,g.position).normalize(),g.orientation.setFromUnitVectors(p,y).multiply(g.base)}function u(g){let s=e?.183:.026,p=R((c.position.y-s-.068)/.37),m=g*(1-p);if(m)for(let x=0;x<n.length;x++){let h=n[x],w=m*(x===0?.46:x===1?.82:1);h.native.lerp(h.position,w),h.facing.slerp(h.orientation,w),x>=2&&(h.native.y-=m*(e?.025:.012))}}return{parts:n,front:e,articulate:f,followGallop:u,plant:q0(a,n)}}function V0(t,e){A0(t);let o=e.scene,a=o.getObjectByProperty("isSkinnedMesh",!0);j0(a),o.rotation.set(Math.PI,-Math.PI/2,0,"YXZ"),o.scale.setScalar(2.29),o.position.set(0,.047,.085),t.add(o),t.updateMatrixWorld(!0);let l=[],i=(X,N,te,Q=!1)=>{let K=a.skeleton.bones.find(le=>le.name.startsWith("bip01_"+X+"_")),J=C0(t.getObjectByName(N),K,te,Q);return l.push(J),J};i("pelvis",At[0],null,!0),i("spine",At[1]),i("spine1",At[1],null,!0),i("spine2",At[2],null,!0),i("neck",At[3],ke().set(0,.075,-.13),!0);let r=i("head",At[4],ke(),!0),n=i("ponytail1","Jaw"),d=ke().subVectors(n.rest,r.rest),c=r.base.clone().invert(),y=t.getObjectByName("Eclipse"),f=y.matrix.clone(),u=t.getObjectsByProperty("isSkinnedMesh",!0).find(X=>X.material.name==="Eye").material,g=u.color.clone(),s=new Ue().makeTranslation(0,.16,.11),p=r.control.matrixWorld.clone().invert().multiply(s).multiply(r.control.matrixWorld),m=l.slice(),x=["L","R"].flatMap(X=>[Jo(X,!0,i,a),Jo(X,!1,i,a)]);Do(x[0],x[2]),Do(x[1],x[3]);let h=m0(m,a),w=P0(m,x),z=l0(m,x,w.foldJoint),v=y0(m,x,a,w.foldJoint),M=new Ue,P=!1,S=!1,F=0,A=0,k=[],b=F0(t,a),W=new go(o),_=new Map(e.animations.map(X=>{let N=W.clipAction(X).play();return N.paused=!0,N.weight=0,[X.name,N]})),I=new Ue,j=new Ue,V=new se,C=_.get("idle"),q=_.get("gallop"),T=_.get("roar"),$=_.get("crouch"),O=0,Z=0,Y=0,E=0,D=0;function H(){P&&(u.color.copy(g),P=S=!1);for(let X of l)X.joint.matrixWorldAutoUpdate=!0,X.socket&&(X.control.matrixWorldAutoUpdate=!0);b.restore(),y.matrixWorldAutoUpdate=!0}function B(){H(),h.reset(),O=Z=Y=E=D=0,T.time=$.time=F=A=0}function U(X,N,te,Q){let K=N?.boss.gait,J=N?.attack,le=J?.flight||te==="leap"||J?.kind==="pounce",re=K?.forward??0,ce=le?0:K?R((re-3.65)/3.4)*K.weight:te==="run"?1:0,ge=te==="idle"&&!N?.attack?(1-(K?.weight??0))*(N?.phase==="fight"?.25:.92):0,Pe=J&&(J.key==="totality"||J.key==="black-rain"||J.key==="last-breath"),Le=J&&(J.key==="inhale"||J.key==="thunderhead"),ze=1-(K?.weight??0),ue=te==="roar"?1:Pe?.83*ze:0,me=te==="crouch"?1:Le?.8*ze:0,ye=1-Math.exp(-X*(le?36:17));O+=(ce-O)*ye,Z+=(ge-Z)*ye,Y+=(ue-Y)*ye,E+=(me-E)*ye,D+=X;let Fe=K?.lead<0&&O>.001,Qe=q.getClip().duration,je=K?K.phase+(Fe?.5:0):0,pe=Math.min(1,O+Z+Y+E);C.time=D%C.getClip().duration,q.time=K?(W0+je*Qe/I0)%Qe:D%Qe;let ya=J?1.47*G(J.elapsed/J.wind)+Math.max(0,J.elapsed-J.wind)*1.72:Q;ue&&(T.time=Math.min(T.getClip().duration-.001,ya)),me&&($.time=Math.min($.getClip().duration-.001,ya));let dt=Math.max(.18,pe);q.weight=O/dt,T.weight=Y/dt,$.weight=E/dt,C.weight=Math.max(0,1-q.weight-T.weight-$.weight),W.update(0),t.updateMatrixWorld(!0),j.copy(t.matrixWorld).invert();for(let de of l){let vt=Fe&&de.opposite?de.opposite:de;I.multiplyMatrices(j,vt.joint.matrixWorld).decompose(de.native,de.facing,de.scale),vt!==de&&(de.native.x*=-1,de.facing.multiply(vt.inverseRest),de.facing.y*=-1,de.facing.z*=-1,de.facing.multiply(de.base)),I.multiplyMatrices(j,de.control.matrixWorld).multiply(de.local).decompose(de.position,de.orientation,de.scale)}for(let de of x)de.articulate(),K&&O>.001&&!le&&de.followGallop(O/dt);n.orientation.premultiply(V.copy(r.orientation).invert()),n.facing.premultiply(V.copy(r.facing).invert());let Va=N?.phase==="fight"?1-.34*pe:1;for(let de of l)de!==n&&(de.position.lerp(de.native,pe),de.orientation.slerp(de.facing,de===r?pe*Va:pe));z(N,O);for(let de of x)de.plant();n.orientation.slerp(n.facing,pe),h.update(X,N,O);let _e=N?.boss.reaction,Be=N?.boss.impact;w.stagger(_e,J?.retaliation?J:null),_e?.broken&&h.reacquire(X,N),w.recoil(Be,_e,N?.battle),N?.grab?.grip&&v.pose(N.grab),F=t.position.y,A=re,oe(N)}function ee(X,N){if(S&&(t.updateWorldMatrix(!0,!1),t.matrixWorld.equals(M)))return;if(!P){w.capture(N?.boss.impact,F,A),b.capture(),k.length=0;for(let K of _.values())k.push({action:K,weight:K.weight,time:K.time})}P=!0,b.restore();let te=w.collapse(X,N?.boss.impact),Q=R((te.time-.07)/.71);h.relax(Q);for(let K of k){let{action:J,weight:le,time:re}=K;J.weight=le*(1-Q),J===C&&(J.weight+=Q,J.time=re*(1-Q))}W.update(0),u.color.copy(g).multiplyScalar(1-.993*R((te.time-.18)/.54)),t.updateMatrixWorld(!0),oe(N,te),te.time>=1.3&&(M.copy(t.matrixWorld),S=!0)}function oe(X,N){V.multiplyQuaternions(r.orientation,c),n.position.copy(d).applyQuaternion(V).add(r.position),n.orientation.premultiply(r.orientation);for(let te of l){let{control:Q,joint:K,socket:J,position:le,orientation:re,scale:ce}=te;K.matrixWorldAutoUpdate=!1,K.matrixWorld.compose(le,re,ce).premultiply(t.matrixWorld),J&&(Q.matrixWorldAutoUpdate=!1,Q.matrixWorld.multiplyMatrices(K.matrixWorld,J))}t.updateMatrixWorld(!0),y.matrixWorldAutoUpdate=!1,y.matrixWorld.multiplyMatrices(r.control.matrixWorld,p).multiply(N?f:y.matrix),b.update(X,X?O:1,N),v.track()}function ae(){W.stopAllAction(),W.uncacheRoot(o),a.material.map.dispose(),a.material.normalMap.dispose()}return{update:U,collapse:ee,restore:H,reset:B,dispose:ae,grip:v.grip}}var T0=new Set(["pounce","hunt-pounce","bank-shot","overrun","compass-rose","black-noon","the-long-jump"]),Ko=new Set(["horn-hook","stone-skip","fault-line","thunderhead","falling-leaf","black-marble","black-rain","sunspots","glass-house","pinwheel"]),R0=new Set(["sundial","skewer","broadside","inhale","molt","red-wind","totality","false-moon","orbit","shadow-bite","meridian","high-water","needles-eye","halo","scissors","duskfall","tax-of-light","last-breath","fracture"]),Ke=(t,e,o,a)=>R((t-e)/(o-e))*(1-R((t-o)/(a-o)));function U0(t,e,o){if(t.motion==="leap"&&!e)return(t.motionTime-.57)/(o===3?1.27:.95);if(!(!e||!T0.has(e.key))){if(e.ascent&&e.elapsed<e.ascent.peak)return(e.elapsed-e.ascent.takeoff)/e.ascent.climb;if(e.key==="pounce"||e.key==="hunt-pounce")return 1+(e.elapsed-e.wind)/e.airTime;if(e.key==="black-noon")return(e.elapsed-.79)/.79;if(e.key==="overrun")return 1+(e.elapsed-e.wind)/(e.wind*26/46);if(e.key==="compass-rose")return(e.winding-.22)/.78;if(e.key==="bank-shot")return 1+(e.elapsed-e.wind)/e.inward;if(e.key==="the-long-jump")return 1+(e.elapsed-e.wind)/e.down}}function L0(t,e,o,a){let l=Ke(e,-.23,.05,.46),i=Ke(e,.08,.39,.74),r=Ke(e,.48,.87,1.14),n=Ke(e,.5,.77,1.05),d=t?.side??1;return a.y+=.164*l-.13*r,o.y+=.126*r-.091*l,a.z+=.135*i-.101*n,o.z+=.197*n-.121*i,o.x+=.103*d*n,a.x-=.09*d*r,-.15*l+.136*r}function $0(t,e,o,a,l,i){let{front:r,side:n,seat:d}=t,c=(e?.side??1)===n,y=!!e?.ascent,f=y&&e.elapsed<e.ascent.peak,u=y&&!f,g=o-(c?0:r?.068:.052),s=u?1:R((g+(r?.29:.08))/(r?.24:.23)),p=f?0:R((o-(r?.77:.81))/(r?.214:.27)),m=s*(1-p);if(m<.001)return;let x=r?R((g-.055)/.33):R((g+.056)/.29),h=r?Ke(g,-.25,.037,.38):Ke(g,.41,.765,1.17),w=x*(1-R((g-(r?.54:.32))/(r?.51:.39))),z=r?Ke(g,.46,.655,.9):Ke(g,.49,.787,1.1),v=y?f?R((o-.56)/.44):1-R(o/.31):0,M=r?1.52+1.18*w-.92*h-.28*z:-1.49-1.38*w+.98*h,P=r?.16+.68*h+.74*w+.24*z:.69*w+.86*z,S=r?1.14*h-.37*w+.43*z:1.69*w+.72*z;return M=ie(M,r?1.42:-.82,v),P=ie(P,r?.86:.13,v),S=ie(S,r?.54:.24,v),a.z=ie(a.z,M+(c?.11:-.14),m),a.y=ie(a.y,d+P+(c?0:.135)*(1-v),m),a.x=ie(a.x,n*(.44+.18*z+.085*w),m),r||(l.z+=(i.raw.z-t.upper.raw.z-.048)*m,l.y+=(i.raw.y-t.upper.raw.y-.037)*m),{angle:S,weight:m,yaw:n*(.18*h-.105*w)}}function O0(t,e,o,a){if(!e||e.running||e.coursing||e.flight||!Ko.has(e.key)&&!R0.has(e.key))return;let{front:l,side:i,seat:r}=t,n=(e.side??(e.id%2?1:-1))===i,d=Ko.has(e.key)&&n&&l,c=e.elapsed-e.wind,y=Math.min(.76,e.wind*.72),f=l?n?.22:0:n?.085:.35,u=d?Ke(c/y,-.87,-.28,.06):Ke(c/y,-1+f,-.8+f,-.57+f),g=R((c/y+.96-f)/.39)*(1-R((c-.04)/.3)),s=Ke(c,-.16,.027,.33),p=(l?.29:.23)*(n?1:-1),m=(1-a)*Math.max(u,g,s);if(m<.005)return;let x=d?.59*s+.18*u:p*g;return o.y=Math.max(o.y,r+(d?.97:l?.3:.21)*u*(1-a)),o.x+=i*(.16*g+.135*u)*(1-a),o.z+=(x-(d?.22:.11)*u)*(1-a),{angle:(d?.87:.54)*u-.16*s,weight:m,yaw:i*.14*g}}var Ee=()=>new L,ei=new L(0,1,0),Y0=new L(1,0,0),ti=new L(1,1,1);function X0(t){let e=[],o=new Map,a=new Ue,l=new se,i=new tt,r=new Ue;function n(f){let u=t.getObjectByName(f),g=o.get(u.parent),s=Ee(),p=new se,m=Ee(),x=Ee(),h=new se,w=new Ue,z=new Ue,v=Ee(),M=new se,P=Ee();function S(){v.copy(u.position),M.copy(u.quaternion),P.copy(u.scale),w.compose(v,M,P),g&&w.premultiply(g.original),w.decompose(s,p,m),p.normalize(),x.copy(s),h.copy(p),z.copy(w)}function F(){u.position.copy(v),u.quaternion.copy(M),u.scale.copy(P)}function A(){z.compose(x,h,m),a.copy(z),g&&a.premultiply(r.copy(g.pose).invert()),a.decompose(u.position,u.quaternion,u.scale),u.quaternion.normalize()}function k(W,_,I,j=0,V=0,C=0){x.set(W,_,I).add(s),h.premultiply(l.setFromEuler(i.set(j,V,C,"YXZ"))),A()}S();let b={name:f,node:u,raw:s,orientation:p,target:x,facing:h,scale:m,original:w,pose:z,rest:s.clone(),base:p.clone(),sample:S,restore:F,apply:A,offset:k};return e.push(b),o.set(u,b),b}let d=n("Root"),c=At.map(n),y=["FL","FR","HL","HR"].map(f=>Z0(f,n));return{base:d,spine:c,legs:y,sample(){for(let f of e)f.sample()},restore(){for(let f of e)f.restore()}}}function Z0(t,e){let[o,a,l,i]=["Upper","Shin","Hock","Paw"].map(A=>e(A+"_"+t)),r=t[0]==="F",n=t[1]==="L"?1:-1,d=r?.168:.159,c=o.rest.distanceTo(a.rest),y=a.rest.distanceTo(l.rest),f=l.rest.distanceTo(i.rest),u=Ee(),g=Ee(),s=Ee(),p=Ee(),m=Ee(),x=Ee(),h=new se,w=new se,z=new se,v=r?1.193:-1.383,M=Ee(),P={id:t,upper:o,shin:a,hock:l,paw:i,side:n,front:r,seat:d,origin:v,anchor:M,grounded:!1,solve:F};function S(A,k,b){x.subVectors(k.raw,A.raw).normalize(),m.subVectors(k.target,A.target).normalize(),A.facing.copy(A.orientation).premultiply(h.setFromUnitVectors(x,m)),b>0&&(x.subVectors(k.rest,A.rest).normalize(),h.setFromUnitVectors(x,m).multiply(A.base),A.facing.slerp(h,b)),A.scale.lerp(ti,b),A.apply()}function F(A,k,b,W,_,I){let j=A.z-v;i.target.copy(A),i.facing.slerp(w.setFromAxisAngle(Y0,b).multiply(i.base).premultiply(z.setFromAxisAngle(ei,W)),k),i.scale.lerp(ti,k);let V=G((A.y-d)*1.7),C=G(j*(r?.24:.054),-.255,.255);o.target.add(I),o.target.x+=G((A.x-o.rest.x)*.23,-.13,.13)*k,o.target.z+=k*C,o.target.y+=k*(r?.09:.047)*V,u.subVectors(l.raw,i.raw).normalize();let q=r?G(-.24-.79*j+.23*V,-1.32,.89):G(-.17-.95*j-(.08+.99*G((j+.77)/.58))*V,-1.34,1.3);p.set(-.04*n,Math.cos(q),Math.sin(q)).applyAxisAngle(ei,W),u.lerp(p,k).normalize(),l.target.copy(A).addScaledVector(u,f),s.subVectors(l.target,o.target);let T=s.length()-c-y+.017;if(T>0){let D=G(T/(f+.04));u.lerp(p.subVectors(o.target,i.target).normalize(),D).normalize(),l.target.copy(A).addScaledVector(u,f),s.subVectors(l.target,o.target);let H=Math.max(0,s.length()-c-y+.009);o.target.addScaledVector(s.normalize(),Math.min(_?.28:.2,H)),s.subVectors(l.target,o.target)}let $=Math.max(s.length(),.01);s.normalize();let O=G($,Math.abs(c-y)+.005,c+y-.001),Z=(c*c-y*y+O*O)/(2*O),Y=Math.sqrt(Math.max(1e-4,c*c-Z*Z));g.subVectors(a.raw,o.raw),p.subVectors(l.raw,o.raw).normalize(),g.addScaledVector(p,-g.dot(p)).normalize();let E=r?-1:1;g.lerp(p.set(n*.093,s.z*E,-s.y*E).normalize(),k),g.addScaledVector(s,-g.dot(s)).normalize(),a.target.copy(o.target).addScaledVector(s,Z*$/O).addScaledVector(g,Y),S(o,a,k),S(a,l,k),S(l,i,k),i.apply()}return P}var nt=()=>new L,ai=new L(0,1,0);function oi(t,e,o){return{bone:t,frequency:e,drag:o,saved:new se,bend:nt(),rate:nt()}}function E0(t,e,o,a){let l=(a?16:20)+2.4*Math.sin(o*7.1);return{links:[oi(t,l,a?.036:.045),oi(e,l*.74,a?.069:.053)],last:nt(),velocity:nt(),seed:o*3.74}}function N0(t){let e=[];t.traverse(p=>{if(!p.isBone)return;let m=p.name.startsWith("Silk_");if(!m&&!p.name.startsWith("Mane_"))return;let x=p.children.find(h=>h.name.startsWith(m?"Thread_":"Wave_"));x&&e.push(E0(p,x,e.length,m))});let o=!1,a=!1,l=nt(),i=nt(),r=nt(),n=nt(),d=nt(),c=nt(),y=new se,f=new se;function u(){if(a){for(let p of e)for(let m of p.links)m.bone.quaternion.copy(m.saved);a=!1}}function g(){u(),o=!1;for(let p of e){p.velocity.setScalar(0);for(let m of p.links)m.bend.setScalar(0),m.rate.setScalar(0)}}function s(p,m){if(p<=0)return;let x=Math.ceil(p*120),h=p/x,w=m.phase==="victory"?G(1-m.endAge*.48):1,z=m.hunt&&m.phase==="fight",v=z?G(m.boss.speed/13.9):0,M=1+v*.92;for(let P of e){let S=P.links[0].bone,F=S.parent.scale.x<.03;l.setFromMatrixPosition(S.matrixWorld),o&&!F?i.subVectors(l,P.last).multiplyScalar(1/p).clampLength(0,21):i.setScalar(0),P.last.copy(l),r.subVectors(i,P.velocity).clampLength(0,7.8),P.velocity.copy(i);for(let A of P.links){let{bone:k,rate:b,bend:W,frequency:_,drag:I}=A;if(A.saved.copy(k.quaternion),F)continue;y.setFromRotationMatrix(k.matrixWorld).normalize().invert(),d.copy(r).applyQuaternion(y).multiplyScalar(-I*8),n.crossVectors(ai,d),b.add(n),d.copy(i).applyQuaternion(y).multiplyScalar(-I*.13*M),v&&(d.x+=.031*v*Math.sin(11.7*m.time+P.seed)),d.z+=w*(.017*Math.sin(m.time*4.1+P.seed)+.012*Math.cos(m.time*6.3+P.seed*.43)),c.crossVectors(ai,d),A!==P.links[0]&&c.addScaledVector(P.links[0].bend,.39);let j=Math.exp(-(z?1.09:1.24)*_*h);for(let C=0;C<x;C++)b.addScaledVector(c,h*_**2).addScaledVector(W,-h*_**2).multiplyScalar(j),W.addScaledVector(b,h).clampLength(0,.22);let V=W.length();V>1e-5&&k.quaternion.multiply(f.setFromAxisAngle(n.copy(W).normalize(),V))}}o=a=!0}return{restore:u,reset:g,update:s}}var{clamp:Ct,smoothstep:Ze,lerp:ii,damp:Sa}=Ae,$i={lock06:[0,9,23,34],tail:[0,10,33,45],lock14:[2,16,43,56],sundial:[0,12,47,57],lock16:[0,15,35,48],lock17:[0,13,30,49],lock18:[2,15,45,60]},G0=[.156,.15,.136,.13,.125,.124,.124,.124,.123,.13,.171,.221,.252,.261,.239,.193,.152,.137],ro=24,no=new L(0,1,0);function Q0(t,e){let o=new Map,a=t[0].bone.parent,l=[a.parent,a,...t.map(n=>n.bone)],i=new se,r=new se;for(let n of e){if(!$i[n.name])continue;let d=l.map(f=>n.tracks.find(u=>u.name===f.name+".quaternion")?.createInterpolant()),c=Math.round(n.duration*ro)+1,y=Array.from({length:c},()=>[]);for(let f=0;f<c;f++){i.identity();for(let u=0;u<l.length;u++){let g=d[u]?.evaluate(f/ro);i.multiply(g?r.fromArray(g):l[u].quaternion),u>=2&&y[f].push(no.clone().applyQuaternion(i))}}o.set(n.name,y)}return o}function B0(t,e){return t==="tail"?e-1.13*Ze(e,12,20)*(1-Ze(e,27,34)):t==="lock16"?e+4.49*Ze(e,14,22)*(1-Ze(e,25,35)):e}function H0(t,e,o,a){let l=Ct(e,0,t.length-1),i=Math.floor(l),r=l-i;a.set(0,0,0);for(let n=-2;n<=3;n++){let d=t[Ct(i+n,0,t.length-1)][o];a.addScaledVector(d,Math.exp(-.61*(n-r)**2))}return a.normalize()}function D0(t,e,o,a,l){let{tangent:i,velocity:r}=t,n=Math.exp(-o*a);l.subVectors(i,e),r.addScaledVector(l,o),i.copy(e).addScaledVector(l,n).addScaledVector(r,a*n),r.multiplyScalar(n).addScaledVector(e,o).addScaledVector(i,-o),i.lengthSq()<1e-4&&i.copy(e),i.normalize(),r.addScaledVector(i,-i.dot(r))}function J0(t,e,o){let a=Ct((o+t.padding-e)/t.length,-1,1),{tangent:l,velocity:i}=t;if(l.y>=a)return;let r=Math.hypot(l.x,l.z);r<1e-6&&l.set(0,0,-1),l.multiplyScalar(Math.sqrt(1-a*a)/(r<1e-6?1:r)),l.y=a,i.y=Math.max(0,i.y)}function K0(t,e){if(t.boss.motion==="lock12")return Math.min(0,e.y);if(t.phase!=="entry"||t.path>=4)return 0;let{upperSpan:o}=t.arena;return t.path===3&&e.z<o.end?0:o.y}function el(t,e=[]){let o=Array.from({length:18},(F,A)=>t.getObjectByName("Tail_"+String(A).padStart(2,"0"))),a=o.map((F,A)=>({bone:F,length:o[A+1]?.position.length()??.392,padding:G0[A],rest:F.quaternion.clone(),restAxis:no.clone().applyQuaternion(F.quaternion),saved:F.quaternion.clone(),tangent:new L,velocity:new L})),l=Q0(a,e),i=new se,r=new se,n=new se,d=new se,c=new se,y=new L,f=new L,u=new L,g=new L,s=new L,p=!0,m=!1,x=0,h=0,w=0,z=0,v=0;function M(){if(m){for(let F of a)F.bone.quaternion.copy(F.saved);m=!1}}function P(){M(),p=!0,h=w=z=v=x=0}function S(F,A){let{motion:k,motionTime:b}=A.boss,W=Ct(F,0,.08),_=K0(A,t.position),I=b*ro,j=B0(k,I)+.53,V=l.get(k),C=$i[k],q=C?Ze(I,C[0],C[1])*(1-Ze(I,C[2],C[3])):0,T=k==="lock16"?Ze(I,18,22)*(1-Ze(I,24,29)):0,$=Ze(t.position.y-_,.1,1.45),O=k==="defeat"?Ze(b,.34,1.8):0,Z=A.phase==="fight"&&A.hunt,Y=Z&&(Z.mode==="watch"||Z.mode==="stalk")?Z.side*Math.sin(Math.PI*Ct(Z.age/.59,0,1))**2:0;f.setFromMatrixPosition(o[0].matrixWorld),t.getWorldQuaternion(n),o[0].parent.getWorldQuaternion(d),u.subVectors(f,y).applyQuaternion(c.copy(n).invert());let E=p||u.lengthSq()>16;E||W===0?u.set(0,0,0):u.multiplyScalar(1/W);let D=Math.max(k==="run"?.84:0,Ze(Math.abs(u.z),1.1,7.3),$);h=E?D:Sa(h,D,8.4,W),w=Sa(w,Ct(u.y*.075,-.42,.42),9.6,W),v=Sa(v,Ct(-u.x*.115,-.77,.77),8,W),z=Sa(z,A.attack&&!A.attack.resolved?1:0,7,W),x+=W*(1+z*.19+h*.57)*(1-O),y.copy(f);let H=f.y;for(let B=0;B<a.length;B++){let U=a[B],{bone:ee,tangent:oe}=U;U.saved.copy(ee.quaternion);let ae=B/(a.length-1),X=Ze(ae,.61,1),N=Math.sin(2.51*x-3.46*ae)+.53*Math.sin(1.47*x-5.27*ae+.64),te=(.12+ae*.56)*(1-.66*h)*(1-O)*N+v*(.22+.65*ae)+O*.52+X*Y*.74,Q=-.19-1.04*Math.sin(Math.PI*ae**.76)+.98*X,K=-.32-.208*Math.sin(4.18*ae)+.34*X+.16*$,J=ii(Q,K,h)-w*ae+.14*z-O*.76+(1-O)*.094*ae*Math.sin(3.2*x-5.8*ae),le=Math.cos(J);s.set(le*Math.sin(te),Math.sin(J),-le*Math.cos(te)),s.applyQuaternion(n),q>0&&(V?H0(V,j,B,g).applyQuaternion(n):g.copy(no).transformDirection(ee.matrixWorld),T>0&&(g.y-=.14*T*(.65+ae),g.normalize()),i.setFromUnitVectors(s,g),s.applyQuaternion(r.identity().slerp(i,q))),E?(oe.copy(s),U.velocity.set(0,0,0)):D0(U,s,ii(32-21*ae,65-14*ae,q),W,u),J0(U,H,_),H+=oe.y*U.length,u.copy(oe).applyQuaternion(c.copy(d).invert()),ee.quaternion.setFromUnitVectors(U.restAxis,u).multiply(U.rest),d.multiply(ee.quaternion)}p=!1,m=!0}return{restore:M,reset:P,update:S}}function tl(t){return{leg:t,contact:new L,start:new L,heading:0,from:0,lift:0,angle:0,yaw:0}}function Ga(t,e,o,a,l,i,r){let n=Math.sin(a),d=Math.cos(a);t.set(e+d*l+n*r,i,o-n*l+d*r)}function al(t,e){let{boss:o,attack:a,phase:l}=t;return l!=="fight"||o.y>.045||o.y<-.045||o.recovery?.interrupted||a?.flight?!1:t.grab?!0:!(e!=null&&e>-.42||a&&!a.coursing&&(a.key==="gold-claw"||a.key==="hunt-swipe"||a.key==="furrows"||a.kind==="bite"||a.key==="sun-dog")&&a.wind-a.elapsed<.49)}function ol(t){let e=t.map(tl),o=new Map(e.map(S=>[S.leg,S])),a=new L,l=null,i=0,r=0,n=0,d=0,c=0,y=0,f=0,u=0,g=0,s=0,p=!1,m=0,x={weight:0,bank:0,beat:0,side:0};function h(){l=null,x.weight=x.bank=x.beat=x.side=0,f=y=d=c=u=g=s=0,p=!1,m=0}function w(S,F){return e.some(({leg:A,contact:k})=>(A.front?A.side:-A.side)!==F?!1:(Ga(a,S.x,S.z,S.yaw,A.side*(A.front?.42:.405),A.seat,A.origin),a.distanceToSquared(k)>.09**2))}function z(S,F,A=0){u=F,m=A,g=0;let k=Math.hypot(d,c);s=A?.18:G(.506/Math.max(.1,Math.max(Math.abs(y),Math.abs(S))+k*.32),.128,.245);for(let b of e)b.start.copy(b.contact),b.from=b.heading}function v(S,F){let{leg:A,start:k,contact:b,from:W}=F,{side:_,front:I,origin:j,seat:V}=A,C=I?_===u:_!==u,q=I?0:.12,T=G((g/s-q)/.88),$=R(T);if(F.lift=0,C){let O=m?0:s*(1-g/s+.47),Z=S.yaw+G(y*O,-.75,.75),Y=I?.42:.405,E=m?j:j+(I?.045:-.03)*_*Math.sign(y);Ga(a,S.x+d*O,S.z+c*O,Z,_*(Y+(m?0:.069)),V,E);let D=Math.sin(Math.PI*T)**1.48;b.copy(k).lerp(a,$);let H=Math.hypot(a.x-k.x,a.z-k.z),B=(I?.31:.24)*G(H/.78,.37,1);F.lift=D*B;let U=D*_*(I?.118:.092);b.x+=Math.cos(S.yaw)*U,b.z-=Math.sin(S.yaw)*U,F.heading=W+Ge(W,Z)*$,F.angle=D*(.25+.39*Math.cos(T*Math.PI))}else F.angle=0;F.yaw=Ge(S.yaw,F.heading)}function M(S,F,A){let{boss:k}=F,b=l!==F,W=!b&&S>0?Ge(n,k.yaw)/S:0,_=b?0:k.x-i,I=b?0:k.z-r,j=!b&&S>0?Math.hypot(_,I)/S:0,V=F.battle.freeze>0;if(b&&h(),l=F,i=k.x,r=k.z,n=k.yaw,S<=0||V)return x;let C=1-Math.exp(-S*27);d=ie(d,_/S,C),c=ie(c,I/S,C),y=ie(y,G(W,-5,5),C);let q=al(F,A)&&j<4.65,T=q&&Math.abs(W)>(p?.28:.63)&&Math.abs(y)>.21;if(T&&!p){p=!0;for(let O of e){let{leg:Z}=O,Y=G(Z.paw.raw.x,-.73,.73),E=G(Z.paw.raw.z,Z.origin-.46,Z.origin+.46);Ga(O.contact,k.x-_,k.z-I,k.yaw-W*S,Y,Z.seat,E),O.heading=k.yaw-W*S}z(W,Math.sign(W))}if(p&&g>=s&&(T?z(W,-u):q&&j<1.25&&m<2&&w(k,-u)?z(0,-u,m+1):q&&j<1.25&&!m&&w(k,u)?z(0,u,2):p=!1),q||(p=!1),f=G(f+Math.sign((p?1:0)-f)*S/(p?.065:q?.13:.082)),x.weight=R(f),p){g=Math.min(s,g+S);for(let O of e)v(k,O)}let $=s>0?Math.sin(Math.PI*g/s):0;return x.bank=x.weight*G(y/2.5,-1,1),x.beat=$*x.weight,x.side=u*x.beat,x}function P(S,F,A,k){if(!x.weight)return;let b=o.get(S),W=b.contact.x-F.x,_=b.contact.z-F.z,I=Math.sin(F.yaw),j=Math.cos(F.yaw),V=W*j-_*I,C=W*I+_*j;a.set(V,S.seat-(S.front?.027:.008)+b.lift,C);let q=Math.hypot(V-S.side*.43,C-S.origin),T=x.weight*(1-R((q-.99)/.43));return T===1&&(S.anchor.copy(b.contact),S.grounded=b.lift<.015),A.lerp(a,T),k.yaw=ie(k.yaw,b.yaw,T),k.angle=ie(k.angle,b.angle,T),T}return{reset:h,update:M,step:P}}function il(t){let e=t%11.8,o=e-(e<3.96?.108:e<8.41?3.96:8.41);return R(o/.052)*(1-R((o-.08)/.094))}function rl(t,e){let o=[];function a(c,y="quaternion"){let f=t.getObjectByName(c),u=f[y];return o.push({value:u,saved:u.clone()}),f}let l=a("Jaw"),i=["L","R"].map(c=>({side:c==="L"?1:-1,ear:a("Ear_"+c),cheek:a("Whiskers_"+c),eye:a("Gaze_"+c,"position"),upper:a("Upper_lid_"+c,"position"),lower:a("Lower_lid_"+c,"position")}));for(let c of i){let{eye:y,upper:f,lower:u}=c;o.push({value:y.scale,saved:y.scale.clone()}),c.closedUpper=f.position.z+.032,c.closedLower=u.position.z-.017}let r=!1;function n(){if(r)for(let{saved:c,value:y}of o)y.copy(c);r=!1}function d(c,y,f,u){let g=c.boss.impact,s=g&&g.age<.24&&!c.grab?(g.strength??0)*(1-R((g.age-.04)/.2)):0,p=bo(c);if(!p&&!s)return;let{attack:m,predator:x,battle:h}=c,w=h.clock,z=p?Ri(c):0,v=G(f-y.gaze,-.48,.48),M=m?R(m.elapsed/.14):1-R((x?.sinceStrike??1)/.28);for(let{saved:A,value:k}of o)A.copy(k);r=!0,p&&f0(l,c,z,u);let P=.24*M+.14*y.crouch+.26*z,S=Math.max(.49*M,.36*y.crouch,.52*y.brake,.57*z),F=il(w);for(let{side:A,ear:k,eye:b,upper:W,lower:_,cheek:I,closedUpper:j,closedLower:V}of i){let C=(w+(A>0?.17:1.24))%(A>0?3.15:4.7),q=Math.sin(Math.PI*G(C/.18))**2*(1-z),T=s*(1+.24*A*(g?.side??0));k.rotation.x+=P+.18*q+.46*T,k.rotation.z+=A*(.6*P-.11*q)-y.gaze*.18,b.position.x+=.027*v,b.position.z+=y.pitch*.029;let $=Math.max(F,R((T-.26)/.62));W.position.z=ie(Math.min(j,W.position.z+.025*S),j,$),_.position.z=ie(Math.max(V,_.position.z-.013*S),V,$);let O=R(1-(_.position.z-W.position.z)/.024);O>0&&(b.scale.z*=1-O*.999,e&&b.translateZ(.098*O)),I.rotation.y+=A*(.13*M+.095*z-.083*y.rush+.013*u)}}return{update:d,restore:n}}function nl(t,e){let o=rl(t,e),a={};function l(){for(let n of["gaze","pitch","breath","crouch","drive","brake","rush","brace","reach","twist"])a[n]=0}l();function i(n,d,c){if(!bo(d))return l(),o.update(d,a,0,0),a;let{boss:y,player:f,hunt:u,attack:g}=d,{mode:s,effort:p,accel:m}=u,x=1-Math.exp(-n*10.8),h=s==="stalk"?1:s==="circle"?.72:s==="watch"?.49:s==="chase"?.46:0;if(g?.retaliation){let T=g.kind==="bite",$=R((g.elapsed-g.wind+(T?.19:.13))/.14),O=ie(T?.77:1,T?.09:.31,$);a.crouch=ie(a.crouch,O,1-Math.exp(-n*26))}else a.crouch=ie(a.crouch,h,1-Math.exp(-n*6.8));a.drive=ie(a.drive,G(m/5.2),x),a.brake=ie(a.brake,G(-m/7),x);let w=g?.kind==="rush"?1:0;a.rush=ie(a.rush,w,x);let z=g??u.last,v=z&&(g?g.elapsed-g.wind:u.sinceStrike+z.active),M=z?.damaged&&v>=0?R(v/.08)*(1-R((v-.08)/.39)):0,P=z&&!z.damaged&&v>0?R(v/.21)*(1-R((v-.21)/.38)):0,S=z?.kind==="swipe"?z.side:0,F=z?.side??1,A=1-Math.exp(-n*24);a.brace=ie(a.brace,M,A),a.reach=ie(a.reach,P,A),a.twist=S*a.reach*.17+F*a.brace*.11;let k=g?R((v+.28)/.2):1-R((u.sinceStrike??1)/.19),b=Wt(f,y),W=Math.atan2(Math.sin(c)*b,Math.max(.86,Math.cos(c)*b-1.48)),_=Math.abs(c)>2.62?Math.sign(a.gaze||c)*.87:W,I=1-k*(g?.kind==="bite"?.91:.59),j=G(_*.94,-.94,.94)*I;a.gaze+=G((j-a.gaze)*(1-Math.exp(-n*17.8)),-8.6*n,8.6*n);let V=Math.atan2(y.y+.82-.37*a.crouch-f.y,Math.max(1.15,b-1.8));a.pitch=ie(a.pitch,G(V-.047,-.2,.3)*(1-k),x);let C=y.gait.breath??0,q=Math.sin(C)+.16*Math.sin(C*2-.7);return a.breath=(.016+.027*p)*q*(1-.72*k),o.update(d,a,G(_,-1.25,1.25),q),a}function r(n,d,c,y,f){a.gaze=c,a.pitch=f;let u=Math.exp(-n*15);a.crouch*=u,a.drive*=u,a.brake*=u,a.rush*=u,o.update(d,a,y,Math.sin(d.battle.clock*2.91))}return{update:i,track:r,reset:l,restore:o.restore}}var ll={HL:0,FL:.24,HR:.5,FR:.74},sl=new Set(["idle","run","walk","roar"]),cl=new Set(["defeat","tumble","lock04"]),dl=new Set(["pounce","hunt-pounce","bank-shot","overrun","compass-rose","black-noon","the-long-jump"]),pl=[0,.02,.08,.177,.27,.39,.59,.82,.865],fl=[.865,.84,.74,.59,.48,.37,.315,.27,.21,.153,.1,.055,.021,.005,0],He=(t,e,o,a)=>R((t-e)/(o-e))*(1-R((t-o)/(a-o)));function ri(t,e){let o=G(e,0,t.length-1),a=Math.floor(o);return ie(t[a],t[a+1]??t[a],o-a)}function hl(t,e,o,a){let{motion:l,motionTime:i,gait:r,recovery:n}=t;if(e?.running&&(l="run"),l==="run"||l==="walk"){let d=a.get(l).getClip().duration;i=r.phase%1*d}else if(l==="leap"&&!e){let d=o===3?1.27:.95;i=i<.57?i/.57*16/24:(16+17*G((i-.57)/d))/24+Math.max(0,i-.57-d)}else if(n&&l!=="defeat"&&l!=="roar"){let d=a.get(l).getClip().duration,c=G(n.time/n.duration);if(l==="tumble")i=n.time<.39?n.time:n.time<1.86?ie(.39,2.65,(n.time-.39)/1.47):ie(2.65,d,G((n.time-1.86)/.74));else{let y=Math.min(n.clipTime,d),f=Math.min((d-y)*1.29,Math.max(.14,n.duration-.045));i=ie(y,d,G(n.time/Math.max(.001,f))),(i>=d-.075||c>.94)&&c>.15&&(l="idle",i=n.time)}}return{motion:l,time:i}}function ni(t,e,o,a){let{front:l,side:i,seat:r,id:n,origin:d}=t,c=e.lead<0?.5:0,y=rr(l,i===(e.lead??1)),f=(e.phase+c*a+1-ie(ll[n],y,a))%1,u=ie(.59,.233,a),g=G((f-u)/(1-u)),s=R(g),p=Math.sin(Math.PI*g)**1.44,m=(u*.5-f+s)/Math.max(.8,e.step),x=a*p*Math.sin((g-.5)*Math.PI),h=m*e.forward+x*(l?.44:.55),w=e.turning*m,z=i*(l?.409:.389)+e.side*m,v=z*Math.cos(w)+d*Math.sin(w)+p*i*.092,M=d*Math.cos(w)-z*Math.sin(w)+G(h,-1.14,1.14);return o.set(v,r+p*(l?.218+.438*a:.178+.371*a),M),{angle:p*(.46+a*.5)*(.58+Math.cos(g*Math.PI)),yaw:w,contact:f<u}}function ul(t){return t<8?-.085*R(t/8):t<16?-.085+.66*((t-8)/8)**2:t<33?ie(.575,-.66,(t-16)/17):-.66*(1-G((t-33)/8))**2}function ml(t,e,o=!1){let a=X0(t),l=o?null:g0(a.spine,t.getObjectByName("Jaw")),i=N0(t),r=el(t,e),n=nl(t,o),d=ol(a.legs),[c,y,f,u,g]=a.spine,s=new L,p=new L,m=new L,x=new L,h=new L,w=new L,z=new L,v=!1,M=new L,P=0,S=0;function F(){l?.restore(),n.restore(),r.restore(),i.restore(),v&&a.restore(),v=!1}function A(){F(),n.reset(),d.reset(),r.reset(),i.reset(),P=S=0;for(let W of a.legs)W.grounded=!1,W.previousStep=null}function k(W,_,I,j){let V=Math.cos(_.yaw),C=Math.sin(_.yaw);if(!I||j<.18){W.grounded=!1;return}W.grounded||(W.anchor.set(_.x+V*s.x+C*s.z,W.seat,_.z-C*s.x+V*s.z),W.grounded=!0);let q=W.anchor.x-_.x,T=W.anchor.z-_.z;m.set(V*q-C*T,W.seat,C*q+V*T);let $=m.distanceTo(s),O=R((j-.18)/.59)*(1-R(($-.18)/.57));s.lerp(m,O)}function b(W,_,I){let{boss:j,attack:V,player:C,path:q}=_,{gait:T,recovery:$}=j,O=cl.has(j.motion)||j.motion==="lock12",Z=_.battle.clock,Y=_.hunt&&_.phase==="fight"&&!$?.interrupted,E=U0(j,V,q),D=E==null?0:Math.sin(Math.PI*G(E)),H=Y?_.hunt.last:null,B=V?V.elapsed-V.wind:H?H.active+_.hunt.sinceStrike:$?.time??0,U=V?.key??H?.key??$?.move,ee=dl.has(U)&&!$?.interrupted,oe=U==="gold-claw"||U==="hunt-swipe",ae=Y&&V?.kind==="pounce"?He(B+V.airTime,-.34,-.16,0):V?He(B,Y?-Math.min(.73,V.wind):-.73,-.29,-.076):0,X=V||H||$&&!$.interrupted?He(B,-.165,.045,.33):0,N=ee?He(B,-.016,.116,.418):0,te=ee?He(B,.07,.247,.55):0,Q=Y&&(U==="pounce"||U==="hunt-pounce"),K=Q&&V?He(V.elapsed/V.lockAt,.21,.57,.84):0,J=Q?He(B,-.033,.116,.33):0,le=T.weight*(1-.79*Math.max(K,J)),re=le*T.gallop,ce=le-re,ge=(T.phase+(T.lead<0?.5*T.gallop:0))*ne,Pe=Math.cos(ge-.38*ne),Le=Math.sin(ge+.13),ze=Math.cos(ge-.14*ne),ue=Math.cos(ge-.65*ne),me=ce*Math.sin(ge*2-.43),ye=T.lean,Fe=Ge(j.yaw,zi(j,C)),Qe=sl.has(I.motion)&&!V;a.sample();let je=d.update(W,_,E),pe=Y?n.update(W,_,Fe):null,ya=_.integrated&&_.phase==="fight"&&!O&&!$?.interrupted,dt=1-Math.exp(-W*11);if(pe)P=pe.gaze,S=pe.pitch;else if(ya){let _e=C.x-j.x,Be=C.z-j.z,de=Math.max(.61,_e*Math.sin(j.yaw)+Be*Math.cos(j.yaw)-g.raw.z),vt=_e*Math.cos(j.yaw)-Be*Math.sin(j.yaw)-g.raw.x;M.set(0,1,0).applyQuaternion(g.orientation);let va=Math.atan2(M.x,M.z),Ta=Math.abs(Fe)>2.62?Math.sign(P||Fe)*.68:Math.atan2(vt,de),Kt=G(Ge(va,Ta),-.96,.96),St=V?.flight?.48:1-.32*X;P=ie(P,Kt*St,dt);let qt=Math.atan2(j.y+g.raw.y-C.y-1.36,Math.hypot(de,vt));S=ie(S,G(qt-.14,-.24,.24)*St,dt),n.track(W,_,P,Kt,S)}else P=ie(P,G(Fe,-.88,.88)*(Qe?.74:.52),dt),S*=1-dt,j.impact?.age<.24&&_.phase==="fight"&&n.track(W,_,P,P,S);let Va=pe?pe.breath:Math.sin(Z*2.91)*.018;if(v=!0,!O){let _e=.077*re*Pe,Be=Qe?R(T.weight)*.072:0,de=ce*.071*Math.sin(ge+.64),vt=ae*.108-X*.135+N*.086,va=(V?.side??1)*ae,Ta=-Pe*re*.102,Kt=re*(.181*Pe-.026);x.set(-ye*.072-de*.76,-.082*re*ze-.038*me-.081*ae-.102*te-Be*.45,-Kt+.047*X-.046*ae),h.set(ye*.131+de-.042*va,-.122*re*ue+.037*me-.049*ae-.074*X-.09*N+Va-Be,Kt-vt+.083*D),pe&&(x.y-=.169*pe.crouch+.13*pe.drive+.095*pe.brake,x.z+=.1*pe.brake-.048*pe.drive,h.y+=.285*K+.36*J,oe&&(h.y+=.226*He(B,-.09,.11,.36)),(U==="vice"||U==="hunt-bite")&&(h.y+=.094*He(B,-.13,0,.17)),h.y-=.271*pe.crouch+.123*pe.brake+.24*pe.rush+.059*pe.reach,h.z+=.063*pe.crouch+.097*pe.drive+.127*pe.reach-.138*pe.brace,h.x-=pe.twist*.54),x.x+=je.bank*.17+je.side*.075,x.z-=.067*je.beat,x.y-=je.weight*.115+.094*je.beat,h.x+=.046*je.bank-.105*je.side,h.z+=je.weight*.08,h.y-=je.weight*.126+.063*je.beat;let St=!Y&&E!=null?L0(V,E,x,h):0,qt=j.recoil,Ji=qt?Math.sin(Math.PI*Math.sqrt(G(qt.age/qt.duration)))*qt.strength:0,ea=_.integrated&&!(o&&j.impact)?Math.max(Ji,.33*j.flash):0;h.z-=Math.cos(Fe)*.158*ea,h.x-=Math.sin(Fe)*.158*ea,h.y-=.069*ea,c.offset(x.x,x.y,x.z,-_e-.046*ae+.055*te+St*.64,-ye*.13-.051*Le*re-je.bank*.175,.06*ye+.039*ce*Math.sin(ge)),y.offset(ie(x.x,h.x,.32),ie(x.y,h.y,.32)+Ta,ie(x.z,h.z,.32),-.023*re*Pe+St,ye*.053,-.04*ye),f.offset(h.x,h.y,h.z,_e+.045*ae+.095*N+St-.108*ea,P*.24+.07*ye-(pe?.twist??0),-.163*ye-.061*ce*Math.sin(ge)-.041*va+je.side*.088);let So=.061*re*ue+.036*X+.046*N+.59*St-.14*ea,Po=.45*re*h.y,Fo=pe?.145*pe.crouch+.144*pe.rush+.063*pe.drive-.207*K-.11*J:0;u.offset(h.x+P*.11,h.y-Po-.055*re-Fo*.5,h.z+.041*re,So,P*.51,-ye*.081),g.offset(h.x+P*.26,h.y-Po*1.66-.136*re-.049*ae-.061*N+.032*D-Fo,h.z+.078*re-.06*P*P,So-.033*D+.038*ae+S,P-(pe?.twist??0),-.063*ye),_.grab?.grip&&l?.pose(_.grab);for(let xe of a.legs){let{front:pt,side:wa,seat:Vt,paw:_o}=xe,Ki=pt?h:x;if(p.copy(Ki),Y){let Re=nr(xe,s,_),Ft=_.grab?.grip;Ft&&(s.y=ie(s.y,Vt,Ft),Re.angle*=1-Ft),k(xe,j,(Re.contact||Ft)&&s.y<Vt+.028,1),d.step(xe,j,s,Re),xe.previousStep??={goal:new L,angle:0,yaw:0},xe.previousStep.goal.copy(s),xe.previousStep.angle=Re.angle,xe.previousStep.yaw=Re.yaw,xe.solve(s,1,Re.angle,Re.yaw,re>.2||V?.flight,p);continue}s.copy(_o.raw);let er=pt&&(oe&&wa>0||U==="furrows"),tr=R((s.y-Vt-.03)/.25),ta=er?T.weight*(1-tr):T.weight,wt=ni(xe,T,w,0),Ra=ni(xe,T,z,1);s.lerp(w.lerp(z,T.gallop),ta);let xt=ie(wt.angle,Ra.angle,T.gallop),Pt=ie(wt.yaw,Ra.yaw,T.gallop),Ao=T.gallop>.5?Ra.contact:wt.contact,at=ta,Tt=E!=null?$0(xe,V,E,s,p,c):O0(xe,V,s,ta);if(Tt&&(at=ie(at,1,Tt.weight),xt=ie(xt,Tt.angle,Tt.weight),Pt=ie(Pt,Tt.yaw,Tt.weight),Ao=!1),!_.hunt&&oe&&pt&&wa===1&&(s.z+=X*.135,s.x-=X*.106),!_.hunt&&oe&&!(pt&&wa===1)){let Re=pt?-.14:wa>0?.056:.155,Ft=G((B+.34-Re)/.39),Ua=Math.sin(Ft*Math.PI);s.y+=Ua*.23,s.z+=.32*Math.sin(ne*(Ft-.5)),at=Math.max(at,Ua),xt=.42*Ua}if(U==="overrun"&&V&&B>=0){let Re=R((B-(pt?.015:.16))/(pt?.198:.22));s.z+=(pt?.13:-.157)*Math.sin(Math.PI*Re),pt||(s.y+=.123*Math.sin(Math.PI*Re)**2)}let ar=Ao&&ta>.18&&s.y<Vt+.051;if(k(xe,j,ar,ta),j.y<.2&&s.y<Vt-.002&&(s.y=Vt),at<.001&&!je.weight&&s.distanceToSquared(_o.raw)<1e-6&&p.lengthSq()<1e-5)continue;let Rt=xe.previousStep?1-R((V?.elapsed??$?.time??_.endAge)/.16):0;if(Rt>0?(s.lerp(xe.previousStep.goal,Rt),at=ie(at,1,Rt),xt=ie(xt,xe.previousStep.angle,Rt),Pt=ie(Pt,xe.previousStep.yaw,Rt)):xe.previousStep=null,je.weight){wt.angle=xt,wt.yaw=Pt;let Re=d.step(xe,j,s,wt);at=ie(at,1,Re),xt=wt.angle,Pt=wt.yaw}xe.solve(s,at,xt,Pt,re>.2&&!Rt,p)}}if((!Y&&I.motion==="pounce"||I.motion==="leap"&&!V)&&(a.base.node.position.z+=ul(I.time*24)),I.motion==="tumble"){let _e=I.time*24,Be=_e<64?ri(pl,_e):ri(fl,_e-64);a.base.node.position.y+=Be+.095*He(_e,6.6,8.4,12.8)+.035*He(_e,64,68,72)}if($?.drop){let _e=G(Math.sqrt(2*$.drop/22),.16,.52),Be=1-G($.time/_e)**2;a.base.node.position.y+=$.drop*Be}t.updateMatrixWorld(!0),r.update(W,_),i.update(W,_)}return{restore:F,reset:A,update:b,maul:l}}var Qa=new Set(["idle","walk","run"]);function gl(t,e){let o=new Map;for(let a of["claw","pounce","lock02"]){let l=e.get(a).getClip(),i=l.tracks.filter(r=>!r.name.startsWith("Lock_"));o.set(a,t.clipAction(new qr(a,l.duration,i)))}return o.set("clawRight",t.clipAction(li(o.get("claw").getClip()))),o.set("counteredRight",t.clipAction(li(e.get("countered").getClip()))),o}function li(t){let e=t.clone();for(let o of e.tracks){if(/^(Silk|Thread|Tail)_/.test(o.name))continue;o.name=o.name.replace(/(_[FH]?)([LR])\./,(l,i,r)=>i+(r==="L"?"R.":"L."));let a=o.values;if(o.name.endsWith(".position"))for(let l=0;l<a.length;l+=3)a[l]*=-1;else if(o.name.endsWith(".quaternion"))for(let l=0;l<a.length;l+=4)a[l+1]*=-1,a[l+2]*=-1}return e}function yl(){let t=new Uint8Array(65536);for(let a=0;a<16384;a++){let l=(a%128+.5)/128-.5,i=(Math.floor(a/128)+.5)/128-.5,r=Math.hypot(l,i)*.51,n=Math.atan2(i,l),d=.7+.18*Math.cos(n*7)+.12*Math.cos(n*23),c=Math.exp(-(((r-.114)/.006)**2)),y=Math.exp(-Math.max(0,r-.114)*33)*d,f=Ae.smoothstep(r,.104,.113);t.set([255,90+125*c,12+97*c,Math.min(255,(255*c+127*y)*f)],a*4)}let e=new fa(t,128,128);e.magFilter=ha,e.minFilter=Wa,e.generateMipmaps=!0,e.needsUpdate=!0;let o=new Vr(new Tr({map:e,transparent:!0,blending:zt,depthWrite:!1,color:new he(2.65,2.34,1.67)}));return o.scale.setScalar(.51),o}async function vl(t=new fr,e=!1){let[{scene:o,animations:a},l]=await Promise.all([to("app/bosses/lion/lion",t),e?to("app/bosses/lion/base",t):null]),i=o.getObjectByName("Eclipse"),r;o.traverse(k=>{if(k.isSkinnedMesh&&(k.frustumCulled=!1,k.castShadow=k.receiveShadow=!0,k.material.name==="Sable"?(k.material.color.setRGB(1.74,1.81,2.03),k.material.roughness=.52,k.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
          float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
          vec3 sheen = mix(vec3(.029,.045,.086),vec3(.238,.112,.043),smoothstep(-.6,.83,normal.y-normal.x*.64));
          outgoingLight += sheen * edge + vec3(.004,.003,.004);
          #include <opaque_fragment>
        `)}):(k.material.name==="Gold"||k.material.name==="Silk")&&(k.material.name==="Silk"&&(r=k),k.material.color.multiplyScalar(1.26),k.material.emissive.setRGB(.098,.041,.004)),k.material.name==="Eclipse"||k.material.name==="Eye")){let b=k.material.name==="Eye",W=b?new he(2.2,1.9,1.6):new he(591114);k.material.dispose(),k.material=new gt({name:k.material.name,color:W,vertexColors:b,side:Ie})}});let n=yl();i.add(n);let d=l&&V0(o,l),c=ml(o,a,!!d),y=d?.grip??c.maul.grip,f=a.find(k=>k.name==="lock10");f.tracks=f.tracks.filter(k=>k.name!=="Root.quaternion");let u=new go(o),g=new Map(a.map(k=>[k.name,u.clipAction(k)])),s=gl(u,g),p=Array.from({length:48},(k,b)=>o.getObjectByName("Lock_"+String(b+1).padStart(2,"0"))),m=new Map,x,h,w,z,v;function M(k){let b=p[k-1];!b||m.has(b)||(m.set(b,b.scale.clone()),b.scale.setScalar(1e-4))}function P(){for(let[k,b]of m)k.scale.copy(b)}function S(){d?.reset(),c.reset(),P(),m.clear(),u.stopAllAction(),h=x=void 0,n.material.rotation=0,F(0)}function F(k,b="idle",W,_){if(r.visible=!_?.profile||m.size<p.length,d&&(_?.phase==="victory"||b==="defeat")){v=_?.phase==="victory"?Math.max(_.endAge,W??0):W??v+k,d.collapse(v,_);return}v=0,d?.restore(),c.restore(),P();let I=d&&xo(_)?{motion:"idle",time:_.boss.motionTime}:_?hl(_.boss,_.attack,_.path,g):{motion:b,time:W};b=I.motion,W=I.time;let j=_?.hunt&&(_.attack??_.hunt.last),V=j?.side<0&&(b==="claw"||b==="countered"),C=j&&s.get(V?b+"Right":b)||g.get(b)||g.get("idle");x!==C&&(h?.stop(),h=x,x=C.reset().setEffectiveWeight(1).play(),x.paused=!0,w=h?0:1,z=0);let q=x.getClip().duration;if(z=Math.max(0,W??z+k),x.time=Qa.has(x.getClip().name)?z%q:Math.min(z,q),h){let T=h.getClip();h.time=Qa.has(T.name)?(h.time+k)%T.duration:Math.min(h.time+k,T.duration);let $=b==="idle"?.26:b==="tumble"?.1:Qa.has(T.name)?.166:.154;w=Math.min(1,w+k/$);let O=Ae.smoothstep(w,0,1);h.setEffectiveWeight(1-O),x.setEffectiveWeight(O),w===1&&(h.stop(),h=void 0)}u.update(0);for(let[T,$]of m)$.copy(T.scale),T.scale.setScalar(1e-4);_&&c.update(k,_,I),d?.update(k,_,b,z),d||(_||o.updateMatrixWorld(!0),c.maul.track()),n.material.rotation+=k*.38}function A(){d?.dispose(),c.reset(),u.stopAllAction(),u.uncacheRoot(o),o.traverse(k=>{k.isSkinnedMesh&&(k.geometry.dispose(),k.material.dispose(),k.skeleton.dispose())}),n.material.map.dispose(),n.material.dispose()}return F(0),{root:o,orb:i,grip:y,update:F,spend:M,reset:S,dispose:A,runClip:g.get("run").getClip()}}function wl(t){let e=t?.shade;return e?{heat:Ae.smoothstep(t.elapsed-t.wind,-.45,.06),reaches:o=>!ca(e,o)&&!ca(t.cover,o)}:null}var Oi=t=>!!((t?.key==="totality"||t?.flood)&&t.resolved);function xl(t,e){if(t.profile&&t.phase==="exposed")return .62;let{attack:o}=t;if(o?.key==="black-noon"||o?.key==="duskfall")return .93;if(Oi(o))return .52;let a=t.phase==="fight"&&(!t.hunt||t.integrated)?.19:0;return Math.max(a+e*.6,o?.resolved&&d0(o)?.54:0)}var Yi=Kr,Ia=144,si=64,bl=({radius:t})=>Yi+`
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
    float index=mod(float(gl_InstanceID),${Ia}.);
    vec4 rnd=seed(index+state.y*11.+bounds.w*37.);
    bool arc=bounds.z>0.;
    float lengthEdge=arc?2.*bounds.x*bounds.z:2.*bounds.y;
    float amount=ceil(clamp(lengthEdge*4.5,27.,${Ia}.));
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
    if(dot(ground,ground)>${(t+.6)**2}){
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
`,Ml=`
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
`;function kl(t,e){let o=new Jt,a=new Me(2,2);o.setIndex(a.index),o.setAttribute("position",a.attributes.position);function l(m){let x=new ga(new Float32Array(si*4),4,!1,Ia);return o.setAttribute(m,x.setUsage(ct)),x}let i=l("origin"),r=l("bounds"),n=l("state"),d=new ve(o,new we({uniforms:{arenaRadius:{value:e.radius}},vertexShader:bl(e),fragmentShader:Ml,transparent:!0,blending:zt,depthWrite:!1,side:Ie,forceSinglePass:!0}));d.name="Lion · fire showers",d.frustumCulled=!1,d.visible=!1,d.renderOrder=6,t.add(d);let c,y=0,f=0,u=0,g=new Set,s=[];function p(m,x,h,w,z,v){if(f>=si)return;let{x:M,z:P,yaw:S=0}=m;i.setXYZW(f,M,P,Math.sin(S),Math.cos(S)),m.shape==="arc"?r.setXYZW(f,m.outer,m.inner??0,m.arc??Math.PI,v):r.setXYZW(f,m.width,m.length,0,v),n.setXYZW(f,x,h,w,z),f++}return{begin(m,x){x<y&&(s.length=0),(x<y||c!==m)&&g.clear(),c=m,y=x,u=f=0},add(m,x,h){let w=x===1?.29:Math.min(1.37,.51+h*.27);p(m,x,c.id,c.elapsed,-Math.min(2.4,h),u),m.active&&!g.has(u)&&(g.add(u),s.push({zone:{...m},kind:x,id:c.id,born:y,power:w,edge:u})),u++},flush(){for(;s.length&&y-s[0].born>.89;)s.shift();for(let m of s)p(m.zone,m.kind,m.id,y-m.born,m.power,m.edge);d.visible=f>0,o.instanceCount=f*Ia,f&&(i.needsUpdate=r.needsUpdate=n.needsUpdate=!0)}}}var zl=en,Te=`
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
`,Xi=`
  const vec3 mint=vec3(.052,1.25,.39);
  float inward(float edge,float travel){
    float wing=abs(fract(travel*.62)-.5);
    return wisp(edge+.51-1.84*wing,.059)*(1.-smoothstep(.155,.2,wing));
  }
`,Zi=Te+Yi+`
  uniform float moveId, progress, seconds, release;
  varying vec2 local;
  varying vec2 floorPoint;
  varying vec4 shape;
  varying vec4 phase;

  vec3 tint() { return flame(phase.x,moveId); }
  vec3 peak() { return core(phase.x,moveId); }
`,Sl=({radius:t})=>Zi+Xi+`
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
    if(dot(floorPoint,floorPoint)>${(t+.024)**2}) discard;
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
`,Pl=({radius:t})=>Zi+`
  void main() {
    if(dot(floorPoint,floorPoint)>${(t+.024)**2}) discard;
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
`;function ci(t,e,o,a){let l=a?64:32,i=new Jt,r=new Me(2,2,a?112:1,a?8:1);i.setIndex(r.index);for(let y of["position","uv"])i.setAttribute(y,r.attributes[y]);let n=["origin","bounds","state"].map(y=>{let f=new ga(new Float32Array(l*4),4);return f.setUsage(ct),i.setAttribute(y,f),f}),d=new ve(i,new we({uniforms:o,defines:a?{WALL:1}:{},vertexShader:zl,fragmentShader:a?Pl(e):Sl(e),transparent:!0,side:Ie,depthWrite:!1,forceSinglePass:!0}));d.name=a?"Lion · moving edges":"Lion · threat outlines",d.renderOrder=a?5:3,d.frustumCulled=!1,t.add(d);let c=0;return{add(y,f,u=0,g=0){let{x:s,z:p,yaw:m=0,active:x=!1}=y;n[0].setXYZW(c,s,p,Math.sin(m),Math.cos(m)),y.shape==="arc"?n[1].setXYZW(c,y.outer,y.inner??0,y.arc??Math.PI,0):n[1].setXYZW(c,y.width,y.length,0,g),n[2].setXYZW(c,f,Number(x),u,0),c++},flush(){if(i.instanceCount=c,d.visible=c>0,c)for(let y of n)y.needsUpdate=!0;c=0}}}var di={high:0,low:1,gold:2,safe:3,guide:4},Fl=new Map([["snare",.89],["thunderhead",2.8],["molt",2.1],["red-wind",2.82],["shadow-bite",1.63],["meridian",4.6],["compass-rose",3.3],["needles-eye",2.1],["halo",2.6],["scissors",4.22],["glass-house",3.57],["pinwheel",2.7],["last-breath",2.47]]);function Ei({radius:t},e,o){if(e.sunMarks)for(let l of e.sunMarks){let i=lr(l,e.elapsed);i&&o(i)}if(e.zones){if(e.key==="fault-line"){let l=0;for(;l<e.zones.length;){let i=e.zones[l],r=l+1;for(;r<e.zones.length&&e.zones[r].active===i.active;)r++;let{x:n,z:d,yaw:c,width:y,kind:f,shape:u,active:g}=i;o({x:n,z:d,yaw:c,width:y,kind:f,shape:u,active:g,length:i.length*(r-l)}),l=r}return}for(let l of e.zones)l.kind!=="flood"&&o(l);return}let a=e.resolved;if(e.track){if(o({...e.track,shape:"strip",width:e.reach,kind:"high",active:a}),e.key==="black-noon"&&!a){let{x:l,z:i,yaw:r}=e.track,n=e.wave??-4;o({x:l+Math.sin(r)*n-Math.cos(r)*t*2,z:i+Math.cos(r)*n+Math.sin(r)*t*2,yaw:r+Math.PI/2,length:t*4,width:ho.width/2,shape:"strip",kind:"low",active:e.elapsed>=.81})}}else o({...e.key==="pounce"||e.key==="hunt-pounce"?e.target:e.origin,yaw:e.direction,shape:"arc",outer:e.reach,arc:e.arc??Math.PI,kind:e.key==="gold-claw"||e.key==="hunt-swipe"?"gold":e.key==="tail-scythe"?"low":"high",active:a})}function _l(t,e){let o={arenaRadius:{value:e.radius},progress:{value:0},seconds:{value:0},moveId:{value:0},release:{value:0},marble:{value:e.paving(t)?.map??null}},a=ci(t,e,o,!1),l=ci(t,e,o,!0),i=kl(t,e),r=[],n=[],d=[],c=[],y=[r,n,d,c],f;function u(g){let{key:s}=f,p=di[g.kind],m=g.kind==="low";if(g.kind==="safe"?c.push(g):g.active?(m?n:d).push(g):m||g.kind==="guide"?a.add(g,p):r.push(g),p>=3||s==="scissors"&&g.shape==="arc")return;let x=g.shape==="arc",h=Fl.get(s),w=Math.max(1.48,h??0),z=g.active?1:.19+.81*o.progress.value,v=m?s==="tail-scythe"?.38:ho.height:Math.max(1.08,w*z);i.add(g,p,v),!(s==="fracture"&&!g.active&&!m)&&(x||h||m?(l.add(g,p,v),s==="halo"&&l.add({...g,outer:g.inner},p,v)):(l.add(g,p,v,-g.width),l.add(g,p,v,g.width)))}return(g,s)=>{if(i.begin(g,s),g&&!g.shade){o.progress.value=G(g.elapsed/g.wind),o.seconds.value=s,o.release.value=Math.max(0,g.elapsed-g.wind),o.moveId.value=g.id,f=g,Ei(e,g,u);for(let p of y){for(let m of p)a.add(m,di[m.kind]);p.length=0}}a.flush(),l.flush(),i.flush()}}var lo=111,Ni=69,Al=new Set(["red-wind","black-marble","false-moon","orbit","black-rain","shadow-bite","high-water","moving-shelter","glass-house","duskfall","last-breath","fracture"]),qa=new Set(["pounce","hunt-pounce","bank-shot","overrun","burrow","compass-rose","black-noon","the-long-jump"]),jl=new he(1,.245,.026),Il=new he(.427,.079,1),Wl=new he(.058,.65,1),Cl=new he(1,.054,.093),ql=new Set(["tail-scythe","black-noon","compass-rose"]),Vl=new Set(["snare","sundial","skewer","stone-skip","fault-line","broadside","scissors","the-long-jump","glass-house","gutter","sun-dog","duskfall","pinwheel","tax-of-light","last-breath","fracture"]);function so(t){return ql.has(t)?Wl:Al.has(t)?Il:Vl.has(t)?Cl:jl}var Tl=new Set(["black-rain","duskfall","sunspots","totality","moving-shelter"]),Rl=new Set(["tail-scythe","sundial","orbit","halo","pinwheel","false-moon","compass-rose"]);function Ul(t){return Vi(t)?3:Tl.has(t.key)?2:Rl.has(t.key)?1:0}function Gi(t,e){return t.track?.yaw??t.direction??e.yaw??0}var Ll=tn,$l=Te+`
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
  }`;function Ol(t,e){let o=new Me(2,2,46,1),a=new Jt;a.setIndex(o.index),a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv),a.instanceCount=18;let l=new we({uniforms:e,vertexShader:Ll,fragmentShader:$l,transparent:!0,depthWrite:!1,side:Ie,forceSinglePass:!0,toneMapped:!1}),i=new ve(a,l);return i.name="Solar prominences",i.frustumCulled=!1,i.renderOrder=5,t.add(i),i}function Yl(t,e){let o=new we({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Te+`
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
      }`}),a=new ve(new Me(2,2),o);return a.name="Crown eclipse",a.renderOrder=6,t.add(a),a}function Xl(t,e){let o={gesture:{value:0},seconds:{value:0},force:{value:0},outflow:{value:0},spin:{value:0},span:{value:0},scatter:{value:0},shoulder:{value:new L},crest:{value:new L},forward:{value:new L},hue:{value:new he}},a=Ol(t,o),l=Yl(t,o),i=new he(.27,.099,.011),r=new yo(16754762,0,8,2),n=e.root.getObjectByName("Chest"),d=e.root.getObjectsByProperty("isSkinnedMesh",!0).filter(y=>["Inlay","Gold","Silk"].includes(y.material.name)).map(y=>({material:y.material,base:y.material.emissive.clone(),power:y.material.name==="Silk"?2.6:y.material.name==="Inlay"?1.36:.23})),c=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;return t.add(r),(y,f)=>{let u=y.hunt&&!y.integrated?null:y.attack,g=u?G(u.elapsed/u.wind):0,s=u?R((u.elapsed-u.wind)/(u.caught?.18:.45)):0,p=u&&c0(u),m=p?1:u&&qa.has(u.key)?.85:.54,x=(.23+.77*R(g*1.22))*R((u?.elapsed??0)/.16)*(1-s)*m*(c?.64:1);a.visible=x>.015,l.visible=a.visible&&e.orb.visible;for(let{material:w,base:z,power:v}of d)w.emissive.copy(z),u&&w.emissive.copy(so(u.key)).multiplyScalar(x*v).add(z),y.profile&&w.name==="Silk"&&w.emissive.add(i);if(r.intensity=0,y.profile&&y.phase==="exposed")return r.position.set(y.sun.x,.94,y.sun.z),r.color.setHex(16757829),r.intensity=c?4:4+.45*Math.sin(4*y.time),0;if(!a.visible)return 0;let h=o;return h.seconds.value=y.time,h.force.value=x,h.outflow.value=s,h.span.value=(p?3.12:1.75)*(.38+.69*x+s*.57),h.scatter.value=p?1:0,h.gesture.value=Ul(u),h.spin.value=u.id%5*.14-.21+g*.23,h.forward.value.set(Math.sin(y.boss.yaw),0,Math.cos(y.boss.yaw)),h.hue.value.copy(so(u.key)),h.shoulder.value.setFromMatrixPosition(n.matrixWorld),h.crest.value.setFromMatrixPosition(e.orb.matrixWorld),l.position.copy(h.crest.value),l.quaternion.copy(f.quaternion),l.scale.setScalar(.84+.89*x+.8*s),r.position.copy(h.crest.value).addScaledVector(h.forward.value,-.72),r.position.y+=.67,r.color.copy(h.hue.value),r.intensity=x*x*(p?33:16),x}}var Zl=an,El=Te+`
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
  }`;function Nl(t,e,o){let a=o?64:192,l=new Me(2,2),i=new Jt;i.setIndex(l.index),i.setAttribute("position",l.attributes.position);let r=["blast","tint","fan"].map(u=>{let g=new ga(new Float32Array(e*4),4,!1,a);return i.setAttribute(u,g.setUsage(ct)),g}),[n,d,c]=r,y=new we({defines:{BURST_COUNT:a+".0"},vertexShader:Zl,fragmentShader:El,transparent:!0,depthWrite:!1,toneMapped:!1}),f=new ve(i,y);return f.frustumCulled=!1,f.name="Solar ejecta",f.visible=!1,f.renderOrder=6,t.add(f),u=>{let g=0;for(let s of u)s.age>=1.24||s.age<0||(n.setXYZW(g,s.x,s.y,s.z,s.size),d.setXYZW(g,s.hue.r,s.hue.g,s.hue.b,s.vertical),c.setXYZW(g++,s.age,s.yaw,s.seed,s.angle));if(i.instanceCount=g*a,f.visible=g>0,g)for(let s of r)s.needsUpdate=!0}}function yt(t,e,o,a,l){let i=new ua(o,a,l);return i.name=e,i.instanceMatrix.setUsage(ct),i.setColorAt(0,new he),i.instanceColor.setUsage(ct),i.frustumCulled=!1,i.count=0,i.visible=!1,t.add(i),i}function qe(t,e){t.count=e,t.visible=e>0,e&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}var co=14,la=3;function Qi(t,e,o){let a=t(),l=e()*21,i=[],r=[],n=[],d=[];for(let c=0;c<o;c++){let y=(c+.36*e())*ne/o,f=.38+e()*.17,u=Math.sin(y)*f,g=Math.cos(y)*f,s=.84+e()*.12;i.push([u*s,0,g*s]),r.push([u,-.026-e()*.054,g]),n.push([u*(.82+.31*e()),-.11-.34*e(),g*(.84+.25*e())]),d.push([u*.71,-1.55,g*.79])}for(let c=0;c<o;c++){let y=(c+1)%o;a.stone([[0,0,0],i[c],i[y]],.97,l),a.stone([i[c],r[c],r[y],i[y]],.61+e()*.42,l),a.stone([r[c],n[c],r[y]],.39+e()*.23,l),a.stone([r[y],n[c],n[y]],.24+e()*.32,l),a.stone([n[c],d[c],d[y],n[y]],.12+.12*e(),l)}return a.geometry()}function Bi(t,e){let o=e.paving(t)?.clone()??new Ne({vertexColors:!0,roughness:.57});return o.flatShading=!0,o.onBeforeCompile=a=>{let l=`varying vec3 slabPoint, heat;
`;a.vertexShader=l+a.vertexShader.replace("#include <color_vertex>",`
      vColor = vec4(color, 1.);
      slabPoint = position;
      heat = instanceColor;
    `),a.fragmentShader=l+a.fragmentShader.replace("#include <emissivemap_fragment>",`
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
    `)},o}function Gl(t){let e=[];for(let o=0;o<co;o++){let a=(o+t()*.62)*ne/co,l=t()>.4,i=1.57+.72*t(),r=.04+.076*t(),n=a+.54*(t()-.5),d=.56+.45*t();e.push({angle:a,yaw:n,reach:i,delay:r,width:d,variant:o%la,depth:.91+.53*t(),height:(l?.52:.2)+t()*.49,tilt:.32+.49*t(),roll:.47*(t()-.5),speed:.145+t()*.14,settle:.73+.31*t()}),l&&e.push({angle:a+.17,yaw:n+.39,reach:i+.6,delay:r+.04,width:d*.46,variant:(o+1)%la,depth:.48+.23*t(),height:.16+t()*.3,tilt:.44+t()*.28,roll:.72*(t()-.5),speed:.13+t()*.11,settle:.62+t()*.34})}return e}function Ql(t,e,o){let{radius:a,surfaces:l}=e,i=Ve(7127),r=Bi(t,e),n=new Uint16Array(la),d=Array.from({length:la},(u,g)=>{let s=yt(t,"Fractured paving",Qi(l,i,5+g),r,o*Math.ceil(co/la)*2);return s.castShadow=s.receiveShadow=!0,s}),c=Array.from({length:o},()=>Gl(i)),y=new et,f=new he;return function(u){n.fill(0);for(let[g,s]of u.entries())if(!(s.stone!==!0||!(s.age>=0&&s.age<1.42)))for(let p of c[g]){let m=s.age-p.delay;if(m<=0)continue;let x=1-R((s.age-p.settle)/(1.42-p.settle)),h=x*ao(m/p.speed)*(1-.18*R((m-p.speed)/.19)),w=p.angle+s.yaw,z=Math.min(p.height*s.size,1.03-.17*s.size*p.depth*p.tilt),v=z*p.tilt*.56,M=G(p.reach*Math.sqrt(s.size),1.45,3-v),P=Math.sin(w),S=Math.cos(w),F=s.x+P*M,A=s.z+S*M,k=R((m+.04)/.072)*x*(.26+1.17*Math.exp(-3.2*m));if(f.copy(s.hue).multiplyScalar(k),Math.hypot(F,A)>a-v-.61*p.depth*s.size)continue;y.position.set(F+P*v*h,-.045+z*h,A+S*v*h),y.rotation.set(p.tilt*h,p.yaw+s.yaw,p.roll*h,"YXZ"),y.scale.set(p.width*s.size,Math.max(.49,z),p.depth*s.size),y.updateMatrix();let b=d[p.variant],W=n[p.variant]++;b.setMatrixAt(W,y.matrix),b.setColorAt(W,f)}for(let[g,s]of d.entries())qe(s,n[g])}}var Bl=new Set(["thunderhead","molt","fracture"]),Hl=new Set(["fault-line","stone-skip","black-rain","sunspots","duskfall"]),Dl=new Set(["skewer","falling-leaf","false-moon","needles-eye"]),Pa=24;function Jl(t,e){let{innerRing:o,outerRing:a,radius:l}=e,i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,r=Ve(8241),n=Nl(t,Pa,i),d=Ql(t,e,Pa),c=Array.from({length:Pa},()=>({age:10})),y={center:new L,age:2,strength:0},f=new yo(16747317,0,11,2);t.add(f);let u=0,g,s=0;function p(M,P,S,F,A,k,b,W,_=!1,I=0){let j=c[u++%Pa];if(Object.assign(j,{x:M,y:P,z:S,age:-I,size:A*(i?.71:1),hue:so(F),seed:r()*64,vertical:k,yaw:b,angle:W,stone:_}),I||A<.42)return;(y.age>.21||y.strength<A)&&(y.center.set(M,P+.43,S),y.age=0,y.strength=A);let V=96*A*A*(i?.23:1);f.intensity<V&&(f.position.set(M,P+1.16,S),f.color.copy(j.hue),f.intensity=V)}function m(M,P,S,F,A){for(let k=0;k<F;k++){let b=k*ne/F,W=st(P,b,S);Wt(Je,W)>l||p(W.x,.08,W.z,M,.49,.64,b+(A?Math.PI:0),1.19,!1,.056*(k%3))}}function x(M){let P=M.shade;for(let S=0;S<6;S++){let F=S*2.4,A=P.width+F*P.flare+.61;for(let k of[-1,1]){let b=st(P,P.yaw,F,k*A);if(Wt(Je,b)>l||ca(M.cover,b))continue;let W=Wt(M.gate,b),_=2*W/(lo+Math.sqrt(Math.max(0,lo**2-4*Ni*W)));p(b.x,.095,b.z,"totality",.45,.23,P.yaw+k*.86,1.36,!1,_)}}}function h(M,P){if(!M||Hl.has(M.key))return;if(M.shade)return x(M);if(M.key==="halo")return m(M.key,Je,(o+a)*.5,16,!1);if(M.key==="high-water")return m(M.key,Je,l-.49,16,!0);if(Dl.has(M.key)){let I=M.key==="false-moon";return p(M.target.x,.091,M.target.z,M.key,I?1.31:.88,I?.12:.79,M.direction,ne,I)}let S=Gi(M,P),F=qa.has(M.key),A=Bl.has(M.key),k=M.hunting?.57:F?1.23:A?.95:No(M)?.59:.72,b=F?.87:No(M)?2.26:1.27,W=P.x+Math.sin(S)*b,_=P.z+Math.cos(S)*b;if(p(W,.085,_,M.key,k,F?.04:A?.49:.21,S,F||A?ne:2.34,F&&!M.hunting),M.key==="thunderhead"||M.key==="last-breath"){let I=M.key==="thunderhead"?6:4;for(let j=1;j<=I;j++){let V=j*2.5,C=st(M.origin,S,V,(j%2?1:-1)*V*.14);if(Wt(Je,C)>l)break;let q=M.key==="thunderhead"?V/M.reach*M.active:j*.087;p(C.x,.1,C.z,M.key,.53,.81,S,2.4,!1,q)}}}function w(M,P,S,F,A){p(P.x,P.y+.075,P.z,M.key,F,.06,S,1.95,A)}function z(M,P){let S=P.attack;y.age+=M,f.intensity*=Math.exp(-12*M);for(let F of c)F.age<1.5&&(F.age+=M);if(S!==g&&(s=0,g=S),S?.key==="fault-line"&&S.live){let F=S.length/S.count;for(;s<S.count&&s<=S.progress*(S.count+2);){let A=st(S.origin,S.direction,(s+++.5)*F);Wt(Je,A)<=l&&p(A.x,.08,A.z,"fault-line",.51,.46,S.direction,ne)}}if(S?.key==="stone-skip"&&S.live&&S.objects.length>1&&s===0&&(s++,p(S.end.x,.09,S.end.z,"stone-skip",1.05,.28,S.direction,2.42,!0)),S?.key==="duskfall"&&S.live&&S.ceiling<=.121&&s===0&&(s++,m(S.key,Je,o-.19,12,!1),p(0,.08,0,"duskfall",1.51,.21,S.direction,ne,!0)),S?.key==="black-rain"&&S.rain)for(;s<S.waves&&S.elapsed>=S.wind+s*S.interval;){for(let F=s;F<S.rain.length;F+=S.waves){let A=S.rain[F];p(A.x,.059,A.z,S.key,.45,.95,0,ne)}s++}if(S?.key==="sunspots"&&S.live&&s===0){s++;for(let F of S.objects)p(F.x,.08,F.z,S.key,.55,.78,0,ne)}for(let F of P.battle.events)!F.technique&&F.kind==="finish"&&!(P.hunt&&!P.integrated)&&p(F.x,.11,F.z,"black-noon",1.27,.33,F.actor.yaw,ne,!0);d(c),n(c)}function v(){for(let M of c)M.age=10;y.age=2,y.strength=0,f.intensity=u=s=0,g=null,d(c),n(c)}return{impact:h,paw:w,update:z,reset:v,impulse:y}}var Kl=new Set(["gold-claw","hunt-swipe","horn-hook","furrows","mule-kick","tail-scythe","sundial","skewer"]),es=new Set(["fault-line","thunderhead","molt","black-marble","halo","duskfall"]);function ts(t,{radius:e}){let o=new we({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec2 local, world;
      varying vec3 pulse;
      void main(){
        local=position.xz;
        vec4 p=instanceMatrix*vec4(position,1.);
        world=p.xz;
        pulse=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:Te+`
      varying vec2 local, world;
      varying vec3 pulse;
      void main(){
        if(length(world)>${e.toFixed(2)}) discard;
        float age=pulse.x, slash=pulse.y, palette=pulse.z;
        vec2 p=local;
        float r=length(p);
        if(r>1.)discard;
        float emberNoise=wind(world*3.1);
        float vein=wind(world*9.4);
        p+=.05*(emberNoise-.5)+.018*(vein-.5);
        // Four claw cuts rooted at the pad, spreading as the marble gives.
        if(slash>1.5){
          float along=p.y+.05;
          float spacing=.135+.23*max(0.,along);
          float lane=clamp(floor(p.x/spacing)+.5,-1.5,1.5);
          float tip=.94-.12*abs(lane)+.07*lane+.12*(emberNoise-.5);
          float reach=smoothstep(-.12,.08,along)*(1.-smoothstep(tip-.27,tip,along));
          float front=1.-pow(1.-clamp(age*5.6,0.,1.),2.);
          float lag=front-along;
          float groove=p.x-spacing*lane+.04*along*along+.014*(vein-.5);
          float crack=abs(groove);
          float edge=max(.007,fwidth(groove));
          float line=1.-smoothstep(.006,.019+edge,crack);
          float lip=wisp(groove+.034,.012+edge*.5);
          float score=reach*smoothstep(-.08,.02,lag);
          float heat=score*exp(-age*6.6)*(.55+.69*vein);
          float wave=exp(-abs(lag)*22.)*heat;
          vec3 glow=mix(vec3(2.1,.65,.093),vec3(.31,1.21,2.),palette);
          vec3 stone=mix(vec3(.022,.011,.009),vec3(.92,.66,.41),lip);
          vec3 color=stone+glow*(heat*(1.65*line+.25*lip)+wave*1.15);
          float opacity=(line+.6*lip+.25*wisp(crack,.057))*score+.55*wave;
          gl_FragColor=vec4(color,min(.94,opacity)*(1.-smoothstep(.37,1.45,age)));
          #include <colorspace_fragment>
          return;
        }
        float a=atan(p.x,p.y+.00001);
        float radial=length(p);
        float blades=abs(fract((p.y+.42*p.x*p.x+.13*p.x)*4.8+.5)-.5);
        float talon=1.-smoothstep(.19,.35,abs(p.y+.42*p.x*p.x+.13*p.x));
        float q=a*2.86479+radial*.52+emberNoise*.38;
        float split=abs(fract(q)-.5)*max(r,.22);
        float fence=fract(sin(floor(q)*79.46)*183.6);
        float line=mix(split,blades*.18,slash);
        float mask=mix(1.-smoothstep(.28+.39*fence,.64+.35*fence,r),talon*(1.-smoothstep(.46,.96,r)),slash);
        float front=1.-pow(1.-min(1.,age*3.05),2.);
        float lag=front-radial;
        float pop=exp(-abs(lag)*20.)*(1.-smoothstep(.03,.39,age));
        float arrive=smoothstep(-.08,.02,lag);
        float hair=wisp(line,.012+.009*vein);
        float fissure=mask*arrive;
        float hot=exp(-max(0.,age-.22*r)*(3.1+3.7*vein));
        float energy=fissure*(hair+.38*wisp(line,.044))*hot*(.56+.69*emberNoise);
        float dust=pop*(.61+.43*vein)*(1.-smoothstep(.64,1.,r))*mix(1.,talon,slash);
        float fade=1.-smoothstep(.43,1.77,age);
        vec3 tint=palette>1.5 ? vec3(.057,1.14,.76) : mix(vec3(1.48,.29,.021),vec3(.19,.64,1.5),palette);
        vec3 base=vec3(.075,.024,.023)*(.62+vein);
        vec3 color=base+tint*(1.41*energy+.79*dust)+vec3(.97,.83,.58)*pow(energy,2.);
        float chip=fissure*(.81*wisp(line,.029)+.18*emberNoise);
        gl_FragColor=vec4(color,clamp(fade*(chip+1.7*energy+.64*dust),0.,.98));
        #include <colorspace_fragment>
      }`}),a=yt(t,"Impact fractures",new Me(2,2).rotateX(-Math.PI/2),o,6);return a.renderOrder=2,a}function as(t,e,o){let{radius:a}=e,l=ts(t,e),i=yt(t,"Splintered marble",new Rr(1),new Ne({roughness:.71,metalness:.14}),168),r=Array.from({length:i.instanceMatrix.count},()=>({age:10})),n=Array.from({length:l.instanceMatrix.count},()=>({age:10})),d=Ve(42991),c=new et,y=new he,f=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,u=0,g=0;function s(w,z,v,M){p(w.x,w.z,z,.42+2.52*v,2,M)}function p(w,z,v,M,P,S){Object.assign(n[g++%n.length],{age:0,x:w,z,angle:v,reach:M,slash:P,palette:S});let F=Math.min(1.25,M*.19),A=Math.floor((f?12:42)*F),k=P===2;o.scatter({x:w,z,y:k?0:.02},Math.sin(v),Math.cos(v),F,k);for(let b=0;b<A;b++){let W=v+(d()-.5)*(k?1.79:P?2.6:ne),_=d(),I=d(),j=F*(3.3+I*9.7),V=.24+F*d();Object.assign(r[u++%r.length],{age:-.06*_,x:w+V*Math.sin(W),z:z+V*Math.cos(W),dx:j*Math.sin(W),dz:j*Math.cos(W),up:(1.9+5.4*_)*F,size:(.044+d()**3*.207)*F,shape:.23+d()*.49,spin:(d()-.5)*36,tone:I>.74?13086087:I<.34?5456972:10055256})}}function m(w,z){if(!w)return;let v=Kl.has(w.key),M=qa.has(w.key);if(!v&&!M&&!es.has(w.key))return;let P=Gi(w,z),S=v?Math.min(3.7,(w.reach??4.1)*.52):M?.87:1.53,F=M?w.hunting?3.19:5.89:v?3.36:4.23;return p(w.key==="skewer"?w.target.x:z.x+Math.sin(P)*S,w.key==="skewer"?w.target.z:z.z+Math.cos(P)*S,P,F,v,w.key==="black-noon"||w.key==="tail-scythe"),M?.094:v?.036:.06}function x(w,z){for(let M of z){if(M.technique){let P=ki(M);if(!P)continue;let S=M.actor.weapon,F=S==="scythe"||S==="dual-swords"||S==="nodachi",A=S==="bow"||S==="staff"||S==="dual-swords";p(M.x,M.z,M.actor.yaw,(f?3.5:6.4)*P,F,S==="scythe"?2:+A);continue}M.kind==="finish"&&p(M.x,M.z,M.actor.yaw,7.47,!1,!0),M.kind==="land"&&M.actor?.side==="hero"&&M.actor.trail&&p(M.x,M.z,M.actor.yaw,2.57,!0,!0)}let v=0;for(let M of n){let P=M.age;P>=1.77||(M.age+=w,c.position.set(M.x,.024+3e-4*v,M.z),c.rotation.set(0,M.angle,0),M.slash===2?c.scale.set(M.reach*.62,1,M.reach):c.scale.setScalar(M.reach),c.updateMatrix(),l.setMatrixAt(v,c.matrix),l.setColorAt(v++,y.setRGB(P,+M.slash,+M.palette)))}qe(l,v),v=0;for(let M of r){if(M.age>1.33)continue;M.age+=w;let P=M.age;if(P<0)continue;let S=M.up/10.8,F=Math.max(0,P-S),A=(1-Math.exp(-3.4*Math.min(P,S)))/3.4+.072*(1-Math.exp(-3.1*F)),k=M.x+M.dx*A,b=M.z+M.dz*A;if(k*k+b*b>a*a)continue;let W=F?Math.max(0,F*(M.up*.32-10.8*F)):P*(M.up-10.8*P),_=M.size*(1-R((F-.16)/.31));if(!_)continue;c.position.set(k,W+_*.34,b);let I=M.spin*(P-F+.39*Math.min(.22,F));c.rotation.set(I,M.spin+I*.53,I*.73),c.scale.set(_,_*M.shape,_*.81),c.updateMatrix(),i.setMatrixAt(v,c.matrix),i.setColorAt(v++,y.setHex(M.tone))}qe(i,v)}function h(){for(let w of[n,r])for(let z of w)z.age=10;qe(l,0),qe(i,0)}return{impact:m,gouge:s,strike:p,update:x,reset:h}}var os=new Set(["gold-claw","hunt-swipe"]),is=new Set(["headlong","cutoff","hunt-rush"]);function rs(t,e,o,a){let l=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,i={x:0,y:0,z:0},r,n,d,c,y,f,u;function g(){r=null,d=n=0}function s(x,h){return!h.profile||!x||!t.paws?!1:x===r?!0:(g(),c=qa.has(x.key)&&x.key!=="burrow",y=os.has(x.key),f=is.has(x.key),!c&&!y&&!f&&x.key!=="furrows"?!1:(r=x,u=!0,d=3,n=y?.55:f?.46:.16,!0))}function p(){let{tip:x,velocity:h}=t.slash(),w=a(x.x,x.z);if(w===null||x.y>w+.066){u||(d=0);return}if(u){u=!1,i.x=x.x,i.y=w,i.z=x.z;let P=r.hunting?.31:.68;if(t.scatter(i,h.x,h.z,P*(l?.45:1),!0),!r.hunting){let S=Math.atan2(h.x,h.z);if(o.paw(r,i,S,P,!1),!l)return .032}return}let z=x.x-i.x,v=x.z-i.z,M=Math.hypot(z,v);if(!(M<.078)){if(M>.81){d=0;return}i.x=x.x,i.z=x.z,t.scrape(i,z,v,M,.92,!0),l||t.scatter(i,z,v,.29,!0)}}function m(x,h){if(!d)return 0;let{paws:w}=t,{boss:z,battle:v}=h;if(v.freeze||(n-=x),!w||n<=0||h.phase!=="fight"||z.motion==="countered"||h.attack&&h.attack!==r)return g(),0;if(y)return p()??0;let M=0;for(let P=0;P<2;P++){let S=1<<P,F=w[P];if(!(S&d)||!F.planted||f&&F.plantAge>.07)continue;d&=~S;let{sole:A,side:k,drop:b}=F,W=c&&!r.hunting,_=(W?1:c?.77:f?.52:.8)*(.87+.13*Math.min(1,b*.16)),I=z.yaw+k*(f?.73:.44),j=_*(l?.68:1),V=r.key==="black-noon"||r.key==="compass-rose";e.gouge(A,I,j,V),f||o.paw(r,A,I,_*(u?.8:.6),u&&W&&!l);let C=Math.hypot(A.x-h.player.x,A.z-h.player.z);u&&!l&&(M=.094*_*Math.min(1,7/Math.max(1,C))),u=!1}return M}return g(),{start:s,update:m,reset:g}}function ns(t,e){let o=new we({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 shape, world;
      varying vec2 patchUV;
      void main() {
        shape = instanceColor;
        patchUV = uv*2.-1.;
        world = (instanceMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.);
      }`,fragmentShader:`
      varying vec3 shape, world;
      varying vec2 patchUV;
      void main() {
        ${e.clipToFloor("world")}
        float density = 1.-smoothstep(.0,1.,length(patchUV));
        vec3 hue=vec3(.063,.032,.052);
        if (shape.y>1.5) {
          float x=patchUV.x*(1.+.06*patchUV.y)+.013*sin(7.*patchUV.y+shape.z);
          float score=abs(fract(x*2.)-.5);
          float aa=clamp(fwidth(x)*1.25,.015,.17);
          float claw=1.-smoothstep(.026,.079+aa,score);
          float grit=sin(51.*patchUV.y+41.*x)*sin(73.*patchUV.y-18.*x);
          density=(.08*density+claw*(.72+.28*grit))*(1.-smoothstep(.62,1.,abs(patchUV.y)));
          hue=vec3(.12,.065,.056);
        } else if (shape.y>.5) {
          float s=patchUV.x + .025*sin(12.*patchUV.y + shape.z*31.);
          float grooves=abs(fract(s*1.73+.5)-.5);
          float track=1.-smoothstep(.023,.134,grooves);
          float chip=sin(42.*patchUV.y + 15.*s)*sin(79.*patchUV.y-9.*s);
          density*= (.3 + .8*track) * (.78+.22*chip);
          hue=vec3(.16,.086,.073);
        } else {
          density = .46*density + .54*density*density*density;
        }
        gl_FragColor=vec4(hue,shape.x*density);
      }`}),a=48,l=yt(t,"Contact shadows and scrapes",new Me(1,1).rotateX(-Math.PI/2),o,a+8);l.renderOrder=-2;let i=Array.from({length:a},()=>({life:0})),r=new et,n=new he,d=0,c=0;function y(s,p,m,x,h,w,z,v=!1){m===null||z<.001||(r.position.set(s,m+.028,p),r.rotation.y=x,r.scale.set(h,1,w),r.updateMatrix(),l.setMatrixAt(c,r.matrix),l.setColorAt(c++,n.setRGB(z,+v,s+p)))}function f(s,p,m,x,h,w=!1){let z=i[d++%a];z.life=z.duration=.48+h*.75,z.x=s.x-p*.5,z.z=s.z-m*.5,z.y=s.y,z.yaw=Math.atan2(p,m),z.length=w?x+.18:x*1.7+.29,z.claw=w,z.force=h}function u(s){for(let p of i){if(p.life<=0)continue;let m=Math.max(0,p.life-s)/p.duration;p.life-=s,p.claw?y(p.x,p.z,p.y,p.yaw,.39,p.length,m*.9*p.force,2):y(p.x,p.z,p.y,p.yaw,.51,p.length,m*.61*p.force,!0)}qe(l,c),c=0}function g(){for(let s of i)s.life=0;c=d=0,qe(l,0)}return{draw:y,scrape:f,finish:u,reset:g}}function ls(){let t=Ve(2382),e=Float32Array.from({length:64**2},()=>t()),o=new Uint8Array(64**2);function a(i,r){let n=Math.floor(i),d=Math.floor(r),c=(y,f)=>e[(y&63)+64*(f&63)];return Ae.lerp(Ae.lerp(c(n,d),c(n+1,d),i-n),Ae.lerp(c(n,d+1),c(n+1,d+1),i-n),r-d)}for(let i=0;i<o.length;i++){let r=(i%64+.5)/64,n=(Math.floor(i/64)+.5)/64,d=.56*a(5*r,5*n)+.3*a(13*r,13*n)+.14*a(32*r,32*n),c=Math.hypot(r-.5,n-.5)*2;o[i]=G((1-c)*(d*1.88+.19)+(d-.5)*.39)*255}let l=new fa(o,64,64,Ur);return l.generateMipmaps=!0,l.minFilter=Wa,l.magFilter=ha,l.needsUpdate=!0,l}function ss(){return new we({uniforms:{noiseField:{value:ls()}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 sheet;
      varying vec3 density;
      void main(){
        vec4 eye = modelViewMatrix * instanceMatrix[3];
        vec2 local = mat2(instanceMatrix) * position.xy;
        eye.xy += local;
        sheet = uv;
        density = instanceColor;
        density.x *= smoothstep(.34, 2.15, -eye.z);
        gl_Position = projectionMatrix * eye;
      }`,fragmentShader:`
      uniform sampler2D noiseField;
      varying vec2 sheet;
      varying vec3 density;
      void main(){
        float cloud = texture2D(noiseField,sheet).r;
        float fade = density.x * cloud * smoothstep(.01,.42,cloud);
        vec3 lit = mix(vec3(.39,.226,.161),vec3(1.,.784,.56),smoothstep(.1,.84,sheet.y+.17*cloud));
        gl_FragColor=vec4(lit*density.y,fade);
      }`})}function cs(t,e,o){let a=Array.from({length:56},()=>({life:0})),l=Array.from({length:128},()=>({life:0})),i=yt(t,"Marble powder",new Me,ss(),a.length),r=yt(t,"Marble shards",new Gt(1),new Et({flatShading:!0}),l.length),n=new et,d=new he,c=[12886924,16307626,11175024,9729128,7231317],y=0,f=0;function u(p,m,x,h,w=!1){let z=w?1:Math.ceil(3.5*h),v=Math.ceil((w?3:12)*h),M=Math.atan2(m,x);for(let P=0;P<v+z;P++){let S=P<z,F=S?a[y++%a.length]:l[f++%l.length],A=M+(o()-.5)*(w?1.27:1.86+h*4.4),k=.09+o()*.15,b=(S?.43:.93)*(1.2+5.4*h)*(.55+.6*o());F.x=p.x+Math.sin(A)*k,F.z=p.z+Math.cos(A)*k,F.base=p.y,F.fresh=!0,F.y=p.y+(S?.056:.038),F.vx=Math.sin(A)*b,F.vz=Math.cos(A)*b,F.vy=S?.18+h*.58:(.46+h*3.45)*(.48+o()),F.angle=o()*ne,F.spin=(o()-.5)*(S?2:37),F.size=(S?.88:.059)*(.22+h)*(.54+o()*.68),F.strength=(w?.66:1)*(.24+.48*h),F.life=F.duration=.21+o()*.19+h*(S?.52:.42),F.tone=S?.81+o()*.33:c[Math.floor(o()*c.length)]}}function g(p){let m=0,x=Math.exp(-p*3.4);for(let h of a){if(h.life<=0)continue;let w=h.fresh?0:p;if(h.fresh=!1,h.life-=w,h.life<=0)continue;let z=1-h.life/h.duration;h.x+=(h.vx+.4*z)*w,h.y+=h.vy*w,h.z+=h.vz*w,h.vx*=x,h.vz*=x,h.vy*=Math.sqrt(x),h.angle+=h.spin*w;let v=h.size*(.39+1.31*Math.sqrt(z));n.position.set(h.x,h.y,h.z),n.rotation.set(0,0,h.angle),n.scale.set(v,v*.88,1),n.updateMatrix(),i.setMatrixAt(m,n.matrix),i.setColorAt(m++,d.setRGB(h.strength*(1-z)**1.7,h.tone,0))}qe(i,m),m=0;for(let h of l){if(h.life<=0)continue;let w=h.fresh?0:p;if(h.fresh=!1,h.life-=w,h.life<=0)continue;h.x+=h.vx*w,h.z+=h.vz*w,h.y+=w*(h.vy-10.5*w),h.vy-=w*21,h.y<h.base+h.size*.3&&e.floorAt(h.x,h.z)===h.base&&(h.y=h.base+h.size*.3,h.vy=-h.vy*.32,h.vx*=.61,h.vz*=.61,h.spin*=.49),h.angle+=h.spin*w;let z=h.size*G(h.life*6);n.position.set(h.x,h.y,h.z),n.rotation.set(h.angle,h.angle*.58,h.angle*.43),n.scale.set(z,.47*z,.79*z),n.updateMatrix(),r.setMatrixAt(m,n.matrix),r.setColorAt(m++,d.setHex(h.tone))}qe(r,m)}function s(){for(let p of a)p.life=0;for(let p of l)p.life=0;qe(i,0),qe(r,0),y=f=0}return{kick:u,update:g,reset:s}}var Zt=40,Hi=()=>Array.from({length:Zt},()=>({p:new L})),ds=`
  attribute vec3 line;
  attribute vec4 edge;
  varying vec4 strip;
  varying float seed;
  void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    vec3 tangent=mat3(modelViewMatrix)*line;
    vec2 delta=tangent.xy-eye.xy*tangent.z/min(-.1,eye.z);
    vec2 ortho=vec2(-delta.y,delta.x)*inversesqrt(.000001+dot(delta,delta));
    eye.xy+=ortho*edge.x;
    strip=vec4(sign(edge.x),edge.y,edge.z*smoothstep(.55,1.8,-eye.z),floor(edge.w));
    seed=fract(edge.w)*137.;
    gl_Position=projectionMatrix*eye;
  }`,ps=Te+`
  uniform float seconds;
  varying vec4 strip;
  varying float seed;
  void main(){
    float x=strip.x;
    float u=strip.y;
    float light=strip.z;
    float d=abs(x);
    vec3 gold=vec3(3.1,.87,.086);
    vec3 ivory=vec3(6.4,4.55,1.91);
    vec3 color;
    float opacity;
    if(strip.w<.5){
      float spine=wisp(x,.23);
      color=mix(gold,ivory,spine);
      opacity=.64*spine+.32*(1.-d)*(1.-d);
    }else{
      float blade=step(1.5,strip.w);
      float flow=u*8.-seconds*mix(7.,12.,blade)+seed;
      float curl=wind(vec2(flow,x*1.85+seed))-.5;
      float fiber=wind(vec2(flow*2.1,x*8.3+1.4*curl));
      float grain=wind(vec2(3.7*flow,x*19.+curl*2.));
      float rip=.45*curl+.26*(fiber-.5)+.13*(grain-.5);
      float cut=x+.31+curl*mix(.4,.084,blade);
      float torn=x-.23+rip*(1.05-.49*blade)+.42*(1.-light);
      float body=smoothstep(-.125,.04,cut)*(1.-smoothstep(-.11,.07,torn));
      float crest=wisp(cut,.108);
      float rim=wisp(torn,.049)*smoothstep(.1,.74,grain);
      float braid=wisp(cut+.24+.12*curl,.036)*smoothstep(.3,.6,fiber);
      float splinter=wisp(x-.57+rip,.05)*smoothstep(.39,.74,fiber);
      float vein=smoothstep(.33,.67,fiber)*wisp(cut-.17-.21*curl,.03);
      float metal=crest+.52*rim+.6*braid+.58*splinter+.39*vein;
      float sheen=exp(-5.1*abs(cut))+.36*exp(-6.5*abs(torn));
      float halo=(.23+.18*fiber)*(1.-smoothstep(.32,1.,d));
      vec3 ash=mix(vec3(.004,.002,.017),vec3(.087,.022,.21),fiber*fiber);
      color=mix(vec3(.79,.20,.025),ash,body);
      color+=gold*sheen*(1.-.99*body);
      color+=mix(gold,ivory,clamp(crest+.19*braid,0.,1.))*metal;
      opacity=halo+body*.94+metal+.63*sheen;
      opacity*=1.-smoothstep(.82,1.,d);
      opacity*=smoothstep(.02,.25,light+.16*(grain-.5));
    }
    gl_FragColor=vec4(color,light*min(1.,opacity));
    #include <colorspace_fragment>
  }`;function fs(t,e){let o=new Ht,a=e*(Zt+2);function l(p,m){let x=new mo(new Float32Array(a*2*m),m);return x.setUsage(ct),o.setAttribute(p,x),x}let i=l("position",3),r=l("line",3),n=l("edge",4),d=[];for(let p=0;p<a-1;p++){let m=p*2;d.push(m,m+1,m+2,m+1,m+3,m+2)}o.setIndex(d);let c=new we({uniforms:{seconds:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,side:Ie,vertexShader:ds,fragmentShader:ps});c.forceSinglePass=!0;let y=new ve(o,c);y.name="Claw and tail trails",y.frustumCulled=!1,y.visible=!1,y.renderOrder=5,t.add(y);let f=new L,u=0;function g(p,m,x,h){if(m<2)return;let w=x+(h+1)*.023;for(let z=-1;z<=m;z++){let v=Math.max(0,Math.min(z,m-1)),{p:M,width:P,u:S,light:F}=p[v];f.subVectors(p[Math.min(v+1,m-1)].p,p[Math.max(0,v-1)].p);let A=z===v?Math.max(1e-4,P):0;for(let k=0;k<2;k++)i.setXYZ(u,M.x,M.y,M.z),r.setXYZ(u,f.x,f.y,f.z),n.setXYZW(u++,k?A:-A,S,F,w)}}function s(p){c.uniforms.seconds.value+=p,y.visible=u>0,y.visible&&(o.setDrawRange(0,(u/2-1)*6),i.needsUpdate=r.needsUpdate=n.needsUpdate=!0),u=0}return{write:g,finish:s}}var po={span:3.29,fall:.99,curl:.69,bow:2.38,width:.55,throw:1.28},fo={span:2.57,fall:.86,curl:.49,bow:1.85,width:.41,throw:.62,impact:.136},hs={span:.83,fall:1.43,curl:.36,bow:.91,width:.4,throw:.83,impact:-.042},Mo={span:.42,fall:1.23,curl:.31,bow:1.07,width:.37,throw:1.38},Aa={span:-.68,fall:-1.09,curl:.16,bow:-.61,width:.41,throw:-1.25,impact:.05},Ot={span:1.31,fall:-1.76,curl:-.15,bow:1.12,width:.54,throw:1.28},sa={span:.47,fall:.96,curl:0,bow:.83,width:.32,throw:.56},ko=new Map([["gold-claw",po],["hunt-swipe",fo],["vice",sa],["hunt-bite",sa],["horn-hook",Ot],["furrows",Mo],["mule-kick",Aa]]);for(let t of["pounce","bank-shot","overrun","compass-rose","black-noon","the-long-jump","hunt-pounce"])ko.set(t,hs);for(let t of["stone-skip","fault-line","thunderhead","falling-leaf","black-marble","black-rain","sunspots","glass-house","pinwheel"])ko.set(t,Mo);function us(t){let e=Hi(),o=new L,a=[new L,new L],l,i,r,n,d,c;function y(s,p,m){let x=s.elapsed-s.wind,h=ko.get(s.key);if(!h)return;let w=x-(h.impact??0);if(!(w<-.218||w>.39)&&(s!==l&&(l=s,i=h,n=m===1&&h!==Ot?-1:1,c=!1),d=w,!c))if(c=d>=0,r=p.root.rotation.y,o.copy(p.root.position),h===sa)a[0].set(0,.36,0).applyMatrix4(p.jaw.matrixWorld);else if(h===Ot)a[0].set(0,.62,-.37).applyMatrix4(p.head.matrixWorld);else for(let z=0;z<2;z++){let v=p.paws[(h===Aa?2:0)+z];a[z].set(0,.345,-.018).applyMatrix4(v.toes[1].matrixWorld)}}function f(s,p,m,x){let{span:h,fall:w,curl:z,bow:v,width:M}=i,P=i===po||i===fo,S=i===sa,F=d-Math.abs(m)*.023,A=R((F+.211)/.254),k=R((F-.035)/.32);if(A<.003||k>=1)return;let b=1-(1-G((F+.045)/.41))**2,W=Math.cos(r),_=Math.sin(r),I=(s.x-o.x)*W-(s.z-o.z)*_,j=0,V=Math.max(.72,s.y);P?(j=G(-p*I/h,-.6,.6),V=Math.max(.82,s.y+w*j-z*j*j)):i===Aa||i===Ot?(j=-.4,V=s.y-.16):S||(j=G((1.09-s.y)/w,-.59,.76),V=s.y+w*j);let C=(m===0?1:.64)*R(A/.28),q=P?.414:.32,T=i.throw*b;for(let $=0;$<Zt;$++){let O=e[$],Z=$/(Zt-1),Y=ie(.035*Math.abs(m)+k*.79,A,Z),E=Y*2-1,D=q*m*(.7+.54*Math.sin(Math.PI*Y)),H=-h*(E-j)*p,B=V-w*E+z*E*E,U=v*(j*j-E*E)+T*(1-.65*E*E);P?(B+=D+.16*b,U+=.51*D,H-=.54*b*p):S?(H+=p*.4,B=V+(m===0?.91:-.65)*(.68-E),U+=.31):(H+=p*(D+.29*b),U+=(i===Aa?-.88:.61)*(E-j)+.23*D),O.p.set(s.x+W*H+_*U,Math.max(.045,B),s.z-_*H+W*U);let ee=Math.sin(Math.PI*Z);O.u=Y,O.width=M*C*Math.sqrt(ee)*(.77+.55*Z)*(1-.46*k),O.light=(1-k)*Math.min(1,A*4)*Math.min(1,ee*5.2)}t.write(e,Zt,2,x)}function u(s,p,m,x){if(l&&(d+=s),p&&y(p,m,x),!!l){if(d>.39||l!==p&&d+(i.impact??0)<-.075)return g();if(i===fo||i===po){let h=a[n===1?0:1];f(h,n,-1,1),f(h,n,1,2),f(h,n,0,3)}else if(i===Ot||i===Mo&&l.key!=="furrows"){let h=a[i===Ot||n===1?0:1];f(h,n,1,4),f(h,n,0,5)}else for(let h=0;h<2;h++){let w=a[i===sa?0:h];f(w,h?-1:1,1,6+h),f(w,h?-1:1,0,8+h)}}}function g(){l=null}return{update:u,reset:g}}var ms=new Set(["pounce","hunt-pounce","bank-shot","black-noon","the-long-jump"]),pi=8,fi=10,gs=4,hi=()=>({data:Hi().map(t=>({...t,anchor:new L})),length:0});function ui(t,e,o,a,l){let{data:i,length:r}=t;if(r&&e.distanceToSquared(i[0].anchor)<15e-6)return;(r<2||i[1].age-i[0].age>=.016)&&(i.unshift(i.pop()),t.length=Math.min(r+1,Zt));let n=i[0];n.anchor.copy(e),n.age=0,n.power=o,n.yaw=a,n.life=l}function mi(t,e){let{data:o}=t;for(let a=0;a<t.length;a++)o[a].age+=e;for(;t.length&&o[t.length-1].age>=o[t.length-1].life;)t.length--}function ys(t){let e=fs(t,pi+fi+gs),o=us(e),a=Array.from({length:pi},hi),l=Array.from({length:fi},hi),i=new L,r=0;function n(u,g,s,p,m=!1){let x=a[u];i.set(0,s,-.018).applyMatrix4(g.matrixWorld),i.y=Math.max(i.y,.055),ui(x,i,p,0,m?.27:.176),x.tail=m}function d(u,g,s,p){for(let m of a)mi(m,u);if(g){let{key:m,wind:x,elapsed:h}=g,w=h-x,z=h/x;m==="tail-scythe"&&z>.7&&w<=.15&&n(0,s.tail,.326,1,!0);let v=(m==="gold-claw"||m==="hunt-swipe")&&z>.7&&w<(g.hunting?.22:.11),M=m==="furrows"&&z>.68&&w<.6,P=m==="mule-kick"&&z>.72&&w<.08,S=ms.has(m)&&w>-.34&&w<.042;if(v||M||P||S){let F=(v?1:.76)*G((z-.68)*6.5);for(let A=0;A<(v?1:2);A++){let k=s.paws[A+(P?2:v?p:0)];for(let b=0;b<4;b++)n(A*4+b,k.toes[b],P?.318:.347,F)}}}for(let m=0;m<a.length;m++){let{data:x,length:h,tail:w}=a[m];for(let z=0;z<h;z++){let v=x[z];v.p.copy(v.anchor),v.u=v.age/v.life,v.light=v.power*(1-v.u)*G((h-z-1)/1.8),v.width=(w?.47:.078)*v.light}e.write(x,h,w?2:0,m)}}function c(u,g,s,p){let m=p?.flight,x=p?.key==="headlong"||p?.key==="hunt-rush"||p?.key==="cutoff",h=Math.max(R((s-2.4)/5.7),m?.89:0,x?.69*R((s-.8)/3):0);for(let w=0;w<l.length;w++){let z=l[w];mi(z,u);let v=g.mane[w],M=v?null:g.paws[w-g.mane.length],P=w%2?-1:1,S=M?M.ankle:v(),F=Math.floor(w/2);if(h>.035&&S){z.bone!==S&&(z.length=0,z.bone=S);let b=M?R((M.point.y-.035)/.37):1,W=h*(M?.17+.83*b:1);i.setFromMatrixPosition(S.matrixWorld);let _=M?.18+.1*h:.37+h*.21-.052*F+.028*P;ui(z,i,W,g.root.rotation.y,Math.min(_,9/Math.max(1,s)))}let{data:A,length:k}=z;for(let b=0;b<k;b++){let W=A[b],_=G(W.age/W.life);W.u=_;let I=_*(6.7+.81*F)-r*8.6+1.99*w,j=_*W.power*(M?.67:1.32),V=P*j*(.61+.34*Math.sin(I)),C=-j*(.73+.13*F),q=j*(.32+.31*Math.cos(I*1.39)+.14*Math.sin(2.3*I)),T=Math.cos(W.yaw),$=Math.sin(W.yaw);W.p.set(W.anchor.x+T*V+$*C,Math.max(.065,W.anchor.y+q),W.anchor.z-$*V+T*C);let O=G((k-b-1)/3),Z=.86+.14*Math.sin(I*1.7);W.light=W.power*(1-R(_))*O,W.width=(M?.16:.31-.033*F)*Z*Math.sqrt(W.light)*(.67+.6*Math.sin(Math.PI*_))}e.write(A,k,1,w)}}function y(u,g,s,p,m){if(g.hunt&&!g.integrated)return f();r+=u,c(u,s,m,g.attack),o.update(u,g.attack,s,p),d(u,g.attack,s,p),e.finish(u)}function f(){for(let u of a)u.length=0;for(let u of l)u.length=0,u.bone=null;o.reset(),e.finish(0)}return{update:y,reset:f}}var gi=Ae.smoothstep;function vs(t,e){let o,a,l,i,r,n,d;function c(){o=a=r=!1,i=l=n=d=0}function y(g,s,p){let{boss:m,battle:x,attack:h,phase:w}=g,z=m.gait?.turning??0;if(a=x?.freeze>0,o=w==="fight"&&s>0&&m.y<.1&&!m.gait?.airborne&&!h?.flight&&!a,!o)return;d=Math.max(0,d-s);let v=Math.abs(z);if(l=Math.max(gi(v,1.75,2.79),gi(v*p,3.8,6.45)),l<.12){n+=s,n>.125&&(i=0);return}n=0;let M=-Math.sign(z);i!==M&&(i=M,r=!1)}function f(g,s,p,m){if(!o||!s.front)return!1;let{boss:x}=g,{reaction:h,yaw:w}=x,z,v,M;if(h){let{age:F,serial:A,broken:k,side:b,front:W}=h;if(s.braced===h||!k&&(h.power<.56||h.support<.35))return!1;let _=Math.abs(b)<.18?A%2?1:-1:Math.sign(b),I=s.side===-_;if(!k&&!I)return!1;let j=k&&I,V=j?.278:.168;if(F<V)return p&&F>V-.05;if(F>V+.105)return!1;s.braced=h,z=(.38+.36*h.power)*(j?1.14:k?.64:.91),v=w+Math.atan2(b,W)+Math.PI,(!k||j)&&(M="brace")}else{if(r||d||l<.29||s.side!==i||!p&&m<.43)return!1;r=!0,z=.26+.27*l,v=w+i*Math.PI*.5,M="scuff"}let{sole:P,drag:S}=s;return e.kick(P,Math.sin(v),Math.cos(v),z),S.copy(P),s.dragTime=.143,s.dragForce=z,M&&(!d||M==="brace")&&(g.emit(M,P,.53+.64*z),d=M==="brace"?.37:.26),!0}function u(g,s,p){if(g.dragTime<=0||a)return;if(!o||!p){g.dragTime=0;return}g.dragTime-=s;let{drag:m,sole:x,dragForce:h}=g,w=x.x-m.x,z=x.z-m.z,v=Math.hypot(w,z);v<.055||v>.52||(t.scrape(x,w,z,v,h,!0),g.dragTime>.06&&v>.095&&e.kick(x,w,z,h*.52,!0),m.copy(x))}return c(),{update:y,brace:f,scrape:u,reset:c}}var Se=()=>new L,Xe=Ae.smoothstep;function ws(t){let e=d=>t.getObjectByName(d),o=["FL","FR","HL","HR"].map((d,c)=>({ankle:e("Paw_"+d),toes:[1,2,3,4].map(y=>e("Toe"+y+"_"+d)),front:c<2,side:c%2?-1:1,drag:Se(),dragTime:0,dragForce:0,braced:null,point:Se(),last:Se(),sole:Se(),planted:!1,airborne:!1,skid:0,swing:0,descent:0,plantAge:0,braking:0})),a=e("Chest"),l=e("Jaw")??a,i=e("Head")??a;function r(d,c){let y=e("Thread_"+d),f=e("Lock_"+d),u=e("Wave_"+c);return()=>f?.scale.x<.03?u:y}let n=[r("03","01_L"),r("04","01_R"),r("13","03_L"),r("14","03_R"),r("21","00_L"),r("22","00_R")];return{root:t,paws:o,tail:e("Tail_17"),chest:a,hips:e("Pelvis"),mane:n,jaw:l,head:i,place:xs(t)}}function xs(t){let e=t.getObjectByName("Chest"),o=t.getObjectsByProperty("isSkinnedMesh",!0).filter(f=>f.visible&&["Coat","Porcelain"].includes(f.material.name)),a=[[t.getObjectByName("Head")??e,.77],[e,1.05],[t.getObjectByName("Pelvis"),.78]],l=Se(),i=Se(),r=Se(),n=Se(),d=Se();function c(f,u,g){u.chest?n.copy(u.chest):n.set(u.x,u.y+1.3,u.z);let s=1/0,p;for(let[M,P]of a){l.setFromMatrixPosition(M.matrixWorld),i.subVectors(n,l);let S=i.length();S-P>=s||(p=M,s=S-P,r.copy(l).addScaledVector(i.normalize(),Math.min(P,S*.85)))}let m={...f,x:r.x,y:r.y,z:r.z,joint:p};if(!g||!f.impact||!o.length)return m;let{side:x,overhead:h}=f.impact,w=u.displayYaw??u.yaw,z=f.kind==="bolt"||h?0:(x??0)*.145;l.copy(r),l.x+=Math.cos(w)*z,l.z-=Math.sin(w)*z,l.y+=h?.3:Math.max(-.25,Math.min(.25,(f.y-l.y)*.54));let v=1.21;for(let M of o){let P=M.geometry.attributes.position.count,S=Math.ceil(P/(M.material.name==="Coat"?256:64));for(let F=0;F<P;F+=S){M.getVertexPosition(F,d).applyMatrix4(M.matrixWorld);let A=d.distanceToSquared(l);A>=v||(v=A,m.coat=M,m.vertex=F,m.x=d.x,m.y=d.y,m.z=d.z)}}return m}let y=[];return function(f,u){let{boss:g,player:s,battle:p}=f;g.chest?.setFromMatrixPosition(e.matrixWorld),y.length=0;for(let m of p.events)if(!(f.hunt&&m.actor===g&&m.kind==="death"))if(m.kind==="parry"&&g.motion==="countered"&&u&&Math.hypot(u.tip.x-s.x,u.tip.z-s.z)<1.6)y.push({...m,x:u.tip.x,y:u.tip.y,z:u.tip.z});else if((m.kind==="hit"||m.kind==="heavy"||m.kind==="bolt"||m.kind==="cut"||m.kind==="finish")&&(m.actor===s||m.actor?.side==="hero")&&Math.hypot(m.x-g.x,m.z-g.z)<.61)y.push(c(m,m.actor,f.profile));else if(m.kind==="hurt"||m.kind==="parry"){s.chest?l.copy(s.chest):l.set(s.x,s.y+1.18,s.z);let x=m.kind==="parry"?.49:.15;y.push({...m,x:l.x+Math.sin(s.yaw)*x,y:l.y,z:l.z+Math.cos(s.yaw)*x})}else y.push(m);return y}}function bs(t,e,o){let{floorAt:a}=e,l=ns(t,e),i=cs(t,e,o),r=vs(l,i),n=ys(t),d=Se(),c=Se(),y=Se(),f=Se(),u=Se(),g=Se(),s=Se(),p=Se(),m={tip:Se(),velocity:Se()},x,h=!1,w=!1,z=0;function v(_,I,j,V,C,q){let T=a(_.x,_.z);if(T===null)return;let $=Math.max(0,_.y-T-q),O=1+$*.19;l.draw(_.x,_.z,T,I,j*O,V*O,C/(1+$*$*1.45))}function M(_,I){if(!I)return v(_,_.yaw,1.88,1.48,.69,0);let{point:j,age:V,release:C,land:q}=I,T=Xe(V,C,q-.1),$=I.phase==="ground"?(1-Xe(j.y,.4,1.17))*(1-I.getUp):T,O=_.yaw+Ge(_.yaw,I.yaw+Math.PI)*$,Z=Xe(V,0,.16)*(1-T),Y=1.18-.85*$-.43*Z;v(j,O,1.88-.22*$,1.48+1.41*$,.69+.16*$,Y)}function P(_,I,j,V,C,q){let{front:T,sole:$}=_,O=Xe(j,1,10),Z=Xe(V,.7,7.7),Y=(T?1:.8)*(.18+.42*O+.28*Z+.21*q),E=C?(T?.55:.32)+.23*Z:Y*.22,D=T&&q>.32,H=D?1:-1;if((C||j>1.55||Z>.4)&&i.kick($,c.x*H,c.z*H,E),I.emit(C?"landing":"pad",$,C?E:Y),D){let U=.08+.22*q,ee=U/Math.max(.001,Math.hypot(c.x,c.z));l.scrape($,c.x*ee,c.z*ee,U,q*.76),i.kick($,c.x,c.z,.4*q,!0),I.emit("skid",$,q)}if(!C)return 0;_.braking=.22;let B=Math.hypot($.x-I.player.x,$.z-I.player.z);return(T?.072:.026)*E*(1-Xe(B,4,19))}function S(_,I,j,V,C){let{front:q,toes:T,ankle:$,last:O,sole:Z}=_;u.set(0,.054,q?.15:.14).applyMatrix4($.matrixWorld),g.set(0,.18,.065).applyMatrix4(T[1].matrixWorld),s.set(0,.18,.065).applyMatrix4(T[2].matrixWorld),g.lerp(s,.5);let Y=_.point.lerpVectors(u,g,.46);Y.y=Math.min(u.y,g.y);let E=a(Y.x,Y.z),D=E===null?1/0:Y.y-E,H=D<(_.planted?.097:.041)&&D>-.36,B=Math.atan2(g.x-u.x,g.z-u.z),U=Math.max(0,D),ee=(q?1:.91)+U*.65;D>-.36&&U<.56&&l.draw(Y.x,Y.z,E,B,ee,ee*1.44,.79/(1+51*U*U));let oe=Y.x-O.x,ae=Y.z-O.z,X=Math.hypot(oe,ae),N=X/Math.max(.001,j),te=(O.y-Y.y)/Math.max(.001,j),Q=H&&!_.planted,K=I.hunt&&I.phase!=="entry",J=K&&Q&&_.airborne;!h||H?_.airborne=!1:K&&I.boss.y>.14&&(_.airborne=!0);let le=h?_.swing:0,re=h?Math.max(0,te,_.descent*Math.exp(-j*8)):0,ce=0;if(_.plantAge+=j,_.braking=Math.max(0,_.braking-j),H&&Z.set(Y.x,E,Y.z),Q&&(_.drop=re),h&&j>0&&X<3&&I.boss.y>-.32){let Le=K?Xe(-I.hunt.accel,2.1,6.9)*Xe(V,1.6,5.5):0,ze=Q&&_.plantAge>.092;if(H&&!J&&r.brace(I,_,ze,N))_.plantAge=0;else if(K&&(J||ze&&(le>.09||V>1.6)))_.plantAge=0,ce=P(_,I,V,re,J,Le);else if(!K&&ze&&(re>.67||V>1.6||le>.87)){_.plantAge=0;let Fe=le>=.87&&!C,Qe=Fe?(q?.74:.46)+.26*Xe(re,1,13):.075+.087*Xe(V,1.4,9.7)+.095*Xe(re,1,6);i.kick(Z,V>1?-c.x:-oe,V>1?-c.z:-ae,Qe),Fe&&(_.braking=.29,ce=(q?.059:.026)*Qe)}let ue=I.attack?.key==="furrows"&&q&&I.attack.live,me=_.braking>0||(K?Le>.3:!C&&V>2&&I.attack?.live),ye=H&&_.planted&&_.dragTime<=0&&(me&&N>2.7||ue);if(r.scrape(_,j,H),ye&&X>.012){let Fe=ue?.93:.22+.54*Xe(N,3,11);l.scrape(Z,oe,ae,X,Fe),_.skid+=X,_.skid>.205&&(i.kick(Z,K?oe:-oe,K?ae:-ae,Fe*.56,!0),K&&I.emit("skid",Z,Fe),_.skid=0)}else _.skid=0}_.planted=H;let ge=I.boss.motion==="leap"&&I.boss.motionTime>.57,Pe=E===null?ge?Y.y:0:D;return _.descent=H?0:re,_.swing=H?0:Math.max(le,Pe),O.copy(Y),ce}function F(_,I){let j=I?.key==="tail-scythe"&&I.elapsed>I.wind*.6,V=y.set(0,.326,0).applyMatrix4(x.tail.matrixWorld),C=V.x-f.x,q=V.z-f.z,T=Math.hypot(C,q);j&&w&&V.y<.21&&T<2.8&&T>_*1.8&&(p.set(V.x,0,V.z),l.scrape(p,C,q,T,.57),z+=T,z>.53&&(i.kick(p,-C,-q,.27,!0),z=0)),f.copy(V),w=j}function A(_,I,j){let{player:V,boss:C,attack:q}=I;M(V,I.grab);let T=0;if(j?.root){x?.root!==j.root&&(x=ws(j.root),h=!1);let $=j.root.position;c.subVectors($,d);let O=Math.hypot(c.x,c.z)/Math.max(_,.001);c.lengthSq()>14&&(h=!1),h?r.update(I,_,O):r.reset();let Z=q?.running||C.motion==="run"||C.motion==="walk"||C.motion==="lock07";p.setFromMatrixPosition(x.chest.matrixWorld),v(p,C.yaw,3.5,4.38,.44,1.52),p.setFromMatrixPosition(x.hips.matrixWorld),v(p,C.yaw,2.53,3.34,.35,1.55);for(let E of x.paws)T=Math.max(T,S(E,I,_,O,Z));let Y=(q??I.hunt?.last)?.side===-1?1:0;p.set(0,.345,-.018).applyMatrix4(x.paws[Y].toes[1].matrixWorld),p.y=Math.max(p.y,.055),h&&_>0&&p.distanceToSquared(m.tip)>1e-6?m.velocity.subVectors(p,m.tip).normalize():h||m.velocity.set(0,0,0),m.tip.copy(p),h||n.reset(),n.update(_,I,x,Y,h?O:0),F(_,q),d.copy($),h=!0}else h&&n.reset(),h=!1,v(C,C.yaw,4.8,7,.62,0);return l.finish(_),i.update(_),T}function k(){return h?m:null}function b(_){return h?x.place(_,m):_.battle.events}function W(){r.reset(),n.reset(),l.reset(),i.reset(),h=w=!1,x=null,z=0}return{update:A,slash:k,events:b,reset:W,scatter:i.kick,scrape:l.scrape,get paws(){return h?x.paws:null}}}var Ms=on,ks=Te+`
  varying vec2 p;
  varying vec4 state, ink;
  varying float weight;

  float cut(vec2 q,float width,float bend){
    float curve=q.y+bend*q.x*q.x;
    float taper=1.-smoothstep(.12,1.,abs(q.x));
    return wisp(curve,width*taper)*taper;
  }

  void main(){
    float age=state.y;
    if(age>=1.)discard;
    float seed=state.z;
    float decay=1.-age;
    vec3 tint=ink.rgb;
    vec3 white=vec3(1.,.92,.78);
    float alpha;
    vec3 color;
    if(state.x<.5){
      float r=length(p);
      if(r>1.)discard;
      vec2 dir=p/max(.001,r);
      float cracks=wind(dir*4.1+seed);
      float noise=wind(13.*p+cracks*2.2+seed);
      float ridge=.13+.73*(1.-decay*decay);
      float wave=(r-ridge)+(.074*cracks+.056*noise-.061);
      float front=wisp(wave,.033+.017*cracks)+.58*wisp(wave+.117,.013);
      float fracture=smoothstep(.22,.56,cracks+.18*noise);
      float shock=front*fracture*decay*(.56+.44*weight);
      float burst=exp(-6.7*r)*pow(decay,2.)*(1.+cracks);
      float flare=exp(-18.*r*r)*decay;
      float flicker=smoothstep(.16,.52,noise+.34*decay);
      vec2 q=p/(.57+.47*smoothstep(0.,.35,age));
      float slash=cut(q,.046*decay,.12);
      float split=cut(q+vec2(.14,-.093),.016,-.084);
      float crossCut=cut(q.yx*1.19,.039*decay,-.17);
      if(ink.w==1.){
        slash+=cut(q+vec2(-.07,.117),.024*decay,.21);
        crossCut*=.31;
      }
      if(ink.w==2.) {
        shock*=1.28;
        crossCut*=1.41;
        split+=cut(q.yx+vec2(.08,.13),.024,.19);
      }
      if(ink.w==3.){
        tint=mix(tint,vec3(.13,.72,1.),smoothstep(-.09,.13,q.y));
        split+=cut(q+vec2(-.16,.112),.02,.22);
        crossCut+=cut(q.yx+vec2(.03,-.18),.022,-.26);
      }
      if(ink.w==4.) {
        slash*=.41;
        split*=.25;
        burst*=1.4;
      }
      if(ink.w==5.){
        // A short broken rim catches the hit. The lit edge peels away
        // before the weapon's own trail has finished drawing.
        shock*=.35+.64*weight;
        burst*=.66;
        flare*=.48;
        slash*=.46;
        crossCut*=.16;
        split*=.24;
      }
      float tear=(slash+.71*split+.91*crossCut)*decay*flicker;
      float flash=tear+1.67*burst+.53*shock;
      vec3 core=white*(5.5*flash+1.1*flare*decay);
      color=tint*(2.33*flare+3.7*shock+1.25*tear)+core;
      alpha=burst+1.35*tear+.92*shock+.53*flare;
      alpha*=1.-smoothstep(.84,1.,r);
    } else if(state.x<1.5) {
      float n=wind(vec2(p.x*3.+seed,p.y*2.-age*4.));
      float curve=p.y+.21*p.x*p.x+.23*(n-.5);
      float taper=1.-smoothstep(.33,1.,abs(p.x));
      float spine=wisp(curve,.19*taper);
      float ghost=wisp(curve-.43,.056)*n;
      float plume=exp(-3.5*abs(curve))*(.3+n);
      color=tint*(plume*2.4+1.2)+white*spine*3.9;
      alpha=(spine+ghost+.57*plume)*taper*decay;
    } else if(state.x>2.5){
      float arc=sin(seed)*.56*(1.-p.x*p.x);
      float line=abs(p.y-arc);
      float taper=1.-smoothstep(.29,1.,abs(p.x));
      float thread=1.-smoothstep(.015,.08+fwidth(line)*.8,line);
      color=mix(tint,white,.35*decay)*2.6;
      alpha=thread*taper*smoothstep(.04,.65,decay);
    } else {
      float d=abs(p.x*.91)+abs(p.y);
      float live=smoothstep(.06,.49,decay);
      color=tint*(2.4+4.6*decay)+white*3.6*decay*decay;
      alpha=live*(1.-smoothstep(.23,1.,d));
    }
    if(ink.w==5.) color*=vec3(.95,.79,.48);
    gl_FragColor=vec4(color,clamp(alpha,0.,1.)*state.w);
    #include <colorspace_fragment>
  }`;function zs(t,e,o){let a=o?14:54,l=new Jt,i=new Me(2,2);l.setIndex(i.index),l.setAttribute("position",i.attributes.position);let r=["center","birth","strike","pigment"].map(g=>{let s=new ga(new Float32Array(e*4),4,!1,a);return l.setAttribute(g,s.setUsage(ct)),s}),[n,d,c,y]=r,f=new we({defines:{COUNT:a+".0"},vertexShader:Ms,fragmentShader:ks,transparent:!0,depthWrite:!1,toneMapped:!1,blending:zt}),u=new ve(l,f);return u.frustumCulled=!1,u.visible=!1,u.name="Contact flares",u.renderOrder=9,t.add(u),g=>{let s=0;for(let{at:p,start:m,dir:x,seed:h,age:w,profile:z}of g)w>.63||(n.setXYZW(s,p.x,p.y,p.z,w),d.setXYZW(s,m.x,m.y,m.z,h),c.setXYZW(s,x.x,x.y,x.z,z.size*(o?.66:1)),y.setXYZW(s++,...z.tint,z.kind));if(l.instanceCount=s*a,u.visible=s>0,s)for(let p of r)p.needsUpdate=!0}}var ia=[1,.37,.031],Ss=[1,.09,.025],Ba=[.046,.67,1],Ce={hit:{kind:0,tint:ia,size:.76,shake:.009,ripple:.12},heavy:{kind:0,tint:ia,size:1.31,shake:.048,ripple:.53},hurt:{kind:1,tint:Ss,size:1.19,shake:.062,ripple:.51},guard:{kind:2,tint:Ba,size:1.28,shake:.061,ripple:.58},counter:{kind:3,tint:[.98,.73,.18],size:1.54,shake:.076,ripple:.73},bolt:{kind:4,tint:Ba,size:.53,shake:.003,ripple:0},graze:{kind:5,tint:ia,size:.46,shake:.006,ripple:.055},strike:{kind:5,tint:ia,size:.79,shake:.017,ripple:.17},break:{kind:5,tint:ia,size:1.16,shake:.039,ripple:.36},finish:{kind:5,tint:[1,.6,.105],size:1.54,shake:.06,ripple:.66},volley:{kind:4,tint:Ba,size:.88,shake:.014,ripple:.18}},Ha=12;function Ps(t,e,o){let{kind:a}=t;if(a==="hurt")return Ce.hurt;if(a==="parry")return Ce.guard;if(e.profile&&t.joint&&t.impact?.weight>0){let{weight:l,armored:i}=t.impact;return a==="finish"?Ce.finish:a==="bolt"&&!t.finisher&&l<.55?Ce.bolt:a==="cut"||i||l<.52?Ce.graze:l>=.75||a==="heavy"?Ce.break:Ce.strike}if(!(t.technique||t.impact===null)&&!(a!=="hit"&&a!=="heavy"&&a!=="bolt"&&a!=="cut")&&!(t.actor!==e.player&&t.actor?.side!=="hero"))return o||e.battle.attack?.id==="counter"||t.skill==="counter"?Ce.counter:a==="bolt"?t.finisher?Ce.volley:Ce.bolt:a==="heavy"?Ce.heavy:Ce.hit}function Fs(){return{start:new L,at:new L,local:new L,dir:new L,age:1}}function _s(t,e){let o=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,a=Array.from({length:Ha},Fs),l=zs(t,Ha,o),i={center:new L,age:1,strength:0},r=new Ue,n=new L,d=new L,c=0,y=!1,f;function u(){for(let p of a)p.age=1,p.joint=p.marker=p.surface=null;f=null,c=0,i.age=1,i.strength=0,y=!1,l(a)}function g(p,m,x,h){let w=a[c%Ha];w.seed=++c*1.97,w.age=0,w.profile=m;let z=m===Ce.hurt||m===Ce.guard,v=z?x.boss:p.actor??x.player;if(w.start.set(p.x,p.y,p.z),w.at.copy(w.start),w.surface=p.coat,w.vertex=p.vertex,w.joint=w.surface?null:p.joint,w.marker=z?x.player.chest:null,w.joint?w.local.copy(w.at).applyMatrix4(r.copy(w.joint.matrixWorld).invert()):w.marker&&w.local.subVectors(w.at,w.marker),v.chest?w.dir.subVectors(w.start,v.chest):w.dir.set(p.x-v.x,p.y-v.y-1.25,p.z-v.z),w.dir.normalize(),m.kind===5){let M=v.displayYaw??v.yaw,P=p.impact.side??1;w.dir.multiplyScalar(-.66),w.dir.x+=Math.cos(M)*P*.72,w.dir.z-=Math.sin(M)*P*.72,w.dir.y=p.impact.overhead?-.32:.41,p.kind!=="bolt"&&d.lengthSq()>.01&&w.dir.addScaledVector(d,.22)}else z&&h&&w.at.distanceToSquared(h.tip)<2.8&&h.velocity.lengthSq()>.1?w.dir.lerp(h.velocity,.76):!z&&m.kind!==4&&d.lengthSq()>.01&&w.dir.lerp(d,.78);return w.dir.lengthSq()<.01&&w.dir.set(Math.sin(v.yaw),.1,Math.cos(v.yaw)),w.dir.normalize(),(i.age>.14||i.strength<=m.ripple)&&(f=w,i.age=0,i.strength=m.ripple),m.shake}function s(p,m,x,h,w){i.age+=p;for(let P of a)P.age>.63||(P.age+=p,P.surface?P.surface.getVertexPosition(P.vertex,P.at).applyMatrix4(P.surface.matrixWorld):P.joint?P.at.copy(P.local).applyMatrix4(P.joint.matrixWorld):P.marker&&P.at.addVectors(P.local,P.marker));let{player:z}=m;d.setScalar(0),z.tip&&(y&&n.distanceToSquared(z.tip)<16&&d.subVectors(z.tip,n).normalize(),n.copy(z.tip)),y=!!z.tip;let v=0,M=!1;if(m.phase!=="entry"){for(let P of x){let S=Ps(P,m,w);!S||!Number.isFinite(P.x+P.y+P.z)||(v=Math.max(v,g(P,S,m,h)),M=!0)}if(w&&!M){let P=w.chest??{x:w.x,y:(w.y??0)+1.25,z:w.z};v=g(P,Ce.counter,m,h)}}if(f&&i.center.copy(f.at),!o)for(let P of a){if(P.age>.17)continue;let S=(P.profile.kind===5?6.5:11)*P.profile.size**2*Math.exp(-16*P.age);S<=e.intensity||(e.intensity=S,e.color.setRGB(...P.profile.tint),e.position.copy(P.at).addScaledVector(P.dir,-.26))}return l(a),o?0:v}return{update:s,reset:u,impulse:i}}var yi={clamp:{color:16763510,spark:17,speed:6,spread:ne,lift:3.2,light:6,ripple:.49},wrench:{color:16773069,spark:8,speed:8,spread:1.23,lift:2.6},fling:{color:16768671,spark:20,speed:12,spread:1.64,lift:4.8,light:4,ripple:.32},slam:{color:16754760,spark:43,speed:17,spread:ne,lift:6.8,light:19,ripple:1.28},bounce:{color:16760174,spark:12,speed:8,spread:3.6,lift:3.7,light:4}},As={color:16772309,spark:2,speed:2.9,spread:2.8,lift:1.3},js={color:16760424,spark:4,speed:5.2,spread:2.5,lift:2.2};function Is({floorAt:t},e,o,a,l){let i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,r=Ve(87341),n=[],d={age:1,center:new L,strength:0},c=new L,y=new L,f,u;function g(w,z,v){Object.hasOwn(yi,w)&&n.push({name:w,x:z.x,y:z.y??0,z:z.z,weight:G(v,.5,1.4)})}function s(w,z,v,M){let P=Math.round(z.spark*M*(i?.35:1)),S=t(w.x,w.z);for(let F=0;F<P;F++){let A=l(),k=v+(r()-.5)*z.spread,b=z.speed*M*(.35+r()*.65),W=.04+.21*r();A.x=w.x+Math.sin(k)*W,A.z=w.z+Math.cos(k)*W,A.y=w.y+.049+.094*r(),A.dx=b*Math.sin(k),A.dz=b*Math.cos(k),A.dy=z.lift*(.17+r()*.83),A.floor=S,A.fresh=!0,A.life=A.duration=.097+r()*(.082+.016*z.speed),A.hue=F%5?z.color:16774607,A.size=(.006+r()*.009)*M}}function p(w,{boss:z,grab:v}){let{x:M,y:P,z:S,name:F,weight:A}=w,k=yi[F],b=v?.yaw??z.yaw,W=Math.sign(v?.shake)||v?.side||1,_=F==="wrench"?z.yaw+W*ne*.25:b;if(s(w,k,_,A),k.ripple&&(d.age=0,d.strength=k.ripple*A,d.center.set(M,P+.18,S)),k.light&&!i&&a.intensity<k.light*A&&(a.position.set(M,P+.42,S),a.color.setHex(k.color),a.intensity=k.light*A),F==="slam"){o.strike(M,S,b,3.86*A,!1,!1);for(let I of[-1,1]){let j=Math.sin(b+I*1.18),V=Math.cos(b+I*1.18);y.set(M+.46*j,P,S+.46*V),e.scatter(y,j,V,.79*A)}}else F==="bounce"&&e.scatter(w,Math.sin(b),Math.cos(b),.64*A)}function m(w){if(!w||w.phase==="hold"){f=null;return}let{point:z,age:v,land:M}=w,P=w.phase==="ground";if(f!==w||u!==w.phase||P&&z.y>.64){f=w,u=w.phase,c.copy(z);return}let S=P?.21:.54,F=c.distanceTo(z);if(F>4){c.copy(z);return}let A=Math.atan2(z.x-c.x,z.z-c.z),k=Math.sin(A)*S,b=Math.cos(A)*S;for(let W=F;W>=S;W-=S)if(c.lerp(z,S/W),P){let _=G(1-(v-M)/.67),I=t(c.x,c.z);if(I===null||_<.15)continue;y.set(c.x,I,c.z),e.scrape(y,k,b,S,_),e.scatter(y,-k,-b,.54*_,!0),s(y,js,A+Math.PI,_)}else s(c,As,A+Math.PI,.8)}function x(w,z){d.age+=w;for(let v of n)p(v,z);n.length=0,m(z.grab)}function h(){f=null,n.length=0,d.age=1,d.strength=0}return{burst:g,update:x,reset:h,impulse:d}}var vi={evade:{color:7722495,sparks:8,power:.53,shake:0},win:{color:16774607,sparks:72,power:2.4,shake:.083},swipe:{color:16758857,sparks:10,power:.78,shake:.013},flood:{color:16757042,sparks:46,power:2.1,shake:.059}},Ws=new Map([["hit",.014],["heavy",.038],["hurt",.063],["parry",.075]]);function Cs(t,e,o,a,l){let i=Math.sin(e.yaw),r=Math.cos(e.yaw);function n(s,p){let m=a?.getObjectByName(s);return m?new L().setFromMatrixPosition(m.matrixWorld):new L(e.x+i*p,0,e.z+r*p)}let d=n("Chest",1.04),c=n("Pelvis",-.95),y=new L().subVectors(d,c);y.y=0,y.lengthSq()<.04&&y.set(i,0,r),y.normalize();let f=new L;function u(s,p,m){f.set(s.x+y.z*p,0,s.z-y.x*p);let x=t(f.x,f.z);x!==null&&(f.y=x,l(f,y.z*p,-y.x*p,m))}u(d,0,1.03),u(c,0,.73);for(let s of[-1,1])u(d,s*.68,.59),u(c,s*.46,.39);let g=Math.hypot(d.x-o.x,d.z-o.z);return .088*(1-Ae.smoothstep(g,3.4,22))}function qs(t,e){let{floorAt:o}=e,a=Ve(33921),l=bs(t,e,a),i=as(t,e,l),r=Jl(t,e),n=rs(l,i,r,o),d=Array.from({length:136},()=>({life:0})),c=yt(t,"Impact sparks",new Gt,new gt({transparent:!0,depthWrite:!1,blending:zt,toneMapped:!1}),d.length),y=new et,f=new he,u=new L,g=new L(0,1,0),s=new yo(16757331,0,5);t.add(s);let p=_s(t,s),m=Is(e,l,i,s,M),x=[],h,w=0,z=0,v=0;function M(){return d[z++%d.length]}function P(k,b,W,_=1){m.burst(k,b,_),k==="collapse"&&(h=b),(k==="land"||k==="counter"||Object.hasOwn(vi,k))&&x.push({name:k,point:b,attack:W})}function S({name:k,point:b,attack:W},_){if(k==="land"&&W?.caught)return;if(k==="swipe"||k==="land"?n.start(W,_)||(r.impact(W,b),w=Math.max(w,i.impact(W,b)??0)):k==="flood"&&r.impact(W,b),k==="land"){if(b===_.sun){let E=u.set(b.x,0,b.z);l.scatter(E,0,0,.86),w=Math.max(w,.047)}return}let I=k==="swipe",j=l.slash(),{color:V,sparks:C,power:q,shake:T}=vi[k],$=k==="evade"||k==="win"?.24:1.16,O=u.set(b.x,(b.y??0)+$,b.z);I&&j&&O.copy(j.tip);let Z=I&&j?Math.atan2(j.velocity.x,j.velocity.z):0,Y=o(O.x,O.z);for(let E=0;E<C;E++){let D=I?Z+(a()-.5)*1.2:a()*ne,H=(1.7+a()*5.4)*q,B=M();B.x=O.x,B.y=O.y,B.fresh=!0,B.z=O.z,B.dx=Math.sin(D)*H,B.dy=I?-a()*5:(a()*6.2-1.4)*q,B.dz=Math.cos(D)*H,B.floor=Y,B.life=B.duration=(I?.066:.14)+a()*.18*q,B.hue=V,B.size=.009+a()*.015}s.intensity<q*9&&(s.intensity=q*9,s.color.setHex(V),s.position.set(O.x,O.y+.19,O.z)),k==="flood"&&(w=Math.max(w,T)),v=Math.max(v,T)}function F(k,b,W){s.intensity*=Math.exp(-17*k);let _=h?Cs(o,h,b.player,W?.root,l.scatter):0;h=null,m.update(k,b);let I=l.update(k,b,W),j=l.events(b);if(w=Math.max(I,_),v=Math.max(v*Math.exp(-14*k),w),b.hunt&&!b.integrated){p.reset(),s.intensity=0;for(let C of j)v=Math.max(v,Ws.get(C.kind)??0)}else{let C;for(let q of x)q.name==="counter"?C=q.point:S(q,b);w=Math.max(w,n.update(k,b)),v=Math.max(v,w),v=Math.max(v,p.update(k,b,j,l.slash(),C))}i.update(k,b.profile?j:b.battle.events),r.update(k,b),x.length=0;let V=0;for(let C of d){if(C.life<=0)continue;let q=C.fresh?0:k;if(C.fresh=!1,C.life-=q,C.life<=0)continue;C.x+=C.dx*q,C.z+=C.dz*q,C.y+=C.dy*q,C.dy-=q*23,C.floor!==null&&C.y<C.floor&&o(C.x,C.z)===C.floor&&(C.y=C.floor+.013,C.dy*=-.28,C.dx*=.67,C.dz*=.67);let T=G(1.8*C.life/C.duration);u.set(C.dx,C.dy,C.dz);let $=Math.min(.21,u.length()*.015);y.position.set(C.x,C.y,C.z),y.scale.set(C.size*T,T*$,C.size*T),y.quaternion.setFromUnitVectors(g,u.normalize()),y.updateMatrix(),c.setMatrixAt(V,y.matrix),c.setColorAt(V++,f.setHex(C.hue).multiplyScalar(T*1.84))}return qe(c,V),j}function A(){l.reset(),n.reset(),m.reset(),p.reset(),i.reset(),r.reset(),x.length=0,h=null;for(let k of d)k.life=0;w=v=s.intensity=z=0,qe(c,0)}return{burst:P,slash:l.slash,get impulse(){if(m.impulse.age<.36)return m.impulse;let k=p.impulse,b=r.impulse;return k.age<.36&&k.strength>0&&(b.age>.14||k.strength>=b.strength)?k:b},update:F,reset:A,get ground(){return w},get shake(){return v}}}var Vs=`
  varying vec3 wall;
  void main(){
    wall = (modelMatrix * vec4(position,1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(wall,1.);
  }
`,Ts=Te+`
  varying vec3 wall;
  uniform vec2 hero;
  uniform float seconds, charge;
  void main(){
    float proximity=1.-smoothstep(.52,4.5,length(wall.xz-hero));
    float front=smoothstep(2.8,6.5,length(cameraPosition.xz-wall.xz));
    float pulse=.24+proximity*.65+charge*.31;
    float h=max(0.,wall.y);
    vec2 p=wall.xz*1.4;
    vec2 tangent=normalize(vec2(-p.y,p.x));
    vec2 q=p+tangent*(seconds*-1.2-h*1.76);
    float swells=wind(p*.48+vec2(.26,-.37)*seconds);
    float ripple=wind(q*2.3+vec2(0.,h*2.2-seconds*.93));
    float crest=(.08+.53*swells*swells+.15*ripple)*pulse;
    float flare=exp(-h*4.8/(crest+.064));
    float arc=wisp(h-crest,.008)*smoothstep(.28,.72,swells);
    float heat=exp(-h*1.5/(crest+.06))*ripple;
    float veil=1.-smoothstep(.04,1.,h);
    vec3 gold=vec3(3.4,1.31,.22)*flare+vec3(1.8,.45,.06)*heat;
    gold+=vec3(2.2,1.36,.48)*(.35+pulse)*arc;
    gl_FragColor=vec4(gold,front*veil*(.55+.4*proximity+.13*charge));
    #include <colorspace_fragment>
  }
`;function Rs(t,{radius:e}){let o={seconds:{value:0},charge:{value:0},hero:{value:new Qt}},a=new we({uniforms:o,vertexShader:Vs,fragmentShader:Ts,transparent:!0,depthWrite:!1,blending:zt,side:Ie,forceSinglePass:!0}),l=new ve(new ma(e+.23,e+.065,1.15,224,1,!0),a);return l.name="Brass rim · heat",l.position.y=.575,t.add(l),(i,r)=>{l.visible=i.integrated&&i.phase==="fight",o.seconds.value=i.time,o.charge.value=r,o.hero.value.set(i.player.x,i.player.z)}}function Us(t,{bridgeStart:e,radius:o},a){if(!a?.runClip)return()=>{};let l=a.root.getObjectByProperty("name","Root"),i=a.root.getObjectsByProperty("isSkinnedMesh",!0).find(s=>s.material.name==="Sable"),r=l.clone(),n=new Map;r.traverse(s=>{s.isBone?(s.matrixWorldAutoUpdate=!0,n.set(s.name,s)):s.visible=!1});let d=new Lr(i.skeleton.bones.map(s=>n.get(s.name)),i.skeleton.boneInverses),c=new Dt;c.name="Lion · returning shadow";let y=new gt({color:1576734,side:Ie});y.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed.x -= .61 * transformed.y;`)};let f=new Pi(i.geometry,y);f.frustumCulled=!1,f.bind(d,i.bindMatrix),c.add(r,f),t.add(c);let u=new go(c),g=u.clipAction(a.runClip).play();return g.paused=!0,(s,p)=>{if(c.visible=p>0,!c.visible)return;let m=p*7.63,x=Math.max(1,Math.hypot(s.x,s.z-o)),h=Math.atan2(-s.x,o-s.z),w=Math.min(m/x,1),z=ie(s.z,o,w)+Math.max(m-x,0);if(c.visible=z<e,!c.visible)return;let v=.225*R(p/.18);c.position.set(ie(s.x,0,w),.052,z),c.rotation.y=h*(1-R((m-x+1.28)/2.56)),c.scale.set(v,.005,v),g.time=m/.98%1*a.runClip.duration,u.update(0)}}function Ls(t,e,o){let a=Us(t,e,o),l=new L,i,r=[-1,1].map(n=>{let d=new Dt,c=new Ca(.54,24,18,0,Math.PI);c.rotateY(n*Math.PI*.5);let y=new ve(c,new gt({color:591388,side:Ie})),f=new ve(new $r(.54,28),new gt({color:16767610,side:Ie,toneMapped:!1}));return f.rotation.y=Math.PI*.5,d.add(y,f),t.add(d),{part:d,side:n}});return(n,d,c)=>{let y=!n.hunt&&n.phase==="victory";y||(i=void 0),y&&i!==n&&(i=n,n.sun?l.set(n.sun.x,.7,n.sun.z):l.copy(d));let f=n.endAge,u=y&&f<1.23;for(let{part:g,side:s}of r){if(g.visible=u,!u)continue;let p=R(f/.62);g.position.copy(l),g.quaternion.copy(c.quaternion),g.translateX(s*(.012+p*.94)),g.translateY(.57*p-.68*f*f),g.rotateY(-s*.82*p),g.rotateZ(s*.61*p),g.scale.setScalar(.81*(1-R((f-.42)/.81)))}a(l,y?f-.43:0)}}var wi=new Map([["vice",["Jaw"]],["hunt-bite",["Jaw"]],["horn-hook",["Head"]],["shoulder-roll",["Upper_FL","Upper_FR"]],["furrows",["Paw_FL","Paw_FR"]],["mule-kick",["Paw_HL","Paw_HR"]],["headlong",["Head"]],["hunt-rush",["Head"]],["pounce",["Paw_FL","Paw_FR"]],["hunt-pounce",["Paw_FL","Paw_FR"]],["bank-shot",["Paw_FL","Paw_FR"]],["cutoff",["Upper_FL","Upper_FR"]],["overrun",["Paw_HL","Paw_HR"]],["tail-scythe",["Tail_17"]],["sundial",["Tail_17"]],["skewer",["Tail_17"]],["stone-skip",["Tail_17"]],["fault-line",["Tail_17"]],["black-noon",["Paw_FL","Paw_FR"]],["the-long-jump",["Paw_FL","Paw_FR"]],["gutter",["Head"]],["sun-dog",["Jaw"]]]);function $s(t,e){if(!t)return()=>{};let o=new Map,a=new Set([...wi.values()].flat());for(let i of a){let r=t.root.getObjectByName(i);if(!r)continue;let n=Array.from({length:14},()=>new L);o.set(i,{bone:r,points:n})}let l;return i=>{let r=wi.get(i?.key);if(!r)return;let n=i.active>.37?.11:.19,d=i.wind-i.elapsed,c=R(1-d/(i.key==="bank-shot"||i.key==="the-long-jump"?i.wind*.7:.51));for(let y of r){let f=o.get(y);if(!f)continue;let{points:u,bone:g}=f;if(l!==i)for(let s of u)s.t=-1/0;if(i.elapsed!==u[0].t){let s=u.pop();g.getWorldPosition(s),s.t=i.elapsed,u.unshift(s)}for(let s=1;s<u.length;s++){let p=(1-(i.elapsed-u[s].t)/n)*c;if(p<=0||!Number.isFinite(p))break;let m=(i.key==="tail-scythe"?.087:.057)*p;e(u[s-1],u[s],m,i.key==="tail-scythe"?7532031:16762233,p*.92)}}l=i}}function Os({radius:t},e,o){let a=e.track.yaw,l=G((e.elapsed-.62)/.19);if(l)for(let i=0;i<152;i++){let r=(i*.617+e.elapsed*(1+i%3))%1,n=st(e.track,a,e.wave+Math.sin(i)*ho.width*.4,t*Math.sin(i*71.15)),d=.021*(1-r)*l;n.x**2+n.z**2>t*t||o.add(n.x,.06+.42*r,n.z,d,d*11,d,-.94,a,0,i%3?16761449:6614015,1.38)}}function Ys(t,e,o){let{radius:a}=t,l=Ve(34187),i=Array.from({length:108},()=>({shift:l(),phase:l(),speed:l()*7+4,width:l()*.015+.006,spin:l()*6.28})),r=[],n=[];function d(u){uo(u)||r.push(u)}let c,y,f=0;return(u,g)=>{if((g.phase!=="fight"||g.time<f)&&(n.length=0,c=void 0),f=g.time,r.length=0,u&&!u.shade&&Ei(t,u,d),r.length){let p=u.elapsed>=u.wind&&u!==c;p&&(c=u,y=g.time,n.length=0);let m=G(u.elapsed/u.wind),x=Math.round(14+94*R(m)),h=.092+.54*R((m-.34)/.64);for(let w=0;w<x;w++){let z=i[w],v=r[w%r.length],M=v.shape==="arc",P=M?2*v.outer*v.arc:v.length,S=(z.phase+u.elapsed*(1.3+z.shift))%1,F=(z.shift+u.elapsed*z.speed/Math.max(P,1.5))%1,A=z.phase*.14,k=M?v.yaw+v.arc*(2*F-1):v.yaw,b=M?st(v,k,v.outer-A):st(v,k,v.length*F,Math.sign(z.phase-.5)*(v.width-A));if(b.x*b.x+b.z*b.z>a*a)continue;let W=M?k+Math.PI*.5:k,_=v.active?1:h,I=4*S*(1-S),j=z.width*I,V=v.kind==="low"?12185087:w%4?16756040:16772541;e.add(b.x,.05+I*z.phase*(.043+_*.22),b.z,j,j*(3+z.speed*.68),j,1.4-.28*S,W,0,V,_*I);let C=u.key==="fault-line"&&v.shape==="strip";p&&!C&&v.active&&n.length<37&&w%2&&n.push({x:b.x,z:b.z,angle:z.spin,speed:z.speed*.26,rise:z.phase*3.64+1.34,size:z.width*4.81,hue:V})}}if(!n.length)return;let s=g.time-y;if(s>.52){n.length=0;return}for(let p of n){let m=.04+p.rise*s-10*s*s;if(m<.017)continue;let{x,z:h}=st(p,p.angle,p.speed*s),w=p.size*(1-R(s/.5));o.add(x,m,h,w,w*.49,w*.71,s*14.36,p.angle,s*8.76,14335910),e.add(x,m+w*.52,h,w*.26,w*.7,w*.21,s*16,p.angle,0,p.hue,.87*(1-R(s/.25)))}}}function Xs(t,e,o,a,l,i){let r=Ys(t,a,i),n=$s(e,o),d=e?.root.getObjectByName("Tail_17"),c=new L,y=new L;return(f,u)=>{if(r(f,u),!f)return;n(f);let g=G(f.elapsed/f.wind);if(f.key==="tail-scythe"||f.key==="sundial"){let s=f.key==="tail-scythe",p=s?R((g-.58)/.47):g,m=f.direction+ie(-f.arc,f.arc,p),x=st(f.origin,m,f.reach);if(s&&d?d.getWorldPosition(c):c.set(f.origin.x,.09,f.origin.z),y.set(x.x,s?.18:.09,x.z),o(c,y,s?.043:.062,s?6937855:16761449,s?p:.87),s)for(let h=0;h<52;h++){let w=(h*.618+f.elapsed*3)%1,z=st(f.origin,m-w*.61,f.reach*(1-.17*(h*.482%1))),v=.024*(1-w);a.add(z.x,.06+.29*w,z.z,v,v*6,v,1.49,m,0,7533567,p)}}if(f.key==="black-noon"&&!f.resolved&&Os(t,f,a),f.key==="pinwheel"){let s=f.axis+f.side*1.68*f.progress;for(let p=0;p<3;p++)l.add(0,1.27,0,1.25,1.25,1.25,Math.PI/2+p*.27,s+p*2.08,0,16761449,1.14)}}}function Zs(t,e){let{radius:o}=e,a=Ve(58960),l=e.leafSprite(t,a),i=new Me(1,1,2,1).rotateX(-Math.PI/2);i.attributes.position.setY(1,.11),i.attributes.position.setY(4,.058);let r=yt(t,"Lion · windblown leaves",i,new Et({map:l,alphaTest:.41,side:Ie,emissive:1180674}),384);r.receiveShadow=!0;let n=new et,d=new he(.85,.022,.005),c=new he(1.6,.28,.009),y=new he(2.5,1.25,.18),f=Array.from({length:r.instanceMatrix.count},()=>({a:a(),b:a(),c:a(),spin:a()*ne,ember:d.clone().lerp(c,a()**.59),leaf:d.clone().multiplyScalar(.43+a()*.77)})),u=0;function g(h,w,z,v,M,P,S,F){let A=h.x+Math.sin(w)*z+Math.cos(w)*v,k=h.z+Math.cos(w)*z-Math.sin(w)*v;A*A+k*k>(o+1.8)**2||(n.position.set(A,M,k),n.scale.setScalar(P),n.rotation.set(S,S*2.39,S*.67),n.updateMatrix(),r.setMatrixAt(u,n.matrix),r.setColorAt(u,F),u++)}let s=f.slice(0,91);function p(h){for(let w of s){let z=((w.a+h.elapsed*(.69+.25*w.c))%1)**1.68,v=w.spin+h.elapsed*7.8,M=(1-z)*2.04;g(h.origin,h.direction,11-z*9,M*Math.sin(v+z*3.2),.15+z*1.24+w.b*.37,(.19+.17*w.b)*R((1-z)/.21)*R(z/.063),v,w.leaf)}}function m(h){for(let w of h.zones){if(w.shape!=="strip")continue;let z=Math.max(0,Math.round(w.length*4.96));for(let v=0;v<z;v++){let M=f[v],P=M.spin+h.elapsed*(4.5+M.b*2),S=w.length*M.a*.43-h.elapsed*5.7;g(w,w.yaw,w.length*M.a,(Math.sin(P)*.47+Math.cos(S)*.49)*w.width,.31+M.c*2.41+.19*Math.cos(P)+.11*Math.sin(S),(.19+M.b*.23)*R(h.winding/.37),P,uo(w)?M.leaf:M.ember)}}}function x(h){let w=R((h.winding-.93)/.07)+R(h.progress)*5.5,z=Math.min(h.elapsed,.34)+w;for(let v of f){let M=v.spin,P=(.33+.67*v.a)*10+w*(3+1.9*v.b);g(h.origin,M,P,.48*Math.sin(M+z*6),.41+v.c*2.5+.37*Math.cos(z*3.4+M),(.18+.13*v.b)*R(h.elapsed/.21)*R((1-h.progress)/.17),z*3.6+v.spin,v.leaf)}}return h=>{if(u=0,h?.key==="inhale"&&p(h),h?.key==="falling-leaf"){let w=h.objects[0];n.position.set(w.x,w.y,w.z),n.rotation.set(1.49,w.yaw,Math.cos(h.winding*ne*2)*.74,"YXZ"),n.scale.setScalar(2.21),n.updateMatrix(),r.setMatrixAt(u,n.matrix),r.setColorAt(u,y),u++}h?.key==="red-wind"&&m(h),h?.key==="last-breath"&&x(h),qe(r,u)}}var Es=rn,Ns=Te+`
  varying vec4 light;
  varying vec4 ribbon;
  uniform float seconds;

  void main(){
    float x=ribbon.x;
    float s=ribbon.z;
    float seed=ribbon.w;
    float flow=s*1.2-seconds*8.1;
    float eddy=wind(vec2(flow*.71+seed,x*1.6+seconds*.7));
    float edge=1.-smoothstep(.55,1.,abs(x));
    float taper=smoothstep(0.,.08,ribbon.y)*smoothstep(0.,.06,1.-ribbon.y);
    #ifdef WAKE
      float whorl=wind(vec2(flow+eddy*2.8,x*4.1+seed+seconds*.92));
      float lace=wind(vec2(flow*2.7-eddy*3.,x*8.+seed+whorl*3.));
      float smoke=eddy*.36+whorl*.47+lace*.17;
      float spiral=abs(x+(whorl-.5)*.56+(lace-.5)*.22);
      float body=smoothstep(.07,.52,smoke-spiral*.34);
      float heat=smoothstep(.41,.77,smoke)*smoothstep(.2,.64,spiral);
      vec3 soot=mix(vec3(.006,.004,.017),vec3(.057,.022,.082),smoke*smoke);
      gl_FragColor=vec4(soot+light.rgb*heat*.52,body*light.a*edge*taper);
    #else
      float fleck=wind(vec2(flow*2.83+seed,eddy*2.+x*.66));
      float arc=x+.11*(eddy-.5);
      float filament=wisp(arc,.079+.04*fleck);
      float heat=exp(-abs(arc)*7.1);
      float fork=wisp(x+.67*(fleck-.5),.033)*eddy*eddy;
      float pulse=pow(.5+.5*cos(flow*.85+seed),6.);
      float outer=exp(-2.5*abs(x))*(.17+.25*eddy);
      float f=filament*.83+heat*.53+fork+outer;
      vec3 c=mix(light.rgb,vec3(1.29,1.18,.93),filament*.67+heat*.24);
      float intensity=(.57+.41*fleck+.63*pulse)*f*light.a;
      gl_FragColor=vec4(c,clamp(intensity*(.46+.54*taper)*edge,0.,1.));
    #endif
    #include <colorspace_fragment>
  }
`;function xi(t,e){let o=e?32:64,a=e?24:52,l=new Me(2,2,a),i=new Jt;i.setIndex(l.index),i.setAttribute("position",l.attributes.position),i.setAttribute("uv",l.attributes.uv);let[r,n,d,c]=["rootPoint","tipPoint","helix","energy"].map(m=>{let x=new ga(new Float32Array(4*o),4);return x.setUsage(ct),i.setAttribute(m,x),x}),y=new we({defines:{SEGMENT_STEP:1/a,WAKE:e},uniforms:{seconds:{value:0}},transparent:!0,side:Ie,forceSinglePass:!0,depthWrite:!1,toneMapped:!1,blending:e?Or:zt,vertexShader:Es,fragmentShader:Ns}),f=new ve(i,y);f.name=e?"Lion · eclipse wakes":"Lion · solar filaments",f.visible=!1,f.frustumCulled=!1,f.renderOrder=e?4:6,t.add(f);let u=new he,g=0;function s(m,x,h,w,z,v,M,P=0,S=1.47){if(g>=o||w<.006)return;let F=Math.hypot(m.x-x.x,m.y-x.y,m.z-x.z);if(F<.04)return;let A=e?0:Math.min(z*.65,F*.035);r.setXYZW(g,m.x,m.y,m.z,z),n.setXYZW(g,x.x,x.y,x.z,A),d.setXYZW(g,v,M,S*2*Math.PI,P),u.setHex(h),c.setXYZW(g,u.r,u.g,u.b,w),g++}function p(m){f.visible=g>0,i.instanceCount=g,g&&(y.uniforms.seconds.value=m,r.needsUpdate=n.needsUpdate=d.needsUpdate=c.needsUpdate=!0),g=0}return{add:s,flush:p}}function Gs(t={value:-1}){return new we({toneMapped:!1,uniforms:{seconds:{value:0},sunAge:t},vertexShader:`
      varying vec3 p;
      varying float facing;
      void main() {
        p=position;
        vec4 point=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);
        facing=dot(-normalize(point.xyz),n);
        gl_Position=projectionMatrix*point;
      }
    `,fragmentShader:Te+`
      varying vec3 p;
      varying float facing;
      uniform float seconds;
      uniform float sunAge;
      void main() {
        vec3 local=normalize(p);
        vec2 flow=vec2(local.x+local.z*.81,local.y+local.x*.16);
        float eddy=wind(flow*3.+vec2(seconds*.82,0.));
        float soot=wind(flow*vec2(8.,19.)+vec2(seconds*1.9,eddy*3.7));
        float rim=pow(1.-clamp(facing,0.,1.),3.3);
        float lava=pow(soot,4.)*smoothstep(.33,.87,eddy);
        vec3 c=vec3(.003,.002,.013)+vec3(.034,.007,.065)*soot*eddy;
        c+=vec3(.83,.13,.03)*lava*(.22+rim);
        c+=vec3(1.53,.66,.13)*rim*(.37+.92*eddy);
        if(sunAge>=0.){
          float heat=smoothstep(.06,.96,facing*.71+eddy*.27+soot*.24);
          c=mix(vec3(1.,.17,.015),vec3(1.,.97,.77),heat);
          c+=vec3(.31,.37,.17)*(lava+rim);
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `})}function bi(t){let e=new da(1,t),o=e.getAttribute("position"),a=new L;for(let l=0;l<o.count;l++){a.fromBufferAttribute(o,l);let{x:i,y:r,z:n}=a,d=Math.sin(i*5.1+n*2.94)*Math.sin(r*4.3-n*3.81)+.37*Math.sin(i*13.3+n*8.17+r*9),c=1/Math.max(.99,Math.abs(r-.32*i)*1.24,Math.abs(.53*i+.85*n)*1.41,.96*i-.77*n,.56*r-1.22*n,-1.09*i-.84*r);a.multiplyScalar(c*(1+.12*d)),o.setXYZ(l,a.x*.93+.17*a.y,a.y+.14*a.z,a.z)}return e.computeVertexNormals(),e}function Qs(){let t=new Ne({roughness:.44,metalness:.33,flatShading:!0});return t.onBeforeCompile=e=>{let o=`varying vec3 mineral;
varying float cut;
`;e.vertexShader=o+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      mineral=position;
      cut=float(gl_InstanceID)*3.482;
    `),e.fragmentShader=o+Te+e.fragmentShader.replace("#include <emissivemap_fragment>",`
       #include <emissivemap_fragment>
       {
         vec2 q=vec2(mineral.x+mineral.z*.54,mineral.y-mineral.z*.65)+cut;
         float rock=wind(q*3.7);
         float detail=wind(q*14.6+1.7*rock);
         float chips=wind(q*52.+detail*1.47);
         float surface=.58*rock+.28*detail+.14*chips;
         float split=abs(fract(q.x*.93+q.y*.41+surface*.61)-.5);
         float branch=abs(fract(q.y*1.21-q.x*1.46+detail*.23+rock*.29)-.5);
         float seam=min(split,branch+.34*max(0.,.52-surface));
         float thread=wisp(seam,.014);
         float heat=pow(max(0.,1.-seam*3.42),3.);
         float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
         diffuseColor.rgb*=vec3(.052,.024,.11)*(.39+1.4*surface);
         vec3 lava=vec3(.58,.039,1.44)*(.81*heat+2.4*thread)+vec3(1.6,.55,.26)*thread;
         totalEmissiveRadiance+=lava*smoothstep(.05,.77,surface)+vec3(.52,.084,1.23)*edge*(.26+.81*surface);
       }
    `)},t}var rt=16751130,Da=7595263,We=16731154,Ja=12737023;function be(t,e,o,a,l){return t.set(e.x+Math.sin(o)*a,l,e.z+Math.cos(o)*a)}function Bs(t,{gateHeight:e,innerRing:o,outerRing:a,radius:l},i){let r=xi(t,!1),n=xi(t,!0),d=new L,c=new L,y=new L,f=new L,u=new L,g=new L;function s(v,M,P,S,F,A=0){r.add(v,M,P,S,.19+F*.14,A,F*.13);for(let k=0;k<2;k++)r.add(v,M,P,S*.72,.14+F*.09,A,F,Math.PI*k,1.86)}function p(v,M,P,S,F,A){n.add(v,M,P,S*.86,F,A,F*.19),r.add(v,M,P,S*.86,F*.19,A,F*.29,.7,1.21),r.add(v,M,P,S*.48,F*.15,A,F*.48,3.97,1.72)}function m(v,M,P,S,F,A,k,b){for(let W=0;W<b;W++){let _=A+ne*W/b;be(d,v,_,P,M),be(c,v,_+ne/b,P,M),r.add(d,c,S,F,.21,k*(.61+.31*Math.sin(_*3)),.21,_,1.12)}}function x(v,M,P,S,F,A,k){let b=G(P-.32);u.lerpVectors(v,M,P),g.lerpVectors(v,M,b),u.y+=4*S*P*(1-P),g.y+=4*S*b*(1-b),i(u,F,k),p(g,u,We,A,F*1.14,S*(P-b)**2)}function h(v,M,P,S){let F=v.elapsed,A=R((v.winding-.22)/.68);for(let k=0;k<v.objects.length;k++){let b=v.objects[k];if(b.type==="orb"){if(v.key==="black-rain"){let W=1-G((b.y-.29)/6.53),_=Math.sin(b.x*2.17+b.z*8.34)*Math.PI;be(f,b,_,2.2,6.82+.54*Math.sin(_+F*3)),x(f,y.set(b.x,.29,b.z),W,.97,b.size*A,P,S);continue}if(v.key==="sunspots"){if(f.set(v.gate.x,e,v.gate.z),x(f,b,R(v.winding),7.55,b.size,P*(1-R(v.progress/.28)),S),v.live){let W=v.zones[k*2+1].outer;m(b,.16,W,We,P*.74,F,.62,8)}continue}if(i(b,b.size,S),v.key==="black-marble"||v.key==="orbit"||v.key==="fracture"){let W=v.key==="orbit"?Math.atan2(b.x-v.origin.x,b.z-v.origin.z)+v.side*Math.PI/2:Math.atan2(b.x-v.origin.x,b.z-v.origin.z),_=Math.min(9,2.4+b.size*4)*R(v.progress/.18);be(d,b,W,-_,b.y+b.size*.49),p(d,b,Ja,P,b.size*1.32,.46),v.key==="orbit"&&s(M,b,We,P*.73,.27,.68)}if(v.key==="false-moon"){let W=R((v.winding-.27)/.73),_=v.zones[0].outer;for(let I=0;I<5;I++){let j=ne*I/5+F*1.62;be(d,b,j,_*(1-R(v.progress)),.09),be(c,b,j+1.8,b.size*.91,b.y),p(d,c,We,P*W*.87,1.15,1.24)}m(b,b.y,2.81,rt,P*W,-F,1.16,8)}}}if(v.key==="fracture"&&v.objects.length===2){let k=v.zones.at(-1).kind==="low"?Da:We;s(v.objects[0],v.objects[1],k,P,.16)}if(v.key==="shadow-bite")for(let k of v.zones)be(d,k,k.yaw,0,.22),be(c,k,k.yaw,k.length,.61),p(d,c,Ja,P,1.34,.86)}function w(v,M,P,S){let F=v.gate;if(!F)return;let A=R(v.elapsed/.61);d.set(F.x,e,F.z).lerp(M,1-A),d.y+=2.52*Math.sin(A*Math.PI);let k=R((S-.61)/.39);if(v.key==="black-noon"||v.shade){let b=v.key==="black-noon"?Da:rt;if(s(M,d,b,P*(.27+.52*k),.86,1.28),v.other&&s(M,c.set(v.other.x,e,v.other.z),rt,P*k,.87,2.14),v.shade){let W=F.yaw+Math.PI;for(let _=0;_<7;_++){let I=W+(_-3)*.25+.12*Math.sin(v.elapsed*5+_);be(c,F,I,l*(.5+.47*k),.25),r.add(d,c,rt,P*k*.42,.45,1.78,.6,_)}}}if((v.key==="bank-shot"||v.key==="the-long-jump")&&v.flight){let b=v.ascent.gate,W=R((v.elapsed-v.ascent.peak+.24)/.35);for(let _=-1;_<=1;_+=2)be(d,b,F.yaw+_*Math.PI/2,2.33,e),be(c,M,F.yaw+_*Math.PI/2,.79,M.y),p(d,c,rt,P*W,1.1,2.07)}if(v.key==="needles-eye"&&(c.set(v.target.x,.21,v.target.z),s(d,c,rt,P*(.19+.77*k),.98-.76*k),v.live))for(let b=0;b<8;b++)be(y,v.target,ne*b/8,2.12,.14),r.add(c,y,We,P,.38,2.52,.24,b);if(v.key==="scissors")for(let b=0;b<v.walls.length;b++){let{gate:W}=v.walls[b];d.set(W.x,e,W.z),s(d,v.objects[b],rt,P*(.31+.62*k),.47)}}function z(v,M,P,S,F){let A=v.elapsed;if(v.key==="halo"||v.key==="duskfall"){let k=v.key==="halo"?a:o,b=v.key==="halo"?.17:v.ceiling;if(m(Je,b,k,rt,S*F,A*.22,1.32,16),v.key==="halo"&&m(Je,.21,o,We,S*F,-A*.28,2.15,12),v.key==="duskfall")for(let W=0;W<9;W++){let _=A*.49+ne*W/9;be(d,Je,_,o,b),be(c,Je,_+.69,o*.17,b+.67),p(c,d,We,S*.83,1.35,.51)}}if(v.key==="thunderhead"||v.key==="molt"||v.key==="high-water"){let k=v.zones[0],b=k.kind==="low",W=S*(v.live?1:.29*F),_=b?20:12;for(let I=0;I<_;I++){let j=k.yaw-k.arc+2*k.arc*I/_,V=k.outer;be(d,k,j,V,.21),be(c,k,j+2*k.arc/_,V,.21),r.add(d,c,b?Da:We,W,.27,b?.09:.49,b?.047:.24,I)}}if((v.key==="glass-house"||v.key==="tax-of-light")&&(d.set(v.focus.x,v.key==="glass-house"?2.1:.78,v.focus.z),v.key==="tax-of-light"?s(d,c.set(M.player.x,M.player.y+.79,M.player.z),We,S,.36,.73):(s(P,d,We,S*.41,.32,2.16),m(v.target,3.45*F,v.cageRadius,We,S*.72,A*.32,.43,12))),v.key==="red-wind"||v.key==="meridian"||v.key==="compass-rose"||v.key==="pinwheel")for(let k of v.zones){if(uo(k)||k.length<.08)continue;let b=v.key==="meridian"?2.18:1.1;be(d,k,k.yaw,0,b*.28),be(c,k,k.yaw,k.length,b),s(d,c,v.key==="red-wind"?We:rt,S*(.14+.56*F),.36,b*.62)}if(v.key==="inhale"||v.key==="last-breath"){let k=v.key==="inhale";for(let b=0;b<7;b++){let W=v.direction+(b-3)*(k?.081:.16);be(d,v.origin,W,1.81,1.56),be(c,v.origin,W,k?v.reach:16,.39+Math.sin(b*4+A*3)*.31),p(k?c:d,k?d:c,k?Ja:We,S*F*.48,1.17,.16)}}if(v.key==="skewer"||v.key==="falling-leaf"){let k=v.objects[0];d.set(k.x,k.y+3.28,k.z),s(d,k,rt,S,.64*(1-F*.76))}if(v.key==="broadside"||v.key==="gutter"||v.key==="stone-skip")for(let k of v.objects){if(v.key==="stone-skip"&&!v.live)continue;let b=v.key==="stone-skip"&&k.size<.5,W=b?Math.atan2(k.x-v.end.x,k.z-v.end.z):k.yaw,_=b?Math.min(2.1,Math.hypot(k.x-v.end.x,k.z-v.end.z)):Math.min(4.3,v.progress*18);be(d,k,W,-_,k.y+.36),p(d,k,We,S*.78,.64,.12)}}return(v,M,P,S)=>{if(M){let F=R(M.elapsed/M.wind),A=R((M.wind+M.active-M.elapsed)/.12),k=R(M.elapsed/.19)*A;M.extra&&(h(M,P,k,S),z(M,v,P,k,F)),w(M,P,k,F)}r.flush(v.time),n.flush(v.time)}}function Hs(t,e){let o=t(),a=(r,n,d)=>[Math.sin(r)*n,d,Math.cos(r)*n],l=16,i=ne/l;for(let r=0;r<l;r++){let n=r*i+.013,d=n+i-.026,c=.92+.08*e(),y=.064+.042*e(),f=r%2?.34:.16,u=e()*21,g=[a(n,f,y),a(n,c-.09,y),a(d,c-.08,y),a(d,f,y)],s=[a(n,f,0),a(n,c,0),a(d,c,0),a(d,f,0)],p=[a(n,f,-.12),a(n,c-.03,-.11),a(d,c-.08,-.14),a(d,f,-.12)];o.stone(g,.76+.24*e(),u);for(let m=0;m<4;m++){let x=(m+1)%4;o.stone([g[m],s[m],s[x],g[x]],.62,u),o.stone([s[m],p[m],p[x],s[x]],.23,u)}o.stone(p.reverse(),.32,u)}return o.geometry()}function Ds(t,e,o,a,l,i){let r=Ve(1893),n=Bi(t,e),d=o(t,"slabs",Qi(e.surfaces,r,7),n,24),c=o(t,"discs",Hs(e.surfaces,r),n,1),y=new L(0,1,0),f=new se().setFromAxisAngle(new L(1,0,0),-Math.PI/2),u=new tt(0,0,0,"YXZ"),g=new se,s=new se,p=Array.from({length:43},()=>({height:.66+r()*.44,depth:.81+r()*.27,yaw:(r()-.5)*.67,pitch:.12+.29*r(),offset:(r()-.5)*.19}));function m(z,v,M,P,S,F){a.add(z,.026,v,P,S,1,-Math.PI/2,M,0,16777215,F)}function x(z){if(!z.live)return;let v=Math.sin(z.direction),M=Math.cos(z.direction),P=7,S=z.count-z.zones.length,F=(P-1)/2;for(let A=0;A<z.zones.length;A++){let k=z.zones[A];if(!k.active)break;let b=2*k.width/P,W=ao(k.rise*.78);if(W<.001)continue;let _=W*(.42+.74*k.rise);for(let I=0;I<P;I++){let j=p[((S+A)*P+I)%p.length],V=(I-F)*b,C=(.5+j.offset)*k.length,q=k.x+V*M+C*v,T=k.z-V*v+C*M;if(q*q+T*T>e.radius**2)continue;let $=I-F,O=(1-.16*Math.abs($))*j.height*W*(i?1.12:1.94),Z=z.direction+j.yaw*(Math.abs($)===F?.8:3.3),Y=j.offset<0?-1:1;m(q,T,z.direction,b,k.length*.85,W),d.add(q,O-.05,T,b*1.21,O+.38,k.length*j.depth,-j.pitch*W*Y,Y<0?Z+Math.PI:Z,-$*.083*W*Y,16733980,_)}}}function h(z){let v=ao(z.rise);if(v<.001)return;let M=Math.sin(z.yaw),P=Math.cos(z.yaw),S=z.width*2/5;for(let F=0;F<5;F++){let A=p[F],k=(F-2)*S,b=z.x-M*.55+P*k,W=z.z-P*.55-M*k;if(b*b+W*W>e.radius**2)continue;let _=A.height*(1.48-.24*Math.abs(F-2))*v;m(b,W,z.yaw,S*1.25,.94,v),d.add(b,_-.04,W,S*1.42,_+.34,.97*A.depth,-A.pitch*v,z.yaw+A.yaw,A.offset,16757814,.53*v)}}function w(z,v){let{x:M,y:P,z:S,yaw:F,size:A}=v,{rise:k,flight:b}=z;if(k<.001)return;let W=i?0:5.7*b+1.12*k,_=i?0:Math.sin(b*ne)*.26,I=k*.34*(1-b),j=A*(.84+.16*k);g.setFromEuler(u.set(I,F,_)),g.multiply(s.setFromAxisAngle(y,W)),c.add(M,P,S,j,j,j,g,0,0,16745001,1.15*k),m(M,S,F,A*1.34,A*1.29,.92*k),g.multiply(f),l.add(M,P,S,j,j,j*.42,g,0,0,16761172,k)}return{slabs:d,discs:c,ridge:x,shelter:h,skip:w}}var jt=16756787,It=16772277,Fa=10219007,zo={toneMapped:!1,fog:!1},pa={...zo,transparent:!0,depthWrite:!1,blending:zt};function Js(){return new we({...pa,side:Ie,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
      varying vec3 hue;
      varying vec2 strandPoint;
      varying float span;
      void main(){
        span=length(instanceMatrix[1].xyz);
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,position.y,0.,1.);
        vec2 axis=(modelViewMatrix*vec4(instanceMatrix[1].xyz,0.)).xy;
        vec2 tangent=axis/max(length(axis),.00001);
        float width=length(instanceMatrix[0].xyz);
        p.xy+=vec2(tangent.y,-tangent.x)*position.x*width*5.;
        gl_Position=projectionMatrix*p;
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #else
          hue=vec3(1.);
        #endif
        strandPoint=vec2(position.x,position.y+.5);
      }
    `,fragmentShader:Te+`
      uniform float seconds;
      varying vec3 hue;
      varying vec2 strandPoint;
      varying float span;
      void main(){
        float u=strandPoint.x, v=strandPoint.y;
        float d=v*span;
        float taper=smoothstep(0.,min(span*.42,.53),min(d,span-d));
        float flow=wind(vec2(d*1.63-seconds*13.2,seconds));
        float pulse=pow(flow,3.);
        float ripple=wind(vec2(d*6.83-seconds*14.6,u*.83+flow))-.5;
        float line=u-ripple*.13*taper;
        float sharp=exp(-abs(line)*16.);
        float loose=exp(-abs(u)*4.)*(.28+.37*flow);
        float flame=exp(-abs(line-ripple*.69)*14.)*pulse;
        vec3 c=hue*(.38+.48*flow)+max(hue.r,hue.b)*vec3(.47,.44,.34)*(sharp+flame);
        float alpha=(.8*sharp+loose+flame)*(.22+.78*taper);
        gl_FragColor=vec4(c,alpha);
        #include <colorspace_fragment>
      }
    `})}function Ka(t,e=!1){return new we({...e?pa:zo,transparent:!0,depthWrite:!1,side:Ie,forceSinglePass:!0,uniforms:{seconds:{value:0},sunAge:{value:-1}},vertexShader:`
      varying vec2 v;
      varying vec3 hue;
      void main(){
        v=position.xy;
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #else
          hue=vec3(1.);
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,fragmentShader:Te+`
      varying vec2 v;
      varying vec3 hue;
      uniform float seconds;
      uniform float sunAge;
      void main(){
        ${t}
        #include <colorspace_fragment>
      }
    `})}var Ks=nn,ec=`
  float r=length(v);
  if(r>1.)discard;
  float fog=wind(v*1.73+seconds*.27);
  float tremor=wind(v*11.+fog*.86-seconds*.39);
  float edge=exp((r-1.)*38.);
  vec3 thin=vec3(.61,.4,.07)*edge;
  gl_FragColor=vec4(hue+thin,.13+.31*fog*tremor+.62*edge);
`,tc=`
  float r=dot(v,v);
  float a=1.-smoothstep(0.,1.,r);
  gl_FragColor=vec4(vec3(.024,.016,.015),hue.r*a*a*.59);
`;function De(t,e,o,a,l){let i=yt(t,"Lion · "+e,o,a,l);i.renderOrder=6;let r=0,n=new et,d=new he;function c(f,u,g,s,p,m,x,h,w,z,v=1){r>=l||(n.position.set(f,u,g),n.scale.set(s,p,m),x?.isQuaternion?n.quaternion.copy(x):n.rotation.set(x,h,w,"YXZ"),n.updateMatrix(),i.setMatrixAt(r,n.matrix),i.setColorAt(r,d.setHex(z).multiplyScalar(v)),r++)}function y(){qe(i,r),r=0}return{add:c,flush:y}}function ac(t,e){let o=new Dt,a=new we({...zo,transparent:!0,side:Yr,vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      varying float rim;
      varying float light;
      varying float height;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 mv=modelViewMatrix*vec4(transformed,1.);
        height=(modelMatrix*vec4(transformed,1.)).y;
        vec3 n=normalize(normalMatrix*objectNormal);
        light=max(0.,dot(n,normalize(vec3(-.5,.9,.4))));
        rim=pow(max(0.,1.-abs(dot(n,normalize(mv.xyz)))),2.);
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying float rim;
      varying float height;
      varying float light;
      void main(){
        float streak=.5+.5*sin(height*36.);
        vec3 body=mix(vec3(.008,.043,.105),vec3(.05,.36,.54),light);
        vec3 edge=mix(vec3(.18,.81,1.),vec3(1.,.91,.69),rim);
        gl_FragColor=vec4(mix(body,edge,smoothstep(.03,.7,rim))+.025*streak,.77+.22*rim);
        #include <colorspace_fragment>
      }
    `});t.add(o);let l;e?.root.traverse(r=>{if(!r.isSkinnedMesh||(r.skeleton.bones[r.geometry.attributes.skinIndex.getX(0)]===e.orb&&(l=r),!r.visible||!["Sable","Coat","Porcelain","Gold"].includes(r.material.name)))return;let n=new Pi(r.geometry,a);n.name="Lion · apparition",n.bindMode=Xr,n.bind(r.skeleton,r.bindMatrix),n.frustumCulled=!1,o.add(n)}),o.matrixAutoUpdate=!1;let i=new Ue;return(r,n)=>{l&&(l.visible=r),o.visible=!!n,!(!n||!e)&&(i.copy(e.root.matrixWorld).invert(),o.matrix.makeRotationY(n.yaw).setPosition(n.x,n.y,n.z).multiply(i),o.matrixWorldNeedsUpdate=!0)}}function oc(t){let e=new ve(new Me(2,2),new we({...pa,uniforms:{intensity:{value:0}},vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 p;
      uniform float intensity;
      void main(){
        vec2 q=abs(p);
        float r=length(p);
        float diamond=exp(-abs(q.x+q.y-.32)*87.);
        float beam=exp(-min(q.x*1.6,q.y)*98.)*pow(max(0.,1.-r),2.);
        float a=exp(-7.*r)+diamond*.46+beam*1.35;
        gl_FragColor=vec4(1.,.73+.24*beam,.24+beam,min(1.,a*intensity));
        #include <colorspace_fragment>
      }
    `}));return e.name="Lion · sun star",e.renderOrder=7,t.add(e),(o,a,l,i)=>{e.visible=l>0,e.visible&&(e.position.copy(o),e.scale.setScalar(l),e.quaternion.copy(a.quaternion),e.material.uniforms.intensity.value=i)}}function ic(t,e){let o=Array.from({length:48},(n,d)=>{let c=String(d+1).padStart(2,"0");return["Lock_","Silk_","Thread_"].map(y=>t?.root.getObjectByName(y+c))}),a=new L,l=new L,i=new L,r=new L;return n=>{if(!n||n.elapsed>.87)return;let[d,c,y]=o[n.id-1];if(!(!d||!c||!y)){d.getWorldPosition(a),c.getWorldPosition(l),y.getWorldPosition(i);for(let f=0;f<31;f++){let u=G((n.elapsed-.006*f)/.57);if(u===0||u===1)continue;let g=R(u/.62);r.copy(a).lerp(l,g).lerp(i,g*g);let s=Math.max(0,u-.36),p=2.4*f+.48*u,m=.026*(1-s)*Math.sin(u*Math.PI);e.add(r.x+Math.cos(p)*s*.91,r.y+1.81*s,r.z+Math.sin(p)*s*.91,m,m*4,m,p*.15,p,s,f%4?jt:It,1.61)}}}}function rc(t,e,o){let{gateHeight:a,radius:l}=e,i=De(t,"sparks",new Gt,new gt(pa),400),r=Js(),n=Ka(Ks,!0),d=Ka(ec),c=Ka(tc),y=new Me(2,2),f=De(t,"rays",new Me(2,1),r,138),u=De(t,"solar",y,n,40),g=De(t,"pool",y,c,40),s=De(t,"gems",new Gt,new Ne({metalness:.49,roughness:.23,emissive:6501120}),64),p=new Ne({map:e.paving(t)?.map??null,roughness:.63,metalness:.051,flatShading:!0}),m=De(t,"rubble",bi(1),p,64),x=De(t,"satellites",bi(5),Qs(),6),h=De(t,"ceiling",y,d,1),w=Gs(n.uniforms.sunAge),z=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,v=De(t,"spheres",new Ca(1,28,18),w,48),M=Bs(t,e,E),P=De(t,"halos",new Nt(1,.017,6,64),new gt(pa),64),S=Ds(t,e,De,g,P,z),F=oc(t),A=ic(o,i),k=ac(t,o),b=Zs(t,e),W=Ls(t,e,o),_=[i,f,s,S.slabs,m,x,S.discs,h,v,P,u,g],I=new L(0,1,0),j=new L,V=new se,C=new L,q=new L,T=new L,$=o?.root.getObjectByName("Paw_FL"),O=Xs(e,o,Y,i,P,m),Z=o?.root.getObjectByName("Jaw");function Y(U,ee,oe,ae,X=1){j.subVectors(ee,U);let N=j.length();N<.005||(V.setFromUnitVectors(I,j.normalize()),f.add((U.x+ee.x)*.5,(U.y+ee.y)*.5,(U.z+ee.z)*.5,oe,N,oe,V,0,0,ae,X))}function E(U,ee,oe){if(ee<=.001)return;let{x:ae,y:X,z:N}=U;v.add(ae,X,N,ee,ee,ee,0,0,0,526357);let te=ee*2.42;u.add(ae,X,N,te,te,te,oe.quaternion,0,0,jt);let Q=ee*1.72+Math.max(0,X-ee)*.15;g.add(ae,.028,N,Q,Q,1,-Math.PI/2,0,0,It,1/(1+Math.max(0,X-ee)*.28))}function D(U,ee,oe,ae){let X=R(U.elapsed/.61);T.set(U.gate.x,a,U.gate.z).lerp(ee,1-X),T.y+=2.52*Math.sin(X*Math.PI),E(T,.26+X*.58,oe),C.set(U.gate.x,a,U.gate.z);let N=G(U.elapsed/U.wind),te=R((N-.37)/.65);for(let Q=0;Q<58;Q++){let K=(Q+.49*Math.sin(Q*39.7))/57-.5,J=U.gate.yaw+Math.PI+K*2.07,le=l*(.33+.17*(1-2*Math.abs(K))+.123*Math.sin(Q*71+ae*2.4));q.set(C.x+Math.sin(J)*le,.13,C.z+Math.cos(J)*le),q.lerp(C,1-te),te>.025&&Y(C,q,.013+.019*(Q%3),Q%3?jt:It,.036+.17*te+.25*Number(U.resolved))}for(let Q=0;Q<226;Q++){let K=(ae*1.3+Q*.618)%1,J=U.gate.yaw+Math.PI+Math.sin(Q*16.2)*1.07,le=l*(.14+1.68*K),re=U.gate.x+Math.sin(J)*le,ce=U.gate.z+Math.cos(J)*le;if(re*re+ce*ce>l*l||ca(U.shade,{x:re,z:ce})||ca(U.cover,{x:re,z:ce}))continue;let ge=(.007+.011*(Q%3))*te;i.add(re,.13+1.43*(.5+.5*Math.sin(Q+ae*2)),ce,ge,ge*8,ge,1.57,J,0,Q%3?jt:It,.47+.55*Number(U.resolved))}}function H(U,ee){let{x:oe,z:ae}=U.focus,X=U.key==="glass-house",N=X?3.45:1.4,te=.84+.29*Math.sin(ee*9);T.set(oe,N*.53,ae),s.add(oe,T.y,ae,.28,T.y,.28,0,ee*2,0,9957119);for(let Q=0;Q<9;Q++){let K=Q/9,J=(Q+1)/9;C.set(oe+.16*Math.sin(Q*4),N*K,ae+.15*Math.sin(Q*7)),q.set(oe+.16*Math.sin((Q+1)*4),N*J,ae+.15*Math.sin((Q+1)*7)),Y(C,q,.036,Fa,te)}if(X)for(let Q=0;Q<20;Q++){let K=ne*Q/20,J=U.target.x+U.cageRadius*Math.cos(K),le=U.target.z+U.cageRadius*Math.sin(K);if(Math.hypot(J-oe,le-ae)<.6)continue;let re=N*.5*R(U.elapsed/U.wind);s.add(J,re,le,.053,re,.053,0,K,0,12816639)}}function B(U,ee){let oe,ae=0;if(U.sunMarks)for(let X of U.sunMarks){if(U.elapsed>X.end)continue;let N=G(U.elapsed/X.impact),te=G((U.elapsed-X.impact)/(X.end-X.impact)),Q=.32+(1-N*N)*5.6,K=X.kind==="low"?Fa:jt,J=.19+N*.14;s.add(X.x,Q,X.z,J,J*2.2,J,0,ee*4,0,K),C.set(X.x,.07,X.z),q.set(X.x,Q+te*4.5,X.z),Y(C,q,te>0?.34:.027,K,.48+N*.73)}U.key==="fault-line"&&S.ridge(U),U.key==="gutter"&&S.shelter(U.bank);for(let X of U.objects??[]){let{type:N,x:te,y:Q,z:K,size:J,yaw:le}=X;if(N==="echo"&&(oe=X),N==="rock"){if(U.key==="duskfall"){h.add(te,Q,K,J,J,1,-Math.PI/2,le,0,2300978);continue}if(U.key==="stone-skip"&&J>.5){S.skip(U,X);continue}if(U.key==="black-marble"){let ce=J*.83*R((U.winding-.5)/.55+U.progress*3.1);ce>0&&x.add(te,Q,K,ce*.76,ce*1.23,ce*.73,ee*1.45+le,le,ee*.81-le*.5,16773885);continue}g.add(te,.027,K,J*1.85,J*1.7,1,-Math.PI/2,le,0,It,.91/(1+Math.max(Q,0)*.42));let re=U.key==="stone-skip"&&!z?U.progress*22:0;m.add(te,Q,K,J,J*.86,J,.16*Math.sin(te*14)+re,le,.18*Math.cos(K*19),14728343)}if(N==="shard"){let re=U.key==="broadside"||U.key==="shadow-bite"||U.key==="gutter",ce=U.key==="falling-leaf"?.07:.53;s.add(te,Q,K,J*ce,J*1.67,J*.21,re?Math.PI/2:0,le,0,jt),["headlong","hunt-rush","skewer","falling-leaf"].includes(U.key)&&(T.set(te,Q,K),ae=1.25)}}if(U.key==="fracture"&&U.objects.length>=2){let[X,N]=U.objects;C.set(X.x,X.y,X.z),q.set(N.x,N.y,N.z),Y(C,q,.08,U.zones.at(-1).kind==="low"?Fa:16728859,1.3),Y(C,q,.026,It,1.2)}if(U.key==="needles-eye"&&(C.set(U.gate.x,a,U.gate.z),q.set(U.target.x,.07,U.target.z),Y(C,q,U.live?.35:.023,jt,U.live?.87:.43),Y(C,q,U.live?.061:.013,It,U.live?1.06:.47)),U.focus&&!U.disarmed&&(H(U,ee),ae=1.06),U.key==="tax-of-light"&&U.focus){C.set(U.focus.x,.46,U.focus.z);let X=U.zones.find(N=>N.kind==="guide");X&&(q.set(X.x,.33,X.z),C.distanceTo(q)<.36&&q.set(X.x+Math.sin(X.yaw)*X.length,.33,X.z+Math.cos(X.yaw)*X.length),Y(C,q,.037,16745813))}return{echo:oe,flash:ae}}return(U,ee,oe,ae)=>{let X=U.hunt?null:U.attack,N=U.time,te=!U.hunt&&U.phase==="exposed",Q=te&&!!U.profile;n.uniforms.sunAge.value=Q?z?1:Math.max(0,U.battle.clock-U.exposedAt):-1,r.uniforms.seconds.value=n.uniforms.seconds.value=d.uniforms.seconds.value=N;let K=(U.integrated||!U.hunt)&&!te&&U.phase!=="victory"&&!X?.shade&&!X?.detachedOrb;ee.children[0]&&(ee.children[0].visible=U.boss.motion!=="countered"),ee.visible=K,w.uniforms.seconds.value=N,M(U,X,oe,ae);let{echo:J,flash:le}=X?B(X,N):{};k(K,J);let re=le??0;te&&(T.set(U.sun.x,Q&&z?.75:.75+.098*Math.sin(N*4),U.sun.z),E(T,.51,ae),re=Q?.42:.88),X?.shade&&D(X,oe,ae,N),X?.key==="black-noon"&&(T.copy(oe),re=1.14+R((X.elapsed-.59)/.31)*.77,u.add(oe.x,oe.y,oe.z,.86,.86,.86,ae.quaternion,0,0,Fa,.83)),(X?.key==="gold-claw"||X?.key==="hunt-swipe")&&$&&($.getWorldPosition(T).lerp(oe,1-R((X.elapsed-.21)/.38)),re=.76+.87*R((X.elapsed-.43)/.17)),X?.key==="sun-dog"&&Z&&(Z.getWorldPosition(T),re=1.23),O(X,U);let ce=X?X.wind-X.elapsed:0,ge=X?.focus||te?.65+.16*Math.sin(8*N):X?.key==="black-noon"?.45+.37*R((X.elapsed-.69)/.3):.18+.88*R((.4-ce)/.19);F(T,ae,re*(.61+.34*ge),ge),A(X),b(X),W(U,oe,ae);for(let Pe of _)Pe.flush()}}var nc=`
  varying vec2 point;
  void main() {
    point = position.xy;
    vec4 face = modelViewMatrix * vec4(0., 0., 0., 1.);
    float scale = clamp(-face.z / projectionMatrix[1][1] * .094, .38, 1.6);
    face.xy += position.xy * scale;
    gl_Position = projectionMatrix * face;
  }
`,lc=ln;function sc(t,e){let o={close:{value:0},gold:{value:0}},a=new ve(new Me(2,2),new we({uniforms:o,vertexShader:nc,fragmentShader:lc,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));a.name="Lion · closing jaws",a.renderOrder=12,a.visible=!1,t.add(a);let l=e?.root.getObjectByName("Jaw"),i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,r={kind:"high",shape:"arc",outer:La.bite},n={zones:[r],key:"hunt-bite"};return({boss:d,attack:c,phase:y,grab:f,profile:u})=>{let g=u&&y==="fight"&&!f&&c?.seizes&&!c.evaded&&!c.damaged&&!c.disarmed;if(a.visible=!!g&&c.elapsed<c.wind,!g)return;let s=d.x+Math.sin(d.yaw)*La.reach,p=d.z+Math.cos(d.yaw)*La.reach;if(a.visible&&(l?l.getWorldPosition(a.position):a.position.set(s,d.y+1.2,p),a.position.y+=1.42,o.close.value=i?0:wr(1-(c.wind-c.elapsed)/.36),o.gold.value=+(c.seizes==="gold")),!!c.hunting)return r.x=s,r.z=p,r.active=c.live,n.id=c.id,n.elapsed=c.elapsed,n.wind=c.wind,n}}var cc=`
  varying vec2 world;
  void main(){
    vec4 pos=modelMatrix*vec4(position,1.);
    world=pos.xz;
    gl_Position=projectionMatrix*viewMatrix*pos;
  }`,dc=({radius:t,gateHeight:e})=>Te+Xi+`
  varying vec2 world;
  uniform float progress, seconds, impact, release;
  uniform vec4 shadow, cover, gate, other;
  uniform vec2 shape, spare;
  uniform sampler2D marble;
  vec2 field(vec4 wedge,vec2 params){
    vec2 offset=world-wedge.xy;
    float depth=dot(offset,wedge.zw);
    float side=dot(offset,wedge.wz*vec2(1.,-1.));
    float edge=abs(side)-params.x-params.y*max(0.,depth);
    return -depth>edge ? vec2(-depth,side) : vec2(edge,depth);
  }
  float seam(vec4 source){
    if(dot(source.zw,source.zw)<.5)return 0.;
    float x=dot(world,source.zw);
    float d=abs(dot(world,source.wz*vec2(1.,-1.)));
    float q=progress*${t*1.9}-${t.toFixed(2)}+x;
    float fuse=exp(-d*8.)*.36+wisp(d,.031)*.59;
    return fuse*(.59+1.2*exp(-abs(q)))*smoothstep(-2.,0.,q)*step(0.,x);
  }
  void main(){
    if(length(world)>${t+.025})discard;
    float trace=seam(gate)+seam(other);
    if(shape.x==0.) {
      if(trace<.008)discard;
      gl_FragColor=vec4(1.,.61,.094,min(.94,trace));
    } else {
      vec2 shelter=field(shadow,shape);
      if(spare.x>0.){
        vec2 second=field(cover,spare);
        if(second.x<shelter.x)shelter=second;
      }
      float shade=shelter.x;
      float arrow=inward(shade,shelter.y);
      vec2 v=world-gate.xy;
      float l=length(v);
      float bearing=atan(dot(v,gate.wz*vec2(1.,-1.)),-dot(v,gate.zw));
      vec2 w=vec2(bearing*11.,l*.44-seconds*8.35);
      float stone=texture2D(marble,world*.235).r;
      float gust=wind(w*vec2(2.,.38));
      float cloud=wind(vec2(bearing*131.+gust,l*.11-seconds*2.7));
      float dust=wind(world*3.14+stone);
      float fire=pow(max(0.,cloud),5.);
      float ray=wisp(gust+.33*cloud-.71,.029);
      float current=wisp(shade+.24*(gust-.5)+.16*(dust-.5),.021);
      float edge=wisp(shade,.047);
      float halo=exp(-abs(shade)*2.43);
      float light=progress*progress;
      float speed=clamp(release,0.,.48);
      float beat=l-(speed*${lo.toFixed(1)}-speed*speed*${Ni.toFixed(1)});
      float front=impact*exp(-abs(beat+.67*gust+.34*dust)*.68);
      float fuse=exp(-abs(beat+3.8+cloud*1.2)*1.67)*impact;
      float surge=front+fuse*.4;
      float flood=light*.35+impact*.46+surge*.39;
      float rim=exp(-abs(shade)*1.46);
      float bands=wind(vec2(bearing*52.+gust*.44,l*.17-seconds*2.2));
      float braid=wind(vec2(bearing*166.+cloud*2.,l*.43-seconds*5.2));
      float threads=pow(max(0.,bands*.58+braid*.42),4.);
      float shelf=wind(world*1.3-vec2(seconds*1.8)+dust);
      float ash=wisp(shade+.12+(.11+.2*light)*shelf+.25*(gust-.5),.024);
      vec3 cool=vec3(.004,.085,.037)*(.51+stone*.34)+vec3(.012,.17,.064)*rim;
      cool+=mint*(ash+.17*rim*(.2+.8*shelf))*(.38+light);
      vec3 border=mint*(edge+.41*current+.24*halo+arrow);
      vec3 ochre=vec3(.38,.046,.006);
      vec3 amber=mix(ochre,vec3(1.47,.53,.041),smoothstep(.24,.8,bands*.56+gust*.22+cloud*.22));
      amber+=vec3(1.,.52,.095)*(.09+.32*light+4.2*threads)*flood;
      amber+=vec3(2.6,1.64,.53)*surge*(.56+dust);
      amber+=vec3(1.67,.58,.135)*rim*(shelf*.96+gust*.62)*flood;
      amber+=vec3(1.,.81,.58)*(.78*fire+ray*.57)*(.26+flood);
      vec3 reflection=normalize(vec3(v.x,${e},v.y));
      vec3 view=normalize(cameraPosition-vec3(world.x,0.,world.y));
      float mark=pow(max(0.,dot(reflection,view)),27.)*(.3+stone*.7);
      float sparkle=mark*(.24+light)*(.52+cloud+ray*.41);
      amber+=vec3(1.,.89,.67)*sparkle;
      float openAir=.05+flood*(.44+.34*gust+.21*cloud)+.19*fire*light+.19*ray*flood+.18*sparkle+.32*surge;
      vec3 color=mix(cool,amber,step(0.,shade))+border+trace;
      float alpha=mix(.87+.091*dust,openAir,step(0.,shade));
      gl_FragColor=vec4(color,min(1.,alpha+edge+halo*.37+trace));
    }
    #include <colorspace_fragment>
  }
`,pc=`
  varying vec2 point;
  void main(){
    point=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fc=Te+`
  varying vec2 point;
  uniform float progress, seconds;
  void main(){
    float r=length(point)/.47;
    if(r>2.02)discard;
    vec2 radial=point/max(length(point),.0001);
    float flares=wind(radial*7.8-seconds*.61);
    float peaks=wind(radial*31.+flares*.79+r*.16+seconds*.83);
    float spokes=pow(peaks,4.);
    float pattern=wind(point*13.-seconds*.65);
    float cell=wind(point*36.+pattern*2.35+seconds*1.2);
    float ring=abs(r-1.);
    float disc=1.-smoothstep(.979,1.005,r);
    float corona=exp(-ring*6.7);
    float arc=exp(-ring*62.);
    float flare=exp(-ring*(1.46+2.1*flares));
    float rays=spokes*flare*1.39+flares*.15*exp(-ring*2.);
    float phase=smoothstep(.12,1.,progress);
    float burn=smoothstep(.84-phase*.88,.88-phase*.88,r+.031*cell);
    float shine=phase*(.43*pattern+.49*cell+.22*flares);
    vec3 molten=mix(vec3(.92,.18,.015),vec3(1.22,.97,.63),clamp(shine+arc*.86,0.,1.));
    vec3 glow=mix(vec3(.088,.024,.011),molten,burn);
    glow+=vec3(1.,.57,.17)*rays+vec3(.97,.82,.43)*arc*phase;
    float flareup=smoothstep(.64,1.,progress);
    float loop=wisp(r-1.14-.13*(peaks-.5)-.087*(cell-.5),.013);
    float gust=pow(max(0.,wind(radial*47.+flares+r*.68-seconds*1.9)),5.);
    glow+=vec3(1.,.46,.093)*(rays*3.7+arc*4.9+loop*1.73+gust*flare*3.4)*phase;
    glow+=vec3(1.8,1.15,.46)*flareup*burn*(.33+cell*.71);
    float power=disc*(.44+burn*.4+shine*.29)+rays*phase+arc*.91+corona*(.24+.51*flares)+phase*(.57*loop+.74*gust*flare);
    gl_FragColor=vec4(glow,min(1.,power)*smoothstep(0.,.15,progress)*(1.-smoothstep(1.68,2.,r)));
    #include <colorspace_fragment>
  }
`,hc=`
  varying vec2 world;
  uniform vec4 lane;
  void main(){
    float gap=abs(world.x-lane.x)-lane.y;
    float v=world.y-lane.z;
    float wash=smoothstep(-1.5,.45,v)*(1.-smoothstep(4.4,5.,v))*lane.w;
    float edge=exp(-abs(gap)*22.);
    vec3 color=mix(vec3(.002,.037,.18),vec3(1.3,.52,.018),step(.0,gap));
    gl_FragColor=vec4(color+edge*.95,(.67+.33*edge)*wash);
    #include <colorspace_fragment>
  }
`;function _a(t,e){e?t.set(e.x,e.z,Math.sin(e.yaw),Math.cos(e.yaw)):t.set(0,0,0,0)}function Di(t,e,o,a,l){let i=new ve(new Me(a,l).rotateX(-Math.PI/2),new we({vertexShader:cc,fragmentShader:o,uniforms:e,depthWrite:!1,transparent:!0}));return i.position.y=.036,i.renderOrder=2,t.add(i),i}function uc(t,e){let{radius:o,gates:a,gateRadius:l,gateHeight:i}=e,r=a.map(f=>{let u=2*l/.47,g=new ve(new Me(u,u),new we({vertexShader:pc,fragmentShader:fc,uniforms:{progress:{value:0},seconds:{value:0}},transparent:!0,side:Ie,depthWrite:!1,forceSinglePass:!0}));g.name="Lion · gate light",g.rotation.y=f.yaw,g.position.set(f.x,i,f.z);let s=new ve(new ma(.038,.009,1,8),new gt({color:16763751,transparent:!0,depthWrite:!1,blending:zt}));return t.add(g,s),{g:f,plane:g,beam:s}}),n=new L(0,1,0),d=new L,c={arenaRadius:{value:o},gateHeight:{value:i},progress:{value:0},seconds:{value:0},impact:{value:0},release:{value:0},marble:{value:e.paving(t)?.map??null},shadow:{value:new Yt},cover:{value:new Yt},gate:{value:new Yt},other:{value:new Yt},shape:{value:new Qt},spare:{value:new Qt}},y=Di(t,c,dc(e),2*o+1,2*o+1);return y.name="Lion · solar shelter",(f,u,g)=>{y.visible=!!f?.gate;for(let{g:s,plane:p,beam:m}of r){let x=f?.gate===s||f?.other===s;if(p.visible=x,m.visible=!1,!x)continue;let h=G(f.elapsed/f.wind);if(p.material.uniforms.progress.value=h,p.material.uniforms.seconds.value=u,h>.78)continue;m.visible=!0,d.subVectors(p.position,g);let w=R(h*3.1);m.scale.y=d.length()*w,m.position.copy(g).addScaledVector(d,w*.5),m.quaternion.setFromUnitVectors(n,d.normalize()),m.material.opacity=.58*(1-R((h-.18)/.6))}y.visible&&(c.progress.value=G(f.elapsed/f.wind),c.seconds.value=u,c.impact.value=f.elapsed>=f.wind?1:0,c.release.value=f.elapsed-f.wind,_a(c.gate.value,f.gate),_a(c.other.value,f.other),_a(c.shadow.value,f.shade),_a(c.cover.value,f.cover),c.shape.value.set(f.shade?.width??0,f.shade?.flare??0),c.spare.value.set(f.cover?.width??0,f.cover?.flare??0))}}function mc({boss:t,player:e,plate:o}){let a=o.x-t.x,l=o.z-t.z,i=Math.sin(t.yaw),r=Math.cos(t.yaw),n=G(a*i+l*r,-.86,1.52),d=Math.hypot(a-n*i,l-n*r,t.y),c=Math.hypot(o.x-e.x,o.z-e.z,e.y);return 1-R(Math.min((d-1.08)/.9,(c-.82)/.72))}function gc(t){let e=new Dt;e.name="Lion · shelter plate";let o=new Ne({color:16431971,metalness:.51,roughness:.33,emissive:7418634}),a=new gt({color:16771729}),l=new ve(new Gt(.76),o),i=new ve(new Nt(.615,.037,6,4),a),r=new ve(new Ca(.234,18,12),new Ne({emissive:12870663,color:16757560}));r.scale.z=4.2,e.add(l,i,r),t.add(e);let n=0,d;return c=>{if(e.visible=!!c.plate,c.plate!==d&&(n=c.time,d=c.plate),!c.plate)return;let y=c.attack?.cover,f=y?0:mc(c),u=-f*Math.PI*.5;e.position.set(c.plate.x,.076+.684*Math.cos(u),c.plate.z),e.scale.set(.68+.45*f,1.13,.19-.145*f).multiplyScalar(R((c.time-n)/.17)),e.rotation.set(u,y?.yaw??c.time*.81,0,"YXZ"),i.scale.setScalar(1+.39*f)}}function yc(t,e,o){let a=new Yt,l=Di(t,{lane:{value:a}},hc,e.bridgeWidth,8);l.name="Lion · bridge shade";let i=uc(t,e),r=_l(t,e),n=gc(t),d=rc(t,e,o),c=sc(t,o),y=new L;return(f,u,g)=>{if(l.visible=!!f.shade,f.shade){let{x:m,z:x,radius:h,strength:w}=f.shade;l.position.z=x+2,a.set(m,h,x,w)}u.getWorldPosition(y);let s=f.hunt||f.grab?null:f.attack;i(s,f.time,y);let p=c(f);r(s??p,f.time),n(f),d(f,u,y,g)}}function Mi(t){return t.isMesh&&!t.isSkinnedMesh}function vc(t,e,o){t.add(o.root);let a=t.children.length,l=Rs(t,e),i=Xl(t,o),r=yc(t,e,o),n=qs(t,e),d=t.children.slice(a).filter(c=>Mi(c)||c.isGroup&&c.children.every(Mi));return{fx:n,prepare:c=>hr(d,c),pose(c,y){let{boss:f}=c;o.root.position.set(f.x,f.y,f.z),o.root.rotation.y=f.yaw,o.update(y,f.motion,f.motionTime,c),o.root.updateMatrixWorld(!0)},strike(c,y){return n.update(y,c,o)},cast(c,y){r(c,o.orb,y);let f=i(c,y);return l(c,f),f}}}var wc=`
  varying vec2 coord;
  void main(){
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`;function eo(t,e){return new sr(new we({depthTest:!1,depthWrite:!1,vertexShader:wc,uniforms:t,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D source;
      uniform vec2 texel;
      `+e}))}var xc=`
  uniform bool extract;
  vec3 readColor(vec2 uv){
    vec3 color=clamp(texture2D(source,uv).rgb,0.,20.);
    if(!extract)return color;
    float energy=max(color.r,max(color.g,color.b));
    float knee=clamp(energy-.7,0.,1.1);
    float excess=max(energy-1.25,knee*knee/2.2);
    return color*(excess/max(.001,energy));
  }
  void main(){
    vec2 d=texel*.94;
    vec3 color=readColor(coord)*4.;
    color+=readColor(coord+d)+readColor(coord-d);
    d.x*=-1.;
    color+=readColor(coord+d)+readColor(coord-d);
    gl_FragColor=vec4(color*.125,1.);
  }`,bc=`
  uniform sampler2D detail;
  vec3 tap(vec2 offset){
    return texture2D(source,coord+offset*texel).rgb;
  }
  void main(){
    vec3 color=tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(1.,1.))+tap(vec2(-1.,1.));
    color+=2.*(tap(vec2(0.,-1.))+tap(vec2(0.,1.))+tap(vec2(-1.,0.))+tap(vec2(1.,0.)));
    gl_FragColor=vec4(mix(texture2D(detail,coord).rgb,color/12.,.76),1.);
  }`,Mc=sn;function kc(t,e){if(e||!t.extensions.has("EXT_color_buffer_float"))return{target:null,setSize(){},applyTier(){},dispose(){},readTargets(){let{width:j,height:V}=t.domElement;return{width:j,height:V,samples:0,hdr:!1,fxaa:!1,bloomLevels:0,fallback:e?null:"no-float-target"}},render:(j,V)=>t.render(j,V)};let o=t.getContext(),a=o.getInternalformatParameter(o.RENDERBUFFER,o.RGBA16F,o.SAMPLES)?.some(j=>j>=2)?2:0,l=(j=!1)=>new Zr(1,1,{depthBuffer:j,resolveDepthBuffer:!1,storeMultisampledDepthBuffer:!1,type:Er,samples:j?a:0}),i=l(!0),r=Array.from({length:5},()=>l()),n=r.slice(1).map(()=>l()),d={value:new Qt},c={value:null},y={value:!1},f={value:null},u={value:1},g={value:new Yt},s={value:0},p=eo({texel:d,source:c,extract:y},xc),m=eo({texel:d,source:c,detail:f},bc),x={value:n[0].texture},h=eo({texel:d,source:c,aspect:u,shock:g,power:s,scatter:x},Mc),w=new Qt,z=new L,v=matchMedia("(prefers-reduced-motion: reduce)").matches,M=i.samples,P=5,S=!1,F=!1,A=null;function k(j){let V=j.bloom?j.samples?5:4:0,C=Math.min(j.samples,a);return A=j.samples&&!C?"no-msaa":null,M===C&&P===V?S:(M=C,P=V,x.value=P?n[0].texture:null,S=!0,!0)}function b(j,V){let C=i.width!==j||i.height!==V;if(!(!S&&!C)){C?i.setSize(j,V):i.samples!==M&&i.dispose(),i.samples=M,S=!1,P?w.set(j,V).multiplyScalar(P===r.length?1:.5):w.set(1,1);for(let q=0;q<r.length;q++)w.multiplyScalar(.5).ceil(),r[q].setSize(w.x,w.y),n[q]?.setSize(w.x,w.y)}}function W(j,V,C){c.value=V.texture,d.value.set(1/V.width,1/V.height),t.setRenderTarget(C),j.render(t)}function _(j){for(let C=0;C<j;C++)y.value=C===0,W(p,C?r[C-1]:i,r[C]);let V=r[j-1];for(let C=j-2;C>=0;C--)f.value=r[C].texture,W(m,V,n[C]),V=n[C];F=!0}function I(j,V,C){if(t.setRenderTarget(i),t.render(j,V),P?_(P):F||_(2),u.value=V.aspect,s.value=P?v?.28:.53:0,g.value.w=0,!v&&C&&C.age<.36&&(z.copy(C.center).project(V),z.z>0&&z.z<1)){let q=C.age/.36;g.value.set(z.x*.5+.5,z.y*.5+.5,.028+q*(1.12-.36*q),C.strength*(1-q)**2)}W(h,i,null)}return{target:i,render:I,setSize:b,applyTier:k,readTargets(){let{width:j,height:V,samples:C}=i;return{width:j,height:V,samples:C,hdr:!0,fxaa:!1,bloomLevels:P,fallback:A}},dispose(){for(let j of[i,...r,...n])j.dispose();for(let j of[p,m,h])j.material.dispose(),j.dispose()}}}function zc(t,e,o,a,l){let i=l?96e4:238e4,r=new Qt;function n(){let{clientWidth:d,clientHeight:c}=t,y=Math.min(devicePixelRatio,l?1:1.65,Math.sqrt(i/(d*c)));o.setPixelRatio(y),o.setSize(d,c,!1),o.getDrawingBufferSize(r),a.setSize(r.x,r.y),e.aspect=d/c,e.updateProjectionMatrix()}return n(),window.addEventListener("resize",n),{dispose(){window.removeEventListener("resize",n),a.dispose()},setPixelLimit(d){i!==d&&(i=d,n())}}}function Sc(t,e,o,a,l,i){let r=yr(t,e,o,a,i.pixels);function n(d){l.setShadowSize(d.shadow);let c=a.applyTier(d);return r.setPixelLimit(d.pixels),r.sync(c)}try{n(i)}catch(d){throw r.dispose(),d}return{applyTier:n,syncViewport:r.sync,readTargets:a.readTargets,dispose(){r.dispose(),a.dispose()}}}async function Pc(t,e,o,a,l,i){let r=new Nr,n=new Gr(44,1,.075,430),d=i?.backdrop,c=a0(d??r);d&&(r.fog=d.fog,r.add(d));let y=r0(),f,u,g=new L,[s,p]=await Promise.all([ur(r,a,y.pose,o?.(t),i),vl(void 0,e),c.ready]),m=vc(r,Wn,p),x=l(r,(...M)=>u(...M),{targetChest:g,impactScale:{parry:.23,heavy:.27,bolt:.45,hit:.32,hurt:.21}}),h=[],w={camera:n,time:0,player:null,shade:null,scorch:null,overview:1,dark:0,dawn:0,adjust:1};function z(M,P,S,F){let{battle:A,boss:k}=M;m.pose(M,P),f!==A&&(x.reset(),f=A,u=cr(A),k.chest=g),h.length=0;for(let C of A.actors)C!==k&&h.push(C);y.update(M,p),s(h,P);let b=m.strike(M,P);S?.project(M,P,b,m.fx),x.update(h,b,P,n,A.clock);let W=m.cast(M,n),_=Oi(M.attack),I=A.trinity,j=I?.fusion&&A.party.length===3?Ae.smoothstep(I.t,0,.17)*(1-Ae.smoothstep(I.t,1.54,1.8)):0,V=Math.max(j*.96,xl(M,W));w.adjust=P>0?1-Math.exp(-P*9):1,w.dark+=(V-w.dark)*w.adjust,w.dawn=M.phase==="victory"?Ae.smoothstep(M.endAge,.4,4.2):0,w.time=M.time,w.player=M.player,w.events=A.events,w.shade=M.shade,w.scorch=wl(M.attack),w.overview=M.overview??1,t.toneMappingExposure+=((_?1.04:1.04-.125*w.dark)-.12*j-t.toneMappingExposure)*w.adjust,c.update(w),F(M,P,w)}function v(){x.dispose(),s.dispose(),p.dispose(),c.dispose()}return{scene:r,camera:n,lion:p,view:m,scenery:c,skills:x,draw:z,dispose:v}}async function Tc(t,e=!1,o=!0,a,l=new mr,i,r){let n=new Qr({canvas:t,antialias:!r&&!e,powerPreference:"high-performance"});n.toneMapping=Br,n.toneMappingExposure=1.05,n.shadowMap.enabled=!!r||!e,n.shadowMap.type=Hr;let d=kc(n,!r&&e),c,y;try{c=await Pc(n,o,a,l,(v,M,P)=>dr(v,M,{...P,weaponFX:i}));let{camera:w,scenery:z}=c;y=r?Sc(t,w,n,d,z,r):zc(t,w,n,d,e)}catch(w){throw c?.dispose(),d.dispose(),n.dispose(),w}let{scene:f,camera:u,view:g,lion:s}=c,p=(w,z,v)=>c.draw(w,z,v,m);function m(){d.render(f,u,g.fx.impulse)}async function x(){await pr(n,f,u,d.target),g.prepare(m)}function h(){y.dispose(),c.dispose()}return{scene:f,fx:g.fx,renderer:n,camera:u,draw:p,render:m,lion:s,prepare:x,...y,dispose:h}}export{qa as $,lo as F,xn as _,Tc as a,Ni as b,zn as f,Sc as g,Pc as m,Vi as n,fe as p,Pn as u,Wn as y};
