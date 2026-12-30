import{c as ut,Y as Tt,I as Mt,y as St,i as Bt,C as Ct,j as Nt,w as kt,$ as At,u as jt,r as je,a as Pe}from"./pipeline-CzNhI-UZ.js";import{a5 as Ye,b as X,a6 as Pt,z as ct,l as Me,P as q,a7 as Je,i as T,u as O,a8 as ht,a9 as Ke,aa as Se,ab as We,t as fe,ac as Fe,ad as pt,Y as Be,ae as _e,af as be,ag as Ft,v as S,ah as Ue,ai as ne,w as te,$ as se,aj as W,ak as pe,al as F,am as Ge,an as Ve,E as I,ao as st,Z as Vt,ap as Ot,a0 as rt,aq as at,ar as qt,as as Et,at as it,au as Oe,av as lt,aw as Rt,ax as $t,h as mt,ay as It,az as Ht,aA as qe,aB as Dt,aC as Ee,aD as Re,aE as ot,aF as Lt,n as ae,aG as Wt,F as Xe,aH as Ut,x as Gt,T as Xt,R as ve,H as Yt,B as he,I as Jt}from"./three-webgpu-C5DC1696.js";import{f as Kt,g as Qt}from"./animation/hammer-Cj-J0m4J.js";import{w as ft,i as Zt,a as es}from"./wardrobe-CUcGKzji.js";import{y as ts}from"./arena-CyxmFD43.js";import{n as ss,aa as rs,bC as as}from"./skills-Dk1AKsFR.js";import{Ic as H,Qc as me,Gc as re,Nc as we,za as Te,Ka as is,qd as ls,ia as nt,Hc as os,se as ns,Fd as ds,ya as us,Mc as gt,_ as cs,Jb as hs}from"./vendor/three-webgl-CoCH-0n9.js";function xt(e,t,s,a){let{position:r,paletteIndex:l,skinIndex:n}=e.attributes,u=l??n,i=new H,c=[],p=1/0,f=1/0;for(let x=0;x<r.count;x++){let v=u.getX(x);if(v!==t&&v!==s)continue;i.fromBufferAttribute(r,x),a&&i.applyMatrix4(a);let _=i.y+i.z*.22,b=i.y-i.z*.22;_<p&&(c[0]=x,p=_),b<f&&(c[1]=x,f=b)}return c}function ps(e){let t=[];e.traverse(a=>{if(!a.isSkinnedMesh||a.material.userData.kind!=="outfit")return;let r=a.skeleton.bones;for(let l of["l","r"]){let n=r.findIndex(i=>i.name==="foot_"+l),u=r.findIndex(i=>i.name==="ball_"+l);if(!(n<0))for(let i of xt(a.geometry,n,u,a.bindMatrix))t.push({mesh:a,index:i})}});let s=new H;return function(a,r){e.updateMatrixWorld(!0);for(let l=0;l<4;l++){let n=t[l];if(!n||!e.visible){a[l].setScalar(0);continue}let{mesh:u,index:i}=n;u.getVertexPosition(i,s).applyMatrix4(u.matrixWorld),ut(a[l],s,r,.4)}}}function ms(e,t,s,a,r,l){let n=ps(t),u=[r.foot_l,r.foot_r].flatMap(([g])=>xt(s.geometry,g,g)),{position:i,paletteIndex:c,paletteWeight:p}=s.geometry.attributes,f=new me,x=new me,v=new H,_=new H,b=l.primary==="hammer"?Tt(e):null;return function(g){let d=e.userData.groundOffset??0;n(g,d),b?b(g,d):(g[4].setScalar(0),g[5].setScalar(0)),s.getMatrixAt(0,f);for(let o=0;o<u.length;o++){let h=u[o];v.setScalar(0);for(let w=0;w<4;w++){let m=p.getComponent(h,w);m&&(ss(x,a,c.getComponent(h,w)*12),v.addScaledVector(_.fromBufferAttribute(i,h).applyMatrix4(x),m))}ut(g[6+o],v.applyMatrix4(f),d,.48)}}}var G=new Ye,fs=new re,gs=new re(1,0),xs=new re(0,1),$e,vs=X(({input:e,threshold:t,smoothWidth:s})=>{let a=Pt(e.rgb),r=ct(t,t.add(s),a);return Me(q(0),e,r)}),ys=class extends Je{static get type(){return"BloomNode"}constructor(e,t=1,s=0,a=0){super("vec4"),this.inputNode=e,this.strength=t.isNode?t:T(t),this.radius=s.isNode?s:T(s),this.threshold=a.isNode?a:T(a),this.smoothWidth=T(.01),this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this._resolutionScale=.5,this.highPassFn=vs,this._renderTargetsHorizontal=[],this._renderTargetsVertical=[],this._nMips=5,this._renderTargetBright=new we(1,1,{depthBuffer:!1,type:Te}),this._renderTargetBright.texture.name="UnrealBloomPass.bright",this._renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this._nMips;r++){let l=new we(1,1,{depthBuffer:!1,type:Te});l.texture.name="UnrealBloomPass.h"+r,l.texture.generateMipmaps=!1,this._renderTargetsHorizontal.push(l);let n=new we(1,1,{depthBuffer:!1,type:Te});n.texture.name="UnrealBloomPass.v"+r,n.texture.generateMipmaps=!1,this._renderTargetsVertical.push(n)}this._compositeMaterial=null,this._highPassFilterMaterial=null,this._separableBlurMaterials=[],this._textureNodeBright=O(this._renderTargetBright.texture),this._textureNodeBlur0=O(this._renderTargetsVertical[0].texture),this._textureNodeBlur1=O(this._renderTargetsVertical[1].texture),this._textureNodeBlur2=O(this._renderTargetsVertical[2].texture),this._textureNodeBlur3=O(this._renderTargetsVertical[3].texture),this._textureNodeBlur4=O(this._renderTargetsVertical[4].texture),this._textureOutput=ht(this,this._renderTargetsHorizontal[0].texture),this.updateBeforeType=Ke.FRAME}getTextureNode(){return this._textureOutput}setResolutionScale(e){return this._resolutionScale=e,this}getResolutionScale(){return this._resolutionScale}setSize(e,t){let s=Math.floor(e*this._resolutionScale),a=Math.floor(t*this._resolutionScale);this._renderTargetBright.setSize(s,a);for(let r=0;r<this._nMips;r++)this._renderTargetsHorizontal[r].setSize(s,a),this._renderTargetsVertical[r].setSize(s,a),this._separableBlurMaterials[r].invSize.value.set(1/s,1/a),s=Math.floor(s/2),a=Math.floor(a/2)}updateBefore(e){let{renderer:t}=e;$e=Se.resetRendererState(t,$e);let s=t.getDrawingBufferSize(fs);this.setSize(s.width,s.height),t.setRenderTarget(this._renderTargetBright),G.material=this._highPassFilterMaterial,G.name="Bloom [ High Pass ]",G.render(t);let a=this._renderTargetBright;for(let r=0;r<this._nMips;r++)G.material=this._separableBlurMaterials[r],this._separableBlurMaterials[r].colorTexture.value=a.texture,this._separableBlurMaterials[r].direction.value=gs,t.setRenderTarget(this._renderTargetsHorizontal[r]),G.name=`Bloom [ Blur Horizontal - ${r} ]`,G.render(t),this._separableBlurMaterials[r].colorTexture.value=this._renderTargetsHorizontal[r].texture,this._separableBlurMaterials[r].direction.value=xs,t.setRenderTarget(this._renderTargetsVertical[r]),G.name=`Bloom [ Blur Vertical - ${r} ]`,G.render(t),a=this._renderTargetsVertical[r];t.setRenderTarget(this._renderTargetsHorizontal[0]),G.material=this._compositeMaterial,G.name="Bloom [ Composite ]",G.render(t),Se.restoreRendererState(t,$e)}setup(e){let t=We(e.getSharedContext());this._highPassFilterMaterial=this._highPassFilterMaterial||new fe,this._highPassFilterMaterial.contextNode=t,this._highPassFilterMaterial.fragmentNode=this.highPassFn({input:this.inputNode,threshold:this.threshold,smoothWidth:this.smoothWidth}),this._highPassFilterMaterial.name="Bloom_highPass",this._highPassFilterMaterial.needsUpdate=!0;let s=[6,10,14,18,22];for(let n=0;n<this._nMips;n++)this._separableBlurMaterials.push(this._getSeparableBlurMaterial(t,s[n]));let a=Fe([1,.8,.6,.4,.2]),r=pt(this.bloomTintColors),l=X(()=>{let n=ye(a.element(0),this.radius).mul(q(r.element(0),1)).mul(this._textureNodeBlur0),u=ye(a.element(1),this.radius).mul(q(r.element(1),1)).mul(this._textureNodeBlur1),i=ye(a.element(2),this.radius).mul(q(r.element(2),1)).mul(this._textureNodeBlur2),c=ye(a.element(3),this.radius).mul(q(r.element(3),1)).mul(this._textureNodeBlur3),p=ye(a.element(4),this.radius).mul(q(r.element(4),1)).mul(this._textureNodeBlur4);return n.add(u).add(i).add(c).add(p).mul(this.strength)});return this._compositeMaterial=this._compositeMaterial||new fe,this._compositeMaterial.contextNode=t,this._compositeMaterial.fragmentNode=l(),this._compositeMaterial.name="Bloom_comp",this._compositeMaterial.needsUpdate=!0,this._textureOutput}dispose(){super.dispose();for(let e=0;e<this._renderTargetsHorizontal.length;e++)this._renderTargetsHorizontal[e].dispose();for(let e=0;e<this._renderTargetsVertical.length;e++)this._renderTargetsVertical[e].dispose();this._renderTargetBright.dispose(),this._highPassFilterMaterial!==null&&this._highPassFilterMaterial.dispose(),this._compositeMaterial!==null&&this._compositeMaterial.dispose();for(let e=0;e<this._separableBlurMaterials.length;e++)this._separableBlurMaterials[e].dispose()}_getSeparableBlurMaterial(e,t){let s=[],a=t/3;for(let g=0;g<t;g++)s.push(.39894*Math.exp(-.5*g*g/(a*a))/a);let r=s[0],l=[],n=[];for(let g=1;g<t;g+=2){let d=s[g],o=g+1<t?s[g+1]:0,h=d+o;l.push((g*d+(g+1)*o)/h),n.push(h)}let u=O(null),i=Fe(l),c=Fe(n),p=T(new re),f=T(new re(.5,.5)),x=Be(),v=g=>u.sample(g),_=X(()=>{let g=v(x).rgb.mul(r).toVar();return _e({start:be(0),end:be(l.length),type:"int",condition:"<"},({i:d})=>{let o=c.element(d),h=f.mul(p).mul(i.element(d)),w=v(x.add(h)).rgb,m=v(x.sub(h)).rgb;g.addAssign(Ft(w,m).mul(o))}),q(g,1)}),b=new fe;return b.contextNode=e,b.fragmentNode=_(),b.name="Bloom_separable",b.needsUpdate=!0,b.colorTexture=u,b.direction=f,b.invSize=p,b}},ye=X(({factor:e,radius:t})=>{let s=S(1.2).sub(e);return Me(e,s,t)},{factor:"float",radius:"float",return:"float"}),bs=(e,t,s,a)=>new ys(Ue(e),t,s,a),ws=class extends Je{static get type(){return"FXAANode"}constructor(e){super("vec4"),this.textureNode=e,this.updateBeforeType=Ke.FRAME,this._invSize=T(new re)}updateBefore(){let e=this.textureNode.value;this._invSize.value.set(1/e.image.width,1/e.image.height)}setup(){let e=this.textureNode.bias(-100),t=e.uvNode||Be(),s=S(6),a=S(8),r=pt([1,1.5,2,2,2,4]),l=S(.0312),n=S(.063),u=S(1),i=X(([d])=>e.sample(d)),c=X(([d])=>ne(i(d).rgb,te(.3,.59,.11))),p=X(([d,o,h,w])=>{let m=o.add(d.mul(se(h,w)));return c(m)}),f=d=>{let o=W(l,n.mul(d.highest));return d.contrast.lessThan(o)},x=(d,o)=>{let h=c(o),w=p(d,o,0,-1),m=p(d,o,1,0),y=p(d,o,0,1),z=p(d,o,-1,0),M=p(d,o,1,-1),C=p(d,o,-1,-1),B=p(d,o,1,1),E=p(d,o,-1,1),N=W(y,m,w,z,h),U=pe(y,m,w,z,h),Y=N.sub(U);return{m:h,n:w,e:m,s:y,w:z,ne:M,nw:C,se:B,sw:E,highest:N,lowest:U,contrast:Y}},v=d=>{let o=S(2).mul(d.s.add(d.e).add(d.n).add(d.w));o=o.add(d.se.add(d.sw).add(d.ne).add(d.nw)),o=o.mul(1/12),o=F(o.sub(d.m)),o=Ge(o.div(W(d.contrast,0)),0,1);let h=ct(0,1,o);return h.mul(h).mul(u)},_=(d,o)=>{let h=F(o.s.add(o.n).sub(o.m.mul(2))).mul(2).add(F(o.se.add(o.ne).sub(o.e.mul(2))).add(F(o.sw.add(o.nw).sub(o.w.mul(2))))),w=F(o.e.add(o.w).sub(o.m.mul(2))).mul(2).add(F(o.se.add(o.sw).sub(o.s.mul(2))).add(F(o.ne.add(o.nw).sub(o.n.mul(2))))),m=h.greaterThanEqual(w),y=Ve(m,o.s,o.e),z=Ve(m,o.n,o.w),M=F(y.sub(o.m)),C=F(z.sub(o.m)),B=Ve(m,d.y,d.x).toVar(),E=S().toVar(),N=S().toVar();return I(M.lessThan(C),()=>{B.assign(B.negate()),E.assign(z),N.assign(C)}).Else(()=>{E.assign(y),N.assign(M)}),{isHorizontal:m,pixelStep:B,oppositeLuminance:E,gradient:N}},b=(d,o,h,w)=>{let m=w.toVar(),y=se().toVar();I(h.isHorizontal,()=>{m.y.addAssign(h.pixelStep.mul(.5)),y.assign(se(d.x,0))}).Else(()=>{m.x.addAssign(h.pixelStep.mul(.5)),y.assign(se(0,d.y))});let z=o.m.add(h.oppositeLuminance).mul(.5),M=h.gradient.mul(.25),C=m.add(y.mul(r.element(0))).toVar(),B=c(C).sub(z).toVar(),E=F(B).greaterThanEqual(M).toVar();_e({start:1,end:s},({i:ee})=>{I(E,()=>{st()}),C.addAssign(y.mul(r.element(ee))),B.assign(c(C).sub(z)),E.assign(F(B).greaterThanEqual(M))}),I(E.not(),()=>{C.addAssign(y.mul(a))});let N=m.sub(y.mul(r.element(0))).toVar(),U=c(N).sub(z).toVar(),Y=F(U).greaterThanEqual(M).toVar();_e({start:1,end:s},({i:ee})=>{I(Y,()=>{st()}),N.subAssign(y.mul(r.element(ee))),U.assign(c(N).sub(z)),Y.assign(F(U).greaterThanEqual(M))}),I(Y.not(),()=>{N.subAssign(y.mul(a))});let k=S().toVar(),Z=S().toVar();I(h.isHorizontal,()=>{k.assign(C.x.sub(w.x)),Z.assign(w.x.sub(N.x))}).Else(()=>{k.assign(C.y.sub(w.y)),Z.assign(w.y.sub(N.y))});let P=S().toVar(),le=Vt().toVar();I(k.lessThanEqual(Z),()=>{P.assign(k),le.assign(B.greaterThanEqual(0))}).Else(()=>{P.assign(Z),le.assign(U.greaterThanEqual(0))});let D=S().toVar();return I(le.equal(o.m.sub(z).greaterThanEqual(0)),()=>{D.assign(0)}).Else(()=>{D.assign(S(.5).sub(P.div(k.add(Z))))}),D},g=X(([d,o])=>{let h=x(o,d),w=se(d).toVar();return I(f(h).not(),()=>{let m=v(h),y=_(o,h),z=b(o,h,y,d),M=W(m,z);I(y.isHorizontal,()=>{w.y.addAssign(y.pixelStep.mul(M))}).Else(()=>{w.x.addAssign(y.pixelStep.mul(M))})}),i(w)});return X(()=>g(t,this._invSize))()}},_s=e=>new ws(Ot(e)),Ie=new Ye,zs=new re,Ts=[60,300,180,240,120,0],Ms=[0,.5,.25,.75],He,Ss=class extends Je{static get type(){return"GTAONode"}constructor(e,t,s){super("float"),this.depthNode=e,this.normalNode=t,this.resolutionScale=1,this.updateBeforeType=Ke.FRAME,this._aoRenderTarget=new we(1,1,{depthBuffer:!1,format:is}),this._aoRenderTarget.texture.name="GTAONode.AO",this.radius=T(.25),this.thickness=T(1),this.distanceExponent=T(1),this.distanceFallOff=T(1),this.scale=T(1),this.samples=T(16),this.useTemporalFiltering=!1,this._resolution=T(new re),this._noiseTexture=Bs(),this._noiseNode=O(this._noiseTexture),this._cameraProjectionMatrix=T(s.projectionMatrix),this._cameraProjectionMatrixInverse=T(s.projectionMatrixInverse),this._cameraNear=rt("near","float",s),this._cameraFar=rt("far","float",s),this._camera=s,this._temporalDirection=T(0),this._temporalOffset=T(0),this._resolutionScale=T(0),this._ao=null,this._currentSamples=-1,this._sharedContext=null,this._material=new fe,this._material.name="GTAO",this._textureNode=ht(this,this._aoRenderTarget.texture)}getTextureNode(){return this._textureNode}setSize(e,t){e=Math.round(this.resolutionScale*e),t=Math.round(this.resolutionScale*t),this._resolutionScale.value=this.resolutionScale,this._resolution.value.set(e,t),this._aoRenderTarget.setSize(e,t)}updateBefore(e){let{renderer:t}=e;if(He=Se.resetRendererState(t,He),this.useTemporalFiltering===!0){let a=e.frameId;this._temporalDirection.value=Ts[a%6]/360,this._temporalOffset.value=Ms[a%4]}else this._temporalDirection.value=0,this._temporalOffset.value=1;this.samples.value!==this._currentSamples&&(this._currentSamples=this.samples.value,this._material.contextNode=We(this._sharedContext),this._material.fragmentNode=this._ao(),this._material.needsUpdate=!0);let s=t.getDrawingBufferSize(zs);this.setSize(s.width,s.height),Ie.material=this._material,Ie.name="AO",t.setClearColor(16777215,1),t.setRenderTarget(this._aoRenderTarget),Ie.render(t),Se.restoreRendererState(t,He)}setup(e){let t=Be(),s=u=>at(this.depthNode.sample(u).r,this._cameraNear,this._cameraFar),a=u=>{let i=this.depthNode.gather().sample(u),c=e.renderer.reversedDepthBuffer===!0?W(W(i.x,i.y),W(i.z,i.w)):pe(pe(i.x,i.y),pe(i.z,i.w));return at(c,this._cameraNear,this._cameraFar)},r=u=>this._noiseNode.sample(u),l=u=>this.normalNode!==null?this.normalNode.sample(u).rgb.normalize():qt(u,this.depthNode.value,this._cameraProjectionMatrixInverse),n=X(([u,i,c])=>{let p=u.mul(c).floor().toConst();return u.x.greaterThan(0).and(u.x.lessThan(1)).and(u.y.greaterThan(0)).and(u.y.lessThan(1)).and(p.x.notEqual(i.x).or(p.y.notEqual(i.y)))},{uv:"vec2",centerTexel:"vec2",size:"vec2",return:"bool"});return this._ao=X(()=>{let u=this._resolutionScale.lessThan(1).select(a(t),s(t)).toConst();Et(u).discard();let i=se(it(this.depthNode,0)).toConst(),c=t.mul(i).floor().toConst(),p=Oe(t,u,this._cameraProjectionMatrixInverse).toConst(),f=l(t).toConst(),x=this.radius,v=x.reciprocal().toConst(),_=this._camera.isPerspectiveCamera===!0?lt(p.xyz.negate()).toConst():te(0,0,1).toConst(),b=this._cameraProjectionMatrix.mul(q(p,1)).toConst(),g=it(this._noiseNode,0),d=se(t.x,t.y.oneMinus());d=d.mul(this._resolution.div(g));let o=r(d).xyz.mul(2).sub(1),h=te(o.xy,0).normalize(),w=te(h.y.mul(-1),h.x,0),m=Rt(h,w,te(0,0,1)),y=this.samples.value,z=y<30?3:5,M=Math.ceil(y/z),C=1/M,B=S(0).toVar(),E=this._temporalDirection.mul(.02),N=$t(mt.add(this._temporalOffset)).add(It(t.add(E).mul(2).sub(1)));return _e({start:be(0),end:be(z),type:"int",condition:"<"},({i:U})=>{let Y=S(U).div(z).mul(Ht).add(this._temporalDirection).toConst(),k=m.mul(te(qe(Y),Dt(Y),0)).toConst(),Z=this._cameraProjectionMatrix.mul(q(k,0)).mul(x).toConst(),P=lt(Ee(k,_)).toConst(),le=Ee(P,_).toConst(),D=f.sub(P.mul(ne(f,P))).toConst(),ee=D.length().toConst(),J=D.div(W(ee,S(1e-4))).toConst(),V=ne(J,le).toConst(),K=Ge(ne(J,_),0,1).toConst(),oe=V.greaterThanEqual(0).select(S(1),S(-1)).mul(Re(K)).toConst(),de=Ee(J,P).toConst(),ie=ne(_,de).toConst(),R=se(ie,ie.negate()).toVar();_e({end:be(M),type:"int",name:"j",condition:"<"},({j:A})=>{let Q=S(A).add(1).add(N).mul(C).toConst(),$=Q.mul(Q),j=Z.mul($).toConst(),L=ot(b.add(j)).toConst(),ue=s(L).toConst(),ce=Oe(L,ue,this._cameraProjectionMatrixInverse).toConst().sub(p).toConst(),Qe=ce.length().toConst(),yt=ne(_,ce).div(W(Qe,S(1e-4))),Ze=pe(Qe.mul(v),1),bt=Ze.mul(Ze);I(n(L,c,i).and(F(ce.z).lessThan(this.thickness)),()=>{R.x.assign(Me(W(R.x,yt),R.x,bt))});let ke=ot(b.sub(j)).toConst(),wt=s(ke).toConst(),Ae=Oe(ke,wt,this._cameraProjectionMatrixInverse).toConst().sub(p).toConst(),et=Ae.length().toConst(),_t=ne(_,Ae).div(W(et,S(1e-4))),tt=pe(et.mul(v),1),zt=tt.mul(tt);I(n(ke,c,i).and(F(Ae.z).lessThan(this.thickness)),()=>{R.y.assign(Me(W(R.y,_t),R.y,zt))})});let ge=Re(R.y).toConst(),xe=Re(R.x).negate().toConst(),Ce=qe(ge.mul(2).sub(oe)).negate().add(K).add(ge.mul(2).mul(V)),ze=qe(xe.mul(2).sub(oe)).negate().add(K).add(xe.mul(2).mul(V)),Ne=Ce.add(ze).mul(.25);B.addAssign(ee.mul(Ne))}),B.assign(Ge(B.div(z),0,1)),B.assign(Lt(B,this.scale)),B}),this._sharedContext=e.getSharedContext(),this._currentSamples=this.samples.value,this._material.contextNode=We(e.getSharedContext()),this._material.fragmentNode=this._ao(),this._material.needsUpdate=!0,this._textureNode}dispose(){super.dispose(),this._aoRenderTarget.dispose(),this._noiseTexture.dispose(),this._material.dispose()}};function Bs(e=5){let t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),s=Cs(t),a=s.length,r=new Uint8Array(a*4);for(let n=0;n<a;++n){let u=s[n],i=2*Math.PI*u/a,c=new H(Math.cos(i),Math.sin(i),0).normalize();r[n*4]=(c.x*.5+.5)*255,r[n*4+1]=(c.y*.5+.5)*255,r[n*4+2]=127,r[n*4+3]=255}let l=new ls(r,t,t);return l.wrapS=nt,l.wrapT=nt,l.needsUpdate=!0,l}function Cs(e){let t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),s=t*t,a=Array(s).fill(0),r=Math.floor(t/2),l=t-1;for(let n=1;n<=s;){if(r===-1&&l===t?(l=t-2,r=0):(l===t&&(l=0),r<0&&(r=t-1)),a[r*t+l]!==0){l-=2,r++;continue}else a[r*t+l]=n++;l++,r--}return a}var Ns=(e,t,s)=>new Ss(Ue(e),Ue(t),s);function ks(e,t,s){let a=s?.fields.map((u,i)=>`field${i}`)??[],r=a.map(u=>`, ${u}: vec4f`).join(""),l=[e,t];s&&l.push(s.shader);let n=ae(`
fn resolveScene(
  st: vec2f, frame: texture_2d<f32>, filtered: sampler, depth: f32,
  mirror: texture_2d<f32>, history: texture_2d<f32>, occ: f32,
  inverseVP: mat4x4f, lastVP: mat4x4f, eye: vec3f, settings: vec4f, eclipse: vec4f, source: vec3f, flame: vec3f${r}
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
  ${s?`let light = surfaceLight(p, dist, luma, ${a.join(", ")});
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
`,l);return s?(...u)=>n(...u,...s.fields):n}var As=ae(`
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
`),js=ae(`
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
`),Ps=ks(As,js),dt=[[1,-3],[-1,3],[3,1],[-3,-1],[-2,-3],[2,3],[3,-2],[-3,2]],De=e=>new we(1,1,{type:Te,...e});function Fs(e,t,s){t.coordinateSystem=e.coordinateSystem,t.near=e.near,t.far=e.far,t.projectionMatrix.copy(e.projectionMatrix),t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.position.y=2*s-e.position.y;let a=t.quaternion;a.set(-a.x,a.y,-a.z,a.w),t.projectionMatrix.elements[9]*=-1,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld()}function Vs(){let e=new H,t=new os,s=!1,a=0,r=0;return{clear(){s=!1},advance(l,n,u){let i=n-a,c=s&&u>0&&u<.1&&i>=0&&i<.12&&e.distanceToSquared(l.position)<1&&t.angleTo(l.quaternion)<.2;return s=!0,e.copy(l.position),t.copy(l.quaternion),a=n,c?dt[r++%dt.length]:(r=0,null)}}}function Qs(e,t,s,a,r,l){let n=Mt(t,s,r.illumination),u=a.finish??Ps,i=new re,c=new ns,p=()=>De({depthTexture:new ds(1,1,us)}),f=p(),x=p(),v=[De({depthBuffer:!1}),De({depthBuffer:!1})],_=O(f.depthTexture),b=O(f.texture),g=O(x.texture),d=Vs(),o=O(v[0].texture),h=O(v[1].texture),w=T(new me),m=T(new me),y=new me,z=new me,M=T(new gt),C=T(s.position),{well:B,focus:E,light:N}=r.illumination,U=T(E),Y=T(N),k=Ns(_,null,s);k.resolutionScale=.5,k.samples.value=12,k.radius.value=.46,k.scale.value=1.34;let Z=k.getTextureNode(),P=new fe;P.depthTest=P.depthWrite=!1;let le=new Ye(P),D=new Wt(e);D.outputColorTransform=!1;let ee=r.refract(h).rgb,J=0,V,K,oe,de,ie,R;function ge(){R?.textureNode.dispose(),ie?.dispose()}function xe(A){let Q=!V;V=A,d.clear(),K=l.aa&&V.fxaa,oe=l.reflections&&V.shadow>=1024,oe||x.setSize(1,1),K||v[0].setSize(1,1);let $=!!(l.ao&&V.shadow>=1024);de!==$&&(de=$,de||k.setSize(2,2),P.fragmentNode=u(Be(),b,Xe(b),_.r,g,o,de?Z.r:1,m,w,C,M,B,U,Y),P.needsUpdate=!0);let j=!!(V.bloom&&l.bloom),L=!!(!l.aa&&V.fxaa);if(!Q&&j===!!ie&&L===!!R)return;ge(),ie=j?bs(h,.37,.34,1.19):null;let ue=ie?ee.add(ie.rgb):ee,ce=Ut(q(ue,1),cs,hs);R=L?_s(ce):null,D.outputNode=R??ce,D.needsUpdate=!0}function Ce(){Fs(s,c,t.userData.groundOffset),x.setSize(Math.ceil(i.x*.45),Math.ceil(i.y*.45)),e.setRenderTarget(x);let A=e.getClearAlpha();e.setClearAlpha(0);try{a.drawReflectedCast(c)}finally{e.setClearAlpha(A)}}function ze(A,Q){e.getDrawingBufferSize(i),(f.width!==i.x||f.height!==i.y)&&d.clear(),f.setSize(i.x,i.y),K?v[0].setSize(i.x,i.y):J=0,v[1].setSize(i.x,i.y);let $=K&&d.advance(s,A.clock,Q);s.coordinateSystem!==e.coordinateSystem&&(s.coordinateSystem=e.coordinateSystem,s.updateProjectionMatrix());let j=s.projectionMatrix.elements,L=j[8],ue=j[9];$&&(j[8]+=$[0]/(4*i.x),j[9]+=$[1]/(4*i.y),s.projectionMatrixInverse.copy(s.projectionMatrix).invert());try{e.setRenderTarget(f),e.render(t,s),oe&&Ce(),m.value.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),$&&(y.elements[8]+=j[8]-L,y.elements[9]+=j[9]-ue,w.value.multiplyMatrices(y,z)),M.value.set($?.82:0,oe?1:0,l.fog&&V.bloom?1:0,A.visualTime),o.value=v[J].texture,J=1-J,h.value=v[J].texture,e.setRenderTarget(v[J]),le.render(e)}finally{e.setRenderTarget(null),$&&(j[8]=L,j[9]=ue,s.projectionMatrixInverse.copy(s.projectionMatrix).invert())}K&&(y.copy(s.projectionMatrix),z.copy(s.matrixWorldInverse))}function Ne(A,Q,$,j){if(n.update(A,l.lighting,r,$),j&&K){d.clear();for(let L=0;L<4;L++)ze(A,1/60)}else ze(A,Q);D.render()}return{configure:xe,render:Ne,reset:d.clear,set(A,Q){l[A]=Q,V&&xe(V)},dispose(){n.dispose(),ge();for(let A of[D,k,P,f,x,...v])A.dispose()}}}var Os={aa:"Temporal AA",lighting:"Skill lighting",contacts:"Contact shadows",ao:"Ambient occlusion",reflections:"Reflections",fog:"Light shafts",bloom:"Bloom",particles:"Impact FX"};function Zs(e){let t=new Set(e.get("off")?.split(","));return Object.fromEntries(Object.keys(Os).map(s=>[s,!t.has(s)]))}function qs(e,t){if(!e||e.visible||e.count)return t();ft([e],t)}async function er(e,t,s,a,r,l,n){let u=await Promise.allSettled([Zt(t,s,a,{standaloneBoss:!0}),Kt(),s,n]),[i,c,p]=u.map(m=>m.value);function f(){p?.dispose();for(let m of Object.values(i?.textures??{}))m.albedo.dispose(),m.normal.dispose()}let x=u.find(m=>m.status==="rejected");if(x)throw i?.shell?.dispose(),f(),x.reason;let v=St(a),_=r.kit.afterImages||r.reserve?.afterImages,b=T(0),g,d,o,h=es(e,{...i,bossFinish:a,bossDeform:c(r,l),propModel:Nt(t.model,b),nodeMaterial(m,y,{maps:z,mannequin:M,atlas:C,skinMap:B}){return m==="boss"?(g=y.image.data,v.material(y,z)):(m==="echo"&&_&&(y.needsUpdate=!0),M?Bt(m,y,C,B):Ct(y,b,r))}}),w=_&&e.getObjectByName("echo-batch-hero");return{prepare(m){return qs(w,m)},update(m,y,z=1){if(h.update(m,y,z),!d){let M=e.getObjectByName("fighter-body");d=kt(M,r.primary),o=ms(e,M,e.getObjectByName("boss-batch-boss"),g,i.meta.boss.bind,r)}b.value=r.visualTime,v.update(r.visualTime,z),d.update(r.hero)},sampleContacts(m){o(m)},dispose(){d?.dispose(),h.dispose(),f()}}}var Es=ae(`
fn cinderField(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
  return textureSampleLevel(n, s, p / 256., 0.).r;
}`),vt=ae(`
fn cinderCloud(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
  let turn = mat2x2f(1.72,1.25,-1.25,1.72);
  let a = turn*p;
  let b = turn*a;
  return .53*cinderField(n,s,p)+.26*cinderField(n,s,a)+.14*cinderField(n,s,b)+.07*cinderField(n,s,turn*b);
}`,[Es]),Rs=ae(`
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
`,[vt]),$s=ae(`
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
`,[vt]),Is=ae(`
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
`),Hs=ae(`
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
`);function Le(e,t,s){let{side:a,transparent:r,depthWrite:l,forceSinglePass:n}=e.material;e.material.dispose(),e.material=Object.assign(new fe,{name:e.name,side:a,transparent:r,depthWrite:l,forceSinglePass:n,fog:!1,vertexNode:t,fragmentNode:s})}function Ds(e,t){let s=O(t.value),a=h=>Gt.mul(q(h,1)),r=h=>Xt.mul(h),l=ve("origin","vec4"),n=ve("shape","vec4"),u=ve("state","vec4"),i=Yt,c=i.xy.mul(n.xy),p=l.xz.add(se(n.w,n.z.negate()).mul(c.x)).add(n.zw.mul(c.y));Le(e.getObjectByName("Ors • Cooling fractures"),r(a(te(p.x,.003,p.y))),Rs(s,Xe(s),he(q(c,n.xy)),u,he(te(p,l.w))));let f=i.y.mul(.5).add(.5),x=a(l.xyz.add(n.zyw.mul(f))),v=q(i.x,f,l.w,x.z.negate().smoothstep(1.2,4.7));Le(e.getObjectByName("Ors • Flame and ash"),r(x.add(q(i.x.mul(n.x),0,0,0))),$s(s,Xe(s),he(v),u));let _=ve("fragmentCenter","vec4"),b=ve("tumble","vec4"),g=Is(i,_,b),d=a(g),o=te(i.x,b.w.lessThan(0).select(i.y,i.y.greaterThanEqual(0).select(1,0)),i.z);Le(e.getObjectByName("Ors • Basalt shards"),r(d),Hs(he(g),he(o),b.wx,he(d.z.negate().smoothstep(.9,2.6)),Jt,mt))}function tr(e,t,s){let a=s.primary==="hammer"||s.alternate==="hammer"?At(e,t):null;if(a&&!s.alternate)return a;let r=a?.illumination??{focus:new H,light:new H,well:T(new gt(0,0,0,0))},{focus:l,light:n}=r,u;return{illumination:r,prepare:a?.prepare,fields:a?.fields,refract:a?.refract??((i,c)=>c?i.sample(c):i),update(i,c,p,f,x,v){let _=c.weapon==="hammer";if(!(a&&(a.update(i,c,p,f&&_,x,v),_))){if(u??=e.getObjectByName("Impact"),n.setScalar(0),f&&u?.intensity>.001){l.copy(u.position);let{r:b,g,b:d}=u.color;n.set(b,g,d).multiplyScalar(.52*u.intensity).clampLength(0,3.5)}t.setLight(l,n)}},reset(){a?.reset(),n.setScalar(0),t.setLight(l,n)},dispose(){a?.dispose()}}}function sr(e,t,s,a,r,{impact:l,noise:n,impulse:u}){let i=Ls(e,t,s,a,r,l,{bossFX:c=>Qt(t,c,n,u)});return Ds(e,n),i}function Ls(e,t,s,a,r,l,n){let u=t.primary==="hammer"&&!t.alternate?null:jt,i=ts(e,s,{weaponFX:a??(c=>rs(c,!1,null,r?null:l.fields)),...n});return je(e,Pe,u),{...i,prepare(c,p=!0){l.fields&&(i.resolveWeapon("hammer").prepare(as),je(e,Pe,u)),(i.prepare??(f=>f()))(()=>{let f=e.getObjectByName("Combat skills");if(!f)return c();let x=f.visible;f.visible=!0;try{let v=[...f.children,e.getObjectByName("Duskward • Combat light"),p&&e.getObjectByName("Hammer particle trails")].filter(Boolean);ft(v,c)}finally{f.visible=x}})},update(c,p,f,x,v,_){i.update(c,p,f,x,v,_),je(e,Pe,u)},reset(){i.reset(),l.reset()}}}function rr({renderer:e,device:t,pipeline:s,impact:a,reduced:r,flags:l},n){let u=!r&&l.particles,i=u?a.prepare?.(e):null;return i?.catch(()=>{}),{render(c,p){if(!n)return s.render(c,p,!r,!1);n(()=>s.render(c,p,!r,!1),u),n=null,l.aa&&s.render(c,0,!r,!1)},async prepare(){await i,await t.queue.onSubmittedWorkDone(),s.reset()}}}export{er as E,Ls as G,qs as I,tr as J,sr as K,Zs as S,Qs as _,rr as e,ks as h,ps as z};
