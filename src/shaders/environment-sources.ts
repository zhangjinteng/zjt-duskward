// 只移动完整的静态着色器文本，保留 GLSL 换行与预处理指令。按原场景延迟加载。
export const shaderSource1 = `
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
`

export const shaderSource2 = `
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
`

export const vertexSource3 = `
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
`

export const vertexSource4 = `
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
  }`

export const vertexSource5 = `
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
  }`

export const vertexSource6 = `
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
  }`

export const vertexSource7 = `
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
`

export const fragmentSource8 = `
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
`

export const fragmentSource9 = `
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
`

export const fragmentSource10 = `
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
  }`
