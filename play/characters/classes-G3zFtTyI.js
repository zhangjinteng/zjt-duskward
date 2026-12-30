const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["play/scenes/forest-gpu-yQuCUuPD.js","play/effects/instancing-BwPhVp5l.js","play/shaders/forge-glsl-oIYKorNz.js","play/core/random-Dq9123Wn.js","play/vendor/three-webgl-CoCH-0n9.js","play/shaders/forge-wgsl-8_QEO6IN.js","play/vendor/three-webgpu-PtgnQ5_5.js","play/core/exports-DsRW2w44.js"])))=>i.map(i=>d[i]);
import{__vitePreload as E}from"../_virtual/preload-helper-Dx_QtaPd.js";import{g as W,j as $,k as z,i as H,n as I,d as M,l as R,m as j,o as N,e as q,a as A,p as D}from"../rendering/gpu-pipeline-B6MOcN72.js";import{q as y,Ra as Q,Pa as L,Ca as T,O as U,ca as V,X,ea as F,ua as Y,Xa as Z}from"../vendor/three-webgpu-PtgnQ5_5.js";import{availablePartners as J}from"../config/pairs-M6Pqoq5l.js";import"../animation/cloth-Bn4L_NZa.js";import{a as K}from"../rendering/visibility-C6wlmM6N.js";import"../skills/fusion-6m5-uhi0.js";import{c as ee}from"../animation/skeleton-B98BZmxi.js";import{createWeaponTrail as te}from"../effects/weapon-trails-7n02anuC.js";import"../config/outfits-c6lINa3K.js";import"../core/loadout-CL3n2MQU.js";import"../config/roster-DXKsym-B.js";import"../skills/get-skills-lA5REEJ1.js";import"../input/keyboard-D_9w7y0F.js";import"../effects/hammer-D11jkuo6.js";import"../effects/brush-strokes-BI9W2bb8.js";import{Vc as ae,Ic as O}from"../vendor/three-webgl-CoCH-0n9.js";import"../animation/idle-CJiOQn_X.js";import"../core/assets-C0x2qK5r.js";import{weaponLook as w}from"../config/rules-DQTklLhL.js";import{defineGetters as re}from"../core/exports-DsRW2w44.js";async function ie(t,l,o){let p=y(0),f,n,g,m,i=await ee(t,l,o,{propModel:z(l.model,p),nodeMaterial(e,s,{mannequin:d,atlas:b,skinMap:x}){return d?(s.needsUpdate=!0,W(e,s,b,x)):(m=$(s,p,{primary:n,alternate:g}),m)}});return{wear(e,s){[n,g]=[s,...J(s)].filter(d=>w(d).docks),f?.dispose(),i.wear(e),f=H(t.getObjectByName("fighter-body"),s)},update(e,s,d){p.value+=s,i.update(e,s,d),n&&(m.visible=w(e.weapon).docks||!!(e.secondary&&w(e.secondary).docks)),f.update(e)},dispose(){f?.dispose(),i.dispose()}}}var P={};re(P,{shadow:()=>Q,stageEffects:()=>le,stageStone:()=>se});var oe=L(`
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
`);function se(t,l){let o=new T;return o.transparent=!0,o.depthWrite=!1,o.fragmentNode=oe(U(V.xy),X.xy,y(new ae(t)),F,y(l.position),y(l.color).mul(Y("intensity","float",l))),o}var _=L(`
fn coverage(light: vec4f) -> vec4f {
  let alpha = saturate(max(max(light.r, light.g), light.b) * .75);
  return vec4f(light.rgb / max(alpha, .0001), alpha);
}
`),B=(...t)=>_(I(...t));function le(t,l,o){let{graphics:p,renderer:f,stageLamp:n}=o,g=M(()=>t.getObjectByName("echo-batch-hero"),n),m=new O,i=new O,e;function s(a,r){let c=r.length();c&&(m.lerp(a,c/(c+i.length())),i.add(r))}function d(){if(e)return;e=R(t,{setLight:s});let a=t.getObjectByName("Hammer particle trails");a.material.fragmentNode=_(a.material.fragmentNode)}function b(a,r,c){let v=r.resolveWeapon(a),h=a==="hammer";h&&(v.prepare(te),d()),j(t,B,N),g(!0);let u=t.getObjectByName("Combat skills"),S=[...u.children,t.getObjectByName("Duskward • Combat light"),t.getObjectByName("echo-batch-hero"),h&&t.getObjectByName("Hammer particle trails")].filter(Boolean),G=u.visible;u.visible=!0;try{let k=K(S,c);return!h||p.tier.shadow<=256?k:Promise.all([k,e.prepare(f)])}finally{u.visible=G}}let x={begin(a,r){d(),e.fields.begin(a,r)},clear(){e?.reset()},sun(a,r){e.fields.sun(a,r)},crystal(a,r,c){e.fields.crystal(a,r,c)}};function C(a){n.intensity=0,g(!0),a?.setLight?.(m,i.setScalar(0)),e&&(e.reset(),e.update(f,null,p.tier,!1,l))}return{fields:x,prepare:b,update(a,r,c,v){if(j(t,B,N),m.copy(r.position),i.set(r.color.r,r.color.g,r.color.b).multiplyScalar(v?0:.52*r.intensity).clampLength(0,3.5),e){let u=!v&&a.weapon==="hammer";e.update(f,a,p.tier,u,l,p.tier.shadow>256)}c?.setLight?.(m,i);let h=i.length();n.intensity=0,h>.001&&(n.position.copy(m),n.color.setRGB(i.x,i.y,i.z).multiplyScalar(1/h),q(n,a,h)),g(!0)},reset:C,dispose(){g(!1),n.intensity=0,e?.dispose()}}}async function _e(t,l){let o=await A(t,l,new Z({canvas:t,powerPreference:"high-performance",alpha:!0,antialias:!0}));return{...o,createStageCast:ie,...P,backend(p){return{name:"WebGPU Classes/"+o.device.adapterInfo?.architecture,timer:D(o.device,p?12:1)}},forest:()=>E(()=>import("../scenes/forest-gpu-yQuCUuPD.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]))}}export{_e as openClasses};
