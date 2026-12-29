import{lionSpine as At}from"../animation/lion-rig-AO45euDs.js";import{c as or,l as ir,a as rr,d as nr,C as ca,F as sr,J as fo,q as lt,o as Be,v as uo,H as Ua}from"../animation/lion-BzJGFOIm.js";import{c as ki,b as lr,d as cr}from"../effects/impact-Bv749rdX.js";import{a as pr}from"../rendering/visibility-C6wlmM6N.js";import{seededRandom as qe}from"../core/random-Dq9123Wn.js";import{a as dr}from"../effects/beam-COg_u2lB.js";import{c as to,b as hr,g as fr}from"../animation/motion-rig-DM7mUtBK.js";import{k as ur}from"../effects/particles-DuP0CeB2.js";import{e as mr}from"../animation/skeleton-B98BZmxi.js";import{observeViewport as gr}from"../rendering/viewport-CkVHhtvM.js";import{A as yr}from"../effects/brush-strokes-BI9W2bb8.js";import{qd as ha,qa as ja,oa as fa,Sd as Me,j as Ie,fe as Et,ge as vr,Fb as wr,td as ua,Sc as et,ia as Wa,Jb as zi,ra as xr,ae as Qe,Vc as fe,fd as Dt,dd as kt,Hd as br,Jd as ma,Qc as Le,Od as Mr,Pd as kr,nd as ve,Wd as Qt,Kd as zr,Qd as pa,Ic as U,Wc as Sr,we as Pr,re as _r,Md as Xt,Xd as $a,Tc as Jt,Rd as Ht,_d as we,Vd as Ca,i as Fr,qe as Ar,ja as Wr,Fc as Ae,nc as ct,Td as Ir,Hc as le,Rc as tt,Zc as mo,He as go,ne as jr,ld as Cr,kd as Vr,m as zt,md as gt,Be as Bt,sd as ga,ue as yo,Ld as qr,Ka as Rr,Gc as Gt,rd as Tr,od as Si,Id as Lr,l as Ur,h as $r,ca as Or,Mc as Yt,Oc as Yr,za as Xr,Xc as Zr,se as Er,Ne as Qr,_ as Hr,e as Gr}from"../vendor/three-webgl-CoCH-0n9.js";import{smoothStep01 as Nr}from"../combat/unit-CdcIwhuj.js";import{q as ne,clamp as H,lerp as ie,angleDelta as He,smoothStep as T,distanceBetween as jt,isPrimaryEcho as Wo,yawTowards as Pi,easeOutCubic as ao}from"../animation/idle-CJiOQn_X.js";import{a as Dr}from"../core/assets-C0x2qK5r.js";import{defineGetters as Jr}from"../core/exports-DsRW2w44.js";var _i={};Jr(_i,{bridgeEnd:()=>Ye,bridgeStart:()=>pn,bridgeWidth:()=>nn,compassSpokes:()=>rn,entryBossZ:()=>tn,gateHeight:()=>ln,gateRadius:()=>cn,gateScale:()=>sn,gates:()=>Fi,innerRing:()=>an,outerRadius:()=>Kr,outerRing:()=>on,plateShade:()=>hn,radius:()=>Br,shelter:()=>dn,trimRadius:()=>en,upperSpan:()=>he});var Br=12,Kr=17.5,en=17.02,tn=3.25,an=5.76,on=9,rn=16,nn=5.3,sn=1.46,ln=5.6794,cn=2.99008,Fi=[{x:-13.76,z:0,yaw:-Math.PI/2},{x:0,z:-13.76,yaw:Math.PI},{x:13.76,z:0,yaw:Math.PI/2}],he={x:-7.7,y:2.14,near:17.5+31,far:17.5+21,end:17.5+7},pn=17.5+81,Ye=17.5+88,dn={width:1.54,flare:.31},hn={width:1.06,flare:.121},fn=he.y+.0365,Ai=Ye-3;function un(t,e){return t*t+e*e<=17.5*17.5||Math.abs(t)<=5.3*.5&&e>0&&e<Ye?0:Math.abs(t-he.x)>1.6||e<he.end||e>Ai||e>he.far&&e<he.near?null:fn}var mn=t=>`
  if (${t}.y > 1.) {
    if (abs(${t}.x - (${he.x.toFixed(3)})) > 1.59 ||
      ${t}.z < ${he.end.toFixed(3)} || ${t}.z > ${Ai.toFixed(3)} ||
      (${t}.z > ${he.far.toFixed(3)} && ${t}.z < ${he.near.toFixed(3)})) { discard; }
  } else if (length(${t}.xz) > ${17.5.toFixed(3)} &&
    (abs(${t}.x) > ${(5.3/2).toFixed(3)} || ${t}.z < 0. || ${t}.z > ${Ye.toFixed(3)})) { discard; }`,gn=Object.freeze({id:"lion-arena",..._i,floorAt:un});function Io(t,e){let o=new Uint8Array(t*t*4);for(let r=0;r<o.length;r+=4)o[r]=171,o[r+1]=137,o[r+2]=128;function a([r,n],[p,c],[y,h],u){let g=Math.max(0,Math.floor(Math.min(r,p,y))),l=Math.max(0,Math.floor(Math.min(n,c,h))),d=Math.min(t,Math.ceil(Math.max(r,p,y))),m=Math.min(t,Math.ceil(Math.max(n,c,h))),x=p-r,f=y-r,w=c-n,z=h-n,v=x*z-f*w;if(!(Math.abs(v)<1e-6))for(let M=l;M<m;M++)for(let P=g;P<d;P++){let S=P+.5-r,_=M+.5-n,A=(S*z-_*f)/v,k=(_*x-S*w)/v;if(A<0||k<0||A+k>1)continue;let b=(M*t+P)*4,j=u*(.85+.16*k+.1*e());o[b]=Math.min(255,255*j),o[b+1]=Math.min(255,246*j*j),o[b+2]=Math.min(255,213*j),o[b+3]=255}}function s(r,n,p,c,y){let h=(g,l,d=0)=>{let m=Math.cos(c+d)*p,x=Math.sin(c+d)*p;return[r+m*g-x*l,n+m*l+x*g]},u=[r,n];a(h(-.012,.04),h(.01,.05),h(-.08,-.36),.61);for(let g=-3;g<=3;g++){let l=g*.615,d=.73-.043*g**2,m=h(0,d,l);for(let x of[1,-1]){let f=(.083-.0033*g**2)*x,w=h(f*1.2,d*.39,l),z=h(f*.95,d*.155,l),v=y*(x>0?1:.81);a(u,z,w,v),a(u,w,m,v),a(w,h(f*1.1,d*.63,l),h(0,d*.36,l),v*1.03),a(z,h(f*1.6,d*.33,l),h(0,d*.26,l),v*.96)}a(h(-.005,0,l),h(.005,0,l),m,y*1.24)}}function i(){let r=new ha(o,t,t);return r.generateMipmaps=!0,r.minFilter=ja,r.magFilter=fa,r.anisotropy=2,r.needsUpdate=!0,r}return{draw:s,texture:i}}function Wi(t){let e=Io(128,t);e.draw(66,43,110,.12,1.02);let o=Io(256,t);for(let a=0;a<42;a++){let s=a*2.399963,i=103*Math.sqrt(a/42),r=128+i*Math.sin(s),n=128+i*Math.cos(s),p=(36+23*t())*(1.07-.0031*i);o.draw(r,n,p,-s+t()*1.9-.95,.73+.22*t()+i*.0013)}return{leaf:e.texture(),spray:o.texture()}}function yn(t,e,o,a){let s=new Me(1,1,2,2).rotateX(-Math.PI/2),i=s.attributes.position;for(let h=0;h<i.count;h++)i.setY(h,.082-.26*i.getX(h)**2-.36*i.getZ(h)**2);s.computeVertexNormals();let r={map:o,alphaTest:.29,side:Ie},n=new Et(r),p=new vr({...r,depthPacking:wr});for(let h of[n,p])h.onBeforeCompile=u=>{h===n&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`#if NUM_DIR_LIGHTS > 0
            float sunward = max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.);
            outgoingLight += diffuseColor.rgb * vec3(.26, .23, .11) * (.65 + 3. * pow(sunward, 4.));
          #endif
          #include <opaque_fragment>`)),u.uniforms.mapleTime=a,u.vertexShader=`uniform float mapleTime;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vec3 centre = instanceMatrix[3].xyz;
          float sway = sin(dot(centre.xz,vec2(.9,.4)) - mapleTime * 2.);
          float flick = sin(3.7*mapleTime + dot(centre,vec3(4.2, 6.1, 1.7)) + 1.42*position.x);
          transformed.y += sway * .024 + flick * (.017 + .061 * dot(position.xz,position.xz));`)},h.customProgramCacheKey=()=>"scarlet-maple-sway";let c=new ua(s,n,e.length),y=new et;e.forEach(({origin:h,angle:u,pitch:g,tilt:l,width:d,hue:m},x)=>{y.position.copy(h),y.rotation.set(g,u,l,"YXZ"),y.scale.set(d,d*.92,d*.82),y.updateMatrix(),c.setMatrixAt(x,y.matrix),c.setColorAt(x,m)}),c.customDepthMaterial=p,c.name="Scarlet maple canopy",c.castShadow=!0,c.receiveShadow=!0,t.add(c)}function vn(){let t=qe(1633),e=512,o=Float32Array.from({length:e*e},()=>t()-.5),a=new Uint8Array(e*e*4);function s(r,n,p){let c=Math.floor(r),y=Math.floor(n),h=r-c,u=n-y,g=h*h*(3-2*h),l=u*u*(3-2*u),d=(m,x)=>o[(m&p-1)+e*(x&p-1)];return(1-l)*(d(c,y)*(1-g)+d(c+1,y)*g)+l*(d(c,y+1)*(1-g)+d(c+1,y+1)*g)}for(let r=0;r<e*e;r++){let n=r%e/e,p=Math.floor(r/e)/e,c=s(n*4,p*4,4),y=s(n*16,p*16,16),h=s(n*64,p*64,64),u=Math.abs(Math.sin(Math.PI*(n*3-p*2+c*1.4+y*.26+h*.086+o[r]*.023))),g=.46*Math.exp(-u*7)+Math.exp(-u*61),l=220+c*26+y*24+h*15+o[r]*17-g*(26+c*46);a[r*4]=Math.min(255,l+14),a[r*4+1]=Math.min(255,l+1),a[r*4+2]=Math.min(255,l-7+c*16),a[r*4+3]=255}let i=new ha(a,e,e);return i.wrapS=i.wrapT=Wa,i.generateMipmaps=!0,i.colorSpace=zi,i.anisotropy=4,i.minFilter=xr,i.magFilter=fa,i.needsUpdate=!0,i}function wn(){let t=vn();function e(a,s=.72){return new Qe({color:a,map:t,roughness:s})}function o(a,s){return new Qe({color:a,metalness:.48,roughness:.29,emissive:s})}return{marble:new Qe({vertexColors:!0,map:t,roughness:.54,bumpMap:t,bumpScale:.022}),ivory:e(16774366),stone:e(15128518),shadow:e(11575448),joints:e(7759460),dark:new Qe({color:4929841,roughness:.62}),gold:o(16759892,3478788),aged:o(12088626,1641220),bright:o(16768399,5974796),distant:new Et({color:13741472}),far:new Et({color:9864593})}}function ra(){let t=[],e=[],o=[],a=[];function s(r,n,p=0){let c=t.length/3,y=new fe(15853279).multiplyScalar(n);for(let[h,u,g]of r)t.push(h,u,g),e.push(h*.32+p,g*.32-p*.63),o.push(y.r,y.g,y.b);for(let h=1;h<r.length-1;h++)a.push(c,c+h,c+h+1)}function i(){let r=new Dt;return r.setAttribute("position",new kt(t,3)),r.setAttribute("uv",new kt(e,2)),r.setAttribute("color",new kt(o,3)),r.setIndex(a),r.computeVertexNormals(),r}return{stone:s,geometry:i}}function Nt(t,e=!0){let o=new Map,a=new br,s=new ma(1,1,1,16),i=new et,r=new Le;function n(u,g,l,d=0){r.makeRotationY(d).setPosition(u,g,l)}function p(u,g,l,d,m,x=1,f=1,w=1,z=0,v=0,M=0){i.position.set(l,d,m),i.scale.set(x,f,w),i.rotation.set(M,z,v,"YXZ"),i.updateMatrix(),o.has(u)||o.set(u,new Map);let P=o.get(u);P.has(g)||P.set(g,[]),P.get(g).push(i.matrix.clone().premultiply(r))}let c=(...u)=>p(a,...u),y=(u,g,l,d,m,x)=>p(s,u,g,l,d,m,x,m);function h(){for(let[u,g]of o)for(let[l,d]of g){let m=new ua(u,l,d.length);d.forEach((x,f)=>m.setMatrixAt(f,x)),m.castShadow=m.receiveShadow=e,m.computeBoundingSphere(),t.add(m)}o.clear()}return{at:n,place:p,box:c,post:y,finish:h}}function Ii(t=18){let e=new Mr;e.moveTo(-1,0);for(let o=1;o<=t;o++){let a=Math.PI*o/t;e.lineTo(-Math.cos(a),Math.max(0,Math.sin(a)))}return e.lineTo(1,1.16),e.lineTo(-1,1.16),e.closePath(),new kr(e,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)}function $t(t,e,o,a=!1){let s=new ve(e,o);return s.castShadow=a,s.receiveShadow=!0,t.add(s),s}function ji(t){let e=new Set;t.traverse(o=>{o.isMesh&&e.add(o.material)});for(let o of e){let a=o.onBeforeCompile,s=o.customProgramCacheKey();o.onBeforeCompile=(i,r)=>{a.call(o,i,r),i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
         float lensDistance = length(vViewPosition);
         if (lensDistance < 6.4) {
           float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
           float edge = smoothstep(3.4,6.4,lensDistance);
           if (grain >= edge) discard;
         }`)},o.customProgramCacheKey=()=>"clear-sight:"+s}}var xn=t=>t.getObjectByName("Sundial paving")?.material,bn=(t,e)=>t.getObjectByName("Fallen and drifting maple leaves")?.material.map??Wi(e).leaf,Mn=Object.freeze({...gn,clipToFloor:mn,surfaces:ra,paving:xn,leafSprite:bn}),Ft=he.x,mt=Ye-17.5,vo=20,oo=mt/vo,xa=(17.5+Ye)/2;function kn(t,e){let o=Nt(t),a=ra(),s=qe(121),i=5.3/2,r=17.5-.193,n=Ye-r,p=Math.ceil(n/.9),c=n/p;o.box(e.joints,0,-.251,r+n/2,5.3+.27,.49,n);for(let y=0;y<p;y++){let h=r+y*c;for(let u=0;u<5;u++){let g=-i+(u===0?0:u*1.18-(y%2?.59:0)),l=Math.min(i,g+(u===0&&y%2?.59:1.18)),d=g+.008,m=l-.008,x=h+.008,f=h+c-.008;m>d&&a.stone([[d,0,x],[d,0,f],[m,0,f],[m,0,x]],.81+s()*.175,s()*30)}}$t(t,a.geometry(),e.marble);for(let y of[-1,1]){for(let h of[1.835,1.976])o.box(e.aged,y*h,.002,xa,.028,.009,mt);o.box(e.ivory,y*i,-.028,xa,.52,.182,mt),o.box(e.aged,y*i,-.291,xa,.418,.091,mt),o.box(e.stone,y*i,-.553,xa,.6,.228,mt)}for(let y=0;y<vo;y++){let h=17.5+y*oo;for(let u of[-1,1])o.box(e.gold,1.91*u,.011,h,.165,.007,.165,Math.PI/4),o.box(e.dark,1.91*u,.016,h,.095,.005,.095,Math.PI/4)}o.box(e.gold,0,.007,17.5-.005,4.69,.022,.15),o.box(e.aged,0,.005,17.5+.22,4.7,.014,.046),o.finish()}function zn(t,e){let o=Ii(14),a=new Qt(1,.027,5,19,Math.PI),s=Nt(t),i=Nt(t,!1),r=[];function n(u,g,l,d,m,x,f,w=!1){let z=w?s:i,v=w?e.stone:g>0?e.distant:e.far,M=m*.52;z.at(u,g,l,d);for(let P=0;P<x;P++){let S=(P+.5)*m,_=m*.41;if(z.place(o,v,S,-M-.81,0,_,M,f),z.box(v,S,-.449,0,m+.005,.888,f+.12),z.box(w?e.ivory:e.distant,S,-.12,0,m+.04,.313,f+.602),w)for(let A of[-1,1])z.place(a,e.ivory,S,-M-.81,A*f*.5,_,M,4),z.place(a,e.aged,S,-M-.81,A*(f*.5+.057),_+.25,M+.22,1.6),z.box(e.gold,S,-.442,A*(f*.5+.09),m,.057,.088)}for(let P=0;P<=x;P++){let S=P*m;z.box(v,S,-22,0,m*.181,43.58,f),z.box(v,S,-M-.78,0,m*.24,.61,f+.5),z.box(v,S,-.411,0,m*.239,.646,f+.62),z.box(w?e.gold:v,S,-M-.39,0,m*.221,.158,f+.44),!w&&P%3===0&&(z.box(v,S,.437,0,m*.157,.889,f),z.place(p,v,S,1.78,0,.54,2.24,.54))}}let p=new zr(1,1,6);n(0,-.116,17.5,-Math.PI/2,mt/8,8,4.82,!0),n(Ft,he.y,he.end,-Math.PI/2,(he.far-he.end)/2,2,2.64,!0);let c=Ye-3;n(Ft,he.y,he.near,-Math.PI/2,(c-he.near)/6,6,2.64,!0);let y=qe(461);for(let[u,g]of[[he.end,he.far],[he.near,c]])for(let l=u+.4;l<g;l+=.965)for(let d of[-1,1])s.at(Ft,he.y,l),s.box(e.aged,d*1.377,.044,0,.218,.103,.945),y()>.53&&s.box(e.ivory,d*1.395,.154,0,.214,.168,.925);s.at(Ft,he.y,(he.near+he.far)/2);let h=new pa(1);for(let u=0;u<32;u++){let g=u%2?1:-1,l=.05+y()**3*.474;s.place(h,u%4?e.stone:e.aged,(y()-.5)*3,-.6-y()**2*8,g*(3+y()*2),l,l*.71,l*1.2,y()*6,y()*6)}for(let u of[[-148,-5,-63,.33,10,8,2.7],[-139,6,-66,.33,10,4,2.3],[-72,-8,-98,-.18,10.65,11,3],[21,-4,-96,.52,9,8,2.63],[44,4,-109.2,.52,9,4,2.55],[88,1,-39,-1.35,8.5,12,2.7],[-98,-4,5,-1.2,9.85,10,3.15],[-106,7,16,-1.2,9.85,5,2.97],[103,8,52,-1.98,9.6,9,3.4],[-97,-3,Ye+25,.2,10.2,14,3.1],[-120,9,Ye+6,-.312,11,5,3.2],[42,-6,Ye-21,-.08,10.5,10,2.9]])n(...u);for(let[u,g,l,d]of[[Ft,he.far-1,he.y-.14,3.73],[Ft,he.near+1,he.y-.14,3.73],[Ft,he.end+1,he.y-.14,3.73],[0,17.5+mt/8,-.25,5.62],[0,17.5+5*mt/8,-.25,5.62],[0,Ye-mt/8,-.25,5.62]])r.push([u,l-d*1.76,g,d,d*3.6,d,Math.PI/2]);return s.finish(),i.finish(),r}async function ba(t,e,o,a=!1){let{scene:s}=await to("app/raid-blockout/scenery/"+e),i=s.children[0],{geometry:r,material:n}=i;r.computeBoundingBox();let p=r.boundingBox.getSize(new U),c=r.boundingBox.getCenter(new U);r.translate(-c.x,-c.y,-c.z);let y=new et,h=new ua(r,n,o.length);h.name="Ascent "+e,h.castShadow=h.receiveShadow=a;for(let[u,[g,l,d,m,x,f,w]]of o.entries())y.position.set(g,l,d),y.scale.set(m/p.x,x/p.y,f/p.z),y.rotation.y=w,y.updateMatrix(),h.setMatrixAt(u,y.matrix);h.computeBoundingSphere(),t.add(h)}async function Sn(t,e){let o=zn(t,e);kn(t,e);let a=[];for(let s=0;s<vo;s++)for(let i of[-1,1])a.push([i*2.632,.609,17.5+oo*(s+.5),oo+.016,1.204,.397,-i*Math.PI/2]);await Promise.all([ba(t,"edge",a,!0),ba(t,"support",o,!0),ba(t,"island",[[-104,-9,-109,44,30,42,.5],[71,-12,-42,28,19,27,.64],[80,-6,51,41,30,40,-.37],[-52,-14,136,38,23,36,-.35]]),ba(t,"cathedral",[[-104,7.5,-110,22,27.5,24,.86],[79.8,9.15,52,19,24,22,-1.83]])])}function Pn(t){t.fog=new Sr(14852247,.0047);let e=new Pr(16764305,4.82);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-17.5-5,right:17.5+5,bottom:-26,top:26,near:1,far:135}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-23e-5,e.shadow.normalBias=.022,e.shadow.radius=2;let o=new _r(16773097,12236011,1.06);return t.add(e,e.target,o),{setShadowSize(a){let s=e.shadow,i=a||1;s.mapSize.x!==i&&(s.mapSize.set(i,i),s.intensity=a?1:0,s.autoUpdate=a>0,s.needsUpdate=!0)},update({player:a,dark:s,dawn:i,adjust:r}){let n=Math.max(0,Math.round((a.z-17.5)*4)/4);e.target.position.set(0,0,n),e.position.set(-46.2,17.1,n-34.2),o.intensity=1.06+i*.69-s*.39,o.color.setRGB(.98-.62*s,.9-.41*s,1),e.color.setRGB(1,.61+i*.21+.14*s,.29+i*.39+.56*s),e.intensity+=(4.82*(1-.84*s+i*.24)-e.intensity)*r}}}var jo=[[3.55,.32,.99,.89],[3.47,.84,.91,.8],[3.31,1.26,.74,.656],[3.12,1.94,.602,.52],[3.05,2.84,.518,.461],[2.99,3.81,.451,.41],[2.8,4.61,.408,.357],[2.42,5.41,.33,.29],[1.891,6.021,.242,.22],[1.29,6.47,.14,.128],[.59,6.843,.009,.012]];function _n(t){let e=new Xt(jo.map(([a,s])=>new U(t*a,s,0))),o=new Xt(jo.map(([,a,s,i])=>new U(s,i,a)));return(a,s,i=0)=>{let r=e.getPoint(a),n=o.getPoint(a),p=e.getTangent(a),c=1+.044*Math.cos(s*10),y=Math.cos(s)*(n.x*c+i);return r.add(new U(p.y*y,-p.x*y,Math.sin(s)*(n.y*c+i)))}}function Co(t,e,o){let a=new Dt,s=[],i=[],r=[],n=42,p=40;for(let c=0;c<=n;c++)for(let y=0;y<=p;y++){let h=c/n,u=e+(o-e)*h,g=c*(p+1)+y;s.push(...t(u,y*ne/p).toArray()),i.push(y/p,c/26),y<p&&c<n&&r.push(g,g+p+1,g+1,g+1,g+p+1,g+p+2)}return a.setAttribute("position",new kt(s,3)),a.setAttribute("uv",new kt(i,2)),a.setIndex(r),a.computeVertexNormals(),a}function Vo(t){let e=_n(t),o=(i,r)=>new $a(new Xt(i),Math.max(9,i.length),r,6),a=(i,r)=>Array.from({length:i},(n,p)=>r(p/(i-1))),s=[[Co(e,0,.82),"ivory"],[Co(e,.82,1),"gold"]];for(let i=0;i<10;i++){let r=(i+.5)*ne/10;s.push([o(a(31,n=>e(.058+.86*n,r+.145*Math.sin(4*n)*t,.014)),.021),i%2?"gold":"aged"])}for(let i of[.069,.083,.224,.474,.491,.817,.843])s.push([o(a(49,r=>e(i,ne*r,.012)),i===.224?.056:.031),"gold"]);for(let i of[-1,1])for(let r of[-1,1]){for(let p of[.225,.475])for(let c of[.36,.72,1.08]){let y=a(14,h=>e(p+.155*h,i*Math.PI/2+c*r*h**.69,.041));s.push([o(y,.026),"gold"])}let n=new Xt([[5.09,.12,.17],[4.37,.5,.19],[3.95,1.2,.174],[3.71,2.23,.14],[3.39,3.028,.17]].map(([p,c,y])=>new U(p*t,c,y*i)));s.push([new $a(n,20,.14,8),"stone"]),s.push([new $a(new Xt(a(18,p=>n.getPoint(p).add(new U(0,.008,.128*i)))),20,.033,6),"gold"])}return s}function Fn(t,e){let o={};for(let l of["ivory","gold","aged","stone","shadow","bright"])o[l]=e[l].clone();let a=5.6794/1.46,s=2.99008/1.46,i=Map.groupBy([...Vo(1),...Vo(-1)],l=>l[1]),r=Array.from(i,([l,d])=>[yr(d.map(m=>m[0])),l]),n=new Jt;n.name="Sun gates",n.scale.setScalar(1.46),t.add(n);let p=Nt(n),c=new Qt(s,.064,10,120),y=new Qt(s+.081,.012,6,120),h=new ma(1,1,1,12),u=new Ht(1),g=new pa(1,1);for(let{x:l,z:d,yaw:m}of Fi){p.at(l/1.46,0,d/1.46,m);for(let[x,f]of r)p.place(x,o[f],0,0,0);p.place(c,o.gold,0,a,0),p.place(y,o.bright,0,a,0);for(let x=0;x<48;x++){let f=x*ne/48,w=x%6===0;p.place(u,w?o.bright:o.aged,Math.cos(f)*2.06,a+Math.sin(f)*2.06,0,w?.137:.079,w?.091:.033,.084,0,f)}for(let x of[-1,1]){let f=3.577*x;p.box(o.shadow,f,.088,0,2.89,.176,2.04),p.box(o.ivory,f,.206,0,2.72,.159,1.933),p.box(o.gold,f,.332,0,2.48,.092,1.729),p.box(o.stone,f,.515,0,2.328,.291,1.665),p.box(o.ivory,f,.69,0,2.403,.108,1.776);for(let w of[-1,1]){p.place(h,o.aged,x*3.02,3.49,.442*w,.337,.083,.337,0,0,Math.PI/2),p.place(h,o.gold,x*3.02,3.49,.51*w,.236,.088,.236,0,0,Math.PI/2),p.place(g,o.bright,x*3.02,3.49,.569*w,.135,.147,.062);for(let z=0;z<16;z++){let v=ne*z/16;p.place(u,o.gold,x*3.02+.37*Math.cos(v),3.49+.37*Math.sin(v),.444*w,z%2?.168:.312,.047,.054,0,v)}}p.place(h,o.aged,x*2.45,a,0,.102,.764,.102,0,Math.PI/2),p.place(u,o.gold,x*2.316,a,0,.229,.187,.187),p.place(u,o.bright,x*2.112,a,0,.127,.25,.129),p.box(o.aged,f,.498,-.841,1.509,.155,.02);for(let w=-3;w<=3;w++)p.place(u,o.bright,f+w*.2,.494,-.86,.081,.069,.039)}}p.finish(),ji(n)}var An=`
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
  }
`,qo=`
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
`,Ci=`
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
`,Ro=Ci+`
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
`,Wn=Ci+`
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
`;function In(t){let e={seconds:{value:0},overview:{value:0},night:{value:0},loaded:{value:0},ridges:{value:null},ocean:{value:null}},o=[];function a(p,c,y,h){let u=new we({uniforms:e,toneMapped:!1,...h}),g=new ve(c,u);g.frustumCulled=!1,g.renderOrder=y,g.name=p,g.userData.environment=!0,o.push(g),t.add(g)}a("Sunset",new Ca(1,32,18),900,{vertexShader:An,fragmentShader:Wn,depthWrite:!1,side:Fr}),a("Cloud sea",new Me(448,448,96,96),895,{vertexShader:qo,fragmentShader:Ro}),a("Drifting mist",new Me(448,448,52,52),-10,{vertexShader:qo,fragmentShader:Ro,defines:{VAPOR:1},transparent:!0,depthWrite:!1});let s=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),i=new Ar;function r(p,c,y){return new Promise(h=>{let u="/app/lion-arena/sky-"+c+".webp",g=i.load(Dr(u),()=>h(!0),void 0,()=>h(!1));g.colorSpace=zi,g.wrapS=Wa,g.wrapT=y,e[p].value=g})}async function n(){if(typeof document>"u")return!1;let p=await Promise.all([r("ridges","horizon",Wr),r("ocean","sea",Wa)]);return e.loaded.value=Number(p.every(Boolean)),!!e.loaded.value}return{ready:n(),update(p,c,y=0,h=0){e.night.value=h,e.overview.value=Ae.clamp(y,0,1),e.seconds.value=s?.matches?0:p},dispose(){for(let p of o)t.remove(p),p.geometry.dispose(),p.material.dispose();e.ridges.value?.dispose(),e.ocean.value?.dispose()}}}var jn=new fe("#725547"),Cn=new fe("#332326"),To=new fe("#8c862e"),Vn=new fe("#90817b"),Lo=[13896962,10684677,12588036,16133891,16729349,16391682];function qn(){let t=new Uint8Array(65536),e=qe(9206);for(let a=0;a<128;a++)for(let s=0;s<128;s++){let i=(s+a*128)*4,r=s*ne/128,n=a*ne/128,p=r+.052*Math.sin(n*2+r*3)+.033*Math.cos(n*4-r*6),c=Math.pow(.5+.5*Math.cos(p*17-n*2),6),y=Math.sin(8*p+Math.sin(3*n+p*3)),h=202-93*c+23*y+28*Math.cos(34*p)+e()*43;t[i]=t[i+1]=t[i+2]=Math.min(255,h),t[i+3]=255}let o=new ha(t,128,128);return o.generateMipmaps=!0,o.magFilter=fa,o.minFilter=ja,o.wrapS=o.wrapT=Wa,o.needsUpdate=!0,o}function Rn(t,e,o,a){let s=[],i=[],r=[],n=[],p=[],c=new pa(1,1),y=new pa(1),h=new U,u=new fe,g=new U,l=new U,d=new U,m=new U;function x(S,_,A=5,k=2){let b=s.length/3,j=new Xt(S),F=S.length-1,I=o()*ne,W=k*F;j.getTangent(0,g),l.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0);for(let q=0;q<=W;q++){let C=q/W,V=Math.min(F-1,Math.floor(C*F)),R=Ae.lerp(_[V],_[V+1],C*F-V);j.getPoint(C,h),j.getTangent(C,g),d.crossVectors(g,l).normalize(),l.crossVectors(d,g).normalize();for(let $=0;$<A;$++){let O=ne*$/A+I,Z=O*4+C*4.5,Y=Math.cos(Z)*.09+Math.sin(O*3-C*5)*.06,E=R*(1+Y);if(m.copy(l).multiplyScalar(Math.cos(O)).addScaledVector(d,Math.sin(O)),u.copy(Cn).lerp(jn,.65+1.95*Y+.12*o()),u.multiplyScalar((.65+.27*m.y)*(.55+.45*Math.min(1,h.y*2))),m.y>.3&&h.y<.66&&u.lerp(To,(.66-h.y)*.38*o()),m.multiplyScalar(E).add(h),p.push(.39*Math.sin(O+C*.48)+I,1.5*C),s.push(m.x,m.y,m.z),i.push(u.r*1.34,u.g*1.32,u.b*1.31),q<W){let J=b+q*A,D=J+$,N=J+($+1)%A;r.push(D,N,D+A,D+A,N,N+A)}}}}function f(S,_,A,k=!1){let b=(_<.31?y:c).attributes.position,j=_*(k?.67:.71+o()*.29),F=_*(k?.211:.58+o()*.65),I=.78+o()*.27;for(let W=0;W<b.count;W++){let q=b.getX(W),C=b.getY(W),V=b.getZ(W),R=Math.cos(q*12+C*21+A)*Math.sin(C*4.9-V*12),$=1+R*.17,O=q*_*$,Z=V*j*$,Y=Ae.smoothstep(C+R*.65,.18,.66);u.copy(Vn).lerp(To,k?1:Y*.82),u.multiplyScalar(I*(.62+C*.42+R*.23)*(k?.56:1)),p.push((q+C+V)*.147,(V+q-C)*1.14),r.push(s.length/3),s.push(S.x+O*Math.cos(A)-Z*Math.sin(A),S.y+C*F*$,S.z+Z*Math.cos(A)+O*Math.sin(A)),i.push(u.r,u.g,u.b)}}function w(S,_,A){let k=7+Math.floor(A*3),b=ne*o(),j=o()*.26;for(let F=0;F<k;F++){let I=b+F*2.399963,W=Math.sqrt((F+.35)/k)*A,q=Math.cos(I)*W,C=Math.sin(I)*W*.88,V=new U(q,.27-.29*W+o()*.14,C).add(_),R=_.clone().lerp(V,.58);R.x+=.063*Math.sin(I),R.y-=.094;let $=_.clone().lerp(S,.05+.28*o());x([$,R,V],[.026,.017,.0035],4,1);for(let O=0;O<4;O++){let Z=I+O*2.399963,Y=O<1?0:.14+o()*.22,E=O>=1,J=new U(Y*Math.cos(Z),(E?.08:-.055)+o()*.21,Y*Math.sin(Z)).add(V),D=E?1.07+j+.22*o():.41+o()*.3,N=new fe(Lo[Math.floor(o()*Lo.length)]);N.multiplyScalar(D*(.59+.18*_.y)),n.push({origin:J,hue:N,width:(.41+o()*.25)*(.8+.29*A),angle:Z,tilt:(o()-.5)*1.24,pitch:o()*1.18-.25})}}}function z(S,_){let A=Math.atan2(S.x,S.z)+(o()-.5)*.36,k=Math.cos(A),b=Math.sin(A),j=(_%2?1:-1)*(1.045+o()*.135),F=.86+o()*.15,I=(o()-.33)*.12,W=(V,R,$)=>{let O=V*j+R*I;return new U(S.x+k*O+b*$,R*F,S.z-b*O+k*$)};f(W(0,-.046,.05),1.68,-A,!0);for(let V=0;V<39;V++){let R=V*2.399963,$=.45+o()*1.11,O=V<8?.2+o()*.27:.07+o()*.18;f(W(Math.cos(R)*$,.16-$*.095,Math.sin(R)*$*.7),O,R)}for(let V=0;V<10;V++){let R=ne*V/10+.28*o(),$=Math.cos(R),O=Math.sin(R)*.83,Z=1.15+o()*.48;x([W(.2,.57,0),W(.38*$+.06,.43,O*.44),W(.72*$+.1,.22+o()*.1,O*.76+.16*$),W(1.07*$,.14,O+.06*$),W(Z*$-.07,-.04,Z*O)],[.18,.125,.105,.065,.015],8)}let q=[W(0,.14,0),W(.19,.5,0),W(.07,.87,.11),W(-.29,1.2,.14),W(-.31,1.43,0),W(.15,1.7,-.13),W(.41,1.98,-.1),W(.29,2.27,.09),W(.63,2.54,.19),W(.93,2.82,.09),W(1.49,2.93,.03)];x(q,[.51,.36,.3,.248,.234,.191,.17,.13,.109,.068,.02],19,3),w(q[9],q[10],.8);let C=[[3,-2.3,1.3,-.2,.81],[4,-1.36,1.49,-.89,.57],[5,1.78,1.28,-.68,.48],[5,-1.42,2.32,.78,.69],[6,2.14,2.03,.47,.73],[6,-.27,1.84,1.19,.43],[7,-1.28,2.4,-.15,.81],[7,1.73,2.82,-.84,.76],[8,-.18,2.84,.59,.74],[9,.21,3.04,-.16,.69]];for(let[V,R,$,O,Z]of C){let Y=q[V],E=1.3-V*.1,J=W(R+o()*.32-.16,$+o()*.32-.16,O+o()*.32-.16),D=Y.clone().lerp(J,.35),N=Y.clone().lerp(J,.62);D.y-=.084+.12*o(),D.x+=.12*Math.sin(V*1.7),N.z+=.23*Math.sign(R),N.y+=.14*o();let L=N.clone().lerp(J,.65);L.y-=.056+o()*.22,x([Y,D,N,L,J],[.133,.1,.072,.041,.019].map(oe=>oe*E),8,2),w(N,J,Z);let ee=J.clone().lerp(N,.7);ee.y+=V<7?.046:.19,ee.z+=Math.sign(O)*.42,x([D,N,ee],[.046,.031,.01]),w(N,ee,Z*.69)}}e.forEach((S,_)=>z(S.clone().divideScalar(a),_));for(let S of n)S.origin.multiplyScalar(a),S.width*=a;c.dispose(),y.dispose();let v=new Dt;v.setAttribute("position",new kt(s,3)),v.setAttribute("color",new kt(i,3)),v.setAttribute("uv",new kt(p,2)),v.setIndex(r),v.scale(a,a,a),v.computeVertexNormals();let M=new Qe({vertexColors:!0,roughness:.91,map:qn()}),P=new ve(v,M);return P.name="Maples and root stones",P.receiveShadow=P.castShadow=!0,t.add(P),n}var ht=Ae.smoothstep,Uo=[15150085,16336650,10422531,12065033,13241857,16740108],Tn=new fe("#251e23"),Ln=new fe(4.2,.74,.028),Oa=Ye-3-17.5,Un=5.3*.5-.25,bt=(12+.474*(17.5-12))*Math.SQRT1_2,$n=[new U(-bt,0,-bt),new U(bt,0,-bt),new U(bt,0,bt),new U(-bt,0,bt)];function On(t,e,o,a){let s=new Me(1,1,2,1).rotateX(-Math.PI/2);s.attributes.position.setY(1,.082),s.attributes.position.setY(4,.031),s.computeVertexNormals();let i=new Et({map:e,alphaTest:.28,side:Ie}),r=()=>new fe(Uo[Math.floor(a()*Uo.length)]),n=[],p=[],c=Array.from({length:3},()=>({first:1/0,end:0})),[y,h,u]=c,g=new et,l=new fe;function d(M,P,S,_){n.push({patch:M,x:P,z:S,y:.013+a()*.008,size:_,spin:a()*ne,hue:r().multiplyScalar(.63+a()*.62),rustled:-1/0,struck:-1/0,homeX:P,homeZ:S,dx:0,dz:0,lift:0,glowing:!1})}for(let M=0;M<1510;M++){let P=ne*a(),S=M<710,_=.6+.24*Math.cos(P*4)+.1*Math.cos(P*18),A=17.5-.46-(S?11.7*_*a()**1.8:(17.5-1.5)*a()**1.46);d(S?y:h,Math.cos(P)*A,Math.sin(P)*A,.14+.18*a())}for(let M=0;M<65;M++){let P=17.5+a()*(Oa-1),S=(a()>.5?1:-1)*(Un-1.2*a()**3);for(let _=0;_<8;_++)d(u,S+(a()-.5)*.47,P+a()*.96,.12+.12*a())}for(let M=0;M<124;M++)d(u,(5.3-.4)*(a()-.5),17.5+a()*Oa,.15+.16*a());for(let M=0;M<242;M++){let P=M<95,S=M>=165,_=o[Math.floor(a()*o.length)].origin,A=P?_.x:S?-7+a()*8:(2*a()-1)*17.5-4,k=P?_.y:3.1+a()*4.3,b=P?_.z:S?17.5+a()*Oa:(2*a()-1)*17.5;p.push({x:A,y:k,z:b,phase:a(),life:3.7+a()*5.2,pitch:a()*ne,speed:.42+a()*1.12,size:.13+.18*a(),hue:r().multiplyScalar(1.39+a()*.5)})}let m=new ua(s,i,n.length+p.length);m.name="Fallen and drifting maple leaves",m.receiveShadow=!0,m.frustumCulled=!1;let x=m.instanceMatrix.setUsage(ct);t.add(m);function f(M,P,S,_,A,k,b,j){g.position.set(P,S,_),g.scale.setScalar(Math.max(A,1e-4)),g.rotation.set(k,b,j,"YXZ"),g.updateMatrix(),m.setMatrixAt(M,g.matrix)}n.forEach((M,P)=>{f(P,M.x,M.y,M.z,M.size,0,M.spin,0),m.setColorAt(P,M.hue)}),p.forEach((M,P)=>m.setColorAt(n.length+P,M.hue)),m.instanceColor.setUsage(ct);function w(M,P){let S=ki(M);if(!S)return;let _=7.4*S;for(let A of n){let k=A.x-M.x,b=A.z-M.z,j=k*k+b*b;if(j>_*_||P-A.struck<1)continue;let F=Math.sqrt(j),I=S*(1-F/_),W=(2.3+.8*Math.cos(A.spin))*I/Math.max(.1,F);A.struck=P+F*.031,A.dx=k*W,A.dz=b*W,A.lift=(1.9+.91*Math.sin(A.spin))*I}}let z=0;function v(M,P,S,_,A){if(M<z)for(let F of n)F.x=F.homeX,F.z=F.homeZ,F.struck=-1/0,F.airborne=!0;if(z=M,A)for(let F of A)w(F,M);let k=_?.heat??0,b=!1;if(!x.updateRanges.length)for(let F of c)F.first=1/0,F.end=0;for(let F=0;F<n.length;F++){let I=n[F];M-I.struck>=1&&I.struck!==-1/0&&(I.x+=I.dx,I.z+=I.dz,I.struck=-1/0,I.airborne=!0);let{x:W,y:q,z:C,spin:V,size:R}=I,$=P&&(W-P.x)**2+(C-P.z)**2<.42;$&&!I.touched&&(I.rustled=M),I.touched=$,M<I.rustled&&(I.rustled=-1/0);let O=(M-I.rustled)/.77,Z=S&&C>17.5-.1?C-S.z:-10,Y=k>0&&W*W+C*C<144&&_.reaches(I)?k:Z>-1.5&&Z<5?ht(Z,-1.5,.45)*(1-ht(Z,4.4,5))*ht(Math.abs(W-S.x)-S.radius,0,.14)*S.strength:0,E=M-I.struck,J=E>=0&&E<1;if(!J&&Y<=0&&!I.glowing&&O>=1&&!I.airborne)continue;I.patch.first=Math.min(I.patch.first,F),I.patch.end=Math.max(I.patch.end,F+1),(I.glowing||Y>0)&&(l.copy(I.hue).lerp(Ln,ht(Y,0,.3)).lerp(Tn,ht(Y,.32,.77)),m.setColorAt(F,l),b=!0,I.glowing=Y>0),I.airborne=O<1||J;let D=J?6.75*E*(1-E)**2:0,N=J?1-(1-E)**3:0,L=O<1?Math.sin(Math.PI*O):0,ee=Math.sin(Y*Math.PI),oe=L*.17+ee*.35;f(F,W+oe*Math.sin(V)+N*I.dx,q+oe+D*I.lift,C+.87*oe*Math.cos(V)+N*I.dz,R*(1-ht(Y,.58,1)),L+ee*2.55+D*V,V+3*oe+D*I.lift*4,oe*Math.sin(V)*5)}for(let F=0;F<p.length;F++){let I=p[F],W=(I.phase+M/I.life)%1,q=W*I.life,C=I.pitch+q*1.87,V=q*I.speed+.51*Math.sin(C),R=I.y*(1-W)+.29*Math.sin(C),$=ht(W,0,.12)*ht(R,0,.45)*(1-ht(W,.92,1));f(n.length+F,I.x+V,Math.max(.09,R),I.z+.3*V+.61*Math.cos(C),I.size*$,.92*Math.sin(C*1.34),C,.51+1.41*Math.sin(C*1.55))}b&&(m.instanceColor.needsUpdate=!0);let j=x.itemSize;x.clearUpdateRanges();for(let{first:F,end:I}of c)I>F&&x.addUpdateRange(F*j,(I-F)*j);x.addUpdateRange(n.length*j,p.length*j),x.needsUpdate=!0}return v}function Yn(t){let e=qe(15203),{leaf:o,spray:a}=Wi(e),s=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),i={value:0},r=new Jt;t.add(r);let n=Rn(r,$n,e,1.25);yn(r,n,a,i),ji(r);let p=On(t,o,n,e);return p(0,null,null),{update(c,y,h,u,g){i.value=s?.matches?0:c,p(i.value,s?.matches?null:y,h,u,s?.matches?null:g)}}}function Xn(t,e){let o=ra(),a=qe(9162),s=(g,l,d=0)=>[Math.sin(l)*g,d,Math.cos(l)*g],i=[.42,1.27,2.32,3.53];for(let g of[5.76,9,12,17.02,17.5]){let l=i.at(-1),d=Math.ceil((g-l)/1.51);for(let m=1;m<=d;m++)i.push(m===d?g:l+m*(g-l)/d)}let r=0;for(let[g,l]of i.entries()){let d=g===0?16:Math.max(12,Math.round(ne*l/24.36)*12),m=Math.max(2,Math.ceil(216/d)),x=g%2*.5;for(let f=0;f<d;f++){let w=(f+x)*ne/d,z=.005/Math.max(.6,l),v=ne/d-2*z,M=(.917+a()*.11)*(l>12?.39:1),P=a()*21,S=(a()-.5)*.002,_=r+.005,A=l-.005;for(let k=0;k<m;k++){let b=w+z+v*k/m,j=b+v/m;o.stone([s(_,b,S),s(A,b,S),s(A,j,S),s(_,j,S)],M,P)}}r=l}$t(t,o.geometry(),e.marble).name="Sundial paving";let n=$t(t,new ma(17.5,17.5-.08,.42,288),e.joints);n.position.y=-.215;function p(g,l,d,m){let x=$t(t,new Ir(g-l*.5,g+l*.5,288),d);x.rotation.x=-Math.PI/2,x.position.y=m}for(let[g,l]of[[.46,.056],[.57,.018],[3.53,.024],[5.76,.115],[9,.115],[12,.14],[12+.28,.032],[17.02,.11]])p(g,l+.04,e.joints,.002),p(g,l,e.gold,.004);let c=Nt(t,!1),y=192;for(let g=0;g<y;g++){let l=g*ne/y,d=g%12===0,m=d?.082:g%3===0?.04:.024,x=d?.66:g%3===0?.34:.16;if(c.at(0,0,0,l),c.box(e.aged,0,.003,12+.28+x/2,m,.008,x),d){c.box(e.gold,0,.006,12+1.28,.24,.009,.24,Math.PI/4),c.box(e.bright,0,.012,12+1.28,.11,.008,.11,Math.PI/4);for(let f of[5.76,9])c.box(e.aged,0,.007,f,.43,.008,.43,Math.PI/4),c.box(e.bright,0,.012,f,.29,.008,.29,Math.PI/4),c.box(e.gold,0,.017,f,.16,.008,.16,Math.PI/4)}}let h=ra(),u=ra();for(let g=0;g<16;g++){let l=g*ne/16,d=g%4===0,m=d?6.81:g%2===0?3.97:2.14,x=s(m,l,.014),f=s(.17,l,.014),w=g%2?.126:.197;h.stone([f,x,s(1.26,l+w,.014)],1),u.stone([f,s(1.26,l-w,.014),x],1),c.at(0,0,0,l);let z=d?12:9;c.box(e.aged,0,.003,(m+z)/2,d?.066:.022,.004,z-m),c.box(e.gold,0,.007,m+.44,.19,.009,.19,Math.PI/4)}$t(t,h.geometry(),e.bright),$t(t,u.geometry(),e.aged),c.post(e.aged,0,.011,0,.248,.018),c.post(e.bright,0,.023,0,.169,.009),c.finish()}function Zn(t,e){let o=Nt(t),a=Ii(),s=new Qt(1,.032,5,24,Math.PI),i=Math.floor(ne*(17.5-.4)/5.3),r=ne/i,n=2*(17.5-.4)*Math.tan(r*.5),p=n/2-.36;function c(y){let h=y*r;o.at(Math.sin(h)*17.5,0,Math.cos(h)*17.5,h)}for(let y=0;y<i;y++){if(c(y),o.place(a,e.stone,0,-3.42,-.82,p,2.64,1.03),o.place(s,e.gold,0,-3.42,-.245,p,2.64,2),o.place(s,e.ivory,0,-3.42,-.27,p+.16,2.86,2),o.box(e.stone,0,-.45,-.49,n,.46,.73),o.box(e.aged,0,-.61,-.14,n,.065,.12),o.box(e.ivory,0,-.21,-.36,n,.15,.85),o.box(e.ivory,0,-.939,-.01,.3,.71,.36),o.box(e.gold,0,-1.35,0,.137,.19,.13),y!==0){o.box(e.ivory,0,.048,-.28,n+.04,.118,.51),o.box(e.shadow,0,.188,-.28,n,.192,.276),o.box(e.ivory,0,.308,-.28,n+.057,.108,.43),o.box(e.gold,0,.243,-.43,n,.036,.045);for(let h=-5;h<=5;h++)o.box(e.stone,h*n/12,.172,-.41,.104,.147,.097)}c(y+.5),o.box(e.stone,0,-16.3,-.8,.93,31.2,1.42),o.box(e.shadow,0,-17,-.05,.43,30,.19);for(let h of[-.63,-1.12,-3.28,-3.65,-11.8])o.box(e.ivory,0,h,-.68,1.19,.22,1.65),o.box(e.aged,0,h-.148,-.68,1,.065,1.53);o.box(e.stone,0,.219,-.09,.54,.55,.62),o.box(e.gold,0,.477,-.09,.573,.045,.637),o.box(e.ivory,0,.56,-.09,.64,.125,.72)}o.finish()}function En(t,e){Xn(t,e),Zn(t,e)}function Qn(t){let e=Pn(t),o=In(t),a=wn(),s=Promise.all([Sn(t,a),o.ready]);En(t,a),Fn(t,a);let i=Yn(t);return{ready:s,setShadowSize:e.setShadowSize,dispose:o.dispose,update(r){e.update(r),o.update(r.time,r.camera,r.overview,r.dark),i.update(r.time,r.player,r.shade,r.scorch,r.events)}}}var wo=new U(0,1,0),$o=new le().setFromAxisAngle(wo,-Math.PI*.5),Hn=new tt(0,0,0,"YXZ"),ut=new le,Oo=new le,io=new le,Ya=new U,Oe=new U,ot=new U,na=new U,st=class{constructor(t,e,o,a){this.indices=t,this.pivot=new U(e,o,a),this.position=new U,this.orientation=new le,this.physical=new le,this.last=new le,this.rotation=new le}at(t,e){return e.subVectors(t,this.pivot).applyQuaternion(this.rotation).add(this.position)}align(t){this.orientation.copy(t),this.rotation.multiplyQuaternions(t,$o)}read(t,e,o){t&&t.at(this.pivot,this.position),this.physical.copy(e.quaternion).premultiply(io).normalize(),this.align(this.physical),o&&this.last.copy(this.orientation)}recover(t,e,o){Oo.copy(t.physical).invert().multiply(this.physical),this.align(Oo.slerp(e,o).premultiply(t.orientation))}bend(t,e,o,a,s){t.at(this.pivot,this.position),this.recover(t,ut.setFromEuler(Hn.set(e,o,a)),s)}aim(t,e,o,a){ot.subVectors(e,this.pivot).applyQuaternion($o).normalize(),this.recover(t,ut.setFromUnitVectors(ot,o.normalize()),a)}redirect(t,e){this.align(ut.setFromUnitVectors(t,Ya.copy(e).normalize()).multiply(this.orientation))}limit(t,e,o,a){t.at(this.pivot,this.position);let s=this.last.angleTo(this.orientation);s>a&&this.align(this.last.slerp(this.orientation,a/s)),this.clearFloor(e,o),this.last.copy(this.orientation)}clearFloor(t,e){if(ot.subVectors(t,this.pivot).applyQuaternion(this.rotation),this.position.y+ot.y>=e)return;let o=ot.length(),a=H((e-this.position.y)/o,-1,1),s=Math.sqrt(1-a*a)/Math.max(1e-5,Math.hypot(ot.x,ot.z));Ya.set(ot.x*s,a,ot.z*s),this.align(ut.setFromUnitVectors(ot.normalize(),Ya).multiply(this.orientation))}write(t,e,o){for(let a of this.indices)this.at(Oe.fromArray(e.centers,a*3),Oe),o<1?(ut.fromArray(t,a*8).slerp(this.rotation,o).toArray(t,a*8),na.fromArray(t,a*8+4).lerp(Oe,o).toArray(t,a*8+4)):(this.rotation.toArray(t,a*8),Oe.toArray(t,a*8+4))}},Yo=class extends st{constructor(...t){super(...t),this.socket=new U,this.delta=new le,this.grasp=new U,this.arc=new le}write(t,e,o){let a=this.indices[0],s=8*a;if(ut.fromArray(t,s),this.socket.copy(this.pivot).sub(Oe.fromArray(e.centers,3*a)).applyQuaternion(ut).add(Oe.fromArray(t,s+4)),this.grasp.lerpVectors(this.socket,this.position,o),this.delta.multiplyQuaternions(this.rotation,ut.invert()),o<1){let{x:i,y:r,z:n,w:p}=this.delta,c=this.delta.dot(this.arc)<0?-1:1;this.arc.set(c*i,c*r,c*n,c*p);let y=Math.hypot(i,r,n),h=Math.atan2(y,this.arc.w)*o,u=Math.sin(h)/Math.max(1e-8,y);this.delta.set(this.arc.x*u,this.arc.y*u,this.arc.z*u,Math.cos(h))}else this.arc.identity();for(let i of this.indices)ut.fromArray(t,8*i).premultiply(this.delta).toArray(t,8*i),this.follow(t,8*i+4)}follow(t,e){Oe.fromArray(t,e).sub(this.socket).applyQuaternion(this.delta).add(this.grasp).toArray(t,e)}},$e=new U,it=new U,aa=new U,Xa=new U,oa=new U,Ma=new U,Za=new U,Xo=class{constructor(t,e,o){this.top=t,this.middle=e,this.end=o,this.first=t.pivot.distanceTo(e.pivot),this.second=e.pivot.distanceTo(o.pivot),this.upper=new U,this.lower=new U,this.plant=new U,this.guide=new U}reach(t,e,o,a,s,i){let{top:r,middle:n,end:p,first:c,second:y,upper:h,lower:u,plant:g}=this;t.at(r.pivot,r.position),r.aim(t,n.pivot,h,s),n.aim(t,p.pivot,u,s),Ma.subVectors(n.pivot,r.pivot).applyQuaternion(r.rotation).normalize(),Za.subVectors(p.pivot,n.pivot).applyQuaternion(n.rotation).normalize(),oa.copy(r.position).addScaledVector(Ma,c).addScaledVector(Za,y),oa.lerp(g,a),oa.y=Math.max(oa.y,o),$e.subVectors(oa,r.position);let l=H($e.length(),Math.abs(c-y)+.001,c+y);$e.normalize();let d=(c*c-y*y+l*l)/(2*l),m=Math.sqrt(Math.max(0,c*c-d*d));it.copy(Ma).lerp(this.guide,i),it.addScaledVector($e,-it.dot($e)),it.lengthSq()<1e-8&&(na.set(Math.sign(r.pivot.z),0,1).applyQuaternion(t.orientation),it.copy(na).addScaledVector($e,-na.dot($e))),it.normalize();let x=e-r.position.y-d*$e.y;if(m*it.y<x){aa.copy(wo).addScaledVector($e,-$e.y);let f=H(x/Math.max(m*aa.length(),1e-5),-1,1);aa.normalize(),Xa.crossVectors($e,aa);let w=Xa.dot(i>.5?this.guide:it)<0?-1:1;it.copy(aa).multiplyScalar(f).addScaledVector(Xa,w*Math.sqrt(1-f*f))}h.copy($e).multiplyScalar(d).addScaledVector(it,m),u.copy($e).multiplyScalar(l).sub(h),r.redirect(Ma,h),n.position.addVectors(r.position,h),n.redirect(Za,u),p.position.addVectors(n.position,u)}};function Zo(t){let e=new Xo(new st(t?[43,5]:[6],-.004,.984,t?-.102:.095),new st(t?[44]:[7],-.011,.55,t?-.137:.123),new st(t?[63,64]:[57,58],-.046,.123,t?-.172:.165)),o=new Xo(new st(t?[11]:[9],-.053,1.425,t?-.179:.172),new st(t?[12]:[13],-.074,1.215,t?-.333:.326),t?new Yo([29,30,31,32,33,34,35,36,37,38,39,40,41,42,51,52,55,56,61,62],-.022,1.03,-.483):new Yo([14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,49,50,53,54,60,65],-.005,1.031,.479));return{leg:e,arm:o,side:t?"left":"right",sign:t?1:-1,toe:new U(.088,.018,t?-.179:.172),tip:new U}}function Gn(){let t=new st([48,1,59],-.018,1.222,-.004),e=new st([47],-.004,1.033,-.004),o=new st([10,46,8,45],-.022,1.258,-.004),a=new st([2,3,4],-.046,1.488,-.004),s=new U(-.032,1.341,-.004),i=new U(-.025,1.579,-.004),r=[Zo(!0),Zo(!1)],n=[[t,null,"waist"],[e,t,"pelvis"],[o,t,"chest"],[a,o,"neck"]];for(let{leg:h,arm:u,side:g}of r)n.push([h.top,e,g+"Thigh"],[h.middle,h.top,g+"Shin"],[h.end,h.middle,g+"Foot"],[u.top,o,g+"Arm"],[u.middle,u.top,g+"Forearm"],[u.end,u.middle,g+"Hand"]);let p;function c(h,u,g,l){io.setFromAxisAngle(wo,-h.yaw),t.position.copy(u).sub(h).applyQuaternion(io);for(let[d,m,x]of n)d.read(m,g[x],l)}function y(h,u,g){p??=new Float32Array(u.stride),p.set(h);for(let[d]of n)d.write(p,u,g);let l=u.count*8;for(let d of u.keys)d==="tip"||d==="base"?r[1].arm.end.follow(p,l):(d==="hips"?Oe.copy(e.position):d==="chest"?o.at(s,Oe):d==="head"?a.at(i,Oe):d==="leftFoot"||d==="rightFoot"?Oe.copy(r[d==="leftFoot"?0:1].leg.end.position):Oe.fromArray(h,l),na.fromArray(h,l).lerp(Oe,g).toArray(p,l)),l+=3;return p}return{waist:t,pelvis:e,chest:o,neck:a,limbs:r,read:c,write:y}}var Lt=new U(0,1,0),Eo=Math.PI*.5;function ka(t,e,o){return ie(Math.min(t,e),e,o)}function Nn(){let t=Gn(),{waist:e,pelvis:o,chest:a,neck:s}=t,i=new U,r=new le,n=new le,p=new tt(0,0,0,"YXZ"),c,y,h,u,g,l;function d(f,w){c=f.player,y!==f.grab&&(u=void 0,l=0),y=f.grab,h=w.grip}function m(f,w,z){r.copy(y.ragdoll.parts.waist.quaternion).normalize(),u===void 0&&(i.copy(Lt).applyQuaternion(r),u=Math.hypot(i.x,i.z)>.14?Math.atan2(i.x,i.z):f.yaw,g=He(u,f.yaw)),g+=He(u+g,f.yaw);let v=T(z/.305),M=T((z-.225)/.335),P=T((z-.5)/.48),S=M*(1-P),_=u+g*T((z-.31)/.61),A=Eo-.645*M-(Eo-.645)*P,k=-f.y,b=T(z/.16),j=T(z/.43),F=T(z/.37),I=(z-l)*11;l=z,n.setFromEuler(p.set(A,_,0)),r.slerp(n,v),e.align(r.premultiply(n.setFromAxisAngle(Lt,-f.yaw))),e.position.y=ie(e.position.y,k+.273+.216*M+.702*P,v)+.21*v*(1-v),o.bend(e,-.29*S,-y.side*.16*S,0,j),a.bend(e,.125*S,y.side*.18*S,.08*y.side*S,F),s.bend(a,-.49*(1-P),0,0,F);for(let{leg:W,arm:q,sign:C,side:V,toe:R,tip:$}of t.limbs){let O=C*y.side,Z=T((z-.41+.07*O)/.33),Y=ka(W.middle.position.y,k+.087,b),E=ka(W.end.position.y,k+.125,b),J=ka(q.middle.position.y,k+.087,b),D=ka(q.end.position.y,k+.14,b),N=.135+.81*S+.26*S*O,L=.29+.86*S-.12*S*O;W.upper.set(C*(.18+.25*S),-Math.cos(N),Math.sin(N)),W.lower.set(C*.12,-Math.cos(L),-Math.sin(L)),W.guide.set(C*.6,-.19,1).applyAxisAngle(Lt,_-f.yaw),W.plant.set(.205*C,k+.125,.155*O-.066).applyAxisAngle(Lt,He(f.yaw,_)*.5),W.reach(o,Y,E,Z,j,T(z/.28)),W.end.aim(o,R,W.lower.set(C*.16,-.67,.73),j),W.top.limit(o,W.middle.pivot,Y,I),W.middle.limit(W.top,W.end.pivot,E,I),W.end.limit(W.middle,R,k+.074-.25*(1-b),I);let ee=T((z-.08)/.27)*(1-T((z-.505+.037*O)/.26));q.upper.set(C*(.57-.27*P),-.56-.35*P,.14-.28*P),q.lower.set(C*(.11-.36*ee),-.14-.59*P,.95-.36*P),q.guide.set(C*.85,-.18,-.45).applyAxisAngle(Lt,_-f.yaw),q.plant.set(.292*C,k+.154,.295+.05*O).applyAxisAngle(Lt,u-f.yaw),q.reach(a,J,D,ee,F,T(z/.21)),q.end.bend(q.middle,-.31*ee,.16*C,0,F);let oe=I*1.32;q.top.limit(a,q.middle.pivot,J,oe),q.middle.limit(q.top,q.end.pivot,D,oe),q.end.limit(q.middle,$.fromArray(w.hands[V].tip),k+.102-.6*(1-b),I)}}function x(f,w,z){if(!y?.ragdoll||f!==c)return;let{parts:v}=y.ragdoll,M=y.phase==="hold",P=y.fatal?0:y.getUp??0,S=M?y.grip:1-T((P-.705)/.295);if(S!==0)return(P<=0||P<l)&&(l=0),t.read(f,M&&h?h:v.waist.position,v,!l),P>0&&m(f,z,P),t.write(w,z,S)}return{pose:x,update:d}}var Mt=(t,e,o,a)=>T((t-e)/(o-e))*(1-T((t-o)/(a-o)));function Dn(t,e){let[o,a,s,i,r]=t.parts,n=s.rest.distanceTo(i.rest),p=o.rest.distanceTo(a.rest)+a.rest.distanceTo(s.rest),c=new U,y=new U,h=new le,u=Math.sign(o.rest.x),g=[o,a,s].map((l,d)=>{let m=t.parts[d+1];return{link:l,next:m,bind:new U().subVectors(m.rest,l.rest).normalize()}});return l=>{let d=o.position.y-i.position.y,m=l*T((d-.62)/.48)*(1-T((r.position.y-.06)/.32));if(m<=0)return;let x=.15+1.04*T((1.43-d)/.66)+H((o.position.z-i.position.z)*.2,-.25,.16);c.set(-.055*u,Math.cos(x),-Math.sin(x)).normalize().multiplyScalar(n).add(i.position),y.subVectors(o.position,i.position);let f=y.length();if(f+n>p){y.divideScalar(f);let w=(n**2+f**2-p**2)/(2*f);c.sub(i.position);let z=c.dot(y);z<w&&(c.addScaledVector(y,-z).setLength(Math.sqrt(Math.max(0,n**2-w**2))),c.addScaledVector(y,Math.min(n,w))),c.add(i.position)}s.position.lerp(c,m),e(t,m);for(let{link:w,next:z,bind:v}of g)y.subVectors(z.position,w.position).normalize(),h.setFromUnitVectors(v,y).multiply(w.base),w.orientation.slerp(h,m)}}function Jn(t,e,o){let a=e.filter(n=>!n.front).map(n=>Dn(n,o)),s=new tt(0,0,0,"YXZ"),i=new le;function r(n,p,c,y,h,u){for(let g=0;g<6;g++){let l=t[g],d=Math.min(g/3,1),m=g<4?d:g===4?1.14:1.34;l.position.y+=ie(n,p,d),l.position.z+=m*h,l.position.x+=m*u;let x=c*(g<4?d:.46);i.setFromEuler(s.set((n-p)*.45,y*d,x)),l.orientation.premultiply(i)}for(let g of e){let[l,d]=g.parts,m=g.front?p+c*l.rest.x:n,x=g.front?h-y*l.rest.x:0;l.position.y+=m,l.position.z+=x,g.front&&(l.position.x+=u,d.position.y+=m*.39,d.position.z+=x*.53,d.position.x+=u*.56)}}return(n,p)=>{if(!n?.hunt&&!n?.profile||n.phase!=="fight")return;let{attack:c,hunt:y,grab:h}=n,u=c??y?.last,g=1-(h?.grip??0);if(u?.hunting&&!u.retaliation&&!n.boss.recovery?.interrupted&&g>0&&(c||y.sinceStrike<.45)){let l=c?c.elapsed-c.wind:y.sinceStrike+u.active,d=u.side;if(u.kind==="pounce"){let m=Mt(l+u.airTime,-u.lockAt,-.13,.056),x=Mt(l+u.airTime,-.12,.047,.21),f=Mt(l,-.036,.086,.26),w=Mt(l,.078,.216,.45);r(-.153*m-.137*w,-.11*m+.1*x-.185*f,-d*.09*f,0,.128*x-.098*f,d*.067*f)}else if(u.kind==="swipe"){let m=Mt(l,-u.wind,-.2,.06),x=Mt(l,-.11,.17,.427)*(u.damaged?1-.45*T(l/.16):1);r(-.077*m,-.122*m-.087*x,d*(.193*m-.146*x),d*(.205*m-.299*x),-.096*m+.13*x,-d*(.149*m+.07*x))}else if(u.kind==="rush"||u.kind==="bite"){let m=u.kind==="rush",x=g*Mt(l,-u.wind,m?-.083:-.21,m?.32:-.04),f=g*Mt(l,-.15,.013,.23);r(-.115*x,-.143*x,-d*(m?.173:.064)*x,-d*.1*x,-.145*x+.114*f,d*.075*x)}}for(let l of a)l(g*(1-p))}}var Bn=new Set(["paws","hunt"]),Vi=new Set(["mane","orb","gate","eclipse"]),qi=t=>!!t.hunting||Bn.has(t.family),Kn=t=>!t.hunting&&(t.family==="tail"||Vi.has(t.family)),Qo=t=>t.family==="paws"||t.key==="hunt-swipe"||t.key==="hunt-bite",e0=t=>Vi.has(t.family)||t.key==="fault-line",za=new U(0,1,0);function Ho(t,e,o){let a=new U,s=new U,i=new le,r=new le,n=new tt(0,0,0,"YXZ"),p,c,y,h;function u(){p=null}function g(d,m,x,f){a.set(1,0,0).applyQuaternion(d.orientation);let w=H(He(Math.atan2(a.x,a.z),m)*x,-f,f);return d.orientation.premultiply(i.setFromAxisAngle(za,w)),w}function l(d,m,x,f=null){let{boss:w,player:z,attack:v}=m;a.set(1,0,0).applyQuaternion(o.orientation);let M=Math.atan2(a.x,a.z),P=-Math.asin(H(a.y,-1,1));p!==w&&(p=w,c=w.yaw,y=H(M,-.92,.92),h=H(P,-.35,.48)),y-=He(c,w.yaw),c=w.yaw;let S=z.x-w.x,_=z.z-w.z,A=S*Math.cos(w.yaw)-_*Math.sin(w.yaw),k=S*Math.sin(w.yaw)+_*Math.cos(w.yaw),b=A-o.position.x,j=k-o.position.z,F=k<0&&Math.abs(A)<-.32*k?Math.sign(w.gait.turning||y||A||1)*1.21:Math.atan2(b,Math.max(.14,j)),I=f===null?1.23-.27*x:.91,W=H(F,-I,I),q=w.y+o.position.y+.17-z.y-1.23,C=Math.hypot(b,j),V=Math.atan2(q,f===null?Math.max(.72,C-.26):C+.55),R=1-Math.exp(-d*23);y+=H((W-y)*R,-9.7*d,9.7*d),h+=H((H(V,-.96,.7)-h)*R,-5.4*d,5.4*d);let $=v?v.elapsed-v.wind:1,O=(1-(v&&(qi(v)&&v.key!=="burrow"||v.key==="sun-dog")?T(($+.215)/.152)*(1-T(($-.097)/.26)):0)*(v?.kind==="bite"?.97:.58))*(1-(m.grab?.grip??0)),Z=f??O*(v?.flight?.71:.94),Y=f===null?g(t,.22*y,Z*.68,.192):0,E=g(e,.55*y,Z*.88,.43);s.copy(e.position),e.position.sub(t.position).applyAxisAngle(za,Y*.76).add(t.position),o.position.sub(s).applyAxisAngle(za,E*(f===null?.67:.17)).add(e.position);let J=H(He(M,y),-1.63,1.63)*Z,D=H(h-P,-1.11,.67)*Z*.94;a.set(1,0,0).applyAxisAngle(za,y*.55),e.orientation.premultiply(i.setFromAxisAngle(a,.31*h*Z)),r.setFromEuler(n.set(P,M,0)).invert(),i.setFromEuler(n.set(P+D,M+J,0)).multiply(r),o.orientation.premultiply(i)}return{reset:u,update:l}}var t0=new Set(["break","stagger","countered","defeat","tumble","roar","lock12","lock04"]),Ri={bite:.68,pounce:.49,rush:.34,swipe:.41};function xo(t){return!t?.boss.reaction?.broken||t.attack?.retaliation?!1:!(t.hunt?.provoked&&t.hunt.mode==="chase"&&!t.boss.recovery)}function bo(t){let e=t?.boss;return t?.phase==="fight"&&(t.hunt||t.integrated)&&!xo(t)&&!e.recovery?.interrupted&&!t0.has(e.motion)}function Ti(t){let{boss:e,attack:o,predator:a,player:s}=t,i=T((e.speed-1.7)/6.4),r=1-T((jt(e,s)-3.5)/5.7),n=o?T(o.elapsed/(o.retaliation?.095:.18))*(1-T((o.elapsed-o.wind-.04)/.27)):0;return Math.max(.18+.2*r+.32*i+.1*a.effort,n,t.grab?.grip??0)}function a0(t,e,o,a){let s=e.attack,i=Ri[s?.kind],r=.077+o*(.21+.045*a),n=Math.max(t.rotation.x,r);if(!i){t.rotation.x=n;return}let{elapsed:p,wind:c}=s,y=c-p,h=s.kind==="bite",u=s.retaliation?.077:.093,g=h?T((u-y)/(u-.005)):T((.055-y)/.16),l=T(p/(c*(s.retaliation?.29:.48))),d=h?0:.09,m=.077+ie((i+(s.retaliation?.12:0))*l,d,g),x=T(p/(s.retaliation?.08:.13))*(1-T((-y-.12)/.19));t.rotation.x=ie(n,m,x)}function o0(t,e){let o=new Dt,a=t.attributes.position.clone();o.setIndex(t.index),o.setAttribute("position",a),o.computeVertexNormals();let s=o.attributes.normal.clone();for(let r=0;r<a.count;r++)a.setXYZ(r,a.getX(r)+e.getX(r),a.getY(r)+e.getY(r),a.getZ(r)+e.getZ(r));o.computeVertexNormals();let i=o.attributes.normal;for(let r=0;r<i.array.length;r++)i.array[r]-=s.array[r];return i}function Li(t,e){return t.getX(e)<.0725&&t.getY(e)>.673&&t.getY(e)<.856}function i0(t,e){let o=t.skeleton.bones.indexOf(e),{geometry:a}=t,{position:s,skinIndex:i,uv:r}=a.attributes,n=new mo(new Float32Array(s.count*3),3);n.name="Snarl";for(let p=0;p<s.count;p++){if(i.getX(p)!==o||Li(r,p))continue;let c=s.getX(p),y=s.getY(p),h=s.getZ(p),u=T((c-86)/8)*(1-T((Math.abs(y)-8)/6)),g=T((h-84)/4)*(1-T((h-92)/8))*u*(.3+.7*T(Math.abs(y)/5));n.setXYZ(p,-1.12*g,y*.073*g,2.35*g)}return a.morphTargetsRelative=!0,a.morphAttributes.position=[n],a.morphAttributes.normal=[o0(a,n)],t.updateMorphTargets(),t.morphTargetInfluences}function r0(t,e){let[,,,o,a,s,i]=t,r=i0(e,s.joint),n=s.base.clone().invert(),p=n.clone().multiply(i.base),c=new U(1,0,0).applyQuaternion(n),y=i.control.rotation.x,h=Ho(o,a,s),u=Ho(o,a,s),g=new tt(0,0,0,"YXZ"),l=new le,d,m,x=0,f=0;function w(_){r[0]=x*(1-_)}function z(){h.reset(),d=null,x=f=0,w(1)}function v(){z(),u.reset()}function M(_,A){let{side:k,kind:b,damaged:j,wind:F}=_;if(A>=.38)return;let I=T((A+F)/.13)*(1-T((A+.18)/.145)),W=T((A+.14)/.115)*(1-T((A-.025)/.13)),q=T((A+.053)/.148)*(1-T((A-.164)/.216)),C=b==="bite";C&&j&&d!==_&&(d=_,m=A);let V=d===_?T((A-m-.014)/.103)*(1-T((A-.15)/.23)):0,R=k*(C?.185*I-.26*V:-.14*I+.12*q),$=k*(C?.112*I-.24*V:-.046*I+.215*q),O=C?-.049*I+.067*W-.127*V:-.061*q;l.setFromEuler(g.set(.48*O,.51*$,.5*R)),a.position.sub(o.position).applyQuaternion(l).add(o.position),a.orientation.premultiply(l),s.position.sub(o.position).applyQuaternion(l).add(o.position),l.setFromEuler(g.set(O,$,R)),s.orientation.premultiply(l),C&&(s.position.z+=.075*W-.095*V,s.position.x-=k*.085*V,a.position.z+=.038*W-.047*V)}function P(_,A){if(A.phase!=="fight"||!xo(A)||A.grab)return;let{age:k,duration:b}=A.boss.reaction,j=T((k-.27)/.21)*T((b-k-.08)/.29);j>0?u.update(_,A,0,j*.78):u.reset()}function S(_,A,k){if(!bo(A)){z();return}u.reset();let{attack:b}=A,j=Ti(A);if(x=ie(x,j,1-Math.exp(-_*(j>x?21:9))),w(0),b&&!Ri[b.kind]&&!b.running&&!b.coursing){f=0,h.update(_,A,k);return}let F=H(i.control.rotation.x-y,0,b?.retaliation?.81:.7);l.setFromAxisAngle(c,F).multiply(p),i.orientation.copy(l),f=ie(f,k*(.6+.4*j),1-Math.exp(-_*17)),f>.001&&(o.position.y-=.047*f,o.position.z+=.03*f,o.orientation.premultiply(l.setFromEuler(g.set(.03*f,0,0))),a.position.y-=.118*f,a.position.z+=.08*f,a.orientation.premultiply(l.setFromEuler(g.set(.059*f,0,0))),s.position.y-=.205*f,s.position.z+=.119*f),h.update(_,A,k);let I=b??A.hunt?.last;I?.retaliation&&M(I,b?b.elapsed-b.wind:I.active+A.hunt.sinceStrike)}return{reset:v,update:S,relax:w,reacquire:P}}function Go(t,e,o){let{position:a,skinIndex:s,uv:i}=t.geometry.attributes,r=t.skeleton.bones.indexOf(e),n=[null,null];for(let p=0;p<a.count;p++){if(s.getX(p)!==r||!Li(i,p))continue;let c=a.getY(p)<0?0:1;n[c]?o*(a.getZ(p)-n[c].z)>0&&n[c].fromBufferAttribute(a,p):n[c]=new U().fromBufferAttribute(a,p)}if(!n[0]||!n[1])throw new Error("Missing canine pair for "+e.name);return n[0].lerp(n[1],.5).applyMatrix4(t.bindMatrix).applyMatrix4(t.skeleton.boneInverses[r])}function Ui({age:t,release:e,shake:o,side:a,local:s},i){let r=t-e,n=s.y-1.29;return i.heave=T((r+.19)/.17)*(1-T((r-.036)/.23)),i.opening=T((r+.009)/.055)*(1-T((r-.102)/.17)),i.yaw=H(Math.atan2(s.x,s.z-.92)*1.24,-.95,.95),i.pitch=.046-.4*n-.111*i.heave,i.roll=-.245*o-.104*a*i.heave,i}function n0(t,e){let[,,o,a,s]=t,i=new U(0,.374,-.074),r=new U,n=new U,p={},c=new le,y=new tt(0,0,0,"YXZ"),h=new le,u=!1;function g(){u&&e.quaternion.copy(h),u=!1}function l(m){let{grip:x,local:f,shake:w}=m,{pitch:z,yaw:v,roll:M,opening:P}=Ui(m,p);h.copy(e.quaternion),u=!0,e.rotation.x+=(.39+.32*P-e.rotation.x)*x,e.updateMatrix(),c.setFromEuler(y.set(z,v,M)).multiply(s.base),s.facing.slerp(c,x),n.copy(i).applyMatrix4(e.matrix).multiply(s.scale).applyQuaternion(s.facing),s.target.lerp(n.negate().add(f),x),n.lerpVectors(o.target,s.target,.54),n.x-=.06*w,n.y+=.09,a.target.lerp(n,x),c.setFromEuler(y.set(.47*z,.69*v,.51*M)).multiply(a.base),a.facing.slerp(c,x),a.apply(),s.apply()}function d(){r.copy(i).applyMatrix4(e.matrixWorld)}return{restore:g,pose:l,track:d,grip:r}}function s0(t,e,o,a){let[s,i,r,n,p,c,y]=t,h=Go(o,c.joint,-1),u=Go(o,y.joint,1),g=c.base.clone().invert(),l=y.rest.clone().sub(c.rest).applyQuaternion(g),d=g.clone().multiply(y.base),m=new U(1,0,0).applyQuaternion(g),x=new le,f=new tt(0,0,0,"YXZ"),w=new U,z=new U,v=new U,M=new U,P=new U,S=new U,_=new U,A={};function k(){_.copy(h).applyMatrix4(c.joint.matrixWorld),_.lerp(z.copy(u).applyMatrix4(y.joint.matrixWorld),.5)}function b(I,W,q,C,V){x.setFromEuler(f.set(q,C,V)).multiply(I.base),I.orientation.slerp(x,W)}function j(I,W){let{front:q,parts:C}=I,V=q?n:s,[R,$,O]=C;x.copy(V.base).invert().premultiply(V.orientation),z.subVectors(R.rest,V.rest).applyQuaternion(x).add(V.position),q&&(z.y-=.047);let Z=R.rest.distanceTo($.rest)+$.rest.distanceTo(O.rest),Y=z.distanceTo(O.position),E=.147,J=Z-E;if(Y>J){let D=Z-E*Math.exp((J-Y)/E);z.lerp(O.position,1-D/Y)}R.position.lerp(z,W),a(I,W);for(let D=0;D<2;D++){let N=C[D],L=C[D+1];w.subVectors(L.rest,N.rest).normalize(),v.subVectors(L.position,N.position).normalize(),x.setFromUnitVectors(w,v).multiply(N.base),N.orientation.slerp(x,W)}I.plant()}function F(I){let{age:W,local:q,grip:C,shake:V}=I,{heave:R,opening:$,pitch:O,yaw:Z,roll:Y}=Ui(I,A),E=C*T(W/.163),J=q.y-1.29,D=.757+.024*Math.sin(26*W)-.035*Math.abs(V);x.setFromAxisAngle(m,D+.365*$).multiply(d),y.orientation.slerp(x,C),b(c,C,O,Z,Y),z.copy(u).multiply(y.scale).applyQuaternion(y.orientation).add(l),z.lerp(w.copy(h).multiply(c.scale),.5).applyQuaternion(c.orientation),S.subVectors(q,z),c.position.lerp(S,C),P.set(.17*V,1.405+.291*J+.083*R,.79+.074*R),v.subVectors(S,P);let N=v.length();P.addScaledVector(v,(N-H(N,1.025,1.204))/Math.max(.001,N)),M.set(-.084*V,1.578+.114*J+.057*R,-.89+.063*R),s.position.lerp(M,E),b(s,E,-.017*J,-.082*V,.065*V),z.lerpVectors(M,P,.258),z.y-=.074,i.position.lerp(z,E),b(i,E,-.045*J,.069*Z,.038*V),z.lerpVectors(M,P,.596),z.y-=.099,r.position.lerp(z,E),b(r,E,-.087*J,.198*Z,.017*V),n.position.lerp(P,E),b(n,E,-.16*J-.075*R,.37*Z,-.127*V),z.lerpVectors(P,S,.58),z.x-=.067*V,z.y+=.098+.055*(1-T((N-1)/.19)),p.position.lerp(z,C),b(p,C,.47*O,.69*Z,.51*Y);for(let L of e)j(L,E)}return{grip:_,track:k,pose:F}}var l0=new U(0,0,1),c0=new U(1,0,0),ft=(t,e,o,a)=>T((t-e)/(o-e))*(1-T((t-o)/(a-o))),p0=[{y:1.6,z:-.97,pitch:.19,roll:.076,yaw:-.058},{y:1.45,z:-.58,pitch:.29,roll:.1,yaw:-.04},{y:1.19,z:-.09,pitch:.36,roll:.23,yaw:-.09},{y:.88,z:.63,pitch:.19,roll:.46,yaw:-.15},{y:.99,z:1.34,pitch:.24,roll:.32,yaw:-.21},{y:1.176,z:1.81,pitch:.31,roll:.18,yaw:-.31}];function d0(t,e,o,a){let[s,,,i,,,r]=t,n=new U,p=new U,c=new U,y=new le,h=new le,u=new tt(0,0,0,"YXZ");function g(d,m,x,f,w,z){let[v,M,P,S,_]=d.parts,A=T(Math.max(z,f,w*.5)/.62),k=P.rest.distanceTo(S.rest),b=_.rest.distanceTo(S.rest);c.copy(_.position),_.position.lerp(n.set(m*.475,.021,-.89-x*.1),f),_.position.y+=w*.088,c.subVectors(_.position,c),p.set(-m*.05,.75+.17*w,-.66+.24*w).normalize(),n.copy(_.position).addScaledVector(p,b),S.position.add(c).lerp(n,A),p.set(-m*.065,1,-.085-.22*w-.225*f).normalize(),n.copy(S.position).addScaledVector(p,k),P.position.add(c).lerp(n,A),n.copy(M.position),M.position.set(m*.09,0,.75).add(v.position),o(d,1),M.position.lerp(n,1-A)}function l(d,m,x,f,w,z,v){let{broken:M,front:P,age:S}=m,{parts:_,plant:A}=d,k=d.front,b=Math.sign(_[0].rest.x),j=b!==x,F=M?x:-x,I=b===(k?F:-F),W=k?.04:.105,q=k?.18:M?.26:.2,C=H((S-W)/(q-W)),V=k?j?.22:.56:j?.2:.4,R=k&&v?.kind==="swipe",$=R&&b===-v.side,O=(w-V)/.38,Z=$&&!j?or(v,v.elapsed):0,Y=H(Math.max(O,Z)),E=T((S-q)/(M?.11:.05)),J=(I?T(C):k&&M?E:0)*(1-T(Y)),D=I?Math.sin(Math.PI*C)**2:0,N=I?1:k&&M?.76:0,L=R&&!j?0:Math.sin(Math.PI*Y)**2*N,ee=(D+L)*f,oe=J*(M?1:f*.74),ae=Math.max(z,oe);if(ae<=0)return;let X=k?i:s;if(h.copy(X.base).invert().premultiply(X.orientation),n.subVectors(_[0].rest,X.rest).applyQuaternion(h).add(X.position),k&&(n.y-=.1),_[0].position.lerp(n,ae),k){let G=b*(.57+(j?.12:.04)+E*.09),K=(M&&!j?1.81:1.4)-.16*P+E*.13;_[1].position.lerp(n.set(G,j?.24:.66,K-.86),z),_[2].position.lerp(n.set(G,j&&M?.23:.28,K),oe),_[3].position.lerp(n.set(G+b*.01,.16,K+.19),oe);let B=4*z*(1-z);_[2].position.y+=ee*.21+B*.11,_[3].position.y+=ee*.18,o(d,ae),j&&(_[1].position.y=Math.max(.29,_[1].position.y))}else g(d,b,P,oe,ee,z);for(let G=0;G<_.length-1;G++){let K=_[G],B=_[G+1];p.subVectors(B.rest,K.rest).normalize(),c.subVectors(B.position,K.position).normalize(),y.setFromUnitVectors(p,c).multiply(K.base),K.orientation.slerp(y,1-(1-ae)**2)}let Q=_.at(-1);Q.orientation.slerp(Q.base,ae).premultiply(y.setFromAxisAngle(c0,.33*ee));let te=I?T((S-q+.065)/.065):1;A(k?0:te*(1-L)*T(z/.77))}return function(d,m){if(!d||d.age<=0||d.age>=d.duration)return;let{side:x,front:f,power:w,serial:z,age:v,duration:M,broken:P}=d,S=Math.abs(x)<.18?z%2?1:-1:Math.sign(x),_=.44+.56*H((w-.38)/.62),A=P?1:d.support??1,k=P?.84+.11*_:(.27+.3*A)*_,b=P?.29:.18,j=Math.min(M*.54,P?.57:.28),F=1-H((M-v)/j),I=m?T(m.elapsed/Math.min(.14,m.wind*.33)):0,W=ft(F,.24,.63,1)*_*(1-I),q=ft(F,.02,.39,.91)*_*(1-I),C=T((v-b+.07)/.14)*(1-T(F/.64)),V=Math.sin(19*v+z)*.012*C,R=P?ft(F,0,.18,.44)*(1-I):0,$=S*(.6+Math.abs(x)*.4+.28*Math.max(0,-f)),O=P?S*_*(.08*ft(v,.05,.16,.31)+.091*ft(F,.17,.37,.65)):0,Z,Y;for(let[D,N]of p0.entries()){let L=t[D],ee=D/5,oe=b+(P?.08:.034)*Math.max(0,1-D/3),ae=H((v-.054)/(oe-.054)),X=ie(T(ae),ae**2,.68),Q=T((F-.06)/(.69-ee*.21)),te=k*X*(1-Q);L===i&&(Z=te),L===s&&(Y=te);let G=ft(v,0,.074+.035*(1-ee),oe)*_,K=ft(v,oe,oe+.052,oe+.15)*_,B=.23+.77*ee,se=$*(.07+ee*.36),re=Math.sin(5.4*v-1.6*ee)*(P?.041:.02)*C,ce=(1-ee)**3,ge=Math.max(0,-f)*ce,Pe=N.y-ge*.05+B*V+(B+.66*ce)*re;n.set(-se,Pe,N.z-f*(.13+.08*ee)-ge*.107);let Ue=P?te*(1-.18*ee**4):te,ze=ie(L.position.y,Pe,te);L.position.lerp(n,Ue),L.position.y=ze,L.position.x+=x*(.17*W-.26*G)*B+O*ce,L.position.y+=B*(.104*W+.074*K-.075*G-.079*R),L.position.z+=(f*-.26*G+.18*W)*B,u.set(N.pitch,N.yaw*$,N.roll*S),y.setFromEuler(u).multiply(L.base),L.orientation.slerp(y,Ue),u.set(-B*(.18*G+.19*q-.105*W),$*B*(.38*q-.35*G),S*B*(.22*G-.18*W+.092*R)),L.orientation.premultiply(y.setFromEuler(u))}let E=ft(v,.025,.142,b+.14)*.3+.15*C+.72*ft(F,0,.47,.91);r.orientation.slerp(a,Z*(1-I));let J=H(1.1-r.orientation.angleTo(a),0,E*_*(1-I));if(r.orientation.premultiply(y.setFromAxisAngle(l0,J)),A>.001)for(let D of e)l(D,d,S,_*A,F,(D.front?Z:Y)*A,m)}}var h0=[{lag:.2,crouch:[-.02,1.45,-.89,.2,.13],rest:[-.43,.57,-.89,1.53,-.03]},{lag:.16,crouch:[-.04,1.33,-.49,.25,.22],rest:[-.5,.51,-.48,1.49,-.04]},{lag:.1,crouch:[-.09,1.21,.03,.32,.24],rest:[-.6,.61,.05,1.46,-.12]},{lag:.04,crouch:[-.15,1.1,.68,.43,.19],rest:[-.69,.75,.7,1.44,-.05]},{lag:0,crouch:[-.17,1.22,1.36,.48,.22],rest:[-.77,.71,1.39,1.53,.09]},{lag:.06,crouch:[-.18,1.34,1.82,.54,.37],rest:[-.71,.64,1.88,1.54,.26]}],f0={folded:[[.44,.63,.77],[.43,.26,1.54],[.42,.16,1.72]],lower:[[-.18,.22,.97],[.33,.21,1.68],[.4,.2,1.88]],upper:[[-.26,.76,1.35],[.08,.26,1.99],[.13,.21,2.19]]},u0={folded:[[.4,.91,-.66],[.42,.55,-1.26],[.43,.26,-1.36],[.43,.08,-1.15]],lower:[[.07,.24,-.7],[.47,.16,-1.27],[.84,.16,-1.2],[.95,.18,-.93]],upper:[[-.04,.64,-.59],[.37,.22,-.99],[.68,.16,-.76],[.76,.18,-.47]]},m0=new U(1,0,0),No=new U(0,0,1),Ut=(t,e,o)=>T(t/e)*(1-T((t-e)/(o-e)));function g0(t,e){let[o,,,a,,s,i]=t,r=[...t,...e.flatMap(V=>V.parts)],n=new Map(r.map(V=>[V,{point:new U,facing:new le}])),p=new le,c=new le,y=new tt(0,0,0,"YXZ"),h=new U,u=new U,g=new U,l=new U,d=s.base.clone().invert().multiply(i.base),m=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,x,f,w,z,v,M;function P(V,R,$){if(!V||V.age>=.46)return;if(x!==V){x=V;let ue=$?.events?.findLast(({actor:me,impact:ye})=>ye&&me&&(me===$.hero||Wo(me)));if(f=ue?.impact,v=ue?.weapon==="gunner",M=v&&ue.kind!=="heavy"&&f.weight<.58,ue&&Wo(ue.actor)){let me=Pi($.boss,ue.actor)-$.boss.yaw;w=Math.cos(me),z=Math.sin(me)}else w=V.front,z=V.side}let{strength:O,age:Z,serial:Y,damage:E=0}=V,J=T((E-48)/92),D=f?.overhead?1:V.overhead?J:0,N=R&&R.serial===Y?T(R.age/.062):0,L=R?.broken?T((R.age-.08)/.14):0,ee=f?(.25+.9*f.weight)*(f.armored?.55:1):O,oe=ee*(1-ie(.61*N,.38*L,D))*(m?.63:1),ae=f&&!m?.015+.013*ee:0,X=M?Z*2.8:Z,Q=X+ae*(1-H(X/.067)),te=(ue,me)=>{let ye=(Q-ue)/(1+.22*J);return oe*(1+me*J)*(Ut(ye,.056,.205)-.21*Ut(ye,.217,.335))},G=te(.038,.42),K=te(.012,.64),B=te(0,.98),se=f?f.side*(.32+.16*f.weight):(Y%2?1:-1)*(.18+.12*J),re=1-.8*D,ce=(z+se*(1-Math.abs(z)))*re,ge=f?se*(1-Math.abs(z))*re:0,Pe=J*(.58+.42*w)*(1-D),Ue=.079+(v?.105:.025)*D;function ze(ue,me,ye,_e,Ge=0){ue.position.x-=me*(z*.22*re+ge*.126),ue.position.y+=me*(Ge-Ue),ue.position.z-=me*w*.19*re,y.set(-me*ye*(.51+w*.49),-me*_e*ce,me*.14*ce),ue.orientation.premultiply(p.setFromEuler(y))}if(ze(o,G*.15,.04,.04),ze(t[1],G*.31,.07,.05),ze(t[2],K*.42,.07,.06),ze(a,K*.67,.12,.09),ze(t[4],K*.85,.15-.17*D,.14,.11*Pe),ze(s,B,.23-.32*D,.27,.18*Pe),f&&!$.state?.grab&&$.state?.attack?.kind!=="bite"){let ue=oe*Ut(Q-.021,.076,.231)*(.09+.21*J),me=Math.max(0,1.04-i.orientation.angleTo(d));i.orientation.premultiply(p.setFromAxisAngle(No,Math.min(me,ue)))}for(let ue of e){let me=ue.front?K*(.57+.19*ce*Math.sign(ue.parts[0].rest.x)):G*.12;ze(ue.parts[0],me,.08,.07),ze(ue.parts[1],me*.35,.05,.03)}}let S,_,A,k,b;function j(V,R,$){for(let[O,Z]of n)Z.point.copy(O.position),Z.facing.copy(O.orientation);n.get(i).facing.premultiply(p.copy(s.orientation).invert()),u.set(0,1,0).applyQuaternion(p.copy(a.base).invert().premultiply(a.orientation)),_=Math.abs(u.x)>.84&&a.position.y<1.12,S=_?-Math.sign(u.x)||1:Math.sign(V?.side)||1,A=Math.max(0,R),k=_?0:H($/14)*.68,b=0}function F(V,R,$){for(let[O,Z]of h0.entries()){let[Y,E,J,D,N]=Z.crouch,[L,ee,oe,ae,X]=Z.rest,Q=t[O],te=n.get(Q),G=V-Z.lag,K=_?0:T(Math.min(V/.23,(G+.15)/.55)),B=H((G-.27)/.5),se=_?T(V/.52):T(B),re=_?0:Ut(G-.77,.087,.27),ce=_?0:Ut(G-.77,.059,.205),ge=Q===s?.074:.035;g.set(Y*S,E,J),l.set(L*S,ee+re*ge,oe),Q.position.copy(te.point).lerp(g,K);let Pe=_?se:ie(se,B*B,.81),Ue=ie(Q.position.y,l.y,Pe);Q.position.lerp(l,se),Q.position.y=Ue+R+ce*(Q===s?.066:.048),Q.position.x-=S*ce*.047,Q.position.z+=$,p.setFromEuler(y.set(N,-S*.07,D*S)).multiply(Q.base),c.setFromEuler(y.set(X-re*ge,S*(Q===s?.18:-.06),S*(ae+re*.038))).multiply(Q.base),Q.orientation.copy(te.facing).slerp(p,K).slerp(c,se)}i.orientation.copy(n.get(i).facing).slerp(d,T(V/.59)),i.orientation.multiply(p.setFromAxisAngle(m0,.04*Ut(V-.73,.12,.36)))}function I({parts:V,front:R},$){let[O,Z,Y]=V,E=O.rest.distanceTo(Z.rest),J=Z.rest.distanceTo(Y.rest);u.subVectors(Y.position,O.position);let D=Math.max(.001,u.length());u.divideScalar(D);let N=H((E*E-J*J+D*D)/(2*D),-E,E),L=Math.sqrt(Math.max(0,E*E-N*N));h.subVectors(Z.position,O.position),h.z+=R?-.22:.25,h.addScaledVector(u,-h.dot(u)).normalize(),l.copy(O.position).addScaledVector(u,N).addScaledVector(h,L),l.y=Math.max(.23,l.y),Z.position.lerp(l,$)}function W(V,R,$,O){let{front:Z,parts:Y,plant:E}=V,J=Z?a:o,D=Math.sign(Y[0].rest.x),N=D===S,L=Z?f0:u0,ee=N?L.upper:L.lower,oe=R-(Z?0:.135)-(N?.066:0),ae=_?0:T(Math.min(R/.21,(oe+.05)/.47)),X=_?T(R/.51):T((oe-.28)/.61),Q=1-(1-ae)*(1-X);c.copy(J.base).invert().premultiply(J.orientation),l.subVectors(Y[0].rest,J.rest).applyQuaternion(c).add(J.position),Y[0].position.copy(n.get(Y[0]).point).lerp(l,Q),Y[0].position.y+=(1-Q)*$,Y[0].position.z+=(1-Q)*O;for(let te=1;te<Y.length;te++){let G=Y[te],K=n.get(G);g.fromArray(L.folded[te-1]),g.x*=D,l.fromArray(ee[te-1]),l.x*=S,G.position.copy(K.point).lerp(g,ae).lerp(l,X),G.position.y+=$,G.position.z+=O}I(V,Q),c.setFromAxisAngle(No,S*ie(.2,1.51,X));for(let te=0;te<Y.length;te++){let G=Y[te],K=Y[te+1];K&&(h.subVectors(K.rest,G.rest).normalize().applyQuaternion(c),u.subVectors(K.position,G.position).normalize(),p.setFromUnitVectors(h,u).multiply(c)),G.orientation.copy(p).multiply(G.base).slerp(n.get(G).facing,1-Q)}E()}function q(V,R){b=Math.max(b,V);let $=ir(A),O=$>0?A*(1-H(b/$)**2):0,Z=b-$,Y=k*(1-(1-H(b/.77))**2);F(Z,O,Y);for(let E of e)W(E,Z,O,Y);return!_&&R&&b<.38&&P({...R,strength:R.strength*.8,damage:0,age:b}),{side:S,time:Z}}let C=d0(t,e,I,d);return{recoil:P,stagger:C,capture:j,collapse:q,foldJoint:I}}function y0(t,e){let o=e.skeleton.bones.filter(b=>/^bone(?:0[1-9]|1[0-57-9]|2[0-7]|32)_/.test(b.name)),a=o.filter(b=>/^bone0[14]_/.test(b.name)),s=e.skeleton.bones.find(b=>b.name.startsWith("bip01_neck_")),i=e.skeleton.bones.find(b=>b.name.startsWith("bip01_head_")),r=e.skeleton.bones.filter(b=>b.name.startsWith("bip01_tail")),n=[3,7,11,15].map(b=>t.getObjectByName("Tail_"+String(b).padStart(2,"0"))),p=t.getObjectByName("Tail_17"),c=new Le,y=new le,h=new U,u=new U,g=new U,l=new U,d=new U,m=new U,x=new U(1,0,0),f=0,w=r.map(()=>new U),z=n.map(()=>new U),v=[[-.6,-.5,-.62],[-.09,-.59,-.78],[.51,-.31,-.8],[.93,-.08,-.36]],M=t.getObjectsByProperty("isBone",!0).filter(b=>b.name.startsWith("Lock_")).map(b=>({lock:b,position:b.position.clone(),rotation:b.quaternion.clone(),scale:b.scale.clone()}));function P(){for(let b=0;b<z.length;b++)h.setFromMatrixPosition(r[b].matrixWorld),z[b].setFromMatrixPosition(r[b+1].matrixWorld).sub(h).normalize()}function S(){for(let b of o)b.matrixWorldAutoUpdate=!0;for(let b of r)b.matrixWorldAutoUpdate=!0;p.matrixWorldAutoUpdate=!0;for(let{lock:b}of M)b.matrixWorldAutoUpdate=!0}function _(b){let j=b.attack&&!b.hunt,F=b.spent.length-(j?1:0);if(F<=0)return;let I=1-.32*F/(b.spent.length+b.remaining.length);h.setFromMatrixPosition(s.matrixWorld).lerp(u.setFromMatrixPosition(i.matrixWorld),.5),c.makeScale(I,I,I).setPosition(h.multiplyScalar(1-I));for(let W of o)W.matrixWorldAutoUpdate=!1,W.matrixWorld.premultiply(c)}function A({time:b}){x.set(1,0,0).applyQuaternion(t.quaternion);let j=T(b/.41);for(let{lock:F,position:I,rotation:W,scale:q}of M){if(F.scale.x<.01)continue;d.copy(F.position).lerp(I,j),y.copy(F.quaternion).slerp(W,j),m.copy(F.scale).lerp(q,j),F.matrixWorld.compose(d,y,m).premultiply(F.parent.matrixWorld),h.setFromMatrixPosition(F.matrixWorld);let C=T((.6-h.y)/.38),V=T((b-.36)/.38)*C,R=T((b-.56)/.65)*(1-C),$=.046*Math.sin(19*(b-.74))*T((b-.46)/.28)*(1-T((b-.76)/.49));m.set(1,1-.31*V,1),y.setFromAxisAngle(x,$-.19*R),c.compose(d.set(0,0,0),y,m),h.y+=V*.144,F.matrixWorldAutoUpdate=!1,F.matrixWorld.premultiply(c).setPosition(h),F.updateMatrixWorld(!0)}}function k(b,j,F){let I=b?.boss.gait;F||(f=H((I?.forward??0)*.057,0,.7)*(1-j)),x.set(1,0,0).applyQuaternion(t.quaternion);for(let V of a){h.setFromMatrixPosition(V.matrixWorld);let R=V.name.startsWith("bone01"),$=H((h.y-t.position.y-.12)/(R?1.86:1.38),.31,R?.49:.64);m.set(.87,$,.87),y.setFromAxisAngle(x,.14+f*(F?1-T(F.time/.43):1)),c.compose(d.set(0,0,0),y,m),V.matrixWorldAutoUpdate=!1,V.matrixWorld.premultiply(c).setPosition(h),V.updateMatrixWorld(!0)}b?.profile&&_(b),F&&A(F);for(let V=0;V<r.length;V++)w[V].setFromMatrixPosition(r[V].matrixWorld);h.copy(w[0]);let W=b?.phase==="entry"&&b.path<4&&t.position.z>b.arena.upperSpan.end,q=Math.min(t.position.y,W?b.arena.upperSpan.y:0)+.16;for(let V=0;V<n.length;V++){let R=r[V];g.subVectors(w[V+1],w[V]);let $=g.length();if(g.normalize(),F){let Y=T((F.time-.16-.085*V)/.82);d.fromArray(v[V]),d.x*=F.side,d.applyQuaternion(t.quaternion),l.copy(z[V]).lerp(d,Y).normalize()}else l.setFromMatrixPosition(n[V].matrixWorld).sub(h).normalize(),l.lerp(g,j).normalize();let O=F&&V<3?.079:q,Z=H((O-h.y)/$,-1,1);if(l.y<Z){let Y=Math.sqrt(1-Z*Z)/Math.max(1e-4,Math.hypot(l.x,l.z));l.set(l.x*Y,Z,l.z*Y)}u.copy(h).addScaledVector(l,$),y.setFromUnitVectors(g,l),R.matrixWorldAutoUpdate=!1,R.matrixWorld.premultiply(c.makeRotationFromQuaternion(y)).setPosition(h),h.copy(u)}let C=r.at(-1);C.matrixWorldAutoUpdate=!1,C.matrixWorld.setPosition(h),p.matrixWorldAutoUpdate=!1,p.matrixWorld.setPosition(h)}return{update:k,restore:S,capture:P}}function v0(t,e){let o=new Dt,a=[...new Set(e)],s=new Map(a.map((i,r)=>[i,r]));o.setIndex(e.map(i=>s.get(i)));for(let[i,r]of Object.entries(t.attributes)){let{array:n,itemSize:p,normalized:c}=r,y=new n.constructor(a.length*p);for(let h=0;h<a.length;h++){let u=a[h]*p;y.set(n.subarray(u,u+p),h*p)}o.setAttribute(i,new mo(y,p,c))}return o}function Ea(t,e,o=-1/0){let a=t.geometry,s=a.index.array,i=a.attributes.skinIndex,r=t.skeleton.bones,n=[];for(let p=0;p<s.length;p+=3)a.attributes.position.getY(s[p])>o&&e.test(r[i.getX(s[p])].name)&&n.push(s[p],s[p+1],s[p+2]);return n}function Do(t){let{position:e}=t.geometry.attributes,o=new U;for(let a=0;a<e.count;a++){o.fromBufferAttribute(e,a);let s=T((Math.abs(o.x)-.13)/.145),i=T((o.z-2.3)/.245),r=T((o.y-2.29)/.25);o.x*=1.12+.12*s,o.y+=.105+.028*i+.027*r;let n=(1-T(Math.abs(o.x)/.12))*Math.sin(Math.PI*i);o.z+=.16+.045*n-.035*i-.085*s-.028*r,e.setXYZ(a,o.x,o.y,o.z)}t.geometry.computeVertexNormals()}function w0(t){for(let e of t.getObjectsByProperty("isSkinnedMesh",!0)){let o=e.material.name;if(o==="Sable"){let a=e.clone();e.visible=!1,a.geometry=v0(e.geometry,Ea(e,/^(Upper_lid|Lower_lid)_/)),Do(a),a.material=e.material.clone(),a.material.name="Lids",e.parent.add(a)}else o==="Gold"?(e.geometry.setIndex(Ea(e,/^Head$/)),e.geometry.translate(0,.173,.106)):(o==="Porcelain"||o==="Inlay"||o==="Eye")&&(o!=="Eye"&&e.geometry.setIndex(Ea(e,/^Head$/,1.9)),Do(e))}}function x0(t){t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0;let e=t.material;e.transparent=!1,e.depthWrite=!0,e.alphaTest=.36,e.roughness=.64,e.normalScale.setScalar(.72),e.onBeforeCompile=o=>{let a=`varying float enamelMask;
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
    `)}}var ke=()=>new U,Qa=()=>new le,b0=2,M0=10.5/30;function Jo(t,e){for(let[o,a]of t.parts.entries()){let s=e.parts[o];a.opposite=s,s.opposite=a,a.inverseRest=a.base.clone().invert(),s.inverseRest=s.base.clone().invert()}}function k0(t,e,o,a){let s=e.matrixWorld.clone(),i=t.matrixWorld.clone();o&&s.setPosition(ke().setFromMatrixPosition(i).add(o));let r=i.invert().multiply(s);return{control:t,joint:e,local:r,socket:a?r.clone().invert():null,position:ke(),orientation:Qa(),scale:ke(),native:ke(),facing:Qa(),rest:ke().setFromMatrixPosition(e.matrixWorld),base:Qa().setFromRotationMatrix(new Le().extractRotation(e.matrixWorld))}}function z0(t,e){let{position:o,skinIndex:a,skinWeight:s}=t.geometry.attributes,i=t.skeleton,r=e.slice(-3).map(p=>{let c=i.bones.indexOf(p.joint);return{j:p,index:c,bind:i.boneInverses[c],height:new Le}}),n=[];for(let p=0;p<o.count;p++){let c=a.getX(p);if(c!==r[1].index&&c!==r[2].index)continue;let y=[];for(let h=0;h<4;h++){let u=s.getComponent(p,h);if(!u)continue;let g=r.find(l=>l.index===a.getComponent(p,h));y.push({w:u,pose:g.height.elements})}n.push({influences:y,local:ke().fromBufferAttribute(o,p).applyMatrix4(t.bindMatrix)})}return(p=0)=>{for(let{j:y,bind:h,height:u}of r)u.compose(y.position,y.orientation,y.scale).multiply(h);let c=-1/0;for(let{local:y,influences:h}of n){let u=0;for(let{w:g,pose:l}of h)u+=g*(l[1]*y.x+l[5]*y.y+l[9]*y.z+l[13]);c=Math.max(c,-u)}if(c<0&&(c=Math.max(-.09,c)*p),c)for(let y of r)y.j.position.y+=c}}function Bo(t,e,o,a){let s=t.toLowerCase()+"_",i=(e?"F":"H")+t,r=(g,l,d,m)=>o(s+g,l+"_"+i,d,m),n=e?[r("upperarm","Upper",ke().set(0,.19,-.083)),r("forearm","Shin",ke().set(0,.058,0)),r("hand","Hock",ke().set(0,-.137,0)),r("finger0","Paw",ke().set(0,.015,.13),!0)]:[r("thigh","Upper",ke().set(0,.046,0)),r("calf","Shin",ke().set(0,-.041,-.092)),r("horselink","Hock",ke()),r("foot","Paw",ke().set(0,.089,0),!0),r("toe0","Paw",ke().set(0,-.133,.189))],p=n.slice(0,-1).map((g,l)=>{let d=n[l+1],m=ke().subVectors(d.rest,g.rest).normalize();return{start:g,end:d,axis:m}}),c=n.at(-1),y=ke();function h(){e&&n[2].position.lerp(c.position,.16);for(let{start:g,end:l,axis:d}of p)y.subVectors(l.position,g.position).normalize(),g.orientation.setFromUnitVectors(d,y).multiply(g.base)}function u(g){let l=e?.183:.026,d=T((c.position.y-l-.068)/.37),m=g*(1-d);if(m)for(let x=0;x<n.length;x++){let f=n[x],w=m*(x===0?.46:x===1?.82:1);f.native.lerp(f.position,w),f.facing.slerp(f.orientation,w),x>=2&&(f.native.y-=m*(e?.025:.012))}}return{parts:n,front:e,articulate:h,followGallop:u,plant:z0(a,n)}}function S0(t,e){w0(t);let o=e.scene,a=o.getObjectByProperty("isSkinnedMesh",!0);x0(a),o.rotation.set(Math.PI,-Math.PI/2,0,"YXZ"),o.scale.setScalar(2.29),o.position.set(0,.047,.085),t.add(o),t.updateMatrixWorld(!0);let s=[],i=(X,Q,te,G=!1)=>{let K=a.skeleton.bones.find(se=>se.name.startsWith("bip01_"+X+"_")),B=k0(t.getObjectByName(Q),K,te,G);return s.push(B),B};i("pelvis",At[0],null,!0),i("spine",At[1]),i("spine1",At[1],null,!0),i("spine2",At[2],null,!0),i("neck",At[3],ke().set(0,.075,-.13),!0);let r=i("head",At[4],ke(),!0),n=i("ponytail1","Jaw"),p=ke().subVectors(n.rest,r.rest),c=r.base.clone().invert(),y=t.getObjectByName("Eclipse"),h=y.matrix.clone(),u=t.getObjectsByProperty("isSkinnedMesh",!0).find(X=>X.material.name==="Eye").material,g=u.color.clone(),l=new Le().makeTranslation(0,.16,.11),d=r.control.matrixWorld.clone().invert().multiply(l).multiply(r.control.matrixWorld),m=s.slice(),x=["L","R"].flatMap(X=>[Bo(X,!0,i,a),Bo(X,!1,i,a)]);Jo(x[0],x[2]),Jo(x[1],x[3]);let f=r0(m,a),w=g0(m,x),z=Jn(m,x,w.foldJoint),v=s0(m,x,a,w.foldJoint),M=new Le,P=!1,S=!1,_=0,A=0,k=[],b=y0(t,a),j=new go(o),F=new Map(e.animations.map(X=>{let Q=j.clipAction(X).play();return Q.paused=!0,Q.weight=0,[X.name,Q]})),I=new Le,W=new Le,q=new le,C=F.get("idle"),V=F.get("gallop"),R=F.get("roar"),$=F.get("crouch"),O=0,Z=0,Y=0,E=0,J=0;function D(){P&&(u.color.copy(g),P=S=!1);for(let X of s)X.joint.matrixWorldAutoUpdate=!0,X.socket&&(X.control.matrixWorldAutoUpdate=!0);b.restore(),y.matrixWorldAutoUpdate=!0}function N(){D(),f.reset(),O=Z=Y=E=J=0,R.time=$.time=_=A=0}function L(X,Q,te,G){let K=Q?.boss.gait,B=Q?.attack,se=B?.flight||te==="leap"||B?.kind==="pounce",re=K?.forward??0,ce=se?0:K?T((re-3.65)/3.4)*K.weight:te==="run"?1:0,ge=te==="idle"&&!Q?.attack?(1-(K?.weight??0))*(Q?.phase==="fight"?.25:.92):0,Pe=B&&(B.key==="totality"||B.key==="black-rain"||B.key==="last-breath"),Ue=B&&(B.key==="inhale"||B.key==="thunderhead"),ze=1-(K?.weight??0),ue=te==="roar"?1:Pe?.83*ze:0,me=te==="crouch"?1:Ue?.8*ze:0,ye=1-Math.exp(-X*(se?36:17));O+=(ce-O)*ye,Z+=(ge-Z)*ye,Y+=(ue-Y)*ye,E+=(me-E)*ye,J+=X;let _e=K?.lead<0&&O>.001,Ge=V.getClip().duration,We=K?K.phase+(_e?.5:0):0,de=Math.min(1,O+Z+Y+E);C.time=J%C.getClip().duration,V.time=K?(M0+We*Ge/b0)%Ge:J%Ge;let ya=B?1.47*H(B.elapsed/B.wind)+Math.max(0,B.elapsed-B.wind)*1.72:G;ue&&(R.time=Math.min(R.getClip().duration-.001,ya)),me&&($.time=Math.min($.getClip().duration-.001,ya));let pt=Math.max(.18,de);V.weight=O/pt,R.weight=Y/pt,$.weight=E/pt,C.weight=Math.max(0,1-V.weight-R.weight-$.weight),j.update(0),t.updateMatrixWorld(!0),W.copy(t.matrixWorld).invert();for(let pe of s){let vt=_e&&pe.opposite?pe.opposite:pe;I.multiplyMatrices(W,vt.joint.matrixWorld).decompose(pe.native,pe.facing,pe.scale),vt!==pe&&(pe.native.x*=-1,pe.facing.multiply(vt.inverseRest),pe.facing.y*=-1,pe.facing.z*=-1,pe.facing.multiply(pe.base)),I.multiplyMatrices(W,pe.control.matrixWorld).multiply(pe.local).decompose(pe.position,pe.orientation,pe.scale)}for(let pe of x)pe.articulate(),K&&O>.001&&!se&&pe.followGallop(O/pt);n.orientation.premultiply(q.copy(r.orientation).invert()),n.facing.premultiply(q.copy(r.facing).invert());let qa=Q?.phase==="fight"?1-.34*de:1;for(let pe of s)pe!==n&&(pe.position.lerp(pe.native,de),pe.orientation.slerp(pe.facing,pe===r?de*qa:de));z(Q,O);for(let pe of x)pe.plant();n.orientation.slerp(n.facing,de),f.update(X,Q,O);let Fe=Q?.boss.reaction,Ne=Q?.boss.impact;w.stagger(Fe,B?.retaliation?B:null),Fe?.broken&&f.reacquire(X,Q),w.recoil(Ne,Fe,Q?.battle),Q?.grab?.grip&&v.pose(Q.grab),_=t.position.y,A=re,oe(Q)}function ee(X,Q){if(S&&(t.updateWorldMatrix(!0,!1),t.matrixWorld.equals(M)))return;if(!P){w.capture(Q?.boss.impact,_,A),b.capture(),k.length=0;for(let K of F.values())k.push({action:K,weight:K.weight,time:K.time})}P=!0,b.restore();let te=w.collapse(X,Q?.boss.impact),G=T((te.time-.07)/.71);f.relax(G);for(let K of k){let{action:B,weight:se,time:re}=K;B.weight=se*(1-G),B===C&&(B.weight+=G,B.time=re*(1-G))}j.update(0),u.color.copy(g).multiplyScalar(1-.993*T((te.time-.18)/.54)),t.updateMatrixWorld(!0),oe(Q,te),te.time>=1.3&&(M.copy(t.matrixWorld),S=!0)}function oe(X,Q){q.multiplyQuaternions(r.orientation,c),n.position.copy(p).applyQuaternion(q).add(r.position),n.orientation.premultiply(r.orientation);for(let te of s){let{control:G,joint:K,socket:B,position:se,orientation:re,scale:ce}=te;K.matrixWorldAutoUpdate=!1,K.matrixWorld.compose(se,re,ce).premultiply(t.matrixWorld),B&&(G.matrixWorldAutoUpdate=!1,G.matrixWorld.multiplyMatrices(K.matrixWorld,B))}t.updateMatrixWorld(!0),y.matrixWorldAutoUpdate=!1,y.matrixWorld.multiplyMatrices(r.control.matrixWorld,d).multiply(Q?h:y.matrix),b.update(X,X?O:1,Q),v.track()}function ae(){j.stopAllAction(),j.uncacheRoot(o),a.material.map.dispose(),a.material.normalMap.dispose()}return{update:L,collapse:ee,restore:D,reset:N,dispose:ae,grip:v.grip}}var P0=new Set(["pounce","hunt-pounce","bank-shot","overrun","compass-rose","black-noon","the-long-jump"]),Ko=new Set(["horn-hook","stone-skip","fault-line","thunderhead","falling-leaf","black-marble","black-rain","sunspots","glass-house","pinwheel"]),_0=new Set(["sundial","skewer","broadside","inhale","molt","red-wind","totality","false-moon","orbit","shadow-bite","meridian","high-water","needles-eye","halo","scissors","duskfall","tax-of-light","last-breath","fracture"]),Ke=(t,e,o,a)=>T((t-e)/(o-e))*(1-T((t-o)/(a-o)));function F0(t,e,o){if(t.motion==="leap"&&!e)return(t.motionTime-.57)/(o===3?1.27:.95);if(!(!e||!P0.has(e.key))){if(e.ascent&&e.elapsed<e.ascent.peak)return(e.elapsed-e.ascent.takeoff)/e.ascent.climb;if(e.key==="pounce"||e.key==="hunt-pounce")return 1+(e.elapsed-e.wind)/e.airTime;if(e.key==="black-noon")return(e.elapsed-.79)/.79;if(e.key==="overrun")return 1+(e.elapsed-e.wind)/(e.wind*26/46);if(e.key==="compass-rose")return(e.winding-.22)/.78;if(e.key==="bank-shot")return 1+(e.elapsed-e.wind)/e.inward;if(e.key==="the-long-jump")return 1+(e.elapsed-e.wind)/e.down}}function A0(t,e,o,a){let s=Ke(e,-.23,.05,.46),i=Ke(e,.08,.39,.74),r=Ke(e,.48,.87,1.14),n=Ke(e,.5,.77,1.05),p=t?.side??1;return a.y+=.164*s-.13*r,o.y+=.126*r-.091*s,a.z+=.135*i-.101*n,o.z+=.197*n-.121*i,o.x+=.103*p*n,a.x-=.09*p*r,-.15*s+.136*r}function W0(t,e,o,a,s,i){let{front:r,side:n,seat:p}=t,c=(e?.side??1)===n,y=!!e?.ascent,h=y&&e.elapsed<e.ascent.peak,u=y&&!h,g=o-(c?0:r?.068:.052),l=u?1:T((g+(r?.29:.08))/(r?.24:.23)),d=h?0:T((o-(r?.77:.81))/(r?.214:.27)),m=l*(1-d);if(m<.001)return;let x=r?T((g-.055)/.33):T((g+.056)/.29),f=r?Ke(g,-.25,.037,.38):Ke(g,.41,.765,1.17),w=x*(1-T((g-(r?.54:.32))/(r?.51:.39))),z=r?Ke(g,.46,.655,.9):Ke(g,.49,.787,1.1),v=y?h?T((o-.56)/.44):1-T(o/.31):0,M=r?1.52+1.18*w-.92*f-.28*z:-1.49-1.38*w+.98*f,P=r?.16+.68*f+.74*w+.24*z:.69*w+.86*z,S=r?1.14*f-.37*w+.43*z:1.69*w+.72*z;return M=ie(M,r?1.42:-.82,v),P=ie(P,r?.86:.13,v),S=ie(S,r?.54:.24,v),a.z=ie(a.z,M+(c?.11:-.14),m),a.y=ie(a.y,p+P+(c?0:.135)*(1-v),m),a.x=ie(a.x,n*(.44+.18*z+.085*w),m),r||(s.z+=(i.raw.z-t.upper.raw.z-.048)*m,s.y+=(i.raw.y-t.upper.raw.y-.037)*m),{angle:S,weight:m,yaw:n*(.18*f-.105*w)}}function I0(t,e,o,a){if(!e||e.running||e.coursing||e.flight||!Ko.has(e.key)&&!_0.has(e.key))return;let{front:s,side:i,seat:r}=t,n=(e.side??(e.id%2?1:-1))===i,p=Ko.has(e.key)&&n&&s,c=e.elapsed-e.wind,y=Math.min(.76,e.wind*.72),h=s?n?.22:0:n?.085:.35,u=p?Ke(c/y,-.87,-.28,.06):Ke(c/y,-1+h,-.8+h,-.57+h),g=T((c/y+.96-h)/.39)*(1-T((c-.04)/.3)),l=Ke(c,-.16,.027,.33),d=(s?.29:.23)*(n?1:-1),m=(1-a)*Math.max(u,g,l);if(m<.005)return;let x=p?.59*l+.18*u:d*g;return o.y=Math.max(o.y,r+(p?.97:s?.3:.21)*u*(1-a)),o.x+=i*(.16*g+.135*u)*(1-a),o.z+=(x-(p?.22:.11)*u)*(1-a),{angle:(p?.87:.54)*u-.16*l,weight:m,yaw:i*.14*g}}var Ee=()=>new U,ei=new U(0,1,0),j0=new U(1,0,0),ti=new U(1,1,1);function C0(t){let e=[],o=new Map,a=new Le,s=new le,i=new tt,r=new Le;function n(h){let u=t.getObjectByName(h),g=o.get(u.parent),l=Ee(),d=new le,m=Ee(),x=Ee(),f=new le,w=new Le,z=new Le,v=Ee(),M=new le,P=Ee();function S(){v.copy(u.position),M.copy(u.quaternion),P.copy(u.scale),w.compose(v,M,P),g&&w.premultiply(g.original),w.decompose(l,d,m),d.normalize(),x.copy(l),f.copy(d),z.copy(w)}function _(){u.position.copy(v),u.quaternion.copy(M),u.scale.copy(P)}function A(){z.compose(x,f,m),a.copy(z),g&&a.premultiply(r.copy(g.pose).invert()),a.decompose(u.position,u.quaternion,u.scale),u.quaternion.normalize()}function k(j,F,I,W=0,q=0,C=0){x.set(j,F,I).add(l),f.premultiply(s.setFromEuler(i.set(W,q,C,"YXZ"))),A()}S();let b={name:h,node:u,raw:l,orientation:d,target:x,facing:f,scale:m,original:w,pose:z,rest:l.clone(),base:d.clone(),sample:S,restore:_,apply:A,offset:k};return e.push(b),o.set(u,b),b}let p=n("Root"),c=At.map(n),y=["FL","FR","HL","HR"].map(h=>V0(h,n));return{base:p,spine:c,legs:y,sample(){for(let h of e)h.sample()},restore(){for(let h of e)h.restore()}}}function V0(t,e){let[o,a,s,i]=["Upper","Shin","Hock","Paw"].map(A=>e(A+"_"+t)),r=t[0]==="F",n=t[1]==="L"?1:-1,p=r?.168:.159,c=o.rest.distanceTo(a.rest),y=a.rest.distanceTo(s.rest),h=s.rest.distanceTo(i.rest),u=Ee(),g=Ee(),l=Ee(),d=Ee(),m=Ee(),x=Ee(),f=new le,w=new le,z=new le,v=r?1.193:-1.383,M=Ee(),P={id:t,upper:o,shin:a,hock:s,paw:i,side:n,front:r,seat:p,origin:v,anchor:M,grounded:!1,solve:_};function S(A,k,b){x.subVectors(k.raw,A.raw).normalize(),m.subVectors(k.target,A.target).normalize(),A.facing.copy(A.orientation).premultiply(f.setFromUnitVectors(x,m)),b>0&&(x.subVectors(k.rest,A.rest).normalize(),f.setFromUnitVectors(x,m).multiply(A.base),A.facing.slerp(f,b)),A.scale.lerp(ti,b),A.apply()}function _(A,k,b,j,F,I){let W=A.z-v;i.target.copy(A),i.facing.slerp(w.setFromAxisAngle(j0,b).multiply(i.base).premultiply(z.setFromAxisAngle(ei,j)),k),i.scale.lerp(ti,k);let q=H((A.y-p)*1.7),C=H(W*(r?.24:.054),-.255,.255);o.target.add(I),o.target.x+=H((A.x-o.rest.x)*.23,-.13,.13)*k,o.target.z+=k*C,o.target.y+=k*(r?.09:.047)*q,u.subVectors(s.raw,i.raw).normalize();let V=r?H(-.24-.79*W+.23*q,-1.32,.89):H(-.17-.95*W-(.08+.99*H((W+.77)/.58))*q,-1.34,1.3);d.set(-.04*n,Math.cos(V),Math.sin(V)).applyAxisAngle(ei,j),u.lerp(d,k).normalize(),s.target.copy(A).addScaledVector(u,h),l.subVectors(s.target,o.target);let R=l.length()-c-y+.017;if(R>0){let J=H(R/(h+.04));u.lerp(d.subVectors(o.target,i.target).normalize(),J).normalize(),s.target.copy(A).addScaledVector(u,h),l.subVectors(s.target,o.target);let D=Math.max(0,l.length()-c-y+.009);o.target.addScaledVector(l.normalize(),Math.min(F?.28:.2,D)),l.subVectors(s.target,o.target)}let $=Math.max(l.length(),.01);l.normalize();let O=H($,Math.abs(c-y)+.005,c+y-.001),Z=(c*c-y*y+O*O)/(2*O),Y=Math.sqrt(Math.max(1e-4,c*c-Z*Z));g.subVectors(a.raw,o.raw),d.subVectors(s.raw,o.raw).normalize(),g.addScaledVector(d,-g.dot(d)).normalize();let E=r?-1:1;g.lerp(d.set(n*.093,l.z*E,-l.y*E).normalize(),k),g.addScaledVector(l,-g.dot(l)).normalize(),a.target.copy(o.target).addScaledVector(l,Z*$/O).addScaledVector(g,Y),S(o,a,k),S(a,s,k),S(s,i,k),i.apply()}return P}var nt=()=>new U,ai=new U(0,1,0);function oi(t,e,o){return{bone:t,frequency:e,drag:o,saved:new le,bend:nt(),rate:nt()}}function q0(t,e,o,a){let s=(a?16:20)+2.4*Math.sin(o*7.1);return{links:[oi(t,s,a?.036:.045),oi(e,s*.74,a?.069:.053)],last:nt(),velocity:nt(),seed:o*3.74}}function R0(t){let e=[];t.traverse(d=>{if(!d.isBone)return;let m=d.name.startsWith("Silk_");if(!m&&!d.name.startsWith("Mane_"))return;let x=d.children.find(f=>f.name.startsWith(m?"Thread_":"Wave_"));x&&e.push(q0(d,x,e.length,m))});let o=!1,a=!1,s=nt(),i=nt(),r=nt(),n=nt(),p=nt(),c=nt(),y=new le,h=new le;function u(){if(a){for(let d of e)for(let m of d.links)m.bone.quaternion.copy(m.saved);a=!1}}function g(){u(),o=!1;for(let d of e){d.velocity.setScalar(0);for(let m of d.links)m.bend.setScalar(0),m.rate.setScalar(0)}}function l(d,m){if(d<=0)return;let x=Math.ceil(d*120),f=d/x,w=m.phase==="victory"?H(1-m.endAge*.48):1,z=m.hunt&&m.phase==="fight",v=z?H(m.boss.speed/13.9):0,M=1+v*.92;for(let P of e){let S=P.links[0].bone,_=S.parent.scale.x<.03;s.setFromMatrixPosition(S.matrixWorld),o&&!_?i.subVectors(s,P.last).multiplyScalar(1/d).clampLength(0,21):i.setScalar(0),P.last.copy(s),r.subVectors(i,P.velocity).clampLength(0,7.8),P.velocity.copy(i);for(let A of P.links){let{bone:k,rate:b,bend:j,frequency:F,drag:I}=A;if(A.saved.copy(k.quaternion),_)continue;y.setFromRotationMatrix(k.matrixWorld).normalize().invert(),p.copy(r).applyQuaternion(y).multiplyScalar(-I*8),n.crossVectors(ai,p),b.add(n),p.copy(i).applyQuaternion(y).multiplyScalar(-I*.13*M),v&&(p.x+=.031*v*Math.sin(11.7*m.time+P.seed)),p.z+=w*(.017*Math.sin(m.time*4.1+P.seed)+.012*Math.cos(m.time*6.3+P.seed*.43)),c.crossVectors(ai,p),A!==P.links[0]&&c.addScaledVector(P.links[0].bend,.39);let W=Math.exp(-(z?1.09:1.24)*F*f);for(let C=0;C<x;C++)b.addScaledVector(c,f*F**2).addScaledVector(j,-f*F**2).multiplyScalar(W),j.addScaledVector(b,f).clampLength(0,.22);let q=j.length();q>1e-5&&k.quaternion.multiply(h.setFromAxisAngle(n.copy(j).normalize(),q))}}o=a=!0}return{restore:u,reset:g,update:l}}var{clamp:Ct,smoothstep:Ze,lerp:ii,damp:Sa}=Ae,$i={lock06:[0,9,23,34],tail:[0,10,33,45],lock14:[2,16,43,56],sundial:[0,12,47,57],lock16:[0,15,35,48],lock17:[0,13,30,49],lock18:[2,15,45,60]},T0=[.156,.15,.136,.13,.125,.124,.124,.124,.123,.13,.171,.221,.252,.261,.239,.193,.152,.137],ro=24,no=new U(0,1,0);function L0(t,e){let o=new Map,a=t[0].bone.parent,s=[a.parent,a,...t.map(n=>n.bone)],i=new le,r=new le;for(let n of e){if(!$i[n.name])continue;let p=s.map(h=>n.tracks.find(u=>u.name===h.name+".quaternion")?.createInterpolant()),c=Math.round(n.duration*ro)+1,y=Array.from({length:c},()=>[]);for(let h=0;h<c;h++){i.identity();for(let u=0;u<s.length;u++){let g=p[u]?.evaluate(h/ro);i.multiply(g?r.fromArray(g):s[u].quaternion),u>=2&&y[h].push(no.clone().applyQuaternion(i))}}o.set(n.name,y)}return o}function U0(t,e){return t==="tail"?e-1.13*Ze(e,12,20)*(1-Ze(e,27,34)):t==="lock16"?e+4.49*Ze(e,14,22)*(1-Ze(e,25,35)):e}function $0(t,e,o,a){let s=Ct(e,0,t.length-1),i=Math.floor(s),r=s-i;a.set(0,0,0);for(let n=-2;n<=3;n++){let p=t[Ct(i+n,0,t.length-1)][o];a.addScaledVector(p,Math.exp(-.61*(n-r)**2))}return a.normalize()}function O0(t,e,o,a,s){let{tangent:i,velocity:r}=t,n=Math.exp(-o*a);s.subVectors(i,e),r.addScaledVector(s,o),i.copy(e).addScaledVector(s,n).addScaledVector(r,a*n),r.multiplyScalar(n).addScaledVector(e,o).addScaledVector(i,-o),i.lengthSq()<1e-4&&i.copy(e),i.normalize(),r.addScaledVector(i,-i.dot(r))}function Y0(t,e,o){let a=Ct((o+t.padding-e)/t.length,-1,1),{tangent:s,velocity:i}=t;if(s.y>=a)return;let r=Math.hypot(s.x,s.z);r<1e-6&&s.set(0,0,-1),s.multiplyScalar(Math.sqrt(1-a*a)/(r<1e-6?1:r)),s.y=a,i.y=Math.max(0,i.y)}function X0(t,e){if(t.boss.motion==="lock12")return Math.min(0,e.y);if(t.phase!=="entry"||t.path>=4)return 0;let{upperSpan:o}=t.arena;return t.path===3&&e.z<o.end?0:o.y}function Z0(t,e=[]){let o=Array.from({length:18},(_,A)=>t.getObjectByName("Tail_"+String(A).padStart(2,"0"))),a=o.map((_,A)=>({bone:_,length:o[A+1]?.position.length()??.392,padding:T0[A],rest:_.quaternion.clone(),restAxis:no.clone().applyQuaternion(_.quaternion),saved:_.quaternion.clone(),tangent:new U,velocity:new U})),s=L0(a,e),i=new le,r=new le,n=new le,p=new le,c=new le,y=new U,h=new U,u=new U,g=new U,l=new U,d=!0,m=!1,x=0,f=0,w=0,z=0,v=0;function M(){if(m){for(let _ of a)_.bone.quaternion.copy(_.saved);m=!1}}function P(){M(),d=!0,f=w=z=v=x=0}function S(_,A){let{motion:k,motionTime:b}=A.boss,j=Ct(_,0,.08),F=X0(A,t.position),I=b*ro,W=U0(k,I)+.53,q=s.get(k),C=$i[k],V=C?Ze(I,C[0],C[1])*(1-Ze(I,C[2],C[3])):0,R=k==="lock16"?Ze(I,18,22)*(1-Ze(I,24,29)):0,$=Ze(t.position.y-F,.1,1.45),O=k==="defeat"?Ze(b,.34,1.8):0,Z=A.phase==="fight"&&A.hunt,Y=Z&&(Z.mode==="watch"||Z.mode==="stalk")?Z.side*Math.sin(Math.PI*Ct(Z.age/.59,0,1))**2:0;h.setFromMatrixPosition(o[0].matrixWorld),t.getWorldQuaternion(n),o[0].parent.getWorldQuaternion(p),u.subVectors(h,y).applyQuaternion(c.copy(n).invert());let E=d||u.lengthSq()>16;E||j===0?u.set(0,0,0):u.multiplyScalar(1/j);let J=Math.max(k==="run"?.84:0,Ze(Math.abs(u.z),1.1,7.3),$);f=E?J:Sa(f,J,8.4,j),w=Sa(w,Ct(u.y*.075,-.42,.42),9.6,j),v=Sa(v,Ct(-u.x*.115,-.77,.77),8,j),z=Sa(z,A.attack&&!A.attack.resolved?1:0,7,j),x+=j*(1+z*.19+f*.57)*(1-O),y.copy(h);let D=h.y;for(let N=0;N<a.length;N++){let L=a[N],{bone:ee,tangent:oe}=L;L.saved.copy(ee.quaternion);let ae=N/(a.length-1),X=Ze(ae,.61,1),Q=Math.sin(2.51*x-3.46*ae)+.53*Math.sin(1.47*x-5.27*ae+.64),te=(.12+ae*.56)*(1-.66*f)*(1-O)*Q+v*(.22+.65*ae)+O*.52+X*Y*.74,G=-.19-1.04*Math.sin(Math.PI*ae**.76)+.98*X,K=-.32-.208*Math.sin(4.18*ae)+.34*X+.16*$,B=ii(G,K,f)-w*ae+.14*z-O*.76+(1-O)*.094*ae*Math.sin(3.2*x-5.8*ae),se=Math.cos(B);l.set(se*Math.sin(te),Math.sin(B),-se*Math.cos(te)),l.applyQuaternion(n),V>0&&(q?$0(q,W,N,g).applyQuaternion(n):g.copy(no).transformDirection(ee.matrixWorld),R>0&&(g.y-=.14*R*(.65+ae),g.normalize()),i.setFromUnitVectors(l,g),l.applyQuaternion(r.identity().slerp(i,V))),E?(oe.copy(l),L.velocity.set(0,0,0)):O0(L,l,ii(32-21*ae,65-14*ae,V),j,u),Y0(L,D,F),D+=oe.y*L.length,u.copy(oe).applyQuaternion(c.copy(p).invert()),ee.quaternion.setFromUnitVectors(L.restAxis,u).multiply(L.rest),p.multiply(ee.quaternion)}d=!1,m=!0}return{restore:M,reset:P,update:S}}function E0(t){return{leg:t,contact:new U,start:new U,heading:0,from:0,lift:0,angle:0,yaw:0}}function Ha(t,e,o,a,s,i,r){let n=Math.sin(a),p=Math.cos(a);t.set(e+p*s+n*r,i,o-n*s+p*r)}function Q0(t,e){let{boss:o,attack:a,phase:s}=t;return s!=="fight"||o.y>.045||o.y<-.045||o.recovery?.interrupted||a?.flight?!1:t.grab?!0:!(e!=null&&e>-.42||a&&!a.coursing&&(a.key==="gold-claw"||a.key==="hunt-swipe"||a.key==="furrows"||a.kind==="bite"||a.key==="sun-dog")&&a.wind-a.elapsed<.49)}function H0(t){let e=t.map(E0),o=new Map(e.map(S=>[S.leg,S])),a=new U,s=null,i=0,r=0,n=0,p=0,c=0,y=0,h=0,u=0,g=0,l=0,d=!1,m=0,x={weight:0,bank:0,beat:0,side:0};function f(){s=null,x.weight=x.bank=x.beat=x.side=0,h=y=p=c=u=g=l=0,d=!1,m=0}function w(S,_){return e.some(({leg:A,contact:k})=>(A.front?A.side:-A.side)!==_?!1:(Ha(a,S.x,S.z,S.yaw,A.side*(A.front?.42:.405),A.seat,A.origin),a.distanceToSquared(k)>.09**2))}function z(S,_,A=0){u=_,m=A,g=0;let k=Math.hypot(p,c);l=A?.18:H(.506/Math.max(.1,Math.max(Math.abs(y),Math.abs(S))+k*.32),.128,.245);for(let b of e)b.start.copy(b.contact),b.from=b.heading}function v(S,_){let{leg:A,start:k,contact:b,from:j}=_,{side:F,front:I,origin:W,seat:q}=A,C=I?F===u:F!==u,V=I?0:.12,R=H((g/l-V)/.88),$=T(R);if(_.lift=0,C){let O=m?0:l*(1-g/l+.47),Z=S.yaw+H(y*O,-.75,.75),Y=I?.42:.405,E=m?W:W+(I?.045:-.03)*F*Math.sign(y);Ha(a,S.x+p*O,S.z+c*O,Z,F*(Y+(m?0:.069)),q,E);let J=Math.sin(Math.PI*R)**1.48;b.copy(k).lerp(a,$);let D=Math.hypot(a.x-k.x,a.z-k.z),N=(I?.31:.24)*H(D/.78,.37,1);_.lift=J*N;let L=J*F*(I?.118:.092);b.x+=Math.cos(S.yaw)*L,b.z-=Math.sin(S.yaw)*L,_.heading=j+He(j,Z)*$,_.angle=J*(.25+.39*Math.cos(R*Math.PI))}else _.angle=0;_.yaw=He(S.yaw,_.heading)}function M(S,_,A){let{boss:k}=_,b=s!==_,j=!b&&S>0?He(n,k.yaw)/S:0,F=b?0:k.x-i,I=b?0:k.z-r,W=!b&&S>0?Math.hypot(F,I)/S:0,q=_.battle.freeze>0;if(b&&f(),s=_,i=k.x,r=k.z,n=k.yaw,S<=0||q)return x;let C=1-Math.exp(-S*27);p=ie(p,F/S,C),c=ie(c,I/S,C),y=ie(y,H(j,-5,5),C);let V=Q0(_,A)&&W<4.65,R=V&&Math.abs(j)>(d?.28:.63)&&Math.abs(y)>.21;if(R&&!d){d=!0;for(let O of e){let{leg:Z}=O,Y=H(Z.paw.raw.x,-.73,.73),E=H(Z.paw.raw.z,Z.origin-.46,Z.origin+.46);Ha(O.contact,k.x-F,k.z-I,k.yaw-j*S,Y,Z.seat,E),O.heading=k.yaw-j*S}z(j,Math.sign(j))}if(d&&g>=l&&(R?z(j,-u):V&&W<1.25&&m<2&&w(k,-u)?z(0,-u,m+1):V&&W<1.25&&!m&&w(k,u)?z(0,u,2):d=!1),V||(d=!1),h=H(h+Math.sign((d?1:0)-h)*S/(d?.065:V?.13:.082)),x.weight=T(h),d){g=Math.min(l,g+S);for(let O of e)v(k,O)}let $=l>0?Math.sin(Math.PI*g/l):0;return x.bank=x.weight*H(y/2.5,-1,1),x.beat=$*x.weight,x.side=u*x.beat,x}function P(S,_,A,k){if(!x.weight)return;let b=o.get(S),j=b.contact.x-_.x,F=b.contact.z-_.z,I=Math.sin(_.yaw),W=Math.cos(_.yaw),q=j*W-F*I,C=j*I+F*W;a.set(q,S.seat-(S.front?.027:.008)+b.lift,C);let V=Math.hypot(q-S.side*.43,C-S.origin),R=x.weight*(1-T((V-.99)/.43));return R===1&&(S.anchor.copy(b.contact),S.grounded=b.lift<.015),A.lerp(a,R),k.yaw=ie(k.yaw,b.yaw,R),k.angle=ie(k.angle,b.angle,R),R}return{reset:f,update:M,step:P}}function G0(t){let e=t%11.8,o=e-(e<3.96?.108:e<8.41?3.96:8.41);return T(o/.052)*(1-T((o-.08)/.094))}function N0(t,e){let o=[];function a(c,y="quaternion"){let h=t.getObjectByName(c),u=h[y];return o.push({value:u,saved:u.clone()}),h}let s=a("Jaw"),i=["L","R"].map(c=>({side:c==="L"?1:-1,ear:a("Ear_"+c),cheek:a("Whiskers_"+c),eye:a("Gaze_"+c,"position"),upper:a("Upper_lid_"+c,"position"),lower:a("Lower_lid_"+c,"position")}));for(let c of i){let{eye:y,upper:h,lower:u}=c;o.push({value:y.scale,saved:y.scale.clone()}),c.closedUpper=h.position.z+.032,c.closedLower=u.position.z-.017}let r=!1;function n(){if(r)for(let{saved:c,value:y}of o)y.copy(c);r=!1}function p(c,y,h,u){let g=c.boss.impact,l=g&&g.age<.24&&!c.grab?(g.strength??0)*(1-T((g.age-.04)/.2)):0,d=bo(c);if(!d&&!l)return;let{attack:m,predator:x,battle:f}=c,w=f.clock,z=d?Ti(c):0,v=H(h-y.gaze,-.48,.48),M=m?T(m.elapsed/.14):1-T((x?.sinceStrike??1)/.28);for(let{saved:A,value:k}of o)A.copy(k);r=!0,d&&a0(s,c,z,u);let P=.24*M+.14*y.crouch+.26*z,S=Math.max(.49*M,.36*y.crouch,.52*y.brake,.57*z),_=G0(w);for(let{side:A,ear:k,eye:b,upper:j,lower:F,cheek:I,closedUpper:W,closedLower:q}of i){let C=(w+(A>0?.17:1.24))%(A>0?3.15:4.7),V=Math.sin(Math.PI*H(C/.18))**2*(1-z),R=l*(1+.24*A*(g?.side??0));k.rotation.x+=P+.18*V+.46*R,k.rotation.z+=A*(.6*P-.11*V)-y.gaze*.18,b.position.x+=.027*v,b.position.z+=y.pitch*.029;let $=Math.max(_,T((R-.26)/.62));j.position.z=ie(Math.min(W,j.position.z+.025*S),W,$),F.position.z=ie(Math.max(q,F.position.z-.013*S),q,$);let O=T(1-(F.position.z-j.position.z)/.024);O>0&&(b.scale.z*=1-O*.999,e&&b.translateZ(.098*O)),I.rotation.y+=A*(.13*M+.095*z-.083*y.rush+.013*u)}}return{update:p,restore:n}}function D0(t,e){let o=N0(t,e),a={};function s(){for(let n of["gaze","pitch","breath","crouch","drive","brake","rush","brace","reach","twist"])a[n]=0}s();function i(n,p,c){if(!bo(p))return s(),o.update(p,a,0,0),a;let{boss:y,player:h,hunt:u,attack:g}=p,{mode:l,effort:d,accel:m}=u,x=1-Math.exp(-n*10.8),f=l==="stalk"?1:l==="circle"?.72:l==="watch"?.49:l==="chase"?.46:0;if(g?.retaliation){let R=g.kind==="bite",$=T((g.elapsed-g.wind+(R?.19:.13))/.14),O=ie(R?.77:1,R?.09:.31,$);a.crouch=ie(a.crouch,O,1-Math.exp(-n*26))}else a.crouch=ie(a.crouch,f,1-Math.exp(-n*6.8));a.drive=ie(a.drive,H(m/5.2),x),a.brake=ie(a.brake,H(-m/7),x);let w=g?.kind==="rush"?1:0;a.rush=ie(a.rush,w,x);let z=g??u.last,v=z&&(g?g.elapsed-g.wind:u.sinceStrike+z.active),M=z?.damaged&&v>=0?T(v/.08)*(1-T((v-.08)/.39)):0,P=z&&!z.damaged&&v>0?T(v/.21)*(1-T((v-.21)/.38)):0,S=z?.kind==="swipe"?z.side:0,_=z?.side??1,A=1-Math.exp(-n*24);a.brace=ie(a.brace,M,A),a.reach=ie(a.reach,P,A),a.twist=S*a.reach*.17+_*a.brace*.11;let k=g?T((v+.28)/.2):1-T((u.sinceStrike??1)/.19),b=jt(h,y),j=Math.atan2(Math.sin(c)*b,Math.max(.86,Math.cos(c)*b-1.48)),F=Math.abs(c)>2.62?Math.sign(a.gaze||c)*.87:j,I=1-k*(g?.kind==="bite"?.91:.59),W=H(F*.94,-.94,.94)*I;a.gaze+=H((W-a.gaze)*(1-Math.exp(-n*17.8)),-8.6*n,8.6*n);let q=Math.atan2(y.y+.82-.37*a.crouch-h.y,Math.max(1.15,b-1.8));a.pitch=ie(a.pitch,H(q-.047,-.2,.3)*(1-k),x);let C=y.gait.breath??0,V=Math.sin(C)+.16*Math.sin(C*2-.7);return a.breath=(.016+.027*d)*V*(1-.72*k),o.update(p,a,H(F,-1.25,1.25),V),a}function r(n,p,c,y,h){a.gaze=c,a.pitch=h;let u=Math.exp(-n*15);a.crouch*=u,a.drive*=u,a.brake*=u,a.rush*=u,o.update(p,a,y,Math.sin(p.battle.clock*2.91))}return{update:i,track:r,reset:s,restore:o.restore}}var J0={HL:0,FL:.24,HR:.5,FR:.74},B0=new Set(["idle","run","walk","roar"]),K0=new Set(["defeat","tumble","lock04"]),es=new Set(["pounce","hunt-pounce","bank-shot","overrun","compass-rose","black-noon","the-long-jump"]),ts=[0,.02,.08,.177,.27,.39,.59,.82,.865],as=[.865,.84,.74,.59,.48,.37,.315,.27,.21,.153,.1,.055,.021,.005,0],De=(t,e,o,a)=>T((t-e)/(o-e))*(1-T((t-o)/(a-o)));function ri(t,e){let o=H(e,0,t.length-1),a=Math.floor(o);return ie(t[a],t[a+1]??t[a],o-a)}function os(t,e,o,a){let{motion:s,motionTime:i,gait:r,recovery:n}=t;if(e?.running&&(s="run"),s==="run"||s==="walk"){let p=a.get(s).getClip().duration;i=r.phase%1*p}else if(s==="leap"&&!e){let p=o===3?1.27:.95;i=i<.57?i/.57*16/24:(16+17*H((i-.57)/p))/24+Math.max(0,i-.57-p)}else if(n&&s!=="defeat"&&s!=="roar"){let p=a.get(s).getClip().duration,c=H(n.time/n.duration);if(s==="tumble")i=n.time<.39?n.time:n.time<1.86?ie(.39,2.65,(n.time-.39)/1.47):ie(2.65,p,H((n.time-1.86)/.74));else{let y=Math.min(n.clipTime,p),h=Math.min((p-y)*1.29,Math.max(.14,n.duration-.045));i=ie(y,p,H(n.time/Math.max(.001,h))),(i>=p-.075||c>.94)&&c>.15&&(s="idle",i=n.time)}}return{motion:s,time:i}}function ni(t,e,o,a){let{front:s,side:i,seat:r,id:n,origin:p}=t,c=e.lead<0?.5:0,y=rr(s,i===(e.lead??1)),h=(e.phase+c*a+1-ie(J0[n],y,a))%1,u=ie(.59,.233,a),g=H((h-u)/(1-u)),l=T(g),d=Math.sin(Math.PI*g)**1.44,m=(u*.5-h+l)/Math.max(.8,e.step),x=a*d*Math.sin((g-.5)*Math.PI),f=m*e.forward+x*(s?.44:.55),w=e.turning*m,z=i*(s?.409:.389)+e.side*m,v=z*Math.cos(w)+p*Math.sin(w)+d*i*.092,M=p*Math.cos(w)-z*Math.sin(w)+H(f,-1.14,1.14);return o.set(v,r+d*(s?.218+.438*a:.178+.371*a),M),{angle:d*(.46+a*.5)*(.58+Math.cos(g*Math.PI)),yaw:w,contact:h<u}}function is(t){return t<8?-.085*T(t/8):t<16?-.085+.66*((t-8)/8)**2:t<33?ie(.575,-.66,(t-16)/17):-.66*(1-H((t-33)/8))**2}function rs(t,e,o=!1){let a=C0(t),s=o?null:n0(a.spine,t.getObjectByName("Jaw")),i=R0(t),r=Z0(t,e),n=D0(t,o),p=H0(a.legs),[c,y,h,u,g]=a.spine,l=new U,d=new U,m=new U,x=new U,f=new U,w=new U,z=new U,v=!1,M=new U,P=0,S=0;function _(){s?.restore(),n.restore(),r.restore(),i.restore(),v&&a.restore(),v=!1}function A(){_(),n.reset(),p.reset(),r.reset(),i.reset(),P=S=0;for(let j of a.legs)j.grounded=!1,j.previousStep=null}function k(j,F,I,W){let q=Math.cos(F.yaw),C=Math.sin(F.yaw);if(!I||W<.18){j.grounded=!1;return}j.grounded||(j.anchor.set(F.x+q*l.x+C*l.z,j.seat,F.z-C*l.x+q*l.z),j.grounded=!0);let V=j.anchor.x-F.x,R=j.anchor.z-F.z;m.set(q*V-C*R,j.seat,C*V+q*R);let $=m.distanceTo(l),O=T((W-.18)/.59)*(1-T(($-.18)/.57));l.lerp(m,O)}function b(j,F,I){let{boss:W,attack:q,player:C,path:V}=F,{gait:R,recovery:$}=W,O=K0.has(W.motion)||W.motion==="lock12",Z=F.battle.clock,Y=F.hunt&&F.phase==="fight"&&!$?.interrupted,E=F0(W,q,V),J=E==null?0:Math.sin(Math.PI*H(E)),D=Y?F.hunt.last:null,N=q?q.elapsed-q.wind:D?D.active+F.hunt.sinceStrike:$?.time??0,L=q?.key??D?.key??$?.move,ee=es.has(L)&&!$?.interrupted,oe=L==="gold-claw"||L==="hunt-swipe",ae=Y&&q?.kind==="pounce"?De(N+q.airTime,-.34,-.16,0):q?De(N,Y?-Math.min(.73,q.wind):-.73,-.29,-.076):0,X=q||D||$&&!$.interrupted?De(N,-.165,.045,.33):0,Q=ee?De(N,-.016,.116,.418):0,te=ee?De(N,.07,.247,.55):0,G=Y&&(L==="pounce"||L==="hunt-pounce"),K=G&&q?De(q.elapsed/q.lockAt,.21,.57,.84):0,B=G?De(N,-.033,.116,.33):0,se=R.weight*(1-.79*Math.max(K,B)),re=se*R.gallop,ce=se-re,ge=(R.phase+(R.lead<0?.5*R.gallop:0))*ne,Pe=Math.cos(ge-.38*ne),Ue=Math.sin(ge+.13),ze=Math.cos(ge-.14*ne),ue=Math.cos(ge-.65*ne),me=ce*Math.sin(ge*2-.43),ye=R.lean,_e=He(W.yaw,Pi(W,C)),Ge=B0.has(I.motion)&&!q;a.sample();let We=p.update(j,F,E),de=Y?n.update(j,F,_e):null,ya=F.integrated&&F.phase==="fight"&&!O&&!$?.interrupted,pt=1-Math.exp(-j*11);if(de)P=de.gaze,S=de.pitch;else if(ya){let Fe=C.x-W.x,Ne=C.z-W.z,pe=Math.max(.61,Fe*Math.sin(W.yaw)+Ne*Math.cos(W.yaw)-g.raw.z),vt=Fe*Math.cos(W.yaw)-Ne*Math.sin(W.yaw)-g.raw.x;M.set(0,1,0).applyQuaternion(g.orientation);let va=Math.atan2(M.x,M.z),Ra=Math.abs(_e)>2.62?Math.sign(P||_e)*.68:Math.atan2(vt,pe),Kt=H(He(va,Ra),-.96,.96),St=q?.flight?.48:1-.32*X;P=ie(P,Kt*St,pt);let Vt=Math.atan2(W.y+g.raw.y-C.y-1.36,Math.hypot(pe,vt));S=ie(S,H(Vt-.14,-.24,.24)*St,pt),n.track(j,F,P,Kt,S)}else P=ie(P,H(_e,-.88,.88)*(Ge?.74:.52),pt),S*=1-pt,W.impact?.age<.24&&F.phase==="fight"&&n.track(j,F,P,P,S);let qa=de?de.breath:Math.sin(Z*2.91)*.018;if(v=!0,!O){let Fe=.077*re*Pe,Ne=Ge?T(R.weight)*.072:0,pe=ce*.071*Math.sin(ge+.64),vt=ae*.108-X*.135+Q*.086,va=(q?.side??1)*ae,Ra=-Pe*re*.102,Kt=re*(.181*Pe-.026);x.set(-ye*.072-pe*.76,-.082*re*ze-.038*me-.081*ae-.102*te-Ne*.45,-Kt+.047*X-.046*ae),f.set(ye*.131+pe-.042*va,-.122*re*ue+.037*me-.049*ae-.074*X-.09*Q+qa-Ne,Kt-vt+.083*J),de&&(x.y-=.169*de.crouch+.13*de.drive+.095*de.brake,x.z+=.1*de.brake-.048*de.drive,f.y+=.285*K+.36*B,oe&&(f.y+=.226*De(N,-.09,.11,.36)),(L==="vice"||L==="hunt-bite")&&(f.y+=.094*De(N,-.13,0,.17)),f.y-=.271*de.crouch+.123*de.brake+.24*de.rush+.059*de.reach,f.z+=.063*de.crouch+.097*de.drive+.127*de.reach-.138*de.brace,f.x-=de.twist*.54),x.x+=We.bank*.17+We.side*.075,x.z-=.067*We.beat,x.y-=We.weight*.115+.094*We.beat,f.x+=.046*We.bank-.105*We.side,f.z+=We.weight*.08,f.y-=We.weight*.126+.063*We.beat;let St=!Y&&E!=null?A0(q,E,x,f):0,Vt=W.recoil,Bi=Vt?Math.sin(Math.PI*Math.sqrt(H(Vt.age/Vt.duration)))*Vt.strength:0,ea=F.integrated&&!(o&&W.impact)?Math.max(Bi,.33*W.flash):0;f.z-=Math.cos(_e)*.158*ea,f.x-=Math.sin(_e)*.158*ea,f.y-=.069*ea,c.offset(x.x,x.y,x.z,-Fe-.046*ae+.055*te+St*.64,-ye*.13-.051*Ue*re-We.bank*.175,.06*ye+.039*ce*Math.sin(ge)),y.offset(ie(x.x,f.x,.32),ie(x.y,f.y,.32)+Ra,ie(x.z,f.z,.32),-.023*re*Pe+St,ye*.053,-.04*ye),h.offset(f.x,f.y,f.z,Fe+.045*ae+.095*Q+St-.108*ea,P*.24+.07*ye-(de?.twist??0),-.163*ye-.061*ce*Math.sin(ge)-.041*va+We.side*.088);let So=.061*re*ue+.036*X+.046*Q+.59*St-.14*ea,Po=.45*re*f.y,_o=de?.145*de.crouch+.144*de.rush+.063*de.drive-.207*K-.11*B:0;u.offset(f.x+P*.11,f.y-Po-.055*re-_o*.5,f.z+.041*re,So,P*.51,-ye*.081),g.offset(f.x+P*.26,f.y-Po*1.66-.136*re-.049*ae-.061*Q+.032*J-_o,f.z+.078*re-.06*P*P,So-.033*J+.038*ae+S,P-(de?.twist??0),-.063*ye),F.grab?.grip&&s?.pose(F.grab);for(let xe of a.legs){let{front:dt,side:wa,seat:qt,paw:Fo}=xe,Ki=dt?f:x;if(d.copy(Ki),Y){let Te=nr(xe,l,F),_t=F.grab?.grip;_t&&(l.y=ie(l.y,qt,_t),Te.angle*=1-_t),k(xe,W,(Te.contact||_t)&&l.y<qt+.028,1),p.step(xe,W,l,Te),xe.previousStep??={goal:new U,angle:0,yaw:0},xe.previousStep.goal.copy(l),xe.previousStep.angle=Te.angle,xe.previousStep.yaw=Te.yaw,xe.solve(l,1,Te.angle,Te.yaw,re>.2||q?.flight,d);continue}l.copy(Fo.raw);let er=dt&&(oe&&wa>0||L==="furrows"),tr=T((l.y-qt-.03)/.25),ta=er?R.weight*(1-tr):R.weight,wt=ni(xe,R,w,0),Ta=ni(xe,R,z,1);l.lerp(w.lerp(z,R.gallop),ta);let xt=ie(wt.angle,Ta.angle,R.gallop),Pt=ie(wt.yaw,Ta.yaw,R.gallop),Ao=R.gallop>.5?Ta.contact:wt.contact,at=ta,Rt=E!=null?W0(xe,q,E,l,d,c):I0(xe,q,l,ta);if(Rt&&(at=ie(at,1,Rt.weight),xt=ie(xt,Rt.angle,Rt.weight),Pt=ie(Pt,Rt.yaw,Rt.weight),Ao=!1),!F.hunt&&oe&&dt&&wa===1&&(l.z+=X*.135,l.x-=X*.106),!F.hunt&&oe&&!(dt&&wa===1)){let Te=dt?-.14:wa>0?.056:.155,_t=H((N+.34-Te)/.39),La=Math.sin(_t*Math.PI);l.y+=La*.23,l.z+=.32*Math.sin(ne*(_t-.5)),at=Math.max(at,La),xt=.42*La}if(L==="overrun"&&q&&N>=0){let Te=T((N-(dt?.015:.16))/(dt?.198:.22));l.z+=(dt?.13:-.157)*Math.sin(Math.PI*Te),dt||(l.y+=.123*Math.sin(Math.PI*Te)**2)}let ar=Ao&&ta>.18&&l.y<qt+.051;if(k(xe,W,ar,ta),W.y<.2&&l.y<qt-.002&&(l.y=qt),at<.001&&!We.weight&&l.distanceToSquared(Fo.raw)<1e-6&&d.lengthSq()<1e-5)continue;let Tt=xe.previousStep?1-T((q?.elapsed??$?.time??F.endAge)/.16):0;if(Tt>0?(l.lerp(xe.previousStep.goal,Tt),at=ie(at,1,Tt),xt=ie(xt,xe.previousStep.angle,Tt),Pt=ie(Pt,xe.previousStep.yaw,Tt)):xe.previousStep=null,We.weight){wt.angle=xt,wt.yaw=Pt;let Te=p.step(xe,W,l,wt);at=ie(at,1,Te),xt=wt.angle,Pt=wt.yaw}xe.solve(l,at,xt,Pt,re>.2&&!Tt,d)}}if((!Y&&I.motion==="pounce"||I.motion==="leap"&&!q)&&(a.base.node.position.z+=is(I.time*24)),I.motion==="tumble"){let Fe=I.time*24,Ne=Fe<64?ri(ts,Fe):ri(as,Fe-64);a.base.node.position.y+=Ne+.095*De(Fe,6.6,8.4,12.8)+.035*De(Fe,64,68,72)}if($?.drop){let Fe=H(Math.sqrt(2*$.drop/22),.16,.52),Ne=1-H($.time/Fe)**2;a.base.node.position.y+=$.drop*Ne}t.updateMatrixWorld(!0),r.update(j,F),i.update(j,F)}return{restore:_,reset:A,update:b,maul:s}}var Ga=new Set(["idle","walk","run"]);function ns(t,e){let o=new Map;for(let a of["claw","pounce","lock02"]){let s=e.get(a).getClip(),i=s.tracks.filter(r=>!r.name.startsWith("Lock_"));o.set(a,t.clipAction(new jr(a,s.duration,i)))}return o.set("clawRight",t.clipAction(si(o.get("claw").getClip()))),o.set("counteredRight",t.clipAction(si(e.get("countered").getClip()))),o}function si(t){let e=t.clone();for(let o of e.tracks){if(/^(Silk|Thread|Tail)_/.test(o.name))continue;o.name=o.name.replace(/(_[FH]?)([LR])\./,(s,i,r)=>i+(r==="L"?"R.":"L."));let a=o.values;if(o.name.endsWith(".position"))for(let s=0;s<a.length;s+=3)a[s]*=-1;else if(o.name.endsWith(".quaternion"))for(let s=0;s<a.length;s+=4)a[s+1]*=-1,a[s+2]*=-1}return e}function ss(){let t=new Uint8Array(65536);for(let a=0;a<16384;a++){let s=(a%128+.5)/128-.5,i=(Math.floor(a/128)+.5)/128-.5,r=Math.hypot(s,i)*.51,n=Math.atan2(i,s),p=.7+.18*Math.cos(n*7)+.12*Math.cos(n*23),c=Math.exp(-(((r-.114)/.006)**2)),y=Math.exp(-Math.max(0,r-.114)*33)*p,h=Ae.smoothstep(r,.104,.113);t.set([255,90+125*c,12+97*c,Math.min(255,(255*c+127*y)*h)],a*4)}let e=new ha(t,128,128);e.magFilter=fa,e.minFilter=ja,e.generateMipmaps=!0,e.needsUpdate=!0;let o=new Cr(new Vr({map:e,transparent:!0,blending:zt,depthWrite:!1,color:new fe(2.65,2.34,1.67)}));return o.scale.setScalar(.51),o}async function ls(t=new hr,e=!1){let[{scene:o,animations:a},s]=await Promise.all([to("app/bosses/lion/lion",t),e?to("app/bosses/lion/base",t):null]),i=o.getObjectByName("Eclipse"),r;o.traverse(k=>{if(k.isSkinnedMesh&&(k.frustumCulled=!1,k.castShadow=k.receiveShadow=!0,k.material.name==="Sable"?(k.material.color.setRGB(1.74,1.81,2.03),k.material.roughness=.52,k.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
          float edge = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
          vec3 sheen = mix(vec3(.029,.045,.086),vec3(.238,.112,.043),smoothstep(-.6,.83,normal.y-normal.x*.64));
          outgoingLight += sheen * edge + vec3(.004,.003,.004);
          #include <opaque_fragment>
        `)}):(k.material.name==="Gold"||k.material.name==="Silk")&&(k.material.name==="Silk"&&(r=k),k.material.color.multiplyScalar(1.26),k.material.emissive.setRGB(.098,.041,.004)),k.material.name==="Eclipse"||k.material.name==="Eye")){let b=k.material.name==="Eye",j=b?new fe(2.2,1.9,1.6):new fe(591114);k.material.dispose(),k.material=new gt({name:k.material.name,color:j,vertexColors:b,side:Ie})}});let n=ss();i.add(n);let p=s&&S0(o,s),c=rs(o,a,!!p),y=p?.grip??c.maul.grip,h=a.find(k=>k.name==="lock10");h.tracks=h.tracks.filter(k=>k.name!=="Root.quaternion");let u=new go(o),g=new Map(a.map(k=>[k.name,u.clipAction(k)])),l=ns(u,g),d=Array.from({length:48},(k,b)=>o.getObjectByName("Lock_"+String(b+1).padStart(2,"0"))),m=new Map,x,f,w,z,v;function M(k){let b=d[k-1];!b||m.has(b)||(m.set(b,b.scale.clone()),b.scale.setScalar(1e-4))}function P(){for(let[k,b]of m)k.scale.copy(b)}function S(){p?.reset(),c.reset(),P(),m.clear(),u.stopAllAction(),f=x=void 0,n.material.rotation=0,_(0)}function _(k,b="idle",j,F){if(r.visible=!F?.profile||m.size<d.length,p&&(F?.phase==="victory"||b==="defeat")){v=F?.phase==="victory"?Math.max(F.endAge,j??0):j??v+k,p.collapse(v,F);return}v=0,p?.restore(),c.restore(),P();let I=p&&xo(F)?{motion:"idle",time:F.boss.motionTime}:F?os(F.boss,F.attack,F.path,g):{motion:b,time:j};b=I.motion,j=I.time;let W=F?.hunt&&(F.attack??F.hunt.last),q=W?.side<0&&(b==="claw"||b==="countered"),C=W&&l.get(q?b+"Right":b)||g.get(b)||g.get("idle");x!==C&&(f?.stop(),f=x,x=C.reset().setEffectiveWeight(1).play(),x.paused=!0,w=f?0:1,z=0);let V=x.getClip().duration;if(z=Math.max(0,j??z+k),x.time=Ga.has(x.getClip().name)?z%V:Math.min(z,V),f){let R=f.getClip();f.time=Ga.has(R.name)?(f.time+k)%R.duration:Math.min(f.time+k,R.duration);let $=b==="idle"?.26:b==="tumble"?.1:Ga.has(R.name)?.166:.154;w=Math.min(1,w+k/$);let O=Ae.smoothstep(w,0,1);f.setEffectiveWeight(1-O),x.setEffectiveWeight(O),w===1&&(f.stop(),f=void 0)}u.update(0);for(let[R,$]of m)$.copy(R.scale),R.scale.setScalar(1e-4);F&&c.update(k,F,I),p?.update(k,F,b,z),p||(F||o.updateMatrixWorld(!0),c.maul.track()),n.material.rotation+=k*.38}function A(){p?.dispose(),c.reset(),u.stopAllAction(),u.uncacheRoot(o),o.traverse(k=>{k.isSkinnedMesh&&(k.geometry.dispose(),k.material.dispose(),k.skeleton.dispose())}),n.material.map.dispose(),n.material.dispose()}return _(0),{root:o,orb:i,grip:y,update:_,spend:M,reset:S,dispose:A,runClip:g.get("run").getClip()}}function cs(t){let e=t?.shade;return e?{heat:Ae.smoothstep(t.elapsed-t.wind,-.45,.06),reaches:o=>!ca(e,o)&&!ca(t.cover,o)}:null}var Oi=t=>!!((t?.key==="totality"||t?.flood)&&t.resolved);function ps(t,e){if(t.profile&&t.phase==="exposed")return .62;let{attack:o}=t;if(o?.key==="black-noon"||o?.key==="duskfall")return .93;if(Oi(o))return .52;let a=t.phase==="fight"&&(!t.hunt||t.integrated)?.19:0;return Math.max(a+e*.6,o?.resolved&&e0(o)?.54:0)}var Yi=`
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
`,Ia=144,li=64,ds=({radius:t})=>Yi+`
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
`,hs=`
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
`;function fs(t,e){let o=new Bt,a=new Me(2,2);o.setIndex(a.index),o.setAttribute("position",a.attributes.position);function s(m){let x=new ga(new Float32Array(li*4),4,!1,Ia);return o.setAttribute(m,x.setUsage(ct)),x}let i=s("origin"),r=s("bounds"),n=s("state"),p=new ve(o,new we({uniforms:{arenaRadius:{value:e.radius}},vertexShader:ds(e),fragmentShader:hs,transparent:!0,blending:zt,depthWrite:!1,side:Ie,forceSinglePass:!0}));p.name="Lion · fire showers",p.frustumCulled=!1,p.visible=!1,p.renderOrder=6,t.add(p);let c,y=0,h=0,u=0,g=new Set,l=[];function d(m,x,f,w,z,v){if(h>=li)return;let{x:M,z:P,yaw:S=0}=m;i.setXYZW(h,M,P,Math.sin(S),Math.cos(S)),m.shape==="arc"?r.setXYZW(h,m.outer,m.inner??0,m.arc??Math.PI,v):r.setXYZW(h,m.width,m.length,0,v),n.setXYZW(h,x,f,w,z),h++}return{begin(m,x){x<y&&(l.length=0),(x<y||c!==m)&&g.clear(),c=m,y=x,u=h=0},add(m,x,f){let w=x===1?.29:Math.min(1.37,.51+f*.27);d(m,x,c.id,c.elapsed,-Math.min(2.4,f),u),m.active&&!g.has(u)&&(g.add(u),l.push({zone:{...m},kind:x,id:c.id,born:y,power:w,edge:u})),u++},flush(){for(;l.length&&y-l[0].born>.89;)l.shift();for(let m of l)d(m.zone,m.kind,m.id,y-m.born,m.power,m.edge);p.visible=h>0,o.instanceCount=h*Ia,h&&(i.needsUpdate=r.needsUpdate=n.needsUpdate=!0)}}}var us=`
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
`,Re=`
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
`,Zi=Re+Yi+`
  uniform float moveId, progress, seconds, release;
  varying vec2 local;
  varying vec2 floorPoint;
  varying vec4 shape;
  varying vec4 phase;

  vec3 tint() { return flame(phase.x,moveId); }
  vec3 peak() { return core(phase.x,moveId); }
`,ms=({radius:t})=>Zi+Xi+`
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
`,gs=({radius:t})=>Zi+`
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
`;function ci(t,e,o,a){let s=a?64:32,i=new Bt,r=new Me(2,2,a?112:1,a?8:1);i.setIndex(r.index);for(let y of["position","uv"])i.setAttribute(y,r.attributes[y]);let n=["origin","bounds","state"].map(y=>{let h=new ga(new Float32Array(s*4),4);return h.setUsage(ct),i.setAttribute(y,h),h}),p=new ve(i,new we({uniforms:o,defines:a?{WALL:1}:{},vertexShader:us,fragmentShader:a?gs(e):ms(e),transparent:!0,side:Ie,depthWrite:!1,forceSinglePass:!0}));p.name=a?"Lion · moving edges":"Lion · threat outlines",p.renderOrder=a?5:3,p.frustumCulled=!1,t.add(p);let c=0;return{add(y,h,u=0,g=0){let{x:l,z:d,yaw:m=0,active:x=!1}=y;n[0].setXYZW(c,l,d,Math.sin(m),Math.cos(m)),y.shape==="arc"?n[1].setXYZW(c,y.outer,y.inner??0,y.arc??Math.PI,0):n[1].setXYZW(c,y.width,y.length,0,g),n[2].setXYZW(c,h,Number(x),u,0),c++},flush(){if(i.instanceCount=c,p.visible=c>0,c)for(let y of n)y.needsUpdate=!0;c=0}}}var pi={high:0,low:1,gold:2,safe:3,guide:4},ys=new Map([["snare",.89],["thunderhead",2.8],["molt",2.1],["red-wind",2.82],["shadow-bite",1.63],["meridian",4.6],["compass-rose",3.3],["needles-eye",2.1],["halo",2.6],["scissors",4.22],["glass-house",3.57],["pinwheel",2.7],["last-breath",2.47]]);function Ei({radius:t},e,o){if(e.sunMarks)for(let s of e.sunMarks){let i=sr(s,e.elapsed);i&&o(i)}if(e.zones){if(e.key==="fault-line"){let s=0;for(;s<e.zones.length;){let i=e.zones[s],r=s+1;for(;r<e.zones.length&&e.zones[r].active===i.active;)r++;let{x:n,z:p,yaw:c,width:y,kind:h,shape:u,active:g}=i;o({x:n,z:p,yaw:c,width:y,kind:h,shape:u,active:g,length:i.length*(r-s)}),s=r}return}for(let s of e.zones)s.kind!=="flood"&&o(s);return}let a=e.resolved;if(e.track){if(o({...e.track,shape:"strip",width:e.reach,kind:"high",active:a}),e.key==="black-noon"&&!a){let{x:s,z:i,yaw:r}=e.track,n=e.wave??-4;o({x:s+Math.sin(r)*n-Math.cos(r)*t*2,z:i+Math.cos(r)*n+Math.sin(r)*t*2,yaw:r+Math.PI/2,length:t*4,width:fo.width/2,shape:"strip",kind:"low",active:e.elapsed>=.81})}}else o({...e.key==="pounce"||e.key==="hunt-pounce"?e.target:e.origin,yaw:e.direction,shape:"arc",outer:e.reach,arc:e.arc??Math.PI,kind:e.key==="gold-claw"||e.key==="hunt-swipe"?"gold":e.key==="tail-scythe"?"low":"high",active:a})}function vs(t,e){let o={arenaRadius:{value:e.radius},progress:{value:0},seconds:{value:0},moveId:{value:0},release:{value:0},marble:{value:e.paving(t)?.map??null}},a=ci(t,e,o,!1),s=ci(t,e,o,!0),i=fs(t,e),r=[],n=[],p=[],c=[],y=[r,n,p,c],h;function u(g){let{key:l}=h,d=pi[g.kind],m=g.kind==="low";if(g.kind==="safe"?c.push(g):g.active?(m?n:p).push(g):m||g.kind==="guide"?a.add(g,d):r.push(g),d>=3||l==="scissors"&&g.shape==="arc")return;let x=g.shape==="arc",f=ys.get(l),w=Math.max(1.48,f??0),z=g.active?1:.19+.81*o.progress.value,v=m?l==="tail-scythe"?.38:fo.height:Math.max(1.08,w*z);i.add(g,d,v),!(l==="fracture"&&!g.active&&!m)&&(x||f||m?(s.add(g,d,v),l==="halo"&&s.add({...g,outer:g.inner},d,v)):(s.add(g,d,v,-g.width),s.add(g,d,v,g.width)))}return(g,l)=>{if(i.begin(g,l),g&&!g.shade){o.progress.value=H(g.elapsed/g.wind),o.seconds.value=l,o.release.value=Math.max(0,g.elapsed-g.wind),o.moveId.value=g.id,h=g,Ei(e,g,u);for(let d of y){for(let m of d)a.add(m,pi[m.kind]);d.length=0}}a.flush(),s.flush(),i.flush()}}var so=111,Qi=69,ws=new Set(["red-wind","black-marble","false-moon","orbit","black-rain","shadow-bite","high-water","moving-shelter","glass-house","duskfall","last-breath","fracture"]),Va=new Set(["pounce","hunt-pounce","bank-shot","overrun","burrow","compass-rose","black-noon","the-long-jump"]),xs=new fe(1,.245,.026),bs=new fe(.427,.079,1),Ms=new fe(.058,.65,1),ks=new fe(1,.054,.093),zs=new Set(["tail-scythe","black-noon","compass-rose"]),Ss=new Set(["snare","sundial","skewer","stone-skip","fault-line","broadside","scissors","the-long-jump","glass-house","gutter","sun-dog","duskfall","pinwheel","tax-of-light","last-breath","fracture"]);function lo(t){return zs.has(t)?Ms:ws.has(t)?bs:Ss.has(t)?ks:xs}var Ps=new Set(["black-rain","duskfall","sunspots","totality","moving-shelter"]),_s=new Set(["tail-scythe","sundial","orbit","halo","pinwheel","false-moon","compass-rose"]);function Fs(t){return qi(t)?3:Ps.has(t.key)?2:_s.has(t.key)?1:0}function Hi(t,e){return t.track?.yaw??t.direction??e.yaw??0}var As=`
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
  }`,Ws=Re+`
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
  }`;function Is(t,e){let o=new Me(2,2,46,1),a=new Bt;a.setIndex(o.index),a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv),a.instanceCount=18;let s=new we({uniforms:e,vertexShader:As,fragmentShader:Ws,transparent:!0,depthWrite:!1,side:Ie,forceSinglePass:!0,toneMapped:!1}),i=new ve(a,s);return i.name="Solar prominences",i.frustumCulled=!1,i.renderOrder=5,t.add(i),i}function js(t,e){let o=new we({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Re+`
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
      }`}),a=new ve(new Me(2,2),o);return a.name="Crown eclipse",a.renderOrder=6,t.add(a),a}function Cs(t,e){let o={gesture:{value:0},seconds:{value:0},force:{value:0},outflow:{value:0},spin:{value:0},span:{value:0},scatter:{value:0},shoulder:{value:new U},crest:{value:new U},forward:{value:new U},hue:{value:new fe}},a=Is(t,o),s=js(t,o),i=new fe(.27,.099,.011),r=new yo(16754762,0,8,2),n=e.root.getObjectByName("Chest"),p=e.root.getObjectsByProperty("isSkinnedMesh",!0).filter(y=>["Inlay","Gold","Silk"].includes(y.material.name)).map(y=>({material:y.material,base:y.material.emissive.clone(),power:y.material.name==="Silk"?2.6:y.material.name==="Inlay"?1.36:.23})),c=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;return t.add(r),(y,h)=>{let u=y.hunt&&!y.integrated?null:y.attack,g=u?H(u.elapsed/u.wind):0,l=u?T((u.elapsed-u.wind)/(u.caught?.18:.45)):0,d=u&&Kn(u),m=d?1:u&&Va.has(u.key)?.85:.54,x=(.23+.77*T(g*1.22))*T((u?.elapsed??0)/.16)*(1-l)*m*(c?.64:1);a.visible=x>.015,s.visible=a.visible&&e.orb.visible;for(let{material:w,base:z,power:v}of p)w.emissive.copy(z),u&&w.emissive.copy(lo(u.key)).multiplyScalar(x*v).add(z),y.profile&&w.name==="Silk"&&w.emissive.add(i);if(r.intensity=0,y.profile&&y.phase==="exposed")return r.position.set(y.sun.x,.94,y.sun.z),r.color.setHex(16757829),r.intensity=c?4:4+.45*Math.sin(4*y.time),0;if(!a.visible)return 0;let f=o;return f.seconds.value=y.time,f.force.value=x,f.outflow.value=l,f.span.value=(d?3.12:1.75)*(.38+.69*x+l*.57),f.scatter.value=d?1:0,f.gesture.value=Fs(u),f.spin.value=u.id%5*.14-.21+g*.23,f.forward.value.set(Math.sin(y.boss.yaw),0,Math.cos(y.boss.yaw)),f.hue.value.copy(lo(u.key)),f.shoulder.value.setFromMatrixPosition(n.matrixWorld),f.crest.value.setFromMatrixPosition(e.orb.matrixWorld),s.position.copy(f.crest.value),s.quaternion.copy(h.quaternion),s.scale.setScalar(.84+.89*x+.8*l),r.position.copy(f.crest.value).addScaledVector(f.forward.value,-.72),r.position.y+=.67,r.color.copy(f.hue.value),r.intensity=x*x*(d?33:16),x}}var Vs=`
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
  }`,qs=Re+`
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
  }`;function Rs(t,e,o){let a=o?64:192,s=new Me(2,2),i=new Bt;i.setIndex(s.index),i.setAttribute("position",s.attributes.position);let r=["blast","tint","fan"].map(u=>{let g=new ga(new Float32Array(e*4),4,!1,a);return i.setAttribute(u,g.setUsage(ct)),g}),[n,p,c]=r,y=new we({defines:{BURST_COUNT:a+".0"},vertexShader:Vs,fragmentShader:qs,transparent:!0,depthWrite:!1,toneMapped:!1}),h=new ve(i,y);return h.frustumCulled=!1,h.name="Solar ejecta",h.visible=!1,h.renderOrder=6,t.add(h),u=>{let g=0;for(let l of u)l.age>=1.24||l.age<0||(n.setXYZW(g,l.x,l.y,l.z,l.size),p.setXYZW(g,l.hue.r,l.hue.g,l.hue.b,l.vertical),c.setXYZW(g++,l.age,l.yaw,l.seed,l.angle));if(i.instanceCount=g*a,h.visible=g>0,g)for(let l of r)l.needsUpdate=!0}}function yt(t,e,o,a,s){let i=new ua(o,a,s);return i.name=e,i.instanceMatrix.setUsage(ct),i.setColorAt(0,new fe),i.instanceColor.setUsage(ct),i.frustumCulled=!1,i.count=0,i.visible=!1,t.add(i),i}function Ve(t,e){t.count=e,t.visible=e>0,e&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}var co=14,sa=3;function Gi(t,e,o){let a=t(),s=e()*21,i=[],r=[],n=[],p=[];for(let c=0;c<o;c++){let y=(c+.36*e())*ne/o,h=.38+e()*.17,u=Math.sin(y)*h,g=Math.cos(y)*h,l=.84+e()*.12;i.push([u*l,0,g*l]),r.push([u,-.026-e()*.054,g]),n.push([u*(.82+.31*e()),-.11-.34*e(),g*(.84+.25*e())]),p.push([u*.71,-1.55,g*.79])}for(let c=0;c<o;c++){let y=(c+1)%o;a.stone([[0,0,0],i[c],i[y]],.97,s),a.stone([i[c],r[c],r[y],i[y]],.61+e()*.42,s),a.stone([r[c],n[c],r[y]],.39+e()*.23,s),a.stone([r[y],n[c],n[y]],.24+e()*.32,s),a.stone([n[c],p[c],p[y],n[y]],.12+.12*e(),s)}return a.geometry()}function Ni(t,e){let o=e.paving(t)?.clone()??new Qe({vertexColors:!0,roughness:.57});return o.flatShading=!0,o.onBeforeCompile=a=>{let s=`varying vec3 slabPoint, heat;
`;a.vertexShader=s+a.vertexShader.replace("#include <color_vertex>",`
      vColor = vec4(color, 1.);
      slabPoint = position;
      heat = instanceColor;
    `),a.fragmentShader=s+a.fragmentShader.replace("#include <emissivemap_fragment>",`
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
    `)},o}function Ts(t){let e=[];for(let o=0;o<co;o++){let a=(o+t()*.62)*ne/co,s=t()>.4,i=1.57+.72*t(),r=.04+.076*t(),n=a+.54*(t()-.5),p=.56+.45*t();e.push({angle:a,yaw:n,reach:i,delay:r,width:p,variant:o%sa,depth:.91+.53*t(),height:(s?.52:.2)+t()*.49,tilt:.32+.49*t(),roll:.47*(t()-.5),speed:.145+t()*.14,settle:.73+.31*t()}),s&&e.push({angle:a+.17,yaw:n+.39,reach:i+.6,delay:r+.04,width:p*.46,variant:(o+1)%sa,depth:.48+.23*t(),height:.16+t()*.3,tilt:.44+t()*.28,roll:.72*(t()-.5),speed:.13+t()*.11,settle:.62+t()*.34})}return e}function Ls(t,e,o){let{radius:a,surfaces:s}=e,i=qe(7127),r=Ni(t,e),n=new Uint16Array(sa),p=Array.from({length:sa},(u,g)=>{let l=yt(t,"Fractured paving",Gi(s,i,5+g),r,o*Math.ceil(co/sa)*2);return l.castShadow=l.receiveShadow=!0,l}),c=Array.from({length:o},()=>Ts(i)),y=new et,h=new fe;return function(u){n.fill(0);for(let[g,l]of u.entries())if(!(l.stone!==!0||!(l.age>=0&&l.age<1.42)))for(let d of c[g]){let m=l.age-d.delay;if(m<=0)continue;let x=1-T((l.age-d.settle)/(1.42-d.settle)),f=x*ao(m/d.speed)*(1-.18*T((m-d.speed)/.19)),w=d.angle+l.yaw,z=Math.min(d.height*l.size,1.03-.17*l.size*d.depth*d.tilt),v=z*d.tilt*.56,M=H(d.reach*Math.sqrt(l.size),1.45,3-v),P=Math.sin(w),S=Math.cos(w),_=l.x+P*M,A=l.z+S*M,k=T((m+.04)/.072)*x*(.26+1.17*Math.exp(-3.2*m));if(h.copy(l.hue).multiplyScalar(k),Math.hypot(_,A)>a-v-.61*d.depth*l.size)continue;y.position.set(_+P*v*f,-.045+z*f,A+S*v*f),y.rotation.set(d.tilt*f,d.yaw+l.yaw,d.roll*f,"YXZ"),y.scale.set(d.width*l.size,Math.max(.49,z),d.depth*l.size),y.updateMatrix();let b=p[d.variant],j=n[d.variant]++;b.setMatrixAt(j,y.matrix),b.setColorAt(j,h)}for(let[g,l]of p.entries())Ve(l,n[g])}}var Us=new Set(["thunderhead","molt","fracture"]),$s=new Set(["fault-line","stone-skip","black-rain","sunspots","duskfall"]),Os=new Set(["skewer","falling-leaf","false-moon","needles-eye"]),Pa=24;function Ys(t,e){let{innerRing:o,outerRing:a,radius:s}=e,i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,r=qe(8241),n=Rs(t,Pa,i),p=Ls(t,e,Pa),c=Array.from({length:Pa},()=>({age:10})),y={center:new U,age:2,strength:0},h=new yo(16747317,0,11,2);t.add(h);let u=0,g,l=0;function d(M,P,S,_,A,k,b,j,F=!1,I=0){let W=c[u++%Pa];if(Object.assign(W,{x:M,y:P,z:S,age:-I,size:A*(i?.71:1),hue:lo(_),seed:r()*64,vertical:k,yaw:b,angle:j,stone:F}),I||A<.42)return;(y.age>.21||y.strength<A)&&(y.center.set(M,P+.43,S),y.age=0,y.strength=A);let q=96*A*A*(i?.23:1);h.intensity<q&&(h.position.set(M,P+1.16,S),h.color.copy(W.hue),h.intensity=q)}function m(M,P,S,_,A){for(let k=0;k<_;k++){let b=k*ne/_,j=lt(P,b,S);jt(Be,j)>s||d(j.x,.08,j.z,M,.49,.64,b+(A?Math.PI:0),1.19,!1,.056*(k%3))}}function x(M){let P=M.shade;for(let S=0;S<6;S++){let _=S*2.4,A=P.width+_*P.flare+.61;for(let k of[-1,1]){let b=lt(P,P.yaw,_,k*A);if(jt(Be,b)>s||ca(M.cover,b))continue;let j=jt(M.gate,b),F=2*j/(so+Math.sqrt(Math.max(0,so**2-4*Qi*j)));d(b.x,.095,b.z,"totality",.45,.23,P.yaw+k*.86,1.36,!1,F)}}}function f(M,P){if(!M||$s.has(M.key))return;if(M.shade)return x(M);if(M.key==="halo")return m(M.key,Be,(o+a)*.5,16,!1);if(M.key==="high-water")return m(M.key,Be,s-.49,16,!0);if(Os.has(M.key)){let I=M.key==="false-moon";return d(M.target.x,.091,M.target.z,M.key,I?1.31:.88,I?.12:.79,M.direction,ne,I)}let S=Hi(M,P),_=Va.has(M.key),A=Us.has(M.key),k=M.hunting?.57:_?1.23:A?.95:Qo(M)?.59:.72,b=_?.87:Qo(M)?2.26:1.27,j=P.x+Math.sin(S)*b,F=P.z+Math.cos(S)*b;if(d(j,.085,F,M.key,k,_?.04:A?.49:.21,S,_||A?ne:2.34,_&&!M.hunting),M.key==="thunderhead"||M.key==="last-breath"){let I=M.key==="thunderhead"?6:4;for(let W=1;W<=I;W++){let q=W*2.5,C=lt(M.origin,S,q,(W%2?1:-1)*q*.14);if(jt(Be,C)>s)break;let V=M.key==="thunderhead"?q/M.reach*M.active:W*.087;d(C.x,.1,C.z,M.key,.53,.81,S,2.4,!1,V)}}}function w(M,P,S,_,A){d(P.x,P.y+.075,P.z,M.key,_,.06,S,1.95,A)}function z(M,P){let S=P.attack;y.age+=M,h.intensity*=Math.exp(-12*M);for(let _ of c)_.age<1.5&&(_.age+=M);if(S!==g&&(l=0,g=S),S?.key==="fault-line"&&S.live){let _=S.length/S.count;for(;l<S.count&&l<=S.progress*(S.count+2);){let A=lt(S.origin,S.direction,(l+++.5)*_);jt(Be,A)<=s&&d(A.x,.08,A.z,"fault-line",.51,.46,S.direction,ne)}}if(S?.key==="stone-skip"&&S.live&&S.objects.length>1&&l===0&&(l++,d(S.end.x,.09,S.end.z,"stone-skip",1.05,.28,S.direction,2.42,!0)),S?.key==="duskfall"&&S.live&&S.ceiling<=.121&&l===0&&(l++,m(S.key,Be,o-.19,12,!1),d(0,.08,0,"duskfall",1.51,.21,S.direction,ne,!0)),S?.key==="black-rain"&&S.rain)for(;l<S.waves&&S.elapsed>=S.wind+l*S.interval;){for(let _=l;_<S.rain.length;_+=S.waves){let A=S.rain[_];d(A.x,.059,A.z,S.key,.45,.95,0,ne)}l++}if(S?.key==="sunspots"&&S.live&&l===0){l++;for(let _ of S.objects)d(_.x,.08,_.z,S.key,.55,.78,0,ne)}for(let _ of P.battle.events)!_.technique&&_.kind==="finish"&&!(P.hunt&&!P.integrated)&&d(_.x,.11,_.z,"black-noon",1.27,.33,_.actor.yaw,ne,!0);p(c),n(c)}function v(){for(let M of c)M.age=10;y.age=2,y.strength=0,h.intensity=u=l=0,g=null,p(c),n(c)}return{impact:f,paw:w,update:z,reset:v,impulse:y}}var Xs=new Set(["gold-claw","hunt-swipe","horn-hook","furrows","mule-kick","tail-scythe","sundial","skewer"]),Zs=new Set(["fault-line","thunderhead","molt","black-marble","halo","duskfall"]);function Es(t,{radius:e}){let o=new we({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec2 local, world;
      varying vec3 pulse;
      void main(){
        local=position.xz;
        vec4 p=instanceMatrix*vec4(position,1.);
        world=p.xz;
        pulse=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:Re+`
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
      }`}),a=yt(t,"Impact fractures",new Me(2,2).rotateX(-Math.PI/2),o,6);return a.renderOrder=2,a}function Qs(t,e,o){let{radius:a}=e,s=Es(t,e),i=yt(t,"Splintered marble",new qr(1),new Qe({roughness:.71,metalness:.14}),168),r=Array.from({length:i.instanceMatrix.count},()=>({age:10})),n=Array.from({length:s.instanceMatrix.count},()=>({age:10})),p=qe(42991),c=new et,y=new fe,h=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,u=0,g=0;function l(w,z,v,M){d(w.x,w.z,z,.42+2.52*v,2,M)}function d(w,z,v,M,P,S){Object.assign(n[g++%n.length],{age:0,x:w,z,angle:v,reach:M,slash:P,palette:S});let _=Math.min(1.25,M*.19),A=Math.floor((h?12:42)*_),k=P===2;o.scatter({x:w,z,y:k?0:.02},Math.sin(v),Math.cos(v),_,k);for(let b=0;b<A;b++){let j=v+(p()-.5)*(k?1.79:P?2.6:ne),F=p(),I=p(),W=_*(3.3+I*9.7),q=.24+_*p();Object.assign(r[u++%r.length],{age:-.06*F,x:w+q*Math.sin(j),z:z+q*Math.cos(j),dx:W*Math.sin(j),dz:W*Math.cos(j),up:(1.9+5.4*F)*_,size:(.044+p()**3*.207)*_,shape:.23+p()*.49,spin:(p()-.5)*36,tone:I>.74?13086087:I<.34?5456972:10055256})}}function m(w,z){if(!w)return;let v=Xs.has(w.key),M=Va.has(w.key);if(!v&&!M&&!Zs.has(w.key))return;let P=Hi(w,z),S=v?Math.min(3.7,(w.reach??4.1)*.52):M?.87:1.53,_=M?w.hunting?3.19:5.89:v?3.36:4.23;return d(w.key==="skewer"?w.target.x:z.x+Math.sin(P)*S,w.key==="skewer"?w.target.z:z.z+Math.cos(P)*S,P,_,v,w.key==="black-noon"||w.key==="tail-scythe"),M?.094:v?.036:.06}function x(w,z){for(let M of z){if(M.technique){let P=ki(M);if(!P)continue;let S=M.actor.weapon,_=S==="scythe"||S==="dual-swords"||S==="nodachi",A=S==="bow"||S==="staff"||S==="dual-swords";d(M.x,M.z,M.actor.yaw,(h?3.5:6.4)*P,_,S==="scythe"?2:+A);continue}M.kind==="finish"&&d(M.x,M.z,M.actor.yaw,7.47,!1,!0),M.kind==="land"&&M.actor?.side==="hero"&&M.actor.trail&&d(M.x,M.z,M.actor.yaw,2.57,!0,!0)}let v=0;for(let M of n){let P=M.age;P>=1.77||(M.age+=w,c.position.set(M.x,.024+3e-4*v,M.z),c.rotation.set(0,M.angle,0),M.slash===2?c.scale.set(M.reach*.62,1,M.reach):c.scale.setScalar(M.reach),c.updateMatrix(),s.setMatrixAt(v,c.matrix),s.setColorAt(v++,y.setRGB(P,+M.slash,+M.palette)))}Ve(s,v),v=0;for(let M of r){if(M.age>1.33)continue;M.age+=w;let P=M.age;if(P<0)continue;let S=M.up/10.8,_=Math.max(0,P-S),A=(1-Math.exp(-3.4*Math.min(P,S)))/3.4+.072*(1-Math.exp(-3.1*_)),k=M.x+M.dx*A,b=M.z+M.dz*A;if(k*k+b*b>a*a)continue;let j=_?Math.max(0,_*(M.up*.32-10.8*_)):P*(M.up-10.8*P),F=M.size*(1-T((_-.16)/.31));if(!F)continue;c.position.set(k,j+F*.34,b);let I=M.spin*(P-_+.39*Math.min(.22,_));c.rotation.set(I,M.spin+I*.53,I*.73),c.scale.set(F,F*M.shape,F*.81),c.updateMatrix(),i.setMatrixAt(v,c.matrix),i.setColorAt(v++,y.setHex(M.tone))}Ve(i,v)}function f(){for(let w of[n,r])for(let z of w)z.age=10;Ve(s,0),Ve(i,0)}return{impact:m,gouge:l,strike:d,update:x,reset:f}}var Hs=new Set(["gold-claw","hunt-swipe"]),Gs=new Set(["headlong","cutoff","hunt-rush"]);function Ns(t,e,o,a){let s=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,i={x:0,y:0,z:0},r,n,p,c,y,h,u;function g(){r=null,p=n=0}function l(x,f){return!f.profile||!x||!t.paws?!1:x===r?!0:(g(),c=Va.has(x.key)&&x.key!=="burrow",y=Hs.has(x.key),h=Gs.has(x.key),!c&&!y&&!h&&x.key!=="furrows"?!1:(r=x,u=!0,p=3,n=y?.55:h?.46:.16,!0))}function d(){let{tip:x,velocity:f}=t.slash(),w=a(x.x,x.z);if(w===null||x.y>w+.066){u||(p=0);return}if(u){u=!1,i.x=x.x,i.y=w,i.z=x.z;let P=r.hunting?.31:.68;if(t.scatter(i,f.x,f.z,P*(s?.45:1),!0),!r.hunting){let S=Math.atan2(f.x,f.z);if(o.paw(r,i,S,P,!1),!s)return .032}return}let z=x.x-i.x,v=x.z-i.z,M=Math.hypot(z,v);if(!(M<.078)){if(M>.81){p=0;return}i.x=x.x,i.z=x.z,t.scrape(i,z,v,M,.92,!0),s||t.scatter(i,z,v,.29,!0)}}function m(x,f){if(!p)return 0;let{paws:w}=t,{boss:z,battle:v}=f;if(v.freeze||(n-=x),!w||n<=0||f.phase!=="fight"||z.motion==="countered"||f.attack&&f.attack!==r)return g(),0;if(y)return d()??0;let M=0;for(let P=0;P<2;P++){let S=1<<P,_=w[P];if(!(S&p)||!_.planted||h&&_.plantAge>.07)continue;p&=~S;let{sole:A,side:k,drop:b}=_,j=c&&!r.hunting,F=(j?1:c?.77:h?.52:.8)*(.87+.13*Math.min(1,b*.16)),I=z.yaw+k*(h?.73:.44),W=F*(s?.68:1),q=r.key==="black-noon"||r.key==="compass-rose";e.gouge(A,I,W,q),h||o.paw(r,A,I,F*(u?.8:.6),u&&j&&!s);let C=Math.hypot(A.x-f.player.x,A.z-f.player.z);u&&!s&&(M=.094*F*Math.min(1,7/Math.max(1,C))),u=!1}return M}return g(),{start:l,update:m,reset:g}}function Ds(t,e){let o=new we({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),a=48,s=yt(t,"Contact shadows and scrapes",new Me(1,1).rotateX(-Math.PI/2),o,a+8);s.renderOrder=-2;let i=Array.from({length:a},()=>({life:0})),r=new et,n=new fe,p=0,c=0;function y(l,d,m,x,f,w,z,v=!1){m===null||z<.001||(r.position.set(l,m+.028,d),r.rotation.y=x,r.scale.set(f,1,w),r.updateMatrix(),s.setMatrixAt(c,r.matrix),s.setColorAt(c++,n.setRGB(z,+v,l+d)))}function h(l,d,m,x,f,w=!1){let z=i[p++%a];z.life=z.duration=.48+f*.75,z.x=l.x-d*.5,z.z=l.z-m*.5,z.y=l.y,z.yaw=Math.atan2(d,m),z.length=w?x+.18:x*1.7+.29,z.claw=w,z.force=f}function u(l){for(let d of i){if(d.life<=0)continue;let m=Math.max(0,d.life-l)/d.duration;d.life-=l,d.claw?y(d.x,d.z,d.y,d.yaw,.39,d.length,m*.9*d.force,2):y(d.x,d.z,d.y,d.yaw,.51,d.length,m*.61*d.force,!0)}Ve(s,c),c=0}function g(){for(let l of i)l.life=0;c=p=0,Ve(s,0)}return{draw:y,scrape:h,finish:u,reset:g}}function Js(){let t=qe(2382),e=Float32Array.from({length:64**2},()=>t()),o=new Uint8Array(64**2);function a(i,r){let n=Math.floor(i),p=Math.floor(r),c=(y,h)=>e[(y&63)+64*(h&63)];return Ae.lerp(Ae.lerp(c(n,p),c(n+1,p),i-n),Ae.lerp(c(n,p+1),c(n+1,p+1),i-n),r-p)}for(let i=0;i<o.length;i++){let r=(i%64+.5)/64,n=(Math.floor(i/64)+.5)/64,p=.56*a(5*r,5*n)+.3*a(13*r,13*n)+.14*a(32*r,32*n),c=Math.hypot(r-.5,n-.5)*2;o[i]=H((1-c)*(p*1.88+.19)+(p-.5)*.39)*255}let s=new ha(o,64,64,Rr);return s.generateMipmaps=!0,s.minFilter=ja,s.magFilter=fa,s.needsUpdate=!0,s}function Bs(){return new we({uniforms:{noiseField:{value:Js()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`})}function Ks(t,e,o){let a=Array.from({length:56},()=>({life:0})),s=Array.from({length:128},()=>({life:0})),i=yt(t,"Marble powder",new Me,Bs(),a.length),r=yt(t,"Marble shards",new Ht(1),new Et({flatShading:!0}),s.length),n=new et,p=new fe,c=[12886924,16307626,11175024,9729128,7231317],y=0,h=0;function u(d,m,x,f,w=!1){let z=w?1:Math.ceil(3.5*f),v=Math.ceil((w?3:12)*f),M=Math.atan2(m,x);for(let P=0;P<v+z;P++){let S=P<z,_=S?a[y++%a.length]:s[h++%s.length],A=M+(o()-.5)*(w?1.27:1.86+f*4.4),k=.09+o()*.15,b=(S?.43:.93)*(1.2+5.4*f)*(.55+.6*o());_.x=d.x+Math.sin(A)*k,_.z=d.z+Math.cos(A)*k,_.base=d.y,_.fresh=!0,_.y=d.y+(S?.056:.038),_.vx=Math.sin(A)*b,_.vz=Math.cos(A)*b,_.vy=S?.18+f*.58:(.46+f*3.45)*(.48+o()),_.angle=o()*ne,_.spin=(o()-.5)*(S?2:37),_.size=(S?.88:.059)*(.22+f)*(.54+o()*.68),_.strength=(w?.66:1)*(.24+.48*f),_.life=_.duration=.21+o()*.19+f*(S?.52:.42),_.tone=S?.81+o()*.33:c[Math.floor(o()*c.length)]}}function g(d){let m=0,x=Math.exp(-d*3.4);for(let f of a){if(f.life<=0)continue;let w=f.fresh?0:d;if(f.fresh=!1,f.life-=w,f.life<=0)continue;let z=1-f.life/f.duration;f.x+=(f.vx+.4*z)*w,f.y+=f.vy*w,f.z+=f.vz*w,f.vx*=x,f.vz*=x,f.vy*=Math.sqrt(x),f.angle+=f.spin*w;let v=f.size*(.39+1.31*Math.sqrt(z));n.position.set(f.x,f.y,f.z),n.rotation.set(0,0,f.angle),n.scale.set(v,v*.88,1),n.updateMatrix(),i.setMatrixAt(m,n.matrix),i.setColorAt(m++,p.setRGB(f.strength*(1-z)**1.7,f.tone,0))}Ve(i,m),m=0;for(let f of s){if(f.life<=0)continue;let w=f.fresh?0:d;if(f.fresh=!1,f.life-=w,f.life<=0)continue;f.x+=f.vx*w,f.z+=f.vz*w,f.y+=w*(f.vy-10.5*w),f.vy-=w*21,f.y<f.base+f.size*.3&&e.floorAt(f.x,f.z)===f.base&&(f.y=f.base+f.size*.3,f.vy=-f.vy*.32,f.vx*=.61,f.vz*=.61,f.spin*=.49),f.angle+=f.spin*w;let z=f.size*H(f.life*6);n.position.set(f.x,f.y,f.z),n.rotation.set(f.angle,f.angle*.58,f.angle*.43),n.scale.set(z,.47*z,.79*z),n.updateMatrix(),r.setMatrixAt(m,n.matrix),r.setColorAt(m++,p.setHex(f.tone))}Ve(r,m)}function l(){for(let d of a)d.life=0;for(let d of s)d.life=0;Ve(i,0),Ve(r,0),y=h=0}return{kick:u,update:g,reset:l}}var Zt=40,Di=()=>Array.from({length:Zt},()=>({p:new U})),el=`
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
  }`,tl=Re+`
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
  }`;function al(t,e){let o=new Dt,a=e*(Zt+2);function s(d,m){let x=new mo(new Float32Array(a*2*m),m);return x.setUsage(ct),o.setAttribute(d,x),x}let i=s("position",3),r=s("line",3),n=s("edge",4),p=[];for(let d=0;d<a-1;d++){let m=d*2;p.push(m,m+1,m+2,m+1,m+3,m+2)}o.setIndex(p);let c=new we({uniforms:{seconds:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,side:Ie,vertexShader:el,fragmentShader:tl});c.forceSinglePass=!0;let y=new ve(o,c);y.name="Claw and tail trails",y.frustumCulled=!1,y.visible=!1,y.renderOrder=5,t.add(y);let h=new U,u=0;function g(d,m,x,f){if(m<2)return;let w=x+(f+1)*.023;for(let z=-1;z<=m;z++){let v=Math.max(0,Math.min(z,m-1)),{p:M,width:P,u:S,light:_}=d[v];h.subVectors(d[Math.min(v+1,m-1)].p,d[Math.max(0,v-1)].p);let A=z===v?Math.max(1e-4,P):0;for(let k=0;k<2;k++)i.setXYZ(u,M.x,M.y,M.z),r.setXYZ(u,h.x,h.y,h.z),n.setXYZW(u++,k?A:-A,S,_,w)}}function l(d){c.uniforms.seconds.value+=d,y.visible=u>0,y.visible&&(o.setDrawRange(0,(u/2-1)*6),i.needsUpdate=r.needsUpdate=n.needsUpdate=!0),u=0}return{write:g,finish:l}}var po={span:3.29,fall:.99,curl:.69,bow:2.38,width:.55,throw:1.28},ho={span:2.57,fall:.86,curl:.49,bow:1.85,width:.41,throw:.62,impact:.136},ol={span:.83,fall:1.43,curl:.36,bow:.91,width:.4,throw:.83,impact:-.042},Mo={span:.42,fall:1.23,curl:.31,bow:1.07,width:.37,throw:1.38},Aa={span:-.68,fall:-1.09,curl:.16,bow:-.61,width:.41,throw:-1.25,impact:.05},Ot={span:1.31,fall:-1.76,curl:-.15,bow:1.12,width:.54,throw:1.28},la={span:.47,fall:.96,curl:0,bow:.83,width:.32,throw:.56},ko=new Map([["gold-claw",po],["hunt-swipe",ho],["vice",la],["hunt-bite",la],["horn-hook",Ot],["furrows",Mo],["mule-kick",Aa]]);for(let t of["pounce","bank-shot","overrun","compass-rose","black-noon","the-long-jump","hunt-pounce"])ko.set(t,ol);for(let t of["stone-skip","fault-line","thunderhead","falling-leaf","black-marble","black-rain","sunspots","glass-house","pinwheel"])ko.set(t,Mo);function il(t){let e=Di(),o=new U,a=[new U,new U],s,i,r,n,p,c;function y(l,d,m){let x=l.elapsed-l.wind,f=ko.get(l.key);if(!f)return;let w=x-(f.impact??0);if(!(w<-.218||w>.39)&&(l!==s&&(s=l,i=f,n=m===1&&f!==Ot?-1:1,c=!1),p=w,!c))if(c=p>=0,r=d.root.rotation.y,o.copy(d.root.position),f===la)a[0].set(0,.36,0).applyMatrix4(d.jaw.matrixWorld);else if(f===Ot)a[0].set(0,.62,-.37).applyMatrix4(d.head.matrixWorld);else for(let z=0;z<2;z++){let v=d.paws[(f===Aa?2:0)+z];a[z].set(0,.345,-.018).applyMatrix4(v.toes[1].matrixWorld)}}function h(l,d,m,x){let{span:f,fall:w,curl:z,bow:v,width:M}=i,P=i===po||i===ho,S=i===la,_=p-Math.abs(m)*.023,A=T((_+.211)/.254),k=T((_-.035)/.32);if(A<.003||k>=1)return;let b=1-(1-H((_+.045)/.41))**2,j=Math.cos(r),F=Math.sin(r),I=(l.x-o.x)*j-(l.z-o.z)*F,W=0,q=Math.max(.72,l.y);P?(W=H(-d*I/f,-.6,.6),q=Math.max(.82,l.y+w*W-z*W*W)):i===Aa||i===Ot?(W=-.4,q=l.y-.16):S||(W=H((1.09-l.y)/w,-.59,.76),q=l.y+w*W);let C=(m===0?1:.64)*T(A/.28),V=P?.414:.32,R=i.throw*b;for(let $=0;$<Zt;$++){let O=e[$],Z=$/(Zt-1),Y=ie(.035*Math.abs(m)+k*.79,A,Z),E=Y*2-1,J=V*m*(.7+.54*Math.sin(Math.PI*Y)),D=-f*(E-W)*d,N=q-w*E+z*E*E,L=v*(W*W-E*E)+R*(1-.65*E*E);P?(N+=J+.16*b,L+=.51*J,D-=.54*b*d):S?(D+=d*.4,N=q+(m===0?.91:-.65)*(.68-E),L+=.31):(D+=d*(J+.29*b),L+=(i===Aa?-.88:.61)*(E-W)+.23*J),O.p.set(l.x+j*D+F*L,Math.max(.045,N),l.z-F*D+j*L);let ee=Math.sin(Math.PI*Z);O.u=Y,O.width=M*C*Math.sqrt(ee)*(.77+.55*Z)*(1-.46*k),O.light=(1-k)*Math.min(1,A*4)*Math.min(1,ee*5.2)}t.write(e,Zt,2,x)}function u(l,d,m,x){if(s&&(p+=l),d&&y(d,m,x),!!s){if(p>.39||s!==d&&p+(i.impact??0)<-.075)return g();if(i===ho||i===po){let f=a[n===1?0:1];h(f,n,-1,1),h(f,n,1,2),h(f,n,0,3)}else if(i===Ot||i===Mo&&s.key!=="furrows"){let f=a[i===Ot||n===1?0:1];h(f,n,1,4),h(f,n,0,5)}else for(let f=0;f<2;f++){let w=a[i===la?0:f];h(w,f?-1:1,1,6+f),h(w,f?-1:1,0,8+f)}}}function g(){s=null}return{update:u,reset:g}}var rl=new Set(["pounce","hunt-pounce","bank-shot","black-noon","the-long-jump"]),di=8,hi=10,nl=4,fi=()=>({data:Di().map(t=>({...t,anchor:new U})),length:0});function ui(t,e,o,a,s){let{data:i,length:r}=t;if(r&&e.distanceToSquared(i[0].anchor)<15e-6)return;(r<2||i[1].age-i[0].age>=.016)&&(i.unshift(i.pop()),t.length=Math.min(r+1,Zt));let n=i[0];n.anchor.copy(e),n.age=0,n.power=o,n.yaw=a,n.life=s}function mi(t,e){let{data:o}=t;for(let a=0;a<t.length;a++)o[a].age+=e;for(;t.length&&o[t.length-1].age>=o[t.length-1].life;)t.length--}function sl(t){let e=al(t,di+hi+nl),o=il(e),a=Array.from({length:di},fi),s=Array.from({length:hi},fi),i=new U,r=0;function n(u,g,l,d,m=!1){let x=a[u];i.set(0,l,-.018).applyMatrix4(g.matrixWorld),i.y=Math.max(i.y,.055),ui(x,i,d,0,m?.27:.176),x.tail=m}function p(u,g,l,d){for(let m of a)mi(m,u);if(g){let{key:m,wind:x,elapsed:f}=g,w=f-x,z=f/x;m==="tail-scythe"&&z>.7&&w<=.15&&n(0,l.tail,.326,1,!0);let v=(m==="gold-claw"||m==="hunt-swipe")&&z>.7&&w<(g.hunting?.22:.11),M=m==="furrows"&&z>.68&&w<.6,P=m==="mule-kick"&&z>.72&&w<.08,S=rl.has(m)&&w>-.34&&w<.042;if(v||M||P||S){let _=(v?1:.76)*H((z-.68)*6.5);for(let A=0;A<(v?1:2);A++){let k=l.paws[A+(P?2:v?d:0)];for(let b=0;b<4;b++)n(A*4+b,k.toes[b],P?.318:.347,_)}}}for(let m=0;m<a.length;m++){let{data:x,length:f,tail:w}=a[m];for(let z=0;z<f;z++){let v=x[z];v.p.copy(v.anchor),v.u=v.age/v.life,v.light=v.power*(1-v.u)*H((f-z-1)/1.8),v.width=(w?.47:.078)*v.light}e.write(x,f,w?2:0,m)}}function c(u,g,l,d){let m=d?.flight,x=d?.key==="headlong"||d?.key==="hunt-rush"||d?.key==="cutoff",f=Math.max(T((l-2.4)/5.7),m?.89:0,x?.69*T((l-.8)/3):0);for(let w=0;w<s.length;w++){let z=s[w];mi(z,u);let v=g.mane[w],M=v?null:g.paws[w-g.mane.length],P=w%2?-1:1,S=M?M.ankle:v(),_=Math.floor(w/2);if(f>.035&&S){z.bone!==S&&(z.length=0,z.bone=S);let b=M?T((M.point.y-.035)/.37):1,j=f*(M?.17+.83*b:1);i.setFromMatrixPosition(S.matrixWorld);let F=M?.18+.1*f:.37+f*.21-.052*_+.028*P;ui(z,i,j,g.root.rotation.y,Math.min(F,9/Math.max(1,l)))}let{data:A,length:k}=z;for(let b=0;b<k;b++){let j=A[b],F=H(j.age/j.life);j.u=F;let I=F*(6.7+.81*_)-r*8.6+1.99*w,W=F*j.power*(M?.67:1.32),q=P*W*(.61+.34*Math.sin(I)),C=-W*(.73+.13*_),V=W*(.32+.31*Math.cos(I*1.39)+.14*Math.sin(2.3*I)),R=Math.cos(j.yaw),$=Math.sin(j.yaw);j.p.set(j.anchor.x+R*q+$*C,Math.max(.065,j.anchor.y+V),j.anchor.z-$*q+R*C);let O=H((k-b-1)/3),Z=.86+.14*Math.sin(I*1.7);j.light=j.power*(1-T(F))*O,j.width=(M?.16:.31-.033*_)*Z*Math.sqrt(j.light)*(.67+.6*Math.sin(Math.PI*F))}e.write(A,k,1,w)}}function y(u,g,l,d,m){if(g.hunt&&!g.integrated)return h();r+=u,c(u,l,m,g.attack),o.update(u,g.attack,l,d),p(u,g.attack,l,d),e.finish(u)}function h(){for(let u of a)u.length=0;for(let u of s)u.length=0,u.bone=null;o.reset(),e.finish(0)}return{update:y,reset:h}}var gi=Ae.smoothstep;function ll(t,e){let o,a,s,i,r,n,p;function c(){o=a=r=!1,i=s=n=p=0}function y(g,l,d){let{boss:m,battle:x,attack:f,phase:w}=g,z=m.gait?.turning??0;if(a=x?.freeze>0,o=w==="fight"&&l>0&&m.y<.1&&!m.gait?.airborne&&!f?.flight&&!a,!o)return;p=Math.max(0,p-l);let v=Math.abs(z);if(s=Math.max(gi(v,1.75,2.79),gi(v*d,3.8,6.45)),s<.12){n+=l,n>.125&&(i=0);return}n=0;let M=-Math.sign(z);i!==M&&(i=M,r=!1)}function h(g,l,d,m){if(!o||!l.front)return!1;let{boss:x}=g,{reaction:f,yaw:w}=x,z,v,M;if(f){let{age:_,serial:A,broken:k,side:b,front:j}=f;if(l.braced===f||!k&&(f.power<.56||f.support<.35))return!1;let F=Math.abs(b)<.18?A%2?1:-1:Math.sign(b),I=l.side===-F;if(!k&&!I)return!1;let W=k&&I,q=W?.278:.168;if(_<q)return d&&_>q-.05;if(_>q+.105)return!1;l.braced=f,z=(.38+.36*f.power)*(W?1.14:k?.64:.91),v=w+Math.atan2(b,j)+Math.PI,(!k||W)&&(M="brace")}else{if(r||p||s<.29||l.side!==i||!d&&m<.43)return!1;r=!0,z=.26+.27*s,v=w+i*Math.PI*.5,M="scuff"}let{sole:P,drag:S}=l;return e.kick(P,Math.sin(v),Math.cos(v),z),S.copy(P),l.dragTime=.143,l.dragForce=z,M&&(!p||M==="brace")&&(g.emit(M,P,.53+.64*z),p=M==="brace"?.37:.26),!0}function u(g,l,d){if(g.dragTime<=0||a)return;if(!o||!d){g.dragTime=0;return}g.dragTime-=l;let{drag:m,sole:x,dragForce:f}=g,w=x.x-m.x,z=x.z-m.z,v=Math.hypot(w,z);v<.055||v>.52||(t.scrape(x,w,z,v,f,!0),g.dragTime>.06&&v>.095&&e.kick(x,w,z,f*.52,!0),m.copy(x))}return c(),{update:y,brace:h,scrape:u,reset:c}}var Se=()=>new U,Xe=Ae.smoothstep;function cl(t){let e=p=>t.getObjectByName(p),o=["FL","FR","HL","HR"].map((p,c)=>({ankle:e("Paw_"+p),toes:[1,2,3,4].map(y=>e("Toe"+y+"_"+p)),front:c<2,side:c%2?-1:1,drag:Se(),dragTime:0,dragForce:0,braced:null,point:Se(),last:Se(),sole:Se(),planted:!1,airborne:!1,skid:0,swing:0,descent:0,plantAge:0,braking:0})),a=e("Chest"),s=e("Jaw")??a,i=e("Head")??a;function r(p,c){let y=e("Thread_"+p),h=e("Lock_"+p),u=e("Wave_"+c);return()=>h?.scale.x<.03?u:y}let n=[r("03","01_L"),r("04","01_R"),r("13","03_L"),r("14","03_R"),r("21","00_L"),r("22","00_R")];return{root:t,paws:o,tail:e("Tail_17"),chest:a,hips:e("Pelvis"),mane:n,jaw:s,head:i,place:pl(t)}}function pl(t){let e=t.getObjectByName("Chest"),o=t.getObjectsByProperty("isSkinnedMesh",!0).filter(h=>h.visible&&["Coat","Porcelain"].includes(h.material.name)),a=[[t.getObjectByName("Head")??e,.77],[e,1.05],[t.getObjectByName("Pelvis"),.78]],s=Se(),i=Se(),r=Se(),n=Se(),p=Se();function c(h,u,g){u.chest?n.copy(u.chest):n.set(u.x,u.y+1.3,u.z);let l=1/0,d;for(let[M,P]of a){s.setFromMatrixPosition(M.matrixWorld),i.subVectors(n,s);let S=i.length();S-P>=l||(d=M,l=S-P,r.copy(s).addScaledVector(i.normalize(),Math.min(P,S*.85)))}let m={...h,x:r.x,y:r.y,z:r.z,joint:d};if(!g||!h.impact||!o.length)return m;let{side:x,overhead:f}=h.impact,w=u.displayYaw??u.yaw,z=h.kind==="bolt"||f?0:(x??0)*.145;s.copy(r),s.x+=Math.cos(w)*z,s.z-=Math.sin(w)*z,s.y+=f?.3:Math.max(-.25,Math.min(.25,(h.y-s.y)*.54));let v=1.21;for(let M of o){let P=M.geometry.attributes.position.count,S=Math.ceil(P/(M.material.name==="Coat"?256:64));for(let _=0;_<P;_+=S){M.getVertexPosition(_,p).applyMatrix4(M.matrixWorld);let A=p.distanceToSquared(s);A>=v||(v=A,m.coat=M,m.vertex=_,m.x=p.x,m.y=p.y,m.z=p.z)}}return m}let y=[];return function(h,u){let{boss:g,player:l,battle:d}=h;g.chest?.setFromMatrixPosition(e.matrixWorld),y.length=0;for(let m of d.events)if(!(h.hunt&&m.actor===g&&m.kind==="death"))if(m.kind==="parry"&&g.motion==="countered"&&u&&Math.hypot(u.tip.x-l.x,u.tip.z-l.z)<1.6)y.push({...m,x:u.tip.x,y:u.tip.y,z:u.tip.z});else if((m.kind==="hit"||m.kind==="heavy"||m.kind==="bolt"||m.kind==="cut"||m.kind==="finish")&&(m.actor===l||m.actor?.side==="hero")&&Math.hypot(m.x-g.x,m.z-g.z)<.61)y.push(c(m,m.actor,h.profile));else if(m.kind==="hurt"||m.kind==="parry"){l.chest?s.copy(l.chest):s.set(l.x,l.y+1.18,l.z);let x=m.kind==="parry"?.49:.15;y.push({...m,x:s.x+Math.sin(l.yaw)*x,y:s.y,z:s.z+Math.cos(l.yaw)*x})}else y.push(m);return y}}function dl(t,e,o){let{floorAt:a}=e,s=Ds(t,e),i=Ks(t,e,o),r=ll(s,i),n=sl(t),p=Se(),c=Se(),y=Se(),h=Se(),u=Se(),g=Se(),l=Se(),d=Se(),m={tip:Se(),velocity:Se()},x,f=!1,w=!1,z=0;function v(F,I,W,q,C,V){let R=a(F.x,F.z);if(R===null)return;let $=Math.max(0,F.y-R-V),O=1+$*.19;s.draw(F.x,F.z,R,I,W*O,q*O,C/(1+$*$*1.45))}function M(F,I){if(!I)return v(F,F.yaw,1.88,1.48,.69,0);let{point:W,age:q,release:C,land:V}=I,R=Xe(q,C,V-.1),$=I.phase==="ground"?(1-Xe(W.y,.4,1.17))*(1-I.getUp):R,O=F.yaw+He(F.yaw,I.yaw+Math.PI)*$,Z=Xe(q,0,.16)*(1-R),Y=1.18-.85*$-.43*Z;v(W,O,1.88-.22*$,1.48+1.41*$,.69+.16*$,Y)}function P(F,I,W,q,C,V){let{front:R,sole:$}=F,O=Xe(W,1,10),Z=Xe(q,.7,7.7),Y=(R?1:.8)*(.18+.42*O+.28*Z+.21*V),E=C?(R?.55:.32)+.23*Z:Y*.22,J=R&&V>.32,D=J?1:-1;if((C||W>1.55||Z>.4)&&i.kick($,c.x*D,c.z*D,E),I.emit(C?"landing":"pad",$,C?E:Y),J){let L=.08+.22*V,ee=L/Math.max(.001,Math.hypot(c.x,c.z));s.scrape($,c.x*ee,c.z*ee,L,V*.76),i.kick($,c.x,c.z,.4*V,!0),I.emit("skid",$,V)}if(!C)return 0;F.braking=.22;let N=Math.hypot($.x-I.player.x,$.z-I.player.z);return(R?.072:.026)*E*(1-Xe(N,4,19))}function S(F,I,W,q,C){let{front:V,toes:R,ankle:$,last:O,sole:Z}=F;u.set(0,.054,V?.15:.14).applyMatrix4($.matrixWorld),g.set(0,.18,.065).applyMatrix4(R[1].matrixWorld),l.set(0,.18,.065).applyMatrix4(R[2].matrixWorld),g.lerp(l,.5);let Y=F.point.lerpVectors(u,g,.46);Y.y=Math.min(u.y,g.y);let E=a(Y.x,Y.z),J=E===null?1/0:Y.y-E,D=J<(F.planted?.097:.041)&&J>-.36,N=Math.atan2(g.x-u.x,g.z-u.z),L=Math.max(0,J),ee=(V?1:.91)+L*.65;J>-.36&&L<.56&&s.draw(Y.x,Y.z,E,N,ee,ee*1.44,.79/(1+51*L*L));let oe=Y.x-O.x,ae=Y.z-O.z,X=Math.hypot(oe,ae),Q=X/Math.max(.001,W),te=(O.y-Y.y)/Math.max(.001,W),G=D&&!F.planted,K=I.hunt&&I.phase!=="entry",B=K&&G&&F.airborne;!f||D?F.airborne=!1:K&&I.boss.y>.14&&(F.airborne=!0);let se=f?F.swing:0,re=f?Math.max(0,te,F.descent*Math.exp(-W*8)):0,ce=0;if(F.plantAge+=W,F.braking=Math.max(0,F.braking-W),D&&Z.set(Y.x,E,Y.z),G&&(F.drop=re),f&&W>0&&X<3&&I.boss.y>-.32){let Ue=K?Xe(-I.hunt.accel,2.1,6.9)*Xe(q,1.6,5.5):0,ze=G&&F.plantAge>.092;if(D&&!B&&r.brace(I,F,ze,Q))F.plantAge=0;else if(K&&(B||ze&&(se>.09||q>1.6)))F.plantAge=0,ce=P(F,I,q,re,B,Ue);else if(!K&&ze&&(re>.67||q>1.6||se>.87)){F.plantAge=0;let _e=se>=.87&&!C,Ge=_e?(V?.74:.46)+.26*Xe(re,1,13):.075+.087*Xe(q,1.4,9.7)+.095*Xe(re,1,6);i.kick(Z,q>1?-c.x:-oe,q>1?-c.z:-ae,Ge),_e&&(F.braking=.29,ce=(V?.059:.026)*Ge)}let ue=I.attack?.key==="furrows"&&V&&I.attack.live,me=F.braking>0||(K?Ue>.3:!C&&q>2&&I.attack?.live),ye=D&&F.planted&&F.dragTime<=0&&(me&&Q>2.7||ue);if(r.scrape(F,W,D),ye&&X>.012){let _e=ue?.93:.22+.54*Xe(Q,3,11);s.scrape(Z,oe,ae,X,_e),F.skid+=X,F.skid>.205&&(i.kick(Z,K?oe:-oe,K?ae:-ae,_e*.56,!0),K&&I.emit("skid",Z,_e),F.skid=0)}else F.skid=0}F.planted=D;let ge=I.boss.motion==="leap"&&I.boss.motionTime>.57,Pe=E===null?ge?Y.y:0:J;return F.descent=D?0:re,F.swing=D?0:Math.max(se,Pe),O.copy(Y),ce}function _(F,I){let W=I?.key==="tail-scythe"&&I.elapsed>I.wind*.6,q=y.set(0,.326,0).applyMatrix4(x.tail.matrixWorld),C=q.x-h.x,V=q.z-h.z,R=Math.hypot(C,V);W&&w&&q.y<.21&&R<2.8&&R>F*1.8&&(d.set(q.x,0,q.z),s.scrape(d,C,V,R,.57),z+=R,z>.53&&(i.kick(d,-C,-V,.27,!0),z=0)),h.copy(q),w=W}function A(F,I,W){let{player:q,boss:C,attack:V}=I;M(q,I.grab);let R=0;if(W?.root){x?.root!==W.root&&(x=cl(W.root),f=!1);let $=W.root.position;c.subVectors($,p);let O=Math.hypot(c.x,c.z)/Math.max(F,.001);c.lengthSq()>14&&(f=!1),f?r.update(I,F,O):r.reset();let Z=V?.running||C.motion==="run"||C.motion==="walk"||C.motion==="lock07";d.setFromMatrixPosition(x.chest.matrixWorld),v(d,C.yaw,3.5,4.38,.44,1.52),d.setFromMatrixPosition(x.hips.matrixWorld),v(d,C.yaw,2.53,3.34,.35,1.55);for(let E of x.paws)R=Math.max(R,S(E,I,F,O,Z));let Y=(V??I.hunt?.last)?.side===-1?1:0;d.set(0,.345,-.018).applyMatrix4(x.paws[Y].toes[1].matrixWorld),d.y=Math.max(d.y,.055),f&&F>0&&d.distanceToSquared(m.tip)>1e-6?m.velocity.subVectors(d,m.tip).normalize():f||m.velocity.set(0,0,0),m.tip.copy(d),f||n.reset(),n.update(F,I,x,Y,f?O:0),_(F,V),p.copy($),f=!0}else f&&n.reset(),f=!1,v(C,C.yaw,4.8,7,.62,0);return s.finish(F),i.update(F),R}function k(){return f?m:null}function b(F){return f?x.place(F,m):F.battle.events}function j(){r.reset(),n.reset(),s.reset(),i.reset(),f=w=!1,x=null,z=0}return{update:A,slash:k,events:b,reset:j,scatter:i.kick,scrape:s.scrape,get paws(){return f?x.paws:null}}}var hl=`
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
  }`,fl=Re+`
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
  }`;function ul(t,e,o){let a=o?14:54,s=new Bt,i=new Me(2,2);s.setIndex(i.index),s.setAttribute("position",i.attributes.position);let r=["center","birth","strike","pigment"].map(g=>{let l=new ga(new Float32Array(e*4),4,!1,a);return s.setAttribute(g,l.setUsage(ct)),l}),[n,p,c,y]=r,h=new we({defines:{COUNT:a+".0"},vertexShader:hl,fragmentShader:fl,transparent:!0,depthWrite:!1,toneMapped:!1,blending:zt}),u=new ve(s,h);return u.frustumCulled=!1,u.visible=!1,u.name="Contact flares",u.renderOrder=9,t.add(u),g=>{let l=0;for(let{at:d,start:m,dir:x,seed:f,age:w,profile:z}of g)w>.63||(n.setXYZW(l,d.x,d.y,d.z,w),p.setXYZW(l,m.x,m.y,m.z,f),c.setXYZW(l,x.x,x.y,x.z,z.size*(o?.66:1)),y.setXYZW(l++,...z.tint,z.kind));if(s.instanceCount=l*a,u.visible=l>0,l)for(let d of r)d.needsUpdate=!0}}var ia=[1,.37,.031],ml=[1,.09,.025],Na=[.046,.67,1],Ce={hit:{kind:0,tint:ia,size:.76,shake:.009,ripple:.12},heavy:{kind:0,tint:ia,size:1.31,shake:.048,ripple:.53},hurt:{kind:1,tint:ml,size:1.19,shake:.062,ripple:.51},guard:{kind:2,tint:Na,size:1.28,shake:.061,ripple:.58},counter:{kind:3,tint:[.98,.73,.18],size:1.54,shake:.076,ripple:.73},bolt:{kind:4,tint:Na,size:.53,shake:.003,ripple:0},graze:{kind:5,tint:ia,size:.46,shake:.006,ripple:.055},strike:{kind:5,tint:ia,size:.79,shake:.017,ripple:.17},break:{kind:5,tint:ia,size:1.16,shake:.039,ripple:.36},finish:{kind:5,tint:[1,.6,.105],size:1.54,shake:.06,ripple:.66},volley:{kind:4,tint:Na,size:.88,shake:.014,ripple:.18}},Da=12;function gl(t,e,o){let{kind:a}=t;if(a==="hurt")return Ce.hurt;if(a==="parry")return Ce.guard;if(e.profile&&t.joint&&t.impact?.weight>0){let{weight:s,armored:i}=t.impact;return a==="finish"?Ce.finish:a==="bolt"&&!t.finisher&&s<.55?Ce.bolt:a==="cut"||i||s<.52?Ce.graze:s>=.75||a==="heavy"?Ce.break:Ce.strike}if(!(t.technique||t.impact===null)&&!(a!=="hit"&&a!=="heavy"&&a!=="bolt"&&a!=="cut")&&!(t.actor!==e.player&&t.actor?.side!=="hero"))return o||e.battle.attack?.id==="counter"||t.skill==="counter"?Ce.counter:a==="bolt"?t.finisher?Ce.volley:Ce.bolt:a==="heavy"?Ce.heavy:Ce.hit}function yl(){return{start:new U,at:new U,local:new U,dir:new U,age:1}}function vl(t,e){let o=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,a=Array.from({length:Da},yl),s=ul(t,Da,o),i={center:new U,age:1,strength:0},r=new Le,n=new U,p=new U,c=0,y=!1,h;function u(){for(let d of a)d.age=1,d.joint=d.marker=d.surface=null;h=null,c=0,i.age=1,i.strength=0,y=!1,s(a)}function g(d,m,x,f){let w=a[c%Da];w.seed=++c*1.97,w.age=0,w.profile=m;let z=m===Ce.hurt||m===Ce.guard,v=z?x.boss:d.actor??x.player;if(w.start.set(d.x,d.y,d.z),w.at.copy(w.start),w.surface=d.coat,w.vertex=d.vertex,w.joint=w.surface?null:d.joint,w.marker=z?x.player.chest:null,w.joint?w.local.copy(w.at).applyMatrix4(r.copy(w.joint.matrixWorld).invert()):w.marker&&w.local.subVectors(w.at,w.marker),v.chest?w.dir.subVectors(w.start,v.chest):w.dir.set(d.x-v.x,d.y-v.y-1.25,d.z-v.z),w.dir.normalize(),m.kind===5){let M=v.displayYaw??v.yaw,P=d.impact.side??1;w.dir.multiplyScalar(-.66),w.dir.x+=Math.cos(M)*P*.72,w.dir.z-=Math.sin(M)*P*.72,w.dir.y=d.impact.overhead?-.32:.41,d.kind!=="bolt"&&p.lengthSq()>.01&&w.dir.addScaledVector(p,.22)}else z&&f&&w.at.distanceToSquared(f.tip)<2.8&&f.velocity.lengthSq()>.1?w.dir.lerp(f.velocity,.76):!z&&m.kind!==4&&p.lengthSq()>.01&&w.dir.lerp(p,.78);return w.dir.lengthSq()<.01&&w.dir.set(Math.sin(v.yaw),.1,Math.cos(v.yaw)),w.dir.normalize(),(i.age>.14||i.strength<=m.ripple)&&(h=w,i.age=0,i.strength=m.ripple),m.shake}function l(d,m,x,f,w){i.age+=d;for(let P of a)P.age>.63||(P.age+=d,P.surface?P.surface.getVertexPosition(P.vertex,P.at).applyMatrix4(P.surface.matrixWorld):P.joint?P.at.copy(P.local).applyMatrix4(P.joint.matrixWorld):P.marker&&P.at.addVectors(P.local,P.marker));let{player:z}=m;p.setScalar(0),z.tip&&(y&&n.distanceToSquared(z.tip)<16&&p.subVectors(z.tip,n).normalize(),n.copy(z.tip)),y=!!z.tip;let v=0,M=!1;if(m.phase!=="entry"){for(let P of x){let S=gl(P,m,w);!S||!Number.isFinite(P.x+P.y+P.z)||(v=Math.max(v,g(P,S,m,f)),M=!0)}if(w&&!M){let P=w.chest??{x:w.x,y:(w.y??0)+1.25,z:w.z};v=g(P,Ce.counter,m,f)}}if(h&&i.center.copy(h.at),!o)for(let P of a){if(P.age>.17)continue;let S=(P.profile.kind===5?6.5:11)*P.profile.size**2*Math.exp(-16*P.age);S<=e.intensity||(e.intensity=S,e.color.setRGB(...P.profile.tint),e.position.copy(P.at).addScaledVector(P.dir,-.26))}return s(a),o?0:v}return{update:l,reset:u,impulse:i}}var yi={clamp:{color:16763510,spark:17,speed:6,spread:ne,lift:3.2,light:6,ripple:.49},wrench:{color:16773069,spark:8,speed:8,spread:1.23,lift:2.6},fling:{color:16768671,spark:20,speed:12,spread:1.64,lift:4.8,light:4,ripple:.32},slam:{color:16754760,spark:43,speed:17,spread:ne,lift:6.8,light:19,ripple:1.28},bounce:{color:16760174,spark:12,speed:8,spread:3.6,lift:3.7,light:4}},wl={color:16772309,spark:2,speed:2.9,spread:2.8,lift:1.3},xl={color:16760424,spark:4,speed:5.2,spread:2.5,lift:2.2};function bl({floorAt:t},e,o,a,s){let i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,r=qe(87341),n=[],p={age:1,center:new U,strength:0},c=new U,y=new U,h,u;function g(w,z,v){Object.hasOwn(yi,w)&&n.push({name:w,x:z.x,y:z.y??0,z:z.z,weight:H(v,.5,1.4)})}function l(w,z,v,M){let P=Math.round(z.spark*M*(i?.35:1)),S=t(w.x,w.z);for(let _=0;_<P;_++){let A=s(),k=v+(r()-.5)*z.spread,b=z.speed*M*(.35+r()*.65),j=.04+.21*r();A.x=w.x+Math.sin(k)*j,A.z=w.z+Math.cos(k)*j,A.y=w.y+.049+.094*r(),A.dx=b*Math.sin(k),A.dz=b*Math.cos(k),A.dy=z.lift*(.17+r()*.83),A.floor=S,A.fresh=!0,A.life=A.duration=.097+r()*(.082+.016*z.speed),A.hue=_%5?z.color:16774607,A.size=(.006+r()*.009)*M}}function d(w,{boss:z,grab:v}){let{x:M,y:P,z:S,name:_,weight:A}=w,k=yi[_],b=v?.yaw??z.yaw,j=Math.sign(v?.shake)||v?.side||1,F=_==="wrench"?z.yaw+j*ne*.25:b;if(l(w,k,F,A),k.ripple&&(p.age=0,p.strength=k.ripple*A,p.center.set(M,P+.18,S)),k.light&&!i&&a.intensity<k.light*A&&(a.position.set(M,P+.42,S),a.color.setHex(k.color),a.intensity=k.light*A),_==="slam"){o.strike(M,S,b,3.86*A,!1,!1);for(let I of[-1,1]){let W=Math.sin(b+I*1.18),q=Math.cos(b+I*1.18);y.set(M+.46*W,P,S+.46*q),e.scatter(y,W,q,.79*A)}}else _==="bounce"&&e.scatter(w,Math.sin(b),Math.cos(b),.64*A)}function m(w){if(!w||w.phase==="hold"){h=null;return}let{point:z,age:v,land:M}=w,P=w.phase==="ground";if(h!==w||u!==w.phase||P&&z.y>.64){h=w,u=w.phase,c.copy(z);return}let S=P?.21:.54,_=c.distanceTo(z);if(_>4){c.copy(z);return}let A=Math.atan2(z.x-c.x,z.z-c.z),k=Math.sin(A)*S,b=Math.cos(A)*S;for(let j=_;j>=S;j-=S)if(c.lerp(z,S/j),P){let F=H(1-(v-M)/.67),I=t(c.x,c.z);if(I===null||F<.15)continue;y.set(c.x,I,c.z),e.scrape(y,k,b,S,F),e.scatter(y,-k,-b,.54*F,!0),l(y,xl,A+Math.PI,F)}else l(c,wl,A+Math.PI,.8)}function x(w,z){p.age+=w;for(let v of n)d(v,z);n.length=0,m(z.grab)}function f(){h=null,n.length=0,p.age=1,p.strength=0}return{burst:g,update:x,reset:f,impulse:p}}var vi={evade:{color:7722495,sparks:8,power:.53,shake:0},win:{color:16774607,sparks:72,power:2.4,shake:.083},swipe:{color:16758857,sparks:10,power:.78,shake:.013},flood:{color:16757042,sparks:46,power:2.1,shake:.059}},Ml=new Map([["hit",.014],["heavy",.038],["hurt",.063],["parry",.075]]);function kl(t,e,o,a,s){let i=Math.sin(e.yaw),r=Math.cos(e.yaw);function n(l,d){let m=a?.getObjectByName(l);return m?new U().setFromMatrixPosition(m.matrixWorld):new U(e.x+i*d,0,e.z+r*d)}let p=n("Chest",1.04),c=n("Pelvis",-.95),y=new U().subVectors(p,c);y.y=0,y.lengthSq()<.04&&y.set(i,0,r),y.normalize();let h=new U;function u(l,d,m){h.set(l.x+y.z*d,0,l.z-y.x*d);let x=t(h.x,h.z);x!==null&&(h.y=x,s(h,y.z*d,-y.x*d,m))}u(p,0,1.03),u(c,0,.73);for(let l of[-1,1])u(p,l*.68,.59),u(c,l*.46,.39);let g=Math.hypot(p.x-o.x,p.z-o.z);return .088*(1-Ae.smoothstep(g,3.4,22))}function zl(t,e){let{floorAt:o}=e,a=qe(33921),s=dl(t,e,a),i=Qs(t,e,s),r=Ys(t,e),n=Ns(s,i,r,o),p=Array.from({length:136},()=>({life:0})),c=yt(t,"Impact sparks",new Ht,new gt({transparent:!0,depthWrite:!1,blending:zt,toneMapped:!1}),p.length),y=new et,h=new fe,u=new U,g=new U(0,1,0),l=new yo(16757331,0,5);t.add(l);let d=vl(t,l),m=bl(e,s,i,l,M),x=[],f,w=0,z=0,v=0;function M(){return p[z++%p.length]}function P(k,b,j,F=1){m.burst(k,b,F),k==="collapse"&&(f=b),(k==="land"||k==="counter"||Object.hasOwn(vi,k))&&x.push({name:k,point:b,attack:j})}function S({name:k,point:b,attack:j},F){if(k==="land"&&j?.caught)return;if(k==="swipe"||k==="land"?n.start(j,F)||(r.impact(j,b),w=Math.max(w,i.impact(j,b)??0)):k==="flood"&&r.impact(j,b),k==="land"){if(b===F.sun){let E=u.set(b.x,0,b.z);s.scatter(E,0,0,.86),w=Math.max(w,.047)}return}let I=k==="swipe",W=s.slash(),{color:q,sparks:C,power:V,shake:R}=vi[k],$=k==="evade"||k==="win"?.24:1.16,O=u.set(b.x,(b.y??0)+$,b.z);I&&W&&O.copy(W.tip);let Z=I&&W?Math.atan2(W.velocity.x,W.velocity.z):0,Y=o(O.x,O.z);for(let E=0;E<C;E++){let J=I?Z+(a()-.5)*1.2:a()*ne,D=(1.7+a()*5.4)*V,N=M();N.x=O.x,N.y=O.y,N.fresh=!0,N.z=O.z,N.dx=Math.sin(J)*D,N.dy=I?-a()*5:(a()*6.2-1.4)*V,N.dz=Math.cos(J)*D,N.floor=Y,N.life=N.duration=(I?.066:.14)+a()*.18*V,N.hue=q,N.size=.009+a()*.015}l.intensity<V*9&&(l.intensity=V*9,l.color.setHex(q),l.position.set(O.x,O.y+.19,O.z)),k==="flood"&&(w=Math.max(w,R)),v=Math.max(v,R)}function _(k,b,j){l.intensity*=Math.exp(-17*k);let F=f?kl(o,f,b.player,j?.root,s.scatter):0;f=null,m.update(k,b);let I=s.update(k,b,j),W=s.events(b);if(w=Math.max(I,F),v=Math.max(v*Math.exp(-14*k),w),b.hunt&&!b.integrated){d.reset(),l.intensity=0;for(let C of W)v=Math.max(v,Ml.get(C.kind)??0)}else{let C;for(let V of x)V.name==="counter"?C=V.point:S(V,b);w=Math.max(w,n.update(k,b)),v=Math.max(v,w),v=Math.max(v,d.update(k,b,W,s.slash(),C))}i.update(k,b.profile?W:b.battle.events),r.update(k,b),x.length=0;let q=0;for(let C of p){if(C.life<=0)continue;let V=C.fresh?0:k;if(C.fresh=!1,C.life-=V,C.life<=0)continue;C.x+=C.dx*V,C.z+=C.dz*V,C.y+=C.dy*V,C.dy-=V*23,C.floor!==null&&C.y<C.floor&&o(C.x,C.z)===C.floor&&(C.y=C.floor+.013,C.dy*=-.28,C.dx*=.67,C.dz*=.67);let R=H(1.8*C.life/C.duration);u.set(C.dx,C.dy,C.dz);let $=Math.min(.21,u.length()*.015);y.position.set(C.x,C.y,C.z),y.scale.set(C.size*R,R*$,C.size*R),y.quaternion.setFromUnitVectors(g,u.normalize()),y.updateMatrix(),c.setMatrixAt(q,y.matrix),c.setColorAt(q++,h.setHex(C.hue).multiplyScalar(R*1.84))}return Ve(c,q),W}function A(){s.reset(),n.reset(),m.reset(),d.reset(),i.reset(),r.reset(),x.length=0,f=null;for(let k of p)k.life=0;w=v=l.intensity=z=0,Ve(c,0)}return{burst:P,slash:s.slash,get impulse(){if(m.impulse.age<.36)return m.impulse;let k=d.impulse,b=r.impulse;return k.age<.36&&k.strength>0&&(b.age>.14||k.strength>=b.strength)?k:b},update:_,reset:A,get ground(){return w},get shake(){return v}}}var Sl=`
  varying vec3 wall;
  void main(){
    wall = (modelMatrix * vec4(position,1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(wall,1.);
  }
`,Pl=Re+`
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
`;function _l(t,{radius:e}){let o={seconds:{value:0},charge:{value:0},hero:{value:new Gt}},a=new we({uniforms:o,vertexShader:Sl,fragmentShader:Pl,transparent:!0,depthWrite:!1,blending:zt,side:Ie,forceSinglePass:!0}),s=new ve(new ma(e+.23,e+.065,1.15,224,1,!0),a);return s.name="Brass rim · heat",s.position.y=.575,t.add(s),(i,r)=>{s.visible=i.integrated&&i.phase==="fight",o.seconds.value=i.time,o.charge.value=r,o.hero.value.set(i.player.x,i.player.z)}}function Fl(t,{bridgeStart:e,radius:o},a){if(!a?.runClip)return()=>{};let s=a.root.getObjectByProperty("name","Root"),i=a.root.getObjectsByProperty("isSkinnedMesh",!0).find(l=>l.material.name==="Sable"),r=s.clone(),n=new Map;r.traverse(l=>{l.isBone?(l.matrixWorldAutoUpdate=!0,n.set(l.name,l)):l.visible=!1});let p=new Tr(i.skeleton.bones.map(l=>n.get(l.name)),i.skeleton.boneInverses),c=new Jt;c.name="Lion · returning shadow";let y=new gt({color:1576734,side:Ie});y.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed.x -= .61 * transformed.y;`)};let h=new Si(i.geometry,y);h.frustumCulled=!1,h.bind(p,i.bindMatrix),c.add(r,h),t.add(c);let u=new go(c),g=u.clipAction(a.runClip).play();return g.paused=!0,(l,d)=>{if(c.visible=d>0,!c.visible)return;let m=d*7.63,x=Math.max(1,Math.hypot(l.x,l.z-o)),f=Math.atan2(-l.x,o-l.z),w=Math.min(m/x,1),z=ie(l.z,o,w)+Math.max(m-x,0);if(c.visible=z<e,!c.visible)return;let v=.225*T(d/.18);c.position.set(ie(l.x,0,w),.052,z),c.rotation.y=f*(1-T((m-x+1.28)/2.56)),c.scale.set(v,.005,v),g.time=m/.98%1*a.runClip.duration,u.update(0)}}function Al(t,e,o){let a=Fl(t,e,o),s=new U,i,r=[-1,1].map(n=>{let p=new Jt,c=new Ca(.54,24,18,0,Math.PI);c.rotateY(n*Math.PI*.5);let y=new ve(c,new gt({color:591388,side:Ie})),h=new ve(new Lr(.54,28),new gt({color:16767610,side:Ie,toneMapped:!1}));return h.rotation.y=Math.PI*.5,p.add(y,h),t.add(p),{part:p,side:n}});return(n,p,c)=>{let y=!n.hunt&&n.phase==="victory";y||(i=void 0),y&&i!==n&&(i=n,n.sun?s.set(n.sun.x,.7,n.sun.z):s.copy(p));let h=n.endAge,u=y&&h<1.23;for(let{part:g,side:l}of r){if(g.visible=u,!u)continue;let d=T(h/.62);g.position.copy(s),g.quaternion.copy(c.quaternion),g.translateX(l*(.012+d*.94)),g.translateY(.57*d-.68*h*h),g.rotateY(-l*.82*d),g.rotateZ(l*.61*d),g.scale.setScalar(.81*(1-T((h-.42)/.81)))}a(s,y?h-.43:0)}}var wi=new Map([["vice",["Jaw"]],["hunt-bite",["Jaw"]],["horn-hook",["Head"]],["shoulder-roll",["Upper_FL","Upper_FR"]],["furrows",["Paw_FL","Paw_FR"]],["mule-kick",["Paw_HL","Paw_HR"]],["headlong",["Head"]],["hunt-rush",["Head"]],["pounce",["Paw_FL","Paw_FR"]],["hunt-pounce",["Paw_FL","Paw_FR"]],["bank-shot",["Paw_FL","Paw_FR"]],["cutoff",["Upper_FL","Upper_FR"]],["overrun",["Paw_HL","Paw_HR"]],["tail-scythe",["Tail_17"]],["sundial",["Tail_17"]],["skewer",["Tail_17"]],["stone-skip",["Tail_17"]],["fault-line",["Tail_17"]],["black-noon",["Paw_FL","Paw_FR"]],["the-long-jump",["Paw_FL","Paw_FR"]],["gutter",["Head"]],["sun-dog",["Jaw"]]]);function Wl(t,e){if(!t)return()=>{};let o=new Map,a=new Set([...wi.values()].flat());for(let i of a){let r=t.root.getObjectByName(i);if(!r)continue;let n=Array.from({length:14},()=>new U);o.set(i,{bone:r,points:n})}let s;return i=>{let r=wi.get(i?.key);if(!r)return;let n=i.active>.37?.11:.19,p=i.wind-i.elapsed,c=T(1-p/(i.key==="bank-shot"||i.key==="the-long-jump"?i.wind*.7:.51));for(let y of r){let h=o.get(y);if(!h)continue;let{points:u,bone:g}=h;if(s!==i)for(let l of u)l.t=-1/0;if(i.elapsed!==u[0].t){let l=u.pop();g.getWorldPosition(l),l.t=i.elapsed,u.unshift(l)}for(let l=1;l<u.length;l++){let d=(1-(i.elapsed-u[l].t)/n)*c;if(d<=0||!Number.isFinite(d))break;let m=(i.key==="tail-scythe"?.087:.057)*d;e(u[l-1],u[l],m,i.key==="tail-scythe"?7532031:16762233,d*.92)}}s=i}}function Il({radius:t},e,o){let a=e.track.yaw,s=H((e.elapsed-.62)/.19);if(s)for(let i=0;i<152;i++){let r=(i*.617+e.elapsed*(1+i%3))%1,n=lt(e.track,a,e.wave+Math.sin(i)*fo.width*.4,t*Math.sin(i*71.15)),p=.021*(1-r)*s;n.x**2+n.z**2>t*t||o.add(n.x,.06+.42*r,n.z,p,p*11,p,-.94,a,0,i%3?16761449:6614015,1.38)}}function jl(t,e,o){let{radius:a}=t,s=qe(34187),i=Array.from({length:108},()=>({shift:s(),phase:s(),speed:s()*7+4,width:s()*.015+.006,spin:s()*6.28})),r=[],n=[];function p(u){uo(u)||r.push(u)}let c,y,h=0;return(u,g)=>{if((g.phase!=="fight"||g.time<h)&&(n.length=0,c=void 0),h=g.time,r.length=0,u&&!u.shade&&Ei(t,u,p),r.length){let d=u.elapsed>=u.wind&&u!==c;d&&(c=u,y=g.time,n.length=0);let m=H(u.elapsed/u.wind),x=Math.round(14+94*T(m)),f=.092+.54*T((m-.34)/.64);for(let w=0;w<x;w++){let z=i[w],v=r[w%r.length],M=v.shape==="arc",P=M?2*v.outer*v.arc:v.length,S=(z.phase+u.elapsed*(1.3+z.shift))%1,_=(z.shift+u.elapsed*z.speed/Math.max(P,1.5))%1,A=z.phase*.14,k=M?v.yaw+v.arc*(2*_-1):v.yaw,b=M?lt(v,k,v.outer-A):lt(v,k,v.length*_,Math.sign(z.phase-.5)*(v.width-A));if(b.x*b.x+b.z*b.z>a*a)continue;let j=M?k+Math.PI*.5:k,F=v.active?1:f,I=4*S*(1-S),W=z.width*I,q=v.kind==="low"?12185087:w%4?16756040:16772541;e.add(b.x,.05+I*z.phase*(.043+F*.22),b.z,W,W*(3+z.speed*.68),W,1.4-.28*S,j,0,q,F*I);let C=u.key==="fault-line"&&v.shape==="strip";d&&!C&&v.active&&n.length<37&&w%2&&n.push({x:b.x,z:b.z,angle:z.spin,speed:z.speed*.26,rise:z.phase*3.64+1.34,size:z.width*4.81,hue:q})}}if(!n.length)return;let l=g.time-y;if(l>.52){n.length=0;return}for(let d of n){let m=.04+d.rise*l-10*l*l;if(m<.017)continue;let{x,z:f}=lt(d,d.angle,d.speed*l),w=d.size*(1-T(l/.5));o.add(x,m,f,w,w*.49,w*.71,l*14.36,d.angle,l*8.76,14335910),e.add(x,m+w*.52,f,w*.26,w*.7,w*.21,l*16,d.angle,0,d.hue,.87*(1-T(l/.25)))}}}function Cl(t,e,o,a,s,i){let r=jl(t,a,i),n=Wl(e,o),p=e?.root.getObjectByName("Tail_17"),c=new U,y=new U;return(h,u)=>{if(r(h,u),!h)return;n(h);let g=H(h.elapsed/h.wind);if(h.key==="tail-scythe"||h.key==="sundial"){let l=h.key==="tail-scythe",d=l?T((g-.58)/.47):g,m=h.direction+ie(-h.arc,h.arc,d),x=lt(h.origin,m,h.reach);if(l&&p?p.getWorldPosition(c):c.set(h.origin.x,.09,h.origin.z),y.set(x.x,l?.18:.09,x.z),o(c,y,l?.043:.062,l?6937855:16761449,l?d:.87),l)for(let f=0;f<52;f++){let w=(f*.618+h.elapsed*3)%1,z=lt(h.origin,m-w*.61,h.reach*(1-.17*(f*.482%1))),v=.024*(1-w);a.add(z.x,.06+.29*w,z.z,v,v*6,v,1.49,m,0,7533567,d)}}if(h.key==="black-noon"&&!h.resolved&&Il(t,h,a),h.key==="pinwheel"){let l=h.axis+h.side*1.68*h.progress;for(let d=0;d<3;d++)s.add(0,1.27,0,1.25,1.25,1.25,Math.PI/2+d*.27,l+d*2.08,0,16761449,1.14)}}}function Vl(t,e){let{radius:o}=e,a=qe(58960),s=e.leafSprite(t,a),i=new Me(1,1,2,1).rotateX(-Math.PI/2);i.attributes.position.setY(1,.11),i.attributes.position.setY(4,.058);let r=yt(t,"Lion · windblown leaves",i,new Et({map:s,alphaTest:.41,side:Ie,emissive:1180674}),384);r.receiveShadow=!0;let n=new et,p=new fe(.85,.022,.005),c=new fe(1.6,.28,.009),y=new fe(2.5,1.25,.18),h=Array.from({length:r.instanceMatrix.count},()=>({a:a(),b:a(),c:a(),spin:a()*ne,ember:p.clone().lerp(c,a()**.59),leaf:p.clone().multiplyScalar(.43+a()*.77)})),u=0;function g(f,w,z,v,M,P,S,_){let A=f.x+Math.sin(w)*z+Math.cos(w)*v,k=f.z+Math.cos(w)*z-Math.sin(w)*v;A*A+k*k>(o+1.8)**2||(n.position.set(A,M,k),n.scale.setScalar(P),n.rotation.set(S,S*2.39,S*.67),n.updateMatrix(),r.setMatrixAt(u,n.matrix),r.setColorAt(u,_),u++)}let l=h.slice(0,91);function d(f){for(let w of l){let z=((w.a+f.elapsed*(.69+.25*w.c))%1)**1.68,v=w.spin+f.elapsed*7.8,M=(1-z)*2.04;g(f.origin,f.direction,11-z*9,M*Math.sin(v+z*3.2),.15+z*1.24+w.b*.37,(.19+.17*w.b)*T((1-z)/.21)*T(z/.063),v,w.leaf)}}function m(f){for(let w of f.zones){if(w.shape!=="strip")continue;let z=Math.max(0,Math.round(w.length*4.96));for(let v=0;v<z;v++){let M=h[v],P=M.spin+f.elapsed*(4.5+M.b*2),S=w.length*M.a*.43-f.elapsed*5.7;g(w,w.yaw,w.length*M.a,(Math.sin(P)*.47+Math.cos(S)*.49)*w.width,.31+M.c*2.41+.19*Math.cos(P)+.11*Math.sin(S),(.19+M.b*.23)*T(f.winding/.37),P,uo(w)?M.leaf:M.ember)}}}function x(f){let w=T((f.winding-.93)/.07)+T(f.progress)*5.5,z=Math.min(f.elapsed,.34)+w;for(let v of h){let M=v.spin,P=(.33+.67*v.a)*10+w*(3+1.9*v.b);g(f.origin,M,P,.48*Math.sin(M+z*6),.41+v.c*2.5+.37*Math.cos(z*3.4+M),(.18+.13*v.b)*T(f.elapsed/.21)*T((1-f.progress)/.17),z*3.6+v.spin,v.leaf)}}return f=>{if(u=0,f?.key==="inhale"&&d(f),f?.key==="falling-leaf"){let w=f.objects[0];n.position.set(w.x,w.y,w.z),n.rotation.set(1.49,w.yaw,Math.cos(f.winding*ne*2)*.74,"YXZ"),n.scale.setScalar(2.21),n.updateMatrix(),r.setMatrixAt(u,n.matrix),r.setColorAt(u,y),u++}f?.key==="red-wind"&&m(f),f?.key==="last-breath"&&x(f),Ve(r,u)}}var ql=`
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
`,Rl=Re+`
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
`;function xi(t,e){let o=e?32:64,a=e?24:52,s=new Me(2,2,a),i=new Bt;i.setIndex(s.index),i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv);let[r,n,p,c]=["rootPoint","tipPoint","helix","energy"].map(m=>{let x=new ga(new Float32Array(4*o),4);return x.setUsage(ct),i.setAttribute(m,x),x}),y=new we({defines:{SEGMENT_STEP:1/a,WAKE:e},uniforms:{seconds:{value:0}},transparent:!0,side:Ie,forceSinglePass:!0,depthWrite:!1,toneMapped:!1,blending:e?Ur:zt,vertexShader:ql,fragmentShader:Rl}),h=new ve(i,y);h.name=e?"Lion · eclipse wakes":"Lion · solar filaments",h.visible=!1,h.frustumCulled=!1,h.renderOrder=e?4:6,t.add(h);let u=new fe,g=0;function l(m,x,f,w,z,v,M,P=0,S=1.47){if(g>=o||w<.006)return;let _=Math.hypot(m.x-x.x,m.y-x.y,m.z-x.z);if(_<.04)return;let A=e?0:Math.min(z*.65,_*.035);r.setXYZW(g,m.x,m.y,m.z,z),n.setXYZW(g,x.x,x.y,x.z,A),p.setXYZW(g,v,M,S*2*Math.PI,P),u.setHex(f),c.setXYZW(g,u.r,u.g,u.b,w),g++}function d(m){h.visible=g>0,i.instanceCount=g,g&&(y.uniforms.seconds.value=m,r.needsUpdate=n.needsUpdate=p.needsUpdate=c.needsUpdate=!0),g=0}return{add:l,flush:d}}function Tl(t={value:-1}){return new we({toneMapped:!1,uniforms:{seconds:{value:0},sunAge:t},vertexShader:`
      varying vec3 p;
      varying float facing;
      void main() {
        p=position;
        vec4 point=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);
        facing=dot(-normalize(point.xyz),n);
        gl_Position=projectionMatrix*point;
      }
    `,fragmentShader:Re+`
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
    `})}function bi(t){let e=new pa(1,t),o=e.getAttribute("position"),a=new U;for(let s=0;s<o.count;s++){a.fromBufferAttribute(o,s);let{x:i,y:r,z:n}=a,p=Math.sin(i*5.1+n*2.94)*Math.sin(r*4.3-n*3.81)+.37*Math.sin(i*13.3+n*8.17+r*9),c=1/Math.max(.99,Math.abs(r-.32*i)*1.24,Math.abs(.53*i+.85*n)*1.41,.96*i-.77*n,.56*r-1.22*n,-1.09*i-.84*r);a.multiplyScalar(c*(1+.12*p)),o.setXYZ(s,a.x*.93+.17*a.y,a.y+.14*a.z,a.z)}return e.computeVertexNormals(),e}function Ll(){let t=new Qe({roughness:.44,metalness:.33,flatShading:!0});return t.onBeforeCompile=e=>{let o=`varying vec3 mineral;
varying float cut;
`;e.vertexShader=o+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      mineral=position;
      cut=float(gl_InstanceID)*3.482;
    `),e.fragmentShader=o+Re+e.fragmentShader.replace("#include <emissivemap_fragment>",`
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
    `)},t}var rt=16751130,Ja=7595263,je=16731154,Ba=12737023;function be(t,e,o,a,s){return t.set(e.x+Math.sin(o)*a,s,e.z+Math.cos(o)*a)}function Ul(t,{gateHeight:e,innerRing:o,outerRing:a,radius:s},i){let r=xi(t,!1),n=xi(t,!0),p=new U,c=new U,y=new U,h=new U,u=new U,g=new U;function l(v,M,P,S,_,A=0){r.add(v,M,P,S,.19+_*.14,A,_*.13);for(let k=0;k<2;k++)r.add(v,M,P,S*.72,.14+_*.09,A,_,Math.PI*k,1.86)}function d(v,M,P,S,_,A){n.add(v,M,P,S*.86,_,A,_*.19),r.add(v,M,P,S*.86,_*.19,A,_*.29,.7,1.21),r.add(v,M,P,S*.48,_*.15,A,_*.48,3.97,1.72)}function m(v,M,P,S,_,A,k,b){for(let j=0;j<b;j++){let F=A+ne*j/b;be(p,v,F,P,M),be(c,v,F+ne/b,P,M),r.add(p,c,S,_,.21,k*(.61+.31*Math.sin(F*3)),.21,F,1.12)}}function x(v,M,P,S,_,A,k){let b=H(P-.32);u.lerpVectors(v,M,P),g.lerpVectors(v,M,b),u.y+=4*S*P*(1-P),g.y+=4*S*b*(1-b),i(u,_,k),d(g,u,je,A,_*1.14,S*(P-b)**2)}function f(v,M,P,S){let _=v.elapsed,A=T((v.winding-.22)/.68);for(let k=0;k<v.objects.length;k++){let b=v.objects[k];if(b.type==="orb"){if(v.key==="black-rain"){let j=1-H((b.y-.29)/6.53),F=Math.sin(b.x*2.17+b.z*8.34)*Math.PI;be(h,b,F,2.2,6.82+.54*Math.sin(F+_*3)),x(h,y.set(b.x,.29,b.z),j,.97,b.size*A,P,S);continue}if(v.key==="sunspots"){if(h.set(v.gate.x,e,v.gate.z),x(h,b,T(v.winding),7.55,b.size,P*(1-T(v.progress/.28)),S),v.live){let j=v.zones[k*2+1].outer;m(b,.16,j,je,P*.74,_,.62,8)}continue}if(i(b,b.size,S),v.key==="black-marble"||v.key==="orbit"||v.key==="fracture"){let j=v.key==="orbit"?Math.atan2(b.x-v.origin.x,b.z-v.origin.z)+v.side*Math.PI/2:Math.atan2(b.x-v.origin.x,b.z-v.origin.z),F=Math.min(9,2.4+b.size*4)*T(v.progress/.18);be(p,b,j,-F,b.y+b.size*.49),d(p,b,Ba,P,b.size*1.32,.46),v.key==="orbit"&&l(M,b,je,P*.73,.27,.68)}if(v.key==="false-moon"){let j=T((v.winding-.27)/.73),F=v.zones[0].outer;for(let I=0;I<5;I++){let W=ne*I/5+_*1.62;be(p,b,W,F*(1-T(v.progress)),.09),be(c,b,W+1.8,b.size*.91,b.y),d(p,c,je,P*j*.87,1.15,1.24)}m(b,b.y,2.81,rt,P*j,-_,1.16,8)}}}if(v.key==="fracture"&&v.objects.length===2){let k=v.zones.at(-1).kind==="low"?Ja:je;l(v.objects[0],v.objects[1],k,P,.16)}if(v.key==="shadow-bite")for(let k of v.zones)be(p,k,k.yaw,0,.22),be(c,k,k.yaw,k.length,.61),d(p,c,Ba,P,1.34,.86)}function w(v,M,P,S){let _=v.gate;if(!_)return;let A=T(v.elapsed/.61);p.set(_.x,e,_.z).lerp(M,1-A),p.y+=2.52*Math.sin(A*Math.PI);let k=T((S-.61)/.39);if(v.key==="black-noon"||v.shade){let b=v.key==="black-noon"?Ja:rt;if(l(M,p,b,P*(.27+.52*k),.86,1.28),v.other&&l(M,c.set(v.other.x,e,v.other.z),rt,P*k,.87,2.14),v.shade){let j=_.yaw+Math.PI;for(let F=0;F<7;F++){let I=j+(F-3)*.25+.12*Math.sin(v.elapsed*5+F);be(c,_,I,s*(.5+.47*k),.25),r.add(p,c,rt,P*k*.42,.45,1.78,.6,F)}}}if((v.key==="bank-shot"||v.key==="the-long-jump")&&v.flight){let b=v.ascent.gate,j=T((v.elapsed-v.ascent.peak+.24)/.35);for(let F=-1;F<=1;F+=2)be(p,b,_.yaw+F*Math.PI/2,2.33,e),be(c,M,_.yaw+F*Math.PI/2,.79,M.y),d(p,c,rt,P*j,1.1,2.07)}if(v.key==="needles-eye"&&(c.set(v.target.x,.21,v.target.z),l(p,c,rt,P*(.19+.77*k),.98-.76*k),v.live))for(let b=0;b<8;b++)be(y,v.target,ne*b/8,2.12,.14),r.add(c,y,je,P,.38,2.52,.24,b);if(v.key==="scissors")for(let b=0;b<v.walls.length;b++){let{gate:j}=v.walls[b];p.set(j.x,e,j.z),l(p,v.objects[b],rt,P*(.31+.62*k),.47)}}function z(v,M,P,S,_){let A=v.elapsed;if(v.key==="halo"||v.key==="duskfall"){let k=v.key==="halo"?a:o,b=v.key==="halo"?.17:v.ceiling;if(m(Be,b,k,rt,S*_,A*.22,1.32,16),v.key==="halo"&&m(Be,.21,o,je,S*_,-A*.28,2.15,12),v.key==="duskfall")for(let j=0;j<9;j++){let F=A*.49+ne*j/9;be(p,Be,F,o,b),be(c,Be,F+.69,o*.17,b+.67),d(c,p,je,S*.83,1.35,.51)}}if(v.key==="thunderhead"||v.key==="molt"||v.key==="high-water"){let k=v.zones[0],b=k.kind==="low",j=S*(v.live?1:.29*_),F=b?20:12;for(let I=0;I<F;I++){let W=k.yaw-k.arc+2*k.arc*I/F,q=k.outer;be(p,k,W,q,.21),be(c,k,W+2*k.arc/F,q,.21),r.add(p,c,b?Ja:je,j,.27,b?.09:.49,b?.047:.24,I)}}if((v.key==="glass-house"||v.key==="tax-of-light")&&(p.set(v.focus.x,v.key==="glass-house"?2.1:.78,v.focus.z),v.key==="tax-of-light"?l(p,c.set(M.player.x,M.player.y+.79,M.player.z),je,S,.36,.73):(l(P,p,je,S*.41,.32,2.16),m(v.target,3.45*_,v.cageRadius,je,S*.72,A*.32,.43,12))),v.key==="red-wind"||v.key==="meridian"||v.key==="compass-rose"||v.key==="pinwheel")for(let k of v.zones){if(uo(k)||k.length<.08)continue;let b=v.key==="meridian"?2.18:1.1;be(p,k,k.yaw,0,b*.28),be(c,k,k.yaw,k.length,b),l(p,c,v.key==="red-wind"?je:rt,S*(.14+.56*_),.36,b*.62)}if(v.key==="inhale"||v.key==="last-breath"){let k=v.key==="inhale";for(let b=0;b<7;b++){let j=v.direction+(b-3)*(k?.081:.16);be(p,v.origin,j,1.81,1.56),be(c,v.origin,j,k?v.reach:16,.39+Math.sin(b*4+A*3)*.31),d(k?c:p,k?p:c,k?Ba:je,S*_*.48,1.17,.16)}}if(v.key==="skewer"||v.key==="falling-leaf"){let k=v.objects[0];p.set(k.x,k.y+3.28,k.z),l(p,k,rt,S,.64*(1-_*.76))}if(v.key==="broadside"||v.key==="gutter"||v.key==="stone-skip")for(let k of v.objects){if(v.key==="stone-skip"&&!v.live)continue;let b=v.key==="stone-skip"&&k.size<.5,j=b?Math.atan2(k.x-v.end.x,k.z-v.end.z):k.yaw,F=b?Math.min(2.1,Math.hypot(k.x-v.end.x,k.z-v.end.z)):Math.min(4.3,v.progress*18);be(p,k,j,-F,k.y+.36),d(p,k,je,S*.78,.64,.12)}}return(v,M,P,S)=>{if(M){let _=T(M.elapsed/M.wind),A=T((M.wind+M.active-M.elapsed)/.12),k=T(M.elapsed/.19)*A;M.extra&&(f(M,P,k,S),z(M,v,P,k,_)),w(M,P,k,_)}r.flush(v.time),n.flush(v.time)}}function $l(t,e){let o=t(),a=(r,n,p)=>[Math.sin(r)*n,p,Math.cos(r)*n],s=16,i=ne/s;for(let r=0;r<s;r++){let n=r*i+.013,p=n+i-.026,c=.92+.08*e(),y=.064+.042*e(),h=r%2?.34:.16,u=e()*21,g=[a(n,h,y),a(n,c-.09,y),a(p,c-.08,y),a(p,h,y)],l=[a(n,h,0),a(n,c,0),a(p,c,0),a(p,h,0)],d=[a(n,h,-.12),a(n,c-.03,-.11),a(p,c-.08,-.14),a(p,h,-.12)];o.stone(g,.76+.24*e(),u);for(let m=0;m<4;m++){let x=(m+1)%4;o.stone([g[m],l[m],l[x],g[x]],.62,u),o.stone([l[m],d[m],d[x],l[x]],.23,u)}o.stone(d.reverse(),.32,u)}return o.geometry()}function Ol(t,e,o,a,s,i){let r=qe(1893),n=Ni(t,e),p=o(t,"slabs",Gi(e.surfaces,r,7),n,24),c=o(t,"discs",$l(e.surfaces,r),n,1),y=new U(0,1,0),h=new le().setFromAxisAngle(new U(1,0,0),-Math.PI/2),u=new tt(0,0,0,"YXZ"),g=new le,l=new le,d=Array.from({length:43},()=>({height:.66+r()*.44,depth:.81+r()*.27,yaw:(r()-.5)*.67,pitch:.12+.29*r(),offset:(r()-.5)*.19}));function m(z,v,M,P,S,_){a.add(z,.026,v,P,S,1,-Math.PI/2,M,0,16777215,_)}function x(z){if(!z.live)return;let v=Math.sin(z.direction),M=Math.cos(z.direction),P=7,S=z.count-z.zones.length,_=(P-1)/2;for(let A=0;A<z.zones.length;A++){let k=z.zones[A];if(!k.active)break;let b=2*k.width/P,j=ao(k.rise*.78);if(j<.001)continue;let F=j*(.42+.74*k.rise);for(let I=0;I<P;I++){let W=d[((S+A)*P+I)%d.length],q=(I-_)*b,C=(.5+W.offset)*k.length,V=k.x+q*M+C*v,R=k.z-q*v+C*M;if(V*V+R*R>e.radius**2)continue;let $=I-_,O=(1-.16*Math.abs($))*W.height*j*(i?1.12:1.94),Z=z.direction+W.yaw*(Math.abs($)===_?.8:3.3),Y=W.offset<0?-1:1;m(V,R,z.direction,b,k.length*.85,j),p.add(V,O-.05,R,b*1.21,O+.38,k.length*W.depth,-W.pitch*j*Y,Y<0?Z+Math.PI:Z,-$*.083*j*Y,16733980,F)}}}function f(z){let v=ao(z.rise);if(v<.001)return;let M=Math.sin(z.yaw),P=Math.cos(z.yaw),S=z.width*2/5;for(let _=0;_<5;_++){let A=d[_],k=(_-2)*S,b=z.x-M*.55+P*k,j=z.z-P*.55-M*k;if(b*b+j*j>e.radius**2)continue;let F=A.height*(1.48-.24*Math.abs(_-2))*v;m(b,j,z.yaw,S*1.25,.94,v),p.add(b,F-.04,j,S*1.42,F+.34,.97*A.depth,-A.pitch*v,z.yaw+A.yaw,A.offset,16757814,.53*v)}}function w(z,v){let{x:M,y:P,z:S,yaw:_,size:A}=v,{rise:k,flight:b}=z;if(k<.001)return;let j=i?0:5.7*b+1.12*k,F=i?0:Math.sin(b*ne)*.26,I=k*.34*(1-b),W=A*(.84+.16*k);g.setFromEuler(u.set(I,_,F)),g.multiply(l.setFromAxisAngle(y,j)),c.add(M,P,S,W,W,W,g,0,0,16745001,1.15*k),m(M,S,_,A*1.34,A*1.29,.92*k),g.multiply(h),s.add(M,P,S,W,W,W*.42,g,0,0,16761172,k)}return{slabs:p,discs:c,ridge:x,shelter:f,skip:w}}var Wt=16756787,It=16772277,_a=10219007,zo={toneMapped:!1,fog:!1},da={...zo,transparent:!0,depthWrite:!1,blending:zt};function Yl(){return new we({...da,side:Ie,forceSinglePass:!0,uniforms:{seconds:{value:0}},vertexShader:`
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
    `,fragmentShader:Re+`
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
    `})}function Ka(t,e=!1){return new we({...e?da:zo,transparent:!0,depthWrite:!1,side:Ie,forceSinglePass:!0,uniforms:{seconds:{value:0},sunAge:{value:-1}},vertexShader:`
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
    `,fragmentShader:Re+`
      varying vec2 v;
      varying vec3 hue;
      uniform float seconds;
      uniform float sunAge;
      void main(){
        ${t}
        #include <colorspace_fragment>
      }
    `})}var Xl=`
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
`,Zl=`
  float r=length(v);
  if(r>1.)discard;
  float fog=wind(v*1.73+seconds*.27);
  float tremor=wind(v*11.+fog*.86-seconds*.39);
  float edge=exp((r-1.)*38.);
  vec3 thin=vec3(.61,.4,.07)*edge;
  gl_FragColor=vec4(hue+thin,.13+.31*fog*tremor+.62*edge);
`,El=`
  float r=dot(v,v);
  float a=1.-smoothstep(0.,1.,r);
  gl_FragColor=vec4(vec3(.024,.016,.015),hue.r*a*a*.59);
`;function Je(t,e,o,a,s){let i=yt(t,"Lion · "+e,o,a,s);i.renderOrder=6;let r=0,n=new et,p=new fe;function c(h,u,g,l,d,m,x,f,w,z,v=1){r>=s||(n.position.set(h,u,g),n.scale.set(l,d,m),x?.isQuaternion?n.quaternion.copy(x):n.rotation.set(x,f,w,"YXZ"),n.updateMatrix(),i.setMatrixAt(r,n.matrix),i.setColorAt(r,p.setHex(z).multiplyScalar(v)),r++)}function y(){Ve(i,r),r=0}return{add:c,flush:y}}function Ql(t,e){let o=new Jt,a=new we({...zo,transparent:!0,side:$r,vertexShader:`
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
    `});t.add(o);let s;e?.root.traverse(r=>{if(!r.isSkinnedMesh||(r.skeleton.bones[r.geometry.attributes.skinIndex.getX(0)]===e.orb&&(s=r),!r.visible||!["Sable","Coat","Porcelain","Gold"].includes(r.material.name)))return;let n=new Si(r.geometry,a);n.name="Lion · apparition",n.bindMode=Or,n.bind(r.skeleton,r.bindMatrix),n.frustumCulled=!1,o.add(n)}),o.matrixAutoUpdate=!1;let i=new Le;return(r,n)=>{s&&(s.visible=r),o.visible=!!n,!(!n||!e)&&(i.copy(e.root.matrixWorld).invert(),o.matrix.makeRotationY(n.yaw).setPosition(n.x,n.y,n.z).multiply(i),o.matrixWorldNeedsUpdate=!0)}}function Hl(t){let e=new ve(new Me(2,2),new we({...da,uniforms:{intensity:{value:0}},vertexShader:`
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
    `}));return e.name="Lion · sun star",e.renderOrder=7,t.add(e),(o,a,s,i)=>{e.visible=s>0,e.visible&&(e.position.copy(o),e.scale.setScalar(s),e.quaternion.copy(a.quaternion),e.material.uniforms.intensity.value=i)}}function Gl(t,e){let o=Array.from({length:48},(n,p)=>{let c=String(p+1).padStart(2,"0");return["Lock_","Silk_","Thread_"].map(y=>t?.root.getObjectByName(y+c))}),a=new U,s=new U,i=new U,r=new U;return n=>{if(!n||n.elapsed>.87)return;let[p,c,y]=o[n.id-1];if(!(!p||!c||!y)){p.getWorldPosition(a),c.getWorldPosition(s),y.getWorldPosition(i);for(let h=0;h<31;h++){let u=H((n.elapsed-.006*h)/.57);if(u===0||u===1)continue;let g=T(u/.62);r.copy(a).lerp(s,g).lerp(i,g*g);let l=Math.max(0,u-.36),d=2.4*h+.48*u,m=.026*(1-l)*Math.sin(u*Math.PI);e.add(r.x+Math.cos(d)*l*.91,r.y+1.81*l,r.z+Math.sin(d)*l*.91,m,m*4,m,d*.15,d,l,h%4?Wt:It,1.61)}}}}function Nl(t,e,o){let{gateHeight:a,radius:s}=e,i=Je(t,"sparks",new Ht,new gt(da),400),r=Yl(),n=Ka(Xl,!0),p=Ka(Zl),c=Ka(El),y=new Me(2,2),h=Je(t,"rays",new Me(2,1),r,138),u=Je(t,"solar",y,n,40),g=Je(t,"pool",y,c,40),l=Je(t,"gems",new Ht,new Qe({metalness:.49,roughness:.23,emissive:6501120}),64),d=new Qe({map:e.paving(t)?.map??null,roughness:.63,metalness:.051,flatShading:!0}),m=Je(t,"rubble",bi(1),d,64),x=Je(t,"satellites",bi(5),Ll(),6),f=Je(t,"ceiling",y,p,1),w=Tl(n.uniforms.sunAge),z=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,v=Je(t,"spheres",new Ca(1,28,18),w,48),M=Ul(t,e,E),P=Je(t,"halos",new Qt(1,.017,6,64),new gt(da),64),S=Ol(t,e,Je,g,P,z),_=Hl(t),A=Gl(o,i),k=Ql(t,o),b=Vl(t,e),j=Al(t,e,o),F=[i,h,l,S.slabs,m,x,S.discs,f,v,P,u,g],I=new U(0,1,0),W=new U,q=new le,C=new U,V=new U,R=new U,$=o?.root.getObjectByName("Paw_FL"),O=Cl(e,o,Y,i,P,m),Z=o?.root.getObjectByName("Jaw");function Y(L,ee,oe,ae,X=1){W.subVectors(ee,L);let Q=W.length();Q<.005||(q.setFromUnitVectors(I,W.normalize()),h.add((L.x+ee.x)*.5,(L.y+ee.y)*.5,(L.z+ee.z)*.5,oe,Q,oe,q,0,0,ae,X))}function E(L,ee,oe){if(ee<=.001)return;let{x:ae,y:X,z:Q}=L;v.add(ae,X,Q,ee,ee,ee,0,0,0,526357);let te=ee*2.42;u.add(ae,X,Q,te,te,te,oe.quaternion,0,0,Wt);let G=ee*1.72+Math.max(0,X-ee)*.15;g.add(ae,.028,Q,G,G,1,-Math.PI/2,0,0,It,1/(1+Math.max(0,X-ee)*.28))}function J(L,ee,oe,ae){let X=T(L.elapsed/.61);R.set(L.gate.x,a,L.gate.z).lerp(ee,1-X),R.y+=2.52*Math.sin(X*Math.PI),E(R,.26+X*.58,oe),C.set(L.gate.x,a,L.gate.z);let Q=H(L.elapsed/L.wind),te=T((Q-.37)/.65);for(let G=0;G<58;G++){let K=(G+.49*Math.sin(G*39.7))/57-.5,B=L.gate.yaw+Math.PI+K*2.07,se=s*(.33+.17*(1-2*Math.abs(K))+.123*Math.sin(G*71+ae*2.4));V.set(C.x+Math.sin(B)*se,.13,C.z+Math.cos(B)*se),V.lerp(C,1-te),te>.025&&Y(C,V,.013+.019*(G%3),G%3?Wt:It,.036+.17*te+.25*Number(L.resolved))}for(let G=0;G<226;G++){let K=(ae*1.3+G*.618)%1,B=L.gate.yaw+Math.PI+Math.sin(G*16.2)*1.07,se=s*(.14+1.68*K),re=L.gate.x+Math.sin(B)*se,ce=L.gate.z+Math.cos(B)*se;if(re*re+ce*ce>s*s||ca(L.shade,{x:re,z:ce})||ca(L.cover,{x:re,z:ce}))continue;let ge=(.007+.011*(G%3))*te;i.add(re,.13+1.43*(.5+.5*Math.sin(G+ae*2)),ce,ge,ge*8,ge,1.57,B,0,G%3?Wt:It,.47+.55*Number(L.resolved))}}function D(L,ee){let{x:oe,z:ae}=L.focus,X=L.key==="glass-house",Q=X?3.45:1.4,te=.84+.29*Math.sin(ee*9);R.set(oe,Q*.53,ae),l.add(oe,R.y,ae,.28,R.y,.28,0,ee*2,0,9957119);for(let G=0;G<9;G++){let K=G/9,B=(G+1)/9;C.set(oe+.16*Math.sin(G*4),Q*K,ae+.15*Math.sin(G*7)),V.set(oe+.16*Math.sin((G+1)*4),Q*B,ae+.15*Math.sin((G+1)*7)),Y(C,V,.036,_a,te)}if(X)for(let G=0;G<20;G++){let K=ne*G/20,B=L.target.x+L.cageRadius*Math.cos(K),se=L.target.z+L.cageRadius*Math.sin(K);if(Math.hypot(B-oe,se-ae)<.6)continue;let re=Q*.5*T(L.elapsed/L.wind);l.add(B,re,se,.053,re,.053,0,K,0,12816639)}}function N(L,ee){let oe,ae=0;if(L.sunMarks)for(let X of L.sunMarks){if(L.elapsed>X.end)continue;let Q=H(L.elapsed/X.impact),te=H((L.elapsed-X.impact)/(X.end-X.impact)),G=.32+(1-Q*Q)*5.6,K=X.kind==="low"?_a:Wt,B=.19+Q*.14;l.add(X.x,G,X.z,B,B*2.2,B,0,ee*4,0,K),C.set(X.x,.07,X.z),V.set(X.x,G+te*4.5,X.z),Y(C,V,te>0?.34:.027,K,.48+Q*.73)}L.key==="fault-line"&&S.ridge(L),L.key==="gutter"&&S.shelter(L.bank);for(let X of L.objects??[]){let{type:Q,x:te,y:G,z:K,size:B,yaw:se}=X;if(Q==="echo"&&(oe=X),Q==="rock"){if(L.key==="duskfall"){f.add(te,G,K,B,B,1,-Math.PI/2,se,0,2300978);continue}if(L.key==="stone-skip"&&B>.5){S.skip(L,X);continue}if(L.key==="black-marble"){let ce=B*.83*T((L.winding-.5)/.55+L.progress*3.1);ce>0&&x.add(te,G,K,ce*.76,ce*1.23,ce*.73,ee*1.45+se,se,ee*.81-se*.5,16773885);continue}g.add(te,.027,K,B*1.85,B*1.7,1,-Math.PI/2,se,0,It,.91/(1+Math.max(G,0)*.42));let re=L.key==="stone-skip"&&!z?L.progress*22:0;m.add(te,G,K,B,B*.86,B,.16*Math.sin(te*14)+re,se,.18*Math.cos(K*19),14728343)}if(Q==="shard"){let re=L.key==="broadside"||L.key==="shadow-bite"||L.key==="gutter",ce=L.key==="falling-leaf"?.07:.53;l.add(te,G,K,B*ce,B*1.67,B*.21,re?Math.PI/2:0,se,0,Wt),["headlong","hunt-rush","skewer","falling-leaf"].includes(L.key)&&(R.set(te,G,K),ae=1.25)}}if(L.key==="fracture"&&L.objects.length>=2){let[X,Q]=L.objects;C.set(X.x,X.y,X.z),V.set(Q.x,Q.y,Q.z),Y(C,V,.08,L.zones.at(-1).kind==="low"?_a:16728859,1.3),Y(C,V,.026,It,1.2)}if(L.key==="needles-eye"&&(C.set(L.gate.x,a,L.gate.z),V.set(L.target.x,.07,L.target.z),Y(C,V,L.live?.35:.023,Wt,L.live?.87:.43),Y(C,V,L.live?.061:.013,It,L.live?1.06:.47)),L.focus&&!L.disarmed&&(D(L,ee),ae=1.06),L.key==="tax-of-light"&&L.focus){C.set(L.focus.x,.46,L.focus.z);let X=L.zones.find(Q=>Q.kind==="guide");X&&(V.set(X.x,.33,X.z),C.distanceTo(V)<.36&&V.set(X.x+Math.sin(X.yaw)*X.length,.33,X.z+Math.cos(X.yaw)*X.length),Y(C,V,.037,16745813))}return{echo:oe,flash:ae}}return(L,ee,oe,ae)=>{let X=L.hunt?null:L.attack,Q=L.time,te=!L.hunt&&L.phase==="exposed",G=te&&!!L.profile;n.uniforms.sunAge.value=G?z?1:Math.max(0,L.battle.clock-L.exposedAt):-1,r.uniforms.seconds.value=n.uniforms.seconds.value=p.uniforms.seconds.value=Q;let K=(L.integrated||!L.hunt)&&!te&&L.phase!=="victory"&&!X?.shade&&!X?.detachedOrb;ee.children[0]&&(ee.children[0].visible=L.boss.motion!=="countered"),ee.visible=K,w.uniforms.seconds.value=Q,M(L,X,oe,ae);let{echo:B,flash:se}=X?N(X,Q):{};k(K,B);let re=se??0;te&&(R.set(L.sun.x,G&&z?.75:.75+.098*Math.sin(Q*4),L.sun.z),E(R,.51,ae),re=G?.42:.88),X?.shade&&J(X,oe,ae,Q),X?.key==="black-noon"&&(R.copy(oe),re=1.14+T((X.elapsed-.59)/.31)*.77,u.add(oe.x,oe.y,oe.z,.86,.86,.86,ae.quaternion,0,0,_a,.83)),(X?.key==="gold-claw"||X?.key==="hunt-swipe")&&$&&($.getWorldPosition(R).lerp(oe,1-T((X.elapsed-.21)/.38)),re=.76+.87*T((X.elapsed-.43)/.17)),X?.key==="sun-dog"&&Z&&(Z.getWorldPosition(R),re=1.23),O(X,L);let ce=X?X.wind-X.elapsed:0,ge=X?.focus||te?.65+.16*Math.sin(8*Q):X?.key==="black-noon"?.45+.37*T((X.elapsed-.69)/.3):.18+.88*T((.4-ce)/.19);_(R,ae,re*(.61+.34*ge),ge),A(X),b(X),j(L,oe,ae);for(let Pe of F)Pe.flush()}}var Dl=`
  varying vec2 point;
  void main() {
    point = position.xy;
    vec4 face = modelViewMatrix * vec4(0., 0., 0., 1.);
    float scale = clamp(-face.z / projectionMatrix[1][1] * .094, .38, 1.6);
    face.xy += position.xy * scale;
    gl_Position = projectionMatrix * face;
  }
`,Jl=`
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
`;function Bl(t,e){let o={close:{value:0},gold:{value:0}},a=new ve(new Me(2,2),new we({uniforms:o,vertexShader:Dl,fragmentShader:Jl,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));a.name="Lion · closing jaws",a.renderOrder=12,a.visible=!1,t.add(a);let s=e?.root.getObjectByName("Jaw"),i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,r={kind:"high",shape:"arc",outer:Ua.bite},n={zones:[r],key:"hunt-bite"};return({boss:p,attack:c,phase:y,grab:h,profile:u})=>{let g=u&&y==="fight"&&!h&&c?.seizes&&!c.evaded&&!c.damaged&&!c.disarmed;if(a.visible=!!g&&c.elapsed<c.wind,!g)return;let l=p.x+Math.sin(p.yaw)*Ua.reach,d=p.z+Math.cos(p.yaw)*Ua.reach;if(a.visible&&(s?s.getWorldPosition(a.position):a.position.set(l,p.y+1.2,d),a.position.y+=1.42,o.close.value=i?0:Nr(1-(c.wind-c.elapsed)/.36),o.gold.value=+(c.seizes==="gold")),!!c.hunting)return r.x=l,r.z=d,r.active=c.live,n.id=c.id,n.elapsed=c.elapsed,n.wind=c.wind,n}}var Kl=`
  varying vec2 world;
  void main(){
    vec4 pos=modelMatrix*vec4(position,1.);
    world=pos.xz;
    gl_Position=projectionMatrix*viewMatrix*pos;
  }`,e1=({radius:t,gateHeight:e})=>Re+Xi+`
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
      float beat=l-(speed*${so.toFixed(1)}-speed*speed*${Qi.toFixed(1)});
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
`,t1=`
  varying vec2 point;
  void main(){
    point=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,a1=Re+`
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
`,o1=`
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
`;function Fa(t,e){e?t.set(e.x,e.z,Math.sin(e.yaw),Math.cos(e.yaw)):t.set(0,0,0,0)}function Ji(t,e,o,a,s){let i=new ve(new Me(a,s).rotateX(-Math.PI/2),new we({vertexShader:Kl,fragmentShader:o,uniforms:e,depthWrite:!1,transparent:!0}));return i.position.y=.036,i.renderOrder=2,t.add(i),i}function i1(t,e){let{radius:o,gates:a,gateRadius:s,gateHeight:i}=e,r=a.map(h=>{let u=2*s/.47,g=new ve(new Me(u,u),new we({vertexShader:t1,fragmentShader:a1,uniforms:{progress:{value:0},seconds:{value:0}},transparent:!0,side:Ie,depthWrite:!1,forceSinglePass:!0}));g.name="Lion · gate light",g.rotation.y=h.yaw,g.position.set(h.x,i,h.z);let l=new ve(new ma(.038,.009,1,8),new gt({color:16763751,transparent:!0,depthWrite:!1,blending:zt}));return t.add(g,l),{g:h,plane:g,beam:l}}),n=new U(0,1,0),p=new U,c={arenaRadius:{value:o},gateHeight:{value:i},progress:{value:0},seconds:{value:0},impact:{value:0},release:{value:0},marble:{value:e.paving(t)?.map??null},shadow:{value:new Yt},cover:{value:new Yt},gate:{value:new Yt},other:{value:new Yt},shape:{value:new Gt},spare:{value:new Gt}},y=Ji(t,c,e1(e),2*o+1,2*o+1);return y.name="Lion · solar shelter",(h,u,g)=>{y.visible=!!h?.gate;for(let{g:l,plane:d,beam:m}of r){let x=h?.gate===l||h?.other===l;if(d.visible=x,m.visible=!1,!x)continue;let f=H(h.elapsed/h.wind);if(d.material.uniforms.progress.value=f,d.material.uniforms.seconds.value=u,f>.78)continue;m.visible=!0,p.subVectors(d.position,g);let w=T(f*3.1);m.scale.y=p.length()*w,m.position.copy(g).addScaledVector(p,w*.5),m.quaternion.setFromUnitVectors(n,p.normalize()),m.material.opacity=.58*(1-T((f-.18)/.6))}y.visible&&(c.progress.value=H(h.elapsed/h.wind),c.seconds.value=u,c.impact.value=h.elapsed>=h.wind?1:0,c.release.value=h.elapsed-h.wind,Fa(c.gate.value,h.gate),Fa(c.other.value,h.other),Fa(c.shadow.value,h.shade),Fa(c.cover.value,h.cover),c.shape.value.set(h.shade?.width??0,h.shade?.flare??0),c.spare.value.set(h.cover?.width??0,h.cover?.flare??0))}}function r1({boss:t,player:e,plate:o}){let a=o.x-t.x,s=o.z-t.z,i=Math.sin(t.yaw),r=Math.cos(t.yaw),n=H(a*i+s*r,-.86,1.52),p=Math.hypot(a-n*i,s-n*r,t.y),c=Math.hypot(o.x-e.x,o.z-e.z,e.y);return 1-T(Math.min((p-1.08)/.9,(c-.82)/.72))}function n1(t){let e=new Jt;e.name="Lion · shelter plate";let o=new Qe({color:16431971,metalness:.51,roughness:.33,emissive:7418634}),a=new gt({color:16771729}),s=new ve(new Ht(.76),o),i=new ve(new Qt(.615,.037,6,4),a),r=new ve(new Ca(.234,18,12),new Qe({emissive:12870663,color:16757560}));r.scale.z=4.2,e.add(s,i,r),t.add(e);let n=0,p;return c=>{if(e.visible=!!c.plate,c.plate!==p&&(n=c.time,p=c.plate),!c.plate)return;let y=c.attack?.cover,h=y?0:r1(c),u=-h*Math.PI*.5;e.position.set(c.plate.x,.076+.684*Math.cos(u),c.plate.z),e.scale.set(.68+.45*h,1.13,.19-.145*h).multiplyScalar(T((c.time-n)/.17)),e.rotation.set(u,y?.yaw??c.time*.81,0,"YXZ"),i.scale.setScalar(1+.39*h)}}function s1(t,e,o){let a=new Yt,s=Ji(t,{lane:{value:a}},o1,e.bridgeWidth,8);s.name="Lion · bridge shade";let i=i1(t,e),r=vs(t,e),n=n1(t),p=Nl(t,e,o),c=Bl(t,o),y=new U;return(h,u,g)=>{if(s.visible=!!h.shade,h.shade){let{x:m,z:x,radius:f,strength:w}=h.shade;s.position.z=x+2,a.set(m,f,x,w)}u.getWorldPosition(y);let l=h.hunt||h.grab?null:h.attack;i(l,h.time,y);let d=c(h);r(l??d,h.time),n(h),p(h,u,y,g)}}function Mi(t){return t.isMesh&&!t.isSkinnedMesh}function l1(t,e,o){t.add(o.root);let a=t.children.length,s=_l(t,e),i=Cs(t,o),r=s1(t,e,o),n=zl(t,e),p=t.children.slice(a).filter(c=>Mi(c)||c.isGroup&&c.children.every(Mi));return{fx:n,prepare:c=>pr(p,c),pose(c,y){let{boss:h}=c;o.root.position.set(h.x,h.y,h.z),o.root.rotation.y=h.yaw,o.update(y,h.motion,h.motionTime,c),o.root.updateMatrixWorld(!0)},strike(c,y){return n.update(y,c,o)},cast(c,y){r(c,o.orb,y);let h=i(c,y);return s(c,h),h}}}var c1=`
  varying vec2 coord;
  void main(){
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`;function eo(t,e){return new lr(new we({depthTest:!1,depthWrite:!1,vertexShader:c1,uniforms:t,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D source;
      uniform vec2 texel;
      `+e}))}var p1=`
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
  }`,d1=`
  uniform sampler2D detail;
  vec3 tap(vec2 offset){
    return texture2D(source,coord+offset*texel).rgb;
  }
  void main(){
    vec3 color=tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(1.,1.))+tap(vec2(-1.,1.));
    color+=2.*(tap(vec2(0.,-1.))+tap(vec2(0.,1.))+tap(vec2(-1.,0.))+tap(vec2(1.,0.)));
    gl_FragColor=vec4(mix(texture2D(detail,coord).rgb,color/12.,.76),1.);
  }`,h1=`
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
  }`;function f1(t,e){if(e||!t.extensions.has("EXT_color_buffer_float"))return{target:null,setSize(){},applyTier(){},dispose(){},readTargets(){let{width:W,height:q}=t.domElement;return{width:W,height:q,samples:0,hdr:!1,fxaa:!1,bloomLevels:0,fallback:e?null:"no-float-target"}},render:(W,q)=>t.render(W,q)};let o=t.getContext(),a=o.getInternalformatParameter(o.RENDERBUFFER,o.RGBA16F,o.SAMPLES)?.some(W=>W>=2)?2:0,s=(W=!1)=>new Yr(1,1,{depthBuffer:W,resolveDepthBuffer:!1,storeMultisampledDepthBuffer:!1,type:Xr,samples:W?a:0}),i=s(!0),r=Array.from({length:5},()=>s()),n=r.slice(1).map(()=>s()),p={value:new Gt},c={value:null},y={value:!1},h={value:null},u={value:1},g={value:new Yt},l={value:0},d=eo({texel:p,source:c,extract:y},p1),m=eo({texel:p,source:c,detail:h},d1),x={value:n[0].texture},f=eo({texel:p,source:c,aspect:u,shock:g,power:l,scatter:x},h1),w=new Gt,z=new U,v=matchMedia("(prefers-reduced-motion: reduce)").matches,M=i.samples,P=5,S=!1,_=!1,A=null;function k(W){let q=W.bloom?W.samples?5:4:0,C=Math.min(W.samples,a);return A=W.samples&&!C?"no-msaa":null,M===C&&P===q?S:(M=C,P=q,x.value=P?n[0].texture:null,S=!0,!0)}function b(W,q){let C=i.width!==W||i.height!==q;if(!(!S&&!C)){C?i.setSize(W,q):i.samples!==M&&i.dispose(),i.samples=M,S=!1,P?w.set(W,q).multiplyScalar(P===r.length?1:.5):w.set(1,1);for(let V=0;V<r.length;V++)w.multiplyScalar(.5).ceil(),r[V].setSize(w.x,w.y),n[V]?.setSize(w.x,w.y)}}function j(W,q,C){c.value=q.texture,p.value.set(1/q.width,1/q.height),t.setRenderTarget(C),W.render(t)}function F(W){for(let C=0;C<W;C++)y.value=C===0,j(d,C?r[C-1]:i,r[C]);let q=r[W-1];for(let C=W-2;C>=0;C--)h.value=r[C].texture,j(m,q,n[C]),q=n[C];_=!0}function I(W,q,C){if(t.setRenderTarget(i),t.render(W,q),P?F(P):_||F(2),u.value=q.aspect,l.value=P?v?.28:.53:0,g.value.w=0,!v&&C&&C.age<.36&&(z.copy(C.center).project(q),z.z>0&&z.z<1)){let V=C.age/.36;g.value.set(z.x*.5+.5,z.y*.5+.5,.028+V*(1.12-.36*V),C.strength*(1-V)**2)}j(f,i,null)}return{target:i,render:I,setSize:b,applyTier:k,readTargets(){let{width:W,height:q,samples:C}=i;return{width:W,height:q,samples:C,hdr:!0,fxaa:!1,bloomLevels:P,fallback:A}},dispose(){for(let W of[i,...r,...n])W.dispose();for(let W of[d,m,f])W.material.dispose(),W.dispose()}}}function u1(t,e,o,a,s){let i=s?96e4:238e4,r=new Gt;function n(){let{clientWidth:p,clientHeight:c}=t,y=Math.min(devicePixelRatio,s?1:1.65,Math.sqrt(i/(p*c)));o.setPixelRatio(y),o.setSize(p,c,!1),o.getDrawingBufferSize(r),a.setSize(r.x,r.y),e.aspect=p/c,e.updateProjectionMatrix()}return n(),window.addEventListener("resize",n),{dispose(){window.removeEventListener("resize",n),a.dispose()},setPixelLimit(p){i!==p&&(i=p,n())}}}function m1(t,e,o,a,s,i){let r=gr(t,e,o,a,i.pixels);function n(p){s.setShadowSize(p.shadow);let c=a.applyTier(p);return r.setPixelLimit(p.pixels),r.sync(c)}try{n(i)}catch(p){throw r.dispose(),p}return{applyTier:n,syncViewport:r.sync,readTargets:a.readTargets,dispose(){r.dispose(),a.dispose()}}}async function g1(t,e,o,a,s,i){let r=new Zr,n=new Er(44,1,.075,430),p=i?.backdrop,c=Qn(p??r);p&&(r.fog=p.fog,r.add(p));let y=Nn(),h,u,g=new U,[l,d]=await Promise.all([mr(r,a,y.pose,o?.(t),i),ls(void 0,e),c.ready]),m=l1(r,Mn,d),x=s(r,(...M)=>u(...M),{targetChest:g,impactScale:{parry:.23,heavy:.27,bolt:.45,hit:.32,hurt:.21}}),f=[],w={camera:n,time:0,player:null,shade:null,scorch:null,overview:1,dark:0,dawn:0,adjust:1};function z(M,P,S,_){let{battle:A,boss:k}=M;m.pose(M,P),h!==A&&(x.reset(),h=A,u=dr(A),k.chest=g),f.length=0;for(let C of A.actors)C!==k&&f.push(C);y.update(M,d),l(f,P);let b=m.strike(M,P);S?.project(M,P,b,m.fx),x.update(f,b,P,n,A.clock);let j=m.cast(M,n),F=Oi(M.attack),I=A.trinity,W=I?.fusion&&A.party.length===3?Ae.smoothstep(I.t,0,.17)*(1-Ae.smoothstep(I.t,1.54,1.8)):0,q=Math.max(W*.96,ps(M,j));w.adjust=P>0?1-Math.exp(-P*9):1,w.dark+=(q-w.dark)*w.adjust,w.dawn=M.phase==="victory"?Ae.smoothstep(M.endAge,.4,4.2):0,w.time=M.time,w.player=M.player,w.events=A.events,w.shade=M.shade,w.scorch=cs(M.attack),w.overview=M.overview??1,t.toneMappingExposure+=((F?1.04:1.04-.125*w.dark)-.12*W-t.toneMappingExposure)*w.adjust,c.update(w),_(M,P,w)}function v(){x.dispose(),l.dispose(),d.dispose(),c.dispose()}return{scene:r,camera:n,lion:d,view:m,scenery:c,skills:x,draw:z,dispose:v}}async function C1(t,e=!1,o=!0,a,s=new fr,i,r){let n=new Qr({canvas:t,antialias:!r&&!e,powerPreference:"high-performance"});n.toneMapping=Hr,n.toneMappingExposure=1.05,n.shadowMap.enabled=!!r||!e,n.shadowMap.type=Gr;let p=f1(n,!r&&e),c,y;try{c=await g1(n,o,a,s,(v,M,P)=>ur(v,M,{...P,weaponFX:i}));let{camera:w,scenery:z}=c;y=r?m1(t,w,n,p,z,r):u1(t,w,n,p,e)}catch(w){throw c?.dispose(),p.dispose(),n.dispose(),w}let{scene:h,camera:u,view:g,lion:l}=c,d=(w,z,v)=>c.draw(w,z,v,m);function m(){p.render(h,u,g.fx.impulse)}async function x(){await cr(n,h,u,p.target),g.prepare(m)}function f(){y.dispose(),c.dispose()}return{scene:h,fx:g.fx,renderer:n,camera:u,draw:d,render:m,lion:l,prepare:x,...y,dispose:f}}export{Br as a,Kr as b,tn as c,nn as d,he as e,pn as f,un as g,gn as h,Mn as i,qi as j,so as k,Qi as l,Va as m,m1 as n,g1 as o,C1 as p};
