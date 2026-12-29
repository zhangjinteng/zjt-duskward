import{a as lf}from"../animation/impact-poses-BVECBzw9.js";import"../skills/guard-CUkymdOU.js";import"../ui/hud-Bu9LwwF4.js";import{reservedSkills as sf,createSoloKeys as nf}from"../ui/settings-CsnIiJVW.js";import"../input/gamepad-bindings-PLOQpSJa.js";import{emblems as cf}from"../ui/armory-CMrNvKiw.js";import{skillShortcut as pr}from"../ui/skill-description-CCMu7SJt.js";import{c as uf}from"../skills/fusion-6m5-uhi0.js";import{b as df,f as Wc}from"../scenes/citadel-B9x6OShK.js";import{a as ge,b as Oa,c as Yu}from"../shaders/forge-glsl-oIYKorNz.js";import{seededRandom as vt}from"../core/random-Dq9123Wn.js";import{createCameraRig as pf,randomSeed as Bc}from"../rendering/camera-D0MfTYp6.js";import{fighterDriver as Co,startSkillCooldown as ff,CombatSimulation as hf,FighterPresentation as mf,copyActorPose as vf,createTrinityEffects as Uu}from"../combat/damage-BznfTazO.js";import{c as gf,b as xf,d as yf,e as wf}from"../characters/wardrobe-Brnr3QHg.js";import{a as Ls}from"../effects/beam-COg_u2lB.js";import{d as bf,e as kf,a as zf}from"../animation/motion-rig-DM7mUtBK.js";import{k as Mf}from"../effects/particles-DuP0CeB2.js";import{d as Pf}from"../animation/skeleton-B98BZmxi.js";import"../skills/target-B8Sn5jZq.js";import{d as Sf,e as _f}from"../animation/moves-v06AK4Yh.js";import{decodeClips as Cf}from"../animation/clips-CZg0QTiA.js";import"../effects/weapon-trails-7n02anuC.js";import{d as Jt,c as Hu}from"../animation/locomotion-BKloZUni.js";import{a as Lf}from"../skills/projectiles-BWsKMmMW.js";import{O as ql,T as et,R as Oc}from"../skills/techniques-CDYdUC9i.js";import"../config/paired-combos-DId94V1t.js";import{h as vo}from"../combat/moves-BesihF7K.js";import"../combat/actions-B_0Or5yp.js";import{b as qc,c as Zu,e as Af,h as Rf}from"../audio/playback-CBxjqkcZ.js";import{createResolutionController as Tf}from"../rendering/adaptive-resolution-CwocfgGR.js";import"../rendering/gpu-timer-DWXXgoOt.js";import"../config/graphics-CieHhv_S.js";import{observeViewport as Ff}from"../rendering/viewport-CkVHhtvM.js";import{outfits as If}from"../config/outfits-c6lINa3K.js";import{b as Vn,c as Df,d as rn,f as jf}from"../input/pointer-D4QR8G1d.js";import{disposeGraphics as $c}from"../rendering/dispose-BzE5FuGS.js";import{e as Ef}from"../core/loadout-Bus4bBgS.js";import{a as Xu}from"../config/roster-BJRrdOGn.js";import{b as Wf}from"../config/evasion-mM5j9UHX.js";import"../skills/get-skills-lA5REEJ1.js";import"../audio/skill-cues-BgevvSxo.js";import"../audio/sample-bank-BU0oCJND.js";import"../input/keyboard-D_9w7y0F.js";import"../core/next-frame-D7MYiTp2.js";import{c as Bf}from"../skills/hammer-Cfm-eOJM.js";import"../effects/hammer-D11jkuo6.js";import{c as Of}from"../effects/skills-Bd4G9Qv6.js";import"../skills/weapon-motions-D3v5_7-b.js";import{a as qf}from"../skills/attack-preview-DnkyomeO.js";import{M as kr,t as $f,q as Gf,j as Ku,n as Nf,k as Vu,u as Yf,L as Uf,s as Hf,v as Zf}from"../effects/brush-strokes-BI9W2bb8.js";import{nd as Ae,Vc as Gc,id as Xf,Ic as me,Qc as St,Mc as Bt,Oc as Ju,za as Kf,_d as Le,Zd as Vf,Ed as Jn,Sd as zr,m as xa,j as $e,Od as Jf,Ud as Qf,Be as _t,dd as ye,sd as ot,nc as xt,fd as Ot,Tc as Yt,Gc as Sa,l as $l,ue as eh,ae as Nc,Wd as As,Jd as Qn,Vd as th,Fc as J,md as Qu,Id as ed,Hc as ah,qd as td,Ha as ih,ya as ad,gd as id,hd as on,qe as rh,Zc as qr,Jb as oh,td as ds,Rd as lh,Sc as sh,Bd as nh,$c as ec,Hd as tc,i as rd,we as ln,re as od,_c as ch,Ka as uh,ud as ld,se as dh,Jc as ph,ed as fh,Ne as hh,_ as mh,Xc as sd}from"../vendor/three-webgl-CoCH-0n9.js";import{b as sn,a as mt,cosAngle as re,sinAngle as ce,yawTo as ee,clampToRing as qe,lengthXZ as ze,square as da,clamp as ne,distanceXZ as oe,smoothStep01 as Ce,easeOutCubic as ac,setAnimationClip as ae,lerp as De,turnTowards as wt,ha as Mr,atan2Angle as Fi,advanceLoopingClip as Xt,shortestAngleDelta as ht,acosAngle as vh,ga as gh,ca as nn,ea as xh,damageAndFlash as nd,moveWithinArena as fi,fa as yh,da as wh,setStun as bh,INTERCEPTED as kh,createRingConstraint as zh,zeroDirection as Mh}from"../combat/unit-CdcIwhuj.js";import{h as cd,AudioMixer as Ph}from"../audio/mixer-S6fcNot2.js";import"../config/clip-names-DwF1HeYg.js";import{voiceClips as Sh,airVariant as _h}from"../skills/labels-D5ld7_yg.js";import{createActor as Kr,setClip as fr,angleDelta as ic,confineActor as ud,distanceBetween as Yc,yawTowards as Ch}from"../animation/idle-CJiOQn_X.js";import{l as Lh,m as cn,g as Uc,assetRoot as Hc}from"../core/assets-C0x2qK5r.js";import{b as Ah,a as dd}from"../combat/mobility-DyRgzVts.js";import{weaponLook as Zc}from"../config/rules-DQTklLhL.js";import"../core/exports-DsRW2w44.js";function rc(t){let e=Jt.weapons.get(t);if(!e)throw new RangeError("Unknown traversal weapon "+t);let{stock:i,moves:a,motion:r,traversal:o={}}=e,{clip:l,hold:s}=r.fall,n=Sf(t).landing,c=o.dash??a.get("dash")?.data?.clip??i.dodge,u=o.counter??a.get("counter")?.data?.clip??i.attack;return{jump:l,hold:s,launch:o.launch??l,dive:o.dive??l,plunge:o.plunge??l,land:o.land??(n?kr(n):e.idle),landTime:o.land?o.landTime??0:_f(t),dash:c,airDash:o.airDash??c,roll:o.roll??a.get("roll")?.data?.clip??i.dodge,guard:o.guard??a.get("guard")?.data?.clip??i.guard,counter:u,airCounter:o.airCounter??u,airAttack:o.airAttack??i.attack,airLeadIn:o.airLeadIn??0}}var He=8,ni=12.45,oc=Array.from({length:He},(t,e)=>{let i=(e+.5)*sn/He;return{x:14.1*ce(i),z:14.1*re(i),yaw:i+mt}}),dt=t=>oc[t],Rh=()=>oc.map(()=>({move:null,broken:!1,age:0})),Th=t=>!!(t.air??t.aerial??t.airborne);function pi(t,e,i=e?.weapon){return t.id===e?.id&&t.weapon===i&&t.air===Th(e)}function Vr(t,e,i,a){let r=ee(e,i),o=-1,l=-2;for(let s=0;s<t.length;s++){if(t[s].broken||!a(t[s],s))continue;let n=re(ee(e,oc[s])-r);n>l&&(o=s,l=n)}return o}function pd(t,e,i,a){if(t.spar){e.pane=-1;return}let r=t.panes.findIndex(l=>l.move&&pi(l.move,e)),o=t.targetPhase===2&&t.stage!=="record";r<0&&!o&&(r=Vr(t.panes,i,a,l=>!l.move),t.reserveUltimate&&t.targetPhase<2&&e.id!=="ult"&&!Jr(t)&&!t.panes.some((l,s)=>s!==r&&!l.move&&!l.broken)&&(r=-1)),e.pane=r,!(r<0||t.panes[r].broken||o)&&(t.panes[r].move=e,t.panes[r].age=0)}function At(t,e){if(e?.id==="ult")return!1;if(!e?.frames)return!0;let i=t.panes[e.pane];return!!i?.move&&!i.broken}function Jr(t){let e;for(let{move:i,broken:a}of t.panes)!a&&i?.id==="ult"&&(!e||i.serial>e.serial)&&(e=i);return e}function Gl(t,e){let i=t?.decoy;!i||i.aborted||(i.aborted=!0,i.abortReason=e,i.stage="abort",i.tell="fracture",i.abortTicks=10)}function ps(t,e){let i=t.panes[e];if(!i||i.broken)return-1;i.broken=!0,t.broken++,t.chain?.pane===e&&(t.chain=null),t.routePane===e&&(t.routePane=-1);let a=t.combo?.active;return a&&(a.lostPane=e,a.plannedPane===e&&(a.plannedPane=-1),(a.entryPane===e||a.exitPane===e)&&(a.entryPane=a.exitPane=-1)),t.arena?.decoy?.pane===e&&Gl(t.arena,"lostPane"),t.adapt?.active?.pane===e&&(t.adapt.active.lostPane=!0),e}function fd(t,e,i){let a=ee(e,t),r=ce(a),o=re(a),l={pane:i,x:t.x+4.2*r+2.55*o,z:t.z+4.2*o-2.55*r};return qe(l,13.6),l.yaw=ee(l,e),l}function Fh(t){for(let e=0;e<He;e++){let i=(t.nextPane+e)%He,a=t.panes[i];if(a.move&&!a.broken&&a.move.id!=="ult")return i}return-1}var Wt=12.06,Ih=.66,Rs=.3;function Xc(t){let{x:e,z:i}=dt(t);return{pane:t,x:e,z:i,endX:e,endZ:i,yaw:0,width:Ih}}function Kc(t,e,i=-1,a=-1){let r=n=>n!==i&&n!==a&&!t.panes[n].broken,o,l,s=.42;for(let n=0;n<He;n++){let c=(n+(t.tactics?.exchange??0))%He;if(!r(c))continue;let u=dt(c),d=u.x-e.x,p=u.z-e.z;for(let f=3;f<=4;f++){let h=(c+f)%He;if(!r(h))continue;let m=dt(h),v=m.x-e.x,g=m.z-e.z,x=Math.abs(d*g-p*v)/(ze(d,p)*ze(v,g));x<=s+1e-9||(o=c,l=h,s=x)}}return o===void 0?[]:hd([Xc(o),Xc(l)],e)}function hd(t,e){let i=Math.max(0,da(Wt)-da(e.x)-da(e.z));for(let a of t){let r=e.x-a.x,o=e.z-a.z,l=ze(r,o),s=r/l,n=o/l,c=s*e.x+n*e.z,u=Math.sqrt(c*c+i)-c;a.endX=e.x+s*u,a.endZ=e.z+n*u,a.yaw=ee(a,e)}return t}function md(t,e){let i=t.endX-t.x,a=t.endZ-t.z,r=e.x-t.x,o=e.z-t.z,l=r*i+o*a,s=i*i+a*a;return s>0&&l>=-1e-9&&l<=s+1e-9&&da(r*a-o*i)<=da(t.width)*s+1e-9}var Vc=Array.from({length:32},(t,e)=>({x:ce(e*sn/32),z:re(e*sn/32)}));function Jc(t,e,i,a,r,o){let l=t.x-a.x,s=t.z-a.z,n=e.x,c=e.z;if(da(l+n*i)+da(s+c*i)<da(r+o))return!1;let u=ne(-(l*n+s*c),0,i);return da(l+u*n)+da(s+u*c)+1e-9>=Math.min(l*l+s*s,da(r))}function Nl(t,e,i,a=[],r=2.8){let o=(t.radius??.635)+(e.radius??.635),l={x:0,z:0};for(let s=0;s<=4;s++){let n=r*s/4;for(let c=0;c<(s?Vc.length:1);c++){let u=Vc[c];if(l.x=t.x+u.x*n,l.z=t.z+u.z*n,!(da(l.x)+da(l.z)>da(Wt-Rs))&&!(e.present!==!1&&!Jc(t,u,n,e,o,0))&&!a.some(d=>!Jc(t,u,n,d,d.radius,Rs))&&!i.some(d=>{let p=d.endX-d.x,f=d.endZ-d.z,h=(l.x-d.x)*f-(l.z-d.z)*p,m=(t.x-d.x)*f-(t.z-d.z)*p,v=ze(p,f);return Math.abs(h)<(d.width+Rs)*v||h*m<0&&Math.abs(m)>d.width*v}))return l}}return null}var Ht=32,Yl=51,nr=111,Ut=165,ro=183,Qc={x:0,z:0},Go=4.85,Dh=4.45;function _i(t,e,i,a,r){t.emit("morrow",e,a.x,a.y??0,a.z,{cue:i,pan:r})}function lc(t){t.air=t.combo=t.trail=0,t.dashing=t.airSpent=!1,t.queue=t.airJump=t.action=t.projectile=null}function jh(t,e,i){let a={x:i.x,z:i.z};qe(a,Wt-4.6);let r=oe(a,Qc)>.5?ee(a,Qc):ee(i,e),o={x:-re(r),z:ce(r)},l=t.rules.tier==="nightmare",s=t.rules.tier==="easy",n=s?191:l?318:258,c=[-1,1].map(u=>({x:a.x+o.x*u*2.63,z:a.z+o.z*u*2.63,radius:1.66}));lc(i),i.locked=!1,i.target=null,e.mind.aerial={frame:0,launch:Ht,draw:Yl,lock:nr,strike:Ut,burnAt:ro,land:n,nightmare:l,gravity:s,escapedAt:0,end:s?Math.round(4.7/t.tick):n+126,from:{x:i.x,y:i.y,z:i.z},knight:{x:e.x,z:e.z},origin:a,yaw:r,right:o,pads:c,burned:-1,landed:-1,missed:!1,mark:{x:i.x,z:i.z,radius:1.42},vx:0,vz:0,contact:0,reversed:!1,hit:!1,dive:s?n:n+19,surface:n+(s?23:46),weapon:i.weapon,traversal:rc(i.weapon)}}function Eh(t,e){return t.frame>=t.land+23?!0:t.gravity?e==="jump"&&nc(t):t.frame<t.launch||t.frame>=t.land?!1:e==="attack"?t.frame>=t.draw&&t.frame<t.strike&&!t.contact:e==="dash"||e==="roll"}function Wh(t,e,i){let a=t.frame+1;t.gravity||i!==e||e.action?.id!=="attack"||t.contact||a<t.lock||a>t.strike||oe(e,t.mark)>t.mark.radius||(t.contact=a)}function sc(t){return Ce((t-ro-10)/27)*(1-Ce((t-ro-37)/76))}function vd(t,e){let i=ac((t-Ht)/67),a=ne((t-120)/(e-120));return Go*i*(1-a*a)}function gd(t,e,i){ae(t,e.jump,Math.min(i,e.hold??1/0),e.hold==null)}function nc(t){return!!t?.gravity&&!t.escapedAt&&t.frame>=t.lock&&t.frame<t.strike}function Bh(t,e,i,a,r,o){nc(r)&&(i?.skills?i.skills.some(c=>c.action==="jump"&&!c.up):i?.jump)&&(r.escapedAt=o,_i(t,a,"airReverse",e));let l=Ce((o-Ht)/60),s=r.escapedAt?Ce((o-r.escapedAt)/21):0,n=ne((o-r.strike)/(r.land-r.strike));e.x=De(r.from.x,r.origin.x,l)-r.right.x*3.12*s,e.z=De(r.from.z,r.origin.z,l)-r.right.z*3.12*s,e.y=Go*ac((o-Ht)/61)*(1-n**3)+3.6*s*(1-s),wt(e,a,.19),gd(e,r.traversal,(o-(r.escapedAt||Ht))*t.tick),o===r.land&&(lc(e),ae(e,r.traversal.land,r.traversal.landTime))}function Oh(t,e,i,a){let r=a.mind.aerial,o=r.frame+1,l=e.x,s=e.z;o>=Ht&&o<r.land&&(e.air=e.clock+.65);let n=t.events.length,c=o<=Ht||o>r.land&&o<=r.land+23&&!r.missed;if(Co.step(t,e,c||r.gravity&&o<=r.land?null:i),o>r.land+23)return;e.weapon!==r.weapon&&(r.weapon=e.weapon,r.traversal=rc(e.weapon));let u=r.traversal;if(o<=Ht){e.x=r.from.x,e.z=r.from.z,e.y=r.from.y*(1-Ce(o/Ht)),wt(e,a,.18),o>Ht-15&&u.launch!==u.jump&&ae(e,u.launch,(o-Ht+15)*t.tick);return}if(o>r.land){r.missed||ae(e,u.land,u.landTime+(o-r.land)*t.tick);return}if(r.gravity)return Bh(t,e,i,a,r,o);let d=i?.x||0,p=i?.z||0,f=Dh/Math.max(1,ze(d,p)),h=e.action,m=h?.id==="dash"||h?.id==="roll",v=Ce((o-Ht)/60)-Ce((o-Ht-1)/60);r.vx=De(r.vx,d*f,.24),r.vz=De(r.vz,p*f,.24),m||(e.x=l+r.vx*t.tick,e.z=s+r.vz*t.tick),e.x+=(r.origin.x-r.from.x)*v,e.z+=(r.origin.z-r.from.z)*v;let g={x:e.x-r.origin.x,z:e.z-r.origin.z};qe(g,4.35+oe(r.from,r.origin)*(1-Ce((o-Ht)/60))),e.x=r.origin.x+g.x,e.z=r.origin.z+g.z,qe(e,Wt);let x=vd(o,r.land)+(r.nightmare?2.85*sc(o):0);for(let w=n;w<t.events.length;w++){let y=t.events[w];y.unit===e.id&&(y.y+=x-e.y)}e.y=x,!m&&h?.id!=="hurt"&&wt(e,a,.24),h?h.id==="attack"&&e.clip===t.content.weapons.get(e.weapon).stock.attack&&ae(e,u.airAttack,e.clock-h.start):gd(e,u,(o-Ht)*t.tick),o===r.land&&(lc(e),ae(e,u.land,u.landTime))}function qh(t,e,i,a){let r=oe(i,a.mark)<=a.mark.radius;if(a.impactY=i.y+1,a.reversed=!!a.contact&&r,a.reversed){if(a.dive=a.land-43,!a.nightmare)for(let l of a.pads)l.radius=2.1;t.flashes.set(e,.65),_i(t,e,"airReverse",i);return}if(_i(t,e,"airCut",e),!r)return;let o=Mr(t,i,{power:a.nightmare?114:86,source:e});a.hit=o==="hurt",o==="evaded"&&_i(t,e,"evade",i)}function $h(t,e,i,a){a.landed=a.pads.findIndex((r,o)=>o!==a.burned&&oe(r,i)<=r.radius),a.missed=a.landed<0,_i(t,e,a.missed?"airCrash":"airLand",i),a.missed?Mr(t,i,{power:a.nightmare?134:75,unavoidable:!0,source:e}):t.emit("land",i,i.x,0,i.z)}function Gh(t,e,i){let{frame:a,mark:r,origin:o,right:l,yaw:s,dive:n,surface:c}=e,u=Ce((a-24)/75),d=Ce((a-nr-17)/(Ut-nr-17)),p=Ce((a-Ut)/(n-Ut)),f=e.reversed?1:-1,h=ce(s),m=re(s),v=(y,k)=>{let b=o[y]+k*3.24+l[y]*2.55,M=r[y]+k*.62+l[y]*.76,P=e.gravity?o[y]+k*.84:o[y]+k*(e.reversed?3.86:2.1)+f*l[y]*(e.reversed?.38:3.25);return De(De(De(e.knight[y],b,u),M,d),P,p)};t.x=v("x",h),t.z=v("z",m);let g=ac((a-Ht-10)/56),x=ne((a-Ut)/(n-Ut)),w=(e.gravity?Go:vd(Ut,e.land))+.12;if(t.y=De((Go+.75)*g,w,d)*(1-(e.gravity?x**3:x*x)),e.nightmare&&!e.reversed&&a>ro&&a<c-5){let y=Ce((a-ro)/52),k=e.pads[e.burned],b=2.4*ce(Math.PI*y);t.x=De(t.x,k.x,y)+h*b,t.z=De(t.z,k.z,y)+m*b,t.y+=3.9*sc(a)}a>n&&(t.y=-2.42*Ce((a-n)/14)),a>=c-5&&(t.x=o.x+h*4.38,t.z=o.z+m*4.38,t.y=-2.42*(1-Ce((a-c)/56))),a<Ht+17?ae(t,"attack_up_floor_to_air_02",a*i):a<Yl+18?ae(t,"jump_combat_loop_0",(a-Ht-17)*i,!0):a<nr?ae(t,"attack_air_to_floor_02_start",(a-Yl-18)*i):a<Ut-20?ae(t,"attack_air_to_floor_02_loop",(a-nr)*i,!0):a<=Ut+4||!e.reversed&&a<Ut+21?(ae(t,"dash_air_attack",.36+(a-Ut)*i),t.trail=a>=Ut-7&&a<=Ut+10?1:0):e.reversed&&a<Ut+25?ae(t,"hit_combat_f",(a-Ut-4)*i):a<n?ae(t,"attack_air_to_floor_02_loop",(a-Ut)*i,!0):a<c?ae(t,"attack_air_to_floor_02_end",(a-n)*i):ae(t,"parry_l",Math.min(.34,(a-c)*i))}function Nh(t,e,i){let a=e.mind,r=a.aerial,o=++r.frame;if(a.phase=1+o/r.end,o<=r.lock&&Object.assign(r.mark,{x:i.x,z:i.z}),o===Yl&&_i(t,e,"airDraw",e),o===nr&&_i(t,e,"airLock",i),Gh(e,r,t.tick),r.gravity&&o===r.surface-5&&(a.moved=!0),wt(e,o>=nr&&o<=Ut?r.mark:i,.24),o===Ut&&(r.gravity?(r.impactY=Go+1,_i(t,e,"airCut",e)):qh(t,e,i,r)),o===ro&&r.nightmare&&(r.burned=oe(i,r.pads[0])<=oe(i,r.pads[1])?0:1,_i(t,e,"airRuin",r.pads[r.burned],r.burned?.8:-.8)),r.burned>=0&&o<=r.land){let l=r.pads[1-r.burned],s=r.pads[r.burned],n=2.25*sc(o);l.x=2*r.origin.x-s.x+ce(r.yaw)*n,l.z=2*r.origin.z-s.z+re(r.yaw)*n}if(o===r.dive){let l=r.gravity?r.escapedAt?.28:.5:r.reversed?.46:r.nightmare?.56:.38;t.emit("morrow",e,e.x,0,e.z,{cue:"slam",inversion:t.rules.tier,impact:{kick:l}})}return o===r.land&&(r.gravity?r.escapedAt?t.emit("land",i,i.x,0,i.z):(r.hit=r.missed=!0,Mr(t,i,{power:82,unavoidable:!0,source:e,knockback:0})):$h(t,e,i,r)),t.result||o<r.end?!1:(a.aerial=null,!0)}var la=(t,e,i)=>Math.min(i,Math.max(e,t));function W(t,e,i){let a=la((t-e)/(i-e),0,1);return a*a*(3-2*a)}function Er(t,e,i,a,r){let o=i===e.jump?e.hold:void 0;t.clip=i,t.loop=r&&o==null,t.time=o==null?a:Math.min(a,o)}var Io=56,hr=5.6,No=182,Na=2.15,Ts=(t,e)=>Math.hypot(t.x,e-No),un=t=>4.8+3.2*W(t,112,120),$r=[{x:-4.3,d:17.4},{x:4.3,d:38.3}],Yo={x:5.55,d:2.24};function Yh(t,e){return $r.some(i=>((t-i.x)/Yo.x)**2+((e-i.d)/Yo.d)**2<1)}function Uh(t,e,i){return e<-6||e>194?!1:e>=130&&e<168?Math.abs(t-i)<=1.86:Math.abs(t)<=un(e)&&(e>42||!Yh(t,e))}function Hh(t,e,i){let a=t.player,r=[],o=[],l=0,s=0,n=-1;function c(f,h,m){o.push({x:f,d:h+Io,at:t.recordTime,radius:m,harmless:h<9})}function u(f){t.stage!=="run"||t.air||a.dashing||(t.beat==="stairs"&&t.d<130&&t.pulse>1.14&&(t.answerAt??=t.clock+.22),t.beat==="record"&&c(f.x,194-f.z,1.14))}function d(f,h){t.recordTime+=f,h&&c(a.x,t.d,1.65),(!r.length||t.recordTime-r.at(-1).at>=1/60-1e-6||h)&&r.push({x:a.x,d:t.d+Io,y:a.y,yaw:a.yaw,clip:a.clip,time:a.time,loop:a.loop,at:t.recordTime}),t.recordTime>=60&&i()}function p(f){for(t.echoTime+=f;r[l+1]?.at<=t.echoTime;)l++;t.echo=r[l];let h=t.hazards;for(;o[s]?.at<=t.echoTime+1.25;){let m=o[s++];h.push({...m,age:-1/0})}for(;h.length&&(h.length>12||t.echoTime-h[0].at>.55);)h.shift();for(let m of h){let v=m.age;if(m.age=t.echoTime-m.at,m.age<0||m.age>.24)continue;let g=Math.hypot(a.x-m.x,t.d-m.d);if(v<0&&g<11&&e("stamp"),m.harmless)continue;if(g<m.radius&&a.y<.64&&!a.dashing)return i();let x=Math.floor((m.d-Io)/12);x>n&&Math.abs(t.d-m.d)<1.5&&g<4.5&&(n=x,a.dashing?t.approach.dodges++:Math.abs(a.x-m.x)>.6&&t.approach[a.x<m.x?"left":"right"]++)}}return{plant:u,record:d,replay:p}}function Zh(t,e,i,a){let{player:r,traversal:o}=t,l={...r,z:11.6},s=vt(a),n=new Set,c={record:1,stairs:2,seal:3,suspend:4,return:5},u,d,p,f,h,m,v=null,g=null;function x(_){(c[v]??0)>=(c[_]??0)||(v=_,g=t.approach?{...t.approach}:null,t.checkpoint=v)}function w(_,D="run"){t.beat=_,t.stage=D,t.t=0,t.action=null,(_==="record"||_==="stairs"||_==="return")&&x(_),(_==="rise"||_==="suspend")&&t.deaths>0&&n.add(_)}function y(_){_==="crossing"||_==="record"?(w("record"),P(0)):_==="stairs"?(w("stairs"),P(113)):_==="seal"||_==="jump"?(w("seal"),P(172)):(_==="suspend"||_==="fall"||_==="return")&&(r.x=0,r.y=0,r.z=6.1,t.active=!0,M(o.jump,3),w(_==="suspend"?"suspend":"return",_==="suspend"?"suspend":"fall"))}function k(_=v){Object.assign(r,l);let D=s()<.5?-1:1;Object.assign(t,{step:R,reset:T=>{T?(v=null,g=null,n.clear(),k(null)):k(v)},clock:0,active:!1,d:0,retry:0,air:null,wind:0,stress:0,checkpoint:v,approach:g?{...g}:{route:"nightmare",left:0,right:0,counters:0,dodges:0,attacks:0},recordingId:t.deaths+1,recordTime:0,echoTime:0,echo:null,hazards:[],front:-6,answerAt:null,pulse:100,lane:5.4*(Math.floor(s()*3)-1),bait:null,open:!1,openAge:0,drop:0,landed:-1,launch:0,flash:0,gate:null,through:-1,gates:[{at:3.75,x:3.45*D,radius:2.04},{at:6.9,x:-3.45*D,radius:1.92},{at:10.25,x:4*(Math.floor(s()*3)-1),radius:1.65,trueMirror:!0}]}),u=Hh(t,i,b),t.plant=u.plant,h=p=f=0,m=!1,w("arrival"),_&&y(_)}function b(){t.stage="miss",d=r.y,t.deaths++,t.action=t.air=r.clip=null,r.dashing=!1,t.wind=0,i("miss")}function M(_,D,T=!0){Er(r,o,_,D,T)}function P(_){t.d=_,r.z=194-_}function z(_,D){let T=t.t;if((t.deaths>0||n.has("rise"))&&T>.35&&(t.action="skip",D)){n.add("rise"),P(0),r.x=0,r.yaw=Math.PI,r.clip=null,t.wind=.19,w("record"),t.active=!1,i("land");return}T<.72||(T-_<.72&&i("rift"),t.wind=Math.sin(Math.PI*(T-.72)/4.28),r.yaw=Math.PI,r.x*=Math.exp(-_*2.4),T>=2.5&&P(0),M(T<1.11?o.launch:o.jump,T<1.11?T-.72:T-1.11,T>=1.11),T>=5&&(n.add("rise"),r.clip=null,t.wind=.19,w("record"),t.active=!1,i("land")))}function S(){w("launch","launch"),p=0,t.air=null,r.dashing=!1,r.yaw=Math.PI,i("lift")}function L(_,D){let T=Ts(r,t.d);!t.open&&!t.bait&&(T<=Na||t.d>No+Na)&&(t.bait={x:r.x,d:t.d,age:0},i("gate"));let I=t.bait;if(I){if(I.age+=_,I.age>=1.65&&I.age-_<1.65){if(Math.hypot(r.x-I.x,t.d-I.d)<Na)return b();t.open=Ts(I,I.d)<=Na,t.open&&(r.dashing&&t.approach.dodges++,Math.abs(r.x-I.x)>1&&t.approach[r.x<I.x?"left":"right"]++),i(t.open?"collision":"miss")}I.age>2.15&&(t.bait=null)}t.open?(t.openAge+=_,t.wind=.54,T<=Na&&!t.air?(t.action="jump",D&&S()):t.action=null):t.action=I&&I.age<1.65&&Math.hypot(r.x-I.x,t.d-I.d)<Na?"dash":null}function C(_,D,T,I,j,E){if(!t.active&&!(D||T||I||j))return;if(t.active=!0,t.open&&I&&!t.air&&Ts(r,t.d)<=Na)return S();let O=E?7.69:4.45,B=!1;if(!t.air&&p<=0&&(I?(t.air={time:0,duration:t.action==="jump"?1.26:.88},i("jump")):j&&(p=.38,B=!0,i("dash"))),r.clip=null,r.loop=!1,r.dashing=p>0,p>0)!D&&!T&&(T=-1),M(o.dash,.38-p,!1),p-=_;else if(t.air){t.air.time+=_;let X=Math.min(1,t.air.time/t.air.duration);r.y=7.2*X*(1-X),M(o.jump,t.air.time),X===1&&(t.air=null,B=!0)}let H=(r.dashing?11:O)*_;if(r.x+=D*H,(D||T)&&(r.yaw=Math.atan2(D,T)),t.beat==="arrival"){r.z+=T*H;let X=Math.hypot(r.x,r.z);if(!t.air&&X>12.65)return b();X<=4.25&&!t.air&&(p=0,r.clip=null,r.dashing=!1,r.yaw=Math.atan2(-r.x,-r.z),w("rise","rise"),i("hush"));return}if(P(t.d-T*H),t.d>=130&&(t.front=Math.max(t.front,Math.min(168,t.d-2.4))),!t.air&&(t.d<t.front||!Uh(r.x,t.d,t.lane)))return b();if(t.pulse+=_,t.beat==="record")t.action=!t.air&&$r.some(X=>X.d-t.d>0&&X.d-t.d<=3.36&&Math.abs(X.x-r.x)<Yo.x)?"jump":null,u.record(_,B),t.stress=W(t.recordTime,48,60),t.d>=Io&&t.stage!=="miss"&&(t.stress=0,w("replay"),i("pass"));else if(t.beat==="replay"){if(u.replay(_),t.stage==="miss")return;t.d>=112&&(w("stairs"),t.echo=null,t.hazards.length=0)}else if(t.beat==="stairs"){let X=t.answerAt!=null&&t.clock>=t.answerAt;t.d>=112&&t.d<130&&(X||t.t>.46&&t.pulse>=1.83)&&!t.air&&(t.answerAt=null,t.pulse=0,i("answer",t.lane)),t.d>=168&&(w("seal"),i("pass"))}else t.beat==="seal"&&L(_,I)}function A(_,D,T,I){let j=t.t;if(t.beat==="launch")t.launch=Math.min(1,j/4),r.x*=Math.exp(-3*_),r.z+=(6.1-r.z)*(1-Math.exp(-3*_)),t.wind=1-W(j,2.7,4),j<.4&&o.launch!==o.jump?M(o.launch,j,!1):j<2.96||o.dive===o.jump?M(o.jump,j):M(o.dive,j-2.96,!1),j>=4&&(w("suspend","suspend"),r.x=0,r.z=6.1,i("hush"));else if(t.beat==="suspend"){if((t.deaths>0||n.has("suspend"))&&j>.35&&(t.action="skip",I)){n.add("suspend"),j<hr&&i("collision"),w("return","fall"),i("fall");return}j>=hr&&j-_<hr&&i("collision"),j>=6.5&&(n.add("suspend"),w("return","fall"),i("fall"))}else{let E=Math.min(1,j/12.5);t.drop=135*E,t.wind=.44+.55*W(j,0,2),T&&f<=0&&(f=.85,i("dash")),r.dashing=f>.49,f=Math.max(0,f-_),r.x=la(r.x+D*_*(r.dashing?8:4.9),-6,6),h===3&&(r.x*=Math.exp(-_*3)),r.yaw=Math.PI,r.dashing?M(o.airDash,.85-f,!1):M(E<.19||E>.88?o.plunge:o.jump,j+4);let O=t.gates[h];if(O&&O.at-j<=3&&!m&&(i("gate"),m=!0),O&&j>=O.at){if(Math.abs(r.x-O.x)>O.radius)return b();h++,m=!1,i("through")}E===1&&(w("land","land"),t.wind=t.landed=r.x=0,r.dashing=!1,M(o.land,o.landTime,!1),i("land"))}}function R(_,{x:D=0,z:T=0,jump:I,dodge:j,sprint:E,attack:O}={}){for(;_>0&&!t.done;){let B=Math.min(_,.016666666666666666);t.clock+=B,t.stage!=="miss"&&(t.t+=B);let H=!!(I||j||O);if(t.stage==="run")C(B,D,T,I,j,E);else if(t.stage==="rise")z(B,H);else if(t.stage==="miss"){if(!t.autoRetry&&t.retry>=1.15)return;if(t.retry+=B,r.fallTime=t.retry,r.y=d-9*t.retry*t.retry,t.retry>=1.45){k();return}}else t.stage==="land"?(t.landed=t.t,r.time=o.landTime+t.t,t.t>.95&&(r.clip=null),t.t>2.25&&(t.stage="done")):A(B,D,j,H);I=j=O=!1,_-=B}}if(k(null),e){y(e);let _=e==="crossing"?"record":e==="jump"?"seal":e==="fall"?"return":e;c[_]&&x(_)}return t}var dn=[[24,31],[52,62]],Xh=[29,52,67],xd=11.8,yd=10.35,wd=(t,e,i)=>Math.min(i,Math.max(e,t));function ct(t,e,i){let a=wd((t-e)/(i-e),0,1);return a*a*(3-2*a)}function cc(t){return(2.35+3.65*ct(t,0,12))*(1-ct(t,76,88))}function bd(t){return 1.36+1.04*ct(t,0,12)}function kd(t){return t<0?2.56+1.15*ct(t,-14,0):Math.max(2.56,Math.sqrt(Math.max(0,100-(t-99)**2)))}function Kh(t,e){return e<-73||e>128?!1:e<0||e>=88?Math.abs(t)<=kd(e):t<0&&dn.some(([i,a])=>e>i&&e<a)?!1:Math.abs(Math.abs(t)-cc(e))<=bd(e)}function Vh(t,e,i){let{player:a,traversal:r}=t,o=()=>a.z+t.d,l,s,n,c,u,d,p,f,h,m,v,g,x;function w(I,j,E=1){let{x:O,y:B,z:H}=j;t.fx={kind:I,at:t.clock,x:O,y:B,z:H,side:E}}function y(I,j,E,O,B,H=1,X=0,K=!1){t.rival={x:I,y:j,z:E,yaw:X,clip:O,time:Math.max(0,B),loop:K,opacity:H}}function k(){t.rival=t.fx=t.threat=null,t.action=null}function b(I,j){k(),t.route=j?.route??(I==="towers"||I==="mirrors"?I:null),t.approach=j?.approach?{...j.approach}:{route:t.route,left:0,right:0,counters:0,attacks:0,dodges:0},t.route&&t.d<88&&(a.x=t.route==="towers"?-6:6),t.platform=-1,t.radius=15,t.breach=null,x=null,g=0,t.escaped=t.d>96,t.shattered=t.d>-35?5:-1,t.reveal=t.d>=-35?1:0,l=s=c=u=0,d=-10,n=p=null,m=t.d>-35,h=t.d>-17,f=!1,v=t.route==="towers"?-1:1}function M(I,j){if(I<0&&j>=0&&!t.route&&(t.approach.route=t.route=a.x<0?"towers":"mirrors",v=a.x<0?-1:1,e("pass")),t.route&&I<88){let E=O=>cc(Math.max(0,O));a.x+=v*(E(j)-E(I))}}function P(){let{d:I,clock:j}=t;if(t.rival=null,I<-35?(y(-2.35,-5.25,a.z-13+Math.sin(.65*j)*1.5,"walk_combat_loop_f_0",j,ct(I,-67,-59),Math.PI,!0),t.rival.inverted=!0):m||(m=!0,t.shattered=0,w("vanish",{x:-2.35,y:5.25,z:a.z-13},-1),e("rift")),I>=-25&&!h){let E=ct(I,-25,-17);g||=a.x>.25?-1:1,y(1.55*g,6*(1-E),a.z+1.8-4.8*E,"attack_air_to_floor_02_loop",j,ct(I,-25,-23),Math.PI,!0),I>=-17&&(x={at:j,x:t.rival.x,z:t.rival.z},h=!0,w("split",t.rival,g),e("collision"))}if(x&&j-x.at<.86){let E=j-x.at;y(x.x,0,x.z,"attack_air_to_floor_02_end",E,1-ct(E,.47,.86),Math.PI)}}function z(I){Math.abs(I)>.2&&t.approach[I<0?"left":"right"]++}function S(I,j){let E=Xh[l];if(E==null||t.d<E-10)return;let O=l===1?-1:1,B=6+O*3.25,H=o()-E;t.cut||(t.cut={at:E,side:O,x:6+O*.81},w("portal",{x:B,y:0,z:H},O));let X=t.cut,K=E-t.d,F=ct(t.d,E-10,E-6);if(X.parry&&!X.resolved&&t.clock>X.guardUntil&&(X.parry=!1),K<=.35+j*.47&&!X.resolved&&(t.action="guard",I&&!X.parry&&(X.parry=!0,X.guardAt=t.clock,X.guardUntil=t.clock+.55)),X.parry&&!X.resolved&&!t.air&&(a.upper="guard",a.clip=r.guard,a.time=Math.min(.22,t.clock-X.guardAt),t.action=null),K<=.35&&!X.resolved){let G=Math.abs(a.x-X.x)>1.55,V=X.parry&&t.clock<=X.guardUntil;if(!G&&!a.dashing&&!V)return w("hit",a,O),i();X.resolved=!0,X.hitTime=t.clock,V&&!G&&!a.dashing?(X.countered=!0,t.approach.counters++,w("clash",a,O),e("through")):(a.dashing&&t.approach.dodges++,z(a.x-6),w("cut",{x:B,y:0,z:H},O)),t.action=null}let Z=t.clock-(X.hitTime??t.clock);X.countered&&X.resolved&&Z<.5&&!t.air&&(a.upper="counter",a.clip=r.counter,a.time=Z);let N=ct(t.d,E-3,E-.25),$=ct(Z,.2,.7);y(B-O*(F*.57+N*1.6)*(1-$),0,H,X.resolved&&X.countered?"hit_combat_f":"combo_attack_01_02",X.resolved?Z+(X.countered?0:.274):.274*N,F*(1-$),-O*Math.PI/2),(K<-3||$===1)&&(t.rival=t.cut=null,l++)}function L(I,j,E){P(),t.route==="mirrors"&&t.d<80&&S(j,E),t.route==="towers"&&t.air?.boost&&!t.air.spent&&t.air.time>.22&&(t.action="dash"),t.d>81&&!t.escaped&&t.stage==="run"&&(y(0,0,o()-101,"idle_combat",t.clock,ct(t.d,81,88),0,!0),t.d>=96&&!t.air&&(t.stage="clash",t.platform=0,a.dashing=!1,a.yaw=Math.PI,t.stress=0,t.action=null,e("gate")))}function C(I){n={at:t.platform,counter:I,radius:t.radius,side:a.x>0?-1:1},t.action=null,t.threat=null,I?(t.approach.counters++,w("clash",a),e("through")):e("rift")}function A(I,j,E,O){let B=t.platform+=I;if(a.clip=null,a.loop=!1,n){a.dashing=!1;let V=B-n.at,le=ct(V,0,1);n.counter&&V<.7&&(a.clip=r.counter,a.time=V);let ie=n.counter?1.5*Math.sin(le*Math.PI)-le*le*3.2:5*le,U=n.counter?a.x*(1-le)+n.side*7.8*le:a.x*.5;y(U,ie,a.z-2-5*le,n.counter?"hit_combat_f":"jump_combat_loop_0",V,1-ct(V,.69,.99)),n.counter&&V>.53&&!t.breach&&(t.breach={x:U,d:o()-t.rival.z,at:t.clock},w("split",{x:U,y:0,z:t.rival.z},n.side));let te=ct(V,.56,1.1);t.radius=Math.min(n.radius,n.radius*(1-te)+Math.max(2.9,Math.abs(a.x)+.4)*te),t.stress=Math.max(t.stress,le),V>=1.1&&(t.rival=null,t.stage="run",t.escaped=!0,t.stress=0,t.flash=1,t.platform=-1);return}let H=[2.25,4.34,6.16],X=H[s]-B;if(c=Math.max(0,c-I),u=Math.max(0,u-I),u<=0&&c<=0&&(E?c=.62:O&&(u=.73,e("dash"))),a.dashing=u>.18,a.x+=j*I*(a.dashing?7.1:4.45),a.yaw=Math.atan2((t.rival?.x??0)-a.x,-2.8),t.stress=Math.min(1,B/6.16),t.radius=8.7-t.stress*5.8,Math.abs(a.x)>t.radius)return i();(c>0||a.dashing)&&(c>0&&(a.upper="guard"),a.clip=c>0?r.guard:r.roll,a.time=c>0?.62-c:.73-u),X<1.36&&!t.threat&&(t.threat={x:a.x,at:t.d,side:s===1?-1:1},w("warn",t.rival,t.threat.side)),t.threat&&(t.threat.remaining=X);let K=t.threat?.x??a.x,F=5-3.42*ct(.48-X,0,.48),Z=["combo_attack_01_01","combo_attack_01_04","combo_attack_01_02"][s],N=[.384,.268,.274][s],$=ct(B-d,0,.46),G=t.threat?1:ct(B,0,1);if(y(K*G,0,a.z-1.58-(F-1.58)*$,t.threat?Z:"idle_combat",t.threat?N-X:B,1,Math.atan2(a.x-K*G,F),!t.threat),t.action=X<=.51&&!c&&!u?"guard":null,!(X>0)){if(c>.09&&Math.abs(a.x-K)<1.47)return C(!0);if(Math.abs(a.x-K)<1.47&&!a.dashing)return w("hit",a),i();z(a.x-K),a.dashing&&t.approach.dodges++,w("cut",t.rival,t.threat.side),t.action=t.threat=null,d=B,++s===H.length&&C(!1)}}function R(){w("evade",a,-1)}function _(){let I=t.launch;if(I<.17)return;let j=v,E=ct(I,.17,.64);y(a.x+j*(2.3+1.15*E),a.y-5.2+6.58*E,a.z+1.5-3.8*ct(I,.17,.85),"jump_combat_loop_0",t.clock,ct(I,.17,.38),-j*1.6,!0)}function D(I,j,E,O,B){if(I>=7.2){t.rival=null,I<yd&&Math.abs(a.x)>1.52&&(t.action=a.x>0?"left":"right"),I>=10.45&&y(0,(1-ct(I,10.45,xd))*4,0,I<11.6?"attack_air_to_floor_02_loop":"idle_combat",I,ct(I,10.45,11.45),0,!0);return}let H=I<4.38,X=H?2.91:6.1,K=H?v:-v,F=X-I,Z=H?"attack":"dash",N=ct(I,X-1.52,X),$=p?.at===X;if(F<1.52&&!$&&!f&&(f=!0,w("warn",a,K),e("gate")),F<1.12&&!$){if(t.action=Z,H?E||O:B)p={at:X,start:I,parry:H&&O},H?O?t.approach.counters++:t.approach.attacks++:(t.approach.dodges++,z(j)),t.action=null,e(H?"through":"dash"),w(H?"clash":"evade",a,K);else if(F<0)return w("hit",a,K),i()}let G=p?.at===X,V=G?I-p.start:0,le=ct(V,.1,1.03),ie=G?1:N,U=a.x+K*(3.45-2.04*ie+le*5),te=(1-ie)*1.38+le*(H?3:-5),ve=a.z-2.3+2.11*ie-1.7*le;if(y(U,te,ve,G&&H?"hit_combat_f":N>0?"combo_attack_air_02":"jump_combat_loop_0",G?V:N>0?.23-F:I,(1-le)*(H?1:ct(I,4.38,4.91)),-K*1.57,N===0),G&&V<.61&&(a.clip=H?p.parry?r.airCounter:r.airAttack:r.airDash,a.loop=!1,a.time=V+(H&&!p.parry?r.airLeadIn:0),a.dashing=!H,a.yaw=K*1.57),H&&I>4&&(f=!1),!H&&G){if(V<.52){let Pe=ct(V,0,.52),Q=(Pe-(p.lastKnock??0))*(-K*3.35);p.lastKnock=Pe,a.x=wd(a.x+Q,-3.4,3.4)}V>=.52&&Math.abs(a.x)>1.52&&(t.action=a.x>0?"left":"right")}}function T(){y(0,0,0,"idle_combat",t.clock,1,0,!0)}return{reset:b,move:M,run:L,clash:A,chase:_,boost:R,aerial:D,land:T}}var Tr=155,ci=[[-5,60],[65,128]],lt={from:88,to:105,inner:1.06,outer:3.4,flare:6},Wa=120,zd=(t,e,i)=>t+(e-t)*i,dl=2.65,Jh=ci[0][1]-6;function Md(t){let e=Math.min(t-lt.from,lt.to-t);return zd(2.56,lt.outer,la(1+e/lt.flare,0,1))}function Qh(t,e,i){return e>=i&&Math.abs(t)<=Md(e)&&(e<lt.from||e>lt.to||Math.abs(t)>=lt.inner)&&ci.some(([a,r])=>e>=a&&e<=r)}function e0(t){return{weapon:t,upper:null,x:0,y:0,z:194,yaw:Math.PI,fallTime:0,dashing:!1,clip:null,loop:!1,time:0}}function em(t="easy",e,i=()=>{},a="nodachi",r=1,{autoRetry:o=!0}={}){let l=e0(a),s=rc(a),n={player:l,autoRetry:o,startChase(){t!=="hard"||n.chasing||n.stage!=="run"||n.d>=f+5||(n.active=n.chasing=!0,n.flash=.18,i("rift"))},tier:t,primary:a,traversal:s,deaths:0,step:B,reset:K=>{K||!L?(L=null,R(f,void 0,null)):(R(L.d,L.shortcut,L),L.name==="fall"&&(_(),O(0,0,!1)))},get done(){return n.stage==="done"}};if(t==="nightmare")return Zh(n,e,i,r);let c=t==="hard"?Vh(n,i,D):null,u=c?xd:9.4,d=s.launch===s.jump?0:.39,p=s.dive===s.jump&&s.plunge===s.jump,f=c?-68:0,h=[c?yd:6.25],m=c?1.42:1.87,v,g,x,w,y,k,b,M,P,z,S,L=null;function C(K,F,Z){if(!c)return;let N={crossing:1,towers:2,mirrors:2,clash:3,jump:4,launch:4,fall:5};L&&(N[L.name]??0)>=(N[K]??0)||(L={name:K,d:F,shortcut:Z??n.route,route:n.route,approach:n.approach?{...n.approach}:null},n.checkpoint=K)}function A(K){c?.move(n.d,K),n.d=K,l.z=194-K,n.reveal=Math.max(c?W(K,-62,-34)*.34:W(K,40,47),W(n.shattered,0,1.56)),n.front=Math.max(n.front,K-2.2),c&&K>=91&&C("clash",91)}function R(K=f,F,Z){Object.assign(l,e0(a)),Object.assign(n,{d:K,span:+(K>=ci[1][0]),clock:0,stage:"run",drop:0,launch:0,takeoff:null,stress:0,wind:0,retry:0,chasing:!1,gate:null,gateReady:!1,through:-1,landed:-1,cut:null,action:null,shattered:K>40?5:-1,front:f-5,air:null,flash:0,active:!1,checkpoint:L?.name??null}),g=K,v=x=w=y=0,b=!1,M=P=K>40,k=-10,c?.reset(F,Z),A(K)}function _(){n.stage="fall",n.active=!0,n.front=Tr,n.wind=.44,l.yaw=Math.PI,A(Tr),i("fall")}function D(){n.stage="miss",n.deaths++,S=l.y,n.rival=n.threat=null,l.clip=l.upper=null,l.dashing=!1,n.air=n.action=n.cut=n.gate=null,n.gateReady=!1,n.wind=0,i("miss")}function T(){c&&C("launch",116),n.stage="launch",l.clip=s.launch,l.loop=!1,l.time=0,n.takeoff=n.d,z=l.x,n.air=n.action=n.cut=null,n.stress=0,l.yaw=Math.PI,l.dashing=!1,i("lift")}function I(K,F){let Z=n.launch=Math.min(1,n.launch+K/dl),N=dl*Z,$=Tr-n.takeoff,G=(194-Tr-6.1)*1.25/u,V=Z+(1-G*dl/$)*Z*(1-Z);A(n.takeoff+$*V),n.front=Math.max(n.front,n.takeoff+N*15),n.wind=.45+.47*Math.sin(Math.PI*Z),z=la(z+F*K*3,-3.4,3.4),l.x=z,l.y=48*Z*(1-Z),N<d?Er(l,s,s.launch,N,!1):N<1.92||s.dive===s.jump?Er(l,s,s.jump,N-d,!0):Er(l,s,s.dive,N-1.92,!1),c?.chase(),Z===1&&_()}function j(){return c?n.route==="towers"&&dn.find(([K])=>n.d>=K-7&&n.d<=K):n.span===0&&n.d>=Jh&&[ci[0][1],ci[1][0]]}function E(K,F,Z,N,$,G,V){if(!n.active&&!(F||Z||N||$))return;n.active=!0,n.shattered>=0&&(n.shattered+=K);let le=j(),ie=G?7.69:4.45;if(!n.air&&(N||le&&$)){if(n.d>=Wa&&N)return T();x=0;let te=c&&le===dn[1],ve=te?1.87:le?c?1.3:$?.76:1.02:.88,Pe=le?Math.max(le[1]+1.4-n.d,ie*ve):-Z*ie*ve;n.air={time:0,duration:ve,velocity:Pe/ve,dodge:!N,crossing:le,boost:te},i(N?"jump":"dash")}else!n.air&&x<=0&&$&&(x=.38,i("dash"));if(l.clip=null,l.loop=!1,l.dashing=x>0||!!n.air?.dodge,l.x+=F*K*(n.air?4.45:ie),n.air){let te=n.air;te.time+=K;let ve=Math.min(1,te.time/te.duration);if(te.boost&&!te.spent){if($&&te.time>.22)te.spent=te.time,c.boost(),i("dash"),n.flash=.31;else if(te.time>1.38)return D()}A(n.d+K*(te.velocity-(te.crossing?Math.max(0,Z)*ie:0))),l.y=(te.boost?4.65:te.dodge?.82:c&&te.crossing?2.97:1.8)*4*ve*(1-ve),te.spent&&(l.y+=1.27*Math.sin(Math.PI*(te.time-te.spent)/(te.duration-te.spent))),l.yaw=Math.atan2(F,-te.velocity);let Pe=te.spent&&te.time-te.spent<.53;Pe&&(l.dashing=!0),Er(l,s,l.dashing?s.airDash:s.jump,Pe?te.time-te.spent:te.time,!l.dashing),ve===1&&(n.air=null,n.flash=.36)}else{let te=x>0&&!F&&!Z?-1:Z;A(n.d-te*K*(x>0?12:ie)),(F||te)&&(l.yaw=Math.atan2(F,te)),x>0&&(l.clip=s.dash,l.time=.38-x,x-=K)}if(n.chasing&&(n.front+=K*3.6,n.d>=-12&&(n.chasing=!1)),!n.air){if(c?n.d<n.front||n.d>89&&n.d<109&&Math.abs(l.x)>n.radius||!Kh(l.x,n.d):!Qh(l.x,n.d,n.front))return D();n.span=+(n.d>=ci[1][0])}!c&&!M&&n.d>=24&&(M=!0,i("pass")),!c&&!P&&n.d>=40&&(P=!0,n.shattered=0,i("rift"));let U=j()||n.d>=Wa;if(n.action=!n.air&&U?"jump":null,n.wind=.34*n.reveal+(G&&Z<0?.15:0),n.d>=g+.16||n.d<f+5||n.air?.crossing?(v=0,g=n.d):v+=K,n.stress=v/(n.action?3.8:2.35),n.chasing&&(n.stress=la(1-(n.d-n.front)/3,0,1)),n.stress>=1)return D();c&&(c.run(K,V,ie),n.stage==="clash"&&(v=x=0,g=n.d))}function O(K,F,Z,N,$){w+=K;let G=Math.min(1,w/u),V=h[y]-w,le=V<=m&&V>=0;if(le&&!b&&(b=!0,i("gate")),le&&Z&&(!c||Math.abs(l.x)<=1.52))k=w,b=!1,y++,i("through");else if(V<0)return D();n.through=w-k<.9?w-k:-1,n.gateReady=b&&(!c||Math.abs(l.x)<=1.52),n.action=b?"dash":null;let ie=c?w>5.4&&y===0:V<2.76;n.gate=n.through>=0?-18*n.through:ie?(c?7.7:16)*V:null,n.drop=135*(G+.25*Math.sin(Math.PI*2*G)/(Math.PI*2)),n.wind=(.47+.53*W(G,0,.31))*(b?.47:1),l.yaw=Math.PI,c&&y?l.x*=Math.exp(-K*11):l.x=la(l.x+F*K*4,-3.4,3.4)*(c?1:1-W(G,.86,.998)),l.z=zd(194-Tr,6.1,n.drop/135),l.y=0,l.dashing=n.through>=0&&n.through<.44;let U=G<.18||G>.88?s.plunge:s.jump,te=p?dl-d+w:w;Er(l,s,l.dashing?s.airDash:U,l.dashing?n.through:te,!l.dashing),c?.aerial(w,F,N,$,Z),G===1&&(c&&(l.x=0,c.land()),n.stage="land",n.landed=0,n.wind=0,n.flash=1,l.clip=s.land,l.loop=!1,l.time=s.landTime,i("land"))}function B(K,F={}){let{x:Z=0,z:N=0,jump:$,dodge:G,sprint:V,attack:le,guard:ie}=F;for(;K>0;){let U=Math.min(K,.016666666666666666);if(l.upper=null,n.clock+=U,n.flash=Math.max(0,n.flash-U*1.75),n.stage==="run")E(U,Z,N,$,G,V,ie);else if(n.stage==="clash")c.clash(U,Z,ie,G);else if(n.stage==="launch")I(U,Z);else if(n.stage==="fall")O(U,Z,G,le,ie);else if(n.stage==="land")n.landed+=U,c?.land(),l.time=s.landTime+n.landed,n.landed>.95&&(l.clip=null),n.landed>2.25&&(n.stage="done");else if(n.stage==="miss"){if(!n.autoRetry&&n.retry>=1.15)return;if(n.retry+=U,n.drop||(n.front+=U*7),l.y=S-9*n.retry*n.retry,l.fallTime=n.retry,n.retry>=1.45){n.reset(!1);return}}$=G=le=ie=!1,K-=U}}let H={crossing:-14,towers:12,mirrors:12,clash:91,jump:116,fall:Tr},X=c?Object.hasOwn(H,e)?H[e]:f:e==="crossing"?50:e==="jump"?116:0;return R(X,e),c&&Object.hasOwn(H,e)&&C(e,X,e),e==="fall"&&(_(),O(0,0,!1)),n}var Ul={leap:"Leap",jump:"Jump",dash:"冲刺",guard:"反击",attack:"斩击",left:"Steer",right:"Steer",skip:"Skip"},Pd={left:"◀",right:"▶"};function tm(t,e,i){if(!t||t.stage==="miss"||!Ul[t.action])return null;let a=t.action==="jump"&&t.d>=Wa?"leap":t.action,r=a==="leap"||a==="skip"?"jump":a,o=i&&Pd[r]||i?.(r)||pr(e,r)[0];return{action:a,id:r,key:o,label:Ul[a]}}function am(t,e,i){let{aerial:a,blades:r}=t.foe.mind,o=t.unit,l=r?.theft;return l&&!l.broken&&!l.next&&l.at-r.time<=t.combat.rules.parryWindow+t.combat.tick?{action:"guard",id:"guard",key:i?.("guard")||pr(e,"guard")[0],label:Ul.guard}:a&&!a.gravity&&a.frame>=a.lock&&a.frame<a.strike&&!a.contact&&o&&Math.hypot(o.x-a.mark.x,o.z-a.mark.z)<=a.mark.radius?{action:"attack",id:"attack",key:i?.("attack")||pr(e,"attack")[0],label:Ul.attack}:nc(a)?{action:"escape",id:"jump",key:i?.("jump")||pr(e,"jump")[0],label:"Escape"}:null}function im(t,e){if(t.hidden=!e,!e||t.dataset.action===e.action&&t.dataset.key===e.key)return;t.dataset.action=e.action,t.dataset.key=e.key??"",Pd[e.id]?delete t.dataset.skill:t.dataset.skill=e.id;let[i,a]=t.children;i.hidden=!e.key,i.textContent=e.key??"",a.textContent=e.label}function rm(){let t=new Map,e=0;function i(){for(let a of t.keys())t.set(a,-1/0)}return{reset(){t.clear(),e=0},read(a,r){let o=r.stage==="run";if((!o||r.clock<e)&&i(),e=r.clock,!a?.skills)return a;let l=u=>a.skills.some(d=>d.action===u),s={...a,jump:l("jump"),guard:l("guard"),attack:l("attack")},n=o?r.action==="dash":r.stage!=="rise"||r.action==="skip",c=!1;for(let{key:u,action:d,up:p,cancel:f}of a.skills)if(d==="dash"&&(n?(c=!0,t.set(u,-1/0)):t.set(u,o?r.clock:-1/0)),d==="roll"&&(c=!0),p&&t.has(u)){let h=r.clock-t.get(u);o&&!f&&h>=0&&h<.16&&(c=!0),t.delete(u)}return{...s,dodge:c,sprint:o&&t.size>0}}}}var om={"hard-opening":[[0,"Heh..."],[2.4,"You came back."],[4.32,"I gave you my word."],[6.56,"Look up."],[8.68,"Every mirror in this hall bears witness."],[11.65,"Give them something to remember."],[13.98,"Run."],[15.35,""]],"hard-ending":[[0,"Heh..."],[2.77,"Look at them."],[4.14,"Every one of them knew what you would do."],[7.2,"And then you chose differently."],[9.7,""],[10.61,"That will be all."],[11.99,"The next trial is mine alone."],[14.77,"You have my full attention."],[17.6,""]],"hard-ending-gaze":[[0,"Heh..."],[2.05,"Look at them."],[3.43,"Every eye in this hall was on you."],[6.53,"You held their gaze."],[8.52,""],[9.57,"That will be all."],[10.94,"The next trial is mine alone."],[13.57,"You have my full attention."],[16.58,""]],"nightmare-opening":[[0,"Heh..."],[2.86,"You accepted."],[4.37,"Good."],[5.42,"I sent the witnesses away."],[7.41,""],[8.48,"Come closer."],[9.73,"I want to see the instant you decide."],[12.9,"Before even your shadow knows."],[15.62,""]],"nightmare-ending":[[0,"Heh..."],[2.45,"All this time, you thought those mirrors were for me."],[6.66,"Look beside you."],[8.13,"I gave you my attention."],[10.21,"My strength remains my own."],[12.61,""],[13.49,"Your trials are over."],[15.4,"We'll meet again."],[16.93,"Next time..."],[18.31,"bring them all."],[20.43,""]]};function Sd(t,e){return om[t].findLast(([i])=>i<=e)?.[1]??""}var lm={"hard-opening":.035,"nightmare-opening":.046,"hard-ending":.093,"hard-ending-gaze":.085,"nightmare-ending":.081};function _d(t){let e=new Map,i=new Map,a=new Set;function r(d){if(e.has(d)||!t.audible)return;let p="/app/motions/audio/morrow/"+d+".mp3";e.set(d,null),a.add(p),t.sampleFile(p).then(f=>{f?e.set(d,f):e.delete(d)},()=>{e.delete(d)})}function o(d){t.speech&&t.levels.voices&&r(d),t.levels.music&&r(d.replace("-gaze","")+"-score")}function l(){for(let[d,p]of i){if(!t.voices.delete(d))continue;let f=t.ctx.currentTime;p.cancelScheduledValues(f),p.setTargetAtTime(0,f,.015),d.stop(f+.09)}i.clear(),s.clear()}let s=new Set;function n(d,p,f,h,m){let v=e.get(d);if(!v||s.has(d)||t.voices.size>=22)return;let g=Math.min(v.duration,m);if(h>=g)return;let{ctx:x,voices:w}=t,y=x.createBufferSource(),k=x.createGain(),b=x.currentTime,M=g-h,P=Math.min(.035,M*.35),z=Math.min(.32,Math.max(.015,M-P)),S=b+Math.max(P,M-z);y.buffer=v,y.connect(k),k.connect(p),k.gain.setValueAtTime(0,b),k.gain.linearRampToValueAtTime(f,b+P),k.gain.setValueAtTime(f,S),k.gain.linearRampToValueAtTime(0,b+M),y.onended=()=>{w.delete(y),i.delete(y)},s.add(d),i.set(y,k.gain),w.add(y),y.start(b,h,M)}function c(d,p,f,h=1/0){if(!f||!t.audible||p>=h)return l();o(d),!(p<0)&&(t.speech&&t.levels.voices&&n(d,t.dialogue,.96,p,h),t.levels.music&&n(d.replace("-gaze","")+"-score",t.music,lm[d],p,h))}function u(){if(l(),e.clear(),t.samples)for(let d of a)t.samples.delete(d);a.clear()}return{prepare:o,update:c,silence:l,dispose:u}}var Yi=6.9,Qr=1.7475;function sm(t=24){let e=t/24,i=n=>4.2+n*e,a=i(14.4),r=Math.max(i(20.88)+1.15,i(24)-1.97),o=r+1.22,l=o+Yi/Qr,s=l+2.1;return{scale:e,voiceAt:4.2,open:a,turnAt:r,walkAt:o,cross:l,seal:s,end:s+5.6}}var Cd=["/app/motions/audio/morrow/easy-ending.mp3","/app/motions/audio/morrow/easy-score.mp3"],Ld=()=>new Promise(t=>setTimeout(t,0));async function nm(t){let[e,i]=await Promise.all(Cd.map(w=>t.sampleFile(w)));if(!e)return{};if(!i||e.sampleRate!==i.sampleRate||Math.abs(e.duration-i.duration)>.05)return{combined:e};let{length:a,sampleRate:r}=e,o=t.ctx.createBuffer(1,a,r),l=t.ctx.createBuffer(2,a,r),s=e.getChannelData(0),n=i.getChannelData(0),c=i.getChannelData(i.numberOfChannels-1),u=o.getChannelData(0),d=l.getChannelData(0),p=l.getChannelData(1),f=10**(-13/20),h=10**(-3/20),m=20.6*r,v=21.4*r,g=i.length,x=65536;for(let w=0;w<a;w+=x){let y=Math.min(a,w+x);for(let k=w;k<y;k++){let b=k<m?f:k>=v?h:f*10**(.5*(k-m)/(v-m));if(k<g){let M=n[k]*b,P=c[k]*b;d[k]=M,p[k]=P,u[k]=s[k]-(M+P)*.5}else u[k]=s[k]}y<a&&await Ld()}return t.clips&&t.levels?.effects&&!t.clips.get("morrow_seal")?.[0]&&await cm(t),{voice:o,music:l}}var Uo=1.16;function pn(t,e,i){let a=0,r=0;for(let o=0;o<t.length;o++){let l=o/e-Uo,s=2*i()-1;a+=.042*(s-a),r+=.27*(s-r);let n=(2*a+.18*r)*Math.max(0,1+l/Uo)**2,c=2*Math.PI*(44*l+2.8*(1-Math.exp(-Math.max(0,l)*32))),u=(.9*Math.sin(c)+a*4)*Math.exp(-6*l),d=.18*a*Math.exp(-2.9*l);t[o]=Math.tanh(l<0?n:u+d)}}async function cm(t){let e="morrow_seal",i=t.clips.get(e)?.[0];if(i)return i;let a=24e3,r=t.ctx.createBuffer(2,Math.round(a*(Uo+2.2)),a),o=vt(18791);return pn(r.getChannelData(0),a,o),await Ld(),pn(r.getChannelData(1),a,o),t.clips.set(e,[r]),r}function um(t){if(!t.levels.effects)return;let e="morrow_seal",i=t.clips.get(e)?.[0];if(i)return i;let a=24e3,r=t.ctx.createBuffer(2,Math.round(a*(Uo+2.2)),a),o=vt(18791);for(let l=0;l<2;l++)pn(r.getChannelData(l),a,o);return t.clips.set(e,[r]),r}var dm=()=>{};function pm(t,e,i,{voice:a,music:r,combined:o}){if(!t.audible||e>=i.end)return dm;let l=um(t),{ctx:s,voices:n}=t,c=s.currentTime,u=[];function d(p,f,h,m){if(!p||n.size>=22||e>=m+p.duration)return;let v=s.createBufferSource(),g=s.createGain();v.buffer=p,v.connect(g),g.connect(f);let x=Math.max(0,e-m);g.gain.value=x?0:h,x&&g.gain.setTargetAtTime(h,c,.003),n.add(v),v.onended=()=>n.delete(v),v.start(c+Math.max(0,m-e),x),u.push({source:v,gain:g.gain})}return t.speech&&t.levels.voices&&d(a??(t.levels.music?o:null),t.dialogue,.95,i.voiceAt),t.levels.music&&d(r,t.music,.475,i.voiceAt),d(l,t.effects,.29,i.seal-Uo),()=>{for(let{source:p,gain:f}of u){if(!n.delete(p))continue;let h=s.currentTime;f.cancelScheduledValues?.(h),f.setTargetAtTime(0,h,.004),p.stop(h+.025)}}}var fn={hard:17.8,nightmare:16.5},uc=262,Ho={hard:.418,nightmare:.657},Fr=(t,e,i)=>t+(e-t)*i;function fm(t,e){let i=t.tier==="hard";return t.stage!=="run"||t.deaths||!fn[t.tier]?{}:!i&&e>=fn.nightmare&&t.beat==="arrival"?{z:-1}:e<1&&t.player.z>(i?uc:11.6)-.76?{z:-.34}:{}}function hm(t,e,i,a,r){let o=Math.max(e,W(i,0,15)),l=W(o,.18,.26)*(1-W(o,.81,.91)),s=t.rival;return r&&s?{...s,opacity:Math.max(s.opacity,l)}:o>=.91&&s?{...s,opacity:s.opacity*W(o,.91,1)}:{x:-2.35,y:-5.25,z:uc-35+Qr*a,yaw:0,clip:"walk_combat_loop_f_0",time:a,loop:!0,inverted:!0,opacity:l}}function mm(t,e,i=fn[t.tier],a=!1){let{tier:r,player:o,beat:l,t:s}=t,n=r==="hard",c=l==="rise";if(!i||t.deaths||(n?t.stage!=="run"||t.route||t.d>=-35:r!=="nightmare"||!(l==="arrival"||c)))return t.opening=null;let u=la(e/i,0,1),d=n?t.d- -68:11.6-Math.hypot(o.x,o.z),p=Math.hypot(o.x,(n?uc:11.6)-o.z),f=!!(t.opening?.movedRelease||p>1.08||t.air||o.dashing),h=!!(t.opening?.release||f),m=h&&!t.opening?.release,v=!!t.opening?.fast||d>(n?4:1.35)||c,g=n?W(d,12,23):c?W(s,.11,.72):0,x=(n?1-W(u,.88,1):1)*(1-g),w=n&&u>=1||g>=1,y=Math.max(u,W(d,0,10)),k=n?W(y,.349,.384)*(1-W(y,.422,.536)):0,b=n?W(y,.49,.649):0,M=n?0:W(u,.763,.823)*(1-W(u,.881,.936))*(1-h),P=t.active?t.opening?.started??t.clock-e:void 0,z=P==null?0:t.clock-P,S=t.opening?.onPath||h&&u<.18,L=n?hm(t,u,d,z,S):{x:0,y:0,z:0,yaw:0,clip:"idle_combat",time:t.clock,loop:!0,opacity:c?1-W(s,.61,.72):1};return n&&!w&&(t.rival=L),t.opening={tier:r,opening:!0,time:e,base:e,duration:i,progress:u,reduced:a,done:w,fade:x,fast:v,started:P,onPath:S,release:h,movedRelease:f,cut:m,view:t.opening?.view,look:k,witness:b,shadow:M,x:L.x,z:L.z,yaw:L.yaw,hero:o,boss:L}}function Do(t,e,i){return{x:Fr(t.x,e.x,i),y:Fr(t.y,e.y,i),z:Fr(t.z,e.z,i),distance:Fr(t.distance,e.distance,i),pitch:Fr(t.pitch,e.pitch,i),yaw:Fr(t.yaw,e.yaw,i)}}function vm({progress:t,hero:e,boss:i}){let a=W(t,.015,.24),r=W(t,.24,.37),o={x:e.x,y:-2.18+.43*a-.7*r,z:e.z,distance:2.54+1.62*a-1.73*r,pitch:.81+.052*r,yaw:2.23+.83*W(t,0,.38)};if(t<Ho.hard)return o;let l=W(t,Ho.hard,.548),s={x:i.x+.03,y:2.78-.31*l,z:i.z,distance:2.43+1.39*l,pitch:-.184-.09*l,yaw:-.09-.38*l},n={x:e.x-.53,y:e.y+.55,z:e.z-4.6,distance:8.85,pitch:.056,yaw:-.293};return Do(s,n,W(t,.522,.651))}function gm({progress:t,hero:e}){let i={x:0,y:5.18,z:-21,distance:16.7,pitch:-.115,yaw:0},a={x:.12,y:-.37,z:0,distance:6.3,pitch:-.033,yaw:-.05},r={x:-.13,y:.44,z:0,distance:2.26,pitch:-.135,yaw:-.26},o=Do(i,a,W(t,.045,.305));if(t<Ho.nightmare)return Do(o,r,W(t,.308,.633));let l=W(t,Ho.nightmare,.845),s={x:e.x,y:-1.88+.14*l,z:e.z-.43,distance:4.74-.23*l,pitch:.53-.08*l,yaw:1.68-.4*l},n={x:e.x-.55,y:e.y+.37,z:e.z-1.87,distance:6.95,pitch:-.069,yaw:.11};return Do(s,n,W(t,.835,.957))}function xm(t,e,i,a){if(!i||i.done||i.reduced)return!1;let{hero:r,progress:o}=i,{look:l}=t,{yaw:s,pitch:n,distance:c}=l,u=i.view??={yaw:s,pitch:n,distance:c,releaseBlend:0,manual:!1,released:!1};if(o>=1)return!1;if(i.movedRelease||i.release&&!u.manual)return i.release=!0,u.released||(u.released=!0,t.boom=c*(t.camera.aspect<1?1.18:1),t.focus=r.y),!1;if((Math.hypot(s-u.yaw,n-u.pitch)>.28||Math.abs(c-u.distance)>.45)&&(i.release=!0,u.manual=!0),u.manual&&(u.releaseBlend=Math.min(1,(u.releaseBlend??0)+(a>0?a/.35:0)),u.releaseBlend>=1))return u.released||(u.released=!0,t.boom=c*(t.camera.aspect<1?1.18:1),t.focus=r.y),!1;let d={x:r.x,y:r.y,z:r.z,yaw:s,pitch:n,distance:c},p=i.tier==="hard",f=p?vm(i):gm(i),h=i.directing?W(o,.67,.782):W(o,.777,.931),m=Math.max(p?h:W(o,.902,.999),W(u.releaseBlend??0,0,1)),v=Do(f,d,m);l.yaw=v.yaw,l.pitch=v.pitch,l.distance=v.distance;let g=Ho[i.tier];return(u.last==null||u.last<g&&o>=g)&&(t.boom=v.distance*(t.camera.aspect<1?1.18:1),t.focus=v.y),u.last=o,t.follow({hero:v,boss:v,events:[],lock:null,visualTime:e.clock},a),Object.assign(l,{yaw:s,pitch:n,distance:c}),!0}function ym(t,e){let i=_d(t),a,r,o,l,s;function n(){o=void 0,i.silence()}function c(d){n(),l=d,r=0,s=1/0,a=null}function u(d,p,f,h,m,v){if(e&&a?.done)return a;let g=l&&d.tier==="hard"&&!d.deaths;m&&o!=null&&(r+=Math.max(0,h-o)*.001);let x=g&&!e&&!d.chasing&&r<13.98;if(x&&f?.jump)return d.startChase(),c(!1),d.opening=null,d.step(p,{}),null;if(g&&!e&&r>=13.98&&d.startChase(),d.step(p,e||x?fm(d,r):f),!l)return null;if(o=m&&d.active?h:void 0,a=mm(d,r,void 0,v),!a||a.done)return n(),l=!1,a;a.directing=x,g&&!e&&!x&&(a.release=!0);let w=d.tier+"-opening";return m&&i.prepare(w),a.fast&&!Number.isFinite(s)&&(s=(d.tier==="hard"?[4.18,6.22,7.91,11.54,13.84,15.69]:[1.16,2.76,4.29,5.27,7.42,9.62,12.63,15.58]).find(y=>y>r+.06)??a.duration),a.matte=.77*(1-a.release)*a.fade,a.speaking=d.active&&r<Math.min(s,a.duration),a.caption=a.speaking?Sd(w,r):"",i.update(w,r,m&&a.speaking,Math.min(s,a.duration)),a.fast&&(a.matte*=1-W(r,s-.5,s)),a}return{step:u,reset:c,silence:n,get frame(){return a}}}var Ad=class Rd extends Ae{constructor(e,i={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let a=this,r=i.color!==void 0?new Gc(i.color):new Gc(8355711),o=i.textureWidth||512,l=i.textureHeight||512,s=i.clipBias||0,n=i.shader||Rd.ReflectorShader,c=i.multisample!==void 0?i.multisample:4,u=new Xf,d=new me,p=new me,f=new me,h=new St,m=new me(0,0,-1),v=new Bt,g=new me,x=new me,w=new Bt,y=new St,k=new Ju(o,l,{samples:c,type:Kf}),b=new Le({name:n.name!==void 0?n.name:"unspecified",uniforms:Vf.clone(n.uniforms),fragmentShader:n.fragmentShader,vertexShader:n.vertexShader});b.uniforms.tDiffuse.value=k.texture,b.uniforms.color.value=r,b.uniforms.textureMatrix.value=y,this.material=b,this.onBeforeRender=function(M,P,z){let S=this.getReflectionCamera(z);if(p.setFromMatrixPosition(a.matrixWorld),f.setFromMatrixPosition(z.matrixWorld),h.extractRotation(a.matrixWorld),d.set(0,0,1),d.applyMatrix4(h),g.subVectors(p,f),g.dot(d)>0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(p),h.extractRotation(z.matrixWorld),m.set(0,0,-1),m.applyMatrix4(h),m.add(f),x.subVectors(p,m),x.reflect(d).negate(),x.add(p),S.position.copy(g),S.up.set(0,1,0),S.up.applyMatrix4(h),S.up.reflect(d),S.lookAt(x),S.far=z.far,S.updateMatrixWorld(),S.projectionMatrix.copy(z.projectionMatrix),S.projectionMatrix.elements[8]*=-1,S.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(a.matrixWorld),u.setFromNormalAndCoplanarPoint(d,p),u.applyMatrix4(S.matrixWorldInverse),v.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=S.projectionMatrix;S.isOrthographicCamera?(w.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],w.z=-z.far,w.w=1):(w.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],w.z=-1,w.w=(1+L.elements[10])/L.elements[14]),v.multiplyScalar(2/v.dot(w)),L.elements[2]=v.x,L.elements[6]=v.y,S.isOrthographicCamera?(L.elements[10]=v.z-s,L.elements[14]=v.w-1):(L.elements[10]=v.z+1-s,L.elements[14]=v.w),a.visible=!1;let C=M.getRenderTarget(),A=M.xr.enabled,R=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(k),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(P,S),M.xr.enabled=A,M.shadowMap.autoUpdate=R,M.setRenderTarget(C);let _=z.viewport;_!==void 0&&M.state.viewport(_),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),a.material.dispose()},this.getReflectionCamera=function(M){let P=this._reflectionCameras.get(M);return P===void 0&&(P=M.clone(),this._reflectionCameras.set(M,P)),P}}};Ad.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function dc(t,{shader:e,uniforms:i,clock:a,rate:r,width:o,height:l,clipBias:s}){let n,c=-1/0,u=new St;return d=>{if(t.visible=!d,d&&!n){n=new Ad(t.geometry,{shader:e,multisample:0,textureWidth:o,textureHeight:l,clipBias:s}),n.position.copy(t.position),n.rotation.copy(t.rotation),Object.assign(n.material.uniforms,i);let p=n.onBeforeRender;n.onBeforeRender=function(f,h,m){a.value-c<1/r&&(a.value!==c||u.equals(m.matrixWorld))||(c=a.value,u.copy(m.matrixWorld),p.call(this,f,h,m))},t.parent.add(n)}return n&&(n.visible=d),d||(c=-1/0),d?n:t}}var Ga=t=>(t+8)%8,ra=8,Ki=3.35,Hl=5.32;function Td({x:t,z:e}){return t*t+e*e<Ki*Ki?ra:Ga(Math.floor(Fi(t,e)*4/mt))}function t0(t){let e=(t+.5)*mt/4;return t===ra?{id:t,x:0,z:0,yaw:0}:{id:t,x:Hl*ce(e),z:Hl*re(e),yaw:e+mt}}function wm(t,e,i){let a=u=>vo(t.state.seed,1,"future-"+u,2)?1:-1,r=t.rules.tier,o=a("turn"),l=Td(i),s=l===ra?o===1?3:4:l,n=[];function c(u,d=null){n.push({site:t0(u),twin:d===null?null:t0(d)})}if(r==="nightmare"){let u=e.mind.side||a("habit"),d=Ga(s+4+a("across")),p=Ga(s+2*a("last"));c(s,Ga(s+u)),c(ra),c(d,Ga(d+u*a("exchange"))),c(ra),c(p,Ga(p-u))}else if(c(s),c(Ga(s+o)),r==="hard"){let u=a("reverse")===1?2:0;c(Ga(s+u*o)),c(Ga(s+(u-1)*o))}return n}function Ui(t,e,i,a){let r=i.steps[i.index].site;t.emit("morrow",e,r.x,0,r.z,{cue:a,note:i.index,pane:r.id===ra?-1:r.id,site:r})}function Hi(t,e,i){t.stage=e,t.frame=t.progress=0,t.duration=i}function bm(t,e,i){let a=e.mind,r=a.future={clock:0,strength:0,tier:t.rules.tier,index:0,steps:wm(t,e,i),depth:Array(9).fill(0),off:0};a.chain=a.roll=a.recording=a.flying=null,a.routePane=-1,e.present=e.solid=i.locked=!1,e.stun=e.trail=e.y=0,i.target=null,Hi(r,"lift",65),Ui(t,e,r,"foresee")}function a0(t,e,i){Hi(i,"preview",i.tier==="easy"?62:i.tier==="hard"?49:55),Ui(t,e,i,"vision")}function Fs(t,e,i,a){let{site:r}=a.steps[a.index],o=a.index?a.tier==="easy"?99:a.tier==="hard"?86:92:Math.max(108,Math.ceil(60*ze(r.x-i.x,r.z-i.z)/4.45)+24);Hi(a,"run",o),Ui(t,e,a,"toll")}function km(t){let{stage:e,index:i,progress:a,tier:r}=t,{site:o,twin:l}=t.steps[i],s=t.steps[i-1]?.site.id;for(let n=0;n<9;n++){let c=0;if(e==="preview"||e==="rewind")c=n===o.id||n===l?.id?0:.16,e==="rewind"&&(c*=1-a);else if(e==="run"){let d=!i||n===s||n===l?.id||r==="hard"&&(n===Ga(s+1)||n===Ga(s-1));n!==o.id&&(c=d?.18*Ce((a-.18)/.78):1),r!=="easy"&&n===o.id&&(c=.18*Ce((a-.18)/.78))}else e==="break"||e==="fall"?c=n===o.id?0:1:e==="restore"&&n!==o.id&&(c=1-Ce(a*1.65));let u=t.depth[n];t.depth[n]=u<c?Math.min(c,u+.048):Math.max(c,u-.082)}}function zm(t,e,i,a){Hi(a,"fall",28),i.held=!0,i.action=i.queue=i.airJump=null,a.height=i.y,Ui(t,e,a,"plunge")}function Mm(t,e,i){let a=e.mind.future;a.clock+=t.tick;let r=a.progress=++a.frame/a.duration;if(a.strength=a.stage==="restore"?1-Ce(r):Ce(a.clock),km(a),a.stage==="lift")ae(e,"parry_l",Math.min(.34,a.clock)),e.y=-2.4*Ce(r*1.6),r>=1&&a0(t,e,a);else if(a.stage==="preview"&&r>=1)a.index+1<a.steps.length?(a.index++,a0(t,e,a)):(Hi(a,"rewind",57),Ui(t,e,a,"rewind"));else if(a.stage==="rewind"&&r>=1)a.index=0,Fs(t,e,i,a);else if(a.stage==="run"){let o=Td(i);if(a.off=a.depth[o]>.42&&i.y<.06?a.off+1:0,a.off>=11||r>=1&&o!==a.steps[a.index].site.id)return zm(t,e,i,a);r>=1&&(Hi(a,"break",21),Ui(t,e,a,"survive"))}else if(a.stage==="break")r>=1&&(a.index+1===a.steps.length?(Hi(a,"restore",60),Ui(t,e,a,"restore")):(a.index++,Fs(t,e,i,a)));else if(a.stage==="fall"){i.y=a.height-8*r*r;let o=t.content.weapons.get(i.weapon).motion.fall;if(ae(i,o.clip,Math.min(a.frame*t.tick,o.hold??1/0),!o.hold),r>=1){let l={easy:110,hard:135,nightmare:160}[a.tier];if(t.emit("hurt",i,i.x,1,i.z),t.flashes.set(i,1),t.harm(i,l),!i.alive||t.result)return!1;let s=a.steps[a.index].site;i.held=!1,i.opacity=1,i.x=s.x,i.z=s.z,i.y=0,a.off=0,a.index+1===a.steps.length?(Hi(a,"restore",60),Ui(t,e,a,"restore")):(a.index++,Fs(t,e,i,a))}}else if(a.stage==="restore"&&(a.frame===1&&(e.x=e.z=0),e.y=-2.4*(1-Ce((r-.35)/.65)),r>=1))return e.mind.future=null,!0;return!1}var i0=Math.PI*2,Ze=12.65;function Pm(){let t=document.createElement("canvas"),e=t.width=t.height=2048,i=t.getContext("2d"),a="#fc0400",r="#10fe00",o="#0000ff";i.fillStyle="#000",i.fillRect(0,0,e,e),i.translate(e/2,e/2),i.scale(e/(Ze*2),e/(Ze*2)),i.lineJoin="round";function l(p,f,h=0){i.save(),i.rotate(h);for(let m=0;m<p;m++)f(m),i.rotate(i0/p);i.restore()}function s(p,f){f?(i.lineWidth=f,i.strokeStyle=p,i.stroke()):(i.fillStyle=p,i.fill())}function n(p,f,h){i.beginPath();for(let m=0;m<p.length;m+=2)i.lineTo(p[m],p[m+1]);s(f,h)}function c(p,f,h,m=0,v=0){i.beginPath(),i.arc(m,v,p,0,i0),s(f,h)}function u(p,f,h,m){n([0,p-f,h,p,0,p+f,-h,p,0,p-f],m),n([0,p-f,h,p,0,p+f,0,p-f],"#04050a"),n([0,p-f,h,p,0,p+f,-h,p,0,p-f],a,.018)}for(let p of[1.28,2.09,2.32,4.72,4.81,7.32,7.52,9.85,10.69,10.96,11.7,11.85,12.24,12.51])c(p,a,p>11?.039:.018);for(let p of[2.22,7.39,10.84,12.15])c(p,r,.015);l(64,p=>{n([0,11.89,0,12.19],a,.021),p%2===0&&n([0,7.32,0,7.53],r,.027),p%8!==0&&n([0,10.02,0,10.64],"#751e00",.014),p%4===0?u(11.99,.14,.068,r):c(.028,a,0,0,12)}),l(16,p=>{n([0,2.32,0,9.85],"#472900",.014),n([-.11,2.35,0,3.94,.11,2.35],r,.012),p%2===0&&u(2,.17,.058,r),i.beginPath(),i.arc(0,7.37,2.49,.04,Math.PI-.04),s("#a84400",.018),i.beginPath(),i.arc(0,7.37,2.38,.09,Math.PI-.09),s("#833500",.012),n([-.12,9.84,0,9.13,.12,9.84],a),n([-.23,9.84,0,8.34,.23,9.84],a,.021),n([0,9.95,.9,10.18,1.95,10.54],r,.02),n([0,9.95,-.9,10.18,-1.95,10.54],r,.02)},Math.PI/8),l(8,()=>{for(let p of[-1,1])i.save(),i.scale(p,1),i.beginPath(),i.moveTo(0,1.52),i.bezierCurveTo(2.53,3.58,1.36,4.38,.23,6.14),i.bezierCurveTo(-.55,7.54,1.66,9.4,3.83,9.08),s("#c02d00",.024),i.beginPath(),i.moveTo(.25,2.4),i.bezierCurveTo(1.96,4.28,.09,4.62,.04,7.27),s("#800000",.014),n([.3,10.91,1.11,11.36,1.76,10.95],a,.033),n([.24,11.2,1.14,11.64,3.38,10.61],a,.015),i.restore();n([0,7.4,.13,7.94,0,9.25,-.13,7.94,0,7.4],a,.016),n([0,9.25,0,12.58],o,.031),u(10.39,.43,.126,a),u(11.38,.45,.29,o),c(.372,a,.028,0,11.38),c(.16,r,.017,0,7.41)},Math.PI/8),l(16,p=>{let f=p%2?1.11:1.94;n([0,.26,.096,.67,0,f,-.096,.67,0,.26],a,.018),n([0,.29,.064,.68,0,f-.106],p%2?a:r)}),c(.31,a,.035),u(0,.23,.152,o);let d=new Jn(t);return d.anisotropy=8,d}var Fd=`
  uniform vec4 uGlass;
  varying vec4 vShard;
  varying vec3 vPoint;
  varying vec4 vMirror;
`,Sm=`
  ${Fd}
  attribute vec4 piece;
  attribute vec2 detail;
  uniform mat4 textureMatrix;
  uniform float uHorizon;
  uniform sampler2D uDrops;

  mat2 spin(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }
  void main() {
    // Extend the cinematic mirror past the corona. Project the same
    // point into the existing capture to preserve contact and scale.
    vec4 glass = vec4(position,1.);
    if (piece.w < 0.) glass.xy *= 1.+2.*uHorizon;
    vPoint = (modelMatrix*glass).xyz;
    vMirror = textureMatrix*glass;
    vShard = vec4(-1.,0.,0.,0.);
    if (piece.w >= 0.) {
      float stamp = texelFetch(uDrops,ivec2(int(piece.w),0),0).r;
      float seed = piece.z;
      float hash = fract(seed*83.49);
      bool chip = detail.y == 2.;
      float age = stamp > 0. ? uGlass.x-stamp : -1.;
      if ((age < 0. && detail.y != 0.) || age > 1.55 || (chip && uGlass.w > .5)) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      vShard = vec4(max(0.,age),detail,seed);
      if (age >= 0.) {
        float k = mix(1.,.17,uGlass.w);
        float flick = chip ? 3.9 : 1.;
        vec3 p = vPoint - vec3(piece.x,0.,piece.y);
        p.yz = spin((seed-.5)*8.8*age*flick*k)*p.yz;
        p.xy = spin((hash-.5)*7.8*age*flick*k)*p.xy;
        p.xz = spin((fract(seed*51.27)-.5)*4.2*age*k)*p.xz;
        vec3 speed = vec3((seed-.5)*1.55+.42*piece.x,
          chip ? 1.45+2.9*hash : -.1-1.62*hash,fract(seed*13.1)-.16);
        vPoint = vec3(piece.x,0.,piece.y) + p + speed*age*k*vec3(chip ? 2.1 : 1.,1.,1.);
        vPoint.y -= age*age*(chip ? 5.6 : 6.75);
      }
    }
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,_m=`
  ${Fd}
  uniform sampler2D uCracks;
  uniform vec4 uImpact;
  uniform vec4 uPreviousImpact;

  float burst(vec2 p, vec4 center, float stress) {
    vec2 d = p-center.xy;
    float age = uGlass.x-center.z;
    float r = length(d);
    float reach = (.95+1.86*stress)*smoothstep(0.,.115,age);
    float mask = 1.-smoothstep(reach*.54,reach+.01,r);
    float a = center.w;
    vec2 uv = mat2(cos(a),sin(a),-sin(a),cos(a))*d*.182+.5;
    return texture2D(uCracks,uv).r*mask*(.55+.45*exp(-9.*max(age,0.)));
  }

  vec3 splinter(vec3 eye) {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 ray = reflect(-eye,n);
    float glint = max(0.,dot(ray,normalize(uSource-vPoint)));
    float flash = exp(-vShard.x*10.);
    float angle = 1.-abs(dot(n,eye));
    float rim = 1.-smoothstep(.0,.0028+fwidth(vShard.y)*.76,vShard.y);
    vec3 cold = vec3(.41,.71,1.);
    vec3 c = textureCube(uSky,ray).rgb*1.24;
    #ifndef STATIC_MIRROR
      vec2 uv = vMirror.xy/vMirror.w + n.xz*sign(n.y)*.39;
      vec2 border = min(uv,1.-uv);
      float inside = smoothstep(.0,.09,min(border.x,border.y));
      float coat = (1.-smoothstep(.12,.72,vShard.x))*inside*abs(n.y);
      c = mix(c,texture2D(tDiffuse,uv).rgb*vec3(.84,.94,1.16),coat);
    #endif
    float glimmer = pow(1.-abs(dot(ray,normalize(vec3(.51,.92,-.13)))),14.);
    float shine = pow(abs(dot(n,normalize(vec3(.51,.9,.36)))),8.);
    float cut = .5+.5*sin(16.*dot(vPoint,vec3(.4,-.7,.3))+vShard.w*26.);
    c += cold*(.003+.042*angle*angle+.027*flash+.078*glimmer)*(.2+vShard.w);
    c += vec3(.85,.93,1.)*(.2*pow(glint,18.)+3.9*pow(glint,180.));
    if (vShard.z == 2.) c += cold*(.023+2.2*shine+.23*flash)*(.18+.82*vShard.w);
    else c += cold*rim*(.025+.72*flash+.42*shine+.26*glimmer)*(.19+.81*cut)*(.1+vShard.w);
    return c*(1.-smoothstep(.3,1.43,vShard.x));
  }

  vec3 fissures(vec3 c, vec2 p) {
    float stress = uGlass.z;
    float behind = uGlass.y-p.y;
    float dist = length(p-uPlayer.xz);
    float focus = 1.-smoothstep(.12,1.85+stress*1.4,dist);
    float width = max(fwidth(vShard.y),.001);
    float edge = 1.-smoothstep(.0,.0018+.003*stress+width*.66,vShard.y);
    float trace = max(burst(p,uImpact,stress),burst(p,uPreviousImpact,.0));
    float cracks = (1.-smoothstep(.12,1.03+1.6*stress+.57*vShard.w,behind));
    float streak = .64+.36*sin(22.*dot(p,vec2(.6,-.8))+42.*vShard.w);
    float bright = (.12+.88*vShard.w)*cracks*streak;
    float tip = exp(-abs(behind)*4.);
    float halo = exp(-vShard.y*49.)*bright;
    vec3 cold = mix(vec3(.27,.58,1.),vec3(.59,.85,1.),stress);
    c *= 1.-.7*bright*exp(-vShard.y*105.);
    c += cold*(edge*bright*(.34+.97*stress+tip)+.085*halo);
    c += cold*trace*(1.12+2.2*stress)+cold*focus*stress*stress*.045;
    return c;
  }
`,Id=`
  uniform vec4 uDoorSite;
  uniform vec3 uDoorLight;
  vec3 doorway(vec2 p, float parallax) {
    float width = uDoorLight.x;
    float top = p.y-uDoorLight.y;
    float side = abs(p.x)-width;
    float edge = max(max(side,top),.707*(side+top+.48*width));
    float aa = clamp(fwidth(edge),.003,.045);
    float pane = 1.-smoothstep(-aa,aa,edge);
    float bevel = 1.-smoothstep(.008,.018+aa,abs(edge));
    float glow = exp(-max(0.,edge)*7.);
    float glint = exp(-abs(top+.29)*13.-abs(side)*2.5)*(1.-smoothstep(.8,1.75,abs(p.x)));
    float slit = abs(p.x-.24*parallax+.043*p.y);
    vec3 silver = vec3(.47,.72,1.);
    vec3 pearl = vec3(1.,.94,.82);
    vec3 c = silver*(.07*glow+.25*exp(-23.*abs(edge)));
    c += pane*(silver*(.076+.23*exp(-7.*slit))+pearl*(.18*exp(-19.*slit)+.48*exp(-p.y*2.)));
    c += pearl*(bevel*(1.17+glint)+.45*glint);
    return c*uDoorLight.z;
  }`,Cm=`
  if (uDoorLight.z > 0.) {
    vec2 offset = p-uDoorSite.xy;
    vec2 normal = uDoorSite.zw;
    vec2 across = vec2(normal.y,-normal.x);
    float x = dot(offset,across);
    float z = dot(offset,normal);
    float lip = max(0.,abs(x)-uDoorLight.x);
    float pool = exp(-lip*3.4-abs(z)*1.13)*(.066+.046*grain);
    float line = exp(-lip*13.-abs(z)*21.);
    c += uDoorLight.z*silver*(pool+.79*line);
    #ifdef STATIC_MIRROR
      float tilt = dot(ray.xz,normal);
      if (abs(tilt) > .001 && z*tilt < 0.) {
        vec3 hit = ray*(-z/tilt);
        c += .47*doorway(vec2(x+dot(hit.xz,across),hit.y),-dot(ray.xz,across));
      }
    #endif
  }`;function Lm(t,e,i){let a=e.uDoorSite={value:new Bt},r=e.uDoorLight={value:new me},o=new Ae(new zr(3.6,4.4),new Le({uniforms:{uDoorSite:a,uDoorLight:r},side:$e,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:xa,vertexShader:`
      varying vec3 vPoint;
      varying vec2 vLocal;
      void main() {
        vPoint = (modelMatrix*vec4(position,1.)).xyz;
        vLocal = vec2(position.x,uv.y*4.4);
        gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,fragmentShader:`
      ${Id}
      varying vec3 vPoint;
      varying vec2 vLocal;
      void main() {
        vec3 eye = normalize(cameraPosition-vPoint);
        float view = dot(eye.xz,vec2(uDoorSite.w,-uDoorSite.z));
        gl_FragColor = vec4(doorway(vLocal,view),1.);
        ${ge}
      }`}));o.name="Silver doorway",o.visible=!1,t.add(o);let l=(s,n)=>{let c=s?.exit,u=s?.stage,d=u==="leave"?W(s.progress,.41,1):u==="still"?1:u==="return"?1-W(s.progress,0,.64):0;if(o.visible=!!c&&d>0,!o.visible){r.value.set(0,0,0);return}let p=n?1:d;o.position.set(c.x,i+2.2,c.z),o.rotation.y=c.yaw,a.value.set(c.x,c.z,Math.sin(c.yaw),Math.cos(c.yaw)),r.value.set(.014+.42*W(p,.33,.99),3.15*W(p,0,.74),n?d:W(d,0,.52))};return l.dispose=()=>{o.removeFromParent(),o.geometry.dispose(),o.material.dispose()},l}var Ke=-.005,wr=5.12,aa=38,ft=Math.sqrt(Ze**2-(wr/2)**2);function Am(t=aa){let e=wr/2,i=Math.acos(e/Ze),a=new Jf;return a.absarc(0,0,Ze,-i,Math.PI+i,!1),t>ft&&(a.lineTo(-e,-t),a.lineTo(e,-t)),a.closePath(),new Qf(a,96)}var cr=.2;function Dd(t){t.uFault??={value:new Bt(0,0,0,0)},t.uFractureDepth??={value:new Float32Array(ra+1)}}var pc=`
  uniform vec4 uFault;
  uniform float uFractureDepth[${ra+1}];
  float floorDepth(vec2 p) {
    if (uFault.x <= 0.) return 0.;
    int id = dot(p,p) < ${Ki**2} ? ${ra} :
      int(mod(floor(atan(p.x,p.y)*${4/Math.PI}),8.));
    return uFractureDepth[id];
  }
`,Rm=`
  uniform sampler2D tDiffuse;
  uniform samplerCube uSky;
  uniform vec3 uSource;
  uniform vec3 uPlayer;
  uniform vec2 uStrike;
  uniform sampler2D uNoise;
  uniform vec3 uImage;
  uniform float uInversion;
  uniform float uHorizon;
  uniform float uPhase;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  ${Id}
  ${_m}
  ${pc}

  // The first cracks are stresses inside the mirror. Bend one trace along
  // each spoke and scatter the branches around a different point of impact.
  vec3 stressLines(vec2 p,float pressure) {
    float r = length(p);
    if (r < 1.4) return vec3(0.);
    float angle = atan(p.x,p.y);
    float spoke = floor(angle*${4/Math.PI}+.5);
    float side = sin(angle-spoke*${Math.PI/4})*r;
    float seed = fract(.315+.731*mod(spoke,8.));
    float wave = texture2D(uNoise,p*.0041).r-.5;
    float chip = texture2D(uNoise,p*.031).r-.5;
    float kink = .74*wave+.12*chip;
    float ray = side+kink;
    float rim = r-${Ki}+kink*.61;
    float d = min(abs(ray)+max(0.,-rim),abs(rim));
    float width = min(.052,.009+.66*fwidth(d));
    float line = 1.-smoothstep(.001,width,d);
    vec2 q = vec2(side,r-(4.4+6.2*seed));
    vec2 uv = mat2(.8,.6,-.6,.8)*q/(11.+5.*seed)+.5;
    float veins = texture2D(uCracks,uv).r;
    float envelope = 1.-smoothstep(.17,1.68+wave,d);
    float load = smoothstep(.0,.19,pressure);
    float growth = smoothstep(.0,.47,load-.064*abs(q.y)+.16*chip);
    float fire = .5+.5*sin(r*2.05+13.*seed-uFault.y*3.4+wave);
    float run = .26+.67*smoothstep(-.16,.34,wave+.37*chip)+.51*pow(fire,6.)*(1.-uFault.w);
    float light = (.27*line+.038*exp(-16.*d)+.32*veins*envelope)*run;
    vec3 color = mix(vec3(.24,.57,1.),vec3(.55,.22,1.),uFault.z);
    return color*light*growth*uFault.x;
  }

  void main() {
    vec3 eye = normalize(cameraPosition-vPoint);
    if (vShard.x > 0.) {
      gl_FragColor = vec4(splinter(eye),1.);
      ${ge}
      return;
    }
    float pressure = vShard.x < 0. && vPoint.z < ${ft} ? floorDepth(vPoint.xz) : 0.;
    if (pressure > ${cr}) discard;
    vec3 ray = reflect(-eye,vec3(0.,1.,0.));
    #ifdef STATIC_MIRROR
      vec3 reflected = textureCube(uSky,ray).rgb;
    #else
      vec3 reflected = texture2DProj(tDiffuse,vMirror).rgb;
    #endif
    vec2 p = vPoint.xz;
    vec3 light = normalize(uSource-vPoint);
    float cone = max(0.,dot(light,ray));
    float fresnel = pow(1.-max(0.,eye.y),4.);
    vec3 silver = vec3(.56,.755,1.);
    // Reflections remain sharp near the fighters and soften into a pool
    // of dark glass further out. No outlines or emissive rails on the bridge.
    float contact = min(distance(p,uPlayer.xz),distance(p,uImage.xz));
    float actor = exp(-contact*contact*.23);
    float radius = length(p);
    float rim = smoothstep(9.3,12.72,radius);
    float grain = texture2D(uNoise,p*.074).r;
    float polish = .44+.26*fresnel+.26*actor;
    vec3 c = reflected*polish + silver*.004;
    c += silver*(.022*pow(cone,240.)+.013*pow(cone,16.));
    c *= 1.-.63*exp(-contact*contact*13.);
    if (vShard.x == 0. && uGlass.x > 0. && p.y > uGlass.y - 4.) c = fissures(c,p);
    float opacity = 1.;
    if (vShard.x < 0. && p.y < ${ft}) {
      // A quiet wash spreads under the glass. It makes the safe surface
      // visible even when the player turns away from the eclipse.
      float cloud = texture2D(uNoise,p*.018).r;
      c += silver*(.003+.004*grain+.006*cloud)*(.45+rim+uInversion);
      float memory = smoothstep(.05,.92,uPhase);
      float wave = radius-16.*smoothstep(.07,.82,uPhase);
      float sweep = exp(-abs(wave)*2.)*memory*(1.-smoothstep(.61,.83,uPhase));
      c += vec3(1.,.19,.06)*(.16*sweep+.009*memory*(1.-uInversion)*rim);
      if (uTransit.w >= 0.) {
        float age = uTransit.w;
        float reach = 25.*smoothstep(.0,.74,age);
        vec2 hit = p-uPlayer.xz;
        float d = length(hit);
        float burst = exp(-abs(reach-d)*1.7);
        float crack = texture2D(uCracks,hit/27.+.5).r;
        crack = smoothstep(.22,.82,crack)*(1.-smoothstep(10.,13.4,d));
        c += vec3(.56,.84,1.)*(1.-smoothstep(.53,2.2,age))*
          (.21*burst+crack*(1.-smoothstep(reach-.4,reach,d))*(.43+3.*burst));
      }
      if (uPhase > 1.) {
        vec2 delta = p-uStrike;
        float dist = length(delta);
        float reach = smoothstep(1.055,1.265,uPhase)*26.;
        float shock = exp(-abs(dist-reach)*1.9);
        float hit = smoothstep(1.045,1.09,uPhase)*(1.-smoothstep(1.22,1.39,uPhase));
        // Break the large strike into fine branch lines, then let them go dark.
        vec2 uv = delta / 38. + .5;
        float fracture = texture2D(uCracks,uv).r;
        fracture *= smoothstep(.018,.28,fracture);
        float split = fracture*(1.-smoothstep(reach-1.9,reach,dist));
        float open = smoothstep(.0,.62,uInversion);
        float trace = 1. - smoothstep(.0,.74,uInversion);
        float surge = 4.*uInversion*(1.-uInversion);
        opacity -= open*(.71-.41*actor-.09*fresnel-.12*rim);
        c += silver*(.08*shock*hit+split*trace*(.48+hit*(1.1+5.*shock)));
        c += silver*(.013+.025*rim)*open + vec3(1.,.51,.21)*.07*surge*split;
        // Converging ripples tie the rising reflection to its new landing.
        vec2 ripple = p-uImage.xz;
        float d = length(ripple);
        float rise = smoothstep(1.47,1.87,uPhase);
        float ring = d-3.8*rise;
        float pulse = sin(3.14159265*rise)*(1.-smoothstep(.01,.46,uImage.y));
        float caustic = exp(-abs(ring)*7.)+.42*exp(-abs(ring+.27)*18.);
        float pool = exp(-d*d*.72);
        float scatter = texture2D(uCracks,ripple*.133+.5).r;
        c += vec3(1.,.62,.27)*pulse*(caustic*.19+pool*(.19+2.7*scatter));
        opacity = min(1.,opacity+split*trace*.21+pulse*pool*.34);
        float crash = smoothstep(1.77,1.96,uPhase);
        float ringHit = exp(-abs(radius-17.*crash)*2.)*sin(3.14159*crash);
        c += vec3(1.,.57,.28)*ringHit*(.51+2.*fracture);
      }
    }
    if (pressure > 0.) c += stressLines(p,pressure);
    if (uDuel.x > 0.) {
      // The horizon and its rim drain from the outer edge inward. Keep the
      // live reflection unwarped, even where both actors occupy one pixel.
      float clear = smoothstep(.0,1.,uDuel.w+.19*rim*uDuel.w);
      vec3 mirror = vec3(0.);
      #ifndef STATIC_MIRROR
        mirror = reflected*(.37+.28*fresnel+.19*actor)*vec3(.79,.91,1.);
      #endif
      c = mix(c,mirror,clear);
      // The eclipse is below the glass. Keep a view through to its last
      // pinprick even as the cloudy surface drains out of the reflection.
      opacity = mix(opacity,1.,uDuel.y > 0. ? smoothstep(.79,.99,uDuel.y) : clear);
    }
    ${Cm}
    // Feather the reflected sky into the real sky behind the audience.
    float horizon = uHorizon*smoothstep(10.,12.25*(1.+2.*uHorizon),radius);
    gl_FragColor = vec4(c, mix(opacity,1.,uTransit.z)*(1.-horizon));
    ${ge}
  }`,jo=12;function Tm(){let t=new _t,e=vt(38126),i=[-1.2,-1.2,0,1.2,-1.2,0,1.2,1.2,0,-1.2,1.2,0],a=Array(12).fill(0),r=[0,1,2,0,2,3];for(let o=0;o<96;o++){let l=i.length/3,s=e(),n=e(),c=.008+.039*s;i.push(-c,0,0,c,0,0,0,0,c,0,1,0),r.push(l,l+1,l+3,l+1,l+2,l+3,l+2,l,l+3);for(let u=0;u<4;u++)a.push(o*2.39996+n*.36,s,n)}return t.setIndex(r),t.setAttribute("position",new ye(i,3)),t.setAttribute("detail",new ye(a,3)),t.setAttribute("target",new ot(new Float32Array(jo*4),4).setUsage(xt)),t.setAttribute("kind",new ot(new Float32Array(jo),1).setUsage(xt)),t}var Fm=`
  attribute vec4 target;
  attribute vec3 detail;
  attribute float kind;
  uniform float uMotion;
  varying vec2 vLocal, vRoad;
  varying vec4 vLight;
  void main() {
    vec3 p = position;
    vLocal = p.xy;
    float age = target.w;
    if (detail.x>0.) {
      float seed = detail.y;
      float phase = detail.z;
      float t = age-.065*phase;
      float radius = target.z*(.21+.62*phase);
      float a = detail.x;
      float shine = smoothstep(0.,.055,t)*(1.-smoothstep(.095,.47,t));
      if (kind>2.5) {
        t = fract(.8*age+phase);
        shine = smoothstep(.0,.19,t)*(1.-smoothstep(.63,1.,t));
        a += 2.9*t;
        radius = 1.3+.81*seed+1.8*t*t;
        p.y = mix(.04,.61,seed)*p.y+11.*t*t;
      } else {
        p.y = (p.y*(.12+seed*seed*.73)+t*(3.+3.1*seed-13.*t))*shine;
        radius += t*.62+p.y*.24;
      }
      if (shine<=0. || uMotion<.5) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      vec2 dir = vec2(cos(a),sin(a));
      p.xz += radius*dir;
      vLight = vec4(age,kind,shine,seed);
    } else {
      p = vec3(p.x*target.z,.016,-p.y*target.z);
      vLight = vec4(age,kind,0.,0.);
    }
    p += vec3(target.x,0.,194.-target.y);
    vRoad = vec2(p.x,194.-p.z);
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,Im=`
  uniform sampler2D uCracks;
  varying vec2 vLocal, vRoad;
  varying vec4 vLight;
  void main() {
    float age = vLight.x;
    float kind = vLight.y;
    vec3 danger = vec3(1.54,.066,.013);
    vec3 gold = vec3(1.68,.74,.16);
    vec3 light = kind<.5 ? vec3(.13,.93,1.11) : kind>2.5 ? gold : danger;
    if (vLight.z>0.) {
      float s = vLight.w;
      gl_FragColor = vec4(mix(light,vec3(1.2,.89,.71),pow(s,4.)),vLight.z*(.2+.34*s));
    } else {
      vec2 p = vLocal;
      float r = length(p);
      if (kind>2.5 || r>1.19) discard;
      if (abs(vRoad.x)>4.8+3.2*smoothstep(112.,120.,vRoad.y)) discard;
      if (kind>1.5 && (vRoad.y<168. || vRoad.y>194.)) discard;
      float lead = kind>1.5 ? 1.65 : 1.25;
      float t = clamp(-age/lead,0.,1.);
      float impact = step(0.,age)*exp(-8.*abs(age));
      float cut = texture2D(uCracks,p*.42+.5).r;
      float rim = exp(-57.*abs(r-1.));
      float clock = exp(-26.*abs(r-t));
      float inside = 1.-smoothstep(.94,1.,r);
      float ball = length((p-vec2(0.,.14))*vec2(1.69,1.));
      float heel = length((p+vec2(0.,.26))*vec2(1.18,1.));
      float sole = 1.-smoothstep(.0,.025,min(ball-.238,heel-.127));
      float ink = rim+inside*(.084+.26*clock+sole*.74+cut*.26);
      ink += impact*(cut*2.5+.37)*inside;
      if (kind>1.5) {
        // The cross catches gold only when the projected centre falls
        // on the seal. Its red footprint still means leave the circle.
        float lock = min(abs(p.x),abs(p.y));
        if (kind>2.25) light = mix(danger,gold,smoothstep(.6,.92,r));
        ink += .78*exp(-lock*73.)*smoothstep(.48,.82,r)*(1.-smoothstep(1.02,1.18,r));
      }
      float fade = smoothstep(-lead,.18-lead,age)*(1.-smoothstep(.03,.5,age));
      gl_FragColor = vec4(light+vec3(.65,.51,.38)*impact,ink*fade);
    }
    ${ge}
  }`;function Dm(t,e){let i=Tm(),{target:a,kind:r}=i.attributes,o={value:1},l=new Ae(i,new Le({vertexShader:Fm,fragmentShader:Im,uniforms:{uCracks:e,uMotion:o},transparent:!0,blending:xa,depthWrite:!1,side:$e,forceSinglePass:!0}));return l.frustumCulled=!1,l.name="Morrow | Footfall echoes",t.add(l),(s,n,c)=>{o.value=+!n;let u=0;for(let{x:d,d:p,age:f,radius:h,harmless:m}of s.hazards){if(u>=jo)break;a.setXYZW(u,d,p,h,f+(f>=0?s.retry:0)),r.setX(u++,m?0:1)}if(s.bait&&u<jo){let{x:d,d:p,age:f}=s.bait;a.setXYZW(u,d,p,Na,f-1.65+s.retry),r.setX(u++,Math.hypot(d,p-No)<=Na?2.5:2)}s.open&&u<jo&&c<.11&&(a.setXYZW(u,0,No,Na,s.openAge),r.setX(u++,3)),i.instanceCount=u,l.visible=u>0,u&&(a.needsUpdate=r.needsUpdate=!0)}}function jm(){let t=[],e=[],i=[];function a(o,l,s,n){function c(d,p,f,h,m){let v=t.length/3;for(let[g,x,w]of[d,p,f,h])t.push(g,x-194,w),e.push(o,l,s,m);i.push(v,v+1,v+2,v,v+2,v+3)}if(c(...n,0),!s)return;let u=n.map(([d,p])=>[o+(d-o)*.87,l+(p-l)*.81,-.56]);for(let d=0;d<4;d++){let p=(d+1)%4;c(n[d],n[p],u[p],u[d],1)}c(...u,1)}for(let o=-6;o<194;){let l=o+(o>=112&&o<120?.25:2);if(o>=130&&o<168)for(let s of[-5.4,0,5.4])a(s,o+1,1,[[s-1.86,o,0],[s+1.86,o,0],[s+1.86,o+2,0],[s-1.86,o+2,0]]);else for(let s of[-1,1]){let n=s*un(o),c=s*un(l);a(n*.5,(o+l)*.5,0,[[0,o,0],[n,o,0],[c,l,0],[0,l,0]])}o=l}let r=new Ot;return r.setAttribute("position",new ye(t,3)),r.setAttribute("panel",new ye(e,4)),r.setIndex(i),r}var jd=`
  uniform vec4 uWay;
  uniform vec4 uTurn;
  uniform vec2 uShear;
  uniform float uStress;
  varying vec4 vMirror;
  varying vec3 vWorld;
  varying vec4 vPanel;
  varying vec3 vRoad;
`,r0=`
  ${jd}
  attribute vec4 panel;
  uniform mat4 textureMatrix;
  mat2 roll(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  void main() {
    vec3 p = position;
    vec2 center = panel.xy-vec2(0.,194.);
    float lead = panel.y-uWay.x;
    float bank = sign(center.x);
    float rise = uTurn.x;
    float drop = uTurn.y;
    float falseStep = step(.1,abs(uWay.y-center.x))*panel.z;
    float crack = falseStep*uTurn.w;
    float unfold = smoothstep(6.,29.,lead)*smoothstep(130.,143.,panel.y)*panel.z*uWay.w;
    // Wrong flights unspool independently, even if the player stops.
    // The true flight only breaks behind the collision front. Its trailing
    // edge bends down as soon as that part of the tread loses support.
    float part = uShear.y-.042*(panel.y-130.);
    float fly = falseStep*smoothstep(0.,2.55,part);
    float wake = max(0.,uShear.x-(p.y+194.))*(1.-falseStep);
    float peel = smoothstep(0.,6.,uShear.x-panel.y-1.)*(1.-falseStep);
    float spin = (5.3*fly+3.6*peel)*uWay.w;
    if (panel.y<130. && uShear.x-panel.y>12.) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float seed = fract(dot(panel.xy,vec2(.431,.147)));
    vPanel = panel;
    vRoad = vec3(p.x,p.y+194.,max(max(unfold,rise),max(drop,crack))+fly+peel+wake);
    p.xy -= center;
    // The centre flight turns end over end. The outer flights uncoil from
    // opposite sides. No tilt or height offset survives beneath the player.
    p.xz = roll(bank*(1.44*unfold+.97*rise)+seed*4.*(drop+crack)+spin*sign(center.x-uWay.y))*p.xz;
    p.yz = roll((1.-abs(bank))*3.14*unfold+(seed-.4)*5.*(drop+crack)+spin)*p.yz;
    p.xy += center;
    p.x += bank*(7.*unfold+8.*sin(3.14159*rise)+4.*crack);
    p.z += (8.+7.*abs(bank))*unfold+50.*rise*rise;
    p.z -= (31.+12.*seed)*drop*drop+(10.+6.*seed)*crack*crack;
    p.x += sign(center.x-uWay.y)*fly*(24.+abs(center.x));
    p.z += uWay.w*(8.+abs(center.x))*sin(3.14159*fly)-28.*fly*fly*fly;
    p.z -= .27*min(wake*wake,16.)+(28.+seed*9.)*peel*peel;
    vMirror = textureMatrix*vec4(p,1.);
    vWorld = (modelMatrix*vec4(p,1.)).xyz;
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,o0=`
  ${jd}
  uniform sampler2D tDiffuse, uCracks;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  const vec3 ice = vec3(.5,.72,1.);
  const vec3 cyan = vec3(.055,1.05,1.);
  const vec3 gold = vec3(1.7,.66,.115);

  // The same engraved rose changes from a locked disc into a current.
  // Its outer edge is the exact limit for catching the double.
  vec3 seal(vec2 p) {
    float r = length(p);
    float a = atan(p.y,p.x);
    float petal = abs(sin(a*4.));
    float cage = abs(r-${Na});
    float bud = abs(r-.36-1.49*petal);
    float spoke = abs(sin(a*8.))*r;
    float open = step(0.,uTurn.z);
    float age = max(0.,uTurn.z);
    float hit = open*exp(-age*3.);
    float lock = exp(-bud*31.)*.58+exp(-spoke*38.)*smoothstep(1.95,2.11,r)*(1.-smoothstep(2.3,2.66,r));
    float rays = exp(-abs(r-2.38-.9*pow(petal,16.))*45.);
    float light = exp(-cage*21.)*1.55+exp(-cage*4.)*.24+lock+rays*.39;
    float ring = abs(r-15.*age);
    float fissure = texture2D(uCracks,p/14.+.5).r*(1.-smoothstep(4.,7.,r));
    vec3 c = mix(ice,gold,open)*(light+.4*fissure);
    c += gold*open*(.75*exp(-r*.92)+exp(-ring*5.)*(1.4+3.*fissure)+hit*(.61+fissure)*exp(-r*.4));
    return c;
  }

  void main() {
    vec3 eye = normalize(cameraPosition-vWorld);
    vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    vec3 ray = reflect(-eye,n);
    vec3 env = textureCube(uSky,ray).rgb;
    vec3 c;
    #ifdef STATIC_MIRROR
      c = env;
    #else
      c = texture2DProj(tDiffuse,vMirror).rgb;
    #endif
    float tilt = max(vPanel.w,smoothstep(.001,.09,vRoad.z));
    float sheen = pow(abs(ray.y),8.);
    float glint = exp(-abs(ray.x*.45+ray.y-.2)*36.);
    c = mix(c*.59,env*.33+ice*(.02+.06*sheen+.44*glint),tilt);
    vec2 p = vRoad.xy;
    float x = abs(p.x);
    vec2 foot = vWorld.xz-uPlayer.xz;
    c = c*(1.-.67*exp(-4.*dot(foot,foot)))+ice*.011;

    // A crescent of hot glass ends exactly at the collision ellipse.
    // A slow fracture wave telegraphs the final twelve seconds of the tape.
    if (p.y<56.) {
      if (p.y>10. && p.y<46.) {
        vec2 center = p.y<27. ? vec2(${$r[0].x},${$r[0].d}) : vec2(${$r[1].x},${$r[1].d});
        vec2 q = (p-center)/vec2(${Yo.x},${Yo.d});
        float r = length(q)-1.;
        if (r<0.) discard;
        float streak = texture2D(uCracks,q*.15+.5).r;
        vec3 heat = vec3(1.48,.126,.042);
        c += heat*((.22+streak)*exp(-r*4.2)+.61*exp(-r*28.));
        c += gold*1.7*exp(-r*91.);
      }
      if (uStress>.0) {
        float crack = texture2D(uCracks,fract(.068*p)).r;
        c += vec3(1.26,.14,.02)*uStress*(.2+crack*2.);
      }
    }
    // Two crests meet at the change of gravity between the original and
    // the replay. The incision travels up both banks, never along an edge.
    float delta = p.y-${Io}.;
    if (abs(delta)<8.) {
      float wing = abs(delta-1.65+.21*x*x);
      float slash = abs(delta+.11*x*x);
      float fire = smoothstep(42.,54.,uWay.x);
      c += mix(cyan,vec3(1.4,.091,.027),fire)*(exp(-wing*21.)+.31*exp(-slash*33.)+.12*exp(-wing*2.));
    }

    if (vPanel.z>.5) {
      vec2 edge = vec2(1.86,1.)-abs(p-vPanel.xy);
      float rim = min(edge.x,edge.y);
      c += ice*(.062*exp(-21.*rim)+.03*exp(-48.*abs(rim-.08)));
      if (vPanel.w>.5) c *= .38;
    }
    // A wave starts on the apron as the echo sounds. The head runs the
    // length of the flight while the afterglow preserves its leading steps.
    if (p.y>124. && p.y<168. && uWay.z<1.8) {
      float lane = p.x-uWay.y;
      float along = p.y-130.+.19*lane*lane;
      float age = uWay.z;
      float pulse = exp(-abs(along-age*41.)*.61);
      float trail = smoothstep(-.16,.0,age-along/41.)*(1.-smoothstep(.61,1.75,age));
      float ripple = (pulse*1.48+.57*trail)*uWay.w+.52*(1.-uWay.w);
      float bank = abs(lane);
      float rake = exp(-abs(bank-1.53)*17.)+exp(-abs(along+1.-1.2*bank)*12.);
      float pool = smoothstep(124.,129.,p.y)*(1.-smoothstep(1.63,1.86,bank));
      c += cyan*pool*ripple*(.28+rake*2.6);
    }
    if (p.y>=168.) c += seal(p-vec2(0.,${No}.));
    if (uShear.x>0. && p.y<168.) {
      float wake = abs(p.y-uShear.x);
      float crack = texture2D(uCracks,(p-vec2(uWay.y,uShear.x))*.18+.5).r;
      c += ice*exp(-wake*3.)*(.43+1.4*crack);
    }
    gl_FragColor = vec4(c,1.);
    ${ge}
  }`,Em=new Set(["rise","record","replay","stairs","seal","launch"]);function Wm(t,e,i,a,r){let o=new Yt;o.name="Morrow | Suspended mirror",t.add(o);let l={value:0},s={uWay:{value:new Bt},uTurn:{value:new Bt},uShear:{value:new Sa},uStress:{value:0},uPlayer:i.uPlayer,uCracks:a.floor.material.uniforms.uCracks,uSky:{value:r}},n=new Ae(jm(),new Le({vertexShader:r0,fragmentShader:o0,defines:{STATIC_MIRROR:1},uniforms:{...s,textureMatrix:{value:new St}}}));n.rotation.x=-Math.PI/2,n.position.y=Ke,o.add(n);let c={vertexShader:r0,fragmentShader:o0,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new St}}},u=dc(n,{shader:c,uniforms:s,clock:l,rate:1,width:1152,height:1152,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));u.material.side=$e,u.renderOrder=-2;let d=Dm(o,s.uCracks),p,f=(h,m)=>{if(o.visible=h?.tier==="nightmare"&&Em.has(h.beat)&&(h.beat!=="rise"||h.t>3)&&(h.beat!=="launch"||h.t<1.6),(!o.visible||h.front<0)&&(p=void 0),!o.visible)return;h.front>0&&h.stage!=="miss"&&!h.air&&(p??=h.clock),s.uShear.value.set(h.front,p==null?-1:h.clock-p),l.value++;let v=h.beat==="rise"?1-W(h.t,3,5):0,g=h.beat==="launch"?W(h.t,0,1.6):0,x=h.stage==="miss"&&h.beat==="stairs"&&h.d>=129?W(h.retry,0,.6):0;s.uStress.value=h.stress,s.uWay.value.set(h.d,h.lane,h.pulse,+!m),s.uTurn.value.set(v,g,h.open?h.openAge:-1,x),d(h,m,g)};return f.dispose=()=>{o.removeFromParent(),o.traverse(h=>{h.isReflector&&h.dispose?.(),h.geometry?.dispose?.(),h.material?.dispose?.()})},f}function hn(t){let e=vt(190207),i=[],a=[],r=[],o=[];function l(n,c,u,d=0){let p=(n[0]+c[0]+u[0])/3,f=(n[1]+c[1]+u[1])/3,h=(n[2]+c[2]+u[2])/3,m=e();for(let v of[n,c,u])i.push(...v),a.push(p,f,h,m),o.push(d);r.push(1,0,0,1,0,0)}t(l,e);let s=new Ot;return s.setAttribute("position",new ye(i,3)),s.setAttribute("center",new ye(a,4)),s.setAttribute("edge",new ye(r,2)),s.setAttribute("tag",new ye(o,1)),s}function Bm(t,e){let i=Array.from({length:48},(r,o)=>(o+e()*.47)*Math.PI*2/48),a;for(let r of[.084,.19,.37,.54,.66,.79,.91,1]){let o=i.map(l=>{let s=l+.044*(e()-.5),n=Ze*(r===1?1:r+(e()-.5)*.084);return[n*Math.cos(s),n*Math.sin(s),0]});for(let l=0;l<48;++l){let s=(l+1)%48;a?(t(a[l],o[l],o[s]),t(a[l],o[s],a[s])):t([0,0,0],o[l],o[s])}a=o}}function Om(t,e){for(let[a,r,o,l,s]of[[-5.9,1.5,-2,1.62,.97],[5.1,.18,1.75,1.37,1.04],[2.9,3,-5.1,1.29,.9],[-2,0,-.8,3.28,1.12]]){let n=Array.from({length:11},(c,u)=>{let d=(u+e()*.37)*Math.PI*2/11;return[a+Math.cos(d)*l*(.86+e()*.3),r+Ke,o+Math.sin(d)*s]});for(let c=0;c<11;c++){let u=n[c],d=n[(c+1)%11];t([a,r+Ke,o],u,d,1),t(u,d,[a-l*.32,r-.74,o+.37],2)}}let i=[[-.82,1],[-.11,.1],[.68,.63],[.64,.98],[.49,2.12],[-.28,2.54],[-.55,1.724]].map(([a,r])=>[a,r,-1.85]);for(let a=0;a<i.length;a++)t([0,1.38,-1.85],i[a],i[(a+1)%i.length],3);for(let a=0;a<580;a++){let r=e()*Math.PI*2,o=4.3+e()**2*11,l=Math.cos(r)*o,s=1+Math.sin(r)*o,n=e()*16-8,c=.014+.86*e()**8,u=c*(.14+.54*e());t([l-u,s,n],[l+.67*u,s-.52*c,n-.36*c],[l+u,s+c,n+u],4)}}var Ed=`
  varying vec3 vWorld, vEdge;
  varying vec4 vCut;
  uniform samplerCube uSky;
  uniform float uTime, uMotion;
  const vec3 silver = vec3(.45,.72,1.);
  const vec3 gold = vec3(1.53,.72,.24);
  const vec3 pearl = vec3(1.,.91,.76);
`,Wd=`
  ${Ed}
  attribute vec4 center;
  attribute vec2 edge;
  attribute float tag;
  mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  void project(vec3 p) {
    vWorld = (modelMatrix*vec4(p,1.)).xyz;
    vEdge = vec3(edge,1.-edge.x-edge.y);
    vCut = vec4(position.xy,center.w,tag);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }
`,Bd=`
  ${Ed}
  float seam() {
    vec3 w = vEdge/max(fwidth(vEdge),vec3(.0001));
    return 1.-smoothstep(.07,1.13,min(w.x,min(w.y,w.z)));
  }
  vec3 glaze() {
    vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    vec3 ray = reflect(normalize(vWorld-cameraPosition),n);
    float sun = max(0.,dot(ray,normalize(vec3(-.26,.4,-1.))));
    float horizon = exp(-18.*abs(ray.y-.2*ray.x));
    return silver*(.012+.039*vCut.z+.17*horizon)+.77*textureCube(uSky,ray).rgb
      +gold*pow(sun,37.)+pearl*pow(abs(ray.y),32.);
  }
`,l0=`
  ${Wd}
  uniform bool uFloor;
  void main() {
    float seed = center.w, r = length(center.xy);
    vec3 p = position-center.xyz;
    vec3 c = center.xyz;
    if (uFloor) {
      float t = max(0.,uTime-.72-.008*r);
      float blast = t*(.5+.74*seed)*uMotion;
      p.xz = spin(blast*8.*(seed-.54))*p.xz;
      p.yz = spin(blast*3.8*sin(53.*seed))*p.yz;
      c.xy *= 1.+blast*.97;
      c.z -= t*t*(22.+seed*17.) - blast*(seed-.53)*9.;
    } else {
      // Negative time assembles the window as the player rises. At the
      // instant of contact each plate departs on its own radial bearing.
      bool pane = tag>2.5 && tag<3.5;
      float release = max(0.,uTime-${hr}-(pane ? .0 : .034*r));
      float burst = (max(0.,.77-uTime)*.56 + release*1.8)*uMotion;
      float loose = smoothstep(9.8,12.65,r)+1.-smoothstep(6.,8.5,r);
      float split = loose*(.28+.72*seed)+burst;
      if (tag>.5) {
        split = burst+step(3.5,tag);
        if (pane) {
          float side = sign(c.y-1.38+.625*c.x);
          c.xy += vec2(.53,.85)*side*release*(2.2+seed)*uMotion;
        }
        c.y += (release*release*18.-pow(max(0.,-uTime),2.)*8.)*uMotion;
      } else {
        c.xy *= 1.+.14*split+.51*burst*burst;
        c.z += split*(seed-.54)*3.7;
      }
      p *= 1.-min(.57,split*.19);
      p.xz = spin(split*(seed-.46)*4.)*p.xz;
      p.yz = spin(split*sin(431.*seed)*1.74)*p.yz;
    }
    project(p+c);
  }
`,s0=`
  ${Bd}
  uniform bool uFloor;
  void main() {
    vec2 p = vCut.xy;
    float r = length(p), seed = vCut.z, kind = vCut.w;
    float crack = seam();
    vec3 c = glaze();
    float alpha;
    float flash = 0.;
    if (uFloor) {
      float front = 21.*uTime-r;
      float open = smoothstep(.68,.75,uTime);
      flash = exp(-1.7*abs(front))+exp(-10.*abs(uTime-.73));
      c *= open;
      c += mix(silver,gold,step(.78,seed))*crack*(.41+seed+.91*flash);
      alpha = smoothstep(-.18,.13,front)*(1.-smoothstep(1.48,2.45,uTime));
      alpha *= mix(crack,1.,open);
    } else {
      float shock = uTime-${hr};
      float wave = abs(27.*shock-r);
      float scatter = 1.-smoothstep(5.93,6.49,uTime);
      float arrive = smoothstep(-1.87,-.12,uTime);
      flash = exp(-1.8*wave);
      if (kind<.5) {
        // A broken rose with double gold lancets and tear-shaped openings.
        // Inside the leading, the player sees the actual inverted vault.
        float a = atan(p.x,p.y);
        float q = abs(fract(.5+a*2.546479)-.5)*.392699;
        vec2 v = vec2(sin(q),cos(q))*r;
        float petal = length(vec2(v.x+2.4,v.y-8.47))-3.64;
        float heart = length(vec2(abs(v.x-.61)+1.36,v.y-8.48))-1.87;
        float ring = min(abs(r-7.31),abs(r-10.74));
        float stone = min(abs(petal),abs(heart));
        float aa = max(.017,min(.27,fwidth(r)));
        float tracery = 1.-smoothstep(.014,.026+aa,min(ring,stone));
        float gem = abs(v.x)+.52*abs(v.y-10.16);
        float lead = smoothstep(6.9,7.4,r)*(1.-smoothstep(10.68,10.83,r));
        c += gold*(lead*tracery*.63+exp(-gem*7.)*2.);
        c += silver*(.28*exp(-2.6*ring)+1.4*exp(-74.*abs(r-10.99)));
        float mullion = lead*(.4+.51*smoothstep(.21,.59,stone));
        float illumination = mix(.12,.87,smoothstep(6.7,8.6,r));
        c += crack*mix(silver,gold,step(.73,seed))*illumination*(.11+.56*seed);
        alpha = arrive*scatter*min(.96,.045+.4*seed*seed*illumination+crack*.56+mullion+.8*tracery*lead+flash);
      } else {
        float shine = .16+1.32*seed*seed;
        if (kind>2.5 && kind<3.5) {
          vec2 hit = p-vec2(0.,1.38);
          float ripple = length(hit);
          flash = exp(-abs(14.*shock-ripple)*3.);
          // Trace the edge through the impact, then carry its afterglow
          // on the two broken lips as the actual shards move apart.
          float age = shock-hit.x*.03;
          float across = abs(hit.y+.625*hit.x);
          float trail = smoothstep(-.008,.0,age)*(1.-smoothstep(.015,.24,age));
          float line = trail*(exp(-across*118.)+.24*exp(-across*12.));
          float opened = smoothstep(-.02,.04,shock);
          c += (gold*exp(-ripple*4.)*(.22+5.*flash)+mix(silver,pearl,.66)*line*5.)*uMotion;
          shine *= .16+.84*opened;
          alpha = arrive*scatter*min(1.,.17+.54*crack*opened+line*uMotion);
        } else {
          alpha = arrive*scatter*.89;
        }
        c += mix(silver,gold,step(.69,seed))*crack*shine;
      }
    }
    c += pearl*flash*(.22+crack*2.)*uMotion;
    gl_FragColor=vec4(c,alpha);
    ${ge}
  }
`;function n0(t){return hn((e,i)=>{let a=t?6:13;for(let r of t?[-4,0,4]:[-1,1]){let o;for(let l=0;l<=6;l++){let s=[];for(let n=0;n<=a;n++){let c=(n+(n&&n<a?.7*(i()-.5):0))/a,u=(l+(l&&l<6?.61*(i()-.5):0))/6,d=t?c*2-1:c*18,p=(2*u-1)*(t?3:4.6);s.push([d,p,0]),!(!o||!n)&&(e(o[n-1],s[n-1],s[n],r),e(o[n-1],o[n],s[n],r))}o=s}}})}var qm=`
  ${Wd}
  uniform vec2 uOpening;
  uniform bool uLens;
  void main() {
    float seed = center.w;
    float away = max(0.,uTime)*uMotion;
    float loose = uLens ? 0. : smoothstep(.24,8.,center.x);
    float split = loose*(.15+.65*seed)+away*4.;
    vec3 p = position-center.xyz;
    p.xz = spin(split*(seed-.52)*3.7)*p.xz;
    p.yz = spin(split*sin(seed*73.)*1.54)*p.yz;
    p *= 1.-min(.62,.21*split);
    p += center.xyz;
    p.z += split*(seed-.5)*4.;
    if (uLens) p.x = p.x*uOpening.y+tag+away*tag;
    else p.x = (p.x+uOpening.y+away*6.)*tag+uOpening.x;
    project(p);
  }
`,$m=`
  ${Bd}
  uniform vec2 uOpening;
  uniform bool uLens;
  void main() {
    vec2 p = vCut.xy;
    float seed = vCut.z, tag = vCut.w;
    vec3 fire = vec3(1.94,.148,.048);
    vec3 clear = vec3(.056,1.9,1.89);
    float crack = seam();
    float after = max(0.,uTime);
    float alpha = smoothstep(-3.58,-2.95,uTime)*(1.-smoothstep(.03,.38,after));
    float wave = fract(1.12*uTime*uMotion+.39);
    vec3 c = glaze();
    if (uLens) {
      bool safe = abs(tag-uOpening.x)<.01;
      float r = length(p*vec2(1.,.367));
      float border = max(r-.105,abs(p.x));
      float aa = clamp(fwidth(r),.005,.091);
      alpha *= 1.-smoothstep(1.,1.+aa,border);
      vec3 tint = safe ? clear : fire;
      float rim = exp(-22.*abs(border-.96));
      float lip = exp(-71.*abs(border-.866));
      float pupil = abs(r-.35);
      float line = abs(abs(p.y)*.42-abs(p.x));
      float trace = safe ? pupil : line;
      c += tint*(.075+rim+lip*.45+exp(-17.*trace)*.61);
      if (safe) {
        // Same spreading, unbroken rings as the answering step.
        float ripple = abs(r-wave);
        c += clear*exp(-12.*ripple)*(.42+.86*(1.-wave));
        c += pearl*(1.-smoothstep(.0,.023+aa,ripple))*.92;
        c += clear*exp(-2.7*r)*.52;
      } else {
        c += fire*crack*(.28+.55*seed);
        c *= .76;
      }
    } else {
      float edge = exp(-3.1*p.x);
      float blade = abs(p.y)-.52*p.x;
      float rim = exp(-10.*abs(blade));
      c += fire*(edge+crack*(.24+.58*seed)+.15*rim+.072);
      c += gold*exp(-16.*p.x)*1.2;
      c += pearl*crack*edge;
      alpha *= 1.-smoothstep(3.1,4.6,abs(p.y));
    }
    c += pearl*exp(-abs(uTime)*18.)*(.13+.8*crack)*uMotion;
    gl_FragColor = vec4(c,alpha);
    ${ge}
  }
`;function Gm(t,e){let i={value:1};function a(c,u,d,p,f){let h=new Le({vertexShader:d,fragmentShader:p,uniforms:{uSky:{value:e},uMotion:i,uTime:{value:0},...f},side:$e,transparent:!0,depthWrite:!1,forceSinglePass:!0}),m=new Ae(u,h);return m.name="Morrow | "+c,m.visible=m.frustumCulled=!1,t.add(m),m}let r=a("Broken oculus",hn(Bm),l0,s0,{uFloor:{value:!1}}),o=a("Suspended fragments",hn(Om),l0,s0,{uFloor:{value:!1}}),l=n0(!1),s=[l,l,n0(!0)].map((c,u)=>{let d=a("Falling glass "+(u+1),c,qm,$m,{uLens:{value:u===2},uOpening:{value:new Sa}});return d.rotation.x=-Math.PI/2,d}),n=(c,u)=>{let d=c?.tier==="nightmare"?c.beat:null,p=d==="rise"&&c.t<2.5,f=d==="suspend"||d==="launch"&&c.t>2;if(i.value=u?0:1,r.visible=f||p,o.visible=f,r.visible){let h=d==="launch"?c.t-4:c.t;r.material.uniforms.uTime.value=h,r.material.uniforms.uFloor.value=p,o.material.uniforms.uTime.value=h,p?(r.position.set(0,Ke+.006,0),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(1)):(r.position.set(0,1,-7.5),r.rotation.set(0,0,.071),r.scale.setScalar(.87))}for(let h=0;h<s.length;h++){let m=s[h],v=d==="return"&&c.gates[h],g=v?c.t-v.at:-4;if(m.visible=g>-3.58&&g<.38,!m.visible)continue;let{uniforms:x}=m.material;x.uTime.value=g,x.uOpening.value.set(v.x,v.radius);let w=g*9.6;m.position.set(0,w,6.1+.51*w)}};return n.dispose=()=>{let c=new Set;for(let u of[r,o,...s])u.removeFromParent(),c.add(u.geometry),u.material.dispose();for(let u of c)u.dispose()},n}var{pitch:Is,distance:c0}=Vn(),Nm=1.38;function Od(t){let{beat:e,t:i}=t;return e==="suspend"?W(i,5.58,6.5):e==="return"?1-W(i,10.55,12.46):0}function Ym(t,e,i,a=Is){let{beat:r,t:o,d:l}=e,s=r==="rise"?W(o,.64,2.4)*(1-W(o,3.4,5)):0,n=r==="record"||r==="replay"||r==="stairs"||r==="seal",c=r==="record"?W(l,0,9)*(1-W(l,40,51)):0,u=n?W(l,43,55)*(1-W(l,108,117)):0,d=n?W(l,104,117)*(1-W(l,129,144)):0,p=n?W(l,155,174):0,f=r==="launch"?W(o,0,3.5):r==="suspend"?1:0,h=Od(e),m=r==="arrival"?1:r==="rise"?1-W(o,.48,1.28):r==="land"?W(o,0,.42)*(1-W(o,.62,2.21)):0,v=r==="launch"?1-W(o,0,1.61):0,g=r==="suspend"?W(o,.55,5.48)*(1-W(o,5.64,6.5)):0,x=Is+.23*c+.16*u+.27*d+.36*(p+v),w=c0+1.25*c+2.65*u+2.36*d+3.65*(p+v)+(i?1.8:4.5)*f;t.yaw+=i?.18*f*(1-h):.48*g,i||(x+=.1*m-.17*s-.086*Math.sin(Math.PI*f),t.yaw+=.2*m+.29*s-.2*Math.sin(Math.PI*f),w+=2.2*s-.82*m-5.6*g);let y=x+(a-Is);x=y+(1.085-y)*h,w+=(9.8-w)*h,t.distance=Math.max(2.25,w+(t.distance-c0)),t.pitch=la(x+(t.pitch-a),-.45,Nm)}function Um(t,e,i,a,r,o){let l=Wm(t,e,i,a,r),s=Gm(t,r),n=(c,u)=>{if(l(c,u),s(c,u),!c)return;let{beat:d,t:p,d:f,player:h,drop:m}=c,v=d==="arrival"||d==="rise"&&p<.72,g=d==="return"||d==="land",x=v||d==="land",w=d==="rise"?W(p,.72,4.72):v?0:g?1-W(m,106,135):1,y=d==="rise"?W(p,.65,1.83):v?0:g?1-W(m,94,134):1,k=d==="launch"?W(p,0,4):d==="suspend"||g?1:0,b=d==="suspend"||g?Math.PI:1.25*W(f,41,54)-1.25*W(f,55,86)+Math.PI*W(f,116,155),M=v||d==="rise"?100*w:100+135*k,P=u?0:(Math.PI+b+2.18*Math.sin(k*Math.PI))*w,z=Math.cos(P),S=Math.sin(P);if(i.uRoll.value.set(z,-S,0,S,z,0,0,0,1),i.uTransit.value.set(y,0,0,c.landed),y){let L=i.uSource.value,C=7-5.25*k;L.set(L.x*(1-y)-C*S*y,L.y*(1-y)+C*z*y,L.z*(1-y)+(h.z-43)*y)}return d==="suspend"&&(i.uTime.value=u?0:c.clock-p),o.update({x:0,z:h.z,twist:P,light:y,phase:.53*W(f,50,56)*(1-W(f,97,119)),time:i.uTime.value,reduced:u,drop:u?0:m-M}),a.steps.pursuit.value=v||g?0:2,a.floor.visible=x||g&&m>4,a.floor.position.y=a.backing.position.y=Ke+(g?m-135:0),x};return n.dispose=()=>{l.dispose?.(),s.dispose?.()},n}var{pitch:u0}=Vn(),Hm=-.24,d0=1.09,p0=1.38;function Zm(t){let{tier:e,stage:i,beat:a,drop:r,launch:o,t:l}=t;return e==="nightmare"?a==="launch"?-135*W(l,0,1.6):a==="suspend"?-135:a==="return"?r-135:0:i==="launch"?-135*W(o,.52,1):i==="fall"||i==="miss"&&r>0?r-135:0}function Xm(t,e,i,a,r){let{player:o,drop:l,d:s,clock:n,landed:c}=e,u=e.tier==="hard",d=e.tier==="nightmare";if(i?.directing){let M=e.openingLens??={yaw:0,pitch:u0,distance:t.look.distance};Object.assign(t.look,M)}let p=!d&&u?W(l,0,13)*(1-W(l,52,73)):0,f=d?Od(e):(e.launch?W(e.launch,.52,1):W(l,0,15))*(1-W(l,114,135));f>0?e.divePitch??=t.look.pitch:e.divePitch=null;let h=e.divePitch??u0,m=((d?1.085:1.14-.67*p)-h)*f,v=Hm-m,g=d0+(p0-d0)*f-m;Df(t.look,v,g),t.look.pitch=la(t.look.pitch,v,g);let{pitch:x,distance:w,yaw:y}=t.look;if(d)Ym(t.look,e,r,h);else{let M=Math.sin(Math.PI*e.launch),P=u?W(s,-20,-8)*(1-W(s,5,12)):W(s,72,84)*(1-W(s,103,111)),z=u?0:W(s,15,23)*(1-W(s,33,41)),S=u?W(s,-67,-55)*(1-W(s,-38,-24)):W(s,40,49)*(1-W(s,52,59)),L=W(c,0,.34)*(1-W(c,1.27,2.25));if(t.look.pitch+=m+.26*P,u&&e.route==="towers"&&(t.look.pitch+=.19*W(s,10,19)*(1-W(s,63,75))),!r){if(t.look.pitch+=.19*z-.18*S+.24*L-.14*M+.34*W(e.retry,0,.74)*(1-f),t.look.yaw-=.31*M,u){let C=W(s,85,96)*(1-W(s,97,110));t.look.yaw+=.41*C+.19*p*Math.sin(l*.086),t.look.pitch+=.07*C}t.look.distance=Math.max(2.25,w+1.6*f+1.46*S+.92*p-1.86*L+3.1*M)}t.look.pitch=la(t.look.pitch,-.45,p0)}let k=e.retry?{...o,y:Math.max(-.3,o.y)}:o,b=Zm(e);xm(t,e,i,a)||t.follow({hero:k,boss:k,events:[],lock:null,visualTime:n,floor:b},a),t.look.yaw=y,t.look.pitch=x,t.look.distance=w}function Km(t){if(t.stage==="miss")return"";let e=t.tier==="hard"?0:lt.from;if(t.tier!=="nightmare"&&t.stage==="run"&&t.d>=e-11&&t.d<e&&Math.abs(t.player.x)<lt.inner)return t.tier==="hard"?"◀ Towers     Mirrors ▶":"◀     ▶";if(t.beat==="seal"&&t.stage==="run"){if(!t.open&&!t.bait)return"Step onto the seal, then evade";if(t.open&&t.action!=="jump")return"Return to the seal and leap"}return""}function Vm({tier:t,primary:e,rig:i,audio:a,cue:r}){let o=rm(),l=ym(a,!1),s=i.arenaLimit,n,c;function u(p,f=!1){o.reset(),c=0,n=em(t,void 0,r,e,p,{autoRetry:!1}),l.reset(!f&&t!=="easy"),f&&n.startChase(),i.arenaLimit=212-(t==="hard"?-68:0),rn(i.look)}function d(p,f){let h=n;if(c+=p*1e3,l.step(h,p,o.read(f,h),c,!0,i.reduced),!h.done)return;l.reset(!1),i.arenaLimit=s,rn(i.look),n=null;let m=h.approach?.route==="nightmare"?"return":h.approach?"pursuit":"arena";return{start:h.player,approach:h.approach,stage:m}}return{reset:u,step:d,get journey(){return n},get opening(){return l.frame},follow(p){Xm(i,n,l.frame,p,i.reduced)},silence:l.silence}}var go=`
  uniform float time, reveal, gate, collapse, shock, stillness, arrival;
  varying vec2 p;
  varying vec3 pane;
`,Jm=go+`
  attribute vec4 seat;
  void main() {
    p = position.xy;
    float col = seat.x, tier = seat.y;
    float u = smoothstep(.13*abs(col)+.08*tier, .71+.08*tier, reveal);
    float tilt = (1.-u)*1.42 + collapse*1.53;
    float a = col * 1.68;
    float radius = 8.6 + tier*3.;
    float h = 2.95 + 1.65*cos(a*2.) + tier*.31;
    vec3 v = vec3(p.x*.43*cos(tilt),p.y*h,p.x*.43*sin(tilt));
    v.y += h + tier*2.9 - .32 - (1.-u)*1.6*stillness;
    v.z -= radius;
    v.xz = mat2(cos(a),sin(a),-sin(a),cos(a))*v.xz;
    v.z += .8;
    v.x *= 1. - .98*collapse*stillness;
    v.y += collapse * (3.+seat.z*6.)*stillness;
    pane = vec3(col,seat.z,u*(1.-collapse));
    gl_Position = projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,fc=`
  vec3 cold = vec3(.18,.53,1.);
  vec3 gold = vec3(1.,.56,.21);
  float line(float d, float w) {
    return 1. - smoothstep(w,w + max(.0001,fwidth(d)),abs(d));
  }
`,Qm=go+fc+`
  void main() {
    vec2 q = abs(p);
    float d = min(1.-q.x, (1.-q.y)*7. - q.x*.9);
    if (d<0. || pane.z<.001) discard;
    float ray = p.x*.43 - p.y*1.41 + pane.x*2.8;
    float blaze = exp(-abs(ray+2.8-5.6*reveal)*4.);
    float sky = pow(max(.0,.55-.41*p.y),3.);
    float slit = pow(max(0.,sin(ray*4.+pane.y*5.)),16.);
    float gleam = abs(sin(17.*pane.x+2.*pane.y+time*.26));
    vec3 mirror = cold*(.007+sky*(.026+.13*pow(gleam,9.))+slit*.022+blaze*.24);
    float arc = abs(length(vec2(p.x*.37+pane.x*3.2,p.y*2.6+.61))-1.36);
    mirror += gold*(.5*line(arc,.006)+.06*exp(-arc*12.))*gleam;
    mirror += cold*(.07*exp(-abs(p.y-.15)*12.))*pane.y;
    mirror += gold*(line(d,.012)*.68 + line(d-.096,.006)*.3 + blaze*.23);
    mirror += cold*line(d,.006)*.58;
    mirror += gold*pow(max(0.,1.-abs(ray-.38)),20.)*.09;
    gl_FragColor=vec4(mirror,pane.z);
    ${ge}
  }`,ev=go+fc+`
  float hash(vec2 s) {
    vec3 k = fract(s.xyx*vec3(.1031,.1030,.0973));
    k += dot(k,k.yzx+33.33);
    return fract((k.x+k.y)*k.z);
  }
  void main() {
    vec2 v=p*6.;
    float w = mix(1.,.008,collapse);
    vec2 q=vec2(v.x/w,v.y);
    float a=atan(q.y,q.x), r=length(q);
    float radius = 1.49+.37*gate;
    float d=r-radius;
    float f = time*.14*stillness;
    float t = a*36. + f;
    float blade = pow(max(0.,cos(8.*a)),120.);
    float laces = pow(abs(cos(t+1.3*sin(7.*a))),14.);
    float crown = max(.0,.5+.28*sin(t)+.22*sin(47.*a-f*2.));
    float wake=.26+.74*reveal;
    vec3 col = cold*.11*exp(-abs(d)*2.8)*(.4+crown);
    col += gold*(1.*exp(-abs(d)*14.)+3.*exp(-abs(d)*95.))*(.28+crown);
    col += vec3(2.5,2.1,1.84)*line(d,.006);
    col += gold*(line(d-.18,.003)*.78+line(d-.25,.006)*.54+
      line(d-.64,.002)*.58+line(d-.72,.004)*.26);
    col += gold*line(d-.42,.072)*(.34*laces+.1*blade);
    col += gold*line(d-.45,.4)*blade*1.1;
    col += cold*line(d-.33-.22*cos(a*8.+f),.004)*.68;
    col += cold*exp(-abs(d)*1.54)*smoothstep(.0,.42,d)*pow(crown,9.)*.48;
    col *= wake;
    col += cold*(.001+.44*gate)*exp(-r*r*.64);
    col += gold*gate*exp(-abs(q.x)*23.)*max(0.,1.-abs(q.y)*.37)*4.;
    col += vec3(.6,.84,1.)*gate*exp(-abs(q.x)*3.-abs(q.y)*.65)*3.2;
    vec2 tile=(v+vec2(f*.08,f*.36))*14.;
    float birth=hash(floor(tile));
    float star=1.-smoothstep(.0,.14,length(fract(tile)-.5));
    col += vec3(.44,.67,.92)*star*step(.94,birth)*birth;
    col *= (1.-smoothstep(4.,6.,length(v)))*(1.-smoothstep(.95,1.,collapse));
    col += gold*shock*(2.*exp(-abs(v.y)*23.-abs(v.x)*.6)+exp(-length(v)*1.7));
    gl_FragColor=vec4(col*arrival,1.);
    ${ge}
  }`,tv=go+`
  attribute vec4 seed;
  void main() {
    p=position.xy;
    float a=seed.x + stillness*(time*.085+collapse*1.4);
    float d=(1.45+seed.y*5.2)*(1.-collapse*stillness);
    vec3 v=vec3(cos(a)*d, .08+seed.z*4.6, -1.+sin(a)*d);
    v.y += stillness*(sin(seed.w*31.+time)*.1+collapse*seed.w*2.);
    float yaw=seed.z*22.+time*.53*stillness;
    float size=.008+.11*pow(seed.w,6.);
    vec2 b=position.xy*vec2(.43,1.7)*size;
    v.xy+=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*b;
    v.x*=1.-collapse;
    // Keep foreground glass outside the lens as the boom travels backwards.
    float range = length((modelViewMatrix*vec4(v,1.)).xyz);
    if (range<1.12) v.y=-100.;
    pane=vec3(seed.w,cos(yaw*2.),1.-collapse);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,av=go+fc+`
  void main() {
    float edge = 1.-abs(p.x)-abs(p.y);
    if(edge < 0.) discard;
    float glint=pow(abs(pane.y),19.);
    vec3 col=mix(cold,gold,step(.57,pane.x))*(.24+glint*3.+line(edge,.08)*.42);
    gl_FragColor=vec4(col,arrival*pane.z*(.21+.54*glint));
    ${ge}
  }`;function iv(t){let e=new Yt,i={};for(let d of["time","reveal","gate","collapse","shock","stillness","arrival"])i[d]={value:0};function a(d,p,f=xa,h,m){let v=new _t,g=new zr(2,2);v.setAttribute("position",g.attributes.position),v.setIndex(g.index),h&&v.setAttribute(h,new ot(new Float32Array(m),4)),v.instanceCount=m?m.length/4:1;let x=new Le({vertexShader:d,fragmentShader:p,uniforms:i,side:$e,transparent:!0,depthWrite:!1,blending:f,forceSinglePass:!0}),w=new Ae(v,x);return w.frustumCulled=!1,e.add(w),w}let r=vt(513),o=[];for(let d=0;d<3;d++){let p=16+d*5;for(let f=-p;f<=p;f++)Math.abs(f/p)>.17&&o.push(f/p,d,r(),0)}let l=Array.from({length:380},()=>[r()*Math.PI*2,r(),r(),r()]).flat(),s=a(Jm,Qm,$l,"seat",o),n=a(go+`
    void main(){
      p=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*6.,1.);
    }`,ev);n.position.set(0,2.08,-Yi),n.scale.setScalar(1.32),n.renderOrder=3;let c=a(tv,av,$l,"seed",l);c.renderOrder=4;let u=new eh(16761226,0,6);return u.position.set(0,2.16,.9-Yi),e.add(u),e.visible=!1,t.add(e),{update(d){if(e.visible=!!d&&!d.done,!e.visible)return;let{time:p,timing:f,base:h,x:m,z:v,exitYaw:g,reduced:x}=d;e.position.set(m,0,v),e.rotation.y=g,i.time.value=p,i.stillness.value=x?0:1;let w=W(p,4.5,11.2);i.arrival.value=w;let y=W(p,f.open-.18,f.open+2.85),k=W(p,f.turnAt-.88,f.cross+.22),b=W(p,f.cross+.44,f.seal+.06);i.reveal.value=y,i.gate.value=k,i.collapse.value=b,i.shock.value=W(p,f.seal-.09,f.seal+.04)*(1-W(p,f.seal+.04,f.seal+.83))*(x?.12:1),s.visible=y>0&&b<1,c.visible=b<1,u.intensity=w*(1-b)*(2.3+3.1*k+Math.sin(h*1.1)*.22)},dispose(){e.removeFromParent();for(let d of[n,s,c])d.geometry.dispose(),d.material.dispose();u.dispose()}}}var rv=[[0,1.96,"Heh..."],[2.1,4.87,"I showed you a thousand ways to die."],[4.92,8.03,"And you... found a way to stand."],[8.45,10.61,"Remember what that cost you."],[11.82,13.83,"Your first trial is over."],[13.97,15.93,"Come back to me when you're ready."],[16,17.41,"Next time..."],[17.42,20.95,"every mirror in this hall will bear witness."]];function ov(t){return rv.find(([e,i])=>t>=e&&t<i)?.[2]??""}var eo=t=>Math.atan2(Math.sin(t),Math.cos(t)),zo=(t,e,i)=>t+(e-t)*i;function lv(t,e,i){let a=Math.hypot(t,e),r=11.7;if(a+Yi<=r)return i;let o=Math.atan2(t,e),l=Math.acos(la((a*a+Yi*Yi-r*r)/(2*a*Yi),-1,1));return o+la(eo(i-o),-l,l)}function sv(t,e,i,a){let{x:r,z:o,yaw:l}=t,{scale:s,voiceAt:n,turnAt:c,walkAt:u,cross:d,seal:p,end:f}=e,h=(i-n)/s,m=lv(r,o,l),v=W(i,c,u),g=Math.max(0,i-u),x=Math.min(Yi+.45,g*Qr),w=1-W(i,d-.52,d+.25),y=W(i,p+.65,f-.28),k=W(i,1.25,9.65)*(1-y),b=.97*W(i,2.4,12.7)*(1-W(i,p+.26,f-.35)),M=W(i,.22,2.28)*(1-W(i,f-2,f));return{x:r,z:o,yaw:l,exitYaw:m,timing:e,time:i,base:h,reduced:a,done:i>=f,turn:v,stride:g,distance:x,opacity:w,focus:k,shade:b,matte:M}}function qd(t,e,i=1){let{boss:a,hero:r}=e,{x:o,z:l,yaw:s,exitYaw:n,turn:c,distance:u,opacity:d,time:p,timing:f,focus:h}=t,m=eo(n-s);r.opacity=1-W(h,.48,.83),a.opacity=d,a.x=o-Math.sin(n)*u,a.z=l-Math.cos(n)*u,a.displayYaw=s+(Math.abs(m)<.001?i*Math.PI:eo(m+Math.PI))*c,a.footwork=null,c>0&&(a.clip="walk_combat_loop_f_0",a.loop=!0,a.time=Math.max(0,p-f.turnAt))}function nv(t,e,i,a,r,o){let{hero:l}=e,{x:s,z:n,yaw:c,exitYaw:u,base:d,reduced:p,time:f,timing:h,focus:m}=t,{look:v}=i,g={...v},x=W(d,11.25,18.15),w=eo(-c-v.yaw)<0?-1:1;t.side=w;let y=eo(u-c),k=c+y*x+w*(p?.22:.74-.38*W(d,0,9.5)-.36*x),b=p?0:W(f,h.walkAt-.35,h.cross+1.12),M=b*4.28,P=p?.02:-.12+.105*x+.065*b,z=p?5.6:2.75-1.23*W(d,0,9.75)+4.1*x-1.62*b;r.x=zo(l.x,s-Math.sin(u)*M,m),r.z=zo(l.z,n-Math.cos(u)*M,m),r.y=zo(l.y,.34-.51*x+.19*b,m),a.hero=r,a.charging=!1,a.lock=null,v.yaw+=eo(-k-v.yaw)*m,v.pitch=zo(v.pitch,P,m),v.distance=zo(v.distance,z,m),i.follow(a,o),Object.assign(v,g),qd(t,e,w)}function cv(t,e){let i,a,r,o=0,l,s,n=!1,c,u,d;function p(){if(d=u=void 0,e.samples)for(let v of Cd)e.samples.delete(v);e.clips?.delete("morrow_seal")}function f(){l?.(),l=c=void 0}function h(){f(),n=!1,o=0,a=r=s=void 0,i?.update(null)}function m(v,g,x,w,y){if(v.combat.rules.tier!=="easy"||(x&&e.audible&&!y&&!u&&!d&&!r?.done&&(u=nm(e).then(b=>{b&&(b.voice||b.music||b.combined)?d=b:u=void 0},()=>{u=void 0})),v.result!=="胜利"))return;a||(s=y,a=sm(s?.duration),i??=iv(t)),x&&c!=null&&(o+=Math.max(0,g-c)*.001),c=x?g:void 0,n&&(o=a.end);let k=r?.side??1;return r=sv(v.foe,a,o,w),r.side=k,qd(r,v,k),r.done||!x||!e.audible?(l?.(),l=void 0,r.done&&p()):!l&&(s||d)&&(l=pm(e,o,a,s?{voice:s}:d)),i.update(r),r}return{update:m,silence:f,reset:h,skip(){r&&(n=!0)},get frame(){return r},dispose(){h(),p(),i?.dispose()}}}var Da=(t,e,i)=>t+(e-t)*i,uv=t=>Math.atan2(Math.sin(t),Math.cos(t)),dv=(t,e,i)=>t+uv(e-t)*i;function pv({foe:t,hero:e,combat:i}){let{x:a,z:r,mind:o}=t,l=i.rules.tier,s=l==="hard",n=s&&o.brokenRead,c=n||[o.recording,o.flying].find(d=>d?.hits.length)||o.memory.at(-1),u=Math.atan2(e.x-a,e.z-r);return{tier:l,opening:!1,x:a,z:r,yaw:u,move:c,origin:{x:e.x,z:e.z},stride:{},duration:s?26:34,take:l+"-ending"+(s&&!n?"-gaze":""),voiceAt:s?n?2:3.02:2.28}}function fv(t,e,i,a){let{hero:r,origin:o,stride:l}=t,s={x:t.px,z:t.pz,yaw:t.facing},n=i?.x||0,c=i?.z||0;if(!t.answerAt&&e&&(n||c)){let u=e*2.45/Math.max(1,Math.hypot(n,c));t.px+=n*u,t.pz+=c*u,t.facing=Math.atan2(n,c)}Object.assign(r,{x:t.px,z:t.pz,yaw:t.facing,displayYaw:t.facing}),r.footwork=l.footwork,e&&ql(r,l,Hu(r.weapon),s,e,{held:!1})&&l.stepped&&a.footstep(),!t.answerAt&&(Math.hypot(t.px-o.x,t.pz-o.z)>=1.35||t.time>=31.5)&&(t.answerAt=t.time),t.answer=t.answerAt?la((t.time-t.answerAt)/2.45,0,1):0}var hc=17.82,$d=1.0667,Gd=.285,rr=4*$d+1.22-Gd;function hv(t,e){let{boss:i,origin:a,x:r,z:o,yaw:l,time:s}=t,n=la(s-hc,0,rr),c=W(n,0,.3),u=W(n,rr-.34,rr),d=Math.hypot(a.x-r,a.z-o),p=l+e*Math.atan2(1.39,Math.max(1.3,d))*c,f=t.walk??={idle:"idle_combat",full:!0,tracks:[{clip:"walk_combat_loop_f_0",weight:1}]};f.weight=c*(1-u),f.tracks[0].time=Gd+n,i.footwork=f,i.yaw=i.displayYaw=p;let h=Qr*n,m=Da(.237,.046,c)-.09*u,v=Da(.185,.41-h,c)+Qr*(n-rr)*u,g=Math.cos(p),x=Math.sin(p),w=r+.237*Math.cos(l)+.185*Math.sin(l),y=o-.237*Math.sin(l)+.185*Math.cos(l);if(i.x=w-m*g-v*x,i.z=y+m*x-v*g,t.plant=null,c<1&&(t.plant={joint:"foot_l",x:w,z:y}),u>0&&u<1){let k=rr*Qr-.41-.244;t.plant={joint:"foot_r",x:w-.096*g+k*x,z:y+.096*x+k*g,weight:W(n,rr-.34,rr-.24)}}}function mv(t,e,i,a){let{hero:r,boss:o,time:l,x:s,z:n,yaw:c,origin:u}=t,d=t.tier==="hard";l>.95&&Object.assign(r,{y:0,clip:Jt.weapons.get(r.weapon).idle,time:l-.95,loop:!0,footwork:null,aimPoint:null,pitch:0,opacity:1});let p=s*Math.cos(c)-n*Math.sin(c)>0?-1:1;Object.assign(o,{x:s,z:n,y:0,yaw:c,displayYaw:c,footwork:null,aimPoint:null,opacity:1}),l>.65&&Object.assign(o,{clip:"idle_combat",loop:!0,time:l,pitch:0}),d?t.glance=-W(l,11.9,12.84)*(1-W(l,14.2,15.58)):l>=hc&&hv(t,p),l>.95&&(r.yaw=r.displayYaw=c+Math.PI),t.exit&&(t.px==null&&(t.px=u.x,t.pz=u.z,t.facing=r.yaw),fv(t,e,i,a),t.glance=-p*W(t.answer,.26,.68))}function vv(t,e,i,a){let r=o=>i<o&&e.time>=o;if(e.tier==="hard")r(3.19)&&t.hall?.play("depth",.17,.84),r(8.37)&&t.hall?.play("swing",.14,.8,-.38),r(13.42)&&t.hall?.play("wind",.19,.85,.45);else{for(let o of[6.18,6.79,7.26])r(o)&&t.footstep("light",!0);for(let o=0;o<9;o++)r(hc+.563+o*$d*.5)&&t.play("morrow_step_return",.11-.007*o,.92,!1,.32);r(14.14)&&t.hall?.play("rift",.23,.82),r(16.94)&&t.hall?.play("depth",.17,.81),r(21.37)&&t.hall?.play("ascent",.22,.76),a<.26&&e.answer>=.26&&t.play("morrow_step_return",.21,.86,!1,-.2)}}function gv(t,e){let i=cv(t,e),a=_d(e),r,o,l=!1;function s(){o=void 0,i.silence(),a.silence()}function n(){s(),i.reset(),r=void 0,l=!1}function c(u,d,p,f,h,{dt:m=0,input:v,figures:g,startAt:x=0}={}){if(u.foe.mind.focus)return;let w=u.combat.rules.tier;if(w==="easy")return i.update(u,d,p,f,h);if(p&&e.audible&&(a.prepare(w+"-ending"),w==="hard"&&a.prepare("hard-ending-gaze")),u.result!=="胜利")return;if(r?.done)return r;r??={...pv(u),time:x,answer:0,hero:u.hero,boss:u.boss};let y=r,k=y.time,b=y.answer;p&&o!=null&&(y.time+=Math.max(0,d-o)*.001),o=p?d:void 0,l&&(y.time=y.duration);let M=w==="hard",P=y.time;return y.ring=g?.ring,y.ringNormal=g?.ringNormal,y.reduced=f,y.base=P,y.progress=Math.min(1,P/y.duration),y.dark=M?1:W(P,1.5,5),y.horizon=M?0:W(P,1.5,3.9)*(1-W(P,19.17,20.69)),y.exit=M?0:W(P,26,26.6),l||mv(y,p?m:0,v,e),y.done=P>=y.duration||y.answer>=1,y.black=M?W(P,21.7,24.6):W(y.answer,.77,.95),y.matte=W(P,.22,2.05)*(1-y.exit),y.caption=Sd(y.take,P-y.voiceAt),a.update(y.take,P-y.voiceAt,p&&!y.done),y.done?(y.boss.opacity=0,y.hero.opacity=1,a.dispose(),e.audible&&e.play("music_victory",.48)):p&&vv(e,y,k,b),r}return{update:c,silence:s,reset:n,skip(){r?l=!0:i.skip()},get frame(){return r??i.frame},dispose(){n(),a.dispose(),i.dispose()}}}function xv(t,e,i,a,r,o){let{time:l,hero:s,boss:n,origin:c,x:u,z:d,yaw:p,reduced:f,ring:h,ringNormal:m}=t,v=t.tier==="hard",{look:g,camera:x}=i,w={...g},y=Math.sin(p),k=Math.cos(p),b=x.aspect<1,M=Math.max(1,1.25/x.aspect),P=Math.hypot(c.x-u,c.z-d),z=u,S=d,L=1.48,C=.02,A=p,R=4,_=W(l,.5,2.15),D=f?0:1;if((v?l>=16.84:l>=12.25&&l<14.21)&&m?.lengthSq()>.5)z=h.x,S=h.z,L=h.y,A=Math.atan2(m.x,m.z),C=Math.asin(la(m.y,-1,1)),R=v?.105+.14*(1-W(l,16.84,19.78))*D:.137;else if(l<4.54){let O=W(l,0,4.54);A+=.52-.27*O*D,R=Math.max(4.5,P+2.7)-.78*O*D,L=1.09,C=.075}else if(v&&l<10.78){let O=W(l,4.54,10.78)*D;R=(10.8-2.96*O)*M,A+=-.26+.09*O,L=1.8,C=.025+.13*O}else if(v&&l<12.72)A+=.31,L=1.62,C=-.09,R=1.36;else if(v){let O=W(l,12.72,16.84)*D;R=Da(7.9*M,1.22,O),A+=.39-.12*O,L=1.54-.54*O,C=-.04}else if(l<8.73)A-=.46,R=1.8-.5*W(l,4.54,8.73)*D,C=-.11,L=1.64;else if(l<12.25){let O=W(l,8.73,12.25)*D;z=c.x+k*.65,S=c.z-y*.65,R=(4.8+2.06*O)*M,A+=.32-.11*O,L=1.16,C=-.07}else if(l<18.06)A+=Math.atan2(.68,Math.max(1.65,P)),R=Math.max(5.2,P+2.84)+1.84*W(l,14.21,16.7)*D,L=1.65,C=-.137;else if(l<20.69)z=n.x,S=n.z,A=n.yaw+.72,L=1.46,C=-.12,R=2.05;else if(l<26){let O=f?1:W(l,20.69,24.8);R=Da(9.4,48,O)*Math.min(M,1.23),A+=(-.18+.35*O)*D,L=1.5,C=.04+.42*O}else{let O=W(t.answer,.28,.88)*D;z=Da(s.x,c.x,.52),S=Da(s.z,c.z,.52),A+=Math.PI+.16,t.controlYaw=-A,R=6.45-1.42*O,L=.12-.36*O,C=.13+.14*O}let T=i.arenaLimit;i.arenaLimit=206;let I=R*(b?1.18:1),j=W(4.45-I,0,2.2);r.x=Da(s.x,z,_),r.z=Da(s.z,S,_),r.y=Da(s.y,L-Da(1.41,.98,j),_),a.hero=r,a.charging=!1,a.lock=null,g.yaw=dv(w.yaw,-A,_),g.pitch=Da(w.pitch,C,_),g.distance=Da(w.distance,R,_),_===1&&(i.boom=I,i.focus=r.y),i.follow(a,o);let E=x.view;x.setViewOffset(x.aspect,1,E.offsetX,E.offsetY*(1-_),x.aspect,1),x.updateMatrixWorld(),Object.assign(g,w),i.arenaLimit=T}function Nd(t,e){let{opening:i,x:a,z:r,time:o,hero:l,reduced:s}=t,n=e%2?1:-1,c=e>>1,u=n*(.15+.29*c),d=i?3.8*n:a+10.3*Math.sin(u-t.yaw),p=i?259-5*c:r-10.3*Math.cos(u-t.yaw),f=Math.atan2(l.x-d,l.z-p),h=i?.29+.23*c:.55+.16*c*c,m=i?W(t.witness,c*.2,c*.2+.4):W(o,2.45+.41*c,3.34+.41*c),v=i?0:W(o,12.7+.43*(3-c),13.67+.43*(3-c)),g=(i?t.fade:1)*W(m,.01,.7)*(1-W(v,.69,1)),x=s?0:(1-m-v)*1.48*n,w=g*W(m,.49,.95)*(1-W(v,0,.34));return{x:d+.24*Math.sin(f),y:h,z:p+.24*Math.cos(f),yaw:f,opacity:w,paneX:d,paneZ:p,light:g,hinge:x,turn:m,dismiss:v}}var Pr=`
  uniform float clockTime, motion;
  varying vec2 p;
  const vec3 ice = vec3(.35,.64,1.);
  const vec3 pearl = vec3(.81,.92,1.);
  const vec3 gold = vec3(1.,.51,.17);
  float line(float d, float w) {
    return 1.-smoothstep(w,w+max(.0001,fwidth(d)),abs(d));
  }
`,yv=`
  attribute vec4 anchor, light;
  varying vec4 lit;
  varying vec2 p;
  void main() {
    float a = anchor.w;
    vec3 right = vec3(cos(a),0.,-sin(a));
    p = position.xy*vec2(1.32,2.45);
    vec3 world = anchor.xyz + right*p.x + vec3(0.,p.y+1.69,0.);
    lit = vec4(light.xyz,dot(normalize(cameraPosition-world),right));
    gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
  }`,wv=Pr+`
  varying vec4 lit;
  void main() {
    vec2 q = abs(p-vec2(0.,.2));
    float d = min(min(1.09-q.x,2.04-q.y),(2.79-q.x-q.y)*.7071);
    float arc = length(p)-.68;
    float turn = lit.y, release = lit.z;
    float blaze = motion*exp(-7.*abs(p.x-.39*p.y+5.*(turn-release)-2.3));
    float sun = abs(p.x+.24*p.y+1.78*lit.w+.09*sin(.41*clockTime));
    float reflection = .068*exp(-5.*sun)+.021*exp(-12.*abs(sun-.22));
    float edge = exp(-abs(d)*14.);
    float pulse = .54+.28*sin(p.y*2.+clockTime*.51)+1.4*release;
    float crown = abs(p.x)+.22*abs(p.y-1.79);
    float serif = 1.-smoothstep(.049,.055,crown);
    vec3 c = ice*(.009+.19*exp(-dot(p,p)*1.9)+reflection+.013*edge);
    c += pearl*(.62*blaze+.55*line(d,.005)+.8*serif);
    c += gold*(line(d-.037,.009)*pulse+line(d-.103,.0017)*.21+.09*edge);
    c += gold*(.39*line(arc,.005)+.1*line(arc-.054,.002)+.12*exp(-9.*abs(arc)));
    c += gold*(.12*line(p.x,.002)*smoothstep(.74,1.44,q.y));
    c += ice*(.89*line(p.y+1.69,.002)+.08*exp(-abs(p.y+1.69)*7.));
    c += gold*release*exp(-abs(p.x)*5.)*1.61;
    gl_FragColor = vec4(c,lit.x*mix(edge,.985,step(0.,d)));
    ${ge}
  }`,bv=`
  attribute vec4 seed;
  uniform vec3 hand, source[8];
  uniform float base;
  varying vec2 p;
  varying float glow;
  void main() {
    float i = seed.x, side = mod(i,2.)*2.-1.;
    float age = base-12.88-.43*(3.-floor(i*.5))-.39*seed.y;
    float t = clamp(age/1.44-position.y*.36,0.,1.);
    float m = smoothstep(.0,1.,t);
    vec3 peak = source[int(i)];
    vec3 world = mix(peak,hand,m);
    vec3 dir = normalize(hand-peak);
    vec3 axis = normalize(cross(dir,vec3(0.,1.,0.)));
    float a = seed.z*6.2832+4.*t;
    world += (axis*cos(a)+cross(dir,axis)*sin(a))*seed.w*(1.-m)*1.3;
    world.y += sin(t*3.14159)*(2.1+seed.z*1.9);
    world += axis*side*sin(t*3.14159)*1.8;
    world += normalize(cross(dir,normalize(cameraPosition-world)))*
      position.x*(.009+.036*seed.w)*(1.-.8*m);
    glow = sin(3.14159*t);
    p = position.xy;
    gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
  }`,kv=Pr+`
  varying float glow;
  void main() {
    float beam = exp(-5.*abs(p.x));
    vec3 c = mix(gold,pearl,beam);
    gl_FragColor = vec4(c,glow*sin(3.14159*p.y)*beam);
    ${ge}
  }`,zv=`
  varying vec2 p;
  void main() {
    p = position.xy*vec2(4.5,2.96);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,0.,1.);
  }`,Mv=Pr+`
  uniform float show, split, vista;
  float hash(vec2 s) {
    vec3 k = fract(s.xyx*vec3(.1031,.1030,.0973));
    k += dot(k,k.yzx+33.33);
    return fract((k.x+k.y)*k.z);
  }
  float stars(vec2 s) {
    vec2 k = floor(s);
    float n = hash(k);
    vec2 v = fract(s)-.28-.49*vec2(fract(n*71.),fract(n*389.));
    return step(.953,n)*exp(-distance(v,vec2(0.))*27.)*(.4+1.3*sin(n*293.+clockTime*.4));
  }
  void main() {
    // Three facets along a natural fault. Moving both halves in opposing
    // directions exposes an incandescent beveled inner wall.
    vec2 v = mat2(.953,.303,-.303,.953)*p;
    float fault = v.x+.11*abs(v.y+.54)-.22*abs(v.y-.22)+.33*abs(v.y+.13)-.08;
    float span = split*(.024+.31*motion);
    float seam = abs(fault)-span;
    vec2 q = v-vec2(sign(fault)*span,0.);
    float r = length(q);
    float a = atan(q.y,q.x+.000001);
    float d = r-1., outside = smoothstep(-.006,.006,d);
    float star = max(0.,stars(v*79.)+stars(v*42.+17.)*.67);
    float e = .087*clockTime;
    float cloud = sin(15.*a+d*3.+e)+.66*sin(33.*a-d*5.-e)+.26*sin(73.*a+e);
    float ray = .5+.25*sin(117.*a+cloud*3.-e)+.25*cos(169.*a+e);
    float jets = (.66+.18*cloud+.41*ray)*exp(-abs(d)*(7.3-2.9*ray));
    float flare = length(q-vec2(-.711,.703));
    float stroke = exp(-abs(q.y-.703)*392.-abs(q.x+.711)*3.9);
    vec3 air = ice*(.087+.068*vista)*exp(-abs(d)*1.59);
    air += pearl*(.35*jets+.69*exp(-abs(d)*36.)+.48*star);
    air += gold*(.044+.054*cloud)*jets;
    vec3 stone = ice*(.00079+.0039*exp(-abs(q.y+.51*q.x-.33)*4.));
    stone += pearl*(.08*exp(-abs(d)*39.));
    vec3 c = mix(stone,air,outside);
    c += mix(pearl,gold,.19)*(.88*exp(-abs(d)*128.)+2.5*line(d,.004));
    c += vec3(1.,.82,.57)*(1.7*stroke+5.5*exp(-flare*23.));
    if (split>.0001) {
      float open = split*(1.-smoothstep(1.24,2.61,abs(v.y)));
      float world = length(vec2(v.x*1.1,v.y+.34))-.36;
      vec3 gulf = vec3(.16,.018,.005)+ice*(.41*star+.23*exp(-abs(v.y)*2.));
      gulf += gold*(1.41*exp(-abs(world)*29.)+line(world,.006));
      gulf *= mix(.053,1.,smoothstep(-.04,.0,world));
      c = mix(c,gulf,open*(1.-smoothstep(-.01,.0,seam)));
      c += gold*open*(.43*exp(-abs(seam)*7.)+2.8*line(seam,.006));
      c += pearl*open*exp(-abs(seam)*69.);
    }
    float skirt = (1.-smoothstep(1.56,2.96,abs(p.y)))*(1.-smoothstep(2.6,4.5,abs(p.x)));
    gl_FragColor = vec4(c,show*skirt);
    ${ge}
  }`,Pv=`
  attribute vec4 seed;
  uniform float split, motion;
  varying vec2 p;
  varying vec3 facet;
  void main() {
    float a = seed.x, h = seed.y*seed.y;
    float move = split*motion;
    float reach = 8.5+seed.w*13.-move*3.;
    vec3 origin = vec3(sin(a)*reach,.43+seed.z*3.+move*h*14.,-cos(a)*reach);
    float tilt = seed.w*3.+move*seed.z*2.;
    p = position.xy;
    vec2 v = p*vec2(.041+.41*seed.w,.16+.85*h);
    v = mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*v;
    vec3 world = origin+vec3(v.x,v.y,v.x*seed.z);
    facet = vec3(seed.z,h,.5+.5*sin(tilt*6.));
    gl_Position = projectionMatrix*modelViewMatrix*vec4(world,1.);
  }`,Sv=Pr+`
  varying vec3 facet;
  uniform float split;
  void main() {
    float d = min(1.-abs(p.y),.52-p.y*.47-abs(p.x));
    if (d<0.) discard;
    float l = facet.z;
    float horizon = p.y*.61+p.x*.14+facet.x-.8;
    float corona = length(vec2(.23*p.x+.7*facet.y,horizon))-.42;
    vec3 c = mix(ice,gold,step(.68,facet.x))*
      (.012+.39*pow(l,8.)+.17*exp(-8.*abs(corona))+(.23+l)*line(d,.016));
    c += pearl*(.58*line(corona,.003)+.08*exp(-abs(horizon)*39.));
    gl_FragColor = vec4(c,smoothstep(.0,.16+facet.y*.76,split));
    ${ge}
  }`,_v=`
  attribute vec4 seed;
  uniform float attendance;
  varying vec2 p;
  varying vec4 suit;
  varying vec3 row;
  void main() {
    suit = fract(seed.zzww*vec4(32.73,128.9,46.34,73.54));
    float tier = seed.y, a = seed.x+.028*(suit.x-.5);
    float r = 15.4+tier*2.58+1.03*seed.z;
    vec3 foot = vec3(r*sin(a),.14+tier*.37+.23*suit.w,-r*cos(a));
    float light = smoothstep(.18*tier+.15*seed.w,.43+.17*tier,attendance);
    row = vec3(seed.z,seed.w,light*(1.-.26*tier)*(.73+.27*suit.x));
    p = position.xy*vec2(.88,1.83)+vec2(0.,1.47);
    float height = .9+.19*suit.z;
    float width = .81+.31*seed.z;
    vec3 v = foot+vec3(p.x*width*cos(a),p.y*height,p.x*width*sin(a));
    gl_Position = projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,Cv=Pr+`
  varying vec4 suit;
  varying vec3 row;

  float limb(vec2 v,vec2 a,vec2 b,float radius) {
    vec2 axis = b-a;
    return length(v-a-axis*clamp(dot(v-a,axis)/dot(axis,axis),0.,1.))-radius;
  }

  // The grip stays in the fist as the silhouette changes from a sword
  // at guard to a recurve bow, halberd or long pike with a split pennant.
  float weapon(vec2 v) {
    float y = v.y, u = v.x-(suit.y-.47)*.25*y;
    float h = .93+.29*suit.w;
    if (suit.x<.27) {
      float blade = max(abs(u)-.046+.087*max(y-.26,0.),abs(y-.41)-.39);
      float guard = max(abs(u)-.16,abs(y-.049+.19*abs(u))-.017);
      float grip = max(abs(u)-.02,abs(y+.084)-.15);
      return min(min(blade,guard),grip);
    }
    if (suit.x<.48) {
      float arc = u-.132+.28*y*y-.074*smoothstep(.57,.84,abs(y));
      return max(abs(y)-.896,min(abs(arc)-.022,abs(u+.012)-.006));
    }
    float shaft = max(abs(u)-.017,y-h);
    vec2 tip = vec2(u,y-h);
    if (suit.x<.71) {
      float axe = max(length(tip-vec2(.19,.06))-.215,.162-length(tip-vec2(.015,.083)));
      float hook = max(abs(tip.x+.004)-.16,abs(tip.y-.031+.29*tip.x)-.04);
      return min(min(shaft,hook),max(axe,tip.x-.24));
    }
    float blade = max(-tip.y-.085,abs(tip.x)+.29*abs(tip.y-.026)-.072);
    float ribbon = max(abs(tip.x+.128)-.14,abs(tip.y-.54*tip.x+.09)-.036);
    return min(shaft,min(blade,ribbon));
  }

  void main() {
    vec2 v = vec2(p.x*mix(1.,-1.,step(.5,row.y)),p.y);
    vec2 fist = vec2(.36+.058*row.x,1.08+.31*suit.y);
    float steel = weapon(v-fist);
    float d = steel, relief = 0.;
    if (abs(v.x)<.61 && v.y<2.16) {
      float u = v.x+.072*(suit.z-.5)*(1.45-v.y);
      float y = v.y+.029*sign(u)*(suit.w-.35);
      float w = abs(u);
      float waist = w-.164-.048*smoothstep(1.06,1.46,y);
      float chest = max(waist,y-1.56+.38*w);
      float arm = min(limb(v,vec2(.226,1.45),vec2(.286,1.128),.079),
                      limb(v,vec2(.286,1.128),fist,.066));
      arm = min(arm,limb(v,vec2(-.23,1.44),vec2(-.294,.91),.078));
      float trailing = (.105+.21*suit.y)*max(1.38-y,0.);
      float cape = max(y-1.53,abs(u+trailing*.51)-.243-trailing);
      float folds = .5+.5*sin(u*59.+y*4.+suit.y*9.);
      cape += .026*folds;

      // Overlapping spaulders, a turned collar and a recessed face under
      // either a pointed cowl or a crested, faceted helm.
      vec2 q = vec2(w-.209,y-1.442);
      float plate = length(q*vec2(.92,1.11))-.143;
      float lip = abs(q.y+.46*q.x-.034)-.01;
      float collar = max(w-.174,abs(y-1.545-w*.37)-.076);
      vec2 head = vec2(u+.084*(suit.y-.53),v.y-1.717);
      float chin = abs(head.x)-.107+.32*max(.0,-head.y);
      float helm = max(chin,length(head*vec2(.94,.77))-.115);
      if (suit.w<.31) {
        float hood = abs(head.x+.18*head.y)+.43*head.y-.116;
        helm = max(hood,-head.y-.148);
      } else if (suit.w>.68) {
        float fin = abs(abs(head.x)-.102-.32*head.y)+.14*head.y-.033;
        helm = min(helm,max(fin,-head.y-.036));
      }
      d = min(d,min(min(helm,collar),min(plate,min(arm,min(chest,cape)))));
      float visor = step(abs(head.x),.091)*exp(-abs(head.y-.26*abs(head.x))*93.);
      relief = .061*visor+.007*folds+.038*exp(-abs(plate)*43.)+.024*exp(-abs(collar)*52.);
      relief += .038*step(plate,.0)*exp(-abs(lip)*89.);
      if (suit.y>.52) {
        vec2 s = vec2(u+.305,y-1.048);
        float shield = max(abs(s.y+.073)-.441,abs(s.x)-.221+.47*max(.0,-s.y-.021));
        d = min(d,shield);
        if (shield<.0) relief = .038*exp(shield*34.)+.009*exp(-abs(s.x)*11.);
      }
    }
    float pixel = clamp(fwidth(d),.005,.052);
    float silhouette = 1.-smoothstep(-.46*pixel,.46*pixel,d);
    float rim = exp(-abs(d)/pixel*2.2);
    float facing = clamp((dFdy(d)-.47*dFdx(d))/pixel,.0,1.);
    float haze = exp(-1.08*abs(v.y-1.55)-.41*abs(v.x));
    float edge = 1.-smoothstep(.56,.88,abs(v.x));
    vec3 mist = ice*(.063+.087*suit.z)*haze;
    vec3 armor = ice*(.002+relief*.57+.001*row.x);
    vec3 light = mix(pearl,gold,.36*step(steel,.016));
    vec3 c = mix(mist,armor,silhouette)+light*rim*(.019+.17*facing)*(.31+.69*suit.z);
    float alpha = mix(.55*haze,.97,silhouette)*row.z*edge*smoothstep(.21,1.35,v.y);
    gl_FragColor = vec4(c,alpha);
    ${ge}
  }`;function Lv(){let t=new _t,e=[],i=[];for(let[a,r]of[[-1,-1],[-1,0],[1,0],[1,-1]])for(let o=0;o<=12;o++){let l=e.length/3;e.push(o/6-1,r,a),o&&l>=13&&i.push(l-14,l-13,l,l-14,l,l-1)}return t.setAttribute("position",new ye(e,3)),t.setIndex(i),t}var Av=`
  attribute vec4 seed;
  uniform float vista, motion;
  varying vec2 p;
  varying vec4 slab;
  void main() {
    float r = seed.w, tier = seed.z;
    float stagger = tier*.123+.07*abs(sin(seed.x*4.));
    float rise = smoothstep(stagger,stagger+.42,vista);
    float width = tier==.0 ? .87 : tier==1. ? 3.8 : tier==2. ? 1.76 : 4.52;
    float a = seed.x+position.x*seed.y;
    float depth = r+position.z*width;
    float y = -.17-tier*.4-(1.-rise)*motion*(4.+2.*sin(seed.x*4.));
    y += position.y*(2.+tier);
    vec3 world = vec3(depth*sin(a),y,-depth*cos(a));
    p = vec2(seed.y*position.x*r,position.z*width);
    slab = vec4(seed.y*r,width,position.y,rise);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(world,1.);
  }`,Rv=Pr+`
  varying vec4 slab;
  uniform float show;
  void main() {
    vec2 q = slab.xy-abs(p);
    float d = min(q.x,q.y), lip = slab.z;
    float beam = exp(-abs(p.x)*5.);
    float etch = min(abs(q.y-.074),abs(q.x-.086));
    float pool = exp(-abs(p.y)*.76);
    float jewel = abs(p.x)*.56+abs(p.y)*.34;
    float roll = abs(sin(p.x*.27+p.y*.13+clockTime*.041));
    float shine = .068+.43*pow(roll,4.);
    float turn = exp(-8.*abs(slab.w-.72));
    vec3 c = ice*(.009+.086*pool+.048*roll+.19*exp(-12.*d)+.28*turn);
    c += gold*(.27*beam+line(etch,.008)*shine+.19*line(jewel-.37,.011));
    c += pearl*(.51*line(d,.007)+.24*line(p.x,.009)+.72*line(jewel-.12,.013));
    c += gold*(.49*line(q.y-.2,.014)+.09*exp(-14.*abs(q.y-.2)));
    c *= exp(14.*lip);
    c += ice*(.12*beam*exp(2.*lip)+.24*line(lip+.088,.0019));
    gl_FragColor = vec4(c,slab.w*show);
    ${ge}
  }`,Tv=`
  attribute vec4 seed;
  uniform float motion, vista;
  varying vec2 p;
  varying vec2 pier;
  void main() {
    float a = seed.x, reach = seed.y, height = seed.z;
    float offset = .11+.27*seed.w+.19*abs(sin(4.*a));
    float reveal = smoothstep(offset,offset+.41,vista);
    float r = reach-abs(position.x)*1.1;
    p = position.xy;
    vec3 wall = vec3(sin(a),0.,-cos(a));
    vec3 v = wall*r+vec3(cos(a),0.,sin(a))*p.x*2.86;
    v.y = p.y*height-2.31-(1.-reveal)*motion*6.;
    pier = vec2(reveal,seed.w);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,Fv=Pr+`
  varying vec2 pier;
  uniform float show;
  void main() {
    float x = abs(p.x), y = abs(p.y);
    float peak = .84-x*x*.56-x*.23;
    float arch = min((peak-y)*.74,.84-x);
    float tower = min(.073-abs(x-.83),.99-y-2.*abs(x-.83));
    float lancet = min(.025-abs(x-.71),.73-y-2.2*abs(x-.71));
    float spire = max(tower,lancet);
    float d = max(min(arch+.027,.042-arch),spire);
    float glint = length(vec2((x-.83)*.3,(y-.861)*.82));
    float beacon = exp(-glint*49.);
    float glass = exp(-abs(p.x)*5.)*exp(-abs(y-.4)*3.);
    float backdrop = smoothstep(-.08,.012,arch);
    float depth = 1.-.46*pier.y;
    vec3 c = ice*(.017+.29*glass+.18*exp(-abs(arch)*13.)+.08*backdrop);
    c *= 1.-.93*step(0.,d);
    c += gold*(.55*line(arch-.067,.002)+1.7*beacon+.31*line(spire,.003));
    c += pearl*(.28*line(arch+.018,.002)+.73*line(arch-.026,.002)+.16*line(p.x,.001));
    float edge = smoothstep(-.14,.01,max(arch,spire));
    float fade = 1.-smoothstep(.44,1.,-p.y);
    gl_FragColor = vec4(depth*c,edge*fade*pier.x*show);
    ${ge}
  }`;function f0(t=1){let e=new _t,i=new zr(2,2,1,t);return t>1&&i.scale(1,.5,1).translate(0,.5,0),e.setAttribute("position",i.attributes.position),e.setIndex(i.index),e.instanceCount=1,e}function Ds(t,e,i){let a=new ot(new Float32Array(i),4);return t.setAttribute(e,a),t.instanceCount=i.length/4,a}function js(t,e){let i=[];for(let[a,r]of t.entries())for(let o=0;o<r;o++){let l=e(a,(o+.5)*Math.PI*2/r,Math.PI/r,o);l&&i.push(...l)}return i}function Iv(t){let e=new Yt;e.visible=!1,e.name="Morrow challenges",t.add(e);let i={hand:{value:new me},source:{value:Array.from({length:8},()=>new me)}};for(let g of["clockTime","base","motion","show","split","attendance","vista"])i[g]={value:0};function a(g,x,w,y,k,b=f0()){k&&Ds(b,"seed",k);let M=new Le({uniforms:i,vertexShader:w,fragmentShader:y,transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0}),P=new Ae(b,M);return P.frustumCulled=!1,P.renderOrder=x,P.name=g,e.add(P),P}let r=vt(117),o=a("Witness mirrors",-1,yv,wv),l=Ds(o.geometry,"anchor",Array(32).fill(0)),s=Ds(o.geometry,"light",Array(32).fill(0)),n=a("Dismissal",2,bv,kv,Array.from({length:144},(g,x)=>[x%8,r(),r(),r()]).flat(),f0(24));n.material.blending=xa;let c=a("Black eclipse",-8,zv,Mv),u=a("Broken skies",-3,Pv,Sv,Array.from({length:320},()=>[(r()-.5)*2.84,r(),r(),r()]).flat()),d=a("Distant ranks",-4,_v,Cv,js([78,88,99],(g,x)=>[x,g,r(),r()])),p=a("Outer glass",-5,Av,Rv,js([32,16,48,24],(g,x,w)=>[x,w*.976,g,[Ze+1.04,19.65,26,33.4][g]]),Lv()),f=a("Outer galleries",-6,Tv,Fv,js([24,34,51],(g,x,w,y)=>{if(Math.cos(x)>.86||Math.cos(x)<-.62)return;let k=8+g*4.38+(y%3===0?6.9:0);return[x,[25.5,38,52][g],k*(1-.78*W(-Math.cos(x),-.09,.72)),g*.5]}));function h(g){let{opening:x,ring:w,x:y,z:k,time:b,reduced:M}=g;n.visible=!x&&!M&&b>12.88&&b<16.54,o.visible=!1;for(let P=0;P<8;P++){let z=Nd(g,P);z.light>0&&(o.visible=!0),l.setXYZW(P,z.paneX,z.y,z.paneZ,z.yaw+z.hinge),s.setXYZW(P,z.light,z.turn,z.dismiss,0),i.source.value[P].set(z.paneX,z.y+1.69,z.paneZ)}l.needsUpdate=s.needsUpdate=!0,n.visible&&(w?i.hand.value.copy(w):i.hand.value.set(y,.93,k))}function m(g){let{opening:x,time:w,x:y,z:k,yaw:b,reduced:M}=g,P=x?g.fade:W(w,2.29,5.61),z=x?1:1-W(w,25.45,27.64),S=x?0:W(w,20.36,24.91),L=M?0:S,C=x?0:W(w,13.68,15.42)*(1-W(w,16.58,17.62)),A=x?0:W(w,5.76,9.28)*(1-W(w,15.61,18.16));if(i.show.value=P*z,i.split.value=C,i.vista.value=S,i.attendance.value=A,c.visible=P*z>0,u.visible=C>0,d.visible=A>0,p.visible=f.visible=S*z>0,c.scale.setScalar(x?7.5:7.75+L*4.6),x)c.position.set(0,8.5,-21),c.rotation.y=0;else{let R=27+L*32;c.position.set(y-R*Math.sin(b),9.7+L*1.64,k-R*Math.cos(b)),c.rotation.y=b,d.position.set(y,0,k),u.position.set(y,0,k),u.rotation.y=b,p.rotation.y=f.rotation.y=b}}function v(){e.visible=!1;for(let g of e.children)g.visible=!1}return{update(g){v(),!(!g||g.done||!["hard","nightmare"].includes(g.tier))&&(e.visible=!0,i.base.value=g.time,i.motion.value=g.reduced?0:1,i.clockTime.value=g.reduced?0:g.time,g.tier==="hard"?h(g):m(g))},reset:v,dispose(){e.removeFromParent();for(let g of e.children)g.geometry.dispose(),g.material.dispose()}}}var Dv={vanish:["huntVanish",.22],split:["huntSplit",.29],portal:["huntPortal",.27],warn:["huntWarn",.37],cut:["huntCut",.36],clash:["huntClash",.46],evade:["huntEvade",.32],hit:["huntHit",.43]};function jv(t){let e,i,a,r,o=0,l;function s(){let{ctx:d}=t;i=d.createGain();let p=d.createPanner?.();p?.positionZ?(a=p,a.panningModel="HRTF",a.refDistance=2,a.rolloffFactor=.52,a.positionY.value=-1):r=d.createStereoPanner?.();let f=a??r;i.connect(f??t.effects),f?.connect(t.effects),e=cd(d,i,t.voices,h=>t.sampleFile(h)),e.prepare("light")}function n(d,p,f){d.setTargetAtTime?d.setTargetAtTime(p,f,.008):d.value=p}function c(){e?.reset(),l=void 0,o=0}function u(){c(),i?.disconnect(),a?.disconnect(),r?.disconnect(),i=a=r=e=void 0}return{reset:c,dispose:u,update(d,p){if(!t?.audible||!t.levels.effects){l!=null&&c();return}if(p){let g=p.x-d.player.x,x=Math.max(-.8,Math.min(.8,Math.abs(g)>.5?g*.24:.32*(p.side||0))),[w,y]=Dv[p.kind];t.hall.play(w,y,1,x)}if(d.stage!=="run"||d.d<-43||d.d>=-18||(e||s(),d.d<-35)||(l??=d.clock+.14,d.clock<l))return;let f=(d.d+35)/17;l=d.clock+.53-.26*f;let h=o++%2?-.22:.22,m=1.6-3.1*f+h,v=t.ctx.currentTime;a?(n(a.positionX,m,v),n(a.positionZ,6-5*f,v)):r&&n(r.pan,m*.42,v),n(i.gain,(a?.86:.48)+.66*f,v),t.voices.size<22&&e.play("light",!0)}}}var Yd=4,mn={vanish:.76,split:1.08,portal:.96,warn:.69,cut:.46,clash:.72,evade:.4,hit:.48},Ud=Object.keys(mn),Ev=Ud.map((t,e)=>`const float ${t} = ${e}.;`).join(`
`);function Wv(){let t=[],e=[],i=[],a=vt(46027);function r(s,n){for(let c=0;c<=n;c++){let u=t.length/3;for(let d of[-1,1])t.push(c/n,d,0),e.push(s,0,0,0);c&&i.push(u-2,u-1,u,u,u-1,u+1)}}r(0,1),r(1,72),r(2,72);let o=i.length;for(let s=0;s<112;s++){let n=t.length/3,c=a(),u=a(),d=s*2.399963,p=.036+.136*c**3,f=(.13+.4*a())*p;t.push(-.72*p,0,0,p,0,0,-.19*p,f,0,-.23*p,-f*.28,.43*f);for(let h=0;h<4;h++)e.push(3,d,u,c);i.push(n,n+1,n+2,n,n+1,n+3)}let l=new _t;l.setIndex(i),l.setAttribute("position",new ye(t,3)),l.setAttribute("piece",new ye(e,4));for(let s of["origin","flow"])l.setAttribute(s,new ot(new Float32Array(4*Yd),4).setUsage(xt));return{geometry:l,still:o}}var Hd=`
  ${Ev}
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vBurst;
  varying float vFade;
  uniform float uReduced;
`,Bv=`
  ${Hd}
  attribute vec4 piece, origin, flow;
  mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float k=origin.w, t=flow.x, side=flow.y;
    float age=mix(t,.3,uReduced);
    float f=1.-exp(-age*7.);
    float layer=piece.x;
    float u=position.x, v=position.y;
    float width=1.-abs(u*2.-1.);
    float h=k==split ? .035 : k==vanish && origin.y>3. ? -1.04 : 1.04;
    vec3 p=position;
    vLocal=vec2(u,v);
    vBurst=vec4(k,t,layer,piece.w);
    vFade=1.-smoothstep(.28,1.,t);
    if (layer==0.) {
      vLocal.x=u*2.-1.;
      float size=k==split ? 2.6 : k==clash ? 2.1 : k==portal ? 1.7 : 1.18;
      p=vec3(vLocal*size,0.);
      if (k==portal) p.xz=turn(side*.89)*p.xz;
      if (k==split) p.y+=.52;
    } else if (layer<3.) {
      float b=layer-1.;
      float theta=u*6.283185;
      vec2 ray=vec2(cos(theta),sin(theta));
      if (k==split) {
        // The first shock travels across the deck. Its leading edge
        // tears a bright seam straight down the bridge.
        if (b<.5) {
          p=vec3(ray.x,0.,ray.y)*(.25+6.*f+v*.55);
          vFade*=1.-smoothstep(.12,.62,t);
        } else {
          p=vec3(v*(.24+.48*width),.02,2.-u*(5.+29.*smoothstep(0.,.6,age)));
          p.x+=.047*sin(u*93.)+.024*sin(u*243.)-origin.x*smoothstep(.02,.31,u);
          vFade*=smoothstep(0.,.18,width);
        }
      } else if (k==portal || k==vanish) {
        float open=k==portal ? smoothstep(0.,.15,age)*(1.-smoothstep(.54,1.,age)) : 1.-age;
        // Two pointed lancets with a narrow rim and a dim inner bevel.
        float taper=1.-.67*abs(ray.y);
        p=vec3(ray.x*taper*.83*open,ray.y*1.44,.02*b)*(.84+.16*b+v*.16);
        if (k==portal) p.xz=turn(side*.89)*p.xz;
        else p.xy=turn(age*(b-.5)*4.)*p.xy;
        vFade*=.55+.43*b;
      } else if (k==clash) {
        float r=.08+f*(1.3+.7*b);
        p=vec3(ray*(r+.24*v),0.);
        p.yz=turn(b*.82-.49)*p.yz;
        p.xy=turn(.36+age*b)*p.xy;
        vFade*=1.-smoothstep(.2,.76,t);
      } else if (k==warn) {
        float a=u*2.49+age*3.2+b*3.141593;
        p=vec3(cos(a),sin(a),0.)*(1.22-.78*age+.16*v);
        p.yz=turn(1.02)*p.yz;
        p.xy=turn(-.5*side)*p.xy;
        vFade*=smoothstep(.0,.6,width);
      } else {
        // The two shaving-thin edges sweep from the attacking pane,
        // then separate and carry a red wake past the point of impact.
        float lengthX=k==cut ? 5.55 : k==evade ? 4.57 : 2.25;
        float sweep=u*(.38+.62*f);
        float w=.065+.38*width*(1.-.64*b);
        p.x=-side*(sweep-(k==cut ? .1 : k==evade ? .21 : .5))*lengthX;
        p.y=(.57-sweep)*(k==evade ? .36 : 1.35)+v*w+.14*b;
        p.z=.65*sin(3.14159*u)+b*.42;
        vFade*=smoothstep(0.,.22,width)*(1.-.48*b);
      }
    } else {
      float a=piece.y, speed=piece.z, seed=piece.w;
      float seconds=flow.w*t;
      vec2 ray=vec2(sin(a),cos(a));
      p*=1.-smoothstep(.36,.98,t);
      if (k==vanish || k==portal) {
        float reach=k==portal ? .73*f : .15+1.31*f;
        p*=1.54;
        p.yz=turn(a+t*6.)*p.yz;
        p.xy=turn(seed*17.-9.*t)*p.xy;
        p.xz+=ray*(.17+reach*speed);
        p.y+=1.74*(seed-.5)+seconds*(2.62*speed-4.9*seconds);
        if (k==portal) p.x-=side*speed*f;
      } else {
        // Short, hot pieces stretch along the impact vector, then cool
        // and drop as individual mirror chips.
        float radius=k==split ? 5.3 : k==clash ? 3.3 : 1.94;
        p.x*=1.+speed*(3.-2.*t);
        p.yz=turn(seed*12.+seconds*16.)*p.yz;
        p.x+=k==warn ? (1.-t)*1.6 : (.09+.68*speed)*radius*(1.-exp(-3.4*t));
        p.xy=turn(a)*p.xy;
        p.yz=turn((seed-.5)*2.68)*p.yz;
        p.y+=k==warn ? 0. : seconds*((k==split ? 4.37 : 1.42)-4.9*seconds);
        if (k==cut) p.x-=side*(.78+2.83*seed)*f;
        if (k==warn || k==evade) vFade*=.46*step(.62,speed);
      }
    }
    p.yz=turn(-1.04*flow.z)*p.yz;
    vPoint=origin.xyz+vec3(0.,h,0.)+p;
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,Ov=`
  ${Hd}
  void main(){
    float k=vBurst.x,t=vBurst.y,layer=vBurst.z,seed=vBurst.w;
    vec3 gold=vec3(1.78,.63,.092), white=vec3(1.75,1.36,1.08);
    vec3 ruby=vec3(1.5,.025,.006), ice=vec3(.21,.7,1.34);
    vec3 hue=k==clash ? gold : k==vanish || k==evade ? ice : ruby;
    float alpha=vFade;
    vec3 c;
    if (layer==0.) {
      vec2 q=abs(vLocal);
      float r=length(q);
      float shaft=exp(-q.x*73.-q.y*3.6);
      float ray=exp(-q.y*112.-q.x*2.8);
      float hot=exp(-r*12.);
      float flare=ray+shaft+hot;
      float veil=exp(-r*4.9);
      float fade=exp(-t*(k==portal || k==warn ? 2.4 : 6.5));
      c=hue*(.47+veil*1.19)+white*flare*3.2;
      alpha*=min(1.,(veil+flare*2.)*fade)*(1.-smoothstep(.7,1.,r));
    } else if (layer<3.) {
      float v=abs(vLocal.y);
      float aa=clamp(fwidth(v)*.62,.015,.57);
      float edge=1.-smoothstep(.02,.058+aa,v);
      float halo=exp(-4.*v);
      float thread=1.-smoothstep(.009,.021+aa,abs(vLocal.y+.27));
      float glare=exp(-abs(vLocal.x-t*1.8)*18.)*(1.-uReduced);
      c=hue*(.28+1.6*halo+.6*glare)+white*(2.*edge+.48*thread);
      alpha*=min(1.,.67*halo+edge+.29*thread);
    } else {
      vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray=reflect(normalize(vPoint-cameraPosition),n);
      float glint=pow(max(0.,dot(ray,vec3(-.35,.73,.58))),17.);
      float shine=pow(abs(ray.y),7.);
      float heat=(.26+.74*seed)*exp(-3.1*t);
      c=ice*(.042+.32*shine)+mix(hue,gold,seed)*(.26+heat)+white*(glint*4.+heat);
      if (k!=vanish) alpha*=smoothstep(-.1,.02,vPoint.y);
    }
    if (alpha<.004) discard;
    gl_FragColor=vec4(c,alpha);
    ${ge}
  }`;function qv(t,e){let{geometry:i,still:a}=Wv(),{origin:r,flow:o}=i.attributes,l={value:0},s=new Ae(i,new Le({vertexShader:Bv,fragmentShader:Ov,uniforms:{uReduced:l},transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0}));s.name="Morrow | Pursuit glass",i.instanceCount=0,s.visible=s.frustumCulled=!1,s.renderOrder=4,t.add(s);let n=jv(e),c=[],u,d,p,f=(h,m)=>{let v=h?.tier==="hard";if(u&&(!v||u!==h||h.clock<d)&&(n.reset(),s.visible=!1,i.instanceCount=c.length=0,u=p=void 0),!v)return;u=h,d=h.clock;let g=h.fx,x=g&&g!==p&&Object.hasOwn(mn,g.kind);if(x){c.length===Yd&&c.shift();let y=h.stage==="fall"||h.stage==="miss"&&h.drop>0,k={...g};g.kind==="clash"?y?k.x+=g.side*.68:k.z-=.68:g.kind==="cut"&&h.stage==="clash"?(k.x+=g.side*2.1,k.z+=.84):g.kind==="warn"&&y&&h.rival&&(k.x=h.rival.x,k.y=h.rival.y,k.z=h.rival.z),c.push({fx:k,air:y,z:h.player.z}),p=g}n.update(h,x?g:null);let w=0;for(let y of c){let{fx:k,air:b,z:M}=y,P=mn[k.kind],z=(d-k.at)/P;z>=1||(c[w]=y,r.setXYZW(w,k.x,k.y,k.z+(b?h.player.z-M:0),Ud.indexOf(k.kind)),o.setXYZW(w,z,k.side||1,+b,P),w++)}i.instanceCount=c.length=w,s.visible=!!w,w&&(l.value=m?1:0,i.setDrawRange(0,m?a:i.index.count),r.needsUpdate=o.needsUpdate=!0)};return f.dispose=()=>{n.dispose(),s.removeFromParent(),i.dispose(),s.material.dispose()},f}function $v(){return{steps:[],recent:[],best:[],score:-1}}function Zd(t,e){let{x:i,y:a,z:r,yaw:o,clip:l,time:s,pitch:n,loop:c,trail:u,weapon:d,secondary:p}=e;return{tick:t.state.frame,x:i,y:a,z:r,yaw:o,clip:l,time:s,pitch:n,loop:c,trail:u,weapon:d,secondary:p}}function Gv(t,e,i){let a=t.book;if(a){if(i.held||i.ultimate||i.action?.id==="hurt"){a.steps.length=a.recent.length=0;return}a.steps.push(Zd(e,i)),a.steps.length>54&&a.steps.shift()}}var Ya=(t,e=t.hits[0])=>t.frames[e.frame].tick;function Nv(t,e){let i=t.book;if(!i)return;let{recent:a}=i,r=a.at(-1);if(e.pane<0){a.length=0;return}if(r){let l=Ya(e)-Ya(r,r.hits.at(-1));(l<1||l>145)&&(a.length=0)}a.push(e),a.length>3&&a.shift();let o=a.reduce((l,s,n)=>l+80+Math.min(120,s.damage)+(n&&a[n-1].weapon!==s.weapon?65:0)+(s.outcome==="hit"?28:0)+Math.min(12,s.hits.length*3),0);o>=i.score&&(i.best=a.slice(),i.score=o)}var Yv={x:0,z:0},Zl=390,Xd=.25,_l=2.65;function Kd(t){t.book&&(t.phrase=t.book.best,t.book=null)}function mr(t,e,i,a){let r=a?.lane??e;t.emit("morrow",e,r.x,1,r.z,{cue:i,pane:a?.pane??-1,note:a?.index??0,site:{x:r.x,z:r.z}})}function Uv(t,e){let i=t.phrase,a=e==="easy",r=e==="nightmare",o=a?47:r?31:36,l=Ya(i[0]),s=Math.max(113,l-i[0].frames[0].tick+48),n=i.map((c,u)=>{let d=s+Ya(c)-l,p=s+Ya(c,c.hits.at(-1))-l,f=Ya(c)-c.frames[0].tick;return{index:u,move:c,pane:c.pane,broken:t.panes[c.pane].broken,show:Math.max(15,d-Math.max(o+39,f+23)),lock:d-o,at:d,until:p,angle:a?-.64:[-1.02,1.02,-.34][u],next:0,pulse:-100,trap:!1}});if(n.every(c=>c.broken))for(let c of n)c.show=6+8*c.index,c.at=c.lock=c.until=c.show+1;else if(r){let c=n.at(-1),u=c.until+42;n.push({index:n.length,pane:-1,trap:!0,broken:!1,show:c.lock,lock:u-32,at:u,until:u,pulse:-100,side:t.habit})}return n}function Hv(t,e,i){let a=e.mind,r=Uv(a,t.rules.tier);a.perfect={frame:0,beats:r,end:r.at(-1).until+39,yaw:ee(i,e),locked:i.locked,hits:0,easy:t.rules.tier==="easy"},a.phrase=a.recording=a.flying=a.chain=null,a.roll=null,a.read=a.serial,e.stun=e.y=e.trail=0,e.solid=e.present=!1,i.target=null,i.locked=!1,wt(e,i),mr(t,e,"perfectStart")}function vn(t,e){let i=t.lane;i.yaw=ee(i,e),i.travel=oe(i,e);let a=i.travel+(t.move?.hits[0].reach>6?6.2:3.45);i.endX=i.x+a*ce(i.yaw),i.endZ=i.z+a*re(i.yaw)}function Zv(t,e,i,a){let r=(ze(a.x,a.z)>Wt-5?ee(a,Yv):t.yaw)+(e.angle??0),o=t.easy&&t.beats[0].lane,l=e.lane={x:o?.x??a.x+5.2*ce(r),z:o?.z??a.z+5.2*re(r),width:e.trap?1.39:e.move.hits[0].reach>6?.91:t.easy?1.05:1.19};if(e.trap){l.x=i.x,l.z=i.z;let s={x:a.x-3.48*e.side*re(t.yaw),z:a.z+3.48*e.side*ce(t.yaw)};qe(s,Wt),vn(e,e.side?s:a)}else qe(l,Wt),vn(e,a)}function Xv(t,e,i,a){let r=t.beats.filter(o=>o!==e&&!o.broken&&o.lock<=t.frame&&o.until>=t.frame).map(o=>o.lane);r.push(e.lane),!Nl(a,i,r,[],2.15)&&(e.lane.width*=.72,Nl(a,i,r,[],2.15)||(e.broken=!0))}function h0(t,e,i,a,r,o){r.pulse=a.frame,mr(t,e,"perfectCut",r);let{lane:l,move:s}=r;if(o?.bolt&&t.emit("bolt",e,l.x+ce(l.yaw)*l.travel,1.25,l.z+re(l.yaw)*l.travel,{...o.bolt,weapon:s.weapon}),r.resolved||!md(l,i))return;let n=r.trap?120:{easy:52,hard:72,nightmare:90}[t.rules.tier]+(o?.heavy?8:0),c=Mr(t,i,{source:e,power:n,parry:!0});if(c!=="immune"){if(r.resolved=c,r.trap&&c==="parried"){let u=e.mind;e.present=e.solid=!0,i.target=e.id,i.locked=a.locked,u.resumed=i.clock,u.openUntil=Math.max(u.openUntil,e.clock+_l),u.deadline=Math.max(u.deadline,e.clock+_l+.9),u.fragmentAt=e.clock+_l+1.2,e.floor=u.splits<2?.18*e.maxHealth:1,mr(t,e,"perfectEnd");return}c==="hurt"&&(a.hits++,i.action?.id==="hurt"&&wt(i,l)),c==="evaded"&&mr(t,e,"evade",r)}}function Kv(t,e,i,a){let r=i.beats.at(-1);if(!r.trap||i.frame<r.show){wt(t,e,.16),Xt(t,et.idle,a);return}let o=r.lane,l=i.frame-r.at;if(r.broken||l>23){t.present=!1,wt(t,e,.19),Xt(t,et.idle,a);return}if(t.yaw=o.yaw,l<-15){Xt(t,et.idle,a);return}t.present=!0;let s=Ce((l+15)/19)*Math.max(0,o.travel-.65);t.x=o.x+s*ce(o.yaw),t.z=o.z+s*re(o.yaw),qe(t,Wt),ae(t,"combo_attack_01_02",.274+l*a),t.trail=l>=-8&&l<=10?1:0}function Vv(t,e,i){let a=e.mind.perfect,r=++a.frame;for(let o of a.beats)r<o.show||r>o.until||(r===o.show&&(Zv(a,o,e,i),mr(t,e,o.broken?"perfectGap":o.trap?"perfectTrap":"perfectDraw",o)),!o.broken&&(r<=o.lock&&!o.side&&vn(o,i),r===o.lock&&(Xv(a,o,e,i),mr(t,e,o.broken?"perfectGap":"perfectLock",o))));Kv(e,i,a,t.tick);for(let o of a.beats)if(!(o.broken||r<o.at||r>o.until)){if(o.trap)h0(t,e,i,a,o);else{let l=o.move;for(;o.next<l.hits.length&&r-o.at===Ya(l,l.hits[o.next])-Ya(l);){let s=l.hits[o.next++];if(h0(t,e,i,a,o,s),t.result||!e.mind.perfect)return!1}}if(t.result||!e.mind.perfect)return!1}return r<a.end?!1:(e.present=e.solid=!0,i.target=e.id,i.locked=a.locked,mr(t,e,"perfectEnd"),!0)}var m0="04_Run/02_Run_Combat/",Jv="idle_combat";function zi(t,e,i,a=Jv){let r="morrow_"+t;return{id:r,clip:kr(r),source:"Nodachi/Animations/Sequence/"+e+"_Seq.fbx",end:i,fallback:a}}var hi={sprint_stop:zi("sprint_stop",m0+"11_Run_Combat_Fast/01_RM/AS_Run_Combat_Fast_Stop",1.05),brake:zi("brake",m0+"01_Run_Combat_F_0/01_RM/AS_Run_Combat_Stop_F_0",1.5167),turn_l:zi("turn_l","09_Turn/02_Turn_Combat/AS_Turn_Combat_90_L",.7667),turn_r:zi("turn_r","09_Turn/02_Turn_Combat/AS_Turn_Combat_90_R",.7667),settle:zi("settle","03_Walk/02_Walk_Combat/06_Walk_Combat_B_180/01_RM/AS_Walk_Combat_Stop_B_180",1.0833),brace_walk:zi("brace_walk","03_Walk/03_Walk_Block/05_Walk_Block_B_180/01_RM/AS_Walk_Block_Loop_B_180",1.0667,"walk_combat_loop_b_180"),break_guard:zi("break_guard","08_Hit/14_Block/AS_Block_Hit_Break",1.0167,"hit_combat_f"),dismiss:zi("dismiss","01_Idle/02_Idle_Combat/AS_Idle_Combat_to_Idle",1.1),flourish:zi("flourish","02_Attack/10_Buff/AS_Buff",1.6)},pl="08_Hit/14_Block/",Qv="02_Attack/17_Parry_Counter_Attack/";function Mo(t,e,i,a="parry_l"){let r="morrow_"+t;return{id:r,clip:kr(r),source:"Nodachi/Animations/Sequence/"+e+"_Seq.fbx",end:i,fallback:a}}var Sr=[Mo("block_start",pl+"AS_Block_Start",.5167),Mo("block_hit",pl+"AS_Block_Hit",.85),Mo("block_end",pl+"AS_Block_End",.6),Mo("parry_r",pl+"AS_Parry_R",1.1),Mo("parry_counter_l",Qv+"AS_Parry_Counter_L",1.85,"parry_counter_r")],[fl,v0,e2,Vd,t2]=Sr;function Jd(t,e,i,a){let r=a&&!e.ranged&&e.eta>=4&&e.eta<=9;return{parry:r,side:i,ranged:e.ranged,start:t.ticks,contacts:0,heavyHits:0,last:-1,active:r?9:e.ranged?32:18,spent:!1,turned:!1,hitStart:0}}function mc(t,e,i){let a=e.ticks-i.start,r=a*t.tick;if(i.parry&&i.turned)ae(e,i.side>0?Vd.clip:"parry_l",(e.ticks-i.last-(i.side>0?1:0))*t.tick);else if(i.last>=0){let o=(e.ticks-i.last)*t.tick;!i.spent&&o>.25?ae(e,fl.clip,fl.end):ae(e,v0.clip,Math.min(v0.end,(i.hitStart??0)+o))}else a<=i.active?ae(e,fl.clip,Math.min(fl.end,r)):ae(e,e2.clip,(a-i.active)*t.tick);return i.turned?e.ticks>=i.last+4:a>=i.active+(i.contacts?7:13)}var g0=t=>t.side>0?{clip:"parry_counter_r",at:.2,windup:Vd.clip,offset:3}:{clip:t2.clip,at:.15,windup:"parry_l",offset:4};function a2(t,e,i,a,r){let o=e.ticks+1-r.start;if(o<(r.parry?4:3)||o>r.active||r.spent||re(ee(e,i)-e.yaw)<(r.parry?.54:.34))return!1;let l=a.ranged;if(!l&&(i.y>1.7||a.area))return!1;if(!r.parry&&!l&&a.heavy&&(r.heavyHits??0)>=1)return r.spent=!0,r.active=o,!1;let s=r.parry&&!l&&oe(e,i)<=3.55,n=r.last;return r.turned=s,r.last=e.ticks,r.contacts++,!l&&a.heavy&&(r.heavyHits=(r.heavyHits??0)+1),r.hitStart=l&&r.contacts>1&&n>=0&&e.ticks-n<16?.05:.02,r.spent=s||(l?r.contacts>=3:r.contacts>=2),r.spent&&(r.active=o),t.emit("morrow",e,e.x+.51*ce(e.yaw),1.37,e.z+.51*re(e.yaw),{cue:l?"deflect":s?"turnblade":"brace",yaw:e.yaw,side:r.side}),!0}var i2=[0,.5025,.9941,1.4732,1.9386,2.3887,2.8221,3.2374,3.633,4.0076,4.3597,4.6879,4.9907,5.2666,5.5143,5.7323,5.919],r2=[0,.5226,1.0477,1.5336,1.9386,2.2968,2.6665,3.0427,3.4205,3.795,4.1611,4.5138,4.8482,5.1594,5.4422,5.6918,5.9032,6.0713,6.196],o2=["F_0","F_L_45","L_90","B_L_45","B_180","B_R_45","R_90","F_R_45"],fs=o2.map((t,e)=>{let i="nodachi_dodge_combat_"+t.toLowerCase();return{id:i,bearing:t,clip:kr(i),end:1.4,root:e===0||e===2||e===6?i2:r2}}),l2=3.42,s2=6;function x0(t,e){let i=t.root,a=ne(e*30-s2,0,i.length-1),r=Math.min(Math.floor(a),i.length-2);return De(i[r],i[r+1],a-r)/i.at(-1)}function Qd(t,e,i,a){let r=i-t.x,o=a-t.z,l=e.x-t.x,s=e.z-t.z,n=l*r+s*o;if(n<=0)return!0;let c=Math.min(1,n/(r*r+o*o));return ze(l-c*r,s-c*o)>=t.radius+e.radius}function gi(t,e,i,a,r){let o=fs[a];if(!o)return null;let l=r?.fullStride&&a===0?o.root.at(-1):l2,s=e.yaw+a*mt/4,n=e.x+ce(s)*l,c=e.z+re(s)*l;return ze(n,c)>t.rules.ring-e.radius||!Qd(e,i,n,c)?null:{dir:a,clip:o.clip,frame:0,frames:Math.round(.55/t.tick),x:e.x,z:e.z,endX:n,endZ:c}}function n2(t,e,i,a){let r=fs[a.dir],o=r.end*++a.frame/a.frames;ae(e,a.clip,o);let l=x0(r,o),s=l>0&&x0(r,o-r.end/a.frames)<1;if(s){let n=De(a.x,a.endX,l),c=De(a.z,a.endZ,l);!a.blocked&&!Qd(e,i,n,c)&&(a.blocked=!0),a.blocked||(e.x=n,e.z=c)}if(l>0){let n=(s?8.4:6.4)*t.tick;e.yaw+=ne(ht(e.yaw,ee(e,i)),-n,n)}return a.frame>=a.frames}var e1={shove_a:{last:100,contact:17,spacing:.9428},shove_v:{last:40,contact:17,spacing:.9428,forward:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-.0046,-.018,-.0397,-.0689,-.1051,-.1476,-.1959,-.2493,-.3072,-.3691,-.4342,-.5019,-.5717,-.643,-.715,-.7873,-.8592,-.93,-.9992,-1.0662,-1.136,-1.2122,-1.2888]},tackle_a:{last:48,contact:31,spacing:5.2134,forward:[0,.1387,.2773,.416,.5546,.6933,.8319,.9706,1.1092,1.2479,1.3865,1.5252,1.6638,1.8025,1.9411,2.0798,2.2185,2.3571,2.4958,2.6344,2.7731,2.9117,3.0504,3.189,3.3277,3.4683,3.6206,3.7942,3.9932,4.2142,4.4455,4.667,4.8592,5.0442,5.2264,5.4047,5.5782,5.7458,5.9067,6.06,6.2052,6.3416,6.469,6.5871,6.6961,6.7961,6.8874,6.9706,7.0473],lateral:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-5e-4,-.005,-.0175,-.0403,-.0714,-.1046,-.1303,-.1408,-.1474,-.1524,-.1555,-.1565,-.1556,-.1525,-.1475,-.1407,-.1325,-.123,-.1128,-.1021,-.0915,-.0812,-.0717,-.0631]},tackle_v:{last:48,contact:31,spacing:5.2134,forward:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1e-4,-.0013,-.0059,-.017,-.0371,-.0669,-.1038,-.1418,-.1854,-.2363,-.2943,-.3593,-.4311,-.5092,-.5929,-.6815,-.7742,-.8702,-.9684,-1.0681,-1.1682,-1.2681,-1.3669,-1.4655],lateral:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-2e-4,-.0021,-.0084,-.0205,-.037,-.0537,-.0642,-.0644,-.0626,-.0607,-.0585,-.0562,-.0537,-.0512,-.0487,-.0462,-.0438,-.0416,-.0396,-.0379,-.0365,-.0356,-.0351,-.0351]}},c2=Object.keys(e1);function _r(t,e=0){let{last:i,spacing:a,contact:r,forward:o,lateral:l}=e1[t],s=ne(e*30,0,i),n=Math.min(Math.floor(s),i-1),c=u=>u?De(u[n],u[n+1],s-n):0;return{clip:kr("morrow_"+t),end:i/30,contact:r/30,spacing:a,forward:c(o),lateral:c(l),yaw:0}}var gn={slide:{forward:[0,.2049,.4191,.6314,.8193,.9764,1.1442,1.3201,1.5008,1.6891,1.8731,2.0463,2.2064,2.3528,2.4925,2.6126,2.7027,2.7842,2.8423,2.8785,2.8978,2.8987]},pivot:{forward:[0,.0944,.1833,.2741,.3598,.4258,.4742,.5191,.5633,.6103,.6627,.7233,.7921,.8527,.9068,.9552,.9941,1.0282,1.0583,1.0583],lateral:[0,.0095,.0224,.0409,.056,.0571,.0437,.0286,.0126,-.0089,-.0403,-.0868,-.1566,-.2383,-.325,-.4161,-.5105,-.6139,-.7212,-.7212],yaw:[0,-.014,-.0539,-.1164,-.1982,-.2963,-.4072,-.5279,-.655,-.7854,-.9158,-1.0429,-1.1636,-1.2745,-1.3726,-1.4544,-1.5169,-1.5568,-1.5708,-1.5708]},push:{forward:[0,-.3851,-.7965,-1.2084,-1.5638,-1.8544,-2.1122,-2.3423,-2.5488,-2.693,-2.8079,-2.9659,-3.254,-3.5419,-3.6934,-3.7805,-3.8265,-3.8523,-3.8702,-3.8722,-3.9171,-3.9431,-3.9658,-3.951,-3.9783,-4.0065,-4.0346,-4.0622,-4.0895,-4.1176,-4.1461,-4.1477,-4.161,-4.161],lateral:[0,.028,.0223,.0115,.0043,.0026,.0027,.0039,.0063,.0095,-.0367,-.0324,-.0268,-.0233,-.023,-.027,-.0277,-.027,-.029,-.0379,-.0103,-.016,-.0276,-.0213,-.0188,-.0197,-.021,-.0224,-.0252,-.0301,-.0346,-.0316,-.0378,-.0378]},prone:{forward:Array(32).fill(0)},rise:{forward:[0,-.0144,-.0163,-.0169,-.0173,-.0176,-.0178,-.0179,-.0182,-.0187,-.019,-.0189,-.018,-.0146,-.0064,.0077,.0243,.0371,.0434,.0464,.049,.0539,.064,.0796,.0985,.1196,.1421,.1649,.1871,.2108,.2371,.2639,.2888,.3094,.3233,.3259,.318,.3058,.2954,.293,.299,.309,.3214,.3349,.348,.3591,.367,.3709,.3721,.3713,.3695,.3678,.367,.367],lateral:[0,.0407,.0393,.0392,.0393,.039,.038,.0359,.0312,.0237,.0155,.0087,.0056,.0165,.033,.0421,.0501,.06,.0759,.0961,.1152,.1276,.1281,.1137,.0883,.0571,.0253,-.0018,-.0189,-.0256,-.0259,-.0213,-.0136,-.0047,.0037,.0142,.0283,.0431,.0554,.0622,.0633,.0615,.0577,.0527,.0475,.0429,.04,.0386,.0379,.0378,.0379,.038,.0378,.0378]},roll:{forward:[0,-.0292,.0116,-.0103,-.0655,-.2077,-.3145,-.4998,-.6997,-.895,-1.0948,-1.2783,-1.4207,-1.5366,-1.6317,-1.7121,-1.7912,-1.8706,-1.9424,-1.9986,-2.0312,-2.0327,-2.0087,-1.9701,-1.9278,-1.8928,-1.8928],lateral:[0,-.0659,-.0658,-.0608,-.0562,-.0497,-.042,-.031,-.0114,.0106,.0512,.0446,.0561,.0678,.0792,.0902,.0965,.1022,.1063,.1075,.1047,.0965,.0838,.0684,.0525,.0378,.0378]}},u2=[...Object.keys(gn),...c2];function va(t,e=0){if(!gn[t])return _r(t,e);let{forward:i,lateral:a,yaw:r}=gn[t],o=i.length-1,l=ne(e*30,0,o),s=Math.min(Math.floor(l),o-1),n=c=>c?De(c[s],c[s+1],l-s):0;return{clip:kr("morrow_"+t),end:o/30,forward:n(i),lateral:n(a),yaw:n(r)}}var d2={left:{launch:3,through:12,floor:24,travel:[0,.0853,.1729,.2618,.3483,.4366,.5195,.5923,.6486,.7037,.7576,.8111,.8672,.9479,1.0625,1.2099,1.3814,1.569,1.7709,1.9788,2.1801,2.3676,2.5352,2.6716,2.7697,2.8265,2.8739,2.9147,2.9525,2.999,3.0514,3.1088,3.1688,3.2324,3.297,3.3506,3.3966,3.4366,3.4751,3.5124,3.5491,3.5864,3.6238,3.6613,3.6613]},right:{launch:14,through:22,floor:34,travel:[0,.0603,.126,.1977,.2798,.3718,.4666,.5562,.6317,.697,.7592,.8258,.8961,.9703,1.0438,1.1648,1.2916,1.4156,1.5299,1.6586,1.7883,1.9153,2.0479,2.186,2.3289,2.4504,2.5761,2.7026,2.8253,2.9565,3.089,3.2221,3.3565,3.4886,3.6047,3.6632,3.7025,3.7357,3.7723,3.8087,3.848,3.8858,3.9248,3.9663,4.009,4.0538,4.0978,4.1406,4.1814,4.2193,4.2552,4.2552]}};function oo(t,e=0){let{launch:i,through:a,floor:r,travel:o}=d2[t],l=o.length-1,s=ne(e*30,0,l),n=Math.min(Math.floor(s),l-1);return{clip:kr("morrow_wall_"+t),launch:i/30,through:a/30,floor:r/30,end:l/30,forward:De(o[n],o[n+1],s-n)-o[a]}}function y0(t,e,i,a,r=-1,o,l){let s=!!a,n=new WeakSet,c={value:1};function u(p){p.isMesh&&(p.castShadow=!0);let{material:f}=p;if(!f||n.has(f))return;n.add(f),$f(f,c);let h=f.onBeforeCompile,m=f.customProgramCacheKey();f.customProgramCacheKey=()=>m+(s?".image":".runner"),f.onBeforeCompile=(v,g)=>{h.call(f,v,g),v.uniforms.beneath=i,v.uniforms.imageSlot={value:r+2};let x=`varying float gearHeight;
`;v.vertexShader=x+`uniform float beneath, imageSlot;
`+v.vertexShader.replace("#include <project_vertex>",`
        gearHeight = (modelMatrix * vec4(transformed,1.)).y;
        #include <project_vertex>
        if (beneath > .5 && ${s?"(beneath < 1.5 || beneath == imageSlot) && cameraPosition.y > 0.":"cameraPosition.y < 0."})
          gl_Position = vec4(2.,2.,2.,1.);
      `),s&&(v.uniforms.lureRow=o,v.vertexShader=`uniform float lureRow;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          if (imageSlot == lureRow + 2. && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);`),v.uniforms.echoFloor=a,v.fragmentShader=x+`uniform float echoFloor;
`+v.fragmentShader.replace("#include <alphatest_fragment>",`if (gearHeight < echoFloor-.0001) discard;
#include <alphatest_fragment>`))}}t.addEventListener("childadded",({child:p})=>{p.traverse(u),l?.(p)});function d(p,f,h,m){return p.bare?(t.visible=!1,p.previewClip=p.projectileClip=null,Gf.bare):(c.value=p.opacity??1,t.visible=c.value>0,e(p,f,h,m))}return d.dispose=()=>{e.dispose(),t.removeFromParent()},d}async function t1(t,e,i,a){let r={};if(i!==!1)try{let[l,s]=await bf(e);if(l.count!==t.count||l.stride!==t.stride)throw new Error("Motion rig mismatch");r=Cf(l,s)}catch(l){i&&console.warn(e+" unavailable, using native Solo clips.",l)}let o={};for(let[{clip:l,end:s},n]of a){let c=r[l],u=typeof n=="string"?t.clips[n]:n;o[l]=c&&Math.abs(c.seconds-s)<1e-4?c:u}return o}function p2(t){let e=["left","right"].map(i=>[oo(i),"roll_combat_f_0"]);return t1(t,"morrow-walls",import.meta.morrowWalls,e)}var f2={push:"hit_combat_f",prone:"hit_combat_f",rise:"roll_combat_f_0",roll:"roll_combat_f_0",slide:"roll_combat_f_0",pivot:"run_combat_loop_f_r_45",shove_a:"parry_counter_r",shove_v:"hit_combat_f",tackle_a:"run_attack_01",tackle_v:"hit_combat_f"};function h2(t){let e=u2.map(i=>[va(i),f2[i]]);for(let i of[...Sr,...Object.values(hi)])e.push([i,i.fallback]);for(let[i,a]of fs.entries()){let r=t.clips[Oc.tracks[Oc.jog[i]].clip];e.push([a,r?{...r,seconds:a.end}:"roll_combat_f_0"])}return t1(t,"morrow-interactions",import.meta.morrowInteractions,e)}var a1=class extends gf{lureRow={value:-1};beneath={value:0};echoFloor={value:Ke};get standalone(){return!1}async readTechniques(){let t=await Promise.all([kf(this.hero),p2(this.hero),h2(this.hero)]);Object.assign(this.hero.clips,...t)}bindProps(t,...e){let i=new Yt;return t.add(i),this.heroGear=i,y0(i,super.bindProps(i,...e),this.beneath)}setEchoCoat(t){this.onEchoGear=t;let e=this.echoGear?.[0]?.group;e&&t&&e.traverse(t)}prewarmEcho(t){if(!this._echoBind||!this._echoInfo)return;let e=this._echoInfo,i=e.count+(e.sockets?.length??0),a=new Float32Array(i*12);for(let l=0;l<i;l++)a[l*12]=a[l*12+5]=a[l*12+10]=1;let r=new St,o={id:2,x:0,y:0,z:0,yaw:0,time:0,loop:!0,opacity:1,base:new me,tip:new me,shield:new me,normal:new me,up:new me,hips:new me,chest:new me,leftHand:new me,rightHand:new me,leftTip:new me,rightTip:new me};for(let l of t){let s=Jt.weapons.get(l);!s||!e.clips[s.idle]||(o.weapon=l,o.secondary=null,o.clip=s.idle,this._echoBind(o,a,0,r))}this.echoGear?.[0]&&(this.echoGear[0].group.visible=!1)}bindEchoProps(t,e,i,a){let r=this.echoGear=[];this._echoInfo=e;let o=(l,s,n,c)=>{if(!r[n]){let u=new Yt;t.add(u);let d=super.bindProps(u,e,i,a,null,()=>!0),p=n===0?f=>this.onEchoGear?.(f):null;r[n]={group:u,present:y0(u,d,this.beneath,this.echoFloor,n,this.lureRow,p)}}return r[n].present(l,s,n,c)};return this._echoBind=o,o.commit=(l,s)=>{for(let n=0;n<r.length;n++){let c=r[n].group;n<l?c.scale.copy(s.scale):c.visible=!1}},o.dispose=()=>{for(let{present:l}of r)l.dispose()},o}},m2={vertexShader:`
    varying vec3 face, facet, eye;
    void main() {
      face = position;
      facet = normalMatrix*normal;
      vec4 view = modelViewMatrix*vec4(position,1.);
      eye = -view.xyz;
      gl_Position = projectionMatrix*view;
    }`,fragmentShader:`
    uniform float time, gather, loose;
    varying vec3 face, facet, eye;
    float line(float d,float size){
      return 1.-smoothstep(size,size+max(.002,fwidth(d)),abs(d));
    }
    float ripple(float radius, float t) {
      float u = clamp(t,0.,1.);
      return line(radius-u*1.24,.008)*sin(3.14159*u);
    }
    void main() {
      vec3 n = normalize(facet);
      vec3 r = reflect(-normalize(eye),n);
      vec2 p = face.xy;
      float rad = length(p);
      float arc = atan(p.y,p.x);
      vec3 gold = vec3(1.,.52,.17);
      vec3 moon = vec3(.57,.8,1.);
      vec3 light = .004*moon+.035*moon*(1.-rad);
      // Eight tall facets folded around one horizon.
      float sector = mod(arc+.392699,.785398)-.392699;
      float size = .78-.24*gather;
      vec2 pane = abs(vec2(sector*rad,rad-size));
      float edge = max(pane.x-.067,pane.y-.166);
      light += mix(moon,gold,gather)*(line(edge,.003)*.83+.14*step(edge,0.))*(1.-.67*gather);
      float disc = .13+.105*gather+.063*loose;
      float rim = rad-disc;
      light += mix(moon,gold,loose)*(.71*exp(-14.*abs(rim))+line(rim,.009)*1.88);
      light *= smoothstep(-.012,.001,rim);
      light += gold*(ripple(rad,time-18.2)+ripple(rad,time-19.34))*1.95;
      light += moon*(.08+.69*loose)*line(p.y-.025*sin(19.*p.x),.004)*smoothstep(.18,.65,rad);
      float sky = max(0.,dot(r,normalize(vec3(-.58,.64,.67))));
      light += vec3(.67,.81,1.)*(pow(sky,65.)*1.65+.37*pow(sky,12.));
      light += gold*pow(rad,9.)*(.21+.1*sin(32.*arc));
      gl_FragColor = vec4(light,1.);
      ${ge}
    }`};function Lo(t,e,i,a){let[r,o,l,s]=Ku[i],n=e+r*12;for(let c=0;c<3;c++){let u=n+4*c;a.setComponent(c,t[u]*o+t[u+1]*l+t[u+2]*s+t[u+3])}return a}function v2(t,e){let i=e,a=new Yt;a.name="Morrow | signet",a.visible=!1,t.add(a);let r={time:{value:0},gather:{value:0},loose:{value:0}},o=new Le({...m2,uniforms:r}),l=new Nc({color:12684631,roughness:.31,metalness:.57,emissive:4005384}),s=new Nc({color:1252400,roughness:.26,metalness:.4});function n(b,M,P=0){let z=new Ae(b,M);return z.position.z=P,a.add(z),z}let c=n(new As(.012,.0038,12,36),s);c.rotation.x=Math.PI/2,c.scale.z=1.64;for(let b of[-1,1]){let M=n(new As(.013,.0013,9,36),l);M.rotation.x=Math.PI/2,M.position.y=b*.005}let u=n(new Qn(.0168,.011,.014,8),l,.018);u.rotation.x=Math.PI/2,n(new As(.014,7e-4,8,48),s,.025);let d=n(new th(1,48,24),o,.024);d.scale.set(.0137,.0137,.005);let p=new me,f=new me,h=new me,m=new me,v=new me,g=new me,x=new St,w=new St;function y(b){if(a.visible=!!b&&!b.opening&&!b.done,!a.visible)return;let{tier:M,time:P}=b,z=M==="hard";r.time.value=z?P:0,r.gather.value=z?W(P,16,20):1;let S=r.loose.value=z?0:W(P,12.25,13.94)*(1-W(P,16.58,17.62));i.getMatrixAt(0,x);let L=i.userData.poseMap?.image.data;L?(Lo(L,0,"ring_01_l",h),Lo(L,0,"ring_02_l",m).sub(h).normalize(),Lo(L,0,"pinky_01_l",g),Lo(L,0,"middle_01_l",v).sub(g),f.crossVectors(v,m).normalize()):(h.set(.21,.884,.335),m.set(-.32,-.94,-.13).normalize(),f.set(.46,-.28,.84).normalize()),a.position.copy(h).addScaledVector(m,.014+.011*S).applyMatrix4(x),m.negate().transformDirection(x),f.transformDirection(x),v.crossVectors(m,f).normalize(),a.quaternion.setFromRotationMatrix(w.makeBasis(v,m,f)),p.copy(a.position).addScaledVector(f,d.position.z+d.scale.z),b.ring=p,b.ringNormal=f}function k(){a.removeFromParent();for(let b of a.children)b.geometry.dispose();for(let b of[s,l,o])b.dispose()}return{ring:p,ringNormal:f,update:y,rebind(b){i=b},dispose:k}}async function i1(t,e){let{hero:i}=t,a=e.filter(o=>!i.clips[Jt.weapons.get(o).idle]);if(!a.length)return;let{hero:r}=await Lh("cast/idles");if(r.stride!==i.stride)throw new Error("Mismatched party stances");await Promise.all(a.map(async o=>{let l=Jt.weapons.get(o).idle;lf(r,l,await cn("cast/stances/"+o+".poses")),i.clips[l]??=r.clips[l]}))}function w0(t,e,{lift:i,tap:a,glance:r},o){let l=t.userData.poseMap?.image;if(!l||!i&&!a&&!r)return;let s=l.data,n=e*l.width*4,c=new me;function u(p,f,h,m=1,v=2){Lo(s,n,p,c);let g=Math.cos(h),x=Math.sin(h);for(let w of f){let y=n+12*Ku[w][0],k=y+4*m,b=y+4*v;for(let M=0;M<4;M++){let P=M===3?c.getComponent(m):0,z=M===3?c.getComponent(v):0,S=s[k+M]-P,L=s[b+M]-z;s[k+M]=S*g-L*x+P,s[b+M]=S*x+L*g+z}}}if(r){let p=Math.PI/30*r,f=-.04*Math.abs(r),h=["neck_01","neck_02","head"];u("neck_01",h,f*.35),u("head",["head"],f*.65),u("neck_01",h,p*.35,2,0),u("head",["head"],p*.65,2,0)}i&&(u("neck_01",["neck_01","neck_02","head"],.18*i),u("head",["head"],.38*i)),a&&u("calf_l",["calf_l","foot_l","ball_l"],.36*a);let d=a?{...o,impactPose:{weight:1}}:o;t.userData.syncSkin?.(e,d)}function g2(t,e,i,a,r){let o=e,l=v2(t,o),s=Array.from({length:8},(L,C)=>Kr(113+C,"hero",0,0,0)),n=new St,c=new St().makeScale(-1,-1,1),u,d,p,f,h,m,v,g;function x(L,C){let{opening:A,time:R,move:_}=L,D=C[0],T=_?.frames;for(let I=0;I<8;I++){let j=Nd(L,I);if(j.opacity<=.001)continue;let E=s[I],O=I%2?1:-1;E.witnessIndex=I;let{x:B,y:H,z:X,opacity:K}=j,F=j.yaw+(L.reduced?0:(1-j.turn)*O*1.25);Object.assign(E,{x:B,y:H,z:X,yaw:F,displayYaw:F,opacity:K,previewTarget:!0});let Z=!A&&T?.length,N=_?.hits?.[0]?.frame??Math.floor((T?.length??0)*.62),$=R-(8.25+.27*(I>>1)),G=$+N/60,V=Math.round(G*60),le=Z?T[Math.max(0,Math.min(V,T.length-1))]:null,ie=le&&i.hero.clips[le.clip],U=A&&r?.length?r[I%2]:null;E.weapon=U??(ie?le.weapon??_.weapon??D.weapon:D.weapon),E.secondary=U?null:ie?E.weapon===_.secondary?_.weapon:_.secondary:D.secondary,E.impactPose=E.gripPose=null,E.flash=0;let te=Jt.weapons.get(E.weapon).idle,ve=R+.37*I;if(fr(E,te,ve,!0),ie){let Pe=G-(T.length-1)/60,Q=le.loop?0:Math.max(0,ie.seconds-le.time),se=W(Pe,Math.max(0,Q-.27),Q+.09),be=W(G,-.21,0)*(1-se);if(be>0){let Te=le.time+Math.min(Q,Math.max(0,Pe));if(fr(E,le.clip,Te,le.loop,(le.pitch??0)*be),be<1){let we=i.hero.clips[te];E.impactPose={clip:we,time:ve%we.seconds,weight:1-be},be<.5&&(E.gripPose=E.impactPose)}E.flash=Math.max(0,1-Math.abs(V-N)/12)*.61;let Re=W($,-.42,-.14)*(1-W($,.26,.79)),We=Number.isFinite(le.x)?Math.min(1.2,Math.hypot(le.x-T[0].x,le.z-T[0].z)):0,fe=L.reduced?0:We*(1-W(Pe,0,Math.min(.92,Q+.1)));E.yaw=E.displayYaw=F-.69*O*Re*be,E.x+=Math.sin(F)*fe,E.z+=Math.cos(F)*fe}}C.push(E)}}function w(L,C){let A=C[0];m||(m=r?.length===3?r:["bow","sword-shield","spear","scythe","greatsword"].filter(E=>E!==A.weapon&&E!==A.secondary&&Jt.weapons.get(E)).slice(0,3),i1(i,m).catch(E=>console.warn("Missing invitation stance",E)));let{time:R,x:_,z:D,yaw:T}=L,I=Math.cos(T),j=Math.sin(T);m.forEach((E,O)=>{let B=Jt.weapons.get(E).idle;if(!i.hero.clips[B])return;let H=R-5.5-O*.65,X=W(H,0,1.6)*(1-W(R,15.6+.4*O,17.4+.4*O));if(!X)return;let K=s[O],F=O%2?-1:1;K.witnessIndex=O;let Z=F*(O===2?3.8:1.86),N=O===2?.86:.16;K.x=A.x+I*Z+j*N,K.z=A.z-j*Z+I*N,K.y=0,K.yaw=K.displayYaw=Math.atan2(_-K.x,D-K.z)+F*(L.reduced?0:.88*(1-W(H,1.25,2.94))),Object.assign(K,{weapon:E,secondary:null,previewTarget:!0,opacity:X,flash:0,impactPose:null,gripPose:null}),fr(K,B,H+(E==="bow"?5.46:E==="spear"?9.48:E==="scythe"?7.41:0),!0),C.push(K)})}function y(L,C,A){let R=C[0],{opening:_,look:D,shadow:T,answer:I=0}=L,j;if(_&&L.tier==="nightmare"){let E=L.reduced?0:.64*(T??0);j=a({x:R.x,z:R.z-E,yaw:R.yaw,weapon:R.weapon},!1,A),j.time=R.time}else{if(!_&&!h){let{x:E,z:O}=L.origin??R,B=L.boss?Math.atan2(L.boss.x-E,L.boss.z-O):R.displayYaw??R.yaw;h={x:E,z:O,yaw:B}}j=a({..._?R:h,weapon:R.weapon,clip:_?R.clip:Jt.weapons.get(R.weapon).idle,time:_?R.time:L.time,loop:!_||R.loop},!1,A),_&&(j.footwork=R.footwork,j.displayYaw=R.displayYaw)}j.secondary=R.secondary,u=C.length-1,d=j,i.beneath.value=u+2,p=_?D:W(I,.42,.92),f=W(I,0,.16)*(1-W(I,.16,.26)),C.push(j)}let k=new me,b;function M(L){let C=o.userData.poseMap?.image.data;C&&(o.getMatrixAt(0,n),Nf(C,0,n,L.joint,L,0,k),o.setMatrixAt(0,n),b=i.echoGear[0]?.group,b?.position.copy(k))}function P(L,C,A){if(b?.position.set(0,0,0),b=null,g&&(g.scale.set(1,1,1),g.position.x=0),g=null,v=!1,u=-1,d=null,(!L||L.opening||!L.exit)&&(h=null),!L||L.done)return;L.tier==="hard"?(v=L.opening&&o.scale.y===-1,v&&(o.scale.y=1),x(L,C)):L.opening||w(L,C);let R=L.opening&&(L.release??0)<1;(L.exit||R&&(L.tier==="hard"||L.shadow>0))&&y(L,C,A)}function z(L){if(v){o.getMatrixAt(0,n);let C=2*n.elements[12];c.setPosition(C,0,0),o.setMatrixAt(0,n.premultiply(c)),g=i.echoGear[0]?.group,g&&(g.scale.set(-1,-1,1),g.position.x=C)}return L?.plant&&!L.done&&M(L.plant),L?.glance&&!L.done&&w0(o,0,{glance:L.glance},L.boss),u>=0&&w0(o,u,{lift:p,tap:f},d),l.update(L),d}function S(L){o=L,l.rebind?.(L)}return{prepare:P,finish:z,rebind:S,dispose:l.dispose,ring:l.ring,ringNormal:l.ringNormal}}var x2=[[-5.9,1.5,-2,1.25],[5.1,.18,1.75,-1.94],[2.9,3,-5.1,-.61]];function y2(t,e,i,a,r,o){let l=e,s=[],n=[],c,u,d,p,f,h;function m(w,y){let{recordTime:k}=w,b=t.userData.poseMap,M=Math.floor(k*60+1e-6);if(!b||M<=d)return;d=M;let{clip:P,time:z,loop:S,displayYaw:L,yaw:C,y:A,dashing:R,pitch:_,fallTime:D}=y,T=i.heroGear.children[0]?.children,I={at:k,clip:P,time:z,loop:S,yaw:L??C,actor:{y:A??0,dashing:!!R,pitch:_??0,fallTime:D??0},pose:b.image.data.slice(),plant:t.geometry.attributes.bootPlant?.getX(0)??Vu(y),anchors:T?.map(j=>j.visible?j.matrix.clone():null)};s.push(I),!p&&w.d>=6&&y.stepped&&(p=I),!f&&w.air?.time>=.42&&(f=I),!h&&w.player.dashing&&z>=.18&&(h=I)}function v(w){let y=0,k=s.length-1;for(;y<k;){let b=y+k+1>>1;s[b].at<=w+1e-6?y=b:k=b-1}return s[y]}function g(w,y,k){let{beat:b,t:M,player:P,traversal:z,bait:S}=w;(P!==c||w.recordingId!==u||b==="return"&&s.length)&&(c=P,u=w.recordingId,d=-1,p=f=h=null,s.length=0),n.length=0;let L=(C,A)=>{let R=k({...C,weapon:P.weapon,wardrobePose:A?.actor??C.wardrobePose});R.secondary=y[0].secondary,A&&(n[y.length-2]={frame:A,actor:R})};if(b==="arrival"||b==="rise"&&M<.72){let C=b==="rise"?M:0;a.value=.88,o.value=W(C,.19,.68),k({x:0,y:0,z:0,yaw:0,clip:"idle_combat",time:w.clock,loop:!0,opacity:1-W(C,.61,.72)})}else if(b==="replay"&&w.echo&&w.echoTime<w.recordTime+.4){l.scale.y=-1,r.value=.77;let C=w.echo,A=v(w.echoTime);L({x:C.x,y:C.y-4.8,wardrobePose:C,z:194-C.d,yaw:A?.yaw??C.yaw,opacity:1-W(w.echoTime-w.recordTime,0,.4),clip:A?.clip??C.clip,time:A?.time??C.time,loop:A?.loop??C.loop},A)}else if(b==="seal"&&S){r.value=1;let C=S.age-1.65,A=1-W(C,-.85,0),R=f??v((s.at(-1)?.at??0)*.53),_=z.plunge===z.jump?z.hold:null,D=C<-.85&&R?R:null;L({x:S.x,z:194-S.d,y:4.7*A,yaw:D?.yaw??Math.PI,opacity:W(C,-1.65,-1.43)*(1-W(C,.12,.49)),clip:D?.clip??(C<0?z.plunge:z.land),time:D?.time??(C<0?Math.min(C+.85,_??1/0):C+z.landTime),loop:D?.loop??(C<0&&_==null)},D)}else if(b==="suspend"){a.value=.68;let C=W(M,3.76,4.74),A=M-hr+.384;k({x:Math.min(0,-4+Math.max(0,M-1.52)*1.7475),y:0,z:-.8,yaw:Math.PI*.5+(3.25-Math.PI*.5)*C,opacity:W(M,0,.62)*(1-W(M,5.84,6.48)),clip:A>=0?qf[0]:null,time:A,loop:!1,smoothEcho:!0});let R=[p,h,f];for(let[_,[D,T,I,j]]of x2.entries()){let E=R[_]??v((s.at(-1)?.at??0)*(.19+_*.31)),O=E?.clip??[z.launch,z.dash,z.jump][_];L({x:D,y:T,z:I,yaw:j,clip:O,time:E?.time??.22,loop:E?.loop,opacity:.65*W(M,0,.7)*(1-W(M,hr,6.15))},E)}}else if(b==="return"||b==="land"){a.value=.92-.4*W(w.landed,0,1.9);let C=b==="land"?0:w.drop-135;i.echoFloor.value=Ke+C,k({x:0,y:C,z:0,yaw:0,clip:"idle_combat",time:w.clock,loop:!0})}}function x(w,y){w.beat==="record"&&m(w,y),n.forEach((k,b)=>{let{frame:M,actor:P}=k,z=l.userData.poseMap;if(!z)return;z.image.data.set(M.pose,b*M.pose.length);let S={y:Math.abs(P.y)>.002?P.y:M.actor.y,dashing:P.dashing||M.actor.dashing,pitch:P.pitch||M.actor.pitch,fallTime:P.fallTime||M.actor.fallTime};l.userData.syncSkin?.(b,S),l.geometry.attributes.bootPlant.setX(b,M.plant);let L=i.echoGear[b]?.group.children[0]?.children;M.anchors?.forEach((C,A)=>{let R=L?.[A];R&&(R.visible=!!C,C&&R.matrix.copy(C),R.matrixWorldNeedsUpdate=!0)})})}return{play:g,finish:x,rebind(w){l=w}}}function w2(t){return J.smoothstep(t,1.105,1.93)}function b2(t,e){let i=w2(e),a=Math.PI*i,r=Math.cos(a),o=Math.sin(a);t.uRoll.value.set(r,-o,0,o,r,0,0,0,1),t.uInversion.value=i;let l=J.smoothstep(e,.06,.94);t.uSource.value.set(-1.75*l+i*8.35,4.4+i*4.4,-17-12*i).applyMatrix3(t.uRoll.value)}var k2=30,r1=.64*4.7;function z2(t){let e=t?.children[0];if(!e||!t.visible)return;e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert(),a=[];return e.traverseVisible(r=>{r.isMesh&&a.push({geometry:r.geometry,matrix:i.clone().multiply(r.matrixWorld)})}),a}function M2(t){let e,i=0,a=[];function r(l,s,n,c,u,d){if(e!==l&&(a.length=0,e=l,i=0),i>r1||!n||!c||s<=0||(i+=s,i*k2<a.length))return;let p=(f,h)=>{let{data:m,width:v}=f.userData.poseMap.image,g=new St;return f.getMatrixAt(0,g),f.scale.z<0&&(g.elements[14]*=-1,g.elements[0]*=-1,g.elements[10]*=-1),{pose:m.slice(0,v*4),transform:g,actor:h?{y:h.y??0,pitch:h.pitch??0,dashing:!!h.dashing,fallTime:h.fallTime??0,impactPose:h.impactPose?.weight?{weight:1}:null,motionState:h.motionState?.aerial?{aerial:!0}:null}:{y:g.elements[13]},plant:f.geometry.attributes.bootPlant?f.geometry.attributes.bootPlant.array.slice(0,2):new Float32Array([h?Vu(h):0,Ke]),dock:f.geometry.attributes.pulse.getW(0),shade:f.geometry.attributes.pulse.getZ(0),gear:z2(f===n?t?.heroGear:t?.echoGear[0]?.group)}};a.push({time:i,pair:[p(n,u),p(c,d)]})}function o(l){if(!a.length)return null;let s=a.findIndex(n=>n.time>=l);return a[s<0?a.length-1:s].pair}return{record:r,read:o}}var P2=`
  varying vec2 vLocal;
  void main() {
    vLocal=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,0.,position.y,1.);
  }`,S2=`
  varying vec2 vLocal;
  uniform float uAge;
  uniform float uAlpha;
  float line(float d,float w){
    float aa=clamp(fwidth(d),.001,.13);
    return 1.-smoothstep(w,w+aa,abs(d));
  }
  void main() {
    float r = length(vLocal);
    float theta = atan(vLocal.y,vLocal.x)+uAge*.17;
    vec3 silver=vec3(.38,.68,1.);
    vec3 gold=vec3(1.,.56,.21);
    float edge = line(r-12.48,.048);
    float wire = line(r-11.92,.013)+line(r-11.81,.014);
    float flute = abs(fract(theta*5.092958)-.5);
    vec2 motif = vec2(flute*2.45,r-11.25);
    float petals = line(length(motif)-.63,.019);
    petals += line(length(abs(motif)+vec2(.29,0.))-.68,.018);
    petals += line(length(motif)-.16,.033);
    float star = line(r-9.8-.47*cos(theta*16.),.016);
    float arch = line(r-8.3-.86*abs(sin(theta*8.)),.016);
    float broken = smoothstep(9.,12.,r)*(.26+.74*pow(abs(sin(theta*4.)),4.));
    float split = line(flute*r, .022)*smoothstep(6.,11.,r);
    float burst = exp(-abs(12.47-r)*4.);
    vec3 c = vec3(.007,.017,.041)+silver*.023*(1.+sin(theta*4.+r*.7));
    c += gold*(edge*3.6+burst*.53+wire*.88);
    c += silver*(.42*split+petals*.86+broken*.076+star*.52+arch*.27);
    c += gold*pow(1.-flute*2.,16.)*smoothstep(8.,12.,r)*.61;
    gl_FragColor = vec4(c,uAlpha*(.78+.21*broken));
    ${ge}
  }`;function _2(t,e,i,a,r){let o=i,l=M2(a),s=new Yt;s.name="Morrow | Replay equipment";let n=new Qu({color:11131373,transparent:!0,depthWrite:!1}),c={value:0},u={value:0},d=new Ae(new ed(12.55,128),r?.(c,u)??new Le({vertexShader:P2,fragmentShader:S2,uniforms:{uAge:c,uAlpha:u},side:$e,transparent:!0,depthWrite:!1}));d.name="Morrow | Opening replay",d.material.forceSinglePass=!0,d.visible=!1,d.renderOrder=-1,d.add(s),t.add(d);let p,f=!!r,h=new me,m=new St,v=new me(1,1,1);function g(w,y,k,b,M,P,z){if(d.visible=f,f&&(d.frustumCulled=!1,d.position.y=-1e3,f=!1),!b||!e.userData.poseMap||!o.userData.poseMap)return;if(k===0&&M&&l.record(w,y,e,o,P,z),k<=1.14||k>=1.81||o.count!==1){p=void 0;return}p==null&&(b.getWorldDirection(h),p=Math.atan2(-h.x,-h.z));let S=(k-1.14)/.67,L=W(S,.72,1);c.value=S,u.value=W(S,0,.18)*(1-W(S,.87,1));let C=(43-27*W(S,0,.91))*(1-L),A=(16-8*W(S,0,.89))*(1-L);d.rotation.set(Math.PI-(.41+.1*Math.sin(Math.PI*S))*(1-L),p,0,"YXZ"),d.position.set(-Math.sin(p)*C,A,-Math.cos(p)*C),d.updateMatrix(),d.visible=!0;let R=l.read(S*r1);if(s.visible=!!R&&S<=.94,!s.visible)return;let _=o.userData.poseMap,{pulse:D,bootPlant:T}=o.geometry.attributes,I=o.scale.z;n.opacity=u.value;let j=0;for(let E of R){let O=o.count++;m.multiplyMatrices(d.matrix,E.transform),m.elements[14]*=I,m.elements[2]*=I,m.elements[6]*=I,m.elements[10]*=I,m.scale(v.set(1.26,1.26,I*1.26)),o.setMatrixAt(O,m),_.image.data.set(E.pose,O*E.pose.length),o.userData.syncSkin?.(O,E.actor),T.setXY(O,...E.plant);let B=E.shade>1.5||E.shade<-2;D.setXYZW(O,O===1?.56:.03,u.value,B?-3:-2,E.dock);for(let H of E.gear??[]){let X=s.children[j++];X||(X=new Ae(H.geometry,n),X.matrixAutoUpdate=!1,s.add(X)),X.geometry=H.geometry,X.visible=!0,X.matrix.copy(E.transform).scale(v.setScalar(1.26)).multiply(H.matrix),X.matrixWorldNeedsUpdate=!0}}for(;j<s.children.length;j++)s.children[j].visible=!1}function x(){n.dispose(),d.removeFromParent(),d.material.dispose(),d.geometry.dispose()}return{update:g,rebind(w){o=w},dispose:x}}var C2=`
  if (vExchange.w > .5 && uExchange.y > 0.) {
    vec3 dR = vExchange.xyz-uGrip;
    vec3 dL = vExchange.xyz-uGripL;
    vec3 delta = uDual > .5 && dot(dL,dL) < dot(dR,dR) ? dL : dR;
    vec3 cut = abs(fract(delta*vec3(4.,6.,5.)+.17)-.5);
    float d = uExchange.x-length(delta)+dot(cut,vec3(.09,-.14,.125));
    if (d < 0.) discard;
    float crack = min(abs(cut.x-cut.y),abs(cut.z-cut.y));
    float vein = 1.-smoothstep(.008,.041,crack);
    float rim = exp(-12.*d);
    vec3 tone = mix(vec3(1.42,.51,.12),vec3(.39,.97,1.8),uExchange.z);
    outgoingLight += uExchange.y * (tone*(.28+vein+2.7*rim)+vec3(2.4)*rim*rim);
  }
  #include <opaque_fragment>
`;function hl(t,e,i){let a=t.customProgramCacheKey(),r=t.onBeforeCompile;t.customProgramCacheKey=()=>a+".exchange",t.onBeforeCompile=(o,l)=>{r.call(t,o,l),o.uniforms.uGrip=e.uGrip,o.uniforms.uGripL=e.uGripL,o.uniforms.uDual=e.uDual,o.uniforms.uExchange=e.uExchange;let s=`varying vec4 vExchange;
`,n=i?"vec4((modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz, gl_InstanceID == 0 && (heldSection || section > 8.5) ? 1. : 0.)":"modelMatrix*vec4(transformed,1.)";o.vertexShader=s+o.vertexShader.replace("#include <project_vertex>","vExchange = "+n+`;
#include <project_vertex>`),o.fragmentShader=s+`uniform vec3 uExchange, uGrip, uGripL;
uniform float uDual;
`+o.fragmentShader.replace("#include <opaque_fragment>",C2)}}var oi=76,xn=74,L2=`
  attribute vec4 seed;
  attribute vec3 destination;
  uniform vec3 uHilt, uTip, uGrip, uPane;
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vColor;
  varying vec2 vFlare;

  mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }

  void main() {
    float t = uTime;
    float order = seed.x;
    float start = .16+.23*(1.-order);
    float end = .67+.25*seed.y;
    float flight = smoothstep(start,end,t);
    float pulse = sin(3.14159*flight);
    float angle = order*149. + flight*(3.+seed.z*2.);
    vec3 p = position * pulse * (.034+.084*seed.w*seed.w);
    p.xy = spin(angle)*p.xy;
    p.yz = spin(angle*1.7)*p.yz;
    p += mix(mix(uHilt,uTip,order),destination,flight);
    p += pulse*vec3(cos(angle)*(.2+.4*seed.z),.21+.53*seed.w,sin(angle)*(.22+.48*seed.y));
    vec3 gold = vec3(1.36,.52,.14);
    vec3 blue = vec3(.39,.92,1.63);
    vColor = mix(gold,blue,smoothstep(.36,.67,t));
    if (gl_InstanceID >= ${oi}) {
      // Two narrow filaments lead the eye from the remembered weapon
      // directly to the new grip. Stay high above combat warning lines.
      float q = clamp((t-.03-order*.32-seed.w*.08)/.43,0.,1.);
      float stretch = sin(q*3.14159);
      float along = q+position.y*(.008+.019*seed.y)*stretch;
      vec3 hand = mix(uHilt,uGrip,smoothstep(.41,.65,t));
      vec3 span = vec3(hand.z-uPane.z,0.,uPane.x-hand.x);
      vec3 side = dot(span,span) > 1e-6 ? normalize(span) : vec3(1.,0.,0.);
      float coil = 9.*along+step(.5,seed.z)*3.14159+seed.w*.84;
      vec3 offset = side*cos(coil)+vec3(0.,sin(coil),0.);
      p = mix(uPane,hand,along);
      p += stretch*(vec3(0.,1.16,0.)+offset*(.15+.21*seed.y));
      p += stretch*(side*position.x+vec3(0.,position.z,0.))*(.031+.056*seed.z);
      vColor = mix(blue,gold,step(.5,seed.z))*.86;
    }
    vWorld = p;
    vFlare = vec2(2.);
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    if (gl_InstanceID == 0) {
      // A soft, lens-shaped glint follows the hand through the exchange.
      vFlare = vec2((gl_VertexID == 1 || gl_VertexID == 4 || gl_VertexID == 5) ? 1. : -1.,
                    (gl_VertexID == 2 || gl_VertexID == 3 || gl_VertexID == 5) ? 1. : -1.);
      vec4 eye = viewMatrix*vec4(mix(uHilt,uGrip,smoothstep(.4,.64,t)),1.);
      eye.xy += vec2(.89,.51)*vFlare;
      gl_Position = projectionMatrix*eye;
    }
  }
`,A2=`
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vColor;
  varying vec2 vFlare;
  void main() {
    if (vFlare.x < 1.5) {
      vec2 p = abs(vFlare);
      float peak = sin(3.14159*smoothstep(.17,.93,uTime));
      float streak = exp(-p.x*4.-p.y*86.);
      float glow = exp(-length(p)*5.);
      float star = 2.*streak + .53*glow + 2.4*glow*glow*glow;
      gl_FragColor = vec4(vColor*star,peak*.74);
    } else {
      if (vWorld.y < 0.) discard;
      vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
      float glint = pow(abs(dot(n,vec3(.53,.72,.44))),8.);
      vec3 hue = vColor*(.24+.89*abs(n.y))+vec3(2.9)*glint;
      gl_FragColor = vec4(hue,.96);
    }
    ${ge}
  }
`;function R2(t){let e=new _t;e.setAttribute("position",new ye([-.38,0,0,0,1,0,.17,-.8,.13,.17,-.8,.13,0,1,0,.38,-.19,.4],3));let i=oi+xn,a=new ot(new Float32Array(i*4),4),r=vt(2835);for(let l=0;l<i;l++){let s=l<oi?l/oi:(l-oi)/xn;a.setXYZW(l,s,r(),r(),r())}e.setAttribute("seed",a),e.setAttribute("destination",new ot(new Float32Array(i*3),3).setUsage(xt));let o=new Ae(e,new Le({uniforms:t,vertexShader:L2,fragmentShader:A2,side:$e,transparent:!0,depthWrite:!1,blending:xa}));return o.material.forceSinglePass=!0,o.name="Morrow | Weapon exchange",o.visible=o.frustumCulled=!1,o.renderOrder=4,o}function T2(t,e,i){let a={uHilt:{value:new me},uTip:{value:new me},uGrip:{value:new me},uGripL:{value:new me},uDual:{value:0},uPane:{value:new me},uTime:{value:0},uExchange:{value:new me}};hl(e.material,a,!0);let r=R2(a);t.add(r);let o=r.geometry.attributes.destination,l=new WeakSet,s=[],n=new me,c={clip:null,time:0,planted:!0,weight:0},u=Sr[0],d={full:!1},p,f=!1,h,m,v;function g(P){!P.isMesh||!P.material||l.has(P.material)||(hl(P.material,a,!1),l.add(P.material))}i.setEchoCoat?.(P=>P.traverse(g));function x(){h=m=v=null,f=!1,r.visible=!1,a.uExchange.value.y=0,a.uDual.value=0}function w(P){let{boss:z,foe:S}=P,L=S.mind.blades?.theft,C=L?.broken?null:L??S.mind.cast;if(m!==P&&x(),m=P,p=0,f=!1,!L&&S.mind.stage!=="cast"||!C?.move.frames||S.mind.fragment)return;let A=C.move.weapon!==et.id;if(C.index>C.delay){A&&(h=S.clock);return}if(p=C.index/C.delay,f=A,c.planted=p<.46||!!z.footwork,p<.46){let R=i.hero.clips;c.clip=L?R.parry_l:R[u.clip]??R.parry_l;let _=L?.22:c.clip===R.parry_l?0:u.end;c.time=Math.min(_,C.index*P.combat.tick),c.weight=W(p,0,.21)*(1-W(p,.34,.46))}else{let R=C.move.frames[0],_=C.move.air&&Jt.weapons.get(C.move.weapon).idle;c.clip=i.hero.clips[_||R.clip],c.time=_?0:R.time,c.weight=W(p,.46,.67),z.weapon=C.move.weapon,z.secondary=C.move.secondary,z.gripPose=c,z.footwork?.full&&(d.tracks=z.footwork.tracks,d.weight=z.footwork.weight,z.footwork=d)}z.impactPose=c}function y(P){P.isMesh&&(l.has(P.material)||(hl(P.material,a,!1),P.material.needsUpdate=!0,l.add(P.material)),s.push(P))}function k(P,z){let{boss:S,foe:L}=P;r.visible=!1;let C=a.uExchange.value;C.y=0,a.uDual.value=0;let A=L.mind.transit;if(A){h=null;let N=A.stage==="run"?W((1-A.progress)*A.run,0,.22):A.stage==="land"?W(A.progress,.4,.95):0;a.uGrip.value.copy(S.base),C.set(2.12*N-.13,(1-N)*(z?.25:1),+(A.stage==="land"));return}if(!p||!f){if(L.mind.stage==="hunt"&&h!=null&&L.clock>L.mind.since&&L.clock>=L.mind.followThrough){let N=(L.clock-Math.max(h,L.mind.followThrough))/.26;a.uGrip.value.copy(S.base),C.set(.16+2*W(N,0,1),(z?.24:.92)*(1-W(N,.47,1)),0),N>=1&&(h=null)}else L.mind.stage!=="cast"&&L.mind.stage!=="hunt"&&(h=null);return}let R=p,_=R>=.46,D=_?W(R,.52,.92):1-W(R,.14,.43),T=W(R,.04,.22)*(1-W(R,.79,.96));C.set(2.12*D-.13,T*(z?.25:1),Number(_));let{uGrip:I,uGripL:j,uDual:E,uHilt:O,uTip:B}=a;I.value.copy(S.base),_&&Zc(S.weapon).twinHands&&S.leftHand&&(j.value.copy(S.leftHand),E.value=1);let H=L.mind.blades?.theft??L.mind.cast;(R<.35||v!==H)&&(v=H,O.value.copy(S.base),B.value.copy(S.tip)),s.length=0;let X=i.echoGear[0]?.group.children[0],K=X?.name.startsWith("preview-");if(_&&X&&(X.updateWorldMatrix(!0,!0),X.traverseVisible(y),K&&X.children.length&&(I.value.setFromMatrixPosition(X.children[0].matrixWorld),X.children.length>1&&X.children[1].visible&&(j.value.setFromMatrixPosition(X.children[1].matrixWorld),E.value=1))),z||R<=.03||R>=.93)return;let F=H.pane,Z=H.site??(F>=0&&L.mind.phase<2&&dt(F));Z&&a.uPane.value.set(Z.x,2.88,Z.z),r.geometry.instanceCount=Z?oi+xn:oi,r.visible=!0,a.uTime.value=R;for(let N=0;N<oi;N++){if(s.length&&(K||N%4===0)){let $=s[N%s.length],G=$.geometry.attributes.position;n.fromBufferAttribute(G,Math.floor(N*.618034%1*G.count)).applyMatrix4($.matrixWorld)}else _&&N%2&&Zc(S.weapon).twinHands?n.lerpVectors(S.leftHand,S.leftTip,N/oi):n.lerpVectors(S.base,S.tip,N/oi);o.setXYZ(N,n.x,n.y,n.z)}o.needsUpdate=!0}function b(P){hl(P.material,a,!0)}function M(){i.setEchoCoat?.(null),r.removeFromParent(),r.geometry.dispose(),r.material.dispose()}return{prepare:w,finishCast:k,reset:x,rebind:b,dispose:M}}var F2=`
  if (vLikeness > .5 || surface.z < -1.5) {
    if (surface.y <= 0. || vAboveGlass < echoFloor-.0001) discard;
    diffuseColor.a = surface.y;
    if (vLikeness > .5) {
      outgoingLight = shellLight;
      ${Yf("surface.x")}
    } else {
      float silverFacet = max(0., dot(normal, normalize(vec3(-.45,.69,.57))));
      float edge = pow(1. - clamp(abs(dot(normal, normalize(vViewPosition))), 0., 1.), 1.8);
      float gloss = pow(silverFacet, 8.);
      float blade = step(.5, surface.w) * (1. - step(1.5, surface.w));
      outgoingLight = mix(vec3(.007,.041,.071), vec3(.26,.52,.67), silverFacet);
      outgoingLight *= mix(vec3(1.),vec3(1.42,.54,.49),memoryLight);
      outgoingLight += mix(vec3(.25,1.3,1.46),vec3(1.76,.21,.086),memoryLight) * edge + vec3(.95,1.18,1.22) * gloss;
      outgoingLight += vec3(.39,1.35,1.19) * blade;
      vec3 obsidian = vec3(.004,.008,.019)+vec3(.067,.11,.22)*silverFacet*silverFacet;
      float gold = clamp(.5+.56*normal.x-.38*normal.y,0.,1.);
      obsidian += mix(vec3(.12,.44,.89),vec3(1.23,.45,.078),gold)*edge;
      obsidian += vec3(1.,.51,.13)*(.56*gloss+blade*1.27);
      outgoingLight = mix(outgoingLight,obsidian,emergence);
      // Apply after the obsidian finish so the counter cue survives the
      // dark shell. The blade and silhouette peak together on guard.
      outgoingLight += counterLight * vec3(2.6,.63,.12) * (.31 + 1.65*edge + 1.2*blade);
      if (surface.w < -.5) outgoingLight *= .42;
      if (vMemoryBody < -.5) {
        // Cold grazing light with a transparent core. Only the real
        // swordsman has weight on the floor and a reflection below it.
        float rim = smoothstep(.05,.48,vAboveGlass);
        outgoingLight = vec3(.29,.76,1.)*(.21+.6*silverFacet+1.87*edge+blade)+vec3(.86)*gloss;
        diffuseColor.a *= rim*(.63+.37*edge);
      } else if (vMemoryBody > .5) {
        // Frosted silver while tracking, hot amber once the lane is fixed.
        // Only the copies change. The knight keeps his obsidian silhouette.
        vec3 tint = mix(vec3(.34,.68,1.), vec3(1.,.57,.17), smoothstep(.09,.2,surface.x));
        outgoingLight = tint*(.20+.61*silverFacet+1.9*edge+1.3*blade)+vec3(.9)*gloss;
      }
      outgoingLight += surface.x * vec3(1.6,.82,.34);
    }
    outgoingLight += vec3(1.,.8,.52) * 3.5 * crossingGlass * exp(-abs(vAboveGlass) * 34.);
  }
  if (vMorrowBlade > .5) {
    // Keep the shared weapon geometry, UV sections and socket. Only the
    // real knight carries emerald silk and gilt fittings.
    float edge = pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
    float light = .55+.45*max(0.,normal.y);
    if (surface.w > 2.5) {
      vec3 silk = mix(vec3(.006,.16,.074),vec3(.01,.62,.245),vWrap);
      outgoingLight = silk*(light+.32*edge);
    } else if (surface.w > 1.5) outgoingLight = vec3(1.,.57,.15)*(light+.42*edge);
    else outgoingLight = vec3(.62,.76,.94)*(.28+vWrap+edge);
    outgoingLight += counterLight*vec3(2.6,.63,.12);
  }
  #include <opaque_fragment>
`;function b0(t,e){t.scale.z=-1,t.castShadow=!0;let{material:i}=t;i.blending=$l,i.depthWrite=!0;let a=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+".silver",i.onBeforeCompile=(l,s)=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`vec3 shellLight = outgoingLight;
#include <opaque_fragment>`),a.call(i,l,s),t.userData.poseMap=l.uniforms.poseMap.value,Object.assign(l.uniforms,e);let n=`varying float vAboveGlass, vMemoryBody, vLikeness, vMorrowBlade, vWrap;
`;l.vertexShader=n+`uniform float armored, dressedShadow, splitActive, beneath, perfectActive, likeness, lureRow;
`+l.vertexShader.replace("#include <project_vertex>",`
      bool knight = float(gl_InstanceID) < armored;
      vMorrowBlade = knight && bladeSection() ? 1. : 0.;
      vWrap = uv.y;
      bool lure = float(gl_InstanceID) == lureRow;
      vMemoryBody = lure ? -1. : (gl_InstanceID > 0 ? perfectActive : 0.);
      bool shadowImage = int(beneath) == gl_InstanceID + 2;
      vLikeness = shadowImage ? 1. : (gl_InstanceID == 0 ? likeness : 0.);
      vAboveGlass = (modelMatrix * instanceMatrix * vec4(transformed,1.)).y;
      #include <project_vertex>
      if ((knight || (shadowImage && dressedShadow > .5)) && (section < .5 || abs(section-4.) < .5)) gl_Position = vec4(2.,2.,2.,1.);
      if (beneath > .5 && (beneath < 1.5 || shadowImage) && cameraPosition.y > 0.) gl_Position = vec4(2.,2.,2.,1.);
      // Only the real knight has a body under the mirror. Hide only the exact
      // active split-copy rows so player doubles stay visible when a copy is spent.
      if (cameraPosition.y < 0. && (lure || (splitActive > .5 && gl_InstanceID >= 1 && float(gl_InstanceID) <= splitActive + .5)))
        gl_Position = vec4(2.,2.,2.,1.);
    `),l.fragmentShader=n+`uniform float emergence, crossingGlass, memoryLight, counterLight, echoFloor;
`+l.fragmentShader.replace("#include <opaque_fragment>",F2)};let o=t.customDepthMaterial;if(o){let l=o.onBeforeCompile,s=o.customProgramCacheKey();o.customProgramCacheKey=()=>s+".silverDepth",o.onBeforeCompile=(n,c)=>{l.call(o,n,c),n.uniforms.beneath=e.beneath,n.uniforms.lureRow=e.lureRow,n.uniforms.echoFloor=e.echoFloor,n.vertexShader=`varying float vShadowY;
uniform float beneath, lureRow;
`+n.vertexShader.replace("#include <project_vertex>",`
          vShadowY = (modelMatrix * instanceMatrix * vec4(transformed,1.)).y;
          bool shadowLure = float(gl_InstanceID) == lureRow;
          bool shadowHidden = beneath > .5 && (beneath < 1.5 || int(beneath) == gl_InstanceID + 2);
          #include <project_vertex>
          if (shadowLure || shadowHidden) gl_Position = vec4(2.,2.,2.,1.);
        `),n.fragmentShader=`varying float vShadowY;
uniform float echoFloor;
`+n.fragmentShader.replace("#include <alphatest_fragment>",`if (vShadowY < echoFloor - .0001) discard;
#include <alphatest_fragment>`)}}}function Ir(t,e=et.id,i=null){let a,r={},o={};return(l,s,n,c=!1,u=null)=>{let d=Jt.weapons.get(l.weapon??e),{motion:p,idle:f}=d,h=l.fallTime>0,m=a?.weapon!==d.id||!l.clip&&!h&&a.clip===p.fall.clip;return m&&(a=Kr(t,"hero",0,0,0),a.weapon=d.id,a.secondary=i,a.clip=f),a.previewTarget=s,a.wardrobePose=l.wardrobePose,a.smoothEcho=!!l.smoothEcho,a.x=l.x,a.y=l.y??0,a.z=s?-l.z:l.z,a.yaw=s?Math.PI-l.yaw:l.yaw,a.opacity=l.opacity??1,a.stepped=!1,a.impactPose=u,a.gripPose=u?.weight>.4?u:null,l.clip&&!u?(a.displayYaw=a.yaw,a.footwork=null,fr(a,l.clip,l.time,l.loop),r.x=1/0,a):(r.x===1/0&&fr(a,f,0,!0),h?(a.footwork=null,fr(a,p.fall.clip,Math.min(l.fallTime,p.fall.hold??1/0),!p.fall.hold),a):(a.time+=n,m||c||Math.hypot(a.x-r.x,a.z-r.z)>.5+9*n?(a.displayYaw=a.yaw,a.footwork=null,ql(a,o,p,a,n||1/60)):n>0&&(ql(a,o,p,r,n),a.stepped=o.stepped),r.x=a.x,r.z=a.z,r.yaw=a.yaw,a))}}function k0(t,e,i=!1){if(!t)return;let a=new Set;t.traverse(r=>{if(!r.isMesh||!r.material)return;let o=Array.isArray(r.material)?r.material:[r.material];for(let l of o){if(!l||a.has(l))continue;a.add(l);let s=l.onBeforeCompile,n=l.customProgramCacheKey();l.customProgramCacheKey=()=>n+(i?".reflection":".runner"),l.onBeforeCompile=(c,u)=>{s.call(l,c,u),c.uniforms.beneath=e,c.vertexShader=`uniform float beneath;
`+c.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          if (${i?"cameraPosition.y > 0.":"beneath > .5 && cameraPosition.y < 0."}) gl_Position = vec4(2.,2.,2.,1.);
        `)}}})}async function I2(t,e,i=!1,{primary:a=et.id,secondary:r=null,library:o,body:l,renderer:s,replayMaterial:n,previewMaterial:c,showcase:u,outfit:d,wardrobe:p,dressReflection:f=!1}={}){let h=new Yt;h.userData.groundOffset=Ke;let m=o??new a1([a,r].filter(Boolean)),v={value:0},g={value:0},x={value:0},w={value:0},{beneath:y,echoFloor:k,lureRow:b}=m,M={value:0},P={value:0},z={value:0},S={value:0},L={armored:S,dressedShadow:{value:Number(f)},counterLight:z,emergence:v,crossingGlass:g,memoryLight:x,beneath:y,echoFloor:k,likeness:P,splitActive:w,perfectActive:M,lureRow:b},C,A,R,_,D,T,I,j,E,O,B,H;try{let q=Promise.resolve().then(()=>d?.(S,{counterLight:z,crossingGlass:g,splitActive:w})),ue=Promise.resolve().then(()=>typeof l=="function"?l(s):l??null),[Y,pe,he,ke]=await Promise.allSettled([q,Pf(h,m,i?28:16,{body:ue,previewMaterial:c&&((de,Ee,xe)=>c(de,Ee,xe,L)),onRebuild(de){de&&(I=de,c?(I.userData.poseMap=I.material.poseMap,I.scale.z=-1):b0(I,L),H&&(H.mesh=I),j?.rebind?.(I),E?.rebind?.(I),O?.rebind?.(I),B?.rebind?.(I))}}),Promise.resolve().then(()=>p?.(m)),f?Promise.resolve().then(()=>l(s)):null]);if(_=he.value,C=ke.value,Y.status==="fulfilled"&&(D=Y.value),pe.status==="fulfilled"&&(T=pe.value),he.status==="rejected")throw he.reason;if(Y.status==="rejected")throw Y.reason;if(pe.status==="rejected")throw pe.reason;if(ke.status==="rejected")throw ke.reason;if((i||a!==et.id||r)&&await Promise.all([m.loadTechniques(),m.load()]),_?.guests.length&&await i1(m,_.guests),u&&await u.load(m),f){let de=new Yt;h.add(de),A=T.bindReflection(C,de,h.getObjectByName("hero-batch-hero")),de.children[0].name="challenge-reflection",k0(de,y,!0),A.rest()}}catch(q){throw C?.dispose(),_?.dispose(),D?.dispose?.(),T?.dispose?.(),q}I=h.getObjectByName("echo-batch-hero"),c?(I.userData.poseMap=I.material.poseMap,I.scale.z=-1):b0(I,L);let X=h.getObjectByName("hero-batch-hero");if(X.castShadow=!0,c)X.userData.poseMap=X.material.poseMap;else{let q=X.material,ue=q.onBeforeCompile,Y=q.customProgramCacheKey();q.customProgramCacheKey=()=>Y+".runner",q.onBeforeCompile=(pe,he)=>{ue.call(q,pe,he),X.userData.poseMap=pe.uniforms.poseMap.value,pe.uniforms.beneath=y,pe.vertexShader=`uniform float beneath;
`+pe.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        if (beneath > .5 && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
      `)},k0(h.getObjectByName("fighter-body"),y)}let K=!!c;j=_2(t,X,I,m,n),E=i?T2(h,I,m):null,i&&m.prewarmEcho([a,r].filter(Boolean)),O=y2(X,I,m,v,x,g);let F=Ir(0,a,r),Z=Ir(102,a,r),N=Ir(102),$=Ir(113);B=g2(h,I,m,Ir(121,a,r),_?.guests);let G=[],V=new St,le=1,ie=0,U=null;t.add(h);function te(q,ue){let Y=B.finish(q);if(!A)return;if(!Y)return A.rest();let{data:pe,width:he}=T.echoSurface.poses.image,ke=(y.value-2)*he*4;R??=new Float32Array(he*4),R.set(pe.subarray(ke,ke+he*4)),A.pose(Y,ue,R)}function ve(q,ue,Y,pe=0,he){if(E?.reset(),B.prepare(null),te(null,Y),P.value=0,b.value=-1,u){h.visible=!0,h.position.y=0,I.scale.set(1,1,1),G[0]=F(q??{x:0,z:0,yaw:0,opacity:0},!1,Y),G[1]=u.actor,T.update(G,Y),D.update(T.echoSurface,!0);return}if(h.visible=!!q,!q)return j.update(null,0,0,null,!1);y.value=0,k.value=Ke;let ke=F(q,!1,Y);G[0]=ke;let de=ie<1.49&&pe>=1.49||ie>1.29&&pe<=1.29,Ee=!!D&&!!ue&&pe>=1.49;I.scale.set(1,1,Ee?1:-1);let xe=Ee?N(ue,!1,Y,de):Z(ue??q,!!ue,Y,de);ie=pe;let Se=J.smoothstep(pe,1.1,1.29),Ge=J.smoothstep(pe,1.49,1.86);z.value=0,x.value=J.smoothstep(pe,.24,.94),v.value=J.smoothstep(pe,1.29,1.86),g.value=Math.sin(Math.PI*(Se-Ge)),xe.y-=2.26*(Se-Ge),ue&&xe.opacity>0?G[1]=xe:K?(xe.y=-1e3,G[1]=xe):G.length=1,K=!1,T.update(G,Y),j.update(q,Y,pe,he,!!ue,ke,G[1]),D?.update(T.echoSurface,Ee),_?.update(T.echoSurface,G,S.value,y.value,-1),Pe(ke,q);let Rt=ke.hips.y-ke.y;q.fallTime||(le=Rt),h.position.y=le-Rt}function Pe(q,ue){if(q.stepped&&e){let Y=Math.round(q.footwork.phase*2)%2===1,{x:pe,z:he}=Y?q.rightFoot:q.leftFoot;e(ue,{x:pe,z:he})}}let Q=Array.from({length:4},(q,ue)=>Ir(102+ue)),se={clip:null,planted:!0,time:0,weight:0};function be(q){let{player:ue,cut:Y}=q;if(!ue.upper)return null;let pe=ue.upper==="guard";se.clip=m.hero.clips[ue.clip],se.time=ue.time;let he=pe?1:1-W(ue.time,.28,.49),ke=pe&&Y?W(Y.at-q.d,.35,1.04):1;return se.weight=.83*W(ue.time,0,.085)*he*ke,se}function Te(q,ue,Y=q.opening){E?.reset(),P.value=0,b.value=-1,j.update(null,0,0,null,!1);let{player:pe,d:he,drop:ke,clock:de,landed:Ee,traversal:xe}=q;h.visible=!0,h.position.y=0,k.value=Ke,I.scale.set(1,1,1),v.value=g.value=x.value=w.value=y.value=0,G.length=1;let Se=q.cut&&!q.cut.resolved&&!q.cut.parry?W(q.d,q.cut.at-6,q.cut.at-2):q.threat?1-W(q.threat.remaining,.51,1.2):0;z.value=q.tier!=="hard"?0:q.action==="guard"?1:.28*Se,G[0]=F(pe,!1,ue,!1,be(q));function Ge(Fe){let Ie=Q[G.length-1](Fe,!1,ue);return Ie.previewTarget=!0,Ie.secondary=null,G.push(Ie),Ie}if(q.tier==="nightmare")O.play(q,G,Ge);else if(q.tier==="hard"){if(q.rival){let Fe=q.rival;Fe.inverted&&(I.scale.y=-1),v.value=q.cut?.21:.91,x.value=+(!!q.threat||!!q.cut),Ge(Fe)}}else if(he>20&&he<44&&q.stage==="run"){let Fe=W(he,20,36);y.value=+(he<36);let Ie=he>=38;Ge({...pe,x:pe.x-Fe*1.85,z:Math.max(146,pe.z-Fe*9),clip:Ie?xe.land:null,time:xe.landTime+Math.max(0,(he-39)/4.45),y:Ie?1.84*(1-W(he,38,40)):0,opacity:1-W(he,40,44)})}else if(q.stage==="run"&&he>=49&&he<Wa){I.scale.y=-1;let Fe=q.cut&&he>q.cut.at-3&&he<q.cut.at+.8;x.value=+!!q.cut,Ge({x:-4.35,y:-5.65,z:pe.z-12+Math.sin(.49*de)*3,yaw:Fe?1.12:Math.PI,clip:Fe?"combo_attack_01_01":"walk_combat_loop_f_0",time:Fe?Math.max(0,(he-q.cut.at+1.88)/4.45):de,loop:!Fe,opacity:W(he,49,54)*(1-W(he,Wa-8,Wa))})}else if(ke>3&&ke<126)for(let Fe=0;Fe<4;Fe++){let Ie=de*1.14+Fe*2.82,Ct=Fe%2?1:-1;Ge({x:pe.x+Ct*(2.6+Fe*.62+Math.sin(Ie)),y:.34+1.5*(1+Math.cos(Ie)),z:pe.z-2.7+Math.sin(Ie)*2.6,yaw:pe.yaw+Ie,weapon:a,clip:Fe%2?xe.jump:xe.plunge,time:Math.min(de+Fe*.19,xe.hold??1/0),loop:!xe.hold,opacity:W(ke,3,19)*(1-W(ke,100,126))*.72})}else Ee>=0&&(y.value=1,Ge({...pe,clip:xe.land,time:xe.landTime+Math.min(.16,Ee),loop:!1}));B.prepare(Y,G,ue),T.update(G,ue),q.tier==="nightmare"&&O.finish(q,G[0]),te(Y,ue);let Rt=q.tier==="hard"?!!q.rival:q.tier==="nightmare"?q.beat==="arrival"||q.beat==="rise"&&q.t<.72||q.beat==="suspend"||q.beat==="return"||q.beat==="land":q.stage==="run"&&he>=49&&he<Wa;D?.update(T.echoSurface,Rt),_?.update(T.echoSurface,G,S.value,y.value,-1,Y),Pe(G[0],pe)}let Re=Kr(112,"hero",0,0,0);Re.weapon=et.id,Re.previewTarget=!0,H={mesh:I,cast:null,strength:0};let We={clip:m.hero.clips.hit_combat_f,planted:!0,weight:0,time:0},fe={clip:m.hero.clips.combo_attack_air_03,planted:!0,weight:0,time:1.33};function we(q,ue){let{clock:Y,mind:pe}=q.foe,{warning:he,panes:ke}=pe,de=pe.blades?.theft,Ee=de&&!de.broken?de:pe.cast;if(ue>=2||pe.stage==="turn"||pe.split||pe.future||q.result)return;let xe=Ee?.pane,Se=Y-pe.since,Ge=(he||de)&&Ee?.move.frames&&Ee.move,Rt=!!Ge;if(!Rt){Se=1.05;for(let bt=0;bt<ke.length;bt++){let Tt=ke[bt];Tt.broken||!Tt.move||Tt.age>=Se||(Ge=Tt.move,Se=Tt.age,xe=bt)}}if(!Ge||xe===-1)return;let Fe=Math.round(Se/q.combat.tick),Ie=de&&Rt?Math.min(Fe,Ge.hits[0].frame-1):Fe,Ct=Ge.frames[Math.max(0,Math.min(Ge.frames.length-1,Ie))];Re.weapon=Ct.weapon??Ge.weapon??et.id,Re.secondary=Re.weapon===Ge.secondary?Ge.weapon:Ge.secondary,fr(Re,Ct.clip,Ct.time,Ct.loop,Ct.pitch);let Ve=he?.kind==="predict"||Rt&&!!de;return Re.flash=Ve?.52:.16,Re.opacity=W(Fe,0,5)*.92*(Rt?1:1-W(Se,.77,1.05)),Rt&&de&&(Re.opacity*=1-W(Fe,de.delay-8,de.delay+6)),H.strength=(Ve?1:.54)*Re.opacity,H.cast=Rt?Ee:Ge,H.pane=xe,q.actors.push(Re),!0}function _e(q,ue,Y,pe,he=!1,ke){y.value=0,k.value=Ke,I.scale.y=1,h.visible=!0,h.position.y=0;let{boss:de,foe:Ee}=q,xe=Ee.mind,Se=q.result?null:xe.decision;P.value=+(Se?.stage==="return"||Se?.stage==="challenge"||Se?.stage==="opening"),M.value=xe.perfect?1:0;let Ge=xe.aerial||Se?0:J.smoothstep(Y,1.1,1.29)-J.smoothstep(Y,1.49,1.86);z.value=0,x.value=J.smoothstep(Y,.24,.94),v.value=xe.awake*(.52+.48*J.smoothstep(Y,1.29,1.86));let Rt=0;if(xe.split&&xe.split.stage!=="vanish")for(let Je=2;Je<q.actors.length;Je++)q.copies.includes(q.actors[Je])&&Rt++;w.value=Rt;let Fe=xe.aerial?-de.y/2.42:xe.split||Se?-de.y/2.26:Ge;g.value=Math.sin(J.clamp(Fe,0,1)*Math.PI);let Ie=xe.stage==="mirror";I.scale.z=Ie?-1:1;let{z:Ct,displayYaw:Ve,footwork:bt,y:Tt,weapon:nt,secondary:Ei,gripPose:Wi}=de,Kt=xe.execution;de.bare=!!Kt&&Kt.stage!=="windup"&&(Kt.stage!=="recover"||Kt.reversed&&Kt.progress<.85),q.hero.bare=!!Kt&&q.unit.held,q.hero.bare&&(q.hero.displayYaw=q.hero.yaw,q.hero.footwork=q.hero.aimPoint=null),xe.aerial&&xe.aerial.frame<xe.aerial.land+23&&(q.hero.displayYaw=q.hero.yaw,q.hero.footwork=null),(xe.perfect||xe.aerial||xe.split||xe.transit||Kt||xe.blades)&&(de.displayYaw=de.yaw),(xe.perfect||xe.aerial||Kt&&Kt.stage!=="windup")&&(de.footwork=null),xe.transit&&xe.transit.stage!=="run"&&(de.footwork=null),Ie&&(de.z=-Ct,de.displayYaw=q.hero.displayYaw??q.hero.yaw,de.footwork=q.hero.footwork),de.y-=2.26*Ge;let Dt=ke?.tier==="hard"||ke?.tier==="nightmare"?ke:null;if(de.impactPose=null,Dt)v.value=1,w.value=M.value=g.value=0;else if(q.result==="胜利"){let Je=ke?ke.time:Ee.clock-xe.since;if(fe.weight=ke?W(Je,.27,1.08)*(1-W(Je,1.92,3.18)):J.smoothstep(Je,0,.32)*(1-J.smoothstep(Je,1.05,1.5)),ke&&!ke.done){let{base:ba}=ke;de.displayYaw+=.15*W(ba,4.37,5.63)*(1-W(ba,6.63,7.95))}fe.weight>0&&(de.impactPose=fe)}else if(xe.perfect){let{frame:Je,beats:ba}=xe.perfect,Bi=ba.at(-1),na=Bi.trap?Bi.show:xe.perfect.end-18;fe.weight=.82*W(Je,0,27)*(1-W(Je,na-15,na+10)),fe.weight>0&&(de.impactPose=fe)}else if(Ee.recoil&&xe.stage==="hunt"&&!xe.landing&&!Ee.held&&!q.charging){let{age:Je,duration:ba,strength:Bi}=Ee.recoil,na=Je/ba;We.time=.045+Je,We.weight=Math.min(.84,Bi+.18)*J.smoothstep(na,0,.2)*(1-J.smoothstep(na,.32,1)),de.impactPose=We}let ia=!Dt&&!q.result&&Y<2&&xe.arena?.decoy;if(b.value=-1,ia&&ia.opacity>0){b.value=q.actors.length-1;let Je=$(ia,!1,ue);Je.y=0,Je.previewTarget=!0,Je.smoothEcho=ia===U&&ia.frame>1,U=ia,q.actors.push(Je)}else U=null;let Ka=we(q,Y),{impactPose:Va,previewTarget:xi}=de;if(P.value&&(de.previewTarget=!1),E?.prepare(q),Dt&&(G.length=0,G.push(q.hero,de)),B.prepare(Dt,G,ue),T.update(Dt?G:q.actors,ue),Ie&&I.count>1){for(let Je=1;Je<I.count;Je++)I.getMatrixAt(Je,V),V.elements[2]*=-1,V.elements[6]*=-1,V.elements[10]*=-1,V.elements[14]*=-1,I.setMatrixAt(Je,V);I.instanceMatrix.needsUpdate=!0}te(Dt,ue),E?.finishCast(q,he);let yi=0;for(;yi<2&&q.copies.includes(q.actors[2+yi]);)yi++;if(D?.update(T.echoSurface,!0,yi),Object.assign(de,{z:Ct,displayYaw:Ve,footwork:bt,y:Tt,weapon:nt,secondary:Ei,gripPose:Wi,impactPose:Va,previewTarget:xi}),j.update(q,ue,Y,pe,xe.stage==="hunt"||xe.stage==="cast",q.hero,de),H.body=_?.update(T.echoSurface,Dt?G:q.actors,S.value,y.value,b.value,Dt,Ka),Ka&&q.actors.pop(),b.value>=0&&q.actors.pop(),!Ka)return;I.count--;let Ja=m.echoGear[I.count];return Ja&&(H.equipment=Ja.group,H.equipment.visible=!1),H}function je(){h.removeFromParent(),j.dispose(),E?.dispose(),B.dispose(),C?.dispose(),_?.dispose(),D?.dispose(),T.dispose()}return{update:ve,journey:Te,fight:_e,dispose:je,ring:B.ring,ringNormal:B.ringNormal}}function D2(t){let e=t.geometry,i=Uf(e);if(i<0)throw new Error("Missing echo props");e.setDrawRange(i,1/0)}function j2(t,e){let i=zf(t.root),a=new Yt;a.name="Mirror fighter · "+t.weapon,a.matrixAutoUpdate=!1,a.add(i);let r=new Set,o=new Map,l={value:1},s={value:0},n={value:0},c={value:0};function u(p){if(o.has(p))return o.get(p);let f=p.clone();o.set(p,f);let h=p.customProgramCacheKey();return f.customProgramCacheKey=()=>h+".mirrorFighter",f.onBeforeCompile=(m,v)=>{p.onBeforeCompile(m,v),Object.assign(m.uniforms,{mirrorFade:l,floorOnly:s,mirrorLure:n,mirrorLight:c}),m.vertexShader=`uniform float floorOnly,mirrorLure;
`+m.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        if ((floorOnly>.5 && cameraPosition.y>0.) || (mirrorLure>.5 && cameraPosition.y<0.))
          gl_Position=vec4(2.,2.,2.,1.);
      `),m.fragmentShader=`uniform float mirrorFade,mirrorLight;
`+m.fragmentShader.replace("#include <alphatest_fragment>",Hf("mirrorFade")).replace("#include <opaque_fragment>",`
          float rim=pow(max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition)))),2.);
          outgoingLight+=mix(vec3(.12,.52,.85),vec3(1.,.4,.08),mirrorLight)*(.09+.82*rim);
          #include <opaque_fragment>
        `)},f}i.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.skeleton&&r.add(p.skeleton),p.material=Array.isArray(p.material)?p.material.map(u):u(p.material))});let d=xf(i,e);return{group:a,rig:d,opacity:l,floorOnly:s,lure:n,light:c,dispose(){a.removeFromParent();for(let p of o.values())p.dispose();for(let p of r)p.dispose()}}}async function E2(t,e,i,a,r,o){let l=sf(a,i,o),s=[i,...l],n=await Promise.allSettled(s.map(f=>yf(f,e,t))),c=n.find(f=>f.status==="rejected");if(c){for(let f of n)f.value?.dispose();throw c.reason}let u=n.map(({value:f})=>({template:f,slots:[],used:0})),d;function p(f,h,m,v,g,x,w){let{batch:y,poses:k}=f;y!==d&&(D2(y),d=y);let{data:b,width:M}=k.image,P=y.geometry.attributes.pulse;for(let S of u)S.used=0;let z=null;for(let S=m;S<y.count;S++){if(v===S+2||P.getY(S)<=0)continue;let L=h[S+1],C=x?L?.witnessIndex:null,A=C!=null&&u.length>1?u.find(D=>D.template.weapon===L.weapon&&!x.opening)??u[1+C%2]:u[0],R=A.slots[A.used++]??=j2(A.template,r.hero),{group:_}=R;_.parent!==y&&y.add(_),y.getMatrixAt(S,_.matrix),_.matrixWorldNeedsUpdate=!0,R.opacity.value=P.getY(S),R.floorOnly.value=+(v===1),R.lure.value=+(S===g),R.light.value=Math.min(1,P.getX(S)*3),R.rig.update(L?.wardrobePose??L??{y:0},b.subarray(S*M*4,(S+1)*M*4)),_.visible=!0,w&&S===y.count-1&&(z=_,_.visible=!1)}for(let S of u)for(let L=S.used;L<S.slots.length;L++)S.slots[L].group.visible=!1;return z}return{guests:l,update:p,dispose(){for(let f of u){for(let h of f.slots)h.dispose();f.template.dispose()}}}}var W2=`
uniform highp sampler2D volumeMap;
uniform int volumeRows;

void addVolume(float joint, float amount, vec4 reference, inout vec4 real, inout vec4 dual) {
  ivec2 p = ivec2(int(joint)*2, gl_InstanceID);
  vec4 q = texelFetch(volumeMap, p, 0);
  // q and -q describe the same rotation. Blend on the same hemisphere.
  if (dot(reference,q) < 0.) amount = -amount;
  real += amount*q;
  dual += amount*texelFetch(volumeMap, p+ivec2(1,0), 0);
}

mat3x4 armorRows() {
  if ((volumeRows & (1 << gl_InstanceID)) == 0) return mannequinRows();
  ivec2 p = ivec2(int(paletteIndex.x)*2, gl_InstanceID);
  vec4 reference = texelFetch(volumeMap, p, 0);
  vec4 q = reference*paletteWeight.x;
  vec4 d = texelFetch(volumeMap, p+ivec2(1,0), 0)*paletteWeight.x;
  if (paletteWeight.y>0.) addVolume(paletteIndex.y,paletteWeight.y,reference,q,d);
  if (paletteWeight.z>0.) addVolume(paletteIndex.z,paletteWeight.z,reference,q,d);
  if (paletteWeight.w>0.) addVolume(paletteIndex.w,paletteWeight.w,reference,q,d);
  float factor = inversesqrt(max(dot(q,q),1e-8));
  q *= factor;
  d *= factor;
  vec3 t = 2.*(q.w*d.xyz - d.w*q.xyz + cross(q.xyz,d.xyz));
  vec3 sq = 2.*q.xyz*q.xyz;
  vec3 off = 2.*q.xyz*q.yzx;
  vec3 turn = 2.*q.w*q.xyz;
  return mat3x4(
    vec4(1.-sq.y-sq.z, off.x-turn.z, off.z+turn.y, t.x),
    vec4(off.x+turn.z, 1.-sq.x-sq.z, off.y-turn.x, t.y),
    vec4(off.z-turn.y, off.y+turn.x, 1.-sq.x-sq.y, t.z));
}
`,z0=new St,M0=new ah;function B2(t,e,i,a){let r=t[e],o=t[e+1],l=t[e+2],s=t[e+3],n=t[e+4],c=t[e+5],u=t[e+6],d=t[e+7],p=t[e+8],f=t[e+9],h=t[e+10],m=t[e+11];if(!(Math.abs(r*r+o*o+l*l-1)+Math.abs(n*n+c*c+u*u-1)+Math.abs(r*n+o*c+l*u)+Math.abs(o*u-l*c-p)+Math.abs(l*n-r*u-f)+Math.abs(r*c-o*n-h)<.001)||!Number.isFinite(s+d+m))return!1;z0.set(r,o,l,0,n,c,u,0,p,f,h,0,0,0,0,1);let{x:v,y:g,z:x,w}=M0.setFromRotationMatrix(z0).normalize();return M0.toArray(i,a),i[a+4]=.5*(s*w+d*x-m*g),i[a+5]=.5*(d*w+m*v-s*x),i[a+6]=.5*(m*w+s*g-d*v),i[a+7]=-.5*(s*v+d*g+m*x),!0}function O2(t,e){let{geometry:i,material:a}=t,{paletteIndex:r,paletteWeight:o}=i.attributes;if(!e?.isDataTexture||!r||!o||a.isNodeMaterial)return;let l=e.image.width/3,s=Math.min(t.instanceMatrix.count,e.image.height),n=new Set;for(let x=0;x<r.count;x++)for(let w=0;w<4;w++)o.getComponent(x,w)>0&&n.add(r.getComponent(x,w));let c=Array.from(n),u=new Float32Array(l*8*s),d=new td(u,l*2,s,ih,ad),p={value:0},f=a.onBeforeCompile,h=a.customProgramCacheKey();a.customProgramCacheKey=()=>h+".volume",a.onBeforeCompile=function(x,w){f.call(this,x,w);let y="mat3x4 jointRows=mannequinRows();";!x.vertexShader.includes(y)||!x.vertexShader.includes("void main()")||(x.uniforms.volumeMap={value:d},x.uniforms.volumeRows=p,x.vertexShader=x.vertexShader.replace("void main()",W2+`
void main()`).replace(y,"mat3x4 jointRows=armorRows();"))};let m=-1,v=0,g=t.onBeforeRender;t.onBeforeRender=function(...x){if(g.apply(this,x),!(m===e.version&&v===t.count)){m=e.version,v=t.count,p.value=0;for(let w=0;w<Math.min(v,s);w++){let y=!0;for(let k of c){let b=w*l+k;if(!B2(e.image.data,b*12,u,b*8)){y=!1;break}}y&&(p.value|=1<<w)}d.needsUpdate=!0}},a.addEventListener("dispose",()=>d.dispose())}function P0(t,e,i,a,r=!1){let[o,l,s]=new Uint32Array(t,e,3),n=new me().fromArray(new Float32Array(t,e+12,3)),c=o*6,u=l*6;if(e+=24,r){let z=new Int16Array(t,e,u);for(let S=0;S<u;S++)i[c+S]+=z[S]/16384;e+=z.byteLength}let d=i.slice(c,c+u),p=new Int16Array(t,e,u*3),f=new St,h=new me,m=new me,v=new me,g=new me,x=new me;n.x-=.17;let w=0,y=0,k=0,b=0,M=0,P=0;return{end:e+p.byteLength,first:c,size:u,move(z,S,L){let C=s*12;if(f.set(S[C],S[C+1],S[C+2],S[C+3],S[C+4],S[C+5],S[C+6],S[C+7],S[C+8],S[C+9],S[C+10],S[C+11],0,0,0,1).premultiply(z),h.copy(n).applyMatrix4(f),v.subVectors(h,m),m.copy(h),!(L>0&&L<=.15)||v.lengthSq()>2.25)w=y=k=b=0;else{g.setFromMatrixColumn(f,0).setY(0).normalize(),x.set(-g.z,0,g.x),v.multiplyScalar(1/L);let j=Math.max(-1,Math.min(1,-v.dot(x)*.24)),E=Math.min(1,Math.max(0,v.dot(g)*.13)+Math.max(0,-v.y*.12)+.16*Math.abs(j)),O=Math.ceil(L*120),B=L/O;for(let H=0;H<O;H++)k+=((j-w)*a-1.12*k)*a*B,b+=((E-y)*a-1.12*b)*a*B,w+=k*B,y+=b*B}let A=Math.max(1,Math.abs(w)+Math.max(0,y)),R=Math.round(1e3*w/A)/1e3,_=Math.round(1e3*Math.max(0,y)/A)/1e3;if(R===M&&_===P)return!1;M=R,P=_;let D=Math.abs(R)/16384,T=_/16384,I=R<0?u:0;for(let j=0;j<u;j++)i[c+j]=d[j]+D*p[I+j]+T*p[2*u+j];return!0}}}function q2(t,e){let[i,a]=new Uint32Array(e,0,2),r=t.attributes.position.data;if(i!==844579917||a!==r.count)throw new Error("Morrow dynamics do not match the armor mesh");let o=new Float32Array(a*6);for(let u=0;u<a;u++)for(let d=0;d<6;d++)o[6*u+d]=r.array[r.stride*u+d];let l=new id(o,6);t.setAttribute("position",new on(l,3,0)),t.setAttribute("normal",new on(l,3,3));let s=P0(e,8,o,14,!0),n=P0(e,s.end,o,19);if(n.first+n.size!==s.first||s.first+s.size!==o.length||n.end!==e.byteLength)throw new Error("Invalid dynamic armor ranges");let c;return(u,d)=>{if(!d){c=void 0;return}let p=u.clock.value;if(c===p)return;let f=c===void 0?0:p-c;c=p;let h=u.skinMap.image.data,m=s.move(d,h,f),v=n.move(d,h,f);!m&&!v||(l.clearUpdateRanges(),l.addUpdateRange(n.first,n.size+s.size),l.needsUpdate=!0)}}var ml=3;async function $2(t,e,i){let a=new rh,[r,o,l,s]=await Promise.all([cn("morrow/armor.mesh"),cn("morrow/dynamics.bin"),Uc(a,Hc+"morrow/albedo.jpg"),Uc(a,Hc+"morrow/metallic-roughness.jpg")]),[n,c]=new Uint32Array(r,0,2),u=new id(new Float32Array(r,8,n*16),16),d=new Ot;for(let[x,w,y]of[["position",3,0],["normal",3,3],["uv",2,6],["paletteIndex",4,8],["paletteWeight",4,12]])d.setAttribute(x,new on(u,w,y));d.setIndex(new qr(new Uint32Array(r,8+u.array.byteLength,c),1));let p=q2(d,o),f=new ot(new Float32Array(4*ml),4);d.setAttribute("extraWeight",f),d.setAttribute("extraIndex",f),d.setAttribute("section",new ot(new Float32Array(ml),1)),l.colorSpace=oh,l.anisotropy=s.anisotropy=4;let h={key:"morrow.armor",uniforms:e,header:`uniform float counterLight, crossingGlass, splitActive; varying float armorHeight, armorRow;
`,vertexHeader:`varying float armorHeight, armorRow;
`,vertex:"armorRow=float(gl_InstanceID); armorHeight=(modelMatrix*instanceMatrix*vec4(vec4(position,1.)*jointRows,1.)).y;",surface:`
      // Preserve the floor clue even when all three bodies are dressed.
      if(armorRow>.5 && splitActive>.5 && cameraPosition.y<0.) discard;
      // The mirror hall has no environment probe. Keep silver and green
      // readable with a cool overhead reflection and a warm grazing edge.
      vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
      float sky=max(0.,dot(n,normalize(vec3(-.4,.8,.45))));
      float armorRim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      vec3 tint=mix(vec3(.38,.65,1.),vec3(1.,.68,.4),smoothstep(-.6,.6,n.x));
      totalEmissiveRadiance+=diffuseColor.rgb*(.46+1.32*sky)+tint*(.33*armorRim+.34*pow(sky,14.));
      totalEmissiveRadiance+=counterLight*vec3(2.6,.63,.12)*(.31+1.65*armorRim);
      totalEmissiveRadiance+=vec3(1.,.8,.52)*3.5*crossingGlass*exp(-abs(armorHeight)*34.);`},m;function v({batch:x,poses:w,skinMap:y,clock:k}){p(),m?.material.dispose(),m?.dispose(),m?.removeFromParent(),d.setAttribute("pulse",x.geometry.attributes.pulse);let b=i?i({poses:w,skinMap:y,clock:k,albedo:l,orm:s,uniforms:e}):Zf("hero",{albedo:l},w,k,h,!1,null,y);b.metalnessMap=b.roughnessMap=s,b.metalness=b.roughness=1,b.side=$e,m=new ds(d,b,ml),i||O2(m,y),m.frustumCulled=!1,m.name="Morrow armor",x.add(m)}let g=new St;return{update(x,w,y=0){if(m?.parent!==x.batch&&v(x),m.count=w?Math.min(ml,x.batch.count,1+y):0,m.visible=m.count>0,t.value=m.count,!m.visible)p();else{for(let k=0;k<m.count;k++)x.batch.getMatrixAt(k,g),k===0&&p(x,g),m.setMatrixAt(k,g);m.instanceMatrix.needsUpdate=!0}},dispose(){m?.removeFromParent(),m?.material.dispose(),m?.dispose(),d.dispose(),l.dispose(),s.dispose()}}}var G2=`
  attribute vec4 pad;
  varying vec2 p;
  varying float state;
  void main() {
    p = position.xz;
    state = pad.w;
    vec2 at = pad.xy+p*pad.z;
    gl_Position = projectionMatrix*viewMatrix*vec4(at.x,${Ke+.014},at.y,1.);
  }`,N2=`
  varying vec2 p;
  varying float state;
  uniform float fade, fracture;
  float wire(float d, float width) {
    float aa = clamp(.56*fwidth(d),.002,.028);
    return 1.-smoothstep(max(0.,width-aa),width+aa,abs(d));
  }
  void main() {
    float r = length(p);
    if (r > 1.) discard;
    float a = atan(p.y,p.x+.00001);
    float ready = max(state,0.);
    float broken = max(-state,0.);

    // Fold the eight lancets of the rose window along their lead seams.
    float sector = .785398163;
    float theta = abs(mod(a+.5*sector,sector)-.5*sector);
    vec2 q = r*vec2(cos(theta),sin(theta));
    float arch = length(q-vec2(.49,-.176))-.356;
    float point = abs(q.x-.47)*.45+q.y;
    float lead = wire(arch,.013)+wire(point-.115,.009);
    float jewel = abs(p.x)+abs(p.y);
    float stud = wire(jewel-.212,.014);
    float gem = 1.-smoothstep(.10,.185,jewel);
    float petal = 1.-smoothstep(-.036,.002,arch);
    float pane = .16+.54*petal+.30*step(point,.115);
    vec3 glass = mix(vec3(.017,.026,.105),vec3(.085,.22,.56),pane);
    glass += vec3(.16,.056,.31)*petal*smoothstep(.26,.76,r);
    glass *= 1.-.72*min(1.,lead);
    float flute = abs(q.x-.892)+1.62*q.y;
    float rim = wire(r-.98,.021)+.54*wire(r-.92,.008);
    float trim = wire(flute-.077,.01)+.45*wire(r-.828,.008);
    float halo = exp(-13.*(1.-r));
    float light = 1.32*rim+.64*trim+.17*lead+.95*stud+.38*halo+1.67*gem;
    vec3 gold = vec3(1.4,.81,.29);
    vec3 col = glass + gold*light + vec3(.63,.72,.94)*(.76*rim+gem);
    col += ready*gold*(.19+.48*petal+.85*halo);
    float opacity = .52+.14*pane+.24*ready+.68*light;

    // The occulted landing loses its whole rim and central jewel on the
    // selection tick. Jagged seams then race out to the disconnected lip.
    if (broken > .5) {
      float spoke = floor(a/sector+.5);
      float seed = fract(.618*mod(spoke,8.)+.22);
      float side = r*sin(a-sector*spoke);
      float kink = (.5-abs(fract(r*3.+seed)*2.-1.))*.15;
      float ray = side+r*(kink+.23*(seed-.5));
      float branch = ray-.61*max(0.,r-.28-.25*seed);
      float seam = min(abs(ray),abs(branch));
      float front = 1.-smoothstep(fracture,fracture+.105,r);
      float gap = smoothstep(.016,.093,seam);
      float crack = wire(seam,.01)*front;
      float crossCut = wire(abs(p.x)-abs(p.y),.036)*(1.-smoothstep(.39,.64,r));
      float shards = gap*(.12+.18*seed+.8*rim+.34*halo+.12*petal);
      col = vec3(1.4,.018,.046)*(shards+crack+crossCut)+vec3(.53,.17,.08)*crossCut;
      opacity = .62+.36*min(1.,rim*gap+crack+crossCut);
    }
    gl_FragColor = vec4(col,fade*min(.98,opacity));
    ${ge}
  }`;function Y2(t){let e=new _t,i=new ot(new Float32Array(8),4);e.setAttribute("position",new ye([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),e.setIndex([0,1,2,2,3,0]),e.setAttribute("pad",i.setUsage(xt)),e.instanceCount=2;let a={value:1},r={value:0},o=new Le({vertexShader:G2,fragmentShader:N2,uniforms:{fade:a,fracture:r},transparent:!0,depthWrite:!1}),l=new Ae(e,o);l.name="Morrow landing glass",l.frustumCulled=l.visible=!1,l.renderOrder=12,t.add(l);function s(){l.visible=!1}function n(u,d){let p=u.foe.mind.aerial;if(!p||p.frame>=p.land+24)return s();l.visible=!0,a.value=1-J.smoothstep(p.frame,p.land,p.land+24),r.value=p.burned<0?0:d?1:J.clamp((p.frame-p.burnAt)/14,0,1);for(let f=0;f<2;f++){let{x:h,z:m,radius:v}=p.pads[f],g=p.frame>=p.land?p.landed===f&&!p.missed:Math.hypot(u.hero.x-h,u.hero.z-m)<=v;i.setXYZW(f,h,m,v,f===p.burned?-1:+g)}i.needsUpdate=!0}function c(){l.removeFromParent(),e.dispose(),o.dispose()}return{update:n,reset:s,dispose:c}}var U2=`
  varying vec2 p;
  void main() {
    p = position.xy;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Ii=`
  varying vec2 p;
  uniform float fade, armed, progress;
  float edge(float d, float w) {
    float aa = clamp(.66*fwidth(d),.001,.06);
    return 1.-smoothstep(max(.0,w-aa),w+aa,abs(d));
  }
  vec3 steel = vec3(.35,1.36,2.4);
  vec3 fire = vec3(2.7,.14,.044);
  vec3 gold = vec3(2.6,1.47,.36);
`,H2=Ii+`
  uniform float locked;
  void main() {
    float r = length(p);
    float angle = abs(atan(p.y,p.x+.00001));
    float facet = abs(mod(angle+.392699,.785398)-.392699);
    float d = r-1.;
    float track = smoothstep(.062,.083,facet);
    float barb = edge(r-.64-1.03*facet,.036)*(1.-smoothstep(.22,.28,facet));
    float tooth = mix(.56*track,1.,locked)*barb*(1.-armed);
    float seal = edge(abs(p.x)+abs(p.y)-.82,.029)*armed;
    float t = 3.141593*progress;
    float crescents = edge(d+.109,.031)*smoothstep(-.04,.04,t-angle)*locked;
    float spark = exp(-12.*abs(angle-t)-7.*abs(d))*locked;
    float flare = exp(-abs(d)*9.);
    float rim = edge(d,.028+.021*locked)*mix(track,1.,locked);
    float bright = rim+tooth+seal+crescents+.32*flare;
    vec3 tint = mix(mix(steel,fire,locked),gold,armed);
    vec3 c = tint*(bright+.065*locked)+vec3(2.2,1.8,1.2)*(spark+.34*seal);
    gl_FragColor = vec4(c,fade*min(.96,bright+spark+(.08+.21*locked)*step(r,1.)));
    ${ge}
  }`,Z2=Ii+`
  void main() {
    float r = length(p);
    float diamond = abs(p.x)+abs(p.y);
    float core = 1.-smoothstep(.31,.42,diamond);
    float ink = 1.-smoothstep(.45,.60,diamond);
    float wire = edge(diamond-.47,.054)+.72*edge(r-.73,.026);
    vec3 hue = mix(steel+vec3(.88),gold,armed);
    gl_FragColor = vec4(hue*(wire+armed*core),fade*min(1.,wire+ink));
    ${ge}
  }`,S0=Ii+`
  void main() {
    float x = p.x;
    float y = p.y+.46*x*x;
    float tip = max(.0,1.-x*x);
    float cut = edge(y,.028*tip);
    float flame = max(.0,1.-abs(y+.18*tip)/(.21*tip+.001));
    float facet = abs(fract(x*3.6+y*2.8)-.5);
    float seam = edge(facet-.18,.045)*smoothstep(.04,.32,tip)*max(.0,1.-abs(y+.14*tip)/(.26*tip+.001));
    float spine = edge(y+.29*tip,.014);
    float tail = .16*edge(y+.54*tip,.007)+.29*spine+.32*seam;
    float rim = exp(-abs(y)*9.);
    float a = min(1.,cut+.67*flame*flame+.62*rim+tail)*smoothstep(.0,.19,tip);
    vec3 tint = mix(fire,gold,armed);
    vec3 prism = mix(steel,vec3(1.9,2.1,2.4),armed);
    vec3 c = tint*(.31+flame+tail+rim)+vec3(3.2)*cut+prism*(spine*(.4+.6*armed)+.52*seam);
    gl_FragColor = vec4(c,fade*a);
    ${ge}
  }`,X2=Ii+`
  uniform float mode; // 0 = launch slip, 1 = airDash intercept, 2 = airSlam plunge
  uniform float reduced;
  void main() {
    float u = p.x * .5 + .5;
    float v = p.y;
    float taper = sin(3.14159 * u);
    float bow = v + .22 * (1. - taper);
    float edgeLip = edge(bow, .042 * taper);
    float body = exp(-abs(bow) * 8.5) * taper;
    float shard = abs(fract(u * 5.2 - v * 2.4 - progress * 2.2 * (1. - reduced)) - .5);
    float crack = edge(shard - .16, .045) * body * (1. - .55 * reduced);
    vec3 col = mode < .5 ? steel : mode < 1.5 ? mix(steel, gold, smoothstep(.2, .85, u)) : mix(steel, fire, smoothstep(.15, .8, u));
    vec3 outCol = col * (.45 * body + .75 * crack) + vec3(2.4, 2.2, 1.9) * edgeLip;
    float a = fade * min(.88, edgeLip + .58 * body + .42 * crack) * smoothstep(.0, .14, min(u, 1. - u));
    if (a <= .003) discard;
    gl_FragColor = vec4(outCol, a);
    ${ge}
  }`,K2=Ii+`
  void main() {
    float r = length(p);
    float diamond = abs(p.x) + abs(p.y);
    float rim = edge(r - .88, .036) + .75 * edge(diamond - .58, .042);
    float glow = exp(-r * 3.6) * .28;
    vec3 tint = mix(steel, fire, armed);
    float a = fade * min(.52, rim * .65 + glow) * step(r, 1.);
    if (a <= .003) discard;
    gl_FragColor = vec4(tint * (rim + glow), a);
    ${ge}
  }`;function V2(t){let e=new _t;e.setAttribute("position",new ye([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]),e.instanceCount=2;let i=new Float32Array(8),a=new Float32Array(2),r={value:0},o={value:0},l=new Le({transparent:!0,depthWrite:!1,uniforms:{sites:{value:i},foot:{value:a},flow:r,guide:o},vertexShader:`
      uniform vec4 sites[2];
      uniform vec2 foot;
      uniform float guide;
      varying vec2 p;
      varying vec4 path;
      void main() {
        vec4 site = sites[gl_InstanceID];
        vec2 delta = (foot-site.xy)/site.z;
        float span = length(delta);
        vec2 dir = span > .001 ? delta/span : vec2(0.,1.);
        float farEdge = site.w < 0. ? 1. : mix(1.,max(1.,span),guide);
        float along = mix(-1.,farEdge,position.y);
        p = dir*along+vec2(-dir.y,dir.x)*position.x;
        path = vec4(position.x,along,span,site.w);
        vec2 at = site.xy+p*site.z;
        gl_Position = projectionMatrix*viewMatrix*vec4(at.x,.023,at.y,1.);
      }`,fragmentShader:Ii+`
      uniform float flow,guide;
      varying vec4 path;
      void main() {
        float r = length(p);
        vec2 q = abs(p);
        float x = min(q.x,q.y), y = max(q.x,q.y);
        float stroke;
        vec3 hue;
        if (path.w < 0.) {
          stroke = edge(y-x,.062)*(1.-smoothstep(.67,.87,r));
          hue = fire;
        } else {
          float point = edge(y-.58-x*.87,.035)*(1.-smoothstep(.24,.32,x));
          float rim = edge(r-.955,.027);
          float shaft = abs(path.x);
          float wave = mod(path.y-.155-.78*shaft+flow,.43)-.215;
          float arrow = edge(wave,.044)*(1.-smoothstep(.13,.19,shaft));
          float trail = smoothstep(1.,1.08,path.y)*smoothstep(.20,.35,path.z-path.y);
          stroke = mix(point,rim,path.w)+guide*trail*(arrow+.42*edge(shaft,.008));
          hue = gold;
        }
        gl_FragColor = vec4(hue*stroke, min(.98,stroke));
        ${ge}
      }`}),s=new Ae(e,l);s.name="Morrow landing signals",s.renderOrder=15,s.frustumCulled=!1,s.visible=!1,t.add(s);function n(u,d,p,f){if(s.visible=u.frame>=u.strike&&u.frame<u.land&&(!u.nightmare||u.burned>=0),!!s.visible){a[0]=d.x,a[1]=d.z,o.value=+(u.burned>=0&&p<0),r.value=f||!o.value?0:(u.frame-u.burnAt)/52;for(let h=0;h<2;h++){let m=u.pads[h],v=h*4;i[v]=m.x,i[v+1]=m.z,i[v+2]=m.radius,i[v+3]=h===u.burned?-1:+(h===p)}}}function c(){s.visible=!1}return{update:n,hide:c}}function J2(t){let e=new _t;e.setAttribute("position",new ye([0,1,0,.14,0,0,0,0,.13,-.14,0,0,0,0,-.13,0,-.66,0],3)),e.setIndex([0,2,1,0,3,2,0,4,3,0,1,4,5,1,2,5,2,3,5,3,4,5,4,1]),e.instanceCount=78;let i={value:0},a={value:0},r={value:new me(1,0,0)},o=new Le({uniforms:{age:i,armed:a,strikeDir:r},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float age,armed;
      uniform vec3 strikeDir;
      varying vec4 tint;
      void main(){
        float k = float(gl_InstanceID);
        float spin = k*2.39996;
        float speed = fract(k*.618);
        float drift = fract(k*.372);
        float t = clamp((age-.16*drift)*1.2,0.,1.);
        float size = (.034+.3*speed*speed)*sin(3.14159*t);
        float angle = k+t*7.;
        vec3 baseAxis = vec3(cos(spin),0.,sin(spin));
        // Bias aerial splinters along the strike plane rather than a uniform circular puff.
        float side = mod(k,2.)*2.-1.;
        vec3 plane = normalize(strikeDir * (side*(.72+.58*speed)) + baseAxis * .48);
        vec3 axis = normalize(mix(baseAxis, plane, .72));
        vec3 normal = normalize(vec3(-axis.z,0.,axis.x)+vec3(.0001,0.,0.));
        vec3 chip = axis*(position.y*cos(angle)-position.x*sin(angle))+normal*position.z;
        chip.y = position.x*cos(angle)+position.y*sin(angle);
        vec3 launch = axis*(t*(3.1+5.2*speed));
        launch.y = t*(8.6*drift-2.35-4.85*t);
        vec3 col = mix(vec3(2.,.24,.035),vec3(.49,1.57,2.42),armed);
        tint = vec4(col*(.56+.4*sin(angle)+position.z*2.)+vec3(.3*speed),1.-t*t);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(launch+chip*size,1.);
      }`,fragmentShader:`
      varying vec4 tint;
      void main() {
        gl_FragColor = tint;
        ${ge}
      }`}),l=new Ae(e,o);return l.frustumCulled=!1,l.visible=!1,t.add(l),(s,n,c,u,d,p)=>{if(l.visible=!d&&c>=0&&c<60,l.position.set(s.x,n,s.z),i.value=c/60,a.value=+u,p&&Number.isFinite(p.x)&&Number.isFinite(p.z)){let f=Math.hypot(p.x,p.z);f>.001&&r.value.set(p.x/f,0,p.z/f)}}}function Q2(t){let e=new _t;e.instanceCount=112,e.setAttribute("position",new ye([0,1,0,-.35,-.72,0,.28,-.32,0,.02,-.11,.15],3)),e.setIndex([0,1,3,1,2,3,2,0,3]);let i={value:0},a={value:0},r={value:0},o={value:0},l=new Le({uniforms:{time:i,hit:a,mode:r,rupture:o},transparent:!0,depthWrite:!1,side:$e,vertexShader:`
      uniform float time, hit, mode, rupture;
      varying vec4 tint;
      void main() {
        float k=float(gl_InstanceID), s=fract(k*.317), h=fract(k*.7411);
        float rise=smoothstep(0.,1.,time-.31*s);
        float fall=smoothstep(-.45,.04,hit);
        float burst=clamp(hit,0.,1.);
        float angle=k*2.39996+rise*.88+.13*time+burst*.3;
        vec3 radial=vec3(cos(angle),0.,sin(angle));
        vec3 side=vec3(-radial.z,0.,radial.x);
        float r=(2.8+s*2.9)*(1.-.66*fall)+burst*(5.+7.*h);
        float y=rise*(1.+6.6*h)*(1.-fall)+burst*(1.-burst)*(1.+11.*s);
        float spin=k+rise*2.9+time*.15+burst*7.;
        vec2 q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*position.xy;
        vec3 chip=side*q.x+vec3(0.,q.y,0.)+radial*position.z;
        vec3 point=radial*r+vec3(0.,y,0.)+chip*(.12+.46*s*s)*rise;
        if(mode>1.5) {
          // Two counter-rotating helices fold inwards on the second lift.
          float th=h*6.283+time*1.8+rupture*3.+s*3.;
          float radius=(5.7-2.1*rupture+.8*h)*(1.-fall)+burst*9.;
          point=vec3(cos(th)*radius,y+rise*rupture*(2.+s*3.),sin(th)*radius)+chip*(.13+s*.62)*rise;
        } else if(mode>.5) {
          // Paired curtains of glass explode out along the cutting edge.
          point.x=(mod(k,2.)*2.-1.)*(3.5+h+rupture*3.+burst*4.)+chip.x*.45;
          point.z=radial.z*3.+chip.z*.32;
          point.y+=chip.y*.44*rise;
        }
        float glint=pow(abs(cos(spin+position.x)),18.);
        vec3 ice=mix(vec3(.12,.35,.65),vec3(2.8,1.08,.24),fall);
        if(mode>1.5) ice=mix(vec3(.36,.08,.88),vec3(3.,.06,.012),rupture);
        else if(mode>.5) ice=mix(vec3(.06,.52,1.25),vec3(2.95,1.3,.2),rupture);
        tint=vec4(ice*(.55+position.z*8.)+glint*3.,rise*(1.-smoothstep(.35,.95,burst))*.85);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        gl_FragColor=tint;
        ${ge}
      }`});l.forceSinglePass=!0;let s=new Ae(e,l);return s.frustumCulled=!1,t.add(s),n=>{s.visible=!!n&&n.frame>=n.launch,s.visible&&(s.position.set(n.origin.x,Ke,n.origin.z),i.value=(n.frame-n.launch)/60,r.value=n.gravity?0:n.nightmare?2:1,s.rotation.y=n.gravity?0:n.yaw,o.value=n.nightmare?J.smoothstep(n.frame,n.burnAt,n.burnAt+35)*(1-J.smoothstep(n.frame,n.land-48,n.land)):J.smoothstep(n.frame,n.strike-5,n.strike+16),a.value=(n.frame-(n.gravity?n.land:n.dive))/60)}}var eg=Ii+`
  void main() {
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spoke=abs(sin(13.*theta+sin(theta*5.)+sin(43.*r)*.19));
    float front=1.-pow(1.-progress,3.);
    float shock=exp(-48.*abs(front-r));
    float veins=(1.-smoothstep(.0,.08,spoke*r))*(1.-smoothstep(front,front+.04,r));
    float flash=exp(-r*8.-progress*9.);
    float power=shock+.6*veins+flash*2.;
    gl_FragColor=vec4(mix(gold,steel,armed)*power+2.*flash,fade*min(1.,power)*(1.-smoothstep(.74,1.,r)));
    ${ge}
  }`,tg=Ii+`
  void main(){
    float x=p.x, y=p.y;
    float cut=abs(y+.23*x);
    float back=abs(y-.23*x);
    float width=.002+.012*(1.-progress);
    float core=edge(cut,width)+armed*edge(back,width);
    float glow=exp(-cut*32.)+armed*exp(-back*32.);
    float spark=exp(-length(p)*12.)*(1.-progress);
    float span=1.-smoothstep(.56,1.,abs(x));
    vec3 c=3.*core+mix(steel,gold,armed)*(glow+spark*3.);
    gl_FragColor=vec4(c,fade*span*min(1.,core+glow+spark));
    ${ge}
  }`,ag=Ii+`
  void main(){
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spiral=theta*5.+log(r+.08)*12.-progress*18.;
    float stream=pow(.5+.5*sin(spiral+sin(theta*8.+r*27.)),5.);
    float ring=exp(-48.*abs(r-.39));
    float fireline=(.12+.88*stream)*exp(-5.*abs(r-.39));
    vec3 c=mix(vec3(.34,.06,.83),fire,stream)*fireline+vec3(3.,.56,.18)*ring;
    c*=smoothstep(.31,.39,r);
    gl_FragColor=vec4(c,fade*(1.-smoothstep(.45,1.,r))*min(1.,.68+ring+stream));
    ${ge}
  }`;function ig(t){let e=Y2(t),i=new Yt;i.name="Morrow aerial duel",t.add(i);let a=J2(i),r=Q2(i),o=V2(i);function l(z,S=i,L=null){let C=new Le({vertexShader:U2,fragmentShader:z,transparent:!0,depthWrite:!1,side:$e,uniforms:{fade:{value:1},armed:{value:0},progress:{value:0},...L??{}}});C.forceSinglePass=!0;let A=new Ae(new zr(2,2),C);return A.renderOrder=17,S.add(A),A}let s=l(tg),n=l(ag);s.name="Morrow gravity cut",n.name="Morrow condemned glass",n.rotation.x=-Math.PI/2,n.renderOrder=13;let c=l(eg);c.rotation.x=-Math.PI/2,c.scale.setScalar(9);let u=l(H2),d=l(Z2),p=l(S0),f=l(S0);u.name="Morrow aerial mark",d.name="Morrow aerial projection",u.material.uniforms.locked={value:0},u.rotation.x=d.rotation.x=-Math.PI/2;let h=new Ae(new Qn(.012,.028,1,6),new Qu({color:11198463,transparent:!0,opacity:.64,depthWrite:!1}));h.renderOrder=16,i.add(h);let m=new Yt;m.name="Morrow air pursuit",m.visible=!1,i.add(m);let v=l(X2,m,{mode:{value:0},reduced:{value:0}});v.name="Morrow air pursuit arc",v.renderOrder=17;let g=l(K2,m);g.name="Morrow air pursuit shadow",g.rotation.x=-Math.PI/2,g.renderOrder=1;function x(z,S,L,C=0){z.visible=S>0;let A=z.material.uniforms;A.fade.value=S,A.armed.value=+L,A.progress.value=C}function w(){u.visible=d.visible=p.visible=f.visible=h.visible=!1,a({x:0,z:0},0,-1,!1,!0),o.hide(),e.reset()}function y(){m.visible=!1,v.visible=!1,g.visible=!1}function k(){i.visible=!1,w(),y()}function b(z,S,L){let C=z.boss;if(!C||!Number.isFinite(C.x)||!Number.isFinite(C.z))return k();w(),i.visible=!0,m.visible=!0;let A=S.stage,R=A==="launch"?0:A==="airSlam"?2:1,_=R===2,D=z.foe?.mind?.warning,T=Number.isFinite(D?.yaw)?D.yaw:Number.isFinite(S.launchYaw)?S.launchYaw:Number.isFinite(C.yaw)?C.yaw:0,I=Math.max(0,Number.isFinite(C.y)?C.y:0),j=J.clamp(I/.45+(A==="airDash"||_?.55:0),0,1),E=v.material.uniforms;E.mode.value=R,E.reduced.value=L?1:0;let O=A==="evasiveLand"?j*.5:j*(L?.55:.92);x(v,O,_,(S.frame??0)/30),v.position.set(C.x+Math.sin(T)*.45,Math.max(.55,I+.78),C.z+Math.cos(T)*.45);let B=R===0?-.22:_?-.38:-.26;v.rotation.set(B,T,_?-.38:.18,"YXZ"),v.scale.set(_?2.15:2.55,_?.72:.56,1),x(g,J.smoothstep(I,.08,.55)*(L?.55:.85),_,0),g.position.set(C.x,Ke+.004,C.z),g.scale.setScalar(.72+.22*Math.min(2.5,I)*.4)}function M(z,S){let L=z?.foe?.mind,C=L?.aerial;if(c.visible=s.visible=n.visible=!1,r(S?null:C),!C||C.frame>Math.max(C.land+(C.gravity?57:24),C.dive+43)){let G=z?.result?null:L?.airPursuit?.active;return G?b(z,G,S):k()}y(),C.gravity||C.frame>=C.land+24?e.reset():e.update(z,S);let{frame:A,lock:R,draw:_,mark:D,strike:T,reversed:I,land:j}=C,E=z.hero,{smoothstep:O,clamp:B}=J;i.visible=!0;let H=O(A,_-10,_)*(1-O(A,T,T+13)),X=C.gravity?!!C.escapedAt:A>=T?I:!!C.contact&&oe(E,D)<=D.radius;u.material.uniforms.locked.value=+(A>=R),x(u,H,X,S?+(A>=R):B((A-R)/(T-R),0,1)),u.scale.setScalar(D.radius),u.position.set(D.x,E.y+.025,D.z);let K=C.pads.findIndex((G,V)=>C.burned!==V&&oe(E,G)<=G.radius);if(C.gravity||A>=j?o.hide():o.update(C,E,K,S),x(d,C.gravity?0:O(E.y,0,.38),K>=0),d.scale.setScalar(.71),d.position.set(E.x,.038,E.z),h.visible=!C.gravity&&E.y>.16,!C.gravity&&!C.nightmare){let G=B((A-T)/36,0,1);x(s,A>=T?(1-G)*(S?.32:1):0,I,G),s.position.set(D.x,C.impactY??E.y+1,D.z),s.rotation.y=C.yaw,s.scale.set(4.5+(S?0:5*O(G,0,.4)),3,1)}else if(C.burned>=0){let G=C.pads[C.burned],V=B((A-C.burnAt)/(j-C.burnAt),0,1);n.position.set(G.x,Ke+.019,G.z),n.scale.setScalar(S?3.6:2.1+2.12*O(V,0,.26)),x(n,O(V,0,.09)*(1-O(A,j,j+18)),!1,S?0:V)}if(!C.gravity&&A>=C.dive){let G=B((A-C.dive)/43,0,1);c.position.set(z.boss.x,Ke+.022,z.boss.z),x(c,(1-G)*(S?.24:1),I,S?.55:G)}if(C.gravity&&A>=j){let G=B((A-j)/45,0,1);c.position.set(C.origin.x,Ke+.022,C.origin.z),x(c,(1-G)*(S?.24:1),!!C.escapedAt,S?.55:G)}h.position.set(E.x,.5*E.y,E.z),h.scale.y=E.y;let F=A-T,Z=O(F,-9,0)*(1-O(F,2,24)),N=S?1:.28+.72*O(F,-9,5),$=C.impactY??E.y+1;for(let G of[p,f]){let V=G===f;x(G,V&&!I?0:Z*(S?.45:1),V),G.position.set(D.x,$,D.z),G.rotation.set(.28,-Math.atan2(C.right.z,C.right.x),V?.58:-.45,"YXZ"),G.scale.set(3.32*N,.92*N,1)}A<T?a(C.origin,.1,A-C.launch,!0,S,C.right):A<j?a(D,$,F,I,S,C.right):a(C.gravity?C.origin:E,.18,A-j,!C.missed,S,C.right)}function P(){e.dispose(),i.removeFromParent(),i.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()})}return k(),{update:M,reset:k,dispose:P}}var o1=`
    vec3 mist(vec3 point){
      vec2 wind = vec2(.026,.009)*uTime;
      vec2 p = point.xz*.14+wind;
      float n = cloud(p*.6);
      float foam = cloud(p*2.6+n*2.4-wind*.43);
      float depth = cloud(p+.63*foam+.48*n);
      float ridge = .37*foam+.63*depth;
      float height = smoothstep(.12,.93,ridge+.04*(point.y+6.));
      float rim = smoothstep(.4,.8,foam+.26*depth);
      float sunset = exp(-abs(p.x)*.43)*smoothstep(.0,4.,-p.y);
      vec3 high = mix(vec3(.64,.89,.95),vec3(1.42,.64,.34),sunset);
      vec3 c = mix(vec3(.036,.098,.164),high,.11*foam+height*height*.94);
      c += vec3(.19,.3,.36)*rim*(.14+n);
      c = mix(c,vec3(.17,.31,.38),smoothstep(31.,80.,length(point.xz)));
      c *= mix(vec3(1.),vec3(.29,.28,.51),smoothstep(.68,1.96,uPhase));
      return c;
    }`,rg={vertexShader:`
    varying vec3 vPoint;
    ${Oa}
    void main(){
      vec3 p = position;
      p.y = -7.1 + 5.8*(cloud(p.xz*.085 + vec2(.025*uTime,.0))-.5);
      p.y += 1.55*sin(dot(p.xz,vec2(.19,.091))+.054*uTime);
      vPoint = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec3 vPoint;
    uniform float uPhase;
    ${Oa}
    ${o1}
    void main() {
      float fade = 1.-smoothstep(40.,82.,length(vPoint.xz));
      gl_FragColor = vec4(mist(vPoint), fade);
      ${ge}
    }`};function og(t,e){let i=new ds(new lh(1),new Le({uniforms:{...t,uSky:{value:e}},vertexShader:`
      uniform float uTime;
      uniform float uPhase;
      varying vec3 vPoint;
      void main(){
        float seed = float(gl_InstanceID);
        float ascent = smoothstep(1.09,1.96,uPhase);
        float t = uTime*.13 + seed*1.93;
        float age = fract(.48+.618034*seed+uTime*.023);
        float turn = .018*uTime+ascent*.39;
        mat2 rotate = mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
        vec2 origin = rotate*instanceMatrix[3].xz;
        float scale = smoothstep(.0,.14,min(age,1.-age));
        if(origin.y>0.) scale *= smoothstep(3.8,5.7,abs(origin.x));
        vec3 p = position*scale;
        float a = t*1.5;
        p.xz = mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
        p = (instanceMatrix*vec4(p,1.)).xyz;
        p.y += 1.16*sin(t) + ascent*13.*age;
        p.xz = rotate*p.xz;
        p.y -= (1.-ascent)*12.;
        vPoint = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform samplerCube uSky;
      varying vec3 vPoint;
      void main(){
        vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
        vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
        vec3 c = vec3(.045,.066,.122)+textureCube(uSky,ray).rgb*vec3(.48,.75,.96);
        c += vec3(1.6,.5,.08)*pow(max(0.,-ray.z),12.);
        gl_FragColor = vec4(c, 1.);
        ${ge}
      }`}),166),a=new sh;for(let r=0;r<i.count;r++){let o=r*2.39996323,l=15.9+6.2*Math.cos(r*6.73)**2,s=.058+.23*Math.sin(r*15.21)**6;a.position.set(Math.sin(o)*l,-4+1.3*Math.cos(o*3),Math.cos(o)*l),a.rotation.set(.53*Math.sin(o),o,.66*Math.cos(r)),a.scale.set(s,s*(2.4+1.15*Math.sin(o)),s*.37),a.updateMatrix(),i.setMatrixAt(r,a.matrix)}return i.name="Rising glass",i.frustumCulled=!1,i}function lg(t){let e=[];for(let r=0;r<670;r++){let o=2.39996323*r,l=10.7+12.6*Math.sin(r*4.34)**2;e.push(Math.sin(o)*l,r*.754877666%1,Math.cos(o)*l)}let i=new Ot;i.setAttribute("position",new ye(e,3));let a=new nh(i,new Le({uniforms:t,transparent:!0,depthWrite:!1,blending:xa,vertexShader:`
      uniform float uTime;
      uniform float uPhase;
      varying float vLight;
      void main(){
        float t = .31*uTime+position.y*73.;
        float h = fract(position.y+uTime*(.018+.013*sin(position.x)));
        vec3 p = vec3(position.x+.62*cos(t), h*12.-1.,position.z+.35*sin(t));
        vec4 view = modelViewMatrix*vec4(p,1.);
        vLight = smoothstep(1.2,4.,-view.z)*sin(h*3.14159)*(.43+.32*sin(t*3.)+.12*uPhase);
        gl_Position = projectionMatrix*view;
        gl_PointSize = clamp((36.+14.*cos(position.z))/max(.1,-view.z),1.6,13.);
      }`,fragmentShader:`
      uniform float uPhase;
      varying float vLight;
      void main(){
        vec2 uv = gl_PointCoord-.5;
        vec3 c = mix(vec3(1.,.74,.33), vec3(.33,.98,1.), smoothstep(.08,1.,uPhase));
        c = mix(c,vec3(1.,.42,.23),smoothstep(1.3,1.99,uPhase));
        gl_FragColor = vec4(c,vLight*exp(-dot(uv,uv)*18.));
        ${ge}
      }`}));return a.name="Embers",a}function sg(t,e,i){let a=new Ae(new zr(192,192,96,96).rotateX(-Math.PI/2),new Le({...rg,uniforms:e,transparent:!0,depthWrite:!1}));a.name="Cloud sea",a.renderOrder=-3;let r=og(e,i);return t.add(a,lg(e),r),o=>{r.visible=o>1.09}}var ng=`
  uniform float uTime;
  attribute vec4 surface;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying vec2 vBoard;
  void main() {
    vec3 p = position;
    if (surface.w == 3.) {
      float sway = sin(p.x * 3. + 2.2 * uTime + 7.6 * uv.y);
      float ripple = sin(p.y * 4.1 + p.x * 3.3 + 4.1 * uTime);
      p += uv.y * vec3(.22 + .17 * sway, .09 * ripple, .34 + .2 * sway + .071 * ripple);
    }
    vPoint = p;
    vBoard = uv;
    vSurface = vec4(pow(surface.rgb / 255., vec3(2.2)), surface.w);
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,cg=`
  float line(float d, float width) {
    float dx = max(.0005, fwidth(d) * .56);
    return (1. - smoothstep(width - dx, width + dx, abs(d))) * min(1., 1.54 * width / dx);
  }
  vec3 paving(vec3 p, vec3 base, float grain, float stone) {
    float x = abs(p.x);
    vec2 along = vec2(x - 1.906, mod(p.z - .2, .9) - .45);
    float panel = line(x - 1.635, .009) + line(x - 2.144, .008);
    float border = max(line(abs(along.x) - .207, .012), line(abs(along.x) - .236, .005));
    float lattice = abs(along.x) + .38 * abs(along.y);
    border = max(border, line(lattice - .164, .012));
    border += .58 * line(length(along.xy * vec2(1.,.62)) - .061, .014);
    float strip = 1. - smoothstep(.182, .219, abs(along.x));
    vec2 slab = vec2(x / 1.625, (p.z - .2) / 1.8);
    float grout = min(1.625 * abs(slab.x - floor(slab.x + .5)), 1.8 * abs(slab.y - floor(slab.y + .5)));
    float edge = line(grout, .011) * (1. - strip);
    float joint = line(grout - .024, .009) * (1. - strip);
    vec2 panelPoint = vec2(x, mod(p.z + 3.4, 3.6) - 1.8);
    float radial = length(panelPoint);
    float faceAngle = atan(panelPoint.y, panelPoint.x + .0001);
    float bloom = abs(cos(faceAngle * 4.));
    float rose = line(radial - .69, .01) + .55 * line(radial - .654, .007);
    rose += line(radial - (.33 + .24 * bloom * bloom), .012);
    rose += line(radial * (1.1 + abs(sin(faceAngle * 4.))) - .392, .013);
    float quill = abs(panelPoint.y) + panelPoint.x * 3.4;
    float crest = max(rose, line(quill - 1.43, .015) * smoothstep(.52, .72, radial));
    float tick = smoothstep(.81, .99, abs(cos(faceAngle * 24.)));
    crest += tick * line(radial - .775, .026);
    float metal = clamp(border + .76 * crest, 0., 1.) * (.68 + .32 * grain);
    vec3 floorTone = base * (1.35 - .64 * strip) * (.83 + .36 * stone);
    floorTone += vec3(.038,.052,.046) * joint;
    floorTone *= 1. - .63 * max(panel, edge);
    floorTone *= 1. - .53 * smoothstep(1.32, 2.28, x);
    return mix(floorTone, vec3(.79,.484,.187), metal);
  }
  float embroidery(vec2 uv) {
    vec2 p = (uv - vec2(.5,.407)) * vec2(1.,2.92);
    float r = length(p);
    float a = atan(p.y, p.x + .00001);
    float outer = line(abs(p.x) - .418, .008) + line(abs(p.x) - .448, .012);
    outer += line(abs(uv.y - .878) - .028, .006) + line(uv.y - .087, .009);
    float lozenge = abs(p.x) + .32 * abs(p.y);
    float sun = line(r - .287, .014) + line(r - .223, .006);
    float rays = line(r - (.279 + .079 * cos(14. * a)), .009);
    float slit = line(lozenge - .202, .012) + line(lozenge - .094, .041);
    return min(1., outer + rays + sun + slit);
  }
`,ug=`
  uniform float uPhase;
  uniform float uBreak;
  uniform vec3 uPlayer;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying vec2 vBoard;
  ${Oa}
  ${cg}
  void main() {
    vec3 p = vPoint;
    vec3 normal = normalize(cross(dFdx(p),dFdy(p)));
    vec3 view = normalize(cameraPosition - p);
    float dist = distance(p,cameraPosition);
    float kind = floor(vSurface.w + .5);
    vec2 q = p.xz + vec2(.323,.742) * p.y;
    float grain = field(q * 192.);
    float soot = field(q * 2.7);
    float weather = .32 * field(q * 19.) + .68 * soot;
    vec3 base = vSurface.rgb;
    float metal = kind == 1. ? 1. : 0.;
    if (kind == 4.) {
      base = paving(p, base, grain, weather);
      metal = smoothstep(.19,.43,base.x);
    }
    if (kind == 3.) {
      metal = embroidery(vBoard);
      base = mix(base, vec3(1.,.622,.256), metal);
      base *= (.8 + .35 * sin(25. * vBoard.x + vBoard.y*.84));
    }
    vec3 sun = normalize(vec3(-.23,.47,-1.));
    float ndl = max(0., dot(normal, sun));
    float rim = 1. - max(0., dot(view, normal));
    vec3 key = vec3(.94,.558,.27) * ndl;
    vec3 cool = vec3(.244,.446,.592) * (.68 + .39 * normal.y);
    cool += vec3(.036,.068,.098) * (1. - abs(normal.y));
    vec3 halfSun = normalize(view + sun);
    float spec = pow(max(0., dot(halfSun, normal)), mix(37., 95., metal));
    vec3 hue = mix(vec3(1., .372, .084), vec3(.081, .843, 1.), smoothstep(.35, 1.66, uPhase));
    float bay = clamp(floor((p.z - 20.) / 3.6 + .5), -2., 5.);
    float y = bay == 0. ? 1.73 : mix(1.30, 1.46, mod(bay, 2.));
    vec3 toFlame = vec3(sign(p.x)*2.46, y, 20. + 3.6 * bay) - p;
    float flame = (1. + .06 * sin(4. * uTime + bay)) / (.36 + dot(toFlame,toFlame));
    float lambert = max(0.,dot(normal, normalize(toFlame)));
    float aureole = pow(max(0.,dot(normal, normalize(view + normalize(toFlame)))), 21.);
    vec3 light = cool + key + hue * flame * (1.66 * lambert + 1.1 * aureole);
    vec3 color = base * light * (.71 + .27 * grain + .31 * weather);
    color += (.14 + 1.45 * metal) * spec * vec3(1.,.67,.37);
    color += metal * base * (.27 + .49 * rim * rim + .21 * uBreak);
    if (kind == 4.) {
      vec3 mirrorRay = reflect(-view, normal);
      float path = max(0., dot(mirrorRay, normalize(vec3(0., .136, -1.))));
      float flash = pow(path, 87.) * (.18 + weather + .24 * grain);
      color += vec3(.28,.148,.067) * flash * (1. - .53 * metal);
      vec2 d = p.xz - uPlayer.xz;
      color *= 1. - .86 * exp(-5.4 * dot(d,d) - max(0.,uPlayer.y) * 2.);
    }
    if (kind == 2.) color = hue * (2.15 + 1.68 * weather + 1.13 * flame) + .21;
    if (kind == 5.) color = base * (1.17 + .56 * weather + 1.44 * uBreak);
    float depth = smoothstep(4., 54., dist);
    float mist = 1. - (1. - .82 * depth) * smoothstep(-14., -.4, p.y);
    vec3 fog = mix(vec3(.111,.19,.25), vec3(.086,.29,.321), 1. - smoothstep(-14.,-5.,p.y));
    color = mix(color, fog, mist * (.83 + .28 * field(q * .39)));
    if (p.y > .14 && dist < 1.56) {
      float dither = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.005837))));
      if (dither > smoothstep(.42,1.56,dist)) discard;
    }
    gl_FragColor = vec4(color,1.);
    ${ge}
  }
`;function l1(t){return new Le({uniforms:t,vertexShader:ng,fragmentShader:ug,side:$e})}function dg(t){return new Le({uniforms:t,vertexShader:`
      varying vec2 vHalo;
      varying float vIntensity;
      uniform float uTime;
      void main() {
        vHalo = uv;
        vec4 p = modelViewMatrix * vec4(position, 1.);
        vIntensity = .59 * smoothstep(.68,1.8,-p.z) * (.94 + .06 * sin(uTime * 4. + position.z));
        p.xy += uv * vec2(.98, .83);
        p.z += .19;
        gl_Position = projectionMatrix * p;
      }
    `,fragmentShader:`
      uniform float uPhase;
      varying vec2 vHalo;
      varying float vIntensity;
      void main() {
        float r = length(vHalo);
        float shine = exp(-r*4.46) + .55 * exp(-r*r*33.);
        float streak = .22 * exp(-24. * abs(vHalo.y) - abs(vHalo.x) * 2.9);
        vec3 light = mix(vec3(1.,.31,.058), vec3(.023,.49,.62), smoothstep(.35,1.66,uPhase));
        gl_FragColor = vec4(light * (shine + streak) * (1.-smoothstep(.69,1.,r)), vIntensity);
        ${ge}
      }
    `,side:$e,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:xa})}var Fa=[-1,1],to=2*Math.PI,Gi=3.6,$t=20,Zt=[2304825,0],tt=[5661815,0],Gt=[10136246,0],Ye=[11696957,1],ut=[16369520,1],pg=[13096660,1],yn=[16764265,2],fg=[1209189,3],_0=[3491413,4],Xl=[7467732,5];function _a(t,e){return Array.from({length:t+1},(i,a)=>e(a/t))}function hg(){let t=[],e=[],i=[],a=[];function r([c,u],d,p,f,h){let m=t.length/3;for(let[v,g,x,w=0,y=0]of h?[d,p,f,h]:[d,p,f])t.push(v,g,x),e.push(c>>16,c>>8&255,c&255,u),i.push(w,y);a.push(m,m+1,m+2),h&&a.push(m,m+2,m+3)}function o(c,u,d){for(let p=0;p<c.length;p++){let f=(p+1)%c.length;c[p]===c[f]?r(d,c[p],u[p],u[f]):u[p]===u[f]?r(d,c[p],u[p],c[f]):r(d,c[p],u[p],u[f],c[f])}}function l(c,u,d,p=8){let f;for(let[h,m,v]of d){let g=m===0?Array(p).fill([c,h,u]):Array.from({length:p},(x,w)=>{let y=to*(w+.5)/p;return[c+m*Math.sin(y),h,u+m*Math.cos(y)]});f&&o(f,g,v),f=g}}function s(c,u,d,p,f=!1){let h;for(let m=0;m<c.length;m++){let v=c[Math.max(m-1,0)],g=c[Math.min(m+1,c.length-1)],x=f?2:0,w=Math.atan2(g[1]-v[1],g[x]-v[x]),y=u*Math.sin(w),k=-u*Math.cos(w),[b,M,P]=c[m],z=(L,C)=>f?[b+d*C,M+L*k,P+L*y]:[b+L*y,M+L*k,P+d*C],S=[z(-1,1),z(1,1),z(1,-1),z(-1,-1)];h?o(h,S,p):r(p,...S),h=S}r(p,...h)}function n(){let c=new Ot;return c.setAttribute("position",new ye(t,3)),c.setAttribute("surface",new ec(e,4)),c.setAttribute("uv",new ye(i,2)),c.setIndex(a),c.computeBoundingSphere(),c}return{face:r,rib:s,shaft:l,build:n}}function mg({face:t,rib:e}){let i=a=>Math.sqrt(160.0225-a*a);for(let a=0;a<16;a++){let r=(a-8)*.32,o=r+.32,l=i(r),s=i(o);t(Ye,[r,-.005,l-.012],[r,0,l+.01],[o,0,s+.01],[o,-.005,s-.012]),t(_0,[r,0,l+.01],[r,0,12.84],[o,0,12.84],[o,0,s+.01])}t(_0,[-2.56,0,12.84],[2.56,0,12.84],[2.56,0,38],[-2.56,0,38]),t(Zt,[-2.56,-.9,38],[-2.56,0,38],[2.56,0,38],[2.56,-.9,38]),t(Zt,[-2.56,-.9,12.34],[2.56,-.9,12.34],[2.56,-.9,38],[-2.56,-.9,38]);for(let a of Fa){let r=(o,l,s,n,c)=>e([[a*o,l,12.36],[a*o,l,38]],s,n,c,!0);r(2.43,-.45,.45,.13,tt),r(2.54,-.16,.105,.11,Gt),r(2.52,-.34,.034,.09,Ye),r(2.49,-.77,.085,.14,Zt),r(2.54,-.88,.03,.1,ut),r(2.42,.075,.075,.225,tt),r(2.42,.16,.026,.218,Gt),r(2.42,.195,.013,.193,Ye);for(let o=-2;o<5;o++){let l=$t+(o+.5)*Gi;for(let s of Fa){let n=c=>[2.36*a,-3.36+2.48*Math.sin(c*1.42),l+s*1.63*Math.cos(c*Math.PI/2)];e(_a(9,n),.24,.24,tt,!0),e(_a(9,c=>{let[u,d,p]=n(c);return[u+a*.25,d,p]}),.055,.026,Ye,!0)}for(let s of[-1.2,0,1.2]){let n=l+s;for(let c of Fa)e(_a(6,u=>[2.414*a,.24+.39*(1-u*u),n+c*u*.53]),.061,.076,Gt,!0);e([[2.41*a,.2,n],[2.41*a,.63,n]],.042,.084,Ye,!0)}e([[2.41*a,.71,l-Gi/2],[2.41*a,.71,l+Gi/2]],.068,.161,tt,!0),e([[2.41*a,.794,l-Gi/2],[2.41*a,.794,l+Gi/2]],.016,.158,ut,!0)}}}function s1({shaft:t},e,i,a,r){t(e,a,[[i-1.38*r,0],[i-.74*r,.123*r,ut],[i-.68*r,.143*r,Ye],[i-.53*r,.067*r,Zt],[i-.34*r,.172*r,Xl],[i-.075*r,.034*r,Xl],[i,0,ut]],5)}function vg(t,e,i,a){let{shaft:r,rib:o}=t,l=2.46*i,s=$t+a*Gi,n=a===0?.27:a%2?0:-.16;r(l,s,[[-9.25+.69*Math.sin(a*4),0],[-5.8,.23,Ye],[-5.24,.45,Zt],[-5.06,.46,ut],[-4.88,.34,Gt],[-3.18,.32,tt],[-2.84,.52,tt],[-2.72,.52,Ye],[-1.17,.41,Zt],[-.54,.54,tt],[-.24,.36,Gt],[.1,.31,tt],[.28,.31,Gt],[.33,.3,ut],[.45,.21,Zt],[1+n,.16,tt],[1.11+n,.24,Gt],[1.15+n,.26,Ye],[1.19+n,.24,ut],[1.23+n,.13,Zt],[1.48+n,.174,yn],[1.73+n,.103,yn],[1.75+n,.215,Ye],[1.79+n,.19,ut],[1.94+n,.072,Zt],[2.02+n,.073,ut],[2.26+n,0,Ye]],8);for(let c of Fa)for(let u of Fa)o([[l+c*.126,1.2+n,s+u*.124],[l+c*.126,1.76+n,s+u*.124]],.018,.018,Ye);if(e.push([l,1.46+n,s]),a<5){o(_a(15,c=>[i*2.68,-2.5-6.8*c*(1-c),s+c*Gi]),.026,.033,ut,!0),s1(t,i*2.68,-4.2,s+Gi/2,1.57);for(let c of Fa)r(2.414*i,s+c*1.2,[[.2,.085],[.28,.105,ut],[.54,.065,tt],[.66,.105,Gt]],5)}}function gg({face:t,rib:e,shaft:i},a){let r=a*5.05,o=20.46;e([[a*3.27,6.36,o],[a*6.19,6.36,o]],.043,.049,Ye);for(let s of Fa){let n=r+s*1.07;i(n,o,[[6.36-.22,0],[6.36,.091,Ye],[6.36+.11,.093,ut],[6.36+.26,0,ut]],5)}let l=(s,n)=>{let c=2*s-1;return[r+a*.819*c,6.36-n*(5-.86*Math.abs(c)+.08*Math.sin(36*s)*Math.pow(n,8)),o+.078*Math.sin(s*25+.36*n),s,n]};for(let s=0;s<24;s++)for(let n=0;n<16;n++){let c=s/24,u=n/16,d=(s+1)/24,p=(n+1)/16;t(fg,l(c,u),l(d,u),l(d,p),l(c,p))}}function Cl({shaft:t},e,i,a,r,o){t(e,i,[[a,o],[a+.085*r,o,Ye],[a+.145*r,.73*o,Gt],[a+.23*r,.51*o,Zt],[a+.25*r,.76*o,ut],[a+.36*r,.53*o,tt],[a+.81*r,.18*o,tt],[a+.83*r,.24*o,Ye],[a+.91*r,.115*o,ut],[a+r,0,ut]],6)}function xg(t,e){let{shaft:i,rib:a}=t,r=e*3.49,o=e===-1;i(r,$t,[[-16,0],[-10,.59,tt],[-9.1,.94,Zt],[-8.8,1.07,Ye],[-8.4,1.09,Gt],[-7.7,.88,tt],[-3.6,.96,tt],[-2.9,1.38,Gt],[-2.77,1.38,Ye],[-1.23,1.24,Zt],[-.67,1.34,tt],[-.23,1.36,Gt],[.11,1.15,tt],[.18,1.11,Ye],[.44,1,Gt],[1.21,.94,tt],[1.28,1.01,Ye],[1.37,1.01,ut],[1.54,.87,Gt],[4.96,.69,tt],[5.17,.85,Gt],[5.28,.88,ut],[5.42,.99,tt],[5.56,.97,Ye],[5.84,.74,Zt],[7.91,.56,tt],[8.14,.72,Gt],[8.22,.74,Ye],[8.39,.57,Zt],[8.39,0,tt]]);for(let s of Fa){let n=$t+.684*s;for(let u of Fa){let d=r+u*.318;i(d,n,[[1.41,.182],[1.67,.165,Ye],[1.84,.107,ut],[4.86,.098,pg],[5,.126,Ye],[5.3,.198,ut],[5.38,.154,Zt],[6.58,.084,Gt],[7.64,0,Ye]],6)}let c=(u,d,p)=>[r+d*Math.sin(u),3.45+p*Math.cos(u),$t+s*.826];a(_a(4,u=>c(u*to,.285,1.34)),.038,.022,ut),a(_a(4,u=>c(u*to,.134,.59)),.028,.024,Xl),Cl(t,r+e*.6,$t+s*.41,5.5,o&&s===1?2.1:4.74,.318)}if(!o)Cl(t,r,$t,8.29,6.5,.73);else for(let s=0;s<4;s++){let n=8.61+.62*s,c=.51-.09*s;i(r+Math.sin(s)*.56,$t+Math.cos(s)*.4,[[n,0],[n+.28,c,tt],[n+.34,c,Ye],[n+c+.5,0,Zt]],5)}let l=e*6.68;i(l,$t,[[-11,0],[-6.21,.41,tt],[-4.1,.49,tt],[-3.8,.61,Ye],[-2.12,.46,Zt],[-.31,.67,tt],[.17,.67,Gt],[.24,.69,Ye],[.68,.41,tt],[4.49,.31,tt],[4.62,.49,ut],[4.81,.48,Gt]]),Cl(t,l,$t,4.76,o?5.73:4.21,.56);for(let s of Fa){let n=c=>[l-e*c*3.1,s>0?4.49+3.59*c*c:-3.76+3.63*Math.sin(c*1.56),$t];a(_a(12,n),.231,.36,tt),a(_a(12,c=>{let[u,d]=n(c);return[u,d+s*.15,$t]}),.043,.39,Ye)}gg(t,e)}function yg(t,e){let{rib:i,shaft:a}=t,r=3.26;for(let o of Fa){xg(t,o);let l=(s,n,c)=>[o*(r+n)*(1-s*s),5.47+(4.02+1.24*n)*s,$t+c];for(let[s,n,c,u]of[[0,.565,.48,Zt],[-.354,.136,.58,Gt],[-.51,.056,.62,ut],[-.615,.041,.46,Ye],[.29,.194,.54,tt],[.49,.084,.59,Ye]])i(_a(20,d=>l(d,s,0)),n,c,u);for(let s=1;s<13;s++)i([l(s/13,-.29,0),l(s/13,.314,0)],.026,.53,Ye);for(let s of Fa){i(_a(20,c=>l(c,-.202,s*.5)),.033,.024,ut);let n=c=>{let u=to*c,d=.968+.071*Math.cos(10*u);return[o*2.158+d*Math.cos(u),8.87+d*Math.sin(u),$t+s*.13]};i(_a(60,n),.035,.045,Ye),i(_a(28,c=>[o*2.158+.795*Math.cos(c*to),8.87+.795*Math.sin(c*to),$t+s*.15]),.026,.024,ut);for(let c=0;c<5;c++)i([n(c/5),n((c+2)/5)],.024,.037,Ye)}i(_a(24,s=>[o*3.46*s,9.36-s*.86-6.1*s*(1-s),$t+.7]),.023,.024,ut),s1(t,o*1.73,7.42,$t+.7,.81)}Cl(t,0,$t,9.87,3.04,.43),a(0,$t,[[8.31,0],[8.57,.17,Xl],[8.86,.17,yn],[9.49,.71,Ye],[9.6,.716,ut],[10.14,.3,tt]]),e.push([0,8.67,$t])}function wg(t,e){let i=hg(),a=[];mg(i);for(let l of Fa)for(let s=-2;s<=5;s++)vg(i,a,l,s);yg(i,a);let r=new Ae(i.build(),l1(e));r.name="Morrow | Approach";let o=new Ae(bg(a),dg(e));o.name="Morrow | Lanterns",t.add(r,o)}function bg(t){let e=[],i=[],a=[];for(let o of t){let l=e.length/3;e.push(...o,...o,...o,...o),i.push(-1,-1,-1,1,1,1,1,-1),a.push(l,l+1,l+2,l,l+2,l+3)}let r=new Ot;return r.setAttribute("position",new ye(e,3)),r.setAttribute("uv",new ye(i,2)),r.setIndex(a),r}function Za(t){return!!(t?.final&&!t.final.temporary)}var kg=[{phase:.145,name:"turn",gain:.19},{phase:1.06,name:"strike",gain:.32},{phase:1.31,name:"heartbeat",gain:.56},{phase:1.51,name:"ascent",gain:.26}];function zg(t){return(e,i,a=2)=>{if(!(i<=e||!t.audible||!t.levels.effects))for(let r of kg)r.name==="turn"&&a!==1||e>=r.phase||i<r.phase||t.hall.play(r.name,r.gain)}}function n1(t){return t.uHallWave??={value:[new Bt(0,0,0,0),new Bt(0,0,0,0)]},t.uHallWave.value}var c1=`
  uniform vec4 uHallWave[2];
  vec3 hallTint(float amplitude) {
    return abs(amplitude)*mix(vec3(.17,.52,1.),vec3(1.,.54,.16),step(0.,amplitude));
  }`,vl=72,Mg={reversal:1,airReverse:.92,turnback:.84,shatter:.7,turnblade:-.52,resonate:-.38,release:-.47,shear:-.46,cleave:-.52,perfectCut:-.56,mirrorBurst:-.34,egress:-.42,slam:-.44,airCrash:-.54,vision:-.26,survive:.28,restore:.58};function Pg(t,e){let[i,a]=n1(e),r=t.environmentIntensity,o=0;function l(){o=0,i.set(0,0,0,0),a.copy(i),t.environmentIntensity=r}function s(d,p){d.w&&(d.z+=p*vl,d.z>=92&&(d.w=0))}function n(d,p){if(i.w&&i.z<vl*.135){if(Math.abs(p)<=Math.abs(i.w))return}else a.copy(i);i.set(d.x,d.z,0,p)}function c(d){let p=d.z/vl;return Math.abs(d.w)*J.smoothstep(p,0,.046)*(1-J.smoothstep(p,.046,.24))}function u(d,p,f){let{foe:h,events:m}=d,{phase:v,split:g,stage:x,targetPhase:w}=h.mind,y=x==="turn"&&o<1.31&&v>=1.31,k=w===2&&v<1.31;if(f||d.result||Za(h.mind)||h.mind.verdict||g||k){l(),o=v;return}if(o=v,!p)return;s(i,p),s(a,p),y&&(a.set(0,0,0,-.78),i.set(0,0,-vl*.215,.58));let b=0,M;for(let P of m){let z=P.kind==="parry"?P.perfect?.82:.48:P.kind==="morrow"?Mg[P.cue]:0;z&&Math.abs(z)>Math.abs(b)&&(b=z,M=P.site??(P.pane>=0?dt(P.pane):P))}b&&n(M,b),t.environmentIntensity=r*(1+.61*Math.max(c(i),c(a)))}return{update:u,reset:l,dispose:l}}var u1=`
  uniform vec3 uSource;
  const vec3 silver = vec3(.58,.77,1.);
  const vec3 pearl = vec3(1.,.91,.74);
`,Sg=`
  varying vec3 vRay;
  uniform mat3 uRoll;
  uniform float uShadow;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  uniform float uPhase;
  uniform float uInversion;
  ${u1}
  ${Oa}
  ${c1}

  // The same front that gilds the stone climbs into the gas beyond it.
  // Fold the light into the existing dust field so the stars catch in
  // succession even if the eclipse is behind the camera.
  vec3 afterglow(vec4 wave, vec3 ray, float vapor, float glints) {
    if (wave.w == 0. || wave.z <= 0.) return vec3(0.);
    float reach = wave.z + dot(normalize(vRay).xz,wave.xy);
    float crest = .008*(reach-25.);
    float fold = .18*(vapor-.5)+.055*ray.x*ray.z;
    float offset = ray.y + fold - crest;
    float hot = exp(-abs(offset)*68.);
    float veil = exp(-abs(offset)*12.);
    float curtain = .5+.5*sin(97.*ray.x+53.*ray.z+34.*vapor);
    float shaft = curtain*curtain*curtain*smoothstep(-.03,.1,offset);
    float curve = smoothstep(0.,16.,wave.z)*(1.-smoothstep(42.,92.,wave.z));
    float light = (.06+.23*shaft)*veil + hot*(.036+.14*vapor) + 3.*veil*glints;
    return hallTint(wave.w)*curve*light;
  }

  vec3 abyss(vec3 ray, float vapor, float alignment) {
    float horizon = exp(-abs(ray.y+.062)*4.8);
    float glow = pow(max(0.,alignment),4.);
    vec3 blue = vec3(.28,.51,.89);
    float light = (.021+.17*glow)*horizon;
    vec2 flow = ray.xz/(.39+abs(ray.y));
    float clouds = cloud(flow*3.6 + vapor + vec2(.017*uTime,0.));
    float fog = smoothstep(.21,.83,clouds*.61+vapor*.39);
    float curtain = field(normalize(ray.xz+vec2(.00001))*26.+vec2(.09*uTime,ray.y*.74));
    vec3 c = blue*(.0028+light*(.31+1.25*fog*fog));
    c += vec3(.41,.67,1.)*(.11+.89*curtain)*light*glow;
    c += vec3(1.,.56,.27)*(.007+.055*glow)*pow(horizon,5.)*(.2+fog);
    return c;
  }

  vec3 corona(vec2 uv,float r,float w,vec3 bg) {
    vec2 d = uv/max(r,.0001);
    float bend = field(d*21. + .09*uTime);
    float fire = field(d*83. - .17*uTime);
    float h = abs(r-1.);
    float flakes = .3+.7*max(0.,dot(d,vec2(-.8,.6)));
    float ring = 1.-smoothstep(.009,.018+w,h);
    float plasma = exp(-h*(7.+12.*bend));
    vec3 amber = vec3(1.,.48,.18);
    vec3 c = bg+silver*(.16*exp(-r*.52)+.62*exp(-r*1.53));
    c += amber*(.28+.8*fire)*exp(-h*(3.+6.*bend))*flakes;
    c += pearl*(ring*4.8 + plasma*(.98+1.2*fire))*flakes;
    c *= .009+.991*smoothstep(.937,1.,r);
    float belt = uv.y + uv.x*.145;
    float arc = abs(belt-.036*sin(uv.x*1.6));
    float spread = exp(-abs(uv.x)*.43);
    float dust = field(vec2(uv.x*1.3+uTime*.3,belt*48.));
    float disk = exp(-arc*7.)*spread;
    c += amber*disk*(.24+.76*dust)*(.31+.69*smoothstep(.6,1.,r));
    c += pearl*spread*exp(-arc*62.)*(.18+1.4*dust);
    c += pearl*exp(-length(uv-vec2(-.72,.69))*7.)*3.1;
    return c;
  }

  // Fixed celestial features make the rotation legible even when the
  // eclipse is behind the viewer. Use two offset grids to break repetition.
  float stars(vec2 p, float density) {
    vec2 cell = floor(p);
    vec3 h = fract(cell.xyx*vec3(.1031,.103,.0973));
    h += dot(h,h.yzx+33.33);
    vec3 seed = fract((h.xxy+h.yzz)*h.zyx);
    vec2 q = fract(p)-.15-.7*seed.xy;
    float focus = exp(-dot(q,q)*220.);
    return focus*smoothstep(1.-density,1.,seed.z);
  }

  void main() {
    // The clear mirror still needs a black sky in the reflected camera.
    if (uDuel.x >= 1.) {
      gl_FragColor = vec4(0.,0.,0.,1.);
      return;
    }
    vec3 ray = normalize(vRay)*uRoll;
    vec3 toLight = (uSource - cameraPosition)*uRoll;
    vec3 axis = normalize(toLight);
    vec3 side = normalize(cross(axis,vec3(0.,1.,0.)));
    vec3 up = cross(side,axis);
    float memory = smoothstep(.08,1.,uPhase);
    float turn = uInversion;
    float surge = 4.*turn*(1.-turn);
    float size = 1. + .82*memory + 1.45*turn + 1.7*surge;
    float rift = uTransit.x;
    float cosmos = max(rift,uTransit.y);
    size += rift*6.8 + 1.38*uTransit.y + 2.5*surge;
    size *= uDuel.z;
    vec2 uv = vec2(dot(ray,side),dot(ray,up))*length(toLight)/size;
    float r = length(uv);
    float w = max(.009,fwidth(r));
    float front = max(dot(axis,ray),0.);
    float mist = exp(-abs(ray.y+.015)*9.);
    vec2 flow = ray.xz/(.21+abs(ray.y)) + vec2(.014*uTime,0.);
    float vapor = cloud(flow*2.4+cloud(flow*.8));
    float veil = .61+.68*vapor;
    vec3 c = silver*(.0019+.012*mist*veil);
    float dusk = memory*(1.-turn);
    c += vec3(.47,.035,.023)*dusk*(.016+.122*mist*vapor);
    if (turn > 0.) {
      vec3 voidLight = abyss(ray,vapor,front);
      c = mix(c,voidLight,smoothstep(.0,.64,turn));
    }
    vec2 fieldPos = vec2(atan(ray.x,-ray.z),asin(clamp(ray.y,-1.,1.)));
    float belt = abs(ray.y+.21*ray.x+.052*ray.z);
    float streak = exp(-belt*17.);
    float sparks = stars(fieldPos*67.,.031) + stars(fieldPos*131.+9.,.062)*.53;
    vec3 fire = mix(vec3(1.,.29,.11),silver,smoothstep(.15,.81,turn));
    c += fire*(.2+.8*memory)*(sparks*(.21+streak+surge)+streak*veil*(.003+.052*memory+.13*surge));
    c += silver*surge*.036*veil;
    if (cosmos > .0) {
      float stream = abs(ray.y+.46*ray.x+.22*ray.z+.23*(vapor-.5));
      float lane = exp(-stream*5.);
      float nebula = pow(vapor,3.)*(.2+lane)*(.52+.48*front);
      vec3 aurora = mix(vec3(.12,.37,.93),vec3(.53,.26,.68),smoothstep(-.7,.8,ray.x));
      c += cosmos*(aurora*(.027+.83*nebula)+silver*(sparks*(.85+2.*lane)+.04*lane));
      c += cosmos*pearl*(pow(lane,5.)*nebula*.43+mist*front*.046);
    }
    for (int i=0; i<2; i++) c += afterglow(uHallWave[i],ray,vapor,sparks);
    c *= 1.-smoothstep(.03,.69,uDuel.x);
    if (front > .0) {
      float limb = abs(r-.64);
      float edge = 1.-smoothstep(.028,.028+w,limb);
      float flake = .56+.44*max(0.,dot(normalize(uv+vec2(.001)),vec2(-.6,.8)));
      float streak = exp(-abs(uv.y-.49)*32.-abs(uv.x+.44)*1.78);
      float glare = exp(-length(uv-vec2(-.415,.49))*5.);
      float halo = .087*exp(-r*.132)+.41*exp(-r*.64);
      float beam = exp(-abs(uv.x)*1.15-abs(uv.y)*.19);
      vec3 disc = c+silver*(halo*veil+.12*beam);
      disc += pearl*(edge*3.9+1.6*exp(-limb*9.))*flake;
      disc *= .033+.967*smoothstep(.48,.63,r);
      disc += pearl*(glare*6.+streak*.71);
      disc += vec3(1.,.051,.017)*memory*exp(-abs(r-.73)*10.)*(.47+.76*vapor);
      disc *= mix(vec3(1.),vec3(1.,.24,.16),memory*exp(-r*.32));
      if (turn > 0.) disc = mix(disc,corona(uv,r,w,c),smoothstep(.0,.56,turn));
      if (rift > .0) disc = mix(disc,corona(uv,r,w,c),smoothstep(.01,.19,rift));
      if (uDuel.y > .55) {
        // The contracting ring concentrates into a single pearl of light.
        float last = smoothstep(.66,.84,uDuel.y);
        float sliver = exp(-abs(uv.y)*1.7-abs(uv.x)*.084);
        disc += pearl*last*(5.*exp(-r*1.38)+.78*sliver);
      }
      c = mix(c,disc,smoothstep(.52,.95,front));
    }
    vec3 nightfall = mix(vec3(.13,.016,.021),vec3(.009,.026,.078),turn);
    vec3 shadow = nightfall*(.03+mist*veil*.48) + fire*sparks*.38;
    c = mix(c,shadow,uShadow)*(1.-uTransit.z);
    c *= 1.-smoothstep(uDuel.y > 0. ? .85 : .28,1.,uDuel.x);
    if (rift > .0 && rift < 1.) {
      float crack = abs(atan(uv.y,uv.x));
      float peel = length(vec2(ray.x,ray.y-.16))+.12*field(vec2(crack*12.,.5));
      c += silver*exp(-abs(peel-rift*1.4)*31.)*.49*sin(rift*3.14159);
    }
    gl_FragColor = vec4(c,1.);
    ${ge}
  }`,d1=`
  varying vec3 vPoint;
  ${u1}
  vec3 stoneColor() {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 light = normalize(uSource-vPoint);
    float alignment = max(dot(n,light),0.);
    float glint = pow(max(dot(reflect(-eye,n),light),0.),42.);
    float edge = pow(1.-abs(dot(n,eye)),4.);
    float exposure = 1./(1.+.005*dot(uSource-vPoint,uSource-vPoint));
    float haze = exp(-abs(vPoint.y)*.24)*smoothstep(14.,62.,distance(cameraPosition,vPoint));
    vec3 c = silver*(.0013+.0045*haze+.012*exposure*alignment);
    c += silver*(.079*edge*alignment+.48*glint)*exposure;
    return c;
  }`,_g=`
  ${d1}
  void main() {
    gl_FragColor = vec4(stoneColor(),1.);
    ${ge}
  }`;function Cg(t,e){n1(e);let i=new Ae(new tc(2,2,2),new Le({uniforms:e,vertexShader:Yu.vertexShader,fragmentShader:Sg,side:rd,depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=2,t.add(i)}function Lg(t,e){let i=new ln(14083839,3.5);i.position.copy(e);let a=new od(7375010,14150911,.26);return t.environmentIntensity=.36,t.add(i,a),(r,o,l=0)=>{i.position.copy(e),o&&(i.position.z-=o.z),i.intensity=3.5-.65*r+3.8*r*(1-r)+.42*l,a.intensity=.31+r*.19+(o?.36:0)+.19*l}}var Ag={vertexShader:`
    attribute vec4 finishData;
    uniform float uInversion;
    uniform mat3 uRoll;
    uniform vec4 uDuel;
    varying vec3 vPoint;
    varying vec4 vStone;
    varying float vDepth;
    void main() {
      vec3 p = position;
      float island = floor(finishData.w*.25);
      vStone = vec4(finishData.rgb/255.,finishData.w-island*4.);
      if (island > .5) {
        // Distant choir descends into view as the world rolls. Author it
        // overhead in the final pose, then transform with the nearer arches.
        p.xy *= -1.;
        float delay = island > 7.5 ? .16+.11*sin(position.x) : .36;
        float lift = smoothstep(delay,.94,uInversion);
        p.y -= (1.-lift)*78.;
        if (island > 7.5) p.y -= 12.;
      } else {
        // Keep the entire arcade rigid. The nearer piers must pass exactly
        // through horizontal at half turn, without jumping across the plane.
        p.y += smoothstep(.64,1.,uInversion)*2.7;
      }
      // Leave the approaching arena a clear corridor at the midpoint.
      p.xz *= 1.+1.32*4.*uInversion*(1.-uInversion);
      vDepth = length(p.xz);
      vPoint = uRoll*p;
      // The suspended choir rises, the lower arcade dives. The two
      // districts part on opposite helices outside the combat circle.
      if (uDuel.y > 0.) {
        float crown = step(.5,island);
        float direction = 2.*crown-1.;
        float travel = smoothstep(.03+.12*crown,.61+.09*crown,uDuel.y);
        float a = direction*travel*.72;
        vPoint.xz = mat2(cos(a),sin(a),-sin(a),cos(a))*vPoint.xz*(1.+travel*.42);
        vPoint.y += direction*travel*travel*(32.+13.*crown);
      }
      gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
    }`,fragmentShader:`
    varying float vDepth;
    varying vec4 vStone;
    uniform float uInversion;
    uniform float uPhase;
    uniform vec4 uTransit;
    uniform vec4 uDuel;
    uniform float uTime;
    ${d1}
    ${c1}

    // Light runs up the piers and then across the rose windows. Its front
    // catches metal inlay sharply, leaving a softer afterimage in the glass.
    vec3 resonance(vec4 wave, float edge, float facing) {
      if (wave.w == 0. || wave.z <= 0.) return vec3(0.);
      float lag = wave.z-length(vPoint.xz-wave.xy)-.91*abs(vPoint.y);
      float crest = exp(-abs(lag)*.36);
      float tail = smoothstep(-4.,2.,lag)*(1.-smoothstep(1.,28.,lag));
      float trim = step(.5,vStone.w);
      float enamel = step(1.5,vStone.w);
      float rim = (.25+.75*edge+.48*facing)*(.06+.61*trim);
      vec3 glow = hallTint(wave.w)*(rim*(crest+.22*tail)+enamel*(.97*crest+.63*tail));
      return glow*(1.-smoothstep(65.,92.,wave.z));
    }
    void main() {
      float wake = smoothstep(.09,.92,uPhase);
      float surge = 4.*uInversion*(1.-uInversion);
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 light = normalize(uSource-vPoint);
      vec3 eye = normalize(cameraPosition-vPoint);
      float distanceFade = smoothstep(23.,66.,vDepth);
      float facing = max(0.,dot(n,light));
      float edge = pow(1.-abs(dot(n,eye)),3.);
      float glint = pow(max(0.,dot(reflect(-eye,n),light)),24.);
      float polish = vStone.w > .5 ? 1. : .17;
      vec3 color = stoneColor();
      vec3 tint = mix(vec3(.59,.71,1.),vec3(1.,.37,.18),wake*(1.-uInversion));
      float wash = facing*.67+.3*max(0.,n.y)+.23*edge;
      color += tint*wash*(.003+.024*vStone.b*vStone.b)*(.48+.82*wake+surge);
      color += tint*polish*(.19*edge*facing+.58*glint)*(.11+wake);
      if (vStone.w >= 1.5) {
        float flame = .78+.22*sin(1.8*uTime+.38*vPoint.x+vPoint.y);
        vec3 enamel = mix(vec3(.22,.53,1.),vec3(1.,.54,.19),step(2.5,vStone.w));
        color += enamel*flame*(.017+wake*.13+surge*.49)*(.22+.79*facing);
      }
      float fog = exp(-abs(vPoint.y)*.061);
      float horizon = .22+.78*fog;
      vec3 mist = vec3(.22,.39,.65)*(.028+.064*wake+.08*surge);
      color = mix(color,mist*horizon,.52*distanceFade);
      color += silver*(.006+.012*wash)*uInversion;
      if (vStone.w > 1.5 && vDepth > 46.) {
        color += mix(vec3(.17,.52,1.),vec3(1.,.55,.17),step(2.5,vStone.w))*
          (.24+.23*sin(vPoint.y*.61+uTime*.45))*uInversion;
      }
      for (int i=0; i<2; i++) color += resonance(uHallWave[i],edge,facing);
      color *= 1.-.57*uInversion*smoothstep(.0,9.,-vPoint.y);
      if (uDuel.x > 0.) {
        // The last light passes through the actual tracery as it departs.
        float cut = abs(vPoint.y)-uDuel.y*60.+5.;
        float seam = exp(-.68*abs(cut))*smoothstep(.01,.19,uDuel.y);
        color += mix(silver,pearl,step(2.5,vStone.w))*seam*(.064+.48*edge+.12*polish);
        color *= 1.-smoothstep(.08,.7,uDuel.x);
      }
      gl_FragColor = vec4(color*(1.-uTransit.z),1.);
      ${ge}
    }`},Rg={vertexShader:`
    attribute vec4 finishData;
    uniform float uPhase;
    varying vec4 vStone;
    varying vec3 vPoint;
    void main() {
      vPoint = position;
      float island = floor(finishData.w * .25);
      vStone = vec4(pow(finishData.rgb / 255.,vec3(2.2)), finishData.w - 4. * island);
      if (island > .5) {
        float stagger = abs(island-3.) * .1;
        float ascent = smoothstep(1.02 + stagger,1.78 + stagger,uPhase);
        if (ascent == 0.) {
          gl_Position = vec4(0.,0.,2.,1.);
          return;
        }
        vPoint.y -= 30. * (1. - ascent);
      }
      gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
    }
  `,fragmentShader:`
    varying vec3 vPoint;
    varying vec4 vStone;
    uniform float uPhase;
    uniform float uBreak;
    ${Oa}
    ${o1}

    void main() {
      vec3 p = vPoint;
      vec3 n = normalize(cross(dFdx(p),dFdy(p)));
      vec3 view = normalize(cameraPosition - p);
      vec2 plane = p.xz + p.y * vec2(.72,-.61);
      float fleck = field(plane * 19.);
      float stain = field(vec2(dot(p.xz,vec2(3.15,-4.1)),p.y*.84));
      float patina = .57 + .32*stain + .21*fleck + .13*field(plane * .83);
      float vertical = .5 + .5*n.y;
      float sky = .26 + .74 * vertical;
      float grazing = 1. - clamp(dot(n,view),0.,1.);
      vec3 sun = normalize(vec3(-.22,.44,-1.));
      float amber = max(0.,dot(n,sun));
      float edge = grazing*grazing * (.4 + .6*amber);
      float wash = exp(-abs(p.y-.6)*.30);
      vec3 cold = mix(vec3(.027,.093,.14),vec3(.31,.53,.65),sky*sky);
      vec3 sunTint = mix(vec3(1.,.49,.265),vec3(.98,.34,.43),.5*uPhase);
      vec3 fire = sunTint * (1.37*amber + .76*edge);
      vec3 up = vec3(.042,.51,.54) * wash * (1.-.77*vertical);
      float flare = uBreak * (.54 + .46*sin(1.9*p.y - uTime*7.));
      vec3 color = vStone.rgb * (cold + fire + up) * patina;

      if (vStone.w < .5) {
        float stripe = abs(fract(p.y*1.24 + .013*stain) - .5);
        float joint = 1.-smoothstep(.0,.022+fwidth(p.y),stripe);
        color *= 1. - joint * .33 * (1.-abs(n.y)) * (1.-smoothstep(.07,.24,fwidth(p.y)));
      } else if (vStone.w < 1.5) {
        float glint = pow(max(0.,dot(n,normalize(sun+view))),22.);
        color += vStone.rgb * (.15 + 1.3*edge + .34*amber + .8*flare + 3.8*glint);
      } else {
        float glass = .73 + .4*fleck + .33*stain;
        float warm = step(.9,vStone.r) * (1.-step(.74,vStone.b));
        vec3 jewel = mix(vStone.rgb,vec3(.077,.85,1.),warm*smoothstep(.35,1.66,uPhase));
        vec3 lit = jewel * (glass + .26*uPhase + 2.5*flare);
        color = lit * (vStone.w > 2.5 ? 2.2 : .82);
      }

      float depth = length(cameraPosition - p);
      float vapor = field(plane * .17 + uTime * vec2(.016,.033));
      float pool = 1.-smoothstep(-4.,3.6,p.y + 1.68*(vapor-.5));
      float veiling = 1. - exp(-.00033*depth*depth);
      vec3 distant = mix(vec3(.048,.102,.166),vec3(.135,.148,.207),smoothstep(3.,18.,p.y));
      vec3 fogTint = mix(distant,vec3(.086,.29,.321),pool * (.59+.41*vapor));
      if (p.y < -1.) {
        float sea = 1.-smoothstep(-5.2,-.9,p.y+.57*vapor);
        fogTint = mix(fogTint,mist(vec3(p.x,-7.,p.z)),sea);
      }
      float fog = clamp(veiling * .73 + .57*pool + .32*(1.-smoothstep(-6.,-1.,p.y)),0.,.98);
      gl_FragColor = vec4(mix(color,fogTint,fog),1.);
      ${ge}
    }
  `},Tg={vertexShader:`
    varying vec2 vUv;
    varying vec3 vPoint;
    void main() {
      vUv = uv;
      vPoint = position;
      gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
    }
  `,fragmentShader:`
    varying vec2 vUv;
    varying vec3 vPoint;
    uniform float uBreak;
    uniform float uPhase;
    ${Oa}

    void main() {
      vec3 p = vPoint;
      float x = vUv.x;
      float fall = vUv.y;
      float seed = dot(p.xz,vec2(.13,.27));
      float streak = sqrt(.11 + fall);
      float ripple = field(vec2(x*9. + seed,streak*.8 - uTime*.81));
      float wave = streak * 3. - uTime * 4.6;
      float drops = field(vec2(x*33. + .8*ripple,wave));
      float silk = field(vec2(x*73. + .5*ripple,wave*1.32));
      float density = .32*ripple + .42*drops + .26*silk;
      float lip = 1.-smoothstep(.0,.39,fall);
      float veil = 1.-smoothstep(.56,1.,abs(x)+.41*(ripple-.45));
      veil *= smoothstep(-5.,-.7,p.y) * (.19 + .74*density + .22*lip);
      vec3 stream = mix(vec3(.046,.27,.31),vec3(.44,.87,.85),density);
      stream += vec3(.72,.79,.76)*(.35*lip + .63*smoothstep(.62,.92,density));
      gl_FragColor = vec4(stream * (.72+.1*uPhase+.28*uBreak),veil);
      ${ge}
    }
  `},ai=2*Math.PI,wn=25.5,hs=28*ai/360,Ci=(Math.PI-2*hs)/5,Gr=Math.sin(Ci/2)*wn,ea=[-1,1],gl=16;function Xa(t,e=0){return[t>>16,t>>8&255,t&255,e]}var Nt=Xa(2503750),rt=Xa(4546936),Ne=Xa(7836835),It=Xa(12043199),fa=Xa(14406853),Pt=Xa(10708545,1),Oe=Xa(15315556,1),lo=Xa(16759401,3),p1=Xa(2652055,2),so=Xa(4571584,2),vc=Xa(12320747,3);function Fg(){let t=[],e=[],i=[],a=[],r=[],o=[],l,s,n,c,u;function d(g,x,w=0,y=0){l=x,c=w,u=y,s=Math.cos(g),n=Math.sin(g)}function p(g,x,w){let y=l-w;return[s*g+n*y,c+(u?-x:x),n*g-s*y]}function f([g,x,w,y],k,b,M,P){let z=t.length/3;for(let S of P?[k,b,M,P]:[k,b,M])t.push(...p(...S)),e.push(g,x,w,y+4*u);i.push(z,z+1,z+2),P&&i.push(z,z+2,z+3)}function h(g,x,w,y=8){function k(M){let P=(M+.5)*ai/y,z=Math.sin(P),S=Math.cos(P);return w.map(([L,C])=>[g+z*C,L,x+S*C])}let b=k(0);for(let M=1;M<=y;M++){let P=k(M);for(let z=1;z<w.length;z++){let S=w[z][2];w[z][1]?w[z-1][1]?f(S,b[z-1],P[z-1],P[z],b[z]):f(S,b[z-1],P[z],b[z]):f(S,b[z-1],P[z-1],b[z])}b=P}}function m(g,x,w,y){let k=a.length/3;for(let b=0;b<=10;b++){let M=b/10,P=M*M*(x+5);for(let S of ea)a.push(...p(g+S*y*(1+.44*M),x-P,w+1.9*M)),r.push(S,P);let z=k+2*b;b&&o.push(z-2,z,z+1,z-2,z+1,z-1)}}function v(g,x,w,y){let k=new Ot;k.setAttribute("position",new ye(t,3)),k.setAttribute("finishData",new ec(e,4)),k.setIndex(i),k.computeBoundingSphere();let b=new Ae(k,new Le({...w?Ag:Rg,uniforms:x,side:$e}));if(b.name="Mirror cloister",g.add(b),w)return k.setDrawRange(0,y),z=>k.setDrawRange(0,z?k.index.count:y);let M=new Ot;M.setAttribute("position",new ye(a,3)),M.setAttribute("uv",new ye(r,2)),M.setIndex(o);let P=new Ae(M,new Le({...Tg,uniforms:x,transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0}));P.name="Spillways",g.add(P)}return{align:d,face:f,shaft:h,cascade:m,mount:v,get indexCount(){return i.length}}}function Aa({shaft:t},e,i,a,r,o){t(e,a,[[i,r],[i+.13*o,1.17*r,It],[i+.17*o,1.17*r,Oe],[i+.24*o,.93*r,Ne],[i+.74*o,.33*r,rt],[i+.78*o,.46*r,Pt],[i+.82*o,.25*r,Oe],[i+o,0,fa]],6)}function Ig(t,e,i,a,r){let{shaft:o,face:l,cascade:s}=t;o(0,0,[...r?[[-e*.93,0],[-e*.51,.43,rt],[-e*.48,.54,Oe],[-e*.44,.51,Ne],[-2.37,.98,rt],[-2.15,1.18,Pt],[-1.96,1.12,Oe],[-.65,1.58,Nt],[-.44,1.72,Ne]]:[[-10,1.79]],[.23,1.68,Nt],[.36,1.72,Pt],[.82,1.29,rt],[1.1,1.29,Ne],[1.17,1.23,Oe],[1.37,1.03,It],[i-.31,.98,Ne],[i-.19,1.16,Pt],[i,1.28,It],[i+.11,1.32,Oe],[i+.44,1.29,rt],[i+.78,1.01,Ne],[e-.98,.86,rt],[e-.62,1.13,It],[e-.48,1.16,Pt],[e-.35,1.18,fa],[e-.23,1.05,Oe],[e,.84,Ne]]);for(let u of ea){for(let[d,p,f]of[[1.02,.36,.27],[.64,.98,.18]])o(u*d,p,[...r?[[-3.12-d*1.68,0],[-2.37,f,rt],[-2.23,f*1.31,Oe]]:[],[r?-2.1:-3,f*1.7,Ne],[.91,f*1.52,rt],[1.2,f,fa],[i-.38,f,It],[i-.24,1.26*f,Oe],[i,.9*f,fa],[i+.14,1.08*f,Pt],[i+1.56,0,Ne]],6);Aa(t,u*.67,e-.54,.59,.26,3.53)}Aa(t,0,e,0,.87,e*.42+1.72),o(0,.94,[[i+.07,.49],[i+.62,.5,Nt],[i+.73,.56,Oe],[i+.86,.43,Ne],[e-.63,.29,It],[e+.21,0,Oe]],4);let n=(u,d,p,f)=>{let h=(e+i)*.5;l(f,[-u,h,p],[0,i+d,p],[u,h,p],[0,e-d,p])};n(.28,.85,1.34,Pt),n(.19,1.04,1.36,Nt),n(.087,1.32,1.38,lo);let c=(u,d,p,f)=>{l(f,[-u,2.82,p],[0,2.82-d,p],[u,2.82,p],[0,2.82+d,p])};if(c(.47,1.39,1.01,rt),c(.34,1.17,1.035,Oe),c(.26,1.01,1.051,Nt),c(.13,.62,1.079,so),c(.067,.41,1.093,vc),!!a){o(0,1.47,[[-3,.37],[.6,.4,Nt],[.99,.87,Ne],[1.15,.9,Oe],[1.27,.81,fa],[1.29,0,so]]),s(0,1.3,2.11,.72);for(let u of ea)o(.67*u,1.78,[[.79,0],[1.31,.2,It],[1.37,.21,Oe],[1.95,0,fa]],5)}}var Kl=[[-.64,-.63],[-.64,.51,rt],[-.51,.63,fa],[-.43,.63,Oe],[-.36,.55,Ne],[-.23,.55,Nt],[-.14,.74,It],[.27,.74,Ne],[.34,.8,fa],[.42,.8,Oe],[.51,.66,It],[.64,.43,rt],[.64,-.58,Ne],[-.64,-.63,Nt]],Eo=[[-.14,.01],[-.14,.23,Nt],[-.08,.3,It],[.02,.3,Oe],[.16,.12,Ne],[.16,.01,rt],[-.14,.01,rt]];function Si({face:t},e,i,a,r,o,l=gl,s=gl){for(let n of ea){let c=function(p){return o.map(([f,h])=>[e+n*(a+f)*(1-p*p),i+(r+f)*p,h])},u=n===-1?l:s,d=c(0);for(let p=1;p<=u;p++){let f=c(p/gl);for(let h=1;h<o.length;h++){let m=o[h][2];t(m===Ne&&p%3===1?It:m,d[h-1],d[h],f[h],f[h-1])}d=f}if(u<gl)for(let p=2;p<d.length-1;p++)t(Nt,d[0],d[p-1],d[p])}}function f1({face:t,shaft:e},i,a,r=!1){function o(s,n,c){return[Math.sin(s)*n*a,i+Math.cos(s)*n*a,c]}function l(s,n){for(let c=0;c<s;c++){let u=c*ai/s,d=(c+1)*ai/s;for(let p=1;p<n.length;p++){let[f,h]=n[p-1],[m,v,g]=n[p];t(g,o(u,f,h),o(d,f,h),o(d,m,v),m?o(u,m,v):void 0)}}}if(l(48,[[1.045,-.21],[1.045,.27,rt],[1.01,.36,It],[.98,.36,Oe],[.94,.26,Ne],[.915,.26,Nt],[.878,.37,Oe],[.878,-.16,rt]]),l(24,[[.247,.03],[.247,.3,Pt],[.2,.41,Oe],[.18,.39,Nt],[0,.58,vc]]),r){l(72,[[1.12,0],[1.098,.11,fa],[1.072,.15,Oe]]),l(48,[[.35,.18],[.333,.47,Ne],[.319,.45,Oe]]),l(48,[[.197,.55],[.166,.64,fa],[0,.66,Nt]]);for(let s=0;s<24;s++){let n=s*ai/24,c=n+ai/48;t(Ne,o(n-.006,.325,.4),o(n+.006,.325,.4),o(n+.003,.89,.46),o(n-.003,.89,.46)),t(Pt,o(c,.74,.32),o(n,.87,.35),o(c,.772,.41),o(n+ai/24,.87,.35)),t(Ne,o(c,.856,.38),o(c-.017,.792,.37),o(c,.585,.37),o(c+.017,.792,.37))}}for(let s=0;s<12;s++){let n=s*ai/12,c=s%3===0?lo:so;for(let d of ea){let p;for(let f=0;f<=8;f++){let h=f/8,m=.207+.68*h,v=n+d*.196*Math.sin(h*Math.PI)*(1.31-.63*h),g=o(v,m,.16),x=o(v+d*.036,m,.195),w=o(n,m,.16-.134*Math.sin(h*Math.PI));if(p){let y=(d===1?f<=4:f>4)?c:p1;f===1?t(y,p.inner,g,w):f===8?t(y,p.inner,g,p.center):t(y,p.inner,g,w,p.center),t(s%3===0?fa:Oe,p.inner,g,x,p.outer)}p={inner:g,outer:x,center:w}}}let u=n+ai/24;t(Oe,o(u,.55,.04),o(u-.045,.74,.2),o(u,.95,.28),o(u+.045,.74,.2)),t(lo,o(u,.67,.15),o(u-.024,.76,.24),o(u,.83,.28),o(u+.024,.76,.24))}e(0,.15,[[i-a-1.39,0],[i-a-.57,.27,Oe],[i-a-.33,.19,so],[i-a-.27,.28,Pt],[i-a+.07,.14,fa]],6)}function Zo(t,e,i,a=0,r=.1){t.shaft(a,r,[[e-i,0],[e-i+.83,.26,p1],[e-i+1.23,.105,vc],[e-i+1.3,.37,Pt],[e-i+1.51,.19,Oe],[e-.19,.047,Pt],[e+.17,.21,It]],6)}function Dg(t,e,i){let{face:a,shaft:r,cascade:o}=t,l=u=>(2*u-1)*Gr,s=u=>e+1.71+.67*i*(2*u-1)-Math.sin(u*Math.PI)*2.42;for(let u=0;u<32;u++){let d=u/32,p=(u+1)/32;for(let[h,m]of[[0,Oe],[.24,Pt]])a(m,[l(d),s(d)+h,.31],[l(p),s(p)+h,.31],[l(p),s(p)+h+.056,.31],[l(d),s(d)+h+.056,.31]);if(u%4||u===0)continue;let f=s(d);r(l(d),.31,[[f-.19,0],[f+.06,.101,Oe],[f+.31,.058,It],[f+.45,0,Oe]],5),u%8===0&&Zo(t,f,u===16?2.82:1.94,l(d),.31)}let n=i*(Gr-1.39),c=e+.17;r(n,.02,[[-2,0],[c-1.6,.36,Nt],[c-.72,.61,Ne],[c-.57,.85,Pt],[c-.23,.99,fa],[c-.1,1.04,Oe],[c,1.04,Ne],[c+.03,0,so]]),o(n,c+.02,.86,.84);for(let u of ea)Aa(t,n+.74*u,c-.18,.61,.19,1.15)}function jg(t,e,i,a,r){let o=i===1||i===3&&a===-1,l=[7.9,8.3,10.6,6.9,7.75][i];if(o){let u=a>0?[8,3]:[5,9];Si(t,0,e,Gr,l,Kl,...u),Dg(t,e,-a);return}Si(t,0,e,Gr,l,Kl);let s=e+l;Aa(t,0,s+.12,0,.52,3.14);for(let u of ea){Aa(t,u*1.22,s-.76,.3,.19,1.59);let d=(Gr-.19)*.5;Si(t,u*d,e-2.07,d,2.95,Eo)}Zo(t,e-1.91,2.44);let n=l*.29,c=e+l*.302;!r||i===2?f1(t,c,n):Zo(t,c+n,2.5+i*.61),t.shaft(0,0,[[c+n-.02,.17],[c+n+.45,.36,Oe],[c+n+.76,.15,Ne],[s-.8,.14,It],[s+.1,.5,Pt]],6);for(let u of ea){let d=u*(Gr-.48);t.shaft(d,.06,[[e-2.83,0],[e-2.05,.54,Ne],[e-1.94,.52,Oe],[e-.35,.46,It],[e,.6,Pt]])}}function C0({face:t,shaft:e},i,a,r,o,l){let s=r-o*2.86;e(i,a,[...l?[[-9.8-o*4.81,0],[-8.52,o*.48,Nt],[-7.81,o*.37,Oe],[-6.14,o*.86,rt],[-5.97,o*.93,Pt],[-5.78,o*.91,Ne]]:[[-9,o*1.17]],[s,o,rt],[s+.27,o*1.21,Ne],[s+.38,o*1.27,Pt],[s+.64,o*.91,It],[r-.72,o*.91,Nt],[r-.43,o*1.12,It],[r-.22,o*1.14,Pt],[r,o,Ne],[r+4.73*o,0,rt]]);for(let n of ea){let c=i+n*.95*o;e(c,a+.24*o,[[s-.24,0],[s+.55,.24*o,Ne],[r-.35,.18*o,It],[r-.2,.26*o,Oe],[r+2.09*o,0,rt]],4);let u=i+n*o*.17,d=a+o*.85,p=s+.57;t(lo,[u-o*.065,p,d],[u+o*.065,p,d],[u+o*.065,r-.86,d],[u-o*.065,r-.86,d]),t(lo,[u-o*.065,r-.86,d],[u+o*.065,r-.86,d],[u,r-.53,d])}}function Eg(t,e,i){for(let a=0;a<11;a++){if(i&&((a+e)%3===0||a===5||a===0))continue;let r=hs+a*.5*Ci,o=4.18+6.47*Math.sin(a*7.13+e*3.21)**2,l=1.18+.47*Math.cos(3.58*a);if(t.align(e*r,37.5),C0(t,0,0,o,l,i),!i||a%4===0)for(let s of ea)C0(t,s*1.95,1,o*.51,.69,i);a<10&&!i&&(t.align(e*(r+Ci*.25),37.5*Math.cos(.25*Ci)),Si(t,0,-2.57,37.5*Math.sin(.25*Ci),4.69,Eo))}}function Wg(t,e){let{shaft:i}=t;for(let a=0;a<5;a++){let r=e*(hs+(a+.5)*Ci),o=a%2===1?13.7:15.25;t.align(r,30.4,o,a+1),i(0,0,[[-2.1,0],[-1.32,2.9,rt],[-.59,4.71,Ne],[-.17,5.24,Nt],[.02,5.29,Oe],[.31,4.69,rt],[1.47,3.85,Ne],[2.65,2.1,Nt],[3.41,1.21,Pt],[4.15,0,It]],9);for(let l=-3;l<=3;l++){let s=l*1.31,n=1.34*Math.sin(l*13.48+a),c=8.04-Math.abs(l)*1.49+1.4*Math.cos(l*5.17-a),u=.4+.38*Math.cos(l*3.14)**2;Aa(t,s,c,n,u,u*4.67),i(s,n,[[.1,u],[c-1.74,u,rt],[c-1.2,u*.79,Ne],[c-.62,u*.71,It],[c-.47,u*.99,Pt],[c-.33,u*1.02,so],[c,u,It]],6)}for(let l of ea)Aa(t,l*2.17,-.89,1.2,.58,-2.1),Aa(t,l*3.89,.13,-.8,.34,-1.87)}}function L0(t,e,i,a,r,o){let l=r*.52;t.shaft(e,i,[[a,o],[a-l*.07,o*1.13,rt],[a-l*.09,o*1.16,Pt],[a-l*.16,o*.89,Ne],[a-l*.7,o*.8,rt],[a-l*.71,o*.85,Ne],[a-l*.75,o*.83,Pt],[a-l,o*.6,rt],[a-l-.17,o*.62,Oe],[a-r,0,Ne]],7);for(let s of ea){let n=e+s*o*.26,c=o*.038,u=i+o*.91;if(t.face(lo,[n-c,a-l*.25,u],[n+c,a-l*.25,u],[n+c,a-l*.58,u],[n,a-l*.66,u]),o>1.2){let d=e+s*o*.73;Aa(t,d,a-l*.68,i+o*.54,o*.161,-l*.76),t.shaft(d,i+o*.54,[[a,.24],[a-l*.68,.13,Ne]],5)}}}function Bg(t){for(let e of[0,Math.PI]){t.align(e,55,25,7),Si(t,0,5,13,15,Kl),Si(t,0,4.6,12.2,14.8,Eo),e?Zo(t,5,10.5):f1(t,11.1,5.46,!0);for(let i of ea){Si(t,i*6.2,3.2,6.03,5.2,Eo),Si(t,i*18.3,3.2,5.6,7.4,Eo),Si(t,i*18.3,4.3,5.6,7.4,Kl);for(let a of[13,23.9]){let r=a===13?16:20;t.shaft(i*a,0,[[-24,0],[-10,1.04,rt],[4.73,1.04,rt],[5.14,1.31,Pt],[5.46,1.29,fa],[r-1,.55,rt],[r,.67,Oe]]),Aa(t,i*a,r,0,.71,6.7);for(let o of ea)Aa(t,i*a+o*1.07,5,0,.26,7.5)}for(let a=1;a<8;a++){let r=a/8;Zo(t,5+15*r,1.72+1.64*(a%2),i*13*(1-r*r))}}Aa(t,0,20,0,.61,3.48),t.shaft(0,0,[[-20,0],[-7,.45,rt],[5.6,.39,Ne],[5.81,.61,Oe]])}for(let e=0;e<31;e++){let i=(e+.35)*ai/31;if(Math.abs(Math.sin(i))<.29||e%5===0)continue;t.align(i,64+8.8*Math.cos(e*2.37),0,8);let a=12+16*Math.sin(e*7.61)**4,r=1.7+Math.sin(e*8.23)*.87;L0(t,0,0,9,a,r),t.shaft(0,0,[[9,r],[12,r*1.6,Ne],[32,r*1.3,rt],[51,0,Nt]],7);for(let o of ea)L0(t,o*2.06,1,9,a*.71,.67),Aa(t,o*2.06,9,1,.67,9)}}function Og(t,e,i){let a=Fg(),r=4.52,o=[11.9,8.72,10.88,9.13,8.84,12.74];for(let s of ea){for(let n=0;n<=5;n++){let c=hs+n*Ci;a.align(s*c,wn),Ig(a,o[n],r,n!==1&&n!==3,i),n!==5&&(a.align(s*(c+Ci*.5),wn*Math.cos(Ci*.5)),(!i||n!==1&&n!==3)&&jg(a,r,n,s,i))}Eg(a,s,i)}let l=a.indexCount;if(!i)for(let s of ea)Wg(a,s);return i&&Bg(a),a.mount(t,e,i,l)}var gc=2*Math.PI,h1=16,Vl=gc/h1,Wo=Ze+.7,m1=[-1,1],Vt=[1646903,0],ha=[3491930,0],Xo=[7505816,0],Et=[10050608,1],kt=[15117400,1],xc=[14734003,1],Jl=[551271,5],no=[4121805,5],qg=[16759896,2];function $g(){let t=[],e=[],i=[];function a(s,n,[c,u]){let d=t.length/3;for(let p of[...s,...n])t.push(...p),e.push(c>>16,c>>8&255,c&255,u);for(let p=0;p<s.length-1;p++){let f=d+p,h=f+s.length;s[p]!==s[p+1]&&i.push(f,f+1,h),n[p]!==n[p+1]&&i.push(h,f+1,h+1)}}function r(s,n,c,u){return[Math.sin(u)*c+Math.cos(u)*s,n,Math.cos(u)*c-Math.sin(u)*s]}function o(s){let n=(d,p,f)=>r(d,p,f,s);function c(d,p,f){let h;for(let[m,v,g,x]of p){let w=v===0?Array(d+1).fill(f(0,m,v,x)):Array.from({length:d+1},(y,k)=>f(gc*k/d,m,v,x));h&&a(h,w,g),h=w}}function u(d,p,f,h){c(f,h,(m,v,g)=>n(d+Math.sin(m)*g,v,p+Math.cos(m)*g))}return{point:n,strip:a,sweep:c,finial:u}}function l(){let s=new Ot;return s.setAttribute("position",new ye(t,3)),s.setAttribute("surface",new ec(e,4)),s.setIndex(i),s.computeBoundingSphere(),s}return{turn:o,orbit:r,geometry:l}}function Gg(t){let{sweep:e}=t.turn(0);e(192,[[-.015,Ze-.024],[.018,Ze,Et],[.042,12.69,kt],[.042,12.75,Vt],[.053,12.78,no],[.095,12.86,Et],[.095,12.98,ha],[.061,13.04,xc],[-.04,13.04,Et],[-.081,12.99,kt],[-.145,12.96,Vt],[-.2,13,Jl],[-.25,13.06,kt],[-.44,13.06,ha],[-.53,12.93,Et],[-.58,12.92,kt],[-.71,12.57,Vt],[-.84,12.36,Xo],[-.89,12.36,kt],[-.96,12.07,ha]],(i,a,r)=>{let o=i<.212||i>gc-.212;return t.orbit(0,o&&a>0?-.013:a,r,i)})}function Ng(t){let{sweep:e}=t.turn(0);e(192,[[-.96,12.07],[-1.11,11.86,Et],[-1.26,11.86,no],[-1.44,11.8,Vt,.09],[-2.87,11.21,ha,.36],[-3.09,11.23,Xo],[-3.17,11.32,kt],[-3.3,11.31,Et],[-3.37,11.03,Vt],[-3.65,10.61,Jl],[-3.71,10.54,kt],[-5.43,9.14,Vt,.19],[-6.65,8.37,ha,.33],[-6.95,8.44,Et],[-7.08,8.52,kt],[-7.31,8.25,Vt],[-7.43,8.02,no],[-7.58,7.86,Et],[-9.41,4.71,ha,.39],[-9.68,4.46,kt],[-10.41,4.06,Vt],[-10.7,3.83,Jl],[-11.14,3.15,Et],[-15.34,0,Vt]],(i,a,r,o=0)=>t.orbit(0,a,r-o*(.5+.5*Math.cos(48*i)),i))}function v1({point:t,strip:e},i,a,r){let o;for(let[l,s,n]of a){let c=Array.from({length:i+1},(u,d)=>t(...r(d/i,l,s)));o&&e(o,c,n),o=c}}function Yg(t){let e=Wo*Math.cos(Vl/2),i=Wo*Math.sin(Vl/2);for(let a of m1)v1(t,10,[[-.19,-.27],[-.19,.08,Vt],[-.11,.19,Xo],[-.03,.19,kt],[.04,.08,ha],[.19,.08,Et],[.19,-.27,Vt],[-.19,-.27,ha]],(r,o,l)=>[a*(i+o)*(1-r*r),-3.92+(3.52+o)*r,e+l]);t.finial(0,e,6,[[-2.64,0],[-1.73,.15,kt],[-1.4,.1,no],[-1.28,.19,Et],[-1.18,.21,kt],[-.65,.1,ha],[-.46,.28,Et],[-.35,0,xc]])}function Ug(t,e){let{finial:i}=t;i(0,Wo,8,[[e?-9.81:-7.54,0],[-6.27,.19,Et],[-6.01,.14,kt],[-5.74,.32,Vt],[-5.21,.45,ha],[-5.08,.44,kt],[-4.82,.29,Et],[-4.52,.31,no],[-4.38,.49,kt],[-4.21,.5,Vt],[-3.94,.41,Xo],[-3.78,.41,kt],[-3.47,.27,ha],[-1.57,.3,Vt],[-1.41,.45,Et],[-1.31,.47,kt],[-.82,.61,ha],[-.69,.62,Et],[-.61,.59,Jl],[-.44,.77,kt],[-.24,.78,Vt],[-.13,.75,Et],[-.075,.69,kt],[-.068,0,ha]]);for(let a of m1)i(a*.24,Wo+.17,5,[[-4.12,0],[-3.65,.13,Et],[-3.51,.09,xc],[-1.4,.09,Xo],[-1.27,.13,kt],[-.98,0,Et]]);i(0,Wo+.31,5,[[-3.63,0],[-2.8,.117,Et],[-2.71,.14,kt],[-2.41,.097,qg],[-2.01,.08,no],[-1.57,0,kt]]),v1(t,12,[[-.21,-.18],[-.21,.12,Vt],[-.16,.18,kt],[.16,.18,ha],[.21,.12,kt],[.21,-.18,Vt],[-.21,-.18,Et]],(a,r,o)=>[r,-7.13+4.55*a+o,8.05+5.28*a*a])}function Hg(t,e,i){let a=$g();Gg(a),Ng(a);for(let l=0;l<h1;l++){let s=l*Vl;Ug(a.turn(s),l%2===0),Yg(a.turn(s+Vl/2))}let r=l1(e);i&&(r.fragmentShader=_g);let o=new Ae(a.geometry(),r);return o.name="Mirror vault",t.add(o),o}function Zg(){let t=vt(58713),e=[],i=[],a=[],r=[],o=[],l=[{x:0,z:0,t:0}];function s(u,d,p,f=0){return Array.from({length:p+1},(h,m)=>{let v=m>0&&m<p,g=(m+(v&&f?.66*(t()-.5):0))/p,x=(u+g)*Math.PI/4,w=d+(v?f*(t()-.5):0);return{x:w*Math.sin(x),z:Math.min(ft,w*Math.cos(x)),t:g,ring:d}})}function n(u,d,p,f,h){let m=(p.x+f.x+h.x)/3,v=(p.z+f.z+h.z)/3,g=t(),x=.21+.23*g,w=(f.z-p.z)*(h.x-p.x)-(f.x-p.x)*(h.z-p.z),y=(C,A)=>w/Math.hypot(A.x-C.x,A.z-C.z);function k(C,A){return C.ring===Ki&&A.ring===Ki?d===ra?u:ra:C.ring===Ze&&A.ring===Ze?-1:d!==ra&&C.t===A.t&&(C.t===0||C.t===1)?(d+7+2*C.t)%8:d}let b=k(p,f),M=k(f,h),P=k(h,p);function z(C,A,R,_,D,T){let I=A?.13+.18*g:0;e.push(C.x+(m-C.x)*I,A?-x:0,C.z+(v-C.z)*I),i.push(m,v,g,d),a.push(R,_,D,T),r.push(M,P,b)}let S=e.length/3;for(let C of[0,1])z(p,C,y(f,h),0,0,C),z(f,C,0,y(h,p),0,C),z(h,C,0,0,y(p,f),C);o.push(S,S+1,S+2,S+3,S+5,S+4);function L(C,A,R){let _=e.length/3;z(C,0,0,0,R,2),z(A,0,1,0,R,2),z(A,1,1,1,R,2),z(C,1,0,1,R,2),o.push(_,_+3,_+1,_+1,_+3,_+2)}L(p,f,b),L(f,h,M),L(h,p,P)}for(let u=0;u<8;u++){let d=function(f,...h){let m=s(u,...h),v=0,g=0;for(;v<p.length-1||g<m.length-1;){let x=p[v],w=m[g],y=p[v+1]?.t??1/0,k=m[g+1]?.t??1/0;n(u,f,x,w,y<k?p[++v]:m[++g])}p=m},p=l;d(ra,1.68,2,.7),d(ra,Ki,8),d(u,4.67,3,1.1),d(u,6.41,4,1.24),d(u,8.37,5,1.34),d(u,10.26,5,1.12),d(u,11.55,8,.86),d(u,Ze,18)}let c=new Ot;return c.setAttribute("position",new ye(e,3)),c.setAttribute("piece",new ye(i,4)),c.setAttribute("facet",new ye(a,4)),c.setAttribute("neighbor",new ch(r,3)),c.setIndex(o),c}var g1=`
  uniform vec4 uFault; // strength, seconds, inverted fall, reduced motion
  varying vec3 vPoint;
  varying vec4 vFacet;
  varying vec3 vSplit;
  varying vec3 vState; // seed, detached, age
`,Xg=`
  ${g1}
  uniform float uFractureDepth[${ra+1}];
  uniform vec3 uPlayer;
  attribute vec4 piece;
  attribute vec4 facet;
  attribute vec3 neighbor;

  mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  float exposed(float id) {
    if (id < 0.) return .41;
    return smoothstep(${cr},.33,uFractureDepth[int(id)]);
  }

  void main() {
    float depth = uFractureDepth[int(piece.w)];
    bool released = depth > ${cr};
    bool wall = facet.w > 1.5;
    vec3 p = position;
    float seed = piece.z;
    float age = 0.;
    vSplit = vec3(0.);
    if (!released) {
      // The live mirror owns the intact face and its stress lines.
      // Only draw the exposed edge where a neighbor has fallen away.
      if (wall) vSplit = vec3(exposed(facet.z));
      else if (facet.w == 0.) {
        vSplit = vec3(exposed(neighbor.x),exposed(neighbor.y),exposed(neighbor.z));
        p.y += .0015;
      }
      if (max(vSplit.x,max(vSplit.y,vSplit.z)) <= .0) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
    } else {
      float delay = .042*seed+.005*length(piece.xy);
      float t = clamp((depth-${cr})/(1.-${cr}),0.,1.);
      age = max(0.,(t-delay)/(1.-delay));
      if (age >= .999) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      float hash = fract(seed*31.42);
      float fall = age*age;
      vec3 center = vec3(piece.x,0.,piece.y);
      p -= center;
      if (uFault.w > .5) {
        p *= 1.-smoothstep(.0,.47,age);
        center.y -= age*.91;
      } else {
        float spin = age*(.6+2.*age);
        p.xy = turn((hash-.5)*3.8*spin)*p.xy;
        p.yz = turn((seed-.5)*4.6*spin)*p.yz;
        vec2 axis = normalize(piece.xy);
        if (uFault.z > .5) {
          // Peel outwards as the inverted sky pulls the glass up. Narrow
          // the stones before they cross the player's line of sight.
          center.xz += axis*(2.*age+fall*(5.+5.*seed));
          center.xz = turn(-fall*.51)*center.xz;
          center.y += age*(.58+hash)+fall*(4.+4.9*seed);
          vec3 dir = uPlayer+vec3(0.,.85,0.)-cameraPosition;
          float k = clamp(dot(center-cameraPosition,dir)/max(.01,dot(dir,dir)),0.,1.);
          float clearance = distance(center,cameraPosition+k*dir);
          p *= 1.-smoothstep(.06,.27,age)*(1.-smoothstep(.25,1.9,clearance));
          p *= 1.-smoothstep(.02,1.,sqrt(age));
        } else {
          center.xz += age*vec2(seed-.5,hash-.5)*1.9-axis*fall*2.1;
          center.y -= age*(.72+hash)+fall*(7.+3.6*seed);
          p *= 1.-smoothstep(.37,1.,age);
        }
      }
      p += center;
    }
    vState = vec3(seed,released ? 1. : 0.,age);
    vFacet = facet;
    vPoint = (modelMatrix*vec4(p,1.)).xyz;
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,Kg=`
  ${g1}
  uniform samplerCube uSky;
  uniform sampler2D uNoise;
  uniform vec3 uSource;

  void main() {
    float seed = vState.x;
    float age = vState.z;
    bool wall = vFacet.w > 1.5;
    bool loose = vState.y > .5;
    vec3 ice = mix(vec3(.24,.59,1.),vec3(.59,.23,1.),uFault.z);
    vec3 deep = mix(vec3(.023,.063,.24),vec3(.135,.022,.27),uFault.z);
    float grain = texture2D(uNoise,vPoint.xz*.019+seed).r;
    float flow = dot(vPoint,vec3(.83,.61,-.53))+grain*.56-uFault.y*1.9;
    float streak = pow(.5+.5*cos(flow*3.6+9.*seed),7.);
    float shimmer = .27+.62*grain+streak*(1.-uFault.w);
    vec3 gap = vFacet.xyz;
    if (!loose && !wall) gap += 10.*(1.-step(.0001,vSplit));
    float d = wall ? min(vFacet.y,1.-vFacet.y)*.28 : min(gap.x,min(gap.y,gap.z));
    float edge = 1.-smoothstep(.001,.006+fwidth(d)*.75,d);
    float bloom = exp(-23.*d);
    vec3 c;
    float alpha = 1.;
    if (!loose && !wall) {
      float split = d == gap.x ? vSplit.x : d == gap.y ? vSplit.y : vSplit.z;
      float trace = smoothstep(.25,.83,grain+.23*seed);
      float branch = abs(d-.19*max(0.,grain-.36));
      float fork = (1.-smoothstep(.0,.004+.6*fwidth(branch),branch))*smoothstep(.52,.82,grain);
      float light = (edge*(.14+.47*trace)+.22*fork+.16*bloom)*split*shimmer*(.38+seed);
      alpha = min(1.,light*uFault.x);
      if (alpha < .003) discard;
      c = mix(ice,vec3(1.),.38*streak+.19*edge);
    } else {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 eye = normalize(cameraPosition-vPoint);
      vec3 ray = reflect(-eye,n);
      float sun = max(0.,dot(ray,normalize(uSource-vPoint)));
      float sheen = pow(1.-abs(dot(n,eye)),3.);
      c = textureCube(uSky,ray).rgb*vec3(.84,1.03,1.27);
      c += vec3(1.,.93,.81)*(.21*pow(sun,17.)+4.*pow(sun,160.));
      c += deep*(.12+.49*sheen)+ice*(.087*sheen+.027*grain);
      if (wall) {
        float stria = vFacet.x*6.+vFacet.y*.72+2.*grain+21.*seed;
        float vein = pow(.5+.5*cos(stria*6.),9.);
        c = .45*c+deep*(.21+grain)+ice*(.013+.19*vein)*shimmer*(1.-vFacet.y);
      }
      float rim = (.073+.16*seed+.33*exp(-age*7.))*shimmer;
      if (!loose) rim *= vSplit.x;
      c += ice*(edge+.29*bloom)*rim;
      c *= 1.-smoothstep(.67,1.,age);
    }
    gl_FragColor = vec4(c,alpha);
    ${ge}
  }`;function Vg(t,e,i){Dd(e);let a=e.uFault.value,r=e.uFractureDepth.value,o=new Le({uniforms:{...e,uSky:{value:i}},vertexShader:Xg,fragmentShader:Kg,transparent:!0}),l=new Ae(Zg(),o);l.name="Shattered Future glass",l.frustumCulled=!1,l.position.y=Ke,l.renderOrder=-1,l.visible=!1,t.add(l);let s=(n,c=!1)=>{if(!n||n.strength<=0){a.x>0&&(l.visible=!1,a.set(0,0,0,0),r.fill(0));return}r.set(n.depth),a.set(n.strength,c?0:n.clock,+(n.tier==="nightmare"),+c),l.visible=!0};return s.dispose=()=>{l.removeFromParent(),l.geometry.dispose(),o.dispose()},s}var x1=.65,Jg=`
  varying vec2 at;
  void main(){
    vec4 point = modelMatrix*vec4(position,1.);
    at = point.xz;
    gl_Position = projectionMatrix*viewMatrix*point;
  }`,y1=`
  varying vec2 at;
  uniform float age, strength, nightmare, impulse;
  ${Oa}
  float glow(float d,float width) {
    float x=abs(d)/width;
    return 1./(1.+x*x);
  }
  float wire(float d) {
    return 1.-smoothstep(.005,.015+.64*fwidth(d),abs(d));
  }
`,Qg=`
  ${y1}
  uniform float handAngle;
  float stars(vec2 p) {
    vec2 cell = floor(p);
    vec2 site = .13+.74*vec2(field(cell+.5),field(cell+78.5));
    vec2 d = fract(p)-site;
    float shine = field(cell+24.5);
    return (glow(length(d),.024)+.16*glow(d.x,.007)*glow(d.y,.072))*smoothstep(.86,1.,shine);
  }
  void main(){
    vec2 p = at*.094;
    float r = length(p);
    float t = age*.13;
    float angle = 2.71*log(.26+r)+t;
    vec2 arm = mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p;
    float nebula = cloud(arm*6. + cloud(arm*10.+t)*1.5);
    float gas = cloud(arm*20.+vec2(.74,1.6)*nebula);
    float bands = cloud(vec2(r*66.+gas*2.,arm.x*2.+t));
    float d = r-.475+.026*(gas-.5);
    vec3 cold = mix(vec3(.083,.27,.76),vec3(.45,.045,.98),nightmare);
    vec3 fire = mix(vec3(1.,.68,.33),vec3(1.,.058,.23),nightmare);
    vec3 c = vec3(.001,.002,.007)+cold*(.028+.91*pow(nebula,4.))*gas;
    float fine = .34+1.72*pow(bands,3.);
    c += mix(cold,fire,pow(gas,3.))*fine*(.92*glow(d,.185)+.11*glow(d-.6,.16));
    c += mix(cold,fire,.59)*glow(d,.042)*fine;
    c += fire*(.16*glow(d-.72,.015)+.51*glow(d-.33,.021))*pow(gas,2.);
    c += vec3(.64,.8,1.)*(1.44*stars(p*10.)+.48*stars(p*25.));
    c *= smoothstep(-.026,.012,d);
    if (nightmare>.5) {
      // A narrow edge-on disk passes in front of the lens. Its far side
      // bends up around the shadow. Dampen light inside the event horizon.
      vec2 q = mat2(.966,.259,-.259,.966)*p;
      float lane = abs(q.y-.04*sin(1.68*q.x));
      float rim = abs(length(vec2(q.x,q.y*1.4))-.67);
      float falloff = 1.-smoothstep(.32,1.42,abs(q.x));
      float plume = cloud(vec2(q.x*6.-age,lane*80.)+gas);
      c += fire*(.023+.32*impulse)*glow(d,.14);
      c += mix(fire,vec3(1.),.55)*(1.41*glow(d,.009)+.22*glow(rim,.015)*step(q.y,0.));
      c += falloff*(.24+.92*plume)*(.8*fire*glow(lane,.043)+vec3(1.,.62,.35)*glow(lane,.006));
    } else {
      // Hard is a celestial clock turning beneath the surviving teeth.
      // Its inner hand resets on the same simulation clock as the floor.
      float a=atan(p.y,p.x);
      float tick=abs(sin((a-t)*48.));
      float longTick=abs(sin((a-t)*8.));
      float lines = glow(r-.74,.003)+glow(r-.79,.003)+.5*glow(r-.89,.006);
      float bars = glow(tick,.16)*glow(r-.764,.029)+glow(longTick,.036)*glow(r-.776,.083);
      float spire = abs(sin(4.*a+t*2.))*r;
      float rim = glow(spire-.23*abs(r-1.36),.008)*smoothstep(.73,1.1,r)*(1.-smoothstep(1.4,1.67,r));
      float frame = smoothstep(.47,.6,r)*(1.-smoothstep(1.6,2.12,r));
      float hand=glow(sin(a+handAngle)*r,.007)*glow(r-.37,.22)*step(0.,cos(a+handAngle));
      c = mix(c,c*vec3(.21,.34,.51),frame*.67);
      c += fire*(.28*lines+.4*bars+.24*rim)*frame;
      c += mix(fire,vec3(1.),.64)*(.98*glow(d,.006)+hand+.75*glow(r,.043));
      c += fire*(.036+.33*impulse)*glow(d,.137);
    }
    gl_FragColor = vec4(c,strength*(1.-smoothstep(2.3,4.3,r)));
    ${ge}
  }`,e3=`
  ${y1}
  ${pc}
  uniform vec4 marks;
  uniform float beat, countdown, splitLight;
  uniform sampler2D uCracks;
  const float core = ${Ki};
  const float radius = ${Ze};
  const float halfArc = .3926990817;
  void main(){
    float r=length(at);
    float a=atan(at.x,at.y);
    float id=r<core?8.:floor(mod(a,6.283185307)/.7853981634);
    bool first = abs(id-marks.x)<.5;
    bool other = abs(id-marks.y)<.5;
    bool marked = first || other;
    float sector = mod(a,2.*halfArc)-halfArc;
    float width = r*sin(halfArc-abs(sector));
    float side = abs(r*sin(sector));
    float along = r*cos(sector);
    float edge = r<core ? core-r : min(width,min(radius-r,r-core));
    if (r>radius || (!marked && countdown<.001) || floorDepth(at)>${cr}) discard;
    vec3 cold = mix(vec3(.14,.61,1.),vec3(.44,.26,1.),nightmare);
    vec3 col = vec3(0.);
    // A silver wave converges on the centre at the exact tick of the strike.
    float wave = abs(r-radius*(1.-beat));
    col += cold*countdown*(.35*wire(wave)+.057*glow(wave,.29))*(.5+.5*sin(a*66.+r*.4));
    if (marked) {
      bool falsePath = other && splitLight>.5;
      vec3 light = first ? vec3(1.,.62,.19) : vec3(1.,.036,.095);
      light=mix(cold,light,splitLight);
      float center = id>7.5 ? r : length(vec2(side,along-${Hl}));
      float ring = abs(center-1.08);
      float split = falsePath ? smoothstep(.13,.33,side) : 1.;
      float spine = side;
      if (falsePath) spine=abs(side-.27*abs(along-${Hl}));
      float lance = spine-.035-.46*sin(clamp((along-6.4)*.56,0.,3.14159));
      float delta = abs(spine-.33*abs(along-11.32))+.33*abs(along-11.32);
      float ornament = (wire(lance)+.48*wire(lance-.14)+.64*wire(delta-.54))*step(6.4,along);
      float rim = .81*wire(edge)+.38*wire(edge-.145)+.27*glow(edge,.24);
      float rune = wire(ring)+.47*wire(ring-.21)+.62*glow(ring,.091);
      float flash = (.18*glow(spine,.066)+.17*glow(spine,.55))*smoothstep(1.1,2.,center);
      if(id>7.5){
        ornament = wire(center-2.14+.49*cos(a*8.)) + .44*wire(center-2.71+.23*cos(a*8.));
        flash = .41*glow(ring,.25);
      }
      float ray = .48+.34*field(vec2(spine*34.,r*1.7-age*4.));
      float cracks = texture2D(uCracks,at*.065+.5).r;
      float bright = (.11+.54*impulse)*glow(ring,.14);
      float value = .033+rim+split*(.64*rune+bright)+.52*ornament+flash*ray+
        (.01+.21*cracks)*(.42+impulse)*glow(center,2.3);
      col += (.12+.88*smoothstep(.37,1.07,center))*(light*value+vec3(1.,.84,.68)*(.23*ornament+.37*split*wire(ring)+.07*wire(edge)))*
        (first ? marks.z : marks.w);
    }
    gl_FragColor=vec4(col,strength*.79);
    ${ge}
  }`,t3=`
  varying vec2 v;
  void main(){
    v=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,a3=`
  varying vec2 v;
  uniform float age, power, twin;
  ${Oa}
  void main(){
    float a = v.x*128.;
    float h = v.y;
    float seed = field(vec2(floor(a)+.5,.5));
    float lane = abs(fract(a)-.5);
    float streak = max(0.,1.-lane*6.);
    float y = fract(h*.76+seed*11.-age*(.24+.25*seed));
    float spark = (1.-smoothstep(.0,.113,abs(y-.22)))*streak*step(.62,seed);
    float band = pow(seed,4.)*(.43+streak)*pow(1.-h,3.);
    vec3 tint = mix(vec3(1.,.54,.14),vec3(1.,.015,.09),twin);
    vec3 c = tint*(.18*band+.13*exp(-h*13.)+2.*spark)+vec3(.62,.79,1.)*spark;
    gl_FragColor=vec4(c,power*(1.-h)*.53);
    ${ge}
  }`;function i3(t,e,i){let a=new Yt;a.name="碎裂未来",a.visible=!1,t.add(a);let r={uFault:e.uFault,uFractureDepth:e.uFractureDepth,handAngle:{value:0},uCracks:i,uNoise:e.uNoise,age:{value:0},strength:{value:0},nightmare:{value:0},impulse:{value:0},beat:{value:0},countdown:{value:0},splitLight:{value:0},marks:{value:new Bt}};function o(u,d,p,f){let h=new Ae(new zr(u,u),new Le({uniforms:r,vertexShader:Jg,fragmentShader:p,transparent:!0,depthWrite:!1,blending:f?xa:$l}));return h.rotation.x=-Math.PI/2,h.position.y=d,h.renderOrder=f?2:-4,a.add(h),h}o(96,-10,Qg,!1);let l=o(Ze*2,.009,e3,!0),s=new Qn(.76,1.09,5.6,48,1,!0),n=[0,1].map(u=>{let d=new Ae(s,new Le({uniforms:{...r,twin:{value:u},power:{value:0}},vertexShader:t3,fragmentShader:a3,transparent:!0,depthWrite:!1,blending:xa,side:$e}));return d.renderOrder=3,a.add(d),d});function c(u,d){if(a.visible=!!u,!u)return;let{tier:p,index:f,progress:h,stage:m,steps:v}=u,{site:g,twin:x}=v[f],w=m==="preview",y=m==="run",k=m==="break"||m==="fall",b=w||k||y&&p==="easy",M=v[f-1]?.site.id,P=b||y&&f>0,z=w?Math.min(1,h*9,(1-h)*9):k?1:b?.68:.29;r.age.value=d?0:u.clock;let S=m==="lift"?0:m==="rewind"?1-h:(f+(w||y?h:1))/v.length;r.handAngle.value=d?0:Math.PI*(.5-2*S),r.strength.value=u.strength,r.nightmare.value=+(p==="nightmare"),r.impulse.value=d?0:k?(1-h)**2:w?1-h:0,r.countdown.value=y&&!d?1:0,r.beat.value=h,r.splitLight.value=+b;let L=x?.id??-1;y&&f&&p==="hard"&&(L=(2*M-g.id+8)%8),r.marks.value.set(P?g.id:-1,!P||k?-1:L,z,z),l.position.y=w?x1:.009,l.visible=P||y;for(let[C,A]of n.entries()){let R=C?x:g;A.visible=!!R&&(w||!C&&k),A.visible&&(A.position.set(R.x,2.8+l.position.y,R.z),A.material.uniforms.power.value=z*(w?1:1-h))}}return c.dispose=()=>{a.removeFromParent(),l.geometry.dispose(),l.material.dispose(),s.dispose();for(let u of n)u.material.dispose()},c}var r3=1.85,o3=1.55,co=512;function w1(t){return Math.max(0,Math.min(co-1,Math.floor((aa-t)*co/(aa-ft))))}function l3(t){return{origin:t,front:aa,distance:0,stress:0,time:0,active:!1,onBridge:!1,cleared:t<=ft,falling:!1,fallTime:0,settle:0,broken:0,release:new Float32Array(co),impact:null,previous:null}}function Es(t,e){t.front=Math.min(t.front,Math.max(ft,e));let i=t.front===ft?co:w1(t.front);t.release.fill(t.time,t.broken,i),t.broken=i}function s3(t,e){t?.onBridge&&(t.previous=t.impact,t.impact={x:e.x??0,z:e.z,time:t.time,turn:t.distance*2.37})}function A0(t,e,i){if(!i||t.origin<=ft)return;if(t.cleared){t.active&&(t.time+=i,t.settle+=i,t.active=t.settle<1.6);return}let a=t.origin-e.z,r=Math.abs(e.x??0)>wr/2||e.z>aa;if(!(!t.active&&a<.08&&!r)){if(t.active=!0,t.time+=i,!t.falling){if(e.z<=ft){t.cleared=!0,t.onBridge=!1,t.distance=t.origin-ft,t.stress=0,Es(t,ft);return}if(!r){t.onBridge=!0;let o=Math.max(0,a-t.distance);if(t.distance+=o,(!t.impact||t.stress>.12&&Math.hypot(e.x-t.impact.x,e.z-t.impact.z)>.28)&&s3(t,e),t.stress=Math.min(1,Math.max(0,t.stress+(i-o/1.1)/r3)),Es(t,t.origin-t.distance+.64-.29*t.stress**2),t.stress<1&&e.z<t.front)return}t.falling=!0,t.dropZ=e.z,t.onBridge=!1,t.stress=1}return t.fallTime+=i,e.z=t.dropZ+Math.max(0,14.15-t.dropZ)*(1-Math.exp(-3.4*t.fallTime)),Es(t,e.z-1.15-Math.min(2,t.fallTime*5)),e.fallTime=t.fallTime,e.y=-4.905*t.fallTime**2,t.fallTime>=o3}}var Nr=[0,2,1,0,3,2];function n3(t,e,i,a){let r=[],o=t.at(-1),l=e*o.x+i*o.z-a;for(let s of t){let n=e*s.x+i*s.z-a;if(l>0!=n>0){let c=l/(l-n);r.push({x:o.x+c*(s.x-o.x),z:o.z+c*(s.z-o.z)})}n<=0&&r.push(s),o=s,l=n}return r}function c3(t,e){let i=wr/2,a=[{x:-i,z:ft},{x:i,z:ft},{x:i,z:aa},{x:-i,z:aa}],r=[];for(let o=0;o<340;o++){let l=(t()-.5)*wr,s=ft+t()*(aa-ft);if(r.push({x:l,z:s}),o%5===0)for(let n=0;n<3;n++){let c=l+(t()-.5)*.56,u=s+(t()-.5)*.42;Math.abs(c)<i&&u>ft&&u<aa&&r.push({x:c,z:u})}}for(let o of r){let l=a;for(let s of r){if(o===s)continue;let n=s.x-o.x,c=s.z-o.z;n*n+c*c>6.25||(l=n3(l,n,c,.5*(n*(o.x+s.x)+c*(o.z+s.z))))}if(l.length>4&&t()<.62){let s=2+Math.floor(t()*(l.length-3));e(l.slice(0,s+1)),e([l[0],...l.slice(s)])}else e(l)}}function u3(){let t=vt(80421),e=Am(ft),i=Array.from(e.attributes.position.array),a=Nr.map(c=>e.attributes.position.count+c);a.push(...e.index.array);let r=e.index.count,o=[],l=[];for(let[c,u]of[[-1,ft],[1,ft],[1,aa],[-1,aa]])i.push(c*wr/2,-u,0);for(let c=0;c<i.length/3;c++)o.push(0,0,0,-1),l.push(0,0);e.dispose();function s(c,u=!1){let d=0,p=0,f=aa;for(let y of c)d+=y.x,p+=y.z,f=Math.min(f,y.z);d/=c.length,p/=c.length;let h=t(),m=w1(Math.min(p,f+.32)),v=.012+.013*h,g={x:d,z:p};function x(y,k,b,M){let P=i.length/3;return i.push(y.x,-y.z,k),o.push(d,p,h,m),l.push(b,M),P}if(u){let[y,k,b]=c.map(M=>x(M,0,0,2));a.push(y,k,b,b,k,y);return}let w=c.at(-1);for(let y of c){let k=y.x-w.x,b=y.z-w.z,M=Math.abs((d-w.x)*b-(p-w.z)*k)/Math.max(1e-5,Math.hypot(k,b)),P=Math.abs(w.x)===wr/2&&w.x===y.x||w.z===ft&&y.z===ft,z=x(g,0,P?1:M,0);x(y,0,P?1:0,0),x(w,0,P?1:0,0),a.push(z,z+1,z+2);let S=x(w,0,0,1);x(y,0,0,1),x(y,-v,0,1),x(w,-v,0,1),a.push(S,S+1,S+2,S+2,S+3,S);let L=x(g,-v,M,3);x(w,-v,0,3),x(y,-v,0,3),a.push(L,L+1,L+2),w=y}for(let y=0;y<2;y++){let k=.009+t()**3*.077,b=d+(t()-.5)*.24;s([{x:b-k,z:p},{x:b+k,z:p+k*.17},{x:b,z:p-k*.55}],!0)}}c3(t,s);let n=new Ot;return n.setAttribute("position",new ye(i,3)),n.setAttribute("piece",new ye(o,4)),n.setAttribute("detail",new ye(l,2)),n.setIndex(a),n.setDrawRange(0,Nr.length+r),n}function d3(){let t=vt(1927),e=document.createElement("canvas"),i=e.getContext("2d");e.width=e.height=768,i.fillStyle="#000",i.fillRect(0,0,768,768),i.lineJoin="round";function a(r,o,l,s,n,c){let u=Math.ceil(s/9);for(let d=0;d<u;d++){let p=l+(t()-.5)*.92,f=s/u;i.beginPath(),i.moveTo(r,o),r+=Math.cos(p)*f,o+=Math.sin(p)*f,i.lineTo(r,o),i.lineWidth=n*(1-.7*d/u),i.strokeStyle="rgba(255,255,255,"+(.45+.55*t())+")",i.stroke(),c&&t()<.17&&a(r,o,p+(t()<.5?-1:1)*(.32+t()),s*.31,n*.62,c-1),l+=(t()-.5)*.32}}for(let r=0;r<22;r++)a(384,384,(r+t())*Math.PI/11,82+273*t(),1.1+t()*2.6,2);return new Jn(e)}function p3(t,e){let i=e.drawRange.count,a=new Float32Array(co),r=new td(a,co,1,uh,ad);r.needsUpdate=!0;let o=new Bt(0,aa,0,0),l=new Bt,s=new Bt;t.uDrops={value:r},t.uCracks={value:d3()},t.uGlass={value:o},t.uImpact={value:l},t.uPreviousImpact={value:s};let n,c=0;function u(d,p){p?d.set(p.x,p.z,p.time,p.turn):d.set(100,100,0,0)}return(d,p)=>{d?.active?e.setDrawRange(Nr.length,e.index.count-Nr.length):d?.cleared?e.setDrawRange(Nr.length,i-Nr.length):e.setDrawRange(0,i);let f=d?.broken??0;(c!==f||f&&n!==d.release)&&(f?a.set(d.release):a.fill(0),r.needsUpdate=!0,c=f,n=d?.release),o.set(d?.time??0,d?.front??aa,d?.stress??0,Number(p)),u(l,d?.impact),u(s,d?.previous)}}var b1=8,bn=16,k1=1.24,f3=`
  attribute vec4 stamp;
  attribute vec4 facet;
  uniform vec4 uGlass;
  uniform int uLive;
  uniform float uPhase;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vCut;
  varying float vRecall;

  mat2 turn(float angle) {
    return mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  }

  void main() {
    float age = stamp.z;
    vec3 p = position;
    vLocal = p.xz;
    bool chip = facet.w > 0.;
    bool recalled = gl_InstanceID >= uLive;
    vRecall = recalled ? 1. : 0.;
    vCut = vec4(age,facet.x,facet.y,facet.w);
    if (chip) {
      float t = age - facet.z * .043;
      float speed = 1.05 + 1.62 * facet.y;
      float height = t * (speed - 5.4 * t);
      float distanceOut = .05 + t * (.46 + facet.z * 1.12);
      if (recalled) {
        float lift = smoothstep(0.,.28+.58*facet.z,t);
        float fall = smoothstep(.83+.038*facet.z,.965,uPhase);
        height = lift*(1.-fall)*(.16+.93*facet.y+.066*sin(t*4.+facet.x));
        distanceOut = (.07+.5*facet.z)*(.42+.58*lift);
        t *= .27;
      }
      if (t <= 0. || height <= 0. || uGlass.w > .5) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      p.yz = turn(facet.x + t * 17.) * p.yz;
      p.xy = turn(facet.x * 5. - t * 12.) * p.xy;
      p.y += height;
      p.xz += vec2(cos(facet.x),sin(facet.x)) * distanceOut;
    }
    p.xz = turn(stamp.w) * (p.xz * .85) + stamp.xy;
    vPoint = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }`,h3=`
  ${pc}
  uniform float uPursuit;
  uniform sampler2D uCracks;
  uniform samplerCube uSky;
  uniform vec3 uSource;
  uniform vec4 uGlass;
  uniform float uPhase;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vCut;
  varying float vRecall;

  void main() {
    float t = vCut.x;
    vec3 ice = vec3(.38,.72,1.);
    float memory = vRecall*smoothstep(.08,.57,t);
    ice = mix(ice,vec3(1.,.34,.18),memory);
    if (vCut.w > 0.) {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = max(0.,dot(ray,normalize(uSource-vPoint)));
      vec3 c = textureCube(uSky,ray).rgb + ice*(.068+.41*vCut.z);
      c += vec3(.89,.95,1.)*(pow(glint,16.)*3.4+exp(-t*11.));
      gl_FragColor = vec4(c,.9*smoothstep(.0,.036,vPoint.y));
    } else {
      if (uPursuit>1.5) {
        float d = 194.-vPoint.z;
        float x = abs(vPoint.x);
        if (d< -6. || d>194. || x>4.8+3.2*smoothstep(112.,120.,d)) discard;
        if (d>=130. && d<168. && min(x,abs(x-5.4))>1.86) discard;
      } else if (vPoint.z > 38.) {
        float d = 194.-vPoint.z;
        if (uPursuit>.5) {
          float x = abs(vPoint.x);
          if (d>128. || (vPoint.x<0. && ((d>24. && d<31.) || (d>52. && d<62.)))) discard;
          if (d<0. && x>2.56+1.15*smoothstep(-14.,0.,d)) discard;
          if (d>=0. && d<88.) {
            float center = (2.35+3.65*smoothstep(0.,12.,d))*(1.-smoothstep(76.,88.,d));
            if (abs(x-center)>1.36+1.04*smoothstep(0.,12.,d)) discard;
          }
          if (d>=88. && x>2.56 && length(vec2(x,d-99.))>10.) discard;
        } else {
        float edge = min(d-${lt.from}.,${lt.to}.-d);
        float bank = mix(2.56,${lt.outer},clamp(1.+edge/${lt.flare}.,0.,1.));
        if (abs(vPoint.x)>bank || (edge>=0. && abs(vPoint.x)<${lt.inner})) discard;
        if ((d>${ci[0][1]}. && d<${ci[1][0]}.) || d>${ci[1][1]}.) discard;
        }
      } else if (vPoint.z > ${ft} || dot(vPoint.xz,vPoint.xz) > ${Ze*Ze} ||
                 floorDepth(vPoint.xz) > ${cr}) discard;
      float r = length(vLocal);
      float spread = mix(smoothstep(.0,.13,t),1.,uGlass.w);
      float radius = 1.04 * spread;
      float front = 1.-smoothstep(radius*.44,radius+.018,r);
      float fade = 1.-smoothstep(.24,${k1},t);
      if (vRecall > .5) fade = (.36+.64*exp(-2.7*t))*(1.-smoothstep(.84,.97,uPhase));
      float seam = 1.-smoothstep(.0,.0023+.75*fwidth(vCut.y),vCut.y);
      float fork = texture2D(uCracks,vLocal*.255+.5).r;
      float flash = exp(-t*8.);
      float fracture = max(fork*1.48,seam*(.13+.48*vCut.z));
      float sheen = exp(-r*4.4) * (.13+.27*flash);
      float opacity = (fracture+sheen)*front*fade;
      vec3 c = ice*(.41+1.7*flash+.48*vCut.z) + vec3(.52,.45,.33)*fork;
      gl_FragColor = vec4(c,clamp(opacity,0.,.96));
    }
    ${ge}
  }`;function m3(){let t=vt(8590),e=[],i=[],a=13,r=Array.from({length:a},(s,n)=>(n+t()*.78)*Math.PI*2/a),o=r.map(()=>[0,0]);for(let s of[.18,.46,.83,1.56]){let n=r.map(c=>{let u=s*(.75+.48*t()),d=c+(t()-.5)*.09;return[u*Math.cos(d),u*Math.sin(d)]});for(let c=0;c<a;c++){let u=(c+1)%a,d=[o[c],o[u],n[u],n[c]],p=d.reduce((m,v)=>m+v[0],0)/4,f=d.reduce((m,v)=>m+v[1],0)/4,h=t()**2;for(let m=0;m<4;m++){let[v,g]=d[m],[x,w]=d[(m+1)%4],y=x-v,k=w-g;if(!y&&!k)continue;let b=Math.abs(y*(f-g)-k*(p-v))/Math.hypot(y,k);e.push(v,0,g,x,0,w,p,0,f),i.push(0,h,0,0,0,h,0,0,b,h,0,0)}}o=n}for(let s=0;s<22;s++){let n=.011+.059*t()**2,c=s*2.399963+t()*.45,u=t(),d=t();e.push(-n,0,0,n,0,.17*n,-.3*n,0,-n*.67);for(let p=0;p<3;p++)i.push(c,u,d,1)}let l=new _t;return l.setAttribute("position",new ye(e,3)),l.setAttribute("facet",new ye(i,4)),l.setAttribute("stamp",new ot(new Float32Array((b1+bn)*4),4).setUsage(xt)),l}function v3(t,e){let i=m3(),a=i.attributes.stamp,r={value:0},o={value:0},l=new Le({uniforms:{...e,uLive:r,uPursuit:o},vertexShader:f3,fragmentShader:h3,transparent:!0,depthWrite:!1,side:$e});l.forceSinglePass=!0;let s=new Ae(i,l);s.name="Glass footfalls",s.frustumCulled=!1,t.add(s);let n=new Float32Array(512),c=new Uint16Array(bn),u,d,p,f,h,m;function v(){u=r.value=i.instanceCount=0,f=h=0,d=p=m=0,s.visible=!1}function g({x:b,z:M},P=!0){let z=a.array;if(u===b1&&(z.copyWithin(0,4,u*4),u--),d=(d+2.399963)%(Math.PI*2),a.setXYZW(u++,b,M,0,d),!P||m!==0||M>ft||b*b+M*M>Ze*Ze)return;if(f*4===n.length){f/=2;for(let L=1;L<f;L++)n.copyWithin(L*4,L*8,L*8+4)}let S=f++*4;n[S]=b,n[S+1]=M,n[S+2]=p,n[S+3]=d}function x(){let b=Math.min(f,bn),M=(f-1)/Math.max(1,b-1);for(let P=0;P<b;P++){let z=(f-1-Math.round(P*M))*4,S=!1;for(let L=0;L<h;L++){let C=n[c[L]]-n[z],A=n[c[L]+1]-n[z+1];C*C+A*A<.36&&(S=!0)}S||(c[h++]=z)}}function w(b){let M=n[c[0]+2],P=M-n[c[h-1]+2],z=0;for(let S=0;S<h;S++){let L=c[S],C=S/Math.max(1,h-1),A=P?(M-n[L+2])/P:C,R=.13+.45*(.72*C+.28*A);if(b<R)break;a.setXYZW(u+z++,n[L],n[L+1],(b-R)*3.5,n[L+3])}return z}function y(b){p+=b;let M=e.uPhase?.value??0;if(M<=0||M>=.97||e.uGlass?.value.w?h=0:m===0&&x(),m=M,!u&&!h&&!s.visible)return;let P=a.array;for(let S=0;S<u;S++)P[S*4+2]+=b;let z=0;for(;z<u&&P[z*4+2]>=k1;)z++;z&&(P.copyWithin(0,z*4,u*4),u-=z),r.value=u,i.instanceCount=u+(h?w(M):0),s.visible=i.instanceCount>0,a.needsUpdate=!0}function k(){s.removeFromParent(),i.dispose(),l.dispose()}return v(),{step:g,update:y,reset:v,pursuit:o,dispose:k}}var g3=`
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vPoint;
  void main(){
    vPoint=(modelMatrix*vec4(position,1.)).xyz;
    vMirror=textureMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,x3=`
  varying vec3 vPoint;
  varying vec4 vMirror;
  uniform sampler2D uInlay;
  uniform sampler2D tDiffuse;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  uniform vec3 uImage;
  uniform float uPhase;
  uniform float uBreak;
  ${Oa}

  float contact(vec2 d){
    return exp(-dot(d,d)*4.1);
  }
  float vein(vec2 p,float r,float grain) {
    float angle=atan(p.x,p.y);
    float chip=(field(p*1.5)-.5)*.33+(grain-.5)*.095;
    float edge=abs(sin(angle*4.+.17*sin(r*2.7)+.33*chip)*r);
    float shard=abs(sin(r*1.5+cloud(p*.86)*2.6+chip));
    float split=min(edge,shard*2.+.19*max(0.,edge-2.6));
    return (1.-smoothstep(.002,.035+fwidth(split)*.38,split))*smoothstep(1.17,1.98,uPhase);
  }
  void main(){
    vec2 p=vPoint.xz;
    float r=length(p);
    float angle=atan(p.x,p.y);
    vec3 view=normalize(cameraPosition-vPoint);
    float grain=field(p*85.);
    float clouding=cloud(p*2.84);
    float marble=cloud(p*.67+clouding*.64);
    vec3 pattern=texture2D(uInlay,p/25.3+.5).rgb;
    float tile=length(fract(vec2(angle*5.09296,r*.554))*2.-1.);
    float edge=abs(sin(angle*16.))*r;
    float seam=min(edge*.14,abs(sin(r*1.743)));
    float joint=(1.-smoothstep(.002,.014+fwidth(seam)*.46,seam))*.66;
    vec2 ripple=(vec2(field(p*3.2),field(p*4.1+.3))-.5)*.0016;
    ripple+=vec2(.0035,.0015)*(clouding-.5);
    vec3 glass;
    #ifdef STATIC_MIRROR
      glass=textureCube(uSky,reflect(-view,vec3(0.,1.,0.))).rgb;
    #else
      glass=texture2D(tDiffuse,vMirror.xy/vMirror.w+ripple).rgb;
    #endif
    float fresnel=pow(1.-clamp(view.y,0.,1.),4.);
    float gloss=(.158+.375*fresnel)*(.66+.45*marble+.13*tile);
    vec3 base=vec3(.006,.016,.027)*(.46+marble+.18*grain);
    base+=vec3(.006,.095,.117)*pow(marble,3.);
    vec3 metal=mix(vec3(.87,.46,.137),vec3(.48,.82,.97),pattern.g);
    vec3 cold=vec3(.09,1.72,1.47);
    float light=.24+.51*grain+.39*marble+1.32*pow(abs(sin(4.*angle+1.)),24.);
    float glint=exp(-38.*abs(marble-.523));
    vec3 col=base+glass*gloss*vec3(.64,.82,1.);
    col+=vec3(.012,.033,.037)*glint;
    col*=1.-joint;
    col=mix(col,metal*light,clamp(pattern.r+pattern.g,0.,1.)*.82);
    col+=cold*(pattern.b*(.6+uPhase)+.065*exp(-abs(r-11.37)*3.));
    float radiance=exp(-abs(r-10.71)*4.);
    col+=mix(cold,vec3(1.51,.29,.06),smoothstep(1.,2.,uPhase))*(.11+.61*pattern.r)*radiance*min(uPhase,1.);
    col+=vec3(3.21,.58,.091)*vein(p,r,grain)*(.56+.8*clouding+uBreak);
    col*=1.-.9*max(contact(p-uPlayer.xz),contact(p-uImage.xz));
    col+=cold*(.006+.043*uBreak)*exp(-3.*abs(p.y));
    gl_FragColor=vec4(col,1.);
    ${ge}
  }`;function y3(t,e,i,a,r){r&&Dd(i);let o={...i,uSky:{value:a}};r||(o.uInlay={value:Pm()});let l=r?u3():new ed(Ze,192),s=r&&p3(o,l),n=r?v3(t,o):null,c={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new St}},vertexShader:r?Sm:g3,fragmentShader:r?Rm:x3},u=new Ae(l,new Le({...c,uniforms:{...c.uniforms,...o},defines:{STATIC_MIRROR:1}}));u.rotation.x=-Math.PI/2,u.position.y=Ke,t.add(u);let d={value:0},p=0,f=r?1280:896,h=r?1280:512,m=1,v=0,g=1,x=dc(u,{shader:c,uniforms:o,clock:d,rate:1,width:f,height:h,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));r&&(x.renderOrder=-2);function w(b){let M=b==="low"?.45:b==="medium"?.7:b==="high"?1:Math.max(.45,Math.min(1,Number(b)||1));if(g=M<=.5?2:1,Math.abs(M-m)<.04)return;m=M;let P=x.getRenderTarget?.();P&&P.setSize(Math.max(256,Math.round(f*M)),Math.max(256,Math.round(h*M)))}function y(b,M,P,z){r&&(x.material.transparent=i.uInversion.value>0||i.uHorizon?.value>0),s&&s(P,z),n?.update(b),p+=b,M?(v++,v>=g&&(v=0,p=0,d.value++)):p>=.1&&(p=0,d.value++)}function k(){x!==u&&(x.removeFromParent(),x.dispose?.(),x.material?.dispose?.()),u.removeFromParent(),u.material.dispose(),l.dispose(),o.uInlay?.value?.dispose?.(),o.uCracks?.value?.dispose?.(),o.uDrops?.value?.dispose?.(),n?.dispose?.()}return{update:y,steps:n,floor:x,backing:u,setQuality:w,dispose:k}}var R0=0,qi=1,ka=2,xl=3,Ws=4,Ll=2*Math.PI,T0=13.35;function w3(){let t=[],e=[];function i(c,u,d,p){t.push(...u,...d,...p),e.push(c,c,c)}function a(c,u,d,p,f){i(c,u,d,p),i(c,p,f,u)}function r(c,u,d,p,f,h,m=0){let v=[u-m,d-h,p],g=[u+m,d+h,p],x=[u-f,d,p],w=[u+f,d,p],y=[u,d,p+f*.89];for(let k of[y,[u,d,p-f*.89]])i(c,x,v,k),i(c,v,w,k),i(c,w,g,k),i(c,g,x,k)}function o(c,u,d,p,f,h){let m=(v,g)=>[c+Math.cos(v*Ll/48)*g,u+Math.sin(v*Ll/48)*g,d];for(let v=0;v<48;v++)a(h,m(v,p),m(v+1,p),m(v+1,p+f),m(v,p+f))}let l=[];for(let c=0;c<=14;c++){let u=c/14;l.push([1-(1-u)**2,.48+.86*u])}for(let c=0;c<=20;c++){let u=c/20;l.push([1-u*u,4.06+1.52*u])}let s=[[1,0],[1.025,.053,xl],[1.055,.053,qi],[1.084,.12,ka],[1.15,.105,qi],[1.19,.147,ka],[1.235,.063,ka],[1.235,-.15,qi],[1.145,-.22,ka],[1,-.04,qi],[1,0,xl]];for(let c of[-1,1]){let u=([d,p],[f,h])=>[d*c*f,2.89+(p-2.89)*(1+.54*(f-1)),h];for(let d=1;d<l.length;d++){let p=l[d-1],f=l[d],h=u(p,s[0]),m=u(f,s[0]);m[0]&&i(R0,h,m,[0,m[1],0]),h[0]&&i(R0,h,[0,m[1],0],[0,h[1],0]);for(let v=1;v<s.length;v++){let g=s[v-1],x=s[v];a(x[2],u(p,g),u(f,g),u(f,x),u(p,x))}}r(qi,c*1.215,2.34,0,.164,2.84),r(ka,c*1.217,2.39,.147,.073,2.34),r(xl,c*1.214,2.4,.222,.019,1.77);for(let d of[1.22,4.1])r(ka,c*1.21,d,.19,.184,.47),r(Ws,c*1.21,d,.315,.092,.24);for(let d=0;d<3;d++){let p=c*(1.34-.248*d);r(qi,p,4.58+.42*d,-.055,.128,.95,c*.31),r(ka,p,4.69+.42*d,.06,.052,.895,c*.302),r(ka,c*(1.05-.28*d),.53-.19*d,-.06,.093,.57,-c*.18)}r(qi,c*.46,5.65,-.05,.122,.92,c*.57),r(ka,c*.46,5.65,.065,.063,.937,c*.58)}o(0,5.65,.13,.387,.047,ka),o(0,5.65,.13,.324,.014,xl),r(qi,0,5.74,.145,.304,1.076),r(ka,0,5.74,.353,.195,.741),r(Ws,0,5.74,.46,.147,.343),r(ka,0,.415,.13,.25,.62),r(Ws,0,.41,.355,.119,.282);for(let c=0;c<16;c++){let u=Ll*c/16;r(ka,.466*Math.cos(u),5.65+.466*Math.sin(u),.129,.022,.046)}let n=new Ot;return n.setAttribute("position",new ye(t,3)),n.setAttribute("coat",new ye(e,1)),n.computeVertexNormals(),n}var b3=`
  attribute float coat;
  varying vec2 vPane;
  varying float vCoat;
  varying vec3 vNormal;
  varying vec3 vPoint;
  uniform float uPhase;
  uniform float uTime;
  void main() {
    vec3 origin = instanceMatrix[3].xyz;
    float lift = smoothstep(1.06,1.94,uPhase);
    float t = uTime*.65 + dot(origin.xz, vec2(.31,.47));
    vec3 p = position;
    p.y += .13 + .05*sin(t) + lift*(1.3+.73*sin(t));
    p.z -= lift*(.32*p.y + 1.1);
    vPoint = (instanceMatrix*vec4(p,1.)).xyz;
    vNormal = mat3(instanceMatrix)*vec3(normal.x,normal.y+lift*.32*normal.z,normal.z);
    vPane = position.xy - vec2(0.,2.92);
    vCoat = coat;
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
    vec2 cameraRay = normalize(cameraPosition.xz+vec2(.0001));
    bool behind = dot(cameraRay,origin.xz)>12.93 && length(cameraPosition.xz)>12.15;
    if(behind && cameraPosition.y<7.3 && length(cameraPosition.xz)<19.6){
      gl_Position = vec4(0.,0.,3.,1.);
    }
  }`,k3=`
  varying vec2 vPane;
  varying float vCoat;
  varying vec3 vNormal;
  varying vec3 vPoint;
  uniform float uPhase;
  uniform float uBreak;
  uniform samplerCube uSky;
  ${Oa}
  float stroke(float d,float w) {
    return 1.-smoothstep(w,w+max(.001,fwidth(d)),abs(d));
  }
  void main() {
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 n = normalize(vNormal);
    if(dot(n,eye)<0.) n = -n;
    vec3 ray = reflect(-eye,n);
    float shine = max(0.,dot(ray,normalize(vec3(.24,.83,-.4))));
    float awake = smoothstep(.04,.97,uPhase);
    float end = smoothstep(1.1,2.,uPhase);
    vec3 fire = mix(vec3(.044,1.61,1.42),vec3(1.67,.47,.116),end);
    vec2 p = vPane;
    vec3 c;
    if(vCoat<.5) {
      float t = uTime*.094;
      float ripple = cloud(p*2.5-vec2(0.,t));
      float wave = field(p*3.34-t*.27);
      ray.xy += (vec2(ripple,wave)-.5)*(.05+.082*awake);
      vec3 image = textureCube(uSky,ray).rgb;
      float rim = pow(1.-abs(dot(n,eye)),2.);
      float d = abs(p.x)+pow(max(0.,p.y-1.14)/1.52,2.)+pow(max(0.,-p.y-1.58)/.86,2.);
      float edge = exp(-6.*abs(1.-d));
      float radius = length(p);
      float marks = stroke(d-.91,.004)+stroke(d-.875,.002)*.5;
      float seal = abs(p.x)+abs(p.y)*.35;
      marks += stroke(seal-.42,.004)+stroke(seal-.29,.003)+stroke(radius-.635,.005);
      marks += stroke(radius-.7,.004)+stroke(p.x,.003)*smoothstep(.47,1.22,abs(p.y));
      float eyelet = length(p*vec2(2.7,1.));
      float light = exp(-eyelet*4.)+2.*exp(-eyelet*17.);
      vec3 glass = mix(vec3(.004,.021,.03),vec3(.007,.071,.068),ripple);
      c = glass + image*vec3(.31,.72,.79)*(.45+.27*rim);
      c += fire*(.12+.55*awake)*edge*(.32+wave);
      c += mix(vec3(.71,.43,.15),fire,awake)*marks*(.31+.64*awake);
      c += fire*(light*(.1+awake+uBreak)+.066*awake*wave);
      c += fire*awake*.21*exp(-abs(p.x)*43.);
    } else {
      float diffuse = .46+.39*dot(n,normalize(vec3(-.37,.89,-.46)));
      float polish = textureCube(uSky,ray).r;
      c = vec3(.018,.032,.052)*diffuse + vec3(.027,.044,.06)*polish;
      if(vCoat>1.5) c = vec3(.69,.37,.087)*(.52*diffuse+polish);
      if(vCoat>2.5) c = vec3(.54,.83,.87)*(.42+polish);
      if(vCoat>3.5) c = fire*(.16+.78*diffuse+.8*awake);
      c += vec3(1.,.86,.48)*1.53*pow(shine,12.);
    }
    gl_FragColor = vec4(c,1.);
    ${ge}
  }`;function z3(t,e,i){let a=new Le({side:$e,vertexShader:b3,fragmentShader:k3,uniforms:{...e,uSky:{value:i}}}),r=new ds(w3(),a,8),o=new St;for(let l=0;l<r.count;l++){let s=(l+.5)*Ll/r.count;o.makeRotationY(s+Math.PI),o.setPosition(T0*Math.sin(s),0,T0*Math.cos(s)),r.setMatrixAt(l,o)}r.name="Morrow · Eight mirrors",r.frustumCulled=!1,t.add(r)}var Bs=288,Os=576,uo={halfWidth:1.29,halfHeight:2.69,face:.052};function M3(t,e,i,a){let{halfWidth:r,halfHeight:o,face:l}=uo,s=e.x-i.x,n=e.z-i.z,c=a.x*s+a.z*n-l;if(c<=.015)return!1;t.position.copy(e).addScaledVector(a,-2*c),t.rotation.set(0,Math.atan2(-a.x,-a.z),0);let u=s*a.z-n*a.x,d=i.y-e.y;return t.near=c,t.projectionMatrix.makePerspective(u-r,u+r,d+o,d-o,c,t.far,t.coordinateSystem),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),!0}function kn(t,e,i,a){let{halfWidth:r,halfHeight:o,face:l}=uo;for(let u of t.planes){let d=u.normal,p=r*Math.abs(d.x*i.z-d.z*i.x)+o*Math.abs(d.y)+l*Math.abs(d.dot(i));if(u.distanceToPoint(e)<-p)return!1}let s=a.x-e.x,n=a.z-e.z,c=s*i.x+n*i.z;if(Math.abs(c)<=.08)return!1;if(c<0){if(Math.hypot(s,n)<7&&a.y<8.5)return!1;i.negate()}return!0}var Po=new St,F0=new ld,or=new me,I0=new me;function z1(t,e){let{uInversion:i,uPaneBreak:a}=t.material.uniforms;if(e.position.y<0||i.value>0)return-1;e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),F0.setFromProjectionMatrix(Po,e.coordinateSystem);let r=-1,o=1/0;for(let l=0;l<t.count;l++){if(a.value[l]>0||(t.getMatrixAt(l,Po),or.setFromMatrixPosition(Po),I0.setFromMatrixColumn(Po,2),!kn(F0,or,I0,e.position)))continue;or.project(e);let s=or.x*or.x+or.y*or.y;s<o&&(r=l,o=s)}return r}function P3(t,e,i,a,r={}){let o=(r.hidden??[]).filter(Boolean),l=o.map(()=>!0),s=Bs,n=Os,c=1,u=new(r.Target??Ju)(s*4,n*2);u.scissorTest=!0;let d=new dh(50,Bs/Os,.01,200);r.coordinateSystem&&(d.coordinateSystem=r.coordinateSystem);let p=new St,f=new St,h=new ld,m=new me,v=new me,{uniforms:g}=e.material;g.uReflections.value=u.texture;let x,w=-1,y=!0,k=0,b=-1,M=new Uint8Array(8),P=new Uint8Array(8),z=[],S=new me,L=new me;function C(_,D){let{mesh:T}=D,I=2.4/Math.max(d.near,5);S.subVectors(m,d.position).multiplyScalar(I).add(m);let j=1.74*(1+I);S.y-=.97*j,f.makeRotationY(d.rotation.y+.5).scale(L.setScalar(j)).setPosition(S),T.setMatrixAt(T.count,f),T.instanceMatrix.needsUpdate=!0,T.count++,D.body&&(D.body.matrix.copy(f),D.body.matrixWorldNeedsUpdate=!0,D.body.visible=!0);let E=D.equipment;if(E){E.visible=!0;for(let O of E.children)O.matrix.copy(f),O.matrixWorldNeedsUpdate=!0}try{_.render(t,d)}finally{D.body&&(D.body.visible=!1),E&&(E.visible=!1),T.count--}}function A(_,D,T,I){return e.getMatrixAt(T,f),m.setFromMatrixPosition(f),v.setFromMatrixColumn(f,2),!kn(h,m,v,D.position)||!M3(d,D.position,m,v)?!1:(u.viewport.set(T%4*s,Math.floor(T/4)*n,s,n),u.scissor.copy(u.viewport),_.setRenderTarget(u),T===w&&I?C(_,I):_.render(t,d),P[T]=1,!0)}function R(_,D,T){if(T?.pane!==void 0?(x=null,w=T.pane):x!==T?.cast&&(x=T?.cast,w=T?z1(e,D):-1),g.uPaneBreak.value[w]>0&&(w=-1),g.uMemory.value.set(w,w>=0?T?.strength??0:0),g.uInversion.value>=.11)return;let I=g.uPhase?.value??0;Math.abs(I-b)>.25&&(y=!0),b=I,D.updateMatrixWorld(),h.setFromProjectionMatrix(p.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.coordinateSystem),z.length=0;for(let H=0;H<e.count;H++){if(g.uPaneBreak.value[H]>=.11){P[H]=0;continue}e.getMatrixAt(H,f),m.setFromMatrixPosition(f),v.setFromMatrixColumn(f,2),kn(h,m,v,D.position)&&z.push(H)}if(!z.length)return;let j=_.getRenderTarget(),E=_.autoClearColor;_.isWebGPURenderer&&(_.autoClearColor=!1);let O=a.visible,B=i.visible;for(let H=0;H<o.length;H++)l[H]=o[H].visible,o[H].visible=!1;e.visible=i.visible=!1,a.visible=!0;try{if(y){for(let H=0;H<z.length;H++)A(_,D,z[H],T);y=!1}else{let H=c<=.55||r.distant?.(D)?1:2,X=H;M.fill(0),w>=0&&T&&z.includes(w)&&A(_,D,w,T)&&(M[w]=1);for(let F=0;F<z.length;F++){let Z=z[F];!P[Z]&&!M[Z]&&A(_,D,Z,T)&&(M[Z]=1,X>0&&X--)}let K=z.length;for(let F=0;F<K&&X>0;F++){let Z=z[(k+F)%K];M[Z]||A(_,D,Z,T)&&(M[Z]=1,X--)}k=(k+H)%K}}finally{_.isWebGPURenderer&&(_.autoClearColor=E),_.setRenderTarget(j),e.visible=!0,i.visible=B,a.visible=O;for(let H=0;H<o.length;H++)o[H].visible=l[H]}}return R.invalidate=()=>{y=!0,P.fill(0),x=void 0,w=-1},R.setQuality=_=>{let D=Math.max(.45,Math.min(1,_==="low"?.5:_==="medium"?.75:_==="high"?1:Number(_)||1));Math.abs(D-c)<.04||(c=D,s=Math.max(96,Math.round(Bs*c)),n=Math.max(192,Math.round(Os*c)),u.setSize(s*4,n*2),y=!0,P.fill(0))},R.dispose=()=>{u.dispose()},R}var yc=Object.entries(cf),vr=4,M1=Math.ceil(yc.length/vr),S3=new Map(yc.map(([t],e)=>[t,e+1])),_3={ink:19,shade:50,bronze:85,honey:114,gold:152,light:203,ivory:255};function C3(){if(typeof Path2D>"u")return null;let t=document.createElement("canvas"),e=96;t.width=vr*e,t.height=M1*e;let i=t.getContext("2d");for(let[r,[,o]]of yc.entries()){i.setTransform(1.92,0,0,1.92,r%vr*e+2,Math.floor(r/vr)*e+2);for(let[l,s]of Object.entries(o)){let n=_3[l];i.fillStyle=`rgb(${n},${n},${n})`,i.fill(new Path2D(s))}}let a=new Jn(t);return a.flipY=!1,a}function L3(){let t=C3(),e=Array.from({length:He},()=>new Bt(0,0,0,0)),i={uCrests:{value:t},uSeals:{value:e}};function a(r){for(let o=0;o<e.length;o++){let l=r?.panes?.[o];if(!l?.move||l.broken||r.stage==="end"){e[o].set(0,0,0,0);continue}let s=r.blades?.theft,n=s?.pane===o&&!s.broken?-.25-.75*Math.min(1,r.blades.time/s.lock):r.fragment?.pane===o?-.25-.75*r.fragment.progress:r.cast?.pane===o&&r.warning?.kind==="predict"?.25+.75*r.warning.progress:0,{move:c}=l,u=Math.min(7,c.hits.length);e[o].set(S3.get(c.weapon)??-1,Math.min(1,l.age/1.05),c.air?-u:u,n)}}return{uniforms:i,update:a,dispose:()=>t?.dispose()}}var A3=`
  uniform sampler2D uCrests;
  vec3 inscribe(vec3 base, vec2 p, float edge, float seam, float reduced) {
    vec2 h = p-vec2(0.,1.53);
    float r = length(h);
    float age = vSeal.y;
    float charge = abs(vSeal.w);
    float recording = 1.-smoothstep(.15,1.,age);
    float gate = 1.-smoothstep(.51,.77,r);
    vec3 ink = vec3(.16,.76,1.32);
    if (vSeal.w>0.) ink = vec3(2.1,.77,.13);
    if (vSeal.w<0.) ink = vec3(2.3,.15,.032);
    float sweep = exp(-abs(p.y - (2.7-5.6*age))*5.) * (1.-reduced) * (1.-smoothstep(.84,1.,age));
    // Cut a recess for the relief. The facets above and below distinguish
    // aerial and grounded attacks. One light per contact, up to seven.
    float tile = floor(vSeal.x-.5);
    vec2 cell = vec2(mod(tile,${vr}.),floor(tile/${vr}.));
    vec2 uv = h * vec2(1.25,-1.25) + .5;
    float crest = texture2D(uCrests,(cell+clamp(uv,.005,.995))/vec2(${vr}.,${M1}.)).r;
    crest *= 1.-smoothstep(.38,.415,max(abs(h.x),abs(h.y)));
    if (vSeal.x < 0.) crest = 1.-smoothstep(.19,.27,abs(h.x)+abs(h.y));
    float n = abs(vSeal.z);
    float x = h.x/.159 + .5*(n-1.);
    float y = h.y + sign(vSeal.z)*(.66-.31*h.x*h.x);
    float pip = .16*abs(x-clamp(floor(x+.5),0.,n-1.))+.65*abs(y);
    float aa = min(.045,fwidth(r));
    float stars = 1.-smoothstep(.028,.054+.38*aa,pip);
    float halo = exp(-7.*r);
    float ring = 1.-smoothstep(.006,.017+.52*aa,abs(r-.5));
    float etch = (.35+charge+.25*recording)*(1.57*crest+1.15*stars+.67*ring+halo);
    float burn = .14*recording + .26*charge + sweep*.46;
    base *= 1.-.78*gate;
    base += ink*(etch + edge*(.15+burn*3.) + seam*burn + gate*.027 + .16*burn);
    base += vec3(1.,.95,.83)*(.33*stars+.52*crest)*charge;
    return base;
  }`,P1=`
  uniform vec2 uExecution;
  vec3 gateTint(vec3 base, float t) {
    vec3 threat = mix(vec3(1.91,.12,.054),vec3(.19,.76,1.84),t);
    vec3 reversal = mix(vec3(2.56,.76,.068),vec3(2.,1.34,.45),t);
    return mix(base,mix(threat,reversal,uExecution.y),uExecution.x);
  }`,R3=`
  ${P1}
  vec3 passage(vec3 base, vec2 p, float edge, float time) {
    float open = abs(vDoor);
    float exitLight = step(0.,vDoor);
    vec3 fire = mix(vec3(.09,.56,1.89),vec3(1.96,.46,.051),exitLight);
    fire = gateTint(fire,exitLight);
    vec3 white = mix(vec3(.59,.96,1.),vec3(1.,.89,.67),exitLight);
    vec2 h = vec2(p.x,(p.y+.65)*.49);
    float stream = time*(exitLight*2.-1.);
    float spread = max(.07,open);
    vec2 lens = vec2(h.x/spread,h.y);
    float angle = atan(lens.y,lens.x);
    float ripple = sin(5.*angle+stream*2.7)+.46*cos(13.*angle-stream*1.87);
    float width = length(lens)+ripple*.021;
    float d = (width-.88)*spread;
    float inside = 1.-smoothstep(-.025,.018,d);
    float flare = (1.-smoothstep(.87,1.09,abs(h.y)))*smoothstep(.0,.29,open);

    // Look down a receding throat. Each inner reflection moves farther
    // off axis as the player's camera passes the mouth of the gate.
    vec3 eye = normalize(cameraPosition-vPoint);
    vec2 side = normalize(vec2(vNormal.z,-vNormal.x)+vec2(.0001,0.));
    vec2 parallax = vec2(dot(eye.xz,side),eye.y);
    vec2 core = lens+parallax*.46*max(0.,.86-width);
    float r = length(core);
    float a = atan(core.y,core.x);
    float curl = a*3.-r*9.+stream*3.2;
    float depth = -log(max(.072,r));
    float eddy = depth*9.+stream*5.+.4*sin(5.*a-3.*depth+stream);
    float vein = pow(.5+.5*cos(eddy),14.);
    float fold = pow(.5+.5*cos(curl),4.);
    float falloff = smoothstep(.08,.76,r);
    float tunnel = (.018+.21*vein+.089*fold+.37*vein*fold)*falloff;
    float mist = exp(-abs(d)*7.);
    float lip = exp(-abs(d)*47.);
    float flash = pow(.5+.5*cos(angle*2.-stream*2.3),7.);
    float caustic = exp(-42.*abs(d-.089-.034*ripple))*(.14+.71*flash);
    float glint = pow(.5+.5*cos(7.*angle+stream*2.1),5.);
    base *= 1.-.98*flare*inside;
    base += fire*open*edge*.32;
    base += fire*flare*(tunnel*inside+mist*(.18+.14*glint+.39*flash)+caustic);
    base += white*flare*(lip*(.65+.5*glint+1.06*flash)+.29*caustic);
    return base;
  }`,T3=`
  ${P1}
  uniform vec4 uEntry, uExit;
  uniform float uFlight, uTime;
  attribute vec4 spark;
  varying vec3 vColor;
  varying float vLight;
  varying vec3 vLens;
  void main() {
    vLens = vec3(0.);
    float seed = spark.x;
    float angle = spark.y;
    float wide = spark.z;
    float transfer = spark.w;
    vec3 p;
    float gold;
    if (transfer > 2.5) {
      // Three tapered strands braid between the two panes. Their head
      // follows the lens exactly, including the hold at either end.
      float head = mix(uFlight,clamp((uFlight-.12)*1.32,0.,1.),uExecution.x);
      float t = clamp(head-position.x*.47,0.,1.);
      float arc = 4.*t*(1.-t);
      float twist = angle+t*11.;
      float radius = (.05+position.x*.86)*arc;
      vec2 normal = normalize(uExit.zx-uEntry.zx)*vec2(-1.,1.);
      p = mix(uEntry.xyz,uExit.xyz,t);
      p.y += arc*mix(5.35,3.15,uExecution.x)+sin(twist)*radius;
      p.xz += normal*radius*cos(twist);
      vec4 eye = viewMatrix*vec4(p,1.);
      vec3 stepEye = mat3(viewMatrix)*(uExit.xyz-uEntry.xyz+
        vec3(0.,(1.-2.*t)*4.*mix(5.35,3.15,uExecution.x),0.));
      eye.xy += normalize(vec2(-stepEye.y,stepEye.x)+vec2(.0001,0.))*position.y*(.08+.15*seed);
      gl_Position = projectionMatrix*eye;
      vLens = vec3(position.xy,2.);
      vLight = arc*(1.-position.x)*smoothstep(0.,.22,1.-uFlight);
      vColor = gateTint(mix(vec3(.12,.59,1.93),vec3(1.8,.49,.11),t),t);
      if (cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vLens.xy = position.xy;
    if (transfer > .5) {
      // The handoff climbs above the combat area so it cannot be confused
      // with a ground warning, even between diametrically opposite panes.
      // A tight nucleus of facets leads a helix across the gap. The
      // camera follows the nucleus for the throw, never the trailing edge.
      float t = clamp((uFlight-.25*seed)*1.34,0.,1.);
      float flight = clamp((uFlight-.12)*1.32,0.,1.);
      // Echo the eclipse in a small moving lens facing the shared rig.
      if (transfer > 1.5 && uExecution.x > .5) {
        float peak = 4.*flight*(1.-flight);
        p = mix(uEntry.xyz,uExit.xyz,flight);
        p.y += peak*3.15;
        vec4 eye = viewMatrix*vec4(p,1.);
        int corner = gl_VertexID%6;
        vLens = vec3((corner==1 || corner==4 || corner==5) ? 1. : -1.,
          (corner==2 || corner==3 || corner==5) ? 1. : -1.,1.);
        eye.xy += vLens.xy*vec2(2.8,1.52);
        vLight = smoothstep(.0,.6,peak);
        vColor = mix(vec3(.21,.64,1.45),vec3(1.92,.67,.093),uExecution.y);
        gl_Position = projectionMatrix*eye;
        if (cameraPosition.y < 0. || vLight < .001) gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      float core = uExecution.x*step(seed,.45);
      float spread = .38+.68*wide;
      float tail = uExecution.x*(1.-core);
      t = mix(t,clamp(flight+.04-seed*.115,0.,1.),core);
      t = mix(t,clamp(flight-(seed-.65)*.98,0.,1.),tail);
      float arc = 4.*t*(1.-t);
      p = mix(uEntry.xyz,uExit.xyz,t);
      float height = mix(4.8+wide*1.25,3.15,uExecution.x);
      float corkscrew = angle+11.*t;
      p.y += arc*uExecution.x*spread*sin(corkscrew);
      p.y += arc*height;
      vec2 normal = normalize(uExit.zx-uEntry.zx)*vec2(-1.,1.);
      p.xz += arc*mix(vec2(cos(angle),sin(angle))*.89,normal*spread*cos(corkscrew),uExecution.x);
      vec3 tangent = normalize(uExit.xyz-uEntry.xyz+vec3(0.,(1.-2.*t)*4.*height,0.));
      p += position.x*tangent*(.07+arc*(.56+seed*.87))*(1.-.68*core);
      p.y += position.y*(.012+.024*wide + core*arc*(.024+.056*wide));
      p.xz += normal*core*arc*.045*position.y;
      gold = t;
      vLight = arc*(1.-uExecution.x*.38)*(1.-uExecution.x*smoothstep(.95,1.,uFlight));
    } else {
      float t = fract(uTime*(.85+.39*seed)+wide);
      gold = step(.5,seed);
      vec3 center = mix(uEntry.xyz,uExit.xyz,gold);
      vec3 n = normalize(vec3(-center.x,0.,-center.z));
      vec3 right = vec3(n.z,0.,-n.x);
      float radius = mix(1.-t,t,gold);
      float a = angle+2.*radius;
      float r = .35+radius*(.84+seed*.56);
      float glow = sin(t*3.14159);
      p = center + (r*cos(a)-position.x*sin(a)*.22)*right;
      p.y += r*sin(a)+position.x*cos(a)*.22+.061*position.y;
      p += n*(.08+.83*radius+.18*position.y);
      vLight = glow*mix(uEntry.w,uExit.w,gold);
    }
    vColor = gateTint(mix(vec3(.26,.74,1.41),vec3(1.67,.52,.14),gold),gold) + .24*wide;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    if (cameraPosition.y < 0. || vLight < .001) gl_Position = vec4(2.,2.,2.,1.);
  }`,F3=`
  varying vec3 vColor;
  varying float vLight;
  varying vec3 vLens;
  void main() {
    if (vLens.z > 1.5) {
      float offset = abs(vLens.y);
      float strand = exp(-offset*17.);
      float glow = exp(-offset*3.);
      gl_FragColor = vec4(vColor*(.64+.73*strand)+vec3(.31)*strand,vLight*(.76*strand+.23*glow));
    } else if (vLens.z > .5) {
      vec2 p = vLens.xy*vec2(2.8,1.52);
      float r = length(p);
      float rim = abs(r-.31);
      float fringe = abs(length(p+vec2(.016,-.016))-.36);
      float crescent = 1.-smoothstep(-.32,.25,p.y+.34*p.x);
      float light = exp(-rim*8.)*(.19+.87*crescent)+exp(-rim*53.)*1.69;
      float streak = exp(-abs(p.y+.25)*45.-abs(p.x)*1.24);
      vec3 pearl = vec3(.39,.67,1.)*exp(-fringe*66.);
      float edge = (1.-smoothstep(.8,1.,max(abs(vLens.x),abs(vLens.y))));
      gl_FragColor = vec4(vColor*(light+streak)+vec3(.31)*light*light+pearl,vLight*edge);
    } else {
      float cut = exp(-abs(vLens.y)*9.);
      gl_FragColor = vec4(vColor*(.42+.57*cut)+vec3(.48)*cut,vLight*(.43+.44*cut));
    }
    ${ge}
  }`;function I3(t,e){let i=[],a=[],r=vt(673);for(let s=0;s<180;s++){let n=r()*Math.PI*2,c=r(),u=r();i.push(-.91,0,0,.76,0,0,.22,-.38,0,.22,.41,0,.76,0,0,-.91,0,0);for(let d=0;d<6;d++)a.push(c,n,u,s===104?2:+(s>=104))}for(let s=0;s<3;s++)for(let n=0;n<32;n++){let c=n/32,u=(n+1)/32;i.push(c,-1,0,u,-1,0,c,1,0,c,1,0,u,-1,0,u,1,0);for(let d=0;d<6;d++)a.push(s*.5,s*Math.PI*2/3,0,3)}let o=new Ot;o.setAttribute("position",new ye(i,3)),o.setAttribute("spark",new ye(a,4));let l=new Ae(o,new Le({uniforms:e,vertexShader:T3,fragmentShader:F3,blending:xa,transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0}));return l.name="Morrow · Mirror passage",l.visible=!1,l.frustumCulled=!1,t.add(l),l}function D3(t){let{uDoors:e,uTime:i,uExecution:a}=t.material.uniforms,r=new Bt,o=new Bt,l={value:0},s=I3(t,{uTime:i,uExecution:a,uEntry:{value:r},uExit:{value:o},uFlight:l});function n(d,p,f,h){let{x:m,z:v}=dt(d),g=J.lerp(1,ni/Math.hypot(m,v),f);e.value[d].set(f,h),p.set(m*g,2,v*g,Math.abs(h))}function c({stage:d,progress:p,entry:f,exit:h,perfect:m,reversed:v}){let g=J.smoothstep,x=d==="windup",w=d==="miss",y=d==="through",k=d==="exit",b=d==="recover",M=x?g(p,0,.88):w?1-g(p,0,1):1,P=k||b||v&&y?0:y?1-g(p,.12,.85):M,z=b?1-g(p,0,.6):M,S=x||w?.53:d==="rush"?.53+.34*p:d==="clinch"?.87+.13*p:1,L=y?.33+.67*p:k?1-.58*p:b?.42:.33;a.value.set(1,v||d==="rush"&&m?1:0),n(f.pane,r,P,-P*S),n(h.pane,o,z,z*L),y&&r.set(f.x,2,f.z,P*S),l.value=y?p:k||b?1:0,!P&&!z&&(s.visible=!1)}let u=(d,p,f)=>{for(let z of e.value)z.set(0,0);if(a.value.set(0,0),s.visible=!!(d||f)&&!p,f)return c(f);if(!d)return;let{stage:h,progress:m}=d,v=h==="run",g=h==="enter",x=h==="through",w=h==="exit",y=v?J.smoothstep(m,0,.85):1,k=x?1-J.smoothstep(m,.3,1):v||g?1:0,b=h==="land"?1-J.smoothstep(m,0,1):1,M=v?.7:g?.7+.3*m:1-m,P=v?.25:g?.25+.25*m:x?.5+.5*m:w?1-.58*m:.42;n(d.entry,r,y*k,-y*k*M),n(d.exit,o,y*b,y*b*P),l.value=v?0:g?.22*m:x?.22+.62*m:w?.84+.16*m:1};return u.dispose=()=>{s.removeFromParent(),s.geometry.dispose(),s.material.dispose()},u}var j3=12,E3=24,W3=24,S1=2+j3,wc=S1+E3,qs=wc+W3,B3=`
  attribute vec4 shard;
  uniform vec3 uImage, uMark, uGhost;
  uniform vec2 uForward;
  uniform float uPressure, uImpact, uWake, uFloor, uFlash, uFade, uLock;
  varying vec3 vPoint;
  varying vec3 vCut;
  varying vec2 vGlint;
  varying float vIntensity, vIce;

  void main() {
    int id = gl_InstanceID;
    if (cameraPosition.y < 0. || (id < 2 && (uFlash == 0. || gl_VertexID >= 6))) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float side = float(id%2)*2.-1.;
    vec3 front = vec3(uForward.x,0.,uForward.y);
    vec3 right = vec3(front.z,0.,-front.x);
    vec3 up = vec3(0.,1.,0.);
    vGlint = vec2(2.);
    vIntensity = uFade;
    vIce = 0.;
    vCut = vec3(position.xy,shard.x);
    if (id < 2) {
      // A gold star at each shoulder on the first counter tick. The
      // clinch collapses both into a single spark at the point of contact.
      vGlint = vec2((gl_VertexID == 1 || gl_VertexID == 4 || gl_VertexID == 5) ? 1. : -1.,
                    (gl_VertexID == 2 || gl_VertexID == 3 || gl_VertexID == 5) ? 1. : -1.);
      vPoint = uPressure >= 0. ? uImage + front*.4 + up*1.38 + side*.65*right : uMark + up*1.15;
      vec4 eye = viewMatrix*vec4(vPoint,1.);
      eye.xy += vGlint*vec2(1.47,.58);
      vIntensity *= uFlash;
      gl_Position = projectionMatrix*eye;
      return;
    }

    float seed = shard.x;
    float angle = shard.y;
    float width = shard.z;
    float along = shard.w;
    float t = position.x;
    float tip = 1.-abs(2.*t-1.);
    float bevel = (.08+.92*sqrt(tip))*(1.16-.56*t);
    vec3 p;
    if (uPressure >= 0. && id < ${wc}) {
      // Broken lenses turn edge-on and close around the shoulder line as
      // the mark settles. Small outer crescents cross the inner ones in depth.
      float close = smoothstep(.55,1.,uPressure);
      float open = sin(3.14159*uPressure);
      float outer = step(4.,along);
      float loose = step(float(${S1}),float(id));
      float a = mix(-1.13+.544*along+.523*t,-.99+(along-4.)*.88+.80*t,outer);
      a = mix(a,-1.19+2.48*seed+.16*t,loose);
      a += (1.-2.*outer)*(.39*uPressure-.16)+.18*open*loose;
      vec3 axis = side*right*cos(a)+up*sin(a);
      float s = mix(.91+.13*open,.66,close)+.23*outer+.29*loose*width+.15*uFlash;
      float span = (.038+.052*width)*(1.-.63*outer)*(1.-.75*loose)*bevel;
      float lean = mix(-.44,.43,close) + .22*outer + .31*(width-.5);
      float distanceOut = s + position.y*span + .026*cos(a*3.);
      p = uImage + up*1.22 + axis*distanceOut;
      p += front*(lean+.33*sin(a*2.+outer*2.)+.39*loose*seed+span*position.z);
      vIntensity *= (1.-.28*loose)*(.82+.18*uLock);
    } else {
      // Facets freed from the arcs tumble independently in the wake.
      vec3 axis = right*cos(angle)+up*sin(angle);
      vec3 crosswise = -right*sin(angle)+up*cos(angle);
      float size = .046+.15*seed*seed;
      float x = (2.*t-1.)*size;
      float y = position.y*.24*size*bevel, z = position.z*.18*size*bevel;
      if (uPressure >= 0.) {
        // Nightmare's discarded lock loses its perimeter immediately.
        // Only cold splinters remain, even if both positions coincide.
        float age = smoothstep(.27,1.,uPressure);
        float a = angle+age*.26;
        vec3 outward = vec3(cos(a),0.,sin(a));
        vec3 tangent = vec3(-outward.z,0.,outward.x);
        p = uGhost + outward*(.31+.64*seed+.43*age+x) + tangent*y;
        p.y += .055+.17*age+width*.34*age+z+.52*x;
        vIce = 1.;
        vIntensity *= (.88-.54*age)*(1.-.58*uLock);
      } else if (uImpact >= 0.) {
        float travel = 1.-exp(-3.4*uImpact);
        float r = (.58+width*1.16)*travel;
        p = uMark + up*(1.17-.64*uImpact*uImpact);
        p += axis*(r+x) + front*((.48*seed-.24)*travel+z) + crosswise*y;
      } else if (uFloor >= 0.) {
        float d = (.42+1.68*width)*uFloor;
        p = uMark + right*(d*side+z) - front*(d+x);
        p.y += .08 + uFloor*(.71+1.96*seed-3.1*uFloor) + y;
      } else {
        float age = fract(seed+uWake*1.45);
        float spread = .37+age*(.23+.51*width);
        p = uMark + up*.83 - front*(.13+2.31*age+x*2.4);
        p += axis*(spread+y) + crosswise*z;
        vIntensity *= 1.-smoothstep(.36,1.,age);
      }
    }
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,O3=`
  uniform vec3 uColor;
  uniform samplerCube uSky;
  uniform float uPressure, uFlash, uLock;
  varying vec3 vPoint, vCut;
  varying vec2 vGlint;
  varying float vIntensity, vIce;
  void main() {
    if (vPoint.y < .01) discard;
    if (vGlint.x < 1.5) {
      vec2 p = abs(vGlint);
      float halo = exp(-length(p*vec2(1.8,1.))*4.);
      float streak = exp(-p.x*2.6-p.y*37.) + .69*exp(-p.x*59.-p.y*4.);
      float star = streak + .48*halo;
      gl_FragColor = vec4(uColor*star + vec3(1.6)*star*star,vIntensity*min(1.,star*1.26));
    } else {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = pow(max(0.,dot(ray,normalize(vec3(-.34,.52,.72)))),12.);
      float band = exp(-abs(ray.y+.08)*9.);
      float cut = abs(vCut.y);
      float aa = min(.45,fwidth(cut)*.72);
      float rim = smoothstep(.87-aa,1.,cut);
      float spine = 1.-smoothstep(.0,.062+aa,cut);
      float fire = exp(-11.*abs(vCut.x-(1.65*uPressure-.4+.23*vCut.z)));
      float facet = sin(3.14159*vCut.x);
      float polish = .34+.66*facet*facet;
      vec3 tint = mix(uColor,vec3(.35,.69,1.),vIce);
      vec3 col = textureCube(uSky,ray).rgb*.71;
      col += tint*(.041+.091*band+.19*fire+.093*uFlash+.032*uLock);
      col += tint*(rim+.46*spine)*(.6+.51*fire+.78*uFlash+.22*uLock)*polish;
      col += vec3(.69,.83,1.)*(.21*band+.94*glint+.38*fire*rim);
      gl_FragColor = vec4(col,vIntensity);
    }
    ${ge}
  }`;function q3(){let t=[];for(let e=0;e<8;e++){let i=e/8,a=(e+1)/8;for(let r of[-1,1])t.push(i,r,0,a,r,0,i,0,.74,i,0,.74,a,r,0,a,0,.74)}return new ye(t,3)}function $3(t){let e=new _t;e.setAttribute("position",q3());let i=vt(4296),a=new ot(new Float32Array(qs*4),4);for(let c=0;c<qs;c++)a.setXYZW(c,i(),c*2.39996,i(),Math.floor((c-2)/2));e.setAttribute("shard",a);let{uImage:r,uSky:o}=t.material.uniforms,l={uImage:r,uSky:o,uMark:{value:new me},uGhost:{value:new me},uForward:{value:new Sa},uColor:{value:new me},uPressure:{value:0},uImpact:{value:0},uWake:{value:0},uFloor:{value:0},uFlash:{value:0},uFade:{value:0},uLock:{value:0}},s=new Ae(e,new Le({uniforms:l,vertexShader:B3,fragmentShader:O3,depthWrite:!1,transparent:!0,side:$e,forceSinglePass:!0}));s.name="Morrow · Mirror Execution",s.visible=s.frustumCulled=!1,s.renderOrder=4,t.add(s);let n=(c,u)=>{let d=c?.stage,p=d==="rush",f=p||d==="windup",h=d==="clinch",m=d==="recover",v=d==="launch"||d==="exit";if(s.visible=f||!u&&(h||v||m),!s.visible)return;let{mark:g,progress:x,reversed:w,ghost:y}=c,{uPressure:k,uImpact:b,uWake:M,uFloor:P,uFlash:z,uFade:S,uColor:L,uForward:C}=l,A=J.smoothstep;k.value=f?u?.55:p?.56+.44*x:.56*x:-1,b.value=h?x:-1,M.value=v?x:-1,P.value=m?x*2.8:-1;let R=p&&c.perfect;if(z.value=R?1:h?.71*(1-A(x,.04,.45)):0,S.value=f?p?1:A(x,0,.31):m?1-A(P.value,.16,1):h?1-A(x,.34,1):A(x,0,.16)*(1-A(x,.82,1)),!S.value){s.visible=!1;return}e.instanceCount=f&&!y?wc:qs,l.uGhost.value.set(y?.x??0,y?.y??0,y?.z??0),l.uLock.value=f&&c.locked?1:0,l.uMark.value.set(g.x,g.y??0,g.z),w||R?L.value.set(2.7,1.02,.096):f||h?L.value.set(1.98,.064,.031):L.value.set(.23,.68,1.64);let _=f?c.yaw:h?c.leadYaw:d==="launch"?c.launchYaw:c.outYaw;C.value.set(Math.sin(_),Math.cos(_))};return n.dispose=()=>{s.removeFromParent(),e.dispose(),s.material.dispose()},n}var _1=`
  uniform vec4 uDuel;
  uniform vec3 uSource;
  vec3 toEclipse(vec3 p, vec3 anchor, float t, float seed) {
    vec2 a = normalize(anchor.xz);
    vec2 b = normalize(uSource.xz);
    float arc = atan(a.y*b.x-a.x*b.y,dot(a,b));
    float bend = t*(1.-t);
    float angle = arc*t + bend*(1.5+seed*1.4);
    float radius = mix(length(anchor.xz),length(uSource.xz),t)+bend*21.;
    vec2 side = mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*a;
    float y = mix(anchor.y,uSource.y,t)+bend*(seed*32.-9.);
    return vec3(side.x*radius,y,side.y*radius)+(p-anchor)*(1.-t);
  }
`;function G3(){let t=[],e=[],i=[],a=vt(1879),r=[-.48,-2.65],o=[.48,-2.65],l=[-1.11,-2.32],s=[1.11,-2.36],n=[-1.22,1.85],c=[1.22,1.85],u=[-.15,2.65],d=[.15,2.65],p=([x,w],[y,k],b)=>[x+b*(y-x),w+b*(k-w)],f=[-.24,.27],h=[[p(r,o,.76),.36,o,s],[p(s,c,.16),.72],[p(s,c,.52),.19],[p(s,c,.66),.53,c],[d,.16],[p(d,u,.69),.42,u],[n,.79],[p(n,l,.36),.3],[p(n,l,.59),.67],[p(n,l,.76),.17,l,r]],m=h.map(([x,w])=>p(f,x,w));function v(x,w){let y=a(),k=[0,1].map(b=>x.reduce((M,P)=>M+P[b],0)/x.length);for(let b=0;b<x.length;b++){let M=function(_,D,T,I){t.push(..._,D*.052),e.push(...k,y),i.push(T,I,L/C,-S/C)},P=x[b],z=x[(b+1)%x.length],S=z[0]-P[0],L=z[1]-P[1],C=Math.hypot(S,L),A=(S*(k[1]-P[1])-L*(k[0]-P[0]))/C,R=Number(w&&b>0&&b<x.length-2);for(let _ of[1,-1])M(k,_,A,R),M(_>0?P:z,_,0,R),M(_>0?z:P,_,0,R);M(P,1,0,2+R),M(P,-1,0,2+R),M(z,-1,0,2+R),M(z,-1,0,2+R),M(z,1,0,2+R),M(P,1,0,2+R)}}h.forEach(([x,,...w],y)=>{let k=(y+1)%h.length;v([f,m[y],m[k]],!1),v([m[y],x,...w,h[k][0],m[k]],!0)});let g=new Ot;return g.setAttribute("position",new ye(t,3)),g.setAttribute("piece",new ye(e,3)),g.setAttribute("cut",new ye(i,4)),g.computeVertexNormals(),g}var C1=`
  varying vec2 vFracture;
  varying vec3 vPoint;
  varying vec3 vNormal;
  varying vec3 vBevel;
  varying vec2 vCut;
  varying vec3 vTile;
  varying vec4 vGlass;
  varying vec4 vSeal;
  varying float vDoor;
`,N3=`
  ${C1}
  ${_1}
  uniform float uTime, uReduced;
  uniform float uInversion;
  uniform float uPaneBreak[${He}];
  uniform vec4 uSeals[${He}];
  uniform vec2 uDoors[${He}];
  uniform float uPhase;
  attribute vec3 piece;
  attribute vec4 cut;

  mat2 turn(float a) {
    return mat2(cos(a),-sin(a),sin(a),cos(a));
  }

  void main() {
    float id = float(gl_InstanceID);
    float burst = uPaneBreak[gl_InstanceID];
    vFracture = vec2(max(uInversion,burst),
      smoothstep(0.,.04,burst)*(1.-smoothstep(.06,.32,burst)));
    vSeal = uSeals[gl_InstanceID];
    vDoor = uDoors[gl_InstanceID].y;
    vec3 origin = instanceMatrix[3].xyz;
    // Never paint an upside-down copy of a mirror into the floor.
    vec2 toEye = cameraPosition.xz-origin.xz;
    float front = dot(toEye,instanceMatrix[2].xz);
    if (cameraPosition.y < 0. || (front < .08 && length(toEye)<7. && cameraPosition.y<8.5 && vFracture.x < .11)
        || (cut.y == 2. && vFracture.x == 0.)) {
      gl_Position = vec4(0.,0.,2.,1.);
      return;
    }
    float study = smoothstep(.03+.052*id,.36+.065*id,uPhase);
    float flip = mod(id,2.)*2.-1.;
    vec3 p = position;
    // Vary the actual point of impact on every pane. Coincident vertices
    // receive the same displacement, including both sides of an internal cut.
    vec2 shift = vec2(.39*sin(id*3.83),1.13*cos(id*4.16));
    vec2 shape = max(vec2(0.),1.-abs(p.xy)/vec2(1.10,2.1));
    p.xy += shift*(shape.x*shape.y);
    p.x *= flip;
    vTile = vec3(vec2(.5) + p.xy / vec2(${-2*uo.halfWidth},${2*uo.halfHeight}),id);
    p.x *= flip;
    vec3 n = normal;
    vec3 b = vec3(cut.zw,0.);
    float seed = fract(piece.z + id*.381966);
    float drift = uTime*(.32+.28*seed) + seed*39.;
    float release = smoothstep(.0,.48+.37*seed,vFracture.x);
    // Inversion lifts all the glass together. Only surviving memories
    // regroup at their original sites. A firing pane draws its cuts tight.
    float cluster = step(.5,abs(vSeal.x))*smoothstep(.54,.99,uInversion);
    float charge = mix(abs(vSeal.w),.48,uReduced);
    release = mix(release,.16-.135*charge,cluster);
    if (release > 0.) {
      float rise = .5+.5*sin(2.34*id-2.18);
      mat2 tip = turn(release*(.56*cos(drift)+.94*(seed-.5)));
      mat2 spin = turn(release*(.62*sin(drift)+.82*cos(seed*23.)));
      mat2 roll = turn(release*(.32*sin(drift*.73)+.34*sin(seed*26.)));
      p.xy -= piece.xy;
      p.xy *= 1.-cluster*(.18-.13*charge);
      p.yz = tip*p.yz;
      p.xz = spin*p.xz;
      p.xy = roll*p.xy;
      n.yz = tip*n.yz;
      n.xz = spin*n.xz;
      n.xy = roll*n.xy;
      b.yz = tip*b.yz;
      b.xz = spin*b.xz;
      b.xy = roll*b.xy;
      p.xy += piece.xy*(1.+vec2(.84+.32*cos(id*2.1),.25+.52*rise)*release);
      p.xz += piece.y*release*vec2(.26*sin(id*2.9),.43*cos(id*2.4));
      p += release*vec3(.19*sin(drift)+.41*sin(seed*13.),
        (1.-cluster)*(1.3+3.74*rise)+5.38*(seed-.5)+.47*cos(drift),
        -.73+1.4*sin(seed*31.4)+.72*sin(drift*.61));
    }
    p.x *= flip;
    n.x *= flip;
    b.x *= flip;
    p.z -= 5.9*release*(1.-cluster) + .25*cluster;
    p.y += release*release*(.82+3.8*seed);
    p.x += 2.1*release*release*sin(7.8*id+seed*5.4);
    vPoint = (instanceMatrix*vec4(p,1.)).xyz;
    if (uDuel.y > 0.) {
      // Every vertex on a shard follows the same orbit. The seals remain
      // intact in combat memory, even as the last marked panes splinter.
      float pull = smoothstep(.04+seed*.19,.59+.17*seed,uDuel.y);
      vPoint = toEclipse(vPoint,origin,pull,seed);
      vFracture.y += smoothstep(.0,.04,pull)*(1.-smoothstep(.04,.26,pull))*.44;
    }
    vNormal = mat3(instanceMatrix)*n;
    vBevel = mat3(instanceMatrix)*b;
    vCut = cut.xy;
    float lane = position.x*flip-.53*position.y+.73*sin(uTime*.4+id);
    vGlass = vec4(study,seed,front,lane);
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,Y3=`
  ${C1}
  uniform float uTime, uReduced;
  ${A3}
  ${R3}
  uniform samplerCube uSky;
  uniform sampler2D uReflections;
  uniform vec2 uMemory, uCall, uReply;
  uniform vec3 uVision;
  uniform vec4 uBlades;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  uniform float uPhase;
  uniform vec3 uSource;
  const vec3 silver = vec3(.57,.77,1.);
  const vec3 pearl = vec3(1.,.88,.71);
  const vec3 crimson = vec3(1.,.057,.031);
  void main() {
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 light = normalize(uSource-vPoint);
    vec3 ray = reflect(-eye,n);
    float shine = max(0.,dot(ray,light));
    float fresnel = pow(clamp(1.-abs(dot(eye,n)),0.,1.),3.);
    float study = vGlass.x;
    float seed = vGlass.y;
    float watch = study*(1.-vFracture.x);
    float blur = max(.002,fwidth(vCut.x));
    float outer = mod(floor(vCut.y+.5),2.);
    float rim = 1.-smoothstep(.006,.016+blur*.62,vCut.x);
    float facet = 1.-smoothstep(.024,.041+blur*.55,vCut.x);
    float seam = 1.-smoothstep(.0,.004+blur*.53,vCut.x);
    float veil = exp(-abs(vGlass.w)*2.);
    float glint = pow(max(0.,dot(ray,normalize(vec3(-.41,.84,-.37)))),12.);
    vec3 c = textureCube(uSky,ray).rgb*.61;
    float id = vTile.z;
    if (vFracture.x < .11 && abs(vGlass.z) > .08 && vCut.y < 1.5) {
      vec2 cell = vec2(mod(id,4.),floor(id*.25));
      vec2 uv = clamp(vTile.xy,vec2(.001),vec2(.999));
      if (vGlass.z < 0.) uv.x = 1.-uv.x;
      vec3 reflection = texture2D(uReflections,(cell+uv)/vec2(4.,2.)).rgb;
      c = mix(reflection*vec3(.88,.95,1.),c,smoothstep(0.,.11,vFracture.x));
    }
    c += silver*(.002+.028*fresnel+.022*glint+.08*pow(shine,24.));
    c += silver*(1.-vFracture.x)*(.009*veil+.033*exp(-16.*abs(vGlass.w-.13)));
    float polish = .58+.42*sin(vTile.y*6.+id*7.);
    vec3 bevel = normalize(vBevel+.82*n);
    float face = abs(dot(bevel,light));
    float catchLight = pow(face,6.)+.41*pow(abs(bevel.y),4.);
    float edge = mix(study*seam,rim,outer);
    if (vCut.y>1.5) {
      c *= .31;
      edge = .52;
    }
    float reflection = .06*outer+(.12+.44*catchLight+.31*veil)*polish;
    // A narrow bevel catches a different angle of the sky than the pane.
    vec3 bevelRay = reflect(-eye,bevel);
    float highlight = pow(max(dot(bevelRay,light),0.),8.);
    vec3 metal = textureCube(uSky,bevelRay).rgb + pearl*(.012+.42*highlight+.17*catchLight);
    c = mix(c,metal,outer*facet*(1.-vFracture.x)*.86);
    c += silver*edge*reflection*(1.-vFracture.x);
    float wave = exp(-abs(uPhase-.24-id*.071-length(vTile.xy-.5)*.33)*21.);
    float spark = .5+.5*sin(11.*id+31.*vTile.x+vTile.y*23.);
    c += crimson*watch*(1.-outer)*seam*(.036+.27*seed+1.5*wave)*(.26+.74*spark);
    c += vec3(1.,.57,.32)*wave*(.042+edge*.56);
    float horizon = exp(-abs(ray.y+.07)*5.);
    float caustic = pow(shine,8.);
    float blue = (.024*abs(n.y)+.19*horizon+.16*glint)*(.21+.79*seed);
    vec3 glass = vec3(.36,.59,.97)*blue;
    glass += pearl*(.22*caustic+2.*pow(shine,32.));
    float cutShine = .015+.028*seed+.55*catchLight+.22*caustic;
    glass += edge*mix(silver,pearl,smoothstep(.68,.97,face))*cutShine;
    // The shards catch the turning sky as they leave the glass.
    c += vFracture.x*(glass + silver*(.011+.017*abs(n.y)));
    c += vFracture.x*vec3(.96,.36,.11)*pow(max(0.,dot(ray,light)),6.)*.64;
    // A broken prediction lights the cuts on this pane alone.
    c += pearl*vFracture.y*(.08+edge*(1.35+.91*seed));
    float chosen = (1.-step(.5,abs(uMemory.x-id)))*uMemory.y;
    float theft = (1.-step(.5,abs(uBlades.z-id)));
    // Separate the projected pose from the reflected lines behind it.
    c *= 1.-.48*theft;
    chosen *= 1.-.71*theft;
    c += mix(silver,vec3(1.,.5,.12),smoothstep(.5,.85,uMemory.y))*chosen*
      (1.94*rim+.24*seam+.035+.24*exp(-8.*abs(vCut.x)));
    vec2 local = (vTile.xy-.5)*vec2(${-2*uo.halfWidth},${2*uo.halfHeight});
    if (abs(vSeal.x)>.5 && vCut.y<1.5) c = inscribe(c,local,edge*(1.-.86*theft),seam,uReduced);
    // A single silver wave climbing from the foot of the answering glass.
    // Under reduced motion only the existing bevel catches the return.
    if (abs(id-uReply.x)<.5) {
      float d = length(local+vec2(0.,2.55));
      float pulse = exp(-abs(d-9.*uReply.y)*7.);
      float glow = 1.-smoothstep(.04,.46,uReply.y);
      c += vec3(.39,.75,1.12)*glow*(edge*.62+(1.-uReduced)*pulse*(.24+edge));
    }
    if (abs(vDoor)>.001) c = passage(c,local,edge,uTime*(1.-uReduced));
    if (abs(id-uCall.x)<.5 && uCall.y<1.) {
      vec2 h = abs(vTile.xy-.5);
      float fold = 1.32*uCall.y - h.y*1.75 - h.x*.39;
      if (fold < 0.) discard;
      c += vec3(2.6,1.17,.43)*exp(-21.*fold);
    }
    if (uBlades.w > 0.) {
      vec3 source = 1.-step(vec3(.5),abs(uBlades.xyz-id));
      vec3 flame = source.x*vec3(1.8,.71,.105)+source.y*vec3(.125,.86,1.76)+source.z*vec3(1.72,.033,.092);
      vec2 p = vTile.xy-.5;
      float sweep = exp(-26.*abs(p.y+.72-uBlades.w*1.45));
      float fold = exp(-abs(p.x)*(12.+42.*uBlades.w));
      float border = smoothstep(.43,.49,max(abs(p.x),abs(p.y)));
      c += flame*(rim*(.19+.75*border)+.15*fold+.27*sweep*(1.-uReduced))*uBlades.w;
    }
    if (uVision.z > 0.) {
      float bright = 1.-step(.5,abs(uVision.x-id));
      float falsehood = 1.-step(.5,abs(uVision.y-id));
      vec2 p = vTile.xy-.5;
      // A broken cathedral, briefly glimpsed in the reflection. The
      // impostor splits towards both jambs instead of a single spire.
      float x = abs(p.x);
      float h = clamp(.7-x*1.31,0.,.7);
      float tower = floor(18.*x);
      float skyline = h*(.24+.62*fract(sin(id+15.77*tower)*73.))+ .04;
      float ruins = smoothstep(skyline-.006,skyline+.008,vTile.y);
      float cut = abs(x-.34*falsehood*(.5-p.y));
      float arc = exp(-17.*abs(length(p*vec2(1.,1.7))-.32));
      float dust = pow(.5+.5*cos(62.*p.x+7.*p.y),12.);
      vec3 light = mix(pearl*vec3(1.,.75,.32),crimson,falsehood);
      float flame = (.34*arc+.44*exp(-cut*17.)+.11*dust)*ruins;
      vec3 broken = c*.19+silver*.036*ruins+light*(flame+.42*rim+.084*edge);
      c = mix(c,broken,uVision.z*(.24+.76*(bright+falsehood)));
      c += light*(bright+falsehood)*uVision.z*(.51*rim+.38*arc+exp(-cut*90.));
    }
    c *= 1.-smoothstep(.33,.76,uDuel.x);
    gl_FragColor = vec4(c*(1.-uTransit.z),1.);
    ${ge}
  }`;function D0(t,e,i,a){let r=Math.sin(a),o=Math.cos(a);return Math.atan2((t.x-e)*o-(t.z-i)*r,Math.max(.2,(t.x-e)*r+(t.z-i)*o))}function U3(t,e,i){let a=new Float32Array(He),r=L3(t),o=new Sa(-1,0),l,s,n=Array.from({length:He},()=>new Sa),c=new Le({vertexShader:N3,fragmentShader:Y3,side:$e,uniforms:{...e,...r.uniforms,uCall:{value:o},uBlades:{value:new Bt(-1,-1,-1,0)},uReply:{value:new Sa(-1,0)},uVision:{value:new me(-1,-1,0)},uMemory:{value:new Sa(-1,0)},uSky:{value:i},uReflections:{value:null},uPaneBreak:{value:a},uDoors:{value:n},uReduced:{value:0},uExecution:{value:new Sa}}}),u=new ds(G3(),c,He),d=D3(u),p=$3(u),f=new St;function h(y,k,b,M){let P=J.smoothstep(k,.24,.91);for(let z=0;z<He;z++){if(a[z]>0)continue;if(l?.pane===z){f.makeRotationY(l.yaw),f.setPosition(l.x,2.86,l.z),u.setMatrixAt(z,f);continue}let S=dt(z),L=Math.sin(Math.PI*J.smoothstep(k,.08+.025*z,.77+.025*z)),C=Math.hypot(S.x,S.z),A=J.lerp(C+L*1.65,ni,n[z].x),R=S.x*A/C,_=S.z*A/C,D=S.yaw,T=2.86+L*(1.65+.39*(z%3));if(M){let j=y*.42+z*2.39;T+=.058*Math.sin(j)+.081*Math.sin(z*4.14)+P*.091;let E=b&&Math.hypot(b.x,b.z)<38,O=E?.5*(D0(b,R,_,D)+D0(M.position,R,_,D)):0,B=J.smoothstep(k,.12+z*.067,.48+z*.067),H=(E&&(z===3||z===4)?1:B)*(1-J.smoothstep(k,1.19,1.53)),X=.23*Math.sin(Math.PI*B)*(z%2?1:-1);D+=J.lerp(.22*Math.sin(z*4.73)+.06*Math.sin(j),O,H)+X}D=J.lerp(D,S.yaw,n[z].x),T=J.lerp(T,2.65,n[z].x);let I=s?.lanes.find(j=>j.pane===z&&!j.broken);if(I){let j=I.yaw-D,E=c.uniforms.uReduced.value||J.smoothstep(s.time,0,.45);D+=Math.atan2(Math.sin(j),Math.cos(j))*E}f.makeRotationY(D),f.setPosition(R,T,_),u.setMatrixAt(z,f)}u.instanceMatrix.needsUpdate=!0}h(0,0),u.name="Morrow · Eight mirrors",u.frustumCulled=!1,t.add(u);function m(y,k){if(k===void 0){let b=c.uniforms.uMemory.value.x;k=b>=0&&!a[b]?b:z1(u,y)}return!Number.isInteger(k)||k<0||k>=He||a[k]>0?!1:(a[k]=.001,!0)}function v(y,k){for(let b=0;b<He;b++)a[b]>0&&a[b]<1&&(a[b]=k?1:Math.min(1,a[b]+y/.88))}function g(y,k=!1,b){let M=y?.arena?.decoy;(b?.pane??-1)<0&&M&&!M.aborted&&!k?c.uniforms.uReply.value.set(M.pane,M.frame/60):c.uniforms.uReply.value.set(b?.pane??-1,b?.age??0),c.uniforms.uReduced.value=+k,s=y?.blades;let P=s?.theft;l=P&&!P.broken?P.site:y?.cast?.site;let z=c.uniforms.uBlades.value;if(s){let[A,R]=s.lanes,_=D=>D&&!D.broken&&s.time<(D.until??D.at)+.15?D.pane:-1;z.set(_(A),_(R),_(P),Math.min(1,s.time))}else z.set(-1,-1,-1,0);o.set(l?.pane??-1,k||!l?1:J.smoothstep(P?s.time/.32:y.fragment?y.cast.index/12:y.warning.progress/.18,0,1));let S=y?.future,L=S?.stage==="preview"&&S.steps[S.index];c.uniforms.uVision.value.set(L?.site?.id??-1,L?.twin?.id??-1,L?Math.min(1,S.progress*8,8*(1-S.progress)):0),r.update(y);let C=y?.stage==="end"?null:y;d(C?.transit,k,C?.execution),p(C?.execution,k)}function x(){a.fill(0),c.uniforms.uMemory.value.set(-1,0),g(null)}function w(){u.removeFromParent(),u.geometry.dispose(),c.dispose(),r.dispose?.(),d.dispose?.(),p.dispose?.()}return{panes:u,pose:h,breakPane:m,advance:v,duelPanes:g,resetPanes:x,dispose:w}}var So=2*Math.PI,H3=`
  varying vec2 vCoord;
  uniform float uPhase;
  uniform float uBreak;
  ${Oa}
  void main(){
    vec2 p=vCoord*4.45;
    float r=length(p);
    float a=atan(p.y,p.x);
    vec2 radial=p/max(r,.001);
    float t=uTime*.057;
    float flare=cloud(vec2(a*21.,r*3.1-t*.92));
    float fire=cloud(radial*18.+vec2(t,r*2.7)+flare);
    float corona=1.+.014*fire+.006*flare;
    float h=r-corona;
    float glare=max(0.,1.-abs(h));
    float spray=pow(glare,4.3)*(fire+.35*flare);
    float rays=.34+.66*field(vec2(145.*a,r*.52-t));
    float gap=max(0.,h);
    float prominence=exp(-max(0.,h-.037*fire)*26.);
    vec3 gold=mix(vec3(1.,.36,.074),vec3(.35,1.,.84),smoothstep(.28,1.15,uPhase));
    gold=mix(gold,vec3(1.,.30,.104),smoothstep(1.3,2.,uPhase));
    vec3 halo=gold*(.35*exp(-gap*1.1)+2.1*spray*rays+exp(-gap*10.)+3.8*prominence);
    float limb=exp(-125.*abs(h));
    vec3 charcoal=vec3(.0019,.0035,.011)+vec3(.012,.014,.031)*cloud(p*4.-t);
    charcoal+=gold*(.008+.029*pow(min(r,1.),4.))*(.38+fire);
    float inside=1.-smoothstep(-.008,.004,h);
    vec3 lit=mix(halo,charcoal,inside);
    lit+=vec3(1.,.84,.46)*(5.4+uBreak*5.)*limb;
    float jewel=length(p-vec2(-.582,.822));
    lit+=vec3(1.,.72,.35)*(.47*exp(-jewel*6.)+4.*exp(-jewel*24.)+3.*exp(-abs(p.y-.822)*360.-jewel*3.));
    float fade=1.-smoothstep(1.01,3.95,r);
    float star=exp(-abs(p.x)*490.)*smoothstep(.92,1.06,r);
    float alpha=max(inside,fade*(.44+.51*exp(-gap*2.)));
    lit+=gold*star*3.;
    gl_FragColor=vec4(lit,alpha);
    ${ge}
  }`;function Z3(t){let e=[],i=[];function a(u,d,p=0){return[Math.cos(u)*d,Math.sin(u)*d,p]}function r(u,d,p,f){e.push(...u,...d,...p),i.push(f,f,f)}function o(u,d,p,f,h,m,v){let g=a(f,u-d,p),x=a(f,u+d,p);for(let w=1;w<=v;w++){let y=f+w*h/v,k=a(y,u-d,p),b=a(y,u+d,p);r(g,x,k,m),r(x,b,k,m),g=k,x=b}}function l(u,d,p,f,h){let m=a(u,d-f*.34,h),v=a(u,d+f,h),g=a(u+p/d,d,h),x=a(u-p/d,d,h),w=a(u,d+f*.18,h+.155);r(x,v,w,1),r(v,g,w,2),r(g,m,w,0),r(m,x,w,3)}let s=[5.12,6.64,8.28][t],n=[12,8,4][t];o(s,.083,0,0,So,0,224),o(s+.085,.021,.015,0,So,2,224),o(s-.23,.019,0,0,So,1,224);for(let u=0;u<n;u++){let d=u*So/n,p=So/n;o(s+.36,.065,.01,d+.037,p-.074,0,48),o(s+.445,.011,.01,d+.037,p-.074,3,48);let f=96/n;for(let m=0;m<f;m++){let v=d+m*p/f;l(v,s+.16,.034,m%3===0?.19:.095,.03)}let h=t===2?2.55:.85;l(d,s+.4,.27,h,.07),l(d,s+.37,.135,h*.76,.25),l(d+p*.5,s-.23,.097,-.53,.15);for(let m of[-1,1]){l(d+m*.05,s+.44,.052,.42,.07);for(let v=0;v<10;v++){let g=v*.1,x=g+.1,w=z=>d+m*(.061+.16*z),y=z=>s+.45+.64*(1-z)*(1-z),k=a(w(g),y(g),.06),b=a(w(x),y(x),.06),M=a(w(g),y(g)-.047,.06),P=a(w(x),y(x)-.047,.06);r(k,b,M,1),r(M,b,P,1)}}}let c=new Ot;return c.setAttribute("position",new ye(e,3)),c.setAttribute("coat",new ye(i,1)),c}function X3(t,e){let i=new Yt;i.position.set(0,7.15,-32),t.add(i);let a=new Ae(new zr(36,36),new Le({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vCoord;
      void main(){
        vCoord=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:H3}));a.position.z=-3.3,a.renderOrder=-2,i.add(a);let r=new Le({side:$e,uniforms:e,vertexShader:`
      attribute float coat;
      varying float vCoat;
      varying vec3 vPoint;
      void main(){
        vCoat=coat;
        vPoint=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,fragmentShader:`
      varying float vCoat;
      varying vec3 vPoint;
      uniform float uTime;
      uniform float uPhase;
      void main(){
        vec3 c=vec3(.019,.022,.045);
        float streak=sin(dot(vPoint.xy,vec2(1.2,.68))-uTime*.52);
        if(vCoat>.5)c=vec3(.48,.18,.048)*(.8+.6*streak);
        if(vCoat>1.5)c=vec3(1.2,.63,.23)*(.93+.56*streak);
        if(vCoat>2.5)c=mix(vec3(1.64,.93,.39),vec3(.19,2.41,2.07),min(1.,uPhase));
        gl_FragColor=vec4(c,1.);
        ${ge}
      }`}),o=[0,1,2].map(l=>new Ae(Z3(l),r));return i.add(...o),(l,s)=>{o[0].rotation.set(.19+.11*s,.2*Math.sin(l*.12),l*.043+s*.45),o[1].rotation.set(-.19-.21*s,.42*Math.cos(l*.11),-l*.021-s*.52),o[2].rotation.set(0,.035*Math.sin(l*.087),.019*Math.sin(l*.24)),i.position.y=7.15+s*.55}}var K3=`
  varying vec3 vRay;
  uniform float uPhase;
  uniform float uBreak;
  ${Oa}
  float bank(vec2 p) {
    return cloud(p + 1.8 * cloud(1.3*p - vec2(uTime*.016,0.)));
  }
  void main(){
    vec3 d = normalize(vRay);
    float height = abs(d.y+.035);
    vec2 p = d.xz / (.155 + height) + vec2(.008*uTime,.0);
    float n = bank(p*1.2);
    float fold = bank(p*2.45+.32*n);
    float under = 1.-smoothstep(-.22,.07,d.y);
    float hazeBand = exp(-abs(d.y+.04)*4.6);
    vec3 night = mix(vec3(.006,.025,.066),vec3(.003,.013,.043),uPhase*.5);
    vec3 cold = mix(night,vec3(.11,.35,.43),hazeBand);
    vec3 dawn = mix(vec3(1.,.39,.14),vec3(.51,.16,.34),uPhase*.5);
    float sun = pow(max(0.,dot(d,normalize(vec3(0.,.14,-1.)))),8.);
    vec3 c = cold + dawn*(.26+1.25*sun)*hazeBand;
    float mass = smoothstep(.32,.68,n+.35*(fold-.5));
    vec3 shade = mix(vec3(.035,.044,.101), vec3(.13,.31,.37), under);
    vec3 soft = mix(shade,dawn*(.45+.84*sun),smoothstep(.37,.59,fold)*hazeBand);
    c = mix(c,soft,mass*.85);
    c += dawn * sun * (.73*exp(-abs(d.y-.06)*6.) + .15*fold);
    c += vec3(.13,.29,.31)*under*fold;
    vec2 s = (d.xz/(.5+abs(d.y)))*230.;
    float star = smoothstep(.982,1.,field(floor(s))) * (1.-smoothstep(.02,.23,length(fract(s)-.5)));
    c += vec3(.97,1.25,1.6)*star*smoothstep(.18,.61,d.y)*(1.-mass);
    float second = smoothstep(.0,.96,uPhase);
    float last = smoothstep(1.,1.98,uPhase);
    float aurora = .13 + .24*field(d.xz*5.1 + uTime*.012);
    float rays = field(d.xz*78. + .22*fold);
    float band = exp(-abs(d.y-aurora)*7.)*smoothstep(.03,.47,d.y);
    vec3 curtains = vec3(.018,.49,.45)*band*(.21+.79*rays);
    c *= mix(vec3(1.),vec3(.25,.52,.68),second);
    c += curtains * (.15+.85*second);
    c = mix(c,c*vec3(.87,.23,.42)+vec3(.51,.038,.016)*hazeBand*(.31+.9*sun)*fold,last);
    c += vec3(.08,.33,.35)*uBreak*hazeBand;
    gl_FragColor=vec4(c,1.);
    ${ge}
  }`;function V3(t,e){let i=new Ae(new tc(2,2,2),new Le({vertexShader:Yu.vertexShader,fragmentShader:K3,uniforms:e,side:rd,depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=2,t.add(i)}var Ti=[-1,1],j0=Math.PI*2,pa=0,pt=1,za=2,zt=3,Zi=4,Yr=5,J3=6;function Q3(t,e){let i=[],a=[],r=[];function o(u,d,p,f,h,m=1){let v=i.length/3;i.push(...d,...p,...f),a.push(-1,0,u,m,1,0,u,m,h?1:0,1,u,m),r.push(v,v+1,v+2),h&&(i.push(...h),a.push(-1,1,u,m),r.push(v,v+2,v+3))}function l(u,d,p,f){function h(v){let g=j0*(v+.5)/p,x=Math.cos(g),w=Math.sin(g);return f.map(([y,k])=>[u+k*x,y,d+k*w])}let m=h(0);for(let v=1;v<=p;v++){let g=h(v);for(let x=1;x<f.length;x++){let[,w,y,k]=f[x];w?f[x-1][1]?o(y,m[x-1],g[x-1],g[x],m[x],k):o(y,m[x],g[x],g[x-1]):o(y,m[x-1],g[x-1],g[x])}m=g}}function s(u,d,p){let f=p(0);for(let h=1;h<=d;h++){let m=p(h/d);for(let v=0;v<3;v++){let g=(v+1)%3;o(u,f[v],m[v],m[g],f[g])}f=m}}function n(u,d,p,f,h,m,v,g=0){s(u,v,x=>{let w=j0*x,y=(b,M)=>[d+b*Math.cos(w),p+b*Math.sin(w),f+M],k=h+g*Math.cos(6*w);return[y(k-m,0),y(k+m,0),y(k,1.7*m)]})}t({shaft:l,rib:s,face:o,ring:n});let c=new _t;return c.setAttribute("position",new ye(i,3)),c.setAttribute("surface",new ye(a,4)),c.setAttribute("station",new ot(new Float32Array(e),4)),c.instanceCount=e.length/4,c.setIndex(r),c}function ex({shaft:t,rib:e}){t(0,0,8,[[-42,0],[-30,.66,pa],[-29,.87,pt],[-26,1.02,zt],[-8,1.42,za,4],[-7.6,1.68,pt],[-6.4,1.45,pa],[-2.2,1.72,za],[-1.8,2.16,pa],[-1.68,2.25,Zi],[-.62,2.47,pa],[-.42,2.56,pt],[-.12,2.56,zt]]);for(let i of Ti){t(i*3.69,0,6,[[-23,0],[-12,.42,zt],[-11,.59,pt],[-2,.47,za,3],[-1.75,.65,pt],[-.44,.49,pa],[.04,.52,Zi],[.23,.57,pt],[1.95,.36,za],[2.1,.47,pt],[5.63,.08,zt],[6.01,.12,pt],[7.15,0,Zi]]);for(let a of Ti)e(pa,6,r=>{let o=i*(1.39+r*r*2.28),l=-10+8.4*r,s=a*(1.1-.88*r);return[[o,l,s-.21],[o,l,s+.21],[o+.55*i,l-.69,s]]}),t(i*1.37,1.38*a,4,[[-31,0],[-22,.28,pt],[-6,.34,zt],[-2.2,.52,za],[-.37,.69,pt]]),e(pt,6,r=>{let o=-5.2+4.7*r,l=a*(.6+1.38*r*r);return[[i*1.56,o,l],[i*1.85,o,l],[i*1.74,o+.2,l-a*.26]]})}}function tx({shaft:t,rib:e,ring:i}){for(let a of Ti){for(let o of Ti){for(let[l,s,n,c,u]of[[pa,6.67,4.98,.46,0],[zt,6.25,4.6,.15,.2],[Yr,6.06,4.42,.049,.26],[pt,5.69,4.13,.067,.1]])e(l,13,d=>{let p=a*n*(1-d*d),f=o*s*d,h=(m,v)=>[p+a*m*(1-d),f+o*m*d,u+v];return[h(c,-c),h(-c,-c),h(0,c)]});for(let l of[.2,.37,.54,.71]){let s=4.39*(1-l*l),n=6.03*l;e(zt,1,c=>{let u=1+.19*c;return[[a*s*u,o*n*u,.19],[a*(s+.11)*u,o*(n-.09)*u,.1],[a*s*u,o*n*u,-.15]]})}}let r=6.39*a;i(zt,0,r,.38,.67,.066,36),i(Yr,0,r,.39,.39,.036,48,.19),i(Zi,0,r,.43,.14,.027,18),t(0,.04,5,[[a*6.87,.31],[a*7.69,.23,pt],[a*9.86,0,zt]]),t(a*4.52,.33,5,[[-1.38,0],[-.26,.27,zt],[0,.42,Yr],[.26,.27,Yr],[1.38,0,zt]])}}function ax({face:t,shaft:e,rib:i,ring:a}){t(J3,[-1.18,-2.69,0],[1.18,-2.69,0],[1.18,2.69,0],[-1.18,2.69,0]);for(let r of Ti){for(let[o,l,s,n]of[[pa,1.3,.09,-.04],[zt,1.24,.058,.04],[Yr,1.15,.026,.065]]){i(o,1,c=>[[r*(l-s),c*3.4-1.7,n],[r*(l+s),c*3.4-1.7,n],[r*l,c*3.4-1.7,n+s*2]]);for(let c of Ti)i(o,8,u=>{let d=1.7+l*u*.84,p=r*l*(1-u*u);return[[p-r*s*(1-u),c*(d-u*s),n],[p+r*s*(1-u),c*(d+u*s),n],[p,c*d,n+2*s]]})}e(r*1.46,0,5,[[-3.68,0],[-2,.14,zt],[-1.76,.23,pt],[1.76,.13,za,3],[1.95,.25,pt],[3.36,.04,zt],[5.38,.023,pt]]),a(zt,0,r*2.94,0,.38,.058,28),a(Yr,0,r*2.94,.03,.19,.048,16)}}function ix({shaft:t,rib:e,ring:i}){t(0,0,24,[[-59,0],[-38,2.7,zt],[-36,3.45,pt],[-26,4.1,za,2],[-25,5,pa],[-10,5.49,za,3],[-7.4,7.3,pa],[-3.05,8.42,za],[-2.86,9.03,pt],[-1.53,9.54,zt],[-1.37,9.66,Zi],[-.65,9.91,pa],[-.14,10,pt]]);for(let a of Ti){t(a*12.8,0,8,[[-37,0],[-17,1.6,zt],[-16,2.2,pt],[-3,1.83,za,3],[-2,2.36,pa],[-1.75,2.4,Zi],[1.3,1.72,zt],[9,1.64,za,2],[10,1.96,pt],[15,1.36,za],[15.25,1.66,zt],[22,.39,zt],[22.62,.64,pt],[32,0,Zi]]);for(let r of Ti)t(a*11.66,2.3*r,6,[[-23,0],[-6,.81,zt],[4,.67,za,3],[4.32,.91,pt],[9.4,.29,pa],[12.64,0,pt]]),e(zt,9,o=>{let l=a*(4.62+7.81*o*o),s=-29+25*o;return[[l,s,r*1.77],[l,s,r*2.64],[l+a*1.55,s-1,r*1.94]]}),e(r<0?pt:pa,12,o=>{let l=a*12.8*(1-o*o),s=6.4+(14.14+r*1.25)*o;return[[l,s,-.68],[l,s,.68],[l+a*.9*(1-o),s+o*1.63,0]]})}i(pt,0,20.9,1,2,.14,48),i(Zi,0,20.9,1,1.12,.052,72,.68),i(zt,0,20.9,1,.36,.09,28)}var L1=`
  uniform vec4 uTrack;
  uniform vec2 uSignal;
  uniform vec3 uRunner;
  varying vec4 vSurface;
  varying vec3 vWorld;
  varying float vFire;
`,rx=`
  ${L1}
  attribute vec4 station;
  attribute vec4 surface;

  mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }

  void main() {
    float d = station.y, t = uTrack.z;
    vec3 p = position;
    float y = 0.;
    vFire = 0.;
    #ifdef TOWER
      p.z *= station.z;
      p.y *= 1. + station.w * (.56*smoothstep(.25,4.,p.y) + .28*smoothstep(4.,14.,-p.y));
      // Release the cap as a whole once the end is safely behind the
      // runner. Each pier pitches independently away from the other lane.
      float age = max(0.,uTrack.y-d-1.3*station.z);
      float slide = smoothstep(0.,14.,age);
      float angle = (.32+.36*station.w)*slide*uSignal.y;
      p.xy = turn(angle)*p.xy;
      p.yz = turn(angle*station.w)*p.yz;
      p.x -= 11.*slide*uSignal.y;
      y -= 53.*slide*slide;
    #endif
    #ifdef ARCH
      p.xy = turn(t*station.z+station.w)*p.xy;
      y = 1.5;
    #endif
    #ifdef PORTAL
      p *= station.w;
      p.xz = turn(1.11*station.z)*p.xz;
      y = 2.08;
      if (station.w > .99 && abs(uSignal.x-d)<.1) {
        vFire = .56+.44*smoothstep(-7.,-.4,uTrack.x-d);
      }
    #endif
    vWorld = p+vec3(station.x,y,194.-d);
    vSurface = surface;
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,ox=`
  ${L1}
  uniform samplerCube uSky;
  const vec3 silver = vec3(.6,.76,1.);
  const vec3 pearl = vec3(1.,.92,.74);
  const vec3 gold = vec3(1.,.44,.09);
  const vec3 ruby = vec3(1.,.025,.086);

  float tip(vec2 p) {
    p = vec2(abs(p.x)+.41,max(0.,p.y));
    return length(p)-1.41;
  }

  #ifdef PORTAL
  // Deep red glass catches the sky. A second layer of tracery behind
  // the face slides with the eye and opens as the knight approaches.
  vec3 windowLight(vec2 uv,vec3 reflection) {
    vec2 p = uv*vec2(1.,2.69);
    float edge = max(abs(p.x),pow(max(abs(p.y)-1.7,0.)/.99,2.)+abs(p.x))-1.;
    if (edge>0.) discard;
    vec2 q = p-vec2(.18*reflection.z,.4*reflection.y);
    float radius = length(q), a = atan(q.y,q.x);
    vec2 petal = radius*vec2(cos(mod(a+.314159,.628318)-.314159),sin(mod(a+.314159,.628318)-.314159));
    float rose = length((petal-vec2(.59,0.))*vec2(1.,1.97))-.31;
    float ring = abs(radius-.96);
    float cusp = abs(tip(vec2((abs(p.x)-.48)*2.73,(abs(p.y)-1.49)*3.06)));
    float leading = min(min(abs(rose),ring),abs(radius-.21));
    leading = min(leading,max(cusp,1.01-radius));
    float width = clamp(.64*fwidth(radius),.005,.13);
    float stroke = 1.-smoothstep(.006,.012+width,leading);
    float bloom = exp(-leading*12.)+exp(11.*edge);
    float glint = exp(-abs(q.x-.34*q.y+.45*reflection.x)*6.);
    vec3 sky = textureCube(uSky,reflection).rgb;
    vec3 c = sky*.69+silver*(.026+.13*glint);
    c += ruby*(.042+.18*bloom+.07*glint+.12*exp(-ring*6.));
    c += (.36+.44*glint)*stroke*mix(ruby,pearl,.48);
    c += vFire*(ruby*(.69+.84*bloom)+pearl*(.91*stroke+2.1*exp(-5.6*radius)));
    return c;
  }
  #endif

  void main() {
    vec3 delta = cameraPosition-vWorld;
    float distanceToEye = length(delta);
    vec3 eye = delta/max(.001,distanceToEye);
    vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    vec3 reflection = reflect(-eye,n);
    float kind = vSurface.z;
    vec2 uv = vSurface.xy*vec2(1.,vSurface.w);
    float pixel = clamp(.48*(fwidth(uv.x)+3.*fwidth(uv.y)),.018,.76);
    float shine = pow(max(0.,dot(reflection,normalize(vec3(-.38,.34,-1.)))),25.);
    float key = max(0.,dot(n,normalize(vec3(-.21,.6,-1.))));
    float edge = pow(clamp(1.-abs(dot(n,eye)),0.,1.),3.);
    vec3 c = silver*(.009+.03*key+.009*max(0.,n.y)+.07*key*edge);
    float rim = smoothstep(.9-pixel,1.,abs(uv.x))/(1.+5.*pixel);
    if (kind < .5) {
      c += silver*(.045*rim+.019*edge);
    } else if (kind < 1.5 || (kind>2.5 && kind<3.5)) {
      vec3 alloy = kind<1.5 ? gold : silver;
      c += alloy*(.052+.08*key+.14*edge+.14*rim+.48*key*edge)+pearl*shine;
    } else if (kind < 2.5) {
      vec2 p = vec2(uv.x*1.16,(fract(uv.y)-.61)*4.03);
      float arch = max(tip(p),-2.25-p.y);
      float pair = max(tip(vec2((abs(p.x)-.46)*2.57,(p.y+.4)*2.28)),-2.11-p.y);
      float oculus = length(p-vec2(0.,.68))-.29;
      float pane = 1.-smoothstep(-pixel,pixel,min(pair,oculus));
      float carve = 1.-smoothstep(0.,.076+pixel,abs(arch));
      float flame = .59+.16*sin(vWorld.y*3.63)+.13*cos(vWorld.z*3.8)+.12*key;
      #ifdef PORTAL
        c += ruby*pane*flame+silver*.14*carve;
      #else
        c += mix(gold,pearl,.39*pane)*pane*flame*(.66+.34*key)+gold*.22*carve;
      #endif
    } else if (kind < 4.5) {
      c += mix(gold,pearl,.61)*(.71+.82*key+1.12*edge);
    } else if (kind < 5.5) {
      c += ruby*(.57+.94*key+.88*edge+1.8*vFire)+pearl*(.13*rim+.44*shine+.39*vFire);
    }
    #ifdef PORTAL
      if (kind > 5.5) c = windowLight(vec2(uv.x,2.*uv.y-1.),reflection);
      c += ruby*(.024+vFire*.24)*(.31+.69*edge);
    #endif
    #ifdef ARCH
      c += ruby*(.022+.19*max(0.,n.y)*edge);
    #endif
    // Clear a narrow sightline on side orbits. The underside reflection
    // keeps its architecture intact and never hides a warning.
    if (cameraPosition.y>0.) {
      vec3 axis = cameraPosition-uRunner;
      float k = clamp(dot(axis,delta)/max(.01,dot(axis,axis)),0.,1.);
      if (length(delta-k*axis)<1.1) discard;
    }
    float mist = smoothstep(14.,95.,distanceToEye);
    c = mix(c,silver*.048,mist*.89);
    c *= uTrack.w;
    gl_FragColor = vec4(c,1.);
    ${ge}
  }`;function lx(t,e){let i=new Yt;i.name="Morrow | Pursuit",i.visible=!1,t.add(i);let a={uTrack:{value:new Bt},uSignal:{value:new Sa},uRunner:{value:new me},uSky:{value:e}};function r(u,d,p,f){let h=new Le({vertexShader:rx,fragmentShader:ox,uniforms:a,defines:{[d]:1},side:$e}),m=new Ae(Q3(p,f),h);return m.name=u,m.frustumCulled=!1,i.add(m),m}let o=r("Hanging towers","TOWER",ex,[-6,15,1.5,-.3,-6,21,1.5,.4,-6,34.5,1.75,-.5,-6,41.5,1.75,.67,-6,48.5,1.75,.03,-6,65.5,1.75,.34,-6,72.5,1.75,-.57]),l=r("Turning vault","ARCH",tx,[6,13,.18,.14,6,22,.21,.49,6,35,.24,.91,6,44,-.27,.44,6,59,-.24,.18,6,75,-.2,.53]),s=[];for(let[u,d]of[[18,0],[29,1],[39,0],[52,-1],[67,1]])for(let p of Ti)s.push(6+3.25*p,u,p,d===p?1:.72);let n=r("Suspended glass","PORTAL",ax,s);r("Suspended crossing","DAIS",ix,[0,99,0,0]);let c=(u,d)=>{if(i.visible=u?.tier==="hard"&&u.reveal>0&&u.launch<.38&&!u.drop,!i.visible)return;let{d:p,front:f,clock:h,reveal:m,player:v}=u;o.visible=p<92,l.visible=n.visible=p<95,a.uTrack.value.set(p,f,d?0:h,m),a.uSignal.value.set(u.cut?.at??-1,+!d),a.uRunner.value.set(v.x,v.y+1,v.z)};return c.dispose=()=>{i.removeFromParent();for(let u of i.children)u.geometry?.dispose?.(),u.material?.dispose?.()},c}function sx(){let t=vt(71809),e=[],i=[],a=[];function r(s,n,c,u,d,p,f){e.push(s,n,c),i.push(u,d,p,f)}function o(s,n,c,u,d){for(let p=0;p<=d;p++){let f=e.length/3;for(let h of[-1,1])r(h,0,0,c+u*p/d,s,n,0);p&&a.push(f-2,f-1,f,f,f-1,f+1)}}o(1,0,0,Math.PI*2,144);for(let s of[-1,1]){o(s,1,-1.3,2.73,88),o(s,2,-1.48,2.41,76);for(let n=0;n<88;n++){let c=n<23,u=c?(n-11)*.115:t()*2.8-1.4,d=t(),p=c?(n%4===3?1.6:.63)+.27*d:.025+.22*d**3,f=c?.085+.084*d:p*.21,h=e.length/3,m=(v,g,x)=>r(v,g,x,u,s,c?3:4,d);m(-p*.79,0,0),m(p*1.21,0,0),m(-p*.43,f,0),m(-p*.33,0,f*.82),m(-p*.32,-f,0),m(-p*.38,0,-f*.82);for(let v=0;v<4;v++){let g=h+2+v,x=h+2+(v+1)%4;a.push(h,g,x,h+1,x,g)}}}let l=new Ot;return l.setAttribute("position",new ye(e,3)),l.setAttribute("orbit",new ye(i,4)),l.setIndex(a),l}var nx=`
  uniform vec3 uRunner;
  uniform float uFlight;
  attribute vec4 orbit;
  varying vec3 vWorld;
  varying vec4 vLight;
  mat2 spin(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    float t=uFlight, a=orbit.x, side=orbit.y, kind=orbit.z, seed=orbit.w;
    vec3 p=position;
    float fade;
    if (kind<.5) {
      float r=.81+38.*t+p.x*(.66+2.*t);
      p=vec3(r*cos(a),.09+3.*t*t,r*sin(a));
      fade=smoothstep(0.,.018,t)*(1.-smoothstep(.07,.31,t));
    } else {
      float age=t-.064*(a+1.48);
      float rise=smoothstep(0.,.155,age);
      float release=max(0.,age-.26-.15*seed);
      float split=release*release;
      float radius=2.85+2.32*rise+2.25*t;
      fade=rise*(1.-smoothstep(.42,.85,age))*(1.-smoothstep(.72,.98,t));
      if (kind<2.5) {
        float inner=step(1.5,kind);
        p.x=radius-.68*inner+p.x*(.54-.31*inner)+split*18.;
        p.z=.38*inner;
        a+=inner*(t*.44-.28);
        fade*=1.-smoothstep(.26,.56,age);
      } else {
        float spark=step(3.5,kind);
        p.x*=rise;
        p.yz=spin(18.*t+seed*45.)*p.yz;
        p.xy=spin(.34+release*(seed-.5)*10.)*p.xy;
        p.xz=spin(.32*sin(23.*seed)+release*7.)*p.xz;
        p.x+=radius+(1.-spark)*.66+spark*(seed*4.4-2.)+split*(5.+24.*seed);
        p.z+=spark*(sin(611.*seed)*2.8)+release*(seed-.34)*13.;
        a+=release*(seed-.5)*1.3;
      }
      p.xy=spin(a-.11+.29*t)*p.xy;
      p.x*=side;
      p.y-=split*21.;
      p.yz=spin(.28-1.19*smoothstep(.16,.9,t))*p.yz;
      p+=uRunner+vec3(0.,.9-2.8*t*t,-5.+t);
    }
    vLight=vec4(position.x,kind,seed,fade);
    vWorld=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,cx=`
  varying vec3 vWorld;
  varying vec4 vLight;
  void main() {
    float x=abs(vLight.x), kind=vLight.y, seed=vLight.z, alpha=vLight.w;
    vec3 pearl=vec3(1.,.92,.76), gold=vec3(1.,.49,.12), ice=vec3(.36,.72,1.);
    vec3 c;
    if (kind<2.5) {
      float aa=clamp(fwidth(x),.018,.55);
      float wire=1.-smoothstep(.042,.042+aa,x);
      float trace=1.-smoothstep(.017,.017+aa,abs(x-.34));
      float halo=exp(-5.*x);
      c=pearl*(wire*4.+trace)+mix(gold,ice,step(1.5,kind))*(halo*1.3+.18);
      alpha*=min(1.,wire+trace*.48+.8*halo);
    } else {
      vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
      vec3 ray=reflect(normalize(vWorld-cameraPosition),n);
      float shine=pow(abs(ray.y),9.);
      float glint=pow(max(0.,dot(ray,normalize(vec3(-.1,.34,-1.)))),14.);
      float streak=exp(-42.*abs(ray.y-ray.x*.12));
      c=ice*(.044+.67*shine)+gold*(.16+1.5*streak)+pearl*glint*4.;
      c+=step(3.5,kind)*mix(ice,pearl,seed)*1.68;
    }
    gl_FragColor=vec4(c,alpha);
    ${ge}
  }`;function ux(t){let e={value:new me},i={value:0},a=new Ae(sx(),new Le({uniforms:{uRunner:e,uFlight:i},vertexShader:nx,fragmentShader:cx,side:$e,transparent:!0,depthWrite:!1,forceSinglePass:!0}));a.name="Morrow | Takeoff",a.frustumCulled=a.visible=!1,t.add(a);let r=(o,l)=>{if(!o||o.stage!=="launch"||l){a.visible=!1;return}let{x:s,y:n,z:c}=o.player;a.visible||a.position.set(s,0,194-o.takeoff),a.visible=!0,i.value=o.launch,e.value.set(s,n,c).sub(a.position)};return r.dispose=()=>{a.removeFromParent(),a.geometry.dispose(),a.material.dispose()},r}function dx(){let t=vt(83041),e=[],i=[],a=[],r=29,o=Array.from({length:r},(c,u)=>(u+t()*.67)*2*Math.PI/r);function l(c,u,d){let p=t(),f=(c[0]+u[0]+d[0])/3,h=(c[1]+u[1]+d[1])/3;for(let m of[c,u,d])e.push(...m,0),i.push(f,h,p);a.push(1,0,0,0,1,0,0,0,1)}let s;for(let c of[.06,.22,.52,.95,1.65,2.6]){let u=o.map(d=>{let p=c*(.81+.38*t()),f=d+.058*(t()-.5);return[p*Math.cos(f),p*Math.sin(f)]});if(s)for(let d=0;d<r;d++){let p=(d+1)%r;l(s[d],u[d],u[p]),l(s[d],u[p],s[p])}s=u}let n=new Ot;return n.setAttribute("position",new ye(e,3)),n.setAttribute("center",new ye(i,3)),n.setAttribute("bary",new ye(a,3)),n}var px=`
  attribute vec3 center;
  attribute vec3 bary;
  varying vec3 vEdge;
  varying vec3 vPoint;
  varying vec2 vAge;
  uniform float uAge;
  mat2 turn(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
  void main(){
    float seed=center.z;
    float age=clamp((uAge-.16*length(center.xy)-.14*seed)*.96,0.,1.);
    vec3 p=position-vec3(center.xy,0.);
    p.yz=turn(age*(seed-.52)*8.)*p.yz;
    p.xz=turn(age*6.*sin(seed*35.))*p.xz;
    p*=1.-smoothstep(.32,1.,age);
    p.xy+=center.xy+normalize(center.xy)*age*age*(.8+.62*seed);
    p.z+=age*(seed+.22)*.56;
    vEdge=bary;
    vAge=vec2(age,seed);
    vPoint=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,fx=`
  varying vec3 vEdge;
  varying vec3 vPoint;
  varying vec2 vAge;
  uniform float uAge;
  void main(){
    vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 ray=reflect(normalize(vPoint-cameraPosition),n);
    float edge=min(vEdge.x,min(vEdge.y,vEdge.z));
    float wire=1.-smoothstep(.0,fwidth(edge)*1.07+.001,edge);
    float glint=pow(max(0.,dot(ray,normalize(vec3(-.12,.21,1.)))),24.);
    float fade=smoothstep(.02,.18,uAge)*(1.-smoothstep(.58,.91,vAge.x));
    vec3 silver=vec3(.42,.69,1.);
    vec3 c=silver*(.005+.035*vAge.y+glint*.24);
    c+=mix(silver,vec3(1.,.66,.31),step(.72,vAge.y))*wire*(.22+vAge.y+.34*glint);
    gl_FragColor=vec4(c,fade);
    ${ge}
  }`;function hx(t){let e={value:0},i=new Ae(dx(),new Le({vertexShader:px,fragmentShader:fx,uniforms:{uAge:e},side:$e,transparent:!0,depthWrite:!1}));i.material.forceSinglePass=!0,i.frustumCulled=!1,i.position.set(0,3.6,131),i.scale.setScalar(19),i.visible=!1,t.add(i);let a=(r,o)=>{i.visible=!o&&r?.shattered>0&&r.shattered<1.68,i.visible&&(i.position.z=194-(r.tier==="hard"?-12:63),e.value=r.shattered)};return a.dispose=()=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()},a}var Ql=40,A1=100,Ao=8*Ql,Al=3*A1,gr=[-1,1],ii=0,ua=1,li=2,Ma=3,bc=4,yl=5;function mx(t,e){let i=[],a=[],r=[];function o(c,u,d,p,f,h=1){let m=i.length/3;c===li&&(h+=m*.618033%.99),i.push(...u,...d,...p),a.push(-1,0,c,h,1,0,c,h,f?1:0,1,c,h),r.push(m,m+1,m+2),f&&(i.push(...f),a.push(-1,1,c,h),r.push(m,m+2,m+3))}function l(c,u,d,p){let f=(h,[m,v])=>{let g=(h+.5)*Math.PI*2/d;return[c+Math.cos(g)*v,m,u+Math.sin(g)*v]};for(let h=0;h<d;h++)for(let m=1;m<p.length;m++){let v=p[m],g=p[m-1],x=f(h,g),w=f(h+1,g),y=f(h+1,v),k=f(h,v);v[1]?g[1]?o(v[2],x,w,y,k,v[3]):o(v[2],y,k,x):o(v[2],x,w,y)}}function s(c,u,d=ii){let p=u(0);for(let f=1;f<=c;f++){let h=u(f/c);for(let m=0;m<h.length;m++){let v=(m+1)%h.length;o(d,p[m],h[m],h[v],p[v])}p=h}}t({shaft:l,rib:s,face:o});let n=new _t;return n.setAttribute("position",new ye(i,3)),n.setAttribute("surface",new ye(a,4)),n.setAttribute("path",new ot(new Float32Array(e),4)),n.instanceCount=e.length/4,n.setIndex(r),n}function vx({shaft:t,rib:e}){t(0,0,8,[[-66,0],[-47,2.1,Ma],[-44,2.5,ua],[-27,3.1,li,3],[-26,3.6,ii],[-25.6,3.6,ua],[-24,2.9,ii],[-7,2.8,li,2],[-6.5,3.4,ua],[-5.4,2.4,ii],[4,2.1,li],[4.4,2.5,ua],[15,.68,Ma],[15.5,.91,bc],[26,0,Ma]]);for(let i of gr){for(let a of gr)t(i*1.95,a*1.95,4,[[-27,.61],[-6,.57,ii],[-5,.83,ua],[1,.46,li],[10,0,Ma]]);for(let a of[!1,!0])e(a?6:10,r=>{let o=i*(1+(Ql*.5-1)*r*r),l=-26+(a?22:28)*r,s=a?.24:1.32;return[[-s,l,o],[s,l,o],[0,l+s*1.9,o-i*s*(1-r)]]},a?ua:ii);t(0,11*i,4,[[-9,0],[-6,.38,ua],[.6,.28,ii],[5,0,Ma]])}for(let i of gr)e(6,a=>{let r=1+a*14,o=-3-25*a*a;return[[r,o,i*1.5-.55],[r,o,i*1.5+.55],[r+1,o+1.1,i*1.5]]});t(15,0,5,[[-55,0],[-29,2.8,Ma],[-26,2.8,ua],[-12,1.4,li,2],[-1,0,Ma]])}function gx({shaft:t}){t(0,0,6,[[-46,0],[-28,3.2,Ma],[-23,3.7,ua],[1,3,li,4],[2,3.5,ii],[3,2.4,ua],[14,.6,Ma],[21,0,bc]]),t(-2.4,2.4,4,[[-26,1.35],[-7,1,li,3],[7,0,Ma]])}function xx({shaft:t,rib:e}){for(let i of gr){t(33*i,0,8,[[-72,0],[-39,4.8,Ma],[-38,5.4,ua],[-35,4.6,ii],[17,4.1,li,5],[18,5,ua],[35,2.5,li,2],[61,0,Ma]]);for(let a of gr){for(let r of[!1,!0])e(16,o=>{let l=i*33*(1-o*o),s=a*((r?46:37)*o-2),n=r?1.9:.4;return[[l,s,-n],[l,s,n],[l+i*n*(1-o),s+a*n*1.65,0]]},r?ii:bc);for(let r of[14,19,24,29]){let o=Math.sqrt(1-r/33)*37-3;t(i*r,0,4,[[a*o,.42],[a*(o+8),.52,ua],[a*(o+16),0,Ma]])}}}for(let i of gr)for(let a of[4.8,4,3,1.6])e(28,r=>{let o=r*Math.PI*2,l=Math.cos(o),s=Math.sin(o),n=a===4?3+1.5*Math.cos(7*o):a===3?3-1.5*Math.cos(7*o):a;return[[l*n,s*n+39*i,-.13],[l*n,s*n+39*i,.13],[l*(n+.2),s*(n+.2)+39*i,0]]},ua)}function yx({face:t}){let e=[-.55,-.5,0],i=[.27,-1,.15],a=[.26,1,0],r=[0,.4,.39];t(yl,e,i,a),t(yl,e,a,r),t(yl,e,r,i),t(yl,i,r,a)}var wx=`
  uniform vec3 uTravel;
  uniform vec2 uRoll;
  uniform float uRetreat;
  uniform float uTime;
  attribute vec4 path;
  attribute vec4 surface;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying float vSeed;

  void main() {
    vec3 center = path.xyz;
    vec3 p = position * abs(path.w);
    if (path.x < 0.) p.x *= -1.;
    p.y *= sign(path.w);
    vSeed = fract(dot(path.xyz, vec3(.541,.383,.213)));
    #ifdef PORTAL
      center.z += uTravel.y*.91;
      center.y += 5.*sin(.016*uTravel.z);
    #else
      center.z -= uTravel.y;
      center.y += uTravel.z;
      #ifdef DEBRIS
        float a = vSeed*61. + uTime*(.12+.32*vSeed);
        p.xy = mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        center.x += sin(a*.71)*1.5;
        center.y += uTime*(.26+.5*vSeed);
      #endif
      // Wrap entire buildings behind the far fog. This also handles negative
      // travel while the arena climbs, and sudden jumps from phase selection.
      const vec2 span = vec2(${Al}.0,${Ao}.0);
      center.yz = mod(center.yz+span*.5,span)-span*.5;
      float extent = max(abs(center.y)/span.x,abs(center.z)/span.y);
      p *= 1.-smoothstep(.42,.5,extent);
      center.z += uTravel.y;
    #endif
    // Clear the near arches first, then pull the high city into depth.
    // Each bay leaves as a rigid assembly. The axial rose travels along Z.
    #ifdef PORTAL
      center.z *= 1.+uRetreat;
    #else
      center.x += sign(center.x)*uRetreat*(29.+.44*abs(center.x));
    #endif
    p += center;
    vec2 axis = vec2(uTravel.x,0.);
    p.xy = axis + mat2(uRoll.x,uRoll.y,-uRoll.y,uRoll.x)*(p.xy-axis);
    vPoint = p;
    vSurface = surface;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,bx=`
  uniform float uLight;
  uniform float uPhase;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying float vSeed;

  // Intersect two circular arches. The same curve is used for the recess
  // and the smaller twin lights, with a circular opening in the spandrel.
  float cusp(vec2 p) {
    p = abs(vec2(p.x, max(0.,p.y)));
    return length(p + vec2(.58,0.)) - 1.58;
  }

  void main() {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 view = cameraPosition - vPoint;
    float depth = length(view);
    vec3 eye = view/depth;
    vec3 sun = normalize(vec3(.19,.41,-1.));
    float key = max(0., dot(n,sun));
    float rim = pow(max(0.,1.-abs(dot(n,eye))),3.);
    float catchLight = pow(max(0.,dot(reflect(-eye,n),sun)),24.);
    float dusk = clamp(1.-abs(1.-uPhase),0.,1.);
    vec3 silver = mix(vec3(.44,.68,1.),vec3(.88,.23,.16),dusk*.76);
    vec3 amber = vec3(1.,.52,.19);
    #ifdef DEBRIS
      vec3 color = mix(silver,amber,step(.83,vSeed))*(.024+.32*key*key+1.4*catchLight);
    #else
      float kind = vSurface.z;
      float trim = step(.5,kind)*(1.-step(1.5,kind));
      float roof = step(2.5,kind)*(1.-step(3.5,kind));
      float trimLight = step(3.5,kind);
      float light = .003+.014*key+.008*max(n.y,0.);
      vec3 color = silver*light;
      vec3 metal = mix(silver,amber,.68*trim);
      float polish = .12+.61*trim+.35*roof+.88*trimLight;
      color += metal*(.03*trim+.1*trimLight+polish*(rim*(.02+.21*key)+catchLight*.74));
      // Grooves and ribs are analytical. Compute the footprint outside the
      // material branch so it remains valid at primitive boundaries.
      vec2 uv = vSurface.xy*vec2(1.,floor(vSurface.w+.0001));
      vec2 pixel = fwidth(uv);
      float stroke = clamp(max(pixel.x,pixel.y*5.),.018,.7);
      float ridge = 1.-smoothstep(.0,.07+stroke,1.-abs(uv.x));
      color += metal*ridge*(.009+.036*key+.057*roof)/(1.+stroke*6.);
      if (kind > 1.5 && kind < 2.5) {
        vec2 p = vec2(uv.x*1.21,(fract(uv.y)-.62)*4.35);
        float cavity = max(cusp(p),-p.y-2.29);
        float arch = cusp(vec2((abs(p.x)-.46)*2.58,(p.y+.36)*2.35));
        float circle = length(vec2(p.x,p.y-.66))-.28;
        float tracery = max(min(arch,circle),-p.y-2.13);
        float cut = 1.-smoothstep(-stroke,stroke,cavity);
        float edge = 1.-smoothstep(0.,stroke+.11,abs(cavity));
        float lamp = 1.-smoothstep(-stroke,stroke,tracery);
        float seed = fract(vSeed*31.7+vSurface.w+floor(uv.y)*.613);
        vec3 pane = mix(silver,amber,step(.81,seed));
        float lit = .014 + .13*step(.62,seed)+.34*step(.93,seed);
        color = mix(color,color*.12+pane*lamp*lit,cut);
        color += silver*edge*(.022+.074*key)/(1.+stroke*5.);
      }
      float mist = .76*smoothstep(25.,122.,depth);
      float horizon = 1.-smoothstep(.03,.69,abs(eye.y));
      color = mix(color,silver*(.016+.061*horizon),mist);
    #endif
    color *= uLight*(1.-smoothstep(129.,174.,depth));
    gl_FragColor = vec4(color,1.);
    ${ge}
  }`;function kx(t,e){let i=new Yt;i.name="Morrow | Vault",i.visible=!1;let a={uTravel:{value:new me},uRoll:{value:new Sa(1,0)},uTime:{value:0},uPhase:{value:0},uLight:{value:0},uRetreat:{value:0}},r=vt(729703),o=[],l=[],s=[];for(let c of gr){for(let u of[-1,0,1])for(let d=0;d<Ao/Ql;d++)o.push(24*c,u*A1-2,d*Ql+7,1);for(let u=0;u<96;u++){let d=36+r()**1.55*72,p=(.55+r()*1.2)*(r()<.32?-1:1);l.push(d*c,r()*Al,r()*Ao,p)}for(let u=0;u<232;u++)s.push(c*(23+r()*16),r()*Al,r()*Ao,.04+r()**5*.85)}function n(c,u,d,p={}){let f=e?.(a,p,Al,Ao)??new Le({vertexShader:wx,fragmentShader:bx,uniforms:a,defines:p,side:$e}),h=new Ae(mx(u,d),f);h.name=c,h.frustumCulled=!1,i.add(h)}return n("Flying buttresses",vx,o),n("Suspended city",gx,l),n("Axial rose",xx,[0,0,-82,1,0,0,93,1],{PORTAL:1}),n("Falling stone",yx,s,{DEBRIS:1}),t.add(i),{root:i,update({x:c=0,z:u=0,drop:d=0,twist:p=0,light:f=1,phase:h=0,time:m=0,reduced:v=!1,retreat:g=0}){i.visible=f>0,a.uLight.value=f,a.uRetreat.value=v?0:g,a.uPhase.value=h,a.uTime.value=v?0:m,a.uTravel.value.set(Math.max(-1,Math.min(1,c)),u,d),a.uRoll.value.set(Math.cos(p),Math.sin(p))},dispose(){i.removeFromParent();for(let c of i.children)c.geometry.dispose(),c.material.dispose()}}}function zx(){let t=vt(36151),e=[],i=[],a=[],r=[],o=[[1,0],[0,1],[0,0]];function l(n,c,u,d,p){let f=Math.PI*2/n;for(let h=0;h<n;++h){let m=function(y,k,b){let M=(y[0]+k[0]+b[0])/3,P=(y[1]+k[1]+b[1])/3,z=t();[y,k,b].forEach(([S,L],C)=>{e.push(S,L,0),i.push(M,P,z,c),a.push(S*x-L*g,S*g+L*x),r.push(...o[C])})},v=f*h,g=Math.cos(v),x=Math.sin(v),w;for(let y=0;y<u.length;y++){let k=[];for(let b=0;b<=d;b++){let M=b>0&&b<d,P=M?(t()-.5)*.72:0,z=v+(f-p)*((b+P)/d-.5),S=u[y]+(M&&y&&y+1<u.length?(t()-.5)*.073:0);if(k.push([S*Math.cos(z),S*Math.sin(z)]),!b||!w)continue;let[L,C]=[w[b-1],w[b]],[A,R]=[k[b-1],k[b]];t()<.5?(u[y-1]&&m(L,C,R),m(L,R,A)):(u[y-1]&&m(L,C,A),m(C,R,A))}w=k}}}l(12,0,[0,.195,.32,.49,.7,.86,1.015],5,0),l(24,1,[1.044,1.128,1.215],4,.016),l(24,2,[1.247,1.392,1.64],3,.008);let s=new Ot;return s.setAttribute("position",new ye(e,3)),s.setAttribute("cut",new ye(i,4)),s.setAttribute("petal",new ye(a,2)),s.setAttribute("edge",new ye(r,2)),s}var Mx=`
  uniform float uTime, uAge, uMotion;
  attribute vec4 cut;
  attribute vec2 petal, edge;
  varying vec2 vPetal;
  varying vec3 vEdge;
  varying vec4 vPane;
  mat2 rotate2(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }
  void main() {
    float seed = cut.z, band = cut.w, r = length(cut.xy);
    float t = max(0.,uAge-.084*r-.033*seed);
    float burst = t*uMotion;
    float spin = band < .5 ? .034 : band < 1.5 ? -.192 : .128;
    vec3 p = position - vec3(cut.xy,0.);
    p.xz = rotate2((seed-.47)*25.*burst)*p.xz;
    p.yz = rotate2(sin(seed*43.)*16.*burst)*p.yz;
    p.xy += cut.xy + (cut.xy/r)*burst*(.76+seed*3.2);
    p.z += band*.06 + burst*(2.*cos(seed*22.)-.42);
    p.xy = rotate2(uTime*spin + .15*burst)*p.xy;
    vPetal = petal;
    vEdge = vec3(edge,1.-edge.x-edge.y);
    float sheen = dot(p.xy,vec2(.51,.86)) + .13*seed;
    vPane = vec4(band,seed,sheen,t);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,Px=`
  uniform float uTime, uArmed, uMotion, uFade;
  varying vec2 vPetal;
  varying vec3 vEdge;
  varying vec4 vPane;

  // The derivatives keep the thin metal leading stable on approach.
  float line(float d, float width, float aa) {
    return 1.-smoothstep(width-aa,width+aa,abs(d));
  }

  void main() {
    float band = vPane.x, seed = vPane.y, t = vPane.w;
    vec2 p = vec2(abs(vPetal.x),vPetal.y);
    float r = length(p);
    float aa = max(.00015,.62*max(fwidth(p.x),fwidth(p.y)));
    vec3 borders = vEdge/max(fwidth(vEdge),vec3(.0001));
    float fracture = 1.-smoothstep(.15,1.04,min(min(borders.x,borders.y),borders.z));
    float glint = abs(vPane.z-.59*sin(.82*uTime));
    float bevel = exp(-13.*glint);
    float fire = uArmed*(.84+.16*cos(6.*uTime));
    vec3 ice = vec3(.21,.62,1.24);
    vec3 gilt = vec3(1.43,.71,.23);
    vec3 silver = vec3(.68,.88,1.);
    vec3 light = mix(ice,gilt,fire);
    vec3 col = vec3(.003,.009,.023)+ice*(.058*seed*seed+.11*bevel);
    float alpha = 1.;
    if (band < .5) {
      // A tall pointed arch encloses twin lancets and a trefoil. The
      // second contour forms a sloped metal bevel along the stonework.
      float arch = length(vec2(p.x+.34,p.y-.536))-.504;
      float pair = length(vec2(abs(p.x-.069)+.18,p.y-.488))-.237;
      vec2 bud = p-vec2(.035,.697);
      float trefoil = min(length(bud),length(p-vec2(.0,.755)))-.034;
      float lead = min(abs(arch),min(abs(pair),abs(trefoil)));
      float seam = abs(.25882*p.y-.96593*p.x);
      float tip = abs(p.x+.36*abs(.932-p.y)-.034);
      float trim = min(min(abs(r-.983),seam),tip);
      float frost = exp(-abs(pair)*26.)+exp(-abs(trefoil)*35.);
      col += ice*(.089+.17*seed+.27*fire)*frost;
      col += light*(.14*exp(-lead*48.)+.19*exp(-trim*67.));
      col *= .13+.87*smoothstep(.003,.016,lead);
      col += silver*(.31+bevel)*line(lead,.0024,aa);
      col += gilt*(.26+bevel)*line(arch+.021,.0021,aa);
      col += light*(.92+2.3*bevel)*line(trim,.0036,aa);
      col += light*(.33+fire)*line(r-.957,.002,aa);
      float lamp = length(p-vec2(.0,.718));
      col += silver*exp(-lamp*67.)*(2.+5.*fire);
      // Eclipse at the keystone, with a thin ring of light aimed inward.
      float cusp = length(vec2(p.x+.133,p.y-.212))-.18;
      col += gilt*line(cusp,.0035,aa)*(1.-smoothstep(.29,.35,r));
      float halo = abs(r-.221);
      col += light*exp(-halo*18.)*(.34+fire);
      col += silver*line(halo,.006,aa)*(1.2+fire);
      col *= .045+.955*smoothstep(.166,.213,r);
      col += light*(.92+1.8*fire)*exp(-abs(r-.178)*115.);
      col += silver*line(r-.181,.0019,aa)*(1.+fire);
    } else if (band < 1.5) {
      float jewel = p.x+abs(p.y-1.13)*.78;
      float rail = abs(r-1.13);
      float groove = min(abs(jewel-.054),abs(rail-.073));
      float key = abs(fract(p.x*34.+.5)-.5)/34.;
      col += gilt*(.36+.85*bevel)*line(groove,.0034,aa);
      col += light*line(key,.002,aa)*smoothstep(.063,.084,p.x)*line(rail,.041,aa);
      col += light*exp(-jewel*47.)*(1.3+4.*fire);
      col += silver*line(jewel,.012,aa)*2.;
    } else {
      float spire = p.x+.16*abs(p.y-1.294)-.052;
      float barb = abs(p.x-.088)+.25*abs(p.y-1.27)-.03;
      float point = min(spire,barb);
      alpha = 1.-smoothstep(0.,.026+aa,point);
      if (alpha<.008) discard;
      col += light*line(point,.003,aa)*1.1;
      col += gilt*line(p.x,.002,aa)*1.7;
      col += light*exp(-abs(point)*74.)*.23;
    }
    float spark = exp(-8.*t)*step(.0001,t)*(1.3+3.1*seed)*uMotion;
    col += light*fracture*(.03+.18*bevel+.12*fire+spark);
    col += silver*(spark*(.16+bevel)+.53*bevel*bevel*seed*seed);
    gl_FragColor = vec4(col,alpha*uFade);
    ${ge}
  }`;function Sx(t,e){let i={uTime:{value:0},uAge:{value:-1},uMotion:{value:1},uArmed:{value:0},uFade:{value:0}},a=e?.(i)??new Le({uniforms:i,vertexShader:Mx,fragmentShader:Px,side:$e,transparent:!0,depthWrite:!1});a.forceSinglePass=!0;let r=new Ae(zx(),a);r.name="Morrow descent mirror",r.rotation.x=-Math.PI/2,r.scale.setScalar(8.5),r.frustumCulled=!1,r.visible=!1,t.add(r);let o=0;function l(n,c,u,d,p,f){if(r.visible=c!=null&&c<45&&c>-12&&d<.75,!r.visible){o=0;return}if(d<0)o=c;else if(o>0){let g=Math.min(.16,o*.014);c+=o*(1-J.smoothstep(d,0,g)),d=Math.max(0,d-g*.82)}r.position.set(n.x,n.y-c,n.z-.45*c),i.uTime.value=f?0:p,i.uMotion.value=f?0:1,i.uArmed.value=u||d>=0?1:0,i.uAge.value=d;let h=1-J.smoothstep(c,35,45),m=J.smoothstep(c,-11,-2),v=1-J.smoothstep(d,.02,f?.17:.66);i.uFade.value=h*m*v}function s(){r.removeFromParent(),r.geometry.dispose(),a.dispose()}return{update:l,dispose:s}}function E0(t=!1){let e=[],i=[],a=[],r=vt(9921);function o(s,n,c,u,d){let p=(s[0]+n[0]+c[0])/3,f=(s[1]+n[1]+c[1])/3,h=r();for(let m of[s,n,c])e.push(m[0],m[1]-194,0),i.push(p,f,h),a.push(u,d)}if(t)for(let[s,n,c]of[[-73,0,0],[0,24,-1],[31,52,-1],[62,88,-1],[0,88,1],[88,128,0]]){let u;for(let d=s;d<=n;d++){let p=c?cc(d):0,f=c?bd(d):kd(d),h=c?c*Math.max(0,p-f):-f,m=c?c*(p+f):f,v=[],g=c?5:10;for(let x=0;x<=g;x++){let w=(x+(x&&x<g?.3*(r()-.5):0))/g;if(v.push([h+(m-h)*w,d]),!u||!x)continue;let y=[u[x-1],u[x],v[x],v[x-1]],k=[y.reduce((b,M)=>b+M[0]*.25,0),d-.7+.4*r()];for(let b=0;b<4;b++)o(y[b],y[(b+1)%4],k,s,n)}u=v}}else for(let[s,n]of ci){let c;for(let u=s;u<=n;u++){let d=[];for(let p=0;p<=5;p++){let f=Md(u),h=p===0||p===5||p===2||p===3,m=p<3?-1:1,v=[f,(f+lt.inner)*.5,lt.inner,lt.inner,(f+lt.inner)*.5,f][p],g=u===lt.from||u===lt.to||u===s||u===n;if(d.push([m*v+(h?0:(r()-.5)*.46),u+(g||h?0:(r()-.5)*.58)]),c&&p){let x=[c[p-1],c[p],d[p],d[p-1]],w=[x.reduce((y,k)=>y+k[0]*.25,0)+(r()-.5)*.18,u-.64+r()*.28];for(let y=0;y<4;y++)o(x[y],x[(y+1)%4],w,s,n)}}c=d}}let l=new Ot;return l.setAttribute("position",new ye(e,3)),l.setAttribute("pivot",new ye(i,3)),l.setAttribute("panel",new ye(a,2)),l}var R1=`
  uniform vec4 uHunt;
  uniform vec3 uBreach;
  uniform vec3 uRoad;
  uniform vec4 uSlash;
  uniform vec3 uRace;
  varying vec3 vPoint;
  varying vec4 vMirror;
  varying vec3 vInfo;
  varying vec2 vEdge;
  varying vec2 vRoad;
`,W0=`
  ${R1}
  attribute vec3 pivot;
  attribute vec2 panel;
  uniform mat4 textureMatrix;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    float seed = pivot.z;
    float d = position.y+194.;
    vRoad = vec2(position.x,d);
    float distanceLeft = panel.x-uRoad.x;
    float turn = smoothstep(9.,32.,distanceLeft)*(1.-uRace.z);
    if (uHunt.x>.5) turn=0.;
    float detach = clamp((uRoad.y-pivot.y+.7*seed)*.24,0.,2.);
    // The middle strip tears out before the split. Its two banks stay
    // coplanar, so the same mirror capture serves both possible routes.
    if (uHunt.x>.5 && pivot.y>89. && pivot.y<109.) {
      float outside = abs(pivot.x)-uHunt.y;
      float hole = 1.15-distance(pivot.xy,uBreach.xy);
      if (hole>0.) detach = max(detach,uBreach.z*(1.+hole+seed));
      detach = max(detach,clamp(outside*.56,0.,2.));
    }
    if (uHunt.x<.5 && pivot.y > ${lt.from}. && pivot.y < ${lt.to}. && abs(pivot.x) < ${lt.inner}) {
      float split = uRoad.x-73.-.27*(pivot.y-${lt.from}.)+seed;
      detach = max(detach,split*.27);
    }
    vec3 p = position;
    vec2 mid = vec2(pivot.x,pivot.y-194.);
    if ((uRoad.z < .01 && panel.x > 0.) || detach > 1.19 || pivot.y-uRoad.x > 61.) {
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    if (detach > 0.) {
      p.xy -= mid;
      p *= 1.-smoothstep(.1,1.14,detach);
      p.xz = rot(detach*(1.1+seed*9.))*p.xz;
      p.yz = rot(detach*(seed*6.-4.))*p.yz;
      p.xy += mid+vec2((seed-.5)*3.,seed-1.)*detach;
      p.z -= (9.+5.*seed)*detach*detach;
    }
    if (turn > 0.) {
      p.xz = rot(turn*1.43)*p.xz;
      p.z += turn*5.;
      p.x += turn*6.;
    }
    vInfo=vec3(turn,detach,seed);
    vEdge=vec2(d-panel.x,panel.y-d);
    vMirror=textureMatrix*vec4(p,1.);
    vPoint=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,B0=`
  ${R1}
  uniform sampler2D tDiffuse;
  uniform sampler2D uCracks;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  float crack(vec2 p,float size){
    return texture2D(uCracks,p/size+.5).r*(1.-smoothstep(.32,.49,length(p)/size));
  }
  float cut(vec2 p){
    float x = abs(p.x);
    float lit = 1.-smoothstep(.89,.96,x);
    float seam = crack(p,4.)*(1.-smoothstep(.23,2.,length(p)));
    float arc = length(vec2(p.x,p.y*.78));
    float mark = lit*(.064+.33*seam)+exp(-abs(x-.91)*59.)*.45+exp(-x*25.)*.8;
    return mark*(1.-smoothstep(.22,1.85,abs(p.y)))+exp(-abs(arc-.9)*52.)*.79;
  }
  void main() {
    vec3 cold = vec3(.39,.7,1.);
    vec3 warm = vec3(1.,.58,.21);
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 c;
    #ifdef STATIC_MIRROR
      c=textureCube(uSky,reflect(-eye,vec3(0.,1.,0.))).rgb;
    #else
      c=texture2DProj(tDiffuse,vMirror).rgb;
    #endif
    float dist = 194.-vPoint.z;
    float bend = smoothstep(.0,.24,vInfo.x+vInfo.y);
    vec3 mirror = cold*(.014+.1*pow(vInfo.z,6.)*smoothstep(.0,.14,vInfo.y));
    mirror += cold*.037*(.5+.5*sin(vRoad.x*.94+vRoad.y*.13));
    c = mix(c*(.88-.46*uRoad.z)+cold*.008, mirror,bend);
    c *= 1.-.63*exp(-dot(vPoint.xz-uPlayer.xz,vPoint.xz-uPlayer.xz)*3.);
    // Footfall fractures are stamped in world space by glassFootfalls.
    float edge=min(vEdge.x,vEdge.y);
    float join=exp(-edge*3.)*uRoad.z;
    c += warm*join*(.6+1.7*crack(vec2(vPoint.x,edge),7.));
    if (uHunt.x>.5) {
      float d = vRoad.y;
      float x = abs(vRoad.x);
      vec3 ruby = vec3(1.,.069,.027);
      float seam = smoothstep(-18.,-14.,uRoad.x)*(1.-smoothstep(0.,10.,d))*smoothstep(-18.,-10.,d);
      c += ruby*seam*(.42*exp(-x*3.)+1.9*exp(-x*47.)+crack(vRoad,7.)*.8);
      float side = sign(vRoad.x);
      vec3 path = side<0. ? warm : vec3(.64,.31,1.);
      float arrow = abs(d+2.35-1.37*abs(x-2.35));
      c += path*exp(-arrow*13.)*(1.-smoothstep(.62,.86,abs(x-2.35)))*3.;
      if (d>=0. && d<=88.) {
        float center = (2.35+3.65*smoothstep(0.,12.,d))*(1.-smoothstep(76.,88.,d));
        float rim = abs(abs(x-center)-(1.36+1.04*smoothstep(0.,12.,d)));
        float shiver = max(0.,sin(.83*d-uHunt.w*3.));
        c += path*(.17+shiver*.47)*exp(-rim*12.)*smoothstep(0.,6.,d)*(1.-smoothstep(78.,88.,d));
      }
      if (d>89. && d<109.) {
        vec2 q = vRoad-vec2(0.,99.);
        float r = length(q);
        float ray = abs(sin(12.*atan(q.x,q.y)));
        float petals = abs(r-6.-2.6*ray);
        c += warm*(.23*exp(-petals*19.)+.55*exp(-abs(r-9.45)*26.)+.18*exp(-abs(r-5.9)*21.));
        c += ruby*exp(-abs(x-uHunt.y)*7.)*1.7;
        c += warm*crack(vRoad-uBreach.xy,5.)*2.;
      }
      if (uSlash.y>0.) {
        vec2 q = vRoad-uSlash.xy;
        float radius = uSlash.z;
        float lane = abs(q.x)-radius;
        float distanceToCut = abs(q.y);
        float window = 1.-smoothstep(2.,3.5,distanceToCut);
        float spark = pow(1.-smoothstep(.0,.18,abs(lane)),3.);
        float glow = .16+.35*exp(-distanceToCut*.76);
        float beat = exp(-abs(distanceToCut-uHunt.z*2.45)*11.);
        c += ruby*window*(glow*(1.-smoothstep(-.02,.02,lane))+spark*2.1+beat*step(lane,0.)*1.56);
      }
    }
    if (uHunt.x<.5 && vRoad.y > ${lt.from-6}. && vRoad.y < ${lt.to+6}.) {
      float x = abs(vRoad.x);
      float ends = max(${lt.from}.-vRoad.y,vRoad.y-${lt.to}.);
      float seam = abs(max(ends,${lt.inner}-x));
      float rim = exp(-seam*7.)*(1.-smoothstep(1.1,1.55,x));
      float tear = crack(vec2(vRoad.x,mod(vRoad.y,5.)-2.5),6.);
      float trace = abs(x-2.2+.21*sin(vRoad.y*.8));
      float arrow = exp(-abs(vRoad.y-86.1+.96*abs(x-2.2))*14.);
      float tip = arrow*(1.-smoothstep(.47,.81,abs(x-2.2)));
      float glint = exp(-trace*3.)*exp(-abs(vRoad.y-uRoad.x-5.)*.75);
      c += smoothstep(71.,79.,uRoad.x)*mix(cold,warm,.71)*(tip*2.6+rim*(.32+1.6*tear)+.27*glint);
    }
    if (vRoad.y > ${Wa-3}.) {
      vec2 q = vRoad-vec2(0.,${Wa+4}.);
      float r = length(q);
      float ray = abs(cos(atan(q.y,q.x)*8.));
      float arc = abs(r-1.97-.15*ray);
      float ring = exp(-abs(r-2.38)*26.)+.86*exp(-arc*41.);
      float flare = smoothstep(105.,118.,uRoad.x);
      float star = pow(ray,37.)*exp(-abs(r-1.86)*2.7);
      float vein = crack(q,9.)*(.44+1.7*star);
      c += warm*flare*(ring+star+vein+.13*exp(-arc*3.));
    }
    float pulse = abs(dist-uRace.x);
    c += cold*(exp(-pulse*3.)*1.9+crack(vec2(vPoint.x,dist-44.),18.)*4.)*uRace.y;
    c += cold*(.016+.32*pow(vInfo.z,5.))*smoothstep(.0,.12,vInfo.y)*exp(-vInfo.y*3.);
    float red = 0.;
    if (uHunt.x<.5) {
      red = cut(vec2(vPoint.x-uSlash.x,dist-uSlash.y));
      red += cut(vec2(vPoint.x-uSlash.z,dist-uSlash.w));
    }
    float warning = exp(-abs(dist-uRoad.x)*.48);
    c += vec3(3.,.088,.028)*red*(.75+1.48*warning);
    gl_FragColor=vec4(c,1.);
    ${ge}
  }`;function _x(t,e,i,a,r){let o=new Yt;t.add(o);let l={value:0},s={uPlayer:i.uPlayer,uCracks:a.floor.material.uniforms.uCracks,uSky:{value:r},uBreach:{value:new me},uHunt:{value:new Bt},uRoad:{value:new me},uRace:{value:new me},uSlash:{value:new Bt}},n=c(o);function c(g){let x=new Ae(E0(),new Le({vertexShader:W0,fragmentShader:B0,uniforms:{...s,textureMatrix:{value:new St}},defines:{STATIC_MIRROR:1},side:$e}));return x.rotation.x=-Math.PI/2,x.position.y=Ke,g.add(x),x}let u={vertexShader:W0,fragmentShader:B0,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new St}}},d=dc(n,{shader:u,uniforms:s,clock:l,rate:1,width:1152,height:1152,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));d.material.side=$e,d.renderOrder=-2;let p=n.geometry,f,h={value:0},m=new Ae(new tc(2.55,.075,80),new Le({uniforms:{uSky:{value:r},uRoad:s.uRoad,uGallery:h},vertexShader:`
      varying vec3 vPoint;
      void main(){
        vPoint=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,fragmentShader:`
      uniform samplerCube uSky;
      uniform vec3 uRoad;
      uniform float uGallery;
      varying vec3 vPoint;
      void main(){
        vec3 eye=normalize(cameraPosition-vPoint);
        vec3 c=textureCube(uSky,reflect(-eye,vec3(0.,-1.,0.))).rgb;
        float f=pow(1.-abs(eye.y),5.);
        gl_FragColor=vec4(c*.28+vec3(.009,.017,.029)*(.6+f),.86*max(uGallery,uRoad.z)*(1.-smoothstep(${Wa-8}.,${Wa}.,uRoad.x)));
        ${ge}
      }`,transparent:!0,depthWrite:!1}));m.position.set(-4.35,5.69,94),o.add(m);let v=(g,x)=>{if(o.visible=!!g&&g.drop===0&&g.launch<.35,!o.visible)return;l.value++;let w=g.tier==="hard";d.geometry=w?f??=E0(!0):p,h.value=w&&g.opening&&!g.opening.done?g.opening.boss.opacity:0,m.visible=w?g.d<-35:g.reveal>0&&g.d<Wa,m.position.set(w?-2.35:-4.35,w?5.29:5.69,194-(w?-39:100));let y=g.cut??g.threat,k=g.threat?g.threat.remaining/1.36:y?(y.at-g.d)/10:0;s.uHunt.value.set(+w,g.radius??15,k,x?0:g.clock),s.uBreach.value.set(g.breach?.x??0,g.breach?.d??-100,g.breach?g.clock-g.breach.at:0),w?s.uSlash.value.set(y?.x??0,y&&!y.resolved?y.at:-100,g.threat?1.47:1.55,0):s.uSlash.value.set(y?.x??0,y?.at??-20,y?.returnX??0,y?.returnX!=null?y.at+6:-20),s.uRoad.value.set(g.d,g.front,g.reveal),s.uRace.value.set((w?-26:49)-14*g.shattered,g.shattered<0?0:1-W(g.shattered,.6,1.6),+x)};return v.dispose=()=>{o.removeFromParent(),d!==n&&(d.dispose?.(),d.material?.dispose?.()),n.material.dispose(),p.dispose(),f?.dispose(),m.geometry.dispose(),m.material.dispose()},v}var Cx=`
  uniform float uTime;
  uniform float uInversion;
  uniform vec4 uTransit;
  ${_1}
  attribute vec4 path;
  varying vec3 vPoint;
  varying vec2 vSpark;

  mat2 turn(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }

  void main() {
    float seed = path.w;
    float age = fract(path.z + uTime*(.024+.048*seed));
    float a = path.x + uTime*(.008+.016*seed);
    float ascent = smoothstep(.02,.78,uInversion);
    float rise = (1.-ascent)*(9.+seed*12.);
    float r = path.y + .78*sin(seed*92.+uTime*.36);
    vec3 center = vec3(sin(a)*r, -14.+age*33.-rise, cos(a)*r);
    center += (uSource-center)*ascent*age*age*.62;
    float size = .011+.22*pow(seed,9.);
    float fade = smoothstep(.0,.15,min(age,1.-age))*ascent*(1.-uTransit.z);
    if (uDuel.x > 0.) {
      float pull = smoothstep(.08+.22*seed,.62+.22*seed,uDuel.y);
      vec3 anchor = vec3(sin(a)*r,0.,cos(a)*r);
      // Hide the angle seam where two streams part behind the camera.
      float opposite = -dot(normalize(anchor.xz),normalize(uSource.xz));
      fade *= 1.-smoothstep(.96,1.,opposite)*smoothstep(.0,.16,pull);
      center = toEclipse(center,anchor,pull,seed);
      size *= 1.+1.9*pull;
      fade *= (1.-smoothstep(.55,.84,uDuel.x))*(1.-pull*pull);
    }
    if (center.z > 0.) fade *= smoothstep(3.,5.,abs(center.x));
    vec3 p = position*vec3(.68,1.62,.21)*size*fade;
    p.xy = turn(33.*seed+uTime*(.16+seed*.64))*p.xy;
    p.yz = turn(path.z*46.+uTime*.52)*p.yz;
    p.xz = turn(a+seed*33.)*p.xz;
    vPoint = center+p;
    vSpark = vec2(seed,fade);
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,Lx=`
  uniform samplerCube uSky;
  uniform vec3 uSource;
  varying vec3 vPoint;
  varying vec2 vSpark;
  void main() {
    vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
    vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
    float glint = max(0.,dot(ray,normalize(uSource-vPoint)));
    float light = pow(abs(dot(n,normalize(vec3(.23,.72,.47)))),9.);
    vec3 ice = vec3(.5,.74,1.);
    vec3 gold = vec3(1.,.67,.34);
    vec3 c = ice*.008 + textureCube(uSky,ray).rgb*.72;
    c += mix(ice,gold,step(.68,fract(vSpark.x*47.)))*(.09+light*.79+3.1*pow(glint,14.));
    gl_FragColor = vec4(c*vSpark.y,1.);
    ${ge}
  }`;function Ax(t,e,i,a){let r=vt(33163),o=[];for(let f=0;f<1080;f++)o.push(r()*Math.PI*2,15+r()**2*25,r(),r());let l=new _t,s=[-.94,-.41,0],n=[.6,-.78,0],c=[.21,1,0],u=[.15,0,.85];l.setAttribute("position",new ye([...s,...n,...c,...s,...c,...u,...s,...u,...n,...n,...u,...c],3)),l.setAttribute("path",new ot(new Float32Array(o),4)),l.instanceCount=o.length/4;let d=new Ae(l,a??new Le({vertexShader:Cx,fragmentShader:Lx,side:$e,uniforms:{...e,uSky:{value:i}}}));d.name="Inverted glass",d.frustumCulled=!1,d.visible=!1,t.add(d);let p=(f,h=0)=>{d.visible=e.uInversion.value>.02&&h<1};return p.dispose=()=>{d.removeFromParent(),l.dispose(),d.material.dispose()},p}function O0(t,e){t.value.set(e?.x??100,e?.y??0,e?.z??100)}function Rx(t){t.environmentIntensity=.63;let e=new ln(16764296,3.6);e.position.set(-9,14,-17);let i=new ln(13100543,2.6);i.position.set(4,8,9),t.add(e,i,new od(11198463,6258324,1.3))}function q0(t){t&&(t.removeFromParent(),t.traverse(e=>{e.isReflector&&e.dispose?.(),e.geometry?.dispose?.(),Array.isArray(e.material)?e.material.forEach(i=>i?.dispose?.()):e.material?.dispose?.()}))}function Tx(t,e,i,a={}){let r=new Yt,o={uTransit:{value:new Bt(0,0,0,-1)},uDuel:{value:new Bt(0,0,1,0)},uHorizon:{value:0},uShadow:{value:0},uTime:{value:0},uPhase:{value:0},uBreak:{value:0},uInversion:{value:0},uRoll:{value:new ph},uStrike:{value:new Sa},uNoise:{value:df()},uSource:{value:new me(0,4.4,-17)},uPlayer:{value:new me(100,0,100)},uImage:{value:new me(100,0,100)}},l;i?Cg(r,o):(V3(r,o),wg(r,o),l=X3(r,o),l(0,0));let s=Hg(r,o,i),n=Og(r,o,i),c=Wc(e,r,256);t.environment=c.texture,t.add(r);let u=i?Lg(t,o.uSource.value):Rx(t),d=i&&U3(t,o,c.texture);i||z3(t,o,c.texture);let p=i?Ax(t,o,c.texture):sg(t,o,c.texture),f=!1,h=i&&Vg(t,o,c.texture),m=new Yt,v=i?Lm(m,o,Ke):null,g=y3(t,e,o,c.texture,i),x=g.floor.material.uniforms.uCracks,w=i&&i3(t,o,x);function y(N,$,G){i&&(d.duelPanes(N,$,G),f=!!N?.future,h(N?.future,$),w(N?.future,$))}i&&t.add(m);let k=i&&kx(m),b=i&&P3(t,d.panes,g.floor,g.backing,{hidden:[s,k?.root]}),M=r.getObjectByName("Mirror cloister"),P=new me,z={x:0,y:0,z:0},S={x:0,z:0,drop:0,twist:0,retreat:0,light:0,time:0,phase:0,reduced:!1},L=!1,C,A,R,_,D,T,I=0,j=0,E=null,O={cleared:!0};function B(){C&&(C.dispose?.(),C=null),R&&(R.dispose?.(),R=null),A&&(A.dispose?.(),A=null),_&&(_.dispose?.(),_=null),D&&(D.dispose?.(),D=null),T&&(T.dispose?.(),T=null)}function H(N){if(N==null)return;let $=typeof N=="string"?N:N<=.55?"low":N<=.82?"medium":"high";g.setQuality?.($),b?.setQuality?.($)}a?.quality&&H(a.quality);function X(){let N=Wc(e,r,256),$=c;c=N,t.environment=c.texture,t.traverse(G=>{let V=G.material?.uniforms?.uSky;V&&V.value===$.texture&&(V.value=c.texture)}),$.dispose(),b?.invalidate?.()}function K(N=0,$=!1,G,V=0){o.uHorizon.value=V;let le=J.clamp(N,0,1),ie=$?0:le,U=1-.977*W(ie,.27,.84);o.uDuel.value.set(le,ie,U,W(le,.45,.99)),v?.(G,$)}function F(N){if(N&&(E=N),C)return;C=Um(m,e,o,g,c.texture,k);let $=N??E;$&&e.compileAsync&&e.compileAsync(m,$,t)}function Z(N,$,G,V,le,ie,U,te){let ve=o.uInversion.value,Pe=W(le,.04,1),Q=V?.drop??0,se=V?.landed??-1,be=W(se,.05,1.95),Te=(V?.reveal??0)*(1-be);j=te??(U?Math.min(1,j+$*.77):0),le===0?I=0:ie||(I+=$*Pe*(2.5+ve*5));let Re=o.uDuel.value,We=(Te||Pe*(.95-.5*ve))*(1-j)*(1-W(Re.x,.09,.62)),fe=V?.tier==="nightmare";fe&&F();let we=C?.(fe?V:null,ie);if(fe){A?.(null,ie),R?.(null,ie),D?.(null,ie),T?.(null,ie),_?.update(G,null,!1,-1,N,ie);let Y=V.beat==="arrival"||V.beat==="rise";d.panes.visible=s.visible=M.visible=we&&!Y,Y&&(o.uTransit.value.z=W(V.opening?.fade??0,0,.24),o.uHorizon.value=V.beat==="arrival"?V.opening?.fade??0:0),n(!1),u(0,we?null:G);return}!V&&(R||A||_||D||T||C)&&B(),V&&!R&&(R=_x(t,e,o,g,c.texture),_=Sx(t),D=hx(t),T=ux(t));let _e=V?.tier==="hard";if(_e&&!A&&(A=lx(t,c.texture)),A?.(V,ie),g.steps.pursuit.value=+_e,R?.(V,ie),D?.(V,ie),T?.(V,ie),_){let Y=G;_e&&V.gate!=null&&(z.x=0,z.y=G.y,z.z=G.z,Y=z),_.update(Y,V?.gate,V?.gateReady,V?.through,N,ie)}let je=V?.stage==="launch"?Math.sin(Math.PI*V.launch):0,q=_e&&!ie?.44*W(V.d,-35,-5)-.78*W(V.d,0,56)+.34*W(V.d,58,93):0,ue=V?Q:-I-51*Pe-152*ve;if(k&&(S.x=V?G.x:0,S.z=V?G.z:0,S.drop=ie?0:ue,S.twist=ie?Math.PI*ve:Math.PI*ve+.24*Math.sin(.05*ue)*Te+.24*je+q,S.retreat=W(Re.y,0,.64),S.light=We,S.time=N,S.phase=le,S.reduced=ie,k.update(S)),d.panes.visible=(!V||se>=0)&&j<1&&Re.x<.76,s.visible=!f&&!V&&ve===0&&j<1,M.visible=(!V||se>=0)&&j<1&&Re.x<.7,n(ve>0&&M.visible),g.floor.visible=!V||Q>4,g.floor.position.y=g.backing.position.y=Ke+(V?Q-135:0),o.uTransit.value.set(Te,Pe,j,se),V){let Y=G.z-36;o.uSource.value.lerp(P.set(-1.5*Te,6+Te*3+je*5,Y),1-be)}u(ve,V?G:null,Re.w)}return{prepareNightmare:F,finalDuel:K,reflect:i?(N,$,G)=>{E=$,d.panes.visible&&(d.pose(o.uTime.value,o.uPhase.value,o.uPlayer.value,$),b(N,$,G))}:void 0,breakPane:(N,$)=>i&&d.breakPane(N,$),duelPanes:y,setQuality:H,restoreReflections:X,resetPanes(){L=!1,I=0,j=0,o.uStrike.value.set(0,0),K(),i&&d.resetPanes(),y(null,!0),b?.invalidate?.()},dispose(){B(),b?.dispose?.(),g.dispose?.(),d?.dispose?.(),h?.dispose?.(),w?.dispose?.(),v?.dispose?.(),k?.dispose?.(),p?.dispose?.(),q0(r),q0(m),t.environment===c.texture&&(t.environment=null),c.dispose(),o.uNoise.value?.dispose?.()},uniforms:o,cracks:x,steps:g.steps,update(N,$,G,V,le,ie,U,te,ve=!1,Pe,Q=!1,se){l?.(N,$),o.uTime.value=N,o.uPhase.value=$,o.uBreak.value=G,O0(o.uPlayer,V),O0(o.uImage,le),i&&(d.advance(ie,ve),b2(o,$),Z(N,ie,V,Pe,$,ve,Q,se),L||o.uStrike.value.set(le?.x??0,le?.z??0),L=$>=1.06),p($,Math.max(j,W(o.uDuel.value.x,.55,.84))),g.update(ie,U,Pe?O:te,ve)}}}var Wr=0,ao=1,Ko=2,es=3,po=4,Bo=28,Rl=Bo*2,Fx=Bo-1,zn=8,Mn=6,Ix=10,Dx=12,$0=[.185,.18,.2,.22,.21],jx=[.2,.22,.25,.28,.26],Ex=[.34,.38],Wx=1/75,Ft=t=>Number.isFinite(t),G0=t=>!!t&&Ft(t.x)&&Ft(t.y)&&Ft(t.z);function Pn(t,e,i){let a=t?.cast?.move;if(a?.mirrorExit===!0)return po;let r=t?.airPursuit?.active,o=!!r&&(r.stage!=="evasiveLand"||(e?.y??0)>.2);if(t?.aerial||o||a?.airPursuit||a?.airborne||a?.air||(e?.y??0)>.35)return Ko;if(t?.stage==="ward"||a?.id==="counter"||a?.native==="riposte")return ao;if(i?.length)for(let l=0;l<i.length;l++){let s=i[l];if(s.kind==="parry")return ao;if(s.kind==="morrow"){if(s.cue==="deflect"||s.cue==="turnblade"||s.cue==="brace"||s.cue==="airReverse")return ao;if(s.cue==="slam"||s.cue==="airDraw"||s.cue==="airLand"||s.cue==="airCrash")return Ko;if(s.cue==="egress")return po}}return a?.heavy||a?.fullLunge||a?.comboRole==="guardBreak"||a?.comboRole==="wideFinish"||t?.execution||t?.final||t?.blades?.theft?es:Wr}var T1=`
  void bladePalette(float style, out vec3 core, out vec3 edge, out vec3 prism) {
    if (style < .5) {
      // Normal grounded cut: smoked mirror-silver glass + tempered warm-steel lip + cool prism.
      core = vec3(.28, .44, .68);
      edge = vec3(1.18, .86, .56);
      prism = vec3(.48, .78, 1.15);
    } else if (style < 1.5) {
      // Deflection / parry / ward: crisp ice-cyan steel + platinum cutting lip.
      core = vec3(.14, .72, 1.55);
      edge = vec3(1.38, 1.60, 1.78);
      prism = vec3(.34, 1.12, 1.85);
    } else if (style < 2.5) {
      // Aerial strike: deep sapphire-azure prism + crisp sky-amber cutting lip.
      core = vec3(.14, .56, 1.52);
      edge = vec3(1.48, .96, .34);
      prism = vec3(.32, 1.05, 1.88);
    } else if (style < 3.5) {
      // Finisher / heavy cleave / execution: obsidian-crimson glass + molten gilt cutting lip.
      core = vec3(1.18, .08, .03);
      edge = vec3(1.75, .72, .14);
      prism = vec3(1.35, .36, .18);
    } else {
      // Mirror exit strike: crystal-azure glass laminated with piercing crimson lip.
      core = vec3(.24, .82, 1.65);
      edge = vec3(1.68, .20, .07);
      prism = vec3(1.05, 1.35, 1.85);
    }
  }
`,Bx=`
  attribute vec4 wakeData;   // x = age (0..1), y = spanV (0 inner .. 1 tip), z = style, w = intensity
  attribute vec4 wakeFlow;   // xyz = world sweep tangent, w = arc coordinate (metres)
  uniform float uReduced;
  varying vec4 vWake;
  varying vec4 vFlow;
  varying vec3 vWorld;
  void main() {
    vWake = wakeData;
    vFlow = wakeFlow;
    vWorld = position;
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
  }
`,Ox=T1+`
  uniform float uReduced;
  varying vec4 vWake;
  varying vec4 vFlow;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.31, 311.73));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  // Sparse, irregular, non-repeating prismatic streaks aligned along the sweep arc.
  // Hash-gated so ~70-80% of the blade interior stays clean negative space.
  float sparseStreak(float arc, float span, float age, float lanes, float cellLen, float threshold) {
    float laneCoord = span * lanes;
    float laneId = floor(laneCoord);
    float laneF = fract(laneCoord) - .5;
    float jitter = hash21(vec2(laneId, 1.37));
    float phase = hash21(vec2(laneId, 5.91)) * 7.13;
    float s = (arc + phase) / (cellLen * (.72 + .68 * jitter));
    float cellId = floor(s);
    float cellU = fract(s);
    float pick = hash21(vec2(cellId, laneId + 13.7));
    float gate = step(threshold, pick) * smoothstep(threshold, 1., pick);
    float rOff = (hash21(vec2(cellId, laneId + 29.1)) - .5) * .52;
    float halfLen = .16 + .24 * hash21(vec2(cellId, laneId + 47.3));
    float centerU = .5 + (hash21(vec2(cellId, laneId + 61.7)) - .5) * (.82 - 2. * halfLen);
    float along = 1. - smoothstep(halfLen * .32, halfLen, abs(cellU - centerU));
    float w = .052 + .042 * (1. - age);
    float across = exp(-abs(laneF - rOff) / max(.018, w * .45));
    return gate * along * across * across;
  }

  void main() {
    float age = clamp(vWake.x, 0., 1.);
    float span = clamp(vWake.y, 0., 1.);
    float style = vWake.z;
    float power = vWake.w;
    if (power <= .001 || age >= 1.) discard;

    // Shorter graceful visual taper: crisp entry just behind steel, feathery vanishing tail.
    float tailFade = pow(max(.0001, 1. - age), 1.95) * smoothstep(0., .045, age + .012);
    float ageCurve = pow(max(.0001, age), 1.25);
    float innerMask = smoothstep(.08 + .58 * ageCurve, .44 + .46 * ageCurve, span);
    float tipMask = 1. - smoothstep(.968, 1., span);

    // Safe view-grazing Fresnel so center stays translucent and reveals weapons, pose & warnings.
    vec3 toEye = cameraPosition - vWorld;
    float eyeLen = length(toEye);
    vec3 viewDir = eyeLen > .0001 ? toEye / eyeLen : vec3(0., 0., 1.);
    float sweepLen = length(vFlow.xyz);
    vec3 sweep = sweepLen > .0001 ? vFlow.xyz / sweepLen : vec3(0., 1., 0.);
    float graze = pow(max(.0001, 1. - abs(dot(viewDir, sweep))), 1.7);

    // 1. Translucent smoked-glass negative-space interior.
    float veil = (.026 + .052 * graze) * innerMask;

    // 2. Spectacular crisp razor cutting lip + tight leading prow glint.
    float lip = exp(-abs(span - .935) * 42.) * (1. - .48 * age);
    float prow = exp(-age * mix(16., 24., uReduced))
               * smoothstep(.58, .96, span)
               * exp(-abs(span - .93) * 16.);

    // 3. Fine separated prismatic dispersion whisper inboard of the cutting lip.
    float chromaEdge = exp(-abs(span - .865) * 48.)
                     * (1. - smoothstep(.04, .65, age))
                     * (1. - uReduced);

    // 4. Sparse irregular prismatic streaks through the outer sweep (zero repeating lattice).
    float arc = vFlow.w;
    float streakMask = smoothstep(.42, .86, span) * (1. - smoothstep(.95, 1., span));
    float streakA = sparseStreak(arc, span + .06 * age, age, 5.0, 1.25, .68) * streakMask;
    float streakB = sparseStreak(arc + 2.17, span - .04 * age, age, 8.5, .90, .80)
                  * smoothstep(.60, .93, span)
                  * (1. - smoothstep(.10, .60, age))
                  * (1. - uReduced);
    float streaks = min(1., streakA * .82 + streakB * .74) * (1. - .65 * uReduced);

    vec3 core, edge, prism;
    bladePalette(style, core, edge, prism);

    vec3 col = core * (veil * 1.15 + .48 * streakA)
             + edge * (.92 * lip + .78 * prow)
             + prism * (.58 * chromaEdge + .76 * streakB + .32 * streakA * (1. - age));

    // Soften floor intersection slightly so the reflection meets seamlessly without harsh clipping.
    float above = smoothstep(${Ke.toFixed(4)}, ${(Ke+.06).toFixed(4)}, vWorld.y);
    float body = veil + .68 * lip + .48 * prow + .38 * streaks + .22 * chromaEdge;
    float alpha = tailFade * tipMask * above * power * mix(1., .52, uReduced) * min(.60, body);
    if (alpha <= .003) discard;
    gl_FragColor = vec4(col, alpha);
    ${ge}
  }
`,qx=`
  attribute vec4 stamp;   // xy = world center, z = age (0..1), w = style
  attribute vec4 axis;    // xy = unit XZ tangent, z = half-length, w = intensity * widthScale
  varying vec2 vLocal;
  varying vec2 vWorldXZ;
  varying vec4 vMeta;     // x = age, y = style, z = intensity, w = aspect
  void main() {
    float halfLen = max(.35, axis.z);
    float halfWid = max(.22, min(1.35, halfLen * .46));
    vec2 fwd = axis.xy;
    vec2 right = vec2(fwd.y, -fwd.x);
    vec2 p = stamp.xy + fwd * (position.z * halfLen) + right * (position.x * halfWid);
    vLocal = position.xz;
    vWorldXZ = p;
    vMeta = vec4(stamp.z, stamp.w, axis.w, halfLen / halfWid);
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, ${(Ke+.004).toFixed(4)}, p.y, 1.);
  }
`,$x=T1+`
  uniform float uReduced;
  varying vec2 vLocal;
  varying vec2 vWorldXZ;
  varying vec4 vMeta;
  void main() {
    if (dot(vWorldXZ, vWorldXZ) > ${(Ze*Ze).toFixed(2)}) discard;
    float age = clamp(vMeta.x, 0., 1.);
    float style = vMeta.y;
    float power = vMeta.z;
    if (power <= .001 || age >= 1.) discard;

    float fade = (1. - smoothstep(.14, 1., age)) * smoothstep(.0, .08, age + .03);
    // Directional blade-plane reflection streak (never a uniform radial disk or grid).
    float along = vLocal.y;
    float across = vLocal.x;
    float sweep = mix(along - .35 * (1. - 2. * age), along, uReduced);
    float coreLine = exp(-across * across * 16.5) * exp(-sweep * sweep * 2.8);
    float bevelGlow = exp(-across * across * 4.8) * exp(-along * along * 2.2);
    float gOff = sweep - .22;
    float glint = exp(-across * across * 28.) * exp(-gOff * gOff * 7.5) * (1. - .6 * uReduced);

    vec3 core, edge, prism;
    bladePalette(style, core, edge, prism);
    vec3 col = core * (.30 * bevelGlow + .42 * glint) + edge * (.72 * coreLine) + prism * (.28 * glint);
    // Strictly calibrated ceiling so floor warning fans above stay crisp and dominant.
    float alpha = fade * power * mix(1., .45, uReduced) * min(.28, .12 * bevelGlow + .24 * coreLine + .14 * glint);
    if (alpha <= .002) discard;
    gl_FragColor = vec4(col, alpha);
    ${ge}
  }
`,Gx=`
  attribute vec4 origin; // xyz = world start, w = age (0..1)
  attribute vec4 travel; // xyz = unit direction, w = signed length (+ = burst, - = exit)
  uniform float uReduced;
  varying vec4 vBand;    // x = u, y = edge, z = age, w = mode (0 = burst, 1 = exit)
  varying float vFade;
  varying float vY;

  void main() {
    float u = position.x;
    float edge = position.y;
    float id = position.z;
    float age = clamp(origin.w, 0., 1.);
    float mode = step(travel.w, 0.); // 0 = burst toward pane, 1 = exit out of pane
    float span = abs(travel.w);
    vec3 dir = travel.xyz;
    vec3 up = vec3(0., 1., 0.);
    vec3 right = cross(up, dir);
    float rLen = length(right);
    right = rLen > .0001 ? right / rLen : vec3(1., 0., 0.);
    up = cross(dir, right);

    float t = mix(age, .28, uReduced);
    float lead = 1. - exp(-9.5 * t);
    float tail = smoothstep(.18, .96, t);
    float seedA = fract((id + .37) * .754877);
    float seedB = fract((id + .71) * .569840);
    float side = mod(id, 2.) * 2. - 1.;

    // Ribbon 0 is the central razor lance; 1..9 are staggered fractured glass needles.
    bool lance = id < .5;
    float segStart = lance ? tail * .82 : clamp(tail + (seedA - .3) * .28, 0., .92);
    float segEnd = lance ? lead : clamp(lead - seedB * .22 + .08, segStart + .05, 1.05);
    float along = mix(segStart, segEnd, u) * span;

    float spread = lance ? 0. : (.14 + .42 * seedA) * (.35 + .65 * u) * mix(1., .42, uReduced);
    float lift = lance ? .92 : .24 + 1.28 * seedB + (mode > .5 ? .18 * (1. - u) : -.12 * u);
    float width = (lance ? .085 : (.020 + .034 * seedB)) * sin(3.14159 * u) * (1. - .55 * age);

    vec3 p = origin.xyz + dir * along + right * (side * spread) + up * lift;
    vec3 eye = cameraPosition - p;
    vec3 perp = cross(dir, eye);
    float pLen = length(perp);
    perp = pLen > .0001 ? perp / pLen : up;
    p += perp * (edge * width);

    float fade = (1. - smoothstep(.24, 1., age)) * smoothstep(.0, .06, span);
    if (uReduced > .5 && !lance) fade = 0.;
    vBand = vec4(u, edge, age, mode);
    vFade = fade * (lance ? .84 : .66);
    vY = p.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  }
`,Nx=`
  varying vec4 vBand;
  varying float vFade;
  varying float vY;

  float line(float d, float w) {
    float aa = min(.2, .6 * fwidth(d));
    return 1. - smoothstep(max(0., w - aa), w + aa, abs(d));
  }

  void main() {
    float u = vBand.x, d = vBand.y, age = vBand.z, mode = vBand.w;
    if (vFade <= .001 || vY < ${(Ke+.01).toFixed(4)}) discard;

    float core = line(d, .14);
    float bevel = exp(-5.6 * abs(d));
    float prow = exp(-14. * abs(u - .88));
    float glint = exp(-16. * abs(u - clamp(.35 + .55 * age, .2, .9))) * exp(-8. * abs(d));

    vec3 ice = vec3(.22, .95, 1.85);
    vec3 silver = vec3(1.55, 1.70, 1.90);
    vec3 crimson = vec3(1.75, .20, .07);
    vec3 tint = mode > .5 ? mix(ice, crimson, smoothstep(.28, .92, u)) : ice;

    vec3 col = tint * (bevel * .78 + .42 * glint) + silver * (core * .85 + .75 * prow);
    float alpha = vFade * min(.82, .85 * core + .45 * bevel + .32 * prow + .22 * glint) * smoothstep(.0, .14, min(u, 1. - u));
    if (alpha <= .003) discard;
    gl_FragColor = vec4(col, alpha);
    ${ge}
  }
`;function Yx(){let t=new Ot,e=new Float32Array(Rl*3),i=new Float32Array(Rl*4),a=new Float32Array(Rl*4),r=new Uint16Array(Fx*6);return t.setAttribute("position",new qr(e,3).setUsage(xt)),t.setAttribute("wakeData",new qr(i,4).setUsage(xt)),t.setAttribute("wakeFlow",new qr(a,4).setUsage(xt)),t.setIndex(new qr(r,1).setUsage(xt)),t.setDrawRange(0,0),t}function Ux(){let t=new _t;return t.setAttribute("position",new ye([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),t.setIndex([0,1,2,2,3,0]),t.setAttribute("stamp",new ot(new Float32Array(zn*4),4).setUsage(xt)),t.setAttribute("axis",new ot(new Float32Array(zn*4),4).setUsage(xt)),t.instanceCount=0,t}function Hx(){let t=new _t,e=[],i=[];for(let a=0;a<Ix;a++){let r=a===0?Dx:5;for(let o=0;o<=r;o++){let l=e.length/3;e.push(o/r,-1,a,o/r,1,a),o&&i.push(l-2,l-1,l,l,l-1,l+1)}}return t.setIndex(i),t.setAttribute("position",new ye(e,3)),t.setAttribute("origin",new ot(new Float32Array(Mn*4),4).setUsage(xt)),t.setAttribute("travel",new ot(new Float32Array(Mn*4),4).setUsage(xt)),t.instanceCount=0,t}function Zx(t){let e={value:0},i=Yx(),a=new Le({vertexShader:Bx,fragmentShader:Ox,uniforms:{uReduced:e},side:$e,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:xa}),r=new Ae(i,a);r.name="Morrow blade wake",r.frustumCulled=!1,r.renderOrder=17;let o=Ux(),l=new Le({vertexShader:qx,fragmentShader:$x,uniforms:{uReduced:e},transparent:!0,depthWrite:!1,blending:xa}),s=new Ae(o,l);s.name="Morrow blade floor sheen",s.frustumCulled=!1,s.renderOrder=1;let n=Hx(),c=new Le({vertexShader:Gx,fragmentShader:Nx,uniforms:{uReduced:e},side:$e,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:xa}),u=new Ae(n,c);u.name="Morrow mirror streak",u.frustumCulled=!1,u.renderOrder=16,t.add(s,u,r);let d=Array.from({length:Bo},()=>({bx:0,by:0,bz:0,tx:0,ty:0,tz:0,dx:0,dy:0,dz:1,age:1,life:.185,style:Wr,intensity:0,arc:0,stroke:0,seq:0})),p=0,f=0,h=0,m=.185,v=!1,g=0,x=0,w=!1,y=!1,k=0,b=null,M=null,P=null,z=null,S=null,L=new me,C=new me,A=new me,R=new me,_=new me,D=new me,T=new me,I=new me,j=new me,E=new me,O=o.attributes.stamp,B=o.attributes.axis,H=1,X=n.attributes.origin,K=n.attributes.travel,F=null,Z=!1,N=!1,$=null,G=Wr,V=1,le=0,ie=fe=>Number.isInteger(fe)&&fe>=0&&fe<He;function U(){v&&(v=!1,h++),y=!1,x=0}function te(fe,we,_e,je,q,ue,Y,pe,he,ke,de,Ee,xe=0){if(p===Bo){let Ge=d.shift();d.push(Ge),p--}let Se=d[p++];Se.bx=fe,Se.by=we,Se.bz=_e,Se.tx=je,Se.ty=q,Se.tz=ue,Se.dx=Y,Se.dy=pe,Se.dz=he,Se.age=xe,Se.life=Ee,Se.style=ke,Se.intensity=de,Se.arc=g,Se.stroke=h,Se.seq=++f}function ve(fe,we,_e,je,q,ue,Y){let pe=Math.hypot(_e,je),he=pe>1e-4?_e/pe:0,ke=pe>1e-4?je/pe:1;o.instanceCount===zn&&(O.array.copyWithin(0,4),B.array.copyWithin(0,4),o.instanceCount--);let de=o.instanceCount++;O.setXYZW(de,fe,we,0,ue),B.setXYZW(de,he,ke,q,Y)}function Pe(fe,we,_e,je,q,ue,Y,pe){let he=Math.hypot(je,q,ue);if(he<1e-4||Y<.2)return;n.instanceCount===Mn&&(X.array.copyWithin(0,4),K.array.copyWithin(0,4),n.instanceCount--);let ke=n.instanceCount++;X.setXYZW(ke,fe,we,_e,0),K.setXYZW(ke,je/he,q/he,ue/he,pe?-Y:Y)}function Q(fe,we,_e){let je=Ft(fe?.x)?fe.x:0,q=Ft(fe?.z)?fe.z:0,ue=ie(we)?dt(we):null,Y=_e??ue,pe=0,he=0,ke=0;if(Y&&Ft(Y.x)&&Ft(Y.z)&&(pe=Y.x-je,he=Y.z-q,ke=Math.hypot(pe,he)),ke<.15)if(ue&&Ft(ue.yaw))pe=-Math.sin(ue.yaw),he=-Math.cos(ue.yaw),ke=2.4;else{let Ge=Ft(fe?.yaw)?fe.yaw:0;pe=Math.sin(Ge),he=Math.cos(Ge),ke=3.2}let de=Math.hypot(pe,he),Ee=de>1e-4?pe/de:0,xe=de>1e-4?he/de:1,Se=J.clamp(ke,1.4,5.4);Pe(je,Math.max(0,fe?.y??0),q,Ee,0,xe,Se,!1),ve(je+Ee*(Se*.45),q+xe*(Se*.45),Ee,xe,Math.min(2.8,Se*.55),ao,.78)}function se(fe,we,_e,je){let q=ie(we)?dt(we):null,ue=Ft(_e?.x)?_e.x:q?q.x:Ft(fe?.x)?fe.x:0,Y=Ft(_e?.z)?_e.z:q?q.z:Ft(fe?.z)?fe.z:0,pe=Ft(je)?je:q?q.yaw:Ft(fe?.yaw)?fe.yaw:0,he=Math.sin(pe),ke=Math.cos(pe);Pe(ue,Math.max(0,fe?.y??0),Y,he,0,ke,3.8,!0),ve(ue+he*1.4,Y+ke*1.4,he,ke,2.1,po,.88)}function be(){p=0,f=0,h=0,m=$0[Wr],v=!1,g=0,x=0,w=!1,y=!1,k=0,b=null,M=null,P=null,z=null,S=null,H=1,F=null,Z=!1,N=!1,$=null,G=Wr,V=1,le=0,i.attributes.wakeData.array.fill(0),i.setDrawRange(0,0),r.visible=!1,o.instanceCount=0,s.visible=!1,n.instanceCount=0,u.visible=!1}function Te(){let fe=i.attributes.wakeData.array;if(p<2){for(let ue=0;ue<Rl;ue++)fe[ue*4+3]=0;i.setDrawRange(0,0),r.visible=!1;return}let we=i.attributes.position.array,_e=i.attributes.wakeFlow.array,je=i.index.array;for(let ue=0;ue<p;ue++){let Y=d[ue],pe=ue*2,he=pe+1,ke=pe*3,de=he*3,Ee=pe*4,xe=he*4,Se=.34+.62*Math.pow(Y.age,1.35),Ge=Y.bx+(Y.tx-Y.bx)*Se,Rt=Y.by+(Y.ty-Y.by)*Se,Fe=Y.bz+(Y.tz-Y.bz)*Se;we[ke]=Ge,we[ke+1]=Rt,we[ke+2]=Fe,we[de]=Y.tx,we[de+1]=Y.ty,we[de+2]=Y.tz,fe[Ee]=Y.age,fe[Ee+1]=0,fe[Ee+2]=Y.style,fe[Ee+3]=Y.intensity,fe[xe]=Y.age,fe[xe+1]=1,fe[xe+2]=Y.style,fe[xe+3]=Y.intensity,_e[Ee]=Y.dx,_e[Ee+1]=Y.dy,_e[Ee+2]=Y.dz,_e[Ee+3]=Y.arc,_e[xe]=Y.dx,_e[xe+1]=Y.dy,_e[xe+2]=Y.dz,_e[xe+3]=Y.arc}for(let ue=p;ue<Bo;ue++){let Y=ue*8;fe[Y+3]=0,fe[Y+7]=0}let q=0;for(let ue=0;ue<p-1;ue++){let Y=d[ue],pe=d[ue+1];if(Y.stroke!==pe.stroke||pe.seq!==Y.seq+1)continue;let he=ue*2,ke=he+1,de=he+2,Ee=he+3,xe=he*3,Se=ke*3,Ge=de*3,Rt=Ee*3,Fe=we[xe],Ie=we[xe+1],Ct=we[xe+2],Ve=we[Se],bt=we[Se+1],Tt=we[Se+2],nt=we[Ge],Ei=we[Ge+1],Wi=we[Ge+2],Kt=we[Rt],Dt=we[Rt+1],ia=we[Rt+2],Ka=Kt-Ve,Va=Dt-bt,xi=ia-Tt,yi=Ka*Ka+Va*Va+xi*xi,Ja=nt-Fe,Je=Ei-Ie,ba=Wi-Ct,Bi=Ja*Ja+Je*Je+ba*ba;if(yi<1e-4||yi>3.42||Bi>3.42)continue;let na=Ve-Fe,wi=bt-Ie,ta=Tt-Ct,wo=Kt-nt,Ar=Dt-Ei,ar=ia-Wi,Rr=na*na+wi*wi+ta*ta,Qa=wo*wo+Ar*Ar+ar*ar;if(Rr<1e-6||Qa<1e-6)continue;let jt=na*wo+wi*Ar+ta*ar;if(jt<=0||jt*jt<.0625*Rr*Qa)continue;let qa=wi*ba-ta*Je,ei=ta*Ja-na*ba,$a=na*Je-wi*Ja,ti=nt-Ve,bi=Ei-bt,ki=Wi-Tt,Oi=Va*ki-xi*bi,bo=xi*ti-Ka*ki,ir=Ka*bi-Va*ti,cl=qa*qa+ei*ei+$a*$a,ul=Oi*Oi+bo*bo+ir*ir;if(cl<1e-9||ul<1e-9)continue;let ko=qa*Oi+ei*bo+$a*ir;ko<=0||ko*ko<.04*cl*ul||(je[q++]=he,je[q++]=ke,je[q++]=de,je[q++]=ke,je[q++]=Ee,je[q++]=de)}i.setDrawRange(0,q),r.visible=q>0,q>0&&(i.attributes.position.needsUpdate=!0,i.attributes.wakeData.needsUpdate=!0,i.attributes.wakeFlow.needsUpdate=!0,i.index.needsUpdate=!0)}function Re(fe,we,_e){e.value=_e?1:0;let je=Ft(we)&&we>0?we:0,q=je>0?Math.min(je,.1):0,ue=je>.12,Y=fe?.boss,pe=fe?.foe,he=pe?.mind,ke=fe?.events;if(q>0){let Fe=0;for(let Ve=0;Ve<p;Ve++){let bt=d[Ve];if(bt.age+=q/bt.life,bt.age<1){if(Fe!==Ve){let Tt=d[Fe];d[Fe]=bt,d[Ve]=Tt}Fe++}}p=Fe;let Ie=0;for(let Ve=0;Ve<o.instanceCount;Ve++){let bt=Math.round(O.getW(Ve)),Tt=jx[bt]??.24,nt=O.getZ(Ve)+q/Tt;nt<1&&(O.copyAt(Ie,O,Ve).setZ(Ie,nt),B.copyAt(Ie++,B,Ve))}o.instanceCount=Ie;let Ct=0;for(let Ve=0;Ve<n.instanceCount;Ve++){let bt=K.getW(Ve)<0?1:0,Tt=X.getW(Ve)+q/Ex[bt];Tt<1&&(X.copyAt(Ct,X,Ve).setW(Ct,Tt),K.copyAt(Ct++,K,Ve))}n.instanceCount=Ct,V+=q,le=Math.max(0,le-q)}let de=he?.transit??null;de!==F&&(F=de,Z=!1,N=!1);let Ee=!1,xe=!1;if(ke?.length)for(let Fe=0;Fe<ke.length;Fe++){let Ie=ke[Fe];if(Ie.kind==="parry"){le=.14;continue}Ie.kind==="morrow"&&((Ie.cue==="deflect"||Ie.cue==="turnblade"||Ie.cue==="brace"||Ie.cue==="airReverse")&&(le=.14),Ie.cue==="mirrorBurst"||Ie.cue==="ingress"?!Ee&&(!de||!Z)&&(Ee=!0,de&&(Z=!0),Q({x:Ft(Ie.x)?Ie.x:Y?.x,y:Ft(Ie.y)?Ie.y:Y?.y,z:Ft(Ie.z)?Ie.z:Y?.z,yaw:Y?.yaw},Ie.pane??de?.entry??-1,Ie.cue==="mirrorBurst"?de?.target:null)):Ie.cue==="egress"&&!xe&&(!de||!N)&&(xe=!0,de&&(N=!0),se(Y,Ie.pane??de?.exit??-1,Ie)))}de&&((de.stage==="run"||de.stage==="enter")&&!Z?(Z=!0,Q(Y??de.start,de.entry,de.target)):(de.stage==="exit"||de.stage==="land")&&!N&&(N=!0,se(Y,de.exit)));let Se=he?.cast;if(Se?.move?.mirrorExit===!0&&Se!==$){$=Se;let Fe=Ft(he?.warning?.yaw)?he.warning.yaw:Ft(Y?.yaw)?Y.yaw:0;se(Y,Se.pane??-1,Y,Fe)}else Se||($=null);let Ge=pe?.present===!1||pe?.alive===!1||(pe?.stun??0)>0||(Y?.stun??0)>0||(Y?.hp??1)<=0,Rt=!fe?.result&&!Ge&&Y&&!Y.bare&&(Y.opacity??1)>.45&&G0(Y.base)&&G0(Y.tip);if(ue&&(U(),w=!1),Rt){_.subVectors(Y.tip,Y.base);let Fe=_.length();if(Fe>=.22&&Fe<=3.2){D.copy(_).divideScalar(Fe),j.addVectors(Y.base,Y.tip).multiplyScalar(.5);let Ie=Y.clip??null,Ct=Ft(Y.time)?Y.time:null,Ve=Y.visualWeapon??Y.weapon??null,bt=he?.stage??null,Tt=Se??null,nt=0,Ei=0,Wi=0,Kt=1,Dt=!1;if(w){E.addVectors(L,C).multiplyScalar(.5);let ar=j.distanceTo(E);Ei=L.distanceTo(Y.base),T.subVectors(Y.tip,C),nt=T.length(),I.copy(T).sub(Y.base).add(L),Wi=I.length(),Kt=A.dot(D);let Rr=b!==null&&Ie!==null&&Ie!==b,Qa=M!==null&&Ct!==null&&(Ct<M-.04||!Y.loop&&Ct-M>Math.max(.16,q*4)),jt=P!==null&&Ve!==null&&Ve!==P,qa=S!==null&&Tt!==null&&Tt!==S,ei=z==="transit"||bt==="transit",$a=Math.min(1.15,Math.max(.55,q*18)),ti=Math.min(1.85,Math.max(1.35,q*48)),bi=Math.abs(Fe-k)>.42,ki=ar>1.75||Ei>$a||nt>ti||bi||Kt<.25;Dt=Rr||Qa||jt||qa||ei||ki}let ia=q>0&&w&&!Dt?nt/q:0,Ka=q>0&&w&&!Dt?Wi/q:0;nt>.001&&!Dt?T.divideScalar(nt):T.copy(D);let Va=typeof Y.trail=="number",xi=Va&&Y.trail>.05,yi=Se?.hits?.length?Se.hits[Se.hits.length-1].frame+6:1/0,Ja=Se?Se.index-Se.delay:-1,Je=bt==="cast"&&!!Se&&Ja>=0&&Ja<=yi,ba=!Va&&Je,Bi=bt==="ward",na=le>0||Bi&&(he?.duelist?.active?he.duelist.active.contacts>0:!Va),wi=Pn(he,Y,ke);(xi||Je||na||wi!==Wr)&&(G=wi,V=0);let ta=V<=.06?G:wi,wo=ia>1.15||w&&!Dt&&nt>.025,Ar=q>0&&((xi||ba)&&wo||na&&(Ka>1.5||ia>2.2));if(Dt&&U(),Ar&&v&&y&&ia>1.15&&nt>.001&&T.dot(R)<.15&&U(),Ar){let ar=ta===es?.92:ta===po?.9:ta===ao?.86:ta===Ko?.8:.62,Rr=J.clamp((ia-2)/18,0,.28),Qa=Math.min(1,ar*(.74+Rr));v||(h++,m=$0[ta]*(_e?.45:1),v=!0,g=0,x=0,H=1,w&&!Dt&&nt>.02&&nt<=1.65&&Kt>.35&&te(L.x,L.y,L.z,C.x,C.y,C.z,T.x,T.y,T.z,ta,Qa*.78,m,Math.min(.18,q/m))),x+=q;let jt=p>0?d[p-1]:null;if(jt&&jt.stroke===h&&p>=2&&d[p-2].stroke===h&&x<Wx&&nt<.24)g+=nt,jt.bx=Y.base.x,jt.by=Y.base.y,jt.bz=Y.base.z,jt.tx=Y.tip.x,jt.ty=Y.tip.y,jt.tz=Y.tip.z,jt.dx=T.x,jt.dy=T.y,jt.dz=T.z,jt.age=0,jt.style=ta,jt.intensity=Qa,jt.arc=g;else{if(x=0,w&&!Dt&&!_e&&q>=.012&&nt>.42&&nt<=1.65&&Kt>.45){let qa=(L.x+Y.base.x)*.5,ei=(L.y+Y.base.y)*.5,$a=(L.z+Y.base.z)*.5,ti=A.x+D.x,bi=A.y+D.y,ki=A.z+D.z,Oi=Math.hypot(ti,bi,ki),bo=(k+Fe)*.5;if(Oi>.8){let ir=bo/Oi,cl=qa+ti*ir,ul=ei+bi*ir,ko=$a+ki*ir;g+=nt*.5,te(qa,ei,$a,cl,ul,ko,T.x,T.y,T.z,ta,Qa*.92,m,Math.min(.1,q*.5/m)),g+=nt*.5}else g+=Math.max(.02,nt)}else g+=Math.max(.02,nt);te(Y.base.x,Y.base.y,Y.base.z,Y.tip.x,Y.tip.y,Y.tip.z,T.x,T.y,T.z,ta,Qa,m)}if(ia>1.15&&nt>.001&&!Dt&&(R.copy(T),y=!0),H+=q,H>=(_e?.085:.045)){H=0;let qa=Math.max(0,j.y-Ke),ei=Math.exp(-qa*.48),$a=Math.hypot(_.x,_.z),ti=Math.hypot(T.x,T.z),bi=ti>.12?T.x:$a>.08?_.x:Math.sin(Y.yaw??0),ki=ti>.12?T.z:$a>.08?_.z:Math.cos(Y.yaw??0),Oi=J.clamp(.62+Fe*.48+qa*.22,.65,2.25);ve(j.x,j.z,bi,ki,Oi,ta,Qa*ei)}}else q>0&&U();L.copy(Y.base),C.copy(Y.tip),A.copy(D),k=Fe,b=Ie,M=Ct,P=Ve,z=bt,S=Tt,w=!0}else U(),w=!1}else U(),w=!1;Te(),s.visible=o.instanceCount>0,s.visible&&(O.needsUpdate=!0,B.needsUpdate=!0),u.visible=n.instanceCount>0,u.visible&&(X.needsUpdate=!0,K.needsUpdate=!0)}function We(){for(let fe of[r,s,u])fe.removeFromParent(),fe.geometry.dispose(),fe.material.dispose()}return be(),{update:Re,reset:be,dispose:We}}var Sn=48,F1=`
  vec3 lightOf(float kind) {
    if (kind < .5) return vec3(1.8,.71,.105);
    if (kind < 1.5) return vec3(.125,.86,1.76);
    return kind < 2.5 ? vec3(1.72,.033,.092) : vec3(.73,.16,1.59);
  }`,Xx=`
  attribute vec4 mark, shape, clock;
  varying vec2 vPoint, vLocal;
  varying vec4 vShape, vClock;
  void main() {
    vShape = shape;
    vClock = clock;
    vec2 p = position.xz * shape.x;
    if (shape.z < 1.5) p.y = (.5 + .5 * position.z) * shape.y;
    vLocal = p;
    vPoint = mark.xy + vec2(mark.w,-mark.z)*p.x + mark.zw*p.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint.x,${Ke+.007},vPoint.y,1.);
  }`,Kx=F1+`
  varying vec2 vPoint, vLocal;
  varying vec4 vShape, vClock;
  float wire(float d, float w) {
    float aa = min(.052,.58*fwidth(d));
    return 1.-smoothstep(max(0.,w-aa),w+aa+.002,abs(d));
  }

  // The one and two barbs still distinguish the cuts with motion reduced
  // or color absent. Only light travels. The entire strip hits at once.
  vec4 lane(vec3 tint, float lock, float hit) {
    float x = abs(vLocal.x), z = vLocal.y;
    float edge = min(vShape.x-x,min(z,vShape.y-z));
    float rail = wire(edge,.017+.021*lock);
    float bevel = exp(-max(0.,edge)*13.);
    float spine = wire(x,.011+.015*lock+.045*hit);
    float spacing = 2.65;
    float notch = mod(z+.78*x,spacing)-1.325;
    float barbs = wire(notch,.031) + step(.5,vShape.z)*wire(notch+.22,.031);
    barbs *= 1.-smoothstep(.29,.66,x/vShape.x);
    float arrow = vShape.w*vShape.y-z-.65*x;
    float wave = (1.-vClock.w)*smoothstep(0.,.035,vShape.w)*(1.-smoothstep(.97,1.,vShape.w));
    wave *= exp(-abs(arrow)*4.)+.38*exp(-abs(arrow-.62)*2.);
    float light = rail*(.72+.28*lock)+spine*(.38+.5*lock)+barbs*(.61+.36*lock);
    float seam = exp(-x*8.);
    vec3 color = tint*(.053+.13*bevel+.095*seam+light+.56*wave);
    color += vec3(1.,.93,.79)*(.55*wave+hit*(.74*seam+.22*rail));
    float alpha = .08+.061*lock+.26*bevel+.14*seam+.89*light+.5*wave+.43*hit*seam;
    return vec4(color,min(.98,alpha));
  }

  // The outer lip always marks the real radius. An engraved pair of arcs
  // burns shut inside it, leaving the center dark for feet and both lanes.
  vec4 eclipse(vec3 tint, float lock, float hit) {
    float reach = vShape.x, r = length(vLocal);
    float edge = reach-r;
    float a = abs(atan(vLocal.x,vLocal.y+.00001));
    float sector = vShape.z < 2.5 ? 1.5707963 : .7853982;
    float facet = abs(mod(a+.5*sector,sector)-.5*sector)*r;
    float diamond = wire(abs(edge-.19)+facet*1.42-.16,.021);
    float ray = wire(facet,.024)*(1.-smoothstep(.14,.5,edge));
    float ticks = abs(fract(10.185916*a+.5)-.5);
    float etch = wire(ticks,.072)*wire(edge-.083,.037);
    float rim = wire(edge,.033+.047*lock);
    float sweep = vShape.w*3.14159265-a;
    float arc = wire(edge-.185,.034)*(1.-diamond);
    float close = smoothstep(-.04,.02,sweep);
    float spark = exp(-8.*(abs(sweep)*reach+abs(edge-.185)))*(1.-vClock.w)*lock;
    float corona = exp(-max(0.,edge)*5.);
    float live = step(0.,vClock.y);
    float fissure = wire(facet+.13*abs(sin(9.*r+5.*a)),.024);
    float spokes = live*corona*fissure;
    float light = rim+.72*diamond+.36*ray+.4*etch+arc*(.19+.78*close)+spokes;
    vec3 core = mix(tint,vec3(2.1,.048,.031),step(1.5,vShape.z)*(1.-step(2.5,vShape.z))*lock);
    vec3 color = core*(.075+.29*corona+1.14*light+hit*.31);
    color += vec3(1.,.83,.72)*(spark+.25*hit*rim+.13*diamond);
    float alpha = .105+.055*lock+.31*corona+.85*light+spark+.15*hit+.14*live;
    return vec4(color,min(.96,alpha)*step(0.,edge));
  }

  void main() {
    float lock = step(0.,vClock.x);
    float hit = step(0.,vClock.y)*(1.-smoothstep(.015,.2,vClock.y))*(1.-vClock.w);
    vec3 tint = lightOf(vShape.z);
    vec4 mark = vShape.z < 1.5 ? lane(tint,lock,hit) : eclipse(tint,lock,hit);
    if (dot(vPoint,vPoint) > ${Ze*Ze} || mark.a <= 0.) discard;
    gl_FragColor = vec4(mark.rgb,mark.a*(1.-smoothstep(.015,.28,vClock.z)));
    ${ge}
  }`,Vx=F1+`
  attribute vec4 mark, shape, clock;
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    float id = mod(float(gl_InstanceID),${Sn}.);
    float age = clock.y;
    bool lane = shape.z < 1.5;
    vec2 dir = mark.zw;
    vec2 across = vec2(dir.y,-dir.x);
    vec3 p = vec3(mark.x,.021,mark.y);
    float side = mod(id,2.)*2.-1.;
    float energy = 1.-smoothstep(.02,.37,age);
    vec3 tint = lightOf(shape.z);
    if (lane && id < 2.) {
      float lift = 1.-exp(-17.*age);
      p.xz += dir*(.5+.5*position.x)*shape.y;
      p.xz += across*(side*(.046+.24*lift)+position.z*.022);
      p.y += .05+.89*lift+.1*position.y+side*.59*position.x*lift;
      vLight = vec4(tint+vec3(.66,.54,.43),.92*(1.-smoothstep(.02,.18,age)));
    } else {
      vec3 seed = fract((id+.37+shape.z*${Sn}.)*vec3(.618034,.32471,.75488));
      if (lane) {
        p.xz += dir*shape.y*seed.x;
        across *= side;
      } else {
        float a = 6.283185*seed.x;
        across = vec2(sin(a),cos(a));
        dir = vec2(-across.y,across.x);
        p.xz += across*shape.x*.94;
      }
      float speed = .62+seed.y*1.34;
      float rise = 2.23+seed.z*4.;
      float span = (.094+.27*seed.y*seed.y)*energy;
      float roll = (seed.z-.5)*.77+age*(seed.x-.51)*9.;
      float x = position.x*span;
      float y = position.y*span*.136;
      p.xz += across*(age*speed+x*sin(roll)+y*cos(roll))+dir*position.z*span*.105;
      p.y += age*(rise-10.*age)+x*cos(roll)-y*sin(roll);
      float facet = .27+abs(position.z)*1.6+.54*position.y;
      vLight = vec4(tint*max(.035,facet)+vec3(.18)*energy,energy);
    }
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,Jx=`
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    if (vPoint.y < .003 || dot(vPoint.xz,vPoint.xz) > ${Ze*Ze}) discard;
    gl_FragColor = vLight;
    ${ge}
  }`;function N0(t,e){let i=new _t,a=e?Sn:1,r=e?[-1,0,0,1,0,0,0,1,0,0,0,1,0,-1,0,0,0,-1]:[-1,0,-1,-1,0,1,1,0,1,1,0,-1];i.setAttribute("position",new ye(r,3)),i.setIndex(e?[0,3,2,0,4,3,0,5,4,0,2,5,1,2,3,1,3,4,1,4,5,1,5,2]:[0,1,2,2,3,0]);let[o,l,s]=["mark","shape","clock"].map(h=>{let m=new ot(new Float32Array(16),4,!1,a);return i.setAttribute(h,m.setUsage(xt)),m}),n=new Le({vertexShader:e?Vx:Xx,fragmentShader:e?Jx:Kx,transparent:!0,depthWrite:!1}),c=new Ae(i,n);c.name=e?"Morrow blade splinters":"Morrow blade marks",c.renderOrder=e?23:22,c.frustumCulled=!1,t.add(c);let u=0;function d(h,m,v,g,x,w,y,k,b){o.setXYZW(u,h.x,h.z,v,g),l.setXYZW(u,m<2?h.width:h.radius,x,m,w),s.setXYZW(u,y-h.lock,y-b,y-(h.until??h.at),k?1:0),u++}function p(){i.instanceCount=u*a,c.visible=u>0,u&&(o.needsUpdate=l.needsUpdate=s.needsUpdate=!0),u=0}function f(){c.removeFromParent(),i.dispose(),n.dispose()}return{add:d,flush:p,dispose:f}}function Qx(t){let e=N0(t,!1),i=N0(t,!0),a=Zx(t);function r(c,u,d,p,f){if(!c||c.broken||d>=(c.until??c.at)+.37)return;let h=u<2?c.endX-c.x:0,m=u<2?c.endZ-c.z:1,v=Math.hypot(h,m);if(v<.001)return;let g=Math.max(c.lock,f??c.lock),x=J.clamp((d-g)/Math.max(.001,c.at-g),0,1),w=c.impact??c.at;d<(c.until??c.at)+.28&&e.add(c,u,h/v,m/v,v,x,d,p,w),!p&&d>=w&&d<w+.37&&i.add(c,u,h/v,m/v,v,x,d,p,w)}function o(){e.flush(),i.flush()}function l(){o(),a.reset()}function s(c,u,d){a.update(c,u,d);let p=c?.foe?.mind?.blades;if(!p)return o();let{theft:f,echo:h,lanes:m,time:v}=p;r(f,2,v,d),r(h,3,v,d),r(m[0],0,v,d),r(m[1],1,v,d,m[0]?.at),e.flush(),i.flush()}function n(){e.dispose(),i.dispose(),a.dispose()}return l(),{update:s,reset:l,dispose:n}}var I1=4,D1=32,ey=54,Y0=0,Tl=1,_n=2,j1=3,U0=4,E1=5,Cn=6,Fl=7,W1=8,Ln=9,Il=10,Ro=11,B1=12,O1=13,q1=14,ty=[.63,.98,.43,.85,.34,.38,.54,.43,.44,.46,.26,.42,.36,.4,.48],ay=`
  attribute vec4 origin, axis, blade, motion;
  uniform vec3 hilt, span;
  uniform float reduced;
  varying vec3 vLight;
  varying vec4 vStroke;
  varying float vHeight;
  void main() {
    float u = position.x, edge = position.y, id = position.z;
    float side = mod(id,2.)*2.-1.;
    bool clampShut = axis.z == ${_n}.;
    bool broken = axis.z == ${j1}.;
    bool flawless = axis.z == ${Tl}.;
    bool bolt = axis.z == ${E1}.;
    bool parry = axis.z == ${Cn}.;
    bool rush = axis.z == ${Ro}.;
    bool wake = axis.z == ${Fl}. || rush;
    bool hitCut = axis.z == ${W1}.;
    bool missed = axis.z == ${Ln}.;
    bool locked = axis.z == ${Il}.;
    bool mBurst = axis.z == ${B1}.;
    bool mExit = axis.z == ${O1}.;
    bool airSlam = axis.z == ${q1}.;
    float variant = motion.w;
    bool isAerial = variant > .5 && variant < 1.5;
    bool isFinisher = variant > 1.5 && variant < 2.5;
    bool isMirrorExit = variant > 2.5 && variant < 3.5;
    float life = origin.w;
    float t = mix(life,.32,reduced);
    float fade = (1.-smoothstep(.33,1.,life))*(1.-.34*reduced);
    float travel = 1.-exp(-6.*t);
    float reach = clampShut ? 1.13-.65*travel : .22+travel;
    float size = abs(axis.w)*mix(1.,.77,reduced);
    vec3 right = vec3(axis.y,0.,-axis.x)*sign(axis.w);
    vec3 forward = vec3(axis.x,0.,axis.y);
    vec3 up = vec3(0.,1.,0.);
    // Real sampled blade sweep tangent (world space) for directional slashes and shard ejection.
    float hasMotion = step(.05, dot(motion.xyz, motion.xyz));
    vec3 sweepAxis = hasMotion > .5 ? normalize(motion.xyz) : normalize(right*.88 + up*(.42*side) + forward*.2);
    vec3 sweepPerp = cross(sweepAxis, forward);
    if (length(sweepPerp) < .05) sweepPerp = cross(sweepAxis, up);
    sweepPerp = normalize(sweepPerp);
    // Only the travelling highlight follows the weapon. The free spray
    // retains the blade's angle at contact, even through a fast riposte.
    if (blade.w > 0.) {
      vec3 bevel = cross(blade.xyz,forward);
      if (dot(bevel,right)<0.) bevel = -bevel;
      right = normalize(right + .72*bevel);
      up = cross(forward,right)*sign(axis.w);
    }
    vec3 p = origin.xyz;
    vec3 gold = vec3(2.7,1.14,.16);
    vec3 ice = vec3(.19,1.16,2.65);
    vec3 azure = vec3(.34,1.08,2.55);
    vec3 crimson = vec3(2.55,.14,.038);
    vLight = clampShut ? vec3(2.32,.044,.017) : hitCut ? crimson : broken ? ice : gold;
    if (wake) {
      // Twin wakes just above the glass. The length comes directly from the
      // feet, so a stopped dash or lunge cannot leak its destination.
      float arc = sin(3.14159*u);
      float start = smoothstep(.36,.92,t);
      float along = mix(start,1.,u);
      float width = (rush ? .115 : .095)*arc*(1.-.75*t);
      float offset = side*((rush ? .09 : .07)+.13*arc+.07*t);
      p += forward*(axis.w*along) + right*(offset+edge*width);
      p.y += (.07+.13*arc)*(1.-u)+.03*edge*arc;
      vLight = rush ? mix(crimson,gold,u*u) : mix(ice,vec3(1.8,1.46,.77),u*u);
      vStroke = vec4(u,edge,t,fade*(rush ? .76 : .64)*step(id,1.)*smoothstep(.0,.23,axis.w)*(1.-reduced));
    } else if (id < 2. && (mBurst || mExit)) {
      // Fast directional fractured-glass streak on mirror burst and exit.
      float lead = 1.-exp(-9.*t);
      float tail = smoothstep(.18,.95,t);
      float along = mix(tail,lead,u)*size*(mExit ? 2.15 : 1.85);
      vec3 dirS = forward;
      vec3 perpS = cross(dirS, cameraPosition - p);
      float pLen = length(perpS);
      perpS = pLen > .0001 ? perpS / pLen : up;
      float width = (.032 + .078*sin(3.14159*u))*(1.-.58*t)*(side > 0. ? 1. : .68);
      p += dirS*along + right*(side*(.08 + .14*u)) + up*(.82 + .26*side*(1.-u)) + perpS*(edge*width);
      vLight = mExit ? mix(ice, crimson, smoothstep(.25,.9,u)) : mix(ice, vec3(2.1,2.28,2.45), u);
      vStroke = vec4(u,edge,t,fade*.88);
    } else if (id < 2. && airSlam) {
      // Downward-cleaving fractured aerial slam ribbon anchored cleanly above the glass floor.
      float spread = .16 + .32*travel;
      vec3 top = up*(1.48 - .36*travel) - forward*(.38 - .10*travel);
      vec3 bot = up*.06 + forward*(.26 + .62*travel);
      vec3 spine = mix(top, bot, u);
      vec3 diveDir = normalize(bot - top);
      vec3 worldPos = p + size*(spine + right*(side*spread*(1. - .38*u)));
      vec3 wing = cross(diveDir, cameraPosition - worldPos);
      float wLen = length(wing);
      wing = wLen > .0001 ? wing / wLen : right;
      float width = (.048 + .098*sin(3.14159*u))*(1.-.56*t);
      p = worldPos + wing*(edge*width*size);
      p.y = max(p.y, .05);
      vLight = side > 0. ? mix(azure, crimson, smoothstep(.2,.85,u)) : gold;
      vStroke = vec4(u,edge,t,fade*.92);
    } else if (blade.w > 0. && id < 1.) {
      // The cold edge catches at the contact, then runs out to the tip.
      // Camera-facing width keeps the reflection visible under the glass.
      float glide = min(1.,life*(bolt ? 4.8 : locked ? 4.2 : 3.1));
      float hot = 1.-smoothstep(.47,1.,glide);
      float center = mix(blade.w,.98,glide*(2.-glide)*(1.-reduced));
      p = hilt + span*u;
      vec3 eye = cameraPosition - p;
      vec3 normal = cross(span,eye);
      float width = (parry ? .094 : locked ? .078 : .066)*hot;
      p += normal/max(.0001,length(normal))*edge*width;
      p += eye/max(.0001,length(eye))*.028;
      vLight = (bolt || parry) ? ice : locked ? vec3(2.8,1.68,.5) : gold;
      vStroke = vec4(u-center,edge,-2.,hot*fade*.94*smoothstep(.0,.1,min(u,1.-u)));
    } else if (locked) {
      float a = 2.*u-1.;
      float flash = 1.-smoothstep(.18,1.,t);
      float spanL = size*(.28+.58*travel);
      vec3 dirL = side > 0. ? normalize(forward*.72+up*.69) : normalize(right*.86+up*.32);
      vec3 perpL = cross(dirL,cameraPosition-p);
      float pLen = length(perpL);
      perpL = pLen > .0001 ? perpL/pLen : up;
      float width = (.022+.062*sin(3.14159*u))*(1.-.55*t)*size;
      p += up*.92 + forward*.24 + dirL*(a*spanL) + perpL*(edge*width);
      vLight = vec3(2.85,1.58,.44);
      vStroke = vec4(u,edge,t,fade*flash*.9*step(id,1.));
    } else if (missed) {
      // Empty-air recovery sweep: cool hollow crescent with zero hit sparks.
      // Evade slips run brighter wind-ice; pure whiffs dissipate steel-silver.
      bool slipped = axis.w < 0.;
      float arcA = (u-.5)*(slipped ? 1.55 : 2.15) + .35*t*side;
      float rad = size*(.62+.58*travel)*(side > 0. ? 1. : .86);
      float width = (.035+.092*sin(3.14159*u))*(1.-.62*t)*size;
      vec3 sweepDir = forward*cos(arcA) + right*sin(arcA);
      p += sweepDir*(rad + edge*width) + up*(.86 + .16*side*cos(arcA) - .24*t);
      vLight = slipped ? vec3(.44,1.24,1.95) : vec3(.72,.85,1.08);
      vStroke = vec4(u,edge,t,fade*(slipped ? .76 : .62)*step(id,1.));
    } else if (id < 2. && hitCut) {
      // Blade-aligned directional fractured slash: follows real 3D sweep vector.
      float a = 2.*u-1.;
      float spread = isFinisher ? 1.24 : isMirrorExit ? 1.18 : isAerial ? 1.12 : .98;
      float cutReach = (.36 + 1.06*travel)*spread;
      vec3 slashDir = isFinisher && side < 0.
        ? normalize(sweepAxis*.78 - sweepPerp*.52 + forward*.22)
        : normalize(sweepAxis + forward*(.18*(1.-a*a)));
      vec3 slashNorm = cross(slashDir, cameraPosition - p);
      float snLen = length(slashNorm);
      slashNorm = snLen > .0001 ? slashNorm / snLen : sweepPerp;
      float width = ((isFinisher ? .062 : .046) + (isFinisher ? .122 : .098)*sin(3.14159*u))*(1.-.56*t);
      p += size*(slashDir*(a*cutReach) + slashNorm*(edge*width) + sweepPerp*(side*(isFinisher ? .11 : .055)*travel) + forward*(.24*travel));
      vLight = isAerial ? (side > 0. ? mix(azure, crimson, u*.7) : vec3(2.5,1.45,.42))
             : isMirrorExit ? (side > 0. ? mix(ice, crimson, smoothstep(.2,.85,u)) : vec3(2.35,2.4,2.6))
             : isFinisher ? (side > 0. ? crimson : gold)
             : (side > 0. ? crimson : vec3(2.75,.52,.11));
      vStroke = vec4(u,edge,t,fade);
    } else if (id < 2. && (bolt || parry)) {
      // Crossed-steel angular deflection: incoming cut splits cleanly on an oblique rebound tangent.
      float a = bolt ? u : 2.*u-1.;
      float lift = bolt ? .58*a-.14*a*a : .66*a*side;
      float along = bolt ? a*(1.54+.3*side) : a*1.12;
      vec3 tangent = right*along + up*lift + forward*(.16*a*a);
      vec3 normal = normalize(up - right*(bolt ? .58 : .66*side));
      float width = (.054+.088*sin(3.14159*u))*(1.-.62*t);
      p += size*(tangent*reach + normal*(edge*width+(bolt ? side*.042 : .0)));
      vLight = bolt || side>0. ? ice : gold;
      vStroke = vec4(u,edge,t,fade);
    } else if (id < 2.) {
      // Guard / perfect parry / caught / shattered: split bevel with crisp angular rebound.
      float a = (u-.5)*2.48 + .71*t - .19;
      float bend = sin(a), sweep = cos(a);
      float r = reach*(1.+.07*bend);
      float width = (flawless ? .25 : .22)*(.38+.62*sin(u*3.14159));
      float rim = r+width*edge;
      vec3 arc = right*(1.16*sweep)+up*bend+forward*(.42*bend+.24*sweep);
      p += size*(side*arc*rim+forward*travel*.39);
      if (flawless && side > 0.) vLight = ice;
      vStroke = vec4(u,edge,t,fade);
    } else {
      // Directional fractured glass filaments following actual blade motion or deflection tangent.
      vec3 seed = fract((id+.37)*vec3(.75488,.32472,.61803));
      float angle = (seed.x-.5)*2.25;
      float speed = .72+1.62*seed.z;
      float age = max(0.,t-.125*seed.y);
      float time = max(0.,age-(1.-u)*(.034+.14*seed.y));
      float radial = 1.-exp(-4.2*time);
      vec3 ejection = right*(side*cos(angle)) + up*sin(angle)
        + forward*(.29+1.52*(seed.y-.5));
      if (mBurst || mExit) {
        p.y += .72;
        ejection = forward*(1.25+1.15*seed.z) + right*(side*(.16+.34*seed.x)) + up*(.44*(seed.y-.35));
        vLight = mExit && seed.z < .45 ? crimson : ice;
      } else if (airSlam) {
        ejection = forward*(.72+.95*seed.z) + right*(side*(.52+.72*seed.x)) + up*(.35+.85*seed.y);
        vLight = seed.z < .45 ? azure : crimson;
      } else if (bolt || parry || flawless) {
        // Deflection throws a tight angular rebound fan along the glancing tangent (not radial).
        ejection = right*(.56+.78*seed.x)*(bolt ? 1. : side) + up*(.78*seed.y-.18) + forward*(.18+.52*seed.z);
        vLight = (bolt || parry || seed.z < .55) ? ice : gold;
      } else if (hitCut) {
        // Impact shards follow the real 3D blade sweep vector + forward follow-through.
        ejection = sweepAxis*(.78+.98*seed.z) + forward*(.62+.86*seed.x) + sweepPerp*(side*(.18+.44*seed.y));
        if (isAerial) vLight = seed.z < .55 ? azure : vec3(2.6,1.35,.32);
        else if (isMirrorExit) vLight = seed.z < .5 ? ice : crimson;
        else if (isFinisher) vLight = seed.z < .4 ? gold : crimson;
        else vLight = seed.z < .3 ? vec3(2.85,.62,.12) : crimson;
      }
      p += size*ejection*speed*radial;
      p.y += size*time*(1.72+seed.x-4.9*time);
      vec3 tangent = ejection*(4.2*speed*(1.-radial));
      tangent.y += 1.72+seed.x-9.8*time;
      vec3 normal = cross(tangent,cameraPosition-p);
      float width = (.011+.042*seed.y*seed.y)*(.09+.91*u);
      p += normal/max(.0001,length(normal))*edge*width*size;
      if ((flawless && seed.z < .45) || (parry && seed.z < .8)) vLight = ice;
      float heat = smoothstep(.0,.07,age)*(1.-smoothstep(.38+.22*seed.x,1.,age));
      vStroke = vec4(u,edge,-1.,heat*fade);
    }
    vHeight = p.y;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,iy=`
  varying vec3 vLight;
  varying vec4 vStroke;
  varying float vHeight;
  float line(float d, float width) {
    float aa = min(.21,.55*fwidth(d));
    return 1.-smoothstep(max(.0,width-aa),width+aa,abs(d));
  }
  void main() {
    float u = vStroke.x, d = vStroke.y, age = vStroke.z;
    float alpha = vStroke.w*smoothstep(.02,.14,vHeight);
    vec3 pearl = vec3(2.6,2.34,1.77);
    vec3 col;
    if (age >= 0.) {
      float bevel = exp(-5.1*abs(d));
      float seam = line(d,.044);
      float split = abs(fract(7.*u+.33*d)-.5);
      float glass = line(d+.37+.28*split,.036);
      float prism = line(d-.24,.019);
      float glint = exp(-18.*abs(u-.09-1.35*age));
      float ray = exp(-11.*abs(d))*glint;
      float facet = max(0.,1.-abs(d+.23)/.27)*split;
      col = vLight*(bevel+.7*facet+ray) + pearl*(seam+.29*glass+glint)
          + vec3(.24,.92,1.97)*prism;
      float light = .65*bevel+.41*glass+.45*prism+facet+seam+ray;
      alpha *= min(.95,light)*smoothstep(.0,.18,min(u,1.-u));
    } else if (age < -1.5) {
      float catchLight = exp(-16.*abs(u));
      float core = line(d,.102);
      float halo = exp(-4.4*abs(d));
      col = mix(vLight,pearl,core)*(.63+1.04*catchLight);
      alpha *= min(1.,core+.68*halo)*(.25+.75*catchLight);
    } else {
      float core = line(d,.27*u);
      float spark = exp(-11.*abs(u-.88));
      col = vLight*(.36+u)+pearl*(.6*core+spark);
      alpha *= min(1.,core+.6*exp(-4.*abs(d)))*u*(1.-smoothstep(.87,1.,u));
    }
    gl_FragColor = vec4(col,alpha);
    ${ge}
  }`;function ry(){let t=new _t,e=[],i=[];for(let a=0;a<2+ey;a++){let r=a<2?D1:5;for(let o=0;o<=r;o++){let l=e.length/3;e.push(o/r,-1,a,o/r,1,a),o&&i.push(l-2,l-1,l,l,l-1,l+1)}}t.setIndex(i),t.setAttribute("position",new ye(e,3));for(let a of["origin","axis","blade","motion"])t.setAttribute(a,new ot(new Float32Array(4*I1),4).setUsage(xt));return t}function oy(t){let e=ry(),{origin:i,axis:a,blade:r,motion:o}=e.attributes,l={value:0},s={value:new me},n={value:new me},c=new me,u=new me,d=new me,p=!1,f=1,h=0,m=1,v=new Le({vertexShader:ay,fragmentShader:iy,uniforms:{reduced:l,hilt:s,span:n},side:$e,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:xa}),g=new Ae(e,v);g.name="Morrow split corona",g.frustumCulled=!1,g.renderOrder=18,t.add(g);function x(){g.visible=!1,e.instanceCount=0,p=!1,d.set(0,0,0),f=1,h=0,m=1}function w(L,C,A,R,_,D=0){let T=C.x-L.x,I=C.z-L.z,j=Math.hypot(T,I),E=j?T/j:Math.sin(C.yaw),O=j?I/j:Math.cos(C.yaw),B=A===Y0||A===Tl||A===_n?Math.min(j*.5,.59):0;y(L.x+E*B,_,L.z+O*B,E,O,A,R,D)}function y(L,C,A,R,_,D,T,I=0){e.instanceCount===I1&&(i.array.copyWithin(0,4),a.array.copyWithin(0,4),r.array.copyWithin(0,4),o.array.copyWithin(0,4),e.instanceCount--);let j=e.instanceCount++;if(i.setXYZW(j,L,C,A,0),a.setXYZW(j,R,_,D,T),r.setXYZW(j,0,0,0,0),f<=.14&&d.lengthSq()>.01?o.setXYZW(j,d.x,d.y,d.z,I):o.setXYZW(j,0,0,0,I),D===Il){let X=n.value,K=X.lengthSq();if(K>=.01&&K<=9&&Math.hypot(s.value.x-L,s.value.z-A)<=1.85){let F=Math.sqrt(K);r.setXYZW(j,X.x/F,X.y/F,X.z/F,.42)}return}if(D<U0||D>Cn)return;let E=n.value,O=E.lengthSq();if(O<.01)return;c.set(L,C,A).sub(s.value);let B=c.dot(E)/O;if(B<=0||B>=1||c.addScaledVector(E,-B).lengthSq()>1e-6)return;let H=Math.sqrt(O);r.setXYZW(j,E.x/H,E.y/H,E.z/H,B)}let k=L=>Number.isFinite(L),b=(L,C)=>Number.isFinite(L)?L:C,M=(L,C,A)=>L.some(R=>Math.hypot(R.x-C,R.z-A)<.05);function P(L,C,A){if(A?.mirrorExit||L?.cast?.move?.mirrorExit===!0)return 3;if(A?.airPursuit||A?.airborne||A?.slam)return 1;let R=Pn(L,C,null);return R===po?3:R===Ko?1:R===es||A?.heavy||A?.fullLunge?2:R===ao?4:m<=.06&&h>0?h:0}function z({events:L,hero:C,boss:A,foe:R},_,D){if(A?.base&&A.tip&&!A.bare&&k(A.base.x)&&k(A.base.y)&&k(A.base.z)&&k(A.tip.x)&&k(A.tip.y)&&k(A.tip.z)){if(s.value.copy(A.base),n.value.subVectors(A.tip,A.base),p&&_>0){c.subVectors(A.tip,u);let F=c.length();F>.02&&F<3?(d.copy(c).divideScalar(F),f=0):F>=3&&(d.set(0,0,0),f=1)}u.copy(A.tip),p=!0}else n.value.set(0,0,0),p=!1,d.set(0,0,0),f=1;_>0&&(f+=_,m+=_);let T=R?.mind;if(T?.cast?.move||T?.airPursuit?.active||T?.aerial||T?.execution||T?.final){let F=Pn(T,A,null);h=F===po?3:F===Ko?1:F===es?2:0,m=0}if(!g.visible&&!L.length)return;l.value=+!!D;let I=0,j=!0;for(let F=0;F<e.instanceCount;F++){let Z=i.getW(F)+_/ty[a.getZ(F)];Z>=1||(i.copyAt(I,i,F).setW(I,Z),a.copyAt(I,a,F),r.copyAt(I,r,F),o.copyAt(I++,o,F))}e.instanceCount=I;let E=F=>!F.actor||F.actor!==A&&!F.actor.rival&&(!C||F.actor===C),O=F=>F.kind==="morrow"&&F.cue==="slam"&&!F.reversed&&!T?.aerial&&!T?.execution&&(F.airPursuit==="slam"||T?.cast?.move?.airPursuit==="slam"||T?.cast?.move?.slam===!0||T?.airPursuit?.active?.stage==="airSlam"),B=L.find(O)??null,H=[],X=[],K=!1;for(let F of L){if(F.kind==="parry"&&E(F)){let Z=b(F.x,C?.x),N=b(F.z,C?.z);if(k(Z)&&k(N)&&!M(X,Z,N)){X.push({x:Z,z:N});let $=k(F.x)&&k(F.z)?F:{x:Z,z:N};w($,A,F.perfect?Tl:Y0,F.perfect?1.46:.81,b(F.y,1.23),4)}}if(F.kind==="hurt"&&E(F)){let Z=b(F.x,C?.x),N=b(F.z,C?.z);if(k(Z)&&k(N)&&!M(H,Z,N)){H.push({x:Z,z:N});let $=A&&k(A.x)&&k(A.z),G=k(F.yaw)?Math.sin(F.yaw):$?Z-A.x:0,V=k(F.yaw)?Math.cos(F.yaw):$?N-A.z:1,le=Math.hypot(G,V),ie=b(A?.yaw,0),U=P(T,A,F),te=U===2||U===3?1.22:U===1?1.12:F.fullLunge||F.heavy?1.18:.86;y(Z,b(F.y,1.15),N,le>.001?G/le:Math.sin(ie),le>.001?V/le:Math.cos(ie),W1,te,U)}}if(F.kind==="morrow"){if(F.cue==="airReverse"&&w(F,A,Tl,1.25,F.y+1,4),F.cue==="caught"&&w(F,C,_n,.86,1.23,2),F.cue==="shatter"&&w(F,C,j1,1.12,F.y||1.23,4),F.cue==="brace"&&w(F,C,U0,.48,F.y,4),F.cue==="deflect"&&w(F,C,E1,F.side<0?-.75:.75,F.y,4),F.cue==="turnblade"&&w(F,C,Cn,1.06,F.y,4),F.cue==="quickstep"&&!D){let Z=b(F.x,A?.x),N=b(F.z,A?.z),$=b(F.yaw,b(A?.yaw,0));k(Z)&&k(N)&&y(Z,b(F.y,.08),N,Math.sin($),Math.cos($),Fl,0,0)}if(F.cue==="castLock"){let Z=b(F.x,A?.x),N=b(F.z,A?.z),$=b(F.yaw,b(A?.yaw,0));k(Z)&&k(N)&&y(Z,b(F.y,.08),N,Math.sin($),Math.cos($),Il,F.fullLunge?1.05:.74,P(T,A,F))}if(F.cue==="swing"&&F.fullLunge&&!D){let Z=b(F.x,A?.x),N=b(F.z,A?.z),$=b(F.yaw,b(A?.yaw,0));k(Z)&&k(N)&&y(Z,b(F.y,.08),N,Math.sin($),Math.cos($),Ro,0,2)}if(F.cue==="whiff"||F.cue==="evade"){if(F.cue==="evade"&&(K=!0),F.cue==="whiff"&&B&&(F.slam||F.airPursuit==="slam"||T?.cast?.move?.slam===!0||T?.cast?.move?.airPursuit==="slam"))continue;let Z=b(F.x,A?.x),N=b(F.z,A?.z),$=b(F.yaw,b(A?.yaw,0));if(k(Z)&&k(N)){let G=F.fullLunge?1.24:F.lunge?1.08:.92;y(Z,b(F.y,.08),N,Math.sin($),Math.cos($),Ln,F.cue==="evade"?-G:G,0)}}if(F.cue==="mirrorBurst"){let Z=b(F.x,A?.x),N=b(F.z,A?.z);if(k(Z)&&k(N)){let $=Number.isInteger(F.pane)&&F.pane>=0&&F.pane<He?dt(F.pane):null,G=$?$.x-Z:Math.sin(b(A?.yaw,0)),V=$?$.z-N:Math.cos(b(A?.yaw,0)),le=Math.hypot(G,V);y(Z,b(F.y,.08),N,le>.001?G/le:0,le>.001?V/le:1,B1,Math.min(2.2,Math.max(.9,le*.38)),3)}}if(F.cue==="egress"){let Z=Number.isInteger(F.pane)&&F.pane>=0&&F.pane<He?dt(F.pane):null,N=b(F.x,Z?.x??A?.x),$=b(F.z,Z?.z??A?.z),G=k(Z?.yaw)?Z.yaw:b(F.yaw,b(A?.yaw,0));k(N)&&k($)&&y(N,b(F.y,.08),$,Math.sin(G),Math.cos(G),O1,1.35,3)}}}if(B&&!H.length&&!X.length&&!K){let F=b(B.x,A?.x),Z=b(B.z,A?.z),N=b(B.yaw,b(A?.yaw,0));k(F)&&k(Z)&&y(F,Math.max(.08,b(B.y,.12)),Z,Math.sin(N),Math.cos(N),q1,1.18,1)}for(let F=0;F<e.instanceCount;F++){let Z=a.getZ(F);if(Z!==Fl&&Z!==Ro&&Z!==Ln&&Z!==Il){j=!1;continue}if(Z!==Fl&&Z!==Ro||!A||!k(A.x)||!k(A.z)||R&&R.mind.stage!==(Z===Ro?"cast":"footwork"))continue;let N=A.x-i.getX(F),$=A.z-i.getZ(F),G=N*a.getX(F)+$*a.getY(F);a.setW(F,Math.max(a.getW(F),G))}e.setDrawRange(0,D||j?D1*12:1/0),g.visible=e.instanceCount>0,g.visible&&(i.needsUpdate=a.needsUpdate=r.needsUpdate=o.needsUpdate=!0)}function S(){g.removeFromParent(),e.dispose(),v.dispose()}return x(),{update:z,reset:x,dispose:S}}var An={awaken:[.08,1.18],duel:[1.34,1.36],warn:[2.78,.54],feint:[3.4,.36],predict:[3.84,.73],caught:[4.65,.49],shatter:[5.22,.85],swing:[6.15,.57],pulse:[6.8,1.38],win:[8.26,1.72],loss:[10.06,1.21],vanish:[11.35,.55],reflections:[11.98,.66],tell:[12.72,.46],fracture:[13.26,.68],reversal:[14.02,1.18],drawGlass:[15.28,.98],seal:[16.34,.32],shear:[16.74,.42],cleave:[17.24,.63],usurp:[17.95,1],shed:[19.03,.42],forge:[19.53,.68],ingress:[20.29,.58],egress:[20.95,.8],recall:[21.83,.84],release:[22.75,.44],execution:[23.27,.65],commit:[24,.32],catch:[24.4,.23],clinch:[24.71,.38],turnback:[25.17,.62],slam:[25.87,.77],foresee:[26.72,1.34],vision:[28.14,1.45],toll:[29.67,1.37],rewind:[31.12,.98],survive:[32.18,.82],plunge:[33.08,1.16],restore:[34.32,1.39],airDraw:[35.79,.52],airLock:[36.39,.19],airCut:[36.66,.34],airReverse:[37.08,.63],airRuin:[37.79,.43],airLand:[38.3,.3],airCrash:[38.68,.64],perfectStart:[39.4,.85],perfectDraw:[40.33,.34],perfectLock:[40.75,.17],perfectCut:[41,.39],perfectGap:[41.47,.42],perfectTrap:[41.97,.62],perfectEnd:[42.67,.9],pass:[43.65,.94],rift:[44.67,1.56],jump:[46.31,.37],dash:[46.76,.52],miss:[47.36,.82],fall:[48.26,1.48],gate:[49.82,.74],through:[50.64,1.18],land:[51.9,1.08],lift:[53.06,1.84],collision:[54.98,1.96],hush:[57.02,.54],wind:[57.64,2.2],turn:[59.92,.98],strike:[60.98,.73],heartbeat:[61.79,.59],ascent:[62.46,1.55],depth:[64.09,1.39],bow:[65.56,.76],crack:[66.4,.32],scatter:[66.8,.39],collapse:[67.27,1.1],huntVanish:[68.45,.53],huntSplit:[69.06,.91],huntPortal:[70.05,.78],huntWarn:[70.91,.48],huntCut:[71.47,.5],huntClash:[72.05,.94],huntEvade:[73.07,.57],huntHit:[73.72,.69],deflect:[74.49,.57],bind:[75.14,.67],riposte:[75.89,1.07]},H0={pass:.25,rift:.36,jump:.16,dash:.26,miss:.18,fall:.22,gate:.26,through:.29,land:.35,lift:.21,collision:.38,hush:.17},Z0=.18;function ly(t){let e=[],i=0,a=0;function r(){for(let s of e)s.setTargetAtTime(0,t.ctx.currentTime,.045);e.length=i=a=0}function o(s){Object.hasOwn(H0,s)&&((s==="land"||s==="hush"||s==="miss")&&r(),t.audible&&t.levels.effects&&t.hall.play(s,H0[s]))}function l(s,n){if(!t.audible||!t.levels.effects)return r();if(s<=0)return;let c=n>.01?Math.min(1,n):0;if(Math.abs(c-a)>.01||!c&&a){a=c;for(let p of e)p.setTargetAtTime(Z0*c,t.ctx.currentTime,.064)}if(i-=s,i>0||!c)return;let u=.72+.43*c,d=t.hall.play("wind",Z0*c,u);d&&(e.length===2&&e.shift().setTargetAtTime(0,t.ctx.currentTime,.064),e.push(d)),i=An.wind[1]*.5/u}return{cue:o,update:l,reset:r}}var Qi={easy:{hp:1900,guard:20,read:76,commit:24,strike:34,damage:104,power:1,pace:4.45},hard:{hp:2250,guard:16,read:56,commit:18,strike:30,damage:132,power:1.18,pace:5.05},nightmare:{hp:2600,guard:13,read:42,commit:13,strike:28,damage:166,power:1.42,pace:5.7}},sy=[{clip:"combo_attack_01_02",hold:.086,at:.274},{clip:"attack_up_floor_to_air_02",hold:.075,at:.366},{clip:"combo_attack_01_03",hold:.04,at:.19}],ny={x:0,z:0},lr=5.2,To=.83,ur=(t,e,i,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:i,...a});function $1(t,e){let i=(e?.z||0)*ce(t)-(e?.x||0)*re(t);return i<-.34?0:i>.34?2:1}function X0(t,e){let{x:i,z:a,yaw:r}=t.roll;t.roll=null;let o=e.x-i,l=e.z-a,s=ze(o,l);if(s<.45)return;let n=$1(r,{x:o/s,z:l/s})-1;t.repeats=n&&n===t.side?t.repeats+1:1,t.side=n}function cy(t,e,i){let a=i.action;a?.id==="roll"||a?.id==="dash"?(t.roll&&t.roll.start!==a.start&&X0(t,i),t.roll||(t.roll={start:a.start,x:i.x,z:i.z,yaw:t.split?.yaw??ee(i,e)})):t.roll&&X0(t,i)}function G1(t,e,i){let a=ze(e.x,e.z),r=i-lr-3;if(a>r){let n=ee(e,ny),c=vh(ne((a*a+lr*lr-i*i)/(2*a*lr),-1,1))-To,u=a<i-lr?mt-2*To*((a-r)/3):Math.min(mt-2*To,c);t.yaw=n+ne(ht(n,t.yaw),-u,u)}let o=(e.z-t.lastZ)*ce(t.yaw)-(e.x-t.lastX)*re(t.yaw);t.drift=t.drift*.9+ne(o*1.5,-.12,.12),t.lastX=e.x,t.lastZ=e.z;let l=ne(t.lead+t.drift,-1.34,1.34),s={x:e.x-re(t.yaw)*l,z:e.z+ce(t.yaw)*l};qe(s,i);for(let n=0;n<3;n++){let c=t.yaw+(1-n)*To,u=t.points[n];u.startX=u.x=e.x+lr*ce(c),u.startZ=u.z=e.z+lr*re(c),u.yaw=ee(u,s),u.targetDistance=oe(u,s),u.length=u.targetDistance+4.5}}function uy(t,e){let i=e.x-t.startX,a=e.z-t.startZ,r=ce(t.yaw),o=re(t.yaw),l=r*i+o*a;return l>=0&&l<=t.length&&Math.abs(i*o-a*r)<=t.halfWidth}function dy(t,e,i){let a=e.mind,r=Qi[t.rules.tier],o=(p,f)=>vo(t.state.seed,a.splits,"morrow-"+p,f),l=o("attack",3),s=t.rules.tier==="easy"?null:a.escapeLane,n=s??o("body",3),c=t.rules.tier==="nightmare"&&a.splits>0&&(a.splitParried||s!=null),u=a.splitParried||c?12:0,d=a.split={stage:"vanish",frame:0,progress:0,locked:i.locked,lastX:i.x,lastZ:i.z,drift:0,origin:{x:e.x,z:e.z},yaw:ee(i,e),real:n,bait:c?(n+1+o("decoy",2))%3:-1,lead:a.repeats>=2?a.side*1.12:0,times:{vanish:38,rise:46,read:r.read+o("breath",16)-6*a.splits,commit:r.commit+u,strike:r.strike},points:[0,1,2].map(p=>({move:(p+l)%3,halfWidth:p===1?1.65:t.rules.tier==="easy"?2.58:2.68}))};G1(d,i,t.rules.ring),a.splits++,a.recording=a.flying=a.chain=null,a.read=a.serial,e.solid=e.present=!1,e.stun=e.y=e.trail=0,i.target=null,i.locked=!1,ur(t,e,"vanish")}function py(t,e){let i=e.x-t.lastX,a=e.z-t.lastZ;if(ze(i,a)<1.55)return null;let r=1/0,o=null;for(let l=0;l<3;l++){let s=t.yaw+(1-l)*To,n=Math.abs(i*re(s)-a*ce(s));n<r&&(r=n,o=l)}return o}function fy(t,e,i,a){let r=e.mind,o=Qi[t.rules.tier],l=a.points[a.real];e.solid=e.present=!0,e.y=0,i.target=e.id,i.locked=a.locked,r.split=null;let s=i.action?.id==="guard"&&i.clock-i.action.start<=t.rules.parryWindow,n=s&&i.action.lane===a.real,c=s&&!n,u=n&&i.clock-i.action.start<=7*t.tick+1e-9,d=c?Math.round(o.damage*.4):o.damage,p=uy(l,i)?Mr(t,i,{source:e,power:d,parry:n,perfect:u}):"miss";if(t.result)return;r.splitParried=p==="parried",r.escapeLane=p==="miss"||p==="evaded"||p==="immune"?py(a,i):null,p==="evaded"&&ur(t,e,"evade");let f=r.splitParried?ps(r,Vr(r.panes,i,e,h=>!!h.move)):-1;ur(t,e,r.splitParried?"reversal":"fracture",{pane:f,copies:a.points.filter(h=>h!==l&&!h.spent).map(({x:h,z:m})=>({x:h,z:m}))}),r.splitParried||(r.followThrough=e.clock+.28),r.resumed=i.clock,r.wait=e.clock+(p==="hurt"?.48:.32)}var hy={vanish:"rise",rise:"read",read:"commit",commit:"strike"};function my(t,e,i){let a=e.mind.split;a.frame++,a.frame>=a.times[a.stage]&&a.stage!=="strike"&&(a.stage=hy[a.stage],a.frame=0,a.stage==="rise"&&ur(t,e,"reflections"),a.stage==="commit"&&ur(t,e,"tell",{pan:a.real-1}),a.stage==="strike"&&ur(t,e,"swing"));let{stage:r,points:o,frame:l}=a,s=a.progress=l/a.times[r];if(r==="vanish"){ae(e,"parry_l",Math.min(.34,l*t.tick)),e.y=-2.26*Ce(s*1.2);return}(r==="rise"||r==="read")&&G1(a,i,t.rules.ring);let n=r==="rise",c=r==="strike";for(let d of o){let p=sy[d.move];if(d.y=n?-2.26*(1-Ce(s)):0,d.clip=p.clip,d.trail=0,d.spent)continue;let f=r==="commit"&&d===o[a.bait];if(c||f){let h=f?Math.min(a.times.strike,a.times.commit-1):a.times.strike,m=(d.targetDistance-1.45)*Ce(l/h);d.x=d.startX+m*ce(d.yaw),d.z=d.startZ+m*re(d.yaw),d.trail=l>.27*h?1:0,d.time=Math.max(p.hold,p.at-(h-l)*t.tick),f&&l===h&&(d.spent=!0,ur(t,e,"decoy",{copies:[{x:d.x,z:d.z}],pan:a.bait-1}))}else d.time=n?Math.min(p.hold,l*t.tick):p.hold}let u=o[a.real];e.x=u.x,e.z=u.z,e.y=u.y,e.yaw=u.yaw,e.trail=u.trail,ae(e,u.clip,u.time),c&&s>=1&&fy(t,e,i,a)}var vy=new Set(["guard","roll","counter","hurt"]),ms=t=>!!t&&t.id!=="ult"&&!vy.has(t.id)&&(t.id!=="dash"||!!t.hits?.length),N1=t=>!!(t.air??t.aerial??t.airborne);function gy(t){let e=t.frames;if(!e?.length||!t.hits?.length)return;if(t.hits[0].reach>6||t.hits[0].bolt){t.forwardTravel=0;return}let i=e[0],a=ce(i.yaw??0),r=re(i.yaw??0),o=0;for(let l of t.hits){let s=e[Math.min(l.frame,e.length-1)],n=ne((s.x-i.x)*a+(s.z-i.z)*r,0,3.2);l.travel=n,n>o&&(o=n)}t.forwardTravel=o}function Y1(t,e,i,a){e.hits.length&&(gy(e),pd(t,e,i,a),Nv(t,e),t.memory.push(e),t.memory.length>6&&t.memory.shift())}function U1(t,e,i,a){let r={frame:e.frames.length-1,reach:i.reach,heavy:i.heavy};if(a){let{hand:o,index:l,skill:s,finisher:n,count:c}=a;r.bolt={hand:o,index:l,skill:s,finisher:n,count:c},r.heavy||=!!n}i.defended&&(r.defended=!0),e.hits.push(r),e.damage+=i.damage??0,i.landed&&e.outcome!=="blocked"&&(e.outcome="hit"),e.serial||(e.serial=++t.serial)}function xy(t,e,i,a){let{projectile:r}=e,o=t.flying;if(o){if(r?.start===o.start){let l=o.frames.at(-1);if(o.frames.push({...l,tick:a.state.frame,time:l.time+a.tick}),t.shotMarker&&U1(t,o,t.shotMarker),!r.impact||r.nextShot)return}Y1(t,o,e,i),t.flying=null}}function yy(t,e,i){let{mind:a}=e,r=i.ultimate,o=a.ultimateRecording;if(!o){if(r?.target!==e.id||a.targetPhase===2)return;let x=t.events.find(w=>w.unit===i.id&&w.kind==="charge");if(!x)return;o=a.ultimateRecording={id:"ult",start:i.clock,weapon:i.weapon,secondary:i.secondary,paired:r.paired,hybrid:x.hybrid,technique:x.technique,count:x.count,marks:x.marks,air:N1(r),range:oe(e,i),frames:[],hits:[],outcome:"hit",origin:{x:r.center?.x??e.x,z:r.center?.z??e.z,yaw:i.yaw}}}let{clip:l,time:s,pitch:n,loop:c,trail:u,x:d,y:p,z:f,yaw:h}=i,m=i.shown??i.weapon,v=o.frames.length,g={clip:l,time:s,pitch:n,loop:c,trail:u,x:d,y:p,z:f,yaw:h,weapon:m};r?.echoes?.length&&(g.doubles=r.echoes.map(x=>({x:x.x-o.origin.x,z:x.z-o.origin.z,y:x.y,yaw:x.yaw,clip:x.clip,time:x.time,pitch:x.pitch,loop:x.loop,trail:x.trail,weapon:x.shown??x.weapon,secondary:x.secondary,opacity:x.opacity}))),o.frames.push(g);for(let x of t.events){if(x.unit!==i.id||x.skill&&x.skill!=="ult"||x.technique&&x.technique!==o.technique)continue;if(x.kind==="skillAudio"||x.kind==="arrow"||x.kind==="split"||x.kind==="dive"){let{unit:k,x:b,y:M,z:P,...z}=x;(g.events??=[]).push(z);continue}if(x.kind!=="cut"&&x.kind!=="bolt"&&x.kind!=="finish")continue;let w=x.kind==="finish",y={frame:v,kind:x.kind,weapon:x.weapon??m,index:x.index,echo:x.echo,reach:oe(i,e),heavy:w||!!x.finisher,final:w};x.kind==="bolt"&&(y.bolt={hand:x.hand,index:x.index,skill:"ult",finisher:x.finisher,count:x.count}),o.hits.push(y)}r||(a.ultimateRecording=null,o.hits.at(-1)?.final&&(o.serial=++a.serial,pd(a,o,i,e)))}function Rn(t,e,i){let a=e.mind,r=i.action,o=a.recording;if(o&&(o.start!==r?.start||o.weapon!==i.weapon||o.id!==r.id)&&(i.projectile?.start===o.start?a.flying=o:Y1(a,o,i,e),o=a.recording=null),xy(a,i,e,t),(i.ultimate||a.ultimateRecording)&&yy(t,e,i),!ms(r)||r.start<=a.resumed)return Gv(a,t,i);if(o||(o=a.recording={id:r.id,start:r.start,range:oe(e,i),weapon:i.weapon,secondary:i.secondary,air:N1(r),frames:[],hits:[],outcome:"miss",serial:0,damage:0,lead:a.book?.steps??[]},a.book&&(a.book.steps=[])),o.frames.push(Zd(t,i)),!a.marker)return;let l=t.events.find(s=>s.unit===i.id&&s.kind==="bolt"&&s.skill===r.id);U1(a,o,a.marker,l)}function wy(t,e){let{memory:i}=t,a=t.recording?.serial?t.recording:null,r=a??i.at(-1);if(!r||e-r.start>2.8||r.serial<=t.read||t.phase<1)return null;let o=a?i.at(-1):i.at(-2);if(o&&pi(o,r)&&r.start-o.start<=4.2&&r.pane>=0&&At(t,r))return r;for(let l=i.length-(a?2:3);l>=0;l--){let s=i[l],n=i[l+1];if(!(n.pane<0||!At(t,n)||!pi(s,r))&&!(n.start-s.start>3.6))return n}return null}var ya={easy:16,hard:12,nightmare:9},vs=new Map;function kc(t,e){vs.set(t.clip,{move:t,range:t.range??e}),t.air&&kc(t.air,e)}for(let t of Bf)for(let[e,i]of Object.entries(t.moves))e!=="ult"&&kc(i,t.range);for(let t of Object.values(Of))for(let e of t)kc(e,e.skill.ranged?23:3.9);var H1=(t,e)=>t.skill.style==="cyclone"||e>=4.8&&t.skill.style!=="lance";function K0(t,e,i,a){let{move:r}=vs.get(e.clip)??{},o=t.action,l=!!o?.slash&&i>6,s=a==="bolt"||e.ranged||i>=20||l,n=!s&&(r?H1(r,i):o?.id==="sweep"||o?.id==="sky"&&o.next>0);return{ranged:s,area:n}}function by(t,e,i,a){let{move:r,range:o}=vs.get(t.clip);if(r.support)return null;let l=a?i-t.start:t.time,s=a?t.index:e.next,n=r.steps?.[e.section+1];n&&r.hits[s]?.at>=n&&s--,r.controls?.taps&&s>0&&l<r.skill.pauses[s-1]+.06&&s--,s=Math.min(s,r.hits.length-1);let c=r.hits[s];if(!c?.power)return null;let u=r.skill.shots?.includes(s),d=!!(u||t.ranged||r.skill.ranged),p=s===r.hits.length-1&&(e.id!=="attack"||c.power>40),f=!d&&H1(r,o),h=r.skill?.charge>0;return{index:s,seconds:c.at-l,range:u?23:o,ranged:d,heavy:p,area:f,charged:h}}function ky(t,e,i,a){let{id:r,hits:o,next:l,phase:s}=a,n=i.clock-a.start,c=t.content.weapons.get(i.weapon),u=t.rules.ring*2;if(o?.length){let f=Math.min(l,o.length-1),h=o[f],m=c.ranged||h.range>6&&!h.kind;return{index:f,seconds:h.at-n,ranged:m,range:h.range??u,heavy:h.kind==="heavy",area:!m&&r==="sky"&&f>0}}let d=c.moves.get(r);if(!d)return null;if(d.perfectStart){let f=c.ranged||r==="lastLight",h=a.impact??a.release??Math.max(n+.1,d.perfectStart),m=a.release==null||a.release>=.18;return{seconds:h-n,ranged:f,heavy:m||(a.power??0)>.55,charged:m,area:!f,range:c.ranged?u:f?14:4.35}}if(a.impact!=null)return{seconds:a.impact-n,range:a.second==null?2.84:3.14,heavy:a.second!=null};if(c.ranged)return{seconds:(a.spin==null?.145:a.spin+.24+Math.max(0,l-1)*.056)-n,range:u,ranged:!0};if(a.phaseStart!=null){let f=s!=="cut";return{seconds:a.phaseStart+.23-i.clock,ranged:f,range:f?s==="slide"?3.2:14:2.62}}if(a.landAt!=null){let f=a.shotStart!=null;return{seconds:(f?a.shotStart+.22:.25)-n,ranged:f,range:f?14:2.65}}let p=a.slash;if(p&&p.hit==null){let f=(e.x-p.x)*p.dx+(e.z-p.z)*p.dz,h=(e.x-p.x)*p.dz-(e.z-p.z)*p.dx;return Math.abs(h)>1.42||f<p.travel-.34||f>d.range?null:{seconds:(f-p.travel)/23,ranged:!0,range:d.range,x:p.x,z:p.z,yaw:Fi(p.dx,p.dz)}}return d.rotation&&a.release!=null?{seconds:a.release+.47-n,range:2.8,heavy:!0}:null}function V0(t,e,i,a){if(!e)return null;let r=e.phaseStart??e.shotStart??e.second??e.spin??null;return t?.start===e.start&&t.weapon===i&&t.id===e.id&&t.branch===r?t:{start:e.start,id:e.id,weapon:i,first:a,branch:r}}function J0(t,e,i,a,r,o){if(!a)return null;let l=e.ticks-a.first;if(l<ya[t.rules.tier])return null;let s=o?r:i.action,n=vs.has(r.clip)?by(r,s,i.clock,o):!o&&ky(t,e,i,s);if(!n)return null;let c=Math.ceil(n.seconds/t.tick-1e-7);return c<-12?null:{start:a.start,weapon:a.weapon,id:a.id,age:l,eta:c,index:n.index??s.next,recent:c<=0,ranged:!!n.ranged,heavy:!!n.heavy,area:!!n.area,charged:!!n.charged,range:n.range,x:n.x??r.x,z:n.z??r.z,yaw:n.yaw??r.yaw,air:r.y>.45||!!s.aerial}}function zy(t,e,i,a){if(i.ranged&&a.swing?.id==="attack"&&t.events.some(f=>f.kind==="bolt"&&f.unit===i.id)){let{first:f,start:h,weapon:m,id:v}=a.swing,{x:g,z:x,yaw:w}=i;a.flash={first:f,tick:e.ticks,start:h,weapon:m,id:v,x:g,z:x,yaw:w,air:i.y>.45}}if(!a.flash)return null;let r=e.ticks-a.flash.first,o=a.flash.tick-e.ticks;if(o<-12&&(a.flash=null),!a.flash||r<ya[t.rules.tier])return null;let{start:l,weapon:s,id:n,x:c,z:u,yaw:d,air:p}=a.flash;return{start:l,weapon:s,id:n,x:c,z:u,yaw:d,air:p,age:r,eta:o,index:0,recent:!0,ranged:!0,heavy:!1,area:!1,range:t.rules.ring*2}}function My(t,e,i){if(e.present===!1)return e.mind.sight=null,null;let{action:a,projectile:r}=i,o=e.mind.sight??={swing:null,shot:null},l=i.alive&&i.present&&ms(a)&&!i.ultimate&&!i.held?a:null,s=r&&!r.impact?r:null,n=o.swing;o.swing=V0(n,l,i.weapon,e.ticks),o.shot=V0(o.shot??n,s,s?.weapon,e.ticks);let c=zy(t,e,i,o),u=J0(t,e,i,o.swing,i,!1)??c;if(!s||s.start===l?.start)return u;let d=J0(t,e,i,o.shot,s,!0);return!d||u&&!u.recent&&u.eta<d.eta?u:d}var Z1=Object.freeze(["escapeLeft","escapeRight","escapeBack","parryGuard"]),er=Object.freeze({easy:Object.freeze({delay:ya.easy,escapeThreshold:1.8,parryThreshold:1.8,backThreshold:1.7,decayPerSec:.085,abandonSec:14,cooldownSec:4.2}),hard:Object.freeze({delay:ya.hard,escapeThreshold:1.65,parryThreshold:1.65,backThreshold:1.55,decayPerSec:.075,abandonSec:14,cooldownSec:3.4}),nightmare:Object.freeze({delay:ya.nightmare,escapeThreshold:1.55,parryThreshold:1.55,backThreshold:1.45,decayPerSec:.07,abandonSec:15,cooldownSec:2.8})}),si=t=>Math.round(t*1e3)/1e3||0;function rl(t){let e=t.mind;return!!e.spar||!!e.final||!!e.decision||!!e.verdict||!!e.rehearsal}function Py(){return{pending:[],evidence:{escapeLeft:0,escapeRight:0,escapeBack:0,parryGuard:0},abandoned:{},activeRead:null,dominant:null,escapeSide:0,cooldownUntil:0,seenReversals:0,seenGuardStart:-1,lastGuardSample:{start:-1,clock:-10,weight:0},lastCastClock:-10,lastDecayTick:0,readsAttempted:0,readsLanded:0,readsBaited:0,lastRead:null}}function zc(t,e,i){let a=t?.abandoned?.[e];return!!a&&i<a.until}function Sy(t,e){return e==="parryGuard"?t.parryThreshold:e==="escapeBack"?t.backThreshold:t.escapeThreshold}function gs(t,e,i){if(!t)return null;let a=er[e]??er.easy,r=null,o=-1/0;for(let l of Z1){if(zc(t,l,i))continue;let s=t.evidence[l]??0,n=Sy(a,l);if(s<n)continue;let c=s-n;c>o&&(o=c,r={habit:l,weight:si(s),side:l==="escapeLeft"?1:l==="escapeRight"?-1:0})}return r}function Ur(t,e,i,a,r,o=null){let l=t.mind.tactics?.habits;if(!l||rl(t))return;let s=er[e]??er.easy,n=r??t.ticks;l.pending.push({readyTick:n+s.delay,habit:i,weight:a,...o??{}})}function Tn(t,e,i,a,r=-1){let o=t.mind.tactics?.habits;if(!o||rl(t))return;let l=o.lastGuardSample??(o.lastGuardSample={start:-1,clock:-10,weight:0});if(r>=0&&l.start===r||t.clock-l.clock<=.85){let s=si(Math.max(0,i-l.weight));if(r>=0&&(l.start=r),s<=0)return;l.weight=i,Ur(t,e,"parryGuard",s,a);return}l.start=r,l.clock=t.clock,l.weight=i,Ur(t,e,"parryGuard",i,a)}function X1(t,e,i,a=null){if(!e.mind.tactics?.habits||!i||i.habitQueued||i.flank||i.move?.habitRead||rl(e))return;i.habitQueued=!0;let r=t.rules.tier,o=i.lastContactTick??i.contactTick??e.ticks;if(i.landed)Ur(e,r,null,0,o,{dampen:!0});else if(i.outcome==="immune"){let l=a??t.unit("p1"),s=l?.action?.id==="guard"?l.action.start:-1;Tn(e,r,1.05,o,s)}else i.escape>0?Ur(e,r,"escapeLeft",1.15,o):i.escape<0?Ur(e,r,"escapeRight",1.15,o):i.retreatEscape&&Ur(e,r,"escapeBack",1.15,o)}function _y(t,e,i){let a=e.mind,r=a.tactics,o=r?.habits;if(!o)return;if(rl(e)){o.pending.length=0,o.activeRead=null,o.dominant=null,o.escapeSide=0;return}let l=t.rules.tier,s=er[l]??er.easy,n=e.ticks;if(a.cast&&(o.lastCastClock=e.clock),n>o.lastDecayTick){let f=(n-o.lastDecayTick)*t.tick;if(o.lastDecayTick=n,e.stun<=0&&(a.stage==="hunt"||a.stage==="cast"||a.stage==="footwork"||a.stage==="ward"||a.stage==="feint")){let h=f*s.decayPerSec;for(let m of Z1){let v=Math.max(0,(o.evidence[m]??0)-h);o.evidence[m]=v<.015?0:si(v)}}for(let h of Object.keys(o.abandoned))e.clock>=o.abandoned[h].until&&delete o.abandoned[h]}let c=i.action;if(r.reversals>o.seenReversals){let f=r.reversals-o.seenReversals;o.seenReversals=r.reversals;let h=c?.id==="guard"?c.start:-1;h>=0&&(o.seenGuardStart=h),Tn(e,l,1.25*f,Math.max(0,n-1),h)}else r.reversals<o.seenReversals&&(o.seenReversals=r.reversals);c?.id==="guard"&&c.start!==o.seenGuardStart&&i.clock-c.start+1e-9>=s.delay*t.tick&&(a.cast||e.clock-o.lastCastClock<=1.15)&&(o.seenGuardStart=c.start,e.stun<=0&&Tn(e,l,.85,Math.max(0,n-s.delay),c.start));let u=a.cast,d=u?.hits?.at(-1)?.frame;if(u&&!u.habitQueued&&d!=null&&u.next>=u.hits.length&&u.index-u.delay>d&&X1(t,e,u,i),o.pending.length){let f=[];for(let h of o.pending){if(n<h.readyTick){f.push(h);continue}if(h.dampen){for(let v of["escapeLeft","escapeRight","escapeBack"]){let g=Math.max(0,(o.evidence[v]??0)-.55);o.evidence[v]=g<.015?0:si(g)}continue}if(!h.habit||!(h.habit in o.evidence))continue;let m=zc(o,h.habit,e.clock)?h.weight*.35:h.weight;o.evidence[h.habit]=si(ne((o.evidence[h.habit]??0)+m,0,4)),h.habit==="escapeLeft"?o.evidence.escapeRight=si(Math.max(0,(o.evidence.escapeRight??0)-.5)):h.habit==="escapeRight"&&(o.evidence.escapeLeft=si(Math.max(0,(o.evidence.escapeLeft??0)-.5)))}o.pending=f}let p=gs(o,l,e.clock);o.dominant=p?.habit??null,o.escapeSide=p?.side??0}function Fo(t,e,i,a,r,o){let l=e.mind.tactics?.habits;if(!l||rl(e))return null;let s=si(l.evidence[i]??0);return l.readsAttempted++,l.activeRead={habit:i,side:a??0,plan:r,tier:t?.rules?.tier??"easy",tick:e.ticks,weight:s,commitYaw:si(o??e.yaw)},l.lastRead={...l.activeRead,outcome:"pending"},l.activeRead}function Cy(t){let e=t.mind.tactics?.habits;e&&(e.activeRead=null)}function Fn(t,e,i,a=null,r=null){let o=e.mind,l=o.tactics,s=l?.habits;if(!s||!s.activeRead)return;let n=s.activeRead;if(r&&n.habit!==r){s.activeRead=null;return}s.activeRead=null;let c=t?.rules?.tier??n.tier??"easy";if(c==="nightmare")return;let u=er[c]??er.easy;if(i){s.readsLanded++,s.cooldownUntil=Math.max(s.cooldownUntil,e.clock+u.cooldownSec*.75),s.lastRead&&(s.lastRead.outcome="caught");return}s.readsBaited++,s.evidence[n.habit]=0;let d=s.abandoned[n.habit];s.abandoned[n.habit]={until:si(e.clock+u.abandonSec),fails:(d?.fails??0)+1},s.cooldownUntil=Math.max(s.cooldownUntil,e.clock+u.cooldownSec),s.lastRead&&(s.lastRead.outcome=a??"baited");let p=gs(s,c,e.clock);s.dominant=p?.habit??null,s.escapeSide=p?.side??0,a!=="parried"&&(o.openUntil=Math.max(o.openUntil??0,e.clock+.68),o.wait=Math.max(o.wait??0,e.clock+.74))}var fo={easy:{delay:13,pursuit:6.15,sprint:6.45,huntSprint:7.15,anticipation:.38,confirm:24},hard:{delay:11,pursuit:6.55,sprint:6.9,huntSprint:7.15,anticipation:.45,confirm:16},nightmare:{delay:9,pursuit:6.96,sprint:7.2,huntSprint:7.2,anticipation:.5,confirm:10}},ts=8,gt=t=>Math.round(t*1e3)/1e3||0,Ly=16;function yt(t,e,i,a){let r=ce(i),o=re(i),l=t*r+e*o,s=t*t+e*e,n=Math.max(0,l*l+a*a-s);return Math.max(0,Math.sqrt(n)-l)}function Dl(t){return t?t.frames?`copy:${t.weapon}:${t.id}${t.air?":air":""}`:t.id==="trapFinish"?"trapFinish":t.id==="counter"?"counter":t.clip==="combo_attack_01_04"?"sweep":t.clip==="combo_attack_01_03"||t.lunge?"pursuit":t.clip==="combo_attack_01_02"?"quick":t.clip==="combo_attack_01_01"?"opening":t.id??null:null}function Ay(t){return{intent:"watch",exchange:0,side:vo(t,0,"stance",2)?1:-1,sample:null,vx:0,vz:0,drift:0,orbit:0,flight:0,pressure:0,escapes:[],lastEscape:-10,retreatReads:0,lastRetreatRead:-10,recentNative:[],lastChosenId:null,guards:0,rolls:0,seen:-1,lastAttack:-10,lastMeleeAttack:-10,lastMeleeStart:-10,observed:0,lastGuard:-10,lastRoll:-10,range:2.4,heavy:!1,missed:!1,gaveGround:-10,whiffs:0,reversals:0,feinted:-3,chaseResets:0,vxStep:0,vzStep:0,until:0,chasing:!1,lastMove:null,bait:!1,habits:Py()}}function $s(t){return{...t,streak:{...t.streak},context:{...t.context},alternatives:t.alternatives.slice(),candidates:t.candidates.map(e=>({...e}))}}function Vo(t,e){let i=t.mind;return i.choice=$s(e),i.choices||(i.choices=[]),i.choices.length>=Ly&&i.choices.shift(),i.choices.push($s(e)),$s(e)}function Ry(t,e,i){let a=t.mind.tactics;if(!e)return;let r=a.recentNative??=[],o=Dl(e);if(i==="predict"||e.frames||o==="counter"||o==="trapFinish"){r.length=0,a.lastChosenId=e.frames?"copy":o;return}r.push(o),r.length>2&&r.shift(),a.lastChosenId=e.native??o}var Ca=(t,e,i,a)=>vo(t.state.seed,e.exchange,i,a);function st(t){t.vxStep=t.vzStep=0}function qt(t,e="circle",i=!1,a=0){let r=t.mind.tactics;a>0?(r.vxStep=ce(t.yaw)*a,r.vzStep=re(t.yaw)*a):st(r),(!i||r.sample&&t.ticks-r.sample.tick>30)&&(i||(r.vx=r.vz=r.orbit=r.flight=r.drift=0),r.sample=null),r.intent=e,r.chasing=i&&e==="pursue",r.bait=!1,r.until=t.mind.wait}function K1(t,e,i){let a=e.mind,r=a.tactics,{delay:o}=fo[t.rules.tier],l=ee(e,i),s=i.action;r.sample||(r.sample={x:i.x,z:i.z,tick:e.ticks,yaw:l});let n=r.sample,c=e.ticks-n.tick;if(c>=o){let p=c*t.tick,f=i.x-n.x,h=i.z-n.z,m=Math.min(1,6.1*p/Math.max(.01,ze(f,h))),v=f*m/p,g=h*m/p;r.vx=De(r.vx,v,.72),r.vz=De(r.vz,g,.72);let x=v*ce(n.yaw)+g*re(n.yaw),w=v*re(n.yaw)-g*ce(n.yaw);r.flight=De(r.flight,x,.62),r.drift=De(r.drift,w,.6),r.orbit=De(r.orbit,ht(n.yaw,l)/p,.56),r.pressure=Math.max(0,r.pressure-p*.47),r.guards=Math.max(0,r.guards-p*.15),r.rolls=Math.max(0,r.rolls-p*.16),r.chaseResets&&!a.cast&&((t.rules.tier==="hard"?r.pressure<.45:r.pressure===0)||e.clock-r.lastMeleeAttack>=3.4)&&(r.chaseResets=0),Object.assign(n,{x:i.x,z:i.z,yaw:l,tick:e.ticks})}if(s&&s.start!==r.seen&&i.clock-s.start>=o*t.tick){let p=e.clock-(i.clock-s.start);s.id==="guard"?(r.lastGuard=p,r.guards=Math.min(3,r.guards+1)):(s.id==="roll"||s.id==="dash")&&(r.lastRoll=p,r.rolls=Math.min(3,r.rolls+1)),r.seen=s.start}let u=a.cast;if(u?.origin&&u.index-u.delay===u.hits[0].frame){u.contactTick=e.ticks;let{x:p,z:f,yaw:h}=u.origin,m=(i.x-p)*re(h)-(i.z-f)*ce(h),v=(i.x-p)*ce(h)+(i.z-f)*re(h);Math.abs(m)>=.85&&(u.escape=Math.sign(m)),v>=.72&&Math.abs(m)<.85?u.retreatEscape=!0:v<.35&&(u.stoodGround=!0)}u?.hits?.length&&u.index-u.delay===u.hits.at(-1).frame&&(u.lastContactTick=e.ticks);let d=a.recording;n.ready&&e.ticks>=n.ready&&(n.ready=0,r.pressure=Math.min(4,r.pressure+1),r.lastAttack=e.clock,!n.ranged&&n.range<=4.35&&(r.lastMeleeAttack=e.clock,r.lastMeleeStart=n.meleeStart??-10),r.heavy=n.heavy,r.missed=n.missed,r.range=De(r.range,ne(n.range,1.4,4.2),.45)),d?.serial&&d.serial>r.observed&&(r.observed=d.serial,n.ready=e.ticks+o,n.range=d.range,n.ranged=d.hits.some(p=>!!p.bolt||(p.reach??0)>6),n.missed=d.outcome==="miss",n.heavy=d.hits.some(p=>p.heavy)||d.id!=="attack",n.meleeStart=Number.isFinite(d.start)?e.clock-(i.clock-d.start):-10),_y(t,e,i)}function sr(t,e){return ze(e.x,e.z)>t.rules.ring-2.1}function oa(t,e,i,a=6.4){t.yaw+=ne(ht(t.yaw,e),-a*i,a*i)}function xs(t,e,i,a,r){let o=e.mind.tactics,l=ce(i),s=re(i),n=l*a+s*r-o.vxStep,c=s*a-l*r-o.vzStep,u=ne(t.tick*24/Math.max(.01,ze(n,c)));o.vxStep+=n*u,o.vzStep+=c*u,e.x+=o.vxStep*t.tick,e.z+=o.vzStep*t.tick,qe(e,t.rules.ring),Xt(e,ze(o.vxStep,o.vzStep)>2.2?"run_combat_fast_loop":et.idle,t.tick)}function Ty(t,e,i){let a=t.mind.tactics,r=oe(t,e),o=r>3.7;if(a.openFloor=r>6.5,t.mind.wait=t.clock+(o?1.55:.8),qt(t,o?"study":"circle"),a.openingWait=t.mind.wait,a.until=t.clock+(o?1.08:.58),!i)return;let{route:l,left:s=0,right:n=0,dodges:c=0,counters:u=0,attacks:d=0}=i,p=Math.sign(n-s),f=Math.max(s,n)>=2?p*.5:0,h=Math.max(0,c-1),m=u>Math.max(d,h)?"feint":d>h?"withdraw":c||f?"intercept":"study";a.crossing={shoulder:p||(l==="mirrors"?1:l==="towers"?-1:a.side),plan:m,bias:f,until:t.clock+4}}function Fy(t,e){let i=t.mind.tactics;(e.landed||!e.escape||t.clock-i.lastEscape>ts)&&(i.escapes.length=0),e.retreatEscape?(i.retreatReads=Math.min(4,(i.retreatReads??0)+(e.landed?1:2)),i.lastRetreatRead=t.clock):(e.stoodGround||t.clock-(i.lastRetreatRead??-10)>ts)&&(i.retreatReads=0),!(e.landed||!e.escape)&&(i.lastEscape=t.clock,i.escapes.push(e.escape),i.escapes.length>3&&i.escapes.shift())}function Iy(t,e){let i=e.at(-1);return t==="easy"?e.length===3&&e.every(a=>a===i)?i:0:i===e.at(-2)?i:t==="nightmare"&&e.length===3&&e[0]===i?-i:0}function V1(t,e=null,i=2){let a=t.mind,r=a.tactics;return a.spar||r.exchange<i||r.observed<2||r.pressure<1.15||t.clock-r.lastMeleeAttack>=3.4||r.range>3.65||(r.retreatReads??0)>=2?!1:!e||oe(t,e)<=4.65}function J1(t,e,i){let a=t.mind.tactics;return a.observed>=2&&a.pressure>=e&&t.clock-a.lastMeleeAttack<i&&a.range<=3.75&&(a.retreatReads??0)<2}function mi(t,e=null){return V1(t,e,2)}function In(t,e=null){let i=t.mind;if(i.spar||i.practiceExecution||i.bladePlan?.practice||!V1(t,e,1))return!1;let a=t.clock-i.tactics.lastRoll;return a>=0&&a<=.85}function Ra(t,e=null){if(!mi(t,e))return!1;let i=t.mind,a=i.tactics,r=a.habits?.evidence;return a.rolls>=1.05||a.escapes.length>=2||i.repeats>=2&&t.clock-a.lastRoll<=6.5||Math.max(r?.escapeLeft??0,r?.escapeRight??0)>=1.35}function Dy(t,e,i,a=!1){let r=e.mind,o=r.tactics,l=!!i.landed,s=i.flank&&!l;if((s||!l)&&(r.chain=null),Fy(e,i),X1(t,e,i),i.flank&&t.rules.tier!=="nightmare"){let L=Math.sign(i.bias||o.side||1),C=L>0?"escapeLeft":"escapeRight",A=o.habits?.activeRead;(!A||A.plan!=="flankCutoff"||A.habit!==C)&&Fo(t,e,C,L,"flankCutoff",e.yaw),Fn(t,e,l,l?"caught":"baited",C)}else i.move?.habitRead&&t.rules.tier!=="nightmare"&&Fn(t,e,l,l?"caught":i.outcome==="parried"?"parried":"baited",i.move.habitRead);o.whiffs=l?0:o.whiffs+1,o.reversals=0;let n=t.unit("p1"),c=o.pressure>1.35||o.heavy&&e.clock-o.lastAttack<2,u=o.guards>.48||o.rolls>.46,d=mi(e,n),p=Ra(e,n),f=r.combo?.active,h=!!f&&f.beats>=f.maxBeats,m=!l&&!s&&(i.outcome==="evaded"||!!i.escape&&e.clock-o.lastRoll<=.85),v=e.clock-o.lastRoll,g=t.rules.tier==="hard"&&!r.spar&&!r.practiceExecution&&!r.bladePlan?.practice&&o.exchange>=1&&J1(e,.45,3.4)&&v>=0&&v<=.85&&(!n||oe(e,n)<=4.65),x=!h&&!i.move?.comboRole&&f?.phase!=="followup"&&f?.phase!=="finisher"&&(p||g)&&m&&(o.chaseResets??0)<1,w=!r.final&&!r.chain&&!r.mindgame?.active&&!r.arena?.active&&!r.adapt?.active&&!i.move?.windup,y=Mc(t,r)&&w&&!h&&a&&r.phase===2&&i.outcome!=="parried"&&(l||i.outcome==="evaded"&&(o.chaseResets??0)<1),k=l&&d||x||y;Ca(t,o,"shoulder",3)!==0&&(o.side*=-1),r.chain?o.intent="press":sr(t,e)?o.intent="escape":s||o.whiffs>=2&&!u?o.intent="watch":k?o.intent="press":c&&!o.bait?o.intent="withdraw":u||o.whiffs||Ca(t,o,"probe",4)<2?o.intent="circle":o.intent="watch",o.intent==="withdraw"&&(o.gaveGround=e.clock),o.chasing=y&&o.intent==="press",o.bait=!1;let b=l&&w&&(!r.combo?.active&&!u&&!c||d),M=!b&&w&&x,P=o.chasing&&!l;b&&o.intent==="watch"&&(o.intent="press"),M||P?o.chaseResets=(o.chaseResets??0)+1:(t.rules.tier==="hard"?l||o.pressure<.45||e.clock-o.lastMeleeAttack>=3.4:l||!p)&&(o.chaseResets=0);let z=b||M||o.chasing?(fo[t.rules.tier].confirm+Ca(t,o,"rest",6))*t.tick:(r.phase===2?.44:.66)+Ca(t,o,"rest",20)/60,S=l||M||o.chasing?0:s?.65:.28;r.wait=e.clock+(r.chain?.25:z+S),o.until=e.clock+(o.intent==="withdraw"?.61:o.intent==="watch"?.45:.74),s&&o.intent==="watch"&&(o.until=r.wait)}function Q1(t,e,i,a=0,r=1){let o=e.mind.tactics,l=fo[t.rules.tier].anticipation*r,s=oe(e,i),n={x:i.x+o.vx*l,z:i.z+o.vz*l};qe(n,t.rules.ring-.45);let c=a||(o.bait&&e.mind.repeats>=2?e.mind.side*.24:0);if(s<2.8&&Math.abs(o.orbit)>.62&&Math.abs(o.drift)>1){let u=r<1?.58:.94;return ee(e,i)+ne(o.orbit*l+c,-u,u)}return ee(e,n)+c}function as(t,e){return e.intent==="withdraw"&&e.missed&&e.lastAttack>e.gaveGround&&t.clock-e.lastAttack<.57}function Mc(t,e){return t.rules.tier==="hard"&&!e.spar&&!e.focus&&!e.practiceExecution&&!e.bladePlan?.practice}function ys(t,e,i){let a=e.mind,r=a.tactics,o=a.duelist,l=o?.spentAt>=0?e.ticks-o.spentAt:-1;return!!i?.ranged&&Mc(t,a)&&!r.exchange&&r.intent==="pursue"&&r.observed>=2&&o?.previous==="footwork"&&l>=0&&l<=150&&(a.airPursuit?.rangedSpam?.length??0)>=2}function jy(t,e,i,a){let r=e.mind,o=r.tactics;return o.intent==="pursue"&&r.duelist.previous==="footwork"&&(a<=4.5||!o.escapes.length&&!o.bait&&a<=12.5&&ys(t,e,i))}function ep(t,e,i,a,r=0,o=null){let l=e.mind,s=l.tactics,n=ee(e,i);s.crossing&&e.clock>=s.crossing.until&&(s.crossing=null),s.crossing?.plan==="withdraw"&&s.intent==="study"&&a<3.9&&e.clock<s.until&&(s.gaveGround=e.clock,s.intent="withdraw",s.until=e.clock+.54,l.wait=Math.max(l.wait,s.until));let c=Math.abs(s.drift)>1.9||Math.abs(s.orbit)>1.1,u=s.flight>1.3||c,d=u||a>6.5;s.escapes.length&&e.clock-s.lastEscape>ts&&(s.escapes.length=0,s.intent==="cutoff"&&(s.intent="circle")),s.retreatReads&&e.clock-s.lastRetreatRead>ts&&(s.retreatReads=0);let p=Ra(e,i);if(s.intent==="cutoff"&&t.rules.tier!=="nightmare"&&p&&(s.intent="press"),s.escapes.length>=2&&s.intent!=="cutoff"&&!l.chain&&!sr(t,e)&&!sr(t,i)&&!(t.rules.tier!=="nightmare"&&p)){let _=Iy(t.rules.tier,s.escapes),D=_>0?"escapeLeft":_<0?"escapeRight":null;_&&(t.rules.tier==="nightmare"||!D||!zc(s.habits,D,e.clock))&&(s.intent="cutoff",s.side=_,s.until=e.clock+.64)}if(s.intent!=="cutoff"&&sr(t,e)){let _=e.z*ce(n)-e.x*re(n);Math.abs(_)>1.5&&(s.side=Math.sign(_))}let f=s.flight>1.3&&a>3.25&&(!s.whiffs||e.clock>=l.wait),h=l.phase>=1&&!l.spar&&!l.practiceExecution&&!l.bladePlan?.practice&&!s.whiffs&&!s.reversals&&e.clock>=l.wait&&a>3.9&&s.flight>.65;!l.final&&!l.chain&&!s.bait&&s.exchange&&!s.escapes.length&&!sr(t,e)&&(f||h)&&(s.intent==="circle"||s.intent==="withdraw"||s.intent==="watch")&&(s.intent="pursue",s.until=e.clock),s.intent!=="pursue"&&!l.chain&&!s.bait&&s.intent!=="cutoff"&&s.intent!=="withdraw"&&!sr(t,e)&&!p&&s.pressure>1.35&&e.clock-s.lastAttack<.32&&a<3.1&&e.clock-s.gaveGround>3.5&&e.clock>=l.wait-.34&&(s.gaveGround=e.clock,s.intent="withdraw",s.until=e.clock+.48,l.wait=Math.max(l.wait,s.until)),t.rules.tier==="hard"&&!l.spar&&!l.practiceExecution&&!l.bladePlan?.practice&&!l.final&&!l.rehearsal&&!l.mindgame?.active&&!l.arena?.active&&!l.adapt?.active&&!l.combo?.active&&!l.airPursuit?.active&&s.intent==="withdraw"&&!as(e,s)&&e.clock>=s.until&&!s.bait&&!l.chain&&(mi(e,i)||a<=3.35&&s.flight<1.2&&J1(e,.7,2.2))&&(s.intent="press");let m=s.crossing?.shoulder??s.side,v=a>4.05&&(s.openFloor||c&&!s.crossing)&&e.clock-l.since>=.45;s.intent==="study"&&!s.exchange&&!o&&l.wait===s.openingWait&&!l.final&&(v||s.flight>1.3&&a>3.7)&&(s.intent="pursue",s.until=e.clock,l.wait=Math.min(l.wait,e.clock+fo[t.rules.tier].confirm*t.tick));let g=s.intent==="study"&&e.clock<s.until&&!u,x=s.intent==="watch"&&e.clock<s.until&&a<3.3&&s.flight<1.3,w=s.intent==="withdraw"&&e.clock<s.until&&a<3.9&&!sr(t,e),y=s.intent==="pursue",k=y||s.intent==="press",b=2.68;a<2.65&&(s.chasing=!1),a>3.25&&!g&&!w&&(s.chasing=!0);let M=s.chasing&&(d||s.flight>.7||a>5||y),P=M?Q1(t,e,i):n;oa(e,P,t.tick);let z,S;if(g)z=ne((a-2.8)*1.6,0,1.65),S=m*.83;else if(w)z=ne((a-Math.max(3.55,s.range+.85))*3.6,-3.6,0),S=m*.6;else if(x)z=ne((a-2.35)*1.8,-.8,.8),S=m*1.35;else if(s.chasing){let _=fo[t.rules.tier],D=l.spar?_.sprint:_.huntSprint,T=M?y||a>6.5?D:_.pursuit:Qi[t.rules.tier].pace;z=ne((a-2.05)*4.2+Math.max(0,s.flight),0,T),S=M?0:m*.74}else{let _=k?1.9:s.bait?2.25:2.45,D=s.exchange&&e.clock>=l.wait&&a>b?Math.max(0,s.flight):0;z=ne((a-_)*3.4+D,-2.8,3.7);let T=s.intent==="escape"?3.8:s.intent==="cutoff"?2.95:1.75;S=m*(e.clock<s.until?T:.31)}if(xs(t,e,P,z,S),e.clock<l.wait||Math.abs(ht(e.yaw,n))>1.06)return!1;let L=s.recentNative??[],C=L.length>=2&&L[0]==="pursuit"&&L[1]==="pursuit",A=s.flight>2.5&&!c?3.45:4.05,R=b;if(!l.spar&&!s.escapes.length&&!s.bait&&s.intent!=="cutoff")if(ys(t,e,i)&&Math.abs(s.drift)>2.75)A=Math.min(A,2.65),R=Math.min(R,2.65);else if(s.flight>4.6&&!c&&y){let _=yt(i.x,i.z,n,t.rules.ring),D=Math.min(_,s.flight*.567);A=ne(5.65+.4-D,2.75,4.45)}else s.openFloor&&s.flight>1.3&&!c&&y?A=3.72:s.retreatReads>0&&!c?(R=C?2.42:3.3,A=Math.min(A,R)):l.phase>=1&&!l.practiceExecution&&!l.bladePlan?.practice&&!s.whiffs&&!s.reversals&&mi(e,i)&&s.flight<.65&&(R=Math.max(R,2.95));return a<=r||a<=(d||y&&M||s.bait||as(e,s)?A:R)}function Dn(t,e,i){let a=e.mind,r=a.tactics;if(a.chain||r.bait||r.intent==="cutoff"||r.exchange-r.feinted<2||oe(e,i)>3.35)return!1;if(!r.exchange)return r.crossing?.plan==="feint";if(!a.spar&&r.observed>=2&&r.guards<=.36&&r.reversals<2&&r.range<=3.65&&r.flight<2.2&&r.pressure>=1&&e.clock-r.lastMeleeAttack<4.5)return!1;let o=r.guards>.36||r.rolls>.38||r.reversals>=2,l=!!a.mindgame?.respected&&r.exchange>=2&&Ca(t,r,"respectFeint",3)===0;return o||l||r.exchange>=2&&Ca(t,r,"feint",5)===0}function Q0(t){let e=t?.hits?.[0];return e?e.reach>6?Math.min(8.5,e.reach*.85):Math.min(6,e.reach+Math.min(2.6,t.forwardTravel??0)*.85):0}function Ey(t,e,i,a,r,o){let l=e.mind,s=l.tactics,n=l.memory.findLast(d=>At(l,d)),c=n&&n.serial!==s.lastMove,u=Math.abs(s.drift)>2||Math.abs(s.orbit)>1.35;return s.intent==="cutoff"||s.bait&&(e.clock-s.lastRoll<.76||s.rolls>.45&&l.repeats>=2)||as(e,s)?r:(s.exchange||s.intent==="pursue")&&u?a:s.flight>1.4||s.chasing&&s.whiffs?r:c&&(!s.whiffs||n.outcome==="hit"||s.exchange<2)?n:s.crossing?.plan==="intercept"?r:s.pressure>1.35||s.bait?o:n&&s.whiffs<2&&Ca(t,s,"recall",3)?l.memory.findLast(d=>At(l,d)&&d.outcome==="hit"&&d.serial!==s.lastMove)??n:s.exchange?[o,a,i][Ca(t,s,"cut",3)]:i}function tp(t,e,i,a){let r=e.mind,o=r.tactics,{opening:l,sweep:s,pursuit:n,quick:c,pursuitCut:u=null,shot:d=!1,reply:p=null}=a,f=i??t.unit("p1"),h=f?oe(e,f):2.4,m=f?ee(e,f):e.yaw,v=yt(e.x,e.z,m,t.rules.ring),g=r.memory.findLast(Q=>At(r,Q)),x=g&&r.memory.findLast(Q=>At(r,Q)&&Q.outcome==="hit"&&Q.serial!==o.lastMove),w=d&&p&&At(r,p)?p:g,y=!!(g&&g.serial!==o.lastMove),k=Math.abs(o.drift)>1.85||Math.abs(o.orbit)>1.15,b=o.flight>1.35,M=o.flight>4.6,P=(o.retreatReads??0)>0,z=!!(o.chasing&&o.whiffs),S=o.intent==="cutoff",L=o.intent==="pursue",C=L&&r.duelist.previous==="footwork"&&h<=4.5,A=o.recentNative??[],R=A.at(-1)??null,_=R?A.length>=2&&A.at(-2)===R?2:1:0,D=f?Dn(t,e,f):!1,T={gap:gt(h),flight:gt(o.flight),drift:gt(o.drift),orbit:gt(o.orbit),pressure:gt(o.pressure),whiffs:o.whiffs,retreatReads:o.retreatReads??0,escapes:o.escapes.length,charges:r.duelist.charges,intent:o.intent,rimClear:gt(v)};if(r.spar){let Q=Ey(t,e,l,s,n,c),se=Dl(Q);return{move:Q,decision:{tick:e.ticks,exchange:o.exchange,source:"selector",chosen:Q.native??se,attackKey:se,role:se==="sweep"?"sweep":se==="pursuit"?"cutoff":se==="quick"?"pressure":"opener",reason:"sparControl",seeded:!1,streak:{previousKey:R,runLength:_,capped:!1},context:T,eligibleCount:1,eligibleNativeCount:Q.frames?0:1,alternatives:[],candidates:[{id:Q.native??se,attackKey:se,role:"spar",native:!Q.frames,eligible:!0,rejectReason:null,score:1}]}}}let I=[],j=(Q,se,be,Te,Re,We)=>{I.push({id:Q,move:se,attackKey:se?Dl(se):null,role:be,native:Te,eligible:Re,rejectReason:Re?null:We,score:null})},E=d?w?.hits?.[0]?.reach??0:Q0(w)+.25;w?S?j("copy",w,"mirror",!1,!1,"cutoffLocked"):At(r,w)?h>E?j("copy",w,"mirror",!1,!1,"outOfRange"):j("copy",w,"mirror",!1,!0,null):j("copy",w,"mirror",!1,!1,"copyUnavailable"):j("copy",null,"mirror",!1,!1,"noCopy"),j("pursuit",n,"cutoff",!0,S||h<=(b||L?4.45:4.15),"outOfRange");let O=b||P?2.45:3.15;u?S?j("closeCut",u,"lunge",!0,!1,"cutoffLocked"):o.escapes.length?j("closeCut",u,"lunge",!0,!1,"escapeReadActive"):o.bait?j("closeCut",u,"lunge",!0,!1,"baitLocked"):v<2.65?j("closeCut",u,"lunge",!0,!1,"rimBlocked"):h<O?j("closeCut",u,"lunge",!0,!1,"tooClose"):h>(M?5.55:4.55)?j("closeCut",u,"lunge",!0,!1,"outOfRange"):j("closeCut",u,"lunge",!0,!0,null):j("closeCut",null,"lunge",!0,!1,"unavailable"),S?j("sweep",s,"sweep",!0,!1,"cutoffLocked"):o.flight>2.5&&!k&&h>2.65||P&&h>2.58?j("sweep",s,"sweep",!0,!1,"tooSlowForRetreat"):h>3.75?j("sweep",s,"sweep",!0,!1,"outOfRange"):j("sweep",s,"sweep",!0,!0,null),S?j("quick",c,"pressure",!0,!1,"cutoffLocked"):o.flight>1.4&&h>2.15||P&&h>2.05?j("quick",c,"pressure",!0,!1,"tooSlowForRetreat"):h>3.05?j("quick",c,"pressure",!0,!1,"outOfRange"):j("quick",c,"pressure",!0,!0,null),S?j("opening",l,"opener",!0,!1,"cutoffLocked"):k?j("opening",l,"opener",!0,!1,"tooSlowForOrbit"):o.flight>1.2||P?j("opening",l,"opener",!0,!1,"tooSlowForRetreat"):h>3.15?j("opening",l,"opener",!0,!1,"outOfRange"):j("opening",l,"opener",!0,!0,null),j("feint",null,"delay",!1,D,h>3.35?"outOfRange":"notTriggered");let B=Q=>I.find(se=>se.id===Q),H=!1;if(!S&&_>=2&&R&&I.filter(Q=>Q.native&&Q.eligible&&Q.attackKey!==R).length>0)for(let Q of I)Q.native&&Q.eligible&&Q.attackKey===R&&(Q.eligible=!1,Q.rejectReason="streakCap",H=!0);let X=I.filter(Q=>Q.eligible&&Q.move),K=X.filter(Q=>Q.native);for(let Q of X){let se=2,be=R&&Q.attackKey===R;Q.id==="copy"?se=d?6:y&&(!o.whiffs||g.outcome==="hit"||o.exchange<2)?4.8:2.1:Q.id==="pursuit"?S?se=7:k?se=3.45+(h>=2.2?.45:0)+(o.whiffs?.35:0)-(be?1.4:0):b||P||L||z?se=(b&&!M&&!o.openFloor&&!P&&!o.whiffs&&h<=4.15?4.8:z&&!P?4.4:3.55)+(h<=3.15?.65:-.25)+(P?.45:0)+(z?.45:0)-(be?1.2:0)-(o.lastChosenId==="pursuit"?.55:0):se=2.05+(h>2.65?.85:0)+(o.crossing?.plan==="intercept"?1.8:0)-(be?1.1:0):Q.id==="closeCut"?M?se=6.2-(be?1.2:0)-(o.lastChosenId==="pursuitCut"?.6:0):C&&h>2.85&&h<=4.05&&Math.abs(o.drift)<1.9&&o.flight<1.3?se=5.4:b||P||L||z?se=(b&&!M&&!o.openFloor&&!P&&!o.whiffs&&h<=4.15?2.6:3.9)+(h>=2.65?.85:-.15)+(P?.6:0)-(be?1.25:0)-(o.lastChosenId==="pursuitCut"?.6:0):k?se=3.25+(h>=2.4?.7:-.35)-(be?1.45:0)-(o.lastChosenId==="pursuitCut"?.65:0):se=2.1+(h>=2.75?.95:-.6)-(be?1.1:0):Q.id==="sweep"?k?se=o.exchange?2.75+(Math.abs(o.orbit)>1.8?.35:0)-(be?2.45:0):5.2:b||P||L?se=2.95+(P&&h<=2.4?.85:-.2)-(be?2.2:0):se=2.25-(be?1.8:0):Q.id==="quick"?k?se=3.2+(h<=2.75?.55:-.65)+(o.pressure>.8?.45:0)-(be?1.5:0):o.pressure>1.35||o.bait?se=4.3-(be?1.2:0):b||P||L?se=2.45+(h<=2?.7:-.5)-(be?1.35:0):se=2.4-(be?1.1:0):Q.id==="opening"&&(se=o.exchange?2.35-(be?1.15:0):4.9),Q.score=gt(se)}let F=null,Z="seededMix",N=!1,$=B("copy"),G=B("pursuit"),V=B("closeCut"),le=B("sweep"),ie=B("quick"),U=B("opening");if(d&&$?.eligible)F=$,Z="rangedCopy";else if(S&&G?.eligible)F=G,Z="flankCutoff";else if(o.bait&&(e.clock-o.lastRoll<.76||o.rolls>.45&&r.repeats>=2)&&G?.eligible)F=G,Z="baitCatch";else if(as(e,o)&&(G?.eligible||V?.eligible))F=G?.eligible?G:V,Z="punishOverextend";else if(C&&!o.bait&&h>2.85&&h<=4.05&&Math.abs(o.drift)<1.9&&o.flight<1.3&&V?.eligible)F=V,Z="closingCarryLunge";else if(ys(t,e,i)&&!o.escapes.length&&!o.bait&&Math.abs(o.drift)>2.75&&le?.eligible)F=le,Z="rangedDashSweep";else if($?.eligible&&y&&(!o.whiffs||g.outcome==="hit"||o.exchange<2))F=$,Z="freshCopy";else if(k)if(!o.exchange&&le?.eligible)F=le,Z="orbitOpenSweep";else{let Q=K.slice().sort((Te,Re)=>Re.score-Te.score),se=Q[0],be=se?Q.filter(Te=>se.score-Te.score<=.85):[];be.length>1?(F=be[Ca(t,o,"orbitMix",be.length)],N=!0,Z=H?"streakBreakOrbit":F.id==="sweep"?"orbitSweepMix":F.id==="quick"?"orbitPressure":"orbitCutoff"):se&&(F=se,Z=K.length===1?"onlySafeMove":H?"streakBreakOrbit":"orbitCutoff")}else if(t.rules.tier==="hard"&&!o.exchange&&L&&!o.bait&&!o.crossing&&!o.escapes.length&&o.flight<-1.8&&h<=2.9&&ie?.eligible)F=ie,Z="rushIntercept";else if(b||P||L||z){let Q=K.slice().sort((Te,Re)=>Re.score-Te.score),se=Q[0],be=se?Q.filter(Te=>se.score-Te.score<=.7):[];be.length>1?(F=be[Ca(t,o,"pursueMix",be.length)],N=!0,Z=H?"streakBreakPursuit":P?"retreatPunish":"pursuitMix"):se&&(F=se,Z=K.length===1?"onlySafeMove":M?"pursuitLunge":P?"retreatPunish":"pursuitIntercept")}else if(o.crossing?.plan==="intercept"&&G?.eligible)F=G,Z="crossingIntercept";else if((o.pressure>1.35||o.bait)&&ie?.eligible)F=ie,Z="pressureQuick";else if($?.eligible&&o.whiffs<2&&Ca(t,o,"recall",3)){let Q=x&&h<=Q0(x)+.25?x:$.move,se=Dl(Q);$.attackKey=se,F={...$,move:Q,attackKey:se},Z="copyRecall",N=!0}else if(!o.exchange&&U?.eligible)F=U,Z="neutralOpener";else{let Q=[ie,le,U][Ca(t,o,"cut",3)];if(Q?.eligible&&!(Q.id==="sweep"&&R==="sweep"&&K.length>1))F=Q,N=!0,Z=H?"streakBreakNeutral":"seededNeutral";else{let se=K.slice().sort((Re,We)=>We.score-Re.score),be=se[0],Te=be?se.filter(Re=>be.score-Re.score<=.65):[];Te.length>1?(F=Te[Ca(t,o,"neutralMix",Te.length)],N=!0,Z=H?"streakBreakNeutral":"seededNeutral"):be&&(F=be,Z=K.length===1?"onlySafeMove":H?"streakBreakNeutral":"neutralBest")}}F||(F=X[0]??{id:"pursuit",move:n,attackKey:"pursuit",role:"cutoff",native:!0},Z="fallbackSafe");let te=I.filter(Q=>Q.eligible&&Q.id!=="feint"),ve=te.filter(Q=>Q.id!==F.id).map(Q=>Q.id),Pe={tick:e.ticks,exchange:o.exchange,source:"selector",chosen:F.id,attackKey:F.attackKey,role:F.role,reason:Z,seeded:N,streak:{previousKey:R,runLength:_,capped:H},context:T,eligibleCount:te.length,eligibleNativeCount:K.length,alternatives:ve,candidates:I.map(({id:Q,attackKey:se,role:be,native:Te,eligible:Re,rejectReason:We,score:fe})=>({id:Q,attackKey:se,role:be,native:Te,eligible:Re,rejectReason:We,score:fe}))};return{move:F.move,decision:Pe}}function ap(t,e,i,a,r,o,l=null){return tp(t,e,l?.player??t.unit("p1"),{opening:i,sweep:a,pursuit:r,quick:o,pursuitCut:l?.pursuitCut??null,shot:!!l?.shot,reply:l?.reply??null}).move}function Wy(t,e,i,a,r){let o=e.mind.tactics,l=a.plant-r,s=oe(e,i),n=a.orbitScale??1,c=a.leadAim!=null?a.leadAim:a.flank?ee(e,i)+a.bias:a.move?.habitBias?ee(e,i)+a.move.habitBias:a.intercept?Q1(t,e,i,a.bias,n):ee(e,i);if(oa(e,c,t.tick,a.pivot?12.8:6.4),l<=0){a.flank||(a.origin={x:i.x,z:i.z,yaw:ee(e,i)}),st(o);return}if(a.move.airborne||a.move.air)return;let u=a.intercept&&(o.flight>1.3||!!a.move.fullLunge),d=fo[t.rules.tier],p=e.mind.spar?d.sprint:d.huntSprint,f=u?p:a.intercept?d.pursuit:3.9,h=ne((s-a.range)*5+(a.intercept?Math.max(0,o.flight)*(u?1.5:1):0),0,f),m=a.move.fullLunge?Math.min(1,l/5):Math.min(1,l/7);xs(t,e,c,h*m,0)}var Pc=7.5,ip=5.4,xo={easy:{lead:30,perfect:12,cooldown:20,power:72,delay:13,commit:21,reach:1.16,pursuit:7,predict:8},hard:{lead:20,perfect:10,cooldown:16,power:91,delay:11,commit:16,reach:1.28,pursuit:9,predict:15},nightmare:{lead:20,perfect:10,cooldown:13,power:110,delay:9,commit:13,reach:1.32,pursuit:10,predict:13,feint:47}},Ha=({x:t,z:e})=>({x:t,z:e}),eu=t=>{let{yaw:e}=dt(t);return{pane:t,yaw:e,x:-ni*ce(e),z:-ni*re(e)}},ui=(t,e,i,a,r)=>t.emit("morrow",e,a.x,0,a.z,{cue:i,...r});function sa(t,e,i,a=0){return{x:t.x+ce(e)*i+re(e)*a,z:t.z+re(e)*i-ce(e)*a}}function wa(t,e,i,a,r){t.x=De(e.x,i.x,a),t.z=De(e.z,i.z,a),qe(t,r)}function Vi(t,e,i){t.stage=e,t.frame=t.progress=0,t.frames=i}function Di(t,e,i){let a=e.mind,r=a.tactics,o=oe(e,i);if(a.focus||a.phase>=2||a.broken>=7||o>6.2||e.clock<a.executionAt||!a.practiceExecution&&(!r.exchange||r.observed<2||e.clock-r.lastAttack>2.15||!(r.pressure>=.95||r.heavy||r.missed)))return;let l=Vr(a.panes,e,i,()=>!0),s=Vr(a.panes,i,e,(y,k)=>k!==l&&y.move&&re(ee(i,dt(k))-ee(i,e))>.62),n=s>=0?s:Vr(a.panes,i,e,(y,k)=>k!==l);if(l<0||n<0)return;let c=ee(e,i),u=o>4.05&&t.rules.tier!=="easy"?"tackle":"shove",{spacing:d,contact:p}=_r(u+"_a"),f={...Ha(i),y:0},h=sa(f,c,-d),m=xo[t.rules.tier],v=Math.max(m.lead,Math.ceil(oe(e,h)/(Pc*t.tick))),g=Math.round(p/t.tick),x=u==="shove"?m.commit:g,w={radius:e.radius,entry:eu(l),exit:eu(n),take:u,yaw:c,mark:f,origin:h,reach:m.reach,locked:!1,feint:!1,ghost:null,samples:[Ha(i)],spacing:d,prepare:v,contact:p,lead:v+g-x,rush:x,reversed:!1,perfect:!1,steer:0};return Vi(w,"windup",w.lead),w}function By(t,e,i){let a=e.mind;a.execution=i;let r=i.take==="tackle"?.66:i.spacing;e.radius=Math.max(0,r-t.unit("p1").radius),a.practiceExecution=!1,a.executionAt=e.clock+xo[t.rules.tier].cooldown,a.warning={...Ha(i.mark),yaw:i.yaw,halfAngle:mt,reach:i.reach,locked:!1,perfect:!1,kind:"execution",progress:0},st(a.tactics),a.tactics.exchange++,e.yaw=i.yaw,ui(t,e,"execution",i.mark)}function Oy(t,e,i,a,r){let o=xo[t.rules.tier],l=a.samples;if(l.push(Ha(i)),l.length>o.delay+7&&l.shift(),r===o.feint&&(a.ghost={...a.mark},a.feint=!0,ui(t,e,"feint",a.ghost)),a.feint&&r>o.feint-9)return;a.feint=!1;let s=l.length-1-o.delay;if(s<=0)return;let n=l[s],c=l[0],u=Math.min((o.delay+o.predict)/s,1.95/Math.max(.001,oe(n,c))),d={x:n.x+(n.x-c.x)*u,z:n.z+(n.z-c.z)*u},p=Math.min(.5,o.pursuit*t.tick/Math.max(.001,oe(a.mark,d)));wa(a.mark,a.mark,d,p,t.rules.ring);let f=5.4*t.tick;if(a.yaw+=ne(ht(a.yaw,ee(e,a.mark)),-f,f),a.origin=sa(a.mark,a.yaw,-a.spacing),a.take==="shove"){let h=(Pc*(r-o.commit)+ip*o.commit)*t.tick,m=oe(e,a.origin);m>h&&(wa(a.origin,e,a.origin,h/m,t.rules.ring),Object.assign(a.mark,sa(a.origin,a.yaw,a.spacing)),qe(a.mark,t.rules.ring))}r===o.commit&&(a.locked=!0,a.samples=null,ui(t,e,"commit",a.mark)),Object.assign(e.mind.warning,{x:a.mark.x,z:a.mark.z,yaw:a.yaw,locked:a.locked})}function qy(t,e,i,a){let{ring:r}=t.rules,o=Pc*t.tick,l=Math.max(1,a.prepare-a.frame+1),s=Math.min(1/l,o/Math.max(.001,oe(e,a.origin))),n=Ha(e);if(e.yaw=a.yaw,wa(e,e,a.origin,s,r),a.take==="shove"&&oe(e,i)<Math.min(a.spacing,oe(n,i))){let u=sa(i,ee(i,e),a.spacing);wa(e,n,u,Math.min(1,o/Math.max(.001,oe(n,u))),r)}let c=oe(n,e)>.001;a.progress===1||a.frame>=a.prepare&&!c?ae(e,_r(a.take+"_a").clip,(a.frame-a.prepare)*t.tick):c?Xt(e,"run_combat_fast_loop",t.tick):ae(e,"parry_l",Math.min(.24,a.frame*t.tick))}function is(t,e,i,a,r,o,l,s=1){let n=_r(a,r),c=sa(e,i,n.forward,n.lateral);wa(t,l??c,c,s,o),t.yaw=i+n.yaw,ae(t,n.clip,r)}function $y(t,e,i,a){let r=e.mind,o=xo[t.rules.tier],l=oe(i,a.mark)<=r.warning.reach;r.warning=null,a.perfect=!1;let s=l&&gh(t,i,{power:o.power,parry:!0,clearance:1.12});if(s==="parried"){if(r.tactics.reversals++,i.clock-i.action.start>=o.perfect*t.tick-1e-9){nn(t,i,e);return}nn(t,i,null,!0),a.reversed=!0,[a.entry,a.exit]=[a.exit,a.entry]}else if(s!=="hurt"){s==="evaded"&&xh(t,i),ui(t,e,"evade",i),e.radius=a.radius,a.miss=a.take==="tackle"?"slide":"pivot",a.start=Ha(e),Vi(a,"miss",Math.round(va(a.miss).end/t.tick));return}i.held=!0,i.action=i.queue=i.airJump=i.stride=null,i.air=i.trail=i.combo=0,i.dashing=i.airSpent=!1,Rn(t,e,i),e.solid=!1,e.recoil=i.recoil=null,i.hitstop=e.hitstop=a.reversed?.083:.05;let n=a.reversed?i:e,c=a.reversed?e:i;a.start={...Ha(n),y:n.y},a.caught={...Ha(c),y:c.y},a.leadYaw=a.yaw+(a.reversed?mt:0);let u=_r(a.take+"_a",a.contact),d=sa(n,a.leadYaw,u.spacing-u.forward,-u.lateral);a.socket={x:De(d.x,c.x,.5),z:De(d.z,c.z,.5)},a.base=sa(a.socket,a.leadYaw,-u.spacing),a.mark={...a.caught},ui(t,e,a.reversed?"turnback":"clinch",c),Vi(a,"clinch",a.take==="tackle"?6:a.reversed?10:12)}function Gy(t,e,i,a){let r=Ce(e.progress*1.6),o=e.contact+e.frame*t.tick;if(is(i,e.base,e.leadYaw,e.take+"_a",o,t.rules.ring,e.start,r),is(a,e.socket,e.leadYaw+mt,e.take+"_v",o,t.rules.ring,e.caught,r),i.y=e.start.y*(1-r),a.y=e.caught.y*(1-r),e.progress<1)return;e.release=o,e.sinceRelease=0,e.from=Ha(a),e.to=sa(e.entry,e.entry.yaw,.41),e.launchYaw=ee(e.from,e.to),e.follow=Ha(i);let l=e.reversed?ne(oe(e.from,e.to)/34,.18,.28):ne(oe(e.from,e.to)/30,.2,.36);Vi(e,"launch",Math.round(l/t.tick))}function Ny(t,e,i){let a=e.sinceRelease+=i.tick;if(e.take==="tackle"){let r=va("slide",a);if(wa(t,e.follow,sa(e.follow,e.leadYaw,r.forward,r.lateral),1,i.rules.ring),a<=r.end)ae(t,r.clip,a),t.yaw=e.leadYaw;else{t.yaw=e.leadYaw+mt;let o=i.content.weapons.get(t.weapon).idle;Xt(t,o,i.tick)}}else is(t,e.base,e.leadYaw,"shove_a",e.release+a,i.rules.ring)}var Jo=15/30,Qo=va("push",Jo),jn=va("push",Qo.end),jl=jn.end-Jo,rp=jl+.4,El=.26,op=.08,lp=1.65,tu=1.55;function Yy(t,e,i,a){let r=i.progress;if(i.stage==="launch"){let o=(i.frame-i.frames)*t.tick+.23333333333333334;if(o<0?ae(a,_r(i.take+"_v").clip,i.release+i.frame*t.tick):ae(a,va("push").clip,o),wa(a,i.from,i.to,r*(1.32-.32*r),t.rules.ring),a.yaw=i.leadYaw+mt+ht(i.leadYaw,i.launchYaw)*Ce(r),a.y=1.05*r+.6*ce(mt*r),a.opacity=1-Ce((r-.84)/.16),r<1)return;if(ui(t,e,"ingress",i.entry,{pane:i.entry.pane}),i.reversed){e.present=!1;let l=ps(e.mind,i.entry.pane);ui(t,e,"shatter",i.entry,{pane:l,site:i.entry})}Vi(i,"through",i.reversed?9:13)}else if(i.stage==="through"){if(a.opacity=0,r<1)return;i.lip=sa(i.exit,i.exit.yaw,.41),i.outYaw=i.exit.yaw+i.steer*.48,i.floor=sa(i.lip,i.outYaw,4.45),wa(a,i.lip,i.lip,1,t.rules.ring),a.yaw=i.outYaw+mt,ui(t,e,"egress",i.exit,{pane:i.exit.pane}),Vi(i,"exit",i.reversed?8:10)}else{if(wa(a,i.lip,i.floor,r*(1.26-.26*r),t.rules.ring),a.y=1.05*(1-r*r),a.opacity=Ce(r/.24),ae(a,va("push").clip,De(7/30,Jo,r)),r<1)return;i.rest=sa(i.floor,i.outYaw,Qo.forward-jn.forward,Qo.lateral-jn.lateral);let o=i.reversed?rp+va("rise").end:El+op+va("rise").end/lp;Vi(i,"recover",Math.round(o/t.tick)),ui(t,e,"slam",a);let l=i.reversed?t.events.at(-1):null;i.reversed?(e.present=!0,t.unit("p1").held=!1):t.emit("hurt",a,a.x,.24,a.z);let s=nd(t,a,i.reversed?88:xo[t.rules.tier].power);l&&(l.reversed=!0,l.damage=s)}}function sp(t,e,i){return!!t.held&&e?.stage==="recover"&&!e.reversed&&!e.rise&&!e.dodge&&Ah(i)&&dd(t.decks[t.weapon].cooldown[i]??0,t.clock)}function Uy(t,e,i,a){let r=a?.dodge&&!e.pressed.dodge;if(e.pressed.dodge=!!a?.dodge,i.rise||i.dodge)return;let o=a?.skills??(r?[{action:"roll"}]:[]);for(let l of o){if(l.up||!l.action||l.cancel)continue;let s=t.skill(e,l.action);if(s?.weapon===e.weapon&&sp(e,i,s.id)){i.dodge=s.id;return}}}function Hy(t,e,i,a){let r=e.frame*t.tick,o=e.reversed?jl:El,l=e.reversed?rp:e.dodge?El:El+op;if(i.yaw=e.outYaw+mt,r<=o){let p=o>0?r/o:1,f=va("push",Jo+p*jl),h=sa(e.floor,e.outYaw,Qo.forward-f.forward,Qo.lateral-f.lateral);wa(i,h,h,1,t.rules.ring),ae(i,f.clip,Jo+p*jl);return}if(r<l){ae(i,va("prone").clip,r-o);return}e.rise||(e.rise="rise",e.riseAt=Math.min(r,l),!e.reversed&&e.dodge&&dd(i.decks[i.weapon].cooldown[e.dodge]??0,i.clock)&&(ff(t,i,i.weapon,e.dodge),e.rise="roll",e.riseAt=Math.max(l,r-t.tick),e.frames=Math.round((e.riseAt+va(e.rise).end/tu)/t.tick),e.progress=ne(e.frame/e.frames)));let s=e.reversed?1:e.rise==="roll"?tu:lp,n=(r-(e.riseAt??l))*s,c=va(e.rise,n),u=sa(e.rest,e.outYaw,-c.forward,-c.lateral);wa(i,u,u,1,t.rules.ring),ae(i,c.clip,n);let d=e.rise==="roll"?.57:1.05;i.yaw+=ht(i.yaw,ee(i,a))*Ce((n-d)/(c.end-d))}function Zy(t,e,i){let a=e.mind,r=a.execution,{ring:o}=t.rules;if(r.progress=ne(++r.frame/r.frames),r.stage==="windup"||r.stage==="rush"){let n=r.stage==="windup"?r.frame:r.lead+r.frame;if(a.warning.progress=n/(r.lead+r.rush),r.locked||Oy(t,e,i,r,r.lead+r.rush-n),r.stage==="windup")qy(t,e,i,r),r.progress===1&&Vi(r,"rush",r.rush);else{let c=r.frames-r.frame;if(r.take==="shove"){let u=Math.min(1/(c+1),ip*t.tick/Math.max(.001,oe(e,r.origin)));wa(e,e,r.origin,u,o),ae(e,_r("shove_a").clip,r.contact-c*t.tick)}else{let u=Ha(e);is(e,r.origin,r.yaw,"tackle_a",r.frame*t.tick,o);let d=11*t.tick,p=oe(u,e);p>d&&wa(e,u,e,d/p,o)}!r.perfect&&c<=xo[t.rules.tier].perfect&&(a.warning.perfect=r.perfect=!0,ui(t,e,"catch",e)),r.progress===1&&$y(t,e,i,r)}return}if(r.stage==="miss"){let n=r.frame*t.tick,c=va(r.miss,n);return wa(e,r.start,sa(r.start,r.yaw,c.forward,c.lateral),1,o),ae(e,c.clip,n),e.yaw=r.yaw+c.yaw,r.progress===1?(r.miss==="slide"&&(e.yaw+=mt,ae(e,"idle_combat",0,!0)),.48):void 0}let l=r.reversed?i:e,s=r.reversed?e:i;if(r.stage==="clinch")Gy(t,r,l,s);else if(r.stage==="recover"){if(r.reversed||(Xt(e,"idle_combat",t.tick),wt(e,i,.18)),Hy(t,r,s,l),r.progress===1)return e.solid=!0,i.held=!1,r.reversed?.86:.26}else Ny(l,r,t),Yy(t,e,r,s);Object.assign(r.mark,{x:s.x,y:s.y,z:s.z})}var np={easy:{stock:1,refill:200,rest:71,read:1,angle:0},hard:{stock:2,refill:161,rest:48,read:2,angle:1},nightmare:{stock:3,refill:135,rest:35,read:3,angle:2}};function Xy(t){return{charges:np[t].stock,next:0,ready:0,count:0,last:-1,active:null,close:!1,previous:null,spentAt:-1,answered:-1}}function Ky(t,e,i,a,r){let o=e.mind.tactics,l=ee(i,e),s=ee(e,i),n=.28,c=i.x+o.vx*n,u=i.z+o.vz*n,d=oe(i,e),p,f=-1/0;for(let h=0;h<8;h++){let m=gi(t,e,i,h);if(!m)continue;let v=m.endX-c,g=m.endZ-u,x=v*re(l)-g*ce(l),w=ze(v,g),y=t.rules.ring-ze(m.endX,m.endZ);if(r&&w>d-1.1||a?.area&&w<a.range+.25||!r&&!a?.area&&Math.abs(x)<1.25)continue;let k=o.drift>1?1:o.drift<-1?-1:o.side,b=Math.max(0,2.5-y)*2+Math.abs(w-2.2)*(r?1.25:.74)+(w<1.6?1:0),M=Math.min(2.4,Math.abs(x))*(a?.area?.2:r?.98:1)-b+(x*k<0?.37:0)+(a?.area?Math.min(w-a.range,1.5):0);M<=f||(f=M,p=m)}return p&&(p.line=s,p.avoid=a?.start??-1,p.area=!!a?.area,p.press=r),p}function rs(t,e,i,a){let r=t.mind.duelist;r.charges===e.stock&&(r.next=t.ticks+e.refill),r.charges--,r.ready=t.ticks+e.rest,r.count++,r.last=a?.start??r.last,r.active=i,r.spentAt=t.ticks,r.close=!1,st(t.mind.tactics)}function ol(t,e){let i=e.mind.duelist,a=np[t.rules.tier];for(;i.charges<a.stock&&e.ticks>=i.next;)i.charges++,i.next+=a.refill;return a}function Ba(t,e){let i=e.mind.duelist;return ol(t,e),i.charges>0&&e.ticks>=i.ready}function Sc(t,e,i,a){return ws(t,e,i,"combo",a,null)}function Oo(t,e,i,a,r=null){return ws(t,e,i,"mindgame",a,r)}function ws(t,e,i,a,r,o){let l=e.mind.duelist,s=ol(t,e);if(l.charges<=0||e.ticks<l.ready||!i)return!1;i[a]=r,o&&(i.line=ee(e,o),i.avoid=o.start??-1,i.area=!!o.area),rs(e,s,i,o);let n=e.yaw+i.dir*mt/4;return t.emit("morrow",e,e.x,.08,e.z,{cue:"quickstep",dir:i.dir,yaw:n,length:ze(i.endX-e.x,i.endZ-e.z)}),l.previous="footwork",ae(e,i.clip,0),!0}function Vy(t,e,i){return ws(t,e,i,"arena","arenaFlank",null)}function Jy(t,e,i,a,r=null){return i?(i.line=r??e.yaw,i.adaptSlip=!0,i.area=!1,ws(t,e,i,"adapt",a,null)):!1}function Qy(t,e,i,a,r=!1){let o=e.mind.duelist,l=ol(t,e);if(o.charges<=0||e.ticks<o.ready)return!1;let s=Jd(e,{ranged:!1,eta:r?6:12},i,r);return s.adapt=a,rs(e,l,s,null),o.previous="ward",mc(t,e,s),!0}function e4(t,e,i,a,r){let o=e.mind,l=o.tactics,s=o.duelist,n=ol(t,e),c=!!r?.defendOnly||!!o.chain;if(!s.charges||e.ticks<s.ready||l.bait||l.intent==="cutoff"||o.routePane>=0||o.practiceExecution||o.bladePlan?.practice||o.verdict||o.rehearsal||o.final)return;let u=oe(i,e),d=o.wait-e.clock;s.close&&(u<=4.5||e.clock-o.since>.36)&&(s.close=!1);let p=!l.exchange&&!s.count?l.intent==="study"?1.4:.67:l.whiffs?0:.32;if(d>p)return;let f=a&&a.start!==s.last&&u<=a.range+.38&&a.eta<=22&&(a.ranged||a.eta>0)&&re(ee(e,a)-e.yaw)>.2;if(f&&a.ranged&&u<=4.5&&s.answered===l.exchange||s.close&&d>0&&f&&a.ranged)return;let h=!o.spar&&!a&&!l.exchange&&!s.count&&l.intent==="pursue"&&u>7.15&&l.flight>2.5&&Math.abs(l.drift)<1.5&&!l.crossing&&re(ee(e,i)-e.yaw)>.96||!a&&d<=0&&u>7.35&&l.flight>2.5&&Math.abs(l.drift)<1.5&&l.intent==="pursue"&&!l.crossing&&re(ee(e,i)-e.yaw)>.96,m=!o.spar&&!f&&d<=0&&u>4.2&&!l.escapes.length&&(l.retreatReads??0)>=1&&l.intent!=="withdraw"&&l.exchange>=1,v=h||m||(!f||s.close&&a.ranged)&&d<=0&&u>4.5&&(l.exchange||o.spar||s.close)&&(s.close||l.flight>1.25&&l.exchange&&!l.escapes.length||u>7.5&&l.observed&&l.intent!=="withdraw"),g=!v&&!f&&d<.16&&u<3.35&&l.exchange&&l.pressure>1.25&&!l.escapes.length&&l.lastAttack>o.since-.7&&(s.previous!=="footwork"||e.ticks-s.spentAt>135)&&(n.angle===2||l.intent==="withdraw");if(!f&&(c||o.combo?.active||o.mindgame?.active||o.arena?.active||o.adapt?.active)||!f&&!v&&!g||g&&!o.spar&&d>0&&Di(t,e,i))return;let x=f?a:null,w=vo(t.state.seed,s.count,"blade",4),y=x&&!x.ranged&&!x.area&&w<n.read,k=x&&x.eta>=10&&(x.area||!x.ranged&&(x.heavy||s.previous==="ward"||w>=n.read)||x.ranged&&s.previous==="ward"&&n.angle&&u>4.5);if(v||k||g){let M=h?gi(t,e,i,0,{fullStride:!0}):Ky(t,e,i,x,!!v||!!x?.ranged);if(M){h?Object.assign(M,{fullStride:!0,press:!0,avoid:-1}):m&&Object.assign(M,{press:!0,retreatDrive:!0}),rs(e,n,M,x);let P=e.yaw+M.dir*mt/4;if(!o.spar&&(h||m)){let z=yt(e.x,e.z,ee(e,i),t.rules.ring),S=l.recentNative??[];Vo(e,{tick:e.ticks,exchange:l.exchange,source:"pursuitStep",chosen:"quickstep",attackKey:null,role:"mobility",reason:h?"fullStridePursuit":"retreatDriveStep",seeded:!1,streak:{previousKey:S.at(-1)??null,runLength:S.length>=2&&S[0]===S[1]?2:S.length?1:0,capped:!1},context:{gap:gt(u),flight:gt(l.flight),drift:gt(l.drift),orbit:gt(l.orbit),pressure:gt(l.pressure),whiffs:l.whiffs,retreatReads:l.retreatReads??0,escapes:l.escapes.length,charges:s.charges,intent:l.intent,rimClear:gt(z)},eligibleCount:1,eligibleNativeCount:0,alternatives:[],candidates:[{id:"quickstep",attackKey:null,role:"mobility",native:!1,eligible:!0,rejectReason:null,score:1}]})}return t.emit("morrow",e,e.x,.08,e.z,{cue:"quickstep",dir:M.dir,yaw:P,length:ze(M.endX-e.x,M.endZ-e.z)}),s.previous="footwork",ae(e,M.clip,0),"footwork"}}if(!f||x.area||x.eta>(y?9:16)||x.eta<3&&!x.ranged)return;let b=Jd(e,x,l.side,y);return rs(e,n,b,x),s.previous="ward",mc(t,e,b),"ward"}function t4(t,e,i){let a=e.mind,r=a.duelist,o=r.active,l=a.stage==="footwork";if(!(l?n2(t,e,i,o):mc(t,e,o)))return;let s=oe(e,i),n=l?!o.blocked:o.contacts>0;if(r.active=null,o.adapt)return n||(r.ready=Math.max(r.ready,e.ticks+Math.ceil(.43/t.tick))),{rest:n?0:.43,adapt:o.adapt,ward:!l,met:n,blocked:l?!n:!1,counter:!l&&o.turned&&s<=3.6?g0(o):null};if(l&&(o.combo||o.mindgame||o.arena)){n||(r.ready=Math.max(r.ready,e.ticks+Math.ceil(.43/t.tick)));let c=o.combo?"combo":o.mindgame?"mindgame":"arena";return{rest:n?0:.43,[c]:o[c],blocked:!n}}if(!n)return r.ready=Math.max(r.ready,e.ticks+Math.ceil(.43/t.tick)),{rest:.43};if(o.fullStride){if(!a.spar){let c=a.tactics,u=c.recentNative??[],d=u.length>=2&&u[0]==="pursuit"&&u[1]==="pursuit",p=re(ee(e,i)-e.yaw)>.72,f=c.flight>1.35?2.45:2.55,h=c.flight>4.6?2.85:3.72,m=yt(e.x,e.z,ee(e,i),t.rules.ring);return p&&!d&&m>=2.65&&s>=f&&s<=h?{rest:0,pursue:!0,keepRead:!0,attack:"pursuitCut"}:{rest:0,pursue:!0,keepRead:!0,carrySpeed:5.6}}return{rest:0,pursue:!0}}if(!a.spar&&!a.tactics.exchange&&!o.ranged&&!o.press)return{rest:.12};if(o.turned&&s<=3.6)return{counter:g0(o)};if(r.close=s>4.5&&(o.ranged||o.press)&&r.charges>0,r.close)return{rest:Math.max(0,r.ready-e.ticks)*t.tick,pursue:!0};if(!a.spar&&!a.tactics.exchange&&o.ranged)return{rest:.11,pursue:!0};if(o.retreatDrive)return{rest:0,pursue:!0,keepRead:!0};if(s<=4.05&&re(ee(e,i)-e.yaw)>.54){let c=s>(mi(e,i)?3.05:2.65)?"pursuit":"quick",u=a.tactics.recentNative??[];return!a.spar&&u.length>=2&&u[0]===c&&u[1]===c&&s<=(c==="quick"?3.15:3.75)?{rest:0,pursue:!!(o.ranged||o.press),keepRead:!0}:{attack:c}}return{rest:.11,pursue:!!(o.ranged||o.press)}}function a4(t,e,i,a){let r=e.mind,o=r.duelist.active;if(!o||!a)return!1;if(r.stage==="ward")return a2(t,e,i,a,o);let l=o.adaptSlip?!a.ranged:o.avoid===(i.action??i).start;if(r.stage!=="footwork"||o.fullStride||o.area||a.area||!l||o.frame<6||o.frame>19)return!1;let s=(e.x-o.x)*re(o.line)-(e.z-o.z)*ce(o.line);return Math.abs(s)<(a.ranged?.55:1.02)?!1:(t.emit("morrow",e,e.x,.7,e.z,{cue:"slip"}),!0)}var cp=3.86955,Ue={id:"attack",clip:"run_attack_01",at:.25,length:.68,reach:4.15,responseLead:.31,lunge:!0},up={id:"attack",native:"pursuitCut",clip:"run_attack_01",at:.25,length:.68,reach:5.65,halfAngle:.44,responseLead:.31,lunge:!0,fullLunge:!0},wl=[0,.5275,1.0612,1.5958,2.1261,2.6469,3.1529,3.6391,4.1];function bl(t){let e=ne(t*30,0,wl.length-1),i=Math.min(Math.floor(e),wl.length-2);return De(wl[i],wl[i+1],e-i)}function i4(t,e,i,a,r,o){if(a.move.fullLunge){if(o<=0)return;let n=a.drive??cp,c=Math.max(0,n-(a.driven??0));if(c<=0)return;let u=Math.min(c,bl(o*t.tick)-bl((o-1)*t.tick));if(u<=0)return;let d=ce(r.yaw),p=re(r.yaw),f=i.x-e.x,h=i.z-e.z,m=f*d+h*p,v=Math.abs(f*p-h*d),g=e.radius+i.radius,x=u;if(m>0&&v<g){let w=Math.max(0,m-Math.sqrt(Math.max(0,g*g-v*v)));x=Math.min(x,w)}if(x>0){let w=e.x,y=e.z;fi(t,e,r.yaw,x),a.driven=(a.driven??0)+ze(e.x-w,e.z-y)}return}o===0&&(a.drive=Math.min(2.4,Math.max(0,oe(e,i)-1.62)));let l=o>0?bl(o*t.tick)-bl((o-1)*t.tick):0,s=Math.min(a.drive*l/3.86955,oe(i,e)-e.radius-i.radius);s>0&&fi(t,e,r.yaw,s)}var r4=Object.freeze([0,.3674,.7523,1.0814,1.2811,1.3095,1.3095,1.3095,1.5034,1.9657,2.5175,2.9798,3.1736,3.1736,3.1736]),o4=Object.freeze([0,.0327,.5341,1.0084,1.4466,1.8423,2.197,2.5121,2.7891,3.0295,3.2347,3.4062,3.5454,3.6539,3.7331,3.7844,3.8094,3.8124]);function Gs(t,e){let i=ne(e*30,0,t.length-1),a=Math.min(Math.floor(i),t.length-2);return De(t[a],t[a+1],i-a)}var l4=Object.freeze({drawCut:r4,cleaveCut:o4}),Xe=Object.freeze({id:"drawCut",native:"drawCut",clip:"review_nodachi_combo_attack_03_01",at:.41,switchAt:.62,length:.8,reach:4.35,halfAngle:.9,responseLead:.36,power:42,comboRole:"escapeCatch",maxDrive:2.35}),Ua=Object.freeze({id:"cleaveCut",native:"cleaveCut",clip:"review_nodachi_combo_attack_02_04",at:.487,length:.96,reach:4.05,halfAngle:.92,responseLead:.36,heavy:!0,power:52,comboRole:"guardBreak",maxDrive:1.95}),Mt=Object.freeze({id:"moonArc",native:"moonArc",clip:"review_nodachi_skill_06_stop",at:.18,switchAt:.38,length:.48,reach:3.65,halfAngle:1.58,responseLead:.34,heavy:!0,power:48,comboRole:"wideFinish",maxDrive:0}),n6=Object.freeze({drawCut:Xe,cleaveCut:Ua,moonArc:Mt});function s4(t,e,i,a,r,o){let l=e.mind.tactics,s=oe(e,i),n=l.lastChosenId,c=Math.abs(l.drift)>1||Math.abs(l.orbit)>.75;if(s<=3.15&&(l.pressure>.75||l.whiffs>=1||c||o%3===1)&&n!=="moonArc")return{move:{...Mt,responseLead:.34},phase:"probe",tag:"role:moonArc",terminal:!1};if(s>=2.55&&s<=Xe.reach&&r>=1.9&&l.flight<3.2&&n!=="drawCut")return{move:{...Xe,responseLead:.34},phase:"probe",tag:"role:drawCut",terminal:!1};if(s<=Ua.reach&&(l.guards>.35||l.reversals>=1||o%3===2)&&n!=="cleaveCut")return{move:{...Ua,responseLead:.36},phase:"followup",tag:"role:cleaveCut",terminal:!0};if(s<=Xe.reach&&r>=1.9&&n!=="drawCut")return{move:{...Xe,responseLead:.34},phase:"probe",tag:"role:drawCut",terminal:!1};if(s<=Mt.reach&&n!=="moonArc")return{move:{...Mt,responseLead:.34},phase:"probe",tag:"role:moonArc",terminal:!1};if(s<=3.15){let u=l.recentNative?.length>=2&&l.recentNative[0]==="quick"&&l.recentNative[1]==="quick";return{move:s<=2.9&&!u?{...a.quick,responseLead:.34}:{...a.opening,responseLead:.42},phase:"probe",tag:"probe",terminal:!1}}return null}function n4(t,e,i,a,r,o,l,s,n,c=!1,u=null){let d=e.mind.tactics,p=oe(e,i),f=l?.seenWeapon??e.mind.combo?.watch?.weapon;if(a==="hit"){let h=Math.abs(d.drift)>1.25||Math.abs(d.orbit)>.85||!!l?.probeEscape;if(mi(e,i)){if(u!=="moonArc"&&p<=3.45)return{move:{...Mt,responseLead:.3},warnKind:"strike",tag:"hitWide",useLeadAim:!1};if(u!=="drawCut"&&p<=Xe.reach&&s>=1.85)return{move:{...Xe,responseLead:.28},warnKind:"strike",tag:"hitClose",useLeadAim:!1};if(p<=o.pursuit.reach)return{move:{...o.pursuit,responseLead:.28},warnKind:"strike",tag:"hitClose",useLeadAim:!0}}if(h&&u!=="moonArc"&&p<=Mt.reach)return{move:{...Mt},warnKind:"strike",tag:"hitWide",useLeadAim:!1};if(p>3.05&&u!=="drawCut"&&p<=Xe.reach&&s>=1.85)return{move:{...Xe},warnKind:"strike",tag:"hitClose",useLeadAim:!1};let m=r.fast??r.heavy;return m&&m.weapon===f&&p<=m.reach&&l.id%2===0?{move:{...m.move,responseLead:.5},warnKind:"copy",tag:"copy:"+m.id,useLeadAim:!1}:u!=="cleaveCut"&&p<=Ua.reach?{move:{...Ua},warnKind:"strike",tag:"hitHeavy",useLeadAim:!1}:u!=="moonArc"&&p<=Mt.reach?{move:{...Mt},warnKind:"strike",tag:"hitWide",useLeadAim:!1}:null}if(a==="immune"||n)return u!=="cleaveCut"&&p<=Ua.reach?{move:{...Ua},warnKind:"strike",tag:"guardBreakCleave",useLeadAim:!1}:null;if(a==="evaded"||c){let h=d.recentNative??[],m=h.length>=2&&h[0]==="pursuit"&&h[1]==="pursuit";if(Ra(e,i)||In(e,i)){if(u!=="moonArc"&&p<=3.55)return{move:{...Mt,responseLead:.28},warnKind:"strike",tag:"escapeWide",useLeadAim:!1};if(a==="evaded"&&!m&&p<=o.pursuit.reach)return{move:{...o.pursuit,responseLead:.28},warnKind:"strike",tag:"escapePursuit",useLeadAim:!1};if(!m&&p<=Ue.reach)return{move:{...Ue,responseLead:.28},warnKind:"strike",tag:"escapeCloseCut",useLeadAim:!1};if(!m&&p<=o.pursuit.reach)return{move:{...o.pursuit,responseLead:.28},warnKind:"strike",tag:"escapePursuit",useLeadAim:!1};if(u!=="drawCut"&&p<=Xe.reach&&s>=1.85)return{move:{...Xe,responseLead:.28},warnKind:"strike",tag:"escapeDrawCut",useLeadAim:!1}}return u!=="moonArc"&&p<=2.15?{move:{...Mt,responseLead:.38},warnKind:"strike",tag:"escapeWide",useLeadAim:!1}:u!=="drawCut"&&p<=Xe.reach&&s>=1.85?{move:{...Xe,responseLead:.44},warnKind:"strike",tag:"escapeDrawCut",useLeadAim:!1}:u!=="moonArc"&&p<=Mt.reach?{move:{...Mt,responseLead:.38},warnKind:"strike",tag:"escapeWide",useLeadAim:!1}:p<=o.pursuit.reach?{move:{...o.pursuit,responseLead:.3},warnKind:"strike",tag:"escapePursuit",useLeadAim:!0}:mi(e,i)&&!m&&p<=Ue.reach?{move:{...Ue,responseLead:.3},warnKind:"strike",tag:"escapeCloseCut",useLeadAim:!1}:null}return null}function c4(t,e,i,a,r,o){let{move:l,hits:s}=a;if(!l?.comboRole)return!1;let n=s[0];if(o<0){if(!r)return!1;let u=ze(e.mind.tactics.vxStep,e.mind.tactics.vzStep)>=.2;if(!r.locked&&u)return!1;a.readyAt??=a.index;let d=(a.index-a.readyAt)*t.tick;return r.locked?(l.id==="drawCut"||l.id==="moonArc"?ae(e,l.clip,0):ae(e,"parry_l",Math.min(.28,d)),!0):!1}ae(e,l.clip,o*t.tick),e.trail=Math.abs(o*t.tick-l.at)<=.14?1:0;let c=l4[l.id];if(!c||!l.maxDrive||!r)return!0;if(o===0){let u=yt(r.x,r.z,r.yaw,t.rules.ring),d=Math.max(0,oe(e,i)-1.55),p=l.habitBias?Math.max(d,.95):d,f=Gs(c,l.at);return a.comboDrive=Math.min(l.maxDrive,f,u,p),a.comboDriven=0,a.comboCurveAtHit=Math.max(.01,f),!0}if(o>0&&o<=n.frame&&(a.comboDrive??0)>0){let u=Math.max(0,a.comboDrive-(a.comboDriven??0));if(u<=0)return!0;let d=Math.max(0,Gs(c,o*t.tick)-Gs(c,(o-1)*t.tick)),p=Math.min(1,a.comboDrive/(a.comboCurveAtHit??1)),f=Math.min(u,d*p);if(f<=0)return!0;let h=ce(r.yaw),m=re(r.yaw),v=i.x-e.x,g=i.z-e.z,x=v*h+g*m,w=Math.abs(v*m-g*h),y=e.radius+i.radius,k=f;if(x>0&&w<y){let b=Math.max(0,x-Math.sqrt(Math.max(0,y*y-w*w)));k=Math.min(k,b)}if(k>0){let b=e.x,M=e.z;fi(t,e,r.yaw,k),a.comboDriven=(a.comboDriven??0)+ze(e.x-b,e.z-M)}}return!0}var au=Sr[2],iu=.6;function u4(t,e,i){let a=hi.break_guard.end-iu,r=au.end-.24,o=.56+a+r,l=e.stun>0||e.stunLength?Math.max(o,e.stunLength||i+Math.max(0,e.stun)):o,s=Math.max(0,i),n=Math.min(.56,l*.5),c=Math.min(r,Math.max(.18,l-n)*.45),u=Math.max(n+a,l-c);if(s<n)return ae(e,"hit_combat_f",s);if(s<u){let p=Math.max(.01,u-n),f=Math.min(1,(s-n)/p);return ae(e,hi.break_guard.clip,iu+f*a)}let d=s-u;if(e.stun>0||d<c){let p=c>0?Math.min(1,d/c):1;return ae(e,au.clip,.24+p*r)}return Xt(e,et.idle,t.tick)}function d4(t,e,i){return ae(t,hi.flourish.clip,Math.min(.52,.18+e*i))}function ru(t,e){let{end:i}=hi.dismiss;return ae(t,hi.dismiss.clip,Math.min(i,Math.max(0,e)))}var p4="walk_combat_loop_f_0",f4="walk_combat_loop_b_180",tr={easy:{obsDelay:ya.easy,condTakes:2,condGap:48,condPause:24,condLead:.5,baitRushes:1/0,lureTicks:0,lowHp:.25,intimidateTicks:114,intimidateCd:18,respectAt:5,signature:!1,holdTicks:0,sigCd:14},hard:{obsDelay:ya.hard,condTakes:1,condGap:42,condPause:21,condLead:.4,baitRushes:2,lureTicks:52,lowHp:.32,intimidateTicks:99,intimidateCd:15,respectAt:4,signature:!0,holdTicks:48,sigCd:11},nightmare:{obsDelay:ya.nightmare,condTakes:1,condGap:38,condPause:19,condLead:.34,baitRushes:2,lureTicks:46,lowHp:.38,intimidateTicks:87,intimidateCd:13,respectAt:3,signature:!0,holdTicks:44,sigCd:9}};function _c(t,e){let i=t.mind.mindgame?.cond,a=tr[e];return!i||!a||i.offers<=0||i.sprung?!1:i.offers<3||i.takes>=a.condTakes}function dp(t,e){return!t.respectShown&&t.preciseCounters>=tr[e].respectAt-1}function ll(t){let e=t.mind;return!!e.final||!!e.decision||!!e.verdict||!e.focus&&t.health<=t.maxHealth*.1}function Lt(t){t.stage=t.active?`${t.active.kind}:${t.active.stage}`:null}function h4(){return{stage:null,lastReason:null,cond:{offers:0,takes:0,sprung:0,at:0},bait:{rushes:0,at:0,watch:null},intimidateAt:0,composed:0,preciseCounters:0,respectPending:!1,respectShown:!1,respected:!1,signatureAt:0,signatureDone:0,active:null}}function Qe(t,e="reset"){let i=t.mind.mindgame;i&&(i.bait.watch=null,i.active&&(i.lastReason=e,i.active=null),Lt(i))}var di=(t,e,i,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:i,...a});function m4(t,e,i,a){let r=e.mind.mindgame;if(!r||ll(e))return;let o=t.events.find(l=>l.kind==="parry"&&l.unit===i.id);!o||!(t.content.weapons.get(i.weapon).moves.get("guard").perfect?o.perfect:a<=5*t.tick+1e-9)||(r.preciseCounters++,!r.respectShown&&r.preciseCounters>=tr[t.rules.tier].respectAt&&(r.respectPending=!0))}function v4(t,e,i,a){let r=e.mind,o=r.mindgame;if(!o||t.result)return;let l=tr[t.rules.tier],s=o.bait.watch;if(s){if(e.clock>s.until||e.stun>0||r.stage==="stunned")!s.counted&&e.clock>s.until&&(o.bait.rushes=Math.max(0,o.bait.rushes-1)),o.bait.watch=null;else if(!s.counted){let n=a?.start>=s.at&&!a.ranged&&oe(e,i)<=4.1,c=i.action?.id==="dash"&&i.action.start>=s.at&&i.clock-i.action.start>=l.obsDelay*t.tick&&oe(e,i)<s.gap-.55;(n||c)&&(s.counted=!0,o.bait.rushes++)}}}function g4(t,e,i,a){let r=ee(i,e),o=a.area||a.eta>19,l=o?[3,5,2,6,4]:[1,7,2,6,3,5],s=null,n=-1/0;for(let c of l){let u=gi(t,e,i,c);if(!u)continue;let d=ze(u.endX-i.x,u.endZ-i.z),p=t.rules.ring-ze(u.endX,u.endZ);if(!(p<.85))if(o){if(d<a.range+.12||d>6.6)continue;let f=(c===3||c===5?.7:c===4?.45:0)-Math.abs(d-(a.range+.65))*.65+Math.min(2,p)*.35;f>n&&(n=f,s=u)}else{let f=(u.endX-i.x)*re(r)-(u.endZ-i.z)*ce(r);if(Math.abs(f)<1.1||d<1.45||d>4.4)continue;let h=Math.min(2.4,Math.abs(f))-Math.abs(d-2.3)*.8+Math.min(2,p)*.35;h>n&&(n=h,s=u)}}return s}function Ns(t,e,i){let a=oe(e,i)<2.2?[1,7,2,6]:[0,1,7],r=null,o=-1/0;for(let l of a){let s=gi(t,e,i,l);if(!s)continue;let n=ze(s.endX-i.x,s.endZ-i.z),c=t.rules.ring-ze(s.endX,s.endZ);if(c<.85||n<1.25||n>3.55)continue;let u=-Math.abs(n-2.1)+Math.min(2,c)*.3;u>o&&(o=u,r=s)}return r}function x4(t,e,i){let a=oe(e,i);for(let r of[4,3,5]){let o=gi(t,e,i,r);if(o&&ze(o.endX-i.x,o.endZ-i.z)>=a+1&&t.rules.ring-ze(o.endX,o.endZ)>=.9)return o}return null}function y4(t,e,i,a){let r=e.mind,o=r.mindgame,l=tr[t.rules.tier];if(!o||!l.signature||ll(e)||o.active||r.combo?.active||r.arena?.active||r.adapt?.active||r.chain||r.routePane>=0||r.practiceExecution||r.bladePlan?.practice||r.rehearsal||e.clock<o.signatureAt||e.clock<r.openUntil||e.stun>0)return null;let s=!r.tactics.exchange&&!r.duelist.count?r.tactics.intent==="study"?1.4:.67:r.tactics.whiffs?0:.32;if(r.wait-e.clock>s||!a||a.ranged||!(a.charged||a.heavy&&a.id!=="attack"&&a.eta>=12)||a.eta<6||a.eta>54||a.start===r.duelist.last||oe(e,i)>a.range+1.15||!Ba(t,e))return null;let n=g4(t,e,i,a);return!n||!Oo(t,e,n,"sigSlip",a)?null:(o.signatureAt=e.clock+l.sigCd,o.active={kind:"signature",stage:"slip",start:e.ticks,threatStart:a.start,struck:!1,guardFirst:-1},Lt(o),di(t,e,"signatureSlip"),"footwork")}function ou(t,e,i,a,r){let o=e.mind,l=o.tactics,s=o.mindgame,n=tr[t.rules.tier];if(!s||ll(e)||s.active||o.combo?.active||o.arena?.active||o.adapt?.active||o.chain||o.routePane>=0||o.practiceExecution||o.bladePlan?.practice||o.rehearsal||e.stun>0||e.clock<o.openUntil||e.clock<o.wait||l.bait||l.intent==="cutoff")return null;if(s.respectPending&&!s.respectShown&&!a){s.respectShown=!0,s.respectPending=!1,s.respected=!0,l.side*=-1,l.intent="circle",s.cond.at=Math.min(s.cond.at,e.clock+1.5),di(t,e,"respect");let f=Ba(t,e)?x4(t,e,i):null;return f&&Oo(t,e,f,"respectBack")?(s.active={kind:"respect",stage:"step",start:e.ticks},Lt(s),{stage:"footwork"}):(s.active={kind:"respect",stage:"walk",start:e.ticks,duration:30},Lt(s),{stage:"mindgame"})}let c=oe(e,i);if(!a&&l.exchange>=1&&e.clock>=s.intimidateAt&&i.health>0&&i.health<=i.maxHealth*n.lowHp&&c>=2.1&&c<=8.5&&!l.escapes.length)return s.intimidateAt=e.clock+n.intimidateCd,st(l),s.active={kind:"intimidate",stage:"walk",start:e.ticks,duration:n.intimidateTicks,panicKind:null,panicTick:-1},Lt(s),di(t,e,"intimidate"),{stage:"mindgame"};s.cond.offers>=3&&s.cond.takes<n.condTakes&&(s.cond.offers=0,s.cond.takes=0,s.cond.at=Math.max(s.cond.at,e.clock+4.5));let u=!o.spar&&o.memory.findLast(f=>At(o,f)),d=!!(u&&u.serial!==l.lastMove),p=s.bait.rushes>=n.baitRushes&&e.clock>=s.bait.at;if(!a&&!p&&l.exchange>=1&&l.observed>=1&&!l.escapes.length&&l.pressure<=1.35&&e.clock>=s.cond.at&&c<=3.45&&Math.abs(ht(e.yaw,ee(e,i)))<=1.06&&(o.spar||!Di(t,e,i))){let f=s.cond.offers>=3&&s.cond.takes>=n.condTakes;if(f||!d&&s.cond.offers<3&&(l.exchange>=2||s.respected))return s.active={kind:"condition",stage:"cut1",trap:f,start:e.ticks,gapStartClock:0,startGap:c,taken:!1},Lt(s),{move:{...r.opening,responseLead:.42,mindgame:"cond1"},kind:"strike"}}return null}function w4(t,e,i,a,r,o){let l=e.mind,s=l.mindgame,n=s?.active;if(!n||r)return Qe(e,r?"stepBlocked":"inactive"),null;let c=oe(e,i);if(a==="respectBack")return n.stage="stance",n.start=e.ticks,n.duration=20,Lt(s),{stage:"mindgame"};if(a==="panicDash")return Qe(e,"panicPunish"),c<=4.35?{move:c>3.15?Ue:{...o.quick,responseLead:.28},kind:"strike"}:null;if(a==="sigSlip"){if(n.struck||c>5.8)return Qe(e,n.struck?"slipInterrupted":"slipEscaped"),null;let u=i.action;return u&&u.start===n.threatStart&&(u.release!=null?i.clock<u.start+(u.impact??u.release+.18):u.next===0)?(n.stage="waitRelease",n.start=e.ticks,n.duration=36,Lt(s),{stage:"mindgame"}):(n.stage="cut1",Lt(s),{move:c>3.25?{...Ue,power:34,responseLead:.28,mindgame:"sig1"}:{...o.quick,power:34,responseLead:.28,mindgame:"sig1"},kind:"strike"})}return a==="sigDash"?n.struck||c>4.4?(Qe(e,n.struck?"dashInterrupted":"dashEscaped"),null):(n.stage="punish",Lt(s),{move:{...o.sweep,power:46,responseLead:.22,mindgame:"sigPunish"},kind:"strike"}):null}function b4(t,e,i,a,r){let o=e.mind,l=o.tactics,s=o.mindgame;if(!s||o.combo?.active||o.arena?.active||o.adapt?.active||a.move.arena||a.move.adapt)return null;if(ll(e)||e.health<=e.floor||o.splits<o.phase&&e.clock>=o.deadline)return Qe(e,"threshold"),null;let n=tr[t.rules.tier],c=s.active,u=oe(e,i);if(c){if(c.kind==="condition"){if(c.stage==="cut1")return a.outcome==="parried"||!a.landed&&u>4.5?(Qe(e,"condCut1Broken"),null):(c.stage="cut2",Lt(s),{move:{...r.quick,responseLead:.3,mindgame:"cond2"},kind:"strike"});if(c.stage==="cut2")return a.outcome==="parried"?(Qe(e,"condCut2Parried"),null):c.trap?(c.stage="trapPause",c.start=e.ticks,c.duration=n.condPause,Lt(s),di(t,e,"conditionTrap"),{stage:"mindgame"}):(c.stage="gap",c.start=e.ticks,c.duration=n.condGap,c.gapStartClock=i.clock,c.startGap=u,s.cond.offers++,Lt(s),di(t,e,"conditionGap",{offer:s.cond.offers}),{stage:"mindgame"});if(c.stage==="cut3")return s.cond.sprung++,s.cond.offers=0,s.cond.takes=0,s.cond.at=e.clock+7.5,Qe(e,a.landed?"condTrapHit":"condTrapWaited"),a.landed||(o.openUntil=e.clock+.55,o.wait=e.clock+.72,l.intent="watch"),null}if(c.kind==="signature"){if(c.stage==="cut1")return a.outcome==="parried"||!a.landed&&u>3.7?(Qe(e,"sigCut1Failed"),null):(c.stage="cut2",Lt(s),{move:t.rules.tier==="hard"&&a.outcome==="evaded"&&u>r.quick.reach?{...Xe,power:34,mindgame:"sig2"}:{...r.quick,power:34,responseLead:.28,mindgame:"sig2"},kind:"strike"});if(c.stage==="cut2")return a.outcome==="parried"||!a.landed&&u>4?(Qe(e,"sigCut2Failed"),null):(c.stage="hold",c.start=e.ticks,c.duration=n.holdTicks,c.guardFirst=-1,Lt(s),di(t,e,"signatureHold"),{stage:"mindgame"});if(c.stage==="punish")return s.signatureDone++,Qe(e,a.landed?"sigPunishHit":"sigPunishMiss"),a.landed||(o.wait=e.clock+.62),null}return c.kind==="falseVuln"&&c.stage==="catch"?(Qe(e,a.landed?"falseVulnCaught":"falseVulnMiss"),a.landed||(o.wait=e.clock+.58),null):(Qe(e,"castEnd"),null)}return a.outcome==="parried"||a.flank||a.move.id==="counter"||o.rehearsal||o.practiceExecution||o.bladePlan?.practice||e.stun>0||e.clock<o.openUntil||o.fragment?null:s.bait.rushes>=n.baitRushes&&e.clock>=s.bait.at&&u<=4.35&&l.pressure<=1.35&&(o.spar||!Di(t,e,i))?(s.bait.rushes=0,s.bait.at=e.clock+9.5,s.bait.watch=null,s.active={kind:"falseVuln",stage:"lure",start:e.ticks,duration:n.lureTicks,startGap:u,rushTick:-1},Lt(s),di(t,e,"falseVuln"),{stage:"mindgame"}):(n.baitRushes<1/0&&(s.bait.watch={until:e.clock+1.15,at:i.clock,gap:u,counted:!1}),null)}function k4(t,e,i,a,r){let o=e.mind,l=o.tactics,s=o.mindgame,n=s?.active,c=tr[t.rules.tier];if(!n||ll(e)||e.health<=e.floor)return Qe(e,"aborted"),{stage:"hunt"};let u=e.ticks-n.start,d=oe(e,i),p=ee(e,i);if(n.kind==="respect"){if(oa(e,p,t.tick),n.stage==="walk"){let f=2.6*t.tick,h=e.x-ce(p)*f,m=e.z-re(p)*f;return ze(h,m)<=t.rules.ring-e.radius&&(e.x=h,e.z=m),Xt(e,f4,t.tick),u>=n.duration&&(n.stage="stance",n.start=e.ticks,n.duration=20,Lt(s)),null}return d4(e,u,t.tick),u>=n.duration?(Qe(e,"respected"),o.wait=e.clock+.36,{stage:"hunt"}):null}if(n.kind==="condition"){if(oa(e,p,t.tick),n.stage==="gap"){if(Xt(e,et.idle,t.tick),!n.taken){let f=a?.start>=n.gapStartClock,h=u>=c.obsDelay&&d<=n.startGap-.5&&d<=2.9;(f||h)&&(n.taken=!0,s.cond.takes++)}return u>=n.duration?(s.cond.offers>=3&&s.cond.takes<c.condTakes?(s.cond.offers=0,s.cond.takes=0,s.cond.at=e.clock+4.5):s.cond.at=e.clock+1.4,Qe(e,n.taken?"condGapTaken":"condGapIgnored"),o.wait=e.clock+.25,{stage:"hunt"}):null}if(n.stage==="trapPause")return ae(e,"combo_attack_01_04",Math.min(.045,u*t.tick)),u>=n.duration?d>5.4?(s.cond.offers=0,s.cond.takes=0,Qe(e,"condTrapEscaped"),o.wait=e.clock+.45,{stage:"hunt"}):(n.stage="cut3",Lt(s),{move:d>3.7?{...Ue,responseLead:c.condLead,mindgame:"cond3"}:{...r.sweep,responseLead:c.condLead,mindgame:"cond3"},kind:"strike"}):null}if(n.kind==="falseVuln"&&n.stage==="lure"){if(oa(e,p,t.tick),u<9?ae(e,"combo_attack_01_04",.49+u*t.tick):Xt(e,et.idle,t.tick),a&&!a.ranged&&d<=3.9)return n.stage="catch",Lt(s),{move:{...r.quick,responseLead:.3,mindgame:"falseCatch"},kind:"strike"};let f=i.action?.id==="dash"&&i.clock-i.action.start>=c.obsDelay*t.tick,h=l.flight<-2;return(f||h)&&d<=Math.min(3.25,n.startGap-.4)?(n.stage="catch",Lt(s),{move:{...r.quick,responseLead:.3,mindgame:"falseCatch"},kind:"strike"}):u>=n.duration?(Qe(e,"bluffCalled"),di(t,e,"bluffBreak"),o.openUntil=e.clock+.78,o.wait=e.clock+.84,l.intent="watch",{stage:"hunt"}):null}if(n.kind==="intimidate"){if(oa(e,p,t.tick),d>2.2?(fi(t,e,p,Math.min(1.55*t.tick,d-2.1)),Xt(e,p4,t.tick)):xs(t,e,p,(d-2.05)*1.5,l.side*1.32),n.panicKind){if(e.ticks-n.panicTick>=c.obsDelay){if(n.panicKind==="guard"){if(i.action?.id==="guard"&&i.clock-i.action.start<=t.rules.parryWindow-.08)return null;if(d>4.5&&Ba(t,e)){let f=Ns(t,e,i);if(f&&Oo(t,e,f,"panicDash"))return{stage:"footwork"}}return Qe(e,"intimidateGuardPunish"),d>4.5?(l.intent="pursue",o.wait=e.clock,{stage:"hunt"}):{move:d>3.3?Ue:{...r.sweep,responseLead:.3},kind:"strike"}}if(n.panicKind==="flee"){if(d>3.7&&Ba(t,e)){let f=Ns(t,e,i);if(f&&Oo(t,e,f,"panicDash"))return{stage:"footwork"}}return Qe(e,"intimidateFleePunish"),d>4.5?(l.intent="pursue",o.wait=e.clock,{stage:"hunt"}):{move:d>3.25?Ue:{...r.pursuit,responseLead:.3},kind:"strike"}}}}else{let f=i.action?.id;if(f==="roll"||f==="dash"||l.flight>2.15)n.panicKind="flee",n.panicTick=e.ticks;else if(f==="guard")n.panicKind="guard",n.panicTick=e.ticks;else if(a&&!a.ranged&&d<=3.8)return Qe(e,"intimidateSwing"),{move:{...r.quick,responseLead:.32},kind:"strike"}}return u>=n.duration&&(!n.panicKind||e.ticks-n.panicTick<c.obsDelay)?(s.composed++,l.side*=-1,l.intent="circle",Qe(e,"intimidateComposed"),di(t,e,"intimidateEnd"),o.wait=e.clock+.32,{stage:"hunt"}):null}if(n.kind==="signature"){if(oa(e,p,t.tick),n.stage==="waitRelease"){ae(e,"parry_l",Math.min(.22,u*t.tick));let f=i.action;return!f||f.start!==n.threatStart||(f.release!=null?i.clock>=f.start+(f.impact??f.release+.18):f.next>0)||u>=n.duration?n.struck||d>5.8?(Qe(e,"sigWaitAborted"),{stage:"hunt"}):(n.stage="cut1",Lt(s),{move:d>3.25?{...Ue,power:34,responseLead:.28,mindgame:"sig1"}:{...r.quick,power:34,responseLead:.28,mindgame:"sig1"},kind:"strike"}):null}if(n.stage==="hold"){if(u<14?ae(e,"combo_attack_01_04",Math.min(.048,u*t.tick)):ae(e,"parry_l",Math.min(.22,(u-14)*t.tick)),i.action?.id==="guard"){if(n.guardFirst<0&&(n.guardFirst=e.ticks),e.ticks-n.guardFirst>=c.obsDelay)return n.stage="waitGuard",n.start=e.ticks,n.duration=45,Lt(s),null}else n.guardFirst=-1;return u>=n.duration?(s.signatureDone++,Qe(e,"signaturePatientOpen"),di(t,e,"signatureOpen"),o.openUntil=e.clock+.8,o.wait=e.clock+.85,l.intent="watch",{stage:"hunt"}):null}if(n.stage==="waitGuard"){if(ae(e,"parry_l",.22),i.action?.id==="guard"&&i.clock-i.action.start<=t.rules.parryWindow+t.tick&&u<n.duration)return null;if(d<=6.2&&Ba(t,e)){let f=Ns(t,e,i);if(f&&Oo(t,e,f,"sigDash"))return{stage:"footwork"}}return d<=4.35?(n.stage="punish",Lt(s),{move:d>3.35?{...Ue,power:46,responseLead:.24,mindgame:"sigPunish"}:{...r.sweep,power:46,responseLead:.24,mindgame:"sigPunish"},kind:"strike"}):(Qe(e,"sigNoDash"),{stage:"hunt"})}}return null}function z4(){let t=0,e=!1,i,a;return({unit:r,foe:o,combat:l},s)=>{let{cast:n,warning:c,tactics:u}=o.mind;if(!n?.flank){let v=u.escapes,g=v.at(-1);t=v.length>=2&&g===v.at(-2)?g:0,e=!t&&v.length===3&&v[0]===g,i=null;return}if(!t&&!e||(!i&&c?.locked&&!n.next&&(i={x:r.x,z:r.z,yaw:ee(r,o)}),!i||!n.next))return;let{x:d,z:p,yaw:f}=i;i=null;let h=(r.z-p)*Math.sin(f)-(r.x-d)*Math.cos(f);if(Math.abs(h)<.85)return;let m=Math.sign(h);if(m!==Math.sign(n.bias)){n.landed||s("switch");return}n.landed&&(l.rules.tier==="nightmare"&&(e||a===m)?s("answer"):t===m&&s(m>0?"right":"left"),a=m)}}function M4(){let t=z4(),e,i,a=0,r,o,l,s=-1/0,n=-1/0,c=0;return(u,d,p)=>{let{combat:f,unit:h,foe:m}=u,v=m.mind;if(f.result||Za(v)||v.decision||v.verdict||m.health<=.1*m.maxHealth)return;t(u,p);let g=v.mindgame.active,x=v.marker;if(g?.kind==="signature"&&g.stage==="slip"&&!g.struck&&x?.heavy&&!x.ranged&&!x.landed&&!x.defended&&v.recording&&v.recording.start===g.threatStart&&v.recording.outcome==="miss"){let z=oe(h,m)-f.reach(m,h,x.reach);z>0&&z<.35&&p("near")}f.rules.tier==="nightmare"&&v.adapt.active&&v.cast?.move.adapt&&v.cast.landed&&h.health<r&&h.health>0&&p("read");let w=h.x-m.x,y=h.z-m.z,k=e==null?0:(h.x-e)*w+(h.z-i)*y;a=m.present&&!h.held&&!h.action&&!h.ultimate&&!h.hitstop&&k>0&&k>1.5*f.tick*Math.hypot(w,y)?a+1:0,a===Math.round(1.5/f.tick)&&p("retreat"),e=h.x,i=h.z;let b=h.maxHealth*.1;r>b&&h.health>0&&h.health<=b&&p("low"),r=h.health;let M=v.recording?.serial===v.serial,P=M?v.recording:v.memory.at(-1);if(v.serial!==c&&(c=v.serial,P?.serial===c&&P.id!=="attack")){let z=M?-1:-2,S=v.memory.at(z-1);S?.serial===c-2&&P.start-S.start<=14&&pi(P,S)&&pi(P,v.memory.at(z))&&p("repeat")}for(let z of d)z.kind==="morrow"&&z.unit===m.id&&z.cue==="respect"&&p("respect"),z.cue==="shatter"&&l&&m.health<o&&v.serial>v.read&&P?.serial===v.serial&&!pi(l,P)&&p("lie"),!(z.kind!=="parry"||z.unit!==h.id)&&(z.perfect||!u.kit.moves.get("guard")?.perfect&&h.clock-u.lastUse.guard<=5*f.tick+1e-9?(f.clock-n<=12&&!dp(v.mindgame,f.rules.tier)&&p("counter"),n=f.clock):(f.clock-s<=12&&p("block"),s=f.clock));l=v.stage==="predict"?v.cast.move:null,o=m.health}}function P4(t,e){let i=t.move.lead,a=Math.ceil(.2/e.tick);if(i.length<a)return!1;let r=i.at(-1);for(let o=0;o<a;o++){let l=i[i.length-1-o];if(l.tick!==r.tick-o||l.clip!==e.content.weapons.get(l.weapon).idle||Math.hypot(l.x-r.x,l.z-r.z)>.05)return!1}return!0}function S4(t,e,i,a){let r=t.filter(o=>!o.trap&&!o.broken&&o.next===o.move.hits.length);i&&r.length===3?a("combo"):r.some((o,l)=>l&&r[l-1].index===o.index-1&&P4(o,e))&&a("perfect")}function _4(t,e){let i=t.x-e.x,a=t.z-e.z;return i*Math.sin(e.yaw)+a*Math.cos(e.yaw)<-.5*Math.hypot(i,a)}function C4(){let t,e,i,a=!1;return({combat:r,foe:o,unit:l},s,n)=>{let c=o.mind;if(r.result||Za(c)||c.decision||c.verdict||o.health<=.1*o.maxHealth)return;let u=r.rules.tier==="nightmare",{execution:d,aerial:p}=c;c.perfect&&(t=c.perfect.beats),d?.stage==="recover"&&d.frame>=18&&e!==d&&(e=d,d.reversed?u&&n("again"):n("execution")),p&&!p.gravity&&p.frame>=p.surface+42&&i!==p&&(i=p,n("aerial"));let f=u&&c.phase===2&&c.splits===2&&o.health<=.18*o.maxHealth;f&&!a&&(c.stage==="hunt"||c.stage==="stunned")&&(a=!0,n("final"));for(let h of s)if(!(h.kind!=="morrow"||h.unit!==o.id))switch(h.cue){case"fracture":case"reversal":f||n("false");break;case"foresee":n("future");break;case"survive":r.rules.tier==="easy"&&c.future?.steps&&c.future.index===c.future.steps.length-1&&n("inversion");break;case"restore":r.rules.tier!=="easy"&&n("inversion");break;case"drawGlass":!c.blades?.theft&&!dp(c.mindgame,r.rules.tier)&&n("blades");break;case"usurp":n("stolen");break;case"forge":c.cast?.move?.weapon&&c.cast.move.weapon!==o.weapon&&n("weapon");break;case"step":c.transit?.stage==="land"&&_4(o,l)&&n("behind");break;case"perfectEnd":t&&S4(t,r,u,n),t=null;break}}}var lu={left:[.12,2.6629],right:[2.9029,2.5434],retreat:[5.5663,3.5328],block:[9.2191,3.7519],repeat:[13.091,2.7802],switch:[15.9912,3.266],lie:[19.3772,2.8373],counter:[22.3345,2.849],low:[25.3035,3.7575],false:[29.181,2.9132],execution:[32.2142,3.0822],future:[35.4164,3.6848],stolen:[39.2212,3.9769],aerial:[43.3181,3.4868],perfect:[46.9249,3.3223],blades:[50.3672,3.6588],weapon:[54.1461,4.2111],behind:[58.4772,2.1568],inversion:[60.7539,3.2891],answer:[64.163,3.0222],again:[67.3052,1.801],combo:[69.2262,3.5843],final:[72.9305,4.0622],near:[77.1126,2.168],respect:[79.4006,2.3983],read:[81.9189,3.9215]},L4={left:"Always to your left.",right:"Always to your right.",retreat:"How much farther do you intend to run?",block:"You mistake survival for resistance.",repeat:"You have shown me this already.",switch:"Ah… so you were listening.",lie:"You taught me that lie.",counter:"Now you have my attention.",low:"There. That is the look I wanted.",false:"Which one of us did you trust?",execution:"Allow me to correct your stance.",future:"You have already died here.",stolen:"Let me show you what your power was meant to do.",aerial:"Who told you the ground was yours?",perfect:"Even your hesitation belongs to me.",blades:"There is a way out. Find it.",weapon:"An interesting choice. Let us share it.",behind:"Behind you.",inversion:"Let us dispense with gravity.",answer:"I knew your answer before you did.",again:"Again.",combo:"Do you recognize the man who taught me this?",final:"Enough distractions. Look at me.",near:"Was that it?",respect:"There you are.",read:"You thought I'd make the same mistake twice?"},su="/app/motions/audio/morrow/dialogue.mp3",A4={respect:6,read:6,near:5,lie:5,again:5,switch:4,counter:4,answer:4,left:4,right:4,low:3,retreat:3,block:3,repeat:3,combo:3,final:3},R4={near:.16,respect:.24,read:.48,left:.48,right:.48,answer:.48,low:.48,final:.45,inversion:.05,behind:.05},T4=new Set(["commit","vision","seal","cleave","perfectLock","airLock","toll","tell","predict","warn"]);function kl(t,e){let{foe:i,result:a}=t,r=i.mind;return a||r.verdict||Za(r)||r.decision||r.split||r.awake!==1||i.health<=i.maxHealth*.1||r.future?.stage==="fall"?!1:r.stage==="turn"?e==="inversion"&&r.phase<1.31-.025||e==="aerial"&&r.phase>=1.88:!0}function F4(t,e,i,a,r){let{boss:o,hero:l}=e,s=o.x-l.x,n=o.z-l.z,c=i.matrixWorld.elements,u=s*c[0]+n*c[2],d=n*c[0]-s*c[2],p=Math.hypot(u,d);function f(m,v){r?m.value=v:m.setTargetAtTime(v,a,.055)}let h=t.pan;return h?.positionX?(f(h.positionX,u),f(h.positionY,o.y-l.y),f(h.positionZ,d)):h&&f(h.pan,.85*u/Math.max(1,p)),h?.positionX?1:1/(1+.025*Math.max(0,p-5))}function nu(t,e,i){let a=M4(),r=C4(),o=new Set,l,s,n,c,u,d=-1/0,p=0;function f(x,w=0){if(u||o.has(x))return;let y=A4[x]??1,k=y>=6?5:11;w<d+k||(!c||y>c.rank)&&(c={id:x,rank:y,age:0})}function h(x,w){for(let b of w)(T4.has(b.cue)||b.kind==="parry")&&(p=.22),(b.cue==="plunge"||b.cue==="vanish"||b.cue==="ingress"||b.cue==="shatter"||b.cue==="turnback")&&(c=null,u&&(u.interrupted=!0));c&&!kl(x,c.id)&&(c=null),u&&!kl(x,u.id)&&(u.interrupted=!0);let y=x.combat.clock,k=b=>f(b,y);a(x,w,k),r(x,w,k)}function m(){if(!n)return;let{source:x,gain:w}=n;if(t.voices.delete(x)){let y=t.ctx.currentTime;w.cancelScheduledValues(y),w.setTargetAtTime(0,y,.014),x.stop(y+.075)}i.speech(0),n=null}function v(x,w){let{ctx:y,voices:k}=t;if(!l||k.size>=22||u.age>=w-.12||!u.resuming&&u.age>.15)return;let b=y.createBufferSource(),M=y.createGain(),P=y.createPanner?.()??y.createStereoPanner?.();P?.positionX&&(P.panningModel="HRTF",P.refDistance=5,P.rolloffFactor=.13),b.buffer=l,b.connect(M),P?(M.connect(P),P.connect(t.dialogue)):M.connect(t.dialogue);let z=y.currentTime,S=M.gain;S.value=0,n={source:b,gain:S,pan:P,at:z-u.age,fresh:!0},b.onended=()=>k.delete(b),k.add(b);let L=w-u.age;i.speech(Math.max(.05,L-.48)),b.start(z,x+u.age,L),u.started=!0}function g(x,w){if(!w)return;let y=t.audible&&t.speech&&t.levels.voices>0;if(!s&&!l&&y&&!x.result&&!x.foe.mind.verdict&&!Za(x.foe.mind)&&!x.foe.mind.decision&&(s=t.sampleFile(su).then(k=>{k?l=k:s=null},()=>{s=null})),u&&(u.age=n?Math.max(0,t.ctx.currentTime-n.at):u.age+w),c){c.age+=w;let{id:k,age:b}=c,{tactics:M}=x.foe.mind,P=k==="blades"&&M.escapes.length>=2&&M.escapes.at(-1)===M.escapes.at(-2),z=k==="final"&&(x.unit.action||x.unit.ultimate);!kl(x,k)||P||z?c=null:b>=(R4[k]??.17)&&(p<=.04||b>=.36)&&(!y||l||b>=.6)&&(u={id:k,age:0},c=null,o.add(k),d=x.combat.clock+lu[k][1])}if(u){let[k,b]=lu[u.id];if(u.interrupted||!kl(x,u.id)||u.age>=b)m(),u=null;else if(!y)n&&(u.age=Math.max(0,t.ctx.currentTime-n.at),u.started=!1,u.resuming=!0),m();else if(u.started||v(k,b),n){let M=t.ctx.currentTime,P=F4(n,x,e,M,n.fresh),z=p>0&&t.levels.effects?.58:.95;n.gain.setTargetAtTime(P*z,M,n.fresh||z<.9?.013:.053),n.fresh=!1}}p=Math.max(0,p-w)}return{observe:h,update:g,seeked(){c=null,p=0},pause(){n&&(u.age=t.ctx.currentTime-n.at,u.started=!1,u.resuming=!0),m()},dispose(){m(),u=c=null,l=s=null,t.samples?.delete(su)},get busy(){return!!(u||c)},get caption(){return u?L4[u.id]:""}}}var I4=new Set(["tell","perfectLock","airLock","toll","heartbeat","huntWarn","seal"]),D4=new Set(["riposte","huntHit","huntClash","deflect","bind","egress","shatter","fracture","reversal","turnback","airReverse","slam","airCrash","caught","win","loss"]),j4=new Set(["crack","scatter","wind","bow","depth","pulse","pass","through","hush","perfectGap","drawGlass","shed","forge"]),cu={commit:"cast",swing:"cast",huntCut:"cast",cleave:"cast",shear:"cast",strike:"cast",airDraw:"cast",airCut:"cast",drawGlass:"cast",shed:"cast",forge:"cast",dash:"mirror",ingress:"mirror",egress:"mirror",pass:"mirror",through:"mirror",huntPortal:"mirror",huntVanish:"mirror",deflect:"defense",bind:"defense",huntClash:"defense",riposte:"contact",miss:"outcome",huntEvade:"outcome",slam:"floor",airLand:"floor",land:"floor",depth:"floor"},E4=[1,1.055,.945],Li=[1,1.045,.955],W4=[1.14,1.21,1.07],uu=[.89,.95],B4=[1.07,1.13,1.02];function En(t){return Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0}function O4(t){return Object.hasOwn(cu,t)?cu[t]:null}function q4(t){return I4.has(t)?0:D4.has(t)?1:j4.has(t)?3:2}function $4(t,e,i){let a=t.x-e.x,r=t.z-e.z,o=(t.y??0)-(e.y??0),l=i.matrixWorld.elements,s=a*l[0]+r*l[2],n=r*l[0]-a*l[2],c=Math.hypot(s,n),u=Math.hypot(s,o,n),d=.84*s/Math.max(1,c),p=1/(1+.045*Math.max(0,u-4)),f=n>1.5?.92:1;return{x:s,y:o-.75,z:n,planar:c,distance:u,stereoPan:d,stereoAtten:p,rearScale:f}}function du(t,e){if(!t||t.distance<=.5)return 1;let i=Math.max(0,t.distance-4),a=1/(1+.012*i);if(e){let r=4/(4+.22*i),o=t.z>1.5?1.12:1;return Math.min(1.85,a/r*o)}return a}function G4(t,e,i=0,a=!1){if(t===0)return 1;let r=1;return(e>0||i>6)&&(t===1?r=Math.max(.8,1/(1+.07*Math.max(0,e-2)+.018*Math.max(0,i-8))):t===3?r=Math.max(.52,1/(1+.22*e+.04*Math.max(0,i-4))):r=Math.max(.66,1/(1+.14*Math.max(0,e-1)+.03*Math.max(0,i-6)))),a&&(r*=t===1?.88:t===3?.62:.78),r}function Ta(t,e,i,a){return t.key===e&&i-t.at<a?t.streak=(t.streak+1)%3:(t.key=e,t.streak=0),t.at=i,t.streak}function N4(t,e,i,a,r,o){let l=a;if(t==="deflect"){let s=Ta(r,"deflect",o,.7);l=W4[s]}else if(t==="brace"){let s=Ta(r,"brace",o,.7);l=uu[s%uu.length]}else if(t==="quickstep"){let s=Ta(r,"quickstep",o,.8);l=B4[s]}else t==="turnblade"&&(r.key="turnblade",r.streak=0,r.at=o);return{sample:e,gain:i,rate:l}}function Y4(t,e,i){if(!t||!(t.mirrorExit||t.airPursuit||t.airborne||t.slam||t.fullLunge||t.lunge||t.native||t.comboRole||t.warnKind||t.heavy||t.castSerial!=null))return null;let a="swing",r=.26,o=1,l=t.native||"swing";t.mirrorExit?(a="shear",r=t.fullLunge?.3:.27,o=t.fullLunge?1.06:1.12,l=t.fullLunge?"mirrorExitCut":"mirrorExitClose"):t.airPursuit==="dash"?(a="airCut",r=.27,o=t.airExtended?.96:1.06,l=t.airExtended?"airKite":"airDash"):t.airPursuit==="slam"||t.slam?(a="airCut",r=.24,o=.84,l="airSlam"):t.native==="cleaveCut"?(a="cleave",r=.29,o=.94,l="cleaveCut"):t.native==="moonArc"?(a="cleave",r=.27,o=1.1,l="moonArc"):t.native==="drawCut"?(a="shear",r=.26,o=1.02,l="drawCut"):t.warnKind==="counter"?(a="strike",r=.29,o=1.06,l="counter"):t.fullLunge?(a="huntCut",r=.31,o=1.04,l="fullLunge"):t.native==="sweep"?(a="swing",r=.28,o=.9,l="sweep"):t.native==="quick"?(a="swing",r=.24,o=1.12,l="quick"):t.airborne?(a="airCut",r=.25,o=1,l="air"):t.heavy?(a="cleave",r=.28,o=.98,l="heavy"):t.lunge&&(a="huntCut",r=.27,o=1.08,l="lunge");let s=Ta(e,l,i,2.6);return s>0&&(o*=E4[s]),{sample:a,gain:r,rate:o}}function U4(t,e,i,a){if(t==="evade"){let n=!!(e?.airPursuit||e?.airborne),c=e?.mirrorExit?"evadeMirror":n?"evadeAir":"evade",u=n?.25:.24,d=e?.mirrorExit?1.24:n?1.22:1.18,p=Ta(i,c,a,2);return p>0&&(d*=Li[p]),{sample:"huntEvade",gain:u,rate:d}}let r=.22,o=1.05,l="whiff";e?.slam?(r=.16,o=.84,l="whiffSlam"):e?.mirrorExit?(r=.25,o=1.12,l="whiffMirror"):e?.airPursuit==="dash"||e?.airborne?(r=.24,o=1.14,l="whiffAir"):e?.fullLunge||e?.lunge?(r=.28,o=.92,l="whiffLunge"):(e?.heavy||e?.native==="cleaveCut")&&(r=.26,o=.89,l="whiffHeavy");let s=Ta(i,l,a,2.4);return s>0&&(o*=Li[s],(l==="whiffLunge"||l==="whiffHeavy"||l==="whiffSlam")&&(o=Math.min(.97,o))),{sample:"miss",gain:r,rate:o}}function pu(t,e,i,a){if(t==="slam"){if(e?.outcome==="parried")return{sample:"slam",gain:.19,rate:1.05};if(e?.outcome==="hit")return{sample:"slam",gain:.27,rate:.96};if(e?.outcome==="whiff"||e?.outcome==="evaded"){let r=Ta(i,"slamMiss",a,2.4);return{sample:"slam",gain:.29,rate:.92*Li[r]}}return null}if(e?.mirrorLand||e?.pane>=0){let r=Ta(i,"mirrorLand",a,2);return{sample:"airLand",gain:.26,rate:1.05*Li[r]}}if(e?.move==="evasiveLand"){let r=Ta(i,"evasiveLand",a,2);return{sample:"airLand",gain:.22,rate:.95*Li[r]}}if(e?.landing){let r=(e.height??0)>=1.5,o=Ta(i,r?"highLand":"dropLand",a,2);return{sample:r?"land":"airLand",gain:r?.22:.2,rate:(r?1.02:.98)*Li[o]}}return null}function fu(t,e,i,a){let r=!!(t.fullLunge||t.heavy||t.slam),o=!!(t.airPursuit||t.airborne),l=Number.isFinite(t.x)&&Number.isFinite(t.z)||r||o||!!t.mirrorExit||!!t.lunge||!!t.native;if(t.kind==="parry"){if(t.perfect){let f=1;if(l){f=t.mirrorExit?1.06:r?.95:o?1.04:1;let h=Ta(i.parry,"perfect",a,2);h>0&&(f*=Li[h])}return{sample:"riposte",gain:.43,rate:f}}let d=e?"bind":"deflect",p=1;if(l){p=t.mirrorExit?1.08:o?1.06:r?.93:1.02;let f=Ta(i.parry,d,a,2);f>0&&(p*=Li[f])}return{sample:d,gain:.31,rate:p}}let s=.31,n=1.04,c="light";t.slam?(s=.36,n=.86,c="slam"):r?(s=.36,n=.94,c="heavy"):t.mirrorExit?(s=.34,n=1.1,c="mirror"):o&&(s=.33,n=1.08,c="air");let u=Ta(i.hurt,c,a,2);return u>0&&(n*=Li[u]),{sample:"huntHit",gain:s,rate:n}}var hu={awaken:.24,duel:.31,warn:.28,feint:.21,predict:.29,caught:.26,shatter:.26,swing:.26,pulse:.135,win:.28,loss:.28,vanish:.29,reflections:.24,tell:.32,fracture:.235,reversal:.25,drawGlass:.21,seal:.25,shear:.24,cleave:.27,usurp:.2,shed:.18,forge:.19,ingress:.24,egress:.34,recall:.28,release:.23,execution:.26,commit:.24,catch:.22,clinch:.26,turnback:.22,slam:.31,foresee:.27,vision:.3,toll:.31,rewind:.25,survive:.29,plunge:.36,restore:.29,airDraw:.18,airLock:.24,airCut:.22,airReverse:.3,airRuin:.23,airLand:.19,airCrash:.26,perfectStart:.26,perfectDraw:.18,perfectLock:.25,perfectCut:.24,perfectGap:.13,perfectTrap:.29,perfectEnd:.22},Ys=60/78,Cc=t=>2**(t/12),mu=[0,0,3,-2].map(Cc),H4=[0,-1,-5,-7].map(Cc),vu=[-6,1,-3,4,6].map(Cc),gu={quickstep:["huntEvade",.19,1.07],deflect:["deflect",.285,1.14],brace:["bind",.27,.89],turnblade:["huntClash",.36,.92]},xu={adapt:["feint",.22,1.24],adaptFailed:["shatter",.22,1.28],signatureSlip:["huntEvade",.21,1.18],signatureHold:["bind",.18,1.12],signatureOpen:["perfectGap",.2,1.15],falseVuln:["hush",.16,1.18],bluffBreak:["fracture",.24,1.16],intimidate:["depth",.2,.78],intimidateEnd:["release",.15,1.08],conditionGap:["feint",.16,.92],conditionTrap:["huntWarn",.28,1.08],arenaHerd:["huntPortal",.18,.96],arenaTrap:["seal",.26,.94],arenaAbort:["perfectGap",.18,1.22],slip:["huntEvade",.18,1.26],decoyFracture:["fracture",.18,1.32],respect:["bow",.22,1.05]},Z4=new Set(["shatter","fracture","reversal","turnback","caught","airReverse"]);function $i(){return{key:"",streak:0,at:-1/0}}function X4(t){let e=0,i=0,a,r=-1,o=-1,l=-1,s=-1,n=null,c=null,u=null,d=$i(),p=$i(),f=$i(),h=$i(),m=new Map;function v(M,P=1,z=0,S,L){if(!(!t.audible||!(M==="pulse"?t.levels.music:t.levels.effects)))return t.hall?.play(M,hu[M],P,z,S,L)}function g(){a?.setTargetAtTime(0,t.ctx.currentTime,.018),a=void 0}function x(){g(),e=i=0}function w(){x(),r=-1,o=-1,l=-1,s=-1,n=null,c=null,u=null,d=$i(),p=$i(),f=$i(),h=$i(),m.clear()}function y(){w(),t.hall?.choke?.("all",.014)}function k(M,P=0,z=0,S){let L=En(P),C=t.ctx?.currentTime??0;if(Object.hasOwn(gu,M)){if(!t.audible||!t.levels.effects)return;let[A,R,_]=gu[M];if(M!=="quickstep"){if(M!=="turnblade"&&C>=r&&C-r<.09)return;r=C}M==="turnblade"&&t.hall?.choke?.(["cast","defense"],.014);let{sample:D,gain:T,rate:I}=N4(M,A,R,_,d,C);return t.hall?.play(D,T,I,.84*L,S)}if(Object.hasOwn(xu,M)){if(!t.audible||!t.levels.effects)return;let A=m.get(M)??-1/0;if(C>=A&&C-A<.12)return;m.set(M,C);let[R,_,D]=xu[M];return t.hall?.play(R,_,D,.84*L,S)}if(M==="mirrorBurst")return!t.audible||!t.levels.effects||C>=s&&C-s<.18?void 0:(s=C,t.hall?.choke?.("cast",.016),t.hall?.play("dash",.24,1.08,.84*L,S));if(M==="castLock"){if(!t.audible||!t.levels.effects||!S?.fullLunge&&!S?.lunge&&!S?.mirrorExit&&!S?.airPursuit)return;if(S.castSerial!=null){if(S.castSerial===n)return}else if(C>=o&&C-o<.45)return;let A=S.mirrorExit?.26:S.fullLunge?.22:S.airPursuit?.21:.17,R=S.mirrorExit?1.22:S.airPursuit==="slam"?.92:S.airPursuit?1.18:S.fullLunge?1.16:1.08,_=t.hall?.play("commit",A,R,.84*L,S);return _&&(o=C,n=S.castSerial??null),_}if(M==="whiff"||M==="evade"){if(!t.audible||!t.levels.effects)return;if(S?.castSerial!=null){if(S.castSerial===u)return}else if(C>=l&&C-l<.08)return;let A=U4(M,S,f,C),R=t.hall?.play(A.sample,A.gain,A.rate,.84*L,S);return R&&(l=C,u=S?.castSerial??null),R}if(M==="swing"){if(!t.audible||!t.levels.effects||S?.castSerial!=null&&S.castSerial===c)return;let A=Y4(S,p,C);if(A){let R=t.hall?.play(A.sample,A.gain,A.rate,.84*L,S);return R&&(t.hall?.choke?.("cast",.012,R),S?.castSerial!=null&&(c=S.castSerial)),R}}if(M==="slam"&&S?.inversion&&S.inversion!=="easy")return v(M,S.inversion==="nightmare"?.76:1.12,.84*L,S);if(M==="slam"&&S?.outcome){if(!t.audible||!t.levels.effects)return;let A=pu("slam",S,h,C);if(A)return t.hall?.choke?.("cast",.014),t.hall?.play(A.sample,A.gain,A.rate,.84*L,S)}if(M==="airDraw"&&S?.move==="airLaunch")return!t.audible||!t.levels.effects?void 0:t.hall?.play("airDraw",.21,1.06,.84*L,S);if(M==="vision"||M==="toll")return v(M,vu[z]??vu[0],.78*L);if(M==="predict"||M==="reflections"){v(M);return}if(M==="step"||M==="tell"){if(M==="tell"){v(M,1,.76*L),t.footstep("light",!0);return}if(!t.audible||!t.levels.effects)return;if(S&&Number.isFinite(S.x)&&Number.isFinite(S.z)){let A=pu("step",S,h,C);if(A){let R=!!(S.mirrorLand||S.pane>=0),_=t.hall?.play(A.sample,A.gain,A.rate,.84*L,S,R?{carry:!0}:null);if(_||t.clips?.get("morrow_signal")?.length)return _}}t.footstep("light",!0);return}return(M==="ingress"||M==="egress")&&t.hall?.choke?.("mirror",M==="egress"?.014:.016),Z4.has(M)&&t.hall?.choke?.(["cast","mirror"],.014),M==="duel"||M==="perfectEnd"?(w(),t.hall?.choke?.(["cast","mirror","outcome"],.014),e=Ys):M==="shatter"||M==="fracture"||M==="reversal"?(g(),e+=Ys):(M==="vanish"||M==="perfectStart"||M==="win"||M==="loss"||M==="timeout")&&(w(),t.hall?.choke?.(["cast","mirror","outcome"],.014)),Object.hasOwn(hu,M)?v(M,M==="perfectDraw"||M==="perfectCut"?H4[z]??1:1,.84*L,S):void 0}function b(M,P){if(!P)return x();if(M<=0||(e-=M,e>0))return;a=v("pulse",mu[i]),i=(i+1)%mu.length;let z=2*Ys;e+=z*(1+Math.floor((-e+1e-9)/z))}return{cue:k,update:b,reset:y}}var Dr=48,Us=6,pp=Ke+.006,fp=`dot(vPoint.xz,vPoint.xz) <= ${Ze*Ze}`,K4=`
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec2 vFacet;
  void main() {
    vPoint = (modelMatrix * vec4(position,1.)).xyz;
    vLocal = position.xz;
    vFacet = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
  }`,V4=`
  uniform vec2 uEdge, uOrigin;
  uniform float uProgress, uLock, uLockSnap, uGuard, uEcho, uReduced, uGrip, uPerfect;
  uniform float uRemaining, uLate, uReach;
  uniform sampler2D uCracks;
  uniform samplerCube uSky;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec2 vFacet;
  float line(float d, float width) {
    return 1.-smoothstep(width*.23,width+min(.023,fwidth(d)),abs(d));
  }
  // Only the last duel is lit from inside the fracture. The mirror stays
  // visible between the cuts, even when a long shot covers both fighters.
  vec4 lastMark(float r, float edge) {
    float heat = smoothstep(.58,.94,uProgress);
    float width = min(1.,3.2/uReach);
    float rim = line(edge,.0065*width);
    float bevel = exp(-edge*uReach*13.);
    // The second cut holds its distance from the true edge for a delayed
    // swing. Both boundaries are visible from the first frame.
    float echo = uLate*line(edge-.085/uReach,.003*width);
    float d = mix(r,1.-r,uGuard)-uProgress;
    float front = (1.-uReduced)*exp(-abs(d)*15.);
    float wake = mix(smoothstep(-.04,.08,-d),.72,uReduced);
    // Spread the glass over the full angle even in a narrow firing lane.
    float span = uEdge.x > 0. ? max(.045,uEdge.y) : 1.;
    vec2 p = vec2(vLocal.x/span,vLocal.y);
    float glass = texture2D(uCracks,.356*p+.5).r;
    float fork = glass*(.27+.73*wake+1.85*front);
    float plant = exp(-r*uReach*5.)*(.41+.59*uLock);
    // A bright sliver travels along each lip as the timing wave passes.
    float runner = line(d,.009)*(.12+.88*bevel)*(1.-uReduced);
    float blade = rim*(.8+.35*uLock)+echo*(.37+.48*uLock);
    // One tapered incision per remaining stroke, measured in metres to
    // preserve their spacing across melee and ranged attacks.
    float pitch = min(.20,.27*uReach*span);
    float x = abs(vLocal.x)*uReach/pitch;
    if (uRemaining > 2.5) x = min(x,abs(x-1.));
    else if (uRemaining > 1.5) x = abs(x-.5);
    float tooth = x*3.8+abs((1.-r)*uReach-.165)*6.5;
    float cuts = (1.-smoothstep(.65,1.+min(.7,fwidth(tooth)),tooth))*step(0.,vLocal.y);
    vec3 fire = mix(vec3(1.84,.027,.012),vec3(1.83,.72,.094),uGuard);
    vec3 white = vec3(1.54,1.23,.98);
    vec3 seam = mix(fire,vec3(.42,.74,1.28),uEcho);
    float glint = .52*front*blade+.86*runner+cuts*(.68+.62*heat);
    float glow = .038+.036*wake+.24*bevel+.24*plant;
    vec3 col = fire*(glow+blade)+seam*fork;
    col += white*(glint+heat*(.72*blade+.54*fork)+plant*fork);
    float alpha = .115+.04*heat+.33*bevel+.38*plant+.83*blade+.8*glint+.79*fork;
    return vec4(col,min(.98,alpha));
  }

  vec4 hallMark(float r, float edge) {
    float t = uProgress;
    float d = mix(r,1.-r,uGuard)-t;
    float heat = smoothstep(.67,1.,t);
    float metre = 1./max(1.,uReach);
    float committed = uLock*(1.-uGuard);
    float railW = mix(.009,max(.015,.052*metre),committed);
    float lip = line(edge,railW);
    float bevel = exp(-max(0.,edge)*19.);
    float advance = line(d,.008+.005*committed)*smoothstep(.09,.24,r);
    float halo = exp(-abs(d)*16.)*(1.-uReduced);
    float wake = smoothstep(-.16,.09,-d);
    // Broken facets reflect different strips of the sky. A thin cold seam
    // separates that reflected light from the hot cut on the inside edge.
    vec2 radial = vLocal/max(.001,r);
    float cut = vFacet.y;
    float sweep = t*(1.-uReduced);
    float lane = dot(vLocal,vec2(.73,.64))-.15*cut;
    float caustic = exp(-13.*abs(lane+1.01-2.26*sweep));
    vec3 normal = normalize(vec3(radial.x*.23+cut*.14,1.,radial.y*.23-.16*cut));
    vec3 reflectRay = reflect(normalize(vPoint-cameraPosition),normal);
    vec3 silver = vec3(.58,.79,1.13);
    vec3 gold = vec3(1.64,.62,.096);
    vec3 flare = mix(vec3(1.29,.034,.018),gold,max(uGuard,uPerfect));
    vec3 seam = mix(flare,silver,uEcho);
    vec3 sky = textureCube(uSky,reflectRay).rgb;
    float fracture = texture2D(uCracks,.395*vLocal+.5).r;
    float fork = fracture*(.34+.29*wake+.44*heat+1.24*halo);
    float ridge = line(edge-max(.044,.14*metre),.004+.003*committed)*(.14+.72*cut+.44*committed);
    float rib = line(vFacet.x,.014)*cut*smoothstep(.23,.96,r);
    float trail = (.14+.26*cut+.22*caustic)*advance+.15*halo;
    float rim = lip*(.68+.46*heat+.58*committed+.48*uLockSnap) + ridge;
    // Once committed, anchor the exact sector corners and carve a crisp
    // center travel rail so narrow lunges and arcs read at gameplay distance.
    float sideEdge = uEdge.x < -.99999 ? 1. : dot(vec2(-abs(vLocal.x),vLocal.y),uEdge);
    float corner = committed*(1.-uGrip)*exp(-max(0.,1.-r)*uReach*3.6)*exp(-max(0.,sideEdge)*uReach*3.6);
    float spine = committed*(1.-uGrip)*line(vLocal.x,max(.008,.032*metre))*step(.08,vLocal.y)*smoothstep(.08,.2,r)*(1.-smoothstep(.96,1.,r));
    float focusLane = (1.-smoothstep(.52,.78,uEdge.y))*step(0.,uEdge.x);
    float alongM = vLocal.y*uReach, acrossM = abs(vLocal.x)*uReach;
    float notch = mod(alongM+.82*acrossM,1.35)-.675;
    float chevrons = committed*(1.-uGrip)*focusLane*line(notch,.042)*(1.-smoothstep(.35,.82,acrossM/max(.25,uEdge.y*uReach)))*smoothstep(.15,.28,r)*(1.-smoothstep(.9,1.,r));
    float snap = uLockSnap*(1.-uReduced)*(1.-uGuard);
    float lockSpec = snap*(.92*lip+.65*spine+.58*corner+.38*chevrons);
    vec3 col = sky*(.28+.69*cut+.36*caustic);
    col += flare*(.016+.032*wake+.042*committed+.15*bevel+rim+.55*spine+.45*chevrons);
    col += seam*(fork+trail+rib*.28+.32*corner);
    col += silver*(caustic*(.031+.23*cut+.42*rim)+.11*cut*ridge);
    col += vec3(1.,.78,.46)*(lip*(.32*committed+.42*heat+.36*uPerfect)+.58*spine+.82*corner+.48*chevrons+1.15*lockSpec);
    float alpha = (.24+.088*wake+.11*committed+.1*heat)*(1.-.5*uGuard);
    alpha += .68*lip+.38*ridge+.18*bevel+.56*fork+.28*advance+.23*halo+.13*rib+.52*spine+.54*corner+.46*chevrons+.48*lockSpec;
    if (uGrip > .5) {
      // Two slivers of an eclipse clamp shut in the direction of the
      // shove. Only a planted catch gets the four points on its perimeter.
      vec2 q = abs(vLocal);
      float shape = q.y+.61*q.x*q.x;
      float clench = .72*mix(t,.58,uReduced);
      float narrow = line(shape-(.9-clench),.012)*(1.-smoothstep(.23,.63,q.x));
      float tail = line(shape-(.92-clench),.039)*(1.-smoothstep(.16,.57,q.x));
      float needle = min(q.x,q.y);
      float points = line(needle-.26*edge,.011)*smoothstep(.76,.97,r)*uLock;
      float notch = line(needle,.016)*smoothstep(.67,.95,r)*uLock;
      float flareUp = .43*narrow+.19*tail+.72*points+notch;
      col += flare*flareUp + vec3(.89,.69,.49)*(.53*notch+.22*narrow);
      alpha += .72*flareUp;
    }
    // A floor-level train of facets points away from the firing pane.
    // The shrinking diamond meets the committed mark on the hit frame.
    if (uOrigin.x > 0.) {
      vec2 metres = vLocal*uOrigin.x;
      float across = abs(metres.x);
      float along = metres.y-uOrigin.y;
      float pulse = fract((along + across*.86)*.58 - t*2.*(1.-uReduced));
      float facets = (1.-smoothstep(.035,.12,abs(pulse-.5))) * (1.-smoothstep(.25,.60,across));
      float mark = line(abs(along)+across-(1.05-.94*t),.064);
      vec3 flame = vec3(2.1,.105,.028);
      col += flame*(.46*facets+.51*bevel) + vec3(1.7,1.16,.61)*mark;
      alpha += .41*facets+.64*mark;
    }
    return vec4(col,min(.97,alpha));
  }

  void main() {
    float r = length(vLocal);
    float side = dot(vec2(-abs(vLocal.x),vLocal.y),uEdge);
    float edge = uEdge.x < -.99999 ? 1.-r : min(1.-r,side);
    if (uRemaining > 0.) gl_FragColor = lastMark(r,edge);
    else gl_FragColor = hallMark(r,edge);
    if (!(${fp}) || r > 1.) discard;
    ${ge}
  }`;function J4(t){let e=new Ot,i=new qr(new Float32Array(Dr*9),3),a=vt(711),r=[];for(let p=0;p<Dr;p++){let f=a()**3;r.push(0,f,-.24,f,.76,f)}e.setAttribute("position",i),e.setAttribute("uv",new ye(r,2)),e.boundingSphere=new fh(new me,1.01);let o={...t,uGrip:{value:0},uPerfect:{value:0},uRemaining:{value:0},uLate:{value:0},uReach:{value:1},uOrigin:{value:new Sa},uEdge:{value:new Sa},uProgress:{value:0},uLock:{value:0},uLockSnap:{value:0},uGuard:{value:0},uEcho:{value:0},uReduced:{value:0}},l=new Ae(e,new Le({uniforms:o,vertexShader:K4,fragmentShader:V4,transparent:!0,depthWrite:!1}));l.name="Morrow warning",l.renderOrder=2;let s,n=!1,c=0;function u(){l.visible=!1,n=!1,c=0,o.uLockSnap.value=0}function d(p,f,h){if(l.visible=!!f&&f.reach>0&&f.halfAngle>0,!l.visible){n=!1,c=0,o.uLockSnap.value=0;return}let{x:m,z:v,reach:g,halfAngle:x,yaw:w,progress:y,locked:k,kind:b}=f;if(k&&!n&&b!=="predict"?c=1:k?p>0&&c>0&&(c=Math.max(0,c-p/.18)):c=0,n=!!k,l.position.set(m,pp,v),l.rotation.y=w,l.scale.set(g,1,g),s!==x){s=x,o.uEdge.value.set(Math.cos(x),Math.sin(x));let M=1/Math.cos(x/Dr);for(let P=0;P<=Dr;P++){let z=x*(2*P/Dr-1),S=Math.sin(z)*M,L=Math.cos(z)*M;P&&i.setXYZ(3*P-1,S,0,L),P<Dr&&i.setXYZ(3*P+1,S,0,L)}i.needsUpdate=!0}o.uOrigin.value.set(f.pane>=0?g:0,f.travel??0),o.uRemaining.value=f.final?Math.max(1,(f.total??1)-(f.beat??0)):0,o.uLate.value=f.final&&f.late?1:0,o.uReach.value=g,o.uProgress.value=J.clamp(y,0,1),o.uLock.value=k?1:0,o.uLockSnap.value=h?0:c,o.uGrip.value=b==="execution"?1:0,o.uPerfect.value=f.perfect?1:0,o.uGuard.value=b==="predict"?1:0,o.uEcho.value=b==="copy"?1:0,o.uReduced.value=h?1:0}return{mesh:l,update:d,reset:u}}var Q4=`
  attribute vec3 chip;
  attribute vec4 stamp;
  attribute vec4 dir;
  uniform float uReduced;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec3 vColor;
  varying vec3 vCut;
  varying vec4 vDir;

  mat2 turn(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }
  void main() {
    float t = stamp.z;
    float kind = stamp.w;
    float style = dir.w;
    bool echoStyle = style > .5 && style < 1.5;
    bool finalStyle = style >= 1.5;
    bool rise = kind == 4.;
    bool broken = kind == 3.;
    bool large = broken || rise;
    float reach = (large ? 1.75 : kind == 2. ? 1.12 : .76) * (finalStyle ? 1.15 : 1.);
    vColor = kind == 0. ? vec3(1.,.32,.086) :
             kind == 1. ? vec3(1.,.056,.038) :
             kind == 2. ? vec3(.52,1.08,1.52) :
             broken ? vec3(.35,.86,1.12) : vec3(1.,.51,.17);
    if (echoStyle && kind <= 2.) vColor = mix(vColor, vec3(.48,.92,1.38), .52);
    else if (finalStyle && kind <= 1.) vColor = mix(vColor, vec3(1.18,.42,.09), .32);
    vLocal = position.xz;
    vCut = vec3(t,chip.z,uReduced);
    vDir = dir;
    vec3 p = position;
    vec2 fwd = dir.xy;
    float fLen = length(fwd);
    fwd = fLen > .001 ? fwd / fLen : vec2(0.,1.);
    vec2 right = vec2(fwd.y,-fwd.x);
    if (chip.z > 0.) {
      float rawAngle = chip.x+dot(stamp.xy,vec2(.3,.7));
      float speed = chip.y;
      float distanceOut = reach*(.12+t*(.46+speed*.95));
      float height = rise ? .05+t*(.83+1.48*speed) :
        .86+t*(2.05*speed-.42)-4.9*t*t*(large ? .56 : .22);
      // Bias flying glass splinters along the strike or deflection plane instead of 360° radial spray.
      vec2 radial = vec2(cos(rawAngle),sin(rawAngle));
      vec2 launchDir = radial;
      if (dir.z > .35) {
        // Forward-driven cut cone with crisp shear spread.
        float spread = (fract(chip.x * .3183) - .5) * 1.45;
        launchDir = normalize(fwd * (1.15 + .55 * speed) + right * spread);
      } else if (dir.z < -.35) {
        // Deflection throws crisp angular shards off both sides of the glancing blade plane.
        float side = step(.5, fract(chip.x * .6366)) * 2. - 1.;
        launchDir = normalize(right * (side * (1.05 + .45 * chip.z)) + fwd * (.25 + .45 * speed));
      } else if (broken && dir.z > .05) {
        launchDir = normalize(mix(radial, fwd, .38));
      }
      p *= (large ? .14 : .086)*(.25+.75*chip.z)*(1.-t*t);
      p.yz = turn(rawAngle+speed*t*13.)*p.yz;
      p.xy = turn(5.*rawAngle-8.*t)*p.xy;
      p.xz += launchDir*distanceOut;
      p.y += height;
    } else {
      // Orient the floor fracture quad along the real strike direction.
      float stretch = dir.z > .35 ? 1.28 : dir.z < -.35 ? 1.15 : 1.;
      vec2 scaled = vec2(position.x * reach, position.z * reach * stretch);
      p.xz = right * scaled.x + fwd * scaled.y;
      p.y = ${pp+.002};
    }
    p.xz += stamp.xy;
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,e5=`
  uniform sampler2D uCracks;
  uniform samplerCube uSky;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec3 vColor;
  varying vec3 vCut;
  varying vec4 vDir;
  void main() {
    float t = vCut.x;
    float fade = 1.-smoothstep(.13,1.,t);
    if (vCut.y > 0.) {
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = pow(max(0.,dot(ray,vec3(-.3,.68,.67))),8.);
      float gleam = exp(-abs(ray.y+.17)*8.);
      vec3 c = textureCube(uSky,ray).rgb;
      c += vColor*(.14+.48*vCut.y+.27*gleam);
      c += vec3(1.,.92,.82)*(exp(-t*8.)+2.1*glint);
      gl_FragColor = vec4(c,fade*smoothstep(.0,.09,vPoint.y));
    } else {
      float along = vLocal.y;
      float across = vLocal.x;
      float r = length(vLocal);
      float shock = mix(.14+.82*t*(2.-t),.64,vCut.z);
      float split = texture2D(uCracks,.366*vLocal+.5).r;
      float style = vDir.w;
      bool echoStyle = style > .5 && style < 1.5;
      bool finalStyle = style >= 1.5;
      vec3 accent = echoStyle ? vec3(.62,.94,1.38) : finalStyle ? vec3(1.22,.92,.46) : vec3(1.,.86,.62);
      vec3 c;
      float alpha;
      if (vDir.z > .35) {
        // Directional cut cleavage: elongated forward chevron & hot seam (no flat circular ring).
        float shift = along - .24 * shock;
        float dist = length(vec2(across * 1.48, shift));
        float d = dist - shock * .92;
        float glow = exp(-14.*abs(d)) * smoothstep(-.65,.25,along);
        float front = 1.-smoothstep(-.03,.055,d);
        float seam = exp(-18.*abs(across)) * smoothstep(-.35,.92,along) * (1.-smoothstep(shock+.18,shock+.42,along));
        float chevron = exp(-14.*abs(abs(across)*1.15 - max(0.,shock - along)*.68)) * smoothstep(-.2,.85,along) * exp(-t*3.2);
        float light = split*(.82*front+1.35*glow) + .68*seam + .46*chevron;
        c = vColor*(.28+.74*light+.22*glow) + accent*(.58*seam+.42*chevron+light*glow*.6);
        alpha = fade*min(.92,light+.24*glow+.42*seam);
      } else if (vDir.z < -.35) {
        // Deflection shear: crisp cross-angled glass rebound wedge.
        float dist = length(vec2(across * .82, along * 1.42));
        float d = dist - shock * .9;
        float glow = exp(-15.*abs(d));
        float crossBar = exp(-16.*abs(along + .28*across)) * exp(-across*across*2.2);
        float counterBar = exp(-18.*abs(across - .32*along)) * exp(-along*along*3.4);
        float light = split*(.75*(1.-smoothstep(-.03,.05,d)) + 1.3*glow) + .85*crossBar + .52*counterBar;
        vec3 crossTint = echoStyle ? vec3(.72,1.06,1.42) : finalStyle ? vec3(1.26,.96,.52) : vec3(1.18,.88,.48);
        c = vColor*(.32+.76*light) + crossTint*(.68*crossBar+.42*glow) + vec3(.75,.95,1.2)*counterBar;
        alpha = fade*min(.94,light+.26*glow+.46*crossBar);
      } else {
        // Shatter / awaken / undirected fracture front; streak only when a real direction is supplied.
        float d = r-shock;
        float glow = exp(-14.*abs(d));
        float pool = exp(-r*4.8)*exp(-t*5.);
        float front = 1.-smoothstep(-.03,.05,d);
        float light = split*(.87*front+1.46*glow)+pool;
        float streak = step(.05, abs(vDir.z)) * exp(-12.*abs(across+.32*along))*glow;
        c = vColor*(.28+.73*light+.19*glow) + vec3(.67,.83,1.)*(light*glow+streak);
        alpha = fade*min(.94,light+.23*glow+.42*streak);
      }
      if (!gl_FrontFacing || !(${fp}) || r > 1.) discard;
      gl_FragColor = vec4(c,alpha);
    }
    ${ge}
  }`,t5={hit:0,hurt:1,parry:2,shatter:3,awaken:4},a5=[.3,.34,.42,.75,.87];function i5(t,e){let i=new _t,a=[-1,0,-1,-1,0,1,1,0,1,1,0,1,1,0,-1,-1,0,-1],r=Array(a.length).fill(0),o=vt(718);for(let f=0;f<32;f++){let h=f*2.399963+o()*.45,m=o(),v=o(),g=-.13-.34*o();a.push(-.89,0,0,.82,0,.08,-.42,.14,g,-.42,.14,g,.82,0,.08,-.19,0,g*1.2);for(let x=0;x<6;x++)r.push(h,m,v)}let l=new ot(new Float32Array(Us*4),4).setUsage(xt),s=new ot(new Float32Array(Us*4),4).setUsage(xt);i.setAttribute("position",new ye(a,3)),i.setAttribute("chip",new ye(r,3)),i.setAttribute("stamp",l),i.setAttribute("dir",s);let n={value:0},c=new Le({uniforms:{...t,uReduced:n},vertexShader:Q4,fragmentShader:e5,side:$e,depthWrite:!1,transparent:!0});c.forceSinglePass=!0;let u=new Ae(i,c);u.name="Morrow glass impacts",u.renderOrder=3,u.frustumCulled=!1;function d(f,h,m,v){let g=t5[m];if(g===void 0||!Number.isFinite(f)||!Number.isFinite(h))return;i.instanceCount===Us&&(l.array.copyWithin(0,4),s.array.copyWithin(0,4),i.instanceCount--);let x=e?.(),w=0,y=0,k=0,b=!1;if(typeof v=="number"&&Number.isFinite(v))w=Math.sin(v),y=Math.cos(v),b=!0;else if(v&&typeof v=="object"){if(Number.isFinite(v.dx)&&Number.isFinite(v.dz)){let z=Math.hypot(v.dx,v.dz);z>.001&&(w=v.dx/z,y=v.dz/z,b=!0)}else Number.isFinite(v.yaw)&&(w=Math.sin(v.yaw),y=Math.cos(v.yaw),b=!0);Number.isFinite(v.style)&&(k=v.style)}else(g===1||g===2)&&x&&x.valid&&x.age<=.35&&(!Number.isFinite(x.reach)||Math.hypot(f-x.x,h-x.z)<=x.reach+2.5)&&(w=Math.sin(x.yaw),y=Math.cos(x.yaw),k=x.style,b=!0);let M=b?g===0||g===1?.85:g===2?-.78:g===3?.25:0:0,P=i.instanceCount++;l.setXYZW(P,f,h,0,g),s.setXYZW(P,w,y,M,k),l.needsUpdate=!0,s.needsUpdate=!0,u.visible=!0}function p(f,h){if(!i.instanceCount||(n.value=h?1:0,i.setDrawRange(0,h?6:a.length/3),!f))return;let m=0;for(let v=0;v<i.instanceCount;v++){let g=l.getW(v),x=l.getZ(v)+f/a5[g];x<1&&(l.setXYZW(m,l.getX(v),l.getY(v),x,g),s.copyAt(m++,s,v))}i.instanceCount=m,u.visible=m>0,l.needsUpdate=!0,s.needsUpdate=!0}return{mesh:u,burst:d,update:p}}function r5(t,e={value:null}){let i={uSky:{value:t.environment},uCracks:e},a={yaw:0,age:10,style:0,x:NaN,z:NaN,reach:NaN,valid:!1},r=J4(i),o=i5(i,()=>a),l=[r.mesh,o.mesh];function s(){a.yaw=0,a.age=10,a.style=0,a.x=NaN,a.z=NaN,a.reach=NaN,a.valid=!1,r.reset(),o.mesh.visible=!1,o.mesh.geometry.instanceCount=0}function n(u,d,p){d&&Number.isFinite(d.yaw)&&d.kind!=="predict"?(a.yaw=d.yaw,a.age=0,a.style=d.final?2:d.kind==="copy"?1:0,a.x=Number.isFinite(d.x)?d.x:NaN,a.z=Number.isFinite(d.z)?d.z:NaN,a.reach=Number.isFinite(d.reach)&&d.reach>0?d.reach:NaN,a.valid=!0):u>0&&(a.age+=u),r.update(u,d,p),o.update(u,p)}function c(){for(let u of l)u.removeFromParent(),u.geometry.dispose(),u.material.dispose()}return s(),t.add(...l),{update:n,burst:o.burst,reset:s,dispose:c}}var el=6,hp=.86,ji={easy:{maxBeats:2,dashOpen:!0,backCancel:!1,mirrorReturn:!1,airDepth:0,leadSec:.26,cooldown:2.3,obsDelay:16,switchReach:!1},hard:{maxBeats:3,dashOpen:!0,backCancel:!0,mirrorReturn:!1,airDepth:2,leadSec:.38,cooldown:2.4,obsDelay:12,switchReach:!0},nightmare:{maxBeats:6,dashOpen:!0,backCancel:!0,mirrorReturn:!0,airDepth:3,leadSec:.52,cooldown:1.8,obsDelay:9,switchReach:!0}},ho={id:"launch",clip:"attack_up_floor_to_air_02",at:.31,length:.64,reach:3.45,responseLead:.42,launches:!0,launch:hp,knockback:1.9,power:34,lift:1.35},mp={id:"airPursuit",clip:"dash_air_attack",at:.24,length:.5,reach:3.85,responseLead:.26,airborne:!0,chases:!0,launch:hp,knockback:2.1,power:34,height:1.65},o5={id:"airSlam",clip:"attack_air_to_floor_02_loop",at:.26,length:.56,reach:3.95,responseLead:.26,airborne:!0,slam:!0,heavy:!0,knockback:5.8,power:48,height:2.05};function Lc(t){t.stage=t.active?.phase??null}function l5(t=et.id){return{serial:0,stage:null,cooldownUntil:0,lastReason:null,lastBranches:[],watch:{weapon:t,pending:t,since:0,swappedAt:-1,guardSince:-1,guardSeen:!1},active:null}}function at(t,e="reset",i=0){let a=t.mind.combo;a&&((e==="interrupted"||e==="stunned")&&t.mind.tactics?.habits?.activeRead?Fn(null,t,!1,"parried"):a.active?.phase==="habitRead"&&Cy(t),a.active&&(a.lastReason=e,a.lastBranches=a.active.history.slice(),a.active=null),Lc(a),i>0&&(a.cooldownUntil=Math.max(a.cooldownUntil,t.clock+i)))}function s5(t){if(!t)return null;let e=!!t.frames?.length,i=t.hits?.length?t.hits:[{frame:Math.round((t.at??.28)*60),reach:t.reach??3.1,heavy:!!t.heavy}],a=i[0].frame,r=i.at(-1).frame,o=e?t.frames.length:Math.ceil((t.length??.6)*60),l=i.reduce((y,k)=>Math.max(y,k.reach??0),t.reach??0),s=l>el||i.some(y=>!!y.bolt),n=Math.max(0,o-1-r),c=!!t.heavy||i.some(y=>!!y.heavy),u=i.length>=2,d=0,p=0,f=0;if(e){let y=t.frames[0],k=t.frames[Math.min(r,t.frames.length-1)],b=t.frames.at(-1),M=ce(y.yaw??0),P=re(y.yaw??0);d=(k.x-y.x)*M+(k.z-y.z)*P;let z=(b.x-y.x)*M+(b.z-y.z)*P;p=Math.max(0,-z);let S=y.y??0;for(let L of t.frames)f=Math.max(f,(L.y??0)-S)}let h=a<=16?"fast":a<=28?"medium":"slow",m=!!t.launches||f>=.72||!!t.air&&f>=.35,v=!!t.lunge||!!t.chases||t.clip==="combo_attack_01_03"||!s&&d>=1.45,g=s||p>=.9,x=(!e||t.pane>=0)&&(s||v||a<=26&&!t.air),w=[];return s&&w.push("ranged"),v&&w.push("chase"),m&&w.push("launch"),g&&w.push("space"),!s&&a<=20&&n<=22&&w.push("probe"),(c||u||t.slam)&&w.push("finisher"),(t.air||t.airborne)&&w.push("air"),{move:t,learned:e,id:t.id,weapon:t.weapon??et.id,pane:t.pane??-1,reach:l,ranged:s,firstHit:a,lastHit:r,totalFrames:o,startup:a,speed:h,recovery:n,safeRecovery:n<=18,heavy:c,multi:u,launch:m,chase:v,space:g,safeSwitch:x,forwardTravel:Math.max(0,d),air:!!(t.air||t.airborne),roles:w}}function os(t){let e=[];for(let u=0;u<t.panes.length;u++){let d=t.panes[u];!d.move||d.broken||!At(t,d.move)||e.push(s5(d.move))}e.sort((u,d)=>(d.move.serial??0)-(u.move.serial??0));let i=u=>e.find(u)??null,a=i(u=>u.ranged&&u.weapon!==et.id&&u.safeSwitch)??i(u=>u.ranged&&u.safeSwitch)??i(u=>u.ranged),r=i(u=>u.space&&u.weapon!==et.id&&u.safeSwitch)??i(u=>u.space&&u.safeSwitch),o=i(u=>u.chase&&!u.ranged&&u.safeSwitch)??i(u=>u.chase&&!u.ranged),l=i(u=>u.launch&&!u.ranged&&u.safeSwitch),s=i(u=>!u.ranged&&(u.heavy||u.multi)&&u.safeSwitch)??i(u=>!u.ranged&&u.heavy),n=i(u=>!u.ranged&&u.speed==="fast"&&u.safeSwitch),c=i(u=>u.weapon!==et.id&&!u.ranged&&u.safeSwitch);return{all:e,ranged:a,space:r,chase:o,launch:l,heavy:s,fast:n,altWeapon:c}}function n5(t,e,i){let a=e.mind,r=a.combo;if(!r)return;let o=ji[t.rules.tier],l=r.watch;i.weapon!==l.pending&&(l.pending=i.weapon,l.since=e.ticks),l.weapon!==l.pending&&e.ticks-l.since>=o.obsDelay&&(l.weapon=l.pending,l.swappedAt=e.ticks,r.active&&r.active.seenWeapon!==l.weapon&&(r.active.weaponSwapped=!0)),i.action?.id==="guard"?(l.guardSince<0&&(l.guardSince=e.ticks),l.guardSeen=e.ticks-l.guardSince>=o.obsDelay):(l.guardSince=-1,l.guardSeen=!1)}function c5(t,e,i){let a=e.hits.at(-1).frame,r=Jt.weapons.get(t.weapon??et.id)?.moves?.get(t.id),o=t.switchAt??r?.switchAt,l=o!=null?Math.ceil(o/i-1e-7):Math.max(a+4,e.frames-Math.round(.22/i));return Math.max(a+3,l)}function u5(t,e,i,a){let r=t.mind.combo?.active;if(!r||r.beats<=1)return a;let o=i.bolt&&e.hits.length>=4?Math.min(a,30):a,l=Math.max(.48,1-.14*Math.min(4,r.hitsLanded));return o*l}function Hr(t,e,i,a){let r=e.mind,o=r.tactics,l=ji[t.rules.tier].leadSec,s=i.x+o.vx*l,n=i.z+o.vz*l,c=ee(e,i),u=ze(o.vx,o.vz),d=r.spar?null:gs(o.habits,t.rules.tier,e.clock),p=d&&(d.habit==="escapeLeft"||d.habit==="escapeRight")?d.side:0,f=a?.probeEscape||p||(r.repeats>=2?r.side:0),h=a?.probeEscape||p&&(u>=.45||Math.sign(o.drift)===f)||u>=.9&&u<2.6&&Math.sign(o.drift)===f;if(f&&h){let v=f*l*2.1;s+=re(c)*v,n-=ce(c)*v}let m={x:s,z:n};return qe(m,t.rules.ring-.45),ee(e,m)}function d5(t,e,i){let a=e.mind.tactics,r=oe(e,i),o=a.side>0?[7,1]:[1,7],l=null,s=-1/0;for(let n of o){let c=gi(t,e,i,n);if(!c)continue;let u=ze(c.endX-i.x,c.endZ-i.z);if(u<1.45||u>3.75||u>r-.55)continue;let d=t.rules.ring-ze(c.endX,c.endZ);if(d<1.1)continue;let p=-Math.abs(u-2.35)+Math.min(2,d)*.4+(n===o[0]?.25:0);p>s&&(s=p,l=c)}return l}function p5(t,e,i){let a=oe(e,i),r=null,o=-1/0;for(let l of[4,3,5]){let s=gi(t,e,i,l);if(!s)continue;let n=ze(s.endX-i.x,s.endZ-i.z);if(n<a+1)continue;let c=t.rules.ring-ze(s.endX,s.endZ);if(c<1.2)continue;let u=(l===4?.4:.15)+Math.min(3.5,c)*.5-Math.abs(n-5.8)*.35;u>o&&(o=u,r=s)}return r}function f5(t,e){let i=t.mind;if(i.phase>=2||i.spar)return null;let a=-1,r=1/0;for(let s=0;s<He;s++){if(i.panes[s].broken)continue;let n=dt(s),c=-ni*ce(n.yaw),u=-ni*re(n.yaw),d=ze(t.x-c,t.z-u);d<r&&(r=d,a=s)}if(a<0)return null;let o=-1,l=1/0;for(let s=0;s<He;s++){if(s===a||i.panes[s].broken)continue;let n=dt(s),c=-ni*ce(n.yaw),u=-ni*re(n.yaw),d=ze(e.x-c,e.z-u);d<l&&(l=d,o=s)}return o>=0?{entry:a,exit:o}:null}function Be(t,e){t.active&&(t.active.phase=e),Lc(t)}function ca(t,e,i,a,r=0,o=0){let l=e.mind,s=l.combo,n=ji[t.rules.tier];return l.routePane=-1,s.active={id:++s.serial,phase:i,beats:r,hitsLanded:o,maxBeats:n.maxBeats,seenWeapon:s.watch.weapon,weaponSwapped:!1,lostPane:-1,probeEscape:0,lastOutcome:null,plannedPane:-1,entryPane:-1,exitPane:-1,chaseUntil:0,history:[a]},Lc(s),s.active}function h5(t,e,i,a){let r=e.mind,o=r.tactics,l=r.combo,s=ji[t.rules.tier];if(!l||l.active||r.mindgame?.active||r.arena?.active||r.adapt?.active||e.clock<r.wait||r.splits<r.phase&&e.clock>=r.deadline||r.final||r.decision||r.verdict||r.rehearsal||r.chain||r.routePane>=0||r.practiceExecution||r.bladePlan?.practice||o.intent==="cutoff"||_c(e,t.rules.tier)||o.exchange<1||i.y>.35)return null;let n=os(r),c=oe(e,i),u=ee(e,i);if(Math.abs(ht(e.yaw,u))>1.15)return null;if(!r.spar&&t.rules.tier!=="nightmare"&&o.exchange>=2&&o.habits&&e.clock>=o.habits.cooldownUntil){let R=gs(o.habits,t.rules.tier,e.clock);if(R){let _=yt(e.x,e.z,u,t.rules.ring);if(R.habit==="parryGuard"&&c<=Ua.reach){let D=l.serial%2===1&&c<=Mt.reach?{...Mt,responseLead:.52,habitRead:"parryGuard"}:{...Ua,responseLead:.44,habitRead:"parryGuard"};return o.bait=!1,Fo(t,e,"parryGuard",0,D.id,u),ca(t,e,"habitRead","habit:parryGuard",s.maxBeats),{move:D,kind:"strike"}}if(!o.bait&&R.habit==="escapeBack"&&c>=2.35&&c<=Xe.reach&&o.flight<3.5&&_>=1.9){let D={...Xe,responseLead:.34,habitRead:"escapeBack"};return Fo(t,e,"escapeBack",0,D.id,u),ca(t,e,"habitRead","habit:escapeBack",s.maxBeats),{move:D,kind:"strike"}}if(!o.bait&&!Ra(e,i)&&(R.habit==="escapeLeft"||R.habit==="escapeRight")&&(n.all.length>0||o.observed>=1)&&R.weight>=1.8&&c<=Xe.reach){if(c<=3.25){let D=R.side*.56,T={...Mt,responseLead:.36,habitRead:R.habit,habitBias:D};return Fo(t,e,R.habit,R.side,T.id,u+D),ca(t,e,"habitRead","habit:"+R.habit,s.maxBeats),{move:T,kind:"strike"}}if(_>=1.9){let D=R.side*.62,T={...Xe,responseLead:.36,habitRead:R.habit,habitBias:D};return Fo(t,e,R.habit,R.side,T.id,u+D),ca(t,e,"habitRead","habit:"+R.habit,s.maxBeats),{move:T,kind:"strike"}}}}}if(e.clock<l.cooldownUntil||o.bait)return null;let d=r.phase===2&&Mc(t,r),p=!r.spar&&(o.observed>=1||o.pressure>.45||o.guards>.35||o.reversals>=1),f=n.all.length>0||r.spar&&o.observed>=1||p&&o.exchange>=2;if(!f&&!d)return null;let h=t.rules.tier==="easy"?!r.spar&&s.dashOpen&&o.exchange>=2&&(n.all.length>0||p)&&c>=3&&c<=5.5&&o.flight<2&&Ba(t,e):s.dashOpen&&c>=2.85&&c<=6.8&&Ba(t,e);if(f&&h&&(!((t.rules.tier==="hard"||t.rules.tier==="nightmare")&&r.duelist.charges<2)||c>=4.8)){let R=d5(t,e,i);if(R&&Sc(t,e,R,"approach"))return ca(t,e,"approach","dash"),{stage:"footwork"}}let m=Ra(e,i),v=!m&&mi(e,i)&&(o.rolls>=.45||o.escapes.length>=1),g=o.intent!=="withdraw"||e.clock>=o.until,x=t.rules.tier==="easy",w=o.recentNative??[],y=o.lastChosenId,k=R=>w.length>=2&&w[0]===R&&w[1]===R,b=e.clock-o.lastRoll,M=e.clock-o.lastMeleeAttack,P=!r.spar&&g&&o.observed>=2&&o.pressure>=.95&&o.range<=3.65&&(o.retreatReads??0)<2&&o.lastRoll>0&&(o.lastMeleeStart??-10)>o.lastRoll&&b<=(x?1.55:2.8)&&M>=0&&M<=(x?1.1:1.8),z=(m||v)&&g&&c<=3.85,S=!z&&P&&(x?c<=2.95&&y!=="quick"&&!k("quick"):c<=3.85);if(f&&(z||S)){let R=yt(e.x,e.z,u,t.rules.ring),_=c>3.15&&y!=="drawCut"&&R>=1.85?{...Xe,responseLead:.3}:(c>2.95||t.rules.tier==="hard"&&y!=="pursuit")&&!k("pursuit")&&c<=a.pursuit.reach?{...a.pursuit,responseLead:.3}:c<=3.05&&y!=="quick"&&!k("quick")?{...a.quick,responseLead:.3}:c<=3.15&&!k("opening")?{...a.opening,responseLead:.34}:c<=a.pursuit.reach&&!k("pursuit")?{...a.pursuit,responseLead:.3}:null;if(_)return ca(t,e,"probe","escapePressProbe",1),{move:_,kind:"strike"}}let L=o.whiffs>=1||o.observed>=2||o.pressure>=1.1,C=!r.spar&&p&&g&&(t.rules.tier==="easy"&&(o.exchange>=2||o.exchange>=1&&L)||t.rules.tier==="hard"&&(o.exchange>=3||o.exchange>=2&&L)),A=o.exchange>=2?Xe.reach:3.15;if(f&&C&&c<=A){let R=yt(e.x,e.z,u,t.rules.ring),_=s4(t,e,i,a,R,l.serial);if(_)return ca(t,e,_.phase,_.tag,_.terminal?s.maxBeats:1),{move:_.move,kind:"strike"}}if(d&&g&&c>3.15&&c<=Xe.reach){let R=yt(e.x,e.z,u,t.rules.ring),_=y!=="drawCut"&&R>=1.85?{...Xe,responseLead:.3}:c<=a.pursuit.reach&&!k("pursuit")?{...a.pursuit,responseLead:.3}:null;if(_)return ca(t,e,"probe","phaseThreeMid",1),{move:_,kind:"strike"}}if(f&&c<=3.15&&o.intent!=="withdraw"){let R=!r.spar&&o.recentNative?.length>=2&&o.recentNative[0]==="quick"&&o.recentNative[1]==="quick",_=c<=2.9&&!R?{...a.quick,responseLead:.34}:{...a.opening,responseLead:.42};return ca(t,e,"probe","probe",1),{move:_,kind:"strike"}}return null}function m5(t,e,i,a,r,o){let l=e.mind,s=l.combo,n=s?.active,c=ji[t.rules.tier];if(!n||r)return at(e,r?"stepBlocked":"inactive",c.cooldown*.6),null;let u=oe(e,i),d=os(l);if(a==="approach"){if(n.weaponSwapped&&(n.seenWeapon=s.watch.weapon,n.weaponSwapped=!1,n.history.push("adaptSwap")),u<=4.3){if(Be(s,"probe"),n.beats++,!l.spar&&t.rules.tier==="easy"&&u>=2.55&&u<=Xe.reach&&yt(e.x,e.z,ee(e,i),t.rules.ring)>=1.9)return n.history.push("role:drawCut"),{move:{...Xe,responseLead:.34},kind:"strike"};n.history.push("probe");let p=!l.spar&&l.tactics.recentNative?.length>=2&&l.tactics.recentNative[0]==="quick"&&l.tactics.recentNative[1]==="quick";return{move:u<=3.25&&!p?{...o.quick,responseLead:.31}:{...o.opening,responseLead:.36},kind:"strike"}}return c.switchReach&&d.ranged&&u<=d.ranged.reach?(Be(s,"rangedSwitch"),n.plannedPane=d.ranged.pane,n.beats++,n.history.push("copy:"+d.ranged.weapon),{move:{...d.ranged.move,responseLead:.56},kind:"copy",leadAim:Hr(t,e,i,n)}):u<=5?(Be(s,"followup"),n.beats++,n.history.push("closeCut"),{move:Ue,kind:"strike"}):(at(e,"escapedDash",c.cooldown*.5),null)}if(a==="backCancel"){if(n.weaponSwapped){if(n.seenWeapon=s.watch.weapon,n.weaponSwapped=!1,n.history.push("swapReeval"),!!Jt.weapons.get(n.seenWeapon)?.ranged)return u<=5.6?(Be(s,"followup"),n.beats++,n.history.push("closeOnSwap"),{move:Ue,kind:"strike"}):(at(e,"weaponSwap",c.cooldown*.5),null);if(u<2.3)return Be(s,"followup"),n.beats++,n.history.push("sweepOnSwap"),{move:{...o.sweep,responseLead:.36},kind:"strike"}}let p=n.plannedPane>=0?l.panes[n.plannedPane]?.move:null;if(n.lostPane>=0&&n.plannedPane<0||n.plannedPane>=0&&(!p||!At(l,p)))if(n.history.push("lostPane"),n.plannedPane=-1,p=d.ranged?.move??null,p)n.plannedPane=p.pane;else{let h=d.chase?Math.min(el,d.chase.reach+Math.min(2.6,d.chase.forwardTravel)*.85):0;return d.chase&&u<=h?(Be(s,"followup"),n.beats++,n.history.push("chaseFallback"),{move:{...d.chase.move,responseLead:.42},kind:"copy",leadAim:Hr(t,e,i,n)}):u<=4.4?(Be(s,"followup"),n.beats++,n.history.push("closeFallback"),{move:Ue,kind:"strike"}):(at(e,"lostPane",c.cooldown*.5),null)}if(u<2.05)return Be(s,"followup"),n.beats++,n.history.push("crowdedSweep"),{move:{...o.sweep,responseLead:.34},kind:"strike"};if(p&&At(l,p)){let h=p.hits[0]?.reach??16;if(u<=h)return Be(s,"rangedSwitch"),n.beats++,n.history.push("copy:"+p.weapon),{move:{...p,responseLead:.56},kind:"copy",leadAim:Hr(t,e,i,n)}}let f=d.chase?Math.min(el,d.chase.reach+Math.min(2.6,d.chase.forwardTravel)*.85):0;return d.chase&&u<=f?(Be(s,"followup"),n.beats++,n.history.push("copy:"+d.chase.id),{move:{...d.chase.move,responseLead:.42},kind:"copy",leadAim:Hr(t,e,i,n)}):u<=4.8?(Be(s,"followup"),n.beats++,n.history.push("closeCut"),{move:Ue,kind:"strike"}):(at(e,"escapedBackCancel",c.cooldown*.6),null)}return a==="mirrorDash"?u<=3.85?(Be(s,"launch"),n.beats++,n.history.push("launch"),{move:ho,kind:"strike"}):(Be(s,"mirrorReturn"),null):null}function v5(t,e,i,a,r,o){let l=e.mind,s=l.combo;if(!s||l.chain||l.fragment||l.final||l.decision||l.blades||l.mindgame?.active||l.arena?.active||l.adapt?.active||a.move.mindgame||a.move.arena||a.move.adapt||e.stun>0||t.result||e.health<=e.floor||l.splits<l.phase&&e.clock>=l.deadline||a.outcome==="parried"||a.next<a.hits.length||a.move.id==="counter"||a.flank||a.move.habitRead||a.move.id==="cleaveCut")return null;let n=c5(a.move,a,t.tick);if(r!==n||r>=a.frames-1)return null;let c=ji[t.rules.tier],u=oe(e,i),d=a.outcome??(a.landed?"hit":"whiff"),p=!a.landed&&!!a.escape&&e.clock-l.tactics.lastRoll<=.65,f=s.active;if(!f){if(e.clock<s.cooldownUntil||a.move.lunge||a.move.air||a.move.airborne||(a.hits[0]?.reach??0)>el||!l.spar&&Di(t,e,i))return null;let h=os(l),m=l.tactics.observed>=1||l.tactics.pressure>.45||l.tactics.guards>.35||l.tactics.reversals>=1,v=mi(e,i),g=d==="evaded"||p,x=g&&In(e,i),w=Ra(e,i)||x;if(t.rules.tier==="easy"){if(l.spar||l.tactics.exchange<2&&!x||!h.all.length&&!m||!(d==="hit"||d==="immune"||s.watch.guardSeen||g))return null;f=ca(t,e,"probe",a.move.frames?"copyProbe":"nativeProbe",1,d==="hit"?Math.max(1,a.hitsLanded||1):0)}else if(t.rules.tier==="hard"){let y=!l.spar&&(l.tactics.exchange>=3||w)&&(h.all.length>0||m)&&(d==="immune"||s.watch.guardSeen||g);if(d==="hit"){if(l.tactics.pressure>1.35&&!v||!h.all.length&&!(l.spar&&l.tactics.observed>=1)&&!(m&&(l.tactics.exchange>=3||v)))return null;f=ca(t,e,"probe",a.move.frames?"copyProbe":"probe",1,Math.max(1,a.hitsLanded||1))}else if(y)f=ca(t,e,"probe",a.move.frames?"copyProbe":"nativeProbe",1,0);else return null}else{if(l.tactics.pressure>1.35&&!v&&!x||!h.all.length&&!(l.spar&&l.tactics.observed>=1)&&!w||d!=="hit"&&!(w&&g))return null;f=ca(t,e,"probe",a.move.frames?"copyProbe":"probe",1,d==="hit"?Math.max(1,a.hitsLanded||1):0)}}if(f.lastOutcome=d,f.beats>=f.maxBeats)return null;if(a.escape&&(f.probeEscape=a.escape),f.phase==="probe"){let h=os(l);if(f.weaponSwapped){f.seenWeapon=s.watch.weapon,f.weaponSwapped=!1,f.history.push("swapBranch");let v=!!Jt.weapons.get(f.seenWeapon)?.ranged;return v&&u<=4.8?(Be(s,"followup"),f.beats++,{kind:"cast",move:Ue,warnKind:"strike"}):!v&&u<=3.7?(Be(s,"followup"),f.beats++,{kind:"cast",move:{...o.sweep,responseLead:.36},warnKind:"strike"}):(at(e,"weaponSwap",c.cooldown*.5),null)}if(t.rules.tier==="easy"){let v=yt(e.x,e.z,ee(e,i),t.rules.ring),g=n4(t,e,i,d,h,o,f,v,s.watch.guardSeen,p,a.move.id);return g?(Be(s,"followup"),f.beats++,f.history.push(g.tag),{kind:"cast",move:g.move,warnKind:g.warnKind,...g.useLeadAim?{leadAim:Hr(t,e,i,f)}:{}}):null}if(d==="hit"){let v=h.ranged??h.space;if(c.backCancel&&v&&Ba(t,e)&&(t.rules.tier!=="hard"||l.duelist.charges>=2)){let g=p5(t,e,i);if(g&&Sc(t,e,g,"backCancel"))return Be(s,"backCancel"),f.plannedPane=v.pane,f.history.push("backCancel"),{kind:"footwork"}}if(u>3.55)return v&&u<=v.reach?(Be(s,"rangedSwitch"),f.plannedPane=v.pane,f.beats++,f.history.push("copy:"+v.weapon),{kind:"cast",move:{...v.move,responseLead:.56},warnKind:"copy",leadAim:Hr(t,e,i,f)}):u<=4.6?(Be(s,"followup"),f.beats++,f.history.push("pursuitLate"),{kind:"cast",move:{...o.pursuit,responseLead:.31},warnKind:"strike"}):null;if(Ra(e,i)&&f.beats===1&&u<=Ue.reach){let g=a.move.id!=="moonArc"&&u<=3.35?{...Mt,responseLead:.28}:{...Ue,responseLead:.28};return Be(s,"followup"),f.beats++,f.history.push(g.id==="moonArc"?"escapeHitWide":"escapeHitClose"),{kind:"cast",move:g,warnKind:"strike"}}if(c.airDepth>=2&&i.y<.45){let g=h.altWeapon??h.launch??h.heavy;return g&&s.serial%2===0&&!v&&u<=g.reach?(Be(s,"followup"),f.beats++,f.history.push("copy:"+g.weapon+":"+g.id),{kind:"cast",move:{...g.move,responseLead:.46},warnKind:"copy"}):(Be(s,"launch"),f.beats++,f.history.push("launch"),{kind:"cast",move:ho,warnKind:"strike"})}return null}if(d==="immune"||s.watch.guardSeen){if(u<=Ua.reach){let v=h.heavy?.weapon===et.id&&u<=h.heavy.reach?{...h.heavy.move,responseLead:.48}:{...Ua};return Be(s,"followup"),f.beats++,f.history.push(v.frames?"guardBreakCopy":"guardBreakCleave"),{kind:"cast",move:v,warnKind:v.frames?"copy":"strike"}}return null}let m=Ra(e,i)||In(e,i);if((d==="evaded"||(t.rules.tier==="hard"||m)&&p)&&u<=Xe.reach){let v=yt(e.x,e.z,ee(e,i),t.rules.ring);if(m){let g=l.tactics.recentNative??[],x=g.length>=2&&g[0]==="pursuit"&&g[1]==="pursuit",w=!x&&u>2.65&&u<=Ue.reach?{move:{...Ue,responseLead:.28},tag:"escapeChaseClose"}:a.move.id!=="moonArc"&&u<=3.45?{move:{...Mt,responseLead:.28},tag:"escapeChaseWide"}:!x&&a.move.native!=="pursuit"&&u<=o.pursuit.reach?{move:{...o.pursuit,responseLead:.28},tag:"escapeChasePursuit"}:!x&&u<=Ue.reach?{move:{...Ue,responseLead:.28},tag:"escapeChaseClose"}:a.move.id!=="drawCut"&&u<=Xe.reach&&v>=1.85?{move:{...Xe,responseLead:.28},tag:"escapeChaseDraw"}:null;if(w)return Be(s,"followup"),f.beats++,f.history.push(w.tag),{kind:"cast",move:w.move,warnKind:"strike"}}return t.rules.tier==="hard"&&a.move.id!=="drawCut"&&u<=4.15&&v>=1.85?(Be(s,"followup"),f.beats++,f.history.push("escapeDrawCut"),{kind:"cast",move:{...Xe,responseLead:.44},warnKind:"strike"}):t.rules.tier==="hard"&&a.move.id!=="moonArc"&&u<=Mt.reach?(Be(s,"followup"),f.beats++,f.history.push("escapeWide"),{kind:"cast",move:{...Mt,responseLead:.38},warnKind:"strike"}):(Be(s,"followup"),f.beats++,f.history.push("pursuitCatch"),{kind:"cast",move:{...o.pursuit,responseLead:.32},warnKind:"strike"})}return null}if(t.rules.tier!=="easy"&&(f.phase==="followup"||t.rules.tier==="nightmare"&&f.phase==="finisher")&&f.beats<f.maxBeats&&Ra(e,i)){if((d==="evaded"||p)&&u<=Xe.reach){let h=l.tactics.recentNative??[],m=h.length>=2&&h[0]==="pursuit"&&h[1]==="pursuit",v=yt(e.x,e.z,ee(e,i),t.rules.ring),g=a.move.id!=="moonArc"&&u<=(t.rules.tier==="nightmare"?2.95:3.55)?{...Mt,responseLead:.28}:!m&&a.move.native!=="pursuit"&&u<=o.pursuit.reach?{...o.pursuit,responseLead:.28}:!m&&!a.move.lunge&&u<=Ue.reach?{...Ue,responseLead:.28}:a.move.id!=="drawCut"&&u<=Xe.reach&&v>=1.85?{...Xe,responseLead:.28}:null;if(g)return Be(s,"finisher"),f.beats++,f.history.push("escapeCatchFinisher"),{kind:"cast",move:g,warnKind:"strike"}}if(d==="hit"&&c.airDepth>=2&&u<=3.55&&i.y<.45)return Be(s,"launch"),f.beats++,f.history.push("launch"),{kind:"cast",move:ho,warnKind:"strike"}}return f.phase==="launch"?d!=="hit"||!a.launched||c.airDepth<2||i.y<.22&&i.air<=i.clock+.18||u>4.8?null:(Be(s,"airPursuit"),f.beats++,f.history.push("airPursuit"),{kind:"cast",move:mp,warnKind:"strike"}):f.phase==="airPursuit"?d!=="hit"||c.airDepth<3||u>4.8?null:(Be(s,"airSlam"),f.beats++,f.history.push("airSlam"),{kind:"cast",move:o5,warnKind:"strike"}):null}function g5(t,e,i,a){let r=e.mind,o=r.combo,l=o?.active;if(r.final||r.decision||r.mindgame?.active||r.arena?.active||r.adapt?.active||a.move.mindgame||a.move.arena||a.move.adapt)return null;let s=a.outcome??(a.landed?"hit":"whiff"),n=!a.landed&&!!a.escape&&e.clock-r.tactics.lastRoll<=.85,c=s==="evaded"||n,u=Ra(e,i),d=o&&!r.spar&&e.stun<=0&&!t.result&&e.health>e.floor&&!(r.splits<r.phase&&e.clock>=r.deadline)&&!r.chain&&r.routePane<0&&!a.move.mirrorExit&&!a.move.habitRead&&!a.flank&&a.move.id!=="counter"&&!a.move.air&&!a.move.airborne&&(a.hits[0]?.reach??0)<=el&&a.outcome!=="parried"&&c&&u,p=d&&!l&&e.clock>=o.cooldownUntil&&!Di(t,e,i),f=!!l&&l.beats<l.maxBeats&&l.phase!=="rangedSwitch"&&l.phase!=="habitRead";if(d&&(p||f)){let v=oe(e,i),g=r.tactics.recentNative??[],x=g.length>=2&&g[0]==="pursuit"&&g[1]==="pursuit",w=yt(e.x,e.z,ee(e,i),t.rules.ring),y=!!l&&l.phase!=="probe",k=(t.rules.tier==="easy"||y)&&v<=3.5&&a.move.id!=="moonArc"?{...Mt,responseLead:.28}:!x&&!a.move.lunge&&v<=Ue.reach?{...Ue,responseLead:.28}:v<=3.5&&a.move.id!=="moonArc"?{...Mt,responseLead:.28}:v<=Xe.reach&&a.move.id!=="drawCut"&&w>=1.85?{...Xe,responseLead:.28}:null;if(k){let b=l??ca(t,e,"probe","escapeChase",1);return Be(o,b.phase==="probe"?"followup":"finisher"),b.beats++,b.probeEscape=a.escape||b.probeEscape||0,b.history.push("escapeEndChase"),{move:k,kind:"strike"}}}if(!l)return null;if(e.health<=e.floor||r.splits<r.phase&&e.clock>=r.deadline)return at(e,"threshold"),null;let h=ji[t.rules.tier];if(l.lastOutcome=s,l.phase==="rangedSwitch"){if(!a.landed)return at(e,"escapedOnSwitch",h.cooldown),r.wait=Math.max(r.wait,e.clock+.34),null;if(l.weaponSwapped)return at(e,"weaponSwapAfterShot",h.cooldown*.7),null;if(h.mirrorReturn&&l.beats<l.maxBeats&&r.phase<2&&!r.spar){let g=f5(e,i);if(g)return Be(o,"mirrorTransit"),l.entryPane=g.entry,l.exitPane=g.exit,l.history.push("mirrorReturn"),{transit:g};l.history.push("noMirror")}let v=oe(e,i);return l.beats<l.maxBeats&&v<=3.65&&h.airDepth>=2?(Be(o,"launch"),l.beats++,l.history.push("launch"),{move:ho,kind:"strike"}):l.beats<l.maxBeats&&v<=4.9?(Be(o,"followup"),l.beats++,l.history.push("closeCut"),{move:Ue,kind:"strike"}):(at(e,"complete",h.cooldown),null)}if(l.phase==="habitRead")return at(e,a.landed?"habitCaught":"habitMissed",h.cooldown*.85),null;if(!a.landed&&l.phase==="followup"&&a.move?.comboRole)return l.history.push("whiffOpen"),at(e,"whiffFinisher",h.cooldown),r.wait=Math.max(r.wait??0,e.clock+(t.rules.tier==="easy"?.36:.28)),r.openUntil=Math.max(r.openUntil??0,e.clock+.42),null;if(!a.landed&&l.phase==="probe"&&s==="whiff")return l.history.push("whiffOpen"),at(e,"whiffProbe",h.cooldown),r.wait=Math.max(r.wait??0,e.clock+(t.rules.tier==="easy"?.36:.26)),null;let m=a.landed&&mi(e,i)?t.rules.tier==="easy"?.35:t.rules.tier==="hard"?.3:.22:h.cooldown;return at(e,a.landed?"complete":s,m),a.landed||(r.wait=Math.max(r.wait,e.clock+.26)),null}function x5(t,e,i){let a=e.mind.combo,r=a?.active,o=ji[t.rules.tier];if(!r||r.phase!=="mirrorTransit")return null;if(r.weaponSwapped)return at(e,"weaponSwapInMirror",o.cooldown*.6),null;let l=oe(e,i);return l<=3.75?(Be(a,"launch"),r.beats++,r.history.push("launch"),{move:ho,kind:"strike"}):l<=12.6?(Be(a,"mirrorReturn"),r.chaseUntil=e.clock+1.85,r.history.push("mirrorClose"),{chase:!0}):(at(e,"escapedMirror",o.cooldown),null)}function y5(t,e,i){let a=e.mind,r=a.combo,o=r?.active;if(!o||o.phase!=="mirrorReturn")return null;let l=ji[t.rules.tier];if(e.clock>=o.chaseUntil||o.weaponSwapped||e.health<=e.floor)return at(e,o.weaponSwapped?"weaponSwapChase":"chaseExpired",l.cooldown*.7),null;let s=oe(e,i),n=ee(e,i);if(oa(e,n,t.tick),s<=3.65&&Math.abs(ht(e.yaw,n))<=1){st(a.tactics);let c=i.y>.45;return Be(r,c?"airPursuit":"launch"),o.beats++,o.history.push(c?"airPursuit":"launch"),{move:c?mp:ho,kind:"strike"}}if(s>4.6&&s<=8.4&&Ba(t,e))for(let c of[0,1,7]){let u=gi(t,e,i,c);if(!u)continue;let d=ze(u.endX-i.x,u.endZ-i.z);if(d>=1.45&&d<s-1.5&&Sc(t,e,u,"mirrorDash"))return o.history.push("mirrorDash"),{stage:"footwork"}}return fi(t,e,n,Math.min(7.4*t.tick,Math.max(0,s-1.7))),Xt(e,"run_combat_fast_loop",t.tick),{chasing:!0}}function yu(t,e,i,a,r,o){if(c4(t,e,i,a,r,o))return!0;let{move:l,delay:s,hits:n}=a,c=n[0];if(!l.launches&&!l.airborne)return!1;if(a.startY==null&&(a.startY=e.y),o<0){let d=ne(a.index/Math.max(1,s));return l.launches?(e.y=De(a.startY,0,Ce(d)),ae(e,Sr[0].clip,a.index*t.tick)):l.slam?(e.y=De(a.startY,l.height,Ce(d)),ae(e,"attack_air_to_floor_02_start",Math.min(.28,a.index*t.tick))):(e.y=De(a.startY,l.height,Ce(d)),ae(e,"jump_combat_loop_0",a.index*t.tick,!0)),!0}if(l.launches){ae(e,l.clip,o*t.tick);let d=ne((o-(c.frame-5))/10),p=o>c.frame+6?ne((o-(c.frame+6))/12):0;return e.y=l.lift*Ce(d)*(1-Ce(p)),e.trail=Math.abs(o-c.frame)<=7?1:0,!0}if(l.slam){o===0&&(a.peakY=e.y);let d=ne(o/Math.max(1,c.frame));return e.y=o<=c.frame?(a.peakY??l.height)*(1-d*d):0,o<=c.frame?ae(e,"attack_air_to_floor_02_loop",o*t.tick,!0):ae(e,"attack_air_to_floor_02_end",(o-c.frame)*t.tick),e.trail=o<=c.frame+5?1:0,!0}if(o===0&&(a.drive=ne(oe(e,i)-1.55,0,2.5)),o>0&&o<=c.frame&&a.drive>0){let d=a.drive/c.frame;fi(t,e,r.yaw,Math.min(d,Math.max(0,oe(e,i)-e.radius-i.radius)))}let u=l.height-e.y;return e.y+=ne(u,-9*t.tick,9*t.tick),ae(e,l.clip,o*t.tick),e.trail=Math.abs(o-c.frame)<=8?1:0,!0}var wu=ni-.86,w5=4.2,b5=6.1,yo={easy:{obsDelay:ya.easy,disguise:!1,trapFinisher:!1,flankStep:!1,herdRim:4.5,trapRim:0,cooldown:11},hard:{obsDelay:ya.hard,disguise:!1,trapFinisher:!0,flankStep:!0,herdRim:5.2,trapRim:3.15,cooldown:7.2},nightmare:{obsDelay:ya.nightmare,disguise:!0,trapFinisher:!0,flankStep:!0,herdRim:5.8,trapRim:3.35,cooldown:5.4}},Wn={id:"trapFinish",clip:"combo_attack_01_04",at:.29,length:.66,reach:3.9,responseLead:.52,heavy:!0,power:52,halfAngle:.88,arena:"trapFinish"};function bs(t){let e=t.mind;return!!e.spar||!!e.final||!!e.decision||!!e.verdict||!e.focus&&t.health<=t.maxHealth*.1}function sl(t){t.stage=t.active?.stage??null}function k5(){return{stage:null,cooldownUntil:0,lastReason:null,plansCompleted:0,spoils:0,active:null,decoy:null}}var ls=(t,e,i,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:i,...a}),ss=Array.from({length:He},(t,e)=>{let i=dt(e);return{x:-wu*ce(i.yaw),z:-wu*re(i.yaw),yaw:i.yaw}});function z5(t,e,i,a,r){let o=r.x-t.x,l=r.z-t.z,s=ze(o,l);return s<=i&&(s<1e-6||o*ce(e)+l*re(e)>=s*re(a))}function bu(t,e,i,a){let r=e.x-t.x,o=e.z-t.z,l=r*r+o*o;if(l<1e-6)return ze(i.x-t.x,i.z-t.z)>=a;let s=ne(((i.x-t.x)*r+(i.z-t.z)*o)/l);return ze(i.x-(t.x+s*r),i.z-(t.z+s*o))>=a}function ks(t,e,i,a,r,o,l,s=.48){let n=t.rules.ring,c=ze(i.x,i.z)>.4?ee(i,{x:0,z:0}):ee(e,i),u=w5*s,d=a??e,p=[c+1.24,c-1.24,c+1.02,c-1.02,r+1.48,r-1.48,c+.78,c-.78,c,r+mt,r+2.28,r-2.28,r+2.56,r-2.56],f=null,h=-1/0;for(let m of p){let v=i.x+ce(m)*u,g=i.z+re(m)*u,x=n-ze(v,g);if(x<.08||!bu(i,{x:v,z:g},e,e.radius+i.radius+.2)||a&&a!==e&&!bu(i,{x:v,z:g},a,e.radius+i.radius+.18)||z5(d,r,o,l,{x:v,z:g}))continue;let w=ze(v-d.x,g-d.z);if(w<1.55)continue;let y=w+Math.min(2.5,x)*.45;y>h&&(h=y,f={x:v,z:g,yaw:m,width:w,rim:x})}return f}function M5(t,e){let i=ee(e,t),a=ht(e.yaw,i);if(Math.abs(a)>.14)return a>0?-1:1;let r=t.mind.tactics.drift;return Math.abs(r)>.6?-Math.sign(r):t.mind.tactics.side||1}function vp(t,e,i){let a=e.mind,r=a.tactics,o=t.rules.ring,l=ze(i.x,i.z),s=o-l,n=oe(e,i),c=l>.5?ee(i,{x:0,z:0}):ee(i,e),u=ee(i,e),d=l>2.5&&re(u-c)>.42&&n<=5.2,p=-1,f=1/0,h=-1,m=1/0,v=a.phase<2&&!a.spar;if(v){let z=ze(r.vx,r.vz)>.8?Fi(r.vx,r.vz):ee(e,i);for(let S=0;S<He;S++){let L=ss[S],C=ze(i.x-L.x,i.z-L.z);if(a.panes[S].broken){C<m&&(m=C,h=S);continue}let A=re(ee(i,L)-z),R=C-A*2.2-(a.panes[S].move?.8:0);C<=11.2&&R<f&&(f=R,p=S)}}let g=-1,x=-1/0,w=M5(e,i);if(v&&p>=0){let z=ee(i,e);for(let S=0;S<He;S++){if(S===p||a.panes[S].broken)continue;let L=ss[S],C=ze(i.x-L.x,i.z-L.z);if(C<3.4||C>13.5)continue;let A=ht(z,ee(i,L)),R=Math.sign(A)===w?2:0,_=ce(Math.abs(A)),D=R+_*1.4+re(A)-C*.12;D>x&&(x=D,g=S)}}let y=h>=0&&m<=4.35,k=(s<=3.35||y)&&d&&n<=4.7,b=l>2.2?c:ee(e,i)+mt,M=ne(n*.55,1.85,3.15),P={x:i.x+ce(b)*M,z:i.z+re(b)*M,yaw:b+mt};return qe(P,o-1.1),{playerRim:s,gap:n,centerBlocked:d,targetPane:p,fracturedPane:h,fracturedDist:m,decoyPane:g,blindSide:w,trapped:k,nearFracture:y,cutoff:P,obviousYaw:b}}function P5(t,e,i){let a=dt(i),r=ee(a,e),o=Math.max(1.2,oe(a,e)-1.55),l={x:a.x+ce(r)*o,y:0,z:a.z+re(r)*o};return qe(l,12.1),{pane:i,stage:"emerge",tell:"shimmer",origin:{x:a.x,y:0,z:a.z},target:l,x:a.x,y:0,z:a.z,yaw:r,clip:"parry_l",time:0,opacity:0,start:t.ticks,frame:0,duration:58,progress:0,aborted:!1,abortReason:null,abortTicks:0}}function vi(t,e="reset",i=!1){let a=t.mind.arena;a&&(a.active&&(a.lastReason=e,a.active=null),i?a.decoy=null:a.decoy&&Gl(a,e),sl(a))}function S5(t,e,i){let a=e.mind.arena,r=a?.decoy;if(a?.active&&(e.mind.duelist.active?.arena||e.mind.warning?.locked===!1)){let o=zs(t,e,i,a.active);o&&(a.active.spoiled=o,Gl(a,o))}if(r){if(bs(e)||e.mind.phase>=2||e.mind.stage==="turn"||e.mind.split||e.mind.future||e.mind.perfect){a.decoy=null;return}if(!r.aborted&&e.mind.panes[r.pane]?.broken&&Gl(a,"lostPane"),r.aborted){r.opacity*=(r.abortTicks-1)/r.abortTicks,r.abortTicks--,r.time+=t.tick,r.abortTicks<=0&&(a.decoy=null);return}if(r.frame++,r.progress=ne(r.frame/r.duration),r.frame<=10)r.stage="emerge",r.tell="shimmer",r.clip="parry_l",r.time=Math.min(.22,r.frame*t.tick),r.opacity=.72*Ce(r.frame/10);else if(r.frame<=46){let o=(46-r.frame)/36,l=1-o*o;r.stage="rush",r.tell="falseRush",r.x=De(r.origin.x,r.target.x,l),r.z=De(r.origin.z,r.target.z,l),r.clip=r.frame>32?"combo_attack_01_03":"run_combat_fast_loop",r.time=r.frame>32?(r.frame-32)*t.tick:(r.frame-10)*t.tick,r.opacity=.72}else r.stage="dissolve",r.tell="fracture",r.clip="combo_attack_01_03",r.time+=t.tick,r.opacity=.72*Math.max(0,1-(r.frame-46)/12);r.frame>=r.duration&&(a.decoy=null)}}function mo(t,e,i,a=!1){let r=e.mind,o=r.arena,l=o.active?.targetPane??-1;a&&o.spoils++,vi(e,i,!1),o.cooldownUntil=Math.max(o.cooldownUntil,e.clock+yo[t.rules.tier].cooldown*.75),ls(t,e,"arenaAbort",{reason:i,pane:l}),a&&(r.openUntil=Math.max(r.openUntil,e.clock+.68),r.wait=Math.max(r.wait,e.clock+.74),r.tactics.intent="watch")}function _5(t,e,i,a){let r=ee(e,i),o=a>0?[1,2,7]:[7,6,1],l=null,s=-1/0;for(let n of o){let c=gi(t,e,i,n);if(!c)continue;let u=ze(c.endX-i.x,c.endZ-i.z),d=t.rules.ring-ze(c.endX,c.endZ);if(d<1||u<1.45||u>3.7)continue;let p=(c.endX-e.x)*re(r)-(c.endZ-e.z)*ce(r),f=(Math.sign(p)===a?1:-.3)-Math.abs(u-2.35)*.7+Math.min(2,d)*.35;f>s&&(s=f,l=c)}return l}function C5(t,e,i,a){let r=e.mind,o=r.tactics,l=r.arena,s=yo[t.rules.tier];if(!l||bs(e)||l.active||r.combo?.active||r.mindgame?.active||r.adapt?.active||r.chain||r.routePane>=0||r.practiceExecution||r.bladePlan?.practice||r.rehearsal||e.stun>0||e.clock<r.openUntil||e.clock<r.wait||e.clock<l.cooldownUntil||a||o.bait||o.intent==="cutoff"||o.escapes.length>=2||o.pressure>1.35)return null;let n=r.mindgame?.bait;if(_c(e,t.rules.tier)||n&&n.rushes>=2&&e.clock>=n.at||o.exchange<1||r.splits<r.phase&&e.clock>=r.deadline||Di(t,e,i))return null;let c=vp(t,e,i);if(o.observed<1&&c.playerRim>5)return null;let u=ee(e,i),d=gp(s,c)&&xp(t,e,i,u),p=!r.spar&&r.memory.findLast(v=>At(r,v));if(!d&&p&&p.serial!==o.lastMove||!d&&(c.playerRim>s.herdRim||c.gap<2.1||c.gap>7.4||c.targetPane<0&&c.fracturedPane<0&&r.phase<2))return null;let f=d||ks(t,e,i,c.cutoff,u,3.68,.96,.5);if(!f)return null;let h=!d&&s.disguise&&c.decoyPane>=0&&c.gap>=2.2&&c.gap<=7.2,m=d?"trap":h?"disguise":"herd";if(l.active={kind:m,stage:d?"finisher":m,start:e.ticks,deadline:e.clock+2.2,targetPane:c.targetPane,fracturedPane:c.fracturedPane,decoyPane:h?c.decoyPane:-1,cutoff:c.cutoff,escape:f,blindSide:c.blindSide,originRim:c.playerRim,spoilFirst:-1,struck:!1,stepped:!1},sl(l),d)return yp(t,e,d);if(h){let v=l.decoy=P5(e,i,c.decoyPane);ls(t,e,"arenaDecoy",{pane:v.pane,x:v.x,z:v.z,yaw:v.yaw})}return ls(t,e,"arenaHerd",{pane:c.targetPane,fracturedPane:c.fracturedPane,side:c.blindSide}),st(o),{stage:"arena"}}function gp(t,e){return t.trapFinisher&&e.trapped&&(e.playerRim<=t.trapRim||e.nearFracture)}function xp(t,e,i,a){return ks(t,e,i,e,a,Wn.reach,Wn.halfAngle,.58)}function yp(t,e,i){let a=e.mind.arena,r=a.active;return r.stage="finisher",r.escape=i,sl(a),ls(t,e,"arenaTrap",{pane:r.targetPane,fracturedPane:r.fracturedPane}),{move:Wn,kind:"strike"}}function zs(t,e,i,a){if(a.spoiled)return a.spoiled;let r=e.mind,o=yo[t.rules.tier];if(a.targetPane>=0&&r.panes[a.targetPane]?.broken||a.decoyPane>=0&&r.panes[a.decoyPane]?.broken)return"lostPane";let l=ze(i.x,i.z),s=t.rules.ring-l,n=s>=a.originRim+1.1&&s>=3.6,c=t.rules.ring-ze(e.x,e.z)+1.25<s&&s>=3.8;if(n||c){if(a.spoilFirst<0&&(a.spoilFirst=e.ticks),e.ticks-a.spoilFirst>=o.obsDelay)return"cutback"}else a.spoilFirst=-1;return null}function L5(t,e,i,a){let r=e.mind,o=r.arena,l=o?.active,s=yo[t.rules.tier];if(!l||bs(e)||e.health<=e.floor)return vi(e,"aborted"),{stage:"hunt"};let n=zs(t,e,i,l);if(n)return mo(t,e,n,!0),{stage:"hunt"};if(l.struck||e.clock>=l.deadline)return mo(t,e,l.struck?"interrupted":"expired",!1),{stage:"hunt"};let c=oe(e,i),u=ee(e,i),d=ee(i,{x:0,z:0}),p=l.fracturedPane>=0&&oe(i,ss[l.fracturedPane])<=8.5,f=p?l.fracturedPane:l.targetPane,h=f<0?d:ee(ss[f],i),m=ne(ht(d,h),-.8,.8)*(p?.82:.4),v=d+m-l.blindSide*.32,g=l.cutoff;g.x=i.x+ce(v)*2.45,g.z=i.z+re(v)*2.45,g.yaw=v+mt,qe(g,t.rules.ring-1);let x=s.flankStep&&c<3.3?1.1:b5,w=c>2.15?ne((oe(e,g)-.28)*5,0,x):0;oa(e,u,t.tick),xs(t,e,ee(e,g),w,0);let y=e.ticks-l.start,k=l.kind==="disguise"?24:16;if(!l.stepped&&y>=k&&s.flankStep&&Ba(t,e)&&c>=2&&c<=5.2){let b=_5(t,e,i,l.blindSide);if(b&&Vy(t,e,b))return l.stepped=!0,l.stage="cutoff",sl(o),{stage:"footwork"}}return y>=(l.kind==="disguise"?28:20)&&c<=4.1&&Math.abs(ht(e.yaw,u))<=.92?wp(t,e,i,a):null}function A5(t,e,i,a,r){let o=e.mind.arena,l=o.active;if(!l)return null;let s=zs(t,e,i,l);return a||l.struck||s||e.clock>=l.deadline||bs(e)?(mo(t,e,s??(a?"stepBlocked":"interrupted"),!!s),null):wp(t,e,i,r)}function wp(t,e,i,a){let r=e.mind.arena,o=r.active,l=ee(e,i),s=oe(e,i);if(s>4.3||Math.abs(ht(e.yaw,l))>.92)return mo(t,e,"escaped"),{stage:"hunt"};let n=vp(t,e,i),c=gp(yo[t.rules.tier],n)&&xp(t,e,i,l);if(c)return yp(t,e,c);let u=s>3.15?a.pursuit:a.quick,d=ks(t,e,i,e,l,u.reach,.96,.5);return d?(o.stage="flank",o.escape=d,sl(r),{move:{...u,responseLead:o.stepped?.32:.36,arena:"flank"},kind:"strike"}):(mo(t,e,"noEscape",!0),{stage:"hunt"})}function R5(t,e,i,a,r){let o=e.mind.arena.active,l=o.struck?"interrupted":zs(t,e,i,o);if(l)return mo(t,e,l,l!=="interrupted"),!1;let s=ks(t,e,i,e,a.yaw,a.reach,a.halfAngle,Math.max(.36,(r-2)*t.tick));return s&&(o.escape=s),!0}function T5(t,e,i){let a=e.mind,r=a.arena,o=r?.active;if(!o)return;let l=yo[t.rules.tier],s=o.stage==="finisher";r.plansCompleted++,vi(e,s?i.landed?"trappedHit":"trappedAvoided":i.landed?"complete":"escaped",!1),r.cooldownUntil=Math.max(r.cooldownUntil,e.clock+l.cooldown),s&&!i.landed&&(a.openUntil=Math.max(a.openUntil,e.clock+.55),a.wait=Math.max(a.wait,e.clock+.72),a.tactics.intent="watch")}var ku=42,zu=600,Hs=360,br=["parry","evadeLeft","evadeRight","evadeBack","evadeAir","counterAttack"],Mu=18,F5=5.5,I5=9,bp=480,D5=8,Ac=(t,e,i)=>-t*re(i)+e*ce(i),kp=(t,e,i)=>t*ce(i)+e*re(i);function Zs(t,e,i,a,r){let o=r.x-t.x,l=r.z-t.z,s=ze(o,l);return s<=i&&(s<1e-6||kp(o,l,e)>=s*re(a))}function Cr(t,e){let i=t.mind;return e.rules.tier!=="nightmare"||!!i.spar||!!i.final||!!i.rehearsal||!!i.decision||!!i.verdict||!i.focus&&t.health<=t.maxHealth*.1}function xr(t){t.stage=t.active?.stage??null}function j5(){return{stage:null,cooldownUntil:0,lastReason:null,adaptations:0,hits:0,failures:0,budget:0,pending:[],pendingHits:[],solutions:{},recent:[],pooledAbandoned:{},lastDecision:null,active:null}}var zp=(t,e,i,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:i,...a});function Ms(t){return t?t.frames?`copy:${t.weapon}:${t.id}${t.air?":air":""}`:t.id==="trapFinish"?"trapFinish":t.id==="counter"?"counter":t.clip==="combo_attack_01_04"?"sweep":t.clip==="combo_attack_01_03"||t.lunge?"pursuit":t.clip==="combo_attack_01_02"?"quick":t.clip==="combo_attack_01_01"?"opening":t.id??null:null}function Bn(t,e){return t.solutions[e]??={seen:0,counts:{parry:0,evadeLeft:0,evadeRight:0,evadeBack:0,evadeAir:0,counterAttack:0},punishes:0,streakReply:null,streak:0,baseContactTicks:46,abandoned:{},lastTick:0,decayTick:0}}function Ia(t,e="reset"){let i=t.mind.adapt;i&&(i.active&&(i.lastReason=e,i.active=null),xr(i))}function E5(t,e,i,a){if(i.landed)return"hit";if(i.outcome==="parried")return"parry";let r=i.adaptOrigin;if(!r)return null;let o=e.x-r.x,l=e.z-r.z,s=ze(o,l),n=i.outcome==="evaded"||e.y>.45||s>=.78;if(!r.inThreat||!n)return null;if(e.y>.45)return"evadeAir";let c=Ac(o,l,r.yaw),u=kp(o,l,r.yaw),d=a?.reach??i.move?.reach??3.4;return Math.abs(c)>=.75?c>0?"evadeRight":"evadeLeft":u>=.75||oe(t,e)>d+.2?"evadeBack":Math.abs(c)>=.42?c>0?"evadeRight":"evadeLeft":null}function Xs(t,e,i,a,r){let o=e.mind,l=o.adapt;if(!l||!a||a.adaptRecorded||Cr(e,t)||a.move?.adapt||o.fragment)return;let s=Ms(a.move);if(!s||s==="counter")return;let n=E5(e,i,a,r);if(!n)return;a.adaptRecorded=!0;let c=a.delay+(r?.frame??16);l.pending.push({readyTick:e.ticks+ya.nightmare,attackKey:s,reply:n,landed:!!a.landed,contactTicks:c,resolvedClock:e.clock,punishWatchEnd:e.ticks+75+ya.nightmare,punishLogged:!1,applied:!1})}function W5(t,e){let i=e.mind.adapt;!i||Cr(e,t)||i.pendingHits.push({readyTick:e.ticks+ya.nightmare,hitClock:e.clock})}function B5(t,e){let i=e.ticks;if(t.pooledAbandoned)for(let a of Object.keys(t.pooledAbandoned))e.clock>=t.pooledAbandoned[a].until&&delete t.pooledAbandoned[a];t.recent?.length&&(t.recent=t.recent.filter(a=>i-a.tick<=bp));for(let a of Object.values(t.solutions)){for(let s of Object.keys(a.abandoned))e.clock>=a.abandoned[s].until&&delete a.abandoned[s];if(!a.lastTick||i-a.lastTick<zu)continue;let r=Math.max(a.lastTick+zu-Hs,a.decayTick??0),o=Math.floor((i-r)/Hs);if(o<=0)continue;a.decayTick=r+o*Hs;let l=0;for(let s of br)a.counts[s]>0&&(a.counts[s]=Math.max(0,a.counts[s]-o)),l+=a.counts[s]??0;a.punishes>0&&(a.punishes=Math.max(0,a.punishes-o)),a.seen=Math.min(a.seen,l),(l===0||a.streakReply&&!(a.counts[a.streakReply]>0))&&(a.streak=0,a.streakReply=null)}}function O5(t,e){let i=e.mind.adapt;if(!i)return;if(Cr(e,t)){i.active&&Ia(e,"silent"),i.pending.length=i.pendingHits.length=0,i.recent&&(i.recent.length=0);return}if(B5(i,e),!i.pending.length&&!i.pendingHits.length)return;let a=[],r=[];for(let l of i.pendingHits)e.ticks>=l.readyTick?a.push(l.hitClock):r.push(l);i.pendingHits=r;let o=[];for(let l of i.pending)if(e.ticks>=l.readyTick&&!l.applied){l.applied=!0;let s=Bn(i,l.attackKey);s.lastTick=e.ticks,s.decayTick=0,s.baseContactTicks=l.contactTicks,l.landed?(s.streak=0,s.streakReply=null):(s.seen++,s.counts[l.reply]=(s.counts[l.reply]??0)+1,s.streakReply===l.reply?s.streak++:(s.streakReply=l.reply,s.streak=1));let n=i.recent??=[];n.push({tick:e.ticks,resolvedClock:l.resolvedClock,attackKey:l.attackKey,reply:l.landed?"hit":l.reply,contactTicks:l.contactTicks,punished:!1}),n.length>D5&&n.shift()}for(let l of a){let s=i.pending.findLast(u=>u.applied&&l>u.resolvedClock);if(!s||s.landed||s.punishLogged||l>s.resolvedClock+1.25)continue;let n=Bn(i,s.attackKey);n.punishes++,n.counts.counterAttack++,s.punishLogged=!0;let c=i.recent?.findLast(u=>u.attackKey===s.attackKey&&u.resolvedClock===s.resolvedClock);c&&(c.punished=!0)}for(let l of i.pending)(!l.applied||e.ticks<=l.punishWatchEnd)&&o.push(l);i.pending=o}function Zr(t,e,i){let a=t.abandoned[e];return!!a&&i<a.until}function q5(t,e,i){let a=t.pooledAbandoned?.[e];return!!a&&i<a.until}function $5(t,e){let i=t.mind.tactics,a={},r=0;for(let l of br){let s=.12,n=e.counts[l]??0;n>0&&(s+=n*2.2),e.streakReply===l&&e.streak>=2&&(s+=1.65),l==="parry"&&(s+=Math.min(.7,i.guards*.3)),(l==="evadeLeft"||l==="evadeRight")&&(s+=Math.min(.5,i.rolls*.22)),l==="evadeBack"&&i.flight>.8&&(s+=.45),l==="counterAttack"&&(s+=Math.min(1.5,e.punishes*.75)),Zr(e,l,t.clock)&&(s*=.12),a[l]=s,r+=s}let o={};for(let l of br)o[l]=a[l]/r;return o}function G5(t,e,i){let a=null,r=-1/0;for(let o of t.memory){if(!At(t,o)||e.startsWith(`copy:${o.weapon}:`))continue;let l=o.hits?.[0];if(!l)continue;let s=l.reach>6;if(s?i>Math.min(9.5,l.reach*.9):i>l.reach+1.4)continue;let n=(s?2.2:1)+(l.heavy?1.2:.5)+(o.air?1.4:0)+(o.outcome==="hit"?.6:0);n>r&&(r=n,a=o)}return a}function N5(t,e,i,a){let r=ee(e,i),o=a>0?[7,6,0]:[1,2,0],l=null,s=-1/0;for(let n of o){let c=gi(t,e,i,n);if(!c)continue;let u=t.rules.ring-ze(c.endX,c.endZ),d=ze(c.endX-i.x,c.endZ-i.z);if(u<.95||d<1.25||d>4.4)continue;let p=Ac(c.endX-e.x,c.endZ-e.z,r),f=(Math.sign(p)===a?1.4:-.4)-Math.abs(d-2.35)*.65+Math.min(2.5,u)*.35;f>s&&(s=f,l=c)}return l}function Ks(t,e,i,a,r,o,l){let s=Math.max(0,r-15*o),n=ne(i-a,0,3.9*s),c={x:t.x+ce(e)*n,z:t.z+re(e)*n};return qe(c,l-.4),c}function Y5(t,e,i,a,r){let o=e.mind,l=t.tick,s=oe(e,i),n=ee(e,i),c=t.rules.ring,u=Ba(t,e),d=[];if(s<=4.1){let f=Math.round(.36/l),h=Math.round(r.sweep.at/l),m=Ks(e,n,s,2.07,.36,l,c);d.push({id:"feintDelay",steps:["feint","wait","strike"],costCharges:0,waitTicks:28,contactTick:28+f+h,exposedUntil:28,reach:r.sweep.reach,halfAngle:.96,power:52,recoverySec:.78,commitYaw:n,endX:m.x,endZ:m.z,pane:-1})}if(u&&s<=4.8){let f=Math.round(.28/l),h=Math.round(r.pursuit.at/l);for(let m of[1,-1]){let v=N5(t,e,i,m);if(!v)continue;let g={x:i.x-re(n)*m*3.15,z:i.z+ce(n)*m*3.15};qe(g,c-.4);let x=Math.abs(Ac(v.endX-e.x,v.endZ-e.z,n));d.push({id:m>0?"stepRightCatch":"stepLeftCatch",steps:["step","strike"],side:m,step:v,costCharges:1,waitTicks:0,contactTick:v.frames+f+h,exposedUntil:6,slipClear:x,reach:r.pursuit.reach,halfAngle:.82,power:46,recoverySec:.78,commitYaw:ee({x:v.endX,z:v.endZ},g),endX:v.endX,endZ:v.endZ,pane:-1})}}if(u&&s<=3.7){let f=Math.round(.28/l),h=Math.round(r.quick.at/l);d.push({id:"wardCounter",steps:["ward","strike"],costCharges:1,waitTicks:0,wardStart:3,wardEnd:18,contactTick:22+f+h,exposedUntil:3,reach:r.quick.reach,halfAngle:.96,power:43,recoverySec:.78,commitYaw:n,endX:e.x,endZ:e.z,pane:-1})}if(s<=5.4){let f=ne(s-1.62,0,2.4),h={x:e.x+ce(n)*f,z:e.z+re(n)*f};qe(h,c-.4);let m=Math.round(.3/l),v=Math.round(Ue.at/l);d.push({id:"lungeBackCatch",steps:["wait","strike"],costCharges:0,waitTicks:10,contactTick:10+m+v,exposedUntil:14,reach:Ue.reach,halfAngle:.96,power:46,recoverySec:.76,commitYaw:n,endX:h.x,endZ:h.z,pane:-1})}let p=G5(o,a,s);if(p){let f=p.hits[0],h=Math.round(.84/l),m=f.reach>6?{x:e.x,z:e.z}:Ks(e,n,s,1.86,.84,l,c);d.push({id:"switchBreak",steps:["switch","strike"],copy:p,costCharges:0,waitTicks:6,contactTick:6+h+f.frame,exposedUntil:16,reach:f.reach,halfAngle:f.reach>6?Fi(1.45,f.reach):.96,ranged:f.reach>6,airborne:!!(p.airborne||p.air),power:f.heavy?54:43,recoverySec:.82,commitYaw:n,endX:m.x,endZ:m.z,pane:p.pane??-1})}if(s<=3.85){let f=Math.round(.38/l),h=Math.round(r.sweep.at/l),m=Ks(e,n,s,2.07,.38,l,c);d.push({id:"delayedSweep",steps:["wait","strike"],costCharges:0,waitTicks:14,contactTick:14+f+h,exposedUntil:18,reach:r.sweep.reach,halfAngle:1.65,power:54,recoverySec:.84,commitYaw:n,endX:m.x,endZ:m.z,pane:-1})}return d}function Vs(t,e,i){let a=t.baseContactTicks,r={x:t.px,z:t.pz,y:0,parrying:!1,evading:!1};if(e==="parry"){let o=Math.max(8,a-5);r.parrying=i>=o&&i<=o+I5}else if(e==="evadeRight"||e==="evadeLeft"){let o=e==="evadeRight"?1:-1,l=Math.max(6,Math.min(a,i)-9),s=ne((i-l)/19);r.x+=-re(t.toPlayer)*o*3.6*s,r.z+=ce(t.toPlayer)*o*3.6*s,qe(r,t.ring),r.evading=i>=l&&i<=l+13}else if(e==="evadeBack"){let o=Math.max(4,a-20),l=Math.min(2.65,Math.max(0,i-o)*4.45/60);r.x+=ce(t.toPlayer)*l,r.z+=re(t.toPlayer)*l,qe(r,t.ring)}else if(e==="evadeAir"){let o=Math.max(4,a-16),l=(i-o)/34;l>0&&l<1&&(r.y=7.8*l*(1-l))}else if(e==="counterAttack"){let o=Math.min(Math.max(0,t.gap-2.1),.65);r.x-=ce(t.toPlayer)*o,r.z-=re(t.toPlayer)*o,qe(r,t.ring)}return r}function U5(t,e,i){let a=!1,r=!1,o=!1,l=0;if(i==="counterAttack"){let v=t.gap<=t.playerRange+.75;if(e.wardEnd!=null){if(v&&16>=e.wardStart&&16<=e.wardEnd){let g=Vs(t,i,e.contactTick);a=Zs({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,g)}}else if(e.slipClear!=null)if(!(e.slipClear>=1.02)&&v)o=!0,l=46;else{let g=Vs(t,i,e.contactTick);a=Zs({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,g)}else v&&e.exposedUntil>=16&&(o=!0,l=48)}else if(e.wardEnd==null){let v=Vs(t,i,e.contactTick),g=Zs({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,v),x=!e.airborne&&v.y>1.48;g&&!x&&(v.parrying?r=!0:v.evading||(a=!0))}let s=a?e.power*.68:0,n=-l*.95,c=t.ring-ze(e.endX,e.endZ),u=ze(e.endX-t.px,e.endZ-t.pz),d=Math.min(3,c)*1.4-Math.abs(u-2.35)*1.35+(c<1.3?-6:0),p=-(e.costCharges?t.charges<=1?11.5:4.8:0)-(e.pane>=0?1.8:0),f=a?-e.recoverySec*2.5:-e.recoverySec*15.5,h=1+Math.min(1,t.punishes*.28),m=o?-22*h:r?-25*h:a?0:-10.5*h;return{total:s+n+d+p+f+m,damage:s,safety:n,position:d,cost:p,recovery:f,counterRisk:m}}function Mp(t,e,i,a,r,o){let l=e.mind,s=l.adapt;if(!r||r.seen<2)return null;let n=null,c=0;for(let w of br){if(Zr(r,w,e.clock))continue;let y=r.counts[w]??0;y>c&&(c=y,n=w)}if(!n||c<2)return null;let u=$5(e,r),d=Y5(t,e,i,a,o);if(!d.length)return null;let p={ring:t.rules.ring,gap:oe(e,i),toPlayer:ee(e,i),px:i.x,pz:i.z,charges:l.duelist.charges,punishes:r.punishes,baseContactTicks:r.baseContactTicks||46,playerRange:l.tactics.range||2.8},f=0,h=[];for(let w of d){let y={total:0,damage:0,safety:0,position:0,cost:0,recovery:0,counterRisk:0};for(let k of br){if(f>=ku)break;f++;let b=U5(p,w,k),M=u[k];y.total+=M*b.total,y.damage+=M*b.damage,y.safety+=M*b.safety,y.position+=M*b.position,y.cost+=M*b.cost,y.recovery+=M*b.recovery,y.counterRisk+=M*b.counterRisk}h.push({candidate:w,score:y})}h.sort((w,y)=>y.score.total-w.score.total),s.budget=f;let m=h[0],v=h[1]??null,g=w=>Math.round(w*100)/100,x={tick:e.ticks,attackKey:a,targetReply:n,evidenceCount:c,confidence:Math.round(u[n]*1e3)/1e3,budgetUsed:f,budgetCap:ku,chosenPlan:m.candidate.id,chosenScore:g(m.score.total),runnerUpPlan:v?.candidate.id??null,runnerUpScore:v?g(v.score.total):null,factors:{damage:g(m.score.damage),safety:g(m.score.safety),position:g(m.score.position),cost:g(m.score.cost),recovery:g(m.score.recovery),counterRisk:g(m.score.counterRisk)},candidates:h.map(w=>({id:w.candidate.id,total:g(w.score.total)}))};return s.lastDecision=x,m.score.total<F5?null:{candidate:m.candidate,decision:x,topReply:n}}function Pu(t,e,i,a,r){return Mp(t,e,i,a,e.mind.adapt.solutions[a],r)}function Su(t,e,i,a,r){let o=e.mind,l=o.tactics,s=o.adapt;if(!s||Cr(e,t)||s.active||o.combo?.active||o.mindgame?.active||o.arena?.active||o.chain||o.routePane>=0||o.practiceExecution||o.bladePlan?.practice||e.stun>0||e.clock<o.openUntil||e.clock<o.wait||e.clock<s.cooldownUntil||l.bait||o.splits<o.phase&&e.clock>=o.deadline||Di(t,e,i))return null;let n=o.mindgame;if(n?.respectPending||_c(e,t.rules.tier)||n?.bait&&n.bait.rushes>=2&&e.clock>=n.bait.at)return null;let c=Ms(a),u=c&&c!=="counter"?c:null,d=u?Pu(t,e,i,u,r):null;if(!d){let m=null,v=0;for(let[g,x]of Object.entries(s.solutions)){if(g===u||g==="counter"||x.seen<2||e.ticks-x.lastTick>1200)continue;let w=0;for(let y of br)!Zr(x,y,e.clock)&&(x.counts[y]??0)>w&&(w=x.counts[y]);w>=2&&w>v&&(v=w,m=g)}m&&(d=Pu(t,e,i,m,r),d&&(u=m))}let p=!1;if(!d&&u&&Ra(e,i)){let m=(s.recent??[]).filter(w=>e.ticks-w.tick<=bp),v=m.at(-1),g=v&&(v.reply==="evadeLeft"||v.reply==="evadeRight")?v.reply:null,x=s.solutions[u];if(g&&!q5(s,g,e.clock)&&!(x&&Zr(x,g,e.clock))){let w=g==="evadeLeft"?"evadeRight":"evadeLeft",y=0,k=0,b=0,M=new Set;for(let P=m.length-1;P>=0;P--){let z=m[P];if(z.reply!==g)break;let S=s.solutions[z.attackKey];if(S&&Zr(S,g,e.clock))break;y++,M.add(z.attackKey),z.contactTicks&&(k+=z.contactTicks,b++)}if(y>=2&&M.size>=2){let P={parry:0,evadeLeft:0,evadeRight:0,evadeBack:0,evadeAir:0,counterAttack:0},z=0,S=0;for(let R of m){if(R.reply==="hit")continue;let _=s.solutions[R.attackKey];_&&Zr(_,R.reply,e.clock)||(R.reply in P&&(P[R.reply]++,z++),R.punished&&S++)}let L=P[g],C=P[w],A=0;for(let R of br)R!==g&&P[R]>A&&(A=P[R]);if(L>=2&&L>A&&L>=C*2){let R={seen:z,counts:P,punishes:S,streakReply:g,streak:y,baseContactTicks:b?Math.round(k/b):x?.baseContactTicks??46,abandoned:x?.abandoned??{},lastTick:e.ticks,decayTick:0};d=Mp(t,e,i,u,R,r),d&&(p=!0)}}}}if(!d)return null;let{candidate:f,topReply:h}=d;return s.adaptations++,s.active={attackKey:u,predictedReply:h,planId:f.id,steps:f.steps,stage:f.steps[0],start:e.ticks,deadline:e.clock+2.2,waitTicks:f.waitTicks,commitYaw:f.commitYaw,pane:f.pane,copySerial:f.copy?.serial??-1,lostPane:!1,struck:!1,side:f.side??0,...p?{pooled:!0}:{}},xr(s),zp(t,e,"adapt",{attackKey:u,reply:h,plan:f.id}),f.id==="stepRightCatch"||f.id==="stepLeftCatch"?Jy(t,e,f.step,f.id,ee(e,i))?(s.active.stage="step",xr(s),{stage:"footwork"}):(Ia(e,"stepUnavailable"),null):f.id==="wardCounter"?Qy(t,e,l.side||1,f.id)?(s.active.stage="ward",xr(s),{stage:"ward"}):(Ia(e,"wardUnavailable"),null):(st(l),{stage:"adapt"})}function yr(t,e,i,a,r=!0){let o=e.mind,l=o.adapt,s=Bn(l,i.attackKey),n=s.abandoned[i.predictedReply];if(s.abandoned[i.predictedReply]={until:e.clock+Mu,fails:(n?.fails??0)+1},s.counts[i.predictedReply]=0,i.predictedReply==="counterAttack"&&(s.punishes=0),s.streakReply===i.predictedReply&&(s.streak=0,s.streakReply=null),i.pooled||i.predictedReply==="evadeLeft"||i.predictedReply==="evadeRight"){let c=l.pooledAbandoned??={},u=c[i.predictedReply];c[i.predictedReply]={until:e.clock+Mu,fails:(u?.fails??0)+1},l.recent&&(l.recent.length=0)}l.failures++,l.cooldownUntil=Math.max(l.cooldownUntil,e.clock+4.2),Ia(e,a),zp(t,e,"adaptFailed",{attackKey:i.attackKey,reply:i.predictedReply,plan:i.planId,reason:a}),r&&(o.openUntil=Math.max(o.openUntil,e.clock+.78),o.wait=Math.max(o.wait,e.clock+.84),o.tactics.intent="watch",o.chain=null)}function H5(t,e,i){if(e.planId==="feintDelay")return{...i.sweep,power:52,halfAngle:.96,responseLead:.36,adapt:e.planId};if(e.planId==="lungeBackCatch")return{...Ue,power:46,responseLead:.3,adapt:e.planId};if(e.planId==="delayedSweep")return{...i.sweep,id:"sweep",halfAngle:1.65,power:54,responseLead:.38,adapt:e.planId};if(e.planId==="switchBreak"){let a=t.memory.find(r=>r.serial===e.copySerial&&At(t,r));return a?{...a,adapt:e.planId}:null}return{...i.pursuit,power:46,responseLead:.28,adapt:e.planId}}function Z5(t,e,i,a){let r=e.mind,o=r.adapt,l=o?.active;if(!l||Cr(e,t)||e.health<=e.floor)return Ia(e,"aborted"),{stage:"hunt"};if(l.lostPane||l.pane>=0&&r.panes[l.pane]?.broken)return yr(t,e,l,"lostPane",!0),{stage:"hunt"};if(l.struck||e.clock>=l.deadline)return yr(t,e,l,l.struck?"interrupted":"expired",!l.struck),{stage:"hunt"};oa(e,l.commitYaw,t.tick);let s=e.ticks-l.start;if(l.planId==="feintDelay"?s<8?ae(e,"combo_attack_01_02",Math.min(.14,s*t.tick)):ae(e,"parry_l",Math.min(.23,(s-8)*t.tick)):ae(e,"parry_l",Math.min(.24,s*t.tick)),s<l.waitTicks)return null;let n=H5(r,l,a);if(!n)return yr(t,e,l,"lostPane",!0),{stage:"hunt"};let c=ee(e,i);return l.commitYaw=c,l.stage="strike",xr(o),{move:n,kind:n.frames?"copy":"strike",leadAim:c}}function X5(t,e,i,a,r){let o=e.mind,l=o.adapt,s=l?.active;if(!s||Cr(e,t))return Ia(e,"inactive"),null;if(a.ward){if(a.met){let n=ee(e,i);return s.commitYaw=n,s.stage="strike",xr(l),a.counter?{move:{...r.riposte,...a.counter,responseLead:.28,adapt:s.planId},kind:"counter",leadAim:n}:{move:{...r.quick,responseLead:.28,adapt:s.planId},kind:"strike",leadAim:n}}return yr(t,e,s,"predictionFailed",!0),null}return a.blocked||s.struck?(yr(t,e,s,a.blocked?"stepBlocked":"interrupted",!0),null):(s.stage="strike",xr(l),{move:{...r.pursuit,power:46,halfAngle:.82,responseLead:.28,adapt:s.planId},kind:"strike",leadAim:s.commitYaw})}function K5(t,e){let i=e.mind.adapt,a=i?.active;a&&yr(t,e,a,"predictionFailed",!1)}function V5(t,e,i,a,r){let o=e.mind,l=o.adapt,s=l?.active;if(!s||s.adjusted||Cr(e,t)||e.stun>0||t.result||e.health<=e.floor||o.chain||o.fragment||o.blades||o.splits<o.phase&&e.clock>=o.deadline||a.move?.adapt!==s.planId||e.y>.08||i.y>.45||a.move.air||a.move.airborne||(a.hits[0]?.reach??0)>6||a.hits.some(f=>f.bolt)||s.predictedReply!=="evadeLeft"&&s.predictedReply!=="evadeRight"||a.outcome==="parried"||a.landed||a.next<a.hits.length)return null;let n=a.hits.at(-1).frame+4;if(r!==n||r>=a.frames-1)return null;let c=!!a.escape&&e.clock-o.tactics.lastRoll<=.85;if(a.outcome!=="evaded"&&!c||!Ra(e,i))return null;let u=oe(e,i),d=u<=3.25?{...Mt,responseLead:.28,adapt:s.planId}:u<=Ue.reach?{...Ue,responseLead:.28,adapt:s.planId}:null;if(!d)return null;s.adjusted=!0;let p=ee(e,i);return s.commitYaw=p,{kind:"cast",move:d,warnKind:"strike",leadAim:p}}function _u(t,e,i){let a=e.mind.adapt,r=a?.active;r&&(i.landed?(a.hits++,a.cooldownUntil=Math.max(a.cooldownUntil,e.clock+3.2),a.recent&&(a.recent.length=0),Ia(e,"counterHit")):yr(t,e,r,"predictionFailed",!0))}var J5=.2,Pp=22,Q5=1.812,zl=[[0,.528],[0,.796],[0,1.073],[0,1.337],[0,1.565],[0,1.734],[.338,1.86],[.714,1.975],[1.075,2.079],[1.42,2.173],[1.75,2.26],[2.065,2.34]],Cu=[0,.46,.916,1.368,1.814,2.254,2.689,3.117,3.538,3.951,4.357,4.755,5.143,5.523,5.893],Ps=3.951,Sp=5.523,ew=1.15,tw=24,jr=15,Wl=.22,Lr={easy:{obsDelay:10,kiteObs:22,cooldown:7.5,allowSlam:!0,leadSec:.24,strafeLeadSec:.46,slamMissRecovery:.78,landRecovery:.48},hard:{obsDelay:8,kiteObs:18,cooldown:6,allowSlam:!0,leadSec:.32,strafeLeadSec:.5,slamMissRecovery:.68,landRecovery:.4},nightmare:{obsDelay:6,kiteObs:15,cooldown:5,allowSlam:!0,leadSec:.38,strafeLeadSec:.54,slamMissRecovery:.62,landRecovery:.34}},_p=t=>Lr[t]?.cooldown??6,aw={id:"airIntercept",clip:"dash_air_attack",at:.3,length:.62,reach:5.6,halfAngle:.52,responseLead:.2,airborne:!0,airPursuit:"dash",maxDrive:Ps,knockback:2.2,launch:.78,power:38},Cp={id:"airIntercept",clip:"dash_air_attack",at:13/30,length:.76,reach:7.2,halfAngle:.48,responseLead:.2,airborne:!0,airPursuit:"dash",maxDrive:Sp,knockback:2.2,launch:.78,power:38},iw={id:"airSlam",clip:"attack_air_to_floor_02_loop",at:.28,length:.72,reach:3.85,halfAngle:1.05,responseLead:.42,airborne:!0,slam:!0,heavy:!0,airPursuit:"slam",knockback:4.8,power:46,height:2.25};function qo(t,e,i){let a=ne(e*30,0,t.length-1),r=Math.min(Math.floor(a),t.length-2),o=i==null?t[r]:t[r][i],l=i==null?t[r+1]:t[r+1][i];return De(o,l,a-r)}function Lu(t,e,i,a){t.emit("morrow",e,e.x,e.y,e.z,{cue:i,move:a})}function nl(t){t.stage=t.active?.stage??null}function Lp(t){let e=t.mind;return!!e.spar||!!e.aerial||!!e.final||!!e.decision||!!e.verdict||!!e.rehearsal||!!e.blades||!!e.execution||!!e.split||!!e.future||!!e.perfect||!!e.transit||!!e.fragment||!!e.practiceExecution||!!e.bladePlan?.practice}function rw(){return{stage:null,cooldownUntil:0,lastReason:null,count:0,airTicks:0,airPeakY:0,airVy:0,prevPlayerY:0,lastAirTick:-999,recentJumps:[],kiteTicks:0,rangedSpam:[],lastRangedStart:-1,strafeDir:0,strafeTicks:0,ultDrop:!1,active:null}}function Qt(t,e="reset",i=null){let a=t.mind,r=a.airPursuit;if(!r)return;r.ultDrop=!1;let o=!!r.active||!!a.cast?.move?.airPursuit;if(r.active&&(r.lastReason=e,r.active=null),nl(r),a.cast?.move?.airPursuit&&(a.cast=null,a.warning=null,a.stage==="cast"&&(a.stage="hunt")),o&&a.stage==="airPursuit"&&(a.stage="hunt"),!!o){if(i?.cooldown>0&&(r.cooldownUntil=Math.max(r.cooldownUntil,t.clock+i.cooldown)),i?.groundImmediate&&t.y>0)t.y=0;else if(i?.scheduleLanding&&t.y>.01&&!a.landing){let l=ne(Math.sqrt(t.y/14),.13,.4);a.landing={y:t.y,length:l,since:t.clock},a.wait=Math.max(a.wait,t.clock+l+.14)}}}function ow(t,e,i){let a=e.mind,r=a.airPursuit,o=a.tactics;if(!r||a.spar||a.aerial||!i.alive||i.held||i.ultimate){r&&(r.airTicks=0,r.airPeakY=0,r.airVy=0,r.prevPlayerY=i.y??0,r.kiteTicks=0,r.strafeDir=0,r.strafeTicks=0);return}let l=Lr[t.rules.tier],s=e.ticks-540;for(;r.recentJumps.length&&r.recentJumps[0]<s;)r.recentJumps.shift();for(;r.rangedSpam.length&&r.rangedSpam[0]<s;)r.rangedSpam.shift();let n=(i.y-(r.prevPlayerY??i.y))/t.tick;r.airVy=De(r.airVy??0,ne(n,-14,14),.55),r.prevPlayerY=i.y,i.y>=.32?(r.airTicks++,r.airPeakY=Math.max(r.airPeakY,i.y),r.lastAirTick=e.ticks):i.y<.18&&(r.airTicks>=6&&(r.recentJumps.push(e.ticks),r.recentJumps.length>6&&r.recentJumps.shift()),r.airTicks=0,r.airPeakY=0);let c=oe(e,i),u=a.stage==="hunt"||a.stage==="ward"||a.stage==="footwork"||a.stage==="cast"||a.stage==="transit";if(u&&!r.active){let h=i.action,m=i.ranged&&!!h&&!["roll","dash","guard","hurt","jump"].includes(h.id),v=a.stage==="ward"?a.duelist.active:null;if(v?.ranged&&v.contacts>0&&c>=4){let g=a.shotMarker?.defended?a.flying?.start??i.projectile?.start??a.duelist.last:a.marker?.defended?h?.start??a.recording?.start??a.duelist.last:a.duelist.last;g>r.lastRangedStart&&(r.lastRangedStart=g,r.rangedSpam.push(e.ticks),r.rangedSpam.length>6&&r.rangedSpam.shift())}m&&c>=4.2&&i.clock-h.start>=l.obsDelay*t.tick&&h.start>r.lastRangedStart&&(r.lastRangedStart=h.start,r.rangedSpam.push(e.ticks),r.rangedSpam.length>6&&r.rangedSpam.shift())}let d=i.ranged&&c>=4.4&&c<=10.2&&(o.flight>=-.5||Math.abs(o.drift)>=1.5),p=a.stage==="hunt"&&a.routePane<0&&o.exchange>=1&&c>=4.2&&c<=9&&o.flight>=.85;u&&!r.active&&(p||(o.exchange>=1||r.rangedSpam.length>=1)&&d)?r.kiteTicks=Math.min(120,r.kiteTicks+1):c<3.5||o.flight<-1.2&&(!i.ranged||Math.abs(o.drift)<1.5)?r.kiteTicks=Math.max(0,r.kiteTicks-2.5):u?r.kiteTicks=Math.max(0,r.kiteTicks-.5):r.kiteTicks=Math.max(0,r.kiteTicks-.25);let f=Math.abs(o.drift)>=1.05?Math.sign(o.drift):0;f&&f===r.strafeDir?r.strafeTicks=Math.min(60,r.strafeTicks+1):f?(r.strafeDir=f,r.strafeTicks=1):(r.strafeTicks=Math.max(0,r.strafeTicks-2),r.strafeTicks===0&&(r.strafeDir=0))}function lw(t,e){let i=e.mind.duelist,a=ol(t,e);return i.charges<=0||e.ticks<i.ready?!1:(i.charges===a.stock&&(i.next=e.ticks+a.refill),i.charges--,i.ready=e.ticks+a.rest,i.spentAt=e.ticks,i.close=!1,st(e.mind.tactics),!0)}function ns(t,e,i,a,r){if(r<=0)return 0;let o=ce(a),l=re(a),s=i.x-e.x,n=i.z-e.z,c=s*o+n*l,u=Math.abs(s*l-n*o),d=e.radius+i.radius+.04,p=r;if(c>0&&u<d){let m=Math.max(0,c-Math.sqrt(Math.max(0,d*d-u*u)));p=Math.min(p,m)}if(p<=0)return 0;let f=e.x,h=e.z;return fi(t,e,a,p),ze(e.x-f,e.z-h)}function sw(t,e,i,a,r=.45){let o=e.mind,l=o.tactics,s=o.airPursuit,n=Lr[a],c=ee(e,i),u=s.strafeDir!==0&&s.strafeTicks>=n.obsDelay,d=u?Math.min(r*.92,n.strafeLeadSec):n.leadSec,p=i.x+l.vx*d,f=i.z+l.vz*d;if(u){let v=ne(l.drift,-3.6,3.6)*Math.max(0,d-n.leadSec)*.35;p+=re(c)*v,f-=ce(c)*v}let h={x:p,z:f};qe(h,t.rules.ring-.45);let m=ee(e,h);return c+ne(ht(c,m),-.52,.52)}function nw(t,e){let i=t.y-e.y,a=e.y-t.y;return i<=1.15&&a<=1.45}function cw(t,e,i,a){let r=e.mind,o=r.airPursuit,l=r.tactics;if(!o||o.active||Lp(e)||r.chain||r.combo?.active||r.mindgame?.active||r.arena?.active||r.adapt?.active||r.mindgame?.respectPending||r.routePane>=0||l.bait||l.intent==="cutoff"||e.clock<r.wait||e.clock<r.openUntil||e.clock<o.cooldownUntil||e.stun>0||r.landing||!e.present||!e.alive||e.health<=e.floor||r.splits<r.phase&&e.clock>=r.deadline||!i.alive||i.held||i.ultimate)return null;let s=oe(e,i),n=Lr[t.rules.tier],c=i.ranged&&s>=4.4&&s<=8.6&&o.kiteTicks>=n.kiteObs&&o.rangedSpam.length>=2;if(a&&a.start!==r.duelist.last&&s<=a.range+.38&&(!a.ranged||a.area||!c&&a.eta<=(s>=5?8:22))&&a.eta<=22&&(a.ranged||a.eta>0)&&re(ee(e,a)-e.yaw)>.2||!r.focus&&Di(t,e,i))return null;let u=ee(e,i),d=yt(e.x,e.z,u,t.rules.ring);if(d<2.2)return null;let p=Math.min(Q5,Math.max(0,d-1.4)),f=Math.max(0,d-p-.1);if(f<1.3)return null;let h=Math.min(Cp.reach,Math.min(Sp,f)+1.68),m=yt(i.x,i.z,u,t.rules.ring),v=Math.min(m,Math.max(0,l.flight)*Pp*t.tick),g=Math.min(8.6,p+h-.2-v);if(s>g)return null;let x=i.y>=.45&&o.airTicks>=n.obsDelay&&s>=1.6&&s<=g,w=c&&ys(t,e,i),y=!x&&(l.exchange>=1||w)&&o.kiteTicks>=n.kiteObs&&s>=4.2&&s<=g&&(c||l.flight>=.75||i.ranged&&s>=4.6&&(l.flight>=-.45||Math.abs(l.drift)>=1.5))&&re(u-e.yaw)>.45;if(!x&&!y||!Ba(t,e)||!lw(t,e))return null;o.count++,o.kiteTicks=0;let k=x?"jump":"kite",b=k==="jump"?ne(Math.max(1.95,Math.max(i.y,o.airPeakY)+.15),1.95,2.6):1.95;return o.active={id:o.count,stage:"launch",trigger:k,rangedSpam:k==="kite"&&c,frame:0,launchYaw:u,targetPeakY:b,dashHit:!1,land:null},nl(o),{stage:"airPursuit"}}function Ap(t,e,i,a){let r=e.mind.airPursuit,o=r.active;if(!o)return{stage:"hunt"};let l=ee(i,e),s=e.mind.tactics.side||1,n=[l+s*.52,l-s*.52,l,ee(e,{x:0,z:0})],c=n[0],u=0;for(let d of n){let p=Math.min(2.15,Math.max(0,yt(e.x,e.z,d,t.rules.ring)-.45));p>u&&(u=p,c=d)}return o.stage="evasiveLand",o.frame=0,o.land={startY:Math.max(0,e.y),yaw:c,distance:u,reason:a,touched:!1},nl(r),{stage:"airPursuit"}}function uw(t,e,i){let a=e.mind,r=a.airPursuit,o=r?.active;if(!o||Lp(e))return Qt(e,"aborted",{scheduleLanding:!0}),{stage:"hunt"};let l=Lr[t.rules.tier];if(e.health<=e.floor||a.splits<a.phase&&e.clock>=a.deadline||!i.alive)return Qt(e,"threshold",{cooldown:l.cooldown*.5,scheduleLanding:!0}),{stage:"hunt"};if(o.frame++,o.stage==="launch"){let s=t.tick,n=o.frame*s,c=(o.frame-1)*s,u=ee(e,i);oa(e,u,s),o.frame===1&&Lu(t,e,"airDraw","airLaunch"),ae(e,"attack_up_floor_to_air_02",J5+n);let d=Math.max(0,qo(zl,n,1)-qo(zl,c,1)),p=yt(e.x,e.z,e.yaw,t.rules.ring),f=oe(e,i),h=Math.min(d,Math.max(0,p-.4),Math.max(0,f-1.55));ns(t,e,i,e.yaw,h);let m=qo(zl,n,0),v=o.targetPeakY/zl.at(-1)[0],g=m*v;if(e.y=Math.max(0,e.y+ne(g-e.y,-.24,.24)),e.trail=0,o.frame<Pp)return null;let x=oe(e,i),w=o.trigger==="kite"||x>4.6?Cp:aw,y=(9+Math.round(w.at/s))*s,k=sw(t,e,i,t.rules.tier,y),b=yt(e.x,e.z,k,t.rules.ring),M=Math.min(w.reach,Math.min(w.maxDrive??Ps,Math.max(0,b-.1))+1.68);return x>M-.15||b<1.3?Ap(t,e,i,"launchOutOfReach"):(o.stage="airDash",o.frame=0,nl(r),{move:w,kind:"strike",options:{source:"closeCarry",role:"airIntercept",reason:o.trigger==="jump"?"airInterceptJump":"airInterceptKite",leadAim:k}})}if(o.stage==="evasiveLand"){let s=o.land,n=t.tick;if(oa(e,ee(e,i),n),o.frame<=jr){let u=ne(o.frame/jr),d=ne((o.frame-1)/jr),p=(Ce(u)-Ce(d))*s.distance;ns(t,e,i,s.yaw,p),e.y=o.frame===jr?0:s.startY*(1-Ce(u)),ae(e,"attack_air_to_floor_02_loop",o.frame*n,!0),o.frame===jr&&!s.touched&&(s.touched=!0,e.y=0,Lu(t,e,"step","evasiveLand"))}else e.y=0,ae(e,"attack_air_to_floor_02_end",(o.frame-jr)*n);if(o.frame<tw)return null;e.y=0;let c=s.reason??"evasiveLand";return Qt(e,c,{cooldown:l.cooldown,groundImmediate:!0}),a.wait=Math.max(a.wait,e.clock+l.landRecovery),a.tactics.intent="withdraw",a.tactics.until=Math.max(a.tactics.until,a.wait),st(a.tactics),{stage:"hunt"}}return Qt(e,"unknownStage",{scheduleLanding:!0}),{stage:"hunt"}}function dw(t,e,i,a,r){let{move:o}=a;if(!o?.airPursuit)return;let l=yt(r.x,r.z,r.yaw,t.rules.ring);if(o.airPursuit==="dash"){let s=o.maxDrive??Ps;a.drive=Math.min(s,Math.max(0,l-.1)),a.driven=0,a.lockY=e.y;let n=Math.max(0,(a.hits[0].frame-a.plant)*t.tick),c=e.mind.airPursuit?.airVy??0,u=i.y<.45?0:Math.max(0,i.y+c*n-4.5*n*n);a.targetY=u<.45?Wl:ne(u-.12,.35,2.2),r.reach=ne(a.drive+1.68,2.55,o.reach),r.halfAngle=o.halfAngle}else if(o.airPursuit==="slam"){let s=oe(e,i);a.drive=Math.min(ew,Math.max(0,s-1.35),Math.max(0,l-.1)),a.driven=0,r.reach=ne(a.drive+2.75,2.75,o.reach),r.halfAngle=o.halfAngle}}function Au(t,e,i,a,r,o){let{move:l,delay:s,hits:n}=a;if(!l?.airPursuit)return!1;let c=n[0],u=t.tick;if(a.startY==null&&(a.startY=e.y),l.airPursuit==="dash"){if(o<0){if(r.locked){let p=a.lockY??a.startY,f=a.targetY??Wl,h=ne((o-a.plant)/Math.max(1,-a.plant));e.y=Math.max(0,De(p,De(p,f,.22),Ce(h)))}else{let p=ne(Math.max(1.25,i.y),1.25,2.45);e.y=Math.max(0,e.y+ne(p-e.y,-.14,.14))}return ae(e,"jump_combat_loop_0",a.index*u,!0),!0}if(o===0&&(a.dashStartY=e.y),o>0&&o<=c.frame){let p=a.drive??l.maxDrive??Ps,f=Math.max(0,p-(a.driven??0)),h=qo(Cu,o*u)-qo(Cu,(o-1)*u),m=ns(t,e,i,r.yaw,Math.min(f,Math.max(0,h)));a.driven=(a.driven??0)+m}let d=a.targetY??Wl;if(o<=c.frame){let p=ne(o/Math.max(1,c.frame));e.y=Math.max(0,De(a.dashStartY??a.lockY??a.startY,d,Ce(p)))}else e.y=Math.max(Wl,e.y-.6*u);return ae(e,l.clip,o*u),e.trail=o>=2&&o<=c.frame+6?1:0,!0}if(l.airPursuit==="slam"){if(o<0){let p=ne(a.index/Math.max(1,s));return e.y=De(a.startY,l.height,Ce(p)),ae(e,"attack_air_to_floor_02_start",Math.min(.36,a.index*u)),!0}if(o===0&&(a.peakY=e.y),o>0&&o<=c.frame&&(a.drive??0)>0){let p=Math.max(0,a.drive-(a.driven??0)),f=a.drive/Math.max(1,c.frame),h=ns(t,e,i,r.yaw,Math.min(p,f));a.driven=(a.driven??0)+h}let d=ne(o/Math.max(1,c.frame));return e.y=o<c.frame?(a.peakY??l.height)*(1-d*d):0,o<c.frame?ae(e,"attack_air_to_floor_02_loop",o*u,!0):ae(e,"attack_air_to_floor_02_end",(o-c.frame)*u),e.trail=o<=c.frame+4?1:0,!0}return!1}function pw(t,e,i,a,r){let o=e.mind,l=o.airPursuit,s=l?.active;if(!s||s.stage!=="airDash"||a.move?.airPursuit!=="dash"||e.stun>0||t.result||e.health<=e.floor||!i.alive||o.splits<o.phase&&e.clock>=o.deadline||a.outcome==="parried"||a.next<a.hits.length)return null;let n=a.hits.at(-1).frame+6;return r!==n||r>=a.frames-1||!a.landed||!Lr[t.rules.tier].allowSlam||oe(e,i)>4.45?null:(s.dashHit=!0,s.stage="airSlam",s.frame=0,nl(l),{kind:"cast",move:iw,warnKind:"strike",options:{source:"closeCarry",role:"airSlam",reason:"airInterceptSlam"}})}function fw(t,e,i,a){let r=e.mind;if(!r.airPursuit?.active||!a.move?.airPursuit)return null;let o=Lr[t.rules.tier];if(e.health<=e.floor||r.splits<r.phase&&e.clock>=r.deadline||!i.alive)return Qt(e,"threshold",{cooldown:o.cooldown*.5,scheduleLanding:!0}),null;if(a.move.airPursuit==="dash"){let l=a.landed?"dashOutOfSlamRange":a.outcome??"whiff";return Ap(t,e,i,l)}if(a.move.airPursuit==="slam"){e.y=0;let l=!a.landed&&a.outcome!=="parried";return Qt(e,l?"missedSlam":"slamHit",{cooldown:o.cooldown,groundImmediate:!0}),l&&(r.wait=Math.max(r.wait,e.clock+o.slamMissRecovery),r.openUntil=Math.max(r.openUntil,e.clock+.45),r.tactics.intent="watch",r.tactics.until=Math.max(r.tactics.until,r.wait),st(r.tactics)),null}return Qt(e,"complete",{cooldown:o.cooldown,scheduleLanding:!0}),null}function hw(t,e,i,a){let r=e.mind,o=r.airPursuit,l=o?.active;return!l||r.stage!=="airPursuit"?null:l.stage==="launch"&&(!i.ranged&&a>=12||a>=28)?{interruptSeconds:.72,bonus:1.25}:null}var Ml=.58,Ru=mt/2,Tu=ni-.86,ga=fs[0],tl=6/30,Rp=7,mw=Rp/30,Fu=ga.root[Rp],Iu=(ga.root.length-1)/30,Tp=ga.root.at(-1),Fp=12.6,vw=9.8,Ip=.18,gw=1.35,xw=Object.freeze({id:"attack",native:"pursuitCut",clip:"run_attack_01",at:.25,length:.68,reach:5.65,halfAngle:.76,responseLead:.26,lunge:!0,fullLunge:!0,power:34,mirrorExit:!0}),yw=Object.freeze({id:"attack",native:"pursuit",clip:"combo_attack_01_03",at:.19,length:.49,reach:3.68,halfAngle:.88,responseLead:.26,power:34,mirrorExit:!0});function ja(t,e){return Number.isInteger(e)&&e>=0&&e<He&&!!t?.panes?.[e]&&!t.panes[e].broken}function cs(t){let e=tl+t,i=ne(e*30-6,0,ga.root.length-1),a=Math.min(Math.floor(i),ga.root.length-2);return De(ga.root[a],ga.root[a+1],i-a)}function Dp(t){if(t<=0)return 0;let e=ga.root;if(t>=Tp)return Iu;for(let i=1;i<e.length;i++)if(e[i]>=t){let a=Math.max(1e-6,e[i]-e[i-1]),r=(t-e[i-1])/a;return(i-1+r)/30}return Iu}function us(t,e,i,a,r,o,l,s=0,n=0){let c=i-t,u=a-e,d=c*c+u*u;if(d<1e-8){let v=r-t,g=o-e;return!(!(s||n)||v*s+g*n>0)||ze(v,g)>=l}let p=r-t,f=o-e,h=p*c+f*u;if(h<=0)return!0;let m=Math.min(1,h/d);return ze(p-m*c,f-m*u)>=l}function Pl(t,e,i){let a=t.radius+e.radius+.05,r=t.x-e.x,o=t.z-e.z,l=ze(r,o);if(l>=a)return;let s=l>.001?Fi(r,o):ee(e,{x:0,z:0});t.x=e.x+ce(s)*a,t.z=e.z+re(s)*a,qe(t,i)}function Rc(t,e,i){let a=dt(t).yaw,r=a+(e==="left"?Ru:-Ru);return{x:-Tu*ce(a)+i*ce(r),z:-Tu*re(a)+i*re(r),yaw:r}}function jp(t,e,i){let a=t.tactics,r=t.repeats>=2?t.side:a.side,o=i.x+(a.vx??0)*.45,l=i.z+(a.vz??0)*.45,s=dt(e),n=-1,c=1/0;for(let u=1;u<He;u++){let d=(e+u*r+He)%He;if(!ja(t,d))continue;let p=(d-e+He)%He<=4?"right":"left",f=oo(p,oo(p).end).forward,h=Rc(d,p,f),m=oe(i,h),v=ze(h.x-o,h.z-l),g=Math.abs(ht(ee(i,s),ee(i,h))),x=re(ee(i,h)-i.yaw),w=v+(x<-.45?9.5:0)+(m<1.85?3.2:0)+(g<.45?1.2:0)+(u>4?.45:0);w<c&&(c=w,n=d)}return n}function Pa(t,e){let i=t.mind.transit;i&&(t.present=t.solid=!0,t.opacity=1,e&&i.lockCleared&&(e.target=t.id,e.locked=i.locked,i.lockCleared=!1),t.mind.transit=null)}function Ep(t,e,i=-1,a=-1,r=null){let o=t.mind,l=i>=0?i:o.routePane;if(i<0&&(o.routePane=-1),o.phase>=2||o.targetPhase>=2||!ja(o,l))return!1;let s=a>=0?a!==l&&ja(o,a)?a:-1:jp(o,l,e);if(!ja(o,s)||s===l)return!1;let n=(s-l+He)%He<=4?"right":"left",c=oo(n),u=Rc(l,n,c.forward),d=oe(t,u),p=t.radius+e.radius+.02,f=d>1e-4?(u.x-t.x)/d:ce(u.yaw),h=d>1e-4?(u.z-t.z)/d:re(u.yaw);if(!us(t.x,t.z,u.x,u.z,e.x,e.z,p,f,h))return!1;let m,v,g,x;if(d<=Fu){x=m=Math.max(Ip,Dp(d)),v=d;let y=cs(m);g=y>1e-4?Math.min(1,d/y):0}else m=mw,v=Fu,g=1,x=m+(d-v)/Fp;let w=!!r;return o.transit={entry:l,exit:s,side:n,run:x,dashDur:m,dashDist:v,dashScale:g,gap:d,stage:"run",progress:0,locked:e.locked,lockCleared:!1,burstEmitted:w,aborted:null,start:{x:t.x,z:t.z},target:u,time:0},st(o.tactics),t.weapon==="nodachi"&&ae(t,ga.clip,tl),r&&r.emit("morrow",t,t.x,0,t.z,{cue:"mirrorBurst",pane:l}),!0}function ww(t,e,i,a,r){let o=e.mind;return o.stage==="transit"&&o.transit?.stage==="run"?r?.heavy||a>=48?{interruptSeconds:.62,bonus:1.25}:null:o.stage==="hunt"&&o.mirrorPursuit?.burst&&(r?.heavy||a>=48)?{interruptSeconds:.58,bonus:1.25}:null}function bw(t,e,i){let a=e.mind,r=a.transit,{run:o,entry:l,side:s,start:n,target:c}=r,u=(b,M)=>t.emit("morrow",e,e.x,0,e.z,{cue:b,pane:M});if(a.phase>=2||a.targetPhase>=2)return r.aborted="inversion",Pl(e,i,t.rules.ring),Pa(e,i),!0;!r.burstEmitted&&r.stage==="run"&&(r.burstEmitted=!0,u("mirrorBurst",l));let d=(r.time+=t.tick)-o;if(d<0){if(!ja(a,l)||!ja(a,r.exit))return r.aborted="lostPane",Pa(e,i),!0;let b=r.progress=ne(r.time/o),M=r.gap??oe(n,c),P=r.dashDur??o,z=r.dashDist??M,S=r.dashScale??1,L=r.time<=P,C=L?Math.min(z,cs(r.time)*S):Math.min(M,z+(r.time-P)*Fp),A=M>1e-4?ne(C/M):1,R={x:De(n.x,c.x,A),z:De(n.z,c.z,A)};qe(R,t.rules.ring);let _=e.radius+i.radius+.02,D=M>1e-4?(c.x-n.x)/M:ce(c.yaw),T=M>1e-4?(c.z-n.z)/M:re(c.yaw);if(!us(e.x,e.z,R.x,R.z,i.x,i.z,_,D,T))return r.aborted="blocked",Pa(e,i),!0;e.x=R.x,e.z=R.z;let I=M>1e-4?ee(n,c):c.yaw,j=I+ht(I,c.yaw)*Ce((b-.72)/.28),E=r.time<=.1?22:11;return e.yaw+=ne(ht(e.yaw,j),-E*t.tick,E*t.tick),L||o-P<.15?ae(e,ga.clip,Math.min(ga.end,tl+r.time)):Xt(e,"run_combat_fast_loop",t.tick),e.trail=o-r.time>.12?1:0,!1}let{through:p,floor:f,end:h}=oo(s);if(r.stage==="run"&&!ja(a,l))return r.aborted="lostPane",Pa(e,i),!0;let m=d<p?"enter":d<p+Ml?"through":d<f+Ml?"exit":"land";if(!ja(a,r.exit))if(m==="enter"||m==="through"){let b=jp(a,l,i);if(ja(a,b))r.exit=b;else if(ja(a,l))r.exit=l;else return r.aborted="lostPane",qe(e,t.rules.ring),Pl(e,i,t.rules.ring),Pa(e,i),!0}else return r.aborted="lostPane",qe(e,t.rules.ring),Pl(e,i,t.rules.ring),Pa(e,i),!0;let v=r.exit,g=m==="through"?p:d-(m==="enter"?0:Ml),{clip:x,forward:w}=oo(s,g),y=Rc(m==="enter"||m==="through"?l:v,s,w);Object.assign(e,y),qe(e,t.rules.ring),m==="land"&&Pl(e,i,t.rules.ring),ae(e,x,Math.min(g,h));let k=r.progress=ne(m==="enter"?g/p:m==="through"?(d-p)/Ml:m==="exit"?(g-p)/(f-p):(g-f)/(h-f));if(r.stage!==m&&(r.stage=m,m==="enter"?(r.locked=i.locked,r.lockCleared=!0,e.present=e.solid=!1,i.target=null,i.locked=!1):m==="through"?u("ingress",l):m==="exit"?u("egress",v):(u("step",v),e.present=e.solid=!0,r.lockCleared&&(i.target=e.id,i.locked=r.locked,r.lockCleared=!1))),e.opacity=m==="enter"?1-Ce((k-.69)/.31):m==="through"?0:m==="exit"?Ce(k/.32):1,m==="land"){let b=ee(e,i);e.yaw+=ht(e.yaw,b)*Ce(k)}return g>=h}function kw(t,e,i){let a=ee(t,e),r=t.mind.tactics,o=r.vx??0,l=r.vz??0,s=o*re(a)-l*ce(a),n=o*ce(a)+l*re(a),c=n<-1?.12:.22,u=n<-1?.16:.26;return a+ne(Fi(s*c,Math.max(2.4,i)),-u,u)}function On(t,e,i){let a=oe(e,i),r=ee(e,i),o=yt(e.x,e.z,r,t.rules.ring),l=kw(e,i,a);return a<=2.65||a<=3.6&&o<2.25?{move:yw,kind:"strike",options:{source:"closeCarry",role:"mirrorExit",reason:"mirrorExitCloseCut",leadAim:l}}:a<=Math.min(5.55,o+1.65)&&o>=2.25?{move:xw,kind:"strike",options:{source:"closeCarry",role:"mirrorExit",reason:"mirrorExitCut",leadAim:l}}:null}function zw(t,e,i,a){let r=e.mind;return!a||a.aborted||r.phase>=2||r.targetPhase>=2||r.final||r.decision||e.health<=e.floor||!i.alive?null:(wt(e,i),On(t,e,i)||(oe(e,i)<=14.5?(r.mirrorPursuit={until:e.clock+gw,entry:a.entry,exit:a.exit,dashed:!1,burst:null},{pursue:!0}):null))}function Mw(t,e,i){let a=e.mind,r=a.mirrorPursuit;if(!r)return null;if(e.clock>=r.until||e.health<=e.floor||!i.alive||e.stun>0||a.phase>=2||a.targetPhase>=2||a.final||a.decision||a.combo?.active)return a.mirrorPursuit=null,st(a.tactics),a.wait=Math.max(a.wait,e.clock+.24),null;let o=oe(e,i),l=ee(e,i),s=e.radius+i.radius+.02;if(r.burst){let n=r.burst;n.time+=t.tick;let c=Math.min(n.dist,cs(n.time)*n.scale),u={x:n.startX+ce(n.yaw)*c,z:n.startZ+re(n.yaw)*c};qe(u,t.rules.ring);let d=!us(e.x,e.z,u.x,u.z,i.x,i.z,s,ce(n.yaw),re(n.yaw));d||(e.x=u.x,e.z=u.z),ae(e,ga.clip,Math.min(ga.end,tl+n.time)),e.trail=1;let p=oe(e,i);if(n.time>=n.dur||d||n.time>=.1&&p<=5.25){r.burst=null,e.trail=0;let f=On(t,e,i);if(f&&Math.abs(ht(e.yaw,ee(e,i)))<=.95)return a.mirrorPursuit=null,st(a.tactics),f;if(d)return a.mirrorPursuit=null,st(a.tactics),a.wait=Math.max(a.wait,e.clock+.32),null}return{pursuing:!0}}if(e.yaw+=ne(ht(e.yaw,l),-14*t.tick,14*t.tick),Math.abs(ht(e.yaw,l))<=.72){let n=On(t,e,i);if(n)return a.mirrorPursuit=null,st(a.tactics),n}if(!r.dashed&&o>5&&Math.abs(ht(e.yaw,l))<=.62){let n=yt(e.x,e.z,l,t.rules.ring),c=Math.min(Tp,n-e.radius,Math.max(2.6,o-3.6));if(c>=2){let u=e.x+ce(l)*c,d=e.z+re(l)*c;if(ze(u,d)<=t.rules.ring-e.radius&&us(e.x,e.z,u,d,i.x,i.z,s,ce(l),re(l))){let p=Math.max(Ip,Dp(c)),f=cs(p);return r.dashed=!0,r.burst={startX:e.x,startZ:e.z,yaw:l,dist:c,dur:p,scale:f>1e-4?Math.min(1,c/f):0,time:0},ae(e,ga.clip,tl),{pursuing:!0}}}}return fi(t,e,l,Math.min(vw*t.tick,Math.max(0,o-1.75))),Xt(e,"run_combat_fast_loop",t.tick),{pursuing:!0}}function Pw(t,e,i,a){let r=e.mind,o=fd(e,i,a),{x:l,z:s}=o,{move:n}=r.panes[a],c={easy:68,hard:54,nightmare:44}[t.rules.tier];r.cast={move:n,pane:a,site:o,delay:c,hits:n.hits,index:0,frames:n.frames.length,next:0,landed:!1,hitsLanded:0,outcome:null,launched:!1},r.nextPane=(a+1)%He,r.fragmentAt=e.clock+{easy:9,hard:7,nightmare:5.6}[t.rules.tier],r.fragment=r.warning={kind:"copy",...o,progress:0,locked:!1,reach:0,halfAngle:0,travel:0,echo:{}},t.emit("morrow",e,l,2.6,s,{cue:"recall",pane:a,site:o}),Wp(e,i,-c)}function Wp(t,e,i){let{cast:a,fragment:r}=t.mind,{move:o,hits:l,next:s,delay:n,frames:c}=a,u=l[0],d=ne((i+n)/(u.frame+n));if(r.locked||(r.yaw=ee(r,e),r.travel=oe(r,e),r.locked=d>=.52),l[s]){let g=l[s-1]?.frame??-n;r.progress=ne((i-g)/(l[s].frame-g));let{reach:x,heavy:w}=l[s],y=x>6?1.12:w?1.98:1.52;r.halfAngle=Fi(y,Math.max(5,r.travel)),r.reach=Math.min(27,r.travel+(x>6?6:2.1))}let p=o.frames[Math.max(0,i)],f=u.reach>6?0:Ce((d-.55)/.45),h=.48+f*Math.max(0,r.travel-1.85);Object.assign(r.echo,p,{x:r.x+h*ce(r.yaw),z:r.z+h*re(r.yaw),yaw:r.yaw,y:p.y+(1-f)*1.58,weapon:o.weapon,secondary:o.secondary,opacity:.96*Ce(d*5)*ne((c-i)/9,.35,1)});let m=1+(i-u.frame)/60,{flourish:v}=hi;m<0?ae(t,et.idle,(n+i)/60,!0):m<v.end?ae(t,v.clip,m):ae(t,et.idle,m-v.end,!0)}function Ji(t,e,i,a){let r=a.site??dt(a.pane);t.emit("morrow",e,r.x,1,r.z,{cue:i,pane:a.pane,site:r})}var Du={fists:3.8,"dual-swords":3.9,"sword-shield":4,"gun-sword":4.1,nodachi:4.35,gunner:4.15,spear:4.3,bow:4.45,scythe:4.5,greatsword:4.55,hammer:4.65,staff:4.7};function Sw(t,e,i,a,r,o){let l=Math.max(Du[i.weapon]??4.2,i.paired?Du[i.secondary]??4.2:0),s=ee(e,t),n={pane:i.pane,x:t.x+.92*ce(s)+1.85*re(s),z:t.z+.92*re(s)-1.85*ce(s)};qe(n,Wt),n.yaw=ee(n,e);let c=Math.max(0,Math.round(r/o)-i.hits[0].frame),u=new Set(i.hits.map(d=>d.frame)).size;return{pane:i.pane,site:n,move:i,delay:c,beats:u,landed:0,index:0,next:0,x:e.x,z:e.z,radius:l,lock:a,at:(c+i.hits[0].frame)*o,broken:!1,until:(c+i.hits.at(-1).frame)*o}}function _w(t,e){if(t.repeats<2||!t.side)return null;let i=t.memory.findLast(a=>At(t,a)&&a.pane!==e.pane);return i?{pane:i.pane,move:i,side:t.side,radius:1.43,lock:e.lock,at:e.at+.45,broken:!1}:null}function Bp(t,e,i){let a=e.mind,r=a.bladePlan;if(!r||a.phase>=2||a.tactics.crossing||e.clock<r.next)return;let o=t.rules.tier==="nightmare",l=Jr(a),s=t.rules.tier==="easy";if(s&&(!l||l.serial<=(r.lastStolen??0)))return;let n=!s&&(r.practice||r.crossed&&r.stolen),c=l&&(s||n||!r.stolen),u=!c||n?Kc(a,i,l?.pane):[];if(!c&&!u.length){r.next=e.clock+1;return}let d=c?u.length?1.25:1.5:1,p=c?Sw(e,i,l,d,u.length?o?3.6:3.85:2.1,t.tick):null,f=o&&p&&u.length?_w(a,p):null;if(f&&u.some(m=>m.pane===f.pane)){let m=Kc(a,i,p.pane,f.pane);m.length?u.splice(0,2,...m):f=null}for(let[m,v]of u.entries())v.lock=1,v.at=(o?[2.15,2.6]:[2.25,2.85])[m],v.broken=!1;let h=p?(p.delay+l.frames.length)*t.tick:u[1].at+.42;if(!(a.splits<a.phase&&e.clock+h+.5>=a.deadline))return{frame:0,time:0,lock:d,lanes:u,theft:p,echo:f,end:h,landed:!1}}function Op(t,e,i){i.time<=1&&hd(i.lanes,e);let{theft:a,echo:r}=i;!a||a.broken||(a.x=e.x,a.z=e.z,r&&i.time<=i.lock&&(r.yaw=ee(e,t),r.x=e.x-r.side*2.7*re(r.yaw),r.z=e.z+r.side*2.7*ce(r.yaw),qe(r,Wt-.25)))}function qp(t,e,i,a){let r=e.mind;if(r.blades=a,r.routePane=-1,oa(e,ee(e,i),t.tick),Op(e,i,a),a.lanes.length&&Ji(t,e,"drawGlass",a.lanes[0]),a.theft){let{site:o,move:l}=a.theft;Ji(t,e,"usurp",a.theft),t.emit("charge",e,o.x,1,o.z,{stolen:!0,weapon:l.weapon,fusion:l.paired,hybrid:l.hybrid,count:l.count,marks:l.marks,technique:l.technique})}a.theft?ae(e,"parry_l",0):Gp(e,a)}var[Js,,Qs]=Sr;function $p(t,e){if(e<Qs.end)return ae(t,Qs.clip,e);ae(t,et.idle,e-Qs.end,!0)}function Gp(t,e){let{time:i,lanes:[a,r]}=e;if(r&&(!r.broken||t.clip==="combo_attack_01_04")&&i>=r.at-.268)return ae(t,"combo_attack_01_04",i-r.at+.268);if(a&&(!a.broken||t.clip==="combo_attack_01_03")&&i>=a.at-.19)return ae(t,"combo_attack_01_03",i-a.at+.19);let o=i-1;if(o<-Js.end)return ae(t,et.idle,i,!0);if(o<0)return ae(t,Js.clip,Js.end+o);$p(t,o)}function Tc(t,e,i){ps(e.mind,i.pane)<0||(i.broken=!0,Ji(t,e,"shatter",i))}function Cw(t,e,i,a){let r=e.mind.blades,o=s=>oe(i,s)<=Math.min(3.6,(a??3)+.75)&&re(ee(i,s)-i.yaw)>.33,l=r.lanes.find(s=>!s.broken&&r.time<s.at&&o(s));l&&Tc(t,e,l)}function Lw(t,e,i){let a=i.lanes.filter(l=>!l.broken);if(i.echo&&!Nl(e,t,a,[i.echo])&&(i.echo=null),!Nl(e,t,a))for(let l of a)l.broken=!0;let r=t.mind.bladePlan,o=i.lanes.some(l=>!l.broken);o&&(r.crossed=!0),i.theft&&(r.stolen=!0,r.lastStolen=i.theft.move.serial),i.theft&&o&&(r.combined=!0)}function ju(t,e,i,a,r,o,l){let s=Mr(t,i,{power:Math.round(o*Qi[t.rules.tier].power),parry:l,clearance:l?1.48:null});s==="hurt"?(a.landed=!0,l&&i.action?.id==="hurt"&&wt(i,r)):s==="parried"?(e.mind.tactics.reversals++,Tc(t,e,r)):(s==="evaded"||s==="cleared")&&Ji(t,e,"evade",r)}function Aw(t,e,i,a){let r=a.theft,{move:o}=r;r.index=a.frame;let l=r.index-r.delay;if(l<0){let p=o.frames[a.frame-1];if(a.frame<=o.hits[0].frame&&p?.events)for(let f of p.events)f.kind==="skillAudio"&&t.emit(f.kind,e,r.site.x,1,r.site.z,{...f,stolen:!0});a.frame===Math.round(r.delay*.28)&&Ji(t,e,"shed",r),a.time<.29?ae(e,"parry_l",a.time):$p(e,a.time-.29);return}let s=o.frames[l];if(!s)return;if(e.weapon=s.weapon,e.secondary=s.weapon===o.weapon?o.secondary:o.weapon,e.y=s.y,e.trail=s.trail,ae(e,s.clip,s.time,s.loop,s.pitch),s.events)for(let p of s.events){let f=p.kind==="split"||p.kind==="dive"?r:e,h={...p,stolen:!0};p.kind==="split"&&(h.angle=Math.atan2(e.z-r.z,e.x-r.x)),t.emit(p.kind,e,f.x,e.y+1,f.z,h)}if(o.hits[r.next]?.frame!==l)return;if(!r.next&&yh(t,i))return nn(t,i),e.mind.tactics.reversals++,Tc(t,e,r),e.y=0,{landed:!1,opening:1.65};for(;o.hits[r.next]?.frame===l;){let p=o.hits[r.next++];t.emit(p.kind,e,r.x,1,r.z,{...p.bolt,weapon:p.weapon,index:p.index,technique:o.technique,fusion:o.paired,hybrid:o.hybrid,stolen:!0})}let n=++r.landed===r.beats;(n||r.impact==null||a.time-r.impact>=.38)&&(r.impact=a.time);let c=Math.round(104*Qi[t.rules.tier].power),u=Math.floor(c*.65/Math.max(1,r.beats-1)),d=n?c-u*(r.beats-1):u;r.landed===1||n?wh(t,i,d):nd(t,i,d),a.landed=!0}function Rw(t,e,i){let a=e.mind,r=a.blades;r.time=++r.frame*t.tick;for(let c of r.lanes)a.panes[c.pane].broken&&(c.broken=!0);r.theft&&a.panes[r.theft.pane].broken&&(r.theft.broken=!0),r.echo&&a.panes[r.echo.pane].broken&&(r.echo.broken=!0),Op(e,i,r),r.theft?.broken&&r.echo&&(r.echo.broken=!0),r.time<=r.lock&&oa(e,ee(e,i),t.tick),r.frame===Math.round(r.lock/t.tick)&&Lw(e,i,r);let{theft:o,echo:l,lanes:s}=r;if(r.frame===Math.round((s.length?1:r.lock)/t.tick)){let c=s.find(u=>!u.broken)??o;c&&!c.broken&&Ji(t,e,"seal",c)}for(let[c,u]of s.entries())if(!(u.broken||r.frame!==Math.round(u.at/t.tick))&&(Ji(t,e,c?"cleave":"shear",u),md(u,i)&&ju(t,e,i,r,u,58,!0),!i.alive))return;if(l&&!l.broken&&r.frame===Math.round(l.at/t.tick)&&(Ji(t,e,"seal",l),oe(i,l)<=l.radius&&ju(t,e,i,r,l,53,!1),!i.alive))return;if(o&&!o.broken){if(r.frame===o.delay+o.move.hits[0].frame-27)for(let u of Object.values(i.decks))u.cooldown.guard=i.clock;let c=Aw(t,e,i,r);if(c)return a.bladePlan.next=e.clock+9,c}else{let c=s.findLast(u=>!u.broken);r.end=Math.min(r.end,c?c.at+.42:r.time),Gp(e,r)}if(r.time<r.end)return;let n=a.bladePlan;return n.next=e.clock+(n.practice?3:n.combined||!Jr(a)?9:2.7),{landed:r.landed,wait:.37,opening:r.landed?0:o?1.65:1.07}}function Tw(t,e){let i=t.mind,a=(e==="easy"||e==="hard")&&i.finalOpener&&i.splits===1&&t.health>t.floor&&t.clock<i.deadline,r=i.splits===2&&t.health<=.1*t.maxHealth;return!i.final&&!i.verdict&&i.phase===2&&(a||r)&&!i.cast&&!i.chain&&!i.landing&&!i.execution&&!i.transit&&!i.split&&!i.blades&&!i.perfect&&!i.fragment&&!i.future&&t.clock>=i.followThrough&&(i.stage==="hunt"||i.stage==="stunned")}function Np(t,e=!1){let i=t.mind;i.final={start:t.clock,fade:0,round:0,beats:[],next:0,guardAt:0,lastGuard:-1,parries:0,missed:0,...e&&{temporary:!0}},i.routePane=-1,e||(i.bladePlan=null),i.tactics.crossing=null,i.tactics.bait=!1,i.wait=Math.max(i.wait,t.clock+.29)}function Ss(t){let e=t.mind;return e.phase===2&&e.finalOpener&&delete e.finalOpener,e.final?.temporary?(e.final=null,!0):!1}function Fw(t,e){let i=e.mind.final;i.temporary||t.rules.tier!=="easy"&&!e.mind.decision&&(i.fade=ne((e.clock-i.start)/2.35))}function _s(t,e=!1){let i=r=>r?.hits?.length&&r.frames?.length&&r.id!=="ult"&&r.outcome!=="blocked"&&(e||t.rehearsal||At(t,r)),a=t.form?.filter(i);return a?.length?a:t.memory.filter(i).slice(-3)}function Cs(t){let e=t.mind.final;e&&(e.beats.length=e.next=0,e.missed=0)}function Iw(t,e,i){let a=e.mind,r=a.tactics,o=a.final,l=t.rules.tier,{opening:s,quick:n,sweep:c,pursuit:u}=i,d=_s(a),p=r.intent==="cutoff"||r.rolls>.55||r.flight>1.35,f=Math.abs(r.drift)>1.7,h=p?u:f?c:r.pressure>1?n:s,m=ap(t,e,s,c,u,n),v=m.frames&&!At(a,m)?h:m,g=r.guards>.55||r.reversals>0||o.parries>0;o.round++,o.next=0,l==="easy"?o.beats=[v]:l==="hard"?o.beats=[p?u:v,f||p?c:n]:(o.beats=d.length?d.slice():[v],o.beats.length===1&&o.beats.push(f?c:n),o.beats.length===2&&o.beats.push(p?u:c),o.round>1&&(p||o.parries)&&(o.beats[0]=h)),o.check=l==="easy"?-1:g?0:o.beats.length-1,o.parries=0}function Yp(t,e,i,a){let r=e.mind,o=r.final,l=oe(i,e),s=(o.beats[o.next]??_s(r)[0])?.hits?.[0].reach??0;if(!ep(t,e,i,l,s>6?Math.min(s,10):0))return;if(!o.beats.length){if(r.decision)return;if(t.rules.tier!=="easy"&&e.clock>=o.guardAt){let c=r.memory.at(-3),u=r.memory.at(-2),d=r.memory.at(-1);if((o.round>0||c&&pi(c,d)&&d.start-c.start<3)&&u&&d.serial!==o.lastGuard&&pi(u,d)&&d.start-u.start<2.1&&i.clock-d.start<2.5&&d.outcome==="hit"&&(r.rehearsal||At(r,d)))return o.lastGuard=d.serial,o.guardAt=e.clock+4,{move:d,kind:"predict"}}Iw(t,e,a)}let n=o.beats[o.next];return{move:n,kind:n.frames?"copy":"strike"}}function Dw(t,e,i,a){let r=e.mind,o=r.final,l=r.decision,s=t.rules.tier,n=o.next,c=Math.max(1,o.beats.length),u={final:!0,beat:n,total:c,late:!1};if(a==="predict"||a==="counter")return{warning:u};let d=o.beats[n-1],p=d?.frames&&i.frames?Ya(i)-Ya(d,d.hits.at(-1)):0,f=p>0?ne((p-31)/60,0,.4):0,h=o.check===n;u.late=h||f>.18;let m=Math.max(n?.33:.48,(s==="easy"?.51:s==="hard"?.37:.29)+(i.frames?.13:0))+Math.max(f,h?.31:0)+(l&&!n?.34:0);return{warning:u,lead:m}}function jw(t,e,i){let a=e.mind,r=a.final;if(i.landed||r.missed++,++r.next>=r.beats.length){let l=r.missed;Cs(e);let s=t.rules.tier==="easy"?.91:.49;return a.wait=e.clock+s+(l?.34:0),r.temporary&&Ss(e),!0}let o=t.rules.tier==="nightmare";return a.wait=e.clock+(o?.105:.19),a.tactics.intent="press",a.tactics.until=a.wait,!1}function al(t,e){let i=t.mind.decision;i.stage=e,i.since=t.clock,i.progress=0}function Ew(t,e){let i=t.mind,a=ee(e,t),r=ce(a),o=re(a),l=e.x*r+e.z*o,s=Math.sqrt(Math.max(0,Wt**2-e.x**2-e.z**2+l**2))-l,n={x:e.x+r*s,z:e.z+o*s};n.yaw=ee(n,{x:0,z:0}),i.decision={exit:n,locked:e.locked,fade:i.final.fade,steps:0,passed:!1,moves:_s(i,!0)},al(t,"leave"),e.target=null,e.locked=!1,t.present=t.solid=!1}function Ww(t,e,i){let a=e.mind,r=a.decision,o=e.clock-r.since;if(r.stage==="leave"){r.progress=ne(o/1.42),a.final.fade=r.fade+(1-r.fade)*Ce(r.progress),wt(e,r.exit,.16),o>.28&&fi(t,e,e.yaw,1.6*t.tick),ae(e,"walk_combat_loop_f_0",Math.max(0,o-.28),!0),e.y=-2.26*Ce((o-.43)/.99),r.progress>=1&&(e.opacity=0,r.origin={x:i.x,z:i.z},al(e,"still"));return}if(r.stage==="still"){if(oe(i,r.origin)>.9&&(r.moved=!0),r.progress=ne(o/2.28),r.steps<2&&o>=.49+r.steps*.51&&t.emit("morrow",e,i.x,0,i.z,{cue:"behind",step:r.steps++}),o<(r.moved?1.43:2.28))return;let l=ee(i,r.exit);e.x=i.x-3.1*ce(l),e.z=i.z-3.1*re(l),qe(e,Wt),e.opacity=1,al(e,"return");return}if(r.progress=ne(o/1.35),a.final.fade=1-Ce(r.progress),e.y=-2.26*a.final.fade,wt(e,i),Xt(e,t.content.weapons.get(e.weapon).idle,t.tick),!(r.progress<1))return e.present=e.solid=!0,i.target=e.id,i.locked=r.locked,r.moves.length||(r.moves=_s(a,!0)),!0}function qn(t,e){let i=e.mind,a=i.decision;if(!a.moves.length)return $n(t,e);al(e,"challenge"),a.caught=!1,i.final.beats=a.moves.slice(),i.final.next=0,i.final.check=a.moves.length-1,i.wait=e.clock+.74,i.tactics.intent="press",i.tactics.until=i.wait}function $n(t,e){let i=e.mind;Cs(e),al(e,"opening"),e.stun=e.y=e.trail=0,i.openUntil=e.clock+3.2,t.emit("morrow",e,e.x,0,e.z,{cue:"opening"})}var Xi=6,$o=[.7,.35,0],Up=new WeakSet,Ai=1;function Hp(t,e){return t.rules.tier==="nightmare"&&!e.mind.verdict&&!e.mind.spar&&!e.mind.focus}function Bw(t){if(!t.unit("p1").alive)return"战败";let e=t.unit("morrow");return e.health<=Ai&&(!Hp(t,e)||e.mind.decision?.passed)?"胜利":e.mind.focus&&t.state.frame>=Math.round(60/t.tick)?"Timeout":null}var Fc=[null,.54,.18],La=(t,e,i,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:i,move:a}),Ri=(t,e)=>Xt(e,et.idle,t.tick);function Ea(t,e){t.weapon=e?.weapon??et.id,t.secondary=e?.secondary??null}function Me(t,e){let i=t.mind,a=i.stage;if(i.tactics.crossing&&(i.tactics.crossing=null),a==="split"||a==="future"||a==="perfect"||a==="blades"||a==="execution"||a==="turn"){let r=i.tactics;if(r.sample){let o=Math.max(0,(t.ticks-r.sample.tick)/60);r.pressure=Math.max(0,r.pressure-o*.47),r.guards=Math.max(0,r.guards-o*.15),r.rolls=Math.max(0,r.rolls-o*.16)}r.sample=null}i.execution&&(t.radius=i.execution.radius,t.solid=t.present=!0,i.execution=null),i.transit=i.fragment=i.blades=i.perfect=i.mirrorPursuit=null,t.opacity=1,e!=="footwork"&&e!=="ward"&&(i.duelist.active=null),e!=="hunt"&&(i.duelist.close=!1),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="transit"&&at(t,e),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="mindgame"&&Qe(t,e),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="arena"&&vi(t,e,e==="end"||e==="turn"||e==="split"||e==="future"||e==="perfect"),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="ward"&&e!=="adapt"&&Ia(t,e),e!=="hunt"&&e!=="cast"&&e!=="airPursuit"&&Qt(t,e,{groundImmediate:e!=="stunned"&&e!=="turn"}),i.stage=e,i.since=t.clock,i.warning=null,i.cast=null,i.expected=null}function Mi(t,e,i){if(!e.alive||!e.present||t.result||e.mind.decision||e.mind.blades||e.mind.execution?.reversed||e.mind.stage==="record")return;let a=t.unit("p1");e.mind.execution&&a.held&&(a.held=!1,a.opacity=1,a.y=0);let r=e.mind,o=r.final?.temporary&&(r.stage==="predict"||r.final.next>0||r.stage==="cast"&&r.cast&&r.cast.index>r.cast.delay);K5(t,e),Qt(e,"interrupted",{cooldown:_p(t.rules.tier)}),Pa(e,a),Ea(e),Me(e,"stunned"),e.mind.followThrough=0,e.mind.landing=null,st(e.mind.tactics),e.mind.chain=null,at(e,"interrupted",1.2),Qe(e,"interrupted"),vi(e,"interrupted"),o?Ss(e):Cs(e),e.trail=0,bh(e,i),ae(e,"hit_combat_f",0)}function Zp(t,e,i,a){Me(e,"hunt"),e.solid=e.present=!0,i.target=e.id,i.locked=!0,e.mind.awake=1,Ty(e,i,a),e.mind.bladePlan&&(e.mind.bladePlan.next+=e.clock),wt(e,i),La(t,e,"duel")}function io(t,e,i){let a=oe(t,e);if(a>=i)return;let r=a<.001?e.yaw:ee(e,t),o=ce(r),l=re(r),s=Math.hypot(e.x,e.z);if(s+i>Wt){let n=e.x/s,c=e.z/s,u=(Wt*Wt-s*s-i*i)/(2*s*i);if(n*o+c*l>u){let d=ne(u,-1,1),p=Math.sqrt(Math.max(0,1-d*d))*(o*c-l*n<0?-1:1);o=n*d+c*p,l=c*d-n*p}}t.x=e.x+o*i,t.z=e.z+l*i}function Ow(t,e,i,a){let r=e.mind;if(r.stage==="mirror"){let s=Math.hypot(i.x-r.lastX,i.z-r.lastZ)>.002;r.lastX=i.x,r.lastZ=i.z,r.still=s?0:r.still+t.tick,e.x=i.x+1.95,e.z=-i.z,qe(e,Wt),e.yaw=mt-i.yaw,e.y=i.y,Ea(e,i),e.trail=i.trail,ae(e,i.clip,i.time,i.loop,i.pitch);let n=ms(i.action);if(n&&!r.recording?.serial&&a<5||i.y>.05||!n&&i.z>1.65&&a<5&&(r.still<.6||a<1.45))return;Me(e,"step"),r.early=n,r.stepYaw=ee(e,i);return}if(io(e,i,1.65),wt(e,i,.15),e.y=Math.max(0,e.y-t.tick*9),r.stage==="step"){let s=Ce(a/.39)-Ce((a-t.tick)/.39);fi(t,e,r.stepYaw,.48*s),Ri(t,e),a>=.36&&(La(t,e,"step"),Me(e,"awaken"));return}let o=r.early?.08:.46,l=a-o;if(l<0)return Ri(t,e);r.awake||La(t,e,"awaken"),r.awake=Ce((l+t.tick)/.86),ae(e,"parry_l",Math.min(.34,l)),l>=.83&&Zp(t,e,i)}function Gn(t,e,i){let a=e.mind;Pa(e,i),Me(e,"turn"),a.chain=a.roll=a.sight=null,at(e,"phaseTurn"),Qe(e,"phaseTurn"),vi(e,"phaseTurn",!0),Ia(e,"phaseTurn"),Qt(e,"phaseTurn",{groundImmediate:!0}),a.read=a.serial,a.targetPhase++,a.targetPhase===2?(a.repeats=Math.min(a.repeats,1),a.habit=0,Kd(a),a.form=a.phrase):a.book&&(a.book.recent.length=a.book.steps.length=0),a.routePane=-1,a.recording=a.flying=null,e.solid=e.present=!1,e.stun=e.y=e.trail=0,wt(e,i),La(t,e,"transition"),a.targetPhase===2&&jh(t,e,i)}function qw(t,e,i,a){let r=e.mind,o=r.targetPhase===2;if(r.aerial){let s=r.aerial,n=Nh(t,e,i);if(t.result||(s.frame>=s.surface&&io(e,i,2.35),!n))return;let c=s.reversed&&!s.missed;Eu(t,e,i,c?1.65:.32),c&&(e.mind.openUntil=e.clock+1.65);return}let l=ne(a/(o?4.7:3.5));if(r.phase=r.targetPhase-1+l,io(e,i,Math.min(2.35,Math.max(1.35,oe(e,i)+t.tick*3.4))),wt(e,i,.16),a<.62)ae(e,"parry_l",Math.min(.38,a));else{let{dismiss:s,flourish:n}=hi,c=a-.62;c<s.end?ae(e,s.clip,c):c<s.end+n.end?ae(e,n.clip,c-s.end):Ri(t,e)}if(o&&l>=.39&&!r.moved){r.moved=!0;let s=ee(i,e);e.x=i.x+4.8*ce(s+.48),e.z=i.z+4.8*re(s+.48),qe(e,Wt-.2),io(e,i,3.8)}l>=1&&Eu(t,e,i,.32)}function Eu(t,e,i,a){let r=e.mind,o=r.targetPhase===2;e.floor=(o&&r.phrase?.length?Xd:Fc[r.targetPhase])*e.maxHealth,r.deadline=e.clock+(o?10:13),e.solid=e.present=!0,Me(e,"hunt"),r.wait=e.clock+a,o?(r.fragmentAt=r.wait,Up.has(t)&&(r.finalOpener=!0)):r.bladePlan&&(r.bladePlan.next=r.wait),qt(e),r.resumed=i.clock,i.target=e.id,i.locked=r.locked}var Br={id:"attack",native:"opening",clip:"combo_attack_01_01",at:.384,length:.62,reach:3.15},Pi={id:"attack",native:"quick",clip:"combo_attack_01_02",at:.274,length:.52,reach:3.08},ri={id:"attack",native:"pursuit",clip:"combo_attack_01_03",at:.19,length:.49,reach:3.68},Ni={id:"attack",native:"sweep",clip:"combo_attack_01_04",at:.268,length:.64,reach:3.48},Ic={id:"counter",native:"riposte",clip:"parry_counter_r",at:.2,length:.63,reach:3.6},ma={opening:Br,quick:Pi,pursuit:ri,sweep:Ni,riposte:Ic},Dc=t=>!t.frames&&(t.native==="sweep"||t.clip===Ni.clip&&t.halfAngle==null&&t.id!=="trapFinish"),Nn=t=>!t.frames&&(t.native==="pursuit"||t.clip===ri.clip),Wu=t=>!t.frames&&(t.native==="quick"||t.clip===Pi.clip);function Xp(t,e,i){let a=e.frames&&i.reach<=Xi&&!i.bolt?Math.min(2.6,i.travel??e.forwardTravel??0)*.85:0,r=t.kind==="predict"?Math.max(2.95,i.reach):i.reach<=Xi?Math.min(Xi,i.reach+a):i.reach;t.reach=r,t.halfAngle=e.airPursuit?e.halfAngle:r>Xi?Fi(1.45,r):e.halfAngle??(Dc(e)?1.87:e.id==="sweep"?1.65:Nn(e)?.82:.96)}function it(t,e,i,a,r,o){let l=e.mind,s=Nn(a),n=!!a.fullLunge,c=l.tactics,u=!l.spar&&!c.bait&&Wu(a)&&(Math.abs(c.drift)>1.85||Math.abs(c.orbit)>1.15),d=s&&c.intent==="cutoff",p=d?c.side*.65:s&&c.crossing?.bias;Me(e,r==="predict"?"predict":"cast");let{tick:f}=t,h=a.hits??[{frame:Math.round(a.at/f),reach:a.reach,heavy:!!a.heavy}],m=s||Dc(a)||n||u,v=!!(a.airborne||a.air),g=l.final&&Dw(t,e,a,r),x=g?.lead??a.responseLead??(r==="predict"?1.14:r==="counter"?.48:r==="copy"?.84:m&&!u?.62:c.bait?.39:l.phase===2?.43:.63),w=Math.round(x/f),y=a.frames?.length??Math.ceil(a.length/f),k=!v&&!a.launches&&!a.habitRead&&!a.habitBias&&!d&&!n&&!a.mirrorExit&&(l.combo?.active?.beats>=2&&(a.comboRole||a.lunge||Nn(a))||!!a.adapt&&!!l.adapt?.active?.adjusted),b=v?-9:a.launches||Wu(a)?-11:n?-13:a.mirrorExit?-11:m&&!p||k?-5:-15,M=r==="copy"&&h[0].reach>Xi,P=a.forwardTravel>1?Math.min(3.4,1.86+a.forwardTravel*.55):1.86,z=M?Math.min(8.5,h[0].reach*.85):n?c.flight>1.35||(c.retreatReads??0)>0?2.35:3.05:m&&!u?1.86:c.intent==="withdraw"?2.45:c.bait?1.75:r==="copy"?P:2.07;if(l.cast={move:a,pane:a.pane??-1,delay:w,hits:h,frames:y,index:0,next:0,plant:b,intercept:m,range:z,landed:!1,hitsLanded:0,outcome:null,launched:!1,pivot:k},u&&(l.cast.orbitScale=.65),o?.leadAim!=null&&(l.cast.leadAim=o.leadAim),o?.decision)l.cast.choice=Vo(e,o.decision);else{let S=r==="predict",L=S?null:Ms(a),C=S?"predict":o?.source??(a.adapt?"adapt":a.arena?"arena":a.mindgame?"mindgame":l.combo?.active?"combo":l.final?"final":r==="counter"?"counter":"forced"),A=S?"predict":a.frames?"copy":a.native??L??a.id,R=S?"predict":o?.role??(n?"lunge":a.frames?"mirror":r==="counter"?"counter":C==="combo"||C==="mindgame"||C==="arena"||C==="adapt"?C:L==="sweep"?"sweep":L==="pursuit"?"cutoff":L==="quick"?"pressure":"opener"),_=S?"predictRead":o?.reason??(typeof a.adapt=="string"?a.adapt:typeof a.arena=="string"?a.arena:typeof a.mindgame=="string"?a.mindgame:l.combo?.active?l.combo.stage??"combo":C),D=c.recentNative??[],T=D.at(-1)??null,I=T?D.length>=2&&D[0]===D[1]?2:1:0;l.cast.choice=Vo(e,{tick:e.ticks+(o?.tickOffset??0),exchange:c.exchange,source:C,chosen:A,attackKey:L,role:R,reason:_,seeded:!1,streak:{previousKey:T,runLength:I,capped:!1},context:{gap:gt(oe(e,i)),flight:gt(c.flight),drift:gt(c.drift),orbit:gt(c.orbit),pressure:gt(c.pressure),whiffs:c.whiffs,retreatReads:c.retreatReads??0,escapes:c.escapes.length,charges:l.duelist.charges,intent:c.intent,rimClear:gt(yt(e.x,e.z,ee(e,i),t.rules.ring))},eligibleCount:1,eligibleNativeCount:S||a.frames?0:1,alternatives:[],candidates:[{id:A,attackKey:L,role:R,native:!S&&!a.frames,eligible:!0,rejectReason:null,score:1}]})}Ry(e,a,r),p&&(l.cast.bias=p),d&&(l.cast.flank=!0,c.escapes.length=0),l.warning={x:e.x,z:e.z,yaw:e.yaw,progress:0,locked:!1,kind:r},g&&Object.assign(l.warning,g.warning),Xp(l.warning,a,h[0]),r==="predict"?(g||(l.cast.site=fd(e,i,l.cast.pane)),l.cast.triggerStart=(l.recording?.serial?l.recording.start:l.memory.at(-1)?.start)??-1,l.cast.windowStart=e.clock,l.expected=a.id,l.read=l.serial,l.cooldown=e.clock+5,st(c)):(c.exchange++,a.responseLead&&(l.duelist.answered=c.exchange),a.serial&&(c.lastMove=a.serial),a.pane>=0&&l.phase<2&&l.targetPhase<2&&e.clock>=l.routeAt&&!l.combo?.active&&(l.routePane=a.pane)),La(t,e,r==="predict"?"predict":"warn",a.id)}function Yn(t,e){let i=e.x-t.x,a=e.z-t.z,r=Math.hypot(i,a);return r<=t.reach&&i*ce(t.yaw)+a*re(t.yaw)>=r*re(t.halfAngle)}function Kp(t,e){t.rules.tier==="hard"&&e.mind.cast.move?.frames&&(e.mind.brokenRead=e.mind.cast.move);let i=e.mind.final?-1:ps(e.mind,e.mind.cast.pane);t.emit("morrow",e,e.x,0,e.z,{cue:"shatter",pane:i,site:e.mind.cast.site}),Mi(t,e,1.65)}function $w(t,e,i,a){let r=e.mind,o=r.warning;o.locked=!0,r.recording&&r.recording.start===r.cast.triggerStart&&a<1.25&&(r.cast.windowStart=e.clock);let l=e.clock-(r.cast.windowStart??r.since);o.progress=ne(l/1.14);let[s]=Sr;ae(e,s.clip,Math.min(s.end,a));let n=r.recording&&r.recording.serial>r.read&&r.recording.start>(r.cast.triggerStart??-1)&&!pi(r.cast.move,r.recording);(l>=1.14||n)&&Kp(t,e)}function Vp(t,e,i){let a=e.mind,r=a.cast,{move:o,delay:l,hits:s,frames:n}=r,c=a.warning,u=r.index++-l,d=s[r.next];if(a.fragment)Wp(e,i,u);else if(d){if(!c.locked){if(Wy(t,e,i,r,u),c.x=e.x,c.z=e.z,c.yaw=e.yaw,c.locked=u>=r.plant,c.locked&&o.fullLunge&&r.drive==null){let k=yt(c.x,c.z,c.yaw,t.rules.ring);r.drive=Math.min(cp,k),r.driven=0,c.reach=Math.min(o.reach,r.drive+1.78)}if(c.locked&&o.airPursuit&&r.drive==null&&dw(t,e,i,r,c),c.locked&&!r.adaptOrigin&&(r.adaptOrigin={x:i.x,z:i.z,y:i.y,yaw:c.yaw,inThreat:Yn(c,i),gap:oe(e,i)}),c.locked&&a.arena.active&&!R5(t,e,i,c,d.frame-u))return Me(e,"hunt"),st(a.tactics),Ri(t,e)}e.yaw=c.yaw;let y=s[r.next-1]?.frame??-l;c.progress=ne((u-y)/Math.max(1,d.frame-y))}if(u<0){if(a.fragment)return;if(a.combo?.active&&r.pane>=0&&a.panes[r.pane]?.broken){Me(e,"hunt"),at(e,"lostPane",1.2),a.wait=e.clock+.36;return}if(a.adapt?.active&&r.pane>=0&&a.panes[r.pane]?.broken){_u(t,e,r),Me(e,"hunt");return}if(o.airPursuit&&e.health<=e.floor){Qt(e,"threshold",{scheduleLanding:!0}),Me(e,"hunt");return}if(o.windup)return ae(e,o.windup,(r.index+o.offset)*t.tick);if(o.lunge&&(c.locked||!o.fullLunge))return ae(e,"parry_l",r.index*t.tick);if(Au(t,e,i,r,c,u)||yu(t,e,i,r,c,u))return;if(a.final&&c.locked&&o.frames){Ea(e,o);let k=o.frames[0];ae(e,k.clip,k.time,k.loop,k.pitch);return}o.frames&&!a.final&&r.index===Math.round(l*.27)&&La(t,e,"shed"),o.frames&&!a.final&&r.index===Math.round(l*.77)&&La(t,e,"forge");let y=o.frames?.[0]?.y??0;if(y>.08&&!o.launches&&!o.airborne){r.startY==null&&(r.startY=e.y);let k=Math.min(l,12);u>=-k&&(e.y=De(r.startY,y,Ce((u+k)/Math.max(1,k))))}if(c.locked||Math.hypot(a.tactics.vxStep,a.tactics.vzStep)<.2){let k=Dc(o)||o.clip===Ni.clip;if(o.frames&&!k&&!r.intercept)return Ri(t,e);r.readyAt??=r.index;let b=(r.index-r.readyAt)*t.tick,M=(-u-1)*t.tick,P=k?.045:.12;r.intercept&&M<=P?ae(e,k?"combo_attack_01_03":"skill_04",P-M):ae(e,"parry_l",b)}return}u===0&&La(t,e,"swing",o.id),o.lunge&&d&&i4(t,e,i,r,c,u);let p=o.frames?.[u];if(p&&!a.fragment){if(Ea(e,o),ae(e,p.clip,p.time,p.loop,p.pitch),e.y=p.y,e.trail=p.trail,u>0&&!o.lunge&&(s[0]?.reach??0)<=Xi&&!s[0]?.bolt){let y=o.frames[u-1],k=o.frames[0].yaw??0,b=p.x-y.x,M=p.z-y.z,P=ne(b*ce(k)+M*re(k),-.22,.34),z=ne(b*re(k)-M*ce(k),-.18,.18);if(Math.abs(P)>1e-4||Math.abs(z)>1e-4){let S=c?.yaw??e.yaw,L=e.x+P*ce(S)+z*re(S),C=e.z+P*re(S)-z*ce(S),A=e.radius+i.radius+.05,R=L-i.x,_=C-i.z,D=Math.hypot(R,_);if(D<A&&D<oe(e,i)){let T=D>.001?Fi(R,_):ee(i,e);L=i.x+ce(T)*A,C=i.z+re(T)*A}e.x=L,e.z=C,qe(e,t.rules.ring)}}}else!p&&!Au(t,e,i,r,c,u)&&!yu(t,e,i,r,c,u)&&(ae(e,o.clip,u*t.tick),e.trail=Math.abs(u*t.tick-o.at)<.15?1:0);if(d&&u===d.frame){if(r.next++,r.next===s.length&&(a.warning=null),o.slam&&La(t,e,"slam",o.id),a.fragment){let y=a.fragment.travel;t.emit("morrow",e,c.x+y*ce(c.yaw),0,c.z+y*re(c.yaw),{cue:"release",pane:r.pane,site:r.site})}else if(d.bolt){let y=Math.min(d.reach,oe(e,i));t.emit("bolt",e,c.x+y*ce(c.yaw),1.35,c.z+y*re(c.yaw),{...d.bolt,weapon:o.weapon})}if(!(o.airPursuit==="dash"&&!nw(e,i))&&Yn(c,i)){let y=o.power??(c.kind==="counter"?73:d.heavy?54:43),k=u5(e,r,d,y),b=Math.round(k*Qi[t.rules.tier].power),M=i.action?.id==="guard"?i.clock-i.action.start:1/0,P=Mr(t,i,{source:e,power:b,parry:!0,clearance:o.airborne||o.air?null:1.48,knockback:o.knockback,launch:o.launch});if(P==="hurt"&&(r.landed=!0,r.hitsLanded++,r.outcome="hit",a.combo?.active&&a.combo.active.hitsLanded++,o.launches&&i.alive&&(r.launched=!0),a.decision&&(a.decision.caught=!0),a.fragment&&i.action?.id==="hurt"&&wt(i,a.fragment)),P==="parried"&&(r.outcome="parried",m4(t,e,i,M),Xs(t,e,i,r,d),a.tactics.reversals++,a.final&&a.final.parries++,a.decision))return Me(e,"hunt"),$n(t,e);if((P==="evaded"||P==="cleared")&&(r.landed||(r.outcome="evaded"),La(t,e,"evade")),P==="immune"&&!r.landed&&!r.outcome&&(r.outcome="immune"),Xs(t,e,i,r,d),t.result||a.cast!==r)return}else!r.landed&&!r.outcome&&(r.outcome="whiff",Xs(t,e,i,r,d));a.warning&&!a.fragment&&Xp(c,o,s[r.next])}let f=!r.move.mirrorExit&&(v5(t,e,i,r,u,ma)??V5(t,e,i,r,u)??pw(t,e,i,r,u));if(f){if(f.kind==="footwork")return Me(e,"footwork");if(f.kind==="airPursuit")return Me(e,"airPursuit");if(f.kind==="cast")return it(t,e,i,f.move,f.warnKind,f.options??(f.leadAim!=null?{leadAim:f.leadAim}:null))}if(u+1<n)return;let h=!!a.fragment;if(Me(e,"hunt"),Dy(t,e,r,h),r.move.mirrorExit&&!r.landed&&r.outcome!=="parried"&&(a.wait=Math.max(a.wait,e.clock+.45),a.openUntil=Math.max(a.openUntil??0,e.clock+.36)),a.final&&jw(t,e,r)&&a.decision)if(a.decision.caught)qn(t,e);else return $n(t,e);if(h)return;let m=!!a.combo?.active,v=!!a.arena?.active,g=!!a.adapt?.active,x=!!a.airPursuit?.active;if(v&&T5(t,e,r),g&&_u(t,e,r),x){let y=fw(t,e,i,r);if(y?.stage)return Me(e,y.stage);if(y?.move)return it(t,e,i,y.move,y.kind,y.options)}let w=g5(t,e,i,r);if(w?.transit){if(Me(e,"transit"),Ep(e,i,w.transit.entry,w.transit.exit,t))return;Me(e,"hunt"),at(e,"transitFailed",1.2)}else if(w?.move)return it(t,e,i,w.move,w.kind,w.leadAim!=null?{leadAim:w.leadAim}:null);if(!m&&!v&&!g&&!x&&e.y<=.01){let y=!a.chain&&e.y<=.01&&b4(t,e,i,r,ma);if(y?.stage)return Me(e,y.stage);if(y?.move)return it(t,e,i,y.move,y.kind)}if(e.y>.01){let y=ne(Math.sqrt(e.y/14),.13,.44);a.landing={y:e.y,length:y,since:e.clock},a.wait=Math.max(a.wait,e.clock+y+.16)}else n-s.at(-1).frame<6&&(a.followThrough=e.clock+.16)}function Gw(t,e,i,a){let r=e.mind,o=r.tactics;if(oa(e,ee(e,i),t.tick),a<.27?ae(e,"combo_attack_01_02",Math.min(.14,a)):ae(e,"parry_l",Math.min(.23,a-.27)),a<.49)return;Me(e,"hunt");let l=Math.max(o.lastGuard,o.lastRoll)>=r.feintAt;o.intent=l?"press":"circle",o.until=r.wait=e.clock+(l?.06:.24)}function Nw(t,e,i){let a=e.mind,r=t4(t,e,i);if(r){if(Me(e,"hunt"),a.wait=e.clock+(r.rest??0),r.combo){let o=m5(t,e,i,r.combo,r.blocked,ma);return qt(e,r.blocked?"withdraw":"press"),o?.move?it(t,e,i,o.move,o.kind,o.leadAim!=null?{leadAim:o.leadAim}:null):void 0}if(r.mindgame){let o=w4(t,e,i,r.mindgame,r.blocked,ma);return qt(e,r.blocked?"withdraw":"press"),o?.stage?Me(e,o.stage):o?.move?it(t,e,i,o.move,o.kind):void 0}if(r.arena){let o=A5(t,e,i,r.blocked,ma);return qt(e,r.blocked?"withdraw":"press"),o?.stage?Me(e,o.stage):o?.move?it(t,e,i,o.move,o.kind):void 0}if(r.adapt){let o=X5(t,e,i,r,ma);return qt(e,r.blocked||r.ward&&!r.met?"withdraw":"press"),o?.stage?Me(e,o.stage):o?.move?it(t,e,i,o.move,o.kind,o.leadAim!=null?{leadAim:o.leadAim}:null):void 0}if(qt(e,r.pursue?"pursue":r.rest>.2?"withdraw":"press",!!r.keepRead,r.carrySpeed??0),r.counter)return it(t,e,i,{...Ic,...r.counter,responseLead:.32},"counter",{source:"counter",reason:"wardRiposte"});if(r.attack){let o=r.attack==="quick"?{...Pi,responseLead:.33}:r.attack==="pursuitCut"?up:Ra(e,i)&&oe(e,i)<=ri.reach?{...ri,responseLead:.3}:Ue,l=r.attack==="pursuitCut"?{source:"closeCarry",reason:"stepCarryLunge"}:{source:"defenseReply",reason:r.attack==="quick"?"stepQuickReply":"stepCloseCut"};it(t,e,i,o,"strike",l)}}}function Yw(t,e,i,a){let r=e.mind,o=r.tactics;if((r.practiceExecution||r.bladePlan?.practice)&&e.clock<r.wait)return Ri(t,e);if(r.final){let C=Yp(t,e,i,{opening:Br,sweep:Ni,pursuit:ri,quick:Pi});C&&it(t,e,i,C.move,C.kind);return}let l=!r.spar&&(r.focus||e.health>e.maxHealth*.1),s=!r.focus&&l&&e.clock>=r.cooldown&&!r.chain&&!r.combo?.active&&!r.mindgame?.active&&!r.arena?.active&&!r.adapt?.active&&!r.airPursuit?.active&&wy(r,i.clock);if(l&&e.clock>=r.wait&&!r.chain&&!r.combo?.active&&!r.mindgame?.active&&!r.arena?.active&&!r.adapt?.active&&!r.airPursuit?.active&&!r.rehearsal){let C=!r.focus&&!r.bladePlan?.pending&&Bp(t,e,i);if(C)return Me(e,"blades"),st(o),qp(t,e,i,C);if(!r.focus&&r.phase===2&&l&&e.clock>=r.fragmentAt){let R=Fh(r);if(R>=0){if(Me(e,"cast"),st(o),wt(e,i),Pw(t,e,i,R),r.cast?.move){let _=Ms(r.cast.move),D=o.recentNative??[],T=D.at(-1)??null,I=T?D.length>=2&&D[0]===D[1]?2:1:0;r.cast.choice=Vo(e,{tick:e.ticks,exchange:o.exchange,source:"fragment",chosen:"copy",attackKey:_,role:"mirror",reason:"fragmentProjection",seeded:!1,streak:{previousKey:T,runLength:I,capped:!1},context:{gap:gt(oe(e,i)),flight:gt(o.flight),drift:gt(o.drift),orbit:gt(o.orbit),pressure:gt(o.pressure),whiffs:o.whiffs,retreatReads:o.retreatReads??0,escapes:o.escapes.length,charges:r.duelist.charges,intent:o.intent,rimClear:gt(yt(e.x,e.z,ee(e,i),t.rules.ring))},eligibleCount:1,eligibleNativeCount:0,alternatives:[],candidates:[{id:"copy",attackKey:_,role:"mirror",native:!1,eligible:!0,rejectReason:null,score:1}]})}return}}let A=!r.focus&&!s&&Di(t,e,i);if(A)return Me(e,"execution"),By(t,e,A);if(r.routePane>=0&&!s&&!r.mirrorPursuit){if(Me(e,"transit"),Ep(e,i,-1,-1,t)){r.routeAt=e.clock+{easy:16,hard:13,nightmare:10}[t.rules.tier];return}Me(e,"hunt")}}let n=oe(e,i),c=!!s&&e.clock>=r.wait&&!(r.recording&&!r.recording.serial)&&n<=(s.hits?.[0]?.reach>Xi?Math.min(8.5,s.hits[0].reach*.85):3.2);if(!s&&!r.mirrorPursuit){let C=y4(t,e,i,a);if(C)return Me(e,C);let A=cw(t,e,i,a);if(A?.stage)return Me(e,A.stage)}if(!c){let C=e4(t,e,i,a,{defendOnly:!!s||!!r.mirrorPursuit});if(C)return r.chain=null,r.mirrorPursuit=null,at(e,"defend"),Qe(e,"defend"),vi(e,"defend"),Ia(e,"defend"),Qt(e,"defend",{groundImmediate:!0}),Me(e,C)}let u=y5(t,e,i);if(u)return u.stage==="footwork"?Me(e,"footwork"):u.move?it(t,e,i,u.move,u.kind):void 0;let d=Mw(t,e,i);if(d)return d.move?it(t,e,i,d.move,d.kind,d.options):void 0;if(!s&&r.mindgame?.respectPending){let C=ou(t,e,i,a,ma);if(C){if(C.stage)return Me(e,C.stage);if(C.move)return it(t,e,i,C.move,C.kind)}}let p=r.memory.findLast(C=>At(r,C)),f=r.chain??(p?.serial!==o.lastMove?p:null),h=f?.hits?.[0]?.reach,m=jy(t,e,i,n),v=!m&&!r.spar&&n>4.05&&h>Xi&&n<=h;if(!s&&!r.chain&&!v&&n<=3.55&&e.clock>=r.wait){let C=ap(t,e,Br,Ni,ri,Pi),A=Su(t,e,i,C,ma);if(A){if(A.stage)return Me(e,A.stage);if(A.move)return it(t,e,i,A.move,A.kind,A.leadAim!=null?{leadAim:A.leadAim}:null)}}if(!s){let C=ou(t,e,i,a,ma);if(C){if(C.stage)return Me(e,C.stage);if(C.move)return it(t,e,i,C.move,C.kind)}let A=C5(t,e,i,a);if(A){if(A.stage)return Me(e,A.stage);if(A.move)return it(t,e,i,A.move,A.kind)}}if(!s&&!Dn(t,e,i)){let C=h5(t,e,i,ma);if(C){if(C.stage==="footwork")return Me(e,"footwork");if(C.move)return it(t,e,i,C.move,C.kind)}}if(!ep(t,e,i,n,v?h:0,a)||!r.memory.length&&r.recording?.hits.length||s&&r.recording&&!r.recording.serial)return;if(s)return it(t,e,i,s,"predict");let g=r.chain?null:tp(t,e,i,{opening:Br,sweep:Ni,pursuit:ri,quick:Pi,pursuitCut:up,shot:v,reply:f}),x=r.chain??(v?f:g.move),w=o.recentNative??[],y=!r.spar&&w.length>=2&&w[0]===w[1]?[Pi,Ni,ri,Br].filter(C=>C.native!==w[0]):[Pi,Ni,ri,Br],k=y[vo(t.state.seed,o.exchange,"fallback",y.length)],b=r.panes.find(C=>C.move&&!C.broken&&At(r,C.move))?.move??null,M=r.spar&&x.frames?n>2.65?ri:Pi:At(r,x)?x:b&&o.exchange%2===0?b:k;if(!r.chain&&!v){let C=Su(t,e,i,M,ma);if(C){if(C.stage)return Me(e,C.stage);if(C.move)return it(t,e,i,C.move,C.kind,C.leadAim!=null?{leadAim:C.leadAim}:null)}}if(r.spar&&!r.chain&&!v&&!o.bait&&o.intent==="pursue"&&(m||!M.frames)&&n>2.85&&n<=4.05&&Math.abs(o.drift)<1.9&&o.flight<1.3)return it(t,e,i,Ue,"strike",{source:"spar",reason:"sparCloseCut"});if(Dn(t,e,i)){g?.decision&&Vo(e,{...g.decision,source:"feint",chosen:"feint",attackKey:null,role:"delay",reason:o.guards>.36||o.rolls>.38||o.reversals>=2?"feintHabit":"feintTempo"}),Me(e,"feint"),st(o),o.feinted=o.exchange,o.bait=!0,r.feintAt=e.clock,La(t,e,"feint");return}let P=r.chain;r.chain=null;let z=M;if(l&&!P&&r.phase===2&&r.memory.length>1&&o.exchange%2===1){let C=A=>At(r,A)&&A.pane!==z.pane;r.chain=r.memory.findLast(A=>C(A)&&A.outcome==="hit")??r.memory.findLast(C)}let S=g&&z===g.move?g.decision:null,L=S?{decision:S}:P&&z===P?{source:"chain",reason:"phaseChainCopy"}:v&&z===f?{source:"rangedReply",reason:"rangedCopyReply"}:r.spar&&x?.frames?{source:"spar",reason:"sparNativeOverride"}:z===b?{source:"fallback",reason:"brokenPaneSwap"}:{source:"fallback",reason:"brokenPaneFallback"};it(t,e,i,z,z.frames?"copy":"strike",L)}function Bu(t,e,i){let a=e.mind;Ss(e),Me(e,"perfect"),st(a.tactics),a.followThrough=0,Hv(t,e,i)}function Uw(t,e,i){let a=e.mind;Me(e,"hunt"),io(e,i,1.65),wt(e,i),a.resumed=i.clock,a.openUntil=a.wait=e.clock+_l,a.deadline=Math.max(a.deadline,a.wait+.9),a.fragmentAt=a.wait+1.2,e.floor=a.splits<2?Fc[2]*e.maxHealth:Ai,qt(e,"withdraw")}function Un(t){let e=t.mind,i=(t.clock-e.landing.since)/e.landing.length;t.y=e.landing.y*(1-ne(i)**2),ae(t,i>.72?"attack_air_to_floor_02_end":"attack_air_to_floor_02_loop",i>.72?(i-.72)*e.landing.length:i*e.landing.length),i>=1&&(e.landing=null)}function Hw(t,e,i){let a=e.mind;if(i.ultimate)return;a.decision||(i.held=!1,i.opacity=1,e.stun=e.y=a.followThrough=0,a.chain=a.landing=null,at(e,"decision"),Qe(e,"decision"),vi(e,"decision",!0),Ia(e,"decision"),Qt(e,"decision",{groundImmediate:!0}),Pa(e,i),Ea(e),Me(e,"decision"),st(a.tactics),a.final||Np(e),Cs(e),Ew(e,i));let r=a.decision;if((r.stage==="return"||r.stage==="opening"||r.stage==="challenge"&&!a.cast)&&Ea(e,i),!e.present){let l=Ww(t,e,i);r.stage==="return"&&io(e,i,2.55),l&&(Me(e,"hunt"),qn(t,e));return}if(a.landing)return Un(e);if(r.stage==="opening"){wt(e,i,.15),Xt(e,Jt.weapons.get(e.weapon).idle,t.tick),e.clock>=a.openUntil&&qn(t,e);return}if(K1(t,e,i),a.cast)return Vp(t,e,i);let o=Yp(t,e,i);o&&it(t,e,i,o.move,o.kind)}var Zw={step(t,e){let i=e.mind,a=t.unit("p1"),r=e.clock-i.since;if(t.flashes.fade(e,t.tick*6.8),e.trail=0,!t.result&&e.health<=Ai&&Hp(t,e))return Hw(t,e,a);if((e.clock>=i.followThrough||i.stage!=="hunt"||e.health<=e.floor)&&Ea(e),t.result==="战败")return ru(e,r);if(t.result||e.health<=Ai)return Ri(t,e);for(let l of i.panes)l.move&&(l.age+=t.tick);if(S5(t,e,a),i.awake<1||i.stage==="awaken")return Ow(t,e,a,r);if(i.stage==="turn")return qw(t,e,a,r);if(!i.focus&&Tw(e,t.rules.tier)&&(at(e,"final"),Qe(e,"final"),vi(e,"final",!0),Ia(e,"final"),Qt(e,"final",{groundImmediate:!0}),Np(e,i.splits===1)),i.final&&Fw(t,e),i.future){Mm(t,e,a)&&Gn(t,e,a);return}if(i.split){my(t,e,a),!i.split&&i.bladePlan?.pending&&!Jr(i)&&(i.bladePlan.pending=!1,e.floor=$o[1]*e.maxHealth),!i.split&&i.stage==="split"&&(Me(e,"hunt"),qt(e,"press"));return}if(a.ultimate){e.stun>0&&(e.stun=Math.max(0,e.stun-t.tick)),(i.airPursuit?.active||i.cast?.move?.airPursuit)&&(Qt(e,"ultimate",{cooldown:_p(t.rules.tier)}),e.y>0&&(i.airPursuit.ultDrop=!0)),e.y>0&&!i.aerial&&(i.airPursuit?.ultDrop||i.stage==="stunned")&&(e.y=Math.max(0,e.y-t.tick*9.5),e.y<=0&&i.airPursuit&&(i.airPursuit.ultDrop=!1)),i.tactics.sample=null,i.ultHeld=!0;return}if(i.ultHeld){if(i.ultHeld=!1,i.tactics.sample=null,i.airPursuit?.ultDrop&&(i.airPursuit.ultDrop=!1,e.y>.01&&!i.landing)){let l=ne(Math.sqrt(e.y/14),.13,.4);i.landing={y:e.y,length:l,since:e.clock},i.wait=Math.max(i.wait,e.clock+l+.14)}if(e.stun>0){let l=t.rules.tier==="easy"?.72:.42;e.stun=e.stunLength=Math.min(e.stun,l),i.since=e.clock}else i.stage==="stunned"&&(Me(e,"hunt"),i.wait=e.clock+.24,qt(e,"withdraw"))}if(i.perfect){Vv(t,e,a)&&Uw(t,e,a);return}if(i.stage==="record"){wt(e,a,.18),Ri(t,e);let l=[i.recording,i.flying].some(s=>s&&s.frames[0].tick<=Zl);return t.state.frame>=Zl&&i.book.best.length&&!l?(Kd(i),Bu(t,e,a)):void 0}if(i.blades){let l=i.blades.theft;if((!l||l.broken)&&(e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline))e.y=0,Ea(e),i.bladePlan&&(i.bladePlan.next=Math.max(i.bladePlan.next,e.clock+4.5)),Me(e,"hunt");else{let s=Rw(t,e,a);s&&(Me(e,"hunt"),Ea(e),s.landed?(i.wait=e.clock+s.wait,qt(e,"press")):Mi(t,e,s.opening));return}}if(i.execution){let l=i.execution;if(e.health<=e.floor&&!a.held&&l.stage!=="recover")Me(e,"hunt");else{let s=Zy(t,e,a);s!==void 0&&(Me(e,"hunt"),i.wait=e.clock+s,qt(e,l.reversed||l.stage==="miss"?"withdraw":"press"));return}}K1(t,e,a),n5(t,e,a);let o=My(t,e,a);if(v4(t,e,a,o),O5(t,e),ow(t,e,a),i.landing||i.stage==="hunt"&&i.airPursuit?.active&&(Qt(e,"staleHunt",{scheduleLanding:!0}),i.landing))return Un(e);if(i.stage==="hunt"&&e.y>.01){let l=ne(Math.sqrt(e.y/14),.13,.44);return i.landing={y:e.y,length:l,since:e.clock},Un(e)}if(i.transit&&e.present&&e.health<=e.floor&&(Pa(e,a),at(e,"threshold"),Me(e,"hunt")),i.transit&&i.transit.stage==="run"&&(!ja(i,i.transit.entry)||!ja(i,i.transit.exit))&&(Pa(e,a),at(e,"lostPane",1.2),Me(e,"hunt")),i.transit){let l=i.transit;if(bw(t,e,a)){if(Pa(e,a),Me(e,"hunt"),Ea(e),l.aborted){l.aborted==="blocked"?(at(e,"transitBlocked",1.2),st(i.tactics),i.wait=e.clock+.42,qt(e,"withdraw")):l.aborted==="lostPane"?(at(e,"lostPane",1.2),st(i.tactics),i.wait=e.clock+.28,qt(e,"withdraw")):at(e,l.aborted);return}let s=x5(t,e,a);if(s?.move)return qt(e,"press"),it(t,e,a,s.move,s.kind);if(s?.chase){i.wait=e.clock+.05,qt(e,"press");return}let n=zw(t,e,a,l);if(n?.move)return qt(e,"press"),it(t,e,a,n.move,n.kind,n.options);if(n?.pursue){i.wait=e.clock,qt(e,"pursue",!0);return}i.wait=e.clock+.17,qt(e,"press")}return}if(i.stage==="cast")return Vp(t,e,a);if(!i.focus){if(i.phase===2&&i.phrase?.length&&e.health<=e.floor)return Bu(t,e,a);if(i.splits<i.phase&&(e.health<=e.floor||e.clock>=i.deadline)){Ss(e),Me(e,"split");let l=i.bladePlan;return i.phase===1&&l?.stolen&&l.crossed&&!l.combined&&Jr(i)?(l.pending=!0,e.floor=.46*e.maxHealth):(i.phase!==2||!i.phrase?.length)&&(e.floor=Math.max(Ai,$o[i.targetPhase]*e.maxHealth)),i.book&&(i.book.recent.length=i.book.steps.length=0),dy(t,e,a)}if(i.bladePlan?.pending&&e.health<=e.floor&&e.stun<=0){let l=i.bladePlan;if(l.pending=!1,e.floor=$o[1]*e.maxHealth,Jr(i)){l.next=e.clock;let s=Bp(t,e,a);if(s?.lanes.length)return Me(e,"blades"),st(i.tactics),qp(t,e,a,s)}}if(e.health<=e.floor&&e.floor>0&&!i.bladePlan?.pending)return i.locked=a.locked,i.phase===1?(Me(e,"future"),bm(t,e,a)):Gn(t,e,a)}if(e.clock<i.openUntil&&!e.stun)return st(i.tactics),wt(e,a,.2),Ri(t,e);if(i.stage==="feint")return Gw(t,e,a,r);if(i.stage==="mindgame"){let l=k4(t,e,a,o,ma);l?.stage?Me(e,l.stage):l?.move&&it(t,e,a,l.move,l.kind,{source:"mindgame"});return}if(i.stage==="arena"){let l=L5(t,e,a,ma);l?.stage?Me(e,l.stage):l?.move&&it(t,e,a,l.move,l.kind);return}if(i.stage==="adapt"){let l=Z5(t,e,a,ma);l?.stage?Me(e,l.stage):l?.move&&it(t,e,a,l.move,l.kind,l.leadAim!=null?{leadAim:l.leadAim}:null);return}if(i.stage==="airPursuit"){let l=uw(t,e,a);l?.stage?Me(e,l.stage):l?.move&&it(t,e,a,l.move,l.kind,l.options);return}if(i.stage==="predict")return $w(t,e,a,r);if(e.stun>0){if(e.stun=Math.max(0,e.stun-t.tick),e.y>0&&(e.y=Math.max(0,e.y-t.tick*9.5)),u4(t,e,r),!e.stun){if(e.y>.01){let s=ne(Math.sqrt(e.y/14),.13,.44);i.landing={y:e.y,length:s,since:e.clock}}Me(e,"hunt");let l=i.tactics.reversals>1&&i.tactics.reversals%2===0;i.wait=e.clock+(l?.29:.44),qt(e,l?"press":"withdraw")}return}if(e.clock<i.followThrough){ae(e,e.clip,e.time+t.tick),e.trail=i.followThrough-e.clock>.16?1:0;return}if(i.duelist.active)return Nw(t,e,a);Yw(t,e,a,o)},interrupt:Mi,restrain(t,e,i){e.x=i.x,e.z=i.z,ae(e,"hit_combat_f",i.time%i.cycle)},absorb(t,e,i,a){let r=e.mind;if(r.decision)return r.decision.stage!=="opening"||a<=0?null:(r.decision.passed=!0,a);let o=i.action??i,l=i.action?r.marker:r.shotMarker;function s(p){let f=Math.min(p*e.armor,Math.max(0,e.health-e.floor));return l&&(l.landed=!0,l.damage=(l.damage??0)+f),f>0&&i.action?.id!=="guard"&&i.action?.id!=="counter"&&W5(t,e),p}let n=r.flying?.start===o.start?r.flying:r.recording;if(n?.outcome==="blocked"&&n.start===o.start)return null;if(e.clock<r.openUntil||r.execution?.stage==="miss"||r.execution?.stage==="recover"&&r.execution.reversed)return s(a*1.25);if(r.stage==="feint")return r.tactics.bait=!1,Mi(t,e,.62),s(a*1.25);if(a4(t,e,i,l))return l.defended=!0,kh;if(r.mindgame?.active){r.mindgame.active.struck=!0;let p=r.mindgame.active;if(r.stage==="mindgame"&&(p.kind==="signature"&&p.stage==="hold"||p.kind==="falseVuln"&&p.stage==="lure"))return Mi(t,e,p.kind==="signature"?.72:.62),s(a*1.25);if(r.stage==="mindgame"&&p.kind==="intimidate")return Mi(t,e,.58),s(a*1.25)}if(r.arena?.active&&(r.arena.active.struck=!0),r.adapt?.active&&(r.adapt.active.struck=!0,r.stage==="adapt"))return Mi(t,e,.62),s(a*1.25);let c=hw(t,e,i,a);if(c)return Mi(t,e,c.interruptSeconds),s(a*c.bonus);let u=ww(t,e,i,a,l);if(u)return Mi(t,e,u.interruptSeconds),s(a*u.bonus);if(r.stage!=="predict")return s(e.stun?a*1.25:a);if(!i.action&&r.flying&&r.flying.start<=(r.cast?.triggerStart??-1)||n?.serial===r.read&&n.start===o.start||n&&n.start===r.cast?.triggerStart)return s(a);let d=n?.start===o.start;return pi(r.cast.move,d?n:o,i.weapon)&&Yn(r.warning,i)?(d&&(n.outcome="blocked"),La(t,e,"caught",r.expected),it(t,e,i,Ic,"counter",{source:"counter",reason:"caughtPredict",tickOffset:e.hitstop>0?0:1}),null):(Kp(t,e),s(a*1.25))},finish(t,e){Ea(e);let i=t.unit("p1");i.held=!1,i.opacity=e.mind.future?.stage==="fall"?0:1,e.mind.transit&&(Pa(e,i),qe(e,t.rules.ring)),e.mind.aerial=null,at(e,"finish"),Qe(e,"finish"),vi(e,"finish",!0),Ia(e,"finish"),Qt(e,"finish",{groundImmediate:!0}),Me(e,"end"),e.y=e.trail=0,e.mind.future&&(e.opacity=0),e.stun=0,wt(e,i),t.result==="战败"?ru(e,0):ae(e,et.idle,0,!0),La(t,e,t.result==="胜利"?"win":t.result==="战败"?"loss":"timeout")}},Xw={...Co,finish(t,e){Co.finish(t,e),t.result==="Timeout"&&(e.ultimate=null,e.staged=!1)},attackMarker(t,e,i,a,r){let o=t.unit("morrow").mind;if(o.aerial)return Wh(o.aerial,e,r);if(o.split||o.future||o.perfect||o.stage==="turn")return;if(r===e.projectile){o.shotMarker={reach:i,heavy:a==="heavy",landed:!1,...K0(e,r,i,a)};return}if(!ms(e.action))return;o.blades&&Cw(t,t.unit("morrow"),e,i);let l=o.marker??={reach:0,heavy:!1,landed:!1};l.reach=Math.max(l.reach,i??t.rules.ring*2),l.heavy||=a==="heavy",Object.assign(l,K0(e,r,i,a))},permits(t,e,i){let{execution:a,future:r,split:o,blades:l,aerial:s,perfect:n,decision:c,stage:u}=t.unit("morrow").mind;return s?Eh(s,i):(l||n||c||u==="record")&&i==="ult"?!1:e.held?sp(e,a,i):r?i==="roll"||i==="jump"||i==="dash":!o||i!=="ult"&&i!=="sky"},command(t,e,i){if(e.held){let o=t.unit("morrow").mind.execution;if(o?.stage==="recover"&&!o.reversed?Uy(t,e,o,i):e.pressed.dodge=!!i?.dodge,o&&!o.reversed&&(o.stage==="launch"||o.stage==="through")){let l=(i?.x||0)*re(o.exit.yaw)-(i?.z||0)*ce(o.exit.yaw);Math.abs(l)>.15&&(o.steer=ne(l,-1,1))}return}let a=e.queue;Co.command(t,e,i);let r=t.unit("morrow").mind.split;r&&e.queue!==a&&e.queue?.id==="guard"&&(e.queue.lane=$1(r.yaw,i))},step(t,e,i){let a=e.queue?.lane,r=t.unit("morrow"),o=r.mind;if(o.marker=o.shotMarker=null,o.aerial)return Oh(t,e,i,r);if(Co.step(t,e,i),!(t.result||o.perfect||o.future||o.stage==="turn"||o.transit&&!r.present)){if(e.held||(cy(o,r,e),o.side&&o.repeats>=2&&(o.habit=o.side),!o.split))return Rn(t,r,e);e.action?.id==="guard"&&(e.action.lane??=a??1,wt(e,o.split.points[e.action.lane]))}}};function Kw({seed:t=1,stage:e="arena",tier:i="easy",start:a,image:r,approach:o,primary:l=et.id,secondary:s=null}={}){let n=e==="blades",c=(i==="easy"||i==="hard")&&(e==="arena"||e==="pursuit"||e==="return"||e==="duel"),u=Wf({perfectWindows:Object.freeze({nodachi:.12,gunner:.12,"gun-sword":.17}),tier:i,ring:Wt,startEnergy:n?1:0,parryWindow:Qi[i].guard/60+1e-9,jumpCancel:!0}),d=new hf({seed:t,rules:u,content:Jt,arena:zh({fighter:Wt}),judge:Bw,engaged:!0});c&&Up.add(d),d.drive("fighter",Xw).drive("morrow",Zw);let p=e==="pursuit"&&i==="hard"||e==="return"&&i==="nightmare",f=e==="reflection",h=e==="perfect",m=e==="execution",v=e==="future",g=e==="aerial"&&i!=="easy",x=e==="final",w=e==="verdict",y=e==="spar",k=e==="focus",b=e==="duel"||k||y||x||f||m||v||w||n||g||h,M=d.add("p1",{driver:"fighter",seat:0,x:a?.x??0,z:a?.z??(b?2.75:6.1),yaw:a?.yaw??mt,health:246,loadout:[l,s]});qe(M,Wt);let P=d.add("morrow",{driver:"morrow",team:"foe",kind:"enemy",x:f||p?0:r?.x??1.95,z:p?0:r?.z??-M.z,health:Qi[i].hp,glare:.52});if(Ea(P,b||p?null:M),P.floor=y||k?Ai:P.maxHealth*$o[0],P.present=!1,P.mind={spar:y,...k&&{focus:!0},duelist:Xy(i),combo:l5(l),mindgame:h4(),arena:k5(),adapt:j5(),airPursuit:rw(),sight:null,stage:"mirror",final:null,decision:null,verdict:w,rehearsal:x,since:0,phase:0,targetPhase:0,awake:0,still:0,lastX:M.x,lastZ:M.z,wait:0,cooldown:0,serial:0,read:0,resumed:-1,memory:[],recording:null,flying:null,marker:null,shotMarker:null,broken:0,book:$v(),phrase:null,perfect:null,habit:0,openUntil:0,reserveUltimate:!0,blades:null,bladePlan:y||k?null:{next:n?0:e==="duel"||m?5:1.45,practice:n,stolen:!1,crossed:!1},panes:Rh(),nextPane:0,fragment:null,fragmentAt:0,transit:null,routePane:-1,routeAt:0,mirrorPursuit:null,aerial:null,future:null,execution:null,executionAt:m?0:5.5,practiceExecution:m,cast:null,warning:null,expected:null,chain:null,choice:null,choices:[],tactics:Ay(t),feintAt:-1,landing:null,ultHeld:!1,followThrough:0,splits:0,split:null,splitParried:!1,escapeLane:null,deadline:0,roll:null,side:0,repeats:0},qe(P,Wt),P.yaw=mt-M.yaw,ae(P,Jt.weapons.get(P.weapon).idle,0,!0),(b||p)&&Zp(d,P,M,p?o:null),n&&(P.mind.wait=2.4),m&&(P.mind.wait=.8),(f||v||g)&&(P.mind.phase=P.mind.targetPhase=1,P.health=P.floor=P.maxHealth*Fc[1]),(v||g)&&(P.mind.splits=1,P.health=P.floor=P.maxHealth*$o[1]),g&&(P.mind.locked=M.locked,Gn(d,P,M)),h&&(Me(P,"record"),P.mind.phase=P.mind.targetPhase=2,P.mind.splits=2,P.health=P.maxHealth*.35,P.floor=P.maxHealth*Xd),x){let z=P.mind;z.phase=z.targetPhase=z.splits=2,P.floor=Ai,P.health=P.maxHealth*.1+{easy:29,hard:31.6,nightmare:34.2}[i],z.wait=2.35,z.bladePlan=null}return w&&(P.mind.phase=P.mind.targetPhase=P.mind.splits=2,P.floor=Ai,P.health=Ai+1,P.mind.wait=3),d}function Vw(t){let e=0;function i(a){if(a<=0)return 0;e+=a;let r=Math.max(0,Math.floor((e+.002+1e-9)/t));return e-=r*t,r}return Object.defineProperty(i,"alpha",{get:()=>Math.max(0,Math.min(1,e/t))}),i}function Jw(){let t,e,i=0,a=0,r=-2,o=0,l=0;function s(n,c=0){t=n,e=c}return(n,c,u,d,p)=>{n.fullBodyAccent=!1;let{stage:f,tactics:h,cast:m,mindgame:v}=c.mind,g=n.footwork;if(!(f==="hunt"||f==="arena"||f==="cast"&&m&&!m.move?.frames&&m.index<=m.delay||f==="mindgame"&&v.active?.kind==="respect")||!g?.full||n.weapon!==et.id||n.dashing)return;r!==c.ticks-1&&(t=null,i=a=0),r=c.ticks;let x=((n.x-u.x)*Math.sin(n.yaw)+(n.z-u.z)*Math.cos(n.yaw))/d,w=h.intent==="withdraw"||h.intent==="watch"||h.intent==="study"||h.intent==="circle",y=x<-.4&&(h.intent==="withdraw"||f==="mindgame"||p<3.2&&(w||f==="arena")),k=ht(u.yaw,n.yaw);a=p<1.1?a*.92+k:0;let b=t==="brace_walk";t&&(e+=d,(b?!y:e>=hi[t].end||p>2)&&(t=null)),y?t!=="brace_walk"&&s("brace_walk"):b&&p<1.2?s("settle",.55):p<=1.8&&i>=2.65&&c.clock>=o?(i>=4.45?s("sprint_stop",.567):s("brake",1),o=c.clock+1.1,i=0):Math.abs(a)>=.58&&c.clock>=l&&(s(a>0?"turn_l":"turn_r"),l=c.clock+1.1,a=0),i=y||p<.35?0:Math.max(p,i-3.6*d),t&&(n.clip=hi[t].clip,n.loop=t==="brace_walk",n.time=e,g.full=!1,n.fullBodyAccent=t!=="brace_walk")}}function Qw(t,e){let i=0,a=t.length;for(;a-i>1;){let r=i+a>>1;t[r].tick<=e?i=r:a=r}return t[i]}function eb(t,e,i){let{move:a,lane:r}=e,o=a.frames[a.hits[0].frame],l=Ya(a)+i-e.at,s=l<a.frames[0].tick&&a.lead.length?a.lead:a.frames,n=Qw(s,l),c=r.yaw-o.yaw,u=n.x-o.x,d=n.z-o.z,p=1/Math.max(1,Math.hypot(u,d)/1.76),f=.48+(a.hits[0].reach>6?0:J.smoothstep(i,e.lock,e.at))*Math.max(0,r.travel-1.91);t.x=r.x+Math.sin(r.yaw)*f+(u*Math.cos(c)+d*Math.sin(c))*p,t.z=r.z+Math.cos(r.yaw)*f+(d*Math.cos(c)-u*Math.sin(c))*p,t.y=n.y,t.yaw=t.displayYaw=n.yaw+c,t.weapon=n.weapon,t.secondary=n.secondary,t.clip=n.clip,t.pitch=n.pitch,t.time=n.time,t.loop=n.loop,t.trail=n.trail,t.flash=(i>=e.lock?.21:0)+.32*(1-J.smoothstep(i-e.pulse,0,8)),t.opacity=.94*J.smoothstep(i,e.show,e.show+12)*(1-J.smoothstep(i,e.until+2,e.until+18))}function tb(t,e){for(let i of e.beats){if(i.trap||i.broken||e.frame<i.show||e.frame>=i.until+18)continue;if(e.easy){let r=e.beats[i.index-1],o=e.beats[i.index+1];if(r&&!r.broken&&e.frame<=r.until||o&&!o.broken&&e.frame>i.until&&e.frame>=o.show)continue}let a=t.copies[e.easy?0:i.index];eb(a,i,e.frame),t.actors.push(a)}}var ab=new Set(["arena","pursuit","return","duel"]),ib=class extends mf{visualTime=0;stance={};movement=Jw();boss=Object.assign(Kr(2,"hero",0,0,0),{rival:!0});copies=[3,4,7].map(t=>Object.assign(Kr(t,"hero",0,0,0),{rival:!0,echo:!0,previewTarget:!0,weapon:et.id,loop:!1}));borrowed=[5,6].map(t=>Object.assign(Kr(t,"hero",0,0,0),{rival:!0,echo:!0,previewTarget:!0}));#s=null;#a=null;#n=null;#i=null;#o=!1;#c=new WeakMap;#f=0;#e=0;#t=-999;#u=!1;#l(t){if(!t)return null;if(t.serial!=null)return t.serial;let e=this.#c.get(t);return e==null&&(e=++this.#f,this.#c.set(t,e)),e}constructor(t,e,i,a){super();let r={stage:i,...a}.stage;this.#u=!ab.has(r===void 0?"arena":r);let o=Kw({start:t,image:e,stage:i,...a});this.dueTicks=Vw(o.tick),this.attach(o,o.unit("p1")),this.foe=o.unit("morrow"),this.boss.previewTarget=!0,this.boss.bladeFloor=.012,this.actors=[this.hero,this.boss],this.rival={unit:this.foe,actor:this.boss},this.sync()}get practiceDrill(){return this.#u}get result(){return this.combat.result}sync(){let t=this.events.length,e=this.reflect(this.rival),i=this.foe.mind.recording?.outcome==="blocked",a=!1,r=!1;for(let d=t;d<this.events.length;d++){let p=this.events[d];p.kind==="morrow"&&(p.cue==="deflect"?a=r=!0:p.cue==="brace"||p.cue==="turnblade"?r=!0:(p.cue==="slam"||p.cue==="airLand"||p.cue==="airCrash"||p.cue==="step"&&(p.pane>=0||p.move==="evasiveLand"||p.landing))&&(this.#t=this.combat.state.frame,this.#e=0))}for(let d=this.events.length-1;d>=t;d--){let p=this.events[d];if(!(p.actor===this.boss||p.damage>0||!(i||r)&&p.damage!==0)){if(p.kind==="bolt"&&a){p.impactScale=0;continue}(p.kind==="hit"||p.kind==="heavy"||p.kind==="bolt")&&this.events.splice(d,1)}}this.actors.length=2;let{split:o,fragment:l,future:s,blades:n}=this.foe.mind;this.foe.mind.perfect&&tb(this,this.foe.mind.perfect);let c=n?.echo;if(c&&!c.broken&&n.time<c.at+.34){let{move:d,x:p,z:f,yaw:h}=c,m=n.time-c.at,v=d.hits[0].frame+Math.round(m/this.combat.tick),g=d.frames[Math.max(0,Math.min(v,d.frames.length-1))],x=this.copies[0];Object.assign(x,g,{x:p,z:f,yaw:h,displayYaw:h,flash:.15,weapon:d.weapon,secondary:d.secondary,opacity:.72*Math.min(1,n.time*4,(.34-m)*3)}),this.actors.push(x)}let u=n?.theft;if(u&&!u.broken){let{move:d}=u,p=d.frames[u.index-u.delay]?.doubles;if(p){let f=this.foe.yaw-d.origin.yaw,h=Math.cos(f),m=Math.sin(f);for(let v=0;v<p.length;v++){let g=p[v];if(!g.clip||g.opacity<.001)continue;let x=this.borrowed[v];Object.assign(x,g,{x:u.x+h*g.x+m*g.z,z:u.z+h*g.z-m*g.x,yaw:g.yaw+f,displayYaw:g.yaw+f,opacity:.72*g.opacity}),this.actors.push(x)}}}if(s?.stage==="preview"){let{site:d,twin:p}=s.steps[s.index];for(let f=0;f<(p?2:1);f++){let{x:h,z:m,yaw:v}=f?p:d,g=this.copies[f],x=s.progress;Object.assign(g,{x:h,z:m,yaw:v,displayYaw:v,y:x1,clip:f?"combo_attack_01_03":"attack_up_floor_to_air_02",time:Math.min(f?.19:.366,x*s.duration*this.combat.tick),weapon:et.id,secondary:null,pitch:0,flash:f?0:.095,trail:0,opacity:Math.min(1,x*9,(1-x)*9),loop:!1}),this.actors.push(g)}}if(l){let d=this.copies[0];Object.assign(d,l.echo,{displayYaw:l.yaw,flash:.28}),this.actors.push(d)}if(o&&o.stage!=="vanish")for(let d=0,p=0;d<3;d++){if(d===o.real||o.points[d].spent)continue;let f=this.copies[p++],{x:h,y:m,z:v,yaw:g,clip:x,time:w,trail:y}=o.points[d];Object.assign(f,{x:h,y:m,z:v,yaw:g,clip:x,time:w,trail:y,displayYaw:g,weapon:et.id,secondary:null,pitch:0,flash:0,opacity:1,loop:!1}),this.actors.push(f)}this.actors.push(...e),vf(this.boss,this.foe),this.boss.flash=this.combat.flashes.of(this.foe),this.boss.hp=this.foe.health/this.foe.maxHealth}placeGuards(){let{base:t,tip:e}=this.boss;for(let i=0;i<this.events.length;i++){let a=this.events[i];if(!(a.kind!=="morrow"||a.cue!=="brace"&&a.cue!=="deflect"&&a.cue!=="turnblade")){if(t&&e&&this.foe.mind.stage==="ward"){let r=t.x+.36*(e.x-t.x),o=t.y+.36*(e.y-t.y),l=t.z+.36*(e.z-t.z);Math.hypot(a.x-r,a.y-o,a.z-l)<.88&&Object.assign(a,{x:r,y:o,z:l})}if(a.cue==="deflect")for(let r=i+1;r<this.events.length;r++){let o=this.events[r];if(o.kind==="morrow"&&o.cue==="deflect")break;if(o.kind==="bolt"&&o.impactScale===0&&!o._placed){Object.assign(o,{x:a.x,y:a.y,z:a.z}),o._placed=!0;break}}}}}plantRival(t){let{boss:e,foe:i,stance:a,combat:r}=this,{stage:o,cast:l,split:s,transit:n,fragment:c,execution:u}=i.mind,d=e.footwork?.phase??0,p=Math.hypot(e.x-t.x,e.z-t.z),f=p>.5,h=!!r.result||this.charging||i.held||i.stun>0||i.y>.05||o==="footwork"||o==="ward"||o==="turn"||o==="perfect"||o==="blades"||!!s||!!c||f||!!u&&u.stage!=="windup"||!!n&&n.stage!=="run"||!!l?.move?.lunge||!!l?.move?.frames&&l.index>l.delay;if(!ql(e,a,Hu(e.weapon),t,r.tick,{held:h}))return;this.movement(e,i,t,r.tick,p/r.tick);let m=u?.stage==="windup"||o==="cast"&&l&&l.index-l.delay<=l.plant+1;if(!i.alive||!i.present||i.hitstop||o!=="hunt"&&o!=="mindgame"&&o!=="arena"&&!m&&n?.stage!=="run"||p<.08*r.tick||e.dashing||e.footwork.weight<=.45)return;let v=Math.floor((e.footwork.phase-.2)*2);if(v===Math.floor((d-.2)*2))return;let g=v%2?"rightFoot":"leftFoot";this.events.push({kind:"footstep",actor:e,foot:g,x:e.x,y:e.y,z:e.z})}#r(t){return{x:t.x,y:t.y,z:t.z,yaw:t.yaw,displayYaw:t.displayYaw}}#d(t,e){e&&(t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw,e.displayYaw!==void 0&&(t.displayYaw=e.displayYaw))}#p(t,e,i,a,r){if(!e||!i||r||a<=1e-4)return;let o=i.x-e.x,l=i.y-e.y,s=i.z-e.z;if(Math.hypot(o,s)>.6||Math.abs(l)>.6)return;t.x=i.x+o*a,t.z=i.z+s*a,t.y=i.y===0&&e.y>0?0:Math.max(0,i.y+l*a);let n=Math.atan2(Math.sin(i.yaw-e.yaw),Math.cos(i.yaw-e.yaw));if(Math.abs(n)<.6&&(t.yaw=i.yaw+n*a),i.displayYaw!==void 0&&e.displayYaw!==void 0){let c=Math.atan2(Math.sin(i.displayYaw-e.displayYaw),Math.cos(i.displayYaw-e.displayYaw));Math.abs(c)<.6&&(t.displayYaw=i.displayYaw+c*a)}}step(t,e=Mh){let i=this.combat;this.visualTime+=t,this.#o&&(this.#d(this.hero,this.#a),this.#d(this.boss,this.#i),this.#o=!1);let a=this.dueTicks(t),r=this.owing(e);for(let l=0;l<a;l++){let s=this.unit.hitstop>0,n=this.foe.hitstop>0;this.#s=this.#r(this.hero),this.#n=this.#r(this.boss);let{x:c,z:u,yaw:d}=this.hero,p={x:this.boss.x,z:this.boss.z,yaw:this.boss.yaw},f=this.foe.mind,h=f.blades?.theft??f.cast,m=h?.next,v=!!f.fragment,g=f.stage==="cast"&&!v?f.cast:null,x=g?f.warning:null,w=!!x?.locked,y=g?.next??0,k=this.boss.y,b=f.landing,M=!!f.aerial||!!f.transit||!!f.split||!!f.future||!!f.decision||!!f.final||!!f.verdict||f.stage==="turn"||f.stage==="mirror"||f.stage==="step"||f.stage==="awaken";if(!i.result&&!M){let O=Math.max(k,b?.y??0);O>.05&&(this.#e=Math.max(this.#e,O))}let P=x?{x:x.x,z:x.z,yaw:x.yaw,reach:x.reach,halfAngle:x.halfAngle,kind:x.kind}:null,z=this.events.length,S=n&&this.boss.footwork&&!this.boss.footwork.full,{clip:L,time:C,loop:A}=this.boss;i.step([r]),this.observePlaytest?.(r),r=this.spent(r),this.sync(),this.observeDialogue?.(this,i.events);let R=!!(g&&g.next>y),_=g?.move,D=f.cast?.move,T=this.#l(g),I=!1,j=!1;for(let O=z;O<this.events.length;O++){let B=this.events[O];if(B.kind==="hurt"&&B.actor===this.hero){if(I=!0,R){let H=!!(g.hits?.[y]?.heavy||_?.fullLunge||_?.heavy||_?.slam||P?.kind==="counter");B.yaw=P?.yaw??this.boss.yaw,B.lunge=!!_?.lunge,B.fullLunge=!!_?.fullLunge,B.native=_?.native??null,B.heavy=H,B.airPursuit=_?.airPursuit??null,B.airborne=!!(_?.airborne||_?.air),B.slam=!!_?.slam,B.mirrorExit=!!_?.mirrorExit,B.comboRole=_?.comboRole??null,B.castSerial=T,B.impactScale??=H?1.12:.84}}else if(B.kind==="parry"&&B.actor===this.hero)I=!0,B.impactScale??=B.perfect?1.15:.68,R&&(B.lunge=!!_?.lunge,B.fullLunge=!!_?.fullLunge,B.native=_?.native??null,B.heavy=!!(g.hits?.[y]?.heavy||_?.fullLunge||_?.heavy||_?.slam),B.airPursuit=_?.airPursuit??null,B.airborne=!!(_?.airborne||_?.air),B.slam=!!_?.slam,B.mirrorExit=!!_?.mirrorExit,B.comboRole=_?.comboRole??null,B.castSerial=T);else if(B.kind==="morrow"&&B.cue==="swing"){let H=D??_,X=f.cast??g;B.lunge=!!H?.lunge,B.fullLunge=!!H?.fullLunge,B.native=H?.native??null,B.heavy=!!(H?.heavy||X?.hits?.[0]?.heavy),B.airPursuit=H?.airPursuit??null,B.airExtended=H?.airPursuit==="dash"&&(H?.maxDrive??0)>4.5,B.airborne=!!(H?.airborne||H?.air),B.slam=!!H?.slam,B.mirrorExit=!!H?.mirrorExit,B.comboRole=H?.comboRole??null,B.warnKind=f.warning?.kind??P?.kind??null,B.castSerial=this.#l(X),this.boss.y>.1&&!(B.y>.1)&&(B.y=this.boss.y),B.yaw=f.warning?.yaw??P?.yaw??this.boss.yaw,B.reach=f.warning?.reach??P?.reach??0,B.halfAngle=f.warning?.halfAngle??P?.halfAngle??.96}else B.kind==="morrow"&&B.cue==="evade"?(I=!0,B.yaw=P?.yaw??this.boss.yaw,B.reach=P?.reach??0,B.halfAngle=P?.halfAngle??.96,B.lunge=!!_?.lunge,B.fullLunge=!!_?.fullLunge,B.native=_?.native??null,B.heavy=!!_?.heavy,B.airPursuit=_?.airPursuit??null,B.airborne=!!(_?.airborne||_?.air),B.slam=!!_?.slam,B.mirrorExit=!!_?.mirrorExit,B.castSerial=T,this.boss.y>.1&&!(B.y>.1)&&(B.y=this.boss.y)):B.kind==="morrow"&&B.cue==="slam"?(j=!0,this.#t=i.state.frame,this.#e=0,R&&(B.airPursuit=_?.airPursuit??null,B.mirrorExit=!!_?.mirrorExit,B.heavy=!0,B.outcome=g?.outcome??null,B.castSerial=T)):B.kind==="morrow"&&(B.cue==="airLand"||B.cue==="airCrash")?(j=!0,this.#t=i.state.frame,this.#e=0):B.kind==="morrow"&&B.cue==="step"?B.pane>=0&&!B.site&&Number.isFinite(B.x)&&Number.isFinite(B.z)?(B.site={x:B.x,y:0,z:B.z,pane:B.pane,mirrorLand:!0},j=!0,this.#t=i.state.frame,this.#e=0):(B.move==="evasiveLand"||B.landing)&&(B.landing=!0,j=!0,this.#t=i.state.frame,this.#e=0):B.kind==="morrow"&&B.cue==="mirrorBurst"&&!B.site&&Number.isFinite(B.x)&&Number.isFinite(B.z)&&(B.site={x:B.x,y:Math.max(0,B.y??0),z:B.z,pane:B.pane??-1,exitPane:f.transit?.exit??-1,mirrorBurst:!0})}if(!i.result&&f.stage==="cast"&&!f.fragment&&f.cast&&f.warning?.locked&&f.warning.kind!=="predict"&&(f.cast!==g||!w)){let O=f.warning;this.events.push({kind:"morrow",cue:"castLock",actor:this.boss,x:O.x,y:Math.max(.08,this.boss.y+.08),z:O.z,yaw:O.yaw,reach:O.reach,halfAngle:O.halfAngle,lunge:!!D?.lunge,fullLunge:!!D?.fullLunge,native:D?.native??null,heavy:!!(D?.heavy||f.cast?.hits?.[0]?.heavy),airPursuit:D?.airPursuit??null,airborne:!!(D?.airborne||D?.air),slam:!!D?.slam,mirrorExit:!!D?.mirrorExit,comboRole:D?.comboRole??null,castSerial:this.#l(f.cast),warnKind:O.kind})}!i.result&&R&&!I&&g.outcome==="whiff"&&g.next>=(g.hits?.length??1)&&!g.hits?.[y]?.bolt&&this.events.push({kind:"morrow",cue:"whiff",actor:this.boss,x:this.boss.x,y:Math.max(.08,this.boss.y+.08),z:this.boss.z,yaw:P?.yaw??this.boss.yaw,reach:P?.reach??0,halfAngle:P?.halfAngle??.96,lunge:!!_?.lunge,fullLunge:!!_?.fullLunge,native:_?.native??null,heavy:!!_?.heavy,airPursuit:_?.airPursuit??null,airborne:!!(_?.airborne||_?.air),slam:!!_?.slam,mirrorExit:!!_?.mirrorExit,comboRole:_?.comboRole??null,castSerial:T,flank:!!g.flank}),i.result||f.aerial||f.transit||f.split||f.future||f.decision||f.final||f.verdict||f.stage==="turn"||f.stage==="mirror"||f.stage==="step"||f.stage==="awaken"?this.#e=0:this.boss.y>.05?this.#e=Math.max(this.#e,this.boss.y,f.landing?.y??0):f.landing||(!j&&this.#e>.18&&i.state.frame-this.#t>8&&(this.events.push({kind:"morrow",cue:"step",actor:this.boss,x:this.boss.x,y:0,z:this.boss.z,landing:!0,height:this.#e}),this.#t=i.state.frame),this.#e=0),h?.next>m&&h.move.frames&&h.move.pane>=0&&this.events.push({kind:"morrow",cue:"resonate",actor:this.boss,pane:h.move.pane,site:h.site,note:m});let E=this.foe.mind.aerial;s||this.plant({x:c,z:u,yaw:d},!!i.result||this.unit.held||this.charging||this.attack?.id==="hurt"||!!(E&&E.frame<=E.land+23)),n?S&&!i.result&&Object.assign(this.boss,{clip:L,time:C,loop:A}):this.plantRival(p),this.#a=this.#r(this.hero),this.#i=this.#r(this.boss)}let o=this.dueTicks.alpha;!i.result&&o>1e-4&&this.#a&&this.#i&&(this.#p(this.hero,this.#s,this.#a,o,this.unit.hitstop>0),this.#p(this.boss,this.#n,this.#i,o,this.foe.hitstop>0),this.#o=!0)}},rb={morrow_signal:"/app/motions/audio/morrow/hall.mp3"},ob="/app/motions/audio/morrow/dialogue.mp3",lb=new Set(["tell","perfectLock","airLock","toll","heartbeat","huntWarn","seal"]),sb=new Set(["crack","scatter","wind","bow","depth","pulse","pass","through"]),en={crack:.085,scatter:.09,swing:.075,depth:.13,bow:.055,warn:.16,huntCut:.075,miss:.075,shear:.075,cleave:.075,dash:.09,commit:.09,airLand:.08,land:.08};function nb(t,e){let i=new Map,a=new Map,r=new Set,o,l=null,s=null;function n(){let f=t.samples?.get?.(ob)??null;f!==l&&(l=f,s=null,f&&typeof f.then=="function"?f.then(h=>{l===f&&(s=h??null)},()=>{}):f&&(s=f))}function c(){if(!t.speech||!t.levels?.voices||!t.voices?.size)return!1;n();for(let f of t.voices){let h=f?.buffer;if(h&&(s&&h===s||typeof h.file=="string"&&h.file.includes("dialogue")))return!0}return!1}function u(f){if(!t.voices?.size&&!t.activeSignals?.size){r.clear();return}for(let h of r)h.expires<=f&&r.delete(h)}function d(f,h=.016,m=null,v=null){if(!r.size)return;let g=t.ctx?.currentTime??0;u(g);let x=!!(m&&typeof m=="object"&&(Object.hasOwn(m,"force")||Object.hasOwn(m,"exceptGain"))),w=x?!!m.force:!1,y=v??(x?m.exceptGain??null:m),k=f==="all",b=Array.isArray(f)?f:null;for(let M of r)y&&M.gain===y||!w&&(M.priority===0||k&&M.priority<=1)||(k||(b?b.includes(M.group):M.group===f))&&(M.gain?.setTargetAtTime?.(0,g,h),r.delete(M))}function p(f,h,m=1,v=0,g,x=null){let w=f==="pulse"||f==="bow";if(!t.audible||!(w?t.levels.music:t.levels.effects))return;let y=t.clips.get("morrow_signal");if(!y?.length||!Object.hasOwn(An,f))return;let k=t.ctx.currentTime;if(u(k),sb.has(f)&&t.voices.size>=14)return;let b=g?.castSerial??x?.castSerial??null;if(Object.hasOwn(en,f)){let E=i.get(f);if((b==null||b===a.get(f))&&E!=null&&k>=E&&k-E<en[f])return}let[M,P]=An[f],z=lb.has(f)?"morrow_signal":w?"music_morrow":"morrow_hall";t.clips.get(z)!==y&&t.clips.set(z,y);let S={offset:M,gate:P},L=x?.priority??q4(f),C=w?1:G4(L,r.size,t.voices?.size??0,c()),A=h*C,R=!!(g&&Number.isFinite(g.x)&&Number.isFinite(g.z)),_=Number.isFinite(m)&&m>0?m:1,D=f==="egress"&&R&&_===1?1.06:_,T=En(v),I=!!(x?.carry||f==="egress"&&R);if(R&&o){let E=$4(g,o,e);E.distance>.5&&t.ctx.createPanner?(S.position={x:E.x,y:E.y,z:E.z},T=0,I&&(A=Math.min(.95,A*du(E,!0)))):E.distance>.5&&(T=En(E.stereoPan),A*=I?du(E,!1):E.stereoAtten*E.rearScale)}let j=t.play(z,A,D,!1,T,S);if(j&&(Object.hasOwn(en,f)&&(i.set(f,k),b!=null?a.set(f,b):a.delete(f)),w||r.add({gain:j,group:x?.group!==void 0?x.group:O4(f),priority:L,expires:k+P/Math.max(.5,D),name:f}),f==="egress"&&R&&!x?.layered)){let E={group:"mirror",priority:1,carry:!0,layered:!0};p("shed",Math.min(.42,h*1.12),1.08,v,g,E),p("catch",Math.min(.38,h),1.08,v,g,E)}return j}return{play:p,choke:d,listen(f){o=f},reset(){d("all",.014,{force:!0}),i.clear(),a.clear(),r.clear(),o=null}}}function cb(t){let e=!1,i=new Set,a={parry:{key:"",streak:0,at:-1/0},hurt:{key:"",streak:0,at:-1/0}},r=(o,l)=>{if(!o||!l)return!1;let s=Number.isFinite(o.x),n=Number.isFinite(l.x),c=Number.isFinite(o.z),u=Number.isFinite(l.z);return!s&&!n&&!c&&!u?!0:s&&n&&c&&u&&Math.hypot(o.x-l.x,o.z-l.z)<.05};return{update({events:o,hero:l}){i.clear();let s=[],n=[],c=t.ctx?.currentTime??0;for(let u of o)if(!(u.actor&&(u.actor.rival||l&&u.actor!==l))){if(u.kind==="parry"){if(s.some(f=>r(f,u))){i.add(u);continue}let d=Number.isFinite(u.x)&&Number.isFinite(u.z)?u:void 0,p=fu(u,e,a,c);t.audible&&t.levels.effects&&t.hall?.choke?.(["cast","outcome"],.014),t.hall?.play(p.sample,p.gain,p.rate,0,d)&&(i.add(u),s.push(u),u.perfect||(e=!e))}else if(u.kind==="hurt"){if(u.damage===0){i.add(u);continue}if(n.some(f=>r(f,u))){i.add(u);continue}let d=Number.isFinite(u.x)&&Number.isFinite(u.z)?u:void 0,p=fu(u,e,a,c);t.audible&&t.levels.effects&&t.hall?.choke?.("cast",.014),t.hall?.play(p.sample,p.gain,p.rate,0,d)&&(i.add(u),n.push(u),t.play?.("hero_hurt",.46))}}},covers(o){return i.has(o)},reset(){e=!1,i.clear(),a.parry={key:"",streak:0,at:-1/0},a.hurt={key:"",streak:0,at:-1/0}}}}var ub=[0,7,3,0,-5,7,12,3];function dr(t,e,i){if(!t||!e||!i||!Number.isFinite(i.x)||!Number.isFinite(i.z))return 0;let a=i.x-t.x,r=i.z-t.z;return(e[0]*a+e[2]*r)/Math.max(1,Math.hypot(a,r))}function db(t,e){let i={pane:-1,age:0},a=-1,r=0,o=-1,l=0,s=null,n=!1,c=-1,u=null,d=null,p=null,f=null,h=!1,m=!1,v=new Set;function g(P){return!!P&&P.stage==="land"&&!P.aborted&&(P.progress==null||P.progress>=1-1e-6)}function x(P,z=.016){P&&P.setTargetAtTime?.(0,t.ctx?.currentTime??0,z)}function w(){let P=t.ctx?.currentTime??0;for(let z of v)z.setTargetAtTime?.(0,P,.016);v.clear()}function y(P=!1){x(u,P?.014:.016),u=null,P&&t.hall?.choke?.("mirror",.014),s=null,n=!1,c=-1}function k(){w(),y(!1),o=i.pane=-1,a=-1,r=0,d=null,p=null,f=null,h=!1,m=!1}function b(P,z,S,L){if(!t.audible||!(P?t.levels.music:t.levels.effects)||t.voices.size>=16)return;let C=t.hall?.play(P?"bow":"depth",z,S,L);if(P&&C){if(v.size>=3){let A=v.values().next().value;A.setTargetAtTime(0,t.ctx.currentTime,.022),v.delete(A)}v.add(C)}}function M(P,z){if(!z)return i;let{foe:S,hero:L,boss:C,events:A,combat:R}=P,_=S.mind,D=R.clock;if(P.result||_.awake!==1||Za(_)||_.decision||_.verdict)return s&&!g(s)&&t.hall?.choke?.("mirror",.014),k(),i;let T=_.stage==="turn"&&d!=="turn",I=!!_.split&&!h||!!_.future&&!m;_.stage==="stunned"&&d!=="stunned"||T||I?(w(),t.hall?.choke?.(["cast","mirror"],.014)):(p&&_.cast!==p&&d==="cast"&&p.next<(p.hits?.length??1)||f==="launch"&&_.stage!=="airPursuit"&&_.stage!=="cast")&&t.hall?.choke?.("cast",.014);let j=e.matrixWorld.elements,E=_.transit;if(E)if(E!==s?(x(u,.016),u=null,s=E,n=!1,c=E.exit):E.stage==="through"&&n&&E.exit!==c&&(x(u,.014),u=null,n=!1,c=E.exit),E.stage==="through"&&!n&&E.progress>=.42){if(n=!0,c=E.exit,E.exit>=0&&!_.panes[E.exit]?.broken&&t.audible&&t.levels.effects&&t.voices.size<14){let F=dt(E.exit);u=t.hall?.play("pass",.12,1.04,.84*dr(L,j,F),F)??null}}else(E.stage==="exit"||E.stage==="land")&&(x(u,.014),u=null);else if(s){let F=!g(s)||_.stage==="stunned"||_.stage==="turn"||!!_.split||!!_.future;y(F)}let O=(_.stage==="hunt"||_.stage==="stunned")&&_.phase<=1;if(O||(o=i.pane=-1),i.pane>=0&&(i.age+=z,i.age>=.46&&(i.pane=-1)),o>=0&&(l-=z)<=0&&(_.panes[o].broken||(i.pane=o,i.age=0,t.audible&&t.levels.effects&&t.voices.size<16&&t.play("morrow_step_return",.043,.78,!1,.92*dr(L,j,dt(o)))),o=-1),O&&A.some(F=>F.kind==="footstep"&&F.actor===L)&&(o=Vr(_.panes,L,C,()=>!0),o>=0)){let F=dt(o);l=.063+2*Math.hypot(F.x-L.x,F.z-L.z)/343}(_.split||_.future||_.stage==="turn")&&w();let B=0,H=1,X,K=!1;for(let F of A)F.kind==="hurt"&&(!F.actor||F.actor===L)&&(K=!0);for(let F of A){if(F.kind==="parry"&&!F.actor?.rival){B=F.perfect?.21:.14,X=C;continue}if(F.kind==="morrow"){if((F.cue==="shatter"||F.cue==="perfectGap")&&w(),F.cue==="egress"&&(x(u,.014),u=null),F.cue==="resonate"||F.cue==="perfectCut"){let Z=F.pane,N=F.site??(Z>=0?dt(Z):C),$=ub[(Math.max(0,Z)+F.note)%8],G=R.rules.tier==="hard"?.749:1;b(!0,F.cue==="perfectCut"?.095:.07,G*2**($/12),.74*dr(L,j,N))}F.cue==="airReverse"||F.cue==="reversal"||F.cue==="turnback"?(B=.43,H=.88,X=C):!B&&(F.cue==="shatter"||F.cue==="caught"||F.cue==="slam")&&(B=F.cue==="slam"&&K?.19:.27,X=F.site??F,H=F.cue==="caught"?.71:1.13)}}return B&&(D-a>.16||B>r)&&(b(!1,B,H,.36*dr(L,j,X)),a=D,r=B),d=_.stage,p=_.cast,f=_.airPursuit?.stage??null,h=!!_.split,m=!!_.future,i}return{update:M,reset:k}}var Hn={};for(let t of["easy","hard","nightmare"])Hn[t]=[1,2,3].map(e=>({src:"/app/motions/audio/morrow/"+t+"-"+e+".mp3",gain:.51}));var Ou={easy:[112,66,120],hard:[138,132,152],nightmare:[94,144,126]},pb=new Set(["toll","seal","commit","airReverse","perfectLock","turnback"]);function fb(t,e=globalThis){let i,a,r,o,l=!1,s=0,n,c,u,d;function p(g){if(g===o)return;let x=t.ctx.currentTime;i.gain.setTargetAtTime(g,x,g<o?.033:.23),o=g}function f(g=!1){a?.silence({rewind:g}),r=null,c?.restore(),d?.restore(),g&&(s=0)}function h(g,x,w){if(!t.audible||!t.levels.music||!e.Audio||!t.ctx?.createMediaElementSource||l)return r&&f();a||(i=t.ctx.createGain(),i.connect(t.music),n=t.ctx.createGain(),u=t.ctx.createGain(),u.connect(i),d=qc(t.ctx,u.gain),n.connect(u),c=qc(t.ctx,n.gain),a=Zu(e,t.ctx,n,()=>{l=!0,f()}));let y=Hn[g][x];x===2&&r===Hn[g][1]&&f(),r?p(w):(i.gain.cancelScheduledValues(0),i.gain.value=o=w),y!==r&&(r=y,a.select(y,x===1?60/Ou[g][0]:0))}function m(g,x){if(!x)return;let{tier:w,stage:y,active:k,t:b}=g;if(y==="miss"){(r||s)&&f(!0);return}let M=y==="rise"&&b>=.72;if(!k&&!M||y==="suspend"||y==="rise"&&!M||w==="nightmare"&&g.beat==="arrival")return r&&f();h(w,0,.94),y==="clash"&&t.levels.effects&&a?.active&&c.duck(.8,.18)}function v(g,x){if(!x)return;let{foe:w,combat:y,events:k}=g,b=w.mind,M=y.rules.tier;if(g.result||Za(b)||b.decision||b.verdict||b.awake!==1){r&&(c.restore(),d?.restore(),a.select(null),r=null);return}s=Math.max(0,s-x);for(let L of k)L.kind==="morrow"&&(L.cue==="shatter"||L.cue==="perfectGap")&&(s=60/Ou[M][b.targetPhase]),L.kind==="parry"&&t.levels.effects&&a?.active&&c.duck(.83,.13);let P=b.targetPhase===2&&b.phase<1.31,z=s||b.split||P?0:1,S=P?1:b.targetPhase;return h(M,S,z),!!r}return{approach:m,update:v,silence:f,speech(g){g?r&&a?.active&&d.duck(.53,g):d?.restore()},accent(g){r&&o&&a?.active&&t.levels.effects&&pb.has(g)&&c.duck(.77,.24)},reset(){f(!0),l=!1},dispose(){a?.dispose(),n?.disconnect(),u?.disconnect(),i?.disconnect()}}}var Jp=48,jc=`
  attribute vec4 basis, extent, clock;
  uniform float reduced;`,Ec=`
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec4 vBasis, vExtent, vClock;`,Qp=`
    vClock = clock;
    vBasis = basis;
    vExtent = extent;
    vec2 side = vec2(basis.w,-basis.z);
    vec2 p = basis.xy;`,ef=`
  const vec3 silver = vec3(.48,.92,1.63);
  const vec3 gold = vec3(2.15,.74,.095);
  const vec3 blood = vec3(2.3,.025,.048);
  vec3 lightOf(float locked, float trap) {
    return mix(mix(silver,gold,locked),mix(vec3(1.17,.08,.19),blood,locked),trap);
  }`,tf=Ec+ef+`
  uniform float reduced;
  float line(float d, float w) {
    float aa = clamp(.6*fwidth(d),.002,.06);
    return 1.-smoothstep(max(0.,w-aa),w+aa,abs(d));
  }
  float contact() {
    return step(0.,vClock.z)*(1.-smoothstep(0.,12.,vClock.z))*(1.-.8*reduced);
  }`,hb=jc+Ec+`
  void main() {
    ${Qp}
    vLocal = position.xz*extent.xy;
    p += side*vLocal.x+basis.zw*vLocal.y;
    vWorld = vec3(p.x,${Ke+.013},p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,mb=tf+`
  void main() {
    float w = vExtent.x, span = vExtent.y, trap = vExtent.z;
    float x = abs(vLocal.x), z = vLocal.y;
    float edge = min(w-x,min(z,span-z));
    float locked = step(0.,vClock.y);
    float t = clamp(vClock.y,0.,1.);
    float hit = contact();
    vec3 hue = lightOf(locked,trap);

    // The live knight's cut has paired fangs and a split spine. Both
    // stay distinguishable when colour or movement cues are unavailable.
    float fang = mod(z+.8*x,2.)-1.;
    float teeth = (line(fang,.036)+trap*line(fang+.22,.032)) *
      smoothstep(.22,.62,x/w)*(1.-smoothstep(.8,.95,x/w));
    float spine = line(x-.115*trap,.016+.023*locked);
    float rim = line(edge,.033+.026*locked);
    float bevel = exp(-max(0.,edge)*10.);
    float front = z+.75*x-t*(span+.75*w);
    float sweep = (1.-reduced)*locked*(1.-step(1.,t))*exp(-abs(front)*5.);
    float shine = rim+.77*teeth+.46*spine;
    float seam = exp(-x*6.);
    float heat = .18+.39*locked+.34*t;
    vec3 col = hue*(.068*heat+.28*bevel+heat*shine+.35*seam*heat+.64*sweep);
    col += vec3(1.3,.85,.5)*(sweep*.74+hit*(seam+.28*bevel));
    float alpha = .12+.17*heat+.16*bevel+.76*shine+.48*sweep+.36*hit*seam;
    if (dot(vWorld.xz,vWorld.xz) > ${Ze*Ze}) discard;
    gl_FragColor = vec4(col,min(.96,alpha)*vExtent.w);
    ${ge}
  }`,vb=jc+Ec+`
  void main() {
    ${Qp}
    vLocal = position.xz*vec2(1.46,3.69);
    p += side*vLocal.x-basis.zw*.42;
    vWorld = vec3(p.x,vLocal.y,p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,gb=tf+`
  void main() {
    vec3 view = normalize(cameraPosition-vWorld);
    vec2 shift = vec2(dot(view.xz,vec2(vBasis.w,-vBasis.z)),view.y)*.24;
    float face = smoothstep(-.08,.46,dot(view.xz,vBasis.zw));
    float trap = vExtent.z;
    float x = abs(vLocal.x), y = vLocal.y;
    float d = length(vec2(x+.56,max(0.,y-1.73)))-1.56;
    float inside = 1.-smoothstep(-.03,.0,d);
    float locked = step(0.,vClock.y);
    vec3 hue = lightOf(locked,trap);
    float hit = contact();

    vec2 p = vLocal-vec2(0.,1.62)+shift;
    float r = length(p);
    float spin = (1.-reduced)*vClock.x*.035;
    vec2 sun = vec2(cos(spin),sin(spin));
    float flare = pow(max(0.,dot(sun,p)/max(.001,r)),8.);
    float disc = abs(r-.721);
    float halo = exp(-disc*7.)*(.32+.6*flare);
    float ring = line(disc,.016)*(.44+.47*flare);
    float crown = line(abs(y-3.12)+1.72*x-.32,.024);
    float facet = abs(mod(y+1.65*d,.66)-.33);
    float cut = line(facet,.017)*line(d+.11,.058);
    float etch = line(d,.025)+.4*line(d+.163,.011)+.72*crown+.72*cut;
    float mist = exp(-abs(d)*9.);
    vec3 glass = vec3(.014,.027,.055)*smoothstep(.67,.93,r);
    vec3 col = glass+hue*(.27*mist+.52*halo+.44*etch+hit*mist);
    col += mix(silver,vec3(1.,.83,.42),locked)*(.6*etch+ring);
    float alpha = inside*.89+mist*.34+etch+ring;
    // Keep rear-facing panes from covering the player's silhouette.
    gl_FragColor = vec4(col,min(.96,alpha)*vExtent.w*mix(.08,1.,face));
    ${ge}
  }`,xb=jc+ef+`
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    float id = mod(float(gl_InstanceID),${Jp}.);
    vec3 seed = fract((id+.5)*vec3(.618034,.32472,.75488));
    vec2 side = vec2(basis.w,-basis.z);
    float signX = mod(id,2.)*2.-1.;
    float age = clock.z/60.;
    vec3 tint = lightOf(1.,extent.z);
    vec3 p = vec3(basis.x,.02,basis.y);
    bool broken = extent.z < 0.;
    if (!broken && id<2.) {
      float rise = 1.-exp(-age*15.);
      p.xz += basis.zw*(position.x+1.)*.5*extent.y;
      p.xz += side*(signX*(.045+rise*.13)+position.z*.05);
      p.y += .79+rise*.48+position.y*.124+signX*.66*position.x;
      vLight = vec4(tint+vec3(.82,.64,.41),.92*(1.-smoothstep(.02,.2,age)));
    } else {
      float fade = 1.-smoothstep(.045,broken ? .56 : .43,age);
      float scale = (.053+.31*seed.z*seed.z)*fade;
      float angle = 6.28*seed.y+age*(seed.z-.5)*22.;
      vec2 chip = mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*
        vec2(position.x,position.y*.17)*scale;
      float drift = (1.+1.82*seed.z)*age;
      if (broken) {
        tint = silver;
        p.xz += side*signX*(.48+.55*seed.x+drift*.56)-basis.zw*(.42-age*seed.y);
        p.y += 2.86*seed.y+age*(2.*seed.z-10.*age);
      } else {
        p.xz += basis.zw*extent.y*seed.x+side*signX*drift;
        p.y += age*(1.94+5.7*seed.y-10.*age);
      }
      p.xz += side*chip.x+basis.zw*position.z*scale*.14;
      p.y += chip.y;
      float glint = .28+.6*abs(position.z)+.18*position.y+.38*sin(angle)*sin(angle);
      vLight = vec4(tint*glint+vec3(.19*seed.x),fade);
    }
    vWorld = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,yb=`
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    if (vWorld.y < .006) discard;
    gl_FragColor = vLight;
    ${ge}
  }`;function tn(t,e,i,a,r,o,l=1){let s=l>1,n=new _t,c=s?[-1,0,0,1,0,0,0,1,0,0,0,1,0,-1,0,0,0,-1]:[-1,0,0,-1,0,1,1,0,1,1,0,0];n.setAttribute("position",new ye(c,3)),n.setIndex(s?[0,3,2,0,4,3,0,5,4,0,2,5,1,2,3,1,3,4,1,4,5,1,5,2]:[0,1,2,2,3,0]);let[u,d,p]=["basis","extent","clock"].map(w=>{let y=new ot(new Float32Array(16),4,!1,l);return n.setAttribute(w,y.setUsage(xt)),y}),f=new Le({vertexShader:a,fragmentShader:r,uniforms:{reduced:o},transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0}),h=new Ae(n,f);h.name=e,h.frustumCulled=!1,h.renderOrder=i,t.add(h);let m=0;function v(w,y,k,b,M,P,z){let{x:S,z:L,width:C}=w.lane;u.setXYZW(m,S,L,y,k),d.setXYZW(m,C,b,w.broken?-1:w.trap?1:0,z),p.setXYZW(m,M-w.show,(M-w.lock)/Math.max(1,w.at-w.lock),P,M-w.until),m++}function g(){h.visible=!!m,n.instanceCount=m*l,m&&(u.needsUpdate=d.needsUpdate=p.needsUpdate=!0),m=0}function x(){h.removeFromParent(),f.dispose(),n.dispose()}return{add:v,flush:g,dispose:x}}function wb(t){let e={value:0},i=tn(t,"Morrow recall portals",20,vb,gb,e),a=tn(t,"Morrow recalled attacks",22,hb,mb,e),r=tn(t,"Morrow recall splinters",23,xb,yb,e,Jp);function o(){i.flush(),a.flush(),r.flush()}function l(n,c){let u=n.foe.mind.perfect;if(!u||u.frame>=u.end)return o();e.value=c?1:0;let{frame:d,beats:p}=u,f=J.smoothstep;for(let h=p.length-1;h>=0;h--){let m=p[h],v=m.lane;if(!v||d<m.show||d>=m.until+34)continue;let g=v.endX-v.x,x=v.endZ-v.z,w=Math.hypot(g,x);if(w<.001)continue;let y=d-(m.broken?m.show:m.pulse??-100);if(!c&&y>=0&&y<(m.broken?34:26)&&r.add(m,g/w,x/w,w,d,y,1),m.broken||d>=m.until+12)continue;let k=f(d,m.show-1,m.show+7)*(1-f(d,m.until,m.until+12));a.add(m,g/w,x/w,w,d,y,k);let b=!1;for(let M=0;M<p.length;M++){let P=p[M],z=P.lane;h===M||!z||P.broken||d<P.show||d>P.until||(M<h||d>m.until)&&Math.hypot(v.x-z.x,v.z-z.z)<.28&&(b=!0)}b||i.add(m,g/w,x/w,w,d,y,k)}o()}function s(){i.dispose(),a.dispose(),r.dispose()}return o(),{update:l,reset:o,dispose:s}}var bb=`
  attribute vec4 mark;
  varying vec2 vLocal;
  varying float vIndex;
  void main() {
    vIndex = float(gl_InstanceID) - 1.;
    vec2 axis = mark.zw;
    vec2 right = vec2(axis.y,-axis.x);
    vLocal = position.xy * vec2(2.08,3.75);
    vec2 at = mark.xy - axis * .95 + right * vLocal.x;
    gl_Position = projectionMatrix * viewMatrix * vec4(at.x,3.75+vLocal.y,at.y,1.);
    if (cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
  }`,kb=`
  varying vec2 vLocal;
  varying float vIndex;
  uniform float uRise, uLock, uClose, uTime, uReduced, uTurn;
  float ink(float d, float size) {
    float w = max(.002,.58*fwidth(d));
    return 1.-smoothstep(size-w,size+w,abs(d));
  }
  void main() {
    float t = uTime*(1.-uReduced);
    float height = .44-.73*abs(vIndex);
    vec2 p = vLocal-vec2(0.,height);
    float open = uRise * (1.-uClose);
    float radius = mix(.11,.76,open);
    float r = length(p);
    vec2 n = p / max(.001,r);
    float a = atan(n.y,n.x);
    float d = r-radius;
    float flare = pow(max(0.,dot(n,vec2(-.6,.8))),12.);
    float penumbra = exp(-abs(d)*5.);
    float plasma = .52+.21*cos(a*13.-t*2.)+.11*sin(a*38.+t*3.)+.13*cos(a*57.-t*4.);
    float disk = smoothstep(-.026,.008,d);
    float rim = ink(d,.014)*(.42+flare);
    float ring = ink(d-.15,.008)*smoothstep(.22,.32,sin(a*4.+t));
    float teeth = ink(d-.23,.044)*smoothstep(.92,.99,cos(a*64.+t*1.7));
    float arc = ink(d-.32,.006)*smoothstep(.11,.14,cos(a*2.+t*.58));
    float shard = abs(p.x)+abs(d-.36)*.38;
    float diamond = ink(shard-.064,.009)*step(.02,p.y);
    vec3 gold = mix(vec3(1.,.34,.062),vec3(.1,.52,1.),uTurn);
    vec3 pearl = vec3(1.,.85,.64);
    vec3 fire = mix(vec3(.81,.043,.017),vec3(.074,.27,.86),uTurn);
    float haze = exp(-abs(d)*2.2);
    vec3 col = fire*(haze*.34+plasma*penumbra*1.21);
    col += gold*exp(-abs(d)*29.)*(plasma+.54+4.*flare);
    col *= disk;
    col += pearl*(rim*3.2+.84*ring+.7*teeth+.56*arc+diamond*1.3);
    col += pearl*exp(-length(p-radius*vec2(-.6,.8))*17.)*2.7;
    float x = abs(p.x);
    float shaft = exp(-x*7.)*(.13+.24*uLock);
    float ray = ink(x,.009)*(.23+uLock);
    float streak = exp(-abs(p.y)*66.)*exp(-x*1.5);
    col += (gold*shaft + pearl*ray) * disk;
    col += pearl*streak*(.28+uLock);
    // Fine sparks hanging underneath the corona brighten on the chime.
    float cell = floor(p.x*32.);
    float seed = fract(sin(cell*7.157)*591.);
    float mote = fract(seed*71.+p.y*.52-t*(.17+.21*seed));
    float dust = exp(-mote*27.-abs(fract(p.x*32.)-.5)*5.);
    col += gold*(.6+uLock)*dust*step(p.y,.0)*disk*exp(-x);
    float fade = (1.-smoothstep(1.25,2.07,x))*(1.-smoothstep(2.6,3.74,abs(vLocal.y)));
    float alpha = clamp(haze*2.1+.43*exp(-x*1.7)+.85*(1.-disk)+2.*ray+streak+dust,0.,1.);
    gl_FragColor = vec4(col,alpha*fade*smoothstep(.0,.28,open));
    ${ge}
  }`;function zb(t,e){let i=new _t;i.setAttribute("position",new ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let a=new ot(new Float32Array(12),4).setUsage(xt);i.setAttribute("mark",a),i.instanceCount=3;let r={uTime:e.uTime,uTurn:e.uInversion,uRise:{value:0},uLock:{value:0},uClose:{value:0},uReduced:{value:0}},o=new Le({vertexShader:bb,fragmentShader:kb,uniforms:r,transparent:!0,depthWrite:!1,side:$e});o.forceSinglePass=!0;let l=new Ae(i,o);l.name="False Reflection eclipses",l.frustumCulled=!1,t.add(l);function s(){e.uShadow.value=0,l.visible=!1}function n(u,d,p){let f=d?.stage,h=d?.progress,m=e.uShadow;if(m.value=d?f==="vanish"?J.smoothstep(h,0,1):1:Math.max(0,m.value-u*2.7),l.visible=!!d&&f!=="vanish",!!l.visible){r.uReduced.value=p?1:0,r.uRise.value=f==="rise"?J.smoothstep(h,0,.88):1,r.uLock.value=f==="commit"?h:f==="strike"?1:0,r.uClose.value=f==="strike"?J.smoothstep(h,0,1):0;for(let v=0;v<3;v++){let{startX:g,startZ:x,yaw:w}=d.points[v];a.setXYZW(v,g,x,Math.sin(w),Math.cos(w))}a.needsUpdate=!0}}function c(){l.removeFromParent(),i.dispose(),o.dispose()}return s(),{update:n,reset:s,dispose:c}}var af=3,Zn=4,qu=af+Zn,rf=112,Xn=28,Mb=-2,Pb=-1,Sb=0,_b=1,$u={fracture:2,reversal:3,vanish:4},Kn=[.86,1.04,.62],Cb=`
  attribute vec4 mark;
  attribute vec2 phase;
  attribute vec4 chip;
  attribute vec3 body;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vGlass;

  mat2 turn(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
  }

  void main() {
    float kind = mark.w;
    float t = phase.x;
    bool signal = kind == 0. || kind == 1.;
    bool shatter = kind == 2. || kind == 3.;
    vec3 p = position;
    vGlass = vec4(kind,t,phase.y,chip.w);
    vLocal = p.xz;
    if (chip.w == 0.) {
      if (cameraPosition.y < 0.) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      if (signal) {
        vLocal = vec2(.77*p.x,.82+1.28*p.z);
        p.xz = turn(-mark.z)*vLocal;
      } else {
        p.xz *= shatter ? 1.72 : 1.22;
      }
      p.y = ${Ke+.011};
    } else {
      if (signal || kind == -2. || (!shatter && gl_VertexID >= ${6+6*Xn})) {
        gl_Position = vec4(2.,2.,2.,1.);
        return;
      }
      float a = chip.x+dot(mark.xy,vec2(.63,.41));
      float speed = chip.y;
      float seed = chip.z;
      float spin = a+(.5-seed)*t*21.;
      p.yz = turn(spin)*p.yz;
      p.xy = turn(t*(4.+speed*7.)-a)*p.xy;
      p.xz = turn(a*7.+spin)*p.xz;
      vec2 direction = vec2(cos(a),sin(a));
      if (shatter) {
        float time = t*(kind == 3. ? ${Kn[1]} : ${Kn[0]});
        float impulse = 1.-exp(-4.1*time);
        float lift = kind == 3. ? 1.52 : .35;
        p *= 1.-smoothstep(.36,1.,t);
        p += body;
        p.xz += direction*impulse*(.28+1.86*speed);
        p.y += time*(lift+2.6*seed-4.9*time);
        vGlass.z *= 1.-smoothstep(.28,1.,t);
      } else {
        bool sinking = kind == 4.;
        float rise = sinking ? 1.-t : t;
        float progress = clamp((rise-.22*seed)/.78,0.,1.);
        p *= .66;
        p.xz += direction*(.27+.46*speed+.17*progress);
        p.y += (.43+.97*seed)*progress;
        vGlass.z *= smoothstep(0.,.12,progress)*(1.-smoothstep(.42,1.,progress));
      }
    }
    p.xz += mark.xy;
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,Lb=`
  uniform samplerCube uSky;
  uniform float uReduced;
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vGlass;
  const vec3 ice = vec3(.35,.74,1.2);
  const vec3 pearl = vec3(1.3,1.12,.91);
  const vec3 amber = vec3(1.7,.62,.11);

  float line(float d, float width) {
    float aa = min(.04,.52*fwidth(d));
    return 1.-smoothstep(max(0.,width-aa),width+aa+.003,abs(d));
  }

  // A single continuous vein under the true knight. The missing middle
  // and displaced tips on a false image must still read in monochrome.
  vec4 fissure(vec2 p, float truth, float t) {
    float z = p.y;
    float cut = abs(fract(1.37*z+.25)-.5)-.25;
    float x = p.x+.21*cut+.036*(abs(fract(z*3.6)-.5)-.25);
    x += (1.-truth)*.135*smoothstep(.48,1.,z);
    float span = smoothstep(-.14,.04,z)*(1.-smoothstep(1.76,1.96,z));
    float gap = smoothstep(.43,.56,z)*(1.-smoothstep(1.,1.12,z));
    float on = span*(1.-gap*(1.-truth));
    float vein = line(x,.023+.018*truth)*on;
    float glow = exp(-abs(x)*13.)*on;
    // Leave negative space around the facet so it survives glints and
    // the floor reflection at a grazing angle, even without color.
    float tip = abs(p.x)+.52*abs(z-1.48);
    float jewel = truth*(line(tip-.215,.021)+.9*(1.-smoothstep(.057,.088,tip)));
    float socket = truth*(1.-smoothstep(.24,.34,tip));
    vein *= 1.-socket;
    glow *= 1.-socket;
    float sweep = 1.75*smoothstep(.0,.85,t);
    float gleam = exp(-abs(z-sweep)*9.)*truth*(1.-uReduced);
    float flash = exp(-abs(p.x)*4.5-abs(z-.08)*16.)*truth;
    float contact = line(z-.08,.028)*exp(-abs(p.x)*4.4)*truth;
    vec3 tint = mix(ice,amber,truth);
    float core = max(vein,max(jewel,contact));
    vec3 col = tint*(.45*glow+.57*flash+.33*core);
    col += mix(ice,pearl,truth)*core*(.68+.91*gleam+.76*truth);
    float alpha = core+.56*glow+flash*.72+.23*exp(-tip*7.)*truth;
    return vec4(col,min(1.,alpha+.82*socket)*mix(.65,1.,truth));
  }

  vec4 ripple(vec2 p, float kind, float t) {
    float r = length(p);
    float pulse = mix(t*(2.-t),.68,uReduced);
    float reach = kind == -2. ? 1.-pulse : pulse;
    float front = r-.89*reach;
    float rim = line(front,.017);
    float veil = exp(-abs(front)*15.);
    float halo = exp(-r*5.);
    vec3 tint = kind == 3. ? amber : ice;
    float fade = (1.-smoothstep(.38,1.,t));
    if (kind < 0.) fade *= smoothstep(.0,.09,t);
    float light = .46*veil+.67*rim+halo;
    return vec4(tint*light+.34*pearl*rim,min(.91,light)*fade);
  }

  void main() {
    float kind = floor(vGlass.x+.5);
    float t = vGlass.y;
    if (vGlass.w > 0.) {
      if (vPoint.y <= 0.) discard;
      vec3 n = normalize(cross(dFdx(vPoint),dFdy(vPoint)));
      vec3 ray = reflect(normalize(vPoint-cameraPosition),n);
      float glint = pow(max(0.,dot(ray,vec3(-.36,.63,.68))),12.);
      float shine = pow(abs(dot(n,vec3(.43,.84,.33))),8.);
      vec3 tint = kind == 3. ? amber : ice;
      vec3 col = textureCube(uSky,ray).rgb*.73+tint*(.055+.4*shine+.19*vGlass.w);
      col += pearl*(2.3*glint+.82*exp(-t*9.));
      gl_FragColor = vec4(col,.92*smoothstep(.0,.06,vPoint.y));
    } else {
      if (dot(vPoint.xz,vPoint.xz) > ${Ze*Ze}) discard;
      if (kind == 0. || kind == 1.) gl_FragColor = fissure(vLocal,kind,t);
      else gl_FragColor = ripple(vLocal,kind,t);
    }
    gl_FragColor.a *= vGlass.z;
    ${ge}
  }`;function Ab(){let t=new _t,e=vt(7408),i=[-1,0,-1,-1,0,1,1,0,1,1,0,1,1,0,-1,-1,0,-1],a=Array(18).fill(0),r=Array(24).fill(0);for(let o=0;o<rf;o++){let l=.04+1.84*(o*.618034%1),s=1-Math.min(1,Math.abs(l-1.4)*3),n=l<.89?.096:l>1.64?.11:.21+.15*s,c=o%2?.15:-.15,u=(e()*2-1)*n+(l<.89?c:0),d=(e()*2-1)*.16,p=e(),f=.036+.13*p*p,h=o*2.399963+e()*.51,m=e(),v=e(),g=[0,f,0],x=[-f*.5,0,0],w=[.16*f,-f*.8,.1*f],y=[.35*f,-.2*f,.28*f];i.push(...g,...x,...w,...g,...w,...y);for(let k=0;k<6;k++)r.push(h,m,v,.01+.99*p),a.push(u,l,d)}return t.setAttribute("position",new ye(i,3)),t.setAttribute("body",new ye(a,3)),t.setAttribute("chip",new ye(r,4)),t.setAttribute("mark",new ot(new Float32Array(qu*4),4).setUsage(xt)),t.setAttribute("phase",new ot(new Float32Array(qu*2),2).setUsage(xt)),t}function Rb(t){let e=Ab(),{mark:i,phase:a}=e.attributes,r={uSky:{value:t.environment},uReduced:{value:0}},o=new Le({vertexShader:Cb,fragmentShader:Lb,uniforms:r,transparent:!0,depthWrite:!1,side:$e});o.forceSinglePass=!0;let l=new Ae(e,o);l.name="False Reflection glass",l.frustumCulled=!1,l.renderOrder=4,t.add(l);let s=new Float32Array(Zn*4),n;function c(){n=e.instanceCount=0,l.visible=!1}function u(f,h,m="fracture"){n===Zn&&(s.copyWithin(0,4),n--);let v=n++*4;s[v]=f,s[v+1]=h,s[v+2]=$u[m],s[v+3]=0}function d(f,h,m){if(!h&&!n)return c();let v=h?.stage,g=h?.progress??0,x=0,w=0;if(v==="vanish")i.setXYZW(x,h.origin.x,h.origin.z,0,Mb),a.setXY(x++,g,1);else if(h){let k=v==="rise",b=v==="strike"?1-J.smoothstep(g,.55,1):1;for(let M=0;M<af;M++){let{x:P,z,yaw:S}=h.points[M];i.setXYZW(x,P,z,S,k?Pb:M===h.real?_b:Sb),a.setXY(x++,k||v==="read"?g:1,h.points[M].spent?0:b)}k&&(w=Xn)}let y=0;for(let k=0;k<n*4;k+=4){let b=s[k+2],M=s[k+3]+f/Kn[b-2];if(M>=1)continue;let P=y++*4;s[P]=s[k],s[P+1]=s[k+1],s[P+2]=b,s[P+3]=M,i.setXYZW(x,s[P],s[P+1],0,b),a.setXY(x++,M,1),w=Math.max(w,b===$u.vanish?Xn:rf)}n=y,e.instanceCount=x,l.visible=x>0,l.visible&&(r.uReduced.value=m?1:0,e.setDrawRange(0,6+(m?0:6*w)),i.needsUpdate=a.needsUpdate=!0)}function p(){l.removeFromParent(),e.dispose(),o.dispose()}return c(),{update:d,burst:u,reset:c,dispose:p}}var Tb=`
  attribute vec4 mark;
  attribute vec3 extent;
  attribute float phantom;
  varying float vPhantom;
  varying vec2 vPoint;
  varying vec2 vLocal;
  varying vec3 vExtent;
  void main() {
    vExtent = extent;
    vPhantom = phantom;
    vLocal = position.xz * extent.xy;
    vec2 forward = mark.zw;
    vec2 right = vec2(forward.y,-forward.x);
    vPoint = mark.xy + right*vLocal.x + forward*vLocal.y;
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint.x,${Ke+.006},vPoint.y,1.);
  }`,Fb=`
  uniform float uCommit, uStrike, uReduced;
  varying float vPhantom;
  varying vec2 vPoint;
  varying vec2 vLocal;
  varying vec3 vExtent;
  float line(float d, float width) {
    float aa = min(.06,.6*fwidth(d));
    return 1.-smoothstep(max(0.,width-aa),width+aa+.003,abs(d));
  }
  void main() {
    float x = abs(vLocal.x), z = vLocal.y;
    float side = vExtent.x-x;
    float edge = min(side,min(z,vExtent.y-z));
    float rim = line(edge,.028);
    float bevel = exp(-edge*12.);
    float inset = line(side-.115,.009)*smoothstep(.06,.41,edge+min(z,vExtent.y-z));
    float strength = smoothstep(.0,.24,uCommit);
    float heat = .38*uCommit+.62*uStrike;
    float spread = mix(smoothstep(-.18,.04,uCommit-z/vExtent.y),1.,uReduced);

    // A pair of glints runs down the edges first. The cut between them
    // reaches the locked target at contact, even on a shortened lane.
    float along = z-vExtent.z*uStrike;
    float front = along+.24*side*(1.-smoothstep(.67,1.,uStrike));
    float glow = exp(-abs(front)*5.);
    float sweep = line(front,.035);
    float moving = (1.-uReduced)*smoothstep(0.,.14,uStrike);
    float flash = moving*(glow*(.19+.72*bevel)+sweep*(.34+.6*bevel));
    float lip = rim*(.53+.44*heat)+inset*(.13+.25*heat);
    vec3 garnet = vec3(.44,.005,.014);
    vec3 ember = mix(vec3(1.2,.036,.025),vec3(1.86,.46,.065),heat);
    vec3 col = garnet*(.09+.22*bevel+.24*heat*bevel);
    col += ember*(lip+.14*bevel)+vec3(1.82,.93,.42)*flash;
    float alpha = .055+.16*bevel+lip+flash;
    if (dot(vPoint,vPoint) > ${Ze*Ze}) discard;
    float dissolve = 1.-smoothstep(.0,.42,uStrike);
    float echo = mix(.2,.65,1.-smoothstep(.15,.82,z/vExtent.z))*dissolve;
    float opacity = mix(1.,echo,vPhantom);
    gl_FragColor = vec4(col,strength*min(.95,alpha)*(.45+.55*spread)*opacity);
    ${ge}
  }`;function Ib(t){let e=new _t,i=new ot(new Float32Array(12),4).setUsage(xt),a=new ot(new Float32Array(9),3).setUsage(xt);e.setAttribute("position",new ye([-1,0,0,-1,0,1,1,0,1,1,0,0],3)),e.setIndex([0,1,2,2,3,0]),e.setAttribute("mark",i),e.setAttribute("extent",a);let r=new ot(new Float32Array(3),1).setUsage(xt);e.setAttribute("phantom",r),e.instanceCount=3;let o={uCommit:{value:0},uStrike:{value:0},uReduced:{value:0}},l=new Le({vertexShader:Tb,fragmentShader:Fb,uniforms:o,transparent:!0,depthWrite:!1}),s=new Ae(e,l);s.name="False Reflection lanes",s.renderOrder=2,s.frustumCulled=!1,t.add(s);function n(){s.visible=!1}function c(d,p,f){let h=p?.stage==="strike";if(!h&&p?.stage!=="commit")return n();s.visible=!0,o.uCommit.value=h?1:p.progress,o.uStrike.value=h?p.progress:0,o.uReduced.value=f?1:0;for(let m=0;m<e.instanceCount;m++){let{startX:v,startZ:g,yaw:x,halfWidth:w,length:y,targetDistance:k}=p.points[m];i.setXYZW(m,v,g,Math.sin(x),Math.cos(x)),a.setXYZ(m,w,y,k),r.setX(m,+(m!==p.real))}i.needsUpdate=a.needsUpdate=r.needsUpdate=!0}function u(){s.removeFromParent(),e.dispose(),l.dispose()}return n(),{update:c,reset:n,dispose:u}}var c6=Xu.find(t=>t.id==="morrow").name,Db=[...Sh,"music_victory","hero_swing","hero_swing_heavy","dash","evade","block","parry","land","hit_boss","hit_boss_heavy","armor_ring","hit_hero","boss_swing","sk_spin","sk_skyfall","sk_trinity_charge","sk_trinity_split","sk_trinity_cut","sk_trinity_dive","sk_trinity_slam"];function jb(t,e,i){let a,r,o,l=!1,s=!1;function n(){if(s||l||!t.audible||!t.levels.effects)return;a||(r=t.ctx.createGain(),o=t.ctx.createStereoPanner?.(),r.connect(o??t.effects),o?.connect(t.effects),a=cd(t.ctx,r,t.voices,async g=>{let x=await t.sampleFile(g);return x&&(s=!0,t.clips?.set("morrow_step_return",[x])),x})),l=!0;let v=a.prepare("light");return Promise.resolve(v).finally(()=>{l=!1})}function c(v,g){if(!a||!t.audible||!t.levels.effects||t.voices.size>=22)return;let x=t.ctx.currentTime;r.gain.setTargetAtTime?r.gain.setTargetAtTime(v,x,.006):r.gain.value=v,o&&(o.pan.setTargetAtTime?o.pan.setTargetAtTime(g,x,.006):o.pan.value=g),a.play("light")}function u(v,g){let x=g.actor[g.foot]??g;i.step(x,!1);let w=x.x-v.x,y=x.z-v.z,k=Math.hypot(w,y),b=e.matrixWorld.elements;c(.68/(1+.026*k*k),.65*(w*b[0]+y*b[2])/Math.max(2.5,k))}let d=v=>c(.79,.84*Math.sign(v)*e.matrixWorld.elements[0]),p;function f(v){if(!v||v.done||v.time<v.timing.walkAt||v.time>=v.timing.cross)return;let g=(v.time-v.timing.turnAt)/1.0667,x=Math.floor((g-.2)*2);p!=null&&x>p&&c(.86/(1+v.distance*.125),x%2?-.1:.1),p=x}function h(){p=void 0,a?.reset()}function m(){h(),r?.disconnect(),o?.disconnect(),r=o=a=null,l=s=!1}return{prepare:n,step:u,answer:d,departure:f,reset:h,dispose:m}}function Eb(t){function e(n,c,u,d=0){t.audible&&t.levels.effects&&t.hall.play(n,c,u,d)}let i=vt(19507),a=0,r=0,o=!1;function l(){e("crack",.072,.91+.18*i(),.32*i()-.16)}function s(n,c){if(!n?.active){a=r=0,o=!1;return}if(c<=0||o)return;let{distance:u,stress:d,falling:p,cleared:f,onBridge:h}=n;if(p||h&&!f&&d>=1){o=!0,e("collapse",.19,.96);return}if(!h||f)return;d<.2&&(r=0);let m=d>=.78?2:d>=.48?1:0;m>r?(r=m,a=Math.max(a,u+.87),e("crack",m===1?.14:.2,m===1?.85:.67)):a===0?(a=u+.87,e("crack",.145,1)):u>=a&&(a=u+1.27+.65*i(),e("scatter",.05+.025*i(),.76+.44*i(),.66*i()-.33))}return{update:s,step:l}}function Bl(t,e){return Math.atan2(e.x-t.x,t.z-e.z)}function Ol(t,e,i,a,r){let o=Math.hypot(e.x,e.z);if(o&&o+a>r){let l=Math.atan2(-e.x,e.z),s=(o**2+a**2-r**2)/(2*o*a),n=Math.acos(J.clamp(s,-1,1));i=l+J.clamp(ic(l,i),-n,n)}t.x=e.x+a*Math.sin(i),t.z=e.z-a*Math.cos(i)}var Or=1.9;function Wb(t,e,i,a,r,o){let l=a*4.7*Math.max(0,1.86-r),s={x:t.x+l*Math.sin(t.yaw),z:t.z+l*Math.cos(t.yaw)};ud(s,o);let n=ic(i,Bl(t,e))<0?-1:1,c=i+n*.46,u={x:s.x+5*Math.sin(c),z:s.z-5*Math.cos(c)};if(Math.hypot(u.x,u.z)<=o)return u;let d=s.x*Math.cos(i)+s.z*Math.sin(i)>0?-1:1,p=i+d*.58,f=s.x*Math.sin(p)-s.z*Math.cos(p),h=s.x*Math.cos(p)+s.z*Math.sin(p),m=Math.sqrt(Math.max(0,o**2-h**2))-f;return Ol(u,s,p,J.clamp(m,Or,5),o),u}function Bb(t,e,i){let a={x:0,y:0,z:0,yaw:0,opacity:0},r=0,o=null,l=null;function s(d){r=d?.appearance??0,l=d?.previous??null,o=d?.landing?{...d.landing}:null,d&&Object.assign(a,d.image)}function n(){return{appearance:r,previous:l,landing:o&&{...o},image:{...a}}}function c(d,p){let f=1.95*(1-2*J.smoothstep(e.x,5,9));a.x=e.x+d+f,a.z=-e.z-p,a.yaw=Math.PI-e.yaw,ud(a,t)}function u(d,p,f,h,m,v){let g=J.smoothstep(p,1.29,1.49);if(!g&&!o&&!d&&l!==null)return a.opacity=r,a;let x=a.x,w=a.z,y=g===1&&!o||!g&&o,k=l!==null&&d>0&&!y&&(!g||v);(g<1||!o)&&c(f,h),g?(o??=Wb(e,a,i.yaw,v?0:m,p,t),a.x=J.lerp(a.x,o.x,g),a.z=J.lerp(a.z,o.z,g)):o=null;let b=Yc(e,a),M=Bl(e,a),P=ic(l??M,M),z=(v?4.75:8.5)*d;if(k&&Math.abs(P)>z?Ol(a,e,l+Math.sign(P)*z,Math.max(Or,b*Math.cos(P)),t):b<Or&&Ol(a,e,M,Or,t),k&&!g){let S=Math.hypot(a.x-x,a.z-w),L=d*11;S>L&&(a.x=J.lerp(x,a.x,L/S),a.z=J.lerp(w,a.z,L/S),Yc(e,a)<Or&&Ol(a,e,Bl(e,a),Or,t))}return l=Bl(e,a),g&&(a.yaw=Ch(a,e)),g===1&&(o.x=a.x,o.z=a.z),r=Math.min(1,Math.max(r+d*2,(12.5-e.z)/2)),a.opacity=r,a}return{update:u,reset:s,snapshot:n,image:a}}var Ob={floor:[0,3.15,10.6,0,2.57,-6],bridge:[0,2.55,34,0,3,0],overlook:[9,15,19,0,1,0],wide:[15.3,7.3,15.3,0,2.2,0],reverse:[0,4,-11,0,2.7,9]},il=12.06,Xr=1.87,Gu=Math.sqrt(il*il-Xr*Xr);function qb(t,e,i){let a=t.x+e,r=t.z+i;if(r>=Gu&&(Math.abs(a)<=Xr||t.z>=Gu&&Math.abs(t.x)<=Xr))t.x=J.clamp(a,-Xr,Xr),t.z=Math.min(r,aa-.6);else{let o=il/Math.max(Math.hypot(a,r),il);t.x=a*o,t.z=r*o}}function $b(t){let e,i,a,r,o,l;function s(d){let[p,f,h,m,v,g]=Ob[d];r=m,o=v,l=g,e=Math.atan2(p-m,h-g),a=Math.hypot(p-m,f-v,h-g),i=Math.asin((f-v)/a),t.view?.enabled&&t.clearViewOffset(),t.fov=d==="wide"?68:54,t.updateProjectionMatrix()}function n(d,p){e-=.0052*d,i=J.clamp(i+.0045*p,-.06,1.47)}function c(d){a=J.clamp(a*Math.exp(.00125*d),2.65,36)}function u(){let d=Math.sin(e),p=Math.cos(e),f=a*Math.cos(i),h=Math.max(.4,o+a*Math.sin(i));if(h<19){let m=J.smoothstep(p,.91,.982),v=Math.max(m,J.smoothstep(h,15,19)),g=J.lerp(22.3,46,v),x=r*d+l*p,w=r*p-l*d;f=Math.min(f,Math.sqrt(g*g-w*w)-x)}t.position.set(r+f*d,h,l+f*p),t.lookAt(r,o,l),t.updateMatrixWorld()}return{select:s,orbit:n,zoom:c,update:u,snapshot:()=>({angle:e,pitch:i,distance:a}),restore(d){({angle:e,pitch:i,distance:a}=d)}}}var _o=13.2,Nu=aa+13,Gb={x:0,z:0};function Nb(t,e=!0){let i=$b(t.camera),a={x:0,y:0,z:34,yaw:Math.PI},r=Bb(il,a,t.look),o={x:0,y:0,z:0},l={x:0,y:0,z:0};function s(z){let S=z.x-a.x,L=z.z-a.z,C=Math.hypot(S,L),A=Math.min(.54,1.66/Math.max(.01,C));return l.x=z.x+L*A,l.z=z.z-S*A,l}let n={hero:a,boss:o,lock:null,events:[],visualTime:0},c,u,d=0,p=0,f=!1,h=1,m=_o;t.arenaLimit=Nu;function v(z,S,L=!1){if(c=z,u=null,c!=="walk")return i.select(z);delete a.fallTime,Object.assign(a,{x:0,y:0,z:34,yaw:Math.PI},S),e&&(u=l3(a.z)),rn(t.look),L?(t.kick=t.velocity=t.pull=t.trinity=t.offset=t.pitch=0,t.locked=!1,h=0,m=Math.max(_o,(t.boom??t.look.distance)+Math.hypot(a.x,a.z)+.5)):(t.reset(),t.look.yaw=Math.PI-a.yaw,h=1,m=_o),r.reset(),n.boss=o,n.lock=null,n.events=[],n.charging=!1,d=p=0,f=!1}function g(z,S){c==="walk"?jf(t.look,z,S):i.orbit(z,S)}function x(z){c==="walk"?t.dolly(z):i.zoom(z)}function w(z,S=Gb,L=4.45,C=0){if(c!=="walk")return i.update(),{player:null,image:null};let A=0;if(!u?.falling&&(S.x||S.z)){if(z){let{x:D,z:T}=a,I=S.x*z*L,j=S.z*z*L;u&&!u.cleared?(a.x+=I,a.z+=j):(qb(a,I,j),u?.cleared&&(a.z=Math.min(a.z,ft))),a.yaw=Math.atan2(S.x,S.z);let E=Math.hypot(a.x-D,a.z-T);A=E/z;let O=1-Math.min(1,.38*E/Math.max(.001,Math.hypot(d,p)));d*=O,p*=O,f=E>1e-4}}else if(f&&!u?.falling){let D=.48*Math.sin(a.yaw),T=.48*Math.cos(a.yaw),I=Math.min(1,z*1.48/Math.max(.001,Math.hypot(D-d,T-p)));d=J.lerp(d,D,I),p=J.lerp(p,T,I)}u&&A0(u,a,z)&&v("walk");let R=a.z<=ft?r.update(z,C,d,p,A,!!n.lock):null;n.visualTime+=z,n.boss=R??o;let _=S.target==="lock"?!n.lock:!!n.lock;return n.lock=R&&_?s(R):null,t.arenaLimit=Nu,t.follow(n,z),R&&(R.opacity*=t.bossVisibility(a,R)),{player:a,image:R}}let y={x:0,y:0,z:0};function k(z,S,L,C){let{stage:A,progress:R,entry:_,exit:D,reversed:T}=z,{smoothstep:I,lerp:j}=J,E=A==="rush",O=A==="through",B=A==="recover",H=A==="launch",X=Math.hypot(a.x-z.mark.x,a.z-z.mark.z),K=(E||A==="miss"?1-I(X,.6,1.75):1)*(A==="windup"?0:E?I(R,.08,.84):A==="miss"?1-I(R,0,.84):B?1-I(R,0,.78):1);if(!K)return;let F=H?I(R,0,.63):O||A==="exit"||B?1:0,Z=z.mark,N=!T&&(A==="exit"||B)?B?1-I(R,.36,.84):I(R,.38,1):0,$=O?J.clamp((R-.12)*1.32,0,1):0,G=4*$*(1-$),V=T?A==="exit"?1-I(R,0,1):B?0:1:1,le=K*V,ie=O?{x:j(_.x,D.x,$),z:j(_.z,D.z,$),y:1+G*3.15}:E||A==="miss"?a:Z,U=.36*(1-F);y.x=j(a.x,j(ie.x,S.x,U),le),y.z=j(a.z,j(ie.z,S.z,U),le),y.y=j(a.y,ie.y,le)-.68*N,n.hero=y;let te=z.yaw+Math.PI+1.22,ve=_.yaw+Math.PI,Pe=D.yaw+Math.PI,Q=fe=>Math.atan2(Math.sin(fe),Math.cos(fe)),se=H?0:O?$:1,be=te+F*j(Q(ve-te)*.64,Q(Pe-te)*.62,se),Te=n.lock?Math.atan2(l.x-a.x,l.z-a.z):Math.PI-t.look.yaw,Re=Te+Q(be-Te)*K;l.x=y.x+6*Math.sin(Re),l.z=y.z+6*Math.cos(Re),n.lock=n.boss=l;let We=t.camera.aspect<1.05?1.12:1;t.look.distance=j(L,We*(4.3+2.3*F+2.6*G+(1-V)*3),K),t.look.pitch=j(C,.08+.09*F,.92*K)}function b(z,S,L=!1,C){let{hero:A,unit:R,boss:_,foe:D}=z,{stage:T,locked:I,split:j,transit:E,execution:O,future:B}=D.mind;if(Object.assign(a,{x:A.x,y:A.y,z:A.z,yaw:A.yaw}),A0(u,a,S),n.boss=_,n.charging=z.charging,n.visualTime+=S,n.events=z.events,C&&!C.done)return(C.tier?xv:nv)(C,z,t,n,y,S),n.hero=a,{player:a,image:_};C&&(A.opacity=1),n.lock=R.locked||T==="turn"&&I||T==="step"||T==="awaken"?s(_):null,D.mind.rehearsal&&!z.combat.state.frame&&n.lock&&(t.look.yaw=Math.atan2(n.lock.x-a.x,a.z-n.lock.z));let H=D.mind.decision;if(H?.locked&&H.stage==="return"&&(n.lock=s(_)),E?.locked&&!D.present){let U=dt(E.entry),te=dt(E.exit),ve=E.stage==="enter"?0:E.stage==="exit"?1:J.smoothstep(E.progress,0,.86),Pe=Math.atan2(U.x-a.x,U.z-a.z),Q=Math.atan2(te.x-a.x,te.z-a.z)-Pe,se=Pe+Math.atan2(Math.sin(Q),Math.cos(Q))*ve;l.x=a.x+7*Math.sin(se),l.z=a.z+7*Math.cos(se),n.boss=n.lock=l}if(j){let U=j.yaw+J.clamp(.225*t.camera.aspect,.145,.225);l.x=a.x+5*Math.sin(U),l.z=a.z+5*Math.cos(U),n.boss=n.lock=l}let{distance:X,pitch:K}=t.look,F=Za(D.mind)?D.mind.final:null;if(F&&!n.charging&&!z.result){let U=J.smoothstep(D.clock-F.start,0,1.52),te=t.camera.aspect<1?.28:.227;y.x=a.x,y.z=a.z,y.y=a.y-Math.min(1.96,te*X)*U,n.hero=y,L||(t.look.pitch=J.lerp(K,Math.max(K,.29),U))}if(O&&R.locked&&!L&&k(O,_,X,K),E&&!L&&E.locked){let U=E.stage==="run"?J.smoothstep(E.progress,0,.88):E.stage==="land"?1-J.smoothstep(E.progress,.13,1):1;t.look.pitch=J.lerp(K,.15,U),t.look.distance=J.lerp(X,Math.max(4.3,X-.9),U)}if(j){let U=t.camera.aspect,te=Math.max(8.15,(U<1?6.92:9.85)/U),ve=j.stage==="vanish"?J.smoothstep(j.progress,0,.86):1;y.x=a.x,y.z=a.z,y.y=a.y-.35*(1-ve),n.hero=y;let Pe=j.stage==="strike"?J.smoothstep(j.progress,.35,1):0;t.look.distance=J.lerp(X,Math.max(X,te),ve*(1-Pe*.46)),t.look.pitch=J.lerp(K,J.clamp(K,.34,.47),ve*(1-Pe))}let Z=D.mind.perfect;if(Z){let{frame:U,end:te,yaw:ve}=Z,Pe=J.smoothstep(U,0,36)*(1-J.smoothstep(U,te-28,te)),Q=Math.max(1,.99/t.camera.aspect);if(t.look.distance=J.lerp(X,Math.max(X,Q*(L?12.9:11.5)),Pe),t.look.pitch=J.lerp(K,L?.58:.47,Pe),Z.locked){let se=Math.atan2(_.x-a.x,_.z-a.z)-ve,be=ve+Math.atan2(Math.sin(se),Math.cos(se))*J.smoothstep(U,te-28,te);l.x=a.x+6*Math.sin(be),l.z=a.z+6*Math.cos(be),n.lock=l}}let N=D.mind.aerial;if(N){let{frame:U,land:te,origin:ve,right:Pe}=N,Q=J.smoothstep(U,0,42),se=J.smoothstep(U,te+14,te+90),be=Q*(1-se),Te=L?1:N.gravity?J.smoothstep(U,N.strike-5,te-3):J.smoothstep(U,N.strike-19,N.burnAt+8),Re=L?0:.42*(1-Te),We=Math.max(1,.88/t.camera.aspect),fe=Math.atan2(Pe.z,Pe.x);if(y.x=J.lerp(a.x,ve.x+.24*(a.x-ve.x)+Re*Pe.z,be),y.z=J.lerp(a.z,ve.z+.24*(a.z-ve.z)-Re*Pe.x,be),y.y=J.lerp(a.y,a.y*(1-.6*Te)-1.34-.61*Te,be),n.hero=y,I){let _e=Math.atan2(l.x-a.x,a.z-l.z),je=fe+Math.atan2(Math.sin(_e-fe),Math.cos(_e-fe))*se;l.x=y.x+6*Math.sin(je),l.z=y.z-6*Math.cos(je),n.lock=l}let we=We*(L?16.6:I?9.6+3.65*Te:14.6);if(t.look.distance=J.lerp(X,Math.max(X,we),be),t.look.pitch=J.lerp(K,L?.74:.28+.56*Te,be),!N.gravity&&!L){let _e=J.smoothstep(U,N.draw,N.lock)*(1-J.smoothstep(U,N.strike-9,N.strike+16)),je=J.smoothstep(U,N.burnAt-9,N.burnAt+33)*(1-J.smoothstep(U,te-50,te)),q=Math.max(0,1-Math.abs(U-N.dive-4)/16);N.nightmare?(t.look.distance+=We*(4.8*je+1.35*q),t.look.pitch+=.17*je):(t.look.distance+=We*(q-1.05*_e),t.look.pitch-=.135*_e)}if(N.gravity&&!L){y.y-=be*(.8-.6*Te);let _e=J.smoothstep(U,N.launch,N.strike),je=fe-.82+.48*_e+.52*Te,q=I?Math.atan2(_.x-a.x,a.z-_.z):t.look.yaw,ue=je+se*Math.atan2(Math.sin(q-je),Math.cos(q-je));l.x=y.x+6*Math.sin(ue),l.z=y.z-6*Math.cos(ue),n.lock=l;let Y=Math.max(0,1-Math.abs(U-te-4)/13);t.look.distance=J.lerp(X,We*(9.1-2.1*_e+4*Te+1.3*Y),be),t.look.pitch=J.lerp(K,.22-.25*_e+.64*Te,be)}}let $=D.mind.blades;if($){let U=J.smoothstep($.time,0,.61)*(1-J.smoothstep($.time,$.end-.5,$.end));y.x=a.x,y.z=a.z,y.y=a.y-1.44*U,n.hero=y;let te=$.theft&&!$.theft.broken?(t.camera.aspect<1.1?16.2:16.6)+($.theft.radius-4.35)*2:t.camera.aspect<1.1?10.3:9.6;t.look.distance=J.lerp(X,Math.max(te,X),U),L||(t.look.pitch=J.lerp(K,Math.max(K,.66),U))}if(B){let U=L?1:B.strength,te=t.camera.aspect,ve=te<1?Math.max(17.8,17/te):25.4,Pe=te<1?ve*.23:4.3,Q=t.look.yaw;y.x=J.lerp(a.x,-Math.sin(Q)*Pe,U),y.z=J.lerp(a.z,Math.cos(Q)*Pe,U),y.y=J.lerp(a.y,0,U),n.hero=y,n.lock=null,t.look.distance=J.lerp(X,ve,U),t.look.pitch=J.lerp(K,1.19,U)}h<1&&(h=Math.min(1,h+(S>0?S/.45:0)));let G=J.smoothstep(h,0,1),V=n.lock&&n.hero===a&&!j&&!Z&&!F&&!E&&!z.result&&!n.charging;if(V){let U=J.clamp(Math.max(0,_.y)-a.y,-5,5);y.x=a.x,y.z=a.z,y.y=a.y+.45*U-.35,n.hero=y,t.look.pitch=J.lerp(K,J.clamp(K,.1,.53),G),t.look.distance=Math.max(X,5.5+Math.abs(U)*.85)}let le=t.arenaLimit,ie=B||j||Z||N||$?28:V?Math.max(_o,Math.hypot(a.x,a.z)+5.8):_o;return t.arenaLimit=Math.max(ie,J.lerp(m,ie,G)),t.follow(n,S),t.arenaLimit=le,n.hero=a,t.look.distance=X,t.look.pitch=K,_.opacity=C?0:j?1:D.opacity*t.bossVisibility(a,_),{player:a,image:_}}function M(){return c!=="walk"?{mode:c,...i.snapshot()}:{mode:c,player:{...a},look:{...t.look},boom:t.boom,driftX:d,driftZ:p,moving:f,echo:r.snapshot(),locked:!!n.lock,crossing:u&&{...u,release:u.release.slice()}}}function P(z){if(z?.mode===c){if(c!=="walk")return i.restore(z);Object.assign(a,z.player),r.reset(z.echo),n.lock=z.locked?s(r.image):null,e&&z.crossing&&(u={...z.crossing,release:z.crossing.release.slice()}),z.look&&(Object.assign(t.look,z.look),t.boom=z.boom),{driftX:d,driftZ:p,moving:f}=z}}return{select:v,orbit:g,zoom:x,step:w,follow:b,player:a,snapshot:M,restore:P,get crossing(){return u},center:()=>t.center(a,n.boss===o||n.boss===l?n.boss:s(n.boss))}}var of=Xu.find(t=>t.id==="morrow")?.name??"Morrow, the Mirror Knight",Yb=[.35,.7],Ub=Object.freeze([]),Hb={step(){}},Zb={parry:"格挡反击",shatter:"击碎",caught:"抓住了！",evade:"闪避",adapt:"已适应",adaptFailed:"被戏弄",bluffBreak:"Bluff Broken",signatureOpen:"Opening",conditionTrap:"Trap",arenaTrap:"Cornered",respect:"Respect"},Xb=`
#hud.trial-approach #frame, #hud.trial-cinematic > :not(.morrow-caption) { display: none; }
#hud.trial-approach .morrow-caption { bottom: 25dvh; }
#hud .morrow-lanes:not([hidden]) {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-top: 9px;
  color: #c6e2f4;
  font-family: var(--body);
  text-transform: uppercase;
  text-shadow: 0 1px 5px var(--ink), 0 2px 12px var(--ink);
}
#hud .morrow-lanes kbd {
  position: relative;
  min-width: 4.5em;
  padding: 4px 8px;
  font: 600 clamp(12px, 1.7dvh, 17px)/1 var(--body);
  letter-spacing: .08em;
  white-space: nowrap;
  background: linear-gradient(90deg, transparent, #091623ca 25% 75%, transparent);
}
#hud .morrow-lanes kbd::before {
  content: "";
  position: absolute;
  top: 50%;
  left: -2px;
  width: 4px;
  height: 4px;
  transform: translate(-50%, -50%) rotate(45deg);
  background: currentColor;
  box-shadow: 0 0 7px currentColor;
}
#hud .morrow-lanes kbd:first-child::before { display: none; }
#hud .morrow-lanes.closing { color: #ffa28b; }
#hud .morrow-lanes.striking { color: #ffdbbe; text-shadow: 0 0 8px #ff5a27, 0 1px 4px var(--ink); }
#hud .morrow-lanes kbd.chosen {
  background: linear-gradient(90deg, transparent, var(--gold) 19% 81%, transparent);
  color: var(--ink);
  text-shadow: none;
}
#hud .morrow-lanes kbd.chosen::before { color: var(--gold); }
#hud .morrow-caption {
  position: fixed;
  bottom: clamp(121px, 21dvh, 248px);
  inset-inline: 6vw;
  pointer-events: none;
  text-align: center;
  text-wrap: balance;
  color: var(--ivory);
  font: 500 clamp(15px, 2.25dvh, 24px)/1.25 var(--body);
  letter-spacing: .018em;
  text-shadow: 0 1px 3px var(--ink), 0 0 5px var(--ink), 0 0 12px var(--ink);
}
#hud .morrow-caption:empty[data-skip=""] { display: none; }
#hud .morrow-caption::after {
  content: attr(data-skip);
  position: fixed;
  top: 3dvh;
  right: 4vw;
  color: var(--gold);
  font-size: 16px;
}
@media (max-height: 490px) {
  #hud.trial-approach #frame, #hud.trial-cinematic > :not(.morrow-caption) { display: none; }
#hud.trial-approach .morrow-caption { bottom: 25dvh; }
#hud .morrow-lanes:not([hidden]) { margin-top: 2px; }
  #hud .morrow-caption { bottom: 25dvh; font-size: 14px; }
}
`;function an(t){return t?t.shadow<=512||!t.bloom?"low":t.shadow<=1024?"medium":"high":"high"}function Sl(t,e){if(!e)return;let i=e.weapon??t.weapon,a=t.loadout?.slots?.get(i)?.skills?.get(e.id);return a?e.id==="ult"&&e.secondary?uf(i,e.secondary).name:e.air?_h({...a,weapon:i})?.name??a.name:a.name:e.name}function Kb(t,e=0,i=null){let a=i??{message:"",expires:0,attackCue:"斩击"},{foe:r,combat:o}=t,l=r.mind,s=r.clock-l.since;a.expires=Math.max(0,(a.expires??0)-e);for(let _ of t.events??[]){let D=_.kind==="parry"&&_.perfect?"Perfect Parry":Zb[_.cue??_.kind];D&&(a.message=D,a.expires=.55)}let n=l.warning?.kind,c=Sl(t,l.cast?.move),u=c?" · "+c:"",d=n==="execution"?"镜影处决":n==="predict"?"预判"+u:n==="copy"?"Echo"+u:n==="counter"?"Riposte":n==="strike"?"斩击":"",p=l.future,f=p&&`${p.index+1}/${p.steps.length}`,h=p?p.stage==="lift"?"碎裂未来":p.stage==="preview"?"Vision · "+f:p.stage==="rewind"?"Rewind":p.stage==="fall"?"击碎":p.stage==="restore"?"Inversion":p.stage==="break"?"长按":"Cross · "+f:"",m,v;if(l.split?.stage==="strike"&&(v=l.split.progress),l.blades){let{time:_,lanes:D,theft:T,echo:I}=l.blades,j=D.find(O=>!O.broken&&_<O.at),E=T&&!T.broken&&_<T.until;if(j&&(!E||_>=T.lock)){m="交锋之刃";let O=j===D[0]?0:D[0].at;v=(_-O)/Math.max(1e-6,j.at-O)}else if(E){let O=Sl(t,T.move);m="Stolen Ultimate"+(O?" · "+O:""),v=Math.min(1,_/Math.max(1e-6,T.at))}else I&&!I.broken&&_<I.at&&(m="Echo · "+Sl(t,I.move),v=_/Math.max(1e-6,I.at))}let g;if(l.stage==="record"){let _=o?.state?.frame??0;g=_>=Zl?"Record · Strike":"Record",v=Math.min(1,_/Zl)}else if(l.perfect){let{frame:_,beats:D}=l.perfect,T=D.find(j=>_<=j.until),I=!T||_<T.show?"":T.broken?"击碎":T.trap?"莫罗":Sl(t,T.move);g="完美反射"+(I?" · "+I:""),T&&(v=J.clamp((_-T.show)/Math.max(1e-6,T.at-T.show),0,1))}else r.clock<l.openUntil&&l.stage==="hunt"&&(g="Opening",v=J.clamp((l.openUntil-r.clock)/Math.max(1e-6,l.openUntil-l.since),0,1));let x=l.aerial,w;if(x){let{frame:_,draw:D,lock:T,strike:I,land:j}=x;if(x.gravity)w=x.escapedAt?"闪避":_<T?"Inversion":_<I?"Escape":x.missed?"击碎":"Slam",v=J.clamp((_-T)/(I-T),0,1);else if(_<D)w="Inversion";else if(_<I){let E=oe(t.unit,x.mark)>x.mark.radius;w=_<T?"Aerial duel":E?"闪避":x.contact?"反击":a.attackCue||"斩击",v=(_-D)/Math.max(1e-6,I-D)}else if(_<j){let E=(!x.nightmare||_>=x.burnAt)&&x.pads.some((O,B)=>B!==x.burned&&oe(t.unit,O)<=O.radius);w=x.reversed&&_<x.burnAt?"逆转":E?"长按":"Landing",v=(_-I)/Math.max(1e-6,j-I)}else _<j+30?w=x.missed?"击碎":"Landing":w="Inversion"}let y=l.execution,k=o?.permits?_=>o.permits(t.unit,_):()=>!0,b=y?.stage==="recover"&&!y.reversed&&!y.rise&&(y.dodge||k("roll")||k("dash")),M=l.stage==="turn"&&s<2.4,P=M?l.targetPhase===2?"Inversion":"Memory":"",z="";if(l.decision){let _=l.decision.stage;_==="opening"?(z="Final Trial · Strike",v=J.clamp((l.openUntil-r.clock)/2.65,0,1)):_==="challenge"?z=d?"Survive · "+d:"Final Trial · Survive":z="Final Trial"}let S=r.poiseLimit>0?r.stun>0?1:r.poise:r.poise>0?r.poise:null,L=r.stun>0?"Staggered":"",C=l.targetPhase+1,A=l.split?"虚影反射":z||g||w||m||h||(b?"Recovery Roll":P)||d||(a.expires>0?a.message:L),R=z||g||w||m||p||l.execution?.perfect||l.split||n==="predict"||n==="execution"||M||!d&&a.expires>0?"#ffda8e":"#c6f3ff";return{name:of,marks:Yb,phase:C,health:t.boss.hp,stagger:S,tag:l.decision?"Final Trial":"阶段 "+C,cast:A,cue:R,progress:v??p?.progress??l.warning?.progress??null,disabled:o?.permits?_=>!o.permits(t.unit,_):void 0}}function Vb(t,e,i){if(!i?.Audio||!t?.createMediaElementSource)return;let a=t.createGain();a.connect(e);let r=Zu(i,t,a,n),o=new Map;for(let[c,u]of Object.entries(Af))o.set(c,{...u,onEnded:n});let l=!1,s=null;function n(){let c=s;s=null,c?.()}return{handles:c=>c==="music_combat"||c==="music_rage"||c==="music_victory",get starting(){return r.starting},get ending(){return!!s},select(){},duck(){},phase(){},finish(c,u){if(l)return;l=!0;let d=o.get(c?"victory":"defeat");r.select(null),d&&(s=u,r.select(d))},reset(){l=!1,s=null,r.silence({rewind:!0})},silence(){r.silence(),n()},dispose(){s=null,r.dispose(),a.disconnect()}}}var Jb=class extends Ph{stopShots(){super.stopShots(),this.hall?.reset()}};function Qb(t){return new Jb({effectMix:Rf,signals:rb,smoothLevels:!0,fighterVoice:If[t]?.voice,preload:Db,floor:"light",loadLoops:!1,attackVoices:!1,phaseVoice:!1,createMusic:Vb})}function ek(t,e){if(typeof document>"u")return{update(){},reset(){},relabel(){},controllerChanged(){},dispose(){}};let i=document.getElementById?.("hud");if(!i)return{update(){},reset(){},relabel(){},controllerChanged(){},dispose(){}};let a=document.getElementById("frame")??i,r=null;document.head&&(r=document.createElement("style"),r.dataset.morrowHud="",r.textContent=Xb,document.head.append(r));let o=document.createElement("div");o.className="morrow-lanes",o.setAttribute("role","group"),o.setAttribute("aria-label","格挡反击"),o.hidden=!0;let l=["Left","Center","Right"].map(y=>{let k=document.createElement("kbd");return k.setAttribute("aria-label",y),o.append(k),k});a.append(o);let s=document.createElement("div");s.className="morrow-caption",s.setAttribute("aria-live","polite"),i.append(s);let n=document.createElement("button");n.type="button",n.className="bridge-prompt",n.hidden=!0,n.setAttribute("aria-live","polite"),n.append(document.createElement("kbd"),document.createElement("span"));let c=document.getElementById("dock")??i,u=t,d=null,p=null,f=(y,k)=>{y.textContent!==k&&(y.textContent=k)};function h(){let y=M=>pr(u,M)[0],k=d?p?.labelFor("attack",d):pr(u,"attack").join(" / ");e.attackCue=k?"Strike · "+k:"斩击";let b=(d?p?.labelFor("guard",d):y("guard"))||"防御";f(l[0],(d?"←":y("left")||"Left")+" + "+b),f(l[1],b),f(l[2],(d?"→":y("right")||"Right")+" + "+b)}function m(y=u){u=y,h()}function v(y,k){d=y||null,p=k||null,h()}function g(){o.hidden=!0,o.classList.remove("closing","striking");for(let y of l)y.classList.remove("chosen");n.hidden=!0,s.dataset.skip="",f(s,"")}function x(y,k="",b="",M=null){M&&n.parentNode!==c&&c.append(n),im(n,M);let{foe:P,combat:z}=y,S=P.mind,L=!!S.split&&!z.result;if(o.hidden=!L,L){o.classList.toggle("closing",S.split.stage==="commit"||S.split.stage==="strike");let{stage:C,frame:A,times:R}=S.split,_=R.strike-A-1;o.classList.toggle("striking",C==="strike"&&_*z.tick<=z.rules.parryWindow);let D=y.unit.action;for(let[T,I]of l.entries())I.classList.toggle("chosen",D?.id==="guard"&&D.lane===T)}s.dataset.skip!==b&&(s.dataset.skip=b),f(s,k)}function w(){o.remove(),n.remove(),s.remove(),r?.remove()}return h(),g(),{update:x,reset:g,relabel:m,controllerChanged:v,dispose:w}}async function tk(t,{assets:e,graphics:i,rig:a,battle:r,library:o,body:l,accents:s,weaponFX:n,primary:c,secondary:u,audio:d,fractureAudio:p,route:f}){let h=new hh({canvas:t,antialias:!0,powerPreference:"high-performance"});h.toneMapping=mh,h.toneMappingExposure=1.07,h.debug.onShaderError=($,G,V,le)=>{throw new Error([$.getProgramInfoLog(G),$.getShaderInfoLog(V),$.getShaderInfoLog(le)].filter(Boolean).join(" "))};let m=new sd,v=a.camera,g=!!a.reduced,x=Nb(a,!0),w,y;function k($){$?.tier&&!$.done&&(w??=Iv(m)),w?.update($)}let b,M,P,z,S,L,C,A,R,_,D,T,I,j,E,O=null,B=null,H=null,X=[],K=()=>b?.restoreReflections?.();function F(){t.removeEventListener("webglcontextrestored",K),M?.dispose?.(),w?.dispose(),y?.dispose(),D?.dispose?.(),T?.dispose?.(),I?.dispose?.(),j?.dispose?.(),z?.dispose?.(),S?.reset?.(),S?.dispose?.(),L?.dispose?.(),C?.dispose?.(),A?.dispose?.(),R?.dispose?.(),_?.dispose?.(),P?.dispose?.(),b?.dispose?.()}function Z($){return $?(M?.setPixelLimit($.pixels),b?.setQuality?.(an($)),!0):!1}try{i.connect(h),b=Tx(m,h,!0,{quality:an(i.tier)}),t.addEventListener("webglcontextrestored",K),M=Ff(t,v,h,{setSize(){}},i.tier.pixels),Z(i.tier),M.sync(),f.journey.tier==="nightmare"&&b.prepareNightmare(v),P=await I2(m,($,G)=>{f.journey&&(d.footstep(),f.journey.plant?.(G),b.steps?.step(G,!1),p.step())},!0,{primary:c,secondary:u,library:o,body:l,renderer:h,outfit:$2,wardrobe:()=>E2(h,e,c,f.journey.tier,o,u),dressReflection:f.journey.tier!=="easy"}),z=r5(m,b.cracks),S=zb(m,b.uniforms),L=Rb(m),C=Ib(m),A=Qx(m),R=ig(m),_=wb(m),D=Pg(m,b.uniforms),T=oy(m),E=Uu(c,u),I=Mf(m,s,{weaponFX:n}),x.select("walk",{x:r.hero.x,z:r.hero.z,yaw:r.hero.yaw},!1)}catch($){throw F(),i.renderer&&i.dispose(),h.dispose(),$}function N($,G,V){let{hero:le}=$,ie=G.fragment?$.copies[0]:$.boss;O&&O!==ie&&(O.aimPoint=null,j?.clear()),O=ie;let U=G.blades?.theft,te=U?.broken?null:U??G.cast,ve=E&&U&&!U.broken&&!U.move.technique&&U.index>=U.delay&&{t:(U.index-U.delay+1)*$.combat.tick,aerial:U.move.air,center:U,angle:Math.atan2(ie.z-U.z,ie.x-U.x)};if(!U&&G.stage!=="cast"||!te?.move.frames||te.index<te.delay||!ve&&!ie.previewClip?.effect){ie.aimPoint&&(ie.aimPoint=null,j?.clear());return}if(E&&E.update({trinity:ve||null,hero:ie,events:X,visualTime:$.visualTime,weapon:ie.weapon}),j??=E?.weaponFX(m)??Lf(m),!ie.aimPoint)if(U)ie.aimPoint={x:U.x,y:0,z:U.z};else{let Pe=te.hits.at(-1).reach,Q=Math.min(Pe,Math.hypot(le.x-ie.x,le.z-ie.z)),se=G.fragment??ie,be=G.fragment?.travel??Q;ie.aimPoint={x:se.x+Math.sin(se.yaw)*be,y:0,z:se.z+Math.cos(se.yaw)*be}}j.draw(ie,v,g,null,null,X,V)}return{renderer:h,scene:m,camera:v,backend:void 0,steps:b.steps,figures:P,enter($){x.select("walk",$,!0),y?.(null,g),k(null)},travel($){let G=f.journey;f.follow($),P.journey(G,$,f.opening),b.finalDuel(0,g,null,0),b.update(g?0:G.clock,0,0,G.player,void 0,$,!0,null,g,G),G.tier==="hard"&&(y??=qv(m,d)),y?.(G,g),k(f.opening),b.reflect?.(h,v),h.render(m,v)},setReply($){H=$},readTargets(){let $=i.tier;return{renderer:"webgl2",width:t.width,height:t.height,hdr:!1,samples:0,fxaa:!1,bloom:!1,quality:an($)}},applyTier:Z,sync(){let $=i.sample();$&&Z($);let G=M.sync();return G&&i.reset(),G||!!$},async prepare(){h.compileAsync&&await h.compileAsync(m,v)},reset($){k(null),b.resetPanes(),f.journey.tier==="nightmare"&&b.prepareNightmare(v),b.steps?.reset(),z.reset(),S.reset(),L.reset(),B=null,C.reset(),A.reset(),R.reset(),_.reset(),D.reset(),T.reset(),I.reset(),j?.clear(),O=null,H=null,x.select("walk",{x:$.hero.x,z:$.hero.z,yaw:$.hero.yaw},!1)},render($,G,V,le){let ie=$.foe.mind,U=g?ie.targetPhase:ie.phase;le||($.boss.opacity=ie.split?1:$.foe.opacity*a.bossVisibility($.hero,$.boss));let te=P.fight($,G,U,v,g,le),{player:ve,image:Pe}=x.follow($,G,g,le);$.placeGuards(),D.update($,G,g),T.update($,G,g);let Q=!$.result&&ie.arena?.decoy;Q&&Q.tell==="fracture"&&B!==Q&&(B=Q,L.burst(Q.x,Q.z,"fracture"));let{hero:se,events:be}=$;for(let Te of be){let{kind:Re,x:We,z:fe,cue:we}=Te;if(Re==="morrow"){if((we==="shatter"||we==="reversal")&&Te.pane>=0&&b.breakPane(v,Te.pane),(we==="release"||we==="clinch")&&z.burst(We,fe,"hurt"),we==="turnback"&&z.burst(We,fe,"parry"),(we==="slam"||we==="airLand"||we==="airCrash")&&(z.burst(We,fe,"shatter"),b.steps?.step(Te,!1)),we==="step"&&b.steps?.step(Te,!1),(we==="shatter"||we==="awaken")&&z.burst(We,fe,we),(we==="caught"||we==="adaptFailed"||we==="bluffBreak"||we==="signatureOpen")&&z.burst(We,fe,"parry"),(we==="arenaTrap"||we==="conditionTrap")&&z.burst(We,fe,"hurt"),we==="opening"&&z.burst(We,fe,"shatter"),we==="vanish"&&L.burst(We,fe,we),Te.copies)for(let _e of Te.copies)L.burst(_e.x,_e.z,we==="decoy"?"fracture":we);continue}if(Re==="footstep"&&Te.actor===se){let _e=Math.round(se.footwork?.phase*2)%2===1;b.steps?.step((_e?se.rightFoot:se.leftFoot)??Te)}(!ie.aerial||se.y<.1)&&(Re==="parry"||Re==="hurt")&&z.burst(We,fe,Re),(Re==="hit"||Re==="heavy")&&z.burst(We,fe,"hit")}S.update(G,ie.split,g),L.update(G,ie.split,g),C.update(G,ie.split,g),A.update($,G,g),R.update($,g),_.update($,g),b.duelPanes?.(ie,g,H),z.update(G,ie.warning,g),I.update($.actors,be,G,v,$.combat.clock),N($,ie,G),b.finalDuel(le?.dark??(Za(ie)?ie.final.fade:0)??0,g,$.result?null:ie.decision,le?.horizon),b.update(g?0:$.visualTime,U,0,ve,Pe,G,!0,null,g,null,!1,le?.shade),k(le),b.reflect?.(h,v,te),h.render(m,v)},redraw(){b.reflect?.(h,v),h.render(m,v)},dispose:F}}async function u6(t,{tier:e,loadout:i},a,r,o,l){let[s,n=null]=Ef(i),c=Uu(s,n),u=pf();u.actionMode=!0;let d=Tf("morrow"),p=new a1(i.sets,r?.cast);l||p.preloadCombat();let f=!1,h=!1,m=p.loadTechniques.bind(p),v=p.load.bind(p);p.loadTechniques=(...U)=>(f=!0,m(...U)),p.load=(...U)=>(h=!0,v(...U));let g=wf(s,r),x=Qb(s),w=cb(x),y=Eb(x),k=zg(x),b=ly(x),M=X4(x),P=fb(x),z=nf(),S=Bc(),L=0,C,A,R=z,_=Vm({tier:e,primary:s,rig:u,audio:x,cue(U,te){if(U==="answer")return K.answer(te);if(U==="stamp")return y.step();b.cue(U)}});_.reset(S);function D(U){let te=new ib(U?.start,void 0,U?.stage??"arena",{tier:e,primary:s,secondary:n,seed:S,approach:U?.approach});return te.arrived=!!U,te.dangers=Ub,te}let T=D(),I=Ls(T),j=(U,te,ve,Pe)=>I(U,te,ve,Pe),E=c?.weaponFX,O=l?await l(t,{graphics:d,params:a,rig:u,battle:T,library:p,body:g,accents:j,weaponFX:E,primary:s,secondary:n}):await tk(t,{assets:r,graphics:d,params:a,rig:u,battle:T,library:p,body:g,accents:j,weaponFX:E,primary:s,secondary:n,audio:x,fractureAudio:y,route:_}),B=O.camera??u.camera,H=gv(O.scene??new sd,x);x.hall=nb(x,B);let X=db(x,B),K=jb(x,B,O.steps??Hb),F=nu(x,B,P);T.observeDialogue=F.observe;let Z={message:"",expires:0,attackCue:"斩击"},N=ek(z,Z),$=!1;function G(){$||($=!0,H.dispose(),_.silence(),F?.dispose(),M.reset(),P.dispose(),X.reset(),K.dispose(),b.reset(),x.hall?.reset(),N.dispose(),O.dispose?.())}d.readTargets=O.readTargets,d.disposeTargets=G;try{!d.renderer&&O.renderer&&(d.connect(O.renderer,void 0,O.backend),O.applyTier?.(d.tier)),l&&p.hero&&(!f||!h)&&await Promise.all([!f&&p.loadTechniques(),!h&&p.load()])}catch(U){throw d.renderer?$c(d):(G(),O.renderer?.dispose?.()),U}let V=T.foe.mind.phase,le=!1,ie=null;return{rig:u,graphics:d,audio:x,bossScore:w,get battle(){return T},prepare:()=>O.prepare?.(),sync:()=>O.sync?.()??!1,redraw:()=>O.redraw?.(),get journey(){return _.journey},get opening(){return _.opening},centerCamera(){_.journey?(u.look.yaw=0,u.look.pitch=Vn().pitch,_.journey.divePitch=null):u.center(T.hero,T.boss)},get presenting(){return T.result==="胜利"&&!H.frame?.done},relabel(U){R=U,N.relabel(U)},controllerChanged(U,te){A=U&&te?ve=>te.labelFor(ve,U):null,N.controllerChanged(U,te)},reset({retry:U=!1}={}){F?.dispose(),H.reset(),S=Bc(),_.reset(S,U),L=0,C=null,T=D(),I=Ls(T),V=T.foe.mind.phase,le=!1,ie=null,Z.message="",Z.expires=0,M.reset(),P.reset(),X.reset(),K.reset(),b.reset(),x.hall?.reset(),x.streams?.reset(),F=nu(x,B,P),T.observeDialogue=F.observe,u.reset(),O.reset?.(T),N.reset()},audible(U){U||(_.silence(),H.silence(),F?.pause(),P.silence(),X.reset(),b.reset(),M.reset())},step(U,te){if(L+=U*1e3,C=te,_.journey){let ve=_.step(U,te);_.journey?.stage==="miss"&&!T.result&&(T.hero.hp=T.unit.health=0,T.combat.state.result="战败",P.silence()),ve&&(O.enter?.(ve.start),T=D(ve),T.observeDialogue=F.observe,I=Ls(T),b.reset(),y.update(null,0));return}T.result==="胜利"&&te?.jump&&H.skip(),T.step(U,T.result?void 0:te)},draw(U,te){let ve=_.journey;if(ve){x.hall?.listen(ve.player),(ve.beat==="stairs"||ve.beat==="replay")&&K.prepare(),!T.result&&!_.opening?.speaking&&P.approach(ve,U),b.update(U,ve.wind),y.update({active:ve.active,onBridge:ve.stage==="run",distance:ve.d,stress:ve.stress},U),O.travel?O.travel(U):O.render?.(T,U,te);let q=Km(ve),ue=!!_.opening?.directing,Y=ue?[A?.("jump")||pr(R,"jump")[0],"Skip"].filter(Boolean).join(" · "):"",pe=ue?null:tm(ve,R,A),he=pe?[pe.key,pe.label].filter(Boolean).join(" · "):q;return N.update(T,pe?"":_.opening?.caption||q,Y,pe),{name:of,tag:"",health:1,cast:he,approach:!0,cinematic:ue}}let Pe=H.update(T,L,!0,u.reduced,void 0,{dt:U,input:C,figures:O.figures});Pe&&!Pe.tier&&K.departure(Pe);let Q=T.foe.mind,se=Q.phase;se!==V&&(k(V,se,Q.targetPhase),V===0&&se>0&&b.cue("lift"),V<1.79&&se>=1.79&&b.cue("collision"),V=se),!le&&Za(Q)&&(le=!0,b.cue("hush")),c?.update(T),x.hall?.listen(T.hero);let be=P.update(T,U);F.update(T,U),K.prepare();let Te=X.update(T,U);O.setReply?.(Te);let Re=Kb(T,U,Z);O.render?.(T,U,te,Pe),Pe&&(Re.cinematic=!Pe.done,Re.caption=Pe.caption??ov(Pe.base));let{hero:We,events:fe}=T,we=B.matrixWorld.elements,_e=!T.result&&Q.arena?.decoy;_e&&_e.tell==="fracture"&&ie!==_e&&(ie=_e,M.cue("decoyFracture",dr(We,we,_e),0,_e));let je=0;for(let q of fe){let{kind:ue,cue:Y}=q;if(ue==="morrow"){if(Y==="resonate")continue;if(Y==="arenaDecoy"){M.cue("ingress",dr(We,we,q),0,q);continue}if(Y==="behind"){let de=q.step?.42:-.52;x.play("morrow_step_return",q.step?.139:.115,q.step?1:.94,!1,de,{offset:0,gate:.86,position:{x:de,y:-1.2,z:q.step?1.85:3.15}});continue}(Y==="slam"||Y==="airLand"||Y==="airCrash"||Y==="step")&&y.step();let pe=q.pane>=0,he=q.site??(pe?dt(q.pane):q),ke=pe?dr(We,we,he):q.pan;M.cue(Y==="decoy"?"perfectGap":Y,ke,q.note,he)&&P.accent(Y);continue}if(ue==="footstep"&&q.actor===T.boss){!Q.split&&Q.stage!=="turn"&&!T.result&&K.step(We,q);continue}ue==="footstep"&&y.step(),ue!=="death"&&(q.stolen&&ue==="skillAudio"&&(q.actor={id:102,weapon:q.weapon??T.boss.weapon}),fe[je++]=q)}return fe.length=je,M.update(U,!be&&!T.result&&!Za(Q)&&!Q.decision&&!Q.verdict&&Q.awake===1&&Q.stage!=="turn"&&!Q.split&&!Q.future&&!Q.perfect),N.update(T,Pe?Re.caption:F.caption,"",am(T,R,A)),Re},dispose(){d.renderer?$c(d):G()}}}export{u6 as createEncounter,Kb as createMorrowReadout};
