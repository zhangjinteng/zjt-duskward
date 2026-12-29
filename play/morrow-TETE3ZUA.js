import{a as Mp}from"./chunk-NSVMGFCO.js";import"./chunk-JZ35JHC2.js";import"./chunk-LUIOJDZP.js";import{b as kp,e as bp}from"./chunk-YCKX3KA6.js";import"./chunk-ECUSSJLL.js";import{a as zp}from"./chunk-5VRO6PQJ.js";import{a as bn}from"./chunk-NAXWN5KT.js";import{c as yl}from"./chunk-GHUDFF6X.js";import{b as yp,f as xl}from"./chunk-BOM2NE3V.js";import{a as ie,b as Kt,c as Ms}from"./chunk-RIRZPGT3.js";import{a as Oe}from"./chunk-X6ALSC55.js";import{a as il,b as gp}from"./chunk-KJ6N6PVZ.js";import{b as ks,d as up,e as fp,h as Ri,i as dp,j as pp}from"./chunk-ZFBFHAXM.js";import{b as Qd,c as sp,d as cp,e as lp}from"./chunk-WXWFJL7B.js";import{a as uo}from"./chunk-R6T3DBTU.js";import{a as Zd,d as ep,e as tp}from"./chunk-RIROTILR.js";import{k as wl}from"./chunk-RCQ5EIJZ.js";import{d as xp}from"./chunk-NXXYENWF.js";import"./chunk-J4PSOKCN.js";import{d as ip,e as rp}from"./chunk-VGOTHE5A.js";import{g as jd}from"./chunk-IHLLASRL.js";import"./chunk-QF6NQ7TR.js";import{c as Ps,d as Ft}from"./chunk-4TA6FWW6.js";import{a as dl}from"./chunk-CZEP5Z7T.js";import{O as Li,R as vl,T as Ve}from"./chunk-YW62XJOD.js";import"./chunk-LZ5QZV5V.js";import{h as ln}from"./chunk-QLPQPCB6.js";import"./chunk-ASZ4CTTE.js";import{b as ml,c as Ss,e as Xd,h as Kd}from"./chunk-UUZQH6J7.js";import{a as od}from"./chunk-4VTGFF3J.js";import"./chunk-PFJRNVFV.js";import"./chunk-VZIEW4UP.js";import{b as rd}from"./chunk-J2V4EV3H.js";import{a as Yd}from"./chunk-ZR7DV55C.js";import{b as dr,c as mp,d as fo,f as vp}from"./chunk-H5KV5PGU.js";import{a as nl}from"./chunk-AKHR2E3Y.js";import{e as Sp}from"./chunk-243RCTK4.js";import{a as As}from"./chunk-57UDN2WY.js";import{b as hp}from"./chunk-TSWQLJX4.js";import"./chunk-6GCMKE32.js";import"./chunk-6VGMLCLJ.js";import"./chunk-FMCT6JKS.js";import"./chunk-XUQED3ZB.js";import"./chunk-6HVYOXVG.js";import{c as np}from"./chunk-AQMOULS5.js";import"./chunk-NMDHYHNT.js";import{c as op}from"./chunk-ZUKW2VWH.js";import"./chunk-K4FOIX5I.js";import{a as gd}from"./chunk-2MPC5CLX.js";import{L as Jd,M as Ca,j as bs,k as zs,n as Od,q as qd,s as Ud,t as $d,u as Hd,v as Vd}from"./chunk-4WFUY75D.js";import{$c as cr,Bd as Cd,Be as He,Ed as lr,Fc as K,Gc as Xt,Ha as yd,Hc as bd,Hd as ur,Ic as le,Id as gs,Jb as Md,Jc as zd,Jd as fr,Ka as kd,Mc as ut,Ne as Wd,Oc as ps,Od as _d,Qc as Je,Rd as Ld,Sc as Sd,Sd as Aa,Tc as ft,Ud as Rd,Vc as ol,Vd as Fd,Wd as xs,Xc as sl,Zc as qn,Zd as Dd,_ as xd,_c as Pd,_d as de,ae as ll,dd as ce,ed as Td,fd as Qe,gd as hs,hd as so,i as fs,id as Ad,j as ze,l as _i,m as Rt,md as ms,nc as et,nd as pe,qd as vs,qe as Id,re as ws,sd as Ge,se as Bd,td as fi,ud as cl,ue as Ed,we as co,ya as ds,za as wd}from"./chunk-CJDTTRUW.js";import{A as na,B as mt,C as Be,D as ld,O as ud,P as ee,Q as St,W as us,Z as dd,a as st,b as ro,c as oe,ca as oo,d as te,da as pd,e as ga,ea as hd,fa as md,g as sd,ga as vd,ha as an,j as Ma,k as se,l as Fe,m as ke,n as ot,o as Se,p as ls,q as cd,v as ae,w as j}from"./chunk-VDFTATNE.js";import{h as Ts,j as wp}from"./chunk-T4SINDT5.js";import"./chunk-V2JJHJZX.js";import{b as ap,f as gl}from"./chunk-5SJU2HU5.js";import{h as Gn,i as On,l as ul,m as Gd,n as ys,r as fl}from"./chunk-D2X3VAJ4.js";import{g as al,i as hl,l as Nd,m as lo}from"./chunk-NMHYYV6G.js";import{a as rl,b as fd}from"./chunk-BRCOZLNI.js";import{t as pl}from"./chunk-YOG6TE7G.js";import"./chunk-YVYOIJDO.js";function po(t){let e=Ft.weapons.get(t);if(!e)throw new RangeError("Unknown traversal weapon "+t);let{stock:n,moves:a,motion:i,traversal:r={}}=e,{clip:o,hold:s}=i.fall,c=ip(t).landing,l=r.dash??a.get("dash")?.data?.clip??n.dodge,u=r.counter??a.get("counter")?.data?.clip??n.attack;return{jump:o,hold:s,launch:r.launch??o,dive:r.dive??o,plunge:r.plunge??o,land:r.land??(c?Ca(c):e.idle),landTime:r.land?r.landTime??0:rp(t),dash:l,airDash:r.airDash??l,roll:r.roll??a.get("roll")?.data?.clip??n.dodge,guard:r.guard??a.get("guard")?.data?.clip??n.guard,counter:u,airCounter:r.airCounter??u,airAttack:r.airAttack??n.attack,airLeadIn:r.airLeadIn??0}}var Ye=8,xa=12.45,kl=Array.from({length:Ye},(t,e)=>{let n=(e+.5)*ro/Ye;return{x:14.1*oe(n),z:14.1*te(n),yaw:n+st}}),Xe=t=>kl[t],Pp=()=>kl.map(()=>({move:null,broken:!1,age:0})),tx=t=>!!(t.air??t.aerial??t.airborne);function _a(t,e,n=e?.weapon){return t.id===e?.id&&t.weapon===n&&t.air===tx(e)}function Un(t,e,n,a){let i=j(e,n),r=-1,o=-2;for(let s=0;s<t.length;s++){if(t[s].broken||!a(t[s],s))continue;let c=te(j(e,kl[s])-i);c>o&&(r=s,o=c)}return r}function Ml(t,e,n,a){if(t.spar){e.pane=-1;return}let r=t.panes.findIndex(s=>s.move&&_a(s.move,e)),o=t.targetPhase===2&&t.stage!=="record";r<0&&!o&&(r=Un(t.panes,n,a,s=>!s.move),t.reserveUltimate&&t.targetPhase<2&&e.id!=="ult"&&!di(t)&&!t.panes.some((s,c)=>c!==r&&!s.move&&!s.broken)&&(r=-1)),e.pane=r,!(r<0||t.panes[r].broken||o)&&(t.panes[r].move=e,t.panes[r].age=0)}function vt(t,e){if(e?.id==="ult")return!1;if(!e?.frames)return!0;let n=t.panes[e.pane];return!!n?.move&&!n.broken}function di(t){let e;for(let{move:n,broken:a}of t.panes)!a&&n?.id==="ult"&&(!e||n.serial>e.serial)&&(e=n);return e}function ho(t,e){let n=t?.decoy;!n||n.aborted||(n.aborted=!0,n.abortReason=e,n.stage="abort",n.tell="fracture",n.abortTicks=10)}function pi(t,e){let n=t.panes[e];if(!n||n.broken)return-1;n.broken=!0,t.broken++,t.chain?.pane===e&&(t.chain=null),t.routePane===e&&(t.routePane=-1);let a=t.combo?.active;return a&&(a.lostPane=e,a.plannedPane===e&&(a.plannedPane=-1),(a.entryPane===e||a.exitPane===e)&&(a.entryPane=a.exitPane=-1)),t.arena?.decoy?.pane===e&&ho(t.arena,"lostPane"),t.adapt?.active?.pane===e&&(t.adapt.active.lostPane=!0),e}function Cs(t,e,n){let a=j(e,t),i=oe(a),r=te(a),o={pane:n,x:t.x+4.2*i+2.55*r,z:t.z+4.2*r-2.55*i};return Be(o,13.6),o.yaw=j(o,e),o}function Tp(t){for(let e=0;e<Ye;e++){let n=(t.nextPane+e)%Ye,a=t.panes[n];if(a.move&&!a.broken&&a.move.id!=="ult")return n}return-1}var Ct=12.06,ax=.66,bl=.3;function Ap(t){let{x:e,z:n}=Xe(t);return{pane:t,x:e,z:n,endX:e,endZ:n,yaw:0,width:ax}}function zl(t,e,n=-1,a=-1){let i=c=>c!==n&&c!==a&&!t.panes[c].broken,r,o,s=.42;for(let c=0;c<Ye;c++){let l=(c+(t.tactics?.exchange??0))%Ye;if(!i(l))continue;let u=Xe(l),f=u.x-e.x,d=u.z-e.z;for(let p=3;p<=4;p++){let h=(l+p)%Ye;if(!i(h))continue;let m=Xe(h),v=m.x-e.x,x=m.z-e.z,g=Math.abs(f*x-d*v)/(ke(f,d)*ke(v,x));g<=s+1e-9||(r=l,o=h,s=g)}}return r===void 0?[]:Sl([Ap(r),Ap(o)],e)}function Sl(t,e){let n=Math.max(0,Ma(Ct)-Ma(e.x)-Ma(e.z));for(let a of t){let i=e.x-a.x,r=e.z-a.z,o=ke(i,r),s=i/o,c=r/o,l=s*e.x+c*e.z,u=Math.sqrt(l*l+n)-l;a.endX=e.x+s*u,a.endZ=e.z+c*u,a.yaw=j(a,e)}return t}function _s(t,e){let n=t.endX-t.x,a=t.endZ-t.z,i=e.x-t.x,r=e.z-t.z,o=i*n+r*a,s=n*n+a*a;return s>0&&o>=-1e-9&&o<=s+1e-9&&Ma(i*a-r*n)<=Ma(t.width)*s+1e-9}var Cp=Array.from({length:32},(t,e)=>({x:oe(e*ro/32),z:te(e*ro/32)}));function _p(t,e,n,a,i,r){let o=t.x-a.x,s=t.z-a.z,c=e.x,l=e.z;if(Ma(o+c*n)+Ma(s+l*n)<Ma(i+r))return!1;let u=se(-(o*c+s*l),0,n);return Ma(o+u*c)+Ma(s+u*l)+1e-9>=Math.min(o*o+s*s,Ma(i))}function pr(t,e,n,a=[],i=2.8){let r=(t.radius??.635)+(e.radius??.635),o={x:0,z:0};for(let s=0;s<=4;s++){let c=i*s/4;for(let l=0;l<(s?Cp.length:1);l++){let u=Cp[l];if(o.x=t.x+u.x*c,o.z=t.z+u.z*c,!(Ma(o.x)+Ma(o.z)>Ma(Ct-bl))&&!(e.present!==!1&&!_p(t,u,c,e,r,0))&&!a.some(f=>!_p(t,u,c,f,f.radius,bl))&&!n.some(f=>{let d=f.endX-f.x,p=f.endZ-f.z,h=(o.x-f.x)*p-(o.z-f.z)*d,m=(t.x-f.x)*p-(t.z-f.z)*d,v=ke(d,p);return Math.abs(h)<(f.width+bl)*v||h*m<0&&Math.abs(m)>f.width*v}))return o}}return null}var ra=32,Ls=51,Fi=111,ia=165,hr=183,Lp={x:0,z:0},mo=4.85,nx=4.45;function $n(t,e,n,a,i){t.emit("morrow",e,a.x,a.y??0,a.z,{cue:n,pan:i})}function Pl(t){t.air=t.combo=t.trail=0,t.dashing=t.airSpent=!1,t.queue=t.airJump=t.action=t.projectile=null}function Rp(t,e,n){let a={x:n.x,z:n.z};Be(a,Ct-4.6);let i=ae(a,Lp)>.5?j(a,Lp):j(n,e),r={x:-te(i),z:oe(i)},o=t.rules.tier==="nightmare",s=t.rules.tier==="easy",c=s?191:o?318:258,l=[-1,1].map(u=>({x:a.x+r.x*u*2.63,z:a.z+r.z*u*2.63,radius:1.66}));Pl(n),n.locked=!1,n.target=null,e.mind.aerial={frame:0,launch:ra,draw:Ls,lock:Fi,strike:ia,burnAt:hr,land:c,nightmare:o,gravity:s,escapedAt:0,end:s?Math.round(4.7/t.tick):c+126,from:{x:n.x,y:n.y,z:n.z},knight:{x:e.x,z:e.z},origin:a,yaw:i,right:r,pads:l,burned:-1,landed:-1,missed:!1,mark:{x:n.x,z:n.z,radius:1.42},vx:0,vz:0,contact:0,reversed:!1,hit:!1,dive:s?c:c+19,surface:c+(s?23:46),weapon:n.weapon,traversal:po(n.weapon)}}function Fp(t,e){return t.frame>=t.land+23?!0:t.gravity?e==="jump"&&Rs(t):t.frame<t.launch||t.frame>=t.land?!1:e==="attack"?t.frame>=t.draw&&t.frame<t.strike&&!t.contact:e==="dash"||e==="roll"}function Dp(t,e,n){let a=t.frame+1;t.gravity||n!==e||e.action?.id!=="attack"||t.contact||a<t.lock||a>t.strike||ae(e,t.mark)>t.mark.radius||(t.contact=a)}function Tl(t){return Se((t-hr-10)/27)*(1-Se((t-hr-37)/76))}function Ip(t,e){let n=ls((t-ra)/67),a=se((t-120)/(e-120));return mo*n*(1-a*a)}function Bp(t,e,n){ee(t,e.jump,Math.min(n,e.hold??1/0),e.hold==null)}function Rs(t){return!!t?.gravity&&!t.escapedAt&&t.frame>=t.lock&&t.frame<t.strike}function ix(t,e,n,a,i,r){Rs(i)&&(n?.skills?n.skills.some(l=>l.action==="jump"&&!l.up):n?.jump)&&(i.escapedAt=r,$n(t,a,"airReverse",e));let o=Se((r-ra)/60),s=i.escapedAt?Se((r-i.escapedAt)/21):0,c=se((r-i.strike)/(i.land-i.strike));e.x=Fe(i.from.x,i.origin.x,o)-i.right.x*3.12*s,e.z=Fe(i.from.z,i.origin.z,o)-i.right.z*3.12*s,e.y=mo*ls((r-ra)/61)*(1-c**3)+3.6*s*(1-s),mt(e,a,.19),Bp(e,i.traversal,(r-(i.escapedAt||ra))*t.tick),r===i.land&&(Pl(e),ee(e,i.traversal.land,i.traversal.landTime))}function Ep(t,e,n,a){let i=a.mind.aerial,r=i.frame+1,o=e.x,s=e.z;r>=ra&&r<i.land&&(e.air=e.clock+.65);let c=t.events.length,l=r<=ra||r>i.land&&r<=i.land+23&&!i.missed;if(Ri.step(t,e,l||i.gravity&&r<=i.land?null:n),r>i.land+23)return;e.weapon!==i.weapon&&(i.weapon=e.weapon,i.traversal=po(e.weapon));let u=i.traversal;if(r<=ra){e.x=i.from.x,e.z=i.from.z,e.y=i.from.y*(1-Se(r/ra)),mt(e,a,.18),r>ra-15&&u.launch!==u.jump&&ee(e,u.launch,(r-ra+15)*t.tick);return}if(r>i.land){i.missed||ee(e,u.land,u.landTime+(r-i.land)*t.tick);return}if(i.gravity)return ix(t,e,n,a,i,r);let f=n?.x||0,d=n?.z||0,p=nx/Math.max(1,ke(f,d)),h=e.action,m=h?.id==="dash"||h?.id==="roll",v=Se((r-ra)/60)-Se((r-ra-1)/60);i.vx=Fe(i.vx,f*p,.24),i.vz=Fe(i.vz,d*p,.24),m||(e.x=o+i.vx*t.tick,e.z=s+i.vz*t.tick),e.x+=(i.origin.x-i.from.x)*v,e.z+=(i.origin.z-i.from.z)*v;let x={x:e.x-i.origin.x,z:e.z-i.origin.z};Be(x,4.35+ae(i.from,i.origin)*(1-Se((r-ra)/60))),e.x=i.origin.x+x.x,e.z=i.origin.z+x.z,Be(e,Ct);let g=Ip(r,i.land)+(i.nightmare?2.85*Tl(r):0);for(let y=c;y<t.events.length;y++){let w=t.events[y];w.unit===e.id&&(w.y+=g-e.y)}e.y=g,!m&&h?.id!=="hurt"&&mt(e,a,.24),h?h.id==="attack"&&e.clip===t.content.weapons.get(e.weapon).stock.attack&&ee(e,u.airAttack,e.clock-h.start):Bp(e,u,(r-ra)*t.tick),r===i.land&&(Pl(e),ee(e,u.land,u.landTime))}function rx(t,e,n,a){let i=ae(n,a.mark)<=a.mark.radius;if(a.impactY=n.y+1,a.reversed=!!a.contact&&i,a.reversed){if(a.dive=a.land-43,!a.nightmare)for(let o of a.pads)o.radius=2.1;t.flashes.set(e,.65),$n(t,e,"airReverse",n);return}if($n(t,e,"airCut",e),!i)return;let r=an(t,n,{power:a.nightmare?114:86,source:e});a.hit=r==="hurt",r==="evaded"&&$n(t,e,"evade",n)}function ox(t,e,n,a){a.landed=a.pads.findIndex((i,r)=>r!==a.burned&&ae(i,n)<=i.radius),a.missed=a.landed<0,$n(t,e,a.missed?"airCrash":"airLand",n),a.missed?an(t,n,{power:a.nightmare?134:75,unavoidable:!0,source:e}):t.emit("land",n,n.x,0,n.z)}function sx(t,e,n){let{frame:a,mark:i,origin:r,right:o,yaw:s,dive:c,surface:l}=e,u=Se((a-24)/75),f=Se((a-Fi-17)/(ia-Fi-17)),d=Se((a-ia)/(c-ia)),p=e.reversed?1:-1,h=oe(s),m=te(s),v=(w,M)=>{let k=r[w]+M*3.24+o[w]*2.55,z=i[w]+M*.62+o[w]*.76,P=e.gravity?r[w]+M*.84:r[w]+M*(e.reversed?3.86:2.1)+p*o[w]*(e.reversed?.38:3.25);return Fe(Fe(Fe(e.knight[w],k,u),z,f),P,d)};t.x=v("x",h),t.z=v("z",m);let x=ls((a-ra-10)/56),g=se((a-ia)/(c-ia)),y=(e.gravity?mo:Ip(ia,e.land))+.12;if(t.y=Fe((mo+.75)*x,y,f)*(1-(e.gravity?g**3:g*g)),e.nightmare&&!e.reversed&&a>hr&&a<l-5){let w=Se((a-hr)/52),M=e.pads[e.burned],k=2.4*oe(Math.PI*w);t.x=Fe(t.x,M.x,w)+h*k,t.z=Fe(t.z,M.z,w)+m*k,t.y+=3.9*Tl(a)}a>c&&(t.y=-2.42*Se((a-c)/14)),a>=l-5&&(t.x=r.x+h*4.38,t.z=r.z+m*4.38,t.y=-2.42*(1-Se((a-l)/56))),a<ra+17?ee(t,"attack_up_floor_to_air_02",a*n):a<Ls+18?ee(t,"jump_combat_loop_0",(a-ra-17)*n,!0):a<Fi?ee(t,"attack_air_to_floor_02_start",(a-Ls-18)*n):a<ia-20?ee(t,"attack_air_to_floor_02_loop",(a-Fi)*n,!0):a<=ia+4||!e.reversed&&a<ia+21?(ee(t,"dash_air_attack",.36+(a-ia)*n),t.trail=a>=ia-7&&a<=ia+10?1:0):e.reversed&&a<ia+25?ee(t,"hit_combat_f",(a-ia-4)*n):a<c?ee(t,"attack_air_to_floor_02_loop",(a-ia)*n,!0):a<l?ee(t,"attack_air_to_floor_02_end",(a-c)*n):ee(t,"parry_l",Math.min(.34,(a-l)*n))}function Wp(t,e,n){let a=e.mind,i=a.aerial,r=++i.frame;if(a.phase=1+r/i.end,r<=i.lock&&Object.assign(i.mark,{x:n.x,z:n.z}),r===Ls&&$n(t,e,"airDraw",e),r===Fi&&$n(t,e,"airLock",n),sx(e,i,t.tick),i.gravity&&r===i.surface-5&&(a.moved=!0),mt(e,r>=Fi&&r<=ia?i.mark:n,.24),r===ia&&(i.gravity?(i.impactY=mo+1,$n(t,e,"airCut",e)):rx(t,e,n,i)),r===hr&&i.nightmare&&(i.burned=ae(n,i.pads[0])<=ae(n,i.pads[1])?0:1,$n(t,e,"airRuin",i.pads[i.burned],i.burned?.8:-.8)),i.burned>=0&&r<=i.land){let o=i.pads[1-i.burned],s=i.pads[i.burned],c=2.25*Tl(r);o.x=2*i.origin.x-s.x+oe(i.yaw)*c,o.z=2*i.origin.z-s.z+te(i.yaw)*c}if(r===i.dive){let o=i.gravity?i.escapedAt?.28:.5:i.reversed?.46:i.nightmare?.56:.38;t.emit("morrow",e,e.x,0,e.z,{cue:"slam",inversion:t.rules.tier,impact:{kick:o}})}return r===i.land&&(i.gravity?i.escapedAt?t.emit("land",n,n.x,0,n.z):(i.hit=i.missed=!0,an(t,n,{power:82,unavoidable:!0,source:e,knockback:0})):ox(t,e,n,i)),t.result||r<i.end?!1:(a.aerial=null,!0)}var Ut=(t,e,n)=>Math.min(n,Math.max(e,t));function W(t,e,n){let a=Ut((t-e)/(n-e),0,1);return a*a*(3-2*a)}function mi(t,e,n,a,i){let r=n===e.jump?e.hold:void 0;t.clip=n,t.loop=i&&r==null,t.time=r==null?a:Math.min(a,r)}var mr=56,Hn=5.6,Di=182,$a=2.15,Al=(t,e)=>Math.hypot(t.x,e-Di),Ds=t=>4.8+3.2*W(t,112,120),Ii=[{x:-4.3,d:17.4},{x:4.3,d:38.3}],vr={x:5.55,d:2.24};function cx(t,e){return Ii.some(n=>((t-n.x)/vr.x)**2+((e-n.d)/vr.d)**2<1)}function lx(t,e,n){return e<-6||e>194?!1:e>=130&&e<168?Math.abs(t-n)<=1.86:Math.abs(t)<=Ds(e)&&(e>42||!cx(t,e))}function ux(t,e,n){let a=t.player,i=[],r=[],o=0,s=0,c=-1;function l(p,h,m){r.push({x:p,d:h+mr,at:t.recordTime,radius:m,harmless:h<9})}function u(p){t.stage!=="run"||t.air||a.dashing||(t.beat==="stairs"&&t.d<130&&t.pulse>1.14&&(t.answerAt??=t.clock+.22),t.beat==="record"&&l(p.x,194-p.z,1.14))}function f(p,h){t.recordTime+=p,h&&l(a.x,t.d,1.65),(!i.length||t.recordTime-i.at(-1).at>=1/60-1e-6||h)&&i.push({x:a.x,d:t.d+mr,y:a.y,yaw:a.yaw,clip:a.clip,time:a.time,loop:a.loop,at:t.recordTime}),t.recordTime>=60&&n()}function d(p){for(t.echoTime+=p;i[o+1]?.at<=t.echoTime;)o++;t.echo=i[o];let h=t.hazards;for(;r[s]?.at<=t.echoTime+1.25;){let m=r[s++];h.push({...m,age:-1/0})}for(;h.length&&(h.length>12||t.echoTime-h[0].at>.55);)h.shift();for(let m of h){let v=m.age;if(m.age=t.echoTime-m.at,m.age<0||m.age>.24)continue;let x=Math.hypot(a.x-m.x,t.d-m.d);if(v<0&&x<11&&e("stamp"),m.harmless)continue;if(x<m.radius&&a.y<.64&&!a.dashing)return n();let g=Math.floor((m.d-mr)/12);g>c&&Math.abs(t.d-m.d)<1.5&&x<4.5&&(c=g,a.dashing?t.approach.dodges++:Math.abs(a.x-m.x)>.6&&t.approach[a.x<m.x?"left":"right"]++)}}return{plant:u,record:f,replay:d}}function Gp(t,e,n,a){let{player:i,traversal:r}=t,o={...i,z:11.6},s=Oe(a),c=new Set,l={record:1,stairs:2,seal:3,suspend:4,return:5},u,f,d,p,h,m,v=null,x=null;function g(A){(l[v]??0)>=(l[A]??0)||(v=A,x=t.approach?{...t.approach}:null,t.checkpoint=v)}function y(A,R="run"){t.beat=A,t.stage=R,t.t=0,t.action=null,(A==="record"||A==="stairs"||A==="return")&&g(A),(A==="rise"||A==="suspend")&&t.deaths>0&&c.add(A)}function w(A){A==="crossing"||A==="record"?(y("record"),P(0)):A==="stairs"?(y("stairs"),P(113)):A==="seal"||A==="jump"?(y("seal"),P(172)):(A==="suspend"||A==="fall"||A==="return")&&(i.x=0,i.y=0,i.z=6.1,t.active=!0,z(r.jump,3),y(A==="suspend"?"suspend":"return",A==="suspend"?"suspend":"fall"))}function M(A=v){Object.assign(i,o);let R=s()<.5?-1:1;Object.assign(t,{step:L,reset:F=>{F?(v=null,x=null,c.clear(),M(null)):M(v)},clock:0,active:!1,d:0,retry:0,air:null,wind:0,stress:0,checkpoint:v,approach:x?{...x}:{route:"nightmare",left:0,right:0,counters:0,dodges:0,attacks:0},recordingId:t.deaths+1,recordTime:0,echoTime:0,echo:null,hazards:[],front:-6,answerAt:null,pulse:100,lane:5.4*(Math.floor(s()*3)-1),bait:null,open:!1,openAge:0,drop:0,landed:-1,launch:0,flash:0,gate:null,through:-1,gates:[{at:3.75,x:3.45*R,radius:2.04},{at:6.9,x:-3.45*R,radius:1.92},{at:10.25,x:4*(Math.floor(s()*3)-1),radius:1.65,trueMirror:!0}]}),u=ux(t,n,k),t.plant=u.plant,h=d=p=0,m=!1,y("arrival"),A&&w(A)}function k(){t.stage="miss",f=i.y,t.deaths++,t.action=t.air=i.clip=null,i.dashing=!1,t.wind=0,n("miss")}function z(A,R,F=!0){mi(i,r,A,R,F)}function P(A){t.d=A,i.z=194-A}function b(A,R){let F=t.t;if((t.deaths>0||c.has("rise"))&&F>.35&&(t.action="skip",R)){c.add("rise"),P(0),i.x=0,i.yaw=Math.PI,i.clip=null,t.wind=.19,y("record"),t.active=!1,n("land");return}F<.72||(F-A<.72&&n("rift"),t.wind=Math.sin(Math.PI*(F-.72)/4.28),i.yaw=Math.PI,i.x*=Math.exp(-A*2.4),F>=2.5&&P(0),z(F<1.11?r.launch:r.jump,F<1.11?F-.72:F-1.11,F>=1.11),F>=5&&(c.add("rise"),i.clip=null,t.wind=.19,y("record"),t.active=!1,n("land")))}function T(){y("launch","launch"),d=0,t.air=null,i.dashing=!1,i.yaw=Math.PI,n("lift")}function C(A,R){let F=Al(i,t.d);!t.open&&!t.bait&&(F<=$a||t.d>Di+$a)&&(t.bait={x:i.x,d:t.d,age:0},n("gate"));let D=t.bait;if(D){if(D.age+=A,D.age>=1.65&&D.age-A<1.65){if(Math.hypot(i.x-D.x,t.d-D.d)<$a)return k();t.open=Al(D,D.d)<=$a,t.open&&(i.dashing&&t.approach.dodges++,Math.abs(i.x-D.x)>1&&t.approach[i.x<D.x?"left":"right"]++),n(t.open?"collision":"miss")}D.age>2.15&&(t.bait=null)}t.open?(t.openAge+=A,t.wind=.54,F<=$a&&!t.air?(t.action="jump",R&&T()):t.action=null):t.action=D&&D.age<1.65&&Math.hypot(i.x-D.x,t.d-D.d)<$a?"dash":null}function S(A,R,F,D,I,G){if(!t.active&&!(R||F||D||I))return;if(t.active=!0,t.open&&D&&!t.air&&Al(i,t.d)<=$a)return T();let H=G?7.69:4.45,Z=!1;if(!t.air&&d<=0&&(D?(t.air={time:0,duration:t.action==="jump"?1.26:.88},n("jump")):I&&(d=.38,Z=!0,n("dash"))),i.clip=null,i.loop=!1,i.dashing=d>0,d>0)!R&&!F&&(F=-1),z(r.dash,.38-d,!1),d-=A;else if(t.air){t.air.time+=A;let B=Math.min(1,t.air.time/t.air.duration);i.y=7.2*B*(1-B),z(r.jump,t.air.time),B===1&&(t.air=null,Z=!0)}let N=(i.dashing?11:H)*A;if(i.x+=R*N,(R||F)&&(i.yaw=Math.atan2(R,F)),t.beat==="arrival"){i.z+=F*N;let B=Math.hypot(i.x,i.z);if(!t.air&&B>12.65)return k();B<=4.25&&!t.air&&(d=0,i.clip=null,i.dashing=!1,i.yaw=Math.atan2(-i.x,-i.z),y("rise","rise"),n("hush"));return}if(P(t.d-F*N),t.d>=130&&(t.front=Math.max(t.front,Math.min(168,t.d-2.4))),!t.air&&(t.d<t.front||!lx(i.x,t.d,t.lane)))return k();if(t.pulse+=A,t.beat==="record")t.action=!t.air&&Ii.some(B=>B.d-t.d>0&&B.d-t.d<=3.36&&Math.abs(B.x-i.x)<vr.x)?"jump":null,u.record(A,Z),t.stress=W(t.recordTime,48,60),t.d>=mr&&t.stage!=="miss"&&(t.stress=0,y("replay"),n("pass"));else if(t.beat==="replay"){if(u.replay(A),t.stage==="miss")return;t.d>=112&&(y("stairs"),t.echo=null,t.hazards.length=0)}else if(t.beat==="stairs"){let B=t.answerAt!=null&&t.clock>=t.answerAt;t.d>=112&&t.d<130&&(B||t.t>.46&&t.pulse>=1.83)&&!t.air&&(t.answerAt=null,t.pulse=0,n("answer",t.lane)),t.d>=168&&(y("seal"),n("pass"))}else t.beat==="seal"&&C(A,D)}function _(A,R,F,D){let I=t.t;if(t.beat==="launch")t.launch=Math.min(1,I/4),i.x*=Math.exp(-3*A),i.z+=(6.1-i.z)*(1-Math.exp(-3*A)),t.wind=1-W(I,2.7,4),I<.4&&r.launch!==r.jump?z(r.launch,I,!1):I<2.96||r.dive===r.jump?z(r.jump,I):z(r.dive,I-2.96,!1),I>=4&&(y("suspend","suspend"),i.x=0,i.z=6.1,n("hush"));else if(t.beat==="suspend"){if((t.deaths>0||c.has("suspend"))&&I>.35&&(t.action="skip",D)){c.add("suspend"),I<Hn&&n("collision"),y("return","fall"),n("fall");return}I>=Hn&&I-A<Hn&&n("collision"),I>=6.5&&(c.add("suspend"),y("return","fall"),n("fall"))}else{let G=Math.min(1,I/12.5);t.drop=135*G,t.wind=.44+.55*W(I,0,2),F&&p<=0&&(p=.85,n("dash")),i.dashing=p>.49,p=Math.max(0,p-A),i.x=Ut(i.x+R*A*(i.dashing?8:4.9),-6,6),h===3&&(i.x*=Math.exp(-A*3)),i.yaw=Math.PI,i.dashing?z(r.airDash,.85-p,!1):z(G<.19||G>.88?r.plunge:r.jump,I+4);let H=t.gates[h];if(H&&H.at-I<=3&&!m&&(n("gate"),m=!0),H&&I>=H.at){if(Math.abs(i.x-H.x)>H.radius)return k();h++,m=!1,n("through")}G===1&&(y("land","land"),t.wind=t.landed=i.x=0,i.dashing=!1,z(r.land,r.landTime,!1),n("land"))}}function L(A,{x:R=0,z:F=0,jump:D,dodge:I,sprint:G,attack:H}={}){for(;A>0&&!t.done;){let Z=Math.min(A,.016666666666666666);t.clock+=Z,t.stage!=="miss"&&(t.t+=Z);let N=!!(D||I||H);if(t.stage==="run")S(Z,R,F,D,I,G);else if(t.stage==="rise")b(Z,N);else if(t.stage==="miss"){if(!t.autoRetry&&t.retry>=1.15)return;if(t.retry+=Z,i.fallTime=t.retry,i.y=f-9*t.retry*t.retry,t.retry>=1.45){M();return}}else t.stage==="land"?(t.landed=t.t,i.time=r.landTime+t.t,t.t>.95&&(i.clip=null),t.t>2.25&&(t.stage="done")):_(Z,R,I,N);D=I=H=!1,A-=Z}}if(M(null),e){w(e);let A=e==="crossing"?"record":e==="jump"?"seal":e==="fall"?"return":e;l[A]&&g(A)}return t}var Is=[[24,31],[52,62]],fx=[29,52,67],_l=11.8,Ll=10.35,Op=(t,e,n)=>Math.min(n,Math.max(e,t));function Pt(t,e,n){let a=Op((t-e)/(n-e),0,1);return a*a*(3-2*a)}function Bs(t){return(2.35+3.65*Pt(t,0,12))*(1-Pt(t,76,88))}function Rl(t){return 1.36+1.04*Pt(t,0,12)}function Fl(t){return t<0?2.56+1.15*Pt(t,-14,0):Math.max(2.56,Math.sqrt(Math.max(0,100-(t-99)**2)))}function qp(t,e){return e<-73||e>128?!1:e<0||e>=88?Math.abs(t)<=Fl(e):t<0&&Is.some(([n,a])=>e>n&&e<a)?!1:Math.abs(Math.abs(t)-Bs(e))<=Rl(e)}function Up(t,e,n){let{player:a,traversal:i}=t,r=()=>a.z+t.d,o,s,c,l,u,f,d,p,h,m,v,x,g;function y(D,I,G=1){let{x:H,y:Z,z:N}=I;t.fx={kind:D,at:t.clock,x:H,y:Z,z:N,side:G}}function w(D,I,G,H,Z,N=1,B=0,Y=!1){t.rival={x:D,y:I,z:G,yaw:B,clip:H,time:Math.max(0,Z),loop:Y,opacity:N}}function M(){t.rival=t.fx=t.threat=null,t.action=null}function k(D,I){M(),t.route=I?.route??(D==="towers"||D==="mirrors"?D:null),t.approach=I?.approach?{...I.approach}:{route:t.route,left:0,right:0,counters:0,attacks:0,dodges:0},t.route&&t.d<88&&(a.x=t.route==="towers"?-6:6),t.platform=-1,t.radius=15,t.breach=null,g=null,x=0,t.escaped=t.d>96,t.shattered=t.d>-35?5:-1,t.reveal=t.d>=-35?1:0,o=s=l=u=0,f=-10,c=d=null,m=t.d>-35,h=t.d>-17,p=!1,v=t.route==="towers"?-1:1}function z(D,I){if(D<0&&I>=0&&!t.route&&(t.approach.route=t.route=a.x<0?"towers":"mirrors",v=a.x<0?-1:1,e("pass")),t.route&&D<88){let G=H=>Bs(Math.max(0,H));a.x+=v*(G(I)-G(D))}}function P(){let{d:D,clock:I}=t;if(t.rival=null,D<-35?(w(-2.35,-5.25,a.z-13+Math.sin(.65*I)*1.5,"walk_combat_loop_f_0",I,Pt(D,-67,-59),Math.PI,!0),t.rival.inverted=!0):m||(m=!0,t.shattered=0,y("vanish",{x:-2.35,y:5.25,z:a.z-13},-1),e("rift")),D>=-25&&!h){let G=Pt(D,-25,-17);x||=a.x>.25?-1:1,w(1.55*x,6*(1-G),a.z+1.8-4.8*G,"attack_air_to_floor_02_loop",I,Pt(D,-25,-23),Math.PI,!0),D>=-17&&(g={at:I,x:t.rival.x,z:t.rival.z},h=!0,y("split",t.rival,x),e("collision"))}if(g&&I-g.at<.86){let G=I-g.at;w(g.x,0,g.z,"attack_air_to_floor_02_end",G,1-Pt(G,.47,.86),Math.PI)}}function b(D){Math.abs(D)>.2&&t.approach[D<0?"left":"right"]++}function T(D,I){let G=fx[o];if(G==null||t.d<G-10)return;let H=o===1?-1:1,Z=6+H*3.25,N=r()-G;t.cut||(t.cut={at:G,side:H,x:6+H*.81},y("portal",{x:Z,y:0,z:N},H));let B=t.cut,Y=G-t.d,J=Pt(t.d,G-10,G-6);if(B.parry&&!B.resolved&&t.clock>B.guardUntil&&(B.parry=!1),Y<=.35+I*.47&&!B.resolved&&(t.action="guard",D&&!B.parry&&(B.parry=!0,B.guardAt=t.clock,B.guardUntil=t.clock+.55)),B.parry&&!B.resolved&&!t.air&&(a.upper="guard",a.clip=i.guard,a.time=Math.min(.22,t.clock-B.guardAt),t.action=null),Y<=.35&&!B.resolved){let q=Math.abs(a.x-B.x)>1.55,Q=B.parry&&t.clock<=B.guardUntil;if(!q&&!a.dashing&&!Q)return y("hit",a,H),n();B.resolved=!0,B.hitTime=t.clock,Q&&!q&&!a.dashing?(B.countered=!0,t.approach.counters++,y("clash",a,H),e("through")):(a.dashing&&t.approach.dodges++,b(a.x-6),y("cut",{x:Z,y:0,z:N},H)),t.action=null}let E=t.clock-(B.hitTime??t.clock);B.countered&&B.resolved&&E<.5&&!t.air&&(a.upper="counter",a.clip=i.counter,a.time=E);let O=Pt(t.d,G-3,G-.25),U=Pt(E,.2,.7);w(Z-H*(J*.57+O*1.6)*(1-U),0,N,B.resolved&&B.countered?"hit_combat_f":"combo_attack_01_02",B.resolved?E+(B.countered?0:.274):.274*O,J*(1-U),-H*Math.PI/2),(Y<-3||U===1)&&(t.rival=t.cut=null,o++)}function C(D,I,G){P(),t.route==="mirrors"&&t.d<80&&T(I,G),t.route==="towers"&&t.air?.boost&&!t.air.spent&&t.air.time>.22&&(t.action="dash"),t.d>81&&!t.escaped&&t.stage==="run"&&(w(0,0,r()-101,"idle_combat",t.clock,Pt(t.d,81,88),0,!0),t.d>=96&&!t.air&&(t.stage="clash",t.platform=0,a.dashing=!1,a.yaw=Math.PI,t.stress=0,t.action=null,e("gate")))}function S(D){c={at:t.platform,counter:D,radius:t.radius,side:a.x>0?-1:1},t.action=null,t.threat=null,D?(t.approach.counters++,y("clash",a),e("through")):e("rift")}function _(D,I,G,H){let Z=t.platform+=D;if(a.clip=null,a.loop=!1,c){a.dashing=!1;let he=Z-c.at,ne=Pt(he,0,1);c.counter&&he<.7&&(a.clip=i.counter,a.time=he);let X=c.counter?1.5*Math.sin(ne*Math.PI)-ne*ne*3.2:5*ne,re=c.counter?a.x*(1-ne)+c.side*7.8*ne:a.x*.5;w(re,X,a.z-2-5*ne,c.counter?"hit_combat_f":"jump_combat_loop_0",he,1-Pt(he,.69,.99)),c.counter&&he>.53&&!t.breach&&(t.breach={x:re,d:r()-t.rival.z,at:t.clock},y("split",{x:re,y:0,z:t.rival.z},c.side));let we=Pt(he,.56,1.1);t.radius=Math.min(c.radius,c.radius*(1-we)+Math.max(2.9,Math.abs(a.x)+.4)*we),t.stress=Math.max(t.stress,ne),he>=1.1&&(t.rival=null,t.stage="run",t.escaped=!0,t.stress=0,t.flash=1,t.platform=-1);return}let N=[2.25,4.34,6.16],B=N[s]-Z;if(l=Math.max(0,l-D),u=Math.max(0,u-D),u<=0&&l<=0&&(G?l=.62:H&&(u=.73,e("dash"))),a.dashing=u>.18,a.x+=I*D*(a.dashing?7.1:4.45),a.yaw=Math.atan2((t.rival?.x??0)-a.x,-2.8),t.stress=Math.min(1,Z/6.16),t.radius=8.7-t.stress*5.8,Math.abs(a.x)>t.radius)return n();(l>0||a.dashing)&&(l>0&&(a.upper="guard"),a.clip=l>0?i.guard:i.roll,a.time=l>0?.62-l:.73-u),B<1.36&&!t.threat&&(t.threat={x:a.x,at:t.d,side:s===1?-1:1},y("warn",t.rival,t.threat.side)),t.threat&&(t.threat.remaining=B);let Y=t.threat?.x??a.x,E=5-3.42*Pt(.48-B,0,.48),O=["combo_attack_01_01","combo_attack_01_04","combo_attack_01_02"][s],U=[.384,.268,.274][s],q=Pt(Z-f,0,.46),Q=t.threat?1:Pt(Z,0,1);if(w(Y*Q,0,a.z-1.58-(E-1.58)*q,t.threat?O:"idle_combat",t.threat?U-B:Z,1,Math.atan2(a.x-Y*Q,E),!t.threat),t.action=B<=.51&&!l&&!u?"guard":null,!(B>0)){if(l>.09&&Math.abs(a.x-Y)<1.47)return S(!0);if(Math.abs(a.x-Y)<1.47&&!a.dashing)return y("hit",a),n();b(a.x-Y),a.dashing&&t.approach.dodges++,y("cut",t.rival,t.threat.side),t.action=t.threat=null,f=Z,++s===N.length&&S(!1)}}function L(){y("evade",a,-1)}function A(){let D=t.launch;if(D<.17)return;let I=v,G=Pt(D,.17,.64);w(a.x+I*(2.3+1.15*G),a.y-5.2+6.58*G,a.z+1.5-3.8*Pt(D,.17,.85),"jump_combat_loop_0",t.clock,Pt(D,.17,.38),-I*1.6,!0)}function R(D,I,G,H,Z){if(D>=7.2){t.rival=null,D<Ll&&Math.abs(a.x)>1.52&&(t.action=a.x>0?"left":"right"),D>=10.45&&w(0,(1-Pt(D,10.45,_l))*4,0,D<11.6?"attack_air_to_floor_02_loop":"idle_combat",D,Pt(D,10.45,11.45),0,!0);return}let N=D<4.38,B=N?2.91:6.1,Y=N?v:-v,J=B-D,E=N?"attack":"dash",O=Pt(D,B-1.52,B),U=d?.at===B;if(J<1.52&&!U&&!p&&(p=!0,y("warn",a,Y),e("gate")),J<1.12&&!U){if(t.action=E,N?G||H:Z)d={at:B,start:D,parry:N&&H},N?H?t.approach.counters++:t.approach.attacks++:(t.approach.dodges++,b(I)),t.action=null,e(N?"through":"dash"),y(N?"clash":"evade",a,Y);else if(J<0)return y("hit",a,Y),n()}let q=d?.at===B,Q=q?D-d.start:0,he=Pt(Q,.1,1.03),ne=q?1:O,X=a.x+Y*(3.45-2.04*ne+he*5),re=(1-ne)*1.38+he*(N?3:-5),we=a.z-2.3+2.11*ne-1.7*he;if(w(X,re,we,q&&N?"hit_combat_f":O>0?"combo_attack_air_02":"jump_combat_loop_0",q?Q:O>0?.23-J:D,(1-he)*(N?1:Pt(D,4.38,4.91)),-Y*1.57,O===0),q&&Q<.61&&(a.clip=N?d.parry?i.airCounter:i.airAttack:i.airDash,a.loop=!1,a.time=Q+(N&&!d.parry?i.airLeadIn:0),a.dashing=!N,a.yaw=Y*1.57),N&&D>4&&(p=!1),!N&&q){if(Q<.52){let Te=Pt(Q,0,.52),De=(Te-(d.lastKnock??0))*(-Y*3.35);d.lastKnock=Te,a.x=Op(a.x+De,-3.4,3.4)}Q>=.52&&Math.abs(a.x)>1.52&&(t.action=a.x>0?"left":"right")}}function F(){w(0,0,0,"idle_combat",t.clock,1,0,!0)}return{reset:k,move:z,run:C,clash:_,chase:A,boost:L,aerial:R,land:F}}var gr=155,nn=[[-5,60],[65,128]],gt={from:88,to:105,inner:1.06,outer:3.4,flare:6},ba=120,Hp=(t,e,n)=>t+(e-t)*n,Es=2.65,dx=nn[0][1]-6;function Dl(t){let e=Math.min(t-gt.from,gt.to-t);return Hp(2.56,gt.outer,Ut(1+e/gt.flare,0,1))}function px(t,e,n){return e>=n&&Math.abs(t)<=Dl(e)&&(e<gt.from||e>gt.to||Math.abs(t)>=gt.inner)&&nn.some(([a,i])=>e>=a&&e<=i)}function $p(t){return{weapon:t,upper:null,x:0,y:0,z:194,yaw:Math.PI,fallTime:0,dashing:!1,clip:null,loop:!1,time:0}}function Vp(t="easy",e,n=()=>{},a="nodachi",i=1,{autoRetry:r=!0}={}){let o=$p(a),s=po(a),c={player:o,autoRetry:r,startChase(){t!=="hard"||c.chasing||c.stage!=="run"||c.d>=p+5||(c.active=c.chasing=!0,c.flash=.18,n("rift"))},tier:t,primary:a,traversal:s,deaths:0,step:Z,reset:Y=>{Y||!C?(C=null,L(p,void 0,null)):(L(C.d,C.shortcut,C),C.name==="fall"&&(A(),H(0,0,!1)))},get done(){return c.stage==="done"}};if(t==="nightmare")return Gp(c,e,n,i);let l=t==="hard"?Up(c,n,R):null,u=l?_l:9.4,f=s.launch===s.jump?0:.39,d=s.dive===s.jump&&s.plunge===s.jump,p=l?-68:0,h=[l?Ll:6.25],m=l?1.42:1.87,v,x,g,y,w,M,k,z,P,b,T,C=null;function S(Y,J,E){if(!l)return;let O={crossing:1,towers:2,mirrors:2,clash:3,jump:4,launch:4,fall:5};C&&(O[C.name]??0)>=(O[Y]??0)||(C={name:Y,d:J,shortcut:E??c.route,route:c.route,approach:c.approach?{...c.approach}:null},c.checkpoint=Y)}function _(Y){l?.move(c.d,Y),c.d=Y,o.z=194-Y,c.reveal=l?Math.max(W(Y,-62,-34)*.34,W(c.shattered,0,1.56)):Math.max(W(Y,40,47),W(c.shattered,0,1.56)),c.front=Math.max(c.front,Y-2.2),l&&Y>=91&&S("clash",91)}function L(Y=p,J,E){Object.assign(o,$p(a)),Object.assign(c,{d:Y,span:+(Y>=nn[1][0]),clock:0,stage:"run",drop:0,launch:0,takeoff:null,stress:0,wind:0,retry:0,chasing:!1,gate:null,gateReady:!1,through:-1,landed:-1,cut:null,action:null,shattered:Y>40?5:-1,front:p-5,air:null,flash:0,active:!1,checkpoint:C?.name??null}),x=Y,v=g=y=w=0,k=!1,z=P=Y>40,M=-10,l?.reset(J,E),_(Y)}function A(){c.stage="fall",c.active=!0,c.front=gr,c.wind=.44,o.yaw=Math.PI,_(gr),n("fall")}function R(){c.stage="miss",c.deaths++,T=o.y,c.rival=c.threat=null,o.clip=o.upper=null,o.dashing=!1,c.air=c.action=c.cut=c.gate=null,c.gateReady=!1,c.wind=0,n("miss")}function F(){l&&S("launch",116),c.stage="launch",o.clip=s.launch,o.loop=!1,o.time=0,c.takeoff=c.d,b=o.x,c.air=c.action=c.cut=null,c.stress=0,o.yaw=Math.PI,o.dashing=!1,n("lift")}function D(Y,J){let E=c.launch=Math.min(1,c.launch+Y/Es),O=Es*E,U=gr-c.takeoff,q=(194-gr-6.1)*1.25/u,Q=E+(1-q*Es/U)*E*(1-E);_(c.takeoff+U*Q),c.front=Math.max(c.front,c.takeoff+O*15),c.wind=.45+.47*Math.sin(Math.PI*E),b=Ut(b+J*Y*3,-3.4,3.4),o.x=b,o.y=48*E*(1-E),O<f?mi(o,s,s.launch,O,!1):O<1.92||s.dive===s.jump?mi(o,s,s.jump,O-f,!0):mi(o,s,s.dive,O-1.92,!1),l?.chase(),E===1&&A()}function I(){return l?c.route==="towers"&&Is.find(([Y])=>c.d>=Y-7&&c.d<=Y):c.span===0&&c.d>=dx&&[nn[0][1],nn[1][0]]}function G(Y,J,E,O,U,q,Q){if(!c.active&&!(J||E||O||U))return;c.active=!0,c.shattered>=0&&(c.shattered+=Y);let he=I(),ne=q?7.69:4.45;if(!c.air&&(O||he&&U)){if(c.d>=ba&&O)return F();g=0;let re=l&&he===Is[1],we=re?1.87:he?l?1.3:U?.76:1.02:.88,Te=he?Math.max(he[1]+1.4-c.d,ne*we):-E*ne*we;c.air={time:0,duration:we,velocity:Te/we,dodge:!O,crossing:he,boost:re},n(O?"jump":"dash")}else!c.air&&g<=0&&U&&(g=.38,n("dash"));if(o.clip=null,o.loop=!1,o.dashing=g>0||!!c.air?.dodge,o.x+=J*Y*(c.air?4.45:ne),c.air){let re=c.air;re.time+=Y;let we=Math.min(1,re.time/re.duration);if(re.boost&&!re.spent){if(U&&re.time>.22)re.spent=re.time,l.boost(),n("dash"),c.flash=.31;else if(re.time>1.38)return R()}_(c.d+Y*(re.velocity-(re.crossing?Math.max(0,E)*ne:0))),o.y=(re.boost?4.65:re.dodge?.82:l&&re.crossing?2.97:1.8)*4*we*(1-we),re.spent&&(o.y+=1.27*Math.sin(Math.PI*(re.time-re.spent)/(re.duration-re.spent))),o.yaw=Math.atan2(J,-re.velocity);let Te=re.spent&&re.time-re.spent<.53;Te&&(o.dashing=!0),mi(o,s,o.dashing?s.airDash:s.jump,Te?re.time-re.spent:re.time,!o.dashing),we===1&&(c.air=null,c.flash=.36)}else{let re=g>0&&!J&&!E?-1:E;_(c.d-re*Y*(g>0?12:ne)),(J||re)&&(o.yaw=Math.atan2(J,re)),g>0&&(o.clip=s.dash,o.time=.38-g,g-=Y)}if(c.chasing&&(c.front+=Y*3.6,c.d>=-12&&(c.chasing=!1)),!c.air){if(l?c.d<c.front||c.d>89&&c.d<109&&Math.abs(o.x)>c.radius||!qp(o.x,c.d):!px(o.x,c.d,c.front))return R();c.span=+(c.d>=nn[1][0])}!l&&!z&&c.d>=24&&(z=!0,n("pass")),!l&&!P&&c.d>=40&&(P=!0,c.shattered=0,n("rift"));let X=I()||c.d>=ba;if(c.action=!c.air&&X?"jump":null,c.wind=.34*c.reveal+(q&&E<0?.15:0),c.d>=x+.16||c.d<p+5||c.air?.crossing?(v=0,x=c.d):v+=Y,c.stress=v/(c.action?3.8:2.35),c.chasing&&(c.stress=Ut(1-(c.d-c.front)/3,0,1)),c.stress>=1)return R();l&&(l.run(Y,Q,ne),c.stage==="clash"&&(v=g=0,x=c.d))}function H(Y,J,E,O,U){y+=Y;let q=Math.min(1,y/u),Q=h[w]-y,he=Q<=m&&Q>=0;if(he&&!k&&(k=!0,n("gate")),he&&E&&(!l||Math.abs(o.x)<=1.52))M=y,k=!1,w++,n("through");else if(Q<0)return R();c.through=y-M<.9?y-M:-1,c.gateReady=k&&(!l||Math.abs(o.x)<=1.52),c.action=k?"dash":null;let ne=l?y>5.4&&w===0:Q<2.76;c.gate=c.through>=0?-18*c.through:ne?(l?7.7:16)*Q:null,c.drop=135*(q+.25*Math.sin(Math.PI*2*q)/(Math.PI*2)),c.wind=(.47+.53*W(q,0,.31))*(k?.47:1),o.yaw=Math.PI,l&&w?o.x*=Math.exp(-Y*11):o.x=Ut(o.x+J*Y*4,-3.4,3.4)*(l?1:1-W(q,.86,.998)),o.z=Hp(194-gr,6.1,c.drop/135),o.y=0,o.dashing=c.through>=0&&c.through<.44;let X=q<.18||q>.88?s.plunge:s.jump,re=d?Es-f+y:y;mi(o,s,o.dashing?s.airDash:X,o.dashing?c.through:re,!o.dashing),l?.aerial(y,J,O,U,E),q===1&&(l&&(o.x=0,l.land()),c.stage="land",c.landed=0,c.wind=0,c.flash=1,o.clip=s.land,o.loop=!1,o.time=s.landTime,n("land"))}function Z(Y,J={}){let{x:E=0,z:O=0,jump:U,dodge:q,sprint:Q,attack:he,guard:ne}=J;for(;Y>0;){let X=Math.min(Y,.016666666666666666);if(o.upper=null,c.clock+=X,c.flash=Math.max(0,c.flash-X*1.75),c.stage==="run")G(X,E,O,U,q,Q,ne);else if(c.stage==="clash")l.clash(X,E,ne,q);else if(c.stage==="launch")D(X,E);else if(c.stage==="fall")H(X,E,q,he,ne);else if(c.stage==="land")c.landed+=X,l?.land(),o.time=s.landTime+c.landed,c.landed>.95&&(o.clip=null),c.landed>2.25&&(c.stage="done");else if(c.stage==="miss"){if(!c.autoRetry&&c.retry>=1.15)return;if(c.retry+=X,c.drop||(c.front+=X*7),o.y=T-9*c.retry*c.retry,o.fallTime=c.retry,c.retry>=1.45){c.reset(!1);return}}U=q=he=ne=!1,Y-=X}}let N={crossing:-14,towers:12,mirrors:12,clash:91,jump:116,fall:gr},B=l?Object.hasOwn(N,e)?N[e]:p:e==="crossing"?50:e==="jump"?116:0;return L(B,e),l&&Object.hasOwn(N,e)&&S(e,B,e),e==="fall"&&(A(),H(0,0,!1)),c}var Ws={leap:"Leap",jump:"Jump",dash:"冲刺",guard:"反击",attack:"斩击",left:"Steer",right:"Steer",skip:"Skip"},Np={left:"\u25C0",right:"\u25B6"};function Yp(t,e,n){if(!t||t.stage==="miss"||!Ws[t.action])return null;let a=t.action==="jump"&&t.d>=ba?"leap":t.action,i=a==="leap"||a==="skip"?"jump":a,r=n&&Np[i]||n?.(i)||bn(e,i)[0];return{action:a,id:i,key:r,label:Ws[a]}}function Xp(t,e,n){let{aerial:a,blades:i}=t.foe.mind,r=t.unit,o=i?.theft;return o&&!o.broken&&!o.next&&o.at-i.time<=t.combat.rules.parryWindow+t.combat.tick?{action:"guard",id:"guard",key:n?.("guard")||bn(e,"guard")[0],label:Ws.guard}:a&&!a.gravity&&a.frame>=a.lock&&a.frame<a.strike&&!a.contact&&r&&Math.hypot(r.x-a.mark.x,r.z-a.mark.z)<=a.mark.radius?{action:"attack",id:"attack",key:n?.("attack")||bn(e,"attack")[0],label:Ws.attack}:Rs(a)?{action:"escape",id:"jump",key:n?.("jump")||bn(e,"jump")[0],label:"Escape"}:null}function Kp(t,e){if(t.hidden=!e,!e||t.dataset.action===e.action&&t.dataset.key===e.key)return;t.dataset.action=e.action,t.dataset.key=e.key??"",Np[e.id]?delete t.dataset.skill:t.dataset.skill=e.id;let[n,a]=t.children;n.hidden=!e.key,n.textContent=e.key??"",a.textContent=e.label}function Zp(){let t=new Map,e=0;function n(){for(let a of t.keys())t.set(a,-1/0)}return{reset(){t.clear(),e=0},read(a,i){let r=i.stage==="run";if((!r||i.clock<e)&&n(),e=i.clock,!a?.skills)return a;let o=u=>a.skills.some(f=>f.action===u),s={...a,jump:o("jump"),guard:o("guard"),attack:o("attack")},c=r?i.action==="dash":i.stage!=="rise"||i.action==="skip",l=!1;for(let{key:u,action:f,up:d,cancel:p}of a.skills)if(f==="dash"&&(c?(l=!0,t.set(u,-1/0)):t.set(u,r?i.clock:-1/0)),f==="roll"&&(l=!0),d&&t.has(u)){let h=i.clock-t.get(u);r&&!p&&h>=0&&h<.16&&(l=!0),t.delete(u)}return{...s,dodge:l,sprint:r&&t.size>0}}}}var hx={"hard-opening":[[0,"Heh..."],[2.4,"You came back."],[4.32,"I gave you my word."],[6.56,"Look up."],[8.68,"Every mirror in this hall bears witness."],[11.65,"Give them something to remember."],[13.98,"Run."],[15.35,""]],"hard-ending":[[0,"Heh..."],[2.77,"Look at them."],[4.14,"Every one of them knew what you would do."],[7.2,"And then you chose differently."],[9.7,""],[10.61,"That will be all."],[11.99,"The next trial is mine alone."],[14.77,"You have my full attention."],[17.6,""]],"hard-ending-gaze":[[0,"Heh..."],[2.05,"Look at them."],[3.43,"Every eye in this hall was on you."],[6.53,"You held their gaze."],[8.52,""],[9.57,"That will be all."],[10.94,"The next trial is mine alone."],[13.57,"You have my full attention."],[16.58,""]],"nightmare-opening":[[0,"Heh..."],[2.86,"You accepted."],[4.37,"Good."],[5.42,"I sent the witnesses away."],[7.41,""],[8.48,"Come closer."],[9.73,"I want to see the instant you decide."],[12.9,"Before even your shadow knows."],[15.62,""]],"nightmare-ending":[[0,"Heh..."],[2.45,"All this time, you thought those mirrors were for me."],[6.66,"Look beside you."],[8.13,"I gave you my attention."],[10.21,"My strength remains my own."],[12.61,""],[13.49,"Your trials are over."],[15.4,"We'll meet again."],[16.93,"Next time..."],[18.31,"bring them all."],[20.43,""]]};function Gs(t,e){return hx[t].findLast(([n])=>n<=e)?.[1]??""}var mx={"hard-opening":.035,"nightmare-opening":.046,"hard-ending":.093,"hard-ending-gaze":.085,"nightmare-ending":.081};function Os(t){let e=new Map,n=new Map,a=new Set;function i(f){if(e.has(f)||!t.audible)return;let d="/app/motions/audio/morrow/"+f+".mp3";e.set(f,null),a.add(d),t.sampleFile(d).then(p=>{p?e.set(f,p):e.delete(f)},()=>{e.delete(f)})}function r(f){t.speech&&t.levels.voices&&i(f),t.levels.music&&i(f.replace("-gaze","")+"-score")}function o(){for(let[f,d]of n){if(!t.voices.delete(f))continue;let p=t.ctx.currentTime;d.cancelScheduledValues(p),d.setTargetAtTime(0,p,.015),f.stop(p+.09)}n.clear(),s.clear()}let s=new Set;function c(f,d,p,h,m){let v=e.get(f);if(!v||s.has(f)||t.voices.size>=22)return;let x=Math.min(v.duration,m);if(h>=x)return;let{ctx:g,voices:y}=t,w=g.createBufferSource(),M=g.createGain(),k=g.currentTime,z=x-h,P=Math.min(.035,z*.35),b=Math.min(.32,Math.max(.015,z-P)),T=k+Math.max(P,z-b);w.buffer=v,w.connect(M),M.connect(d),M.gain.setValueAtTime(0,k),M.gain.linearRampToValueAtTime(p,k+P),M.gain.setValueAtTime(p,T),M.gain.linearRampToValueAtTime(0,k+z),w.onended=()=>{y.delete(w),n.delete(w)},s.add(f),n.set(w,M.gain),y.add(w),w.start(k,h,z)}function l(f,d,p,h=1/0){if(!p||!t.audible||d>=h)return o();r(f),!(d<0)&&(t.speech&&t.levels.voices&&c(f,t.dialogue,.96,d,h),t.levels.music&&c(f.replace("-gaze","")+"-score",t.music,mx[f],d,h))}function u(){if(o(),e.clear(),t.samples)for(let f of a)t.samples.delete(f);a.clear()}return{prepare:r,update:l,silence:o,dispose:u}}var Sn=6.9,Vn=1.7475;function Jp(t=24){let n=t/24,a=l=>4.2+l*n,i=a(14.4),r=Math.max(a(20.88)+1.15,a(24)-1.97),o=r+1.22,s=o+Sn/Vn,c=s+2.1;return{scale:n,voiceAt:4.2,open:i,turnAt:r,walkAt:o,cross:s,seal:c,end:c+5.6}}var Bl=["/app/motions/audio/morrow/easy-ending.mp3","/app/motions/audio/morrow/easy-score.mp3"],Qp=()=>new Promise(t=>setTimeout(t,0));async function jp(t){let[e,n]=await Promise.all(Bl.map(y=>t.sampleFile(y)));if(!e)return{};if(!n||e.sampleRate!==n.sampleRate||Math.abs(e.duration-n.duration)>.05)return{combined:e};let{length:a,sampleRate:i}=e,r=t.ctx.createBuffer(1,a,i),o=t.ctx.createBuffer(2,a,i),s=e.getChannelData(0),c=n.getChannelData(0),l=n.getChannelData(n.numberOfChannels-1),u=r.getChannelData(0),f=o.getChannelData(0),d=o.getChannelData(1),p=10**(-13/20),h=10**(-3/20),m=20.6*i,v=21.4*i,x=n.length,g=65536;for(let y=0;y<a;y+=g){let w=Math.min(a,y+g);for(let M=y;M<w;M++){let k=M<m?p:M>=v?h:p*10**(.5*(M-m)/(v-m));if(M<x){let z=c[M]*k,P=l[M]*k;f[M]=z,d[M]=P,u[M]=s[M]-(z+P)*.5}else u[M]=s[M]}w<a&&await Qp()}return t.clips&&t.levels?.effects&&!t.clips.get("morrow_seal")?.[0]&&await vx(t),{voice:r,music:o}}var vo=1.16;function Il(t,e,n){let a=0,i=0;for(let r=0;r<t.length;r++){let o=r/e-vo,s=2*n()-1;a+=.042*(s-a),i+=.27*(s-i);let c=(2*a+.18*i)*Math.max(0,1+o/vo)**2,l=2*Math.PI*(44*o+2.8*(1-Math.exp(-Math.max(0,o)*32))),u=(.9*Math.sin(l)+a*4)*Math.exp(-6*o),f=.18*a*Math.exp(-2.9*o);t[r]=Math.tanh(o<0?c:u+f)}}async function vx(t){let e="morrow_seal",n=t.clips.get(e)?.[0];if(n)return n;let a=24e3,i=t.ctx.createBuffer(2,Math.round(a*(vo+2.2)),a),r=Oe(18791);return Il(i.getChannelData(0),a,r),await Qp(),Il(i.getChannelData(1),a,r),t.clips.set(e,[i]),i}function gx(t){if(!t.levels.effects)return;let e="morrow_seal",n=t.clips.get(e)?.[0];if(n)return n;let a=24e3,i=t.ctx.createBuffer(2,Math.round(a*(vo+2.2)),a),r=Oe(18791);for(let o=0;o<2;o++)Il(i.getChannelData(o),a,r);return t.clips.set(e,[i]),i}var xx=()=>{};function eh(t,e,n,{voice:a,music:i,combined:r}){if(!t.audible||e>=n.end)return xx;let o=gx(t),{ctx:s,voices:c}=t,l=s.currentTime,u=[];function f(d,p,h,m){if(!d||c.size>=22||e>=m+d.duration)return;let v=s.createBufferSource(),x=s.createGain();v.buffer=d,v.connect(x),x.connect(p);let g=Math.max(0,e-m);x.gain.value=g?0:h,g&&x.gain.setTargetAtTime(h,l,.003),c.add(v),v.onended=()=>c.delete(v),v.start(l+Math.max(0,m-e),g),u.push({source:v,gain:x.gain})}return t.speech&&t.levels.voices&&f(a??(t.levels.music?r:null),t.dialogue,.95,n.voiceAt),t.levels.music&&f(i,t.music,.475,n.voiceAt),f(o,t.effects,.29,n.seal-vo),()=>{for(let{source:d,gain:p}of u){if(!c.delete(d))continue;let h=s.currentTime;p.cancelScheduledValues?.(h),p.setTargetAtTime(0,h,.004),d.stop(h+.025)}}}var El={hard:17.8,nightmare:16.5},Wl=262,xo={hard:.418,nightmare:.657},xr=(t,e,n)=>t+(e-t)*n;function th(t,e){let n=t.tier==="hard";return t.stage!=="run"||t.deaths||!El[t.tier]?{}:!n&&e>=El.nightmare&&t.beat==="arrival"?{z:-1}:e<1&&t.player.z>(n?Wl:11.6)-.76?{z:-.34}:{}}function wx(t,e,n,a,i){let r=Math.max(e,W(n,0,15)),o=W(r,.18,.26)*(1-W(r,.81,.91)),s=t.rival;return i&&s?{...s,opacity:Math.max(s.opacity,o)}:r>=.91&&s?{...s,opacity:s.opacity*W(r,.91,1)}:{x:-2.35,y:-5.25,z:Wl-35+Vn*a,yaw:0,clip:"walk_combat_loop_f_0",time:a,loop:!0,inverted:!0,opacity:o}}function ah(t,e,n=El[t.tier],a=!1){let{tier:i,player:r,beat:o,t:s}=t,c=i==="hard",l=o==="rise";if(!n||t.deaths||(c?t.stage!=="run"||t.route||t.d>=-35:i!=="nightmare"||!(o==="arrival"||l)))return t.opening=null;let u=Ut(e/n,0,1),f=c?t.d- -68:11.6-Math.hypot(r.x,r.z),d=Math.hypot(r.x,(c?Wl:11.6)-r.z),p=!!(t.opening?.movedRelease||d>1.08||t.air||r.dashing),h=!!(t.opening?.release||p),m=h&&!t.opening?.release,v=!!t.opening?.fast||f>(c?4:1.35)||l,x=c?W(f,12,23):l?W(s,.11,.72):0,g=(c?1-W(u,.88,1):1)*(1-x),y=c&&u>=1||x>=1,w=Math.max(u,W(f,0,10)),M=c?W(w,.349,.384)*(1-W(w,.422,.536)):0,k=c?W(w,.49,.649):0,z=c?0:W(u,.763,.823)*(1-W(u,.881,.936))*(1-h),P=t.active?t.opening?.started??t.clock-e:void 0,b=P==null?0:t.clock-P,T=t.opening?.onPath||h&&u<.18,C=c?wx(t,u,f,b,T):{x:0,y:0,z:0,yaw:0,clip:"idle_combat",time:t.clock,loop:!0,opacity:l?1-W(s,.61,.72):1};return c&&!y&&(t.rival=C),t.opening={tier:i,opening:!0,time:e,base:e,duration:n,progress:u,reduced:a,done:y,fade:g,fast:v,started:P,onPath:T,release:h,movedRelease:p,cut:m,view:t.opening?.view,look:M,witness:k,shadow:z,x:C.x,z:C.z,yaw:C.yaw,hero:r,boss:C}}function go(t,e,n){return{x:xr(t.x,e.x,n),y:xr(t.y,e.y,n),z:xr(t.z,e.z,n),distance:xr(t.distance,e.distance,n),pitch:xr(t.pitch,e.pitch,n),yaw:xr(t.yaw,e.yaw,n)}}function yx({progress:t,hero:e,boss:n}){let a=W(t,.015,.24),i=W(t,.24,.37),r={x:e.x,y:-2.18+.43*a-.7*i,z:e.z,distance:2.54+1.62*a-1.73*i,pitch:.81+.052*i,yaw:2.23+.83*W(t,0,.38)};if(t<xo.hard)return r;let o=W(t,xo.hard,.548),s={x:n.x+.03,y:2.78-.31*o,z:n.z,distance:2.43+1.39*o,pitch:-.184-.09*o,yaw:-.09-.38*o},c={x:e.x-.53,y:e.y+.55,z:e.z-4.6,distance:8.85,pitch:.056,yaw:-.293};return go(s,c,W(t,.522,.651))}function kx({progress:t,hero:e}){let n={x:0,y:5.18,z:-21,distance:16.7,pitch:-.115,yaw:0},a={x:.12,y:-.37,z:0,distance:6.3,pitch:-.033,yaw:-.05},i={x:-.13,y:.44,z:0,distance:2.26,pitch:-.135,yaw:-.26},r=go(n,a,W(t,.045,.305));if(t<xo.nightmare)return go(r,i,W(t,.308,.633));let o=W(t,xo.nightmare,.845),s={x:e.x,y:-1.88+.14*o,z:e.z-.43,distance:4.74-.23*o,pitch:.53-.08*o,yaw:1.68-.4*o},c={x:e.x-.55,y:e.y+.37,z:e.z-1.87,distance:6.95,pitch:-.069,yaw:.11};return go(s,c,W(t,.835,.957))}function nh(t,e,n,a){if(!n||n.done||n.reduced)return!1;let{hero:i,progress:r}=n,{look:o}=t,{yaw:s,pitch:c,distance:l}=o,u=n.view??={yaw:s,pitch:c,distance:l,releaseBlend:0,manual:!1,released:!1};if(r>=1)return!1;if(n.movedRelease||n.release&&!u.manual)return n.release=!0,u.released||(u.released=!0,t.boom=l*(t.camera.aspect<1?1.18:1),t.focus=i.y),!1;if((Math.hypot(s-u.yaw,c-u.pitch)>.28||Math.abs(l-u.distance)>.45)&&(n.release=!0,u.manual=!0),u.manual&&(u.releaseBlend=Math.min(1,(u.releaseBlend??0)+(a>0?a/.35:0)),u.releaseBlend>=1))return u.released||(u.released=!0,t.boom=l*(t.camera.aspect<1?1.18:1),t.focus=i.y),!1;let d={x:i.x,y:i.y,z:i.z,yaw:s,pitch:c,distance:l},p=n.tier==="hard",h=p?yx(n):kx(n),m=n.directing?W(r,.67,.782):W(r,.777,.931),v=Math.max(p?m:W(r,.902,.999),W(u.releaseBlend??0,0,1)),x=go(h,d,v);o.yaw=x.yaw,o.pitch=x.pitch,o.distance=x.distance;let g=xo[n.tier];return(u.last==null||u.last<g&&r>=g)&&(t.boom=x.distance*(t.camera.aspect<1?1.18:1),t.focus=x.y),u.last=r,t.follow({hero:x,boss:x,events:[],lock:null,visualTime:e.clock},a),Object.assign(o,{yaw:s,pitch:c,distance:l}),!0}function rh(t,e){let n=Os(t),a,i,r,o,s;function c(){r=void 0,n.silence()}function l(f){c(),o=f,i=0,s=1/0,a=null}function u(f,d,p,h,m,v){if(e&&a?.done)return a;let x=o&&f.tier==="hard"&&!f.deaths;m&&r!=null&&(i+=Math.max(0,h-r)*.001);let g=x&&!e&&!f.chasing&&i<13.98;if(g&&p?.jump)return f.startChase(),l(!1),f.opening=null,f.step(d,{}),null;if(x&&!e&&i>=13.98&&f.startChase(),f.step(d,e||g?th(f,i):p),!o)return null;if(r=m&&f.active?h:void 0,a=ah(f,i,void 0,v),!a||a.done)return c(),o=!1,a;a.directing=g,x&&!e&&!g&&(a.release=!0);let y=f.tier+"-opening";return m&&n.prepare(y),a.fast&&!Number.isFinite(s)&&(s=(f.tier==="hard"?[4.18,6.22,7.91,11.54,13.84,15.69]:[1.16,2.76,4.29,5.27,7.42,9.62,12.63,15.58]).find(M=>M>i+.06)??a.duration),a.matte=.77*(1-a.release)*a.fade,a.speaking=f.active&&i<Math.min(s,a.duration),a.caption=a.speaking?Gs(y,i):"",n.update(y,i,m&&a.speaking,Math.min(s,a.duration)),a.fast&&(a.matte*=1-W(i,s-.5,s)),a}return{step:u,reset:l,silence:c,get frame(){return a}}}var wo=class t extends pe{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let a=this,i=n.color!==void 0?new ol(n.color):new ol(8355711),r=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||t.ReflectorShader,l=n.multisample!==void 0?n.multisample:4,u=new Ad,f=new le,d=new le,p=new le,h=new Je,m=new le(0,0,-1),v=new ut,x=new le,g=new le,y=new ut,w=new Je,M=new ps(r,o,{samples:l,type:wd}),k=new de({name:c.name!==void 0?c.name:"unspecified",uniforms:Dd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});k.uniforms.tDiffuse.value=M.texture,k.uniforms.color.value=i,k.uniforms.textureMatrix.value=w,this.material=k,this.onBeforeRender=function(z,P,b){let T=this.getReflectionCamera(b);if(d.setFromMatrixPosition(a.matrixWorld),p.setFromMatrixPosition(b.matrixWorld),h.extractRotation(a.matrixWorld),f.set(0,0,1),f.applyMatrix4(h),x.subVectors(d,p),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(d),h.extractRotation(b.matrixWorld),m.set(0,0,-1),m.applyMatrix4(h),m.add(p),g.subVectors(d,m),g.reflect(f).negate(),g.add(d),T.position.copy(x),T.up.set(0,1,0),T.up.applyMatrix4(h),T.up.reflect(f),T.lookAt(g),T.far=b.far,T.updateMatrixWorld(),T.projectionMatrix.copy(b.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(T.projectionMatrix),w.multiply(T.matrixWorldInverse),w.multiply(a.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(T.matrixWorldInverse),v.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let S=T.projectionMatrix;T.isOrthographicCamera?(y.x=(Math.sign(v.x)+S.elements[8])/S.elements[0],y.y=(Math.sign(v.y)+S.elements[9])/S.elements[5],y.z=-b.far,y.w=1):(y.x=(Math.sign(v.x)+S.elements[8])/S.elements[0],y.y=(Math.sign(v.y)+S.elements[9])/S.elements[5],y.z=-1,y.w=(1+S.elements[10])/S.elements[14]),v.multiplyScalar(2/v.dot(y)),S.elements[2]=v.x,S.elements[6]=v.y,T.isOrthographicCamera?(S.elements[10]=v.z-s,S.elements[14]=v.w-1):(S.elements[10]=v.z+1-s,S.elements[14]=v.w),a.visible=!1;let _=z.getRenderTarget(),L=z.xr.enabled,A=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(M),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(P,T),z.xr.enabled=L,z.shadowMap.autoUpdate=A,z.setRenderTarget(_);let R=b.viewport;R!==void 0&&z.state.viewport(R),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),a.material.dispose()},this.getReflectionCamera=function(z){let P=this._reflectionCameras.get(z);return P===void 0&&(P=z.clone(),this._reflectionCameras.set(z,P)),P}}};wo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function wr(t,{shader:e,uniforms:n,clock:a,rate:i,width:r,height:o,clipBias:s}){let c,l=-1/0,u=new Je;return f=>{if(t.visible=!f,f&&!c){c=new wo(t.geometry,{shader:e,multisample:0,textureWidth:r,textureHeight:o,clipBias:s}),c.position.copy(t.position),c.rotation.copy(t.rotation),Object.assign(c.material.uniforms,n);let d=c.onBeforeRender;c.onBeforeRender=function(p,h,m){a.value-l<1/i&&(a.value!==l||u.equals(m.matrixWorld))||(l=a.value,u.copy(m.matrixWorld),d.call(this,p,h,m))},t.parent.add(c)}return c&&(c.visible=f),f||(l=-1/0),f?c:t}}var un=t=>(t+8)%8,fa=8,fn=3.35,yo=5.32;function ch({x:t,z:e}){return t*t+e*e<fn*fn?fa:un(Math.floor(ga(t,e)*4/st))}function oh(t){let e=(t+.5)*st/4;return t===fa?{id:t,x:0,z:0,yaw:0}:{id:t,x:yo*oe(e),z:yo*te(e),yaw:e+st}}function Mx(t,e,n){let a=u=>ln(t.state.seed,1,"future-"+u,2)?1:-1,i=t.rules.tier,r=a("turn"),o=ch(n),s=o===fa?r===1?3:4:o,c=[];function l(u,f=null){c.push({site:oh(u),twin:f===null?null:oh(f)})}if(i==="nightmare"){let u=e.mind.side||a("habit"),f=un(s+4+a("across")),d=un(s+2*a("last"));l(s,un(s+u)),l(fa),l(f,un(f+u*a("exchange"))),l(fa),l(d,un(d-u))}else if(l(s),l(un(s+r)),i==="hard"){let u=a("reverse")===1?2:0;l(un(s+u*r)),l(un(s+(u-1)*r))}return c}function vi(t,e,n,a){let i=n.steps[n.index].site;t.emit("morrow",e,i.x,0,i.z,{cue:a,note:n.index,pane:i.id===fa?-1:i.id,site:i})}function gi(t,e,n){t.stage=e,t.frame=t.progress=0,t.duration=n}function lh(t,e,n){let a=e.mind,i=a.future={clock:0,strength:0,tier:t.rules.tier,index:0,steps:Mx(t,e,n),depth:Array(9).fill(0),off:0};a.chain=a.roll=a.recording=a.flying=null,a.routePane=-1,e.present=e.solid=n.locked=!1,e.stun=e.trail=e.y=0,n.target=null,gi(i,"lift",65),vi(t,e,i,"foresee")}function sh(t,e,n){gi(n,"preview",n.tier==="easy"?62:n.tier==="hard"?49:55),vi(t,e,n,"vision")}function Gl(t,e,n,a){let{site:i}=a.steps[a.index],r=a.index?a.tier==="easy"?99:a.tier==="hard"?86:92:Math.max(108,Math.ceil(60*ke(i.x-n.x,i.z-n.z)/4.45)+24);gi(a,"run",r),vi(t,e,a,"toll")}function bx(t){let{stage:e,index:n,progress:a,tier:i}=t,{site:r,twin:o}=t.steps[n],s=t.steps[n-1]?.site.id;for(let c=0;c<9;c++){let l=0;if(e==="preview"||e==="rewind")l=c===r.id||c===o?.id?0:.16,e==="rewind"&&(l*=1-a);else if(e==="run"){let f=!n||c===s||c===o?.id||i==="hard"&&(c===un(s+1)||c===un(s-1));c!==r.id&&(l=f?.18*Se((a-.18)/.78):1),i!=="easy"&&c===r.id&&(l=.18*Se((a-.18)/.78))}else e==="break"||e==="fall"?l=c===r.id?0:1:e==="restore"&&c!==r.id&&(l=1-Se(a*1.65));let u=t.depth[c];t.depth[c]=u<l?Math.min(l,u+.048):Math.max(l,u-.082)}}function zx(t,e,n,a){gi(a,"fall",28),n.held=!0,n.action=n.queue=n.airJump=null,a.height=n.y,vi(t,e,a,"plunge")}function uh(t,e,n){let a=e.mind.future;a.clock+=t.tick;let i=a.progress=++a.frame/a.duration;if(a.strength=a.stage==="restore"?1-Se(i):Se(a.clock),bx(a),a.stage==="lift")ee(e,"parry_l",Math.min(.34,a.clock)),e.y=-2.4*Se(i*1.6),i>=1&&sh(t,e,a);else if(a.stage==="preview"&&i>=1)a.index+1<a.steps.length?(a.index++,sh(t,e,a)):(gi(a,"rewind",57),vi(t,e,a,"rewind"));else if(a.stage==="rewind"&&i>=1)a.index=0,Gl(t,e,n,a);else if(a.stage==="run"){let r=ch(n);if(a.off=a.depth[r]>.42&&n.y<.06?a.off+1:0,a.off>=11||i>=1&&r!==a.steps[a.index].site.id)return zx(t,e,n,a);i>=1&&(gi(a,"break",21),vi(t,e,a,"survive"))}else if(a.stage==="break")i>=1&&(a.index+1===a.steps.length?(gi(a,"restore",60),vi(t,e,a,"restore")):(a.index++,Gl(t,e,n,a)));else if(a.stage==="fall"){n.y=a.height-8*i*i;let r=t.content.weapons.get(n.weapon).motion.fall;if(ee(n,r.clip,Math.min(a.frame*t.tick,r.hold??1/0),!r.hold),i>=1){let o={easy:110,hard:135,nightmare:160}[a.tier];if(t.emit("hurt",n,n.x,1,n.z),t.flashes.set(n,1),t.harm(n,o),!n.alive||t.result)return!1;let s=a.steps[a.index].site;n.held=!1,n.opacity=1,n.x=s.x,n.z=s.z,n.y=0,a.off=0,a.index+1===a.steps.length?(gi(a,"restore",60),vi(t,e,a,"restore")):(a.index++,Gl(t,e,n,a))}}else if(a.stage==="restore"&&(a.frame===1&&(e.x=e.z=0),e.y=-2.4*(1-Se((i-.35)/.65)),i>=1))return e.mind.future=null,!0;return!1}var fh=Math.PI*2,Ue=12.65;function dh(){let t=document.createElement("canvas"),e=t.width=t.height=2048,n=t.getContext("2d"),a="#fc0400",i="#10fe00",r="#0000ff";n.fillStyle="#000",n.fillRect(0,0,e,e),n.translate(e/2,e/2),n.scale(e/(Ue*2),e/(Ue*2)),n.lineJoin="round";function o(d,p,h=0){n.save(),n.rotate(h);for(let m=0;m<d;m++)p(m),n.rotate(fh/d);n.restore()}function s(d,p){p?(n.lineWidth=p,n.strokeStyle=d,n.stroke()):(n.fillStyle=d,n.fill())}function c(d,p,h){n.beginPath();for(let m=0;m<d.length;m+=2)n.lineTo(d[m],d[m+1]);s(p,h)}function l(d,p,h,m=0,v=0){n.beginPath(),n.arc(m,v,d,0,fh),s(p,h)}function u(d,p,h,m){c([0,d-p,h,d,0,d+p,-h,d,0,d-p],m),c([0,d-p,h,d,0,d+p,0,d-p],"#04050a"),c([0,d-p,h,d,0,d+p,-h,d,0,d-p],a,.018)}for(let d of[1.28,2.09,2.32,4.72,4.81,7.32,7.52,9.85,10.69,10.96,11.7,11.85,12.24,12.51])l(d,a,d>11?.039:.018);for(let d of[2.22,7.39,10.84,12.15])l(d,i,.015);o(64,d=>{c([0,11.89,0,12.19],a,.021),d%2===0&&c([0,7.32,0,7.53],i,.027),d%8!==0&&c([0,10.02,0,10.64],"#751e00",.014),d%4===0?u(11.99,.14,.068,i):l(.028,a,0,0,12)}),o(16,d=>{c([0,2.32,0,9.85],"#472900",.014),c([-.11,2.35,0,3.94,.11,2.35],i,.012),d%2===0&&u(2,.17,.058,i),n.beginPath(),n.arc(0,7.37,2.49,.04,Math.PI-.04),s("#a84400",.018),n.beginPath(),n.arc(0,7.37,2.38,.09,Math.PI-.09),s("#833500",.012),c([-.12,9.84,0,9.13,.12,9.84],a),c([-.23,9.84,0,8.34,.23,9.84],a,.021),c([0,9.95,.9,10.18,1.95,10.54],i,.02),c([0,9.95,-.9,10.18,-1.95,10.54],i,.02)},Math.PI/8),o(8,()=>{for(let d of[-1,1])n.save(),n.scale(d,1),n.beginPath(),n.moveTo(0,1.52),n.bezierCurveTo(2.53,3.58,1.36,4.38,.23,6.14),n.bezierCurveTo(-.55,7.54,1.66,9.4,3.83,9.08),s("#c02d00",.024),n.beginPath(),n.moveTo(.25,2.4),n.bezierCurveTo(1.96,4.28,.09,4.62,.04,7.27),s("#800000",.014),c([.3,10.91,1.11,11.36,1.76,10.95],a,.033),c([.24,11.2,1.14,11.64,3.38,10.61],a,.015),n.restore();c([0,7.4,.13,7.94,0,9.25,-.13,7.94,0,7.4],a,.016),c([0,9.25,0,12.58],r,.031),u(10.39,.43,.126,a),u(11.38,.45,.29,r),l(.372,a,.028,0,11.38),l(.16,i,.017,0,7.41)},Math.PI/8),o(16,d=>{let p=d%2?1.11:1.94;c([0,.26,.096,.67,0,p,-.096,.67,0,.26],a,.018),c([0,.29,.064,.68,0,p-.106],d%2?a:i)}),l(.31,a,.035),u(0,.23,.152,r);let f=new lr(t);return f.anisotropy=8,f}var ph=`
  uniform vec4 uGlass;
  varying vec4 vShard;
  varying vec3 vPoint;
  varying vec4 vMirror;
`,hh=`
  ${ph}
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
  }`,mh=`
  ${ph}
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
`;var Ol=`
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
  }`,vh=`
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
  }`;function gh(t,e,n){let a=e.uDoorSite={value:new ut},i=e.uDoorLight={value:new le},r=new pe(new Aa(3.6,4.4),new de({uniforms:{uDoorSite:a,uDoorLight:i},side:ze,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:Rt,vertexShader:`
      varying vec3 vPoint;
      varying vec2 vLocal;
      void main() {
        vPoint = (modelMatrix*vec4(position,1.)).xyz;
        vLocal = vec2(position.x,uv.y*4.4);
        gl_Position = projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,fragmentShader:`
      ${Ol}
      varying vec3 vPoint;
      varying vec2 vLocal;
      void main() {
        vec3 eye = normalize(cameraPosition-vPoint);
        float view = dot(eye.xz,vec2(uDoorSite.w,-uDoorSite.z));
        gl_FragColor = vec4(doorway(vLocal,view),1.);
        ${ie}
      }`}));r.name="Silver doorway",r.visible=!1,t.add(r);let o=(s,c)=>{let l=s?.exit,u=s?.stage,f=u==="leave"?W(s.progress,.41,1):u==="still"?1:u==="return"?1-W(s.progress,0,.64):0;if(r.visible=!!l&&f>0,!r.visible){i.value.set(0,0,0);return}let d=c?1:f;r.position.set(l.x,n+2.2,l.z),r.rotation.y=l.yaw,a.value.set(l.x,l.z,Math.sin(l.yaw),Math.cos(l.yaw)),i.value.set(.014+.42*W(d,.33,.99),3.15*W(d,0,.74),c?f:W(f,0,.52))};return o.dispose=()=>{r.removeFromParent(),r.geometry.dispose(),r.material.dispose()},o}var Ee=-.005,Nn=5.12,ta=38,wt=Math.sqrt(Ue**2-(Nn/2)**2);function xh(t=ta){let e=Nn/2,n=Math.acos(e/Ue),a=new _d;return a.absarc(0,0,Ue,-n,Math.PI+n,!1),t>wt&&(a.lineTo(-e,-t),a.lineTo(e,-t)),a.closePath(),new Rd(a,96)}var Pn=.2;function qs(t){t.uFault??={value:new ut(0,0,0,0)},t.uFractureDepth??={value:new Float32Array(fa+1)}}var ko=`
  uniform vec4 uFault;
  uniform float uFractureDepth[${fa+1}];
  float floorDepth(vec2 p) {
    if (uFault.x <= 0.) return 0.;
    int id = dot(p,p) < ${fn**2} ? ${fa} :
      int(mod(floor(atan(p.x,p.y)*${4/Math.PI}),8.));
    return uFractureDepth[id];
  }
`,wh=`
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
  ${Ol}
  ${mh}
  ${ko}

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
    float rim = r-${fn}+kink*.61;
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
      ${ie}
      return;
    }
    float pressure = vShard.x < 0. && vPoint.z < ${wt} ? floorDepth(vPoint.xz) : 0.;
    if (pressure > ${Pn}) discard;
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
    if (vShard.x < 0. && p.y < ${wt}) {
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
    ${vh}
    // Feather the reflected sky into the real sky behind the audience.
    float horizon = uHorizon*smoothstep(10.,12.25*(1.+2.*uHorizon),radius);
    gl_FragColor = vec4(c, mix(opacity,1.,uTransit.z)*(1.-horizon));
    ${ie}
  }`;var Mo=12;function Sx(){let t=new He,e=Oe(38126),n=[-1.2,-1.2,0,1.2,-1.2,0,1.2,1.2,0,-1.2,1.2,0],a=Array(12).fill(0),i=[0,1,2,0,2,3];for(let r=0;r<96;r++){let o=n.length/3,s=e(),c=e(),l=.008+.039*s;n.push(-l,0,0,l,0,0,0,0,l,0,1,0),i.push(o,o+1,o+3,o+1,o+2,o+3,o+2,o,o+3);for(let u=0;u<4;u++)a.push(r*2.39996+c*.36,s,c)}return t.setIndex(i),t.setAttribute("position",new ce(n,3)),t.setAttribute("detail",new ce(a,3)),t.setAttribute("target",new Ge(new Float32Array(Mo*4),4).setUsage(et)),t.setAttribute("kind",new Ge(new Float32Array(Mo),1).setUsage(et)),t}var Px=`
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
    p += vec3(target.x,0.,${194}.-target.y);
    vRoad = vec2(p.x,${194}.-p.z);
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,Tx=`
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
    ${ie}
  }`;function yh(t,e){let n=Sx(),{target:a,kind:i}=n.attributes,r={value:1},o=new pe(n,new de({vertexShader:Px,fragmentShader:Tx,uniforms:{uCracks:e,uMotion:r},transparent:!0,blending:Rt,depthWrite:!1,side:ze,forceSinglePass:!0}));return o.frustumCulled=!1,o.name="Morrow | Footfall echoes",t.add(o),(s,c,l)=>{r.value=+!c;let u=0;for(let{x:f,d,age:p,radius:h,harmless:m}of s.hazards){if(u>=Mo)break;a.setXYZW(u,f,d,h,p+(p>=0?s.retry:0)),i.setX(u++,m?0:1)}if(s.bait&&u<Mo){let{x:f,d,age:p}=s.bait;a.setXYZW(u,f,d,$a,p-1.65+s.retry),i.setX(u++,Math.hypot(f,d-Di)<=$a?2.5:2)}s.open&&u<Mo&&l<.11&&(a.setXYZW(u,0,Di,$a,s.openAge),i.setX(u++,3)),n.instanceCount=u,o.visible=u>0,u&&(a.needsUpdate=i.needsUpdate=!0)}}function Ax(){let t=[],e=[],n=[];function a(r,o,s,c){function l(f,d,p,h,m){let v=t.length/3;for(let[x,g,y]of[f,d,p,h])t.push(x,g-194,y),e.push(r,o,s,m);n.push(v,v+1,v+2,v,v+2,v+3)}if(l(...c,0),!s)return;let u=c.map(([f,d])=>[r+(f-r)*.87,o+(d-o)*.81,-.56]);for(let f=0;f<4;f++){let d=(f+1)%4;l(c[f],c[d],u[d],u[f],1)}l(...u,1)}for(let r=-6;r<194;){let o=r+(r>=112&&r<120?.25:2);if(r>=130&&r<168)for(let s of[-5.4,0,5.4])a(s,r+1,1,[[s-1.86,r,0],[s+1.86,r,0],[s+1.86,r+2,0],[s-1.86,r+2,0]]);else for(let s of[-1,1]){let c=s*Ds(r),l=s*Ds(o);a(c*.5,(r+o)*.5,0,[[0,r,0],[c,r,0],[l,o,0],[0,o,0]])}r=o}let i=new Qe;return i.setAttribute("position",new ce(t,3)),i.setAttribute("panel",new ce(e,4)),i.setIndex(n),i}var bh=`
  uniform vec4 uWay;
  uniform vec4 uTurn;
  uniform vec2 uShear;
  uniform float uStress;
  varying vec4 vMirror;
  varying vec3 vWorld;
  varying vec4 vPanel;
  varying vec3 vRoad;
`,kh=`
  ${bh}
  attribute vec4 panel;
  uniform mat4 textureMatrix;
  mat2 roll(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  void main() {
    vec3 p = position;
    vec2 center = panel.xy-vec2(0.,${194}.);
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
    float wake = max(0.,uShear.x-(p.y+${194}.))*(1.-falseStep);
    float peel = smoothstep(0.,6.,uShear.x-panel.y-1.)*(1.-falseStep);
    float spin = (5.3*fly+3.6*peel)*uWay.w;
    if (panel.y<130. && uShear.x-panel.y>12.) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float seed = fract(dot(panel.xy,vec2(.431,.147)));
    vPanel = panel;
    vRoad = vec3(p.x,p.y+${194}.,max(max(unfold,rise),max(drop,crack))+fly+peel+wake);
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
  }`,Mh=`
  ${bh}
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
    float cage = abs(r-${$a});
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
        vec2 center = p.y<27. ? vec2(${Ii[0].x},${Ii[0].d}) : vec2(${Ii[1].x},${Ii[1].d});
        vec2 q = (p-center)/vec2(${vr.x},${vr.d});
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
    float delta = p.y-${mr}.;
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
    if (p.y>=168.) c += seal(p-vec2(0.,${Di}.));
    if (uShear.x>0. && p.y<168.) {
      float wake = abs(p.y-uShear.x);
      float crack = texture2D(uCracks,(p-vec2(uWay.y,uShear.x))*.18+.5).r;
      c += ice*exp(-wake*3.)*(.43+1.4*crack);
    }
    gl_FragColor = vec4(c,1.);
    ${ie}
  }`,Cx=new Set(["rise","record","replay","stairs","seal","launch"]);function zh(t,e,n,a,i){let r=new ft;r.name="Morrow | Suspended mirror",t.add(r);let o={value:0},s={uWay:{value:new ut},uTurn:{value:new ut},uShear:{value:new Xt},uStress:{value:0},uPlayer:n.uPlayer,uCracks:a.floor.material.uniforms.uCracks,uSky:{value:i}},c=new pe(Ax(),new de({vertexShader:kh,fragmentShader:Mh,defines:{STATIC_MIRROR:1},uniforms:{...s,textureMatrix:{value:new Je}}}));c.rotation.x=-Math.PI/2,c.position.y=Ee,r.add(c);let l={vertexShader:kh,fragmentShader:Mh,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new Je}}},f=wr(c,{shader:l,uniforms:s,clock:o,rate:1,width:1152,height:1152,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));f.material.side=ze,f.renderOrder=-2;let d=yh(r,s.uCracks),p,h=(m,v)=>{if(r.visible=m?.tier==="nightmare"&&Cx.has(m.beat)&&(m.beat!=="rise"||m.t>3)&&(m.beat!=="launch"||m.t<1.6),(!r.visible||m.front<0)&&(p=void 0),!r.visible)return;m.front>0&&m.stage!=="miss"&&!m.air&&(p??=m.clock),s.uShear.value.set(m.front,p==null?-1:m.clock-p),o.value++;let x=m.beat==="rise"?1-W(m.t,3,5):0,g=m.beat==="launch"?W(m.t,0,1.6):0,y=m.stage==="miss"&&m.beat==="stairs"&&m.d>=129?W(m.retry,0,.6):0;s.uStress.value=m.stress,s.uWay.value.set(m.d,m.lane,m.pulse,+!v),s.uTurn.value.set(x,g,m.open?m.openAge:-1,y),d(m,v,g)};return h.dispose=()=>{r.removeFromParent(),r.traverse(m=>{m.isReflector&&m.dispose?.(),m.geometry?.dispose?.(),m.material?.dispose?.()})},h}function ql(t){let e=Oe(190207),n=[],a=[],i=[],r=[];function o(c,l,u,f=0){let d=(c[0]+l[0]+u[0])/3,p=(c[1]+l[1]+u[1])/3,h=(c[2]+l[2]+u[2])/3,m=e();for(let v of[c,l,u])n.push(...v),a.push(d,p,h,m),r.push(f);i.push(1,0,0,1,0,0)}t(o,e);let s=new Qe;return s.setAttribute("position",new ce(n,3)),s.setAttribute("center",new ce(a,4)),s.setAttribute("edge",new ce(i,2)),s.setAttribute("tag",new ce(r,1)),s}function _x(t,e){let a=Array.from({length:48},(r,o)=>(o+e()*.47)*Math.PI*2/48),i;for(let r of[.084,.19,.37,.54,.66,.79,.91,1]){let o=a.map(s=>{let c=s+.044*(e()-.5),l=Ue*(r===1?1:r+(e()-.5)*.084);return[l*Math.cos(c),l*Math.sin(c),0]});for(let s=0;s<48;++s){let c=(s+1)%48;i?(t(i[s],o[s],o[c]),t(i[s],o[c],i[c])):t([0,0,0],o[s],o[c])}i=o}}function Lx(t,e){for(let[a,i,r,o,s]of[[-5.9,1.5,-2,1.62,.97],[5.1,.18,1.75,1.37,1.04],[2.9,3,-5.1,1.29,.9],[-2,0,-.8,3.28,1.12]]){let l=Array.from({length:11},(u,f)=>{let d=(f+e()*.37)*Math.PI*2/11;return[a+Math.cos(d)*o*(.86+e()*.3),i+Ee,r+Math.sin(d)*s]});for(let u=0;u<11;u++){let f=l[u],d=l[(u+1)%11];t([a,i+Ee,r],f,d,1),t(f,d,[a-o*.32,i-.74,r+.37],2)}}let n=[[-.82,1],[-.11,.1],[.68,.63],[.64,.98],[.49,2.12],[-.28,2.54],[-.55,1.724]].map(([a,i])=>[a,i,-1.85]);for(let a=0;a<n.length;a++)t([0,1.38,-1.85],n[a],n[(a+1)%n.length],3);for(let a=0;a<580;a++){let i=e()*Math.PI*2,r=4.3+e()**2*11,o=Math.cos(i)*r,s=1+Math.sin(i)*r,c=e()*16-8,l=.014+.86*e()**8,u=l*(.14+.54*e());t([o-u,s,c],[o+.67*u,s-.52*l,c-.36*l],[o+u,s+l,c+u],4)}}var Ah=`
  varying vec3 vWorld, vEdge;
  varying vec4 vCut;
  uniform samplerCube uSky;
  uniform float uTime, uMotion;
  const vec3 silver = vec3(.45,.72,1.);
  const vec3 gold = vec3(1.53,.72,.24);
  const vec3 pearl = vec3(1.,.91,.76);
`,Ch=`
  ${Ah}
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
`,_h=`
  ${Ah}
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
`,Sh=`
  ${Ch}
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
      float release = max(0.,uTime-${Hn}-(pane ? .0 : .034*r));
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
`,Ph=`
  ${_h}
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
      float shock = uTime-${Hn};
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
    ${ie}
  }
`;function Th(t){return ql((e,n)=>{let a=t?6:13;for(let i of t?[-4,0,4]:[-1,1]){let r;for(let o=0;o<=6;o++){let s=[];for(let c=0;c<=a;c++){let l=(c+(c&&c<a?.7*(n()-.5):0))/a,u=(o+(o&&o<6?.61*(n()-.5):0))/6,f=t?l*2-1:l*18,d=(2*u-1)*(t?3:4.6);s.push([f,d,0]),!(!r||!c)&&(e(r[c-1],s[c-1],s[c],i),e(r[c-1],r[c],s[c],i))}r=s}}})}var Rx=`
  ${Ch}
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
`,Fx=`
  ${_h}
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
    ${ie}
  }
`;function Lh(t,e){let n={value:1};function a(l,u,f,d,p){let h=new de({vertexShader:f,fragmentShader:d,uniforms:{uSky:{value:e},uMotion:n,uTime:{value:0},...p},side:ze,transparent:!0,depthWrite:!1,forceSinglePass:!0}),m=new pe(u,h);return m.name="Morrow | "+l,m.visible=m.frustumCulled=!1,t.add(m),m}let i=a("Broken oculus",ql(_x),Sh,Ph,{uFloor:{value:!1}}),r=a("Suspended fragments",ql(Lx),Sh,Ph,{uFloor:{value:!1}}),o=Th(!1),s=[o,o,Th(!0)].map((l,u)=>{let f=a("Falling glass "+(u+1),l,Rx,Fx,{uLens:{value:u===2},uOpening:{value:new Xt}});return f.rotation.x=-Math.PI/2,f}),c=(l,u)=>{let f=l?.tier==="nightmare"?l.beat:null,d=f==="rise"&&l.t<2.5,p=f==="suspend"||f==="launch"&&l.t>2;if(n.value=u?0:1,i.visible=p||d,r.visible=p,i.visible){let h=f==="launch"?l.t-4:l.t;i.material.uniforms.uTime.value=h,i.material.uniforms.uFloor.value=d,r.material.uniforms.uTime.value=h,d?(i.position.set(0,Ee+.006,0),i.rotation.set(-Math.PI/2,0,0),i.scale.setScalar(1)):(i.position.set(0,1,-7.5),i.rotation.set(0,0,.071),i.scale.setScalar(.87))}for(let h=0;h<s.length;h++){let m=s[h],v=f==="return"&&l.gates[h],x=v?l.t-v.at:-4;if(m.visible=x>-3.58&&x<.38,!m.visible)continue;let{uniforms:g}=m.material;g.uTime.value=x,g.uOpening.value.set(v.x,v.radius);let y=x*9.6;m.position.set(0,y,6.1+.51*y)}};return c.dispose=()=>{let l=new Set;for(let u of[i,r,...s])u.removeFromParent(),l.add(u.geometry),u.material.dispose();for(let u of l)u.dispose()},c}var{pitch:Ul,distance:Rh}=dr(),Dx=1.38;function $l(t){let{beat:e,t:n}=t;return e==="suspend"?W(n,5.58,6.5):e==="return"?1-W(n,10.55,12.46):0}function Fh(t,e,n,a=Ul){let{beat:i,t:r,d:o}=e,s=i==="rise"?W(r,.64,2.4)*(1-W(r,3.4,5)):0,c=i==="record"||i==="replay"||i==="stairs"||i==="seal",l=i==="record"?W(o,0,9)*(1-W(o,40,51)):0,u=c?W(o,43,55)*(1-W(o,108,117)):0,f=c?W(o,104,117)*(1-W(o,129,144)):0,d=c?W(o,155,174):0,p=i==="launch"?W(r,0,3.5):i==="suspend"?1:0,h=$l(e),m=i==="arrival"?1:i==="rise"?1-W(r,.48,1.28):i==="land"?W(r,0,.42)*(1-W(r,.62,2.21)):0,v=i==="launch"?1-W(r,0,1.61):0,x=i==="suspend"?W(r,.55,5.48)*(1-W(r,5.64,6.5)):0,g=Ul+.23*l+.16*u+.27*f+.36*(d+v),y=Rh+1.25*l+2.65*u+2.36*f+3.65*(d+v)+(n?1.8:4.5)*p;t.yaw+=n?.18*p*(1-h):.48*x,n||(g+=.1*m-.17*s-.086*Math.sin(Math.PI*p),t.yaw+=.2*m+.29*s-.2*Math.sin(Math.PI*p),y+=2.2*s-.82*m-5.6*x);let w=g+(a-Ul);g=w+(1.085-w)*h,y+=(9.8-y)*h,t.distance=Math.max(2.25,y+(t.distance-Rh)),t.pitch=Ut(g+(t.pitch-a),-.45,Dx)}function Dh(t,e,n,a,i,r){let o=zh(t,e,n,a,i),s=Lh(t,i),c=(l,u)=>{if(o(l,u),s(l,u),!l)return;let{beat:f,t:d,d:p,player:h,drop:m}=l,v=f==="arrival"||f==="rise"&&d<.72,x=f==="return"||f==="land",g=v||f==="land",y=f==="rise"?W(d,.72,4.72):v?0:x?1-W(m,106,135):1,w=f==="rise"?W(d,.65,1.83):v?0:x?1-W(m,94,134):1,M=f==="launch"?W(d,0,4):f==="suspend"||x?1:0,k=f==="suspend"||x?Math.PI:1.25*W(p,41,54)-1.25*W(p,55,86)+Math.PI*W(p,116,155),z=v||f==="rise"?100*y:100+135*M,P=u?0:(Math.PI+k+2.18*Math.sin(M*Math.PI))*y,b=Math.cos(P),T=Math.sin(P);if(n.uRoll.value.set(b,-T,0,T,b,0,0,0,1),n.uTransit.value.set(w,0,0,l.landed),w){let C=n.uSource.value,S=7-5.25*M;C.set(C.x*(1-w)-S*T*w,C.y*(1-w)+S*b*w,C.z*(1-w)+(h.z-43)*w)}return f==="suspend"&&(n.uTime.value=u?0:l.clock-d),r.update({x:0,z:h.z,twist:P,light:w,phase:.53*W(p,50,56)*(1-W(p,97,119)),time:n.uTime.value,reduced:u,drop:u?0:m-z}),a.steps.pursuit.value=v||x?0:2,a.floor.visible=g||x&&m>4,a.floor.position.y=a.backing.position.y=Ee+(x?m-135:0),g};return c.dispose=()=>{o.dispose?.(),s.dispose?.()},c}var{pitch:Ih}=dr(),Ix=-.24,Bh=1.09,Eh=1.38;function Bx(t){let{tier:e,stage:n,beat:a,drop:i,launch:r,t:o}=t;return e==="nightmare"?a==="launch"?-135*W(o,0,1.6):a==="suspend"?-135:a==="return"?i-135:0:n==="launch"?-135*W(r,.52,1):n==="fall"||n==="miss"&&i>0?i-135:0}function Wh(t,e,n,a,i){let{player:r,drop:o,d:s,clock:c,landed:l}=e,u=e.tier==="hard",f=e.tier==="nightmare";if(n?.directing){let z=e.openingLens??={yaw:0,pitch:Ih,distance:t.look.distance};Object.assign(t.look,z)}let d=!f&&u?W(o,0,13)*(1-W(o,52,73)):0,p=f?$l(e):(e.launch?W(e.launch,.52,1):W(o,0,15))*(1-W(o,114,135));p>0?e.divePitch??=t.look.pitch:e.divePitch=null;let h=e.divePitch??Ih,m=((f?1.085:1.14-.67*d)-h)*p,v=Ix-m,x=Bh+(Eh-Bh)*p-m;mp(t.look,v,x),t.look.pitch=Ut(t.look.pitch,v,x);let{pitch:g,distance:y,yaw:w}=t.look;if(f)Fh(t.look,e,i,h);else{let z=Math.sin(Math.PI*e.launch),P=u?W(s,-20,-8)*(1-W(s,5,12)):W(s,72,84)*(1-W(s,103,111)),b=u?0:W(s,15,23)*(1-W(s,33,41)),T=u?W(s,-67,-55)*(1-W(s,-38,-24)):W(s,40,49)*(1-W(s,52,59)),C=W(l,0,.34)*(1-W(l,1.27,2.25));if(t.look.pitch+=m+.26*P,u&&e.route==="towers"&&(t.look.pitch+=.19*W(s,10,19)*(1-W(s,63,75))),!i){if(t.look.pitch+=.19*b-.18*T+.24*C-.14*z+.34*W(e.retry,0,.74)*(1-p),t.look.yaw-=.31*z,u){let S=W(s,85,96)*(1-W(s,97,110));t.look.yaw+=.41*S+.19*d*Math.sin(o*.086),t.look.pitch+=.07*S}t.look.distance=Math.max(2.25,y+1.6*p+1.46*T+.92*d-1.86*C+3.1*z)}t.look.pitch=Ut(t.look.pitch,-.45,Eh)}let M=e.retry?{...r,y:Math.max(-.3,r.y)}:r,k=Bx(e);nh(t,e,n,a)||t.follow({hero:M,boss:M,events:[],lock:null,visualTime:c,floor:k},a),t.look.yaw=w,t.look.pitch=g,t.look.distance=y}function Gh(t){if(t.stage==="miss")return"";let e=t.tier==="hard"?0:gt.from;if(t.tier!=="nightmare"&&t.stage==="run"&&t.d>=e-11&&t.d<e&&Math.abs(t.player.x)<gt.inner)return t.tier==="hard"?"\u25C0 Towers     Mirrors \u25B6":"\u25C0     \u25B6";if(t.beat==="seal"&&t.stage==="run"){if(!t.open&&!t.bait)return"Step onto the seal, then evade";if(t.open&&t.action!=="jump")return"Return to the seal and leap"}return""}function Oh({tier:t,primary:e,rig:n,audio:a,cue:i}){let r=Zp(),o=rh(a,!1),s=n.arenaLimit,c,l;function u(d,p=!1){r.reset(),l=0,c=Vp(t,void 0,i,e,d,{autoRetry:!1}),o.reset(!p&&t!=="easy"),p&&c.startChase(),n.arenaLimit=212-(t==="hard"?-68:0),fo(n.look)}function f(d,p){let h=c;if(l+=d*1e3,o.step(h,d,r.read(p,h),l,!0,n.reduced),!h.done)return;o.reset(!1),n.arenaLimit=s,fo(n.look),c=null;let m=h.approach?.route==="nightmare"?"return":h.approach?"pursuit":"arena";return{start:h.player,approach:h.approach,stage:m}}return{reset:u,step:f,get journey(){return c},get opening(){return o.frame},follow(d){Wh(n,c,o.frame,d,n.reduced)},silence:o.silence}}var yr=`
  uniform float time, reveal, gate, collapse, shock, stillness, arrival;
  varying vec2 p;
  varying vec3 pane;
`,Ex=yr+`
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
  }`,Hl=`
  vec3 cold = vec3(.18,.53,1.);
  vec3 gold = vec3(1.,.56,.21);
  float line(float d, float w) {
    return 1. - smoothstep(w,w + max(.0001,fwidth(d)),abs(d));
  }
`,Wx=yr+Hl+`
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
    ${ie}
  }`,Gx=yr+Hl+`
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
    ${ie}
  }`,Ox=yr+`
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
  }`,qx=yr+Hl+`
  void main() {
    float edge = 1.-abs(p.x)-abs(p.y);
    if(edge < 0.) discard;
    float glint=pow(abs(pane.y),19.);
    vec3 col=mix(cold,gold,step(.57,pane.x))*(.24+glint*3.+line(edge,.08)*.42);
    gl_FragColor=vec4(col,arrival*pane.z*(.21+.54*glint));
    ${ie}
  }`;function qh(t){let e=new ft,n={};for(let f of["time","reveal","gate","collapse","shock","stillness","arrival"])n[f]={value:0};function a(f,d,p=Rt,h,m){let v=new He,x=new Aa(2,2);v.setAttribute("position",x.attributes.position),v.setIndex(x.index),h&&v.setAttribute(h,new Ge(new Float32Array(m),4)),v.instanceCount=m?m.length/4:1;let g=new de({vertexShader:f,fragmentShader:d,uniforms:n,side:ze,transparent:!0,depthWrite:!1,blending:p,forceSinglePass:!0}),y=new pe(v,g);return y.frustumCulled=!1,e.add(y),y}let i=Oe(513),r=[];for(let f=0;f<3;f++){let d=16+f*5;for(let p=-d;p<=d;p++)Math.abs(p/d)>.17&&r.push(p/d,f,i(),0)}let o=Array.from({length:380},()=>[i()*Math.PI*2,i(),i(),i()]).flat(),s=a(Ex,Wx,_i,"seat",r),c=a(yr+`
    void main(){
      p=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*6.,1.);
    }`,Gx);c.position.set(0,2.08,-Sn),c.scale.setScalar(1.32),c.renderOrder=3;let l=a(Ox,qx,_i,"seed",o);l.renderOrder=4;let u=new Ed(16761226,0,6);return u.position.set(0,2.16,.9-Sn),e.add(u),e.visible=!1,t.add(e),{update(f){if(e.visible=!!f&&!f.done,!e.visible)return;let{time:d,timing:p,base:h,x:m,z:v,exitYaw:x,reduced:g}=f;e.position.set(m,0,v),e.rotation.y=x,n.time.value=d,n.stillness.value=g?0:1;let y=W(d,4.5,11.2);n.arrival.value=y;let w=W(d,p.open-.18,p.open+2.85),M=W(d,p.turnAt-.88,p.cross+.22),k=W(d,p.cross+.44,p.seal+.06);n.reveal.value=w,n.gate.value=M,n.collapse.value=k,n.shock.value=W(d,p.seal-.09,p.seal+.04)*(1-W(d,p.seal+.04,p.seal+.83))*(g?.12:1),s.visible=w>0&&k<1,l.visible=k<1,u.intensity=y*(1-k)*(2.3+3.1*M+Math.sin(h*1.1)*.22)},dispose(){e.removeFromParent();for(let f of[c,s,l])f.geometry.dispose(),f.material.dispose();u.dispose()}}}var Ux=[[0,1.96,"Heh..."],[2.1,4.87,"I showed you a thousand ways to die."],[4.92,8.03,"And you... found a way to stand."],[8.45,10.61,"Remember what that cost you."],[11.82,13.83,"Your first trial is over."],[13.97,15.93,"Come back to me when you're ready."],[16,17.41,"Next time..."],[17.42,20.95,"every mirror in this hall will bear witness."]];function Vl(t){return Ux.find(([e,n])=>t>=e&&t<n)?.[2]??""}var kr=t=>Math.atan2(Math.sin(t),Math.cos(t)),bo=(t,e,n)=>t+(e-t)*n;function $x(t,e,n){let a=Math.hypot(t,e),i=11.7;if(a+Sn<=i)return n;let r=Math.atan2(t,e),o=Math.acos(Ut((a*a+Sn*Sn-i*i)/(2*a*Sn),-1,1));return r+Ut(kr(n-r),-o,o)}function Hx(t,e,n,a){let{x:i,z:r,yaw:o}=t,{scale:s,voiceAt:c,turnAt:l,walkAt:u,cross:f,seal:d,end:p}=e,h=(n-c)/s,m=$x(i,r,o),v=W(n,l,u),x=Math.max(0,n-u),g=Math.min(Sn+.45,x*Vn),y=1-W(n,f-.52,f+.25),w=W(n,d+.65,p-.28),M=W(n,1.25,9.65)*(1-w),k=.97*W(n,2.4,12.7)*(1-W(n,d+.26,p-.35)),z=W(n,.22,2.28)*(1-W(n,p-2,p));return{x:i,z:r,yaw:o,exitYaw:m,timing:e,time:n,base:h,reduced:a,done:n>=p,turn:v,stride:x,distance:g,opacity:y,focus:M,shade:k,matte:z}}function Uh(t,e,n=1){let{boss:a,hero:i}=e,{x:r,z:o,yaw:s,exitYaw:c,turn:l,distance:u,opacity:f,time:d,timing:p,focus:h}=t,m=kr(c-s);i.opacity=1-W(h,.48,.83),a.opacity=f,a.x=r-Math.sin(c)*u,a.z=o-Math.cos(c)*u,a.displayYaw=s+(Math.abs(m)<.001?n*Math.PI:kr(m+Math.PI))*l,a.footwork=null,l>0&&(a.clip="walk_combat_loop_f_0",a.loop=!0,a.time=Math.max(0,d-p.turnAt))}function $h(t,e,n,a,i,r){let{hero:o}=e,{x:s,z:c,yaw:l,exitYaw:u,base:f,reduced:d,time:p,timing:h,focus:m}=t,{look:v}=n,x={...v},g=W(f,11.25,18.15),y=kr(-l-v.yaw)<0?-1:1;t.side=y;let w=kr(u-l),M=l+w*g+y*(d?.22:.74-.38*W(f,0,9.5)-.36*g),k=d?0:W(p,h.walkAt-.35,h.cross+1.12),z=k*4.28,P=d?.02:-.12+.105*g+.065*k,b=d?5.6:2.75-1.23*W(f,0,9.75)+4.1*g-1.62*k;i.x=bo(o.x,s-Math.sin(u)*z,m),i.z=bo(o.z,c-Math.cos(u)*z,m),i.y=bo(o.y,.34-.51*g+.19*k,m),a.hero=i,a.charging=!1,a.lock=null,v.yaw+=kr(-M-v.yaw)*m,v.pitch=bo(v.pitch,P,m),v.distance=bo(v.distance,b,m),n.follow(a,r),Object.assign(v,x),Uh(t,e,y)}function Hh(t,e){let n,a,i,r=0,o,s,c=!1,l,u,f;function d(){if(f=u=void 0,e.samples)for(let v of Bl)e.samples.delete(v);e.clips?.delete("morrow_seal")}function p(){o?.(),o=l=void 0}function h(){p(),c=!1,r=0,a=i=s=void 0,n?.update(null)}function m(v,x,g,y,w){if(v.combat.rules.tier!=="easy"||(g&&e.audible&&!w&&!u&&!f&&!i?.done&&(u=jp(e).then(k=>{k&&(k.voice||k.music||k.combined)?f=k:u=void 0},()=>{u=void 0})),v.result!=="胜利"))return;a||(s=w,a=Jp(s?.duration),n??=qh(t)),g&&l!=null&&(r+=Math.max(0,x-l)*.001),l=g?x:void 0,c&&(r=a.end);let M=i?.side??1;return i=Hx(v.foe,a,r,y),i.side=M,Uh(i,v,M),i.done||!g||!e.audible?(o?.(),o=void 0,i.done&&d()):!o&&(s||f)&&(o=eh(e,r,a,s?{voice:s}:f)),n.update(i),i}return{update:m,silence:p,reset:h,skip(){i&&(c=!0)},get frame(){return i},dispose(){h(),d(),n?.dispose()}}}var rn=(t,e,n)=>t+(e-t)*n,Vx=t=>Math.atan2(Math.sin(t),Math.cos(t)),Nx=(t,e,n)=>t+Vx(e-t)*n;function Yx({foe:t,hero:e,combat:n}){let{x:a,z:i,mind:r}=t,o=n.rules.tier,s=o==="hard",c=s&&r.brokenRead,l=c||[r.recording,r.flying].find(f=>f?.hits.length)||r.memory.at(-1),u=Math.atan2(e.x-a,e.z-i);return{tier:o,opening:!1,x:a,z:i,yaw:u,move:l,origin:{x:e.x,z:e.z},stride:{},duration:s?26:34,take:o+"-ending"+(s&&!c?"-gaze":""),voiceAt:s?c?2:3.02:2.28}}function Xx(t,e,n,a){let{hero:i,origin:r,stride:o}=t,s={x:t.px,z:t.pz,yaw:t.facing},c=n?.x||0,l=n?.z||0;if(!t.answerAt&&e&&(c||l)){let u=e*2.45/Math.max(1,Math.hypot(c,l));t.px+=c*u,t.pz+=l*u,t.facing=Math.atan2(c,l)}Object.assign(i,{x:t.px,z:t.pz,yaw:t.facing,displayYaw:t.facing}),i.footwork=o.footwork,e&&Li(i,o,Ps(i.weapon),s,e,{held:!1})&&o.stepped&&a.footstep(),!t.answerAt&&(Math.hypot(t.px-r.x,t.pz-r.z)>=1.35||t.time>=31.5)&&(t.answerAt=t.time),t.answer=t.answerAt?Ut((t.time-t.answerAt)/2.45,0,1):0}var Nl=17.82,Vh=1.0667,Nh=.285,Bi=4*Vh+1.22-Nh;function Kx(t,e){let{boss:n,origin:a,x:i,z:r,yaw:o,time:s}=t,c=Ut(s-Nl,0,Bi),l=W(c,0,.3),u=W(c,Bi-.34,Bi),f=Math.hypot(a.x-i,a.z-r),d=o+e*Math.atan2(1.39,Math.max(1.3,f))*l,p=t.walk??={idle:"idle_combat",full:!0,tracks:[{clip:"walk_combat_loop_f_0",weight:1}]};p.weight=l*(1-u),p.tracks[0].time=Nh+c,n.footwork=p,n.yaw=n.displayYaw=d;let h=Vn*c,m=rn(.237,.046,l)-.09*u,v=rn(.185,.41-h,l)+Vn*(c-Bi)*u,x=Math.cos(d),g=Math.sin(d),y=i+.237*Math.cos(o)+.185*Math.sin(o),w=r-.237*Math.sin(o)+.185*Math.cos(o);if(n.x=y-m*x-v*g,n.z=w+m*g-v*x,t.plant=null,l<1&&(t.plant={joint:"foot_l",x:y,z:w}),u>0&&u<1){let M=Bi*Vn-.41-.244;t.plant={joint:"foot_r",x:y-.096*x+M*g,z:w+.096*g+M*x,weight:W(c,Bi-.34,Bi-.24)}}}function Zx(t,e,n,a){let{hero:i,boss:r,time:o,x:s,z:c,yaw:l,origin:u}=t,f=t.tier==="hard";o>.95&&Object.assign(i,{y:0,clip:Ft.weapons.get(i.weapon).idle,time:o-.95,loop:!0,footwork:null,aimPoint:null,pitch:0,opacity:1});let d=s*Math.cos(l)-c*Math.sin(l)>0?-1:1;Object.assign(r,{x:s,z:c,y:0,yaw:l,displayYaw:l,footwork:null,aimPoint:null,opacity:1}),o>.65&&Object.assign(r,{clip:"idle_combat",loop:!0,time:o,pitch:0}),f?t.glance=-W(o,11.9,12.84)*(1-W(o,14.2,15.58)):o>=Nl&&Kx(t,d),o>.95&&(i.yaw=i.displayYaw=l+Math.PI),t.exit&&(t.px==null&&(t.px=u.x,t.pz=u.z,t.facing=i.yaw),Xx(t,e,n,a),t.glance=-d*W(t.answer,.26,.68))}function Jx(t,e,n,a){let i=r=>n<r&&e.time>=r;if(e.tier==="hard")i(3.19)&&t.hall?.play("depth",.17,.84),i(8.37)&&t.hall?.play("swing",.14,.8,-.38),i(13.42)&&t.hall?.play("wind",.19,.85,.45);else{for(let r of[6.18,6.79,7.26])i(r)&&t.footstep("light",!0);for(let r=0;r<9;r++)i(Nl+.563+r*Vh*.5)&&t.play("morrow_step_return",.11-.007*r,.92,!1,.32);i(14.14)&&t.hall?.play("rift",.23,.82),i(16.94)&&t.hall?.play("depth",.17,.81),i(21.37)&&t.hall?.play("ascent",.22,.76),a<.26&&e.answer>=.26&&t.play("morrow_step_return",.21,.86,!1,-.2)}}function Yl(t,e){let n=Hh(t,e),a=Os(e),i,r,o=!1;function s(){r=void 0,n.silence(),a.silence()}function c(){s(),n.reset(),i=void 0,o=!1}function l(u,f,d,p,h,{dt:m=0,input:v,figures:x,startAt:g=0}={}){if(u.foe.mind.focus)return;let y=u.combat.rules.tier;if(y==="easy")return n.update(u,f,d,p,h);if(d&&e.audible&&(a.prepare(y+"-ending"),y==="hard"&&a.prepare("hard-ending-gaze")),u.result!=="胜利")return;if(i?.done)return i;i??={...Yx(u),time:g,answer:0,hero:u.hero,boss:u.boss};let w=i,M=w.time,k=w.answer;d&&r!=null&&(w.time+=Math.max(0,f-r)*.001),r=d?f:void 0,o&&(w.time=w.duration);let z=y==="hard",P=w.time;return w.ring=x?.ring,w.ringNormal=x?.ringNormal,w.reduced=p,w.base=P,w.progress=Math.min(1,P/w.duration),w.dark=z?1:W(P,1.5,5),w.horizon=z?0:W(P,1.5,3.9)*(1-W(P,19.17,20.69)),w.exit=z?0:W(P,26,26.6),o||Zx(w,d?m:0,v,e),w.done=P>=w.duration||w.answer>=1,w.black=z?W(P,21.7,24.6):W(w.answer,.77,.95),w.matte=W(P,.22,2.05)*(1-w.exit),w.caption=Gs(w.take,P-w.voiceAt),a.update(w.take,P-w.voiceAt,d&&!w.done),w.done?(w.boss.opacity=0,w.hero.opacity=1,a.dispose(),e.audible&&e.play("music_victory",.48)):d&&Jx(e,w,M,k),i}return{update:l,silence:s,reset:c,skip(){i?o=!0:n.skip()},get frame(){return i??n.frame},dispose(){c(),a.dispose(),n.dispose()}}}function Yh(t,e,n,a,i,r){let{time:o,hero:s,boss:c,origin:l,x:u,z:f,yaw:d,reduced:p,ring:h,ringNormal:m}=t,v=t.tier==="hard",{look:x,camera:g}=n,y={...x},w=Math.sin(d),M=Math.cos(d),k=g.aspect<1,z=Math.max(1,1.25/g.aspect),P=Math.hypot(l.x-u,l.z-f),b=u,T=f,C=1.48,S=.02,_=d,L=4,A=W(o,.5,2.15),R=p?0:1;if((v?o>=16.84:o>=12.25&&o<14.21)&&m?.lengthSq()>.5)b=h.x,T=h.z,C=h.y,_=Math.atan2(m.x,m.z),S=Math.asin(Ut(m.y,-1,1)),L=v?.105+.14*(1-W(o,16.84,19.78))*R:.137;else if(o<4.54){let Z=W(o,0,4.54);_+=.52-.27*Z*R,L=Math.max(4.5,P+2.7)-.78*Z*R,C=1.09,S=.075}else if(v&&o<10.78){let Z=W(o,4.54,10.78)*R;L=(10.8-2.96*Z)*z,_+=-.26+.09*Z,C=1.8,S=.025+.13*Z}else if(v&&o<12.72)_+=.31,C=1.62,S=-.09,L=1.36;else if(v){let Z=W(o,12.72,16.84)*R;L=rn(7.9*z,1.22,Z),_+=.39-.12*Z,C=1.54-.54*Z,S=-.04}else if(o<8.73)_-=.46,L=1.8-.5*W(o,4.54,8.73)*R,S=-.11,C=1.64;else if(o<12.25){let Z=W(o,8.73,12.25)*R;b=l.x+M*.65,T=l.z-w*.65,L=(4.8+2.06*Z)*z,_+=.32-.11*Z,C=1.16,S=-.07}else if(o<18.06)_+=Math.atan2(.68,Math.max(1.65,P)),L=Math.max(5.2,P+2.84)+1.84*W(o,14.21,16.7)*R,C=1.65,S=-.137;else if(o<20.69)b=c.x,T=c.z,_=c.yaw+.72,C=1.46,S=-.12,L=2.05;else if(o<26){let Z=p?1:W(o,20.69,24.8);L=rn(9.4,48,Z)*Math.min(z,1.23),_+=(-.18+.35*Z)*R,C=1.5,S=.04+.42*Z}else{let Z=W(t.answer,.28,.88)*R;b=rn(s.x,l.x,.52),T=rn(s.z,l.z,.52),_+=Math.PI+.16,t.controlYaw=-_,L=6.45-1.42*Z,C=.12-.36*Z,S=.13+.14*Z}let D=n.arenaLimit;n.arenaLimit=206;let I=L*(k?1.18:1),G=W(4.45-I,0,2.2);i.x=rn(s.x,b,A),i.z=rn(s.z,T,A),i.y=rn(s.y,C-rn(1.41,.98,G),A),a.hero=i,a.charging=!1,a.lock=null,x.yaw=Nx(y.yaw,-_,A),x.pitch=rn(y.pitch,S,A),x.distance=rn(y.distance,L,A),A===1&&(n.boom=I,n.focus=i.y),n.follow(a,r);let H=g.view;g.setViewOffset(g.aspect,1,H.offsetX,H.offsetY*(1-A),g.aspect,1),g.updateMatrixWorld(),Object.assign(x,y),n.arenaLimit=D}function Zl(t,e){let{opening:n,x:a,z:i,time:r,hero:o,reduced:s}=t,c=e%2?1:-1,l=e>>1,u=c*(.15+.29*l),f=n?3.8*c:a+10.3*Math.sin(u-t.yaw),d=n?259-5*l:i-10.3*Math.cos(u-t.yaw),p=Math.atan2(o.x-f,o.z-d),h=n?.29+.23*l:.55+.16*l*l,m=n?W(t.witness,l*.2,l*.2+.4):W(r,2.45+.41*l,3.34+.41*l),v=n?0:W(r,12.7+.43*(3-l),13.67+.43*(3-l)),x=(n?t.fade:1)*W(m,.01,.7)*(1-W(v,.69,1)),g=s?0:(1-m-v)*1.48*c,y=x*W(m,.49,.95)*(1-W(v,0,.34));return{x:f+.24*Math.sin(p),y:h,z:d+.24*Math.cos(p),yaw:p,opacity:y,paneX:f,paneZ:d,light:x,hinge:g,turn:m,dismiss:v}}var Ei=`
  uniform float clockTime, motion;
  varying vec2 p;
  const vec3 ice = vec3(.35,.64,1.);
  const vec3 pearl = vec3(.81,.92,1.);
  const vec3 gold = vec3(1.,.51,.17);
  float line(float d, float w) {
    return 1.-smoothstep(w,w+max(.0001,fwidth(d)),abs(d));
  }
`,Qx=`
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
  }`,jx=Ei+`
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
    ${ie}
  }`,e3=`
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
  }`,t3=Ei+`
  varying float glow;
  void main() {
    float beam = exp(-5.*abs(p.x));
    vec3 c = mix(gold,pearl,beam);
    gl_FragColor = vec4(c,glow*sin(3.14159*p.y)*beam);
    ${ie}
  }`,a3=`
  varying vec2 p;
  void main() {
    p = position.xy*vec2(4.5,2.96);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,0.,1.);
  }`,n3=Ei+`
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
    ${ie}
  }`,i3=`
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
  }`,r3=Ei+`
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
    ${ie}
  }`,o3=`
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
  }`,s3=Ei+`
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
    ${ie}
  }`;function c3(){let t=new He,e=[],n=[];for(let[a,i]of[[-1,-1],[-1,0],[1,0],[1,-1]])for(let r=0;r<=12;r++){let o=e.length/3;e.push(r/6-1,i,a),r&&o>=13&&n.push(o-14,o-13,o,o-14,o,o-1)}return t.setAttribute("position",new ce(e,3)),t.setIndex(n),t}var l3=`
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
  }`,u3=Ei+`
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
    ${ie}
  }`,f3=`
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
  }`,d3=Ei+`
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
    ${ie}
  }`;function Xh(t=1){let e=new He,n=new Aa(2,2,1,t);return t>1&&n.scale(1,.5,1).translate(0,.5,0),e.setAttribute("position",n.attributes.position),e.setIndex(n.index),e.instanceCount=1,e}function Xl(t,e,n){let a=new Ge(new Float32Array(n),4);return t.setAttribute(e,a),t.instanceCount=n.length/4,a}function Kl(t,e){let n=[];for(let[a,i]of t.entries())for(let r=0;r<i;r++){let o=e(a,(r+.5)*Math.PI*2/i,Math.PI/i,r);o&&n.push(...o)}return n}function Kh(t){let e=new ft;e.visible=!1,e.name="Morrow challenges",t.add(e);let n={hand:{value:new le},source:{value:Array.from({length:8},()=>new le)}};for(let x of["clockTime","base","motion","show","split","attendance","vista"])n[x]={value:0};function a(x,g,y,w,M,k=Xh()){M&&Xl(k,"seed",M);let z=new de({uniforms:n,vertexShader:y,fragmentShader:w,transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0}),P=new pe(k,z);return P.frustumCulled=!1,P.renderOrder=g,P.name=x,e.add(P),P}let i=Oe(117),r=a("Witness mirrors",-1,Qx,jx),o=Xl(r.geometry,"anchor",Array(32).fill(0)),s=Xl(r.geometry,"light",Array(32).fill(0)),c=a("Dismissal",2,e3,t3,Array.from({length:144},(x,g)=>[g%8,i(),i(),i()]).flat(),Xh(24));c.material.blending=Rt;let l=a("Black eclipse",-8,a3,n3),u=a("Broken skies",-3,i3,r3,Array.from({length:320},()=>[(i()-.5)*2.84,i(),i(),i()]).flat()),f=a("Distant ranks",-4,o3,s3,Kl([78,88,99],(x,g)=>[g,x,i(),i()])),d=a("Outer glass",-5,l3,u3,Kl([32,16,48,24],(x,g,y)=>[g,y*.976,x,[Ue+1.04,19.65,26,33.4][x]]),c3()),p=a("Outer galleries",-6,f3,d3,Kl([24,34,51],(x,g,y,w)=>{if(Math.cos(g)>.86||Math.cos(g)<-.62)return;let M=8+x*4.38+(w%3===0?6.9:0);return[g,[25.5,38,52][x],M*(1-.78*W(-Math.cos(g),-.09,.72)),x*.5]}));function h(x){let{opening:g,ring:y,x:w,z:M,time:k,reduced:z}=x;c.visible=!g&&!z&&k>12.88&&k<16.54,r.visible=!1;for(let P=0;P<8;P++){let b=Zl(x,P);b.light>0&&(r.visible=!0),o.setXYZW(P,b.paneX,b.y,b.paneZ,b.yaw+b.hinge),s.setXYZW(P,b.light,b.turn,b.dismiss,0),n.source.value[P].set(b.paneX,b.y+1.69,b.paneZ)}o.needsUpdate=s.needsUpdate=!0,c.visible&&(y?n.hand.value.copy(y):n.hand.value.set(w,.93,M))}function m(x){let{opening:g,time:y,x:w,z:M,yaw:k,reduced:z}=x,P=g?x.fade:W(y,2.29,5.61),b=g?1:1-W(y,25.45,27.64),T=g?0:W(y,20.36,24.91),C=z?0:T,S=g?0:W(y,13.68,15.42)*(1-W(y,16.58,17.62)),_=g?0:W(y,5.76,9.28)*(1-W(y,15.61,18.16));if(n.show.value=P*b,n.split.value=S,n.vista.value=T,n.attendance.value=_,l.visible=P*b>0,u.visible=S>0,f.visible=_>0,d.visible=p.visible=T*b>0,l.scale.setScalar(g?7.5:7.75+C*4.6),g)l.position.set(0,8.5,-21),l.rotation.y=0;else{let L=27+C*32;l.position.set(w-L*Math.sin(k),9.7+C*1.64,M-L*Math.cos(k)),l.rotation.y=k,f.position.set(w,0,M),u.position.set(w,0,M),u.rotation.y=k,d.rotation.y=p.rotation.y=k}}function v(){e.visible=!1;for(let x of e.children)x.visible=!1}return{update(x){v(),!(!x||x.done||!["hard","nightmare"].includes(x.tier))&&(e.visible=!0,n.base.value=x.time,n.motion.value=x.reduced?0:1,n.clockTime.value=x.reduced?0:x.time,x.tier==="hard"?h(x):m(x))},reset:v,dispose(){e.removeFromParent();for(let x of e.children)x.geometry.dispose(),x.material.dispose()}}}var p3={vanish:["huntVanish",.22],split:["huntSplit",.29],portal:["huntPortal",.27],warn:["huntWarn",.37],cut:["huntCut",.36],clash:["huntClash",.46],evade:["huntEvade",.32],hit:["huntHit",.43]};function Zh(t){let e,n,a,i,r=0,o;function s(){let{ctx:f}=t;n=f.createGain();let d=f.createPanner?.();d?.positionZ?(a=d,a.panningModel="HRTF",a.refDistance=2,a.rolloffFactor=.52,a.positionY.value=-1):i=f.createStereoPanner?.();let p=a??i;n.connect(p??t.effects),p?.connect(t.effects),e=Ts(f,n,t.voices,h=>t.sampleFile(h)),e.prepare("light")}function c(f,d,p){f.setTargetAtTime?f.setTargetAtTime(d,p,.008):f.value=d}function l(){e?.reset(),o=void 0,r=0}function u(){l(),n?.disconnect(),a?.disconnect(),i?.disconnect(),n=a=i=e=void 0}return{reset:l,dispose:u,update(f,d){if(!t?.audible||!t.levels.effects){o!=null&&l();return}if(d){let x=d.x-f.player.x,g=Math.max(-.8,Math.min(.8,Math.abs(x)>.5?x*.24:.32*(d.side||0))),[y,w]=p3[d.kind];t.hall.play(y,w,1,g)}if(f.stage!=="run"||f.d<-43||f.d>=-18||(e||s(),f.d<-35)||(o??=f.clock+.14,f.clock<o))return;let p=(f.d+35)/17;o=f.clock+.53-.26*p;let h=r++%2?-.22:.22,m=1.6-3.1*p+h,v=t.ctx.currentTime;a?(c(a.positionX,m,v),c(a.positionZ,6-5*p,v)):i&&c(i.pan,m*.42,v),c(n.gain,(a?.86:.48)+.66*p,v),t.voices.size<22&&e.play("light",!0)}}}var Jh=4,Jl={vanish:.76,split:1.08,portal:.96,warn:.69,cut:.46,clash:.72,evade:.4,hit:.48},Qh=Object.keys(Jl),h3=Qh.map((t,e)=>`const float ${t} = ${e}.;`).join(`
`);function m3(){let t=[],e=[],n=[],a=Oe(46027);function i(s,c){for(let l=0;l<=c;l++){let u=t.length/3;for(let f of[-1,1])t.push(l/c,f,0),e.push(s,0,0,0);l&&n.push(u-2,u-1,u,u,u-1,u+1)}}i(0,1),i(1,72),i(2,72);let r=n.length;for(let s=0;s<112;s++){let c=t.length/3,l=a(),u=a(),f=s*2.399963,d=.036+.136*l**3,p=(.13+.4*a())*d;t.push(-.72*d,0,0,d,0,0,-.19*d,p,0,-.23*d,-p*.28,.43*p);for(let h=0;h<4;h++)e.push(3,f,u,l);n.push(c,c+1,c+2,c,c+1,c+3)}let o=new He;o.setIndex(n),o.setAttribute("position",new ce(t,3)),o.setAttribute("piece",new ce(e,4));for(let s of["origin","flow"])o.setAttribute(s,new Ge(new Float32Array(4*Jh),4).setUsage(et));return{geometry:o,still:r}}var jh=`
  ${h3}
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vBurst;
  varying float vFade;
  uniform float uReduced;
`,v3=`
  ${jh}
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
  }`,g3=`
  ${jh}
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
    ${ie}
  }`;function e1(t,e){let{geometry:n,still:a}=m3(),{origin:i,flow:r}=n.attributes,o={value:0},s=new pe(n,new de({vertexShader:v3,fragmentShader:g3,uniforms:{uReduced:o},transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0}));s.name="Morrow | Pursuit glass",n.instanceCount=0,s.visible=s.frustumCulled=!1,s.renderOrder=4,t.add(s);let c=Zh(e),l=[],u,f,d,p=(h,m)=>{let v=h?.tier==="hard";if(u&&(!v||u!==h||h.clock<f)&&(c.reset(),s.visible=!1,n.instanceCount=l.length=0,u=d=void 0),!v)return;u=h,f=h.clock;let x=h.fx,g=x&&x!==d&&Object.hasOwn(Jl,x.kind);if(g){l.length===Jh&&l.shift();let w=h.stage==="fall"||h.stage==="miss"&&h.drop>0,M={...x};x.kind==="clash"?w?M.x+=x.side*.68:M.z-=.68:x.kind==="cut"&&h.stage==="clash"?(M.x+=x.side*2.1,M.z+=.84):x.kind==="warn"&&w&&h.rival&&(M.x=h.rival.x,M.y=h.rival.y,M.z=h.rival.z),l.push({fx:M,air:w,z:h.player.z}),d=x}c.update(h,g?x:null);let y=0;for(let w of l){let{fx:M,air:k,z}=w,P=Jl[M.kind],b=(f-M.at)/P;b>=1||(l[y]=w,i.setXYZW(y,M.x,M.y,M.z+(k?h.player.z-z:0),Qh.indexOf(M.kind)),r.setXYZW(y,b,M.side||1,+k,P),y++)}n.instanceCount=l.length=y,s.visible=!!y,y&&(o.value=m?1:0,n.setDrawRange(0,m?a:n.index.count),i.needsUpdate=r.needsUpdate=!0)};return p.dispose=()=>{c.dispose(),s.removeFromParent(),n.dispose(),s.material.dispose()},p}function t1(){return{steps:[],recent:[],best:[],score:-1}}function Ql(t,e){let{x:n,y:a,z:i,yaw:r,clip:o,time:s,pitch:c,loop:l,trail:u,weapon:f,secondary:d}=e;return{tick:t.state.frame,x:n,y:a,z:i,yaw:r,clip:o,time:s,pitch:c,loop:l,trail:u,weapon:f,secondary:d}}function a1(t,e,n){let a=t.book;if(a){if(n.held||n.ultimate||n.action?.id==="hurt"){a.steps.length=a.recent.length=0;return}a.steps.push(Ql(e,n)),a.steps.length>54&&a.steps.shift()}}var La=(t,e=t.hits[0])=>t.frames[e.frame].tick;function n1(t,e){let n=t.book;if(!n)return;let{recent:a}=n,i=a.at(-1);if(e.pane<0){a.length=0;return}if(i){let o=La(e)-La(i,i.hits.at(-1));(o<1||o>145)&&(a.length=0)}a.push(e),a.length>3&&a.shift();let r=a.reduce((o,s,c)=>o+80+Math.min(120,s.damage)+(c&&a[c-1].weapon!==s.weapon?65:0)+(s.outcome==="hit"?28:0)+Math.min(12,s.hits.length*3),0);r>=n.score&&(n.best=a.slice(),n.score=r)}var x3={x:0,z:0},Gi=390,eu=.25,zo=2.65;function tu(t){t.book&&(t.phrase=t.book.best,t.book=null)}function Wi(t,e,n,a){let i=a?.lane??e;t.emit("morrow",e,i.x,1,i.z,{cue:n,pane:a?.pane??-1,note:a?.index??0,site:{x:i.x,z:i.z}})}function w3(t,e){let n=t.phrase,a=e==="easy",i=e==="nightmare",r=a?47:i?31:36,o=La(n[0]),s=Math.max(113,o-n[0].frames[0].tick+48),c=n.map((l,u)=>{let f=s+La(l)-o,d=s+La(l,l.hits.at(-1))-o,p=La(l)-l.frames[0].tick;return{index:u,move:l,pane:l.pane,broken:t.panes[l.pane].broken,show:Math.max(15,f-Math.max(r+39,p+23)),lock:f-r,at:f,until:d,angle:a?-.64:[-1.02,1.02,-.34][u],next:0,pulse:-100,trap:!1}});if(c.every(l=>l.broken))for(let l of c)l.show=6+8*l.index,l.at=l.lock=l.until=l.show+1;else if(i){let l=c.at(-1),u=l.until+42;c.push({index:c.length,pane:-1,trap:!0,broken:!1,show:l.lock,lock:u-32,at:u,until:u,pulse:-100,side:t.habit})}return c}function r1(t,e,n){let a=e.mind,i=w3(a,t.rules.tier);a.perfect={frame:0,beats:i,end:i.at(-1).until+39,yaw:j(n,e),locked:n.locked,hits:0,easy:t.rules.tier==="easy"},a.phrase=a.recording=a.flying=a.chain=null,a.roll=null,a.read=a.serial,e.stun=e.y=e.trail=0,e.solid=e.present=!1,n.target=null,n.locked=!1,mt(e,n),Wi(t,e,"perfectStart")}function jl(t,e){let n=t.lane;n.yaw=j(n,e),n.travel=ae(n,e);let a=n.travel+(t.move?.hits[0].reach>6?6.2:3.45);n.endX=n.x+a*oe(n.yaw),n.endZ=n.z+a*te(n.yaw)}function y3(t,e,n,a){let r=(ke(a.x,a.z)>Ct-5?j(a,x3):t.yaw)+(e.angle??0),o=t.easy&&t.beats[0].lane,s=e.lane={x:o?.x??a.x+5.2*oe(r),z:o?.z??a.z+5.2*te(r),width:e.trap?1.39:e.move.hits[0].reach>6?.91:t.easy?1.05:1.19};if(e.trap){s.x=n.x,s.z=n.z;let c={x:a.x-3.48*e.side*te(t.yaw),z:a.z+3.48*e.side*oe(t.yaw)};Be(c,Ct),jl(e,e.side?c:a)}else Be(s,Ct),jl(e,a)}function k3(t,e,n,a){let i=t.beats.filter(r=>r!==e&&!r.broken&&r.lock<=t.frame&&r.until>=t.frame).map(r=>r.lane);i.push(e.lane),!pr(a,n,i,[],2.15)&&(e.lane.width*=.72,pr(a,n,i,[],2.15)||(e.broken=!0))}function i1(t,e,n,a,i,r){i.pulse=a.frame,Wi(t,e,"perfectCut",i);let{lane:o,move:s}=i;if(r?.bolt&&t.emit("bolt",e,o.x+oe(o.yaw)*o.travel,1.25,o.z+te(o.yaw)*o.travel,{...r.bolt,weapon:s.weapon}),i.resolved||!_s(o,n))return;let c=i.trap?120:{easy:52,hard:72,nightmare:90}[t.rules.tier]+(r?.heavy?8:0),l=an(t,n,{source:e,power:c,parry:!0});if(l!=="immune"){if(i.resolved=l,i.trap&&l==="parried"){let u=e.mind;e.present=e.solid=!0,n.target=e.id,n.locked=a.locked,u.resumed=n.clock,u.openUntil=Math.max(u.openUntil,e.clock+zo),u.deadline=Math.max(u.deadline,e.clock+zo+.9),u.fragmentAt=e.clock+zo+1.2,e.floor=u.splits<2?.18*e.maxHealth:1,Wi(t,e,"perfectEnd");return}l==="hurt"&&(a.hits++,n.action?.id==="hurt"&&mt(n,o)),l==="evaded"&&Wi(t,e,"evade",i)}}function M3(t,e,n,a){let i=n.beats.at(-1);if(!i.trap||n.frame<i.show){mt(t,e,.16),St(t,Ve.idle,a);return}let r=i.lane,o=n.frame-i.at;if(i.broken||o>23){t.present=!1,mt(t,e,.19),St(t,Ve.idle,a);return}if(t.yaw=r.yaw,o<-15){St(t,Ve.idle,a);return}t.present=!0;let s=Se((o+15)/19)*Math.max(0,r.travel-.65);t.x=r.x+s*oe(r.yaw),t.z=r.z+s*te(r.yaw),Be(t,Ct),ee(t,"combo_attack_01_02",.274+o*a),t.trail=o>=-8&&o<=10?1:0}function o1(t,e,n){let a=e.mind.perfect,i=++a.frame;for(let r of a.beats)i<r.show||i>r.until||(i===r.show&&(y3(a,r,e,n),Wi(t,e,r.broken?"perfectGap":r.trap?"perfectTrap":"perfectDraw",r)),!r.broken&&(i<=r.lock&&!r.side&&jl(r,n),i===r.lock&&(k3(a,r,e,n),Wi(t,e,r.broken?"perfectGap":"perfectLock",r))));M3(e,n,a,t.tick);for(let r of a.beats)if(!(r.broken||i<r.at||i>r.until)){if(r.trap)i1(t,e,n,a,r);else{let o=r.move;for(;r.next<o.hits.length&&i-r.at===La(o,o.hits[r.next])-La(o);){let s=o.hits[r.next++];if(i1(t,e,n,a,r,s),t.result||!e.mind.perfect)return!1}}if(t.result||!e.mind.perfect)return!1}return i<a.end?!1:(e.present=e.solid=!0,n.target=e.id,n.locked=a.locked,Wi(t,e,"perfectEnd"),!0)}var s1="04_Run/02_Run_Combat/",b3="idle_combat";function Yn(t,e,n,a=b3){let i="morrow_"+t;return{id:i,clip:Ca(i),source:"Nodachi/Animations/Sequence/"+e+"_Seq.fbx",end:n,fallback:a}}var za={sprint_stop:Yn("sprint_stop",s1+"11_Run_Combat_Fast/01_RM/AS_Run_Combat_Fast_Stop",1.05),brake:Yn("brake",s1+"01_Run_Combat_F_0/01_RM/AS_Run_Combat_Stop_F_0",1.5167),turn_l:Yn("turn_l","09_Turn/02_Turn_Combat/AS_Turn_Combat_90_L",.7667),turn_r:Yn("turn_r","09_Turn/02_Turn_Combat/AS_Turn_Combat_90_R",.7667),settle:Yn("settle","03_Walk/02_Walk_Combat/06_Walk_Combat_B_180/01_RM/AS_Walk_Combat_Stop_B_180",1.0833),brace_walk:Yn("brace_walk","03_Walk/03_Walk_Block/05_Walk_Block_B_180/01_RM/AS_Walk_Block_Loop_B_180",1.0667,"walk_combat_loop_b_180"),break_guard:Yn("break_guard","08_Hit/14_Block/AS_Block_Hit_Break",1.0167,"hit_combat_f"),dismiss:Yn("dismiss","01_Idle/02_Idle_Combat/AS_Idle_Combat_to_Idle",1.1),flourish:Yn("flourish","02_Attack/10_Buff/AS_Buff",1.6)};var Us="08_Hit/14_Block/",z3="02_Attack/17_Parry_Counter_Attack/";function So(t,e,n,a="parry_l"){let i="morrow_"+t;return{id:i,clip:Ca(i),source:"Nodachi/Animations/Sequence/"+e+"_Seq.fbx",end:n,fallback:a}}var Ha=[So("block_start",Us+"AS_Block_Start",.5167),So("block_hit",Us+"AS_Block_Hit",.85),So("block_end",Us+"AS_Block_End",.6),So("parry_r",Us+"AS_Parry_R",1.1),So("parry_counter_l",z3+"AS_Parry_Counter_L",1.85,"parry_counter_r")],[$s,c1,S3,l1,P3]=Ha;function au(t,e,n,a){let i=a&&!e.ranged&&e.eta>=4&&e.eta<=9;return{parry:i,side:n,ranged:e.ranged,start:t.ticks,contacts:0,heavyHits:0,last:-1,active:i?9:e.ranged?32:18,spent:!1,turned:!1,hitStart:0}}function Hs(t,e,n){let a=e.ticks-n.start,i=a*t.tick;if(n.parry&&n.turned)ee(e,n.side>0?l1.clip:"parry_l",(e.ticks-n.last-(n.side>0?1:0))*t.tick);else if(n.last>=0){let r=(e.ticks-n.last)*t.tick;!n.spent&&r>.25?ee(e,$s.clip,$s.end):ee(e,c1.clip,Math.min(c1.end,(n.hitStart??0)+r))}else a<=n.active?ee(e,$s.clip,Math.min($s.end,i)):ee(e,S3.clip,(a-n.active)*t.tick);return n.turned?e.ticks>=n.last+4:a>=n.active+(n.contacts?7:13)}var nu=t=>t.side>0?{clip:"parry_counter_r",at:.2,windup:l1.clip,offset:3}:{clip:P3.clip,at:.15,windup:"parry_l",offset:4};function u1(t,e,n,a,i){let r=e.ticks+1-i.start;if(r<(i.parry?4:3)||r>i.active||i.spent||te(j(e,n)-e.yaw)<(i.parry?.54:.34))return!1;let s=a.ranged;if(!s&&(n.y>1.7||a.area))return!1;if(!i.parry&&!s&&a.heavy&&(i.heavyHits??0)>=1)return i.spent=!0,i.active=r,!1;let c=i.parry&&!s&&ae(e,n)<=3.55,l=i.last;return i.turned=c,i.last=e.ticks,i.contacts++,!s&&a.heavy&&(i.heavyHits=(i.heavyHits??0)+1),i.hitStart=s&&i.contacts>1&&l>=0&&e.ticks-l<16?.05:.02,i.spent=c||(s?i.contacts>=3:i.contacts>=2),i.spent&&(i.active=r),t.emit("morrow",e,e.x+.51*oe(e.yaw),1.37,e.z+.51*te(e.yaw),{cue:s?"deflect":c?"turnblade":"brace",yaw:e.yaw,side:i.side}),!0}var T3=[0,.5025,.9941,1.4732,1.9386,2.3887,2.8221,3.2374,3.633,4.0076,4.3597,4.6879,4.9907,5.2666,5.5143,5.7323,5.919],A3=[0,.5226,1.0477,1.5336,1.9386,2.2968,2.6665,3.0427,3.4205,3.795,4.1611,4.5138,4.8482,5.1594,5.4422,5.6918,5.9032,6.0713,6.196],C3=["F_0","F_L_45","L_90","B_L_45","B_180","B_R_45","R_90","F_R_45"],Mr=C3.map((t,e)=>{let n="nodachi_dodge_combat_"+t.toLowerCase();return{id:n,bearing:t,clip:Ca(n),end:1.4,root:e===0||e===2||e===6?T3:A3}}),_3=3.42,L3=6;function f1(t,e){let n=t.root,a=se(e*30-L3,0,n.length-1),i=Math.min(Math.floor(a),n.length-2);return Fe(n[i],n[i+1],a-i)/n.at(-1)}function d1(t,e,n,a){let i=n-t.x,r=a-t.z,o=e.x-t.x,s=e.z-t.z,c=o*i+s*r;if(c<=0)return!0;let l=Math.min(1,c/(i*i+r*r));return ke(o-l*i,s-l*r)>=t.radius+e.radius}function Sa(t,e,n,a,i){let r=Mr[a];if(!r)return null;let o=i?.fullStride&&a===0?r.root.at(-1):_3,s=e.yaw+a*st/4,c=e.x+oe(s)*o,l=e.z+te(s)*o;return ke(c,l)>t.rules.ring-e.radius||!d1(e,n,c,l)?null:{dir:a,clip:r.clip,frame:0,frames:Math.round(.55/t.tick),x:e.x,z:e.z,endX:c,endZ:l}}function p1(t,e,n,a){let i=Mr[a.dir],r=i.end*++a.frame/a.frames;ee(e,a.clip,r);let o=f1(i,r),s=o>0&&f1(i,r-i.end/a.frames)<1;if(s){let c=Fe(a.x,a.endX,o),l=Fe(a.z,a.endZ,o);!a.blocked&&!d1(e,n,c,l)&&(a.blocked=!0),a.blocked||(e.x=c,e.z=l)}if(o>0){let c=(s?8.4:6.4)*t.tick;e.yaw+=se(ot(e.yaw,j(e,n)),-c,c)}return a.frame>=a.frames}var h1={shove_a:{last:100,contact:17,spacing:.9428},shove_v:{last:40,contact:17,spacing:.9428,forward:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-.0046,-.018,-.0397,-.0689,-.1051,-.1476,-.1959,-.2493,-.3072,-.3691,-.4342,-.5019,-.5717,-.643,-.715,-.7873,-.8592,-.93,-.9992,-1.0662,-1.136,-1.2122,-1.2888]},tackle_a:{last:48,contact:31,spacing:5.2134,forward:[0,.1387,.2773,.416,.5546,.6933,.8319,.9706,1.1092,1.2479,1.3865,1.5252,1.6638,1.8025,1.9411,2.0798,2.2185,2.3571,2.4958,2.6344,2.7731,2.9117,3.0504,3.189,3.3277,3.4683,3.6206,3.7942,3.9932,4.2142,4.4455,4.667,4.8592,5.0442,5.2264,5.4047,5.5782,5.7458,5.9067,6.06,6.2052,6.3416,6.469,6.5871,6.6961,6.7961,6.8874,6.9706,7.0473],lateral:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-5e-4,-.005,-.0175,-.0403,-.0714,-.1046,-.1303,-.1408,-.1474,-.1524,-.1555,-.1565,-.1556,-.1525,-.1475,-.1407,-.1325,-.123,-.1128,-.1021,-.0915,-.0812,-.0717,-.0631]},tackle_v:{last:48,contact:31,spacing:5.2134,forward:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1e-4,-.0013,-.0059,-.017,-.0371,-.0669,-.1038,-.1418,-.1854,-.2363,-.2943,-.3593,-.4311,-.5092,-.5929,-.6815,-.7742,-.8702,-.9684,-1.0681,-1.1682,-1.2681,-1.3669,-1.4655],lateral:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-2e-4,-.0021,-.0084,-.0205,-.037,-.0537,-.0642,-.0644,-.0626,-.0607,-.0585,-.0562,-.0537,-.0512,-.0487,-.0462,-.0438,-.0416,-.0396,-.0379,-.0365,-.0356,-.0351,-.0351]}},m1=Object.keys(h1);function Xn(t,e=0){let{last:n,spacing:a,contact:i,forward:r,lateral:o}=h1[t],s=se(e*30,0,n),c=Math.min(Math.floor(s),n-1),l=u=>u?Fe(u[c],u[c+1],s-c):0;return{clip:Ca("morrow_"+t),end:n/30,contact:i/30,spacing:a,forward:l(r),lateral:l(o),yaw:0}}var iu={slide:{forward:[0,.2049,.4191,.6314,.8193,.9764,1.1442,1.3201,1.5008,1.6891,1.8731,2.0463,2.2064,2.3528,2.4925,2.6126,2.7027,2.7842,2.8423,2.8785,2.8978,2.8987]},pivot:{forward:[0,.0944,.1833,.2741,.3598,.4258,.4742,.5191,.5633,.6103,.6627,.7233,.7921,.8527,.9068,.9552,.9941,1.0282,1.0583,1.0583],lateral:[0,.0095,.0224,.0409,.056,.0571,.0437,.0286,.0126,-.0089,-.0403,-.0868,-.1566,-.2383,-.325,-.4161,-.5105,-.6139,-.7212,-.7212],yaw:[0,-.014,-.0539,-.1164,-.1982,-.2963,-.4072,-.5279,-.655,-.7854,-.9158,-1.0429,-1.1636,-1.2745,-1.3726,-1.4544,-1.5169,-1.5568,-1.5708,-1.5708]},push:{forward:[0,-.3851,-.7965,-1.2084,-1.5638,-1.8544,-2.1122,-2.3423,-2.5488,-2.693,-2.8079,-2.9659,-3.254,-3.5419,-3.6934,-3.7805,-3.8265,-3.8523,-3.8702,-3.8722,-3.9171,-3.9431,-3.9658,-3.951,-3.9783,-4.0065,-4.0346,-4.0622,-4.0895,-4.1176,-4.1461,-4.1477,-4.161,-4.161],lateral:[0,.028,.0223,.0115,.0043,.0026,.0027,.0039,.0063,.0095,-.0367,-.0324,-.0268,-.0233,-.023,-.027,-.0277,-.027,-.029,-.0379,-.0103,-.016,-.0276,-.0213,-.0188,-.0197,-.021,-.0224,-.0252,-.0301,-.0346,-.0316,-.0378,-.0378]},prone:{forward:Array(32).fill(0)},rise:{forward:[0,-.0144,-.0163,-.0169,-.0173,-.0176,-.0178,-.0179,-.0182,-.0187,-.019,-.0189,-.018,-.0146,-.0064,.0077,.0243,.0371,.0434,.0464,.049,.0539,.064,.0796,.0985,.1196,.1421,.1649,.1871,.2108,.2371,.2639,.2888,.3094,.3233,.3259,.318,.3058,.2954,.293,.299,.309,.3214,.3349,.348,.3591,.367,.3709,.3721,.3713,.3695,.3678,.367,.367],lateral:[0,.0407,.0393,.0392,.0393,.039,.038,.0359,.0312,.0237,.0155,.0087,.0056,.0165,.033,.0421,.0501,.06,.0759,.0961,.1152,.1276,.1281,.1137,.0883,.0571,.0253,-.0018,-.0189,-.0256,-.0259,-.0213,-.0136,-.0047,.0037,.0142,.0283,.0431,.0554,.0622,.0633,.0615,.0577,.0527,.0475,.0429,.04,.0386,.0379,.0378,.0379,.038,.0378,.0378]},roll:{forward:[0,-.0292,.0116,-.0103,-.0655,-.2077,-.3145,-.4998,-.6997,-.895,-1.0948,-1.2783,-1.4207,-1.5366,-1.6317,-1.7121,-1.7912,-1.8706,-1.9424,-1.9986,-2.0312,-2.0327,-2.0087,-1.9701,-1.9278,-1.8928,-1.8928],lateral:[0,-.0659,-.0658,-.0608,-.0562,-.0497,-.042,-.031,-.0114,.0106,.0512,.0446,.0561,.0678,.0792,.0902,.0965,.1022,.1063,.1075,.1047,.0965,.0838,.0684,.0525,.0378,.0378]}},v1=[...Object.keys(iu),...m1];function wa(t,e=0){if(!iu[t])return Xn(t,e);let{forward:n,lateral:a,yaw:i}=iu[t],r=n.length-1,o=se(e*30,0,r),s=Math.min(Math.floor(o),r-1),c=l=>l?Fe(l[s],l[s+1],o-s):0;return{clip:Ca("morrow_"+t),end:r/30,forward:c(n),lateral:c(a),yaw:c(i)}}var R3={left:{launch:3,through:12,floor:24,travel:[0,.0853,.1729,.2618,.3483,.4366,.5195,.5923,.6486,.7037,.7576,.8111,.8672,.9479,1.0625,1.2099,1.3814,1.569,1.7709,1.9788,2.1801,2.3676,2.5352,2.6716,2.7697,2.8265,2.8739,2.9147,2.9525,2.999,3.0514,3.1088,3.1688,3.2324,3.297,3.3506,3.3966,3.4366,3.4751,3.5124,3.5491,3.5864,3.6238,3.6613,3.6613]},right:{launch:14,through:22,floor:34,travel:[0,.0603,.126,.1977,.2798,.3718,.4666,.5562,.6317,.697,.7592,.8258,.8961,.9703,1.0438,1.1648,1.2916,1.4156,1.5299,1.6586,1.7883,1.9153,2.0479,2.186,2.3289,2.4504,2.5761,2.7026,2.8253,2.9565,3.089,3.2221,3.3565,3.4886,3.6047,3.6632,3.7025,3.7357,3.7723,3.8087,3.848,3.8858,3.9248,3.9663,4.009,4.0538,4.0978,4.1406,4.1814,4.2193,4.2552,4.2552]}};function xi(t,e=0){let{launch:n,through:a,floor:i,travel:r}=R3[t],o=r.length-1,s=se(e*30,0,o),c=Math.min(Math.floor(s),o-1);return{clip:Ca("morrow_wall_"+t),launch:n/30,through:a/30,floor:i/30,end:o/30,forward:Fe(r[c],r[c+1],s-c)-r[a]}}function g1(t,e,n,a,i=-1,r,o){let s=!!a,c=new WeakSet,l={value:1};function u(d){d.isMesh&&(d.castShadow=!0);let{material:p}=d;if(!p||c.has(p))return;c.add(p),$d(p,l);let h=p.onBeforeCompile,m=p.customProgramCacheKey();p.customProgramCacheKey=()=>m+(s?".image":".runner"),p.onBeforeCompile=(v,x)=>{h.call(p,v,x),v.uniforms.beneath=n,v.uniforms.imageSlot={value:i+2};let g=`varying float gearHeight;
`;v.vertexShader=g+`uniform float beneath, imageSlot;
`+v.vertexShader.replace("#include <project_vertex>",`
        gearHeight = (modelMatrix * vec4(transformed,1.)).y;
        #include <project_vertex>
        if (beneath > .5 && ${s?"(beneath < 1.5 || beneath == imageSlot) && cameraPosition.y > 0.":"cameraPosition.y < 0."})
          gl_Position = vec4(2.,2.,2.,1.);
      `),s&&(v.uniforms.lureRow=r,v.vertexShader=`uniform float lureRow;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          if (imageSlot == lureRow + 2. && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);`),v.uniforms.echoFloor=a,v.fragmentShader=g+`uniform float echoFloor;
`+v.fragmentShader.replace("#include <alphatest_fragment>",`if (gearHeight < echoFloor-.0001) discard;
#include <alphatest_fragment>`))}}t.addEventListener("childadded",({child:d})=>{d.traverse(u),o?.(d)});function f(d,p,h,m){return d.bare?(t.visible=!1,d.previewClip=d.projectileClip=null,qd.bare):(l.value=d.opacity??1,t.visible=l.value>0,e(d,p,h,m))}return f.dispose=()=>{e.dispose(),t.removeFromParent()},f}async function x1(t,e,n,a){let i={};if(n!==!1)try{let[o,s]=await ep(e);if(o.count!==t.count||o.stride!==t.stride)throw new Error("Motion rig mismatch");i=jd(o,s)}catch(o){n&&console.warn(e+" unavailable, using native Solo clips.",o)}let r={};for(let[{clip:o,end:s},c]of a){let l=i[o],u=typeof c=="string"?t.clips[c]:c;r[o]=l&&Math.abs(l.seconds-s)<1e-4?l:u}return r}function F3(t){let e=["left","right"].map(n=>[xi(n),"roll_combat_f_0"]);return x1(t,"morrow-walls",import.meta.morrowWalls,e)}var D3={push:"hit_combat_f",prone:"hit_combat_f",rise:"roll_combat_f_0",roll:"roll_combat_f_0",slide:"roll_combat_f_0",pivot:"run_combat_loop_f_r_45",shove_a:"parry_counter_r",shove_v:"hit_combat_f",tackle_a:"run_attack_01",tackle_v:"hit_combat_f"};function I3(t){let e=v1.map(n=>[wa(n),D3[n]]);for(let n of[...Ha,...Object.values(za)])e.push([n,n.fallback]);for(let[n,a]of Mr.entries()){let i=t.clips[vl.tracks[vl.jog[n]].clip];e.push([a,i?{...i,seconds:a.end}:"roll_combat_f_0"])}return x1(t,"morrow-interactions",import.meta.morrowInteractions,e)}var br=class extends sp{lureRow={value:-1};beneath={value:0};echoFloor={value:Ee};get standalone(){return!1}async readTechniques(){let e=await Promise.all([tp(this.hero),F3(this.hero),I3(this.hero)]);Object.assign(this.hero.clips,...e)}bindProps(e,...n){let a=new ft;return e.add(a),this.heroGear=a,g1(a,super.bindProps(a,...n),this.beneath)}setEchoCoat(e){this.onEchoGear=e;let n=this.echoGear?.[0]?.group;n&&e&&n.traverse(e)}prewarmEcho(e){if(!this._echoBind||!this._echoInfo)return;let n=this._echoInfo,a=n.count+(n.sockets?.length??0),i=new Float32Array(a*12);for(let s=0;s<a;s++)i[s*12]=i[s*12+5]=i[s*12+10]=1;let r=new Je,o={id:2,x:0,y:0,z:0,yaw:0,time:0,loop:!0,opacity:1,base:new le,tip:new le,shield:new le,normal:new le,up:new le,hips:new le,chest:new le,leftHand:new le,rightHand:new le,leftTip:new le,rightTip:new le};for(let s of e){let c=Ft.weapons.get(s);!c||!n.clips[c.idle]||(o.weapon=s,o.secondary=null,o.clip=c.idle,this._echoBind(o,i,0,r))}this.echoGear?.[0]&&(this.echoGear[0].group.visible=!1)}bindEchoProps(e,n,a,i){let r=this.echoGear=[];this._echoInfo=n;let o=(s,c,l,u)=>{if(!r[l]){let f=new ft;e.add(f);let d=super.bindProps(f,n,a,i,null,()=>!0),p=l===0?h=>this.onEchoGear?.(h):null;r[l]={group:f,present:g1(f,d,this.beneath,this.echoFloor,l,this.lureRow,p)}}return r[l].present(s,c,l,u)};return this._echoBind=o,o.commit=(s,c)=>{for(let l=0;l<r.length;l++){let u=r[l].group;l<s?u.scale.copy(c.scale):u.visible=!1}},o.dispose=()=>{for(let{present:s}of r)s.dispose()},o}};var B3={vertexShader:`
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
      ${ie}
    }`};function zr(t,e,n,a){let[i,r,o,s]=bs[n],c=e+i*12;for(let l=0;l<3;l++){let u=c+4*l;a.setComponent(l,t[u]*r+t[u+1]*o+t[u+2]*s+t[u+3])}return a}function w1(t,e){let n=e,a=new ft;a.name="Morrow | signet",a.visible=!1,t.add(a);let i={time:{value:0},gather:{value:0},loose:{value:0}},r=new de({...B3,uniforms:i}),o=new ll({color:12684631,roughness:.31,metalness:.57,emissive:4005384}),s=new ll({color:1252400,roughness:.26,metalness:.4});function c(k,z,P=0){let b=new pe(k,z);return b.position.z=P,a.add(b),b}let l=c(new xs(.012,.0038,12,36),s);l.rotation.x=Math.PI/2,l.scale.z=1.64;for(let k of[-1,1]){let z=c(new xs(.013,.0013,9,36),o);z.rotation.x=Math.PI/2,z.position.y=k*.005}let u=c(new fr(.0168,.011,.014,8),o,.018);u.rotation.x=Math.PI/2,c(new xs(.014,7e-4,8,48),s,.025);let f=c(new Fd(1,48,24),r,.024);f.scale.set(.0137,.0137,.005);let d=new le,p=new le,h=new le,m=new le,v=new le,x=new le,g=new Je,y=new Je;function w(k){if(a.visible=!!k&&!k.opening&&!k.done,!a.visible)return;let{tier:z,time:P}=k,b=z==="hard";i.time.value=b?P:0,i.gather.value=b?W(P,16,20):1;let T=i.loose.value=b?0:W(P,12.25,13.94)*(1-W(P,16.58,17.62));n.getMatrixAt(0,g);let C=n.userData.poseMap?.image.data;C?(zr(C,0,"ring_01_l",h),zr(C,0,"ring_02_l",m).sub(h).normalize(),zr(C,0,"pinky_01_l",x),zr(C,0,"middle_01_l",v).sub(x),p.crossVectors(v,m).normalize()):(h.set(.21,.884,.335),m.set(-.32,-.94,-.13).normalize(),p.set(.46,-.28,.84).normalize()),a.position.copy(h).addScaledVector(m,.014+.011*T).applyMatrix4(g),m.negate().transformDirection(g),p.transformDirection(g),v.crossVectors(m,p).normalize(),a.quaternion.setFromRotationMatrix(y.makeBasis(v,m,p)),d.copy(a.position).addScaledVector(p,f.position.z+f.scale.z),k.ring=d,k.ringNormal=p}function M(){a.removeFromParent();for(let k of a.children)k.geometry.dispose();for(let k of[s,o,r])k.dispose()}return{ring:d,ringNormal:p,update:w,rebind(k){n=k},dispose:M}}async function ru(t,e){let{hero:n}=t,a=e.filter(r=>!n.clips[Ft.weapons.get(r).idle]);if(!a.length)return;let{hero:i}=await Nd("cast/idles");if(i.stride!==n.stride)throw new Error("Mismatched party stances");await Promise.all(a.map(async r=>{let o=Ft.weapons.get(r).idle;Mp(i,o,await lo("cast/stances/"+r+".poses")),n.clips[o]??=i.clips[o]}))}function y1(t,e,{lift:n,tap:a,glance:i},r){let o=t.userData.poseMap?.image;if(!o||!n&&!a&&!i)return;let s=o.data,c=e*o.width*4,l=new le;function u(d,p,h,m=1,v=2){zr(s,c,d,l);let x=Math.cos(h),g=Math.sin(h);for(let y of p){let w=c+12*bs[y][0],M=w+4*m,k=w+4*v;for(let z=0;z<4;z++){let P=z===3?l.getComponent(m):0,b=z===3?l.getComponent(v):0,T=s[M+z]-P,C=s[k+z]-b;s[M+z]=T*x-C*g+P,s[k+z]=T*g+C*x+b}}}if(i){let d=Math.PI/30*i,p=-.04*Math.abs(i),h=["neck_01","neck_02","head"];u("neck_01",h,p*.35),u("head",["head"],p*.65),u("neck_01",h,d*.35,2,0),u("head",["head"],d*.65,2,0)}n&&(u("neck_01",["neck_01","neck_02","head"],.18*n),u("head",["head"],.38*n)),a&&u("calf_l",["calf_l","foot_l","ball_l"],.36*a);let f=a?{...r,impactPose:{weight:1}}:r;t.userData.syncSkin?.(e,f)}function k1(t,e,n,a,i){let r=e,o=w1(t,r),s=Array.from({length:8},(C,S)=>Gn(113+S,"hero",0,0,0)),c=new Je,l=new Je().makeScale(-1,-1,1),u,f,d,p,h,m,v,x;function g(C,S){let{opening:_,time:L,move:A}=C,R=S[0],F=A?.frames;for(let D=0;D<8;D++){let I=Zl(C,D);if(I.opacity<=.001)continue;let G=s[D],H=D%2?1:-1;G.witnessIndex=D;let{x:Z,y:N,z:B,opacity:Y}=I,J=I.yaw+(C.reduced?0:(1-I.turn)*H*1.25);Object.assign(G,{x:Z,y:N,z:B,yaw:J,displayYaw:J,opacity:Y,previewTarget:!0});let E=!_&&F?.length,O=A?.hits?.[0]?.frame??Math.floor((F?.length??0)*.62),U=L-(8.25+.27*(D>>1)),q=U+O/60,Q=Math.round(q*60),he=E?F[Math.max(0,Math.min(Q,F.length-1))]:null,ne=he&&n.hero.clips[he.clip],X=_&&i?.length?i[D%2]:null;G.weapon=X??(ne?he.weapon??A.weapon??R.weapon:R.weapon),G.secondary=X?null:ne?G.weapon===A.secondary?A.weapon:A.secondary:R.secondary,G.impactPose=G.gripPose=null,G.flash=0;let re=Ft.weapons.get(G.weapon).idle,we=L+.37*D;if(On(G,re,we,!0),ne){let Te=q-(F.length-1)/60,De=he.loop?0:Math.max(0,ne.seconds-he.time),fe=W(Te,Math.max(0,De-.27),De+.09),ue=W(q,-.21,0)*(1-fe);if(ue>0){let Pe=he.time+Math.min(De,Math.max(0,Te));if(On(G,he.clip,Pe,he.loop,(he.pitch??0)*ue),ue<1){let Me=n.hero.clips[re];G.impactPose={clip:Me,time:we%Me.seconds,weight:1-ue},ue<.5&&(G.gripPose=G.impactPose)}G.flash=Math.max(0,1-Math.abs(Q-O)/12)*.61;let Re=W(U,-.42,-.14)*(1-W(U,.26,.79)),$e=Number.isFinite(he.x)?Math.min(1.2,Math.hypot(he.x-F[0].x,he.z-F[0].z)):0,me=C.reduced?0:$e*(1-W(Te,0,Math.min(.92,De+.1)));G.yaw=G.displayYaw=J-.69*H*Re*ue,G.x+=Math.sin(J)*me,G.z+=Math.cos(J)*me}}S.push(G)}}function y(C,S){let _=S[0];m||(m=i?.length===3?i:["bow","sword-shield","spear","scythe","greatsword"].filter(G=>G!==_.weapon&&G!==_.secondary&&Ft.weapons.get(G)).slice(0,3),ru(n,m).catch(G=>console.warn("Missing invitation stance",G)));let{time:L,x:A,z:R,yaw:F}=C,D=Math.cos(F),I=Math.sin(F);m.forEach((G,H)=>{let Z=Ft.weapons.get(G).idle;if(!n.hero.clips[Z])return;let N=L-5.5-H*.65,B=W(N,0,1.6)*(1-W(L,15.6+.4*H,17.4+.4*H));if(!B)return;let Y=s[H],J=H%2?-1:1;Y.witnessIndex=H;let E=J*(H===2?3.8:1.86),O=H===2?.86:.16;Y.x=_.x+D*E+I*O,Y.z=_.z-I*E+D*O,Y.y=0,Y.yaw=Y.displayYaw=Math.atan2(A-Y.x,R-Y.z)+J*(C.reduced?0:.88*(1-W(N,1.25,2.94))),Object.assign(Y,{weapon:G,secondary:null,previewTarget:!0,opacity:B,flash:0,impactPose:null,gripPose:null}),On(Y,Z,N+(G==="bow"?5.46:G==="spear"?9.48:G==="scythe"?7.41:0),!0),S.push(Y)})}function w(C,S,_){let L=S[0],{opening:A,look:R,shadow:F,answer:D=0}=C,I;if(A&&C.tier==="nightmare"){let G=C.reduced?0:.64*(F??0);I=a({x:L.x,z:L.z-G,yaw:L.yaw,weapon:L.weapon},!1,_),I.time=L.time}else{if(!A&&!h){let{x:H,z:Z}=C.origin??L,N=C.boss?Math.atan2(C.boss.x-H,C.boss.z-Z):L.displayYaw??L.yaw;h={x:H,z:Z,yaw:N}}I=a({...A?L:h,weapon:L.weapon,clip:A?L.clip:Ft.weapons.get(L.weapon).idle,time:A?L.time:C.time,loop:!A||L.loop},!1,_),A&&(I.footwork=L.footwork,I.displayYaw=L.displayYaw)}I.secondary=L.secondary,u=S.length-1,f=I,n.beneath.value=u+2,d=A?R:W(D,.42,.92),p=W(D,0,.16)*(1-W(D,.16,.26)),S.push(I)}let M=new le,k;function z(C){let S=r.userData.poseMap?.image.data;S&&(r.getMatrixAt(0,c),Od(S,0,c,C.joint,C,0,M),r.setMatrixAt(0,c),k=n.echoGear[0]?.group,k?.position.copy(M))}function P(C,S,_){if(k?.position.set(0,0,0),k=null,x&&(x.scale.set(1,1,1),x.position.x=0),x=null,v=!1,u=-1,f=null,(!C||C.opening||!C.exit)&&(h=null),!C||C.done)return;C.tier==="hard"?(v=C.opening&&r.scale.y===-1,v&&(r.scale.y=1),g(C,S)):C.opening||y(C,S);let L=C.opening&&(C.release??0)<1;(C.exit||L&&(C.tier==="hard"||C.shadow>0))&&w(C,S,_)}function b(C){if(v){r.getMatrixAt(0,c);let S=2*c.elements[12];l.setPosition(S,0,0),r.setMatrixAt(0,c.premultiply(l)),x=n.echoGear[0]?.group,x&&(x.scale.set(-1,-1,1),x.position.x=S)}return C?.plant&&!C.done&&z(C.plant),C?.glance&&!C.done&&y1(r,0,{glance:C.glance},C.boss),u>=0&&y1(r,u,{lift:d,tap:p},f),o.update(C),f}function T(C){r=C,o.rebind?.(C)}return{prepare:P,finish:b,rebind:T,dispose:o.dispose,ring:o.ring,ringNormal:o.ringNormal}}var E3=[[-5.9,1.5,-2,1.25],[5.1,.18,1.75,-1.94],[2.9,3,-5.1,-.61]];function M1(t,e,n,a,i,r){let o=e,s=[],c=[],l,u,f,d,p,h;function m(y,w){let{recordTime:M}=y,k=t.userData.poseMap,z=Math.floor(M*60+1e-6);if(!k||z<=f)return;f=z;let{clip:P,time:b,loop:T,displayYaw:C,yaw:S,y:_,dashing:L,pitch:A,fallTime:R}=w,F=n.heroGear.children[0]?.children,D={at:M,clip:P,time:b,loop:T,yaw:C??S,actor:{y:_??0,dashing:!!L,pitch:A??0,fallTime:R??0},pose:k.image.data.slice(),plant:t.geometry.attributes.bootPlant?.getX(0)??zs(w),anchors:F?.map(I=>I.visible?I.matrix.clone():null)};s.push(D),!d&&y.d>=6&&w.stepped&&(d=D),!p&&y.air?.time>=.42&&(p=D),!h&&y.player.dashing&&b>=.18&&(h=D)}function v(y){let w=0,M=s.length-1;for(;w<M;){let k=w+M+1>>1;s[k].at<=y+1e-6?w=k:M=k-1}return s[w]}function x(y,w,M){let{beat:k,t:z,player:P,traversal:b,bait:T}=y;(P!==l||y.recordingId!==u||k==="return"&&s.length)&&(l=P,u=y.recordingId,f=-1,d=p=h=null,s.length=0),c.length=0;let C=(S,_)=>{let L=M({...S,weapon:P.weapon,wardrobePose:_?.actor??S.wardrobePose});L.secondary=w[0].secondary,_&&(c[w.length-2]={frame:_,actor:L})};if(k==="arrival"||k==="rise"&&z<.72){let S=k==="rise"?z:0;a.value=.88,r.value=W(S,.19,.68),M({x:0,y:0,z:0,yaw:0,clip:"idle_combat",time:y.clock,loop:!0,opacity:1-W(S,.61,.72)})}else if(k==="replay"&&y.echo&&y.echoTime<y.recordTime+.4){o.scale.y=-1,i.value=.77;let S=y.echo,_=v(y.echoTime);C({x:S.x,y:S.y-4.8,wardrobePose:S,z:194-S.d,yaw:_?.yaw??S.yaw,opacity:1-W(y.echoTime-y.recordTime,0,.4),clip:_?.clip??S.clip,time:_?.time??S.time,loop:_?.loop??S.loop},_)}else if(k==="seal"&&T){i.value=1;let S=T.age-1.65,_=1-W(S,-.85,0),L=p??v((s.at(-1)?.at??0)*.53),A=b.plunge===b.jump?b.hold:null,R=S<-.85&&L?L:null;C({x:T.x,z:194-T.d,y:4.7*_,yaw:R?.yaw??Math.PI,opacity:W(S,-1.65,-1.43)*(1-W(S,.12,.49)),clip:R?.clip??(S<0?b.plunge:b.land),time:R?.time??(S<0?Math.min(S+.85,A??1/0):S+b.landTime),loop:R?.loop??(S<0&&A==null)},R)}else if(k==="suspend"){a.value=.68;let S=W(z,3.76,4.74),_=z-Hn+.384;M({x:Math.min(0,-4+Math.max(0,z-1.52)*1.7475),y:0,z:-.8,yaw:Math.PI*.5+(3.25-Math.PI*.5)*S,opacity:W(z,0,.62)*(1-W(z,5.84,6.48)),clip:_>=0?gd[0]:null,time:_,loop:!1,smoothEcho:!0});let L=[d,h,p];for(let[A,[R,F,D,I]]of E3.entries()){let G=L[A]??v((s.at(-1)?.at??0)*(.19+A*.31)),H=G?.clip??[b.launch,b.dash,b.jump][A];C({x:R,y:F,z:D,yaw:I,clip:H,time:G?.time??.22,loop:G?.loop,opacity:.65*W(z,0,.7)*(1-W(z,Hn,6.15))},G)}}else if(k==="return"||k==="land"){a.value=.92-.4*W(y.landed,0,1.9);let S=k==="land"?0:y.drop-135;n.echoFloor.value=Ee+S,M({x:0,y:S,z:0,yaw:0,clip:"idle_combat",time:y.clock,loop:!0})}}function g(y,w){y.beat==="record"&&m(y,w),c.forEach((M,k)=>{let{frame:z,actor:P}=M,b=o.userData.poseMap;if(!b)return;b.image.data.set(z.pose,k*z.pose.length);let T={y:Math.abs(P.y)>.002?P.y:z.actor.y,dashing:P.dashing||z.actor.dashing,pitch:P.pitch||z.actor.pitch,fallTime:P.fallTime||z.actor.fallTime};o.userData.syncSkin?.(k,T),o.geometry.attributes.bootPlant.setX(k,z.plant);let C=n.echoGear[k]?.group.children[0]?.children;z.anchors?.forEach((S,_)=>{let L=C?.[_];L&&(L.visible=!!S,S&&L.matrix.copy(S),L.matrixWorldNeedsUpdate=!0)})})}return{play:x,finish:g,rebind(y){o=y}}}function W3(t){return K.smoothstep(t,1.105,1.93)}function b1(t,e){let n=W3(e),a=Math.PI*n,i=Math.cos(a),r=Math.sin(a);t.uRoll.value.set(i,-r,0,r,i,0,0,0,1),t.uInversion.value=n;let o=K.smoothstep(e,.06,.94);t.uSource.value.set(-1.75*o+n*8.35,4.4+n*4.4,-17-12*n).applyMatrix3(t.uRoll.value)}var G3=30,z1=.64*4.7;function O3(t){let e=t?.children[0];if(!e||!t.visible)return;e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),a=[];return e.traverseVisible(i=>{i.isMesh&&a.push({geometry:i.geometry,matrix:n.clone().multiply(i.matrixWorld)})}),a}function q3(t){let e,n=0,a=[];function i(o,s,c,l,u,f){if(e!==o&&(a.length=0,e=o,n=0),n>z1||!c||!l||s<=0||(n+=s,n*G3<a.length))return;let d=(p,h)=>{let{data:m,width:v}=p.userData.poseMap.image,x=new Je;return p.getMatrixAt(0,x),p.scale.z<0&&(x.elements[14]*=-1,x.elements[0]*=-1,x.elements[10]*=-1),{pose:m.slice(0,v*4),transform:x,actor:h?{y:h.y??0,pitch:h.pitch??0,dashing:!!h.dashing,fallTime:h.fallTime??0,impactPose:h.impactPose?.weight?{weight:1}:null,motionState:h.motionState?.aerial?{aerial:!0}:null}:{y:x.elements[13]},plant:p.geometry.attributes.bootPlant?p.geometry.attributes.bootPlant.array.slice(0,2):new Float32Array([h?zs(h):0,Ee]),dock:p.geometry.attributes.pulse.getW(0),shade:p.geometry.attributes.pulse.getZ(0),gear:O3(p===c?t?.heroGear:t?.echoGear[0]?.group)}};a.push({time:n,pair:[d(c,u),d(l,f)]})}function r(o){if(!a.length)return null;let s=a.findIndex(c=>c.time>=o);return a[s<0?a.length-1:s].pair}return{record:i,read:r}}var U3=`
  varying vec2 vLocal;
  void main() {
    vLocal=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,0.,position.y,1.);
  }`,$3=`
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
    ${ie}
  }`;function S1(t,e,n,a,i){let r=n,o=q3(a),s=new ft;s.name="Morrow | Replay equipment";let c=new ms({color:11131373,transparent:!0,depthWrite:!1}),l={value:0},u={value:0},f=new pe(new gs(12.55,128),i?.(l,u)??new de({vertexShader:U3,fragmentShader:$3,uniforms:{uAge:l,uAlpha:u},side:ze,transparent:!0,depthWrite:!1}));f.name="Morrow | Opening replay",f.material.forceSinglePass=!0,f.visible=!1,f.renderOrder=-1,f.add(s),t.add(f);let d,p=!!i,h=new le,m=new Je,v=new le(1,1,1);function x(y,w,M,k,z,P,b){if(f.visible=p,p&&(f.frustumCulled=!1,f.position.y=-1e3,p=!1),!k||!e.userData.poseMap||!r.userData.poseMap)return;if(M===0&&z&&o.record(y,w,e,r,P,b),M<=1.14||M>=1.81||r.count!==1){d=void 0;return}d==null&&(k.getWorldDirection(h),d=Math.atan2(-h.x,-h.z));let T=(M-1.14)/.67,C=W(T,.72,1);l.value=T,u.value=W(T,0,.18)*(1-W(T,.87,1));let S=(43-27*W(T,0,.91))*(1-C),_=(16-8*W(T,0,.89))*(1-C);f.rotation.set(Math.PI-(.41+.1*Math.sin(Math.PI*T))*(1-C),d,0,"YXZ"),f.position.set(-Math.sin(d)*S,_,-Math.cos(d)*S),f.updateMatrix(),f.visible=!0;let L=o.read(T*z1);if(s.visible=!!L&&T<=.94,!s.visible)return;let A=r.userData.poseMap,{pulse:R,bootPlant:F}=r.geometry.attributes,D=r.scale.z;c.opacity=u.value;let I=0;for(let G of L){let H=r.count++;m.multiplyMatrices(f.matrix,G.transform),m.elements[14]*=D,m.elements[2]*=D,m.elements[6]*=D,m.elements[10]*=D,m.scale(v.set(1.26,1.26,D*1.26)),r.setMatrixAt(H,m),A.image.data.set(G.pose,H*G.pose.length),r.userData.syncSkin?.(H,G.actor),F.setXY(H,...G.plant);let Z=G.shade>1.5||G.shade<-2;R.setXYZW(H,H===1?.56:.03,u.value,Z?-3:-2,G.dock);for(let N of G.gear??[]){let B=s.children[I++];B||(B=new pe(N.geometry,c),B.matrixAutoUpdate=!1,s.add(B)),B.geometry=N.geometry,B.visible=!0,B.matrix.copy(G.transform).scale(v.setScalar(1.26)).multiply(N.matrix),B.matrixWorldNeedsUpdate=!0}}for(;I<s.children.length;I++)s.children[I].visible=!1}function g(){c.dispose(),f.removeFromParent(),f.material.dispose(),f.geometry.dispose()}return{update:x,rebind(y){r=y},dispose:g}}var H3=`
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
`;function Ns(t,e,n){let a=t.customProgramCacheKey(),i=t.onBeforeCompile;t.customProgramCacheKey=()=>a+".exchange",t.onBeforeCompile=(r,o)=>{i.call(t,r,o),r.uniforms.uGrip=e.uGrip,r.uniforms.uGripL=e.uGripL,r.uniforms.uDual=e.uDual,r.uniforms.uExchange=e.uExchange;let s=`varying vec4 vExchange;
`,c=n?"vec4((modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz, gl_InstanceID == 0 && (heldSection || section > 8.5) ? 1. : 0.)":"modelMatrix*vec4(transformed,1.)";r.vertexShader=s+r.vertexShader.replace("#include <project_vertex>","vExchange = "+c+`;
#include <project_vertex>`),r.fragmentShader=s+`uniform vec3 uExchange, uGrip, uGripL;
uniform float uDual;
`+r.fragmentShader.replace("#include <opaque_fragment>",H3)}}var Tn=76,ou=74,V3=`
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
    if (gl_InstanceID >= ${Tn}) {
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
`,N3=`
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
    ${ie}
  }
`;function Y3(t){let e=new He;e.setAttribute("position",new ce([-.38,0,0,0,1,0,.17,-.8,.13,.17,-.8,.13,0,1,0,.38,-.19,.4],3));let n=Tn+ou,a=new Ge(new Float32Array(n*4),4),i=Oe(2835);for(let o=0;o<n;o++){let s=o<Tn?o/Tn:(o-Tn)/ou;a.setXYZW(o,s,i(),i(),i())}e.setAttribute("seed",a),e.setAttribute("destination",new Ge(new Float32Array(n*3),3).setUsage(et));let r=new pe(e,new de({uniforms:t,vertexShader:V3,fragmentShader:N3,side:ze,transparent:!0,depthWrite:!1,blending:Rt}));return r.material.forceSinglePass=!0,r.name="Morrow | Weapon exchange",r.visible=r.frustumCulled=!1,r.renderOrder=4,r}function P1(t,e,n){let a={uHilt:{value:new le},uTip:{value:new le},uGrip:{value:new le},uGripL:{value:new le},uDual:{value:0},uPane:{value:new le},uTime:{value:0},uExchange:{value:new le}};Ns(e.material,a,!0);let i=Y3(a);t.add(i);let r=i.geometry.attributes.destination,o=new WeakSet,s=[],c=new le,l={clip:null,time:0,planted:!0,weight:0},u=Ha[0],f={full:!1},d,p=!1,h,m,v;function x(P){!P.isMesh||!P.material||o.has(P.material)||(Ns(P.material,a,!1),o.add(P.material))}n.setEchoCoat?.(P=>P.traverse(x));function g(){h=m=v=null,p=!1,i.visible=!1,a.uExchange.value.y=0,a.uDual.value=0}function y(P){let{boss:b,foe:T}=P,C=T.mind.blades?.theft,S=C?.broken?null:C??T.mind.cast;if(m!==P&&g(),m=P,d=0,p=!1,!C&&T.mind.stage!=="cast"||!S?.move.frames||T.mind.fragment)return;let _=S.move.weapon!==Ve.id;if(S.index>S.delay){_&&(h=T.clock);return}if(d=S.index/S.delay,p=_,l.planted=d<.46||!!b.footwork,d<.46){let L=n.hero.clips;l.clip=C?L.parry_l:L[u.clip]??L.parry_l;let A=C?.22:l.clip===L.parry_l?0:u.end;l.time=Math.min(A,S.index*P.combat.tick),l.weight=W(d,0,.21)*(1-W(d,.34,.46))}else{let L=S.move.frames[0],A=S.move.air&&Ft.weapons.get(S.move.weapon).idle;l.clip=n.hero.clips[A||L.clip],l.time=A?0:L.time,l.weight=W(d,.46,.67),b.weapon=S.move.weapon,b.secondary=S.move.secondary,b.gripPose=l,b.footwork?.full&&(f.tracks=b.footwork.tracks,f.weight=b.footwork.weight,b.footwork=f)}b.impactPose=l}function w(P){P.isMesh&&(o.has(P.material)||(Ns(P.material,a,!1),P.material.needsUpdate=!0,o.add(P.material)),s.push(P))}function M(P,b){let{boss:T,foe:C}=P;i.visible=!1;let S=a.uExchange.value;S.y=0,a.uDual.value=0;let _=C.mind.transit;if(_){h=null;let O=_.stage==="run"?W((1-_.progress)*_.run,0,.22):_.stage==="land"?W(_.progress,.4,.95):0;a.uGrip.value.copy(T.base),S.set(2.12*O-.13,(1-O)*(b?.25:1),+(_.stage==="land"));return}if(!d||!p){if(C.mind.stage==="hunt"&&h!=null&&C.clock>C.mind.since&&C.clock>=C.mind.followThrough){let O=(C.clock-Math.max(h,C.mind.followThrough))/.26;a.uGrip.value.copy(T.base),S.set(.16+2*W(O,0,1),(b?.24:.92)*(1-W(O,.47,1)),0),O>=1&&(h=null)}else C.mind.stage!=="cast"&&C.mind.stage!=="hunt"&&(h=null);return}let L=d,A=L>=.46,R=A?W(L,.52,.92):1-W(L,.14,.43),F=W(L,.04,.22)*(1-W(L,.79,.96));S.set(2.12*R-.13,F*(b?.25:1),Number(A));let{uGrip:D,uGripL:I,uDual:G,uHilt:H,uTip:Z}=a;D.value.copy(T.base),A&&pl(T.weapon).twinHands&&T.leftHand&&(I.value.copy(T.leftHand),G.value=1);let N=C.mind.blades?.theft??C.mind.cast;(L<.35||v!==N)&&(v=N,H.value.copy(T.base),Z.value.copy(T.tip)),s.length=0;let B=n.echoGear[0]?.group.children[0],Y=B?.name.startsWith("preview-");if(A&&B&&(B.updateWorldMatrix(!0,!0),B.traverseVisible(w),Y&&B.children.length&&(D.value.setFromMatrixPosition(B.children[0].matrixWorld),B.children.length>1&&B.children[1].visible&&(I.value.setFromMatrixPosition(B.children[1].matrixWorld),G.value=1))),b||L<=.03||L>=.93)return;let J=N.pane,E=N.site??(J>=0&&C.mind.phase<2&&Xe(J));E&&a.uPane.value.set(E.x,2.88,E.z),i.geometry.instanceCount=E?Tn+ou:Tn,i.visible=!0,a.uTime.value=L;for(let O=0;O<Tn;O++){if(s.length&&(Y||O%4===0)){let U=s[O%s.length],q=U.geometry.attributes.position;c.fromBufferAttribute(q,Math.floor(O*.618034%1*q.count)).applyMatrix4(U.matrixWorld)}else A&&O%2&&pl(T.weapon).twinHands?c.lerpVectors(T.leftHand,T.leftTip,O/Tn):c.lerpVectors(T.base,T.tip,O/Tn);r.setXYZ(O,c.x,c.y,c.z)}r.needsUpdate=!0}function k(P){Ns(P.material,a,!0)}function z(){n.setEchoCoat?.(null),i.removeFromParent(),i.geometry.dispose(),i.material.dispose()}return{prepare:y,finishCast:M,reset:g,rebind:k,dispose:z}}var X3=`
  if (vLikeness > .5 || surface.z < -1.5) {
    if (surface.y <= 0. || vAboveGlass < echoFloor-.0001) discard;
    diffuseColor.a = surface.y;
    if (vLikeness > .5) {
      outgoingLight = shellLight;
      ${Hd("surface.x")}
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
`;function T1(t,e){t.scale.z=-1,t.castShadow=!0;let{material:n}=t;n.blending=_i,n.depthWrite=!0;let a=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+".silver",n.onBeforeCompile=(o,s)=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`vec3 shellLight = outgoingLight;
#include <opaque_fragment>`),a.call(n,o,s),t.userData.poseMap=o.uniforms.poseMap.value,Object.assign(o.uniforms,e);let c=`varying float vAboveGlass, vMemoryBody, vLikeness, vMorrowBlade, vWrap;
`;o.vertexShader=c+`uniform float armored, dressedShadow, splitActive, beneath, perfectActive, likeness, lureRow;
`+o.vertexShader.replace("#include <project_vertex>",`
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
    `),o.fragmentShader=c+`uniform float emergence, crossingGlass, memoryLight, counterLight, echoFloor;
`+o.fragmentShader.replace("#include <opaque_fragment>",X3)};let r=t.customDepthMaterial;if(r){let o=r.onBeforeCompile,s=r.customProgramCacheKey();r.customProgramCacheKey=()=>s+".silverDepth",r.onBeforeCompile=(c,l)=>{o.call(r,c,l),c.uniforms.beneath=e.beneath,c.uniforms.lureRow=e.lureRow,c.uniforms.echoFloor=e.echoFloor,c.vertexShader=`varying float vShadowY;
uniform float beneath, lureRow;
`+c.vertexShader.replace("#include <project_vertex>",`
          vShadowY = (modelMatrix * instanceMatrix * vec4(transformed,1.)).y;
          bool shadowLure = float(gl_InstanceID) == lureRow;
          bool shadowHidden = beneath > .5 && (beneath < 1.5 || int(beneath) == gl_InstanceID + 2);
          #include <project_vertex>
          if (shadowLure || shadowHidden) gl_Position = vec4(2.,2.,2.,1.);
        `),c.fragmentShader=`varying float vShadowY;
uniform float echoFloor;
`+c.fragmentShader.replace("#include <alphatest_fragment>",`if (vShadowY < echoFloor - .0001) discard;
#include <alphatest_fragment>`)}}}function Sr(t,e=Ve.id,n=null){let a,i={},r={};return(o,s,c,l=!1,u=null)=>{let f=Ft.weapons.get(o.weapon??e),{motion:d,idle:p}=f,h=o.fallTime>0,m=a?.weapon!==f.id||!o.clip&&!h&&a.clip===d.fall.clip;return m&&(a=Gn(t,"hero",0,0,0),a.weapon=f.id,a.secondary=n,a.clip=p),a.previewTarget=s,a.wardrobePose=o.wardrobePose,a.smoothEcho=!!o.smoothEcho,a.x=o.x,a.y=o.y??0,a.z=s?-o.z:o.z,a.yaw=s?Math.PI-o.yaw:o.yaw,a.opacity=o.opacity??1,a.stepped=!1,a.impactPose=u,a.gripPose=u?.weight>.4?u:null,o.clip&&!u?(a.displayYaw=a.yaw,a.footwork=null,On(a,o.clip,o.time,o.loop),i.x=1/0,a):(i.x===1/0&&On(a,p,0,!0),h?(a.footwork=null,On(a,d.fall.clip,Math.min(o.fallTime,d.fall.hold??1/0),!d.fall.hold),a):(a.time+=c,m||l||Math.hypot(a.x-i.x,a.z-i.z)>.5+9*c?(a.displayYaw=a.yaw,a.footwork=null,Li(a,r,d,a,c||1/60)):c>0&&(Li(a,r,d,i,c),a.stepped=r.stepped),i.x=a.x,i.z=a.z,i.yaw=a.yaw,a))}}function A1(t,e,n=!1){if(!t)return;let a=new Set;t.traverse(i=>{if(!i.isMesh||!i.material)return;let r=Array.isArray(i.material)?i.material:[i.material];for(let o of r){if(!o||a.has(o))continue;a.add(o);let s=o.onBeforeCompile,c=o.customProgramCacheKey();o.customProgramCacheKey=()=>c+(n?".reflection":".runner"),o.onBeforeCompile=(l,u)=>{s.call(o,l,u),l.uniforms.beneath=e,l.vertexShader=`uniform float beneath;
`+l.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          if (${n?"cameraPosition.y > 0.":"beneath > .5 && cameraPosition.y < 0."}) gl_Position = vec4(2.,2.,2.,1.);
        `)}}})}async function _1(t,e,n=!1,{primary:a=Ve.id,secondary:i=null,library:r,body:o,renderer:s,replayMaterial:c,previewMaterial:l,showcase:u,outfit:f,wardrobe:d,dressReflection:p=!1}={}){let h=new ft;h.userData.groundOffset=Ee;let m=r??new br([a,i].filter(Boolean)),v={value:0},x={value:0},g={value:0},y={value:0},{beneath:w,echoFloor:M,lureRow:k}=m,z={value:0},P={value:0},b={value:0},T={value:0},C={armored:T,dressedShadow:{value:Number(p)},counterLight:b,emergence:v,crossingGlass:x,memoryLight:g,beneath:w,echoFloor:M,likeness:P,splitActive:y,perfectActive:z,lureRow:k},S,_,L,A,R,F,D,I,G,H,Z,N;try{let $=Promise.resolve().then(()=>f?.(T,{counterLight:b,crossingGlass:x,splitActive:y})),ge=Promise.resolve().then(()=>typeof o=="function"?o(s):o??null),[V,xe,ye,Ae]=await Promise.allSettled([$,xp(h,m,n?28:16,{body:ge,previewMaterial:l&&((ve,Ze,be)=>l(ve,Ze,be,C)),onRebuild(ve){ve&&(D=ve,l?(D.userData.poseMap=D.material.poseMap,D.scale.z=-1):T1(D,C),N&&(N.mesh=D),I?.rebind?.(D),G?.rebind?.(D),H?.rebind?.(D),Z?.rebind?.(D))}}),Promise.resolve().then(()=>d?.(m)),p?Promise.resolve().then(()=>o(s)):null]);if(A=ye.value,S=Ae.value,V.status==="fulfilled"&&(R=V.value),xe.status==="fulfilled"&&(F=xe.value),ye.status==="rejected")throw ye.reason;if(V.status==="rejected")throw V.reason;if(xe.status==="rejected")throw xe.reason;if(Ae.status==="rejected")throw Ae.reason;if((n||a!==Ve.id||i)&&await Promise.all([m.loadTechniques(),m.load()]),A?.guests.length&&await ru(m,A.guests),u&&await u.load(m),p){let ve=new ft;h.add(ve),_=F.bindReflection(S,ve,h.getObjectByName("hero-batch-hero")),ve.children[0].name="challenge-reflection",A1(ve,w,!0),_.rest()}}catch($){throw S?.dispose(),A?.dispose(),R?.dispose?.(),F?.dispose?.(),$}D=h.getObjectByName("echo-batch-hero"),l?(D.userData.poseMap=D.material.poseMap,D.scale.z=-1):T1(D,C);let B=h.getObjectByName("hero-batch-hero");if(B.castShadow=!0,l)B.userData.poseMap=B.material.poseMap;else{let $=B.material,ge=$.onBeforeCompile,V=$.customProgramCacheKey();$.customProgramCacheKey=()=>V+".runner",$.onBeforeCompile=(xe,ye)=>{ge.call($,xe,ye),B.userData.poseMap=xe.uniforms.poseMap.value,xe.uniforms.beneath=w,xe.vertexShader=`uniform float beneath;
`+xe.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        if (beneath > .5 && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
      `)},A1(h.getObjectByName("fighter-body"),w)}let Y=!!l;I=S1(t,B,D,m,c),G=n?P1(h,D,m):null,n&&m.prewarmEcho([a,i].filter(Boolean)),H=M1(B,D,m,v,g,x);let J=Sr(0,a,i),E=Sr(102,a,i),O=Sr(102),U=Sr(113);Z=k1(h,D,m,Sr(121,a,i),A?.guests);let q=[],Q=new Je,he=1,ne=0,X=null;t.add(h);function re($,ge){let V=Z.finish($);if(!_)return;if(!V)return _.rest();let{data:xe,width:ye}=F.echoSurface.poses.image,Ae=(w.value-2)*ye*4;L??=new Float32Array(ye*4),L.set(xe.subarray(Ae,Ae+ye*4)),_.pose(V,ge,L)}function we($,ge,V,xe=0,ye){if(G?.reset(),Z.prepare(null),re(null,V),P.value=0,k.value=-1,u){h.visible=!0,h.position.y=0,D.scale.set(1,1,1),q[0]=J($??{x:0,z:0,yaw:0,opacity:0},!1,V),q[1]=u.actor,F.update(q,V),R.update(F.echoSurface,!0);return}if(h.visible=!!$,!$)return I.update(null,0,0,null,!1);w.value=0,M.value=Ee;let Ae=J($,!1,V);q[0]=Ae;let ve=ne<1.49&&xe>=1.49||ne>1.29&&xe<=1.29,Ze=!!R&&!!ge&&xe>=1.49;D.scale.set(1,1,Ze?1:-1);let be=Ze?O(ge,!1,V,ve):E(ge??$,!!ge,V,ve);ne=xe;let _e=K.smoothstep(xe,1.1,1.29),nt=K.smoothstep(xe,1.49,1.86);b.value=0,g.value=K.smoothstep(xe,.24,.94),v.value=K.smoothstep(xe,1.29,1.86),x.value=Math.sin(Math.PI*(_e-nt)),be.y-=2.26*(_e-nt),ge&&be.opacity>0?q[1]=be:Y?(be.y=-1e3,q[1]=be):q.length=1,Y=!1,F.update(q,V),I.update($,V,xe,ye,!!ge,Ae,q[1]),R?.update(F.echoSurface,Ze),A?.update(F.echoSurface,q,T.value,w.value,-1),Te(Ae,$);let Ot=Ae.hips.y-Ae.y;$.fallTime||(he=Ot),h.position.y=he-Ot}function Te($,ge){if($.stepped&&e){let V=Math.round($.footwork.phase*2)%2===1,{x:xe,z:ye}=V?$.rightFoot:$.leftFoot;e(ge,{x:xe,z:ye})}}let De=Array.from({length:4},($,ge)=>Sr(102+ge)),fe={clip:null,planted:!0,time:0,weight:0};function ue($){let{player:ge,cut:V}=$;if(!ge.upper)return null;let xe=ge.upper==="guard";fe.clip=m.hero.clips[ge.clip],fe.time=ge.time;let ye=xe?1:1-W(ge.time,.28,.49),Ae=xe&&V?W(V.at-$.d,.35,1.04):1;return fe.weight=.83*W(ge.time,0,.085)*ye*Ae,fe}function Pe($,ge,V=$.opening){G?.reset(),P.value=0,k.value=-1,I.update(null,0,0,null,!1);let{player:xe,d:ye,drop:Ae,clock:ve,landed:Ze,traversal:be}=$;h.visible=!0,h.position.y=0,M.value=Ee,D.scale.set(1,1,1),v.value=x.value=g.value=y.value=w.value=0,q.length=1;let _e=$.cut&&!$.cut.resolved&&!$.cut.parry?W($.d,$.cut.at-6,$.cut.at-2):$.threat?1-W($.threat.remaining,.51,1.2):0;b.value=$.tier!=="hard"?0:$.action==="guard"?1:.28*_e,q[0]=J(xe,!1,ge,!1,ue($));function nt(Ie){let We=De[q.length-1](Ie,!1,ge);return We.previewTarget=!0,We.secondary=null,q.push(We),We}if($.tier==="nightmare")H.play($,q,nt);else if($.tier==="hard"){if($.rival){let Ie=$.rival;Ie.inverted&&(D.scale.y=-1),v.value=$.cut?.21:.91,g.value=+(!!$.threat||!!$.cut),nt(Ie)}}else if(ye>20&&ye<44&&$.stage==="run"){let Ie=W(ye,20,36);w.value=+(ye<36);let We=ye>=38;nt({...xe,x:xe.x-Ie*1.85,z:Math.max(146,xe.z-Ie*9),clip:We?be.land:null,time:be.landTime+Math.max(0,(ye-39)/4.45),y:We?1.84*(1-W(ye,38,40)):0,opacity:1-W(ye,40,44)})}else if($.stage==="run"&&ye>=49&&ye<ba){D.scale.y=-1;let Ie=$.cut&&ye>$.cut.at-3&&ye<$.cut.at+.8;g.value=+!!$.cut,nt({x:-4.35,y:-5.65,z:xe.z-12+Math.sin(.49*ve)*3,yaw:Ie?1.12:Math.PI,clip:Ie?"combo_attack_01_01":"walk_combat_loop_f_0",time:Ie?Math.max(0,(ye-$.cut.at+1.88)/4.45):ve,loop:!Ie,opacity:W(ye,49,54)*(1-W(ye,ba-8,ba))})}else if(Ae>3&&Ae<126)for(let Ie=0;Ie<4;Ie++){let We=ve*1.14+Ie*2.82,Wt=Ie%2?1:-1;nt({x:xe.x+Wt*(2.6+Ie*.62+Math.sin(We)),y:.34+1.5*(1+Math.cos(We)),z:xe.z-2.7+Math.sin(We)*2.6,yaw:xe.yaw+We,weapon:a,clip:Ie%2?be.jump:be.plunge,time:Math.min(ve+Ie*.19,be.hold??1/0),loop:!be.hold,opacity:W(Ae,3,19)*(1-W(Ae,100,126))*.72})}else Ze>=0&&(w.value=1,nt({...xe,clip:be.land,time:be.landTime+Math.min(.16,Ze),loop:!1}));Z.prepare(V,q,ge),F.update(q,ge),$.tier==="nightmare"&&H.finish($,q[0]),re(V,ge);let Ot=$.tier==="hard"?!!$.rival:$.tier==="nightmare"?$.beat==="arrival"||$.beat==="rise"&&$.t<.72||$.beat==="suspend"||$.beat==="return"||$.beat==="land":$.stage==="run"&&ye>=49&&ye<ba;R?.update(F.echoSurface,Ot),A?.update(F.echoSurface,q,T.value,w.value,-1,V),Te(q[0],xe)}let Re=Gn(112,"hero",0,0,0);Re.weapon=Ve.id,Re.previewTarget=!0,N={mesh:D,cast:null,strength:0};let $e={clip:m.hero.clips.hit_combat_f,planted:!0,weight:0,time:0},me={clip:m.hero.clips.combo_attack_air_03,planted:!0,weight:0,time:1.33};function Me($,ge){let{clock:V,mind:xe}=$.foe,{warning:ye,panes:Ae}=xe,ve=xe.blades?.theft,Ze=ve&&!ve.broken?ve:xe.cast;if(ge>=2||xe.stage==="turn"||xe.split||xe.future||$.result)return;let be=Ze?.pane,_e=V-xe.since,nt=(ye||ve)&&Ze?.move.frames&&Ze.move,Ot=!!nt;if(!Ot){_e=1.05;for(let Dt=0;Dt<Ae.length;Dt++){let qt=Ae[Dt];qt.broken||!qt.move||qt.age>=_e||(nt=qt.move,_e=qt.age,be=Dt)}}if(!nt||be===-1)return;let Ie=Math.round(_e/$.combat.tick),We=ve&&Ot?Math.min(Ie,nt.hits[0].frame-1):Ie,Wt=nt.frames[Math.max(0,Math.min(nt.frames.length-1,We))];Re.weapon=Wt.weapon??nt.weapon??Ve.id,Re.secondary=Re.weapon===nt.secondary?nt.weapon:nt.secondary,On(Re,Wt.clip,Wt.time,Wt.loop,Wt.pitch);let pt=ye?.kind==="predict"||Ot&&!!ve;return Re.flash=pt?.52:.16,Re.opacity=W(Ie,0,5)*.92*(Ot?1:1-W(_e,.77,1.05)),Ot&&ve&&(Re.opacity*=1-W(Ie,ve.delay-8,ve.delay+6)),N.strength=(pt?1:.54)*Re.opacity,N.cast=Ot?Ze:nt,N.pane=be,$.actors.push(Re),!0}function Le($,ge,V,xe,ye=!1,Ae){w.value=0,M.value=Ee,D.scale.y=1,h.visible=!0,h.position.y=0;let{boss:ve,foe:Ze}=$,be=Ze.mind,_e=$.result?null:be.decision;P.value=+(_e?.stage==="return"||_e?.stage==="challenge"||_e?.stage==="opening"),z.value=be.perfect?1:0;let nt=be.aerial||_e?0:K.smoothstep(V,1.1,1.29)-K.smoothstep(V,1.49,1.86);b.value=0,g.value=K.smoothstep(V,.24,.94),v.value=be.awake*(.52+.48*K.smoothstep(V,1.29,1.86));let Ot=0;if(be.split&&be.split.stage!=="vanish")for(let ht=2;ht<$.actors.length;ht++)$.copies.includes($.actors[ht])&&Ot++;y.value=Ot;let Ie=be.aerial?-ve.y/2.42:be.split||_e?-ve.y/2.26:nt;x.value=Math.sin(K.clamp(Ie,0,1)*Math.PI);let We=be.stage==="mirror";D.scale.z=We?-1:1;let{z:Wt,displayYaw:pt,footwork:Dt,y:qt,weapon:zt,secondary:oi,gripPose:si}=ve,ua=be.execution;ve.bare=!!ua&&ua.stage!=="windup"&&(ua.stage!=="recover"||ua.reversed&&ua.progress<.85),$.hero.bare=!!ua&&$.unit.held,$.hero.bare&&($.hero.displayYaw=$.hero.yaw,$.hero.footwork=$.hero.aimPoint=null),be.aerial&&be.aerial.frame<be.aerial.land+23&&($.hero.displayYaw=$.hero.yaw,$.hero.footwork=null),(be.perfect||be.aerial||be.split||be.transit||ua||be.blades)&&(ve.displayYaw=ve.yaw),(be.perfect||be.aerial||ua&&ua.stage!=="windup")&&(ve.footwork=null),be.transit&&be.transit.stage!=="run"&&(ve.footwork=null),We&&(ve.z=-Wt,ve.displayYaw=$.hero.displayYaw??$.hero.yaw,ve.footwork=$.hero.footwork),ve.y-=2.26*nt;let Nt=Ae?.tier==="hard"||Ae?.tier==="nightmare"?Ae:null;if(ve.impactPose=null,Nt)v.value=1,y.value=z.value=x.value=0;else if($.result==="胜利"){let ht=Ae?Ae.time:Ze.clock-be.since;if(me.weight=Ae?W(ht,.27,1.08)*(1-W(ht,1.92,3.18)):K.smoothstep(ht,0,.32)*(1-K.smoothstep(ht,1.05,1.5)),Ae&&!Ae.done){let{base:Ua}=Ae;ve.displayYaw+=.15*W(Ua,4.37,5.63)*(1-W(Ua,6.63,7.95))}me.weight>0&&(ve.impactPose=me)}else if(be.perfect){let{frame:ht,beats:Ua}=be.perfect,ci=Ua.at(-1),Ta=ci.trap?ci.show:be.perfect.end-18;me.weight=.82*W(ht,0,27)*(1-W(ht,Ta-15,Ta+10)),me.weight>0&&(ve.impactPose=me)}else if(Ze.recoil&&be.stage==="hunt"&&!be.landing&&!Ze.held&&!$.charging){let{age:ht,duration:Ua,strength:ci}=Ze.recoil,Ta=ht/Ua;$e.time=.045+ht,$e.weight=Math.min(.84,ci+.18)*K.smoothstep(Ta,0,.2)*(1-K.smoothstep(Ta,.32,1)),ve.impactPose=$e}let ka=!Nt&&!$.result&&V<2&&be.arena?.decoy;if(k.value=-1,ka&&ka.opacity>0){k.value=$.actors.length-1;let ht=U(ka,!1,ge);ht.y=0,ht.previewTarget=!0,ht.smoothEcho=ka===X&&ka.frame>1,X=ka,$.actors.push(ht)}else X=null;let vn=Me($,V),{impactPose:gn,previewTarget:In}=ve;if(P.value&&(ve.previewTarget=!1),G?.prepare($),Nt&&(q.length=0,q.push($.hero,ve)),Z.prepare(Nt,q,ge),F.update(Nt?q:$.actors,ge),We&&D.count>1){for(let ht=1;ht<D.count;ht++)D.getMatrixAt(ht,Q),Q.elements[2]*=-1,Q.elements[6]*=-1,Q.elements[10]*=-1,Q.elements[14]*=-1,D.setMatrixAt(ht,Q);D.instanceMatrix.needsUpdate=!0}re(Nt,ge),G?.finishCast($,ye);let Bn=0;for(;Bn<2&&$.copies.includes($.actors[2+Bn]);)Bn++;if(R?.update(F.echoSurface,!0,Bn),Object.assign(ve,{z:Wt,displayYaw:pt,footwork:Dt,y:qt,weapon:zt,secondary:oi,gripPose:si,impactPose:gn,previewTarget:In}),I.update($,ge,V,xe,be.stage==="hunt"||be.stage==="cast",$.hero,ve),N.body=A?.update(F.echoSurface,Nt?q:$.actors,T.value,w.value,k.value,Nt,vn),vn&&$.actors.pop(),k.value>=0&&$.actors.pop(),!vn)return;D.count--;let xn=m.echoGear[D.count];return xn&&(N.equipment=xn.group,N.equipment.visible=!1),N}function Ne(){h.removeFromParent(),I.dispose(),G?.dispose(),Z.dispose(),S?.dispose(),A?.dispose(),R?.dispose(),F.dispose()}return{update:we,journey:Pe,fight:Le,dispose:Ne,ring:Z.ring,ringNormal:Z.ringNormal}}function K3(t){let e=t.geometry,n=Jd(e);if(n<0)throw new Error("Missing echo props");e.setDrawRange(n,1/0)}function Z3(t,e){let n=Zd(t.root),a=new ft;a.name="Mirror fighter \xB7 "+t.weapon,a.matrixAutoUpdate=!1,a.add(n);let i=new Set,r=new Map,o={value:1},s={value:0},c={value:0},l={value:0};function u(d){if(r.has(d))return r.get(d);let p=d.clone();r.set(d,p);let h=d.customProgramCacheKey();return p.customProgramCacheKey=()=>h+".mirrorFighter",p.onBeforeCompile=(m,v)=>{d.onBeforeCompile(m,v),Object.assign(m.uniforms,{mirrorFade:o,floorOnly:s,mirrorLure:c,mirrorLight:l}),m.vertexShader=`uniform float floorOnly,mirrorLure;
`+m.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        if ((floorOnly>.5 && cameraPosition.y>0.) || (mirrorLure>.5 && cameraPosition.y<0.))
          gl_Position=vec4(2.,2.,2.,1.);
      `),m.fragmentShader=`uniform float mirrorFade,mirrorLight;
`+m.fragmentShader.replace("#include <alphatest_fragment>",Ud("mirrorFade")).replace("#include <opaque_fragment>",`
          float rim=pow(max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition)))),2.);
          outgoingLight+=mix(vec3(.12,.52,.85),vec3(1.,.4,.08),mirrorLight)*(.09+.82*rim);
          #include <opaque_fragment>
        `)},p}n.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.skeleton&&i.add(d.skeleton),d.material=Array.isArray(d.material)?d.material.map(u):u(d.material))});let f=Qd(n,e);return{group:a,rig:f,opacity:o,floorOnly:s,lure:c,light:l,dispose(){a.removeFromParent();for(let d of r.values())d.dispose();for(let d of i)d.dispose()}}}async function L1(t,e,n,a,i,r){let o=bp(a,n,r),s=[n,...o],c=await Promise.allSettled(s.map(p=>cp(p,e,t))),l=c.find(p=>p.status==="rejected");if(l){for(let p of c)p.value?.dispose();throw l.reason}let u=c.map(({value:p})=>({template:p,slots:[],used:0})),f;function d(p,h,m,v,x,g,y){let{batch:w,poses:M}=p;w!==f&&(K3(w),f=w);let{data:k,width:z}=M.image,P=w.geometry.attributes.pulse;for(let T of u)T.used=0;let b=null;for(let T=m;T<w.count;T++){if(v===T+2||P.getY(T)<=0)continue;let C=h[T+1],S=g?C?.witnessIndex:null,_=S!=null&&u.length>1?u.find(R=>R.template.weapon===C.weapon&&!g.opening)??u[1+S%2]:u[0],L=_.slots[_.used++]??=Z3(_.template,i.hero),{group:A}=L;A.parent!==w&&w.add(A),w.getMatrixAt(T,A.matrix),A.matrixWorldNeedsUpdate=!0,L.opacity.value=P.getY(T),L.floorOnly.value=+(v===1),L.lure.value=+(T===x),L.light.value=Math.min(1,P.getX(T)*3),L.rig.update(C?.wardrobePose??C??{y:0},k.subarray(T*z*4,(T+1)*z*4)),A.visible=!0,y&&T===w.count-1&&(b=A,A.visible=!1)}for(let T of u)for(let C=T.used;C<T.slots.length;C++)T.slots[C].group.visible=!1;return b}return{guests:o,update:d,dispose(){for(let p of u){for(let h of p.slots)h.dispose();p.template.dispose()}}}}var J3=`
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
`,R1=new Je,F1=new bd;function Q3(t,e,n,a){let i=t[e],r=t[e+1],o=t[e+2],s=t[e+3],c=t[e+4],l=t[e+5],u=t[e+6],f=t[e+7],d=t[e+8],p=t[e+9],h=t[e+10],m=t[e+11];if(!(Math.abs(i*i+r*r+o*o-1)+Math.abs(c*c+l*l+u*u-1)+Math.abs(i*c+r*l+o*u)+Math.abs(r*u-o*l-d)+Math.abs(o*c-i*u-p)+Math.abs(i*l-r*c-h)<.001)||!Number.isFinite(s+f+m))return!1;R1.set(i,r,o,0,c,l,u,0,d,p,h,0,0,0,0,1);let{x,y:g,z:y,w}=F1.setFromRotationMatrix(R1).normalize();return F1.toArray(n,a),n[a+4]=.5*(s*w+f*y-m*g),n[a+5]=.5*(f*w+m*x-s*y),n[a+6]=.5*(m*w+s*g-f*x),n[a+7]=-.5*(s*x+f*g+m*y),!0}function D1(t,e){let{geometry:n,material:a}=t,{paletteIndex:i,paletteWeight:r}=n.attributes;if(!e?.isDataTexture||!i||!r||a.isNodeMaterial)return;let o=e.image.width/3,s=Math.min(t.instanceMatrix.count,e.image.height),c=new Set;for(let g=0;g<i.count;g++)for(let y=0;y<4;y++)r.getComponent(g,y)>0&&c.add(i.getComponent(g,y));let l=Array.from(c),u=new Float32Array(o*8*s),f=new vs(u,o*2,s,yd,ds),d={value:0},p=a.onBeforeCompile,h=a.customProgramCacheKey();a.customProgramCacheKey=()=>h+".volume",a.onBeforeCompile=function(g,y){p.call(this,g,y);let w="mat3x4 jointRows=mannequinRows();";!g.vertexShader.includes(w)||!g.vertexShader.includes("void main()")||(g.uniforms.volumeMap={value:f},g.uniforms.volumeRows=d,g.vertexShader=g.vertexShader.replace("void main()",J3+`
void main()`).replace(w,"mat3x4 jointRows=armorRows();"))};let m=-1,v=0,x=t.onBeforeRender;t.onBeforeRender=function(...g){if(x.apply(this,g),!(m===e.version&&v===t.count)){m=e.version,v=t.count,d.value=0;for(let y=0;y<Math.min(v,s);y++){let w=!0;for(let M of l){let k=y*o+M;if(!Q3(e.image.data,k*12,u,k*8)){w=!1;break}}w&&(d.value|=1<<y)}f.needsUpdate=!0}},a.addEventListener("dispose",()=>f.dispose())}function I1(t,e,n,a,i=!1){let[r,o,s]=new Uint32Array(t,e,3),c=new le().fromArray(new Float32Array(t,e+12,3)),l=r*6,u=o*6;if(e+=24,i){let b=new Int16Array(t,e,u);for(let T=0;T<u;T++)n[l+T]+=b[T]/16384;e+=b.byteLength}let f=n.slice(l,l+u),d=new Int16Array(t,e,u*3),p=new Je,h=new le,m=new le,v=new le,x=new le,g=new le;c.x-=.17;let y=0,w=0,M=0,k=0,z=0,P=0;return{end:e+d.byteLength,first:l,size:u,move(b,T,C){let S=s*12;if(p.set(T[S],T[S+1],T[S+2],T[S+3],T[S+4],T[S+5],T[S+6],T[S+7],T[S+8],T[S+9],T[S+10],T[S+11],0,0,0,1).premultiply(b),h.copy(c).applyMatrix4(p),v.subVectors(h,m),m.copy(h),!(C>0&&C<=.15)||v.lengthSq()>2.25)y=w=M=k=0;else{x.setFromMatrixColumn(p,0).setY(0).normalize(),g.set(-x.z,0,x.x),v.multiplyScalar(1/C);let I=Math.max(-1,Math.min(1,-v.dot(g)*.24)),G=Math.min(1,Math.max(0,v.dot(x)*.13)+Math.max(0,-v.y*.12)+.16*Math.abs(I)),H=Math.ceil(C*120),Z=C/H;for(let N=0;N<H;N++)M+=((I-y)*a-1.12*M)*a*Z,k+=((G-w)*a-1.12*k)*a*Z,y+=M*Z,w+=k*Z}let _=Math.max(1,Math.abs(y)+Math.max(0,w)),L=Math.round(1e3*y/_)/1e3,A=Math.round(1e3*Math.max(0,w)/_)/1e3;if(L===z&&A===P)return!1;z=L,P=A;let R=Math.abs(L)/16384,F=A/16384,D=L<0?u:0;for(let I=0;I<u;I++)n[l+I]=f[I]+R*d[D+I]+F*d[2*u+I];return!0}}}function B1(t,e){let[n,a]=new Uint32Array(e,0,2),i=t.attributes.position.data;if(n!==844579917||a!==i.count)throw new Error("Morrow dynamics do not match the armor mesh");let r=new Float32Array(a*6);for(let u=0;u<a;u++)for(let f=0;f<6;f++)r[6*u+f]=i.array[i.stride*u+f];let o=new hs(r,6);t.setAttribute("position",new so(o,3,0)),t.setAttribute("normal",new so(o,3,3));let s=I1(e,8,r,14,!0),c=I1(e,s.end,r,19);if(c.first+c.size!==s.first||s.first+s.size!==r.length||c.end!==e.byteLength)throw new Error("Invalid dynamic armor ranges");let l;return(u,f)=>{if(!f){l=void 0;return}let d=u.clock.value;if(l===d)return;let p=l===void 0?0:d-l;l=d;let h=u.skinMap.image.data,m=s.move(f,h,p),v=c.move(f,h,p);!m&&!v||(o.clearUpdateRanges(),o.addUpdateRange(c.first,c.size+s.size),o.needsUpdate=!0)}}var Ys=3;async function E1(t,e,n){let a=new Id,[i,r,o,s]=await Promise.all([lo("morrow/armor.mesh"),lo("morrow/dynamics.bin"),al(a,hl+"morrow/albedo.jpg"),al(a,hl+"morrow/metallic-roughness.jpg")]),[c,l]=new Uint32Array(i,0,2),u=new hs(new Float32Array(i,8,c*16),16),f=new Qe;for(let[g,y,w]of[["position",3,0],["normal",3,3],["uv",2,6],["paletteIndex",4,8],["paletteWeight",4,12]])f.setAttribute(g,new so(u,y,w));f.setIndex(new qn(new Uint32Array(i,8+u.array.byteLength,l),1));let d=B1(f,r),p=new Ge(new Float32Array(4*Ys),4);f.setAttribute("extraWeight",p),f.setAttribute("extraIndex",p),f.setAttribute("section",new Ge(new Float32Array(Ys),1)),o.colorSpace=Md,o.anisotropy=s.anisotropy=4;let h={key:"morrow.armor",uniforms:e,header:`uniform float counterLight, crossingGlass, splitActive; varying float armorHeight, armorRow;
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
      totalEmissiveRadiance+=vec3(1.,.8,.52)*3.5*crossingGlass*exp(-abs(armorHeight)*34.);`},m;function v({batch:g,poses:y,skinMap:w,clock:M}){d(),m?.material.dispose(),m?.dispose(),m?.removeFromParent(),f.setAttribute("pulse",g.geometry.attributes.pulse);let k=n?n({poses:y,skinMap:w,clock:M,albedo:o,orm:s,uniforms:e}):Vd("hero",{albedo:o},y,M,h,!1,null,w);k.metalnessMap=k.roughnessMap=s,k.metalness=k.roughness=1,k.side=ze,m=new fi(f,k,Ys),n||D1(m,w),m.frustumCulled=!1,m.name="Morrow armor",g.add(m)}let x=new Je;return{update(g,y,w=0){if(m?.parent!==g.batch&&v(g),m.count=y?Math.min(Ys,g.batch.count,1+w):0,m.visible=m.count>0,t.value=m.count,!m.visible)d();else{for(let M=0;M<m.count;M++)g.batch.getMatrixAt(M,x),M===0&&d(g,x),m.setMatrixAt(M,x);m.instanceMatrix.needsUpdate=!0}},dispose(){m?.removeFromParent(),m?.material.dispose(),m?.dispose(),f.dispose(),o.dispose(),s.dispose()}}}var j3=`
  attribute vec4 pad;
  varying vec2 p;
  varying float state;
  void main() {
    p = position.xz;
    state = pad.w;
    vec2 at = pad.xy+p*pad.z;
    gl_Position = projectionMatrix*viewMatrix*vec4(at.x,${Ee+.014},at.y,1.);
  }`,e4=`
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
    ${ie}
  }`;function W1(t){let e=new He,n=new Ge(new Float32Array(8),4);e.setAttribute("position",new ce([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),e.setIndex([0,1,2,2,3,0]),e.setAttribute("pad",n.setUsage(et)),e.instanceCount=2;let a={value:1},i={value:0},r=new de({vertexShader:j3,fragmentShader:e4,uniforms:{fade:a,fracture:i},transparent:!0,depthWrite:!1}),o=new pe(e,r);o.name="Morrow landing glass",o.frustumCulled=o.visible=!1,o.renderOrder=12,t.add(o);function s(){o.visible=!1}function c(u,f){let d=u.foe.mind.aerial;if(!d||d.frame>=d.land+24)return s();o.visible=!0,a.value=1-K.smoothstep(d.frame,d.land,d.land+24),i.value=d.burned<0?0:f?1:K.clamp((d.frame-d.burnAt)/14,0,1);for(let p=0;p<2;p++){let{x:h,z:m,radius:v}=d.pads[p],x=d.frame>=d.land?d.landed===p&&!d.missed:Math.hypot(u.hero.x-h,u.hero.z-m)<=v;n.setXYZW(p,h,m,v,p===d.burned?-1:+x)}n.needsUpdate=!0}function l(){o.removeFromParent(),e.dispose(),r.dispose()}return{update:c,reset:s,dispose:l}}var t4=`
  varying vec2 p;
  void main() {
    p = position.xy;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Kn=`
  varying vec2 p;
  uniform float fade, armed, progress;
  float edge(float d, float w) {
    float aa = clamp(.66*fwidth(d),.001,.06);
    return 1.-smoothstep(max(.0,w-aa),w+aa,abs(d));
  }
  vec3 steel = vec3(.35,1.36,2.4);
  vec3 fire = vec3(2.7,.14,.044);
  vec3 gold = vec3(2.6,1.47,.36);
`,a4=Kn+`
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
    ${ie}
  }`,n4=Kn+`
  void main() {
    float r = length(p);
    float diamond = abs(p.x)+abs(p.y);
    float core = 1.-smoothstep(.31,.42,diamond);
    float ink = 1.-smoothstep(.45,.60,diamond);
    float wire = edge(diamond-.47,.054)+.72*edge(r-.73,.026);
    vec3 hue = mix(steel+vec3(.88),gold,armed);
    gl_FragColor = vec4(hue*(wire+armed*core),fade*min(1.,wire+ink));
    ${ie}
  }`,G1=Kn+`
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
    ${ie}
  }`,i4=Kn+`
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
    ${ie}
  }`,r4=Kn+`
  void main() {
    float r = length(p);
    float diamond = abs(p.x) + abs(p.y);
    float rim = edge(r - .88, .036) + .75 * edge(diamond - .58, .042);
    float glow = exp(-r * 3.6) * .28;
    vec3 tint = mix(steel, fire, armed);
    float a = fade * min(.52, rim * .65 + glow) * step(r, 1.);
    if (a <= .003) discard;
    gl_FragColor = vec4(tint * (rim + glow), a);
    ${ie}
  }`;function o4(t){let e=new He;e.setAttribute("position",new ce([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]),e.instanceCount=2;let n=new Float32Array(8),a=new Float32Array(2),i={value:0},r={value:0},o=new de({transparent:!0,depthWrite:!1,uniforms:{sites:{value:n},foot:{value:a},flow:i,guide:r},vertexShader:`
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
      }`,fragmentShader:Kn+`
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
        ${ie}
      }`}),s=new pe(e,o);s.name="Morrow landing signals",s.renderOrder=15,s.frustumCulled=!1,s.visible=!1,t.add(s);function c(u,f,d,p){if(s.visible=u.frame>=u.strike&&u.frame<u.land&&(!u.nightmare||u.burned>=0),!!s.visible){a[0]=f.x,a[1]=f.z,r.value=+(u.burned>=0&&d<0),i.value=p||!r.value?0:(u.frame-u.burnAt)/52;for(let h=0;h<2;h++){let m=u.pads[h],v=h*4;n[v]=m.x,n[v+1]=m.z,n[v+2]=m.radius,n[v+3]=h===u.burned?-1:+(h===d)}}}function l(){s.visible=!1}return{update:c,hide:l}}function s4(t){let e=new He;e.setAttribute("position",new ce([0,1,0,.14,0,0,0,0,.13,-.14,0,0,0,0,-.13,0,-.66,0],3)),e.setIndex([0,2,1,0,3,2,0,4,3,0,1,4,5,1,2,5,2,3,5,3,4,5,4,1]),e.instanceCount=78;let n={value:0},a={value:0},i={value:new le(1,0,0)},r=new de({uniforms:{age:n,armed:a,strikeDir:i},transparent:!0,depthWrite:!1,vertexShader:`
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
        ${ie}
      }`}),o=new pe(e,r);return o.frustumCulled=!1,o.visible=!1,t.add(o),(s,c,l,u,f,d)=>{if(o.visible=!f&&l>=0&&l<60,o.position.set(s.x,c,s.z),n.value=l/60,a.value=+u,d&&Number.isFinite(d.x)&&Number.isFinite(d.z)){let p=Math.hypot(d.x,d.z);p>.001&&i.value.set(d.x/p,0,d.z/p)}}}function c4(t){let e=new He;e.instanceCount=112,e.setAttribute("position",new ce([0,1,0,-.35,-.72,0,.28,-.32,0,.02,-.11,.15],3)),e.setIndex([0,1,3,1,2,3,2,0,3]);let n={value:0},a={value:0},i={value:0},r={value:0},o=new de({uniforms:{time:n,hit:a,mode:i,rupture:r},transparent:!0,depthWrite:!1,side:ze,vertexShader:`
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
        ${ie}
      }`});o.forceSinglePass=!0;let s=new pe(e,o);return s.frustumCulled=!1,t.add(s),c=>{s.visible=!!c&&c.frame>=c.launch,s.visible&&(s.position.set(c.origin.x,Ee,c.origin.z),n.value=(c.frame-c.launch)/60,i.value=c.gravity?0:c.nightmare?2:1,s.rotation.y=c.gravity?0:c.yaw,r.value=c.nightmare?K.smoothstep(c.frame,c.burnAt,c.burnAt+35)*(1-K.smoothstep(c.frame,c.land-48,c.land)):K.smoothstep(c.frame,c.strike-5,c.strike+16),a.value=(c.frame-(c.gravity?c.land:c.dive))/60)}}var l4=Kn+`
  void main() {
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spoke=abs(sin(13.*theta+sin(theta*5.)+sin(43.*r)*.19));
    float front=1.-pow(1.-progress,3.);
    float shock=exp(-48.*abs(front-r));
    float veins=(1.-smoothstep(.0,.08,spoke*r))*(1.-smoothstep(front,front+.04,r));
    float flash=exp(-r*8.-progress*9.);
    float power=shock+.6*veins+flash*2.;
    gl_FragColor=vec4(mix(gold,steel,armed)*power+2.*flash,fade*min(1.,power)*(1.-smoothstep(.74,1.,r)));
    ${ie}
  }`,u4=Kn+`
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
    ${ie}
  }`,f4=Kn+`
  void main(){
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spiral=theta*5.+log(r+.08)*12.-progress*18.;
    float stream=pow(.5+.5*sin(spiral+sin(theta*8.+r*27.)),5.);
    float ring=exp(-48.*abs(r-.39));
    float fireline=(.12+.88*stream)*exp(-5.*abs(r-.39));
    vec3 c=mix(vec3(.34,.06,.83),fire,stream)*fireline+vec3(3.,.56,.18)*ring;
    c*=smoothstep(.31,.39,r);
    gl_FragColor=vec4(c,fade*(1.-smoothstep(.45,1.,r))*min(1.,.68+ring+stream));
    ${ie}
  }`;function su(t){let e=W1(t),n=new ft;n.name="Morrow aerial duel",t.add(n);let a=s4(n),i=c4(n),r=o4(n);function o(b,T=n,C=null){let S=new de({vertexShader:t4,fragmentShader:b,transparent:!0,depthWrite:!1,side:ze,uniforms:{fade:{value:1},armed:{value:0},progress:{value:0},...C??{}}});S.forceSinglePass=!0;let _=new pe(new Aa(2,2),S);return _.renderOrder=17,T.add(_),_}let s=o(u4),c=o(f4);s.name="Morrow gravity cut",c.name="Morrow condemned glass",c.rotation.x=-Math.PI/2,c.renderOrder=13;let l=o(l4);l.rotation.x=-Math.PI/2,l.scale.setScalar(9);let u=o(a4),f=o(n4),d=o(G1),p=o(G1);u.name="Morrow aerial mark",f.name="Morrow aerial projection",u.material.uniforms.locked={value:0},u.rotation.x=f.rotation.x=-Math.PI/2;let h=new pe(new fr(.012,.028,1,6),new ms({color:11198463,transparent:!0,opacity:.64,depthWrite:!1}));h.renderOrder=16,n.add(h);let m=new ft;m.name="Morrow air pursuit",m.visible=!1,n.add(m);let v=o(i4,m,{mode:{value:0},reduced:{value:0}});v.name="Morrow air pursuit arc",v.renderOrder=17;let x=o(r4,m);x.name="Morrow air pursuit shadow",x.rotation.x=-Math.PI/2,x.renderOrder=1;function g(b,T,C,S=0){b.visible=T>0;let _=b.material.uniforms;_.fade.value=T,_.armed.value=+C,_.progress.value=S}function y(){u.visible=f.visible=d.visible=p.visible=h.visible=!1,a({x:0,z:0},0,-1,!1,!0),r.hide(),e.reset()}function w(){m.visible=!1,v.visible=!1,x.visible=!1}function M(){n.visible=!1,y(),w()}function k(b,T,C){let S=b.boss;if(!S||!Number.isFinite(S.x)||!Number.isFinite(S.z))return M();y(),n.visible=!0,m.visible=!0;let _=T.stage,L=_==="launch"?0:_==="airSlam"?2:1,A=L===2,R=b.foe?.mind?.warning,F=Number.isFinite(R?.yaw)?R.yaw:Number.isFinite(T.launchYaw)?T.launchYaw:Number.isFinite(S.yaw)?S.yaw:0,D=Math.max(0,Number.isFinite(S.y)?S.y:0),I=K.clamp(D/.45+(_==="airDash"||A?.55:0),0,1),G=v.material.uniforms;G.mode.value=L,G.reduced.value=C?1:0;let H=_==="evasiveLand"?I*.5:I*(C?.55:.92);g(v,H,A,(T.frame??0)/30),v.position.set(S.x+Math.sin(F)*.45,Math.max(.55,D+.78),S.z+Math.cos(F)*.45);let Z=L===0?-.22:A?-.38:-.26;v.rotation.set(Z,F,A?-.38:.18,"YXZ"),v.scale.set(A?2.15:2.55,A?.72:.56,1),g(x,K.smoothstep(D,.08,.55)*(C?.55:.85),A,0),x.position.set(S.x,Ee+.004,S.z),x.scale.setScalar(.72+.22*Math.min(2.5,D)*.4)}function z(b,T){let C=b?.foe?.mind,S=C?.aerial;if(l.visible=s.visible=c.visible=!1,i(T?null:S),!S||S.frame>Math.max(S.land+(S.gravity?57:24),S.dive+43)){let q=b?.result?null:C?.airPursuit?.active;return q?k(b,q,T):M()}w(),S.gravity||S.frame>=S.land+24?e.reset():e.update(b,T);let{frame:_,lock:L,draw:A,mark:R,strike:F,reversed:D,land:I}=S,G=b.hero,{smoothstep:H,clamp:Z}=K;n.visible=!0;let N=H(_,A-10,A)*(1-H(_,F,F+13)),B=S.gravity?!!S.escapedAt:_>=F?D:!!S.contact&&ae(G,R)<=R.radius;u.material.uniforms.locked.value=+(_>=L),g(u,N,B,T?+(_>=L):Z((_-L)/(F-L),0,1)),u.scale.setScalar(R.radius),u.position.set(R.x,G.y+.025,R.z);let Y=S.pads.findIndex((q,Q)=>S.burned!==Q&&ae(G,q)<=q.radius);if(S.gravity||_>=I?r.hide():r.update(S,G,Y,T),g(f,S.gravity?0:H(G.y,0,.38),Y>=0),f.scale.setScalar(.71),f.position.set(G.x,.038,G.z),h.visible=!S.gravity&&G.y>.16,!S.gravity&&!S.nightmare){let q=Z((_-F)/36,0,1);g(s,_>=F?(1-q)*(T?.32:1):0,D,q),s.position.set(R.x,S.impactY??G.y+1,R.z),s.rotation.y=S.yaw,s.scale.set(4.5+(T?0:5*H(q,0,.4)),3,1)}else if(S.burned>=0){let q=S.pads[S.burned],Q=Z((_-S.burnAt)/(I-S.burnAt),0,1);c.position.set(q.x,Ee+.019,q.z),c.scale.setScalar(T?3.6:2.1+2.12*H(Q,0,.26)),g(c,H(Q,0,.09)*(1-H(_,I,I+18)),!1,T?0:Q)}if(!S.gravity&&_>=S.dive){let q=Z((_-S.dive)/43,0,1);l.position.set(b.boss.x,Ee+.022,b.boss.z),g(l,(1-q)*(T?.24:1),D,T?.55:q)}if(S.gravity&&_>=I){let q=Z((_-I)/45,0,1);l.position.set(S.origin.x,Ee+.022,S.origin.z),g(l,(1-q)*(T?.24:1),!!S.escapedAt,T?.55:q)}h.position.set(G.x,.5*G.y,G.z),h.scale.y=G.y;let J=_-F,E=H(J,-9,0)*(1-H(J,2,24)),O=T?1:.28+.72*H(J,-9,5),U=S.impactY??G.y+1;for(let q of[d,p]){let Q=q===p;g(q,Q&&!D?0:E*(T?.45:1),Q),q.position.set(R.x,U,R.z),q.rotation.set(.28,-Math.atan2(S.right.z,S.right.x),Q?.58:-.45,"YXZ"),q.scale.set(3.32*O,.92*O,1)}_<F?a(S.origin,.1,_-S.launch,!0,T,S.right):_<I?a(R,U,J,D,T,S.right):a(S.gravity?S.origin:G,.18,_-I,!S.missed,T,S.right)}function P(){e.dispose(),n.removeFromParent(),n.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()})}return M(),{update:z,reset:M,dispose:P}}var cu=`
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
    }`,d4={vertexShader:`
    varying vec3 vPoint;
    ${Kt}
    void main(){
      vec3 p = position;
      p.y = -7.1 + 5.8*(cloud(p.xz*.085 + vec2(.025*uTime,.0))-.5);
      p.y += 1.55*sin(dot(p.xz,vec2(.19,.091))+.054*uTime);
      vPoint = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec3 vPoint;
    uniform float uPhase;
    ${Kt}
    ${cu}
    void main() {
      float fade = 1.-smoothstep(40.,82.,length(vPoint.xz));
      gl_FragColor = vec4(mist(vPoint), fade);
      ${ie}
    }`};function p4(t,e){let n=new fi(new Ld(1),new de({uniforms:{...t,uSky:{value:e}},vertexShader:`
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
        ${ie}
      }`}),166),a=new Sd;for(let i=0;i<n.count;i++){let r=i*2.39996323,o=15.9+6.2*Math.cos(i*6.73)**2,s=.058+.23*Math.sin(i*15.21)**6;a.position.set(Math.sin(r)*o,-4+1.3*Math.cos(r*3),Math.cos(r)*o),a.rotation.set(.53*Math.sin(r),r,.66*Math.cos(i)),a.scale.set(s,s*(2.4+1.15*Math.sin(r)),s*.37),a.updateMatrix(),n.setMatrixAt(i,a.matrix)}return n.name="Rising glass",n.frustumCulled=!1,n}function h4(t){let e=[];for(let i=0;i<670;i++){let r=2.39996323*i,o=10.7+12.6*Math.sin(i*4.34)**2;e.push(Math.sin(r)*o,i*.754877666%1,Math.cos(r)*o)}let n=new Qe;n.setAttribute("position",new ce(e,3));let a=new Cd(n,new de({uniforms:t,transparent:!0,depthWrite:!1,blending:Rt,vertexShader:`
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
        ${ie}
      }`}));return a.name="Embers",a}function O1(t,e,n){let a=new pe(new Aa(192,192,96,96).rotateX(-Math.PI/2),new de({...d4,uniforms:e,transparent:!0,depthWrite:!1}));a.name="Cloud sea",a.renderOrder=-3;let i=p4(e,n);return t.add(a,h4(e),i),r=>{i.visible=r>1.09}}var m4=`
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
`,v4=`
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
`,g4=`
  uniform float uPhase;
  uniform float uBreak;
  uniform vec3 uPlayer;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying vec2 vBoard;
  ${Kt}
  ${v4}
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
    ${ie}
  }
`;function Xs(t){return new de({uniforms:t,vertexShader:m4,fragmentShader:g4,side:ze})}function q1(t){return new de({uniforms:t,vertexShader:`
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
        ${ie}
      }
    `,side:ze,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Rt})}var Na=[-1,1],Tr=2*Math.PI,wi=3.6,Qt=20,sa=[2304825,0],yt=[5661815,0],jt=[10136246,0],ct=[11696957,1],Tt=[16369520,1],x4=[13096660,1],lu=[16764265,2],w4=[1209189,3],U1=[3491413,4],Zs=[7467732,5];function Va(t,e){return Array.from({length:t+1},(n,a)=>e(a/t))}function y4(){let t=[],e=[],n=[],a=[];function i([l,u],f,d,p,h){let m=t.length/3;for(let[v,x,g,y=0,w=0]of h?[f,d,p,h]:[f,d,p])t.push(v,x,g),e.push(l>>16,l>>8&255,l&255,u),n.push(y,w);a.push(m,m+1,m+2),h&&a.push(m,m+2,m+3)}function r(l,u,f){for(let d=0;d<l.length;d++){let p=(d+1)%l.length;l[d]===l[p]?i(f,l[d],u[d],u[p]):u[d]===u[p]?i(f,l[d],u[d],l[p]):i(f,l[d],u[d],u[p],l[p])}}function o(l,u,f,d=8){let p;for(let[h,m,v]of f){let x=m===0?Array(d).fill([l,h,u]):Array.from({length:d},(g,y)=>{let w=Tr*(y+.5)/d;return[l+m*Math.sin(w),h,u+m*Math.cos(w)]});p&&r(p,x,v),p=x}}function s(l,u,f,d,p=!1){let h;for(let m=0;m<l.length;m++){let v=l[Math.max(m-1,0)],x=l[Math.min(m+1,l.length-1)],g=p?2:0,y=Math.atan2(x[1]-v[1],x[g]-v[g]),w=u*Math.sin(y),M=-u*Math.cos(y),[k,z,P]=l[m],b=(C,S)=>p?[k+f*S,z+C*M,P+C*w]:[k+C*w,z+C*M,P+f*S],T=[b(-1,1),b(1,1),b(1,-1),b(-1,-1)];h?r(h,T,d):i(d,...T),h=T}i(d,...h)}function c(){let l=new Qe;return l.setAttribute("position",new ce(t,3)),l.setAttribute("surface",new cr(e,4)),l.setAttribute("uv",new ce(n,2)),l.setIndex(a),l.computeBoundingSphere(),l}return{face:i,rib:s,shaft:o,build:c}}function k4({face:t,rib:e}){let n=a=>Math.sqrt(160.0225-a*a);for(let a=0;a<16;a++){let i=(a-8)*.32,r=i+.32,o=n(i),s=n(r);t(ct,[i,-.005,o-.012],[i,0,o+.01],[r,0,s+.01],[r,-.005,s-.012]),t(U1,[i,0,o+.01],[i,0,12.84],[r,0,12.84],[r,0,s+.01])}t(U1,[-2.56,0,12.84],[2.56,0,12.84],[2.56,0,38],[-2.56,0,38]),t(sa,[-2.56,-.9,38],[-2.56,0,38],[2.56,0,38],[2.56,-.9,38]),t(sa,[-2.56,-.9,12.34],[2.56,-.9,12.34],[2.56,-.9,38],[-2.56,-.9,38]);for(let a of Na){let i=(r,o,s,c,l)=>e([[a*r,o,12.36],[a*r,o,38]],s,c,l,!0);i(2.43,-.45,.45,.13,yt),i(2.54,-.16,.105,.11,jt),i(2.52,-.34,.034,.09,ct),i(2.49,-.77,.085,.14,sa),i(2.54,-.88,.03,.1,Tt),i(2.42,.075,.075,.225,yt),i(2.42,.16,.026,.218,jt),i(2.42,.195,.013,.193,ct);for(let r=-2;r<5;r++){let o=Qt+(r+.5)*wi;for(let s of Na){let c=l=>[2.36*a,-3.36+2.48*Math.sin(l*1.42),o+s*1.63*Math.cos(l*Math.PI/2)];e(Va(9,c),.24,.24,yt,!0),e(Va(9,l=>{let[u,f,d]=c(l);return[u+a*.25,f,d]}),.055,.026,ct,!0)}for(let s of[-1.2,0,1.2]){let c=o+s;for(let l of Na)e(Va(6,u=>[2.414*a,.24+.39*(1-u*u),c+l*u*.53]),.061,.076,jt,!0);e([[2.41*a,.2,c],[2.41*a,.63,c]],.042,.084,ct,!0)}e([[2.41*a,.71,o-wi/2],[2.41*a,.71,o+wi/2]],.068,.161,yt,!0),e([[2.41*a,.794,o-wi/2],[2.41*a,.794,o+wi/2]],.016,.158,Tt,!0)}}}function $1({shaft:t},e,n,a,i){t(e,a,[[n-1.38*i,0],[n-.74*i,.123*i,Tt],[n-.68*i,.143*i,ct],[n-.53*i,.067*i,sa],[n-.34*i,.172*i,Zs],[n-.075*i,.034*i,Zs],[n,0,Tt]],5)}function M4(t,e,n,a){let{shaft:i,rib:r}=t,o=2.46*n,s=Qt+a*wi,c=a===0?.27:a%2?0:-.16;i(o,s,[[-9.25+.69*Math.sin(a*4),0],[-5.8,.23,ct],[-5.24,.45,sa],[-5.06,.46,Tt],[-4.88,.34,jt],[-3.18,.32,yt],[-2.84,.52,yt],[-2.72,.52,ct],[-1.17,.41,sa],[-.54,.54,yt],[-.24,.36,jt],[.1,.31,yt],[.28,.31,jt],[.33,.3,Tt],[.45,.21,sa],[1+c,.16,yt],[1.11+c,.24,jt],[1.15+c,.26,ct],[1.19+c,.24,Tt],[1.23+c,.13,sa],[1.48+c,.174,lu],[1.73+c,.103,lu],[1.75+c,.215,ct],[1.79+c,.19,Tt],[1.94+c,.072,sa],[2.02+c,.073,Tt],[2.26+c,0,ct]],8);for(let l of Na)for(let u of Na)r([[o+l*.126,1.2+c,s+u*.124],[o+l*.126,1.76+c,s+u*.124]],.018,.018,ct);if(e.push([o,1.46+c,s]),a<5){r(Va(15,l=>[n*2.68,-2.5-6.8*l*(1-l),s+l*wi]),.026,.033,Tt,!0),$1(t,n*2.68,-4.2,s+wi/2,1.57);for(let l of Na)i(2.414*n,s+l*1.2,[[.2,.085],[.28,.105,Tt],[.54,.065,yt],[.66,.105,jt]],5)}}function b4({face:t,rib:e,shaft:n},a){let r=a*5.05,o=20.46;e([[a*3.27,6.36,o],[a*6.19,6.36,o]],.043,.049,ct);for(let c of Na){let l=r+c*1.07;n(l,o,[[6.36-.22,0],[6.36,.091,ct],[6.36+.11,.093,Tt],[6.36+.26,0,Tt]],5)}let s=(c,l)=>{let u=2*c-1;return[r+a*.819*u,6.36-l*(5-.86*Math.abs(u)+.08*Math.sin(36*c)*Math.pow(l,8)),o+.078*Math.sin(c*25+.36*l),c,l]};for(let c=0;c<24;c++)for(let l=0;l<16;l++){let u=c/24,f=l/16,d=(c+1)/24,p=(l+1)/16;t(w4,s(u,f),s(d,f),s(d,p),s(u,p))}}function Ks({shaft:t},e,n,a,i,r){t(e,n,[[a,r],[a+.085*i,r,ct],[a+.145*i,.73*r,jt],[a+.23*i,.51*r,sa],[a+.25*i,.76*r,Tt],[a+.36*i,.53*r,yt],[a+.81*i,.18*r,yt],[a+.83*i,.24*r,ct],[a+.91*i,.115*r,Tt],[a+i,0,Tt]],6)}function z4(t,e){let{shaft:n,rib:a}=t,i=e*3.49,r=e===-1;n(i,Qt,[[-16,0],[-10,.59,yt],[-9.1,.94,sa],[-8.8,1.07,ct],[-8.4,1.09,jt],[-7.7,.88,yt],[-3.6,.96,yt],[-2.9,1.38,jt],[-2.77,1.38,ct],[-1.23,1.24,sa],[-.67,1.34,yt],[-.23,1.36,jt],[.11,1.15,yt],[.18,1.11,ct],[.44,1,jt],[1.21,.94,yt],[1.28,1.01,ct],[1.37,1.01,Tt],[1.54,.87,jt],[4.96,.69,yt],[5.17,.85,jt],[5.28,.88,Tt],[5.42,.99,yt],[5.56,.97,ct],[5.84,.74,sa],[7.91,.56,yt],[8.14,.72,jt],[8.22,.74,ct],[8.39,.57,sa],[8.39,0,yt]]);for(let s of Na){let c=Qt+.684*s;for(let u of Na){let f=i+u*.318;n(f,c,[[1.41,.182],[1.67,.165,ct],[1.84,.107,Tt],[4.86,.098,x4],[5,.126,ct],[5.3,.198,Tt],[5.38,.154,sa],[6.58,.084,jt],[7.64,0,ct]],6)}let l=(u,f,d)=>[i+f*Math.sin(u),3.45+d*Math.cos(u),Qt+s*.826];a(Va(4,u=>l(u*Tr,.285,1.34)),.038,.022,Tt),a(Va(4,u=>l(u*Tr,.134,.59)),.028,.024,Zs),Ks(t,i+e*.6,Qt+s*.41,5.5,r&&s===1?2.1:4.74,.318)}if(!r)Ks(t,i,Qt,8.29,6.5,.73);else for(let s=0;s<4;s++){let c=8.61+.62*s,l=.51-.09*s;n(i+Math.sin(s)*.56,Qt+Math.cos(s)*.4,[[c,0],[c+.28,l,yt],[c+.34,l,ct],[c+l+.5,0,sa]],5)}let o=e*6.68;n(o,Qt,[[-11,0],[-6.21,.41,yt],[-4.1,.49,yt],[-3.8,.61,ct],[-2.12,.46,sa],[-.31,.67,yt],[.17,.67,jt],[.24,.69,ct],[.68,.41,yt],[4.49,.31,yt],[4.62,.49,Tt],[4.81,.48,jt]]),Ks(t,o,Qt,4.76,r?5.73:4.21,.56);for(let s of Na){let c=l=>[o-e*l*3.1,s>0?4.49+3.59*l*l:-3.76+3.63*Math.sin(l*1.56),Qt];a(Va(12,c),.231,.36,yt),a(Va(12,l=>{let[u,f]=c(l);return[u,f+s*.15,Qt]}),.043,.39,ct)}b4(t,e)}function S4(t,e){let{rib:n,shaft:a}=t,i=3.26;for(let r of Na){z4(t,r);let o=(s,c,l)=>[r*(i+c)*(1-s*s),5.47+(4.02+1.24*c)*s,Qt+l];for(let[s,c,l,u]of[[0,.565,.48,sa],[-.354,.136,.58,jt],[-.51,.056,.62,Tt],[-.615,.041,.46,ct],[.29,.194,.54,yt],[.49,.084,.59,ct]])n(Va(20,f=>o(f,s,0)),c,l,u);for(let s=1;s<13;s++)n([o(s/13,-.29,0),o(s/13,.314,0)],.026,.53,ct);for(let s of Na){n(Va(20,l=>o(l,-.202,s*.5)),.033,.024,Tt);let c=l=>{let u=Tr*l,f=.968+.071*Math.cos(10*u);return[r*2.158+f*Math.cos(u),8.87+f*Math.sin(u),Qt+s*.13]};n(Va(60,c),.035,.045,ct),n(Va(28,l=>[r*2.158+.795*Math.cos(l*Tr),8.87+.795*Math.sin(l*Tr),Qt+s*.15]),.026,.024,Tt);for(let l=0;l<5;l++)n([c(l/5),c((l+2)/5)],.024,.037,ct)}n(Va(24,s=>[r*3.46*s,9.36-s*.86-6.1*s*(1-s),Qt+.7]),.023,.024,Tt),$1(t,r*1.73,7.42,Qt+.7,.81)}Ks(t,0,Qt,9.87,3.04,.43),a(0,Qt,[[8.31,0],[8.57,.17,Zs],[8.86,.17,lu],[9.49,.71,ct],[9.6,.716,Tt],[10.14,.3,yt]]),e.push([0,8.67,Qt])}function H1(t,e){let n=y4(),a=[];k4(n);for(let o of Na)for(let s=-2;s<=5;s++)M4(n,a,o,s);S4(n,a);let i=new pe(n.build(),Xs(e));i.name="Morrow | Approach";let r=new pe(P4(a),q1(e));r.name="Morrow | Lanterns",t.add(i,r)}function P4(t){let e=[],n=[],a=[];for(let r of t){let o=e.length/3;e.push(...r,...r,...r,...r),n.push(-1,-1,-1,1,1,1,1,-1),a.push(o,o+1,o+2,o,o+2,o+3)}let i=new Qe;return i.setAttribute("position",new ce(e,3)),i.setAttribute("uv",new ce(n,2)),i.setIndex(a),i}function ea(t){return!!(t?.final&&!t.final.temporary)}var T4=[{phase:.145,name:"turn",gain:.19},{phase:1.06,name:"strike",gain:.32},{phase:1.31,name:"heartbeat",gain:.56},{phase:1.51,name:"ascent",gain:.26}];function V1(t){return(e,n,a=2)=>{if(!(n<=e||!t.audible||!t.levels.effects))for(let i of T4)i.name==="turn"&&a!==1||e>=i.phase||n<i.phase||t.hall.play(i.name,i.gain)}}function uu(t){return t.uHallWave??={value:[new ut(0,0,0,0),new ut(0,0,0,0)]},t.uHallWave.value}var Qs=`
  uniform vec4 uHallWave[2];
  vec3 hallTint(float amplitude) {
    return abs(amplitude)*mix(vec3(.17,.52,1.),vec3(1.,.54,.16),step(0.,amplitude));
  }`,Js=72,C4={reversal:1,airReverse:.92,turnback:.84,shatter:.7,turnblade:-.52,resonate:-.38,release:-.47,shear:-.46,cleave:-.52,perfectCut:-.56,mirrorBurst:-.34,egress:-.42,slam:-.44,airCrash:-.54,vision:-.26,survive:.28,restore:.58};function fu(t,e){let[n,a]=uu(e),i=t.environmentIntensity,r=0;function o(){r=0,n.set(0,0,0,0),a.copy(n),t.environmentIntensity=i}function s(f,d){f.w&&(f.z+=d*Js,f.z>=92&&(f.w=0))}function c(f,d){if(n.w&&n.z<Js*.135){if(Math.abs(d)<=Math.abs(n.w))return}else a.copy(n);n.set(f.x,f.z,0,d)}function l(f){let d=f.z/Js;return Math.abs(f.w)*K.smoothstep(d,0,.046)*(1-K.smoothstep(d,.046,.24))}function u(f,d,p){let{foe:h,events:m}=f,{phase:v,split:x,stage:g,targetPhase:y}=h.mind,w=g==="turn"&&r<1.31&&v>=1.31,M=y===2&&v<1.31;if(p||f.result||ea(h.mind)||h.mind.verdict||x||M){o(),r=v;return}if(r=v,!d)return;s(n,d),s(a,d),w&&(a.set(0,0,0,-.78),n.set(0,0,-Js*.215,.58));let k=0,z;for(let P of m){let b=P.kind==="parry"?P.perfect?.82:.48:P.kind==="morrow"?C4[P.cue]:0;b&&Math.abs(b)>Math.abs(k)&&(k=b,z=P.site??(P.pane>=0?Xe(P.pane):P))}k&&c(z,k),t.environmentIntensity=i*(1+.61*Math.max(l(n),l(a)))}return{update:u,reset:o,dispose:o}}var N1=`
  uniform vec3 uSource;
  const vec3 silver = vec3(.58,.77,1.);
  const vec3 pearl = vec3(1.,.91,.74);
`,_4=`
  varying vec3 vRay;
  uniform mat3 uRoll;
  uniform float uShadow;
  uniform vec4 uTransit;
  uniform vec4 uDuel;
  uniform float uPhase;
  uniform float uInversion;
  ${N1}
  ${Kt}
  ${Qs}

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
    ${ie}
  }`,du=`
  varying vec3 vPoint;
  ${N1}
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
  }`,Y1=`
  ${du}
  void main() {
    gl_FragColor = vec4(stoneColor(),1.);
    ${ie}
  }`;function X1(t,e){uu(e);let n=new pe(new ur(2,2,2),new de({uniforms:e,vertexShader:Ms.vertexShader,fragmentShader:_4,side:fs,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=2,t.add(n)}function K1(t,e){let n=new co(14083839,3.5);n.position.copy(e);let a=new ws(7375010,14150911,.26);return t.environmentIntensity=.36,t.add(n,a),(i,r,o=0)=>{n.position.copy(e),r&&(n.position.z-=r.z),n.intensity=3.5-.65*i+3.8*i*(1-i)+.42*o,a.intensity=.31+i*.19+(r?.36:0)+.19*o}}var Z1={vertexShader:`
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
    ${du}
    ${Qs}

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
      ${ie}
    }`};var J1={vertexShader:`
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
    ${Kt}
    ${cu}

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
      ${ie}
    }
  `},Q1={vertexShader:`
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
    ${Kt}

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
      ${ie}
    }
  `};var An=2*Math.PI,pu=25.5,tc=28*An/360,Jn=(Math.PI-2*tc)/5,Ar=Math.sin(Jn/2)*pu,da=[-1,1],js=16;function dn(t,e=0){return[t>>16,t>>8&255,t&255,e]}var aa=dn(2503750),Mt=dn(4546936),it=dn(7836835),$t=dn(12043199),Ra=dn(14406853),It=dn(10708545,1),tt=dn(15315556,1),Cr=dn(16759401,3),tm=dn(2652055,2),_r=dn(4571584,2),hu=dn(12320747,3);function L4(){let t=[],e=[],n=[],a=[],i=[],r=[],o,s,c,l,u;function f(x,g,y=0,w=0){o=g,l=y,u=w,s=Math.cos(x),c=Math.sin(x)}function d(x,g,y){let w=o-y;return[s*x+c*w,l+(u?-g:g),c*x-s*w]}function p([x,g,y,w],M,k,z,P){let b=t.length/3;for(let T of P?[M,k,z,P]:[M,k,z])t.push(...d(...T)),e.push(x,g,y,w+4*u);n.push(b,b+1,b+2),P&&n.push(b,b+2,b+3)}function h(x,g,y,w=8){function M(z){let P=(z+.5)*An/w,b=Math.sin(P),T=Math.cos(P);return y.map(([C,S])=>[x+b*S,C,g+T*S])}let k=M(0);for(let z=1;z<=w;z++){let P=M(z);for(let b=1;b<y.length;b++){let T=y[b][2];y[b][1]?y[b-1][1]?p(T,k[b-1],P[b-1],P[b],k[b]):p(T,k[b-1],P[b],k[b]):p(T,k[b-1],P[b-1],k[b])}k=P}}function m(x,g,y,w){let M=a.length/3;for(let k=0;k<=10;k++){let z=k/10,P=z*z*(g+5);for(let T of da)a.push(...d(x+T*w*(1+.44*z),g-P,y+1.9*z)),i.push(T,P);let b=M+2*k;k&&r.push(b-2,b,b+1,b-2,b+1,b-1)}}function v(x,g,y,w){let M=new Qe;M.setAttribute("position",new ce(t,3)),M.setAttribute("finishData",new cr(e,4)),M.setIndex(n),M.computeBoundingSphere();let k=new pe(M,new de({...y?Z1:J1,uniforms:g,side:ze}));if(k.name="Mirror cloister",x.add(k),y)return M.setDrawRange(0,w),b=>M.setDrawRange(0,b?M.index.count:w);let z=new Qe;z.setAttribute("position",new ce(a,3)),z.setAttribute("uv",new ce(i,2)),z.setIndex(r);let P=new pe(z,new de({...Q1,uniforms:g,transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0}));P.name="Spillways",x.add(P)}return{align:f,face:p,shaft:h,cascade:m,mount:v,get indexCount(){return n.length}}}function Ya({shaft:t},e,n,a,i,r){t(e,a,[[n,i],[n+.13*r,1.17*i,$t],[n+.17*r,1.17*i,tt],[n+.24*r,.93*i,it],[n+.74*r,.33*i,Mt],[n+.78*r,.46*i,It],[n+.82*r,.25*i,tt],[n+r,0,Ra]],6)}function R4(t,e,n,a,i){let{shaft:r,face:o,cascade:s}=t;r(0,0,[...i?[[-e*.93,0],[-e*.51,.43,Mt],[-e*.48,.54,tt],[-e*.44,.51,it],[-2.37,.98,Mt],[-2.15,1.18,It],[-1.96,1.12,tt],[-.65,1.58,aa],[-.44,1.72,it]]:[[-10,1.79]],[.23,1.68,aa],[.36,1.72,It],[.82,1.29,Mt],[1.1,1.29,it],[1.17,1.23,tt],[1.37,1.03,$t],[n-.31,.98,it],[n-.19,1.16,It],[n,1.28,$t],[n+.11,1.32,tt],[n+.44,1.29,Mt],[n+.78,1.01,it],[e-.98,.86,Mt],[e-.62,1.13,$t],[e-.48,1.16,It],[e-.35,1.18,Ra],[e-.23,1.05,tt],[e,.84,it]]);for(let u of da){for(let[f,d,p]of[[1.02,.36,.27],[.64,.98,.18]])r(u*f,d,[...i?[[-3.12-f*1.68,0],[-2.37,p,Mt],[-2.23,p*1.31,tt]]:[],[i?-2.1:-3,p*1.7,it],[.91,p*1.52,Mt],[1.2,p,Ra],[n-.38,p,$t],[n-.24,1.26*p,tt],[n,.9*p,Ra],[n+.14,1.08*p,It],[n+1.56,0,it]],6);Ya(t,u*.67,e-.54,.59,.26,3.53)}Ya(t,0,e,0,.87,e*.42+1.72),r(0,.94,[[n+.07,.49],[n+.62,.5,aa],[n+.73,.56,tt],[n+.86,.43,it],[e-.63,.29,$t],[e+.21,0,tt]],4);let c=(u,f,d,p)=>{let h=(e+n)*.5;o(p,[-u,h,d],[0,n+f,d],[u,h,d],[0,e-f,d])};c(.28,.85,1.34,It),c(.19,1.04,1.36,aa),c(.087,1.32,1.38,Cr);let l=(u,f,d,p)=>{o(p,[-u,2.82,d],[0,2.82-f,d],[u,2.82,d],[0,2.82+f,d])};if(l(.47,1.39,1.01,Mt),l(.34,1.17,1.035,tt),l(.26,1.01,1.051,aa),l(.13,.62,1.079,_r),l(.067,.41,1.093,hu),!!a){r(0,1.47,[[-3,.37],[.6,.4,aa],[.99,.87,it],[1.15,.9,tt],[1.27,.81,Ra],[1.29,0,_r]]),s(0,1.3,2.11,.72);for(let u of da)r(.67*u,1.78,[[.79,0],[1.31,.2,$t],[1.37,.21,tt],[1.95,0,Ra]],5)}}var ec=[[-.64,-.63],[-.64,.51,Mt],[-.51,.63,Ra],[-.43,.63,tt],[-.36,.55,it],[-.23,.55,aa],[-.14,.74,$t],[.27,.74,it],[.34,.8,Ra],[.42,.8,tt],[.51,.66,$t],[.64,.43,Mt],[.64,-.58,it],[-.64,-.63,aa]],To=[[-.14,.01],[-.14,.23,aa],[-.08,.3,$t],[.02,.3,tt],[.16,.12,it],[.16,.01,Mt],[-.14,.01,Mt]];function Zn({face:t},e,n,a,i,r,o=js,s=js){for(let c of da){let l=function(d){return r.map(([p,h])=>[e+c*(a+p)*(1-d*d),n+(i+p)*d,h])},u=c===-1?o:s,f=l(0);for(let d=1;d<=u;d++){let p=l(d/js);for(let h=1;h<r.length;h++){let m=r[h][2];t(m===it&&d%3===1?$t:m,f[h-1],f[h],p[h],p[h-1])}f=p}if(u<js)for(let d=2;d<f.length-1;d++)t(aa,f[0],f[d-1],f[d])}}function am({face:t,shaft:e},n,a,i=!1){function r(s,c,l){return[Math.sin(s)*c*a,n+Math.cos(s)*c*a,l]}function o(s,c){for(let l=0;l<s;l++){let u=l*An/s,f=(l+1)*An/s;for(let d=1;d<c.length;d++){let[p,h]=c[d-1],[m,v,x]=c[d];t(x,r(u,p,h),r(f,p,h),r(f,m,v),m?r(u,m,v):void 0)}}}if(o(48,[[1.045,-.21],[1.045,.27,Mt],[1.01,.36,$t],[.98,.36,tt],[.94,.26,it],[.915,.26,aa],[.878,.37,tt],[.878,-.16,Mt]]),o(24,[[.247,.03],[.247,.3,It],[.2,.41,tt],[.18,.39,aa],[0,.58,hu]]),i){o(72,[[1.12,0],[1.098,.11,Ra],[1.072,.15,tt]]),o(48,[[.35,.18],[.333,.47,it],[.319,.45,tt]]),o(48,[[.197,.55],[.166,.64,Ra],[0,.66,aa]]);for(let s=0;s<24;s++){let c=s*An/24,l=c+An/48;t(it,r(c-.006,.325,.4),r(c+.006,.325,.4),r(c+.003,.89,.46),r(c-.003,.89,.46)),t(It,r(l,.74,.32),r(c,.87,.35),r(l,.772,.41),r(c+An/24,.87,.35)),t(it,r(l,.856,.38),r(l-.017,.792,.37),r(l,.585,.37),r(l+.017,.792,.37))}}for(let s=0;s<12;s++){let c=s*An/12,l=s%3===0?Cr:_r;for(let f of da){let d;for(let p=0;p<=8;p++){let h=p/8,m=.207+.68*h,v=c+f*.196*Math.sin(h*Math.PI)*(1.31-.63*h),x=r(v,m,.16),g=r(v+f*.036,m,.195),y=r(c,m,.16-.134*Math.sin(h*Math.PI));if(d){let M=(f===1?p<=4:p>4)?l:tm;p===1?t(M,d.inner,x,y):p===8?t(M,d.inner,x,d.center):t(M,d.inner,x,y,d.center),t(s%3===0?Ra:tt,d.inner,x,g,d.outer)}d={inner:x,outer:g,center:y}}}let u=c+An/24;t(tt,r(u,.55,.04),r(u-.045,.74,.2),r(u,.95,.28),r(u+.045,.74,.2)),t(Cr,r(u,.67,.15),r(u-.024,.76,.24),r(u,.83,.28),r(u+.024,.76,.24))}e(0,.15,[[n-a-1.39,0],[n-a-.57,.27,tt],[n-a-.33,.19,_r],[n-a-.27,.28,It],[n-a+.07,.14,Ra]],6)}function Ao(t,e,n,a=0,i=.1){t.shaft(a,i,[[e-n,0],[e-n+.83,.26,tm],[e-n+1.23,.105,hu],[e-n+1.3,.37,It],[e-n+1.51,.19,tt],[e-.19,.047,It],[e+.17,.21,$t]],6)}function F4(t,e,n){let{face:a,shaft:i,cascade:r}=t,o=u=>(2*u-1)*Ar,s=u=>e+1.71+.67*n*(2*u-1)-Math.sin(u*Math.PI)*2.42;for(let u=0;u<32;u++){let f=u/32,d=(u+1)/32;for(let[h,m]of[[0,tt],[.24,It]])a(m,[o(f),s(f)+h,.31],[o(d),s(d)+h,.31],[o(d),s(d)+h+.056,.31],[o(f),s(f)+h+.056,.31]);if(u%4||u===0)continue;let p=s(f);i(o(f),.31,[[p-.19,0],[p+.06,.101,tt],[p+.31,.058,$t],[p+.45,0,tt]],5),u%8===0&&Ao(t,p,u===16?2.82:1.94,o(f),.31)}let c=n*(Ar-1.39),l=e+.17;i(c,.02,[[-2,0],[l-1.6,.36,aa],[l-.72,.61,it],[l-.57,.85,It],[l-.23,.99,Ra],[l-.1,1.04,tt],[l,1.04,it],[l+.03,0,_r]]),r(c,l+.02,.86,.84);for(let u of da)Ya(t,c+.74*u,l-.18,.61,.19,1.15)}function D4(t,e,n,a,i){let r=n===1||n===3&&a===-1,o=[7.9,8.3,10.6,6.9,7.75][n];if(r){let u=a>0?[8,3]:[5,9];Zn(t,0,e,Ar,o,ec,...u),F4(t,e,-a);return}Zn(t,0,e,Ar,o,ec);let s=e+o;Ya(t,0,s+.12,0,.52,3.14);for(let u of da){Ya(t,u*1.22,s-.76,.3,.19,1.59);let f=(Ar-.19)*.5;Zn(t,u*f,e-2.07,f,2.95,To)}Ao(t,e-1.91,2.44);let c=o*.29,l=e+o*.302;!i||n===2?am(t,l,c):Ao(t,l+c,2.5+n*.61),t.shaft(0,0,[[l+c-.02,.17],[l+c+.45,.36,tt],[l+c+.76,.15,it],[s-.8,.14,$t],[s+.1,.5,It]],6);for(let u of da){let f=u*(Ar-.48);t.shaft(f,.06,[[e-2.83,0],[e-2.05,.54,it],[e-1.94,.52,tt],[e-.35,.46,$t],[e,.6,It]])}}function j1({face:t,shaft:e},n,a,i,r,o){let s=i-r*2.86;e(n,a,[...o?[[-9.8-r*4.81,0],[-8.52,r*.48,aa],[-7.81,r*.37,tt],[-6.14,r*.86,Mt],[-5.97,r*.93,It],[-5.78,r*.91,it]]:[[-9,r*1.17]],[s,r,Mt],[s+.27,r*1.21,it],[s+.38,r*1.27,It],[s+.64,r*.91,$t],[i-.72,r*.91,aa],[i-.43,r*1.12,$t],[i-.22,r*1.14,It],[i,r,it],[i+4.73*r,0,Mt]]);for(let c of da){let l=n+c*.95*r;e(l,a+.24*r,[[s-.24,0],[s+.55,.24*r,it],[i-.35,.18*r,$t],[i-.2,.26*r,tt],[i+2.09*r,0,Mt]],4);let u=n+c*r*.17,f=a+r*.85,d=s+.57;t(Cr,[u-r*.065,d,f],[u+r*.065,d,f],[u+r*.065,i-.86,f],[u-r*.065,i-.86,f]),t(Cr,[u-r*.065,i-.86,f],[u+r*.065,i-.86,f],[u,i-.53,f])}}function I4(t,e,n){for(let a=0;a<11;a++){if(n&&((a+e)%3===0||a===5||a===0))continue;let i=tc+a*.5*Jn,r=4.18+6.47*Math.sin(a*7.13+e*3.21)**2,o=1.18+.47*Math.cos(3.58*a);if(t.align(e*i,37.5),j1(t,0,0,r,o,n),!n||a%4===0)for(let s of da)j1(t,s*1.95,1,r*.51,.69,n);a<10&&!n&&(t.align(e*(i+Jn*.25),37.5*Math.cos(.25*Jn)),Zn(t,0,-2.57,37.5*Math.sin(.25*Jn),4.69,To))}}function B4(t,e){let{shaft:n}=t;for(let a=0;a<5;a++){let i=e*(tc+(a+.5)*Jn),r=a%2===1?13.7:15.25;t.align(i,30.4,r,a+1),n(0,0,[[-2.1,0],[-1.32,2.9,Mt],[-.59,4.71,it],[-.17,5.24,aa],[.02,5.29,tt],[.31,4.69,Mt],[1.47,3.85,it],[2.65,2.1,aa],[3.41,1.21,It],[4.15,0,$t]],9);for(let o=-3;o<=3;o++){let s=o*1.31,c=1.34*Math.sin(o*13.48+a),l=8.04-Math.abs(o)*1.49+1.4*Math.cos(o*5.17-a),u=.4+.38*Math.cos(o*3.14)**2;Ya(t,s,l,c,u,u*4.67),n(s,c,[[.1,u],[l-1.74,u,Mt],[l-1.2,u*.79,it],[l-.62,u*.71,$t],[l-.47,u*.99,It],[l-.33,u*1.02,_r],[l,u,$t]],6)}for(let o of da)Ya(t,o*2.17,-.89,1.2,.58,-2.1),Ya(t,o*3.89,.13,-.8,.34,-1.87)}}function em(t,e,n,a,i,r){let o=i*.52;t.shaft(e,n,[[a,r],[a-o*.07,r*1.13,Mt],[a-o*.09,r*1.16,It],[a-o*.16,r*.89,it],[a-o*.7,r*.8,Mt],[a-o*.71,r*.85,it],[a-o*.75,r*.83,It],[a-o,r*.6,Mt],[a-o-.17,r*.62,tt],[a-i,0,it]],7);for(let s of da){let c=e+s*r*.26,l=r*.038,u=n+r*.91;if(t.face(Cr,[c-l,a-o*.25,u],[c+l,a-o*.25,u],[c+l,a-o*.58,u],[c,a-o*.66,u]),r>1.2){let f=e+s*r*.73;Ya(t,f,a-o*.68,n+r*.54,r*.161,-o*.76),t.shaft(f,n+r*.54,[[a,.24],[a-o*.68,.13,it]],5)}}}function E4(t){for(let e of[0,Math.PI]){t.align(e,55,25,7),Zn(t,0,5,13,15,ec),Zn(t,0,4.6,12.2,14.8,To),e?Ao(t,5,10.5):am(t,11.1,5.46,!0);for(let n of da){Zn(t,n*6.2,3.2,6.03,5.2,To),Zn(t,n*18.3,3.2,5.6,7.4,To),Zn(t,n*18.3,4.3,5.6,7.4,ec);for(let a of[13,23.9]){let i=a===13?16:20;t.shaft(n*a,0,[[-24,0],[-10,1.04,Mt],[4.73,1.04,Mt],[5.14,1.31,It],[5.46,1.29,Ra],[i-1,.55,Mt],[i,.67,tt]]),Ya(t,n*a,i,0,.71,6.7);for(let r of da)Ya(t,n*a+r*1.07,5,0,.26,7.5)}for(let a=1;a<8;a++){let i=a/8;Ao(t,5+15*i,1.72+1.64*(a%2),n*13*(1-i*i))}}Ya(t,0,20,0,.61,3.48),t.shaft(0,0,[[-20,0],[-7,.45,Mt],[5.6,.39,it],[5.81,.61,tt]])}for(let e=0;e<31;e++){let n=(e+.35)*An/31;if(Math.abs(Math.sin(n))<.29||e%5===0)continue;t.align(n,64+8.8*Math.cos(e*2.37),0,8);let a=12+16*Math.sin(e*7.61)**4,i=1.7+Math.sin(e*8.23)*.87;em(t,0,0,9,a,i),t.shaft(0,0,[[9,i],[12,i*1.6,it],[32,i*1.3,Mt],[51,0,aa]],7);for(let r of da)em(t,r*2.06,1,9,a*.71,.67),Ya(t,r*2.06,9,1,.67,9)}}function nm(t,e,n){let a=L4(),i=4.52,r=[11.9,8.72,10.88,9.13,8.84,12.74];for(let s of da){for(let c=0;c<=5;c++){let l=tc+c*Jn;a.align(s*l,pu),R4(a,r[c],i,c!==1&&c!==3,n),c!==5&&(a.align(s*(l+Jn*.5),pu*Math.cos(Jn*.5)),(!n||c!==1&&c!==3)&&D4(a,i,c,s,n))}I4(a,s,n)}let o=a.indexCount;if(!n)for(let s of da)B4(a,s);return n&&E4(a),a.mount(t,e,n,o)}var mu=2*Math.PI,im=16,ac=mu/im,Co=Ue+.7,rm=[-1,1],pa=[1646903,0],Fa=[3491930,0],_o=[7505816,0],Zt=[10050608,1],Bt=[15117400,1],vu=[14734003,1],nc=[551271,5],Lr=[4121805,5],W4=[16759896,2];function G4(){let t=[],e=[],n=[];function a(s,c,[l,u]){let f=t.length/3;for(let d of[...s,...c])t.push(...d),e.push(l>>16,l>>8&255,l&255,u);for(let d=0;d<s.length-1;d++){let p=f+d,h=p+s.length;s[d]!==s[d+1]&&n.push(p,p+1,h),c[d]!==c[d+1]&&n.push(h,p+1,h+1)}}function i(s,c,l,u){return[Math.sin(u)*l+Math.cos(u)*s,c,Math.cos(u)*l-Math.sin(u)*s]}function r(s){let c=(f,d,p)=>i(f,d,p,s);function l(f,d,p){let h;for(let[m,v,x,g]of d){let y=v===0?Array(f+1).fill(p(0,m,v,g)):Array.from({length:f+1},(w,M)=>p(mu*M/f,m,v,g));h&&a(h,y,x),h=y}}function u(f,d,p,h){l(p,h,(m,v,x)=>c(f+Math.sin(m)*x,v,d+Math.cos(m)*x))}return{point:c,strip:a,sweep:l,finial:u}}function o(){let s=new Qe;return s.setAttribute("position",new ce(t,3)),s.setAttribute("surface",new cr(e,4)),s.setIndex(n),s.computeBoundingSphere(),s}return{turn:r,orbit:i,geometry:o}}function O4(t){let{sweep:e}=t.turn(0);e(192,[[-.015,Ue-.024],[.018,Ue,Zt],[.042,12.69,Bt],[.042,12.75,pa],[.053,12.78,Lr],[.095,12.86,Zt],[.095,12.98,Fa],[.061,13.04,vu],[-.04,13.04,Zt],[-.081,12.99,Bt],[-.145,12.96,pa],[-.2,13,nc],[-.25,13.06,Bt],[-.44,13.06,Fa],[-.53,12.93,Zt],[-.58,12.92,Bt],[-.71,12.57,pa],[-.84,12.36,_o],[-.89,12.36,Bt],[-.96,12.07,Fa]],(n,a,i)=>{let r=n<.212||n>mu-.212;return t.orbit(0,r&&a>0?-.013:a,i,n)})}function q4(t){let{sweep:e}=t.turn(0);e(192,[[-.96,12.07],[-1.11,11.86,Zt],[-1.26,11.86,Lr],[-1.44,11.8,pa,.09],[-2.87,11.21,Fa,.36],[-3.09,11.23,_o],[-3.17,11.32,Bt],[-3.3,11.31,Zt],[-3.37,11.03,pa],[-3.65,10.61,nc],[-3.71,10.54,Bt],[-5.43,9.14,pa,.19],[-6.65,8.37,Fa,.33],[-6.95,8.44,Zt],[-7.08,8.52,Bt],[-7.31,8.25,pa],[-7.43,8.02,Lr],[-7.58,7.86,Zt],[-9.41,4.71,Fa,.39],[-9.68,4.46,Bt],[-10.41,4.06,pa],[-10.7,3.83,nc],[-11.14,3.15,Zt],[-15.34,0,pa]],(n,a,i,r=0)=>t.orbit(0,a,i-r*(.5+.5*Math.cos(48*n)),n))}function om({point:t,strip:e},n,a,i){let r;for(let[o,s,c]of a){let l=Array.from({length:n+1},(u,f)=>t(...i(f/n,o,s)));r&&e(r,l,c),r=l}}function U4(t){let e=Co*Math.cos(ac/2),n=Co*Math.sin(ac/2);for(let a of rm)om(t,10,[[-.19,-.27],[-.19,.08,pa],[-.11,.19,_o],[-.03,.19,Bt],[.04,.08,Fa],[.19,.08,Zt],[.19,-.27,pa],[-.19,-.27,Fa]],(i,r,o)=>[a*(n+r)*(1-i*i),-3.92+(3.52+r)*i,e+o]);t.finial(0,e,6,[[-2.64,0],[-1.73,.15,Bt],[-1.4,.1,Lr],[-1.28,.19,Zt],[-1.18,.21,Bt],[-.65,.1,Fa],[-.46,.28,Zt],[-.35,0,vu]])}function $4(t,e){let{finial:n}=t;n(0,Co,8,[[e?-9.81:-7.54,0],[-6.27,.19,Zt],[-6.01,.14,Bt],[-5.74,.32,pa],[-5.21,.45,Fa],[-5.08,.44,Bt],[-4.82,.29,Zt],[-4.52,.31,Lr],[-4.38,.49,Bt],[-4.21,.5,pa],[-3.94,.41,_o],[-3.78,.41,Bt],[-3.47,.27,Fa],[-1.57,.3,pa],[-1.41,.45,Zt],[-1.31,.47,Bt],[-.82,.61,Fa],[-.69,.62,Zt],[-.61,.59,nc],[-.44,.77,Bt],[-.24,.78,pa],[-.13,.75,Zt],[-.075,.69,Bt],[-.068,0,Fa]]);for(let i of rm)n(i*.24,Co+.17,5,[[-4.12,0],[-3.65,.13,Zt],[-3.51,.09,vu],[-1.4,.09,_o],[-1.27,.13,Bt],[-.98,0,Zt]]);n(0,Co+.31,5,[[-3.63,0],[-2.8,.117,Zt],[-2.71,.14,Bt],[-2.41,.097,W4],[-2.01,.08,Lr],[-1.57,0,Bt]]),om(t,12,[[-.21,-.18],[-.21,.12,pa],[-.16,.18,Bt],[.16,.18,Fa],[.21,.12,Bt],[.21,-.18,pa],[-.21,-.18,Zt]],(i,r,o)=>[r,-7.13+4.55*i+o,8.05+5.28*i*i])}function sm(t,e,n){let a=G4();O4(a),q4(a);for(let o=0;o<im;o++){let s=o*ac;$4(a.turn(s),o%2===0),U4(a.turn(s+ac/2))}let i=Xs(e);n&&(i.fragmentShader=Y1);let r=new pe(a.geometry(),i);return r.name="Mirror vault",t.add(r),r}function H4(){let t=Oe(58713),e=[],n=[],a=[],i=[],r=[],o=[{x:0,z:0,t:0}];function s(u,f,d,p=0){return Array.from({length:d+1},(h,m)=>{let v=m>0&&m<d,x=(m+(v&&p?.66*(t()-.5):0))/d,g=(u+x)*Math.PI/4,y=f+(v?p*(t()-.5):0);return{x:y*Math.sin(g),z:Math.min(wt,y*Math.cos(g)),t:x,ring:f}})}function c(u,f,d,p,h){let m=(d.x+p.x+h.x)/3,v=(d.z+p.z+h.z)/3,x=t(),g=.21+.23*x,y=(p.z-d.z)*(h.x-d.x)-(p.x-d.x)*(h.z-d.z),w=(S,_)=>y/Math.hypot(_.x-S.x,_.z-S.z);function M(S,_){return S.ring===fn&&_.ring===fn?f===fa?u:fa:S.ring===Ue&&_.ring===Ue?-1:f!==fa&&S.t===_.t&&(S.t===0||S.t===1)?(f+7+2*S.t)%8:f}let k=M(d,p),z=M(p,h),P=M(h,d);function b(S,_,L,A,R,F){let D=_?.13+.18*x:0;e.push(S.x+(m-S.x)*D,_?-g:0,S.z+(v-S.z)*D),n.push(m,v,x,f),a.push(L,A,R,F),i.push(z,P,k)}let T=e.length/3;for(let S of[0,1])b(d,S,w(p,h),0,0,S),b(p,S,0,w(h,d),0,S),b(h,S,0,0,w(d,p),S);r.push(T,T+1,T+2,T+3,T+5,T+4);function C(S,_,L){let A=e.length/3;b(S,0,0,0,L,2),b(_,0,1,0,L,2),b(_,1,1,1,L,2),b(S,1,0,1,L,2),r.push(A,A+3,A+1,A+1,A+3,A+2)}C(d,p,k),C(p,h,z),C(h,d,P)}for(let u=0;u<8;u++){let d=function(p,...h){let m=s(u,...h),v=0,x=0;for(;v<f.length-1||x<m.length-1;){let g=f[v],y=m[x],w=f[v+1]?.t??1/0,M=m[x+1]?.t??1/0;c(u,p,g,y,w<M?f[++v]:m[++x])}f=m},f=o;d(fa,1.68,2,.7),d(fa,fn,8),d(u,4.67,3,1.1),d(u,6.41,4,1.24),d(u,8.37,5,1.34),d(u,10.26,5,1.12),d(u,11.55,8,.86),d(u,Ue,18)}let l=new Qe;return l.setAttribute("position",new ce(e,3)),l.setAttribute("piece",new ce(n,4)),l.setAttribute("facet",new ce(a,4)),l.setAttribute("neighbor",new Pd(i,3)),l.setIndex(r),l}var cm=`
  uniform vec4 uFault; // strength, seconds, inverted fall, reduced motion
  varying vec3 vPoint;
  varying vec4 vFacet;
  varying vec3 vSplit;
  varying vec3 vState; // seed, detached, age
`,V4=`
  ${cm}
  uniform float uFractureDepth[${fa+1}];
  uniform vec3 uPlayer;
  attribute vec4 piece;
  attribute vec4 facet;
  attribute vec3 neighbor;

  mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  float exposed(float id) {
    if (id < 0.) return .41;
    return smoothstep(${Pn},.33,uFractureDepth[int(id)]);
  }

  void main() {
    float depth = uFractureDepth[int(piece.w)];
    bool released = depth > ${Pn};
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
      float t = clamp((depth-${Pn})/(1.-${Pn}),0.,1.);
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
  }`,N4=`
  ${cm}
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
    ${ie}
  }`;function lm(t,e,n){qs(e);let a=e.uFault.value,i=e.uFractureDepth.value,r=new de({uniforms:{...e,uSky:{value:n}},vertexShader:V4,fragmentShader:N4,transparent:!0}),o=new pe(H4(),r);o.name="Shattered Future glass",o.frustumCulled=!1,o.position.y=Ee,o.renderOrder=-1,o.visible=!1,t.add(o);let s=(c,l=!1)=>{if(!c||c.strength<=0){a.x>0&&(o.visible=!1,a.set(0,0,0,0),i.fill(0));return}i.set(c.depth),a.set(c.strength,l?0:c.clock,+(c.tier==="nightmare"),+l),o.visible=!0};return s.dispose=()=>{o.removeFromParent(),o.geometry.dispose(),r.dispose()},s}var gu=.65,Y4=`
  varying vec2 at;
  void main(){
    vec4 point = modelMatrix*vec4(position,1.);
    at = point.xz;
    gl_Position = projectionMatrix*viewMatrix*point;
  }`,um=`
  varying vec2 at;
  uniform float age, strength, nightmare, impulse;
  ${Kt}
  float glow(float d,float width) {
    float x=abs(d)/width;
    return 1./(1.+x*x);
  }
  float wire(float d) {
    return 1.-smoothstep(.005,.015+.64*fwidth(d),abs(d));
  }
`,X4=`
  ${um}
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
    ${ie}
  }`,K4=`
  ${um}
  ${ko}
  uniform vec4 marks;
  uniform float beat, countdown, splitLight;
  uniform sampler2D uCracks;
  const float core = ${fn};
  const float radius = ${Ue};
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
    if (r>radius || (!marked && countdown<.001) || floorDepth(at)>${Pn}) discard;
    vec3 cold = mix(vec3(.14,.61,1.),vec3(.44,.26,1.),nightmare);
    vec3 col = vec3(0.);
    // A silver wave converges on the centre at the exact tick of the strike.
    float wave = abs(r-radius*(1.-beat));
    col += cold*countdown*(.35*wire(wave)+.057*glow(wave,.29))*(.5+.5*sin(a*66.+r*.4));
    if (marked) {
      bool falsePath = other && splitLight>.5;
      vec3 light = first ? vec3(1.,.62,.19) : vec3(1.,.036,.095);
      light=mix(cold,light,splitLight);
      float center = id>7.5 ? r : length(vec2(side,along-${yo}));
      float ring = abs(center-1.08);
      float split = falsePath ? smoothstep(.13,.33,side) : 1.;
      float spine = side;
      if (falsePath) spine=abs(side-.27*abs(along-${yo}));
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
    ${ie}
  }`,Z4=`
  varying vec2 v;
  void main(){
    v=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,J4=`
  varying vec2 v;
  uniform float age, power, twin;
  ${Kt}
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
    ${ie}
  }`;function fm(t,e,n){let a=new ft;a.name="碎裂未来",a.visible=!1,t.add(a);let i={uFault:e.uFault,uFractureDepth:e.uFractureDepth,handAngle:{value:0},uCracks:n,uNoise:e.uNoise,age:{value:0},strength:{value:0},nightmare:{value:0},impulse:{value:0},beat:{value:0},countdown:{value:0},splitLight:{value:0},marks:{value:new ut}};function r(u,f,d,p){let h=new pe(new Aa(u,u),new de({uniforms:i,vertexShader:Y4,fragmentShader:d,transparent:!0,depthWrite:!1,blending:p?Rt:_i}));return h.rotation.x=-Math.PI/2,h.position.y=f,h.renderOrder=p?2:-4,a.add(h),h}r(96,-10,X4,!1);let o=r(Ue*2,.009,K4,!0),s=new fr(.76,1.09,5.6,48,1,!0),c=[0,1].map(u=>{let f=new pe(s,new de({uniforms:{...i,twin:{value:u},power:{value:0}},vertexShader:Z4,fragmentShader:J4,transparent:!0,depthWrite:!1,blending:Rt,side:ze}));return f.renderOrder=3,a.add(f),f});function l(u,f){if(a.visible=!!u,!u)return;let{tier:d,index:p,progress:h,stage:m,steps:v}=u,{site:x,twin:g}=v[p],y=m==="preview",w=m==="run",M=m==="break"||m==="fall",k=y||M||w&&d==="easy",z=v[p-1]?.site.id,P=k||w&&p>0,b=y?Math.min(1,h*9,(1-h)*9):M?1:k?.68:.29;i.age.value=f?0:u.clock;let T=m==="lift"?0:m==="rewind"?1-h:(p+(y||w?h:1))/v.length;i.handAngle.value=f?0:Math.PI*(.5-2*T),i.strength.value=u.strength,i.nightmare.value=+(d==="nightmare"),i.impulse.value=f?0:M?(1-h)**2:y?1-h:0,i.countdown.value=w&&!f?1:0,i.beat.value=h,i.splitLight.value=+k;let C=g?.id??-1;w&&p&&d==="hard"&&(C=(2*z-x.id+8)%8),i.marks.value.set(P?x.id:-1,!P||M?-1:C,b,b),o.position.y=y?gu:.009,o.visible=P||w;for(let[S,_]of c.entries()){let L=S?g:x;_.visible=!!L&&(y||!S&&M),_.visible&&(_.position.set(L.x,2.8+o.position.y,L.z),_.material.uniforms.power.value=b*(y?1:1-h))}}return l.dispose=()=>{a.removeFromParent(),o.geometry.dispose(),o.material.dispose(),s.dispose();for(let u of c)u.material.dispose()},l}var Q4=1.85,j4=1.55,qi=512;function wu(t){return Math.max(0,Math.min(qi-1,Math.floor((ta-t)*qi/(ta-wt))))}function dm(t){return{origin:t,front:ta,distance:0,stress:0,time:0,active:!1,onBridge:!1,cleared:t<=wt,falling:!1,fallTime:0,settle:0,broken:0,release:new Float32Array(qi),impact:null,previous:null}}function xu(t,e){t.front=Math.min(t.front,Math.max(wt,e));let n=t.front===wt?qi:wu(t.front);t.release.fill(t.time,t.broken,n),t.broken=n}function e5(t,e){t?.onBridge&&(t.previous=t.impact,t.impact={x:e.x??0,z:e.z,time:t.time,turn:t.distance*2.37})}function yu(t,e,n){if(!n||t.origin<=wt)return;if(t.cleared){t.active&&(t.time+=n,t.settle+=n,t.active=t.settle<1.6);return}let a=t.origin-e.z,i=Math.abs(e.x??0)>Nn/2||e.z>ta;if(!(!t.active&&a<.08&&!i)){if(t.active=!0,t.time+=n,!t.falling){if(e.z<=wt){t.cleared=!0,t.onBridge=!1,t.distance=t.origin-wt,t.stress=0,xu(t,wt);return}if(!i){t.onBridge=!0;let r=Math.max(0,a-t.distance);if(t.distance+=r,(!t.impact||t.stress>.12&&Math.hypot(e.x-t.impact.x,e.z-t.impact.z)>.28)&&e5(t,e),t.stress=Math.min(1,Math.max(0,t.stress+(n-r/1.1)/Q4)),xu(t,t.origin-t.distance+.64-.29*t.stress**2),t.stress<1&&e.z<t.front)return}t.falling=!0,t.dropZ=e.z,t.onBridge=!1,t.stress=1}return t.fallTime+=n,e.z=t.dropZ+Math.max(0,14.15-t.dropZ)*(1-Math.exp(-3.4*t.fallTime)),xu(t,e.z-1.15-Math.min(2,t.fallTime*5)),e.fallTime=t.fallTime,e.y=-4.905*t.fallTime**2,t.fallTime>=j4}}var Rr=[0,2,1,0,3,2];function t5(t,e,n,a){let i=[],r=t.at(-1),o=e*r.x+n*r.z-a;for(let s of t){let c=e*s.x+n*s.z-a;if(o>0!=c>0){let l=o/(o-c);i.push({x:r.x+l*(s.x-r.x),z:r.z+l*(s.z-r.z)})}c<=0&&i.push(s),r=s,o=c}return i}function a5(t,e){let n=Nn/2,a=[{x:-n,z:wt},{x:n,z:wt},{x:n,z:ta},{x:-n,z:ta}],i=[];for(let r=0;r<340;r++){let o=(t()-.5)*Nn,s=wt+t()*(ta-wt);if(i.push({x:o,z:s}),r%5===0)for(let c=0;c<3;c++){let l=o+(t()-.5)*.56,u=s+(t()-.5)*.42;Math.abs(l)<n&&u>wt&&u<ta&&i.push({x:l,z:u})}}for(let r of i){let o=a;for(let s of i){if(r===s)continue;let c=s.x-r.x,l=s.z-r.z;c*c+l*l>6.25||(o=t5(o,c,l,.5*(c*(r.x+s.x)+l*(r.z+s.z))))}if(o.length>4&&t()<.62){let s=2+Math.floor(t()*(o.length-3));e(o.slice(0,s+1)),e([o[0],...o.slice(s)])}else e(o)}}function pm(){let t=Oe(80421),e=xh(wt),n=Array.from(e.attributes.position.array),a=Rr.map(l=>e.attributes.position.count+l);a.push(...e.index.array);let i=e.index.count,r=[],o=[];for(let[l,u]of[[-1,wt],[1,wt],[1,ta],[-1,ta]])n.push(l*Nn/2,-u,0);for(let l=0;l<n.length/3;l++)r.push(0,0,0,-1),o.push(0,0);e.dispose();function s(l,u=!1){let f=0,d=0,p=ta;for(let w of l)f+=w.x,d+=w.z,p=Math.min(p,w.z);f/=l.length,d/=l.length;let h=t(),m=wu(Math.min(d,p+.32)),v=.012+.013*h,x={x:f,z:d};function g(w,M,k,z){let P=n.length/3;return n.push(w.x,-w.z,M),r.push(f,d,h,m),o.push(k,z),P}if(u){let[w,M,k]=l.map(z=>g(z,0,0,2));a.push(w,M,k,k,M,w);return}let y=l.at(-1);for(let w of l){let M=w.x-y.x,k=w.z-y.z,z=Math.abs((f-y.x)*k-(d-y.z)*M)/Math.max(1e-5,Math.hypot(M,k)),P=Math.abs(y.x)===Nn/2&&y.x===w.x||y.z===wt&&w.z===wt,b=g(x,0,P?1:z,0);g(w,0,P?1:0,0),g(y,0,P?1:0,0),a.push(b,b+1,b+2);let T=g(y,0,0,1);g(w,0,0,1),g(w,-v,0,1),g(y,-v,0,1),a.push(T,T+1,T+2,T+2,T+3,T);let C=g(x,-v,z,3);g(y,-v,0,3),g(w,-v,0,3),a.push(C,C+1,C+2),y=w}for(let w=0;w<2;w++){let M=.009+t()**3*.077,k=f+(t()-.5)*.24;s([{x:k-M,z:d},{x:k+M,z:d+M*.17},{x:k,z:d-M*.55}],!0)}}a5(t,s);let c=new Qe;return c.setAttribute("position",new ce(n,3)),c.setAttribute("piece",new ce(r,4)),c.setAttribute("detail",new ce(o,2)),c.setIndex(a),c.setDrawRange(0,Rr.length+i),c}function n5(){let t=Oe(1927),e=document.createElement("canvas"),n=e.getContext("2d");e.width=e.height=768,n.fillStyle="#000",n.fillRect(0,0,768,768),n.lineJoin="round";function a(i,r,o,s,c,l){let u=Math.ceil(s/9);for(let f=0;f<u;f++){let d=o+(t()-.5)*.92,p=s/u;n.beginPath(),n.moveTo(i,r),i+=Math.cos(d)*p,r+=Math.sin(d)*p,n.lineTo(i,r),n.lineWidth=c*(1-.7*f/u),n.strokeStyle="rgba(255,255,255,"+(.45+.55*t())+")",n.stroke(),l&&t()<.17&&a(i,r,d+(t()<.5?-1:1)*(.32+t()),s*.31,c*.62,l-1),o+=(t()-.5)*.32}}for(let i=0;i<22;i++)a(384,384,(i+t())*Math.PI/11,82+273*t(),1.1+t()*2.6,2);return new lr(e)}function hm(t,e){let n=e.drawRange.count,a=new Float32Array(qi),i=new vs(a,qi,1,kd,ds);i.needsUpdate=!0;let r=new ut(0,ta,0,0),o=new ut,s=new ut;t.uDrops={value:i},t.uCracks={value:n5()},t.uGlass={value:r},t.uImpact={value:o},t.uPreviousImpact={value:s};let c,l=0;function u(f,d){d?f.set(d.x,d.z,d.time,d.turn):f.set(100,100,0,0)}return(f,d)=>{f?.active?e.setDrawRange(Rr.length,e.index.count-Rr.length):f?.cleared?e.setDrawRange(Rr.length,n-Rr.length):e.setDrawRange(0,n);let p=f?.broken??0;(l!==p||p&&c!==f.release)&&(p?a.set(f.release):a.fill(0),i.needsUpdate=!0,l=p,c=f?.release),r.set(f?.time??0,f?.front??ta,f?.stress??0,Number(d)),u(o,f?.impact),u(s,f?.previous)}}var mm=8,ku=16,vm=1.24,i5=`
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
  }`,r5=`
  ${ko}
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
        float d = ${194}.-vPoint.z;
        float x = abs(vPoint.x);
        if (d< -6. || d>194. || x>4.8+3.2*smoothstep(112.,120.,d)) discard;
        if (d>=130. && d<168. && min(x,abs(x-5.4))>1.86) discard;
      } else if (vPoint.z > 38.) {
        float d = ${194}.-vPoint.z;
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
        float edge = min(d-${gt.from}.,${gt.to}.-d);
        float bank = mix(2.56,${gt.outer},clamp(1.+edge/${gt.flare}.,0.,1.));
        if (abs(vPoint.x)>bank || (edge>=0. && abs(vPoint.x)<${gt.inner})) discard;
        if ((d>${nn[0][1]}. && d<${nn[1][0]}.) || d>${nn[1][1]}.) discard;
        }
      } else if (vPoint.z > ${wt} || dot(vPoint.xz,vPoint.xz) > ${Ue*Ue} ||
                 floorDepth(vPoint.xz) > ${Pn}) discard;
      float r = length(vLocal);
      float spread = mix(smoothstep(.0,.13,t),1.,uGlass.w);
      float radius = 1.04 * spread;
      float front = 1.-smoothstep(radius*.44,radius+.018,r);
      float fade = 1.-smoothstep(.24,${vm},t);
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
    ${ie}
  }`;function o5(){let t=Oe(8590),e=[],n=[],a=13,i=Array.from({length:a},(s,c)=>(c+t()*.78)*Math.PI*2/a),r=i.map(()=>[0,0]);for(let s of[.18,.46,.83,1.56]){let c=i.map(l=>{let u=s*(.75+.48*t()),f=l+(t()-.5)*.09;return[u*Math.cos(f),u*Math.sin(f)]});for(let l=0;l<a;l++){let u=(l+1)%a,f=[r[l],r[u],c[u],c[l]],d=f.reduce((m,v)=>m+v[0],0)/4,p=f.reduce((m,v)=>m+v[1],0)/4,h=t()**2;for(let m=0;m<4;m++){let[v,x]=f[m],[g,y]=f[(m+1)%4],w=g-v,M=y-x;if(!w&&!M)continue;let k=Math.abs(w*(p-x)-M*(d-v))/Math.hypot(w,M);e.push(v,0,x,g,0,y,d,0,p),n.push(0,h,0,0,0,h,0,0,k,h,0,0)}}r=c}for(let s=0;s<22;s++){let c=.011+.059*t()**2,l=s*2.399963+t()*.45,u=t(),f=t();e.push(-c,0,0,c,0,.17*c,-.3*c,0,-c*.67);for(let d=0;d<3;d++)n.push(l,u,f,1)}let o=new He;return o.setAttribute("position",new ce(e,3)),o.setAttribute("facet",new ce(n,4)),o.setAttribute("stamp",new Ge(new Float32Array((mm+ku)*4),4).setUsage(et)),o}function gm(t,e){let n=o5(),a=n.attributes.stamp,i={value:0},r={value:0},o=new de({uniforms:{...e,uLive:i,uPursuit:r},vertexShader:i5,fragmentShader:r5,transparent:!0,depthWrite:!1,side:ze});o.forceSinglePass=!0;let s=new pe(n,o);s.name="Glass footfalls",s.frustumCulled=!1,t.add(s);let c=new Float32Array(512),l=new Uint16Array(ku),u,f,d,p,h,m;function v(){u=i.value=n.instanceCount=0,p=h=0,f=d=m=0,s.visible=!1}function x({x:k,z},P=!0){let b=a.array;if(u===mm&&(b.copyWithin(0,4,u*4),u--),f=(f+2.399963)%(Math.PI*2),a.setXYZW(u++,k,z,0,f),!P||m!==0||z>wt||k*k+z*z>Ue*Ue)return;if(p*4===c.length){p/=2;for(let C=1;C<p;C++)c.copyWithin(C*4,C*8,C*8+4)}let T=p++*4;c[T]=k,c[T+1]=z,c[T+2]=d,c[T+3]=f}function g(){let k=Math.min(p,ku),z=(p-1)/Math.max(1,k-1);for(let P=0;P<k;P++){let T=(p-1-Math.round(P*z))*4,C=!1;for(let S=0;S<h;S++){let _=c[l[S]]-c[T],L=c[l[S]+1]-c[T+1];_*_+L*L<.36&&(C=!0)}C||(l[h++]=T)}}function y(k){let z=c[l[0]+2],P=z-c[l[h-1]+2],b=0;for(let T=0;T<h;T++){let C=l[T],S=T/Math.max(1,h-1),_=P?(z-c[C+2])/P:S,L=.13+.45*(.72*S+.28*_);if(k<L)break;a.setXYZW(u+b++,c[C],c[C+1],(k-L)*3.5,c[C+3])}return b}function w(k){d+=k;let z=e.uPhase?.value??0;if(z<=0||z>=.97||e.uGlass?.value.w?h=0:m===0&&g(),m=z,!u&&!h&&!s.visible)return;let P=a.array;for(let T=0;T<u;T++)P[T*4+2]+=k;let b=0;for(;b<u&&P[b*4+2]>=vm;)b++;b&&(P.copyWithin(0,b*4,u*4),u-=b),i.value=u,n.instanceCount=u+(h?y(z):0),s.visible=n.instanceCount>0,a.needsUpdate=!0}function M(){s.removeFromParent(),n.dispose(),o.dispose()}return v(),{step:x,update:w,reset:v,pursuit:r,dispose:M}}var s5=`
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vPoint;
  void main(){
    vPoint=(modelMatrix*vec4(position,1.)).xyz;
    vMirror=textureMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,c5=`
  varying vec3 vPoint;
  varying vec4 vMirror;
  uniform sampler2D uInlay;
  uniform sampler2D tDiffuse;
  uniform samplerCube uSky;
  uniform vec3 uPlayer;
  uniform vec3 uImage;
  uniform float uPhase;
  uniform float uBreak;
  ${Kt}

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
    ${ie}
  }`;function xm(t,e,n,a,i){i&&qs(n);let r={...n,uSky:{value:a}};i||(r.uInlay={value:dh()});let o=i?pm():new gs(Ue,192),s=i&&hm(r,o),c=i?gm(t,r):null,l={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new Je}},vertexShader:i?hh:s5,fragmentShader:i?wh:c5},u=new pe(o,new de({...l,uniforms:{...l.uniforms,...r},defines:{STATIC_MIRROR:1}}));u.rotation.x=-Math.PI/2,u.position.y=Ee,t.add(u);let f={value:0},d=0,p=i?1280:896,h=i?1280:512,m=1,v=0,x=1,y=wr(u,{shader:l,uniforms:r,clock:f,rate:1,width:p,height:h,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));i&&(y.renderOrder=-2);function w(z){let P=z==="low"?.45:z==="medium"?.7:z==="high"?1:Math.max(.45,Math.min(1,Number(z)||1));if(x=P<=.5?2:1,Math.abs(P-m)<.04)return;m=P;let b=y.getRenderTarget?.();b&&b.setSize(Math.max(256,Math.round(p*P)),Math.max(256,Math.round(h*P)))}function M(z,P,b,T){i&&(y.material.transparent=n.uInversion.value>0||n.uHorizon?.value>0),s&&s(b,T),c?.update(z),d+=z,P?(v++,v>=x&&(v=0,d=0,f.value++)):d>=.1&&(d=0,f.value++)}function k(){y!==u&&(y.removeFromParent(),y.dispose?.(),y.material?.dispose?.()),u.removeFromParent(),u.material.dispose(),o.dispose(),r.uInlay?.value?.dispose?.(),r.uCracks?.value?.dispose?.(),r.uDrops?.value?.dispose?.(),c?.dispose?.()}return{update:M,steps:c,floor:y,backing:u,setQuality:w,dispose:k}}var wm=0,yi=1,Xa=2,ic=3,Mu=4,rc=2*Math.PI,ym=13.35;function l5(){let t=[],e=[];function n(l,u,f,d){t.push(...u,...f,...d),e.push(l,l,l)}function a(l,u,f,d,p){n(l,u,f,d),n(l,d,p,u)}function i(l,u,f,d,p,h,m=0){let v=[u-m,f-h,d],x=[u+m,f+h,d],g=[u-p,f,d],y=[u+p,f,d],w=[u,f,d+p*.89];for(let M of[w,[u,f,d-p*.89]])n(l,g,v,M),n(l,v,y,M),n(l,y,x,M),n(l,x,g,M)}function r(l,u,f,d,p,h){let m=(v,x)=>[l+Math.cos(v*rc/48)*x,u+Math.sin(v*rc/48)*x,f];for(let v=0;v<48;v++)a(h,m(v,d),m(v+1,d),m(v+1,d+p),m(v,d+p))}let o=[];for(let l=0;l<=14;l++){let u=l/14;o.push([1-(1-u)**2,.48+.86*u])}for(let l=0;l<=20;l++){let u=l/20;o.push([1-u*u,4.06+1.52*u])}let s=[[1,0],[1.025,.053,ic],[1.055,.053,yi],[1.084,.12,Xa],[1.15,.105,yi],[1.19,.147,Xa],[1.235,.063,Xa],[1.235,-.15,yi],[1.145,-.22,Xa],[1,-.04,yi],[1,0,ic]];for(let l of[-1,1]){let u=([f,d],[p,h])=>[f*l*p,2.89+(d-2.89)*(1+.54*(p-1)),h];for(let f=1;f<o.length;f++){let d=o[f-1],p=o[f],h=u(d,s[0]),m=u(p,s[0]);m[0]&&n(wm,h,m,[0,m[1],0]),h[0]&&n(wm,h,[0,m[1],0],[0,h[1],0]);for(let v=1;v<s.length;v++){let x=s[v-1],g=s[v];a(g[2],u(d,x),u(p,x),u(p,g),u(d,g))}}i(yi,l*1.215,2.34,0,.164,2.84),i(Xa,l*1.217,2.39,.147,.073,2.34),i(ic,l*1.214,2.4,.222,.019,1.77);for(let f of[1.22,4.1])i(Xa,l*1.21,f,.19,.184,.47),i(Mu,l*1.21,f,.315,.092,.24);for(let f=0;f<3;f++){let d=l*(1.34-.248*f);i(yi,d,4.58+.42*f,-.055,.128,.95,l*.31),i(Xa,d,4.69+.42*f,.06,.052,.895,l*.302),i(Xa,l*(1.05-.28*f),.53-.19*f,-.06,.093,.57,-l*.18)}i(yi,l*.46,5.65,-.05,.122,.92,l*.57),i(Xa,l*.46,5.65,.065,.063,.937,l*.58)}r(0,5.65,.13,.387,.047,Xa),r(0,5.65,.13,.324,.014,ic),i(yi,0,5.74,.145,.304,1.076),i(Xa,0,5.74,.353,.195,.741),i(Mu,0,5.74,.46,.147,.343),i(Xa,0,.415,.13,.25,.62),i(Mu,0,.41,.355,.119,.282);for(let l=0;l<16;l++){let u=rc*l/16;i(Xa,.466*Math.cos(u),5.65+.466*Math.sin(u),.129,.022,.046)}let c=new Qe;return c.setAttribute("position",new ce(t,3)),c.setAttribute("coat",new ce(e,1)),c.computeVertexNormals(),c}var u5=`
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
  }`,f5=`
  varying vec2 vPane;
  varying float vCoat;
  varying vec3 vNormal;
  varying vec3 vPoint;
  uniform float uPhase;
  uniform float uBreak;
  uniform samplerCube uSky;
  ${Kt}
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
    ${ie}
  }`;function km(t,e,n){let a=new de({side:ze,vertexShader:u5,fragmentShader:f5,uniforms:{...e,uSky:{value:n}}}),i=new fi(l5(),a,8),r=new Je;for(let o=0;o<i.count;o++){let s=(o+.5)*rc/i.count;r.makeRotationY(s+Math.PI),r.setPosition(ym*Math.sin(s),0,ym*Math.cos(s)),i.setMatrixAt(o,r)}i.name="Morrow \xB7 Eight mirrors",i.frustumCulled=!1,t.add(i)}var bu=288,zu=576,$i={halfWidth:1.29,halfHeight:2.69,face:.052};function d5(t,e,n,a){let{halfWidth:i,halfHeight:r,face:o}=$i,s=e.x-n.x,c=e.z-n.z,l=a.x*s+a.z*c-o;if(l<=.015)return!1;t.position.copy(e).addScaledVector(a,-2*l),t.rotation.set(0,Math.atan2(-a.x,-a.z),0);let u=s*a.z-c*a.x,f=n.y-e.y;return t.near=l,t.projectionMatrix.makePerspective(u-i,u+i,f+r,f-r,l,t.far,t.coordinateSystem),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),!0}function Su(t,e,n,a){let{halfWidth:i,halfHeight:r,face:o}=$i;for(let u of t.planes){let f=u.normal,d=i*Math.abs(f.x*n.z-f.z*n.x)+r*Math.abs(f.y)+o*Math.abs(f.dot(n));if(u.distanceToPoint(e)<-d)return!1}let s=a.x-e.x,c=a.z-e.z,l=s*n.x+c*n.z;if(Math.abs(l)<=.08)return!1;if(l<0){if(Math.hypot(s,c)<7&&a.y<8.5)return!1;n.negate()}return!0}var Lo=new Je,Mm=new cl,Ui=new le,bm=new le;function Pu(t,e){let{uInversion:n,uPaneBreak:a}=t.material.uniforms;if(e.position.y<0||n.value>0)return-1;e.updateMatrixWorld(),Lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Mm.setFromProjectionMatrix(Lo,e.coordinateSystem);let i=-1,r=1/0;for(let o=0;o<t.count;o++){if(a.value[o]>0||(t.getMatrixAt(o,Lo),Ui.setFromMatrixPosition(Lo),bm.setFromMatrixColumn(Lo,2),!Su(Mm,Ui,bm,e.position)))continue;Ui.project(e);let s=Ui.x*Ui.x+Ui.y*Ui.y;s<r&&(i=o,r=s)}return i}function zm(t,e,n,a,i={}){let r=(i.hidden??[]).filter(Boolean),o=r.map(()=>!0),s=bu,c=zu,l=1,u=new(i.Target??ps)(s*4,c*2);u.scissorTest=!0;let f=new Bd(50,bu/zu,.01,200);i.coordinateSystem&&(f.coordinateSystem=i.coordinateSystem);let d=new Je,p=new Je,h=new cl,m=new le,v=new le,{uniforms:x}=e.material;x.uReflections.value=u.texture;let g,y=-1,w=!0,M=0,k=-1,z=new Uint8Array(8),P=new Uint8Array(8),b=[],T=new le,C=new le;function S(A,R){let{mesh:F}=R,D=2.4/Math.max(f.near,5);T.subVectors(m,f.position).multiplyScalar(D).add(m);let I=1.74*(1+D);T.y-=.97*I,p.makeRotationY(f.rotation.y+.5).scale(C.setScalar(I)).setPosition(T),F.setMatrixAt(F.count,p),F.instanceMatrix.needsUpdate=!0,F.count++,R.body&&(R.body.matrix.copy(p),R.body.matrixWorldNeedsUpdate=!0,R.body.visible=!0);let G=R.equipment;if(G){G.visible=!0;for(let H of G.children)H.matrix.copy(p),H.matrixWorldNeedsUpdate=!0}try{A.render(t,f)}finally{R.body&&(R.body.visible=!1),G&&(G.visible=!1),F.count--}}function _(A,R,F,D){return e.getMatrixAt(F,p),m.setFromMatrixPosition(p),v.setFromMatrixColumn(p,2),!Su(h,m,v,R.position)||!d5(f,R.position,m,v)?!1:(u.viewport.set(F%4*s,Math.floor(F/4)*c,s,c),u.scissor.copy(u.viewport),A.setRenderTarget(u),F===y&&D?S(A,D):A.render(t,f),P[F]=1,!0)}function L(A,R,F){if(F?.pane!==void 0?(g=null,y=F.pane):g!==F?.cast&&(g=F?.cast,y=F?Pu(e,R):-1),x.uPaneBreak.value[y]>0&&(y=-1),x.uMemory.value.set(y,y>=0?F?.strength??0:0),x.uInversion.value>=.11)return;let D=x.uPhase?.value??0;Math.abs(D-k)>.25&&(w=!0),k=D,R.updateMatrixWorld(),h.setFromProjectionMatrix(d.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.coordinateSystem),b.length=0;for(let N=0;N<e.count;N++){if(x.uPaneBreak.value[N]>=.11){P[N]=0;continue}e.getMatrixAt(N,p),m.setFromMatrixPosition(p),v.setFromMatrixColumn(p,2),Su(h,m,v,R.position)&&b.push(N)}if(!b.length)return;let I=A.getRenderTarget(),G=A.autoClearColor;A.isWebGPURenderer&&(A.autoClearColor=!1);let H=a.visible,Z=n.visible;for(let N=0;N<r.length;N++)o[N]=r[N].visible,r[N].visible=!1;e.visible=n.visible=!1,a.visible=!0;try{if(w){for(let N=0;N<b.length;N++)_(A,R,b[N],F);w=!1}else{let N=l<=.55||i.distant?.(R)?1:2,B=N;z.fill(0),y>=0&&F&&b.includes(y)&&_(A,R,y,F)&&(z[y]=1);for(let J=0;J<b.length;J++){let E=b[J];!P[E]&&!z[E]&&_(A,R,E,F)&&(z[E]=1,B>0&&B--)}let Y=b.length;for(let J=0;J<Y&&B>0;J++){let E=b[(M+J)%Y];z[E]||_(A,R,E,F)&&(z[E]=1,B--)}M=(M+N)%Y}}finally{A.isWebGPURenderer&&(A.autoClearColor=G),A.setRenderTarget(I),e.visible=!0,n.visible=Z,a.visible=H;for(let N=0;N<r.length;N++)r[N].visible=o[N]}}return L.invalidate=()=>{w=!0,P.fill(0),g=void 0,y=-1},L.setQuality=A=>{let R=Math.max(.45,Math.min(1,A==="low"?.5:A==="medium"?.75:A==="high"?1:Number(A)||1));Math.abs(R-l)<.04||(l=R,s=Math.max(96,Math.round(bu*l)),c=Math.max(192,Math.round(zu*l)),u.setSize(s*4,c*2),w=!0,P.fill(0))},L.dispose=()=>{u.dispose()},L}var Tu=Object.entries(zp),Hi=4,Sm=Math.ceil(Tu.length/Hi),p5=new Map(Tu.map(([t],e)=>[t,e+1])),h5={ink:19,shade:50,bronze:85,honey:114,gold:152,light:203,ivory:255};function m5(){if(typeof Path2D>"u")return null;let t=document.createElement("canvas"),e=96;t.width=Hi*e,t.height=Sm*e;let n=t.getContext("2d");for(let[i,[,r]]of Tu.entries()){n.setTransform(1.92,0,0,1.92,i%Hi*e+2,Math.floor(i/Hi)*e+2);for(let[o,s]of Object.entries(r)){let c=h5[o];n.fillStyle=`rgb(${c},${c},${c})`,n.fill(new Path2D(s))}}let a=new lr(t);return a.flipY=!1,a}function Pm(){let t=m5(),e=Array.from({length:Ye},()=>new ut(0,0,0,0)),n={uCrests:{value:t},uSeals:{value:e}};function a(i){for(let r=0;r<e.length;r++){let o=i?.panes?.[r];if(!o?.move||o.broken||i.stage==="end"){e[r].set(0,0,0,0);continue}let s=i.blades?.theft,c=s?.pane===r&&!s.broken?-.25-.75*Math.min(1,i.blades.time/s.lock):i.fragment?.pane===r?-.25-.75*i.fragment.progress:i.cast?.pane===r&&i.warning?.kind==="predict"?.25+.75*i.warning.progress:0,{move:l}=o,u=Math.min(7,l.hits.length);e[r].set(p5.get(l.weapon)??-1,Math.min(1,o.age/1.05),l.air?-u:u,c)}}return{uniforms:n,update:a,dispose:()=>t?.dispose()}}var Tm=`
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
    vec2 cell = vec2(mod(tile,${Hi}.),floor(tile/${Hi}.));
    vec2 uv = h * vec2(1.25,-1.25) + .5;
    float crest = texture2D(uCrests,(cell+clamp(uv,.005,.995))/vec2(${Hi}.,${Sm}.)).r;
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
  }`;var Am=`
  uniform vec2 uExecution;
  vec3 gateTint(vec3 base, float t) {
    vec3 threat = mix(vec3(1.91,.12,.054),vec3(.19,.76,1.84),t);
    vec3 reversal = mix(vec3(2.56,.76,.068),vec3(2.,1.34,.45),t);
    return mix(base,mix(threat,reversal,uExecution.y),uExecution.x);
  }`,Cm=`
  ${Am}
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
  }`,v5=`
  ${Am}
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
  }`,g5=`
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
    ${ie}
  }`;function x5(t,e){let n=[],a=[],i=Oe(673);for(let s=0;s<180;s++){let c=i()*Math.PI*2,l=i(),u=i();n.push(-.91,0,0,.76,0,0,.22,-.38,0,.22,.41,0,.76,0,0,-.91,0,0);for(let f=0;f<6;f++)a.push(l,c,u,s===104?2:+(s>=104))}for(let s=0;s<3;s++)for(let c=0;c<32;c++){let l=c/32,u=(c+1)/32;n.push(l,-1,0,u,-1,0,l,1,0,l,1,0,u,-1,0,u,1,0);for(let f=0;f<6;f++)a.push(s*.5,s*Math.PI*2/3,0,3)}let r=new Qe;r.setAttribute("position",new ce(n,3)),r.setAttribute("spark",new ce(a,4));let o=new pe(r,new de({uniforms:e,vertexShader:v5,fragmentShader:g5,blending:Rt,transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0}));return o.name="Morrow \xB7 Mirror passage",o.visible=!1,o.frustumCulled=!1,t.add(o),o}function _m(t){let{uDoors:e,uTime:n,uExecution:a}=t.material.uniforms,i=new ut,r=new ut,o={value:0},s=x5(t,{uTime:n,uExecution:a,uEntry:{value:i},uExit:{value:r},uFlight:o});function c(f,d,p,h){let{x:m,z:v}=Xe(f),x=K.lerp(1,xa/Math.hypot(m,v),p);e.value[f].set(p,h),d.set(m*x,2,v*x,Math.abs(h))}function l({stage:f,progress:d,entry:p,exit:h,perfect:m,reversed:v}){let x=K.smoothstep,g=f==="windup",y=f==="miss",w=f==="through",M=f==="exit",k=f==="recover",z=g?x(d,0,.88):y?1-x(d,0,1):1,P=M||k||v&&w?0:w?1-x(d,.12,.85):z,b=k?1-x(d,0,.6):z,T=g||y?.53:f==="rush"?.53+.34*d:f==="clinch"?.87+.13*d:1,C=w?.33+.67*d:M?1-.58*d:k?.42:.33;a.value.set(1,v||f==="rush"&&m?1:0),c(p.pane,i,P,-P*T),c(h.pane,r,b,b*C),w&&i.set(p.x,2,p.z,P*T),o.value=w?d:M||k?1:0,!P&&!b&&(s.visible=!1)}let u=(f,d,p)=>{for(let b of e.value)b.set(0,0);if(a.value.set(0,0),s.visible=!!(f||p)&&!d,p)return l(p);if(!f)return;let{stage:h,progress:m}=f,v=h==="run",x=h==="enter",g=h==="through",y=h==="exit",w=v?K.smoothstep(m,0,.85):1,M=g?1-K.smoothstep(m,.3,1):v||x?1:0,k=h==="land"?1-K.smoothstep(m,0,1):1,z=v?.7:x?.7+.3*m:1-m,P=v?.25:x?.25+.25*m:g?.5+.5*m:y?1-.58*m:.42;c(f.entry,i,w*M,-w*M*z),c(f.exit,r,w*k,w*k*P),o.value=v?0:x?.22*m:g?.22+.62*m:y?.84+.16*m:1};return u.dispose=()=>{s.removeFromParent(),s.geometry.dispose(),s.material.dispose()},u}var w5=12,y5=24,k5=24,Lm=2+w5,Cu=Lm+y5,Au=Cu+k5,M5=`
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
    if (uPressure >= 0. && id < ${Cu}) {
      // Broken lenses turn edge-on and close around the shoulder line as
      // the mark settles. Small outer crescents cross the inner ones in depth.
      float close = smoothstep(.55,1.,uPressure);
      float open = sin(3.14159*uPressure);
      float outer = step(4.,along);
      float loose = step(float(${Lm}),float(id));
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
  }`,b5=`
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
    ${ie}
  }`;function z5(){let t=[];for(let e=0;e<8;e++){let n=e/8,a=(e+1)/8;for(let i of[-1,1])t.push(n,i,0,a,i,0,n,0,.74,n,0,.74,a,i,0,a,0,.74)}return new ce(t,3)}function Rm(t){let e=new He;e.setAttribute("position",z5());let n=Oe(4296),a=new Ge(new Float32Array(Au*4),4);for(let l=0;l<Au;l++)a.setXYZW(l,n(),l*2.39996,n(),Math.floor((l-2)/2));e.setAttribute("shard",a);let{uImage:i,uSky:r}=t.material.uniforms,o={uImage:i,uSky:r,uMark:{value:new le},uGhost:{value:new le},uForward:{value:new Xt},uColor:{value:new le},uPressure:{value:0},uImpact:{value:0},uWake:{value:0},uFloor:{value:0},uFlash:{value:0},uFade:{value:0},uLock:{value:0}},s=new pe(e,new de({uniforms:o,vertexShader:M5,fragmentShader:b5,depthWrite:!1,transparent:!0,side:ze,forceSinglePass:!0}));s.name="Morrow \xB7 Mirror Execution",s.visible=s.frustumCulled=!1,s.renderOrder=4,t.add(s);let c=(l,u)=>{let f=l?.stage,d=f==="rush",p=d||f==="windup",h=f==="clinch",m=f==="recover",v=f==="launch"||f==="exit";if(s.visible=p||!u&&(h||v||m),!s.visible)return;let{mark:x,progress:g,reversed:y,ghost:w}=l,{uPressure:M,uImpact:k,uWake:z,uFloor:P,uFlash:b,uFade:T,uColor:C,uForward:S}=o,_=K.smoothstep;M.value=p?u?.55:d?.56+.44*g:.56*g:-1,k.value=h?g:-1,z.value=v?g:-1,P.value=m?g*2.8:-1;let L=d&&l.perfect;if(b.value=L?1:h?.71*(1-_(g,.04,.45)):0,T.value=p?d?1:_(g,0,.31):m?1-_(P.value,.16,1):h?1-_(g,.34,1):_(g,0,.16)*(1-_(g,.82,1)),!T.value){s.visible=!1;return}e.instanceCount=p&&!w?Cu:Au,o.uGhost.value.set(w?.x??0,w?.y??0,w?.z??0),o.uLock.value=p&&l.locked?1:0,o.uMark.value.set(x.x,x.y??0,x.z),y||L?C.value.set(2.7,1.02,.096):p||h?C.value.set(1.98,.064,.031):C.value.set(.23,.68,1.64);let A=p?l.yaw:h?l.leadYaw:f==="launch"?l.launchYaw:l.outYaw;S.value.set(Math.sin(A),Math.cos(A))};return c.dispose=()=>{s.removeFromParent(),e.dispose(),s.material.dispose()},c}var oc=`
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
`;function S5(){let t=[],e=[],n=[],a=Oe(1879),i=[-.48,-2.65],r=[.48,-2.65],o=[-1.11,-2.32],s=[1.11,-2.36],c=[-1.22,1.85],l=[1.22,1.85],u=[-.15,2.65],f=[.15,2.65],d=([g,y],[w,M],k)=>[g+k*(w-g),y+k*(M-y)],p=[-.24,.27],h=[[d(i,r,.76),.36,r,s],[d(s,l,.16),.72],[d(s,l,.52),.19],[d(s,l,.66),.53,l],[f,.16],[d(f,u,.69),.42,u],[c,.79],[d(c,o,.36),.3],[d(c,o,.59),.67],[d(c,o,.76),.17,o,i]],m=h.map(([g,y])=>d(p,g,y));function v(g,y){let w=a(),M=[0,1].map(k=>g.reduce((z,P)=>z+P[k],0)/g.length);for(let k=0;k<g.length;k++){let L=function(A,R,F,D){t.push(...A,R*.052),e.push(...M,w),n.push(F,D,T/C,-b/C)},z=g[k],P=g[(k+1)%g.length],b=P[0]-z[0],T=P[1]-z[1],C=Math.hypot(b,T),S=(b*(M[1]-z[1])-T*(M[0]-z[0]))/C,_=Number(y&&k>0&&k<g.length-2);for(let A of[1,-1])L(M,A,S,_),L(A>0?z:P,A,0,_),L(A>0?P:z,A,0,_);L(z,1,0,2+_),L(z,-1,0,2+_),L(P,-1,0,2+_),L(P,-1,0,2+_),L(P,1,0,2+_),L(z,1,0,2+_)}}h.forEach(([g,,...y],w)=>{let M=(w+1)%h.length;v([p,m[w],m[M]],!1),v([m[w],g,...y,h[M][0],m[M]],!0)});let x=new Qe;return x.setAttribute("position",new ce(t,3)),x.setAttribute("piece",new ce(e,3)),x.setAttribute("cut",new ce(n,4)),x.computeVertexNormals(),x}var Dm=`
  varying vec2 vFracture;
  varying vec3 vPoint;
  varying vec3 vNormal;
  varying vec3 vBevel;
  varying vec2 vCut;
  varying vec3 vTile;
  varying vec4 vGlass;
  varying vec4 vSeal;
  varying float vDoor;
`,P5=`
  ${Dm}
  ${oc}
  uniform float uTime, uReduced;
  uniform float uInversion;
  uniform float uPaneBreak[${Ye}];
  uniform vec4 uSeals[${Ye}];
  uniform vec2 uDoors[${Ye}];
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
    vTile = vec3(vec2(.5) + p.xy / vec2(${-2*$i.halfWidth},${2*$i.halfHeight}),id);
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
  }`,T5=`
  ${Dm}
  uniform float uTime, uReduced;
  ${Tm}
  ${Cm}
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
    vec2 local = (vTile.xy-.5)*vec2(${-2*$i.halfWidth},${2*$i.halfHeight});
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
    ${ie}
  }`;function Fm(t,e,n,a){let i=Math.sin(a),r=Math.cos(a);return Math.atan2((t.x-e)*r-(t.z-n)*i,Math.max(.2,(t.x-e)*i+(t.z-n)*r))}function Im(t,e,n){let a=new Float32Array(Ye),i=Pm(t),r=new Xt(-1,0),o,s,c=Array.from({length:Ye},()=>new Xt),l=new de({vertexShader:P5,fragmentShader:T5,side:ze,uniforms:{...e,...i.uniforms,uCall:{value:r},uBlades:{value:new ut(-1,-1,-1,0)},uReply:{value:new Xt(-1,0)},uVision:{value:new le(-1,-1,0)},uMemory:{value:new Xt(-1,0)},uSky:{value:n},uReflections:{value:null},uPaneBreak:{value:a},uDoors:{value:c},uReduced:{value:0},uExecution:{value:new Xt}}}),u=new fi(S5(),l,Ye),f=_m(u),d=Rm(u),p=new Je;function h(w,M,k,z){let P=K.smoothstep(M,.24,.91);for(let b=0;b<Ye;b++){if(a[b]>0)continue;if(o?.pane===b){p.makeRotationY(o.yaw),p.setPosition(o.x,2.86,o.z),u.setMatrixAt(b,p);continue}let T=Xe(b),C=Math.sin(Math.PI*K.smoothstep(M,.08+.025*b,.77+.025*b)),S=Math.hypot(T.x,T.z),_=K.lerp(S+C*1.65,xa,c[b].x),L=T.x*_/S,A=T.z*_/S,R=T.yaw,F=2.86+C*(1.65+.39*(b%3));if(z){let I=w*.42+b*2.39;F+=.058*Math.sin(I)+.081*Math.sin(b*4.14)+P*.091;let G=k&&Math.hypot(k.x,k.z)<38,H=G?.5*(Fm(k,L,A,R)+Fm(z.position,L,A,R)):0,Z=K.smoothstep(M,.12+b*.067,.48+b*.067),B=(G&&(b===3||b===4)?1:Z)*(1-K.smoothstep(M,1.19,1.53)),Y=.23*Math.sin(Math.PI*Z)*(b%2?1:-1);R+=K.lerp(.22*Math.sin(b*4.73)+.06*Math.sin(I),H,B)+Y}R=K.lerp(R,T.yaw,c[b].x),F=K.lerp(F,2.65,c[b].x);let D=s?.lanes.find(I=>I.pane===b&&!I.broken);if(D){let I=D.yaw-R,G=l.uniforms.uReduced.value||K.smoothstep(s.time,0,.45);R+=Math.atan2(Math.sin(I),Math.cos(I))*G}p.makeRotationY(R),p.setPosition(L,F,A),u.setMatrixAt(b,p)}u.instanceMatrix.needsUpdate=!0}h(0,0),u.name="Morrow \xB7 Eight mirrors",u.frustumCulled=!1,t.add(u);function m(w,M){if(M===void 0){let k=l.uniforms.uMemory.value.x;M=k>=0&&!a[k]?k:Pu(u,w)}return!Number.isInteger(M)||M<0||M>=Ye||a[M]>0?!1:(a[M]=.001,!0)}function v(w,M){for(let k=0;k<Ye;k++)a[k]>0&&a[k]<1&&(a[k]=M?1:Math.min(1,a[k]+w/.88))}function x(w,M=!1,k){let z=w?.arena?.decoy;(k?.pane??-1)<0&&z&&!z.aborted&&!M?l.uniforms.uReply.value.set(z.pane,z.frame/60):l.uniforms.uReply.value.set(k?.pane??-1,k?.age??0),l.uniforms.uReduced.value=+M,s=w?.blades;let P=s?.theft;o=P&&!P.broken?P.site:w?.cast?.site;let b=l.uniforms.uBlades.value;if(s){let[_,L]=s.lanes,A=R=>R&&!R.broken&&s.time<(R.until??R.at)+.15?R.pane:-1;b.set(A(_),A(L),A(P),Math.min(1,s.time))}else b.set(-1,-1,-1,0);r.set(o?.pane??-1,M||!o?1:K.smoothstep(P?s.time/.32:w.fragment?w.cast.index/12:w.warning.progress/.18,0,1));let T=w?.future,C=T?.stage==="preview"&&T.steps[T.index];l.uniforms.uVision.value.set(C?.site?.id??-1,C?.twin?.id??-1,C?Math.min(1,T.progress*8,8*(1-T.progress)):0),i.update(w);let S=w?.stage==="end"?null:w;f(S?.transit,M,S?.execution),d(S?.execution,M)}function g(){a.fill(0),l.uniforms.uMemory.value.set(-1,0),x(null)}function y(){u.removeFromParent(),u.geometry.dispose(),l.dispose(),i.dispose?.(),f.dispose?.(),d.dispose?.()}return{panes:u,pose:h,breakPane:m,advance:v,duelPanes:x,resetPanes:g,dispose:y}}var Ro=2*Math.PI,A5=`
  varying vec2 vCoord;
  uniform float uPhase;
  uniform float uBreak;
  ${Kt}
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
    ${ie}
  }`;function C5(t){let e=[],n=[];function a(u,f,d=0){return[Math.cos(u)*f,Math.sin(u)*f,d]}function i(u,f,d,p){e.push(...u,...f,...d),n.push(p,p,p)}function r(u,f,d,p,h,m,v){let x=a(p,u-f,d),g=a(p,u+f,d);for(let y=1;y<=v;y++){let w=p+y*h/v,M=a(w,u-f,d),k=a(w,u+f,d);i(x,g,M,m),i(g,k,M,m),x=M,g=k}}function o(u,f,d,p,h){let m=a(u,f-p*.34,h),v=a(u,f+p,h),x=a(u+d/f,f,h),g=a(u-d/f,f,h),y=a(u,f+p*.18,h+.155);i(g,v,y,1),i(v,x,y,2),i(x,m,y,0),i(m,g,y,3)}let s=[5.12,6.64,8.28][t],c=[12,8,4][t];r(s,.083,0,0,Ro,0,224),r(s+.085,.021,.015,0,Ro,2,224),r(s-.23,.019,0,0,Ro,1,224);for(let u=0;u<c;u++){let f=u*Ro/c,d=Ro/c;r(s+.36,.065,.01,f+.037,d-.074,0,48),r(s+.445,.011,.01,f+.037,d-.074,3,48);let p=96/c;for(let m=0;m<p;m++){let v=f+m*d/p;o(v,s+.16,.034,m%3===0?.19:.095,.03)}let h=t===2?2.55:.85;o(f,s+.4,.27,h,.07),o(f,s+.37,.135,h*.76,.25),o(f+d*.5,s-.23,.097,-.53,.15);for(let m of[-1,1]){o(f+m*.05,s+.44,.052,.42,.07);for(let v=0;v<10;v++){let x=v*.1,g=x+.1,y=b=>f+m*(.061+.16*b),w=b=>s+.45+.64*(1-b)*(1-b),M=a(y(x),w(x),.06),k=a(y(g),w(g),.06),z=a(y(x),w(x)-.047,.06),P=a(y(g),w(g)-.047,.06);i(M,k,z,1),i(z,k,P,1)}}}let l=new Qe;return l.setAttribute("position",new ce(e,3)),l.setAttribute("coat",new ce(n,1)),l}function Bm(t,e){let n=new ft;n.position.set(0,7.15,-32),t.add(n);let a=new pe(new Aa(36,36),new de({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vCoord;
      void main(){
        vCoord=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:A5}));a.position.z=-3.3,a.renderOrder=-2,n.add(a);let i=new de({side:ze,uniforms:e,vertexShader:`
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
        ${ie}
      }`}),r=[0,1,2].map(o=>new pe(C5(o),i));return n.add(...r),(o,s)=>{r[0].rotation.set(.19+.11*s,.2*Math.sin(o*.12),o*.043+s*.45),r[1].rotation.set(-.19-.21*s,.42*Math.cos(o*.11),-o*.021-s*.52),r[2].rotation.set(0,.035*Math.sin(o*.087),.019*Math.sin(o*.24)),n.position.y=7.15+s*.55}}var _5=`
  varying vec3 vRay;
  uniform float uPhase;
  uniform float uBreak;
  ${Kt}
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
    ${ie}
  }`;function Em(t,e){let n=new pe(new ur(2,2,2),new de({vertexShader:Ms.vertexShader,fragmentShader:_5,uniforms:e,side:fs,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=2,t.add(n)}var Qn=[-1,1],Wm=Math.PI*2,Da=0,_t=1,Ka=2,Et=3,ki=4,Fr=5,L5=6;function R5(t,e){let n=[],a=[],i=[];function r(u,f,d,p,h,m=1){let v=n.length/3;n.push(...f,...d,...p),a.push(-1,0,u,m,1,0,u,m,h?1:0,1,u,m),i.push(v,v+1,v+2),h&&(n.push(...h),a.push(-1,1,u,m),i.push(v,v+2,v+3))}function o(u,f,d,p){function h(v){let x=Wm*(v+.5)/d,g=Math.cos(x),y=Math.sin(x);return p.map(([w,M])=>[u+M*g,w,f+M*y])}let m=h(0);for(let v=1;v<=d;v++){let x=h(v);for(let g=1;g<p.length;g++){let[,y,w,M]=p[g];y?p[g-1][1]?r(w,m[g-1],x[g-1],x[g],m[g],M):r(w,m[g],x[g],x[g-1]):r(w,m[g-1],x[g-1],x[g])}m=x}}function s(u,f,d){let p=d(0);for(let h=1;h<=f;h++){let m=d(h/f);for(let v=0;v<3;v++){let x=(v+1)%3;r(u,p[v],m[v],m[x],p[x])}p=m}}function c(u,f,d,p,h,m,v,x=0){s(u,v,g=>{let y=Wm*g,w=(k,z)=>[f+k*Math.cos(y),d+k*Math.sin(y),p+z],M=h+x*Math.cos(6*y);return[w(M-m,0),w(M+m,0),w(M,1.7*m)]})}t({shaft:o,rib:s,face:r,ring:c});let l=new He;return l.setAttribute("position",new ce(n,3)),l.setAttribute("surface",new ce(a,4)),l.setAttribute("station",new Ge(new Float32Array(e),4)),l.instanceCount=e.length/4,l.setIndex(i),l}function F5({shaft:t,rib:e}){t(0,0,8,[[-42,0],[-30,.66,Da],[-29,.87,_t],[-26,1.02,Et],[-8,1.42,Ka,4],[-7.6,1.68,_t],[-6.4,1.45,Da],[-2.2,1.72,Ka],[-1.8,2.16,Da],[-1.68,2.25,ki],[-.62,2.47,Da],[-.42,2.56,_t],[-.12,2.56,Et]]);for(let n of Qn){t(n*3.69,0,6,[[-23,0],[-12,.42,Et],[-11,.59,_t],[-2,.47,Ka,3],[-1.75,.65,_t],[-.44,.49,Da],[.04,.52,ki],[.23,.57,_t],[1.95,.36,Ka],[2.1,.47,_t],[5.63,.08,Et],[6.01,.12,_t],[7.15,0,ki]]);for(let a of Qn)e(Da,6,i=>{let r=n*(1.39+i*i*2.28),o=-10+8.4*i,s=a*(1.1-.88*i);return[[r,o,s-.21],[r,o,s+.21],[r+.55*n,o-.69,s]]}),t(n*1.37,1.38*a,4,[[-31,0],[-22,.28,_t],[-6,.34,Et],[-2.2,.52,Ka],[-.37,.69,_t]]),e(_t,6,i=>{let r=-5.2+4.7*i,o=a*(.6+1.38*i*i);return[[n*1.56,r,o],[n*1.85,r,o],[n*1.74,r+.2,o-a*.26]]})}}function D5({shaft:t,rib:e,ring:n}){for(let a of Qn){for(let r of Qn){for(let[o,s,c,l,u]of[[Da,6.67,4.98,.46,0],[Et,6.25,4.6,.15,.2],[Fr,6.06,4.42,.049,.26],[_t,5.69,4.13,.067,.1]])e(o,13,f=>{let d=a*c*(1-f*f),p=r*s*f,h=(m,v)=>[d+a*m*(1-f),p+r*m*f,u+v];return[h(l,-l),h(-l,-l),h(0,l)]});for(let o of[.2,.37,.54,.71]){let s=4.39*(1-o*o),c=6.03*o;e(Et,1,l=>{let u=1+.19*l;return[[a*s*u,r*c*u,.19],[a*(s+.11)*u,r*(c-.09)*u,.1],[a*s*u,r*c*u,-.15]]})}}let i=6.39*a;n(Et,0,i,.38,.67,.066,36),n(Fr,0,i,.39,.39,.036,48,.19),n(ki,0,i,.43,.14,.027,18),t(0,.04,5,[[a*6.87,.31],[a*7.69,.23,_t],[a*9.86,0,Et]]),t(a*4.52,.33,5,[[-1.38,0],[-.26,.27,Et],[0,.42,Fr],[.26,.27,Fr],[1.38,0,Et]])}}function I5({face:t,shaft:e,rib:n,ring:a}){t(L5,[-1.18,-2.69,0],[1.18,-2.69,0],[1.18,2.69,0],[-1.18,2.69,0]);for(let i of Qn){for(let[r,o,s,c]of[[Da,1.3,.09,-.04],[Et,1.24,.058,.04],[Fr,1.15,.026,.065]]){n(r,1,l=>[[i*(o-s),l*3.4-1.7,c],[i*(o+s),l*3.4-1.7,c],[i*o,l*3.4-1.7,c+s*2]]);for(let l of Qn)n(r,8,u=>{let f=1.7+o*u*.84,d=i*o*(1-u*u);return[[d-i*s*(1-u),l*(f-u*s),c],[d+i*s*(1-u),l*(f+u*s),c],[d,l*f,c+2*s]]})}e(i*1.46,0,5,[[-3.68,0],[-2,.14,Et],[-1.76,.23,_t],[1.76,.13,Ka,3],[1.95,.25,_t],[3.36,.04,Et],[5.38,.023,_t]]),a(Et,0,i*2.94,0,.38,.058,28),a(Fr,0,i*2.94,.03,.19,.048,16)}}function B5({shaft:t,rib:e,ring:n}){t(0,0,24,[[-59,0],[-38,2.7,Et],[-36,3.45,_t],[-26,4.1,Ka,2],[-25,5,Da],[-10,5.49,Ka,3],[-7.4,7.3,Da],[-3.05,8.42,Ka],[-2.86,9.03,_t],[-1.53,9.54,Et],[-1.37,9.66,ki],[-.65,9.91,Da],[-.14,10,_t]]);for(let a of Qn){t(a*12.8,0,8,[[-37,0],[-17,1.6,Et],[-16,2.2,_t],[-3,1.83,Ka,3],[-2,2.36,Da],[-1.75,2.4,ki],[1.3,1.72,Et],[9,1.64,Ka,2],[10,1.96,_t],[15,1.36,Ka],[15.25,1.66,Et],[22,.39,Et],[22.62,.64,_t],[32,0,ki]]);for(let i of Qn)t(a*11.66,2.3*i,6,[[-23,0],[-6,.81,Et],[4,.67,Ka,3],[4.32,.91,_t],[9.4,.29,Da],[12.64,0,_t]]),e(Et,9,r=>{let o=a*(4.62+7.81*r*r),s=-29+25*r;return[[o,s,i*1.77],[o,s,i*2.64],[o+a*1.55,s-1,i*1.94]]}),e(i<0?_t:Da,12,r=>{let o=a*12.8*(1-r*r),s=6.4+(14.14+i*1.25)*r;return[[o,s,-.68],[o,s,.68],[o+a*.9*(1-r),s+r*1.63,0]]})}n(_t,0,20.9,1,2,.14,48),n(ki,0,20.9,1,1.12,.052,72,.68),n(Et,0,20.9,1,.36,.09,28)}var Gm=`
  uniform vec4 uTrack;
  uniform vec2 uSignal;
  uniform vec3 uRunner;
  varying vec4 vSurface;
  varying vec3 vWorld;
  varying float vFire;
`,E5=`
  ${Gm}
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
    vWorld = p+vec3(station.x,y,${194}.-d);
    vSurface = surface;
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,W5=`
  ${Gm}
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
    ${ie}
  }`;function Om(t,e){let n=new ft;n.name="Morrow | Pursuit",n.visible=!1,t.add(n);let a={uTrack:{value:new ut},uSignal:{value:new Xt},uRunner:{value:new le},uSky:{value:e}};function i(u,f,d,p){let h=new de({vertexShader:E5,fragmentShader:W5,uniforms:a,defines:{[f]:1},side:ze}),m=new pe(R5(d,p),h);return m.name=u,m.frustumCulled=!1,n.add(m),m}let r=i("Hanging towers","TOWER",F5,[-6,15,1.5,-.3,-6,21,1.5,.4,-6,34.5,1.75,-.5,-6,41.5,1.75,.67,-6,48.5,1.75,.03,-6,65.5,1.75,.34,-6,72.5,1.75,-.57]),o=i("Turning vault","ARCH",D5,[6,13,.18,.14,6,22,.21,.49,6,35,.24,.91,6,44,-.27,.44,6,59,-.24,.18,6,75,-.2,.53]),s=[];for(let[u,f]of[[18,0],[29,1],[39,0],[52,-1],[67,1]])for(let d of Qn)s.push(6+3.25*d,u,d,f===d?1:.72);let c=i("Suspended glass","PORTAL",I5,s);i("Suspended crossing","DAIS",B5,[0,99,0,0]);let l=(u,f)=>{if(n.visible=u?.tier==="hard"&&u.reveal>0&&u.launch<.38&&!u.drop,!n.visible)return;let{d,front:p,clock:h,reveal:m,player:v}=u;r.visible=d<92,o.visible=c.visible=d<95,a.uTrack.value.set(d,p,f?0:h,m),a.uSignal.value.set(u.cut?.at??-1,+!f),a.uRunner.value.set(v.x,v.y+1,v.z)};return l.dispose=()=>{n.removeFromParent();for(let u of n.children)u.geometry?.dispose?.(),u.material?.dispose?.()},l}function G5(){let t=Oe(71809),e=[],n=[],a=[];function i(s,c,l,u,f,d,p){e.push(s,c,l),n.push(u,f,d,p)}function r(s,c,l,u,f){for(let d=0;d<=f;d++){let p=e.length/3;for(let h of[-1,1])i(h,0,0,l+u*d/f,s,c,0);d&&a.push(p-2,p-1,p,p,p-1,p+1)}}r(1,0,0,Math.PI*2,144);for(let s of[-1,1]){r(s,1,-1.3,2.73,88),r(s,2,-1.48,2.41,76);for(let c=0;c<88;c++){let l=c<23,u=l?(c-11)*.115:t()*2.8-1.4,f=t(),d=l?(c%4===3?1.6:.63)+.27*f:.025+.22*f**3,p=l?.085+.084*f:d*.21,h=e.length/3,m=(v,x,g)=>i(v,x,g,u,s,l?3:4,f);m(-d*.79,0,0),m(d*1.21,0,0),m(-d*.43,p,0),m(-d*.33,0,p*.82),m(-d*.32,-p,0),m(-d*.38,0,-p*.82);for(let v=0;v<4;v++){let x=h+2+v,g=h+2+(v+1)%4;a.push(h,x,g,h+1,g,x)}}}let o=new Qe;return o.setAttribute("position",new ce(e,3)),o.setAttribute("orbit",new ce(n,4)),o.setIndex(a),o}var O5=`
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
  }`,q5=`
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
    ${ie}
  }`;function qm(t){let e={value:new le},n={value:0},a=new pe(G5(),new de({uniforms:{uRunner:e,uFlight:n},vertexShader:O5,fragmentShader:q5,side:ze,transparent:!0,depthWrite:!1,forceSinglePass:!0}));a.name="Morrow | Takeoff",a.frustumCulled=a.visible=!1,t.add(a);let i=(r,o)=>{if(!r||r.stage!=="launch"||o){a.visible=!1;return}let{x:s,y:c,z:l}=r.player;a.visible||a.position.set(s,0,194-r.takeoff),a.visible=!0,n.value=r.launch,e.value.set(s,c,l).sub(a.position)};return i.dispose=()=>{a.removeFromParent(),a.geometry.dispose(),a.material.dispose()},i}function U5(){let t=Oe(83041),e=[],n=[],a=[],i=29,r=Array.from({length:i},(l,u)=>(u+t()*.67)*2*Math.PI/i);function o(l,u,f){let d=t(),p=(l[0]+u[0]+f[0])/3,h=(l[1]+u[1]+f[1])/3;for(let m of[l,u,f])e.push(...m,0),n.push(p,h,d);a.push(1,0,0,0,1,0,0,0,1)}let s;for(let l of[.06,.22,.52,.95,1.65,2.6]){let u=r.map(f=>{let d=l*(.81+.38*t()),p=f+.058*(t()-.5);return[d*Math.cos(p),d*Math.sin(p)]});if(s)for(let f=0;f<i;f++){let d=(f+1)%i;o(s[f],u[f],u[d]),o(s[f],u[d],s[d])}s=u}let c=new Qe;return c.setAttribute("position",new ce(e,3)),c.setAttribute("center",new ce(n,3)),c.setAttribute("bary",new ce(a,3)),c}var $5=`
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
  }`,H5=`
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
    ${ie}
  }`;function Um(t){let e={value:0},n=new pe(U5(),new de({vertexShader:$5,fragmentShader:H5,uniforms:{uAge:e},side:ze,transparent:!0,depthWrite:!1}));n.material.forceSinglePass=!0,n.frustumCulled=!1,n.position.set(0,3.6,131),n.scale.setScalar(19),n.visible=!1,t.add(n);let a=(i,r)=>{n.visible=!r&&i?.shattered>0&&i.shattered<1.68,n.visible&&(n.position.z=194-(i.tier==="hard"?-12:63),e.value=i.shattered)};return a.dispose=()=>{n.removeFromParent(),n.geometry.dispose(),n.material.dispose()},a}var lc=40,$m=100,Fo=8*lc,cc=3*$m,Vi=[-1,1],Cn=0,Ia=1,_n=2,Za=3,_u=4,sc=5;function V5(t,e){let n=[],a=[],i=[];function r(l,u,f,d,p,h=1){let m=n.length/3;l===_n&&(h+=m*.618033%.99),n.push(...u,...f,...d),a.push(-1,0,l,h,1,0,l,h,p?1:0,1,l,h),i.push(m,m+1,m+2),p&&(n.push(...p),a.push(-1,1,l,h),i.push(m,m+2,m+3))}function o(l,u,f,d){let p=(h,[m,v])=>{let x=(h+.5)*Math.PI*2/f;return[l+Math.cos(x)*v,m,u+Math.sin(x)*v]};for(let h=0;h<f;h++)for(let m=1;m<d.length;m++){let v=d[m],x=d[m-1],g=p(h,x),y=p(h+1,x),w=p(h+1,v),M=p(h,v);v[1]?x[1]?r(v[2],g,y,w,M,v[3]):r(v[2],w,M,g):r(v[2],g,y,w)}}function s(l,u,f=Cn){let d=u(0);for(let p=1;p<=l;p++){let h=u(p/l);for(let m=0;m<h.length;m++){let v=(m+1)%h.length;r(f,d[m],h[m],h[v],d[v])}d=h}}t({shaft:o,rib:s,face:r});let c=new He;return c.setAttribute("position",new ce(n,3)),c.setAttribute("surface",new ce(a,4)),c.setAttribute("path",new Ge(new Float32Array(e),4)),c.instanceCount=e.length/4,c.setIndex(i),c}function N5({shaft:t,rib:e}){t(0,0,8,[[-66,0],[-47,2.1,Za],[-44,2.5,Ia],[-27,3.1,_n,3],[-26,3.6,Cn],[-25.6,3.6,Ia],[-24,2.9,Cn],[-7,2.8,_n,2],[-6.5,3.4,Ia],[-5.4,2.4,Cn],[4,2.1,_n],[4.4,2.5,Ia],[15,.68,Za],[15.5,.91,_u],[26,0,Za]]);for(let n of Vi){for(let a of Vi)t(n*1.95,a*1.95,4,[[-27,.61],[-6,.57,Cn],[-5,.83,Ia],[1,.46,_n],[10,0,Za]]);for(let a of[!1,!0])e(a?6:10,i=>{let r=n*(1+(lc*.5-1)*i*i),o=-26+(a?22:28)*i,s=a?.24:1.32;return[[-s,o,r],[s,o,r],[0,o+s*1.9,r-n*s*(1-i)]]},a?Ia:Cn);t(0,11*n,4,[[-9,0],[-6,.38,Ia],[.6,.28,Cn],[5,0,Za]])}for(let n of Vi)e(6,a=>{let i=1+a*14,r=-3-25*a*a;return[[i,r,n*1.5-.55],[i,r,n*1.5+.55],[i+1,r+1.1,n*1.5]]});t(15,0,5,[[-55,0],[-29,2.8,Za],[-26,2.8,Ia],[-12,1.4,_n,2],[-1,0,Za]])}function Y5({shaft:t}){t(0,0,6,[[-46,0],[-28,3.2,Za],[-23,3.7,Ia],[1,3,_n,4],[2,3.5,Cn],[3,2.4,Ia],[14,.6,Za],[21,0,_u]]),t(-2.4,2.4,4,[[-26,1.35],[-7,1,_n,3],[7,0,Za]])}function X5({shaft:t,rib:e}){for(let n of Vi){t(33*n,0,8,[[-72,0],[-39,4.8,Za],[-38,5.4,Ia],[-35,4.6,Cn],[17,4.1,_n,5],[18,5,Ia],[35,2.5,_n,2],[61,0,Za]]);for(let a of Vi){for(let i of[!1,!0])e(16,r=>{let o=n*33*(1-r*r),s=a*((i?46:37)*r-2),c=i?1.9:.4;return[[o,s,-c],[o,s,c],[o+n*c*(1-r),s+a*c*1.65,0]]},i?Cn:_u);for(let i of[14,19,24,29]){let r=Math.sqrt(1-i/33)*37-3;t(n*i,0,4,[[a*r,.42],[a*(r+8),.52,Ia],[a*(r+16),0,Za]])}}}for(let n of Vi)for(let a of[4.8,4,3,1.6])e(28,i=>{let r=i*Math.PI*2,o=Math.cos(r),s=Math.sin(r),c=a===4?3+1.5*Math.cos(7*r):a===3?3-1.5*Math.cos(7*r):a;return[[o*c,s*c+39*n,-.13],[o*c,s*c+39*n,.13],[o*(c+.2),s*(c+.2)+39*n,0]]},Ia)}function K5({face:t}){let e=[-.55,-.5,0],n=[.27,-1,.15],a=[.26,1,0],i=[0,.4,.39];t(sc,e,n,a),t(sc,e,a,i),t(sc,e,i,n),t(sc,n,i,a)}var Z5=`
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
      const vec2 span = vec2(${cc}.0,${Fo}.0);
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
  }`,J5=`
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
    ${ie}
  }`;function Hm(t,e){let n=new ft;n.name="Morrow | Vault",n.visible=!1;let a={uTravel:{value:new le},uRoll:{value:new Xt(1,0)},uTime:{value:0},uPhase:{value:0},uLight:{value:0},uRetreat:{value:0}},i=Oe(729703),r=[],o=[],s=[];for(let l of Vi){for(let u of[-1,0,1])for(let f=0;f<Fo/lc;f++)r.push(24*l,u*$m-2,f*lc+7,1);for(let u=0;u<96;u++){let f=36+i()**1.55*72,d=(.55+i()*1.2)*(i()<.32?-1:1);o.push(f*l,i()*cc,i()*Fo,d)}for(let u=0;u<232;u++)s.push(l*(23+i()*16),i()*cc,i()*Fo,.04+i()**5*.85)}function c(l,u,f,d={}){let p=e?.(a,d,cc,Fo)??new de({vertexShader:Z5,fragmentShader:J5,uniforms:a,defines:d,side:ze}),h=new pe(V5(u,f),p);h.name=l,h.frustumCulled=!1,n.add(h)}return c("Flying buttresses",N5,r),c("Suspended city",Y5,o),c("Axial rose",X5,[0,0,-82,1,0,0,93,1],{PORTAL:1}),c("Falling stone",K5,s,{DEBRIS:1}),t.add(n),{root:n,update({x:l=0,z:u=0,drop:f=0,twist:d=0,light:p=1,phase:h=0,time:m=0,reduced:v=!1,retreat:x=0}){n.visible=p>0,a.uLight.value=p,a.uRetreat.value=v?0:x,a.uPhase.value=h,a.uTime.value=v?0:m,a.uTravel.value.set(Math.max(-1,Math.min(1,l)),u,f),a.uRoll.value.set(Math.cos(d),Math.sin(d))},dispose(){n.removeFromParent();for(let l of n.children)l.geometry.dispose(),l.material.dispose()}}}function Q5(){let t=Oe(36151),e=[],n=[],a=[],i=[],r=[[1,0],[0,1],[0,0]];function o(c,l,u,f,d){let p=Math.PI*2/c;for(let h=0;h<c;++h){let g=function(w,M,k){let z=(w[0]+M[0]+k[0])/3,P=(w[1]+M[1]+k[1])/3,b=t();[w,M,k].forEach(([T,C],S)=>{e.push(T,C,0),n.push(z,P,b,l),a.push(T*x-C*v,T*v+C*x),i.push(...r[S])})},m=p*h,v=Math.cos(m),x=Math.sin(m),y;for(let w=0;w<u.length;w++){let M=[];for(let k=0;k<=f;k++){let z=k>0&&k<f,P=z?(t()-.5)*.72:0,b=m+(p-d)*((k+P)/f-.5),T=u[w]+(z&&w&&w+1<u.length?(t()-.5)*.073:0);if(M.push([T*Math.cos(b),T*Math.sin(b)]),!k||!y)continue;let[C,S]=[y[k-1],y[k]],[_,L]=[M[k-1],M[k]];t()<.5?(u[w-1]&&g(C,S,L),g(C,L,_)):(u[w-1]&&g(C,S,_),g(S,L,_))}y=M}}}o(12,0,[0,.195,.32,.49,.7,.86,1.015],5,0),o(24,1,[1.044,1.128,1.215],4,.016),o(24,2,[1.247,1.392,1.64],3,.008);let s=new Qe;return s.setAttribute("position",new ce(e,3)),s.setAttribute("cut",new ce(n,4)),s.setAttribute("petal",new ce(a,2)),s.setAttribute("edge",new ce(i,2)),s}var j5=`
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
  }`,ew=`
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
    ${ie}
  }`;function Vm(t,e){let n={uTime:{value:0},uAge:{value:-1},uMotion:{value:1},uArmed:{value:0},uFade:{value:0}},a=e?.(n)??new de({uniforms:n,vertexShader:j5,fragmentShader:ew,side:ze,transparent:!0,depthWrite:!1});a.forceSinglePass=!0;let i=new pe(Q5(),a);i.name="Morrow descent mirror",i.rotation.x=-Math.PI/2,i.scale.setScalar(8.5),i.frustumCulled=!1,i.visible=!1,t.add(i);let r=0;function o(c,l,u,f,d,p){if(i.visible=l!=null&&l<45&&l>-12&&f<.75,!i.visible){r=0;return}if(f<0)r=l;else if(r>0){let x=Math.min(.16,r*.014);l+=r*(1-K.smoothstep(f,0,x)),f=Math.max(0,f-x*.82)}i.position.set(c.x,c.y-l,c.z-.45*l),n.uTime.value=p?0:d,n.uMotion.value=p?0:1,n.uArmed.value=u||f>=0?1:0,n.uAge.value=f;let h=1-K.smoothstep(l,35,45),m=K.smoothstep(l,-11,-2),v=1-K.smoothstep(f,.02,p?.17:.66);n.uFade.value=h*m*v}function s(){i.removeFromParent(),i.geometry.dispose(),a.dispose()}return{update:o,dispose:s}}function Nm(t=!1){let e=[],n=[],a=[],i=Oe(9921);function r(s,c,l,u,f){let d=(s[0]+c[0]+l[0])/3,p=(s[1]+c[1]+l[1])/3,h=i();for(let m of[s,c,l])e.push(m[0],m[1]-194,0),n.push(d,p,h),a.push(u,f)}if(t)for(let[s,c,l]of[[-73,0,0],[0,24,-1],[31,52,-1],[62,88,-1],[0,88,1],[88,128,0]]){let u;for(let f=s;f<=c;f++){let d=l?Bs(f):0,p=l?Rl(f):Fl(f),h=l?l*Math.max(0,d-p):-p,m=l?l*(d+p):p,v=[],x=l?5:10;for(let g=0;g<=x;g++){let y=(g+(g&&g<x?.3*(i()-.5):0))/x;if(v.push([h+(m-h)*y,f]),!u||!g)continue;let w=[u[g-1],u[g],v[g],v[g-1]],M=[w.reduce((k,z)=>k+z[0]*.25,0),f-.7+.4*i()];for(let k=0;k<4;k++)r(w[k],w[(k+1)%4],M,s,c)}u=v}}else for(let[s,c]of nn){let l;for(let u=s;u<=c;u++){let f=[];for(let d=0;d<=5;d++){let p=Dl(u),h=d===0||d===5||d===2||d===3,m=d<3?-1:1,v=[p,(p+gt.inner)*.5,gt.inner,gt.inner,(p+gt.inner)*.5,p][d],x=u===gt.from||u===gt.to||u===s||u===c;if(f.push([m*v+(h?0:(i()-.5)*.46),u+(x||h?0:(i()-.5)*.58)]),l&&d){let g=[l[d-1],l[d],f[d],f[d-1]],w=[g.reduce((M,k)=>M+k[0]*.25,0)+(i()-.5)*.18,u-.64+i()*.28];for(let M=0;M<4;M++)r(g[M],g[(M+1)%4],w,s,c)}}l=f}}let o=new Qe;return o.setAttribute("position",new ce(e,3)),o.setAttribute("pivot",new ce(n,3)),o.setAttribute("panel",new ce(a,2)),o}var Km=`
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
`,Ym=`
  ${Km}
  attribute vec3 pivot;
  attribute vec2 panel;
  uniform mat4 textureMatrix;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    float seed = pivot.z;
    float d = position.y+${194}.;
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
    if (uHunt.x<.5 && pivot.y > ${gt.from}. && pivot.y < ${gt.to}. && abs(pivot.x) < ${gt.inner}) {
      float split = uRoad.x-73.-.27*(pivot.y-${gt.from}.)+seed;
      detach = max(detach,split*.27);
    }
    vec3 p = position;
    vec2 mid = vec2(pivot.x,pivot.y-${194}.);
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
  }`,Xm=`
  ${Km}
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
    float dist = ${194}.-vPoint.z;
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
    if (uHunt.x<.5 && vRoad.y > ${gt.from-6}. && vRoad.y < ${gt.to+6}.) {
      float x = abs(vRoad.x);
      float ends = max(${gt.from}.-vRoad.y,vRoad.y-${gt.to}.);
      float seam = abs(max(ends,${gt.inner}-x));
      float rim = exp(-seam*7.)*(1.-smoothstep(1.1,1.55,x));
      float tear = crack(vec2(vRoad.x,mod(vRoad.y,5.)-2.5),6.);
      float trace = abs(x-2.2+.21*sin(vRoad.y*.8));
      float arrow = exp(-abs(vRoad.y-86.1+.96*abs(x-2.2))*14.);
      float tip = arrow*(1.-smoothstep(.47,.81,abs(x-2.2)));
      float glint = exp(-trace*3.)*exp(-abs(vRoad.y-uRoad.x-5.)*.75);
      c += smoothstep(71.,79.,uRoad.x)*mix(cold,warm,.71)*(tip*2.6+rim*(.32+1.6*tear)+.27*glint);
    }
    if (vRoad.y > ${ba-3}.) {
      vec2 q = vRoad-vec2(0.,${ba+4}.);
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
    ${ie}
  }`;function Zm(t,e,n,a,i){let r=new ft;t.add(r);let o={value:0},s={uPlayer:n.uPlayer,uCracks:a.floor.material.uniforms.uCracks,uSky:{value:i},uBreach:{value:new le},uHunt:{value:new ut},uRoad:{value:new le},uRace:{value:new le},uSlash:{value:new ut}},c=l(r);function l(g){let y=new pe(Nm(),new de({vertexShader:Ym,fragmentShader:Xm,uniforms:{...s,textureMatrix:{value:new Je}},defines:{STATIC_MIRROR:1},side:ze}));return y.rotation.x=-Math.PI/2,y.position.y=Ee,g.add(y),y}let u={vertexShader:Ym,fragmentShader:Xm,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new Je}}},d=wr(c,{shader:u,uniforms:s,clock:o,rate:1,width:1152,height:1152,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));d.material.side=ze,d.renderOrder=-2;let p=c.geometry,h,m={value:0},v=new pe(new ur(2.55,.075,80),new de({uniforms:{uSky:{value:i},uRoad:s.uRoad,uGallery:m},vertexShader:`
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
        gl_FragColor=vec4(c*.28+vec3(.009,.017,.029)*(.6+f),.86*max(uGallery,uRoad.z)*(1.-smoothstep(${ba-8}.,${ba}.,uRoad.x)));
        ${ie}
      }`,transparent:!0,depthWrite:!1}));v.position.set(-4.35,5.69,94),r.add(v);let x=(g,y)=>{if(r.visible=!!g&&g.drop===0&&g.launch<.35,!r.visible)return;o.value++;let w=g.tier==="hard";d.geometry=w?h??=Nm(!0):p,m.value=w&&g.opening&&!g.opening.done?g.opening.boss.opacity:0,v.visible=w?g.d<-35:g.reveal>0&&g.d<ba,v.position.set(w?-2.35:-4.35,w?5.29:5.69,194-(w?-39:100));let M=g.cut??g.threat,k=g.threat?g.threat.remaining/1.36:M?(M.at-g.d)/10:0;s.uHunt.value.set(+w,g.radius??15,k,y?0:g.clock),s.uBreach.value.set(g.breach?.x??0,g.breach?.d??-100,g.breach?g.clock-g.breach.at:0),w?s.uSlash.value.set(M?.x??0,M&&!M.resolved?M.at:-100,g.threat?1.47:1.55,0):s.uSlash.value.set(M?.x??0,M?.at??-20,M?.returnX??0,M?.returnX!=null?M.at+6:-20),s.uRoad.value.set(g.d,g.front,g.reveal),s.uRace.value.set((w?-26:49)-14*g.shattered,g.shattered<0?0:1-W(g.shattered,.6,1.6),+y)};return x.dispose=()=>{r.removeFromParent(),d!==c&&(d.dispose?.(),d.material?.dispose?.()),c.material.dispose(),p.dispose(),h?.dispose(),v.geometry.dispose(),v.material.dispose()},x}var tw=`
  uniform float uTime;
  uniform float uInversion;
  uniform vec4 uTransit;
  ${oc}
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
  }`,aw=`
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
    ${ie}
  }`;function Jm(t,e,n,a){let i=Oe(33163),r=[];for(let p=0;p<1080;p++)r.push(i()*Math.PI*2,15+i()**2*25,i(),i());let o=new He,s=[-.94,-.41,0],c=[.6,-.78,0],l=[.21,1,0],u=[.15,0,.85];o.setAttribute("position",new ce([...s,...c,...l,...s,...l,...u,...s,...u,...c,...c,...u,...l],3)),o.setAttribute("path",new Ge(new Float32Array(r),4)),o.instanceCount=r.length/4;let f=new pe(o,a??new de({vertexShader:tw,fragmentShader:aw,side:ze,uniforms:{...e,uSky:{value:n}}}));f.name="Inverted glass",f.frustumCulled=!1,f.visible=!1,t.add(f);let d=(p,h=0)=>{f.visible=e.uInversion.value>.02&&h<1};return d.dispose=()=>{f.removeFromParent(),o.dispose(),f.material.dispose()},d}function Qm(t,e){t.value.set(e?.x??100,e?.y??0,e?.z??100)}function nw(t){t.environmentIntensity=.63;let e=new co(16764296,3.6);e.position.set(-9,14,-17);let n=new co(13100543,2.6);n.position.set(4,8,9),t.add(e,n,new ws(11198463,6258324,1.3))}function jm(t){t&&(t.removeFromParent(),t.traverse(e=>{e.isReflector&&e.dispose?.(),e.geometry?.dispose?.(),Array.isArray(e.material)?e.material.forEach(n=>n?.dispose?.()):e.material?.dispose?.()}))}function e0(t,e,n,a={}){let i=new ft,r={uTransit:{value:new ut(0,0,0,-1)},uDuel:{value:new ut(0,0,1,0)},uHorizon:{value:0},uShadow:{value:0},uTime:{value:0},uPhase:{value:0},uBreak:{value:0},uInversion:{value:0},uRoll:{value:new zd},uStrike:{value:new Xt},uNoise:{value:yp()},uSource:{value:new le(0,4.4,-17)},uPlayer:{value:new le(100,0,100)},uImage:{value:new le(100,0,100)}},o;n?X1(i,r):(Em(i,r),H1(i,r),o=Bm(i,r),o(0,0));let s=sm(i,r,n),c=nm(i,r,n),l=xl(e,i,256);t.environment=l.texture,t.add(i);let u=n?K1(t,r.uSource.value):nw(t),f=n&&Im(t,r,l.texture);n||km(t,r,l.texture);let d=n?Jm(t,r,l.texture):O1(t,r,l.texture),p=!1,h=n&&lm(t,r,l.texture),m=new ft,v=n?gh(m,r,Ee):null,x=xm(t,e,r,l.texture,n),g=x.floor.material.uniforms.uCracks,y=n&&fm(t,r,g);function w(O,U,q){n&&(f.duelPanes(O,U,q),p=!!O?.future,h(O?.future,U),y(O?.future,U))}n&&t.add(m);let M=n&&Hm(m),k=n&&zm(t,f.panes,x.floor,x.backing,{hidden:[s,M?.root]}),z=i.getObjectByName("Mirror cloister"),P=new le,b={x:0,y:0,z:0},T={x:0,z:0,drop:0,twist:0,retreat:0,light:0,time:0,phase:0,reduced:!1},C=!1,S,_,L,A,R,F,D=0,I=0,G=null,H={cleared:!0};function Z(){S&&(S.dispose?.(),S=null),L&&(L.dispose?.(),L=null),_&&(_.dispose?.(),_=null),A&&(A.dispose?.(),A=null),R&&(R.dispose?.(),R=null),F&&(F.dispose?.(),F=null)}function N(O){if(O==null)return;let U=typeof O=="string"?O:O<=.55?"low":O<=.82?"medium":"high";x.setQuality?.(U),k?.setQuality?.(U)}a?.quality&&N(a.quality);function B(){let O=xl(e,i,256),U=l;l=O,t.environment=l.texture,t.traverse(q=>{let Q=q.material?.uniforms?.uSky;Q&&Q.value===U.texture&&(Q.value=l.texture)}),U.dispose(),k?.invalidate?.()}function Y(O=0,U=!1,q,Q=0){r.uHorizon.value=Q;let he=K.clamp(O,0,1),ne=U?0:he,X=1-.977*W(ne,.27,.84);r.uDuel.value.set(he,ne,X,W(he,.45,.99)),v?.(q,U)}function J(O){if(O&&(G=O),S)return;S=Dh(m,e,r,x,l.texture,M);let U=O??G;U&&e.compileAsync&&e.compileAsync(m,U,t)}function E(O,U,q,Q,he,ne,X,re){let we=r.uInversion.value,Te=W(he,.04,1),De=Q?.drop??0,fe=Q?.landed??-1,ue=W(fe,.05,1.95),Pe=(Q?.reveal??0)*(1-ue);I=re??(X?Math.min(1,I+U*.77):0),he===0?D=0:ne||(D+=U*Te*(2.5+we*5));let Re=r.uDuel.value,$e=(Pe||Te*(.95-.5*we))*(1-I)*(1-W(Re.x,.09,.62)),me=Q?.tier==="nightmare";me&&J();let Me=S?.(me?Q:null,ne);if(me){_?.(null,ne),L?.(null,ne),R?.(null,ne),F?.(null,ne),A?.update(q,null,!1,-1,O,ne);let V=Q.beat==="arrival"||Q.beat==="rise";f.panes.visible=s.visible=z.visible=Me&&!V,V&&(r.uTransit.value.z=W(Q.opening?.fade??0,0,.24),r.uHorizon.value=Q.beat==="arrival"?Q.opening?.fade??0:0),c(!1),u(0,Me?null:q);return}!Q&&(L||_||A||R||F||S)&&Z(),Q&&!L&&(L=Zm(t,e,r,x,l.texture),A=Vm(t),R=Um(t),F=qm(t));let Le=Q?.tier==="hard";if(Le&&!_&&(_=Om(t,l.texture)),_?.(Q,ne),x.steps.pursuit.value=+Le,L?.(Q,ne),R?.(Q,ne),F?.(Q,ne),A){let V=q;Le&&Q.gate!=null&&(b.x=0,b.y=q.y,b.z=q.z,V=b),A.update(V,Q?.gate,Q?.gateReady,Q?.through,O,ne)}let Ne=Q?.stage==="launch"?Math.sin(Math.PI*Q.launch):0,$=Le&&!ne?.44*W(Q.d,-35,-5)-.78*W(Q.d,0,56)+.34*W(Q.d,58,93):0,ge=Q?De:-D-51*Te-152*we;if(M&&(T.x=Q?q.x:0,T.z=Q?q.z:0,T.drop=ne?0:ge,T.twist=ne?Math.PI*we:Math.PI*we+.24*Math.sin(.05*ge)*Pe+.24*Ne+$,T.retreat=W(Re.y,0,.64),T.light=$e,T.time=O,T.phase=he,T.reduced=ne,M.update(T)),f.panes.visible=(!Q||fe>=0)&&I<1&&Re.x<.76,s.visible=!p&&!Q&&we===0&&I<1,z.visible=(!Q||fe>=0)&&I<1&&Re.x<.7,c(we>0&&z.visible),x.floor.visible=!Q||De>4,x.floor.position.y=x.backing.position.y=Ee+(Q?De-135:0),r.uTransit.value.set(Pe,Te,I,fe),Q){let V=q.z-36;r.uSource.value.lerp(P.set(-1.5*Pe,6+Pe*3+Ne*5,V),1-ue)}u(we,Q?q:null,Re.w)}return{prepareNightmare:J,finalDuel:Y,reflect:n?(O,U,q)=>{G=U,f.panes.visible&&(f.pose(r.uTime.value,r.uPhase.value,r.uPlayer.value,U),k(O,U,q))}:void 0,breakPane:(O,U)=>n&&f.breakPane(O,U),duelPanes:w,setQuality:N,restoreReflections:B,resetPanes(){C=!1,D=0,I=0,r.uStrike.value.set(0,0),Y(),n&&f.resetPanes(),w(null,!0),k?.invalidate?.()},dispose(){Z(),k?.dispose?.(),x.dispose?.(),f?.dispose?.(),h?.dispose?.(),y?.dispose?.(),v?.dispose?.(),M?.dispose?.(),d?.dispose?.(),jm(i),jm(m),t.environment===l.texture&&(t.environment=null),l.dispose(),r.uNoise.value?.dispose?.()},uniforms:r,cracks:g,steps:x.steps,update(O,U,q,Q,he,ne,X,re,we=!1,Te,De=!1,fe){o?.(O,U),r.uTime.value=O,r.uPhase.value=U,r.uBreak.value=q,Qm(r.uPlayer,Q),Qm(r.uImage,he),n&&(f.advance(ne,we),b1(r,U),E(O,ne,Q,Te,U,we,De,fe),C||r.uStrike.value.set(he?.x??0,he?.z??0),C=U>=1.06),d(U,Math.max(I,W(r.uDuel.value.x,.55,.84))),x.update(ne,X,Te?H:re,we)}}}var Dr=0,Ni=1,Ir=2,Io=3,Yi=4,Do=28,uc=Do*2,iw=Do-1,Lu=8,Ru=6,rw=10,ow=12,t0=[.185,.18,.2,.22,.21],sw=[.2,.22,.25,.28,.26],cw=[.34,.38],lw=1/75,Ht=t=>Number.isFinite(t),a0=t=>!!t&&Ht(t.x)&&Ht(t.y)&&Ht(t.z);function fc(t,e,n){let a=t?.cast?.move;if(a?.mirrorExit===!0)return Yi;let i=t?.airPursuit?.active,r=!!i&&(i.stage!=="evasiveLand"||(e?.y??0)>.2);if(t?.aerial||r||a?.airPursuit||a?.airborne||a?.air||(e?.y??0)>.35)return Ir;if(t?.stage==="ward"||a?.id==="counter"||a?.native==="riposte")return Ni;if(n?.length)for(let o=0;o<n.length;o++){let s=n[o];if(s.kind==="parry")return Ni;if(s.kind==="morrow"){if(s.cue==="deflect"||s.cue==="turnblade"||s.cue==="brace"||s.cue==="airReverse")return Ni;if(s.cue==="slam"||s.cue==="airDraw"||s.cue==="airLand"||s.cue==="airCrash")return Ir;if(s.cue==="egress")return Yi}}return a?.heavy||a?.fullLunge||a?.comboRole==="guardBreak"||a?.comboRole==="wideFinish"||t?.execution||t?.final||t?.blades?.theft?Io:Dr}var n0=`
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
`,uw=`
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
`,fw=n0+`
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
    float above = smoothstep(${Ee.toFixed(4)}, ${(Ee+.06).toFixed(4)}, vWorld.y);
    float body = veil + .68 * lip + .48 * prow + .38 * streaks + .22 * chromaEdge;
    float alpha = tailFade * tipMask * above * power * mix(1., .52, uReduced) * min(.60, body);
    if (alpha <= .003) discard;
    gl_FragColor = vec4(col, alpha);
    ${ie}
  }
`,dw=`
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
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, ${(Ee+.004).toFixed(4)}, p.y, 1.);
  }
`,pw=n0+`
  uniform float uReduced;
  varying vec2 vLocal;
  varying vec2 vWorldXZ;
  varying vec4 vMeta;
  void main() {
    if (dot(vWorldXZ, vWorldXZ) > ${(Ue*Ue).toFixed(2)}) discard;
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
    ${ie}
  }
`,hw=`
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
`,mw=`
  varying vec4 vBand;
  varying float vFade;
  varying float vY;

  float line(float d, float w) {
    float aa = min(.2, .6 * fwidth(d));
    return 1. - smoothstep(max(0., w - aa), w + aa, abs(d));
  }

  void main() {
    float u = vBand.x, d = vBand.y, age = vBand.z, mode = vBand.w;
    if (vFade <= .001 || vY < ${(Ee+.01).toFixed(4)}) discard;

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
    ${ie}
  }
`;function vw(){let t=new Qe,e=new Float32Array(uc*3),n=new Float32Array(uc*4),a=new Float32Array(uc*4),i=new Uint16Array(iw*6);return t.setAttribute("position",new qn(e,3).setUsage(et)),t.setAttribute("wakeData",new qn(n,4).setUsage(et)),t.setAttribute("wakeFlow",new qn(a,4).setUsage(et)),t.setIndex(new qn(i,1).setUsage(et)),t.setDrawRange(0,0),t}function gw(){let t=new He;return t.setAttribute("position",new ce([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),t.setIndex([0,1,2,2,3,0]),t.setAttribute("stamp",new Ge(new Float32Array(Lu*4),4).setUsage(et)),t.setAttribute("axis",new Ge(new Float32Array(Lu*4),4).setUsage(et)),t.instanceCount=0,t}function xw(){let t=new He,e=[],n=[];for(let a=0;a<rw;a++){let i=a===0?ow:5;for(let r=0;r<=i;r++){let o=e.length/3;e.push(r/i,-1,a,r/i,1,a),r&&n.push(o-2,o-1,o,o,o-1,o+1)}}return t.setIndex(n),t.setAttribute("position",new ce(e,3)),t.setAttribute("origin",new Ge(new Float32Array(Ru*4),4).setUsage(et)),t.setAttribute("travel",new Ge(new Float32Array(Ru*4),4).setUsage(et)),t.instanceCount=0,t}function i0(t){let e={value:0},n=vw(),a=new de({vertexShader:uw,fragmentShader:fw,uniforms:{uReduced:e},side:ze,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Rt}),i=new pe(n,a);i.name="Morrow blade wake",i.frustumCulled=!1,i.renderOrder=17;let r=gw(),o=new de({vertexShader:dw,fragmentShader:pw,uniforms:{uReduced:e},transparent:!0,depthWrite:!1,blending:Rt}),s=new pe(r,o);s.name="Morrow blade floor sheen",s.frustumCulled=!1,s.renderOrder=1;let c=xw(),l=new de({vertexShader:hw,fragmentShader:mw,uniforms:{uReduced:e},side:ze,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Rt}),u=new pe(c,l);u.name="Morrow mirror streak",u.frustumCulled=!1,u.renderOrder=16,t.add(s,u,i);let f=Array.from({length:Do},()=>({bx:0,by:0,bz:0,tx:0,ty:0,tz:0,dx:0,dy:0,dz:1,age:1,life:.185,style:Dr,intensity:0,arc:0,stroke:0,seq:0})),d=0,p=0,h=0,m=.185,v=!1,x=0,g=0,y=!1,w=!1,M=0,k=null,z=null,P=null,b=null,T=null,C=new le,S=new le,_=new le,L=new le,A=new le,R=new le,F=new le,D=new le,I=new le,G=new le,H=r.attributes.stamp,Z=r.attributes.axis,N=1,B=c.attributes.origin,Y=c.attributes.travel,J=null,E=!1,O=!1,U=null,q=Dr,Q=1,he=0,ne=me=>Number.isInteger(me)&&me>=0&&me<Ye;function X(){v&&(v=!1,h++),w=!1,g=0}function re(me,Me,Le,Ne,$,ge,V,xe,ye,Ae,ve,Ze,be=0){if(d===Do){let nt=f.shift();f.push(nt),d--}let _e=f[d++];_e.bx=me,_e.by=Me,_e.bz=Le,_e.tx=Ne,_e.ty=$,_e.tz=ge,_e.dx=V,_e.dy=xe,_e.dz=ye,_e.age=be,_e.life=Ze,_e.style=Ae,_e.intensity=ve,_e.arc=x,_e.stroke=h,_e.seq=++p}function we(me,Me,Le,Ne,$,ge,V){let xe=Math.hypot(Le,Ne),ye=xe>1e-4?Le/xe:0,Ae=xe>1e-4?Ne/xe:1;r.instanceCount===Lu&&(H.array.copyWithin(0,4),Z.array.copyWithin(0,4),r.instanceCount--);let ve=r.instanceCount++;H.setXYZW(ve,me,Me,0,ge),Z.setXYZW(ve,ye,Ae,$,V)}function Te(me,Me,Le,Ne,$,ge,V,xe){let ye=Math.hypot(Ne,$,ge);if(ye<1e-4||V<.2)return;c.instanceCount===Ru&&(B.array.copyWithin(0,4),Y.array.copyWithin(0,4),c.instanceCount--);let Ae=c.instanceCount++;B.setXYZW(Ae,me,Me,Le,0),Y.setXYZW(Ae,Ne/ye,$/ye,ge/ye,xe?-V:V)}function De(me,Me,Le){let Ne=Ht(me?.x)?me.x:0,$=Ht(me?.z)?me.z:0,ge=ne(Me)?Xe(Me):null,V=Le??ge,xe=0,ye=0,Ae=0;if(V&&Ht(V.x)&&Ht(V.z)&&(xe=V.x-Ne,ye=V.z-$,Ae=Math.hypot(xe,ye)),Ae<.15)if(ge&&Ht(ge.yaw))xe=-Math.sin(ge.yaw),ye=-Math.cos(ge.yaw),Ae=2.4;else{let nt=Ht(me?.yaw)?me.yaw:0;xe=Math.sin(nt),ye=Math.cos(nt),Ae=3.2}let ve=Math.hypot(xe,ye),Ze=ve>1e-4?xe/ve:0,be=ve>1e-4?ye/ve:1,_e=K.clamp(Ae,1.4,5.4);Te(Ne,Math.max(0,me?.y??0),$,Ze,0,be,_e,!1),we(Ne+Ze*(_e*.45),$+be*(_e*.45),Ze,be,Math.min(2.8,_e*.55),Ni,.78)}function fe(me,Me,Le,Ne){let $=ne(Me)?Xe(Me):null,ge=Ht(Le?.x)?Le.x:$?$.x:Ht(me?.x)?me.x:0,V=Ht(Le?.z)?Le.z:$?$.z:Ht(me?.z)?me.z:0,xe=Ht(Ne)?Ne:$?$.yaw:Ht(me?.yaw)?me.yaw:0,ye=Math.sin(xe),Ae=Math.cos(xe);Te(ge,Math.max(0,me?.y??0),V,ye,0,Ae,3.8,!0),we(ge+ye*1.4,V+Ae*1.4,ye,Ae,2.1,Yi,.88)}function ue(){d=0,p=0,h=0,m=t0[Dr],v=!1,x=0,g=0,y=!1,w=!1,M=0,k=null,z=null,P=null,b=null,T=null,N=1,J=null,E=!1,O=!1,U=null,q=Dr,Q=1,he=0,n.attributes.wakeData.array.fill(0),n.setDrawRange(0,0),i.visible=!1,r.instanceCount=0,s.visible=!1,c.instanceCount=0,u.visible=!1}function Pe(){let me=n.attributes.wakeData.array;if(d<2){for(let ge=0;ge<uc;ge++)me[ge*4+3]=0;n.setDrawRange(0,0),i.visible=!1;return}let Me=n.attributes.position.array,Le=n.attributes.wakeFlow.array,Ne=n.index.array;for(let ge=0;ge<d;ge++){let V=f[ge],xe=ge*2,ye=xe+1,Ae=xe*3,ve=ye*3,Ze=xe*4,be=ye*4,_e=.34+.62*Math.pow(V.age,1.35),nt=V.bx+(V.tx-V.bx)*_e,Ot=V.by+(V.ty-V.by)*_e,Ie=V.bz+(V.tz-V.bz)*_e;Me[Ae]=nt,Me[Ae+1]=Ot,Me[Ae+2]=Ie,Me[ve]=V.tx,Me[ve+1]=V.ty,Me[ve+2]=V.tz,me[Ze]=V.age,me[Ze+1]=0,me[Ze+2]=V.style,me[Ze+3]=V.intensity,me[be]=V.age,me[be+1]=1,me[be+2]=V.style,me[be+3]=V.intensity,Le[Ze]=V.dx,Le[Ze+1]=V.dy,Le[Ze+2]=V.dz,Le[Ze+3]=V.arc,Le[be]=V.dx,Le[be+1]=V.dy,Le[be+2]=V.dz,Le[be+3]=V.arc}for(let ge=d;ge<Do;ge++){let V=ge*8;me[V+3]=0,me[V+7]=0}let $=0;for(let ge=0;ge<d-1;ge++){let V=f[ge],xe=f[ge+1];if(V.stroke!==xe.stroke||xe.seq!==V.seq+1)continue;let ye=ge*2,Ae=ye+1,ve=ye+2,Ze=ye+3,be=ye*3,_e=Ae*3,nt=ve*3,Ot=Ze*3,Ie=Me[be],We=Me[be+1],Wt=Me[be+2],pt=Me[_e],Dt=Me[_e+1],qt=Me[_e+2],zt=Me[nt],oi=Me[nt+1],si=Me[nt+2],ua=Me[Ot],Nt=Me[Ot+1],ka=Me[Ot+2],vn=ua-pt,gn=Nt-Dt,In=ka-qt,Bn=vn*vn+gn*gn+In*In,xn=zt-Ie,ht=oi-We,Ua=si-Wt,ci=xn*xn+ht*ht+Ua*Ua;if(Bn<1e-4||Bn>3.42||ci>3.42)continue;let Ta=pt-Ie,En=Dt-We,va=qt-Wt,ao=ua-zt,ir=Nt-oi,Ci=ka-si,rr=Ta*Ta+En*En+va*va,wn=ao*ao+ir*ir+Ci*Ci;if(rr<1e-6||wn<1e-6)continue;let Yt=Ta*ao+En*ir+va*Ci;if(Yt<=0||Yt*Yt<.0625*rr*wn)continue;let or=En*Ua-va*ht,cn=va*xn-Ta*Ua,yn=Ta*ht-En*xn,kn=zt-pt,Mn=oi-Dt,Wn=si-qt,li=gn*Wn-In*Mn,ui=In*kn-vn*Wn,no=vn*Mn-gn*kn,sr=or*or+cn*cn+yn*yn,cs=li*li+ui*ui+no*no;if(sr<1e-9||cs<1e-9)continue;let io=or*li+cn*ui+yn*no;io<=0||io*io<.04*sr*cs||(Ne[$++]=ye,Ne[$++]=Ae,Ne[$++]=ve,Ne[$++]=Ae,Ne[$++]=Ze,Ne[$++]=ve)}n.setDrawRange(0,$),i.visible=$>0,$>0&&(n.attributes.position.needsUpdate=!0,n.attributes.wakeData.needsUpdate=!0,n.attributes.wakeFlow.needsUpdate=!0,n.index.needsUpdate=!0)}function Re(me,Me,Le){e.value=Le?1:0;let Ne=Ht(Me)&&Me>0?Me:0,$=Ne>0?Math.min(Ne,.1):0,ge=Ne>.12,V=me?.boss,xe=me?.foe,ye=xe?.mind,Ae=me?.events;if($>0){let Ie=0;for(let pt=0;pt<d;pt++){let Dt=f[pt];if(Dt.age+=$/Dt.life,Dt.age<1){if(Ie!==pt){let qt=f[Ie];f[Ie]=Dt,f[pt]=qt}Ie++}}d=Ie;let We=0;for(let pt=0;pt<r.instanceCount;pt++){let Dt=Math.round(H.getW(pt)),qt=sw[Dt]??.24,zt=H.getZ(pt)+$/qt;zt<1&&(H.copyAt(We,H,pt).setZ(We,zt),Z.copyAt(We++,Z,pt))}r.instanceCount=We;let Wt=0;for(let pt=0;pt<c.instanceCount;pt++){let Dt=Y.getW(pt)<0?1:0,qt=B.getW(pt)+$/cw[Dt];qt<1&&(B.copyAt(Wt,B,pt).setW(Wt,qt),Y.copyAt(Wt++,Y,pt))}c.instanceCount=Wt,Q+=$,he=Math.max(0,he-$)}let ve=ye?.transit??null;ve!==J&&(J=ve,E=!1,O=!1);let Ze=!1,be=!1;if(Ae?.length)for(let Ie=0;Ie<Ae.length;Ie++){let We=Ae[Ie];if(We.kind==="parry"){he=.14;continue}We.kind==="morrow"&&((We.cue==="deflect"||We.cue==="turnblade"||We.cue==="brace"||We.cue==="airReverse")&&(he=.14),We.cue==="mirrorBurst"||We.cue==="ingress"?!Ze&&(!ve||!E)&&(Ze=!0,ve&&(E=!0),De({x:Ht(We.x)?We.x:V?.x,y:Ht(We.y)?We.y:V?.y,z:Ht(We.z)?We.z:V?.z,yaw:V?.yaw},We.pane??ve?.entry??-1,We.cue==="mirrorBurst"?ve?.target:null)):We.cue==="egress"&&!be&&(!ve||!O)&&(be=!0,ve&&(O=!0),fe(V,We.pane??ve?.exit??-1,We)))}ve&&((ve.stage==="run"||ve.stage==="enter")&&!E?(E=!0,De(V??ve.start,ve.entry,ve.target)):(ve.stage==="exit"||ve.stage==="land")&&!O&&(O=!0,fe(V,ve.exit)));let _e=ye?.cast;if(_e?.move?.mirrorExit===!0&&_e!==U){U=_e;let Ie=Ht(ye?.warning?.yaw)?ye.warning.yaw:Ht(V?.yaw)?V.yaw:0;fe(V,_e.pane??-1,V,Ie)}else _e||(U=null);let nt=xe?.present===!1||xe?.alive===!1||(xe?.stun??0)>0||(V?.stun??0)>0||(V?.hp??1)<=0,Ot=!me?.result&&!nt&&V&&!V.bare&&(V.opacity??1)>.45&&a0(V.base)&&a0(V.tip);if(ge&&(X(),y=!1),Ot){A.subVectors(V.tip,V.base);let Ie=A.length();if(Ie>=.22&&Ie<=3.2){R.copy(A).divideScalar(Ie),I.addVectors(V.base,V.tip).multiplyScalar(.5);let We=V.clip??null,Wt=Ht(V.time)?V.time:null,pt=V.visualWeapon??V.weapon??null,Dt=ye?.stage??null,qt=_e??null,zt=0,oi=0,si=0,ua=1,Nt=!1;if(y){G.addVectors(C,S).multiplyScalar(.5);let Ci=I.distanceTo(G);oi=C.distanceTo(V.base),F.subVectors(V.tip,S),zt=F.length(),D.copy(F).sub(V.base).add(C),si=D.length(),ua=_.dot(R);let rr=k!==null&&We!==null&&We!==k,wn=z!==null&&Wt!==null&&(Wt<z-.04||!V.loop&&Wt-z>Math.max(.16,$*4)),Yt=P!==null&&pt!==null&&pt!==P,or=T!==null&&qt!==null&&qt!==T,cn=b==="transit"||Dt==="transit",yn=Math.min(1.15,Math.max(.55,$*18)),kn=Math.min(1.85,Math.max(1.35,$*48)),Mn=Math.abs(Ie-M)>.42,Wn=Ci>1.75||oi>yn||zt>kn||Mn||ua<.25;Nt=rr||wn||Yt||or||cn||Wn}let ka=$>0&&y&&!Nt?zt/$:0,vn=$>0&&y&&!Nt?si/$:0;zt>.001&&!Nt?F.divideScalar(zt):F.copy(R);let gn=typeof V.trail=="number",In=gn&&V.trail>.05,Bn=_e?.hits?.length?_e.hits[_e.hits.length-1].frame+6:1/0,xn=_e?_e.index-_e.delay:-1,ht=Dt==="cast"&&!!_e&&xn>=0&&xn<=Bn,Ua=!gn&&ht,ci=Dt==="ward",Ta=he>0||ci&&(ye?.duelist?.active?ye.duelist.active.contacts>0:!gn),En=fc(ye,V,Ae);(In||ht||Ta||En!==Dr)&&(q=En,Q=0);let va=Q<=.06?q:En,ao=ka>1.15||y&&!Nt&&zt>.025,ir=$>0&&((In||Ua)&&ao||Ta&&(vn>1.5||ka>2.2));if(Nt&&X(),ir&&v&&w&&ka>1.15&&zt>.001&&F.dot(L)<.15&&X(),ir){let Ci=va===Io?.92:va===Yi?.9:va===Ni?.86:va===Ir?.8:.62,rr=K.clamp((ka-2)/18,0,.28),wn=Math.min(1,Ci*(.74+rr));v||(h++,m=t0[va]*(Le?.45:1),v=!0,x=0,g=0,N=1,y&&!Nt&&zt>.02&&zt<=1.65&&ua>.35&&re(C.x,C.y,C.z,S.x,S.y,S.z,F.x,F.y,F.z,va,wn*.78,m,Math.min(.18,$/m))),g+=$;let Yt=d>0?f[d-1]:null;if(!!Yt&&Yt.stroke===h&&d>=2&&f[d-2].stroke===h&&g<lw&&zt<.24)x+=zt,Yt.bx=V.base.x,Yt.by=V.base.y,Yt.bz=V.base.z,Yt.tx=V.tip.x,Yt.ty=V.tip.y,Yt.tz=V.tip.z,Yt.dx=F.x,Yt.dy=F.y,Yt.dz=F.z,Yt.age=0,Yt.style=va,Yt.intensity=wn,Yt.arc=x;else{if(g=0,y&&!Nt&&!Le&&$>=.012&&zt>.42&&zt<=1.65&&ua>.45){let cn=(C.x+V.base.x)*.5,yn=(C.y+V.base.y)*.5,kn=(C.z+V.base.z)*.5,Mn=_.x+R.x,Wn=_.y+R.y,li=_.z+R.z,ui=Math.hypot(Mn,Wn,li),no=(M+Ie)*.5;if(ui>.8){let sr=no/ui,cs=cn+Mn*sr,io=yn+Wn*sr,ex=kn+li*sr;x+=zt*.5,re(cn,yn,kn,cs,io,ex,F.x,F.y,F.z,va,wn*.92,m,Math.min(.1,$*.5/m)),x+=zt*.5}else x+=Math.max(.02,zt)}else x+=Math.max(.02,zt);re(V.base.x,V.base.y,V.base.z,V.tip.x,V.tip.y,V.tip.z,F.x,F.y,F.z,va,wn,m)}if(ka>1.15&&zt>.001&&!Nt&&(L.copy(F),w=!0),N+=$,N>=(Le?.085:.045)){N=0;let cn=Math.max(0,I.y-Ee),yn=Math.exp(-cn*.48),kn=Math.hypot(A.x,A.z),Mn=Math.hypot(F.x,F.z),Wn=Mn>.12?F.x:kn>.08?A.x:Math.sin(V.yaw??0),li=Mn>.12?F.z:kn>.08?A.z:Math.cos(V.yaw??0),ui=K.clamp(.62+Ie*.48+cn*.22,.65,2.25);we(I.x,I.z,Wn,li,ui,va,wn*yn)}}else $>0&&X();C.copy(V.base),S.copy(V.tip),_.copy(R),M=Ie,k=We,z=Wt,P=pt,b=Dt,T=qt,y=!0}else X(),y=!1}else X(),y=!1;Pe(),s.visible=r.instanceCount>0,s.visible&&(H.needsUpdate=!0,Z.needsUpdate=!0),u.visible=c.instanceCount>0,u.visible&&(B.needsUpdate=!0,Y.needsUpdate=!0)}function $e(){for(let me of[i,s,u])me.removeFromParent(),me.geometry.dispose(),me.material.dispose()}return ue(),{update:Re,reset:ue,dispose:$e}}var Fu=48,o0=`
  vec3 lightOf(float kind) {
    if (kind < .5) return vec3(1.8,.71,.105);
    if (kind < 1.5) return vec3(.125,.86,1.76);
    return kind < 2.5 ? vec3(1.72,.033,.092) : vec3(.73,.16,1.59);
  }`,ww=`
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
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint.x,${Ee+.007},vPoint.y,1.);
  }`,yw=o0+`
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
    if (dot(vPoint,vPoint) > ${Ue*Ue} || mark.a <= 0.) discard;
    gl_FragColor = vec4(mark.rgb,mark.a*(1.-smoothstep(.015,.28,vClock.z)));
    ${ie}
  }`,kw=o0+`
  attribute vec4 mark, shape, clock;
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    float id = mod(float(gl_InstanceID),${Fu}.);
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
      vec3 seed = fract((id+.37+shape.z*${Fu}.)*vec3(.618034,.32471,.75488));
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
  }`,Mw=`
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    if (vPoint.y < .003 || dot(vPoint.xz,vPoint.xz) > ${Ue*Ue}) discard;
    gl_FragColor = vLight;
    ${ie}
  }`;function r0(t,e){let n=new He,a=e?Fu:1,i=e?[-1,0,0,1,0,0,0,1,0,0,0,1,0,-1,0,0,0,-1]:[-1,0,-1,-1,0,1,1,0,1,1,0,-1];n.setAttribute("position",new ce(i,3)),n.setIndex(e?[0,3,2,0,4,3,0,5,4,0,2,5,1,2,3,1,3,4,1,4,5,1,5,2]:[0,1,2,2,3,0]);let[r,o,s]=["mark","shape","clock"].map(h=>{let m=new Ge(new Float32Array(16),4,!1,a);return n.setAttribute(h,m.setUsage(et)),m}),c=new de({vertexShader:e?kw:ww,fragmentShader:e?Mw:yw,transparent:!0,depthWrite:!1}),l=new pe(n,c);l.name=e?"Morrow blade splinters":"Morrow blade marks",l.renderOrder=e?23:22,l.frustumCulled=!1,t.add(l);let u=0;function f(h,m,v,x,g,y,w,M,k){r.setXYZW(u,h.x,h.z,v,x),o.setXYZW(u,m<2?h.width:h.radius,g,m,y),s.setXYZW(u,w-h.lock,w-k,w-(h.until??h.at),M?1:0),u++}function d(){n.instanceCount=u*a,l.visible=u>0,u&&(r.needsUpdate=o.needsUpdate=s.needsUpdate=!0),u=0}function p(){l.removeFromParent(),n.dispose(),c.dispose()}return{add:f,flush:d,dispose:p}}function Du(t){let e=r0(t,!1),n=r0(t,!0),a=i0(t);function i(l,u,f,d,p){if(!l||l.broken||f>=(l.until??l.at)+.37)return;let h=u<2?l.endX-l.x:0,m=u<2?l.endZ-l.z:1,v=Math.hypot(h,m);if(v<.001)return;let x=Math.max(l.lock,p??l.lock),g=K.clamp((f-x)/Math.max(.001,l.at-x),0,1),y=l.impact??l.at;f<(l.until??l.at)+.28&&e.add(l,u,h/v,m/v,v,g,f,d,y),!d&&f>=y&&f<y+.37&&n.add(l,u,h/v,m/v,v,g,f,d,y)}function r(){e.flush(),n.flush()}function o(){r(),a.reset()}function s(l,u,f){a.update(l,u,f);let d=l?.foe?.mind?.blades;if(!d)return r();let{theft:p,echo:h,lanes:m,time:v}=d;i(p,2,v,f),i(h,3,v,f),i(m[0],0,v,f),i(m[1],1,v,f,m[0]?.at),e.flush(),n.flush()}function c(){e.dispose(),n.dispose(),a.dispose()}return o(),{update:s,reset:o,dispose:c}}var l0=4,u0=32,bw=54,s0=0,dc=1,Iu=2,f0=3,c0=4,d0=5,Bu=6,pc=7,p0=8,Eu=9,hc=10,Bo=11,h0=12,m0=13,v0=14,zw=[.63,.98,.43,.85,.34,.38,.54,.43,.44,.46,.26,.42,.36,.4,.48],Sw=`
  attribute vec4 origin, axis, blade, motion;
  uniform vec3 hilt, span;
  uniform float reduced;
  varying vec3 vLight;
  varying vec4 vStroke;
  varying float vHeight;
  void main() {
    float u = position.x, edge = position.y, id = position.z;
    float side = mod(id,2.)*2.-1.;
    bool clampShut = axis.z == ${Iu}.;
    bool broken = axis.z == ${f0}.;
    bool flawless = axis.z == ${dc}.;
    bool bolt = axis.z == ${d0}.;
    bool parry = axis.z == ${Bu}.;
    bool rush = axis.z == ${Bo}.;
    bool wake = axis.z == ${pc}. || rush;
    bool hitCut = axis.z == ${p0}.;
    bool missed = axis.z == ${Eu}.;
    bool locked = axis.z == ${hc}.;
    bool mBurst = axis.z == ${h0}.;
    bool mExit = axis.z == ${m0}.;
    bool airSlam = axis.z == ${v0}.;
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
  }`,Pw=`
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
    ${ie}
  }`;function Tw(){let t=new He,e=[],n=[];for(let a=0;a<2+bw;a++){let i=a<2?u0:5;for(let r=0;r<=i;r++){let o=e.length/3;e.push(r/i,-1,a,r/i,1,a),r&&n.push(o-2,o-1,o,o,o-1,o+1)}}t.setIndex(n),t.setAttribute("position",new ce(e,3));for(let a of["origin","axis","blade","motion"])t.setAttribute(a,new Ge(new Float32Array(4*l0),4).setUsage(et));return t}function Wu(t){let e=Tw(),{origin:n,axis:a,blade:i,motion:r}=e.attributes,o={value:0},s={value:new le},c={value:new le},l=new le,u=new le,f=new le,d=!1,p=1,h=0,m=1,v=new de({vertexShader:Sw,fragmentShader:Pw,uniforms:{reduced:o,hilt:s,span:c},side:ze,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Rt}),x=new pe(e,v);x.name="Morrow split corona",x.frustumCulled=!1,x.renderOrder=18,t.add(x);function g(){x.visible=!1,e.instanceCount=0,d=!1,f.set(0,0,0),p=1,h=0,m=1}function y(C,S,_,L,A,R=0){let F=S.x-C.x,D=S.z-C.z,I=Math.hypot(F,D),G=I?F/I:Math.sin(S.yaw),H=I?D/I:Math.cos(S.yaw),N=_===s0||_===dc||_===Iu?Math.min(I*.5,.59):0;w(C.x+G*N,A,C.z+H*N,G,H,_,L,R)}function w(C,S,_,L,A,R,F,D=0){e.instanceCount===l0&&(n.array.copyWithin(0,4),a.array.copyWithin(0,4),i.array.copyWithin(0,4),r.array.copyWithin(0,4),e.instanceCount--);let I=e.instanceCount++;if(n.setXYZW(I,C,S,_,0),a.setXYZW(I,L,A,R,F),i.setXYZW(I,0,0,0,0),p<=.14&&f.lengthSq()>.01?r.setXYZW(I,f.x,f.y,f.z,D):r.setXYZW(I,0,0,0,D),R===hc){let B=c.value,Y=B.lengthSq();if(Y>=.01&&Y<=9&&Math.hypot(s.value.x-C,s.value.z-_)<=1.85){let J=Math.sqrt(Y);i.setXYZW(I,B.x/J,B.y/J,B.z/J,.42)}return}if(R<c0||R>Bu)return;let G=c.value,H=G.lengthSq();if(H<.01)return;l.set(C,S,_).sub(s.value);let Z=l.dot(G)/H;if(Z<=0||Z>=1||l.addScaledVector(G,-Z).lengthSq()>1e-6)return;let N=Math.sqrt(H);i.setXYZW(I,G.x/N,G.y/N,G.z/N,Z)}let M=C=>Number.isFinite(C),k=(C,S)=>Number.isFinite(C)?C:S,z=(C,S,_)=>C.some(L=>Math.hypot(L.x-S,L.z-_)<.05);function P(C,S,_){if(_?.mirrorExit||C?.cast?.move?.mirrorExit===!0)return 3;if(_?.airPursuit||_?.airborne||_?.slam)return 1;let L=fc(C,S,null);return L===Yi?3:L===Ir?1:L===Io||_?.heavy||_?.fullLunge?2:L===Ni?4:m<=.06&&h>0?h:0}function b({events:C,hero:S,boss:_,foe:L},A,R){if(_?.base&&_.tip&&!_.bare&&M(_.base.x)&&M(_.base.y)&&M(_.base.z)&&M(_.tip.x)&&M(_.tip.y)&&M(_.tip.z)){if(s.value.copy(_.base),c.value.subVectors(_.tip,_.base),d&&A>0){l.subVectors(_.tip,u);let E=l.length();E>.02&&E<3?(f.copy(l).divideScalar(E),p=0):E>=3&&(f.set(0,0,0),p=1)}u.copy(_.tip),d=!0}else c.value.set(0,0,0),d=!1,f.set(0,0,0),p=1;A>0&&(p+=A,m+=A);let D=L?.mind;if(D?.cast?.move||D?.airPursuit?.active||D?.aerial||D?.execution||D?.final){let E=fc(D,_,null);h=E===Yi?3:E===Ir?1:E===Io?2:0,m=0}if(!x.visible&&!C.length)return;o.value=+!!R;let I=0,G=!0;for(let E=0;E<e.instanceCount;E++){let O=n.getW(E)+A/zw[a.getZ(E)];O>=1||(n.copyAt(I,n,E).setW(I,O),a.copyAt(I,a,E),i.copyAt(I,i,E),r.copyAt(I++,r,E))}e.instanceCount=I;let H=E=>!E.actor||E.actor!==_&&!E.actor.rival&&(!S||E.actor===S),Z=E=>E.kind==="morrow"&&E.cue==="slam"&&!E.reversed&&!D?.aerial&&!D?.execution&&(E.airPursuit==="slam"||D?.cast?.move?.airPursuit==="slam"||D?.cast?.move?.slam===!0||D?.airPursuit?.active?.stage==="airSlam"),N=C.find(Z)??null,B=[],Y=[],J=!1;for(let E of C){if(E.kind==="parry"&&H(E)){let O=k(E.x,S?.x),U=k(E.z,S?.z);if(M(O)&&M(U)&&!z(Y,O,U)){Y.push({x:O,z:U});let q=M(E.x)&&M(E.z)?E:{x:O,z:U};y(q,_,E.perfect?dc:s0,E.perfect?1.46:.81,k(E.y,1.23),4)}}if(E.kind==="hurt"&&H(E)){let O=k(E.x,S?.x),U=k(E.z,S?.z);if(M(O)&&M(U)&&!z(B,O,U)){B.push({x:O,z:U});let q=_&&M(_.x)&&M(_.z),Q=M(E.yaw)?Math.sin(E.yaw):q?O-_.x:0,he=M(E.yaw)?Math.cos(E.yaw):q?U-_.z:1,ne=Math.hypot(Q,he),X=k(_?.yaw,0),re=P(D,_,E),we=re===2||re===3?1.22:re===1?1.12:E.fullLunge||E.heavy?1.18:.86;w(O,k(E.y,1.15),U,ne>.001?Q/ne:Math.sin(X),ne>.001?he/ne:Math.cos(X),p0,we,re)}}if(E.kind==="morrow"){if(E.cue==="airReverse"&&y(E,_,dc,1.25,E.y+1,4),E.cue==="caught"&&y(E,S,Iu,.86,1.23,2),E.cue==="shatter"&&y(E,S,f0,1.12,E.y||1.23,4),E.cue==="brace"&&y(E,S,c0,.48,E.y,4),E.cue==="deflect"&&y(E,S,d0,E.side<0?-.75:.75,E.y,4),E.cue==="turnblade"&&y(E,S,Bu,1.06,E.y,4),E.cue==="quickstep"&&!R){let O=k(E.x,_?.x),U=k(E.z,_?.z),q=k(E.yaw,k(_?.yaw,0));M(O)&&M(U)&&w(O,k(E.y,.08),U,Math.sin(q),Math.cos(q),pc,0,0)}if(E.cue==="castLock"){let O=k(E.x,_?.x),U=k(E.z,_?.z),q=k(E.yaw,k(_?.yaw,0));M(O)&&M(U)&&w(O,k(E.y,.08),U,Math.sin(q),Math.cos(q),hc,E.fullLunge?1.05:.74,P(D,_,E))}if(E.cue==="swing"&&E.fullLunge&&!R){let O=k(E.x,_?.x),U=k(E.z,_?.z),q=k(E.yaw,k(_?.yaw,0));M(O)&&M(U)&&w(O,k(E.y,.08),U,Math.sin(q),Math.cos(q),Bo,0,2)}if(E.cue==="whiff"||E.cue==="evade"){if(E.cue==="evade"&&(J=!0),E.cue==="whiff"&&N&&(E.slam||E.airPursuit==="slam"||D?.cast?.move?.slam===!0||D?.cast?.move?.airPursuit==="slam"))continue;let O=k(E.x,_?.x),U=k(E.z,_?.z),q=k(E.yaw,k(_?.yaw,0));if(M(O)&&M(U)){let Q=E.fullLunge?1.24:E.lunge?1.08:.92;w(O,k(E.y,.08),U,Math.sin(q),Math.cos(q),Eu,E.cue==="evade"?-Q:Q,0)}}if(E.cue==="mirrorBurst"){let O=k(E.x,_?.x),U=k(E.z,_?.z);if(M(O)&&M(U)){let q=Number.isInteger(E.pane)&&E.pane>=0&&E.pane<Ye?Xe(E.pane):null,Q=q?q.x-O:Math.sin(k(_?.yaw,0)),he=q?q.z-U:Math.cos(k(_?.yaw,0)),ne=Math.hypot(Q,he);w(O,k(E.y,.08),U,ne>.001?Q/ne:0,ne>.001?he/ne:1,h0,Math.min(2.2,Math.max(.9,ne*.38)),3)}}if(E.cue==="egress"){let O=Number.isInteger(E.pane)&&E.pane>=0&&E.pane<Ye?Xe(E.pane):null,U=k(E.x,O?.x??_?.x),q=k(E.z,O?.z??_?.z),Q=M(O?.yaw)?O.yaw:k(E.yaw,k(_?.yaw,0));M(U)&&M(q)&&w(U,k(E.y,.08),q,Math.sin(Q),Math.cos(Q),m0,1.35,3)}}}if(N&&!B.length&&!Y.length&&!J){let E=k(N.x,_?.x),O=k(N.z,_?.z),U=k(N.yaw,k(_?.yaw,0));M(E)&&M(O)&&w(E,Math.max(.08,k(N.y,.12)),O,Math.sin(U),Math.cos(U),v0,1.18,1)}for(let E=0;E<e.instanceCount;E++){let O=a.getZ(E);if(O!==pc&&O!==Bo&&O!==Eu&&O!==hc){G=!1;continue}if(O!==pc&&O!==Bo||!_||!M(_.x)||!M(_.z)||L&&L.mind.stage!==(O===Bo?"cast":"footwork"))continue;let U=_.x-n.getX(E),q=_.z-n.getZ(E),Q=U*a.getX(E)+q*a.getY(E);a.setW(E,Math.max(a.getW(E),Q))}e.setDrawRange(0,R||G?u0*12:1/0),x.visible=e.instanceCount>0,x.visible&&(n.needsUpdate=a.needsUpdate=i.needsUpdate=r.needsUpdate=!0)}function T(){x.removeFromParent(),e.dispose(),v.dispose()}return g(),{update:b,reset:g,dispose:T}}var Eo={awaken:[.08,1.18],duel:[1.34,1.36],warn:[2.78,.54],feint:[3.4,.36],predict:[3.84,.73],caught:[4.65,.49],shatter:[5.22,.85],swing:[6.15,.57],pulse:[6.8,1.38],win:[8.26,1.72],loss:[10.06,1.21],vanish:[11.35,.55],reflections:[11.98,.66],tell:[12.72,.46],fracture:[13.26,.68],reversal:[14.02,1.18],drawGlass:[15.28,.98],seal:[16.34,.32],shear:[16.74,.42],cleave:[17.24,.63],usurp:[17.95,1],shed:[19.03,.42],forge:[19.53,.68],ingress:[20.29,.58],egress:[20.95,.8],recall:[21.83,.84],release:[22.75,.44],execution:[23.27,.65],commit:[24,.32],catch:[24.4,.23],clinch:[24.71,.38],turnback:[25.17,.62],slam:[25.87,.77],foresee:[26.72,1.34],vision:[28.14,1.45],toll:[29.67,1.37],rewind:[31.12,.98],survive:[32.18,.82],plunge:[33.08,1.16],restore:[34.32,1.39],airDraw:[35.79,.52],airLock:[36.39,.19],airCut:[36.66,.34],airReverse:[37.08,.63],airRuin:[37.79,.43],airLand:[38.3,.3],airCrash:[38.68,.64],perfectStart:[39.4,.85],perfectDraw:[40.33,.34],perfectLock:[40.75,.17],perfectCut:[41,.39],perfectGap:[41.47,.42],perfectTrap:[41.97,.62],perfectEnd:[42.67,.9],pass:[43.65,.94],rift:[44.67,1.56],jump:[46.31,.37],dash:[46.76,.52],miss:[47.36,.82],fall:[48.26,1.48],gate:[49.82,.74],through:[50.64,1.18],land:[51.9,1.08],lift:[53.06,1.84],collision:[54.98,1.96],hush:[57.02,.54],wind:[57.64,2.2],turn:[59.92,.98],strike:[60.98,.73],heartbeat:[61.79,.59],ascent:[62.46,1.55],depth:[64.09,1.39],bow:[65.56,.76],crack:[66.4,.32],scatter:[66.8,.39],collapse:[67.27,1.1],huntVanish:[68.45,.53],huntSplit:[69.06,.91],huntPortal:[70.05,.78],huntWarn:[70.91,.48],huntCut:[71.47,.5],huntClash:[72.05,.94],huntEvade:[73.07,.57],huntHit:[73.72,.69],deflect:[74.49,.57],bind:[75.14,.67],riposte:[75.89,1.07]};var g0={pass:.25,rift:.36,jump:.16,dash:.26,miss:.18,fall:.22,gate:.26,through:.29,land:.35,lift:.21,collision:.38,hush:.17},x0=.18;function w0(t){let e=[],n=0,a=0;function i(){for(let s of e)s.setTargetAtTime(0,t.ctx.currentTime,.045);e.length=n=a=0}function r(s){Object.hasOwn(g0,s)&&((s==="land"||s==="hush"||s==="miss")&&i(),t.audible&&t.levels.effects&&t.hall.play(s,g0[s]))}function o(s,c){if(!t.audible||!t.levels.effects)return i();if(s<=0)return;let l=c>.01?Math.min(1,c):0;if(Math.abs(l-a)>.01||!l&&a){a=l;for(let d of e)d.setTargetAtTime(x0*l,t.ctx.currentTime,.064)}if(n-=s,n>0||!l)return;let u=.72+.43*l,f=t.hall.play("wind",x0*l,u);f&&(e.length===2&&e.shift().setTargetAtTime(0,t.ctx.currentTime,.064),e.push(f)),n=Eo.wind[1]*.5/u}return{cue:r,update:o,reset:i}}var pn={easy:{hp:1900,guard:20,read:76,commit:24,strike:34,damage:104,power:1,pace:4.45},hard:{hp:2250,guard:16,read:56,commit:18,strike:30,damage:132,power:1.18,pace:5.05},nightmare:{hp:2600,guard:13,read:42,commit:13,strike:28,damage:166,power:1.42,pace:5.7}},Aw=[{clip:"combo_attack_01_02",hold:.086,at:.274},{clip:"attack_up_floor_to_air_02",hold:.075,at:.366},{clip:"combo_attack_01_03",hold:.04,at:.19}],Cw={x:0,z:0},Xi=5.2,Wo=.83,Ki=(t,e,n,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:n,...a});function Gu(t,e){let n=(e?.z||0)*oe(t)-(e?.x||0)*te(t);return n<-.34?0:n>.34?2:1}function y0(t,e){let{x:n,z:a,yaw:i}=t.roll;t.roll=null;let r=e.x-n,o=e.z-a,s=ke(r,o);if(s<.45)return;let c=Gu(i,{x:r/s,z:o/s})-1;t.repeats=c&&c===t.side?t.repeats+1:1,t.side=c}function k0(t,e,n){let a=n.action;a?.id==="roll"||a?.id==="dash"?(t.roll&&t.roll.start!==a.start&&y0(t,n),t.roll||(t.roll={start:a.start,x:n.x,z:n.z,yaw:t.split?.yaw??j(n,e)})):t.roll&&y0(t,n)}function M0(t,e,n){let a=ke(e.x,e.z),i=n-Xi-3;if(a>i){let c=j(e,Cw),l=sd(se((a*a+Xi*Xi-n*n)/(2*a*Xi),-1,1))-Wo,u=a<n-Xi?st-2*Wo*((a-i)/3):Math.min(st-2*Wo,l);t.yaw=c+se(ot(c,t.yaw),-u,u)}let r=(e.z-t.lastZ)*oe(t.yaw)-(e.x-t.lastX)*te(t.yaw);t.drift=t.drift*.9+se(r*1.5,-.12,.12),t.lastX=e.x,t.lastZ=e.z;let o=se(t.lead+t.drift,-1.34,1.34),s={x:e.x-te(t.yaw)*o,z:e.z+oe(t.yaw)*o};Be(s,n);for(let c=0;c<3;c++){let l=t.yaw+(1-c)*Wo,u=t.points[c];u.startX=u.x=e.x+Xi*oe(l),u.startZ=u.z=e.z+Xi*te(l),u.yaw=j(u,s),u.targetDistance=ae(u,s),u.length=u.targetDistance+4.5}}function _w(t,e){let n=e.x-t.startX,a=e.z-t.startZ,i=oe(t.yaw),r=te(t.yaw),o=i*n+r*a;return o>=0&&o<=t.length&&Math.abs(n*r-a*i)<=t.halfWidth}function b0(t,e,n){let a=e.mind,i=pn[t.rules.tier],r=(d,p)=>ln(t.state.seed,a.splits,"morrow-"+d,p),o=r("attack",3),s=t.rules.tier==="easy"?null:a.escapeLane,c=s??r("body",3),l=t.rules.tier==="nightmare"&&a.splits>0&&(a.splitParried||s!=null),u=a.splitParried||l?12:0,f=a.split={stage:"vanish",frame:0,progress:0,locked:n.locked,lastX:n.x,lastZ:n.z,drift:0,origin:{x:e.x,z:e.z},yaw:j(n,e),real:c,bait:l?(c+1+r("decoy",2))%3:-1,lead:a.repeats>=2?a.side*1.12:0,times:{vanish:38,rise:46,read:i.read+r("breath",16)-6*a.splits,commit:i.commit+u,strike:i.strike},points:[0,1,2].map(d=>({move:(d+o)%3,halfWidth:d===1?1.65:t.rules.tier==="easy"?2.58:2.68}))};M0(f,n,t.rules.ring),a.splits++,a.recording=a.flying=a.chain=null,a.read=a.serial,e.solid=e.present=!1,e.stun=e.y=e.trail=0,n.target=null,n.locked=!1,Ki(t,e,"vanish")}function Lw(t,e){let n=e.x-t.lastX,a=e.z-t.lastZ;if(ke(n,a)<1.55)return null;let i=1/0,r=null;for(let o=0;o<3;o++){let s=t.yaw+(1-o)*Wo,c=Math.abs(n*te(s)-a*oe(s));c<i&&(i=c,r=o)}return r}function Rw(t,e,n,a){let i=e.mind,r=pn[t.rules.tier],o=a.points[a.real];e.solid=e.present=!0,e.y=0,n.target=e.id,n.locked=a.locked,i.split=null;let s=n.action?.id==="guard"&&n.clock-n.action.start<=t.rules.parryWindow,c=s&&n.action.lane===a.real,l=s&&!c,u=c&&n.clock-n.action.start<=7*t.tick+1e-9,f=l?Math.round(r.damage*.4):r.damage,d=_w(o,n)?an(t,n,{source:e,power:f,parry:c,perfect:u}):"miss";if(t.result)return;i.splitParried=d==="parried",i.escapeLane=d==="miss"||d==="evaded"||d==="immune"?Lw(a,n):null,d==="evaded"&&Ki(t,e,"evade");let p=i.splitParried?pi(i,Un(i.panes,n,e,h=>!!h.move)):-1;Ki(t,e,i.splitParried?"reversal":"fracture",{pane:p,copies:a.points.filter(h=>h!==o&&!h.spent).map(({x:h,z:m})=>({x:h,z:m}))}),i.splitParried||(i.followThrough=e.clock+.28),i.resumed=n.clock,i.wait=e.clock+(d==="hurt"?.48:.32)}var Fw={vanish:"rise",rise:"read",read:"commit",commit:"strike"};function z0(t,e,n){let a=e.mind.split;a.frame++,a.frame>=a.times[a.stage]&&a.stage!=="strike"&&(a.stage=Fw[a.stage],a.frame=0,a.stage==="rise"&&Ki(t,e,"reflections"),a.stage==="commit"&&Ki(t,e,"tell",{pan:a.real-1}),a.stage==="strike"&&Ki(t,e,"swing"));let{stage:i,points:r,frame:o}=a,s=a.progress=o/a.times[i];if(i==="vanish"){ee(e,"parry_l",Math.min(.34,o*t.tick)),e.y=-2.26*Se(s*1.2);return}(i==="rise"||i==="read")&&M0(a,n,t.rules.ring);let c=i==="rise",l=i==="strike";for(let f of r){let d=Aw[f.move];if(f.y=c?-2.26*(1-Se(s)):0,f.clip=d.clip,f.trail=0,f.spent)continue;let p=i==="commit"&&f===r[a.bait];if(l||p){let h=p?Math.min(a.times.strike,a.times.commit-1):a.times.strike,m=(f.targetDistance-1.45)*Se(o/h);f.x=f.startX+m*oe(f.yaw),f.z=f.startZ+m*te(f.yaw),f.trail=o>.27*h?1:0,f.time=Math.max(d.hold,d.at-(h-o)*t.tick),p&&o===h&&(f.spent=!0,Ki(t,e,"decoy",{copies:[{x:f.x,z:f.z}],pan:a.bait-1}))}else f.time=c?Math.min(d.hold,o*t.tick):d.hold}let u=r[a.real];e.x=u.x,e.z=u.z,e.y=u.y,e.yaw=u.yaw,e.trail=u.trail,ee(e,u.clip,u.time),l&&s>=1&&Rw(t,e,n,a)}var Dw=new Set(["guard","roll","counter","hurt"]),Br=t=>!!t&&t.id!=="ult"&&!Dw.has(t.id)&&(t.id!=="dash"||!!t.hits?.length),S0=t=>!!(t.air??t.aerial??t.airborne);function Iw(t){let e=t.frames;if(!e?.length||!t.hits?.length)return;if(t.hits[0].reach>6||!!t.hits[0].bolt){t.forwardTravel=0;return}let a=e[0],i=oe(a.yaw??0),r=te(a.yaw??0),o=0;for(let s of t.hits){let c=e[Math.min(s.frame,e.length-1)],l=se((c.x-a.x)*i+(c.z-a.z)*r,0,3.2);s.travel=l,l>o&&(o=l)}t.forwardTravel=o}function P0(t,e,n,a){e.hits.length&&(Iw(e),Ml(t,e,n,a),n1(t,e),t.memory.push(e),t.memory.length>6&&t.memory.shift())}function T0(t,e,n,a){let i={frame:e.frames.length-1,reach:n.reach,heavy:n.heavy};if(a){let{hand:r,index:o,skill:s,finisher:c,count:l}=a;i.bolt={hand:r,index:o,skill:s,finisher:c,count:l},i.heavy||=!!c}n.defended&&(i.defended=!0),e.hits.push(i),e.damage+=n.damage??0,n.landed&&e.outcome!=="blocked"&&(e.outcome="hit"),e.serial||(e.serial=++t.serial)}function Bw(t,e,n,a){let{projectile:i}=e,r=t.flying;if(r){if(i?.start===r.start){let o=r.frames.at(-1);if(r.frames.push({...o,tick:a.state.frame,time:o.time+a.tick}),t.shotMarker&&T0(t,r,t.shotMarker),!i.impact||i.nextShot)return}P0(t,r,e,n),t.flying=null}}function Ew(t,e,n){let{mind:a}=e,i=n.ultimate,r=a.ultimateRecording;if(!r){if(i?.target!==e.id||a.targetPhase===2)return;let g=t.events.find(y=>y.unit===n.id&&y.kind==="charge");if(!g)return;r=a.ultimateRecording={id:"ult",start:n.clock,weapon:n.weapon,secondary:n.secondary,paired:i.paired,hybrid:g.hybrid,technique:g.technique,count:g.count,marks:g.marks,air:S0(i),range:ae(e,n),frames:[],hits:[],outcome:"hit",origin:{x:i.center?.x??e.x,z:i.center?.z??e.z,yaw:n.yaw}}}let{clip:o,time:s,pitch:c,loop:l,trail:u,x:f,y:d,z:p,yaw:h}=n,m=n.shown??n.weapon,v=r.frames.length,x={clip:o,time:s,pitch:c,loop:l,trail:u,x:f,y:d,z:p,yaw:h,weapon:m};i?.echoes?.length&&(x.doubles=i.echoes.map(g=>({x:g.x-r.origin.x,z:g.z-r.origin.z,y:g.y,yaw:g.yaw,clip:g.clip,time:g.time,pitch:g.pitch,loop:g.loop,trail:g.trail,weapon:g.shown??g.weapon,secondary:g.secondary,opacity:g.opacity}))),r.frames.push(x);for(let g of t.events){if(g.unit!==n.id||g.skill&&g.skill!=="ult"||g.technique&&g.technique!==r.technique)continue;if(g.kind==="skillAudio"||g.kind==="arrow"||g.kind==="split"||g.kind==="dive"){let{unit:M,x:k,y:z,z:P,...b}=g;(x.events??=[]).push(b);continue}if(g.kind!=="cut"&&g.kind!=="bolt"&&g.kind!=="finish")continue;let y=g.kind==="finish",w={frame:v,kind:g.kind,weapon:g.weapon??m,index:g.index,echo:g.echo,reach:ae(n,e),heavy:y||!!g.finisher,final:y};g.kind==="bolt"&&(w.bolt={hand:g.hand,index:g.index,skill:"ult",finisher:g.finisher,count:g.count}),r.hits.push(w)}i||(a.ultimateRecording=null,r.hits.at(-1)?.final&&(r.serial=++a.serial,Ml(a,r,n,e)))}function Go(t,e,n){let a=e.mind,i=n.action,r=a.recording;if(r&&(r.start!==i?.start||r.weapon!==n.weapon||r.id!==i.id)&&(n.projectile?.start===r.start?a.flying=r:P0(a,r,n,e),r=a.recording=null),Bw(a,n,e,t),(n.ultimate||a.ultimateRecording)&&Ew(t,e,n),!Br(i)||i.start<=a.resumed)return a1(a,t,n);if(r||(r=a.recording={id:i.id,start:i.start,range:ae(e,n),weapon:n.weapon,secondary:n.secondary,air:S0(i),frames:[],hits:[],outcome:"miss",serial:0,damage:0,lead:a.book?.steps??[]},a.book&&(a.book.steps=[])),r.frames.push(Ql(t,n)),!a.marker)return;let o=t.events.find(s=>s.unit===n.id&&s.kind==="bolt"&&s.skill===i.id);T0(a,r,a.marker,o)}function A0(t,e){let{memory:n}=t,a=t.recording?.serial?t.recording:null,i=a??n.at(-1);if(!i||e-i.start>2.8||i.serial<=t.read||t.phase<1)return null;let r=a?n.at(-1):n.at(-2);if(r&&_a(r,i)&&i.start-r.start<=4.2&&i.pane>=0&&vt(t,i))return i;for(let o=n.length-(a?2:3);o>=0;o--){let s=n[o],c=n[o+1];if(!(c.pane<0||!vt(t,c)||!_a(s,i))&&!(c.start-s.start>3.6))return c}return null}var ca={easy:16,hard:12,nightmare:9},mc=new Map;function Ou(t,e){mc.set(t.clip,{move:t,range:t.range??e}),t.air&&Ou(t.air,e)}for(let t of np)for(let[e,n]of Object.entries(t.moves))e!=="ult"&&Ou(n,t.range);for(let t of Object.values(op))for(let e of t)Ou(e,e.skill.ranged?23:3.9);var L0=(t,e)=>t.skill.style==="cyclone"||e>=4.8&&t.skill.style!=="lance";function qu(t,e,n,a){let{move:i}=mc.get(e.clip)??{},r=t.action,o=!!r?.slash&&n>6,s=a==="bolt"||e.ranged||n>=20||o,c=!s&&(i?L0(i,n):r?.id==="sweep"||r?.id==="sky"&&r.next>0);return{ranged:s,area:c}}function Ww(t,e,n,a){let{move:i,range:r}=mc.get(t.clip);if(i.support)return null;let o=a?n-t.start:t.time,s=a?t.index:e.next,c=i.steps?.[e.section+1];c&&i.hits[s]?.at>=c&&s--,i.controls?.taps&&s>0&&o<i.skill.pauses[s-1]+.06&&s--,s=Math.min(s,i.hits.length-1);let l=i.hits[s];if(!l?.power)return null;let u=i.skill.shots?.includes(s),f=!!(u||t.ranged||i.skill.ranged),d=s===i.hits.length-1&&(e.id!=="attack"||l.power>40),p=!f&&L0(i,r),h=i.skill?.charge>0;return{index:s,seconds:l.at-o,range:u?23:r,ranged:f,heavy:d,area:p,charged:h}}function Gw(t,e,n,a){let{id:i,hits:r,next:o,phase:s}=a,c=n.clock-a.start,l=t.content.weapons.get(n.weapon),u=t.rules.ring*2;if(r?.length){let p=Math.min(o,r.length-1),h=r[p],m=l.ranged||h.range>6&&!h.kind;return{index:p,seconds:h.at-c,ranged:m,range:h.range??u,heavy:h.kind==="heavy",area:!m&&i==="sky"&&p>0}}let f=l.moves.get(i);if(!f)return null;if(f.perfectStart){let p=l.ranged||i==="lastLight",h=a.impact??a.release??Math.max(c+.1,f.perfectStart),m=a.release==null||a.release>=.18;return{seconds:h-c,ranged:p,heavy:m||(a.power??0)>.55,charged:m,area:!p,range:l.ranged?u:p?14:4.35}}if(a.impact!=null)return{seconds:a.impact-c,range:a.second==null?2.84:3.14,heavy:a.second!=null};if(l.ranged)return{seconds:(a.spin==null?.145:a.spin+.24+Math.max(0,o-1)*.056)-c,range:u,ranged:!0};if(a.phaseStart!=null){let p=s!=="cut";return{seconds:a.phaseStart+.23-n.clock,ranged:p,range:p?s==="slide"?3.2:14:2.62}}if(a.landAt!=null){let p=a.shotStart!=null;return{seconds:(p?a.shotStart+.22:.25)-c,ranged:p,range:p?14:2.65}}let d=a.slash;if(d&&d.hit==null){let p=(e.x-d.x)*d.dx+(e.z-d.z)*d.dz,h=(e.x-d.x)*d.dz-(e.z-d.z)*d.dx;return Math.abs(h)>1.42||p<d.travel-.34||p>f.range?null:{seconds:(p-d.travel)/23,ranged:!0,range:f.range,x:d.x,z:d.z,yaw:ga(d.dx,d.dz)}}return f.rotation&&a.release!=null?{seconds:a.release+.47-c,range:2.8,heavy:!0}:null}function C0(t,e,n,a){if(!e)return null;let i=e.phaseStart??e.shotStart??e.second??e.spin??null;return t?.start===e.start&&t.weapon===n&&t.id===e.id&&t.branch===i?t:{start:e.start,id:e.id,weapon:n,first:a,branch:i}}function _0(t,e,n,a,i,r){if(!a)return null;let o=e.ticks-a.first;if(o<ca[t.rules.tier])return null;let s=r?i:n.action,c=mc.has(i.clip)?Ww(i,s,n.clock,r):!r&&Gw(t,e,n,s);if(!c)return null;let l=Math.ceil(c.seconds/t.tick-1e-7);return l<-12?null:{start:a.start,weapon:a.weapon,id:a.id,age:o,eta:l,index:c.index??s.next,recent:l<=0,ranged:!!c.ranged,heavy:!!c.heavy,area:!!c.area,charged:!!c.charged,range:c.range,x:c.x??i.x,z:c.z??i.z,yaw:c.yaw??i.yaw,air:i.y>.45||!!s.aerial}}function Ow(t,e,n,a){if(n.ranged&&a.swing?.id==="attack"&&t.events.some(p=>p.kind==="bolt"&&p.unit===n.id)){let{first:p,start:h,weapon:m,id:v}=a.swing,{x,z:g,yaw:y}=n;a.flash={first:p,tick:e.ticks,start:h,weapon:m,id:v,x,z:g,yaw:y,air:n.y>.45}}if(!a.flash)return null;let i=e.ticks-a.flash.first,r=a.flash.tick-e.ticks;if(r<-12&&(a.flash=null),!a.flash||i<ca[t.rules.tier])return null;let{start:o,weapon:s,id:c,x:l,z:u,yaw:f,air:d}=a.flash;return{start:o,weapon:s,id:c,x:l,z:u,yaw:f,air:d,age:i,eta:r,index:0,recent:!0,ranged:!0,heavy:!1,area:!1,range:t.rules.ring*2}}function R0(t,e,n){if(e.present===!1)return e.mind.sight=null,null;let{action:a,projectile:i}=n,r=e.mind.sight??={swing:null,shot:null},o=n.alive&&n.present&&Br(a)&&!n.ultimate&&!n.held?a:null,s=i&&!i.impact?i:null,c=r.swing;r.swing=C0(c,o,n.weapon,e.ticks),r.shot=C0(r.shot??c,s,s?.weapon,e.ticks);let l=Ow(t,e,n,r),u=_0(t,e,n,r.swing,n,!1)??l;if(!s||s.start===o?.start)return u;let f=_0(t,e,n,r.shot,s,!0);return!f||u&&!u.recent&&u.eta<f.eta?u:f}var F0=Object.freeze(["escapeLeft","escapeRight","escapeBack","parryGuard"]),Mi=Object.freeze({easy:Object.freeze({delay:ca.easy,escapeThreshold:1.8,parryThreshold:1.8,backThreshold:1.7,decayPerSec:.085,abandonSec:14,cooldownSec:4.2}),hard:Object.freeze({delay:ca.hard,escapeThreshold:1.65,parryThreshold:1.65,backThreshold:1.55,decayPerSec:.075,abandonSec:14,cooldownSec:3.4}),nightmare:Object.freeze({delay:ca.nightmare,escapeThreshold:1.55,parryThreshold:1.55,backThreshold:1.45,decayPerSec:.07,abandonSec:15,cooldownSec:2.8})}),Ln=t=>Math.round(t*1e3)/1e3||0;function Oo(t){let e=t.mind;return!!e.spar||!!e.final||!!e.decision||!!e.verdict||!!e.rehearsal}function D0(){return{pending:[],evidence:{escapeLeft:0,escapeRight:0,escapeBack:0,parryGuard:0},abandoned:{},activeRead:null,dominant:null,escapeSide:0,cooldownUntil:0,seenReversals:0,seenGuardStart:-1,lastGuardSample:{start:-1,clock:-10,weight:0},lastCastClock:-10,lastDecayTick:0,readsAttempted:0,readsLanded:0,readsBaited:0,lastRead:null}}function vc(t,e,n){let a=t?.abandoned?.[e];return!!a&&n<a.until}function qw(t,e){return e==="parryGuard"?t.parryThreshold:e==="escapeBack"?t.backThreshold:t.escapeThreshold}function qo(t,e,n){if(!t)return null;let a=Mi[e]??Mi.easy,i=null,r=-1/0;for(let o of F0){if(vc(t,o,n))continue;let s=t.evidence[o]??0,c=qw(a,o);if(s<c)continue;let l=s-c;l>r&&(r=l,i={habit:o,weight:Ln(s),side:o==="escapeLeft"?1:o==="escapeRight"?-1:0})}return i}function Er(t,e,n,a,i,r=null){let o=t.mind.tactics?.habits;if(!o||Oo(t))return;let s=Mi[e]??Mi.easy,c=i??t.ticks;o.pending.push({readyTick:c+s.delay,habit:n,weight:a,...r??{}})}function Uu(t,e,n,a,i=-1){let r=t.mind.tactics?.habits;if(!r||Oo(t))return;let o=r.lastGuardSample??(r.lastGuardSample={start:-1,clock:-10,weight:0});if(i>=0&&o.start===i||t.clock-o.clock<=.85){let c=Ln(Math.max(0,n-o.weight));if(i>=0&&(o.start=i),c<=0)return;o.weight=n,Er(t,e,"parryGuard",c,a);return}o.start=i,o.clock=t.clock,o.weight=n,Er(t,e,"parryGuard",n,a)}function $u(t,e,n,a=null){if(!e.mind.tactics?.habits||!n||n.habitQueued||n.flank||n.move?.habitRead||Oo(e))return;n.habitQueued=!0;let r=t.rules.tier,o=n.lastContactTick??n.contactTick??e.ticks;if(n.landed)Er(e,r,null,0,o,{dampen:!0});else if(n.outcome==="immune"){let s=a??t.unit("p1"),c=s?.action?.id==="guard"?s.action.start:-1;Uu(e,r,1.05,o,c)}else n.escape>0?Er(e,r,"escapeLeft",1.15,o):n.escape<0?Er(e,r,"escapeRight",1.15,o):n.retreatEscape&&Er(e,r,"escapeBack",1.15,o)}function I0(t,e,n){let a=e.mind,i=a.tactics,r=i?.habits;if(!r)return;if(Oo(e)){r.pending.length=0,r.activeRead=null,r.dominant=null,r.escapeSide=0;return}let o=t.rules.tier,s=Mi[o]??Mi.easy,c=e.ticks;if(a.cast&&(r.lastCastClock=e.clock),c>r.lastDecayTick){let p=(c-r.lastDecayTick)*t.tick;if(r.lastDecayTick=c,e.stun<=0&&(a.stage==="hunt"||a.stage==="cast"||a.stage==="footwork"||a.stage==="ward"||a.stage==="feint")){let m=p*s.decayPerSec;for(let v of F0){let x=Math.max(0,(r.evidence[v]??0)-m);r.evidence[v]=x<.015?0:Ln(x)}}for(let m of Object.keys(r.abandoned))e.clock>=r.abandoned[m].until&&delete r.abandoned[m]}let l=n.action;if(i.reversals>r.seenReversals){let p=i.reversals-r.seenReversals;r.seenReversals=i.reversals;let h=l?.id==="guard"?l.start:-1;h>=0&&(r.seenGuardStart=h),Uu(e,o,1.25*p,Math.max(0,c-1),h)}else i.reversals<r.seenReversals&&(r.seenReversals=i.reversals);l?.id==="guard"&&l.start!==r.seenGuardStart&&n.clock-l.start+1e-9>=s.delay*t.tick&&(a.cast||e.clock-r.lastCastClock<=1.15)&&(r.seenGuardStart=l.start,e.stun<=0&&Uu(e,o,.85,Math.max(0,c-s.delay),l.start));let u=a.cast,f=u?.hits?.at(-1)?.frame;if(u&&!u.habitQueued&&f!=null&&u.next>=u.hits.length&&u.index-u.delay>f&&$u(t,e,u,n),r.pending.length){let p=[];for(let h of r.pending){if(c<h.readyTick){p.push(h);continue}if(h.dampen){for(let x of["escapeLeft","escapeRight","escapeBack"]){let g=Math.max(0,(r.evidence[x]??0)-.55);r.evidence[x]=g<.015?0:Ln(g)}continue}if(!h.habit||!(h.habit in r.evidence))continue;let v=vc(r,h.habit,e.clock)?h.weight*.35:h.weight;r.evidence[h.habit]=Ln(se((r.evidence[h.habit]??0)+v,0,4)),h.habit==="escapeLeft"?r.evidence.escapeRight=Ln(Math.max(0,(r.evidence.escapeRight??0)-.5)):h.habit==="escapeRight"&&(r.evidence.escapeLeft=Ln(Math.max(0,(r.evidence.escapeLeft??0)-.5)))}r.pending=p}let d=qo(r,o,e.clock);r.dominant=d?.habit??null,r.escapeSide=d?.side??0}function Zi(t,e,n,a,i,r){let o=e.mind.tactics?.habits;if(!o||Oo(e))return null;let s=Ln(o.evidence[n]??0);return o.readsAttempted++,o.activeRead={habit:n,side:a??0,plan:i,tier:t?.rules?.tier??"easy",tick:e.ticks,weight:s,commitYaw:Ln(r??e.yaw)},o.lastRead={...o.activeRead,outcome:"pending"},o.activeRead}function B0(t){let e=t.mind.tactics?.habits;e&&(e.activeRead=null)}function Uo(t,e,n,a=null,i=null){let r=e.mind,o=r.tactics,s=o?.habits;if(!s||!s.activeRead)return;let c=s.activeRead;if(i&&c.habit!==i){s.activeRead=null;return}s.activeRead=null;let l=t?.rules?.tier??c.tier??"easy";if(l==="nightmare")return;let u=Mi[l]??Mi.easy;if(n){s.readsLanded++,s.cooldownUntil=Math.max(s.cooldownUntil,e.clock+u.cooldownSec*.75),s.lastRead&&(s.lastRead.outcome="caught");return}s.readsBaited++,s.evidence[c.habit]=0;let f=s.abandoned[c.habit];s.abandoned[c.habit]={until:Ln(e.clock+u.abandonSec),fails:(f?.fails??0)+1},s.cooldownUntil=Math.max(s.cooldownUntil,e.clock+u.cooldownSec),s.lastRead&&(s.lastRead.outcome=a??"baited");let d=qo(s,l,e.clock);s.dominant=d?.habit??null,s.escapeSide=d?.side??0,a!=="parried"&&(r.openUntil=Math.max(r.openUntil??0,e.clock+.68),r.wait=Math.max(r.wait??0,e.clock+.74))}var Wr={easy:{delay:13,pursuit:6.15,sprint:6.45,huntSprint:7.15,anticipation:.38,confirm:24},hard:{delay:11,pursuit:6.55,sprint:6.9,huntSprint:7.15,anticipation:.45,confirm:16},nightmare:{delay:9,pursuit:6.96,sprint:7.2,huntSprint:7.2,anticipation:.5,confirm:10}},xc=8,At=t=>Math.round(t*1e3)/1e3||0;var Uw=16;function kt(t,e,n,a){let i=oe(n),r=te(n),o=t*i+e*r,s=t*t+e*e,c=Math.max(0,o*o+a*a-s);return Math.max(0,Math.sqrt(c)-o)}function gc(t){return t?t.frames?`copy:${t.weapon}:${t.id}${t.air?":air":""}`:t.id==="trapFinish"?"trapFinish":t.id==="counter"?"counter":t.clip==="combo_attack_01_04"?"sweep":t.clip==="combo_attack_01_03"||t.lunge?"pursuit":t.clip==="combo_attack_01_02"?"quick":t.clip==="combo_attack_01_01"?"opening":t.id??null:null}function W0(t){return{intent:"watch",exchange:0,side:ln(t,0,"stance",2)?1:-1,sample:null,vx:0,vz:0,drift:0,orbit:0,flight:0,pressure:0,escapes:[],lastEscape:-10,retreatReads:0,lastRetreatRead:-10,recentNative:[],lastChosenId:null,guards:0,rolls:0,seen:-1,lastAttack:-10,lastMeleeAttack:-10,lastMeleeStart:-10,observed:0,lastGuard:-10,lastRoll:-10,range:2.4,heavy:!1,missed:!1,gaveGround:-10,whiffs:0,reversals:0,feinted:-3,chaseResets:0,vxStep:0,vzStep:0,until:0,chasing:!1,lastMove:null,bait:!1,habits:D0()}}function Hu(t){return{...t,streak:{...t.streak},context:{...t.context},alternatives:t.alternatives.slice(),candidates:t.candidates.map(e=>({...e}))}}function Qi(t,e){let n=t.mind;return n.choice=Hu(e),n.choices||(n.choices=[]),n.choices.length>=Uw&&n.choices.shift(),n.choices.push(Hu(e)),Hu(e)}function G0(t,e,n){let a=t.mind.tactics;if(!e)return;let i=a.recentNative??=[],r=gc(e);if(n==="predict"||e.frames||r==="counter"||r==="trapFinish"){i.length=0,a.lastChosenId=e.frames?"copy":r;return}i.push(r),i.length>2&&i.shift(),a.lastChosenId=e.native??r}var Ja=(t,e,n,a)=>ln(t.state.seed,e.exchange,n,a);function rt(t){t.vxStep=t.vzStep=0}function Jt(t,e="circle",n=!1,a=0){let i=t.mind.tactics;a>0?(i.vxStep=oe(t.yaw)*a,i.vzStep=te(t.yaw)*a):rt(i),(!n||i.sample&&t.ticks-i.sample.tick>30)&&(n||(i.vx=i.vz=i.orbit=i.flight=i.drift=0),i.sample=null),i.intent=e,i.chasing=n&&e==="pursue",i.bait=!1,i.until=t.mind.wait}function Vu(t,e,n){let a=e.mind,i=a.tactics,{delay:r}=Wr[t.rules.tier],o=j(e,n),s=n.action;i.sample||(i.sample={x:n.x,z:n.z,tick:e.ticks,yaw:o});let c=i.sample,l=e.ticks-c.tick;if(l>=r){let d=l*t.tick,p=n.x-c.x,h=n.z-c.z,m=Math.min(1,6.1*d/Math.max(.01,ke(p,h))),v=p*m/d,x=h*m/d;i.vx=Fe(i.vx,v,.72),i.vz=Fe(i.vz,x,.72);let g=v*oe(c.yaw)+x*te(c.yaw),y=v*te(c.yaw)-x*oe(c.yaw);i.flight=Fe(i.flight,g,.62),i.drift=Fe(i.drift,y,.6),i.orbit=Fe(i.orbit,ot(c.yaw,o)/d,.56),i.pressure=Math.max(0,i.pressure-d*.47),i.guards=Math.max(0,i.guards-d*.15),i.rolls=Math.max(0,i.rolls-d*.16),i.chaseResets&&!a.cast&&((t.rules.tier==="hard"?i.pressure<.45:i.pressure===0)||e.clock-i.lastMeleeAttack>=3.4)&&(i.chaseResets=0),Object.assign(c,{x:n.x,z:n.z,yaw:o,tick:e.ticks})}if(s&&s.start!==i.seen&&n.clock-s.start>=r*t.tick){let d=e.clock-(n.clock-s.start);s.id==="guard"?(i.lastGuard=d,i.guards=Math.min(3,i.guards+1)):(s.id==="roll"||s.id==="dash")&&(i.lastRoll=d,i.rolls=Math.min(3,i.rolls+1)),i.seen=s.start}let u=a.cast;if(u?.origin&&u.index-u.delay===u.hits[0].frame){u.contactTick=e.ticks;let{x:d,z:p,yaw:h}=u.origin,m=(n.x-d)*te(h)-(n.z-p)*oe(h),v=(n.x-d)*oe(h)+(n.z-p)*te(h);Math.abs(m)>=.85&&(u.escape=Math.sign(m)),v>=.72&&Math.abs(m)<.85?u.retreatEscape=!0:v<.35&&(u.stoodGround=!0)}u?.hits?.length&&u.index-u.delay===u.hits.at(-1).frame&&(u.lastContactTick=e.ticks);let f=a.recording;c.ready&&e.ticks>=c.ready&&(c.ready=0,i.pressure=Math.min(4,i.pressure+1),i.lastAttack=e.clock,!c.ranged&&c.range<=4.35&&(i.lastMeleeAttack=e.clock,i.lastMeleeStart=c.meleeStart??-10),i.heavy=c.heavy,i.missed=c.missed,i.range=Fe(i.range,se(c.range,1.4,4.2),.45)),f?.serial&&f.serial>i.observed&&(i.observed=f.serial,c.ready=e.ticks+r,c.range=f.range,c.ranged=f.hits.some(d=>!!d.bolt||(d.reach??0)>6),c.missed=f.outcome==="miss",c.heavy=f.hits.some(d=>d.heavy)||f.id!=="attack",c.meleeStart=Number.isFinite(f.start)?e.clock-(n.clock-f.start):-10),I0(t,e,n)}function Ji(t,e){return ke(e.x,e.z)>t.rules.ring-2.1}function Vt(t,e,n,a=6.4){t.yaw+=se(ot(t.yaw,e),-a*n,a*n)}function Gr(t,e,n,a,i){let r=e.mind.tactics,o=oe(n),s=te(n),c=o*a+s*i-r.vxStep,l=s*a-o*i-r.vzStep,u=se(t.tick*24/Math.max(.01,ke(c,l)));r.vxStep+=c*u,r.vzStep+=l*u,e.x+=r.vxStep*t.tick,e.z+=r.vzStep*t.tick,Be(e,t.rules.ring),St(e,ke(r.vxStep,r.vzStep)>2.2?"run_combat_fast_loop":Ve.idle,t.tick)}function O0(t,e,n){let a=t.mind.tactics,i=ae(t,e),r=i>3.7;if(a.openFloor=i>6.5,t.mind.wait=t.clock+(r?1.55:.8),Jt(t,r?"study":"circle"),a.openingWait=t.mind.wait,a.until=t.clock+(r?1.08:.58),!n)return;let{route:o,left:s=0,right:c=0,dodges:l=0,counters:u=0,attacks:f=0}=n,d=Math.sign(c-s),p=Math.max(s,c)>=2?d*.5:0,h=Math.max(0,l-1),m=u>Math.max(f,h)?"feint":f>h?"withdraw":l||p?"intercept":"study";a.crossing={shoulder:d||(o==="mirrors"?1:o==="towers"?-1:a.side),plan:m,bias:p,until:t.clock+4}}function $w(t,e){let n=t.mind.tactics;(e.landed||!e.escape||t.clock-n.lastEscape>xc)&&(n.escapes.length=0),e.retreatEscape?(n.retreatReads=Math.min(4,(n.retreatReads??0)+(e.landed?1:2)),n.lastRetreatRead=t.clock):(e.stoodGround||t.clock-(n.lastRetreatRead??-10)>xc)&&(n.retreatReads=0),!(e.landed||!e.escape)&&(n.lastEscape=t.clock,n.escapes.push(e.escape),n.escapes.length>3&&n.escapes.shift())}function Hw(t,e){let n=e.at(-1);return t==="easy"?e.length===3&&e.every(a=>a===n)?n:0:n===e.at(-2)?n:t==="nightmare"&&e.length===3&&e[0]===n?-n:0}function q0(t,e=null,n=2){let a=t.mind,i=a.tactics;return a.spar||i.exchange<n||i.observed<2||i.pressure<1.15||t.clock-i.lastMeleeAttack>=3.4||i.range>3.65||(i.retreatReads??0)>=2?!1:!e||ae(t,e)<=4.65}function U0(t,e,n){let a=t.mind.tactics;return a.observed>=2&&a.pressure>=e&&t.clock-a.lastMeleeAttack<n&&a.range<=3.75&&(a.retreatReads??0)<2}function Qa(t,e=null){return q0(t,e,2)}function $o(t,e=null){let n=t.mind;if(n.spar||n.practiceExecution||n.bladePlan?.practice||!q0(t,e,1))return!1;let a=t.clock-n.tactics.lastRoll;return a>=0&&a<=.85}function ha(t,e=null){if(!Qa(t,e))return!1;let n=t.mind,a=n.tactics,i=a.habits?.evidence;return a.rolls>=1.05||a.escapes.length>=2||n.repeats>=2&&t.clock-a.lastRoll<=6.5||Math.max(i?.escapeLeft??0,i?.escapeRight??0)>=1.35}function $0(t,e,n,a=!1){let i=e.mind,r=i.tactics,o=!!n.landed,s=n.flank&&!o;if((s||!o)&&(i.chain=null),$w(e,n),$u(t,e,n),n.flank&&t.rules.tier!=="nightmare"){let C=Math.sign(n.bias||r.side||1),S=C>0?"escapeLeft":"escapeRight",_=r.habits?.activeRead;(!_||_.plan!=="flankCutoff"||_.habit!==S)&&Zi(t,e,S,C,"flankCutoff",e.yaw),Uo(t,e,o,o?"caught":"baited",S)}else n.move?.habitRead&&t.rules.tier!=="nightmare"&&Uo(t,e,o,o?"caught":n.outcome==="parried"?"parried":"baited",n.move.habitRead);r.whiffs=o?0:r.whiffs+1,r.reversals=0;let c=t.unit("p1"),l=r.pressure>1.35||r.heavy&&e.clock-r.lastAttack<2,u=r.guards>.48||r.rolls>.46,f=Qa(e,c),d=ha(e,c),p=i.combo?.active,h=!!p&&p.beats>=p.maxBeats,m=!o&&!s&&(n.outcome==="evaded"||!!n.escape&&e.clock-r.lastRoll<=.85),v=e.clock-r.lastRoll,x=t.rules.tier==="hard"&&!i.spar&&!i.practiceExecution&&!i.bladePlan?.practice&&r.exchange>=1&&U0(e,.45,3.4)&&v>=0&&v<=.85&&(!c||ae(e,c)<=4.65),g=!h&&!n.move?.comboRole&&p?.phase!=="followup"&&p?.phase!=="finisher"&&(d||x)&&m&&(r.chaseResets??0)<1,y=!i.final&&!i.chain&&!i.mindgame?.active&&!i.arena?.active&&!i.adapt?.active&&!n.move?.windup,w=yc(t,i)&&y&&!h&&a&&i.phase===2&&n.outcome!=="parried"&&(o||n.outcome==="evaded"&&(r.chaseResets??0)<1),M=o&&f||g||w;Ja(t,r,"shoulder",3)!==0&&(r.side*=-1),i.chain?r.intent="press":Ji(t,e)?r.intent="escape":s||r.whiffs>=2&&!u?r.intent="watch":M?r.intent="press":l&&!r.bait?r.intent="withdraw":u||r.whiffs||Ja(t,r,"probe",4)<2?r.intent="circle":r.intent="watch",r.intent==="withdraw"&&(r.gaveGround=e.clock),r.chasing=w&&r.intent==="press",r.bait=!1;let k=o&&y&&(!i.combo?.active&&!u&&!l||f),z=!k&&y&&g,P=r.chasing&&!o;k&&r.intent==="watch"&&(r.intent="press"),z||P?r.chaseResets=(r.chaseResets??0)+1:(t.rules.tier==="hard"?o||r.pressure<.45||e.clock-r.lastMeleeAttack>=3.4:o||!d)&&(r.chaseResets=0);let b=k||z||r.chasing?(Wr[t.rules.tier].confirm+Ja(t,r,"rest",6))*t.tick:(i.phase===2?.44:.66)+Ja(t,r,"rest",20)/60,T=o||z||r.chasing?0:s?.65:.28;i.wait=e.clock+(i.chain?.25:b+T),r.until=e.clock+(r.intent==="withdraw"?.61:r.intent==="watch"?.45:.74),s&&r.intent==="watch"&&(r.until=i.wait)}function H0(t,e,n,a=0,i=1){let r=e.mind.tactics,o=Wr[t.rules.tier].anticipation*i,s=ae(e,n),c={x:n.x+r.vx*o,z:n.z+r.vz*o};Be(c,t.rules.ring-.45);let l=a||(r.bait&&e.mind.repeats>=2?e.mind.side*.24:0);if(s<2.8&&Math.abs(r.orbit)>.62&&Math.abs(r.drift)>1){let u=i<1?.58:.94;return j(e,n)+se(r.orbit*o+l,-u,u)}return j(e,c)+l}function wc(t,e){return e.intent==="withdraw"&&e.missed&&e.lastAttack>e.gaveGround&&t.clock-e.lastAttack<.57}function yc(t,e){return t.rules.tier==="hard"&&!e.spar&&!e.focus&&!e.practiceExecution&&!e.bladePlan?.practice}function Ho(t,e,n){let a=e.mind,i=a.tactics,r=a.duelist,o=r?.spentAt>=0?e.ticks-r.spentAt:-1;return!!n?.ranged&&yc(t,a)&&!i.exchange&&i.intent==="pursue"&&i.observed>=2&&r?.previous==="footwork"&&o>=0&&o<=150&&(a.airPursuit?.rangedSpam?.length??0)>=2}function V0(t,e,n,a){let i=e.mind,r=i.tactics;return r.intent==="pursue"&&i.duelist.previous==="footwork"&&(a<=4.5||!r.escapes.length&&!r.bait&&a<=12.5&&Ho(t,e,n))}function kc(t,e,n,a,i=0,r=null){let o=e.mind,s=o.tactics,c=j(e,n);s.crossing&&e.clock>=s.crossing.until&&(s.crossing=null),s.crossing?.plan==="withdraw"&&s.intent==="study"&&a<3.9&&e.clock<s.until&&(s.gaveGround=e.clock,s.intent="withdraw",s.until=e.clock+.54,o.wait=Math.max(o.wait,s.until));let l=Math.abs(s.drift)>1.9||Math.abs(s.orbit)>1.1,u=s.flight>1.3||l,f=u||a>6.5;s.escapes.length&&e.clock-s.lastEscape>xc&&(s.escapes.length=0,s.intent==="cutoff"&&(s.intent="circle")),s.retreatReads&&e.clock-s.lastRetreatRead>xc&&(s.retreatReads=0);let d=ha(e,n);if(s.intent==="cutoff"&&t.rules.tier!=="nightmare"&&d&&(s.intent="press"),s.escapes.length>=2&&s.intent!=="cutoff"&&!o.chain&&!Ji(t,e)&&!Ji(t,n)&&!(t.rules.tier!=="nightmare"&&d)){let A=Hw(t.rules.tier,s.escapes),R=A>0?"escapeLeft":A<0?"escapeRight":null;A&&(t.rules.tier==="nightmare"||!R||!vc(s.habits,R,e.clock))&&(s.intent="cutoff",s.side=A,s.until=e.clock+.64)}if(s.intent!=="cutoff"&&Ji(t,e)){let A=e.z*oe(c)-e.x*te(c);Math.abs(A)>1.5&&(s.side=Math.sign(A))}let p=s.flight>1.3&&a>3.25&&(!s.whiffs||e.clock>=o.wait),h=o.phase>=1&&!o.spar&&!o.practiceExecution&&!o.bladePlan?.practice&&!s.whiffs&&!s.reversals&&e.clock>=o.wait&&a>3.9&&s.flight>.65;!o.final&&!o.chain&&!s.bait&&s.exchange&&!s.escapes.length&&!Ji(t,e)&&(p||h)&&(s.intent==="circle"||s.intent==="withdraw"||s.intent==="watch")&&(s.intent="pursue",s.until=e.clock),s.intent!=="pursue"&&!o.chain&&!s.bait&&s.intent!=="cutoff"&&s.intent!=="withdraw"&&!Ji(t,e)&&!d&&s.pressure>1.35&&e.clock-s.lastAttack<.32&&a<3.1&&e.clock-s.gaveGround>3.5&&e.clock>=o.wait-.34&&(s.gaveGround=e.clock,s.intent="withdraw",s.until=e.clock+.48,o.wait=Math.max(o.wait,s.until)),t.rules.tier==="hard"&&!o.spar&&!o.practiceExecution&&!o.bladePlan?.practice&&!o.final&&!o.rehearsal&&!o.mindgame?.active&&!o.arena?.active&&!o.adapt?.active&&!o.combo?.active&&!o.airPursuit?.active&&s.intent==="withdraw"&&!wc(e,s)&&e.clock>=s.until&&!s.bait&&!o.chain&&(Qa(e,n)||a<=3.35&&s.flight<1.2&&U0(e,.7,2.2))&&(s.intent="press");let m=s.crossing?.shoulder??s.side,v=a>4.05&&(s.openFloor||l&&!s.crossing)&&e.clock-o.since>=.45;s.intent==="study"&&!s.exchange&&!r&&o.wait===s.openingWait&&!o.final&&(v||s.flight>1.3&&a>3.7)&&(s.intent="pursue",s.until=e.clock,o.wait=Math.min(o.wait,e.clock+Wr[t.rules.tier].confirm*t.tick));let x=s.intent==="study"&&e.clock<s.until&&!u,g=s.intent==="watch"&&e.clock<s.until&&a<3.3&&s.flight<1.3,y=s.intent==="withdraw"&&e.clock<s.until&&a<3.9&&!Ji(t,e),w=s.intent==="pursue",M=w||s.intent==="press",k=2.68;a<2.65&&(s.chasing=!1),a>3.25&&!x&&!y&&(s.chasing=!0);let z=s.chasing&&(f||s.flight>.7||a>5||w),P=z?H0(t,e,n):c;Vt(e,P,t.tick);let b,T;if(x)b=se((a-2.8)*1.6,0,1.65),T=m*.83;else if(y)b=se((a-Math.max(3.55,s.range+.85))*3.6,-3.6,0),T=m*.6;else if(g)b=se((a-2.35)*1.8,-.8,.8),T=m*1.35;else if(s.chasing){let A=Wr[t.rules.tier],R=o.spar?A.sprint:A.huntSprint,F=z?w||a>6.5?R:A.pursuit:pn[t.rules.tier].pace;b=se((a-2.05)*4.2+Math.max(0,s.flight),0,F),T=z?0:m*.74}else{let A=M?1.9:s.bait?2.25:2.45,R=s.exchange&&e.clock>=o.wait&&a>k?Math.max(0,s.flight):0;b=se((a-A)*3.4+R,-2.8,3.7);let F=s.intent==="escape"?3.8:s.intent==="cutoff"?2.95:1.75;T=m*(e.clock<s.until?F:.31)}if(Gr(t,e,P,b,T),e.clock<o.wait||Math.abs(ot(e.yaw,c))>1.06)return!1;let C=s.recentNative??[],S=C.length>=2&&C[0]==="pursuit"&&C[1]==="pursuit",_=s.flight>2.5&&!l?3.45:4.05,L=k;if(!o.spar&&!s.escapes.length&&!s.bait&&s.intent!=="cutoff")if(Ho(t,e,n)&&Math.abs(s.drift)>2.75)_=Math.min(_,2.65),L=Math.min(L,2.65);else if(s.flight>4.6&&!l&&w){let A=kt(n.x,n.z,c,t.rules.ring),R=Math.min(A,s.flight*.567);_=se(5.65+.4-R,2.75,4.45)}else s.openFloor&&s.flight>1.3&&!l&&w?_=3.72:s.retreatReads>0&&!l?(L=S?2.42:3.3,_=Math.min(_,L)):o.phase>=1&&!o.practiceExecution&&!o.bladePlan?.practice&&!s.whiffs&&!s.reversals&&Qa(e,n)&&s.flight<.65&&(L=Math.max(L,2.95));return a<=i||a<=(f||w&&z||s.bait||wc(e,s)?_:L)}function Mc(t,e,n){let a=e.mind,i=a.tactics;if(a.chain||i.bait||i.intent==="cutoff"||i.exchange-i.feinted<2||ae(e,n)>3.35)return!1;if(!i.exchange)return i.crossing?.plan==="feint";if(!a.spar&&i.observed>=2&&i.guards<=.36&&i.reversals<2&&i.range<=3.65&&i.flight<2.2&&i.pressure>=1&&e.clock-i.lastMeleeAttack<4.5)return!1;let r=i.guards>.36||i.rolls>.38||i.reversals>=2,o=!!a.mindgame?.respected&&i.exchange>=2&&Ja(t,i,"respectFeint",3)===0;return r||o||i.exchange>=2&&Ja(t,i,"feint",5)===0}function E0(t){let e=t?.hits?.[0];return e?e.reach>6?Math.min(8.5,e.reach*.85):Math.min(6,e.reach+Math.min(2.6,t.forwardTravel??0)*.85):0}function Vw(t,e,n,a,i,r){let o=e.mind,s=o.tactics,c=o.memory.findLast(f=>vt(o,f)),l=c&&c.serial!==s.lastMove,u=Math.abs(s.drift)>2||Math.abs(s.orbit)>1.35;return s.intent==="cutoff"||s.bait&&(e.clock-s.lastRoll<.76||s.rolls>.45&&o.repeats>=2)||wc(e,s)?i:(s.exchange||s.intent==="pursue")&&u?a:s.flight>1.4||s.chasing&&s.whiffs?i:l&&(!s.whiffs||c.outcome==="hit"||s.exchange<2)?c:s.crossing?.plan==="intercept"?i:s.pressure>1.35||s.bait?r:c&&s.whiffs<2&&Ja(t,s,"recall",3)?o.memory.findLast(f=>vt(o,f)&&f.outcome==="hit"&&f.serial!==s.lastMove)??c:s.exchange?[r,a,n][Ja(t,s,"cut",3)]:n}function Nu(t,e,n,a){let i=e.mind,r=i.tactics,{opening:o,sweep:s,pursuit:c,quick:l,pursuitCut:u=null,shot:f=!1,reply:d=null}=a,p=n??t.unit("p1"),h=p?ae(e,p):2.4,m=p?j(e,p):e.yaw,v=kt(e.x,e.z,m,t.rules.ring),x=i.memory.findLast(fe=>vt(i,fe)),g=x&&i.memory.findLast(fe=>vt(i,fe)&&fe.outcome==="hit"&&fe.serial!==r.lastMove),y=f&&d&&vt(i,d)?d:x,w=!!(x&&x.serial!==r.lastMove),M=Math.abs(r.drift)>1.85||Math.abs(r.orbit)>1.15,k=r.flight>1.35,z=r.flight>4.6,P=(r.retreatReads??0)>0,b=!!(r.chasing&&r.whiffs),T=r.intent==="cutoff",C=r.intent==="pursue",S=C&&i.duelist.previous==="footwork"&&h<=4.5,_=r.recentNative??[],L=_.at(-1)??null,A=L?_.length>=2&&_.at(-2)===L?2:1:0,R=p?Mc(t,e,p):!1,F={gap:At(h),flight:At(r.flight),drift:At(r.drift),orbit:At(r.orbit),pressure:At(r.pressure),whiffs:r.whiffs,retreatReads:r.retreatReads??0,escapes:r.escapes.length,charges:i.duelist.charges,intent:r.intent,rimClear:At(v)};if(i.spar){let fe=Vw(t,e,o,s,c,l),ue=gc(fe);return{move:fe,decision:{tick:e.ticks,exchange:r.exchange,source:"selector",chosen:fe.native??ue,attackKey:ue,role:ue==="sweep"?"sweep":ue==="pursuit"?"cutoff":ue==="quick"?"pressure":"opener",reason:"sparControl",seeded:!1,streak:{previousKey:L,runLength:A,capped:!1},context:F,eligibleCount:1,eligibleNativeCount:fe.frames?0:1,alternatives:[],candidates:[{id:fe.native??ue,attackKey:ue,role:"spar",native:!fe.frames,eligible:!0,rejectReason:null,score:1}]}}}let D=[],I=(fe,ue,Pe,Re,$e,me)=>{D.push({id:fe,move:ue,attackKey:ue?gc(ue):null,role:Pe,native:Re,eligible:$e,rejectReason:$e?null:me,score:null})},G=f?y?.hits?.[0]?.reach??0:E0(y)+.25;y?T?I("copy",y,"mirror",!1,!1,"cutoffLocked"):vt(i,y)?h>G?I("copy",y,"mirror",!1,!1,"outOfRange"):I("copy",y,"mirror",!1,!0,null):I("copy",y,"mirror",!1,!1,"copyUnavailable"):I("copy",null,"mirror",!1,!1,"noCopy"),I("pursuit",c,"cutoff",!0,T||h<=(k||C?4.45:4.15),"outOfRange");let Z=k||P?2.45:3.15;u?T?I("closeCut",u,"lunge",!0,!1,"cutoffLocked"):r.escapes.length?I("closeCut",u,"lunge",!0,!1,"escapeReadActive"):r.bait?I("closeCut",u,"lunge",!0,!1,"baitLocked"):v<2.65?I("closeCut",u,"lunge",!0,!1,"rimBlocked"):h<Z?I("closeCut",u,"lunge",!0,!1,"tooClose"):h>(z?5.55:4.55)?I("closeCut",u,"lunge",!0,!1,"outOfRange"):I("closeCut",u,"lunge",!0,!0,null):I("closeCut",null,"lunge",!0,!1,"unavailable"),T?I("sweep",s,"sweep",!0,!1,"cutoffLocked"):r.flight>2.5&&!M&&h>2.65||P&&h>2.58?I("sweep",s,"sweep",!0,!1,"tooSlowForRetreat"):h>3.75?I("sweep",s,"sweep",!0,!1,"outOfRange"):I("sweep",s,"sweep",!0,!0,null),T?I("quick",l,"pressure",!0,!1,"cutoffLocked"):r.flight>1.4&&h>2.15||P&&h>2.05?I("quick",l,"pressure",!0,!1,"tooSlowForRetreat"):h>3.05?I("quick",l,"pressure",!0,!1,"outOfRange"):I("quick",l,"pressure",!0,!0,null),T?I("opening",o,"opener",!0,!1,"cutoffLocked"):M?I("opening",o,"opener",!0,!1,"tooSlowForOrbit"):r.flight>1.2||P?I("opening",o,"opener",!0,!1,"tooSlowForRetreat"):h>3.15?I("opening",o,"opener",!0,!1,"outOfRange"):I("opening",o,"opener",!0,!0,null),I("feint",null,"delay",!1,R,h>3.35?"outOfRange":"notTriggered");let N=fe=>D.find(ue=>ue.id===fe),B=!1;if(!T&&A>=2&&L&&D.filter(ue=>ue.native&&ue.eligible&&ue.attackKey!==L).length>0)for(let ue of D)ue.native&&ue.eligible&&ue.attackKey===L&&(ue.eligible=!1,ue.rejectReason="streakCap",B=!0);let Y=D.filter(fe=>fe.eligible&&fe.move),J=Y.filter(fe=>fe.native);for(let fe of Y){let ue=2,Pe=L&&fe.attackKey===L;fe.id==="copy"?ue=f?6:w&&(!r.whiffs||x.outcome==="hit"||r.exchange<2)?4.8:2.1:fe.id==="pursuit"?T?ue=7:M?ue=3.45+(h>=2.2?.45:0)+(r.whiffs?.35:0)-(Pe?1.4:0):k||P||C||b?ue=(k&&!z&&!r.openFloor&&!P&&!r.whiffs&&h<=4.15?4.8:b&&!P?4.4:3.55)+(h<=3.15?.65:-.25)+(P?.45:0)+(b?.45:0)-(Pe?1.2:0)-(r.lastChosenId==="pursuit"?.55:0):ue=2.05+(h>2.65?.85:0)+(r.crossing?.plan==="intercept"?1.8:0)-(Pe?1.1:0):fe.id==="closeCut"?z?ue=6.2-(Pe?1.2:0)-(r.lastChosenId==="pursuitCut"?.6:0):S&&h>2.85&&h<=4.05&&Math.abs(r.drift)<1.9&&r.flight<1.3?ue=5.4:k||P||C||b?ue=(k&&!z&&!r.openFloor&&!P&&!r.whiffs&&h<=4.15?2.6:3.9)+(h>=2.65?.85:-.15)+(P?.6:0)-(Pe?1.25:0)-(r.lastChosenId==="pursuitCut"?.6:0):M?ue=3.25+(h>=2.4?.7:-.35)-(Pe?1.45:0)-(r.lastChosenId==="pursuitCut"?.65:0):ue=2.1+(h>=2.75?.95:-.6)-(Pe?1.1:0):fe.id==="sweep"?M?ue=r.exchange?2.75+(Math.abs(r.orbit)>1.8?.35:0)-(Pe?2.45:0):5.2:k||P||C?ue=2.95+(P&&h<=2.4?.85:-.2)-(Pe?2.2:0):ue=2.25-(Pe?1.8:0):fe.id==="quick"?M?ue=3.2+(h<=2.75?.55:-.65)+(r.pressure>.8?.45:0)-(Pe?1.5:0):r.pressure>1.35||r.bait?ue=4.3-(Pe?1.2:0):k||P||C?ue=2.45+(h<=2?.7:-.5)-(Pe?1.35:0):ue=2.4-(Pe?1.1:0):fe.id==="opening"&&(ue=r.exchange?2.35-(Pe?1.15:0):4.9),fe.score=At(ue)}let E=null,O="seededMix",U=!1,q=N("copy"),Q=N("pursuit"),he=N("closeCut"),ne=N("sweep"),X=N("quick"),re=N("opening");if(f&&q?.eligible)E=q,O="rangedCopy";else if(T&&Q?.eligible)E=Q,O="flankCutoff";else if(r.bait&&(e.clock-r.lastRoll<.76||r.rolls>.45&&i.repeats>=2)&&Q?.eligible)E=Q,O="baitCatch";else if(wc(e,r)&&(Q?.eligible||he?.eligible))E=Q?.eligible?Q:he,O="punishOverextend";else if(S&&!r.bait&&h>2.85&&h<=4.05&&Math.abs(r.drift)<1.9&&r.flight<1.3&&he?.eligible)E=he,O="closingCarryLunge";else if(Ho(t,e,n)&&!r.escapes.length&&!r.bait&&Math.abs(r.drift)>2.75&&ne?.eligible)E=ne,O="rangedDashSweep";else if(q?.eligible&&w&&(!r.whiffs||x.outcome==="hit"||r.exchange<2))E=q,O="freshCopy";else if(M)if(!r.exchange&&ne?.eligible)E=ne,O="orbitOpenSweep";else{let fe=J.slice().sort((Re,$e)=>$e.score-Re.score),ue=fe[0],Pe=ue?fe.filter(Re=>ue.score-Re.score<=.85):[];Pe.length>1?(E=Pe[Ja(t,r,"orbitMix",Pe.length)],U=!0,O=B?"streakBreakOrbit":E.id==="sweep"?"orbitSweepMix":E.id==="quick"?"orbitPressure":"orbitCutoff"):ue&&(E=ue,O=J.length===1?"onlySafeMove":B?"streakBreakOrbit":"orbitCutoff")}else if(t.rules.tier==="hard"&&!r.exchange&&C&&!r.bait&&!r.crossing&&!r.escapes.length&&r.flight<-1.8&&h<=2.9&&X?.eligible)E=X,O="rushIntercept";else if(k||P||C||b){let fe=J.slice().sort((Re,$e)=>$e.score-Re.score),ue=fe[0],Pe=ue?fe.filter(Re=>ue.score-Re.score<=.7):[];Pe.length>1?(E=Pe[Ja(t,r,"pursueMix",Pe.length)],U=!0,O=B?"streakBreakPursuit":P?"retreatPunish":"pursuitMix"):ue&&(E=ue,O=J.length===1?"onlySafeMove":z?"pursuitLunge":P?"retreatPunish":"pursuitIntercept")}else if(r.crossing?.plan==="intercept"&&Q?.eligible)E=Q,O="crossingIntercept";else if((r.pressure>1.35||r.bait)&&X?.eligible)E=X,O="pressureQuick";else if(q?.eligible&&r.whiffs<2&&Ja(t,r,"recall",3)){let fe=g&&h<=E0(g)+.25?g:q.move,ue=gc(fe);q.attackKey=ue,E={...q,move:fe,attackKey:ue},O="copyRecall",U=!0}else if(!r.exchange&&re?.eligible)E=re,O="neutralOpener";else{let ue=[X,ne,re][Ja(t,r,"cut",3)];if(ue?.eligible&&!(ue.id==="sweep"&&L==="sweep"&&J.length>1))E=ue,U=!0,O=B?"streakBreakNeutral":"seededNeutral";else{let Pe=J.slice().sort((me,Me)=>Me.score-me.score),Re=Pe[0],$e=Re?Pe.filter(me=>Re.score-me.score<=.65):[];$e.length>1?(E=$e[Ja(t,r,"neutralMix",$e.length)],U=!0,O=B?"streakBreakNeutral":"seededNeutral"):Re&&(E=Re,O=J.length===1?"onlySafeMove":B?"streakBreakNeutral":"neutralBest")}}E||(E=Y[0]??{id:"pursuit",move:c,attackKey:"pursuit",role:"cutoff",native:!0},O="fallbackSafe");let we=D.filter(fe=>fe.eligible&&fe.id!=="feint"),Te=we.filter(fe=>fe.id!==E.id).map(fe=>fe.id),De={tick:e.ticks,exchange:r.exchange,source:"selector",chosen:E.id,attackKey:E.attackKey,role:E.role,reason:O,seeded:U,streak:{previousKey:L,runLength:A,capped:B},context:F,eligibleCount:we.length,eligibleNativeCount:J.length,alternatives:Te,candidates:D.map(({id:fe,attackKey:ue,role:Pe,native:Re,eligible:$e,rejectReason:me,score:Me})=>({id:fe,attackKey:ue,role:Pe,native:Re,eligible:$e,rejectReason:me,score:Me}))};return{move:E.move,decision:De}}function bc(t,e,n,a,i,r,o=null){return Nu(t,e,o?.player??t.unit("p1"),{opening:n,sweep:a,pursuit:i,quick:r,pursuitCut:o?.pursuitCut??null,shot:!!o?.shot,reply:o?.reply??null}).move}function N0(t,e,n,a,i){let r=e.mind.tactics,o=a.plant-i,s=ae(e,n),c=a.orbitScale??1,l=a.leadAim!=null?a.leadAim:a.flank?j(e,n)+a.bias:a.move?.habitBias?j(e,n)+a.move.habitBias:a.intercept?H0(t,e,n,a.bias,c):j(e,n);if(Vt(e,l,t.tick,a.pivot?12.8:6.4),o<=0){a.flank||(a.origin={x:n.x,z:n.z,yaw:j(e,n)}),rt(r);return}if(a.move.airborne||a.move.air)return;let u=a.intercept&&(r.flight>1.3||!!a.move.fullLunge),f=Wr[t.rules.tier],d=e.mind.spar?f.sprint:f.huntSprint,p=u?d:a.intercept?f.pursuit:3.9,h=se((s-a.range)*5+(a.intercept?Math.max(0,r.flight)*(u?1.5:1):0),0,p),m=a.move.fullLunge?Math.min(1,o/5):Math.min(1,o/7);Gr(t,e,l,h*m,0)}var Xu=7.5,K0=5.4,Or={easy:{lead:30,perfect:12,cooldown:20,power:72,delay:13,commit:21,reach:1.16,pursuit:7,predict:8},hard:{lead:20,perfect:10,cooldown:16,power:91,delay:11,commit:16,reach:1.28,pursuit:9,predict:15},nightmare:{lead:20,perfect:10,cooldown:13,power:110,delay:9,commit:13,reach:1.32,pursuit:10,predict:13,feint:47}},hn=({x:t,z:e})=>({x:t,z:e}),Y0=t=>{let{yaw:e}=Xe(t);return{pane:t,yaw:e,x:-xa*oe(e),z:-xa*te(e)}},Rn=(t,e,n,a,i)=>t.emit("morrow",e,a.x,0,a.z,{cue:n,...i});function Pa(t,e,n,a=0){return{x:t.x+oe(e)*n+te(e)*a,z:t.z+te(e)*n-oe(e)*a}}function Ba(t,e,n,a,i){t.x=Fe(e.x,n.x,a),t.z=Fe(e.z,n.z,a),Be(t,i)}function bi(t,e,n){t.stage=e,t.frame=t.progress=0,t.frames=n}function ya(t,e,n){let a=e.mind,i=a.tactics,r=ae(e,n);if(a.focus||a.phase>=2||a.broken>=7||r>6.2||e.clock<a.executionAt||!a.practiceExecution&&(!i.exchange||i.observed<2||e.clock-i.lastAttack>2.15||!(i.pressure>=.95||i.heavy||i.missed)))return;let o=Un(a.panes,e,n,()=>!0),s=Un(a.panes,n,e,(w,M)=>M!==o&&w.move&&te(j(n,Xe(M))-j(n,e))>.62),c=s>=0?s:Un(a.panes,n,e,(w,M)=>M!==o);if(o<0||c<0)return;let l=j(e,n),u=r>4.05&&t.rules.tier!=="easy"?"tackle":"shove",{spacing:f,contact:d}=Xn(u+"_a"),p={...hn(n),y:0},h=Pa(p,l,-f),m=Or[t.rules.tier],v=Math.max(m.lead,Math.ceil(ae(e,h)/(Xu*t.tick))),x=Math.round(d/t.tick),g=u==="shove"?m.commit:x,y={radius:e.radius,entry:Y0(o),exit:Y0(c),take:u,yaw:l,mark:p,origin:h,reach:m.reach,locked:!1,feint:!1,ghost:null,samples:[hn(n)],spacing:f,prepare:v,contact:d,lead:v+x-g,rush:g,reversed:!1,perfect:!1,steer:0};return bi(y,"windup",y.lead),y}function Z0(t,e,n){let a=e.mind;a.execution=n;let i=n.take==="tackle"?.66:n.spacing;e.radius=Math.max(0,i-t.unit("p1").radius),a.practiceExecution=!1,a.executionAt=e.clock+Or[t.rules.tier].cooldown,a.warning={...hn(n.mark),yaw:n.yaw,halfAngle:st,reach:n.reach,locked:!1,perfect:!1,kind:"execution",progress:0},rt(a.tactics),a.tactics.exchange++,e.yaw=n.yaw,Rn(t,e,"execution",n.mark)}function Nw(t,e,n,a,i){let r=Or[t.rules.tier],o=a.samples;if(o.push(hn(n)),o.length>r.delay+7&&o.shift(),i===r.feint&&(a.ghost={...a.mark},a.feint=!0,Rn(t,e,"feint",a.ghost)),a.feint&&i>r.feint-9)return;a.feint=!1;let s=o.length-1-r.delay;if(s<=0)return;let c=o[s],l=o[0],u=Math.min((r.delay+r.predict)/s,1.95/Math.max(.001,ae(c,l))),f={x:c.x+(c.x-l.x)*u,z:c.z+(c.z-l.z)*u},d=Math.min(.5,r.pursuit*t.tick/Math.max(.001,ae(a.mark,f)));Ba(a.mark,a.mark,f,d,t.rules.ring);let p=5.4*t.tick;if(a.yaw+=se(ot(a.yaw,j(e,a.mark)),-p,p),a.origin=Pa(a.mark,a.yaw,-a.spacing),a.take==="shove"){let h=(Xu*(i-r.commit)+K0*r.commit)*t.tick,m=ae(e,a.origin);m>h&&(Ba(a.origin,e,a.origin,h/m,t.rules.ring),Object.assign(a.mark,Pa(a.origin,a.yaw,a.spacing)),Be(a.mark,t.rules.ring))}i===r.commit&&(a.locked=!0,a.samples=null,Rn(t,e,"commit",a.mark)),Object.assign(e.mind.warning,{x:a.mark.x,z:a.mark.z,yaw:a.yaw,locked:a.locked})}function Yw(t,e,n,a){let{ring:i}=t.rules,r=Xu*t.tick,o=Math.max(1,a.prepare-a.frame+1),s=Math.min(1/o,r/Math.max(.001,ae(e,a.origin))),c=hn(e);if(e.yaw=a.yaw,Ba(e,e,a.origin,s,i),a.take==="shove"&&ae(e,n)<Math.min(a.spacing,ae(c,n))){let u=Pa(n,j(n,e),a.spacing);Ba(e,c,u,Math.min(1,r/Math.max(.001,ae(c,u))),i)}let l=ae(c,e)>.001;a.progress===1||a.frame>=a.prepare&&!l?ee(e,Xn(a.take+"_a").clip,(a.frame-a.prepare)*t.tick):l?St(e,"run_combat_fast_loop",t.tick):ee(e,"parry_l",Math.min(.24,a.frame*t.tick))}function Pc(t,e,n,a,i,r,o,s=1){let c=Xn(a,i),l=Pa(e,n,c.forward,c.lateral);Ba(t,o??l,l,s,r),t.yaw=n+c.yaw,ee(t,c.clip,i)}function Xw(t,e,n,a){let i=e.mind,r=Or[t.rules.tier],o=ae(n,a.mark)<=i.warning.reach;i.warning=null,a.perfect=!1;let s=o&&vd(t,n,{power:r.power,parry:!0,clearance:1.12});if(s==="parried"){if(i.tactics.reversals++,n.clock-n.action.start>=r.perfect*t.tick-1e-9){oo(t,n,e);return}oo(t,n,null,!0),a.reversed=!0,[a.entry,a.exit]=[a.exit,a.entry]}else if(s!=="hurt"){s==="evaded"&&hd(t,n),Rn(t,e,"evade",n),e.radius=a.radius,a.miss=a.take==="tackle"?"slide":"pivot",a.start=hn(e),bi(a,"miss",Math.round(wa(a.miss).end/t.tick));return}n.held=!0,n.action=n.queue=n.airJump=n.stride=null,n.air=n.trail=n.combo=0,n.dashing=n.airSpent=!1,Go(t,e,n),e.solid=!1,e.recoil=n.recoil=null,n.hitstop=e.hitstop=a.reversed?.083:.05;let c=a.reversed?n:e,l=a.reversed?e:n;a.start={...hn(c),y:c.y},a.caught={...hn(l),y:l.y},a.leadYaw=a.yaw+(a.reversed?st:0);let u=Xn(a.take+"_a",a.contact),f=Pa(c,a.leadYaw,u.spacing-u.forward,-u.lateral);a.socket={x:Fe(f.x,l.x,.5),z:Fe(f.z,l.z,.5)},a.base=Pa(a.socket,a.leadYaw,-u.spacing),a.mark={...a.caught},Rn(t,e,a.reversed?"turnback":"clinch",l),bi(a,"clinch",a.take==="tackle"?6:a.reversed?10:12)}function Kw(t,e,n,a){let i=Se(e.progress*1.6),r=e.contact+e.frame*t.tick;if(Pc(n,e.base,e.leadYaw,e.take+"_a",r,t.rules.ring,e.start,i),Pc(a,e.socket,e.leadYaw+st,e.take+"_v",r,t.rules.ring,e.caught,i),n.y=e.start.y*(1-i),a.y=e.caught.y*(1-i),e.progress<1)return;e.release=r,e.sinceRelease=0,e.from=hn(a),e.to=Pa(e.entry,e.entry.yaw,.41),e.launchYaw=j(e.from,e.to),e.follow=hn(n);let o=e.reversed?se(ae(e.from,e.to)/34,.18,.28):se(ae(e.from,e.to)/30,.2,.36);bi(e,"launch",Math.round(o/t.tick))}function Zw(t,e,n){let a=e.sinceRelease+=n.tick;if(e.take==="tackle"){let i=wa("slide",a);if(Ba(t,e.follow,Pa(e.follow,e.leadYaw,i.forward,i.lateral),1,n.rules.ring),a<=i.end)ee(t,i.clip,a),t.yaw=e.leadYaw;else{t.yaw=e.leadYaw+st;let r=n.content.weapons.get(t.weapon).idle;St(t,r,n.tick)}}else Pc(t,e.base,e.leadYaw,"shove_a",e.release+a,n.rules.ring)}var Vo=15/30,No=wa("push",Vo),Yu=wa("push",No.end),zc=Yu.end-Vo,J0=zc+.4,Sc=.26,Q0=.08,j0=1.65,X0=1.55;function Jw(t,e,n,a){let i=n.progress;if(n.stage==="launch"){let r=(n.frame-n.frames)*t.tick+.23333333333333334;if(r<0?ee(a,Xn(n.take+"_v").clip,n.release+n.frame*t.tick):ee(a,wa("push").clip,r),Ba(a,n.from,n.to,i*(1.32-.32*i),t.rules.ring),a.yaw=n.leadYaw+st+ot(n.leadYaw,n.launchYaw)*Se(i),a.y=1.05*i+.6*oe(st*i),a.opacity=1-Se((i-.84)/.16),i<1)return;if(Rn(t,e,"ingress",n.entry,{pane:n.entry.pane}),n.reversed){e.present=!1;let o=pi(e.mind,n.entry.pane);Rn(t,e,"shatter",n.entry,{pane:o,site:n.entry})}bi(n,"through",n.reversed?9:13)}else if(n.stage==="through"){if(a.opacity=0,i<1)return;n.lip=Pa(n.exit,n.exit.yaw,.41),n.outYaw=n.exit.yaw+n.steer*.48,n.floor=Pa(n.lip,n.outYaw,4.45),Ba(a,n.lip,n.lip,1,t.rules.ring),a.yaw=n.outYaw+st,Rn(t,e,"egress",n.exit,{pane:n.exit.pane}),bi(n,"exit",n.reversed?8:10)}else{if(Ba(a,n.lip,n.floor,i*(1.26-.26*i),t.rules.ring),a.y=1.05*(1-i*i),a.opacity=Se(i/.24),ee(a,wa("push").clip,Fe(7/30,Vo,i)),i<1)return;n.rest=Pa(n.floor,n.outYaw,No.forward-Yu.forward,No.lateral-Yu.lateral);let r=n.reversed?J0+wa("rise").end:Sc+Q0+wa("rise").end/j0;bi(n,"recover",Math.round(r/t.tick)),Rn(t,e,"slam",a);let o=n.reversed?t.events.at(-1):null;n.reversed?(e.present=!0,t.unit("p1").held=!1):t.emit("hurt",a,a.x,.24,a.z);let s=us(t,a,n.reversed?88:Or[t.rules.tier].power);o&&(o.reversed=!0,o.damage=s)}}function Ku(t,e,n){return!!t.held&&e?.stage==="recover"&&!e.reversed&&!e.rise&&!e.dodge&&fd(n)&&rl(t.decks[t.weapon].cooldown[n]??0,t.clock)}function ev(t,e,n,a){let i=a?.dodge&&!e.pressed.dodge;if(e.pressed.dodge=!!a?.dodge,n.rise||n.dodge)return;let r=a?.skills??(i?[{action:"roll"}]:[]);for(let o of r){if(o.up||!o.action||o.cancel)continue;let s=t.skill(e,o.action);if(s?.weapon===e.weapon&&Ku(e,n,s.id)){n.dodge=s.id;return}}}function Qw(t,e,n,a){let i=e.frame*t.tick,r=e.reversed?zc:Sc,o=e.reversed?J0:e.dodge?Sc:Sc+Q0;if(n.yaw=e.outYaw+st,i<=r){let d=r>0?i/r:1,p=wa("push",Vo+d*zc),h=Pa(e.floor,e.outYaw,No.forward-p.forward,No.lateral-p.lateral);Ba(n,h,h,1,t.rules.ring),ee(n,p.clip,Vo+d*zc);return}if(i<o){ee(n,wa("prone").clip,i-r);return}e.rise||(e.rise="rise",e.riseAt=Math.min(i,o),!e.reversed&&e.dodge&&rl(n.decks[n.weapon].cooldown[e.dodge]??0,n.clock)&&(fp(t,n,n.weapon,e.dodge),e.rise="roll",e.riseAt=Math.max(o,i-t.tick),e.frames=Math.round((e.riseAt+wa(e.rise).end/X0)/t.tick),e.progress=se(e.frame/e.frames)));let s=e.reversed?1:e.rise==="roll"?X0:j0,c=(i-(e.riseAt??o))*s,l=wa(e.rise,c),u=Pa(e.rest,e.outYaw,-l.forward,-l.lateral);Ba(n,u,u,1,t.rules.ring),ee(n,l.clip,c);let f=e.rise==="roll"?.57:1.05;n.yaw+=ot(n.yaw,j(n,a))*Se((c-f)/(l.end-f))}function tv(t,e,n){let a=e.mind,i=a.execution,{ring:r}=t.rules;if(i.progress=se(++i.frame/i.frames),i.stage==="windup"||i.stage==="rush"){let c=i.stage==="windup"?i.frame:i.lead+i.frame;if(a.warning.progress=c/(i.lead+i.rush),i.locked||Nw(t,e,n,i,i.lead+i.rush-c),i.stage==="windup")Yw(t,e,n,i),i.progress===1&&bi(i,"rush",i.rush);else{let l=i.frames-i.frame;if(i.take==="shove"){let u=Math.min(1/(l+1),K0*t.tick/Math.max(.001,ae(e,i.origin)));Ba(e,e,i.origin,u,r),ee(e,Xn("shove_a").clip,i.contact-l*t.tick)}else{let u=hn(e);Pc(e,i.origin,i.yaw,"tackle_a",i.frame*t.tick,r);let f=11*t.tick,d=ae(u,e);d>f&&Ba(e,u,e,f/d,r)}!i.perfect&&l<=Or[t.rules.tier].perfect&&(a.warning.perfect=i.perfect=!0,Rn(t,e,"catch",e)),i.progress===1&&Xw(t,e,n,i)}return}if(i.stage==="miss"){let c=i.frame*t.tick,l=wa(i.miss,c);return Ba(e,i.start,Pa(i.start,i.yaw,l.forward,l.lateral),1,r),ee(e,l.clip,c),e.yaw=i.yaw+l.yaw,i.progress===1?(i.miss==="slide"&&(e.yaw+=st,ee(e,"idle_combat",0,!0)),.48):void 0}let o=i.reversed?n:e,s=i.reversed?e:n;if(i.stage==="clinch")Kw(t,i,o,s);else if(i.stage==="recover"){if(i.reversed||(St(e,"idle_combat",t.tick),mt(e,n,.18)),Qw(t,i,s,o),i.progress===1)return e.solid=!0,n.held=!1,i.reversed?.86:.26}else Zw(o,i,t),Jw(t,e,i,s);Object.assign(i.mark,{x:s.x,y:s.y,z:s.z})}var av={easy:{stock:1,refill:200,rest:71,read:1,angle:0},hard:{stock:2,refill:161,rest:48,read:2,angle:1},nightmare:{stock:3,refill:135,rest:35,read:3,angle:2}};function nv(t){return{charges:av[t].stock,next:0,ready:0,count:0,last:-1,active:null,close:!1,previous:null,spentAt:-1,answered:-1}}function jw(t,e,n,a,i){let r=e.mind.tactics,o=j(n,e),s=j(e,n),c=.28,l=n.x+r.vx*c,u=n.z+r.vz*c,f=ae(n,e),d,p=-1/0;for(let h=0;h<8;h++){let m=Sa(t,e,n,h);if(!m)continue;let v=m.endX-l,x=m.endZ-u,g=v*te(o)-x*oe(o),y=ke(v,x),w=t.rules.ring-ke(m.endX,m.endZ);if(i&&y>f-1.1||a?.area&&y<a.range+.25||!i&&!a?.area&&Math.abs(g)<1.25)continue;let M=r.drift>1?1:r.drift<-1?-1:r.side,k=Math.max(0,2.5-w)*2+Math.abs(y-2.2)*(i?1.25:.74)+(y<1.6?1:0),P=Math.min(2.4,Math.abs(g))*(a?.area?.2:i?.98:1)-k+(g*M<0?.37:0)+(a?.area?Math.min(y-a.range,1.5):0);P<=p||(p=P,d=m)}return d&&(d.line=s,d.avoid=a?.start??-1,d.area=!!a?.area,d.press=i),d}function Cc(t,e,n,a){let i=t.mind.duelist;i.charges===e.stock&&(i.next=t.ticks+e.refill),i.charges--,i.ready=t.ticks+e.rest,i.count++,i.last=a?.start??i.last,i.active=n,i.spentAt=t.ticks,i.close=!1,rt(t.mind.tactics)}function qr(t,e){let n=e.mind.duelist,a=av[t.rules.tier];for(;n.charges<a.stock&&e.ticks>=n.next;)n.charges++,n.next+=a.refill;return a}function ma(t,e){let n=e.mind.duelist;return qr(t,e),n.charges>0&&e.ticks>=n.ready}function _c(t,e,n,a){return Lc(t,e,n,"combo",a,null)}function Ur(t,e,n,a,i=null){return Lc(t,e,n,"mindgame",a,i)}function Lc(t,e,n,a,i,r){let o=e.mind.duelist,s=qr(t,e);if(o.charges<=0||e.ticks<o.ready||!n)return!1;n[a]=i,r&&(n.line=j(e,r),n.avoid=r.start??-1,n.area=!!r.area),Cc(e,s,n,r);let c=e.yaw+n.dir*st/4;return t.emit("morrow",e,e.x,.08,e.z,{cue:"quickstep",dir:n.dir,yaw:c,length:ke(n.endX-e.x,n.endZ-e.z)}),o.previous="footwork",ee(e,n.clip,0),!0}function iv(t,e,n){return Lc(t,e,n,"arena","arenaFlank",null)}function rv(t,e,n,a,i=null){return n?(n.line=i??e.yaw,n.adaptSlip=!0,n.area=!1,Lc(t,e,n,"adapt",a,null)):!1}function ov(t,e,n,a,i=!1){let r=e.mind.duelist,o=qr(t,e);if(r.charges<=0||e.ticks<r.ready)return!1;let s=au(e,{ranged:!1,eta:i?6:12},n,i);return s.adapt=a,Cc(e,o,s,null),r.previous="ward",Hs(t,e,s),!0}function sv(t,e,n,a,i){let r=e.mind,o=r.tactics,s=r.duelist,c=qr(t,e),l=!!i?.defendOnly||!!r.chain;if(!s.charges||e.ticks<s.ready||o.bait||o.intent==="cutoff"||r.routePane>=0||r.practiceExecution||r.bladePlan?.practice||r.verdict||r.rehearsal||r.final)return;let u=ae(n,e),f=r.wait-e.clock;s.close&&(u<=4.5||e.clock-r.since>.36)&&(s.close=!1);let p=!o.exchange&&!s.count?o.intent==="study"?1.4:.67:o.whiffs?0:.32;if(f>p)return;let h=a&&a.start!==s.last&&u<=a.range+.38&&a.eta<=22&&(a.ranged||a.eta>0)&&te(j(e,a)-e.yaw)>.2;if(h&&a.ranged&&u<=4.5&&s.answered===o.exchange||s.close&&f>0&&h&&a.ranged)return;let v=!r.spar&&!a&&!o.exchange&&!s.count&&o.intent==="pursue"&&u>7.15&&o.flight>2.5&&Math.abs(o.drift)<1.5&&!o.crossing&&te(j(e,n)-e.yaw)>.96||!a&&f<=0&&u>7.35&&o.flight>2.5&&Math.abs(o.drift)<1.5&&o.intent==="pursue"&&!o.crossing&&te(j(e,n)-e.yaw)>.96,x=!r.spar&&!h&&f<=0&&u>4.2&&!o.escapes.length&&(o.retreatReads??0)>=1&&o.intent!=="withdraw"&&o.exchange>=1,g=v||x||(!h||s.close&&a.ranged)&&f<=0&&u>4.5&&(o.exchange||r.spar||s.close)&&(s.close||o.flight>1.25&&o.exchange&&!o.escapes.length||u>7.5&&o.observed&&o.intent!=="withdraw"),y=!g&&!h&&f<.16&&u<3.35&&o.exchange&&o.pressure>1.25&&!o.escapes.length&&o.lastAttack>r.since-.7&&(s.previous!=="footwork"||e.ticks-s.spentAt>135)&&(c.angle===2||o.intent==="withdraw");if(!h&&(l||r.combo?.active||r.mindgame?.active||r.arena?.active||r.adapt?.active)||!h&&!g&&!y||y&&!r.spar&&f>0&&ya(t,e,n))return;let w=h?a:null,M=ln(t.state.seed,s.count,"blade",4),k=w&&!w.ranged&&!w.area&&M<c.read,z=w&&w.eta>=10&&(w.area||!w.ranged&&(w.heavy||s.previous==="ward"||M>=c.read)||w.ranged&&s.previous==="ward"&&c.angle&&u>4.5);if(g||z||y){let b=v?Sa(t,e,n,0,{fullStride:!0}):jw(t,e,n,w,!!g||!!w?.ranged);if(b){v?Object.assign(b,{fullStride:!0,press:!0,avoid:-1}):x&&Object.assign(b,{press:!0,retreatDrive:!0}),Cc(e,c,b,w);let T=e.yaw+b.dir*st/4;if(!r.spar&&(v||x)){let C=kt(e.x,e.z,j(e,n),t.rules.ring),S=o.recentNative??[];Qi(e,{tick:e.ticks,exchange:o.exchange,source:"pursuitStep",chosen:"quickstep",attackKey:null,role:"mobility",reason:v?"fullStridePursuit":"retreatDriveStep",seeded:!1,streak:{previousKey:S.at(-1)??null,runLength:S.length>=2&&S[0]===S[1]?2:S.length?1:0,capped:!1},context:{gap:At(u),flight:At(o.flight),drift:At(o.drift),orbit:At(o.orbit),pressure:At(o.pressure),whiffs:o.whiffs,retreatReads:o.retreatReads??0,escapes:o.escapes.length,charges:s.charges,intent:o.intent,rimClear:At(C)},eligibleCount:1,eligibleNativeCount:0,alternatives:[],candidates:[{id:"quickstep",attackKey:null,role:"mobility",native:!1,eligible:!0,rejectReason:null,score:1}]})}return t.emit("morrow",e,e.x,.08,e.z,{cue:"quickstep",dir:b.dir,yaw:T,length:ke(b.endX-e.x,b.endZ-e.z)}),s.previous="footwork",ee(e,b.clip,0),"footwork"}}if(!h||w.area||w.eta>(k?9:16)||w.eta<3&&!w.ranged)return;let P=au(e,w,o.side,k);return Cc(e,c,P,w),s.previous="ward",Hs(t,e,P),"ward"}function cv(t,e,n){let a=e.mind,i=a.duelist,r=i.active,o=a.stage==="footwork";if(!(o?p1(t,e,n,r):Hs(t,e,r)))return;let s=ae(e,n),c=o?!r.blocked:r.contacts>0;if(i.active=null,r.adapt)return c||(i.ready=Math.max(i.ready,e.ticks+Math.ceil(.43/t.tick))),{rest:c?0:.43,adapt:r.adapt,ward:!o,met:c,blocked:o?!c:!1,counter:!o&&r.turned&&s<=3.6?nu(r):null};if(o&&(r.combo||r.mindgame||r.arena)){c||(i.ready=Math.max(i.ready,e.ticks+Math.ceil(.43/t.tick)));let l=r.combo?"combo":r.mindgame?"mindgame":"arena";return{rest:c?0:.43,[l]:r[l],blocked:!c}}if(!c)return i.ready=Math.max(i.ready,e.ticks+Math.ceil(.43/t.tick)),{rest:.43};if(r.fullStride){if(!a.spar){let l=a.tactics,u=l.recentNative??[],f=u.length>=2&&u[0]==="pursuit"&&u[1]==="pursuit",d=te(j(e,n)-e.yaw)>.72,h=l.flight>1.35?2.45:2.55,m=l.flight>4.6?2.85:3.72,v=kt(e.x,e.z,j(e,n),t.rules.ring);return d&&!f&&v>=2.65&&s>=h&&s<=m?{rest:0,pursue:!0,keepRead:!0,attack:"pursuitCut"}:{rest:0,pursue:!0,keepRead:!0,carrySpeed:5.6}}return{rest:0,pursue:!0}}if(!a.spar&&!a.tactics.exchange&&!r.ranged&&!r.press)return{rest:.12};if(r.turned&&s<=3.6)return{counter:nu(r)};if(i.close=s>4.5&&(r.ranged||r.press)&&i.charges>0,i.close)return{rest:Math.max(0,i.ready-e.ticks)*t.tick,pursue:!0};if(!a.spar&&!a.tactics.exchange&&r.ranged)return{rest:.11,pursue:!0};if(r.retreatDrive)return{rest:0,pursue:!0,keepRead:!0};if(s<=4.05&&te(j(e,n)-e.yaw)>.54){let l=s>(Qa(e,n)?3.05:2.65)?"pursuit":"quick",u=a.tactics.recentNative??[];return!a.spar&&u.length>=2&&u[0]===l&&u[1]===l&&s<=(l==="quick"?3.15:3.75)?{rest:0,pursue:!!(r.ranged||r.press),keepRead:!0}:{attack:l}}return{rest:.11,pursue:!!(r.ranged||r.press)}}function lv(t,e,n,a){let i=e.mind,r=i.duelist.active;if(!r||!a)return!1;if(i.stage==="ward")return u1(t,e,n,a,r);let o=r.adaptSlip?!a.ranged:r.avoid===(n.action??n).start;if(i.stage!=="footwork"||r.fullStride||r.area||a.area||!o||r.frame<6||r.frame>19)return!1;let s=(e.x-r.x)*te(r.line)-(e.z-r.z)*oe(r.line);return Math.abs(s)<(a.ranged?.55:1.02)?!1:(t.emit("morrow",e,e.x,.7,e.z,{cue:"slip"}),!0)}var Zu=3.86955,je={id:"attack",clip:"run_attack_01",at:.25,length:.68,reach:4.15,responseLead:.31,lunge:!0},Ju={id:"attack",native:"pursuitCut",clip:"run_attack_01",at:.25,length:.68,reach:5.65,halfAngle:.44,responseLead:.31,lunge:!0,fullLunge:!0},Tc=[0,.5275,1.0612,1.5958,2.1261,2.6469,3.1529,3.6391,4.1];function Ac(t){let e=se(t*30,0,Tc.length-1),n=Math.min(Math.floor(e),Tc.length-2);return Fe(Tc[n],Tc[n+1],e-n)}function uv(t,e,n,a,i,r){if(a.move.fullLunge){if(r<=0)return;let c=a.drive??Zu,l=Math.max(0,c-(a.driven??0));if(l<=0)return;let u=Math.min(l,Ac(r*t.tick)-Ac((r-1)*t.tick));if(u<=0)return;let f=oe(i.yaw),d=te(i.yaw),p=n.x-e.x,h=n.z-e.z,m=p*f+h*d,v=Math.abs(p*d-h*f),x=e.radius+n.radius,g=u;if(m>0&&v<x){let y=Math.max(0,m-Math.sqrt(Math.max(0,x*x-v*v)));g=Math.min(g,y)}if(g>0){let y=e.x,w=e.z;na(t,e,i.yaw,g),a.driven=(a.driven??0)+ke(e.x-y,e.z-w)}return}r===0&&(a.drive=Math.min(2.4,Math.max(0,ae(e,n)-1.62)));let o=r>0?Ac(r*t.tick)-Ac((r-1)*t.tick):0,s=Math.min(a.drive*o/3.86955,ae(n,e)-e.radius-n.radius);s>0&&na(t,e,i.yaw,s)}var ey=Object.freeze([0,.3674,.7523,1.0814,1.2811,1.3095,1.3095,1.3095,1.5034,1.9657,2.5175,2.9798,3.1736,3.1736,3.1736]),ty=Object.freeze([0,.0327,.5341,1.0084,1.4466,1.8423,2.197,2.5121,2.7891,3.0295,3.2347,3.4062,3.5454,3.6539,3.7331,3.7844,3.8094,3.8124]);function Qu(t,e){let n=se(e*30,0,t.length-1),a=Math.min(Math.floor(n),t.length-2);return Fe(t[a],t[a+1],n-a)}var ay=Object.freeze({drawCut:ey,cleaveCut:ty}),lt=Object.freeze({id:"drawCut",native:"drawCut",clip:"review_nodachi_combo_attack_03_01",at:.41,switchAt:.62,length:.8,reach:4.35,halfAngle:.9,responseLead:.36,power:42,comboRole:"escapeCatch",maxDrive:2.35}),on=Object.freeze({id:"cleaveCut",native:"cleaveCut",clip:"review_nodachi_combo_attack_02_04",at:.487,length:.96,reach:4.05,halfAngle:.92,responseLead:.36,heavy:!0,power:52,comboRole:"guardBreak",maxDrive:1.95}),Lt=Object.freeze({id:"moonArc",native:"moonArc",clip:"review_nodachi_skill_06_stop",at:.18,switchAt:.38,length:.48,reach:3.65,halfAngle:1.58,responseLead:.34,heavy:!0,power:48,comboRole:"wideFinish",maxDrive:0}),sT=Object.freeze({drawCut:lt,cleaveCut:on,moonArc:Lt});function fv(t,e,n,a,i,r){let o=e.mind.tactics,s=ae(e,n),c=o.lastChosenId,l=Math.abs(o.drift)>1||Math.abs(o.orbit)>.75;if(s<=3.15&&(o.pressure>.75||o.whiffs>=1||l||r%3===1)&&c!=="moonArc")return{move:{...Lt,responseLead:.34},phase:"probe",tag:"role:moonArc",terminal:!1};if(s>=2.55&&s<=lt.reach&&i>=1.9&&o.flight<3.2&&c!=="drawCut")return{move:{...lt,responseLead:.34},phase:"probe",tag:"role:drawCut",terminal:!1};if(s<=on.reach&&(o.guards>.35||o.reversals>=1||r%3===2)&&c!=="cleaveCut")return{move:{...on,responseLead:.36},phase:"followup",tag:"role:cleaveCut",terminal:!0};if(s<=lt.reach&&i>=1.9&&c!=="drawCut")return{move:{...lt,responseLead:.34},phase:"probe",tag:"role:drawCut",terminal:!1};if(s<=Lt.reach&&c!=="moonArc")return{move:{...Lt,responseLead:.34},phase:"probe",tag:"role:moonArc",terminal:!1};if(s<=3.15){let u=o.recentNative?.length>=2&&o.recentNative[0]==="quick"&&o.recentNative[1]==="quick";return{move:s<=2.9&&!u?{...a.quick,responseLead:.34}:{...a.opening,responseLead:.42},phase:"probe",tag:"probe",terminal:!1}}return null}function dv(t,e,n,a,i,r,o,s,c,l=!1,u=null){let f=e.mind.tactics,d=ae(e,n),p=o?.seenWeapon??e.mind.combo?.watch?.weapon;if(a==="hit"){let h=Math.abs(f.drift)>1.25||Math.abs(f.orbit)>.85||!!o?.probeEscape;if(Qa(e,n)){if(u!=="moonArc"&&d<=3.45)return{move:{...Lt,responseLead:.3},warnKind:"strike",tag:"hitWide",useLeadAim:!1};if(u!=="drawCut"&&d<=lt.reach&&s>=1.85)return{move:{...lt,responseLead:.28},warnKind:"strike",tag:"hitClose",useLeadAim:!1};if(d<=r.pursuit.reach)return{move:{...r.pursuit,responseLead:.28},warnKind:"strike",tag:"hitClose",useLeadAim:!0}}if(h&&u!=="moonArc"&&d<=Lt.reach)return{move:{...Lt},warnKind:"strike",tag:"hitWide",useLeadAim:!1};if(d>3.05&&u!=="drawCut"&&d<=lt.reach&&s>=1.85)return{move:{...lt},warnKind:"strike",tag:"hitClose",useLeadAim:!1};let m=i.fast??i.heavy;return m&&m.weapon===p&&d<=m.reach&&o.id%2===0?{move:{...m.move,responseLead:.5},warnKind:"copy",tag:"copy:"+m.id,useLeadAim:!1}:u!=="cleaveCut"&&d<=on.reach?{move:{...on},warnKind:"strike",tag:"hitHeavy",useLeadAim:!1}:u!=="moonArc"&&d<=Lt.reach?{move:{...Lt},warnKind:"strike",tag:"hitWide",useLeadAim:!1}:null}if(a==="immune"||c)return u!=="cleaveCut"&&d<=on.reach?{move:{...on},warnKind:"strike",tag:"guardBreakCleave",useLeadAim:!1}:null;if(a==="evaded"||l){let h=f.recentNative??[],m=h.length>=2&&h[0]==="pursuit"&&h[1]==="pursuit";if(ha(e,n)||$o(e,n)){if(u!=="moonArc"&&d<=3.55)return{move:{...Lt,responseLead:.28},warnKind:"strike",tag:"escapeWide",useLeadAim:!1};if(a==="evaded"&&!m&&d<=r.pursuit.reach)return{move:{...r.pursuit,responseLead:.28},warnKind:"strike",tag:"escapePursuit",useLeadAim:!1};if(!m&&d<=je.reach)return{move:{...je,responseLead:.28},warnKind:"strike",tag:"escapeCloseCut",useLeadAim:!1};if(!m&&d<=r.pursuit.reach)return{move:{...r.pursuit,responseLead:.28},warnKind:"strike",tag:"escapePursuit",useLeadAim:!1};if(u!=="drawCut"&&d<=lt.reach&&s>=1.85)return{move:{...lt,responseLead:.28},warnKind:"strike",tag:"escapeDrawCut",useLeadAim:!1}}return u!=="moonArc"&&d<=2.15?{move:{...Lt,responseLead:.38},warnKind:"strike",tag:"escapeWide",useLeadAim:!1}:u!=="drawCut"&&d<=lt.reach&&s>=1.85?{move:{...lt,responseLead:.44},warnKind:"strike",tag:"escapeDrawCut",useLeadAim:!1}:u!=="moonArc"&&d<=Lt.reach?{move:{...Lt,responseLead:.38},warnKind:"strike",tag:"escapeWide",useLeadAim:!1}:d<=r.pursuit.reach?{move:{...r.pursuit,responseLead:.3},warnKind:"strike",tag:"escapePursuit",useLeadAim:!0}:Qa(e,n)&&!m&&d<=je.reach?{move:{...je,responseLead:.3},warnKind:"strike",tag:"escapeCloseCut",useLeadAim:!1}:null}return null}function pv(t,e,n,a,i,r){let{move:o,hits:s}=a;if(!o?.comboRole)return!1;let c=s[0];if(r<0){if(!i)return!1;let u=ke(e.mind.tactics.vxStep,e.mind.tactics.vzStep)>=.2;if(!i.locked&&u)return!1;a.readyAt??=a.index;let f=(a.index-a.readyAt)*t.tick;return i.locked?(o.id==="drawCut"||o.id==="moonArc"?ee(e,o.clip,0):ee(e,"parry_l",Math.min(.28,f)),!0):!1}ee(e,o.clip,r*t.tick),e.trail=Math.abs(r*t.tick-o.at)<=.14?1:0;let l=ay[o.id];if(!l||!o.maxDrive||!i)return!0;if(r===0){let u=kt(i.x,i.z,i.yaw,t.rules.ring),f=Math.max(0,ae(e,n)-1.55),d=o.habitBias?Math.max(f,.95):f,p=Qu(l,o.at);return a.comboDrive=Math.min(o.maxDrive,p,u,d),a.comboDriven=0,a.comboCurveAtHit=Math.max(.01,p),!0}if(r>0&&r<=c.frame&&(a.comboDrive??0)>0){let u=Math.max(0,a.comboDrive-(a.comboDriven??0));if(u<=0)return!0;let f=Math.max(0,Qu(l,r*t.tick)-Qu(l,(r-1)*t.tick)),d=Math.min(1,a.comboDrive/(a.comboCurveAtHit??1)),p=Math.min(u,f*d);if(p<=0)return!0;let h=oe(i.yaw),m=te(i.yaw),v=n.x-e.x,x=n.z-e.z,g=v*h+x*m,y=Math.abs(v*m-x*h),w=e.radius+n.radius,M=p;if(g>0&&y<w){let k=Math.max(0,g-Math.sqrt(Math.max(0,w*w-y*y)));M=Math.min(M,k)}if(M>0){let k=e.x,z=e.z;na(t,e,i.yaw,M),a.comboDriven=(a.comboDriven??0)+ke(e.x-k,e.z-z)}}return!0}var hv=Ha[2],mv=.6;function vv(t,e,n){let i=za.break_guard.end-mv,r=hv.end-.24,o=.56+i+r,s=e.stun>0||e.stunLength?Math.max(o,e.stunLength||n+Math.max(0,e.stun)):o,c=Math.max(0,n),l=Math.min(.56,s*.5),u=Math.min(r,Math.max(.18,s-l)*.45),f=Math.max(l+i,s-u);if(c<l)return ee(e,"hit_combat_f",c);if(c<f){let p=Math.max(.01,f-l),h=Math.min(1,(c-l)/p);return ee(e,za.break_guard.clip,mv+h*i)}let d=c-f;if(e.stun>0||d<u){let p=u>0?Math.min(1,d/u):1;return ee(e,hv.clip,.24+p*r)}return St(e,Ve.idle,t.tick)}function gv(t,e,n){return ee(t,za.flourish.clip,Math.min(.52,.18+e*n))}function ju(t,e){let{end:n}=za.dismiss;return ee(t,za.dismiss.clip,Math.min(n,Math.max(0,e)))}var ny="walk_combat_loop_f_0",iy="walk_combat_loop_b_180",zi={easy:{obsDelay:ca.easy,condTakes:2,condGap:48,condPause:24,condLead:.5,baitRushes:1/0,lureTicks:0,lowHp:.25,intimidateTicks:114,intimidateCd:18,respectAt:5,signature:!1,holdTicks:0,sigCd:14},hard:{obsDelay:ca.hard,condTakes:1,condGap:42,condPause:21,condLead:.4,baitRushes:2,lureTicks:52,lowHp:.32,intimidateTicks:99,intimidateCd:15,respectAt:4,signature:!0,holdTicks:48,sigCd:11},nightmare:{obsDelay:ca.nightmare,condTakes:1,condGap:38,condPause:19,condLead:.34,baitRushes:2,lureTicks:46,lowHp:.38,intimidateTicks:87,intimidateCd:13,respectAt:3,signature:!0,holdTicks:44,sigCd:9}};function $r(t,e){let n=t.mind.mindgame?.cond,a=zi[e];return!n||!a||n.offers<=0||n.sprung?!1:n.offers<3||n.takes>=a.condTakes}function Rc(t,e){return!t.respectShown&&t.preciseCounters>=zi[e].respectAt-1}function Yo(t){let e=t.mind;return!!e.final||!!e.decision||!!e.verdict||!e.focus&&t.health<=t.maxHealth*.1}function Gt(t){t.stage=t.active?`${t.active.kind}:${t.active.stage}`:null}function xv(){return{stage:null,lastReason:null,cond:{offers:0,takes:0,sprung:0,at:0},bait:{rushes:0,at:0,watch:null},intimidateAt:0,composed:0,preciseCounters:0,respectPending:!1,respectShown:!1,respected:!1,signatureAt:0,signatureDone:0,active:null}}function dt(t,e="reset"){let n=t.mind.mindgame;n&&(n.bait.watch=null,n.active&&(n.lastReason=e,n.active=null),Gt(n))}var Fn=(t,e,n,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:n,...a});function wv(t,e,n,a){let i=e.mind.mindgame;if(!i||Yo(e))return;let r=t.events.find(c=>c.kind==="parry"&&c.unit===n.id);!r||!(t.content.weapons.get(n.weapon).moves.get("guard").perfect?r.perfect:a<=5*t.tick+1e-9)||(i.preciseCounters++,!i.respectShown&&i.preciseCounters>=zi[t.rules.tier].respectAt&&(i.respectPending=!0))}function yv(t,e,n,a){let i=e.mind,r=i.mindgame;if(!r||t.result)return;let o=zi[t.rules.tier],s=r.bait.watch;if(s){if(e.clock>s.until||e.stun>0||i.stage==="stunned")!s.counted&&e.clock>s.until&&(r.bait.rushes=Math.max(0,r.bait.rushes-1)),r.bait.watch=null;else if(!s.counted){let c=a?.start>=s.at&&!a.ranged&&ae(e,n)<=4.1,l=n.action?.id==="dash"&&n.action.start>=s.at&&n.clock-n.action.start>=o.obsDelay*t.tick&&ae(e,n)<s.gap-.55;(c||l)&&(s.counted=!0,r.bait.rushes++)}}}function ry(t,e,n,a){let i=j(n,e),r=a.area||a.eta>19,o=r?[3,5,2,6,4]:[1,7,2,6,3,5],s=null,c=-1/0;for(let l of o){let u=Sa(t,e,n,l);if(!u)continue;let f=ke(u.endX-n.x,u.endZ-n.z),d=t.rules.ring-ke(u.endX,u.endZ);if(!(d<.85))if(r){if(f<a.range+.12||f>6.6)continue;let h=(l===3||l===5?.7:l===4?.45:0)-Math.abs(f-(a.range+.65))*.65+Math.min(2,d)*.35;h>c&&(c=h,s=u)}else{let p=(u.endX-n.x)*te(i)-(u.endZ-n.z)*oe(i);if(Math.abs(p)<1.1||f<1.45||f>4.4)continue;let h=Math.min(2.4,Math.abs(p))-Math.abs(f-2.3)*.8+Math.min(2,d)*.35;h>c&&(c=h,s=u)}}return s}function ef(t,e,n){let i=ae(e,n)<2.2?[1,7,2,6]:[0,1,7],r=null,o=-1/0;for(let s of i){let c=Sa(t,e,n,s);if(!c)continue;let l=ke(c.endX-n.x,c.endZ-n.z),u=t.rules.ring-ke(c.endX,c.endZ);if(u<.85||l<1.25||l>3.55)continue;let f=-Math.abs(l-2.1)+Math.min(2,u)*.3;f>o&&(o=f,r=c)}return r}function oy(t,e,n){let a=ae(e,n);for(let i of[4,3,5]){let r=Sa(t,e,n,i);if(!r)continue;if(ke(r.endX-n.x,r.endZ-n.z)>=a+1&&t.rules.ring-ke(r.endX,r.endZ)>=.9)return r}return null}function kv(t,e,n,a){let i=e.mind,r=i.mindgame,o=zi[t.rules.tier];if(!r||!o.signature||Yo(e)||r.active||i.combo?.active||i.arena?.active||i.adapt?.active||i.chain||i.routePane>=0||i.practiceExecution||i.bladePlan?.practice||i.rehearsal||e.clock<r.signatureAt||e.clock<i.openUntil||e.stun>0)return null;let c=!i.tactics.exchange&&!i.duelist.count?i.tactics.intent==="study"?1.4:.67:i.tactics.whiffs?0:.32;if(i.wait-e.clock>c||!a||a.ranged||!(a.charged||a.heavy&&a.id!=="attack"&&a.eta>=12)||a.eta<6||a.eta>54||a.start===i.duelist.last||ae(e,n)>a.range+1.15||!ma(t,e))return null;let u=ry(t,e,n,a);return!u||!Ur(t,e,u,"sigSlip",a)?null:(r.signatureAt=e.clock+o.sigCd,r.active={kind:"signature",stage:"slip",start:e.ticks,threatStart:a.start,struck:!1,guardFirst:-1},Gt(r),Fn(t,e,"signatureSlip"),"footwork")}function tf(t,e,n,a,i){let r=e.mind,o=r.tactics,s=r.mindgame,c=zi[t.rules.tier];if(!s||Yo(e)||s.active||r.combo?.active||r.arena?.active||r.adapt?.active||r.chain||r.routePane>=0||r.practiceExecution||r.bladePlan?.practice||r.rehearsal||e.stun>0||e.clock<r.openUntil||e.clock<r.wait||o.bait||o.intent==="cutoff")return null;if(s.respectPending&&!s.respectShown&&!a){s.respectShown=!0,s.respectPending=!1,s.respected=!0,o.side*=-1,o.intent="circle",s.cond.at=Math.min(s.cond.at,e.clock+1.5),Fn(t,e,"respect");let p=ma(t,e)?oy(t,e,n):null;return p&&Ur(t,e,p,"respectBack")?(s.active={kind:"respect",stage:"step",start:e.ticks},Gt(s),{stage:"footwork"}):(s.active={kind:"respect",stage:"walk",start:e.ticks,duration:30},Gt(s),{stage:"mindgame"})}let l=ae(e,n);if(!a&&o.exchange>=1&&e.clock>=s.intimidateAt&&n.health>0&&n.health<=n.maxHealth*c.lowHp&&l>=2.1&&l<=8.5&&!o.escapes.length)return s.intimidateAt=e.clock+c.intimidateCd,rt(o),s.active={kind:"intimidate",stage:"walk",start:e.ticks,duration:c.intimidateTicks,panicKind:null,panicTick:-1},Gt(s),Fn(t,e,"intimidate"),{stage:"mindgame"};s.cond.offers>=3&&s.cond.takes<c.condTakes&&(s.cond.offers=0,s.cond.takes=0,s.cond.at=Math.max(s.cond.at,e.clock+4.5));let u=!r.spar&&r.memory.findLast(p=>vt(r,p)),f=!!(u&&u.serial!==o.lastMove),d=s.bait.rushes>=c.baitRushes&&e.clock>=s.bait.at;if(!a&&!d&&o.exchange>=1&&o.observed>=1&&!o.escapes.length&&o.pressure<=1.35&&e.clock>=s.cond.at&&l<=3.45&&Math.abs(ot(e.yaw,j(e,n)))<=1.06&&(r.spar||!ya(t,e,n))){let p=s.cond.offers>=3&&s.cond.takes>=c.condTakes;if(p||!f&&s.cond.offers<3&&(o.exchange>=2||s.respected))return s.active={kind:"condition",stage:"cut1",trap:p,start:e.ticks,gapStartClock:0,startGap:l,taken:!1},Gt(s),{move:{...i.opening,responseLead:.42,mindgame:"cond1"},kind:"strike"}}return null}function Mv(t,e,n,a,i,r){let o=e.mind,s=o.mindgame,c=s?.active;if(!c||i)return dt(e,i?"stepBlocked":"inactive"),null;let l=ae(e,n);if(a==="respectBack")return c.stage="stance",c.start=e.ticks,c.duration=20,Gt(s),{stage:"mindgame"};if(a==="panicDash")return dt(e,"panicPunish"),l<=4.35?{move:l>3.15?je:{...r.quick,responseLead:.28},kind:"strike"}:null;if(a==="sigSlip"){if(c.struck||l>5.8)return dt(e,c.struck?"slipInterrupted":"slipEscaped"),null;let u=n.action;return u&&u.start===c.threatStart&&(u.release!=null?n.clock<u.start+(u.impact??u.release+.18):u.next===0)?(c.stage="waitRelease",c.start=e.ticks,c.duration=36,Gt(s),{stage:"mindgame"}):(c.stage="cut1",Gt(s),{move:l>3.25?{...je,power:34,responseLead:.28,mindgame:"sig1"}:{...r.quick,power:34,responseLead:.28,mindgame:"sig1"},kind:"strike"})}return a==="sigDash"?c.struck||l>4.4?(dt(e,c.struck?"dashInterrupted":"dashEscaped"),null):(c.stage="punish",Gt(s),{move:{...r.sweep,power:46,responseLead:.22,mindgame:"sigPunish"},kind:"strike"}):null}function bv(t,e,n,a,i){let r=e.mind,o=r.tactics,s=r.mindgame;if(!s||r.combo?.active||r.arena?.active||r.adapt?.active||a.move.arena||a.move.adapt)return null;if(Yo(e)||e.health<=e.floor||r.splits<r.phase&&e.clock>=r.deadline)return dt(e,"threshold"),null;let c=zi[t.rules.tier],l=s.active,u=ae(e,n);if(l){if(l.kind==="condition"){if(l.stage==="cut1")return a.outcome==="parried"||!a.landed&&u>4.5?(dt(e,"condCut1Broken"),null):(l.stage="cut2",Gt(s),{move:{...i.quick,responseLead:.3,mindgame:"cond2"},kind:"strike"});if(l.stage==="cut2")return a.outcome==="parried"?(dt(e,"condCut2Parried"),null):l.trap?(l.stage="trapPause",l.start=e.ticks,l.duration=c.condPause,Gt(s),Fn(t,e,"conditionTrap"),{stage:"mindgame"}):(l.stage="gap",l.start=e.ticks,l.duration=c.condGap,l.gapStartClock=n.clock,l.startGap=u,s.cond.offers++,Gt(s),Fn(t,e,"conditionGap",{offer:s.cond.offers}),{stage:"mindgame"});if(l.stage==="cut3")return s.cond.sprung++,s.cond.offers=0,s.cond.takes=0,s.cond.at=e.clock+7.5,dt(e,a.landed?"condTrapHit":"condTrapWaited"),a.landed||(r.openUntil=e.clock+.55,r.wait=e.clock+.72,o.intent="watch"),null}if(l.kind==="signature"){if(l.stage==="cut1")return a.outcome==="parried"||!a.landed&&u>3.7?(dt(e,"sigCut1Failed"),null):(l.stage="cut2",Gt(s),{move:t.rules.tier==="hard"&&a.outcome==="evaded"&&u>i.quick.reach?{...lt,power:34,mindgame:"sig2"}:{...i.quick,power:34,responseLead:.28,mindgame:"sig2"},kind:"strike"});if(l.stage==="cut2")return a.outcome==="parried"||!a.landed&&u>4?(dt(e,"sigCut2Failed"),null):(l.stage="hold",l.start=e.ticks,l.duration=c.holdTicks,l.guardFirst=-1,Gt(s),Fn(t,e,"signatureHold"),{stage:"mindgame"});if(l.stage==="punish")return s.signatureDone++,dt(e,a.landed?"sigPunishHit":"sigPunishMiss"),a.landed||(r.wait=e.clock+.62),null}return l.kind==="falseVuln"&&l.stage==="catch"?(dt(e,a.landed?"falseVulnCaught":"falseVulnMiss"),a.landed||(r.wait=e.clock+.58),null):(dt(e,"castEnd"),null)}return a.outcome==="parried"||a.flank||a.move.id==="counter"||r.rehearsal||r.practiceExecution||r.bladePlan?.practice||e.stun>0||e.clock<r.openUntil||r.fragment?null:s.bait.rushes>=c.baitRushes&&e.clock>=s.bait.at&&u<=4.35&&o.pressure<=1.35&&(r.spar||!ya(t,e,n))?(s.bait.rushes=0,s.bait.at=e.clock+9.5,s.bait.watch=null,s.active={kind:"falseVuln",stage:"lure",start:e.ticks,duration:c.lureTicks,startGap:u,rushTick:-1},Gt(s),Fn(t,e,"falseVuln"),{stage:"mindgame"}):(c.baitRushes<1/0&&(s.bait.watch={until:e.clock+1.15,at:n.clock,gap:u,counted:!1}),null)}function zv(t,e,n,a,i){let r=e.mind,o=r.tactics,s=r.mindgame,c=s?.active,l=zi[t.rules.tier];if(!c||Yo(e)||e.health<=e.floor)return dt(e,"aborted"),{stage:"hunt"};let u=e.ticks-c.start,f=ae(e,n),d=j(e,n);if(c.kind==="respect"){if(Vt(e,d,t.tick),c.stage==="walk"){let p=2.6*t.tick,h=e.x-oe(d)*p,m=e.z-te(d)*p;return ke(h,m)<=t.rules.ring-e.radius&&(e.x=h,e.z=m),St(e,iy,t.tick),u>=c.duration&&(c.stage="stance",c.start=e.ticks,c.duration=20,Gt(s)),null}return gv(e,u,t.tick),u>=c.duration?(dt(e,"respected"),r.wait=e.clock+.36,{stage:"hunt"}):null}if(c.kind==="condition"){if(Vt(e,d,t.tick),c.stage==="gap"){if(St(e,Ve.idle,t.tick),!c.taken){let p=a?.start>=c.gapStartClock,h=u>=l.obsDelay&&f<=c.startGap-.5&&f<=2.9;(p||h)&&(c.taken=!0,s.cond.takes++)}return u>=c.duration?(s.cond.offers>=3&&s.cond.takes<l.condTakes?(s.cond.offers=0,s.cond.takes=0,s.cond.at=e.clock+4.5):s.cond.at=e.clock+1.4,dt(e,c.taken?"condGapTaken":"condGapIgnored"),r.wait=e.clock+.25,{stage:"hunt"}):null}if(c.stage==="trapPause")return ee(e,"combo_attack_01_04",Math.min(.045,u*t.tick)),u>=c.duration?f>5.4?(s.cond.offers=0,s.cond.takes=0,dt(e,"condTrapEscaped"),r.wait=e.clock+.45,{stage:"hunt"}):(c.stage="cut3",Gt(s),{move:f>3.7?{...je,responseLead:l.condLead,mindgame:"cond3"}:{...i.sweep,responseLead:l.condLead,mindgame:"cond3"},kind:"strike"}):null}if(c.kind==="falseVuln"&&c.stage==="lure"){if(Vt(e,d,t.tick),u<9?ee(e,"combo_attack_01_04",.49+u*t.tick):St(e,Ve.idle,t.tick),a&&!a.ranged&&f<=3.9)return c.stage="catch",Gt(s),{move:{...i.quick,responseLead:.3,mindgame:"falseCatch"},kind:"strike"};let p=n.action?.id==="dash"&&n.clock-n.action.start>=l.obsDelay*t.tick,h=o.flight<-2;return(p||h)&&f<=Math.min(3.25,c.startGap-.4)?(c.stage="catch",Gt(s),{move:{...i.quick,responseLead:.3,mindgame:"falseCatch"},kind:"strike"}):u>=c.duration?(dt(e,"bluffCalled"),Fn(t,e,"bluffBreak"),r.openUntil=e.clock+.78,r.wait=e.clock+.84,o.intent="watch",{stage:"hunt"}):null}if(c.kind==="intimidate"){if(Vt(e,d,t.tick),f>2.2?(na(t,e,d,Math.min(1.55*t.tick,f-2.1)),St(e,ny,t.tick)):Gr(t,e,d,(f-2.05)*1.5,o.side*1.32),c.panicKind){if(e.ticks-c.panicTick>=l.obsDelay){if(c.panicKind==="guard"){if(n.action?.id==="guard"&&n.clock-n.action.start<=t.rules.parryWindow-.08)return null;if(f>4.5&&ma(t,e)){let h=ef(t,e,n);if(h&&Ur(t,e,h,"panicDash"))return{stage:"footwork"}}return dt(e,"intimidateGuardPunish"),f>4.5?(o.intent="pursue",r.wait=e.clock,{stage:"hunt"}):{move:f>3.3?je:{...i.sweep,responseLead:.3},kind:"strike"}}if(c.panicKind==="flee"){if(f>3.7&&ma(t,e)){let h=ef(t,e,n);if(h&&Ur(t,e,h,"panicDash"))return{stage:"footwork"}}return dt(e,"intimidateFleePunish"),f>4.5?(o.intent="pursue",r.wait=e.clock,{stage:"hunt"}):{move:f>3.25?je:{...i.pursuit,responseLead:.3},kind:"strike"}}}}else{let p=n.action?.id;if(p==="roll"||p==="dash"||o.flight>2.15)c.panicKind="flee",c.panicTick=e.ticks;else if(p==="guard")c.panicKind="guard",c.panicTick=e.ticks;else if(a&&!a.ranged&&f<=3.8)return dt(e,"intimidateSwing"),{move:{...i.quick,responseLead:.32},kind:"strike"}}return u>=c.duration&&(!c.panicKind||e.ticks-c.panicTick<l.obsDelay)?(s.composed++,o.side*=-1,o.intent="circle",dt(e,"intimidateComposed"),Fn(t,e,"intimidateEnd"),r.wait=e.clock+.32,{stage:"hunt"}):null}if(c.kind==="signature"){if(Vt(e,d,t.tick),c.stage==="waitRelease"){ee(e,"parry_l",Math.min(.22,u*t.tick));let p=n.action;return!p||p.start!==c.threatStart||(p.release!=null?n.clock>=p.start+(p.impact??p.release+.18):p.next>0)||u>=c.duration?c.struck||f>5.8?(dt(e,"sigWaitAborted"),{stage:"hunt"}):(c.stage="cut1",Gt(s),{move:f>3.25?{...je,power:34,responseLead:.28,mindgame:"sig1"}:{...i.quick,power:34,responseLead:.28,mindgame:"sig1"},kind:"strike"}):null}if(c.stage==="hold"){if(u<14?ee(e,"combo_attack_01_04",Math.min(.048,u*t.tick)):ee(e,"parry_l",Math.min(.22,(u-14)*t.tick)),n.action?.id==="guard"){if(c.guardFirst<0&&(c.guardFirst=e.ticks),e.ticks-c.guardFirst>=l.obsDelay)return c.stage="waitGuard",c.start=e.ticks,c.duration=45,Gt(s),null}else c.guardFirst=-1;return u>=c.duration?(s.signatureDone++,dt(e,"signaturePatientOpen"),Fn(t,e,"signatureOpen"),r.openUntil=e.clock+.8,r.wait=e.clock+.85,o.intent="watch",{stage:"hunt"}):null}if(c.stage==="waitGuard"){if(ee(e,"parry_l",.22),n.action?.id==="guard"&&n.clock-n.action.start<=t.rules.parryWindow+t.tick&&u<c.duration)return null;if(f<=6.2&&ma(t,e)){let h=ef(t,e,n);if(h&&Ur(t,e,h,"sigDash"))return{stage:"footwork"}}return f<=4.35?(c.stage="punish",Gt(s),{move:f>3.35?{...je,power:46,responseLead:.24,mindgame:"sigPunish"}:{...i.sweep,power:46,responseLead:.24,mindgame:"sigPunish"},kind:"strike"}):(dt(e,"sigNoDash"),{stage:"hunt"})}}return null}function sy(){let t=0,e=!1,n,a;return({unit:i,foe:r,combat:o},s)=>{let{cast:c,warning:l,tactics:u}=r.mind;if(!c?.flank){let v=u.escapes,x=v.at(-1);t=v.length>=2&&x===v.at(-2)?x:0,e=!t&&v.length===3&&v[0]===x,n=null;return}if(!t&&!e||(!n&&l?.locked&&!c.next&&(n={x:i.x,z:i.z,yaw:j(i,r)}),!n||!c.next))return;let{x:f,z:d,yaw:p}=n;n=null;let h=(i.z-d)*Math.sin(p)-(i.x-f)*Math.cos(p);if(Math.abs(h)<.85)return;let m=Math.sign(h);if(m!==Math.sign(c.bias)){c.landed||s("switch");return}c.landed&&(o.rules.tier==="nightmare"&&(e||a===m)?s("answer"):t===m&&s(m>0?"right":"left"),a=m)}}function Sv(){let t=sy(),e,n,a=0,i,r,o,s=-1/0,c=-1/0,l=0;return(u,f,d)=>{let{combat:p,unit:h,foe:m}=u,v=m.mind;if(p.result||ea(v)||v.decision||v.verdict||m.health<=.1*m.maxHealth)return;t(u,d);let x=v.mindgame.active,g=v.marker;if(x?.kind==="signature"&&x.stage==="slip"&&!x.struck&&g?.heavy&&!g.ranged&&!g.landed&&!g.defended&&v.recording&&v.recording.start===x.threatStart&&v.recording.outcome==="miss"){let T=ae(h,m)-p.reach(m,h,g.reach);T>0&&T<.35&&d("near")}p.rules.tier==="nightmare"&&v.adapt.active&&v.cast?.move.adapt&&v.cast.landed&&h.health<i&&h.health>0&&d("read");let y=h.x-m.x,w=h.z-m.z,M=e==null?0:(h.x-e)*y+(h.z-n)*w;a=m.present&&!h.held&&!h.action&&!h.ultimate&&!h.hitstop&&M>0&&M>1.5*p.tick*Math.hypot(y,w)?a+1:0,a===Math.round(1.5/p.tick)&&d("retreat"),e=h.x,n=h.z;let z=h.maxHealth*.1;i>z&&h.health>0&&h.health<=z&&d("low"),i=h.health;let P=v.recording?.serial===v.serial,b=P?v.recording:v.memory.at(-1);if(v.serial!==l&&(l=v.serial,b?.serial===l&&b.id!=="attack")){let T=P?-1:-2,C=v.memory.at(T-1);C?.serial===l-2&&b.start-C.start<=14&&_a(b,C)&&_a(b,v.memory.at(T))&&d("repeat")}for(let T of f){if(T.kind==="morrow"&&T.unit===m.id&&T.cue==="respect"&&d("respect"),T.cue==="shatter"&&o&&m.health<r&&v.serial>v.read&&b?.serial===v.serial&&!_a(o,b)&&d("lie"),T.kind!=="parry"||T.unit!==h.id)continue;T.perfect||!u.kit.moves.get("guard")?.perfect&&h.clock-u.lastUse.guard<=5*p.tick+1e-9?(p.clock-c<=12&&!Rc(v.mindgame,p.rules.tier)&&d("counter"),c=p.clock):(p.clock-s<=12&&d("block"),s=p.clock)}o=v.stage==="predict"?v.cast.move:null,r=m.health}}function cy(t,e){let n=t.move.lead,a=Math.ceil(.2/e.tick);if(n.length<a)return!1;let i=n.at(-1);for(let r=0;r<a;r++){let o=n[n.length-1-r];if(o.tick!==i.tick-r||o.clip!==e.content.weapons.get(o.weapon).idle||Math.hypot(o.x-i.x,o.z-i.z)>.05)return!1}return!0}function ly(t,e,n,a){let i=t.filter(r=>!r.trap&&!r.broken&&r.next===r.move.hits.length);n&&i.length===3?a("combo"):i.some((r,o)=>o&&i[o-1].index===r.index-1&&cy(r,e))&&a("perfect")}function uy(t,e){let n=t.x-e.x,a=t.z-e.z;return n*Math.sin(e.yaw)+a*Math.cos(e.yaw)<-.5*Math.hypot(n,a)}function Pv(){let t,e,n,a=!1;return({combat:i,foe:r,unit:o},s,c)=>{let l=r.mind;if(i.result||ea(l)||l.decision||l.verdict||r.health<=.1*r.maxHealth)return;let u=i.rules.tier==="nightmare",{execution:f,aerial:d}=l;l.perfect&&(t=l.perfect.beats),f?.stage==="recover"&&f.frame>=18&&e!==f&&(e=f,f.reversed?u&&c("again"):c("execution")),d&&!d.gravity&&d.frame>=d.surface+42&&n!==d&&(n=d,c("aerial"));let p=u&&l.phase===2&&l.splits===2&&r.health<=.18*r.maxHealth;p&&!a&&(l.stage==="hunt"||l.stage==="stunned")&&(a=!0,c("final"));for(let h of s)if(!(h.kind!=="morrow"||h.unit!==r.id))switch(h.cue){case"fracture":case"reversal":p||c("false");break;case"foresee":c("future");break;case"survive":i.rules.tier==="easy"&&l.future?.steps&&l.future.index===l.future.steps.length-1&&c("inversion");break;case"restore":i.rules.tier!=="easy"&&c("inversion");break;case"drawGlass":!l.blades?.theft&&!Rc(l.mindgame,i.rules.tier)&&c("blades");break;case"usurp":c("stolen");break;case"forge":l.cast?.move?.weapon&&l.cast.move.weapon!==r.weapon&&c("weapon");break;case"step":l.transit?.stage==="land"&&uy(r,o)&&c("behind");break;case"perfectEnd":t&&ly(t,i,u,c),t=null;break}}}var af={left:[.12,2.6629],right:[2.9029,2.5434],retreat:[5.5663,3.5328],block:[9.2191,3.7519],repeat:[13.091,2.7802],switch:[15.9912,3.266],lie:[19.3772,2.8373],counter:[22.3345,2.849],low:[25.3035,3.7575],false:[29.181,2.9132],execution:[32.2142,3.0822],future:[35.4164,3.6848],stolen:[39.2212,3.9769],aerial:[43.3181,3.4868],perfect:[46.9249,3.3223],blades:[50.3672,3.6588],weapon:[54.1461,4.2111],behind:[58.4772,2.1568],inversion:[60.7539,3.2891],answer:[64.163,3.0222],again:[67.3052,1.801],combo:[69.2262,3.5843],final:[72.9305,4.0622],near:[77.1126,2.168],respect:[79.4006,2.3983],read:[81.9189,3.9215]};var Tv={left:"Always to your left.",right:"Always to your right.",retreat:"How much farther do you intend to run?",block:"You mistake survival for resistance.",repeat:"You have shown me this already.",switch:"Ah\u2026 so you were listening.",lie:"You taught me that lie.",counter:"Now you have my attention.",low:"There. That is the look I wanted.",false:"Which one of us did you trust?",execution:"Allow me to correct your stance.",future:"You have already died here.",stolen:"Let me show you what your power was meant to do.",aerial:"Who told you the ground was yours?",perfect:"Even your hesitation belongs to me.",blades:"There is a way out. Find it.",weapon:"An interesting choice. Let us share it.",behind:"Behind you.",inversion:"Let us dispense with gravity.",answer:"I knew your answer before you did.",again:"Again.",combo:"Do you recognize the man who taught me this?",final:"Enough distractions. Look at me.",near:"Was that it?",respect:"There you are.",read:"You thought I'd make the same mistake twice?"};var Av="/app/motions/audio/morrow/dialogue.mp3",fy={respect:6,read:6,near:5,lie:5,again:5,switch:4,counter:4,answer:4,left:4,right:4,low:3,retreat:3,block:3,repeat:3,combo:3,final:3},dy={near:.16,respect:.24,read:.48,left:.48,right:.48,answer:.48,low:.48,final:.45,inversion:.05,behind:.05},py=new Set(["commit","vision","seal","cleave","perfectLock","airLock","toll","tell","predict","warn"]);function Fc(t,e){let{foe:n,result:a}=t,i=n.mind;return a||i.verdict||ea(i)||i.decision||i.split||i.awake!==1||n.health<=n.maxHealth*.1||i.future?.stage==="fall"?!1:i.stage==="turn"?e==="inversion"&&i.phase<1.31-.025||e==="aerial"&&i.phase>=1.88:!0}function hy(t,e,n,a,i){let{boss:r,hero:o}=e,s=r.x-o.x,c=r.z-o.z,l=n.matrixWorld.elements,u=s*l[0]+c*l[2],f=c*l[0]-s*l[2],d=Math.hypot(u,f);function p(m,v){i?m.value=v:m.setTargetAtTime(v,a,.055)}let h=t.pan;return h?.positionX?(p(h.positionX,u),p(h.positionY,r.y-o.y),p(h.positionZ,f)):h&&p(h.pan,.85*u/Math.max(1,d)),h?.positionX?1:1/(1+.025*Math.max(0,d-5))}function Dc(t,e,n){let a=Sv(),i=Pv(),r=new Set,o,s,c,l,u,f=-1/0,d=0;function p(g,y=0){if(u||r.has(g))return;let w=fy[g]??1,M=w>=6?5:11;y<f+M||(!l||w>l.rank)&&(l={id:g,rank:w,age:0})}function h(g,y){for(let k of y)(py.has(k.cue)||k.kind==="parry")&&(d=.22),(k.cue==="plunge"||k.cue==="vanish"||k.cue==="ingress"||k.cue==="shatter"||k.cue==="turnback")&&(l=null,u&&(u.interrupted=!0));l&&!Fc(g,l.id)&&(l=null),u&&!Fc(g,u.id)&&(u.interrupted=!0);let w=g.combat.clock,M=k=>p(k,w);a(g,y,M),i(g,y,M)}function m(){if(!c)return;let{source:g,gain:y}=c;if(t.voices.delete(g)){let w=t.ctx.currentTime;y.cancelScheduledValues(w),y.setTargetAtTime(0,w,.014),g.stop(w+.075)}n.speech(0),c=null}function v(g,y){let{ctx:w,voices:M}=t;if(!o||M.size>=22||u.age>=y-.12||!u.resuming&&u.age>.15)return;let k=w.createBufferSource(),z=w.createGain(),P=w.createPanner?.()??w.createStereoPanner?.();P?.positionX&&(P.panningModel="HRTF",P.refDistance=5,P.rolloffFactor=.13),k.buffer=o,k.connect(z),P?(z.connect(P),P.connect(t.dialogue)):z.connect(t.dialogue);let b=w.currentTime,T=z.gain;T.value=0,c={source:k,gain:T,pan:P,at:b-u.age,fresh:!0},k.onended=()=>M.delete(k),M.add(k);let C=y-u.age;n.speech(Math.max(.05,C-.48)),k.start(b,g+u.age,C),u.started=!0}function x(g,y){if(!y)return;let w=t.audible&&t.speech&&t.levels.voices>0;if(!s&&!o&&w&&!g.result&&!g.foe.mind.verdict&&!ea(g.foe.mind)&&!g.foe.mind.decision&&(s=t.sampleFile(Av).then(M=>{M?o=M:s=null},()=>{s=null})),u&&(u.age=c?Math.max(0,t.ctx.currentTime-c.at):u.age+y),l){l.age+=y;let{id:M,age:k}=l,{tactics:z}=g.foe.mind,P=M==="blades"&&z.escapes.length>=2&&z.escapes.at(-1)===z.escapes.at(-2),b=M==="final"&&(g.unit.action||g.unit.ultimate);!Fc(g,M)||P||b?l=null:k>=(dy[M]??.17)&&(d<=.04||k>=.36)&&(!w||o||k>=.6)&&(u={id:M,age:0},l=null,r.add(M),f=g.combat.clock+af[M][1])}if(u){let[M,k]=af[u.id];if(u.interrupted||!Fc(g,u.id)||u.age>=k)m(),u=null;else if(!w)c&&(u.age=Math.max(0,t.ctx.currentTime-c.at),u.started=!1,u.resuming=!0),m();else if(u.started||v(M,k),c){let z=t.ctx.currentTime,P=hy(c,g,e,z,c.fresh),b=d>0&&t.levels.effects?.58:.95;c.gain.setTargetAtTime(P*b,z,c.fresh||b<.9?.013:.053),c.fresh=!1}}d=Math.max(0,d-y)}return{observe:h,update:x,seeked(){l=null,d=0},pause(){c&&(u.age=t.ctx.currentTime-c.at,u.started=!1,u.resuming=!0),m()},dispose(){m(),u=l=null,o=s=null,t.samples?.delete(Av)},get busy(){return!!(u||l)},get caption(){return u?Tv[u.id]:""}}}var my=new Set(["tell","perfectLock","airLock","toll","heartbeat","huntWarn","seal"]),vy=new Set(["riposte","huntHit","huntClash","deflect","bind","egress","shatter","fracture","reversal","turnback","airReverse","slam","airCrash","caught","win","loss"]),gy=new Set(["crack","scatter","wind","bow","depth","pulse","pass","through","hush","perfectGap","drawGlass","shed","forge"]),Cv={commit:"cast",swing:"cast",huntCut:"cast",cleave:"cast",shear:"cast",strike:"cast",airDraw:"cast",airCut:"cast",drawGlass:"cast",shed:"cast",forge:"cast",dash:"mirror",ingress:"mirror",egress:"mirror",pass:"mirror",through:"mirror",huntPortal:"mirror",huntVanish:"mirror",deflect:"defense",bind:"defense",huntClash:"defense",riposte:"contact",miss:"outcome",huntEvade:"outcome",slam:"floor",airLand:"floor",land:"floor",depth:"floor"},xy=[1,1.055,.945],jn=[1,1.045,.955],wy=[1.14,1.21,1.07],_v=[.89,.95],yy=[1.07,1.13,1.02];function Xo(t){return Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0}function Lv(t){return Object.hasOwn(Cv,t)?Cv[t]:null}function Rv(t){return my.has(t)?0:vy.has(t)?1:gy.has(t)?3:2}function Fv(t,e,n){let a=t.x-e.x,i=t.z-e.z,r=(t.y??0)-(e.y??0),o=n.matrixWorld.elements,s=a*o[0]+i*o[2],c=i*o[0]-a*o[2],l=Math.hypot(s,c),u=Math.hypot(s,r,c),f=.84*s/Math.max(1,l),d=1/(1+.045*Math.max(0,u-4)),p=c>1.5?.92:1;return{x:s,y:r-.75,z:c,planar:l,distance:u,stereoPan:f,stereoAtten:d,rearScale:p}}function nf(t,e){if(!t||t.distance<=.5)return 1;let n=Math.max(0,t.distance-4),a=1/(1+.012*n);if(e){let i=4/(4+.22*n),r=t.z>1.5?1.12:1;return Math.min(1.85,a/i*r)}return a}function Dv(t,e,n=0,a=!1){if(t===0)return 1;let i=1;return(e>0||n>6)&&(t===1?i=Math.max(.8,1/(1+.07*Math.max(0,e-2)+.018*Math.max(0,n-8))):t===3?i=Math.max(.52,1/(1+.22*e+.04*Math.max(0,n-4))):i=Math.max(.66,1/(1+.14*Math.max(0,e-1)+.03*Math.max(0,n-6)))),a&&(i*=t===1?.88:t===3?.62:.78),i}function ja(t,e,n,a){return t.key===e&&n-t.at<a?t.streak=(t.streak+1)%3:(t.key=e,t.streak=0),t.at=n,t.streak}function Iv(t,e,n,a,i,r){let o=a;if(t==="deflect"){let s=ja(i,"deflect",r,.7);o=wy[s]}else if(t==="brace"){let s=ja(i,"brace",r,.7);o=_v[s%_v.length]}else if(t==="quickstep"){let s=ja(i,"quickstep",r,.8);o=yy[s]}else t==="turnblade"&&(i.key="turnblade",i.streak=0,i.at=r);return{sample:e,gain:n,rate:o}}function Bv(t,e,n){if(!t||!!!(t.mirrorExit||t.airPursuit||t.airborne||t.slam||t.fullLunge||t.lunge||t.native||t.comboRole||t.warnKind||t.heavy||t.castSerial!=null))return null;let i="swing",r=.26,o=1,s=t.native||"swing";t.mirrorExit?(i="shear",r=t.fullLunge?.3:.27,o=t.fullLunge?1.06:1.12,s=t.fullLunge?"mirrorExitCut":"mirrorExitClose"):t.airPursuit==="dash"?(i="airCut",r=.27,o=t.airExtended?.96:1.06,s=t.airExtended?"airKite":"airDash"):t.airPursuit==="slam"||t.slam?(i="airCut",r=.24,o=.84,s="airSlam"):t.native==="cleaveCut"?(i="cleave",r=.29,o=.94,s="cleaveCut"):t.native==="moonArc"?(i="cleave",r=.27,o=1.1,s="moonArc"):t.native==="drawCut"?(i="shear",r=.26,o=1.02,s="drawCut"):t.warnKind==="counter"?(i="strike",r=.29,o=1.06,s="counter"):t.fullLunge?(i="huntCut",r=.31,o=1.04,s="fullLunge"):t.native==="sweep"?(i="swing",r=.28,o=.9,s="sweep"):t.native==="quick"?(i="swing",r=.24,o=1.12,s="quick"):t.airborne?(i="airCut",r=.25,o=1,s="air"):t.heavy?(i="cleave",r=.28,o=.98,s="heavy"):t.lunge&&(i="huntCut",r=.27,o=1.08,s="lunge");let c=ja(e,s,n,2.6);return c>0&&(o*=xy[c]),{sample:i,gain:r,rate:o}}function Ev(t,e,n,a){if(t==="evade"){let c=!!(e?.airPursuit||e?.airborne),l=e?.mirrorExit?"evadeMirror":c?"evadeAir":"evade",u=c?.25:.24,f=e?.mirrorExit?1.24:c?1.22:1.18,d=ja(n,l,a,2);return d>0&&(f*=jn[d]),{sample:"huntEvade",gain:u,rate:f}}let i=.22,r=1.05,o="whiff";e?.slam?(i=.16,r=.84,o="whiffSlam"):e?.mirrorExit?(i=.25,r=1.12,o="whiffMirror"):e?.airPursuit==="dash"||e?.airborne?(i=.24,r=1.14,o="whiffAir"):e?.fullLunge||e?.lunge?(i=.28,r=.92,o="whiffLunge"):(e?.heavy||e?.native==="cleaveCut")&&(i=.26,r=.89,o="whiffHeavy");let s=ja(n,o,a,2.4);return s>0&&(r*=jn[s],(o==="whiffLunge"||o==="whiffHeavy"||o==="whiffSlam")&&(r=Math.min(.97,r))),{sample:"miss",gain:i,rate:r}}function rf(t,e,n,a){if(t==="slam"){if(e?.outcome==="parried")return{sample:"slam",gain:.19,rate:1.05};if(e?.outcome==="hit")return{sample:"slam",gain:.27,rate:.96};if(e?.outcome==="whiff"||e?.outcome==="evaded"){let i=ja(n,"slamMiss",a,2.4);return{sample:"slam",gain:.29,rate:.92*jn[i]}}return null}if(e?.mirrorLand||e?.pane>=0){let i=ja(n,"mirrorLand",a,2);return{sample:"airLand",gain:.26,rate:1.05*jn[i]}}if(e?.move==="evasiveLand"){let i=ja(n,"evasiveLand",a,2);return{sample:"airLand",gain:.22,rate:.95*jn[i]}}if(e?.landing){let i=(e.height??0)>=1.5,o=ja(n,i?"highLand":"dropLand",a,2);return{sample:i?"land":"airLand",gain:i?.22:.2,rate:(i?1.02:.98)*jn[o]}}return null}function of(t,e,n,a){let i=!!(t.fullLunge||t.heavy||t.slam),r=!!(t.airPursuit||t.airborne),s=Number.isFinite(t.x)&&Number.isFinite(t.z)||i||r||!!t.mirrorExit||!!t.lunge||!!t.native;if(t.kind==="parry"){if(t.perfect){let h=1;if(s){h=t.mirrorExit?1.06:i?.95:r?1.04:1;let m=ja(n.parry,"perfect",a,2);m>0&&(h*=jn[m])}return{sample:"riposte",gain:.43,rate:h}}let d=e?"bind":"deflect",p=1;if(s){p=t.mirrorExit?1.08:r?1.06:i?.93:1.02;let h=ja(n.parry,d,a,2);h>0&&(p*=jn[h])}return{sample:d,gain:.31,rate:p}}let c=.31,l=1.04,u="light";t.slam?(c=.36,l=.86,u="slam"):i?(c=.36,l=.94,u="heavy"):t.mirrorExit?(c=.34,l=1.1,u="mirror"):r&&(c=.33,l=1.08,u="air");let f=ja(n.hurt,u,a,2);return f>0&&(l*=jn[f]),{sample:"huntHit",gain:c,rate:l}}var Wv={awaken:.24,duel:.31,warn:.28,feint:.21,predict:.29,caught:.26,shatter:.26,swing:.26,pulse:.135,win:.28,loss:.28,vanish:.29,reflections:.24,tell:.32,fracture:.235,reversal:.25,drawGlass:.21,seal:.25,shear:.24,cleave:.27,usurp:.2,shed:.18,forge:.19,ingress:.24,egress:.34,recall:.28,release:.23,execution:.26,commit:.24,catch:.22,clinch:.26,turnback:.22,slam:.31,foresee:.27,vision:.3,toll:.31,rewind:.25,survive:.29,plunge:.36,restore:.29,airDraw:.18,airLock:.24,airCut:.22,airReverse:.3,airRuin:.23,airLand:.19,airCrash:.26,perfectStart:.26,perfectDraw:.18,perfectLock:.25,perfectCut:.24,perfectGap:.13,perfectTrap:.29,perfectEnd:.22},sf=60/78,cf=t=>2**(t/12),Gv=[0,0,3,-2].map(cf),ky=[0,-1,-5,-7].map(cf),Ov=[-6,1,-3,4,6].map(cf),qv={quickstep:["huntEvade",.19,1.07],deflect:["deflect",.285,1.14],brace:["bind",.27,.89],turnblade:["huntClash",.36,.92]},Uv={adapt:["feint",.22,1.24],adaptFailed:["shatter",.22,1.28],signatureSlip:["huntEvade",.21,1.18],signatureHold:["bind",.18,1.12],signatureOpen:["perfectGap",.2,1.15],falseVuln:["hush",.16,1.18],bluffBreak:["fracture",.24,1.16],intimidate:["depth",.2,.78],intimidateEnd:["release",.15,1.08],conditionGap:["feint",.16,.92],conditionTrap:["huntWarn",.28,1.08],arenaHerd:["huntPortal",.18,.96],arenaTrap:["seal",.26,.94],arenaAbort:["perfectGap",.18,1.22],slip:["huntEvade",.18,1.26],decoyFracture:["fracture",.18,1.32],respect:["bow",.22,1.05]},My=new Set(["shatter","fracture","reversal","turnback","caught","airReverse"]);function Si(){return{key:"",streak:0,at:-1/0}}function lf(t){let e=0,n=0,a,i=-1,r=-1,o=-1,s=-1,c=null,l=null,u=null,f=Si(),d=Si(),p=Si(),h=Si(),m=new Map;function v(z,P=1,b=0,T,C){if(!(!t.audible||!(z==="pulse"?t.levels.music:t.levels.effects)))return t.hall?.play(z,Wv[z],P,b,T,C)}function x(){a?.setTargetAtTime(0,t.ctx.currentTime,.018),a=void 0}function g(){x(),e=n=0}function y(){g(),i=-1,r=-1,o=-1,s=-1,c=null,l=null,u=null,f=Si(),d=Si(),p=Si(),h=Si(),m.clear()}function w(){y(),t.hall?.choke?.("all",.014)}function M(z,P=0,b=0,T){let C=Xo(P),S=t.ctx?.currentTime??0;if(Object.hasOwn(qv,z)){if(!t.audible||!t.levels.effects)return;let[L,A,R]=qv[z];if(z!=="quickstep"){if(z!=="turnblade"&&S>=i&&S-i<.09)return;i=S}z==="turnblade"&&t.hall?.choke?.(["cast","defense"],.014);let{sample:F,gain:D,rate:I}=Iv(z,L,A,R,f,S);return t.hall?.play(F,D,I,.84*C,T)}if(Object.hasOwn(Uv,z)){if(!t.audible||!t.levels.effects)return;let L=m.get(z)??-1/0;if(S>=L&&S-L<.12)return;m.set(z,S);let[A,R,F]=Uv[z];return t.hall?.play(A,R,F,.84*C,T)}if(z==="mirrorBurst")return!t.audible||!t.levels.effects||S>=s&&S-s<.18?void 0:(s=S,t.hall?.choke?.("cast",.016),t.hall?.play("dash",.24,1.08,.84*C,T));if(z==="castLock"){if(!t.audible||!t.levels.effects||!T?.fullLunge&&!T?.lunge&&!T?.mirrorExit&&!T?.airPursuit)return;if(T.castSerial!=null){if(T.castSerial===c)return}else if(S>=r&&S-r<.45)return;let L=T.mirrorExit?.26:T.fullLunge?.22:T.airPursuit?.21:.17,A=T.mirrorExit?1.22:T.airPursuit==="slam"?.92:T.airPursuit?1.18:T.fullLunge?1.16:1.08,R=t.hall?.play("commit",L,A,.84*C,T);return R&&(r=S,c=T.castSerial??null),R}if(z==="whiff"||z==="evade"){if(!t.audible||!t.levels.effects)return;if(T?.castSerial!=null){if(T.castSerial===u)return}else if(S>=o&&S-o<.08)return;let L=Ev(z,T,p,S),A=t.hall?.play(L.sample,L.gain,L.rate,.84*C,T);return A&&(o=S,u=T?.castSerial??null),A}if(z==="swing"){if(!t.audible||!t.levels.effects||T?.castSerial!=null&&T.castSerial===l)return;let L=Bv(T,d,S);if(L){let A=t.hall?.play(L.sample,L.gain,L.rate,.84*C,T);return A&&(t.hall?.choke?.("cast",.012,A),T?.castSerial!=null&&(l=T.castSerial)),A}}if(z==="slam"&&T?.inversion&&T.inversion!=="easy")return v(z,T.inversion==="nightmare"?.76:1.12,.84*C,T);if(z==="slam"&&T?.outcome){if(!t.audible||!t.levels.effects)return;let L=rf("slam",T,h,S);if(L)return t.hall?.choke?.("cast",.014),t.hall?.play(L.sample,L.gain,L.rate,.84*C,T)}if(z==="airDraw"&&T?.move==="airLaunch")return!t.audible||!t.levels.effects?void 0:t.hall?.play("airDraw",.21,1.06,.84*C,T);if(z==="vision"||z==="toll")return v(z,Ov[b]??Ov[0],.78*C);if(z==="predict"||z==="reflections"){v(z);return}if(z==="step"||z==="tell"){if(z==="tell"){v(z,1,.76*C),t.footstep("light",!0);return}if(!t.audible||!t.levels.effects)return;if(T&&Number.isFinite(T.x)&&Number.isFinite(T.z)){let L=rf("step",T,h,S);if(L){let A=!!(T.mirrorLand||T.pane>=0),R=t.hall?.play(L.sample,L.gain,L.rate,.84*C,T,A?{carry:!0}:null);if(R||t.clips?.get("morrow_signal")?.length)return R}}t.footstep("light",!0);return}return(z==="ingress"||z==="egress")&&t.hall?.choke?.("mirror",z==="egress"?.014:.016),My.has(z)&&t.hall?.choke?.(["cast","mirror"],.014),z==="duel"||z==="perfectEnd"?(y(),t.hall?.choke?.(["cast","mirror","outcome"],.014),e=sf):z==="shatter"||z==="fracture"||z==="reversal"?(x(),e+=sf):(z==="vanish"||z==="perfectStart"||z==="win"||z==="loss"||z==="timeout")&&(y(),t.hall?.choke?.(["cast","mirror","outcome"],.014)),Object.hasOwn(Wv,z)?v(z,z==="perfectDraw"||z==="perfectCut"?ky[b]??1:1,.84*C,T):void 0}function k(z,P){if(!P)return g();if(z<=0||(e-=z,e>0))return;a=v("pulse",Gv[n]),n=(n+1)%Gv.length;let b=2*sf;e+=b*(1+Math.floor((-e+1e-9)/b))}return{cue:M,update:k,reset:w}}var Hr=48,uf=6,$v=Ee+.006,Hv=`dot(vPoint.xz,vPoint.xz) <= ${Ue*Ue}`,by=`
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec2 vFacet;
  void main() {
    vPoint = (modelMatrix * vec4(position,1.)).xyz;
    vLocal = position.xz;
    vFacet = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
  }`,zy=`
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
    if (!(${Hv}) || r > 1.) discard;
    ${ie}
  }`;function Sy(t){let e=new Qe,n=new qn(new Float32Array(Hr*9),3),a=Oe(711),i=[];for(let d=0;d<Hr;d++){let p=a()**3;i.push(0,p,-.24,p,.76,p)}e.setAttribute("position",n),e.setAttribute("uv",new ce(i,2)),e.boundingSphere=new Td(new le,1.01);let r={...t,uGrip:{value:0},uPerfect:{value:0},uRemaining:{value:0},uLate:{value:0},uReach:{value:1},uOrigin:{value:new Xt},uEdge:{value:new Xt},uProgress:{value:0},uLock:{value:0},uLockSnap:{value:0},uGuard:{value:0},uEcho:{value:0},uReduced:{value:0}},o=new pe(e,new de({uniforms:r,vertexShader:by,fragmentShader:zy,transparent:!0,depthWrite:!1}));o.name="Morrow warning",o.renderOrder=2;let s,c=!1,l=0;function u(){o.visible=!1,c=!1,l=0,r.uLockSnap.value=0}function f(d,p,h){if(o.visible=!!p&&p.reach>0&&p.halfAngle>0,!o.visible){c=!1,l=0,r.uLockSnap.value=0;return}let{x:m,z:v,reach:x,halfAngle:g,yaw:y,progress:w,locked:M,kind:k}=p;if(M&&!c&&k!=="predict"?l=1:M?d>0&&l>0&&(l=Math.max(0,l-d/.18)):l=0,c=!!M,o.position.set(m,$v,v),o.rotation.y=y,o.scale.set(x,1,x),s!==g){s=g,r.uEdge.value.set(Math.cos(g),Math.sin(g));let z=1/Math.cos(g/Hr);for(let P=0;P<=Hr;P++){let b=g*(2*P/Hr-1),T=Math.sin(b)*z,C=Math.cos(b)*z;P&&n.setXYZ(3*P-1,T,0,C),P<Hr&&n.setXYZ(3*P+1,T,0,C)}n.needsUpdate=!0}r.uOrigin.value.set(p.pane>=0?x:0,p.travel??0),r.uRemaining.value=p.final?Math.max(1,(p.total??1)-(p.beat??0)):0,r.uLate.value=p.final&&p.late?1:0,r.uReach.value=x,r.uProgress.value=K.clamp(w,0,1),r.uLock.value=M?1:0,r.uLockSnap.value=h?0:l,r.uGrip.value=k==="execution"?1:0,r.uPerfect.value=p.perfect?1:0,r.uGuard.value=k==="predict"?1:0,r.uEcho.value=k==="copy"?1:0,r.uReduced.value=h?1:0}return{mesh:o,update:f,reset:u}}var Py=`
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
      // Bias flying glass splinters along the strike or deflection plane instead of 360\xB0 radial spray.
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
      p.y = ${$v+.002};
    }
    p.xz += stamp.xy;
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,Ty=`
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
      if (!gl_FrontFacing || !(${Hv}) || r > 1.) discard;
      gl_FragColor = vec4(c,alpha);
    }
    ${ie}
  }`,Ay={hit:0,hurt:1,parry:2,shatter:3,awaken:4},Cy=[.3,.34,.42,.75,.87];function _y(t,e){let n=new He,a=[-1,0,-1,-1,0,1,1,0,1,1,0,1,1,0,-1,-1,0,-1],i=Array(a.length).fill(0),r=Oe(718);for(let p=0;p<32;p++){let h=p*2.399963+r()*.45,m=r(),v=r(),x=-.13-.34*r();a.push(-.89,0,0,.82,0,.08,-.42,.14,x,-.42,.14,x,.82,0,.08,-.19,0,x*1.2);for(let g=0;g<6;g++)i.push(h,m,v)}let o=new Ge(new Float32Array(uf*4),4).setUsage(et),s=new Ge(new Float32Array(uf*4),4).setUsage(et);n.setAttribute("position",new ce(a,3)),n.setAttribute("chip",new ce(i,3)),n.setAttribute("stamp",o),n.setAttribute("dir",s);let c={value:0},l=new de({uniforms:{...t,uReduced:c},vertexShader:Py,fragmentShader:Ty,side:ze,depthWrite:!1,transparent:!0});l.forceSinglePass=!0;let u=new pe(n,l);u.name="Morrow glass impacts",u.renderOrder=3,u.frustumCulled=!1;function f(p,h,m,v){let x=Ay[m];if(x===void 0||!Number.isFinite(p)||!Number.isFinite(h))return;n.instanceCount===uf&&(o.array.copyWithin(0,4),s.array.copyWithin(0,4),n.instanceCount--);let g=e?.(),y=0,w=0,M=0,k=!1;if(typeof v=="number"&&Number.isFinite(v))y=Math.sin(v),w=Math.cos(v),k=!0;else if(v&&typeof v=="object"){if(Number.isFinite(v.dx)&&Number.isFinite(v.dz)){let b=Math.hypot(v.dx,v.dz);b>.001&&(y=v.dx/b,w=v.dz/b,k=!0)}else Number.isFinite(v.yaw)&&(y=Math.sin(v.yaw),w=Math.cos(v.yaw),k=!0);Number.isFinite(v.style)&&(M=v.style)}else(x===1||x===2)&&g&&g.valid&&g.age<=.35&&(!Number.isFinite(g.reach)||Math.hypot(p-g.x,h-g.z)<=g.reach+2.5)&&(y=Math.sin(g.yaw),w=Math.cos(g.yaw),M=g.style,k=!0);let z=k?x===0||x===1?.85:x===2?-.78:x===3?.25:0:0,P=n.instanceCount++;o.setXYZW(P,p,h,0,x),s.setXYZW(P,y,w,z,M),o.needsUpdate=!0,s.needsUpdate=!0,u.visible=!0}function d(p,h){if(!n.instanceCount||(c.value=h?1:0,n.setDrawRange(0,h?6:a.length/3),!p))return;let m=0;for(let v=0;v<n.instanceCount;v++){let x=o.getW(v),g=o.getZ(v)+p/Cy[x];g<1&&(o.setXYZW(m,o.getX(v),o.getY(v),g,x),s.copyAt(m++,s,v))}n.instanceCount=m,u.visible=m>0,o.needsUpdate=!0,s.needsUpdate=!0}return{mesh:u,burst:f,update:d}}function ff(t,e={value:null}){let n={uSky:{value:t.environment},uCracks:e},a={yaw:0,age:10,style:0,x:NaN,z:NaN,reach:NaN,valid:!1},i=Sy(n),r=_y(n,()=>a),o=[i.mesh,r.mesh];function s(){a.yaw=0,a.age=10,a.style=0,a.x=NaN,a.z=NaN,a.reach=NaN,a.valid=!1,i.reset(),r.mesh.visible=!1,r.mesh.geometry.instanceCount=0}function c(u,f,d){f&&Number.isFinite(f.yaw)&&f.kind!=="predict"?(a.yaw=f.yaw,a.age=0,a.style=f.final?2:f.kind==="copy"?1:0,a.x=Number.isFinite(f.x)?f.x:NaN,a.z=Number.isFinite(f.z)?f.z:NaN,a.reach=Number.isFinite(f.reach)&&f.reach>0?f.reach:NaN,a.valid=!0):u>0&&(a.age+=u),i.update(u,f,d),r.update(u,d)}function l(){for(let u of o)u.removeFromParent(),u.geometry.dispose(),u.material.dispose()}return s(),t.add(...o),{update:c,burst:r.burst,reset:s,dispose:l}}var Ko=6,Vv=.86,ei={easy:{maxBeats:2,dashOpen:!0,backCancel:!1,mirrorReturn:!1,airDepth:0,leadSec:.26,cooldown:2.3,obsDelay:16,switchReach:!1},hard:{maxBeats:3,dashOpen:!0,backCancel:!0,mirrorReturn:!1,airDepth:2,leadSec:.38,cooldown:2.4,obsDelay:12,switchReach:!0},nightmare:{maxBeats:6,dashOpen:!0,backCancel:!0,mirrorReturn:!0,airDepth:3,leadSec:.52,cooldown:1.8,obsDelay:9,switchReach:!0}},Nr={id:"launch",clip:"attack_up_floor_to_air_02",at:.31,length:.64,reach:3.45,responseLead:.42,launches:!0,launch:Vv,knockback:1.9,power:34,lift:1.35},Nv={id:"airPursuit",clip:"dash_air_attack",at:.24,length:.5,reach:3.85,responseLead:.26,airborne:!0,chases:!0,launch:Vv,knockback:2.1,power:34,height:1.65},Ly={id:"airSlam",clip:"attack_air_to_floor_02_loop",at:.26,length:.56,reach:3.95,responseLead:.26,airborne:!0,slam:!0,heavy:!0,knockback:5.8,power:48,height:2.05};function df(t){t.stage=t.active?.phase??null}function Yv(t=Ve.id){return{serial:0,stage:null,cooldownUntil:0,lastReason:null,lastBranches:[],watch:{weapon:t,pending:t,since:0,swappedAt:-1,guardSince:-1,guardSeen:!1},active:null}}function xt(t,e="reset",n=0){let a=t.mind.combo;a&&((e==="interrupted"||e==="stunned")&&t.mind.tactics?.habits?.activeRead?Uo(null,t,!1,"parried"):a.active?.phase==="habitRead"&&B0(t),a.active&&(a.lastReason=e,a.lastBranches=a.active.history.slice(),a.active=null),df(a),n>0&&(a.cooldownUntil=Math.max(a.cooldownUntil,t.clock+n)))}function Ry(t){if(!t)return null;let e=!!t.frames?.length,n=t.hits?.length?t.hits:[{frame:Math.round((t.at??.28)*60),reach:t.reach??3.1,heavy:!!t.heavy}],a=n[0].frame,i=n.at(-1).frame,r=e?t.frames.length:Math.ceil((t.length??.6)*60),o=n.reduce((w,M)=>Math.max(w,M.reach??0),t.reach??0),s=o>Ko||n.some(w=>!!w.bolt),c=Math.max(0,r-1-i),l=!!t.heavy||n.some(w=>!!w.heavy),u=n.length>=2,f=0,d=0,p=0;if(e){let w=t.frames[0],M=t.frames[Math.min(i,t.frames.length-1)],k=t.frames.at(-1),z=oe(w.yaw??0),P=te(w.yaw??0);f=(M.x-w.x)*z+(M.z-w.z)*P;let b=(k.x-w.x)*z+(k.z-w.z)*P;d=Math.max(0,-b);let T=w.y??0;for(let C of t.frames)p=Math.max(p,(C.y??0)-T)}let h=a<=16?"fast":a<=28?"medium":"slow",m=!!t.launches||p>=.72||!!t.air&&p>=.35,v=!!t.lunge||!!t.chases||t.clip==="combo_attack_01_03"||!s&&f>=1.45,x=s||d>=.9,g=(!e||t.pane>=0)&&(s||v||a<=26&&!t.air),y=[];return s&&y.push("ranged"),v&&y.push("chase"),m&&y.push("launch"),x&&y.push("space"),!s&&a<=20&&c<=22&&y.push("probe"),(l||u||t.slam)&&y.push("finisher"),(t.air||t.airborne)&&y.push("air"),{move:t,learned:e,id:t.id,weapon:t.weapon??Ve.id,pane:t.pane??-1,reach:o,ranged:s,firstHit:a,lastHit:i,totalFrames:r,startup:a,speed:h,recovery:c,safeRecovery:c<=18,heavy:l,multi:u,launch:m,chase:v,space:x,safeSwitch:g,forwardTravel:Math.max(0,f),air:!!(t.air||t.airborne),roles:y}}function Ic(t){let e=[];for(let u=0;u<t.panes.length;u++){let f=t.panes[u];!f.move||f.broken||!vt(t,f.move)||e.push(Ry(f.move))}e.sort((u,f)=>(f.move.serial??0)-(u.move.serial??0));let n=u=>e.find(u)??null,a=n(u=>u.ranged&&u.weapon!==Ve.id&&u.safeSwitch)??n(u=>u.ranged&&u.safeSwitch)??n(u=>u.ranged),i=n(u=>u.space&&u.weapon!==Ve.id&&u.safeSwitch)??n(u=>u.space&&u.safeSwitch),r=n(u=>u.chase&&!u.ranged&&u.safeSwitch)??n(u=>u.chase&&!u.ranged),o=n(u=>u.launch&&!u.ranged&&u.safeSwitch),s=n(u=>!u.ranged&&(u.heavy||u.multi)&&u.safeSwitch)??n(u=>!u.ranged&&u.heavy),c=n(u=>!u.ranged&&u.speed==="fast"&&u.safeSwitch),l=n(u=>u.weapon!==Ve.id&&!u.ranged&&u.safeSwitch);return{all:e,ranged:a,space:i,chase:r,launch:o,heavy:s,fast:c,altWeapon:l}}function Xv(t,e,n){let a=e.mind,i=a.combo;if(!i)return;let r=ei[t.rules.tier],o=i.watch;n.weapon!==o.pending&&(o.pending=n.weapon,o.since=e.ticks),o.weapon!==o.pending&&e.ticks-o.since>=r.obsDelay&&(o.weapon=o.pending,o.swappedAt=e.ticks,i.active&&i.active.seenWeapon!==o.weapon&&(i.active.weaponSwapped=!0)),n.action?.id==="guard"?(o.guardSince<0&&(o.guardSince=e.ticks),o.guardSeen=e.ticks-o.guardSince>=r.obsDelay):(o.guardSince=-1,o.guardSeen=!1)}function Fy(t,e,n){let a=e.hits.at(-1).frame,i=Ft.weapons.get(t.weapon??Ve.id)?.moves?.get(t.id),r=t.switchAt??i?.switchAt,o=r!=null?Math.ceil(r/n-1e-7):Math.max(a+4,e.frames-Math.round(.22/n));return Math.max(a+3,o)}function Kv(t,e,n,a){let i=t.mind.combo?.active;if(!i||i.beats<=1)return a;let o=n.bolt&&e.hits.length>=4?Math.min(a,30):a,s=Math.max(.48,1-.14*Math.min(4,i.hitsLanded));return o*s}function Vr(t,e,n,a){let i=e.mind,r=i.tactics,s=ei[t.rules.tier].leadSec,c=n.x+r.vx*s,l=n.z+r.vz*s,u=j(e,n),f=ke(r.vx,r.vz),d=i.spar?null:qo(r.habits,t.rules.tier,e.clock),p=d&&(d.habit==="escapeLeft"||d.habit==="escapeRight")?d.side:0,h=a?.probeEscape||p||(i.repeats>=2?i.side:0),m=a?.probeEscape||p&&(f>=.45||Math.sign(r.drift)===h)||f>=.9&&f<2.6&&Math.sign(r.drift)===h;if(h&&m){let x=h*s*2.1;c+=te(u)*x,l-=oe(u)*x}let v={x:c,z:l};return Be(v,t.rules.ring-.45),j(e,v)}function Dy(t,e,n){let a=e.mind.tactics,i=ae(e,n),r=a.side>0?[7,1]:[1,7],o=null,s=-1/0;for(let c of r){let l=Sa(t,e,n,c);if(!l)continue;let u=ke(l.endX-n.x,l.endZ-n.z);if(u<1.45||u>3.75||u>i-.55)continue;let f=t.rules.ring-ke(l.endX,l.endZ);if(f<1.1)continue;let d=-Math.abs(u-2.35)+Math.min(2,f)*.4+(c===r[0]?.25:0);d>s&&(s=d,o=l)}return o}function Iy(t,e,n){let a=ae(e,n),i=null,r=-1/0;for(let o of[4,3,5]){let s=Sa(t,e,n,o);if(!s)continue;let c=ke(s.endX-n.x,s.endZ-n.z);if(c<a+1)continue;let l=t.rules.ring-ke(s.endX,s.endZ);if(l<1.2)continue;let u=(o===4?.4:.15)+Math.min(3.5,l)*.5-Math.abs(c-5.8)*.35;u>r&&(r=u,i=s)}return i}function By(t,e){let n=t.mind;if(n.phase>=2||n.spar)return null;let a=-1,i=1/0;for(let s=0;s<Ye;s++){if(n.panes[s].broken)continue;let c=Xe(s),l=-xa*oe(c.yaw),u=-xa*te(c.yaw),f=ke(t.x-l,t.z-u);f<i&&(i=f,a=s)}if(a<0)return null;let r=-1,o=1/0;for(let s=0;s<Ye;s++){if(s===a||n.panes[s].broken)continue;let c=Xe(s),l=-xa*oe(c.yaw),u=-xa*te(c.yaw),f=ke(e.x-l,e.z-u);f<o&&(o=f,r=s)}return r>=0?{entry:a,exit:r}:null}function at(t,e){t.active&&(t.active.phase=e),df(t)}function Ea(t,e,n,a,i=0,r=0){let o=e.mind,s=o.combo,c=ei[t.rules.tier];return o.routePane=-1,s.active={id:++s.serial,phase:n,beats:i,hitsLanded:r,maxBeats:c.maxBeats,seenWeapon:s.watch.weapon,weaponSwapped:!1,lostPane:-1,probeEscape:0,lastOutcome:null,plannedPane:-1,entryPane:-1,exitPane:-1,chaseUntil:0,history:[a]},df(s),s.active}function Zv(t,e,n,a){let i=e.mind,r=i.tactics,o=i.combo,s=ei[t.rules.tier];if(!o||o.active||i.mindgame?.active||i.arena?.active||i.adapt?.active||e.clock<i.wait||i.splits<i.phase&&e.clock>=i.deadline||i.final||i.decision||i.verdict||i.rehearsal||i.chain||i.routePane>=0||i.practiceExecution||i.bladePlan?.practice||r.intent==="cutoff"||$r(e,t.rules.tier)||r.exchange<1||n.y>.35)return null;let c=Ic(i),l=ae(e,n),u=j(e,n);if(Math.abs(ot(e.yaw,u))>1.15)return null;if(!i.spar&&t.rules.tier!=="nightmare"&&r.exchange>=2&&r.habits&&e.clock>=r.habits.cooldownUntil){let L=qo(r.habits,t.rules.tier,e.clock);if(L){let A=kt(e.x,e.z,u,t.rules.ring);if(L.habit==="parryGuard"&&l<=on.reach){let F=o.serial%2===1&&l<=Lt.reach?{...Lt,responseLead:.52,habitRead:"parryGuard"}:{...on,responseLead:.44,habitRead:"parryGuard"};return r.bait=!1,Zi(t,e,"parryGuard",0,F.id,u),Ea(t,e,"habitRead","habit:parryGuard",s.maxBeats),{move:F,kind:"strike"}}if(!r.bait&&L.habit==="escapeBack"&&l>=2.35&&l<=lt.reach&&r.flight<3.5&&A>=1.9){let R={...lt,responseLead:.34,habitRead:"escapeBack"};return Zi(t,e,"escapeBack",0,R.id,u),Ea(t,e,"habitRead","habit:escapeBack",s.maxBeats),{move:R,kind:"strike"}}if(!r.bait&&!ha(e,n)&&(L.habit==="escapeLeft"||L.habit==="escapeRight")&&(c.all.length>0||r.observed>=1)&&L.weight>=1.8&&l<=lt.reach){if(l<=3.25){let R=L.side*.56,F={...Lt,responseLead:.36,habitRead:L.habit,habitBias:R};return Zi(t,e,L.habit,L.side,F.id,u+R),Ea(t,e,"habitRead","habit:"+L.habit,s.maxBeats),{move:F,kind:"strike"}}if(A>=1.9){let R=L.side*.62,F={...lt,responseLead:.36,habitRead:L.habit,habitBias:R};return Zi(t,e,L.habit,L.side,F.id,u+R),Ea(t,e,"habitRead","habit:"+L.habit,s.maxBeats),{move:F,kind:"strike"}}}}}if(e.clock<o.cooldownUntil||r.bait)return null;let f=i.phase===2&&yc(t,i),d=!i.spar&&(r.observed>=1||r.pressure>.45||r.guards>.35||r.reversals>=1),p=c.all.length>0||i.spar&&r.observed>=1||d&&r.exchange>=2;if(!p&&!f)return null;let h=t.rules.tier==="easy"?!i.spar&&s.dashOpen&&r.exchange>=2&&(c.all.length>0||d)&&l>=3&&l<=5.5&&r.flight<2&&ma(t,e):s.dashOpen&&l>=2.85&&l<=6.8&&ma(t,e);if(p&&h&&(!((t.rules.tier==="hard"||t.rules.tier==="nightmare")&&i.duelist.charges<2)||l>=4.8)){let A=Dy(t,e,n);if(A&&_c(t,e,A,"approach"))return Ea(t,e,"approach","dash"),{stage:"footwork"}}let m=ha(e,n),v=!m&&Qa(e,n)&&(r.rolls>=.45||r.escapes.length>=1),x=r.intent!=="withdraw"||e.clock>=r.until,g=t.rules.tier==="easy",y=r.recentNative??[],w=r.lastChosenId,M=L=>y.length>=2&&y[0]===L&&y[1]===L,k=e.clock-r.lastRoll,z=e.clock-r.lastMeleeAttack,P=!i.spar&&x&&r.observed>=2&&r.pressure>=.95&&r.range<=3.65&&(r.retreatReads??0)<2&&r.lastRoll>0&&(r.lastMeleeStart??-10)>r.lastRoll&&k<=(g?1.55:2.8)&&z>=0&&z<=(g?1.1:1.8),b=(m||v)&&x&&l<=3.85,T=!b&&P&&(g?l<=2.95&&w!=="quick"&&!M("quick"):l<=3.85);if(p&&(b||T)){let L=kt(e.x,e.z,u,t.rules.ring),A=l>3.15&&w!=="drawCut"&&L>=1.85?{...lt,responseLead:.3}:(l>2.95||t.rules.tier==="hard"&&w!=="pursuit")&&!M("pursuit")&&l<=a.pursuit.reach?{...a.pursuit,responseLead:.3}:l<=3.05&&w!=="quick"&&!M("quick")?{...a.quick,responseLead:.3}:l<=3.15&&!M("opening")?{...a.opening,responseLead:.34}:l<=a.pursuit.reach&&!M("pursuit")?{...a.pursuit,responseLead:.3}:null;if(A)return Ea(t,e,"probe","escapePressProbe",1),{move:A,kind:"strike"}}let C=r.whiffs>=1||r.observed>=2||r.pressure>=1.1,S=!i.spar&&d&&x&&(t.rules.tier==="easy"&&(r.exchange>=2||r.exchange>=1&&C)||t.rules.tier==="hard"&&(r.exchange>=3||r.exchange>=2&&C)),_=r.exchange>=2?lt.reach:3.15;if(p&&S&&l<=_){let L=kt(e.x,e.z,u,t.rules.ring),A=fv(t,e,n,a,L,o.serial);if(A)return Ea(t,e,A.phase,A.tag,A.terminal?s.maxBeats:1),{move:A.move,kind:"strike"}}if(f&&x&&l>3.15&&l<=lt.reach){let L=kt(e.x,e.z,u,t.rules.ring),A=w!=="drawCut"&&L>=1.85?{...lt,responseLead:.3}:l<=a.pursuit.reach&&!M("pursuit")?{...a.pursuit,responseLead:.3}:null;if(A)return Ea(t,e,"probe","phaseThreeMid",1),{move:A,kind:"strike"}}if(p&&l<=3.15&&r.intent!=="withdraw"){let L=!i.spar&&r.recentNative?.length>=2&&r.recentNative[0]==="quick"&&r.recentNative[1]==="quick",A=l<=2.9&&!L?{...a.quick,responseLead:.34}:{...a.opening,responseLead:.42};return Ea(t,e,"probe","probe",1),{move:A,kind:"strike"}}return null}function Jv(t,e,n,a,i,r){let o=e.mind,s=o.combo,c=s?.active,l=ei[t.rules.tier];if(!c||i)return xt(e,i?"stepBlocked":"inactive",l.cooldown*.6),null;let u=ae(e,n),f=Ic(o);if(a==="approach"){if(c.weaponSwapped&&(c.seenWeapon=s.watch.weapon,c.weaponSwapped=!1,c.history.push("adaptSwap")),u<=4.3){if(at(s,"probe"),c.beats++,!o.spar&&t.rules.tier==="easy"&&u>=2.55&&u<=lt.reach&&kt(e.x,e.z,j(e,n),t.rules.ring)>=1.9)return c.history.push("role:drawCut"),{move:{...lt,responseLead:.34},kind:"strike"};c.history.push("probe");let d=!o.spar&&o.tactics.recentNative?.length>=2&&o.tactics.recentNative[0]==="quick"&&o.tactics.recentNative[1]==="quick";return{move:u<=3.25&&!d?{...r.quick,responseLead:.31}:{...r.opening,responseLead:.36},kind:"strike"}}return l.switchReach&&f.ranged&&u<=f.ranged.reach?(at(s,"rangedSwitch"),c.plannedPane=f.ranged.pane,c.beats++,c.history.push("copy:"+f.ranged.weapon),{move:{...f.ranged.move,responseLead:.56},kind:"copy",leadAim:Vr(t,e,n,c)}):u<=5?(at(s,"followup"),c.beats++,c.history.push("closeCut"),{move:je,kind:"strike"}):(xt(e,"escapedDash",l.cooldown*.5),null)}if(a==="backCancel"){if(c.weaponSwapped){if(c.seenWeapon=s.watch.weapon,c.weaponSwapped=!1,c.history.push("swapReeval"),!!Ft.weapons.get(c.seenWeapon)?.ranged)return u<=5.6?(at(s,"followup"),c.beats++,c.history.push("closeOnSwap"),{move:je,kind:"strike"}):(xt(e,"weaponSwap",l.cooldown*.5),null);if(u<2.3)return at(s,"followup"),c.beats++,c.history.push("sweepOnSwap"),{move:{...r.sweep,responseLead:.36},kind:"strike"}}let d=c.plannedPane>=0?o.panes[c.plannedPane]?.move:null;if(c.lostPane>=0&&c.plannedPane<0||c.plannedPane>=0&&(!d||!vt(o,d)))if(c.history.push("lostPane"),c.plannedPane=-1,d=f.ranged?.move??null,d)c.plannedPane=d.pane;else{let h=f.chase?Math.min(Ko,f.chase.reach+Math.min(2.6,f.chase.forwardTravel)*.85):0;return f.chase&&u<=h?(at(s,"followup"),c.beats++,c.history.push("chaseFallback"),{move:{...f.chase.move,responseLead:.42},kind:"copy",leadAim:Vr(t,e,n,c)}):u<=4.4?(at(s,"followup"),c.beats++,c.history.push("closeFallback"),{move:je,kind:"strike"}):(xt(e,"lostPane",l.cooldown*.5),null)}if(u<2.05)return at(s,"followup"),c.beats++,c.history.push("crowdedSweep"),{move:{...r.sweep,responseLead:.34},kind:"strike"};if(d&&vt(o,d)){let h=d.hits[0]?.reach??16;if(u<=h)return at(s,"rangedSwitch"),c.beats++,c.history.push("copy:"+d.weapon),{move:{...d,responseLead:.56},kind:"copy",leadAim:Vr(t,e,n,c)}}let p=f.chase?Math.min(Ko,f.chase.reach+Math.min(2.6,f.chase.forwardTravel)*.85):0;return f.chase&&u<=p?(at(s,"followup"),c.beats++,c.history.push("copy:"+f.chase.id),{move:{...f.chase.move,responseLead:.42},kind:"copy",leadAim:Vr(t,e,n,c)}):u<=4.8?(at(s,"followup"),c.beats++,c.history.push("closeCut"),{move:je,kind:"strike"}):(xt(e,"escapedBackCancel",l.cooldown*.6),null)}return a==="mirrorDash"?u<=3.85?(at(s,"launch"),c.beats++,c.history.push("launch"),{move:Nr,kind:"strike"}):(at(s,"mirrorReturn"),null):null}function Qv(t,e,n,a,i,r){let o=e.mind,s=o.combo;if(!s||o.chain||o.fragment||o.final||o.decision||o.blades||o.mindgame?.active||o.arena?.active||o.adapt?.active||a.move.mindgame||a.move.arena||a.move.adapt||e.stun>0||t.result||e.health<=e.floor||o.splits<o.phase&&e.clock>=o.deadline||a.outcome==="parried"||a.next<a.hits.length||a.move.id==="counter"||a.flank||a.move.habitRead||a.move.id==="cleaveCut")return null;let c=Fy(a.move,a,t.tick);if(i!==c||i>=a.frames-1)return null;let l=ei[t.rules.tier],u=ae(e,n),f=a.outcome??(a.landed?"hit":"whiff"),d=!a.landed&&!!a.escape&&e.clock-o.tactics.lastRoll<=.65,p=s.active;if(!p){if(e.clock<s.cooldownUntil||a.move.lunge||a.move.air||a.move.airborne||(a.hits[0]?.reach??0)>Ko||!o.spar&&ya(t,e,n))return null;let h=Ic(o),m=o.tactics.observed>=1||o.tactics.pressure>.45||o.tactics.guards>.35||o.tactics.reversals>=1,v=Qa(e,n),x=f==="evaded"||d,g=x&&$o(e,n),y=ha(e,n)||g;if(t.rules.tier==="easy"){if(o.spar||o.tactics.exchange<2&&!g||!h.all.length&&!m||!(f==="hit"||f==="immune"||s.watch.guardSeen||x))return null;p=Ea(t,e,"probe",a.move.frames?"copyProbe":"nativeProbe",1,f==="hit"?Math.max(1,a.hitsLanded||1):0)}else if(t.rules.tier==="hard"){let w=!o.spar&&(o.tactics.exchange>=3||y)&&(h.all.length>0||m)&&(f==="immune"||s.watch.guardSeen||x);if(f==="hit"){if(o.tactics.pressure>1.35&&!v||!h.all.length&&!(o.spar&&o.tactics.observed>=1)&&!(m&&(o.tactics.exchange>=3||v)))return null;p=Ea(t,e,"probe",a.move.frames?"copyProbe":"probe",1,Math.max(1,a.hitsLanded||1))}else if(w)p=Ea(t,e,"probe",a.move.frames?"copyProbe":"nativeProbe",1,0);else return null}else{if(o.tactics.pressure>1.35&&!v&&!g||!h.all.length&&!(o.spar&&o.tactics.observed>=1)&&!y||f!=="hit"&&!(y&&x))return null;p=Ea(t,e,"probe",a.move.frames?"copyProbe":"probe",1,f==="hit"?Math.max(1,a.hitsLanded||1):0)}}if(p.lastOutcome=f,p.beats>=p.maxBeats)return null;if(a.escape&&(p.probeEscape=a.escape),p.phase==="probe"){let h=Ic(o);if(p.weaponSwapped){p.seenWeapon=s.watch.weapon,p.weaponSwapped=!1,p.history.push("swapBranch");let v=!!Ft.weapons.get(p.seenWeapon)?.ranged;return v&&u<=4.8?(at(s,"followup"),p.beats++,{kind:"cast",move:je,warnKind:"strike"}):!v&&u<=3.7?(at(s,"followup"),p.beats++,{kind:"cast",move:{...r.sweep,responseLead:.36},warnKind:"strike"}):(xt(e,"weaponSwap",l.cooldown*.5),null)}if(t.rules.tier==="easy"){let v=kt(e.x,e.z,j(e,n),t.rules.ring),x=dv(t,e,n,f,h,r,p,v,s.watch.guardSeen,d,a.move.id);return x?(at(s,"followup"),p.beats++,p.history.push(x.tag),{kind:"cast",move:x.move,warnKind:x.warnKind,...x.useLeadAim?{leadAim:Vr(t,e,n,p)}:{}}):null}if(f==="hit"){let v=h.ranged??h.space;if(l.backCancel&&v&&ma(t,e)&&(t.rules.tier!=="hard"||o.duelist.charges>=2)){let g=Iy(t,e,n);if(g&&_c(t,e,g,"backCancel"))return at(s,"backCancel"),p.plannedPane=v.pane,p.history.push("backCancel"),{kind:"footwork"}}if(u>3.55)return v&&u<=v.reach?(at(s,"rangedSwitch"),p.plannedPane=v.pane,p.beats++,p.history.push("copy:"+v.weapon),{kind:"cast",move:{...v.move,responseLead:.56},warnKind:"copy",leadAim:Vr(t,e,n,p)}):u<=4.6?(at(s,"followup"),p.beats++,p.history.push("pursuitLate"),{kind:"cast",move:{...r.pursuit,responseLead:.31},warnKind:"strike"}):null;if(ha(e,n)&&p.beats===1&&u<=je.reach){let g=a.move.id!=="moonArc"&&u<=3.35?{...Lt,responseLead:.28}:{...je,responseLead:.28};return at(s,"followup"),p.beats++,p.history.push(g.id==="moonArc"?"escapeHitWide":"escapeHitClose"),{kind:"cast",move:g,warnKind:"strike"}}if(l.airDepth>=2&&n.y<.45){let g=h.altWeapon??h.launch??h.heavy;return g&&s.serial%2===0&&!v&&u<=g.reach?(at(s,"followup"),p.beats++,p.history.push("copy:"+g.weapon+":"+g.id),{kind:"cast",move:{...g.move,responseLead:.46},warnKind:"copy"}):(at(s,"launch"),p.beats++,p.history.push("launch"),{kind:"cast",move:Nr,warnKind:"strike"})}return null}if(f==="immune"||s.watch.guardSeen){if(u<=on.reach){let v=h.heavy?.weapon===Ve.id&&u<=h.heavy.reach?{...h.heavy.move,responseLead:.48}:{...on};return at(s,"followup"),p.beats++,p.history.push(v.frames?"guardBreakCopy":"guardBreakCleave"),{kind:"cast",move:v,warnKind:v.frames?"copy":"strike"}}return null}let m=ha(e,n)||$o(e,n);if((f==="evaded"||(t.rules.tier==="hard"||m)&&d)&&u<=lt.reach){let v=kt(e.x,e.z,j(e,n),t.rules.ring);if(m){let x=o.tactics.recentNative??[],g=x.length>=2&&x[0]==="pursuit"&&x[1]==="pursuit",y=!g&&u>2.65&&u<=je.reach?{move:{...je,responseLead:.28},tag:"escapeChaseClose"}:a.move.id!=="moonArc"&&u<=3.45?{move:{...Lt,responseLead:.28},tag:"escapeChaseWide"}:!g&&a.move.native!=="pursuit"&&u<=r.pursuit.reach?{move:{...r.pursuit,responseLead:.28},tag:"escapeChasePursuit"}:!g&&u<=je.reach?{move:{...je,responseLead:.28},tag:"escapeChaseClose"}:a.move.id!=="drawCut"&&u<=lt.reach&&v>=1.85?{move:{...lt,responseLead:.28},tag:"escapeChaseDraw"}:null;if(y)return at(s,"followup"),p.beats++,p.history.push(y.tag),{kind:"cast",move:y.move,warnKind:"strike"}}return t.rules.tier==="hard"&&a.move.id!=="drawCut"&&u<=4.15&&v>=1.85?(at(s,"followup"),p.beats++,p.history.push("escapeDrawCut"),{kind:"cast",move:{...lt,responseLead:.44},warnKind:"strike"}):t.rules.tier==="hard"&&a.move.id!=="moonArc"&&u<=Lt.reach?(at(s,"followup"),p.beats++,p.history.push("escapeWide"),{kind:"cast",move:{...Lt,responseLead:.38},warnKind:"strike"}):(at(s,"followup"),p.beats++,p.history.push("pursuitCatch"),{kind:"cast",move:{...r.pursuit,responseLead:.32},warnKind:"strike"})}return null}if(t.rules.tier!=="easy"&&(p.phase==="followup"||t.rules.tier==="nightmare"&&p.phase==="finisher")&&p.beats<p.maxBeats&&ha(e,n)){if((f==="evaded"||d)&&u<=lt.reach){let h=o.tactics.recentNative??[],m=h.length>=2&&h[0]==="pursuit"&&h[1]==="pursuit",v=kt(e.x,e.z,j(e,n),t.rules.ring),x=a.move.id!=="moonArc"&&u<=(t.rules.tier==="nightmare"?2.95:3.55)?{...Lt,responseLead:.28}:!m&&a.move.native!=="pursuit"&&u<=r.pursuit.reach?{...r.pursuit,responseLead:.28}:!m&&!a.move.lunge&&u<=je.reach?{...je,responseLead:.28}:a.move.id!=="drawCut"&&u<=lt.reach&&v>=1.85?{...lt,responseLead:.28}:null;if(x)return at(s,"finisher"),p.beats++,p.history.push("escapeCatchFinisher"),{kind:"cast",move:x,warnKind:"strike"}}if(f==="hit"&&l.airDepth>=2&&u<=3.55&&n.y<.45)return at(s,"launch"),p.beats++,p.history.push("launch"),{kind:"cast",move:Nr,warnKind:"strike"}}return p.phase==="launch"?f!=="hit"||!a.launched||l.airDepth<2||n.y<.22&&n.air<=n.clock+.18||u>4.8?null:(at(s,"airPursuit"),p.beats++,p.history.push("airPursuit"),{kind:"cast",move:Nv,warnKind:"strike"}):p.phase==="airPursuit"?f!=="hit"||l.airDepth<3||u>4.8?null:(at(s,"airSlam"),p.beats++,p.history.push("airSlam"),{kind:"cast",move:Ly,warnKind:"strike"}):null}function jv(t,e,n,a){let i=e.mind,r=i.combo,o=r?.active;if(i.final||i.decision||i.mindgame?.active||i.arena?.active||i.adapt?.active||a.move.mindgame||a.move.arena||a.move.adapt)return null;let s=a.outcome??(a.landed?"hit":"whiff"),c=!a.landed&&!!a.escape&&e.clock-i.tactics.lastRoll<=.85,l=s==="evaded"||c,u=ha(e,n),f=r&&!i.spar&&e.stun<=0&&!t.result&&e.health>e.floor&&!(i.splits<i.phase&&e.clock>=i.deadline)&&!i.chain&&i.routePane<0&&!a.move.mirrorExit&&!a.move.habitRead&&!a.flank&&a.move.id!=="counter"&&!a.move.air&&!a.move.airborne&&(a.hits[0]?.reach??0)<=Ko&&a.outcome!=="parried"&&l&&u,d=f&&!o&&e.clock>=r.cooldownUntil&&!ya(t,e,n),p=!!o&&o.beats<o.maxBeats&&o.phase!=="rangedSwitch"&&o.phase!=="habitRead";if(f&&(d||p)){let x=ae(e,n),g=i.tactics.recentNative??[],y=g.length>=2&&g[0]==="pursuit"&&g[1]==="pursuit",w=kt(e.x,e.z,j(e,n),t.rules.ring),M=!!o&&o.phase!=="probe",k=(t.rules.tier==="easy"||M)&&x<=3.5&&a.move.id!=="moonArc"?{...Lt,responseLead:.28}:!y&&!a.move.lunge&&x<=je.reach?{...je,responseLead:.28}:x<=3.5&&a.move.id!=="moonArc"?{...Lt,responseLead:.28}:x<=lt.reach&&a.move.id!=="drawCut"&&w>=1.85?{...lt,responseLead:.28}:null;if(k){let z=o??Ea(t,e,"probe","escapeChase",1);return at(r,z.phase==="probe"?"followup":"finisher"),z.beats++,z.probeEscape=a.escape||z.probeEscape||0,z.history.push("escapeEndChase"),{move:k,kind:"strike"}}}if(!o)return null;if(e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline)return xt(e,"threshold"),null;let h=ei[t.rules.tier];if(o.lastOutcome=s,o.phase==="rangedSwitch"){if(!a.landed)return xt(e,"escapedOnSwitch",h.cooldown),i.wait=Math.max(i.wait,e.clock+.34),null;if(o.weaponSwapped)return xt(e,"weaponSwapAfterShot",h.cooldown*.7),null;if(h.mirrorReturn&&o.beats<o.maxBeats&&i.phase<2&&!i.spar){let g=By(e,n);if(g)return at(r,"mirrorTransit"),o.entryPane=g.entry,o.exitPane=g.exit,o.history.push("mirrorReturn"),{transit:g};o.history.push("noMirror")}let x=ae(e,n);return o.beats<o.maxBeats&&x<=3.65&&h.airDepth>=2?(at(r,"launch"),o.beats++,o.history.push("launch"),{move:Nr,kind:"strike"}):o.beats<o.maxBeats&&x<=4.9?(at(r,"followup"),o.beats++,o.history.push("closeCut"),{move:je,kind:"strike"}):(xt(e,"complete",h.cooldown),null)}if(o.phase==="habitRead")return xt(e,a.landed?"habitCaught":"habitMissed",h.cooldown*.85),null;if(!a.landed&&o.phase==="followup"&&a.move?.comboRole)return o.history.push("whiffOpen"),xt(e,"whiffFinisher",h.cooldown),i.wait=Math.max(i.wait??0,e.clock+(t.rules.tier==="easy"?.36:.28)),i.openUntil=Math.max(i.openUntil??0,e.clock+.42),null;if(!a.landed&&o.phase==="probe"&&s==="whiff")return o.history.push("whiffOpen"),xt(e,"whiffProbe",h.cooldown),i.wait=Math.max(i.wait??0,e.clock+(t.rules.tier==="easy"?.36:.26)),null;let v=a.landed&&Qa(e,n)?t.rules.tier==="easy"?.35:t.rules.tier==="hard"?.3:.22:h.cooldown;return xt(e,a.landed?"complete":s,v),a.landed||(i.wait=Math.max(i.wait,e.clock+.26)),null}function e2(t,e,n){let a=e.mind.combo,i=a?.active,r=ei[t.rules.tier];if(!i||i.phase!=="mirrorTransit")return null;if(i.weaponSwapped)return xt(e,"weaponSwapInMirror",r.cooldown*.6),null;let o=ae(e,n);return o<=3.75?(at(a,"launch"),i.beats++,i.history.push("launch"),{move:Nr,kind:"strike"}):o<=12.6?(at(a,"mirrorReturn"),i.chaseUntil=e.clock+1.85,i.history.push("mirrorClose"),{chase:!0}):(xt(e,"escapedMirror",r.cooldown),null)}function t2(t,e,n){let a=e.mind,i=a.combo,r=i?.active;if(!r||r.phase!=="mirrorReturn")return null;let o=ei[t.rules.tier];if(e.clock>=r.chaseUntil||r.weaponSwapped||e.health<=e.floor)return xt(e,r.weaponSwapped?"weaponSwapChase":"chaseExpired",o.cooldown*.7),null;let s=ae(e,n),c=j(e,n);if(Vt(e,c,t.tick),s<=3.65&&Math.abs(ot(e.yaw,c))<=1){rt(a.tactics);let u=n.y>.45;return at(i,u?"airPursuit":"launch"),r.beats++,r.history.push(u?"airPursuit":"launch"),{move:u?Nv:Nr,kind:"strike"}}if(s>4.6&&s<=8.4&&ma(t,e))for(let u of[0,1,7]){let f=Sa(t,e,n,u);if(!f)continue;let d=ke(f.endX-n.x,f.endZ-n.z);if(d>=1.45&&d<s-1.5&&_c(t,e,f,"mirrorDash"))return r.history.push("mirrorDash"),{stage:"footwork"}}return na(t,e,c,Math.min(7.4*t.tick,Math.max(0,s-1.7))),St(e,"run_combat_fast_loop",t.tick),{chasing:!0}}function pf(t,e,n,a,i,r){if(pv(t,e,n,a,i,r))return!0;let{move:o,delay:s,hits:c}=a,l=c[0];if(!o.launches&&!o.airborne)return!1;if(a.startY==null&&(a.startY=e.y),r<0){let f=se(a.index/Math.max(1,s));return o.launches?(e.y=Fe(a.startY,0,Se(f)),ee(e,Ha[0].clip,a.index*t.tick)):o.slam?(e.y=Fe(a.startY,o.height,Se(f)),ee(e,"attack_air_to_floor_02_start",Math.min(.28,a.index*t.tick))):(e.y=Fe(a.startY,o.height,Se(f)),ee(e,"jump_combat_loop_0",a.index*t.tick,!0)),!0}if(o.launches){ee(e,o.clip,r*t.tick);let f=se((r-(l.frame-5))/10),d=r>l.frame+6?se((r-(l.frame+6))/12):0;return e.y=o.lift*Se(f)*(1-Se(d)),e.trail=Math.abs(r-l.frame)<=7?1:0,!0}if(o.slam){r===0&&(a.peakY=e.y);let f=se(r/Math.max(1,l.frame));return e.y=r<=l.frame?(a.peakY??o.height)*(1-f*f):0,r<=l.frame?ee(e,"attack_air_to_floor_02_loop",r*t.tick,!0):ee(e,"attack_air_to_floor_02_end",(r-l.frame)*t.tick),e.trail=r<=l.frame+5?1:0,!0}if(r===0&&(a.drive=se(ae(e,n)-1.55,0,2.5)),r>0&&r<=l.frame&&a.drive>0){let f=a.drive/l.frame;na(t,e,i.yaw,Math.min(f,Math.max(0,ae(e,n)-e.radius-n.radius)))}let u=o.height-e.y;return e.y+=se(u,-9*t.tick,9*t.tick),ee(e,o.clip,r*t.tick),e.trail=Math.abs(r-l.frame)<=8?1:0,!0}var a2=xa-.86,Ey=4.2,Wy=6.1,Xr={easy:{obsDelay:ca.easy,disguise:!1,trapFinisher:!1,flankStep:!1,herdRim:4.5,trapRim:0,cooldown:11},hard:{obsDelay:ca.hard,disguise:!1,trapFinisher:!0,flankStep:!0,herdRim:5.2,trapRim:3.15,cooldown:7.2},nightmare:{obsDelay:ca.nightmare,disguise:!0,trapFinisher:!0,flankStep:!0,herdRim:5.8,trapRim:3.35,cooldown:5.4}},hf={id:"trapFinish",clip:"combo_attack_01_04",at:.29,length:.66,reach:3.9,responseLead:.52,heavy:!0,power:52,halfAngle:.88,arena:"trapFinish"};function Wc(t){let e=t.mind;return!!e.spar||!!e.final||!!e.decision||!!e.verdict||!e.focus&&t.health<=t.maxHealth*.1}function Zo(t){t.stage=t.active?.stage??null}function i2(){return{stage:null,cooldownUntil:0,lastReason:null,plansCompleted:0,spoils:0,active:null,decoy:null}}var Bc=(t,e,n,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:n,...a}),Ec=Array.from({length:Ye},(t,e)=>{let n=Xe(e);return{x:-a2*oe(n.yaw),z:-a2*te(n.yaw),yaw:n.yaw}});function Gy(t,e,n,a,i){let r=i.x-t.x,o=i.z-t.z,s=ke(r,o);return s<=n&&(s<1e-6||r*oe(e)+o*te(e)>=s*te(a))}function n2(t,e,n,a){let i=e.x-t.x,r=e.z-t.z,o=i*i+r*r;if(o<1e-6)return ke(n.x-t.x,n.z-t.z)>=a;let s=se(((n.x-t.x)*i+(n.z-t.z)*r)/o);return ke(n.x-(t.x+s*i),n.z-(t.z+s*r))>=a}function Gc(t,e,n,a,i,r,o,s=.48){let c=t.rules.ring,l=ke(n.x,n.z)>.4?j(n,{x:0,z:0}):j(e,n),u=Ey*s,f=a??e,d=[l+1.24,l-1.24,l+1.02,l-1.02,i+1.48,i-1.48,l+.78,l-.78,l,i+st,i+2.28,i-2.28,i+2.56,i-2.56],p=null,h=-1/0;for(let m of d){let v=n.x+oe(m)*u,x=n.z+te(m)*u,g=c-ke(v,x);if(g<.08||!n2(n,{x:v,z:x},e,e.radius+n.radius+.2)||a&&a!==e&&!n2(n,{x:v,z:x},a,e.radius+n.radius+.18)||Gy(f,i,r,o,{x:v,z:x}))continue;let y=ke(v-f.x,x-f.z);if(y<1.55)continue;let w=y+Math.min(2.5,g)*.45;w>h&&(h=w,p={x:v,z:x,yaw:m,width:y,rim:g})}return p}function Oy(t,e){let n=j(e,t),a=ot(e.yaw,n);if(Math.abs(a)>.14)return a>0?-1:1;let i=t.mind.tactics.drift;return Math.abs(i)>.6?-Math.sign(i):t.mind.tactics.side||1}function r2(t,e,n){let a=e.mind,i=a.tactics,r=t.rules.ring,o=ke(n.x,n.z),s=r-o,c=ae(e,n),l=o>.5?j(n,{x:0,z:0}):j(n,e),u=j(n,e),f=o>2.5&&te(u-l)>.42&&c<=5.2,d=-1,p=1/0,h=-1,m=1/0,v=a.phase<2&&!a.spar;if(v){let b=ke(i.vx,i.vz)>.8?ga(i.vx,i.vz):j(e,n);for(let T=0;T<Ye;T++){let C=Ec[T],S=ke(n.x-C.x,n.z-C.z);if(a.panes[T].broken){S<m&&(m=S,h=T);continue}let _=te(j(n,C)-b),L=S-_*2.2-(a.panes[T].move?.8:0);S<=11.2&&L<p&&(p=L,d=T)}}let x=-1,g=-1/0,y=Oy(e,n);if(v&&d>=0){let b=j(n,e);for(let T=0;T<Ye;T++){if(T===d||a.panes[T].broken)continue;let C=Ec[T],S=ke(n.x-C.x,n.z-C.z);if(S<3.4||S>13.5)continue;let _=ot(b,j(n,C)),L=Math.sign(_)===y?2:0,A=oe(Math.abs(_)),R=L+A*1.4+te(_)-S*.12;R>g&&(g=R,x=T)}}let w=h>=0&&m<=4.35,M=(s<=3.35||w)&&f&&c<=4.7,k=o>2.2?l:j(e,n)+st,z=se(c*.55,1.85,3.15),P={x:n.x+oe(k)*z,z:n.z+te(k)*z,yaw:k+st};return Be(P,r-1.1),{playerRim:s,gap:c,centerBlocked:f,targetPane:d,fracturedPane:h,fracturedDist:m,decoyPane:x,blindSide:y,trapped:M,nearFracture:w,cutoff:P,obviousYaw:k}}function qy(t,e,n){let a=Xe(n),i=j(a,e),r=Math.max(1.2,ae(a,e)-1.55),o={x:a.x+oe(i)*r,y:0,z:a.z+te(i)*r};return Be(o,12.1),{pane:n,stage:"emerge",tell:"shimmer",origin:{x:a.x,y:0,z:a.z},target:o,x:a.x,y:0,z:a.z,yaw:i,clip:"parry_l",time:0,opacity:0,start:t.ticks,frame:0,duration:58,progress:0,aborted:!1,abortReason:null,abortTicks:0}}function mn(t,e="reset",n=!1){let a=t.mind.arena;a&&(a.active&&(a.lastReason=e,a.active=null),n?a.decoy=null:a.decoy&&ho(a,e),Zo(a))}function o2(t,e,n){let a=e.mind.arena,i=a?.decoy;if(a?.active&&(e.mind.duelist.active?.arena||e.mind.warning?.locked===!1)){let r=Oc(t,e,n,a.active);r&&(a.active.spoiled=r,ho(a,r))}if(i){if(Wc(e)||e.mind.phase>=2||e.mind.stage==="turn"||e.mind.split||e.mind.future||e.mind.perfect){a.decoy=null;return}if(!i.aborted&&e.mind.panes[i.pane]?.broken&&ho(a,"lostPane"),i.aborted){i.opacity*=(i.abortTicks-1)/i.abortTicks,i.abortTicks--,i.time+=t.tick,i.abortTicks<=0&&(a.decoy=null);return}if(i.frame++,i.progress=se(i.frame/i.duration),i.frame<=10)i.stage="emerge",i.tell="shimmer",i.clip="parry_l",i.time=Math.min(.22,i.frame*t.tick),i.opacity=.72*Se(i.frame/10);else if(i.frame<=46){let r=(46-i.frame)/36,o=1-r*r;i.stage="rush",i.tell="falseRush",i.x=Fe(i.origin.x,i.target.x,o),i.z=Fe(i.origin.z,i.target.z,o),i.clip=i.frame>32?"combo_attack_01_03":"run_combat_fast_loop",i.time=i.frame>32?(i.frame-32)*t.tick:(i.frame-10)*t.tick,i.opacity=.72}else i.stage="dissolve",i.tell="fracture",i.clip="combo_attack_01_03",i.time+=t.tick,i.opacity=.72*Math.max(0,1-(i.frame-46)/12);i.frame>=i.duration&&(a.decoy=null)}}function Yr(t,e,n,a=!1){let i=e.mind,r=i.arena,s=r.active?.targetPane??-1;a&&r.spoils++,mn(e,n,!1),r.cooldownUntil=Math.max(r.cooldownUntil,e.clock+Xr[t.rules.tier].cooldown*.75),Bc(t,e,"arenaAbort",{reason:n,pane:s}),a&&(i.openUntil=Math.max(i.openUntil,e.clock+.68),i.wait=Math.max(i.wait,e.clock+.74),i.tactics.intent="watch")}function Uy(t,e,n,a){let i=j(e,n),r=a>0?[1,2,7]:[7,6,1],o=null,s=-1/0;for(let c of r){let l=Sa(t,e,n,c);if(!l)continue;let u=ke(l.endX-n.x,l.endZ-n.z),f=t.rules.ring-ke(l.endX,l.endZ);if(f<1||u<1.45||u>3.7)continue;let d=(l.endX-e.x)*te(i)-(l.endZ-e.z)*oe(i),h=(Math.sign(d)===a?1:-.3)-Math.abs(u-2.35)*.7+Math.min(2,f)*.35;h>s&&(s=h,o=l)}return o}function s2(t,e,n,a){let i=e.mind,r=i.tactics,o=i.arena,s=Xr[t.rules.tier];if(!o||Wc(e)||o.active||i.combo?.active||i.mindgame?.active||i.adapt?.active||i.chain||i.routePane>=0||i.practiceExecution||i.bladePlan?.practice||i.rehearsal||e.stun>0||e.clock<i.openUntil||e.clock<i.wait||e.clock<o.cooldownUntil||a||r.bait||r.intent==="cutoff"||r.escapes.length>=2||r.pressure>1.35)return null;let c=i.mindgame?.bait;if($r(e,t.rules.tier)||c&&c.rushes>=2&&e.clock>=c.at||r.exchange<1||i.splits<i.phase&&e.clock>=i.deadline||ya(t,e,n))return null;let l=r2(t,e,n);if(r.observed<1&&l.playerRim>5)return null;let u=j(e,n),f=c2(s,l)&&l2(t,e,n,u),d=!i.spar&&i.memory.findLast(v=>vt(i,v));if(!f&&d&&d.serial!==r.lastMove||!f&&(l.playerRim>s.herdRim||l.gap<2.1||l.gap>7.4||l.targetPane<0&&l.fracturedPane<0&&i.phase<2))return null;let p=f||Gc(t,e,n,l.cutoff,u,3.68,.96,.5);if(!p)return null;let h=!f&&s.disguise&&l.decoyPane>=0&&l.gap>=2.2&&l.gap<=7.2,m=f?"trap":h?"disguise":"herd";if(o.active={kind:m,stage:f?"finisher":m,start:e.ticks,deadline:e.clock+2.2,targetPane:l.targetPane,fracturedPane:l.fracturedPane,decoyPane:h?l.decoyPane:-1,cutoff:l.cutoff,escape:p,blindSide:l.blindSide,originRim:l.playerRim,spoilFirst:-1,struck:!1,stepped:!1},Zo(o),f)return u2(t,e,f);if(h){let v=o.decoy=qy(e,n,l.decoyPane);Bc(t,e,"arenaDecoy",{pane:v.pane,x:v.x,z:v.z,yaw:v.yaw})}return Bc(t,e,"arenaHerd",{pane:l.targetPane,fracturedPane:l.fracturedPane,side:l.blindSide}),rt(r),{stage:"arena"}}function c2(t,e){return t.trapFinisher&&e.trapped&&(e.playerRim<=t.trapRim||e.nearFracture)}function l2(t,e,n,a){return Gc(t,e,n,e,a,hf.reach,hf.halfAngle,.58)}function u2(t,e,n){let a=e.mind.arena,i=a.active;return i.stage="finisher",i.escape=n,Zo(a),Bc(t,e,"arenaTrap",{pane:i.targetPane,fracturedPane:i.fracturedPane}),{move:hf,kind:"strike"}}function Oc(t,e,n,a){if(a.spoiled)return a.spoiled;let i=e.mind,r=Xr[t.rules.tier];if(a.targetPane>=0&&i.panes[a.targetPane]?.broken||a.decoyPane>=0&&i.panes[a.decoyPane]?.broken)return"lostPane";let o=ke(n.x,n.z),s=t.rules.ring-o,c=s>=a.originRim+1.1&&s>=3.6,u=t.rules.ring-ke(e.x,e.z)+1.25<s&&s>=3.8;if(c||u){if(a.spoilFirst<0&&(a.spoilFirst=e.ticks),e.ticks-a.spoilFirst>=r.obsDelay)return"cutback"}else a.spoilFirst=-1;return null}function f2(t,e,n,a){let i=e.mind,r=i.arena,o=r?.active,s=Xr[t.rules.tier];if(!o||Wc(e)||e.health<=e.floor)return mn(e,"aborted"),{stage:"hunt"};let c=Oc(t,e,n,o);if(c)return Yr(t,e,c,!0),{stage:"hunt"};if(o.struck||e.clock>=o.deadline)return Yr(t,e,o.struck?"interrupted":"expired",!1),{stage:"hunt"};let l=ae(e,n),u=j(e,n),f=j(n,{x:0,z:0}),d=o.fracturedPane>=0&&ae(n,Ec[o.fracturedPane])<=8.5,p=d?o.fracturedPane:o.targetPane,h=p<0?f:j(Ec[p],n),m=se(ot(f,h),-.8,.8)*(d?.82:.4),v=f+m-o.blindSide*.32,x=o.cutoff;x.x=n.x+oe(v)*2.45,x.z=n.z+te(v)*2.45,x.yaw=v+st,Be(x,t.rules.ring-1);let g=s.flankStep&&l<3.3?1.1:Wy,y=l>2.15?se((ae(e,x)-.28)*5,0,g):0;Vt(e,u,t.tick),Gr(t,e,j(e,x),y,0);let w=e.ticks-o.start,M=o.kind==="disguise"?24:16;if(!o.stepped&&w>=M&&s.flankStep&&ma(t,e)&&l>=2&&l<=5.2){let z=Uy(t,e,n,o.blindSide);if(z&&iv(t,e,z))return o.stepped=!0,o.stage="cutoff",Zo(r),{stage:"footwork"}}return w>=(o.kind==="disguise"?28:20)&&l<=4.1&&Math.abs(ot(e.yaw,u))<=.92?p2(t,e,n,a):null}function d2(t,e,n,a,i){let r=e.mind.arena,o=r.active;if(!o)return null;let s=Oc(t,e,n,o);return a||o.struck||s||e.clock>=o.deadline||Wc(e)?(Yr(t,e,s??(a?"stepBlocked":"interrupted"),!!s),null):p2(t,e,n,i)}function p2(t,e,n,a){let i=e.mind.arena,r=i.active,o=j(e,n),s=ae(e,n);if(s>4.3||Math.abs(ot(e.yaw,o))>.92)return Yr(t,e,"escaped"),{stage:"hunt"};let c=r2(t,e,n),l=c2(Xr[t.rules.tier],c)&&l2(t,e,n,o);if(l)return u2(t,e,l);let u=s>3.15?a.pursuit:a.quick,f=Gc(t,e,n,e,o,u.reach,.96,.5);return f?(r.stage="flank",r.escape=f,Zo(i),{move:{...u,responseLead:r.stepped?.32:.36,arena:"flank"},kind:"strike"}):(Yr(t,e,"noEscape",!0),{stage:"hunt"})}function h2(t,e,n,a,i){let r=e.mind.arena.active,o=r.struck?"interrupted":Oc(t,e,n,r);if(o)return Yr(t,e,o,o!=="interrupted"),!1;let s=Gc(t,e,n,e,a.yaw,a.reach,a.halfAngle,Math.max(.36,(i-2)*t.tick));return s&&(r.escape=s),!0}function m2(t,e,n){let a=e.mind,i=a.arena,r=i?.active;if(!r)return;let o=Xr[t.rules.tier],s=r.stage==="finisher";i.plansCompleted++,mn(e,s?n.landed?"trappedHit":"trappedAvoided":n.landed?"complete":"escaped",!1),i.cooldownUntil=Math.max(i.cooldownUntil,e.clock+o.cooldown),s&&!n.landed&&(a.openUntil=Math.max(a.openUntil,e.clock+.55),a.wait=Math.max(a.wait,e.clock+.72),a.tactics.intent="watch")}var v2=42,g2=600,mf=360,tr=["parry","evadeLeft","evadeRight","evadeBack","evadeAir","counterAttack"],x2=18,$y=5.5,Hy=9,y2=480,Vy=8,yf=(t,e,n)=>-t*te(n)+e*oe(n),k2=(t,e,n)=>t*oe(n)+e*te(n);function vf(t,e,n,a,i){let r=i.x-t.x,o=i.z-t.z,s=ke(r,o);return s<=n&&(s<1e-6||k2(r,o,e)>=s*te(a))}function ar(t,e){let n=t.mind;return e.rules.tier!=="nightmare"||!!n.spar||!!n.final||!!n.rehearsal||!!n.decision||!!n.verdict||!n.focus&&t.health<=t.maxHealth*.1}function ji(t){t.stage=t.active?.stage??null}function M2(){return{stage:null,cooldownUntil:0,lastReason:null,adaptations:0,hits:0,failures:0,budget:0,pending:[],pendingHits:[],solutions:{},recent:[],pooledAbandoned:{},lastDecision:null,active:null}}var b2=(t,e,n,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:n,...a});function Jo(t){return t?t.frames?`copy:${t.weapon}:${t.id}${t.air?":air":""}`:t.id==="trapFinish"?"trapFinish":t.id==="counter"?"counter":t.clip==="combo_attack_01_04"?"sweep":t.clip==="combo_attack_01_03"||t.lunge?"pursuit":t.clip==="combo_attack_01_02"?"quick":t.clip==="combo_attack_01_01"?"opening":t.id??null:null}function wf(t,e){return t.solutions[e]??={seen:0,counts:{parry:0,evadeLeft:0,evadeRight:0,evadeBack:0,evadeAir:0,counterAttack:0},punishes:0,streakReply:null,streak:0,baseContactTicks:46,abandoned:{},lastTick:0,decayTick:0}}function Wa(t,e="reset"){let n=t.mind.adapt;n&&(n.active&&(n.lastReason=e,n.active=null),ji(n))}function Ny(t,e,n,a){if(n.landed)return"hit";if(n.outcome==="parried")return"parry";let i=n.adaptOrigin;if(!i)return null;let r=e.x-i.x,o=e.z-i.z,s=ke(r,o),c=n.outcome==="evaded"||e.y>.45||s>=.78;if(!i.inThreat||!c)return null;if(e.y>.45)return"evadeAir";let l=yf(r,o,i.yaw),u=k2(r,o,i.yaw),f=a?.reach??n.move?.reach??3.4;return Math.abs(l)>=.75?l>0?"evadeRight":"evadeLeft":u>=.75||ae(t,e)>f+.2?"evadeBack":Math.abs(l)>=.42?l>0?"evadeRight":"evadeLeft":null}function qc(t,e,n,a,i){let r=e.mind,o=r.adapt;if(!o||!a||a.adaptRecorded||ar(e,t)||a.move?.adapt||r.fragment)return;let s=Jo(a.move);if(!s||s==="counter")return;let c=Ny(e,n,a,i);if(!c)return;a.adaptRecorded=!0;let l=a.delay+(i?.frame??16);o.pending.push({readyTick:e.ticks+ca.nightmare,attackKey:s,reply:c,landed:!!a.landed,contactTicks:l,resolvedClock:e.clock,punishWatchEnd:e.ticks+75+ca.nightmare,punishLogged:!1,applied:!1})}function z2(t,e){let n=e.mind.adapt;!n||ar(e,t)||n.pendingHits.push({readyTick:e.ticks+ca.nightmare,hitClock:e.clock})}function Yy(t,e){let n=e.ticks;if(t.pooledAbandoned)for(let a of Object.keys(t.pooledAbandoned))e.clock>=t.pooledAbandoned[a].until&&delete t.pooledAbandoned[a];t.recent?.length&&(t.recent=t.recent.filter(a=>n-a.tick<=y2));for(let a of Object.values(t.solutions)){for(let s of Object.keys(a.abandoned))e.clock>=a.abandoned[s].until&&delete a.abandoned[s];if(!a.lastTick||n-a.lastTick<g2)continue;let i=Math.max(a.lastTick+g2-mf,a.decayTick??0),r=Math.floor((n-i)/mf);if(r<=0)continue;a.decayTick=i+r*mf;let o=0;for(let s of tr)a.counts[s]>0&&(a.counts[s]=Math.max(0,a.counts[s]-r)),o+=a.counts[s]??0;a.punishes>0&&(a.punishes=Math.max(0,a.punishes-r)),a.seen=Math.min(a.seen,o),(o===0||a.streakReply&&!(a.counts[a.streakReply]>0))&&(a.streak=0,a.streakReply=null)}}function S2(t,e){let n=e.mind.adapt;if(!n)return;if(ar(e,t)){n.active&&Wa(e,"silent"),n.pending.length=n.pendingHits.length=0,n.recent&&(n.recent.length=0);return}if(Yy(n,e),!n.pending.length&&!n.pendingHits.length)return;let a=[],i=[];for(let o of n.pendingHits)e.ticks>=o.readyTick?a.push(o.hitClock):i.push(o);n.pendingHits=i;let r=[];for(let o of n.pending)if(e.ticks>=o.readyTick&&!o.applied){o.applied=!0;let s=wf(n,o.attackKey);s.lastTick=e.ticks,s.decayTick=0,s.baseContactTicks=o.contactTicks,o.landed?(s.streak=0,s.streakReply=null):(s.seen++,s.counts[o.reply]=(s.counts[o.reply]??0)+1,s.streakReply===o.reply?s.streak++:(s.streakReply=o.reply,s.streak=1));let c=n.recent??=[];c.push({tick:e.ticks,resolvedClock:o.resolvedClock,attackKey:o.attackKey,reply:o.landed?"hit":o.reply,contactTicks:o.contactTicks,punished:!1}),c.length>Vy&&c.shift()}for(let o of a){let s=n.pending.findLast(u=>u.applied&&o>u.resolvedClock);if(!s||s.landed||s.punishLogged||o>s.resolvedClock+1.25)continue;let c=wf(n,s.attackKey);c.punishes++,c.counts.counterAttack++,s.punishLogged=!0;let l=n.recent?.findLast(u=>u.attackKey===s.attackKey&&u.resolvedClock===s.resolvedClock);l&&(l.punished=!0)}for(let o of n.pending)(!o.applied||e.ticks<=o.punishWatchEnd)&&r.push(o);n.pending=r}function Kr(t,e,n){let a=t.abandoned[e];return!!a&&n<a.until}function Xy(t,e,n){let a=t.pooledAbandoned?.[e];return!!a&&n<a.until}function Ky(t,e){let n=t.mind.tactics,a={},i=0;for(let o of tr){let s=.12,c=e.counts[o]??0;c>0&&(s+=c*2.2),e.streakReply===o&&e.streak>=2&&(s+=1.65),o==="parry"&&(s+=Math.min(.7,n.guards*.3)),(o==="evadeLeft"||o==="evadeRight")&&(s+=Math.min(.5,n.rolls*.22)),o==="evadeBack"&&n.flight>.8&&(s+=.45),o==="counterAttack"&&(s+=Math.min(1.5,e.punishes*.75)),Kr(e,o,t.clock)&&(s*=.12),a[o]=s,i+=s}let r={};for(let o of tr)r[o]=a[o]/i;return r}function Zy(t,e,n){let a=null,i=-1/0;for(let r of t.memory){if(!vt(t,r)||e.startsWith(`copy:${r.weapon}:`))continue;let o=r.hits?.[0];if(!o)continue;let s=o.reach>6;if(s?n>Math.min(9.5,o.reach*.9):n>o.reach+1.4)continue;let c=(s?2.2:1)+(o.heavy?1.2:.5)+(r.air?1.4:0)+(r.outcome==="hit"?.6:0);c>i&&(i=c,a=r)}return a}function Jy(t,e,n,a){let i=j(e,n),r=a>0?[7,6,0]:[1,2,0],o=null,s=-1/0;for(let c of r){let l=Sa(t,e,n,c);if(!l)continue;let u=t.rules.ring-ke(l.endX,l.endZ),f=ke(l.endX-n.x,l.endZ-n.z);if(u<.95||f<1.25||f>4.4)continue;let d=yf(l.endX-e.x,l.endZ-e.z,i),h=(Math.sign(d)===a?1.4:-.4)-Math.abs(f-2.35)*.65+Math.min(2.5,u)*.35;h>s&&(s=h,o=l)}return o}function gf(t,e,n,a,i,r,o){let s=Math.max(0,i-15*r),c=se(n-a,0,3.9*s),l={x:t.x+oe(e)*c,z:t.z+te(e)*c};return Be(l,o-.4),l}function Qy(t,e,n,a,i){let r=e.mind,o=t.tick,s=ae(e,n),c=j(e,n),l=t.rules.ring,u=ma(t,e),f=[];if(s<=4.1){let p=Math.round(.36/o),h=Math.round(i.sweep.at/o),m=gf(e,c,s,2.07,.36,o,l);f.push({id:"feintDelay",steps:["feint","wait","strike"],costCharges:0,waitTicks:28,contactTick:28+p+h,exposedUntil:28,reach:i.sweep.reach,halfAngle:.96,power:52,recoverySec:.78,commitYaw:c,endX:m.x,endZ:m.z,pane:-1})}if(u&&s<=4.8){let p=Math.round(.28/o),h=Math.round(i.pursuit.at/o);for(let m of[1,-1]){let v=Jy(t,e,n,m);if(!v)continue;let x={x:n.x-te(c)*m*3.15,z:n.z+oe(c)*m*3.15};Be(x,l-.4);let g=Math.abs(yf(v.endX-e.x,v.endZ-e.z,c));f.push({id:m>0?"stepRightCatch":"stepLeftCatch",steps:["step","strike"],side:m,step:v,costCharges:1,waitTicks:0,contactTick:v.frames+p+h,exposedUntil:6,slipClear:g,reach:i.pursuit.reach,halfAngle:.82,power:46,recoverySec:.78,commitYaw:j({x:v.endX,z:v.endZ},x),endX:v.endX,endZ:v.endZ,pane:-1})}}if(u&&s<=3.7){let p=Math.round(.28/o),h=Math.round(i.quick.at/o);f.push({id:"wardCounter",steps:["ward","strike"],costCharges:1,waitTicks:0,wardStart:3,wardEnd:18,contactTick:22+p+h,exposedUntil:3,reach:i.quick.reach,halfAngle:.96,power:43,recoverySec:.78,commitYaw:c,endX:e.x,endZ:e.z,pane:-1})}if(s<=5.4){let p=se(s-1.62,0,2.4),h={x:e.x+oe(c)*p,z:e.z+te(c)*p};Be(h,l-.4);let m=Math.round(.3/o),v=Math.round(je.at/o);f.push({id:"lungeBackCatch",steps:["wait","strike"],costCharges:0,waitTicks:10,contactTick:10+m+v,exposedUntil:14,reach:je.reach,halfAngle:.96,power:46,recoverySec:.76,commitYaw:c,endX:h.x,endZ:h.z,pane:-1})}let d=Zy(r,a,s);if(d){let p=d.hits[0],h=Math.round(.84/o),m=p.reach>6?{x:e.x,z:e.z}:gf(e,c,s,1.86,.84,o,l);f.push({id:"switchBreak",steps:["switch","strike"],copy:d,costCharges:0,waitTicks:6,contactTick:6+h+p.frame,exposedUntil:16,reach:p.reach,halfAngle:p.reach>6?ga(1.45,p.reach):.96,ranged:p.reach>6,airborne:!!(d.airborne||d.air),power:p.heavy?54:43,recoverySec:.82,commitYaw:c,endX:m.x,endZ:m.z,pane:d.pane??-1})}if(s<=3.85){let p=Math.round(.38/o),h=Math.round(i.sweep.at/o),m=gf(e,c,s,2.07,.38,o,l);f.push({id:"delayedSweep",steps:["wait","strike"],costCharges:0,waitTicks:14,contactTick:14+p+h,exposedUntil:18,reach:i.sweep.reach,halfAngle:1.65,power:54,recoverySec:.84,commitYaw:c,endX:m.x,endZ:m.z,pane:-1})}return f}function xf(t,e,n){let a=t.baseContactTicks,i={x:t.px,z:t.pz,y:0,parrying:!1,evading:!1};if(e==="parry"){let r=Math.max(8,a-5);i.parrying=n>=r&&n<=r+Hy}else if(e==="evadeRight"||e==="evadeLeft"){let r=e==="evadeRight"?1:-1,o=Math.max(6,Math.min(a,n)-9),s=se((n-o)/19);i.x+=-te(t.toPlayer)*r*3.6*s,i.z+=oe(t.toPlayer)*r*3.6*s,Be(i,t.ring),i.evading=n>=o&&n<=o+13}else if(e==="evadeBack"){let r=Math.max(4,a-20),o=Math.min(2.65,Math.max(0,n-r)*4.45/60);i.x+=oe(t.toPlayer)*o,i.z+=te(t.toPlayer)*o,Be(i,t.ring)}else if(e==="evadeAir"){let r=Math.max(4,a-16),o=(n-r)/34;o>0&&o<1&&(i.y=7.8*o*(1-o))}else if(e==="counterAttack"){let r=Math.min(Math.max(0,t.gap-2.1),.65);i.x-=oe(t.toPlayer)*r,i.z-=te(t.toPlayer)*r,Be(i,t.ring)}return i}function jy(t,e,n){let a=!1,i=!1,r=!1,o=0;if(n==="counterAttack"){let x=t.gap<=t.playerRange+.75;if(e.wardEnd!=null){if(x&&16>=e.wardStart&&16<=e.wardEnd){let y=xf(t,n,e.contactTick);a=vf({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,y)}}else if(e.slipClear!=null)if(!(e.slipClear>=1.02)&&x)r=!0,o=46;else{let y=xf(t,n,e.contactTick);a=vf({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,y)}else x&&e.exposedUntil>=16&&(r=!0,o=48)}else if(e.wardEnd==null){let v=xf(t,n,e.contactTick),x=vf({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,v),g=!e.airborne&&v.y>1.48;x&&!g&&(v.parrying?i=!0:v.evading||(a=!0))}let s=a?e.power*.68:0,c=-o*.95,l=t.ring-ke(e.endX,e.endZ),u=ke(e.endX-t.px,e.endZ-t.pz),f=Math.min(3,l)*1.4-Math.abs(u-2.35)*1.35+(l<1.3?-6:0),d=-(e.costCharges?t.charges<=1?11.5:4.8:0)-(e.pane>=0?1.8:0),p=a?-e.recoverySec*2.5:-e.recoverySec*15.5,h=1+Math.min(1,t.punishes*.28),m=r?-22*h:i?-25*h:a?0:-10.5*h;return{total:s+c+f+d+p+m,damage:s,safety:c,position:f,cost:d,recovery:p,counterRisk:m}}function P2(t,e,n,a,i,r){let o=e.mind,s=o.adapt;if(!i||i.seen<2)return null;let c=null,l=0;for(let y of tr){if(Kr(i,y,e.clock))continue;let w=i.counts[y]??0;w>l&&(l=w,c=y)}if(!c||l<2)return null;let u=Ky(e,i),f=Qy(t,e,n,a,r);if(!f.length)return null;let d={ring:t.rules.ring,gap:ae(e,n),toPlayer:j(e,n),px:n.x,pz:n.z,charges:o.duelist.charges,punishes:i.punishes,baseContactTicks:i.baseContactTicks||46,playerRange:o.tactics.range||2.8},p=0,h=[];for(let y of f){let w={total:0,damage:0,safety:0,position:0,cost:0,recovery:0,counterRisk:0};for(let M of tr){if(p>=v2)break;p++;let k=jy(d,y,M),z=u[M];w.total+=z*k.total,w.damage+=z*k.damage,w.safety+=z*k.safety,w.position+=z*k.position,w.cost+=z*k.cost,w.recovery+=z*k.recovery,w.counterRisk+=z*k.counterRisk}h.push({candidate:y,score:w})}h.sort((y,w)=>w.score.total-y.score.total),s.budget=p;let m=h[0],v=h[1]??null,x=y=>Math.round(y*100)/100,g={tick:e.ticks,attackKey:a,targetReply:c,evidenceCount:l,confidence:Math.round(u[c]*1e3)/1e3,budgetUsed:p,budgetCap:v2,chosenPlan:m.candidate.id,chosenScore:x(m.score.total),runnerUpPlan:v?.candidate.id??null,runnerUpScore:v?x(v.score.total):null,factors:{damage:x(m.score.damage),safety:x(m.score.safety),position:x(m.score.position),cost:x(m.score.cost),recovery:x(m.score.recovery),counterRisk:x(m.score.counterRisk)},candidates:h.map(y=>({id:y.candidate.id,total:x(y.score.total)}))};return s.lastDecision=g,m.score.total<$y?null:{candidate:m.candidate,decision:g,topReply:c}}function w2(t,e,n,a,i){return P2(t,e,n,a,e.mind.adapt.solutions[a],i)}function kf(t,e,n,a,i){let r=e.mind,o=r.tactics,s=r.adapt;if(!s||ar(e,t)||s.active||r.combo?.active||r.mindgame?.active||r.arena?.active||r.chain||r.routePane>=0||r.practiceExecution||r.bladePlan?.practice||e.stun>0||e.clock<r.openUntil||e.clock<r.wait||e.clock<s.cooldownUntil||o.bait||r.splits<r.phase&&e.clock>=r.deadline||ya(t,e,n))return null;let c=r.mindgame;if(c?.respectPending||$r(e,t.rules.tier)||c?.bait&&c.bait.rushes>=2&&e.clock>=c.bait.at)return null;let l=Jo(a),u=l&&l!=="counter"?l:null,f=u?w2(t,e,n,u,i):null;if(!f){let m=null,v=0;for(let[x,g]of Object.entries(s.solutions)){if(x===u||x==="counter"||g.seen<2||e.ticks-g.lastTick>1200)continue;let y=0;for(let w of tr)!Kr(g,w,e.clock)&&(g.counts[w]??0)>y&&(y=g.counts[w]);y>=2&&y>v&&(v=y,m=x)}m&&(f=w2(t,e,n,m,i),f&&(u=m))}let d=!1;if(!f&&u&&ha(e,n)){let m=(s.recent??[]).filter(y=>e.ticks-y.tick<=y2),v=m.at(-1),x=v&&(v.reply==="evadeLeft"||v.reply==="evadeRight")?v.reply:null,g=s.solutions[u];if(x&&!Xy(s,x,e.clock)&&!(g&&Kr(g,x,e.clock))){let y=x==="evadeLeft"?"evadeRight":"evadeLeft",w=0,M=0,k=0,z=new Set;for(let P=m.length-1;P>=0;P--){let b=m[P];if(b.reply!==x)break;let T=s.solutions[b.attackKey];if(T&&Kr(T,x,e.clock))break;w++,z.add(b.attackKey),b.contactTicks&&(M+=b.contactTicks,k++)}if(w>=2&&z.size>=2){let P={parry:0,evadeLeft:0,evadeRight:0,evadeBack:0,evadeAir:0,counterAttack:0},b=0,T=0;for(let L of m){if(L.reply==="hit")continue;let A=s.solutions[L.attackKey];A&&Kr(A,L.reply,e.clock)||(L.reply in P&&(P[L.reply]++,b++),L.punished&&T++)}let C=P[x],S=P[y],_=0;for(let L of tr)L!==x&&P[L]>_&&(_=P[L]);if(C>=2&&C>_&&C>=S*2){let L={seen:b,counts:P,punishes:T,streakReply:x,streak:w,baseContactTicks:k?Math.round(M/k):g?.baseContactTicks??46,abandoned:g?.abandoned??{},lastTick:e.ticks,decayTick:0};f=P2(t,e,n,u,L,i),f&&(d=!0)}}}}if(!f)return null;let{candidate:p,topReply:h}=f;return s.adaptations++,s.active={attackKey:u,predictedReply:h,planId:p.id,steps:p.steps,stage:p.steps[0],start:e.ticks,deadline:e.clock+2.2,waitTicks:p.waitTicks,commitYaw:p.commitYaw,pane:p.pane,copySerial:p.copy?.serial??-1,lostPane:!1,struck:!1,side:p.side??0,...d?{pooled:!0}:{}},ji(s),b2(t,e,"adapt",{attackKey:u,reply:h,plan:p.id}),p.id==="stepRightCatch"||p.id==="stepLeftCatch"?rv(t,e,p.step,p.id,j(e,n))?(s.active.stage="step",ji(s),{stage:"footwork"}):(Wa(e,"stepUnavailable"),null):p.id==="wardCounter"?ov(t,e,o.side||1,p.id)?(s.active.stage="ward",ji(s),{stage:"ward"}):(Wa(e,"wardUnavailable"),null):(rt(o),{stage:"adapt"})}function er(t,e,n,a,i=!0){let r=e.mind,o=r.adapt,s=wf(o,n.attackKey),c=s.abandoned[n.predictedReply];if(s.abandoned[n.predictedReply]={until:e.clock+x2,fails:(c?.fails??0)+1},s.counts[n.predictedReply]=0,n.predictedReply==="counterAttack"&&(s.punishes=0),s.streakReply===n.predictedReply&&(s.streak=0,s.streakReply=null),n.pooled||n.predictedReply==="evadeLeft"||n.predictedReply==="evadeRight"){let l=o.pooledAbandoned??={},u=l[n.predictedReply];l[n.predictedReply]={until:e.clock+x2,fails:(u?.fails??0)+1},o.recent&&(o.recent.length=0)}o.failures++,o.cooldownUntil=Math.max(o.cooldownUntil,e.clock+4.2),Wa(e,a),b2(t,e,"adaptFailed",{attackKey:n.attackKey,reply:n.predictedReply,plan:n.planId,reason:a}),i&&(r.openUntil=Math.max(r.openUntil,e.clock+.78),r.wait=Math.max(r.wait,e.clock+.84),r.tactics.intent="watch",r.chain=null)}function ek(t,e,n){if(e.planId==="feintDelay")return{...n.sweep,power:52,halfAngle:.96,responseLead:.36,adapt:e.planId};if(e.planId==="lungeBackCatch")return{...je,power:46,responseLead:.3,adapt:e.planId};if(e.planId==="delayedSweep")return{...n.sweep,id:"sweep",halfAngle:1.65,power:54,responseLead:.38,adapt:e.planId};if(e.planId==="switchBreak"){let a=t.memory.find(i=>i.serial===e.copySerial&&vt(t,i));return a?{...a,adapt:e.planId}:null}return{...n.pursuit,power:46,responseLead:.28,adapt:e.planId}}function T2(t,e,n,a){let i=e.mind,r=i.adapt,o=r?.active;if(!o||ar(e,t)||e.health<=e.floor)return Wa(e,"aborted"),{stage:"hunt"};if(o.lostPane||o.pane>=0&&i.panes[o.pane]?.broken)return er(t,e,o,"lostPane",!0),{stage:"hunt"};if(o.struck||e.clock>=o.deadline)return er(t,e,o,o.struck?"interrupted":"expired",!o.struck),{stage:"hunt"};Vt(e,o.commitYaw,t.tick);let s=e.ticks-o.start;if(o.planId==="feintDelay"?s<8?ee(e,"combo_attack_01_02",Math.min(.14,s*t.tick)):ee(e,"parry_l",Math.min(.23,(s-8)*t.tick)):ee(e,"parry_l",Math.min(.24,s*t.tick)),s<o.waitTicks)return null;let c=ek(i,o,a);if(!c)return er(t,e,o,"lostPane",!0),{stage:"hunt"};let l=j(e,n);return o.commitYaw=l,o.stage="strike",ji(r),{move:c,kind:c.frames?"copy":"strike",leadAim:l}}function A2(t,e,n,a,i){let r=e.mind,o=r.adapt,s=o?.active;if(!s||ar(e,t))return Wa(e,"inactive"),null;if(a.ward){if(a.met){let c=j(e,n);return s.commitYaw=c,s.stage="strike",ji(o),a.counter?{move:{...i.riposte,...a.counter,responseLead:.28,adapt:s.planId},kind:"counter",leadAim:c}:{move:{...i.quick,responseLead:.28,adapt:s.planId},kind:"strike",leadAim:c}}return er(t,e,s,"predictionFailed",!0),null}return a.blocked||s.struck?(er(t,e,s,a.blocked?"stepBlocked":"interrupted",!0),null):(s.stage="strike",ji(o),{move:{...i.pursuit,power:46,halfAngle:.82,responseLead:.28,adapt:s.planId},kind:"strike",leadAim:s.commitYaw})}function C2(t,e){let n=e.mind.adapt,a=n?.active;a&&er(t,e,a,"predictionFailed",!1)}function _2(t,e,n,a,i){let r=e.mind,o=r.adapt,s=o?.active;if(!s||s.adjusted||ar(e,t)||e.stun>0||t.result||e.health<=e.floor||r.chain||r.fragment||r.blades||r.splits<r.phase&&e.clock>=r.deadline||a.move?.adapt!==s.planId||e.y>.08||n.y>.45||a.move.air||a.move.airborne||(a.hits[0]?.reach??0)>6||a.hits.some(p=>p.bolt)||s.predictedReply!=="evadeLeft"&&s.predictedReply!=="evadeRight"||a.outcome==="parried"||a.landed||a.next<a.hits.length)return null;let c=a.hits.at(-1).frame+4;if(i!==c||i>=a.frames-1)return null;let l=!!a.escape&&e.clock-r.tactics.lastRoll<=.85;if(a.outcome!=="evaded"&&!l||!ha(e,n))return null;let u=ae(e,n),f=u<=3.25?{...Lt,responseLead:.28,adapt:s.planId}:u<=je.reach?{...je,responseLead:.28,adapt:s.planId}:null;if(!f)return null;s.adjusted=!0;let d=j(e,n);return s.commitYaw=d,{kind:"cast",move:f,warnKind:"strike",leadAim:d}}function Mf(t,e,n){let a=e.mind.adapt,i=a?.active;i&&(n.landed?(a.hits++,a.cooldownUntil=Math.max(a.cooldownUntil,e.clock+3.2),a.recent&&(a.recent.length=0),Wa(e,"counterHit")):er(t,e,i,"predictionFailed",!0))}var tk=.2,F2=22,ak=1.812,Uc=[[0,.528],[0,.796],[0,1.073],[0,1.337],[0,1.565],[0,1.734],[.338,1.86],[.714,1.975],[1.075,2.079],[1.42,2.173],[1.75,2.26],[2.065,2.34]],L2=[0,.46,.916,1.368,1.814,2.254,2.689,3.117,3.538,3.951,4.357,4.755,5.143,5.523,5.893],Vc=3.951,D2=5.523,nk=1.15,ik=24,Zr=15,$c=.22,nr={easy:{obsDelay:10,kiteObs:22,cooldown:7.5,allowSlam:!0,leadSec:.24,strafeLeadSec:.46,slamMissRecovery:.78,landRecovery:.48},hard:{obsDelay:8,kiteObs:18,cooldown:6,allowSlam:!0,leadSec:.32,strafeLeadSec:.5,slamMissRecovery:.68,landRecovery:.4},nightmare:{obsDelay:6,kiteObs:15,cooldown:5,allowSlam:!0,leadSec:.38,strafeLeadSec:.54,slamMissRecovery:.62,landRecovery:.34}},bf=t=>nr[t]?.cooldown??6,rk={id:"airIntercept",clip:"dash_air_attack",at:.3,length:.62,reach:5.6,halfAngle:.52,responseLead:.2,airborne:!0,airPursuit:"dash",maxDrive:Vc,knockback:2.2,launch:.78,power:38},I2={id:"airIntercept",clip:"dash_air_attack",at:13/30,length:.76,reach:7.2,halfAngle:.48,responseLead:.2,airborne:!0,airPursuit:"dash",maxDrive:D2,knockback:2.2,launch:.78,power:38},ok={id:"airSlam",clip:"attack_air_to_floor_02_loop",at:.28,length:.72,reach:3.85,halfAngle:1.05,responseLead:.42,airborne:!0,slam:!0,heavy:!0,airPursuit:"slam",knockback:4.8,power:46,height:2.25};function Qo(t,e,n){let a=se(e*30,0,t.length-1),i=Math.min(Math.floor(a),t.length-2),r=n==null?t[i]:t[i][n],o=n==null?t[i+1]:t[i+1][n];return Fe(r,o,a-i)}function R2(t,e,n,a){t.emit("morrow",e,e.x,e.y,e.z,{cue:n,move:a})}function jo(t){t.stage=t.active?.stage??null}function B2(t){let e=t.mind;return!!e.spar||!!e.aerial||!!e.final||!!e.decision||!!e.verdict||!!e.rehearsal||!!e.blades||!!e.execution||!!e.split||!!e.future||!!e.perfect||!!e.transit||!!e.fragment||!!e.practiceExecution||!!e.bladePlan?.practice}function E2(){return{stage:null,cooldownUntil:0,lastReason:null,count:0,airTicks:0,airPeakY:0,airVy:0,prevPlayerY:0,lastAirTick:-999,recentJumps:[],kiteTicks:0,rangedSpam:[],lastRangedStart:-1,strafeDir:0,strafeTicks:0,ultDrop:!1,active:null}}function la(t,e="reset",n=null){let a=t.mind,i=a.airPursuit;if(!i)return;i.ultDrop=!1;let r=!!i.active||!!a.cast?.move?.airPursuit;if(i.active&&(i.lastReason=e,i.active=null),jo(i),a.cast?.move?.airPursuit&&(a.cast=null,a.warning=null,a.stage==="cast"&&(a.stage="hunt")),r&&a.stage==="airPursuit"&&(a.stage="hunt"),!!r){if(n?.cooldown>0&&(i.cooldownUntil=Math.max(i.cooldownUntil,t.clock+n.cooldown)),n?.groundImmediate&&t.y>0)t.y=0;else if(n?.scheduleLanding&&t.y>.01&&!a.landing){let o=se(Math.sqrt(t.y/14),.13,.4);a.landing={y:t.y,length:o,since:t.clock},a.wait=Math.max(a.wait,t.clock+o+.14)}}}function W2(t,e,n){let a=e.mind,i=a.airPursuit,r=a.tactics;if(!i||a.spar||a.aerial||!n.alive||n.held||n.ultimate){i&&(i.airTicks=0,i.airPeakY=0,i.airVy=0,i.prevPlayerY=n.y??0,i.kiteTicks=0,i.strafeDir=0,i.strafeTicks=0);return}let o=nr[t.rules.tier],s=e.ticks-540;for(;i.recentJumps.length&&i.recentJumps[0]<s;)i.recentJumps.shift();for(;i.rangedSpam.length&&i.rangedSpam[0]<s;)i.rangedSpam.shift();let c=(n.y-(i.prevPlayerY??n.y))/t.tick;i.airVy=Fe(i.airVy??0,se(c,-14,14),.55),i.prevPlayerY=n.y,n.y>=.32?(i.airTicks++,i.airPeakY=Math.max(i.airPeakY,n.y),i.lastAirTick=e.ticks):n.y<.18&&(i.airTicks>=6&&(i.recentJumps.push(e.ticks),i.recentJumps.length>6&&i.recentJumps.shift()),i.airTicks=0,i.airPeakY=0);let l=ae(e,n),u=a.stage==="hunt"||a.stage==="ward"||a.stage==="footwork"||a.stage==="cast"||a.stage==="transit";if(u&&!i.active){let v=n.action,x=n.ranged&&!!v&&!["roll","dash","guard","hurt","jump"].includes(v.id),g=a.stage==="ward"?a.duelist.active:null;if(g?.ranged&&g.contacts>0&&l>=4){let y=a.shotMarker?.defended?a.flying?.start??n.projectile?.start??a.duelist.last:a.marker?.defended?v?.start??a.recording?.start??a.duelist.last:a.duelist.last;y>i.lastRangedStart&&(i.lastRangedStart=y,i.rangedSpam.push(e.ticks),i.rangedSpam.length>6&&i.rangedSpam.shift())}x&&l>=4.2&&n.clock-v.start>=o.obsDelay*t.tick&&v.start>i.lastRangedStart&&(i.lastRangedStart=v.start,i.rangedSpam.push(e.ticks),i.rangedSpam.length>6&&i.rangedSpam.shift())}let f=n.ranged&&l>=4.4&&l<=10.2&&(r.flight>=-.5||Math.abs(r.drift)>=1.5),d=a.stage==="hunt"&&a.routePane<0&&r.exchange>=1&&l>=4.2&&l<=9&&r.flight>=.85;u&&!i.active&&(d||(r.exchange>=1||i.rangedSpam.length>=1)&&f)?i.kiteTicks=Math.min(120,i.kiteTicks+1):l<3.5||r.flight<-1.2&&(!n.ranged||Math.abs(r.drift)<1.5)?i.kiteTicks=Math.max(0,i.kiteTicks-2.5):u?i.kiteTicks=Math.max(0,i.kiteTicks-.5):i.kiteTicks=Math.max(0,i.kiteTicks-.25);let m=Math.abs(r.drift)>=1.05?Math.sign(r.drift):0;m&&m===i.strafeDir?i.strafeTicks=Math.min(60,i.strafeTicks+1):m?(i.strafeDir=m,i.strafeTicks=1):(i.strafeTicks=Math.max(0,i.strafeTicks-2),i.strafeTicks===0&&(i.strafeDir=0))}function sk(t,e){let n=e.mind.duelist,a=qr(t,e);return n.charges<=0||e.ticks<n.ready?!1:(n.charges===a.stock&&(n.next=e.ticks+a.refill),n.charges--,n.ready=e.ticks+a.rest,n.spentAt=e.ticks,n.close=!1,rt(e.mind.tactics),!0)}function Hc(t,e,n,a,i){if(i<=0)return 0;let r=oe(a),o=te(a),s=n.x-e.x,c=n.z-e.z,l=s*r+c*o,u=Math.abs(s*o-c*r),f=e.radius+n.radius+.04,d=i;if(l>0&&u<f){let m=Math.max(0,l-Math.sqrt(Math.max(0,f*f-u*u)));d=Math.min(d,m)}if(d<=0)return 0;let p=e.x,h=e.z;return na(t,e,a,d),ke(e.x-p,e.z-h)}function ck(t,e,n,a,i=.45){let r=e.mind,o=r.tactics,s=r.airPursuit,c=nr[a],l=j(e,n),u=s.strafeDir!==0&&s.strafeTicks>=c.obsDelay,f=u?Math.min(i*.92,c.strafeLeadSec):c.leadSec,d=n.x+o.vx*f,p=n.z+o.vz*f;if(u){let v=se(o.drift,-3.6,3.6)*Math.max(0,f-c.leadSec)*.35;d+=te(l)*v,p-=oe(l)*v}let h={x:d,z:p};Be(h,t.rules.ring-.45);let m=j(e,h);return l+se(ot(l,m),-.52,.52)}function G2(t,e){let n=t.y-e.y,a=e.y-t.y;return n<=1.15&&a<=1.45}function O2(t,e,n,a){let i=e.mind,r=i.airPursuit,o=i.tactics;if(!r||r.active||B2(e)||i.chain||i.combo?.active||i.mindgame?.active||i.arena?.active||i.adapt?.active||i.mindgame?.respectPending||i.routePane>=0||o.bait||o.intent==="cutoff"||e.clock<i.wait||e.clock<i.openUntil||e.clock<r.cooldownUntil||e.stun>0||i.landing||!e.present||!e.alive||e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline||!n.alive||n.held||n.ultimate)return null;let s=ae(e,n),c=nr[t.rules.tier],l=n.ranged&&s>=4.4&&s<=8.6&&r.kiteTicks>=c.kiteObs&&r.rangedSpam.length>=2;if(a&&a.start!==i.duelist.last&&s<=a.range+.38&&(!a.ranged||a.area||!l&&a.eta<=(s>=5?8:22))&&a.eta<=22&&(a.ranged||a.eta>0)&&te(j(e,a)-e.yaw)>.2||!i.focus&&ya(t,e,n))return null;let f=j(e,n),d=kt(e.x,e.z,f,t.rules.ring);if(d<2.2)return null;let p=Math.min(ak,Math.max(0,d-1.4)),h=Math.max(0,d-p-.1);if(h<1.3)return null;let m=Math.min(I2.reach,Math.min(D2,h)+1.68),v=kt(n.x,n.z,f,t.rules.ring),x=Math.min(v,Math.max(0,o.flight)*F2*t.tick),g=Math.min(8.6,p+m-.2-x);if(s>g)return null;let y=n.y>=.45&&r.airTicks>=c.obsDelay&&s>=1.6&&s<=g,w=l&&Ho(t,e,n),M=!y&&(o.exchange>=1||w)&&r.kiteTicks>=c.kiteObs&&s>=4.2&&s<=g&&(l||o.flight>=.75||n.ranged&&s>=4.6&&(o.flight>=-.45||Math.abs(o.drift)>=1.5))&&te(f-e.yaw)>.45;if(!y&&!M||!ma(t,e)||!sk(t,e))return null;r.count++,r.kiteTicks=0;let k=y?"jump":"kite",z=k==="jump"?se(Math.max(1.95,Math.max(n.y,r.airPeakY)+.15),1.95,2.6):1.95;return r.active={id:r.count,stage:"launch",trigger:k,rangedSpam:k==="kite"&&l,frame:0,launchYaw:f,targetPeakY:z,dashHit:!1,land:null},jo(r),{stage:"airPursuit"}}function q2(t,e,n,a){let i=e.mind.airPursuit,r=i.active;if(!r)return{stage:"hunt"};let o=j(n,e),s=e.mind.tactics.side||1,c=[o+s*.52,o-s*.52,o,j(e,{x:0,z:0})],l=c[0],u=0;for(let f of c){let d=Math.min(2.15,Math.max(0,kt(e.x,e.z,f,t.rules.ring)-.45));d>u&&(u=d,l=f)}return r.stage="evasiveLand",r.frame=0,r.land={startY:Math.max(0,e.y),yaw:l,distance:u,reason:a,touched:!1},jo(i),{stage:"airPursuit"}}function U2(t,e,n){let a=e.mind,i=a.airPursuit,r=i?.active;if(!r||B2(e))return la(e,"aborted",{scheduleLanding:!0}),{stage:"hunt"};let o=nr[t.rules.tier];if(e.health<=e.floor||a.splits<a.phase&&e.clock>=a.deadline||!n.alive)return la(e,"threshold",{cooldown:o.cooldown*.5,scheduleLanding:!0}),{stage:"hunt"};if(r.frame++,r.stage==="launch"){let s=t.tick,c=r.frame*s,l=(r.frame-1)*s,u=j(e,n);Vt(e,u,s),r.frame===1&&R2(t,e,"airDraw","airLaunch"),ee(e,"attack_up_floor_to_air_02",tk+c);let f=Math.max(0,Qo(Uc,c,1)-Qo(Uc,l,1)),d=kt(e.x,e.z,e.yaw,t.rules.ring),p=ae(e,n),h=Math.min(f,Math.max(0,d-.4),Math.max(0,p-1.55));Hc(t,e,n,e.yaw,h);let m=Qo(Uc,c,0),v=r.targetPeakY/Uc.at(-1)[0],x=m*v;if(e.y=Math.max(0,e.y+se(x-e.y,-.24,.24)),e.trail=0,r.frame<F2)return null;let g=ae(e,n),y=r.trigger==="kite"||g>4.6?I2:rk,w=(9+Math.round(y.at/s))*s,M=ck(t,e,n,t.rules.tier,w),k=kt(e.x,e.z,M,t.rules.ring),z=Math.min(y.reach,Math.min(y.maxDrive??Vc,Math.max(0,k-.1))+1.68);return g>z-.15||k<1.3?q2(t,e,n,"launchOutOfReach"):(r.stage="airDash",r.frame=0,jo(i),{move:y,kind:"strike",options:{source:"closeCarry",role:"airIntercept",reason:r.trigger==="jump"?"airInterceptJump":"airInterceptKite",leadAim:M}})}if(r.stage==="evasiveLand"){let s=r.land,c=t.tick;if(Vt(e,j(e,n),c),r.frame<=Zr){let u=se(r.frame/Zr),f=se((r.frame-1)/Zr),d=(Se(u)-Se(f))*s.distance;Hc(t,e,n,s.yaw,d),e.y=r.frame===Zr?0:s.startY*(1-Se(u)),ee(e,"attack_air_to_floor_02_loop",r.frame*c,!0),r.frame===Zr&&!s.touched&&(s.touched=!0,e.y=0,R2(t,e,"step","evasiveLand"))}else e.y=0,ee(e,"attack_air_to_floor_02_end",(r.frame-Zr)*c);if(r.frame<ik)return null;e.y=0;let l=s.reason??"evasiveLand";return la(e,l,{cooldown:o.cooldown,groundImmediate:!0}),a.wait=Math.max(a.wait,e.clock+o.landRecovery),a.tactics.intent="withdraw",a.tactics.until=Math.max(a.tactics.until,a.wait),rt(a.tactics),{stage:"hunt"}}return la(e,"unknownStage",{scheduleLanding:!0}),{stage:"hunt"}}function $2(t,e,n,a,i){let{move:r}=a;if(!r?.airPursuit)return;let o=kt(i.x,i.z,i.yaw,t.rules.ring);if(r.airPursuit==="dash"){let s=r.maxDrive??Vc;a.drive=Math.min(s,Math.max(0,o-.1)),a.driven=0,a.lockY=e.y;let c=Math.max(0,(a.hits[0].frame-a.plant)*t.tick),l=e.mind.airPursuit?.airVy??0,u=n.y<.45?0:Math.max(0,n.y+l*c-4.5*c*c);a.targetY=u<.45?$c:se(u-.12,.35,2.2),i.reach=se(a.drive+1.68,2.55,r.reach),i.halfAngle=r.halfAngle}else if(r.airPursuit==="slam"){let s=ae(e,n);a.drive=Math.min(nk,Math.max(0,s-1.35),Math.max(0,o-.1)),a.driven=0,i.reach=se(a.drive+2.75,2.75,r.reach),i.halfAngle=r.halfAngle}}function zf(t,e,n,a,i,r){let{move:o,delay:s,hits:c}=a;if(!o?.airPursuit)return!1;let l=c[0],u=t.tick;if(a.startY==null&&(a.startY=e.y),o.airPursuit==="dash"){if(r<0){if(i.locked){let d=a.lockY??a.startY,p=a.targetY??$c,h=se((r-a.plant)/Math.max(1,-a.plant));e.y=Math.max(0,Fe(d,Fe(d,p,.22),Se(h)))}else{let d=se(Math.max(1.25,n.y),1.25,2.45);e.y=Math.max(0,e.y+se(d-e.y,-.14,.14))}return ee(e,"jump_combat_loop_0",a.index*u,!0),!0}if(r===0&&(a.dashStartY=e.y),r>0&&r<=l.frame){let d=a.drive??o.maxDrive??Vc,p=Math.max(0,d-(a.driven??0)),h=Qo(L2,r*u)-Qo(L2,(r-1)*u),m=Hc(t,e,n,i.yaw,Math.min(p,Math.max(0,h)));a.driven=(a.driven??0)+m}let f=a.targetY??$c;if(r<=l.frame){let d=se(r/Math.max(1,l.frame));e.y=Math.max(0,Fe(a.dashStartY??a.lockY??a.startY,f,Se(d)))}else e.y=Math.max($c,e.y-.6*u);return ee(e,o.clip,r*u),e.trail=r>=2&&r<=l.frame+6?1:0,!0}if(o.airPursuit==="slam"){if(r<0){let d=se(a.index/Math.max(1,s));return e.y=Fe(a.startY,o.height,Se(d)),ee(e,"attack_air_to_floor_02_start",Math.min(.36,a.index*u)),!0}if(r===0&&(a.peakY=e.y),r>0&&r<=l.frame&&(a.drive??0)>0){let d=Math.max(0,a.drive-(a.driven??0)),p=a.drive/Math.max(1,l.frame),h=Hc(t,e,n,i.yaw,Math.min(d,p));a.driven=(a.driven??0)+h}let f=se(r/Math.max(1,l.frame));return e.y=r<l.frame?(a.peakY??o.height)*(1-f*f):0,r<l.frame?ee(e,"attack_air_to_floor_02_loop",r*u,!0):ee(e,"attack_air_to_floor_02_end",(r-l.frame)*u),e.trail=r<=l.frame+4?1:0,!0}return!1}function H2(t,e,n,a,i){let r=e.mind,o=r.airPursuit,s=o?.active;if(!s||s.stage!=="airDash"||a.move?.airPursuit!=="dash"||e.stun>0||t.result||e.health<=e.floor||!n.alive||r.splits<r.phase&&e.clock>=r.deadline||a.outcome==="parried"||a.next<a.hits.length)return null;let c=a.hits.at(-1).frame+6;return i!==c||i>=a.frames-1||!a.landed||!nr[t.rules.tier].allowSlam||ae(e,n)>4.45?null:(s.dashHit=!0,s.stage="airSlam",s.frame=0,jo(o),{kind:"cast",move:ok,warnKind:"strike",options:{source:"closeCarry",role:"airSlam",reason:"airInterceptSlam"}})}function V2(t,e,n,a){let i=e.mind;if(!i.airPursuit?.active||!a.move?.airPursuit)return null;let s=nr[t.rules.tier];if(e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline||!n.alive)return la(e,"threshold",{cooldown:s.cooldown*.5,scheduleLanding:!0}),null;if(a.move.airPursuit==="dash"){let c=a.landed?"dashOutOfSlamRange":a.outcome??"whiff";return q2(t,e,n,c)}if(a.move.airPursuit==="slam"){e.y=0;let c=!a.landed&&a.outcome!=="parried";return la(e,c?"missedSlam":"slamHit",{cooldown:s.cooldown,groundImmediate:!0}),c&&(i.wait=Math.max(i.wait,e.clock+s.slamMissRecovery),i.openUntil=Math.max(i.openUntil,e.clock+.45),i.tactics.intent="watch",i.tactics.until=Math.max(i.tactics.until,i.wait),rt(i.tactics)),null}return la(e,"complete",{cooldown:s.cooldown,scheduleLanding:!0}),null}function N2(t,e,n,a){let i=e.mind,r=i.airPursuit,o=r?.active;return!o||i.stage!=="airPursuit"?null:o.stage==="launch"&&(!n.ranged&&a>=12||a>=28)?{interruptSeconds:.72,bonus:1.25}:null}var Nc=.58,Y2=st/2,X2=xa-.86,Oa=Mr[0],es=6/30,J2=7,lk=J2/30,K2=Oa.root[J2],Z2=(Oa.root.length-1)/30,Q2=Oa.root.at(-1),j2=12.6,uk=9.8,eg=.18,fk=1.35,dk=Object.freeze({id:"attack",native:"pursuitCut",clip:"run_attack_01",at:.25,length:.68,reach:5.65,halfAngle:.76,responseLead:.26,lunge:!0,fullLunge:!0,power:34,mirrorExit:!0}),pk=Object.freeze({id:"attack",native:"pursuit",clip:"combo_attack_01_03",at:.19,length:.49,reach:3.68,halfAngle:.88,responseLead:.26,power:34,mirrorExit:!0});function en(t,e){return Number.isInteger(e)&&e>=0&&e<Ye&&!!t?.panes?.[e]&&!t.panes[e].broken}function Xc(t){let e=es+t,n=se(e*30-6,0,Oa.root.length-1),a=Math.min(Math.floor(n),Oa.root.length-2);return Fe(Oa.root[a],Oa.root[a+1],n-a)}function tg(t){if(t<=0)return 0;let e=Oa.root;if(t>=Q2)return Z2;for(let n=1;n<e.length;n++)if(e[n]>=t){let a=Math.max(1e-6,e[n]-e[n-1]),i=(t-e[n-1])/a;return(n-1+i)/30}return Z2}function Kc(t,e,n,a,i,r,o,s=0,c=0){let l=n-t,u=a-e,f=l*l+u*u;if(f<1e-8){let v=i-t,x=r-e;return!(s||c?v*s+x*c>0:!0)||ke(v,x)>=o}let d=i-t,p=r-e,h=d*l+p*u;if(h<=0)return!0;let m=Math.min(1,h/f);return ke(d-m*l,p-m*u)>=o}function Yc(t,e,n){let a=t.radius+e.radius+.05,i=t.x-e.x,r=t.z-e.z,o=ke(i,r);if(o>=a)return;let s=o>.001?ga(i,r):j(e,{x:0,z:0});t.x=e.x+oe(s)*a,t.z=e.z+te(s)*a,Be(t,n)}function Pf(t,e,n){let a=Xe(t).yaw,i=a+(e==="left"?Y2:-Y2);return{x:-X2*oe(a)+n*oe(i),z:-X2*te(a)+n*te(i),yaw:i}}function ag(t,e,n){let a=t.tactics,i=t.repeats>=2?t.side:a.side,r=n.x+(a.vx??0)*.45,o=n.z+(a.vz??0)*.45,s=Xe(e),c=-1,l=1/0;for(let u=1;u<Ye;u++){let f=(e+u*i+Ye)%Ye;if(!en(t,f))continue;let d=(f-e+Ye)%Ye<=4?"right":"left",p=xi(d,xi(d).end).forward,h=Pf(f,d,p),m=ae(n,h),v=ke(h.x-r,h.z-o),x=Math.abs(ot(j(n,s),j(n,h))),g=te(j(n,h)-n.yaw),y=v+(g<-.45?9.5:0)+(m<1.85?3.2:0)+(x<.45?1.2:0)+(u>4?.45:0);y<l&&(l=y,c=f)}return c}function Ga(t,e){let n=t.mind.transit;n&&(t.present=t.solid=!0,t.opacity=1,e&&n.lockCleared&&(e.target=t.id,e.locked=n.locked,n.lockCleared=!1),t.mind.transit=null)}function Tf(t,e,n=-1,a=-1,i=null){let r=t.mind,o=n>=0?n:r.routePane;if(n<0&&(r.routePane=-1),r.phase>=2||r.targetPhase>=2||!en(r,o))return!1;let s=a>=0?a!==o&&en(r,a)?a:-1:ag(r,o,e);if(!en(r,s)||s===o)return!1;let c=(s-o+Ye)%Ye<=4?"right":"left",l=xi(c),u=Pf(o,c,l.forward),f=ae(t,u),d=t.radius+e.radius+.02,p=f>1e-4?(u.x-t.x)/f:oe(u.yaw),h=f>1e-4?(u.z-t.z)/f:te(u.yaw);if(!Kc(t.x,t.z,u.x,u.z,e.x,e.z,d,p,h))return!1;let m,v,x,g;if(f<=K2){g=m=Math.max(eg,tg(f)),v=f;let w=Xc(m);x=w>1e-4?Math.min(1,f/w):0}else m=lk,v=K2,x=1,g=m+(f-v)/j2;let y=!!i;return r.transit={entry:o,exit:s,side:c,run:g,dashDur:m,dashDist:v,dashScale:x,gap:f,stage:"run",progress:0,locked:e.locked,lockCleared:!1,burstEmitted:y,aborted:null,start:{x:t.x,z:t.z},target:u,time:0},rt(r.tactics),t.weapon==="nodachi"&&ee(t,Oa.clip,es),i&&i.emit("morrow",t,t.x,0,t.z,{cue:"mirrorBurst",pane:o}),!0}function ng(t,e,n,a,i){let r=e.mind;return r.stage==="transit"&&r.transit?.stage==="run"?i?.heavy||a>=48?{interruptSeconds:.62,bonus:1.25}:null:r.stage==="hunt"&&r.mirrorPursuit?.burst&&(i?.heavy||a>=48)?{interruptSeconds:.58,bonus:1.25}:null}function ig(t,e,n){let a=e.mind,i=a.transit,{run:r,entry:o,side:s,start:c,target:l}=i,u=(z,P)=>t.emit("morrow",e,e.x,0,e.z,{cue:z,pane:P});if(a.phase>=2||a.targetPhase>=2)return i.aborted="inversion",Yc(e,n,t.rules.ring),Ga(e,n),!0;!i.burstEmitted&&i.stage==="run"&&(i.burstEmitted=!0,u("mirrorBurst",o));let f=(i.time+=t.tick)-r;if(f<0){if(!en(a,o)||!en(a,i.exit))return i.aborted="lostPane",Ga(e,n),!0;let z=i.progress=se(i.time/r),P=i.gap??ae(c,l),b=i.dashDur??r,T=i.dashDist??P,C=i.dashScale??1,S=i.time<=b,_=S?Math.min(T,Xc(i.time)*C):Math.min(P,T+(i.time-b)*j2),L=P>1e-4?se(_/P):1,A={x:Fe(c.x,l.x,L),z:Fe(c.z,l.z,L)};Be(A,t.rules.ring);let R=e.radius+n.radius+.02,F=P>1e-4?(l.x-c.x)/P:oe(l.yaw),D=P>1e-4?(l.z-c.z)/P:te(l.yaw);if(!Kc(e.x,e.z,A.x,A.z,n.x,n.z,R,F,D))return i.aborted="blocked",Ga(e,n),!0;e.x=A.x,e.z=A.z;let I=P>1e-4?j(c,l):l.yaw,G=I+ot(I,l.yaw)*Se((z-.72)/.28),H=i.time<=.1?22:11;return e.yaw+=se(ot(e.yaw,G),-H*t.tick,H*t.tick),S||r-b<.15?ee(e,Oa.clip,Math.min(Oa.end,es+i.time)):St(e,"run_combat_fast_loop",t.tick),e.trail=r-i.time>.12?1:0,!1}let{through:d,floor:p,end:h}=xi(s);if(i.stage==="run"&&!en(a,o))return i.aborted="lostPane",Ga(e,n),!0;let m=f<d?"enter":f<d+Nc?"through":f<p+Nc?"exit":"land";if(!en(a,i.exit))if(m==="enter"||m==="through"){let z=ag(a,o,n);if(en(a,z))i.exit=z;else if(en(a,o))i.exit=o;else return i.aborted="lostPane",Be(e,t.rules.ring),Yc(e,n,t.rules.ring),Ga(e,n),!0}else return i.aborted="lostPane",Be(e,t.rules.ring),Yc(e,n,t.rules.ring),Ga(e,n),!0;let v=i.exit,x=m==="through"?d:f-(m==="enter"?0:Nc),{clip:g,forward:y}=xi(s,x),M=Pf(m==="enter"||m==="through"?o:v,s,y);Object.assign(e,M),Be(e,t.rules.ring),m==="land"&&Yc(e,n,t.rules.ring),ee(e,g,Math.min(x,h));let k=i.progress=se(m==="enter"?x/d:m==="through"?(f-d)/Nc:m==="exit"?(x-d)/(p-d):(x-p)/(h-p));if(i.stage!==m&&(i.stage=m,m==="enter"?(i.locked=n.locked,i.lockCleared=!0,e.present=e.solid=!1,n.target=null,n.locked=!1):m==="through"?u("ingress",o):m==="exit"?u("egress",v):(u("step",v),e.present=e.solid=!0,i.lockCleared&&(n.target=e.id,n.locked=i.locked,i.lockCleared=!1))),e.opacity=m==="enter"?1-Se((k-.69)/.31):m==="through"?0:m==="exit"?Se(k/.32):1,m==="land"){let z=j(e,n);e.yaw+=ot(e.yaw,z)*Se(k)}return x>=h}function hk(t,e,n){let a=j(t,e),i=t.mind.tactics,r=i.vx??0,o=i.vz??0,s=r*te(a)-o*oe(a),c=r*oe(a)+o*te(a),l=c<-1?.12:.22,u=c<-1?.16:.26;return a+se(ga(s*l,Math.max(2.4,n)),-u,u)}function Sf(t,e,n){let a=ae(e,n),i=j(e,n),r=kt(e.x,e.z,i,t.rules.ring),o=hk(e,n,a);return a<=2.65||a<=3.6&&r<2.25?{move:pk,kind:"strike",options:{source:"closeCarry",role:"mirrorExit",reason:"mirrorExitCloseCut",leadAim:o}}:a<=Math.min(5.55,r+1.65)&&r>=2.25?{move:dk,kind:"strike",options:{source:"closeCarry",role:"mirrorExit",reason:"mirrorExitCut",leadAim:o}}:null}function rg(t,e,n,a){let i=e.mind;if(!a||a.aborted||i.phase>=2||i.targetPhase>=2||i.final||i.decision||e.health<=e.floor||!n.alive)return null;mt(e,n);let r=Sf(t,e,n);return r||(ae(e,n)<=14.5?(i.mirrorPursuit={until:e.clock+fk,entry:a.entry,exit:a.exit,dashed:!1,burst:null},{pursue:!0}):null)}function og(t,e,n){let a=e.mind,i=a.mirrorPursuit;if(!i)return null;if(e.clock>=i.until||e.health<=e.floor||!n.alive||e.stun>0||a.phase>=2||a.targetPhase>=2||a.final||a.decision||a.combo?.active)return a.mirrorPursuit=null,rt(a.tactics),a.wait=Math.max(a.wait,e.clock+.24),null;let r=ae(e,n),o=j(e,n),s=e.radius+n.radius+.02;if(i.burst){let c=i.burst;c.time+=t.tick;let l=Math.min(c.dist,Xc(c.time)*c.scale),u={x:c.startX+oe(c.yaw)*l,z:c.startZ+te(c.yaw)*l};Be(u,t.rules.ring);let f=!Kc(e.x,e.z,u.x,u.z,n.x,n.z,s,oe(c.yaw),te(c.yaw));f||(e.x=u.x,e.z=u.z),ee(e,Oa.clip,Math.min(Oa.end,es+c.time)),e.trail=1;let d=ae(e,n);if(c.time>=c.dur||f||c.time>=.1&&d<=5.25){i.burst=null,e.trail=0;let p=Sf(t,e,n);if(p&&Math.abs(ot(e.yaw,j(e,n)))<=.95)return a.mirrorPursuit=null,rt(a.tactics),p;if(f)return a.mirrorPursuit=null,rt(a.tactics),a.wait=Math.max(a.wait,e.clock+.32),null}return{pursuing:!0}}if(e.yaw+=se(ot(e.yaw,o),-14*t.tick,14*t.tick),Math.abs(ot(e.yaw,o))<=.72){let c=Sf(t,e,n);if(c)return a.mirrorPursuit=null,rt(a.tactics),c}if(!i.dashed&&r>5&&Math.abs(ot(e.yaw,o))<=.62){let c=kt(e.x,e.z,o,t.rules.ring),l=Math.min(Q2,c-e.radius,Math.max(2.6,r-3.6));if(l>=2){let u=e.x+oe(o)*l,f=e.z+te(o)*l;if(ke(u,f)<=t.rules.ring-e.radius&&Kc(e.x,e.z,u,f,n.x,n.z,s,oe(o),te(o))){let d=Math.max(eg,tg(l)),p=Xc(d);return i.dashed=!0,i.burst={startX:e.x,startZ:e.z,yaw:o,dist:l,dur:d,scale:p>1e-4?Math.min(1,l/p):0,time:0},ee(e,Oa.clip,es),{pursuing:!0}}}}return na(t,e,o,Math.min(uk*t.tick,Math.max(0,r-1.75))),St(e,"run_combat_fast_loop",t.tick),{pursuing:!0}}function sg(t,e,n,a){let i=e.mind,r=Cs(e,n,a),{x:o,z:s}=r,{move:c}=i.panes[a],l={easy:68,hard:54,nightmare:44}[t.rules.tier];i.cast={move:c,pane:a,site:r,delay:l,hits:c.hits,index:0,frames:c.frames.length,next:0,landed:!1,hitsLanded:0,outcome:null,launched:!1},i.nextPane=(a+1)%Ye,i.fragmentAt=e.clock+{easy:9,hard:7,nightmare:5.6}[t.rules.tier],i.fragment=i.warning={kind:"copy",...r,progress:0,locked:!1,reach:0,halfAngle:0,travel:0,echo:{}},t.emit("morrow",e,o,2.6,s,{cue:"recall",pane:a,site:r}),Af(e,n,-l)}function Af(t,e,n){let{cast:a,fragment:i}=t.mind,{move:r,hits:o,next:s,delay:c,frames:l}=a,u=o[0],f=se((n+c)/(u.frame+c));if(i.locked||(i.yaw=j(i,e),i.travel=ae(i,e),i.locked=f>=.52),o[s]){let x=o[s-1]?.frame??-c;i.progress=se((n-x)/(o[s].frame-x));let{reach:g,heavy:y}=o[s],w=g>6?1.12:y?1.98:1.52;i.halfAngle=ga(w,Math.max(5,i.travel)),i.reach=Math.min(27,i.travel+(g>6?6:2.1))}let d=r.frames[Math.max(0,n)],p=u.reach>6?0:Se((f-.55)/.45),h=.48+p*Math.max(0,i.travel-1.85);Object.assign(i.echo,d,{x:i.x+h*oe(i.yaw),z:i.z+h*te(i.yaw),yaw:i.yaw,y:d.y+(1-p)*1.58,weapon:r.weapon,secondary:r.secondary,opacity:.96*Se(f*5)*se((l-n)/9,.35,1)});let m=1+(n-u.frame)/60,{flourish:v}=za;m<0?ee(t,Ve.idle,(c+n)/60,!0):m<v.end?ee(t,v.clip,m):ee(t,Ve.idle,m-v.end,!0)}function Pi(t,e,n,a){let i=a.site??Xe(a.pane);t.emit("morrow",e,i.x,1,i.z,{cue:n,pane:a.pane,site:i})}var cg={fists:3.8,"dual-swords":3.9,"sword-shield":4,"gun-sword":4.1,nodachi:4.35,gunner:4.15,spear:4.3,bow:4.45,scythe:4.5,greatsword:4.55,hammer:4.65,staff:4.7};function mk(t,e,n,a,i,r){let o=Math.max(cg[n.weapon]??4.2,n.paired?cg[n.secondary]??4.2:0),s=j(e,t),c={pane:n.pane,x:t.x+.92*oe(s)+1.85*te(s),z:t.z+.92*te(s)-1.85*oe(s)};Be(c,Ct),c.yaw=j(c,e);let l=Math.max(0,Math.round(i/r)-n.hits[0].frame),u=new Set(n.hits.map(f=>f.frame)).size;return{pane:n.pane,site:c,move:n,delay:l,beats:u,landed:0,index:0,next:0,x:e.x,z:e.z,radius:o,lock:a,at:(l+n.hits[0].frame)*r,broken:!1,until:(l+n.hits.at(-1).frame)*r}}function vk(t,e){if(t.repeats<2||!t.side)return null;let n=t.memory.findLast(a=>vt(t,a)&&a.pane!==e.pane);return n?{pane:n.pane,move:n,side:t.side,radius:1.43,lock:e.lock,at:e.at+.45,broken:!1}:null}function Lf(t,e,n){let a=e.mind,i=a.bladePlan;if(!i||a.phase>=2||a.tactics.crossing||e.clock<i.next)return;let r=t.rules.tier==="nightmare",o=di(a),s=t.rules.tier==="easy";if(s&&(!o||o.serial<=(i.lastStolen??0)))return;let c=!s&&(i.practice||i.crossed&&i.stolen),l=o&&(s||c||!i.stolen),u=!l||c?zl(a,n,o?.pane):[];if(!l&&!u.length){i.next=e.clock+1;return}let f=l?u.length?1.25:1.5:1,d=l?mk(e,n,o,f,u.length?r?3.6:3.85:2.1,t.tick):null,p=r&&d&&u.length?vk(a,d):null;if(p&&u.some(m=>m.pane===p.pane)){let m=zl(a,n,d.pane,p.pane);m.length?u.splice(0,2,...m):p=null}for(let[m,v]of u.entries())v.lock=1,v.at=(r?[2.15,2.6]:[2.25,2.85])[m],v.broken=!1;let h=d?(d.delay+o.frames.length)*t.tick:u[1].at+.42;if(!(a.splits<a.phase&&e.clock+h+.5>=a.deadline))return{frame:0,time:0,lock:f,lanes:u,theft:d,echo:p,end:h,landed:!1}}function ug(t,e,n){n.time<=1&&Sl(n.lanes,e);let{theft:a,echo:i}=n;!a||a.broken||(a.x=e.x,a.z=e.z,i&&n.time<=n.lock&&(i.yaw=j(e,t),i.x=e.x-i.side*2.7*te(i.yaw),i.z=e.z+i.side*2.7*oe(i.yaw),Be(i,Ct-.25)))}function Rf(t,e,n,a){let i=e.mind;if(i.blades=a,i.routePane=-1,Vt(e,j(e,n),t.tick),ug(e,n,a),a.lanes.length&&Pi(t,e,"drawGlass",a.lanes[0]),a.theft){let{site:r,move:o}=a.theft;Pi(t,e,"usurp",a.theft),t.emit("charge",e,r.x,1,r.z,{stolen:!0,weapon:o.weapon,fusion:o.paired,hybrid:o.hybrid,count:o.count,marks:o.marks,technique:o.technique})}a.theft?ee(e,"parry_l",0):dg(e,a)}var[Cf,,_f]=Ha;function fg(t,e){if(e<_f.end)return ee(t,_f.clip,e);ee(t,Ve.idle,e-_f.end,!0)}function dg(t,e){let{time:n,lanes:[a,i]}=e;if(i&&(!i.broken||t.clip==="combo_attack_01_04")&&n>=i.at-.268)return ee(t,"combo_attack_01_04",n-i.at+.268);if(a&&(!a.broken||t.clip==="combo_attack_01_03")&&n>=a.at-.19)return ee(t,"combo_attack_01_03",n-a.at+.19);let r=n-1;if(r<-Cf.end)return ee(t,Ve.idle,n,!0);if(r<0)return ee(t,Cf.clip,Cf.end+r);fg(t,r)}function Ff(t,e,n){pi(e.mind,n.pane)<0||(n.broken=!0,Pi(t,e,"shatter",n))}function pg(t,e,n,a){let i=e.mind.blades,r=s=>ae(n,s)<=Math.min(3.6,(a??3)+.75)&&te(j(n,s)-n.yaw)>.33,o=i.lanes.find(s=>!s.broken&&i.time<s.at&&r(s));o&&Ff(t,e,o)}function gk(t,e,n){let a=n.lanes.filter(o=>!o.broken);if(n.echo&&!pr(e,t,a,[n.echo])&&(n.echo=null),!pr(e,t,a))for(let o of a)o.broken=!0;let i=t.mind.bladePlan,r=n.lanes.some(o=>!o.broken);r&&(i.crossed=!0),n.theft&&(i.stolen=!0,i.lastStolen=n.theft.move.serial),n.theft&&r&&(i.combined=!0)}function lg(t,e,n,a,i,r,o){let s=an(t,n,{power:Math.round(r*pn[t.rules.tier].power),parry:o,clearance:o?1.48:null});s==="hurt"?(a.landed=!0,o&&n.action?.id==="hurt"&&mt(n,i)):s==="parried"?(e.mind.tactics.reversals++,Ff(t,e,i)):(s==="evaded"||s==="cleared")&&Pi(t,e,"evade",i)}function xk(t,e,n,a){let i=a.theft,{move:r}=i;i.index=a.frame;let o=i.index-i.delay;if(o<0){let d=r.frames[a.frame-1];if(a.frame<=r.hits[0].frame&&d?.events)for(let p of d.events)p.kind==="skillAudio"&&t.emit(p.kind,e,i.site.x,1,i.site.z,{...p,stolen:!0});a.frame===Math.round(i.delay*.28)&&Pi(t,e,"shed",i),a.time<.29?ee(e,"parry_l",a.time):fg(e,a.time-.29);return}let s=r.frames[o];if(!s)return;if(e.weapon=s.weapon,e.secondary=s.weapon===r.weapon?r.secondary:r.weapon,e.y=s.y,e.trail=s.trail,ee(e,s.clip,s.time,s.loop,s.pitch),s.events)for(let d of s.events){let p=d.kind==="split"||d.kind==="dive"?i:e,h={...d,stolen:!0};d.kind==="split"&&(h.angle=Math.atan2(e.z-i.z,e.x-i.x)),t.emit(d.kind,e,p.x,e.y+1,p.z,h)}if(r.hits[i.next]?.frame!==o)return;if(!i.next&&md(t,n))return oo(t,n),e.mind.tactics.reversals++,Ff(t,e,i),e.y=0,{landed:!1,opening:1.65};for(;r.hits[i.next]?.frame===o;){let d=r.hits[i.next++];t.emit(d.kind,e,i.x,1,i.z,{...d.bolt,weapon:d.weapon,index:d.index,technique:r.technique,fusion:r.paired,hybrid:r.hybrid,stolen:!0})}let c=++i.landed===i.beats;(c||i.impact==null||a.time-i.impact>=.38)&&(i.impact=a.time);let l=Math.round(104*pn[t.rules.tier].power),u=Math.floor(l*.65/Math.max(1,i.beats-1)),f=c?l-u*(i.beats-1):u;i.landed===1||c?pd(t,n,f):us(t,n,f),a.landed=!0}function hg(t,e,n){let a=e.mind,i=a.blades;i.time=++i.frame*t.tick;for(let l of i.lanes)a.panes[l.pane].broken&&(l.broken=!0);i.theft&&a.panes[i.theft.pane].broken&&(i.theft.broken=!0),i.echo&&a.panes[i.echo.pane].broken&&(i.echo.broken=!0),ug(e,n,i),i.theft?.broken&&i.echo&&(i.echo.broken=!0),i.time<=i.lock&&Vt(e,j(e,n),t.tick),i.frame===Math.round(i.lock/t.tick)&&gk(e,n,i);let{theft:r,echo:o,lanes:s}=i;if(i.frame===Math.round((s.length?1:i.lock)/t.tick)){let l=s.find(u=>!u.broken)??r;l&&!l.broken&&Pi(t,e,"seal",l)}for(let[l,u]of s.entries())if(!(u.broken||i.frame!==Math.round(u.at/t.tick))&&(Pi(t,e,l?"cleave":"shear",u),_s(u,n)&&lg(t,e,n,i,u,58,!0),!n.alive))return;if(o&&!o.broken&&i.frame===Math.round(o.at/t.tick)&&(Pi(t,e,"seal",o),ae(n,o)<=o.radius&&lg(t,e,n,i,o,53,!1),!n.alive))return;if(r&&!r.broken){if(i.frame===r.delay+r.move.hits[0].frame-27)for(let u of Object.values(n.decks))u.cooldown.guard=n.clock;let l=xk(t,e,n,i);if(l)return a.bladePlan.next=e.clock+9,l}else{let l=s.findLast(u=>!u.broken);i.end=Math.min(i.end,l?l.at+.42:i.time),dg(e,i)}if(i.time<i.end)return;let c=a.bladePlan;return c.next=e.clock+(c.practice?3:c.combined||!di(a)?9:2.7),{landed:i.landed,wait:.37,opening:i.landed?0:r?1.65:1.07}}function mg(t,e){let n=t.mind,a=(e==="easy"||e==="hard")&&n.finalOpener&&n.splits===1&&t.health>t.floor&&t.clock<n.deadline,i=n.splits===2&&t.health<=.1*t.maxHealth;return!n.final&&!n.verdict&&n.phase===2&&(a||i)&&!n.cast&&!n.chain&&!n.landing&&!n.execution&&!n.transit&&!n.split&&!n.blades&&!n.perfect&&!n.fragment&&!n.future&&t.clock>=n.followThrough&&(n.stage==="hunt"||n.stage==="stunned")}function Df(t,e=!1){let n=t.mind;n.final={start:t.clock,fade:0,round:0,beats:[],next:0,guardAt:0,lastGuard:-1,parries:0,missed:0,...e&&{temporary:!0}},n.routePane=-1,e||(n.bladePlan=null),n.tactics.crossing=null,n.tactics.bait=!1,n.wait=Math.max(n.wait,t.clock+.29)}function ts(t){let e=t.mind;return e.phase===2&&e.finalOpener&&delete e.finalOpener,e.final?.temporary?(e.final=null,!0):!1}function vg(t,e){let n=e.mind.final;n.temporary||t.rules.tier!=="easy"&&!e.mind.decision&&(n.fade=se((e.clock-n.start)/2.35))}function as(t,e=!1){let n=r=>r?.hits?.length&&r.frames?.length&&r.id!=="ult"&&r.outcome!=="blocked"&&(e||t.rehearsal||vt(t,r)),a=t.form?.filter(n);return a?.length?a:t.memory.filter(n).slice(-3)}function Jr(t){let e=t.mind.final;e&&(e.beats.length=e.next=0,e.missed=0)}function wk(t,e,n){let a=e.mind,i=a.tactics,r=a.final,o=t.rules.tier,{opening:s,quick:c,sweep:l,pursuit:u}=n,f=as(a),d=i.intent==="cutoff"||i.rolls>.55||i.flight>1.35,p=Math.abs(i.drift)>1.7,h=d?u:p?l:i.pressure>1?c:s,m=bc(t,e,s,l,u,c),v=m.frames&&!vt(a,m)?h:m,x=i.guards>.55||i.reversals>0||r.parries>0;r.round++,r.next=0,o==="easy"?r.beats=[v]:o==="hard"?r.beats=[d?u:v,p||d?l:c]:(r.beats=f.length?f.slice():[v],r.beats.length===1&&r.beats.push(p?l:c),r.beats.length===2&&r.beats.push(d?u:l),r.round>1&&(d||r.parries)&&(r.beats[0]=h)),r.check=o==="easy"?-1:x?0:r.beats.length-1,r.parries=0}function If(t,e,n,a){let i=e.mind,r=i.final,o=ae(n,e),c=(r.beats[r.next]??as(i)[0])?.hits?.[0].reach??0;if(!kc(t,e,n,o,c>6?Math.min(c,10):0))return;if(!r.beats.length){if(i.decision)return;if(t.rules.tier!=="easy"&&e.clock>=r.guardAt){let u=i.memory.at(-3),f=i.memory.at(-2),d=i.memory.at(-1);if((r.round>0||u&&_a(u,d)&&d.start-u.start<3)&&f&&d.serial!==r.lastGuard&&_a(f,d)&&d.start-f.start<2.1&&n.clock-d.start<2.5&&d.outcome==="hit"&&(i.rehearsal||vt(i,d)))return r.lastGuard=d.serial,r.guardAt=e.clock+4,{move:d,kind:"predict"}}wk(t,e,a)}let l=r.beats[r.next];return{move:l,kind:l.frames?"copy":"strike"}}function gg(t,e,n,a){let i=e.mind,r=i.final,o=i.decision,s=t.rules.tier,c=r.next,l=Math.max(1,r.beats.length),u={final:!0,beat:c,total:l,late:!1};if(a==="predict"||a==="counter")return{warning:u};let f=r.beats[c-1],d=f?.frames&&n.frames?La(n)-La(f,f.hits.at(-1)):0,p=d>0?se((d-31)/60,0,.4):0,h=r.check===c;u.late=h||p>.18;let v=Math.max(c?.33:.48,(s==="easy"?.51:s==="hard"?.37:.29)+(n.frames?.13:0))+Math.max(p,h?.31:0)+(o&&!c?.34:0);return{warning:u,lead:v}}function xg(t,e,n){let a=e.mind,i=a.final;if(n.landed||i.missed++,++i.next>=i.beats.length){let o=i.missed;Jr(e);let s=t.rules.tier==="easy"?.91:.49;return a.wait=e.clock+s+(o?.34:0),i.temporary&&ts(e),!0}let r=t.rules.tier==="nightmare";return a.wait=e.clock+(r?.105:.19),a.tactics.intent="press",a.tactics.until=a.wait,!1}function ns(t,e){let n=t.mind.decision;n.stage=e,n.since=t.clock,n.progress=0}function wg(t,e){let n=t.mind,a=j(e,t),i=oe(a),r=te(a),o=e.x*i+e.z*r,s=Math.sqrt(Math.max(0,Ct**2-e.x**2-e.z**2+o**2))-o,c={x:e.x+i*s,z:e.z+r*s};c.yaw=j(c,{x:0,z:0}),n.decision={exit:c,locked:e.locked,fade:n.final.fade,steps:0,passed:!1,moves:as(n,!0)},ns(t,"leave"),e.target=null,e.locked=!1,t.present=t.solid=!1}function yg(t,e,n){let a=e.mind,i=a.decision,r=e.clock-i.since;if(i.stage==="leave"){i.progress=se(r/1.42),a.final.fade=i.fade+(1-i.fade)*Se(i.progress),mt(e,i.exit,.16),r>.28&&na(t,e,e.yaw,1.6*t.tick),ee(e,"walk_combat_loop_f_0",Math.max(0,r-.28),!0),e.y=-2.26*Se((r-.43)/.99),i.progress>=1&&(e.opacity=0,i.origin={x:n.x,z:n.z},ns(e,"still"));return}if(i.stage==="still"){if(ae(n,i.origin)>.9&&(i.moved=!0),i.progress=se(r/2.28),i.steps<2&&r>=.49+i.steps*.51&&t.emit("morrow",e,n.x,0,n.z,{cue:"behind",step:i.steps++}),r<(i.moved?1.43:2.28))return;let o=j(n,i.exit);e.x=n.x-3.1*oe(o),e.z=n.z-3.1*te(o),Be(e,Ct),e.opacity=1,ns(e,"return");return}if(i.progress=se(r/1.35),a.final.fade=1-Se(i.progress),e.y=-2.26*a.final.fade,mt(e,n),St(e,t.content.weapons.get(e.weapon).idle,t.tick),!(i.progress<1))return e.present=e.solid=!0,n.target=e.id,n.locked=i.locked,i.moves.length||(i.moves=as(a,!0)),!0}function Zc(t,e){let n=e.mind,a=n.decision;if(!a.moves.length)return Jc(t,e);ns(e,"challenge"),a.caught=!1,n.final.beats=a.moves.slice(),n.final.next=0,n.final.check=a.moves.length-1,n.wait=e.clock+.74,n.tactics.intent="press",n.tactics.until=n.wait}function Jc(t,e){let n=e.mind;Jr(e),ns(e,"opening"),e.stun=e.y=e.trail=0,n.openUntil=e.clock+3.2,t.emit("morrow",e,e.x,0,e.z,{cue:"opening"})}var Ai=6,is=[.7,.35,0],Sg=new WeakSet,ni=1;function Pg(t,e){return t.rules.tier==="nightmare"&&!e.mind.verdict&&!e.mind.spar&&!e.mind.focus}function kk(t){if(!t.unit("p1").alive)return"战败";let e=t.unit("morrow");return e.health<=ni&&(!Pg(t,e)||e.mind.decision?.passed)?"胜利":e.mind.focus&&t.state.frame>=Math.round(60/t.tick)?"Timeout":null}var Gf=[null,.54,.18],tn=(t,e,n,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:n,move:a}),ii=(t,e)=>St(e,Ve.idle,t.tick);function sn(t,e){t.weapon=e?.weapon??Ve.id,t.secondary=e?.secondary??null}function Ce(t,e){let n=t.mind,a=n.stage;if(n.tactics.crossing&&(n.tactics.crossing=null),a==="split"||a==="future"||a==="perfect"||a==="blades"||a==="execution"||a==="turn"){let i=n.tactics;if(i.sample){let r=Math.max(0,(t.ticks-i.sample.tick)/60);i.pressure=Math.max(0,i.pressure-r*.47),i.guards=Math.max(0,i.guards-r*.15),i.rolls=Math.max(0,i.rolls-r*.16)}i.sample=null}n.execution&&(t.radius=n.execution.radius,t.solid=t.present=!0,n.execution=null),n.transit=n.fragment=n.blades=n.perfect=n.mirrorPursuit=null,t.opacity=1,e!=="footwork"&&e!=="ward"&&(n.duelist.active=null),e!=="hunt"&&(n.duelist.close=!1),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="transit"&&xt(t,e),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="mindgame"&&dt(t,e),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="arena"&&mn(t,e,e==="end"||e==="turn"||e==="split"||e==="future"||e==="perfect"),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="ward"&&e!=="adapt"&&Wa(t,e),e!=="hunt"&&e!=="cast"&&e!=="airPursuit"&&la(t,e,{groundImmediate:e!=="stunned"&&e!=="turn"}),n.stage=e,n.since=t.clock,n.warning=null,n.cast=null,n.expected=null}function ti(t,e,n){if(!e.alive||!e.present||t.result||e.mind.decision||e.mind.blades||e.mind.execution?.reversed||e.mind.stage==="record")return;let a=t.unit("p1");e.mind.execution&&a.held&&(a.held=!1,a.opacity=1,a.y=0);let i=e.mind,r=i.final?.temporary&&(i.stage==="predict"||i.final.next>0||i.stage==="cast"&&i.cast&&i.cast.index>i.cast.delay);C2(t,e),la(e,"interrupted",{cooldown:bf(t.rules.tier)}),Ga(e,a),sn(e),Ce(e,"stunned"),e.mind.followThrough=0,e.mind.landing=null,rt(e.mind.tactics),e.mind.chain=null,xt(e,"interrupted",1.2),dt(e,"interrupted"),mn(e,"interrupted"),r?ts(e):Jr(e),e.trail=0,ud(e,n),ee(e,"hit_combat_f",0)}function Tg(t,e,n,a){Ce(e,"hunt"),e.solid=e.present=!0,n.target=e.id,n.locked=!0,e.mind.awake=1,O0(e,n,a),e.mind.bladePlan&&(e.mind.bladePlan.next+=e.clock),mt(e,n),tn(t,e,"duel")}function jr(t,e,n){let a=ae(t,e);if(a>=n)return;let i=a<.001?e.yaw:j(e,t),r=oe(i),o=te(i),s=Math.hypot(e.x,e.z);if(s+n>Ct){let c=e.x/s,l=e.z/s,u=(Ct*Ct-s*s-n*n)/(2*s*n);if(c*r+l*o>u){let f=se(u,-1,1),d=Math.sqrt(Math.max(0,1-f*f))*(r*l-o*c<0?-1:1);r=c*f+l*d,o=l*f-c*d}}t.x=e.x+r*n,t.z=e.z+o*n}function Mk(t,e,n,a){let i=e.mind;if(i.stage==="mirror"){let s=Math.hypot(n.x-i.lastX,n.z-i.lastZ)>.002;i.lastX=n.x,i.lastZ=n.z,i.still=s?0:i.still+t.tick,e.x=n.x+1.95,e.z=-n.z,Be(e,Ct),e.yaw=st-n.yaw,e.y=n.y,sn(e,n),e.trail=n.trail,ee(e,n.clip,n.time,n.loop,n.pitch);let c=Br(n.action);if(c&&!i.recording?.serial&&a<5||n.y>.05||!c&&n.z>1.65&&a<5&&(i.still<.6||a<1.45))return;Ce(e,"step"),i.early=c,i.stepYaw=j(e,n);return}if(jr(e,n,1.65),mt(e,n,.15),e.y=Math.max(0,e.y-t.tick*9),i.stage==="step"){let s=Se(a/.39)-Se((a-t.tick)/.39);na(t,e,i.stepYaw,.48*s),ii(t,e),a>=.36&&(tn(t,e,"step"),Ce(e,"awaken"));return}let r=i.early?.08:.46,o=a-r;if(o<0)return ii(t,e);i.awake||tn(t,e,"awaken"),i.awake=Se((o+t.tick)/.86),ee(e,"parry_l",Math.min(.34,o)),o>=.83&&Tg(t,e,n)}function Bf(t,e,n){let a=e.mind;Ga(e,n),Ce(e,"turn"),a.chain=a.roll=a.sight=null,xt(e,"phaseTurn"),dt(e,"phaseTurn"),mn(e,"phaseTurn",!0),Wa(e,"phaseTurn"),la(e,"phaseTurn",{groundImmediate:!0}),a.read=a.serial,a.targetPhase++,a.targetPhase===2?(a.repeats=Math.min(a.repeats,1),a.habit=0,tu(a),a.form=a.phrase):a.book&&(a.book.recent.length=a.book.steps.length=0),a.routePane=-1,a.recording=a.flying=null,e.solid=e.present=!1,e.stun=e.y=e.trail=0,mt(e,n),tn(t,e,"transition"),a.targetPhase===2&&Rp(t,e,n)}function bk(t,e,n,a){let i=e.mind,r=i.targetPhase===2;if(i.aerial){let s=i.aerial,c=Wp(t,e,n);if(t.result||(s.frame>=s.surface&&jr(e,n,2.35),!c))return;let l=s.reversed&&!s.missed;kg(t,e,n,l?1.65:.32),l&&(e.mind.openUntil=e.clock+1.65);return}let o=se(a/(r?4.7:3.5));if(i.phase=i.targetPhase-1+o,jr(e,n,Math.min(2.35,Math.max(1.35,ae(e,n)+t.tick*3.4))),mt(e,n,.16),a<.62)ee(e,"parry_l",Math.min(.38,a));else{let{dismiss:s,flourish:c}=za,l=a-.62;l<s.end?ee(e,s.clip,l):l<s.end+c.end?ee(e,c.clip,l-s.end):ii(t,e)}if(r&&o>=.39&&!i.moved){i.moved=!0;let s=j(n,e);e.x=n.x+4.8*oe(s+.48),e.z=n.z+4.8*te(s+.48),Be(e,Ct-.2),jr(e,n,3.8)}o>=1&&kg(t,e,n,.32)}function kg(t,e,n,a){let i=e.mind,r=i.targetPhase===2;e.floor=(r&&i.phrase?.length?eu:Gf[i.targetPhase])*e.maxHealth,i.deadline=e.clock+(r?10:13),e.solid=e.present=!0,Ce(e,"hunt"),i.wait=e.clock+a,r?(i.fragmentAt=i.wait,Sg.has(t)&&(i.finalOpener=!0)):i.bladePlan&&(i.bladePlan.next=i.wait),Jt(e),i.resumed=n.clock,n.target=e.id,n.locked=i.locked}var Qr={id:"attack",native:"opening",clip:"combo_attack_01_01",at:.384,length:.62,reach:3.15},ai={id:"attack",native:"quick",clip:"combo_attack_01_02",at:.274,length:.52,reach:3.08},Dn={id:"attack",native:"pursuit",clip:"combo_attack_01_03",at:.19,length:.49,reach:3.68},Ti={id:"attack",native:"sweep",clip:"combo_attack_01_04",at:.268,length:.64,reach:3.48},Of={id:"counter",native:"riposte",clip:"parry_counter_r",at:.2,length:.63,reach:3.6},qa={opening:Qr,quick:ai,pursuit:Dn,sweep:Ti,riposte:Of},qf=t=>!t.frames&&(t.native==="sweep"||t.clip===Ti.clip&&t.halfAngle==null&&t.id!=="trapFinish"),Ef=t=>!t.frames&&(t.native==="pursuit"||t.clip===Dn.clip),Mg=t=>!t.frames&&(t.native==="quick"||t.clip===ai.clip);function Ag(t,e,n){let a=e.frames&&n.reach<=Ai&&!n.bolt?Math.min(2.6,n.travel??e.forwardTravel??0)*.85:0,i=t.kind==="predict"?Math.max(2.95,n.reach):n.reach<=Ai?Math.min(Ai,n.reach+a):n.reach;t.reach=i,t.halfAngle=e.airPursuit?e.halfAngle:i>Ai?ga(1.45,i):e.halfAngle??(qf(e)?1.87:e.id==="sweep"?1.65:Ef(e)?.82:.96)}function bt(t,e,n,a,i,r){let o=e.mind,s=Ef(a),c=!!a.fullLunge,l=o.tactics,u=!o.spar&&!l.bait&&Mg(a)&&(Math.abs(l.drift)>1.85||Math.abs(l.orbit)>1.15),f=s&&l.intent==="cutoff",d=f?l.side*.65:s&&l.crossing?.bias;Ce(e,i==="predict"?"predict":"cast");let{tick:p}=t,h=a.hits??[{frame:Math.round(a.at/p),reach:a.reach,heavy:!!a.heavy}],m=s||qf(a)||c||u,v=!!(a.airborne||a.air),x=o.final&&gg(t,e,a,i),g=x?.lead??a.responseLead??(i==="predict"?1.14:i==="counter"?.48:i==="copy"?.84:m&&!u?.62:l.bait?.39:o.phase===2?.43:.63),y=Math.round(g/p),w=a.frames?.length??Math.ceil(a.length/p),M=!v&&!a.launches&&!a.habitRead&&!a.habitBias&&!f&&!c&&!a.mirrorExit&&(o.combo?.active?.beats>=2&&(a.comboRole||a.lunge||Ef(a))||!!a.adapt&&!!o.adapt?.active?.adjusted),k=v?-9:a.launches||Mg(a)?-11:c?-13:a.mirrorExit?-11:m&&!d||M?-5:-15,z=i==="copy"&&h[0].reach>Ai,P=a.forwardTravel>1?Math.min(3.4,1.86+a.forwardTravel*.55):1.86,b=z?Math.min(8.5,h[0].reach*.85):c?l.flight>1.35||(l.retreatReads??0)>0?2.35:3.05:m&&!u?1.86:l.intent==="withdraw"?2.45:l.bait?1.75:i==="copy"?P:2.07;if(o.cast={move:a,pane:a.pane??-1,delay:y,hits:h,frames:w,index:0,next:0,plant:k,intercept:m,range:b,landed:!1,hitsLanded:0,outcome:null,launched:!1,pivot:M},u&&(o.cast.orbitScale=.65),r?.leadAim!=null&&(o.cast.leadAim=r.leadAim),r?.decision)o.cast.choice=Qi(e,r.decision);else{let T=i==="predict",C=T?null:Jo(a),S=T?"predict":r?.source??(a.adapt?"adapt":a.arena?"arena":a.mindgame?"mindgame":o.combo?.active?"combo":o.final?"final":i==="counter"?"counter":"forced"),_=T?"predict":a.frames?"copy":a.native??C??a.id,L=T?"predict":r?.role??(c?"lunge":a.frames?"mirror":i==="counter"?"counter":S==="combo"||S==="mindgame"||S==="arena"||S==="adapt"?S:C==="sweep"?"sweep":C==="pursuit"?"cutoff":C==="quick"?"pressure":"opener"),A=T?"predictRead":r?.reason??(typeof a.adapt=="string"?a.adapt:typeof a.arena=="string"?a.arena:typeof a.mindgame=="string"?a.mindgame:o.combo?.active?o.combo.stage??"combo":S),R=l.recentNative??[],F=R.at(-1)??null,D=F?R.length>=2&&R[0]===R[1]?2:1:0;o.cast.choice=Qi(e,{tick:e.ticks+(r?.tickOffset??0),exchange:l.exchange,source:S,chosen:_,attackKey:C,role:L,reason:A,seeded:!1,streak:{previousKey:F,runLength:D,capped:!1},context:{gap:At(ae(e,n)),flight:At(l.flight),drift:At(l.drift),orbit:At(l.orbit),pressure:At(l.pressure),whiffs:l.whiffs,retreatReads:l.retreatReads??0,escapes:l.escapes.length,charges:o.duelist.charges,intent:l.intent,rimClear:At(kt(e.x,e.z,j(e,n),t.rules.ring))},eligibleCount:1,eligibleNativeCount:T||a.frames?0:1,alternatives:[],candidates:[{id:_,attackKey:C,role:L,native:!T&&!a.frames,eligible:!0,rejectReason:null,score:1}]})}G0(e,a,i),d&&(o.cast.bias=d),f&&(o.cast.flank=!0,l.escapes.length=0),o.warning={x:e.x,z:e.z,yaw:e.yaw,progress:0,locked:!1,kind:i},x&&Object.assign(o.warning,x.warning),Ag(o.warning,a,h[0]),i==="predict"?(x||(o.cast.site=Cs(e,n,o.cast.pane)),o.cast.triggerStart=(o.recording?.serial?o.recording.start:o.memory.at(-1)?.start)??-1,o.cast.windowStart=e.clock,o.expected=a.id,o.read=o.serial,o.cooldown=e.clock+5,rt(l)):(l.exchange++,a.responseLead&&(o.duelist.answered=l.exchange),a.serial&&(l.lastMove=a.serial),a.pane>=0&&o.phase<2&&o.targetPhase<2&&e.clock>=o.routeAt&&!o.combo?.active&&(o.routePane=a.pane)),tn(t,e,i==="predict"?"predict":"warn",a.id)}function Wf(t,e){let n=e.x-t.x,a=e.z-t.z,i=Math.hypot(n,a);return i<=t.reach&&n*oe(t.yaw)+a*te(t.yaw)>=i*te(t.halfAngle)}function Cg(t,e){t.rules.tier==="hard"&&e.mind.cast.move?.frames&&(e.mind.brokenRead=e.mind.cast.move);let n=e.mind.final?-1:pi(e.mind,e.mind.cast.pane);t.emit("morrow",e,e.x,0,e.z,{cue:"shatter",pane:n,site:e.mind.cast.site}),ti(t,e,1.65)}function zk(t,e,n,a){let i=e.mind,r=i.warning;r.locked=!0,i.recording&&i.recording.start===i.cast.triggerStart&&a<1.25&&(i.cast.windowStart=e.clock);let s=e.clock-(i.cast.windowStart??i.since);r.progress=se(s/1.14);let[c]=Ha;ee(e,c.clip,Math.min(c.end,a));let l=i.recording&&i.recording.serial>i.read&&i.recording.start>(i.cast.triggerStart??-1)&&!_a(i.cast.move,i.recording);(s>=1.14||l)&&Cg(t,e)}function _g(t,e,n){let a=e.mind,i=a.cast,{move:r,delay:o,hits:s,frames:c}=i,l=a.warning,u=i.index++-o,f=s[i.next];if(a.fragment)Af(e,n,u);else if(f){if(!l.locked){if(N0(t,e,n,i,u),l.x=e.x,l.z=e.z,l.yaw=e.yaw,l.locked=u>=i.plant,l.locked&&r.fullLunge&&i.drive==null){let k=kt(l.x,l.z,l.yaw,t.rules.ring);i.drive=Math.min(Zu,k),i.driven=0,l.reach=Math.min(r.reach,i.drive+1.78)}if(l.locked&&r.airPursuit&&i.drive==null&&$2(t,e,n,i,l),l.locked&&!i.adaptOrigin&&(i.adaptOrigin={x:n.x,z:n.z,y:n.y,yaw:l.yaw,inThreat:Wf(l,n),gap:ae(e,n)}),l.locked&&a.arena.active&&!h2(t,e,n,l,f.frame-u))return Ce(e,"hunt"),rt(a.tactics),ii(t,e)}e.yaw=l.yaw;let M=s[i.next-1]?.frame??-o;l.progress=se((u-M)/Math.max(1,f.frame-M))}if(u<0){if(a.fragment)return;if(a.combo?.active&&i.pane>=0&&a.panes[i.pane]?.broken){Ce(e,"hunt"),xt(e,"lostPane",1.2),a.wait=e.clock+.36;return}if(a.adapt?.active&&i.pane>=0&&a.panes[i.pane]?.broken){Mf(t,e,i),Ce(e,"hunt");return}if(r.airPursuit&&e.health<=e.floor){la(e,"threshold",{scheduleLanding:!0}),Ce(e,"hunt");return}if(r.windup)return ee(e,r.windup,(i.index+r.offset)*t.tick);if(r.lunge&&(l.locked||!r.fullLunge))return ee(e,"parry_l",i.index*t.tick);if(zf(t,e,n,i,l,u)||pf(t,e,n,i,l,u))return;if(a.final&&l.locked&&r.frames){sn(e,r);let k=r.frames[0];ee(e,k.clip,k.time,k.loop,k.pitch);return}r.frames&&!a.final&&i.index===Math.round(o*.27)&&tn(t,e,"shed"),r.frames&&!a.final&&i.index===Math.round(o*.77)&&tn(t,e,"forge");let M=r.frames?.[0]?.y??0;if(M>.08&&!r.launches&&!r.airborne){i.startY==null&&(i.startY=e.y);let k=Math.min(o,12);u>=-k&&(e.y=Fe(i.startY,M,Se((u+k)/Math.max(1,k))))}if(l.locked||Math.hypot(a.tactics.vxStep,a.tactics.vzStep)<.2){let k=qf(r)||r.clip===Ti.clip;if(r.frames&&!k&&!i.intercept)return ii(t,e);i.readyAt??=i.index;let z=(i.index-i.readyAt)*t.tick,P=(-u-1)*t.tick,b=k?.045:.12;i.intercept&&P<=b?ee(e,k?"combo_attack_01_03":"skill_04",b-P):ee(e,"parry_l",z)}return}u===0&&tn(t,e,"swing",r.id),r.lunge&&f&&uv(t,e,n,i,l,u);let d=r.frames?.[u];if(d&&!a.fragment){if(sn(e,r),ee(e,d.clip,d.time,d.loop,d.pitch),e.y=d.y,e.trail=d.trail,u>0&&!r.lunge&&(s[0]?.reach??0)<=Ai&&!s[0]?.bolt){let M=r.frames[u-1],z=r.frames[0].yaw??0,P=d.x-M.x,b=d.z-M.z,T=se(P*oe(z)+b*te(z),-.22,.34),C=se(P*te(z)-b*oe(z),-.18,.18);if(Math.abs(T)>1e-4||Math.abs(C)>1e-4){let S=l?.yaw??e.yaw,_=e.x+T*oe(S)+C*te(S),L=e.z+T*te(S)-C*oe(S),A=e.radius+n.radius+.05,R=_-n.x,F=L-n.z,D=Math.hypot(R,F);if(D<A&&D<ae(e,n)){let I=D>.001?ga(R,F):j(n,e);_=n.x+oe(I)*A,L=n.z+te(I)*A}e.x=_,e.z=L,Be(e,t.rules.ring)}}}else!d&&!zf(t,e,n,i,l,u)&&!pf(t,e,n,i,l,u)&&(ee(e,r.clip,u*t.tick),e.trail=Math.abs(u*t.tick-r.at)<.15?1:0);if(f&&u===f.frame){if(i.next++,i.next===s.length&&(a.warning=null),r.slam&&tn(t,e,"slam",r.id),a.fragment){let k=a.fragment.travel;t.emit("morrow",e,l.x+k*oe(l.yaw),0,l.z+k*te(l.yaw),{cue:"release",pane:i.pane,site:i.site})}else if(f.bolt){let k=Math.min(f.reach,ae(e,n));t.emit("bolt",e,l.x+k*oe(l.yaw),1.35,l.z+k*te(l.yaw),{...f.bolt,weapon:r.weapon})}if(!(r.airPursuit==="dash"&&!G2(e,n))&&Wf(l,n)){let k=r.power??(l.kind==="counter"?73:f.heavy?54:43),z=Kv(e,i,f,k),P=Math.round(z*pn[t.rules.tier].power),b=n.action?.id==="guard"?n.clock-n.action.start:1/0,T=an(t,n,{source:e,power:P,parry:!0,clearance:r.airborne||r.air?null:1.48,knockback:r.knockback,launch:r.launch});if(T==="hurt"&&(i.landed=!0,i.hitsLanded++,i.outcome="hit",a.combo?.active&&a.combo.active.hitsLanded++,r.launches&&n.alive&&(i.launched=!0),a.decision&&(a.decision.caught=!0),a.fragment&&n.action?.id==="hurt"&&mt(n,a.fragment)),T==="parried"&&(i.outcome="parried",wv(t,e,n,b),qc(t,e,n,i,f),a.tactics.reversals++,a.final&&a.final.parries++,a.decision))return Ce(e,"hunt"),Jc(t,e);if((T==="evaded"||T==="cleared")&&(i.landed||(i.outcome="evaded"),tn(t,e,"evade")),T==="immune"&&!i.landed&&!i.outcome&&(i.outcome="immune"),qc(t,e,n,i,f),t.result||a.cast!==i)return}else!i.landed&&!i.outcome&&(i.outcome="whiff",qc(t,e,n,i,f));a.warning&&!a.fragment&&Ag(l,r,s[i.next])}let p=!i.move.mirrorExit&&(Qv(t,e,n,i,u,qa)??_2(t,e,n,i,u)??H2(t,e,n,i,u));if(p){if(p.kind==="footwork")return Ce(e,"footwork");if(p.kind==="airPursuit")return Ce(e,"airPursuit");if(p.kind==="cast")return bt(t,e,n,p.move,p.warnKind,p.options??(p.leadAim!=null?{leadAim:p.leadAim}:null))}if(u+1<c)return;let h=!!a.fragment;if(Ce(e,"hunt"),$0(t,e,i,h),i.move.mirrorExit&&!i.landed&&i.outcome!=="parried"&&(a.wait=Math.max(a.wait,e.clock+.45),a.openUntil=Math.max(a.openUntil??0,e.clock+.36)),a.final&&xg(t,e,i)&&a.decision)if(a.decision.caught)Zc(t,e);else return Jc(t,e);if(h)return;let v=!!a.combo?.active,x=!!a.arena?.active,g=!!a.adapt?.active,y=!!a.airPursuit?.active;if(x&&m2(t,e,i),g&&Mf(t,e,i),y){let M=V2(t,e,n,i);if(M?.stage)return Ce(e,M.stage);if(M?.move)return bt(t,e,n,M.move,M.kind,M.options)}let w=jv(t,e,n,i);if(w?.transit){if(Ce(e,"transit"),Tf(e,n,w.transit.entry,w.transit.exit,t))return;Ce(e,"hunt"),xt(e,"transitFailed",1.2)}else if(w?.move)return bt(t,e,n,w.move,w.kind,w.leadAim!=null?{leadAim:w.leadAim}:null);if(!v&&!x&&!g&&!y&&e.y<=.01){let M=!a.chain&&e.y<=.01&&bv(t,e,n,i,qa);if(M?.stage)return Ce(e,M.stage);if(M?.move)return bt(t,e,n,M.move,M.kind)}if(e.y>.01){let M=se(Math.sqrt(e.y/14),.13,.44);a.landing={y:e.y,length:M,since:e.clock},a.wait=Math.max(a.wait,e.clock+M+.16)}else c-s.at(-1).frame<6&&(a.followThrough=e.clock+.16)}function Sk(t,e,n,a){let i=e.mind,r=i.tactics;if(Vt(e,j(e,n),t.tick),a<.27?ee(e,"combo_attack_01_02",Math.min(.14,a)):ee(e,"parry_l",Math.min(.23,a-.27)),a<.49)return;Ce(e,"hunt");let o=Math.max(r.lastGuard,r.lastRoll)>=i.feintAt;r.intent=o?"press":"circle",r.until=i.wait=e.clock+(o?.06:.24)}function Pk(t,e,n){let a=e.mind,i=cv(t,e,n);if(i){if(Ce(e,"hunt"),a.wait=e.clock+(i.rest??0),i.combo){let r=Jv(t,e,n,i.combo,i.blocked,qa);return Jt(e,i.blocked?"withdraw":"press"),r?.move?bt(t,e,n,r.move,r.kind,r.leadAim!=null?{leadAim:r.leadAim}:null):void 0}if(i.mindgame){let r=Mv(t,e,n,i.mindgame,i.blocked,qa);return Jt(e,i.blocked?"withdraw":"press"),r?.stage?Ce(e,r.stage):r?.move?bt(t,e,n,r.move,r.kind):void 0}if(i.arena){let r=d2(t,e,n,i.blocked,qa);return Jt(e,i.blocked?"withdraw":"press"),r?.stage?Ce(e,r.stage):r?.move?bt(t,e,n,r.move,r.kind):void 0}if(i.adapt){let r=A2(t,e,n,i,qa);return Jt(e,i.blocked||i.ward&&!i.met?"withdraw":"press"),r?.stage?Ce(e,r.stage):r?.move?bt(t,e,n,r.move,r.kind,r.leadAim!=null?{leadAim:r.leadAim}:null):void 0}if(Jt(e,i.pursue?"pursue":i.rest>.2?"withdraw":"press",!!i.keepRead,i.carrySpeed??0),i.counter)return bt(t,e,n,{...Of,...i.counter,responseLead:.32},"counter",{source:"counter",reason:"wardRiposte"});if(i.attack){let r=i.attack==="quick"?{...ai,responseLead:.33}:i.attack==="pursuitCut"?Ju:ha(e,n)&&ae(e,n)<=Dn.reach?{...Dn,responseLead:.3}:je,o=i.attack==="pursuitCut"?{source:"closeCarry",reason:"stepCarryLunge"}:{source:"defenseReply",reason:i.attack==="quick"?"stepQuickReply":"stepCloseCut"};bt(t,e,n,r,"strike",o)}}}function Tk(t,e,n,a){let i=e.mind,r=i.tactics;if((i.practiceExecution||i.bladePlan?.practice)&&e.clock<i.wait)return ii(t,e);if(i.final){let S=If(t,e,n,{opening:Qr,sweep:Ti,pursuit:Dn,quick:ai});S&&bt(t,e,n,S.move,S.kind);return}let o=!i.spar&&(i.focus||e.health>e.maxHealth*.1),s=!i.focus&&o&&e.clock>=i.cooldown&&!i.chain&&!i.combo?.active&&!i.mindgame?.active&&!i.arena?.active&&!i.adapt?.active&&!i.airPursuit?.active&&A0(i,n.clock);if(o&&e.clock>=i.wait&&!i.chain&&!i.combo?.active&&!i.mindgame?.active&&!i.arena?.active&&!i.adapt?.active&&!i.airPursuit?.active&&!i.rehearsal){let S=!i.focus&&!i.bladePlan?.pending&&Lf(t,e,n);if(S)return Ce(e,"blades"),rt(r),Rf(t,e,n,S);if(!i.focus&&i.phase===2&&o&&e.clock>=i.fragmentAt){let L=Tp(i);if(L>=0){if(Ce(e,"cast"),rt(r),mt(e,n),sg(t,e,n,L),i.cast?.move){let A=Jo(i.cast.move),R=r.recentNative??[],F=R.at(-1)??null,D=F?R.length>=2&&R[0]===R[1]?2:1:0;i.cast.choice=Qi(e,{tick:e.ticks,exchange:r.exchange,source:"fragment",chosen:"copy",attackKey:A,role:"mirror",reason:"fragmentProjection",seeded:!1,streak:{previousKey:F,runLength:D,capped:!1},context:{gap:At(ae(e,n)),flight:At(r.flight),drift:At(r.drift),orbit:At(r.orbit),pressure:At(r.pressure),whiffs:r.whiffs,retreatReads:r.retreatReads??0,escapes:r.escapes.length,charges:i.duelist.charges,intent:r.intent,rimClear:At(kt(e.x,e.z,j(e,n),t.rules.ring))},eligibleCount:1,eligibleNativeCount:0,alternatives:[],candidates:[{id:"copy",attackKey:A,role:"mirror",native:!1,eligible:!0,rejectReason:null,score:1}]})}return}}let _=!i.focus&&!s&&ya(t,e,n);if(_)return Ce(e,"execution"),Z0(t,e,_);if(i.routePane>=0&&!s&&!i.mirrorPursuit){if(Ce(e,"transit"),Tf(e,n,-1,-1,t)){i.routeAt=e.clock+{easy:16,hard:13,nightmare:10}[t.rules.tier];return}Ce(e,"hunt")}}let c=ae(e,n),l=!!s&&e.clock>=i.wait&&!(i.recording&&!i.recording.serial)&&c<=(s.hits?.[0]?.reach>Ai?Math.min(8.5,s.hits[0].reach*.85):3.2);if(!s&&!i.mirrorPursuit){let S=kv(t,e,n,a);if(S)return Ce(e,S);let _=O2(t,e,n,a);if(_?.stage)return Ce(e,_.stage)}if(!l){let S=sv(t,e,n,a,{defendOnly:!!s||!!i.mirrorPursuit});if(S)return i.chain=null,i.mirrorPursuit=null,xt(e,"defend"),dt(e,"defend"),mn(e,"defend"),Wa(e,"defend"),la(e,"defend",{groundImmediate:!0}),Ce(e,S)}let u=t2(t,e,n);if(u)return u.stage==="footwork"?Ce(e,"footwork"):u.move?bt(t,e,n,u.move,u.kind):void 0;let f=og(t,e,n);if(f)return f.move?bt(t,e,n,f.move,f.kind,f.options):void 0;if(!s&&i.mindgame?.respectPending){let S=tf(t,e,n,a,qa);if(S){if(S.stage)return Ce(e,S.stage);if(S.move)return bt(t,e,n,S.move,S.kind)}}let d=i.memory.findLast(S=>vt(i,S)),p=i.chain??(d?.serial!==r.lastMove?d:null),h=p?.hits?.[0]?.reach,m=V0(t,e,n,c),v=!m&&!i.spar&&c>4.05&&h>Ai&&c<=h;if(!s&&!i.chain&&!v&&c<=3.55&&e.clock>=i.wait){let S=bc(t,e,Qr,Ti,Dn,ai),_=kf(t,e,n,S,qa);if(_){if(_.stage)return Ce(e,_.stage);if(_.move)return bt(t,e,n,_.move,_.kind,_.leadAim!=null?{leadAim:_.leadAim}:null)}}if(!s){let S=tf(t,e,n,a,qa);if(S){if(S.stage)return Ce(e,S.stage);if(S.move)return bt(t,e,n,S.move,S.kind)}let _=s2(t,e,n,a);if(_){if(_.stage)return Ce(e,_.stage);if(_.move)return bt(t,e,n,_.move,_.kind)}}if(!s&&!Mc(t,e,n)){let S=Zv(t,e,n,qa);if(S){if(S.stage==="footwork")return Ce(e,"footwork");if(S.move)return bt(t,e,n,S.move,S.kind)}}if(!kc(t,e,n,c,v?h:0,a)||!i.memory.length&&i.recording?.hits.length||s&&i.recording&&!i.recording.serial)return;if(s)return bt(t,e,n,s,"predict");let x=i.chain?null:Nu(t,e,n,{opening:Qr,sweep:Ti,pursuit:Dn,quick:ai,pursuitCut:Ju,shot:v,reply:p}),g=i.chain??(v?p:x.move),y=r.recentNative??[],w=!i.spar&&y.length>=2&&y[0]===y[1]?[ai,Ti,Dn,Qr].filter(S=>S.native!==y[0]):[ai,Ti,Dn,Qr],M=w[ln(t.state.seed,r.exchange,"fallback",w.length)],k=i.panes.find(S=>S.move&&!S.broken&&vt(i,S.move))?.move??null,z=i.spar&&g.frames?c>2.65?Dn:ai:vt(i,g)?g:k&&r.exchange%2===0?k:M;if(!i.chain&&!v){let S=kf(t,e,n,z,qa);if(S){if(S.stage)return Ce(e,S.stage);if(S.move)return bt(t,e,n,S.move,S.kind,S.leadAim!=null?{leadAim:S.leadAim}:null)}}if(i.spar&&!i.chain&&!v&&!r.bait&&r.intent==="pursue"&&(m||!z.frames)&&c>2.85&&c<=4.05&&Math.abs(r.drift)<1.9&&r.flight<1.3)return bt(t,e,n,je,"strike",{source:"spar",reason:"sparCloseCut"});if(Mc(t,e,n)){x?.decision&&Qi(e,{...x.decision,source:"feint",chosen:"feint",attackKey:null,role:"delay",reason:r.guards>.36||r.rolls>.38||r.reversals>=2?"feintHabit":"feintTempo"}),Ce(e,"feint"),rt(r),r.feinted=r.exchange,r.bait=!0,i.feintAt=e.clock,tn(t,e,"feint");return}let P=i.chain;i.chain=null;let b=z;if(o&&!P&&i.phase===2&&i.memory.length>1&&r.exchange%2===1){let S=_=>vt(i,_)&&_.pane!==b.pane;i.chain=i.memory.findLast(_=>S(_)&&_.outcome==="hit")??i.memory.findLast(S)}let T=x&&b===x.move?x.decision:null,C=T?{decision:T}:P&&b===P?{source:"chain",reason:"phaseChainCopy"}:v&&b===p?{source:"rangedReply",reason:"rangedCopyReply"}:i.spar&&g?.frames?{source:"spar",reason:"sparNativeOverride"}:b===k?{source:"fallback",reason:"brokenPaneSwap"}:{source:"fallback",reason:"brokenPaneFallback"};bt(t,e,n,b,b.frames?"copy":"strike",C)}function bg(t,e,n){let a=e.mind;ts(e),Ce(e,"perfect"),rt(a.tactics),a.followThrough=0,r1(t,e,n)}function Ak(t,e,n){let a=e.mind;Ce(e,"hunt"),jr(e,n,1.65),mt(e,n),a.resumed=n.clock,a.openUntil=a.wait=e.clock+zo,a.deadline=Math.max(a.deadline,a.wait+.9),a.fragmentAt=a.wait+1.2,e.floor=a.splits<2?Gf[2]*e.maxHealth:ni,Jt(e,"withdraw")}function Qc(t){let e=t.mind,n=(t.clock-e.landing.since)/e.landing.length;t.y=e.landing.y*(1-se(n)**2),ee(t,n>.72?"attack_air_to_floor_02_end":"attack_air_to_floor_02_loop",n>.72?(n-.72)*e.landing.length:n*e.landing.length),n>=1&&(e.landing=null)}function Ck(t,e,n){let a=e.mind;if(n.ultimate)return;a.decision||(n.held=!1,n.opacity=1,e.stun=e.y=a.followThrough=0,a.chain=a.landing=null,xt(e,"decision"),dt(e,"decision"),mn(e,"decision",!0),Wa(e,"decision"),la(e,"decision",{groundImmediate:!0}),Ga(e,n),sn(e),Ce(e,"decision"),rt(a.tactics),a.final||Df(e),Jr(e),wg(e,n));let i=a.decision;if((i.stage==="return"||i.stage==="opening"||i.stage==="challenge"&&!a.cast)&&sn(e,n),!e.present){let o=yg(t,e,n);i.stage==="return"&&jr(e,n,2.55),o&&(Ce(e,"hunt"),Zc(t,e));return}if(a.landing)return Qc(e);if(i.stage==="opening"){mt(e,n,.15),St(e,Ft.weapons.get(e.weapon).idle,t.tick),e.clock>=a.openUntil&&Zc(t,e);return}if(Vu(t,e,n),a.cast)return _g(t,e,n);let r=If(t,e,n);r&&bt(t,e,n,r.move,r.kind)}var _k={step(t,e){let n=e.mind,a=t.unit("p1"),i=e.clock-n.since;if(t.flashes.fade(e,t.tick*6.8),e.trail=0,!t.result&&e.health<=ni&&Pg(t,e))return Ck(t,e,a);if((e.clock>=n.followThrough||n.stage!=="hunt"||e.health<=e.floor)&&sn(e),t.result==="战败")return ju(e,i);if(t.result||e.health<=ni)return ii(t,e);for(let o of n.panes)o.move&&(o.age+=t.tick);if(o2(t,e,a),n.awake<1||n.stage==="awaken")return Mk(t,e,a,i);if(n.stage==="turn")return bk(t,e,a,i);if(!n.focus&&mg(e,t.rules.tier)&&(xt(e,"final"),dt(e,"final"),mn(e,"final",!0),Wa(e,"final"),la(e,"final",{groundImmediate:!0}),Df(e,n.splits===1)),n.final&&vg(t,e),n.future){uh(t,e,a)&&Bf(t,e,a);return}if(n.split){z0(t,e,a),!n.split&&n.bladePlan?.pending&&!di(n)&&(n.bladePlan.pending=!1,e.floor=is[1]*e.maxHealth),!n.split&&n.stage==="split"&&(Ce(e,"hunt"),Jt(e,"press"));return}if(a.ultimate){e.stun>0&&(e.stun=Math.max(0,e.stun-t.tick)),(n.airPursuit?.active||n.cast?.move?.airPursuit)&&(la(e,"ultimate",{cooldown:bf(t.rules.tier)}),e.y>0&&(n.airPursuit.ultDrop=!0)),e.y>0&&!n.aerial&&(n.airPursuit?.ultDrop||n.stage==="stunned")&&(e.y=Math.max(0,e.y-t.tick*9.5),e.y<=0&&n.airPursuit&&(n.airPursuit.ultDrop=!1)),n.tactics.sample=null,n.ultHeld=!0;return}if(n.ultHeld){if(n.ultHeld=!1,n.tactics.sample=null,n.airPursuit?.ultDrop&&(n.airPursuit.ultDrop=!1,e.y>.01&&!n.landing)){let o=se(Math.sqrt(e.y/14),.13,.4);n.landing={y:e.y,length:o,since:e.clock},n.wait=Math.max(n.wait,e.clock+o+.14)}if(e.stun>0){let o=t.rules.tier==="easy"?.72:.42;e.stun=e.stunLength=Math.min(e.stun,o),n.since=e.clock}else n.stage==="stunned"&&(Ce(e,"hunt"),n.wait=e.clock+.24,Jt(e,"withdraw"))}if(n.perfect){o1(t,e,a)&&Ak(t,e,a);return}if(n.stage==="record"){mt(e,a,.18),ii(t,e);let o=[n.recording,n.flying].some(s=>s&&s.frames[0].tick<=Gi);return t.state.frame>=Gi&&n.book.best.length&&!o?(tu(n),bg(t,e,a)):void 0}if(n.blades){let o=n.blades.theft;if((!o||o.broken)&&(e.health<=e.floor||n.splits<n.phase&&e.clock>=n.deadline))e.y=0,sn(e),n.bladePlan&&(n.bladePlan.next=Math.max(n.bladePlan.next,e.clock+4.5)),Ce(e,"hunt");else{let s=hg(t,e,a);s&&(Ce(e,"hunt"),sn(e),s.landed?(n.wait=e.clock+s.wait,Jt(e,"press")):ti(t,e,s.opening));return}}if(n.execution){let o=n.execution;if(e.health<=e.floor&&!a.held&&o.stage!=="recover")Ce(e,"hunt");else{let s=tv(t,e,a);s!==void 0&&(Ce(e,"hunt"),n.wait=e.clock+s,Jt(e,o.reversed||o.stage==="miss"?"withdraw":"press"));return}}Vu(t,e,a),Xv(t,e,a);let r=R0(t,e,a);if(yv(t,e,a,r),S2(t,e),W2(t,e,a),n.landing||n.stage==="hunt"&&n.airPursuit?.active&&(la(e,"staleHunt",{scheduleLanding:!0}),n.landing))return Qc(e);if(n.stage==="hunt"&&e.y>.01){let o=se(Math.sqrt(e.y/14),.13,.44);return n.landing={y:e.y,length:o,since:e.clock},Qc(e)}if(n.transit&&e.present&&e.health<=e.floor&&(Ga(e,a),xt(e,"threshold"),Ce(e,"hunt")),n.transit&&n.transit.stage==="run"&&(!en(n,n.transit.entry)||!en(n,n.transit.exit))&&(Ga(e,a),xt(e,"lostPane",1.2),Ce(e,"hunt")),n.transit){let o=n.transit;if(ig(t,e,a)){if(Ga(e,a),Ce(e,"hunt"),sn(e),o.aborted){o.aborted==="blocked"?(xt(e,"transitBlocked",1.2),rt(n.tactics),n.wait=e.clock+.42,Jt(e,"withdraw")):o.aborted==="lostPane"?(xt(e,"lostPane",1.2),rt(n.tactics),n.wait=e.clock+.28,Jt(e,"withdraw")):xt(e,o.aborted);return}let s=e2(t,e,a);if(s?.move)return Jt(e,"press"),bt(t,e,a,s.move,s.kind);if(s?.chase){n.wait=e.clock+.05,Jt(e,"press");return}let c=rg(t,e,a,o);if(c?.move)return Jt(e,"press"),bt(t,e,a,c.move,c.kind,c.options);if(c?.pursue){n.wait=e.clock,Jt(e,"pursue",!0);return}n.wait=e.clock+.17,Jt(e,"press")}return}if(n.stage==="cast")return _g(t,e,a);if(!n.focus){if(n.phase===2&&n.phrase?.length&&e.health<=e.floor)return bg(t,e,a);if(n.splits<n.phase&&(e.health<=e.floor||e.clock>=n.deadline)){ts(e),Ce(e,"split");let o=n.bladePlan;return n.phase===1&&o?.stolen&&o.crossed&&!o.combined&&di(n)?(o.pending=!0,e.floor=.46*e.maxHealth):(n.phase!==2||!n.phrase?.length)&&(e.floor=Math.max(ni,is[n.targetPhase]*e.maxHealth)),n.book&&(n.book.recent.length=n.book.steps.length=0),b0(t,e,a)}if(n.bladePlan?.pending&&e.health<=e.floor&&e.stun<=0){let o=n.bladePlan;if(o.pending=!1,e.floor=is[1]*e.maxHealth,di(n)){o.next=e.clock;let s=Lf(t,e,a);if(s?.lanes.length)return Ce(e,"blades"),rt(n.tactics),Rf(t,e,a,s)}}if(e.health<=e.floor&&e.floor>0&&!n.bladePlan?.pending)return n.locked=a.locked,n.phase===1?(Ce(e,"future"),lh(t,e,a)):Bf(t,e,a)}if(e.clock<n.openUntil&&!e.stun)return rt(n.tactics),mt(e,a,.2),ii(t,e);if(n.stage==="feint")return Sk(t,e,a,i);if(n.stage==="mindgame"){let o=zv(t,e,a,r,qa);o?.stage?Ce(e,o.stage):o?.move&&bt(t,e,a,o.move,o.kind,{source:"mindgame"});return}if(n.stage==="arena"){let o=f2(t,e,a,qa);o?.stage?Ce(e,o.stage):o?.move&&bt(t,e,a,o.move,o.kind);return}if(n.stage==="adapt"){let o=T2(t,e,a,qa);o?.stage?Ce(e,o.stage):o?.move&&bt(t,e,a,o.move,o.kind,o.leadAim!=null?{leadAim:o.leadAim}:null);return}if(n.stage==="airPursuit"){let o=U2(t,e,a);o?.stage?Ce(e,o.stage):o?.move&&bt(t,e,a,o.move,o.kind,o.options);return}if(n.stage==="predict")return zk(t,e,a,i);if(e.stun>0){if(e.stun=Math.max(0,e.stun-t.tick),e.y>0&&(e.y=Math.max(0,e.y-t.tick*9.5)),vv(t,e,i),!e.stun){if(e.y>.01){let s=se(Math.sqrt(e.y/14),.13,.44);n.landing={y:e.y,length:s,since:e.clock}}Ce(e,"hunt");let o=n.tactics.reversals>1&&n.tactics.reversals%2===0;n.wait=e.clock+(o?.29:.44),Jt(e,o?"press":"withdraw")}return}if(e.clock<n.followThrough){ee(e,e.clip,e.time+t.tick),e.trail=n.followThrough-e.clock>.16?1:0;return}if(n.duelist.active)return Pk(t,e,a);Tk(t,e,a,r)},interrupt:ti,restrain(t,e,n){e.x=n.x,e.z=n.z,ee(e,"hit_combat_f",n.time%n.cycle)},absorb(t,e,n,a){let i=e.mind;if(i.decision)return i.decision.stage!=="opening"||a<=0?null:(i.decision.passed=!0,a);let r=n.action??n,o=n.action?i.marker:i.shotMarker;function s(p){let h=Math.min(p*e.armor,Math.max(0,e.health-e.floor));return o&&(o.landed=!0,o.damage=(o.damage??0)+h),h>0&&n.action?.id!=="guard"&&n.action?.id!=="counter"&&z2(t,e),p}let c=i.flying?.start===r.start?i.flying:i.recording;if(c?.outcome==="blocked"&&c.start===r.start)return null;if(e.clock<i.openUntil||i.execution?.stage==="miss"||i.execution?.stage==="recover"&&i.execution.reversed)return s(a*1.25);if(i.stage==="feint")return i.tactics.bait=!1,ti(t,e,.62),s(a*1.25);if(lv(t,e,n,o))return o.defended=!0,dd;if(i.mindgame?.active){i.mindgame.active.struck=!0;let p=i.mindgame.active;if(i.stage==="mindgame"&&(p.kind==="signature"&&p.stage==="hold"||p.kind==="falseVuln"&&p.stage==="lure"))return ti(t,e,p.kind==="signature"?.72:.62),s(a*1.25);if(i.stage==="mindgame"&&p.kind==="intimidate")return ti(t,e,.58),s(a*1.25)}if(i.arena?.active&&(i.arena.active.struck=!0),i.adapt?.active&&(i.adapt.active.struck=!0,i.stage==="adapt"))return ti(t,e,.62),s(a*1.25);let l=N2(t,e,n,a);if(l)return ti(t,e,l.interruptSeconds),s(a*l.bonus);let u=ng(t,e,n,a,o);if(u)return ti(t,e,u.interruptSeconds),s(a*u.bonus);if(i.stage!=="predict")return s(e.stun?a*1.25:a);if(!n.action&&i.flying&&i.flying.start<=(i.cast?.triggerStart??-1)||c?.serial===i.read&&c.start===r.start||c&&c.start===i.cast?.triggerStart)return s(a);let d=c?.start===r.start;return _a(i.cast.move,d?c:r,n.weapon)&&Wf(i.warning,n)?(d&&(c.outcome="blocked"),tn(t,e,"caught",i.expected),bt(t,e,n,Of,"counter",{source:"counter",reason:"caughtPredict",tickOffset:e.hitstop>0?0:1}),null):(Cg(t,e),s(a*1.25))},finish(t,e){sn(e);let n=t.unit("p1");n.held=!1,n.opacity=e.mind.future?.stage==="fall"?0:1,e.mind.transit&&(Ga(e,n),Be(e,t.rules.ring)),e.mind.aerial=null,xt(e,"finish"),dt(e,"finish"),mn(e,"finish",!0),Wa(e,"finish"),la(e,"finish",{groundImmediate:!0}),Ce(e,"end"),e.y=e.trail=0,e.mind.future&&(e.opacity=0),e.stun=0,mt(e,n),t.result==="战败"?ju(e,0):ee(e,Ve.idle,0,!0),tn(t,e,t.result==="胜利"?"win":t.result==="战败"?"loss":"timeout")}},Lk={...Ri,finish(t,e){Ri.finish(t,e),t.result==="Timeout"&&(e.ultimate=null,e.staged=!1)},attackMarker(t,e,n,a,i){let r=t.unit("morrow").mind;if(r.aerial)return Dp(r.aerial,e,i);if(r.split||r.future||r.perfect||r.stage==="turn")return;if(i===e.projectile){r.shotMarker={reach:n,heavy:a==="heavy",landed:!1,...qu(e,i,n,a)};return}if(!Br(e.action))return;r.blades&&pg(t,t.unit("morrow"),e,n);let o=r.marker??={reach:0,heavy:!1,landed:!1};o.reach=Math.max(o.reach,n??t.rules.ring*2),o.heavy||=a==="heavy",Object.assign(o,qu(e,i,n,a))},permits(t,e,n){let{execution:a,future:i,split:r,blades:o,aerial:s,perfect:c,decision:l,stage:u}=t.unit("morrow").mind;return s?Fp(s,n):(o||c||l||u==="record")&&n==="ult"?!1:e.held?Ku(e,a,n):i?n==="roll"||n==="jump"||n==="dash":!r||n!=="ult"&&n!=="sky"},command(t,e,n){if(e.held){let r=t.unit("morrow").mind.execution;if(r?.stage==="recover"&&!r.reversed?ev(t,e,r,n):e.pressed.dodge=!!n?.dodge,r&&!r.reversed&&(r.stage==="launch"||r.stage==="through")){let o=(n?.x||0)*te(r.exit.yaw)-(n?.z||0)*oe(r.exit.yaw);Math.abs(o)>.15&&(r.steer=se(o,-1,1))}return}let a=e.queue;Ri.command(t,e,n);let i=t.unit("morrow").mind.split;i&&e.queue!==a&&e.queue?.id==="guard"&&(e.queue.lane=Gu(i.yaw,n))},step(t,e,n){let a=e.queue?.lane,i=t.unit("morrow"),r=i.mind;if(r.marker=r.shotMarker=null,r.aerial)return Ep(t,e,n,i);if(Ri.step(t,e,n),!(t.result||r.perfect||r.future||r.stage==="turn"||r.transit&&!i.present)){if(e.held)return Go(t,i,e);if(k0(r,i,e),r.side&&r.repeats>=2&&(r.habit=r.side),!r.split)return Go(t,i,e);e.action?.id==="guard"&&(e.action.lane??=a??1,mt(e,r.split.points[e.action.lane]))}}};function Lg({seed:t=1,stage:e="arena",tier:n="easy",start:a,image:i,approach:r,primary:o=Ve.id,secondary:s=null}={}){let c=e==="blades",l=(n==="easy"||n==="hard")&&(e==="arena"||e==="pursuit"||e==="return"||e==="duel"),u=hp({perfectWindows:Object.freeze({nodachi:.12,gunner:.12,"gun-sword":.17}),tier:n,ring:Ct,startEnergy:c?1:0,parryWindow:pn[n].guard/60+1e-9,jumpCancel:!0}),f=new up({seed:t,rules:u,content:Ft,arena:ld({fighter:Ct}),judge:kk,engaged:!0});l&&Sg.add(f),f.drive("fighter",Lk).drive("morrow",_k);let d=e==="pursuit"&&n==="hard"||e==="return"&&n==="nightmare",p=e==="reflection",h=e==="perfect",m=e==="execution",v=e==="future",x=e==="aerial"&&n!=="easy",g=e==="final",y=e==="verdict",w=e==="spar",M=e==="focus",k=e==="duel"||M||w||g||p||m||v||y||c||x||h,z=f.add("p1",{driver:"fighter",seat:0,x:a?.x??0,z:a?.z??(k?2.75:6.1),yaw:a?.yaw??st,health:246,loadout:[o,s]});Be(z,Ct);let P=f.add("morrow",{driver:"morrow",team:"foe",kind:"enemy",x:p||d?0:i?.x??1.95,z:d?0:i?.z??-z.z,health:pn[n].hp,glare:.52});if(sn(P,k||d?null:z),P.floor=w||M?ni:P.maxHealth*is[0],P.present=!1,P.mind={spar:w,...M&&{focus:!0},duelist:nv(n),combo:Yv(o),mindgame:xv(),arena:i2(),adapt:M2(),airPursuit:E2(),sight:null,stage:"mirror",final:null,decision:null,verdict:y,rehearsal:g,since:0,phase:0,targetPhase:0,awake:0,still:0,lastX:z.x,lastZ:z.z,wait:0,cooldown:0,serial:0,read:0,resumed:-1,memory:[],recording:null,flying:null,marker:null,shotMarker:null,broken:0,book:t1(),phrase:null,perfect:null,habit:0,openUntil:0,reserveUltimate:!0,blades:null,bladePlan:w||M?null:{next:c?0:e==="duel"||m?5:1.45,practice:c,stolen:!1,crossed:!1},panes:Pp(),nextPane:0,fragment:null,fragmentAt:0,transit:null,routePane:-1,routeAt:0,mirrorPursuit:null,aerial:null,future:null,execution:null,executionAt:m?0:5.5,practiceExecution:m,cast:null,warning:null,expected:null,chain:null,choice:null,choices:[],tactics:W0(t),feintAt:-1,landing:null,ultHeld:!1,followThrough:0,splits:0,split:null,splitParried:!1,escapeLane:null,deadline:0,roll:null,side:0,repeats:0},Be(P,Ct),P.yaw=st-z.yaw,ee(P,Ft.weapons.get(P.weapon).idle,0,!0),(k||d)&&Tg(f,P,z,d?r:null),c&&(P.mind.wait=2.4),m&&(P.mind.wait=.8),(p||v||x)&&(P.mind.phase=P.mind.targetPhase=1,P.health=P.floor=P.maxHealth*Gf[1]),(v||x)&&(P.mind.splits=1,P.health=P.floor=P.maxHealth*is[1]),x&&(P.mind.locked=z.locked,Bf(f,P,z)),h&&(Ce(P,"record"),P.mind.phase=P.mind.targetPhase=2,P.mind.splits=2,P.health=P.maxHealth*.35,P.floor=P.maxHealth*eu),g){let b=P.mind;b.phase=b.targetPhase=b.splits=2,P.floor=ni,P.health=P.maxHealth*.1+{easy:29,hard:31.6,nightmare:34.2}[n],b.wait=2.35,b.bladePlan=null}return y&&(P.mind.phase=P.mind.targetPhase=P.mind.splits=2,P.floor=ni,P.health=ni+1,P.mind.wait=3),f}function Rg(t){let e=0;function n(a){if(a<=0)return 0;e+=a;let i=Math.max(0,Math.floor((e+.002+1e-9)/t));return e-=i*t,i}return Object.defineProperty(n,"alpha",{get:()=>Math.max(0,Math.min(1,e/t))}),n}function Fg(){let t,e,n=0,a=0,i=-2,r=0,o=0;function s(c,l=0){t=c,e=l}return(c,l,u,f,d)=>{c.fullBodyAccent=!1;let{stage:p,tactics:h,cast:m,mindgame:v}=l.mind,x=c.footwork;if(!(p==="hunt"||p==="arena"||p==="cast"&&m&&!m.move?.frames&&m.index<=m.delay||p==="mindgame"&&v.active?.kind==="respect")||!x?.full||c.weapon!==Ve.id||c.dashing)return;i!==l.ticks-1&&(t=null,n=a=0),i=l.ticks;let y=((c.x-u.x)*Math.sin(c.yaw)+(c.z-u.z)*Math.cos(c.yaw))/f,w=h.intent==="withdraw"||h.intent==="watch"||h.intent==="study"||h.intent==="circle",M=y<-.4&&(h.intent==="withdraw"||p==="mindgame"||d<3.2&&(w||p==="arena")),k=ot(u.yaw,c.yaw);a=d<1.1?a*.92+k:0;let z=t==="brace_walk";t&&(e+=f,(z?!M:e>=za[t].end||d>2)&&(t=null)),M?t!=="brace_walk"&&s("brace_walk"):z&&d<1.2?s("settle",.55):d<=1.8&&n>=2.65&&l.clock>=r?(n>=4.45?s("sprint_stop",.567):s("brake",1),r=l.clock+1.1,n=0):Math.abs(a)>=.58&&l.clock>=o&&(s(a>0?"turn_l":"turn_r"),o=l.clock+1.1,a=0),n=M||d<.35?0:Math.max(d,n-3.6*f),t&&(c.clip=za[t].clip,c.loop=t==="brace_walk",c.time=e,x.full=!1,c.fullBodyAccent=t!=="brace_walk")}}function Rk(t,e){let n=0,a=t.length;for(;a-n>1;){let i=n+a>>1;t[i].tick<=e?n=i:a=i}return t[n]}function Fk(t,e,n){let{move:a,lane:i}=e,r=a.frames[a.hits[0].frame],o=La(a)+n-e.at,s=o<a.frames[0].tick&&a.lead.length?a.lead:a.frames,c=Rk(s,o),l=i.yaw-r.yaw,u=c.x-r.x,f=c.z-r.z,d=1/Math.max(1,Math.hypot(u,f)/1.76),h=.48+(a.hits[0].reach>6?0:K.smoothstep(n,e.lock,e.at))*Math.max(0,i.travel-1.91);t.x=i.x+Math.sin(i.yaw)*h+(u*Math.cos(l)+f*Math.sin(l))*d,t.z=i.z+Math.cos(i.yaw)*h+(f*Math.cos(l)-u*Math.sin(l))*d,t.y=c.y,t.yaw=t.displayYaw=c.yaw+l,t.weapon=c.weapon,t.secondary=c.secondary,t.clip=c.clip,t.pitch=c.pitch,t.time=c.time,t.loop=c.loop,t.trail=c.trail,t.flash=(n>=e.lock?.21:0)+.32*(1-K.smoothstep(n-e.pulse,0,8)),t.opacity=.94*K.smoothstep(n,e.show,e.show+12)*(1-K.smoothstep(n,e.until+2,e.until+18))}function Dg(t,e){for(let n of e.beats){if(n.trap||n.broken||e.frame<n.show||e.frame>=n.until+18)continue;if(e.easy){let i=e.beats[n.index-1],r=e.beats[n.index+1];if(i&&!i.broken&&e.frame<=i.until||r&&!r.broken&&e.frame>n.until&&e.frame>=r.show)continue}let a=t.copies[e.easy?0:n.index];Fk(a,n,e.frame),t.actors.push(a)}}var Dk=new Set(["arena","pursuit","return","duel"]),rs=class extends pp{visualTime=0;stance={};movement=Fg();boss=Object.assign(Gn(2,"hero",0,0,0),{rival:!0});copies=[3,4,7].map(e=>Object.assign(Gn(e,"hero",0,0,0),{rival:!0,echo:!0,previewTarget:!0,weapon:Ve.id,loop:!1}));borrowed=[5,6].map(e=>Object.assign(Gn(e,"hero",0,0,0),{rival:!0,echo:!0,previewTarget:!0}));#s=null;#a=null;#c=null;#n=null;#r=!1;#l=new WeakMap;#p=0;#e=0;#t=-999;#u=!1;#o(e){if(!e)return null;if(e.serial!=null)return e.serial;let n=this.#l.get(e);return n==null&&(n=++this.#p,this.#l.set(e,n)),n}constructor(e,n,a,i){super();let r={stage:a,...i}.stage;this.#u=!Dk.has(r===void 0?"arena":r);let o=Lg({start:e,image:n,stage:a,...i});this.dueTicks=Rg(o.tick),this.attach(o,o.unit("p1")),this.foe=o.unit("morrow"),this.boss.previewTarget=!0,this.boss.bladeFloor=.012,this.actors=[this.hero,this.boss],this.rival={unit:this.foe,actor:this.boss},this.sync()}get practiceDrill(){return this.#u}get result(){return this.combat.result}sync(){let e=this.events.length,n=this.reflect(this.rival),a=this.foe.mind.recording?.outcome==="blocked",i=!1,r=!1;for(let d=e;d<this.events.length;d++){let p=this.events[d];p.kind==="morrow"&&(p.cue==="deflect"?i=r=!0:p.cue==="brace"||p.cue==="turnblade"?r=!0:(p.cue==="slam"||p.cue==="airLand"||p.cue==="airCrash"||p.cue==="step"&&(p.pane>=0||p.move==="evasiveLand"||p.landing))&&(this.#t=this.combat.state.frame,this.#e=0))}for(let d=this.events.length-1;d>=e;d--){let p=this.events[d];if(!(p.actor===this.boss||p.damage>0||!(a||r)&&p.damage!==0)){if(p.kind==="bolt"&&i){p.impactScale=0;continue}(p.kind==="hit"||p.kind==="heavy"||p.kind==="bolt")&&this.events.splice(d,1)}}this.actors.length=2;let{split:o,fragment:s,future:c,blades:l}=this.foe.mind;this.foe.mind.perfect&&Dg(this,this.foe.mind.perfect);let u=l?.echo;if(u&&!u.broken&&l.time<u.at+.34){let{move:d,x:p,z:h,yaw:m}=u,v=l.time-u.at,x=d.hits[0].frame+Math.round(v/this.combat.tick),g=d.frames[Math.max(0,Math.min(x,d.frames.length-1))],y=this.copies[0];Object.assign(y,g,{x:p,z:h,yaw:m,displayYaw:m,flash:.15,weapon:d.weapon,secondary:d.secondary,opacity:.72*Math.min(1,l.time*4,(.34-v)*3)}),this.actors.push(y)}let f=l?.theft;if(f&&!f.broken){let{move:d}=f,p=d.frames[f.index-f.delay]?.doubles;if(p){let h=this.foe.yaw-d.origin.yaw,m=Math.cos(h),v=Math.sin(h);for(let x=0;x<p.length;x++){let g=p[x];if(!g.clip||g.opacity<.001)continue;let y=this.borrowed[x];Object.assign(y,g,{x:f.x+m*g.x+v*g.z,z:f.z+m*g.z-v*g.x,yaw:g.yaw+h,displayYaw:g.yaw+h,opacity:.72*g.opacity}),this.actors.push(y)}}}if(c?.stage==="preview"){let{site:d,twin:p}=c.steps[c.index];for(let h=0;h<(p?2:1);h++){let{x:m,z:v,yaw:x}=h?p:d,g=this.copies[h],y=c.progress;Object.assign(g,{x:m,z:v,yaw:x,displayYaw:x,y:gu,clip:h?"combo_attack_01_03":"attack_up_floor_to_air_02",time:Math.min(h?.19:.366,y*c.duration*this.combat.tick),weapon:Ve.id,secondary:null,pitch:0,flash:h?0:.095,trail:0,opacity:Math.min(1,y*9,(1-y)*9),loop:!1}),this.actors.push(g)}}if(s){let d=this.copies[0];Object.assign(d,s.echo,{displayYaw:s.yaw,flash:.28}),this.actors.push(d)}if(o&&o.stage!=="vanish")for(let d=0,p=0;d<3;d++){if(d===o.real||o.points[d].spent)continue;let h=this.copies[p++],{x:m,y:v,z:x,yaw:g,clip:y,time:w,trail:M}=o.points[d];Object.assign(h,{x:m,y:v,z:x,yaw:g,clip:y,time:w,trail:M,displayYaw:g,weapon:Ve.id,secondary:null,pitch:0,flash:0,opacity:1,loop:!1}),this.actors.push(h)}this.actors.push(...n),dp(this.boss,this.foe),this.boss.flash=this.combat.flashes.of(this.foe),this.boss.hp=this.foe.health/this.foe.maxHealth}placeGuards(){let{base:e,tip:n}=this.boss;for(let a=0;a<this.events.length;a++){let i=this.events[a];if(!(i.kind!=="morrow"||i.cue!=="brace"&&i.cue!=="deflect"&&i.cue!=="turnblade")){if(e&&n&&this.foe.mind.stage==="ward"){let r=e.x+.36*(n.x-e.x),o=e.y+.36*(n.y-e.y),s=e.z+.36*(n.z-e.z);Math.hypot(i.x-r,i.y-o,i.z-s)<.88&&Object.assign(i,{x:r,y:o,z:s})}if(i.cue==="deflect")for(let r=a+1;r<this.events.length;r++){let o=this.events[r];if(o.kind==="morrow"&&o.cue==="deflect")break;if(o.kind==="bolt"&&o.impactScale===0&&!o._placed){Object.assign(o,{x:i.x,y:i.y,z:i.z}),o._placed=!0;break}}}}}plantRival(e){let{boss:n,foe:a,stance:i,combat:r}=this,{stage:o,cast:s,split:c,transit:l,fragment:u,execution:f}=a.mind,d=n.footwork?.phase??0,p=Math.hypot(n.x-e.x,n.z-e.z),h=p>.5,m=!!r.result||this.charging||a.held||a.stun>0||a.y>.05||o==="footwork"||o==="ward"||o==="turn"||o==="perfect"||o==="blades"||!!c||!!u||h||!!f&&f.stage!=="windup"||!!l&&l.stage!=="run"||!!s?.move?.lunge||!!s?.move?.frames&&s.index>s.delay;if(!Li(n,i,Ps(n.weapon),e,r.tick,{held:m}))return;this.movement(n,a,e,r.tick,p/r.tick);let v=f?.stage==="windup"||o==="cast"&&s&&s.index-s.delay<=s.plant+1;if(!a.alive||!a.present||a.hitstop||o!=="hunt"&&o!=="mindgame"&&o!=="arena"&&!v&&l?.stage!=="run"||p<.08*r.tick||n.dashing||n.footwork.weight<=.45)return;let x=Math.floor((n.footwork.phase-.2)*2);if(x===Math.floor((d-.2)*2))return;let g=x%2?"rightFoot":"leftFoot";this.events.push({kind:"footstep",actor:n,foot:g,x:n.x,y:n.y,z:n.z})}#i(e){return{x:e.x,y:e.y,z:e.z,yaw:e.yaw,displayYaw:e.displayYaw}}#f(e,n){n&&(e.x=n.x,e.y=n.y,e.z=n.z,e.yaw=n.yaw,n.displayYaw!==void 0&&(e.displayYaw=n.displayYaw))}#d(e,n,a,i,r){if(!n||!a||r||i<=1e-4)return;let o=a.x-n.x,s=a.y-n.y,c=a.z-n.z;if(Math.hypot(o,c)>.6||Math.abs(s)>.6)return;e.x=a.x+o*i,e.z=a.z+c*i,e.y=a.y===0&&n.y>0?0:Math.max(0,a.y+s*i);let l=Math.atan2(Math.sin(a.yaw-n.yaw),Math.cos(a.yaw-n.yaw));if(Math.abs(l)<.6&&(e.yaw=a.yaw+l*i),a.displayYaw!==void 0&&n.displayYaw!==void 0){let u=Math.atan2(Math.sin(a.displayYaw-n.displayYaw),Math.cos(a.displayYaw-n.displayYaw));Math.abs(u)<.6&&(e.displayYaw=a.displayYaw+u*i)}}step(e,n=cd){let a=this.combat;this.visualTime+=e,this.#r&&(this.#f(this.hero,this.#a),this.#f(this.boss,this.#n),this.#r=!1);let i=this.dueTicks(e),r=this.owing(n);for(let s=0;s<i;s++){let c=this.unit.hitstop>0,l=this.foe.hitstop>0;this.#s=this.#i(this.hero),this.#c=this.#i(this.boss);let{x:u,z:f,yaw:d}=this.hero,p={x:this.boss.x,z:this.boss.z,yaw:this.boss.yaw},h=this.foe.mind,m=h.blades?.theft??h.cast,v=m?.next,x=!!h.fragment,g=h.stage==="cast"&&!x?h.cast:null,y=g?h.warning:null,w=!!y?.locked,M=g?.next??0,k=this.boss.y,z=h.landing,P=!!h.aerial||!!h.transit||!!h.split||!!h.future||!!h.decision||!!h.final||!!h.verdict||h.stage==="turn"||h.stage==="mirror"||h.stage==="step"||h.stage==="awaken";if(!a.result&&!P){let N=Math.max(k,z?.y??0);N>.05&&(this.#e=Math.max(this.#e,N))}let b=y?{x:y.x,z:y.z,yaw:y.yaw,reach:y.reach,halfAngle:y.halfAngle,kind:y.kind}:null,T=this.events.length,C=l&&this.boss.footwork&&!this.boss.footwork.full,{clip:S,time:_,loop:L}=this.boss;a.step([r]),this.observePlaytest?.(r),r=this.spent(r),this.sync(),this.observeDialogue?.(this,a.events);let A=!!(g&&g.next>M),R=g?.move,F=h.cast?.move,D=this.#o(g),I=!1,G=!1;for(let N=T;N<this.events.length;N++){let B=this.events[N];if(B.kind==="hurt"&&B.actor===this.hero){if(I=!0,A){let Y=!!(g.hits?.[M]?.heavy||R?.fullLunge||R?.heavy||R?.slam||b?.kind==="counter");B.yaw=b?.yaw??this.boss.yaw,B.lunge=!!R?.lunge,B.fullLunge=!!R?.fullLunge,B.native=R?.native??null,B.heavy=Y,B.airPursuit=R?.airPursuit??null,B.airborne=!!(R?.airborne||R?.air),B.slam=!!R?.slam,B.mirrorExit=!!R?.mirrorExit,B.comboRole=R?.comboRole??null,B.castSerial=D,B.impactScale??=Y?1.12:.84}}else if(B.kind==="parry"&&B.actor===this.hero)I=!0,B.impactScale??=B.perfect?1.15:.68,A&&(B.lunge=!!R?.lunge,B.fullLunge=!!R?.fullLunge,B.native=R?.native??null,B.heavy=!!(g.hits?.[M]?.heavy||R?.fullLunge||R?.heavy||R?.slam),B.airPursuit=R?.airPursuit??null,B.airborne=!!(R?.airborne||R?.air),B.slam=!!R?.slam,B.mirrorExit=!!R?.mirrorExit,B.comboRole=R?.comboRole??null,B.castSerial=D);else if(B.kind==="morrow"&&B.cue==="swing"){let Y=F??R,J=h.cast??g;B.lunge=!!Y?.lunge,B.fullLunge=!!Y?.fullLunge,B.native=Y?.native??null,B.heavy=!!(Y?.heavy||J?.hits?.[0]?.heavy),B.airPursuit=Y?.airPursuit??null,B.airExtended=Y?.airPursuit==="dash"&&(Y?.maxDrive??0)>4.5,B.airborne=!!(Y?.airborne||Y?.air),B.slam=!!Y?.slam,B.mirrorExit=!!Y?.mirrorExit,B.comboRole=Y?.comboRole??null,B.warnKind=h.warning?.kind??b?.kind??null,B.castSerial=this.#o(J),this.boss.y>.1&&!(B.y>.1)&&(B.y=this.boss.y),B.yaw=h.warning?.yaw??b?.yaw??this.boss.yaw,B.reach=h.warning?.reach??b?.reach??0,B.halfAngle=h.warning?.halfAngle??b?.halfAngle??.96}else B.kind==="morrow"&&B.cue==="evade"?(I=!0,B.yaw=b?.yaw??this.boss.yaw,B.reach=b?.reach??0,B.halfAngle=b?.halfAngle??.96,B.lunge=!!R?.lunge,B.fullLunge=!!R?.fullLunge,B.native=R?.native??null,B.heavy=!!R?.heavy,B.airPursuit=R?.airPursuit??null,B.airborne=!!(R?.airborne||R?.air),B.slam=!!R?.slam,B.mirrorExit=!!R?.mirrorExit,B.castSerial=D,this.boss.y>.1&&!(B.y>.1)&&(B.y=this.boss.y)):B.kind==="morrow"&&B.cue==="slam"?(G=!0,this.#t=a.state.frame,this.#e=0,A&&(B.airPursuit=R?.airPursuit??null,B.mirrorExit=!!R?.mirrorExit,B.heavy=!0,B.outcome=g?.outcome??null,B.castSerial=D)):B.kind==="morrow"&&(B.cue==="airLand"||B.cue==="airCrash")?(G=!0,this.#t=a.state.frame,this.#e=0):B.kind==="morrow"&&B.cue==="step"?B.pane>=0&&!B.site&&Number.isFinite(B.x)&&Number.isFinite(B.z)?(B.site={x:B.x,y:0,z:B.z,pane:B.pane,mirrorLand:!0},G=!0,this.#t=a.state.frame,this.#e=0):(B.move==="evasiveLand"||B.landing)&&(B.landing=!0,G=!0,this.#t=a.state.frame,this.#e=0):B.kind==="morrow"&&B.cue==="mirrorBurst"&&!B.site&&Number.isFinite(B.x)&&Number.isFinite(B.z)&&(B.site={x:B.x,y:Math.max(0,B.y??0),z:B.z,pane:B.pane??-1,exitPane:h.transit?.exit??-1,mirrorBurst:!0})}if(!a.result&&h.stage==="cast"&&!h.fragment&&h.cast&&h.warning?.locked&&h.warning.kind!=="predict"&&(h.cast!==g||!w)){let N=h.warning;this.events.push({kind:"morrow",cue:"castLock",actor:this.boss,x:N.x,y:Math.max(.08,this.boss.y+.08),z:N.z,yaw:N.yaw,reach:N.reach,halfAngle:N.halfAngle,lunge:!!F?.lunge,fullLunge:!!F?.fullLunge,native:F?.native??null,heavy:!!(F?.heavy||h.cast?.hits?.[0]?.heavy),airPursuit:F?.airPursuit??null,airborne:!!(F?.airborne||F?.air),slam:!!F?.slam,mirrorExit:!!F?.mirrorExit,comboRole:F?.comboRole??null,castSerial:this.#o(h.cast),warnKind:N.kind})}!a.result&&A&&!I&&g.outcome==="whiff"&&g.next>=(g.hits?.length??1)&&!g.hits?.[M]?.bolt&&this.events.push({kind:"morrow",cue:"whiff",actor:this.boss,x:this.boss.x,y:Math.max(.08,this.boss.y+.08),z:this.boss.z,yaw:b?.yaw??this.boss.yaw,reach:b?.reach??0,halfAngle:b?.halfAngle??.96,lunge:!!R?.lunge,fullLunge:!!R?.fullLunge,native:R?.native??null,heavy:!!R?.heavy,airPursuit:R?.airPursuit??null,airborne:!!(R?.airborne||R?.air),slam:!!R?.slam,mirrorExit:!!R?.mirrorExit,comboRole:R?.comboRole??null,castSerial:D,flank:!!g.flank}),!!a.result||!!h.aerial||!!h.transit||!!h.split||!!h.future||!!h.decision||!!h.final||!!h.verdict||h.stage==="turn"||h.stage==="mirror"||h.stage==="step"||h.stage==="awaken"?this.#e=0:this.boss.y>.05?this.#e=Math.max(this.#e,this.boss.y,h.landing?.y??0):h.landing||(!G&&this.#e>.18&&a.state.frame-this.#t>8&&(this.events.push({kind:"morrow",cue:"step",actor:this.boss,x:this.boss.x,y:0,z:this.boss.z,landing:!0,height:this.#e}),this.#t=a.state.frame),this.#e=0),m?.next>v&&m.move.frames&&m.move.pane>=0&&this.events.push({kind:"morrow",cue:"resonate",actor:this.boss,pane:m.move.pane,site:m.site,note:v});let Z=this.foe.mind.aerial;c||this.plant({x:u,z:f,yaw:d},!!a.result||this.unit.held||this.charging||this.attack?.id==="hurt"||!!(Z&&Z.frame<=Z.land+23)),l?C&&!a.result&&Object.assign(this.boss,{clip:S,time:_,loop:L}):this.plantRival(p),this.#a=this.#i(this.hero),this.#n=this.#i(this.boss)}let o=this.dueTicks.alpha;!a.result&&o>1e-4&&this.#a&&this.#n&&(this.#d(this.hero,this.#s,this.#a,o,this.unit.hitstop>0),this.#d(this.boss,this.#c,this.#n,o,this.foe.hitstop>0),this.#r=!0)}};var Ig={morrow_signal:"/app/motions/audio/morrow/hall.mp3"},Ik="/app/motions/audio/morrow/dialogue.mp3",Bk=new Set(["tell","perfectLock","airLock","toll","heartbeat","huntWarn","seal"]),Ek=new Set(["crack","scatter","wind","bow","depth","pulse","pass","through"]),Uf={crack:.085,scatter:.09,swing:.075,depth:.13,bow:.055,warn:.16,huntCut:.075,miss:.075,shear:.075,cleave:.075,dash:.09,commit:.09,airLand:.08,land:.08};function Bg(t,e){let n=new Map,a=new Map,i=new Set,r,o=null,s=null;function c(){let p=t.samples?.get?.(Ik)??null;p!==o&&(o=p,s=null,p&&typeof p.then=="function"?p.then(h=>{o===p&&(s=h??null)},()=>{}):p&&(s=p))}function l(){if(!t.speech||!t.levels?.voices||!t.voices?.size)return!1;c();for(let p of t.voices){let h=p?.buffer;if(h&&(s&&h===s||typeof h.file=="string"&&h.file.includes("dialogue")))return!0}return!1}function u(p){if(!t.voices?.size&&!t.activeSignals?.size){i.clear();return}for(let h of i)h.expires<=p&&i.delete(h)}function f(p,h=.016,m=null,v=null){if(!i.size)return;let x=t.ctx?.currentTime??0;u(x);let g=!!(m&&typeof m=="object"&&(Object.hasOwn(m,"force")||Object.hasOwn(m,"exceptGain"))),y=g?!!m.force:!1,w=v??(g?m.exceptGain??null:m),M=p==="all",k=Array.isArray(p)?p:null;for(let z of i)w&&z.gain===w||!y&&(z.priority===0||M&&z.priority<=1)||(M||(k?k.includes(z.group):z.group===p))&&(z.gain?.setTargetAtTime?.(0,x,h),i.delete(z))}function d(p,h,m=1,v=0,x,g=null){let y=p==="pulse"||p==="bow";if(!t.audible||!(y?t.levels.music:t.levels.effects))return;let w=t.clips.get("morrow_signal");if(!w?.length||!Object.hasOwn(Eo,p))return;let M=t.ctx.currentTime;if(u(M),Ek.has(p)&&t.voices.size>=14)return;let k=x?.castSerial??g?.castSerial??null;if(Object.hasOwn(Uf,p)){let G=n.get(p);if((k==null||k===a.get(p))&&G!=null&&M>=G&&M-G<Uf[p])return}let[z,P]=Eo[p],b=Bk.has(p)?"morrow_signal":y?"music_morrow":"morrow_hall";t.clips.get(b)!==w&&t.clips.set(b,w);let T={offset:z,gate:P},C=g?.priority??Rv(p),S=y?1:Dv(C,i.size,t.voices?.size??0,l()),_=h*S,L=!!(x&&Number.isFinite(x.x)&&Number.isFinite(x.z)),A=Number.isFinite(m)&&m>0?m:1,R=p==="egress"&&L&&A===1?1.06:A,F=Xo(v),D=!!(g?.carry||p==="egress"&&L);if(L&&r){let G=Fv(x,r,e);G.distance>.5&&t.ctx.createPanner?(T.position={x:G.x,y:G.y,z:G.z},F=0,D&&(_=Math.min(.95,_*nf(G,!0)))):G.distance>.5&&(F=Xo(G.stereoPan),_*=D?nf(G,!1):G.stereoAtten*G.rearScale)}let I=t.play(b,_,R,!1,F,T);if(I&&(Object.hasOwn(Uf,p)&&(n.set(p,M),k!=null?a.set(p,k):a.delete(p)),y||i.add({gain:I,group:g?.group!==void 0?g.group:Lv(p),priority:C,expires:M+P/Math.max(.5,R),name:p}),p==="egress"&&L&&!g?.layered)){let G={group:"mirror",priority:1,carry:!0,layered:!0};d("shed",Math.min(.42,h*1.12),1.08,v,x,G),d("catch",Math.min(.38,h),1.08,v,x,G)}return I}return{play:d,choke:f,listen(p){r=p},reset(){f("all",.014,{force:!0}),n.clear(),a.clear(),i.clear(),r=null}}}function $f(t){let e=!1,n=new Set,a={parry:{key:"",streak:0,at:-1/0},hurt:{key:"",streak:0,at:-1/0}},i=(r,o)=>{if(!r||!o)return!1;let s=Number.isFinite(r.x),c=Number.isFinite(o.x),l=Number.isFinite(r.z),u=Number.isFinite(o.z);return!s&&!c&&!l&&!u?!0:s&&c&&l&&u&&Math.hypot(r.x-o.x,r.z-o.z)<.05};return{update({events:r,hero:o}){n.clear();let s=[],c=[],l=t.ctx?.currentTime??0;for(let u of r)if(!(u.actor&&(u.actor.rival||o&&u.actor!==o))){if(u.kind==="parry"){if(s.some(p=>i(p,u))){n.add(u);continue}let f=Number.isFinite(u.x)&&Number.isFinite(u.z)?u:void 0,d=of(u,e,a,l);t.audible&&t.levels.effects&&t.hall?.choke?.(["cast","outcome"],.014),t.hall?.play(d.sample,d.gain,d.rate,0,f)&&(n.add(u),s.push(u),u.perfect||(e=!e))}else if(u.kind==="hurt"){if(u.damage===0){n.add(u);continue}if(c.some(p=>i(p,u))){n.add(u);continue}let f=Number.isFinite(u.x)&&Number.isFinite(u.z)?u:void 0,d=of(u,e,a,l);t.audible&&t.levels.effects&&t.hall?.choke?.("cast",.014),t.hall?.play(d.sample,d.gain,d.rate,0,f)&&(n.add(u),c.push(u),t.play?.("hero_hurt",.46))}}},covers(r){return n.has(r)},reset(){e=!1,n.clear(),a.parry={key:"",streak:0,at:-1/0},a.hurt={key:"",streak:0,at:-1/0}}}}var Wk=[0,7,3,0,-5,7,12,3];function ri(t,e,n){if(!t||!e||!n||!Number.isFinite(n.x)||!Number.isFinite(n.z))return 0;let a=n.x-t.x,i=n.z-t.z;return(e[0]*a+e[2]*i)/Math.max(1,Math.hypot(a,i))}function Hf(t,e){let n={pane:-1,age:0},a=-1,i=0,r=-1,o=0,s=null,c=!1,l=-1,u=null,f=null,d=null,p=null,h=!1,m=!1,v=new Set;function x(P){return!!P&&P.stage==="land"&&!P.aborted&&(P.progress==null||P.progress>=1-1e-6)}function g(P,b=.016){P&&P.setTargetAtTime?.(0,t.ctx?.currentTime??0,b)}function y(){let P=t.ctx?.currentTime??0;for(let b of v)b.setTargetAtTime?.(0,P,.016);v.clear()}function w(P=!1){g(u,P?.014:.016),u=null,P&&t.hall?.choke?.("mirror",.014),s=null,c=!1,l=-1}function M(){y(),w(!1),r=n.pane=-1,a=-1,i=0,f=null,d=null,p=null,h=!1,m=!1}function k(P,b,T,C){if(!t.audible||!(P?t.levels.music:t.levels.effects)||t.voices.size>=16)return;let S=t.hall?.play(P?"bow":"depth",b,T,C);if(P&&S){if(v.size>=3){let _=v.values().next().value;_.setTargetAtTime(0,t.ctx.currentTime,.022),v.delete(_)}v.add(S)}}function z(P,b){if(!b)return n;let{foe:T,hero:C,boss:S,events:_,combat:L}=P,A=T.mind,R=L.clock;if(P.result||A.awake!==1||ea(A)||A.decision||A.verdict)return s&&!x(s)&&t.hall?.choke?.("mirror",.014),M(),n;let F=A.stage==="turn"&&f!=="turn",D=!!A.split&&!h||!!A.future&&!m;A.stage==="stunned"&&f!=="stunned"||F||D?(y(),t.hall?.choke?.(["cast","mirror"],.014)):(d&&A.cast!==d&&f==="cast"&&d.next<(d.hits?.length??1)||p==="launch"&&A.stage!=="airPursuit"&&A.stage!=="cast")&&t.hall?.choke?.("cast",.014);let I=e.matrixWorld.elements,G=A.transit;if(G)if(G!==s?(g(u,.016),u=null,s=G,c=!1,l=G.exit):G.stage==="through"&&c&&G.exit!==l&&(g(u,.014),u=null,c=!1,l=G.exit),G.stage==="through"&&!c&&G.progress>=.42){if(c=!0,l=G.exit,G.exit>=0&&!A.panes[G.exit]?.broken&&t.audible&&t.levels.effects&&t.voices.size<14){let J=Xe(G.exit);u=t.hall?.play("pass",.12,1.04,.84*ri(C,I,J),J)??null}}else(G.stage==="exit"||G.stage==="land")&&(g(u,.014),u=null);else if(s){let J=!x(s)||A.stage==="stunned"||A.stage==="turn"||!!A.split||!!A.future;w(J)}let H=(A.stage==="hunt"||A.stage==="stunned")&&A.phase<=1;if(H||(r=n.pane=-1),n.pane>=0&&(n.age+=b,n.age>=.46&&(n.pane=-1)),r>=0&&(o-=b)<=0&&(A.panes[r].broken||(n.pane=r,n.age=0,t.audible&&t.levels.effects&&t.voices.size<16&&t.play("morrow_step_return",.043,.78,!1,.92*ri(C,I,Xe(r)))),r=-1),H&&_.some(J=>J.kind==="footstep"&&J.actor===C)&&(r=Un(A.panes,C,S,()=>!0),r>=0)){let J=Xe(r);o=.063+2*Math.hypot(J.x-C.x,J.z-C.z)/343}(A.split||A.future||A.stage==="turn")&&y();let Z=0,N=1,B,Y=!1;for(let J of _)J.kind==="hurt"&&(!J.actor||J.actor===C)&&(Y=!0);for(let J of _){if(J.kind==="parry"&&!J.actor?.rival){Z=J.perfect?.21:.14,B=S;continue}if(J.kind==="morrow"){if((J.cue==="shatter"||J.cue==="perfectGap")&&y(),J.cue==="egress"&&(g(u,.014),u=null),J.cue==="resonate"||J.cue==="perfectCut"){let E=J.pane,O=J.site??(E>=0?Xe(E):S),U=Wk[(Math.max(0,E)+J.note)%8],q=L.rules.tier==="hard"?.749:1;k(!0,J.cue==="perfectCut"?.095:.07,q*2**(U/12),.74*ri(C,I,O))}J.cue==="airReverse"||J.cue==="reversal"||J.cue==="turnback"?(Z=.43,N=.88,B=S):!Z&&(J.cue==="shatter"||J.cue==="caught"||J.cue==="slam")&&(Z=J.cue==="slam"&&Y?.19:.27,B=J.site??J,N=J.cue==="caught"?.71:1.13)}}return Z&&(R-a>.16||Z>i)&&(k(!1,Z,N,.36*ri(C,I,B)),a=R,i=Z),f=A.stage,d=A.cast,p=A.airPursuit?.stage??null,h=!!A.split,m=!!A.future,n}return{update:z,reset:M}}var Vf={};for(let t of["easy","hard","nightmare"])Vf[t]=[1,2,3].map(e=>({src:"/app/motions/audio/morrow/"+t+"-"+e+".mp3",gain:.51}));var Eg={easy:[112,66,120],hard:[138,132,152],nightmare:[94,144,126]},Gk=new Set(["toll","seal","commit","airReverse","perfectLock","turnback"]);function Nf(t,e=globalThis){let n,a,i,r,o=!1,s=0,c,l,u,f;function d(x){if(x===r)return;let g=t.ctx.currentTime;n.gain.setTargetAtTime(x,g,x<r?.033:.23),r=x}function p(x=!1){a?.silence({rewind:x}),i=null,l?.restore(),f?.restore(),x&&(s=0)}function h(x,g,y){if(!t.audible||!t.levels.music||!e.Audio||!t.ctx?.createMediaElementSource||o)return i&&p();a||(n=t.ctx.createGain(),n.connect(t.music),c=t.ctx.createGain(),u=t.ctx.createGain(),u.connect(n),f=ml(t.ctx,u.gain),c.connect(u),l=ml(t.ctx,c.gain),a=Ss(e,t.ctx,c,()=>{o=!0,p()}));let w=Vf[x][g];g===2&&i===Vf[x][1]&&p(),i?d(y):(n.gain.cancelScheduledValues(0),n.gain.value=r=y),w!==i&&(i=w,a.select(w,g===1?60/Eg[x][0]:0))}function m(x,g){if(!g)return;let{tier:y,stage:w,active:M,t:k}=x;if(w==="miss"){(i||s)&&p(!0);return}let z=w==="rise"&&k>=.72;if(!M&&!z||w==="suspend"||w==="rise"&&!z||y==="nightmare"&&x.beat==="arrival")return i&&p();h(y,0,.94),w==="clash"&&t.levels.effects&&a?.active&&l.duck(.8,.18)}function v(x,g){if(!g)return;let{foe:y,combat:w,events:M}=x,k=y.mind,z=w.rules.tier;if(x.result||ea(k)||k.decision||k.verdict||k.awake!==1){i&&(l.restore(),f?.restore(),a.select(null),i=null);return}s=Math.max(0,s-g);for(let S of M)S.kind==="morrow"&&(S.cue==="shatter"||S.cue==="perfectGap")&&(s=60/Eg[z][k.targetPhase]),S.kind==="parry"&&t.levels.effects&&a?.active&&l.duck(.83,.13);let P=k.targetPhase===2&&k.phase<1.31,T=s||k.split||P?0:1,C=P?1:k.targetPhase;return h(z,C,T),!!i}return{approach:m,update:v,silence:p,speech(x){x?i&&a?.active&&f.duck(.53,x):f?.restore()},accent(x){i&&r&&a?.active&&t.levels.effects&&Gk.has(x)&&l.duck(.77,.24)},reset(){p(!0),o=!1},dispose(){a?.dispose(),c?.disconnect(),u?.disconnect(),n?.disconnect()}}}var Wg=48,Xf=`
  attribute vec4 basis, extent, clock;
  uniform float reduced;`,Kf=`
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec4 vBasis, vExtent, vClock;`,Gg=`
    vClock = clock;
    vBasis = basis;
    vExtent = extent;
    vec2 side = vec2(basis.w,-basis.z);
    vec2 p = basis.xy;`,Og=`
  const vec3 silver = vec3(.48,.92,1.63);
  const vec3 gold = vec3(2.15,.74,.095);
  const vec3 blood = vec3(2.3,.025,.048);
  vec3 lightOf(float locked, float trap) {
    return mix(mix(silver,gold,locked),mix(vec3(1.17,.08,.19),blood,locked),trap);
  }`,qg=Kf+Og+`
  uniform float reduced;
  float line(float d, float w) {
    float aa = clamp(.6*fwidth(d),.002,.06);
    return 1.-smoothstep(max(0.,w-aa),w+aa,abs(d));
  }
  float contact() {
    return step(0.,vClock.z)*(1.-smoothstep(0.,12.,vClock.z))*(1.-.8*reduced);
  }`,Ok=Xf+Kf+`
  void main() {
    ${Gg}
    vLocal = position.xz*extent.xy;
    p += side*vLocal.x+basis.zw*vLocal.y;
    vWorld = vec3(p.x,${Ee+.013},p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,qk=qg+`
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
    if (dot(vWorld.xz,vWorld.xz) > ${Ue*Ue}) discard;
    gl_FragColor = vec4(col,min(.96,alpha)*vExtent.w);
    ${ie}
  }`,Uk=Xf+Kf+`
  void main() {
    ${Gg}
    vLocal = position.xz*vec2(1.46,3.69);
    p += side*vLocal.x-basis.zw*.42;
    vWorld = vec3(p.x,vLocal.y,p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,$k=qg+`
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
    ${ie}
  }`,Hk=Xf+Og+`
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    float id = mod(float(gl_InstanceID),${Wg}.);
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
  }`,Vk=`
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    if (vWorld.y < .006) discard;
    gl_FragColor = vLight;
    ${ie}
  }`;function Yf(t,e,n,a,i,r,o=1){let s=o>1,c=new He,l=s?[-1,0,0,1,0,0,0,1,0,0,0,1,0,-1,0,0,0,-1]:[-1,0,0,-1,0,1,1,0,1,1,0,0];c.setAttribute("position",new ce(l,3)),c.setIndex(s?[0,3,2,0,4,3,0,5,4,0,2,5,1,2,3,1,3,4,1,4,5,1,5,2]:[0,1,2,2,3,0]);let[u,f,d]=["basis","extent","clock"].map(y=>{let w=new Ge(new Float32Array(16),4,!1,o);return c.setAttribute(y,w.setUsage(et)),w}),p=new de({vertexShader:a,fragmentShader:i,uniforms:{reduced:r},transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0}),h=new pe(c,p);h.name=e,h.frustumCulled=!1,h.renderOrder=n,t.add(h);let m=0;function v(y,w,M,k,z,P,b){let{x:T,z:C,width:S}=y.lane;u.setXYZW(m,T,C,w,M),f.setXYZW(m,S,k,y.broken?-1:y.trap?1:0,b),d.setXYZW(m,z-y.show,(z-y.lock)/Math.max(1,y.at-y.lock),P,z-y.until),m++}function x(){h.visible=!!m,c.instanceCount=m*o,m&&(u.needsUpdate=f.needsUpdate=d.needsUpdate=!0),m=0}function g(){h.removeFromParent(),p.dispose(),c.dispose()}return{add:v,flush:x,dispose:g}}function Zf(t){let e={value:0},n=Yf(t,"Morrow recall portals",20,Uk,$k,e),a=Yf(t,"Morrow recalled attacks",22,Ok,qk,e),i=Yf(t,"Morrow recall splinters",23,Hk,Vk,e,Wg);function r(){n.flush(),a.flush(),i.flush()}function o(c,l){let u=c.foe.mind.perfect;if(!u||u.frame>=u.end)return r();e.value=l?1:0;let{frame:f,beats:d}=u,p=K.smoothstep;for(let h=d.length-1;h>=0;h--){let m=d[h],v=m.lane;if(!v||f<m.show||f>=m.until+34)continue;let x=v.endX-v.x,g=v.endZ-v.z,y=Math.hypot(x,g);if(y<.001)continue;let w=f-(m.broken?m.show:m.pulse??-100);if(!l&&w>=0&&w<(m.broken?34:26)&&i.add(m,x/y,g/y,y,f,w,1),m.broken||f>=m.until+12)continue;let M=p(f,m.show-1,m.show+7)*(1-p(f,m.until,m.until+12));a.add(m,x/y,g/y,y,f,w,M);let k=!1;for(let z=0;z<d.length;z++){let P=d[z],b=P.lane;h===z||!b||P.broken||f<P.show||f>P.until||(z<h||f>m.until)&&Math.hypot(v.x-b.x,v.z-b.z)<.28&&(k=!0)}k||n.add(m,x/y,g/y,y,f,w,M)}r()}function s(){n.dispose(),a.dispose(),i.dispose()}return r(),{update:o,reset:r,dispose:s}}var Nk=`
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
  }`,Yk=`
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
    ${ie}
  }`;function Jf(t,e){let n=new He;n.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let a=new Ge(new Float32Array(12),4).setUsage(et);n.setAttribute("mark",a),n.instanceCount=3;let i={uTime:e.uTime,uTurn:e.uInversion,uRise:{value:0},uLock:{value:0},uClose:{value:0},uReduced:{value:0}},r=new de({vertexShader:Nk,fragmentShader:Yk,uniforms:i,transparent:!0,depthWrite:!1,side:ze});r.forceSinglePass=!0;let o=new pe(n,r);o.name="False Reflection eclipses",o.frustumCulled=!1,t.add(o);function s(){e.uShadow.value=0,o.visible=!1}function c(u,f,d){let p=f?.stage,h=f?.progress,m=e.uShadow;if(m.value=f?p==="vanish"?K.smoothstep(h,0,1):1:Math.max(0,m.value-u*2.7),o.visible=!!f&&p!=="vanish",!!o.visible){i.uReduced.value=d?1:0,i.uRise.value=p==="rise"?K.smoothstep(h,0,.88):1,i.uLock.value=p==="commit"?h:p==="strike"?1:0,i.uClose.value=p==="strike"?K.smoothstep(h,0,1):0;for(let v=0;v<3;v++){let{startX:x,startZ:g,yaw:y}=f.points[v];a.setXYZW(v,x,g,Math.sin(y),Math.cos(y))}a.needsUpdate=!0}}function l(){o.removeFromParent(),n.dispose(),r.dispose()}return s(),{update:c,reset:s,dispose:l}}var Hg=3,Qf=4,Ug=Hg+Qf,Vg=112,jf=28,Xk=-2,Kk=-1,Zk=0,Jk=1,$g={fracture:2,reversal:3,vanish:4},ed=[.86,1.04,.62],Qk=`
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
      p.y = ${Ee+.011};
    } else {
      if (signal || kind == -2. || (!shatter && gl_VertexID >= ${6+6*jf})) {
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
        float time = t*(kind == 3. ? ${ed[1]} : ${ed[0]});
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
  }`,jk=`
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
      if (dot(vPoint.xz,vPoint.xz) > ${Ue*Ue}) discard;
      if (kind == 0. || kind == 1.) gl_FragColor = fissure(vLocal,kind,t);
      else gl_FragColor = ripple(vLocal,kind,t);
    }
    gl_FragColor.a *= vGlass.z;
    ${ie}
  }`;function e6(){let t=new He,e=Oe(7408),n=[-1,0,-1,-1,0,1,1,0,1,1,0,1,1,0,-1,-1,0,-1],a=Array(18).fill(0),i=Array(24).fill(0);for(let r=0;r<Vg;r++){let o=.04+1.84*(r*.618034%1),s=1-Math.min(1,Math.abs(o-1.4)*3),c=o<.89?.096:o>1.64?.11:.21+.15*s,l=r%2?.15:-.15,u=(e()*2-1)*c+(o<.89?l:0),f=(e()*2-1)*.16,d=e(),p=.036+.13*d*d,h=r*2.399963+e()*.51,m=e(),v=e(),x=[0,p,0],g=[-p*.5,0,0],y=[.16*p,-p*.8,.1*p],w=[.35*p,-.2*p,.28*p];n.push(...x,...g,...y,...x,...y,...w);for(let M=0;M<6;M++)i.push(h,m,v,.01+.99*d),a.push(u,o,f)}return t.setAttribute("position",new ce(n,3)),t.setAttribute("body",new ce(a,3)),t.setAttribute("chip",new ce(i,4)),t.setAttribute("mark",new Ge(new Float32Array(Ug*4),4).setUsage(et)),t.setAttribute("phase",new Ge(new Float32Array(Ug*2),2).setUsage(et)),t}function td(t){let e=e6(),{mark:n,phase:a}=e.attributes,i={uSky:{value:t.environment},uReduced:{value:0}},r=new de({vertexShader:Qk,fragmentShader:jk,uniforms:i,transparent:!0,depthWrite:!1,side:ze});r.forceSinglePass=!0;let o=new pe(e,r);o.name="False Reflection glass",o.frustumCulled=!1,o.renderOrder=4,t.add(o);let s=new Float32Array(Qf*4),c;function l(){c=e.instanceCount=0,o.visible=!1}function u(p,h,m="fracture"){c===Qf&&(s.copyWithin(0,4),c--);let v=c++*4;s[v]=p,s[v+1]=h,s[v+2]=$g[m],s[v+3]=0}function f(p,h,m){if(!h&&!c)return l();let v=h?.stage,x=h?.progress??0,g=0,y=0;if(v==="vanish")n.setXYZW(g,h.origin.x,h.origin.z,0,Xk),a.setXY(g++,x,1);else if(h){let M=v==="rise",k=v==="strike"?1-K.smoothstep(x,.55,1):1;for(let z=0;z<Hg;z++){let{x:P,z:b,yaw:T}=h.points[z];n.setXYZW(g,P,b,T,M?Kk:z===h.real?Jk:Zk),a.setXY(g++,M||v==="read"?x:1,h.points[z].spent?0:k)}M&&(y=jf)}let w=0;for(let M=0;M<c*4;M+=4){let k=s[M+2],z=s[M+3]+p/ed[k-2];if(z>=1)continue;let P=w++*4;s[P]=s[M],s[P+1]=s[M+1],s[P+2]=k,s[P+3]=z,n.setXYZW(g,s[P],s[P+1],0,k),a.setXY(g++,z,1),y=Math.max(y,k===$g.vanish?jf:Vg)}c=w,e.instanceCount=g,o.visible=g>0,o.visible&&(i.uReduced.value=m?1:0,e.setDrawRange(0,6+(m?0:6*y)),n.needsUpdate=a.needsUpdate=!0)}function d(){o.removeFromParent(),e.dispose(),r.dispose()}return l(),{update:f,burst:u,reset:l,dispose:d}}var t6=`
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
    gl_Position = projectionMatrix*viewMatrix*vec4(vPoint.x,${Ee+.006},vPoint.y,1.);
  }`,a6=`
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
    if (dot(vPoint,vPoint) > ${Ue*Ue}) discard;
    float dissolve = 1.-smoothstep(.0,.42,uStrike);
    float echo = mix(.2,.65,1.-smoothstep(.15,.82,z/vExtent.z))*dissolve;
    float opacity = mix(1.,echo,vPhantom);
    gl_FragColor = vec4(col,strength*min(.95,alpha)*(.45+.55*spread)*opacity);
    ${ie}
  }`;function ad(t){let e=new He,n=new Ge(new Float32Array(12),4).setUsage(et),a=new Ge(new Float32Array(9),3).setUsage(et);e.setAttribute("position",new ce([-1,0,0,-1,0,1,1,0,1,1,0,0],3)),e.setIndex([0,1,2,2,3,0]),e.setAttribute("mark",n),e.setAttribute("extent",a);let i=new Ge(new Float32Array(3),1).setUsage(et);e.setAttribute("phantom",i),e.instanceCount=3;let r={uCommit:{value:0},uStrike:{value:0},uReduced:{value:0}},o=new de({vertexShader:t6,fragmentShader:a6,uniforms:r,transparent:!0,depthWrite:!1}),s=new pe(e,o);s.name="False Reflection lanes",s.renderOrder=2,s.frustumCulled=!1,t.add(s);function c(){s.visible=!1}function l(f,d,p){let h=d?.stage==="strike";if(!h&&d?.stage!=="commit")return c();s.visible=!0,r.uCommit.value=h?1:d.progress,r.uStrike.value=h?d.progress:0,r.uReduced.value=p?1:0;for(let m=0;m<e.instanceCount;m++){let{startX:v,startZ:x,yaw:g,halfWidth:y,length:w,targetDistance:M}=d.points[m];n.setXYZW(m,v,x,Math.sin(g),Math.cos(g)),a.setXYZ(m,y,w,M),i.setX(m,+(m!==d.real))}n.needsUpdate=a.needsUpdate=i.needsUpdate=!0}function u(){s.removeFromParent(),e.dispose(),o.dispose()}return c(),{update:l,reset:c,dispose:u}}var mL=As.find(t=>t.id==="morrow").name;var Ng=[...ap,"music_victory","hero_swing","hero_swing_heavy","dash","evade","block","parry","land","hit_boss","hit_boss_heavy","armor_ring","hit_hero","boss_swing","sk_spin","sk_skyfall","sk_trinity_charge","sk_trinity_split","sk_trinity_cut","sk_trinity_dive","sk_trinity_slam"];function Yg(t,e,n){let a,i,r,o=!1,s=!1;function c(){if(s||o||!t.audible||!t.levels.effects)return;a||(i=t.ctx.createGain(),r=t.ctx.createStereoPanner?.(),i.connect(r??t.effects),r?.connect(t.effects),a=Ts(t.ctx,i,t.voices,async x=>{let g=await t.sampleFile(x);return g&&(s=!0,t.clips?.set("morrow_step_return",[g])),g})),o=!0;let v=a.prepare("light");return Promise.resolve(v).finally(()=>{o=!1})}function l(v,x){if(!a||!t.audible||!t.levels.effects||t.voices.size>=22)return;let g=t.ctx.currentTime;i.gain.setTargetAtTime?i.gain.setTargetAtTime(v,g,.006):i.gain.value=v,r&&(r.pan.setTargetAtTime?r.pan.setTargetAtTime(x,g,.006):r.pan.value=x),a.play("light")}function u(v,x){let g=x.actor[x.foot]??x;n.step(g,!1);let y=g.x-v.x,w=g.z-v.z,M=Math.hypot(y,w),k=e.matrixWorld.elements;l(.68/(1+.026*M*M),.65*(y*k[0]+w*k[2])/Math.max(2.5,M))}let f=v=>l(.79,.84*Math.sign(v)*e.matrixWorld.elements[0]),d;function p(v){if(!v||v.done||v.time<v.timing.walkAt||v.time>=v.timing.cross)return;let x=(v.time-v.timing.turnAt)/1.0667,g=Math.floor((x-.2)*2);d!=null&&g>d&&l(.86/(1+v.distance*.125),g%2?-.1:.1),d=g}function h(){d=void 0,a?.reset()}function m(){h(),i?.disconnect(),r?.disconnect(),i=r=a=null,o=s=!1}return{prepare:c,step:u,answer:f,departure:p,reset:h,dispose:m}}function Xg(t){function e(c,l,u,f=0){t.audible&&t.levels.effects&&t.hall.play(c,l,u,f)}let n=Oe(19507),a=0,i=0,r=!1;function o(){e("crack",.072,.91+.18*n(),.32*n()-.16)}function s(c,l){if(!c?.active){a=i=0,r=!1;return}if(l<=0||r)return;let{distance:u,stress:f,falling:d,cleared:p,onBridge:h}=c;if(d||h&&!p&&f>=1){r=!0,e("collapse",.19,.96);return}if(!h||p)return;f<.2&&(i=0);let m=f>=.78?2:f>=.48?1:0;m>i?(i=m,a=Math.max(a,u+.87),e("crack",m===1?.14:.2,m===1?.85:.67)):a===0?(a=u+.87,e("crack",.145,1)):u>=a&&(a=u+1.27+.65*n(),e("scatter",.05+.025*n(),.76+.44*n(),.66*n()-.33))}return{update:s,step:o}}function jc(t,e){return Math.atan2(e.x-t.x,t.z-e.z)}function el(t,e,n,a,i){let r=Math.hypot(e.x,e.z);if(r&&r+a>i){let o=Math.atan2(-e.x,e.z),s=(r**2+a**2-i**2)/(2*r*a),c=Math.acos(K.clamp(s,-1,1));n=o+K.clamp(ys(o,n),-c,c)}t.x=e.x+a*Math.sin(n),t.z=e.z-a*Math.cos(n)}var eo=1.9;function n6(t,e,n,a,i,r){let o=a*4.7*Math.max(0,1.86-i),s={x:t.x+o*Math.sin(t.yaw),z:t.z+o*Math.cos(t.yaw)};fl(s,r);let c=ys(n,jc(t,e))<0?-1:1,l=n+c*.46,u={x:s.x+5*Math.sin(l),z:s.z-5*Math.cos(l)};if(Math.hypot(u.x,u.z)<=r)return u;let f=s.x*Math.cos(n)+s.z*Math.sin(n)>0?-1:1,d=n+f*.58,p=s.x*Math.sin(d)-s.z*Math.cos(d),h=s.x*Math.cos(d)+s.z*Math.sin(d),m=Math.sqrt(Math.max(0,r**2-h**2))-p;return el(u,s,d,K.clamp(m,eo,5),r),u}function Kg(t,e,n){let a={x:0,y:0,z:0,yaw:0,opacity:0},i=0,r=null,o=null;function s(f){i=f?.appearance??0,o=f?.previous??null,r=f?.landing?{...f.landing}:null,f&&Object.assign(a,f.image)}function c(){return{appearance:i,previous:o,landing:r&&{...r},image:{...a}}}function l(f,d){let p=1.95*(1-2*K.smoothstep(e.x,5,9));a.x=e.x+f+p,a.z=-e.z-d,a.yaw=Math.PI-e.yaw,fl(a,t)}function u(f,d,p,h,m,v){let x=K.smoothstep(d,1.29,1.49);if(!x&&!r&&!f&&o!==null)return a.opacity=i,a;let g=a.x,y=a.z,w=x===1&&!r||!x&&r,M=o!==null&&f>0&&!w&&(!x||v);(x<1||!r)&&l(p,h),x?(r??=n6(e,a,n.yaw,v?0:m,d,t),a.x=K.lerp(a.x,r.x,x),a.z=K.lerp(a.z,r.z,x)):r=null;let k=ul(e,a),z=jc(e,a),P=ys(o??z,z),b=(v?4.75:8.5)*f;if(M&&Math.abs(P)>b?el(a,e,o+Math.sign(P)*b,Math.max(eo,k*Math.cos(P)),t):k<eo&&el(a,e,z,eo,t),M&&!x){let T=Math.hypot(a.x-g,a.z-y),C=f*11;T>C&&(a.x=K.lerp(g,a.x,C/T),a.z=K.lerp(y,a.z,C/T),ul(e,a)<eo&&el(a,e,jc(e,a),eo,t))}return o=jc(e,a),x&&(a.yaw=Gd(a,e)),x===1&&(r.x=a.x,r.z=a.z),i=Math.min(1,Math.max(i+f*2,(12.5-e.z)/2)),a.opacity=i,a}return{update:u,reset:s,snapshot:c,image:a}}var i6={floor:[0,3.15,10.6,0,2.57,-6],bridge:[0,2.55,34,0,3,0],overlook:[9,15,19,0,1,0],wide:[15.3,7.3,15.3,0,2.2,0],reverse:[0,4,-11,0,2.7,9]},ss=12.06,to=1.87,Zg=Math.sqrt(ss*ss-to*to);function r6(t,e,n){let a=t.x+e,i=t.z+n;if(i>=Zg&&(Math.abs(a)<=to||t.z>=Zg&&Math.abs(t.x)<=to))t.x=K.clamp(a,-to,to),t.z=Math.min(i,ta-.6);else{let r=ss/Math.max(Math.hypot(a,i),ss);t.x=a*r,t.z=i*r}}function o6(t){let e,n,a,i,r,o;function s(f){let[d,p,h,m,v,x]=i6[f];i=m,r=v,o=x,e=Math.atan2(d-m,h-x),a=Math.hypot(d-m,p-v,h-x),n=Math.asin((p-v)/a),t.view?.enabled&&t.clearViewOffset(),t.fov=f==="wide"?68:54,t.updateProjectionMatrix()}function c(f,d){e-=.0052*f,n=K.clamp(n+.0045*d,-.06,1.47)}function l(f){a=K.clamp(a*Math.exp(.00125*f),2.65,36)}function u(){let f=Math.sin(e),d=Math.cos(e),p=a*Math.cos(n),h=Math.max(.4,r+a*Math.sin(n));if(h<19){let m=K.smoothstep(d,.91,.982),v=Math.max(m,K.smoothstep(h,15,19)),x=K.lerp(22.3,46,v),g=i*f+o*d,y=i*d-o*f;p=Math.min(p,Math.sqrt(x*x-y*y)-g)}t.position.set(i+p*f,h,o+p*d),t.lookAt(i,r,o),t.updateMatrixWorld()}return{select:s,orbit:c,zoom:l,update:u,snapshot:()=>({angle:e,pitch:n,distance:a}),restore(f){({angle:e,pitch:n,distance:a}=f)}}}var os=13.2,Jg=ta+13,s6={x:0,z:0};function Qg(t,e=!0){let n=o6(t.camera),a={x:0,y:0,z:34,yaw:Math.PI},i=Kg(ss,a,t.look),r={x:0,y:0,z:0},o={x:0,y:0,z:0};function s(b){let T=b.x-a.x,C=b.z-a.z,S=Math.hypot(T,C),_=Math.min(.54,1.66/Math.max(.01,S));return o.x=b.x+C*_,o.z=b.z-T*_,o}let c={hero:a,boss:r,lock:null,events:[],visualTime:0},l,u,f=0,d=0,p=!1,h=1,m=os;t.arenaLimit=Jg;function v(b,T,C=!1){if(l=b,u=null,l!=="walk")return n.select(b);delete a.fallTime,Object.assign(a,{x:0,y:0,z:34,yaw:Math.PI},T),e&&(u=dm(a.z)),fo(t.look),C?(t.kick=t.velocity=t.pull=t.trinity=t.offset=t.pitch=0,t.locked=!1,h=0,m=Math.max(os,(t.boom??t.look.distance)+Math.hypot(a.x,a.z)+.5)):(t.reset(),t.look.yaw=Math.PI-a.yaw,h=1,m=os),i.reset(),c.boss=r,c.lock=null,c.events=[],c.charging=!1,f=d=0,p=!1}function x(b,T){l==="walk"?vp(t.look,b,T):n.orbit(b,T)}function g(b){l==="walk"?t.dolly(b):n.zoom(b)}function y(b,T=s6,C=4.45,S=0){if(l!=="walk")return n.update(),{player:null,image:null};let _=0;if(!u?.falling&&(T.x||T.z)){if(b){let{x:R,z:F}=a,D=T.x*b*C,I=T.z*b*C;u&&!u.cleared?(a.x+=D,a.z+=I):(r6(a,D,I),u?.cleared&&(a.z=Math.min(a.z,wt))),a.yaw=Math.atan2(T.x,T.z);let G=Math.hypot(a.x-R,a.z-F);_=G/b;let H=1-Math.min(1,.38*G/Math.max(.001,Math.hypot(f,d)));f*=H,d*=H,p=G>1e-4}}else if(p&&!u?.falling){let R=.48*Math.sin(a.yaw),F=.48*Math.cos(a.yaw),D=Math.min(1,b*1.48/Math.max(.001,Math.hypot(R-f,F-d)));f=K.lerp(f,R,D),d=K.lerp(d,F,D)}u&&yu(u,a,b)&&v("walk");let L=a.z<=wt?i.update(b,S,f,d,_,!!c.lock):null;c.visualTime+=b,c.boss=L??r;let A=T.target==="lock"?!c.lock:!!c.lock;return c.lock=L&&A?s(L):null,t.arenaLimit=Jg,t.follow(c,b),L&&(L.opacity*=t.bossVisibility(a,L)),{player:a,image:L}}let w={x:0,y:0,z:0};function M(b,T,C,S){let{stage:_,progress:L,entry:A,exit:R,reversed:F}=b,{smoothstep:D,lerp:I}=K,G=_==="rush",H=_==="through",Z=_==="recover",N=_==="launch",B=Math.hypot(a.x-b.mark.x,a.z-b.mark.z),J=(G||_==="miss"?1-D(B,.6,1.75):1)*(_==="windup"?0:G?D(L,.08,.84):_==="miss"?1-D(L,0,.84):Z?1-D(L,0,.78):1);if(!J)return;let E=N?D(L,0,.63):H||_==="exit"||Z?1:0,O=b.mark,U=!F&&(_==="exit"||Z)?Z?1-D(L,.36,.84):D(L,.38,1):0,q=H?K.clamp((L-.12)*1.32,0,1):0,Q=4*q*(1-q),he=F?_==="exit"?1-D(L,0,1):Z?0:1:1,ne=J*he,X=H?{x:I(A.x,R.x,q),z:I(A.z,R.z,q),y:1+Q*3.15}:G||_==="miss"?a:O,re=.36*(1-E);w.x=I(a.x,I(X.x,T.x,re),ne),w.z=I(a.z,I(X.z,T.z,re),ne),w.y=I(a.y,X.y,ne)-.68*U,c.hero=w;let Te=b.yaw+Math.PI+1.22,De=A.yaw+Math.PI,fe=R.yaw+Math.PI,ue=Le=>Math.atan2(Math.sin(Le),Math.cos(Le)),Pe=N?0:H?q:1,Re=Te+E*I(ue(De-Te)*.64,ue(fe-Te)*.62,Pe),$e=c.lock?Math.atan2(o.x-a.x,o.z-a.z):Math.PI-t.look.yaw,me=$e+ue(Re-$e)*J;o.x=w.x+6*Math.sin(me),o.z=w.z+6*Math.cos(me),c.lock=c.boss=o;let Me=t.camera.aspect<1.05?1.12:1;t.look.distance=I(C,Me*(4.3+2.3*E+2.6*Q+(1-he)*3),J),t.look.pitch=I(S,.08+.09*E,.92*J)}function k(b,T,C=!1,S){let{hero:_,unit:L,boss:A,foe:R}=b,{stage:F,locked:D,split:I,transit:G,execution:H,future:Z}=R.mind;if(Object.assign(a,{x:_.x,y:_.y,z:_.z,yaw:_.yaw}),yu(u,a,T),c.boss=A,c.charging=b.charging,c.visualTime+=T,c.events=b.events,S&&!S.done)return(S.tier?Yh:$h)(S,b,t,c,w,T),c.hero=a,{player:a,image:A};S&&(_.opacity=1),c.lock=L.locked||F==="turn"&&D||F==="step"||F==="awaken"?s(A):null,R.mind.rehearsal&&!b.combat.state.frame&&c.lock&&(t.look.yaw=Math.atan2(c.lock.x-a.x,a.z-c.lock.z));let N=R.mind.decision;if(N?.locked&&N.stage==="return"&&(c.lock=s(A)),G?.locked&&!R.present){let X=Xe(G.entry),re=Xe(G.exit),we=G.stage==="enter"?0:G.stage==="exit"?1:K.smoothstep(G.progress,0,.86),Te=Math.atan2(X.x-a.x,X.z-a.z),De=Math.atan2(re.x-a.x,re.z-a.z)-Te,fe=Te+Math.atan2(Math.sin(De),Math.cos(De))*we;o.x=a.x+7*Math.sin(fe),o.z=a.z+7*Math.cos(fe),c.boss=c.lock=o}if(I){let X=I.yaw+K.clamp(.225*t.camera.aspect,.145,.225);o.x=a.x+5*Math.sin(X),o.z=a.z+5*Math.cos(X),c.boss=c.lock=o}let{distance:B,pitch:Y}=t.look,J=ea(R.mind)?R.mind.final:null;if(J&&!c.charging&&!b.result){let X=K.smoothstep(R.clock-J.start,0,1.52),re=t.camera.aspect<1?.28:.227;w.x=a.x,w.z=a.z,w.y=a.y-Math.min(1.96,re*B)*X,c.hero=w,C||(t.look.pitch=K.lerp(Y,Math.max(Y,.29),X))}if(H&&L.locked&&!C&&M(H,A,B,Y),G&&!C&&G.locked){let X=G.stage==="run"?K.smoothstep(G.progress,0,.88):G.stage==="land"?1-K.smoothstep(G.progress,.13,1):1;t.look.pitch=K.lerp(Y,.15,X),t.look.distance=K.lerp(B,Math.max(4.3,B-.9),X)}if(I){let X=t.camera.aspect,re=Math.max(8.15,(X<1?6.92:9.85)/X),we=I.stage==="vanish"?K.smoothstep(I.progress,0,.86):1;w.x=a.x,w.z=a.z,w.y=a.y-.35*(1-we),c.hero=w;let Te=I.stage==="strike"?K.smoothstep(I.progress,.35,1):0;t.look.distance=K.lerp(B,Math.max(B,re),we*(1-Te*.46)),t.look.pitch=K.lerp(Y,K.clamp(Y,.34,.47),we*(1-Te))}let E=R.mind.perfect;if(E){let{frame:X,end:re,yaw:we}=E,Te=K.smoothstep(X,0,36)*(1-K.smoothstep(X,re-28,re)),De=Math.max(1,.99/t.camera.aspect);if(t.look.distance=K.lerp(B,Math.max(B,De*(C?12.9:11.5)),Te),t.look.pitch=K.lerp(Y,C?.58:.47,Te),E.locked){let fe=Math.atan2(A.x-a.x,A.z-a.z)-we,ue=we+Math.atan2(Math.sin(fe),Math.cos(fe))*K.smoothstep(X,re-28,re);o.x=a.x+6*Math.sin(ue),o.z=a.z+6*Math.cos(ue),c.lock=o}}let O=R.mind.aerial;if(O){let{frame:X,land:re,origin:we,right:Te}=O,De=K.smoothstep(X,0,42),fe=K.smoothstep(X,re+14,re+90),ue=De*(1-fe),Pe=C?1:O.gravity?K.smoothstep(X,O.strike-5,re-3):K.smoothstep(X,O.strike-19,O.burnAt+8),Re=C?0:.42*(1-Pe),$e=Math.max(1,.88/t.camera.aspect),me=Math.atan2(Te.z,Te.x);if(w.x=K.lerp(a.x,we.x+.24*(a.x-we.x)+Re*Te.z,ue),w.z=K.lerp(a.z,we.z+.24*(a.z-we.z)-Re*Te.x,ue),w.y=K.lerp(a.y,a.y*(1-.6*Pe)-1.34-.61*Pe,ue),c.hero=w,D){let Le=Math.atan2(o.x-a.x,a.z-o.z),Ne=me+Math.atan2(Math.sin(Le-me),Math.cos(Le-me))*fe;o.x=w.x+6*Math.sin(Ne),o.z=w.z-6*Math.cos(Ne),c.lock=o}let Me=$e*(C?16.6:D?9.6+3.65*Pe:14.6);if(t.look.distance=K.lerp(B,Math.max(B,Me),ue),t.look.pitch=K.lerp(Y,C?.74:.28+.56*Pe,ue),!O.gravity&&!C){let Le=K.smoothstep(X,O.draw,O.lock)*(1-K.smoothstep(X,O.strike-9,O.strike+16)),Ne=K.smoothstep(X,O.burnAt-9,O.burnAt+33)*(1-K.smoothstep(X,re-50,re)),$=Math.max(0,1-Math.abs(X-O.dive-4)/16);O.nightmare?(t.look.distance+=$e*(4.8*Ne+1.35*$),t.look.pitch+=.17*Ne):(t.look.distance+=$e*($-1.05*Le),t.look.pitch-=.135*Le)}if(O.gravity&&!C){w.y-=ue*(.8-.6*Pe);let Le=K.smoothstep(X,O.launch,O.strike),Ne=me-.82+.48*Le+.52*Pe,$=D?Math.atan2(A.x-a.x,a.z-A.z):t.look.yaw,ge=Ne+fe*Math.atan2(Math.sin($-Ne),Math.cos($-Ne));o.x=w.x+6*Math.sin(ge),o.z=w.z-6*Math.cos(ge),c.lock=o;let V=Math.max(0,1-Math.abs(X-re-4)/13);t.look.distance=K.lerp(B,$e*(9.1-2.1*Le+4*Pe+1.3*V),ue),t.look.pitch=K.lerp(Y,.22-.25*Le+.64*Pe,ue)}}let U=R.mind.blades;if(U){let X=K.smoothstep(U.time,0,.61)*(1-K.smoothstep(U.time,U.end-.5,U.end));w.x=a.x,w.z=a.z,w.y=a.y-1.44*X,c.hero=w;let re=U.theft&&!U.theft.broken?(t.camera.aspect<1.1?16.2:16.6)+(U.theft.radius-4.35)*2:t.camera.aspect<1.1?10.3:9.6;t.look.distance=K.lerp(B,Math.max(re,B),X),C||(t.look.pitch=K.lerp(Y,Math.max(Y,.66),X))}if(Z){let X=C?1:Z.strength,re=t.camera.aspect,we=re<1?Math.max(17.8,17/re):25.4,Te=re<1?we*.23:4.3,De=t.look.yaw;w.x=K.lerp(a.x,-Math.sin(De)*Te,X),w.z=K.lerp(a.z,Math.cos(De)*Te,X),w.y=K.lerp(a.y,0,X),c.hero=w,c.lock=null,t.look.distance=K.lerp(B,we,X),t.look.pitch=K.lerp(Y,1.19,X)}h<1&&(h=Math.min(1,h+(T>0?T/.45:0)));let q=K.smoothstep(h,0,1),Q=c.lock&&c.hero===a&&!I&&!E&&!J&&!G&&!b.result&&!c.charging;if(Q){let X=K.clamp(Math.max(0,A.y)-a.y,-5,5);w.x=a.x,w.z=a.z,w.y=a.y+.45*X-.35,c.hero=w,t.look.pitch=K.lerp(Y,K.clamp(Y,.1,.53),q),t.look.distance=Math.max(B,5.5+Math.abs(X)*.85)}let he=t.arenaLimit,ne=Z||I||E||O||U?28:Q?Math.max(os,Math.hypot(a.x,a.z)+5.8):os;return t.arenaLimit=Math.max(ne,K.lerp(m,ne,q)),t.follow(c,T),t.arenaLimit=he,c.hero=a,t.look.distance=B,t.look.pitch=Y,A.opacity=S?0:I?1:R.opacity*t.bossVisibility(a,A),{player:a,image:A}}function z(){return l!=="walk"?{mode:l,...n.snapshot()}:{mode:l,player:{...a},look:{...t.look},boom:t.boom,driftX:f,driftZ:d,moving:p,echo:i.snapshot(),locked:!!c.lock,crossing:u&&{...u,release:u.release.slice()}}}function P(b){if(b?.mode===l){if(l!=="walk")return n.restore(b);Object.assign(a,b.player),i.reset(b.echo),c.lock=b.locked?s(i.image):null,e&&b.crossing&&(u={...b.crossing,release:b.crossing.release.slice()}),b.look&&(Object.assign(t.look,b.look),t.boom=b.boom),{driftX:f,driftZ:d,moving:p}=b}}return{select:v,orbit:x,zoom:g,step:y,follow:k,player:a,snapshot:z,restore:P,get crossing(){return u},center:()=>t.center(a,c.boss===r||c.boss===o?c.boss:s(c.boss))}}var jg=As.find(t=>t.id==="morrow")?.name??"Morrow, the Mirror Knight",c6=[.35,.7],l6=Object.freeze([]),u6={step(){}},f6={parry:"格挡反击",shatter:"击碎",caught:"抓住了！",evade:"闪避",adapt:"已适应",adaptFailed:"被戏弄",bluffBreak:"Bluff Broken",signatureOpen:"Opening",conditionTrap:"Trap",arenaTrap:"Cornered",respect:"Respect"},d6=`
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
`;function nd(t){return t?t.shadow<=512||!t.bloom?"low":t.shadow<=1024?"medium":"high":"high"}function tl(t,e){if(!e)return;let n=e.weapon??t.weapon,a=t.loadout?.slots?.get(n)?.skills?.get(e.id);return a?e.id==="ult"&&e.secondary?yl(n,e.secondary).name:e.air?gl({...a,weapon:n})?.name??a.name:a.name:e.name}function p6(t,e=0,n=null){let a=n??{message:"",expires:0,attackCue:"斩击"},{foe:i,combat:r}=t,o=i.mind,s=i.clock-o.since;a.expires=Math.max(0,(a.expires??0)-e);for(let A of t.events??[]){let R=A.kind==="parry"&&A.perfect?"Perfect Parry":f6[A.cue??A.kind];R&&(a.message=R,a.expires=.55)}let c=o.warning?.kind,l=tl(t,o.cast?.move),u=l?" \xB7 "+l:"",f=c==="execution"?"镜影处决":c==="predict"?"预判"+u:c==="copy"?"Echo"+u:c==="counter"?"Riposte":c==="strike"?"斩击":"",d=o.future,p=d&&`${d.index+1}/${d.steps.length}`,h=d?d.stage==="lift"?"碎裂未来":d.stage==="preview"?"Vision \xB7 "+p:d.stage==="rewind"?"Rewind":d.stage==="fall"?"击碎":d.stage==="restore"?"Inversion":d.stage==="break"?"长按":"Cross \xB7 "+p:"",m,v;if(o.split?.stage==="strike"&&(v=o.split.progress),o.blades){let{time:A,lanes:R,theft:F,echo:D}=o.blades,I=R.find(H=>!H.broken&&A<H.at),G=F&&!F.broken&&A<F.until;if(I&&(!G||A>=F.lock)){m="交锋之刃";let H=I===R[0]?0:R[0].at;v=(A-H)/Math.max(1e-6,I.at-H)}else if(G){let H=tl(t,F.move);m="Stolen Ultimate"+(H?" \xB7 "+H:""),v=Math.min(1,A/Math.max(1e-6,F.at))}else D&&!D.broken&&A<D.at&&(m="Echo \xB7 "+tl(t,D.move),v=A/Math.max(1e-6,D.at))}let x;if(o.stage==="record"){let A=r?.state?.frame??0;x=A>=Gi?"Record \xB7 Strike":"Record",v=Math.min(1,A/Gi)}else if(o.perfect){let{frame:A,beats:R}=o.perfect,F=R.find(I=>A<=I.until),D=!F||A<F.show?"":F.broken?"击碎":F.trap?"莫罗":tl(t,F.move);x="完美反射"+(D?" \xB7 "+D:""),F&&(v=K.clamp((A-F.show)/Math.max(1e-6,F.at-F.show),0,1))}else i.clock<o.openUntil&&o.stage==="hunt"&&(x="Opening",v=K.clamp((o.openUntil-i.clock)/Math.max(1e-6,o.openUntil-o.since),0,1));let g=o.aerial,y;if(g){let{frame:A,draw:R,lock:F,strike:D,land:I}=g;if(g.gravity)y=g.escapedAt?"闪避":A<F?"Inversion":A<D?"Escape":g.missed?"击碎":"Slam",v=K.clamp((A-F)/(D-F),0,1);else if(A<R)y="Inversion";else if(A<D){let G=ae(t.unit,g.mark)>g.mark.radius;y=A<F?"Aerial duel":G?"闪避":g.contact?"反击":a.attackCue||"斩击",v=(A-R)/Math.max(1e-6,D-R)}else if(A<I){let G=(!g.nightmare||A>=g.burnAt)&&g.pads.some((H,Z)=>Z!==g.burned&&ae(t.unit,H)<=H.radius);y=g.reversed&&A<g.burnAt?"逆转":G?"长按":"Landing",v=(A-D)/Math.max(1e-6,I-D)}else A<I+30?y=g.missed?"击碎":"Landing":y="Inversion"}let w=o.execution,M=r?.permits?A=>r.permits(t.unit,A):()=>!0,k=w?.stage==="recover"&&!w.reversed&&!w.rise&&(w.dodge||M("roll")||M("dash")),z=o.stage==="turn"&&s<2.4,P=z?o.targetPhase===2?"Inversion":"Memory":"",b="";if(o.decision){let A=o.decision.stage;A==="opening"?(b="Final Trial \xB7 Strike",v=K.clamp((o.openUntil-i.clock)/2.65,0,1)):A==="challenge"?b=f?"Survive \xB7 "+f:"Final Trial \xB7 Survive":b="Final Trial"}let T=i.poiseLimit>0?i.stun>0?1:i.poise:i.poise>0?i.poise:null,C=i.stun>0?"Staggered":"",S=o.targetPhase+1,_=o.split?"虚影反射":b||x||y||m||h||(k?"Recovery Roll":P)||f||(a.expires>0?a.message:C),L=b||x||y||m||d||o.execution?.perfect||o.split||c==="predict"||c==="execution"||z||!f&&a.expires>0?"#ffda8e":"#c6f3ff";return{name:jg,marks:c6,phase:S,health:t.boss.hp,stagger:T,tag:o.decision?"Final Trial":"阶段 "+S,cast:_,cue:L,progress:v??d?.progress??o.warning?.progress??null,disabled:r?.permits?A=>!r.permits(t.unit,A):void 0}}function h6(t,e,n){if(!n?.Audio||!t?.createMediaElementSource)return;let a=t.createGain();a.connect(e);let i=Ss(n,t,a,c),r=new Map;for(let[l,u]of Object.entries(Xd))r.set(l,{...u,onEnded:c});let o=!1,s=null;function c(){let l=s;s=null,l?.()}return{handles:l=>l==="music_combat"||l==="music_rage"||l==="music_victory",get starting(){return i.starting},get ending(){return!!s},select(){},duck(){},phase(){},finish(l,u){if(o)return;o=!0;let f=r.get(l?"victory":"defeat");i.select(null),f&&(s=u,i.select(f))},reset(){o=!1,s=null,i.silence({rewind:!0})},silence(){i.silence(),c()},dispose(){s=null,i.dispose(),a.disconnect()}}}var id=class extends wp{stopShots(){super.stopShots(),this.hall?.reset()}};function m6(t){return new id({effectMix:Kd,signals:Ig,smoothLevels:!0,fighterVoice:Yd[t]?.voice,preload:Ng,floor:"light",loadLoops:!1,attackVoices:!1,phaseVoice:!1,createMusic:h6})}function v6(t,e){if(typeof document>"u")return{update(){},reset(){},relabel(){},controllerChanged(){},dispose(){}};let n=document.getElementById?.("hud");if(!n)return{update(){},reset(){},relabel(){},controllerChanged(){},dispose(){}};let a=document.getElementById("frame")??n,i=null;document.head&&(i=document.createElement("style"),i.dataset.morrowHud="",i.textContent=d6,document.head.append(i));let r=document.createElement("div");r.className="morrow-lanes",r.setAttribute("role","group"),r.setAttribute("aria-label","格挡反击"),r.hidden=!0;let o=["Left","Center","Right"].map(w=>{let M=document.createElement("kbd");return M.setAttribute("aria-label",w),r.append(M),M});a.append(r);let s=document.createElement("div");s.className="morrow-caption",s.setAttribute("aria-live","polite"),n.append(s);let c=document.createElement("button");c.type="button",c.className="bridge-prompt",c.hidden=!0,c.setAttribute("aria-live","polite"),c.append(document.createElement("kbd"),document.createElement("span"));let l=document.getElementById("dock")??n,u=t,f=null,d=null,p=(w,M)=>{w.textContent!==M&&(w.textContent=M)};function h(){let w=z=>bn(u,z)[0],M=f?d?.labelFor("attack",f):bn(u,"attack").join(" / ");e.attackCue=M?"Strike \xB7 "+M:"斩击";let k=(f?d?.labelFor("guard",f):w("guard"))||"防御";p(o[0],(f?"\u2190":w("left")||"Left")+" + "+k),p(o[1],k),p(o[2],(f?"\u2192":w("right")||"Right")+" + "+k)}function m(w=u){u=w,h()}function v(w,M){f=w||null,d=M||null,h()}function x(){r.hidden=!0,r.classList.remove("closing","striking");for(let w of o)w.classList.remove("chosen");c.hidden=!0,s.dataset.skip="",p(s,"")}function g(w,M="",k="",z=null){z&&c.parentNode!==l&&l.append(c),Kp(c,z);let{foe:P,combat:b}=w,T=P.mind,C=!!T.split&&!b.result;if(r.hidden=!C,C){r.classList.toggle("closing",T.split.stage==="commit"||T.split.stage==="strike");let{stage:S,frame:_,times:L}=T.split,A=L.strike-_-1;r.classList.toggle("striking",S==="strike"&&A*b.tick<=b.rules.parryWindow);let R=w.unit.action;for(let[F,D]of o.entries())D.classList.toggle("chosen",R?.id==="guard"&&R.lane===F)}s.dataset.skip!==k&&(s.dataset.skip=k),p(s,M)}function y(){r.remove(),c.remove(),s.remove(),i?.remove()}return h(),x(),{update:g,reset:x,relabel:m,controllerChanged:v,dispose:y}}async function g6(t,{assets:e,graphics:n,rig:a,battle:i,library:r,body:o,accents:s,weaponFX:c,primary:l,secondary:u,audio:f,fractureAudio:d,route:p}){let h=new Wd({canvas:t,antialias:!0,powerPreference:"high-performance"});h.toneMapping=xd,h.toneMappingExposure=1.07,h.debug.onShaderError=(U,q,Q,he)=>{throw new Error([U.getProgramInfoLog(q),U.getShaderInfoLog(Q),U.getShaderInfoLog(he)].filter(Boolean).join(" "))};let m=new sl,v=a.camera,x=!!a.reduced,g=Qg(a,!0),y,w;function M(U){U?.tier&&!U.done&&(y??=Kh(m)),y?.update(U)}let k,z,P,b,T,C,S,_,L,A,R,F,D,I,G,H=null,Z=null,N=null,B=[],Y=()=>k?.restoreReflections?.();function J(){t.removeEventListener("webglcontextrestored",Y),z?.dispose?.(),y?.dispose(),w?.dispose(),R?.dispose?.(),F?.dispose?.(),D?.dispose?.(),I?.dispose?.(),b?.dispose?.(),T?.reset?.(),T?.dispose?.(),C?.dispose?.(),S?.dispose?.(),_?.dispose?.(),L?.dispose?.(),A?.dispose?.(),P?.dispose?.(),k?.dispose?.()}function E(U){return U?(z?.setPixelLimit(U.pixels),k?.setQuality?.(nd(U)),!0):!1}try{n.connect(h),k=e0(m,h,!0,{quality:nd(n.tier)}),t.addEventListener("webglcontextrestored",Y),z=rd(t,v,h,{setSize(){}},n.tier.pixels),E(n.tier),z.sync(),p.journey.tier==="nightmare"&&k.prepareNightmare(v),P=await _1(m,(U,q)=>{p.journey&&(f.footstep(),p.journey.plant?.(q),k.steps?.step(q,!1),d.step())},!0,{primary:l,secondary:u,library:r,body:o,renderer:h,outfit:E1,wardrobe:()=>L1(h,e,l,p.journey.tier,r,u),dressReflection:p.journey.tier!=="easy"}),b=ff(m,k.cracks),T=Jf(m,k.uniforms),C=td(m),S=ad(m),_=Du(m),L=su(m),A=Zf(m),R=fu(m,k.uniforms),F=Wu(m),G=ks(l,u),D=wl(m,s,{weaponFX:c}),g.select("walk",{x:i.hero.x,z:i.hero.z,yaw:i.hero.yaw},!1)}catch(U){throw J(),n.renderer&&n.dispose(),h.dispose(),U}function O(U,q,Q){let{hero:he}=U,ne=q.fragment?U.copies[0]:U.boss;H&&H!==ne&&(H.aimPoint=null,I?.clear()),H=ne;let X=q.blades?.theft,re=X?.broken?null:X??q.cast,we=G&&X&&!X.broken&&!X.move.technique&&X.index>=X.delay&&{t:(X.index-X.delay+1)*U.combat.tick,aerial:X.move.air,center:X,angle:Math.atan2(ne.z-X.z,ne.x-X.x)};if(!X&&q.stage!=="cast"||!re?.move.frames||re.index<re.delay||!we&&!ne.previewClip?.effect){ne.aimPoint&&(ne.aimPoint=null,I?.clear());return}if(G&&G.update({trinity:we||null,hero:ne,events:B,visualTime:U.visualTime,weapon:ne.weapon}),I??=G?.weaponFX(m)??dl(m),!ne.aimPoint)if(X)ne.aimPoint={x:X.x,y:0,z:X.z};else{let Te=re.hits.at(-1).reach,De=Math.min(Te,Math.hypot(he.x-ne.x,he.z-ne.z)),fe=q.fragment??ne,ue=q.fragment?.travel??De;ne.aimPoint={x:fe.x+Math.sin(fe.yaw)*ue,y:0,z:fe.z+Math.cos(fe.yaw)*ue}}I.draw(ne,v,x,null,null,B,Q)}return{renderer:h,scene:m,camera:v,backend:void 0,steps:k.steps,figures:P,enter(U){g.select("walk",U,!0),w?.(null,x),M(null)},travel(U){let q=p.journey;p.follow(U),P.journey(q,U,p.opening),k.finalDuel(0,x,null,0),k.update(x?0:q.clock,0,0,q.player,void 0,U,!0,null,x,q),q.tier==="hard"&&(w??=e1(m,f)),w?.(q,x),M(p.opening),k.reflect?.(h,v),h.render(m,v)},setReply(U){N=U},readTargets(){let U=n.tier;return{renderer:"webgl2",width:t.width,height:t.height,hdr:!1,samples:0,fxaa:!1,bloom:!1,quality:nd(U)}},applyTier:E,sync(){let U=n.sample();U&&E(U);let q=z.sync();return q&&n.reset(),q||!!U},async prepare(){h.compileAsync&&await h.compileAsync(m,v)},reset(U){M(null),k.resetPanes(),p.journey.tier==="nightmare"&&k.prepareNightmare(v),k.steps?.reset(),b.reset(),T.reset(),C.reset(),Z=null,S.reset(),_.reset(),L.reset(),A.reset(),R.reset(),F.reset(),D.reset(),I?.clear(),H=null,N=null,g.select("walk",{x:U.hero.x,z:U.hero.z,yaw:U.hero.yaw},!1)},render(U,q,Q,he){let ne=U.foe.mind,X=x?ne.targetPhase:ne.phase;he||(U.boss.opacity=ne.split?1:U.foe.opacity*a.bossVisibility(U.hero,U.boss));let re=P.fight(U,q,X,v,x,he),{player:we,image:Te}=g.follow(U,q,x,he);U.placeGuards(),R.update(U,q,x),F.update(U,q,x);let De=!U.result&&ne.arena?.decoy;De&&De.tell==="fracture"&&Z!==De&&(Z=De,C.burst(De.x,De.z,"fracture"));let{hero:fe,events:ue}=U;for(let Pe of ue){let{kind:Re,x:$e,z:me,cue:Me}=Pe;if(Re==="morrow"){if((Me==="shatter"||Me==="reversal")&&Pe.pane>=0&&k.breakPane(v,Pe.pane),(Me==="release"||Me==="clinch")&&b.burst($e,me,"hurt"),Me==="turnback"&&b.burst($e,me,"parry"),(Me==="slam"||Me==="airLand"||Me==="airCrash")&&(b.burst($e,me,"shatter"),k.steps?.step(Pe,!1)),Me==="step"&&k.steps?.step(Pe,!1),(Me==="shatter"||Me==="awaken")&&b.burst($e,me,Me),(Me==="caught"||Me==="adaptFailed"||Me==="bluffBreak"||Me==="signatureOpen")&&b.burst($e,me,"parry"),(Me==="arenaTrap"||Me==="conditionTrap")&&b.burst($e,me,"hurt"),Me==="opening"&&b.burst($e,me,"shatter"),Me==="vanish"&&C.burst($e,me,Me),Pe.copies)for(let Le of Pe.copies)C.burst(Le.x,Le.z,Me==="decoy"?"fracture":Me);continue}if(Re==="footstep"&&Pe.actor===fe){let Le=Math.round(fe.footwork?.phase*2)%2===1;k.steps?.step((Le?fe.rightFoot:fe.leftFoot)??Pe)}(!ne.aerial||fe.y<.1)&&(Re==="parry"||Re==="hurt")&&b.burst($e,me,Re),(Re==="hit"||Re==="heavy")&&b.burst($e,me,"hit")}T.update(q,ne.split,x),C.update(q,ne.split,x),S.update(q,ne.split,x),_.update(U,q,x),L.update(U,x),A.update(U,x),k.duelPanes?.(ne,x,N),b.update(q,ne.warning,x),D.update(U.actors,ue,q,v,U.combat.clock),O(U,ne,q),k.finalDuel(he?.dark??(ea(ne)?ne.final.fade:0)??0,x,U.result?null:ne.decision,he?.horizon),k.update(x?0:U.visualTime,X,0,we,Te,q,!0,null,x,null,!1,he?.shade),M(he),k.reflect?.(h,v,re),h.render(m,v)},redraw(){k.reflect?.(h,v),h.render(m,v)},dispose:J}}async function mF(t,{tier:e,loadout:n},a,i,r,o){let[s,c=null]=Sp(n),l=ks(s,c),u=gp();u.actionMode=!0;let f=od("morrow"),d=new br(n.sets,i?.cast);o||d.preloadCombat();let p=!1,h=!1,m=d.loadTechniques.bind(d),v=d.load.bind(d);d.loadTechniques=(...X)=>(p=!0,m(...X)),d.load=(...X)=>(h=!0,v(...X));let x=lp(s,i),g=m6(s),y=$f(g),w=Xg(g),M=V1(g),k=w0(g),z=lf(g),P=Nf(g),b=kp(),T=il(),C=0,S,_,L=b,A=Oh({tier:e,primary:s,rig:u,audio:g,cue(X,re){if(X==="answer")return Y.answer(re);if(X==="stamp")return w.step();k.cue(X)}});A.reset(T);function R(X){let re=new rs(X?.start,void 0,X?.stage??"arena",{tier:e,primary:s,secondary:c,seed:T,approach:X?.approach});return re.arrived=!!X,re.dangers=l6,re}let F=R(),D=uo(F),I=(X,re,we,Te)=>D(X,re,we,Te),G=l?.weaponFX,H=o?await o(t,{graphics:f,params:a,rig:u,battle:F,library:d,body:x,accents:I,weaponFX:G,primary:s,secondary:c}):await g6(t,{assets:i,graphics:f,params:a,rig:u,battle:F,library:d,body:x,accents:I,weaponFX:G,primary:s,secondary:c,audio:g,fractureAudio:w,route:A}),Z=H.camera??u.camera,N=Yl(H.scene??new sl,g);g.hall=Bg(g,Z);let B=Hf(g,Z),Y=Yg(g,Z,H.steps??u6),J=Dc(g,Z,P);F.observeDialogue=J.observe;let E={message:"",expires:0,attackCue:"斩击"},O=v6(b,E),U=!1;function q(){U||(U=!0,N.dispose(),A.silence(),J?.dispose(),z.reset(),P.dispose(),B.reset(),Y.dispose(),k.reset(),g.hall?.reset(),O.dispose(),H.dispose?.())}f.readTargets=H.readTargets,f.disposeTargets=q;try{!f.renderer&&H.renderer&&(f.connect(H.renderer,void 0,H.backend),H.applyTier?.(f.tier)),o&&d.hero&&(!p||!h)&&await Promise.all([!p&&d.loadTechniques(),!h&&d.load()])}catch(X){throw f.renderer?nl(f):(q(),H.renderer?.dispose?.()),X}let Q=F.foe.mind.phase,he=!1,ne=null;return{rig:u,graphics:f,audio:g,bossScore:y,get battle(){return F},prepare:()=>H.prepare?.(),sync:()=>H.sync?.()??!1,redraw:()=>H.redraw?.(),get journey(){return A.journey},get opening(){return A.opening},centerCamera(){A.journey?(u.look.yaw=0,u.look.pitch=dr().pitch,A.journey.divePitch=null):u.center(F.hero,F.boss)},get presenting(){return F.result==="胜利"&&!N.frame?.done},relabel(X){L=X,O.relabel(X)},controllerChanged(X,re){_=X&&re?we=>re.labelFor(we,X):null,O.controllerChanged(X,re)},reset({retry:X=!1}={}){J?.dispose(),N.reset(),T=il(),A.reset(T,X),C=0,S=null,F=R(),D=uo(F),Q=F.foe.mind.phase,he=!1,ne=null,E.message="",E.expires=0,z.reset(),P.reset(),B.reset(),Y.reset(),k.reset(),g.hall?.reset(),g.streams?.reset(),J=Dc(g,Z,P),F.observeDialogue=J.observe,u.reset(),H.reset?.(F),O.reset()},audible(X){X||(A.silence(),N.silence(),J?.pause(),P.silence(),B.reset(),k.reset(),z.reset())},step(X,re){if(C+=X*1e3,S=re,A.journey){let we=A.step(X,re);A.journey?.stage==="miss"&&!F.result&&(F.hero.hp=F.unit.health=0,F.combat.state.result="战败",P.silence()),we&&(H.enter?.(we.start),F=R(we),F.observeDialogue=J.observe,D=uo(F),k.reset(),w.update(null,0));return}F.result==="胜利"&&re?.jump&&N.skip(),F.step(X,F.result?void 0:re)},draw(X,re){let we=A.journey;if(we){g.hall?.listen(we.player),(we.beat==="stairs"||we.beat==="replay")&&Y.prepare(),!F.result&&!A.opening?.speaking&&P.approach(we,X),k.update(X,we.wind),w.update({active:we.active,onBridge:we.stage==="run",distance:we.d,stress:we.stress},X),H.travel?H.travel(X):H.render?.(F,X,re);let $=Gh(we),ge=!!A.opening?.directing,V=ge?[_?.("jump")||bn(L,"jump")[0],"Skip"].filter(Boolean).join(" \xB7 "):"",xe=ge?null:Yp(we,L,_),ye=xe?[xe.key,xe.label].filter(Boolean).join(" \xB7 "):$;return O.update(F,xe?"":A.opening?.caption||$,V,xe),{name:jg,tag:"",health:1,cast:ye,approach:!0,cinematic:ge}}let Te=N.update(F,C,!0,u.reduced,void 0,{dt:X,input:S,figures:H.figures});Te&&!Te.tier&&Y.departure(Te);let De=F.foe.mind,fe=De.phase;fe!==Q&&(M(Q,fe,De.targetPhase),Q===0&&fe>0&&k.cue("lift"),Q<1.79&&fe>=1.79&&k.cue("collision"),Q=fe),!he&&ea(De)&&(he=!0,k.cue("hush")),l?.update(F),g.hall?.listen(F.hero);let ue=P.update(F,X);J.update(F,X),Y.prepare();let Pe=B.update(F,X);H.setReply?.(Pe);let Re=p6(F,X,E);H.render?.(F,X,re,Te),Te&&(Re.cinematic=!Te.done,Re.caption=Te.caption??Vl(Te.base));let{hero:$e,events:me}=F,Me=Z.matrixWorld.elements,Le=!F.result&&De.arena?.decoy;Le&&Le.tell==="fracture"&&ne!==Le&&(ne=Le,z.cue("decoyFracture",ri($e,Me,Le),0,Le));let Ne=0;for(let $ of me){let{kind:ge,cue:V}=$;if(ge==="morrow"){if(V==="resonate")continue;if(V==="arenaDecoy"){z.cue("ingress",ri($e,Me,$),0,$);continue}if(V==="behind"){let ve=$.step?.42:-.52;g.play("morrow_step_return",$.step?.139:.115,$.step?1:.94,!1,ve,{offset:0,gate:.86,position:{x:ve,y:-1.2,z:$.step?1.85:3.15}});continue}(V==="slam"||V==="airLand"||V==="airCrash"||V==="step")&&w.step();let xe=$.pane>=0,ye=$.site??(xe?Xe($.pane):$),Ae=xe?ri($e,Me,ye):$.pan;z.cue(V==="decoy"?"perfectGap":V,Ae,$.note,ye)&&P.accent(V);continue}if(ge==="footstep"&&$.actor===F.boss){!De.split&&De.stage!=="turn"&&!F.result&&Y.step($e,$);continue}ge==="footstep"&&w.step(),ge!=="death"&&($.stolen&&ge==="skillAudio"&&($.actor={id:102,weapon:$.weapon??F.boss.weapon}),me[Ne++]=$)}return me.length=Ne,z.update(X,!ue&&!F.result&&!ea(De)&&!De.decision&&!De.verdict&&De.awake===1&&De.stage!=="turn"&&!De.split&&!De.future&&!De.perfect),O.update(F,Te?Re.caption:J.caption,"",Xp(F,L,_)),Re},dispose(){f.renderer?nl(f):q()}}}export{mF as createEncounter,p6 as createMorrowReadout};
