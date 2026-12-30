import{t as H,h as ne}from"../threats-FEgk7-ya.js";import{l as Ye}from"../wardrobe-CZpcW7HT.js";import{o as Le,e as ce}from"../forge-glsl-CoHzs9Xy.js";import{V as _,e as X,x as O,S as L,E as We,P as fe,G as Se}from"../arena-lSYeM97t.js";import{bk as He,bl as Ue,P as Ie,a3 as Q}from"../skills-Cv6skIj0.js";import{Ic as R,Hc as Z,Ie as De,nc as Qe,hd as Xe,Be as _e,dd as Ae,nd as Fe,_d as Pe,j as Ze}from"../vendor/three-webgl-CoCH-0n9.js";import{s as E,B as ue,R as de,c as Ge}from"../menu-Ct_HTWU9.js";import{f as Ke,n as Je}from"../core/assets-BoU8BUMa.js";import"../match-ChP-lUGF.js";var W={clip:"hammer_ue5_hammerfall",asset:"/app/motions/hammer-unreal/ors-hammerfall.pack",duration:3.3};function Ne(e,a){let t=new Float32Array(a),i=Math.round(W.duration*60);if(t.length!==(i+1)*e.stride)throw new Error("Invalid Ors Hammerfall take");e.clips[W.clip]={frames:i,seconds:W.duration,samples:t,offset:0}}var q=(e,a,t,i,o,s)=>({id:e,name:a,group:"Attacks",duration:t,move:i,gap:o,...s}),et=[q("eruption-long","Eruption · Long",3.5,"eruption",10,{z:-3.1}),q("eruption-short","Eruption · Short",3.5,"eruption",6,{z:-1.1}),q("eruption-bait","Eruption · Baited",4.8,"eruption",2,{escape:!0}),q("plunge","锤落",2.8,"plunge",8,{z:-3}),q("plunge-unreal","Hammerfall · Unreal",W.duration,"plunge",8,{z:-3,take:W.clip}),q("plunge-fissure","Hammerfall · Fissure",3.4,"plunge",8,{z:-3,phase:2}),q("plunge-cross","Hammerfall · Cross",3.8,"plunge",8,{z:-3,tier:"nightmare"}),q("sweep","Sweep · Planted",3.2,"sweep",2),q("sweep-advance","Sweep · Advancing",3.2,"sweep",4.2,{z:-1.1}),q("kick",H.strike.labels.kick,2.6,"kick",2.5),q("rising",H.strike.labels.rising,3.4,"rising",5.5,{z:-2}),q("breaker",H.strike.labels.breaker,4.3,"breaker",7,{z:-3}),q("charge",H.strike.labels.charge,4.3,"charge",9.6,{z:-4.2}),q("backstep",H.strike.labels.backstep,6.4,"backstep",3.5,{z:-2.1,phase:2}),q("rush",H.strike.labels.rush,2.7,"rush",7.8,{z:-3}),q("spin",H.strike.labels.spin,5.5,"spin",6,{z:-2.8,phase:3}),q("whirlwind",H.strike.labels.whirlwind,7.8,"whirlwind",9,{z:-5,tier:"nightmare",phase:2}),q("pursuit",H.strike.labels.pursuit,5.2,"pursuit",10.5,{z:-4.2,tier:"nightmare",phase:3}),q("counter","反击",3.2,"counter",2.2),q("crossing","Fissure · Double",4,"crossing",4),q("crossing-triple","Fissure · Triple",4,"crossing",4,{phase:3}),q("wave","冲击波",4,"wave",5,{phase:2}),q("wave-double","Double Shockwave",4.6,"wave",5,{phase:3}),q("caldera","火山口",3.8,"caldera",10,{z:-4,phase:2}),q("refuge",H.nova.labels.refuge,5.4,"refuge",9,{z:-4,tier:"nightmare",phase:2}),q("backdraft","逆火",5.2,"caldera",7,{z:-4,phase:3}),{id:"idle",name:"Idle",group:"移动",duration:2},{id:"jog",name:"Jog",group:"移动",duration:3,gap:10,z:-4},{id:"turn-left",name:"Turn Left",group:"移动",duration:2,turn:1},{id:"turn-right",name:"Turn Right",group:"移动",duration:2,turn:-1},{id:"hurt",name:"Hurt",group:"Reactions",duration:1.8},{id:"stagger",name:"踉跄",group:"Reactions",duration:2.6},{id:"stagger-air",name:"Midair Stagger",group:"Reactions",duration:3.4,move:"eruption",gap:10,z:-2},{id:"death",name:"Death",group:"Reactions",duration:3.2},{id:"hurt-left",name:"Hurt · Left",group:"Reactions",duration:1.6},{id:"hurt-right",name:"Hurt · Right",group:"Reactions",duration:1.6}],tt=et.filter(e=>!e.take),pe=tt.map(e=>({...e,base:e,id:e.id+"-unreal",take:e.move==="plunge"?W.clip:"hammer_ue5_"+e.id.replaceAll("-","_"),trim:e.id==="plunge-cross"?5:0,duration:e.id==="plunge"?W.duration:e.duration})),rt="/app/motions/hammer-unreal/ors-moves.pack",at=pe.filter(e=>e.take!==W.clip);function it(e,a){let t=new Float32Array(a),i=0;for(let{take:s,duration:n}of at){let r=Math.round(n*60);e.clips[s]={frames:r,seconds:n,samples:t,offset:i},i+=(r+1)*e.stride}if(i!==t.length)throw new Error("Invalid Ors move library");let o=e.clips[W.clip];if(o){let s=Math.max(...pe.filter(c=>c.move==="plunge").map(c=>Math.round(c.duration*60)+c.trim)),n=e.clips.hammer_ue5_idle.offset+(o.frames+1-189)*e.stride,r=new Float32Array((s+1)*e.stride);r.set(o.samples),r.set(t.subarray(n,n+(s-o.frames)*e.stride),o.samples.length),e.clips[W.clip]={...o,frames:s,seconds:s/60,samples:r}}}async function ge(e){let a=await Ke(e);if(!a.ok)throw new Error("Asset unavailable: "+e);return Je(a,!0)}function ye({bind:e,centers:a},t){function i(m){let[k,P,M,V]=e[m+"_"+t],A=new R(P,M,V).sub(new R().fromArray(a,k*3)),C=[k*8];for(let T of["_twist_01_","_twist_02_"]){let B=e[m+T+t];B&&C.push(B[0]*8)}return{offset:k*8,local:A,bones:C}}let o=i("upperarm"),s=i("lowerarm"),n=i("hand"),r=new R,c=new R,l=new R,d=new R,u=new R,g=new R,h=new R,f=new R,v=new R,w=new Z,p=new Z,b,y;function x(m,{offset:k,local:P},M){M.copy(P).applyQuaternion(w.fromArray(m,k)).multiplyScalar(m[k+7]).add(f.fromArray(m,k+4))}function S(m,k,P,M,V,A,C){p.setFromUnitVectors(f.subVectors(V,M).normalize(),v.subVectors(C,A).normalize());for(let T of P)w.fromArray(m,T).premultiply(p).toArray(k,T),f.fromArray(m,T+4).sub(M).applyQuaternion(p).add(A).toArray(k,T+4)}function F(m){x(m,o,r),x(m,s,c),x(m,n,l),b=l.distanceTo(c),y=r.distanceTo(c)}function j(m,k){g.copy(r).sub(m).applyQuaternion(k).add(m);let P=g.distanceTo(l);return P<=b+y&&P>=Math.abs(b-y)}function z(m,k,P,M){g.copy(r).sub(P).applyQuaternion(M).add(P),d.subVectors(r,l).normalize(),u.subVectors(c,l).projectOnPlane(d),d.subVectors(g,l);let V=d.length();if(V<1e-6)return;d.normalize(),u.projectOnPlane(d).normalize();let A=(b*b-y*y+V*V)/(2*V),C=Math.sqrt(Math.max(0,b*b-A*A));h.copy(l).addScaledVector(d,A).addScaledVector(u,C),S(m,k,s.bones,l,c,l,h),S(m,k,o.bones,c,r,h,g)}return{read:F,reaches:j,apply:z}}function se(e,a=!1){let{count:t,stride:i,centers:o,keys:s,bind:n}=e,r=new Float32Array(i),c=new R,l=new R,d=new R,u=new Z,g=new Z,h=m=>t*8+s.indexOf(m)*3,f=h("hips"),v=h("neck"),w=h("head"),p=["chest","neck","head","leftShoulder","rightShoulder"].map(h),b=[],y=[],x=[],S=[];if(a&&n){for(let[m,,k]of Object.values(n))S[m]=k;n.hand_l&&n.hand_r&&x.push(ye(e,"l"),ye(e,"r"))}for(let m=0;m<t;m++){let k=o[m*3+1]||S[m]||0,P=E((k-1.06)/.4);P&&b.push({offset:m*8,weight:P}),a&&k>1.6&&y.push(m*8)}function F(m){l.fromArray(r,m).sub(c).applyQuaternion(u).add(c).toArray(r,m)}function j(m){g.fromArray(r,m).premultiply(u).toArray(r,m),F(m+4)}function z(m,k){u.setFromAxisAngle(m,k);for(let P of x)if(!P.reaches(c,u))return!1;return!0}return(m,k,P,M,V=0)=>{r.set(m),c.fromArray(m,f),c.z-=V,M&&d.copy(M);for(let A of x)A.read(m);if(x.length&&!z(k,P)){let A=0,C=P;for(let T=0;T<12;T++){let B=(A+C)/2;z(k,B)?A=B:C=B}d.addScaledVector(k,.8*(P-A)).clampLength(0,.3),P=A}for(let{offset:A,weight:C}of b)u.setFromAxisAngle(k,P*C),j(A);u.setFromAxisAngle(k,P);for(let A of p)F(A);for(let A of x)A.apply(m,r,c,u);if(M&&d.lengthSq()>1e-7){c.fromArray(r,v);let A=d.length();u.setFromAxisAngle(d.normalize(),A);for(let C of y)j(C);F(w)}return r}}function ot(e){let a=E(e/.19)*(1-E((e-.21)/.46)),t=E((e-.54)/.18)*(1-E((e-.72)/.28));return a-.14*t}function nt(e,a,t){let i=se(e,!0),o=t?.pose(e,i)??i,s=new R,n=new R,r=Array.from({length:4},()=>({force:new R,age:1/0,duration:0,overhead:!1})),c=0,l=0;return(d,u,g,h,f)=>{let{hero:v,foe:w,events:p}=d;if(f<=0&&l<=0)return g;l=Math.max(0,l-h);for(let F of r)F.age+=h;if(f>0)for(let F of p){let j=F.actor;if(!j||j!==v&&!ue(j))continue;let z=F.impact;if(!z)continue;let m=r[c];c=(c+1)%r.length;let{side:k,weight:P}=z;if(m.age=Math.min(h,1/60),m.duration=.15+.24*P,l=Math.max(l,m.duration),t){t.direct(m,u,F,w);continue}let M=de(u,j)-(u.displayYaw??u.yaw),V=Math.sin(M),A=Math.cos(M),C=z.armored?.46:w.cast||F.kind==="cut"||F.kind==="bolt"?.72:1;m.overhead=z.overhead,z.overhead?m.force.set(.7,.08*k,.04*k):m.force.set(-A+.36*k*V,.82*k,V+.36*k*A),m.force.multiplyScalar((.054+.22*P)*C)}s.setScalar(0),n.setScalar(0);let b=0;for(let{force:F,age:j,duration:z,overhead:m,recoil:k=ot}of r){if(j>=z)continue;let P=j/z,M=k(P);m&&(b+=Math.abs(M*F.x)),s.addScaledVector(F,M),n.addScaledVector(F,.47*k((P-.065)/.935))}let y=s.length(),x=Math.min(y,.37)*a;if(x<3e-4&&n.lengthSq()<1e-7)return g;n.clampLength(0,.18).multiplyScalar(a);let S=Math.min(1,b/Math.max(y,.001));return o(g,s.normalize(),x,n,S,w)}}function lt(e,a=!1,t){let i=new R,o=new R,s=new R,n=a?.32:1,r=e.foe,c=r.health,l=e.visualTime,d=1/0,u=0,g,h,f;function v(b){return b.impact!==void 0}function w(b,y){let x=de(b,y)-b.yaw;return i.set(-Math.cos(x),0,Math.sin(x))}function p(b,y,x){let{foe:S,hero:F,visualTime:j}=e,z=j-l,m=c-S.health,k=r!==S||z<0;r=S,l=j,c=S.health;let P=t&&e.result==="胜利";if(k||e.result&&!P||m>0&&!e.events.some(v)?(h=null,f=null):m>0&&(f=b.recoil,h??=nt(x,n,t),d=1/0,o.setScalar(0),s.setScalar(0)),h)return h(e,b,y,z,m);let M=e.charging||b.clip.startsWith("hammer_dmg_");if(k||!M||e.result)d=1/0;else{d+=z;let B=m>0&&e.events.findLast($=>$.actor===F&&$.kind==="finish"&&$.impactPower>0);B&&(w(b,F),d=Math.min(z,1/60),u=(.12+.16*E(B.impactPower/150))*n)}let V=b.clip==="hammer_idle"&&b.recoil;if(k||M||!He(e.combat,S)||V){if(o.setScalar(0),s.setScalar(0),d<.42){let B=E(d/.068)*(1-E((d-.068)/.17)),$=E((d-.19)/.09)*(1-E((d-.28)/.14));return g??=se(x),g(y,i,u*(B-.16*$))}return y}if(m<=0&&o.lengthSq()<1e-7&&s.lengthSq()<1e-7)return y;m>0&&o.addScaledVector(w(b,F),.125+.155*E(m/85)).clampLength(0,.3);let A=Math.exp(-14*z),C=Math.exp(-64*z);s.multiplyScalar(C).addScaledVector(o,A-C),o.multiplyScalar(A);let T=s.length()*n;return T<3e-4?y:(g??=se(x),g(y,i.copy(s).normalize(),T))}return p.handlesRecoil=b=>b.recoil===f||c>e.foe.health&&e.events.some(v),p}var ve=["cuirass","helmet","shoulder_l","elbow_l","knee_l","tasset_l","shoulder_r","elbow_r","knee_r","tasset_r","chainFront","chainBack","hammer"];function st({count:e,keys:a,bind:t}){let i=e-ve.length,o=[];for(let r=t.pelvis[0]+1;r<Math.min(t.thigh_l[0],t.thigh_r[0]);r++)o.push(r*8);ve.forEach((r,c)=>{/^(knee|tasset)_/.test(r)||o.push((i+c)*8)});let s=r=>e*8+a.indexOf(r)*3,n=["head","chest","neck","leftShoulder","rightShoulder","base","tip"].map(s);return{body:o,anchors:n,hips:s("hips")}}function Ve(e){let{body:a,anchors:t,hips:i}=st(e),o=new R,s=new R,n=new Z,r=new Z;function c(l,d){s.fromArray(l,d).sub(o).applyQuaternion(n).add(o).toArray(l,d)}return(l,d,u,g=0)=>{o.fromArray(l,i),o.z-=g,n.setFromAxisAngle(d,u);for(let h of a)r.fromArray(l,h).premultiply(n).toArray(l,h),c(l,h+4);for(let h of t)c(l,h)}}function je(e,a){return Math.cos(a)*e.x+Math.sin(a)*e.z}function ct(e,{actor:a,kind:t,impact:i}){if(t==="finish")return i.overhead?"stagger-air":"stagger";let{travel:o,side:s}=i;if(!o)return t==="bolt"?"hurt":s>0?"hurt-left":"hurt-right";let n=(a.displayYaw??a.yaw)-(e.displayYaw??e.yaw),r=je(o,n);return Math.abs(r)<.45||Math.abs(o.y)>.8?"hurt":r>0?"hurt-left":"hurt-right"}function ft(e){let a=E(e/.15)*(1-E((e-.29)/.46)),t=E((e-.64)/.15)*(1-E((e-.79)/.21));return a-.1*t}function ut(e,a,{actor:t,impact:i,kind:o,finisher:s,weapon:n},r){let{force:c}=e,{travel:l,weight:d,side:u,armored:g}=i;if(e.overhead=l?l.y<-.65:i.overhead,l){let p=(t.displayYaw??t.yaw)-(a.displayYaw??a.yaw),b=je(l,p),y=Math.cos(p)*l.z-Math.sin(p)*l.x;c.set(.7*y-l.y,.62*b+.09*u,-b)}else if(i.overhead)c.set(1,.08*u,.04*u);else{let p=de(a,t)-(a.displayYaw??a.yaw),b=Math.sin(p),y=Math.cos(p);c.set(-y+.36*u*b,.82*u,b+.36*u*y)}let h=o==="cut"||o==="bolt"&&!s,f=!h&&(o==="heavy"||d>=.7);e.recoil=f?ft:void 0;let v=.047+.285*d**2+(f?.065:0),w=g?.47:r.cast?.78:1;n==="gunner"&&!f&&d<.58?(e.duration=.107+.074*d,c.setLength((.057+.13*d)*w)):c.setLength(v*w*(h?.68:1))}function dt(e,a){let t=Ve(e),i=-1/0;return(o,s,n,r,c,l)=>{l.cast&&(i=l.clock);let d=l.cast?E((l.clock-l.cast.start)*60/8):1-E((l.clock-i)*60/8),u=n*.82*(1-d),g=.62*c,h=a(o,s,n-u,r,g);return u>0&&t(h,s,u,g),h}}var pt={direct:ut,pose:dt};function ht({key:e,type:a,strike:t=0,swing:i}){switch(e){case"plunge":return a==="lane"?"fracture":"floor";case"kick":return"boot";case"rising":case"sweep":case"counter":case"rush":return"body";case"breaker":case"charge":return t===0?"body":"floor";case"spin":return t<2?"body":"floor";case"backstep":return t<3?"body":"floor";case"whirlwind":return i?"body":"floor";default:return"floor"}}var Ce=e=>37+Math.round(60*(e.clock-e.finishedAt)),mt=86,gt=150,we={plunge:[88],eruption:[124],sweep:[69,107],crossing:[84,164],counter:[98],wave:[89,169],caldera:[146,241],refuge:[142],kick:[66],rising:[72],breaker:[77,125],charge:[83,126],backstep:[94,138,177,239],rush:[80],spin:[84,139,182],whirlwind:[92,137,182,227,272,322],pursuit:[86,177]};function yt(e,a){let{cast:t,mind:i}=e;switch(t.key){case"plunge":return i.nightmare?"plunge-cross":i.phase>1?"plunge-fissure":"plunge";case"sweep":return t.scale?"sweep-advance":"sweep";case"crossing":return i.nightmare||i.phase===3?"crossing-triple":"crossing";case"wave":return t.second?"wave-double":"wave";case"caldera":return i.phase===3?"backdraft":"caldera";case"eruption":{if(t.long)return"eruption-long";let o=a.find(s=>s.id===t.mark&&s.owner===e.id);return o&&e.clock>=t.lock&&Math.hypot(o.x-t.from.x,o.z-t.from.z)<o.radius?"eruption-bait":"eruption-short"}default:return t.key}}function te(e,a){let t=(a-e)*60;if(Math.abs(t-Math.round(t))>1e-7)return Math.ceil(t);let i=0;for(let o=e;o<a;o+=1/60)i++;return i}function vt(e,a,t,i){let o=e.key==="refuge",s=Math.min(e.impact-e.start-.746,o?1.6:1/0),n=te(e.start,e.start+s*.65),r=o?71:74;if(a<n)return 24+Math.round((r-24)*a/n);let c=o?100:86,l=t-(i-c);return a<l?r+Math.round((c-r)*(a-n)/(l-n)):i+a-t}function wt(e,a,t){let i=te(e.start,e.impact),o=t[0];if(a<i)return e.key==="caldera"||e.key==="refuge"?vt(e,a,i,o):24+Math.round((o-24)*a/i);if(!e.follow||t.length===1)return o+a-i;let s=te(e.start,e.follow);if(e.key==="whirlwind"){if(e.index===e.sweeps&&a>=s)return t.at(-1)+a-s;let l=o+a-i;return e.sweeps===3&&l>=160?l+90:l}let n=e.index??1;if(a>=s)return t[n]+a-s;let r=e.last?te(e.start,e.last):i,c=t[n-1];return c+Math.round((t[n]-c)*(a-r)/(s-r))}function bt(e,a=[]){let{cast:t}=e;if(!t||!we[t.key])return null;let i=Math.round((e.clock-t.start)*60);return{id:yt(e,a),frame:wt(t,i,we[t.key])}}async function hr(){let[e,a]=await Promise.all([ge(W.asset),ge(rt)]);return(t,i)=>{let o=lt(t,i,pt),s;function n(r,c,l){if(!s){let d={...l,clips:{}};Ne(d,e),it(d,a),s=zt(t,d,o)}return o(r,s(r),l)}return n.handlesRecoil=()=>!0,n}}var le=e=>Math.round(e*60),be=(e,a,t)=>e.offset+Math.min(e.frames,Math.max(0,a))*t,xt=new R(1,0,0);function xe({id:e,frame:a,breath:t=0}){return e==="stagger"?(.45+.04*t)*E((a-54)/18)*(1-E((a-76)/21)):e==="death"?(.21*E((a-79)/11)-.09*E((a-90)/9))*(1-E((a-112)/19)):0}function kt(e,a,t,i,o,s){if(!(e.trinity&&e.trinity.target===e.foe.id)&&!(t?.caught&&(e.foe.stun>0||a.clip==="hammer_dmg_l_big")))return;let n=t?.caught?i-t.start:1/0;if(o&&o!==t?.contact&&(n>=10||o.kind==="finish"||!t?.contact)){let r=ct(a,o);return{id:r,frame:r==="stagger-air"?129:38,caught:!0,contact:o}}if(t?.caught&&t.contact){let r=t.frame+i-t.tick;if(r<s[t.id].frames)return{id:t.id,frame:r,caught:!0,contact:t.contact}}return{id:"idle",frame:i%s.idle.frames,caught:!0}}function zt(e,a,t){let{stride:i}=a,o=Object.fromEntries(pe.map(({base:z,take:m})=>[z.id,a.clips[m]])),s=Ve(a),{blend:n,step:r,adjustFoot:c}=Ue(a),l=new Float32Array(a.count*4),d=new Float32Array(i),u={samples:new Float32Array(i*2),offset:0,frames:0},g={current:d,from:u.samples},h=z=>a.count*8+a.keys.indexOf(z)*3+1,f=h("leftFoot"),v=h("rightFoot"),w,p,b,y,x,S;function F(z,m,k,P,M){let V=A=>u.samples[A]*(1-M)+k[P+A]*M-d[A];c(d,0,z,V(m),V(m-1),V(m+1))}function j(z,m,k,P){if(e.result==="胜利")return{id:"death",frame:Ce(m)};let M=bt(m,e.dangers);if(M)return{...M,cast:m.cast};let V=kt(e,z,p,k,P,o);if(V)return V;let A=p?k-p.start:0;if(m.stun>0||z.clip==="hammer_dmg_l_big"){if(p?.id==="eruption-bait"&&p.frame>=120)return{id:p.id,frame:Math.max(124,p.frame+k-p.tick)};if(z.y>0||p?.id==="stagger-air")return z.y>0?(S=null,{id:"stagger-air",frame:Math.min(129,108+(p?.id==="stagger-air"?A:0))}):(S??=k,{id:"stagger-air",frame:130+k-S});let T=p?.id==="stagger"?A:0,B=e.charging?0:Math.max(0,21-le(m.stun)),$=Math.min(38+T,76+B);if($!==76)return{id:"stagger",frame:$};let Y=.5-.5*Math.cos((T-38)*Math.PI/38);return{id:"stagger",frame:$,breath:Y*E((m.stun-.35)/.07)}}if(z.clip==="hammer_dmg_f"||z.clip===ne.idle&&z.recoil&&!t?.handlesRecoil(z))return{id:"hurt",frame:38+(p?.id==="hurt"&&p.recoil===z.recoil?A:0),recoil:z.recoil};if(z.clip===ne.clip){let T=25+(p?.id==="jog"?A:0);return{id:"jog",frame:T<84?T:42+(T-84)%42}}let C=z.footwork?.tracks[0];return C?{id:C.clip===ne.left?"turn-left":"turn-right",frame:24+le(C.time)}:p&&p.id!=="idle"&&p.id!=="jog"&&p.frame<o[p.id].frames?{id:p.id,frame:p.frame+k-p.tick}:{id:"idle",frame:k%o.idle.frames}}return z=>{let{foe:m}=e,k=le(m.clock);w!==m&&(w=m,p=b=S=null);let P=e.charging&&e.events.findLast($=>$.impact&&($.damage??$.impactPower)>0&&($.actor===e.hero||$.actor&&ue($.actor)));if(p?.tick===k&&(!P||p.contact===P))return d;let M=j(z,m,k,P),V=o[M.id],A=be(V,M.frame,i),C=!p||M.id!==p.id||M.cast&&M.cast!==p.cast||M.contact!==p.contact||M.id==="hurt"&&M.recoil!==p.recoil;if(M.start=C?k:p.start,M.tick=k,p&&(C||M.id==="jog"&&M.frame<p.frame)){let $=!C,Y=p.id==="jog"&&C,U=p.id==="idle"&&(M.id==="jog"||M.id.startsWith("turn-")),I=M.id==="stagger"||M.id==="stagger-air"||M.id==="death";b||Y||I||M.caught||M.id==="hurt"||xe(p)?(u.samples.set(d),b={clip:u,frame:0}):b={clip:o[p.id],frame:p.frame-p.tick},Y&&!I&&(b.brake=!0,g.x=p.x,g.z=p.z,g.yaw=p.yaw,g.entry=Math.min(d[f],d[v])>.21),y=k,M.caught?x=M.contact?M.id==="stagger-air"?10:5:13:I?x=5:U?x=1:$?x=13:Y?x=15:x=M.cast?.chain===2?20:M.cast?.chain===3?14:7,l.fill(0)}let T=k-y+1;if(b&&T<x){let $=be(b.clip,b.frame+k,i),Y=E(T/x);if(n(d,0,b.clip.samples,$,V.samples,A,Y,l),M.caught&&(M.id==="hurt-left"||M.id==="hurt-right")&&(F(0,f,V.samples,A,Y),F(1,v,V.samples,A,Y)),b.brake){g.fade=T/x;for(let U=0;U<i;U++)g.from[i+U]=V.samples[A+U];r(g,z,i)}}else if(M.breath)b=null,n(d,0,V.samples,A,V.samples,A-3*i,M.breath);else{b=null;for(let $=0;$<i;$++)d[$]=V.samples[A+$]}let B=xe(M);return B&&s(d,xt,B),M.id==="jog"&&(M.x=z.x,M.z=z.z,M.yaw=z.displayYaw??z.yaw),p=M,d}}function Te(e,a,t,i){let{geometry:o}=a,s=4*i.length,n=new De(new Float32Array(t*s),s);n.setUsage(Qe);for(let[r,c]of i.entries())o.setAttribute(c,new Xe(n,4,r*4));return o.instanceCount=0,a.frustumCulled=!1,a.visible=!1,e.add(a),{mesh:a,begin(){o.instanceCount=0},end(){a.visible=o.instanceCount>0,a.visible&&(n.clearUpdateRanges(),n.addUpdateRange(0,o.instanceCount*s),n.needsUpdate=!0)},dispose(){a.removeFromParent(),a.material.dispose(),o.dispose()}}}function Oe(e,a,t,i,o,s,n){let r=new _e;r.setAttribute("position",new Ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let c=new Fe(r,new Pe({uniforms:{uNoise:o},vertexShader:`attribute vec4 origin, shape, state;
`+s,fragmentShader:Le+n,transparent:!0,depthWrite:!1,side:Ze,forceSinglePass:!0}));return c.name="Ors • "+a,c.renderOrder=i,{...Te(e,c,t,["origin","shape","state"]),put(l,d,u,g,h,f,v,w,p,b,y,x){if(r.instanceCount===t)return;let S=r.instanceCount++;r.attributes.origin.setXYZW(S,l,d,u,g),r.attributes.shape.setXYZW(S,h,f,v,w),r.attributes.state.setXYZW(S,p,b,y,x)}}}var Mt=`
  varying vec4 local, params;
  varying vec3 floorPoint;
  void main(){
    vec2 offset = position.xy * shape.xy;
    vec2 p = origin.xz + vec2(shape.w,-shape.z)*offset.x + shape.zw*offset.y;
    local = vec4(offset, shape.xy);
    params = state;
    floorPoint = vec3(p, origin.w);
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, .003, p.y, 1.);
  }
`,St=`
  varying vec4 local, params;
  varying vec3 floorPoint;

  vec2 splitStone(vec2 grid) {
    vec2 cell = floor(grid), uv = fract(grid);
    vec2 best = vec2(8.);
    for (int y = -1; y <= 1; ++y) {
      for (int x = -1; x <= 1; ++x) {
        vec2 o = vec2(float(x), float(y));
        vec3 h = fract((cell+o).xyx * vec3(.1031,.103,.0973));
        h += dot(h, h.yzx + 33.33);
        vec2 site = .09 + .82 * fract((h.xx + h.yz)*h.zy);
        vec2 to = o + site - uv;
        float d = dot(to,to);
        best = vec2(min(best.x,d),min(best.y,max(best.x,d)));
      }
    }
    return sqrt(best);
  }

  void main(){
    vec2 p = local.xy;
    float r = length(p);
    float age = params.y;
    float width = local.z;
    float power = params.z;
    float kind = params.x;
    float inside = params.w;
    float aa = max(.002, .53*max(length(dFdx(p)),length(dFdy(p))));
    float border = 1.-smoothstep(12.4,12.65,length(floorPoint.xy));
    float cover = 1.-smoothstep(.72,1.,r/width);
    if(kind == 1.) cover = (1.-smoothstep(.67,1.,abs(p.x)/width))*(1.-smoothstep(.94,1.,abs(p.y)/local.w));
    if(kind >= 2.) cover = smoothstep(inside-.028,inside+.085,r)*(1.-smoothstep(.95,1.,r/width));
    if(kind == 3.) cover = (1.-smoothstep(.42,1.95,abs(r-inside)))*step(r,inside+.04);
    if(border*cover < .001) discard;
    vec2 uv = floorPoint.xy + floorPoint.z * 69.;
    float chips = field(uv * 19.);
    float wear = cloud(uv * 3.2) - .5;
    float fleck = field(uv * 8.6);
    float core = 0.;
    float front = 0.;
    float strength = 1.;
    vec2 grid = p;
    if(kind == 0.) {
      float radial = r / width;
      float rim = radial + .23*wear;
      core = 1.-smoothstep(.03,.24,rim);
      strength = 1.-smoothstep(.12,.96,rim);
      front = 1.-smoothstep(.015,.16,abs(rim-(.12+age*3.8)));
      grid *= 2.5/(.72+r*.8);
    } else if(kind == 1.) {
      float seam = abs(p.x+.53*(field(vec2(p.y*2.,floorPoint.z*79.))-.5)+.31*wear);
      core = 1.-smoothstep(.02,.21,seam);
      strength = 1.-smoothstep(.12,width,seam);
      grid *= vec2(2.3,1.27);
    } else if(kind == 2.) {
      strength = .52+.44*field(uv*1.4);
      core = 1.-smoothstep(.02,.44,abs(r-inside-.26+.27*wear));
      front = 1.-smoothstep(.03,.95,abs(r-inside-25.*age+.51*wear));
    } else {
      strength = 1.-smoothstep(.04,1.83,abs(r-inside));
      front = strength;
    }
    vec2 cells = splitStone(grid + floorPoint.z*31. + vec2(.274*wear, .185*(fleck-.5)) + .045*(chips-.5));
    float edge = cells.y-cells.x;
    float aperture = (.008+.077*strength)*(.32+fleck+.74*wear);
    float aaEdge = min(.28,aa*1.6);
    float split = 1.-smoothstep(aperture-aaEdge,aperture+aaEdge,edge);
    float bevel = 1.-smoothstep(aperture,aperture+.09+aaEdge,edge);
    float cut = max(split, core*(.64+.36*fleck));
    float heat = power*(.19 + .81*strength + .53*front)*(.58+wear*1.18+.4*chips);
    float cooling = kind == 3. ? .32 : exp(-1.73*age);
    float fire = heat*cooling;
    vec3 rock = vec3(.008,.006,.009) + vec3(.068,.049,.053)*(.5+wear)*chips;
    rock += vec3(.12,.11,.105)*max(0.,bevel-split)*fleck;
    vec3 molten = vec3(1.65,.024,.002) + vec3(2.1,.42,.014)*smoothstep(.57,1.21,fire);
    vec3 color = mix(rock,vec3(.006,.002,.003),cut);
    color += fire * (molten*cut + vec3(.42,.042,.004)*(bevel+core+front*.7));
    float mask = max(cut, max(bevel*.74, strength*(.49+wear)+front*.46));
    float fade = 1.-smoothstep(1.,4.1,age);
    gl_FragColor = vec4(color, min(1.,mask)*cover*border*fade);
    ${ce}
  }
`;function _t(e,a){return Oe(e,"Cooling fractures",32,16,a,Mt,St)}var At=`
  varying vec4 flow;
  varying vec4 params;
  void main(){
    float h = position.y*.5+.5;
    vec3 pos = origin.xyz + h * vec3(shape.z,shape.y,shape.w);
    vec4 v = viewMatrix * vec4(pos,1.);
    v.x += position.x * shape.x;
    flow = vec4(position.x,h,origin.w,smoothstep(1.2,4.7,-v.z));
    params = state;
    gl_Position = projectionMatrix * v;
  }
`,Ft=`
  varying vec4 flow;
  varying vec4 params;
  void main(){
    float h = flow.y, t = params.y;
    vec2 wind = vec2(37., 93.) * flow.z;
    float fire = params.x;
    vec2 uv = flow.xy*vec2(3.15,4.23) + wind - vec2(.75, 2.3 + 7.6*fire)*t;
    float billow = cloud(uv) - .5;
    float bend = field(.71*uv + billow) - .5;
    float x = flow.x + (.47*bend + .83*billow)*(.47+h);
    float n = cloud(uv * vec2(3.81,2.1) + 1.7*billow + vec2(t, -t*3.));
    float detail = 1.37*billow+.98*(n-.5);
    float alpha;
    vec3 color;
    if(fire > .5){
      float tongue = 1.-abs(x)*1.37 - h*1.21 + detail*(.67+.74*h);
      tongue += .24*(field(uv*vec2(4.2,1.36)+bend)-.5);
      float flame = smoothstep(-.05,.58,tongue);
      float core = smoothstep(.16,.97,tongue + .23*n-.32*t);
      color = mix(vec3(.31,.012,.003),vec3(1.78,.112,.008),flame);
      color += vec3(3.15,1.17,.105)*core*core;
      alpha = smoothstep(-.18,.15,tongue)*(.57+.41*flame);
    } else {
      vec2 q = vec2(x,1.82*h-.78);
      float density = 1. - dot(q,q)*1.52 + detail*1.13;
      float light = clamp(.45+1.23*billow+.46*h,0.,1.);
      color = mix(vec3(.026,.019,.025),vec3(.19,.144,.122),light);
      color += vec3(1.62,.20,.018)*params.w*max(0.,1.-h*1.31)*(.51+.84*n);
      alpha = smoothstep(.04,.87,density)*.67;
    }
    alpha *= (1.-smoothstep(.7,1.,abs(flow.x))) * (1.-smoothstep(.74,1.,h));
    alpha *= smoothstep(0.,.112,h+.042*detail)*flow.w*params.z;
    gl_FragColor = vec4(color, min(.94,alpha));
    ${ce}
  }
`;function Pt(e,a){return Oe(e,"Flame and ash",160,18,a,At,Ft)}var ke=320,Vt=`
  attribute vec4 fragmentCenter, tumble;
  varying vec3 worldPoint, split;
  varying vec2 furnace;
  varying float visibility;

  mat2 turn(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, s, -s, c);
  }

  void main() {
    vec2 seed = tumble.xy;
    float age = tumble.z;
    vec3 chip = position;
    chip.y *= .56 + seed.x * .92;
    chip.z *= .54 + seed.y * .61;
    chip.x += chip.y * (seed.y - .5) * .54;
    split = vec3(position.xz, step(0., position.y));
    if (tumble.w < 0.) {
      chip = position * vec3(1., 1.99, 1.21);
      split = chip;
    }
    chip.xy *= turn(6.28 * seed.y + age * (3.7 + seed.x * 9.));
    chip.xz *= turn(6.28 * seed.x + age * (seed.y * 16. - 8.));
    worldPoint = fragmentCenter.xyz + chip * fragmentCenter.w;
    furnace = vec2(tumble.w, seed.x);
    vec4 view = viewMatrix * vec4(worldPoint, 1.);
    visibility = smoothstep(.9, 2.6, -view.z);
    gl_Position = projectionMatrix * view;
  }
`,jt=`
  varying vec3 worldPoint, split;
  varying vec2 furnace;
  varying float visibility;

  float crust(vec3 p) {
    p += .075 * sin(6.1 * p.yzx + sin(8. * p.zxy)) + .031 * sin(19. * p.zxy);
    vec3 q = abs(fract(p) - .5);
    float diagonal = dot(q, vec3(1.)) - .75;
    vec3 face = diagonal < 0. ? .5 - q : q;
    return min(abs(diagonal) * .57735, min(face.x, min(face.y, face.z)));
  }

  void main() {
    vec3 normal = normalize(cross(dFdx(worldPoint), dFdy(worldPoint)));
    ${Ie("visibility")}
    float light = max(0., dot(normal, vec3(-.41, .82, -.4)));
    float rim = 1. - max(0., dot(normal, normalize(cameraPosition - worldPoint)));
    float hot = abs(furnace.x);
    vec3 basalt = vec3(.012, .012, .019) + vec3(.109, .134, .19) * light;
    basalt *= .64 + .47 * furnace.y;
    basalt += vec3(.08, .096, .13) * rim * rim;
    basalt += vec3(.23, .038, .005) * hot * max(0., -normal.y);
    if (furnace.x < 0.) {
      vec3 p = split * 1.58 + furnace.y * 12.;
      float chips = crust(p * 3.08);
      float edge = crust(p + chips * .108);
      float lava = 1. - smoothstep(.004, .033 + .16 * chips, edge);
      float radiance = exp(-16. * edge);
      basalt *= .33 + 3.1 * chips;
      basalt += vec3(1.19, .035, .002) * hot * (radiance + .4 * rim * rim + .19 * exp(-50. * chips));
      basalt += vec3(3.1, .61, .035) * hot * hot * lava;
    } else {
      float grain = dot(split.xy, vec2(8., 13.)) + 48. * furnace.y;
      float vein = .79 + .081 * sin(grain) + .035 * sin(grain * 3.);
      float cut = 1. - smoothstep(.013, .145, abs(vein - split.z));
      float ember = cut * smoothstep(-.53, .65, cos(grain * .42));
      basalt += vec3(3.1, .33, .018) * hot * hot * ember;
    }
    gl_FragColor = vec4(basalt, 1.);
    ${ce}
  }
`;function Ct(){let e=new _e;e.setAttribute("position",new Ae([.89,.16,.09,.12,.29,-.72,-.58,.37,-.38,-.89,.15,.26,.26,.39,.56,.66,-.26,.19,.24,-.33,-.53,-.54,-.19,-.48,-.71,-.28,.19,.14,-.14,.64],3));let a=[0,1,2,0,2,4,2,3,4,5,7,6,5,9,7,7,9,8];for(let t=0;t<5;t++){let i=(t+1)%5;a.push(t,t+5,i+5,t,i+5,i)}return e.setIndex(a),e}function Tt(e){let a=Ct(),t=new Fe(a,new Pe({vertexShader:Vt,fragmentShader:jt}));t.name="Ors • Basalt shards";let i=Te(e,t,ke,["fragmentCenter","tumble"]),{fragmentCenter:o,tumble:s}=a.attributes;return{...i,shard(n,r,c,l,d,u,g,h=!1){if(l<=0||u<0||a.instanceCount===ke)return;let f=a.instanceCount++;o.setXYZW(f,n,r,c,l),s.setXYZW(f,_(d),_(d+163),u,h?-g:g)}}}var ze=[1,.09,.004],Ot=[1,.36,.045];function Bt(e,a,t,i,o,s,n,r,c){let l=n*(2.5+2.8*r);e.put(t,i+.34*n,o,_(a),1.54*n,l*1.19,.24,-.13,0,s,.72*c,.38);for(let d=0;d<6;d++){let u=a+13*d,g=X*(d+_(u))/6+s*1.67,h=Math.sin(g),f=Math.cos(g),v=n*(.43+_(u+1)*.28),w=n*(.32+_(u+2)*.58),p=l*(.47+.61*_(u+3));e.put(t+h*v,i-n*.44,o+f*v,_(u+4),n*.83,p,f*w,-h*w,1,s*.63,.92*c,0)}}function $t({basalt:e,plumes:a,a:t,b:i},o,s,n){let{x:r,z:c,id:l,clock:d,start:u,impact:g,lock:h=u}=o,f=d-u,v=f/(g-u),w=l*107+37,p=O(0,.18,f);if(!p)return;let b=.43+5.1*(1-v*v),y=O(9.5,5.9,Math.hypot(r-s.eye.x,c-s.eye.z)),x=y*O(3.7,1.7,b),S=p*(n?.46:.61+.24*O(h-.18,h+.17,d))*(1-.21*y-.26*x),F=n?.63:(.76+v*.62)*(1-.47*y),j=O(g-.063,g,d);if(e.shard(r,b,c,S*(1-.34*j),w,n?0:f*.24,F,!0),!n){Bt(a,w,r,b,c,f,S*(1-.6*j),v,1-.31*y-.32*x),t.set(r,b-.15*S,c),s.flare(t,S*1.68,S*1.5,ze,(.48-.36*y)*F);for(let z=0;z<33;z++){let m=w+z*41,k=(f*(1.38+_(m))+_(m+1))%1,P=X*_(m+2)+k*1.27,M=Math.sin(P),V=Math.cos(P),A=S*(.65+(1.31+_(m+3))*k*(1-k)+j*.45),C=b+S*(k*(1.64+2.53*v)-.47),T=O(0,.17,k)*O(1,.44,k);if(t.set(r+M*A,C,c+V*A),z<8){let B=S*(.11+.16*_(m+4))*T;e.shard(t.x,C,t.z,B,m,f,F)}else{let B=S*(.09+.38*_(m+4));i.set(t.x+V*B*.39,C+B,t.z-M*B*.39),s.line(t,i,S*(.009+.019*_(m+5)),z%3?ze:Ot,F*T*4.3)}}}}var Me=[1,.086,.004],Be=[1,.45,.066],N=13;function he(e,a,t,i,o,s,n,r,c,l,d){let u=c/N,g=n-u,h=g<0?n*(c-N*n):Math.max(0,g*(.31*c-N*g)),f=Math.min(n,u)+.46*Math.max(0,Math.min(g,.31*u)),v=r*f,w=l*O(.91,.31,g);if(w<=0)return;let p=t+o*v,b=i+s*v;if(p*p+b*b>160)return;let y=h+w*(.59-.85*O(.23,.93,g));e.shard(p,y,b,w,a,Math.min(n,u*1.32),d*O(.85,.04,n))}function ee(e,a,t,i,o,s,n,r,c,l,d,u,g){let h=s+l*(u-N*l);if(h<.01)return;let f=g*O(.72,.07,l);if(f<.02)return;let v=d*l/(1+l),w=.007+_(i)*.027,p=.006+_(i+1)**2*.016;a.set(o+r*v,h,n+c*v),t.set(a.x-r*d*w,h-(u-2*N*l)*w,a.z-c*d*w),e.line(a,t,p,i%3?Be:Me,f*4.7),p>.013&&e.flare(a,p*3.6,p*3.6,Me,f*.79)}function $e(e,a,t,i,o,s,n,r,c,l){let d=.39+.26*_(a),u=n/d;if(u<0||u>=1)return;let g=(.1+.9*O(0,.27,u))*O(1,.37,u),h=l*g;e.put(t,.012,i,_(a+3),r*(.6+.67*u),c*g,o*h,s*h,1,n,O(1,.48,u),0)}function me(e,a,t,i,o,s,n,r,c,l){let d=n/(.76+.46*_(a));if(d<=0||d>=1)return;let u=c*(1-(1-d)**3),g=r*(.45+.89*d),h=r*(.47+.86*d),f=O(0,.12,d)*O(1,.18,d);e.put(t+o*u,.02+.27*d*d,i+s*u,_(a+1),g,h,o*.25,s*.25,0,n,f,l*O(.68,0,d))}function qt(e,a){let{field:t,age:i,seed:o,power:s,spin:n,point:r}=e;if(n||t.type==="wave"||r.y>1.35)return;let c=t.type==="nova",l=t.type==="lane",d=l?15:c?44:13;for(let u=0;u<(l?t.lanes.length:1);u++){let g=t.lanes[u];for(let h=0;h<d;h++){let f=179*t.id+u*717+h*27,v=(h+_(f))/d,w=h%2?1:-1,p=l?g.yaw:(v+o)*X,b=Math.sin(p),y=Math.cos(p),x=c?t.inner+_(f+1)*1.04+.32:.36+.57*_(f+1),S=l?g.x+g.length*v*b+w*y*.34:(c?e.x:r.x)+b*x,F=l?g.z+g.length*v*y-w*b*.34:(c?e.z:r.z)+y*x;if(S*S+F*F>155)continue;let j=i-_(f+2)*.085;if(j<=0)continue;let z=(.12+.24*_(f+3))*Math.min(1.18,s),m=O(0,.11,j)*O(2.6,.62+_(f+4),j),k=z*(.88*m-.84+.43*O(.34,.11,j)*m);a.shard(S,k,F,z,f,.06*m,s*O(1.27,0,j))}}}function Et(e,a,t){let{basalt:i,plumes:o,a:s,b:n}=a,{field:r,x:c,z:l,age:d,power:u,spin:g,point:h,seed:f}=e,{type:v,key:w,radius:p,yaw:b}=r,y=v==="brand"||v==="vent",x=g||w==="sweep"||v==="counter"||w==="backstep"&&r.strike===2,S=w==="rush"||w==="pursuit"||w==="breaker"||w==="charge"||w==="rising"||w==="kick",F=g?18:y?44:28,j=p*(y?.76:.88),z=x||y?c:h.x,m=x||y?l:h.z,k=Math.atan2(h.x-c,h.z-l),P=v==="brand";for(let M=0;M<F;M++){let V=r.id*977+M*31,A=(M+_(V))/F,C=x?k-X*A:S&&M%3?b+3.1*(A-.5):X*(f+A),T=Math.sin(C),B=Math.cos(C),$=P&&M%4===0,Y=d-($?0:x?A*.175:_(V+1)*.066);if(Y<0)continue;let U=$?.39:x?j*(.82+.21*_(V+2)):y?j*_(V+2):_(V+2)*.43,I=z+U*T,G=m+U*B,K=x?-B*.87+.4*T:T,J=x?T*.87+.4*B:B,ae=(.65+_(V+3)*3.3)*(x?1.04:u)+($?3.4:0),ie=(2.6+_(V+4)*5.38)*(y?1.26:x?.54:u),Ee=(.048+.181*_(V+5)**2)*(x?.61:u);if(he(i,V,I,G,K,J,Y,ae,ie,Ee,y?1:.78),M%2===0){let oe=(x?1.25:.55+_(V+7))*u,Re=(y?1.48+_(V+6)*2.32:.62+_(V+6)*1.2)*u;$e(o,V,I,G,K,J,Y,y?.81:.52,Re,oe)}else{let oe=x?.57:j*(.73+.31*_(V+8));me(o,V,I,G,K,J,Y,.81+_(V+9)*.76,oe,u)}Y<.72&&(ee(t,s,n,V,I,.08,G,K,J,Y,3+ae*1.8,ie*1.17,u),ee(t,s,n,V+8,I,.11,G,K,J,Y,6+ae*2.7,ie*.87,u))}}function qe(e,a,t,i,o,s,n,r,c,l){if(c<0||o*o+s*s>155)return;let{basalt:d,plumes:u,a:g,b:h}=a,f=.43+_(i+3)*1.45,v=3.9+_(i+4)*5.8;he(d,i,o,s,n,r,c,f,v,.059+.184*_(i+5)**2,1),$e(u,i,o,s,n,r,c,.71+_(i+6)*.53,l,.31+_(i+7)*.54),i%2&&me(u,i,o,s,n,r,c,1.43,f*.65,1.06),ee(t,g,h,i,o,.065,s,n,r,c,f*2.4,v*1.26,e.power),ee(t,g,h,i+1,o,.071,s,-n,-r,c,f*1.9,v*.94,e.power)}function Rt(e,a,t){for(let i of e.field.lanes){let o=Math.sin(i.yaw),s=Math.cos(i.yaw),n=Math.ceil(i.length*1.22),r=(e.x-i.x)*o+(e.z-i.z)*s,c=Math.round((i.yaw+e.field.id)*851);for(let l=0;l<n;l++){let d=c+l*41,u=i.length*(l+.25+.5*_(d))/n,g=.62*(_(d+1)-.5),h=i.x+u*o+g*s,f=i.z+u*s-g*o,v=e.age-Math.abs(u-r)*.01,w=l%2?1:-1;qe(e,a,t,d,h,f,s*w,-o*w,v,1.15+_(d+2)*2.68)}}}function Yt(e,a,t){let{inner:i,radius:o,id:s}=e.field;for(let n=0;n<86;n++){let r=s*977+n*41,c=n*2.39996323,l=Math.sin(c),d=Math.cos(c),u=e.field.key==="refuge"&&n%2===0,g=u?o*Math.sqrt(_(r)):i+.6+(n%2?.44*_(r):(o-i-.6)*_(r)),h=(u?0:e.x)+g*l,f=(u?0:e.z)+g*d;if(u&&Math.hypot(h-e.x,f-e.z)<i+.6)continue;let v=e.age-.023*(g-i)-_(r+1)*.064;qe(e,a,t,r,h,f,l,d,v,2.35+_(r+2)*3.88)}}function Lt(e,a,t){let{basalt:i,plumes:o,a:s,b:n}=a,{front:r,field:c}=e,l=c.radius/c.duration,d=Math.max(0,r-l*.58)/c.radius,u=Math.min(1,r/c.radius),g=Math.ceil(u*u*216);for(let h=Math.floor(d*d*216);h<g;h++){let f=c.id*227+h*61,v=c.radius*Math.sqrt((h+.5)/216),w=(r-v)*c.duration/c.radius;if(w<=0||w>.58)continue;let p=h*2.39996323,b=Math.sin(p),y=Math.cos(p),x=e.x+b*v,S=e.z+y*v;x*x+S*S>156||(he(i,f,x,S,b,y,w,.91,2.3+_(f)*1.55,.08+.103*_(f+1),.4),h%3===0&&me(o,f,x,S,b,y,w*1.97,1.3,.65,.15),ee(t,s,n,f,x,.08,S,b,y,w,4.2,3.6+_(f+2)*3.1,.88))}}function Wt(e,a){let t=Tt(e),i=Pt(e,a),o=L(),s=L(),n={basalt:t,plumes:i,a:o,b:s};return{basalt:t,plumes:i,meshes:[t.mesh,i.mesh],begin(){i.begin(),t.begin()},meteor(r,c,l){$t(n,r,c,l)},swing(r,c){let l=r.get(0);for(let d=1;d<r.size;d++){let u=r.get(d-1),g=r.get(d),h=l.time-g.time;if(h>.19)break;let f=u.time-g.time;if(f<.001)continue;let v=u.tip.distanceTo(g.tip)/f,w=O(4,17,v)*r.sweep*O(.19,.015,h);if(w<.02)continue;let p=Math.round(g.time*1e3);o.lerpVectors(g.base,g.tip,.94),s.subVectors(g.tip,u.tip).normalize();let b=.53+.57*_(p);i.put(o.x,o.y-.23+h*1.7,o.z,_(p+1),.41,b,s.x*.43,s.z*.43,1,h,.7*w,0);for(let y=0;y<3;y++){let x=p+y*137;o.lerpVectors(g.base,g.tip,.78+.29*_(x+2)),o.y+=.47*(_(x+3)-.5)+h*(1.2+_(x+4)),s.lerpVectors(u.tip,g.tip,1.3).sub(g.tip).clampLength(0,.18).add(o),c.line(o,s,.009+.012*_(x+5),Be,w*4.8)}}},draw(r,c){r.age<2.71&&qt(r,t);let{type:l}=r.field;if(l==="wave")return Lt(r,n,c);r.age>1.89||(l==="lane"?Rt(r,n,c):l==="nova"?Yt(r,n,c):Et(r,n,c))},end(){i.end(),t.end()},dispose(){i.dispose(),t.dispose()}}}var Ht=[1,.13,.009],Ut=[1,.42,.063],It=[1,.77,.42],Dt={plunge:1.17,eruption:1.36,counter:1,rush:1,crossing:1.07,caldera:1.25,refuge:1.25,kick:.57,rising:.91},Qt=4.1;function Xt({key:e,strike:a,type:t,swing:i}){return e==="whirlwind"?i?.55:1.24:e==="sweep"?a?1:.79:e==="spin"?a<2?.55:1.24:e==="backstep"?a===3?1.12:.63:e==="pursuit"?a?1.23:.89:e==="breaker"||e==="charge"?a?1.26:.76:t==="wave"?1.09:Dt[e]??.84}function Zt(e,a){let{x:t,z:i,field:o,age:s,power:n,seed:r,spin:c}=a,{radius:l,inner:d,type:u,lanes:g,yaw:h}=o;if(u==="lane")for(let f of g){let v=Math.sin(f.yaw),w=Math.cos(f.yaw),p=f.length*.5;e.put(f.x+p*v,0,f.z+p*w,r,l,p,v,w,1,s,n,0)}else if(u==="wave")!a.cancelled&&a.front>0&&a.front<=l+1.95&&e.put(t,0,i,r,a.front,a.front,0,1,3,s,n,a.front);else if(u==="nova"||c){let f=o.key==="refuge"?l+Math.hypot(t,i):l;e.put(t,0,i,r,f,f,0,1,2,s,n,c?l*.72:d)}else e.put(t,0,i,r,l,l,Math.sin(h),Math.cos(h),0,s,n,0);if(a.ground){let{point:f}=a,v=1.46*n;e.put(f.x,0,f.z,r,v,v,0,1,0,s,n,0)}}function Gt(e,a,t){let{field:i}=e,o=i.radius/i.duration;for(let n of a)if(n.volcanic&&n.id===i.id){e.front=o*(n.clock-n.impact),e.lastWave=t;return}let s=t-e.lastWave;e.front+o*(s+1/60)<i.radius&&(e.cancelled=!0),e.front+=o*s,e.lastWave=t}function Kt(e,a={value:null},t,i){let o=_t(e,a),s=Wt(e,a),n=Array.from({length:12},()=>({point:L(),field:null})),r=0;function c(f,v,w,p){let{x:b,z:y,cinder:x,actor:S}=f;if(!x)return!1;let F=n[r];r=(r+1)%n.length;let j=Xt(x)*(p?.48:1),z=x.swing||x.key==="spin"&&x.strike<2,m=x.key==="plunge"&&x.type==="lane",k=F.point.set(b,.12,y),P=x.key==="kick"?S?.leftFoot:S?.tip;!m&&P&&k.copy(P),!z&&k.y<=1.35&&(k.y=.12);let M=!m&&!z&&x.type!=="nova"&&k.y<1.24&&Math.hypot(k.x-b,k.z-y)>.8;return Object.assign(F,{x:b,z:y,field:x,spin:z,ground:M,power:j,seed:_(107*x.id+37),start:v,front:0,lastWave:v,cancelled:!1}),w.position.copy(k),w.position.y=Math.max(.89,k.y),w.color.setRGB(1,.16,.019),w.intensity=Math.min(57,j*j*36),!0}function l(f,v,w,p,b){o.begin(),s.begin();for(let y of w)y.volcanic&&y.type==="brand"&&!y.fired&&y.clock>=y.start&&y.clock<y.impact&&s.meteor(y,f,p);!p&&b?.sweep>.02&&s.swing(b,f),t&&(t.w=0);for(let y of n){if(!y.field)continue;let{field:x,point:S,power:F}=y;if(y.age=v-y.start,y.age>=Qt){y.field=null;continue}let j=x.type==="wave";if(j&&Gt(y,w,v),t&&!p&&!y.cancelled){let z=j?y.front:y.age*23,m=F*O(32,1,z)*(j?.61:.87);m>t.w&&t.set(y.x,y.z,z,m)}if(Zt(o,y),!p&&!y.cancelled&&s.draw(y,f),y.age<.32){let z=F*Math.exp(-y.age*17);f.flare(S,1.83,.84,Ht,z*1.46),f.flare(S,.73,.56,Ut,z*3.6),f.flare(S,1.4,1.4,It,z*1.3,Q.star)}}i?.(f,v,p,b,s),o.end(),s.end()}function d(){for(let f of n)f.field=null;r=0,t&&(t.w=0),o.begin(),o.end(),s.begin(),s.end()}function u(f){return f.volcanic&&f.fired&&f.type!=="wave"}function g(){o.dispose(),s.dispose()}function h(f){Ye([o.mesh,...s.meshes],f)}return{trigger:c,draw:l,clear:d,replaces:u,dispose:g,prepare:h,trailBrush:Q.molten}}var Jt=["leftShoulder","rightShoulder","head"],Nt=[1,.88,.74];function er(e,a,{actor:t,impact:i,kind:o,y:s}){let{point:n,normal:r,axis:c,across:l}=e,{hips:d,chest:u}=a,g=t.displayYaw??t.yaw,h=Math.sin(g),f=Math.cos(g),{travel:v,overhead:w,side:p}=i,b=v?v.y<-.65:w,y=t.tip,x=o!=="bolt"&&y&&u.distanceToSquared(y)<1.8,S=x?.5*(y.y+s):s,F=u.distanceTo(d),j=Ge(.7+.3*(S-d.y)/Math.max(.2,F)+(b?.25:0),.6,1);n.lerpVectors(d,u,j),r.set(t.x-n.x,0,t.z-n.z),r.lengthSq()<.01&&r.set(-h,0,-f),r.normalize(),b&&r.setY(.45).normalize(),x&&n.addScaledVector(c.subVectors(y,n).projectOnPlane(r),.1);let z=F*(.41+.26*j),m;for(let k of Jt){let P=a[k];if(!P)continue;c.subVectors(P,n);let M=c.dot(r),V=(.53*F)**2-(c.lengthSq()-M*M);if(V<=0)continue;let A=M+Math.sqrt(V);A>z&&(z=A,m=P)}n.addScaledVector(r,z+.025),m&&r.lerp(l.subVectors(n,m).normalize(),.65).normalize(),v&&(c.set(f*v.x+h*v.z,v.y,f*v.z-h*v.x),c.addScaledVector(r,-c.dot(r))),(!v||c.lengthSq()<.01)&&(c.set(r.z*p,b?-1:.25,-r.x*p),c.addScaledVector(r,-c.dot(r))),c.normalize(),l.crossVectors(r,c)}function tr(e){let a=Array.from({length:8},()=>({point:L(),normal:L(),axis:L(),across:L(),start:-1/0})),t=L(),i=L(),o=L(),s=0;function n(l,d,u,g){let{actor:h,impact:f}=l;if(!f||!((l.damage??l.impactPower)>0)||!h||h!==e.hero&&!ue(h))return!1;let{boss:v}=e;if(!v?.chest||!v.hips)return!1;let w=a[s++%a.length];er(w,v,l),w.start=d,w.seed=s*137,w.weight=f.weight,w.authored=!!f.travel;let p=2+10*w.weight**2;return!g&&!w.authored&&p>u.intensity&&(u.position.copy(w.point).addScaledVector(w.normal,.24),u.color.setRGB(1,.44,.12),u.intensity=p),w.point}function r(l,d,u){for(let g of a){let h=d-g.start;if(h<0||h>=.4)continue;let{axis:f,across:v,normal:w,point:p,weight:b,authored:y}=g;if(!y&&h<.104){let z=.13+b*.26,m=O(.104,0,h)*(u?.44:1.2+b);l.flare(p,z,z,We,m,u?Q.flare:Q.star)}if(u)continue;let x=Math.round((7+b*17)*(y?.5:1)),S=h+.012,F=1+6*S,j=S/F;for(let z=0;z<x;z++){let m=g.seed+z*5,k=h/(.15+.25*_(m));if(k>=1)continue;let P=z%3===0,M=(8+b*9)*(.72+.7*_(m+1))*(P?1.37:1),V=z%4?1:-.56;if(o.copy(f).multiplyScalar(V).addScaledVector(v,1.7*(_(m+2)-.5)).addScaledVector(w,.36+_(m+3)).setLength(M),t.copy(p).addScaledVector(o,j),t.y-=7*S*S,t.y<.03)continue;let A=Math.min(S,.019+.027*_(m+4));i.copy(t).addScaledVector(o,-A/(F*F)),i.y+=14*S*A;let C=(2.1+b)*(1-k)**2,T=(.013+.009*b)*(P?1.32:1),B=k<.36?Nt:k<.63?fe:Se;l.line(t,i,T,B,C,Q.beam),P&&l.flare(t,T*1.6,T*1.6,B,C)}}}function c(){s=0;for(let l of a)l.start=-1/0}return{trigger:n,draw:r,clear:c}}var re=7,D=7;function rr(e,a,t,i,o,s){let{paths:n}=e;for(let r=0;r<re;r++){let c=s+r*71,l=i+X*(r+.52*_(c))/re,d=Math.sin(l),u=Math.cos(l),g=o*(.69+.4*_(c+1));for(let h=0;h<=D;h++){let f=h/D,v=g*(.095+.905*f),w=(.5-_(c+2+h))*Math.min(.42,.38*v);n[r*(D+1)+h].set(a+d*v+u*w,.025,t+u*v-d*w)}}}function ar(e,a,t,{basalt:i},o){let s=a*6.5,n=O(.64,.09,a);for(let r=0;r<re;r++){let c=r*(D+1);for(let v=0;n&&v<D;v++){let w=s*D-v;if(w<=0)break;let p=e.paths[c+v],b=e.paths[c+v+1];if(b.x*b.x+b.z*b.z>158)break;let y=.046*(1-v/D);o.lerpVectors(p,b,Math.min(w,1)),t.line(p,o,y,w<1.6?fe:Se,n*2.2,Q.beam)}let l=e.seed+23*r,d=3+l%4,u=a-d/(6.5*D);if(u<=0)continue;let g=e.paths[c+d];if(g.x*g.x+g.z*g.z>154)continue;let h=.13+.16*_(l),f=O(0,.065,u)*O(1.32,.36,u);f&&i.shard(g.x,h*(f-.83),g.z,h,l,.066*f,.87*n)}}function ir(){let e=()=>Array.from({length:re*(D+1)},L),a=Array.from({length:4},()=>({start:-1/0,paths:e()})),t=Array.from({length:40},()=>({start:-1/0})),i=L(),o=0,s=0,n=0,r=-1/0;function c(f,v,w){let p=a[o++%a.length];p.seed=v.id*413,p.start=w,rr(p,f.x,f.z,v.yaw,Math.min(4.2,v.radius*1.19),p.seed)}function l(f,v,w,p,b,y){let x=t[s++%t.length];x.x=f,x.z=v,x.dx=w,x.dz=p,x.start=y,x.size=b,x.seed=_(s*73)}function d(f,v,w){if(!f||f.sweep<.06||f.size<2)return;let p=f.get(0);for(let b=1;b<f.size;b++){let y=f.get(b-1),x=f.get(b),S=p.time-x.time,F=y.time-x.time;if(S>.085)break;if(F<.001)continue;let j=y.tip.x-x.tip.x,z=y.tip.z-x.tip.z,m=Math.hypot(j,z),k=m/Math.max(F,1/60);if(k>85||k<4)continue;let P=f.sweep*O(4,16,k),M=P*O(.085,0,S);w.line(y.tip,x.tip,.044,fe,M*2,Q.beam);let V=O(2.15,.37,y.tip.y);if(S<=.04&&V*P>.07&&y.time-r>.022){let A=(.54+.84*P)/m;l(y.tip.x,y.tip.z,j*A,z*A,.46+.87*P*V,v),r=y.time}}}function u(f,v,w){if(f)for(let p=0;p<7;p++){let b=X*p/7;l(f.x,f.z,Math.sin(b)*v,Math.cos(b)*v,v,w)}}function g(f,v,w,p,b){for(let S of a){let F=w-S.start;F>=0&&F<1.48&&ar(S,F,v,b,i)}let{boss:y,foe:x}=f;if(f.result==="胜利"){let S=Ce(x);S>=mt&&n===0&&(u(y.rightKnee,.69,w),n=1),S>=gt&&n===1&&(u(y.leftKnee,.56,w),u(y.chest,1.21,w),n=2)}else d(p,w,v);for(let S of t){let F=w-S.start;if(F<0||F>=.74)continue;let j=F/(.43+.31*S.seed);if(j>=1)continue;let z=1-(1-j)**3,m=S.x+S.dx*z,k=S.z+S.dz*z;if(m*m+k*k>157)continue;let P=O(0,.095,j)*O(1,.19,j);b.plumes.put(m,.014,k,S.seed,S.size*(.31+j),S.size*(.32+.69*j),S.dx*.32,S.dz*.32,0,F,P*.78,.15*(1-j))}}function h(){o=s=n=0,r=-1/0;for(let f of a)f.start=-1/0;for(let f of t)f.start=-1/0}return{slam:c,draw:g,clear:h}}function mr(e,a,t,i){let o=tr(e),s=ir(),n=Kt(a,t,i,(l,d,u,g,h)=>{o.draw(l,d,u),u||s.draw(e,l,d,g,h)});function r(l,d,u,g){let h=l.cinder;if(!h)return!1;let f=ht(h);if(f==="body"||f==="boot")return!0;if(h.type==="strike"){if(e.events.some(w=>w.actor===e.hero&&w.kind==="parry"))return!0;let v=l.actor?.tip;v&&v.y<1.35&&v.x**2+v.z**2<160&&(l={...l,x:v.x,z:v.z}),g||s.slam(l,h,d)}return n.trigger(l,d,u,g)}function c(){s.clear(),o.clear(),n.clear()}return{...n,contact:o.trigger,trigger:r,clear:c}}export{Kt as a,ht as b,Ce as c,mt as d,gt as e,hr as f,mr as g};
