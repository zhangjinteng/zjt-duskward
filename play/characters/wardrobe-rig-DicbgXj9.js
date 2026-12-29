import{b as ct,c as Tt,f as Mt,h as St,g as Bt,j as Nt,k as Ct,i as kt,l as Pt,o as jt,m as je,n as Ae}from"../rendering/gpu-pipeline-B6MOcN72.js";import{Da as Ye,d as G,Ma as At,K as ut,I as Me,m as q,b as Je,q as T,pa as V,Na as ht,a as Ke,Ea as Se,N as We,Ca as fe,p as Fe,V as mt,ha as Be,S as _e,g as be,t as Ft,f as S,c as Ue,F as ne,l as te,j as se,D as W,C as me,A as F,J as Xe,M as Oe,e as I,T as st,i as Ot,Fa as Vt,ua as at,sa as rt,Ja as qt,Ga as Et,oa as it,Ha as Ve,v as lt,n as Rt,Ka as $t,X as pt,L as It,u as Dt,x as qe,w as Ht,G as Ee,y as Re,Ia as ot,H as Lt,Pa as re,Ya as Wt,ra as Ge,Q as Ut,Z as Xt,Y as Gt,R as ve,ca as Yt,O as he,$ as Jt}from"../vendor/three-webgpu-PtgnQ5_5.js";import{f as Kt,g as Qt}from"../animation/hammer-CJK8SrP0.js";import{a as ft}from"../rendering/visibility-C6wlmM6N.js";import{k as Zt}from"../effects/particles-DuP0CeB2.js";import{f as es,h as ts}from"../animation/skeleton-B98BZmxi.js";import{createWeaponTrail as ss}from"../effects/weapon-trails-7n02anuC.js";import{a as as}from"../skills/projectiles-BWsKMmMW.js";import{E as rs}from"../effects/brush-strokes-BI9W2bb8.js";import{Ic as D,Qc as pe,Gc as ae,Nc as we,za as Te,Ka as is,qd as ls,ia as nt,Hc as os,se as ns,Fd as ds,ya as cs,Mc as gt,_ as us,Jb as hs}from"../vendor/three-webgl-CoCH-0n9.js";function xt(e,t,s,r){let{position:a,paletteIndex:l,skinIndex:n}=e.attributes,c=l??n,i=new D,u=[],m=1/0,f=1/0;for(let x=0;x<a.count;x++){let v=c.getX(x);if(v!==t&&v!==s)continue;i.fromBufferAttribute(a,x),r&&i.applyMatrix4(r);let _=i.y+i.z*.22,b=i.y-i.z*.22;_<m&&(u[0]=x,m=_),b<f&&(u[1]=x,f=b)}return u}function ms(e){let t=[];e.traverse(r=>{if(!r.isSkinnedMesh||r.material.userData.kind!=="outfit")return;let a=r.skeleton.bones;for(let l of["l","r"]){let n=a.findIndex(i=>i.name==="foot_"+l),c=a.findIndex(i=>i.name==="ball_"+l);if(!(n<0))for(let i of xt(r.geometry,n,c,r.bindMatrix))t.push({mesh:r,index:i})}});let s=new D;return function(r,a){e.updateMatrixWorld(!0);for(let l=0;l<4;l++){let n=t[l];if(!n||!e.visible){r[l].setScalar(0);continue}let{mesh:c,index:i}=n;c.getVertexPosition(i,s).applyMatrix4(c.matrixWorld),ct(r[l],s,a,.4)}}}function ps(e,t,s,r,a,l){let n=ms(t),c=[a.foot_l,a.foot_r].flatMap(([g])=>xt(s.geometry,g,g)),{position:i,paletteIndex:u,paletteWeight:m}=s.geometry.attributes,f=new pe,x=new pe,v=new D,_=new D,b=l.primary==="hammer"?Tt(e):null;return function(g){let d=e.userData.groundOffset??0;n(g,d),b?b(g,d):(g[4].setScalar(0),g[5].setScalar(0)),s.getMatrixAt(0,f);for(let o=0;o<c.length;o++){let h=c[o];v.setScalar(0);for(let w=0;w<4;w++){let p=m.getComponent(h,w);p&&(rs(x,r,u.getComponent(h,w)*12),v.addScaledVector(_.fromBufferAttribute(i,h).applyMatrix4(x),p))}ct(g[6+o],v.applyMatrix4(f),d,.48)}}}var X=new Ye,fs=new ae,gs=new ae(1,0),xs=new ae(0,1),$e,vs=G(({input:e,threshold:t,smoothWidth:s})=>{let r=At(e.rgb),a=ut(t,t.add(s),r);return Me(q(0),e,a)}),ys=class extends Je{static get type(){return"BloomNode"}constructor(e,t=1,s=0,r=0){super("vec4"),this.inputNode=e,this.strength=t.isNode?t:T(t),this.radius=s.isNode?s:T(s),this.threshold=r.isNode?r:T(r),this.smoothWidth=T(.01),this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this._resolutionScale=.5,this.highPassFn=vs,this._renderTargetsHorizontal=[],this._renderTargetsVertical=[],this._nMips=5,this._renderTargetBright=new we(1,1,{depthBuffer:!1,type:Te}),this._renderTargetBright.texture.name="UnrealBloomPass.bright",this._renderTargetBright.texture.generateMipmaps=!1;for(let a=0;a<this._nMips;a++){let l=new we(1,1,{depthBuffer:!1,type:Te});l.texture.name="UnrealBloomPass.h"+a,l.texture.generateMipmaps=!1,this._renderTargetsHorizontal.push(l);let n=new we(1,1,{depthBuffer:!1,type:Te});n.texture.name="UnrealBloomPass.v"+a,n.texture.generateMipmaps=!1,this._renderTargetsVertical.push(n)}this._compositeMaterial=null,this._highPassFilterMaterial=null,this._separableBlurMaterials=[],this._textureNodeBright=V(this._renderTargetBright.texture),this._textureNodeBlur0=V(this._renderTargetsVertical[0].texture),this._textureNodeBlur1=V(this._renderTargetsVertical[1].texture),this._textureNodeBlur2=V(this._renderTargetsVertical[2].texture),this._textureNodeBlur3=V(this._renderTargetsVertical[3].texture),this._textureNodeBlur4=V(this._renderTargetsVertical[4].texture),this._textureOutput=ht(this,this._renderTargetsHorizontal[0].texture),this.updateBeforeType=Ke.FRAME}getTextureNode(){return this._textureOutput}setResolutionScale(e){return this._resolutionScale=e,this}getResolutionScale(){return this._resolutionScale}setSize(e,t){let s=Math.floor(e*this._resolutionScale),r=Math.floor(t*this._resolutionScale);this._renderTargetBright.setSize(s,r);for(let a=0;a<this._nMips;a++)this._renderTargetsHorizontal[a].setSize(s,r),this._renderTargetsVertical[a].setSize(s,r),this._separableBlurMaterials[a].invSize.value.set(1/s,1/r),s=Math.floor(s/2),r=Math.floor(r/2)}updateBefore(e){let{renderer:t}=e;$e=Se.resetRendererState(t,$e);let s=t.getDrawingBufferSize(fs);this.setSize(s.width,s.height),t.setRenderTarget(this._renderTargetBright),X.material=this._highPassFilterMaterial,X.name="Bloom [ High Pass ]",X.render(t);let r=this._renderTargetBright;for(let a=0;a<this._nMips;a++)X.material=this._separableBlurMaterials[a],this._separableBlurMaterials[a].colorTexture.value=r.texture,this._separableBlurMaterials[a].direction.value=gs,t.setRenderTarget(this._renderTargetsHorizontal[a]),X.name=`Bloom [ Blur Horizontal - ${a} ]`,X.render(t),this._separableBlurMaterials[a].colorTexture.value=this._renderTargetsHorizontal[a].texture,this._separableBlurMaterials[a].direction.value=xs,t.setRenderTarget(this._renderTargetsVertical[a]),X.name=`Bloom [ Blur Vertical - ${a} ]`,X.render(t),r=this._renderTargetsVertical[a];t.setRenderTarget(this._renderTargetsHorizontal[0]),X.material=this._compositeMaterial,X.name="Bloom [ Composite ]",X.render(t),Se.restoreRendererState(t,$e)}setup(e){let t=We(e.getSharedContext());this._highPassFilterMaterial=this._highPassFilterMaterial||new fe,this._highPassFilterMaterial.contextNode=t,this._highPassFilterMaterial.fragmentNode=this.highPassFn({input:this.inputNode,threshold:this.threshold,smoothWidth:this.smoothWidth}),this._highPassFilterMaterial.name="Bloom_highPass",this._highPassFilterMaterial.needsUpdate=!0;let s=[6,10,14,18,22];for(let n=0;n<this._nMips;n++)this._separableBlurMaterials.push(this._getSeparableBlurMaterial(t,s[n]));let r=Fe([1,.8,.6,.4,.2]),a=mt(this.bloomTintColors),l=G(()=>{let n=ye(r.element(0),this.radius).mul(q(a.element(0),1)).mul(this._textureNodeBlur0),c=ye(r.element(1),this.radius).mul(q(a.element(1),1)).mul(this._textureNodeBlur1),i=ye(r.element(2),this.radius).mul(q(a.element(2),1)).mul(this._textureNodeBlur2),u=ye(r.element(3),this.radius).mul(q(a.element(3),1)).mul(this._textureNodeBlur3),m=ye(r.element(4),this.radius).mul(q(a.element(4),1)).mul(this._textureNodeBlur4);return n.add(c).add(i).add(u).add(m).mul(this.strength)});return this._compositeMaterial=this._compositeMaterial||new fe,this._compositeMaterial.contextNode=t,this._compositeMaterial.fragmentNode=l(),this._compositeMaterial.name="Bloom_comp",this._compositeMaterial.needsUpdate=!0,this._textureOutput}dispose(){super.dispose();for(let e=0;e<this._renderTargetsHorizontal.length;e++)this._renderTargetsHorizontal[e].dispose();for(let e=0;e<this._renderTargetsVertical.length;e++)this._renderTargetsVertical[e].dispose();this._renderTargetBright.dispose(),this._highPassFilterMaterial!==null&&this._highPassFilterMaterial.dispose(),this._compositeMaterial!==null&&this._compositeMaterial.dispose();for(let e=0;e<this._separableBlurMaterials.length;e++)this._separableBlurMaterials[e].dispose()}_getSeparableBlurMaterial(e,t){let s=[],r=t/3;for(let g=0;g<t;g++)s.push(.39894*Math.exp(-.5*g*g/(r*r))/r);let a=s[0],l=[],n=[];for(let g=1;g<t;g+=2){let d=s[g],o=g+1<t?s[g+1]:0,h=d+o;l.push((g*d+(g+1)*o)/h),n.push(h)}let c=V(null),i=Fe(l),u=Fe(n),m=T(new ae),f=T(new ae(.5,.5)),x=Be(),v=g=>c.sample(g),_=G(()=>{let g=v(x).rgb.mul(a).toVar();return _e({start:be(0),end:be(l.length),type:"int",condition:"<"},({i:d})=>{let o=u.element(d),h=f.mul(m).mul(i.element(d)),w=v(x.add(h)).rgb,p=v(x.sub(h)).rgb;g.addAssign(Ft(w,p).mul(o))}),q(g,1)}),b=new fe;return b.contextNode=e,b.fragmentNode=_(),b.name="Bloom_separable",b.needsUpdate=!0,b.colorTexture=c,b.direction=f,b.invSize=m,b}},ye=G(({factor:e,radius:t})=>{let s=S(1.2).sub(e);return Me(e,s,t)},{factor:"float",radius:"float",return:"float"}),bs=(e,t,s,r)=>new ys(Ue(e),t,s,r),ws=class extends Je{static get type(){return"FXAANode"}constructor(e){super("vec4"),this.textureNode=e,this.updateBeforeType=Ke.FRAME,this._invSize=T(new ae)}updateBefore(){let e=this.textureNode.value;this._invSize.value.set(1/e.image.width,1/e.image.height)}setup(){let e=this.textureNode.bias(-100),t=e.uvNode||Be(),s=S(6),r=S(8),a=mt([1,1.5,2,2,2,4]),l=S(.0312),n=S(.063),c=S(1),i=G(([d])=>e.sample(d)),u=G(([d])=>ne(i(d).rgb,te(.3,.59,.11))),m=G(([d,o,h,w])=>{let p=o.add(d.mul(se(h,w)));return u(p)}),f=d=>{let o=W(l,n.mul(d.highest));return d.contrast.lessThan(o)},x=(d,o)=>{let h=u(o),w=m(d,o,0,-1),p=m(d,o,1,0),y=m(d,o,0,1),z=m(d,o,-1,0),M=m(d,o,1,-1),N=m(d,o,-1,-1),B=m(d,o,1,1),E=m(d,o,-1,1),C=W(y,p,w,z,h),U=me(y,p,w,z,h),Y=C.sub(U);return{m:h,n:w,e:p,s:y,w:z,ne:M,nw:N,se:B,sw:E,highest:C,lowest:U,contrast:Y}},v=d=>{let o=S(2).mul(d.s.add(d.e).add(d.n).add(d.w));o=o.add(d.se.add(d.sw).add(d.ne).add(d.nw)),o=o.mul(1/12),o=F(o.sub(d.m)),o=Xe(o.div(W(d.contrast,0)),0,1);let h=ut(0,1,o);return h.mul(h).mul(c)},_=(d,o)=>{let h=F(o.s.add(o.n).sub(o.m.mul(2))).mul(2).add(F(o.se.add(o.ne).sub(o.e.mul(2))).add(F(o.sw.add(o.nw).sub(o.w.mul(2))))),w=F(o.e.add(o.w).sub(o.m.mul(2))).mul(2).add(F(o.se.add(o.sw).sub(o.s.mul(2))).add(F(o.ne.add(o.nw).sub(o.n.mul(2))))),p=h.greaterThanEqual(w),y=Oe(p,o.s,o.e),z=Oe(p,o.n,o.w),M=F(y.sub(o.m)),N=F(z.sub(o.m)),B=Oe(p,d.y,d.x).toVar(),E=S().toVar(),C=S().toVar();return I(M.lessThan(N),()=>{B.assign(B.negate()),E.assign(z),C.assign(N)}).Else(()=>{E.assign(y),C.assign(M)}),{isHorizontal:p,pixelStep:B,oppositeLuminance:E,gradient:C}},b=(d,o,h,w)=>{let p=w.toVar(),y=se().toVar();I(h.isHorizontal,()=>{p.y.addAssign(h.pixelStep.mul(.5)),y.assign(se(d.x,0))}).Else(()=>{p.x.addAssign(h.pixelStep.mul(.5)),y.assign(se(0,d.y))});let z=o.m.add(h.oppositeLuminance).mul(.5),M=h.gradient.mul(.25),N=p.add(y.mul(a.element(0))).toVar(),B=u(N).sub(z).toVar(),E=F(B).greaterThanEqual(M).toVar();_e({start:1,end:s},({i:ee})=>{I(E,()=>{st()}),N.addAssign(y.mul(a.element(ee))),B.assign(u(N).sub(z)),E.assign(F(B).greaterThanEqual(M))}),I(E.not(),()=>{N.addAssign(y.mul(r))});let C=p.sub(y.mul(a.element(0))).toVar(),U=u(C).sub(z).toVar(),Y=F(U).greaterThanEqual(M).toVar();_e({start:1,end:s},({i:ee})=>{I(Y,()=>{st()}),C.subAssign(y.mul(a.element(ee))),U.assign(u(C).sub(z)),Y.assign(F(U).greaterThanEqual(M))}),I(Y.not(),()=>{C.subAssign(y.mul(r))});let k=S().toVar(),Z=S().toVar();I(h.isHorizontal,()=>{k.assign(N.x.sub(w.x)),Z.assign(w.x.sub(C.x))}).Else(()=>{k.assign(N.y.sub(w.y)),Z.assign(w.y.sub(C.y))});let A=S().toVar(),le=Ot().toVar();I(k.lessThanEqual(Z),()=>{A.assign(k),le.assign(B.greaterThanEqual(0))}).Else(()=>{A.assign(Z),le.assign(U.greaterThanEqual(0))});let H=S().toVar();return I(le.equal(o.m.sub(z).greaterThanEqual(0)),()=>{H.assign(0)}).Else(()=>{H.assign(S(.5).sub(A.div(k.add(Z))))}),H},g=G(([d,o])=>{let h=x(o,d),w=se(d).toVar();return I(f(h).not(),()=>{let p=v(h),y=_(o,h),z=b(o,h,y,d),M=W(p,z);I(y.isHorizontal,()=>{w.y.addAssign(y.pixelStep.mul(M))}).Else(()=>{w.x.addAssign(y.pixelStep.mul(M))})}),i(w)});return G(()=>g(t,this._invSize))()}},_s=e=>new ws(Vt(e)),Ie=new Ye,zs=new ae,Ts=[60,300,180,240,120,0],Ms=[0,.5,.25,.75],De,Ss=class extends Je{static get type(){return"GTAONode"}constructor(e,t,s){super("float"),this.depthNode=e,this.normalNode=t,this.resolutionScale=1,this.updateBeforeType=Ke.FRAME,this._aoRenderTarget=new we(1,1,{depthBuffer:!1,format:is}),this._aoRenderTarget.texture.name="GTAONode.AO",this.radius=T(.25),this.thickness=T(1),this.distanceExponent=T(1),this.distanceFallOff=T(1),this.scale=T(1),this.samples=T(16),this.useTemporalFiltering=!1,this._resolution=T(new ae),this._noiseTexture=Bs(),this._noiseNode=V(this._noiseTexture),this._cameraProjectionMatrix=T(s.projectionMatrix),this._cameraProjectionMatrixInverse=T(s.projectionMatrixInverse),this._cameraNear=at("near","float",s),this._cameraFar=at("far","float",s),this._camera=s,this._temporalDirection=T(0),this._temporalOffset=T(0),this._resolutionScale=T(0),this._ao=null,this._currentSamples=-1,this._sharedContext=null,this._material=new fe,this._material.name="GTAO",this._textureNode=ht(this,this._aoRenderTarget.texture)}getTextureNode(){return this._textureNode}setSize(e,t){e=Math.round(this.resolutionScale*e),t=Math.round(this.resolutionScale*t),this._resolutionScale.value=this.resolutionScale,this._resolution.value.set(e,t),this._aoRenderTarget.setSize(e,t)}updateBefore(e){let{renderer:t}=e;if(De=Se.resetRendererState(t,De),this.useTemporalFiltering===!0){let r=e.frameId;this._temporalDirection.value=Ts[r%6]/360,this._temporalOffset.value=Ms[r%4]}else this._temporalDirection.value=0,this._temporalOffset.value=1;this.samples.value!==this._currentSamples&&(this._currentSamples=this.samples.value,this._material.contextNode=We(this._sharedContext),this._material.fragmentNode=this._ao(),this._material.needsUpdate=!0);let s=t.getDrawingBufferSize(zs);this.setSize(s.width,s.height),Ie.material=this._material,Ie.name="AO",t.setClearColor(16777215,1),t.setRenderTarget(this._aoRenderTarget),Ie.render(t),Se.restoreRendererState(t,De)}setup(e){let t=Be(),s=c=>rt(this.depthNode.sample(c).r,this._cameraNear,this._cameraFar),r=c=>{let i=this.depthNode.gather().sample(c),u=e.renderer.reversedDepthBuffer===!0?W(W(i.x,i.y),W(i.z,i.w)):me(me(i.x,i.y),me(i.z,i.w));return rt(u,this._cameraNear,this._cameraFar)},a=c=>this._noiseNode.sample(c),l=c=>this.normalNode!==null?this.normalNode.sample(c).rgb.normalize():qt(c,this.depthNode.value,this._cameraProjectionMatrixInverse),n=G(([c,i,u])=>{let m=c.mul(u).floor().toConst();return c.x.greaterThan(0).and(c.x.lessThan(1)).and(c.y.greaterThan(0)).and(c.y.lessThan(1)).and(m.x.notEqual(i.x).or(m.y.notEqual(i.y)))},{uv:"vec2",centerTexel:"vec2",size:"vec2",return:"bool"});return this._ao=G(()=>{let c=this._resolutionScale.lessThan(1).select(r(t),s(t)).toConst();Et(c).discard();let i=se(it(this.depthNode,0)).toConst(),u=t.mul(i).floor().toConst(),m=Ve(t,c,this._cameraProjectionMatrixInverse).toConst(),f=l(t).toConst(),x=this.radius,v=x.reciprocal().toConst(),_=this._camera.isPerspectiveCamera===!0?lt(m.xyz.negate()).toConst():te(0,0,1).toConst(),b=this._cameraProjectionMatrix.mul(q(m,1)).toConst(),g=it(this._noiseNode,0),d=se(t.x,t.y.oneMinus());d=d.mul(this._resolution.div(g));let o=a(d).xyz.mul(2).sub(1),h=te(o.xy,0).normalize(),w=te(h.y.mul(-1),h.x,0),p=Rt(h,w,te(0,0,1)),y=this.samples.value,z=y<30?3:5,M=Math.ceil(y/z),N=1/M,B=S(0).toVar(),E=this._temporalDirection.mul(.02),C=$t(pt.add(this._temporalOffset)).add(It(t.add(E).mul(2).sub(1)));return _e({start:be(0),end:be(z),type:"int",condition:"<"},({i:U})=>{let Y=S(U).div(z).mul(Dt).add(this._temporalDirection).toConst(),k=p.mul(te(qe(Y),Ht(Y),0)).toConst(),Z=this._cameraProjectionMatrix.mul(q(k,0)).mul(x).toConst(),A=lt(Ee(k,_)).toConst(),le=Ee(A,_).toConst(),H=f.sub(A.mul(ne(f,A))).toConst(),ee=H.length().toConst(),J=H.div(W(ee,S(1e-4))).toConst(),O=ne(J,le).toConst(),K=Xe(ne(J,_),0,1).toConst(),oe=O.greaterThanEqual(0).select(S(1),S(-1)).mul(Re(K)).toConst(),de=Ee(J,A).toConst(),ie=ne(_,de).toConst(),R=se(ie,ie.negate()).toVar();_e({end:be(M),type:"int",name:"j",condition:"<"},({j:P})=>{let Q=S(P).add(1).add(C).mul(N).toConst(),$=Q.mul(Q),j=Z.mul($).toConst(),L=ot(b.add(j)).toConst(),ce=s(L).toConst(),ue=Ve(L,ce,this._cameraProjectionMatrixInverse).toConst().sub(m).toConst(),Qe=ue.length().toConst(),yt=ne(_,ue).div(W(Qe,S(1e-4))),Ze=me(Qe.mul(v),1),bt=Ze.mul(Ze);I(n(L,u,i).and(F(ue.z).lessThan(this.thickness)),()=>{R.x.assign(Me(W(R.x,yt),R.x,bt))});let ke=ot(b.sub(j)).toConst(),wt=s(ke).toConst(),Pe=Ve(ke,wt,this._cameraProjectionMatrixInverse).toConst().sub(m).toConst(),et=Pe.length().toConst(),_t=ne(_,Pe).div(W(et,S(1e-4))),tt=me(et.mul(v),1),zt=tt.mul(tt);I(n(ke,u,i).and(F(Pe.z).lessThan(this.thickness)),()=>{R.y.assign(Me(W(R.y,_t),R.y,zt))})});let ge=Re(R.y).toConst(),xe=Re(R.x).negate().toConst(),Ne=qe(ge.mul(2).sub(oe)).negate().add(K).add(ge.mul(2).mul(O)),ze=qe(xe.mul(2).sub(oe)).negate().add(K).add(xe.mul(2).mul(O)),Ce=Ne.add(ze).mul(.25);B.addAssign(ee.mul(Ce))}),B.assign(Xe(B.div(z),0,1)),B.assign(Lt(B,this.scale)),B}),this._sharedContext=e.getSharedContext(),this._currentSamples=this.samples.value,this._material.contextNode=We(e.getSharedContext()),this._material.fragmentNode=this._ao(),this._material.needsUpdate=!0,this._textureNode}dispose(){super.dispose(),this._aoRenderTarget.dispose(),this._noiseTexture.dispose(),this._material.dispose()}};function Bs(e=5){let t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),s=Ns(t),r=s.length,a=new Uint8Array(r*4);for(let n=0;n<r;++n){let c=s[n],i=2*Math.PI*c/r,u=new D(Math.cos(i),Math.sin(i),0).normalize();a[n*4]=(u.x*.5+.5)*255,a[n*4+1]=(u.y*.5+.5)*255,a[n*4+2]=127,a[n*4+3]=255}let l=new ls(a,t,t);return l.wrapS=nt,l.wrapT=nt,l.needsUpdate=!0,l}function Ns(e){let t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),s=t*t,r=Array(s).fill(0),a=Math.floor(t/2),l=t-1;for(let n=1;n<=s;){if(a===-1&&l===t?(l=t-2,a=0):(l===t&&(l=0),a<0&&(a=t-1)),r[a*t+l]!==0){l-=2,a++;continue}else r[a*t+l]=n++;l++,a--}return r}var Cs=(e,t,s)=>new Ss(Ue(e),Ue(t),s);function ks(e,t,s){let r=s?.fields.map((c,i)=>`field${i}`)??[],a=r.map(c=>`, ${c}: vec4f`).join(""),l=[e,t];s&&l.push(s.shader);let n=re(`
fn resolveScene(
  st: vec2f, frame: texture_2d<f32>, filtered: sampler, depth: f32,
  mirror: texture_2d<f32>, history: texture_2d<f32>, occ: f32,
  inverseVP: mat4x4f, lastVP: mat4x4f, eye: vec3f, settings: vec4f, eclipse: vec4f, source: vec3f, flame: vec3f${a}
) -> vec4f {
  let ndc = vec4f(st * vec2f(2.,-2.) + vec2f(-1.,1.), depth, 1.);
  let world = inverseVP * ndc;
  let p = world.xyz / max(world.w, .00001);
  let dist = 1. / max(world.w, .00001);
  let size = vec2f(textureDimensions(frame));
  let xy = vec2i(st * size);
  let color = textureLoad(frame, xy, 0).rgb;
  let luma = dot(color, vec3f(.2126,.7152,.0722));
  // Red and blue attack tells can carry substantial energy at low luma.
  // Keep occlusion in the creases without dimming saturated spell cores.
  let energy = max(luma, .57 * max(color.r,max(color.g,color.b)));
  let weight = .84 * (1. - smoothstep(.24,1.35,energy));
  var result = color * mix(1.,clamp(occ,.36,1.),weight);
  ${s?`let light = surfaceLight(p, dist, luma, ${r.join(", ")});
  result *= light.x;`:""}
  if (settings.y > .5) {
    let film = surfaceReflection(mirror, filtered, st, p, eye, dist);
    // A reflected silhouette can darken the floor, but a warning painted
    // over it should keep its own light.
    result = result * (1. - film.a * (1. - smoothstep(1.,2.,energy))) + film.rgb;
  }
  if (settings.z > .5) {
    let offset = (st - eclipse.xy) * vec2f(size.x / size.y, 1.);
    let core = 1. - smoothstep(.90,1.25,length(offset) / max(.0001,eclipse.z));
    let clear = (1. - core * eclipse.w) * (1. - .86 * smoothstep(.16,1.35,luma));
    var mist = airScatter(p,eye,st * size,settings.w)${s?" * light.y":""};
    // Short, coloured scatter around the moving source. Terminating the
    // ray at the visible surface keeps bright strikes behind the caster.
    if (dot(flame,flame) > .0001) {
      let ray = p - eye;
      let h = clamp(dot(source-eye,ray)/max(.01,dot(ray,ray)),0.,1.);
      let v = eye + ray * h - source;
      mist += flame * (.011 * exp(-dot(v,v) * .62));
    }
    result += mist * clear;
  }
  if (settings.x > 0.) {
    let prior = lastVP * vec4f(p, 1.);
    let screen = prior.xy / max(.001, prior.w) * vec2f(.5,-.5) + .5;
    let prev = textureSampleLevel(history, filtered, screen, 0.);
    let gap = abs(prev.a - prior.w) / max(.1,prior.w);
    if (all(abs(screen - .5) < vec2f(.5))) {
      let end = vec2i(size) - 1;
      let a = textureLoad(frame, max(xy-vec2i(1,0), vec2i(0)), 0).rgb;
      let b = textureLoad(frame, min(xy+vec2i(1,0), end), 0).rgb;
      let c = textureLoad(frame, max(xy-vec2i(0,1), vec2i(0)), 0).rgb;
      let d = textureLoad(frame, min(xy+vec2i(0,1), end), 0).rgb;
      if (gap < .018) {
        let lo = min(min(a,b),min(c,d));
        let hi = max(max(a,b),max(c,d));
        let extent = .006 + .09 * abs(result);
        let old = clamp(prev.rgb, result + min(vec3f(0.),lo-color) - extent, result + max(vec3f(0.),hi-color) + extent);
        let react = length(prev.rgb - result) / (.22 + length(result));
        let blend = settings.x * (1. - smoothstep(.003,.018,gap)) / (1. + 2.8 * react);
        result = mix(result,old,blend);
      } else {
        // At a newly exposed silhouette the old pixel belongs to a different
        // surface. Use only this frame's neighbours, limiting HDR spill.
        let cross = .25 * (a + b + c + d);
        result += .26 * clamp(cross - color, -result, .36 + .5 * result);
      }
    }
  }
  return vec4f(result,dist);
}
`,l);return s?(...c)=>n(...c,...s.fields):n}var Ps=re(`
fn surfaceReflection(image: texture_2d<f32>, s: sampler, st: vec2f, p: vec3f, eye: vec3f, dist: f32) -> vec4f {
  if (abs(p.y + .009) >= .001 + dist * .000045 || dist >= 30.) { return vec4f(0.); }
  let view = normalize(eye - p);
  let graze = pow(1.0 - abs(view.y), 3.);
  // Fade fine ripples as the grazing footprint spans a full wave. Keep
  // the broader wet patches fixed to the stone regardless of camera angle.
  let footprint = dist / (f32(textureDimensions(image).y) * max(.08, abs(view.y)));
  let fine = 1. - smoothstep(.024,.096,footprint);
  let ripple = fine * sin(p.z * 79. + p.x * 21.) * sin(p.x * 74. - p.z * 57.);
  let pool = smoothstep(-1.1, .7, sin(p.x * 2.8 + p.z) + sin(p.z * 3.6 - p.x * .7) + .28 * ripple);
  let offset = vec2f(.00068 * fine * sin(157. * p.x), .0016 * ripple);
  let center = vec2f(st.x, 1. - st.y) + offset;
  let spread = vec2f(.0007, .0035) * (1.65 - pool);
  let a = textureSampleLevel(image, s, center, 0.);
  let b = textureSampleLevel(image, s, center - spread, 0.);
  let c = textureSampleLevel(image, s, center + spread, 0.);
  let radiance = .46 * a + .27 * (b + c);
  let film = (.075 + .19 * pool + .21 * graze) * (.90 + .10 * ripple) * (1. - smoothstep(18.,30.,dist));
  return film * vec4f(radiance.rgb / (1. + .28 * radiance.rgb), .67 * saturate(radiance.a));
}
`),js=re(`
fn airScatter(p: vec3f, eye: vec3f, pixel: vec2f, t: f32) -> vec3f {
  let ray = p - eye;
  let dist = length(ray);
  let dir = ray / max(.001, dist);
  // Area under the near (1.6 to 6 m) and far (9 to 27 m) smooth fades.
  let stop = min(dist, 27.);
  let ramps = (stop - vec2f(1.6,9.)) / vec2f(4.4,18.);
  let u = saturate(ramps);
  let area = u * u * u * (1. - .5 * u) + max(ramps - 1., vec2f(0.));
  let travel = dot(area, vec2f(4.4,-18.));
  let mid = eye + dir * min(.5 * (stop + 1.6), 3.8 + .5 * travel);
  let moon = vec3f(-.412,.711,-.571);
  let direction = .5 + 1.35 * pow(max(dot(dir, moon), 0.), 3.);
  let cut = mid.xz - moon.xz * mid.y / moon.y;
  let slope = dir.xz - moon.xz * dir.y / moon.y;
  // First three harmonics of the barred opening centred at .4725 of
  // each period. sin(x)/x averages each cosine along the visible ray.
  let frequency = 6.2831853 * .175 * vec3f(1.,2.,3.);
  let phase = (cut.x - .31 * cut.y + 1.4 - .4725 / .175) * frequency;
  let span = max(vec3f(.0001), .5 * travel * abs(slope.x - .31 * slope.y) * frequency);
  let bands = cos(phase) * sin(span) / span;
  let shafts = max(0., .2103 + dot(vec3f(.3677,.2384,.0999), bands));
  let drift = sin(1.73 * cut.y + 2.34 * mid.y - .27 * t);
  let density = smoothstep(-1.,4.,mid.y) * (.77 + .1 * drift);
  return vec3f(.005,.012,.026) * direction * shafts * density * travel;
}
`),As=ks(Ps,js),dt=[[1,-3],[-1,3],[3,1],[-3,-1],[-2,-3],[2,3],[3,-2],[-3,2]],He=e=>new we(1,1,{type:Te,...e});function Fs(e,t,s){t.coordinateSystem=e.coordinateSystem,t.near=e.near,t.far=e.far,t.projectionMatrix.copy(e.projectionMatrix),t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.position.y=2*s-e.position.y;let r=t.quaternion;r.set(-r.x,r.y,-r.z,r.w),t.projectionMatrix.elements[9]*=-1,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld()}function Os(){let e=new D,t=new os,s=!1,r=0,a=0;return{clear(){s=!1},advance(l,n,c){let i=n-r,u=s&&c>0&&c<.1&&i>=0&&i<.12&&e.distanceToSquared(l.position)<1&&t.angleTo(l.quaternion)<.2;return s=!0,e.copy(l.position),t.copy(l.quaternion),r=n,u?dt[a++%dt.length]:(a=0,null)}}}function ta(e,t,s,r,a,l){let n=Mt(t,s,a.illumination),c=r.finish??As,i=new ae,u=new ns,m=()=>He({depthTexture:new ds(1,1,cs)}),f=m(),x=m(),v=[He({depthBuffer:!1}),He({depthBuffer:!1})],_=V(f.depthTexture),b=V(f.texture),g=V(x.texture),d=Os(),o=V(v[0].texture),h=V(v[1].texture),w=T(new pe),p=T(new pe),y=new pe,z=new pe,M=T(new gt),N=T(s.position),{well:B,focus:E,light:C}=a.illumination,U=T(E),Y=T(C),k=Cs(_,null,s);k.resolutionScale=.5,k.samples.value=12,k.radius.value=.46,k.scale.value=1.34;let Z=k.getTextureNode(),A=new fe;A.depthTest=A.depthWrite=!1;let le=new Ye(A),H=new Wt(e);H.outputColorTransform=!1;let ee=a.refract(h).rgb,J=0,O,K,oe,de,ie,R;function ge(){R?.textureNode.dispose(),ie?.dispose()}function xe(P){let Q=!O;O=P,d.clear(),K=l.aa&&O.fxaa,oe=l.reflections&&O.shadow>=1024,oe||x.setSize(1,1),K||v[0].setSize(1,1);let $=!!(l.ao&&O.shadow>=1024);de!==$&&(de=$,de||k.setSize(2,2),A.fragmentNode=c(Be(),b,Ge(b),_.r,g,o,de?Z.r:1,p,w,N,M,B,U,Y),A.needsUpdate=!0);let j=!!(O.bloom&&l.bloom),L=!!(!l.aa&&O.fxaa);if(!Q&&j===!!ie&&L===!!R)return;ge(),ie=j?bs(h,.37,.34,1.19):null;let ce=ie?ee.add(ie.rgb):ee,ue=Ut(q(ce,1),us,hs);R=L?_s(ue):null,H.outputNode=R??ue,H.needsUpdate=!0}function Ne(){Fs(s,u,t.userData.groundOffset),x.setSize(Math.ceil(i.x*.45),Math.ceil(i.y*.45)),e.setRenderTarget(x);let P=e.getClearAlpha();e.setClearAlpha(0);try{r.drawReflectedCast(u)}finally{e.setClearAlpha(P)}}function ze(P,Q){e.getDrawingBufferSize(i),(f.width!==i.x||f.height!==i.y)&&d.clear(),f.setSize(i.x,i.y),K?v[0].setSize(i.x,i.y):J=0,v[1].setSize(i.x,i.y);let $=K&&d.advance(s,P.clock,Q);s.coordinateSystem!==e.coordinateSystem&&(s.coordinateSystem=e.coordinateSystem,s.updateProjectionMatrix());let j=s.projectionMatrix.elements,L=j[8],ce=j[9];$&&(j[8]+=$[0]/(4*i.x),j[9]+=$[1]/(4*i.y),s.projectionMatrixInverse.copy(s.projectionMatrix).invert());try{e.setRenderTarget(f),e.render(t,s),oe&&Ne(),p.value.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),$&&(y.elements[8]+=j[8]-L,y.elements[9]+=j[9]-ce,w.value.multiplyMatrices(y,z)),M.value.set($?.82:0,oe?1:0,l.fog&&O.bloom?1:0,P.visualTime),o.value=v[J].texture,J=1-J,h.value=v[J].texture,e.setRenderTarget(v[J]),le.render(e)}finally{e.setRenderTarget(null),$&&(j[8]=L,j[9]=ce,s.projectionMatrixInverse.copy(s.projectionMatrix).invert())}K&&(y.copy(s.projectionMatrix),z.copy(s.matrixWorldInverse))}function Ce(P,Q,$,j){if(n.update(P,l.lighting,a,$),j&&K){d.clear();for(let L=0;L<4;L++)ze(P,1/60)}else ze(P,Q);H.render()}return{configure:xe,render:Ce,reset:d.clear,set(P,Q){l[P]=Q,O&&xe(O)},dispose(){n.dispose(),ge();for(let P of[H,k,A,f,x,...v])P.dispose()}}}var Vs={aa:"Temporal AA",lighting:"Skill lighting",contacts:"Contact shadows",ao:"Ambient occlusion",reflections:"Reflections",fog:"Light shafts",bloom:"Bloom",particles:"Impact FX"};function sa(e){let t=new Set(e.get("off")?.split(","));return Object.fromEntries(Object.keys(Vs).map(s=>[s,!t.has(s)]))}function qs(e,t){if(!e||e.visible||e.count)return t();ft([e],t)}async function aa(e,t,s,r,a,l,n){let c=await Promise.allSettled([es(t,s,r),Kt(),s,n]),[i,u,m]=c.map(p=>p.value);function f(){m?.dispose();for(let p of Object.values(i?.textures??{}))p.albedo.dispose(),p.normal.dispose()}let x=c.find(p=>p.status==="rejected");if(x)throw i?.shell?.dispose(),f(),x.reason;let v=St(r),_=a.kit.afterImages||a.reserve?.afterImages,b=T(0),g,d,o,h=ts(e,{...i,bossFinish:r,bossDeform:u(a,l),propModel:Ct(t.model,b),nodeMaterial(p,y,{maps:z,mannequin:M,atlas:N,skinMap:B}){return p==="boss"?(g=y.image.data,v.material(y,z)):(p==="echo"&&_&&(y.needsUpdate=!0),M?Bt(p,y,N,B):Nt(y,b,a))}}),w=_&&e.getObjectByName("echo-batch-hero");return{prepare(p){return qs(w,p)},update(p,y,z=1){if(h.update(p,y,z),!d){let M=e.getObjectByName("fighter-body");d=kt(M,a.primary),o=ps(e,M,e.getObjectByName("boss-batch-boss"),g,i.meta.boss.bind,a)}b.value=a.visualTime,v.update(a.visualTime,z),d.update(a.hero)},sampleContacts(p){o(p)},dispose(){d?.dispose(),h.dispose(),f()}}}var Es=re(`
fn cinderField(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
  return textureSampleLevel(n, s, p / 256., 0.).r;
}`),vt=re(`
fn cinderCloud(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
  let turn = mat2x2f(1.72,1.25,-1.25,1.72);
  let a = turn*p;
  let b = turn*a;
  return .53*cinderField(n,s,p)+.26*cinderField(n,s,a)+.14*cinderField(n,s,b)+.07*cinderField(n,s,turn*b);
}`,[Es]),Rs=re(`
fn fracture(n: texture_2d<f32>, s: sampler, local: vec4f, params: vec4f, floorPoint: vec3f) -> vec4f {
  let p = local.xy;
  let r = length(p);
  let age = params.y;
  let width = local.z;
  let power = params.z;
  let kind = params.x;
  let inside = params.w;
  let aa = max(.002, .53*max(length(dpdx(p)),length(dpdy(p))));
  let border = 1.-smoothstep(12.4,12.65,length(floorPoint.xy));
  var cover = 1.-smoothstep(.72,1.,r/width);
  if (kind == 1.) { cover = (1.-smoothstep(.67,1.,abs(p.x)/width))*(1.-smoothstep(.94,1.,abs(p.y)/local.w)); }
  if (kind == 2.) { cover = smoothstep(inside-.028,inside+.085,r)*(1.-smoothstep(.95,1.,r/width)); }
  if (kind == 3.) { cover = (1.-smoothstep(.42,1.95,abs(r-inside)))*step(r,inside+.04); }
  if (border*cover < .001) { discard; }
  let uv = floorPoint.xy + vec2f(floorPoint.z * 69.);
  let chips = cinderField(n,s,uv * 19.);
  let wear = cinderCloud(n,s,uv * 3.2) - .5;
  let fleck = cinderField(n,s,uv * 8.6);
  var core = 0.;
  var front = 0.;
  var strength = 1.;
  var grid = p;
  if (kind == 0.) {
    let rim = r/width + .23*wear;
    core = 1.-smoothstep(.03,.24,rim);
    strength = 1.-smoothstep(.12,.96,rim);
    front = 1.-smoothstep(.015,.16,abs(rim-(.12+age*3.8)));
    grid *= 2.5/(.72+r*.8);
  } else if (kind == 1.) {
    let seam = abs(p.x+.53*(cinderField(n,s,vec2f(p.y*2.,floorPoint.z*79.))-.5)+.31*wear);
    core = 1.-smoothstep(.02,.21,seam);
    strength = 1.-smoothstep(.12,width,seam);
    grid *= vec2f(2.3,1.27);
  } else if (kind == 2.) {
    strength = .52+.44*cinderField(n,s,uv*1.4);
    core = 1.-smoothstep(.02,.44,abs(r-inside-.26+.27*wear));
    front = 1.-smoothstep(.03,.95,abs(r-inside-25.*age+.51*wear));
  } else {
    strength = 1.-smoothstep(.04,1.83,abs(r-inside));
    front = strength;
  }
  let cells = splitStone(grid + vec2f(floorPoint.z*31. + .045*(chips-.5)) + vec2f(.274*wear, .185*(fleck-.5)));
  let edge = cells.y-cells.x;
  let aperture = (.008+.077*strength)*(.32+fleck+.74*wear);
  let aaEdge = min(.28,aa*1.6);
  let split = 1.-smoothstep(aperture-aaEdge,aperture+aaEdge,edge);
  let bevel = 1.-smoothstep(aperture,aperture+.09+aaEdge,edge);
  let cut = max(split,core*(.64+.36*fleck));
  let heat = power*(.19 + .81*strength + .53*front)*(.58+wear*1.18+.4*chips);
  let fire = heat * select(exp(-1.73*age), .32, kind == 3.);
  var rock = vec3f(.008,.006,.009) + vec3f(.068,.049,.053)*(.5+wear)*chips;
  rock += vec3f(.12,.11,.105)*max(0.,bevel-split)*fleck;
  let molten = vec3f(1.65,.024,.002) + vec3f(2.1,.42,.014)*smoothstep(.57,1.21,fire);
  var color = mix(rock,vec3f(.006,.002,.003),cut);
  color += fire * (molten*cut + vec3f(.42,.042,.004)*(bevel+core+front*.7));
  let mask = max(cut,max(bevel*.74,strength*(.49+wear)+front*.46));
  let fade = 1.-smoothstep(1.,4.1,age);
  return vec4f(color,min(1.,mask)*cover*border*fade);
}

fn splitStone(grid: vec2f) -> vec2f {
  let cell = floor(grid);
  let uv = fract(grid);
  var best = vec2f(8.);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let o = vec2f(f32(x), f32(y));
      var h = fract((cell+o).xyx * vec3f(.1031,.103,.0973));
      h = h + vec3f(dot(h, h.yzx + vec3f(33.33)));
      let site = vec2f(.09) + .82 * fract((h.xx + h.yz)*h.zy);
      let delta = o + site - uv;
      let d = dot(delta,delta);
      best = vec2f(min(best.x,d),min(best.y,max(best.x,d)));
    }
  }
  return sqrt(best);
}
`,[vt]),$s=re(`
fn plume(n: texture_2d<f32>, s: sampler, flow: vec4f, params: vec4f) -> vec4f {
  let h = flow.y;
  let t = params.y;
  let wind = vec2f(37., 93.) * flow.z;
  let fire = params.x;
  let uv = flow.xy*vec2f(3.15,4.23) + wind - vec2f(.75, 2.3 + 7.6*fire)*t;
  let billow = cinderCloud(n,s,uv) - .5;
  let bend = cinderField(n,s,.71*uv + vec2f(billow)) - .5;
  let x = flow.x + (.47*bend + .83*billow)*(.47+h);
  let grain = cinderCloud(n,s,uv * vec2f(3.81,2.1) + vec2f(1.7*billow) + vec2f(t, -t*3.));
  let detail = 1.37*billow+.98*(grain-.5);
  var alpha: f32;
  var color: vec3f;
  if (fire > .5) {
    var tongue = 1.-abs(x)*1.37 - h*1.21 + detail*(.67+.74*h);
    tongue += .24*(cinderField(n,s,uv*vec2f(4.2,1.36)+vec2f(bend))-.5);
    let flame = smoothstep(-.05,.58,tongue);
    let core = smoothstep(.16,.97,tongue + .23*grain-.32*t);
    color = mix(vec3f(.31,.012,.003),vec3f(1.78,.112,.008),flame);
    color += vec3f(3.15,1.17,.105)*core*core;
    alpha = smoothstep(-.18,.15,tongue)*(.57+.41*flame);
  } else {
    let q = vec2f(x,1.82*h-.78);
    let density = 1. - dot(q,q)*1.52 + detail*1.13;
    let light = saturate(.45+1.23*billow+.46*h);
    color = mix(vec3f(.026,.019,.025),vec3f(.19,.144,.122),light);
    color += vec3f(1.62,.20,.018)*params.w*max(0.,1.-h*1.31)*(.51+.84*grain);
    alpha = smoothstep(.04,.87,density)*.67;
  }
  alpha *= (1.-smoothstep(.7,1.,abs(flow.x))) * (1.-smoothstep(.74,1.,h));
  alpha *= smoothstep(0.,.112,h+.042*detail)*flow.w*params.z;
  return vec4f(color, min(.94,alpha));
}
`,[vt]),Is=re(`
fn toss(p: vec3f, center: vec4f, tumble: vec4f) -> vec3f {
  let seed = tumble.xy;
  let age = tumble.z;
  var chip = p;
  chip.y *= .56 + seed.x * .92;
  chip.z *= .54 + seed.y * .61;
  chip.x += chip.y * (seed.y - .5) * .54;
  if (tumble.w < 0.) { chip = p * vec3f(1.,1.99,1.21); }
  let xy = chip.xy * chipTurn(6.28*seed.y + age*(3.7+seed.x*9.));
  let xz = vec2f(xy.x,chip.z) * chipTurn(6.28*seed.x + age*(seed.y*16.-8.));
  return center.xyz + vec3f(xz.x,xy.y,xz.y)*center.w;
}

fn chipTurn(a: f32) -> mat2x2f {
  let c = cos(a);
  let s = sin(a);
  return mat2x2f(c,s,-s,c);
}
`),Ds=re(`
fn hotBasalt(world: vec3f, p: vec3f, furnace: vec2f, visibility: f32, eye: vec3f, pixel: vec2f) -> vec4f {
  let normal = normalize(cross(dpdy(world), dpdx(world)));
  let threshold = fract(52.982 * fract(dot(floor(pixel), vec2f(.06711056,.00583715))));
  if (visibility < .995 && visibility < threshold) { discard; }
  let light = max(0., dot(normal, vec3f(-.41, .82, -.4)));
  let rim = 1. - max(0.,dot(normal, normalize(eye - world)));
  let hot = abs(furnace.x);
  var rock = vec3f(.012, .012, .019) + vec3f(.109,.134,.19) * light;
  rock *= .64 + .47 * furnace.y;
  rock += vec3f(.08,.096,.13) * rim * rim;
  rock += vec3f(.23,.038,.005) * hot * max(0., -normal.y);
  if (furnace.x < 0.) {
    let q = p * vec3f(1.,1.99,1.21) * 1.58 + vec3f(furnace.y*12.);
    let chips = crust(q*3.08);
    let edge = crust(q+vec3f(chips*.108));
    let lava = 1.-smoothstep(.004,.033+.16*chips,edge);
    rock *= .33 + 3.1*chips;
    rock += vec3f(1.19,.035,.002)*hot*(exp(-16.*edge)+.4*rim*rim+.19*exp(-50.*chips));
    rock += vec3f(3.1,.61,.035)*hot*hot*lava;
  } else {
    let grain = dot(p.xz,vec2f(8.,13.))+48.*furnace.y;
    let vein = .79+.081*sin(grain)+.035*sin(grain*3.);
    let cut = 1.-smoothstep(.013,.145,abs(vein-p.y));
    rock += vec3f(3.1,.33,.018)*hot*hot*cut*smoothstep(-.53,.65,cos(grain*.42));
  }
  return vec4f(rock,1.);
}

fn crust(p: vec3f) -> f32 {
  let point = p + .075*sin(6.1*p.yzx + sin(8.*p.zxy))+.031*sin(19.*p.zxy);
  let q = abs(fract(point)-vec3f(.5));
  let diagonal = dot(q,vec3f(1.))-.75;
  let face = select(q,vec3f(.5)-q,diagonal < 0.);
  return min(abs(diagonal)*.57735,min(face.x,min(face.y,face.z)));
}
`);function Le(e,t,s){let{side:r,transparent:a,depthWrite:l,forceSinglePass:n}=e.material;e.material.dispose(),e.material=Object.assign(new fe,{name:e.name,side:r,transparent:a,depthWrite:l,forceSinglePass:n,fog:!1,vertexNode:t,fragmentNode:s})}function Hs(e,t){let s=V(t.value),r=h=>Xt.mul(q(h,1)),a=h=>Gt.mul(h),l=ve("origin","vec4"),n=ve("shape","vec4"),c=ve("state","vec4"),i=Yt,u=i.xy.mul(n.xy),m=l.xz.add(se(n.w,n.z.negate()).mul(u.x)).add(n.zw.mul(u.y));Le(e.getObjectByName("Ors • Cooling fractures"),a(r(te(m.x,.003,m.y))),Rs(s,Ge(s),he(q(u,n.xy)),c,he(te(m,l.w))));let f=i.y.mul(.5).add(.5),x=r(l.xyz.add(n.zyw.mul(f))),v=q(i.x,f,l.w,x.z.negate().smoothstep(1.2,4.7));Le(e.getObjectByName("Ors • Flame and ash"),a(x.add(q(i.x.mul(n.x),0,0,0))),$s(s,Ge(s),he(v),c));let _=ve("fragmentCenter","vec4"),b=ve("tumble","vec4"),g=Is(i,_,b),d=r(g),o=te(i.x,b.w.lessThan(0).select(i.y,i.y.greaterThanEqual(0).select(1,0)),i.z);Le(e.getObjectByName("Ors • Basalt shards"),a(d),Ds(he(g),he(o),b.wx,he(d.z.negate().smoothstep(.9,2.6)),Jt,pt))}function ra(e,t,s){let r=s.primary==="hammer"||s.alternate==="hammer"?Pt(e,t):null;if(r&&!s.alternate)return r;let a=r?.illumination??{focus:new D,light:new D,well:T(new gt(0,0,0,0))},{focus:l,light:n}=a,c;return{illumination:a,prepare:r?.prepare,fields:r?.fields,refract:r?.refract??((i,u)=>u?i.sample(u):i),update(i,u,m,f,x,v){let _=u.weapon==="hammer";if(!(r&&(r.update(i,u,m,f&&_,x,v),_))){if(c??=e.getObjectByName("Impact"),n.setScalar(0),f&&c?.intensity>.001){l.copy(c.position);let{r:b,g,b:d}=c.color;n.set(b,g,d).multiplyScalar(.52*c.intensity).clampLength(0,3.5)}t.setLight(l,n)}},reset(){r?.reset(),n.setScalar(0),t.setLight(l,n)},dispose(){r?.dispose()}}}function ia(e,t,s,r,a,{impact:l,noise:n,impulse:c}){let i=Ls(e,t,s,r,a,l,{bossFX:u=>Qt(t,u,n,c)});return Hs(e,n),i}function Ls(e,t,s,r,a,l,n){let c=t.primary==="hammer"&&!t.alternate?null:jt,i=Zt(e,s,{weaponFX:r??(u=>as(u,!1,null,a?null:l.fields)),...n});return je(e,Ae,c),{...i,prepare(u,m=!0){l.fields&&(i.resolveWeapon("hammer").prepare(ss),je(e,Ae,c)),(i.prepare??(f=>f()))(()=>{let f=e.getObjectByName("Combat skills");if(!f)return u();let x=f.visible;f.visible=!0;try{let v=[...f.children,e.getObjectByName("Duskward • Combat light"),m&&e.getObjectByName("Hammer particle trails")].filter(Boolean);ft(v,u)}finally{f.visible=x}})},update(u,m,f,x,v,_){i.update(u,m,f,x,v,_),je(e,Ae,c)},reset(){i.reset(),l.reset()}}}function la({renderer:e,device:t,pipeline:s,impact:r,reduced:a,flags:l},n){let c=!a&&l.particles,i=c?r.prepare?.(e):null;return i?.catch(()=>{}),{render(u,m){if(!n)return s.render(u,m,!a,!1);n(()=>s.render(u,m,!a,!1),c),n=null,l.aa&&s.render(u,0,!a,!1)},async prepare(){await i,await t.queue.onSubmittedWorkDone(),s.reset()}}}export{ks as a,ms as b,ta as c,sa as d,qs as e,aa as f,ra as g,ia as h,Ls as i,la as j};
