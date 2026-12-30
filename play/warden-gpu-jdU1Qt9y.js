import{S as ge,E as be,J as xe,K as ye,_ as we,e as ze}from"./wardrobe-rig-B8RfgCN-.js";import{i as ke,f as Le,c as Fe,n as Se,o as qe,t as X,r as Pe,s as $e}from"./forge-wgsl-C9mqAMMU.js";import{L as Ce,E as Ae}from"./pipeline-CTVC4Up_.js";import{t as te,R as $,H as M,I as ae,O as V,B as q,w as A,F as _,x as K,P as C,T as H,aI as Ie,Y as j,K as G,i as L,u as oe,aJ as Re,aK as Me,aL as Ne,n as N,z as Y,h as Oe,l as De,p as Be,aM as Ue}from"./three-webgpu-C5DC1696.js";import{m as We,n as Te,p as je,d as He,R as _e,U as Ee}from"./finishers-CqdmYLBj.js";import"./animation/hammer-yUqaAhIT.js";import"./wardrobe-DNG6qksv.js";import"./threats-nRJtZDic.js";import{aI as Je,aJ as Ve,aE as Ge}from"./menu-CjdTInOM.js";import"./arena-Dn6b9ppx.js";import{g as Xe,y as Ke,F as Ye,b as Qe,A as Ze}from"./citadel-D8QxWXZ4.js";import"./forge-glsl-CoHzs9Xy.js";import"./skills-DVbITU9W.js";import{m as ne,nd as et,dd as tt,j as Q,Hd as at,i as st,Tc as fe,Sd as de,Be as rt,sd as le,qe as ot,Jb as lt,ia as it,qa as nt,za as ft,Ic as J,Mc as ee,Xc as ce,Vc as dt,De as ct,nc as mt,Td as pt,Id as ut,Fc as ie}from"./vendor/three-webgl-CoCH-0n9.js";import{g as vt,j as ht}from"./core/assets-BoU8BUMa.js";import"./match-_oJCG52c.js";var me={transparent:!0,depthWrite:!1,blending:ne};function B(e,r,a,n={}){let o=Object.assign(new te,{name:e,fog:!1,fragmentNode:a},n),s=new et(r,o);return s.name=e,s}function gt(e,r,a){e.setAttribute("firelight",new tt(e.attributes.firelight.array,1)),e.attributes.finishData.normalized=!0;let n=$("surface","vec4"),o=$("finishData","vec4"),s=o.w.mul(255),i=$("firelight","float").pow(2).div(1024),l=M,f=a.mul(3).add(l.y.mul(3)).add(l.x).add(l.z),d=s.round().equal(3).select(f.sin().mul(n.w),0);return B("Citadel",e,ke(...r,ae,V,q(n.xyz),q(o.rgb.max(.001).pow(2.2)),q(s),q(i)),{side:Q,positionNode:l.add(A(.09,0,.077).mul(d))})}function bt(e,r,a,n,o){let s=[a,_(a),n],i=K.mul(C(M,0)),l=B("Sky",new at(2,2,2),(o.sky??Le)(...s,q(M)),{vertexNode:H.mul(C(i.xyz,1)).xyww,side:st,depthWrite:!1});l.frustumCulled=!1,l.renderOrder=1;let f=(o.wall??gt)(e,s,n),d=M,p=Ie.element(0),c=A(p.x.add(1e-5),0,p.z).normalize().mul(j().x.mul(.55)).add(A(0,j().y.sub(.023),0)),h=B("Braziers",Xe(r),Fe(...s,j(),$("seed","float")),{...me,side:Q,forceSinglePass:!0,positionNode:d.add(c.mul($("flameSize","float")))}),g=new fe().add(f,l,h);return o.decorate?.(g,s),g}function pe(e){let r=new de(1,1),a=new rt;return a.setIndex(r.index),a.setAttribute("position",r.attributes.position),a.setAttribute("center",new le(e.attributes.position.array,3)),a.setAttribute("spark",new le(e.attributes.spark.array,e.attributes.spark.itemSize)),a.instanceCount=e.attributes.position.count,a}function xt(e,r){let a=pe(Ke(e)),n=$("spark","vec4"),o=r.mul(n.x).add(n.y).fract(),s=o.mul(4).add(n.y.mul(31)),i=o.mul(.56).add(.3),l=A(s.sin().mul(i),o.mul(n.z),s.cos().mul(i)),f=K.mul(C($("center","vec3").add(l),1)),d=f.z.negate(),p=H.mul(f),c=n.w.mul(G.y).mul(H.element(1).y).div(d.max(.5)).clamp(1,9),h=s.mul(6).add(r.mul(9)).sin().mul(.26).add(.74),g=q(o.mul(Math.PI).sin().mul(h).mul(d.smoothstep(.3,3.7))),v=M.xy.mul(2),b=q(v),y=b.dot(b).oneMinus().max(0).pow(2),u=B("Embers",a,C(A(4.8,1.03,.094).mul(y).mul(g),1),{...me,vertexNode:C(p.xy.add(v.mul(c).mul(p.w).div(G)),p.zw)});return u.frustumCulled=!1,u}async function yt(e,r,a={}){let[{walls:n,fires:o},s]=await Promise.all([(a.build??Ye)(),vt(new ot,ht("basalt"))]);s.colorSpace=lt,s.flipY=!1,s.wrapS=s.wrapT=it,s.anisotropy=Math.min(8,r.getMaxAnisotropy());let i=L(0),l=oe(Qe()),f=bt(n,o,l,i,a),d=new Re(256,{type:ft,generateMipmaps:!0,minFilter:nt}),{environment:p,environmentIntensity:c,fog:h}=e,{groundOffset:g}=e.userData,v=Ze(e),b=L(new J(100,0,100)),y=L(new J(100,0,100)),u=L(new J),x=L(new J),z=Array.from({length:3},()=>L(new ee(0,0,0,0))),F=L(0),w=Array.from({length:a.contacts??6},()=>new ee(0,0,0,0)),S=0,P=oe(s),T=Me(d.texture),U=Ne(v.moon);v.moon.shadow.shadowNode=U;let E=a.ground??new de(50,50).rotateX(-Math.PI/2),I=B("Basalt",E,(a.floor??Se)(l,_(l),i,P,_(P),T,_(T),ae,V,r.shadowMap.enabled?U.r:1,b,y,u,x,...z,F,...w.map(m=>L(m))));I.receiveShadow=!0,e.userData.groundOffset=I.position.y=-.009;let R=xt(o,i);function W(){for(let m of[f,I,R])m.removeFromParent(),m.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()});e.remove(...v.lights),Object.assign(e,{environment:p,environmentIntensity:c,fog:h}),g===void 0?delete e.userData.groundOffset:e.userData.groundOffset=g,U.dispose(),d.dispose(),s.dispose(),l.value.dispose()}try{let m=new ce;m.background=new dt(1517110),m.add(f);let t=new ct(.1,92,d);t.position.y=1,t.update(r,m)}catch(m){throw W(),m}return e.environment=d.texture,e.environmentIntensity=.57,e.add(f,I,R),{dispose:W,noise:l,setShadowSize(m){v.moon.shadow.mapSize.set(m,m)},setLight(m,t){u.value.copy(m),x.value.copy(t)},drawReflectedCast(m){let t=v.moon.shadow,k=t.autoUpdate;t.autoUpdate=!1,f.visible=I.visible=R.visible=!1;try{r.render(e,m)}finally{f.visible=I.visible=R.visible=!0,t.autoUpdate=k}},update(m,t,k,O,D,Z,re){if(F.value=re?1:0,re&&Z.sampleContacts(w),m<i.value)for(let he of z)he.value.w=0;i.value=m,O&&b.value.fromArray(O),D&&y.value.fromArray(D),v.update(k,m)},impact(m,t,k,O){z[S].value.set(m,t,k,O),S=(S+1)%z.length}}}var ue={transparent:!0,blending:ne,depthWrite:!1,fog:!1},wt=N(`
  fn forgeDiadem(flare: f32, height: f32, pixel: vec2f, heat: f32, t: f32, shown: f32) -> vec4f {
    let threshold = fract(52.982*fract(dot(floor(pixel),vec2f(.06711056,.00583715))));
    if (shown < .995 && threshold > shown) { discard; }
    let glow = .83 + .17*sin(6.*height + t*3.4);
    let alloy = vec3f(.12,.09,.085)*flare;
    let vein = smoothstep(.43,1.,flare);
    return vec4f(alloy + vec3f(1.,.049,.003)*vein*(.24+.59*heat)*glow,1.);
  }`);function zt(e,r,a,n){let o=M,s=Y(.62,.78,o.xy.length()).mul(.21).add(.13).mul(r).add(1);e.material.dispose(),e.material=Object.assign(new te,{fog:!1,side:Q,positionNode:A(o.xy.mul(s),o.z),fragmentNode:wt($("facet","float"),q(o.y),Oe.xy,r,a,n)})}var kt=N(`
  fn forgeMantle(n: texture_2d<f32>, s: sampler, pos: vec3f, heat: f32, t: f32, shown: f32) -> vec4f {
    let stream = vec2f(73.*pos.z, t*-3.1);
    let coord = pos.xy*vec2f(2.,3.);
    let bend = .61*(forgeField(n,s,coord+stream)-.5);
    let noise = .63*forgeField(n,s,coord*2.+stream) + .37*forgeField(n,s,coord*4.+2.*stream);
    let h = pos.y;
    let body = 1.-abs(pos.x+bend*h)-h*1.22+.9*(noise-.5);
    let wisp = smoothstep(.065,.71,body);
    let margin = smoothstep(.0,.24,h)*(1.-smoothstep(.62,1.,abs(pos.x)))*(1.-smoothstep(.71,1.,h));
    let flame = mix(vec3f(.68,.014,.001),vec3f(1.82,.16,.007),wisp*wisp);
    return vec4f(flame*wisp*margin*(.34+.38*heat)*shown,1.);
  }`,[qe]);function Lt(e,r,a,n,o){let{uLeft:s,uRight:i,uFacing:l}=e.material.uniforms,f=L(s.value),d=L(i.value),p=L(l.value),c=M,h=c.z.sub(2).mul(.5),g=Y(.2,.94,r),v=De(d,f,h.mul(.74).add(.5)).sub(p.mul(.29)),b=f.sub(d).mul(h).mul(g.mul(.18).add(.25)).sub(p.mul(.24)).add(A(0,g.mul(.54).add(.76),0)),y=K.mul(C(v.add(b.mul(c.y)),1)),u=C(c.x.mul(g.mul(.12).add(.17)),0,0,0);e.material.dispose(),e.material=Object.assign(new te,ue,{vertexNode:H.mul(y.add(u)),fragmentNode:kt(o,_(o),q(c),r,a,n)})}function Ft(e,r,a,n){let o=pe(e.geometry),s=o.attributes.center.setUsage(mt),i=$("spark","vec3"),l=a.mul(1.34).add(i.x).fract(),f=r.mul(.69).add(.31),d=$("center","vec3").add(l.mul(A(i.y.mul(64).add(l).sin().mul(.32),i.y.add(.41).mul(f),i.z.mul(54).add(l).cos().mul(.32)))),p=K.mul(C(d,1)),c=p.z.negate(),h=H.mul(p),g=G.y.mul(.026).mul(i.z.add(.31)).mul(H.element(1).y).div(c.max(.5)).clamp(1,12),v=q(l.mul(Math.PI).sin().mul(f).mul(n).mul(Y(.5,2.1,c))),b=M.xy.mul(2),y=q(b),u=y.dot(y).oneMinus().max(0).pow(2),x=B(e.name,o,C(A(1.65,.13,.008).mul(v).mul(u),1),{...ue,vertexNode:C(h.xy.add(b.mul(g).mul(h.w).div(G)),h.zw)});x.frustumCulled=!1,e.parent.add(x),e.removeFromParent(),e.material.dispose(),e.geometry.dispose();let z=e.geometry.attributes.position,F=-1;return()=>{x.visible=e.visible,F!==z.version&&(s.needsUpdate=!0),F=z.version}}function St(e,r,a,n,o,s){let i=new fe,l=We(i,{uHeat:r,uPulse:a,uShown:n,uNoise:o},s);zt(i.getObjectByName("Warden crown"),r,a,n);let f;return s||(Lt(i.getObjectByName("Warden mantle fire"),r,a,n,o),f=Ft(i.getObjectByName("Warden sparks"),r,a,n)),e.add(i),{update(d,p){l(d,p),f?.()},dispose(){i.removeFromParent();for(let d of i.children)d.material.dispose(),d.geometry.dispose()}}}var se=N(`
  fn forgePressure(p: vec2f, impulse: vec4f) -> f32 {
    let d = distance(p, impulse.xy) - impulse.z;
    let ring = 1. - smoothstep(0., 3.6, abs(d + .75));
    return impulse.w * ring * ring;
  }`),qt=N(`
  fn forgeDusk(n: texture_2d<f32>, s: sampler, t: f32, pos: vec3f, heat: f32) -> vec4f {
    let ray = normalize(pos);
    let y = max(ray.y, -.12);
    let q = ray.xz / (.26 + y);
    let shift = t * vec2f(.017,-.011);
    let bank = forgeCloud(n,s,q*1.43 + shift + forgeCloud(n,s,q*3.28 + shift*1.36));
    let ash = smoothstep(.28,.7,bank);
    let blue = mix(vec3f(.057,.06,.14),vec3f(.006,.013,.048),smoothstep(.12,.69,y));
    let dusk = mix(vec3f(.19,.055,.034),vec3f(.119,.043,.069),smoothstep(-.02,.2,y));
    let band = 1.-smoothstep(.033,.29,y+.224*(bank-.5));
    var col = mix(blue,dusk,band)*(.36+.83*ash);
    col += vec3f(.059,.023,.009)*forgeField(n,s,q*vec2f(1.7,3.8)+shift)*band*(.58+.5*heat);
    let d = distance(ray,normalize(vec3f(.42,.277,-1.)));
    let corona = vec3f(1.,.281,.057)*(.36+.64*ash);
    col += corona*(.0031/(.024+d*d)+.52*exp(-158.*abs(d-.072)));
    return vec4f(mix(vec3f(.032,.021,.055),col,smoothstep(.069,.073,d)),1.);
  }`,[X]),Pt=N(`
  fn forgeLava(n: texture_2d<f32>, s: sampler, t: f32, lake: vec2f,
    heat: f32, impulse: vec4f) -> vec4f {
    let p = lake * .77;
    let wind = vec2f(.055,-.095) * t;
    let drift = forgeCloud(n,s,p + wind);
    let value = forgeCloud(n,s,2.92 * p + 2.32 * drift - wind * 1.13);
    let lines = 1. - smoothstep(.01,.088,abs(value-.54));
    var color = mix(vec3f(.087,.004,.008),vec3f(1.12,.102,.009),smoothstep(.32,.74,drift));
    color += vec3f(2.71,.68,.065)*lines*lines*(.26+.74*drift);
    color += forgePressure(lake, impulse) * vec3f(2.46,.32,.016)*(.46+.54*lines);
    color *= (1. - smoothstep(16.8,26.,length(lake))) * (.88+.64*heat);
    return vec4f(color,1.);
  }`,[X,se]),$t=N(`
  fn forgeVault(n: texture_2d<f32>, s: sampler, t: f32, eye: vec3f,
    p: vec3f, normal: vec3f, pigment: vec4f, board: vec2f, heat: f32, impulse: vec4f) -> vec4f {
    let face = normalize(normal);
    let kind = pigment.w;
    let coord = p.xz + vec2f(.23,-.87)*p.y;
    let grain = forgeField(n,s,coord*37.);
    let soot = forgeField(n,s,coord*1.2)*.67 + forgeField(n,s,vec2f(coord.x*7.4,p.y*1.84))*.33;
    let veil = forgeField(n,s,coord*.32+vec2f(t*.024,-t*.037));
    let mortarWidth = fwidth(p.y);
    let fluteWidth = fwidth(board.x);
    if (kind > 4.5) {
      let reach = length(p.xz);
      let depth = smoothstep(29.,93.,reach);
      let elevation = p.y/max(1.,reach);
      let incline = .5+.5*dot(face,vec3f(-.41,.26,-.87));
      let fog = 1.-smoothstep(.009,.205,elevation+.13*(veil-.5));
      let rock = mix(vec3f(.008,.009,.021),vec3f(.044,.038,.076),depth) * (.55+.67*incline+.25*veil);
      let air = mix(vec3f(.071,.029,.037),vec3f(.146,.052,.043),depth);
      var skyline = mix(rock, air, (.19+.67*fog)*(.59+.53*veil));
      if (kind < 5.5) {
        let edge = smoothstep(.88,.98,abs(sin(p.y*3.62)));
        skyline *= .77+.34*soot+.12*edge;
        skyline += vec3f(.305,.081,.011)*smoothstep(.4,.85,pigment.r)*(.63+.37*veil);
      }
      return vec4f(skyline,1.);
    }
    let moon = max(0.,dot(face,vec3f(-.412,.71,-.571)));
    let side = 1. - min(1.,abs(dot(face,normalize(eye - p))));
    let fire = exp(-.16*abs(p.y-.18)) * (.43+.57*max(0.,-face.y));
    let pool = .33 + .67 * pow(abs(sin(6.*atan2(p.x,p.z+.0001))),12.);
    let wind = 1. + .074*sin(7.8*t+coord.x) - .03*cos(12.1*t-coord.y);
    let key = vec3f(.079,.128,.256)*(.43+moon+.71*side*side)
            + vec3f(.85,.189,.024)*wind*fire*pool*(1.+.4*heat);
    var stone = pigment.rgb*key*(.38+.87*soot+.27*grain);
    if (kind > 3.5) {
      let flow = board * .93 - vec2f(.29,1.3)*t;
      let eddy = textureSampleLevel(n,s,flow*1.6/256.,0.).r;
      let q = (flow + eddy)/256.;
      let turn = mat2x2f(1.72,1.25,-1.25,1.72);
      let plume = .56*textureSampleLevel(n,s,q,0.).r + .28*textureSampleLevel(n,s,turn*q,0.).r
                + .16*textureSampleLevel(n,s,turn*(turn*q),0.).r;
      let shell = smoothstep(0.,3.6,length(board));
      let heart = smoothstep(.27,.8,plume + .19 - .14*shell);
      var molten = mix(vec3f(.42,.014,.002),vec3f(3.6,.322,.016),heart);
      molten += vec3f(4.2,1.96,.3) * pow(heart,3.) * (1. - .84*shell);
      stone = molten * (.354 + .169*heat) * wind;
    } else if (kind > 2.5) {
      stone += pigment.rgb*(.65+.21*sin(board.x*15.)+.11*grain)*vec3f(.54,.22,.17);
    } else if (kind > 1.5) {
      stone = vec3f(2.32,.39,.048) * (.51 + .22*grain + .26*soot) * wind * (1.+.37*heat);
    } else {
      let rise = p.y*1.62+.023*(soot-.5);
      let row = abs(fract(rise+.5)-.5);
      let seam = min(row,.88*abs(fract(.78*board.x + floor(rise)*.5)-.5));
      let mortar = 1.-smoothstep(.004,.023+mortarWidth,seam);
      let flute = pow(.5+.5*cos(28.*board.x),3.) * (1.-smoothstep(.042,.14,fluteWidth));
      let cuff = 1.-smoothstep(.01,.044,abs(abs(fract(.51*p.y)-.5)-.414));
      let cut = (1.-smoothstep(.31,.9,abs(face.y)))*(.22+.71*smoothstep(1.52,2.4,p.y));
      let carving = vec3f(1.-(.59*mortar+.35*flute)*cut)+vec3f(.37,.16,.029)*cuff*cut;
      if (kind > .5) {
        stone += pigment.rgb*(.126+.38*moon+.4*side*side)*(.58+.56*grain);
        stone *= mix(vec3f(1.),carving,.38);
      } else { stone *= carving; }
    }
    let surge = forgePressure(p.xz, impulse) * exp(-.38*max(0.,p.y));
    stone += surge * vec3f(1.,.109,.006) * (.19 + .54*soot + .24*kind);
    let mist = vec3f(.031,.024,.058) + vec3f(.097,.022,.006)*fire*(.3+.7*pool)*(.45+.8*veil);
    return vec4f(mix(stone,mist,.42*smoothstep(8.,51.,distance(eye,p))),1.);
  }`,[X,se]),Ct=N(`
  fn forgeLine(d: f32, width: f32, aa: f32) -> f32 {
    return min(1.,width/aa)*(1.-smoothstep(max(0.,width-aa),width+aa,abs(d)));
  }`),At=N(`
  fn forgeCompass(r: f32, turn: f32, aa: f32) -> vec3f {
    let sector = turn*12.;
    let phase = floor(sector+.5);
    let angle = (sector-phase)*.5235987756;
    let x = cos(angle)*r;
    let y = sin(angle)*r;
    let side = abs(y);
    let ridge = 5.36-3.06*fract(phase*.5);
    let ray = side - min((x-1.19)*.25,(ridge-x)*.35/(ridge-2.6));
    let leaf = forgeLine(ray,.017,aa);
    let facet = (1.-smoothstep(-aa,aa,ray))*(.3+.68*smoothstep(-aa,aa,y));
    let ring = min(abs(r-5.74),abs(r-11.83));
    let rail = min(abs(ring-.138),abs(ring-.267));
    let inner = min(abs(r-.84),abs(r-1.06));
    let cut = min(abs(ray),min(rail,min(inner,ring)));
    let outer = abs(x-11.45)+side*.63-.42;
    let filigree = max(forgeLine(outer,.026,aa),forgeLine(outer+.186,.023,aa));
    let dash = abs(fract(sector * 6.+.5)-.5)*r*.08726646;
    let teeth = forgeLine(dash,.036,aa)*forgeLine(ring-.191,.074,aa);
    var brass = max(leaf,forgeLine(ring,.032,aa));
    brass = max(brass,max(forgeLine(inner,.019,aa),forgeLine(rail,.012,aa)));
    brass = max(brass,max(teeth,filigree));
    return vec3f(brass,facet,forgeLine(cut,.069,aa));
  }`,[Ct]),It=N(`
  fn forgePaving(n: texture_2d<f32>, s: sampler, t: f32,
    stone: texture_2d<f32>, rock: sampler, reflection: texture_cube<f32>, probe: sampler,
    eye: vec3f, point: vec3f, visibility: f32, hero: vec3f, boss: vec3f,
    lightPosition: vec3f, lightRgb: vec3f, q0: vec4f, q1: vec4f, q2: vec4f,
    contacts: f32, heelL: vec4f, toeL: vec4f, heelR: vec4f, toeR: vec4f,
    headA: vec4f, headB: vec4f, bossL: vec4f, ballL: vec4f, bossR: vec4f, ballR: vec4f,
    heat: f32, impulse: vec4f) -> vec4f {
    let p = point.xz;
    let r = length(p);
    let angle = atan2(p.y,p.x+.00001)/6.2831853;
    let aa = max(.001,.54*max(length(dpdx(p)),length(dpdy(p))));
    let row = floor(r/1.46);
    let count = 4.*(row+1.);
    let arc = abs(fract(angle*count+fract(row*.5))-.5)*r*6.2831853/count;
    let seam = min(arc,abs(fract(r/1.46+.5)-.5)*1.46);
    let gap = forgeLine(seam,.016,aa)*smoothstep(.78,1.44,r);
    let coord = p*.142;
    let h = textureSample(stone,rock,coord).g;
    let d = vec2f(.00104,0.);
    let slope = h - vec2f(textureSample(stone,rock,coord+d).g,textureSample(stone,rock,coord+d.yx).g);
    let grit = forgeField(n,s,p*44.);
    let wear = .57*forgeField(n,s,p*.92)+.43*forgeField(n,s,p*4.31);
    let polish = smoothstep(.25,.78,.4*forgeField(n,s,p*.35)+.6*wear+.1*grit);
    let normal = normalize(vec3f(slope.x*3.71,1.,slope.y*3.71));
    let view = normalize(eye-point);
    let facet = normalize(mix(vec3f(0.,1.,0.),normal,.35-.21*polish));
    let fresnel = pow(1.-saturate(dot(view,facet)),3.);
    let ray = reflect(-view,facet);
    let along = dot(p,ray.xz);
    let scale = max(.0001,dot(ray.xz,ray.xz));
    let dist = (-along + sqrt(max(0.,along*along-scale*(dot(p,p)-18.5*18.5))))/scale;
    let dir = point+ray*dist-vec3f(0.,1.,0.);
    let reflected = min(vec3f(2.45),textureSampleBias(reflection,probe,vec3f(-dir.x,dir.yz),3.1-1.66*polish).rgb);
    let moon = vec3f(-.412,.71,-.571);
    let bright = max(0.,dot(moon,normal));
    let spec = pow(max(0.,dot(normalize(moon+view),normal)),18.+72.*polish);
    let shade = .15+.85*visibility;
    let rough = (.59+.54*grit+.34*wear)*(.021+.33*h);
    var basalt = vec3f(.36,.432,.65)*rough*(.46+bright*shade);
    let etch = forgeCompass(r,angle,aa);
    basalt *= (1.-.72*gap)*(1.-.59*etch.z);
    basalt += vec3f(.036,.059,.103)*spec*shade;
    basalt += reflected*(.055+.25*fresnel)*(.16+.84*polish);
    let gold = etch.x*smoothstep(.11,.47,.33*grit+.41*wear+2.*h);
    var brass = vec3f(.251,.114,.032)*shade*(.56+.57*bright+.51*grit+1.32*spec);
    brass += vec3f(.48,.29,.12)*reflected;
    var color = mix(basalt,brass,.9*gold+.095*etch.y*(1.-gold));
    color += forgeHammerLight(lightPosition,lightRgb,point,color,normal,ray,polish,fresnel,grit);
    color += forgePressure(p,impulse)*vec3f(1.,.127,.007)*(.72*gap+1.38*gold+.11*etch.y+.064*grit);
    color += vec3f(1.,.158,.008)*(.078+heat*.18)*exp(-1.94*abs(r-12.54));
    let delta = p-hero.xz;
    let offset = p-boss.xz;
    let ranges = vec2f(dot(delta,delta),dot(offset,offset));
    let height = max(vec2f(0.),vec2f(hero.y,boss.y))*1.4;
    let aura = exp(-ranges/vec2f(1.1664,2.4649)-height);
    color += vec3f(.097,.054,.016)*aura.x;
    color += vec3f(.246,.042,.006)*aura.y*(.79+.78*heat);
    var ao = vec2f(.78,.9)*exp(-ranges/vec2f(.3136,.8836)-height);
    if (contacts > .5) {
      let boots = max(forgeContact(p,heelL,toeL,.18),forgeContact(p,heelR,toeR,.18));
      let hammer = forgeContact(p,headA,headB,.48);
      let greaves = max(forgeContact(p,bossL,ballL,.31),forgeContact(p,bossR,ballR,.31));
      ao = max(ao*vec2f(.42,.59),vec2f(max(boots,hammer),greaves)*(.72+.17*shade));
    }
    color *= (1.-ao.x)*(1.-ao.y);
    let shocks = array<vec4f,3>(q0,q1,q2);
    for (var i=0; i<3; i++) {
      let quake = shocks[i];
      let age = t-quake.z;
      if (quake.w==0. || age<0. || age>2.65) { continue; }
      let radius = distance(p,quake.xy);
      let front = clamp(age*14.,.001,9.);
      let wave = (radius-front+.4*(wear-.5))/(.11+age*.31);
      let cracks = max(1.-smoothstep(.014,.048,h),gap);
      var flash = (1.-smoothstep(.0,.91,radius/front))*(.035+3.8*cracks);
      flash += exp(-wave*wave)*(1.-smoothstep(.12,.83,age))*(.043+1.2*cracks+.38*grit);
      let fire = select(vec3f(1.,.56,.17),vec3f(1.,.137,.016),quake.w>0.);
      color += fire*abs(quake.w)*exp(-1.31*age)*flash;
    }
    let mist = 1.-exp(-.012*max(0.,distance(eye,point)-5.));
    return vec4f(mix(color,vec3f(.057,.046,.078),mist),1.);
  }`,[X,At,se,Pe,$e]);function Rt(e,r){return{build:Te,ground:new ut(12.66,144).rotateX(-Math.PI/2),contacts:10,floor:(...a)=>It(...a,e,r),sky:(...a)=>qt(...a,e),wall(a,n,o){let s=$("finishData","vec4"),i=M,l=j().x.mul(4.6).add(j().y.mul(1.35)).add(o.mul(2.4)).sin(),f=s.w.equal(3).select(l.mul(.13).mul(Y(2.2,8.8,i.y).oneMinus()),0),d=i.xz.mul(f).div(i.xz.length().max(.01)),p=q(Be).mul(Ue);return B("Forge vault",a,$t(...n,ae,V,p,s,j(),e,r),{side:Q,positionNode:i.add(A(d.x,0,d.y))})},decorate(a,n){let o=new pt(10,31,96).rotateX(-Math.PI/2),s=B("Forge moat",o,Pt(...n,V.xz,e,r));s.renderOrder=.5,a.add(s)}}}function ve(e){let r=je(L(0)),a=e.backend?.device?.limits?.maxTextureDimension2D??0;return r.albedo=Je(a,Ve.value),r}async function Mt(e,r,a,n=ve(r)){let o=n.uniforms.uHeat,s=L(0),i=L(1),l=new ee(0,0,0,0),f=await yt(e,r,Rt(o,L(l))),d=St(e,o,s,i,f.noise,a),p,c=1;return{...f,bossFinish:n,impulse:l,update(h,g,v,b,y,u,x,z,F=1){let w=z.boss,S=p!==w||h<s.value;p=w;let P=((w.phase??1)-1)*.5;S?(o.value=P,c=1,l.w=0):(o.value=ie.damp(o.value,P,3.7,g),c=ie.damp(c,w.hp<=0?0:1,6.3,g)),s.value=h,i.value=c*F*(w.opacity??1),d.update(w,S),f.update(h,g,v,b,y,u,x)},dispose(){d.dispose(),f.dispose()}}}async function Yt(e,r,a,n,o){let{battle:s,library:i,graphics:l,body:f,accents:d,weaponFX:p}=n,{renderer:c,device:h,detach:g}=await Ce(e,o),{camera:v,reduced:b}=r,y=new ce,u=ge(a),x,z,F,w,S,P,T,U;function E(){g(),P?.dispose(),S?.dispose(),F?.dispose(),w?.dispose(),z?.dispose(),x?.dispose(),T?.dispose()}function I(t){P.setPixelLimit(t.pixels),x.setShadowSize(t.shadow),S.configure(t)}try{let t=ve(c),k=f(c,a),O=Mt(y,c,b,t).then(D=>{x=D});z=await be(y,i,k,t,s,b,O),w=xe(y,x,s),F=ye(y,s,d,p,b,{impact:w,impulse:x.impulse,noise:x.noise}),S=we(c,y,v,x,w,u),l.connect(c,void 0,{name:"WebGPU Ultra/"+h.adapterInfo?.architecture,timer:Ae(h,a.get("profile")==="1"?12:1)}),P=Ge(e,v,c,{setSize(){}},l.tier.pixels),I(l.tier),P.sync(),T=He(e),U=ze({renderer:c,device:h,pipeline:S,impact:w,reduced:b,flags:u},(D,Z)=>{F.prepare(()=>z.prepare(D),Z)})}catch(t){throw l.renderer&&l.dispose(),E(),await c.dispose(),t}let R=[],W=[];function m(t){w.update(c,s,l.tier,!b,v,u.particles),U.render(s,t)}return{dispose:E,readTargets(){let t=l.tier;return{renderer:"webgpu-ultra",width:e.width,height:e.height,hdr:!0,samples:0,taa:u.aa&&t.fxaa,fxaa:!u.aa&&t.fxaa,reflections:u.reflections&&t.shadow>=1024,ao:u.ao&&t.shadow>=1024,bloom:u.bloom&&t.bloom,fog:u.fog&&t.bloom,particles:u.particles&&!b&&!!w.fields}},prepare:U.prepare,sync(){let t=l.sample();t&&I(t);let k=P.sync();return k&&(l.reset(),S.reset()),k||!!t},redraw(){m(0)},reset(){F.reset(),S.reset()},render(t,k,O){let D=_e(t,k,r,z,null,O);Ee(t,x),R[0]=t.hero.x,R[1]=t.hero.y,R[2]=t.hero.z,W[0]=t.boss.x,W[1]=t.boss.y,W[2]=t.boss.z,x.update(t.visualTime,k,v,R,W,z,u.contacts,t,D),F.update(t.actors,t.events,k,v,t.clock,t.dangers),T.update(v,t.lock),m(k)}}}export{Yt as createCombatView};
