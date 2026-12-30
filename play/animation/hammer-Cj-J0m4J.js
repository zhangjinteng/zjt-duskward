import{t as W,h as oe}from"../threats-CWZFAWYf.js";import{w as Ye}from"../wardrobe-CUcGKzji.js";import{o as Le,e as ce}from"../forge-glsl-CoHzs9Xy.js";import{V as A,e as D,x as q,S as L,E as Ie,P as fe,G as Se}from"../arena-CyxmFD43.js";import{bk as We,bl as He,P as Ue,a3 as Q}from"../skills-Dk1AKsFR.js";import{Ic as R,Hc as X,Ie as Ge,nc as Qe,hd as De,Be as Ae,dd as _e,nd as Pe,_d as Fe,j as Xe}from"../vendor/three-webgl-CoCH-0n9.js";import{s as $,B as ue,S as de,c as Ze}from"../menu-Cckx1UK-.js";import{f as Ke,n as Je}from"../core/assets-BoU8BUMa.js";import"../match-GH9dJ7fa.js";const Ne=`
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
`;var I={clip:"hammer_ue5_hammerfall",asset:"/app/motions/hammer-unreal/ors-hammerfall.pack",duration:3.3};function et(e,a){let t=new Float32Array(a),i=Math.round(I.duration*60);if(t.length!==(i+1)*e.stride)throw new Error("Invalid Ors Hammerfall take");e.clips[I.clip]={frames:i,seconds:I.duration,samples:t,offset:0}}var E=(e,a,t,i,n,s)=>({id:e,name:a,group:"Attacks",duration:t,move:i,gap:n,...s}),tt=[E("eruption-long","Eruption · Long",3.5,"eruption",10,{z:-3.1}),E("eruption-short","Eruption · Short",3.5,"eruption",6,{z:-1.1}),E("eruption-bait","Eruption · Baited",4.8,"eruption",2,{escape:!0}),E("plunge","锤落",2.8,"plunge",8,{z:-3}),E("plunge-unreal","Hammerfall · Unreal",I.duration,"plunge",8,{z:-3,take:I.clip}),E("plunge-fissure","Hammerfall · Fissure",3.4,"plunge",8,{z:-3,phase:2}),E("plunge-cross","Hammerfall · Cross",3.8,"plunge",8,{z:-3,tier:"nightmare"}),E("sweep","Sweep · Planted",3.2,"sweep",2),E("sweep-advance","Sweep · Advancing",3.2,"sweep",4.2,{z:-1.1}),E("kick",W.strike.labels.kick,2.6,"kick",2.5),E("rising",W.strike.labels.rising,3.4,"rising",5.5,{z:-2}),E("breaker",W.strike.labels.breaker,4.3,"breaker",7,{z:-3}),E("charge",W.strike.labels.charge,4.3,"charge",9.6,{z:-4.2}),E("backstep",W.strike.labels.backstep,6.4,"backstep",3.5,{z:-2.1,phase:2}),E("rush",W.strike.labels.rush,2.7,"rush",7.8,{z:-3}),E("spin",W.strike.labels.spin,5.5,"spin",6,{z:-2.8,phase:3}),E("whirlwind",W.strike.labels.whirlwind,7.8,"whirlwind",9,{z:-5,tier:"nightmare",phase:2}),E("pursuit",W.strike.labels.pursuit,5.2,"pursuit",10.5,{z:-4.2,tier:"nightmare",phase:3}),E("counter","反击",3.2,"counter",2.2),E("crossing","Fissure · Double",4,"crossing",4),E("crossing-triple","Fissure · Triple",4,"crossing",4,{phase:3}),E("wave","冲击波",4,"wave",5,{phase:2}),E("wave-double","Double Shockwave",4.6,"wave",5,{phase:3}),E("caldera","火山口",3.8,"caldera",10,{z:-4,phase:2}),E("refuge",W.nova.labels.refuge,5.4,"refuge",9,{z:-4,tier:"nightmare",phase:2}),E("backdraft","逆火",5.2,"caldera",7,{z:-4,phase:3}),{id:"idle",name:"Idle",group:"移动",duration:2},{id:"jog",name:"Jog",group:"移动",duration:3,gap:10,z:-4},{id:"turn-left",name:"Turn Left",group:"移动",duration:2,turn:1},{id:"turn-right",name:"Turn Right",group:"移动",duration:2,turn:-1},{id:"hurt",name:"Hurt",group:"Reactions",duration:1.8},{id:"stagger",name:"踉跄",group:"Reactions",duration:2.6},{id:"stagger-air",name:"Midair Stagger",group:"Reactions",duration:3.4,move:"eruption",gap:10,z:-2},{id:"death",name:"Death",group:"Reactions",duration:3.2},{id:"hurt-left",name:"Hurt · Left",group:"Reactions",duration:1.6},{id:"hurt-right",name:"Hurt · Right",group:"Reactions",duration:1.6}],rt=tt.filter(e=>!e.take),pe=rt.map(e=>({...e,base:e,id:e.id+"-unreal",take:e.move==="plunge"?I.clip:"hammer_ue5_"+e.id.replaceAll("-","_"),trim:e.id==="plunge-cross"?5:0,duration:e.id==="plunge"?I.duration:e.duration})),at="/app/motions/hammer-unreal/ors-moves.pack",it=pe.filter(e=>e.take!==I.clip);function nt(e,a){let t=new Float32Array(a),i=0;for(let{take:s,duration:o}of it){let r=Math.round(o*60);e.clips[s]={frames:r,seconds:o,samples:t,offset:i},i+=(r+1)*e.stride}if(i!==t.length)throw new Error("Invalid Ors move library");let n=e.clips[I.clip];if(n){let s=Math.max(...pe.filter(c=>c.move==="plunge").map(c=>Math.round(c.duration*60)+c.trim)),o=e.clips.hammer_ue5_idle.offset+(n.frames+1-189)*e.stride,r=new Float32Array((s+1)*e.stride);r.set(n.samples),r.set(t.subarray(o,o+(s-n.frames)*e.stride),n.samples.length),e.clips[I.clip]={...n,frames:s,seconds:s/60,samples:r}}}async function ge(e){let a=await Ke(e);if(!a.ok)throw new Error("Asset unavailable: "+e);return Je(a,!0)}function ve({bind:e,centers:a},t){function i(m){let[z,F,M,V]=e[m+"_"+t],_=new R(F,M,V).sub(new R().fromArray(a,z*3)),j=[z*8];for(let T of["_twist_01_","_twist_02_"]){let B=e[m+T+t];B&&j.push(B[0]*8)}return{offset:z*8,local:_,bones:j}}let n=i("upperarm"),s=i("lowerarm"),o=i("hand"),r=new R,c=new R,l=new R,d=new R,u=new R,g=new R,h=new R,f=new R,y=new R,w=new X,p=new X,x,v;function b(m,{offset:z,local:F},M){M.copy(F).applyQuaternion(w.fromArray(m,z)).multiplyScalar(m[z+7]).add(f.fromArray(m,z+4))}function S(m,z,F,M,V,_,j){p.setFromUnitVectors(f.subVectors(V,M).normalize(),y.subVectors(j,_).normalize());for(let T of F)w.fromArray(m,T).premultiply(p).toArray(z,T),f.fromArray(m,T+4).sub(M).applyQuaternion(p).add(_).toArray(z,T+4)}function P(m){b(m,n,r),b(m,s,c),b(m,o,l),x=l.distanceTo(c),v=r.distanceTo(c)}function C(m,z){g.copy(r).sub(m).applyQuaternion(z).add(m);let F=g.distanceTo(l);return F<=x+v&&F>=Math.abs(x-v)}function k(m,z,F,M){g.copy(r).sub(F).applyQuaternion(M).add(F),d.subVectors(r,l).normalize(),u.subVectors(c,l).projectOnPlane(d),d.subVectors(g,l);let V=d.length();if(V<1e-6)return;d.normalize(),u.projectOnPlane(d).normalize();let _=(x*x-v*v+V*V)/(2*V),j=Math.sqrt(Math.max(0,x*x-_*_));h.copy(l).addScaledVector(d,_).addScaledVector(u,j),S(m,z,s.bones,l,c,l,h),S(m,z,n.bones,c,r,h,g)}return{read:P,reaches:C,apply:k}}function se(e,a=!1){let{count:t,stride:i,centers:n,keys:s,bind:o}=e,r=new Float32Array(i),c=new R,l=new R,d=new R,u=new X,g=new X,h=m=>t*8+s.indexOf(m)*3,f=h("hips"),y=h("neck"),w=h("head"),p=["chest","neck","head","leftShoulder","rightShoulder"].map(h),x=[],v=[],b=[],S=[];if(a&&o){for(let[m,,z]of Object.values(o))S[m]=z;o.hand_l&&o.hand_r&&b.push(ve(e,"l"),ve(e,"r"))}for(let m=0;m<t;m++){let z=n[m*3+1]||S[m]||0,F=$((z-1.06)/.4);F&&x.push({offset:m*8,weight:F}),a&&z>1.6&&v.push(m*8)}function P(m){l.fromArray(r,m).sub(c).applyQuaternion(u).add(c).toArray(r,m)}function C(m){g.fromArray(r,m).premultiply(u).toArray(r,m),P(m+4)}function k(m,z){u.setFromAxisAngle(m,z);for(let F of b)if(!F.reaches(c,u))return!1;return!0}return(m,z,F,M,V=0)=>{r.set(m),c.fromArray(m,f),c.z-=V,M&&d.copy(M);for(let _ of b)_.read(m);if(b.length&&!k(z,F)){let _=0,j=F;for(let T=0;T<12;T++){let B=(_+j)/2;k(z,B)?_=B:j=B}d.addScaledVector(z,.8*(F-_)).clampLength(0,.3),F=_}for(let{offset:_,weight:j}of x)u.setFromAxisAngle(z,F*j),C(_);u.setFromAxisAngle(z,F);for(let _ of p)P(_);for(let _ of b)_.apply(m,r,c,u);if(M&&d.lengthSq()>1e-7){c.fromArray(r,y);let _=d.length();u.setFromAxisAngle(d.normalize(),_);for(let j of v)C(j);P(w)}return r}}function ot(e){let a=$(e/.19)*(1-$((e-.21)/.46)),t=$((e-.54)/.18)*(1-$((e-.72)/.28));return a-.14*t}function lt(e,a,t){let i=se(e,!0),n=t?.pose(e,i)??i,s=new R,o=new R,r=Array.from({length:4},()=>({force:new R,age:1/0,duration:0,overhead:!1})),c=0,l=0;return(d,u,g,h,f)=>{let{hero:y,foe:w,events:p}=d;if(f<=0&&l<=0)return g;l=Math.max(0,l-h);for(let P of r)P.age+=h;if(f>0)for(let P of p){let C=P.actor;if(!C||C!==y&&!ue(C))continue;let k=P.impact;if(!k)continue;let m=r[c];c=(c+1)%r.length;let{side:z,weight:F}=k;if(m.age=Math.min(h,1/60),m.duration=.15+.24*F,l=Math.max(l,m.duration),t){t.direct(m,u,P,w);continue}let M=de(u,C)-(u.displayYaw??u.yaw),V=Math.sin(M),_=Math.cos(M),j=k.armored?.46:w.cast||P.kind==="cut"||P.kind==="bolt"?.72:1;m.overhead=k.overhead,k.overhead?m.force.set(.7,.08*z,.04*z):m.force.set(-_+.36*z*V,.82*z,V+.36*z*_),m.force.multiplyScalar((.054+.22*F)*j)}s.setScalar(0),o.setScalar(0);let x=0;for(let{force:P,age:C,duration:k,overhead:m,recoil:z=ot}of r){if(C>=k)continue;let F=C/k,M=z(F);m&&(x+=Math.abs(M*P.x)),s.addScaledVector(P,M),o.addScaledVector(P,.47*z((F-.065)/.935))}let v=s.length(),b=Math.min(v,.37)*a;if(b<3e-4&&o.lengthSq()<1e-7)return g;o.clampLength(0,.18).multiplyScalar(a);let S=Math.min(1,x/Math.max(v,.001));return n(g,s.normalize(),b,o,S,w)}}function st(e,a=!1,t){let i=new R,n=new R,s=new R,o=a?.32:1,r=e.foe,c=r.health,l=e.visualTime,d=1/0,u=0,g,h,f;function y(x){return x.impact!==void 0}function w(x,v){let b=de(x,v)-x.yaw;return i.set(-Math.cos(b),0,Math.sin(b))}function p(x,v,b){let{foe:S,hero:P,visualTime:C}=e,k=C-l,m=c-S.health,z=r!==S||k<0;r=S,l=C,c=S.health;let F=t&&e.result==="胜利";if(z||e.result&&!F||m>0&&!e.events.some(y)?(h=null,f=null):m>0&&(f=x.recoil,h??=lt(b,o,t),d=1/0,n.setScalar(0),s.setScalar(0)),h)return h(e,x,v,k,m);let M=e.charging||x.clip.startsWith("hammer_dmg_");if(z||!M||e.result)d=1/0;else{d+=k;let B=m>0&&e.events.findLast(O=>O.actor===P&&O.kind==="finish"&&O.impactPower>0);B&&(w(x,P),d=Math.min(k,1/60),u=(.12+.16*$(B.impactPower/150))*o)}let V=x.clip==="hammer_idle"&&x.recoil;if(z||M||!We(e.combat,S)||V){if(n.setScalar(0),s.setScalar(0),d<.42){let B=$(d/.068)*(1-$((d-.068)/.17)),O=$((d-.19)/.09)*(1-$((d-.28)/.14));return g??=se(b),g(v,i,u*(B-.16*O))}return v}if(m<=0&&n.lengthSq()<1e-7&&s.lengthSq()<1e-7)return v;m>0&&n.addScaledVector(w(x,P),.125+.155*$(m/85)).clampLength(0,.3);let _=Math.exp(-14*k),j=Math.exp(-64*k);s.multiplyScalar(j).addScaledVector(n,_-j),n.multiplyScalar(_);let T=s.length()*o;return T<3e-4?v:(g??=se(b),g(v,i.copy(s).normalize(),T))}return p.handlesRecoil=x=>x.recoil===f||c>e.foe.health&&e.events.some(y),p}var ye=["cuirass","helmet","shoulder_l","elbow_l","knee_l","tasset_l","shoulder_r","elbow_r","knee_r","tasset_r","chainFront","chainBack","hammer"];function ct({count:e,keys:a,bind:t}){let i=e-ye.length,n=[];for(let r=t.pelvis[0]+1;r<Math.min(t.thigh_l[0],t.thigh_r[0]);r++)n.push(r*8);ye.forEach((r,c)=>{/^(knee|tasset)_/.test(r)||n.push((i+c)*8)});let s=r=>e*8+a.indexOf(r)*3,o=["head","chest","neck","leftShoulder","rightShoulder","base","tip"].map(s);return{body:n,anchors:o,hips:s("hips")}}function Ve(e){let{body:a,anchors:t,hips:i}=ct(e),n=new R,s=new R,o=new X,r=new X;function c(l,d){s.fromArray(l,d).sub(n).applyQuaternion(o).add(n).toArray(l,d)}return(l,d,u,g=0)=>{n.fromArray(l,i),n.z-=g,o.setFromAxisAngle(d,u);for(let h of a)r.fromArray(l,h).premultiply(o).toArray(l,h),c(l,h+4);for(let h of t)c(l,h)}}function Ce(e,a){return Math.cos(a)*e.x+Math.sin(a)*e.z}function ft(e,{actor:a,kind:t,impact:i}){if(t==="finish")return i.overhead?"stagger-air":"stagger";let{travel:n,side:s}=i;if(!n)return t==="bolt"?"hurt":s>0?"hurt-left":"hurt-right";let o=(a.displayYaw??a.yaw)-(e.displayYaw??e.yaw),r=Ce(n,o);return Math.abs(r)<.45||Math.abs(n.y)>.8?"hurt":r>0?"hurt-left":"hurt-right"}function ut(e){let a=$(e/.15)*(1-$((e-.29)/.46)),t=$((e-.64)/.15)*(1-$((e-.79)/.21));return a-.1*t}function dt(e,a,{actor:t,impact:i,kind:n,finisher:s,weapon:o},r){let{force:c}=e,{travel:l,weight:d,side:u,armored:g}=i;if(e.overhead=l?l.y<-.65:i.overhead,l){let p=(t.displayYaw??t.yaw)-(a.displayYaw??a.yaw),x=Ce(l,p),v=Math.cos(p)*l.z-Math.sin(p)*l.x;c.set(.7*v-l.y,.62*x+.09*u,-x)}else if(i.overhead)c.set(1,.08*u,.04*u);else{let p=de(a,t)-(a.displayYaw??a.yaw),x=Math.sin(p),v=Math.cos(p);c.set(-v+.36*u*x,.82*u,x+.36*u*v)}let h=n==="cut"||n==="bolt"&&!s,f=!h&&(n==="heavy"||d>=.7);e.recoil=f?ut:void 0;let y=.047+.285*d**2+(f?.065:0),w=g?.47:r.cast?.78:1;o==="gunner"&&!f&&d<.58?(e.duration=.107+.074*d,c.setLength((.057+.13*d)*w)):c.setLength(y*w*(h?.68:1))}function pt(e,a){let t=Ve(e),i=-1/0;return(n,s,o,r,c,l)=>{l.cast&&(i=l.clock);let d=l.cast?$((l.clock-l.cast.start)*60/8):1-$((l.clock-i)*60/8),u=o*.82*(1-d),g=.62*c,h=a(n,s,o-u,r,g);return u>0&&t(h,s,u,g),h}}var ht={direct:dt,pose:pt};function mt({key:e,type:a,strike:t=0,swing:i}){switch(e){case"plunge":return a==="lane"?"fracture":"floor";case"kick":return"boot";case"rising":case"sweep":case"counter":case"rush":return"body";case"breaker":case"charge":return t===0?"body":"floor";case"spin":return t<2?"body":"floor";case"backstep":return t<3?"body":"floor";case"whirlwind":return i?"body":"floor";default:return"floor"}}var je=e=>37+Math.round(60*(e.clock-e.finishedAt)),gt=86,vt=150,we={plunge:[88],eruption:[124],sweep:[69,107],crossing:[84,164],counter:[98],wave:[89,169],caldera:[146,241],refuge:[142],kick:[66],rising:[72],breaker:[77,125],charge:[83,126],backstep:[94,138,177,239],rush:[80],spin:[84,139,182],whirlwind:[92,137,182,227,272,322],pursuit:[86,177]};function yt(e,a){let{cast:t,mind:i}=e;switch(t.key){case"plunge":return i.nightmare?"plunge-cross":i.phase>1?"plunge-fissure":"plunge";case"sweep":return t.scale?"sweep-advance":"sweep";case"crossing":return i.nightmare||i.phase===3?"crossing-triple":"crossing";case"wave":return t.second?"wave-double":"wave";case"caldera":return i.phase===3?"backdraft":"caldera";case"eruption":{if(t.long)return"eruption-long";let n=a.find(s=>s.id===t.mark&&s.owner===e.id);return n&&e.clock>=t.lock&&Math.hypot(n.x-t.from.x,n.z-t.from.z)<n.radius?"eruption-bait":"eruption-short"}default:return t.key}}function te(e,a){let t=(a-e)*60;if(Math.abs(t-Math.round(t))>1e-7)return Math.ceil(t);let i=0;for(let n=e;n<a;n+=1/60)i++;return i}function wt(e,a,t,i){let n=e.key==="refuge",s=Math.min(e.impact-e.start-.746,n?1.6:1/0),o=te(e.start,e.start+s*.65),r=n?71:74;if(a<o)return 24+Math.round((r-24)*a/o);let c=n?100:86,l=t-(i-c);return a<l?r+Math.round((c-r)*(a-o)/(l-o)):i+a-t}function xt(e,a,t){let i=te(e.start,e.impact),n=t[0];if(a<i)return e.key==="caldera"||e.key==="refuge"?wt(e,a,i,n):24+Math.round((n-24)*a/i);if(!e.follow||t.length===1)return n+a-i;let s=te(e.start,e.follow);if(e.key==="whirlwind"){if(e.index===e.sweeps&&a>=s)return t.at(-1)+a-s;let l=n+a-i;return e.sweeps===3&&l>=160?l+90:l}let o=e.index??1;if(a>=s)return t[o]+a-s;let r=e.last?te(e.start,e.last):i,c=t[o-1];return c+Math.round((t[o]-c)*(a-r)/(s-r))}function bt(e,a=[]){let{cast:t}=e;if(!t||!we[t.key])return null;let i=Math.round((e.clock-t.start)*60);return{id:yt(e,a),frame:xt(t,i,we[t.key])}}async function mr(){let[e,a]=await Promise.all([ge(I.asset),ge(at)]);return(t,i)=>{let n=st(t,i,ht),s;function o(r,c,l){if(!s){let d={...l,clips:{}};et(d,e),nt(d,a),s=Mt(t,d,n)}return n(r,s(r),l)}return o.handlesRecoil=()=>!0,o}}var le=e=>Math.round(e*60),xe=(e,a,t)=>e.offset+Math.min(e.frames,Math.max(0,a))*t,zt=new R(1,0,0);function be({id:e,frame:a,breath:t=0}){return e==="stagger"?(.45+.04*t)*$((a-54)/18)*(1-$((a-76)/21)):e==="death"?(.21*$((a-79)/11)-.09*$((a-90)/9))*(1-$((a-112)/19)):0}function kt(e,a,t,i,n,s){if(!(e.trinity&&e.trinity.target===e.foe.id)&&!(t?.caught&&(e.foe.stun>0||a.clip==="hammer_dmg_l_big")))return;let o=t?.caught?i-t.start:1/0;if(n&&n!==t?.contact&&(o>=10||n.kind==="finish"||!t?.contact)){let r=ft(a,n);return{id:r,frame:r==="stagger-air"?129:38,caught:!0,contact:n}}if(t?.caught&&t.contact){let r=t.frame+i-t.tick;if(r<s[t.id].frames)return{id:t.id,frame:r,caught:!0,contact:t.contact}}return{id:"idle",frame:i%s.idle.frames,caught:!0}}function Mt(e,a,t){let{stride:i}=a,n=Object.fromEntries(pe.map(({base:k,take:m})=>[k.id,a.clips[m]])),s=Ve(a),{blend:o,step:r,adjustFoot:c}=He(a),l=new Float32Array(a.count*4),d=new Float32Array(i),u={samples:new Float32Array(i*2),offset:0,frames:0},g={current:d,from:u.samples},h=k=>a.count*8+a.keys.indexOf(k)*3+1,f=h("leftFoot"),y=h("rightFoot"),w,p,x,v,b,S;function P(k,m,z,F,M){let V=_=>u.samples[_]*(1-M)+z[F+_]*M-d[_];c(d,0,k,V(m),V(m-1),V(m+1))}function C(k,m,z,F){if(e.result==="胜利")return{id:"death",frame:je(m)};let M=bt(m,e.dangers);if(M)return{...M,cast:m.cast};let V=kt(e,k,p,z,F,n);if(V)return V;let _=p?z-p.start:0;if(m.stun>0||k.clip==="hammer_dmg_l_big"){if(p?.id==="eruption-bait"&&p.frame>=120)return{id:p.id,frame:Math.max(124,p.frame+z-p.tick)};if(k.y>0||p?.id==="stagger-air")return k.y>0?(S=null,{id:"stagger-air",frame:Math.min(129,108+(p?.id==="stagger-air"?_:0))}):(S??=z,{id:"stagger-air",frame:130+z-S});let T=p?.id==="stagger"?_:0,B=e.charging?0:Math.max(0,21-le(m.stun)),O=Math.min(38+T,76+B);if(O!==76)return{id:"stagger",frame:O};let Y=.5-.5*Math.cos((T-38)*Math.PI/38);return{id:"stagger",frame:O,breath:Y*$((m.stun-.35)/.07)}}if(k.clip==="hammer_dmg_f"||k.clip===oe.idle&&k.recoil&&!t?.handlesRecoil(k))return{id:"hurt",frame:38+(p?.id==="hurt"&&p.recoil===k.recoil?_:0),recoil:k.recoil};if(k.clip===oe.clip){let T=25+(p?.id==="jog"?_:0);return{id:"jog",frame:T<84?T:42+(T-84)%42}}let j=k.footwork?.tracks[0];return j?{id:j.clip===oe.left?"turn-left":"turn-right",frame:24+le(j.time)}:p&&p.id!=="idle"&&p.id!=="jog"&&p.frame<n[p.id].frames?{id:p.id,frame:p.frame+z-p.tick}:{id:"idle",frame:z%n.idle.frames}}return k=>{let{foe:m}=e,z=le(m.clock);w!==m&&(w=m,p=x=S=null);let F=e.charging&&e.events.findLast(O=>O.impact&&(O.damage??O.impactPower)>0&&(O.actor===e.hero||O.actor&&ue(O.actor)));if(p?.tick===z&&(!F||p.contact===F))return d;let M=C(k,m,z,F),V=n[M.id],_=xe(V,M.frame,i),j=!p||M.id!==p.id||M.cast&&M.cast!==p.cast||M.contact!==p.contact||M.id==="hurt"&&M.recoil!==p.recoil;if(M.start=j?z:p.start,M.tick=z,p&&(j||M.id==="jog"&&M.frame<p.frame)){let O=!j,Y=p.id==="jog"&&j,H=p.id==="idle"&&(M.id==="jog"||M.id.startsWith("turn-")),U=M.id==="stagger"||M.id==="stagger-air"||M.id==="death";x||Y||U||M.caught||M.id==="hurt"||be(p)?(u.samples.set(d),x={clip:u,frame:0}):x={clip:n[p.id],frame:p.frame-p.tick},Y&&!U&&(x.brake=!0,g.x=p.x,g.z=p.z,g.yaw=p.yaw,g.entry=Math.min(d[f],d[y])>.21),v=z,M.caught?b=M.contact?M.id==="stagger-air"?10:5:13:U?b=5:H?b=1:O?b=13:Y?b=15:b=M.cast?.chain===2?20:M.cast?.chain===3?14:7,l.fill(0)}let T=z-v+1;if(x&&T<b){let O=xe(x.clip,x.frame+z,i),Y=$(T/b);if(o(d,0,x.clip.samples,O,V.samples,_,Y,l),M.caught&&(M.id==="hurt-left"||M.id==="hurt-right")&&(P(0,f,V.samples,_,Y),P(1,y,V.samples,_,Y)),x.brake){g.fade=T/b;for(let H=0;H<i;H++)g.from[i+H]=V.samples[_+H];r(g,k,i)}}else if(M.breath)x=null,o(d,0,V.samples,_,V.samples,_-3*i,M.breath);else{x=null;for(let O=0;O<i;O++)d[O]=V.samples[_+O]}let B=be(M);return B&&s(d,zt,B),M.id==="jog"&&(M.x=k.x,M.z=k.z,M.yaw=k.displayYaw??k.yaw),p=M,d}}function Te(e,a,t,i){let{geometry:n}=a,s=4*i.length,o=new Ge(new Float32Array(t*s),s);o.setUsage(Qe);for(let[r,c]of i.entries())n.setAttribute(c,new De(o,4,r*4));return n.instanceCount=0,a.frustumCulled=!1,a.visible=!1,e.add(a),{mesh:a,begin(){n.instanceCount=0},end(){a.visible=n.instanceCount>0,a.visible&&(o.clearUpdateRanges(),o.addUpdateRange(0,n.instanceCount*s),o.needsUpdate=!0)},dispose(){a.removeFromParent(),a.material.dispose(),n.dispose()}}}function qe(e,a,t,i,n,s,o){let r=new Ae;r.setAttribute("position",new _e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let c=new Pe(r,new Fe({uniforms:{uNoise:n},vertexShader:`attribute vec4 origin, shape, state;
`+s,fragmentShader:Le+o,transparent:!0,depthWrite:!1,side:Xe,forceSinglePass:!0}));return c.name="Ors • "+a,c.renderOrder=i,{...Te(e,c,t,["origin","shape","state"]),put(l,d,u,g,h,f,y,w,p,x,v,b){if(r.instanceCount===t)return;let S=r.instanceCount++;r.attributes.origin.setXYZW(S,l,d,u,g),r.attributes.shape.setXYZW(S,h,f,y,w),r.attributes.state.setXYZW(S,p,x,v,b)}}}var St=`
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
`,At=`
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
`;function _t(e,a){return qe(e,"Cooling fractures",32,16,a,St,At)}var Pt=`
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
`;function Vt(e,a){return qe(e,"Flame and ash",160,18,a,Pt,Ft)}var ze=320,Ct=Ne,jt=`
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
    ${Ue("visibility")}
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
`;function Tt(){let e=new Ae;e.setAttribute("position",new _e([.89,.16,.09,.12,.29,-.72,-.58,.37,-.38,-.89,.15,.26,.26,.39,.56,.66,-.26,.19,.24,-.33,-.53,-.54,-.19,-.48,-.71,-.28,.19,.14,-.14,.64],3));let a=[0,1,2,0,2,4,2,3,4,5,7,6,5,9,7,7,9,8];for(let t=0;t<5;t++){let i=(t+1)%5;a.push(t,t+5,i+5,t,i+5,i)}return e.setIndex(a),e}function qt(e){let a=Tt(),t=new Pe(a,new Fe({vertexShader:Ct,fragmentShader:jt}));t.name="Ors • Basalt shards";let i=Te(e,t,ze,["fragmentCenter","tumble"]),{fragmentCenter:n,tumble:s}=a.attributes;return{...i,shard(o,r,c,l,d,u,g,h=!1){if(l<=0||u<0||a.instanceCount===ze)return;let f=a.instanceCount++;n.setXYZW(f,o,r,c,l),s.setXYZW(f,A(d),A(d+163),u,h?-g:g)}}}var ke=[1,.09,.004],Bt=[1,.36,.045];function Ot(e,a,t,i,n,s,o,r,c){let l=o*(2.5+2.8*r);e.put(t,i+.34*o,n,A(a),1.54*o,l*1.19,.24,-.13,0,s,.72*c,.38);for(let d=0;d<6;d++){let u=a+13*d,g=D*(d+A(u))/6+s*1.67,h=Math.sin(g),f=Math.cos(g),y=o*(.43+A(u+1)*.28),w=o*(.32+A(u+2)*.58),p=l*(.47+.61*A(u+3));e.put(t+h*y,i-o*.44,n+f*y,A(u+4),o*.83,p,f*w,-h*w,1,s*.63,.92*c,0)}}function Et({basalt:e,plumes:a,a:t,b:i},n,s,o){let{x:r,z:c,id:l,clock:d,start:u,impact:g,lock:h=u}=n,f=d-u,y=f/(g-u),w=l*107+37,p=q(0,.18,f);if(!p)return;let x=.43+5.1*(1-y*y),v=q(9.5,5.9,Math.hypot(r-s.eye.x,c-s.eye.z)),b=v*q(3.7,1.7,x),S=p*(o?.46:.61+.24*q(h-.18,h+.17,d))*(1-.21*v-.26*b),P=o?.63:(.76+y*.62)*(1-.47*v),C=q(g-.063,g,d);if(e.shard(r,x,c,S*(1-.34*C),w,o?0:f*.24,P,!0),!o){Ot(a,w,r,x,c,f,S*(1-.6*C),y,1-.31*v-.32*b),t.set(r,x-.15*S,c),s.flare(t,S*1.68,S*1.5,ke,(.48-.36*v)*P);for(let k=0;k<33;k++){let m=w+k*41,z=(f*(1.38+A(m))+A(m+1))%1,F=D*A(m+2)+z*1.27,M=Math.sin(F),V=Math.cos(F),_=S*(.65+(1.31+A(m+3))*z*(1-z)+C*.45),j=x+S*(z*(1.64+2.53*y)-.47),T=q(0,.17,z)*q(1,.44,z);if(t.set(r+M*_,j,c+V*_),k<8){let B=S*(.11+.16*A(m+4))*T;e.shard(t.x,j,t.z,B,m,f,P)}else{let B=S*(.09+.38*A(m+4));i.set(t.x+V*B*.39,j+B,t.z-M*B*.39),s.line(t,i,S*(.009+.019*A(m+5)),k%3?ke:Bt,P*T*4.3)}}}}var Me=[1,.086,.004],Be=[1,.45,.066],N=13;function he(e,a,t,i,n,s,o,r,c,l,d){let u=c/N,g=o-u,h=g<0?o*(c-N*o):Math.max(0,g*(.31*c-N*g)),f=Math.min(o,u)+.46*Math.max(0,Math.min(g,.31*u)),y=r*f,w=l*q(.91,.31,g);if(w<=0)return;let p=t+n*y,x=i+s*y;if(p*p+x*x>160)return;let v=h+w*(.59-.85*q(.23,.93,g));e.shard(p,v,x,w,a,Math.min(o,u*1.32),d*q(.85,.04,o))}function ee(e,a,t,i,n,s,o,r,c,l,d,u,g){let h=s+l*(u-N*l);if(h<.01)return;let f=g*q(.72,.07,l);if(f<.02)return;let y=d*l/(1+l),w=.007+A(i)*.027,p=.006+A(i+1)**2*.016;a.set(n+r*y,h,o+c*y),t.set(a.x-r*d*w,h-(u-2*N*l)*w,a.z-c*d*w),e.line(a,t,p,i%3?Be:Me,f*4.7),p>.013&&e.flare(a,p*3.6,p*3.6,Me,f*.79)}function Oe(e,a,t,i,n,s,o,r,c,l){let d=.39+.26*A(a),u=o/d;if(u<0||u>=1)return;let g=(.1+.9*q(0,.27,u))*q(1,.37,u),h=l*g;e.put(t,.012,i,A(a+3),r*(.6+.67*u),c*g,n*h,s*h,1,o,q(1,.48,u),0)}function me(e,a,t,i,n,s,o,r,c,l){let d=o/(.76+.46*A(a));if(d<=0||d>=1)return;let u=c*(1-(1-d)**3),g=r*(.45+.89*d),h=r*(.47+.86*d),f=q(0,.12,d)*q(1,.18,d);e.put(t+n*u,.02+.27*d*d,i+s*u,A(a+1),g,h,n*.25,s*.25,0,o,f,l*q(.68,0,d))}function $t(e,a){let{field:t,age:i,seed:n,power:s,spin:o,point:r}=e;if(o||t.type==="wave"||r.y>1.35)return;let c=t.type==="nova",l=t.type==="lane",d=l?15:c?44:13;for(let u=0;u<(l?t.lanes.length:1);u++){let g=t.lanes[u];for(let h=0;h<d;h++){let f=179*t.id+u*717+h*27,y=(h+A(f))/d,w=h%2?1:-1,p=l?g.yaw:(y+n)*D,x=Math.sin(p),v=Math.cos(p),b=c?t.inner+A(f+1)*1.04+.32:.36+.57*A(f+1),S=l?g.x+g.length*y*x+w*v*.34:(c?e.x:r.x)+x*b,P=l?g.z+g.length*y*v-w*x*.34:(c?e.z:r.z)+v*b;if(S*S+P*P>155)continue;let C=i-A(f+2)*.085;if(C<=0)continue;let k=(.12+.24*A(f+3))*Math.min(1.18,s),m=q(0,.11,C)*q(2.6,.62+A(f+4),C),z=k*(.88*m-.84+.43*q(.34,.11,C)*m);a.shard(S,z,P,k,f,.06*m,s*q(1.27,0,C))}}}function Rt(e,a,t){let{basalt:i,plumes:n,a:s,b:o}=a,{field:r,x:c,z:l,age:d,power:u,spin:g,point:h,seed:f}=e,{type:y,key:w,radius:p,yaw:x}=r,v=y==="brand"||y==="vent",b=g||w==="sweep"||y==="counter"||w==="backstep"&&r.strike===2,S=w==="rush"||w==="pursuit"||w==="breaker"||w==="charge"||w==="rising"||w==="kick",P=g?18:v?44:28,C=p*(v?.76:.88),k=b||v?c:h.x,m=b||v?l:h.z,z=Math.atan2(h.x-c,h.z-l),F=y==="brand";for(let M=0;M<P;M++){let V=r.id*977+M*31,_=(M+A(V))/P,j=b?z-D*_:S&&M%3?x+3.1*(_-.5):D*(f+_),T=Math.sin(j),B=Math.cos(j),O=F&&M%4===0,Y=d-(O?0:b?_*.175:A(V+1)*.066);if(Y<0)continue;let H=O?.39:b?C*(.82+.21*A(V+2)):v?C*A(V+2):A(V+2)*.43,U=k+H*T,Z=m+H*B,K=b?-B*.87+.4*T:T,J=b?T*.87+.4*B:B,ae=(.65+A(V+3)*3.3)*(b?1.04:u)+(O?3.4:0),ie=(2.6+A(V+4)*5.38)*(v?1.26:b?.54:u),$e=(.048+.181*A(V+5)**2)*(b?.61:u);if(he(i,V,U,Z,K,J,Y,ae,ie,$e,v?1:.78),M%2===0){let ne=(b?1.25:.55+A(V+7))*u,Re=(v?1.48+A(V+6)*2.32:.62+A(V+6)*1.2)*u;Oe(n,V,U,Z,K,J,Y,v?.81:.52,Re,ne)}else{let ne=b?.57:C*(.73+.31*A(V+8));me(n,V,U,Z,K,J,Y,.81+A(V+9)*.76,ne,u)}Y<.72&&(ee(t,s,o,V,U,.08,Z,K,J,Y,3+ae*1.8,ie*1.17,u),ee(t,s,o,V+8,U,.11,Z,K,J,Y,6+ae*2.7,ie*.87,u))}}function Ee(e,a,t,i,n,s,o,r,c,l){if(c<0||n*n+s*s>155)return;let{basalt:d,plumes:u,a:g,b:h}=a,f=.43+A(i+3)*1.45,y=3.9+A(i+4)*5.8;he(d,i,n,s,o,r,c,f,y,.059+.184*A(i+5)**2,1),Oe(u,i,n,s,o,r,c,.71+A(i+6)*.53,l,.31+A(i+7)*.54),i%2&&me(u,i,n,s,o,r,c,1.43,f*.65,1.06),ee(t,g,h,i,n,.065,s,o,r,c,f*2.4,y*1.26,e.power),ee(t,g,h,i+1,n,.071,s,-o,-r,c,f*1.9,y*.94,e.power)}function Yt(e,a,t){for(let i of e.field.lanes){let n=Math.sin(i.yaw),s=Math.cos(i.yaw),o=Math.ceil(i.length*1.22),r=(e.x-i.x)*n+(e.z-i.z)*s,c=Math.round((i.yaw+e.field.id)*851);for(let l=0;l<o;l++){let d=c+l*41,u=i.length*(l+.25+.5*A(d))/o,g=.62*(A(d+1)-.5),h=i.x+u*n+g*s,f=i.z+u*s-g*n,y=e.age-Math.abs(u-r)*.01,w=l%2?1:-1;Ee(e,a,t,d,h,f,s*w,-n*w,y,1.15+A(d+2)*2.68)}}}function Lt(e,a,t){let{inner:i,radius:n,id:s}=e.field;for(let o=0;o<86;o++){let r=s*977+o*41,c=o*2.39996323,l=Math.sin(c),d=Math.cos(c),u=e.field.key==="refuge"&&o%2===0,g=u?n*Math.sqrt(A(r)):i+.6+(o%2?.44*A(r):(n-i-.6)*A(r)),h=(u?0:e.x)+g*l,f=(u?0:e.z)+g*d;if(u&&Math.hypot(h-e.x,f-e.z)<i+.6)continue;let y=e.age-.023*(g-i)-A(r+1)*.064;Ee(e,a,t,r,h,f,l,d,y,2.35+A(r+2)*3.88)}}function It(e,a,t){let{basalt:i,plumes:n,a:s,b:o}=a,{front:r,field:c}=e,l=c.radius/c.duration,d=Math.max(0,r-l*.58)/c.radius,u=Math.min(1,r/c.radius),g=Math.ceil(u*u*216);for(let h=Math.floor(d*d*216);h<g;h++){let f=c.id*227+h*61,y=c.radius*Math.sqrt((h+.5)/216),w=(r-y)*c.duration/c.radius;if(w<=0||w>.58)continue;let p=h*2.39996323,x=Math.sin(p),v=Math.cos(p),b=e.x+x*y,S=e.z+v*y;b*b+S*S>156||(he(i,f,b,S,x,v,w,.91,2.3+A(f)*1.55,.08+.103*A(f+1),.4),h%3===0&&me(n,f,b,S,x,v,w*1.97,1.3,.65,.15),ee(t,s,o,f,b,.08,S,x,v,w,4.2,3.6+A(f+2)*3.1,.88))}}function Wt(e,a){let t=qt(e),i=Vt(e,a),n=L(),s=L(),o={basalt:t,plumes:i,a:n,b:s};return{basalt:t,plumes:i,meshes:[t.mesh,i.mesh],begin(){i.begin(),t.begin()},meteor(r,c,l){Et(o,r,c,l)},swing(r,c){let l=r.get(0);for(let d=1;d<r.size;d++){let u=r.get(d-1),g=r.get(d),h=l.time-g.time;if(h>.19)break;let f=u.time-g.time;if(f<.001)continue;let y=u.tip.distanceTo(g.tip)/f,w=q(4,17,y)*r.sweep*q(.19,.015,h);if(w<.02)continue;let p=Math.round(g.time*1e3);n.lerpVectors(g.base,g.tip,.94),s.subVectors(g.tip,u.tip).normalize();let x=.53+.57*A(p);i.put(n.x,n.y-.23+h*1.7,n.z,A(p+1),.41,x,s.x*.43,s.z*.43,1,h,.7*w,0);for(let v=0;v<3;v++){let b=p+v*137;n.lerpVectors(g.base,g.tip,.78+.29*A(b+2)),n.y+=.47*(A(b+3)-.5)+h*(1.2+A(b+4)),s.lerpVectors(u.tip,g.tip,1.3).sub(g.tip).clampLength(0,.18).add(n),c.line(n,s,.009+.012*A(b+5),Be,w*4.8)}}},draw(r,c){r.age<2.71&&$t(r,t);let{type:l}=r.field;if(l==="wave")return It(r,o,c);r.age>1.89||(l==="lane"?Yt(r,o,c):l==="nova"?Lt(r,o,c):Rt(r,o,c))},end(){i.end(),t.end()},dispose(){i.dispose(),t.dispose()}}}var Ht=[1,.13,.009],Ut=[1,.42,.063],Gt=[1,.77,.42],Qt={plunge:1.17,eruption:1.36,counter:1,rush:1,crossing:1.07,caldera:1.25,refuge:1.25,kick:.57,rising:.91},Dt=4.1;function Xt({key:e,strike:a,type:t,swing:i}){return e==="whirlwind"?i?.55:1.24:e==="sweep"?a?1:.79:e==="spin"?a<2?.55:1.24:e==="backstep"?a===3?1.12:.63:e==="pursuit"?a?1.23:.89:e==="breaker"||e==="charge"?a?1.26:.76:t==="wave"?1.09:Qt[e]??.84}function Zt(e,a){let{x:t,z:i,field:n,age:s,power:o,seed:r,spin:c}=a,{radius:l,inner:d,type:u,lanes:g,yaw:h}=n;if(u==="lane")for(let f of g){let y=Math.sin(f.yaw),w=Math.cos(f.yaw),p=f.length*.5;e.put(f.x+p*y,0,f.z+p*w,r,l,p,y,w,1,s,o,0)}else if(u==="wave")!a.cancelled&&a.front>0&&a.front<=l+1.95&&e.put(t,0,i,r,a.front,a.front,0,1,3,s,o,a.front);else if(u==="nova"||c){let f=n.key==="refuge"?l+Math.hypot(t,i):l;e.put(t,0,i,r,f,f,0,1,2,s,o,c?l*.72:d)}else e.put(t,0,i,r,l,l,Math.sin(h),Math.cos(h),0,s,o,0);if(a.ground){let{point:f}=a,y=1.46*o;e.put(f.x,0,f.z,r,y,y,0,1,0,s,o,0)}}function Kt(e,a,t){let{field:i}=e,n=i.radius/i.duration;for(let o of a)if(o.volcanic&&o.id===i.id){e.front=n*(o.clock-o.impact),e.lastWave=t;return}let s=t-e.lastWave;e.front+n*(s+1/60)<i.radius&&(e.cancelled=!0),e.front+=n*s,e.lastWave=t}function Jt(e,a={value:null},t,i){let n=_t(e,a),s=Wt(e,a),o=Array.from({length:12},()=>({point:L(),field:null})),r=0;function c(f,y,w,p){let{x,z:v,cinder:b,actor:S}=f;if(!b)return!1;let P=o[r];r=(r+1)%o.length;let C=Xt(b)*(p?.48:1),k=b.swing||b.key==="spin"&&b.strike<2,m=b.key==="plunge"&&b.type==="lane",z=P.point.set(x,.12,v),F=b.key==="kick"?S?.leftFoot:S?.tip;!m&&F&&z.copy(F),!k&&z.y<=1.35&&(z.y=.12);let M=!m&&!k&&b.type!=="nova"&&z.y<1.24&&Math.hypot(z.x-x,z.z-v)>.8;return Object.assign(P,{x,z:v,field:b,spin:k,ground:M,power:C,seed:A(107*b.id+37),start:y,front:0,lastWave:y,cancelled:!1}),w.position.copy(z),w.position.y=Math.max(.89,z.y),w.color.setRGB(1,.16,.019),w.intensity=Math.min(57,C*C*36),!0}function l(f,y,w,p,x){n.begin(),s.begin();for(let v of w)v.volcanic&&v.type==="brand"&&!v.fired&&v.clock>=v.start&&v.clock<v.impact&&s.meteor(v,f,p);!p&&x?.sweep>.02&&s.swing(x,f),t&&(t.w=0);for(let v of o){if(!v.field)continue;let{field:b,point:S,power:P}=v;if(v.age=y-v.start,v.age>=Dt){v.field=null;continue}let C=b.type==="wave";if(C&&Kt(v,w,y),t&&!p&&!v.cancelled){let k=C?v.front:v.age*23,m=P*q(32,1,k)*(C?.61:.87);m>t.w&&t.set(v.x,v.z,k,m)}if(Zt(n,v),!p&&!v.cancelled&&s.draw(v,f),v.age<.32){let k=P*Math.exp(-v.age*17);f.flare(S,1.83,.84,Ht,k*1.46),f.flare(S,.73,.56,Ut,k*3.6),f.flare(S,1.4,1.4,Gt,k*1.3,Q.star)}}i?.(f,y,p,x,s),n.end(),s.end()}function d(){for(let f of o)f.field=null;r=0,t&&(t.w=0),n.begin(),n.end(),s.begin(),s.end()}function u(f){return f.volcanic&&f.fired&&f.type!=="wave"}function g(){n.dispose(),s.dispose()}function h(f){Ye([n.mesh,...s.meshes],f)}return{trigger:c,draw:l,clear:d,replaces:u,dispose:g,prepare:h,trailBrush:Q.molten}}var Nt=["leftShoulder","rightShoulder","head"],er=[1,.88,.74];function tr(e,a,{actor:t,impact:i,kind:n,y:s}){let{point:o,normal:r,axis:c,across:l}=e,{hips:d,chest:u}=a,g=t.displayYaw??t.yaw,h=Math.sin(g),f=Math.cos(g),{travel:y,overhead:w,side:p}=i,x=y?y.y<-.65:w,v=t.tip,b=n!=="bolt"&&v&&u.distanceToSquared(v)<1.8,S=b?.5*(v.y+s):s,P=u.distanceTo(d),C=Ze(.7+.3*(S-d.y)/Math.max(.2,P)+(x?.25:0),.6,1);o.lerpVectors(d,u,C),r.set(t.x-o.x,0,t.z-o.z),r.lengthSq()<.01&&r.set(-h,0,-f),r.normalize(),x&&r.setY(.45).normalize(),b&&o.addScaledVector(c.subVectors(v,o).projectOnPlane(r),.1);let k=P*(.41+.26*C),m;for(let z of Nt){let F=a[z];if(!F)continue;c.subVectors(F,o);let M=c.dot(r),V=(.53*P)**2-(c.lengthSq()-M*M);if(V<=0)continue;let _=M+Math.sqrt(V);_>k&&(k=_,m=F)}o.addScaledVector(r,k+.025),m&&r.lerp(l.subVectors(o,m).normalize(),.65).normalize(),y&&(c.set(f*y.x+h*y.z,y.y,f*y.z-h*y.x),c.addScaledVector(r,-c.dot(r))),(!y||c.lengthSq()<.01)&&(c.set(r.z*p,x?-1:.25,-r.x*p),c.addScaledVector(r,-c.dot(r))),c.normalize(),l.crossVectors(r,c)}function rr(e){let a=Array.from({length:8},()=>({point:L(),normal:L(),axis:L(),across:L(),start:-1/0})),t=L(),i=L(),n=L(),s=0;function o(l,d,u,g){let{actor:h,impact:f}=l;if(!f||!((l.damage??l.impactPower)>0)||!h||h!==e.hero&&!ue(h))return!1;let{boss:y}=e;if(!y?.chest||!y.hips)return!1;let w=a[s++%a.length];tr(w,y,l),w.start=d,w.seed=s*137,w.weight=f.weight,w.authored=!!f.travel;let p=2+10*w.weight**2;return!g&&!w.authored&&p>u.intensity&&(u.position.copy(w.point).addScaledVector(w.normal,.24),u.color.setRGB(1,.44,.12),u.intensity=p),w.point}function r(l,d,u){for(let g of a){let h=d-g.start;if(h<0||h>=.4)continue;let{axis:f,across:y,normal:w,point:p,weight:x,authored:v}=g;if(!v&&h<.104){let k=.13+x*.26,m=q(.104,0,h)*(u?.44:1.2+x);l.flare(p,k,k,Ie,m,u?Q.flare:Q.star)}if(u)continue;let b=Math.round((7+x*17)*(v?.5:1)),S=h+.012,P=1+6*S,C=S/P;for(let k=0;k<b;k++){let m=g.seed+k*5,z=h/(.15+.25*A(m));if(z>=1)continue;let F=k%3===0,M=(8+x*9)*(.72+.7*A(m+1))*(F?1.37:1),V=k%4?1:-.56;if(n.copy(f).multiplyScalar(V).addScaledVector(y,1.7*(A(m+2)-.5)).addScaledVector(w,.36+A(m+3)).setLength(M),t.copy(p).addScaledVector(n,C),t.y-=7*S*S,t.y<.03)continue;let _=Math.min(S,.019+.027*A(m+4));i.copy(t).addScaledVector(n,-_/(P*P)),i.y+=14*S*_;let j=(2.1+x)*(1-z)**2,T=(.013+.009*x)*(F?1.32:1),B=z<.36?er:z<.63?fe:Se;l.line(t,i,T,B,j,Q.beam),F&&l.flare(t,T*1.6,T*1.6,B,j)}}}function c(){s=0;for(let l of a)l.start=-1/0}return{trigger:o,draw:r,clear:c}}var re=7,G=7;function ar(e,a,t,i,n,s){let{paths:o}=e;for(let r=0;r<re;r++){let c=s+r*71,l=i+D*(r+.52*A(c))/re,d=Math.sin(l),u=Math.cos(l),g=n*(.69+.4*A(c+1));for(let h=0;h<=G;h++){let f=h/G,y=g*(.095+.905*f),w=(.5-A(c+2+h))*Math.min(.42,.38*y);o[r*(G+1)+h].set(a+d*y+u*w,.025,t+u*y-d*w)}}}function ir(e,a,t,{basalt:i},n){let s=a*6.5,o=q(.64,.09,a);for(let r=0;r<re;r++){let c=r*(G+1);for(let y=0;o&&y<G;y++){let w=s*G-y;if(w<=0)break;let p=e.paths[c+y],x=e.paths[c+y+1];if(x.x*x.x+x.z*x.z>158)break;let v=.046*(1-y/G);n.lerpVectors(p,x,Math.min(w,1)),t.line(p,n,v,w<1.6?fe:Se,o*2.2,Q.beam)}let l=e.seed+23*r,d=3+l%4,u=a-d/(6.5*G);if(u<=0)continue;let g=e.paths[c+d];if(g.x*g.x+g.z*g.z>154)continue;let h=.13+.16*A(l),f=q(0,.065,u)*q(1.32,.36,u);f&&i.shard(g.x,h*(f-.83),g.z,h,l,.066*f,.87*o)}}function nr(){let e=()=>Array.from({length:re*(G+1)},L),a=Array.from({length:4},()=>({start:-1/0,paths:e()})),t=Array.from({length:40},()=>({start:-1/0})),i=L(),n=0,s=0,o=0,r=-1/0;function c(f,y,w){let p=a[n++%a.length];p.seed=y.id*413,p.start=w,ar(p,f.x,f.z,y.yaw,Math.min(4.2,y.radius*1.19),p.seed)}function l(f,y,w,p,x,v){let b=t[s++%t.length];b.x=f,b.z=y,b.dx=w,b.dz=p,b.start=v,b.size=x,b.seed=A(s*73)}function d(f,y,w){if(!f||f.sweep<.06||f.size<2)return;let p=f.get(0);for(let x=1;x<f.size;x++){let v=f.get(x-1),b=f.get(x),S=p.time-b.time,P=v.time-b.time;if(S>.085)break;if(P<.001)continue;let C=v.tip.x-b.tip.x,k=v.tip.z-b.tip.z,m=Math.hypot(C,k),z=m/Math.max(P,1/60);if(z>85||z<4)continue;let F=f.sweep*q(4,16,z),M=F*q(.085,0,S);w.line(v.tip,b.tip,.044,fe,M*2,Q.beam);let V=q(2.15,.37,v.tip.y);if(S<=.04&&V*F>.07&&v.time-r>.022){let _=(.54+.84*F)/m;l(v.tip.x,v.tip.z,C*_,k*_,.46+.87*F*V,y),r=v.time}}}function u(f,y,w){if(f)for(let p=0;p<7;p++){let x=D*p/7;l(f.x,f.z,Math.sin(x)*y,Math.cos(x)*y,y,w)}}function g(f,y,w,p,x){for(let S of a){let P=w-S.start;P>=0&&P<1.48&&ir(S,P,y,x,i)}let{boss:v,foe:b}=f;if(f.result==="胜利"){let S=je(b);S>=gt&&o===0&&(u(v.rightKnee,.69,w),o=1),S>=vt&&o===1&&(u(v.leftKnee,.56,w),u(v.chest,1.21,w),o=2)}else d(p,w,y);for(let S of t){let P=w-S.start;if(P<0||P>=.74)continue;let C=P/(.43+.31*S.seed);if(C>=1)continue;let k=1-(1-C)**3,m=S.x+S.dx*k,z=S.z+S.dz*k;if(m*m+z*z>157)continue;let F=q(0,.095,C)*q(1,.19,C);x.plumes.put(m,.014,z,S.seed,S.size*(.31+C),S.size*(.32+.69*C),S.dx*.32,S.dz*.32,0,P,F*.78,.15*(1-C))}}function h(){n=s=o=0,r=-1/0;for(let f of a)f.start=-1/0;for(let f of t)f.start=-1/0}return{slam:c,draw:g,clear:h}}function gr(e,a,t,i){let n=rr(e),s=nr(),o=Jt(a,t,i,(l,d,u,g,h)=>{n.draw(l,d,u),u||s.draw(e,l,d,g,h)});function r(l,d,u,g){let h=l.cinder;if(!h)return!1;let f=mt(h);if(f==="body"||f==="boot")return!0;if(h.type==="strike"){if(e.events.some(w=>w.actor===e.hero&&w.kind==="parry"))return!0;let y=l.actor?.tip;y&&y.y<1.35&&y.x**2+y.z**2<160&&(l={...l,x:y.x,z:y.z}),g||s.slam(l,h,d)}return o.trigger(l,d,u,g)}function c(){s.clear(),n.clear(),o.clear()}return{...o,contact:n.trigger,trigger:r,clear:c}}export{Jt as a,mt as b,je as c,gt as d,vt as e,mr as f,gr as g};
