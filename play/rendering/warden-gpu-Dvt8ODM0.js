import{d as ge,f as be,g as xe,h as ye,c as we,j as ze}from"../characters/wardrobe-rig-DicbgXj9.js";import{d as ke,c as Le,e as Fe,h as Se,a as qe,b as Y,f as Pe,g as $e}from"../shaders/forge-wgsl-8_QEO6IN.js";import{a as Ce,p as Ae}from"./gpu-pipeline-B6MOcN72.js";import{Ca as te,R as $,ca as I,$ as ae,ea as G,O as q,l as A,ra as H,Z as J,m as C,Y as _,_ as Re,ha as T,W as E,q as L,pa as oe,Sa as Ne,ta as Ie,Ra as Me,Pa as M,K,X as Oe,I as De,ja as Be,ia as We}from"../vendor/three-webgpu-PtgnQ5_5.js";import{c as je,a as Ue,b as Te,e as _e,f as He,g as Ve}from"../effects/finishers-fUI5sfmO.js";import"../animation/hammer-CJK8SrP0.js";import"../animation/cloth-Bn4L_NZa.js";import"../combat/hazards-C4J18OXl.js";import{bossTexture as Xe}from"../config/quality-DURkD1ZO.js";import"../effects/impact-Bv749rdX.js";import"./visibility-C6wlmM6N.js";import{c as Ge,d as Ee,a as Ye,b as Je,e as Ke}from"../scenes/citadel-B9x6OShK.js";import"../shaders/forge-glsl-oIYKorNz.js";import"../effects/particles-DuP0CeB2.js";import"../animation/skeleton-B98BZmxi.js";import"../effects/weapon-trails-7n02anuC.js";import"../animation/locomotion-BKloZUni.js";import"../skills/projectiles-BWsKMmMW.js";import"../skills/techniques-CDYdUC9i.js";import"../config/paired-combos-DId94V1t.js";import"../combat/moves-BesihF7K.js";import"../combat/actions-B_0Or5yp.js";import{graphicsSettings as Qe}from"../config/graphics-CieHhv_S.js";import{observeViewport as Ze}from"./viewport-CkVHhtvM.js";import"../config/outfits-c6lINa3K.js";import"../skills/get-skills-lA5REEJ1.js";import"../effects/hammer-D11jkuo6.js";import"../skills/attack-preview-DnkyomeO.js";import"../effects/brush-strokes-BI9W2bb8.js";import{m as ne,nd as et,dd as tt,j as Q,Hd as at,i as rt,Tc as fe,Sd as de,Be as st,sd as le,qe as ot,Jb as lt,ia as it,qa as nt,za as ft,Ic as X,Mc as ee,Xc as me,Vc as dt,De as mt,nc as ct,Td as pt,Id as ut,Fc as ie}from"../vendor/three-webgl-CoCH-0n9.js";import"../combat/unit-CdcIwhuj.js";import"../animation/idle-CJiOQn_X.js";import{g as vt,j as ht}from"../core/assets-C0x2qK5r.js";import"../combat/mobility-DyRgzVts.js";import"../config/rules-DQTklLhL.js";import"../core/exports-DsRW2w44.js";var ce={transparent:!0,depthWrite:!1,blending:ne};function B(e,s,a,n={}){let o=Object.assign(new te,{name:e,fog:!1,fragmentNode:a},n),r=new et(s,o);return r.name=e,r}function gt(e,s,a){e.setAttribute("firelight",new tt(e.attributes.firelight.array,1)),e.attributes.finishData.normalized=!0;let n=$("surface","vec4"),o=$("finishData","vec4"),r=o.w.mul(255),i=$("firelight","float").pow(2).div(1024),l=I,f=a.mul(3).add(l.y.mul(3)).add(l.x).add(l.z),d=r.round().equal(3).select(f.sin().mul(n.w),0);return B("Citadel",e,ke(...s,ae,G,q(n.xyz),q(o.rgb.max(.001).pow(2.2)),q(r),q(i)),{side:Q,positionNode:l.add(A(.09,0,.077).mul(d))})}function bt(e,s,a,n,o){let r=[a,H(a),n],i=J.mul(C(I,0)),l=B("Sky",new at(2,2,2),(o.sky??Le)(...r,q(I)),{vertexNode:_.mul(C(i.xyz,1)).xyww,side:rt,depthWrite:!1});l.frustumCulled=!1,l.renderOrder=1;let f=(o.wall??gt)(e,r,n),d=I,p=Re.element(0),m=A(p.x.add(1e-5),0,p.z).normalize().mul(T().x.mul(.55)).add(A(0,T().y.sub(.023),0)),h=B("Braziers",Ge(s),Fe(...r,T(),$("seed","float")),{...ce,side:Q,forceSinglePass:!0,positionNode:d.add(m.mul($("flameSize","float")))}),g=new fe().add(f,l,h);return o.decorate?.(g,r),g}function pe(e){let s=new de(1,1),a=new st;return a.setIndex(s.index),a.setAttribute("position",s.attributes.position),a.setAttribute("center",new le(e.attributes.position.array,3)),a.setAttribute("spark",new le(e.attributes.spark.array,e.attributes.spark.itemSize)),a.instanceCount=e.attributes.position.count,a}function xt(e,s){let a=pe(Ee(e)),n=$("spark","vec4"),o=s.mul(n.x).add(n.y).fract(),r=o.mul(4).add(n.y.mul(31)),i=o.mul(.56).add(.3),l=A(r.sin().mul(i),o.mul(n.z),r.cos().mul(i)),f=J.mul(C($("center","vec3").add(l),1)),d=f.z.negate(),p=_.mul(f),m=n.w.mul(E.y).mul(_.element(1).y).div(d.max(.5)).clamp(1,9),h=r.mul(6).add(s.mul(9)).sin().mul(.26).add(.74),g=q(o.mul(Math.PI).sin().mul(h).mul(d.smoothstep(.3,3.7))),v=I.xy.mul(2),b=q(v),y=b.dot(b).oneMinus().max(0).pow(2),u=B("Embers",a,C(A(4.8,1.03,.094).mul(y).mul(g),1),{...ce,vertexNode:C(p.xy.add(v.mul(m).mul(p.w).div(E)),p.zw)});return u.frustumCulled=!1,u}async function yt(e,s,a={}){let[{walls:n,fires:o},r]=await Promise.all([(a.build??Ye)(),vt(new ot,ht("basalt"))]);r.colorSpace=lt,r.flipY=!1,r.wrapS=r.wrapT=it,r.anisotropy=Math.min(8,s.getMaxAnisotropy());let i=L(0),l=oe(Je()),f=bt(n,o,l,i,a),d=new Ne(256,{type:ft,generateMipmaps:!0,minFilter:nt}),{environment:p,environmentIntensity:m,fog:h}=e,{groundOffset:g}=e.userData,v=Ke(e),b=L(new X(100,0,100)),y=L(new X(100,0,100)),u=L(new X),x=L(new X),z=Array.from({length:3},()=>L(new ee(0,0,0,0))),F=L(0),w=Array.from({length:a.contacts??6},()=>new ee(0,0,0,0)),S=0,P=oe(r),U=Ie(d.texture),W=Me(v.moon);v.moon.shadow.shadowNode=W;let V=a.ground??new de(50,50).rotateX(-Math.PI/2),R=B("Basalt",V,(a.floor??Se)(l,H(l),i,P,H(P),U,H(U),ae,G,s.shadowMap.enabled?W.r:1,b,y,u,x,...z,F,...w.map(c=>L(c))));R.receiveShadow=!0,e.userData.groundOffset=R.position.y=-.009;let N=xt(o,i);function j(){for(let c of[f,R,N])c.removeFromParent(),c.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()});e.remove(...v.lights),Object.assign(e,{environment:p,environmentIntensity:m,fog:h}),g===void 0?delete e.userData.groundOffset:e.userData.groundOffset=g,W.dispose(),d.dispose(),r.dispose(),l.value.dispose()}try{let c=new me;c.background=new dt(1517110),c.add(f);let t=new mt(.1,92,d);t.position.y=1,t.update(s,c)}catch(c){throw j(),c}return e.environment=d.texture,e.environmentIntensity=.57,e.add(f,R,N),{dispose:j,noise:l,setShadowSize(c){v.moon.shadow.mapSize.set(c,c)},setLight(c,t){u.value.copy(c),x.value.copy(t)},drawReflectedCast(c){let t=v.moon.shadow,k=t.autoUpdate;t.autoUpdate=!1,f.visible=R.visible=N.visible=!1;try{s.render(e,c)}finally{f.visible=R.visible=N.visible=!0,t.autoUpdate=k}},update(c,t,k,O,D,Z,se){if(F.value=se?1:0,se&&Z.sampleContacts(w),c<i.value)for(let he of z)he.value.w=0;i.value=c,O&&b.value.fromArray(O),D&&y.value.fromArray(D),v.update(k,c)},impact(c,t,k,O){z[S].value.set(c,t,k,O),S=(S+1)%z.length}}}var ue={transparent:!0,blending:ne,depthWrite:!1,fog:!1},wt=M(`
  fn forgeDiadem(flare: f32, height: f32, pixel: vec2f, heat: f32, t: f32, shown: f32) -> vec4f {
    let threshold = fract(52.982*fract(dot(floor(pixel),vec2f(.06711056,.00583715))));
    if (shown < .995 && threshold > shown) { discard; }
    let glow = .83 + .17*sin(6.*height + t*3.4);
    let alloy = vec3f(.12,.09,.085)*flare;
    let vein = smoothstep(.43,1.,flare);
    return vec4f(alloy + vec3f(1.,.049,.003)*vein*(.24+.59*heat)*glow,1.);
  }`);function zt(e,s,a,n){let o=I,r=K(.62,.78,o.xy.length()).mul(.21).add(.13).mul(s).add(1);e.material.dispose(),e.material=Object.assign(new te,{fog:!1,side:Q,positionNode:A(o.xy.mul(r),o.z),fragmentNode:wt($("facet","float"),q(o.y),Oe.xy,s,a,n)})}var kt=M(`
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
  }`,[qe]);function Lt(e,s,a,n,o){let{uLeft:r,uRight:i,uFacing:l}=e.material.uniforms,f=L(r.value),d=L(i.value),p=L(l.value),m=I,h=m.z.sub(2).mul(.5),g=K(.2,.94,s),v=De(d,f,h.mul(.74).add(.5)).sub(p.mul(.29)),b=f.sub(d).mul(h).mul(g.mul(.18).add(.25)).sub(p.mul(.24)).add(A(0,g.mul(.54).add(.76),0)),y=J.mul(C(v.add(b.mul(m.y)),1)),u=C(m.x.mul(g.mul(.12).add(.17)),0,0,0);e.material.dispose(),e.material=Object.assign(new te,ue,{vertexNode:_.mul(y.add(u)),fragmentNode:kt(o,H(o),q(m),s,a,n)})}function Ft(e,s,a,n){let o=pe(e.geometry),r=o.attributes.center.setUsage(ct),i=$("spark","vec3"),l=a.mul(1.34).add(i.x).fract(),f=s.mul(.69).add(.31),d=$("center","vec3").add(l.mul(A(i.y.mul(64).add(l).sin().mul(.32),i.y.add(.41).mul(f),i.z.mul(54).add(l).cos().mul(.32)))),p=J.mul(C(d,1)),m=p.z.negate(),h=_.mul(p),g=E.y.mul(.026).mul(i.z.add(.31)).mul(_.element(1).y).div(m.max(.5)).clamp(1,12),v=q(l.mul(Math.PI).sin().mul(f).mul(n).mul(K(.5,2.1,m))),b=I.xy.mul(2),y=q(b),u=y.dot(y).oneMinus().max(0).pow(2),x=B(e.name,o,C(A(1.65,.13,.008).mul(v).mul(u),1),{...ue,vertexNode:C(h.xy.add(b.mul(g).mul(h.w).div(E)),h.zw)});x.frustumCulled=!1,e.parent.add(x),e.removeFromParent(),e.material.dispose(),e.geometry.dispose();let z=e.geometry.attributes.position,F=-1;return()=>{x.visible=e.visible,F!==z.version&&(r.needsUpdate=!0),F=z.version}}function St(e,s,a,n,o,r){let i=new fe,l=je(i,{uHeat:s,uPulse:a,uShown:n,uNoise:o},r);zt(i.getObjectByName("Warden crown"),s,a,n);let f;return r||(Lt(i.getObjectByName("Warden mantle fire"),s,a,n,o),f=Ft(i.getObjectByName("Warden sparks"),s,a,n)),e.add(i),{update(d,p){l(d,p),f?.()},dispose(){i.removeFromParent();for(let d of i.children)d.material.dispose(),d.geometry.dispose()}}}var re=M(`
  fn forgePressure(p: vec2f, impulse: vec4f) -> f32 {
    let d = distance(p, impulse.xy) - impulse.z;
    let ring = 1. - smoothstep(0., 3.6, abs(d + .75));
    return impulse.w * ring * ring;
  }`),qt=M(`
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
  }`,[Y]),Pt=M(`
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
  }`,[Y,re]),$t=M(`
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
  }`,[Y,re]),Ct=M(`
  fn forgeLine(d: f32, width: f32, aa: f32) -> f32 {
    return min(1.,width/aa)*(1.-smoothstep(max(0.,width-aa),width+aa,abs(d)));
  }`),At=M(`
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
  }`,[Ct]),Rt=M(`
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
  }`,[Y,At,re,Pe,$e]);function Nt(e,s){return{build:Ue,ground:new ut(12.66,144).rotateX(-Math.PI/2),contacts:10,floor:(...a)=>Rt(...a,e,s),sky:(...a)=>qt(...a,e),wall(a,n,o){let r=$("finishData","vec4"),i=I,l=T().x.mul(4.6).add(T().y.mul(1.35)).add(o.mul(2.4)).sin(),f=r.w.equal(3).select(l.mul(.13).mul(K(2.2,8.8,i.y).oneMinus()),0),d=i.xz.mul(f).div(i.xz.length().max(.01)),p=q(Be).mul(We);return B("Forge vault",a,$t(...n,ae,G,p,r,T(),e,s),{side:Q,positionNode:i.add(A(d.x,0,d.y))})},decorate(a,n){let o=new pt(10,31,96).rotateX(-Math.PI/2),r=B("Forge moat",o,Pt(...n,G.xz,e,s));r.renderOrder=.5,a.add(r)}}}function ve(e){let s=Te(L(0)),a=e.backend?.device?.limits?.maxTextureDimension2D??0;return s.albedo=Xe(a,Qe.value),s}async function It(e,s,a,n=ve(s)){let o=n.uniforms.uHeat,r=L(0),i=L(1),l=new ee(0,0,0,0),f=await yt(e,s,Nt(o,L(l))),d=St(e,o,r,i,f.noise,a),p,m=1;return{...f,bossFinish:n,impulse:l,update(h,g,v,b,y,u,x,z,F=1){let w=z.boss,S=p!==w||h<r.value;p=w;let P=((w.phase??1)-1)*.5;S?(o.value=P,m=1,l.w=0):(o.value=ie.damp(o.value,P,3.7,g),m=ie.damp(m,w.hp<=0?0:1,6.3,g)),r.value=h,i.value=m*F*(w.opacity??1),d.update(w,S),f.update(h,g,v,b,y,u,x)},dispose(){d.dispose(),f.dispose()}}}async function ga(e,s,a,n,o){let{battle:r,library:i,graphics:l,body:f,accents:d,weaponFX:p}=n,{renderer:m,device:h,detach:g}=await Ce(e,o),{camera:v,reduced:b}=s,y=new me,u=ge(a),x,z,F,w,S,P,U,W;function V(){g(),P?.dispose(),S?.dispose(),F?.dispose(),w?.dispose(),z?.dispose(),x?.dispose(),U?.dispose()}function R(t){P.setPixelLimit(t.pixels),x.setShadowSize(t.shadow),S.configure(t)}try{let t=ve(m),k=f(m,a),O=It(y,m,b,t).then(D=>{x=D});z=await be(y,i,k,t,r,b,O),w=xe(y,x,r),F=ye(y,r,d,p,b,{impact:w,impulse:x.impulse,noise:x.noise}),S=we(m,y,v,x,w,u),l.connect(m,void 0,{name:"WebGPU Ultra/"+h.adapterInfo?.architecture,timer:Ae(h,a.get("profile")==="1"?12:1)}),P=Ze(e,v,m,{setSize(){}},l.tier.pixels),R(l.tier),P.sync(),U=_e(e),W=ze({renderer:m,device:h,pipeline:S,impact:w,reduced:b,flags:u},(D,Z)=>{F.prepare(()=>z.prepare(D),Z)})}catch(t){throw l.renderer&&l.dispose(),V(),await m.dispose(),t}let N=[],j=[];function c(t){w.update(m,r,l.tier,!b,v,u.particles),W.render(r,t)}return{dispose:V,readTargets(){let t=l.tier;return{renderer:"webgpu-ultra",width:e.width,height:e.height,hdr:!0,samples:0,taa:u.aa&&t.fxaa,fxaa:!u.aa&&t.fxaa,reflections:u.reflections&&t.shadow>=1024,ao:u.ao&&t.shadow>=1024,bloom:u.bloom&&t.bloom,fog:u.fog&&t.bloom,particles:u.particles&&!b&&!!w.fields}},prepare:W.prepare,sync(){let t=l.sample();t&&R(t);let k=P.sync();return k&&(l.reset(),S.reset()),k||!!t},redraw(){c(0)},reset(){F.reset(),S.reset()},render(t,k,O){let D=He(t,k,s,z,null,O);Ve(t,x),N[0]=t.hero.x,N[1]=t.hero.y,N[2]=t.hero.z,j[0]=t.boss.x,j[1]=t.boss.y,j[2]=t.boss.z,x.update(t.visualTime,k,v,N,j,z,u.contacts,t,D),F.update(t.actors,t.events,k,v,t.clock,t.dangers),U.update(v,t.lock),c(k)}}}export{ga as createCombatView};
