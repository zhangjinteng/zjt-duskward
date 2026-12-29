import{Xa as We,m as S,R as T,ca as Q,e as Z,j as $,l as f,K as v,I as k,ha as j,E as ne,pa as ze,la as O,U as Me,d as Te,P as R,qa as pe,k as he,za as Ve,ja as He,ka as _e,Ta as Ne,Va as Y,ga as F,va as ee,B as ce,f as P,ya as Be,xa as Ae,z as Se,X as Qe,q as G,Wa as Ye,wa as Fe,Pa as C,s as se,ea as Xe,ma as Ke,La as ve,Ca as je,Z as Je,Y as Pe,O as Ee,ba as Ze}from"../vendor/three-webgpu-PtgnQ5_5.js";import{a as et}from"../animation/cloth-Bn4L_NZa.js";import{a as Ue}from"../animation/skeleton-B98BZmxi.js";import{d as tt}from"../effects/hammer-D11jkuo6.js";import{j as ge,m as xe,r as Ge,q as te,d as V,e as lt}from"../effects/brush-strokes-BI9W2bb8.js";import{e as at,_ as st,Qc as rt,Ic as H,m as Ie,Vc as $e,Gc as ot,Ma as it,we as nt,ue as ct,Mc as fe,Be as ft,Sd as dt,j as ut,nd as mt}from"../vendor/three-webgl-CoCH-0n9.js";import{weaponLook as pt}from"../config/rules-DQTklLhL.js";async function Qt(a,s,t=new We({canvas:a,powerPreference:"high-performance",alpha:!1})){try{if(await t.init(),!t.backend.isWebGPUBackend)throw new Error("No WebGPU adapter")}catch(e){throw await t.dispose().catch(()=>{}),e}let l=t.backend.device,n=e=>s(e.error);t.onDeviceLost=s,l.addEventListener("uncapturederror",n,{once:!0}),t.shadowMap.enabled=!0,t.shadowMap.type=at,t.toneMapping=st,t.toneMappingExposure=1.05;function o(){t.onDeviceLost=()=>{},l.removeEventListener("uncapturederror",n)}return{device:l,renderer:t,detach:o}}function ye(a,s,t,l){let n=Math.max(0,s.y-t),o=Math.max(0,1-n/l);a.set(s.x,n,s.z,o*o)}function Yt(a){let s=new rt,t=new H,l;return(n,o)=>{l?.parent!==a&&(l=a.getObjectByName("preview-hammer"));let e=l?.children[0];if(!l?.visible||!e?.visible){n[4].setScalar(0),n[5].setScalar(0);return}s.multiplyMatrices(l.matrix,e.matrix).multiply(e.children[0].matrix),ye(n[4],t.set(-.24,.86,0).applyMatrix4(s),o+.22,.52),ye(n[5],t.set(.24,.86,0).applyMatrix4(s),o+.22,.52)}}var be=([a,s,t,l])=>S(s,t,l,a);function ht(a,s,t,l){let n=T("bootPlant","vec2"),o=Q,e=l?t.equal(0).or(t.equal(4)):t.lessThan(.5);Z(e.and(o.y.lessThan(.21)).and(n.x.greaterThan(0)),()=>{let r=o.z.lessThan(0).select(be(ge.foot_l),be(ge.foot_r)),i=s(r.w,0),c=s(r.w,2),d=S(r.xyz,1),u=$(i.dot(d),c.dot(d)),m=$(i.x,c.x),h=m.dot(m).greaterThan(1e-5).select(m.normalize(),$(1,0)),g=$(h.y.negate(),h.x),p=l?o.z.lessThan(0).select(f(...xe.foot_l),f(...xe.foot_r)):r.xyz,x=u.sub(h.mul(p.x)).sub(g.mul(p.z)),y=[S(h.x,0,g.x,x.x),S(0,1,0,n.y),S(h.y,0,g.y,x.y)],w=n.x.mul(v(.088,.21,o.y).oneMinus());a.forEach((z,b)=>z.assign(k(z,y[b],w)))})}function vt(a,s,t,l,n,o){let e=o?$(j().x,j().y.add(ne(3.5,s)).mul(.5)):j(),r=n&&ze(n,e).rg,i=r?r.r:T("ivory","uint").toFloat(),c=r?r.g.oneMinus():s.lessThan(-.5).select(1,0),d=f(.046,.064,.093);a.colorNode=k(d,f(.77,.795,.825),i).add(f(.023,.032,.048).sub(d).mul(c)),a.metalnessNode=k(.38,.095,i),a.roughnessNode=k(.475,.35,i);let u=t.pow(2.3),m=(h,g)=>g.mul(u).mul(O.dot(h.normalize()).max(0));a.emissiveNode=f(.006,.009,.014).mul(i.oneMinus()).add(m(f(-.84,.67,.34),f(.28,.5,.86))).add(m(f(.94,.37,.1),f(.84,.26,.058))).add(f(1.93,.76,.23).mul(l).mul(t.mul(.85).add(.34)))}function De(a,s,t){let{data:l,width:n}=a.image,o=l.byteLength<=65536?Me(l,"vec4",l.length/4):null;return Te(()=>{let e=T("paletteIndex","vec4"),r=T("paletteWeight","vec4"),i=R.mul(n),c=(x,y)=>{let w=x.toUint().mul(3).add(y);return o?o.element(i.add(w)):pe(a,he(w,R),0)},d=[0,1,2].map(()=>S(0).toVar());function u(x,y,w,z){for(let b of z)Z(w[b].greaterThan(0),()=>{d.forEach((q,B)=>q.addAssign(x(y[b],B).mul(w[b])))})}function m(x){d.forEach((y,w)=>y.assign(x(e.x,w).mul(r.x))),u(x,e,r,"yzw")}if(t){let x=T("section","float"),y=(w,z)=>pe(t,he(w.toUint().mul(3).add(z),R),0);Z(x.equal(0).or(x.equal(4)),()=>{m(y),u(y,T("extraIndex","vec4"),T("extraWeight","vec4"),"xyzw")}).Else(()=>m(c))}else m(c);let h=Ve("instanceMatrix","mat4"),g=s(d,c),p=f(...d.map(x=>x.xyz.dot(He)));return _e.assign(h.mul(S(p,0)).xyz.normalize()),h.mul(S(g,1)).xyz})()}function Le(a,s,t,l,n){return De(a,(o,e)=>{let r=s.greaterThan(.5).and(s.lessThan(3.5)),i=s.greaterThan(4.5).and(s.lessThan(8.5)),c=r.or(i),d=s.greaterThan(8.5),u=t.z.greaterThan(1.5).or(t.z.lessThan(Ge)),m=t.w.equal(te.nodachi).select(r,t.w.equal(te.gunner).select(i,u.select(r,i)));Z(t.w.greaterThan(.5).and(m),()=>{let p=T("paletteIndex","vec4").y;o.forEach((x,y)=>x.assign(e(p,y)))}),l&&ht(o,e,s,!!n);let h=t.w.equal(te.solo).and(d).or(t.w.lessThan(.5).and(m)).or(t.w.greaterThan(1.5).and(c).and(m.not())).or(t.w.equal(te.bare).and(c.or(d))),g=S(Q,1);return h.select(f(0),f(...o.map(p=>p.dot(g))))},n)}function gt(a,s,t){let l=s.pow(1.65),n=v(-.47,.94,O.dot(f(-.54,.73,.41).normalize())),o=k(f(.37,.067,.009),f(1.66,.52,.084),n),e=f(2.36,.92,.21).add(f(2.15,2.63,1.57).mul(l)),r=o.add(f(5.74,3.19,.65).mul(l)).add(e.mul(t.x.mul(1.8).saturate())),i=t.z.greaterThan(1.5).select(f(.02,.46,1.21).add(f(.69,3.9,5.35).mul(l)),f(1.13,.3,.025).add(f(6,3.4,.74).mul(l)));a.colorNode=t.z.lessThanEqual(Ge).select(r,i),a.opacityNode=t.y.mul(l.mul(.82).add(.58)).saturate()}function Ft(a,s,t,l){let n=a==="previewEcho"||a==="echo",o=n?new Ne({transparent:!0,depthWrite:!1,blending:Ie}):new Y,e=T("section","float"),r=T("pulse","vec4"),i=O.dot(F).abs().saturate().oneMinus();return l&&(l.needsUpdate=!0),o.positionNode=Le(s,e,r,!0,l),n?gt(o,i,r):vt(o,e,i,r.x,t,!!l),o}var le=a=>f(...new $e(a).toArray()),J=ee.rgb,D=J.dot(f(.22,.68,.1)).sqrt(),re=a=>J.r.sub(J.b).div(J.r.max(a)),N=Q,Oe=a=>ce(a.x).add(ce(a.y));function xt({cloth:a,trim:s,metal:t},l){let n=v(.15,.72,D);if(l)return[f(.007,.009,.019).add(a.mul(n).mul(.07)),P(.22),P(.65),f(0)];let o=v(.15,.64,re(.04)).mul(v(.31,.77,D)),e=v(.22,.7,Be).max(v(.42,.74,D)),r=a.mul(n.mul(.64).add(.125)),i=t.mul(n.mul(1.2).add(.085)).add(J.mul(.1)),c=o.mul(e.mul(.55).add(.45)),d=k(k(r,i,e),s.mul(n.mul(.88).add(.17)),c),u=e.mul(.42).add(.1).add(c.mul(.18)),m=P(.65).sub(e.mul(.27)).sub(c.mul(.11)).clamp(.25,.7);return[d,u,m,s.mul(c).mul(.085).add(i.mul(.05))]}function yt({cloth:a,metal:s,trim:t,glow:l},n){let o=v(.04,.76,D),e=N.y.add(N.x.abs().mul(.5)).add(N.z.mul(.22)),r=$(N.x.abs().add(N.z.mul(.23)).mul(21),e.mul(13)),i=r.fract().sub(.5).abs(),c=Oe(r).clamp(.012,1),d=v(.015,c.mul(.38).add(.035),i.x.add(i.y).sub(.49).abs()).oneMinus().mul(v(.15,.58,c).oneMinus());if(n)return[f(.012,.014,.025).add(a.mul(o.mul(.08).add(.031))).add(t.mul(d).mul(.052)),P(.31),P(.63),f(0)];let u=v(.17,.66,Be).max(v(.41,.68,D)),m=v(.2,.55,re(.04)).mul(v(.42,.78,D)),h=v(.01,c.mul(.32).add(.045),i.dot(i)).oneMinus().mul(v(.12,.5,c).oneMinus()),g=v(.937,.99,e.mul(82).cos()).mul(v(.1,.48,c).oneMinus()),p=m.max(d.mul(.38).add(g.mul(.42))).mul(u),x=a.mul(o.mul(1.02).add(.22).add(d.mul(.31))).add(f(.003,.003,.01)),y=s.mul(o.mul(1.22).add(.22)).add(.006),w=k(k(x,y,u),t.mul(o.mul(.81).add(.28)),p),z=u.mul(.36).add(.1).add(p.mul(.24)),b=Ae.mul(.77).add(.08).sub(p.mul(.17)).clamp(.24,.73),q=t.mul(p).mul(.15).add(l.mul(h).mul(.105)).add(s.mul(u).mul(.055));return[w,z,b,q]}function bt({cloth:a,trim:s,metal:t},l){let n=v(.13,.72,D),o=v(.3,.67,re(.05)).mul(v(.46,.81,D)),e=v(.84,1.05,N.y).mul(v(1.06,1.23,N.y).oneMinus()).mul(.65).max(v(.116,.184,N.z).mul(v(.22,.46,N.y))),r=v(.36,.52,N.y).oneMinus(),i=v(.95,.99,N.y.mul(174).cos()).mul(v(.05,.085,N.y)),c=t.mul(n.mul(.7).add(.15)).add(f(.004,.004,.009)),d=k(c,a.mul(n.mul(.6).add(.32)),e),u=k(d,c.mul(.74).add(a.mul(.18)).add(s.mul(i).mul(.44)),r);return[l?c.mul(.64):k(u,s.mul(n.mul(.89).add(.18)),o),o.mul(.48).add(.06),P(.68).sub(o.mul(.37)),s.mul(o).mul(.075)]}function wt({cloth:a,trim:s,metal:t,glow:l},n,o){let e=v(.12,.68,D),r=v(.8,1.08,N.y).oneMinus(),i=v(.46,.75,D),c=v(.08,.43,re(.08)).mul(v(.31,.58,D)),d=k(f(.041,.01,.135),a,e.mul(.5).add(.42)),u=k(d,t,e.mul(.4).add(.45).mul(r.mul(.85).oneMinus())),m=v(.18,.72,N.y).oneMinus(),h=k(k(u,f(.052,.018,.159),m.mul(.85)),t,v(.05,.13,N.z).mul(r).mul(.48)),g=Se(N.x,N.z.negate().add(1e-5)),p=$(g.mul(3.1831).add(N.y.mul(.75)),N.y.mul(9)),x=Oe(p).min(.4),y=p.add($(p.y.floor().mod(2).mul(.5),0)).fract().sub(.5).abs(),w=y.x.mul(.98).add(y.y.mul(.54)).add(y.x.mul(y.y).mul(5)),z=v(.028,x.mul(.14).add(.078),w).oneMinus().mul(r).mul(v(.14,.21,N.xz.length())).mul(v(.12,.4,x).oneMinus()),b=k(t,s,c),q=k(h.mul(e.mul(1.25).add(.21)),b.mul(e.mul(.7).add(.4)),i).add(s.mul(z).mul(.64)),B=n?f(0):l.mul(.11).mul(o.pow(2)).add(s.mul(z).mul(.37)).add(h.mul(.06));return[q,i.mul(.34).add(.06).add(c.mul(.18)),P(.57).sub(i.mul(.28)),B]}var kt={saffron:bt,midnight:xt,astral:wt};function qt(a,s,t,l){let{cloth:n,trim:o,metal:e,glow:r,finish:i}=Ue[s],c={cloth:le(n),trim:le(o),metal:le(e),glow:le(r)},[d,u,m,h]=(kt[i]??yt)(c,t,l);return a.colorNode=S(d,ee.a),a.metalnessNode=u,a.roughnessNode=m,h}function de(a){let s=Qe.xy.floor().dot($(.06711056,.00583715)).fract().mul(52.982).fract();return a.greaterThanEqual(.995).or(s.lessThanEqual(a))}var _=O.dot(F).abs().saturate().oneMinus();function ue(a){let s=_.pow(2.3),t=(l,n)=>n.mul(s).mul(O.dot(l.normalize()).max(0));return t(f(-.84,.67,.34),f(.28,.5,.86)).add(t(f(.94,.37,.1),f(.84,.26,.058))).add(f(1.93,.76,.23).mul(a).mul(_.mul(.85).add(.34)))}function Xt(a){let{drape:s}=a,{columns:t,rows:l,belt:n,length:o}=et,e=new Float32Array(s.offsets.length/3*4),r=Me(e,"vec4",e.length/4),i=G(0),c=G(0),d=G(0),u=G(1),m=T("section","float"),h=T("pulse","vec4");function g(p){let x=S(Q,1),y=f(...p.map(w=>w.dot(x))).toVar();return Z(m.lessThan(-1.5),()=>{let w=Se(x.x.mul(.84),x.z.sub(.04)).div(2*Math.PI).fract().mul(t),z=P(n).sub(x.y).div(o).saturate().mul(l-1),b=z.floor().min(l-2),q=w.floor().mod(t),B=q.add(1).mod(t),E=(A,M)=>r.element(A.mul(t).add(M).toUint()).xyz,W=A=>k(E(A,q),E(A,B),w.fract());y.addAssign(k(W(b),W(b.add(1)),z.sub(b))),y.y.assign(y.y.max(i))}),y}return{update(p,x){d.value=p,u.value=x,c.value=a.uniforms.uHeat.value,i.value=s.uniforms.tabardFloor.value;for(let y=0,w=0;y<s.offsets.length;y+=3,w+=4)e[w]=s.offsets[y],e[w+1]=s.offsets[y+1],e[w+2]=s.offsets[y+2]},material(p,x){let y=new Y({map:x.albedo,normalMap:x.normal,normalScale:new ot(.61,-.61)});y.positionNode=De(p,g);let w=ee.rgb,z=ne(-1.5,m),b=v(.69,.91,w.g.max(w.b).div(w.r.max(.001)).oneMinus()).mul(v(.19,.48,w.r)),q=d.mul(4.3).add(j().y.mul(33)).sin().mul(.12).add(.88),B=f(1,.055,.004).mul(b).mul(q).mul(c.mul(.38).add(.54)),E=v(.12,.58,w.g),W=k(f(.48,.66,.88),f(.94,.97,1),E),A=k(f(1),f(.38,.42,.53),ne(-.5,m));y.colorNode=w.mul(A).mul(k(f(1),W,z)),y.roughnessNode=k(.91,P(.61).sub(E.mul(.205)),z),y.metalnessNode=z.mul(E.mul(.18).add(.45));let M=h.x.mul(_.mul(.32).add(.08));return y.emissiveNode=ue(M).add(B.mul(z).mul(1.18)),y.maskNode=de(u),y}}}function zt(a){let s=ze(a.map).rg,t=s.g.mul(P(1.66).sub(s.g.mul(.66))),l=O.dot(F),{lining:n,trim:o}=a.userData.brocade,e=k(f(...n.toArray()),f(...a.color.toArray()),v(-.16,.16,l)).mul(s.r).add(f(...o.toArray()).mul(s.g));a.colorNode=e,a.metalnessNode=k(.035,.56,t),a.roughnessNode=k(.74,.39,t);let r=e.sqrt().mul(O.y.abs().mul(.18).add(.19));return e.mul(t.mul(.25).add(.12)).add(r.mul(_.pow(2)).mul(t.oneMinus()))}function Kt(a,s){let t=G(0),l=G(1),n=new Map,o=[];return a.traverse(e=>{let r=e.material;if(!e.isMesh||r.transparent||!r.isMeshStandardMaterial)return;let i=n.get(r);if(!i){i=r.isMeshPhysicalMaterial?new Ye:new Y;for(let m of Object.keys(r))Object.hasOwn(i,m)&&m!=="uuid"&&m!=="_listeners"&&(i[m]=r[m]);let c=Fe,{kind:d}=r.userData,u=d==="mail"||r.name.endsWith("-body");d==="outfit"||u?c=qt(i,s,u,_):i.map?.format===it&&i.userData.brocade?c=zt(i):d==="skin"&&(i.roughnessNode=Ae.clamp(.43,.73),c=ee.rgb.mul(f(.21,.085,.046)).mul(_.pow(2).add(.28))),i.emissiveNode=c.add(ue(t)),i.maskNode=de(l),n.set(r,i)}o.push([e,r]),e.material=i}),{update(e){t.value=e.flash??0,l.value=e.opacity??1},dispose(){for(let[e,r]of o)e.material=r;for(let e of n.values())e.dispose()}}}var Mt=C(`
fn hammerMetal(p: vec3f, n: vec3f, view: vec3f, paint: vec3f, lit: vec3f) -> vec3f {
  let q = vec2f(p.z, p.y - .86991) / .19388;
  let radius = length(q);
  let x = abs(p.x);
  let plane = smoothstep(.439, .456, x);
  let cut = mix(p.x * 288. + p.y * 13., radius * 86., plane);
  let brush = 1. + .076 * cos(cut) * (1. - smoothstep(1., 3.1, fwidth(cut)));
  let width = clamp(.54 * max(length(dpdx(q)), length(dpdy(q))), .003, .32);
  let edge = 1. - saturate(abs(dot(n, view)));
  let ray = reflect(-view, n);
  let strip = ray.y + .46 * ray.x;
  let band = 1. / (1. + 4. * fwidth(strip));
  let gleam = band * exp(-12. * band * abs(strip - .31));
  let sky = mix(vec3f(.068,.035,.024), vec3f(.17,.25,.38), smoothstep(-.41,.65,ray.y));
  let sheen = sky + vec3f(.66,.74,.82) * (gleam + .48 * edge * edge);
  var steel = (.91 * lit + sheen * sqrt(paint)) * brush;

  // Two chased grooves and a fine lip on either side of the head.
  let groove = min(abs(x - .292), abs(x - .264));
  let span = max(.0006, fwidth(x));
  let channel = (1. - smoothstep(.001, .005 + .45 * span, groove)) * min(1., .009 / span);
  let trim = vec3f(.92, .46, .094) * (.44 + 1.17 * gleam + .32 * saturate(lit.r));
  let head = smoothstep(.56, .66, p.y);
  steel = mix(steel, trim, channel * head * .73);
  if (plane < .001) { return steel; }

  // A recessed field with a turned bevel around the outer edge. Use a
  // continuous distance to the diamond so its points hold at grazing angles.
  let recess = 1. - smoothstep(.73 - width, .76 + width, radius);
  let rim = smoothstep(.88 - width, .97 + width, radius);
  let bevel = saturate(.56 + .43 * q.y - .25 * q.x);
  let field = steel * (.83 - .47 * recess + .21 * rim);
  let a = abs(q);
  let lozenge = a.x + .345 * a.y;
  let star = min(lozenge - .222, a.y + .21 * a.x + 1.6 * a.x * a.y - .127);
  let window = lozenge - .124;
  let seal = max(star, -window);
  let ring = min(abs(radius - .78) - .032, abs(radius - .905) - .013);
  let d = min(seal, ring);
  let relief = 1. - smoothstep(.015 - width, .034 + width, d);
  let inlay = 1. - smoothstep(-width, width, d);
  let detail = 1. - smoothstep(.072,.23,width);
  let base = field * (1. - .76 * relief * detail);
  let foil = trim * (.66 + .65 * bevel) + vec3f(.58,.36,.14) * rim * bevel;
  return mix(steel, mix(base, foil, inlay * detail), plane);
}
`);function Tt(a,s){if(a==="ice")return;let t=new Y({...s,name:a});return t.outputNode=S(Mt(Q,O,F,ee.rgb,se.rgb),se.a),t}function Nt(a,s,t,l,n,o){let e=a.greaterThan(7.5),r=v(.78,1,s.x.mul(17).sub(n.mul(3.15)).cos()),i=s.sub($(.059,.088)).abs().div($(.028,.049)),c=v(.63,1.1,i.x.max(i.y).add(i.x.min(i.y).mul(3.4))).oneMinus(),d=s.mul($(14,25)).add(.5).fract().sub(.5).abs(),u=v(.03,.13,d.x.add(d.y).sub(.47).abs()).oneMinus().mul(v(.006,.029,t.x.add(t.y)).oneMinus()),m=a.lessThan(5.5).select(f(.022,.009,.061),a.lessThan(6.5).select(f(.93,.49,.13),f(.53,.45,.79))),h=n.mul(2.8).add(s.x.mul(11)).cos().mul(.14).add(.86),g=f(.6,.09,1.88),p=f(1.73,1.28,3.18),x=g.mul(h).add(p.mul(c.add(r.mul(.56)).add(l.mul(.46)))),y=g.mul(l.mul(.36).add(u.mul(.22))).add(p.mul(r.mul(.19).add(c)));return{color:e.select(f(.36,.13,.79),k(m,f(.99,.72,.4),u.mul(.66))),emissive:e.select(x,y).mul(o.select(1,.36)),metalness:P(.68),roughness:P(.28).sub(r.mul(.07))}}function Bt(a,s,t,l,n,o){let e=a.lessThan(1.5),r=a.lessThan(2.5),i=f(.012,.014,.026),c=f(.94,.49,.12),d=s.x.mul(5.1).sub(n.mul(2.1)).cos().max(0).pow(36),u=s.x.mul(42).sin().mul(.011).add(s.x.mul(94).sin().mul(.007)),m=v(u.add(.26),u.add(.31),s.y),h=v(.01,.04,s.y).oneMinus(),g=v(.004,t.y.mul(.4).add(.013),s.y.sub(.195).abs()).oneMinus().mul(v(.06,.5,t.y).oneMinus()),p=h.mul(.57).max(m),x=k(f(.04,.055,.095),f(.27,.31,.38),v(.02,.25,s.y)),y=k(k(x,f(.79,.88,1),p),c,g),w=f(.8,.91,1).mul(p.mul(.56).add(.045).add(l.mul(.27))).add(f(1.3,.145,.019).mul(g)).add(d.mul(p.add(.35)).mul(f(1.6,.94,.47))).mul(o.select(.35,1)),z=v(.054,.061,s.x.add(.126).abs()).oneMinus(),b=k(k(i,f(.53,.008,.021),z),f(.89,.79,.6),s.y),q=c.mul(s.y).mul(l.mul(.36).add(.15).add(d.mul(.21)));return{color:e.select(y,r.select(k(i,c,s.y),b)),emissive:e.select(w,r.select(q,b.mul(l.mul(.12).add(.23)))),metalness:e.select(.82,r.select(.8,.06)),roughness:e.select(P(.31).sub(p.mul(.095)),r.select(.28,.64))}}function Jt(a,s,t){let l=[t.primary,t.alternate];if(!l.some(p=>p&&pt(p).docks))return new Ne({visible:!1});let n=new Y,o=T("pulse","vec4"),e=T("section","float");n.positionNode=Le(a,e,o,!1);let r=O.dot(F).abs().saturate().oneMinus(),i=[e,j(),ce(j()).max(1e-4),r,s,o.z.greaterThan(1.5)],c=l.includes("nodachi")&&Bt(...i),d=l.includes("gunner")&&Nt(...i),u=e.greaterThan(8.5),m=e.lessThan(9.5),h=p=>c&&d?e.greaterThan(4.5).select(d[p],c[p]):(d||c)[p],g=e.lessThan(11.5).select(f(3.9,1.5,.2),f(.05,1.9,3.6));return n.colorNode=u.select(m.select(f(.018,.026,.042),f(.98,.5,.09)),h("color")),n.metalnessNode=u.select(m.select(.1,.7),h("metalness")),n.roughnessNode=u.select(m.select(.53,.27),h("roughness")),n.emissiveNode=ue(o.x).add(u.select(e.greaterThan(10.5).select(g,f(0)),h("emissive"))),n.maskNode=de(o.y),n}var At=C(`
fn relicRadiance(p: vec3f, enamel: f32, tint: vec3f, glow: vec3f, light: vec3f, view: vec3f,
    normal: vec3f, clock: f32, engraved: f32, shield: f32) -> vec3f {
  let grain = p.y + .46*p.x + .61*p.z;
  let etch = (abs(p.x)+abs(p.z))*26. - abs(p.y)*13.;
  let span = max(.001, fwidth(etch));
  let incision = 1. - smoothstep(max(0., .043-.5*span), .043+.5*span, abs(fract(etch)-.5));
  let pulse = .5 + .5*cos(3.9*grain-clock*2.5);
  let flare = pow(max(0., cos(grain*5.-clock*1.86)), 24.);
  let fresnel = 1. - saturate(abs(dot(normal,view)));
  let reflected = reflect(-view, normal);
  let arc = reflected.y + .38*reflected.x + .4*sin(grain*12.+1.1*reflected.z);
  let focus = 1. / (1. + 8.*fwidth(arc));
  let glint = focus*exp(-19.*focus*abs(arc-.2)) + .26*smoothstep(.15,.85,arc);
  let gleam = .09 + glint + fresnel*fresnel*.7;
  let etching = engraved*incision*min(1.,.1/span)*(1.-smoothstep(.26,.68,span));
  let patina = .72 + .28*sin(24.*grain+1.7*reflected.y+.24*cos(128.*grain));
  let foil = vec3f(1.,.56,.17);
  var alloy = (light*.48 + tint*(gleam+.32*flare)) * patina*(1.-.56*etching);
  alloy += foil*(glint+.16)*etching*.31;
  let footprint = max(.001,length(fwidth(p)));
  if (shield > .5) {
    let r = length(p.xy);
    let a = atan2(p.y,p.x);
    let rays = abs(fract(a*3.81972+.5)-.5);
    let depth = abs(p.z);
    let relief = smoothstep(.033,.041,depth);
    let band = abs(depth-.024);
    let border = min(band,abs(band-.005));
    let knot = abs(fract((p.y+abs(p.x)*.6)*15.)-.5);
    let stud = abs(.06*knot+depth-.018);
    let rings = min(abs(r-.314),abs(r-.271));
    let star = abs(.28*rays+r-.297);
    let spokes = max(.082*rays,abs(r-.294)-.013);
    let d = mix(min(border,stud),min(min(rings,star),spokes),relief);
    let line = (1.-smoothstep(.0009,.002+.52*footprint,d))*min(1.,.004/footprint);
    let detail = smoothstep(9.*footprint,20.*footprint,r);
    let rim = .22 + .71*smoothstep(.016,.025,depth);
    let face = .8 + .2*detail*cos(a*48.+r*42.);
    alloy *= mix(rim,face,relief);
    alloy += foil*(.55*gleam+.29)*line;
  }
  let wave = pow(max(0.,cos(grain*19.-clock*4.7)),6.);
  let hot = enamel*(.74 + 1.3*pulse + 2.8*flare + .84*wave);
  return alloy + glow*hot + vec3f(.4)*enamel*(wave+flare);
}
`);function Zt(a,s){let t=(l,n,o)=>{let e=a(l,n,o);if(!e)return;let r=f(...new $e(Ue[l].glow).toArray());return e.traverse(i=>{if(!i.geometry?.attributes.enamel)return;let{metalness:c,roughness:d,userData:{shield:u,engraved:m}}=i.material,h=new Y({vertexColors:!0,metalness:c,roughness:d});h.outputNode=S(At(Q,T("enamel","float"),T("color","vec3"),r,se.rgb,F,O,s,P(+m),P(+u)),se.a),i.material.dispose(),i.material=h}),e};return t.previewMaterials={hammer:Tt},t}function el(a,s=1){if(!a.features.has("timestamp-query"))return null;let t=a.createQuerySet({type:"timestamp",count:2}),l=a.createTexture({size:[1,1],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT}),n=[{view:l.createView(),loadOp:"clear",storeOp:"store"}],o=a.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),e=a.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),r=0,i=!1,c=!1,d,u=!1;function m(g){let p=a.createCommandEncoder(),x=g===0?{querySet:t,endOfPassWriteIndex:0}:{querySet:t,beginningOfPassWriteIndex:1};p.beginRenderPass({colorAttachments:n,timestampWrites:x}).end(),g===1&&(p.resolveQuerySet(t,0,2,o,0),p.copyBufferToBuffer(o,0,e,0,16)),a.queue.submit([p.finish()])}function h(){u||(u=!0,t.destroy(),l.destroy(),o.destroy(),e.destroy())}return{get pending(){return Number(c||!!d)},begin(){u||c||r++%s||(i=!0,m(0))},end(g,p){i&&(i=!1,c=!0,m(1),e.mapAsync(GPUMapMode.READ).then(()=>{if(u)return;let[x,y]=new BigUint64Array(e.getMappedRange());e.unmap(),x>0n&&y>x&&(d=[g,Number(y-x)/1e6,p]),c=!1}).catch(h))},collect(g){d&&g(...d),d=null},dispose:h}}function St(a,s){let t=G(new H),l=G(s.position).sub(Xe),n=l.dot(l),o=Ke.dot(l).div(n.add(.06).sqrt()).add(.27).saturate(),e=t.mul(o).div(n.mul(.65).add(1)),r,i,c;return d=>{if(!r?.parent){if(!d||(r=a(),!r))return;i=r.material.colorNode,c=i.add(e)}let u=d?c:i;if(r.material.colorNode!==u&&(r.material.colorNode=u,r.material.needsUpdate=!0),!d)return;let{r:m,g:h,b:g}=s.color;t.value.set(m,h,g).multiplyScalar(.38*s.intensity)}}function jt(a,s,t){let l=Math.max(0,a.position.y-s.y-1.65);a.position.y+=.48/(1+l),a.intensity=Math.min(16,t*(1.65+1.42*l))}function tl(a,s,{findTargets:t,findLamp:l}={}){let n=new nt(9620735,4.6),o=new ct(16777215,0,8,1.55);n.visible=o.visible=!1,a.add(n,o);let e=t&&St(t,o),r;return{update(i,c,d,u=!0){if(!(!c&&!n.visible)){if(n.visible=o.visible=c,o.intensity=0,!c)return e?.(!1);if(n.position.set(-.76,.32,-1).applyQuaternion(s.quaternion),n.position.y=Math.max(.16,n.position.y),u){l&&!r?.parent&&(r=l());let{focus:m,light:h}=d.illumination,g=h.length(),p=r?.parent.visible?r.intensity*.72:0,x=g+p;x>.001&&(g>0?(o.position.copy(m),o.color.setRGB(h.x,h.y,h.z).multiplyScalar(1/g)):(o.position.copy(r.position),o.color.copy(r.color)),p&&g&&(o.position.lerp(r.position,p/x),o.color.lerp(r.color,p/x)),jt(o,i.hero,x))}e?.(!0)}},dispose(){e?.(!1),a.remove(n,o),n.dispose(),o.dispose()}}}var Pt=C(`
fn impactLens(st: vec2f, aspect: f32, well: vec4f, ring: vec4f) -> vec3f {
  let scale = vec2f(aspect, 1.);
  var shift = vec2f(0.);
  var exposure = 1.;
  if (well.w > 0.) {
    let delta = (st - well.xy) * scale;
    let d = length(delta) / max(well.z, .0001);
    let outside = smoothstep(1.04, 1.78, d);
    let falloff = (1. - smoothstep(1.72, 4.7, d)) * outside * well.w;
    let tangent = vec2f(-delta.y, delta.x);
    shift += (.048 * tangent - .063 * delta) * falloff;
    exposure -= (.21 * smoothstep(1.8, 4., d) + .14 * (1. - outside)) * well.w;
  }
  if (ring.w > 0.) {
    let delta = (st - ring.xy) * scale;
    let edge = length(delta) - ring.z;
    let pressure = exp(-abs(edge) * 51.) - .34 * exp(-abs(edge+.036) * 41.);
    shift += delta / max(.013, length(delta)) * (.007 * pressure * ring.w);
    exposure += pressure * ring.w * .34;
  }
  return vec3f(st + shift / scale, exposure);
}
`);function Et(){let a=G(new fe(0,0,0,0)),s=G(new fe(0,0,0,0)),t=G(1),l=new H;function n(o,e,r,i,c){if(l.copy(e).applyMatrix4(o.matrixWorldInverse),l.z>=-.25)return;let d=-.5*o.projectionMatrix.elements[5]/l.z;c.set(.5+l.x*d/o.aspect,.5-l.y*d,d*r,i)}return{well:a,ring:s,sample(o,e=j()){let r=Pt(e,t,a,s);return o.sample(r.xy).mul(r.z)},update(o,e,r,i){if(a.value.w=s.value.w=0,!!o&&(t.value=o.aspect,i?.w>0&&n(o,i,.365*i.w,V(i.w,.35,2.8),a.value),r>=0&&r<.36&&e.w>.7)){let c=V(e.w,.7,2.2)*V(r,.36,.065)*V(r,0,.036);n(o,e,(.23+r*11)*Math.sqrt(e.w),c,s.value)}}}}var we=C(`
fn trace(idx: u32, exposure: f32, timing: vec4f, hit: vec4f, axis: vec4f,
         a: vec4f, b: vec4f, c: vec4f) -> vec4f {
  let rnd = random4(idx);
  let stream = select(0., .042, idx % 31u == 0u);
  let prev = exposure * (0.003 + (0.023 + stream) * rnd.w * rnd.w);
  let t = timing.x - prev;
  let mode = timing.z;
  let family = idx % 4u;
  let tau = 6.2831853;
  if (mode > 0.5 && family != 0u) {
    if (mode < 1.5) {
      // Spiralling accretion streams. A few wide, slow dust lanes
      // feed a thinner, faster incandescent belt near the black disk.
      if (a.w < 0.01) { return vec4f(0.); }
      let u = fract(rnd.x + t * (.32 + .19 * rnd.z));
      let arm = f32(idx % 11u) * tau / 11.;
      let loose = select(.16, .85, family == 3u);
      let twist = arm - t * .72 - 5.7 * u * u + loose * (rnd.y - .5);
      let radius = a.w * (.44 + (1.-u) * (1.14 + loose * (rnd.z-.5)));
      let whirl = radius * vec2f(cos(twist), sin(twist));
      let heave = sin(twist * 2. + arm + t * 1.23);
      let lift = smoothstep(0., .73, u);
      let y = mix(.045 + .09 * rnd.z, a.y + .23 * whirl.x, lift)
            + (1. - u) * a.w * (.2 * heave + (rnd.y - .5) * loose);
      let rad = sin(3.14159 * u) * smoothstep(.1, 1.1, a.w);
      return vec4f(a.x + whirl.x, max(.018, y), a.z + whirl.y, rad * (.36 + .78 * u * u));
    }
    // Three independent wakes follow the actual crystal noses all the
    // way from the hammer to their staggered landings.
    var nose = a;
    if (family == 2u) { nose = b; }
    if (family == 3u) { nose = c; }
    if (nose.w < .01) { return vec4f(0.); }
    let u = fract(rnd.x + t * (.44 + .57 * rnd.w));
    let angle = f32(idx % 5u) * tau / 5. + u * 5. + t * 2.8 + (rnd.y-.5) * 1.35;
    let r = nose.w * (.06 + .27 * sin(3.14159 * u) + rnd.z * rnd.z * .22);
    let h = u * (2.4 + rnd.y) * nose.w;
    let side = select(1., -1., family == 1u);
    let p = nose.xyz + vec3f(h * .27 + cos(angle) * r, h, h * .31 * side + sin(angle) * r);
    return vec4f(p, sin(3.14159*u) * (.18 + .49*rnd.y) * smoothstep(.08,.62,nose.w));
  }

  // Inertial sparks and stone-skimming ejecta. Grouped angles create
  // separate jets, each with a hot centre and a cooler outer spray.
  let age = timing.y - prev - .068 * rnd.x * rnd.x;
  if (age <= 0. || hit.w <= 0.) { return vec4f(hit.xyz, 0.); }
  let jet = random4(idx % 29u + u32(timing.w));
  let major = smoothstep(1.25, 2.18, hit.w);
  let angle = tau * jet.x + (rnd.z-.5) * (.05 + .64 * rnd.y);
  let radial = vec2f(cos(angle), sin(angle));
  let speed = (3.2 + 9.7 * jet.y) * (.46 + .69 * rnd.y) * sqrt(hit.w);
  let travel = (1. - exp(-2.3 * age)) * speed * .435;
  let spread = radial + axis.xz * (1. - major) * .72;
  let vy = ((jet.z * jet.z * 9.8 + .42) * rnd.w + axis.y * 1.8 * (1.-major)) * sqrt(hit.w);
  let gravity = 24.;
  let h = max(.01, hit.y - .02);
  let impact = sqrt(vy * vy + 2. * gravity * h);
  let floorTime = (vy + impact) / gravity;
  let bounce = max(0., age - floorTime);
  let height = select(h + age * (vy - .5 * gravity * age),
                      bounce * (.32 * impact - .5 * gravity * bounce), age > floorTime);
  let pos = hit.xz + spread * travel * (1. - .23 * bounce);
  let life = (.36 + .71 * rnd.z) * (.81 + .49 * major);
  let fade = (1. - smoothstep(.04, life, age)) * (1. - smoothstep(.04, .38, bounce));
  return vec4f(pos.x, max(0., height) + .02, pos.y, fade * (.14 + 1.41 * rnd.y) * mix(.61, 1., major));
}

fn random4(index: u32) -> vec4f {
  var n = index * 747796405u + 2891336453u;
  n = ((n >> ((n >> 28u) + 4u)) ^ n) * 277803737u;
  n = (n >> 22u) ^ n;
  return vec4f((vec4u(n) >> vec4u(0u, 8u, 16u, 24u)) & vec4u(255u)) / 256.;
}
`),Ut=C(`
fn streak(head: vec4f, tail: vec4f, st: vec2f, size: f32) -> vec4f {
  let d = head.xy - tail.xy + vec2f(.00003,.00001);
  let lengthPx = length(d);
  let dir = d / max(lengthPx, .000001);
  let stretch = min(lengthPx, .51);
  let side = vec2f(-dir.y, dir.x) * (st.x - .5) * size;
  let offset = dir * (size * .65 * (2. * st.y - 1.) - stretch * (1. - st.y));
  return vec4f(head.xy + offset + side, head.zw);
}
`),ae=16384;function Gt(a){let s=ve(ae,"vec4"),t=ve(ae,"vec4"),l=Array.from({length:6},()=>G(new fe(0,0,0,0))),[n,,o]=l,e=Te(()=>{let M=we(R,0,...l),L=we(R,1,...l);s.element(R).assign(M),t.element(R).assign(M.xyz.distance(L.xyz).greaterThan(.78).select(M,L))})().compute(ae),r=new ft().copy(new dt);r.setAttribute("head",s.value),r.setAttribute("tail",t.value);let i=new je;Object.assign(i,{transparent:!0,depthWrite:!1,blending:Ie,side:ut,forceSinglePass:!0,fog:!1});let c=T("head","vec4"),d=T("tail","vec4"),u=M=>Je.mul(S(M.xyz,1)),m=u(c),h=u(d),g=R.toFloat().mul(.618034).fract(),p=g.pow(9),x=p.mul(.026).add(.0095).mul(c.w.saturate().sqrt());i.vertexNode=Pe.mul(Ut(m,h,j(),x));let y=k(f(2.9,.27,.022),f(3.8,2.1,.73),g),w=k(f(.15,.42,3.4),f(.62,3.4,4.8),g),z=k(f(.63,.063,2.7),f(2.5,.56,4.1),g),b=R.mod(4).equal(3).and(n.z.equal(1)).or(o.w.equal(2)).select(z,o.w.equal(1).select(w,y)),q=Ee(b.mul(c.w).mul(p.mul(1.8).add(.63)).mul(m.z.negate().smoothstep(.27,1.55))),B=j().x.mul(2).sub(1).abs().oneMinus().saturate(),E=B.mul(B),W=j().y.smoothstep(0,.7).mul(j().y.smoothstep(.72,1).oneMinus());i.fragmentNode=S(q.mul(E.mul(W)),1);let A=new mt(r,i);return A.name="Hammer particle trails",A.frustumCulled=!1,A.visible=!1,A.renderOrder=17,a.add(A),{values:l.map(M=>M.value),prepare:M=>M.compileComputeAsync(e),draw(M,L){A.visible=L>0,A.visible&&(e.count=r.instanceCount=Math.min(ae,L),M.compute(e))},dispose(){A.removeFromParent(),e.dispose(),r.dispose(),i.dispose()}}}var It=new Set(["launch","guard","parry","throw","wave","air","plunge","comet"]),$t=new Set(["surge","skybreak"]),ke=[[1.24,.33,.066],[.11,.59,1.29],[.65,.103,1.41]];function ll(a,s){let t=Et(),l=Gt(a),[n,o,e,...r]=l.values,i=new H,c=new H,d=new H,u,m,h,g,p;function x(b,q){u=q,m=b?.key==="world"?1:b?.key==="comet"?2:0,h=It.has(b?.key)?1:$t.has(b?.key)?2:0}function y(b,q){for(let B of r)B.w=0;g=b,p=q,b&&x(b.clip.effect.skill,b.cues)}function w(b,q,B){let E=p?d.copy(q).applyQuaternion(p.quaternion).add(p.position):q;r[b].set(E.x,E.y,E.z,B)}function z(b,q){y(),x(b,b?.beats&&q?tt(b,q):null)}return{prepare:l.prepare,refract:t.sample,illumination:{focus:c,light:i,well:t.well},fields:{begin:y,clear:z,sun(b,q){w(0,b,q)},crystal:w},reset:z,update(b,q,B,E,W,A=!0){i.setScalar(0);let M=0;if(E&&u){let L=g?.time??q.clock,Re=.6+.4*(g?.power??q.charge??1),U=u.findLast(I=>I.time<=L&&(!g||I.worldHit)),X=U?L-U.time:2,oe=U&&X<1.4?U.size*Re:0,me=(g??q).clip.seconds,ie=g?.tail?V(X,1.35,.88):V(L,me,me-.2);if(n.set(L+(g?.held??q.holdTime??0),X,m,U?.seed??0),o.w=0,oe>0){let I=g?U.major?U.worldHead:U.worldHit:U.p,K=g?U.worldAxis:U.axis;o.set(I.x,I.y,I.z,oe*ie),e.set(K.x,K.y,K.z,h),c.copy(I),i.fromArray(ke[h]).multiplyScalar(oe*3.4*lt(X,-.01,.016,.061,.47)*ie),M=U.major?16384:U.block?512:U.last?2048:1024}if(m&&r.some(I=>I.w>0)&&(M=16384,i.lengthSq()<.06&&X>.36)){let I=r.findLast(K=>K.w>0);c.copy(I),i.fromArray(ke[h]).multiplyScalar(I.w*.52*ie)}B.shadow<=1024&&(M/=2),B.bloom||(M/=2)}t.update(A&&M&&B.bloom?W:null,o,n.y,m===1?r[0]:null),s.setLight(c,i),l.draw(b,A?M:0)},dispose:l.dispose}}var Dt=C(`
fn hammerBrush(p: vec2f, light: vec3f, brush: vec2f, clock: f32, strength: f32) -> vec4f {
  let m = brush.x;
  let a = brush.y;
  var color: vec4f;
  if (m < .5) { color = basalt(p, a, light); }
  else if (m < 2.5) { color = sweep(p, a, light, clock); }
  else if (m < 4.5) { color = shatter(p, a, light); }
  else if (m < 5.5) { color = shock(p, a, light); }
  else if (m < 6.5) { color = facet(p, a, light); }
  else if (m < 7.5) { color = flame(p, light, clock); }
  else if (m < 8.5) {
    let w = a * (.59 + .41 * saturate(.94 * dot(p, p)));
    color = vec4f(light * w, w);
  }
  else if (m < 9.5) { color = vec4f(0., 0., 0., sq(saturate(1. - dot(p, p))) * a); }
  else if (m < 10.5) { color = gravity(p, a, light.r); }
  else if (m < 12.5) { color = rush(p, a, light, clock); }
  else if (m < 13.5) { color = compressAir(p, a, light); }
  else if (m < 14.5) { color = vec4f(light * a, a); }
  else { color = eclipseInk(p, a, light.r); }
  return color * strength;
}

fn hash(p: vec2f) -> f32 {
  let q = fract(p.xyx * vec3f(.1031, .1030, .0973));
  let h = q + vec3f(dot(q, q.yzx + vec3f(33.33)));
  return fract((h.x + h.y) * h.z);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.), vec2f(1.), fract(p));
  let row0 = mix(hash(i), hash(i + vec2f(1., 0.)), f.x);
  let row1 = mix(hash(i + vec2f(0., 1.)), hash(i + vec2f(1.)), f.x);
  return mix(row0, row1, f.y);
}

// The material selector is constant across each primitive. Its UV derivatives
// are local to that primitive, including the helper lanes along triangle edges.
fn line(d: f32, w: f32) -> f32 {
  let aa = max(fwidth(d) * .54, .0001);
  return (1. - smoothstep(max(0., w * .64 - aa), w + aa, abs(d))) * min(1., w * 1.45 / aa);
}

fn sq(x: f32) -> f32 { return x * x; }
fn fade(v: f32) -> f32 { return 1. - smoothstep(.76, 1., v); }

fn basalt(p: vec2f, heat: f32, light: vec3f) -> vec4f {
  let dist = max(abs(p.x), abs(p.y));
  let grain = noise(p * 31.);
  let f = noise(p * 3.7) * .62 + noise(p * 12.) * .28 + grain * .10;
  let edge = smoothstep(.92, 1.01, dist + .12 * (f - .5) + .093 * grain);
  let cracks = line(f + .31 * p.y - .43, .014) * smoothstep(.6, 1.4, heat);
  let shelf = floor(f * 5.) * .2;
  let stone = mix(vec3f(.004, .003, .009), vec3f(.087, .075, .11), sq(shelf) * (.61 + .62 * grain));
  let hot = light * (.05 + .27 * f + heat * (edge * 1.8 + cracks * 1.23) * f);
  return vec4f(stone + hot, 1.);
}

fn sweep(p: vec2f, seed: f32, light: vec3f, clock: f32) -> vec4f {
  let s = p.x;
  // Negative seed selects the painted edge on the two lab cuts.
  if (seed < 0.) {
    let v = p.y + .065*sin(6.*s-clock*3.);
    let inner = line(v-.21,.083);
    let cut = line(v+.42,.024) + line(v-.72,.025);
    let env = smoothstep(.01,.68,s)*smoothstep(0.,.092,1.-s);
    let tail = smoothstep(-.78,.2,v)*(1.-smoothstep(.25,.45,v));
    let strokes = .72+.28*sin(47.*v-s*9.+clock*6.);
    let heat = light*(tail*strokes*1.65+inner*2.+cut*1.48);
    let glint = vec3f(1.38,1.06,.49)*min(length(light),1.)*(inner+cut*.68);
    return vec4f((heat+glint)*env,env*saturate(tail*.83+inner+cut));
  }
  let t = s * 6. + seed * 2.5 - clock * 3.7;
  let f = noise(vec2f(t, p.y * 3.));
  let v = p.y + .15 * (f - .5) * (1. - s);
  let threads = noise(vec2f(t * .86, 19. * v + s * .9));
  let env = smoothstep(0., .62, s) * smoothstep(0., .135, 1. - s) * fade(abs(p.y));
  let wisp = v + .087 * sin(7. * s + seed + clock * 3.) + .13 * (threads - .5);
  let veil = smoothstep(.15, .65, threads * .64 + f * .33 + .24 * s);
  let white = line(wisp - .47, .052) + .57 * line(wisp + .51, .017);
  let body = pow(saturate(1. - abs(v)), 1.6) * (.18 + threads * 1.23) * smoothstep(.08, .8, s + f * .27 - .1);
  let helix = line(v - .56 * sin(4. * s + seed), .023);
  let peak = min(length(light), 1.);
  let stream = light * (body * (.57 + .76 * veil) + white * 1.46 + helix * .53)
             + peak * vec3f(.68, .83, 1.) * sq(white);
  return vec4f(stream * env, saturate(env * (body * .75 + white * .67)) * peak);
}

fn shatter(p: vec2f, age: f32, light: vec3f) -> vec4f {
  let r = length(p);
  if (r > 1.) { return vec4f(0.); }
  let d = p / max(.001, r);
  let f = noise(p * 5. + vec2f(.7));
  let g = noise(p * 23.);
  let rad = r + .05 * (f - .5) + .022 * (g - .5);
  let cover = saturate(age * 5.5 - rad * 1.12);
  let cut = noise(d * 4.8 + p * 1.54) + .116 * (g - .5) + .041 * (noise(p * 54.) - .5);
  let lava = line(cut - .48, max(.001, .037 * (1. - r) + .004)) * .96
           + line(noise(p * 6.4) + g * .13 - .46, .028) * .52 * fade(1.3 * r);
  let a = fade(age) * fade(r) * saturate(cover * 6.) * fade(rad + age * .31);
  let crater = smoothstep(.08, .25, rad) * (1. - smoothstep(.57, .95, rad));
  let molten = light * (lava * (.47 + 1.32 * f) * crater + exp(-rad * 7.) * 1.3);
  return vec4f((vec3f(.028, .014, .04) * g + molten) * a, a * saturate(.89 + f * .1) * (.92 - .47 * age));
}

fn shock(p: vec2f, age: f32, light: vec3f) -> vec4f {
  let r = length(p);
  if (r < .46 || r > .966) { return vec4f(0.); }
  let d = p / max(.001, r);
  let f = noise(8. * d + p * 5. - vec2f(age * 1.9));
  let g = noise(31. * d - p * 8. + vec2f(age * 7.));
  let delta = r - .765 + .078 * (f - .5) + .03 * (g - .5);
  let rim = line(delta, .022) * (.58 + f) + line(delta - .092, .006);
  let cloud = line(delta + .073, .19) * f * g;
  let spray = smoothstep(.45, .88, g) * line(delta + .065, .115);
  let a = rim + .73 * cloud + .52 * spray;
  return vec4f(light * (a + .41 * rim) + vec3f(.14, .15, .18) * cloud, saturate(a) * .53) * fade(age);
}

fn facet(p: vec2f, hot: f32, light: vec3f) -> vec4f {
  let edge = smoothstep(.83, 1., max(abs(p.x), abs(p.y)));
  let beam = line(p.x + p.y * .22 - .1, .08);
  let striation = noise(vec2f(p.x * 21. + p.y * 3., p.y * 2.));
  let color = light * (.21 + .52 * striation + .4 * p.y + hot * (edge + beam * .32));
  return vec4f(max(vec3f(0.), color), .73 + .27 * edge);
}

fn flame(p: vec2f, light: vec3f, clock: f32) -> vec4f {
  let y = p.y * .5 + .5;
  let n = noise(vec2f(p.x * 3., y * 2. - clock * 6.));
  let f = noise(vec2f(p.x * 9. + n, y * 3. - clock * 9.));
  let fall = 1. - y;
  let d = abs(p.x + (n - .5) * y * .64);
  let k = saturate(1. - d * 1.4 / max(.01, fall)) * (.28 + n * .58 + f * .6)
        * smoothstep(0., .09, y) * fall * fade(abs(p.x));
  return vec4f(light * (k * 2.7 + sq(k) * 1.25) + vec3f(.65, .7, .86) * sq(k), saturate(k) * .86);
}

fn rotateBy(v: vec2f, a: f32) -> vec2f {
  let c = cos(a);
  let s = sin(a);
  return vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
}

// A black cutout at the same radius as the orbiting particles. Two
// concentric torn edges turn independently around the gold crescent.
fn eclipseInk(p: vec2f, phase: f32, gain: f32) -> vec4f {
  let r = length(p);
  if (r > .68) { return vec4f(0.); }
  let axis = p / max(.001, r);
  let cut = noise(rotateBy(axis * 13., phase * .29 - 3.2 * r));
  let notch = noise(rotateBy(axis * 22., -phase * .47 + 2.9 * r));
  let margin = .411 + .19 * cut * cut + .066 * notch;
  let edge = 1. - smoothstep(margin-.007, margin, r);
  let paper = vec3f(.008,.002,.023);
  let iris = mix(vec3f(.47,.036,1.49), vec3f(2.3,.29,.018), smoothstep(-.3,.7,axis.y-axis.x));
  let blade = 1. - smoothstep(.398,.406,r-.064*notch);
  let border = 1. - smoothstep(.38,.386,r-.015*cut);
  let crescent = smoothstep(.344,.352,length(p+vec2f(-.016,.014)));
  let inside = mix(paper,vec3f(2.8,1.09,.092),crescent);
  let rim = mix(inside, vec3f(4.,3.2,1.83), smoothstep(.359,.364,r));
  let outer = mix(paper,iris,blade);
  return vec4f(mix(outer,rim,border),1.) * (gain * edge);
}

fn gravity(uv: vec2f, phase: f32, gain: f32) -> vec4f {
  let p = rotateBy(uv, -.21 - .085 * sin(phase * 1.5));
  let r = length(p);
  if (r > 1.) { return vec4f(0.); }
  let d = p / max(r, .0001);
  let x = r - .365;
  let turbulence = noise(rotateBy(d * 8., phase * .45 - 2.8 * r));
  let corona = noise(rotateBy(d * 24., phase * .34 - 1.22 * r) + vec2f(turbulence));
  let veil = exp(-max(x, 0.) * (9. - 5. * turbulence)) * sq(corona * .66 + turbulence * .7);
  let rim = line(x, .005) + .22 * line(x - .018, .004);
  let day = smoothstep(-.003, .006, x);
  let heat = smoothstep(-.7, 1., d.x * .53 + d.y * .84);
  let hue = mix(vec3f(.47, .045, 1.12), vec3f(1.5, .275, .014), heat);
  let aura = hue * (veil * 1.46 + corona * exp(-abs(x) * 39.) * 1.6);
  let dark = vec3f(.001, .00015, .004) + hue * (.27 * line(x + .024, .002) + .029 * exp(-abs(x) * 14.));
  let sky = mix(dark, aura, day) + mix(vec3f(1.7, .61, 2.7), vec3f(3.7, 2.2, 1.), heat) * rim;
  let disk = vec2f(p.x, p.y * 5.3 + .25);
  let dist = length(disk);
  let flow = phase * 1.98 - .87 * dist;
  let plane = rotateBy(disk / max(.01, dist), flow);
  let f = noise(plane * 3.6 + vec2f(dist * 16.));
  let g = noise(plane * 8.7 + vec2f(dist * 47. + f * .7));
  let streak = pow(.59 * f + .66 * g, 3.) + .17;
  let mask = smoothstep(.38, .46, dist) * (1. - smoothstep(.52, 1.03, dist));
  let visible = mix(day, 1., 1. - smoothstep(-.065, -.031, p.y));
  let plasma = mix(vec3f(.97, .13, .018), vec3f(1.44, .81, .36), saturate((.9 - dist) * 1.24 + f * .38));
  let sheet = mask * visible * streak;
  let gleam = exp(-abs(p.y + .083) * 98.) * exp(-abs(p.x - .37) * 5.);
  let light = sheet * 2.08 + .88 * gleam;
  let color = sky + plasma * light * .75 + vec3f(1.1, .84, .52) * sq(light) * .23;
  return vec4f(color, max(1. - day, saturate(veil + sheet + .4 * rim))) * fade(r) * gain;
}

fn rush(uv: vec2f, seed: f32, light: vec3f, clock: f32) -> vec4f {
  let s = uv.x;
  let y = uv.y;
  let run = s * 5.3 + seed - clock * 3.45;
  let n = noise(vec2f(run, y * 3.));
  let tide = noise(vec2f(run * .53, y * 7. + n * 2.));
  let v = y + .47 * (n - .5) + .26 * (tide - .5);
  let warp = noise(vec2f(run * 1.59, v * 15. + n * 3.));
  let filament = noise(vec2f(run * 1.88, v * 37. + warp * 2.));
  let mask = smoothstep(0., .54, s) * (1. - smoothstep(.87, 1., s)) * fade(abs(y));
  let crest = line(v - .22, .024) + .42 * line(v - .37, .012);
  let plume = saturate(1. - abs(v + .08) * 1.2);
  let fire = smoothstep(.26, .94, plume * (.67 * warp + .36 * n + .37 * tide + .35 * filament));
  let smoke = .23 * plume * warp;
  let hot = mix(light, light * vec3f(1.4, 3., 4.6), fire);
  let rgb = hot * (fire * 1.4 + smoke) + light * crest * 1.45;
  return vec4f(rgb, saturate(fire * .73 + smoke + crest * .42) * min(1., length(light))) * mask;
}

fn compressAir(p: vec2f, age: f32, light: vec3f) -> vec4f {
  let y = p.y;
  let r = abs(y);
  let q = 1. - sq(1. - age);
  let grain = noise(vec2f(y * 12., age * 3.));
  let ridge = .09 + .53 * q - (.63 + .31 * q) * y * y;
  let d = p.x - ridge + (.014 + .071 * age) * (grain - .5);
  let width = (.051 - .033 * age) * (1.15 - .68 * r);
  let face = line(d, width);
  let split = line(d + .082 + .075 * grain + q * .08, width * .54);
  let rim = line(d - .062 - q * .081, width * .42);
  let ribs = noise(vec2f(y * 43. + 3. * d, grain + age * 4.));
  let dust = saturate(1. - abs(d + .15 + grain * .12) * 2.2) * saturate(.24 + ribs - .72 * age);
  let core = face * (.66 + .7 * grain) + split * ribs + rim * .67;
  let flash = exp(-4.2 * abs(d)) * sq(1. - age);
  let rgb = light * (core * 1.7 + .44 * flash + .23 * dust * ribs) + vec3f(1., .92, .72) * face * flash * .8;
  return vec4f(rgb, saturate(.76 * dust + .51 * core)) * fade(r) * fade(abs(p.x)) * (1. - age);
}
`),Lt=C(`
fn combatLight(p: vec2f, light: vec3f, brush: vec2f) -> vec4f {
  if (brush.x < .5) {
    let edge = max(0., 1. - dot(p, p));
    return vec4f(light * edge * edge, 1.);
  }
  if (brush.x < 3.5) {
    let across = saturate(1. - abs(p.y));
    return vec4f(light * across * across, 1.);
  }
  let q = abs(p);
  let falloff = 1. - min(length(p), 1.);
  let core = max(0., 1. - 5. * dot(q, q));
  let ray = exp(-30. * min(q.x, q.y)) + .55 * exp(-32. * abs(q.x - q.y));
  let glow = core * core * core * vec3f(2.8, 2.1, 1.25) + vec3f(ray * falloff * falloff * 3.);
  return vec4f(light * glow, 1.);
}
`),Ce=C(`
fn mist(p: vec2f, light: vec3f, brush: vec2f, clock: f32) -> vec4f {
  let n = cloud(p * 2.1 + vec2f(brush.y, -clock * .61));
  let f = cloud(4. * p + vec2f(n * 3. - clock * .37));
  let foam = smoothstep(.11, .81, 1. - dot(p, p) + .6 * (n - .5))
           * smoothstep(.16, .78, n * .33 + f * .67)
           * (1. - smoothstep(.54, .99, dot(p, p)));
  return vec4f(light * foam * (.05 + f * f * .65), foam * .9 * min(1., length(light) * 2.));
}

fn hash(p: vec2f) -> f32 {
  let q = fract(p.xyx * vec3f(.1031, .11369, .13787));
  let h = q + vec3f(dot(q, q.yzx + vec3f(19.19)));
  return fract((h.x + h.y) * h.z);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.), vec2f(1.), fract(p));
  let row0 = mix(hash(i), hash(i + vec2f(1., 0.)), f.x);
  let row1 = mix(hash(i + vec2f(0., 1.)), hash(i + vec2f(1.)), f.x);
  return mix(row0, row1, f.y);
}

fn cloud(p: vec2f) -> f32 {
  let m = mat2x2f(1.68, 1.21, -1.21, 1.68);
  return .55 * noise(p) + .29 * noise(m * p) + .16 * noise(m * m * p);
}
`);function qe(a,s,t){let l=a.material;if(!l?.isShaderMaterial)return;let n=a.name==="Hammer fragments",o=a.name==="Skill surfaces";if(!n&&!o&&a.name!=="Duskward • Combat light")return;let e=new je,r=G(l.uniforms.clock.value);e.uniforms={clock:r},e.name=a.name,e.side=l.side,e.fog=l.fog,e.transparent=l.transparent,e.forceSinglePass=l.forceSinglePass,e.depthWrite=l.depthWrite,e.blending=l.blending,e.blendSrc=l.blendSrc,e.blendDst=l.blendDst;let i=T("position","vec3"),c=T("brush","vec2"),d=Ze.mul(S(i,1)),u=c.x.greaterThan(7.5).and(c.x.lessThan(8.5)),m=u.select(1,v(.34,1.35,d.z.negate())),h=Ee(T("radiance","vec3").mul(m));e.vertexNode=u.select(S(i.xy,5e-4,1),Pe.mul(d)),n?(e.uniforms.strength=G(l.uniforms.strength.value),e.fragmentNode=Dt(j(),h,c,r,e.uniforms.strength)):o?e.fragmentNode=(t??Ce)(j(),h,c,r):e.fragmentNode=s?s(j(),h,c,r):Lt(j(),h,c),a.material=e,l.dispose()}function al(a,s,t){for(let l of a.children)if(l.name==="Skill preview"||l.name==="Combat skills")for(let n of l.children)qe(n,t&&s,t);else l.name==="Duskward • Combat light"&&qe(l,s)}var sl=C(`
fn combatBrush(p: vec2f, light: vec3f, brush: vec2f, clock: f32) -> vec4f {
  let a = brush.x;
  let t = brush.y;
  let across = saturate(1. - abs(p.y));
  let profile = across * across;
  let d = length(p);
  let footprint = max(.0001, fwidth(d));
  var glow = light;
  if (a < .5) {
    let edge = max(0., 1. - dot(p,p));
    glow *= edge * edge;
  } else if (a < 1.5) {
    let mist = brushNoise(p*vec2f(17.,6.) + clock*vec2f(-3.,1.5));
    let edge = exp(-abs(p.y - .875 + .035 * (mist - .5)) * 35.);
    let twist = pow(abs(sin(p.y*37.3 + mist*1.5)),19.);
    let reach = smoothstep(.01,.73,p.y)*(1.-smoothstep(.937,1.,p.y));
    let sheet = .13 + smoothstep(.05,.54,p.x)*(.24+.74*mist)+twist*.45;
    glow *= max(0.,1.-p.x)*reach*(vec3f(sheet*(.43+.73*mist))+edge*vec3f(4.,5.3,11.));
  } else if (a < 2.5) {
    let mist = brushNoise(p * vec2f(6.,18.) - vec2f(clock*6.,0.));
    glow *= vec3f(profile*(.25+mist*.36) + profile*profile*1.1) + pow(profile,9.)*vec3f(3.2,4.5,13.);
  } else if (a < 3.5) {
    glow *= profile;
  } else if (a < 4.5) {
    let f = brushNoise(p*2.7 + vec2f(clock*.3,-clock));
    let shape = saturate(1.-dot(p,p)) * smoothstep(.1,.8,f);
    glow *= shape*shape;
  } else if (a < 5.5) {
    let theta = atan2(p.y,p.x+.00001);
    let rim = brushBand(d,.988,.006,footprint);
    let split = brushBand(d,.937,.0024,footprint);
    let rune = smoothstep(.88,.9,d)*(1.-smoothstep(.94,.945,d))
       *pow(abs(cos(theta*16.+clock*.4)),42.);
    let fill = brushBand(d,.98*t,.012,footprint);
    let pulse = .94+.06*sin(27.*clock);
    let red = step(d,.99)*(.026+.135*t+.28*pow(min(d,1.),6.));
    let sweep = .105*smoothstep(.98*t-.03,.98*t,d)*step(d,.989);
    glow *= pulse*(red+sweep+rim*2.+split*.74+rune*1.2+fill*1.15);
  } else if (a < 6.5) {
    let edge = brushBand(d,.94,.011,footprint);
    let ripple = brushBand(d,.83,.0033,footprint);
    let inner = step(d,.95)*pow(min(1.,d/.95),15.);
    glow *= edge*2.3+ripple*.42+inner*.46;
  } else if (a < 7.5) {
    let streak = brushNoise(vec2f(p.y*37.,p.x*2.-clock*4.));
    let rays = brushNoise(vec2f(p.y*93.,p.x*5.-clock*7.));
    glow *= (1.-smoothstep(.52,1.,p.x))*profile*(.4+2.75*streak*streak+.72*rays+3.4*pow(profile,10.));
  } else if (a < 8.5) {
    glow *= profile * max(0.,1.-p.x*p.x);
  } else if (a < 9.5) {
    let theta = atan2(p.y,p.x+.00001)+t;
    let facets = cos(6.*theta);
    let ticks = step(.57,cos(48.*theta))*smoothstep(.795,.835,d)*(1.-smoothstep(.88,.9,d));
    let petals = brushBand(d,.58+.14*facets,.008,footprint)+brushBand(d,.58-.14*facets,.005,footprint);
    let gate = smoothstep(-.66,-.51,facets);
    let rim = brushBand(d,.955,.008,footprint)*gate+brushBand(d,.914,.002,footprint)+brushBand(d,.79,.005,footprint)*.75;
    let nodes = length(vec2f(d-.855,.15*sin(3.*theta)));
    glow *= rim+petals*.65+ticks*.53+brushBand(nodes,.058,.009,footprint)*1.8+brushBand(d,.367,.004,footprint);
  } else if (a < 10.5) {
    let q = abs(p);
    let falloff = 1.-min(d,1.);
    let core = max(0.,1.-5.*dot(q,q));
    let ray = exp(-30.*min(q.x,q.y))+.55*exp(-32.*abs(q.x-q.y));
    glow *= core*core*core*vec3f(2.8,2.1,1.25)+vec3f(ray*falloff*falloff*3.);
  } else {
    let age = saturate(p.x);
    let run = age-clock*5.88;
    let eddy = brushNoise(vec2f(8.*run,p.y*6.-age*3.));
    let wake = brushNoise(vec2f(17.*run+eddy,29.*p.y+2.3*eddy));
    let sparks = brushNoise(vec2f(26.*run,p.y*91.+4.*eddy));
    let filaments = pow(sparks,5.)*(.45+2.*wake);
    let rim = exp(-abs(p.y-.86+.092*(eddy-.5))*33.);
    let heat = smoothstep(.32,.91,wake+.17*(eddy-.5)-age*.16);
    let mask = smoothstep(.22,.81,p.y)*(1.-smoothstep(.9,1.,p.y));
    let body = .083+heat*.9+filaments+rim*1.33;
    glow *= mask*(1.-age)*body*vec3f(1.21,.72+rim*3.6+heat,.44+rim*8.);
  }
  return vec4f(glow,1.);
}

fn brushHash(p: vec2f) -> f32 {
  let h = fract(p.xyx * vec3f(.1031,.1030,.0973));
  let q = h + vec3f(dot(h,h.yzx + vec3f(33.33)));
  return fract((q.x+q.y)*q.z);
}

fn brushNoise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(brushHash(i),brushHash(i+vec2f(1.,0.)),f.x),
             mix(brushHash(i+vec2f(0.,1.)),brushHash(i+vec2f(1.)),f.x),f.y);
}

fn brushBand(d: f32, r: f32, thickness: f32, footprint: f32) -> f32 {
  return (1.-smoothstep(thickness,thickness+footprint,abs(d-r))) * min(1.,thickness*3./footprint);
}
`),rl=C(`
fn skillSurfaces(p: vec2f, light: vec3f, brush: vec2f, clock: f32) -> vec4f {
  let kind = brush.x;
  let a = brush.y;
  let pixel = max(vec2f(.00001), fwidth(p));
  let aa = .7 * max(pixel.x, pixel.y);
  var color: vec4f;
  if (kind < 1.) { color = silk(p, light, clock, a, pixel); }
  else if (kind < 2.5) { color = seal(p, light, a, aa); }
  else if (kind < 3.5) { color = surge(p, light, clock, aa); }
  else if (kind < 4.5) { color = glass(p, light, clock, a, aa); }
  else if (kind < 5.5) { return mist(p, light, brush, clock); }
  else if (kind < 6.5) { color = blade(p, light, a, aa); }
  else if (kind < 8.) { color = impact(p, light, a); }
  else if (kind < 9.5) { color = feather(p, light, a, pixel); }
  else if (kind < 10.5) { color = scales(p, light, clock, a, pixel); }
  else { color = gilt(p, light, clock, a, pixel.y); }
  return vec4f(color.rgb, color.a * min(1., length(light)*2.));
}

fn stroke(d: f32, w: f32, aa: f32) -> f32 {
  return (1.-smoothstep(w-aa,w+aa,abs(d))) * min(1.,w*1.9/aa);
}

fn pulse(d: f32, w: f32) -> f32 {
  return exp(-abs(d)/w);
}

fn petal(p: vec2f, w: f32, h: f32) -> f32 {
  return abs(p.x)/w+abs(p.y)/h-1.;
}

fn silk(p: vec2f, light: vec3f, clock: f32, age: f32, pixel: vec2f) -> vec4f {
  let x = p.x;
  let y = .5+.5*p.y;
  let flow = 2.4*x-clock*2.8-age;
  let n = cloud(vec2f(flow,y*3.));
  let swirl = (n-.5)*(.44-.29*x);
  let rim = y-.866+swirl*.14;
  let strands = noise(vec2f(flow*2.,y*38.+swirl*7.));
  let layer = cloud(vec2f(flow*2.1,(y+swirl*.44)*12.));
  let ends = smoothstep(0.,.28+swirl*.32,x)*smoothstep(0.,mix(.045,.16,layer),1.-x);
  let fade = ends*smoothstep(0.,.46,y)*(1.-smoothstep(.92,1.,y));
  let erosion = smoothstep(.28,.67,layer*.82+x*.24+y*.1);
  let fiber = pow(.5+.5*sin(y*53.+swirl*13.+flow),10.);
  let filaments = .08+.58*strands*strands+.36*fiber;
  let body = (.035+filaments*erosion)*(.34+n)*(.28+.59*y);
  let aa = .35*pixel.y+.08*pixel.x;
  let edge = pulse(rim,.045)+stroke(rim,.007,aa)*1.93+stroke(rim+.087,.003,aa)*.55;
  var color = light*(body+edge+filaments*pulse(y-.58+swirl,.086)*.48);
  color += mix(normalize(light+vec3f(.00001)),vec3f(1.),.42)*stroke(rim-.051,.0035,aa)*length(light);
  return vec4f(color*fade,.46*fade*erosion);
}

fn seal(p: vec2f, light: vec3f, spin: f32, aa: f32) -> vec4f {
  let r = length(p);
  let a = atan2(p.y,p.x+.00001)+spin;
  let sector = 3.14159265/6.;
  let q = (fract(a/sector+.5)-.5)*sector;
  let cell = r*vec2f(sin(q),cos(q));
  var gold = stroke(r-.92,.003,aa)+stroke(r-.89,.008,aa)+stroke(r-.62,.003,aa);
  let ticks = stroke(sin(a*72.),.17,aa*84.)*smoothstep(.801,.81,r)*(1.-smoothstep(.87,.88,r));
  let needle = petal(cell-vec2f(0.,.705),.045,.276);
  let leaf = petal(cell-vec2f(0.,.56),.118,.21);
  gold += stroke(needle,.079,aa*24.)+.63*stroke(leaf,.046,aa*10.)+ticks*.65;
  let petals = length(cell-vec2f(.15,.36))-.323;
  let petals2 = length(cell-vec2f(-.15,.36))-.323;
  let knots = stroke(petals,.004,aa)+stroke(petals2,.004,aa);
  let cut = stroke(r-.773,.004,aa)*smoothstep(.028,.05,abs(q)*r);
  let runes = stroke(petal(cell-vec2f(0.,.86),.018,.032),.22,aa*62.);
  let aura = pulse(r-.89,.085)+pulse(needle,.42)+.33*pulse(petals,.06);
  let color = (gold*1.38+.1*aura+runes*2.4)*light
      + vec3f(.12,.54,1.)*length(light)*(.84*knots+cut+.39*stroke(r-.352,.004,aa));
  return vec4f(color,.15*(1.-smoothstep(.56,.94,r)));
}

fn surge(p: vec2f, light: vec3f, clock: f32, aa: f32) -> vec4f {
  let r = length(p);
  let dir = p/max(.001,r);
  let n = cloud(6.*p+2.*dir+vec2f(clock*.45));
  let f = noise(dir*49.+vec2f(n*1.5));
  let d = r-.80+.14*(n-.5)+.034*(f-.5);
  let wisps = noise(dir*24.+vec2f(7.*d-4.*clock,n));
  let rim = pulse(d,.033)*(.65+f)+stroke(d,.006,aa)*1.1;
  let wake = pulse(d+.1,.14)*(.14+.6*wisps)*smoothstep(.15,.7,f);
  let streak = pulse(r-.64,.21)*pow(f,6.)*1.8;
  let fade = (1.-smoothstep(.88,.995,r))*smoothstep(.12,.42,r);
  return vec4f(light*(rim+wake+streak)*fade,.32*wake*fade);
}

fn glass(p: vec2f, light: vec3f, clock: f32, age: f32, aa: f32) -> vec4f {
  let grid = p*vec2f(4.8,2.35);
  let tile = vec2f(1.73205,1.);
  let a = (fract(grid/tile)-vec2f(.5))*tile;
  let b = (fract(grid/tile+vec2f(.5))-vec2f(.5))*tile;
  let h = select(b,a,dot(a,a)<dot(b,b));
  let edge = .5-max(abs(h.y),dot(abs(h),vec2f(.866,.5)));
  let random = hash(floor((grid-h)*10.));
  let border = 1.-max(abs(p.x),abs(p.y));
  let wave = pulse(length(p*vec2f(1.8,1.))-.15-age*2.1,.12);
  let facets = .13+.36*random+wave*1.24;
  let bevel = stroke(edge,.012,aa*3.6)*facets+.3*stroke(edge-.052,.006,aa*3.6)*wave;
  let fresnel = pow(abs(p.x),3.)+.52*pow(abs(p.y),3.);
  let strands = noise(vec2f(grid.x*9.,grid.y*1.5-clock*2.));
  let fill = facets*(.07+.15*strands)+fresnel*.35;
  let outer = stroke(border-.035,.007,aa)+.6*stroke(border-.066,.003,aa);
  let glow = light*(fill+bevel*1.4+fresnel*pulse(border,.07))+vec3f(1.,.58,.15)*outer*length(light);
  let fade = smoothstep(0.,.023,border);
  return vec4f(glow*fade,fade*(.32+facets*.16));
}

fn blade(p: vec2f, light: vec3f, age: f32, aa: f32) -> vec4f {
  let x = abs(p.x);
  let y = .5+.5*p.y;
  let width = min(.26+.095*y,y*2.1)+.09*smoothstep(.56,.74,y);
  let bevel = x/max(width,.001);
  let tip = max(x-width,y-.74);
  let ridge = stroke(p.x,.011,aa)+stroke(x-width,.018,aa)*1.4;
  let fuller = stroke(bevel-.55,.033,aa*3.5)*smoothstep(.22,.43,y);
  let facet = .025+.105*step(0.,p.x)+.31*step(.69,bevel);
  let jewel = petal(vec2f(p.x,y-.74),.24,.096);
  let wing = petal(vec2f(p.x,y-.754-.106*x*x),.99,.042);
  let guard = petal(vec2f(p.x,y-.72+.062*x),.71,.033);
  let pommel = petal(vec2f(p.x,y-.943),.16,.057);
  let handle = max(x-.065,abs(y-.855)-.082);
  let hilt = min(min(wing,guard),min(pommel,handle));
  let sweep = pulse(y-fract(age*.73),.061);
  let metal = light*(facet+ridge+fuller+.6*sweep)*step(tip,0.);
  let aureate = vec3f(1.,.43,.054)*length(light);
  let gold = step(hilt,0.)*(.25+.56*step(.026,x))+.62*stroke(hilt,.019,aa)+stroke(jewel,.091,aa*7.);
  let runes = stroke(petal(vec2f(p.x,fract(y/.093)*.093-.0465),.084,.033),.18,aa*19.)*step(.28,y)*step(y,.65);
  let color = metal+aureate*(gold+1.6*runes)+light*pulse(tip,.13)*.24;
  return vec4f(mix(color,vec3f(.025,.35,.9)*length(light),step(jewel,-.12)),.97*step(min(min(tip,hilt),jewel),0.));
}

fn impact(p: vec2f, light: vec3f, age: f32) -> vec4f {
  let r = length(p);
  let dir = p/max(.001,r);
  let spread = noise(dir*12.5);
  let shard = pow(noise(dir*34.),6.);
  let core = pulse(r,.155);
  let ray = shard*(1.-smoothstep(.14,.39+.59*spread,r));
  let spike = pow(abs(dot(dir,vec2f(.821,.571))),220.)*pulse(r,.32);
  let halo = pulse(r-.33-.7*age+.018*spread,.03);
  let glow = light*(.64*core+2.8*ray+1.84*spike+.19*halo*spread);
  return vec4f(glow*(1.-smoothstep(.82,.999,r)),0.);
}

fn feather(p: vec2f, light: vec3f, pulseAt: f32, pixel: vec2f) -> vec4f {
  let u = p.x;
  let v = abs(p.y);
  let split = u-.15*v*(1.22-u);
  let rake = split*40.+.22*sin(17.*split);
  let filaments = .5+.5*cos(6.283*rake);
  let grain = mix(filaments,.5,smoothstep(.14,.52,40.*(pixel.x+.15*pixel.y)));
  let notch = smoothstep(.78,.99,noise(vec2f(split*24.,sign(p.y)*4.)));
  let width = 1.-.24*notch-.065*(1.-grain);
  let mask = (1.-smoothstep(width-.19,width,v))*smoothstep(0.,.23,u)*(1.-smoothstep(.90,1.,u));
  let keel = stroke(p.y,.052,.7*pixel.y)*.82+pulse(v,.21)*.74;
  let bevel = stroke(v-width+.2,.045,.7*pixel.y)*.48;
  let sheen = pulse(split-pulseAt,.094);
  let barbs = (.21+.38*grain)*(.63+.37*step(0.,p.y));
  var glow = mix(light,light.bgr,.05*u)*(barbs+bevel+.6*sheen);
  glow += mix(light,vec3f(length(light)),.28)*(keel+.28*sheen);
  return vec4f(glow*mask,mask*(.7+.2*grain));
}

fn scales(p: vec2f, light: vec3f, clock: f32, sector: f32, pixel: vec2f) -> vec4f {
  let u = p.x*26.;
  let v = sector+.5+.5*p.y;
  let y = fract(v)*2.-1.;
  let tile = u+fract(floor(v)*.5)+.42*y*y;
  let x = fract(tile);
  let notch = abs(fract(tile+.5)-.5);
  let relief = pow(x,3.)*(1.-.62*y*y);
  let piping = stroke(notch,.032,.7*(pixel.x*26.+pixel.y*.84*abs(y)))*.67+pulse(notch,.072)*.46;
  let glint = pulse(x-.86,.06)*(.23+.77*abs(y));
  let lit = .5+.5*cos(v*1.25664-2.51);
  let sweep = pulse(p.x-.92+fract(clock*2.21)*1.35,.085);
  let grain = noise(vec2f(u*1.5,v*2.-clock*.71));
  let gold = light.r*vec3f(1.,.46,.069);
  let base = light*(.086+.31*grain+.49*relief+.18*lit);
  let edge = gold*(piping+glint+.13*stroke(y,.063,.7*pixel.y))*(.56+lit*.44+sweep);
  let spine = stroke(abs(v-2.5)-1.5,.055,.35*pixel.y)+pulse(abs(v-2.5)-1.5,.105);
  return vec4f(base+edge+gold*(.78*spine+.37*sweep),.96);
}

fn gilt(p: vec2f, light: vec3f, clock: f32, facet: f32, pixel: f32) -> vec4f {
  let bevel = stroke(abs(p.y)-.95,.061,.7*pixel)+pulse(abs(p.y)-1.,.16);
  let brush = noise(vec2f(p.x*4.-clock*1.3,p.y*9.+facet));
  let shine = pulse(p.y+.26*sin(p.x*3.+facet),.26);
  let rim = mix(light,vec3f(1.,.59,.12)*light.r,.62);
  let face = light*(.16+.28*brush+.24*shine+.09*cos(facet));
  return vec4f(face+rim*bevel*.58,.95);
}
`,[Ce]);export{Qt as a,ye as b,Yt as c,St as d,jt as e,tl as f,Ft as g,Xt as h,Kt as i,Jt as j,Zt as k,ll as l,al as m,sl as n,rl as o,el as p};
