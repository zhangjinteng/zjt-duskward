const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["play/forest-gpu-BJrXSkmi.js","play/instancing-kwvzk7d4.js","play/forge-glsl-CoHzs9Xy.js","play/random-DsFF2c0-.js","play/vendor/three-webgl-CoCH-0n9.js","play/forge-wgsl-C9mqAMMU.js","play/three-webgpu-C5DC1696.js","play/menu-Cckx1UK-.js","play/core/assets-BoU8BUMa.js"])))=>i.map(i=>d[i]);
import{w as x,aV as E,C as W,aN as H}from"./menu-Cckx1UK-.js";import{i as V,C as $,j as z,w as I,a as A,b as D,$ as M,r as N,u as j,G as Q,L as R,E as T}from"./pipeline-CzNhI-UZ.js";import{i as u,aL as U,n as C,t as F,B as Y,H as Z,h as q,O as J,a0 as K,L as X}from"./three-webgpu-C5DC1696.js";import{f as ee,w as te}from"./wardrobe-CUcGKzji.js";import{bC as ae}from"./skills-Dk1AKsFR.js";import{Vc as re,Ic as B}from"./vendor/three-webgl-CoCH-0n9.js";import"./core/assets-BoU8BUMa.js";async function ie(t,l,s){let c=u(0),f,n,g,p,i=await ee(t,l,s,{propModel:z(l.model,c),nodeMaterial(e,o,{mannequin:d,atlas:b,skinMap:w}){return d?(o.needsUpdate=!0,V(e,o,b,w)):(p=$(o,c,{primary:n,alternate:g}),p)}});return{wear(e,o){[n,g]=[o,...E(o)].filter(d=>x(d).docks),f?.dispose(),i.wear(e),f=I(t.getObjectByName("fighter-body"),o)},update(e,o,d){c.value+=o,i.update(e,o,d),n&&(p.visible=x(e.weapon).docks||!!(e.secondary&&x(e.secondary).docks)),f.update(e)},dispose(){f?.dispose(),i.dispose()}}}var O={};W(O,{shadow:()=>U,stageEffects:()=>le,stageStone:()=>oe});var se=C(`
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
`);function oe(t,l){let s=new F;return s.transparent=!0,s.depthWrite=!1,s.fragmentNode=se(Y(Z.xy),q.xy,u(new re(t)),J,u(l.position),u(l.color).mul(K("intensity","float",l))),s}var _=C(`
fn coverage(light: vec4f) -> vec4f {
  let alpha = saturate(max(max(light.r, light.g), light.b) * .75);
  return vec4f(light.rgb / max(alpha, .0001), alpha);
}
`),L=(...t)=>_(A(...t));function le(t,l,s){let{graphics:c,renderer:f,stageLamp:n}=s,g=D(()=>t.getObjectByName("echo-batch-hero"),n),p=new B,i=new B,e;function o(a,r){let m=r.length();m&&(p.lerp(a,m/(m+i.length())),i.add(r))}function d(){if(e)return;e=M(t,{setLight:o});let a=t.getObjectByName("Hammer particle trails");a.material.fragmentNode=_(a.material.fragmentNode)}function b(a,r,m){let y=r.resolveWeapon(a),h=a==="hammer";h&&(y.prepare(ae),d()),N(t,L,j),g(!0);let v=t.getObjectByName("Combat skills"),G=[...v.children,t.getObjectByName("Duskward • Combat light"),t.getObjectByName("echo-batch-hero"),h&&t.getObjectByName("Hammer particle trails")].filter(Boolean),S=v.visible;v.visible=!0;try{let k=te(G,m);return!h||c.tier.shadow<=256?k:Promise.all([k,e.prepare(f)])}finally{v.visible=S}}let w={begin(a,r){d(),e.fields.begin(a,r)},clear(){e?.reset()},sun(a,r){e.fields.sun(a,r)},crystal(a,r,m){e.fields.crystal(a,r,m)}};function P(a){n.intensity=0,g(!0),a?.setLight?.(p,i.setScalar(0)),e&&(e.reset(),e.update(f,null,c.tier,!1,l))}return{fields:w,prepare:b,update(a,r,m,y){if(N(t,L,j),p.copy(r.position),i.set(r.color.r,r.color.g,r.color.b).multiplyScalar(y?0:.52*r.intensity).clampLength(0,3.5),e){let v=!y&&a.weapon==="hammer";e.update(f,a,c.tier,v,l,c.tier.shadow>256)}m?.setLight?.(p,i);let h=i.length();n.intensity=0,h>.001&&(n.position.copy(p),n.color.setRGB(i.x,i.y,i.z).multiplyScalar(1/h),Q(n,a,h)),g(!0)},reset:P,dispose(){g(!1),n.intensity=0,e?.dispose()}}}async function he(t,l){let s=await R(t,l,new X({canvas:t,powerPreference:"high-performance",alpha:!0,antialias:!0}));return{...s,createStageCast:ie,...O,backend(c){return{name:"WebGPU Classes/"+s.device.adapterInfo?.architecture,timer:T(s.device,c?12:1)}},forest:()=>H(()=>import("./forest-gpu-BJrXSkmi.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))}}export{he as openClasses};
