import{a as be}from"../animation/hammer-CJK8SrP0.js";import{b as we}from"../animation/cloth-Bn4L_NZa.js";import{bossTexture as Se}from"../config/quality-DURkD1ZO.js";import{a as I,b as te,c as Me,d as _e}from"./impact-Bv749rdX.js";import{g as ye}from"../scenes/citadel-B9x6OShK.js";import{b as K,a as k,c as Te,g as De}from"../shaders/forge-glsl-oIYKorNz.js";import{k as Ce}from"./particles-DuP0CeB2.js";import{g as Pe}from"../animation/skeleton-B98BZmxi.js";import{graphicsSettings as Ee,graphicsPresets as ze,resolveGraphics as Fe}from"../config/graphics-CieHhv_S.js";import{observeViewport as Le}from"../rendering/viewport-CkVHhtvM.js";import{s as Be}from"./brush-strokes-BI9W2bb8.js";import{Vc as Q,fd as Y,dd as N,Ic as P,_d as A,m as ae,nd as re,j as Ae,Zc as se,nc as Re,Bd as ke,Qc as Ue,Td as Ne,Mc as le,Id as Ie,Fc as ne,Zd as q,Gc as z,Oc as G,za as X,k as He,Fe as Oe,md as Ge,$d as Ve,Kc as Qe,Mb as $e,X as We,Y as Xe,Z as je,_ as ge,aa as qe,ba as Ke,$ as Ye,sa as Ze,Ne as Je,e as et,Xc as tt}from"../vendor/three-webgl-CoCH-0n9.js";import{distanceBetween as at}from"../animation/idle-CJiOQn_X.js";import{h as ue}from"../core/assets-C0x2qK5r.js";var R=Math.PI*2,J=R/12,L=[5392976,0],D=[2235945,0],O=[8615029,0],T=[13207107,1],F=[16762219,1],V=[16741148,2],ce=[10098220,3],$=[16761445,3],rt=[16745488,4],C=[3419973,5],he=[16742202,5],it=[3552328,6];function ot(){let e=[],t=[],i=[],r=[],a=new Q,o,l,s;function n(f,m){o=m,l=Math.cos(f),s=Math.sin(f)}function u(f,m,x){return[l*f+s*(o-x),m,s*f-l*(o-x)]}function c([f,m],x,w,M,_){let p=e.length/3;a.setHex(f);for(let[S,b,v,y=S,E=b]of _?[x,w,M,_]:[x,w,M])e.push(...u(S,b,v)),t.push(a.r,a.g,a.b,m),r.push(y,E);i.push(p,p+1,p+2),_&&i.push(p,p+2,p+3)}function h(f,m,x,w,M,_,p){let S=f-w/2,b=f+w/2,v=x-_,y=m+M,E=[S,m,x],B=[b,m,x],H=[b,y,x],Z=[S,y,x];c(p,E,B,H,Z),c(p,[S,m,v],E,Z,[S,y,v]),c(p,B,[b,m,v],[b,y,v],H),c(p,Z,H,[b,y,v],[S,y,v]),c(p,E,[S,m,v],[b,m,v],B)}function d(f,m,x,w=8){for(let M=0;M<w;M++){let _=(p,[S,b])=>{let v=R*(p+.5)/w;return[f+b*Math.sin(v),S,m+b*Math.cos(v)]};for(let p=1;p<x.length;p++){let S=x[p-1],b=x[p];c(b[2],_(M,S),_(M+1,S),_(M+1,b),_(M,b))}}}function g(){let f=new Y;return f.setAttribute("position",new N(e,3)),f.setAttribute("finishData",new N(t,4)),f.setAttribute("uv",new N(r,2)),f.setIndex(i),f.computeVertexNormals(),f}return{align:n,point:u,face:c,ledge:h,shaft:d,build:g}}function fe({face:e,ledge:t},i,r,a,o,l,s){for(let n of[-1,1]){let u=function(h,d,g){let f=a*(1-h*h)+d*(1-h);return[i+n*f,r+h*(o+d),l+g]},c=i+n*a;t(c,-.55,l,.51*s,r+.6,.64*s,L),t(c,0,l+.08,.21*s,r,.14*s,T),t(c,r-.29,l+.12,.86*s,.34,.9,F);for(let h=0;h<10;h++){let d=h*.1,g=d+.1,f=(m,x,w,M)=>e(M,u(d,m,w),u(g,m,w),u(g,x,w),u(d,x,w));f(-.42*s,.4*s,0,h%2?L:O),f(-.29*s,-.23*s,.018,F),f(.16*s,.25*s,.018,T),e(D,u(d,-.42*s,0),u(d,-.42*s,-.58),u(g,-.42*s,-.58),u(g,-.42*s,0))}}}function st({face:e,ledge:t}){t(0,-5,-1.74,9.8,15.7,1,D);let i=3.98;function r(o,l,s){let n=Math.sin(o)*l,u=Math.cos(o)*l;return[n,i+u,s,n,u]}for(let o=0;o<80;o++){let l=R*o/80,s=l+R/80;e(rt,[0,i,-1.58,0,0],r(l,3.77,-1.58),r(s,3.77,-1.58));for(let[n,u,c,h]of[[3.52,.84,-1.24,L],[3.5,.09,-1.21,F],[3.72,.28,-1.19,D],[4.01,.065,-1.17,T],[3.78,.085,-1.15,V],[2.81,.17,-1.06,T],[2.84,.039,-1.02,F],[1.76,.17,-.94,D],[1.87,.03,-.91,F]])e(h,r(l,n,c),r(l,n+u,c),r(s,n+u,c),r(s,n,c));o%2===0&&e(o%4===0?D:T,r(l-.037,3.62,-.88),r(l,o%4===0?2.16:2.66,-.88),r(l+.037,3.62,-.88))}let a=(o,l,s,n)=>e(n,[-o,i,s],[0,i-l,s],[o,i,s],[0,i+l,s]);a(1.13,2.92,-.82,D),a(.73,2.41,-.79,T),a(.63,2.19,-.77,D),a(.27,1.48,-.73,V);for(let o of[-1,1])for(let l of[4.28,4.61])t(l*o,-3.2,-.3,.28,13.91,.81,T),t(l*o,-3.2,-.25,.1,11.04,.07,V)}function lt({face:e,ledge:t}){t(0,8.79,1.46,2.1,.13,.18,T);let i=o=>2.52+Math.abs(o)*1.23+.07*Math.cos(o*31),r=(o,l,s=0)=>[o,l,1.42+s+Math.sin(o*12)*.059];for(let o=0;o<18;o++){let l=-.81+o*.09,s=l+.09,n=i(l),u=i(s);e(o===1||o===16?$:ce,r(l,n),r(s,u),r(s,8.8),r(l,8.8)),e($,r(l,n+.2,.014),r(s,u+.2,.014),r(s,u+.28,.014),r(l,n+.28,.014))}let a=(o,l,s,n)=>e(n,[-o,5.99,s],[0,5.99-l,s],[o,5.99,s],[0,5.99+l,s]);a(.5,1.63,1.52,$),a(.4,1.29,1.54,ce),a(.14,.73,1.56,$)}function nt(e,t,i){let{align:r,shaft:a,point:o}=e;r((i+.5)*J,19.46),a(0,0,[[-5,1.63],[.43,1.63,D],[.67,1.49,T],[1.23,1.49,L],[1.38,1.53,F],[1.68,1.22,O],[8.95,1.15,L],[9.1,1.43,T],[9.48,1.43,O],[9.59,1.56,F],[10.28,1.89,D],[10.57,1.9,T],[11.01,1.3,O],[12.27,1.28,L],[12.54,1.31,T],[17+i%3,0,D]]);for(let l of[-1,1])a(l*1.06,.69,[[.36,.34],[1.57,.34,D],[1.72,.29,F],[8.74,.24,O],[8.86,.31,F],[9.43,.31,T],[11.77,0,D]],6);lt(e),r((i+.5)*J,17.62),a(0,0,[[-5,1.21],[-.12,1.21,D],[.11,1.12,T],[.34,.8,L],[.41,.83,F],[.93,.63,D],[1.26,.66,T],[1.62,1.07,L],[1.7,1.08,F],[1.86,1.08,T],[1.92,.93,D],[1.94,0,V]],10),t.push([...o(0,1.8,0),2.55])}function de({align:e,face:t},i,r,a){e(0,0);function o(l){let s=R*(l%a)/a,n=Math.sin(9*s+i)+.52*Math.sin(17*s-i),u=Math.abs(Math.sin(31*s))+.41*Math.cos(73*s)+.25*Math.sin(111*s),c=r+4.21*n+3.5*u,h=i+5*Math.sin(s*12+i)+2*u;return[h*Math.sin(s),c,-h*Math.cos(s)]}for(let l=0;l<a;l++){let s=o(l),n=o(l+1);t(it,[s[0],-6,s[2]],[n[0],-6,n[2]],n,s)}}function ut({align:e,face:t},i,r,a){let o=Math.tan(Math.PI/r)*i;for(let l=0;l<r;l++){e((l+.5)*R/r,i);for(let s=-5;s<5;s++){let n=s*o/5,u=(s+1)*o/5,c=h=>a-.57-5.77*(h/o)**4;t(C,[n,c(n),0],[u,c(u),0],[u,a,0],[n,a,0])}t(C,[-o,a+.09,0],[o,a+.09,0],[o,a+.17,0],[-o,a+.17,0])}}function pe({face:e,shaft:t},i,r,a,o){let l=i-2.08;t(0,0,[[-5,a],[l,a,C],[l+.24,a+.13,C],[l+.42,a*.82,C],[i,a*.82,C],[i+.25,a*1.17,C],[i+.52,a*1.17,C],[i+.7,a*.8,C],[i+r*.61,.22,C],[i+r*.68,.36,C],[i+r,0,C]],6);let s=a*.73;for(let n of[-1,1]){let u=n*a,c=i+r*.54;if(e(C,[u*.68,l,s],[u*1.29,l-1.7,s],[u*1.13,i+.68,s],[u*.89,i+.61,s]),e(C,[u*.77,i+.59,s],[u*1.26,i+.59,s],[u,c,s]),o){let h=u*.22,d=i-.81;e(he,[h-.065,d-.5,s],[h+.065,d-.5,s],[h+.06,d+.35,s],[h-.06,d+.35,s]),e(he,[h-.06,d+.34,s],[h+.06,d+.34,s],[h,d+.57,s])}}}function ct(e){let{align:t}=e,i=24,r=35;ut(e,r,i,2.75);for(let a=0;a<i;a++){let o=2.68+6.36*Math.sin(16.76*a+.34)**4;t(a*R/i,r),pe(e,o,3.36+1.73*Math.sin(25.67*a),.77+.29*(a%2),a%4!==0)}for(let a=0;a<19;a++){let o=4.2+7.74*Math.sin(a*13.2+1.7)**2;t((a+.42)*R/19,46+3*Math.sin(18.43*a)),pe(e,o,3.87+2.72*Math.cos(14.16*a),1.57,a%3===0)}de(e,63,3.29,384),de(e,88,8.55,512)}function ht(e){let{face:t,align:i}=e;i(0,0);let r=(a,o,l)=>[o*Math.sin(a),l,-o*Math.cos(a)];for(let a=0;a<144;a++){let o=a*R/144,l=o+R/144;for(let[s,n,u,c,h]of[[12.56,-.018,12.68,.046,T],[12.68,.046,12.97,.046,L],[12.97,.046,13.04,-.04,F],[13.04,-.04,13.04,-.44,D],[13.04,-.44,13.09,-.51,V],[13.09,-.51,12.28,-4,L],[17.98,-3.8,17.98,-.27,D],[17.98,-.27,18.13,-.15,T],[18.13,-.15,24,-.16,L]])t(h,r(o,s,n),r(l,s,n),r(l,u,c),r(o,u,c))}}function ft(){let e=ot(),t=[];ht(e);for(let i=0;i<12;i++){if(e.align(i*J,18.8),i%3===0)st(e);else{for(let r of[-1,1])fe(e,r*1.95,3.85,1.84,4.73,-.41,.55);e.ledge(0,-.1,0,10.32,.72,1.41,L),e.ledge(0,.62,.21,10.32,.14,1.48,T)}fe(e,0,5.53,4.31,6.59,.45,1.4),nt(e,t,i)}return ct(e),{walls:e.build(),fires:t}}var dt={vertexShader:Te.vertexShader,fragmentShader:`
    varying vec3 vRay;
    uniform float uHeat;
    ${K}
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
  `},ie=`
  uniform vec4 uImpulse;
  float resonance(vec2 p) {
    if (uImpulse.w <= 0.) return 0.;
    float delta = distance(p, uImpulse.xy) - uImpulse.z;
    float pulse = 1.-smoothstep(0.,3.6,abs(delta+.75));
    return uImpulse.w * pulse*pulse;
  }
`,pt={vertexShader:`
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
  `,fragmentShader:`
    varying vec3 vPoint;
    varying vec3 vNormal;
    varying vec4 vFinish;
    varying vec2 vBoard;
    uniform float uHeat;
    ${K}
    ${ie}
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
  `},mt={vertexShader:`
    varying vec2 lake;
    void main() {
      lake = position.xz;
      gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
    }
  `,fragmentShader:`
    uniform float uHeat;
    varying vec2 lake;
    ${K}
    ${ie}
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
  `},vt={vertexShader:De.vertexShader,fragmentShader:`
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
    ${ie}
    ${K}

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
  `};function gt(){let e=[],t=[];for(let r=0;r<5;r++){let a=e.length/3;e.push(-1,0,r,1,0,r,-1,1,r,1,1,r),t.push(a,a+1,a+2,a+2,a+1,a+3)}let i=new Y;return i.setAttribute("position",new N(e,3)),i.setIndex(t),i}function xt(e,{uHeat:t,uPulse:i,uShown:r,uNoise:a}){let o=new P,l=new P,s=new P,n=new A({uniforms:{uHeat:t,uPulse:i,uShown:r,uNoise:a,uLeft:{value:o},uRight:{value:l},uFacing:{value:s}},transparent:!0,blending:ae,depthWrite:!1,vertexShader:`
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
    `,fragmentShader:`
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
    `}),u=new re(gt(),n);return u.name="Warden mantle fire",u.frustumCulled=!1,e.add(u),function(c,h){u.visible=!!c,c&&(o.copy(c.leftShoulder),l.copy(c.rightShoulder),s.copy(h))}}function bt(e){return{key:"forge.warden",drape:we(),uniforms:{uHeat:e},header:`uniform float uHeat;
`,surface:`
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
    `}}function wt(){let e=[],t=[],i=[];function r(s,n,u){return[n*Math.sin(s),n*Math.cos(s),u]}function a(s,n,u,c){let h=e.length/3;e.push(...s,...n,...u),t.push(c,c,c),i.push(h,h+1,h+2)}let o=Math.PI/18;for(let s=-12;s<=12;s++){let n=o*s,u=n-o*.48,c=n+o*.48;for(let[g,f,m]of[[.51,.541,.19],[.541,.554,1],[.572,.588,.51]]){let x=r(u,g,0),w=r(c,g,0),M=r(u,f,0),_=r(c,f,0);a(x,w,M,m),a(M,w,_,m)}if(s%2||Math.abs(s)===12)continue;let h=r(n,s===0?.94:s%4?.697:.83,-.109),d=r(n,.583,.042);a(r(u,.55,0),d,h,.35),a(r(c,.55,0),d,h,.08),a(r(n-.013,.627,.045),r(n+.013,.627,.045),h,1)}let l=new Y;return l.setAttribute("position",new N(e,3)),l.setAttribute("facet",new N(t,1)),l.setIndex(i),l}function St(e){let t=new re(wt(),new A({uniforms:e,side:Ae,vertexShader:`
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
    `,fragmentShader:`
      varying float flare;
      varying float height;
      uniform float uHeat;
      uniform float uPulse;
      uniform float uShown;
      void main(){
        ${Be("uShown")}
        float glow = .83 + .17*sin(6.*height + uPulse*3.4);
        vec3 metal = vec3(.12,.09,.085) * flare;
        float vein = smoothstep(.43,1.,flare);
        vec3 coal = vec3(1.,.049,.003);
        gl_FragColor = vec4(metal + coal*vein*(.24+.59*uHeat)*glow,1.);
        ${k}
      }
    `}));return t.name="Warden crown",t.frustumCulled=!1,t}function Mt(e){let t=new Y,i=new Float32Array(336);for(let n=0;n<i.length;n++)i[n]=(n*.618033989+Math.sin(n*92.47)+1)%1;t.setAttribute("spark",new se(i,3));let r=new se(new Float32Array(i.length),3).setUsage(Re);t.setAttribute("position",r);let a=new A({uniforms:e,transparent:!0,blending:ae,depthWrite:!1,vertexShader:`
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
    `,fragmentShader:`
      varying float strength;
      void main() {
        vec2 at = gl_PointCoord*2.-1.;
        float falloff = max(0.,1.-dot(at,at));
        gl_FragColor = vec4(vec3(1.65,.13,.008)*strength*falloff*falloff,1.);
        ${k}
      }
    `}),o=new ke(t,a);o.name="Warden sparks",o.frustumCulled=!1;let l=-1;function s(n,u){let c=e.uPulse.value*1.34,h=!1;for(let d=0;d<r.count;d++){let g=i[d*3];if(!u&&Math.floor(l+g)===Math.floor(c+g))continue;let f=d%4===0?n.leftShoulder:d%4===1?n.rightShoulder:n.head;r.setXYZ(d,f.x+.46*(i[d*3+1]-.5),f.y+.2,f.z+.46*(i[d*3+2]-.5)),h=!0}l=c,h&&(r.needsUpdate=!0)}return{cloud:o,update:s}}function _t(e,t,i){let r=St(t),a=i?null:Mt(t),o=i?null:xt(e,t),l=new P,s=new P,n=new P,u=new P(0,1,0),c=new Ue;return e.add(r),a&&e.add(a.cloud),function(h,d){if(r.visible=!!h?.head&&t.uShown.value>.003,a&&(a.cloud.visible=r.visible),!r.visible){o?.(null);return}l.subVectors(h.leftShoulder,h.rightShoulder).normalize(),s.subVectors(h.neck,h.hips).normalize().lerp(u,.77),n.crossVectors(l,s).normalize(),s.crossVectors(n,l),c.makeBasis(l,s,n),r.quaternion.setFromRotationMatrix(c),r.position.copy(h.head).addScaledVector(n,-.25).addScaledVector(s,.062),a?.update(h,d),o?.(h,n)}}function yt(e,t){let i=new Ne(10,31,96).rotateX(-Math.PI/2),r=new re(i,new A({...mt,uniforms:t}));r.position.y=-3.55,r.renderOrder=.5,e.add(r)}function ea(e,t,i,r=be){let a={value:0},o={value:0},l={value:1},s={value:t.domElement.height},n={value:null},u=new le(0,0,0,0),c=new le(0,0,0,0),h={value:u},d=_t(e,{uHeat:a,uPulse:o,uShown:l,uHeight:s,uNoise:n},i),g={build:ft,ground:new Ie(12.66,144).rotateX(-Math.PI/2),decorate(p,S){n.value=S.uNoise.value,yt(p,S)},uniforms:{uHeat:a,uImpulse:h},sky:dt,floor:vt,masonry:pt},f,m=1;function x(p,S,b){let{boss:v,visualTime:y}=p,E=f!==v||y<o.value;f=v;let B=((v.phase??1)-1)*.5;E?(a.value=B,m=1):(a.value=ne.damp(a.value,B,3.7,S),m=ne.damp(m,v.hp<=0?0:1,6.3,S)),o.value=y,s.value=t.domElement.height,l.value=m*b*(v.opacity??1),d(v,E)}let w=bt(a);w.albedo=Se(t.capabilities?.maxTextureSize??0,Ee.value);let M=p=>r(p,n,u);function _(p){h.value=p?u:c}return{scenery:g,bossFinish:w,bossFX:M,update:x,effects:_}}var U=new P;function Tt(e){let t=document.createElement("i");return t.className="lock-marker",t.hidden=!0,document.body.append(t),{dispose(){t.remove()},update(i,r){r&&U.set(r.x,r.y+1.25,r.z).project(i);let a=!!r&&U.z<1&&Math.abs(U.x)<1&&Math.abs(U.y)<1;if(t.hidden===a&&(t.hidden=!a),!a)return;let o=e.getBoundingClientRect(),l=o.left+(U.x*.5+.5)*o.width,s=o.top+(.5-U.y*.5)*o.height;t.style.transform="translate("+l.toFixed(1)+"px,"+s.toFixed(1)+"px)"}}}var j={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},xe=class extends I{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof A?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=q.clone(e.uniforms),this.material=new A({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new te(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},me=class extends I{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Dt=class extends I{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ct=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new z);this._width=i.width,this._height=i.height,t=new G(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:X}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xe(j),this.copyPass.material.blending=He,this.timer=new Oe}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let l=this.renderer.getContext(),s=this.renderer.state.buffers.stencil;s.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),s.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}me!==void 0&&(o instanceof me?i=!0:o instanceof Dt&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Pt=class extends I{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Q}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}},Et={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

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

		}`},oe=class ee extends I{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new z(t.x,t.y):new z(256,256),this.clearColor=new Q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new G(o,l,{type:X,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new G(o,l,{type:X,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new G(o,l,{type:X,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),l=Math.round(l/2)}let s=Et;this.highPassUniforms=q.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new A({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let n=[6,10,14,18,22];o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new z(1/o,1/l),o=Math.round(o/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=q.clone(j.uniforms),this.blendMaterial=new A({uniforms:this.copyUniforms,vertexShader:j.vertexShader,fragmentShader:j.fragmentShader,premultipliedAlpha:!0,blending:ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Q,this._oldClearAlpha=1,this._basic=new Ge,this._fsQuad=new te(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(r,a),this.renderTargetsVertical[o].setSize(r,a),this.separableBlurMaterials[o].uniforms.invSize.value=new z(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=ee.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=ee.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let l=0;l<t;l++)i.push(.39894*Math.exp(-.5*l*l/(r*r))/r);let a=[],o=[];for(let l=1;l<t;l+=2){let s=i[l],n=l+1<t?i[l+1]:0,u=s+n;a.push((l*s+(l+1)*n)/u),o.push(u)}return new A({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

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

				}`})}_getCompositeMaterial(t){return new A({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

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

				}`})}};oe.BlurDirectionX=new z(1,0);oe.BlurDirectionY=new z(0,1);var W={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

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

		}`},zt=class extends I{constructor(){super(),this.isOutputPass=!0,this.uniforms=q.clone(W.uniforms),this.material=new Ve({name:W.name,uniforms:this.uniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this._fsQuad=new te(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===We?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xe?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===je?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ge?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qe?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ke?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ye&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ft={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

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

		}`},Lt=class extends xe{constructor(){super(Ft)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};function Bt(e,t,i,r){let{hero:a,boss:o}=t,{aspect:l}=e,s=l<=1,n=r?0:t.visualTime,u=i==="hero",c=i==="ult",h=u?a.x:c?o.x:(a.x+o.x)/2,d=u?a.z:c?o.z:(a.z+o.z)/2,g=u?1.06:c?2.56:1.48+a.y*.36,f=c?11.5:Math.max(5.5,at(a,o)+3.6),m=u?s?6.2:2.85:Math.max(s?c?21:12+a.y:c?9.4:5.4+a.y,f/((s?.92:.5)*l)),x=u?3.49+.12*Math.sin(n*.7):1.13+.2*Math.sin(n*1.45),w=u?.105:c?.4:.24;e.fov=u?35:Math.max(40,360/Math.PI*Math.atan(m/24));let M=m/(2*Math.tan(e.fov*Math.PI/360)),_=M*Math.cos(w);e.position.set(h+_*Math.sin(x),g+M*Math.sin(w),d+_*Math.cos(x)),e.lookAt(h,g,d),e.setViewOffset(l,1,s?0:-.215*l,s?.28:0,l,1),e.updateMatrixWorld()}var At={slam:1,heavy:-.3,finish:-1.3,land:-.94},ve=e=>[e.x,e.y,e.z];function Rt(e,t,i){let{aspect:r}=e,a=i?0:t.visualTime,o=r<=1,l=Math.sin(a*.23),s=(o?4.9:4.35)+.12*l,n=-.4+.07*Math.cos(a*.18),{x:u,z:c}=t.boss,h=o?0:Math.min(2.35,.69*r);e.fov=o?45:40,e.position.set(u+s*Math.sin(n),1.42+l*.08,c+s*Math.cos(n)),e.lookAt(u-h*Math.cos(n),o?1.51:2.02,c+h*Math.sin(n)),e.updateProjectionMatrix(),e.updateMatrixWorld()}function kt(e,t,i,r,a,o,l=!1){let{camera:s}=i,n=!l||l==="combo"||l==="impact",u=!l&&i.actionMode&&!i.high;s.view?.enabled&&!u&&(n||l==="warden")&&s.clearViewOffset(),u&&i.follow(e,t);let c=u?i.bossVisibility(e.hero,e.boss):1;return r.update(e.actors,t,c),a?.update(e,t,c),l==="warden"?Rt(s,e,i.reduced):n?u||i.update(e,t,o):Bt(s,e,l,i.reduced),c}function Ut(e,t){for(let i of e.events){let r=i.technique?-1.3*Me(i):At[i.kind];r&&!i.cinder&&t.impact(i.x,i.z,e.visualTime,r)}}function Nt(e,t,i,r,a){let{canvas:o,resolution:l,maxPixels:s,quality:n,profile:u=ze}=a,c=a.graphics??Fe(u,n),h=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),d=h?void 0:new G(1,1,{type:Ze}),g=new Ct(e,d),f=h&&new oe(new z(512,288),.52,.43,1.1),m=new Lt;g.addPass(new Pt(t,i)),f&&g.addPass(f),g.addPass(new zt),g.addPass(m);let x=Le(o,i,e,g,s,l),w=a.graphics&&r.restoreReflections;w&&o.addEventListener("webglcontextrestored",w);function M(p){r.setShadowSize(p.shadow),f&&(f.enabled=p.bloom),m.enabled=p.fxaa,x.setPixelLimit(a.graphics?p.pixels:Math.min(s,p.pixels))}function _(){w&&o.removeEventListener("webglcontextrestored",w),x.dispose(),r.dispose?.();for(let p of g.passes)p.dispose();f&&f.materialHighPassFilter.dispose(),g.dispose()}try{M(c.tier),x.sync()}catch(p){throw _(),p}return{scale:x.scale,dispose:_,readTargets(){let{width:p,height:S,samples:b}=g.readBuffer;return{width:p,height:S,samples:b,hdr:h,fxaa:m.enabled,bloomLevels:f.enabled?f.nMips:0,fallback:h?null:"no-float-target"}},async prepare(){if(await _e(e,t,i,g.readBuffer),!(!a.graphics||c.preset!=="auto"||m.enabled)){m.enabled=!0,f&&(f.enabled=!0);try{g.render(0)}finally{M(c.tier)}}},sync(p){let S=c.sample(p);S&&M(S);let b=x.sync();return b&&c.reset(),b||!!S},render:p=>g.render(p)}}async function ta(e,t,i,r={}){let a=new Je({canvas:e,powerPreference:"high-performance",alpha:!1});try{return await It(a,e,t,i,r)}catch(o){throw r.graphics?.renderer&&r.graphics.dispose(),a.dispose(),o}}async function It(e,t,i,r,{library:a,accents:o,weaponFX:l,body:s,castFactory:n=Pe,scenery:u,createStage:c,graphics:h}){e.debug.onShaderError=(v,y,E,B)=>{let H=[v.getProgramInfoLog(y),v.getShaderInfoLog(E),v.getShaderInfoLog(B)].filter(Boolean).join(" ");throw new Error("Shader compilation failed. "+H)},e.shadowMap.enabled=!0,e.shadowMap.type=et,e.toneMapping=ge,e.toneMappingExposure=1.05;let d=new tt,g=i.camera,f=c?.(d,e,i.reduced),m=s?.(e,r)??null,[x,w,M]=await Promise.all([ye(d,e,f?.scenery??u),n(d,a,m,f?.bossFinish),m]),_=Ce(d,o,{weaponFX:l,bossFX:f?.bossFX}),p=_.prepare,S=Tt(t);h?.connect(e);let b=Nt(e,d,g,x,{canvas:t,graphics:h,resolution:document.getElementById("scale"),profile:f?.profile,maxPixels:ue&&matchMedia("(pointer:coarse)").matches?1048576:2073600,quality:!ue&&!a?"high":r.get("quality")});return{dressed:!!M,dispose:b.dispose,readTargets:b.readTargets,scale:b.scale,prepare:b.prepare,sync:b.sync,orbit(v,y){i.orbit(v,y)},redraw(){b.render(0)},reset(){_.reset()},render(v,y,E,B=!1){kt(v,y,i,w,f,E,B),Ut(v,x),x.update(v.visualTime,y,g,ve(v.hero),ve(v.boss)),_.update(v.actors,v.events,y,g,v.clock,v.dangers),S.update(g,B?null:v.lock),p?(p(()=>b.render(y)),p=null):b.render(y)}}}export{ft as a,bt as b,_t as c,ea as d,Tt as e,kt as f,Ut as g,ta as h};
