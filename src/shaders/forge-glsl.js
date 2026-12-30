// 地面着色结合接触位置、阴影和环境反射。调整坐标约定时同时核对对应的 WGSL 实现。
var e = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,
  o = `
  uniform sampler2D uNoise;
  uniform float uTime;
  float field(vec2 uv) {
    return texture2D(uNoise,uv/256.).r;
  }
  float cloud(vec2 uv) {
    mat2 turn=mat2(1.72,1.25,-1.25,1.72);
    float n=field(uv)*.53;
    uv=turn*uv; n+=field(uv)*.26;
    uv=turn*uv; n+=field(uv)*.14;
    return n+field(turn*uv)*.07;
  }
  vec3 haze(vec3 rgb, vec3 p) {
    float fog=1.-exp(-.014*max(0.,distance(p,cameraPosition)-3.)*(1.25+.48*exp(-max(0.,p.y)*.45)));
    vec3 tint=mix(vec3(.036,.076,.123),vec3(.085,.073,.061),exp(-abs(p.y)*.28));
    return mix(rgb,tint,fog);
  }
`,
  t = {
    vertexShader: `
    varying vec3 vRay;
    void main() {
      vRay=position;
      gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
    }
  `,
    fragmentShader: `
    varying vec3 vRay;
    ${o}
    void main() {
      vec3 ray=normalize(vRay);
      vec2 p=ray.xz/(.19+max(ray.y,-.14))*.77;
      vec2 wind=vec2(.023,.013)*uTime;
      float clouds=cloud(p+wind+1.3*cloud(p*2.3+wind*.7));
      float angle=length(ray-normalize(vec3(-.43,.56,-1.)));
      vec3 col=mix(vec3(.145,.27,.41),vec3(.009,.025,.064),smoothstep(-.21,.61,ray.y));
      col*=mix(.26,1.14,smoothstep(.23,.74,clouds));
      col+=vec3(.46,.67,1.)*(.021/(.024+angle*angle)+.031/(.007+angle*angle)*smoothstep(.4,.64,clouds));
      col+=vec3(4.,5.,6.)*(1.-smoothstep(.073,.075,angle))*(.48+.52*cloud(ray.xy*80.));
      col+=vec3(.068,.031,.017)*exp(-abs(ray.y)*8.);
      gl_FragColor=vec4(col,1.);
      ${e}
    }
  `,
  },
  i = {
    vertexShader: `
    uniform float uTime;
    attribute vec4 surface;
    attribute vec4 finishData;
    attribute float firelight;
    varying vec3 vWorld;
    varying vec3 vN;
    varying vec3 vAlbedo;
    varying float vKind;
    varying float vPower;
    void main() {
      vec3 p=position;
      vN=surface.xyz;
      vKind=finishData.w;
      vAlbedo=pow(max(finishData.rgb*(1./255.),vec3(.001)),vec3(2.2));
      vPower=firelight*firelight/1024.;
      if (finishData.w==3.) p.xz+=vec2(.09,.077)*surface.w*sin(uTime*3.+p.y*3.+p.x+p.z);
      vWorld=p;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `,
    fragmentShader: `
    varying vec3 vWorld;
    varying vec3 vN;
    varying vec3 vAlbedo;
    varying float vKind;
    varying float vPower;
    ${o}
    void main() {
      vec3 p=vWorld;
      vec2 q=p.xz+vec2(.76,-.81)*p.y;
      float v=cloud(q*2.7);
      float weather=cloud(vec2(q.x*5.8,p.y*.86));
      float bevel=abs(field(q*24.)-.5);
      vec3 n=normalize(vN+.14*vec3(v-.5,bevel,weather-.5));
      vec3 c=vAlbedo*(.36+.97*v)*(.6+.68*weather);
      float rim=max(0.,dot(n,vec3(-.4118,.7106,-.5705)));
      vec3 light=vec3(.112,.215,.36)*(.4+rim*1.85+max(n.y,.0));
      light+=vec3(1.,.252,.053)*vPower*(1.+.13*sin(dot(q,vec2(.19,.27))+uTime*11.5));
      vec3 lit=c*light*(.4+.6*smoothstep(-.35,1.4,p.y));
      if(vKind>3.5) lit+=c*(3.9+1.03*sin(uTime*4.+q.x+q.y));
      else if(vKind>2.5) lit+=c*.21;
      else if(vKind>.5) lit+=c*rim*.84;
      gl_FragColor=vec4(haze(lit*.62,p),1.);
      ${e}
    }
  `,
  },
  a = {
    vertexShader: `
    attribute float seed;
    attribute float flameSize;
    varying float vSeed;
    varying vec2 vUv;
    void main() {
      vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])+vec3(.00001,0.,0.));
      vec3 p=position+flameSize*(vec3(0.,uv.y-.023,0.)+uv.x*.55*right);
      vSeed=seed;
      vUv=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `,
    fragmentShader: `
    varying vec2 vUv;
    varying float vSeed;
    ${o}
    void main() {
      float h=clamp(vUv.y,0.,1.);
      float gust=.16+.14*sin(2.8*uTime+vSeed-2.5*h);
      vec2 p=vec2(vUv.x-gust*h,h);
      vec2 flow=vec2(vSeed*9.85,vSeed*4.37-uTime*1.36);
      vec2 eddy=vec2(field(p*2.1+flow),field(p*3.7+flow*1.9))-.5;
      p+=(.22+.46*h)*eddy;
      vec2 q=p*vec2(4.7,3.2)+flow*2.65;
      vec2 curl=vec2(field(q),field(q.yx+71.5))-.5;
      q+=1.35*curl;
      float tongues=field(q)*.56+field(q*2.08+11.3)*.28+field(q*4.25+32.81)*.16;
      float heat=.79-h-abs(p.x+curl.x*.24)*(.89+h*.15)+(tongues-.51)*(.85+h*.51);
      float glow=smoothstep(-.15,.11,heat);
      float body=smoothstep(.02,.31,heat);
      float core=smoothstep(.19,.77,heat);
      vec3 light=vec3(.98,.039,.002)*glow+vec3(4.3,.69,.025)*body+vec3(8.7,4.15,1.04)*core;
      float edge=(1.-smoothstep(.67,1.,abs(vUv.x)))*(1.-smoothstep(.84,1.,h));
      gl_FragColor=vec4(light*(.75*edge),1.);
      ${e}
    }
  `,
  },
  v = {
    vertexShader: `
    uniform float uTime;
    uniform float uHeight;
    attribute vec4 spark;
    varying float vHeat;
    void main(){
      float life=fract(uTime*spark.x+spark.y);
      float phase=life*4.+31.*spark.y;
      float spread=.3+life*.56;
      vec3 drift=vec3(sin(phase)*spread,life*spark.z,cos(phase)*spread);
      vec4 mv=viewMatrix*vec4(position+drift,1.);
      vHeat=sin(life*3.14159265)*(.74+.26*sin(uTime*9.+phase*6.))*smoothstep(.3,3.7,-mv.z);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(spark.w*uHeight*projectionMatrix[1][1]/max(-mv.z,.5),1.,9.);
    }
  `,
    fragmentShader: `
    varying float vHeat;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float shape=max(0.,1.-dot(p,p));
      gl_FragColor=vec4(vec3(4.8,1.03,.094)*shape*shape*vHeat,1.);
      ${e}
    }
  `,
  },
  r = {
    vertexShader: `
    #include <common>
    #include <shadowmap_pars_vertex>
    varying vec3 vWorld;
    void main(){
      vec4 worldPosition=modelMatrix*vec4(position,1.);
      vec4 mvPosition=viewMatrix*worldPosition;
      vec3 transformedNormal=normalMatrix*normal;
      vWorld=worldPosition.xyz;
      gl_Position=projectionMatrix*mvPosition;
      #include <shadowmap_vertex>
    }
  `,
    fragmentShader: `
    #include <common>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 vWorld;
    uniform sampler2D uStone;
    uniform samplerCube uReflections;
    uniform vec3 uHero;
    uniform vec3 uBoss;
    uniform vec4 uQuakes[3];
    ${o}

    float contact(vec3 center,float size) {
      vec2 d=vWorld.xz-center.xz;
      return exp(-dot(d,d)/(size*size)-max(0.,center.y)*1.18);
    }

    vec3 reflectArena(vec3 ray,float wet) {
      float b=dot(vWorld.xz,ray.xz);
      float a=max(.001,dot(ray.xz,ray.xz));
      float c=dot(vWorld.xz,vWorld.xz)-16.*16.;
      float t=(-b+sqrt(max(.0,b*b-a*c)))/a;
      vec3 direction=vWorld+ray*t-vec3(0.,1.,0.);
      return textureCube(uReflections,direction,1.8-1.6*wet).rgb;
    }

    void main() {
      vec3 p=vWorld;
      vec3 viewDir=normalize(cameraPosition-p);
      vec2 tileUv=p.xz*.19;
      vec3 tile=texture2D(uStone,tileUv).rgb;
      float height=tile.g;
      float grain=cloud(tileUv*133.)+field(tileUv*750.)*.41;
      tile*=.47+.69*grain;
      vec2 dv=vec2(.00088,.0);
      vec2 slope=height-vec2(texture2D(uStone,tileUv+dv).g,texture2D(uStone,tileUv+dv.yx).g);
      float pools=cloud(tileUv*2.9);
      float ripple=field(tileUv*210.);
      float wet=smoothstep(.29,.76,pools+.3*height+.16*ripple);
      vec3 n=normalize(vec3(slope.x*5.3,1.,slope.y*5.3));
      float radius=length(p.xz);
      float ring=min(abs(radius-5.6),abs(radius-5.77));
      float inlay=(1.-smoothstep(.005,.024,ring))*smoothstep(.12,.49,ripple);
      vec3 color=tile*mix(vec3(.58,.59,.68),vec3(.23,.25,.28),wet)+vec3(.3,.15,.047)*inlay;
      float vis=.17+.83*getShadowMask();
      float ao=(1.-.78*contact(uHero,.57))*(1.-.89*contact(uBoss,.98));
      vec3 moon=vec3(-.4118,.7106,-.5705);
      vec3 col=color*(vec3(.42,.41,.47)+vec3(.94,1.51,2.28)*max(.0,dot(n,moon))*vis);
      float fresnel=pow(1.-clamp(dot(viewDir,n),0.,1.),3.3);
      vec3 reflection=reflect(-viewDir,normalize(mix(vec3(0.,1.,0.),n,.36-.21*wet)));
      vec3 spec=reflectArena(reflection,wet);
      float sheen=pow(max(0.,dot(n,normalize(viewDir+moon))),mix(16.,91.,wet));
      col+=vis*vec3(.09,.16,.24)*sheen;
      col+=spec*(.25*fresnel+.122)*wet*wet;
      col+=vec3(.19,.032,.006)*exp(-distance(p.xz,uBoss.xz)*1.25-abs(uBoss.y));
      col+=vec3(.083,.047,.016)*exp(-distance(p.xz,uHero.xz)*1.75-abs(uHero.y));
      col*=ao*.78;
      for(int i=0;i<3;i++) {
        vec4 q=uQuakes[i];
        float age=uTime-q.z;
        if(q.w==0.||age<0.||age>2.7)continue;
        vec2 dp=p.xz-q.xy;
        float dist=length(dp);
        float frontRadius=max(.001,min(9.,age*14.));
        float width=.11+.31*age;
        float front=abs(dist-frontRadius+(pools-.5)*.6);
        float wave=exp(-front*front/(width*width))*(1.-smoothstep(.15,.86,age));
        float glow=1.-smoothstep(.0,.9,dist/frontRadius);
        float cracks=1.-smoothstep(.014,.048,height);
        float split=abs(sin(atan(dp.y,dp.x)*8.+1.9*cloud(dp*1.9)+.3*field(dp*8.)))*dist;
        cracks=max(cracks,1.-smoothstep(.014,.099,split));
        float heat=glow*(.08+5.*cracks)*(.32+pools+.53*grain);
        vec3 fire=q.w>0.?vec3(1.,.115,.015):vec3(1.,.56,.17);
        col+=fire*abs(q.w)*exp(-1.2*age)*(heat+wave*(.048+cracks*1.71+.45*ripple));
      }
      gl_FragColor=vec4(haze(col,p),1.);
      ${e}
    }
  `,
  }
export { e as a, o as b, t as c, i as d, a as e, v as f, r as g }
