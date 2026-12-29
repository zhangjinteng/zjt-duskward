import{Ic as y}from"../vendor/three-webgl-CoCH-0n9.js";var t=16,b=7,d=b*t,x=1/120,z=.95,K=.73,Y={columns:t,rows:b,belt:z,length:K},w=Array.from({length:d},(s,p)=>{let n=p%t*Math.PI*2/t,m=Math.floor(p/t)/(b-1);return new y(Math.sin(n)*(.227+.15*m),z-m*K,.04+Math.cos(n)*(.19+.054*m))}),I=[];for(let s=t;s<d;s++){let p=s%t===t-1?s+1-t:s+1;for(let[n,m]of[[s-t,.93],[p,.68],[p-t,.24],[s-t*2,.18]])n>=0&&I.push({i:s,j:n,rest:w[s].distanceTo(w[n]),stiffness:m})}var L=`
uniform vec3 tabardOffset[${d}];
uniform float tabardFloor;
vec3 drapeRow(int row, int column, float part) {
  int start = row * ${t};
  return mix(tabardOffset[start+column],tabardOffset[start+(column+1)%${t}],part);
}
`,B=`
if (section < -1.5) {
  float u = fract(atan(position.x*.84,position.z-.04)/6.2831853)*${t}.;
  float v = clamp((${z}-position.y)/${K},0.,1.)*${b-1}.;
  int row = min(int(v),${b-2});
  int column = int(u)%${t};
  transformed += mix(drapeRow(row,column,fract(u)),drapeRow(row+1,column,fract(u)),v-float(row));
  transformed.y = max(tabardFloor,transformed.y);
}
`;function _(){let s=new Float32Array(d*3),p={tabardOffset:{value:s},tabardFloor:{value:0}},n=w.map(()=>new y),m=w.map(()=>new y),S=w.map(()=>new y),r=new y,g=new y,O=new y,c=new Float32Array(12),A,v=0;function V(e,u,o){g.subVectors(u,e);let l=1/Math.max(1e-6,g.lengthSq());for(let f=t;f<d;f++){r.subVectors(n[f],e);let i=Math.max(0,Math.min(1,r.dot(g)*l));r.addScaledVector(g,-i);let h=r.lengthSq();h<o*o&&n[f].addScaledVector(r,o/Math.sqrt(h+1e-9)-1)}}function P(e,u){for(let o=t;o<d;o++){let l=n[o];r.subVectors(l,m[o]).multiplyScalar(.958).clampLength(0,.17),m[o].copy(l),l.add(r),l.y-=12*x*x}for(let o=0;o<4;o++){for(let{i:l,j:f,rest:i,stiffness:h}of I){r.subVectors(n[l],n[f]);let M=h*(1-i*u/Math.max(1e-6,r.length()));n[l].addScaledVector(r,f<t?-M:-.5*M),f>=t&&n[f].addScaledVector(r,.5*M)}o%2&&(V(e.hips,e.leftKnee,.15*u),V(e.hips,e.rightKnee,.15*u),V(e.leftKnee,e.leftFoot,.113*u),V(e.rightKnee,e.rightFoot,.113*u));for(let l=t;l<d;l++){let f=Math.floor(l/t)/(b-1),i=n[l];r.subVectors(S[l],i);let h=(.065+.42*f)*u;i.addScaledVector(r,Math.max(.002+.027*(1-f)**2,1-h/Math.max(1e-6,r.length()))),i.y=Math.max(.055,i.y)}}}function T(e,u,o){let l=e.displayYaw??e.yaw,f=Math.cos(l),i=Math.sin(l),h=A!==e||u>.15||O.distanceToSquared(e.hips)>4;A=e,O.copy(e.hips),p.tabardFloor.value=.025-e.y;for(let a=0;a<12;a++)c[a]=.8*o[12+a]+.1*(o[1032+a]+o[1080+a]);let M=Math.hypot(o[12],o[16],o[20]);for(let a=0;a<d;a++){let{x:$,y:F,z:q}=w[a],R=$*c[0]+F*c[1]+q*c[2]+c[3],H=$*c[4]+F*c[5]+q*c[6]+c[7],j=$*c[8]+F*c[9]+q*c[10]+c[11],k=S[a].set(e.x+f*R+i*j,e.y+H,e.z+f*j-i*R);(h||a<t)&&(m[a].copy(k),n[a].copy(k))}for(v=h?6*x:Math.min(.067,v+u);v>=x;)P(e,M),v-=x;for(let a=t;a<d;a++)r.subVectors(n[a],S[a]),s[3*a]=f*r.x-i*r.z,s[3*a+1]=r.y,s[3*a+2]=i*r.x+f*r.z}return{key:"forge.tabard",uniforms:p,vertexHeader:L,afterSkin:B,offsets:s,update:T}}export{Y as a,_ as b};
