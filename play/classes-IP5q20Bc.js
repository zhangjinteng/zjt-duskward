const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["play/forest-gpu-C8ioUafP.js","play/instancing-C5R2DWSz.js","play/forge-glsl-CoHzs9Xy.js","play/random-DsFF2c0-.js","play/vendor/three-webgl-CoCH-0n9.js","play/forge-wgsl-C9mqAMMU.js","play/three-webgpu-C5DC1696.js","play/menu-Ct_HTWU9.js","play/core/assets-BoU8BUMa.js"])))=>i.map(i=>d[i]);
import{w,aV as E,C as $,aN as H}from"./menu-Ct_HTWU9.js";import{i as W,C as z,j as I,w as M,a as V,b as A,$ as D,r as L,u as N,G as Q,L as R,E as T}from"./pipeline-CE_AL24Y.js";import{i as y,aL as U,n as C,t as q,B as F,H as Y,h as Z,O as J,a0 as K,L as X}from"./three-webgpu-C5DC1696.js";import{f as ee,l as ae}from"./wardrobe-CZpcW7HT.js";import{bC as te}from"./skills-Cv6skIj0.js";import{Vc as re,Ic as j}from"./vendor/three-webgl-CoCH-0n9.js";import"./core/assets-BoU8BUMa.js";async function ie(a,n,s){let c=y(0),f,o,g,p,i=await ee(a,n,s,{propModel:I(n.model,c),nodeMaterial(e,l,{mannequin:d,atlas:b,skinMap:x}){return d?(l.needsUpdate=!0,W(e,l,b,x)):(p=z(l,c,{primary:o,alternate:g}),p)}});return{wear(e,l){[o,g]=[l,...E(l)].filter(d=>w(d).docks),f?.dispose(),i.wear(e),f=M(a.getObjectByName("fighter-body"),l)},update(e,l,d){c.value+=l,i.update(e,l,d),o&&(p.visible=w(e.weapon).docks||!!(e.secondary&&w(e.secondary).docks)),f.update(e)},dispose(){f?.dispose(),i.dispose()}}}var O={};$(O,{shadow:()=>U,stageEffects:()=>ne,stageStone:()=>le});var se=C(`
fn inlay(point: vec2f, pixel: vec2f, metal: vec3f, world: vec3f, lamp: vec3f, energy: vec3f) -> vec4f {
  let r = length(point);
  let edge = max(.001,fwidth(r));
  let a = atan2(point.y,point.x+.000001);
  let rays = abs(fract(a*7.63944+.5)-.5);
  let mark = abs(fract(a*1.90986+.5)-.5);
  let veins = rock(point*17.+rock(point*5.)*.93);
  let noise = .48*veins+.27*rock(point*50.)+.25*grain(pixel);
  let light = .4+.6*smoothstep(-.32,1.,point.y);
  let slate = vec3f(.038,.04,.056)*(.22+1.28*noise)*light;
  let seam = min(abs(r-.86),abs(r-.98));
  var line = min(seam,min(abs(r-.967),abs(r-.78)));
  line = min(line,abs(abs(r-.916)+.55*mark-.034));
  line = min(line,max(.08*rays,abs(r-.896)-.013));
  let inset = 1.-smoothstep(.001,.002+edge,line);
  let groove = 1.-smoothstep(.003,.006+edge,seam);
  var color = slate+metal*light*(.13+noise)*(.8*inset+groove+.22*exp(-58.*seam));
  color += metal*.046*light*noise*exp(-abs(point.x)*2.);
  color *= 1.-.94*exp(-dot(point,point)*6.);
  let delta = lamp-world;
  color += energy*(.043+.13*noise)/(1.+dot(delta,delta));
  return vec4f(color,1.-smoothstep(1.14,2.65,r));
}

fn grain(p: vec2f) -> f32 {
  var s = fract(p.xyx*vec3f(.1031,.103,.0973));
  s += dot(s,s.yzx+33.33);
  return fract((s.x+s.y)*s.z);
}

fn rock(p: vec2f) -> f32 {
  let i = floor(p);
  let f = smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(grain(i),grain(i+vec2f(1.,0.)),f.x),mix(grain(i+vec2f(0.,1.)),grain(i+1.),f.x),f.y);
}
`);function le(a,n){let s=new q;return s.transparent=!0,s.depthWrite=!1,s.fragmentNode=se(F(Y.xy),Z.xy,y(new re(a)),J,y(n.position),y(n.color).mul(K("intensity","float",n))),s}var _=C(`
fn coverage(light: vec4f) -> vec4f {
  let alpha = saturate(max(max(light.r, light.g), light.b) * .75);
  return vec4f(light.rgb / max(alpha, .0001), alpha);
}
`),B=(...a)=>_(V(...a));function ne(a,n,s){let{graphics:c,renderer:f,stageLamp:o}=s,g=A(()=>a.getObjectByName("echo-batch-hero"),o),p=new j,i=new j,e;function l(t,r){let m=r.length();m&&(p.lerp(t,m/(m+i.length())),i.add(r))}function d(){if(e)return;e=D(a,{setLight:l});let t=a.getObjectByName("Hammer particle trails");t.material.fragmentNode=_(t.material.fragmentNode)}function b(t,r,m){let v=r.resolveWeapon(t),h=t==="hammer";h&&(v.prepare(te),d()),L(a,B,N),g(!0);let u=a.getObjectByName("Combat skills"),G=[...u.children,a.getObjectByName("Duskward • Combat light"),a.getObjectByName("echo-batch-hero"),h&&a.getObjectByName("Hammer particle trails")].filter(Boolean),S=u.visible;u.visible=!0;try{let k=ae(G,m);return!h||c.tier.shadow<=256?k:Promise.all([k,e.prepare(f)])}finally{u.visible=S}}let x={begin(t,r){d(),e.fields.begin(t,r)},clear(){e?.reset()},sun(t,r){e.fields.sun(t,r)},crystal(t,r,m){e.fields.crystal(t,r,m)}};function P(t){o.intensity=0,g(!0),t?.setLight?.(p,i.setScalar(0)),e&&(e.reset(),e.update(f,null,c.tier,!1,n))}return{fields:x,prepare:b,update(t,r,m,v){if(L(a,B,N),p.copy(r.position),i.set(r.color.r,r.color.g,r.color.b).multiplyScalar(v?0:.52*r.intensity).clampLength(0,3.5),e){let u=!v&&t.weapon==="hammer";e.update(f,t,c.tier,u,n,c.tier.shadow>256)}m?.setLight?.(p,i);let h=i.length();o.intensity=0,h>.001&&(o.position.copy(p),o.color.setRGB(i.x,i.y,i.z).multiplyScalar(1/h),Q(o,t,h)),g(!0)},reset:P,dispose(){g(!1),o.intensity=0,e?.dispose()}}}async function he(a,n){let s=await R(a,n,new X({canvas:a,powerPreference:"high-performance",alpha:!0,antialias:!0}));return{...s,createStageCast:ie,...O,backend(c){return{name:"WebGPU Classes/"+s.device.adapterInfo?.architecture,timer:T(s.device,c?12:1)}},forest:()=>H(()=>import("./forest-gpu-C8ioUafP.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))}}export{he as openClasses};
