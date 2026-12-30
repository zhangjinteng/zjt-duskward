import{e as sf}from"../impact-poses-BA0xJSqo.js";import"../match-GH9dJ7fa.js";import{ac as pi,O as Vo,ar as nf,P as ro,as as Nu,b as Ki,d as fi,w as Ec,at as of,au as cf,E as uf,Y as Hu,ak as df,av as Wc,aw as Uu,ax as Zu,ay as pf,f as Jo,az as Xu,R as Oc,S as ff,a7 as hf,aA as mf,aB as vf,aC as xf,an as gf,I as yf,aD as wf,aE as kf,ao as bf,ap as zf,aF as Mf,ai as $c}from"../menu-Cckx1UK-.js";import{b as Pf,h as qc}from"../citadel-Bl5U3-ZJ.js";import{e as xe,o as Oa,t as Ku}from"../forge-glsl-CoHzs9Xy.js";import{s as vt}from"../random-DsFF2c0-.js";import{f as _l,s as Sf,C as _f,F as Cf,b as Lf,c as Vu,y as Af,d as Tf,r as Gc,H as Ln}from"../arena-CyxmFD43.js";import{V as Rf,H as Ff,Y as If,E as Df,K as jf,r as Bf,m as Ef,d as Wf}from"../wardrobe-CUcGKzji.js";import{a2 as Jt,Y as Of,Z as $f,x as bi,b1 as io,af as mt,c as ie,s as ce,y as ee,aL as $e,ai as ze,aK as da,e as oe,d as le,j as Ce,ag as Qo,g as ae,l as De,b2 as wt,r as zi,aP as Fr,b3 as ml,aq as Os,ar as Ju,an as Xt,b4 as et,h as ht,K as qf,q as Gf,u as Yf,b5 as Yc,k as Qu,b6 as Nf,E as ed,W as Hf,Q as Uf,R as Zf,P as Xf,J as Kf,b7 as Vf,S as Jf,aC as Qf,aU as eh,ap as lo,aZ as th,aX as td,ah as fr,b8 as ah,aY as rh,aR as ih,b9 as lh,ba as sh,al as nh,aa as oh}from"../skills-Dk1AKsFR.js";import{nd as Ae,Vc as Nc,id as ch,Ic as me,Qc as St,Mc as Wt,Oc as ad,za as uh,_d as Le,Zd as dh,Ed as ec,Sd as Mi,m as ga,j as qe,Od as ph,Ud as fh,Be as _t,dd as ye,sd as lt,nc as gt,fd as Ot,Tc as Nt,Gc as Sa,l as $s,ue as hh,ae as Hc,Wd as An,Jd as tc,Vd as mh,Fc as J,md as rd,Id as id,Hc as vh,qd as ld,Ha as xh,ya as sd,gd as nd,hd as so,qe as gh,Zc as $i,Jb as yh,td as dn,Rd as wh,Sc as kh,Bd as bh,$c as ac,Hd as rc,i as od,we as no,re as cd,_c as zh,Ka as Mh,ud,se as Ph,Jc as Sh,ed as _h,Ne as Ch,_ as Lh,Xc as dd}from"../vendor/three-webgl-CoCH-0n9.js";import{l as Ah,m as oo,g as Uc,assetRoot as Zc}from"../core/assets-BoU8BUMa.js";const Th=`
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
  }`,Rh=`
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
  }`,Fh=`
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
`,Ih=`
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
`,Dh=`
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
  }`,jh=`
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
  }`,Bh=`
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
  }`,Eh=`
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
  }`,Wh=`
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
`,Oh=`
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
`;function ic(t){let e=Jt.weapons.get(t);if(!e)throw new RangeError("Unknown traversal weapon "+t);let{stock:r,moves:a,motion:i,traversal:l={}}=e,{clip:s,hold:n}=i.fall,o=Of(t).landing,c=l.dash??a.get("dash")?.data?.clip??r.dodge,u=l.counter??a.get("counter")?.data?.clip??r.attack;return{jump:s,hold:n,launch:l.launch??s,dive:l.dive??s,plunge:l.plunge??s,land:l.land??(o?bi(o):e.idle),landTime:l.land?l.landTime??0:$f(t),dash:c,airDash:l.airDash??c,roll:l.roll??a.get("roll")?.data?.clip??r.dodge,guard:l.guard??a.get("guard")?.data?.clip??r.guard,counter:u,airCounter:l.airCounter??u,airAttack:l.airAttack??r.attack,airLeadIn:l.airLeadIn??0}}var Ue=8,or=12.45,lc=Array.from({length:Ue},(t,e)=>{let r=(e+.5)*io/Ue;return{x:14.1*ce(r),z:14.1*ie(r),yaw:r+mt}}),dt=t=>lc[t],$h=()=>lc.map(()=>({move:null,broken:!1,age:0})),qh=t=>!!(t.air??t.aerial??t.airborne);function pr(t,e,r=e?.weapon){return t.id===e?.id&&t.weapon===r&&t.air===qh(e)}function Vi(t,e,r,a){let i=ee(e,r),l=-1,s=-2;for(let n=0;n<t.length;n++){if(t[n].broken||!a(t[n],n))continue;let o=ie(ee(e,lc[n])-i);o>s&&(l=n,s=o)}return l}function pd(t,e,r,a){if(t.spar){e.pane=-1;return}let i=t.panes.findIndex(s=>s.move&&pr(s.move,e)),l=t.targetPhase===2&&t.stage!=="record";i<0&&!l&&(i=Vi(t.panes,r,a,s=>!s.move),t.reserveUltimate&&t.targetPhase<2&&e.id!=="ult"&&!Ji(t)&&!t.panes.some((s,n)=>n!==i&&!s.move&&!s.broken)&&(i=-1)),e.pane=i,!(i<0||t.panes[i].broken||l)&&(t.panes[i].move=e,t.panes[i].age=0)}function At(t,e){if(e?.id==="ult")return!1;if(!e?.frames)return!0;let r=t.panes[e.pane];return!!r?.move&&!r.broken}function Ji(t){let e;for(let{move:r,broken:a}of t.panes)!a&&r?.id==="ult"&&(!e||r.serial>e.serial)&&(e=r);return e}function qs(t,e){let r=t?.decoy;!r||r.aborted||(r.aborted=!0,r.abortReason=e,r.stage="abort",r.tell="fracture",r.abortTicks=10)}function pn(t,e){let r=t.panes[e];if(!r||r.broken)return-1;r.broken=!0,t.broken++,t.chain?.pane===e&&(t.chain=null),t.routePane===e&&(t.routePane=-1);let a=t.combo?.active;return a&&(a.lostPane=e,a.plannedPane===e&&(a.plannedPane=-1),(a.entryPane===e||a.exitPane===e)&&(a.entryPane=a.exitPane=-1)),t.arena?.decoy?.pane===e&&qs(t.arena,"lostPane"),t.adapt?.active?.pane===e&&(t.adapt.active.lostPane=!0),e}function fd(t,e,r){let a=ee(e,t),i=ce(a),l=ie(a),s={pane:r,x:t.x+4.2*i+2.55*l,z:t.z+4.2*l-2.55*i};return $e(s,13.6),s.yaw=ee(s,e),s}function Gh(t){for(let e=0;e<Ue;e++){let r=(t.nextPane+e)%Ue,a=t.panes[r];if(a.move&&!a.broken&&a.move.id!=="ult")return r}return-1}var Et=12.06,Yh=.66,Tn=.3;function Xc(t){let{x:e,z:r}=dt(t);return{pane:t,x:e,z:r,endX:e,endZ:r,yaw:0,width:Yh}}function Kc(t,e,r=-1,a=-1){let i=o=>o!==r&&o!==a&&!t.panes[o].broken,l,s,n=.42;for(let o=0;o<Ue;o++){let c=(o+(t.tactics?.exchange??0))%Ue;if(!i(c))continue;let u=dt(c),d=u.x-e.x,p=u.z-e.z;for(let f=3;f<=4;f++){let h=(c+f)%Ue;if(!i(h))continue;let m=dt(h),v=m.x-e.x,x=m.z-e.z,g=Math.abs(d*x-p*v)/(ze(d,p)*ze(v,x));g<=n+1e-9||(l=c,s=h,n=g)}}return l===void 0?[]:hd([Xc(l),Xc(s)],e)}function hd(t,e){let r=Math.max(0,da(Et)-da(e.x)-da(e.z));for(let a of t){let i=e.x-a.x,l=e.z-a.z,s=ze(i,l),n=i/s,o=l/s,c=n*e.x+o*e.z,u=Math.sqrt(c*c+r)-c;a.endX=e.x+n*u,a.endZ=e.z+o*u,a.yaw=ee(a,e)}return t}function md(t,e){let r=t.endX-t.x,a=t.endZ-t.z,i=e.x-t.x,l=e.z-t.z,s=i*r+l*a,n=r*r+a*a;return n>0&&s>=-1e-9&&s<=n+1e-9&&da(i*a-l*r)<=da(t.width)*n+1e-9}var Vc=Array.from({length:32},(t,e)=>({x:ce(e*io/32),z:ie(e*io/32)}));function Jc(t,e,r,a,i,l){let s=t.x-a.x,n=t.z-a.z,o=e.x,c=e.z;if(da(s+o*r)+da(n+c*r)<da(i+l))return!1;let u=oe(-(s*o+n*c),0,r);return da(s+u*o)+da(n+u*c)+1e-9>=Math.min(s*s+n*n,da(i))}function Gs(t,e,r,a=[],i=2.8){let l=(t.radius??.635)+(e.radius??.635),s={x:0,z:0};for(let n=0;n<=4;n++){let o=i*n/4;for(let c=0;c<(n?Vc.length:1);c++){let u=Vc[c];if(s.x=t.x+u.x*o,s.z=t.z+u.z*o,!(da(s.x)+da(s.z)>da(Et-Tn))&&!(e.present!==!1&&!Jc(t,u,o,e,l,0))&&!a.some(d=>!Jc(t,u,o,d,d.radius,Tn))&&!r.some(d=>{let p=d.endX-d.x,f=d.endZ-d.z,h=(s.x-d.x)*f-(s.z-d.z)*p,m=(t.x-d.x)*f-(t.z-d.z)*p,v=ze(p,f);return Math.abs(h)<(d.width+Tn)*v||h*m<0&&Math.abs(m)>d.width*v}))return s}}return null}var Ut=32,Ys=51,oi=111,Ht=165,il=183,Qc={x:0,z:0},ql=4.85,Nh=4.45;function _r(t,e,r,a,i){t.emit("morrow",e,a.x,a.y??0,a.z,{cue:r,pan:i})}function sc(t){t.air=t.combo=t.trail=0,t.dashing=t.airSpent=!1,t.queue=t.airJump=t.action=t.projectile=null}function Hh(t,e,r){let a={x:r.x,z:r.z};$e(a,Et-4.6);let i=le(a,Qc)>.5?ee(a,Qc):ee(r,e),l={x:-ie(i),z:ce(i)},s=t.rules.tier==="nightmare",n=t.rules.tier==="easy",o=n?191:s?318:258,c=[-1,1].map(u=>({x:a.x+l.x*u*2.63,z:a.z+l.z*u*2.63,radius:1.66}));sc(r),r.locked=!1,r.target=null,e.mind.aerial={frame:0,launch:Ut,draw:Ys,lock:oi,strike:Ht,burnAt:il,land:o,nightmare:s,gravity:n,escapedAt:0,end:n?Math.round(4.7/t.tick):o+126,from:{x:r.x,y:r.y,z:r.z},knight:{x:e.x,z:e.z},origin:a,yaw:i,right:l,pads:c,burned:-1,landed:-1,missed:!1,mark:{x:r.x,z:r.z,radius:1.42},vx:0,vz:0,contact:0,reversed:!1,hit:!1,dive:n?o:o+19,surface:o+(n?23:46),weapon:r.weapon,traversal:ic(r.weapon)}}function Uh(t,e){return t.frame>=t.land+23?!0:t.gravity?e==="jump"&&oc(t):t.frame<t.launch||t.frame>=t.land?!1:e==="attack"?t.frame>=t.draw&&t.frame<t.strike&&!t.contact:e==="dash"||e==="roll"}function Zh(t,e,r){let a=t.frame+1;t.gravity||r!==e||e.action?.id!=="attack"||t.contact||a<t.lock||a>t.strike||le(e,t.mark)>t.mark.radius||(t.contact=a)}function nc(t){return Ce((t-il-10)/27)*(1-Ce((t-il-37)/76))}function vd(t,e){let r=Qo((t-Ut)/67),a=oe((t-120)/(e-120));return ql*r*(1-a*a)}function xd(t,e,r){ae(t,e.jump,Math.min(r,e.hold??1/0),e.hold==null)}function oc(t){return!!t?.gravity&&!t.escapedAt&&t.frame>=t.lock&&t.frame<t.strike}function Xh(t,e,r,a,i,l){oc(i)&&(r?.skills?r.skills.some(c=>c.action==="jump"&&!c.up):r?.jump)&&(i.escapedAt=l,_r(t,a,"airReverse",e));let s=Ce((l-Ut)/60),n=i.escapedAt?Ce((l-i.escapedAt)/21):0,o=oe((l-i.strike)/(i.land-i.strike));e.x=De(i.from.x,i.origin.x,s)-i.right.x*3.12*n,e.z=De(i.from.z,i.origin.z,s)-i.right.z*3.12*n,e.y=ql*Qo((l-Ut)/61)*(1-o**3)+3.6*n*(1-n),wt(e,a,.19),xd(e,i.traversal,(l-(i.escapedAt||Ut))*t.tick),l===i.land&&(sc(e),ae(e,i.traversal.land,i.traversal.landTime))}function Kh(t,e,r,a){let i=a.mind.aerial,l=i.frame+1,s=e.x,n=e.z;l>=Ut&&l<i.land&&(e.air=e.clock+.65);let o=t.events.length,c=l<=Ut||l>i.land&&l<=i.land+23&&!i.missed;if(_l.step(t,e,c||i.gravity&&l<=i.land?null:r),l>i.land+23)return;e.weapon!==i.weapon&&(i.weapon=e.weapon,i.traversal=ic(e.weapon));let u=i.traversal;if(l<=Ut){e.x=i.from.x,e.z=i.from.z,e.y=i.from.y*(1-Ce(l/Ut)),wt(e,a,.18),l>Ut-15&&u.launch!==u.jump&&ae(e,u.launch,(l-Ut+15)*t.tick);return}if(l>i.land){i.missed||ae(e,u.land,u.landTime+(l-i.land)*t.tick);return}if(i.gravity)return Xh(t,e,r,a,i,l);let d=r?.x||0,p=r?.z||0,f=Nh/Math.max(1,ze(d,p)),h=e.action,m=h?.id==="dash"||h?.id==="roll",v=Ce((l-Ut)/60)-Ce((l-Ut-1)/60);i.vx=De(i.vx,d*f,.24),i.vz=De(i.vz,p*f,.24),m||(e.x=s+i.vx*t.tick,e.z=n+i.vz*t.tick),e.x+=(i.origin.x-i.from.x)*v,e.z+=(i.origin.z-i.from.z)*v;let x={x:e.x-i.origin.x,z:e.z-i.origin.z};$e(x,4.35+le(i.from,i.origin)*(1-Ce((l-Ut)/60))),e.x=i.origin.x+x.x,e.z=i.origin.z+x.z,$e(e,Et);let g=vd(l,i.land)+(i.nightmare?2.85*nc(l):0);for(let w=o;w<t.events.length;w++){let y=t.events[w];y.unit===e.id&&(y.y+=g-e.y)}e.y=g,!m&&h?.id!=="hurt"&&wt(e,a,.24),h?h.id==="attack"&&e.clip===t.content.weapons.get(e.weapon).stock.attack&&ae(e,u.airAttack,e.clock-h.start):xd(e,u,(l-Ut)*t.tick),l===i.land&&(sc(e),ae(e,u.land,u.landTime))}function Vh(t,e,r,a){let i=le(r,a.mark)<=a.mark.radius;if(a.impactY=r.y+1,a.reversed=!!a.contact&&i,a.reversed){if(a.dive=a.land-43,!a.nightmare)for(let s of a.pads)s.radius=2.1;t.flashes.set(e,.65),_r(t,e,"airReverse",r);return}if(_r(t,e,"airCut",e),!i)return;let l=zi(t,r,{power:a.nightmare?114:86,source:e});a.hit=l==="hurt",l==="evaded"&&_r(t,e,"evade",r)}function Jh(t,e,r,a){a.landed=a.pads.findIndex((i,l)=>l!==a.burned&&le(i,r)<=i.radius),a.missed=a.landed<0,_r(t,e,a.missed?"airCrash":"airLand",r),a.missed?zi(t,r,{power:a.nightmare?134:75,unavoidable:!0,source:e}):t.emit("land",r,r.x,0,r.z)}function Qh(t,e,r){let{frame:a,mark:i,origin:l,right:s,yaw:n,dive:o,surface:c}=e,u=Ce((a-24)/75),d=Ce((a-oi-17)/(Ht-oi-17)),p=Ce((a-Ht)/(o-Ht)),f=e.reversed?1:-1,h=ce(n),m=ie(n),v=(y,b)=>{let k=l[y]+b*3.24+s[y]*2.55,M=i[y]+b*.62+s[y]*.76,P=e.gravity?l[y]+b*.84:l[y]+b*(e.reversed?3.86:2.1)+f*s[y]*(e.reversed?.38:3.25);return De(De(De(e.knight[y],k,u),M,d),P,p)};t.x=v("x",h),t.z=v("z",m);let x=Qo((a-Ut-10)/56),g=oe((a-Ht)/(o-Ht)),w=(e.gravity?ql:vd(Ht,e.land))+.12;if(t.y=De((ql+.75)*x,w,d)*(1-(e.gravity?g**3:g*g)),e.nightmare&&!e.reversed&&a>il&&a<c-5){let y=Ce((a-il)/52),b=e.pads[e.burned],k=2.4*ce(Math.PI*y);t.x=De(t.x,b.x,y)+h*k,t.z=De(t.z,b.z,y)+m*k,t.y+=3.9*nc(a)}a>o&&(t.y=-2.42*Ce((a-o)/14)),a>=c-5&&(t.x=l.x+h*4.38,t.z=l.z+m*4.38,t.y=-2.42*(1-Ce((a-c)/56))),a<Ut+17?ae(t,"attack_up_floor_to_air_02",a*r):a<Ys+18?ae(t,"jump_combat_loop_0",(a-Ut-17)*r,!0):a<oi?ae(t,"attack_air_to_floor_02_start",(a-Ys-18)*r):a<Ht-20?ae(t,"attack_air_to_floor_02_loop",(a-oi)*r,!0):a<=Ht+4||!e.reversed&&a<Ht+21?(ae(t,"dash_air_attack",.36+(a-Ht)*r),t.trail=a>=Ht-7&&a<=Ht+10?1:0):e.reversed&&a<Ht+25?ae(t,"hit_combat_f",(a-Ht-4)*r):a<o?ae(t,"attack_air_to_floor_02_loop",(a-Ht)*r,!0):a<c?ae(t,"attack_air_to_floor_02_end",(a-o)*r):ae(t,"parry_l",Math.min(.34,(a-c)*r))}function em(t,e,r){let a=e.mind,i=a.aerial,l=++i.frame;if(a.phase=1+l/i.end,l<=i.lock&&Object.assign(i.mark,{x:r.x,z:r.z}),l===Ys&&_r(t,e,"airDraw",e),l===oi&&_r(t,e,"airLock",r),Qh(e,i,t.tick),i.gravity&&l===i.surface-5&&(a.moved=!0),wt(e,l>=oi&&l<=Ht?i.mark:r,.24),l===Ht&&(i.gravity?(i.impactY=ql+1,_r(t,e,"airCut",e)):Vh(t,e,r,i)),l===il&&i.nightmare&&(i.burned=le(r,i.pads[0])<=le(r,i.pads[1])?0:1,_r(t,e,"airRuin",i.pads[i.burned],i.burned?.8:-.8)),i.burned>=0&&l<=i.land){let s=i.pads[1-i.burned],n=i.pads[i.burned],o=2.25*nc(l);s.x=2*i.origin.x-n.x+ce(i.yaw)*o,s.z=2*i.origin.z-n.z+ie(i.yaw)*o}if(l===i.dive){let s=i.gravity?i.escapedAt?.28:.5:i.reversed?.46:i.nightmare?.56:.38;t.emit("morrow",e,e.x,0,e.z,{cue:"slam",inversion:t.rules.tier,impact:{kick:s}})}return l===i.land&&(i.gravity?i.escapedAt?t.emit("land",r,r.x,0,r.z):(i.hit=i.missed=!0,zi(t,r,{power:82,unavoidable:!0,source:e,knockback:0})):Jh(t,e,r,i)),t.result||l<i.end?!1:(a.aerial=null,!0)}var sa=(t,e,r)=>Math.min(r,Math.max(e,t));function E(t,e,r){let a=sa((t-e)/(r-e),0,1);return a*a*(3-2*a)}function Bi(t,e,r,a,i){let l=r===e.jump?e.hold:void 0;t.clip=r,t.loop=i&&l==null,t.time=l==null?a:Math.min(a,l)}var Fl=56,hi=5.6,Gl=182,Ya=2.15,Rn=(t,e)=>Math.hypot(t.x,e-Gl),co=t=>4.8+3.2*E(t,112,120),qi=[{x:-4.3,d:17.4},{x:4.3,d:38.3}],Yl={x:5.55,d:2.24};function tm(t,e){return qi.some(r=>((t-r.x)/Yl.x)**2+((e-r.d)/Yl.d)**2<1)}function am(t,e,r){return e<-6||e>194?!1:e>=130&&e<168?Math.abs(t-r)<=1.86:Math.abs(t)<=co(e)&&(e>42||!tm(t,e))}function rm(t,e,r){let a=t.player,i=[],l=[],s=0,n=0,o=-1;function c(f,h,m){l.push({x:f,d:h+Fl,at:t.recordTime,radius:m,harmless:h<9})}function u(f){t.stage!=="run"||t.air||a.dashing||(t.beat==="stairs"&&t.d<130&&t.pulse>1.14&&(t.answerAt??=t.clock+.22),t.beat==="record"&&c(f.x,194-f.z,1.14))}function d(f,h){t.recordTime+=f,h&&c(a.x,t.d,1.65),(!i.length||t.recordTime-i.at(-1).at>=1/60-1e-6||h)&&i.push({x:a.x,d:t.d+Fl,y:a.y,yaw:a.yaw,clip:a.clip,time:a.time,loop:a.loop,at:t.recordTime}),t.recordTime>=60&&r()}function p(f){for(t.echoTime+=f;i[s+1]?.at<=t.echoTime;)s++;t.echo=i[s];let h=t.hazards;for(;l[n]?.at<=t.echoTime+1.25;){let m=l[n++];h.push({...m,age:-1/0})}for(;h.length&&(h.length>12||t.echoTime-h[0].at>.55);)h.shift();for(let m of h){let v=m.age;if(m.age=t.echoTime-m.at,m.age<0||m.age>.24)continue;let x=Math.hypot(a.x-m.x,t.d-m.d);if(v<0&&x<11&&e("stamp"),m.harmless)continue;if(x<m.radius&&a.y<.64&&!a.dashing)return r();let g=Math.floor((m.d-Fl)/12);g>o&&Math.abs(t.d-m.d)<1.5&&x<4.5&&(o=g,a.dashing?t.approach.dodges++:Math.abs(a.x-m.x)>.6&&t.approach[a.x<m.x?"left":"right"]++)}}return{plant:u,record:d,replay:p}}function im(t,e,r,a){let{player:i,traversal:l}=t,s={...i,z:11.6},n=vt(a),o=new Set,c={record:1,stairs:2,seal:3,suspend:4,return:5},u,d,p,f,h,m,v=null,x=null;function g(_){(c[v]??0)>=(c[_]??0)||(v=_,x=t.approach?{...t.approach}:null,t.checkpoint=v)}function w(_,D="run"){t.beat=_,t.stage=D,t.t=0,t.action=null,(_==="record"||_==="stairs"||_==="return")&&g(_),(_==="rise"||_==="suspend")&&t.deaths>0&&o.add(_)}function y(_){_==="crossing"||_==="record"?(w("record"),P(0)):_==="stairs"?(w("stairs"),P(113)):_==="seal"||_==="jump"?(w("seal"),P(172)):(_==="suspend"||_==="fall"||_==="return")&&(i.x=0,i.y=0,i.z=6.1,t.active=!0,M(l.jump,3),w(_==="suspend"?"suspend":"return",_==="suspend"?"suspend":"fall"))}function b(_=v){Object.assign(i,s);let D=n()<.5?-1:1;Object.assign(t,{step:T,reset:R=>{R?(v=null,x=null,o.clear(),b(null)):b(v)},clock:0,active:!1,d:0,retry:0,air:null,wind:0,stress:0,checkpoint:v,approach:x?{...x}:{route:"nightmare",left:0,right:0,counters:0,dodges:0,attacks:0},recordingId:t.deaths+1,recordTime:0,echoTime:0,echo:null,hazards:[],front:-6,answerAt:null,pulse:100,lane:5.4*(Math.floor(n()*3)-1),bait:null,open:!1,openAge:0,drop:0,landed:-1,launch:0,flash:0,gate:null,through:-1,gates:[{at:3.75,x:3.45*D,radius:2.04},{at:6.9,x:-3.45*D,radius:1.92},{at:10.25,x:4*(Math.floor(n()*3)-1),radius:1.65,trueMirror:!0}]}),u=rm(t,r,k),t.plant=u.plant,h=p=f=0,m=!1,w("arrival"),_&&y(_)}function k(){t.stage="miss",d=i.y,t.deaths++,t.action=t.air=i.clip=null,i.dashing=!1,t.wind=0,r("miss")}function M(_,D,R=!0){Bi(i,l,_,D,R)}function P(_){t.d=_,i.z=194-_}function z(_,D){let R=t.t;if((t.deaths>0||o.has("rise"))&&R>.35&&(t.action="skip",D)){o.add("rise"),P(0),i.x=0,i.yaw=Math.PI,i.clip=null,t.wind=.19,w("record"),t.active=!1,r("land");return}R<.72||(R-_<.72&&r("rift"),t.wind=Math.sin(Math.PI*(R-.72)/4.28),i.yaw=Math.PI,i.x*=Math.exp(-_*2.4),R>=2.5&&P(0),M(R<1.11?l.launch:l.jump,R<1.11?R-.72:R-1.11,R>=1.11),R>=5&&(o.add("rise"),i.clip=null,t.wind=.19,w("record"),t.active=!1,r("land")))}function S(){w("launch","launch"),p=0,t.air=null,i.dashing=!1,i.yaw=Math.PI,r("lift")}function L(_,D){let R=Rn(i,t.d);!t.open&&!t.bait&&(R<=Ya||t.d>Gl+Ya)&&(t.bait={x:i.x,d:t.d,age:0},r("gate"));let I=t.bait;if(I){if(I.age+=_,I.age>=1.65&&I.age-_<1.65){if(Math.hypot(i.x-I.x,t.d-I.d)<Ya)return k();t.open=Rn(I,I.d)<=Ya,t.open&&(i.dashing&&t.approach.dodges++,Math.abs(i.x-I.x)>1&&t.approach[i.x<I.x?"left":"right"]++),r(t.open?"collision":"miss")}I.age>2.15&&(t.bait=null)}t.open?(t.openAge+=_,t.wind=.54,R<=Ya&&!t.air?(t.action="jump",D&&S()):t.action=null):t.action=I&&I.age<1.65&&Math.hypot(i.x-I.x,t.d-I.d)<Ya?"dash":null}function C(_,D,R,I,j,B){if(!t.active&&!(D||R||I||j))return;if(t.active=!0,t.open&&I&&!t.air&&Rn(i,t.d)<=Ya)return S();let O=B?7.69:4.45,W=!1;if(!t.air&&p<=0&&(I?(t.air={time:0,duration:t.action==="jump"?1.26:.88},r("jump")):j&&(p=.38,W=!0,r("dash"))),i.clip=null,i.loop=!1,i.dashing=p>0,p>0)!D&&!R&&(R=-1),M(l.dash,.38-p,!1),p-=_;else if(t.air){t.air.time+=_;let X=Math.min(1,t.air.time/t.air.duration);i.y=7.2*X*(1-X),M(l.jump,t.air.time),X===1&&(t.air=null,W=!0)}let U=(i.dashing?11:O)*_;if(i.x+=D*U,(D||R)&&(i.yaw=Math.atan2(D,R)),t.beat==="arrival"){i.z+=R*U;let X=Math.hypot(i.x,i.z);if(!t.air&&X>12.65)return k();X<=4.25&&!t.air&&(p=0,i.clip=null,i.dashing=!1,i.yaw=Math.atan2(-i.x,-i.z),w("rise","rise"),r("hush"));return}if(P(t.d-R*U),t.d>=130&&(t.front=Math.max(t.front,Math.min(168,t.d-2.4))),!t.air&&(t.d<t.front||!am(i.x,t.d,t.lane)))return k();if(t.pulse+=_,t.beat==="record")t.action=!t.air&&qi.some(X=>X.d-t.d>0&&X.d-t.d<=3.36&&Math.abs(X.x-i.x)<Yl.x)?"jump":null,u.record(_,W),t.stress=E(t.recordTime,48,60),t.d>=Fl&&t.stage!=="miss"&&(t.stress=0,w("replay"),r("pass"));else if(t.beat==="replay"){if(u.replay(_),t.stage==="miss")return;t.d>=112&&(w("stairs"),t.echo=null,t.hazards.length=0)}else if(t.beat==="stairs"){let X=t.answerAt!=null&&t.clock>=t.answerAt;t.d>=112&&t.d<130&&(X||t.t>.46&&t.pulse>=1.83)&&!t.air&&(t.answerAt=null,t.pulse=0,r("answer",t.lane)),t.d>=168&&(w("seal"),r("pass"))}else t.beat==="seal"&&L(_,I)}function A(_,D,R,I){let j=t.t;if(t.beat==="launch")t.launch=Math.min(1,j/4),i.x*=Math.exp(-3*_),i.z+=(6.1-i.z)*(1-Math.exp(-3*_)),t.wind=1-E(j,2.7,4),j<.4&&l.launch!==l.jump?M(l.launch,j,!1):j<2.96||l.dive===l.jump?M(l.jump,j):M(l.dive,j-2.96,!1),j>=4&&(w("suspend","suspend"),i.x=0,i.z=6.1,r("hush"));else if(t.beat==="suspend"){if((t.deaths>0||o.has("suspend"))&&j>.35&&(t.action="skip",I)){o.add("suspend"),j<hi&&r("collision"),w("return","fall"),r("fall");return}j>=hi&&j-_<hi&&r("collision"),j>=6.5&&(o.add("suspend"),w("return","fall"),r("fall"))}else{let B=Math.min(1,j/12.5);t.drop=135*B,t.wind=.44+.55*E(j,0,2),R&&f<=0&&(f=.85,r("dash")),i.dashing=f>.49,f=Math.max(0,f-_),i.x=sa(i.x+D*_*(i.dashing?8:4.9),-6,6),h===3&&(i.x*=Math.exp(-_*3)),i.yaw=Math.PI,i.dashing?M(l.airDash,.85-f,!1):M(B<.19||B>.88?l.plunge:l.jump,j+4);let O=t.gates[h];if(O&&O.at-j<=3&&!m&&(r("gate"),m=!0),O&&j>=O.at){if(Math.abs(i.x-O.x)>O.radius)return k();h++,m=!1,r("through")}B===1&&(w("land","land"),t.wind=t.landed=i.x=0,i.dashing=!1,M(l.land,l.landTime,!1),r("land"))}}function T(_,{x:D=0,z:R=0,jump:I,dodge:j,sprint:B,attack:O}={}){for(;_>0&&!t.done;){let W=Math.min(_,.016666666666666666);t.clock+=W,t.stage!=="miss"&&(t.t+=W);let U=!!(I||j||O);if(t.stage==="run")C(W,D,R,I,j,B);else if(t.stage==="rise")z(W,U);else if(t.stage==="miss"){if(!t.autoRetry&&t.retry>=1.15)return;if(t.retry+=W,i.fallTime=t.retry,i.y=d-9*t.retry*t.retry,t.retry>=1.45){b();return}}else t.stage==="land"?(t.landed=t.t,i.time=l.landTime+t.t,t.t>.95&&(i.clip=null),t.t>2.25&&(t.stage="done")):A(W,D,j,U);I=j=O=!1,_-=W}}if(b(null),e){y(e);let _=e==="crossing"?"record":e==="jump"?"seal":e==="fall"?"return":e;c[_]&&g(_)}return t}var uo=[[24,31],[52,62]],lm=[29,52,67],gd=11.8,yd=10.35,wd=(t,e,r)=>Math.min(r,Math.max(e,t));function ct(t,e,r){let a=wd((t-e)/(r-e),0,1);return a*a*(3-2*a)}function cc(t){return(2.35+3.65*ct(t,0,12))*(1-ct(t,76,88))}function kd(t){return 1.36+1.04*ct(t,0,12)}function bd(t){return t<0?2.56+1.15*ct(t,-14,0):Math.max(2.56,Math.sqrt(Math.max(0,100-(t-99)**2)))}function sm(t,e){return e<-73||e>128?!1:e<0||e>=88?Math.abs(t)<=bd(e):t<0&&uo.some(([r,a])=>e>r&&e<a)?!1:Math.abs(Math.abs(t)-cc(e))<=kd(e)}function nm(t,e,r){let{player:a,traversal:i}=t,l=()=>a.z+t.d,s,n,o,c,u,d,p,f,h,m,v,x,g;function w(I,j,B=1){let{x:O,y:W,z:U}=j;t.fx={kind:I,at:t.clock,x:O,y:W,z:U,side:B}}function y(I,j,B,O,W,U=1,X=0,K=!1){t.rival={x:I,y:j,z:B,yaw:X,clip:O,time:Math.max(0,W),loop:K,opacity:U}}function b(){t.rival=t.fx=t.threat=null,t.action=null}function k(I,j){b(),t.route=j?.route??(I==="towers"||I==="mirrors"?I:null),t.approach=j?.approach?{...j.approach}:{route:t.route,left:0,right:0,counters:0,attacks:0,dodges:0},t.route&&t.d<88&&(a.x=t.route==="towers"?-6:6),t.platform=-1,t.radius=15,t.breach=null,g=null,x=0,t.escaped=t.d>96,t.shattered=t.d>-35?5:-1,t.reveal=t.d>=-35?1:0,s=n=c=u=0,d=-10,o=p=null,m=t.d>-35,h=t.d>-17,f=!1,v=t.route==="towers"?-1:1}function M(I,j){if(I<0&&j>=0&&!t.route&&(t.approach.route=t.route=a.x<0?"towers":"mirrors",v=a.x<0?-1:1,e("pass")),t.route&&I<88){let B=O=>cc(Math.max(0,O));a.x+=v*(B(j)-B(I))}}function P(){let{d:I,clock:j}=t;if(t.rival=null,I<-35?(y(-2.35,-5.25,a.z-13+Math.sin(.65*j)*1.5,"walk_combat_loop_f_0",j,ct(I,-67,-59),Math.PI,!0),t.rival.inverted=!0):m||(m=!0,t.shattered=0,w("vanish",{x:-2.35,y:5.25,z:a.z-13},-1),e("rift")),I>=-25&&!h){let B=ct(I,-25,-17);x||=a.x>.25?-1:1,y(1.55*x,6*(1-B),a.z+1.8-4.8*B,"attack_air_to_floor_02_loop",j,ct(I,-25,-23),Math.PI,!0),I>=-17&&(g={at:j,x:t.rival.x,z:t.rival.z},h=!0,w("split",t.rival,x),e("collision"))}if(g&&j-g.at<.86){let B=j-g.at;y(g.x,0,g.z,"attack_air_to_floor_02_end",B,1-ct(B,.47,.86),Math.PI)}}function z(I){Math.abs(I)>.2&&t.approach[I<0?"left":"right"]++}function S(I,j){let B=lm[s];if(B==null||t.d<B-10)return;let O=s===1?-1:1,W=6+O*3.25,U=l()-B;t.cut||(t.cut={at:B,side:O,x:6+O*.81},w("portal",{x:W,y:0,z:U},O));let X=t.cut,K=B-t.d,F=ct(t.d,B-10,B-6);if(X.parry&&!X.resolved&&t.clock>X.guardUntil&&(X.parry=!1),K<=.35+j*.47&&!X.resolved&&(t.action="guard",I&&!X.parry&&(X.parry=!0,X.guardAt=t.clock,X.guardUntil=t.clock+.55)),X.parry&&!X.resolved&&!t.air&&(a.upper="guard",a.clip=i.guard,a.time=Math.min(.22,t.clock-X.guardAt),t.action=null),K<=.35&&!X.resolved){let G=Math.abs(a.x-X.x)>1.55,V=X.parry&&t.clock<=X.guardUntil;if(!G&&!a.dashing&&!V)return w("hit",a,O),r();X.resolved=!0,X.hitTime=t.clock,V&&!G&&!a.dashing?(X.countered=!0,t.approach.counters++,w("clash",a,O),e("through")):(a.dashing&&t.approach.dodges++,z(a.x-6),w("cut",{x:W,y:0,z:U},O)),t.action=null}let Z=t.clock-(X.hitTime??t.clock);X.countered&&X.resolved&&Z<.5&&!t.air&&(a.upper="counter",a.clip=i.counter,a.time=Z);let Y=ct(t.d,B-3,B-.25),q=ct(Z,.2,.7);y(W-O*(F*.57+Y*1.6)*(1-q),0,U,X.resolved&&X.countered?"hit_combat_f":"combo_attack_01_02",X.resolved?Z+(X.countered?0:.274):.274*Y,F*(1-q),-O*Math.PI/2),(K<-3||q===1)&&(t.rival=t.cut=null,s++)}function L(I,j,B){P(),t.route==="mirrors"&&t.d<80&&S(j,B),t.route==="towers"&&t.air?.boost&&!t.air.spent&&t.air.time>.22&&(t.action="dash"),t.d>81&&!t.escaped&&t.stage==="run"&&(y(0,0,l()-101,"idle_combat",t.clock,ct(t.d,81,88),0,!0),t.d>=96&&!t.air&&(t.stage="clash",t.platform=0,a.dashing=!1,a.yaw=Math.PI,t.stress=0,t.action=null,e("gate")))}function C(I){o={at:t.platform,counter:I,radius:t.radius,side:a.x>0?-1:1},t.action=null,t.threat=null,I?(t.approach.counters++,w("clash",a),e("through")):e("rift")}function A(I,j,B,O){let W=t.platform+=I;if(a.clip=null,a.loop=!1,o){a.dashing=!1;let V=W-o.at,se=ct(V,0,1);o.counter&&V<.7&&(a.clip=i.counter,a.time=V);let re=o.counter?1.5*Math.sin(se*Math.PI)-se*se*3.2:5*se,H=o.counter?a.x*(1-se)+o.side*7.8*se:a.x*.5;y(H,re,a.z-2-5*se,o.counter?"hit_combat_f":"jump_combat_loop_0",V,1-ct(V,.69,.99)),o.counter&&V>.53&&!t.breach&&(t.breach={x:H,d:l()-t.rival.z,at:t.clock},w("split",{x:H,y:0,z:t.rival.z},o.side));let te=ct(V,.56,1.1);t.radius=Math.min(o.radius,o.radius*(1-te)+Math.max(2.9,Math.abs(a.x)+.4)*te),t.stress=Math.max(t.stress,se),V>=1.1&&(t.rival=null,t.stage="run",t.escaped=!0,t.stress=0,t.flash=1,t.platform=-1);return}let U=[2.25,4.34,6.16],X=U[n]-W;if(c=Math.max(0,c-I),u=Math.max(0,u-I),u<=0&&c<=0&&(B?c=.62:O&&(u=.73,e("dash"))),a.dashing=u>.18,a.x+=j*I*(a.dashing?7.1:4.45),a.yaw=Math.atan2((t.rival?.x??0)-a.x,-2.8),t.stress=Math.min(1,W/6.16),t.radius=8.7-t.stress*5.8,Math.abs(a.x)>t.radius)return r();(c>0||a.dashing)&&(c>0&&(a.upper="guard"),a.clip=c>0?i.guard:i.roll,a.time=c>0?.62-c:.73-u),X<1.36&&!t.threat&&(t.threat={x:a.x,at:t.d,side:n===1?-1:1},w("warn",t.rival,t.threat.side)),t.threat&&(t.threat.remaining=X);let K=t.threat?.x??a.x,F=5-3.42*ct(.48-X,0,.48),Z=["combo_attack_01_01","combo_attack_01_04","combo_attack_01_02"][n],Y=[.384,.268,.274][n],q=ct(W-d,0,.46),G=t.threat?1:ct(W,0,1);if(y(K*G,0,a.z-1.58-(F-1.58)*q,t.threat?Z:"idle_combat",t.threat?Y-X:W,1,Math.atan2(a.x-K*G,F),!t.threat),t.action=X<=.51&&!c&&!u?"guard":null,!(X>0)){if(c>.09&&Math.abs(a.x-K)<1.47)return C(!0);if(Math.abs(a.x-K)<1.47&&!a.dashing)return w("hit",a),r();z(a.x-K),a.dashing&&t.approach.dodges++,w("cut",t.rival,t.threat.side),t.action=t.threat=null,d=W,++n===U.length&&C(!1)}}function T(){w("evade",a,-1)}function _(){let I=t.launch;if(I<.17)return;let j=v,B=ct(I,.17,.64);y(a.x+j*(2.3+1.15*B),a.y-5.2+6.58*B,a.z+1.5-3.8*ct(I,.17,.85),"jump_combat_loop_0",t.clock,ct(I,.17,.38),-j*1.6,!0)}function D(I,j,B,O,W){if(I>=7.2){t.rival=null,I<yd&&Math.abs(a.x)>1.52&&(t.action=a.x>0?"left":"right"),I>=10.45&&y(0,(1-ct(I,10.45,gd))*4,0,I<11.6?"attack_air_to_floor_02_loop":"idle_combat",I,ct(I,10.45,11.45),0,!0);return}let U=I<4.38,X=U?2.91:6.1,K=U?v:-v,F=X-I,Z=U?"attack":"dash",Y=ct(I,X-1.52,X),q=p?.at===X;if(F<1.52&&!q&&!f&&(f=!0,w("warn",a,K),e("gate")),F<1.12&&!q){if(t.action=Z,U?B||O:W)p={at:X,start:I,parry:U&&O},U?O?t.approach.counters++:t.approach.attacks++:(t.approach.dodges++,z(j)),t.action=null,e(U?"through":"dash"),w(U?"clash":"evade",a,K);else if(F<0)return w("hit",a,K),r()}let G=p?.at===X,V=G?I-p.start:0,se=ct(V,.1,1.03),re=G?1:Y,H=a.x+K*(3.45-2.04*re+se*5),te=(1-re)*1.38+se*(U?3:-5),ve=a.z-2.3+2.11*re-1.7*se;if(y(H,te,ve,G&&U?"hit_combat_f":Y>0?"combo_attack_air_02":"jump_combat_loop_0",G?V:Y>0?.23-F:I,(1-se)*(U?1:ct(I,4.38,4.91)),-K*1.57,Y===0),G&&V<.61&&(a.clip=U?p.parry?i.airCounter:i.airAttack:i.airDash,a.loop=!1,a.time=V+(U&&!p.parry?i.airLeadIn:0),a.dashing=!U,a.yaw=K*1.57),U&&I>4&&(f=!1),!U&&G){if(V<.52){let Pe=ct(V,0,.52),Q=(Pe-(p.lastKnock??0))*(-K*3.35);p.lastKnock=Pe,a.x=wd(a.x+Q,-3.4,3.4)}V>=.52&&Math.abs(a.x)>1.52&&(t.action=a.x>0?"left":"right")}}function R(){y(0,0,0,"idle_combat",t.clock,1,0,!0)}return{reset:k,move:M,run:L,clash:A,chase:_,boost:T,aerial:D,land:R}}var Ri=155,cr=[[-5,60],[65,128]],st={from:88,to:105,inner:1.06,outer:3.4,flare:6},Ea=120,zd=(t,e,r)=>t+(e-t)*r,us=2.65,om=cr[0][1]-6;function Md(t){let e=Math.min(t-st.from,st.to-t);return zd(2.56,st.outer,sa(1+e/st.flare,0,1))}function cm(t,e,r){return e>=r&&Math.abs(t)<=Md(e)&&(e<st.from||e>st.to||Math.abs(t)>=st.inner)&&cr.some(([a,i])=>e>=a&&e<=i)}function e0(t){return{weapon:t,upper:null,x:0,y:0,z:194,yaw:Math.PI,fallTime:0,dashing:!1,clip:null,loop:!1,time:0}}function um(t="easy",e,r=()=>{},a="nodachi",i=1,{autoRetry:l=!0}={}){let s=e0(a),n=ic(a),o={player:s,autoRetry:l,startChase(){t!=="hard"||o.chasing||o.stage!=="run"||o.d>=f+5||(o.active=o.chasing=!0,o.flash=.18,r("rift"))},tier:t,primary:a,traversal:n,deaths:0,step:W,reset:K=>{K||!L?(L=null,T(f,void 0,null)):(T(L.d,L.shortcut,L),L.name==="fall"&&(_(),O(0,0,!1)))},get done(){return o.stage==="done"}};if(t==="nightmare")return im(o,e,r,i);let c=t==="hard"?nm(o,r,D):null,u=c?gd:9.4,d=n.launch===n.jump?0:.39,p=n.dive===n.jump&&n.plunge===n.jump,f=c?-68:0,h=[c?yd:6.25],m=c?1.42:1.87,v,x,g,w,y,b,k,M,P,z,S,L=null;function C(K,F,Z){if(!c)return;let Y={crossing:1,towers:2,mirrors:2,clash:3,jump:4,launch:4,fall:5};L&&(Y[L.name]??0)>=(Y[K]??0)||(L={name:K,d:F,shortcut:Z??o.route,route:o.route,approach:o.approach?{...o.approach}:null},o.checkpoint=K)}function A(K){c?.move(o.d,K),o.d=K,s.z=194-K,o.reveal=Math.max(c?E(K,-62,-34)*.34:E(K,40,47),E(o.shattered,0,1.56)),o.front=Math.max(o.front,K-2.2),c&&K>=91&&C("clash",91)}function T(K=f,F,Z){Object.assign(s,e0(a)),Object.assign(o,{d:K,span:+(K>=cr[1][0]),clock:0,stage:"run",drop:0,launch:0,takeoff:null,stress:0,wind:0,retry:0,chasing:!1,gate:null,gateReady:!1,through:-1,landed:-1,cut:null,action:null,shattered:K>40?5:-1,front:f-5,air:null,flash:0,active:!1,checkpoint:L?.name??null}),x=K,v=g=w=y=0,k=!1,M=P=K>40,b=-10,c?.reset(F,Z),A(K)}function _(){o.stage="fall",o.active=!0,o.front=Ri,o.wind=.44,s.yaw=Math.PI,A(Ri),r("fall")}function D(){o.stage="miss",o.deaths++,S=s.y,o.rival=o.threat=null,s.clip=s.upper=null,s.dashing=!1,o.air=o.action=o.cut=o.gate=null,o.gateReady=!1,o.wind=0,r("miss")}function R(){c&&C("launch",116),o.stage="launch",s.clip=n.launch,s.loop=!1,s.time=0,o.takeoff=o.d,z=s.x,o.air=o.action=o.cut=null,o.stress=0,s.yaw=Math.PI,s.dashing=!1,r("lift")}function I(K,F){let Z=o.launch=Math.min(1,o.launch+K/us),Y=us*Z,q=Ri-o.takeoff,G=(194-Ri-6.1)*1.25/u,V=Z+(1-G*us/q)*Z*(1-Z);A(o.takeoff+q*V),o.front=Math.max(o.front,o.takeoff+Y*15),o.wind=.45+.47*Math.sin(Math.PI*Z),z=sa(z+F*K*3,-3.4,3.4),s.x=z,s.y=48*Z*(1-Z),Y<d?Bi(s,n,n.launch,Y,!1):Y<1.92||n.dive===n.jump?Bi(s,n,n.jump,Y-d,!0):Bi(s,n,n.dive,Y-1.92,!1),c?.chase(),Z===1&&_()}function j(){return c?o.route==="towers"&&uo.find(([K])=>o.d>=K-7&&o.d<=K):o.span===0&&o.d>=om&&[cr[0][1],cr[1][0]]}function B(K,F,Z,Y,q,G,V){if(!o.active&&!(F||Z||Y||q))return;o.active=!0,o.shattered>=0&&(o.shattered+=K);let se=j(),re=G?7.69:4.45;if(!o.air&&(Y||se&&q)){if(o.d>=Ea&&Y)return R();g=0;let te=c&&se===uo[1],ve=te?1.87:se?c?1.3:q?.76:1.02:.88,Pe=se?Math.max(se[1]+1.4-o.d,re*ve):-Z*re*ve;o.air={time:0,duration:ve,velocity:Pe/ve,dodge:!Y,crossing:se,boost:te},r(Y?"jump":"dash")}else!o.air&&g<=0&&q&&(g=.38,r("dash"));if(s.clip=null,s.loop=!1,s.dashing=g>0||!!o.air?.dodge,s.x+=F*K*(o.air?4.45:re),o.air){let te=o.air;te.time+=K;let ve=Math.min(1,te.time/te.duration);if(te.boost&&!te.spent){if(q&&te.time>.22)te.spent=te.time,c.boost(),r("dash"),o.flash=.31;else if(te.time>1.38)return D()}A(o.d+K*(te.velocity-(te.crossing?Math.max(0,Z)*re:0))),s.y=(te.boost?4.65:te.dodge?.82:c&&te.crossing?2.97:1.8)*4*ve*(1-ve),te.spent&&(s.y+=1.27*Math.sin(Math.PI*(te.time-te.spent)/(te.duration-te.spent))),s.yaw=Math.atan2(F,-te.velocity);let Pe=te.spent&&te.time-te.spent<.53;Pe&&(s.dashing=!0),Bi(s,n,s.dashing?n.airDash:n.jump,Pe?te.time-te.spent:te.time,!s.dashing),ve===1&&(o.air=null,o.flash=.36)}else{let te=g>0&&!F&&!Z?-1:Z;A(o.d-te*K*(g>0?12:re)),(F||te)&&(s.yaw=Math.atan2(F,te)),g>0&&(s.clip=n.dash,s.time=.38-g,g-=K)}if(o.chasing&&(o.front+=K*3.6,o.d>=-12&&(o.chasing=!1)),!o.air){if(c?o.d<o.front||o.d>89&&o.d<109&&Math.abs(s.x)>o.radius||!sm(s.x,o.d):!cm(s.x,o.d,o.front))return D();o.span=+(o.d>=cr[1][0])}!c&&!M&&o.d>=24&&(M=!0,r("pass")),!c&&!P&&o.d>=40&&(P=!0,o.shattered=0,r("rift"));let H=j()||o.d>=Ea;if(o.action=!o.air&&H?"jump":null,o.wind=.34*o.reveal+(G&&Z<0?.15:0),o.d>=x+.16||o.d<f+5||o.air?.crossing?(v=0,x=o.d):v+=K,o.stress=v/(o.action?3.8:2.35),o.chasing&&(o.stress=sa(1-(o.d-o.front)/3,0,1)),o.stress>=1)return D();c&&(c.run(K,V,re),o.stage==="clash"&&(v=g=0,x=o.d))}function O(K,F,Z,Y,q){w+=K;let G=Math.min(1,w/u),V=h[y]-w,se=V<=m&&V>=0;if(se&&!k&&(k=!0,r("gate")),se&&Z&&(!c||Math.abs(s.x)<=1.52))b=w,k=!1,y++,r("through");else if(V<0)return D();o.through=w-b<.9?w-b:-1,o.gateReady=k&&(!c||Math.abs(s.x)<=1.52),o.action=k?"dash":null;let re=c?w>5.4&&y===0:V<2.76;o.gate=o.through>=0?-18*o.through:re?(c?7.7:16)*V:null,o.drop=135*(G+.25*Math.sin(Math.PI*2*G)/(Math.PI*2)),o.wind=(.47+.53*E(G,0,.31))*(k?.47:1),s.yaw=Math.PI,c&&y?s.x*=Math.exp(-K*11):s.x=sa(s.x+F*K*4,-3.4,3.4)*(c?1:1-E(G,.86,.998)),s.z=zd(194-Ri,6.1,o.drop/135),s.y=0,s.dashing=o.through>=0&&o.through<.44;let H=G<.18||G>.88?n.plunge:n.jump,te=p?us-d+w:w;Bi(s,n,s.dashing?n.airDash:H,s.dashing?o.through:te,!s.dashing),c?.aerial(w,F,Y,q,Z),G===1&&(c&&(s.x=0,c.land()),o.stage="land",o.landed=0,o.wind=0,o.flash=1,s.clip=n.land,s.loop=!1,s.time=n.landTime,r("land"))}function W(K,F={}){let{x:Z=0,z:Y=0,jump:q,dodge:G,sprint:V,attack:se,guard:re}=F;for(;K>0;){let H=Math.min(K,.016666666666666666);if(s.upper=null,o.clock+=H,o.flash=Math.max(0,o.flash-H*1.75),o.stage==="run")B(H,Z,Y,q,G,V,re);else if(o.stage==="clash")c.clash(H,Z,re,G);else if(o.stage==="launch")I(H,Z);else if(o.stage==="fall")O(H,Z,G,se,re);else if(o.stage==="land")o.landed+=H,c?.land(),s.time=n.landTime+o.landed,o.landed>.95&&(s.clip=null),o.landed>2.25&&(o.stage="done");else if(o.stage==="miss"){if(!o.autoRetry&&o.retry>=1.15)return;if(o.retry+=H,o.drop||(o.front+=H*7),s.y=S-9*o.retry*o.retry,s.fallTime=o.retry,o.retry>=1.45){o.reset(!1);return}}q=G=se=re=!1,K-=H}}let U={crossing:-14,towers:12,mirrors:12,clash:91,jump:116,fall:Ri},X=c?Object.hasOwn(U,e)?U[e]:f:e==="crossing"?50:e==="jump"?116:0;return T(X,e),c&&Object.hasOwn(U,e)&&C(e,X,e),e==="fall"&&(_(),O(0,0,!1)),o}var Ns={leap:"Leap",jump:"Jump",dash:"冲刺",guard:"反击",attack:"斩击",left:"Steer",right:"Steer",skip:"Skip"},Pd={left:"◀",right:"▶"};function dm(t,e,r){if(!t||t.stage==="miss"||!Ns[t.action])return null;let a=t.action==="jump"&&t.d>=Ea?"leap":t.action,i=a==="leap"||a==="skip"?"jump":a,l=r&&Pd[i]||r?.(i)||pi(e,i)[0];return{action:a,id:i,key:l,label:Ns[a]}}function pm(t,e,r){let{aerial:a,blades:i}=t.foe.mind,l=t.unit,s=i?.theft;return s&&!s.broken&&!s.next&&s.at-i.time<=t.combat.rules.parryWindow+t.combat.tick?{action:"guard",id:"guard",key:r?.("guard")||pi(e,"guard")[0],label:Ns.guard}:a&&!a.gravity&&a.frame>=a.lock&&a.frame<a.strike&&!a.contact&&l&&Math.hypot(l.x-a.mark.x,l.z-a.mark.z)<=a.mark.radius?{action:"attack",id:"attack",key:r?.("attack")||pi(e,"attack")[0],label:Ns.attack}:oc(a)?{action:"escape",id:"jump",key:r?.("jump")||pi(e,"jump")[0],label:"Escape"}:null}function fm(t,e){if(t.hidden=!e,!e||t.dataset.action===e.action&&t.dataset.key===e.key)return;t.dataset.action=e.action,t.dataset.key=e.key??"",Pd[e.id]?delete t.dataset.skill:t.dataset.skill=e.id;let[r,a]=t.children;r.hidden=!e.key,r.textContent=e.key??"",a.textContent=e.label}function hm(){let t=new Map,e=0;function r(){for(let a of t.keys())t.set(a,-1/0)}return{reset(){t.clear(),e=0},read(a,i){let l=i.stage==="run";if((!l||i.clock<e)&&r(),e=i.clock,!a?.skills)return a;let s=u=>a.skills.some(d=>d.action===u),n={...a,jump:s("jump"),guard:s("guard"),attack:s("attack")},o=l?i.action==="dash":i.stage!=="rise"||i.action==="skip",c=!1;for(let{key:u,action:d,up:p,cancel:f}of a.skills)if(d==="dash"&&(o?(c=!0,t.set(u,-1/0)):t.set(u,l?i.clock:-1/0)),d==="roll"&&(c=!0),p&&t.has(u)){let h=i.clock-t.get(u);l&&!f&&h>=0&&h<.16&&(c=!0),t.delete(u)}return{...n,dodge:c,sprint:l&&t.size>0}}}}var mm={"hard-opening":[[0,"Heh..."],[2.4,"You came back."],[4.32,"I gave you my word."],[6.56,"Look up."],[8.68,"Every mirror in this hall bears witness."],[11.65,"Give them something to remember."],[13.98,"Run."],[15.35,""]],"hard-ending":[[0,"Heh..."],[2.77,"Look at them."],[4.14,"Every one of them knew what you would do."],[7.2,"And then you chose differently."],[9.7,""],[10.61,"That will be all."],[11.99,"The next trial is mine alone."],[14.77,"You have my full attention."],[17.6,""]],"hard-ending-gaze":[[0,"Heh..."],[2.05,"Look at them."],[3.43,"Every eye in this hall was on you."],[6.53,"You held their gaze."],[8.52,""],[9.57,"That will be all."],[10.94,"The next trial is mine alone."],[13.57,"You have my full attention."],[16.58,""]],"nightmare-opening":[[0,"Heh..."],[2.86,"You accepted."],[4.37,"Good."],[5.42,"I sent the witnesses away."],[7.41,""],[8.48,"Come closer."],[9.73,"I want to see the instant you decide."],[12.9,"Before even your shadow knows."],[15.62,""]],"nightmare-ending":[[0,"Heh..."],[2.45,"All this time, you thought those mirrors were for me."],[6.66,"Look beside you."],[8.13,"I gave you my attention."],[10.21,"My strength remains my own."],[12.61,""],[13.49,"Your trials are over."],[15.4,"We'll meet again."],[16.93,"Next time..."],[18.31,"bring them all."],[20.43,""]]};function Sd(t,e){return mm[t].findLast(([r])=>r<=e)?.[1]??""}var vm={"hard-opening":.035,"nightmare-opening":.046,"hard-ending":.093,"hard-ending-gaze":.085,"nightmare-ending":.081};function _d(t){let e=new Map,r=new Map,a=new Set;function i(d){if(e.has(d)||!t.audible)return;let p="/app/motions/audio/morrow/"+d+".mp3";e.set(d,null),a.add(p),t.sampleFile(p).then(f=>{f?e.set(d,f):e.delete(d)},()=>{e.delete(d)})}function l(d){t.speech&&t.levels.voices&&i(d),t.levels.music&&i(d.replace("-gaze","")+"-score")}function s(){for(let[d,p]of r){if(!t.voices.delete(d))continue;let f=t.ctx.currentTime;p.cancelScheduledValues(f),p.setTargetAtTime(0,f,.015),d.stop(f+.09)}r.clear(),n.clear()}let n=new Set;function o(d,p,f,h,m){let v=e.get(d);if(!v||n.has(d)||t.voices.size>=22)return;let x=Math.min(v.duration,m);if(h>=x)return;let{ctx:g,voices:w}=t,y=g.createBufferSource(),b=g.createGain(),k=g.currentTime,M=x-h,P=Math.min(.035,M*.35),z=Math.min(.32,Math.max(.015,M-P)),S=k+Math.max(P,M-z);y.buffer=v,y.connect(b),b.connect(p),b.gain.setValueAtTime(0,k),b.gain.linearRampToValueAtTime(f,k+P),b.gain.setValueAtTime(f,S),b.gain.linearRampToValueAtTime(0,k+M),y.onended=()=>{w.delete(y),r.delete(y)},n.add(d),r.set(y,b.gain),w.add(y),y.start(k,h,M)}function c(d,p,f,h=1/0){if(!f||!t.audible||p>=h)return s();l(d),!(p<0)&&(t.speech&&t.levels.voices&&o(d,t.dialogue,.96,p,h),t.levels.music&&o(d.replace("-gaze","")+"-score",t.music,vm[d],p,h))}function u(){if(s(),e.clear(),t.samples)for(let d of a)t.samples.delete(d);a.clear()}return{prepare:l,update:c,silence:s,dispose:u}}var Nr=6.9,Qi=1.7475;function xm(t=24){let e=t/24,r=o=>4.2+o*e,a=r(14.4),i=Math.max(r(20.88)+1.15,r(24)-1.97),l=i+1.22,s=l+Nr/Qi,n=s+2.1;return{scale:e,voiceAt:4.2,open:a,turnAt:i,walkAt:l,cross:s,seal:n,end:n+5.6}}var Cd=["/app/motions/audio/morrow/easy-ending.mp3","/app/motions/audio/morrow/easy-score.mp3"],Ld=()=>new Promise(t=>setTimeout(t,0));async function gm(t){let[e,r]=await Promise.all(Cd.map(w=>t.sampleFile(w)));if(!e)return{};if(!r||e.sampleRate!==r.sampleRate||Math.abs(e.duration-r.duration)>.05)return{combined:e};let{length:a,sampleRate:i}=e,l=t.ctx.createBuffer(1,a,i),s=t.ctx.createBuffer(2,a,i),n=e.getChannelData(0),o=r.getChannelData(0),c=r.getChannelData(r.numberOfChannels-1),u=l.getChannelData(0),d=s.getChannelData(0),p=s.getChannelData(1),f=10**(-13/20),h=10**(-3/20),m=20.6*i,v=21.4*i,x=r.length,g=65536;for(let w=0;w<a;w+=g){let y=Math.min(a,w+g);for(let b=w;b<y;b++){let k=b<m?f:b>=v?h:f*10**(.5*(b-m)/(v-m));if(b<x){let M=o[b]*k,P=c[b]*k;d[b]=M,p[b]=P,u[b]=n[b]-(M+P)*.5}else u[b]=n[b]}y<a&&await Ld()}return t.clips&&t.levels?.effects&&!t.clips.get("morrow_seal")?.[0]&&await ym(t),{voice:l,music:s}}var Nl=1.16;function po(t,e,r){let a=0,i=0;for(let l=0;l<t.length;l++){let s=l/e-Nl,n=2*r()-1;a+=.042*(n-a),i+=.27*(n-i);let o=(2*a+.18*i)*Math.max(0,1+s/Nl)**2,c=2*Math.PI*(44*s+2.8*(1-Math.exp(-Math.max(0,s)*32))),u=(.9*Math.sin(c)+a*4)*Math.exp(-6*s),d=.18*a*Math.exp(-2.9*s);t[l]=Math.tanh(s<0?o:u+d)}}async function ym(t){let e="morrow_seal",r=t.clips.get(e)?.[0];if(r)return r;let a=24e3,i=t.ctx.createBuffer(2,Math.round(a*(Nl+2.2)),a),l=vt(18791);return po(i.getChannelData(0),a,l),await Ld(),po(i.getChannelData(1),a,l),t.clips.set(e,[i]),i}function wm(t){if(!t.levels.effects)return;let e="morrow_seal",r=t.clips.get(e)?.[0];if(r)return r;let a=24e3,i=t.ctx.createBuffer(2,Math.round(a*(Nl+2.2)),a),l=vt(18791);for(let s=0;s<2;s++)po(i.getChannelData(s),a,l);return t.clips.set(e,[i]),i}var km=()=>{};function bm(t,e,r,{voice:a,music:i,combined:l}){if(!t.audible||e>=r.end)return km;let s=wm(t),{ctx:n,voices:o}=t,c=n.currentTime,u=[];function d(p,f,h,m){if(!p||o.size>=22||e>=m+p.duration)return;let v=n.createBufferSource(),x=n.createGain();v.buffer=p,v.connect(x),x.connect(f);let g=Math.max(0,e-m);x.gain.value=g?0:h,g&&x.gain.setTargetAtTime(h,c,.003),o.add(v),v.onended=()=>o.delete(v),v.start(c+Math.max(0,m-e),g),u.push({source:v,gain:x.gain})}return t.speech&&t.levels.voices&&d(a??(t.levels.music?l:null),t.dialogue,.95,r.voiceAt),t.levels.music&&d(i,t.music,.475,r.voiceAt),d(s,t.effects,.29,r.seal-Nl),()=>{for(let{source:p,gain:f}of u){if(!o.delete(p))continue;let h=n.currentTime;f.cancelScheduledValues?.(h),f.setTargetAtTime(0,h,.004),p.stop(h+.025)}}}var fo={hard:17.8,nightmare:16.5},uc=262,Hl={hard:.418,nightmare:.657},Fi=(t,e,r)=>t+(e-t)*r;function zm(t,e){let r=t.tier==="hard";return t.stage!=="run"||t.deaths||!fo[t.tier]?{}:!r&&e>=fo.nightmare&&t.beat==="arrival"?{z:-1}:e<1&&t.player.z>(r?uc:11.6)-.76?{z:-.34}:{}}function Mm(t,e,r,a,i){let l=Math.max(e,E(r,0,15)),s=E(l,.18,.26)*(1-E(l,.81,.91)),n=t.rival;return i&&n?{...n,opacity:Math.max(n.opacity,s)}:l>=.91&&n?{...n,opacity:n.opacity*E(l,.91,1)}:{x:-2.35,y:-5.25,z:uc-35+Qi*a,yaw:0,clip:"walk_combat_loop_f_0",time:a,loop:!0,inverted:!0,opacity:s}}function Pm(t,e,r=fo[t.tier],a=!1){let{tier:i,player:l,beat:s,t:n}=t,o=i==="hard",c=s==="rise";if(!r||t.deaths||(o?t.stage!=="run"||t.route||t.d>=-35:i!=="nightmare"||!(s==="arrival"||c)))return t.opening=null;let u=sa(e/r,0,1),d=o?t.d- -68:11.6-Math.hypot(l.x,l.z),p=Math.hypot(l.x,(o?uc:11.6)-l.z),f=!!(t.opening?.movedRelease||p>1.08||t.air||l.dashing),h=!!(t.opening?.release||f),m=h&&!t.opening?.release,v=!!t.opening?.fast||d>(o?4:1.35)||c,x=o?E(d,12,23):c?E(n,.11,.72):0,g=(o?1-E(u,.88,1):1)*(1-x),w=o&&u>=1||x>=1,y=Math.max(u,E(d,0,10)),b=o?E(y,.349,.384)*(1-E(y,.422,.536)):0,k=o?E(y,.49,.649):0,M=o?0:E(u,.763,.823)*(1-E(u,.881,.936))*(1-+h),P=t.active?t.opening?.started??t.clock-e:void 0,z=P==null?0:t.clock-P,S=t.opening?.onPath||h&&u<.18,L=o?Mm(t,u,d,z,S):{x:0,y:0,z:0,yaw:0,clip:"idle_combat",time:t.clock,loop:!0,opacity:c?1-E(n,.61,.72):1};return o&&!w&&(t.rival=L),t.opening={tier:i,opening:!0,time:e,base:e,duration:r,progress:u,reduced:a,done:w,fade:g,fast:v,started:P,onPath:S,release:h,movedRelease:f,cut:m,view:t.opening?.view,look:b,witness:k,shadow:M,x:L.x,z:L.z,yaw:L.yaw,hero:l,boss:L}}function Il(t,e,r){return{x:Fi(t.x,e.x,r),y:Fi(t.y,e.y,r),z:Fi(t.z,e.z,r),distance:Fi(t.distance,e.distance,r),pitch:Fi(t.pitch,e.pitch,r),yaw:Fi(t.yaw,e.yaw,r)}}function Sm({progress:t,hero:e,boss:r}){let a=E(t,.015,.24),i=E(t,.24,.37),l={x:e.x,y:-2.18+.43*a-.7*i,z:e.z,distance:2.54+1.62*a-1.73*i,pitch:.81+.052*i,yaw:2.23+.83*E(t,0,.38)};if(t<Hl.hard)return l;let s=E(t,Hl.hard,.548),n={x:r.x+.03,y:2.78-.31*s,z:r.z,distance:2.43+1.39*s,pitch:-.184-.09*s,yaw:-.09-.38*s},o={x:e.x-.53,y:e.y+.55,z:e.z-4.6,distance:8.85,pitch:.056,yaw:-.293};return Il(n,o,E(t,.522,.651))}function _m({progress:t,hero:e}){let r={x:0,y:5.18,z:-21,distance:16.7,pitch:-.115,yaw:0},a={x:.12,y:-.37,z:0,distance:6.3,pitch:-.033,yaw:-.05},i={x:-.13,y:.44,z:0,distance:2.26,pitch:-.135,yaw:-.26},l=Il(r,a,E(t,.045,.305));if(t<Hl.nightmare)return Il(l,i,E(t,.308,.633));let s=E(t,Hl.nightmare,.845),n={x:e.x,y:-1.88+.14*s,z:e.z-.43,distance:4.74-.23*s,pitch:.53-.08*s,yaw:1.68-.4*s},o={x:e.x-.55,y:e.y+.37,z:e.z-1.87,distance:6.95,pitch:-.069,yaw:.11};return Il(n,o,E(t,.835,.957))}function Cm(t,e,r,a){if(!r||r.done||r.reduced)return!1;let{hero:i,progress:l}=r,{look:s}=t,{yaw:n,pitch:o,distance:c}=s,u=r.view??={yaw:n,pitch:o,distance:c,releaseBlend:0,manual:!1,released:!1};if(l>=1)return!1;if(r.movedRelease||r.release&&!u.manual)return r.release=!0,u.released||(u.released=!0,t.boom=c*(t.camera.aspect<1?1.18:1),t.focus=i.y),!1;if((Math.hypot(n-u.yaw,o-u.pitch)>.28||Math.abs(c-u.distance)>.45)&&(r.release=!0,u.manual=!0),u.manual&&(u.releaseBlend=Math.min(1,(u.releaseBlend??0)+(a>0?a/.35:0)),u.releaseBlend>=1))return u.released||(u.released=!0,t.boom=c*(t.camera.aspect<1?1.18:1),t.focus=i.y),!1;let d={x:i.x,y:i.y,z:i.z,yaw:n,pitch:o,distance:c},p=r.tier==="hard",f=p?Sm(r):_m(r),h=r.directing?E(l,.67,.782):E(l,.777,.931),m=Math.max(p?h:E(l,.902,.999),E(u.releaseBlend??0,0,1)),v=Il(f,d,m);s.yaw=v.yaw,s.pitch=v.pitch,s.distance=v.distance;let x=Hl[r.tier];return(u.last==null||u.last<x&&l>=x)&&(t.boom=v.distance*(t.camera.aspect<1?1.18:1),t.focus=v.y),u.last=l,t.follow({hero:v,boss:v,events:[],lock:null,visualTime:e.clock},a),Object.assign(s,{yaw:n,pitch:o,distance:c}),!0}function Lm(t,e){let r=_d(t),a,i,l,s,n;function o(){l=void 0,r.silence()}function c(d){o(),s=d,i=0,n=1/0,a=null}function u(d,p,f,h,m,v){if(e&&a?.done)return a;let x=s&&d.tier==="hard"&&!d.deaths;m&&l!=null&&(i+=Math.max(0,h-l)*.001);let g=x&&!e&&!d.chasing&&i<13.98;if(g&&f?.jump)return d.startChase(),c(!1),d.opening=null,d.step(p,{}),null;if(x&&!e&&i>=13.98&&d.startChase(),d.step(p,e||g?zm(d,i):f),!s)return null;if(l=m&&d.active?h:void 0,a=Pm(d,i,void 0,v),!a||a.done)return o(),s=!1,a;a.directing=g,x&&!e&&!g&&(a.release=!0);let w=d.tier+"-opening";return m&&r.prepare(w),a.fast&&!Number.isFinite(n)&&(n=(d.tier==="hard"?[4.18,6.22,7.91,11.54,13.84,15.69]:[1.16,2.76,4.29,5.27,7.42,9.62,12.63,15.58]).find(y=>y>i+.06)??a.duration),a.matte=.77*(1-+a.release)*a.fade,a.speaking=d.active&&i<Math.min(n,a.duration),a.caption=a.speaking?Sd(w,i):"",r.update(w,i,m&&a.speaking,Math.min(n,a.duration)),a.fast&&(a.matte*=1-E(i,n-.5,n)),a}return{step:u,reset:c,silence:o,get frame(){return a}}}var Ad=class Td extends Ae{constructor(e,r={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let a=this,i=r.color!==void 0?new Nc(r.color):new Nc(8355711),l=r.textureWidth||512,s=r.textureHeight||512,n=r.clipBias||0,o=r.shader||Td.ReflectorShader,c=r.multisample!==void 0?r.multisample:4,u=new ch,d=new me,p=new me,f=new me,h=new St,m=new me(0,0,-1),v=new Wt,x=new me,g=new me,w=new Wt,y=new St,b=new ad(l,s,{samples:c,type:uh}),k=new Le({name:o.name!==void 0?o.name:"unspecified",uniforms:dh.clone(o.uniforms),fragmentShader:o.fragmentShader,vertexShader:o.vertexShader});k.uniforms.tDiffuse.value=b.texture,k.uniforms.color.value=i,k.uniforms.textureMatrix.value=y,this.material=k,this.onBeforeRender=function(M,P,z){let S=this.getReflectionCamera(z);if(p.setFromMatrixPosition(a.matrixWorld),f.setFromMatrixPosition(z.matrixWorld),h.extractRotation(a.matrixWorld),d.set(0,0,1),d.applyMatrix4(h),x.subVectors(p,f),x.dot(d)>0&&this.forceUpdate===!1)return;x.reflect(d).negate(),x.add(p),h.extractRotation(z.matrixWorld),m.set(0,0,-1),m.applyMatrix4(h),m.add(f),g.subVectors(p,m),g.reflect(d).negate(),g.add(p),S.position.copy(x),S.up.set(0,1,0),S.up.applyMatrix4(h),S.up.reflect(d),S.lookAt(g),S.far=z.far,S.updateMatrixWorld(),S.projectionMatrix.copy(z.projectionMatrix),S.projectionMatrix.elements[8]*=-1,S.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(a.matrixWorld),u.setFromNormalAndCoplanarPoint(d,p),u.applyMatrix4(S.matrixWorldInverse),v.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=S.projectionMatrix;S.isOrthographicCamera?(w.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],w.z=-z.far,w.w=1):(w.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],w.z=-1,w.w=(1+L.elements[10])/L.elements[14]),v.multiplyScalar(2/v.dot(w)),L.elements[2]=v.x,L.elements[6]=v.y,S.isOrthographicCamera?(L.elements[10]=v.z-n,L.elements[14]=v.w-1):(L.elements[10]=v.z+1-n,L.elements[14]=v.w),a.visible=!1;let C=M.getRenderTarget(),A=M.xr.enabled,T=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(b),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(P,S),M.xr.enabled=A,M.shadowMap.autoUpdate=T,M.setRenderTarget(C);let _=z.viewport;_!==void 0&&M.state.viewport(_),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),a.material.dispose()},this.getReflectionCamera=function(M){let P=this._reflectionCameras.get(M);return P===void 0&&(P=M.clone(),this._reflectionCameras.set(M,P)),P}}};Ad.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function dc(t,{shader:e,uniforms:r,clock:a,rate:i,width:l,height:s,clipBias:n}){let o,c=-1/0,u=new St;return d=>{if(t.visible=!d,d&&!o){o=new Ad(t.geometry,{shader:e,multisample:0,textureWidth:l,textureHeight:s,clipBias:n}),o.position.copy(t.position),o.rotation.copy(t.rotation),Object.assign(o.material.uniforms,r);let p=o.onBeforeRender;o.onBeforeRender=function(f,h,m){a.value-c<1/i&&(a.value!==c||u.equals(m.matrixWorld))||(c=a.value,u.copy(m.matrixWorld),p.call(this,f,h,m))},t.parent.add(o)}return o&&(o.visible=d),d||(c=-1/0),d?o:t}}var Ga=t=>(t+8)%8,ia=8,Kr=3.35,Hs=5.32;function Rd({x:t,z:e}){return t*t+e*e<Kr*Kr?ia:Ga(Math.floor(Fr(t,e)*4/mt))}function t0(t){let e=(t+.5)*mt/4;return t===ia?{id:t,x:0,z:0,yaw:0}:{id:t,x:Hs*ce(e),z:Hs*ie(e),yaw:e+mt}}function Am(t,e,r){let a=u=>ml(t.state.seed,1,"future-"+u,2)?1:-1,i=t.rules.tier,l=a("turn"),s=Rd(r),n=s===ia?l===1?3:4:s,o=[];function c(u,d=null){o.push({site:t0(u),twin:d===null?null:t0(d)})}if(i==="nightmare"){let u=e.mind.side||a("habit"),d=Ga(n+4+a("across")),p=Ga(n+2*a("last"));c(n,Ga(n+u)),c(ia),c(d,Ga(d+u*a("exchange"))),c(ia),c(p,Ga(p-u))}else if(c(n),c(Ga(n+l)),i==="hard"){let u=a("reverse")===1?2:0;c(Ga(n+u*l)),c(Ga(n+(u-1)*l))}return o}function Hr(t,e,r,a){let i=r.steps[r.index].site;t.emit("morrow",e,i.x,0,i.z,{cue:a,note:r.index,pane:i.id===ia?-1:i.id,site:i})}function Ur(t,e,r){t.stage=e,t.frame=t.progress=0,t.duration=r}function Tm(t,e,r){let a=e.mind,i=a.future={clock:0,strength:0,tier:t.rules.tier,index:0,steps:Am(t,e,r),depth:Array(9).fill(0),off:0};a.chain=a.roll=a.recording=a.flying=null,a.routePane=-1,e.present=e.solid=r.locked=!1,e.stun=e.trail=e.y=0,r.target=null,Ur(i,"lift",65),Hr(t,e,i,"foresee")}function a0(t,e,r){Ur(r,"preview",r.tier==="easy"?62:r.tier==="hard"?49:55),Hr(t,e,r,"vision")}function Fn(t,e,r,a){let{site:i}=a.steps[a.index],l=a.index?a.tier==="easy"?99:a.tier==="hard"?86:92:Math.max(108,Math.ceil(60*ze(i.x-r.x,i.z-r.z)/4.45)+24);Ur(a,"run",l),Hr(t,e,a,"toll")}function Rm(t){let{stage:e,index:r,progress:a,tier:i}=t,{site:l,twin:s}=t.steps[r],n=t.steps[r-1]?.site.id;for(let o=0;o<9;o++){let c=0;if(e==="preview"||e==="rewind")c=o===l.id||o===s?.id?0:.16,e==="rewind"&&(c*=1-a);else if(e==="run"){let d=!r||o===n||o===s?.id||i==="hard"&&(o===Ga(n+1)||o===Ga(n-1));o!==l.id&&(c=d?.18*Ce((a-.18)/.78):1),i!=="easy"&&o===l.id&&(c=.18*Ce((a-.18)/.78))}else e==="break"||e==="fall"?c=o===l.id?0:1:e==="restore"&&o!==l.id&&(c=1-Ce(a*1.65));let u=t.depth[o];t.depth[o]=u<c?Math.min(c,u+.048):Math.max(c,u-.082)}}function Fm(t,e,r,a){Ur(a,"fall",28),r.held=!0,r.action=r.queue=r.airJump=null,a.height=r.y,Hr(t,e,a,"plunge")}function Im(t,e,r){let a=e.mind.future;a.clock+=t.tick;let i=a.progress=++a.frame/a.duration;if(a.strength=a.stage==="restore"?1-Ce(i):Ce(a.clock),Rm(a),a.stage==="lift")ae(e,"parry_l",Math.min(.34,a.clock)),e.y=-2.4*Ce(i*1.6),i>=1&&a0(t,e,a);else if(a.stage==="preview"&&i>=1)a.index+1<a.steps.length?(a.index++,a0(t,e,a)):(Ur(a,"rewind",57),Hr(t,e,a,"rewind"));else if(a.stage==="rewind"&&i>=1)a.index=0,Fn(t,e,r,a);else if(a.stage==="run"){let l=Rd(r);if(a.off=a.depth[l]>.42&&r.y<.06?a.off+1:0,a.off>=11||i>=1&&l!==a.steps[a.index].site.id)return Fm(t,e,r,a);i>=1&&(Ur(a,"break",21),Hr(t,e,a,"survive"))}else if(a.stage==="break")i>=1&&(a.index+1===a.steps.length?(Ur(a,"restore",60),Hr(t,e,a,"restore")):(a.index++,Fn(t,e,r,a)));else if(a.stage==="fall"){r.y=a.height-8*i*i;let l=t.content.weapons.get(r.weapon).motion.fall;if(ae(r,l.clip,Math.min(a.frame*t.tick,l.hold??1/0),!l.hold),i>=1){let s={easy:110,hard:135,nightmare:160}[a.tier];if(t.emit("hurt",r,r.x,1,r.z),t.flashes.set(r,1),t.harm(r,s),!r.alive||t.result)return!1;let n=a.steps[a.index].site;r.held=!1,r.opacity=1,r.x=n.x,r.z=n.z,r.y=0,a.off=0,a.index+1===a.steps.length?(Ur(a,"restore",60),Hr(t,e,a,"restore")):(a.index++,Fn(t,e,r,a))}}else if(a.stage==="restore"&&(a.frame===1&&(e.x=e.z=0),e.y=-2.4*(1-Ce((i-.35)/.65)),i>=1))return e.mind.future=null,!0;return!1}var r0=Math.PI*2,Ze=12.65;function Dm(){let t=document.createElement("canvas"),e=t.width=t.height=2048,r=t.getContext("2d"),a="#fc0400",i="#10fe00",l="#0000ff";r.fillStyle="#000",r.fillRect(0,0,e,e),r.translate(e/2,e/2),r.scale(e/(Ze*2),e/(Ze*2)),r.lineJoin="round";function s(p,f,h=0){r.save(),r.rotate(h);for(let m=0;m<p;m++)f(m),r.rotate(r0/p);r.restore()}function n(p,f){f?(r.lineWidth=f,r.strokeStyle=p,r.stroke()):(r.fillStyle=p,r.fill())}function o(p,f,h){r.beginPath();for(let m=0;m<p.length;m+=2)r.lineTo(p[m],p[m+1]);n(f,h)}function c(p,f,h,m=0,v=0){r.beginPath(),r.arc(m,v,p,0,r0),n(f,h)}function u(p,f,h,m){o([0,p-f,h,p,0,p+f,-h,p,0,p-f],m),o([0,p-f,h,p,0,p+f,0,p-f],"#04050a"),o([0,p-f,h,p,0,p+f,-h,p,0,p-f],a,.018)}for(let p of[1.28,2.09,2.32,4.72,4.81,7.32,7.52,9.85,10.69,10.96,11.7,11.85,12.24,12.51])c(p,a,p>11?.039:.018);for(let p of[2.22,7.39,10.84,12.15])c(p,i,.015);s(64,p=>{o([0,11.89,0,12.19],a,.021),p%2===0&&o([0,7.32,0,7.53],i,.027),p%8!==0&&o([0,10.02,0,10.64],"#751e00",.014),p%4===0?u(11.99,.14,.068,i):c(.028,a,0,0,12)}),s(16,p=>{o([0,2.32,0,9.85],"#472900",.014),o([-.11,2.35,0,3.94,.11,2.35],i,.012),p%2===0&&u(2,.17,.058,i),r.beginPath(),r.arc(0,7.37,2.49,.04,Math.PI-.04),n("#a84400",.018),r.beginPath(),r.arc(0,7.37,2.38,.09,Math.PI-.09),n("#833500",.012),o([-.12,9.84,0,9.13,.12,9.84],a),o([-.23,9.84,0,8.34,.23,9.84],a,.021),o([0,9.95,.9,10.18,1.95,10.54],i,.02),o([0,9.95,-.9,10.18,-1.95,10.54],i,.02)},Math.PI/8),s(8,()=>{for(let p of[-1,1])r.save(),r.scale(p,1),r.beginPath(),r.moveTo(0,1.52),r.bezierCurveTo(2.53,3.58,1.36,4.38,.23,6.14),r.bezierCurveTo(-.55,7.54,1.66,9.4,3.83,9.08),n("#c02d00",.024),r.beginPath(),r.moveTo(.25,2.4),r.bezierCurveTo(1.96,4.28,.09,4.62,.04,7.27),n("#800000",.014),o([.3,10.91,1.11,11.36,1.76,10.95],a,.033),o([.24,11.2,1.14,11.64,3.38,10.61],a,.015),r.restore();o([0,7.4,.13,7.94,0,9.25,-.13,7.94,0,7.4],a,.016),o([0,9.25,0,12.58],l,.031),u(10.39,.43,.126,a),u(11.38,.45,.29,l),c(.372,a,.028,0,11.38),c(.16,i,.017,0,7.41)},Math.PI/8),s(16,p=>{let f=p%2?1.11:1.94;o([0,.26,.096,.67,0,f,-.096,.67,0,.26],a,.018),o([0,.29,.064,.68,0,f-.106],p%2?a:i)}),c(.31,a,.035),u(0,.23,.152,l);let d=new ec(t);return d.anisotropy=8,d}var Fd=`
  uniform vec4 uGlass;
  varying vec4 vShard;
  varying vec3 vPoint;
  varying vec4 vMirror;
`,jm=`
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
  }`,Bm=`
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
`,Id=Th,Em=`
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
  }`;function Wm(t,e,r){let a=e.uDoorSite={value:new Wt},i=e.uDoorLight={value:new me},l=new Ae(new Mi(3.6,4.4),new Le({uniforms:{uDoorSite:a,uDoorLight:i},side:qe,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:ga,vertexShader:`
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
        ${xe}
      }`}));l.name="Silver doorway",l.visible=!1,t.add(l);let s=(n,o)=>{let c=n?.exit,u=n?.stage,d=u==="leave"?E(n.progress,.41,1):u==="still"?1:u==="return"?1-E(n.progress,0,.64):0;if(l.visible=!!c&&d>0,!l.visible){i.value.set(0,0,0);return}let p=o?1:d;l.position.set(c.x,r+2.2,c.z),l.rotation.y=c.yaw,a.value.set(c.x,c.z,Math.sin(c.yaw),Math.cos(c.yaw)),i.value.set(.014+.42*E(p,.33,.99),3.15*E(p,0,.74),o?d:E(d,0,.52))};return s.dispose=()=>{l.removeFromParent(),l.geometry.dispose(),l.material.dispose()},s}var Ke=-.005,wi=5.12,aa=38,ft=Math.sqrt(Ze**2-(wi/2)**2);function Om(t=aa){let e=wi/2,r=Math.acos(e/Ze),a=new ph;return a.absarc(0,0,Ze,-r,Math.PI+r,!1),t>ft&&(a.lineTo(-e,-t),a.lineTo(e,-t)),a.closePath(),new fh(a,96)}var ci=.2;function Dd(t){t.uFault??={value:new Wt(0,0,0,0)},t.uFractureDepth??={value:new Float32Array(ia+1)}}var pc=`
  uniform vec4 uFault;
  uniform float uFractureDepth[${ia+1}];
  float floorDepth(vec2 p) {
    if (uFault.x <= 0.) return 0.;
    int id = dot(p,p) < ${Kr**2} ? ${ia} :
      int(mod(floor(atan(p.x,p.y)*${4/Math.PI}),8.));
    return uFractureDepth[id];
  }
`,$m=`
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
  ${Bm}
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
    float rim = r-${Kr}+kink*.61;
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
      ${xe}
      return;
    }
    float pressure = vShard.x < 0. && vPoint.z < ${ft} ? floorDepth(vPoint.xz) : 0.;
    if (pressure > ${ci}) discard;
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
    ${Em}
    // Feather the reflected sky into the real sky behind the audience.
    float horizon = uHorizon*smoothstep(10.,12.25*(1.+2.*uHorizon),radius);
    gl_FragColor = vec4(c, mix(opacity,1.,uTransit.z)*(1.-horizon));
    ${xe}
  }`,Dl=12;function qm(){let t=new _t,e=vt(38126),r=[-1.2,-1.2,0,1.2,-1.2,0,1.2,1.2,0,-1.2,1.2,0],a=Array(12).fill(0),i=[0,1,2,0,2,3];for(let l=0;l<96;l++){let s=r.length/3,n=e(),o=e(),c=.008+.039*n;r.push(-c,0,0,c,0,0,0,0,c,0,1,0),i.push(s,s+1,s+3,s+1,s+2,s+3,s+2,s,s+3);for(let u=0;u<4;u++)a.push(l*2.39996+o*.36,n,o)}return t.setIndex(i),t.setAttribute("position",new ye(r,3)),t.setAttribute("detail",new ye(a,3)),t.setAttribute("target",new lt(new Float32Array(Dl*4),4).setUsage(gt)),t.setAttribute("kind",new lt(new Float32Array(Dl),1).setUsage(gt)),t}var Gm=`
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
  }`,Ym=`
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
    ${xe}
  }`;function Nm(t,e){let r=qm(),{target:a,kind:i}=r.attributes,l={value:1},s=new Ae(r,new Le({vertexShader:Gm,fragmentShader:Ym,uniforms:{uCracks:e,uMotion:l},transparent:!0,blending:ga,depthWrite:!1,side:qe,forceSinglePass:!0}));return s.frustumCulled=!1,s.name="Morrow | Footfall echoes",t.add(s),(n,o,c)=>{l.value=+!o;let u=0;for(let{x:d,d:p,age:f,radius:h,harmless:m}of n.hazards){if(u>=Dl)break;a.setXYZW(u,d,p,h,f+(f>=0?n.retry:0)),i.setX(u++,m?0:1)}if(n.bait&&u<Dl){let{x:d,d:p,age:f}=n.bait;a.setXYZW(u,d,p,Ya,f-1.65+n.retry),i.setX(u++,Math.hypot(d,p-Gl)<=Ya?2.5:2)}n.open&&u<Dl&&c<.11&&(a.setXYZW(u,0,Gl,Ya,n.openAge),i.setX(u++,3)),r.instanceCount=u,s.visible=u>0,u&&(a.needsUpdate=i.needsUpdate=!0)}}function Hm(){let t=[],e=[],r=[];function a(l,s,n,o){function c(d,p,f,h,m){let v=t.length/3;for(let[x,g,w]of[d,p,f,h])t.push(x,g-194,w),e.push(l,s,n,m);r.push(v,v+1,v+2,v,v+2,v+3)}if(c(...o,0),!n)return;let u=o.map(([d,p])=>[l+(d-l)*.87,s+(p-s)*.81,-.56]);for(let d=0;d<4;d++){let p=(d+1)%4;c(o[d],o[p],u[p],u[d],1)}c(...u,1)}for(let l=-6;l<194;){let s=l+(l>=112&&l<120?.25:2);if(l>=130&&l<168)for(let n of[-5.4,0,5.4])a(n,l+1,1,[[n-1.86,l,0],[n+1.86,l,0],[n+1.86,l+2,0],[n-1.86,l+2,0]]);else for(let n of[-1,1]){let o=n*co(l),c=n*co(s);a(o*.5,(l+s)*.5,0,[[0,l,0],[o,l,0],[c,s,0],[0,s,0]])}l=s}let i=new Ot;return i.setAttribute("position",new ye(t,3)),i.setAttribute("panel",new ye(e,4)),i.setIndex(r),i}var jd=`
  uniform vec4 uWay;
  uniform vec4 uTurn;
  uniform vec2 uShear;
  uniform float uStress;
  varying vec4 vMirror;
  varying vec3 vWorld;
  varying vec4 vPanel;
  varying vec3 vRoad;
`,i0=`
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
  }`,l0=`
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
    float cage = abs(r-${Ya});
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
        vec2 center = p.y<27. ? vec2(${qi[0].x},${qi[0].d}) : vec2(${qi[1].x},${qi[1].d});
        vec2 q = (p-center)/vec2(${Yl.x},${Yl.d});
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
    float delta = p.y-${Fl}.;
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
    if (p.y>=168.) c += seal(p-vec2(0.,${Gl}.));
    if (uShear.x>0. && p.y<168.) {
      float wake = abs(p.y-uShear.x);
      float crack = texture2D(uCracks,(p-vec2(uWay.y,uShear.x))*.18+.5).r;
      c += ice*exp(-wake*3.)*(.43+1.4*crack);
    }
    gl_FragColor = vec4(c,1.);
    ${xe}
  }`,Um=new Set(["rise","record","replay","stairs","seal","launch"]);function Zm(t,e,r,a,i){let l=new Nt;l.name="Morrow | Suspended mirror",t.add(l);let s={value:0},n={uWay:{value:new Wt},uTurn:{value:new Wt},uShear:{value:new Sa},uStress:{value:0},uPlayer:r.uPlayer,uCracks:a.floor.material.uniforms.uCracks,uSky:{value:i}},o=new Ae(Hm(),new Le({vertexShader:i0,fragmentShader:l0,defines:{STATIC_MIRROR:1},uniforms:{...n,textureMatrix:{value:new St}}}));o.rotation.x=-Math.PI/2,o.position.y=Ke,l.add(o);let c={vertexShader:i0,fragmentShader:l0,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new St}}},u=dc(o,{shader:c,uniforms:n,clock:s,rate:1,width:1152,height:1152,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));u.material.side=qe,u.renderOrder=-2;let d=Nm(l,n.uCracks),p,f=(h,m)=>{if(l.visible=h?.tier==="nightmare"&&Um.has(h.beat)&&(h.beat!=="rise"||h.t>3)&&(h.beat!=="launch"||h.t<1.6),(!l.visible||h.front<0)&&(p=void 0),!l.visible)return;h.front>0&&h.stage!=="miss"&&!h.air&&(p??=h.clock),n.uShear.value.set(h.front,p==null?-1:h.clock-p),s.value++;let v=h.beat==="rise"?1-E(h.t,3,5):0,x=h.beat==="launch"?E(h.t,0,1.6):0,g=h.stage==="miss"&&h.beat==="stairs"&&h.d>=129?E(h.retry,0,.6):0;n.uStress.value=h.stress,n.uWay.value.set(h.d,h.lane,h.pulse,+!m),n.uTurn.value.set(v,x,h.open?h.openAge:-1,g),d(h,m,x)};return f.dispose=()=>{l.removeFromParent(),l.traverse(h=>{h.isReflector&&h.dispose?.(),h.geometry?.dispose?.(),h.material?.dispose?.()})},f}function ho(t){let e=vt(190207),r=[],a=[],i=[],l=[];function s(o,c,u,d=0){let p=(o[0]+c[0]+u[0])/3,f=(o[1]+c[1]+u[1])/3,h=(o[2]+c[2]+u[2])/3,m=e();for(let v of[o,c,u])r.push(...v),a.push(p,f,h,m),l.push(d);i.push(1,0,0,1,0,0)}t(s,e);let n=new Ot;return n.setAttribute("position",new ye(r,3)),n.setAttribute("center",new ye(a,4)),n.setAttribute("edge",new ye(i,2)),n.setAttribute("tag",new ye(l,1)),n}function Xm(t,e){let r=Array.from({length:48},(i,l)=>(l+e()*.47)*Math.PI*2/48),a;for(let i of[.084,.19,.37,.54,.66,.79,.91,1]){let l=r.map(s=>{let n=s+.044*(e()-.5),o=Ze*(i===1?1:i+(e()-.5)*.084);return[o*Math.cos(n),o*Math.sin(n),0]});for(let s=0;s<48;++s){let n=(s+1)%48;a?(t(a[s],l[s],l[n]),t(a[s],l[n],a[n])):t([0,0,0],l[s],l[n])}a=l}}function Km(t,e){for(let[a,i,l,s,n]of[[-5.9,1.5,-2,1.62,.97],[5.1,.18,1.75,1.37,1.04],[2.9,3,-5.1,1.29,.9],[-2,0,-.8,3.28,1.12]]){let o=Array.from({length:11},(c,u)=>{let d=(u+e()*.37)*Math.PI*2/11;return[a+Math.cos(d)*s*(.86+e()*.3),i+Ke,l+Math.sin(d)*n]});for(let c=0;c<11;c++){let u=o[c],d=o[(c+1)%11];t([a,i+Ke,l],u,d,1),t(u,d,[a-s*.32,i-.74,l+.37],2)}}let r=[[-.82,1],[-.11,.1],[.68,.63],[.64,.98],[.49,2.12],[-.28,2.54],[-.55,1.724]].map(([a,i])=>[a,i,-1.85]);for(let a=0;a<r.length;a++)t([0,1.38,-1.85],r[a],r[(a+1)%r.length],3);for(let a=0;a<580;a++){let i=e()*Math.PI*2,l=4.3+e()**2*11,s=Math.cos(i)*l,n=1+Math.sin(i)*l,o=e()*16-8,c=.014+.86*e()**8,u=c*(.14+.54*e());t([s-u,n,o],[s+.67*u,n-.52*c,o-.36*c],[s+u,n+c,o+u],4)}}var Bd=`
  varying vec3 vWorld, vEdge;
  varying vec4 vCut;
  uniform samplerCube uSky;
  uniform float uTime, uMotion;
  const vec3 silver = vec3(.45,.72,1.);
  const vec3 gold = vec3(1.53,.72,.24);
  const vec3 pearl = vec3(1.,.91,.76);
`,Ed=`
  ${Bd}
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
`,Wd=`
  ${Bd}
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
`,s0=`
  ${Ed}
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
      float release = max(0.,uTime-${hi}-(pane ? .0 : .034*r));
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
`,n0=`
  ${Wd}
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
      float shock = uTime-${hi};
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
    ${xe}
  }
`;function o0(t){return ho((e,r)=>{let a=t?6:13;for(let i of t?[-4,0,4]:[-1,1]){let l;for(let s=0;s<=6;s++){let n=[];for(let o=0;o<=a;o++){let c=(o+(o&&o<a?.7*(r()-.5):0))/a,u=(s+(s&&s<6?.61*(r()-.5):0))/6,d=t?c*2-1:c*18,p=(2*u-1)*(t?3:4.6);n.push([d,p,0]),!(!l||!o)&&(e(l[o-1],n[o-1],n[o],i),e(l[o-1],l[o],n[o],i))}l=n}}})}var Vm=`
  ${Ed}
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
`,Jm=`
  ${Wd}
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
    ${xe}
  }
`;function Qm(t,e){let r={value:1};function a(c,u,d,p,f){let h=new Le({vertexShader:d,fragmentShader:p,uniforms:{uSky:{value:e},uMotion:r,uTime:{value:0},...f},side:qe,transparent:!0,depthWrite:!1,forceSinglePass:!0}),m=new Ae(u,h);return m.name="Morrow | "+c,m.visible=m.frustumCulled=!1,t.add(m),m}let i=a("Broken oculus",ho(Xm),s0,n0,{uFloor:{value:!1}}),l=a("Suspended fragments",ho(Km),s0,n0,{uFloor:{value:!1}}),s=o0(!1),n=[s,s,o0(!0)].map((c,u)=>{let d=a("Falling glass "+(u+1),c,Vm,Jm,{uLens:{value:u===2},uOpening:{value:new Sa}});return d.rotation.x=-Math.PI/2,d}),o=(c,u)=>{let d=c?.tier==="nightmare"?c.beat:null,p=d==="rise"&&c.t<2.5,f=d==="suspend"||d==="launch"&&c.t>2;if(r.value=u?0:1,i.visible=f||p,l.visible=f,i.visible){let h=d==="launch"?c.t-4:c.t;i.material.uniforms.uTime.value=h,i.material.uniforms.uFloor.value=p,l.material.uniforms.uTime.value=h,p?(i.position.set(0,Ke+.006,0),i.rotation.set(-Math.PI/2,0,0),i.scale.setScalar(1)):(i.position.set(0,1,-7.5),i.rotation.set(0,0,.071),i.scale.setScalar(.87))}for(let h=0;h<n.length;h++){let m=n[h],v=d==="return"&&c.gates[h],x=v?c.t-v.at:-4;if(m.visible=x>-3.58&&x<.38,!m.visible)continue;let{uniforms:g}=m.material;g.uTime.value=x,g.uOpening.value.set(v.x,v.radius);let w=x*9.6;m.position.set(0,w,6.1+.51*w)}};return o.dispose=()=>{let c=new Set;for(let u of[i,l,...n])u.removeFromParent(),c.add(u.geometry),u.material.dispose();for(let u of c)u.dispose()},o}var{pitch:In,distance:c0}=Vo(),ev=1.38;function Od(t){let{beat:e,t:r}=t;return e==="suspend"?E(r,5.58,6.5):e==="return"?1-E(r,10.55,12.46):0}function tv(t,e,r,a=In){let{beat:i,t:l,d:s}=e,n=i==="rise"?E(l,.64,2.4)*(1-E(l,3.4,5)):0,o=i==="record"||i==="replay"||i==="stairs"||i==="seal",c=i==="record"?E(s,0,9)*(1-E(s,40,51)):0,u=o?E(s,43,55)*(1-E(s,108,117)):0,d=o?E(s,104,117)*(1-E(s,129,144)):0,p=o?E(s,155,174):0,f=i==="launch"?E(l,0,3.5):i==="suspend"?1:0,h=Od(e),m=i==="arrival"?1:i==="rise"?1-E(l,.48,1.28):i==="land"?E(l,0,.42)*(1-E(l,.62,2.21)):0,v=i==="launch"?1-E(l,0,1.61):0,x=i==="suspend"?E(l,.55,5.48)*(1-E(l,5.64,6.5)):0,g=In+.23*c+.16*u+.27*d+.36*(p+v),w=c0+1.25*c+2.65*u+2.36*d+3.65*(p+v)+(r?1.8:4.5)*f;t.yaw+=r?.18*f*(1-h):.48*x,r||(g+=.1*m-.17*n-.086*Math.sin(Math.PI*f),t.yaw+=.2*m+.29*n-.2*Math.sin(Math.PI*f),w+=2.2*n-.82*m-5.6*x);let y=g+(a-In);g=y+(1.085-y)*h,w+=(9.8-w)*h,t.distance=Math.max(2.25,w+(t.distance-c0)),t.pitch=sa(g+(t.pitch-a),-.45,ev)}function av(t,e,r,a,i,l){let s=Zm(t,e,r,a,i),n=Qm(t,i),o=(c,u)=>{if(s(c,u),n(c,u),!c)return;let{beat:d,t:p,d:f,player:h,drop:m}=c,v=d==="arrival"||d==="rise"&&p<.72,x=d==="return"||d==="land",g=v||d==="land",w=d==="rise"?E(p,.72,4.72):v?0:x?1-E(m,106,135):1,y=d==="rise"?E(p,.65,1.83):v?0:x?1-E(m,94,134):1,b=d==="launch"?E(p,0,4):d==="suspend"||x?1:0,k=d==="suspend"||x?Math.PI:1.25*E(f,41,54)-1.25*E(f,55,86)+Math.PI*E(f,116,155),M=v||d==="rise"?100*w:100+135*b,P=u?0:(Math.PI+k+2.18*Math.sin(b*Math.PI))*w,z=Math.cos(P),S=Math.sin(P);if(r.uRoll.value.set(z,-S,0,S,z,0,0,0,1),r.uTransit.value.set(y,0,0,c.landed),y){let L=r.uSource.value,C=7-5.25*b;L.set(L.x*(1-y)-C*S*y,L.y*(1-y)+C*z*y,L.z*(1-y)+(h.z-43)*y)}return d==="suspend"&&(r.uTime.value=u?0:c.clock-p),l.update({x:0,z:h.z,twist:P,light:y,phase:.53*E(f,50,56)*(1-E(f,97,119)),time:r.uTime.value,reduced:u,drop:u?0:m-M}),a.steps.pursuit.value=v||x?0:2,a.floor.visible=g||x&&m>4,a.floor.position.y=a.backing.position.y=Ke+(x?m-135:0),g};return o.dispose=()=>{s.dispose?.(),n.dispose?.()},o}var{pitch:u0}=Vo(),rv=-.24,d0=1.09,p0=1.38;function iv(t){let{tier:e,stage:r,beat:a,drop:i,launch:l,t:s}=t;return e==="nightmare"?a==="launch"?-135*E(s,0,1.6):a==="suspend"?-135:a==="return"?i-135:0:r==="launch"?-135*E(l,.52,1):r==="fall"||r==="miss"&&i>0?i-135:0}function lv(t,e,r,a,i){let{player:l,drop:s,d:n,clock:o,landed:c}=e,u=e.tier==="hard",d=e.tier==="nightmare";if(r?.directing){let M=e.openingLens??={yaw:0,pitch:u0,distance:t.look.distance};Object.assign(t.look,M)}let p=!d&&u?E(s,0,13)*(1-E(s,52,73)):0,f=d?Od(e):(e.launch?E(e.launch,.52,1):E(s,0,15))*(1-E(s,114,135));f>0?e.divePitch??=t.look.pitch:e.divePitch=null;let h=e.divePitch??u0,m=((d?1.085:1.14-.67*p)-h)*f,v=rv-m,x=d0+(p0-d0)*f-m;nf(t.look,v,x),t.look.pitch=sa(t.look.pitch,v,x);let{pitch:g,distance:w,yaw:y}=t.look;if(d)tv(t.look,e,i,h);else{let M=Math.sin(Math.PI*e.launch),P=u?E(n,-20,-8)*(1-E(n,5,12)):E(n,72,84)*(1-E(n,103,111)),z=u?0:E(n,15,23)*(1-E(n,33,41)),S=u?E(n,-67,-55)*(1-E(n,-38,-24)):E(n,40,49)*(1-E(n,52,59)),L=E(c,0,.34)*(1-E(c,1.27,2.25));if(t.look.pitch+=m+.26*P,u&&e.route==="towers"&&(t.look.pitch+=.19*E(n,10,19)*(1-E(n,63,75))),!i){if(t.look.pitch+=.19*z-.18*S+.24*L-.14*M+.34*E(e.retry,0,.74)*(1-f),t.look.yaw-=.31*M,u){let C=E(n,85,96)*(1-E(n,97,110));t.look.yaw+=.41*C+.19*p*Math.sin(s*.086),t.look.pitch+=.07*C}t.look.distance=Math.max(2.25,w+1.6*f+1.46*S+.92*p-1.86*L+3.1*M)}t.look.pitch=sa(t.look.pitch,-.45,p0)}let b=e.retry?{...l,y:Math.max(-.3,l.y)}:l,k=iv(e);Cm(t,e,r,a)||t.follow({hero:b,boss:b,events:[],lock:null,visualTime:o,floor:k},a),t.look.yaw=y,t.look.pitch=g,t.look.distance=w}function sv(t){if(t.stage==="miss")return"";let e=t.tier==="hard"?0:st.from;if(t.tier!=="nightmare"&&t.stage==="run"&&t.d>=e-11&&t.d<e&&Math.abs(t.player.x)<st.inner)return t.tier==="hard"?"◀ Towers     Mirrors ▶":"◀     ▶";if(t.beat==="seal"&&t.stage==="run"){if(!t.open&&!t.bait)return"Step onto the seal, then evade";if(t.open&&t.action!=="jump")return"Return to the seal and leap"}return""}function nv({tier:t,primary:e,rig:r,audio:a,cue:i}){let l=hm(),s=Lm(a,!1),n=r.arenaLimit,o,c;function u(p,f=!1){l.reset(),c=0,o=um(t,void 0,i,e,p,{autoRetry:!1}),s.reset(!f&&t!=="easy"),f&&o.startChase(),r.arenaLimit=212-(t==="hard"?-68:0),ro(r.look)}function d(p,f){let h=o;if(c+=p*1e3,s.step(h,p,l.read(f,h),c,!0,r.reduced),!h.done)return;s.reset(!1),r.arenaLimit=n,ro(r.look),o=null;let m=h.approach?.route==="nightmare"?"return":h.approach?"pursuit":"arena";return{start:h.player,approach:h.approach,stage:m}}return{reset:u,step:d,get journey(){return o},get opening(){return s.frame},follow(p){lv(r,o,s.frame,p,r.reduced)},silence:s.silence}}var vl=`
  uniform float time, reveal, gate, collapse, shock, stillness, arrival;
  varying vec2 p;
  varying vec3 pane;
`,ov=vl+`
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
`,cv=vl+fc+`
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
    ${xe}
  }`,uv=vl+fc+`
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
    ${xe}
  }`,dv=vl+`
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
  }`,pv=vl+fc+`
  void main() {
    float edge = 1.-abs(p.x)-abs(p.y);
    if(edge < 0.) discard;
    float glint=pow(abs(pane.y),19.);
    vec3 col=mix(cold,gold,step(.57,pane.x))*(.24+glint*3.+line(edge,.08)*.42);
    gl_FragColor=vec4(col,arrival*pane.z*(.21+.54*glint));
    ${xe}
  }`;function fv(t){let e=new Nt,r={};for(let d of["time","reveal","gate","collapse","shock","stillness","arrival"])r[d]={value:0};function a(d,p,f=ga,h,m){let v=new _t,x=new Mi(2,2);v.setAttribute("position",x.attributes.position),v.setIndex(x.index),h&&v.setAttribute(h,new lt(new Float32Array(m),4)),v.instanceCount=m?m.length/4:1;let g=new Le({vertexShader:d,fragmentShader:p,uniforms:r,side:qe,transparent:!0,depthWrite:!1,blending:f,forceSinglePass:!0}),w=new Ae(v,g);return w.frustumCulled=!1,e.add(w),w}let i=vt(513),l=[];for(let d=0;d<3;d++){let p=16+d*5;for(let f=-p;f<=p;f++)Math.abs(f/p)>.17&&l.push(f/p,d,i(),0)}let s=Array.from({length:380},()=>[i()*Math.PI*2,i(),i(),i()]).flat(),n=a(ov,cv,$s,"seat",l),o=a(vl+`
    void main(){
      p=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*6.,1.);
    }`,uv);o.position.set(0,2.08,-Nr),o.scale.setScalar(1.32),o.renderOrder=3;let c=a(dv,pv,$s,"seed",s);c.renderOrder=4;let u=new hh(16761226,0,6);return u.position.set(0,2.16,.9-Nr),e.add(u),e.visible=!1,t.add(e),{update(d){if(e.visible=!!d&&!d.done,!e.visible)return;let{time:p,timing:f,base:h,x:m,z:v,exitYaw:x,reduced:g}=d;e.position.set(m,0,v),e.rotation.y=x,r.time.value=p,r.stillness.value=g?0:1;let w=E(p,4.5,11.2);r.arrival.value=w;let y=E(p,f.open-.18,f.open+2.85),b=E(p,f.turnAt-.88,f.cross+.22),k=E(p,f.cross+.44,f.seal+.06);r.reveal.value=y,r.gate.value=b,r.collapse.value=k,r.shock.value=E(p,f.seal-.09,f.seal+.04)*(1-E(p,f.seal+.04,f.seal+.83))*(g?.12:1),n.visible=y>0&&k<1,c.visible=k<1,u.intensity=w*(1-k)*(2.3+3.1*b+Math.sin(h*1.1)*.22)},dispose(){e.removeFromParent();for(let d of[o,n,c])d.geometry.dispose(),d.material.dispose();u.dispose()}}}var hv=[[0,1.96,"Heh..."],[2.1,4.87,"I showed you a thousand ways to die."],[4.92,8.03,"And you... found a way to stand."],[8.45,10.61,"Remember what that cost you."],[11.82,13.83,"Your first trial is over."],[13.97,15.93,"Come back to me when you're ready."],[16,17.41,"Next time..."],[17.42,20.95,"every mirror in this hall will bear witness."]];function mv(t){return hv.find(([e,r])=>t>=e&&t<r)?.[2]??""}var el=t=>Math.atan2(Math.sin(t),Math.cos(t)),bl=(t,e,r)=>t+(e-t)*r;function vv(t,e,r){let a=Math.hypot(t,e),i=11.7;if(a+Nr<=i)return r;let l=Math.atan2(t,e),s=Math.acos(sa((a*a+Nr*Nr-i*i)/(2*a*Nr),-1,1));return l+sa(el(r-l),-s,s)}function xv(t,e,r,a){let{x:i,z:l,yaw:s}=t,{scale:n,voiceAt:o,turnAt:c,walkAt:u,cross:d,seal:p,end:f}=e,h=(r-o)/n,m=vv(i,l,s),v=E(r,c,u),x=Math.max(0,r-u),g=Math.min(Nr+.45,x*Qi),w=1-E(r,d-.52,d+.25),y=E(r,p+.65,f-.28),b=E(r,1.25,9.65)*(1-y),k=.97*E(r,2.4,12.7)*(1-E(r,p+.26,f-.35)),M=E(r,.22,2.28)*(1-E(r,f-2,f));return{x:i,z:l,yaw:s,exitYaw:m,timing:e,time:r,base:h,reduced:a,done:r>=f,turn:v,stride:x,distance:g,opacity:w,focus:b,shade:k,matte:M}}function $d(t,e,r=1){let{boss:a,hero:i}=e,{x:l,z:s,yaw:n,exitYaw:o,turn:c,distance:u,opacity:d,time:p,timing:f,focus:h}=t,m=el(o-n);i.opacity=1-E(h,.48,.83),a.opacity=d,a.x=l-Math.sin(o)*u,a.z=s-Math.cos(o)*u,a.displayYaw=n+(Math.abs(m)<.001?r*Math.PI:el(m+Math.PI))*c,a.footwork=null,c>0&&(a.clip="walk_combat_loop_f_0",a.loop=!0,a.time=Math.max(0,p-f.turnAt))}function gv(t,e,r,a,i,l){let{hero:s}=e,{x:n,z:o,yaw:c,exitYaw:u,base:d,reduced:p,time:f,timing:h,focus:m}=t,{look:v}=r,x={...v},g=E(d,11.25,18.15),w=el(-c-v.yaw)<0?-1:1;t.side=w;let y=el(u-c),b=c+y*g+w*(p?.22:.74-.38*E(d,0,9.5)-.36*g),k=p?0:E(f,h.walkAt-.35,h.cross+1.12),M=k*4.28,P=p?.02:-.12+.105*g+.065*k,z=p?5.6:2.75-1.23*E(d,0,9.75)+4.1*g-1.62*k;i.x=bl(s.x,n-Math.sin(u)*M,m),i.z=bl(s.z,o-Math.cos(u)*M,m),i.y=bl(s.y,.34-.51*g+.19*k,m),a.hero=i,a.charging=!1,a.lock=null,v.yaw+=el(-b-v.yaw)*m,v.pitch=bl(v.pitch,P,m),v.distance=bl(v.distance,z,m),r.follow(a,l),Object.assign(v,x),$d(t,e,w)}function yv(t,e){let r,a,i,l=0,s,n,o=!1,c,u,d;function p(){if(d=u=void 0,e.samples)for(let v of Cd)e.samples.delete(v);e.clips?.delete("morrow_seal")}function f(){s?.(),s=c=void 0}function h(){f(),o=!1,l=0,a=i=n=void 0,r?.update(null)}function m(v,x,g,w,y){if(v.combat.rules.tier!=="easy"||(g&&e.audible&&!y&&!u&&!d&&!i?.done&&(u=gm(e).then(k=>{k&&(k.voice||k.music||k.combined)?d=k:u=void 0},()=>{u=void 0})),v.result!=="胜利"))return;a||(n=y,a=xm(n?.duration),r??=fv(t)),g&&c!=null&&(l+=Math.max(0,x-c)*.001),c=g?x:void 0,o&&(l=a.end);let b=i?.side??1;return i=xv(v.foe,a,l,w),i.side=b,$d(i,v,b),i.done||!g||!e.audible?(s?.(),s=void 0,i.done&&p()):!s&&(n||d)&&(s=bm(e,l,a,n?{voice:n}:d)),r.update(i),i}return{update:m,silence:f,reset:h,skip(){i&&(o=!0)},get frame(){return i},dispose(){h(),p(),r?.dispose()}}}var Da=(t,e,r)=>t+(e-t)*r,wv=t=>Math.atan2(Math.sin(t),Math.cos(t)),kv=(t,e,r)=>t+wv(e-t)*r;function bv({foe:t,hero:e,combat:r}){let{x:a,z:i,mind:l}=t,s=r.rules.tier,n=s==="hard",o=n&&l.brokenRead,c=o||[l.recording,l.flying].find(d=>d?.hits.length)||l.memory.at(-1),u=Math.atan2(e.x-a,e.z-i);return{tier:s,opening:!1,x:a,z:i,yaw:u,move:c,origin:{x:e.x,z:e.z},stride:{},duration:n?26:34,take:s+"-ending"+(n&&!o?"-gaze":""),voiceAt:n?o?2:3.02:2.28}}function zv(t,e,r,a){let{hero:i,origin:l,stride:s}=t,n={x:t.px,z:t.pz,yaw:t.facing},o=r?.x||0,c=r?.z||0;if(!t.answerAt&&e&&(o||c)){let u=e*2.45/Math.max(1,Math.hypot(o,c));t.px+=o*u,t.pz+=c*u,t.facing=Math.atan2(o,c)}Object.assign(i,{x:t.px,z:t.pz,yaw:t.facing,displayYaw:t.facing}),i.footwork=s.footwork,e&&Os(i,s,Ju(i.weapon),n,e,{held:!1})&&s.stepped&&a.footstep(),!t.answerAt&&(Math.hypot(t.px-l.x,t.pz-l.z)>=1.35||t.time>=31.5)&&(t.answerAt=t.time),t.answer=t.answerAt?sa((t.time-t.answerAt)/2.45,0,1):0}var hc=17.82,qd=1.0667,Gd=.285,ii=4*qd+1.22-Gd;function Mv(t,e){let{boss:r,origin:a,x:i,z:l,yaw:s,time:n}=t,o=sa(n-hc,0,ii),c=E(o,0,.3),u=E(o,ii-.34,ii),d=Math.hypot(a.x-i,a.z-l),p=s+e*Math.atan2(1.39,Math.max(1.3,d))*c,f=t.walk??={idle:"idle_combat",full:!0,tracks:[{clip:"walk_combat_loop_f_0",weight:1}]};f.weight=c*(1-u),f.tracks[0].time=Gd+o,r.footwork=f,r.yaw=r.displayYaw=p;let h=Qi*o,m=Da(.237,.046,c)-.09*u,v=Da(.185,.41-h,c)+Qi*(o-ii)*u,x=Math.cos(p),g=Math.sin(p),w=i+.237*Math.cos(s)+.185*Math.sin(s),y=l-.237*Math.sin(s)+.185*Math.cos(s);if(r.x=w-m*x-v*g,r.z=y+m*g-v*x,t.plant=null,c<1&&(t.plant={joint:"foot_l",x:w,z:y}),u>0&&u<1){let b=ii*Qi-.41-.244;t.plant={joint:"foot_r",x:w-.096*x+b*g,z:y+.096*g+b*x,weight:E(o,ii-.34,ii-.24)}}}function Pv(t,e,r,a){let{hero:i,boss:l,time:s,x:n,z:o,yaw:c,origin:u}=t,d=t.tier==="hard";s>.95&&Object.assign(i,{y:0,clip:Jt.weapons.get(i.weapon).idle,time:s-.95,loop:!0,footwork:null,aimPoint:null,pitch:0,opacity:1});let p=n*Math.cos(c)-o*Math.sin(c)>0?-1:1;Object.assign(l,{x:n,z:o,y:0,yaw:c,displayYaw:c,footwork:null,aimPoint:null,opacity:1}),s>.65&&Object.assign(l,{clip:"idle_combat",loop:!0,time:s,pitch:0}),d?t.glance=-E(s,11.9,12.84)*(1-E(s,14.2,15.58)):s>=hc&&Mv(t,p),s>.95&&(i.yaw=i.displayYaw=c+Math.PI),t.exit&&(t.px==null&&(t.px=u.x,t.pz=u.z,t.facing=i.yaw),zv(t,e,r,a),t.glance=-p*E(t.answer,.26,.68))}function Sv(t,e,r,a){let i=l=>r<l&&e.time>=l;if(e.tier==="hard")i(3.19)&&t.hall?.play("depth",.17,.84),i(8.37)&&t.hall?.play("swing",.14,.8,-.38),i(13.42)&&t.hall?.play("wind",.19,.85,.45);else{for(let l of[6.18,6.79,7.26])i(l)&&t.footstep("light",!0);for(let l=0;l<9;l++)i(hc+.563+l*qd*.5)&&t.play("morrow_step_return",.11-.007*l,.92,!1,.32);i(14.14)&&t.hall?.play("rift",.23,.82),i(16.94)&&t.hall?.play("depth",.17,.81),i(21.37)&&t.hall?.play("ascent",.22,.76),a<.26&&e.answer>=.26&&t.play("morrow_step_return",.21,.86,!1,-.2)}}function _v(t,e){let r=yv(t,e),a=_d(e),i,l,s=!1;function n(){l=void 0,r.silence(),a.silence()}function o(){n(),r.reset(),i=void 0,s=!1}function c(u,d,p,f,h,{dt:m=0,input:v,figures:x,startAt:g=0}={}){if(u.foe.mind.focus)return;let w=u.combat.rules.tier;if(w==="easy")return r.update(u,d,p,f,h);if(p&&e.audible&&(a.prepare(w+"-ending"),w==="hard"&&a.prepare("hard-ending-gaze")),u.result!=="胜利")return;if(i?.done)return i;i??={...bv(u),time:g,answer:0,hero:u.hero,boss:u.boss};let y=i,b=y.time,k=y.answer;p&&l!=null&&(y.time+=Math.max(0,d-l)*.001),l=p?d:void 0,s&&(y.time=y.duration);let M=w==="hard",P=y.time;return y.ring=x?.ring,y.ringNormal=x?.ringNormal,y.reduced=f,y.base=P,y.progress=Math.min(1,P/y.duration),y.dark=M?1:E(P,1.5,5),y.horizon=M?0:E(P,1.5,3.9)*(1-E(P,19.17,20.69)),y.exit=M?0:E(P,26,26.6),s||Pv(y,p?m:0,v,e),y.done=P>=y.duration||y.answer>=1,y.black=M?E(P,21.7,24.6):E(y.answer,.77,.95),y.matte=E(P,.22,2.05)*(1-y.exit),y.caption=Sd(y.take,P-y.voiceAt),a.update(y.take,P-y.voiceAt,p&&!y.done),y.done?(y.boss.opacity=0,y.hero.opacity=1,a.dispose(),e.audible&&e.play("music_victory",.48)):p&&Sv(e,y,b,k),i}return{update:c,silence:n,reset:o,skip(){i?s=!0:r.skip()},get frame(){return i??r.frame},dispose(){o(),a.dispose(),r.dispose()}}}function Cv(t,e,r,a,i,l){let{time:s,hero:n,boss:o,origin:c,x:u,z:d,yaw:p,reduced:f,ring:h,ringNormal:m}=t,v=t.tier==="hard",{look:x,camera:g}=r,w={...x},y=Math.sin(p),b=Math.cos(p),k=g.aspect<1,M=Math.max(1,1.25/g.aspect),P=Math.hypot(c.x-u,c.z-d),z=u,S=d,L=1.48,C=.02,A=p,T=4,_=E(s,.5,2.15),D=f?0:1;if((v?s>=16.84:s>=12.25&&s<14.21)&&m?.lengthSq()>.5)z=h.x,S=h.z,L=h.y,A=Math.atan2(m.x,m.z),C=Math.asin(sa(m.y,-1,1)),T=v?.105+.14*(1-E(s,16.84,19.78))*D:.137;else if(s<4.54){let O=E(s,0,4.54);A+=.52-.27*O*D,T=Math.max(4.5,P+2.7)-.78*O*D,L=1.09,C=.075}else if(v&&s<10.78){let O=E(s,4.54,10.78)*D;T=(10.8-2.96*O)*M,A+=-.26+.09*O,L=1.8,C=.025+.13*O}else if(v&&s<12.72)A+=.31,L=1.62,C=-.09,T=1.36;else if(v){let O=E(s,12.72,16.84)*D;T=Da(7.9*M,1.22,O),A+=.39-.12*O,L=1.54-.54*O,C=-.04}else if(s<8.73)A-=.46,T=1.8-.5*E(s,4.54,8.73)*D,C=-.11,L=1.64;else if(s<12.25){let O=E(s,8.73,12.25)*D;z=c.x+b*.65,S=c.z-y*.65,T=(4.8+2.06*O)*M,A+=.32-.11*O,L=1.16,C=-.07}else if(s<18.06)A+=Math.atan2(.68,Math.max(1.65,P)),T=Math.max(5.2,P+2.84)+1.84*E(s,14.21,16.7)*D,L=1.65,C=-.137;else if(s<20.69)z=o.x,S=o.z,A=o.yaw+.72,L=1.46,C=-.12,T=2.05;else if(s<26){let O=f?1:E(s,20.69,24.8);T=Da(9.4,48,O)*Math.min(M,1.23),A+=(-.18+.35*O)*D,L=1.5,C=.04+.42*O}else{let O=E(t.answer,.28,.88)*D;z=Da(n.x,c.x,.52),S=Da(n.z,c.z,.52),A+=Math.PI+.16,t.controlYaw=-A,T=6.45-1.42*O,L=.12-.36*O,C=.13+.14*O}let R=r.arenaLimit;r.arenaLimit=206;let I=T*(k?1.18:1),j=E(4.45-I,0,2.2);i.x=Da(n.x,z,_),i.z=Da(n.z,S,_),i.y=Da(n.y,L-Da(1.41,.98,j),_),a.hero=i,a.charging=!1,a.lock=null,x.yaw=kv(w.yaw,-A,_),x.pitch=Da(w.pitch,C,_),x.distance=Da(w.distance,T,_),_===1&&(r.boom=I,r.focus=i.y),r.follow(a,l);let B=g.view;g.setViewOffset(g.aspect,1,B.offsetX,B.offsetY*(1-_),g.aspect,1),g.updateMatrixWorld(),Object.assign(x,w),r.arenaLimit=R}function Yd(t,e){let{opening:r,x:a,z:i,time:l,hero:s,reduced:n}=t,o=e%2?1:-1,c=e>>1,u=o*(.15+.29*c),d=r?3.8*o:a+10.3*Math.sin(u-t.yaw),p=r?259-5*c:i-10.3*Math.cos(u-t.yaw),f=Math.atan2(s.x-d,s.z-p),h=r?.29+.23*c:.55+.16*c*c,m=r?E(t.witness,c*.2,c*.2+.4):E(l,2.45+.41*c,3.34+.41*c),v=r?0:E(l,12.7+.43*(3-c),13.67+.43*(3-c)),x=(r?t.fade:1)*E(m,.01,.7)*(1-E(v,.69,1)),g=n?0:(1-m-v)*1.48*o,w=x*E(m,.49,.95)*(1-E(v,0,.34));return{x:d+.24*Math.sin(f),y:h,z:p+.24*Math.cos(f),yaw:f,opacity:w,paneX:d,paneZ:p,light:x,hinge:g,turn:m,dismiss:v}}var Pi=`
  uniform float clockTime, motion;
  varying vec2 p;
  const vec3 ice = vec3(.35,.64,1.);
  const vec3 pearl = vec3(.81,.92,1.);
  const vec3 gold = vec3(1.,.51,.17);
  float line(float d, float w) {
    return 1.-smoothstep(w,w+max(.0001,fwidth(d)),abs(d));
  }
`,Lv=`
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
  }`,Av=Pi+`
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
    ${xe}
  }`,Tv=Rh,Rv=Pi+`
  varying float glow;
  void main() {
    float beam = exp(-5.*abs(p.x));
    vec3 c = mix(gold,pearl,beam);
    gl_FragColor = vec4(c,glow*sin(3.14159*p.y)*beam);
    ${xe}
  }`,Fv=`
  varying vec2 p;
  void main() {
    p = position.xy*vec2(4.5,2.96);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,0.,1.);
  }`,Iv=Pi+`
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
    ${xe}
  }`,Dv=`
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
  }`,jv=Pi+`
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
    ${xe}
  }`,Bv=`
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
  }`,Ev=Pi+`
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
    ${xe}
  }`;function Wv(){let t=new _t,e=[],r=[];for(let[a,i]of[[-1,-1],[-1,0],[1,0],[1,-1]])for(let l=0;l<=12;l++){let s=e.length/3;e.push(l/6-1,i,a),l&&s>=13&&r.push(s-14,s-13,s,s-14,s,s-1)}return t.setAttribute("position",new ye(e,3)),t.setIndex(r),t}var Ov=`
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
  }`,$v=Pi+`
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
    ${xe}
  }`,qv=`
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
  }`,Gv=Pi+`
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
    ${xe}
  }`;function f0(t=1){let e=new _t,r=new Mi(2,2,1,t);return t>1&&r.scale(1,.5,1).translate(0,.5,0),e.setAttribute("position",r.attributes.position),e.setIndex(r.index),e.instanceCount=1,e}function Dn(t,e,r){let a=new lt(new Float32Array(r),4);return t.setAttribute(e,a),t.instanceCount=r.length/4,a}function jn(t,e){let r=[];for(let[a,i]of t.entries())for(let l=0;l<i;l++){let s=e(a,(l+.5)*Math.PI*2/i,Math.PI/i,l);s&&r.push(...s)}return r}function Yv(t){let e=new Nt;e.visible=!1,e.name="Morrow challenges",t.add(e);let r={hand:{value:new me},source:{value:Array.from({length:8},()=>new me)}};for(let x of["clockTime","base","motion","show","split","attendance","vista"])r[x]={value:0};function a(x,g,w,y,b,k=f0()){b&&Dn(k,"seed",b);let M=new Le({uniforms:r,vertexShader:w,fragmentShader:y,transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0}),P=new Ae(k,M);return P.frustumCulled=!1,P.renderOrder=g,P.name=x,e.add(P),P}let i=vt(117),l=a("Witness mirrors",-1,Lv,Av),s=Dn(l.geometry,"anchor",Array(32).fill(0)),n=Dn(l.geometry,"light",Array(32).fill(0)),o=a("Dismissal",2,Tv,Rv,Array.from({length:144},(x,g)=>[g%8,i(),i(),i()]).flat(),f0(24));o.material.blending=ga;let c=a("Black eclipse",-8,Fv,Iv),u=a("Broken skies",-3,Dv,jv,Array.from({length:320},()=>[(i()-.5)*2.84,i(),i(),i()]).flat()),d=a("Distant ranks",-4,Bv,Ev,jn([78,88,99],(x,g)=>[g,x,i(),i()])),p=a("Outer glass",-5,Ov,$v,jn([32,16,48,24],(x,g,w)=>[g,w*.976,x,[Ze+1.04,19.65,26,33.4][x]]),Wv()),f=a("Outer galleries",-6,qv,Gv,jn([24,34,51],(x,g,w,y)=>{if(Math.cos(g)>.86||Math.cos(g)<-.62)return;let b=8+x*4.38+(y%3===0?6.9:0);return[g,[25.5,38,52][x],b*(1-.78*E(-Math.cos(g),-.09,.72)),x*.5]}));function h(x){let{opening:g,ring:w,x:y,z:b,time:k,reduced:M}=x;o.visible=!g&&!M&&k>12.88&&k<16.54,l.visible=!1;for(let P=0;P<8;P++){let z=Yd(x,P);z.light>0&&(l.visible=!0),s.setXYZW(P,z.paneX,z.y,z.paneZ,z.yaw+z.hinge),n.setXYZW(P,z.light,z.turn,z.dismiss,0),r.source.value[P].set(z.paneX,z.y+1.69,z.paneZ)}s.needsUpdate=n.needsUpdate=!0,o.visible&&(w?r.hand.value.copy(w):r.hand.value.set(y,.93,b))}function m(x){let{opening:g,time:w,x:y,z:b,yaw:k,reduced:M}=x,P=g?x.fade:E(w,2.29,5.61),z=g?1:1-E(w,25.45,27.64),S=g?0:E(w,20.36,24.91),L=M?0:S,C=g?0:E(w,13.68,15.42)*(1-E(w,16.58,17.62)),A=g?0:E(w,5.76,9.28)*(1-E(w,15.61,18.16));if(r.show.value=P*z,r.split.value=C,r.vista.value=S,r.attendance.value=A,c.visible=P*z>0,u.visible=C>0,d.visible=A>0,p.visible=f.visible=S*z>0,c.scale.setScalar(g?7.5:7.75+L*4.6),g)c.position.set(0,8.5,-21),c.rotation.y=0;else{let T=27+L*32;c.position.set(y-T*Math.sin(k),9.7+L*1.64,b-T*Math.cos(k)),c.rotation.y=k,d.position.set(y,0,b),u.position.set(y,0,b),u.rotation.y=k,p.rotation.y=f.rotation.y=k}}function v(){e.visible=!1;for(let x of e.children)x.visible=!1}return{update(x){v(),!(!x||x.done||!["hard","nightmare"].includes(x.tier))&&(e.visible=!0,r.base.value=x.time,r.motion.value=x.reduced?0:1,r.clockTime.value=x.reduced?0:x.time,x.tier==="hard"?h(x):m(x))},reset:v,dispose(){e.removeFromParent();for(let x of e.children)x.geometry.dispose(),x.material.dispose()}}}var Nv={vanish:["huntVanish",.22],split:["huntSplit",.29],portal:["huntPortal",.27],warn:["huntWarn",.37],cut:["huntCut",.36],clash:["huntClash",.46],evade:["huntEvade",.32],hit:["huntHit",.43]};function Hv(t){let e,r,a,i,l=0,s;function n(){let{ctx:d}=t;r=d.createGain();let p=d.createPanner?.();p?.positionZ?(a=p,a.panningModel="HRTF",a.refDistance=2,a.rolloffFactor=.52,a.positionY.value=-1):i=d.createStereoPanner?.();let f=a??i;r.connect(f??t.effects),f?.connect(t.effects),e=Nu(d,r,t.voices,h=>t.sampleFile(h)),e.prepare("light")}function o(d,p,f){d.setTargetAtTime?d.setTargetAtTime(p,f,.008):d.value=p}function c(){e?.reset(),s=void 0,l=0}function u(){c(),r?.disconnect(),a?.disconnect(),i?.disconnect(),r=a=i=e=void 0}return{reset:c,dispose:u,update(d,p){if(!t?.audible||!t.levels.effects){s!=null&&c();return}if(p){let x=p.x-d.player.x,g=Math.max(-.8,Math.min(.8,Math.abs(x)>.5?x*.24:.32*(p.side||0))),[w,y]=Nv[p.kind];t.hall.play(w,y,1,g)}if(d.stage!=="run"||d.d<-43||d.d>=-18||(e||n(),d.d<-35)||(s??=d.clock+.14,d.clock<s))return;let f=(d.d+35)/17;s=d.clock+.53-.26*f;let h=l++%2?-.22:.22,m=1.6-3.1*f+h,v=t.ctx.currentTime;a?(o(a.positionX,m,v),o(a.positionZ,6-5*f,v)):i&&o(i.pan,m*.42,v),o(r.gain,(a?.86:.48)+.66*f,v),t.voices.size<22&&e.play("light",!0)}}}var Nd=4,mo={vanish:.76,split:1.08,portal:.96,warn:.69,cut:.46,clash:.72,evade:.4,hit:.48},Hd=Object.keys(mo),Uv=Hd.map((t,e)=>`const float ${t} = ${e}.;`).join(`
`);function Zv(){let t=[],e=[],r=[],a=vt(46027);function i(n,o){for(let c=0;c<=o;c++){let u=t.length/3;for(let d of[-1,1])t.push(c/o,d,0),e.push(n,0,0,0);c&&r.push(u-2,u-1,u,u,u-1,u+1)}}i(0,1),i(1,72),i(2,72);let l=r.length;for(let n=0;n<112;n++){let o=t.length/3,c=a(),u=a(),d=n*2.399963,p=.036+.136*c**3,f=(.13+.4*a())*p;t.push(-.72*p,0,0,p,0,0,-.19*p,f,0,-.23*p,-f*.28,.43*f);for(let h=0;h<4;h++)e.push(3,d,u,c);r.push(o,o+1,o+2,o,o+1,o+3)}let s=new _t;s.setIndex(r),s.setAttribute("position",new ye(t,3)),s.setAttribute("piece",new ye(e,4));for(let n of["origin","flow"])s.setAttribute(n,new lt(new Float32Array(4*Nd),4).setUsage(gt));return{geometry:s,still:l}}var Ud=`
  ${Uv}
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec4 vBurst;
  varying float vFade;
  uniform float uReduced;
`,Xv=`
  ${Ud}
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
  }`,Kv=`
  ${Ud}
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
    ${xe}
  }`;function Vv(t,e){let{geometry:r,still:a}=Zv(),{origin:i,flow:l}=r.attributes,s={value:0},n=new Ae(r,new Le({vertexShader:Xv,fragmentShader:Kv,uniforms:{uReduced:s},transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0}));n.name="Morrow | Pursuit glass",r.instanceCount=0,n.visible=n.frustumCulled=!1,n.renderOrder=4,t.add(n);let o=Hv(e),c=[],u,d,p,f=(h,m)=>{let v=h?.tier==="hard";if(u&&(!v||u!==h||h.clock<d)&&(o.reset(),n.visible=!1,r.instanceCount=c.length=0,u=p=void 0),!v)return;u=h,d=h.clock;let x=h.fx,g=x&&x!==p&&Object.hasOwn(mo,x.kind);if(g){c.length===Nd&&c.shift();let y=h.stage==="fall"||h.stage==="miss"&&h.drop>0,b={...x};x.kind==="clash"?y?b.x+=x.side*.68:b.z-=.68:x.kind==="cut"&&h.stage==="clash"?(b.x+=x.side*2.1,b.z+=.84):x.kind==="warn"&&y&&h.rival&&(b.x=h.rival.x,b.y=h.rival.y,b.z=h.rival.z),c.push({fx:b,air:y,z:h.player.z}),p=x}o.update(h,g?x:null);let w=0;for(let y of c){let{fx:b,air:k,z:M}=y,P=mo[b.kind],z=(d-b.at)/P;z>=1||(c[w]=y,i.setXYZW(w,b.x,b.y,b.z+(k?h.player.z-M:0),Hd.indexOf(b.kind)),l.setXYZW(w,z,b.side||1,+k,P),w++)}r.instanceCount=c.length=w,n.visible=!!w,w&&(s.value=m?1:0,r.setDrawRange(0,m?a:r.index.count),i.needsUpdate=l.needsUpdate=!0)};return f.dispose=()=>{o.dispose(),n.removeFromParent(),r.dispose(),n.material.dispose()},f}function Jv(){return{steps:[],recent:[],best:[],score:-1}}function Zd(t,e){let{x:r,y:a,z:i,yaw:l,clip:s,time:n,pitch:o,loop:c,trail:u,weapon:d,secondary:p}=e;return{tick:t.state.frame,x:r,y:a,z:i,yaw:l,clip:s,time:n,pitch:o,loop:c,trail:u,weapon:d,secondary:p}}function Qv(t,e,r){let a=t.book;if(a){if(r.held||r.ultimate||r.action?.id==="hurt"){a.steps.length=a.recent.length=0;return}a.steps.push(Zd(e,r)),a.steps.length>54&&a.steps.shift()}}var Na=(t,e=t.hits[0])=>t.frames[e.frame].tick;function e2(t,e){let r=t.book;if(!r)return;let{recent:a}=r,i=a.at(-1);if(e.pane<0){a.length=0;return}if(i){let s=Na(e)-Na(i,i.hits.at(-1));(s<1||s>145)&&(a.length=0)}a.push(e),a.length>3&&a.shift();let l=a.reduce((s,n,o)=>s+80+Math.min(120,n.damage)+(o&&a[o-1].weapon!==n.weapon?65:0)+(n.outcome==="hit"?28:0)+Math.min(12,n.hits.length*3),0);l>=r.score&&(r.best=a.slice(),r.score=l)}var t2={x:0,z:0},Us=390,Xd=.25,Ss=2.65;function Kd(t){t.book&&(t.phrase=t.book.best,t.book=null)}function mi(t,e,r,a){let i=a?.lane??e;t.emit("morrow",e,i.x,1,i.z,{cue:r,pane:a?.pane??-1,note:a?.index??0,site:{x:i.x,z:i.z}})}function a2(t,e){let r=t.phrase,a=e==="easy",i=e==="nightmare",l=a?47:i?31:36,s=Na(r[0]),n=Math.max(113,s-r[0].frames[0].tick+48),o=r.map((c,u)=>{let d=n+Na(c)-s,p=n+Na(c,c.hits.at(-1))-s,f=Na(c)-c.frames[0].tick;return{index:u,move:c,pane:c.pane,broken:t.panes[c.pane].broken,show:Math.max(15,d-Math.max(l+39,f+23)),lock:d-l,at:d,until:p,angle:a?-.64:[-1.02,1.02,-.34][u],next:0,pulse:-100,trap:!1}});if(o.every(c=>c.broken))for(let c of o)c.show=6+8*c.index,c.at=c.lock=c.until=c.show+1;else if(i){let c=o.at(-1),u=c.until+42;o.push({index:o.length,pane:-1,trap:!0,broken:!1,show:c.lock,lock:u-32,at:u,until:u,pulse:-100,side:t.habit})}return o}function r2(t,e,r){let a=e.mind,i=a2(a,t.rules.tier);a.perfect={frame:0,beats:i,end:i.at(-1).until+39,yaw:ee(r,e),locked:r.locked,hits:0,easy:t.rules.tier==="easy"},a.phrase=a.recording=a.flying=a.chain=null,a.roll=null,a.read=a.serial,e.stun=e.y=e.trail=0,e.solid=e.present=!1,r.target=null,r.locked=!1,wt(e,r),mi(t,e,"perfectStart")}function vo(t,e){let r=t.lane;r.yaw=ee(r,e),r.travel=le(r,e);let a=r.travel+(t.move?.hits[0].reach>6?6.2:3.45);r.endX=r.x+a*ce(r.yaw),r.endZ=r.z+a*ie(r.yaw)}function i2(t,e,r,a){let i=(ze(a.x,a.z)>Et-5?ee(a,t2):t.yaw)+(e.angle??0),l=t.easy&&t.beats[0].lane,s=e.lane={x:l?.x??a.x+5.2*ce(i),z:l?.z??a.z+5.2*ie(i),width:e.trap?1.39:e.move.hits[0].reach>6?.91:t.easy?1.05:1.19};if(e.trap){s.x=r.x,s.z=r.z;let n={x:a.x-3.48*e.side*ie(t.yaw),z:a.z+3.48*e.side*ce(t.yaw)};$e(n,Et),vo(e,e.side?n:a)}else $e(s,Et),vo(e,a)}function l2(t,e,r,a){let i=t.beats.filter(l=>l!==e&&!l.broken&&l.lock<=t.frame&&l.until>=t.frame).map(l=>l.lane);i.push(e.lane),!Gs(a,r,i,[],2.15)&&(e.lane.width*=.72,Gs(a,r,i,[],2.15)||(e.broken=!0))}function h0(t,e,r,a,i,l){i.pulse=a.frame,mi(t,e,"perfectCut",i);let{lane:s,move:n}=i;if(l?.bolt&&t.emit("bolt",e,s.x+ce(s.yaw)*s.travel,1.25,s.z+ie(s.yaw)*s.travel,{...l.bolt,weapon:n.weapon}),i.resolved||!md(s,r))return;let o=i.trap?120:{easy:52,hard:72,nightmare:90}[t.rules.tier]+(l?.heavy?8:0),c=zi(t,r,{source:e,power:o,parry:!0});if(c!=="immune"){if(i.resolved=c,i.trap&&c==="parried"){let u=e.mind;e.present=e.solid=!0,r.target=e.id,r.locked=a.locked,u.resumed=r.clock,u.openUntil=Math.max(u.openUntil,e.clock+Ss),u.deadline=Math.max(u.deadline,e.clock+Ss+.9),u.fragmentAt=e.clock+Ss+1.2,e.floor=u.splits<2?.18*e.maxHealth:1,mi(t,e,"perfectEnd");return}c==="hurt"&&(a.hits++,r.action?.id==="hurt"&&wt(r,s)),c==="evaded"&&mi(t,e,"evade",i)}}function s2(t,e,r,a){let i=r.beats.at(-1);if(!i.trap||r.frame<i.show){wt(t,e,.16),Xt(t,et.idle,a);return}let l=i.lane,s=r.frame-i.at;if(i.broken||s>23){t.present=!1,wt(t,e,.19),Xt(t,et.idle,a);return}if(t.yaw=l.yaw,s<-15){Xt(t,et.idle,a);return}t.present=!0;let n=Ce((s+15)/19)*Math.max(0,l.travel-.65);t.x=l.x+n*ce(l.yaw),t.z=l.z+n*ie(l.yaw),$e(t,Et),ae(t,"combo_attack_01_02",.274+s*a),t.trail=s>=-8&&s<=10?1:0}function n2(t,e,r){let a=e.mind.perfect,i=++a.frame;for(let l of a.beats)i<l.show||i>l.until||(i===l.show&&(i2(a,l,e,r),mi(t,e,l.broken?"perfectGap":l.trap?"perfectTrap":"perfectDraw",l)),!l.broken&&(i<=l.lock&&!l.side&&vo(l,r),i===l.lock&&(l2(a,l,e,r),mi(t,e,l.broken?"perfectGap":"perfectLock",l))));s2(e,r,a,t.tick);for(let l of a.beats)if(!(l.broken||i<l.at||i>l.until)){if(l.trap)h0(t,e,r,a,l);else{let s=l.move;for(;l.next<s.hits.length&&i-l.at===Na(s,s.hits[l.next])-Na(s);){let n=s.hits[l.next++];if(h0(t,e,r,a,l,n),t.result||!e.mind.perfect)return!1}}if(t.result||!e.mind.perfect)return!1}return i<a.end?!1:(e.present=e.solid=!0,r.target=e.id,r.locked=a.locked,mi(t,e,"perfectEnd"),!0)}var m0="04_Run/02_Run_Combat/",o2="idle_combat";function zr(t,e,r,a=o2){let i="morrow_"+t;return{id:i,clip:bi(i),source:"Nodachi/Animations/Sequence/"+e+"_Seq.fbx",end:r,fallback:a}}var hr={sprint_stop:zr("sprint_stop",m0+"11_Run_Combat_Fast/01_RM/AS_Run_Combat_Fast_Stop",1.05),brake:zr("brake",m0+"01_Run_Combat_F_0/01_RM/AS_Run_Combat_Stop_F_0",1.5167),turn_l:zr("turn_l","09_Turn/02_Turn_Combat/AS_Turn_Combat_90_L",.7667),turn_r:zr("turn_r","09_Turn/02_Turn_Combat/AS_Turn_Combat_90_R",.7667),settle:zr("settle","03_Walk/02_Walk_Combat/06_Walk_Combat_B_180/01_RM/AS_Walk_Combat_Stop_B_180",1.0833),brace_walk:zr("brace_walk","03_Walk/03_Walk_Block/05_Walk_Block_B_180/01_RM/AS_Walk_Block_Loop_B_180",1.0667,"walk_combat_loop_b_180"),break_guard:zr("break_guard","08_Hit/14_Block/AS_Block_Hit_Break",1.0167,"hit_combat_f"),dismiss:zr("dismiss","01_Idle/02_Idle_Combat/AS_Idle_Combat_to_Idle",1.1),flourish:zr("flourish","02_Attack/10_Buff/AS_Buff",1.6)},ds="08_Hit/14_Block/",c2="02_Attack/17_Parry_Counter_Attack/";function zl(t,e,r,a="parry_l"){let i="morrow_"+t;return{id:i,clip:bi(i),source:"Nodachi/Animations/Sequence/"+e+"_Seq.fbx",end:r,fallback:a}}var Si=[zl("block_start",ds+"AS_Block_Start",.5167),zl("block_hit",ds+"AS_Block_Hit",.85),zl("block_end",ds+"AS_Block_End",.6),zl("parry_r",ds+"AS_Parry_R",1.1),zl("parry_counter_l",c2+"AS_Parry_Counter_L",1.85,"parry_counter_r")],[ps,v0,u2,Vd,d2]=Si;function Jd(t,e,r,a){let i=a&&!e.ranged&&e.eta>=4&&e.eta<=9;return{parry:i,side:r,ranged:e.ranged,start:t.ticks,contacts:0,heavyHits:0,last:-1,active:i?9:e.ranged?32:18,spent:!1,turned:!1,hitStart:0}}function mc(t,e,r){let a=e.ticks-r.start,i=a*t.tick;if(r.parry&&r.turned)ae(e,r.side>0?Vd.clip:"parry_l",(e.ticks-r.last-(r.side>0?1:0))*t.tick);else if(r.last>=0){let l=(e.ticks-r.last)*t.tick;!r.spent&&l>.25?ae(e,ps.clip,ps.end):ae(e,v0.clip,Math.min(v0.end,(r.hitStart??0)+l))}else a<=r.active?ae(e,ps.clip,Math.min(ps.end,i)):ae(e,u2.clip,(a-r.active)*t.tick);return r.turned?e.ticks>=r.last+4:a>=r.active+(r.contacts?7:13)}var x0=t=>t.side>0?{clip:"parry_counter_r",at:.2,windup:Vd.clip,offset:3}:{clip:d2.clip,at:.15,windup:"parry_l",offset:4};function p2(t,e,r,a,i){let l=e.ticks+1-i.start;if(l<(i.parry?4:3)||l>i.active||i.spent||ie(ee(e,r)-e.yaw)<(i.parry?.54:.34))return!1;let s=a.ranged;if(!s&&(r.y>1.7||a.area))return!1;if(!i.parry&&!s&&a.heavy&&(i.heavyHits??0)>=1)return i.spent=!0,i.active=l,!1;let n=i.parry&&!s&&le(e,r)<=3.55,o=i.last;return i.turned=n,i.last=e.ticks,i.contacts++,!s&&a.heavy&&(i.heavyHits=(i.heavyHits??0)+1),i.hitStart=s&&i.contacts>1&&o>=0&&e.ticks-o<16?.05:.02,i.spent=n||(s?i.contacts>=3:i.contacts>=2),i.spent&&(i.active=l),t.emit("morrow",e,e.x+.51*ce(e.yaw),1.37,e.z+.51*ie(e.yaw),{cue:s?"deflect":n?"turnblade":"brace",yaw:e.yaw,side:i.side}),!0}var f2=[0,.5025,.9941,1.4732,1.9386,2.3887,2.8221,3.2374,3.633,4.0076,4.3597,4.6879,4.9907,5.2666,5.5143,5.7323,5.919],h2=[0,.5226,1.0477,1.5336,1.9386,2.2968,2.6665,3.0427,3.4205,3.795,4.1611,4.5138,4.8482,5.1594,5.4422,5.6918,5.9032,6.0713,6.196],m2=["F_0","F_L_45","L_90","B_L_45","B_180","B_R_45","R_90","F_R_45"],fn=m2.map((t,e)=>{let r="nodachi_dodge_combat_"+t.toLowerCase();return{id:r,bearing:t,clip:bi(r),end:1.4,root:e===0||e===2||e===6?f2:h2}}),v2=3.42,x2=6;function g0(t,e){let r=t.root,a=oe(e*30-x2,0,r.length-1),i=Math.min(Math.floor(a),r.length-2);return De(r[i],r[i+1],a-i)/r.at(-1)}function Qd(t,e,r,a){let i=r-t.x,l=a-t.z,s=e.x-t.x,n=e.z-t.z,o=s*i+n*l;if(o<=0)return!0;let c=Math.min(1,o/(i*i+l*l));return ze(s-c*i,n-c*l)>=t.radius+e.radius}function xr(t,e,r,a,i){let l=fn[a];if(!l)return null;let s=i?.fullStride&&a===0?l.root.at(-1):v2,n=e.yaw+a*mt/4,o=e.x+ce(n)*s,c=e.z+ie(n)*s;return ze(o,c)>t.rules.ring-e.radius||!Qd(e,r,o,c)?null:{dir:a,clip:l.clip,frame:0,frames:Math.round(.55/t.tick),x:e.x,z:e.z,endX:o,endZ:c}}function g2(t,e,r,a){let i=fn[a.dir],l=i.end*++a.frame/a.frames;ae(e,a.clip,l);let s=g0(i,l),n=s>0&&g0(i,l-i.end/a.frames)<1;if(n){let o=De(a.x,a.endX,s),c=De(a.z,a.endZ,s);!a.blocked&&!Qd(e,r,o,c)&&(a.blocked=!0),a.blocked||(e.x=o,e.z=c)}if(s>0){let o=(n?8.4:6.4)*t.tick;e.yaw+=oe(ht(e.yaw,ee(e,r)),-o,o)}return a.frame>=a.frames}var e1={shove_a:{last:100,contact:17,spacing:.9428},shove_v:{last:40,contact:17,spacing:.9428,forward:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-.0046,-.018,-.0397,-.0689,-.1051,-.1476,-.1959,-.2493,-.3072,-.3691,-.4342,-.5019,-.5717,-.643,-.715,-.7873,-.8592,-.93,-.9992,-1.0662,-1.136,-1.2122,-1.2888]},tackle_a:{last:48,contact:31,spacing:5.2134,forward:[0,.1387,.2773,.416,.5546,.6933,.8319,.9706,1.1092,1.2479,1.3865,1.5252,1.6638,1.8025,1.9411,2.0798,2.2185,2.3571,2.4958,2.6344,2.7731,2.9117,3.0504,3.189,3.3277,3.4683,3.6206,3.7942,3.9932,4.2142,4.4455,4.667,4.8592,5.0442,5.2264,5.4047,5.5782,5.7458,5.9067,6.06,6.2052,6.3416,6.469,6.5871,6.6961,6.7961,6.8874,6.9706,7.0473],lateral:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-5e-4,-.005,-.0175,-.0403,-.0714,-.1046,-.1303,-.1408,-.1474,-.1524,-.1555,-.1565,-.1556,-.1525,-.1475,-.1407,-.1325,-.123,-.1128,-.1021,-.0915,-.0812,-.0717,-.0631]},tackle_v:{last:48,contact:31,spacing:5.2134,forward:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1e-4,-.0013,-.0059,-.017,-.0371,-.0669,-.1038,-.1418,-.1854,-.2363,-.2943,-.3593,-.4311,-.5092,-.5929,-.6815,-.7742,-.8702,-.9684,-1.0681,-1.1682,-1.2681,-1.3669,-1.4655],lateral:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-2e-4,-.0021,-.0084,-.0205,-.037,-.0537,-.0642,-.0644,-.0626,-.0607,-.0585,-.0562,-.0537,-.0512,-.0487,-.0462,-.0438,-.0416,-.0396,-.0379,-.0365,-.0356,-.0351,-.0351]}},y2=Object.keys(e1);function _i(t,e=0){let{last:r,spacing:a,contact:i,forward:l,lateral:s}=e1[t],n=oe(e*30,0,r),o=Math.min(Math.floor(n),r-1),c=u=>u?De(u[o],u[o+1],n-o):0;return{clip:bi("morrow_"+t),end:r/30,contact:i/30,spacing:a,forward:c(l),lateral:c(s),yaw:0}}var xo={slide:{forward:[0,.2049,.4191,.6314,.8193,.9764,1.1442,1.3201,1.5008,1.6891,1.8731,2.0463,2.2064,2.3528,2.4925,2.6126,2.7027,2.7842,2.8423,2.8785,2.8978,2.8987]},pivot:{forward:[0,.0944,.1833,.2741,.3598,.4258,.4742,.5191,.5633,.6103,.6627,.7233,.7921,.8527,.9068,.9552,.9941,1.0282,1.0583,1.0583],lateral:[0,.0095,.0224,.0409,.056,.0571,.0437,.0286,.0126,-.0089,-.0403,-.0868,-.1566,-.2383,-.325,-.4161,-.5105,-.6139,-.7212,-.7212],yaw:[0,-.014,-.0539,-.1164,-.1982,-.2963,-.4072,-.5279,-.655,-.7854,-.9158,-1.0429,-1.1636,-1.2745,-1.3726,-1.4544,-1.5169,-1.5568,-1.5708,-1.5708]},push:{forward:[0,-.3851,-.7965,-1.2084,-1.5638,-1.8544,-2.1122,-2.3423,-2.5488,-2.693,-2.8079,-2.9659,-3.254,-3.5419,-3.6934,-3.7805,-3.8265,-3.8523,-3.8702,-3.8722,-3.9171,-3.9431,-3.9658,-3.951,-3.9783,-4.0065,-4.0346,-4.0622,-4.0895,-4.1176,-4.1461,-4.1477,-4.161,-4.161],lateral:[0,.028,.0223,.0115,.0043,.0026,.0027,.0039,.0063,.0095,-.0367,-.0324,-.0268,-.0233,-.023,-.027,-.0277,-.027,-.029,-.0379,-.0103,-.016,-.0276,-.0213,-.0188,-.0197,-.021,-.0224,-.0252,-.0301,-.0346,-.0316,-.0378,-.0378]},prone:{forward:Array(32).fill(0)},rise:{forward:[0,-.0144,-.0163,-.0169,-.0173,-.0176,-.0178,-.0179,-.0182,-.0187,-.019,-.0189,-.018,-.0146,-.0064,.0077,.0243,.0371,.0434,.0464,.049,.0539,.064,.0796,.0985,.1196,.1421,.1649,.1871,.2108,.2371,.2639,.2888,.3094,.3233,.3259,.318,.3058,.2954,.293,.299,.309,.3214,.3349,.348,.3591,.367,.3709,.3721,.3713,.3695,.3678,.367,.367],lateral:[0,.0407,.0393,.0392,.0393,.039,.038,.0359,.0312,.0237,.0155,.0087,.0056,.0165,.033,.0421,.0501,.06,.0759,.0961,.1152,.1276,.1281,.1137,.0883,.0571,.0253,-.0018,-.0189,-.0256,-.0259,-.0213,-.0136,-.0047,.0037,.0142,.0283,.0431,.0554,.0622,.0633,.0615,.0577,.0527,.0475,.0429,.04,.0386,.0379,.0378,.0379,.038,.0378,.0378]},roll:{forward:[0,-.0292,.0116,-.0103,-.0655,-.2077,-.3145,-.4998,-.6997,-.895,-1.0948,-1.2783,-1.4207,-1.5366,-1.6317,-1.7121,-1.7912,-1.8706,-1.9424,-1.9986,-2.0312,-2.0327,-2.0087,-1.9701,-1.9278,-1.8928,-1.8928],lateral:[0,-.0659,-.0658,-.0608,-.0562,-.0497,-.042,-.031,-.0114,.0106,.0512,.0446,.0561,.0678,.0792,.0902,.0965,.1022,.1063,.1075,.1047,.0965,.0838,.0684,.0525,.0378,.0378]}},w2=[...Object.keys(xo),...y2];function va(t,e=0){if(!xo[t])return _i(t,e);let{forward:r,lateral:a,yaw:i}=xo[t],l=r.length-1,s=oe(e*30,0,l),n=Math.min(Math.floor(s),l-1),o=c=>c?De(c[n],c[n+1],s-n):0;return{clip:bi("morrow_"+t),end:l/30,forward:o(r),lateral:o(a),yaw:o(i)}}var k2={left:{launch:3,through:12,floor:24,travel:[0,.0853,.1729,.2618,.3483,.4366,.5195,.5923,.6486,.7037,.7576,.8111,.8672,.9479,1.0625,1.2099,1.3814,1.569,1.7709,1.9788,2.1801,2.3676,2.5352,2.6716,2.7697,2.8265,2.8739,2.9147,2.9525,2.999,3.0514,3.1088,3.1688,3.2324,3.297,3.3506,3.3966,3.4366,3.4751,3.5124,3.5491,3.5864,3.6238,3.6613,3.6613]},right:{launch:14,through:22,floor:34,travel:[0,.0603,.126,.1977,.2798,.3718,.4666,.5562,.6317,.697,.7592,.8258,.8961,.9703,1.0438,1.1648,1.2916,1.4156,1.5299,1.6586,1.7883,1.9153,2.0479,2.186,2.3289,2.4504,2.5761,2.7026,2.8253,2.9565,3.089,3.2221,3.3565,3.4886,3.6047,3.6632,3.7025,3.7357,3.7723,3.8087,3.848,3.8858,3.9248,3.9663,4.009,4.0538,4.0978,4.1406,4.1814,4.2193,4.2552,4.2552]}};function ll(t,e=0){let{launch:r,through:a,floor:i,travel:l}=k2[t],s=l.length-1,n=oe(e*30,0,s),o=Math.min(Math.floor(n),s-1);return{clip:bi("morrow_wall_"+t),launch:r/30,through:a/30,floor:i/30,end:s/30,forward:De(l[o],l[o+1],n-o)-l[a]}}function y0(t,e,r,a,i=-1,l,s){let n=!!a,o=new WeakSet,c={value:1};function u(p){p.isMesh&&(p.castShadow=!0);let{material:f}=p;if(!f||o.has(f))return;o.add(f),qf(f,c);let h=f.onBeforeCompile,m=f.customProgramCacheKey();f.customProgramCacheKey=()=>m+(n?".image":".runner"),f.onBeforeCompile=(v,x)=>{h.call(f,v,x),v.uniforms.beneath=r,v.uniforms.imageSlot={value:i+2};let g=`varying float gearHeight;
`;v.vertexShader=g+`uniform float beneath, imageSlot;
`+v.vertexShader.replace("#include <project_vertex>",`
        gearHeight = (modelMatrix * vec4(transformed,1.)).y;
        #include <project_vertex>
        if (beneath > .5 && ${n?"(beneath < 1.5 || beneath == imageSlot) && cameraPosition.y > 0.":"cameraPosition.y < 0."})
          gl_Position = vec4(2.,2.,2.,1.);
      `),n&&(v.uniforms.lureRow=l,v.vertexShader=`uniform float lureRow;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          if (imageSlot == lureRow + 2. && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);`),v.uniforms.echoFloor=a,v.fragmentShader=g+`uniform float echoFloor;
`+v.fragmentShader.replace("#include <alphatest_fragment>",`if (gearHeight < echoFloor-.0001) discard;
#include <alphatest_fragment>`))}}t.addEventListener("childadded",({child:p})=>{p.traverse(u),s?.(p)});function d(p,f,h,m){return p.bare?(t.visible=!1,p.previewClip=p.projectileClip=null,Gf.bare):(c.value=p.opacity??1,t.visible=c.value>0,e(p,f,h,m))}return d.dispose=()=>{e.dispose(),t.removeFromParent()},d}async function t1(t,e,r,a){let i={};if(r!==!1)try{let[s,n]=await Rf(e);if(s.count!==t.count||s.stride!==t.stride)throw new Error("Motion rig mismatch");i=Yf(s,n)}catch(s){r&&console.warn(e+" unavailable, using native Solo clips.",s)}let l={};for(let[{clip:s,end:n},o]of a){let c=i[s],u=typeof o=="string"?t.clips[o]:o;l[s]=c&&Math.abs(c.seconds-n)<1e-4?c:u}return l}function b2(t){let e=["left","right"].map(r=>[ll(r),"roll_combat_f_0"]);return t1(t,"morrow-walls",import.meta.morrowWalls,e)}var z2={push:"hit_combat_f",prone:"hit_combat_f",rise:"roll_combat_f_0",roll:"roll_combat_f_0",slide:"roll_combat_f_0",pivot:"run_combat_loop_f_r_45",shove_a:"parry_counter_r",shove_v:"hit_combat_f",tackle_a:"run_attack_01",tackle_v:"hit_combat_f"};function M2(t){let e=w2.map(r=>[va(r),z2[r]]);for(let r of[...Si,...Object.values(hr)])e.push([r,r.fallback]);for(let[r,a]of fn.entries()){let i=t.clips[Yc.tracks[Yc.jog[r]].clip];e.push([a,i?{...i,seconds:a.end}:"roll_combat_f_0"])}return t1(t,"morrow-interactions",import.meta.morrowInteractions,e)}var a1=class extends Ff{lureRow={value:-1};beneath={value:0};echoFloor={value:Ke};get standalone(){return!1}async readTechniques(){let t=await Promise.all([If(this.hero),b2(this.hero),M2(this.hero)]);Object.assign(this.hero.clips,...t)}bindProps(t,...e){let r=new Nt;return t.add(r),this.heroGear=r,y0(r,super.bindProps(r,...e),this.beneath)}setEchoCoat(t){this.onEchoGear=t;let e=this.echoGear?.[0]?.group;e&&t&&e.traverse(t)}prewarmEcho(t){if(!this._echoBind||!this._echoInfo)return;let e=this._echoInfo,r=e.count+(e.sockets?.length??0),a=new Float32Array(r*12);for(let s=0;s<r;s++)a[s*12]=a[s*12+5]=a[s*12+10]=1;let i=new St,l={id:2,x:0,y:0,z:0,yaw:0,time:0,loop:!0,opacity:1,base:new me,tip:new me,shield:new me,normal:new me,up:new me,hips:new me,chest:new me,leftHand:new me,rightHand:new me,leftTip:new me,rightTip:new me};for(let s of t){let n=Jt.weapons.get(s);!n||!e.clips[n.idle]||(l.weapon=s,l.secondary=null,l.clip=n.idle,this._echoBind(l,a,0,i))}this.echoGear?.[0]&&(this.echoGear[0].group.visible=!1)}bindEchoProps(t,e,r,a){let i=this.echoGear=[];this._echoInfo=e;let l=(s,n,o,c)=>{if(!i[o]){let u=new Nt;t.add(u);let d=super.bindProps(u,e,r,a,null,()=>!0),p=o===0?f=>this.onEchoGear?.(f):null;i[o]={group:u,present:y0(u,d,this.beneath,this.echoFloor,o,this.lureRow,p)}}return i[o].present(s,n,o,c)};return this._echoBind=l,l.commit=(s,n)=>{for(let o=0;o<i.length;o++){let c=i[o].group;o<s?c.scale.copy(n.scale):c.visible=!1}},l.dispose=()=>{for(let{present:s}of i)s.dispose()},l}},P2={vertexShader:`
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
      ${xe}
    }`};function Cl(t,e,r,a){let[i,l,s,n]=Qu[r],o=e+i*12;for(let c=0;c<3;c++){let u=o+4*c;a.setComponent(c,t[u]*l+t[u+1]*s+t[u+2]*n+t[u+3])}return a}function S2(t,e){let r=e,a=new Nt;a.name="Morrow | signet",a.visible=!1,t.add(a);let i={time:{value:0},gather:{value:0},loose:{value:0}},l=new Le({...P2,uniforms:i}),s=new Hc({color:12684631,roughness:.31,metalness:.57,emissive:4005384}),n=new Hc({color:1252400,roughness:.26,metalness:.4});function o(k,M,P=0){let z=new Ae(k,M);return z.position.z=P,a.add(z),z}let c=o(new An(.012,.0038,12,36),n);c.rotation.x=Math.PI/2,c.scale.z=1.64;for(let k of[-1,1]){let M=o(new An(.013,.0013,9,36),s);M.rotation.x=Math.PI/2,M.position.y=k*.005}let u=o(new tc(.0168,.011,.014,8),s,.018);u.rotation.x=Math.PI/2,o(new An(.014,7e-4,8,48),n,.025);let d=o(new mh(1,48,24),l,.024);d.scale.set(.0137,.0137,.005);let p=new me,f=new me,h=new me,m=new me,v=new me,x=new me,g=new St,w=new St;function y(k){if(a.visible=!!k&&!k.opening&&!k.done,!a.visible)return;let{tier:M,time:P}=k,z=M==="hard";i.time.value=z?P:0,i.gather.value=z?E(P,16,20):1;let S=i.loose.value=z?0:E(P,12.25,13.94)*(1-E(P,16.58,17.62));r.getMatrixAt(0,g);let L=r.userData.poseMap?.image.data;L?(Cl(L,0,"ring_01_l",h),Cl(L,0,"ring_02_l",m).sub(h).normalize(),Cl(L,0,"pinky_01_l",x),Cl(L,0,"middle_01_l",v).sub(x),f.crossVectors(v,m).normalize()):(h.set(.21,.884,.335),m.set(-.32,-.94,-.13).normalize(),f.set(.46,-.28,.84).normalize()),a.position.copy(h).addScaledVector(m,.014+.011*S).applyMatrix4(g),m.negate().transformDirection(g),f.transformDirection(g),v.crossVectors(m,f).normalize(),a.quaternion.setFromRotationMatrix(w.makeBasis(v,m,f)),p.copy(a.position).addScaledVector(f,d.position.z+d.scale.z),k.ring=p,k.ringNormal=f}function b(){a.removeFromParent();for(let k of a.children)k.geometry.dispose();for(let k of[n,s,l])k.dispose()}return{ring:p,ringNormal:f,update:y,rebind(k){r=k},dispose:b}}async function r1(t,e){let{hero:r}=t,a=e.filter(l=>!r.clips[Jt.weapons.get(l).idle]);if(!a.length)return;let{hero:i}=await Ah("cast/idles");if(i.stride!==r.stride)throw new Error("Mismatched party stances");await Promise.all(a.map(async l=>{let s=Jt.weapons.get(l).idle;sf(i,s,await oo("cast/stances/"+l+".poses")),r.clips[s]??=i.clips[s]}))}function w0(t,e,{lift:r,tap:a,glance:i},l){let s=t.userData.poseMap?.image;if(!s||!r&&!a&&!i)return;let n=s.data,o=e*s.width*4,c=new me;function u(p,f,h,m=1,v=2){Cl(n,o,p,c);let x=Math.cos(h),g=Math.sin(h);for(let w of f){let y=o+12*Qu[w][0],b=y+4*m,k=y+4*v;for(let M=0;M<4;M++){let P=M===3?c.getComponent(m):0,z=M===3?c.getComponent(v):0,S=n[b+M]-P,L=n[k+M]-z;n[b+M]=S*x-L*g+P,n[k+M]=S*g+L*x+z}}}if(i){let p=Math.PI/30*i,f=-.04*Math.abs(i),h=["neck_01","neck_02","head"];u("neck_01",h,f*.35),u("head",["head"],f*.65),u("neck_01",h,p*.35,2,0),u("head",["head"],p*.65,2,0)}r&&(u("neck_01",["neck_01","neck_02","head"],.18*r),u("head",["head"],.38*r)),a&&u("calf_l",["calf_l","foot_l","ball_l"],.36*a);let d=a?{...l,impactPose:{weight:1}}:l;t.userData.syncSkin?.(e,d)}function _2(t,e,r,a,i){let l=e,s=S2(t,l),n=Array.from({length:8},(L,C)=>Ki(113+C,"hero",0,0,0)),o=new St,c=new St().makeScale(-1,-1,1),u,d,p,f,h,m,v,x;function g(L,C){let{opening:A,time:T,move:_}=L,D=C[0],R=_?.frames;for(let I=0;I<8;I++){let j=Yd(L,I);if(j.opacity<=.001)continue;let B=n[I],O=I%2?1:-1;B.witnessIndex=I;let{x:W,y:U,z:X,opacity:K}=j,F=j.yaw+(L.reduced?0:(1-j.turn)*O*1.25);Object.assign(B,{x:W,y:U,z:X,yaw:F,displayYaw:F,opacity:K,previewTarget:!0});let Z=!A&&R?.length,Y=_?.hits?.[0]?.frame??Math.floor((R?.length??0)*.62),q=T-(8.25+.27*(I>>1)),G=q+Y/60,V=Math.round(G*60),se=Z?R[Math.max(0,Math.min(V,R.length-1))]:null,re=se&&r.hero.clips[se.clip],H=A&&i?.length?i[I%2]:null;B.weapon=H??(re?se.weapon??_.weapon??D.weapon:D.weapon),B.secondary=H?null:re?B.weapon===_.secondary?_.weapon:_.secondary:D.secondary,B.impactPose=B.gripPose=null,B.flash=0;let te=Jt.weapons.get(B.weapon).idle,ve=T+.37*I;if(fi(B,te,ve,!0),re){let Pe=G-(R.length-1)/60,Q=se.loop?0:Math.max(0,re.seconds-se.time),ne=E(Pe,Math.max(0,Q-.27),Q+.09),ke=E(G,-.21,0)*(1-ne);if(ke>0){let Re=se.time+Math.min(Q,Math.max(0,Pe));if(fi(B,se.clip,Re,se.loop,(se.pitch??0)*ke),ke<1){let we=r.hero.clips[te];B.impactPose={clip:we,time:ve%we.seconds,weight:1-ke},ke<.5&&(B.gripPose=B.impactPose)}B.flash=Math.max(0,1-Math.abs(V-Y)/12)*.61;let Te=E(q,-.42,-.14)*(1-E(q,.26,.79)),Ee=Number.isFinite(se.x)?Math.min(1.2,Math.hypot(se.x-R[0].x,se.z-R[0].z)):0,fe=L.reduced?0:Ee*(1-E(Pe,0,Math.min(.92,Q+.1)));B.yaw=B.displayYaw=F-.69*O*Te*ke,B.x+=Math.sin(F)*fe,B.z+=Math.cos(F)*fe}}C.push(B)}}function w(L,C){let A=C[0];m||(m=i?.length===3?i:["bow","sword-shield","spear","scythe","greatsword"].filter(B=>B!==A.weapon&&B!==A.secondary&&Jt.weapons.get(B)).slice(0,3),r1(r,m).catch(B=>console.warn("Missing invitation stance",B)));let{time:T,x:_,z:D,yaw:R}=L,I=Math.cos(R),j=Math.sin(R);m.forEach((B,O)=>{let W=Jt.weapons.get(B).idle;if(!r.hero.clips[W])return;let U=T-5.5-O*.65,X=E(U,0,1.6)*(1-E(T,15.6+.4*O,17.4+.4*O));if(!X)return;let K=n[O],F=O%2?-1:1;K.witnessIndex=O;let Z=F*(O===2?3.8:1.86),Y=O===2?.86:.16;K.x=A.x+I*Z+j*Y,K.z=A.z-j*Z+I*Y,K.y=0,K.yaw=K.displayYaw=Math.atan2(_-K.x,D-K.z)+F*(L.reduced?0:.88*(1-E(U,1.25,2.94))),Object.assign(K,{weapon:B,secondary:null,previewTarget:!0,opacity:X,flash:0,impactPose:null,gripPose:null}),fi(K,W,U+(B==="bow"?5.46:B==="spear"?9.48:B==="scythe"?7.41:0),!0),C.push(K)})}function y(L,C,A){let T=C[0],{opening:_,look:D,shadow:R,answer:I=0}=L,j;if(_&&L.tier==="nightmare"){let B=L.reduced?0:.64*(R??0);j=a({x:T.x,z:T.z-B,yaw:T.yaw,weapon:T.weapon},!1,A),j.time=T.time}else{if(!_&&!h){let{x:B,z:O}=L.origin??T,W=L.boss?Math.atan2(L.boss.x-B,L.boss.z-O):T.displayYaw??T.yaw;h={x:B,z:O,yaw:W}}j=a({..._?T:h,weapon:T.weapon,clip:_?T.clip:Jt.weapons.get(T.weapon).idle,time:_?T.time:L.time,loop:!_||T.loop},!1,A),_&&(j.footwork=T.footwork,j.displayYaw=T.displayYaw)}j.secondary=T.secondary,u=C.length-1,d=j,r.beneath.value=u+2,p=_?D:E(I,.42,.92),f=E(I,0,.16)*(1-E(I,.16,.26)),C.push(j)}let b=new me,k;function M(L){let C=l.userData.poseMap?.image.data;C&&(l.getMatrixAt(0,o),Nf(C,0,o,L.joint,L,0,b),l.setMatrixAt(0,o),k=r.echoGear[0]?.group,k?.position.copy(b))}function P(L,C,A){if(k?.position.set(0,0,0),k=null,x&&(x.scale.set(1,1,1),x.position.x=0),x=null,v=!1,u=-1,d=null,(!L||L.opening||!L.exit)&&(h=null),!L||L.done)return;L.tier==="hard"?(v=L.opening&&l.scale.y===-1,v&&(l.scale.y=1),g(L,C)):L.opening||w(L,C);let T=L.opening&&(L.release??0)<1;(L.exit||T&&(L.tier==="hard"||L.shadow>0))&&y(L,C,A)}function z(L){if(v){l.getMatrixAt(0,o);let C=2*o.elements[12];c.setPosition(C,0,0),l.setMatrixAt(0,o.premultiply(c)),x=r.echoGear[0]?.group,x&&(x.scale.set(-1,-1,1),x.position.x=C)}return L?.plant&&!L.done&&M(L.plant),L?.glance&&!L.done&&w0(l,0,{glance:L.glance},L.boss),u>=0&&w0(l,u,{lift:p,tap:f},d),s.update(L),d}function S(L){l=L,s.rebind?.(L)}return{prepare:P,finish:z,rebind:S,dispose:s.dispose,ring:s.ring,ringNormal:s.ringNormal}}var C2=[[-5.9,1.5,-2,1.25],[5.1,.18,1.75,-1.94],[2.9,3,-5.1,-.61]];function L2(t,e,r,a,i,l){let s=e,n=[],o=[],c,u,d,p,f,h;function m(w,y){let{recordTime:b}=w,k=t.userData.poseMap,M=Math.floor(b*60+1e-6);if(!k||M<=d)return;d=M;let{clip:P,time:z,loop:S,displayYaw:L,yaw:C,y:A,dashing:T,pitch:_,fallTime:D}=y,R=r.heroGear.children[0]?.children,I={at:b,clip:P,time:z,loop:S,yaw:L??C,actor:{y:A??0,dashing:!!T,pitch:_??0,fallTime:D??0},pose:k.image.data.slice(),plant:t.geometry.attributes.bootPlant?.getX(0)??ed(y),anchors:R?.map(j=>j.visible?j.matrix.clone():null)};n.push(I),!p&&w.d>=6&&y.stepped&&(p=I),!f&&w.air?.time>=.42&&(f=I),!h&&w.player.dashing&&z>=.18&&(h=I)}function v(w){let y=0,b=n.length-1;for(;y<b;){let k=y+b+1>>1;n[k].at<=w+1e-6?y=k:b=k-1}return n[y]}function x(w,y,b){let{beat:k,t:M,player:P,traversal:z,bait:S}=w;(P!==c||w.recordingId!==u||k==="return"&&n.length)&&(c=P,u=w.recordingId,d=-1,p=f=h=null,n.length=0),o.length=0;let L=(C,A)=>{let T=b({...C,weapon:P.weapon,wardrobePose:A?.actor??C.wardrobePose});T.secondary=y[0].secondary,A&&(o[y.length-2]={frame:A,actor:T})};if(k==="arrival"||k==="rise"&&M<.72){let C=k==="rise"?M:0;a.value=.88,l.value=E(C,.19,.68),b({x:0,y:0,z:0,yaw:0,clip:"idle_combat",time:w.clock,loop:!0,opacity:1-E(C,.61,.72)})}else if(k==="replay"&&w.echo&&w.echoTime<w.recordTime+.4){s.scale.y=-1,i.value=.77;let C=w.echo,A=v(w.echoTime);L({x:C.x,y:C.y-4.8,wardrobePose:C,z:194-C.d,yaw:A?.yaw??C.yaw,opacity:1-E(w.echoTime-w.recordTime,0,.4),clip:A?.clip??C.clip,time:A?.time??C.time,loop:A?.loop??C.loop},A)}else if(k==="seal"&&S){i.value=1;let C=S.age-1.65,A=1-E(C,-.85,0),T=f??v((n.at(-1)?.at??0)*.53),_=z.plunge===z.jump?z.hold:null,D=C<-.85&&T?T:null;L({x:S.x,z:194-S.d,y:4.7*A,yaw:D?.yaw??Math.PI,opacity:E(C,-1.65,-1.43)*(1-E(C,.12,.49)),clip:D?.clip??(C<0?z.plunge:z.land),time:D?.time??(C<0?Math.min(C+.85,_??1/0):C+z.landTime),loop:D?.loop??(C<0&&_==null)},D)}else if(k==="suspend"){a.value=.68;let C=E(M,3.76,4.74),A=M-hi+.384;b({x:Math.min(0,-4+Math.max(0,M-1.52)*1.7475),y:0,z:-.8,yaw:Math.PI*.5+(3.25-Math.PI*.5)*C,opacity:E(M,0,.62)*(1-E(M,5.84,6.48)),clip:A>=0?Hf[0]:null,time:A,loop:!1,smoothEcho:!0});let T=[p,h,f];for(let[_,[D,R,I,j]]of C2.entries()){let B=T[_]??v((n.at(-1)?.at??0)*(.19+_*.31)),O=B?.clip??[z.launch,z.dash,z.jump][_];L({x:D,y:R,z:I,yaw:j,clip:O,time:B?.time??.22,loop:B?.loop,opacity:.65*E(M,0,.7)*(1-E(M,hi,6.15))},B)}}else if(k==="return"||k==="land"){a.value=.92-.4*E(w.landed,0,1.9);let C=k==="land"?0:w.drop-135;r.echoFloor.value=Ke+C,b({x:0,y:C,z:0,yaw:0,clip:"idle_combat",time:w.clock,loop:!0})}}function g(w,y){w.beat==="record"&&m(w,y),o.forEach((b,k)=>{let{frame:M,actor:P}=b,z=s.userData.poseMap;if(!z)return;z.image.data.set(M.pose,k*M.pose.length);let S={y:Math.abs(P.y)>.002?P.y:M.actor.y,dashing:P.dashing||M.actor.dashing,pitch:P.pitch||M.actor.pitch,fallTime:P.fallTime||M.actor.fallTime};s.userData.syncSkin?.(k,S),s.geometry.attributes.bootPlant.setX(k,M.plant);let L=r.echoGear[k]?.group.children[0]?.children;M.anchors?.forEach((C,A)=>{let T=L?.[A];T&&(T.visible=!!C,C&&T.matrix.copy(C),T.matrixWorldNeedsUpdate=!0)})})}return{play:x,finish:g,rebind(w){s=w}}}function A2(t){return J.smoothstep(t,1.105,1.93)}function T2(t,e){let r=A2(e),a=Math.PI*r,i=Math.cos(a),l=Math.sin(a);t.uRoll.value.set(i,-l,0,l,i,0,0,0,1),t.uInversion.value=r;let s=J.smoothstep(e,.06,.94);t.uSource.value.set(-1.75*s+r*8.35,4.4+r*4.4,-17-12*r).applyMatrix3(t.uRoll.value)}var R2=30,i1=.64*4.7;function F2(t){let e=t?.children[0];if(!e||!t.visible)return;e.updateWorldMatrix(!0,!0);let r=e.matrixWorld.clone().invert(),a=[];return e.traverseVisible(i=>{i.isMesh&&a.push({geometry:i.geometry,matrix:r.clone().multiply(i.matrixWorld)})}),a}function I2(t){let e,r=0,a=[];function i(s,n,o,c,u,d){if(e!==s&&(a.length=0,e=s,r=0),r>i1||!o||!c||n<=0||(r+=n,r*R2<a.length))return;let p=(f,h)=>{let{data:m,width:v}=f.userData.poseMap.image,x=new St;return f.getMatrixAt(0,x),f.scale.z<0&&(x.elements[14]*=-1,x.elements[0]*=-1,x.elements[10]*=-1),{pose:m.slice(0,v*4),transform:x,actor:h?{y:h.y??0,pitch:h.pitch??0,dashing:!!h.dashing,fallTime:h.fallTime??0,impactPose:h.impactPose?.weight?{weight:1}:null,motionState:h.motionState?.aerial?{aerial:!0}:null}:{y:x.elements[13]},plant:f.geometry.attributes.bootPlant?f.geometry.attributes.bootPlant.array.slice(0,2):new Float32Array([h?ed(h):0,Ke]),dock:f.geometry.attributes.pulse.getW(0),shade:f.geometry.attributes.pulse.getZ(0),gear:F2(f===o?t?.heroGear:t?.echoGear[0]?.group)}};a.push({time:r,pair:[p(o,u),p(c,d)]})}function l(s){if(!a.length)return null;let n=a.findIndex(o=>o.time>=s);return a[n<0?a.length-1:n].pair}return{record:i,read:l}}var D2=`
  varying vec2 vLocal;
  void main() {
    vLocal=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,0.,position.y,1.);
  }`,j2=`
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
    ${xe}
  }`;function B2(t,e,r,a,i){let l=r,s=I2(a),n=new Nt;n.name="Morrow | Replay equipment";let o=new rd({color:11131373,transparent:!0,depthWrite:!1}),c={value:0},u={value:0},d=new Ae(new id(12.55,128),i?.(c,u)??new Le({vertexShader:D2,fragmentShader:j2,uniforms:{uAge:c,uAlpha:u},side:qe,transparent:!0,depthWrite:!1}));d.name="Morrow | Opening replay",d.material.forceSinglePass=!0,d.visible=!1,d.renderOrder=-1,d.add(n),t.add(d);let p,f=!!i,h=new me,m=new St,v=new me(1,1,1);function x(w,y,b,k,M,P,z){if(d.visible=f,f&&(d.frustumCulled=!1,d.position.y=-1e3,f=!1),!k||!e.userData.poseMap||!l.userData.poseMap)return;if(b===0&&M&&s.record(w,y,e,l,P,z),b<=1.14||b>=1.81||l.count!==1){p=void 0;return}p==null&&(k.getWorldDirection(h),p=Math.atan2(-h.x,-h.z));let S=(b-1.14)/.67,L=E(S,.72,1);c.value=S,u.value=E(S,0,.18)*(1-E(S,.87,1));let C=(43-27*E(S,0,.91))*(1-L),A=(16-8*E(S,0,.89))*(1-L);d.rotation.set(Math.PI-(.41+.1*Math.sin(Math.PI*S))*(1-L),p,0,"YXZ"),d.position.set(-Math.sin(p)*C,A,-Math.cos(p)*C),d.updateMatrix(),d.visible=!0;let T=s.read(S*i1);if(n.visible=!!T&&S<=.94,!n.visible)return;let _=l.userData.poseMap,{pulse:D,bootPlant:R}=l.geometry.attributes,I=l.scale.z;o.opacity=u.value;let j=0;for(let B of T){let O=l.count++;m.multiplyMatrices(d.matrix,B.transform),m.elements[14]*=I,m.elements[2]*=I,m.elements[6]*=I,m.elements[10]*=I,m.scale(v.set(1.26,1.26,I*1.26)),l.setMatrixAt(O,m),_.image.data.set(B.pose,O*B.pose.length),l.userData.syncSkin?.(O,B.actor),R.setXY(O,...B.plant);let W=B.shade>1.5||B.shade<-2;D.setXYZW(O,O===1?.56:.03,u.value,W?-3:-2,B.dock);for(let U of B.gear??[]){let X=n.children[j++];X||(X=new Ae(U.geometry,o),X.matrixAutoUpdate=!1,n.add(X)),X.geometry=U.geometry,X.visible=!0,X.matrix.copy(B.transform).scale(v.setScalar(1.26)).multiply(U.matrix),X.matrixWorldNeedsUpdate=!0}}for(;j<n.children.length;j++)n.children[j].visible=!1}function g(){o.dispose(),d.removeFromParent(),d.material.dispose(),d.geometry.dispose()}return{update:x,rebind(w){l=w},dispose:g}}var E2=`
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
`;function fs(t,e,r){let a=t.customProgramCacheKey(),i=t.onBeforeCompile;t.customProgramCacheKey=()=>a+".exchange",t.onBeforeCompile=(l,s)=>{i.call(t,l,s),l.uniforms.uGrip=e.uGrip,l.uniforms.uGripL=e.uGripL,l.uniforms.uDual=e.uDual,l.uniforms.uExchange=e.uExchange;let n=`varying vec4 vExchange;
`,o=r?"vec4((modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz, gl_InstanceID == 0 && (heldSection || section > 8.5) ? 1. : 0.)":"modelMatrix*vec4(transformed,1.)";l.vertexShader=n+l.vertexShader.replace("#include <project_vertex>","vExchange = "+o+`;
#include <project_vertex>`),l.fragmentShader=n+`uniform vec3 uExchange, uGrip, uGripL;
uniform float uDual;
`+l.fragmentShader.replace("#include <opaque_fragment>",E2)}}var lr=76,go=74,W2=`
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
    if (gl_InstanceID >= ${lr}) {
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
`,O2=`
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
    ${xe}
  }
`;function $2(t){let e=new _t;e.setAttribute("position",new ye([-.38,0,0,0,1,0,.17,-.8,.13,.17,-.8,.13,0,1,0,.38,-.19,.4],3));let r=lr+go,a=new lt(new Float32Array(r*4),4),i=vt(2835);for(let s=0;s<r;s++){let n=s<lr?s/lr:(s-lr)/go;a.setXYZW(s,n,i(),i(),i())}e.setAttribute("seed",a),e.setAttribute("destination",new lt(new Float32Array(r*3),3).setUsage(gt));let l=new Ae(e,new Le({uniforms:t,vertexShader:W2,fragmentShader:O2,side:qe,transparent:!0,depthWrite:!1,blending:ga}));return l.material.forceSinglePass=!0,l.name="Morrow | Weapon exchange",l.visible=l.frustumCulled=!1,l.renderOrder=4,l}function q2(t,e,r){let a={uHilt:{value:new me},uTip:{value:new me},uGrip:{value:new me},uGripL:{value:new me},uDual:{value:0},uPane:{value:new me},uTime:{value:0},uExchange:{value:new me}};fs(e.material,a,!0);let i=$2(a);t.add(i);let l=i.geometry.attributes.destination,s=new WeakSet,n=[],o=new me,c={clip:null,time:0,planted:!0,weight:0},u=Si[0],d={full:!1},p,f=!1,h,m,v;function x(P){!P.isMesh||!P.material||s.has(P.material)||(fs(P.material,a,!1),s.add(P.material))}r.setEchoCoat?.(P=>P.traverse(x));function g(){h=m=v=null,f=!1,i.visible=!1,a.uExchange.value.y=0,a.uDual.value=0}function w(P){let{boss:z,foe:S}=P,L=S.mind.blades?.theft,C=L?.broken?null:L??S.mind.cast;if(m!==P&&g(),m=P,p=0,f=!1,!L&&S.mind.stage!=="cast"||!C?.move.frames||S.mind.fragment)return;let A=C.move.weapon!==et.id;if(C.index>C.delay){A&&(h=S.clock);return}if(p=C.index/C.delay,f=A,c.planted=p<.46||!!z.footwork,p<.46){let T=r.hero.clips;c.clip=L?T.parry_l:T[u.clip]??T.parry_l;let _=L?.22:c.clip===T.parry_l?0:u.end;c.time=Math.min(_,C.index*P.combat.tick),c.weight=E(p,0,.21)*(1-E(p,.34,.46))}else{let T=C.move.frames[0],_=C.move.air&&Jt.weapons.get(C.move.weapon).idle;c.clip=r.hero.clips[_||T.clip],c.time=_?0:T.time,c.weight=E(p,.46,.67),z.weapon=C.move.weapon,z.secondary=C.move.secondary,z.gripPose=c,z.footwork?.full&&(d.tracks=z.footwork.tracks,d.weight=z.footwork.weight,z.footwork=d)}z.impactPose=c}function y(P){P.isMesh&&(s.has(P.material)||(fs(P.material,a,!1),P.material.needsUpdate=!0,s.add(P.material)),n.push(P))}function b(P,z){let{boss:S,foe:L}=P;i.visible=!1;let C=a.uExchange.value;C.y=0,a.uDual.value=0;let A=L.mind.transit;if(A){h=null;let Y=A.stage==="run"?E((1-A.progress)*A.run,0,.22):A.stage==="land"?E(A.progress,.4,.95):0;a.uGrip.value.copy(S.base),C.set(2.12*Y-.13,(1-Y)*(z?.25:1),+(A.stage==="land"));return}if(!p||!f){if(L.mind.stage==="hunt"&&h!=null&&L.clock>L.mind.since&&L.clock>=L.mind.followThrough){let Y=(L.clock-Math.max(h,L.mind.followThrough))/.26;a.uGrip.value.copy(S.base),C.set(.16+2*E(Y,0,1),(z?.24:.92)*(1-E(Y,.47,1)),0),Y>=1&&(h=null)}else L.mind.stage!=="cast"&&L.mind.stage!=="hunt"&&(h=null);return}let T=p,_=T>=.46,D=_?E(T,.52,.92):1-E(T,.14,.43),R=E(T,.04,.22)*(1-E(T,.79,.96));C.set(2.12*D-.13,R*(z?.25:1),Number(_));let{uGrip:I,uGripL:j,uDual:B,uHilt:O,uTip:W}=a;I.value.copy(S.base),_&&Ec(S.weapon).twinHands&&S.leftHand&&(j.value.copy(S.leftHand),B.value=1);let U=L.mind.blades?.theft??L.mind.cast;(T<.35||v!==U)&&(v=U,O.value.copy(S.base),W.value.copy(S.tip)),n.length=0;let X=r.echoGear[0]?.group.children[0],K=X?.name.startsWith("preview-");if(_&&X&&(X.updateWorldMatrix(!0,!0),X.traverseVisible(y),K&&X.children.length&&(I.value.setFromMatrixPosition(X.children[0].matrixWorld),X.children.length>1&&X.children[1].visible&&(j.value.setFromMatrixPosition(X.children[1].matrixWorld),B.value=1))),z||T<=.03||T>=.93)return;let F=U.pane,Z=U.site??(F>=0&&L.mind.phase<2&&dt(F));Z&&a.uPane.value.set(Z.x,2.88,Z.z),i.geometry.instanceCount=Z?lr+go:lr,i.visible=!0,a.uTime.value=T;for(let Y=0;Y<lr;Y++){if(n.length&&(K||Y%4===0)){let q=n[Y%n.length],G=q.geometry.attributes.position;o.fromBufferAttribute(G,Math.floor(Y*.618034%1*G.count)).applyMatrix4(q.matrixWorld)}else _&&Y%2&&Ec(S.weapon).twinHands?o.lerpVectors(S.leftHand,S.leftTip,Y/lr):o.lerpVectors(S.base,S.tip,Y/lr);l.setXYZ(Y,o.x,o.y,o.z)}l.needsUpdate=!0}function k(P){fs(P.material,a,!0)}function M(){r.setEchoCoat?.(null),i.removeFromParent(),i.geometry.dispose(),i.material.dispose()}return{prepare:w,finishCast:b,reset:g,rebind:k,dispose:M}}var G2=`
  if (vLikeness > .5 || surface.z < -1.5) {
    if (surface.y <= 0. || vAboveGlass < echoFloor-.0001) discard;
    diffuseColor.a = surface.y;
    if (vLikeness > .5) {
      outgoingLight = shellLight;
      ${Uf("surface.x")}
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
`;function k0(t,e){t.scale.z=-1,t.castShadow=!0;let{material:r}=t;r.blending=$s,r.depthWrite=!0;let a=r.onBeforeCompile,i=r.customProgramCacheKey();r.customProgramCacheKey=()=>i+".silver",r.onBeforeCompile=(s,n)=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`vec3 shellLight = outgoingLight;
#include <opaque_fragment>`),a.call(r,s,n),t.userData.poseMap=s.uniforms.poseMap.value,Object.assign(s.uniforms,e);let o=`varying float vAboveGlass, vMemoryBody, vLikeness, vMorrowBlade, vWrap;
`;s.vertexShader=o+`uniform float armored, dressedShadow, splitActive, beneath, perfectActive, likeness, lureRow;
`+s.vertexShader.replace("#include <project_vertex>",`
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
    `),s.fragmentShader=o+`uniform float emergence, crossingGlass, memoryLight, counterLight, echoFloor;
`+s.fragmentShader.replace("#include <opaque_fragment>",G2)};let l=t.customDepthMaterial;if(l){let s=l.onBeforeCompile,n=l.customProgramCacheKey();l.customProgramCacheKey=()=>n+".silverDepth",l.onBeforeCompile=(o,c)=>{s.call(l,o,c),o.uniforms.beneath=e.beneath,o.uniforms.lureRow=e.lureRow,o.uniforms.echoFloor=e.echoFloor,o.vertexShader=`varying float vShadowY;
uniform float beneath, lureRow;
`+o.vertexShader.replace("#include <project_vertex>",`
          vShadowY = (modelMatrix * instanceMatrix * vec4(transformed,1.)).y;
          bool shadowLure = float(gl_InstanceID) == lureRow;
          bool shadowHidden = beneath > .5 && (beneath < 1.5 || int(beneath) == gl_InstanceID + 2);
          #include <project_vertex>
          if (shadowLure || shadowHidden) gl_Position = vec4(2.,2.,2.,1.);
        `),o.fragmentShader=`varying float vShadowY;
uniform float echoFloor;
`+o.fragmentShader.replace("#include <alphatest_fragment>",`if (vShadowY < echoFloor - .0001) discard;
#include <alphatest_fragment>`)}}}function Ii(t,e=et.id,r=null){let a,i={},l={};return(s,n,o,c=!1,u=null)=>{let d=Jt.weapons.get(s.weapon??e),{motion:p,idle:f}=d,h=s.fallTime>0,m=a?.weapon!==d.id||!s.clip&&!h&&a.clip===p.fall.clip;return m&&(a=Ki(t,"hero",0,0,0),a.weapon=d.id,a.secondary=r,a.clip=f),a.previewTarget=n,a.wardrobePose=s.wardrobePose,a.smoothEcho=!!s.smoothEcho,a.x=s.x,a.y=s.y??0,a.z=n?-s.z:s.z,a.yaw=n?Math.PI-s.yaw:s.yaw,a.opacity=s.opacity??1,a.stepped=!1,a.impactPose=u,a.gripPose=u?.weight>.4?u:null,s.clip&&!u?(a.displayYaw=a.yaw,a.footwork=null,fi(a,s.clip,s.time,s.loop),i.x=1/0,a):(i.x===1/0&&fi(a,f,0,!0),h?(a.footwork=null,fi(a,p.fall.clip,Math.min(s.fallTime,p.fall.hold??1/0),!p.fall.hold),a):(a.time+=o,m||c||Math.hypot(a.x-i.x,a.z-i.z)>.5+9*o?(a.displayYaw=a.yaw,a.footwork=null,Os(a,l,p,a,o||1/60)):o>0&&(Os(a,l,p,i,o),a.stepped=l.stepped),i.x=a.x,i.z=a.z,i.yaw=a.yaw,a))}}function b0(t,e,r=!1){if(!t)return;let a=new Set;t.traverse(i=>{if(!i.isMesh||!i.material)return;let l=Array.isArray(i.material)?i.material:[i.material];for(let s of l){if(!s||a.has(s))continue;a.add(s);let n=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+(r?".reflection":".runner"),s.onBeforeCompile=(c,u)=>{n.call(s,c,u),c.uniforms.beneath=e,c.vertexShader=`uniform float beneath;
`+c.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          if (${r?"cameraPosition.y > 0.":"beneath > .5 && cameraPosition.y < 0."}) gl_Position = vec4(2.,2.,2.,1.);
        `)}}})}async function Y2(t,e,r=!1,{primary:a=et.id,secondary:i=null,library:l,body:s,renderer:n,replayMaterial:o,previewMaterial:c,showcase:u,outfit:d,wardrobe:p,dressReflection:f=!1}={}){let h=new Nt;h.userData.groundOffset=Ke;let m=l??new a1([a,i].filter(Boolean)),v={value:0},x={value:0},g={value:0},w={value:0},{beneath:y,echoFloor:b,lureRow:k}=m,M={value:0},P={value:0},z={value:0},S={value:0},L={armored:S,dressedShadow:{value:Number(f)},counterLight:z,emergence:v,crossingGlass:x,memoryLight:g,beneath:y,echoFloor:b,likeness:P,splitActive:w,perfectActive:M,lureRow:k},C,A,T,_,D,R,I,j,B,O,W,U;try{let $=Promise.resolve().then(()=>d?.(S,{counterLight:z,crossingGlass:x,splitActive:w})),ue=Promise.resolve().then(()=>typeof s=="function"?s(n):s??null),[N,pe,he,be]=await Promise.allSettled([$,Df(h,m,r?28:16,{body:ue,previewMaterial:c&&((de,Be,ge)=>c(de,Be,ge,L)),onRebuild(de){de&&(I=de,c?(I.userData.poseMap=I.material.poseMap,I.scale.z=-1):k0(I,L),U&&(U.mesh=I),j?.rebind?.(I),B?.rebind?.(I),O?.rebind?.(I),W?.rebind?.(I))}}),Promise.resolve().then(()=>p?.(m)),f?Promise.resolve().then(()=>s(n)):null]);if(_=he.value,C=be.value,N.status==="fulfilled"&&(D=N.value),pe.status==="fulfilled"&&(R=pe.value),he.status==="rejected")throw he.reason;if(N.status==="rejected")throw N.reason;if(pe.status==="rejected")throw pe.reason;if(be.status==="rejected")throw be.reason;if((r||a!==et.id||i)&&await Promise.all([m.loadTechniques(),m.load()]),_?.guests.length&&await r1(m,_.guests),u&&await u.load(m),f){let de=new Nt;h.add(de),A=R.bindReflection(C,de,h.getObjectByName("hero-batch-hero")),de.children[0].name="challenge-reflection",b0(de,y,!0),A.rest()}}catch($){throw C?.dispose(),_?.dispose(),D?.dispose?.(),R?.dispose?.(),$}I=h.getObjectByName("echo-batch-hero"),c?(I.userData.poseMap=I.material.poseMap,I.scale.z=-1):k0(I,L);let X=h.getObjectByName("hero-batch-hero");if(X.castShadow=!0,c)X.userData.poseMap=X.material.poseMap;else{let $=X.material,ue=$.onBeforeCompile,N=$.customProgramCacheKey();$.customProgramCacheKey=()=>N+".runner",$.onBeforeCompile=(pe,he)=>{ue.call($,pe,he),X.userData.poseMap=pe.uniforms.poseMap.value,pe.uniforms.beneath=y,pe.vertexShader=`uniform float beneath;
`+pe.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        if (beneath > .5 && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);
      `)},b0(h.getObjectByName("fighter-body"),y)}let K=!!c;j=B2(t,X,I,m,o),B=r?q2(h,I,m):null,r&&m.prewarmEcho([a,i].filter(Boolean)),O=L2(X,I,m,v,g,x);let F=Ii(0,a,i),Z=Ii(102,a,i),Y=Ii(102),q=Ii(113);W=_2(h,I,m,Ii(121,a,i),_?.guests);let G=[],V=new St,se=1,re=0,H=null;t.add(h);function te($,ue){let N=W.finish($);if(!A)return;if(!N)return A.rest();let{data:pe,width:he}=R.echoSurface.poses.image,be=(y.value-2)*he*4;T??=new Float32Array(he*4),T.set(pe.subarray(be,be+he*4)),A.pose(N,ue,T)}function ve($,ue,N,pe=0,he){if(B?.reset(),W.prepare(null),te(null,N),P.value=0,k.value=-1,u){h.visible=!0,h.position.y=0,I.scale.set(1,1,1),G[0]=F($??{x:0,z:0,yaw:0,opacity:0},!1,N),G[1]=u.actor,R.update(G,N),D.update(R.echoSurface,!0);return}if(h.visible=!!$,!$)return j.update(null,0,0,null,!1);y.value=0,b.value=Ke;let be=F($,!1,N);G[0]=be;let de=re<1.49&&pe>=1.49||re>1.29&&pe<=1.29,Be=!!D&&!!ue&&pe>=1.49;I.scale.set(1,1,Be?1:-1);let ge=Be?Y(ue,!1,N,de):Z(ue??$,!!ue,N,de);re=pe;let Se=J.smoothstep(pe,1.1,1.29),Ge=J.smoothstep(pe,1.49,1.86);z.value=0,g.value=J.smoothstep(pe,.24,.94),v.value=J.smoothstep(pe,1.29,1.86),x.value=Math.sin(Math.PI*(Se-Ge)),ge.y-=2.26*(Se-Ge),ue&&ge.opacity>0?G[1]=ge:K?(ge.y=-1e3,G[1]=ge):G.length=1,K=!1,R.update(G,N),j.update($,N,pe,he,!!ue,be,G[1]),D?.update(R.echoSurface,Be),_?.update(R.echoSurface,G,S.value,y.value,-1),Pe(be,$);let Tt=be.hips.y-be.y;$.fallTime||(se=Tt),h.position.y=se-Tt}function Pe($,ue){if($.stepped&&e){let N=Math.round($.footwork.phase*2)%2===1,{x:pe,z:he}=N?$.rightFoot:$.leftFoot;e(ue,{x:pe,z:he})}}let Q=Array.from({length:4},($,ue)=>Ii(102+ue)),ne={clip:null,planted:!0,time:0,weight:0};function ke($){let{player:ue,cut:N}=$;if(!ue.upper)return null;let pe=ue.upper==="guard";ne.clip=m.hero.clips[ue.clip],ne.time=ue.time;let he=pe?1:1-E(ue.time,.28,.49),be=pe&&N?E(N.at-$.d,.35,1.04):1;return ne.weight=.83*E(ue.time,0,.085)*he*be,ne}function Re($,ue,N=$.opening){B?.reset(),P.value=0,k.value=-1,j.update(null,0,0,null,!1);let{player:pe,d:he,drop:be,clock:de,landed:Be,traversal:ge}=$;h.visible=!0,h.position.y=0,b.value=Ke,I.scale.set(1,1,1),v.value=x.value=g.value=w.value=y.value=0,G.length=1;let Se=$.cut&&!$.cut.resolved&&!$.cut.parry?E($.d,$.cut.at-6,$.cut.at-2):$.threat?1-E($.threat.remaining,.51,1.2):0;z.value=$.tier!=="hard"?0:$.action==="guard"?1:.28*Se,G[0]=F(pe,!1,ue,!1,ke($));function Ge(Fe){let Ie=Q[G.length-1](Fe,!1,ue);return Ie.previewTarget=!0,Ie.secondary=null,G.push(Ie),Ie}if($.tier==="nightmare")O.play($,G,Ge);else if($.tier==="hard"){if($.rival){let Fe=$.rival;Fe.inverted&&(I.scale.y=-1),v.value=$.cut?.21:.91,g.value=+(!!$.threat||!!$.cut),Ge(Fe)}}else if(he>20&&he<44&&$.stage==="run"){let Fe=E(he,20,36);y.value=+(he<36);let Ie=he>=38;Ge({...pe,x:pe.x-Fe*1.85,z:Math.max(146,pe.z-Fe*9),clip:Ie?ge.land:null,time:ge.landTime+Math.max(0,(he-39)/4.45),y:Ie?1.84*(1-E(he,38,40)):0,opacity:1-E(he,40,44)})}else if($.stage==="run"&&he>=49&&he<Ea){I.scale.y=-1;let Fe=$.cut&&he>$.cut.at-3&&he<$.cut.at+.8;g.value=+!!$.cut,Ge({x:-4.35,y:-5.65,z:pe.z-12+Math.sin(.49*de)*3,yaw:Fe?1.12:Math.PI,clip:Fe?"combo_attack_01_01":"walk_combat_loop_f_0",time:Fe?Math.max(0,(he-$.cut.at+1.88)/4.45):de,loop:!Fe,opacity:E(he,49,54)*(1-E(he,Ea-8,Ea))})}else if(be>3&&be<126)for(let Fe=0;Fe<4;Fe++){let Ie=de*1.14+Fe*2.82,Ct=Fe%2?1:-1;Ge({x:pe.x+Ct*(2.6+Fe*.62+Math.sin(Ie)),y:.34+1.5*(1+Math.cos(Ie)),z:pe.z-2.7+Math.sin(Ie)*2.6,yaw:pe.yaw+Ie,weapon:a,clip:Fe%2?ge.jump:ge.plunge,time:Math.min(de+Fe*.19,ge.hold??1/0),loop:!ge.hold,opacity:E(be,3,19)*(1-E(be,100,126))*.72})}else Be>=0&&(y.value=1,Ge({...pe,clip:ge.land,time:ge.landTime+Math.min(.16,Be),loop:!1}));W.prepare(N,G,ue),R.update(G,ue),$.tier==="nightmare"&&O.finish($,G[0]),te(N,ue);let Tt=$.tier==="hard"?!!$.rival:$.tier==="nightmare"?$.beat==="arrival"||$.beat==="rise"&&$.t<.72||$.beat==="suspend"||$.beat==="return"||$.beat==="land":$.stage==="run"&&he>=49&&he<Ea;D?.update(R.echoSurface,Tt),_?.update(R.echoSurface,G,S.value,y.value,-1,N),Pe(G[0],pe)}let Te=Ki(112,"hero",0,0,0);Te.weapon=et.id,Te.previewTarget=!0,U={mesh:I,cast:null,strength:0};let Ee={clip:m.hero.clips.hit_combat_f,planted:!0,weight:0,time:0},fe={clip:m.hero.clips.combo_attack_air_03,planted:!0,weight:0,time:1.33};function we($,ue){let{clock:N,mind:pe}=$.foe,{warning:he,panes:be}=pe,de=pe.blades?.theft,Be=de&&!de.broken?de:pe.cast;if(ue>=2||pe.stage==="turn"||pe.split||pe.future||$.result)return;let ge=Be?.pane,Se=N-pe.since,Ge=(he||de)&&Be?.move.frames&&Be.move,Tt=!!Ge;if(!Tt){Se=1.05;for(let kt=0;kt<be.length;kt++){let Rt=be[kt];Rt.broken||!Rt.move||Rt.age>=Se||(Ge=Rt.move,Se=Rt.age,ge=kt)}}if(!Ge||ge===-1)return;let Fe=Math.round(Se/$.combat.tick),Ie=de&&Tt?Math.min(Fe,Ge.hits[0].frame-1):Fe,Ct=Ge.frames[Math.max(0,Math.min(Ge.frames.length-1,Ie))];Te.weapon=Ct.weapon??Ge.weapon??et.id,Te.secondary=Te.weapon===Ge.secondary?Ge.weapon:Ge.secondary,fi(Te,Ct.clip,Ct.time,Ct.loop,Ct.pitch);let Ve=he?.kind==="predict"||Tt&&!!de;return Te.flash=Ve?.52:.16,Te.opacity=E(Fe,0,5)*.92*(Tt?1:1-E(Se,.77,1.05)),Tt&&de&&(Te.opacity*=1-E(Fe,de.delay-8,de.delay+6)),U.strength=(Ve?1:.54)*Te.opacity,U.cast=Tt?Be:Ge,U.pane=ge,$.actors.push(Te),!0}function _e($,ue,N,pe,he=!1,be){y.value=0,b.value=Ke,I.scale.y=1,h.visible=!0,h.position.y=0;let{boss:de,foe:Be}=$,ge=Be.mind,Se=$.result?null:ge.decision;P.value=+(Se?.stage==="return"||Se?.stage==="challenge"||Se?.stage==="opening"),M.value=ge.perfect?1:0;let Ge=ge.aerial||Se?0:J.smoothstep(N,1.1,1.29)-J.smoothstep(N,1.49,1.86);z.value=0,g.value=J.smoothstep(N,.24,.94),v.value=ge.awake*(.52+.48*J.smoothstep(N,1.29,1.86));let Tt=0;if(ge.split&&ge.split.stage!=="vanish")for(let Je=2;Je<$.actors.length;Je++)$.copies.includes($.actors[Je])&&Tt++;w.value=Tt;let Fe=ge.aerial?-de.y/2.42:ge.split||Se?-de.y/2.26:Ge;x.value=Math.sin(J.clamp(Fe,0,1)*Math.PI);let Ie=ge.stage==="mirror";I.scale.z=Ie?-1:1;let{z:Ct,displayYaw:Ve,footwork:kt,y:Rt,weapon:ot,secondary:Br,gripPose:Er}=de,Kt=ge.execution;de.bare=!!Kt&&Kt.stage!=="windup"&&(Kt.stage!=="recover"||Kt.reversed&&Kt.progress<.85),$.hero.bare=!!Kt&&$.unit.held,$.hero.bare&&($.hero.displayYaw=$.hero.yaw,$.hero.footwork=$.hero.aimPoint=null),ge.aerial&&ge.aerial.frame<ge.aerial.land+23&&($.hero.displayYaw=$.hero.yaw,$.hero.footwork=null),(ge.perfect||ge.aerial||ge.split||ge.transit||Kt||ge.blades)&&(de.displayYaw=de.yaw),(ge.perfect||ge.aerial||Kt&&Kt.stage!=="windup")&&(de.footwork=null),ge.transit&&ge.transit.stage!=="run"&&(de.footwork=null),Ie&&(de.z=-Ct,de.displayYaw=$.hero.displayYaw??$.hero.yaw,de.footwork=$.hero.footwork),de.y-=2.26*Ge;let Dt=be?.tier==="hard"||be?.tier==="nightmare"?be:null;if(de.impactPose=null,Dt)v.value=1,w.value=M.value=x.value=0;else if($.result==="胜利"){let Je=be?be.time:Be.clock-ge.since;if(fe.weight=be?E(Je,.27,1.08)*(1-E(Je,1.92,3.18)):J.smoothstep(Je,0,.32)*(1-J.smoothstep(Je,1.05,1.5)),be&&!be.done){let{base:ka}=be;de.displayYaw+=.15*E(ka,4.37,5.63)*(1-E(ka,6.63,7.95))}fe.weight>0&&(de.impactPose=fe)}else if(ge.perfect){let{frame:Je,beats:ka}=ge.perfect,Wr=ka.at(-1),oa=Wr.trap?Wr.show:ge.perfect.end-18;fe.weight=.82*E(Je,0,27)*(1-E(Je,oa-15,oa+10)),fe.weight>0&&(de.impactPose=fe)}else if(Be.recoil&&ge.stage==="hunt"&&!ge.landing&&!Be.held&&!$.charging){let{age:Je,duration:ka,strength:Wr}=Be.recoil,oa=Je/ka;Ee.time=.045+Je,Ee.weight=Math.min(.84,Wr+.18)*J.smoothstep(oa,0,.2)*(1-J.smoothstep(oa,.32,1)),de.impactPose=Ee}let ra=!Dt&&!$.result&&N<2&&ge.arena?.decoy;if(k.value=-1,ra&&ra.opacity>0){k.value=$.actors.length-1;let Je=q(ra,!1,ue);Je.y=0,Je.previewTarget=!0,Je.smoothEcho=ra===H&&ra.frame>1,H=ra,$.actors.push(Je)}else H=null;let Ka=we($,N),{impactPose:Va,previewTarget:gr}=de;if(P.value&&(de.previewTarget=!1),B?.prepare($),Dt&&(G.length=0,G.push($.hero,de)),W.prepare(Dt,G,ue),R.update(Dt?G:$.actors,ue),Ie&&I.count>1){for(let Je=1;Je<I.count;Je++)I.getMatrixAt(Je,V),V.elements[2]*=-1,V.elements[6]*=-1,V.elements[10]*=-1,V.elements[14]*=-1,I.setMatrixAt(Je,V);I.instanceMatrix.needsUpdate=!0}te(Dt,ue),B?.finishCast($,he);let yr=0;for(;yr<2&&$.copies.includes($.actors[2+yr]);)yr++;if(D?.update(R.echoSurface,!0,yr),Object.assign(de,{z:Ct,displayYaw:Ve,footwork:kt,y:Rt,weapon:ot,secondary:Br,gripPose:Er,impactPose:Va,previewTarget:gr}),j.update($,ue,N,pe,ge.stage==="hunt"||ge.stage==="cast",$.hero,de),U.body=_?.update(R.echoSurface,Dt?G:$.actors,S.value,y.value,k.value,Dt,Ka),Ka&&$.actors.pop(),k.value>=0&&$.actors.pop(),!Ka)return;I.count--;let Ja=m.echoGear[I.count];return Ja&&(U.equipment=Ja.group,U.equipment.visible=!1),U}function je(){h.removeFromParent(),j.dispose(),B?.dispose(),W.dispose(),C?.dispose(),_?.dispose(),D?.dispose(),R.dispose()}return{update:ve,journey:Re,fight:_e,dispose:je,ring:W.ring,ringNormal:W.ringNormal}}function N2(t){let e=t.geometry,r=Zf(e);if(r<0)throw new Error("Missing echo props");e.setDrawRange(r,1/0)}function H2(t,e){let r=jf(t.root),a=new Nt;a.name="Mirror fighter · "+t.weapon,a.matrixAutoUpdate=!1,a.add(r);let i=new Set,l=new Map,s={value:1},n={value:0},o={value:0},c={value:0};function u(p){if(l.has(p))return l.get(p);let f=p.clone();l.set(p,f);let h=p.customProgramCacheKey();return f.customProgramCacheKey=()=>h+".mirrorFighter",f.onBeforeCompile=(m,v)=>{p.onBeforeCompile(m,v),Object.assign(m.uniforms,{mirrorFade:s,floorOnly:n,mirrorLure:o,mirrorLight:c}),m.vertexShader=`uniform float floorOnly,mirrorLure;
`+m.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        if ((floorOnly>.5 && cameraPosition.y>0.) || (mirrorLure>.5 && cameraPosition.y<0.))
          gl_Position=vec4(2.,2.,2.,1.);
      `),m.fragmentShader=`uniform float mirrorFade,mirrorLight;
`+m.fragmentShader.replace("#include <alphatest_fragment>",Xf("mirrorFade")).replace("#include <opaque_fragment>",`
          float rim=pow(max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition)))),2.);
          outgoingLight+=mix(vec3(.12,.52,.85),vec3(1.,.4,.08),mirrorLight)*(.09+.82*rim);
          #include <opaque_fragment>
        `)},f}r.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.skeleton&&i.add(p.skeleton),p.material=Array.isArray(p.material)?p.material.map(u):u(p.material))});let d=Bf(r,e);return{group:a,rig:d,opacity:s,floorOnly:n,lure:o,light:c,dispose(){a.removeFromParent();for(let p of l.values())p.dispose();for(let p of i)p.dispose()}}}async function U2(t,e,r,a,i,l){let s=of(a,r,l),n=[r,...s],o=await Promise.allSettled(n.map(f=>Ef(f,e,t))),c=o.find(f=>f.status==="rejected");if(c){for(let f of o)f.value?.dispose();throw c.reason}let u=o.map(({value:f})=>({template:f,slots:[],used:0})),d;function p(f,h,m,v,x,g,w){let{batch:y,poses:b}=f;y!==d&&(N2(y),d=y);let{data:k,width:M}=b.image,P=y.geometry.attributes.pulse;for(let S of u)S.used=0;let z=null;for(let S=m;S<y.count;S++){if(v===S+2||P.getY(S)<=0)continue;let L=h[S+1],C=g?L?.witnessIndex:null,A=C!=null&&u.length>1?u.find(D=>D.template.weapon===L.weapon&&!g.opening)??u[1+C%2]:u[0],T=A.slots[A.used++]??=H2(A.template,i.hero),{group:_}=T;_.parent!==y&&y.add(_),y.getMatrixAt(S,_.matrix),_.matrixWorldNeedsUpdate=!0,T.opacity.value=P.getY(S),T.floorOnly.value=+(v===1),T.lure.value=+(S===x),T.light.value=Math.min(1,P.getX(S)*3),T.rig.update(L?.wardrobePose??L??{y:0},k.subarray(S*M*4,(S+1)*M*4)),_.visible=!0,w&&S===y.count-1&&(z=_,_.visible=!1)}for(let S of u)for(let L=S.used;L<S.slots.length;L++)S.slots[L].group.visible=!1;return z}return{guests:s,update:p,dispose(){for(let f of u){for(let h of f.slots)h.dispose();f.template.dispose()}}}}var Z2=Fh,z0=new St,M0=new vh;function X2(t,e,r,a){let i=t[e],l=t[e+1],s=t[e+2],n=t[e+3],o=t[e+4],c=t[e+5],u=t[e+6],d=t[e+7],p=t[e+8],f=t[e+9],h=t[e+10],m=t[e+11];if(!(Math.abs(i*i+l*l+s*s-1)+Math.abs(o*o+c*c+u*u-1)+Math.abs(i*o+l*c+s*u)+Math.abs(l*u-s*c-p)+Math.abs(s*o-i*u-f)+Math.abs(i*c-l*o-h)<.001)||!Number.isFinite(n+d+m))return!1;z0.set(i,l,s,0,o,c,u,0,p,f,h,0,0,0,0,1);let{x:v,y:x,z:g,w}=M0.setFromRotationMatrix(z0).normalize();return M0.toArray(r,a),r[a+4]=.5*(n*w+d*g-m*x),r[a+5]=.5*(d*w+m*v-n*g),r[a+6]=.5*(m*w+n*x-d*v),r[a+7]=-.5*(n*v+d*x+m*g),!0}function K2(t,e){let{geometry:r,material:a}=t,{paletteIndex:i,paletteWeight:l}=r.attributes;if(!e?.isDataTexture||!i||!l||a.isNodeMaterial)return;let s=e.image.width/3,n=Math.min(t.instanceMatrix.count,e.image.height),o=new Set;for(let g=0;g<i.count;g++)for(let w=0;w<4;w++)l.getComponent(g,w)>0&&o.add(i.getComponent(g,w));let c=Array.from(o),u=new Float32Array(s*8*n),d=new ld(u,s*2,n,xh,sd),p={value:0},f=a.onBeforeCompile,h=a.customProgramCacheKey();a.customProgramCacheKey=()=>h+".volume",a.onBeforeCompile=function(g,w){f.call(this,g,w);let y="mat3x4 jointRows=mannequinRows();";!g.vertexShader.includes(y)||!g.vertexShader.includes("void main()")||(g.uniforms.volumeMap={value:d},g.uniforms.volumeRows=p,g.vertexShader=g.vertexShader.replace("void main()",Z2+`
void main()`).replace(y,"mat3x4 jointRows=armorRows();"))};let m=-1,v=0,x=t.onBeforeRender;t.onBeforeRender=function(...g){if(x.apply(this,g),!(m===e.version&&v===t.count)){m=e.version,v=t.count,p.value=0;for(let w=0;w<Math.min(v,n);w++){let y=!0;for(let b of c){let k=w*s+b;if(!X2(e.image.data,k*12,u,k*8)){y=!1;break}}y&&(p.value|=1<<w)}d.needsUpdate=!0}},a.addEventListener("dispose",()=>d.dispose())}function P0(t,e,r,a,i=!1){let[l,s,n]=new Uint32Array(t,e,3),o=new me().fromArray(new Float32Array(t,e+12,3)),c=l*6,u=s*6;if(e+=24,i){let z=new Int16Array(t,e,u);for(let S=0;S<u;S++)r[c+S]+=z[S]/16384;e+=z.byteLength}let d=r.slice(c,c+u),p=new Int16Array(t,e,u*3),f=new St,h=new me,m=new me,v=new me,x=new me,g=new me;o.x-=.17;let w=0,y=0,b=0,k=0,M=0,P=0;return{end:e+p.byteLength,first:c,size:u,move(z,S,L){let C=n*12;if(f.set(S[C],S[C+1],S[C+2],S[C+3],S[C+4],S[C+5],S[C+6],S[C+7],S[C+8],S[C+9],S[C+10],S[C+11],0,0,0,1).premultiply(z),h.copy(o).applyMatrix4(f),v.subVectors(h,m),m.copy(h),!(L>0&&L<=.15)||v.lengthSq()>2.25)w=y=b=k=0;else{x.setFromMatrixColumn(f,0).setY(0).normalize(),g.set(-x.z,0,x.x),v.multiplyScalar(1/L);let j=Math.max(-1,Math.min(1,-v.dot(g)*.24)),B=Math.min(1,Math.max(0,v.dot(x)*.13)+Math.max(0,-v.y*.12)+.16*Math.abs(j)),O=Math.ceil(L*120),W=L/O;for(let U=0;U<O;U++)b+=((j-w)*a-1.12*b)*a*W,k+=((B-y)*a-1.12*k)*a*W,w+=b*W,y+=k*W}let A=Math.max(1,Math.abs(w)+Math.max(0,y)),T=Math.round(1e3*w/A)/1e3,_=Math.round(1e3*Math.max(0,y)/A)/1e3;if(T===M&&_===P)return!1;M=T,P=_;let D=Math.abs(T)/16384,R=_/16384,I=T<0?u:0;for(let j=0;j<u;j++)r[c+j]=d[j]+D*p[I+j]+R*p[2*u+j];return!0}}}function V2(t,e){let[r,a]=new Uint32Array(e,0,2),i=t.attributes.position.data;if(r!==844579917||a!==i.count)throw new Error("Morrow dynamics do not match the armor mesh");let l=new Float32Array(a*6);for(let u=0;u<a;u++)for(let d=0;d<6;d++)l[6*u+d]=i.array[i.stride*u+d];let s=new nd(l,6);t.setAttribute("position",new so(s,3,0)),t.setAttribute("normal",new so(s,3,3));let n=P0(e,8,l,14,!0),o=P0(e,n.end,l,19);if(o.first+o.size!==n.first||n.first+n.size!==l.length||o.end!==e.byteLength)throw new Error("Invalid dynamic armor ranges");let c;return(u,d)=>{if(!d){c=void 0;return}let p=u.clock.value;if(c===p)return;let f=c===void 0?0:p-c;c=p;let h=u.skinMap.image.data,m=n.move(d,h,f),v=o.move(d,h,f);!m&&!v||(s.clearUpdateRanges(),s.addUpdateRange(o.first,o.size+n.size),s.needsUpdate=!0)}}var hs=3;async function J2(t,e,r){let a=new gh,[i,l,s,n]=await Promise.all([oo("morrow/armor.mesh"),oo("morrow/dynamics.bin"),Uc(a,Zc+"morrow/albedo.jpg"),Uc(a,Zc+"morrow/metallic-roughness.jpg")]),[o,c]=new Uint32Array(i,0,2),u=new nd(new Float32Array(i,8,o*16),16),d=new Ot;for(let[g,w,y]of[["position",3,0],["normal",3,3],["uv",2,6],["paletteIndex",4,8],["paletteWeight",4,12]])d.setAttribute(g,new so(u,w,y));d.setIndex(new $i(new Uint32Array(i,8+u.array.byteLength,c),1));let p=V2(d,l),f=new lt(new Float32Array(4*hs),4);d.setAttribute("extraWeight",f),d.setAttribute("extraIndex",f),d.setAttribute("section",new lt(new Float32Array(hs),1)),s.colorSpace=yh,s.anisotropy=n.anisotropy=4;let h={key:"morrow.armor",uniforms:e,header:`uniform float counterLight, crossingGlass, splitActive; varying float armorHeight, armorRow;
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
      totalEmissiveRadiance+=vec3(1.,.8,.52)*3.5*crossingGlass*exp(-abs(armorHeight)*34.);`},m;function v({batch:g,poses:w,skinMap:y,clock:b}){p(),m?.material.dispose(),m?.dispose(),m?.removeFromParent(),d.setAttribute("pulse",g.geometry.attributes.pulse);let k=r?r({poses:w,skinMap:y,clock:b,albedo:s,orm:n,uniforms:e}):Kf("hero",{albedo:s},w,b,h,!1,null,y);k.metalnessMap=k.roughnessMap=n,k.metalness=k.roughness=1,k.side=qe,m=new dn(d,k,hs),r||K2(m,y),m.frustumCulled=!1,m.name="Morrow armor",g.add(m)}let x=new St;return{update(g,w,y=0){if(m?.parent!==g.batch&&v(g),m.count=w?Math.min(hs,g.batch.count,1+y):0,m.visible=m.count>0,t.value=m.count,!m.visible)p();else{for(let b=0;b<m.count;b++)g.batch.getMatrixAt(b,x),b===0&&p(g,x),m.setMatrixAt(b,x);m.instanceMatrix.needsUpdate=!0}},dispose(){m?.removeFromParent(),m?.material.dispose(),m?.dispose(),d.dispose(),s.dispose(),n.dispose()}}}var Q2=`
  attribute vec4 pad;
  varying vec2 p;
  varying float state;
  void main() {
    p = position.xz;
    state = pad.w;
    vec2 at = pad.xy+p*pad.z;
    gl_Position = projectionMatrix*viewMatrix*vec4(at.x,${Ke+.014},at.y,1.);
  }`,e3=`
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
    ${xe}
  }`;function t3(t){let e=new _t,r=new lt(new Float32Array(8),4);e.setAttribute("position",new ye([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),e.setIndex([0,1,2,2,3,0]),e.setAttribute("pad",r.setUsage(gt)),e.instanceCount=2;let a={value:1},i={value:0},l=new Le({vertexShader:Q2,fragmentShader:e3,uniforms:{fade:a,fracture:i},transparent:!0,depthWrite:!1}),s=new Ae(e,l);s.name="Morrow landing glass",s.frustumCulled=s.visible=!1,s.renderOrder=12,t.add(s);function n(){s.visible=!1}function o(u,d){let p=u.foe.mind.aerial;if(!p||p.frame>=p.land+24)return n();s.visible=!0,a.value=1-J.smoothstep(p.frame,p.land,p.land+24),i.value=p.burned<0?0:d?1:J.clamp((p.frame-p.burnAt)/14,0,1);for(let f=0;f<2;f++){let{x:h,z:m,radius:v}=p.pads[f],x=p.frame>=p.land?p.landed===f&&!p.missed:Math.hypot(u.hero.x-h,u.hero.z-m)<=v;r.setXYZW(f,h,m,v,f===p.burned?-1:+x)}r.needsUpdate=!0}function c(){s.removeFromParent(),e.dispose(),l.dispose()}return{update:o,reset:n,dispose:c}}var a3=`
  varying vec2 p;
  void main() {
    p = position.xy;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Ir=`
  varying vec2 p;
  uniform float fade, armed, progress;
  float edge(float d, float w) {
    float aa = clamp(.66*fwidth(d),.001,.06);
    return 1.-smoothstep(max(.0,w-aa),w+aa,abs(d));
  }
  vec3 steel = vec3(.35,1.36,2.4);
  vec3 fire = vec3(2.7,.14,.044);
  vec3 gold = vec3(2.6,1.47,.36);
`,r3=Ir+`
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
    ${xe}
  }`,i3=Ir+`
  void main() {
    float r = length(p);
    float diamond = abs(p.x)+abs(p.y);
    float core = 1.-smoothstep(.31,.42,diamond);
    float ink = 1.-smoothstep(.45,.60,diamond);
    float wire = edge(diamond-.47,.054)+.72*edge(r-.73,.026);
    vec3 hue = mix(steel+vec3(.88),gold,armed);
    gl_FragColor = vec4(hue*(wire+armed*core),fade*min(1.,wire+ink));
    ${xe}
  }`,S0=Ir+`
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
    ${xe}
  }`,l3=Ir+`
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
    ${xe}
  }`,s3=Ir+`
  void main() {
    float r = length(p);
    float diamond = abs(p.x) + abs(p.y);
    float rim = edge(r - .88, .036) + .75 * edge(diamond - .58, .042);
    float glow = exp(-r * 3.6) * .28;
    vec3 tint = mix(steel, fire, armed);
    float a = fade * min(.52, rim * .65 + glow) * step(r, 1.);
    if (a <= .003) discard;
    gl_FragColor = vec4(tint * (rim + glow), a);
    ${xe}
  }`;function n3(t){let e=new _t;e.setAttribute("position",new ye([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]),e.instanceCount=2;let r=new Float32Array(8),a=new Float32Array(2),i={value:0},l={value:0},s=new Le({transparent:!0,depthWrite:!1,uniforms:{sites:{value:r},foot:{value:a},flow:i,guide:l},vertexShader:`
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
      }`,fragmentShader:Ir+`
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
        ${xe}
      }`}),n=new Ae(e,s);n.name="Morrow landing signals",n.renderOrder=15,n.frustumCulled=!1,n.visible=!1,t.add(n);function o(u,d,p,f){if(n.visible=u.frame>=u.strike&&u.frame<u.land&&(!u.nightmare||u.burned>=0),!!n.visible){a[0]=d.x,a[1]=d.z,l.value=+(u.burned>=0&&p<0),i.value=f||!l.value?0:(u.frame-u.burnAt)/52;for(let h=0;h<2;h++){let m=u.pads[h],v=h*4;r[v]=m.x,r[v+1]=m.z,r[v+2]=m.radius,r[v+3]=h===u.burned?-1:+(h===p)}}}function c(){n.visible=!1}return{update:o,hide:c}}function o3(t){let e=new _t;e.setAttribute("position",new ye([0,1,0,.14,0,0,0,0,.13,-.14,0,0,0,0,-.13,0,-.66,0],3)),e.setIndex([0,2,1,0,3,2,0,4,3,0,1,4,5,1,2,5,2,3,5,3,4,5,4,1]),e.instanceCount=78;let r={value:0},a={value:0},i={value:new me(1,0,0)},l=new Le({uniforms:{age:r,armed:a,strikeDir:i},transparent:!0,depthWrite:!1,vertexShader:`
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
        ${xe}
      }`}),s=new Ae(e,l);return s.frustumCulled=!1,s.visible=!1,t.add(s),(n,o,c,u,d,p)=>{if(s.visible=!d&&c>=0&&c<60,s.position.set(n.x,o,n.z),r.value=c/60,a.value=+u,p&&Number.isFinite(p.x)&&Number.isFinite(p.z)){let f=Math.hypot(p.x,p.z);f>.001&&i.value.set(p.x/f,0,p.z/f)}}}function c3(t){let e=new _t;e.instanceCount=112,e.setAttribute("position",new ye([0,1,0,-.35,-.72,0,.28,-.32,0,.02,-.11,.15],3)),e.setIndex([0,1,3,1,2,3,2,0,3]);let r={value:0},a={value:0},i={value:0},l={value:0},s=new Le({uniforms:{time:r,hit:a,mode:i,rupture:l},transparent:!0,depthWrite:!1,side:qe,vertexShader:`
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
        ${xe}
      }`});s.forceSinglePass=!0;let n=new Ae(e,s);return n.frustumCulled=!1,t.add(n),o=>{n.visible=!!o&&o.frame>=o.launch,n.visible&&(n.position.set(o.origin.x,Ke,o.origin.z),r.value=(o.frame-o.launch)/60,i.value=o.gravity?0:o.nightmare?2:1,n.rotation.y=o.gravity?0:o.yaw,l.value=o.nightmare?J.smoothstep(o.frame,o.burnAt,o.burnAt+35)*(1-J.smoothstep(o.frame,o.land-48,o.land)):J.smoothstep(o.frame,o.strike-5,o.strike+16),a.value=(o.frame-(o.gravity?o.land:o.dive))/60)}}var u3=Ir+`
  void main() {
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spoke=abs(sin(13.*theta+sin(theta*5.)+sin(43.*r)*.19));
    float front=1.-pow(1.-progress,3.);
    float shock=exp(-48.*abs(front-r));
    float veins=(1.-smoothstep(.0,.08,spoke*r))*(1.-smoothstep(front,front+.04,r));
    float flash=exp(-r*8.-progress*9.);
    float power=shock+.6*veins+flash*2.;
    gl_FragColor=vec4(mix(gold,steel,armed)*power+2.*flash,fade*min(1.,power)*(1.-smoothstep(.74,1.,r)));
    ${xe}
  }`,d3=Ir+`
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
    ${xe}
  }`,p3=Ir+`
  void main(){
    float r=length(p), theta=atan(p.y,p.x+.00001);
    float spiral=theta*5.+log(r+.08)*12.-progress*18.;
    float stream=pow(.5+.5*sin(spiral+sin(theta*8.+r*27.)),5.);
    float ring=exp(-48.*abs(r-.39));
    float fireline=(.12+.88*stream)*exp(-5.*abs(r-.39));
    vec3 c=mix(vec3(.34,.06,.83),fire,stream)*fireline+vec3(3.,.56,.18)*ring;
    c*=smoothstep(.31,.39,r);
    gl_FragColor=vec4(c,fade*(1.-smoothstep(.45,1.,r))*min(1.,.68+ring+stream));
    ${xe}
  }`;function f3(t){let e=t3(t),r=new Nt;r.name="Morrow aerial duel",t.add(r);let a=o3(r),i=c3(r),l=n3(r);function s(z,S=r,L=null){let C=new Le({vertexShader:a3,fragmentShader:z,transparent:!0,depthWrite:!1,side:qe,uniforms:{fade:{value:1},armed:{value:0},progress:{value:0},...L??{}}});C.forceSinglePass=!0;let A=new Ae(new Mi(2,2),C);return A.renderOrder=17,S.add(A),A}let n=s(d3),o=s(p3);n.name="Morrow gravity cut",o.name="Morrow condemned glass",o.rotation.x=-Math.PI/2,o.renderOrder=13;let c=s(u3);c.rotation.x=-Math.PI/2,c.scale.setScalar(9);let u=s(r3),d=s(i3),p=s(S0),f=s(S0);u.name="Morrow aerial mark",d.name="Morrow aerial projection",u.material.uniforms.locked={value:0},u.rotation.x=d.rotation.x=-Math.PI/2;let h=new Ae(new tc(.012,.028,1,6),new rd({color:11198463,transparent:!0,opacity:.64,depthWrite:!1}));h.renderOrder=16,r.add(h);let m=new Nt;m.name="Morrow air pursuit",m.visible=!1,r.add(m);let v=s(l3,m,{mode:{value:0},reduced:{value:0}});v.name="Morrow air pursuit arc",v.renderOrder=17;let x=s(s3,m);x.name="Morrow air pursuit shadow",x.rotation.x=-Math.PI/2,x.renderOrder=1;function g(z,S,L,C=0){z.visible=S>0;let A=z.material.uniforms;A.fade.value=S,A.armed.value=+L,A.progress.value=C}function w(){u.visible=d.visible=p.visible=f.visible=h.visible=!1,a({x:0,z:0},0,-1,!1,!0),l.hide(),e.reset()}function y(){m.visible=!1,v.visible=!1,x.visible=!1}function b(){r.visible=!1,w(),y()}function k(z,S,L){let C=z.boss;if(!C||!Number.isFinite(C.x)||!Number.isFinite(C.z))return b();w(),r.visible=!0,m.visible=!0;let A=S.stage,T=A==="launch"?0:A==="airSlam"?2:1,_=T===2,D=z.foe?.mind?.warning,R=Number.isFinite(D?.yaw)?D.yaw:Number.isFinite(S.launchYaw)?S.launchYaw:Number.isFinite(C.yaw)?C.yaw:0,I=Math.max(0,Number.isFinite(C.y)?C.y:0),j=J.clamp(I/.45+(A==="airDash"||_?.55:0),0,1),B=v.material.uniforms;B.mode.value=T,B.reduced.value=L?1:0;let O=A==="evasiveLand"?j*.5:j*(L?.55:.92);g(v,O,_,(S.frame??0)/30),v.position.set(C.x+Math.sin(R)*.45,Math.max(.55,I+.78),C.z+Math.cos(R)*.45);let W=T===0?-.22:_?-.38:-.26;v.rotation.set(W,R,_?-.38:.18,"YXZ"),v.scale.set(_?2.15:2.55,_?.72:.56,1),g(x,J.smoothstep(I,.08,.55)*(L?.55:.85),_,0),x.position.set(C.x,Ke+.004,C.z),x.scale.setScalar(.72+.22*Math.min(2.5,I)*.4)}function M(z,S){let L=z?.foe?.mind,C=L?.aerial;if(c.visible=n.visible=o.visible=!1,i(S?null:C),!C||C.frame>Math.max(C.land+(C.gravity?57:24),C.dive+43)){let G=z?.result?null:L?.airPursuit?.active;return G?k(z,G,S):b()}y(),C.gravity||C.frame>=C.land+24?e.reset():e.update(z,S);let{frame:A,lock:T,draw:_,mark:D,strike:R,reversed:I,land:j}=C,B=z.hero,{smoothstep:O,clamp:W}=J;r.visible=!0;let U=O(A,_-10,_)*(1-O(A,R,R+13)),X=C.gravity?!!C.escapedAt:A>=R?I:!!C.contact&&le(B,D)<=D.radius;u.material.uniforms.locked.value=+(A>=T),g(u,U,X,S?+(A>=T):W((A-T)/(R-T),0,1)),u.scale.setScalar(D.radius),u.position.set(D.x,B.y+.025,D.z);let K=C.pads.findIndex((G,V)=>C.burned!==V&&le(B,G)<=G.radius);if(C.gravity||A>=j?l.hide():l.update(C,B,K,S),g(d,C.gravity?0:O(B.y,0,.38),K>=0),d.scale.setScalar(.71),d.position.set(B.x,.038,B.z),h.visible=!C.gravity&&B.y>.16,!C.gravity&&!C.nightmare){let G=W((A-R)/36,0,1);g(n,A>=R?(1-G)*(S?.32:1):0,I,G),n.position.set(D.x,C.impactY??B.y+1,D.z),n.rotation.y=C.yaw,n.scale.set(4.5+(S?0:5*O(G,0,.4)),3,1)}else if(C.burned>=0){let G=C.pads[C.burned],V=W((A-C.burnAt)/(j-C.burnAt),0,1);o.position.set(G.x,Ke+.019,G.z),o.scale.setScalar(S?3.6:2.1+2.12*O(V,0,.26)),g(o,O(V,0,.09)*(1-O(A,j,j+18)),!1,S?0:V)}if(!C.gravity&&A>=C.dive){let G=W((A-C.dive)/43,0,1);c.position.set(z.boss.x,Ke+.022,z.boss.z),g(c,(1-G)*(S?.24:1),I,S?.55:G)}if(C.gravity&&A>=j){let G=W((A-j)/45,0,1);c.position.set(C.origin.x,Ke+.022,C.origin.z),g(c,(1-G)*(S?.24:1),!!C.escapedAt,S?.55:G)}h.position.set(B.x,.5*B.y,B.z),h.scale.y=B.y;let F=A-R,Z=O(F,-9,0)*(1-O(F,2,24)),Y=S?1:.28+.72*O(F,-9,5),q=C.impactY??B.y+1;for(let G of[p,f]){let V=G===f;g(G,V&&!I?0:Z*(S?.45:1),V),G.position.set(D.x,q,D.z),G.rotation.set(.28,-Math.atan2(C.right.z,C.right.x),V?.58:-.45,"YXZ"),G.scale.set(3.32*Y,.92*Y,1)}A<R?a(C.origin,.1,A-C.launch,!0,S,C.right):A<j?a(D,q,F,I,S,C.right):a(C.gravity?C.origin:B,.18,A-j,!C.missed,S,C.right)}function P(){e.dispose(),r.removeFromParent(),r.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()})}return b(),{update:M,reset:b,dispose:P}}var l1=`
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
    }`,h3={vertexShader:`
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
    ${l1}
    void main() {
      float fade = 1.-smoothstep(40.,82.,length(vPoint.xz));
      gl_FragColor = vec4(mist(vPoint), fade);
      ${xe}
    }`};function m3(t,e){let r=new dn(new wh(1),new Le({uniforms:{...t,uSky:{value:e}},vertexShader:`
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
        ${xe}
      }`}),166),a=new kh;for(let i=0;i<r.count;i++){let l=i*2.39996323,s=15.9+6.2*Math.cos(i*6.73)**2,n=.058+.23*Math.sin(i*15.21)**6;a.position.set(Math.sin(l)*s,-4+1.3*Math.cos(l*3),Math.cos(l)*s),a.rotation.set(.53*Math.sin(l),l,.66*Math.cos(i)),a.scale.set(n,n*(2.4+1.15*Math.sin(l)),n*.37),a.updateMatrix(),r.setMatrixAt(i,a.matrix)}return r.name="Rising glass",r.frustumCulled=!1,r}function v3(t){let e=[];for(let i=0;i<670;i++){let l=2.39996323*i,s=10.7+12.6*Math.sin(i*4.34)**2;e.push(Math.sin(l)*s,i*.754877666%1,Math.cos(l)*s)}let r=new Ot;r.setAttribute("position",new ye(e,3));let a=new bh(r,new Le({uniforms:t,transparent:!0,depthWrite:!1,blending:ga,vertexShader:`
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
        ${xe}
      }`}));return a.name="Embers",a}function x3(t,e,r){let a=new Ae(new Mi(192,192,96,96).rotateX(-Math.PI/2),new Le({...h3,uniforms:e,transparent:!0,depthWrite:!1}));a.name="Cloud sea",a.renderOrder=-3;let i=m3(e,r);return t.add(a,v3(e),i),l=>{i.visible=l>1.09}}var g3=`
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
`,y3=Ih,w3=`
  uniform float uPhase;
  uniform float uBreak;
  uniform vec3 uPlayer;
  varying vec3 vPoint;
  varying vec4 vSurface;
  varying vec2 vBoard;
  ${Oa}
  ${y3}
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
    ${xe}
  }
`;function s1(t){return new Le({uniforms:t,vertexShader:g3,fragmentShader:w3,side:qe})}function k3(t){return new Le({uniforms:t,vertexShader:`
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
        ${xe}
      }
    `,side:qe,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:ga})}var Fa=[-1,1],tl=2*Math.PI,Gr=3.6,qt=20,Zt=[2304825,0],tt=[5661815,0],Gt=[10136246,0],Ne=[11696957,1],ut=[16369520,1],b3=[13096660,1],yo=[16764265,2],z3=[1209189,3],_0=[3491413,4],Zs=[7467732,5];function _a(t,e){return Array.from({length:t+1},(r,a)=>e(a/t))}function M3(){let t=[],e=[],r=[],a=[];function i([c,u],d,p,f,h){let m=t.length/3;for(let[v,x,g,w=0,y=0]of h?[d,p,f,h]:[d,p,f])t.push(v,x,g),e.push(c>>16,c>>8&255,c&255,u),r.push(w,y);a.push(m,m+1,m+2),h&&a.push(m,m+2,m+3)}function l(c,u,d){for(let p=0;p<c.length;p++){let f=(p+1)%c.length;c[p]===c[f]?i(d,c[p],u[p],u[f]):u[p]===u[f]?i(d,c[p],u[p],c[f]):i(d,c[p],u[p],u[f],c[f])}}function s(c,u,d,p=8){let f;for(let[h,m,v]of d){let x=m===0?Array(p).fill([c,h,u]):Array.from({length:p},(g,w)=>{let y=tl*(w+.5)/p;return[c+m*Math.sin(y),h,u+m*Math.cos(y)]});f&&l(f,x,v),f=x}}function n(c,u,d,p,f=!1){let h;for(let m=0;m<c.length;m++){let v=c[Math.max(m-1,0)],x=c[Math.min(m+1,c.length-1)],g=f?2:0,w=Math.atan2(x[1]-v[1],x[g]-v[g]),y=u*Math.sin(w),b=-u*Math.cos(w),[k,M,P]=c[m],z=(L,C)=>f?[k+d*C,M+L*b,P+L*y]:[k+L*y,M+L*b,P+d*C],S=[z(-1,1),z(1,1),z(1,-1),z(-1,-1)];h?l(h,S,p):i(p,...S),h=S}i(p,...h)}function o(){let c=new Ot;return c.setAttribute("position",new ye(t,3)),c.setAttribute("surface",new ac(e,4)),c.setAttribute("uv",new ye(r,2)),c.setIndex(a),c.computeBoundingSphere(),c}return{face:i,rib:n,shaft:s,build:o}}function P3({face:t,rib:e}){let r=a=>Math.sqrt(160.0225-a*a);for(let a=0;a<16;a++){let i=(a-8)*.32,l=i+.32,s=r(i),n=r(l);t(Ne,[i,-.005,s-.012],[i,0,s+.01],[l,0,n+.01],[l,-.005,n-.012]),t(_0,[i,0,s+.01],[i,0,12.84],[l,0,12.84],[l,0,n+.01])}t(_0,[-2.56,0,12.84],[2.56,0,12.84],[2.56,0,38],[-2.56,0,38]),t(Zt,[-2.56,-.9,38],[-2.56,0,38],[2.56,0,38],[2.56,-.9,38]),t(Zt,[-2.56,-.9,12.34],[2.56,-.9,12.34],[2.56,-.9,38],[-2.56,-.9,38]);for(let a of Fa){let i=(l,s,n,o,c)=>e([[a*l,s,12.36],[a*l,s,38]],n,o,c,!0);i(2.43,-.45,.45,.13,tt),i(2.54,-.16,.105,.11,Gt),i(2.52,-.34,.034,.09,Ne),i(2.49,-.77,.085,.14,Zt),i(2.54,-.88,.03,.1,ut),i(2.42,.075,.075,.225,tt),i(2.42,.16,.026,.218,Gt),i(2.42,.195,.013,.193,Ne);for(let l=-2;l<5;l++){let s=qt+(l+.5)*Gr;for(let n of Fa){let o=c=>[2.36*a,-3.36+2.48*Math.sin(c*1.42),s+n*1.63*Math.cos(c*Math.PI/2)];e(_a(9,o),.24,.24,tt,!0),e(_a(9,c=>{let[u,d,p]=o(c);return[u+a*.25,d,p]}),.055,.026,Ne,!0)}for(let n of[-1.2,0,1.2]){let o=s+n;for(let c of Fa)e(_a(6,u=>[2.414*a,.24+.39*(1-u*u),o+c*u*.53]),.061,.076,Gt,!0);e([[2.41*a,.2,o],[2.41*a,.63,o]],.042,.084,Ne,!0)}e([[2.41*a,.71,s-Gr/2],[2.41*a,.71,s+Gr/2]],.068,.161,tt,!0),e([[2.41*a,.794,s-Gr/2],[2.41*a,.794,s+Gr/2]],.016,.158,ut,!0)}}}function n1({shaft:t},e,r,a,i){t(e,a,[[r-1.38*i,0],[r-.74*i,.123*i,ut],[r-.68*i,.143*i,Ne],[r-.53*i,.067*i,Zt],[r-.34*i,.172*i,Zs],[r-.075*i,.034*i,Zs],[r,0,ut]],5)}function S3(t,e,r,a){let{shaft:i,rib:l}=t,s=2.46*r,n=qt+a*Gr,o=a===0?.27:a%2?0:-.16;i(s,n,[[-9.25+.69*Math.sin(a*4),0],[-5.8,.23,Ne],[-5.24,.45,Zt],[-5.06,.46,ut],[-4.88,.34,Gt],[-3.18,.32,tt],[-2.84,.52,tt],[-2.72,.52,Ne],[-1.17,.41,Zt],[-.54,.54,tt],[-.24,.36,Gt],[.1,.31,tt],[.28,.31,Gt],[.33,.3,ut],[.45,.21,Zt],[1+o,.16,tt],[1.11+o,.24,Gt],[1.15+o,.26,Ne],[1.19+o,.24,ut],[1.23+o,.13,Zt],[1.48+o,.174,yo],[1.73+o,.103,yo],[1.75+o,.215,Ne],[1.79+o,.19,ut],[1.94+o,.072,Zt],[2.02+o,.073,ut],[2.26+o,0,Ne]],8);for(let c of Fa)for(let u of Fa)l([[s+c*.126,1.2+o,n+u*.124],[s+c*.126,1.76+o,n+u*.124]],.018,.018,Ne);if(e.push([s,1.46+o,n]),a<5){l(_a(15,c=>[r*2.68,-2.5-6.8*c*(1-c),n+c*Gr]),.026,.033,ut,!0),n1(t,r*2.68,-4.2,n+Gr/2,1.57);for(let c of Fa)i(2.414*r,n+c*1.2,[[.2,.085],[.28,.105,ut],[.54,.065,tt],[.66,.105,Gt]],5)}}function _3({face:t,rib:e,shaft:r},a){let i=a*5.05,l=20.46;e([[a*3.27,6.36,l],[a*6.19,6.36,l]],.043,.049,Ne);for(let n of Fa){let o=i+n*1.07;r(o,l,[[6.36-.22,0],[6.36,.091,Ne],[6.36+.11,.093,ut],[6.36+.26,0,ut]],5)}let s=(n,o)=>{let c=2*n-1;return[i+a*.819*c,6.36-o*(5-.86*Math.abs(c)+.08*Math.sin(36*n)*Math.pow(o,8)),l+.078*Math.sin(n*25+.36*o),n,o]};for(let n=0;n<24;n++)for(let o=0;o<16;o++){let c=n/24,u=o/16,d=(n+1)/24,p=(o+1)/16;t(z3,s(c,u),s(d,u),s(d,p),s(c,p))}}function _s({shaft:t},e,r,a,i,l){t(e,r,[[a,l],[a+.085*i,l,Ne],[a+.145*i,.73*l,Gt],[a+.23*i,.51*l,Zt],[a+.25*i,.76*l,ut],[a+.36*i,.53*l,tt],[a+.81*i,.18*l,tt],[a+.83*i,.24*l,Ne],[a+.91*i,.115*l,ut],[a+i,0,ut]],6)}function C3(t,e){let{shaft:r,rib:a}=t,i=e*3.49,l=e===-1;r(i,qt,[[-16,0],[-10,.59,tt],[-9.1,.94,Zt],[-8.8,1.07,Ne],[-8.4,1.09,Gt],[-7.7,.88,tt],[-3.6,.96,tt],[-2.9,1.38,Gt],[-2.77,1.38,Ne],[-1.23,1.24,Zt],[-.67,1.34,tt],[-.23,1.36,Gt],[.11,1.15,tt],[.18,1.11,Ne],[.44,1,Gt],[1.21,.94,tt],[1.28,1.01,Ne],[1.37,1.01,ut],[1.54,.87,Gt],[4.96,.69,tt],[5.17,.85,Gt],[5.28,.88,ut],[5.42,.99,tt],[5.56,.97,Ne],[5.84,.74,Zt],[7.91,.56,tt],[8.14,.72,Gt],[8.22,.74,Ne],[8.39,.57,Zt],[8.39,0,tt]]);for(let n of Fa){let o=qt+.684*n;for(let u of Fa){let d=i+u*.318;r(d,o,[[1.41,.182],[1.67,.165,Ne],[1.84,.107,ut],[4.86,.098,b3],[5,.126,Ne],[5.3,.198,ut],[5.38,.154,Zt],[6.58,.084,Gt],[7.64,0,Ne]],6)}let c=(u,d,p)=>[i+d*Math.sin(u),3.45+p*Math.cos(u),qt+n*.826];a(_a(4,u=>c(u*tl,.285,1.34)),.038,.022,ut),a(_a(4,u=>c(u*tl,.134,.59)),.028,.024,Zs),_s(t,i+e*.6,qt+n*.41,5.5,l&&n===1?2.1:4.74,.318)}if(!l)_s(t,i,qt,8.29,6.5,.73);else for(let n=0;n<4;n++){let o=8.61+.62*n,c=.51-.09*n;r(i+Math.sin(n)*.56,qt+Math.cos(n)*.4,[[o,0],[o+.28,c,tt],[o+.34,c,Ne],[o+c+.5,0,Zt]],5)}let s=e*6.68;r(s,qt,[[-11,0],[-6.21,.41,tt],[-4.1,.49,tt],[-3.8,.61,Ne],[-2.12,.46,Zt],[-.31,.67,tt],[.17,.67,Gt],[.24,.69,Ne],[.68,.41,tt],[4.49,.31,tt],[4.62,.49,ut],[4.81,.48,Gt]]),_s(t,s,qt,4.76,l?5.73:4.21,.56);for(let n of Fa){let o=c=>[s-e*c*3.1,n>0?4.49+3.59*c*c:-3.76+3.63*Math.sin(c*1.56),qt];a(_a(12,o),.231,.36,tt),a(_a(12,c=>{let[u,d]=o(c);return[u,d+n*.15,qt]}),.043,.39,Ne)}_3(t,e)}function L3(t,e){let{rib:r,shaft:a}=t,i=3.26;for(let l of Fa){C3(t,l);let s=(n,o,c)=>[l*(i+o)*(1-n*n),5.47+(4.02+1.24*o)*n,qt+c];for(let[n,o,c,u]of[[0,.565,.48,Zt],[-.354,.136,.58,Gt],[-.51,.056,.62,ut],[-.615,.041,.46,Ne],[.29,.194,.54,tt],[.49,.084,.59,Ne]])r(_a(20,d=>s(d,n,0)),o,c,u);for(let n=1;n<13;n++)r([s(n/13,-.29,0),s(n/13,.314,0)],.026,.53,Ne);for(let n of Fa){r(_a(20,c=>s(c,-.202,n*.5)),.033,.024,ut);let o=c=>{let u=tl*c,d=.968+.071*Math.cos(10*u);return[l*2.158+d*Math.cos(u),8.87+d*Math.sin(u),qt+n*.13]};r(_a(60,o),.035,.045,Ne),r(_a(28,c=>[l*2.158+.795*Math.cos(c*tl),8.87+.795*Math.sin(c*tl),qt+n*.15]),.026,.024,ut);for(let c=0;c<5;c++)r([o(c/5),o((c+2)/5)],.024,.037,Ne)}r(_a(24,n=>[l*3.46*n,9.36-n*.86-6.1*n*(1-n),qt+.7]),.023,.024,ut),n1(t,l*1.73,7.42,qt+.7,.81)}_s(t,0,qt,9.87,3.04,.43),a(0,qt,[[8.31,0],[8.57,.17,Zs],[8.86,.17,yo],[9.49,.71,Ne],[9.6,.716,ut],[10.14,.3,tt]]),e.push([0,8.67,qt])}function A3(t,e){let r=M3(),a=[];P3(r);for(let s of Fa)for(let n=-2;n<=5;n++)S3(r,a,s,n);L3(r,a);let i=new Ae(r.build(),s1(e));i.name="Morrow | Approach";let l=new Ae(T3(a),k3(e));l.name="Morrow | Lanterns",t.add(i,l)}function T3(t){let e=[],r=[],a=[];for(let l of t){let s=e.length/3;e.push(...l,...l,...l,...l),r.push(-1,-1,-1,1,1,1,1,-1),a.push(s,s+1,s+2,s,s+2,s+3)}let i=new Ot;return i.setAttribute("position",new ye(e,3)),i.setAttribute("uv",new ye(r,2)),i.setIndex(a),i}function Za(t){return!!(t?.final&&!t.final.temporary)}var R3=[{phase:.145,name:"turn",gain:.19},{phase:1.06,name:"strike",gain:.32},{phase:1.31,name:"heartbeat",gain:.56},{phase:1.51,name:"ascent",gain:.26}];function F3(t){return(e,r,a=2)=>{if(!(r<=e||!t.audible||!t.levels.effects))for(let i of R3)i.name==="turn"&&a!==1||e>=i.phase||r<i.phase||t.hall.play(i.name,i.gain)}}function o1(t){return t.uHallWave??={value:[new Wt(0,0,0,0),new Wt(0,0,0,0)]},t.uHallWave.value}var c1=`
  uniform vec4 uHallWave[2];
  vec3 hallTint(float amplitude) {
    return abs(amplitude)*mix(vec3(.17,.52,1.),vec3(1.,.54,.16),step(0.,amplitude));
  }`,ms=72,I3={reversal:1,airReverse:.92,turnback:.84,shatter:.7,turnblade:-.52,resonate:-.38,release:-.47,shear:-.46,cleave:-.52,perfectCut:-.56,mirrorBurst:-.34,egress:-.42,slam:-.44,airCrash:-.54,vision:-.26,survive:.28,restore:.58};function D3(t,e){let[r,a]=o1(e),i=t.environmentIntensity,l=0;function s(){l=0,r.set(0,0,0,0),a.copy(r),t.environmentIntensity=i}function n(d,p){d.w&&(d.z+=p*ms,d.z>=92&&(d.w=0))}function o(d,p){if(r.w&&r.z<ms*.135){if(Math.abs(p)<=Math.abs(r.w))return}else a.copy(r);r.set(d.x,d.z,0,p)}function c(d){let p=d.z/ms;return Math.abs(d.w)*J.smoothstep(p,0,.046)*(1-J.smoothstep(p,.046,.24))}function u(d,p,f){let{foe:h,events:m}=d,{phase:v,split:x,stage:g,targetPhase:w}=h.mind,y=g==="turn"&&l<1.31&&v>=1.31,b=w===2&&v<1.31;if(f||d.result||Za(h.mind)||h.mind.verdict||x||b){s(),l=v;return}if(l=v,!p)return;n(r,p),n(a,p),y&&(a.set(0,0,0,-.78),r.set(0,0,-ms*.215,.58));let k=0,M;for(let P of m){let z=P.kind==="parry"?P.perfect?.82:.48:P.kind==="morrow"?I3[P.cue]:0;z&&Math.abs(z)>Math.abs(k)&&(k=z,M=P.site??(P.pane>=0?dt(P.pane):P))}k&&o(M,k),t.environmentIntensity=i*(1+.61*Math.max(c(r),c(a)))}return{update:u,reset:s,dispose:s}}var u1=`
  uniform vec3 uSource;
  const vec3 silver = vec3(.58,.77,1.);
  const vec3 pearl = vec3(1.,.91,.74);
`,j3=`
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
    ${xe}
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
  }`,B3=`
  ${d1}
  void main() {
    gl_FragColor = vec4(stoneColor(),1.);
    ${xe}
  }`;function E3(t,e){o1(e);let r=new Ae(new rc(2,2,2),new Le({uniforms:e,vertexShader:Ku.vertexShader,fragmentShader:j3,side:od,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=2,t.add(r)}function W3(t,e){let r=new no(14083839,3.5);r.position.copy(e);let a=new cd(7375010,14150911,.26);return t.environmentIntensity=.36,t.add(r,a),(i,l,s=0)=>{r.position.copy(e),l&&(r.position.z-=l.z),r.intensity=3.5-.65*i+3.8*i*(1-i)+.42*s,a.intensity=.31+i*.19+(l?.36:0)+.19*s}}var O3={vertexShader:`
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
      ${xe}
    }`},$3={vertexShader:`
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
    ${l1}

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
      ${xe}
    }
  `},q3={vertexShader:`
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
      ${xe}
    }
  `},ar=2*Math.PI,wo=25.5,hn=28*ar/360,Cr=(Math.PI-2*hn)/5,Gi=Math.sin(Cr/2)*wo,ea=[-1,1],vs=16;function Xa(t,e=0){return[t>>16,t>>8&255,t&255,e]}var Yt=Xa(2503750),it=Xa(4546936),Ye=Xa(7836835),It=Xa(12043199),fa=Xa(14406853),Pt=Xa(10708545,1),Oe=Xa(15315556,1),sl=Xa(16759401,3),p1=Xa(2652055,2),nl=Xa(4571584,2),vc=Xa(12320747,3);function G3(){let t=[],e=[],r=[],a=[],i=[],l=[],s,n,o,c,u;function d(x,g,w=0,y=0){s=g,c=w,u=y,n=Math.cos(x),o=Math.sin(x)}function p(x,g,w){let y=s-w;return[n*x+o*y,c+(u?-g:g),o*x-n*y]}function f([x,g,w,y],b,k,M,P){let z=t.length/3;for(let S of P?[b,k,M,P]:[b,k,M])t.push(...p(...S)),e.push(x,g,w,y+4*u);r.push(z,z+1,z+2),P&&r.push(z,z+2,z+3)}function h(x,g,w,y=8){function b(M){let P=(M+.5)*ar/y,z=Math.sin(P),S=Math.cos(P);return w.map(([L,C])=>[x+z*C,L,g+S*C])}let k=b(0);for(let M=1;M<=y;M++){let P=b(M);for(let z=1;z<w.length;z++){let S=w[z][2];w[z][1]?w[z-1][1]?f(S,k[z-1],P[z-1],P[z],k[z]):f(S,k[z-1],P[z],k[z]):f(S,k[z-1],P[z-1],k[z])}k=P}}function m(x,g,w,y){let b=a.length/3;for(let k=0;k<=10;k++){let M=k/10,P=M*M*(g+5);for(let S of ea)a.push(...p(x+S*y*(1+.44*M),g-P,w+1.9*M)),i.push(S,P);let z=b+2*k;k&&l.push(z-2,z,z+1,z-2,z+1,z-1)}}function v(x,g,w,y){let b=new Ot;b.setAttribute("position",new ye(t,3)),b.setAttribute("finishData",new ac(e,4)),b.setIndex(r),b.computeBoundingSphere();let k=new Ae(b,new Le({...w?O3:$3,uniforms:g,side:qe}));if(k.name="Mirror cloister",x.add(k),w)return b.setDrawRange(0,y),z=>b.setDrawRange(0,z?b.index.count:y);let M=new Ot;M.setAttribute("position",new ye(a,3)),M.setAttribute("uv",new ye(i,2)),M.setIndex(l);let P=new Ae(M,new Le({...q3,uniforms:g,transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0}));P.name="Spillways",x.add(P)}return{align:d,face:f,shaft:h,cascade:m,mount:v,get indexCount(){return r.length}}}function Aa({shaft:t},e,r,a,i,l){t(e,a,[[r,i],[r+.13*l,1.17*i,It],[r+.17*l,1.17*i,Oe],[r+.24*l,.93*i,Ye],[r+.74*l,.33*i,it],[r+.78*l,.46*i,Pt],[r+.82*l,.25*i,Oe],[r+l,0,fa]],6)}function Y3(t,e,r,a,i){let{shaft:l,face:s,cascade:n}=t;l(0,0,[...i?[[-e*.93,0],[-e*.51,.43,it],[-e*.48,.54,Oe],[-e*.44,.51,Ye],[-2.37,.98,it],[-2.15,1.18,Pt],[-1.96,1.12,Oe],[-.65,1.58,Yt],[-.44,1.72,Ye]]:[[-10,1.79]],[.23,1.68,Yt],[.36,1.72,Pt],[.82,1.29,it],[1.1,1.29,Ye],[1.17,1.23,Oe],[1.37,1.03,It],[r-.31,.98,Ye],[r-.19,1.16,Pt],[r,1.28,It],[r+.11,1.32,Oe],[r+.44,1.29,it],[r+.78,1.01,Ye],[e-.98,.86,it],[e-.62,1.13,It],[e-.48,1.16,Pt],[e-.35,1.18,fa],[e-.23,1.05,Oe],[e,.84,Ye]]);for(let u of ea){for(let[d,p,f]of[[1.02,.36,.27],[.64,.98,.18]])l(u*d,p,[...i?[[-3.12-d*1.68,0],[-2.37,f,it],[-2.23,f*1.31,Oe]]:[],[i?-2.1:-3,f*1.7,Ye],[.91,f*1.52,it],[1.2,f,fa],[r-.38,f,It],[r-.24,1.26*f,Oe],[r,.9*f,fa],[r+.14,1.08*f,Pt],[r+1.56,0,Ye]],6);Aa(t,u*.67,e-.54,.59,.26,3.53)}Aa(t,0,e,0,.87,e*.42+1.72),l(0,.94,[[r+.07,.49],[r+.62,.5,Yt],[r+.73,.56,Oe],[r+.86,.43,Ye],[e-.63,.29,It],[e+.21,0,Oe]],4);let o=(u,d,p,f)=>{let h=(e+r)*.5;s(f,[-u,h,p],[0,r+d,p],[u,h,p],[0,e-d,p])};o(.28,.85,1.34,Pt),o(.19,1.04,1.36,Yt),o(.087,1.32,1.38,sl);let c=(u,d,p,f)=>{s(f,[-u,2.82,p],[0,2.82-d,p],[u,2.82,p],[0,2.82+d,p])};if(c(.47,1.39,1.01,it),c(.34,1.17,1.035,Oe),c(.26,1.01,1.051,Yt),c(.13,.62,1.079,nl),c(.067,.41,1.093,vc),!!a){l(0,1.47,[[-3,.37],[.6,.4,Yt],[.99,.87,Ye],[1.15,.9,Oe],[1.27,.81,fa],[1.29,0,nl]]),n(0,1.3,2.11,.72);for(let u of ea)l(.67*u,1.78,[[.79,0],[1.31,.2,It],[1.37,.21,Oe],[1.95,0,fa]],5)}}var Xs=[[-.64,-.63],[-.64,.51,it],[-.51,.63,fa],[-.43,.63,Oe],[-.36,.55,Ye],[-.23,.55,Yt],[-.14,.74,It],[.27,.74,Ye],[.34,.8,fa],[.42,.8,Oe],[.51,.66,It],[.64,.43,it],[.64,-.58,Ye],[-.64,-.63,Yt]],jl=[[-.14,.01],[-.14,.23,Yt],[-.08,.3,It],[.02,.3,Oe],[.16,.12,Ye],[.16,.01,it],[-.14,.01,it]];function Sr({face:t},e,r,a,i,l,s=vs,n=vs){for(let o of ea){let c=function(p){return l.map(([f,h])=>[e+o*(a+f)*(1-p*p),r+(i+f)*p,h])},u=o===-1?s:n,d=c(0);for(let p=1;p<=u;p++){let f=c(p/vs);for(let h=1;h<l.length;h++){let m=l[h][2];t(m===Ye&&p%3===1?It:m,d[h-1],d[h],f[h],f[h-1])}d=f}if(u<vs)for(let p=2;p<d.length-1;p++)t(Yt,d[0],d[p-1],d[p])}}function f1({face:t,shaft:e},r,a,i=!1){function l(n,o,c){return[Math.sin(n)*o*a,r+Math.cos(n)*o*a,c]}function s(n,o){for(let c=0;c<n;c++){let u=c*ar/n,d=(c+1)*ar/n;for(let p=1;p<o.length;p++){let[f,h]=o[p-1],[m,v,x]=o[p];t(x,l(u,f,h),l(d,f,h),l(d,m,v),m?l(u,m,v):void 0)}}}if(s(48,[[1.045,-.21],[1.045,.27,it],[1.01,.36,It],[.98,.36,Oe],[.94,.26,Ye],[.915,.26,Yt],[.878,.37,Oe],[.878,-.16,it]]),s(24,[[.247,.03],[.247,.3,Pt],[.2,.41,Oe],[.18,.39,Yt],[0,.58,vc]]),i){s(72,[[1.12,0],[1.098,.11,fa],[1.072,.15,Oe]]),s(48,[[.35,.18],[.333,.47,Ye],[.319,.45,Oe]]),s(48,[[.197,.55],[.166,.64,fa],[0,.66,Yt]]);for(let n=0;n<24;n++){let o=n*ar/24,c=o+ar/48;t(Ye,l(o-.006,.325,.4),l(o+.006,.325,.4),l(o+.003,.89,.46),l(o-.003,.89,.46)),t(Pt,l(c,.74,.32),l(o,.87,.35),l(c,.772,.41),l(o+ar/24,.87,.35)),t(Ye,l(c,.856,.38),l(c-.017,.792,.37),l(c,.585,.37),l(c+.017,.792,.37))}}for(let n=0;n<12;n++){let o=n*ar/12,c=n%3===0?sl:nl;for(let d of ea){let p;for(let f=0;f<=8;f++){let h=f/8,m=.207+.68*h,v=o+d*.196*Math.sin(h*Math.PI)*(1.31-.63*h),x=l(v,m,.16),g=l(v+d*.036,m,.195),w=l(o,m,.16-.134*Math.sin(h*Math.PI));if(p){let y=(d===1?f<=4:f>4)?c:p1;f===1?t(y,p.inner,x,w):f===8?t(y,p.inner,x,p.center):t(y,p.inner,x,w,p.center),t(n%3===0?fa:Oe,p.inner,x,g,p.outer)}p={inner:x,outer:g,center:w}}}let u=o+ar/24;t(Oe,l(u,.55,.04),l(u-.045,.74,.2),l(u,.95,.28),l(u+.045,.74,.2)),t(sl,l(u,.67,.15),l(u-.024,.76,.24),l(u,.83,.28),l(u+.024,.76,.24))}e(0,.15,[[r-a-1.39,0],[r-a-.57,.27,Oe],[r-a-.33,.19,nl],[r-a-.27,.28,Pt],[r-a+.07,.14,fa]],6)}function Ul(t,e,r,a=0,i=.1){t.shaft(a,i,[[e-r,0],[e-r+.83,.26,p1],[e-r+1.23,.105,vc],[e-r+1.3,.37,Pt],[e-r+1.51,.19,Oe],[e-.19,.047,Pt],[e+.17,.21,It]],6)}function N3(t,e,r){let{face:a,shaft:i,cascade:l}=t,s=u=>(2*u-1)*Gi,n=u=>e+1.71+.67*r*(2*u-1)-Math.sin(u*Math.PI)*2.42;for(let u=0;u<32;u++){let d=u/32,p=(u+1)/32;for(let[h,m]of[[0,Oe],[.24,Pt]])a(m,[s(d),n(d)+h,.31],[s(p),n(p)+h,.31],[s(p),n(p)+h+.056,.31],[s(d),n(d)+h+.056,.31]);if(u%4||u===0)continue;let f=n(d);i(s(d),.31,[[f-.19,0],[f+.06,.101,Oe],[f+.31,.058,It],[f+.45,0,Oe]],5),u%8===0&&Ul(t,f,u===16?2.82:1.94,s(d),.31)}let o=r*(Gi-1.39),c=e+.17;i(o,.02,[[-2,0],[c-1.6,.36,Yt],[c-.72,.61,Ye],[c-.57,.85,Pt],[c-.23,.99,fa],[c-.1,1.04,Oe],[c,1.04,Ye],[c+.03,0,nl]]),l(o,c+.02,.86,.84);for(let u of ea)Aa(t,o+.74*u,c-.18,.61,.19,1.15)}function H3(t,e,r,a,i){let l=r===1||r===3&&a===-1,s=[7.9,8.3,10.6,6.9,7.75][r];if(l){let u=a>0?[8,3]:[5,9];Sr(t,0,e,Gi,s,Xs,...u),N3(t,e,-a);return}Sr(t,0,e,Gi,s,Xs);let n=e+s;Aa(t,0,n+.12,0,.52,3.14);for(let u of ea){Aa(t,u*1.22,n-.76,.3,.19,1.59);let d=(Gi-.19)*.5;Sr(t,u*d,e-2.07,d,2.95,jl)}Ul(t,e-1.91,2.44);let o=s*.29,c=e+s*.302;!i||r===2?f1(t,c,o):Ul(t,c+o,2.5+r*.61),t.shaft(0,0,[[c+o-.02,.17],[c+o+.45,.36,Oe],[c+o+.76,.15,Ye],[n-.8,.14,It],[n+.1,.5,Pt]],6);for(let u of ea){let d=u*(Gi-.48);t.shaft(d,.06,[[e-2.83,0],[e-2.05,.54,Ye],[e-1.94,.52,Oe],[e-.35,.46,It],[e,.6,Pt]])}}function C0({face:t,shaft:e},r,a,i,l,s){let n=i-l*2.86;e(r,a,[...s?[[-9.8-l*4.81,0],[-8.52,l*.48,Yt],[-7.81,l*.37,Oe],[-6.14,l*.86,it],[-5.97,l*.93,Pt],[-5.78,l*.91,Ye]]:[[-9,l*1.17]],[n,l,it],[n+.27,l*1.21,Ye],[n+.38,l*1.27,Pt],[n+.64,l*.91,It],[i-.72,l*.91,Yt],[i-.43,l*1.12,It],[i-.22,l*1.14,Pt],[i,l,Ye],[i+4.73*l,0,it]]);for(let o of ea){let c=r+o*.95*l;e(c,a+.24*l,[[n-.24,0],[n+.55,.24*l,Ye],[i-.35,.18*l,It],[i-.2,.26*l,Oe],[i+2.09*l,0,it]],4);let u=r+o*l*.17,d=a+l*.85,p=n+.57;t(sl,[u-l*.065,p,d],[u+l*.065,p,d],[u+l*.065,i-.86,d],[u-l*.065,i-.86,d]),t(sl,[u-l*.065,i-.86,d],[u+l*.065,i-.86,d],[u,i-.53,d])}}function U3(t,e,r){for(let a=0;a<11;a++){if(r&&((a+e)%3===0||a===5||a===0))continue;let i=hn+a*.5*Cr,l=4.18+6.47*Math.sin(a*7.13+e*3.21)**2,s=1.18+.47*Math.cos(3.58*a);if(t.align(e*i,37.5),C0(t,0,0,l,s,r),!r||a%4===0)for(let n of ea)C0(t,n*1.95,1,l*.51,.69,r);a<10&&!r&&(t.align(e*(i+Cr*.25),37.5*Math.cos(.25*Cr)),Sr(t,0,-2.57,37.5*Math.sin(.25*Cr),4.69,jl))}}function Z3(t,e){let{shaft:r}=t;for(let a=0;a<5;a++){let i=e*(hn+(a+.5)*Cr),l=a%2===1?13.7:15.25;t.align(i,30.4,l,a+1),r(0,0,[[-2.1,0],[-1.32,2.9,it],[-.59,4.71,Ye],[-.17,5.24,Yt],[.02,5.29,Oe],[.31,4.69,it],[1.47,3.85,Ye],[2.65,2.1,Yt],[3.41,1.21,Pt],[4.15,0,It]],9);for(let s=-3;s<=3;s++){let n=s*1.31,o=1.34*Math.sin(s*13.48+a),c=8.04-Math.abs(s)*1.49+1.4*Math.cos(s*5.17-a),u=.4+.38*Math.cos(s*3.14)**2;Aa(t,n,c,o,u,u*4.67),r(n,o,[[.1,u],[c-1.74,u,it],[c-1.2,u*.79,Ye],[c-.62,u*.71,It],[c-.47,u*.99,Pt],[c-.33,u*1.02,nl],[c,u,It]],6)}for(let s of ea)Aa(t,s*2.17,-.89,1.2,.58,-2.1),Aa(t,s*3.89,.13,-.8,.34,-1.87)}}function L0(t,e,r,a,i,l){let s=i*.52;t.shaft(e,r,[[a,l],[a-s*.07,l*1.13,it],[a-s*.09,l*1.16,Pt],[a-s*.16,l*.89,Ye],[a-s*.7,l*.8,it],[a-s*.71,l*.85,Ye],[a-s*.75,l*.83,Pt],[a-s,l*.6,it],[a-s-.17,l*.62,Oe],[a-i,0,Ye]],7);for(let n of ea){let o=e+n*l*.26,c=l*.038,u=r+l*.91;if(t.face(sl,[o-c,a-s*.25,u],[o+c,a-s*.25,u],[o+c,a-s*.58,u],[o,a-s*.66,u]),l>1.2){let d=e+n*l*.73;Aa(t,d,a-s*.68,r+l*.54,l*.161,-s*.76),t.shaft(d,r+l*.54,[[a,.24],[a-s*.68,.13,Ye]],5)}}}function X3(t){for(let e of[0,Math.PI]){t.align(e,55,25,7),Sr(t,0,5,13,15,Xs),Sr(t,0,4.6,12.2,14.8,jl),e?Ul(t,5,10.5):f1(t,11.1,5.46,!0);for(let r of ea){Sr(t,r*6.2,3.2,6.03,5.2,jl),Sr(t,r*18.3,3.2,5.6,7.4,jl),Sr(t,r*18.3,4.3,5.6,7.4,Xs);for(let a of[13,23.9]){let i=a===13?16:20;t.shaft(r*a,0,[[-24,0],[-10,1.04,it],[4.73,1.04,it],[5.14,1.31,Pt],[5.46,1.29,fa],[i-1,.55,it],[i,.67,Oe]]),Aa(t,r*a,i,0,.71,6.7);for(let l of ea)Aa(t,r*a+l*1.07,5,0,.26,7.5)}for(let a=1;a<8;a++){let i=a/8;Ul(t,5+15*i,1.72+1.64*(a%2),r*13*(1-i*i))}}Aa(t,0,20,0,.61,3.48),t.shaft(0,0,[[-20,0],[-7,.45,it],[5.6,.39,Ye],[5.81,.61,Oe]])}for(let e=0;e<31;e++){let r=(e+.35)*ar/31;if(Math.abs(Math.sin(r))<.29||e%5===0)continue;t.align(r,64+8.8*Math.cos(e*2.37),0,8);let a=12+16*Math.sin(e*7.61)**4,i=1.7+Math.sin(e*8.23)*.87;L0(t,0,0,9,a,i),t.shaft(0,0,[[9,i],[12,i*1.6,Ye],[32,i*1.3,it],[51,0,Yt]],7);for(let l of ea)L0(t,l*2.06,1,9,a*.71,.67),Aa(t,l*2.06,9,1,.67,9)}}function K3(t,e,r){let a=G3(),i=4.52,l=[11.9,8.72,10.88,9.13,8.84,12.74];for(let n of ea){for(let o=0;o<=5;o++){let c=hn+o*Cr;a.align(n*c,wo),Y3(a,l[o],i,o!==1&&o!==3,r),o!==5&&(a.align(n*(c+Cr*.5),wo*Math.cos(Cr*.5)),(!r||o!==1&&o!==3)&&H3(a,i,o,n,r))}U3(a,n,r)}let s=a.indexCount;if(!r)for(let n of ea)Z3(a,n);return r&&X3(a),a.mount(t,e,r,s)}var xc=2*Math.PI,h1=16,Ks=xc/h1,Bl=Ze+.7,m1=[-1,1],Vt=[1646903,0],ha=[3491930,0],Zl=[7505816,0],Bt=[10050608,1],bt=[15117400,1],gc=[14734003,1],Vs=[551271,5],ol=[4121805,5],V3=[16759896,2];function J3(){let t=[],e=[],r=[];function a(n,o,[c,u]){let d=t.length/3;for(let p of[...n,...o])t.push(...p),e.push(c>>16,c>>8&255,c&255,u);for(let p=0;p<n.length-1;p++){let f=d+p,h=f+n.length;n[p]!==n[p+1]&&r.push(f,f+1,h),o[p]!==o[p+1]&&r.push(h,f+1,h+1)}}function i(n,o,c,u){return[Math.sin(u)*c+Math.cos(u)*n,o,Math.cos(u)*c-Math.sin(u)*n]}function l(n){let o=(d,p,f)=>i(d,p,f,n);function c(d,p,f){let h;for(let[m,v,x,g]of p){let w=v===0?Array(d+1).fill(f(0,m,v,g)):Array.from({length:d+1},(y,b)=>f(xc*b/d,m,v,g));h&&a(h,w,x),h=w}}function u(d,p,f,h){c(f,h,(m,v,x)=>o(d+Math.sin(m)*x,v,p+Math.cos(m)*x))}return{point:o,strip:a,sweep:c,finial:u}}function s(){let n=new Ot;return n.setAttribute("position",new ye(t,3)),n.setAttribute("surface",new ac(e,4)),n.setIndex(r),n.computeBoundingSphere(),n}return{turn:l,orbit:i,geometry:s}}function Q3(t){let{sweep:e}=t.turn(0);e(192,[[-.015,Ze-.024],[.018,Ze,Bt],[.042,12.69,bt],[.042,12.75,Vt],[.053,12.78,ol],[.095,12.86,Bt],[.095,12.98,ha],[.061,13.04,gc],[-.04,13.04,Bt],[-.081,12.99,bt],[-.145,12.96,Vt],[-.2,13,Vs],[-.25,13.06,bt],[-.44,13.06,ha],[-.53,12.93,Bt],[-.58,12.92,bt],[-.71,12.57,Vt],[-.84,12.36,Zl],[-.89,12.36,bt],[-.96,12.07,ha]],(r,a,i)=>{let l=r<.212||r>xc-.212;return t.orbit(0,l&&a>0?-.013:a,i,r)})}function ex(t){let{sweep:e}=t.turn(0);e(192,[[-.96,12.07],[-1.11,11.86,Bt],[-1.26,11.86,ol],[-1.44,11.8,Vt,.09],[-2.87,11.21,ha,.36],[-3.09,11.23,Zl],[-3.17,11.32,bt],[-3.3,11.31,Bt],[-3.37,11.03,Vt],[-3.65,10.61,Vs],[-3.71,10.54,bt],[-5.43,9.14,Vt,.19],[-6.65,8.37,ha,.33],[-6.95,8.44,Bt],[-7.08,8.52,bt],[-7.31,8.25,Vt],[-7.43,8.02,ol],[-7.58,7.86,Bt],[-9.41,4.71,ha,.39],[-9.68,4.46,bt],[-10.41,4.06,Vt],[-10.7,3.83,Vs],[-11.14,3.15,Bt],[-15.34,0,Vt]],(r,a,i,l=0)=>t.orbit(0,a,i-l*(.5+.5*Math.cos(48*r)),r))}function v1({point:t,strip:e},r,a,i){let l;for(let[s,n,o]of a){let c=Array.from({length:r+1},(u,d)=>t(...i(d/r,s,n)));l&&e(l,c,o),l=c}}function tx(t){let e=Bl*Math.cos(Ks/2),r=Bl*Math.sin(Ks/2);for(let a of m1)v1(t,10,[[-.19,-.27],[-.19,.08,Vt],[-.11,.19,Zl],[-.03,.19,bt],[.04,.08,ha],[.19,.08,Bt],[.19,-.27,Vt],[-.19,-.27,ha]],(i,l,s)=>[a*(r+l)*(1-i*i),-3.92+(3.52+l)*i,e+s]);t.finial(0,e,6,[[-2.64,0],[-1.73,.15,bt],[-1.4,.1,ol],[-1.28,.19,Bt],[-1.18,.21,bt],[-.65,.1,ha],[-.46,.28,Bt],[-.35,0,gc]])}function ax(t,e){let{finial:r}=t;r(0,Bl,8,[[e?-9.81:-7.54,0],[-6.27,.19,Bt],[-6.01,.14,bt],[-5.74,.32,Vt],[-5.21,.45,ha],[-5.08,.44,bt],[-4.82,.29,Bt],[-4.52,.31,ol],[-4.38,.49,bt],[-4.21,.5,Vt],[-3.94,.41,Zl],[-3.78,.41,bt],[-3.47,.27,ha],[-1.57,.3,Vt],[-1.41,.45,Bt],[-1.31,.47,bt],[-.82,.61,ha],[-.69,.62,Bt],[-.61,.59,Vs],[-.44,.77,bt],[-.24,.78,Vt],[-.13,.75,Bt],[-.075,.69,bt],[-.068,0,ha]]);for(let a of m1)r(a*.24,Bl+.17,5,[[-4.12,0],[-3.65,.13,Bt],[-3.51,.09,gc],[-1.4,.09,Zl],[-1.27,.13,bt],[-.98,0,Bt]]);r(0,Bl+.31,5,[[-3.63,0],[-2.8,.117,Bt],[-2.71,.14,bt],[-2.41,.097,V3],[-2.01,.08,ol],[-1.57,0,bt]]),v1(t,12,[[-.21,-.18],[-.21,.12,Vt],[-.16,.18,bt],[.16,.18,ha],[.21,.12,bt],[.21,-.18,Vt],[-.21,-.18,Bt]],(a,i,l)=>[i,-7.13+4.55*a+l,8.05+5.28*a*a])}function rx(t,e,r){let a=J3();Q3(a),ex(a);for(let s=0;s<h1;s++){let n=s*Ks;ax(a.turn(n),s%2===0),tx(a.turn(n+Ks/2))}let i=s1(e);r&&(i.fragmentShader=B3);let l=new Ae(a.geometry(),i);return l.name="Mirror vault",t.add(l),l}function ix(){let t=vt(58713),e=[],r=[],a=[],i=[],l=[],s=[{x:0,z:0,t:0}];function n(u,d,p,f=0){return Array.from({length:p+1},(h,m)=>{let v=m>0&&m<p,x=(m+(v&&f?.66*(t()-.5):0))/p,g=(u+x)*Math.PI/4,w=d+(v?f*(t()-.5):0);return{x:w*Math.sin(g),z:Math.min(ft,w*Math.cos(g)),t:x,ring:d}})}function o(u,d,p,f,h){let m=(p.x+f.x+h.x)/3,v=(p.z+f.z+h.z)/3,x=t(),g=.21+.23*x,w=(f.z-p.z)*(h.x-p.x)-(f.x-p.x)*(h.z-p.z),y=(C,A)=>w/Math.hypot(A.x-C.x,A.z-C.z);function b(C,A){return C.ring===Kr&&A.ring===Kr?d===ia?u:ia:C.ring===Ze&&A.ring===Ze?-1:d!==ia&&C.t===A.t&&(C.t===0||C.t===1)?(d+7+2*C.t)%8:d}let k=b(p,f),M=b(f,h),P=b(h,p);function z(C,A,T,_,D,R){let I=A?.13+.18*x:0;e.push(C.x+(m-C.x)*I,A?-g:0,C.z+(v-C.z)*I),r.push(m,v,x,d),a.push(T,_,D,R),i.push(M,P,k)}let S=e.length/3;for(let C of[0,1])z(p,C,y(f,h),0,0,C),z(f,C,0,y(h,p),0,C),z(h,C,0,0,y(p,f),C);l.push(S,S+1,S+2,S+3,S+5,S+4);function L(C,A,T){let _=e.length/3;z(C,0,0,0,T,2),z(A,0,1,0,T,2),z(A,1,1,1,T,2),z(C,1,0,1,T,2),l.push(_,_+3,_+1,_+1,_+3,_+2)}L(p,f,k),L(f,h,M),L(h,p,P)}for(let u=0;u<8;u++){let d=function(f,...h){let m=n(u,...h),v=0,x=0;for(;v<p.length-1||x<m.length-1;){let g=p[v],w=m[x],y=p[v+1]?.t??1/0,b=m[x+1]?.t??1/0;o(u,f,g,w,y<b?p[++v]:m[++x])}p=m},p=s;d(ia,1.68,2,.7),d(ia,Kr,8),d(u,4.67,3,1.1),d(u,6.41,4,1.24),d(u,8.37,5,1.34),d(u,10.26,5,1.12),d(u,11.55,8,.86),d(u,Ze,18)}let c=new Ot;return c.setAttribute("position",new ye(e,3)),c.setAttribute("piece",new ye(r,4)),c.setAttribute("facet",new ye(a,4)),c.setAttribute("neighbor",new zh(i,3)),c.setIndex(l),c}var x1=`
  uniform vec4 uFault; // strength, seconds, inverted fall, reduced motion
  varying vec3 vPoint;
  varying vec4 vFacet;
  varying vec3 vSplit;
  varying vec3 vState; // seed, detached, age
`,lx=`
  ${x1}
  uniform float uFractureDepth[${ia+1}];
  uniform vec3 uPlayer;
  attribute vec4 piece;
  attribute vec4 facet;
  attribute vec3 neighbor;

  mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  float exposed(float id) {
    if (id < 0.) return .41;
    return smoothstep(${ci},.33,uFractureDepth[int(id)]);
  }

  void main() {
    float depth = uFractureDepth[int(piece.w)];
    bool released = depth > ${ci};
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
      float t = clamp((depth-${ci})/(1.-${ci}),0.,1.);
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
  }`,sx=`
  ${x1}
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
    ${xe}
  }`;function nx(t,e,r){Dd(e);let a=e.uFault.value,i=e.uFractureDepth.value,l=new Le({uniforms:{...e,uSky:{value:r}},vertexShader:lx,fragmentShader:sx,transparent:!0}),s=new Ae(ix(),l);s.name="Shattered Future glass",s.frustumCulled=!1,s.position.y=Ke,s.renderOrder=-1,s.visible=!1,t.add(s);let n=(o,c=!1)=>{if(!o||o.strength<=0){a.x>0&&(s.visible=!1,a.set(0,0,0,0),i.fill(0));return}i.set(o.depth),a.set(o.strength,c?0:o.clock,+(o.tier==="nightmare"),+c),s.visible=!0};return n.dispose=()=>{s.removeFromParent(),s.geometry.dispose(),l.dispose()},n}var g1=.65,ox=`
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
`,cx=`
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
    ${xe}
  }`,ux=`
  ${y1}
  ${pc}
  uniform vec4 marks;
  uniform float beat, countdown, splitLight;
  uniform sampler2D uCracks;
  const float core = ${Kr};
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
    if (r>radius || (!marked && countdown<.001) || floorDepth(at)>${ci}) discard;
    vec3 cold = mix(vec3(.14,.61,1.),vec3(.44,.26,1.),nightmare);
    vec3 col = vec3(0.);
    // A silver wave converges on the centre at the exact tick of the strike.
    float wave = abs(r-radius*(1.-beat));
    col += cold*countdown*(.35*wire(wave)+.057*glow(wave,.29))*(.5+.5*sin(a*66.+r*.4));
    if (marked) {
      bool falsePath = other && splitLight>.5;
      vec3 light = first ? vec3(1.,.62,.19) : vec3(1.,.036,.095);
      light=mix(cold,light,splitLight);
      float center = id>7.5 ? r : length(vec2(side,along-${Hs}));
      float ring = abs(center-1.08);
      float split = falsePath ? smoothstep(.13,.33,side) : 1.;
      float spine = side;
      if (falsePath) spine=abs(side-.27*abs(along-${Hs}));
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
    ${xe}
  }`,dx=`
  varying vec2 v;
  void main(){
    v=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,px=`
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
    ${xe}
  }`;function fx(t,e,r){let a=new Nt;a.name="碎裂未来",a.visible=!1,t.add(a);let i={uFault:e.uFault,uFractureDepth:e.uFractureDepth,handAngle:{value:0},uCracks:r,uNoise:e.uNoise,age:{value:0},strength:{value:0},nightmare:{value:0},impulse:{value:0},beat:{value:0},countdown:{value:0},splitLight:{value:0},marks:{value:new Wt}};function l(u,d,p,f){let h=new Ae(new Mi(u,u),new Le({uniforms:i,vertexShader:ox,fragmentShader:p,transparent:!0,depthWrite:!1,blending:f?ga:$s}));return h.rotation.x=-Math.PI/2,h.position.y=d,h.renderOrder=f?2:-4,a.add(h),h}l(96,-10,cx,!1);let s=l(Ze*2,.009,ux,!0),n=new tc(.76,1.09,5.6,48,1,!0),o=[0,1].map(u=>{let d=new Ae(n,new Le({uniforms:{...i,twin:{value:u},power:{value:0}},vertexShader:dx,fragmentShader:px,transparent:!0,depthWrite:!1,blending:ga,side:qe}));return d.renderOrder=3,a.add(d),d});function c(u,d){if(a.visible=!!u,!u)return;let{tier:p,index:f,progress:h,stage:m,steps:v}=u,{site:x,twin:g}=v[f],w=m==="preview",y=m==="run",b=m==="break"||m==="fall",k=w||b||y&&p==="easy",M=v[f-1]?.site.id,P=k||y&&f>0,z=w?Math.min(1,h*9,(1-h)*9):b?1:k?.68:.29;i.age.value=d?0:u.clock;let S=m==="lift"?0:m==="rewind"?1-h:(f+(w||y?h:1))/v.length;i.handAngle.value=d?0:Math.PI*(.5-2*S),i.strength.value=u.strength,i.nightmare.value=+(p==="nightmare"),i.impulse.value=d?0:b?(1-h)**2:w?1-h:0,i.countdown.value=y&&!d?1:0,i.beat.value=h,i.splitLight.value=+k;let L=g?.id??-1;y&&f&&p==="hard"&&(L=(2*M-x.id+8)%8),i.marks.value.set(P?x.id:-1,!P||b?-1:L,z,z),s.position.y=w?g1:.009,s.visible=P||y;for(let[C,A]of o.entries()){let T=C?g:x;A.visible=!!T&&(w||!C&&b),A.visible&&(A.position.set(T.x,2.8+s.position.y,T.z),A.material.uniforms.power.value=z*(w?1:1-h))}}return c.dispose=()=>{a.removeFromParent(),s.geometry.dispose(),s.material.dispose(),n.dispose();for(let u of o)u.material.dispose()},c}var hx=1.85,mx=1.55,cl=512;function w1(t){return Math.max(0,Math.min(cl-1,Math.floor((aa-t)*cl/(aa-ft))))}function vx(t){return{origin:t,front:aa,distance:0,stress:0,time:0,active:!1,onBridge:!1,cleared:t<=ft,falling:!1,fallTime:0,settle:0,broken:0,release:new Float32Array(cl),impact:null,previous:null}}function Bn(t,e){t.front=Math.min(t.front,Math.max(ft,e));let r=t.front===ft?cl:w1(t.front);t.release.fill(t.time,t.broken,r),t.broken=r}function xx(t,e){t?.onBridge&&(t.previous=t.impact,t.impact={x:e.x??0,z:e.z,time:t.time,turn:t.distance*2.37})}function A0(t,e,r){if(!r||t.origin<=ft)return;if(t.cleared){t.active&&(t.time+=r,t.settle+=r,t.active=t.settle<1.6);return}let a=t.origin-e.z,i=Math.abs(e.x??0)>wi/2||e.z>aa;if(!(!t.active&&a<.08&&!i)){if(t.active=!0,t.time+=r,!t.falling){if(e.z<=ft){t.cleared=!0,t.onBridge=!1,t.distance=t.origin-ft,t.stress=0,Bn(t,ft);return}if(!i){t.onBridge=!0;let l=Math.max(0,a-t.distance);if(t.distance+=l,(!t.impact||t.stress>.12&&Math.hypot(e.x-t.impact.x,e.z-t.impact.z)>.28)&&xx(t,e),t.stress=Math.min(1,Math.max(0,t.stress+(r-l/1.1)/hx)),Bn(t,t.origin-t.distance+.64-.29*t.stress**2),t.stress<1&&e.z<t.front)return}t.falling=!0,t.dropZ=e.z,t.onBridge=!1,t.stress=1}return t.fallTime+=r,e.z=t.dropZ+Math.max(0,14.15-t.dropZ)*(1-Math.exp(-3.4*t.fallTime)),Bn(t,e.z-1.15-Math.min(2,t.fallTime*5)),e.fallTime=t.fallTime,e.y=-4.905*t.fallTime**2,t.fallTime>=mx}}var Yi=[0,2,1,0,3,2];function gx(t,e,r,a){let i=[],l=t.at(-1),s=e*l.x+r*l.z-a;for(let n of t){let o=e*n.x+r*n.z-a;if(s>0!=o>0){let c=s/(s-o);i.push({x:l.x+c*(n.x-l.x),z:l.z+c*(n.z-l.z)})}o<=0&&i.push(n),l=n,s=o}return i}function yx(t,e){let r=wi/2,a=[{x:-r,z:ft},{x:r,z:ft},{x:r,z:aa},{x:-r,z:aa}],i=[];for(let l=0;l<340;l++){let s=(t()-.5)*wi,n=ft+t()*(aa-ft);if(i.push({x:s,z:n}),l%5===0)for(let o=0;o<3;o++){let c=s+(t()-.5)*.56,u=n+(t()-.5)*.42;Math.abs(c)<r&&u>ft&&u<aa&&i.push({x:c,z:u})}}for(let l of i){let s=a;for(let n of i){if(l===n)continue;let o=n.x-l.x,c=n.z-l.z;o*o+c*c>6.25||(s=gx(s,o,c,.5*(o*(l.x+n.x)+c*(l.z+n.z))))}if(s.length>4&&t()<.62){let n=2+Math.floor(t()*(s.length-3));e(s.slice(0,n+1)),e([s[0],...s.slice(n)])}else e(s)}}function wx(){let t=vt(80421),e=Om(ft),r=Array.from(e.attributes.position.array),a=Yi.map(c=>e.attributes.position.count+c);a.push(...e.index.array);let i=e.index.count,l=[],s=[];for(let[c,u]of[[-1,ft],[1,ft],[1,aa],[-1,aa]])r.push(c*wi/2,-u,0);for(let c=0;c<r.length/3;c++)l.push(0,0,0,-1),s.push(0,0);e.dispose();function n(c,u=!1){let d=0,p=0,f=aa;for(let y of c)d+=y.x,p+=y.z,f=Math.min(f,y.z);d/=c.length,p/=c.length;let h=t(),m=w1(Math.min(p,f+.32)),v=.012+.013*h,x={x:d,z:p};function g(y,b,k,M){let P=r.length/3;return r.push(y.x,-y.z,b),l.push(d,p,h,m),s.push(k,M),P}if(u){let[y,b,k]=c.map(M=>g(M,0,0,2));a.push(y,b,k,k,b,y);return}let w=c.at(-1);for(let y of c){let b=y.x-w.x,k=y.z-w.z,M=Math.abs((d-w.x)*k-(p-w.z)*b)/Math.max(1e-5,Math.hypot(b,k)),P=Math.abs(w.x)===wi/2&&w.x===y.x||w.z===ft&&y.z===ft,z=g(x,0,P?1:M,0);g(y,0,P?1:0,0),g(w,0,P?1:0,0),a.push(z,z+1,z+2);let S=g(w,0,0,1);g(y,0,0,1),g(y,-v,0,1),g(w,-v,0,1),a.push(S,S+1,S+2,S+2,S+3,S);let L=g(x,-v,M,3);g(w,-v,0,3),g(y,-v,0,3),a.push(L,L+1,L+2),w=y}for(let y=0;y<2;y++){let b=.009+t()**3*.077,k=d+(t()-.5)*.24;n([{x:k-b,z:p},{x:k+b,z:p+b*.17},{x:k,z:p-b*.55}],!0)}}yx(t,n);let o=new Ot;return o.setAttribute("position",new ye(r,3)),o.setAttribute("piece",new ye(l,4)),o.setAttribute("detail",new ye(s,2)),o.setIndex(a),o.setDrawRange(0,Yi.length+i),o}function kx(){let t=vt(1927),e=document.createElement("canvas"),r=e.getContext("2d");e.width=e.height=768,r.fillStyle="#000",r.fillRect(0,0,768,768),r.lineJoin="round";function a(i,l,s,n,o,c){let u=Math.ceil(n/9);for(let d=0;d<u;d++){let p=s+(t()-.5)*.92,f=n/u;r.beginPath(),r.moveTo(i,l),i+=Math.cos(p)*f,l+=Math.sin(p)*f,r.lineTo(i,l),r.lineWidth=o*(1-.7*d/u),r.strokeStyle="rgba(255,255,255,"+(.45+.55*t())+")",r.stroke(),c&&t()<.17&&a(i,l,p+(t()<.5?-1:1)*(.32+t()),n*.31,o*.62,c-1),s+=(t()-.5)*.32}}for(let i=0;i<22;i++)a(384,384,(i+t())*Math.PI/11,82+273*t(),1.1+t()*2.6,2);return new ec(e)}function bx(t,e){let r=e.drawRange.count,a=new Float32Array(cl),i=new ld(a,cl,1,Mh,sd);i.needsUpdate=!0;let l=new Wt(0,aa,0,0),s=new Wt,n=new Wt;t.uDrops={value:i},t.uCracks={value:kx()},t.uGlass={value:l},t.uImpact={value:s},t.uPreviousImpact={value:n};let o,c=0;function u(d,p){p?d.set(p.x,p.z,p.time,p.turn):d.set(100,100,0,0)}return(d,p)=>{d?.active?e.setDrawRange(Yi.length,e.index.count-Yi.length):d?.cleared?e.setDrawRange(Yi.length,r-Yi.length):e.setDrawRange(0,r);let f=d?.broken??0;(c!==f||f&&o!==d.release)&&(f?a.set(d.release):a.fill(0),i.needsUpdate=!0,c=f,o=d?.release),l.set(d?.time??0,d?.front??aa,d?.stress??0,Number(p)),u(s,d?.impact),u(n,d?.previous)}}var k1=8,ko=16,b1=1.24,zx=Dh,Mx=`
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
        float edge = min(d-${st.from}.,${st.to}.-d);
        float bank = mix(2.56,${st.outer},clamp(1.+edge/${st.flare}.,0.,1.));
        if (abs(vPoint.x)>bank || (edge>=0. && abs(vPoint.x)<${st.inner})) discard;
        if ((d>${cr[0][1]}. && d<${cr[1][0]}.) || d>${cr[1][1]}.) discard;
        }
      } else if (vPoint.z > ${ft} || dot(vPoint.xz,vPoint.xz) > ${Ze*Ze} ||
                 floorDepth(vPoint.xz) > ${ci}) discard;
      float r = length(vLocal);
      float spread = mix(smoothstep(.0,.13,t),1.,uGlass.w);
      float radius = 1.04 * spread;
      float front = 1.-smoothstep(radius*.44,radius+.018,r);
      float fade = 1.-smoothstep(.24,${b1},t);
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
    ${xe}
  }`;function Px(){let t=vt(8590),e=[],r=[],a=13,i=Array.from({length:a},(n,o)=>(o+t()*.78)*Math.PI*2/a),l=i.map(()=>[0,0]);for(let n of[.18,.46,.83,1.56]){let o=i.map(c=>{let u=n*(.75+.48*t()),d=c+(t()-.5)*.09;return[u*Math.cos(d),u*Math.sin(d)]});for(let c=0;c<a;c++){let u=(c+1)%a,d=[l[c],l[u],o[u],o[c]],p=d.reduce((m,v)=>m+v[0],0)/4,f=d.reduce((m,v)=>m+v[1],0)/4,h=t()**2;for(let m=0;m<4;m++){let[v,x]=d[m],[g,w]=d[(m+1)%4],y=g-v,b=w-x;if(!y&&!b)continue;let k=Math.abs(y*(f-x)-b*(p-v))/Math.hypot(y,b);e.push(v,0,x,g,0,w,p,0,f),r.push(0,h,0,0,0,h,0,0,k,h,0,0)}}l=o}for(let n=0;n<22;n++){let o=.011+.059*t()**2,c=n*2.399963+t()*.45,u=t(),d=t();e.push(-o,0,0,o,0,.17*o,-.3*o,0,-o*.67);for(let p=0;p<3;p++)r.push(c,u,d,1)}let s=new _t;return s.setAttribute("position",new ye(e,3)),s.setAttribute("facet",new ye(r,4)),s.setAttribute("stamp",new lt(new Float32Array((k1+ko)*4),4).setUsage(gt)),s}function Sx(t,e){let r=Px(),a=r.attributes.stamp,i={value:0},l={value:0},s=new Le({uniforms:{...e,uLive:i,uPursuit:l},vertexShader:zx,fragmentShader:Mx,transparent:!0,depthWrite:!1,side:qe});s.forceSinglePass=!0;let n=new Ae(r,s);n.name="Glass footfalls",n.frustumCulled=!1,t.add(n);let o=new Float32Array(512),c=new Uint16Array(ko),u,d,p,f,h,m;function v(){u=i.value=r.instanceCount=0,f=h=0,d=p=m=0,n.visible=!1}function x({x:k,z:M},P=!0){let z=a.array;if(u===k1&&(z.copyWithin(0,4,u*4),u--),d=(d+2.399963)%(Math.PI*2),a.setXYZW(u++,k,M,0,d),!P||m!==0||M>ft||k*k+M*M>Ze*Ze)return;if(f*4===o.length){f/=2;for(let L=1;L<f;L++)o.copyWithin(L*4,L*8,L*8+4)}let S=f++*4;o[S]=k,o[S+1]=M,o[S+2]=p,o[S+3]=d}function g(){let k=Math.min(f,ko),M=(f-1)/Math.max(1,k-1);for(let P=0;P<k;P++){let z=(f-1-Math.round(P*M))*4,S=!1;for(let L=0;L<h;L++){let C=o[c[L]]-o[z],A=o[c[L]+1]-o[z+1];C*C+A*A<.36&&(S=!0)}S||(c[h++]=z)}}function w(k){let M=o[c[0]+2],P=M-o[c[h-1]+2],z=0;for(let S=0;S<h;S++){let L=c[S],C=S/Math.max(1,h-1),A=P?(M-o[L+2])/P:C,T=.13+.45*(.72*C+.28*A);if(k<T)break;a.setXYZW(u+z++,o[L],o[L+1],(k-T)*3.5,o[L+3])}return z}function y(k){p+=k;let M=e.uPhase?.value??0;if(M<=0||M>=.97||e.uGlass?.value.w?h=0:m===0&&g(),m=M,!u&&!h&&!n.visible)return;let P=a.array;for(let S=0;S<u;S++)P[S*4+2]+=k;let z=0;for(;z<u&&P[z*4+2]>=b1;)z++;z&&(P.copyWithin(0,z*4,u*4),u-=z),i.value=u,r.instanceCount=u+(h?w(M):0),n.visible=r.instanceCount>0,a.needsUpdate=!0}function b(){n.removeFromParent(),r.dispose(),s.dispose()}return v(),{step:x,update:y,reset:v,pursuit:l,dispose:b}}var _x=`
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vPoint;
  void main(){
    vPoint=(modelMatrix*vec4(position,1.)).xyz;
    vMirror=textureMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
  }`,Cx=`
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
    ${xe}
  }`;function Lx(t,e,r,a,i){i&&Dd(r);let l={...r,uSky:{value:a}};i||(l.uInlay={value:Dm()});let s=i?wx():new id(Ze,192),n=i&&bx(l,s),o=i?Sx(t,l):null,c={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new St}},vertexShader:i?jm:_x,fragmentShader:i?$m:Cx},u=new Ae(s,new Le({...c,uniforms:{...c.uniforms,...l},defines:{STATIC_MIRROR:1}}));u.rotation.x=-Math.PI/2,u.position.y=Ke,t.add(u);let d={value:0},p=0,f=i?1280:896,h=i?1280:512,m=1,v=0,x=1,g=dc(u,{shader:c,uniforms:l,clock:d,rate:1,width:f,height:h,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));i&&(g.renderOrder=-2);function w(k){let M=k==="low"?.45:k==="medium"?.7:k==="high"?1:Math.max(.45,Math.min(1,Number(k)||1));if(x=M<=.5?2:1,Math.abs(M-m)<.04)return;m=M;let P=g.getRenderTarget?.();P&&P.setSize(Math.max(256,Math.round(f*M)),Math.max(256,Math.round(h*M)))}function y(k,M,P,z){i&&(g.material.transparent=r.uInversion.value>0||r.uHorizon?.value>0),n&&n(P,z),o?.update(k),p+=k,M?(v++,v>=x&&(v=0,p=0,d.value++)):p>=.1&&(p=0,d.value++)}function b(){g!==u&&(g.removeFromParent(),g.dispose?.(),g.material?.dispose?.()),u.removeFromParent(),u.material.dispose(),s.dispose(),l.uInlay?.value?.dispose?.(),l.uCracks?.value?.dispose?.(),l.uDrops?.value?.dispose?.(),o?.dispose?.()}return{update:y,steps:o,floor:g,backing:u,setQuality:w,dispose:b}}var T0=0,$r=1,ba=2,xs=3,En=4,Cs=2*Math.PI,R0=13.35;function Ax(){let t=[],e=[];function r(c,u,d,p){t.push(...u,...d,...p),e.push(c,c,c)}function a(c,u,d,p,f){r(c,u,d,p),r(c,p,f,u)}function i(c,u,d,p,f,h,m=0){let v=[u-m,d-h,p],x=[u+m,d+h,p],g=[u-f,d,p],w=[u+f,d,p],y=[u,d,p+f*.89];for(let b of[y,[u,d,p-f*.89]])r(c,g,v,b),r(c,v,w,b),r(c,w,x,b),r(c,x,g,b)}function l(c,u,d,p,f,h){let m=(v,x)=>[c+Math.cos(v*Cs/48)*x,u+Math.sin(v*Cs/48)*x,d];for(let v=0;v<48;v++)a(h,m(v,p),m(v+1,p),m(v+1,p+f),m(v,p+f))}let s=[];for(let c=0;c<=14;c++){let u=c/14;s.push([1-(1-u)**2,.48+.86*u])}for(let c=0;c<=20;c++){let u=c/20;s.push([1-u*u,4.06+1.52*u])}let n=[[1,0],[1.025,.053,xs],[1.055,.053,$r],[1.084,.12,ba],[1.15,.105,$r],[1.19,.147,ba],[1.235,.063,ba],[1.235,-.15,$r],[1.145,-.22,ba],[1,-.04,$r],[1,0,xs]];for(let c of[-1,1]){let u=([d,p],[f,h])=>[d*c*f,2.89+(p-2.89)*(1+.54*(f-1)),h];for(let d=1;d<s.length;d++){let p=s[d-1],f=s[d],h=u(p,n[0]),m=u(f,n[0]);m[0]&&r(T0,h,m,[0,m[1],0]),h[0]&&r(T0,h,[0,m[1],0],[0,h[1],0]);for(let v=1;v<n.length;v++){let x=n[v-1],g=n[v];a(g[2],u(p,x),u(f,x),u(f,g),u(p,g))}}i($r,c*1.215,2.34,0,.164,2.84),i(ba,c*1.217,2.39,.147,.073,2.34),i(xs,c*1.214,2.4,.222,.019,1.77);for(let d of[1.22,4.1])i(ba,c*1.21,d,.19,.184,.47),i(En,c*1.21,d,.315,.092,.24);for(let d=0;d<3;d++){let p=c*(1.34-.248*d);i($r,p,4.58+.42*d,-.055,.128,.95,c*.31),i(ba,p,4.69+.42*d,.06,.052,.895,c*.302),i(ba,c*(1.05-.28*d),.53-.19*d,-.06,.093,.57,-c*.18)}i($r,c*.46,5.65,-.05,.122,.92,c*.57),i(ba,c*.46,5.65,.065,.063,.937,c*.58)}l(0,5.65,.13,.387,.047,ba),l(0,5.65,.13,.324,.014,xs),i($r,0,5.74,.145,.304,1.076),i(ba,0,5.74,.353,.195,.741),i(En,0,5.74,.46,.147,.343),i(ba,0,.415,.13,.25,.62),i(En,0,.41,.355,.119,.282);for(let c=0;c<16;c++){let u=Cs*c/16;i(ba,.466*Math.cos(u),5.65+.466*Math.sin(u),.129,.022,.046)}let o=new Ot;return o.setAttribute("position",new ye(t,3)),o.setAttribute("coat",new ye(e,1)),o.computeVertexNormals(),o}var Tx=jh,Rx=`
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
    ${xe}
  }`;function Fx(t,e,r){let a=new Le({side:qe,vertexShader:Tx,fragmentShader:Rx,uniforms:{...e,uSky:{value:r}}}),i=new dn(Ax(),a,8),l=new St;for(let s=0;s<i.count;s++){let n=(s+.5)*Cs/i.count;l.makeRotationY(n+Math.PI),l.setPosition(R0*Math.sin(n),0,R0*Math.cos(n)),i.setMatrixAt(s,l)}i.name="Morrow · Eight mirrors",i.frustumCulled=!1,t.add(i)}var Wn=288,On=576,ul={halfWidth:1.29,halfHeight:2.69,face:.052};function Ix(t,e,r,a){let{halfWidth:i,halfHeight:l,face:s}=ul,n=e.x-r.x,o=e.z-r.z,c=a.x*n+a.z*o-s;if(c<=.015)return!1;t.position.copy(e).addScaledVector(a,-2*c),t.rotation.set(0,Math.atan2(-a.x,-a.z),0);let u=n*a.z-o*a.x,d=r.y-e.y;return t.near=c,t.projectionMatrix.makePerspective(u-i,u+i,d+l,d-l,c,t.far,t.coordinateSystem),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),!0}function bo(t,e,r,a){let{halfWidth:i,halfHeight:l,face:s}=ul;for(let u of t.planes){let d=u.normal,p=i*Math.abs(d.x*r.z-d.z*r.x)+l*Math.abs(d.y)+s*Math.abs(d.dot(r));if(u.distanceToPoint(e)<-p)return!1}let n=a.x-e.x,o=a.z-e.z,c=n*r.x+o*r.z;if(Math.abs(c)<=.08)return!1;if(c<0){if(Math.hypot(n,o)<7&&a.y<8.5)return!1;r.negate()}return!0}var Ml=new St,F0=new ud,li=new me,I0=new me;function z1(t,e){let{uInversion:r,uPaneBreak:a}=t.material.uniforms;if(e.position.y<0||r.value>0)return-1;e.updateMatrixWorld(),Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),F0.setFromProjectionMatrix(Ml,e.coordinateSystem);let i=-1,l=1/0;for(let s=0;s<t.count;s++){if(a.value[s]>0||(t.getMatrixAt(s,Ml),li.setFromMatrixPosition(Ml),I0.setFromMatrixColumn(Ml,2),!bo(F0,li,I0,e.position)))continue;li.project(e);let n=li.x*li.x+li.y*li.y;n<l&&(i=s,l=n)}return i}function Dx(t,e,r,a,i={}){let l=(i.hidden??[]).filter(Boolean),s=l.map(()=>!0),n=Wn,o=On,c=1,u=new(i.Target??ad)(n*4,o*2);u.scissorTest=!0;let d=new Ph(50,Wn/On,.01,200);i.coordinateSystem&&(d.coordinateSystem=i.coordinateSystem);let p=new St,f=new St,h=new ud,m=new me,v=new me,{uniforms:x}=e.material;x.uReflections.value=u.texture;let g,w=-1,y=!0,b=0,k=-1,M=new Uint8Array(8),P=new Uint8Array(8),z=[],S=new me,L=new me;function C(_,D){let{mesh:R}=D,I=2.4/Math.max(d.near,5);S.subVectors(m,d.position).multiplyScalar(I).add(m);let j=1.74*(1+I);S.y-=.97*j,f.makeRotationY(d.rotation.y+.5).scale(L.setScalar(j)).setPosition(S),R.setMatrixAt(R.count,f),R.instanceMatrix.needsUpdate=!0,R.count++,D.body&&(D.body.matrix.copy(f),D.body.matrixWorldNeedsUpdate=!0,D.body.visible=!0);let B=D.equipment;if(B){B.visible=!0;for(let O of B.children)O.matrix.copy(f),O.matrixWorldNeedsUpdate=!0}try{_.render(t,d)}finally{D.body&&(D.body.visible=!1),B&&(B.visible=!1),R.count--}}function A(_,D,R,I){return e.getMatrixAt(R,f),m.setFromMatrixPosition(f),v.setFromMatrixColumn(f,2),!bo(h,m,v,D.position)||!Ix(d,D.position,m,v)?!1:(u.viewport.set(R%4*n,Math.floor(R/4)*o,n,o),u.scissor.copy(u.viewport),_.setRenderTarget(u),R===w&&I?C(_,I):_.render(t,d),P[R]=1,!0)}function T(_,D,R){if(R?.pane!==void 0?(g=null,w=R.pane):g!==R?.cast&&(g=R?.cast,w=R?z1(e,D):-1),x.uPaneBreak.value[w]>0&&(w=-1),x.uMemory.value.set(w,w>=0?R?.strength??0:0),x.uInversion.value>=.11)return;let I=x.uPhase?.value??0;Math.abs(I-k)>.25&&(y=!0),k=I,D.updateMatrixWorld(),h.setFromProjectionMatrix(p.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.coordinateSystem),z.length=0;for(let U=0;U<e.count;U++){if(x.uPaneBreak.value[U]>=.11){P[U]=0;continue}e.getMatrixAt(U,f),m.setFromMatrixPosition(f),v.setFromMatrixColumn(f,2),bo(h,m,v,D.position)&&z.push(U)}if(!z.length)return;let j=_.getRenderTarget(),B=_.autoClearColor;_.isWebGPURenderer&&(_.autoClearColor=!1);let O=a.visible,W=r.visible;for(let U=0;U<l.length;U++)s[U]=l[U].visible,l[U].visible=!1;e.visible=r.visible=!1,a.visible=!0;try{if(y){for(let U=0;U<z.length;U++)A(_,D,z[U],R);y=!1}else{let U=c<=.55||i.distant?.(D)?1:2,X=U;M.fill(0),w>=0&&R&&z.includes(w)&&A(_,D,w,R)&&(M[w]=1);for(let F=0;F<z.length;F++){let Z=z[F];!P[Z]&&!M[Z]&&A(_,D,Z,R)&&(M[Z]=1,X>0&&X--)}let K=z.length;for(let F=0;F<K&&X>0;F++){let Z=z[(b+F)%K];M[Z]||A(_,D,Z,R)&&(M[Z]=1,X--)}b=(b+U)%K}}finally{_.isWebGPURenderer&&(_.autoClearColor=B),_.setRenderTarget(j),e.visible=!0,r.visible=W,a.visible=O;for(let U=0;U<l.length;U++)l[U].visible=s[U]}}return T.invalidate=()=>{y=!0,P.fill(0),g=void 0,w=-1},T.setQuality=_=>{let D=Math.max(.45,Math.min(1,_==="low"?.5:_==="medium"?.75:_==="high"?1:Number(_)||1));Math.abs(D-c)<.04||(c=D,n=Math.max(96,Math.round(Wn*c)),o=Math.max(192,Math.round(On*c)),u.setSize(n*4,o*2),y=!0,P.fill(0))},T.dispose=()=>{u.dispose()},T}var yc=Object.entries(cf),vi=4,M1=Math.ceil(yc.length/vi),jx=new Map(yc.map(([t],e)=>[t,e+1])),Bx={ink:19,shade:50,bronze:85,honey:114,gold:152,light:203,ivory:255};function Ex(){if(typeof Path2D>"u")return null;let t=document.createElement("canvas"),e=96;t.width=vi*e,t.height=M1*e;let r=t.getContext("2d");for(let[i,[,l]]of yc.entries()){r.setTransform(1.92,0,0,1.92,i%vi*e+2,Math.floor(i/vi)*e+2);for(let[s,n]of Object.entries(l)){let o=Bx[s];r.fillStyle=`rgb(${o},${o},${o})`,r.fill(new Path2D(n))}}let a=new ec(t);return a.flipY=!1,a}function Wx(){let t=Ex(),e=Array.from({length:Ue},()=>new Wt(0,0,0,0)),r={uCrests:{value:t},uSeals:{value:e}};function a(i){for(let l=0;l<e.length;l++){let s=i?.panes?.[l];if(!s?.move||s.broken||i.stage==="end"){e[l].set(0,0,0,0);continue}let n=i.blades?.theft,o=n?.pane===l&&!n.broken?-.25-.75*Math.min(1,i.blades.time/n.lock):i.fragment?.pane===l?-.25-.75*i.fragment.progress:i.cast?.pane===l&&i.warning?.kind==="predict"?.25+.75*i.warning.progress:0,{move:c}=s,u=Math.min(7,c.hits.length);e[l].set(jx.get(c.weapon)??-1,Math.min(1,s.age/1.05),c.air?-u:u,o)}}return{uniforms:r,update:a,dispose:()=>t?.dispose()}}var Ox=`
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
    vec2 cell = vec2(mod(tile,${vi}.),floor(tile/${vi}.));
    vec2 uv = h * vec2(1.25,-1.25) + .5;
    float crest = texture2D(uCrests,(cell+clamp(uv,.005,.995))/vec2(${vi}.,${M1}.)).r;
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
  }`,$x=`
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
  }`,qx=`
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
  }`,Gx=`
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
    ${xe}
  }`;function Yx(t,e){let r=[],a=[],i=vt(673);for(let n=0;n<180;n++){let o=i()*Math.PI*2,c=i(),u=i();r.push(-.91,0,0,.76,0,0,.22,-.38,0,.22,.41,0,.76,0,0,-.91,0,0);for(let d=0;d<6;d++)a.push(c,o,u,n===104?2:+(n>=104))}for(let n=0;n<3;n++)for(let o=0;o<32;o++){let c=o/32,u=(o+1)/32;r.push(c,-1,0,u,-1,0,c,1,0,c,1,0,u,-1,0,u,1,0);for(let d=0;d<6;d++)a.push(n*.5,n*Math.PI*2/3,0,3)}let l=new Ot;l.setAttribute("position",new ye(r,3)),l.setAttribute("spark",new ye(a,4));let s=new Ae(l,new Le({uniforms:e,vertexShader:qx,fragmentShader:Gx,blending:ga,transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0}));return s.name="Morrow · Mirror passage",s.visible=!1,s.frustumCulled=!1,t.add(s),s}function Nx(t){let{uDoors:e,uTime:r,uExecution:a}=t.material.uniforms,i=new Wt,l=new Wt,s={value:0},n=Yx(t,{uTime:r,uExecution:a,uEntry:{value:i},uExit:{value:l},uFlight:s});function o(d,p,f,h){let{x:m,z:v}=dt(d),x=J.lerp(1,or/Math.hypot(m,v),f);e.value[d].set(f,h),p.set(m*x,2,v*x,Math.abs(h))}function c({stage:d,progress:p,entry:f,exit:h,perfect:m,reversed:v}){let x=J.smoothstep,g=d==="windup",w=d==="miss",y=d==="through",b=d==="exit",k=d==="recover",M=g?x(p,0,.88):w?1-x(p,0,1):1,P=b||k||v&&y?0:y?1-x(p,.12,.85):M,z=k?1-x(p,0,.6):M,S=g||w?.53:d==="rush"?.53+.34*p:d==="clinch"?.87+.13*p:1,L=y?.33+.67*p:b?1-.58*p:k?.42:.33;a.value.set(1,v||d==="rush"&&m?1:0),o(f.pane,i,P,-P*S),o(h.pane,l,z,z*L),y&&i.set(f.x,2,f.z,P*S),s.value=y?p:b||k?1:0,!P&&!z&&(n.visible=!1)}let u=(d,p,f)=>{for(let z of e.value)z.set(0,0);if(a.value.set(0,0),n.visible=!!(d||f)&&!p,f)return c(f);if(!d)return;let{stage:h,progress:m}=d,v=h==="run",x=h==="enter",g=h==="through",w=h==="exit",y=v?J.smoothstep(m,0,.85):1,b=g?1-J.smoothstep(m,.3,1):v||x?1:0,k=h==="land"?1-J.smoothstep(m,0,1):1,M=v?.7:x?.7+.3*m:1-m,P=v?.25:x?.25+.25*m:g?.5+.5*m:w?1-.58*m:.42;o(d.entry,i,y*b,-y*b*M),o(d.exit,l,y*k,y*k*P),s.value=v?0:x?.22*m:g?.22+.62*m:w?.84+.16*m:1};return u.dispose=()=>{n.removeFromParent(),n.geometry.dispose(),n.material.dispose()},u}var Hx=12,Ux=24,Zx=24,S1=2+Hx,wc=S1+Ux,$n=wc+Zx,Xx=`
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
  }`,Kx=`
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
    ${xe}
  }`;function Vx(){let t=[];for(let e=0;e<8;e++){let r=e/8,a=(e+1)/8;for(let i of[-1,1])t.push(r,i,0,a,i,0,r,0,.74,r,0,.74,a,i,0,a,0,.74)}return new ye(t,3)}function Jx(t){let e=new _t;e.setAttribute("position",Vx());let r=vt(4296),a=new lt(new Float32Array($n*4),4);for(let c=0;c<$n;c++)a.setXYZW(c,r(),c*2.39996,r(),Math.floor((c-2)/2));e.setAttribute("shard",a);let{uImage:i,uSky:l}=t.material.uniforms,s={uImage:i,uSky:l,uMark:{value:new me},uGhost:{value:new me},uForward:{value:new Sa},uColor:{value:new me},uPressure:{value:0},uImpact:{value:0},uWake:{value:0},uFloor:{value:0},uFlash:{value:0},uFade:{value:0},uLock:{value:0}},n=new Ae(e,new Le({uniforms:s,vertexShader:Xx,fragmentShader:Kx,depthWrite:!1,transparent:!0,side:qe,forceSinglePass:!0}));n.name="Morrow · Mirror Execution",n.visible=n.frustumCulled=!1,n.renderOrder=4,t.add(n);let o=(c,u)=>{let d=c?.stage,p=d==="rush",f=p||d==="windup",h=d==="clinch",m=d==="recover",v=d==="launch"||d==="exit";if(n.visible=f||!u&&(h||v||m),!n.visible)return;let{mark:x,progress:g,reversed:w,ghost:y}=c,{uPressure:b,uImpact:k,uWake:M,uFloor:P,uFlash:z,uFade:S,uColor:L,uForward:C}=s,A=J.smoothstep;b.value=f?u?.55:p?.56+.44*g:.56*g:-1,k.value=h?g:-1,M.value=v?g:-1,P.value=m?g*2.8:-1;let T=p&&c.perfect;if(z.value=T?1:h?.71*(1-A(g,.04,.45)):0,S.value=f?p?1:A(g,0,.31):m?1-A(P.value,.16,1):h?1-A(g,.34,1):A(g,0,.16)*(1-A(g,.82,1)),!S.value){n.visible=!1;return}e.instanceCount=f&&!y?wc:$n,s.uGhost.value.set(y?.x??0,y?.y??0,y?.z??0),s.uLock.value=f&&c.locked?1:0,s.uMark.value.set(x.x,x.y??0,x.z),w||T?L.value.set(2.7,1.02,.096):f||h?L.value.set(1.98,.064,.031):L.value.set(.23,.68,1.64);let _=f?c.yaw:h?c.leadYaw:d==="launch"?c.launchYaw:c.outYaw;C.value.set(Math.sin(_),Math.cos(_))};return o.dispose=()=>{n.removeFromParent(),e.dispose(),n.material.dispose()},o}var _1=`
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
`;function Qx(){let t=[],e=[],r=[],a=vt(1879),i=[-.48,-2.65],l=[.48,-2.65],s=[-1.11,-2.32],n=[1.11,-2.36],o=[-1.22,1.85],c=[1.22,1.85],u=[-.15,2.65],d=[.15,2.65],p=([g,w],[y,b],k)=>[g+k*(y-g),w+k*(b-w)],f=[-.24,.27],h=[[p(i,l,.76),.36,l,n],[p(n,c,.16),.72],[p(n,c,.52),.19],[p(n,c,.66),.53,c],[d,.16],[p(d,u,.69),.42,u],[o,.79],[p(o,s,.36),.3],[p(o,s,.59),.67],[p(o,s,.76),.17,s,i]],m=h.map(([g,w])=>p(f,g,w));function v(g,w){let y=a(),b=[0,1].map(k=>g.reduce((M,P)=>M+P[k],0)/g.length);for(let k=0;k<g.length;k++){let M=function(_,D,R,I){t.push(..._,D*.052),e.push(...b,y),r.push(R,I,L/C,-S/C)},P=g[k],z=g[(k+1)%g.length],S=z[0]-P[0],L=z[1]-P[1],C=Math.hypot(S,L),A=(S*(b[1]-P[1])-L*(b[0]-P[0]))/C,T=Number(w&&k>0&&k<g.length-2);for(let _ of[1,-1])M(b,_,A,T),M(_>0?P:z,_,0,T),M(_>0?z:P,_,0,T);M(P,1,0,2+T),M(P,-1,0,2+T),M(z,-1,0,2+T),M(z,-1,0,2+T),M(z,1,0,2+T),M(P,1,0,2+T)}}h.forEach(([g,,...w],y)=>{let b=(y+1)%h.length;v([f,m[y],m[b]],!1),v([m[y],g,...w,h[b][0],m[b]],!0)});let x=new Ot;return x.setAttribute("position",new ye(t,3)),x.setAttribute("piece",new ye(e,3)),x.setAttribute("cut",new ye(r,4)),x.computeVertexNormals(),x}var C1=`
  varying vec2 vFracture;
  varying vec3 vPoint;
  varying vec3 vNormal;
  varying vec3 vBevel;
  varying vec2 vCut;
  varying vec3 vTile;
  varying vec4 vGlass;
  varying vec4 vSeal;
  varying float vDoor;
`,eg=`
  ${C1}
  ${_1}
  uniform float uTime, uReduced;
  uniform float uInversion;
  uniform float uPaneBreak[${Ue}];
  uniform vec4 uSeals[${Ue}];
  uniform vec2 uDoors[${Ue}];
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
    vTile = vec3(vec2(.5) + p.xy / vec2(${-2*ul.halfWidth},${2*ul.halfHeight}),id);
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
  }`,tg=`
  ${C1}
  uniform float uTime, uReduced;
  ${Ox}
  ${$x}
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
    vec2 local = (vTile.xy-.5)*vec2(${-2*ul.halfWidth},${2*ul.halfHeight});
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
    ${xe}
  }`;function D0(t,e,r,a){let i=Math.sin(a),l=Math.cos(a);return Math.atan2((t.x-e)*l-(t.z-r)*i,Math.max(.2,(t.x-e)*i+(t.z-r)*l))}function ag(t,e,r){let a=new Float32Array(Ue),i=Wx(t),l=new Sa(-1,0),s,n,o=Array.from({length:Ue},()=>new Sa),c=new Le({vertexShader:eg,fragmentShader:tg,side:qe,uniforms:{...e,...i.uniforms,uCall:{value:l},uBlades:{value:new Wt(-1,-1,-1,0)},uReply:{value:new Sa(-1,0)},uVision:{value:new me(-1,-1,0)},uMemory:{value:new Sa(-1,0)},uSky:{value:r},uReflections:{value:null},uPaneBreak:{value:a},uDoors:{value:o},uReduced:{value:0},uExecution:{value:new Sa}}}),u=new dn(Qx(),c,Ue),d=Nx(u),p=Jx(u),f=new St;function h(y,b,k,M){let P=J.smoothstep(b,.24,.91);for(let z=0;z<Ue;z++){if(a[z]>0)continue;if(s?.pane===z){f.makeRotationY(s.yaw),f.setPosition(s.x,2.86,s.z),u.setMatrixAt(z,f);continue}let S=dt(z),L=Math.sin(Math.PI*J.smoothstep(b,.08+.025*z,.77+.025*z)),C=Math.hypot(S.x,S.z),A=J.lerp(C+L*1.65,or,o[z].x),T=S.x*A/C,_=S.z*A/C,D=S.yaw,R=2.86+L*(1.65+.39*(z%3));if(M){let j=y*.42+z*2.39;R+=.058*Math.sin(j)+.081*Math.sin(z*4.14)+P*.091;let B=k&&Math.hypot(k.x,k.z)<38,O=B?.5*(D0(k,T,_,D)+D0(M.position,T,_,D)):0,W=J.smoothstep(b,.12+z*.067,.48+z*.067),U=(B&&(z===3||z===4)?1:W)*(1-J.smoothstep(b,1.19,1.53)),X=.23*Math.sin(Math.PI*W)*(z%2?1:-1);D+=J.lerp(.22*Math.sin(z*4.73)+.06*Math.sin(j),O,U)+X}D=J.lerp(D,S.yaw,o[z].x),R=J.lerp(R,2.65,o[z].x);let I=n?.lanes.find(j=>j.pane===z&&!j.broken);if(I){let j=I.yaw-D,B=c.uniforms.uReduced.value||J.smoothstep(n.time,0,.45);D+=Math.atan2(Math.sin(j),Math.cos(j))*B}f.makeRotationY(D),f.setPosition(T,R,_),u.setMatrixAt(z,f)}u.instanceMatrix.needsUpdate=!0}h(0,0),u.name="Morrow · Eight mirrors",u.frustumCulled=!1,t.add(u);function m(y,b){if(b===void 0){let k=c.uniforms.uMemory.value.x;b=k>=0&&!a[k]?k:z1(u,y)}return!Number.isInteger(b)||b<0||b>=Ue||a[b]>0?!1:(a[b]=.001,!0)}function v(y,b){for(let k=0;k<Ue;k++)a[k]>0&&a[k]<1&&(a[k]=b?1:Math.min(1,a[k]+y/.88))}function x(y,b=!1,k){let M=y?.arena?.decoy;(k?.pane??-1)<0&&M&&!M.aborted&&!b?c.uniforms.uReply.value.set(M.pane,M.frame/60):c.uniforms.uReply.value.set(k?.pane??-1,k?.age??0),c.uniforms.uReduced.value=+b,n=y?.blades;let P=n?.theft;s=P&&!P.broken?P.site:y?.cast?.site;let z=c.uniforms.uBlades.value;if(n){let[A,T]=n.lanes,_=D=>D&&!D.broken&&n.time<(D.until??D.at)+.15?D.pane:-1;z.set(_(A),_(T),_(P),Math.min(1,n.time))}else z.set(-1,-1,-1,0);l.set(s?.pane??-1,b||!s?1:J.smoothstep(P?n.time/.32:y.fragment?y.cast.index/12:y.warning.progress/.18,0,1));let S=y?.future,L=S?.stage==="preview"&&S.steps[S.index];c.uniforms.uVision.value.set(L?.site?.id??-1,L?.twin?.id??-1,L?Math.min(1,S.progress*8,8*(1-S.progress)):0),i.update(y);let C=y?.stage==="end"?null:y;d(C?.transit,b,C?.execution),p(C?.execution,b)}function g(){a.fill(0),c.uniforms.uMemory.value.set(-1,0),x(null)}function w(){u.removeFromParent(),u.geometry.dispose(),c.dispose(),i.dispose?.(),d.dispose?.(),p.dispose?.()}return{panes:u,pose:h,breakPane:m,advance:v,duelPanes:x,resetPanes:g,dispose:w}}var Pl=2*Math.PI,rg=`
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
    ${xe}
  }`;function ig(t){let e=[],r=[];function a(u,d,p=0){return[Math.cos(u)*d,Math.sin(u)*d,p]}function i(u,d,p,f){e.push(...u,...d,...p),r.push(f,f,f)}function l(u,d,p,f,h,m,v){let x=a(f,u-d,p),g=a(f,u+d,p);for(let w=1;w<=v;w++){let y=f+w*h/v,b=a(y,u-d,p),k=a(y,u+d,p);i(x,g,b,m),i(g,k,b,m),x=b,g=k}}function s(u,d,p,f,h){let m=a(u,d-f*.34,h),v=a(u,d+f,h),x=a(u+p/d,d,h),g=a(u-p/d,d,h),w=a(u,d+f*.18,h+.155);i(g,v,w,1),i(v,x,w,2),i(x,m,w,0),i(m,g,w,3)}let n=[5.12,6.64,8.28][t],o=[12,8,4][t];l(n,.083,0,0,Pl,0,224),l(n+.085,.021,.015,0,Pl,2,224),l(n-.23,.019,0,0,Pl,1,224);for(let u=0;u<o;u++){let d=u*Pl/o,p=Pl/o;l(n+.36,.065,.01,d+.037,p-.074,0,48),l(n+.445,.011,.01,d+.037,p-.074,3,48);let f=96/o;for(let m=0;m<f;m++){let v=d+m*p/f;s(v,n+.16,.034,m%3===0?.19:.095,.03)}let h=t===2?2.55:.85;s(d,n+.4,.27,h,.07),s(d,n+.37,.135,h*.76,.25),s(d+p*.5,n-.23,.097,-.53,.15);for(let m of[-1,1]){s(d+m*.05,n+.44,.052,.42,.07);for(let v=0;v<10;v++){let x=v*.1,g=x+.1,w=z=>d+m*(.061+.16*z),y=z=>n+.45+.64*(1-z)*(1-z),b=a(w(x),y(x),.06),k=a(w(g),y(g),.06),M=a(w(x),y(x)-.047,.06),P=a(w(g),y(g)-.047,.06);i(b,k,M,1),i(M,k,P,1)}}}let c=new Ot;return c.setAttribute("position",new ye(e,3)),c.setAttribute("coat",new ye(r,1)),c}function lg(t,e){let r=new Nt;r.position.set(0,7.15,-32),t.add(r);let a=new Ae(new Mi(36,36),new Le({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vCoord;
      void main(){
        vCoord=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:rg}));a.position.z=-3.3,a.renderOrder=-2,r.add(a);let i=new Le({side:qe,uniforms:e,vertexShader:`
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
        ${xe}
      }`}),l=[0,1,2].map(s=>new Ae(ig(s),i));return r.add(...l),(s,n)=>{l[0].rotation.set(.19+.11*n,.2*Math.sin(s*.12),s*.043+n*.45),l[1].rotation.set(-.19-.21*n,.42*Math.cos(s*.11),-s*.021-n*.52),l[2].rotation.set(0,.035*Math.sin(s*.087),.019*Math.sin(s*.24)),r.position.y=7.15+n*.55}}var sg=`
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
    ${xe}
  }`;function ng(t,e){let r=new Ae(new rc(2,2,2),new Le({vertexShader:Ku.vertexShader,fragmentShader:sg,uniforms:e,side:od,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=2,t.add(r)}var Rr=[-1,1],j0=Math.PI*2,pa=0,pt=1,za=2,zt=3,Zr=4,Ni=5,og=6;function cg(t,e){let r=[],a=[],i=[];function l(u,d,p,f,h,m=1){let v=r.length/3;r.push(...d,...p,...f),a.push(-1,0,u,m,1,0,u,m,h?1:0,1,u,m),i.push(v,v+1,v+2),h&&(r.push(...h),a.push(-1,1,u,m),i.push(v,v+2,v+3))}function s(u,d,p,f){function h(v){let x=j0*(v+.5)/p,g=Math.cos(x),w=Math.sin(x);return f.map(([y,b])=>[u+b*g,y,d+b*w])}let m=h(0);for(let v=1;v<=p;v++){let x=h(v);for(let g=1;g<f.length;g++){let[,w,y,b]=f[g];w?f[g-1][1]?l(y,m[g-1],x[g-1],x[g],m[g],b):l(y,m[g],x[g],x[g-1]):l(y,m[g-1],x[g-1],x[g])}m=x}}function n(u,d,p){let f=p(0);for(let h=1;h<=d;h++){let m=p(h/d);for(let v=0;v<3;v++){let x=(v+1)%3;l(u,f[v],m[v],m[x],f[x])}f=m}}function o(u,d,p,f,h,m,v,x=0){n(u,v,g=>{let w=j0*g,y=(k,M)=>[d+k*Math.cos(w),p+k*Math.sin(w),f+M],b=h+x*Math.cos(6*w);return[y(b-m,0),y(b+m,0),y(b,1.7*m)]})}t({shaft:s,rib:n,face:l,ring:o});let c=new _t;return c.setAttribute("position",new ye(r,3)),c.setAttribute("surface",new ye(a,4)),c.setAttribute("station",new lt(new Float32Array(e),4)),c.instanceCount=e.length/4,c.setIndex(i),c}function ug({shaft:t,rib:e}){t(0,0,8,[[-42,0],[-30,.66,pa],[-29,.87,pt],[-26,1.02,zt],[-8,1.42,za,4],[-7.6,1.68,pt],[-6.4,1.45,pa],[-2.2,1.72,za],[-1.8,2.16,pa],[-1.68,2.25,Zr],[-.62,2.47,pa],[-.42,2.56,pt],[-.12,2.56,zt]]);for(let r of Rr){t(r*3.69,0,6,[[-23,0],[-12,.42,zt],[-11,.59,pt],[-2,.47,za,3],[-1.75,.65,pt],[-.44,.49,pa],[.04,.52,Zr],[.23,.57,pt],[1.95,.36,za],[2.1,.47,pt],[5.63,.08,zt],[6.01,.12,pt],[7.15,0,Zr]]);for(let a of Rr)e(pa,6,i=>{let l=r*(1.39+i*i*2.28),s=-10+8.4*i,n=a*(1.1-.88*i);return[[l,s,n-.21],[l,s,n+.21],[l+.55*r,s-.69,n]]}),t(r*1.37,1.38*a,4,[[-31,0],[-22,.28,pt],[-6,.34,zt],[-2.2,.52,za],[-.37,.69,pt]]),e(pt,6,i=>{let l=-5.2+4.7*i,s=a*(.6+1.38*i*i);return[[r*1.56,l,s],[r*1.85,l,s],[r*1.74,l+.2,s-a*.26]]})}}function dg({shaft:t,rib:e,ring:r}){for(let a of Rr){for(let l of Rr){for(let[s,n,o,c,u]of[[pa,6.67,4.98,.46,0],[zt,6.25,4.6,.15,.2],[Ni,6.06,4.42,.049,.26],[pt,5.69,4.13,.067,.1]])e(s,13,d=>{let p=a*o*(1-d*d),f=l*n*d,h=(m,v)=>[p+a*m*(1-d),f+l*m*d,u+v];return[h(c,-c),h(-c,-c),h(0,c)]});for(let s of[.2,.37,.54,.71]){let n=4.39*(1-s*s),o=6.03*s;e(zt,1,c=>{let u=1+.19*c;return[[a*n*u,l*o*u,.19],[a*(n+.11)*u,l*(o-.09)*u,.1],[a*n*u,l*o*u,-.15]]})}}let i=6.39*a;r(zt,0,i,.38,.67,.066,36),r(Ni,0,i,.39,.39,.036,48,.19),r(Zr,0,i,.43,.14,.027,18),t(0,.04,5,[[a*6.87,.31],[a*7.69,.23,pt],[a*9.86,0,zt]]),t(a*4.52,.33,5,[[-1.38,0],[-.26,.27,zt],[0,.42,Ni],[.26,.27,Ni],[1.38,0,zt]])}}function pg({face:t,shaft:e,rib:r,ring:a}){t(og,[-1.18,-2.69,0],[1.18,-2.69,0],[1.18,2.69,0],[-1.18,2.69,0]);for(let i of Rr){for(let[l,s,n,o]of[[pa,1.3,.09,-.04],[zt,1.24,.058,.04],[Ni,1.15,.026,.065]]){r(l,1,c=>[[i*(s-n),c*3.4-1.7,o],[i*(s+n),c*3.4-1.7,o],[i*s,c*3.4-1.7,o+n*2]]);for(let c of Rr)r(l,8,u=>{let d=1.7+s*u*.84,p=i*s*(1-u*u);return[[p-i*n*(1-u),c*(d-u*n),o],[p+i*n*(1-u),c*(d+u*n),o],[p,c*d,o+2*n]]})}e(i*1.46,0,5,[[-3.68,0],[-2,.14,zt],[-1.76,.23,pt],[1.76,.13,za,3],[1.95,.25,pt],[3.36,.04,zt],[5.38,.023,pt]]),a(zt,0,i*2.94,0,.38,.058,28),a(Ni,0,i*2.94,.03,.19,.048,16)}}function fg({shaft:t,rib:e,ring:r}){t(0,0,24,[[-59,0],[-38,2.7,zt],[-36,3.45,pt],[-26,4.1,za,2],[-25,5,pa],[-10,5.49,za,3],[-7.4,7.3,pa],[-3.05,8.42,za],[-2.86,9.03,pt],[-1.53,9.54,zt],[-1.37,9.66,Zr],[-.65,9.91,pa],[-.14,10,pt]]);for(let a of Rr){t(a*12.8,0,8,[[-37,0],[-17,1.6,zt],[-16,2.2,pt],[-3,1.83,za,3],[-2,2.36,pa],[-1.75,2.4,Zr],[1.3,1.72,zt],[9,1.64,za,2],[10,1.96,pt],[15,1.36,za],[15.25,1.66,zt],[22,.39,zt],[22.62,.64,pt],[32,0,Zr]]);for(let i of Rr)t(a*11.66,2.3*i,6,[[-23,0],[-6,.81,zt],[4,.67,za,3],[4.32,.91,pt],[9.4,.29,pa],[12.64,0,pt]]),e(zt,9,l=>{let s=a*(4.62+7.81*l*l),n=-29+25*l;return[[s,n,i*1.77],[s,n,i*2.64],[s+a*1.55,n-1,i*1.94]]}),e(i<0?pt:pa,12,l=>{let s=a*12.8*(1-l*l),n=6.4+(14.14+i*1.25)*l;return[[s,n,-.68],[s,n,.68],[s+a*.9*(1-l),n+l*1.63,0]]})}r(pt,0,20.9,1,2,.14,48),r(Zr,0,20.9,1,1.12,.052,72,.68),r(zt,0,20.9,1,.36,.09,28)}var L1=`
  uniform vec4 uTrack;
  uniform vec2 uSignal;
  uniform vec3 uRunner;
  varying vec4 vSurface;
  varying vec3 vWorld;
  varying float vFire;
`,hg=`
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
  }`,mg=`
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
    ${xe}
  }`;function vg(t,e){let r=new Nt;r.name="Morrow | Pursuit",r.visible=!1,t.add(r);let a={uTrack:{value:new Wt},uSignal:{value:new Sa},uRunner:{value:new me},uSky:{value:e}};function i(u,d,p,f){let h=new Le({vertexShader:hg,fragmentShader:mg,uniforms:a,defines:{[d]:1},side:qe}),m=new Ae(cg(p,f),h);return m.name=u,m.frustumCulled=!1,r.add(m),m}let l=i("Hanging towers","TOWER",ug,[-6,15,1.5,-.3,-6,21,1.5,.4,-6,34.5,1.75,-.5,-6,41.5,1.75,.67,-6,48.5,1.75,.03,-6,65.5,1.75,.34,-6,72.5,1.75,-.57]),s=i("Turning vault","ARCH",dg,[6,13,.18,.14,6,22,.21,.49,6,35,.24,.91,6,44,-.27,.44,6,59,-.24,.18,6,75,-.2,.53]),n=[];for(let[u,d]of[[18,0],[29,1],[39,0],[52,-1],[67,1]])for(let p of Rr)n.push(6+3.25*p,u,p,d===p?1:.72);let o=i("Suspended glass","PORTAL",pg,n);i("Suspended crossing","DAIS",fg,[0,99,0,0]);let c=(u,d)=>{if(r.visible=u?.tier==="hard"&&u.reveal>0&&u.launch<.38&&!u.drop,!r.visible)return;let{d:p,front:f,clock:h,reveal:m,player:v}=u;l.visible=p<92,s.visible=o.visible=p<95,a.uTrack.value.set(p,f,d?0:h,m),a.uSignal.value.set(u.cut?.at??-1,+!d),a.uRunner.value.set(v.x,v.y+1,v.z)};return c.dispose=()=>{r.removeFromParent();for(let u of r.children)u.geometry?.dispose?.(),u.material?.dispose?.()},c}function xg(){let t=vt(71809),e=[],r=[],a=[];function i(n,o,c,u,d,p,f){e.push(n,o,c),r.push(u,d,p,f)}function l(n,o,c,u,d){for(let p=0;p<=d;p++){let f=e.length/3;for(let h of[-1,1])i(h,0,0,c+u*p/d,n,o,0);p&&a.push(f-2,f-1,f,f,f-1,f+1)}}l(1,0,0,Math.PI*2,144);for(let n of[-1,1]){l(n,1,-1.3,2.73,88),l(n,2,-1.48,2.41,76);for(let o=0;o<88;o++){let c=o<23,u=c?(o-11)*.115:t()*2.8-1.4,d=t(),p=c?(o%4===3?1.6:.63)+.27*d:.025+.22*d**3,f=c?.085+.084*d:p*.21,h=e.length/3,m=(v,x,g)=>i(v,x,g,u,n,c?3:4,d);m(-p*.79,0,0),m(p*1.21,0,0),m(-p*.43,f,0),m(-p*.33,0,f*.82),m(-p*.32,-f,0),m(-p*.38,0,-f*.82);for(let v=0;v<4;v++){let x=h+2+v,g=h+2+(v+1)%4;a.push(h,x,g,h+1,g,x)}}}let s=new Ot;return s.setAttribute("position",new ye(e,3)),s.setAttribute("orbit",new ye(r,4)),s.setIndex(a),s}var gg=Bh,yg=`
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
    ${xe}
  }`;function wg(t){let e={value:new me},r={value:0},a=new Ae(xg(),new Le({uniforms:{uRunner:e,uFlight:r},vertexShader:gg,fragmentShader:yg,side:qe,transparent:!0,depthWrite:!1,forceSinglePass:!0}));a.name="Morrow | Takeoff",a.frustumCulled=a.visible=!1,t.add(a);let i=(l,s)=>{if(!l||l.stage!=="launch"||s){a.visible=!1;return}let{x:n,y:o,z:c}=l.player;a.visible||a.position.set(n,0,194-l.takeoff),a.visible=!0,r.value=l.launch,e.value.set(n,o,c).sub(a.position)};return i.dispose=()=>{a.removeFromParent(),a.geometry.dispose(),a.material.dispose()},i}function kg(){let t=vt(83041),e=[],r=[],a=[],i=29,l=Array.from({length:i},(c,u)=>(u+t()*.67)*2*Math.PI/i);function s(c,u,d){let p=t(),f=(c[0]+u[0]+d[0])/3,h=(c[1]+u[1]+d[1])/3;for(let m of[c,u,d])e.push(...m,0),r.push(f,h,p);a.push(1,0,0,0,1,0,0,0,1)}let n;for(let c of[.06,.22,.52,.95,1.65,2.6]){let u=l.map(d=>{let p=c*(.81+.38*t()),f=d+.058*(t()-.5);return[p*Math.cos(f),p*Math.sin(f)]});if(n)for(let d=0;d<i;d++){let p=(d+1)%i;s(n[d],u[d],u[p]),s(n[d],u[p],n[p])}n=u}let o=new Ot;return o.setAttribute("position",new ye(e,3)),o.setAttribute("center",new ye(r,3)),o.setAttribute("bary",new ye(a,3)),o}var bg=`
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
  }`,zg=`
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
    ${xe}
  }`;function Mg(t){let e={value:0},r=new Ae(kg(),new Le({vertexShader:bg,fragmentShader:zg,uniforms:{uAge:e},side:qe,transparent:!0,depthWrite:!1}));r.material.forceSinglePass=!0,r.frustumCulled=!1,r.position.set(0,3.6,131),r.scale.setScalar(19),r.visible=!1,t.add(r);let a=(i,l)=>{r.visible=!l&&i?.shattered>0&&i.shattered<1.68,r.visible&&(r.position.z=194-(i.tier==="hard"?-12:63),e.value=i.shattered)};return a.dispose=()=>{r.removeFromParent(),r.geometry.dispose(),r.material.dispose()},a}var Js=40,A1=100,Ll=8*Js,Ls=3*A1,xi=[-1,1],rr=0,ua=1,sr=2,Ma=3,kc=4,gs=5;function Pg(t,e){let r=[],a=[],i=[];function l(c,u,d,p,f,h=1){let m=r.length/3;c===sr&&(h+=m*.618033%.99),r.push(...u,...d,...p),a.push(-1,0,c,h,1,0,c,h,f?1:0,1,c,h),i.push(m,m+1,m+2),f&&(r.push(...f),a.push(-1,1,c,h),i.push(m,m+2,m+3))}function s(c,u,d,p){let f=(h,[m,v])=>{let x=(h+.5)*Math.PI*2/d;return[c+Math.cos(x)*v,m,u+Math.sin(x)*v]};for(let h=0;h<d;h++)for(let m=1;m<p.length;m++){let v=p[m],x=p[m-1],g=f(h,x),w=f(h+1,x),y=f(h+1,v),b=f(h,v);v[1]?x[1]?l(v[2],g,w,y,b,v[3]):l(v[2],y,b,g):l(v[2],g,w,y)}}function n(c,u,d=rr){let p=u(0);for(let f=1;f<=c;f++){let h=u(f/c);for(let m=0;m<h.length;m++){let v=(m+1)%h.length;l(d,p[m],h[m],h[v],p[v])}p=h}}t({shaft:s,rib:n,face:l});let o=new _t;return o.setAttribute("position",new ye(r,3)),o.setAttribute("surface",new ye(a,4)),o.setAttribute("path",new lt(new Float32Array(e),4)),o.instanceCount=e.length/4,o.setIndex(i),o}function Sg({shaft:t,rib:e}){t(0,0,8,[[-66,0],[-47,2.1,Ma],[-44,2.5,ua],[-27,3.1,sr,3],[-26,3.6,rr],[-25.6,3.6,ua],[-24,2.9,rr],[-7,2.8,sr,2],[-6.5,3.4,ua],[-5.4,2.4,rr],[4,2.1,sr],[4.4,2.5,ua],[15,.68,Ma],[15.5,.91,kc],[26,0,Ma]]);for(let r of xi){for(let a of xi)t(r*1.95,a*1.95,4,[[-27,.61],[-6,.57,rr],[-5,.83,ua],[1,.46,sr],[10,0,Ma]]);for(let a of[!1,!0])e(a?6:10,i=>{let l=r*(1+(Js*.5-1)*i*i),s=-26+(a?22:28)*i,n=a?.24:1.32;return[[-n,s,l],[n,s,l],[0,s+n*1.9,l-r*n*(1-i)]]},a?ua:rr);t(0,11*r,4,[[-9,0],[-6,.38,ua],[.6,.28,rr],[5,0,Ma]])}for(let r of xi)e(6,a=>{let i=1+a*14,l=-3-25*a*a;return[[i,l,r*1.5-.55],[i,l,r*1.5+.55],[i+1,l+1.1,r*1.5]]});t(15,0,5,[[-55,0],[-29,2.8,Ma],[-26,2.8,ua],[-12,1.4,sr,2],[-1,0,Ma]])}function _g({shaft:t}){t(0,0,6,[[-46,0],[-28,3.2,Ma],[-23,3.7,ua],[1,3,sr,4],[2,3.5,rr],[3,2.4,ua],[14,.6,Ma],[21,0,kc]]),t(-2.4,2.4,4,[[-26,1.35],[-7,1,sr,3],[7,0,Ma]])}function Cg({shaft:t,rib:e}){for(let r of xi){t(33*r,0,8,[[-72,0],[-39,4.8,Ma],[-38,5.4,ua],[-35,4.6,rr],[17,4.1,sr,5],[18,5,ua],[35,2.5,sr,2],[61,0,Ma]]);for(let a of xi){for(let i of[!1,!0])e(16,l=>{let s=r*33*(1-l*l),n=a*((i?46:37)*l-2),o=i?1.9:.4;return[[s,n,-o],[s,n,o],[s+r*o*(1-l),n+a*o*1.65,0]]},i?rr:kc);for(let i of[14,19,24,29]){let l=Math.sqrt(1-i/33)*37-3;t(r*i,0,4,[[a*l,.42],[a*(l+8),.52,ua],[a*(l+16),0,Ma]])}}}for(let r of xi)for(let a of[4.8,4,3,1.6])e(28,i=>{let l=i*Math.PI*2,s=Math.cos(l),n=Math.sin(l),o=a===4?3+1.5*Math.cos(7*l):a===3?3-1.5*Math.cos(7*l):a;return[[s*o,n*o+39*r,-.13],[s*o,n*o+39*r,.13],[s*(o+.2),n*(o+.2)+39*r,0]]},ua)}function Lg({face:t}){let e=[-.55,-.5,0],r=[.27,-1,.15],a=[.26,1,0],i=[0,.4,.39];t(gs,e,r,a),t(gs,e,a,i),t(gs,e,i,r),t(gs,r,i,a)}var Ag=`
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
      const vec2 span = vec2(${Ls}.0,${Ll}.0);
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
  }`,Tg=`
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
    ${xe}
  }`;function Rg(t,e){let r=new Nt;r.name="Morrow | Vault",r.visible=!1;let a={uTravel:{value:new me},uRoll:{value:new Sa(1,0)},uTime:{value:0},uPhase:{value:0},uLight:{value:0},uRetreat:{value:0}},i=vt(729703),l=[],s=[],n=[];for(let c of xi){for(let u of[-1,0,1])for(let d=0;d<Ll/Js;d++)l.push(24*c,u*A1-2,d*Js+7,1);for(let u=0;u<96;u++){let d=36+i()**1.55*72,p=(.55+i()*1.2)*(i()<.32?-1:1);s.push(d*c,i()*Ls,i()*Ll,p)}for(let u=0;u<232;u++)n.push(c*(23+i()*16),i()*Ls,i()*Ll,.04+i()**5*.85)}function o(c,u,d,p={}){let f=e?.(a,p,Ls,Ll)??new Le({vertexShader:Ag,fragmentShader:Tg,uniforms:a,defines:p,side:qe}),h=new Ae(Pg(u,d),f);h.name=c,h.frustumCulled=!1,r.add(h)}return o("Flying buttresses",Sg,l),o("Suspended city",_g,s),o("Axial rose",Cg,[0,0,-82,1,0,0,93,1],{PORTAL:1}),o("Falling stone",Lg,n,{DEBRIS:1}),t.add(r),{root:r,update({x:c=0,z:u=0,drop:d=0,twist:p=0,light:f=1,phase:h=0,time:m=0,reduced:v=!1,retreat:x=0}){r.visible=f>0,a.uLight.value=f,a.uRetreat.value=v?0:x,a.uPhase.value=h,a.uTime.value=v?0:m,a.uTravel.value.set(Math.max(-1,Math.min(1,c)),u,d),a.uRoll.value.set(Math.cos(p),Math.sin(p))},dispose(){r.removeFromParent();for(let c of r.children)c.geometry.dispose(),c.material.dispose()}}}function Fg(){let t=vt(36151),e=[],r=[],a=[],i=[],l=[[1,0],[0,1],[0,0]];function s(o,c,u,d,p){let f=Math.PI*2/o;for(let h=0;h<o;++h){let m=function(y,b,k){let M=(y[0]+b[0]+k[0])/3,P=(y[1]+b[1]+k[1])/3,z=t();[y,b,k].forEach(([S,L],C)=>{e.push(S,L,0),r.push(M,P,z,c),a.push(S*g-L*x,S*x+L*g),i.push(...l[C])})},v=f*h,x=Math.cos(v),g=Math.sin(v),w;for(let y=0;y<u.length;y++){let b=[];for(let k=0;k<=d;k++){let M=k>0&&k<d,P=M?(t()-.5)*.72:0,z=v+(f-p)*((k+P)/d-.5),S=u[y]+(M&&y&&y+1<u.length?(t()-.5)*.073:0);if(b.push([S*Math.cos(z),S*Math.sin(z)]),!k||!w)continue;let[L,C]=[w[k-1],w[k]],[A,T]=[b[k-1],b[k]];t()<.5?(u[y-1]&&m(L,C,T),m(L,T,A)):(u[y-1]&&m(L,C,A),m(C,T,A))}w=b}}}s(12,0,[0,.195,.32,.49,.7,.86,1.015],5,0),s(24,1,[1.044,1.128,1.215],4,.016),s(24,2,[1.247,1.392,1.64],3,.008);let n=new Ot;return n.setAttribute("position",new ye(e,3)),n.setAttribute("cut",new ye(r,4)),n.setAttribute("petal",new ye(a,2)),n.setAttribute("edge",new ye(i,2)),n}var Ig=Eh,Dg=`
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
    ${xe}
  }`;function jg(t,e){let r={uTime:{value:0},uAge:{value:-1},uMotion:{value:1},uArmed:{value:0},uFade:{value:0}},a=e?.(r)??new Le({uniforms:r,vertexShader:Ig,fragmentShader:Dg,side:qe,transparent:!0,depthWrite:!1});a.forceSinglePass=!0;let i=new Ae(Fg(),a);i.name="Morrow descent mirror",i.rotation.x=-Math.PI/2,i.scale.setScalar(8.5),i.frustumCulled=!1,i.visible=!1,t.add(i);let l=0;function s(o,c,u,d,p,f){if(i.visible=c!=null&&c<45&&c>-12&&d<.75,!i.visible){l=0;return}if(d<0)l=c;else if(l>0){let x=Math.min(.16,l*.014);c+=l*(1-J.smoothstep(d,0,x)),d=Math.max(0,d-x*.82)}i.position.set(o.x,o.y-c,o.z-.45*c),r.uTime.value=f?0:p,r.uMotion.value=f?0:1,r.uArmed.value=u||d>=0?1:0,r.uAge.value=d;let h=1-J.smoothstep(c,35,45),m=J.smoothstep(c,-11,-2),v=1-J.smoothstep(d,.02,f?.17:.66);r.uFade.value=h*m*v}function n(){i.removeFromParent(),i.geometry.dispose(),a.dispose()}return{update:s,dispose:n}}function B0(t=!1){let e=[],r=[],a=[],i=vt(9921);function l(n,o,c,u,d){let p=(n[0]+o[0]+c[0])/3,f=(n[1]+o[1]+c[1])/3,h=i();for(let m of[n,o,c])e.push(m[0],m[1]-194,0),r.push(p,f,h),a.push(u,d)}if(t)for(let[n,o,c]of[[-73,0,0],[0,24,-1],[31,52,-1],[62,88,-1],[0,88,1],[88,128,0]]){let u;for(let d=n;d<=o;d++){let p=c?cc(d):0,f=c?kd(d):bd(d),h=c?c*Math.max(0,p-f):-f,m=c?c*(p+f):f,v=[],x=c?5:10;for(let g=0;g<=x;g++){let w=(g+(g&&g<x?.3*(i()-.5):0))/x;if(v.push([h+(m-h)*w,d]),!u||!g)continue;let y=[u[g-1],u[g],v[g],v[g-1]],b=[y.reduce((k,M)=>k+M[0]*.25,0),d-.7+.4*i()];for(let k=0;k<4;k++)l(y[k],y[(k+1)%4],b,n,o)}u=v}}else for(let[n,o]of cr){let c;for(let u=n;u<=o;u++){let d=[];for(let p=0;p<=5;p++){let f=Md(u),h=p===0||p===5||p===2||p===3,m=p<3?-1:1,v=[f,(f+st.inner)*.5,st.inner,st.inner,(f+st.inner)*.5,f][p],x=u===st.from||u===st.to||u===n||u===o;if(d.push([m*v+(h?0:(i()-.5)*.46),u+(x||h?0:(i()-.5)*.58)]),c&&p){let g=[c[p-1],c[p],d[p],d[p-1]],w=[g.reduce((y,b)=>y+b[0]*.25,0)+(i()-.5)*.18,u-.64+i()*.28];for(let y=0;y<4;y++)l(g[y],g[(y+1)%4],w,n,o)}}c=d}}let s=new Ot;return s.setAttribute("position",new ye(e,3)),s.setAttribute("pivot",new ye(r,3)),s.setAttribute("panel",new ye(a,2)),s}var T1=`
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
`,E0=`
  ${T1}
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
    if (uHunt.x<.5 && pivot.y > ${st.from}. && pivot.y < ${st.to}. && abs(pivot.x) < ${st.inner}) {
      float split = uRoad.x-73.-.27*(pivot.y-${st.from}.)+seed;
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
  }`,W0=`
  ${T1}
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
    if (uHunt.x<.5 && vRoad.y > ${st.from-6}. && vRoad.y < ${st.to+6}.) {
      float x = abs(vRoad.x);
      float ends = max(${st.from}.-vRoad.y,vRoad.y-${st.to}.);
      float seam = abs(max(ends,${st.inner}-x));
      float rim = exp(-seam*7.)*(1.-smoothstep(1.1,1.55,x));
      float tear = crack(vec2(vRoad.x,mod(vRoad.y,5.)-2.5),6.);
      float trace = abs(x-2.2+.21*sin(vRoad.y*.8));
      float arrow = exp(-abs(vRoad.y-86.1+.96*abs(x-2.2))*14.);
      float tip = arrow*(1.-smoothstep(.47,.81,abs(x-2.2)));
      float glint = exp(-trace*3.)*exp(-abs(vRoad.y-uRoad.x-5.)*.75);
      c += smoothstep(71.,79.,uRoad.x)*mix(cold,warm,.71)*(tip*2.6+rim*(.32+1.6*tear)+.27*glint);
    }
    if (vRoad.y > ${Ea-3}.) {
      vec2 q = vRoad-vec2(0.,${Ea+4}.);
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
    ${xe}
  }`;function Bg(t,e,r,a,i){let l=new Nt;t.add(l);let s={value:0},n={uPlayer:r.uPlayer,uCracks:a.floor.material.uniforms.uCracks,uSky:{value:i},uBreach:{value:new me},uHunt:{value:new Wt},uRoad:{value:new me},uRace:{value:new me},uSlash:{value:new Wt}},o=c(l);function c(x){let g=new Ae(B0(),new Le({vertexShader:E0,fragmentShader:W0,uniforms:{...n,textureMatrix:{value:new St}},defines:{STATIC_MIRROR:1},side:qe}));return g.rotation.x=-Math.PI/2,g.position.y=Ke,x.add(g),g}let u={vertexShader:E0,fragmentShader:W0,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:new St}}},d=dc(o,{shader:u,uniforms:n,clock:s,rate:1,width:1152,height:1152,clipBias:3e-4})(!!e.extensions.has("EXT_color_buffer_float"));d.material.side=qe,d.renderOrder=-2;let p=o.geometry,f,h={value:0},m=new Ae(new rc(2.55,.075,80),new Le({uniforms:{uSky:{value:i},uRoad:n.uRoad,uGallery:h},vertexShader:`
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
        gl_FragColor=vec4(c*.28+vec3(.009,.017,.029)*(.6+f),.86*max(uGallery,uRoad.z)*(1.-smoothstep(${Ea-8}.,${Ea}.,uRoad.x)));
        ${xe}
      }`,transparent:!0,depthWrite:!1}));m.position.set(-4.35,5.69,94),l.add(m);let v=(x,g)=>{if(l.visible=!!x&&x.drop===0&&x.launch<.35,!l.visible)return;s.value++;let w=x.tier==="hard";d.geometry=w?f??=B0(!0):p,h.value=w&&x.opening&&!x.opening.done?x.opening.boss.opacity:0,m.visible=w?x.d<-35:x.reveal>0&&x.d<Ea,m.position.set(w?-2.35:-4.35,w?5.29:5.69,194-(w?-39:100));let y=x.cut??x.threat,b=x.threat?x.threat.remaining/1.36:y?(y.at-x.d)/10:0;n.uHunt.value.set(+w,x.radius??15,b,g?0:x.clock),n.uBreach.value.set(x.breach?.x??0,x.breach?.d??-100,x.breach?x.clock-x.breach.at:0),w?n.uSlash.value.set(y?.x??0,y&&!y.resolved?y.at:-100,x.threat?1.47:1.55,0):n.uSlash.value.set(y?.x??0,y?.at??-20,y?.returnX??0,y?.returnX!=null?y.at+6:-20),n.uRoad.value.set(x.d,x.front,x.reveal),n.uRace.value.set((w?-26:49)-14*x.shattered,x.shattered<0?0:1-E(x.shattered,.6,1.6),+g)};return v.dispose=()=>{l.removeFromParent(),d!==o&&(d.dispose?.(),d.material?.dispose?.()),o.material.dispose(),p.dispose(),f?.dispose(),m.geometry.dispose(),m.material.dispose()},v}var Eg=`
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
  }`,Wg=`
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
    ${xe}
  }`;function Og(t,e,r,a){let i=vt(33163),l=[];for(let f=0;f<1080;f++)l.push(i()*Math.PI*2,15+i()**2*25,i(),i());let s=new _t,n=[-.94,-.41,0],o=[.6,-.78,0],c=[.21,1,0],u=[.15,0,.85];s.setAttribute("position",new ye([...n,...o,...c,...n,...c,...u,...n,...u,...o,...o,...u,...c],3)),s.setAttribute("path",new lt(new Float32Array(l),4)),s.instanceCount=l.length/4;let d=new Ae(s,a??new Le({vertexShader:Eg,fragmentShader:Wg,side:qe,uniforms:{...e,uSky:{value:r}}}));d.name="Inverted glass",d.frustumCulled=!1,d.visible=!1,t.add(d);let p=(f,h=0)=>{d.visible=e.uInversion.value>.02&&h<1};return p.dispose=()=>{d.removeFromParent(),s.dispose(),d.material.dispose()},p}function O0(t,e){t.value.set(e?.x??100,e?.y??0,e?.z??100)}function $g(t){t.environmentIntensity=.63;let e=new no(16764296,3.6);e.position.set(-9,14,-17);let r=new no(13100543,2.6);r.position.set(4,8,9),t.add(e,r,new cd(11198463,6258324,1.3))}function $0(t){t&&(t.removeFromParent(),t.traverse(e=>{e.isReflector&&e.dispose?.(),e.geometry?.dispose?.(),Array.isArray(e.material)?e.material.forEach(r=>r?.dispose?.()):e.material?.dispose?.()}))}function qg(t,e,r,a={}){let i=new Nt,l={uTransit:{value:new Wt(0,0,0,-1)},uDuel:{value:new Wt(0,0,1,0)},uHorizon:{value:0},uShadow:{value:0},uTime:{value:0},uPhase:{value:0},uBreak:{value:0},uInversion:{value:0},uRoll:{value:new Sh},uStrike:{value:new Sa},uNoise:{value:Pf()},uSource:{value:new me(0,4.4,-17)},uPlayer:{value:new me(100,0,100)},uImage:{value:new me(100,0,100)}},s;r?E3(i,l):(ng(i,l),A3(i,l),s=lg(i,l),s(0,0));let n=rx(i,l,r),o=K3(i,l,r),c=qc(e,i,256);t.environment=c.texture,t.add(i);let u=r?W3(t,l.uSource.value):$g(t),d=r&&ag(t,l,c.texture);r||Fx(t,l,c.texture);let p=r?Og(t,l,c.texture):x3(t,l,c.texture),f=!1,h=r&&nx(t,l,c.texture),m=new Nt,v=r?Wm(m,l,Ke):null,x=Lx(t,e,l,c.texture,r),g=x.floor.material.uniforms.uCracks,w=r&&fx(t,l,g);function y(Y,q,G){r&&(d.duelPanes(Y,q,G),f=!!Y?.future,h(Y?.future,q),w(Y?.future,q))}r&&t.add(m);let b=r&&Rg(m),k=r&&Dx(t,d.panes,x.floor,x.backing,{hidden:[n,b?.root]}),M=i.getObjectByName("Mirror cloister"),P=new me,z={x:0,y:0,z:0},S={x:0,z:0,drop:0,twist:0,retreat:0,light:0,time:0,phase:0,reduced:!1},L=!1,C,A,T,_,D,R,I=0,j=0,B=null,O={cleared:!0};function W(){C&&(C.dispose?.(),C=null),T&&(T.dispose?.(),T=null),A&&(A.dispose?.(),A=null),_&&(_.dispose?.(),_=null),D&&(D.dispose?.(),D=null),R&&(R.dispose?.(),R=null)}function U(Y){if(Y==null)return;let q=typeof Y=="string"?Y:Y<=.55?"low":Y<=.82?"medium":"high";x.setQuality?.(q),k?.setQuality?.(q)}a?.quality&&U(a.quality);function X(){let Y=qc(e,i,256),q=c;c=Y,t.environment=c.texture,t.traverse(G=>{let V=G.material?.uniforms?.uSky;V&&V.value===q.texture&&(V.value=c.texture)}),q.dispose(),k?.invalidate?.()}function K(Y=0,q=!1,G,V=0){l.uHorizon.value=V;let se=J.clamp(Y,0,1),re=q?0:se,H=1-.977*E(re,.27,.84);l.uDuel.value.set(se,re,H,E(se,.45,.99)),v?.(G,q)}function F(Y){if(Y&&(B=Y),C)return;C=av(m,e,l,x,c.texture,b);let q=Y??B;q&&e.compileAsync&&e.compileAsync(m,q,t)}function Z(Y,q,G,V,se,re,H,te){let ve=l.uInversion.value,Pe=E(se,.04,1),Q=V?.drop??0,ne=V?.landed??-1,ke=E(ne,.05,1.95),Re=(V?.reveal??0)*(1-ke);j=te??(H?Math.min(1,j+q*.77):0),se===0?I=0:re||(I+=q*Pe*(2.5+ve*5));let Te=l.uDuel.value,Ee=(Re||Pe*(.95-.5*ve))*(1-j)*(1-E(Te.x,.09,.62)),fe=V?.tier==="nightmare";fe&&F();let we=C?.(fe?V:null,re);if(fe){A?.(null,re),T?.(null,re),D?.(null,re),R?.(null,re),_?.update(G,null,!1,-1,Y,re);let N=V.beat==="arrival"||V.beat==="rise";d.panes.visible=n.visible=M.visible=we&&!N,N&&(l.uTransit.value.z=E(V.opening?.fade??0,0,.24),l.uHorizon.value=V.beat==="arrival"?V.opening?.fade??0:0),o(!1),u(0,we?null:G);return}!V&&(T||A||_||D||R||C)&&W(),V&&!T&&(T=Bg(t,e,l,x,c.texture),_=jg(t),D=Mg(t),R=wg(t));let _e=V?.tier==="hard";if(_e&&!A&&(A=vg(t,c.texture)),A?.(V,re),x.steps.pursuit.value=+_e,T?.(V,re),D?.(V,re),R?.(V,re),_){let N=G;_e&&V.gate!=null&&(z.x=0,z.y=G.y,z.z=G.z,N=z),_.update(N,V?.gate,V?.gateReady,V?.through,Y,re)}let je=V?.stage==="launch"?Math.sin(Math.PI*V.launch):0,$=_e&&!re?.44*E(V.d,-35,-5)-.78*E(V.d,0,56)+.34*E(V.d,58,93):0,ue=V?Q:-I-51*Pe-152*ve;if(b&&(S.x=V?G.x:0,S.z=V?G.z:0,S.drop=re?0:ue,S.twist=re?Math.PI*ve:Math.PI*ve+.24*Math.sin(.05*ue)*Re+.24*je+$,S.retreat=E(Te.y,0,.64),S.light=Ee,S.time=Y,S.phase=se,S.reduced=re,b.update(S)),d.panes.visible=(!V||ne>=0)&&j<1&&Te.x<.76,n.visible=!f&&!V&&ve===0&&j<1,M.visible=(!V||ne>=0)&&j<1&&Te.x<.7,o(ve>0&&M.visible),x.floor.visible=!V||Q>4,x.floor.position.y=x.backing.position.y=Ke+(V?Q-135:0),l.uTransit.value.set(Re,Pe,j,ne),V){let N=G.z-36;l.uSource.value.lerp(P.set(-1.5*Re,6+Re*3+je*5,N),1-ke)}u(ve,V?G:null,Te.w)}return{prepareNightmare:F,finalDuel:K,reflect:r?(Y,q,G)=>{B=q,d.panes.visible&&(d.pose(l.uTime.value,l.uPhase.value,l.uPlayer.value,q),k(Y,q,G))}:void 0,breakPane:(Y,q)=>r&&d.breakPane(Y,q),duelPanes:y,setQuality:U,restoreReflections:X,resetPanes(){L=!1,I=0,j=0,l.uStrike.value.set(0,0),K(),r&&d.resetPanes(),y(null,!0),k?.invalidate?.()},dispose(){W(),k?.dispose?.(),x.dispose?.(),d?.dispose?.(),h?.dispose?.(),w?.dispose?.(),v?.dispose?.(),b?.dispose?.(),p?.dispose?.(),$0(i),$0(m),t.environment===c.texture&&(t.environment=null),c.dispose(),l.uNoise.value?.dispose?.()},uniforms:l,cracks:g,steps:x.steps,update(Y,q,G,V,se,re,H,te,ve=!1,Pe,Q=!1,ne){s?.(Y,q),l.uTime.value=Y,l.uPhase.value=q,l.uBreak.value=G,O0(l.uPlayer,V),O0(l.uImage,se),r&&(d.advance(re,ve),T2(l,q),Z(Y,re,V,Pe,q,ve,Q,ne),L||l.uStrike.value.set(se?.x??0,se?.z??0),L=q>=1.06),p(q,Math.max(j,E(l.uDuel.value.x,.55,.84))),x.update(re,H,Pe?O:te,ve)}}}var Ei=0,al=1,Xl=2,Qs=3,dl=4,El=28,As=El*2,Gg=El-1,zo=8,Mo=6,Yg=10,Ng=12,q0=[.185,.18,.2,.22,.21],Hg=[.2,.22,.25,.28,.26],Ug=[.34,.38],Zg=1/75,Ft=t=>Number.isFinite(t),G0=t=>!!t&&Ft(t.x)&&Ft(t.y)&&Ft(t.z);function Po(t,e,r){let a=t?.cast?.move;if(a?.mirrorExit===!0)return dl;let i=t?.airPursuit?.active,l=!!i&&(i.stage!=="evasiveLand"||(e?.y??0)>.2);if(t?.aerial||l||a?.airPursuit||a?.airborne||a?.air||(e?.y??0)>.35)return Xl;if(t?.stage==="ward"||a?.id==="counter"||a?.native==="riposte")return al;if(r?.length)for(let s=0;s<r.length;s++){let n=r[s];if(n.kind==="parry")return al;if(n.kind==="morrow"){if(n.cue==="deflect"||n.cue==="turnblade"||n.cue==="brace"||n.cue==="airReverse")return al;if(n.cue==="slam"||n.cue==="airDraw"||n.cue==="airLand"||n.cue==="airCrash")return Xl;if(n.cue==="egress")return dl}}return a?.heavy||a?.fullLunge||a?.comboRole==="guardBreak"||a?.comboRole==="wideFinish"||t?.execution||t?.final||t?.blades?.theft?Qs:Ei}var R1=Wh,Xg=`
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
`,Kg=R1+`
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
    ${xe}
  }
`,Vg=`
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
`,Jg=R1+`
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
    ${xe}
  }
`,Qg=Oh,e4=`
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
    ${xe}
  }
`;function t4(){let t=new Ot,e=new Float32Array(As*3),r=new Float32Array(As*4),a=new Float32Array(As*4),i=new Uint16Array(Gg*6);return t.setAttribute("position",new $i(e,3).setUsage(gt)),t.setAttribute("wakeData",new $i(r,4).setUsage(gt)),t.setAttribute("wakeFlow",new $i(a,4).setUsage(gt)),t.setIndex(new $i(i,1).setUsage(gt)),t.setDrawRange(0,0),t}function a4(){let t=new _t;return t.setAttribute("position",new ye([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),t.setIndex([0,1,2,2,3,0]),t.setAttribute("stamp",new lt(new Float32Array(zo*4),4).setUsage(gt)),t.setAttribute("axis",new lt(new Float32Array(zo*4),4).setUsage(gt)),t.instanceCount=0,t}function r4(){let t=new _t,e=[],r=[];for(let a=0;a<Yg;a++){let i=a===0?Ng:5;for(let l=0;l<=i;l++){let s=e.length/3;e.push(l/i,-1,a,l/i,1,a),l&&r.push(s-2,s-1,s,s,s-1,s+1)}}return t.setIndex(r),t.setAttribute("position",new ye(e,3)),t.setAttribute("origin",new lt(new Float32Array(Mo*4),4).setUsage(gt)),t.setAttribute("travel",new lt(new Float32Array(Mo*4),4).setUsage(gt)),t.instanceCount=0,t}function i4(t){let e={value:0},r=t4(),a=new Le({vertexShader:Xg,fragmentShader:Kg,uniforms:{uReduced:e},side:qe,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:ga}),i=new Ae(r,a);i.name="Morrow blade wake",i.frustumCulled=!1,i.renderOrder=17;let l=a4(),s=new Le({vertexShader:Vg,fragmentShader:Jg,uniforms:{uReduced:e},transparent:!0,depthWrite:!1,blending:ga}),n=new Ae(l,s);n.name="Morrow blade floor sheen",n.frustumCulled=!1,n.renderOrder=1;let o=r4(),c=new Le({vertexShader:Qg,fragmentShader:e4,uniforms:{uReduced:e},side:qe,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:ga}),u=new Ae(o,c);u.name="Morrow mirror streak",u.frustumCulled=!1,u.renderOrder=16,t.add(n,u,i);let d=Array.from({length:El},()=>({bx:0,by:0,bz:0,tx:0,ty:0,tz:0,dx:0,dy:0,dz:1,age:1,life:.185,style:Ei,intensity:0,arc:0,stroke:0,seq:0})),p=0,f=0,h=0,m=.185,v=!1,x=0,g=0,w=!1,y=!1,b=0,k=null,M=null,P=null,z=null,S=null,L=new me,C=new me,A=new me,T=new me,_=new me,D=new me,R=new me,I=new me,j=new me,B=new me,O=l.attributes.stamp,W=l.attributes.axis,U=1,X=o.attributes.origin,K=o.attributes.travel,F=null,Z=!1,Y=!1,q=null,G=Ei,V=1,se=0,re=fe=>Number.isInteger(fe)&&fe>=0&&fe<Ue;function H(){v&&(v=!1,h++),y=!1,g=0}function te(fe,we,_e,je,$,ue,N,pe,he,be,de,Be,ge=0){if(p===El){let Ge=d.shift();d.push(Ge),p--}let Se=d[p++];Se.bx=fe,Se.by=we,Se.bz=_e,Se.tx=je,Se.ty=$,Se.tz=ue,Se.dx=N,Se.dy=pe,Se.dz=he,Se.age=ge,Se.life=Be,Se.style=be,Se.intensity=de,Se.arc=x,Se.stroke=h,Se.seq=++f}function ve(fe,we,_e,je,$,ue,N){let pe=Math.hypot(_e,je),he=pe>1e-4?_e/pe:0,be=pe>1e-4?je/pe:1;l.instanceCount===zo&&(O.array.copyWithin(0,4),W.array.copyWithin(0,4),l.instanceCount--);let de=l.instanceCount++;O.setXYZW(de,fe,we,0,ue),W.setXYZW(de,he,be,$,N)}function Pe(fe,we,_e,je,$,ue,N,pe){let he=Math.hypot(je,$,ue);if(he<1e-4||N<.2)return;o.instanceCount===Mo&&(X.array.copyWithin(0,4),K.array.copyWithin(0,4),o.instanceCount--);let be=o.instanceCount++;X.setXYZW(be,fe,we,_e,0),K.setXYZW(be,je/he,$/he,ue/he,pe?-N:N)}function Q(fe,we,_e){let je=Ft(fe?.x)?fe.x:0,$=Ft(fe?.z)?fe.z:0,ue=re(we)?dt(we):null,N=_e??ue,pe=0,he=0,be=0;if(N&&Ft(N.x)&&Ft(N.z)&&(pe=N.x-je,he=N.z-$,be=Math.hypot(pe,he)),be<.15)if(ue&&Ft(ue.yaw))pe=-Math.sin(ue.yaw),he=-Math.cos(ue.yaw),be=2.4;else{let Ge=Ft(fe?.yaw)?fe.yaw:0;pe=Math.sin(Ge),he=Math.cos(Ge),be=3.2}let de=Math.hypot(pe,he),Be=de>1e-4?pe/de:0,ge=de>1e-4?he/de:1,Se=J.clamp(be,1.4,5.4);Pe(je,Math.max(0,fe?.y??0),$,Be,0,ge,Se,!1),ve(je+Be*(Se*.45),$+ge*(Se*.45),Be,ge,Math.min(2.8,Se*.55),al,.78)}function ne(fe,we,_e,je){let $=re(we)?dt(we):null,ue=Ft(_e?.x)?_e.x:$?$.x:Ft(fe?.x)?fe.x:0,N=Ft(_e?.z)?_e.z:$?$.z:Ft(fe?.z)?fe.z:0,pe=Ft(je)?je:$?$.yaw:Ft(fe?.yaw)?fe.yaw:0,he=Math.sin(pe),be=Math.cos(pe);Pe(ue,Math.max(0,fe?.y??0),N,he,0,be,3.8,!0),ve(ue+he*1.4,N+be*1.4,he,be,2.1,dl,.88)}function ke(){p=0,f=0,h=0,m=q0[Ei],v=!1,x=0,g=0,w=!1,y=!1,b=0,k=null,M=null,P=null,z=null,S=null,U=1,F=null,Z=!1,Y=!1,q=null,G=Ei,V=1,se=0,r.attributes.wakeData.array.fill(0),r.setDrawRange(0,0),i.visible=!1,l.instanceCount=0,n.visible=!1,o.instanceCount=0,u.visible=!1}function Re(){let fe=r.attributes.wakeData.array;if(p<2){for(let ue=0;ue<As;ue++)fe[ue*4+3]=0;r.setDrawRange(0,0),i.visible=!1;return}let we=r.attributes.position.array,_e=r.attributes.wakeFlow.array,je=r.index.array;for(let ue=0;ue<p;ue++){let N=d[ue],pe=ue*2,he=pe+1,be=pe*3,de=he*3,Be=pe*4,ge=he*4,Se=.34+.62*Math.pow(N.age,1.35),Ge=N.bx+(N.tx-N.bx)*Se,Tt=N.by+(N.ty-N.by)*Se,Fe=N.bz+(N.tz-N.bz)*Se;we[be]=Ge,we[be+1]=Tt,we[be+2]=Fe,we[de]=N.tx,we[de+1]=N.ty,we[de+2]=N.tz,fe[Be]=N.age,fe[Be+1]=0,fe[Be+2]=N.style,fe[Be+3]=N.intensity,fe[ge]=N.age,fe[ge+1]=1,fe[ge+2]=N.style,fe[ge+3]=N.intensity,_e[Be]=N.dx,_e[Be+1]=N.dy,_e[Be+2]=N.dz,_e[Be+3]=N.arc,_e[ge]=N.dx,_e[ge+1]=N.dy,_e[ge+2]=N.dz,_e[ge+3]=N.arc}for(let ue=p;ue<El;ue++){let N=ue*8;fe[N+3]=0,fe[N+7]=0}let $=0;for(let ue=0;ue<p-1;ue++){let N=d[ue],pe=d[ue+1];if(N.stroke!==pe.stroke||pe.seq!==N.seq+1)continue;let he=ue*2,be=he+1,de=he+2,Be=he+3,ge=he*3,Se=be*3,Ge=de*3,Tt=Be*3,Fe=we[ge],Ie=we[ge+1],Ct=we[ge+2],Ve=we[Se],kt=we[Se+1],Rt=we[Se+2],ot=we[Ge],Br=we[Ge+1],Er=we[Ge+2],Kt=we[Tt],Dt=we[Tt+1],ra=we[Tt+2],Ka=Kt-Ve,Va=Dt-kt,gr=ra-Rt,yr=Ka*Ka+Va*Va+gr*gr,Ja=ot-Fe,Je=Br-Ie,ka=Er-Ct,Wr=Ja*Ja+Je*Je+ka*ka;if(yr<1e-4||yr>3.42||Wr>3.42)continue;let oa=Ve-Fe,wr=kt-Ie,ta=Rt-Ct,yl=Kt-ot,Ai=Dt-Br,ai=ra-Er,Ti=oa*oa+wr*wr+ta*ta,Qa=yl*yl+Ai*Ai+ai*ai;if(Ti<1e-6||Qa<1e-6)continue;let jt=oa*yl+wr*Ai+ta*ai;if(jt<=0||jt*jt<.0625*Ti*Qa)continue;let $a=wr*ka-ta*Je,er=ta*Ja-oa*ka,qa=oa*Je-wr*Ja,tr=ot-Ve,kr=Br-kt,br=Er-Rt,Or=Va*br-gr*kr,wl=gr*tr-Ka*br,ri=Ka*kr-Va*tr,os=$a*$a+er*er+qa*qa,cs=Or*Or+wl*wl+ri*ri;if(os<1e-9||cs<1e-9)continue;let kl=$a*Or+er*wl+qa*ri;kl<=0||kl*kl<.04*os*cs||(je[$++]=he,je[$++]=be,je[$++]=de,je[$++]=be,je[$++]=Be,je[$++]=de)}r.setDrawRange(0,$),i.visible=$>0,$>0&&(r.attributes.position.needsUpdate=!0,r.attributes.wakeData.needsUpdate=!0,r.attributes.wakeFlow.needsUpdate=!0,r.index.needsUpdate=!0)}function Te(fe,we,_e){e.value=_e?1:0;let je=Ft(we)&&we>0?we:0,$=je>0?Math.min(je,.1):0,ue=je>.12,N=fe?.boss,pe=fe?.foe,he=pe?.mind,be=fe?.events;if($>0){let Fe=0;for(let Ve=0;Ve<p;Ve++){let kt=d[Ve];if(kt.age+=$/kt.life,kt.age<1){if(Fe!==Ve){let Rt=d[Fe];d[Fe]=kt,d[Ve]=Rt}Fe++}}p=Fe;let Ie=0;for(let Ve=0;Ve<l.instanceCount;Ve++){let kt=Math.round(O.getW(Ve)),Rt=Hg[kt]??.24,ot=O.getZ(Ve)+$/Rt;ot<1&&(O.copyAt(Ie,O,Ve).setZ(Ie,ot),W.copyAt(Ie++,W,Ve))}l.instanceCount=Ie;let Ct=0;for(let Ve=0;Ve<o.instanceCount;Ve++){let kt=K.getW(Ve)<0?1:0,Rt=X.getW(Ve)+$/Ug[kt];Rt<1&&(X.copyAt(Ct,X,Ve).setW(Ct,Rt),K.copyAt(Ct++,K,Ve))}o.instanceCount=Ct,V+=$,se=Math.max(0,se-$)}let de=he?.transit??null;de!==F&&(F=de,Z=!1,Y=!1);let Be=!1,ge=!1;if(be?.length)for(let Fe=0;Fe<be.length;Fe++){let Ie=be[Fe];if(Ie.kind==="parry"){se=.14;continue}Ie.kind==="morrow"&&((Ie.cue==="deflect"||Ie.cue==="turnblade"||Ie.cue==="brace"||Ie.cue==="airReverse")&&(se=.14),Ie.cue==="mirrorBurst"||Ie.cue==="ingress"?!Be&&(!de||!Z)&&(Be=!0,de&&(Z=!0),Q({x:Ft(Ie.x)?Ie.x:N?.x,y:Ft(Ie.y)?Ie.y:N?.y,z:Ft(Ie.z)?Ie.z:N?.z,yaw:N?.yaw},Ie.pane??de?.entry??-1,Ie.cue==="mirrorBurst"?de?.target:null)):Ie.cue==="egress"&&!ge&&(!de||!Y)&&(ge=!0,de&&(Y=!0),ne(N,Ie.pane??de?.exit??-1,Ie)))}de&&((de.stage==="run"||de.stage==="enter")&&!Z?(Z=!0,Q(N??de.start,de.entry,de.target)):(de.stage==="exit"||de.stage==="land")&&!Y&&(Y=!0,ne(N,de.exit)));let Se=he?.cast;if(Se?.move?.mirrorExit===!0&&Se!==q){q=Se;let Fe=Ft(he?.warning?.yaw)?he.warning.yaw:Ft(N?.yaw)?N.yaw:0;ne(N,Se.pane??-1,N,Fe)}else Se||(q=null);let Ge=pe?.present===!1||pe?.alive===!1||(pe?.stun??0)>0||(N?.stun??0)>0||(N?.hp??1)<=0,Tt=!fe?.result&&!Ge&&N&&!N.bare&&(N.opacity??1)>.45&&G0(N.base)&&G0(N.tip);if(ue&&(H(),w=!1),Tt){_.subVectors(N.tip,N.base);let Fe=_.length();if(Fe>=.22&&Fe<=3.2){D.copy(_).divideScalar(Fe),j.addVectors(N.base,N.tip).multiplyScalar(.5);let Ie=N.clip??null,Ct=Ft(N.time)?N.time:null,Ve=N.visualWeapon??N.weapon??null,kt=he?.stage??null,Rt=Se??null,ot=0,Br=0,Er=0,Kt=1,Dt=!1;if(w){B.addVectors(L,C).multiplyScalar(.5);let ai=j.distanceTo(B);Br=L.distanceTo(N.base),R.subVectors(N.tip,C),ot=R.length(),I.copy(R).sub(N.base).add(L),Er=I.length(),Kt=A.dot(D);let Ti=k!==null&&Ie!==null&&Ie!==k,Qa=M!==null&&Ct!==null&&(Ct<M-.04||!N.loop&&Ct-M>Math.max(.16,$*4)),jt=P!==null&&Ve!==null&&Ve!==P,$a=S!==null&&Rt!==null&&Rt!==S,er=z==="transit"||kt==="transit",qa=Math.min(1.15,Math.max(.55,$*18)),tr=Math.min(1.85,Math.max(1.35,$*48)),kr=Math.abs(Fe-b)>.42,br=ai>1.75||Br>qa||ot>tr||kr||Kt<.25;Dt=Ti||Qa||jt||$a||er||br}let ra=$>0&&w&&!Dt?ot/$:0,Ka=$>0&&w&&!Dt?Er/$:0;ot>.001&&!Dt?R.divideScalar(ot):R.copy(D);let Va=typeof N.trail=="number",gr=Va&&N.trail>.05,yr=Se?.hits?.length?Se.hits[Se.hits.length-1].frame+6:1/0,Ja=Se?Se.index-Se.delay:-1,Je=kt==="cast"&&!!Se&&Ja>=0&&Ja<=yr,ka=!Va&&Je,Wr=kt==="ward",oa=se>0||Wr&&(he?.duelist?.active?he.duelist.active.contacts>0:!Va),wr=Po(he,N,be);(gr||Je||oa||wr!==Ei)&&(G=wr,V=0);let ta=V<=.06?G:wr,yl=ra>1.15||w&&!Dt&&ot>.025,Ai=$>0&&((gr||ka)&&yl||oa&&(Ka>1.5||ra>2.2));if(Dt&&H(),Ai&&v&&y&&ra>1.15&&ot>.001&&R.dot(T)<.15&&H(),Ai){let ai=ta===Qs?.92:ta===dl?.9:ta===al?.86:ta===Xl?.8:.62,Ti=J.clamp((ra-2)/18,0,.28),Qa=Math.min(1,ai*(.74+Ti));v||(h++,m=q0[ta]*(_e?.45:1),v=!0,x=0,g=0,U=1,w&&!Dt&&ot>.02&&ot<=1.65&&Kt>.35&&te(L.x,L.y,L.z,C.x,C.y,C.z,R.x,R.y,R.z,ta,Qa*.78,m,Math.min(.18,$/m))),g+=$;let jt=p>0?d[p-1]:null;if(jt&&jt.stroke===h&&p>=2&&d[p-2].stroke===h&&g<Zg&&ot<.24)x+=ot,jt.bx=N.base.x,jt.by=N.base.y,jt.bz=N.base.z,jt.tx=N.tip.x,jt.ty=N.tip.y,jt.tz=N.tip.z,jt.dx=R.x,jt.dy=R.y,jt.dz=R.z,jt.age=0,jt.style=ta,jt.intensity=Qa,jt.arc=x;else{if(g=0,w&&!Dt&&!_e&&$>=.012&&ot>.42&&ot<=1.65&&Kt>.45){let $a=(L.x+N.base.x)*.5,er=(L.y+N.base.y)*.5,qa=(L.z+N.base.z)*.5,tr=A.x+D.x,kr=A.y+D.y,br=A.z+D.z,Or=Math.hypot(tr,kr,br),wl=(b+Fe)*.5;if(Or>.8){let ri=wl/Or,os=$a+tr*ri,cs=er+kr*ri,kl=qa+br*ri;x+=ot*.5,te($a,er,qa,os,cs,kl,R.x,R.y,R.z,ta,Qa*.92,m,Math.min(.1,$*.5/m)),x+=ot*.5}else x+=Math.max(.02,ot)}else x+=Math.max(.02,ot);te(N.base.x,N.base.y,N.base.z,N.tip.x,N.tip.y,N.tip.z,R.x,R.y,R.z,ta,Qa,m)}if(ra>1.15&&ot>.001&&!Dt&&(T.copy(R),y=!0),U+=$,U>=(_e?.085:.045)){U=0;let $a=Math.max(0,j.y-Ke),er=Math.exp(-$a*.48),qa=Math.hypot(_.x,_.z),tr=Math.hypot(R.x,R.z),kr=tr>.12?R.x:qa>.08?_.x:Math.sin(N.yaw??0),br=tr>.12?R.z:qa>.08?_.z:Math.cos(N.yaw??0),Or=J.clamp(.62+Fe*.48+$a*.22,.65,2.25);ve(j.x,j.z,kr,br,Or,ta,Qa*er)}}else $>0&&H();L.copy(N.base),C.copy(N.tip),A.copy(D),b=Fe,k=Ie,M=Ct,P=Ve,z=kt,S=Rt,w=!0}else H(),w=!1}else H(),w=!1;Re(),n.visible=l.instanceCount>0,n.visible&&(O.needsUpdate=!0,W.needsUpdate=!0),u.visible=o.instanceCount>0,u.visible&&(X.needsUpdate=!0,K.needsUpdate=!0)}function Ee(){for(let fe of[i,n,u])fe.removeFromParent(),fe.geometry.dispose(),fe.material.dispose()}return ke(),{update:Te,reset:ke,dispose:Ee}}var So=48,F1=`
  vec3 lightOf(float kind) {
    if (kind < .5) return vec3(1.8,.71,.105);
    if (kind < 1.5) return vec3(.125,.86,1.76);
    return kind < 2.5 ? vec3(1.72,.033,.092) : vec3(.73,.16,1.59);
  }`,l4=`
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
  }`,s4=F1+`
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
    ${xe}
  }`,n4=F1+`
  attribute vec4 mark, shape, clock;
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    float id = mod(float(gl_InstanceID),${So}.);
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
      vec3 seed = fract((id+.37+shape.z*${So}.)*vec3(.618034,.32471,.75488));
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
  }`,o4=`
  varying vec4 vLight;
  varying vec3 vPoint;
  void main() {
    if (vPoint.y < .003 || dot(vPoint.xz,vPoint.xz) > ${Ze*Ze}) discard;
    gl_FragColor = vLight;
    ${xe}
  }`;function Y0(t,e){let r=new _t,a=e?So:1,i=e?[-1,0,0,1,0,0,0,1,0,0,0,1,0,-1,0,0,0,-1]:[-1,0,-1,-1,0,1,1,0,1,1,0,-1];r.setAttribute("position",new ye(i,3)),r.setIndex(e?[0,3,2,0,4,3,0,5,4,0,2,5,1,2,3,1,3,4,1,4,5,1,5,2]:[0,1,2,2,3,0]);let[l,s,n]=["mark","shape","clock"].map(h=>{let m=new lt(new Float32Array(16),4,!1,a);return r.setAttribute(h,m.setUsage(gt)),m}),o=new Le({vertexShader:e?n4:l4,fragmentShader:e?o4:s4,transparent:!0,depthWrite:!1}),c=new Ae(r,o);c.name=e?"Morrow blade splinters":"Morrow blade marks",c.renderOrder=e?23:22,c.frustumCulled=!1,t.add(c);let u=0;function d(h,m,v,x,g,w,y,b,k){l.setXYZW(u,h.x,h.z,v,x),s.setXYZW(u,m<2?h.width:h.radius,g,m,w),n.setXYZW(u,y-h.lock,y-k,y-(h.until??h.at),b?1:0),u++}function p(){r.instanceCount=u*a,c.visible=u>0,u&&(l.needsUpdate=s.needsUpdate=n.needsUpdate=!0),u=0}function f(){c.removeFromParent(),r.dispose(),o.dispose()}return{add:d,flush:p,dispose:f}}function c4(t){let e=Y0(t,!1),r=Y0(t,!0),a=i4(t);function i(c,u,d,p,f){if(!c||c.broken||d>=(c.until??c.at)+.37)return;let h=u<2?c.endX-c.x:0,m=u<2?c.endZ-c.z:1,v=Math.hypot(h,m);if(v<.001)return;let x=Math.max(c.lock,f??c.lock),g=J.clamp((d-x)/Math.max(.001,c.at-x),0,1),w=c.impact??c.at;d<(c.until??c.at)+.28&&e.add(c,u,h/v,m/v,v,g,d,p,w),!p&&d>=w&&d<w+.37&&r.add(c,u,h/v,m/v,v,g,d,p,w)}function l(){e.flush(),r.flush()}function s(){l(),a.reset()}function n(c,u,d){a.update(c,u,d);let p=c?.foe?.mind?.blades;if(!p)return l();let{theft:f,echo:h,lanes:m,time:v}=p;i(f,2,v,d),i(h,3,v,d),i(m[0],0,v,d),i(m[1],1,v,d,m[0]?.at),e.flush(),r.flush()}function o(){e.dispose(),r.dispose(),a.dispose()}return s(),{update:n,reset:s,dispose:o}}var I1=4,D1=32,u4=54,N0=0,Ts=1,_o=2,j1=3,H0=4,B1=5,Co=6,Rs=7,E1=8,Lo=9,Fs=10,Al=11,W1=12,O1=13,$1=14,d4=[.63,.98,.43,.85,.34,.38,.54,.43,.44,.46,.26,.42,.36,.4,.48],p4=`
  attribute vec4 origin, axis, blade, motion;
  uniform vec3 hilt, span;
  uniform float reduced;
  varying vec3 vLight;
  varying vec4 vStroke;
  varying float vHeight;
  void main() {
    float u = position.x, edge = position.y, id = position.z;
    float side = mod(id,2.)*2.-1.;
    bool clampShut = axis.z == ${_o}.;
    bool broken = axis.z == ${j1}.;
    bool flawless = axis.z == ${Ts}.;
    bool bolt = axis.z == ${B1}.;
    bool parry = axis.z == ${Co}.;
    bool rush = axis.z == ${Al}.;
    bool wake = axis.z == ${Rs}. || rush;
    bool hitCut = axis.z == ${E1}.;
    bool missed = axis.z == ${Lo}.;
    bool locked = axis.z == ${Fs}.;
    bool mBurst = axis.z == ${W1}.;
    bool mExit = axis.z == ${O1}.;
    bool airSlam = axis.z == ${$1}.;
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
  }`,f4=`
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
    ${xe}
  }`;function h4(){let t=new _t,e=[],r=[];for(let a=0;a<2+u4;a++){let i=a<2?D1:5;for(let l=0;l<=i;l++){let s=e.length/3;e.push(l/i,-1,a,l/i,1,a),l&&r.push(s-2,s-1,s,s,s-1,s+1)}}t.setIndex(r),t.setAttribute("position",new ye(e,3));for(let a of["origin","axis","blade","motion"])t.setAttribute(a,new lt(new Float32Array(4*I1),4).setUsage(gt));return t}function m4(t){let e=h4(),{origin:r,axis:a,blade:i,motion:l}=e.attributes,s={value:0},n={value:new me},o={value:new me},c=new me,u=new me,d=new me,p=!1,f=1,h=0,m=1,v=new Le({vertexShader:p4,fragmentShader:f4,uniforms:{reduced:s,hilt:n,span:o},side:qe,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:ga}),x=new Ae(e,v);x.name="Morrow split corona",x.frustumCulled=!1,x.renderOrder=18,t.add(x);function g(){x.visible=!1,e.instanceCount=0,p=!1,d.set(0,0,0),f=1,h=0,m=1}function w(L,C,A,T,_,D=0){let R=C.x-L.x,I=C.z-L.z,j=Math.hypot(R,I),B=j?R/j:Math.sin(C.yaw),O=j?I/j:Math.cos(C.yaw),W=A===N0||A===Ts||A===_o?Math.min(j*.5,.59):0;y(L.x+B*W,_,L.z+O*W,B,O,A,T,D)}function y(L,C,A,T,_,D,R,I=0){e.instanceCount===I1&&(r.array.copyWithin(0,4),a.array.copyWithin(0,4),i.array.copyWithin(0,4),l.array.copyWithin(0,4),e.instanceCount--);let j=e.instanceCount++;if(r.setXYZW(j,L,C,A,0),a.setXYZW(j,T,_,D,R),i.setXYZW(j,0,0,0,0),f<=.14&&d.lengthSq()>.01?l.setXYZW(j,d.x,d.y,d.z,I):l.setXYZW(j,0,0,0,I),D===Fs){let X=o.value,K=X.lengthSq();if(K>=.01&&K<=9&&Math.hypot(n.value.x-L,n.value.z-A)<=1.85){let F=Math.sqrt(K);i.setXYZW(j,X.x/F,X.y/F,X.z/F,.42)}return}if(D<H0||D>Co)return;let B=o.value,O=B.lengthSq();if(O<.01)return;c.set(L,C,A).sub(n.value);let W=c.dot(B)/O;if(W<=0||W>=1||c.addScaledVector(B,-W).lengthSq()>1e-6)return;let U=Math.sqrt(O);i.setXYZW(j,B.x/U,B.y/U,B.z/U,W)}let b=L=>Number.isFinite(L),k=(L,C)=>Number.isFinite(L)?L:C,M=(L,C,A)=>L.some(T=>Math.hypot(T.x-C,T.z-A)<.05);function P(L,C,A){if(A?.mirrorExit||L?.cast?.move?.mirrorExit===!0)return 3;if(A?.airPursuit||A?.airborne||A?.slam)return 1;let T=Po(L,C,null);return T===dl?3:T===Xl?1:T===Qs||A?.heavy||A?.fullLunge?2:T===al?4:m<=.06&&h>0?h:0}function z({events:L,hero:C,boss:A,foe:T},_,D){if(A?.base&&A.tip&&!A.bare&&b(A.base.x)&&b(A.base.y)&&b(A.base.z)&&b(A.tip.x)&&b(A.tip.y)&&b(A.tip.z)){if(n.value.copy(A.base),o.value.subVectors(A.tip,A.base),p&&_>0){c.subVectors(A.tip,u);let F=c.length();F>.02&&F<3?(d.copy(c).divideScalar(F),f=0):F>=3&&(d.set(0,0,0),f=1)}u.copy(A.tip),p=!0}else o.value.set(0,0,0),p=!1,d.set(0,0,0),f=1;_>0&&(f+=_,m+=_);let R=T?.mind;if(R?.cast?.move||R?.airPursuit?.active||R?.aerial||R?.execution||R?.final){let F=Po(R,A,null);h=F===dl?3:F===Xl?1:F===Qs?2:0,m=0}if(!x.visible&&!L.length)return;s.value=+!!D;let I=0,j=!0;for(let F=0;F<e.instanceCount;F++){let Z=r.getW(F)+_/d4[a.getZ(F)];Z>=1||(r.copyAt(I,r,F).setW(I,Z),a.copyAt(I,a,F),i.copyAt(I,i,F),l.copyAt(I++,l,F))}e.instanceCount=I;let B=F=>!F.actor||F.actor!==A&&!F.actor.rival&&(!C||F.actor===C),O=F=>F.kind==="morrow"&&F.cue==="slam"&&!F.reversed&&!R?.aerial&&!R?.execution&&(F.airPursuit==="slam"||R?.cast?.move?.airPursuit==="slam"||R?.cast?.move?.slam===!0||R?.airPursuit?.active?.stage==="airSlam"),W=L.find(O)??null,U=[],X=[],K=!1;for(let F of L){if(F.kind==="parry"&&B(F)){let Z=k(F.x,C?.x),Y=k(F.z,C?.z);if(b(Z)&&b(Y)&&!M(X,Z,Y)){X.push({x:Z,z:Y});let q=b(F.x)&&b(F.z)?F:{x:Z,z:Y};w(q,A,F.perfect?Ts:N0,F.perfect?1.46:.81,k(F.y,1.23),4)}}if(F.kind==="hurt"&&B(F)){let Z=k(F.x,C?.x),Y=k(F.z,C?.z);if(b(Z)&&b(Y)&&!M(U,Z,Y)){U.push({x:Z,z:Y});let q=A&&b(A.x)&&b(A.z),G=b(F.yaw)?Math.sin(F.yaw):q?Z-A.x:0,V=b(F.yaw)?Math.cos(F.yaw):q?Y-A.z:1,se=Math.hypot(G,V),re=k(A?.yaw,0),H=P(R,A,F),te=H===2||H===3?1.22:H===1?1.12:F.fullLunge||F.heavy?1.18:.86;y(Z,k(F.y,1.15),Y,se>.001?G/se:Math.sin(re),se>.001?V/se:Math.cos(re),E1,te,H)}}if(F.kind==="morrow"){if(F.cue==="airReverse"&&w(F,A,Ts,1.25,F.y+1,4),F.cue==="caught"&&w(F,C,_o,.86,1.23,2),F.cue==="shatter"&&w(F,C,j1,1.12,F.y||1.23,4),F.cue==="brace"&&w(F,C,H0,.48,F.y,4),F.cue==="deflect"&&w(F,C,B1,F.side<0?-.75:.75,F.y,4),F.cue==="turnblade"&&w(F,C,Co,1.06,F.y,4),F.cue==="quickstep"&&!D){let Z=k(F.x,A?.x),Y=k(F.z,A?.z),q=k(F.yaw,k(A?.yaw,0));b(Z)&&b(Y)&&y(Z,k(F.y,.08),Y,Math.sin(q),Math.cos(q),Rs,0,0)}if(F.cue==="castLock"){let Z=k(F.x,A?.x),Y=k(F.z,A?.z),q=k(F.yaw,k(A?.yaw,0));b(Z)&&b(Y)&&y(Z,k(F.y,.08),Y,Math.sin(q),Math.cos(q),Fs,F.fullLunge?1.05:.74,P(R,A,F))}if(F.cue==="swing"&&F.fullLunge&&!D){let Z=k(F.x,A?.x),Y=k(F.z,A?.z),q=k(F.yaw,k(A?.yaw,0));b(Z)&&b(Y)&&y(Z,k(F.y,.08),Y,Math.sin(q),Math.cos(q),Al,0,2)}if(F.cue==="whiff"||F.cue==="evade"){if(F.cue==="evade"&&(K=!0),F.cue==="whiff"&&W&&(F.slam||F.airPursuit==="slam"||R?.cast?.move?.slam===!0||R?.cast?.move?.airPursuit==="slam"))continue;let Z=k(F.x,A?.x),Y=k(F.z,A?.z),q=k(F.yaw,k(A?.yaw,0));if(b(Z)&&b(Y)){let G=F.fullLunge?1.24:F.lunge?1.08:.92;y(Z,k(F.y,.08),Y,Math.sin(q),Math.cos(q),Lo,F.cue==="evade"?-G:G,0)}}if(F.cue==="mirrorBurst"){let Z=k(F.x,A?.x),Y=k(F.z,A?.z);if(b(Z)&&b(Y)){let q=Number.isInteger(F.pane)&&F.pane>=0&&F.pane<Ue?dt(F.pane):null,G=q?q.x-Z:Math.sin(k(A?.yaw,0)),V=q?q.z-Y:Math.cos(k(A?.yaw,0)),se=Math.hypot(G,V);y(Z,k(F.y,.08),Y,se>.001?G/se:0,se>.001?V/se:1,W1,Math.min(2.2,Math.max(.9,se*.38)),3)}}if(F.cue==="egress"){let Z=Number.isInteger(F.pane)&&F.pane>=0&&F.pane<Ue?dt(F.pane):null,Y=k(F.x,Z?.x??A?.x),q=k(F.z,Z?.z??A?.z),G=b(Z?.yaw)?Z.yaw:k(F.yaw,k(A?.yaw,0));b(Y)&&b(q)&&y(Y,k(F.y,.08),q,Math.sin(G),Math.cos(G),O1,1.35,3)}}}if(W&&!U.length&&!X.length&&!K){let F=k(W.x,A?.x),Z=k(W.z,A?.z),Y=k(W.yaw,k(A?.yaw,0));b(F)&&b(Z)&&y(F,Math.max(.08,k(W.y,.12)),Z,Math.sin(Y),Math.cos(Y),$1,1.18,1)}for(let F=0;F<e.instanceCount;F++){let Z=a.getZ(F);if(Z!==Rs&&Z!==Al&&Z!==Lo&&Z!==Fs){j=!1;continue}if(Z!==Rs&&Z!==Al||!A||!b(A.x)||!b(A.z)||T&&T.mind.stage!==(Z===Al?"cast":"footwork"))continue;let Y=A.x-r.getX(F),q=A.z-r.getZ(F),G=Y*a.getX(F)+q*a.getY(F);a.setW(F,Math.max(a.getW(F),G))}e.setDrawRange(0,D||j?D1*12:1/0),x.visible=e.instanceCount>0,x.visible&&(r.needsUpdate=a.needsUpdate=i.needsUpdate=l.needsUpdate=!0)}function S(){x.removeFromParent(),e.dispose(),v.dispose()}return g(),{update:z,reset:g,dispose:S}}var Ao={awaken:[.08,1.18],duel:[1.34,1.36],warn:[2.78,.54],feint:[3.4,.36],predict:[3.84,.73],caught:[4.65,.49],shatter:[5.22,.85],swing:[6.15,.57],pulse:[6.8,1.38],win:[8.26,1.72],loss:[10.06,1.21],vanish:[11.35,.55],reflections:[11.98,.66],tell:[12.72,.46],fracture:[13.26,.68],reversal:[14.02,1.18],drawGlass:[15.28,.98],seal:[16.34,.32],shear:[16.74,.42],cleave:[17.24,.63],usurp:[17.95,1],shed:[19.03,.42],forge:[19.53,.68],ingress:[20.29,.58],egress:[20.95,.8],recall:[21.83,.84],release:[22.75,.44],execution:[23.27,.65],commit:[24,.32],catch:[24.4,.23],clinch:[24.71,.38],turnback:[25.17,.62],slam:[25.87,.77],foresee:[26.72,1.34],vision:[28.14,1.45],toll:[29.67,1.37],rewind:[31.12,.98],survive:[32.18,.82],plunge:[33.08,1.16],restore:[34.32,1.39],airDraw:[35.79,.52],airLock:[36.39,.19],airCut:[36.66,.34],airReverse:[37.08,.63],airRuin:[37.79,.43],airLand:[38.3,.3],airCrash:[38.68,.64],perfectStart:[39.4,.85],perfectDraw:[40.33,.34],perfectLock:[40.75,.17],perfectCut:[41,.39],perfectGap:[41.47,.42],perfectTrap:[41.97,.62],perfectEnd:[42.67,.9],pass:[43.65,.94],rift:[44.67,1.56],jump:[46.31,.37],dash:[46.76,.52],miss:[47.36,.82],fall:[48.26,1.48],gate:[49.82,.74],through:[50.64,1.18],land:[51.9,1.08],lift:[53.06,1.84],collision:[54.98,1.96],hush:[57.02,.54],wind:[57.64,2.2],turn:[59.92,.98],strike:[60.98,.73],heartbeat:[61.79,.59],ascent:[62.46,1.55],depth:[64.09,1.39],bow:[65.56,.76],crack:[66.4,.32],scatter:[66.8,.39],collapse:[67.27,1.1],huntVanish:[68.45,.53],huntSplit:[69.06,.91],huntPortal:[70.05,.78],huntWarn:[70.91,.48],huntCut:[71.47,.5],huntClash:[72.05,.94],huntEvade:[73.07,.57],huntHit:[73.72,.69],deflect:[74.49,.57],bind:[75.14,.67],riposte:[75.89,1.07]},U0={pass:.25,rift:.36,jump:.16,dash:.26,miss:.18,fall:.22,gate:.26,through:.29,land:.35,lift:.21,collision:.38,hush:.17},Z0=.18;function v4(t){let e=[],r=0,a=0;function i(){for(let n of e)n.setTargetAtTime(0,t.ctx.currentTime,.045);e.length=r=a=0}function l(n){Object.hasOwn(U0,n)&&((n==="land"||n==="hush"||n==="miss")&&i(),t.audible&&t.levels.effects&&t.hall.play(n,U0[n]))}function s(n,o){if(!t.audible||!t.levels.effects)return i();if(n<=0)return;let c=o>.01?Math.min(1,o):0;if(Math.abs(c-a)>.01||!c&&a){a=c;for(let p of e)p.setTargetAtTime(Z0*c,t.ctx.currentTime,.064)}if(r-=n,r>0||!c)return;let u=.72+.43*c,d=t.hall.play("wind",Z0*c,u);d&&(e.length===2&&e.shift().setTargetAtTime(0,t.ctx.currentTime,.064),e.push(d)),r=Ao.wind[1]*.5/u}return{cue:l,update:s,reset:i}}var Qr={easy:{hp:1900,guard:20,read:76,commit:24,strike:34,damage:104,power:1,pace:4.45},hard:{hp:2250,guard:16,read:56,commit:18,strike:30,damage:132,power:1.18,pace:5.05},nightmare:{hp:2600,guard:13,read:42,commit:13,strike:28,damage:166,power:1.42,pace:5.7}},x4=[{clip:"combo_attack_01_02",hold:.086,at:.274},{clip:"attack_up_floor_to_air_02",hold:.075,at:.366},{clip:"combo_attack_01_03",hold:.04,at:.19}],g4={x:0,z:0},si=5.2,Tl=.83,ui=(t,e,r,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:r,...a});function q1(t,e){let r=(e?.z||0)*ce(t)-(e?.x||0)*ie(t);return r<-.34?0:r>.34?2:1}function X0(t,e){let{x:r,z:a,yaw:i}=t.roll;t.roll=null;let l=e.x-r,s=e.z-a,n=ze(l,s);if(n<.45)return;let o=q1(i,{x:l/n,z:s/n})-1;t.repeats=o&&o===t.side?t.repeats+1:1,t.side=o}function y4(t,e,r){let a=r.action;a?.id==="roll"||a?.id==="dash"?(t.roll&&t.roll.start!==a.start&&X0(t,r),t.roll||(t.roll={start:a.start,x:r.x,z:r.z,yaw:t.split?.yaw??ee(r,e)})):t.roll&&X0(t,r)}function G1(t,e,r){let a=ze(e.x,e.z),i=r-si-3;if(a>i){let o=ee(e,g4),c=Vf(oe((a*a+si*si-r*r)/(2*a*si),-1,1))-Tl,u=a<r-si?mt-2*Tl*((a-i)/3):Math.min(mt-2*Tl,c);t.yaw=o+oe(ht(o,t.yaw),-u,u)}let l=(e.z-t.lastZ)*ce(t.yaw)-(e.x-t.lastX)*ie(t.yaw);t.drift=t.drift*.9+oe(l*1.5,-.12,.12),t.lastX=e.x,t.lastZ=e.z;let s=oe(t.lead+t.drift,-1.34,1.34),n={x:e.x-ie(t.yaw)*s,z:e.z+ce(t.yaw)*s};$e(n,r);for(let o=0;o<3;o++){let c=t.yaw+(1-o)*Tl,u=t.points[o];u.startX=u.x=e.x+si*ce(c),u.startZ=u.z=e.z+si*ie(c),u.yaw=ee(u,n),u.targetDistance=le(u,n),u.length=u.targetDistance+4.5}}function w4(t,e){let r=e.x-t.startX,a=e.z-t.startZ,i=ce(t.yaw),l=ie(t.yaw),s=i*r+l*a;return s>=0&&s<=t.length&&Math.abs(r*l-a*i)<=t.halfWidth}function k4(t,e,r){let a=e.mind,i=Qr[t.rules.tier],l=(p,f)=>ml(t.state.seed,a.splits,"morrow-"+p,f),s=l("attack",3),n=t.rules.tier==="easy"?null:a.escapeLane,o=n??l("body",3),c=t.rules.tier==="nightmare"&&a.splits>0&&(a.splitParried||n!=null),u=a.splitParried||c?12:0,d=a.split={stage:"vanish",frame:0,progress:0,locked:r.locked,lastX:r.x,lastZ:r.z,drift:0,origin:{x:e.x,z:e.z},yaw:ee(r,e),real:o,bait:c?(o+1+l("decoy",2))%3:-1,lead:a.repeats>=2?a.side*1.12:0,times:{vanish:38,rise:46,read:i.read+l("breath",16)-6*a.splits,commit:i.commit+u,strike:i.strike},points:[0,1,2].map(p=>({move:(p+s)%3,halfWidth:p===1?1.65:t.rules.tier==="easy"?2.58:2.68}))};G1(d,r,t.rules.ring),a.splits++,a.recording=a.flying=a.chain=null,a.read=a.serial,e.solid=e.present=!1,e.stun=e.y=e.trail=0,r.target=null,r.locked=!1,ui(t,e,"vanish")}function b4(t,e){let r=e.x-t.lastX,a=e.z-t.lastZ;if(ze(r,a)<1.55)return null;let i=1/0,l=null;for(let s=0;s<3;s++){let n=t.yaw+(1-s)*Tl,o=Math.abs(r*ie(n)-a*ce(n));o<i&&(i=o,l=s)}return l}function z4(t,e,r,a){let i=e.mind,l=Qr[t.rules.tier],s=a.points[a.real];e.solid=e.present=!0,e.y=0,r.target=e.id,r.locked=a.locked,i.split=null;let n=r.action?.id==="guard"&&r.clock-r.action.start<=t.rules.parryWindow,o=n&&r.action.lane===a.real,c=n&&!o,u=o&&r.clock-r.action.start<=7*t.tick+1e-9,d=c?Math.round(l.damage*.4):l.damage,p=w4(s,r)?zi(t,r,{source:e,power:d,parry:o,perfect:u}):"miss";if(t.result)return;i.splitParried=p==="parried",i.escapeLane=p==="miss"||p==="evaded"||p==="immune"?b4(a,r):null,p==="evaded"&&ui(t,e,"evade");let f=i.splitParried?pn(i,Vi(i.panes,r,e,h=>!!h.move)):-1;ui(t,e,i.splitParried?"reversal":"fracture",{pane:f,copies:a.points.filter(h=>h!==s&&!h.spent).map(({x:h,z:m})=>({x:h,z:m}))}),i.splitParried||(i.followThrough=e.clock+.28),i.resumed=r.clock,i.wait=e.clock+(p==="hurt"?.48:.32)}var M4={vanish:"rise",rise:"read",read:"commit",commit:"strike"};function P4(t,e,r){let a=e.mind.split;a.frame++,a.frame>=a.times[a.stage]&&a.stage!=="strike"&&(a.stage=M4[a.stage],a.frame=0,a.stage==="rise"&&ui(t,e,"reflections"),a.stage==="commit"&&ui(t,e,"tell",{pan:a.real-1}),a.stage==="strike"&&ui(t,e,"swing"));let{stage:i,points:l,frame:s}=a,n=a.progress=s/a.times[i];if(i==="vanish"){ae(e,"parry_l",Math.min(.34,s*t.tick)),e.y=-2.26*Ce(n*1.2);return}(i==="rise"||i==="read")&&G1(a,r,t.rules.ring);let o=i==="rise",c=i==="strike";for(let d of l){let p=x4[d.move];if(d.y=o?-2.26*(1-Ce(n)):0,d.clip=p.clip,d.trail=0,d.spent)continue;let f=i==="commit"&&d===l[a.bait];if(c||f){let h=f?Math.min(a.times.strike,a.times.commit-1):a.times.strike,m=(d.targetDistance-1.45)*Ce(s/h);d.x=d.startX+m*ce(d.yaw),d.z=d.startZ+m*ie(d.yaw),d.trail=s>.27*h?1:0,d.time=Math.max(p.hold,p.at-(h-s)*t.tick),f&&s===h&&(d.spent=!0,ui(t,e,"decoy",{copies:[{x:d.x,z:d.z}],pan:a.bait-1}))}else d.time=o?Math.min(p.hold,s*t.tick):p.hold}let u=l[a.real];e.x=u.x,e.z=u.z,e.y=u.y,e.yaw=u.yaw,e.trail=u.trail,ae(e,u.clip,u.time),c&&n>=1&&z4(t,e,r,a)}var S4=new Set(["guard","roll","counter","hurt"]),mn=t=>!!t&&t.id!=="ult"&&!S4.has(t.id)&&(t.id!=="dash"||!!t.hits?.length),Y1=t=>!!(t.air??t.aerial??t.airborne);function _4(t){let e=t.frames;if(!e?.length||!t.hits?.length)return;if(t.hits[0].reach>6||t.hits[0].bolt){t.forwardTravel=0;return}let r=e[0],a=ce(r.yaw??0),i=ie(r.yaw??0),l=0;for(let s of t.hits){let n=e[Math.min(s.frame,e.length-1)],o=oe((n.x-r.x)*a+(n.z-r.z)*i,0,3.2);s.travel=o,o>l&&(l=o)}t.forwardTravel=l}function N1(t,e,r,a){e.hits.length&&(_4(e),pd(t,e,r,a),e2(t,e),t.memory.push(e),t.memory.length>6&&t.memory.shift())}function H1(t,e,r,a){let i={frame:e.frames.length-1,reach:r.reach,heavy:r.heavy};if(a){let{hand:l,index:s,skill:n,finisher:o,count:c}=a;i.bolt={hand:l,index:s,skill:n,finisher:o,count:c},i.heavy||=!!o}r.defended&&(i.defended=!0),e.hits.push(i),e.damage+=r.damage??0,r.landed&&e.outcome!=="blocked"&&(e.outcome="hit"),e.serial||(e.serial=++t.serial)}function C4(t,e,r,a){let{projectile:i}=e,l=t.flying;if(l){if(i?.start===l.start){let s=l.frames.at(-1);if(l.frames.push({...s,tick:a.state.frame,time:s.time+a.tick}),t.shotMarker&&H1(t,l,t.shotMarker),!i.impact||i.nextShot)return}N1(t,l,e,r),t.flying=null}}function L4(t,e,r){let{mind:a}=e,i=r.ultimate,l=a.ultimateRecording;if(!l){if(i?.target!==e.id||a.targetPhase===2)return;let g=t.events.find(w=>w.unit===r.id&&w.kind==="charge");if(!g)return;l=a.ultimateRecording={id:"ult",start:r.clock,weapon:r.weapon,secondary:r.secondary,paired:i.paired,hybrid:g.hybrid,technique:g.technique,count:g.count,marks:g.marks,air:Y1(i),range:le(e,r),frames:[],hits:[],outcome:"hit",origin:{x:i.center?.x??e.x,z:i.center?.z??e.z,yaw:r.yaw}}}let{clip:s,time:n,pitch:o,loop:c,trail:u,x:d,y:p,z:f,yaw:h}=r,m=r.shown??r.weapon,v=l.frames.length,x={clip:s,time:n,pitch:o,loop:c,trail:u,x:d,y:p,z:f,yaw:h,weapon:m};i?.echoes?.length&&(x.doubles=i.echoes.map(g=>({x:g.x-l.origin.x,z:g.z-l.origin.z,y:g.y,yaw:g.yaw,clip:g.clip,time:g.time,pitch:g.pitch,loop:g.loop,trail:g.trail,weapon:g.shown??g.weapon,secondary:g.secondary,opacity:g.opacity}))),l.frames.push(x);for(let g of t.events){if(g.unit!==r.id||g.skill&&g.skill!=="ult"||g.technique&&g.technique!==l.technique)continue;if(g.kind==="skillAudio"||g.kind==="arrow"||g.kind==="split"||g.kind==="dive"){let{unit:b,x:k,y:M,z:P,...z}=g;(x.events??=[]).push(z);continue}if(g.kind!=="cut"&&g.kind!=="bolt"&&g.kind!=="finish")continue;let w=g.kind==="finish",y={frame:v,kind:g.kind,weapon:g.weapon??m,index:g.index,echo:g.echo,reach:le(r,e),heavy:w||!!g.finisher,final:w};g.kind==="bolt"&&(y.bolt={hand:g.hand,index:g.index,skill:"ult",finisher:g.finisher,count:g.count}),l.hits.push(y)}i||(a.ultimateRecording=null,l.hits.at(-1)?.final&&(l.serial=++a.serial,pd(a,l,r,e)))}function To(t,e,r){let a=e.mind,i=r.action,l=a.recording;if(l&&(l.start!==i?.start||l.weapon!==r.weapon||l.id!==i.id)&&(r.projectile?.start===l.start?a.flying=l:N1(a,l,r,e),l=a.recording=null),C4(a,r,e,t),(r.ultimate||a.ultimateRecording)&&L4(t,e,r),!mn(i)||i.start<=a.resumed)return Qv(a,t,r);if(l||(l=a.recording={id:i.id,start:i.start,range:le(e,r),weapon:r.weapon,secondary:r.secondary,air:Y1(i),frames:[],hits:[],outcome:"miss",serial:0,damage:0,lead:a.book?.steps??[]},a.book&&(a.book.steps=[])),l.frames.push(Zd(t,r)),!a.marker)return;let s=t.events.find(n=>n.unit===r.id&&n.kind==="bolt"&&n.skill===i.id);H1(a,l,a.marker,s)}function A4(t,e){let{memory:r}=t,a=t.recording?.serial?t.recording:null,i=a??r.at(-1);if(!i||e-i.start>2.8||i.serial<=t.read||t.phase<1)return null;let l=a?r.at(-1):r.at(-2);if(l&&pr(l,i)&&i.start-l.start<=4.2&&i.pane>=0&&At(t,i))return i;for(let s=r.length-(a?2:3);s>=0;s--){let n=r[s],o=r[s+1];if(!(o.pane<0||!At(t,o)||!pr(n,i))&&!(o.start-n.start>3.6))return o}return null}var ya={easy:16,hard:12,nightmare:9},vn=new Map;function bc(t,e){vn.set(t.clip,{move:t,range:t.range??e}),t.air&&bc(t.air,e)}for(let t of Jf)for(let[e,r]of Object.entries(t.moves))e!=="ult"&&bc(r,t.range);for(let t of Object.values(Qf))for(let e of t)bc(e,e.skill.ranged?23:3.9);var U1=(t,e)=>t.skill.style==="cyclone"||e>=4.8&&t.skill.style!=="lance";function K0(t,e,r,a){let{move:i}=vn.get(e.clip)??{},l=t.action,s=!!l?.slash&&r>6,n=a==="bolt"||e.ranged||r>=20||s,o=!n&&(i?U1(i,r):l?.id==="sweep"||l?.id==="sky"&&l.next>0);return{ranged:n,area:o}}function T4(t,e,r,a){let{move:i,range:l}=vn.get(t.clip);if(i.support)return null;let s=a?r-t.start:t.time,n=a?t.index:e.next,o=i.steps?.[e.section+1];o&&i.hits[n]?.at>=o&&n--,i.controls?.taps&&n>0&&s<i.skill.pauses[n-1]+.06&&n--,n=Math.min(n,i.hits.length-1);let c=i.hits[n];if(!c?.power)return null;let u=i.skill.shots?.includes(n),d=!!(u||t.ranged||i.skill.ranged),p=n===i.hits.length-1&&(e.id!=="attack"||c.power>40),f=!d&&U1(i,l),h=i.skill?.charge>0;return{index:n,seconds:c.at-s,range:u?23:l,ranged:d,heavy:p,area:f,charged:h}}function R4(t,e,r,a){let{id:i,hits:l,next:s,phase:n}=a,o=r.clock-a.start,c=t.content.weapons.get(r.weapon),u=t.rules.ring*2;if(l?.length){let f=Math.min(s,l.length-1),h=l[f],m=c.ranged||h.range>6&&!h.kind;return{index:f,seconds:h.at-o,ranged:m,range:h.range??u,heavy:h.kind==="heavy",area:!m&&i==="sky"&&f>0}}let d=c.moves.get(i);if(!d)return null;if(d.perfectStart){let f=c.ranged||i==="lastLight",h=a.impact??a.release??Math.max(o+.1,d.perfectStart),m=a.release==null||a.release>=.18;return{seconds:h-o,ranged:f,heavy:m||(a.power??0)>.55,charged:m,area:!f,range:c.ranged?u:f?14:4.35}}if(a.impact!=null)return{seconds:a.impact-o,range:a.second==null?2.84:3.14,heavy:a.second!=null};if(c.ranged)return{seconds:(a.spin==null?.145:a.spin+.24+Math.max(0,s-1)*.056)-o,range:u,ranged:!0};if(a.phaseStart!=null){let f=n!=="cut";return{seconds:a.phaseStart+.23-r.clock,ranged:f,range:f?n==="slide"?3.2:14:2.62}}if(a.landAt!=null){let f=a.shotStart!=null;return{seconds:(f?a.shotStart+.22:.25)-o,ranged:f,range:f?14:2.65}}let p=a.slash;if(p&&p.hit==null){let f=(e.x-p.x)*p.dx+(e.z-p.z)*p.dz,h=(e.x-p.x)*p.dz-(e.z-p.z)*p.dx;return Math.abs(h)>1.42||f<p.travel-.34||f>d.range?null:{seconds:(f-p.travel)/23,ranged:!0,range:d.range,x:p.x,z:p.z,yaw:Fr(p.dx,p.dz)}}return d.rotation&&a.release!=null?{seconds:a.release+.47-o,range:2.8,heavy:!0}:null}function V0(t,e,r,a){if(!e)return null;let i=e.phaseStart??e.shotStart??e.second??e.spin??null;return t?.start===e.start&&t.weapon===r&&t.id===e.id&&t.branch===i?t:{start:e.start,id:e.id,weapon:r,first:a,branch:i}}function J0(t,e,r,a,i,l){if(!a)return null;let s=e.ticks-a.first;if(s<ya[t.rules.tier])return null;let n=l?i:r.action,o=vn.has(i.clip)?T4(i,n,r.clock,l):!l&&R4(t,e,r,n);if(!o)return null;let c=Math.ceil(o.seconds/t.tick-1e-7);return c<-12?null:{start:a.start,weapon:a.weapon,id:a.id,age:s,eta:c,index:o.index??n.next,recent:c<=0,ranged:!!o.ranged,heavy:!!o.heavy,area:!!o.area,charged:!!o.charged,range:o.range,x:o.x??i.x,z:o.z??i.z,yaw:o.yaw??i.yaw,air:i.y>.45||!!n.aerial}}function F4(t,e,r,a){if(r.ranged&&a.swing?.id==="attack"&&t.events.some(f=>f.kind==="bolt"&&f.unit===r.id)){let{first:f,start:h,weapon:m,id:v}=a.swing,{x,z:g,yaw:w}=r;a.flash={first:f,tick:e.ticks,start:h,weapon:m,id:v,x,z:g,yaw:w,air:r.y>.45}}if(!a.flash)return null;let i=e.ticks-a.flash.first,l=a.flash.tick-e.ticks;if(l<-12&&(a.flash=null),!a.flash||i<ya[t.rules.tier])return null;let{start:s,weapon:n,id:o,x:c,z:u,yaw:d,air:p}=a.flash;return{start:s,weapon:n,id:o,x:c,z:u,yaw:d,air:p,age:i,eta:l,index:0,recent:!0,ranged:!0,heavy:!1,area:!1,range:t.rules.ring*2}}function I4(t,e,r){if(e.present===!1)return e.mind.sight=null,null;let{action:a,projectile:i}=r,l=e.mind.sight??={swing:null,shot:null},s=r.alive&&r.present&&mn(a)&&!r.ultimate&&!r.held?a:null,n=i&&!i.impact?i:null,o=l.swing;l.swing=V0(o,s,r.weapon,e.ticks),l.shot=V0(l.shot??o,n,n?.weapon,e.ticks);let c=F4(t,e,r,l),u=J0(t,e,r,l.swing,r,!1)??c;if(!n||n.start===s?.start)return u;let d=J0(t,e,r,l.shot,n,!0);return!d||u&&!u.recent&&u.eta<d.eta?u:d}var Z1=Object.freeze(["escapeLeft","escapeRight","escapeBack","parryGuard"]),ei=Object.freeze({easy:Object.freeze({delay:ya.easy,escapeThreshold:1.8,parryThreshold:1.8,backThreshold:1.7,decayPerSec:.085,abandonSec:14,cooldownSec:4.2}),hard:Object.freeze({delay:ya.hard,escapeThreshold:1.65,parryThreshold:1.65,backThreshold:1.55,decayPerSec:.075,abandonSec:14,cooldownSec:3.4}),nightmare:Object.freeze({delay:ya.nightmare,escapeThreshold:1.55,parryThreshold:1.55,backThreshold:1.45,decayPerSec:.07,abandonSec:15,cooldownSec:2.8})}),nr=t=>Math.round(t*1e3)/1e3||0;function rs(t){let e=t.mind;return!!e.spar||!!e.final||!!e.decision||!!e.verdict||!!e.rehearsal}function D4(){return{pending:[],evidence:{escapeLeft:0,escapeRight:0,escapeBack:0,parryGuard:0},abandoned:{},activeRead:null,dominant:null,escapeSide:0,cooldownUntil:0,seenReversals:0,seenGuardStart:-1,lastGuardSample:{start:-1,clock:-10,weight:0},lastCastClock:-10,lastDecayTick:0,readsAttempted:0,readsLanded:0,readsBaited:0,lastRead:null}}function zc(t,e,r){let a=t?.abandoned?.[e];return!!a&&r<a.until}function j4(t,e){return e==="parryGuard"?t.parryThreshold:e==="escapeBack"?t.backThreshold:t.escapeThreshold}function xn(t,e,r){if(!t)return null;let a=ei[e]??ei.easy,i=null,l=-1/0;for(let s of Z1){if(zc(t,s,r))continue;let n=t.evidence[s]??0,o=j4(a,s);if(n<o)continue;let c=n-o;c>l&&(l=c,i={habit:s,weight:nr(n),side:s==="escapeLeft"?1:s==="escapeRight"?-1:0})}return i}function Hi(t,e,r,a,i,l=null){let s=t.mind.tactics?.habits;if(!s||rs(t))return;let n=ei[e]??ei.easy,o=i??t.ticks;s.pending.push({readyTick:o+n.delay,habit:r,weight:a,...l??{}})}function Ro(t,e,r,a,i=-1){let l=t.mind.tactics?.habits;if(!l||rs(t))return;let s=l.lastGuardSample??(l.lastGuardSample={start:-1,clock:-10,weight:0});if(i>=0&&s.start===i||t.clock-s.clock<=.85){let n=nr(Math.max(0,r-s.weight));if(i>=0&&(s.start=i),n<=0)return;s.weight=r,Hi(t,e,"parryGuard",n,a);return}s.start=i,s.clock=t.clock,s.weight=r,Hi(t,e,"parryGuard",r,a)}function X1(t,e,r,a=null){if(!e.mind.tactics?.habits||!r||r.habitQueued||r.flank||r.move?.habitRead||rs(e))return;r.habitQueued=!0;let i=t.rules.tier,l=r.lastContactTick??r.contactTick??e.ticks;if(r.landed)Hi(e,i,null,0,l,{dampen:!0});else if(r.outcome==="immune"){let s=a??t.unit("p1"),n=s?.action?.id==="guard"?s.action.start:-1;Ro(e,i,1.05,l,n)}else r.escape>0?Hi(e,i,"escapeLeft",1.15,l):r.escape<0?Hi(e,i,"escapeRight",1.15,l):r.retreatEscape&&Hi(e,i,"escapeBack",1.15,l)}function B4(t,e,r){let a=e.mind,i=a.tactics,l=i?.habits;if(!l)return;if(rs(e)){l.pending.length=0,l.activeRead=null,l.dominant=null,l.escapeSide=0;return}let s=t.rules.tier,n=ei[s]??ei.easy,o=e.ticks;if(a.cast&&(l.lastCastClock=e.clock),o>l.lastDecayTick){let f=(o-l.lastDecayTick)*t.tick;if(l.lastDecayTick=o,e.stun<=0&&(a.stage==="hunt"||a.stage==="cast"||a.stage==="footwork"||a.stage==="ward"||a.stage==="feint")){let h=f*n.decayPerSec;for(let m of Z1){let v=Math.max(0,(l.evidence[m]??0)-h);l.evidence[m]=v<.015?0:nr(v)}}for(let h of Object.keys(l.abandoned))e.clock>=l.abandoned[h].until&&delete l.abandoned[h]}let c=r.action;if(i.reversals>l.seenReversals){let f=i.reversals-l.seenReversals;l.seenReversals=i.reversals;let h=c?.id==="guard"?c.start:-1;h>=0&&(l.seenGuardStart=h),Ro(e,s,1.25*f,Math.max(0,o-1),h)}else i.reversals<l.seenReversals&&(l.seenReversals=i.reversals);c?.id==="guard"&&c.start!==l.seenGuardStart&&r.clock-c.start+1e-9>=n.delay*t.tick&&(a.cast||e.clock-l.lastCastClock<=1.15)&&(l.seenGuardStart=c.start,e.stun<=0&&Ro(e,s,.85,Math.max(0,o-n.delay),c.start));let u=a.cast,d=u?.hits?.at(-1)?.frame;if(u&&!u.habitQueued&&d!=null&&u.next>=u.hits.length&&u.index-u.delay>d&&X1(t,e,u,r),l.pending.length){let f=[];for(let h of l.pending){if(o<h.readyTick){f.push(h);continue}if(h.dampen){for(let v of["escapeLeft","escapeRight","escapeBack"]){let x=Math.max(0,(l.evidence[v]??0)-.55);l.evidence[v]=x<.015?0:nr(x)}continue}if(!h.habit||!(h.habit in l.evidence))continue;let m=zc(l,h.habit,e.clock)?h.weight*.35:h.weight;l.evidence[h.habit]=nr(oe((l.evidence[h.habit]??0)+m,0,4)),h.habit==="escapeLeft"?l.evidence.escapeRight=nr(Math.max(0,(l.evidence.escapeRight??0)-.5)):h.habit==="escapeRight"&&(l.evidence.escapeLeft=nr(Math.max(0,(l.evidence.escapeLeft??0)-.5)))}l.pending=f}let p=xn(l,s,e.clock);l.dominant=p?.habit??null,l.escapeSide=p?.side??0}function Rl(t,e,r,a,i,l){let s=e.mind.tactics?.habits;if(!s||rs(e))return null;let n=nr(s.evidence[r]??0);return s.readsAttempted++,s.activeRead={habit:r,side:a??0,plan:i,tier:t?.rules?.tier??"easy",tick:e.ticks,weight:n,commitYaw:nr(l??e.yaw)},s.lastRead={...s.activeRead,outcome:"pending"},s.activeRead}function E4(t){let e=t.mind.tactics?.habits;e&&(e.activeRead=null)}function Fo(t,e,r,a=null,i=null){let l=e.mind,s=l.tactics,n=s?.habits;if(!n||!n.activeRead)return;let o=n.activeRead;if(i&&o.habit!==i){n.activeRead=null;return}n.activeRead=null;let c=t?.rules?.tier??o.tier??"easy";if(c==="nightmare")return;let u=ei[c]??ei.easy;if(r){n.readsLanded++,n.cooldownUntil=Math.max(n.cooldownUntil,e.clock+u.cooldownSec*.75),n.lastRead&&(n.lastRead.outcome="caught");return}n.readsBaited++,n.evidence[o.habit]=0;let d=n.abandoned[o.habit];n.abandoned[o.habit]={until:nr(e.clock+u.abandonSec),fails:(d?.fails??0)+1},n.cooldownUntil=Math.max(n.cooldownUntil,e.clock+u.cooldownSec),n.lastRead&&(n.lastRead.outcome=a??"baited");let p=xn(n,c,e.clock);n.dominant=p?.habit??null,n.escapeSide=p?.side??0,a!=="parried"&&(l.openUntil=Math.max(l.openUntil??0,e.clock+.68),l.wait=Math.max(l.wait??0,e.clock+.74))}var pl={easy:{delay:13,pursuit:6.15,sprint:6.45,huntSprint:7.15,anticipation:.38,confirm:24},hard:{delay:11,pursuit:6.55,sprint:6.9,huntSprint:7.15,anticipation:.45,confirm:16},nightmare:{delay:9,pursuit:6.96,sprint:7.2,huntSprint:7.2,anticipation:.5,confirm:10}},en=8,xt=t=>Math.round(t*1e3)/1e3||0,W4=16;function yt(t,e,r,a){let i=ce(r),l=ie(r),s=t*i+e*l,n=t*t+e*e,o=Math.max(0,s*s+a*a-n);return Math.max(0,Math.sqrt(o)-s)}function Is(t){return t?t.frames?`copy:${t.weapon}:${t.id}${t.air?":air":""}`:t.id==="trapFinish"?"trapFinish":t.id==="counter"?"counter":t.clip==="combo_attack_01_04"?"sweep":t.clip==="combo_attack_01_03"||t.lunge?"pursuit":t.clip==="combo_attack_01_02"?"quick":t.clip==="combo_attack_01_01"?"opening":t.id??null:null}function O4(t){return{intent:"watch",exchange:0,side:ml(t,0,"stance",2)?1:-1,sample:null,vx:0,vz:0,drift:0,orbit:0,flight:0,pressure:0,escapes:[],lastEscape:-10,retreatReads:0,lastRetreatRead:-10,recentNative:[],lastChosenId:null,guards:0,rolls:0,seen:-1,lastAttack:-10,lastMeleeAttack:-10,lastMeleeStart:-10,observed:0,lastGuard:-10,lastRoll:-10,range:2.4,heavy:!1,missed:!1,gaveGround:-10,whiffs:0,reversals:0,feinted:-3,chaseResets:0,vxStep:0,vzStep:0,until:0,chasing:!1,lastMove:null,bait:!1,habits:D4()}}function qn(t){return{...t,streak:{...t.streak},context:{...t.context},alternatives:t.alternatives.slice(),candidates:t.candidates.map(e=>({...e}))}}function Kl(t,e){let r=t.mind;return r.choice=qn(e),r.choices||(r.choices=[]),r.choices.length>=W4&&r.choices.shift(),r.choices.push(qn(e)),qn(e)}function $4(t,e,r){let a=t.mind.tactics;if(!e)return;let i=a.recentNative??=[],l=Is(e);if(r==="predict"||e.frames||l==="counter"||l==="trapFinish"){i.length=0,a.lastChosenId=e.frames?"copy":l;return}i.push(l),i.length>2&&i.shift(),a.lastChosenId=e.native??l}var Ca=(t,e,r,a)=>ml(t.state.seed,e.exchange,r,a);function nt(t){t.vxStep=t.vzStep=0}function $t(t,e="circle",r=!1,a=0){let i=t.mind.tactics;a>0?(i.vxStep=ce(t.yaw)*a,i.vzStep=ie(t.yaw)*a):nt(i),(!r||i.sample&&t.ticks-i.sample.tick>30)&&(r||(i.vx=i.vz=i.orbit=i.flight=i.drift=0),i.sample=null),i.intent=e,i.chasing=r&&e==="pursue",i.bait=!1,i.until=t.mind.wait}function K1(t,e,r){let a=e.mind,i=a.tactics,{delay:l}=pl[t.rules.tier],s=ee(e,r),n=r.action;i.sample||(i.sample={x:r.x,z:r.z,tick:e.ticks,yaw:s});let o=i.sample,c=e.ticks-o.tick;if(c>=l){let p=c*t.tick,f=r.x-o.x,h=r.z-o.z,m=Math.min(1,6.1*p/Math.max(.01,ze(f,h))),v=f*m/p,x=h*m/p;i.vx=De(i.vx,v,.72),i.vz=De(i.vz,x,.72);let g=v*ce(o.yaw)+x*ie(o.yaw),w=v*ie(o.yaw)-x*ce(o.yaw);i.flight=De(i.flight,g,.62),i.drift=De(i.drift,w,.6),i.orbit=De(i.orbit,ht(o.yaw,s)/p,.56),i.pressure=Math.max(0,i.pressure-p*.47),i.guards=Math.max(0,i.guards-p*.15),i.rolls=Math.max(0,i.rolls-p*.16),i.chaseResets&&!a.cast&&((t.rules.tier==="hard"?i.pressure<.45:i.pressure===0)||e.clock-i.lastMeleeAttack>=3.4)&&(i.chaseResets=0),Object.assign(o,{x:r.x,z:r.z,yaw:s,tick:e.ticks})}if(n&&n.start!==i.seen&&r.clock-n.start>=l*t.tick){let p=e.clock-(r.clock-n.start);n.id==="guard"?(i.lastGuard=p,i.guards=Math.min(3,i.guards+1)):(n.id==="roll"||n.id==="dash")&&(i.lastRoll=p,i.rolls=Math.min(3,i.rolls+1)),i.seen=n.start}let u=a.cast;if(u?.origin&&u.index-u.delay===u.hits[0].frame){u.contactTick=e.ticks;let{x:p,z:f,yaw:h}=u.origin,m=(r.x-p)*ie(h)-(r.z-f)*ce(h),v=(r.x-p)*ce(h)+(r.z-f)*ie(h);Math.abs(m)>=.85&&(u.escape=Math.sign(m)),v>=.72&&Math.abs(m)<.85?u.retreatEscape=!0:v<.35&&(u.stoodGround=!0)}u?.hits?.length&&u.index-u.delay===u.hits.at(-1).frame&&(u.lastContactTick=e.ticks);let d=a.recording;o.ready&&e.ticks>=o.ready&&(o.ready=0,i.pressure=Math.min(4,i.pressure+1),i.lastAttack=e.clock,!o.ranged&&o.range<=4.35&&(i.lastMeleeAttack=e.clock,i.lastMeleeStart=o.meleeStart??-10),i.heavy=o.heavy,i.missed=o.missed,i.range=De(i.range,oe(o.range,1.4,4.2),.45)),d?.serial&&d.serial>i.observed&&(i.observed=d.serial,o.ready=e.ticks+l,o.range=d.range,o.ranged=d.hits.some(p=>!!p.bolt||(p.reach??0)>6),o.missed=d.outcome==="miss",o.heavy=d.hits.some(p=>p.heavy)||d.id!=="attack",o.meleeStart=Number.isFinite(d.start)?e.clock-(r.clock-d.start):-10),B4(t,e,r)}function ni(t,e){return ze(e.x,e.z)>t.rules.ring-2.1}function la(t,e,r,a=6.4){t.yaw+=oe(ht(t.yaw,e),-a*r,a*r)}function gn(t,e,r,a,i){let l=e.mind.tactics,s=ce(r),n=ie(r),o=s*a+n*i-l.vxStep,c=n*a-s*i-l.vzStep,u=oe(t.tick*24/Math.max(.01,ze(o,c)));l.vxStep+=o*u,l.vzStep+=c*u,e.x+=l.vxStep*t.tick,e.z+=l.vzStep*t.tick,$e(e,t.rules.ring),Xt(e,ze(l.vxStep,l.vzStep)>2.2?"run_combat_fast_loop":et.idle,t.tick)}function q4(t,e,r){let a=t.mind.tactics,i=le(t,e),l=i>3.7;if(a.openFloor=i>6.5,t.mind.wait=t.clock+(l?1.55:.8),$t(t,l?"study":"circle"),a.openingWait=t.mind.wait,a.until=t.clock+(l?1.08:.58),!r)return;let{route:s,left:n=0,right:o=0,dodges:c=0,counters:u=0,attacks:d=0}=r,p=Math.sign(o-n),f=Math.max(n,o)>=2?p*.5:0,h=Math.max(0,c-1),m=u>Math.max(d,h)?"feint":d>h?"withdraw":c||f?"intercept":"study";a.crossing={shoulder:p||(s==="mirrors"?1:s==="towers"?-1:a.side),plan:m,bias:f,until:t.clock+4}}function G4(t,e){let r=t.mind.tactics;(e.landed||!e.escape||t.clock-r.lastEscape>en)&&(r.escapes.length=0),e.retreatEscape?(r.retreatReads=Math.min(4,(r.retreatReads??0)+(e.landed?1:2)),r.lastRetreatRead=t.clock):(e.stoodGround||t.clock-(r.lastRetreatRead??-10)>en)&&(r.retreatReads=0),!(e.landed||!e.escape)&&(r.lastEscape=t.clock,r.escapes.push(e.escape),r.escapes.length>3&&r.escapes.shift())}function Y4(t,e){let r=e.at(-1);return t==="easy"?e.length===3&&e.every(a=>a===r)?r:0:r===e.at(-2)?r:t==="nightmare"&&e.length===3&&e[0]===r?-r:0}function V1(t,e=null,r=2){let a=t.mind,i=a.tactics;return a.spar||i.exchange<r||i.observed<2||i.pressure<1.15||t.clock-i.lastMeleeAttack>=3.4||i.range>3.65||(i.retreatReads??0)>=2?!1:!e||le(t,e)<=4.65}function J1(t,e,r){let a=t.mind.tactics;return a.observed>=2&&a.pressure>=e&&t.clock-a.lastMeleeAttack<r&&a.range<=3.75&&(a.retreatReads??0)<2}function mr(t,e=null){return V1(t,e,2)}function Io(t,e=null){let r=t.mind;if(r.spar||r.practiceExecution||r.bladePlan?.practice||!V1(t,e,1))return!1;let a=t.clock-r.tactics.lastRoll;return a>=0&&a<=.85}function Ta(t,e=null){if(!mr(t,e))return!1;let r=t.mind,a=r.tactics,i=a.habits?.evidence;return a.rolls>=1.05||a.escapes.length>=2||r.repeats>=2&&t.clock-a.lastRoll<=6.5||Math.max(i?.escapeLeft??0,i?.escapeRight??0)>=1.35}function N4(t,e,r,a=!1){let i=e.mind,l=i.tactics,s=!!r.landed,n=r.flank&&!s;if((n||!s)&&(i.chain=null),G4(e,r),X1(t,e,r),r.flank&&t.rules.tier!=="nightmare"){let L=Math.sign(r.bias||l.side||1),C=L>0?"escapeLeft":"escapeRight",A=l.habits?.activeRead;(!A||A.plan!=="flankCutoff"||A.habit!==C)&&Rl(t,e,C,L,"flankCutoff",e.yaw),Fo(t,e,s,s?"caught":"baited",C)}else r.move?.habitRead&&t.rules.tier!=="nightmare"&&Fo(t,e,s,s?"caught":r.outcome==="parried"?"parried":"baited",r.move.habitRead);l.whiffs=s?0:l.whiffs+1,l.reversals=0;let o=t.unit("p1"),c=l.pressure>1.35||l.heavy&&e.clock-l.lastAttack<2,u=l.guards>.48||l.rolls>.46,d=mr(e,o),p=Ta(e,o),f=i.combo?.active,h=!!f&&f.beats>=f.maxBeats,m=!s&&!n&&(r.outcome==="evaded"||!!r.escape&&e.clock-l.lastRoll<=.85),v=e.clock-l.lastRoll,x=t.rules.tier==="hard"&&!i.spar&&!i.practiceExecution&&!i.bladePlan?.practice&&l.exchange>=1&&J1(e,.45,3.4)&&v>=0&&v<=.85&&(!o||le(e,o)<=4.65),g=!h&&!r.move?.comboRole&&f?.phase!=="followup"&&f?.phase!=="finisher"&&(p||x)&&m&&(l.chaseResets??0)<1,w=!i.final&&!i.chain&&!i.mindgame?.active&&!i.arena?.active&&!i.adapt?.active&&!r.move?.windup,y=Mc(t,i)&&w&&!h&&a&&i.phase===2&&r.outcome!=="parried"&&(s||r.outcome==="evaded"&&(l.chaseResets??0)<1),b=s&&d||g||y;Ca(t,l,"shoulder",3)!==0&&(l.side*=-1),i.chain?l.intent="press":ni(t,e)?l.intent="escape":n||l.whiffs>=2&&!u?l.intent="watch":b?l.intent="press":c&&!l.bait?l.intent="withdraw":u||l.whiffs||Ca(t,l,"probe",4)<2?l.intent="circle":l.intent="watch",l.intent==="withdraw"&&(l.gaveGround=e.clock),l.chasing=y&&l.intent==="press",l.bait=!1;let k=s&&w&&(!i.combo?.active&&!u&&!c||d),M=!k&&w&&g,P=l.chasing&&!s;k&&l.intent==="watch"&&(l.intent="press"),M||P?l.chaseResets=(l.chaseResets??0)+1:(t.rules.tier==="hard"?s||l.pressure<.45||e.clock-l.lastMeleeAttack>=3.4:s||!p)&&(l.chaseResets=0);let z=k||M||l.chasing?(pl[t.rules.tier].confirm+Ca(t,l,"rest",6))*t.tick:(i.phase===2?.44:.66)+Ca(t,l,"rest",20)/60,S=s||M||l.chasing?0:n?.65:.28;i.wait=e.clock+(i.chain?.25:z+S),l.until=e.clock+(l.intent==="withdraw"?.61:l.intent==="watch"?.45:.74),n&&l.intent==="watch"&&(l.until=i.wait)}function Q1(t,e,r,a=0,i=1){let l=e.mind.tactics,s=pl[t.rules.tier].anticipation*i,n=le(e,r),o={x:r.x+l.vx*s,z:r.z+l.vz*s};$e(o,t.rules.ring-.45);let c=a||(l.bait&&e.mind.repeats>=2?e.mind.side*.24:0);if(n<2.8&&Math.abs(l.orbit)>.62&&Math.abs(l.drift)>1){let u=i<1?.58:.94;return ee(e,r)+oe(l.orbit*s+c,-u,u)}return ee(e,o)+c}function tn(t,e){return e.intent==="withdraw"&&e.missed&&e.lastAttack>e.gaveGround&&t.clock-e.lastAttack<.57}function Mc(t,e){return t.rules.tier==="hard"&&!e.spar&&!e.focus&&!e.practiceExecution&&!e.bladePlan?.practice}function yn(t,e,r){let a=e.mind,i=a.tactics,l=a.duelist,s=l?.spentAt>=0?e.ticks-l.spentAt:-1;return!!r?.ranged&&Mc(t,a)&&!i.exchange&&i.intent==="pursue"&&i.observed>=2&&l?.previous==="footwork"&&s>=0&&s<=150&&(a.airPursuit?.rangedSpam?.length??0)>=2}function H4(t,e,r,a){let i=e.mind,l=i.tactics;return l.intent==="pursue"&&i.duelist.previous==="footwork"&&(a<=4.5||!l.escapes.length&&!l.bait&&a<=12.5&&yn(t,e,r))}function ep(t,e,r,a,i=0,l=null){let s=e.mind,n=s.tactics,o=ee(e,r);n.crossing&&e.clock>=n.crossing.until&&(n.crossing=null),n.crossing?.plan==="withdraw"&&n.intent==="study"&&a<3.9&&e.clock<n.until&&(n.gaveGround=e.clock,n.intent="withdraw",n.until=e.clock+.54,s.wait=Math.max(s.wait,n.until));let c=Math.abs(n.drift)>1.9||Math.abs(n.orbit)>1.1,u=n.flight>1.3||c,d=u||a>6.5;n.escapes.length&&e.clock-n.lastEscape>en&&(n.escapes.length=0,n.intent==="cutoff"&&(n.intent="circle")),n.retreatReads&&e.clock-n.lastRetreatRead>en&&(n.retreatReads=0);let p=Ta(e,r);if(n.intent==="cutoff"&&t.rules.tier!=="nightmare"&&p&&(n.intent="press"),n.escapes.length>=2&&n.intent!=="cutoff"&&!s.chain&&!ni(t,e)&&!ni(t,r)&&!(t.rules.tier!=="nightmare"&&p)){let _=Y4(t.rules.tier,n.escapes),D=_>0?"escapeLeft":_<0?"escapeRight":null;_&&(t.rules.tier==="nightmare"||!D||!zc(n.habits,D,e.clock))&&(n.intent="cutoff",n.side=_,n.until=e.clock+.64)}if(n.intent!=="cutoff"&&ni(t,e)){let _=e.z*ce(o)-e.x*ie(o);Math.abs(_)>1.5&&(n.side=Math.sign(_))}let f=n.flight>1.3&&a>3.25&&(!n.whiffs||e.clock>=s.wait),h=s.phase>=1&&!s.spar&&!s.practiceExecution&&!s.bladePlan?.practice&&!n.whiffs&&!n.reversals&&e.clock>=s.wait&&a>3.9&&n.flight>.65;!s.final&&!s.chain&&!n.bait&&n.exchange&&!n.escapes.length&&!ni(t,e)&&(f||h)&&(n.intent==="circle"||n.intent==="withdraw"||n.intent==="watch")&&(n.intent="pursue",n.until=e.clock),n.intent!=="pursue"&&!s.chain&&!n.bait&&n.intent!=="cutoff"&&n.intent!=="withdraw"&&!ni(t,e)&&!p&&n.pressure>1.35&&e.clock-n.lastAttack<.32&&a<3.1&&e.clock-n.gaveGround>3.5&&e.clock>=s.wait-.34&&(n.gaveGround=e.clock,n.intent="withdraw",n.until=e.clock+.48,s.wait=Math.max(s.wait,n.until)),t.rules.tier==="hard"&&!s.spar&&!s.practiceExecution&&!s.bladePlan?.practice&&!s.final&&!s.rehearsal&&!s.mindgame?.active&&!s.arena?.active&&!s.adapt?.active&&!s.combo?.active&&!s.airPursuit?.active&&n.intent==="withdraw"&&!tn(e,n)&&e.clock>=n.until&&!n.bait&&!s.chain&&(mr(e,r)||a<=3.35&&n.flight<1.2&&J1(e,.7,2.2))&&(n.intent="press");let m=n.crossing?.shoulder??n.side,v=a>4.05&&(n.openFloor||c&&!n.crossing)&&e.clock-s.since>=.45;n.intent==="study"&&!n.exchange&&!l&&s.wait===n.openingWait&&!s.final&&(v||n.flight>1.3&&a>3.7)&&(n.intent="pursue",n.until=e.clock,s.wait=Math.min(s.wait,e.clock+pl[t.rules.tier].confirm*t.tick));let x=n.intent==="study"&&e.clock<n.until&&!u,g=n.intent==="watch"&&e.clock<n.until&&a<3.3&&n.flight<1.3,w=n.intent==="withdraw"&&e.clock<n.until&&a<3.9&&!ni(t,e),y=n.intent==="pursue",b=y||n.intent==="press",k=2.68;a<2.65&&(n.chasing=!1),a>3.25&&!x&&!w&&(n.chasing=!0);let M=n.chasing&&(d||n.flight>.7||a>5||y),P=M?Q1(t,e,r):o;la(e,P,t.tick);let z,S;if(x)z=oe((a-2.8)*1.6,0,1.65),S=m*.83;else if(w)z=oe((a-Math.max(3.55,n.range+.85))*3.6,-3.6,0),S=m*.6;else if(g)z=oe((a-2.35)*1.8,-.8,.8),S=m*1.35;else if(n.chasing){let _=pl[t.rules.tier],D=s.spar?_.sprint:_.huntSprint,R=M?y||a>6.5?D:_.pursuit:Qr[t.rules.tier].pace;z=oe((a-2.05)*4.2+Math.max(0,n.flight),0,R),S=M?0:m*.74}else{let _=b?1.9:n.bait?2.25:2.45,D=n.exchange&&e.clock>=s.wait&&a>k?Math.max(0,n.flight):0;z=oe((a-_)*3.4+D,-2.8,3.7);let R=n.intent==="escape"?3.8:n.intent==="cutoff"?2.95:1.75;S=m*(e.clock<n.until?R:.31)}if(gn(t,e,P,z,S),e.clock<s.wait||Math.abs(ht(e.yaw,o))>1.06)return!1;let L=n.recentNative??[],C=L.length>=2&&L[0]==="pursuit"&&L[1]==="pursuit",A=n.flight>2.5&&!c?3.45:4.05,T=k;if(!s.spar&&!n.escapes.length&&!n.bait&&n.intent!=="cutoff")if(yn(t,e,r)&&Math.abs(n.drift)>2.75)A=Math.min(A,2.65),T=Math.min(T,2.65);else if(n.flight>4.6&&!c&&y){let _=yt(r.x,r.z,o,t.rules.ring),D=Math.min(_,n.flight*.567);A=oe(5.65+.4-D,2.75,4.45)}else n.openFloor&&n.flight>1.3&&!c&&y?A=3.72:n.retreatReads>0&&!c?(T=C?2.42:3.3,A=Math.min(A,T)):s.phase>=1&&!s.practiceExecution&&!s.bladePlan?.practice&&!n.whiffs&&!n.reversals&&mr(e,r)&&n.flight<.65&&(T=Math.max(T,2.95));return a<=i||a<=(d||y&&M||n.bait||tn(e,n)?A:T)}function Do(t,e,r){let a=e.mind,i=a.tactics;if(a.chain||i.bait||i.intent==="cutoff"||i.exchange-i.feinted<2||le(e,r)>3.35)return!1;if(!i.exchange)return i.crossing?.plan==="feint";if(!a.spar&&i.observed>=2&&i.guards<=.36&&i.reversals<2&&i.range<=3.65&&i.flight<2.2&&i.pressure>=1&&e.clock-i.lastMeleeAttack<4.5)return!1;let l=i.guards>.36||i.rolls>.38||i.reversals>=2,s=!!a.mindgame?.respected&&i.exchange>=2&&Ca(t,i,"respectFeint",3)===0;return l||s||i.exchange>=2&&Ca(t,i,"feint",5)===0}function Q0(t){let e=t?.hits?.[0];return e?e.reach>6?Math.min(8.5,e.reach*.85):Math.min(6,e.reach+Math.min(2.6,t.forwardTravel??0)*.85):0}function U4(t,e,r,a,i,l){let s=e.mind,n=s.tactics,o=s.memory.findLast(d=>At(s,d)),c=o&&o.serial!==n.lastMove,u=Math.abs(n.drift)>2||Math.abs(n.orbit)>1.35;return n.intent==="cutoff"||n.bait&&(e.clock-n.lastRoll<.76||n.rolls>.45&&s.repeats>=2)||tn(e,n)?i:(n.exchange||n.intent==="pursue")&&u?a:n.flight>1.4||n.chasing&&n.whiffs?i:c&&(!n.whiffs||o.outcome==="hit"||n.exchange<2)?o:n.crossing?.plan==="intercept"?i:n.pressure>1.35||n.bait?l:o&&n.whiffs<2&&Ca(t,n,"recall",3)?s.memory.findLast(d=>At(s,d)&&d.outcome==="hit"&&d.serial!==n.lastMove)??o:n.exchange?[l,a,r][Ca(t,n,"cut",3)]:r}function tp(t,e,r,a){let i=e.mind,l=i.tactics,{opening:s,sweep:n,pursuit:o,quick:c,pursuitCut:u=null,shot:d=!1,reply:p=null}=a,f=r??t.unit("p1"),h=f?le(e,f):2.4,m=f?ee(e,f):e.yaw,v=yt(e.x,e.z,m,t.rules.ring),x=i.memory.findLast(Q=>At(i,Q)),g=x&&i.memory.findLast(Q=>At(i,Q)&&Q.outcome==="hit"&&Q.serial!==l.lastMove),w=d&&p&&At(i,p)?p:x,y=!!(x&&x.serial!==l.lastMove),b=Math.abs(l.drift)>1.85||Math.abs(l.orbit)>1.15,k=l.flight>1.35,M=l.flight>4.6,P=(l.retreatReads??0)>0,z=!!(l.chasing&&l.whiffs),S=l.intent==="cutoff",L=l.intent==="pursue",C=L&&i.duelist.previous==="footwork"&&h<=4.5,A=l.recentNative??[],T=A.at(-1)??null,_=T?A.length>=2&&A.at(-2)===T?2:1:0,D=f?Do(t,e,f):!1,R={gap:xt(h),flight:xt(l.flight),drift:xt(l.drift),orbit:xt(l.orbit),pressure:xt(l.pressure),whiffs:l.whiffs,retreatReads:l.retreatReads??0,escapes:l.escapes.length,charges:i.duelist.charges,intent:l.intent,rimClear:xt(v)};if(i.spar){let Q=U4(t,e,s,n,o,c),ne=Is(Q);return{move:Q,decision:{tick:e.ticks,exchange:l.exchange,source:"selector",chosen:Q.native??ne,attackKey:ne,role:ne==="sweep"?"sweep":ne==="pursuit"?"cutoff":ne==="quick"?"pressure":"opener",reason:"sparControl",seeded:!1,streak:{previousKey:T,runLength:_,capped:!1},context:R,eligibleCount:1,eligibleNativeCount:Q.frames?0:1,alternatives:[],candidates:[{id:Q.native??ne,attackKey:ne,role:"spar",native:!Q.frames,eligible:!0,rejectReason:null,score:1}]}}}let I=[],j=(Q,ne,ke,Re,Te,Ee)=>{I.push({id:Q,move:ne,attackKey:ne?Is(ne):null,role:ke,native:Re,eligible:Te,rejectReason:Te?null:Ee,score:null})},B=d?w?.hits?.[0]?.reach??0:Q0(w)+.25;w?S?j("copy",w,"mirror",!1,!1,"cutoffLocked"):At(i,w)?h>B?j("copy",w,"mirror",!1,!1,"outOfRange"):j("copy",w,"mirror",!1,!0,null):j("copy",w,"mirror",!1,!1,"copyUnavailable"):j("copy",null,"mirror",!1,!1,"noCopy"),j("pursuit",o,"cutoff",!0,S||h<=(k||L?4.45:4.15),"outOfRange");let O=k||P?2.45:3.15;u?S?j("closeCut",u,"lunge",!0,!1,"cutoffLocked"):l.escapes.length?j("closeCut",u,"lunge",!0,!1,"escapeReadActive"):l.bait?j("closeCut",u,"lunge",!0,!1,"baitLocked"):v<2.65?j("closeCut",u,"lunge",!0,!1,"rimBlocked"):h<O?j("closeCut",u,"lunge",!0,!1,"tooClose"):h>(M?5.55:4.55)?j("closeCut",u,"lunge",!0,!1,"outOfRange"):j("closeCut",u,"lunge",!0,!0,null):j("closeCut",null,"lunge",!0,!1,"unavailable"),S?j("sweep",n,"sweep",!0,!1,"cutoffLocked"):l.flight>2.5&&!b&&h>2.65||P&&h>2.58?j("sweep",n,"sweep",!0,!1,"tooSlowForRetreat"):h>3.75?j("sweep",n,"sweep",!0,!1,"outOfRange"):j("sweep",n,"sweep",!0,!0,null),S?j("quick",c,"pressure",!0,!1,"cutoffLocked"):l.flight>1.4&&h>2.15||P&&h>2.05?j("quick",c,"pressure",!0,!1,"tooSlowForRetreat"):h>3.05?j("quick",c,"pressure",!0,!1,"outOfRange"):j("quick",c,"pressure",!0,!0,null),S?j("opening",s,"opener",!0,!1,"cutoffLocked"):b?j("opening",s,"opener",!0,!1,"tooSlowForOrbit"):l.flight>1.2||P?j("opening",s,"opener",!0,!1,"tooSlowForRetreat"):h>3.15?j("opening",s,"opener",!0,!1,"outOfRange"):j("opening",s,"opener",!0,!0,null),j("feint",null,"delay",!1,D,h>3.35?"outOfRange":"notTriggered");let W=Q=>I.find(ne=>ne.id===Q),U=!1;if(!S&&_>=2&&T&&I.filter(Q=>Q.native&&Q.eligible&&Q.attackKey!==T).length>0)for(let Q of I)Q.native&&Q.eligible&&Q.attackKey===T&&(Q.eligible=!1,Q.rejectReason="streakCap",U=!0);let X=I.filter(Q=>Q.eligible&&Q.move),K=X.filter(Q=>Q.native);for(let Q of X){let ne=2,ke=T&&Q.attackKey===T;Q.id==="copy"?ne=d?6:y&&(!l.whiffs||x.outcome==="hit"||l.exchange<2)?4.8:2.1:Q.id==="pursuit"?S?ne=7:b?ne=3.45+(h>=2.2?.45:0)+(l.whiffs?.35:0)-(ke?1.4:0):k||P||L||z?ne=(k&&!M&&!l.openFloor&&!P&&!l.whiffs&&h<=4.15?4.8:z&&!P?4.4:3.55)+(h<=3.15?.65:-.25)+(P?.45:0)+(z?.45:0)-(ke?1.2:0)-(l.lastChosenId==="pursuit"?.55:0):ne=2.05+(h>2.65?.85:0)+(l.crossing?.plan==="intercept"?1.8:0)-(ke?1.1:0):Q.id==="closeCut"?M?ne=6.2-(ke?1.2:0)-(l.lastChosenId==="pursuitCut"?.6:0):C&&h>2.85&&h<=4.05&&Math.abs(l.drift)<1.9&&l.flight<1.3?ne=5.4:k||P||L||z?ne=(k&&!M&&!l.openFloor&&!P&&!l.whiffs&&h<=4.15?2.6:3.9)+(h>=2.65?.85:-.15)+(P?.6:0)-(ke?1.25:0)-(l.lastChosenId==="pursuitCut"?.6:0):b?ne=3.25+(h>=2.4?.7:-.35)-(ke?1.45:0)-(l.lastChosenId==="pursuitCut"?.65:0):ne=2.1+(h>=2.75?.95:-.6)-(ke?1.1:0):Q.id==="sweep"?b?ne=l.exchange?2.75+(Math.abs(l.orbit)>1.8?.35:0)-(ke?2.45:0):5.2:k||P||L?ne=2.95+(P&&h<=2.4?.85:-.2)-(ke?2.2:0):ne=2.25-(ke?1.8:0):Q.id==="quick"?b?ne=3.2+(h<=2.75?.55:-.65)+(l.pressure>.8?.45:0)-(ke?1.5:0):l.pressure>1.35||l.bait?ne=4.3-(ke?1.2:0):k||P||L?ne=2.45+(h<=2?.7:-.5)-(ke?1.35:0):ne=2.4-(ke?1.1:0):Q.id==="opening"&&(ne=l.exchange?2.35-(ke?1.15:0):4.9),Q.score=xt(ne)}let F=null,Z="seededMix",Y=!1,q=W("copy"),G=W("pursuit"),V=W("closeCut"),se=W("sweep"),re=W("quick"),H=W("opening");if(d&&q?.eligible)F=q,Z="rangedCopy";else if(S&&G?.eligible)F=G,Z="flankCutoff";else if(l.bait&&(e.clock-l.lastRoll<.76||l.rolls>.45&&i.repeats>=2)&&G?.eligible)F=G,Z="baitCatch";else if(tn(e,l)&&(G?.eligible||V?.eligible))F=G?.eligible?G:V,Z="punishOverextend";else if(C&&!l.bait&&h>2.85&&h<=4.05&&Math.abs(l.drift)<1.9&&l.flight<1.3&&V?.eligible)F=V,Z="closingCarryLunge";else if(yn(t,e,r)&&!l.escapes.length&&!l.bait&&Math.abs(l.drift)>2.75&&se?.eligible)F=se,Z="rangedDashSweep";else if(q?.eligible&&y&&(!l.whiffs||x.outcome==="hit"||l.exchange<2))F=q,Z="freshCopy";else if(b)if(!l.exchange&&se?.eligible)F=se,Z="orbitOpenSweep";else{let Q=K.slice().sort((Re,Te)=>Te.score-Re.score),ne=Q[0],ke=ne?Q.filter(Re=>ne.score-Re.score<=.85):[];ke.length>1?(F=ke[Ca(t,l,"orbitMix",ke.length)],Y=!0,Z=U?"streakBreakOrbit":F.id==="sweep"?"orbitSweepMix":F.id==="quick"?"orbitPressure":"orbitCutoff"):ne&&(F=ne,Z=K.length===1?"onlySafeMove":U?"streakBreakOrbit":"orbitCutoff")}else if(t.rules.tier==="hard"&&!l.exchange&&L&&!l.bait&&!l.crossing&&!l.escapes.length&&l.flight<-1.8&&h<=2.9&&re?.eligible)F=re,Z="rushIntercept";else if(k||P||L||z){let Q=K.slice().sort((Re,Te)=>Te.score-Re.score),ne=Q[0],ke=ne?Q.filter(Re=>ne.score-Re.score<=.7):[];ke.length>1?(F=ke[Ca(t,l,"pursueMix",ke.length)],Y=!0,Z=U?"streakBreakPursuit":P?"retreatPunish":"pursuitMix"):ne&&(F=ne,Z=K.length===1?"onlySafeMove":M?"pursuitLunge":P?"retreatPunish":"pursuitIntercept")}else if(l.crossing?.plan==="intercept"&&G?.eligible)F=G,Z="crossingIntercept";else if((l.pressure>1.35||l.bait)&&re?.eligible)F=re,Z="pressureQuick";else if(q?.eligible&&l.whiffs<2&&Ca(t,l,"recall",3)){let Q=g&&h<=Q0(g)+.25?g:q.move,ne=Is(Q);q.attackKey=ne,F={...q,move:Q,attackKey:ne},Z="copyRecall",Y=!0}else if(!l.exchange&&H?.eligible)F=H,Z="neutralOpener";else{let Q=[re,se,H][Ca(t,l,"cut",3)];if(Q?.eligible&&!(Q.id==="sweep"&&T==="sweep"&&K.length>1))F=Q,Y=!0,Z=U?"streakBreakNeutral":"seededNeutral";else{let ne=K.slice().sort((Te,Ee)=>Ee.score-Te.score),ke=ne[0],Re=ke?ne.filter(Te=>ke.score-Te.score<=.65):[];Re.length>1?(F=Re[Ca(t,l,"neutralMix",Re.length)],Y=!0,Z=U?"streakBreakNeutral":"seededNeutral"):ke&&(F=ke,Z=K.length===1?"onlySafeMove":U?"streakBreakNeutral":"neutralBest")}}F||(F=X[0]??{id:"pursuit",move:o,attackKey:"pursuit",role:"cutoff",native:!0},Z="fallbackSafe");let te=I.filter(Q=>Q.eligible&&Q.id!=="feint"),ve=te.filter(Q=>Q.id!==F.id).map(Q=>Q.id),Pe={tick:e.ticks,exchange:l.exchange,source:"selector",chosen:F.id,attackKey:F.attackKey,role:F.role,reason:Z,seeded:Y,streak:{previousKey:T,runLength:_,capped:U},context:R,eligibleCount:te.length,eligibleNativeCount:K.length,alternatives:ve,candidates:I.map(({id:Q,attackKey:ne,role:ke,native:Re,eligible:Te,rejectReason:Ee,score:fe})=>({id:Q,attackKey:ne,role:ke,native:Re,eligible:Te,rejectReason:Ee,score:fe}))};return{move:F.move,decision:Pe}}function ap(t,e,r,a,i,l,s=null){return tp(t,e,s?.player??t.unit("p1"),{opening:r,sweep:a,pursuit:i,quick:l,pursuitCut:s?.pursuitCut??null,shot:!!s?.shot,reply:s?.reply??null}).move}function Z4(t,e,r,a,i){let l=e.mind.tactics,s=a.plant-i,n=le(e,r),o=a.orbitScale??1,c=a.leadAim!=null?a.leadAim:a.flank?ee(e,r)+a.bias:a.move?.habitBias?ee(e,r)+a.move.habitBias:a.intercept?Q1(t,e,r,a.bias,o):ee(e,r);if(la(e,c,t.tick,a.pivot?12.8:6.4),s<=0){a.flank||(a.origin={x:r.x,z:r.z,yaw:ee(e,r)}),nt(l);return}if(a.move.airborne||a.move.air)return;let u=a.intercept&&(l.flight>1.3||!!a.move.fullLunge),d=pl[t.rules.tier],p=e.mind.spar?d.sprint:d.huntSprint,f=u?p:a.intercept?d.pursuit:3.9,h=oe((n-a.range)*5+(a.intercept?Math.max(0,l.flight)*(u?1.5:1):0),0,f),m=a.move.fullLunge?Math.min(1,s/5):Math.min(1,s/7);gn(t,e,c,h*m,0)}var Pc=7.5,rp=5.4,xl={easy:{lead:30,perfect:12,cooldown:20,power:72,delay:13,commit:21,reach:1.16,pursuit:7,predict:8},hard:{lead:20,perfect:10,cooldown:16,power:91,delay:11,commit:16,reach:1.28,pursuit:9,predict:15},nightmare:{lead:20,perfect:10,cooldown:13,power:110,delay:9,commit:13,reach:1.32,pursuit:10,predict:13,feint:47}},Ua=({x:t,z:e})=>({x:t,z:e}),eu=t=>{let{yaw:e}=dt(t);return{pane:t,yaw:e,x:-or*ce(e),z:-or*ie(e)}},ur=(t,e,r,a,i)=>t.emit("morrow",e,a.x,0,a.z,{cue:r,...i});function na(t,e,r,a=0){return{x:t.x+ce(e)*r+ie(e)*a,z:t.z+ie(e)*r-ce(e)*a}}function wa(t,e,r,a,i){t.x=De(e.x,r.x,a),t.z=De(e.z,r.z,a),$e(t,i)}function Vr(t,e,r){t.stage=e,t.frame=t.progress=0,t.frames=r}function Dr(t,e,r){let a=e.mind,i=a.tactics,l=le(e,r);if(a.focus||a.phase>=2||a.broken>=7||l>6.2||e.clock<a.executionAt||!a.practiceExecution&&(!i.exchange||i.observed<2||e.clock-i.lastAttack>2.15||!(i.pressure>=.95||i.heavy||i.missed)))return;let s=Vi(a.panes,e,r,()=>!0),n=Vi(a.panes,r,e,(y,b)=>b!==s&&y.move&&ie(ee(r,dt(b))-ee(r,e))>.62),o=n>=0?n:Vi(a.panes,r,e,(y,b)=>b!==s);if(s<0||o<0)return;let c=ee(e,r),u=l>4.05&&t.rules.tier!=="easy"?"tackle":"shove",{spacing:d,contact:p}=_i(u+"_a"),f={...Ua(r),y:0},h=na(f,c,-d),m=xl[t.rules.tier],v=Math.max(m.lead,Math.ceil(le(e,h)/(Pc*t.tick))),x=Math.round(p/t.tick),g=u==="shove"?m.commit:x,w={radius:e.radius,entry:eu(s),exit:eu(o),take:u,yaw:c,mark:f,origin:h,reach:m.reach,locked:!1,feint:!1,ghost:null,samples:[Ua(r)],spacing:d,prepare:v,contact:p,lead:v+x-g,rush:g,reversed:!1,perfect:!1,steer:0};return Vr(w,"windup",w.lead),w}function X4(t,e,r){let a=e.mind;a.execution=r;let i=r.take==="tackle"?.66:r.spacing;e.radius=Math.max(0,i-t.unit("p1").radius),a.practiceExecution=!1,a.executionAt=e.clock+xl[t.rules.tier].cooldown,a.warning={...Ua(r.mark),yaw:r.yaw,halfAngle:mt,reach:r.reach,locked:!1,perfect:!1,kind:"execution",progress:0},nt(a.tactics),a.tactics.exchange++,e.yaw=r.yaw,ur(t,e,"execution",r.mark)}function K4(t,e,r,a,i){let l=xl[t.rules.tier],s=a.samples;if(s.push(Ua(r)),s.length>l.delay+7&&s.shift(),i===l.feint&&(a.ghost={...a.mark},a.feint=!0,ur(t,e,"feint",a.ghost)),a.feint&&i>l.feint-9)return;a.feint=!1;let n=s.length-1-l.delay;if(n<=0)return;let o=s[n],c=s[0],u=Math.min((l.delay+l.predict)/n,1.95/Math.max(.001,le(o,c))),d={x:o.x+(o.x-c.x)*u,z:o.z+(o.z-c.z)*u},p=Math.min(.5,l.pursuit*t.tick/Math.max(.001,le(a.mark,d)));wa(a.mark,a.mark,d,p,t.rules.ring);let f=5.4*t.tick;if(a.yaw+=oe(ht(a.yaw,ee(e,a.mark)),-f,f),a.origin=na(a.mark,a.yaw,-a.spacing),a.take==="shove"){let h=(Pc*(i-l.commit)+rp*l.commit)*t.tick,m=le(e,a.origin);m>h&&(wa(a.origin,e,a.origin,h/m,t.rules.ring),Object.assign(a.mark,na(a.origin,a.yaw,a.spacing)),$e(a.mark,t.rules.ring))}i===l.commit&&(a.locked=!0,a.samples=null,ur(t,e,"commit",a.mark)),Object.assign(e.mind.warning,{x:a.mark.x,z:a.mark.z,yaw:a.yaw,locked:a.locked})}function V4(t,e,r,a){let{ring:i}=t.rules,l=Pc*t.tick,s=Math.max(1,a.prepare-a.frame+1),n=Math.min(1/s,l/Math.max(.001,le(e,a.origin))),o=Ua(e);if(e.yaw=a.yaw,wa(e,e,a.origin,n,i),a.take==="shove"&&le(e,r)<Math.min(a.spacing,le(o,r))){let u=na(r,ee(r,e),a.spacing);wa(e,o,u,Math.min(1,l/Math.max(.001,le(o,u))),i)}let c=le(o,e)>.001;a.progress===1||a.frame>=a.prepare&&!c?ae(e,_i(a.take+"_a").clip,(a.frame-a.prepare)*t.tick):c?Xt(e,"run_combat_fast_loop",t.tick):ae(e,"parry_l",Math.min(.24,a.frame*t.tick))}function an(t,e,r,a,i,l,s,n=1){let o=_i(a,i),c=na(e,r,o.forward,o.lateral);wa(t,s??c,c,n,l),t.yaw=r+o.yaw,ae(t,o.clip,i)}function J4(t,e,r,a){let i=e.mind,l=xl[t.rules.tier],s=le(r,a.mark)<=i.warning.reach;i.warning=null,a.perfect=!1;let n=s&&eh(t,r,{power:l.power,parry:!0,clearance:1.12});if(n==="parried"){if(i.tactics.reversals++,r.clock-r.action.start>=l.perfect*t.tick-1e-9){lo(t,r,e);return}lo(t,r,null,!0),a.reversed=!0,[a.entry,a.exit]=[a.exit,a.entry]}else if(n!=="hurt"){n==="evaded"&&th(t,r),ur(t,e,"evade",r),e.radius=a.radius,a.miss=a.take==="tackle"?"slide":"pivot",a.start=Ua(e),Vr(a,"miss",Math.round(va(a.miss).end/t.tick));return}r.held=!0,r.action=r.queue=r.airJump=r.stride=null,r.air=r.trail=r.combo=0,r.dashing=r.airSpent=!1,To(t,e,r),e.solid=!1,e.recoil=r.recoil=null,r.hitstop=e.hitstop=a.reversed?.083:.05;let o=a.reversed?r:e,c=a.reversed?e:r;a.start={...Ua(o),y:o.y},a.caught={...Ua(c),y:c.y},a.leadYaw=a.yaw+(a.reversed?mt:0);let u=_i(a.take+"_a",a.contact),d=na(o,a.leadYaw,u.spacing-u.forward,-u.lateral);a.socket={x:De(d.x,c.x,.5),z:De(d.z,c.z,.5)},a.base=na(a.socket,a.leadYaw,-u.spacing),a.mark={...a.caught},ur(t,e,a.reversed?"turnback":"clinch",c),Vr(a,"clinch",a.take==="tackle"?6:a.reversed?10:12)}function Q4(t,e,r,a){let i=Ce(e.progress*1.6),l=e.contact+e.frame*t.tick;if(an(r,e.base,e.leadYaw,e.take+"_a",l,t.rules.ring,e.start,i),an(a,e.socket,e.leadYaw+mt,e.take+"_v",l,t.rules.ring,e.caught,i),r.y=e.start.y*(1-i),a.y=e.caught.y*(1-i),e.progress<1)return;e.release=l,e.sinceRelease=0,e.from=Ua(a),e.to=na(e.entry,e.entry.yaw,.41),e.launchYaw=ee(e.from,e.to),e.follow=Ua(r);let s=e.reversed?oe(le(e.from,e.to)/34,.18,.28):oe(le(e.from,e.to)/30,.2,.36);Vr(e,"launch",Math.round(s/t.tick))}function ey(t,e,r){let a=e.sinceRelease+=r.tick;if(e.take==="tackle"){let i=va("slide",a);if(wa(t,e.follow,na(e.follow,e.leadYaw,i.forward,i.lateral),1,r.rules.ring),a<=i.end)ae(t,i.clip,a),t.yaw=e.leadYaw;else{t.yaw=e.leadYaw+mt;let l=r.content.weapons.get(t.weapon).idle;Xt(t,l,r.tick)}}else an(t,e.base,e.leadYaw,"shove_a",e.release+a,r.rules.ring)}var Vl=15/30,Jl=va("push",Vl),jo=va("push",Jl.end),Ds=jo.end-Vl,ip=Ds+.4,js=.26,lp=.08,sp=1.65,tu=1.55;function ty(t,e,r,a){let i=r.progress;if(r.stage==="launch"){let l=(r.frame-r.frames)*t.tick+.23333333333333334;if(l<0?ae(a,_i(r.take+"_v").clip,r.release+r.frame*t.tick):ae(a,va("push").clip,l),wa(a,r.from,r.to,i*(1.32-.32*i),t.rules.ring),a.yaw=r.leadYaw+mt+ht(r.leadYaw,r.launchYaw)*Ce(i),a.y=1.05*i+.6*ce(mt*i),a.opacity=1-Ce((i-.84)/.16),i<1)return;if(ur(t,e,"ingress",r.entry,{pane:r.entry.pane}),r.reversed){e.present=!1;let s=pn(e.mind,r.entry.pane);ur(t,e,"shatter",r.entry,{pane:s,site:r.entry})}Vr(r,"through",r.reversed?9:13)}else if(r.stage==="through"){if(a.opacity=0,i<1)return;r.lip=na(r.exit,r.exit.yaw,.41),r.outYaw=r.exit.yaw+r.steer*.48,r.floor=na(r.lip,r.outYaw,4.45),wa(a,r.lip,r.lip,1,t.rules.ring),a.yaw=r.outYaw+mt,ur(t,e,"egress",r.exit,{pane:r.exit.pane}),Vr(r,"exit",r.reversed?8:10)}else{if(wa(a,r.lip,r.floor,i*(1.26-.26*i),t.rules.ring),a.y=1.05*(1-i*i),a.opacity=Ce(i/.24),ae(a,va("push").clip,De(7/30,Vl,i)),i<1)return;r.rest=na(r.floor,r.outYaw,Jl.forward-jo.forward,Jl.lateral-jo.lateral);let l=r.reversed?ip+va("rise").end:js+lp+va("rise").end/sp;Vr(r,"recover",Math.round(l/t.tick)),ur(t,e,"slam",a);let s=r.reversed?t.events.at(-1):null;r.reversed?(e.present=!0,t.unit("p1").held=!1):t.emit("hurt",a,a.x,.24,a.z);let n=td(t,a,r.reversed?88:xl[t.rules.tier].power);s&&(s.reversed=!0,s.damage=n)}}function np(t,e,r){return!!t.held&&e?.stage==="recover"&&!e.reversed&&!e.rise&&!e.dodge&&uf(r)&&Hu(t.decks[t.weapon].cooldown[r]??0,t.clock)}function ay(t,e,r,a){let i=a?.dodge&&!e.pressed.dodge;if(e.pressed.dodge=!!a?.dodge,r.rise||r.dodge)return;let l=a?.skills??(i?[{action:"roll"}]:[]);for(let s of l){if(s.up||!s.action||s.cancel)continue;let n=t.skill(e,s.action);if(n?.weapon===e.weapon&&np(e,r,n.id)){r.dodge=n.id;return}}}function ry(t,e,r,a){let i=e.frame*t.tick,l=e.reversed?Ds:js,s=e.reversed?ip:e.dodge?js:js+lp;if(r.yaw=e.outYaw+mt,i<=l){let p=l>0?i/l:1,f=va("push",Vl+p*Ds),h=na(e.floor,e.outYaw,Jl.forward-f.forward,Jl.lateral-f.lateral);wa(r,h,h,1,t.rules.ring),ae(r,f.clip,Vl+p*Ds);return}if(i<s){ae(r,va("prone").clip,i-l);return}e.rise||(e.rise="rise",e.riseAt=Math.min(i,s),!e.reversed&&e.dodge&&Hu(r.decks[r.weapon].cooldown[e.dodge]??0,r.clock)&&(Sf(t,r,r.weapon,e.dodge),e.rise="roll",e.riseAt=Math.max(s,i-t.tick),e.frames=Math.round((e.riseAt+va(e.rise).end/tu)/t.tick),e.progress=oe(e.frame/e.frames)));let n=e.reversed?1:e.rise==="roll"?tu:sp,o=(i-(e.riseAt??s))*n,c=va(e.rise,o),u=na(e.rest,e.outYaw,-c.forward,-c.lateral);wa(r,u,u,1,t.rules.ring),ae(r,c.clip,o);let d=e.rise==="roll"?.57:1.05;r.yaw+=ht(r.yaw,ee(r,a))*Ce((o-d)/(c.end-d))}function iy(t,e,r){let a=e.mind,i=a.execution,{ring:l}=t.rules;if(i.progress=oe(++i.frame/i.frames),i.stage==="windup"||i.stage==="rush"){let o=i.stage==="windup"?i.frame:i.lead+i.frame;if(a.warning.progress=o/(i.lead+i.rush),i.locked||K4(t,e,r,i,i.lead+i.rush-o),i.stage==="windup")V4(t,e,r,i),i.progress===1&&Vr(i,"rush",i.rush);else{let c=i.frames-i.frame;if(i.take==="shove"){let u=Math.min(1/(c+1),rp*t.tick/Math.max(.001,le(e,i.origin)));wa(e,e,i.origin,u,l),ae(e,_i("shove_a").clip,i.contact-c*t.tick)}else{let u=Ua(e);an(e,i.origin,i.yaw,"tackle_a",i.frame*t.tick,l);let d=11*t.tick,p=le(u,e);p>d&&wa(e,u,e,d/p,l)}!i.perfect&&c<=xl[t.rules.tier].perfect&&(a.warning.perfect=i.perfect=!0,ur(t,e,"catch",e)),i.progress===1&&J4(t,e,r,i)}return}if(i.stage==="miss"){let o=i.frame*t.tick,c=va(i.miss,o);return wa(e,i.start,na(i.start,i.yaw,c.forward,c.lateral),1,l),ae(e,c.clip,o),e.yaw=i.yaw+c.yaw,i.progress===1?(i.miss==="slide"&&(e.yaw+=mt,ae(e,"idle_combat",0,!0)),.48):void 0}let s=i.reversed?r:e,n=i.reversed?e:r;if(i.stage==="clinch")Q4(t,i,s,n);else if(i.stage==="recover"){if(i.reversed||(Xt(e,"idle_combat",t.tick),wt(e,r,.18)),ry(t,i,n,s),i.progress===1)return e.solid=!0,r.held=!1,i.reversed?.86:.26}else ey(s,i,t),ty(t,e,i,n);Object.assign(i.mark,{x:n.x,y:n.y,z:n.z})}var op={easy:{stock:1,refill:200,rest:71,read:1,angle:0},hard:{stock:2,refill:161,rest:48,read:2,angle:1},nightmare:{stock:3,refill:135,rest:35,read:3,angle:2}};function ly(t){return{charges:op[t].stock,next:0,ready:0,count:0,last:-1,active:null,close:!1,previous:null,spentAt:-1,answered:-1}}function sy(t,e,r,a,i){let l=e.mind.tactics,s=ee(r,e),n=ee(e,r),o=.28,c=r.x+l.vx*o,u=r.z+l.vz*o,d=le(r,e),p,f=-1/0;for(let h=0;h<8;h++){let m=xr(t,e,r,h);if(!m)continue;let v=m.endX-c,x=m.endZ-u,g=v*ie(s)-x*ce(s),w=ze(v,x),y=t.rules.ring-ze(m.endX,m.endZ);if(i&&w>d-1.1||a?.area&&w<a.range+.25||!i&&!a?.area&&Math.abs(g)<1.25)continue;let b=l.drift>1?1:l.drift<-1?-1:l.side,k=Math.max(0,2.5-y)*2+Math.abs(w-2.2)*(i?1.25:.74)+(w<1.6?1:0),M=Math.min(2.4,Math.abs(g))*(a?.area?.2:i?.98:1)-k+(g*b<0?.37:0)+(a?.area?Math.min(w-a.range,1.5):0);M<=f||(f=M,p=m)}return p&&(p.line=n,p.avoid=a?.start??-1,p.area=!!a?.area,p.press=i),p}function rn(t,e,r,a){let i=t.mind.duelist;i.charges===e.stock&&(i.next=t.ticks+e.refill),i.charges--,i.ready=t.ticks+e.rest,i.count++,i.last=a?.start??i.last,i.active=r,i.spentAt=t.ticks,i.close=!1,nt(t.mind.tactics)}function is(t,e){let r=e.mind.duelist,a=op[t.rules.tier];for(;r.charges<a.stock&&e.ticks>=r.next;)r.charges++,r.next+=a.refill;return a}function Wa(t,e){let r=e.mind.duelist;return is(t,e),r.charges>0&&e.ticks>=r.ready}function Sc(t,e,r,a){return wn(t,e,r,"combo",a,null)}function Wl(t,e,r,a,i=null){return wn(t,e,r,"mindgame",a,i)}function wn(t,e,r,a,i,l){let s=e.mind.duelist,n=is(t,e);if(s.charges<=0||e.ticks<s.ready||!r)return!1;r[a]=i,l&&(r.line=ee(e,l),r.avoid=l.start??-1,r.area=!!l.area),rn(e,n,r,l);let o=e.yaw+r.dir*mt/4;return t.emit("morrow",e,e.x,.08,e.z,{cue:"quickstep",dir:r.dir,yaw:o,length:ze(r.endX-e.x,r.endZ-e.z)}),s.previous="footwork",ae(e,r.clip,0),!0}function ny(t,e,r){return wn(t,e,r,"arena","arenaFlank",null)}function oy(t,e,r,a,i=null){return r?(r.line=i??e.yaw,r.adaptSlip=!0,r.area=!1,wn(t,e,r,"adapt",a,null)):!1}function cy(t,e,r,a,i=!1){let l=e.mind.duelist,s=is(t,e);if(l.charges<=0||e.ticks<l.ready)return!1;let n=Jd(e,{ranged:!1,eta:i?6:12},r,i);return n.adapt=a,rn(e,s,n,null),l.previous="ward",mc(t,e,n),!0}function uy(t,e,r,a,i){let l=e.mind,s=l.tactics,n=l.duelist,o=is(t,e),c=!!i?.defendOnly||!!l.chain;if(!n.charges||e.ticks<n.ready||s.bait||s.intent==="cutoff"||l.routePane>=0||l.practiceExecution||l.bladePlan?.practice||l.verdict||l.rehearsal||l.final)return;let u=le(r,e),d=l.wait-e.clock;n.close&&(u<=4.5||e.clock-l.since>.36)&&(n.close=!1);let p=!s.exchange&&!n.count?s.intent==="study"?1.4:.67:s.whiffs?0:.32;if(d>p)return;let f=a&&a.start!==n.last&&u<=a.range+.38&&a.eta<=22&&(a.ranged||a.eta>0)&&ie(ee(e,a)-e.yaw)>.2;if(f&&a.ranged&&u<=4.5&&n.answered===s.exchange||n.close&&d>0&&f&&a.ranged)return;let h=!l.spar&&!a&&!s.exchange&&!n.count&&s.intent==="pursue"&&u>7.15&&s.flight>2.5&&Math.abs(s.drift)<1.5&&!s.crossing&&ie(ee(e,r)-e.yaw)>.96||!a&&d<=0&&u>7.35&&s.flight>2.5&&Math.abs(s.drift)<1.5&&s.intent==="pursue"&&!s.crossing&&ie(ee(e,r)-e.yaw)>.96,m=!l.spar&&!f&&d<=0&&u>4.2&&!s.escapes.length&&(s.retreatReads??0)>=1&&s.intent!=="withdraw"&&s.exchange>=1,v=h||m||(!f||n.close&&a.ranged)&&d<=0&&u>4.5&&(s.exchange||l.spar||n.close)&&(n.close||s.flight>1.25&&s.exchange&&!s.escapes.length||u>7.5&&s.observed&&s.intent!=="withdraw"),x=!v&&!f&&d<.16&&u<3.35&&s.exchange&&s.pressure>1.25&&!s.escapes.length&&s.lastAttack>l.since-.7&&(n.previous!=="footwork"||e.ticks-n.spentAt>135)&&(o.angle===2||s.intent==="withdraw");if(!f&&(c||l.combo?.active||l.mindgame?.active||l.arena?.active||l.adapt?.active)||!f&&!v&&!x||x&&!l.spar&&d>0&&Dr(t,e,r))return;let g=f?a:null,w=ml(t.state.seed,n.count,"blade",4),y=g&&!g.ranged&&!g.area&&w<o.read,b=g&&g.eta>=10&&(g.area||!g.ranged&&(g.heavy||n.previous==="ward"||w>=o.read)||g.ranged&&n.previous==="ward"&&o.angle&&u>4.5);if(v||b||x){let M=h?xr(t,e,r,0,{fullStride:!0}):sy(t,e,r,g,!!v||!!g?.ranged);if(M){h?Object.assign(M,{fullStride:!0,press:!0,avoid:-1}):m&&Object.assign(M,{press:!0,retreatDrive:!0}),rn(e,o,M,g);let P=e.yaw+M.dir*mt/4;if(!l.spar&&(h||m)){let z=yt(e.x,e.z,ee(e,r),t.rules.ring),S=s.recentNative??[];Kl(e,{tick:e.ticks,exchange:s.exchange,source:"pursuitStep",chosen:"quickstep",attackKey:null,role:"mobility",reason:h?"fullStridePursuit":"retreatDriveStep",seeded:!1,streak:{previousKey:S.at(-1)??null,runLength:S.length>=2&&S[0]===S[1]?2:S.length?1:0,capped:!1},context:{gap:xt(u),flight:xt(s.flight),drift:xt(s.drift),orbit:xt(s.orbit),pressure:xt(s.pressure),whiffs:s.whiffs,retreatReads:s.retreatReads??0,escapes:s.escapes.length,charges:n.charges,intent:s.intent,rimClear:xt(z)},eligibleCount:1,eligibleNativeCount:0,alternatives:[],candidates:[{id:"quickstep",attackKey:null,role:"mobility",native:!1,eligible:!0,rejectReason:null,score:1}]})}return t.emit("morrow",e,e.x,.08,e.z,{cue:"quickstep",dir:M.dir,yaw:P,length:ze(M.endX-e.x,M.endZ-e.z)}),n.previous="footwork",ae(e,M.clip,0),"footwork"}}if(!f||g.area||g.eta>(y?9:16)||g.eta<3&&!g.ranged)return;let k=Jd(e,g,s.side,y);return rn(e,o,k,g),n.previous="ward",mc(t,e,k),"ward"}function dy(t,e,r){let a=e.mind,i=a.duelist,l=i.active,s=a.stage==="footwork";if(!(s?g2(t,e,r,l):mc(t,e,l)))return;let n=le(e,r),o=s?!l.blocked:l.contacts>0;if(i.active=null,l.adapt)return o||(i.ready=Math.max(i.ready,e.ticks+Math.ceil(.43/t.tick))),{rest:o?0:.43,adapt:l.adapt,ward:!s,met:o,blocked:s?!o:!1,counter:!s&&l.turned&&n<=3.6?x0(l):null};if(s&&(l.combo||l.mindgame||l.arena)){o||(i.ready=Math.max(i.ready,e.ticks+Math.ceil(.43/t.tick)));let c=l.combo?"combo":l.mindgame?"mindgame":"arena";return{rest:o?0:.43,[c]:l[c],blocked:!o}}if(!o)return i.ready=Math.max(i.ready,e.ticks+Math.ceil(.43/t.tick)),{rest:.43};if(l.fullStride){if(!a.spar){let c=a.tactics,u=c.recentNative??[],d=u.length>=2&&u[0]==="pursuit"&&u[1]==="pursuit",p=ie(ee(e,r)-e.yaw)>.72,f=c.flight>1.35?2.45:2.55,h=c.flight>4.6?2.85:3.72,m=yt(e.x,e.z,ee(e,r),t.rules.ring);return p&&!d&&m>=2.65&&n>=f&&n<=h?{rest:0,pursue:!0,keepRead:!0,attack:"pursuitCut"}:{rest:0,pursue:!0,keepRead:!0,carrySpeed:5.6}}return{rest:0,pursue:!0}}if(!a.spar&&!a.tactics.exchange&&!l.ranged&&!l.press)return{rest:.12};if(l.turned&&n<=3.6)return{counter:x0(l)};if(i.close=n>4.5&&(l.ranged||l.press)&&i.charges>0,i.close)return{rest:Math.max(0,i.ready-e.ticks)*t.tick,pursue:!0};if(!a.spar&&!a.tactics.exchange&&l.ranged)return{rest:.11,pursue:!0};if(l.retreatDrive)return{rest:0,pursue:!0,keepRead:!0};if(n<=4.05&&ie(ee(e,r)-e.yaw)>.54){let c=n>(mr(e,r)?3.05:2.65)?"pursuit":"quick",u=a.tactics.recentNative??[];return!a.spar&&u.length>=2&&u[0]===c&&u[1]===c&&n<=(c==="quick"?3.15:3.75)?{rest:0,pursue:!!(l.ranged||l.press),keepRead:!0}:{attack:c}}return{rest:.11,pursue:!!(l.ranged||l.press)}}function py(t,e,r,a){let i=e.mind,l=i.duelist.active;if(!l||!a)return!1;if(i.stage==="ward")return p2(t,e,r,a,l);let s=l.adaptSlip?!a.ranged:l.avoid===(r.action??r).start;if(i.stage!=="footwork"||l.fullStride||l.area||a.area||!s||l.frame<6||l.frame>19)return!1;let n=(e.x-l.x)*ie(l.line)-(e.z-l.z)*ce(l.line);return Math.abs(n)<(a.ranged?.55:1.02)?!1:(t.emit("morrow",e,e.x,.7,e.z,{cue:"slip"}),!0)}var cp=3.86955,He={id:"attack",clip:"run_attack_01",at:.25,length:.68,reach:4.15,responseLead:.31,lunge:!0},up={id:"attack",native:"pursuitCut",clip:"run_attack_01",at:.25,length:.68,reach:5.65,halfAngle:.44,responseLead:.31,lunge:!0,fullLunge:!0},ys=[0,.5275,1.0612,1.5958,2.1261,2.6469,3.1529,3.6391,4.1];function ws(t){let e=oe(t*30,0,ys.length-1),r=Math.min(Math.floor(e),ys.length-2);return De(ys[r],ys[r+1],e-r)}function fy(t,e,r,a,i,l){if(a.move.fullLunge){if(l<=0)return;let o=a.drive??cp,c=Math.max(0,o-(a.driven??0));if(c<=0)return;let u=Math.min(c,ws(l*t.tick)-ws((l-1)*t.tick));if(u<=0)return;let d=ce(i.yaw),p=ie(i.yaw),f=r.x-e.x,h=r.z-e.z,m=f*d+h*p,v=Math.abs(f*p-h*d),x=e.radius+r.radius,g=u;if(m>0&&v<x){let w=Math.max(0,m-Math.sqrt(Math.max(0,x*x-v*v)));g=Math.min(g,w)}if(g>0){let w=e.x,y=e.z;fr(t,e,i.yaw,g),a.driven=(a.driven??0)+ze(e.x-w,e.z-y)}return}l===0&&(a.drive=Math.min(2.4,Math.max(0,le(e,r)-1.62)));let s=l>0?ws(l*t.tick)-ws((l-1)*t.tick):0,n=Math.min(a.drive*s/3.86955,le(r,e)-e.radius-r.radius);n>0&&fr(t,e,i.yaw,n)}var hy=Object.freeze([0,.3674,.7523,1.0814,1.2811,1.3095,1.3095,1.3095,1.5034,1.9657,2.5175,2.9798,3.1736,3.1736,3.1736]),my=Object.freeze([0,.0327,.5341,1.0084,1.4466,1.8423,2.197,2.5121,2.7891,3.0295,3.2347,3.4062,3.5454,3.6539,3.7331,3.7844,3.8094,3.8124]);function Gn(t,e){let r=oe(e*30,0,t.length-1),a=Math.min(Math.floor(r),t.length-2);return De(t[a],t[a+1],r-a)}var vy=Object.freeze({drawCut:hy,cleaveCut:my}),Xe=Object.freeze({id:"drawCut",native:"drawCut",clip:"review_nodachi_combo_attack_03_01",at:.41,switchAt:.62,length:.8,reach:4.35,halfAngle:.9,responseLead:.36,power:42,comboRole:"escapeCatch",maxDrive:2.35}),Ha=Object.freeze({id:"cleaveCut",native:"cleaveCut",clip:"review_nodachi_combo_attack_02_04",at:.487,length:.96,reach:4.05,halfAngle:.92,responseLead:.36,heavy:!0,power:52,comboRole:"guardBreak",maxDrive:1.95}),Mt=Object.freeze({id:"moonArc",native:"moonArc",clip:"review_nodachi_skill_06_stop",at:.18,switchAt:.38,length:.48,reach:3.65,halfAngle:1.58,responseLead:.34,heavy:!0,power:48,comboRole:"wideFinish",maxDrive:0}),z6=Object.freeze({drawCut:Xe,cleaveCut:Ha,moonArc:Mt});function xy(t,e,r,a,i,l){let s=e.mind.tactics,n=le(e,r),o=s.lastChosenId,c=Math.abs(s.drift)>1||Math.abs(s.orbit)>.75;if(n<=3.15&&(s.pressure>.75||s.whiffs>=1||c||l%3===1)&&o!=="moonArc")return{move:{...Mt,responseLead:.34},phase:"probe",tag:"role:moonArc",terminal:!1};if(n>=2.55&&n<=Xe.reach&&i>=1.9&&s.flight<3.2&&o!=="drawCut")return{move:{...Xe,responseLead:.34},phase:"probe",tag:"role:drawCut",terminal:!1};if(n<=Ha.reach&&(s.guards>.35||s.reversals>=1||l%3===2)&&o!=="cleaveCut")return{move:{...Ha,responseLead:.36},phase:"followup",tag:"role:cleaveCut",terminal:!0};if(n<=Xe.reach&&i>=1.9&&o!=="drawCut")return{move:{...Xe,responseLead:.34},phase:"probe",tag:"role:drawCut",terminal:!1};if(n<=Mt.reach&&o!=="moonArc")return{move:{...Mt,responseLead:.34},phase:"probe",tag:"role:moonArc",terminal:!1};if(n<=3.15){let u=s.recentNative?.length>=2&&s.recentNative[0]==="quick"&&s.recentNative[1]==="quick";return{move:n<=2.9&&!u?{...a.quick,responseLead:.34}:{...a.opening,responseLead:.42},phase:"probe",tag:"probe",terminal:!1}}return null}function gy(t,e,r,a,i,l,s,n,o,c=!1,u=null){let d=e.mind.tactics,p=le(e,r),f=s?.seenWeapon??e.mind.combo?.watch?.weapon;if(a==="hit"){let h=Math.abs(d.drift)>1.25||Math.abs(d.orbit)>.85||!!s?.probeEscape;if(mr(e,r)){if(u!=="moonArc"&&p<=3.45)return{move:{...Mt,responseLead:.3},warnKind:"strike",tag:"hitWide",useLeadAim:!1};if(u!=="drawCut"&&p<=Xe.reach&&n>=1.85)return{move:{...Xe,responseLead:.28},warnKind:"strike",tag:"hitClose",useLeadAim:!1};if(p<=l.pursuit.reach)return{move:{...l.pursuit,responseLead:.28},warnKind:"strike",tag:"hitClose",useLeadAim:!0}}if(h&&u!=="moonArc"&&p<=Mt.reach)return{move:{...Mt},warnKind:"strike",tag:"hitWide",useLeadAim:!1};if(p>3.05&&u!=="drawCut"&&p<=Xe.reach&&n>=1.85)return{move:{...Xe},warnKind:"strike",tag:"hitClose",useLeadAim:!1};let m=i.fast??i.heavy;return m&&m.weapon===f&&p<=m.reach&&s.id%2===0?{move:{...m.move,responseLead:.5},warnKind:"copy",tag:"copy:"+m.id,useLeadAim:!1}:u!=="cleaveCut"&&p<=Ha.reach?{move:{...Ha},warnKind:"strike",tag:"hitHeavy",useLeadAim:!1}:u!=="moonArc"&&p<=Mt.reach?{move:{...Mt},warnKind:"strike",tag:"hitWide",useLeadAim:!1}:null}if(a==="immune"||o)return u!=="cleaveCut"&&p<=Ha.reach?{move:{...Ha},warnKind:"strike",tag:"guardBreakCleave",useLeadAim:!1}:null;if(a==="evaded"||c){let h=d.recentNative??[],m=h.length>=2&&h[0]==="pursuit"&&h[1]==="pursuit";if(Ta(e,r)||Io(e,r)){if(u!=="moonArc"&&p<=3.55)return{move:{...Mt,responseLead:.28},warnKind:"strike",tag:"escapeWide",useLeadAim:!1};if(a==="evaded"&&!m&&p<=l.pursuit.reach)return{move:{...l.pursuit,responseLead:.28},warnKind:"strike",tag:"escapePursuit",useLeadAim:!1};if(!m&&p<=He.reach)return{move:{...He,responseLead:.28},warnKind:"strike",tag:"escapeCloseCut",useLeadAim:!1};if(!m&&p<=l.pursuit.reach)return{move:{...l.pursuit,responseLead:.28},warnKind:"strike",tag:"escapePursuit",useLeadAim:!1};if(u!=="drawCut"&&p<=Xe.reach&&n>=1.85)return{move:{...Xe,responseLead:.28},warnKind:"strike",tag:"escapeDrawCut",useLeadAim:!1}}return u!=="moonArc"&&p<=2.15?{move:{...Mt,responseLead:.38},warnKind:"strike",tag:"escapeWide",useLeadAim:!1}:u!=="drawCut"&&p<=Xe.reach&&n>=1.85?{move:{...Xe,responseLead:.44},warnKind:"strike",tag:"escapeDrawCut",useLeadAim:!1}:u!=="moonArc"&&p<=Mt.reach?{move:{...Mt,responseLead:.38},warnKind:"strike",tag:"escapeWide",useLeadAim:!1}:p<=l.pursuit.reach?{move:{...l.pursuit,responseLead:.3},warnKind:"strike",tag:"escapePursuit",useLeadAim:!0}:mr(e,r)&&!m&&p<=He.reach?{move:{...He,responseLead:.3},warnKind:"strike",tag:"escapeCloseCut",useLeadAim:!1}:null}return null}function yy(t,e,r,a,i,l){let{move:s,hits:n}=a;if(!s?.comboRole)return!1;let o=n[0];if(l<0){if(!i)return!1;let u=ze(e.mind.tactics.vxStep,e.mind.tactics.vzStep)>=.2;if(!i.locked&&u)return!1;a.readyAt??=a.index;let d=(a.index-a.readyAt)*t.tick;return i.locked?(s.id==="drawCut"||s.id==="moonArc"?ae(e,s.clip,0):ae(e,"parry_l",Math.min(.28,d)),!0):!1}ae(e,s.clip,l*t.tick),e.trail=Math.abs(l*t.tick-s.at)<=.14?1:0;let c=vy[s.id];if(!c||!s.maxDrive||!i)return!0;if(l===0){let u=yt(i.x,i.z,i.yaw,t.rules.ring),d=Math.max(0,le(e,r)-1.55),p=s.habitBias?Math.max(d,.95):d,f=Gn(c,s.at);return a.comboDrive=Math.min(s.maxDrive,f,u,p),a.comboDriven=0,a.comboCurveAtHit=Math.max(.01,f),!0}if(l>0&&l<=o.frame&&(a.comboDrive??0)>0){let u=Math.max(0,a.comboDrive-(a.comboDriven??0));if(u<=0)return!0;let d=Math.max(0,Gn(c,l*t.tick)-Gn(c,(l-1)*t.tick)),p=Math.min(1,a.comboDrive/(a.comboCurveAtHit??1)),f=Math.min(u,d*p);if(f<=0)return!0;let h=ce(i.yaw),m=ie(i.yaw),v=r.x-e.x,x=r.z-e.z,g=v*h+x*m,w=Math.abs(v*m-x*h),y=e.radius+r.radius,b=f;if(g>0&&w<y){let k=Math.max(0,g-Math.sqrt(Math.max(0,y*y-w*w)));b=Math.min(b,k)}if(b>0){let k=e.x,M=e.z;fr(t,e,i.yaw,b),a.comboDriven=(a.comboDriven??0)+ze(e.x-k,e.z-M)}}return!0}var au=Si[2],ru=.6;function wy(t,e,r){let a=hr.break_guard.end-ru,i=au.end-.24,l=.56+a+i,s=e.stun>0||e.stunLength?Math.max(l,e.stunLength||r+Math.max(0,e.stun)):l,n=Math.max(0,r),o=Math.min(.56,s*.5),c=Math.min(i,Math.max(.18,s-o)*.45),u=Math.max(o+a,s-c);if(n<o)return ae(e,"hit_combat_f",n);if(n<u){let p=Math.max(.01,u-o),f=Math.min(1,(n-o)/p);return ae(e,hr.break_guard.clip,ru+f*a)}let d=n-u;if(e.stun>0||d<c){let p=c>0?Math.min(1,d/c):1;return ae(e,au.clip,.24+p*i)}return Xt(e,et.idle,t.tick)}function ky(t,e,r){return ae(t,hr.flourish.clip,Math.min(.52,.18+e*r))}function iu(t,e){let{end:r}=hr.dismiss;return ae(t,hr.dismiss.clip,Math.min(r,Math.max(0,e)))}var by="walk_combat_loop_f_0",zy="walk_combat_loop_b_180",ti={easy:{obsDelay:ya.easy,condTakes:2,condGap:48,condPause:24,condLead:.5,baitRushes:1/0,lureTicks:0,lowHp:.25,intimidateTicks:114,intimidateCd:18,respectAt:5,signature:!1,holdTicks:0,sigCd:14},hard:{obsDelay:ya.hard,condTakes:1,condGap:42,condPause:21,condLead:.4,baitRushes:2,lureTicks:52,lowHp:.32,intimidateTicks:99,intimidateCd:15,respectAt:4,signature:!0,holdTicks:48,sigCd:11},nightmare:{obsDelay:ya.nightmare,condTakes:1,condGap:38,condPause:19,condLead:.34,baitRushes:2,lureTicks:46,lowHp:.38,intimidateTicks:87,intimidateCd:13,respectAt:3,signature:!0,holdTicks:44,sigCd:9}};function _c(t,e){let r=t.mind.mindgame?.cond,a=ti[e];return!r||!a||r.offers<=0||r.sprung?!1:r.offers<3||r.takes>=a.condTakes}function dp(t,e){return!t.respectShown&&t.preciseCounters>=ti[e].respectAt-1}function ls(t){let e=t.mind;return!!e.final||!!e.decision||!!e.verdict||!e.focus&&t.health<=t.maxHealth*.1}function Lt(t){t.stage=t.active?`${t.active.kind}:${t.active.stage}`:null}function My(){return{stage:null,lastReason:null,cond:{offers:0,takes:0,sprung:0,at:0},bait:{rushes:0,at:0,watch:null},intimidateAt:0,composed:0,preciseCounters:0,respectPending:!1,respectShown:!1,respected:!1,signatureAt:0,signatureDone:0,active:null}}function Qe(t,e="reset"){let r=t.mind.mindgame;r&&(r.bait.watch=null,r.active&&(r.lastReason=e,r.active=null),Lt(r))}var dr=(t,e,r,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:r,...a});function Py(t,e,r,a){let i=e.mind.mindgame;if(!i||ls(e))return;let l=t.events.find(s=>s.kind==="parry"&&s.unit===r.id);!l||!(t.content.weapons.get(r.weapon).moves.get("guard").perfect?l.perfect:a<=5*t.tick+1e-9)||(i.preciseCounters++,!i.respectShown&&i.preciseCounters>=ti[t.rules.tier].respectAt&&(i.respectPending=!0))}function Sy(t,e,r,a){let i=e.mind,l=i.mindgame;if(!l||t.result)return;let s=ti[t.rules.tier],n=l.bait.watch;if(n){if(e.clock>n.until||e.stun>0||i.stage==="stunned")!n.counted&&e.clock>n.until&&(l.bait.rushes=Math.max(0,l.bait.rushes-1)),l.bait.watch=null;else if(!n.counted){let o=a?.start>=n.at&&!a.ranged&&le(e,r)<=4.1,c=r.action?.id==="dash"&&r.action.start>=n.at&&r.clock-r.action.start>=s.obsDelay*t.tick&&le(e,r)<n.gap-.55;(o||c)&&(n.counted=!0,l.bait.rushes++)}}}function _y(t,e,r,a){let i=ee(r,e),l=a.area||a.eta>19,s=l?[3,5,2,6,4]:[1,7,2,6,3,5],n=null,o=-1/0;for(let c of s){let u=xr(t,e,r,c);if(!u)continue;let d=ze(u.endX-r.x,u.endZ-r.z),p=t.rules.ring-ze(u.endX,u.endZ);if(!(p<.85))if(l){if(d<a.range+.12||d>6.6)continue;let f=(c===3||c===5?.7:c===4?.45:0)-Math.abs(d-(a.range+.65))*.65+Math.min(2,p)*.35;f>o&&(o=f,n=u)}else{let f=(u.endX-r.x)*ie(i)-(u.endZ-r.z)*ce(i);if(Math.abs(f)<1.1||d<1.45||d>4.4)continue;let h=Math.min(2.4,Math.abs(f))-Math.abs(d-2.3)*.8+Math.min(2,p)*.35;h>o&&(o=h,n=u)}}return n}function Yn(t,e,r){let a=le(e,r)<2.2?[1,7,2,6]:[0,1,7],i=null,l=-1/0;for(let s of a){let n=xr(t,e,r,s);if(!n)continue;let o=ze(n.endX-r.x,n.endZ-r.z),c=t.rules.ring-ze(n.endX,n.endZ);if(c<.85||o<1.25||o>3.55)continue;let u=-Math.abs(o-2.1)+Math.min(2,c)*.3;u>l&&(l=u,i=n)}return i}function Cy(t,e,r){let a=le(e,r);for(let i of[4,3,5]){let l=xr(t,e,r,i);if(l&&ze(l.endX-r.x,l.endZ-r.z)>=a+1&&t.rules.ring-ze(l.endX,l.endZ)>=.9)return l}return null}function Ly(t,e,r,a){let i=e.mind,l=i.mindgame,s=ti[t.rules.tier];if(!l||!s.signature||ls(e)||l.active||i.combo?.active||i.arena?.active||i.adapt?.active||i.chain||i.routePane>=0||i.practiceExecution||i.bladePlan?.practice||i.rehearsal||e.clock<l.signatureAt||e.clock<i.openUntil||e.stun>0)return null;let n=!i.tactics.exchange&&!i.duelist.count?i.tactics.intent==="study"?1.4:.67:i.tactics.whiffs?0:.32;if(i.wait-e.clock>n||!a||a.ranged||!(a.charged||a.heavy&&a.id!=="attack"&&a.eta>=12)||a.eta<6||a.eta>54||a.start===i.duelist.last||le(e,r)>a.range+1.15||!Wa(t,e))return null;let o=_y(t,e,r,a);return!o||!Wl(t,e,o,"sigSlip",a)?null:(l.signatureAt=e.clock+s.sigCd,l.active={kind:"signature",stage:"slip",start:e.ticks,threatStart:a.start,struck:!1,guardFirst:-1},Lt(l),dr(t,e,"signatureSlip"),"footwork")}function lu(t,e,r,a,i){let l=e.mind,s=l.tactics,n=l.mindgame,o=ti[t.rules.tier];if(!n||ls(e)||n.active||l.combo?.active||l.arena?.active||l.adapt?.active||l.chain||l.routePane>=0||l.practiceExecution||l.bladePlan?.practice||l.rehearsal||e.stun>0||e.clock<l.openUntil||e.clock<l.wait||s.bait||s.intent==="cutoff")return null;if(n.respectPending&&!n.respectShown&&!a){n.respectShown=!0,n.respectPending=!1,n.respected=!0,s.side*=-1,s.intent="circle",n.cond.at=Math.min(n.cond.at,e.clock+1.5),dr(t,e,"respect");let f=Wa(t,e)?Cy(t,e,r):null;return f&&Wl(t,e,f,"respectBack")?(n.active={kind:"respect",stage:"step",start:e.ticks},Lt(n),{stage:"footwork"}):(n.active={kind:"respect",stage:"walk",start:e.ticks,duration:30},Lt(n),{stage:"mindgame"})}let c=le(e,r);if(!a&&s.exchange>=1&&e.clock>=n.intimidateAt&&r.health>0&&r.health<=r.maxHealth*o.lowHp&&c>=2.1&&c<=8.5&&!s.escapes.length)return n.intimidateAt=e.clock+o.intimidateCd,nt(s),n.active={kind:"intimidate",stage:"walk",start:e.ticks,duration:o.intimidateTicks,panicKind:null,panicTick:-1},Lt(n),dr(t,e,"intimidate"),{stage:"mindgame"};n.cond.offers>=3&&n.cond.takes<o.condTakes&&(n.cond.offers=0,n.cond.takes=0,n.cond.at=Math.max(n.cond.at,e.clock+4.5));let u=!l.spar&&l.memory.findLast(f=>At(l,f)),d=!!(u&&u.serial!==s.lastMove),p=n.bait.rushes>=o.baitRushes&&e.clock>=n.bait.at;if(!a&&!p&&s.exchange>=1&&s.observed>=1&&!s.escapes.length&&s.pressure<=1.35&&e.clock>=n.cond.at&&c<=3.45&&Math.abs(ht(e.yaw,ee(e,r)))<=1.06&&(l.spar||!Dr(t,e,r))){let f=n.cond.offers>=3&&n.cond.takes>=o.condTakes;if(f||!d&&n.cond.offers<3&&(s.exchange>=2||n.respected))return n.active={kind:"condition",stage:"cut1",trap:f,start:e.ticks,gapStartClock:0,startGap:c,taken:!1},Lt(n),{move:{...i.opening,responseLead:.42,mindgame:"cond1"},kind:"strike"}}return null}function Ay(t,e,r,a,i,l){let s=e.mind,n=s.mindgame,o=n?.active;if(!o||i)return Qe(e,i?"stepBlocked":"inactive"),null;let c=le(e,r);if(a==="respectBack")return o.stage="stance",o.start=e.ticks,o.duration=20,Lt(n),{stage:"mindgame"};if(a==="panicDash")return Qe(e,"panicPunish"),c<=4.35?{move:c>3.15?He:{...l.quick,responseLead:.28},kind:"strike"}:null;if(a==="sigSlip"){if(o.struck||c>5.8)return Qe(e,o.struck?"slipInterrupted":"slipEscaped"),null;let u=r.action;return u&&u.start===o.threatStart&&(u.release!=null?r.clock<u.start+(u.impact??u.release+.18):u.next===0)?(o.stage="waitRelease",o.start=e.ticks,o.duration=36,Lt(n),{stage:"mindgame"}):(o.stage="cut1",Lt(n),{move:c>3.25?{...He,power:34,responseLead:.28,mindgame:"sig1"}:{...l.quick,power:34,responseLead:.28,mindgame:"sig1"},kind:"strike"})}return a==="sigDash"?o.struck||c>4.4?(Qe(e,o.struck?"dashInterrupted":"dashEscaped"),null):(o.stage="punish",Lt(n),{move:{...l.sweep,power:46,responseLead:.22,mindgame:"sigPunish"},kind:"strike"}):null}function Ty(t,e,r,a,i){let l=e.mind,s=l.tactics,n=l.mindgame;if(!n||l.combo?.active||l.arena?.active||l.adapt?.active||a.move.arena||a.move.adapt)return null;if(ls(e)||e.health<=e.floor||l.splits<l.phase&&e.clock>=l.deadline)return Qe(e,"threshold"),null;let o=ti[t.rules.tier],c=n.active,u=le(e,r);if(c){if(c.kind==="condition"){if(c.stage==="cut1")return a.outcome==="parried"||!a.landed&&u>4.5?(Qe(e,"condCut1Broken"),null):(c.stage="cut2",Lt(n),{move:{...i.quick,responseLead:.3,mindgame:"cond2"},kind:"strike"});if(c.stage==="cut2")return a.outcome==="parried"?(Qe(e,"condCut2Parried"),null):c.trap?(c.stage="trapPause",c.start=e.ticks,c.duration=o.condPause,Lt(n),dr(t,e,"conditionTrap"),{stage:"mindgame"}):(c.stage="gap",c.start=e.ticks,c.duration=o.condGap,c.gapStartClock=r.clock,c.startGap=u,n.cond.offers++,Lt(n),dr(t,e,"conditionGap",{offer:n.cond.offers}),{stage:"mindgame"});if(c.stage==="cut3")return n.cond.sprung++,n.cond.offers=0,n.cond.takes=0,n.cond.at=e.clock+7.5,Qe(e,a.landed?"condTrapHit":"condTrapWaited"),a.landed||(l.openUntil=e.clock+.55,l.wait=e.clock+.72,s.intent="watch"),null}if(c.kind==="signature"){if(c.stage==="cut1")return a.outcome==="parried"||!a.landed&&u>3.7?(Qe(e,"sigCut1Failed"),null):(c.stage="cut2",Lt(n),{move:t.rules.tier==="hard"&&a.outcome==="evaded"&&u>i.quick.reach?{...Xe,power:34,mindgame:"sig2"}:{...i.quick,power:34,responseLead:.28,mindgame:"sig2"},kind:"strike"});if(c.stage==="cut2")return a.outcome==="parried"||!a.landed&&u>4?(Qe(e,"sigCut2Failed"),null):(c.stage="hold",c.start=e.ticks,c.duration=o.holdTicks,c.guardFirst=-1,Lt(n),dr(t,e,"signatureHold"),{stage:"mindgame"});if(c.stage==="punish")return n.signatureDone++,Qe(e,a.landed?"sigPunishHit":"sigPunishMiss"),a.landed||(l.wait=e.clock+.62),null}return c.kind==="falseVuln"&&c.stage==="catch"?(Qe(e,a.landed?"falseVulnCaught":"falseVulnMiss"),a.landed||(l.wait=e.clock+.58),null):(Qe(e,"castEnd"),null)}return a.outcome==="parried"||a.flank||a.move.id==="counter"||l.rehearsal||l.practiceExecution||l.bladePlan?.practice||e.stun>0||e.clock<l.openUntil||l.fragment?null:n.bait.rushes>=o.baitRushes&&e.clock>=n.bait.at&&u<=4.35&&s.pressure<=1.35&&(l.spar||!Dr(t,e,r))?(n.bait.rushes=0,n.bait.at=e.clock+9.5,n.bait.watch=null,n.active={kind:"falseVuln",stage:"lure",start:e.ticks,duration:o.lureTicks,startGap:u,rushTick:-1},Lt(n),dr(t,e,"falseVuln"),{stage:"mindgame"}):(o.baitRushes<1/0&&(n.bait.watch={until:e.clock+1.15,at:r.clock,gap:u,counted:!1}),null)}function Ry(t,e,r,a,i){let l=e.mind,s=l.tactics,n=l.mindgame,o=n?.active,c=ti[t.rules.tier];if(!o||ls(e)||e.health<=e.floor)return Qe(e,"aborted"),{stage:"hunt"};let u=e.ticks-o.start,d=le(e,r),p=ee(e,r);if(o.kind==="respect"){if(la(e,p,t.tick),o.stage==="walk"){let f=2.6*t.tick,h=e.x-ce(p)*f,m=e.z-ie(p)*f;return ze(h,m)<=t.rules.ring-e.radius&&(e.x=h,e.z=m),Xt(e,zy,t.tick),u>=o.duration&&(o.stage="stance",o.start=e.ticks,o.duration=20,Lt(n)),null}return ky(e,u,t.tick),u>=o.duration?(Qe(e,"respected"),l.wait=e.clock+.36,{stage:"hunt"}):null}if(o.kind==="condition"){if(la(e,p,t.tick),o.stage==="gap"){if(Xt(e,et.idle,t.tick),!o.taken){let f=a?.start>=o.gapStartClock,h=u>=c.obsDelay&&d<=o.startGap-.5&&d<=2.9;(f||h)&&(o.taken=!0,n.cond.takes++)}return u>=o.duration?(n.cond.offers>=3&&n.cond.takes<c.condTakes?(n.cond.offers=0,n.cond.takes=0,n.cond.at=e.clock+4.5):n.cond.at=e.clock+1.4,Qe(e,o.taken?"condGapTaken":"condGapIgnored"),l.wait=e.clock+.25,{stage:"hunt"}):null}if(o.stage==="trapPause")return ae(e,"combo_attack_01_04",Math.min(.045,u*t.tick)),u>=o.duration?d>5.4?(n.cond.offers=0,n.cond.takes=0,Qe(e,"condTrapEscaped"),l.wait=e.clock+.45,{stage:"hunt"}):(o.stage="cut3",Lt(n),{move:d>3.7?{...He,responseLead:c.condLead,mindgame:"cond3"}:{...i.sweep,responseLead:c.condLead,mindgame:"cond3"},kind:"strike"}):null}if(o.kind==="falseVuln"&&o.stage==="lure"){if(la(e,p,t.tick),u<9?ae(e,"combo_attack_01_04",.49+u*t.tick):Xt(e,et.idle,t.tick),a&&!a.ranged&&d<=3.9)return o.stage="catch",Lt(n),{move:{...i.quick,responseLead:.3,mindgame:"falseCatch"},kind:"strike"};let f=r.action?.id==="dash"&&r.clock-r.action.start>=c.obsDelay*t.tick,h=s.flight<-2;return(f||h)&&d<=Math.min(3.25,o.startGap-.4)?(o.stage="catch",Lt(n),{move:{...i.quick,responseLead:.3,mindgame:"falseCatch"},kind:"strike"}):u>=o.duration?(Qe(e,"bluffCalled"),dr(t,e,"bluffBreak"),l.openUntil=e.clock+.78,l.wait=e.clock+.84,s.intent="watch",{stage:"hunt"}):null}if(o.kind==="intimidate"){if(la(e,p,t.tick),d>2.2?(fr(t,e,p,Math.min(1.55*t.tick,d-2.1)),Xt(e,by,t.tick)):gn(t,e,p,(d-2.05)*1.5,s.side*1.32),o.panicKind){if(e.ticks-o.panicTick>=c.obsDelay){if(o.panicKind==="guard"){if(r.action?.id==="guard"&&r.clock-r.action.start<=t.rules.parryWindow-.08)return null;if(d>4.5&&Wa(t,e)){let f=Yn(t,e,r);if(f&&Wl(t,e,f,"panicDash"))return{stage:"footwork"}}return Qe(e,"intimidateGuardPunish"),d>4.5?(s.intent="pursue",l.wait=e.clock,{stage:"hunt"}):{move:d>3.3?He:{...i.sweep,responseLead:.3},kind:"strike"}}if(o.panicKind==="flee"){if(d>3.7&&Wa(t,e)){let f=Yn(t,e,r);if(f&&Wl(t,e,f,"panicDash"))return{stage:"footwork"}}return Qe(e,"intimidateFleePunish"),d>4.5?(s.intent="pursue",l.wait=e.clock,{stage:"hunt"}):{move:d>3.25?He:{...i.pursuit,responseLead:.3},kind:"strike"}}}}else{let f=r.action?.id;if(f==="roll"||f==="dash"||s.flight>2.15)o.panicKind="flee",o.panicTick=e.ticks;else if(f==="guard")o.panicKind="guard",o.panicTick=e.ticks;else if(a&&!a.ranged&&d<=3.8)return Qe(e,"intimidateSwing"),{move:{...i.quick,responseLead:.32},kind:"strike"}}return u>=o.duration&&(!o.panicKind||e.ticks-o.panicTick<c.obsDelay)?(n.composed++,s.side*=-1,s.intent="circle",Qe(e,"intimidateComposed"),dr(t,e,"intimidateEnd"),l.wait=e.clock+.32,{stage:"hunt"}):null}if(o.kind==="signature"){if(la(e,p,t.tick),o.stage==="waitRelease"){ae(e,"parry_l",Math.min(.22,u*t.tick));let f=r.action;return!f||f.start!==o.threatStart||(f.release!=null?r.clock>=f.start+(f.impact??f.release+.18):f.next>0)||u>=o.duration?o.struck||d>5.8?(Qe(e,"sigWaitAborted"),{stage:"hunt"}):(o.stage="cut1",Lt(n),{move:d>3.25?{...He,power:34,responseLead:.28,mindgame:"sig1"}:{...i.quick,power:34,responseLead:.28,mindgame:"sig1"},kind:"strike"}):null}if(o.stage==="hold"){if(u<14?ae(e,"combo_attack_01_04",Math.min(.048,u*t.tick)):ae(e,"parry_l",Math.min(.22,(u-14)*t.tick)),r.action?.id==="guard"){if(o.guardFirst<0&&(o.guardFirst=e.ticks),e.ticks-o.guardFirst>=c.obsDelay)return o.stage="waitGuard",o.start=e.ticks,o.duration=45,Lt(n),null}else o.guardFirst=-1;return u>=o.duration?(n.signatureDone++,Qe(e,"signaturePatientOpen"),dr(t,e,"signatureOpen"),l.openUntil=e.clock+.8,l.wait=e.clock+.85,s.intent="watch",{stage:"hunt"}):null}if(o.stage==="waitGuard"){if(ae(e,"parry_l",.22),r.action?.id==="guard"&&r.clock-r.action.start<=t.rules.parryWindow+t.tick&&u<o.duration)return null;if(d<=6.2&&Wa(t,e)){let f=Yn(t,e,r);if(f&&Wl(t,e,f,"sigDash"))return{stage:"footwork"}}return d<=4.35?(o.stage="punish",Lt(n),{move:d>3.35?{...He,power:46,responseLead:.24,mindgame:"sigPunish"}:{...i.sweep,power:46,responseLead:.24,mindgame:"sigPunish"},kind:"strike"}):(Qe(e,"sigNoDash"),{stage:"hunt"})}}return null}function Fy(){let t=0,e=!1,r,a;return({unit:i,foe:l,combat:s},n)=>{let{cast:o,warning:c,tactics:u}=l.mind;if(!o?.flank){let v=u.escapes,x=v.at(-1);t=v.length>=2&&x===v.at(-2)?x:0,e=!t&&v.length===3&&v[0]===x,r=null;return}if(!t&&!e||(!r&&c?.locked&&!o.next&&(r={x:i.x,z:i.z,yaw:ee(i,l)}),!r||!o.next))return;let{x:d,z:p,yaw:f}=r;r=null;let h=(i.z-p)*Math.sin(f)-(i.x-d)*Math.cos(f);if(Math.abs(h)<.85)return;let m=Math.sign(h);if(m!==Math.sign(o.bias)){o.landed||n("switch");return}o.landed&&(s.rules.tier==="nightmare"&&(e||a===m)?n("answer"):t===m&&n(m>0?"right":"left"),a=m)}}function Iy(){let t=Fy(),e,r,a=0,i,l,s,n=-1/0,o=-1/0,c=0;return(u,d,p)=>{let{combat:f,unit:h,foe:m}=u,v=m.mind;if(f.result||Za(v)||v.decision||v.verdict||m.health<=.1*m.maxHealth)return;t(u,p);let x=v.mindgame.active,g=v.marker;if(x?.kind==="signature"&&x.stage==="slip"&&!x.struck&&g?.heavy&&!g.ranged&&!g.landed&&!g.defended&&v.recording&&v.recording.start===x.threatStart&&v.recording.outcome==="miss"){let z=le(h,m)-f.reach(m,h,g.reach);z>0&&z<.35&&p("near")}f.rules.tier==="nightmare"&&v.adapt.active&&v.cast?.move.adapt&&v.cast.landed&&h.health<i&&h.health>0&&p("read");let w=h.x-m.x,y=h.z-m.z,b=e==null?0:(h.x-e)*w+(h.z-r)*y;a=m.present&&!h.held&&!h.action&&!h.ultimate&&!h.hitstop&&b>0&&b>1.5*f.tick*Math.hypot(w,y)?a+1:0,a===Math.round(1.5/f.tick)&&p("retreat"),e=h.x,r=h.z;let k=h.maxHealth*.1;i>k&&h.health>0&&h.health<=k&&p("low"),i=h.health;let M=v.recording?.serial===v.serial,P=M?v.recording:v.memory.at(-1);if(v.serial!==c&&(c=v.serial,P?.serial===c&&P.id!=="attack")){let z=M?-1:-2,S=v.memory.at(z-1);S?.serial===c-2&&P.start-S.start<=14&&pr(P,S)&&pr(P,v.memory.at(z))&&p("repeat")}for(let z of d)z.kind==="morrow"&&z.unit===m.id&&z.cue==="respect"&&p("respect"),z.cue==="shatter"&&s&&m.health<l&&v.serial>v.read&&P?.serial===v.serial&&!pr(s,P)&&p("lie"),!(z.kind!=="parry"||z.unit!==h.id)&&(z.perfect||!u.kit.moves.get("guard")?.perfect&&h.clock-u.lastUse.guard<=5*f.tick+1e-9?(f.clock-o<=12&&!dp(v.mindgame,f.rules.tier)&&p("counter"),o=f.clock):(f.clock-n<=12&&p("block"),n=f.clock));s=v.stage==="predict"?v.cast.move:null,l=m.health}}function Dy(t,e){let r=t.move.lead,a=Math.ceil(.2/e.tick);if(r.length<a)return!1;let i=r.at(-1);for(let l=0;l<a;l++){let s=r[r.length-1-l];if(s.tick!==i.tick-l||s.clip!==e.content.weapons.get(s.weapon).idle||Math.hypot(s.x-i.x,s.z-i.z)>.05)return!1}return!0}function jy(t,e,r,a){let i=t.filter(l=>!l.trap&&!l.broken&&l.next===l.move.hits.length);r&&i.length===3?a("combo"):i.some((l,s)=>s&&i[s-1].index===l.index-1&&Dy(l,e))&&a("perfect")}function By(t,e){let r=t.x-e.x,a=t.z-e.z;return r*Math.sin(e.yaw)+a*Math.cos(e.yaw)<-.5*Math.hypot(r,a)}function Ey(){let t,e,r,a=!1;return({combat:i,foe:l,unit:s},n,o)=>{let c=l.mind;if(i.result||Za(c)||c.decision||c.verdict||l.health<=.1*l.maxHealth)return;let u=i.rules.tier==="nightmare",{execution:d,aerial:p}=c;c.perfect&&(t=c.perfect.beats),d?.stage==="recover"&&d.frame>=18&&e!==d&&(e=d,d.reversed?u&&o("again"):o("execution")),p&&!p.gravity&&p.frame>=p.surface+42&&r!==p&&(r=p,o("aerial"));let f=u&&c.phase===2&&c.splits===2&&l.health<=.18*l.maxHealth;f&&!a&&(c.stage==="hunt"||c.stage==="stunned")&&(a=!0,o("final"));for(let h of n)if(!(h.kind!=="morrow"||h.unit!==l.id))switch(h.cue){case"fracture":case"reversal":f||o("false");break;case"foresee":o("future");break;case"survive":i.rules.tier==="easy"&&c.future?.steps&&c.future.index===c.future.steps.length-1&&o("inversion");break;case"restore":i.rules.tier!=="easy"&&o("inversion");break;case"drawGlass":!c.blades?.theft&&!dp(c.mindgame,i.rules.tier)&&o("blades");break;case"usurp":o("stolen");break;case"forge":c.cast?.move?.weapon&&c.cast.move.weapon!==l.weapon&&o("weapon");break;case"step":c.transit?.stage==="land"&&By(l,s)&&o("behind");break;case"perfectEnd":t&&jy(t,i,u,o),t=null;break}}}var su={left:[.12,2.6629],right:[2.9029,2.5434],retreat:[5.5663,3.5328],block:[9.2191,3.7519],repeat:[13.091,2.7802],switch:[15.9912,3.266],lie:[19.3772,2.8373],counter:[22.3345,2.849],low:[25.3035,3.7575],false:[29.181,2.9132],execution:[32.2142,3.0822],future:[35.4164,3.6848],stolen:[39.2212,3.9769],aerial:[43.3181,3.4868],perfect:[46.9249,3.3223],blades:[50.3672,3.6588],weapon:[54.1461,4.2111],behind:[58.4772,2.1568],inversion:[60.7539,3.2891],answer:[64.163,3.0222],again:[67.3052,1.801],combo:[69.2262,3.5843],final:[72.9305,4.0622],near:[77.1126,2.168],respect:[79.4006,2.3983],read:[81.9189,3.9215]},Wy={left:"Always to your left.",right:"Always to your right.",retreat:"How much farther do you intend to run?",block:"You mistake survival for resistance.",repeat:"You have shown me this already.",switch:"Ah… so you were listening.",lie:"You taught me that lie.",counter:"Now you have my attention.",low:"There. That is the look I wanted.",false:"Which one of us did you trust?",execution:"Allow me to correct your stance.",future:"You have already died here.",stolen:"Let me show you what your power was meant to do.",aerial:"Who told you the ground was yours?",perfect:"Even your hesitation belongs to me.",blades:"There is a way out. Find it.",weapon:"An interesting choice. Let us share it.",behind:"Behind you.",inversion:"Let us dispense with gravity.",answer:"I knew your answer before you did.",again:"Again.",combo:"Do you recognize the man who taught me this?",final:"Enough distractions. Look at me.",near:"Was that it?",respect:"There you are.",read:"You thought I'd make the same mistake twice?"},nu="/app/motions/audio/morrow/dialogue.mp3",Oy={respect:6,read:6,near:5,lie:5,again:5,switch:4,counter:4,answer:4,left:4,right:4,low:3,retreat:3,block:3,repeat:3,combo:3,final:3},$y={near:.16,respect:.24,read:.48,left:.48,right:.48,answer:.48,low:.48,final:.45,inversion:.05,behind:.05},qy=new Set(["commit","vision","seal","cleave","perfectLock","airLock","toll","tell","predict","warn"]);function ks(t,e){let{foe:r,result:a}=t,i=r.mind;return a||i.verdict||Za(i)||i.decision||i.split||i.awake!==1||r.health<=r.maxHealth*.1||i.future?.stage==="fall"?!1:i.stage==="turn"?e==="inversion"&&i.phase<1.31-.025||e==="aerial"&&i.phase>=1.88:!0}function Gy(t,e,r,a,i){let{boss:l,hero:s}=e,n=l.x-s.x,o=l.z-s.z,c=r.matrixWorld.elements,u=n*c[0]+o*c[2],d=o*c[0]-n*c[2],p=Math.hypot(u,d);function f(m,v){i?m.value=v:m.setTargetAtTime(v,a,.055)}let h=t.pan;return h?.positionX?(f(h.positionX,u),f(h.positionY,l.y-s.y),f(h.positionZ,d)):h&&f(h.pan,.85*u/Math.max(1,p)),h?.positionX?1:1/(1+.025*Math.max(0,p-5))}function ou(t,e,r){let a=Iy(),i=Ey(),l=new Set,s,n,o,c,u,d=-1/0,p=0;function f(g,w=0){if(u||l.has(g))return;let y=Oy[g]??1,b=y>=6?5:11;w<d+b||(!c||y>c.rank)&&(c={id:g,rank:y,age:0})}function h(g,w){for(let k of w)(qy.has(k.cue)||k.kind==="parry")&&(p=.22),(k.cue==="plunge"||k.cue==="vanish"||k.cue==="ingress"||k.cue==="shatter"||k.cue==="turnback")&&(c=null,u&&(u.interrupted=!0));c&&!ks(g,c.id)&&(c=null),u&&!ks(g,u.id)&&(u.interrupted=!0);let y=g.combat.clock,b=k=>f(k,y);a(g,w,b),i(g,w,b)}function m(){if(!o)return;let{source:g,gain:w}=o;if(t.voices.delete(g)){let y=t.ctx.currentTime;w.cancelScheduledValues(y),w.setTargetAtTime(0,y,.014),g.stop(y+.075)}r.speech(0),o=null}function v(g,w){let{ctx:y,voices:b}=t;if(!s||b.size>=22||u.age>=w-.12||!u.resuming&&u.age>.15)return;let k=y.createBufferSource(),M=y.createGain(),P=y.createPanner?.()??y.createStereoPanner?.();P?.positionX&&(P.panningModel="HRTF",P.refDistance=5,P.rolloffFactor=.13),k.buffer=s,k.connect(M),P?(M.connect(P),P.connect(t.dialogue)):M.connect(t.dialogue);let z=y.currentTime,S=M.gain;S.value=0,o={source:k,gain:S,pan:P,at:z-u.age,fresh:!0},k.onended=()=>b.delete(k),b.add(k);let L=w-u.age;r.speech(Math.max(.05,L-.48)),k.start(z,g+u.age,L),u.started=!0}function x(g,w){if(!w)return;let y=t.audible&&t.speech&&t.levels.voices>0;if(!n&&!s&&y&&!g.result&&!g.foe.mind.verdict&&!Za(g.foe.mind)&&!g.foe.mind.decision&&(n=t.sampleFile(nu).then(b=>{b?s=b:n=null},()=>{n=null})),u&&(u.age=o?Math.max(0,t.ctx.currentTime-o.at):u.age+w),c){c.age+=w;let{id:b,age:k}=c,{tactics:M}=g.foe.mind,P=b==="blades"&&M.escapes.length>=2&&M.escapes.at(-1)===M.escapes.at(-2),z=b==="final"&&(g.unit.action||g.unit.ultimate);!ks(g,b)||P||z?c=null:k>=($y[b]??.17)&&(p<=.04||k>=.36)&&(!y||s||k>=.6)&&(u={id:b,age:0},c=null,l.add(b),d=g.combat.clock+su[b][1])}if(u){let[b,k]=su[u.id];if(u.interrupted||!ks(g,u.id)||u.age>=k)m(),u=null;else if(!y)o&&(u.age=Math.max(0,t.ctx.currentTime-o.at),u.started=!1,u.resuming=!0),m();else if(u.started||v(b,k),o){let M=t.ctx.currentTime,P=Gy(o,g,e,M,o.fresh),z=p>0&&t.levels.effects?.58:.95;o.gain.setTargetAtTime(P*z,M,o.fresh||z<.9?.013:.053),o.fresh=!1}}p=Math.max(0,p-w)}return{observe:h,update:x,seeked(){c=null,p=0},pause(){o&&(u.age=t.ctx.currentTime-o.at,u.started=!1,u.resuming=!0),m()},dispose(){m(),u=c=null,s=n=null,t.samples?.delete(nu)},get busy(){return!!(u||c)},get caption(){return u?Wy[u.id]:""}}}var Yy=new Set(["tell","perfectLock","airLock","toll","heartbeat","huntWarn","seal"]),Ny=new Set(["riposte","huntHit","huntClash","deflect","bind","egress","shatter","fracture","reversal","turnback","airReverse","slam","airCrash","caught","win","loss"]),Hy=new Set(["crack","scatter","wind","bow","depth","pulse","pass","through","hush","perfectGap","drawGlass","shed","forge"]),cu={commit:"cast",swing:"cast",huntCut:"cast",cleave:"cast",shear:"cast",strike:"cast",airDraw:"cast",airCut:"cast",drawGlass:"cast",shed:"cast",forge:"cast",dash:"mirror",ingress:"mirror",egress:"mirror",pass:"mirror",through:"mirror",huntPortal:"mirror",huntVanish:"mirror",deflect:"defense",bind:"defense",huntClash:"defense",riposte:"contact",miss:"outcome",huntEvade:"outcome",slam:"floor",airLand:"floor",land:"floor",depth:"floor"},Uy=[1,1.055,.945],Lr=[1,1.045,.955],Zy=[1.14,1.21,1.07],uu=[.89,.95],Xy=[1.07,1.13,1.02];function Bo(t){return Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0}function Ky(t){return Object.hasOwn(cu,t)?cu[t]:null}function Vy(t){return Yy.has(t)?0:Ny.has(t)?1:Hy.has(t)?3:2}function Jy(t,e,r){let a=t.x-e.x,i=t.z-e.z,l=(t.y??0)-(e.y??0),s=r.matrixWorld.elements,n=a*s[0]+i*s[2],o=i*s[0]-a*s[2],c=Math.hypot(n,o),u=Math.hypot(n,l,o),d=.84*n/Math.max(1,c),p=1/(1+.045*Math.max(0,u-4)),f=o>1.5?.92:1;return{x:n,y:l-.75,z:o,planar:c,distance:u,stereoPan:d,stereoAtten:p,rearScale:f}}function du(t,e){if(!t||t.distance<=.5)return 1;let r=Math.max(0,t.distance-4),a=1/(1+.012*r);if(e){let i=4/(4+.22*r),l=t.z>1.5?1.12:1;return Math.min(1.85,a/i*l)}return a}function Qy(t,e,r=0,a=!1){if(t===0)return 1;let i=1;return(e>0||r>6)&&(t===1?i=Math.max(.8,1/(1+.07*Math.max(0,e-2)+.018*Math.max(0,r-8))):t===3?i=Math.max(.52,1/(1+.22*e+.04*Math.max(0,r-4))):i=Math.max(.66,1/(1+.14*Math.max(0,e-1)+.03*Math.max(0,r-6)))),a&&(i*=t===1?.88:t===3?.62:.78),i}function Ra(t,e,r,a){return t.key===e&&r-t.at<a?t.streak=(t.streak+1)%3:(t.key=e,t.streak=0),t.at=r,t.streak}function e5(t,e,r,a,i,l){let s=a;if(t==="deflect"){let n=Ra(i,"deflect",l,.7);s=Zy[n]}else if(t==="brace"){let n=Ra(i,"brace",l,.7);s=uu[n%uu.length]}else if(t==="quickstep"){let n=Ra(i,"quickstep",l,.8);s=Xy[n]}else t==="turnblade"&&(i.key="turnblade",i.streak=0,i.at=l);return{sample:e,gain:r,rate:s}}function t5(t,e,r){if(!t||!(t.mirrorExit||t.airPursuit||t.airborne||t.slam||t.fullLunge||t.lunge||t.native||t.comboRole||t.warnKind||t.heavy||t.castSerial!=null))return null;let a="swing",i=.26,l=1,s=t.native||"swing";t.mirrorExit?(a="shear",i=t.fullLunge?.3:.27,l=t.fullLunge?1.06:1.12,s=t.fullLunge?"mirrorExitCut":"mirrorExitClose"):t.airPursuit==="dash"?(a="airCut",i=.27,l=t.airExtended?.96:1.06,s=t.airExtended?"airKite":"airDash"):t.airPursuit==="slam"||t.slam?(a="airCut",i=.24,l=.84,s="airSlam"):t.native==="cleaveCut"?(a="cleave",i=.29,l=.94,s="cleaveCut"):t.native==="moonArc"?(a="cleave",i=.27,l=1.1,s="moonArc"):t.native==="drawCut"?(a="shear",i=.26,l=1.02,s="drawCut"):t.warnKind==="counter"?(a="strike",i=.29,l=1.06,s="counter"):t.fullLunge?(a="huntCut",i=.31,l=1.04,s="fullLunge"):t.native==="sweep"?(a="swing",i=.28,l=.9,s="sweep"):t.native==="quick"?(a="swing",i=.24,l=1.12,s="quick"):t.airborne?(a="airCut",i=.25,l=1,s="air"):t.heavy?(a="cleave",i=.28,l=.98,s="heavy"):t.lunge&&(a="huntCut",i=.27,l=1.08,s="lunge");let n=Ra(e,s,r,2.6);return n>0&&(l*=Uy[n]),{sample:a,gain:i,rate:l}}function a5(t,e,r,a){if(t==="evade"){let o=!!(e?.airPursuit||e?.airborne),c=e?.mirrorExit?"evadeMirror":o?"evadeAir":"evade",u=o?.25:.24,d=e?.mirrorExit?1.24:o?1.22:1.18,p=Ra(r,c,a,2);return p>0&&(d*=Lr[p]),{sample:"huntEvade",gain:u,rate:d}}let i=.22,l=1.05,s="whiff";e?.slam?(i=.16,l=.84,s="whiffSlam"):e?.mirrorExit?(i=.25,l=1.12,s="whiffMirror"):e?.airPursuit==="dash"||e?.airborne?(i=.24,l=1.14,s="whiffAir"):e?.fullLunge||e?.lunge?(i=.28,l=.92,s="whiffLunge"):(e?.heavy||e?.native==="cleaveCut")&&(i=.26,l=.89,s="whiffHeavy");let n=Ra(r,s,a,2.4);return n>0&&(l*=Lr[n],(s==="whiffLunge"||s==="whiffHeavy"||s==="whiffSlam")&&(l=Math.min(.97,l))),{sample:"miss",gain:i,rate:l}}function pu(t,e,r,a){if(t==="slam"){if(e?.outcome==="parried")return{sample:"slam",gain:.19,rate:1.05};if(e?.outcome==="hit")return{sample:"slam",gain:.27,rate:.96};if(e?.outcome==="whiff"||e?.outcome==="evaded"){let i=Ra(r,"slamMiss",a,2.4);return{sample:"slam",gain:.29,rate:.92*Lr[i]}}return null}if(e?.mirrorLand||e?.pane>=0){let i=Ra(r,"mirrorLand",a,2);return{sample:"airLand",gain:.26,rate:1.05*Lr[i]}}if(e?.move==="evasiveLand"){let i=Ra(r,"evasiveLand",a,2);return{sample:"airLand",gain:.22,rate:.95*Lr[i]}}if(e?.landing){let i=(e.height??0)>=1.5,l=Ra(r,i?"highLand":"dropLand",a,2);return{sample:i?"land":"airLand",gain:i?.22:.2,rate:(i?1.02:.98)*Lr[l]}}return null}function fu(t,e,r,a){let i=!!(t.fullLunge||t.heavy||t.slam),l=!!(t.airPursuit||t.airborne),s=Number.isFinite(t.x)&&Number.isFinite(t.z)||i||l||!!t.mirrorExit||!!t.lunge||!!t.native;if(t.kind==="parry"){if(t.perfect){let f=1;if(s){f=t.mirrorExit?1.06:i?.95:l?1.04:1;let h=Ra(r.parry,"perfect",a,2);h>0&&(f*=Lr[h])}return{sample:"riposte",gain:.43,rate:f}}let d=e?"bind":"deflect",p=1;if(s){p=t.mirrorExit?1.08:l?1.06:i?.93:1.02;let f=Ra(r.parry,d,a,2);f>0&&(p*=Lr[f])}return{sample:d,gain:.31,rate:p}}let n=.31,o=1.04,c="light";t.slam?(n=.36,o=.86,c="slam"):i?(n=.36,o=.94,c="heavy"):t.mirrorExit?(n=.34,o=1.1,c="mirror"):l&&(n=.33,o=1.08,c="air");let u=Ra(r.hurt,c,a,2);return u>0&&(o*=Lr[u]),{sample:"huntHit",gain:n,rate:o}}var hu={awaken:.24,duel:.31,warn:.28,feint:.21,predict:.29,caught:.26,shatter:.26,swing:.26,pulse:.135,win:.28,loss:.28,vanish:.29,reflections:.24,tell:.32,fracture:.235,reversal:.25,drawGlass:.21,seal:.25,shear:.24,cleave:.27,usurp:.2,shed:.18,forge:.19,ingress:.24,egress:.34,recall:.28,release:.23,execution:.26,commit:.24,catch:.22,clinch:.26,turnback:.22,slam:.31,foresee:.27,vision:.3,toll:.31,rewind:.25,survive:.29,plunge:.36,restore:.29,airDraw:.18,airLock:.24,airCut:.22,airReverse:.3,airRuin:.23,airLand:.19,airCrash:.26,perfectStart:.26,perfectDraw:.18,perfectLock:.25,perfectCut:.24,perfectGap:.13,perfectTrap:.29,perfectEnd:.22},Nn=60/78,Cc=t=>2**(t/12),mu=[0,0,3,-2].map(Cc),r5=[0,-1,-5,-7].map(Cc),vu=[-6,1,-3,4,6].map(Cc),xu={quickstep:["huntEvade",.19,1.07],deflect:["deflect",.285,1.14],brace:["bind",.27,.89],turnblade:["huntClash",.36,.92]},gu={adapt:["feint",.22,1.24],adaptFailed:["shatter",.22,1.28],signatureSlip:["huntEvade",.21,1.18],signatureHold:["bind",.18,1.12],signatureOpen:["perfectGap",.2,1.15],falseVuln:["hush",.16,1.18],bluffBreak:["fracture",.24,1.16],intimidate:["depth",.2,.78],intimidateEnd:["release",.15,1.08],conditionGap:["feint",.16,.92],conditionTrap:["huntWarn",.28,1.08],arenaHerd:["huntPortal",.18,.96],arenaTrap:["seal",.26,.94],arenaAbort:["perfectGap",.18,1.22],slip:["huntEvade",.18,1.26],decoyFracture:["fracture",.18,1.32],respect:["bow",.22,1.05]},i5=new Set(["shatter","fracture","reversal","turnback","caught","airReverse"]);function qr(){return{key:"",streak:0,at:-1/0}}function l5(t){let e=0,r=0,a,i=-1,l=-1,s=-1,n=-1,o=null,c=null,u=null,d=qr(),p=qr(),f=qr(),h=qr(),m=new Map;function v(M,P=1,z=0,S,L){if(!(!t.audible||!(M==="pulse"?t.levels.music:t.levels.effects)))return t.hall?.play(M,hu[M],P,z,S,L)}function x(){a?.setTargetAtTime(0,t.ctx.currentTime,.018),a=void 0}function g(){x(),e=r=0}function w(){g(),i=-1,l=-1,s=-1,n=-1,o=null,c=null,u=null,d=qr(),p=qr(),f=qr(),h=qr(),m.clear()}function y(){w(),t.hall?.choke?.("all",.014)}function b(M,P=0,z=0,S){let L=Bo(P),C=t.ctx?.currentTime??0;if(Object.hasOwn(xu,M)){if(!t.audible||!t.levels.effects)return;let[A,T,_]=xu[M];if(M!=="quickstep"){if(M!=="turnblade"&&C>=i&&C-i<.09)return;i=C}M==="turnblade"&&t.hall?.choke?.(["cast","defense"],.014);let{sample:D,gain:R,rate:I}=e5(M,A,T,_,d,C);return t.hall?.play(D,R,I,.84*L,S)}if(Object.hasOwn(gu,M)){if(!t.audible||!t.levels.effects)return;let A=m.get(M)??-1/0;if(C>=A&&C-A<.12)return;m.set(M,C);let[T,_,D]=gu[M];return t.hall?.play(T,_,D,.84*L,S)}if(M==="mirrorBurst")return!t.audible||!t.levels.effects||C>=n&&C-n<.18?void 0:(n=C,t.hall?.choke?.("cast",.016),t.hall?.play("dash",.24,1.08,.84*L,S));if(M==="castLock"){if(!t.audible||!t.levels.effects||!S?.fullLunge&&!S?.lunge&&!S?.mirrorExit&&!S?.airPursuit)return;if(S.castSerial!=null){if(S.castSerial===o)return}else if(C>=l&&C-l<.45)return;let A=S.mirrorExit?.26:S.fullLunge?.22:S.airPursuit?.21:.17,T=S.mirrorExit?1.22:S.airPursuit==="slam"?.92:S.airPursuit?1.18:S.fullLunge?1.16:1.08,_=t.hall?.play("commit",A,T,.84*L,S);return _&&(l=C,o=S.castSerial??null),_}if(M==="whiff"||M==="evade"){if(!t.audible||!t.levels.effects)return;if(S?.castSerial!=null){if(S.castSerial===u)return}else if(C>=s&&C-s<.08)return;let A=a5(M,S,f,C),T=t.hall?.play(A.sample,A.gain,A.rate,.84*L,S);return T&&(s=C,u=S?.castSerial??null),T}if(M==="swing"){if(!t.audible||!t.levels.effects||S?.castSerial!=null&&S.castSerial===c)return;let A=t5(S,p,C);if(A){let T=t.hall?.play(A.sample,A.gain,A.rate,.84*L,S);return T&&(t.hall?.choke?.("cast",.012,T),S?.castSerial!=null&&(c=S.castSerial)),T}}if(M==="slam"&&S?.inversion&&S.inversion!=="easy")return v(M,S.inversion==="nightmare"?.76:1.12,.84*L,S);if(M==="slam"&&S?.outcome){if(!t.audible||!t.levels.effects)return;let A=pu("slam",S,h,C);if(A)return t.hall?.choke?.("cast",.014),t.hall?.play(A.sample,A.gain,A.rate,.84*L,S)}if(M==="airDraw"&&S?.move==="airLaunch")return!t.audible||!t.levels.effects?void 0:t.hall?.play("airDraw",.21,1.06,.84*L,S);if(M==="vision"||M==="toll")return v(M,vu[z]??vu[0],.78*L);if(M==="predict"||M==="reflections"){v(M);return}if(M==="step"||M==="tell"){if(M==="tell"){v(M,1,.76*L),t.footstep("light",!0);return}if(!t.audible||!t.levels.effects)return;if(S&&Number.isFinite(S.x)&&Number.isFinite(S.z)){let A=pu("step",S,h,C);if(A){let T=!!(S.mirrorLand||S.pane>=0),_=t.hall?.play(A.sample,A.gain,A.rate,.84*L,S,T?{carry:!0}:null);if(_||t.clips?.get("morrow_signal")?.length)return _}}t.footstep("light",!0);return}return(M==="ingress"||M==="egress")&&t.hall?.choke?.("mirror",M==="egress"?.014:.016),i5.has(M)&&t.hall?.choke?.(["cast","mirror"],.014),M==="duel"||M==="perfectEnd"?(w(),t.hall?.choke?.(["cast","mirror","outcome"],.014),e=Nn):M==="shatter"||M==="fracture"||M==="reversal"?(x(),e+=Nn):(M==="vanish"||M==="perfectStart"||M==="win"||M==="loss"||M==="timeout")&&(w(),t.hall?.choke?.(["cast","mirror","outcome"],.014)),Object.hasOwn(hu,M)?v(M,M==="perfectDraw"||M==="perfectCut"?r5[z]??1:1,.84*L,S):void 0}function k(M,P){if(!P)return g();if(M<=0||(e-=M,e>0))return;a=v("pulse",mu[r]),r=(r+1)%mu.length;let z=2*Nn;e+=z*(1+Math.floor((-e+1e-9)/z))}return{cue:b,update:k,reset:y}}var Di=48,Hn=6,pp=Ke+.006,fp=`dot(vPoint.xz,vPoint.xz) <= ${Ze*Ze}`,s5=`
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec2 vFacet;
  void main() {
    vPoint = (modelMatrix * vec4(position,1.)).xyz;
    vLocal = position.xz;
    vFacet = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
  }`,n5=`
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
    ${xe}
  }`;function o5(t){let e=new Ot,r=new $i(new Float32Array(Di*9),3),a=vt(711),i=[];for(let p=0;p<Di;p++){let f=a()**3;i.push(0,f,-.24,f,.76,f)}e.setAttribute("position",r),e.setAttribute("uv",new ye(i,2)),e.boundingSphere=new _h(new me,1.01);let l={...t,uGrip:{value:0},uPerfect:{value:0},uRemaining:{value:0},uLate:{value:0},uReach:{value:1},uOrigin:{value:new Sa},uEdge:{value:new Sa},uProgress:{value:0},uLock:{value:0},uLockSnap:{value:0},uGuard:{value:0},uEcho:{value:0},uReduced:{value:0}},s=new Ae(e,new Le({uniforms:l,vertexShader:s5,fragmentShader:n5,transparent:!0,depthWrite:!1}));s.name="Morrow warning",s.renderOrder=2;let n,o=!1,c=0;function u(){s.visible=!1,o=!1,c=0,l.uLockSnap.value=0}function d(p,f,h){if(s.visible=!!f&&f.reach>0&&f.halfAngle>0,!s.visible){o=!1,c=0,l.uLockSnap.value=0;return}let{x:m,z:v,reach:x,halfAngle:g,yaw:w,progress:y,locked:b,kind:k}=f;if(b&&!o&&k!=="predict"?c=1:b?p>0&&c>0&&(c=Math.max(0,c-p/.18)):c=0,o=!!b,s.position.set(m,pp,v),s.rotation.y=w,s.scale.set(x,1,x),n!==g){n=g,l.uEdge.value.set(Math.cos(g),Math.sin(g));let M=1/Math.cos(g/Di);for(let P=0;P<=Di;P++){let z=g*(2*P/Di-1),S=Math.sin(z)*M,L=Math.cos(z)*M;P&&r.setXYZ(3*P-1,S,0,L),P<Di&&r.setXYZ(3*P+1,S,0,L)}r.needsUpdate=!0}l.uOrigin.value.set(f.pane>=0?x:0,f.travel??0),l.uRemaining.value=f.final?Math.max(1,(f.total??1)-(f.beat??0)):0,l.uLate.value=f.final&&f.late?1:0,l.uReach.value=x,l.uProgress.value=J.clamp(y,0,1),l.uLock.value=b?1:0,l.uLockSnap.value=h?0:c,l.uGrip.value=k==="execution"?1:0,l.uPerfect.value=f.perfect?1:0,l.uGuard.value=k==="predict"?1:0,l.uEcho.value=k==="copy"?1:0,l.uReduced.value=h?1:0}return{mesh:s,update:d,reset:u}}var c5=`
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
  }`,u5=`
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
    ${xe}
  }`,d5={hit:0,hurt:1,parry:2,shatter:3,awaken:4},p5=[.3,.34,.42,.75,.87];function f5(t,e){let r=new _t,a=[-1,0,-1,-1,0,1,1,0,1,1,0,1,1,0,-1,-1,0,-1],i=Array(a.length).fill(0),l=vt(718);for(let f=0;f<32;f++){let h=f*2.399963+l()*.45,m=l(),v=l(),x=-.13-.34*l();a.push(-.89,0,0,.82,0,.08,-.42,.14,x,-.42,.14,x,.82,0,.08,-.19,0,x*1.2);for(let g=0;g<6;g++)i.push(h,m,v)}let s=new lt(new Float32Array(Hn*4),4).setUsage(gt),n=new lt(new Float32Array(Hn*4),4).setUsage(gt);r.setAttribute("position",new ye(a,3)),r.setAttribute("chip",new ye(i,3)),r.setAttribute("stamp",s),r.setAttribute("dir",n);let o={value:0},c=new Le({uniforms:{...t,uReduced:o},vertexShader:c5,fragmentShader:u5,side:qe,depthWrite:!1,transparent:!0});c.forceSinglePass=!0;let u=new Ae(r,c);u.name="Morrow glass impacts",u.renderOrder=3,u.frustumCulled=!1;function d(f,h,m,v){let x=d5[m];if(x===void 0||!Number.isFinite(f)||!Number.isFinite(h))return;r.instanceCount===Hn&&(s.array.copyWithin(0,4),n.array.copyWithin(0,4),r.instanceCount--);let g=e?.(),w=0,y=0,b=0,k=!1;if(typeof v=="number"&&Number.isFinite(v))w=Math.sin(v),y=Math.cos(v),k=!0;else if(v&&typeof v=="object"){if(Number.isFinite(v.dx)&&Number.isFinite(v.dz)){let z=Math.hypot(v.dx,v.dz);z>.001&&(w=v.dx/z,y=v.dz/z,k=!0)}else Number.isFinite(v.yaw)&&(w=Math.sin(v.yaw),y=Math.cos(v.yaw),k=!0);Number.isFinite(v.style)&&(b=v.style)}else(x===1||x===2)&&g&&g.valid&&g.age<=.35&&(!Number.isFinite(g.reach)||Math.hypot(f-g.x,h-g.z)<=g.reach+2.5)&&(w=Math.sin(g.yaw),y=Math.cos(g.yaw),b=g.style,k=!0);let M=k?x===0||x===1?.85:x===2?-.78:x===3?.25:0:0,P=r.instanceCount++;s.setXYZW(P,f,h,0,x),n.setXYZW(P,w,y,M,b),s.needsUpdate=!0,n.needsUpdate=!0,u.visible=!0}function p(f,h){if(!r.instanceCount||(o.value=h?1:0,r.setDrawRange(0,h?6:a.length/3),!f))return;let m=0;for(let v=0;v<r.instanceCount;v++){let x=s.getW(v),g=s.getZ(v)+f/p5[x];g<1&&(s.setXYZW(m,s.getX(v),s.getY(v),g,x),n.copyAt(m++,n,v))}r.instanceCount=m,u.visible=m>0,s.needsUpdate=!0,n.needsUpdate=!0}return{mesh:u,burst:d,update:p}}function h5(t,e={value:null}){let r={uSky:{value:t.environment},uCracks:e},a={yaw:0,age:10,style:0,x:NaN,z:NaN,reach:NaN,valid:!1},i=o5(r),l=f5(r,()=>a),s=[i.mesh,l.mesh];function n(){a.yaw=0,a.age=10,a.style=0,a.x=NaN,a.z=NaN,a.reach=NaN,a.valid=!1,i.reset(),l.mesh.visible=!1,l.mesh.geometry.instanceCount=0}function o(u,d,p){d&&Number.isFinite(d.yaw)&&d.kind!=="predict"?(a.yaw=d.yaw,a.age=0,a.style=d.final?2:d.kind==="copy"?1:0,a.x=Number.isFinite(d.x)?d.x:NaN,a.z=Number.isFinite(d.z)?d.z:NaN,a.reach=Number.isFinite(d.reach)&&d.reach>0?d.reach:NaN,a.valid=!0):u>0&&(a.age+=u),i.update(u,d,p),l.update(u,p)}function c(){for(let u of s)u.removeFromParent(),u.geometry.dispose(),u.material.dispose()}return n(),t.add(...s),{update:o,burst:l.burst,reset:n,dispose:c}}var Ql=6,hp=.86,jr={easy:{maxBeats:2,dashOpen:!0,backCancel:!1,mirrorReturn:!1,airDepth:0,leadSec:.26,cooldown:2.3,obsDelay:16,switchReach:!1},hard:{maxBeats:3,dashOpen:!0,backCancel:!0,mirrorReturn:!1,airDepth:2,leadSec:.38,cooldown:2.4,obsDelay:12,switchReach:!0},nightmare:{maxBeats:6,dashOpen:!0,backCancel:!0,mirrorReturn:!0,airDepth:3,leadSec:.52,cooldown:1.8,obsDelay:9,switchReach:!0}},fl={id:"launch",clip:"attack_up_floor_to_air_02",at:.31,length:.64,reach:3.45,responseLead:.42,launches:!0,launch:hp,knockback:1.9,power:34,lift:1.35},mp={id:"airPursuit",clip:"dash_air_attack",at:.24,length:.5,reach:3.85,responseLead:.26,airborne:!0,chases:!0,launch:hp,knockback:2.1,power:34,height:1.65},m5={id:"airSlam",clip:"attack_air_to_floor_02_loop",at:.26,length:.56,reach:3.95,responseLead:.26,airborne:!0,slam:!0,heavy:!0,knockback:5.8,power:48,height:2.05};function Lc(t){t.stage=t.active?.phase??null}function v5(t=et.id){return{serial:0,stage:null,cooldownUntil:0,lastReason:null,lastBranches:[],watch:{weapon:t,pending:t,since:0,swappedAt:-1,guardSince:-1,guardSeen:!1},active:null}}function at(t,e="reset",r=0){let a=t.mind.combo;a&&((e==="interrupted"||e==="stunned")&&t.mind.tactics?.habits?.activeRead?Fo(null,t,!1,"parried"):a.active?.phase==="habitRead"&&E4(t),a.active&&(a.lastReason=e,a.lastBranches=a.active.history.slice(),a.active=null),Lc(a),r>0&&(a.cooldownUntil=Math.max(a.cooldownUntil,t.clock+r)))}function x5(t){if(!t)return null;let e=!!t.frames?.length,r=t.hits?.length?t.hits:[{frame:Math.round((t.at??.28)*60),reach:t.reach??3.1,heavy:!!t.heavy}],a=r[0].frame,i=r.at(-1).frame,l=e?t.frames.length:Math.ceil((t.length??.6)*60),s=r.reduce((y,b)=>Math.max(y,b.reach??0),t.reach??0),n=s>Ql||r.some(y=>!!y.bolt),o=Math.max(0,l-1-i),c=!!t.heavy||r.some(y=>!!y.heavy),u=r.length>=2,d=0,p=0,f=0;if(e){let y=t.frames[0],b=t.frames[Math.min(i,t.frames.length-1)],k=t.frames.at(-1),M=ce(y.yaw??0),P=ie(y.yaw??0);d=(b.x-y.x)*M+(b.z-y.z)*P;let z=(k.x-y.x)*M+(k.z-y.z)*P;p=Math.max(0,-z);let S=y.y??0;for(let L of t.frames)f=Math.max(f,(L.y??0)-S)}let h=a<=16?"fast":a<=28?"medium":"slow",m=!!t.launches||f>=.72||!!t.air&&f>=.35,v=!!t.lunge||!!t.chases||t.clip==="combo_attack_01_03"||!n&&d>=1.45,x=n||p>=.9,g=(!e||t.pane>=0)&&(n||v||a<=26&&!t.air),w=[];return n&&w.push("ranged"),v&&w.push("chase"),m&&w.push("launch"),x&&w.push("space"),!n&&a<=20&&o<=22&&w.push("probe"),(c||u||t.slam)&&w.push("finisher"),(t.air||t.airborne)&&w.push("air"),{move:t,learned:e,id:t.id,weapon:t.weapon??et.id,pane:t.pane??-1,reach:s,ranged:n,firstHit:a,lastHit:i,totalFrames:l,startup:a,speed:h,recovery:o,safeRecovery:o<=18,heavy:c,multi:u,launch:m,chase:v,space:x,safeSwitch:g,forwardTravel:Math.max(0,d),air:!!(t.air||t.airborne),roles:w}}function ln(t){let e=[];for(let u=0;u<t.panes.length;u++){let d=t.panes[u];!d.move||d.broken||!At(t,d.move)||e.push(x5(d.move))}e.sort((u,d)=>(d.move.serial??0)-(u.move.serial??0));let r=u=>e.find(u)??null,a=r(u=>u.ranged&&u.weapon!==et.id&&u.safeSwitch)??r(u=>u.ranged&&u.safeSwitch)??r(u=>u.ranged),i=r(u=>u.space&&u.weapon!==et.id&&u.safeSwitch)??r(u=>u.space&&u.safeSwitch),l=r(u=>u.chase&&!u.ranged&&u.safeSwitch)??r(u=>u.chase&&!u.ranged),s=r(u=>u.launch&&!u.ranged&&u.safeSwitch),n=r(u=>!u.ranged&&(u.heavy||u.multi)&&u.safeSwitch)??r(u=>!u.ranged&&u.heavy),o=r(u=>!u.ranged&&u.speed==="fast"&&u.safeSwitch),c=r(u=>u.weapon!==et.id&&!u.ranged&&u.safeSwitch);return{all:e,ranged:a,space:i,chase:l,launch:s,heavy:n,fast:o,altWeapon:c}}function g5(t,e,r){let a=e.mind,i=a.combo;if(!i)return;let l=jr[t.rules.tier],s=i.watch;r.weapon!==s.pending&&(s.pending=r.weapon,s.since=e.ticks),s.weapon!==s.pending&&e.ticks-s.since>=l.obsDelay&&(s.weapon=s.pending,s.swappedAt=e.ticks,i.active&&i.active.seenWeapon!==s.weapon&&(i.active.weaponSwapped=!0)),r.action?.id==="guard"?(s.guardSince<0&&(s.guardSince=e.ticks),s.guardSeen=e.ticks-s.guardSince>=l.obsDelay):(s.guardSince=-1,s.guardSeen=!1)}function y5(t,e,r){let a=e.hits.at(-1).frame,i=Jt.weapons.get(t.weapon??et.id)?.moves?.get(t.id),l=t.switchAt??i?.switchAt,s=l!=null?Math.ceil(l/r-1e-7):Math.max(a+4,e.frames-Math.round(.22/r));return Math.max(a+3,s)}function w5(t,e,r,a){let i=t.mind.combo?.active;if(!i||i.beats<=1)return a;let l=r.bolt&&e.hits.length>=4?Math.min(a,30):a,s=Math.max(.48,1-.14*Math.min(4,i.hitsLanded));return l*s}function Ui(t,e,r,a){let i=e.mind,l=i.tactics,s=jr[t.rules.tier].leadSec,n=r.x+l.vx*s,o=r.z+l.vz*s,c=ee(e,r),u=ze(l.vx,l.vz),d=i.spar?null:xn(l.habits,t.rules.tier,e.clock),p=d&&(d.habit==="escapeLeft"||d.habit==="escapeRight")?d.side:0,f=a?.probeEscape||p||(i.repeats>=2?i.side:0),h=a?.probeEscape||p&&(u>=.45||Math.sign(l.drift)===f)||u>=.9&&u<2.6&&Math.sign(l.drift)===f;if(f&&h){let v=f*s*2.1;n+=ie(c)*v,o-=ce(c)*v}let m={x:n,z:o};return $e(m,t.rules.ring-.45),ee(e,m)}function k5(t,e,r){let a=e.mind.tactics,i=le(e,r),l=a.side>0?[7,1]:[1,7],s=null,n=-1/0;for(let o of l){let c=xr(t,e,r,o);if(!c)continue;let u=ze(c.endX-r.x,c.endZ-r.z);if(u<1.45||u>3.75||u>i-.55)continue;let d=t.rules.ring-ze(c.endX,c.endZ);if(d<1.1)continue;let p=-Math.abs(u-2.35)+Math.min(2,d)*.4+(o===l[0]?.25:0);p>n&&(n=p,s=c)}return s}function b5(t,e,r){let a=le(e,r),i=null,l=-1/0;for(let s of[4,3,5]){let n=xr(t,e,r,s);if(!n)continue;let o=ze(n.endX-r.x,n.endZ-r.z);if(o<a+1)continue;let c=t.rules.ring-ze(n.endX,n.endZ);if(c<1.2)continue;let u=(s===4?.4:.15)+Math.min(3.5,c)*.5-Math.abs(o-5.8)*.35;u>l&&(l=u,i=n)}return i}function z5(t,e){let r=t.mind;if(r.phase>=2||r.spar)return null;let a=-1,i=1/0;for(let n=0;n<Ue;n++){if(r.panes[n].broken)continue;let o=dt(n),c=-or*ce(o.yaw),u=-or*ie(o.yaw),d=ze(t.x-c,t.z-u);d<i&&(i=d,a=n)}if(a<0)return null;let l=-1,s=1/0;for(let n=0;n<Ue;n++){if(n===a||r.panes[n].broken)continue;let o=dt(n),c=-or*ce(o.yaw),u=-or*ie(o.yaw),d=ze(e.x-c,e.z-u);d<s&&(s=d,l=n)}return l>=0?{entry:a,exit:l}:null}function We(t,e){t.active&&(t.active.phase=e),Lc(t)}function ca(t,e,r,a,i=0,l=0){let s=e.mind,n=s.combo,o=jr[t.rules.tier];return s.routePane=-1,n.active={id:++n.serial,phase:r,beats:i,hitsLanded:l,maxBeats:o.maxBeats,seenWeapon:n.watch.weapon,weaponSwapped:!1,lostPane:-1,probeEscape:0,lastOutcome:null,plannedPane:-1,entryPane:-1,exitPane:-1,chaseUntil:0,history:[a]},Lc(n),n.active}function M5(t,e,r,a){let i=e.mind,l=i.tactics,s=i.combo,n=jr[t.rules.tier];if(!s||s.active||i.mindgame?.active||i.arena?.active||i.adapt?.active||e.clock<i.wait||i.splits<i.phase&&e.clock>=i.deadline||i.final||i.decision||i.verdict||i.rehearsal||i.chain||i.routePane>=0||i.practiceExecution||i.bladePlan?.practice||l.intent==="cutoff"||_c(e,t.rules.tier)||l.exchange<1||r.y>.35)return null;let o=ln(i),c=le(e,r),u=ee(e,r);if(Math.abs(ht(e.yaw,u))>1.15)return null;if(!i.spar&&t.rules.tier!=="nightmare"&&l.exchange>=2&&l.habits&&e.clock>=l.habits.cooldownUntil){let T=xn(l.habits,t.rules.tier,e.clock);if(T){let _=yt(e.x,e.z,u,t.rules.ring);if(T.habit==="parryGuard"&&c<=Ha.reach){let D=s.serial%2===1&&c<=Mt.reach?{...Mt,responseLead:.52,habitRead:"parryGuard"}:{...Ha,responseLead:.44,habitRead:"parryGuard"};return l.bait=!1,Rl(t,e,"parryGuard",0,D.id,u),ca(t,e,"habitRead","habit:parryGuard",n.maxBeats),{move:D,kind:"strike"}}if(!l.bait&&T.habit==="escapeBack"&&c>=2.35&&c<=Xe.reach&&l.flight<3.5&&_>=1.9){let D={...Xe,responseLead:.34,habitRead:"escapeBack"};return Rl(t,e,"escapeBack",0,D.id,u),ca(t,e,"habitRead","habit:escapeBack",n.maxBeats),{move:D,kind:"strike"}}if(!l.bait&&!Ta(e,r)&&(T.habit==="escapeLeft"||T.habit==="escapeRight")&&(o.all.length>0||l.observed>=1)&&T.weight>=1.8&&c<=Xe.reach){if(c<=3.25){let D=T.side*.56,R={...Mt,responseLead:.36,habitRead:T.habit,habitBias:D};return Rl(t,e,T.habit,T.side,R.id,u+D),ca(t,e,"habitRead","habit:"+T.habit,n.maxBeats),{move:R,kind:"strike"}}if(_>=1.9){let D=T.side*.62,R={...Xe,responseLead:.36,habitRead:T.habit,habitBias:D};return Rl(t,e,T.habit,T.side,R.id,u+D),ca(t,e,"habitRead","habit:"+T.habit,n.maxBeats),{move:R,kind:"strike"}}}}}if(e.clock<s.cooldownUntil||l.bait)return null;let d=i.phase===2&&Mc(t,i),p=!i.spar&&(l.observed>=1||l.pressure>.45||l.guards>.35||l.reversals>=1),f=o.all.length>0||i.spar&&l.observed>=1||p&&l.exchange>=2;if(!f&&!d)return null;let h=t.rules.tier==="easy"?!i.spar&&n.dashOpen&&l.exchange>=2&&(o.all.length>0||p)&&c>=3&&c<=5.5&&l.flight<2&&Wa(t,e):n.dashOpen&&c>=2.85&&c<=6.8&&Wa(t,e);if(f&&h&&(!((t.rules.tier==="hard"||t.rules.tier==="nightmare")&&i.duelist.charges<2)||c>=4.8)){let T=k5(t,e,r);if(T&&Sc(t,e,T,"approach"))return ca(t,e,"approach","dash"),{stage:"footwork"}}let m=Ta(e,r),v=!m&&mr(e,r)&&(l.rolls>=.45||l.escapes.length>=1),x=l.intent!=="withdraw"||e.clock>=l.until,g=t.rules.tier==="easy",w=l.recentNative??[],y=l.lastChosenId,b=T=>w.length>=2&&w[0]===T&&w[1]===T,k=e.clock-l.lastRoll,M=e.clock-l.lastMeleeAttack,P=!i.spar&&x&&l.observed>=2&&l.pressure>=.95&&l.range<=3.65&&(l.retreatReads??0)<2&&l.lastRoll>0&&(l.lastMeleeStart??-10)>l.lastRoll&&k<=(g?1.55:2.8)&&M>=0&&M<=(g?1.1:1.8),z=(m||v)&&x&&c<=3.85,S=!z&&P&&(g?c<=2.95&&y!=="quick"&&!b("quick"):c<=3.85);if(f&&(z||S)){let T=yt(e.x,e.z,u,t.rules.ring),_=c>3.15&&y!=="drawCut"&&T>=1.85?{...Xe,responseLead:.3}:(c>2.95||t.rules.tier==="hard"&&y!=="pursuit")&&!b("pursuit")&&c<=a.pursuit.reach?{...a.pursuit,responseLead:.3}:c<=3.05&&y!=="quick"&&!b("quick")?{...a.quick,responseLead:.3}:c<=3.15&&!b("opening")?{...a.opening,responseLead:.34}:c<=a.pursuit.reach&&!b("pursuit")?{...a.pursuit,responseLead:.3}:null;if(_)return ca(t,e,"probe","escapePressProbe",1),{move:_,kind:"strike"}}let L=l.whiffs>=1||l.observed>=2||l.pressure>=1.1,C=!i.spar&&p&&x&&(t.rules.tier==="easy"&&(l.exchange>=2||l.exchange>=1&&L)||t.rules.tier==="hard"&&(l.exchange>=3||l.exchange>=2&&L)),A=l.exchange>=2?Xe.reach:3.15;if(f&&C&&c<=A){let T=yt(e.x,e.z,u,t.rules.ring),_=xy(t,e,r,a,T,s.serial);if(_)return ca(t,e,_.phase,_.tag,_.terminal?n.maxBeats:1),{move:_.move,kind:"strike"}}if(d&&x&&c>3.15&&c<=Xe.reach){let T=yt(e.x,e.z,u,t.rules.ring),_=y!=="drawCut"&&T>=1.85?{...Xe,responseLead:.3}:c<=a.pursuit.reach&&!b("pursuit")?{...a.pursuit,responseLead:.3}:null;if(_)return ca(t,e,"probe","phaseThreeMid",1),{move:_,kind:"strike"}}if(f&&c<=3.15&&l.intent!=="withdraw"){let T=!i.spar&&l.recentNative?.length>=2&&l.recentNative[0]==="quick"&&l.recentNative[1]==="quick",_=c<=2.9&&!T?{...a.quick,responseLead:.34}:{...a.opening,responseLead:.42};return ca(t,e,"probe","probe",1),{move:_,kind:"strike"}}return null}function P5(t,e,r,a,i,l){let s=e.mind,n=s.combo,o=n?.active,c=jr[t.rules.tier];if(!o||i)return at(e,i?"stepBlocked":"inactive",c.cooldown*.6),null;let u=le(e,r),d=ln(s);if(a==="approach"){if(o.weaponSwapped&&(o.seenWeapon=n.watch.weapon,o.weaponSwapped=!1,o.history.push("adaptSwap")),u<=4.3){if(We(n,"probe"),o.beats++,!s.spar&&t.rules.tier==="easy"&&u>=2.55&&u<=Xe.reach&&yt(e.x,e.z,ee(e,r),t.rules.ring)>=1.9)return o.history.push("role:drawCut"),{move:{...Xe,responseLead:.34},kind:"strike"};o.history.push("probe");let p=!s.spar&&s.tactics.recentNative?.length>=2&&s.tactics.recentNative[0]==="quick"&&s.tactics.recentNative[1]==="quick";return{move:u<=3.25&&!p?{...l.quick,responseLead:.31}:{...l.opening,responseLead:.36},kind:"strike"}}return c.switchReach&&d.ranged&&u<=d.ranged.reach?(We(n,"rangedSwitch"),o.plannedPane=d.ranged.pane,o.beats++,o.history.push("copy:"+d.ranged.weapon),{move:{...d.ranged.move,responseLead:.56},kind:"copy",leadAim:Ui(t,e,r,o)}):u<=5?(We(n,"followup"),o.beats++,o.history.push("closeCut"),{move:He,kind:"strike"}):(at(e,"escapedDash",c.cooldown*.5),null)}if(a==="backCancel"){if(o.weaponSwapped){if(o.seenWeapon=n.watch.weapon,o.weaponSwapped=!1,o.history.push("swapReeval"),!!Jt.weapons.get(o.seenWeapon)?.ranged)return u<=5.6?(We(n,"followup"),o.beats++,o.history.push("closeOnSwap"),{move:He,kind:"strike"}):(at(e,"weaponSwap",c.cooldown*.5),null);if(u<2.3)return We(n,"followup"),o.beats++,o.history.push("sweepOnSwap"),{move:{...l.sweep,responseLead:.36},kind:"strike"}}let p=o.plannedPane>=0?s.panes[o.plannedPane]?.move:null;if(o.lostPane>=0&&o.plannedPane<0||o.plannedPane>=0&&(!p||!At(s,p)))if(o.history.push("lostPane"),o.plannedPane=-1,p=d.ranged?.move??null,p)o.plannedPane=p.pane;else{let h=d.chase?Math.min(Ql,d.chase.reach+Math.min(2.6,d.chase.forwardTravel)*.85):0;return d.chase&&u<=h?(We(n,"followup"),o.beats++,o.history.push("chaseFallback"),{move:{...d.chase.move,responseLead:.42},kind:"copy",leadAim:Ui(t,e,r,o)}):u<=4.4?(We(n,"followup"),o.beats++,o.history.push("closeFallback"),{move:He,kind:"strike"}):(at(e,"lostPane",c.cooldown*.5),null)}if(u<2.05)return We(n,"followup"),o.beats++,o.history.push("crowdedSweep"),{move:{...l.sweep,responseLead:.34},kind:"strike"};if(p&&At(s,p)){let h=p.hits[0]?.reach??16;if(u<=h)return We(n,"rangedSwitch"),o.beats++,o.history.push("copy:"+p.weapon),{move:{...p,responseLead:.56},kind:"copy",leadAim:Ui(t,e,r,o)}}let f=d.chase?Math.min(Ql,d.chase.reach+Math.min(2.6,d.chase.forwardTravel)*.85):0;return d.chase&&u<=f?(We(n,"followup"),o.beats++,o.history.push("copy:"+d.chase.id),{move:{...d.chase.move,responseLead:.42},kind:"copy",leadAim:Ui(t,e,r,o)}):u<=4.8?(We(n,"followup"),o.beats++,o.history.push("closeCut"),{move:He,kind:"strike"}):(at(e,"escapedBackCancel",c.cooldown*.6),null)}return a==="mirrorDash"?u<=3.85?(We(n,"launch"),o.beats++,o.history.push("launch"),{move:fl,kind:"strike"}):(We(n,"mirrorReturn"),null):null}function S5(t,e,r,a,i,l){let s=e.mind,n=s.combo;if(!n||s.chain||s.fragment||s.final||s.decision||s.blades||s.mindgame?.active||s.arena?.active||s.adapt?.active||a.move.mindgame||a.move.arena||a.move.adapt||e.stun>0||t.result||e.health<=e.floor||s.splits<s.phase&&e.clock>=s.deadline||a.outcome==="parried"||a.next<a.hits.length||a.move.id==="counter"||a.flank||a.move.habitRead||a.move.id==="cleaveCut")return null;let o=y5(a.move,a,t.tick);if(i!==o||i>=a.frames-1)return null;let c=jr[t.rules.tier],u=le(e,r),d=a.outcome??(a.landed?"hit":"whiff"),p=!a.landed&&!!a.escape&&e.clock-s.tactics.lastRoll<=.65,f=n.active;if(!f){if(e.clock<n.cooldownUntil||a.move.lunge||a.move.air||a.move.airborne||(a.hits[0]?.reach??0)>Ql||!s.spar&&Dr(t,e,r))return null;let h=ln(s),m=s.tactics.observed>=1||s.tactics.pressure>.45||s.tactics.guards>.35||s.tactics.reversals>=1,v=mr(e,r),x=d==="evaded"||p,g=x&&Io(e,r),w=Ta(e,r)||g;if(t.rules.tier==="easy"){if(s.spar||s.tactics.exchange<2&&!g||!h.all.length&&!m||!(d==="hit"||d==="immune"||n.watch.guardSeen||x))return null;f=ca(t,e,"probe",a.move.frames?"copyProbe":"nativeProbe",1,d==="hit"?Math.max(1,a.hitsLanded||1):0)}else if(t.rules.tier==="hard"){let y=!s.spar&&(s.tactics.exchange>=3||w)&&(h.all.length>0||m)&&(d==="immune"||n.watch.guardSeen||x);if(d==="hit"){if(s.tactics.pressure>1.35&&!v||!h.all.length&&!(s.spar&&s.tactics.observed>=1)&&!(m&&(s.tactics.exchange>=3||v)))return null;f=ca(t,e,"probe",a.move.frames?"copyProbe":"probe",1,Math.max(1,a.hitsLanded||1))}else if(y)f=ca(t,e,"probe",a.move.frames?"copyProbe":"nativeProbe",1,0);else return null}else{if(s.tactics.pressure>1.35&&!v&&!g||!h.all.length&&!(s.spar&&s.tactics.observed>=1)&&!w||d!=="hit"&&!(w&&x))return null;f=ca(t,e,"probe",a.move.frames?"copyProbe":"probe",1,d==="hit"?Math.max(1,a.hitsLanded||1):0)}}if(f.lastOutcome=d,f.beats>=f.maxBeats)return null;if(a.escape&&(f.probeEscape=a.escape),f.phase==="probe"){let h=ln(s);if(f.weaponSwapped){f.seenWeapon=n.watch.weapon,f.weaponSwapped=!1,f.history.push("swapBranch");let v=!!Jt.weapons.get(f.seenWeapon)?.ranged;return v&&u<=4.8?(We(n,"followup"),f.beats++,{kind:"cast",move:He,warnKind:"strike"}):!v&&u<=3.7?(We(n,"followup"),f.beats++,{kind:"cast",move:{...l.sweep,responseLead:.36},warnKind:"strike"}):(at(e,"weaponSwap",c.cooldown*.5),null)}if(t.rules.tier==="easy"){let v=yt(e.x,e.z,ee(e,r),t.rules.ring),x=gy(t,e,r,d,h,l,f,v,n.watch.guardSeen,p,a.move.id);return x?(We(n,"followup"),f.beats++,f.history.push(x.tag),{kind:"cast",move:x.move,warnKind:x.warnKind,...x.useLeadAim?{leadAim:Ui(t,e,r,f)}:{}}):null}if(d==="hit"){let v=h.ranged??h.space;if(c.backCancel&&v&&Wa(t,e)&&(t.rules.tier!=="hard"||s.duelist.charges>=2)){let x=b5(t,e,r);if(x&&Sc(t,e,x,"backCancel"))return We(n,"backCancel"),f.plannedPane=v.pane,f.history.push("backCancel"),{kind:"footwork"}}if(u>3.55)return v&&u<=v.reach?(We(n,"rangedSwitch"),f.plannedPane=v.pane,f.beats++,f.history.push("copy:"+v.weapon),{kind:"cast",move:{...v.move,responseLead:.56},warnKind:"copy",leadAim:Ui(t,e,r,f)}):u<=4.6?(We(n,"followup"),f.beats++,f.history.push("pursuitLate"),{kind:"cast",move:{...l.pursuit,responseLead:.31},warnKind:"strike"}):null;if(Ta(e,r)&&f.beats===1&&u<=He.reach){let x=a.move.id!=="moonArc"&&u<=3.35?{...Mt,responseLead:.28}:{...He,responseLead:.28};return We(n,"followup"),f.beats++,f.history.push(x.id==="moonArc"?"escapeHitWide":"escapeHitClose"),{kind:"cast",move:x,warnKind:"strike"}}if(c.airDepth>=2&&r.y<.45){let x=h.altWeapon??h.launch??h.heavy;return x&&n.serial%2===0&&!v&&u<=x.reach?(We(n,"followup"),f.beats++,f.history.push("copy:"+x.weapon+":"+x.id),{kind:"cast",move:{...x.move,responseLead:.46},warnKind:"copy"}):(We(n,"launch"),f.beats++,f.history.push("launch"),{kind:"cast",move:fl,warnKind:"strike"})}return null}if(d==="immune"||n.watch.guardSeen){if(u<=Ha.reach){let v=h.heavy?.weapon===et.id&&u<=h.heavy.reach?{...h.heavy.move,responseLead:.48}:{...Ha};return We(n,"followup"),f.beats++,f.history.push(v.frames?"guardBreakCopy":"guardBreakCleave"),{kind:"cast",move:v,warnKind:v.frames?"copy":"strike"}}return null}let m=Ta(e,r)||Io(e,r);if((d==="evaded"||(t.rules.tier==="hard"||m)&&p)&&u<=Xe.reach){let v=yt(e.x,e.z,ee(e,r),t.rules.ring);if(m){let x=s.tactics.recentNative??[],g=x.length>=2&&x[0]==="pursuit"&&x[1]==="pursuit",w=!g&&u>2.65&&u<=He.reach?{move:{...He,responseLead:.28},tag:"escapeChaseClose"}:a.move.id!=="moonArc"&&u<=3.45?{move:{...Mt,responseLead:.28},tag:"escapeChaseWide"}:!g&&a.move.native!=="pursuit"&&u<=l.pursuit.reach?{move:{...l.pursuit,responseLead:.28},tag:"escapeChasePursuit"}:!g&&u<=He.reach?{move:{...He,responseLead:.28},tag:"escapeChaseClose"}:a.move.id!=="drawCut"&&u<=Xe.reach&&v>=1.85?{move:{...Xe,responseLead:.28},tag:"escapeChaseDraw"}:null;if(w)return We(n,"followup"),f.beats++,f.history.push(w.tag),{kind:"cast",move:w.move,warnKind:"strike"}}return t.rules.tier==="hard"&&a.move.id!=="drawCut"&&u<=4.15&&v>=1.85?(We(n,"followup"),f.beats++,f.history.push("escapeDrawCut"),{kind:"cast",move:{...Xe,responseLead:.44},warnKind:"strike"}):t.rules.tier==="hard"&&a.move.id!=="moonArc"&&u<=Mt.reach?(We(n,"followup"),f.beats++,f.history.push("escapeWide"),{kind:"cast",move:{...Mt,responseLead:.38},warnKind:"strike"}):(We(n,"followup"),f.beats++,f.history.push("pursuitCatch"),{kind:"cast",move:{...l.pursuit,responseLead:.32},warnKind:"strike"})}return null}if(t.rules.tier!=="easy"&&(f.phase==="followup"||t.rules.tier==="nightmare"&&f.phase==="finisher")&&f.beats<f.maxBeats&&Ta(e,r)){if((d==="evaded"||p)&&u<=Xe.reach){let h=s.tactics.recentNative??[],m=h.length>=2&&h[0]==="pursuit"&&h[1]==="pursuit",v=yt(e.x,e.z,ee(e,r),t.rules.ring),x=a.move.id!=="moonArc"&&u<=(t.rules.tier==="nightmare"?2.95:3.55)?{...Mt,responseLead:.28}:!m&&a.move.native!=="pursuit"&&u<=l.pursuit.reach?{...l.pursuit,responseLead:.28}:!m&&!a.move.lunge&&u<=He.reach?{...He,responseLead:.28}:a.move.id!=="drawCut"&&u<=Xe.reach&&v>=1.85?{...Xe,responseLead:.28}:null;if(x)return We(n,"finisher"),f.beats++,f.history.push("escapeCatchFinisher"),{kind:"cast",move:x,warnKind:"strike"}}if(d==="hit"&&c.airDepth>=2&&u<=3.55&&r.y<.45)return We(n,"launch"),f.beats++,f.history.push("launch"),{kind:"cast",move:fl,warnKind:"strike"}}return f.phase==="launch"?d!=="hit"||!a.launched||c.airDepth<2||r.y<.22&&r.air<=r.clock+.18||u>4.8?null:(We(n,"airPursuit"),f.beats++,f.history.push("airPursuit"),{kind:"cast",move:mp,warnKind:"strike"}):f.phase==="airPursuit"?d!=="hit"||c.airDepth<3||u>4.8?null:(We(n,"airSlam"),f.beats++,f.history.push("airSlam"),{kind:"cast",move:m5,warnKind:"strike"}):null}function _5(t,e,r,a){let i=e.mind,l=i.combo,s=l?.active;if(i.final||i.decision||i.mindgame?.active||i.arena?.active||i.adapt?.active||a.move.mindgame||a.move.arena||a.move.adapt)return null;let n=a.outcome??(a.landed?"hit":"whiff"),o=!a.landed&&!!a.escape&&e.clock-i.tactics.lastRoll<=.85,c=n==="evaded"||o,u=Ta(e,r),d=l&&!i.spar&&e.stun<=0&&!t.result&&e.health>e.floor&&!(i.splits<i.phase&&e.clock>=i.deadline)&&!i.chain&&i.routePane<0&&!a.move.mirrorExit&&!a.move.habitRead&&!a.flank&&a.move.id!=="counter"&&!a.move.air&&!a.move.airborne&&(a.hits[0]?.reach??0)<=Ql&&a.outcome!=="parried"&&c&&u,p=d&&!s&&e.clock>=l.cooldownUntil&&!Dr(t,e,r),f=!!s&&s.beats<s.maxBeats&&s.phase!=="rangedSwitch"&&s.phase!=="habitRead";if(d&&(p||f)){let v=le(e,r),x=i.tactics.recentNative??[],g=x.length>=2&&x[0]==="pursuit"&&x[1]==="pursuit",w=yt(e.x,e.z,ee(e,r),t.rules.ring),y=!!s&&s.phase!=="probe",b=(t.rules.tier==="easy"||y)&&v<=3.5&&a.move.id!=="moonArc"?{...Mt,responseLead:.28}:!g&&!a.move.lunge&&v<=He.reach?{...He,responseLead:.28}:v<=3.5&&a.move.id!=="moonArc"?{...Mt,responseLead:.28}:v<=Xe.reach&&a.move.id!=="drawCut"&&w>=1.85?{...Xe,responseLead:.28}:null;if(b){let k=s??ca(t,e,"probe","escapeChase",1);return We(l,k.phase==="probe"?"followup":"finisher"),k.beats++,k.probeEscape=a.escape||k.probeEscape||0,k.history.push("escapeEndChase"),{move:b,kind:"strike"}}}if(!s)return null;if(e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline)return at(e,"threshold"),null;let h=jr[t.rules.tier];if(s.lastOutcome=n,s.phase==="rangedSwitch"){if(!a.landed)return at(e,"escapedOnSwitch",h.cooldown),i.wait=Math.max(i.wait,e.clock+.34),null;if(s.weaponSwapped)return at(e,"weaponSwapAfterShot",h.cooldown*.7),null;if(h.mirrorReturn&&s.beats<s.maxBeats&&i.phase<2&&!i.spar){let x=z5(e,r);if(x)return We(l,"mirrorTransit"),s.entryPane=x.entry,s.exitPane=x.exit,s.history.push("mirrorReturn"),{transit:x};s.history.push("noMirror")}let v=le(e,r);return s.beats<s.maxBeats&&v<=3.65&&h.airDepth>=2?(We(l,"launch"),s.beats++,s.history.push("launch"),{move:fl,kind:"strike"}):s.beats<s.maxBeats&&v<=4.9?(We(l,"followup"),s.beats++,s.history.push("closeCut"),{move:He,kind:"strike"}):(at(e,"complete",h.cooldown),null)}if(s.phase==="habitRead")return at(e,a.landed?"habitCaught":"habitMissed",h.cooldown*.85),null;if(!a.landed&&s.phase==="followup"&&a.move?.comboRole)return s.history.push("whiffOpen"),at(e,"whiffFinisher",h.cooldown),i.wait=Math.max(i.wait??0,e.clock+(t.rules.tier==="easy"?.36:.28)),i.openUntil=Math.max(i.openUntil??0,e.clock+.42),null;if(!a.landed&&s.phase==="probe"&&n==="whiff")return s.history.push("whiffOpen"),at(e,"whiffProbe",h.cooldown),i.wait=Math.max(i.wait??0,e.clock+(t.rules.tier==="easy"?.36:.26)),null;let m=a.landed&&mr(e,r)?t.rules.tier==="easy"?.35:t.rules.tier==="hard"?.3:.22:h.cooldown;return at(e,a.landed?"complete":n,m),a.landed||(i.wait=Math.max(i.wait,e.clock+.26)),null}function C5(t,e,r){let a=e.mind.combo,i=a?.active,l=jr[t.rules.tier];if(!i||i.phase!=="mirrorTransit")return null;if(i.weaponSwapped)return at(e,"weaponSwapInMirror",l.cooldown*.6),null;let s=le(e,r);return s<=3.75?(We(a,"launch"),i.beats++,i.history.push("launch"),{move:fl,kind:"strike"}):s<=12.6?(We(a,"mirrorReturn"),i.chaseUntil=e.clock+1.85,i.history.push("mirrorClose"),{chase:!0}):(at(e,"escapedMirror",l.cooldown),null)}function L5(t,e,r){let a=e.mind,i=a.combo,l=i?.active;if(!l||l.phase!=="mirrorReturn")return null;let s=jr[t.rules.tier];if(e.clock>=l.chaseUntil||l.weaponSwapped||e.health<=e.floor)return at(e,l.weaponSwapped?"weaponSwapChase":"chaseExpired",s.cooldown*.7),null;let n=le(e,r),o=ee(e,r);if(la(e,o,t.tick),n<=3.65&&Math.abs(ht(e.yaw,o))<=1){nt(a.tactics);let c=r.y>.45;return We(i,c?"airPursuit":"launch"),l.beats++,l.history.push(c?"airPursuit":"launch"),{move:c?mp:fl,kind:"strike"}}if(n>4.6&&n<=8.4&&Wa(t,e))for(let c of[0,1,7]){let u=xr(t,e,r,c);if(!u)continue;let d=ze(u.endX-r.x,u.endZ-r.z);if(d>=1.45&&d<n-1.5&&Sc(t,e,u,"mirrorDash"))return l.history.push("mirrorDash"),{stage:"footwork"}}return fr(t,e,o,Math.min(7.4*t.tick,Math.max(0,n-1.7))),Xt(e,"run_combat_fast_loop",t.tick),{chasing:!0}}function yu(t,e,r,a,i,l){if(yy(t,e,r,a,i,l))return!0;let{move:s,delay:n,hits:o}=a,c=o[0];if(!s.launches&&!s.airborne)return!1;if(a.startY==null&&(a.startY=e.y),l<0){let d=oe(a.index/Math.max(1,n));return s.launches?(e.y=De(a.startY,0,Ce(d)),ae(e,Si[0].clip,a.index*t.tick)):s.slam?(e.y=De(a.startY,s.height,Ce(d)),ae(e,"attack_air_to_floor_02_start",Math.min(.28,a.index*t.tick))):(e.y=De(a.startY,s.height,Ce(d)),ae(e,"jump_combat_loop_0",a.index*t.tick,!0)),!0}if(s.launches){ae(e,s.clip,l*t.tick);let d=oe((l-(c.frame-5))/10),p=l>c.frame+6?oe((l-(c.frame+6))/12):0;return e.y=s.lift*Ce(d)*(1-Ce(p)),e.trail=Math.abs(l-c.frame)<=7?1:0,!0}if(s.slam){l===0&&(a.peakY=e.y);let d=oe(l/Math.max(1,c.frame));return e.y=l<=c.frame?(a.peakY??s.height)*(1-d*d):0,l<=c.frame?ae(e,"attack_air_to_floor_02_loop",l*t.tick,!0):ae(e,"attack_air_to_floor_02_end",(l-c.frame)*t.tick),e.trail=l<=c.frame+5?1:0,!0}if(l===0&&(a.drive=oe(le(e,r)-1.55,0,2.5)),l>0&&l<=c.frame&&a.drive>0){let d=a.drive/c.frame;fr(t,e,i.yaw,Math.min(d,Math.max(0,le(e,r)-e.radius-r.radius)))}let u=s.height-e.y;return e.y+=oe(u,-9*t.tick,9*t.tick),ae(e,s.clip,l*t.tick),e.trail=Math.abs(l-c.frame)<=8?1:0,!0}var wu=or-.86,A5=4.2,T5=6.1,gl={easy:{obsDelay:ya.easy,disguise:!1,trapFinisher:!1,flankStep:!1,herdRim:4.5,trapRim:0,cooldown:11},hard:{obsDelay:ya.hard,disguise:!1,trapFinisher:!0,flankStep:!0,herdRim:5.2,trapRim:3.15,cooldown:7.2},nightmare:{obsDelay:ya.nightmare,disguise:!0,trapFinisher:!0,flankStep:!0,herdRim:5.8,trapRim:3.35,cooldown:5.4}},Eo={id:"trapFinish",clip:"combo_attack_01_04",at:.29,length:.66,reach:3.9,responseLead:.52,heavy:!0,power:52,halfAngle:.88,arena:"trapFinish"};function kn(t){let e=t.mind;return!!e.spar||!!e.final||!!e.decision||!!e.verdict||!e.focus&&t.health<=t.maxHealth*.1}function ss(t){t.stage=t.active?.stage??null}function R5(){return{stage:null,cooldownUntil:0,lastReason:null,plansCompleted:0,spoils:0,active:null,decoy:null}}var sn=(t,e,r,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:r,...a}),nn=Array.from({length:Ue},(t,e)=>{let r=dt(e);return{x:-wu*ce(r.yaw),z:-wu*ie(r.yaw),yaw:r.yaw}});function F5(t,e,r,a,i){let l=i.x-t.x,s=i.z-t.z,n=ze(l,s);return n<=r&&(n<1e-6||l*ce(e)+s*ie(e)>=n*ie(a))}function ku(t,e,r,a){let i=e.x-t.x,l=e.z-t.z,s=i*i+l*l;if(s<1e-6)return ze(r.x-t.x,r.z-t.z)>=a;let n=oe(((r.x-t.x)*i+(r.z-t.z)*l)/s);return ze(r.x-(t.x+n*i),r.z-(t.z+n*l))>=a}function bn(t,e,r,a,i,l,s,n=.48){let o=t.rules.ring,c=ze(r.x,r.z)>.4?ee(r,{x:0,z:0}):ee(e,r),u=A5*n,d=a??e,p=[c+1.24,c-1.24,c+1.02,c-1.02,i+1.48,i-1.48,c+.78,c-.78,c,i+mt,i+2.28,i-2.28,i+2.56,i-2.56],f=null,h=-1/0;for(let m of p){let v=r.x+ce(m)*u,x=r.z+ie(m)*u,g=o-ze(v,x);if(g<.08||!ku(r,{x:v,z:x},e,e.radius+r.radius+.2)||a&&a!==e&&!ku(r,{x:v,z:x},a,e.radius+r.radius+.18)||F5(d,i,l,s,{x:v,z:x}))continue;let w=ze(v-d.x,x-d.z);if(w<1.55)continue;let y=w+Math.min(2.5,g)*.45;y>h&&(h=y,f={x:v,z:x,yaw:m,width:w,rim:g})}return f}function I5(t,e){let r=ee(e,t),a=ht(e.yaw,r);if(Math.abs(a)>.14)return a>0?-1:1;let i=t.mind.tactics.drift;return Math.abs(i)>.6?-Math.sign(i):t.mind.tactics.side||1}function vp(t,e,r){let a=e.mind,i=a.tactics,l=t.rules.ring,s=ze(r.x,r.z),n=l-s,o=le(e,r),c=s>.5?ee(r,{x:0,z:0}):ee(r,e),u=ee(r,e),d=s>2.5&&ie(u-c)>.42&&o<=5.2,p=-1,f=1/0,h=-1,m=1/0,v=a.phase<2&&!a.spar;if(v){let z=ze(i.vx,i.vz)>.8?Fr(i.vx,i.vz):ee(e,r);for(let S=0;S<Ue;S++){let L=nn[S],C=ze(r.x-L.x,r.z-L.z);if(a.panes[S].broken){C<m&&(m=C,h=S);continue}let A=ie(ee(r,L)-z),T=C-A*2.2-(a.panes[S].move?.8:0);C<=11.2&&T<f&&(f=T,p=S)}}let x=-1,g=-1/0,w=I5(e,r);if(v&&p>=0){let z=ee(r,e);for(let S=0;S<Ue;S++){if(S===p||a.panes[S].broken)continue;let L=nn[S],C=ze(r.x-L.x,r.z-L.z);if(C<3.4||C>13.5)continue;let A=ht(z,ee(r,L)),T=Math.sign(A)===w?2:0,_=ce(Math.abs(A)),D=T+_*1.4+ie(A)-C*.12;D>g&&(g=D,x=S)}}let y=h>=0&&m<=4.35,b=(n<=3.35||y)&&d&&o<=4.7,k=s>2.2?c:ee(e,r)+mt,M=oe(o*.55,1.85,3.15),P={x:r.x+ce(k)*M,z:r.z+ie(k)*M,yaw:k+mt};return $e(P,l-1.1),{playerRim:n,gap:o,centerBlocked:d,targetPane:p,fracturedPane:h,fracturedDist:m,decoyPane:x,blindSide:w,trapped:b,nearFracture:y,cutoff:P,obviousYaw:k}}function D5(t,e,r){let a=dt(r),i=ee(a,e),l=Math.max(1.2,le(a,e)-1.55),s={x:a.x+ce(i)*l,y:0,z:a.z+ie(i)*l};return $e(s,12.1),{pane:r,stage:"emerge",tell:"shimmer",origin:{x:a.x,y:0,z:a.z},target:s,x:a.x,y:0,z:a.z,yaw:i,clip:"parry_l",time:0,opacity:0,start:t.ticks,frame:0,duration:58,progress:0,aborted:!1,abortReason:null,abortTicks:0}}function vr(t,e="reset",r=!1){let a=t.mind.arena;a&&(a.active&&(a.lastReason=e,a.active=null),r?a.decoy=null:a.decoy&&qs(a,e),ss(a))}function j5(t,e,r){let a=e.mind.arena,i=a?.decoy;if(a?.active&&(e.mind.duelist.active?.arena||e.mind.warning?.locked===!1)){let l=zn(t,e,r,a.active);l&&(a.active.spoiled=l,qs(a,l))}if(i){if(kn(e)||e.mind.phase>=2||e.mind.stage==="turn"||e.mind.split||e.mind.future||e.mind.perfect){a.decoy=null;return}if(!i.aborted&&e.mind.panes[i.pane]?.broken&&qs(a,"lostPane"),i.aborted){i.opacity*=(i.abortTicks-1)/i.abortTicks,i.abortTicks--,i.time+=t.tick,i.abortTicks<=0&&(a.decoy=null);return}if(i.frame++,i.progress=oe(i.frame/i.duration),i.frame<=10)i.stage="emerge",i.tell="shimmer",i.clip="parry_l",i.time=Math.min(.22,i.frame*t.tick),i.opacity=.72*Ce(i.frame/10);else if(i.frame<=46){let l=(46-i.frame)/36,s=1-l*l;i.stage="rush",i.tell="falseRush",i.x=De(i.origin.x,i.target.x,s),i.z=De(i.origin.z,i.target.z,s),i.clip=i.frame>32?"combo_attack_01_03":"run_combat_fast_loop",i.time=i.frame>32?(i.frame-32)*t.tick:(i.frame-10)*t.tick,i.opacity=.72}else i.stage="dissolve",i.tell="fracture",i.clip="combo_attack_01_03",i.time+=t.tick,i.opacity=.72*Math.max(0,1-(i.frame-46)/12);i.frame>=i.duration&&(a.decoy=null)}}function hl(t,e,r,a=!1){let i=e.mind,l=i.arena,s=l.active?.targetPane??-1;a&&l.spoils++,vr(e,r,!1),l.cooldownUntil=Math.max(l.cooldownUntil,e.clock+gl[t.rules.tier].cooldown*.75),sn(t,e,"arenaAbort",{reason:r,pane:s}),a&&(i.openUntil=Math.max(i.openUntil,e.clock+.68),i.wait=Math.max(i.wait,e.clock+.74),i.tactics.intent="watch")}function B5(t,e,r,a){let i=ee(e,r),l=a>0?[1,2,7]:[7,6,1],s=null,n=-1/0;for(let o of l){let c=xr(t,e,r,o);if(!c)continue;let u=ze(c.endX-r.x,c.endZ-r.z),d=t.rules.ring-ze(c.endX,c.endZ);if(d<1||u<1.45||u>3.7)continue;let p=(c.endX-e.x)*ie(i)-(c.endZ-e.z)*ce(i),f=(Math.sign(p)===a?1:-.3)-Math.abs(u-2.35)*.7+Math.min(2,d)*.35;f>n&&(n=f,s=c)}return s}function E5(t,e,r,a){let i=e.mind,l=i.tactics,s=i.arena,n=gl[t.rules.tier];if(!s||kn(e)||s.active||i.combo?.active||i.mindgame?.active||i.adapt?.active||i.chain||i.routePane>=0||i.practiceExecution||i.bladePlan?.practice||i.rehearsal||e.stun>0||e.clock<i.openUntil||e.clock<i.wait||e.clock<s.cooldownUntil||a||l.bait||l.intent==="cutoff"||l.escapes.length>=2||l.pressure>1.35)return null;let o=i.mindgame?.bait;if(_c(e,t.rules.tier)||o&&o.rushes>=2&&e.clock>=o.at||l.exchange<1||i.splits<i.phase&&e.clock>=i.deadline||Dr(t,e,r))return null;let c=vp(t,e,r);if(l.observed<1&&c.playerRim>5)return null;let u=ee(e,r),d=xp(n,c)&&gp(t,e,r,u),p=!i.spar&&i.memory.findLast(v=>At(i,v));if(!d&&p&&p.serial!==l.lastMove||!d&&(c.playerRim>n.herdRim||c.gap<2.1||c.gap>7.4||c.targetPane<0&&c.fracturedPane<0&&i.phase<2))return null;let f=d||bn(t,e,r,c.cutoff,u,3.68,.96,.5);if(!f)return null;let h=!d&&n.disguise&&c.decoyPane>=0&&c.gap>=2.2&&c.gap<=7.2,m=d?"trap":h?"disguise":"herd";if(s.active={kind:m,stage:d?"finisher":m,start:e.ticks,deadline:e.clock+2.2,targetPane:c.targetPane,fracturedPane:c.fracturedPane,decoyPane:h?c.decoyPane:-1,cutoff:c.cutoff,escape:f,blindSide:c.blindSide,originRim:c.playerRim,spoilFirst:-1,struck:!1,stepped:!1},ss(s),d)return yp(t,e,d);if(h){let v=s.decoy=D5(e,r,c.decoyPane);sn(t,e,"arenaDecoy",{pane:v.pane,x:v.x,z:v.z,yaw:v.yaw})}return sn(t,e,"arenaHerd",{pane:c.targetPane,fracturedPane:c.fracturedPane,side:c.blindSide}),nt(l),{stage:"arena"}}function xp(t,e){return t.trapFinisher&&e.trapped&&(e.playerRim<=t.trapRim||e.nearFracture)}function gp(t,e,r,a){return bn(t,e,r,e,a,Eo.reach,Eo.halfAngle,.58)}function yp(t,e,r){let a=e.mind.arena,i=a.active;return i.stage="finisher",i.escape=r,ss(a),sn(t,e,"arenaTrap",{pane:i.targetPane,fracturedPane:i.fracturedPane}),{move:Eo,kind:"strike"}}function zn(t,e,r,a){if(a.spoiled)return a.spoiled;let i=e.mind,l=gl[t.rules.tier];if(a.targetPane>=0&&i.panes[a.targetPane]?.broken||a.decoyPane>=0&&i.panes[a.decoyPane]?.broken)return"lostPane";let s=ze(r.x,r.z),n=t.rules.ring-s,o=n>=a.originRim+1.1&&n>=3.6,c=t.rules.ring-ze(e.x,e.z)+1.25<n&&n>=3.8;if(o||c){if(a.spoilFirst<0&&(a.spoilFirst=e.ticks),e.ticks-a.spoilFirst>=l.obsDelay)return"cutback"}else a.spoilFirst=-1;return null}function W5(t,e,r,a){let i=e.mind,l=i.arena,s=l?.active,n=gl[t.rules.tier];if(!s||kn(e)||e.health<=e.floor)return vr(e,"aborted"),{stage:"hunt"};let o=zn(t,e,r,s);if(o)return hl(t,e,o,!0),{stage:"hunt"};if(s.struck||e.clock>=s.deadline)return hl(t,e,s.struck?"interrupted":"expired",!1),{stage:"hunt"};let c=le(e,r),u=ee(e,r),d=ee(r,{x:0,z:0}),p=s.fracturedPane>=0&&le(r,nn[s.fracturedPane])<=8.5,f=p?s.fracturedPane:s.targetPane,h=f<0?d:ee(nn[f],r),m=oe(ht(d,h),-.8,.8)*(p?.82:.4),v=d+m-s.blindSide*.32,x=s.cutoff;x.x=r.x+ce(v)*2.45,x.z=r.z+ie(v)*2.45,x.yaw=v+mt,$e(x,t.rules.ring-1);let g=n.flankStep&&c<3.3?1.1:T5,w=c>2.15?oe((le(e,x)-.28)*5,0,g):0;la(e,u,t.tick),gn(t,e,ee(e,x),w,0);let y=e.ticks-s.start,b=s.kind==="disguise"?24:16;if(!s.stepped&&y>=b&&n.flankStep&&Wa(t,e)&&c>=2&&c<=5.2){let k=B5(t,e,r,s.blindSide);if(k&&ny(t,e,k))return s.stepped=!0,s.stage="cutoff",ss(l),{stage:"footwork"}}return y>=(s.kind==="disguise"?28:20)&&c<=4.1&&Math.abs(ht(e.yaw,u))<=.92?wp(t,e,r,a):null}function O5(t,e,r,a,i){let l=e.mind.arena,s=l.active;if(!s)return null;let n=zn(t,e,r,s);return a||s.struck||n||e.clock>=s.deadline||kn(e)?(hl(t,e,n??(a?"stepBlocked":"interrupted"),!!n),null):wp(t,e,r,i)}function wp(t,e,r,a){let i=e.mind.arena,l=i.active,s=ee(e,r),n=le(e,r);if(n>4.3||Math.abs(ht(e.yaw,s))>.92)return hl(t,e,"escaped"),{stage:"hunt"};let o=vp(t,e,r),c=xp(gl[t.rules.tier],o)&&gp(t,e,r,s);if(c)return yp(t,e,c);let u=n>3.15?a.pursuit:a.quick,d=bn(t,e,r,e,s,u.reach,.96,.5);return d?(l.stage="flank",l.escape=d,ss(i),{move:{...u,responseLead:l.stepped?.32:.36,arena:"flank"},kind:"strike"}):(hl(t,e,"noEscape",!0),{stage:"hunt"})}function $5(t,e,r,a,i){let l=e.mind.arena.active,s=l.struck?"interrupted":zn(t,e,r,l);if(s)return hl(t,e,s,s!=="interrupted"),!1;let n=bn(t,e,r,e,a.yaw,a.reach,a.halfAngle,Math.max(.36,(i-2)*t.tick));return n&&(l.escape=n),!0}function q5(t,e,r){let a=e.mind,i=a.arena,l=i?.active;if(!l)return;let s=gl[t.rules.tier],n=l.stage==="finisher";i.plansCompleted++,vr(e,n?r.landed?"trappedHit":"trappedAvoided":r.landed?"complete":"escaped",!1),i.cooldownUntil=Math.max(i.cooldownUntil,e.clock+s.cooldown),n&&!r.landed&&(a.openUntil=Math.max(a.openUntil,e.clock+.55),a.wait=Math.max(a.wait,e.clock+.72),a.tactics.intent="watch")}var bu=42,zu=600,Un=360,ki=["parry","evadeLeft","evadeRight","evadeBack","evadeAir","counterAttack"],Mu=18,G5=5.5,Y5=9,kp=480,N5=8,Ac=(t,e,r)=>-t*ie(r)+e*ce(r),bp=(t,e,r)=>t*ce(r)+e*ie(r);function Zn(t,e,r,a,i){let l=i.x-t.x,s=i.z-t.z,n=ze(l,s);return n<=r&&(n<1e-6||bp(l,s,e)>=n*ie(a))}function Ci(t,e){let r=t.mind;return e.rules.tier!=="nightmare"||!!r.spar||!!r.final||!!r.rehearsal||!!r.decision||!!r.verdict||!r.focus&&t.health<=t.maxHealth*.1}function gi(t){t.stage=t.active?.stage??null}function H5(){return{stage:null,cooldownUntil:0,lastReason:null,adaptations:0,hits:0,failures:0,budget:0,pending:[],pendingHits:[],solutions:{},recent:[],pooledAbandoned:{},lastDecision:null,active:null}}var zp=(t,e,r,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:r,...a});function Mn(t){return t?t.frames?`copy:${t.weapon}:${t.id}${t.air?":air":""}`:t.id==="trapFinish"?"trapFinish":t.id==="counter"?"counter":t.clip==="combo_attack_01_04"?"sweep":t.clip==="combo_attack_01_03"||t.lunge?"pursuit":t.clip==="combo_attack_01_02"?"quick":t.clip==="combo_attack_01_01"?"opening":t.id??null:null}function Wo(t,e){return t.solutions[e]??={seen:0,counts:{parry:0,evadeLeft:0,evadeRight:0,evadeBack:0,evadeAir:0,counterAttack:0},punishes:0,streakReply:null,streak:0,baseContactTicks:46,abandoned:{},lastTick:0,decayTick:0}}function Ia(t,e="reset"){let r=t.mind.adapt;r&&(r.active&&(r.lastReason=e,r.active=null),gi(r))}function U5(t,e,r,a){if(r.landed)return"hit";if(r.outcome==="parried")return"parry";let i=r.adaptOrigin;if(!i)return null;let l=e.x-i.x,s=e.z-i.z,n=ze(l,s),o=r.outcome==="evaded"||e.y>.45||n>=.78;if(!i.inThreat||!o)return null;if(e.y>.45)return"evadeAir";let c=Ac(l,s,i.yaw),u=bp(l,s,i.yaw),d=a?.reach??r.move?.reach??3.4;return Math.abs(c)>=.75?c>0?"evadeRight":"evadeLeft":u>=.75||le(t,e)>d+.2?"evadeBack":Math.abs(c)>=.42?c>0?"evadeRight":"evadeLeft":null}function Xn(t,e,r,a,i){let l=e.mind,s=l.adapt;if(!s||!a||a.adaptRecorded||Ci(e,t)||a.move?.adapt||l.fragment)return;let n=Mn(a.move);if(!n||n==="counter")return;let o=U5(e,r,a,i);if(!o)return;a.adaptRecorded=!0;let c=a.delay+(i?.frame??16);s.pending.push({readyTick:e.ticks+ya.nightmare,attackKey:n,reply:o,landed:!!a.landed,contactTicks:c,resolvedClock:e.clock,punishWatchEnd:e.ticks+75+ya.nightmare,punishLogged:!1,applied:!1})}function Z5(t,e){let r=e.mind.adapt;!r||Ci(e,t)||r.pendingHits.push({readyTick:e.ticks+ya.nightmare,hitClock:e.clock})}function X5(t,e){let r=e.ticks;if(t.pooledAbandoned)for(let a of Object.keys(t.pooledAbandoned))e.clock>=t.pooledAbandoned[a].until&&delete t.pooledAbandoned[a];t.recent?.length&&(t.recent=t.recent.filter(a=>r-a.tick<=kp));for(let a of Object.values(t.solutions)){for(let n of Object.keys(a.abandoned))e.clock>=a.abandoned[n].until&&delete a.abandoned[n];if(!a.lastTick||r-a.lastTick<zu)continue;let i=Math.max(a.lastTick+zu-Un,a.decayTick??0),l=Math.floor((r-i)/Un);if(l<=0)continue;a.decayTick=i+l*Un;let s=0;for(let n of ki)a.counts[n]>0&&(a.counts[n]=Math.max(0,a.counts[n]-l)),s+=a.counts[n]??0;a.punishes>0&&(a.punishes=Math.max(0,a.punishes-l)),a.seen=Math.min(a.seen,s),(s===0||a.streakReply&&!(a.counts[a.streakReply]>0))&&(a.streak=0,a.streakReply=null)}}function K5(t,e){let r=e.mind.adapt;if(!r)return;if(Ci(e,t)){r.active&&Ia(e,"silent"),r.pending.length=r.pendingHits.length=0,r.recent&&(r.recent.length=0);return}if(X5(r,e),!r.pending.length&&!r.pendingHits.length)return;let a=[],i=[];for(let s of r.pendingHits)e.ticks>=s.readyTick?a.push(s.hitClock):i.push(s);r.pendingHits=i;let l=[];for(let s of r.pending)if(e.ticks>=s.readyTick&&!s.applied){s.applied=!0;let n=Wo(r,s.attackKey);n.lastTick=e.ticks,n.decayTick=0,n.baseContactTicks=s.contactTicks,s.landed?(n.streak=0,n.streakReply=null):(n.seen++,n.counts[s.reply]=(n.counts[s.reply]??0)+1,n.streakReply===s.reply?n.streak++:(n.streakReply=s.reply,n.streak=1));let o=r.recent??=[];o.push({tick:e.ticks,resolvedClock:s.resolvedClock,attackKey:s.attackKey,reply:s.landed?"hit":s.reply,contactTicks:s.contactTicks,punished:!1}),o.length>N5&&o.shift()}for(let s of a){let n=r.pending.findLast(u=>u.applied&&s>u.resolvedClock);if(!n||n.landed||n.punishLogged||s>n.resolvedClock+1.25)continue;let o=Wo(r,n.attackKey);o.punishes++,o.counts.counterAttack++,n.punishLogged=!0;let c=r.recent?.findLast(u=>u.attackKey===n.attackKey&&u.resolvedClock===n.resolvedClock);c&&(c.punished=!0)}for(let s of r.pending)(!s.applied||e.ticks<=s.punishWatchEnd)&&l.push(s);r.pending=l}function Zi(t,e,r){let a=t.abandoned[e];return!!a&&r<a.until}function V5(t,e,r){let a=t.pooledAbandoned?.[e];return!!a&&r<a.until}function J5(t,e){let r=t.mind.tactics,a={},i=0;for(let s of ki){let n=.12,o=e.counts[s]??0;o>0&&(n+=o*2.2),e.streakReply===s&&e.streak>=2&&(n+=1.65),s==="parry"&&(n+=Math.min(.7,r.guards*.3)),(s==="evadeLeft"||s==="evadeRight")&&(n+=Math.min(.5,r.rolls*.22)),s==="evadeBack"&&r.flight>.8&&(n+=.45),s==="counterAttack"&&(n+=Math.min(1.5,e.punishes*.75)),Zi(e,s,t.clock)&&(n*=.12),a[s]=n,i+=n}let l={};for(let s of ki)l[s]=a[s]/i;return l}function Q5(t,e,r){let a=null,i=-1/0;for(let l of t.memory){if(!At(t,l)||e.startsWith(`copy:${l.weapon}:`))continue;let s=l.hits?.[0];if(!s)continue;let n=s.reach>6;if(n?r>Math.min(9.5,s.reach*.9):r>s.reach+1.4)continue;let o=(n?2.2:1)+(s.heavy?1.2:.5)+(l.air?1.4:0)+(l.outcome==="hit"?.6:0);o>i&&(i=o,a=l)}return a}function ew(t,e,r,a){let i=ee(e,r),l=a>0?[7,6,0]:[1,2,0],s=null,n=-1/0;for(let o of l){let c=xr(t,e,r,o);if(!c)continue;let u=t.rules.ring-ze(c.endX,c.endZ),d=ze(c.endX-r.x,c.endZ-r.z);if(u<.95||d<1.25||d>4.4)continue;let p=Ac(c.endX-e.x,c.endZ-e.z,i),f=(Math.sign(p)===a?1.4:-.4)-Math.abs(d-2.35)*.65+Math.min(2.5,u)*.35;f>n&&(n=f,s=c)}return s}function Kn(t,e,r,a,i,l,s){let n=Math.max(0,i-15*l),o=oe(r-a,0,3.9*n),c={x:t.x+ce(e)*o,z:t.z+ie(e)*o};return $e(c,s-.4),c}function tw(t,e,r,a,i){let l=e.mind,s=t.tick,n=le(e,r),o=ee(e,r),c=t.rules.ring,u=Wa(t,e),d=[];if(n<=4.1){let f=Math.round(.36/s),h=Math.round(i.sweep.at/s),m=Kn(e,o,n,2.07,.36,s,c);d.push({id:"feintDelay",steps:["feint","wait","strike"],costCharges:0,waitTicks:28,contactTick:28+f+h,exposedUntil:28,reach:i.sweep.reach,halfAngle:.96,power:52,recoverySec:.78,commitYaw:o,endX:m.x,endZ:m.z,pane:-1})}if(u&&n<=4.8){let f=Math.round(.28/s),h=Math.round(i.pursuit.at/s);for(let m of[1,-1]){let v=ew(t,e,r,m);if(!v)continue;let x={x:r.x-ie(o)*m*3.15,z:r.z+ce(o)*m*3.15};$e(x,c-.4);let g=Math.abs(Ac(v.endX-e.x,v.endZ-e.z,o));d.push({id:m>0?"stepRightCatch":"stepLeftCatch",steps:["step","strike"],side:m,step:v,costCharges:1,waitTicks:0,contactTick:v.frames+f+h,exposedUntil:6,slipClear:g,reach:i.pursuit.reach,halfAngle:.82,power:46,recoverySec:.78,commitYaw:ee({x:v.endX,z:v.endZ},x),endX:v.endX,endZ:v.endZ,pane:-1})}}if(u&&n<=3.7){let f=Math.round(.28/s),h=Math.round(i.quick.at/s);d.push({id:"wardCounter",steps:["ward","strike"],costCharges:1,waitTicks:0,wardStart:3,wardEnd:18,contactTick:22+f+h,exposedUntil:3,reach:i.quick.reach,halfAngle:.96,power:43,recoverySec:.78,commitYaw:o,endX:e.x,endZ:e.z,pane:-1})}if(n<=5.4){let f=oe(n-1.62,0,2.4),h={x:e.x+ce(o)*f,z:e.z+ie(o)*f};$e(h,c-.4);let m=Math.round(.3/s),v=Math.round(He.at/s);d.push({id:"lungeBackCatch",steps:["wait","strike"],costCharges:0,waitTicks:10,contactTick:10+m+v,exposedUntil:14,reach:He.reach,halfAngle:.96,power:46,recoverySec:.76,commitYaw:o,endX:h.x,endZ:h.z,pane:-1})}let p=Q5(l,a,n);if(p){let f=p.hits[0],h=Math.round(.84/s),m=f.reach>6?{x:e.x,z:e.z}:Kn(e,o,n,1.86,.84,s,c);d.push({id:"switchBreak",steps:["switch","strike"],copy:p,costCharges:0,waitTicks:6,contactTick:6+h+f.frame,exposedUntil:16,reach:f.reach,halfAngle:f.reach>6?Fr(1.45,f.reach):.96,ranged:f.reach>6,airborne:!!(p.airborne||p.air),power:f.heavy?54:43,recoverySec:.82,commitYaw:o,endX:m.x,endZ:m.z,pane:p.pane??-1})}if(n<=3.85){let f=Math.round(.38/s),h=Math.round(i.sweep.at/s),m=Kn(e,o,n,2.07,.38,s,c);d.push({id:"delayedSweep",steps:["wait","strike"],costCharges:0,waitTicks:14,contactTick:14+f+h,exposedUntil:18,reach:i.sweep.reach,halfAngle:1.65,power:54,recoverySec:.84,commitYaw:o,endX:m.x,endZ:m.z,pane:-1})}return d}function Vn(t,e,r){let a=t.baseContactTicks,i={x:t.px,z:t.pz,y:0,parrying:!1,evading:!1};if(e==="parry"){let l=Math.max(8,a-5);i.parrying=r>=l&&r<=l+Y5}else if(e==="evadeRight"||e==="evadeLeft"){let l=e==="evadeRight"?1:-1,s=Math.max(6,Math.min(a,r)-9),n=oe((r-s)/19);i.x+=-ie(t.toPlayer)*l*3.6*n,i.z+=ce(t.toPlayer)*l*3.6*n,$e(i,t.ring),i.evading=r>=s&&r<=s+13}else if(e==="evadeBack"){let l=Math.max(4,a-20),s=Math.min(2.65,Math.max(0,r-l)*4.45/60);i.x+=ce(t.toPlayer)*s,i.z+=ie(t.toPlayer)*s,$e(i,t.ring)}else if(e==="evadeAir"){let l=Math.max(4,a-16),s=(r-l)/34;s>0&&s<1&&(i.y=7.8*s*(1-s))}else if(e==="counterAttack"){let l=Math.min(Math.max(0,t.gap-2.1),.65);i.x-=ce(t.toPlayer)*l,i.z-=ie(t.toPlayer)*l,$e(i,t.ring)}return i}function aw(t,e,r){let a=!1,i=!1,l=!1,s=0;if(r==="counterAttack"){let v=t.gap<=t.playerRange+.75;if(e.wardEnd!=null){if(v&&16>=e.wardStart&&16<=e.wardEnd){let x=Vn(t,r,e.contactTick);a=Zn({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,x)}}else if(e.slipClear!=null)if(!(e.slipClear>=1.02)&&v)l=!0,s=46;else{let x=Vn(t,r,e.contactTick);a=Zn({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,x)}else v&&e.exposedUntil>=16&&(l=!0,s=48)}else if(e.wardEnd==null){let v=Vn(t,r,e.contactTick),x=Zn({x:e.endX,z:e.endZ},e.commitYaw,e.reach,e.halfAngle,v),g=!e.airborne&&v.y>1.48;x&&!g&&(v.parrying?i=!0:v.evading||(a=!0))}let n=a?e.power*.68:0,o=-s*.95,c=t.ring-ze(e.endX,e.endZ),u=ze(e.endX-t.px,e.endZ-t.pz),d=Math.min(3,c)*1.4-Math.abs(u-2.35)*1.35+(c<1.3?-6:0),p=-(e.costCharges?t.charges<=1?11.5:4.8:0)-(e.pane>=0?1.8:0),f=a?-e.recoverySec*2.5:-e.recoverySec*15.5,h=1+Math.min(1,t.punishes*.28),m=l?-22*h:i?-25*h:a?0:-10.5*h;return{total:n+o+d+p+f+m,damage:n,safety:o,position:d,cost:p,recovery:f,counterRisk:m}}function Mp(t,e,r,a,i,l){let s=e.mind,n=s.adapt;if(!i||i.seen<2)return null;let o=null,c=0;for(let w of ki){if(Zi(i,w,e.clock))continue;let y=i.counts[w]??0;y>c&&(c=y,o=w)}if(!o||c<2)return null;let u=J5(e,i),d=tw(t,e,r,a,l);if(!d.length)return null;let p={ring:t.rules.ring,gap:le(e,r),toPlayer:ee(e,r),px:r.x,pz:r.z,charges:s.duelist.charges,punishes:i.punishes,baseContactTicks:i.baseContactTicks||46,playerRange:s.tactics.range||2.8},f=0,h=[];for(let w of d){let y={total:0,damage:0,safety:0,position:0,cost:0,recovery:0,counterRisk:0};for(let b of ki){if(f>=bu)break;f++;let k=aw(p,w,b),M=u[b];y.total+=M*k.total,y.damage+=M*k.damage,y.safety+=M*k.safety,y.position+=M*k.position,y.cost+=M*k.cost,y.recovery+=M*k.recovery,y.counterRisk+=M*k.counterRisk}h.push({candidate:w,score:y})}h.sort((w,y)=>y.score.total-w.score.total),n.budget=f;let m=h[0],v=h[1]??null,x=w=>Math.round(w*100)/100,g={tick:e.ticks,attackKey:a,targetReply:o,evidenceCount:c,confidence:Math.round(u[o]*1e3)/1e3,budgetUsed:f,budgetCap:bu,chosenPlan:m.candidate.id,chosenScore:x(m.score.total),runnerUpPlan:v?.candidate.id??null,runnerUpScore:v?x(v.score.total):null,factors:{damage:x(m.score.damage),safety:x(m.score.safety),position:x(m.score.position),cost:x(m.score.cost),recovery:x(m.score.recovery),counterRisk:x(m.score.counterRisk)},candidates:h.map(w=>({id:w.candidate.id,total:x(w.score.total)}))};return n.lastDecision=g,m.score.total<G5?null:{candidate:m.candidate,decision:g,topReply:o}}function Pu(t,e,r,a,i){return Mp(t,e,r,a,e.mind.adapt.solutions[a],i)}function Su(t,e,r,a,i){let l=e.mind,s=l.tactics,n=l.adapt;if(!n||Ci(e,t)||n.active||l.combo?.active||l.mindgame?.active||l.arena?.active||l.chain||l.routePane>=0||l.practiceExecution||l.bladePlan?.practice||e.stun>0||e.clock<l.openUntil||e.clock<l.wait||e.clock<n.cooldownUntil||s.bait||l.splits<l.phase&&e.clock>=l.deadline||Dr(t,e,r))return null;let o=l.mindgame;if(o?.respectPending||_c(e,t.rules.tier)||o?.bait&&o.bait.rushes>=2&&e.clock>=o.bait.at)return null;let c=Mn(a),u=c&&c!=="counter"?c:null,d=u?Pu(t,e,r,u,i):null;if(!d){let m=null,v=0;for(let[x,g]of Object.entries(n.solutions)){if(x===u||x==="counter"||g.seen<2||e.ticks-g.lastTick>1200)continue;let w=0;for(let y of ki)!Zi(g,y,e.clock)&&(g.counts[y]??0)>w&&(w=g.counts[y]);w>=2&&w>v&&(v=w,m=x)}m&&(d=Pu(t,e,r,m,i),d&&(u=m))}let p=!1;if(!d&&u&&Ta(e,r)){let m=(n.recent??[]).filter(w=>e.ticks-w.tick<=kp),v=m.at(-1),x=v&&(v.reply==="evadeLeft"||v.reply==="evadeRight")?v.reply:null,g=n.solutions[u];if(x&&!V5(n,x,e.clock)&&!(g&&Zi(g,x,e.clock))){let w=x==="evadeLeft"?"evadeRight":"evadeLeft",y=0,b=0,k=0,M=new Set;for(let P=m.length-1;P>=0;P--){let z=m[P];if(z.reply!==x)break;let S=n.solutions[z.attackKey];if(S&&Zi(S,x,e.clock))break;y++,M.add(z.attackKey),z.contactTicks&&(b+=z.contactTicks,k++)}if(y>=2&&M.size>=2){let P={parry:0,evadeLeft:0,evadeRight:0,evadeBack:0,evadeAir:0,counterAttack:0},z=0,S=0;for(let T of m){if(T.reply==="hit")continue;let _=n.solutions[T.attackKey];_&&Zi(_,T.reply,e.clock)||(T.reply in P&&(P[T.reply]++,z++),T.punished&&S++)}let L=P[x],C=P[w],A=0;for(let T of ki)T!==x&&P[T]>A&&(A=P[T]);if(L>=2&&L>A&&L>=C*2){let T={seen:z,counts:P,punishes:S,streakReply:x,streak:y,baseContactTicks:k?Math.round(b/k):g?.baseContactTicks??46,abandoned:g?.abandoned??{},lastTick:e.ticks,decayTick:0};d=Mp(t,e,r,u,T,i),d&&(p=!0)}}}}if(!d)return null;let{candidate:f,topReply:h}=d;return n.adaptations++,n.active={attackKey:u,predictedReply:h,planId:f.id,steps:f.steps,stage:f.steps[0],start:e.ticks,deadline:e.clock+2.2,waitTicks:f.waitTicks,commitYaw:f.commitYaw,pane:f.pane,copySerial:f.copy?.serial??-1,lostPane:!1,struck:!1,side:f.side??0,...p?{pooled:!0}:{}},gi(n),zp(t,e,"adapt",{attackKey:u,reply:h,plan:f.id}),f.id==="stepRightCatch"||f.id==="stepLeftCatch"?oy(t,e,f.step,f.id,ee(e,r))?(n.active.stage="step",gi(n),{stage:"footwork"}):(Ia(e,"stepUnavailable"),null):f.id==="wardCounter"?cy(t,e,s.side||1,f.id)?(n.active.stage="ward",gi(n),{stage:"ward"}):(Ia(e,"wardUnavailable"),null):(nt(s),{stage:"adapt"})}function yi(t,e,r,a,i=!0){let l=e.mind,s=l.adapt,n=Wo(s,r.attackKey),o=n.abandoned[r.predictedReply];if(n.abandoned[r.predictedReply]={until:e.clock+Mu,fails:(o?.fails??0)+1},n.counts[r.predictedReply]=0,r.predictedReply==="counterAttack"&&(n.punishes=0),n.streakReply===r.predictedReply&&(n.streak=0,n.streakReply=null),r.pooled||r.predictedReply==="evadeLeft"||r.predictedReply==="evadeRight"){let c=s.pooledAbandoned??={},u=c[r.predictedReply];c[r.predictedReply]={until:e.clock+Mu,fails:(u?.fails??0)+1},s.recent&&(s.recent.length=0)}s.failures++,s.cooldownUntil=Math.max(s.cooldownUntil,e.clock+4.2),Ia(e,a),zp(t,e,"adaptFailed",{attackKey:r.attackKey,reply:r.predictedReply,plan:r.planId,reason:a}),i&&(l.openUntil=Math.max(l.openUntil,e.clock+.78),l.wait=Math.max(l.wait,e.clock+.84),l.tactics.intent="watch",l.chain=null)}function rw(t,e,r){if(e.planId==="feintDelay")return{...r.sweep,power:52,halfAngle:.96,responseLead:.36,adapt:e.planId};if(e.planId==="lungeBackCatch")return{...He,power:46,responseLead:.3,adapt:e.planId};if(e.planId==="delayedSweep")return{...r.sweep,id:"sweep",halfAngle:1.65,power:54,responseLead:.38,adapt:e.planId};if(e.planId==="switchBreak"){let a=t.memory.find(i=>i.serial===e.copySerial&&At(t,i));return a?{...a,adapt:e.planId}:null}return{...r.pursuit,power:46,responseLead:.28,adapt:e.planId}}function iw(t,e,r,a){let i=e.mind,l=i.adapt,s=l?.active;if(!s||Ci(e,t)||e.health<=e.floor)return Ia(e,"aborted"),{stage:"hunt"};if(s.lostPane||s.pane>=0&&i.panes[s.pane]?.broken)return yi(t,e,s,"lostPane",!0),{stage:"hunt"};if(s.struck||e.clock>=s.deadline)return yi(t,e,s,s.struck?"interrupted":"expired",!s.struck),{stage:"hunt"};la(e,s.commitYaw,t.tick);let n=e.ticks-s.start;if(s.planId==="feintDelay"?n<8?ae(e,"combo_attack_01_02",Math.min(.14,n*t.tick)):ae(e,"parry_l",Math.min(.23,(n-8)*t.tick)):ae(e,"parry_l",Math.min(.24,n*t.tick)),n<s.waitTicks)return null;let o=rw(i,s,a);if(!o)return yi(t,e,s,"lostPane",!0),{stage:"hunt"};let c=ee(e,r);return s.commitYaw=c,s.stage="strike",gi(l),{move:o,kind:o.frames?"copy":"strike",leadAim:c}}function lw(t,e,r,a,i){let l=e.mind,s=l.adapt,n=s?.active;if(!n||Ci(e,t))return Ia(e,"inactive"),null;if(a.ward){if(a.met){let o=ee(e,r);return n.commitYaw=o,n.stage="strike",gi(s),a.counter?{move:{...i.riposte,...a.counter,responseLead:.28,adapt:n.planId},kind:"counter",leadAim:o}:{move:{...i.quick,responseLead:.28,adapt:n.planId},kind:"strike",leadAim:o}}return yi(t,e,n,"predictionFailed",!0),null}return a.blocked||n.struck?(yi(t,e,n,a.blocked?"stepBlocked":"interrupted",!0),null):(n.stage="strike",gi(s),{move:{...i.pursuit,power:46,halfAngle:.82,responseLead:.28,adapt:n.planId},kind:"strike",leadAim:n.commitYaw})}function sw(t,e){let r=e.mind.adapt,a=r?.active;a&&yi(t,e,a,"predictionFailed",!1)}function nw(t,e,r,a,i){let l=e.mind,s=l.adapt,n=s?.active;if(!n||n.adjusted||Ci(e,t)||e.stun>0||t.result||e.health<=e.floor||l.chain||l.fragment||l.blades||l.splits<l.phase&&e.clock>=l.deadline||a.move?.adapt!==n.planId||e.y>.08||r.y>.45||a.move.air||a.move.airborne||(a.hits[0]?.reach??0)>6||a.hits.some(f=>f.bolt)||n.predictedReply!=="evadeLeft"&&n.predictedReply!=="evadeRight"||a.outcome==="parried"||a.landed||a.next<a.hits.length)return null;let o=a.hits.at(-1).frame+4;if(i!==o||i>=a.frames-1)return null;let c=!!a.escape&&e.clock-l.tactics.lastRoll<=.85;if(a.outcome!=="evaded"&&!c||!Ta(e,r))return null;let u=le(e,r),d=u<=3.25?{...Mt,responseLead:.28,adapt:n.planId}:u<=He.reach?{...He,responseLead:.28,adapt:n.planId}:null;if(!d)return null;n.adjusted=!0;let p=ee(e,r);return n.commitYaw=p,{kind:"cast",move:d,warnKind:"strike",leadAim:p}}function _u(t,e,r){let a=e.mind.adapt,i=a?.active;i&&(r.landed?(a.hits++,a.cooldownUntil=Math.max(a.cooldownUntil,e.clock+3.2),a.recent&&(a.recent.length=0),Ia(e,"counterHit")):yi(t,e,i,"predictionFailed",!0))}var ow=.2,Pp=22,cw=1.812,bs=[[0,.528],[0,.796],[0,1.073],[0,1.337],[0,1.565],[0,1.734],[.338,1.86],[.714,1.975],[1.075,2.079],[1.42,2.173],[1.75,2.26],[2.065,2.34]],Cu=[0,.46,.916,1.368,1.814,2.254,2.689,3.117,3.538,3.951,4.357,4.755,5.143,5.523,5.893],Pn=3.951,Sp=5.523,uw=1.15,dw=24,ji=15,Bs=.22,Li={easy:{obsDelay:10,kiteObs:22,cooldown:7.5,allowSlam:!0,leadSec:.24,strafeLeadSec:.46,slamMissRecovery:.78,landRecovery:.48},hard:{obsDelay:8,kiteObs:18,cooldown:6,allowSlam:!0,leadSec:.32,strafeLeadSec:.5,slamMissRecovery:.68,landRecovery:.4},nightmare:{obsDelay:6,kiteObs:15,cooldown:5,allowSlam:!0,leadSec:.38,strafeLeadSec:.54,slamMissRecovery:.62,landRecovery:.34}},_p=t=>Li[t]?.cooldown??6,pw={id:"airIntercept",clip:"dash_air_attack",at:.3,length:.62,reach:5.6,halfAngle:.52,responseLead:.2,airborne:!0,airPursuit:"dash",maxDrive:Pn,knockback:2.2,launch:.78,power:38},Cp={id:"airIntercept",clip:"dash_air_attack",at:13/30,length:.76,reach:7.2,halfAngle:.48,responseLead:.2,airborne:!0,airPursuit:"dash",maxDrive:Sp,knockback:2.2,launch:.78,power:38},fw={id:"airSlam",clip:"attack_air_to_floor_02_loop",at:.28,length:.72,reach:3.85,halfAngle:1.05,responseLead:.42,airborne:!0,slam:!0,heavy:!0,airPursuit:"slam",knockback:4.8,power:46,height:2.25};function Ol(t,e,r){let a=oe(e*30,0,t.length-1),i=Math.min(Math.floor(a),t.length-2),l=r==null?t[i]:t[i][r],s=r==null?t[i+1]:t[i+1][r];return De(l,s,a-i)}function Lu(t,e,r,a){t.emit("morrow",e,e.x,e.y,e.z,{cue:r,move:a})}function ns(t){t.stage=t.active?.stage??null}function Lp(t){let e=t.mind;return!!e.spar||!!e.aerial||!!e.final||!!e.decision||!!e.verdict||!!e.rehearsal||!!e.blades||!!e.execution||!!e.split||!!e.future||!!e.perfect||!!e.transit||!!e.fragment||!!e.practiceExecution||!!e.bladePlan?.practice}function hw(){return{stage:null,cooldownUntil:0,lastReason:null,count:0,airTicks:0,airPeakY:0,airVy:0,prevPlayerY:0,lastAirTick:-999,recentJumps:[],kiteTicks:0,rangedSpam:[],lastRangedStart:-1,strafeDir:0,strafeTicks:0,ultDrop:!1,active:null}}function Qt(t,e="reset",r=null){let a=t.mind,i=a.airPursuit;if(!i)return;i.ultDrop=!1;let l=!!i.active||!!a.cast?.move?.airPursuit;if(i.active&&(i.lastReason=e,i.active=null),ns(i),a.cast?.move?.airPursuit&&(a.cast=null,a.warning=null,a.stage==="cast"&&(a.stage="hunt")),l&&a.stage==="airPursuit"&&(a.stage="hunt"),!!l){if(r?.cooldown>0&&(i.cooldownUntil=Math.max(i.cooldownUntil,t.clock+r.cooldown)),r?.groundImmediate&&t.y>0)t.y=0;else if(r?.scheduleLanding&&t.y>.01&&!a.landing){let s=oe(Math.sqrt(t.y/14),.13,.4);a.landing={y:t.y,length:s,since:t.clock},a.wait=Math.max(a.wait,t.clock+s+.14)}}}function mw(t,e,r){let a=e.mind,i=a.airPursuit,l=a.tactics;if(!i||a.spar||a.aerial||!r.alive||r.held||r.ultimate){i&&(i.airTicks=0,i.airPeakY=0,i.airVy=0,i.prevPlayerY=r.y??0,i.kiteTicks=0,i.strafeDir=0,i.strafeTicks=0);return}let s=Li[t.rules.tier],n=e.ticks-540;for(;i.recentJumps.length&&i.recentJumps[0]<n;)i.recentJumps.shift();for(;i.rangedSpam.length&&i.rangedSpam[0]<n;)i.rangedSpam.shift();let o=(r.y-(i.prevPlayerY??r.y))/t.tick;i.airVy=De(i.airVy??0,oe(o,-14,14),.55),i.prevPlayerY=r.y,r.y>=.32?(i.airTicks++,i.airPeakY=Math.max(i.airPeakY,r.y),i.lastAirTick=e.ticks):r.y<.18&&(i.airTicks>=6&&(i.recentJumps.push(e.ticks),i.recentJumps.length>6&&i.recentJumps.shift()),i.airTicks=0,i.airPeakY=0);let c=le(e,r),u=a.stage==="hunt"||a.stage==="ward"||a.stage==="footwork"||a.stage==="cast"||a.stage==="transit";if(u&&!i.active){let h=r.action,m=r.ranged&&!!h&&!["roll","dash","guard","hurt","jump"].includes(h.id),v=a.stage==="ward"?a.duelist.active:null;if(v?.ranged&&v.contacts>0&&c>=4){let x=a.shotMarker?.defended?a.flying?.start??r.projectile?.start??a.duelist.last:a.marker?.defended?h?.start??a.recording?.start??a.duelist.last:a.duelist.last;x>i.lastRangedStart&&(i.lastRangedStart=x,i.rangedSpam.push(e.ticks),i.rangedSpam.length>6&&i.rangedSpam.shift())}m&&c>=4.2&&r.clock-h.start>=s.obsDelay*t.tick&&h.start>i.lastRangedStart&&(i.lastRangedStart=h.start,i.rangedSpam.push(e.ticks),i.rangedSpam.length>6&&i.rangedSpam.shift())}let d=r.ranged&&c>=4.4&&c<=10.2&&(l.flight>=-.5||Math.abs(l.drift)>=1.5),p=a.stage==="hunt"&&a.routePane<0&&l.exchange>=1&&c>=4.2&&c<=9&&l.flight>=.85;u&&!i.active&&(p||(l.exchange>=1||i.rangedSpam.length>=1)&&d)?i.kiteTicks=Math.min(120,i.kiteTicks+1):c<3.5||l.flight<-1.2&&(!r.ranged||Math.abs(l.drift)<1.5)?i.kiteTicks=Math.max(0,i.kiteTicks-2.5):u?i.kiteTicks=Math.max(0,i.kiteTicks-.5):i.kiteTicks=Math.max(0,i.kiteTicks-.25);let f=Math.abs(l.drift)>=1.05?Math.sign(l.drift):0;f&&f===i.strafeDir?i.strafeTicks=Math.min(60,i.strafeTicks+1):f?(i.strafeDir=f,i.strafeTicks=1):(i.strafeTicks=Math.max(0,i.strafeTicks-2),i.strafeTicks===0&&(i.strafeDir=0))}function vw(t,e){let r=e.mind.duelist,a=is(t,e);return r.charges<=0||e.ticks<r.ready?!1:(r.charges===a.stock&&(r.next=e.ticks+a.refill),r.charges--,r.ready=e.ticks+a.rest,r.spentAt=e.ticks,r.close=!1,nt(e.mind.tactics),!0)}function on(t,e,r,a,i){if(i<=0)return 0;let l=ce(a),s=ie(a),n=r.x-e.x,o=r.z-e.z,c=n*l+o*s,u=Math.abs(n*s-o*l),d=e.radius+r.radius+.04,p=i;if(c>0&&u<d){let m=Math.max(0,c-Math.sqrt(Math.max(0,d*d-u*u)));p=Math.min(p,m)}if(p<=0)return 0;let f=e.x,h=e.z;return fr(t,e,a,p),ze(e.x-f,e.z-h)}function xw(t,e,r,a,i=.45){let l=e.mind,s=l.tactics,n=l.airPursuit,o=Li[a],c=ee(e,r),u=n.strafeDir!==0&&n.strafeTicks>=o.obsDelay,d=u?Math.min(i*.92,o.strafeLeadSec):o.leadSec,p=r.x+s.vx*d,f=r.z+s.vz*d;if(u){let v=oe(s.drift,-3.6,3.6)*Math.max(0,d-o.leadSec)*.35;p+=ie(c)*v,f-=ce(c)*v}let h={x:p,z:f};$e(h,t.rules.ring-.45);let m=ee(e,h);return c+oe(ht(c,m),-.52,.52)}function gw(t,e){let r=t.y-e.y,a=e.y-t.y;return r<=1.15&&a<=1.45}function yw(t,e,r,a){let i=e.mind,l=i.airPursuit,s=i.tactics;if(!l||l.active||Lp(e)||i.chain||i.combo?.active||i.mindgame?.active||i.arena?.active||i.adapt?.active||i.mindgame?.respectPending||i.routePane>=0||s.bait||s.intent==="cutoff"||e.clock<i.wait||e.clock<i.openUntil||e.clock<l.cooldownUntil||e.stun>0||i.landing||!e.present||!e.alive||e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline||!r.alive||r.held||r.ultimate)return null;let n=le(e,r),o=Li[t.rules.tier],c=r.ranged&&n>=4.4&&n<=8.6&&l.kiteTicks>=o.kiteObs&&l.rangedSpam.length>=2;if(a&&a.start!==i.duelist.last&&n<=a.range+.38&&(!a.ranged||a.area||!c&&a.eta<=(n>=5?8:22))&&a.eta<=22&&(a.ranged||a.eta>0)&&ie(ee(e,a)-e.yaw)>.2||!i.focus&&Dr(t,e,r))return null;let u=ee(e,r),d=yt(e.x,e.z,u,t.rules.ring);if(d<2.2)return null;let p=Math.min(cw,Math.max(0,d-1.4)),f=Math.max(0,d-p-.1);if(f<1.3)return null;let h=Math.min(Cp.reach,Math.min(Sp,f)+1.68),m=yt(r.x,r.z,u,t.rules.ring),v=Math.min(m,Math.max(0,s.flight)*Pp*t.tick),x=Math.min(8.6,p+h-.2-v);if(n>x)return null;let g=r.y>=.45&&l.airTicks>=o.obsDelay&&n>=1.6&&n<=x,w=c&&yn(t,e,r),y=!g&&(s.exchange>=1||w)&&l.kiteTicks>=o.kiteObs&&n>=4.2&&n<=x&&(c||s.flight>=.75||r.ranged&&n>=4.6&&(s.flight>=-.45||Math.abs(s.drift)>=1.5))&&ie(u-e.yaw)>.45;if(!g&&!y||!Wa(t,e)||!vw(t,e))return null;l.count++,l.kiteTicks=0;let b=g?"jump":"kite",k=b==="jump"?oe(Math.max(1.95,Math.max(r.y,l.airPeakY)+.15),1.95,2.6):1.95;return l.active={id:l.count,stage:"launch",trigger:b,rangedSpam:b==="kite"&&c,frame:0,launchYaw:u,targetPeakY:k,dashHit:!1,land:null},ns(l),{stage:"airPursuit"}}function Ap(t,e,r,a){let i=e.mind.airPursuit,l=i.active;if(!l)return{stage:"hunt"};let s=ee(r,e),n=e.mind.tactics.side||1,o=[s+n*.52,s-n*.52,s,ee(e,{x:0,z:0})],c=o[0],u=0;for(let d of o){let p=Math.min(2.15,Math.max(0,yt(e.x,e.z,d,t.rules.ring)-.45));p>u&&(u=p,c=d)}return l.stage="evasiveLand",l.frame=0,l.land={startY:Math.max(0,e.y),yaw:c,distance:u,reason:a,touched:!1},ns(i),{stage:"airPursuit"}}function ww(t,e,r){let a=e.mind,i=a.airPursuit,l=i?.active;if(!l||Lp(e))return Qt(e,"aborted",{scheduleLanding:!0}),{stage:"hunt"};let s=Li[t.rules.tier];if(e.health<=e.floor||a.splits<a.phase&&e.clock>=a.deadline||!r.alive)return Qt(e,"threshold",{cooldown:s.cooldown*.5,scheduleLanding:!0}),{stage:"hunt"};if(l.frame++,l.stage==="launch"){let n=t.tick,o=l.frame*n,c=(l.frame-1)*n,u=ee(e,r);la(e,u,n),l.frame===1&&Lu(t,e,"airDraw","airLaunch"),ae(e,"attack_up_floor_to_air_02",ow+o);let d=Math.max(0,Ol(bs,o,1)-Ol(bs,c,1)),p=yt(e.x,e.z,e.yaw,t.rules.ring),f=le(e,r),h=Math.min(d,Math.max(0,p-.4),Math.max(0,f-1.55));on(t,e,r,e.yaw,h);let m=Ol(bs,o,0),v=l.targetPeakY/bs.at(-1)[0],x=m*v;if(e.y=Math.max(0,e.y+oe(x-e.y,-.24,.24)),e.trail=0,l.frame<Pp)return null;let g=le(e,r),w=l.trigger==="kite"||g>4.6?Cp:pw,y=(9+Math.round(w.at/n))*n,b=xw(t,e,r,t.rules.tier,y),k=yt(e.x,e.z,b,t.rules.ring),M=Math.min(w.reach,Math.min(w.maxDrive??Pn,Math.max(0,k-.1))+1.68);return g>M-.15||k<1.3?Ap(t,e,r,"launchOutOfReach"):(l.stage="airDash",l.frame=0,ns(i),{move:w,kind:"strike",options:{source:"closeCarry",role:"airIntercept",reason:l.trigger==="jump"?"airInterceptJump":"airInterceptKite",leadAim:b}})}if(l.stage==="evasiveLand"){let n=l.land,o=t.tick;if(la(e,ee(e,r),o),l.frame<=ji){let u=oe(l.frame/ji),d=oe((l.frame-1)/ji),p=(Ce(u)-Ce(d))*n.distance;on(t,e,r,n.yaw,p),e.y=l.frame===ji?0:n.startY*(1-Ce(u)),ae(e,"attack_air_to_floor_02_loop",l.frame*o,!0),l.frame===ji&&!n.touched&&(n.touched=!0,e.y=0,Lu(t,e,"step","evasiveLand"))}else e.y=0,ae(e,"attack_air_to_floor_02_end",(l.frame-ji)*o);if(l.frame<dw)return null;e.y=0;let c=n.reason??"evasiveLand";return Qt(e,c,{cooldown:s.cooldown,groundImmediate:!0}),a.wait=Math.max(a.wait,e.clock+s.landRecovery),a.tactics.intent="withdraw",a.tactics.until=Math.max(a.tactics.until,a.wait),nt(a.tactics),{stage:"hunt"}}return Qt(e,"unknownStage",{scheduleLanding:!0}),{stage:"hunt"}}function kw(t,e,r,a,i){let{move:l}=a;if(!l?.airPursuit)return;let s=yt(i.x,i.z,i.yaw,t.rules.ring);if(l.airPursuit==="dash"){let n=l.maxDrive??Pn;a.drive=Math.min(n,Math.max(0,s-.1)),a.driven=0,a.lockY=e.y;let o=Math.max(0,(a.hits[0].frame-a.plant)*t.tick),c=e.mind.airPursuit?.airVy??0,u=r.y<.45?0:Math.max(0,r.y+c*o-4.5*o*o);a.targetY=u<.45?Bs:oe(u-.12,.35,2.2),i.reach=oe(a.drive+1.68,2.55,l.reach),i.halfAngle=l.halfAngle}else if(l.airPursuit==="slam"){let n=le(e,r);a.drive=Math.min(uw,Math.max(0,n-1.35),Math.max(0,s-.1)),a.driven=0,i.reach=oe(a.drive+2.75,2.75,l.reach),i.halfAngle=l.halfAngle}}function Au(t,e,r,a,i,l){let{move:s,delay:n,hits:o}=a;if(!s?.airPursuit)return!1;let c=o[0],u=t.tick;if(a.startY==null&&(a.startY=e.y),s.airPursuit==="dash"){if(l<0){if(i.locked){let p=a.lockY??a.startY,f=a.targetY??Bs,h=oe((l-a.plant)/Math.max(1,-a.plant));e.y=Math.max(0,De(p,De(p,f,.22),Ce(h)))}else{let p=oe(Math.max(1.25,r.y),1.25,2.45);e.y=Math.max(0,e.y+oe(p-e.y,-.14,.14))}return ae(e,"jump_combat_loop_0",a.index*u,!0),!0}if(l===0&&(a.dashStartY=e.y),l>0&&l<=c.frame){let p=a.drive??s.maxDrive??Pn,f=Math.max(0,p-(a.driven??0)),h=Ol(Cu,l*u)-Ol(Cu,(l-1)*u),m=on(t,e,r,i.yaw,Math.min(f,Math.max(0,h)));a.driven=(a.driven??0)+m}let d=a.targetY??Bs;if(l<=c.frame){let p=oe(l/Math.max(1,c.frame));e.y=Math.max(0,De(a.dashStartY??a.lockY??a.startY,d,Ce(p)))}else e.y=Math.max(Bs,e.y-.6*u);return ae(e,s.clip,l*u),e.trail=l>=2&&l<=c.frame+6?1:0,!0}if(s.airPursuit==="slam"){if(l<0){let p=oe(a.index/Math.max(1,n));return e.y=De(a.startY,s.height,Ce(p)),ae(e,"attack_air_to_floor_02_start",Math.min(.36,a.index*u)),!0}if(l===0&&(a.peakY=e.y),l>0&&l<=c.frame&&(a.drive??0)>0){let p=Math.max(0,a.drive-(a.driven??0)),f=a.drive/Math.max(1,c.frame),h=on(t,e,r,i.yaw,Math.min(p,f));a.driven=(a.driven??0)+h}let d=oe(l/Math.max(1,c.frame));return e.y=l<c.frame?(a.peakY??s.height)*(1-d*d):0,l<c.frame?ae(e,"attack_air_to_floor_02_loop",l*u,!0):ae(e,"attack_air_to_floor_02_end",(l-c.frame)*u),e.trail=l<=c.frame+4?1:0,!0}return!1}function bw(t,e,r,a,i){let l=e.mind,s=l.airPursuit,n=s?.active;if(!n||n.stage!=="airDash"||a.move?.airPursuit!=="dash"||e.stun>0||t.result||e.health<=e.floor||!r.alive||l.splits<l.phase&&e.clock>=l.deadline||a.outcome==="parried"||a.next<a.hits.length)return null;let o=a.hits.at(-1).frame+6;return i!==o||i>=a.frames-1||!a.landed||!Li[t.rules.tier].allowSlam||le(e,r)>4.45?null:(n.dashHit=!0,n.stage="airSlam",n.frame=0,ns(s),{kind:"cast",move:fw,warnKind:"strike",options:{source:"closeCarry",role:"airSlam",reason:"airInterceptSlam"}})}function zw(t,e,r,a){let i=e.mind;if(!i.airPursuit?.active||!a.move?.airPursuit)return null;let l=Li[t.rules.tier];if(e.health<=e.floor||i.splits<i.phase&&e.clock>=i.deadline||!r.alive)return Qt(e,"threshold",{cooldown:l.cooldown*.5,scheduleLanding:!0}),null;if(a.move.airPursuit==="dash"){let s=a.landed?"dashOutOfSlamRange":a.outcome??"whiff";return Ap(t,e,r,s)}if(a.move.airPursuit==="slam"){e.y=0;let s=!a.landed&&a.outcome!=="parried";return Qt(e,s?"missedSlam":"slamHit",{cooldown:l.cooldown,groundImmediate:!0}),s&&(i.wait=Math.max(i.wait,e.clock+l.slamMissRecovery),i.openUntil=Math.max(i.openUntil,e.clock+.45),i.tactics.intent="watch",i.tactics.until=Math.max(i.tactics.until,i.wait),nt(i.tactics)),null}return Qt(e,"complete",{cooldown:l.cooldown,scheduleLanding:!0}),null}function Mw(t,e,r,a){let i=e.mind,l=i.airPursuit,s=l?.active;return!s||i.stage!=="airPursuit"?null:s.stage==="launch"&&(!r.ranged&&a>=12||a>=28)?{interruptSeconds:.72,bonus:1.25}:null}var zs=.58,Tu=mt/2,Ru=or-.86,xa=fn[0],es=6/30,Tp=7,Pw=Tp/30,Fu=xa.root[Tp],Iu=(xa.root.length-1)/30,Rp=xa.root.at(-1),Fp=12.6,Sw=9.8,Ip=.18,_w=1.35,Cw=Object.freeze({id:"attack",native:"pursuitCut",clip:"run_attack_01",at:.25,length:.68,reach:5.65,halfAngle:.76,responseLead:.26,lunge:!0,fullLunge:!0,power:34,mirrorExit:!0}),Lw=Object.freeze({id:"attack",native:"pursuit",clip:"combo_attack_01_03",at:.19,length:.49,reach:3.68,halfAngle:.88,responseLead:.26,power:34,mirrorExit:!0});function ja(t,e){return Number.isInteger(e)&&e>=0&&e<Ue&&!!t?.panes?.[e]&&!t.panes[e].broken}function cn(t){let e=es+t,r=oe(e*30-6,0,xa.root.length-1),a=Math.min(Math.floor(r),xa.root.length-2);return De(xa.root[a],xa.root[a+1],r-a)}function Dp(t){if(t<=0)return 0;let e=xa.root;if(t>=Rp)return Iu;for(let r=1;r<e.length;r++)if(e[r]>=t){let a=Math.max(1e-6,e[r]-e[r-1]),i=(t-e[r-1])/a;return(r-1+i)/30}return Iu}function un(t,e,r,a,i,l,s,n=0,o=0){let c=r-t,u=a-e,d=c*c+u*u;if(d<1e-8){let v=i-t,x=l-e;return!(!(n||o)||v*n+x*o>0)||ze(v,x)>=s}let p=i-t,f=l-e,h=p*c+f*u;if(h<=0)return!0;let m=Math.min(1,h/d);return ze(p-m*c,f-m*u)>=s}function Ms(t,e,r){let a=t.radius+e.radius+.05,i=t.x-e.x,l=t.z-e.z,s=ze(i,l);if(s>=a)return;let n=s>.001?Fr(i,l):ee(e,{x:0,z:0});t.x=e.x+ce(n)*a,t.z=e.z+ie(n)*a,$e(t,r)}function Tc(t,e,r){let a=dt(t).yaw,i=a+(e==="left"?Tu:-Tu);return{x:-Ru*ce(a)+r*ce(i),z:-Ru*ie(a)+r*ie(i),yaw:i}}function jp(t,e,r){let a=t.tactics,i=t.repeats>=2?t.side:a.side,l=r.x+(a.vx??0)*.45,s=r.z+(a.vz??0)*.45,n=dt(e),o=-1,c=1/0;for(let u=1;u<Ue;u++){let d=(e+u*i+Ue)%Ue;if(!ja(t,d))continue;let p=(d-e+Ue)%Ue<=4?"right":"left",f=ll(p,ll(p).end).forward,h=Tc(d,p,f),m=le(r,h),v=ze(h.x-l,h.z-s),x=Math.abs(ht(ee(r,n),ee(r,h))),g=ie(ee(r,h)-r.yaw),w=v+(g<-.45?9.5:0)+(m<1.85?3.2:0)+(x<.45?1.2:0)+(u>4?.45:0);w<c&&(c=w,o=d)}return o}function Pa(t,e){let r=t.mind.transit;r&&(t.present=t.solid=!0,t.opacity=1,e&&r.lockCleared&&(e.target=t.id,e.locked=r.locked,r.lockCleared=!1),t.mind.transit=null)}function Bp(t,e,r=-1,a=-1,i=null){let l=t.mind,s=r>=0?r:l.routePane;if(r<0&&(l.routePane=-1),l.phase>=2||l.targetPhase>=2||!ja(l,s))return!1;let n=a>=0?a!==s&&ja(l,a)?a:-1:jp(l,s,e);if(!ja(l,n)||n===s)return!1;let o=(n-s+Ue)%Ue<=4?"right":"left",c=ll(o),u=Tc(s,o,c.forward),d=le(t,u),p=t.radius+e.radius+.02,f=d>1e-4?(u.x-t.x)/d:ce(u.yaw),h=d>1e-4?(u.z-t.z)/d:ie(u.yaw);if(!un(t.x,t.z,u.x,u.z,e.x,e.z,p,f,h))return!1;let m,v,x,g;if(d<=Fu){g=m=Math.max(Ip,Dp(d)),v=d;let y=cn(m);x=y>1e-4?Math.min(1,d/y):0}else m=Pw,v=Fu,x=1,g=m+(d-v)/Fp;let w=!!i;return l.transit={entry:s,exit:n,side:o,run:g,dashDur:m,dashDist:v,dashScale:x,gap:d,stage:"run",progress:0,locked:e.locked,lockCleared:!1,burstEmitted:w,aborted:null,start:{x:t.x,z:t.z},target:u,time:0},nt(l.tactics),t.weapon==="nodachi"&&ae(t,xa.clip,es),i&&i.emit("morrow",t,t.x,0,t.z,{cue:"mirrorBurst",pane:s}),!0}function Aw(t,e,r,a,i){let l=e.mind;return l.stage==="transit"&&l.transit?.stage==="run"?i?.heavy||a>=48?{interruptSeconds:.62,bonus:1.25}:null:l.stage==="hunt"&&l.mirrorPursuit?.burst&&(i?.heavy||a>=48)?{interruptSeconds:.58,bonus:1.25}:null}function Tw(t,e,r){let a=e.mind,i=a.transit,{run:l,entry:s,side:n,start:o,target:c}=i,u=(k,M)=>t.emit("morrow",e,e.x,0,e.z,{cue:k,pane:M});if(a.phase>=2||a.targetPhase>=2)return i.aborted="inversion",Ms(e,r,t.rules.ring),Pa(e,r),!0;!i.burstEmitted&&i.stage==="run"&&(i.burstEmitted=!0,u("mirrorBurst",s));let d=(i.time+=t.tick)-l;if(d<0){if(!ja(a,s)||!ja(a,i.exit))return i.aborted="lostPane",Pa(e,r),!0;let k=i.progress=oe(i.time/l),M=i.gap??le(o,c),P=i.dashDur??l,z=i.dashDist??M,S=i.dashScale??1,L=i.time<=P,C=L?Math.min(z,cn(i.time)*S):Math.min(M,z+(i.time-P)*Fp),A=M>1e-4?oe(C/M):1,T={x:De(o.x,c.x,A),z:De(o.z,c.z,A)};$e(T,t.rules.ring);let _=e.radius+r.radius+.02,D=M>1e-4?(c.x-o.x)/M:ce(c.yaw),R=M>1e-4?(c.z-o.z)/M:ie(c.yaw);if(!un(e.x,e.z,T.x,T.z,r.x,r.z,_,D,R))return i.aborted="blocked",Pa(e,r),!0;e.x=T.x,e.z=T.z;let I=M>1e-4?ee(o,c):c.yaw,j=I+ht(I,c.yaw)*Ce((k-.72)/.28),B=i.time<=.1?22:11;return e.yaw+=oe(ht(e.yaw,j),-B*t.tick,B*t.tick),L||l-P<.15?ae(e,xa.clip,Math.min(xa.end,es+i.time)):Xt(e,"run_combat_fast_loop",t.tick),e.trail=l-i.time>.12?1:0,!1}let{through:p,floor:f,end:h}=ll(n);if(i.stage==="run"&&!ja(a,s))return i.aborted="lostPane",Pa(e,r),!0;let m=d<p?"enter":d<p+zs?"through":d<f+zs?"exit":"land";if(!ja(a,i.exit))if(m==="enter"||m==="through"){let k=jp(a,s,r);if(ja(a,k))i.exit=k;else if(ja(a,s))i.exit=s;else return i.aborted="lostPane",$e(e,t.rules.ring),Ms(e,r,t.rules.ring),Pa(e,r),!0}else return i.aborted="lostPane",$e(e,t.rules.ring),Ms(e,r,t.rules.ring),Pa(e,r),!0;let v=i.exit,x=m==="through"?p:d-(m==="enter"?0:zs),{clip:g,forward:w}=ll(n,x),y=Tc(m==="enter"||m==="through"?s:v,n,w);Object.assign(e,y),$e(e,t.rules.ring),m==="land"&&Ms(e,r,t.rules.ring),ae(e,g,Math.min(x,h));let b=i.progress=oe(m==="enter"?x/p:m==="through"?(d-p)/zs:m==="exit"?(x-p)/(f-p):(x-f)/(h-f));if(i.stage!==m&&(i.stage=m,m==="enter"?(i.locked=r.locked,i.lockCleared=!0,e.present=e.solid=!1,r.target=null,r.locked=!1):m==="through"?u("ingress",s):m==="exit"?u("egress",v):(u("step",v),e.present=e.solid=!0,i.lockCleared&&(r.target=e.id,r.locked=i.locked,i.lockCleared=!1))),e.opacity=m==="enter"?1-Ce((b-.69)/.31):m==="through"?0:m==="exit"?Ce(b/.32):1,m==="land"){let k=ee(e,r);e.yaw+=ht(e.yaw,k)*Ce(b)}return x>=h}function Rw(t,e,r){let a=ee(t,e),i=t.mind.tactics,l=i.vx??0,s=i.vz??0,n=l*ie(a)-s*ce(a),o=l*ce(a)+s*ie(a),c=o<-1?.12:.22,u=o<-1?.16:.26;return a+oe(Fr(n*c,Math.max(2.4,r)),-u,u)}function Oo(t,e,r){let a=le(e,r),i=ee(e,r),l=yt(e.x,e.z,i,t.rules.ring),s=Rw(e,r,a);return a<=2.65||a<=3.6&&l<2.25?{move:Lw,kind:"strike",options:{source:"closeCarry",role:"mirrorExit",reason:"mirrorExitCloseCut",leadAim:s}}:a<=Math.min(5.55,l+1.65)&&l>=2.25?{move:Cw,kind:"strike",options:{source:"closeCarry",role:"mirrorExit",reason:"mirrorExitCut",leadAim:s}}:null}function Fw(t,e,r,a){let i=e.mind;return!a||a.aborted||i.phase>=2||i.targetPhase>=2||i.final||i.decision||e.health<=e.floor||!r.alive?null:(wt(e,r),Oo(t,e,r)||(le(e,r)<=14.5?(i.mirrorPursuit={until:e.clock+_w,entry:a.entry,exit:a.exit,dashed:!1,burst:null},{pursue:!0}):null))}function Iw(t,e,r){let a=e.mind,i=a.mirrorPursuit;if(!i)return null;if(e.clock>=i.until||e.health<=e.floor||!r.alive||e.stun>0||a.phase>=2||a.targetPhase>=2||a.final||a.decision||a.combo?.active)return a.mirrorPursuit=null,nt(a.tactics),a.wait=Math.max(a.wait,e.clock+.24),null;let l=le(e,r),s=ee(e,r),n=e.radius+r.radius+.02;if(i.burst){let o=i.burst;o.time+=t.tick;let c=Math.min(o.dist,cn(o.time)*o.scale),u={x:o.startX+ce(o.yaw)*c,z:o.startZ+ie(o.yaw)*c};$e(u,t.rules.ring);let d=!un(e.x,e.z,u.x,u.z,r.x,r.z,n,ce(o.yaw),ie(o.yaw));d||(e.x=u.x,e.z=u.z),ae(e,xa.clip,Math.min(xa.end,es+o.time)),e.trail=1;let p=le(e,r);if(o.time>=o.dur||d||o.time>=.1&&p<=5.25){i.burst=null,e.trail=0;let f=Oo(t,e,r);if(f&&Math.abs(ht(e.yaw,ee(e,r)))<=.95)return a.mirrorPursuit=null,nt(a.tactics),f;if(d)return a.mirrorPursuit=null,nt(a.tactics),a.wait=Math.max(a.wait,e.clock+.32),null}return{pursuing:!0}}if(e.yaw+=oe(ht(e.yaw,s),-14*t.tick,14*t.tick),Math.abs(ht(e.yaw,s))<=.72){let o=Oo(t,e,r);if(o)return a.mirrorPursuit=null,nt(a.tactics),o}if(!i.dashed&&l>5&&Math.abs(ht(e.yaw,s))<=.62){let o=yt(e.x,e.z,s,t.rules.ring),c=Math.min(Rp,o-e.radius,Math.max(2.6,l-3.6));if(c>=2){let u=e.x+ce(s)*c,d=e.z+ie(s)*c;if(ze(u,d)<=t.rules.ring-e.radius&&un(e.x,e.z,u,d,r.x,r.z,n,ce(s),ie(s))){let p=Math.max(Ip,Dp(c)),f=cn(p);return i.dashed=!0,i.burst={startX:e.x,startZ:e.z,yaw:s,dist:c,dur:p,scale:f>1e-4?Math.min(1,c/f):0,time:0},ae(e,xa.clip,es),{pursuing:!0}}}}return fr(t,e,s,Math.min(Sw*t.tick,Math.max(0,l-1.75))),Xt(e,"run_combat_fast_loop",t.tick),{pursuing:!0}}function Dw(t,e,r,a){let i=e.mind,l=fd(e,r,a),{x:s,z:n}=l,{move:o}=i.panes[a],c={easy:68,hard:54,nightmare:44}[t.rules.tier];i.cast={move:o,pane:a,site:l,delay:c,hits:o.hits,index:0,frames:o.frames.length,next:0,landed:!1,hitsLanded:0,outcome:null,launched:!1},i.nextPane=(a+1)%Ue,i.fragmentAt=e.clock+{easy:9,hard:7,nightmare:5.6}[t.rules.tier],i.fragment=i.warning={kind:"copy",...l,progress:0,locked:!1,reach:0,halfAngle:0,travel:0,echo:{}},t.emit("morrow",e,s,2.6,n,{cue:"recall",pane:a,site:l}),Ep(e,r,-c)}function Ep(t,e,r){let{cast:a,fragment:i}=t.mind,{move:l,hits:s,next:n,delay:o,frames:c}=a,u=s[0],d=oe((r+o)/(u.frame+o));if(i.locked||(i.yaw=ee(i,e),i.travel=le(i,e),i.locked=d>=.52),s[n]){let x=s[n-1]?.frame??-o;i.progress=oe((r-x)/(s[n].frame-x));let{reach:g,heavy:w}=s[n],y=g>6?1.12:w?1.98:1.52;i.halfAngle=Fr(y,Math.max(5,i.travel)),i.reach=Math.min(27,i.travel+(g>6?6:2.1))}let p=l.frames[Math.max(0,r)],f=u.reach>6?0:Ce((d-.55)/.45),h=.48+f*Math.max(0,i.travel-1.85);Object.assign(i.echo,p,{x:i.x+h*ce(i.yaw),z:i.z+h*ie(i.yaw),yaw:i.yaw,y:p.y+(1-f)*1.58,weapon:l.weapon,secondary:l.secondary,opacity:.96*Ce(d*5)*oe((c-r)/9,.35,1)});let m=1+(r-u.frame)/60,{flourish:v}=hr;m<0?ae(t,et.idle,(o+r)/60,!0):m<v.end?ae(t,v.clip,m):ae(t,et.idle,m-v.end,!0)}function Jr(t,e,r,a){let i=a.site??dt(a.pane);t.emit("morrow",e,i.x,1,i.z,{cue:r,pane:a.pane,site:i})}var Du={fists:3.8,"dual-swords":3.9,"sword-shield":4,"gun-sword":4.1,nodachi:4.35,gunner:4.15,spear:4.3,bow:4.45,scythe:4.5,greatsword:4.55,hammer:4.65,staff:4.7};function jw(t,e,r,a,i,l){let s=Math.max(Du[r.weapon]??4.2,r.paired?Du[r.secondary]??4.2:0),n=ee(e,t),o={pane:r.pane,x:t.x+.92*ce(n)+1.85*ie(n),z:t.z+.92*ie(n)-1.85*ce(n)};$e(o,Et),o.yaw=ee(o,e);let c=Math.max(0,Math.round(i/l)-r.hits[0].frame),u=new Set(r.hits.map(d=>d.frame)).size;return{pane:r.pane,site:o,move:r,delay:c,beats:u,landed:0,index:0,next:0,x:e.x,z:e.z,radius:s,lock:a,at:(c+r.hits[0].frame)*l,broken:!1,until:(c+r.hits.at(-1).frame)*l}}function Bw(t,e){if(t.repeats<2||!t.side)return null;let r=t.memory.findLast(a=>At(t,a)&&a.pane!==e.pane);return r?{pane:r.pane,move:r,side:t.side,radius:1.43,lock:e.lock,at:e.at+.45,broken:!1}:null}function Wp(t,e,r){let a=e.mind,i=a.bladePlan;if(!i||a.phase>=2||a.tactics.crossing||e.clock<i.next)return;let l=t.rules.tier==="nightmare",s=Ji(a),n=t.rules.tier==="easy";if(n&&(!s||s.serial<=(i.lastStolen??0)))return;let o=!n&&(i.practice||i.crossed&&i.stolen),c=s&&(n||o||!i.stolen),u=!c||o?Kc(a,r,s?.pane):[];if(!c&&!u.length){i.next=e.clock+1;return}let d=c?u.length?1.25:1.5:1,p=c?jw(e,r,s,d,u.length?l?3.6:3.85:2.1,t.tick):null,f=l&&p&&u.length?Bw(a,p):null;if(f&&u.some(m=>m.pane===f.pane)){let m=Kc(a,r,p.pane,f.pane);m.length?u.splice(0,2,...m):f=null}for(let[m,v]of u.entries())v.lock=1,v.at=(l?[2.15,2.6]:[2.25,2.85])[m],v.broken=!1;let h=p?(p.delay+s.frames.length)*t.tick:u[1].at+.42;if(!(a.splits<a.phase&&e.clock+h+.5>=a.deadline))return{frame:0,time:0,lock:d,lanes:u,theft:p,echo:f,end:h,landed:!1}}function Op(t,e,r){r.time<=1&&hd(r.lanes,e);let{theft:a,echo:i}=r;!a||a.broken||(a.x=e.x,a.z=e.z,i&&r.time<=r.lock&&(i.yaw=ee(e,t),i.x=e.x-i.side*2.7*ie(i.yaw),i.z=e.z+i.side*2.7*ce(i.yaw),$e(i,Et-.25)))}function $p(t,e,r,a){let i=e.mind;if(i.blades=a,i.routePane=-1,la(e,ee(e,r),t.tick),Op(e,r,a),a.lanes.length&&Jr(t,e,"drawGlass",a.lanes[0]),a.theft){let{site:l,move:s}=a.theft;Jr(t,e,"usurp",a.theft),t.emit("charge",e,l.x,1,l.z,{stolen:!0,weapon:s.weapon,fusion:s.paired,hybrid:s.hybrid,count:s.count,marks:s.marks,technique:s.technique})}a.theft?ae(e,"parry_l",0):Gp(e,a)}var[Jn,,Qn]=Si;function qp(t,e){if(e<Qn.end)return ae(t,Qn.clip,e);ae(t,et.idle,e-Qn.end,!0)}function Gp(t,e){let{time:r,lanes:[a,i]}=e;if(i&&(!i.broken||t.clip==="combo_attack_01_04")&&r>=i.at-.268)return ae(t,"combo_attack_01_04",r-i.at+.268);if(a&&(!a.broken||t.clip==="combo_attack_01_03")&&r>=a.at-.19)return ae(t,"combo_attack_01_03",r-a.at+.19);let l=r-1;if(l<-Jn.end)return ae(t,et.idle,r,!0);if(l<0)return ae(t,Jn.clip,Jn.end+l);qp(t,l)}function Rc(t,e,r){pn(e.mind,r.pane)<0||(r.broken=!0,Jr(t,e,"shatter",r))}function Ew(t,e,r,a){let i=e.mind.blades,l=n=>le(r,n)<=Math.min(3.6,(a??3)+.75)&&ie(ee(r,n)-r.yaw)>.33,s=i.lanes.find(n=>!n.broken&&i.time<n.at&&l(n));s&&Rc(t,e,s)}function Ww(t,e,r){let a=r.lanes.filter(s=>!s.broken);if(r.echo&&!Gs(e,t,a,[r.echo])&&(r.echo=null),!Gs(e,t,a))for(let s of a)s.broken=!0;let i=t.mind.bladePlan,l=r.lanes.some(s=>!s.broken);l&&(i.crossed=!0),r.theft&&(i.stolen=!0,i.lastStolen=r.theft.move.serial),r.theft&&l&&(i.combined=!0)}function ju(t,e,r,a,i,l,s){let n=zi(t,r,{power:Math.round(l*Qr[t.rules.tier].power),parry:s,clearance:s?1.48:null});n==="hurt"?(a.landed=!0,s&&r.action?.id==="hurt"&&wt(r,i)):n==="parried"?(e.mind.tactics.reversals++,Rc(t,e,i)):(n==="evaded"||n==="cleared")&&Jr(t,e,"evade",i)}function Ow(t,e,r,a){let i=a.theft,{move:l}=i;i.index=a.frame;let s=i.index-i.delay;if(s<0){let p=l.frames[a.frame-1];if(a.frame<=l.hits[0].frame&&p?.events)for(let f of p.events)f.kind==="skillAudio"&&t.emit(f.kind,e,i.site.x,1,i.site.z,{...f,stolen:!0});a.frame===Math.round(i.delay*.28)&&Jr(t,e,"shed",i),a.time<.29?ae(e,"parry_l",a.time):qp(e,a.time-.29);return}let n=l.frames[s];if(!n)return;if(e.weapon=n.weapon,e.secondary=n.weapon===l.weapon?l.secondary:l.weapon,e.y=n.y,e.trail=n.trail,ae(e,n.clip,n.time,n.loop,n.pitch),n.events)for(let p of n.events){let f=p.kind==="split"||p.kind==="dive"?i:e,h={...p,stolen:!0};p.kind==="split"&&(h.angle=Math.atan2(e.z-i.z,e.x-i.x)),t.emit(p.kind,e,f.x,e.y+1,f.z,h)}if(l.hits[i.next]?.frame!==s)return;if(!i.next&&ah(t,r))return lo(t,r),e.mind.tactics.reversals++,Rc(t,e,i),e.y=0,{landed:!1,opening:1.65};for(;l.hits[i.next]?.frame===s;){let p=l.hits[i.next++];t.emit(p.kind,e,i.x,1,i.z,{...p.bolt,weapon:p.weapon,index:p.index,technique:l.technique,fusion:l.paired,hybrid:l.hybrid,stolen:!0})}let o=++i.landed===i.beats;(o||i.impact==null||a.time-i.impact>=.38)&&(i.impact=a.time);let c=Math.round(104*Qr[t.rules.tier].power),u=Math.floor(c*.65/Math.max(1,i.beats-1)),d=o?c-u*(i.beats-1):u;i.landed===1||o?rh(t,r,d):td(t,r,d),a.landed=!0}function $w(t,e,r){let a=e.mind,i=a.blades;i.time=++i.frame*t.tick;for(let c of i.lanes)a.panes[c.pane].broken&&(c.broken=!0);i.theft&&a.panes[i.theft.pane].broken&&(i.theft.broken=!0),i.echo&&a.panes[i.echo.pane].broken&&(i.echo.broken=!0),Op(e,r,i),i.theft?.broken&&i.echo&&(i.echo.broken=!0),i.time<=i.lock&&la(e,ee(e,r),t.tick),i.frame===Math.round(i.lock/t.tick)&&Ww(e,r,i);let{theft:l,echo:s,lanes:n}=i;if(i.frame===Math.round((n.length?1:i.lock)/t.tick)){let c=n.find(u=>!u.broken)??l;c&&!c.broken&&Jr(t,e,"seal",c)}for(let[c,u]of n.entries())if(!(u.broken||i.frame!==Math.round(u.at/t.tick))&&(Jr(t,e,c?"cleave":"shear",u),md(u,r)&&ju(t,e,r,i,u,58,!0),!r.alive))return;if(s&&!s.broken&&i.frame===Math.round(s.at/t.tick)&&(Jr(t,e,"seal",s),le(r,s)<=s.radius&&ju(t,e,r,i,s,53,!1),!r.alive))return;if(l&&!l.broken){if(i.frame===l.delay+l.move.hits[0].frame-27)for(let u of Object.values(r.decks))u.cooldown.guard=r.clock;let c=Ow(t,e,r,i);if(c)return a.bladePlan.next=e.clock+9,c}else{let c=n.findLast(u=>!u.broken);i.end=Math.min(i.end,c?c.at+.42:i.time),Gp(e,i)}if(i.time<i.end)return;let o=a.bladePlan;return o.next=e.clock+(o.practice?3:o.combined||!Ji(a)?9:2.7),{landed:i.landed,wait:.37,opening:i.landed?0:l?1.65:1.07}}function qw(t,e){let r=t.mind,a=(e==="easy"||e==="hard")&&r.finalOpener&&r.splits===1&&t.health>t.floor&&t.clock<r.deadline,i=r.splits===2&&t.health<=.1*t.maxHealth;return!r.final&&!r.verdict&&r.phase===2&&(a||i)&&!r.cast&&!r.chain&&!r.landing&&!r.execution&&!r.transit&&!r.split&&!r.blades&&!r.perfect&&!r.fragment&&!r.future&&t.clock>=r.followThrough&&(r.stage==="hunt"||r.stage==="stunned")}function Yp(t,e=!1){let r=t.mind;r.final={start:t.clock,fade:0,round:0,beats:[],next:0,guardAt:0,lastGuard:-1,parries:0,missed:0,...e&&{temporary:!0}},r.routePane=-1,e||(r.bladePlan=null),r.tactics.crossing=null,r.tactics.bait=!1,r.wait=Math.max(r.wait,t.clock+.29)}function Sn(t){let e=t.mind;return e.phase===2&&e.finalOpener&&delete e.finalOpener,e.final?.temporary?(e.final=null,!0):!1}function Gw(t,e){let r=e.mind.final;r.temporary||t.rules.tier!=="easy"&&!e.mind.decision&&(r.fade=oe((e.clock-r.start)/2.35))}function _n(t,e=!1){let r=i=>i?.hits?.length&&i.frames?.length&&i.id!=="ult"&&i.outcome!=="blocked"&&(e||t.rehearsal||At(t,i)),a=t.form?.filter(r);return a?.length?a:t.memory.filter(r).slice(-3)}function Cn(t){let e=t.mind.final;e&&(e.beats.length=e.next=0,e.missed=0)}function Yw(t,e,r){let a=e.mind,i=a.tactics,l=a.final,s=t.rules.tier,{opening:n,quick:o,sweep:c,pursuit:u}=r,d=_n(a),p=i.intent==="cutoff"||i.rolls>.55||i.flight>1.35,f=Math.abs(i.drift)>1.7,h=p?u:f?c:i.pressure>1?o:n,m=ap(t,e,n,c,u,o),v=m.frames&&!At(a,m)?h:m,x=i.guards>.55||i.reversals>0||l.parries>0;l.round++,l.next=0,s==="easy"?l.beats=[v]:s==="hard"?l.beats=[p?u:v,f||p?c:o]:(l.beats=d.length?d.slice():[v],l.beats.length===1&&l.beats.push(f?c:o),l.beats.length===2&&l.beats.push(p?u:c),l.round>1&&(p||l.parries)&&(l.beats[0]=h)),l.check=s==="easy"?-1:x?0:l.beats.length-1,l.parries=0}function Np(t,e,r,a){let i=e.mind,l=i.final,s=le(r,e),n=(l.beats[l.next]??_n(i)[0])?.hits?.[0].reach??0;if(!ep(t,e,r,s,n>6?Math.min(n,10):0))return;if(!l.beats.length){if(i.decision)return;if(t.rules.tier!=="easy"&&e.clock>=l.guardAt){let c=i.memory.at(-3),u=i.memory.at(-2),d=i.memory.at(-1);if((l.round>0||c&&pr(c,d)&&d.start-c.start<3)&&u&&d.serial!==l.lastGuard&&pr(u,d)&&d.start-u.start<2.1&&r.clock-d.start<2.5&&d.outcome==="hit"&&(i.rehearsal||At(i,d)))return l.lastGuard=d.serial,l.guardAt=e.clock+4,{move:d,kind:"predict"}}Yw(t,e,a)}let o=l.beats[l.next];return{move:o,kind:o.frames?"copy":"strike"}}function Nw(t,e,r,a){let i=e.mind,l=i.final,s=i.decision,n=t.rules.tier,o=l.next,c=Math.max(1,l.beats.length),u={final:!0,beat:o,total:c,late:!1};if(a==="predict"||a==="counter")return{warning:u};let d=l.beats[o-1],p=d?.frames&&r.frames?Na(r)-Na(d,d.hits.at(-1)):0,f=p>0?oe((p-31)/60,0,.4):0,h=l.check===o;u.late=h||f>.18;let m=Math.max(o?.33:.48,(n==="easy"?.51:n==="hard"?.37:.29)+(r.frames?.13:0))+Math.max(f,h?.31:0)+(s&&!o?.34:0);return{warning:u,lead:m}}function Hw(t,e,r){let a=e.mind,i=a.final;if(r.landed||i.missed++,++i.next>=i.beats.length){let s=i.missed;Cn(e);let n=t.rules.tier==="easy"?.91:.49;return a.wait=e.clock+n+(s?.34:0),i.temporary&&Sn(e),!0}let l=t.rules.tier==="nightmare";return a.wait=e.clock+(l?.105:.19),a.tactics.intent="press",a.tactics.until=a.wait,!1}function ts(t,e){let r=t.mind.decision;r.stage=e,r.since=t.clock,r.progress=0}function Uw(t,e){let r=t.mind,a=ee(e,t),i=ce(a),l=ie(a),s=e.x*i+e.z*l,n=Math.sqrt(Math.max(0,Et**2-e.x**2-e.z**2+s**2))-s,o={x:e.x+i*n,z:e.z+l*n};o.yaw=ee(o,{x:0,z:0}),r.decision={exit:o,locked:e.locked,fade:r.final.fade,steps:0,passed:!1,moves:_n(r,!0)},ts(t,"leave"),e.target=null,e.locked=!1,t.present=t.solid=!1}function Zw(t,e,r){let a=e.mind,i=a.decision,l=e.clock-i.since;if(i.stage==="leave"){i.progress=oe(l/1.42),a.final.fade=i.fade+(1-i.fade)*Ce(i.progress),wt(e,i.exit,.16),l>.28&&fr(t,e,e.yaw,1.6*t.tick),ae(e,"walk_combat_loop_f_0",Math.max(0,l-.28),!0),e.y=-2.26*Ce((l-.43)/.99),i.progress>=1&&(e.opacity=0,i.origin={x:r.x,z:r.z},ts(e,"still"));return}if(i.stage==="still"){if(le(r,i.origin)>.9&&(i.moved=!0),i.progress=oe(l/2.28),i.steps<2&&l>=.49+i.steps*.51&&t.emit("morrow",e,r.x,0,r.z,{cue:"behind",step:i.steps++}),l<(i.moved?1.43:2.28))return;let s=ee(r,i.exit);e.x=r.x-3.1*ce(s),e.z=r.z-3.1*ie(s),$e(e,Et),e.opacity=1,ts(e,"return");return}if(i.progress=oe(l/1.35),a.final.fade=1-Ce(i.progress),e.y=-2.26*a.final.fade,wt(e,r),Xt(e,t.content.weapons.get(e.weapon).idle,t.tick),!(i.progress<1))return e.present=e.solid=!0,r.target=e.id,r.locked=i.locked,i.moves.length||(i.moves=_n(a,!0)),!0}function $o(t,e){let r=e.mind,a=r.decision;if(!a.moves.length)return qo(t,e);ts(e,"challenge"),a.caught=!1,r.final.beats=a.moves.slice(),r.final.next=0,r.final.check=a.moves.length-1,r.wait=e.clock+.74,r.tactics.intent="press",r.tactics.until=r.wait}function qo(t,e){let r=e.mind;Cn(e),ts(e,"opening"),e.stun=e.y=e.trail=0,r.openUntil=e.clock+3.2,t.emit("morrow",e,e.x,0,e.z,{cue:"opening"})}var Xr=6,$l=[.7,.35,0],Hp=new WeakSet,Ar=1;function Up(t,e){return t.rules.tier==="nightmare"&&!e.mind.verdict&&!e.mind.spar&&!e.mind.focus}function Xw(t){if(!t.unit("p1").alive)return"战败";let e=t.unit("morrow");return e.health<=Ar&&(!Up(t,e)||e.mind.decision?.passed)?"胜利":e.mind.focus&&t.state.frame>=Math.round(60/t.tick)?"Timeout":null}var Fc=[null,.54,.18],La=(t,e,r,a)=>t.emit("morrow",e,e.x,0,e.z,{cue:r,move:a}),Tr=(t,e)=>Xt(e,et.idle,t.tick);function Ba(t,e){t.weapon=e?.weapon??et.id,t.secondary=e?.secondary??null}function Me(t,e){let r=t.mind,a=r.stage;if(r.tactics.crossing&&(r.tactics.crossing=null),a==="split"||a==="future"||a==="perfect"||a==="blades"||a==="execution"||a==="turn"){let i=r.tactics;if(i.sample){let l=Math.max(0,(t.ticks-i.sample.tick)/60);i.pressure=Math.max(0,i.pressure-l*.47),i.guards=Math.max(0,i.guards-l*.15),i.rolls=Math.max(0,i.rolls-l*.16)}i.sample=null}r.execution&&(t.radius=r.execution.radius,t.solid=t.present=!0,r.execution=null),r.transit=r.fragment=r.blades=r.perfect=r.mirrorPursuit=null,t.opacity=1,e!=="footwork"&&e!=="ward"&&(r.duelist.active=null),e!=="hunt"&&(r.duelist.close=!1),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="transit"&&at(t,e),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="mindgame"&&Qe(t,e),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="arena"&&vr(t,e,e==="end"||e==="turn"||e==="split"||e==="future"||e==="perfect"),e!=="hunt"&&e!=="cast"&&e!=="footwork"&&e!=="ward"&&e!=="adapt"&&Ia(t,e),e!=="hunt"&&e!=="cast"&&e!=="airPursuit"&&Qt(t,e,{groundImmediate:e!=="stunned"&&e!=="turn"}),r.stage=e,r.since=t.clock,r.warning=null,r.cast=null,r.expected=null}function Mr(t,e,r){if(!e.alive||!e.present||t.result||e.mind.decision||e.mind.blades||e.mind.execution?.reversed||e.mind.stage==="record")return;let a=t.unit("p1");e.mind.execution&&a.held&&(a.held=!1,a.opacity=1,a.y=0);let i=e.mind,l=i.final?.temporary&&(i.stage==="predict"||i.final.next>0||i.stage==="cast"&&i.cast&&i.cast.index>i.cast.delay);sw(t,e),Qt(e,"interrupted",{cooldown:_p(t.rules.tier)}),Pa(e,a),Ba(e),Me(e,"stunned"),e.mind.followThrough=0,e.mind.landing=null,nt(e.mind.tactics),e.mind.chain=null,at(e,"interrupted",1.2),Qe(e,"interrupted"),vr(e,"interrupted"),l?Sn(e):Cn(e),e.trail=0,ih(e,r),ae(e,"hit_combat_f",0)}function Zp(t,e,r,a){Me(e,"hunt"),e.solid=e.present=!0,r.target=e.id,r.locked=!0,e.mind.awake=1,q4(e,r,a),e.mind.bladePlan&&(e.mind.bladePlan.next+=e.clock),wt(e,r),La(t,e,"duel")}function rl(t,e,r){let a=le(t,e);if(a>=r)return;let i=a<.001?e.yaw:ee(e,t),l=ce(i),s=ie(i),n=Math.hypot(e.x,e.z);if(n+r>Et){let o=e.x/n,c=e.z/n,u=(Et*Et-n*n-r*r)/(2*n*r);if(o*l+c*s>u){let d=oe(u,-1,1),p=Math.sqrt(Math.max(0,1-d*d))*(l*c-s*o<0?-1:1);l=o*d+c*p,s=c*d-o*p}}t.x=e.x+l*r,t.z=e.z+s*r}function Kw(t,e,r,a){let i=e.mind;if(i.stage==="mirror"){let n=Math.hypot(r.x-i.lastX,r.z-i.lastZ)>.002;i.lastX=r.x,i.lastZ=r.z,i.still=n?0:i.still+t.tick,e.x=r.x+1.95,e.z=-r.z,$e(e,Et),e.yaw=mt-r.yaw,e.y=r.y,Ba(e,r),e.trail=r.trail,ae(e,r.clip,r.time,r.loop,r.pitch);let o=mn(r.action);if(o&&!i.recording?.serial&&a<5||r.y>.05||!o&&r.z>1.65&&a<5&&(i.still<.6||a<1.45))return;Me(e,"step"),i.early=o,i.stepYaw=ee(e,r);return}if(rl(e,r,1.65),wt(e,r,.15),e.y=Math.max(0,e.y-t.tick*9),i.stage==="step"){let n=Ce(a/.39)-Ce((a-t.tick)/.39);fr(t,e,i.stepYaw,.48*n),Tr(t,e),a>=.36&&(La(t,e,"step"),Me(e,"awaken"));return}let l=i.early?.08:.46,s=a-l;if(s<0)return Tr(t,e);i.awake||La(t,e,"awaken"),i.awake=Ce((s+t.tick)/.86),ae(e,"parry_l",Math.min(.34,s)),s>=.83&&Zp(t,e,r)}function Go(t,e,r){let a=e.mind;Pa(e,r),Me(e,"turn"),a.chain=a.roll=a.sight=null,at(e,"phaseTurn"),Qe(e,"phaseTurn"),vr(e,"phaseTurn",!0),Ia(e,"phaseTurn"),Qt(e,"phaseTurn",{groundImmediate:!0}),a.read=a.serial,a.targetPhase++,a.targetPhase===2?(a.repeats=Math.min(a.repeats,1),a.habit=0,Kd(a),a.form=a.phrase):a.book&&(a.book.recent.length=a.book.steps.length=0),a.routePane=-1,a.recording=a.flying=null,e.solid=e.present=!1,e.stun=e.y=e.trail=0,wt(e,r),La(t,e,"transition"),a.targetPhase===2&&Hh(t,e,r)}function Vw(t,e,r,a){let i=e.mind,l=i.targetPhase===2;if(i.aerial){let n=i.aerial,o=em(t,e,r);if(t.result||(n.frame>=n.surface&&rl(e,r,2.35),!o))return;let c=n.reversed&&!n.missed;Bu(t,e,r,c?1.65:.32),c&&(e.mind.openUntil=e.clock+1.65);return}let s=oe(a/(l?4.7:3.5));if(i.phase=i.targetPhase-1+s,rl(e,r,Math.min(2.35,Math.max(1.35,le(e,r)+t.tick*3.4))),wt(e,r,.16),a<.62)ae(e,"parry_l",Math.min(.38,a));else{let{dismiss:n,flourish:o}=hr,c=a-.62;c<n.end?ae(e,n.clip,c):c<n.end+o.end?ae(e,o.clip,c-n.end):Tr(t,e)}if(l&&s>=.39&&!i.moved){i.moved=!0;let n=ee(r,e);e.x=r.x+4.8*ce(n+.48),e.z=r.z+4.8*ie(n+.48),$e(e,Et-.2),rl(e,r,3.8)}s>=1&&Bu(t,e,r,.32)}function Bu(t,e,r,a){let i=e.mind,l=i.targetPhase===2;e.floor=(l&&i.phrase?.length?Xd:Fc[i.targetPhase])*e.maxHealth,i.deadline=e.clock+(l?10:13),e.solid=e.present=!0,Me(e,"hunt"),i.wait=e.clock+a,l?(i.fragmentAt=i.wait,Hp.has(t)&&(i.finalOpener=!0)):i.bladePlan&&(i.bladePlan.next=i.wait),$t(e),i.resumed=r.clock,r.target=e.id,r.locked=i.locked}var Wi={id:"attack",native:"opening",clip:"combo_attack_01_01",at:.384,length:.62,reach:3.15},Pr={id:"attack",native:"quick",clip:"combo_attack_01_02",at:.274,length:.52,reach:3.08},ir={id:"attack",native:"pursuit",clip:"combo_attack_01_03",at:.19,length:.49,reach:3.68},Yr={id:"attack",native:"sweep",clip:"combo_attack_01_04",at:.268,length:.64,reach:3.48},Ic={id:"counter",native:"riposte",clip:"parry_counter_r",at:.2,length:.63,reach:3.6},ma={opening:Wi,quick:Pr,pursuit:ir,sweep:Yr,riposte:Ic},Dc=t=>!t.frames&&(t.native==="sweep"||t.clip===Yr.clip&&t.halfAngle==null&&t.id!=="trapFinish"),Yo=t=>!t.frames&&(t.native==="pursuit"||t.clip===ir.clip),Eu=t=>!t.frames&&(t.native==="quick"||t.clip===Pr.clip);function Xp(t,e,r){let a=e.frames&&r.reach<=Xr&&!r.bolt?Math.min(2.6,r.travel??e.forwardTravel??0)*.85:0,i=t.kind==="predict"?Math.max(2.95,r.reach):r.reach<=Xr?Math.min(Xr,r.reach+a):r.reach;t.reach=i,t.halfAngle=e.airPursuit?e.halfAngle:i>Xr?Fr(1.45,i):e.halfAngle??(Dc(e)?1.87:e.id==="sweep"?1.65:Yo(e)?.82:.96)}function rt(t,e,r,a,i,l){let s=e.mind,n=Yo(a),o=!!a.fullLunge,c=s.tactics,u=!s.spar&&!c.bait&&Eu(a)&&(Math.abs(c.drift)>1.85||Math.abs(c.orbit)>1.15),d=n&&c.intent==="cutoff",p=d?c.side*.65:n&&c.crossing?.bias;Me(e,i==="predict"?"predict":"cast");let{tick:f}=t,h=a.hits??[{frame:Math.round(a.at/f),reach:a.reach,heavy:!!a.heavy}],m=n||Dc(a)||o||u,v=!!(a.airborne||a.air),x=s.final&&Nw(t,e,a,i),g=x?.lead??a.responseLead??(i==="predict"?1.14:i==="counter"?.48:i==="copy"?.84:m&&!u?.62:c.bait?.39:s.phase===2?.43:.63),w=Math.round(g/f),y=a.frames?.length??Math.ceil(a.length/f),b=!v&&!a.launches&&!a.habitRead&&!a.habitBias&&!d&&!o&&!a.mirrorExit&&(s.combo?.active?.beats>=2&&(a.comboRole||a.lunge||Yo(a))||!!a.adapt&&!!s.adapt?.active?.adjusted),k=v?-9:a.launches||Eu(a)?-11:o?-13:a.mirrorExit?-11:m&&!p||b?-5:-15,M=i==="copy"&&h[0].reach>Xr,P=a.forwardTravel>1?Math.min(3.4,1.86+a.forwardTravel*.55):1.86,z=M?Math.min(8.5,h[0].reach*.85):o?c.flight>1.35||(c.retreatReads??0)>0?2.35:3.05:m&&!u?1.86:c.intent==="withdraw"?2.45:c.bait?1.75:i==="copy"?P:2.07;if(s.cast={move:a,pane:a.pane??-1,delay:w,hits:h,frames:y,index:0,next:0,plant:k,intercept:m,range:z,landed:!1,hitsLanded:0,outcome:null,launched:!1,pivot:b},u&&(s.cast.orbitScale=.65),l?.leadAim!=null&&(s.cast.leadAim=l.leadAim),l?.decision)s.cast.choice=Kl(e,l.decision);else{let S=i==="predict",L=S?null:Mn(a),C=S?"predict":l?.source??(a.adapt?"adapt":a.arena?"arena":a.mindgame?"mindgame":s.combo?.active?"combo":s.final?"final":i==="counter"?"counter":"forced"),A=S?"predict":a.frames?"copy":a.native??L??a.id,T=S?"predict":l?.role??(o?"lunge":a.frames?"mirror":i==="counter"?"counter":C==="combo"||C==="mindgame"||C==="arena"||C==="adapt"?C:L==="sweep"?"sweep":L==="pursuit"?"cutoff":L==="quick"?"pressure":"opener"),_=S?"predictRead":l?.reason??(typeof a.adapt=="string"?a.adapt:typeof a.arena=="string"?a.arena:typeof a.mindgame=="string"?a.mindgame:s.combo?.active?s.combo.stage??"combo":C),D=c.recentNative??[],R=D.at(-1)??null,I=R?D.length>=2&&D[0]===D[1]?2:1:0;s.cast.choice=Kl(e,{tick:e.ticks+(l?.tickOffset??0),exchange:c.exchange,source:C,chosen:A,attackKey:L,role:T,reason:_,seeded:!1,streak:{previousKey:R,runLength:I,capped:!1},context:{gap:xt(le(e,r)),flight:xt(c.flight),drift:xt(c.drift),orbit:xt(c.orbit),pressure:xt(c.pressure),whiffs:c.whiffs,retreatReads:c.retreatReads??0,escapes:c.escapes.length,charges:s.duelist.charges,intent:c.intent,rimClear:xt(yt(e.x,e.z,ee(e,r),t.rules.ring))},eligibleCount:1,eligibleNativeCount:S||a.frames?0:1,alternatives:[],candidates:[{id:A,attackKey:L,role:T,native:!S&&!a.frames,eligible:!0,rejectReason:null,score:1}]})}$4(e,a,i),p&&(s.cast.bias=p),d&&(s.cast.flank=!0,c.escapes.length=0),s.warning={x:e.x,z:e.z,yaw:e.yaw,progress:0,locked:!1,kind:i},x&&Object.assign(s.warning,x.warning),Xp(s.warning,a,h[0]),i==="predict"?(x||(s.cast.site=fd(e,r,s.cast.pane)),s.cast.triggerStart=(s.recording?.serial?s.recording.start:s.memory.at(-1)?.start)??-1,s.cast.windowStart=e.clock,s.expected=a.id,s.read=s.serial,s.cooldown=e.clock+5,nt(c)):(c.exchange++,a.responseLead&&(s.duelist.answered=c.exchange),a.serial&&(c.lastMove=a.serial),a.pane>=0&&s.phase<2&&s.targetPhase<2&&e.clock>=s.routeAt&&!s.combo?.active&&(s.routePane=a.pane)),La(t,e,i==="predict"?"predict":"warn",a.id)}function No(t,e){let r=e.x-t.x,a=e.z-t.z,i=Math.hypot(r,a);return i<=t.reach&&r*ce(t.yaw)+a*ie(t.yaw)>=i*ie(t.halfAngle)}function Kp(t,e){t.rules.tier==="hard"&&e.mind.cast.move?.frames&&(e.mind.brokenRead=e.mind.cast.move);let r=e.mind.final?-1:pn(e.mind,e.mind.cast.pane);t.emit("morrow",e,e.x,0,e.z,{cue:"shatter",pane:r,site:e.mind.cast.site}),Mr(t,e,1.65)}function Jw(t,e,r,a){let i=e.mind,l=i.warning;l.locked=!0,i.recording&&i.recording.start===i.cast.triggerStart&&a<1.25&&(i.cast.windowStart=e.clock);let s=e.clock-(i.cast.windowStart??i.since);l.progress=oe(s/1.14);let[n]=Si;ae(e,n.clip,Math.min(n.end,a));let o=i.recording&&i.recording.serial>i.read&&i.recording.start>(i.cast.triggerStart??-1)&&!pr(i.cast.move,i.recording);(s>=1.14||o)&&Kp(t,e)}function Vp(t,e,r){let a=e.mind,i=a.cast,{move:l,delay:s,hits:n,frames:o}=i,c=a.warning,u=i.index++-s,d=n[i.next];if(a.fragment)Ep(e,r,u);else if(d){if(!c.locked){if(Z4(t,e,r,i,u),c.x=e.x,c.z=e.z,c.yaw=e.yaw,c.locked=u>=i.plant,c.locked&&l.fullLunge&&i.drive==null){let b=yt(c.x,c.z,c.yaw,t.rules.ring);i.drive=Math.min(cp,b),i.driven=0,c.reach=Math.min(l.reach,i.drive+1.78)}if(c.locked&&l.airPursuit&&i.drive==null&&kw(t,e,r,i,c),c.locked&&!i.adaptOrigin&&(i.adaptOrigin={x:r.x,z:r.z,y:r.y,yaw:c.yaw,inThreat:No(c,r),gap:le(e,r)}),c.locked&&a.arena.active&&!$5(t,e,r,c,d.frame-u))return Me(e,"hunt"),nt(a.tactics),Tr(t,e)}e.yaw=c.yaw;let y=n[i.next-1]?.frame??-s;c.progress=oe((u-y)/Math.max(1,d.frame-y))}if(u<0){if(a.fragment)return;if(a.combo?.active&&i.pane>=0&&a.panes[i.pane]?.broken){Me(e,"hunt"),at(e,"lostPane",1.2),a.wait=e.clock+.36;return}if(a.adapt?.active&&i.pane>=0&&a.panes[i.pane]?.broken){_u(t,e,i),Me(e,"hunt");return}if(l.airPursuit&&e.health<=e.floor){Qt(e,"threshold",{scheduleLanding:!0}),Me(e,"hunt");return}if(l.windup)return ae(e,l.windup,(i.index+l.offset)*t.tick);if(l.lunge&&(c.locked||!l.fullLunge))return ae(e,"parry_l",i.index*t.tick);if(Au(t,e,r,i,c,u)||yu(t,e,r,i,c,u))return;if(a.final&&c.locked&&l.frames){Ba(e,l);let b=l.frames[0];ae(e,b.clip,b.time,b.loop,b.pitch);return}l.frames&&!a.final&&i.index===Math.round(s*.27)&&La(t,e,"shed"),l.frames&&!a.final&&i.index===Math.round(s*.77)&&La(t,e,"forge");let y=l.frames?.[0]?.y??0;if(y>.08&&!l.launches&&!l.airborne){i.startY==null&&(i.startY=e.y);let b=Math.min(s,12);u>=-b&&(e.y=De(i.startY,y,Ce((u+b)/Math.max(1,b))))}if(c.locked||Math.hypot(a.tactics.vxStep,a.tactics.vzStep)<.2){let b=Dc(l)||l.clip===Yr.clip;if(l.frames&&!b&&!i.intercept)return Tr(t,e);i.readyAt??=i.index;let k=(i.index-i.readyAt)*t.tick,M=(-u-1)*t.tick,P=b?.045:.12;i.intercept&&M<=P?ae(e,b?"combo_attack_01_03":"skill_04",P-M):ae(e,"parry_l",k)}return}u===0&&La(t,e,"swing",l.id),l.lunge&&d&&fy(t,e,r,i,c,u);let p=l.frames?.[u];if(p&&!a.fragment){if(Ba(e,l),ae(e,p.clip,p.time,p.loop,p.pitch),e.y=p.y,e.trail=p.trail,u>0&&!l.lunge&&(n[0]?.reach??0)<=Xr&&!n[0]?.bolt){let y=l.frames[u-1],b=l.frames[0].yaw??0,k=p.x-y.x,M=p.z-y.z,P=oe(k*ce(b)+M*ie(b),-.22,.34),z=oe(k*ie(b)-M*ce(b),-.18,.18);if(Math.abs(P)>1e-4||Math.abs(z)>1e-4){let S=c?.yaw??e.yaw,L=e.x+P*ce(S)+z*ie(S),C=e.z+P*ie(S)-z*ce(S),A=e.radius+r.radius+.05,T=L-r.x,_=C-r.z,D=Math.hypot(T,_);if(D<A&&D<le(e,r)){let R=D>.001?Fr(T,_):ee(r,e);L=r.x+ce(R)*A,C=r.z+ie(R)*A}e.x=L,e.z=C,$e(e,t.rules.ring)}}}else!p&&!Au(t,e,r,i,c,u)&&!yu(t,e,r,i,c,u)&&(ae(e,l.clip,u*t.tick),e.trail=Math.abs(u*t.tick-l.at)<.15?1:0);if(d&&u===d.frame){if(i.next++,i.next===n.length&&(a.warning=null),l.slam&&La(t,e,"slam",l.id),a.fragment){let y=a.fragment.travel;t.emit("morrow",e,c.x+y*ce(c.yaw),0,c.z+y*ie(c.yaw),{cue:"release",pane:i.pane,site:i.site})}else if(d.bolt){let y=Math.min(d.reach,le(e,r));t.emit("bolt",e,c.x+y*ce(c.yaw),1.35,c.z+y*ie(c.yaw),{...d.bolt,weapon:l.weapon})}if(!(l.airPursuit==="dash"&&!gw(e,r))&&No(c,r)){let y=l.power??(c.kind==="counter"?73:d.heavy?54:43),b=w5(e,i,d,y),k=Math.round(b*Qr[t.rules.tier].power),M=r.action?.id==="guard"?r.clock-r.action.start:1/0,P=zi(t,r,{source:e,power:k,parry:!0,clearance:l.airborne||l.air?null:1.48,knockback:l.knockback,launch:l.launch});if(P==="hurt"&&(i.landed=!0,i.hitsLanded++,i.outcome="hit",a.combo?.active&&a.combo.active.hitsLanded++,l.launches&&r.alive&&(i.launched=!0),a.decision&&(a.decision.caught=!0),a.fragment&&r.action?.id==="hurt"&&wt(r,a.fragment)),P==="parried"&&(i.outcome="parried",Py(t,e,r,M),Xn(t,e,r,i,d),a.tactics.reversals++,a.final&&a.final.parries++,a.decision))return Me(e,"hunt"),qo(t,e);if((P==="evaded"||P==="cleared")&&(i.landed||(i.outcome="evaded"),La(t,e,"evade")),P==="immune"&&!i.landed&&!i.outcome&&(i.outcome="immune"),Xn(t,e,r,i,d),t.result||a.cast!==i)return}else!i.landed&&!i.outcome&&(i.outcome="whiff",Xn(t,e,r,i,d));a.warning&&!a.fragment&&Xp(c,l,n[i.next])}let f=!i.move.mirrorExit&&(S5(t,e,r,i,u,ma)??nw(t,e,r,i,u)??bw(t,e,r,i,u));if(f){if(f.kind==="footwork")return Me(e,"footwork");if(f.kind==="airPursuit")return Me(e,"airPursuit");if(f.kind==="cast")return rt(t,e,r,f.move,f.warnKind,f.options??(f.leadAim!=null?{leadAim:f.leadAim}:null))}if(u+1<o)return;let h=!!a.fragment;if(Me(e,"hunt"),N4(t,e,i,h),i.move.mirrorExit&&!i.landed&&i.outcome!=="parried"&&(a.wait=Math.max(a.wait,e.clock+.45),a.openUntil=Math.max(a.openUntil??0,e.clock+.36)),a.final&&Hw(t,e,i)&&a.decision)if(a.decision.caught)$o(t,e);else return qo(t,e);if(h)return;let m=!!a.combo?.active,v=!!a.arena?.active,x=!!a.adapt?.active,g=!!a.airPursuit?.active;if(v&&q5(t,e,i),x&&_u(t,e,i),g){let y=zw(t,e,r,i);if(y?.stage)return Me(e,y.stage);if(y?.move)return rt(t,e,r,y.move,y.kind,y.options)}let w=_5(t,e,r,i);if(w?.transit){if(Me(e,"transit"),Bp(e,r,w.transit.entry,w.transit.exit,t))return;Me(e,"hunt"),at(e,"transitFailed",1.2)}else if(w?.move)return rt(t,e,r,w.move,w.kind,w.leadAim!=null?{leadAim:w.leadAim}:null);if(!m&&!v&&!x&&!g&&e.y<=.01){let y=!a.chain&&e.y<=.01&&Ty(t,e,r,i,ma);if(y?.stage)return Me(e,y.stage);if(y?.move)return rt(t,e,r,y.move,y.kind)}if(e.y>.01){let y=oe(Math.sqrt(e.y/14),.13,.44);a.landing={y:e.y,length:y,since:e.clock},a.wait=Math.max(a.wait,e.clock+y+.16)}else o-n.at(-1).frame<6&&(a.followThrough=e.clock+.16)}function Qw(t,e,r,a){let i=e.mind,l=i.tactics;if(la(e,ee(e,r),t.tick),a<.27?ae(e,"combo_attack_01_02",Math.min(.14,a)):ae(e,"parry_l",Math.min(.23,a-.27)),a<.49)return;Me(e,"hunt");let s=Math.max(l.lastGuard,l.lastRoll)>=i.feintAt;l.intent=s?"press":"circle",l.until=i.wait=e.clock+(s?.06:.24)}function ek(t,e,r){let a=e.mind,i=dy(t,e,r);if(i){if(Me(e,"hunt"),a.wait=e.clock+(i.rest??0),i.combo){let l=P5(t,e,r,i.combo,i.blocked,ma);return $t(e,i.blocked?"withdraw":"press"),l?.move?rt(t,e,r,l.move,l.kind,l.leadAim!=null?{leadAim:l.leadAim}:null):void 0}if(i.mindgame){let l=Ay(t,e,r,i.mindgame,i.blocked,ma);return $t(e,i.blocked?"withdraw":"press"),l?.stage?Me(e,l.stage):l?.move?rt(t,e,r,l.move,l.kind):void 0}if(i.arena){let l=O5(t,e,r,i.blocked,ma);return $t(e,i.blocked?"withdraw":"press"),l?.stage?Me(e,l.stage):l?.move?rt(t,e,r,l.move,l.kind):void 0}if(i.adapt){let l=lw(t,e,r,i,ma);return $t(e,i.blocked||i.ward&&!i.met?"withdraw":"press"),l?.stage?Me(e,l.stage):l?.move?rt(t,e,r,l.move,l.kind,l.leadAim!=null?{leadAim:l.leadAim}:null):void 0}if($t(e,i.pursue?"pursue":i.rest>.2?"withdraw":"press",!!i.keepRead,i.carrySpeed??0),i.counter)return rt(t,e,r,{...Ic,...i.counter,responseLead:.32},"counter",{source:"counter",reason:"wardRiposte"});if(i.attack){let l=i.attack==="quick"?{...Pr,responseLead:.33}:i.attack==="pursuitCut"?up:Ta(e,r)&&le(e,r)<=ir.reach?{...ir,responseLead:.3}:He,s=i.attack==="pursuitCut"?{source:"closeCarry",reason:"stepCarryLunge"}:{source:"defenseReply",reason:i.attack==="quick"?"stepQuickReply":"stepCloseCut"};rt(t,e,r,l,"strike",s)}}}function tk(t,e,r,a){let i=e.mind,l=i.tactics;if((i.practiceExecution||i.bladePlan?.practice)&&e.clock<i.wait)return Tr(t,e);if(i.final){let C=Np(t,e,r,{opening:Wi,sweep:Yr,pursuit:ir,quick:Pr});C&&rt(t,e,r,C.move,C.kind);return}let s=!i.spar&&(i.focus||e.health>e.maxHealth*.1),n=!i.focus&&s&&e.clock>=i.cooldown&&!i.chain&&!i.combo?.active&&!i.mindgame?.active&&!i.arena?.active&&!i.adapt?.active&&!i.airPursuit?.active&&A4(i,r.clock);if(s&&e.clock>=i.wait&&!i.chain&&!i.combo?.active&&!i.mindgame?.active&&!i.arena?.active&&!i.adapt?.active&&!i.airPursuit?.active&&!i.rehearsal){let C=!i.focus&&!i.bladePlan?.pending&&Wp(t,e,r);if(C)return Me(e,"blades"),nt(l),$p(t,e,r,C);if(!i.focus&&i.phase===2&&s&&e.clock>=i.fragmentAt){let T=Gh(i);if(T>=0){if(Me(e,"cast"),nt(l),wt(e,r),Dw(t,e,r,T),i.cast?.move){let _=Mn(i.cast.move),D=l.recentNative??[],R=D.at(-1)??null,I=R?D.length>=2&&D[0]===D[1]?2:1:0;i.cast.choice=Kl(e,{tick:e.ticks,exchange:l.exchange,source:"fragment",chosen:"copy",attackKey:_,role:"mirror",reason:"fragmentProjection",seeded:!1,streak:{previousKey:R,runLength:I,capped:!1},context:{gap:xt(le(e,r)),flight:xt(l.flight),drift:xt(l.drift),orbit:xt(l.orbit),pressure:xt(l.pressure),whiffs:l.whiffs,retreatReads:l.retreatReads??0,escapes:l.escapes.length,charges:i.duelist.charges,intent:l.intent,rimClear:xt(yt(e.x,e.z,ee(e,r),t.rules.ring))},eligibleCount:1,eligibleNativeCount:0,alternatives:[],candidates:[{id:"copy",attackKey:_,role:"mirror",native:!1,eligible:!0,rejectReason:null,score:1}]})}return}}let A=!i.focus&&!n&&Dr(t,e,r);if(A)return Me(e,"execution"),X4(t,e,A);if(i.routePane>=0&&!n&&!i.mirrorPursuit){if(Me(e,"transit"),Bp(e,r,-1,-1,t)){i.routeAt=e.clock+{easy:16,hard:13,nightmare:10}[t.rules.tier];return}Me(e,"hunt")}}let o=le(e,r),c=!!n&&e.clock>=i.wait&&!(i.recording&&!i.recording.serial)&&o<=(n.hits?.[0]?.reach>Xr?Math.min(8.5,n.hits[0].reach*.85):3.2);if(!n&&!i.mirrorPursuit){let C=Ly(t,e,r,a);if(C)return Me(e,C);let A=yw(t,e,r,a);if(A?.stage)return Me(e,A.stage)}if(!c){let C=uy(t,e,r,a,{defendOnly:!!n||!!i.mirrorPursuit});if(C)return i.chain=null,i.mirrorPursuit=null,at(e,"defend"),Qe(e,"defend"),vr(e,"defend"),Ia(e,"defend"),Qt(e,"defend",{groundImmediate:!0}),Me(e,C)}let u=L5(t,e,r);if(u)return u.stage==="footwork"?Me(e,"footwork"):u.move?rt(t,e,r,u.move,u.kind):void 0;let d=Iw(t,e,r);if(d)return d.move?rt(t,e,r,d.move,d.kind,d.options):void 0;if(!n&&i.mindgame?.respectPending){let C=lu(t,e,r,a,ma);if(C){if(C.stage)return Me(e,C.stage);if(C.move)return rt(t,e,r,C.move,C.kind)}}let p=i.memory.findLast(C=>At(i,C)),f=i.chain??(p?.serial!==l.lastMove?p:null),h=f?.hits?.[0]?.reach,m=H4(t,e,r,o),v=!m&&!i.spar&&o>4.05&&h>Xr&&o<=h;if(!n&&!i.chain&&!v&&o<=3.55&&e.clock>=i.wait){let C=ap(t,e,Wi,Yr,ir,Pr),A=Su(t,e,r,C,ma);if(A){if(A.stage)return Me(e,A.stage);if(A.move)return rt(t,e,r,A.move,A.kind,A.leadAim!=null?{leadAim:A.leadAim}:null)}}if(!n){let C=lu(t,e,r,a,ma);if(C){if(C.stage)return Me(e,C.stage);if(C.move)return rt(t,e,r,C.move,C.kind)}let A=E5(t,e,r,a);if(A){if(A.stage)return Me(e,A.stage);if(A.move)return rt(t,e,r,A.move,A.kind)}}if(!n&&!Do(t,e,r)){let C=M5(t,e,r,ma);if(C){if(C.stage==="footwork")return Me(e,"footwork");if(C.move)return rt(t,e,r,C.move,C.kind)}}if(!ep(t,e,r,o,v?h:0,a)||!i.memory.length&&i.recording?.hits.length||n&&i.recording&&!i.recording.serial)return;if(n)return rt(t,e,r,n,"predict");let x=i.chain?null:tp(t,e,r,{opening:Wi,sweep:Yr,pursuit:ir,quick:Pr,pursuitCut:up,shot:v,reply:f}),g=i.chain??(v?f:x.move),w=l.recentNative??[],y=!i.spar&&w.length>=2&&w[0]===w[1]?[Pr,Yr,ir,Wi].filter(C=>C.native!==w[0]):[Pr,Yr,ir,Wi],b=y[ml(t.state.seed,l.exchange,"fallback",y.length)],k=i.panes.find(C=>C.move&&!C.broken&&At(i,C.move))?.move??null,M=i.spar&&g.frames?o>2.65?ir:Pr:At(i,g)?g:k&&l.exchange%2===0?k:b;if(!i.chain&&!v){let C=Su(t,e,r,M,ma);if(C){if(C.stage)return Me(e,C.stage);if(C.move)return rt(t,e,r,C.move,C.kind,C.leadAim!=null?{leadAim:C.leadAim}:null)}}if(i.spar&&!i.chain&&!v&&!l.bait&&l.intent==="pursue"&&(m||!M.frames)&&o>2.85&&o<=4.05&&Math.abs(l.drift)<1.9&&l.flight<1.3)return rt(t,e,r,He,"strike",{source:"spar",reason:"sparCloseCut"});if(Do(t,e,r)){x?.decision&&Kl(e,{...x.decision,source:"feint",chosen:"feint",attackKey:null,role:"delay",reason:l.guards>.36||l.rolls>.38||l.reversals>=2?"feintHabit":"feintTempo"}),Me(e,"feint"),nt(l),l.feinted=l.exchange,l.bait=!0,i.feintAt=e.clock,La(t,e,"feint");return}let P=i.chain;i.chain=null;let z=M;if(s&&!P&&i.phase===2&&i.memory.length>1&&l.exchange%2===1){let C=A=>At(i,A)&&A.pane!==z.pane;i.chain=i.memory.findLast(A=>C(A)&&A.outcome==="hit")??i.memory.findLast(C)}let S=x&&z===x.move?x.decision:null,L=S?{decision:S}:P&&z===P?{source:"chain",reason:"phaseChainCopy"}:v&&z===f?{source:"rangedReply",reason:"rangedCopyReply"}:i.spar&&g?.frames?{source:"spar",reason:"sparNativeOverride"}:z===k?{source:"fallback",reason:"brokenPaneSwap"}:{source:"fallback",reason:"brokenPaneFallback"};rt(t,e,r,z,z.frames?"copy":"strike",L)}function Wu(t,e,r){let a=e.mind;Sn(e),Me(e,"perfect"),nt(a.tactics),a.followThrough=0,r2(t,e,r)}function ak(t,e,r){let a=e.mind;Me(e,"hunt"),rl(e,r,1.65),wt(e,r),a.resumed=r.clock,a.openUntil=a.wait=e.clock+Ss,a.deadline=Math.max(a.deadline,a.wait+.9),a.fragmentAt=a.wait+1.2,e.floor=a.splits<2?Fc[2]*e.maxHealth:Ar,$t(e,"withdraw")}function Ho(t){let e=t.mind,r=(t.clock-e.landing.since)/e.landing.length;t.y=e.landing.y*(1-oe(r)**2),ae(t,r>.72?"attack_air_to_floor_02_end":"attack_air_to_floor_02_loop",r>.72?(r-.72)*e.landing.length:r*e.landing.length),r>=1&&(e.landing=null)}function rk(t,e,r){let a=e.mind;if(r.ultimate)return;a.decision||(r.held=!1,r.opacity=1,e.stun=e.y=a.followThrough=0,a.chain=a.landing=null,at(e,"decision"),Qe(e,"decision"),vr(e,"decision",!0),Ia(e,"decision"),Qt(e,"decision",{groundImmediate:!0}),Pa(e,r),Ba(e),Me(e,"decision"),nt(a.tactics),a.final||Yp(e),Cn(e),Uw(e,r));let i=a.decision;if((i.stage==="return"||i.stage==="opening"||i.stage==="challenge"&&!a.cast)&&Ba(e,r),!e.present){let s=Zw(t,e,r);i.stage==="return"&&rl(e,r,2.55),s&&(Me(e,"hunt"),$o(t,e));return}if(a.landing)return Ho(e);if(i.stage==="opening"){wt(e,r,.15),Xt(e,Jt.weapons.get(e.weapon).idle,t.tick),e.clock>=a.openUntil&&$o(t,e);return}if(K1(t,e,r),a.cast)return Vp(t,e,r);let l=Np(t,e,r);l&&rt(t,e,r,l.move,l.kind)}var ik={step(t,e){let r=e.mind,a=t.unit("p1"),i=e.clock-r.since;if(t.flashes.fade(e,t.tick*6.8),e.trail=0,!t.result&&e.health<=Ar&&Up(t,e))return rk(t,e,a);if((e.clock>=r.followThrough||r.stage!=="hunt"||e.health<=e.floor)&&Ba(e),t.result==="战败")return iu(e,i);if(t.result||e.health<=Ar)return Tr(t,e);for(let s of r.panes)s.move&&(s.age+=t.tick);if(j5(t,e,a),r.awake<1||r.stage==="awaken")return Kw(t,e,a,i);if(r.stage==="turn")return Vw(t,e,a,i);if(!r.focus&&qw(e,t.rules.tier)&&(at(e,"final"),Qe(e,"final"),vr(e,"final",!0),Ia(e,"final"),Qt(e,"final",{groundImmediate:!0}),Yp(e,r.splits===1)),r.final&&Gw(t,e),r.future){Im(t,e,a)&&Go(t,e,a);return}if(r.split){P4(t,e,a),!r.split&&r.bladePlan?.pending&&!Ji(r)&&(r.bladePlan.pending=!1,e.floor=$l[1]*e.maxHealth),!r.split&&r.stage==="split"&&(Me(e,"hunt"),$t(e,"press"));return}if(a.ultimate){e.stun>0&&(e.stun=Math.max(0,e.stun-t.tick)),(r.airPursuit?.active||r.cast?.move?.airPursuit)&&(Qt(e,"ultimate",{cooldown:_p(t.rules.tier)}),e.y>0&&(r.airPursuit.ultDrop=!0)),e.y>0&&!r.aerial&&(r.airPursuit?.ultDrop||r.stage==="stunned")&&(e.y=Math.max(0,e.y-t.tick*9.5),e.y<=0&&r.airPursuit&&(r.airPursuit.ultDrop=!1)),r.tactics.sample=null,r.ultHeld=!0;return}if(r.ultHeld){if(r.ultHeld=!1,r.tactics.sample=null,r.airPursuit?.ultDrop&&(r.airPursuit.ultDrop=!1,e.y>.01&&!r.landing)){let s=oe(Math.sqrt(e.y/14),.13,.4);r.landing={y:e.y,length:s,since:e.clock},r.wait=Math.max(r.wait,e.clock+s+.14)}if(e.stun>0){let s=t.rules.tier==="easy"?.72:.42;e.stun=e.stunLength=Math.min(e.stun,s),r.since=e.clock}else r.stage==="stunned"&&(Me(e,"hunt"),r.wait=e.clock+.24,$t(e,"withdraw"))}if(r.perfect){n2(t,e,a)&&ak(t,e,a);return}if(r.stage==="record"){wt(e,a,.18),Tr(t,e);let s=[r.recording,r.flying].some(n=>n&&n.frames[0].tick<=Us);return t.state.frame>=Us&&r.book.best.length&&!s?(Kd(r),Wu(t,e,a)):void 0}if(r.blades){let s=r.blades.theft;if((!s||s.broken)&&(e.health<=e.floor||r.splits<r.phase&&e.clock>=r.deadline))e.y=0,Ba(e),r.bladePlan&&(r.bladePlan.next=Math.max(r.bladePlan.next,e.clock+4.5)),Me(e,"hunt");else{let n=$w(t,e,a);n&&(Me(e,"hunt"),Ba(e),n.landed?(r.wait=e.clock+n.wait,$t(e,"press")):Mr(t,e,n.opening));return}}if(r.execution){let s=r.execution;if(e.health<=e.floor&&!a.held&&s.stage!=="recover")Me(e,"hunt");else{let n=iy(t,e,a);n!==void 0&&(Me(e,"hunt"),r.wait=e.clock+n,$t(e,s.reversed||s.stage==="miss"?"withdraw":"press"));return}}K1(t,e,a),g5(t,e,a);let l=I4(t,e,a);if(Sy(t,e,a,l),K5(t,e),mw(t,e,a),r.landing||r.stage==="hunt"&&r.airPursuit?.active&&(Qt(e,"staleHunt",{scheduleLanding:!0}),r.landing))return Ho(e);if(r.stage==="hunt"&&e.y>.01){let s=oe(Math.sqrt(e.y/14),.13,.44);return r.landing={y:e.y,length:s,since:e.clock},Ho(e)}if(r.transit&&e.present&&e.health<=e.floor&&(Pa(e,a),at(e,"threshold"),Me(e,"hunt")),r.transit&&r.transit.stage==="run"&&(!ja(r,r.transit.entry)||!ja(r,r.transit.exit))&&(Pa(e,a),at(e,"lostPane",1.2),Me(e,"hunt")),r.transit){let s=r.transit;if(Tw(t,e,a)){if(Pa(e,a),Me(e,"hunt"),Ba(e),s.aborted){s.aborted==="blocked"?(at(e,"transitBlocked",1.2),nt(r.tactics),r.wait=e.clock+.42,$t(e,"withdraw")):s.aborted==="lostPane"?(at(e,"lostPane",1.2),nt(r.tactics),r.wait=e.clock+.28,$t(e,"withdraw")):at(e,s.aborted);return}let n=C5(t,e,a);if(n?.move)return $t(e,"press"),rt(t,e,a,n.move,n.kind);if(n?.chase){r.wait=e.clock+.05,$t(e,"press");return}let o=Fw(t,e,a,s);if(o?.move)return $t(e,"press"),rt(t,e,a,o.move,o.kind,o.options);if(o?.pursue){r.wait=e.clock,$t(e,"pursue",!0);return}r.wait=e.clock+.17,$t(e,"press")}return}if(r.stage==="cast")return Vp(t,e,a);if(!r.focus){if(r.phase===2&&r.phrase?.length&&e.health<=e.floor)return Wu(t,e,a);if(r.splits<r.phase&&(e.health<=e.floor||e.clock>=r.deadline)){Sn(e),Me(e,"split");let s=r.bladePlan;return r.phase===1&&s?.stolen&&s.crossed&&!s.combined&&Ji(r)?(s.pending=!0,e.floor=.46*e.maxHealth):(r.phase!==2||!r.phrase?.length)&&(e.floor=Math.max(Ar,$l[r.targetPhase]*e.maxHealth)),r.book&&(r.book.recent.length=r.book.steps.length=0),k4(t,e,a)}if(r.bladePlan?.pending&&e.health<=e.floor&&e.stun<=0){let s=r.bladePlan;if(s.pending=!1,e.floor=$l[1]*e.maxHealth,Ji(r)){s.next=e.clock;let n=Wp(t,e,a);if(n?.lanes.length)return Me(e,"blades"),nt(r.tactics),$p(t,e,a,n)}}if(e.health<=e.floor&&e.floor>0&&!r.bladePlan?.pending)return r.locked=a.locked,r.phase===1?(Me(e,"future"),Tm(t,e,a)):Go(t,e,a)}if(e.clock<r.openUntil&&!e.stun)return nt(r.tactics),wt(e,a,.2),Tr(t,e);if(r.stage==="feint")return Qw(t,e,a,i);if(r.stage==="mindgame"){let s=Ry(t,e,a,l,ma);s?.stage?Me(e,s.stage):s?.move&&rt(t,e,a,s.move,s.kind,{source:"mindgame"});return}if(r.stage==="arena"){let s=W5(t,e,a,ma);s?.stage?Me(e,s.stage):s?.move&&rt(t,e,a,s.move,s.kind);return}if(r.stage==="adapt"){let s=iw(t,e,a,ma);s?.stage?Me(e,s.stage):s?.move&&rt(t,e,a,s.move,s.kind,s.leadAim!=null?{leadAim:s.leadAim}:null);return}if(r.stage==="airPursuit"){let s=ww(t,e,a);s?.stage?Me(e,s.stage):s?.move&&rt(t,e,a,s.move,s.kind,s.options);return}if(r.stage==="predict")return Jw(t,e,a,i);if(e.stun>0){if(e.stun=Math.max(0,e.stun-t.tick),e.y>0&&(e.y=Math.max(0,e.y-t.tick*9.5)),wy(t,e,i),!e.stun){if(e.y>.01){let n=oe(Math.sqrt(e.y/14),.13,.44);r.landing={y:e.y,length:n,since:e.clock}}Me(e,"hunt");let s=r.tactics.reversals>1&&r.tactics.reversals%2===0;r.wait=e.clock+(s?.29:.44),$t(e,s?"press":"withdraw")}return}if(e.clock<r.followThrough){ae(e,e.clip,e.time+t.tick),e.trail=r.followThrough-e.clock>.16?1:0;return}if(r.duelist.active)return ek(t,e,a);tk(t,e,a,l)},interrupt:Mr,restrain(t,e,r){e.x=r.x,e.z=r.z,ae(e,"hit_combat_f",r.time%r.cycle)},absorb(t,e,r,a){let i=e.mind;if(i.decision)return i.decision.stage!=="opening"||a<=0?null:(i.decision.passed=!0,a);let l=r.action??r,s=r.action?i.marker:i.shotMarker;function n(p){let f=Math.min(p*e.armor,Math.max(0,e.health-e.floor));return s&&(s.landed=!0,s.damage=(s.damage??0)+f),f>0&&r.action?.id!=="guard"&&r.action?.id!=="counter"&&Z5(t,e),p}let o=i.flying?.start===l.start?i.flying:i.recording;if(o?.outcome==="blocked"&&o.start===l.start)return null;if(e.clock<i.openUntil||i.execution?.stage==="miss"||i.execution?.stage==="recover"&&i.execution.reversed)return n(a*1.25);if(i.stage==="feint")return i.tactics.bait=!1,Mr(t,e,.62),n(a*1.25);if(py(t,e,r,s))return s.defended=!0,lh;if(i.mindgame?.active){i.mindgame.active.struck=!0;let p=i.mindgame.active;if(i.stage==="mindgame"&&(p.kind==="signature"&&p.stage==="hold"||p.kind==="falseVuln"&&p.stage==="lure"))return Mr(t,e,p.kind==="signature"?.72:.62),n(a*1.25);if(i.stage==="mindgame"&&p.kind==="intimidate")return Mr(t,e,.58),n(a*1.25)}if(i.arena?.active&&(i.arena.active.struck=!0),i.adapt?.active&&(i.adapt.active.struck=!0,i.stage==="adapt"))return Mr(t,e,.62),n(a*1.25);let c=Mw(t,e,r,a);if(c)return Mr(t,e,c.interruptSeconds),n(a*c.bonus);let u=Aw(t,e,r,a,s);if(u)return Mr(t,e,u.interruptSeconds),n(a*u.bonus);if(i.stage!=="predict")return n(e.stun?a*1.25:a);if(!r.action&&i.flying&&i.flying.start<=(i.cast?.triggerStart??-1)||o?.serial===i.read&&o.start===l.start||o&&o.start===i.cast?.triggerStart)return n(a);let d=o?.start===l.start;return pr(i.cast.move,d?o:l,r.weapon)&&No(i.warning,r)?(d&&(o.outcome="blocked"),La(t,e,"caught",i.expected),rt(t,e,r,Ic,"counter",{source:"counter",reason:"caughtPredict",tickOffset:e.hitstop>0?0:1}),null):(Kp(t,e),n(a*1.25))},finish(t,e){Ba(e);let r=t.unit("p1");r.held=!1,r.opacity=e.mind.future?.stage==="fall"?0:1,e.mind.transit&&(Pa(e,r),$e(e,t.rules.ring)),e.mind.aerial=null,at(e,"finish"),Qe(e,"finish"),vr(e,"finish",!0),Ia(e,"finish"),Qt(e,"finish",{groundImmediate:!0}),Me(e,"end"),e.y=e.trail=0,e.mind.future&&(e.opacity=0),e.stun=0,wt(e,r),t.result==="战败"?iu(e,0):ae(e,et.idle,0,!0),La(t,e,t.result==="胜利"?"win":t.result==="战败"?"loss":"timeout")}},lk={..._l,finish(t,e){_l.finish(t,e),t.result==="Timeout"&&(e.ultimate=null,e.staged=!1)},attackMarker(t,e,r,a,i){let l=t.unit("morrow").mind;if(l.aerial)return Zh(l.aerial,e,i);if(l.split||l.future||l.perfect||l.stage==="turn")return;if(i===e.projectile){l.shotMarker={reach:r,heavy:a==="heavy",landed:!1,...K0(e,i,r,a)};return}if(!mn(e.action))return;l.blades&&Ew(t,t.unit("morrow"),e,r);let s=l.marker??={reach:0,heavy:!1,landed:!1};s.reach=Math.max(s.reach,r??t.rules.ring*2),s.heavy||=a==="heavy",Object.assign(s,K0(e,i,r,a))},permits(t,e,r){let{execution:a,future:i,split:l,blades:s,aerial:n,perfect:o,decision:c,stage:u}=t.unit("morrow").mind;return n?Uh(n,r):(s||o||c||u==="record")&&r==="ult"?!1:e.held?np(e,a,r):i?r==="roll"||r==="jump"||r==="dash":!l||r!=="ult"&&r!=="sky"},command(t,e,r){if(e.held){let l=t.unit("morrow").mind.execution;if(l?.stage==="recover"&&!l.reversed?ay(t,e,l,r):e.pressed.dodge=!!r?.dodge,l&&!l.reversed&&(l.stage==="launch"||l.stage==="through")){let s=(r?.x||0)*ie(l.exit.yaw)-(r?.z||0)*ce(l.exit.yaw);Math.abs(s)>.15&&(l.steer=oe(s,-1,1))}return}let a=e.queue;_l.command(t,e,r);let i=t.unit("morrow").mind.split;i&&e.queue!==a&&e.queue?.id==="guard"&&(e.queue.lane=q1(i.yaw,r))},step(t,e,r){let a=e.queue?.lane,i=t.unit("morrow"),l=i.mind;if(l.marker=l.shotMarker=null,l.aerial)return Kh(t,e,r,i);if(_l.step(t,e,r),!(t.result||l.perfect||l.future||l.stage==="turn"||l.transit&&!i.present)){if(e.held||(y4(l,i,e),l.side&&l.repeats>=2&&(l.habit=l.side),!l.split))return To(t,i,e);e.action?.id==="guard"&&(e.action.lane??=a??1,wt(e,l.split.points[e.action.lane]))}}};function sk({seed:t=1,stage:e="arena",tier:r="easy",start:a,image:i,approach:l,primary:s=et.id,secondary:n=null}={}){let o=e==="blades",c=(r==="easy"||r==="hard")&&(e==="arena"||e==="pursuit"||e==="return"||e==="duel"),u=df({perfectWindows:Object.freeze({nodachi:.12,gunner:.12,"gun-sword":.17}),tier:r,ring:Et,startEnergy:o?1:0,parryWindow:Qr[r].guard/60+1e-9,jumpCancel:!0}),d=new _f({seed:t,rules:u,content:Jt,arena:sh({fighter:Et}),judge:Xw,engaged:!0});c&&Hp.add(d),d.drive("fighter",lk).drive("morrow",ik);let p=e==="pursuit"&&r==="hard"||e==="return"&&r==="nightmare",f=e==="reflection",h=e==="perfect",m=e==="execution",v=e==="future",x=e==="aerial"&&r!=="easy",g=e==="final",w=e==="verdict",y=e==="spar",b=e==="focus",k=e==="duel"||b||y||g||f||m||v||w||o||x||h,M=d.add("p1",{driver:"fighter",seat:0,x:a?.x??0,z:a?.z??(k?2.75:6.1),yaw:a?.yaw??mt,health:246,loadout:[s,n]});$e(M,Et);let P=d.add("morrow",{driver:"morrow",team:"foe",kind:"enemy",x:f||p?0:i?.x??1.95,z:p?0:i?.z??-M.z,health:Qr[r].hp,glare:.52});if(Ba(P,k||p?null:M),P.floor=y||b?Ar:P.maxHealth*$l[0],P.present=!1,P.mind={spar:y,...b&&{focus:!0},duelist:ly(r),combo:v5(s),mindgame:My(),arena:R5(),adapt:H5(),airPursuit:hw(),sight:null,stage:"mirror",final:null,decision:null,verdict:w,rehearsal:g,since:0,phase:0,targetPhase:0,awake:0,still:0,lastX:M.x,lastZ:M.z,wait:0,cooldown:0,serial:0,read:0,resumed:-1,memory:[],recording:null,flying:null,marker:null,shotMarker:null,broken:0,book:Jv(),phrase:null,perfect:null,habit:0,openUntil:0,reserveUltimate:!0,blades:null,bladePlan:y||b?null:{next:o?0:e==="duel"||m?5:1.45,practice:o,stolen:!1,crossed:!1},panes:$h(),nextPane:0,fragment:null,fragmentAt:0,transit:null,routePane:-1,routeAt:0,mirrorPursuit:null,aerial:null,future:null,execution:null,executionAt:m?0:5.5,practiceExecution:m,cast:null,warning:null,expected:null,chain:null,choice:null,choices:[],tactics:O4(t),feintAt:-1,landing:null,ultHeld:!1,followThrough:0,splits:0,split:null,splitParried:!1,escapeLane:null,deadline:0,roll:null,side:0,repeats:0},$e(P,Et),P.yaw=mt-M.yaw,ae(P,Jt.weapons.get(P.weapon).idle,0,!0),(k||p)&&Zp(d,P,M,p?l:null),o&&(P.mind.wait=2.4),m&&(P.mind.wait=.8),(f||v||x)&&(P.mind.phase=P.mind.targetPhase=1,P.health=P.floor=P.maxHealth*Fc[1]),(v||x)&&(P.mind.splits=1,P.health=P.floor=P.maxHealth*$l[1]),x&&(P.mind.locked=M.locked,Go(d,P,M)),h&&(Me(P,"record"),P.mind.phase=P.mind.targetPhase=2,P.mind.splits=2,P.health=P.maxHealth*.35,P.floor=P.maxHealth*Xd),g){let z=P.mind;z.phase=z.targetPhase=z.splits=2,P.floor=Ar,P.health=P.maxHealth*.1+{easy:29,hard:31.6,nightmare:34.2}[r],z.wait=2.35,z.bladePlan=null}return w&&(P.mind.phase=P.mind.targetPhase=P.mind.splits=2,P.floor=Ar,P.health=Ar+1,P.mind.wait=3),d}function nk(t){let e=0;function r(a){if(a<=0)return 0;e+=a;let i=Math.max(0,Math.floor((e+.002+1e-9)/t));return e-=i*t,i}return Object.defineProperty(r,"alpha",{get:()=>Math.max(0,Math.min(1,e/t))}),r}function ok(){let t,e,r=0,a=0,i=-2,l=0,s=0;function n(o,c=0){t=o,e=c}return(o,c,u,d,p)=>{o.fullBodyAccent=!1;let{stage:f,tactics:h,cast:m,mindgame:v}=c.mind,x=o.footwork;if(!(f==="hunt"||f==="arena"||f==="cast"&&m&&!m.move?.frames&&m.index<=m.delay||f==="mindgame"&&v.active?.kind==="respect")||!x?.full||o.weapon!==et.id||o.dashing)return;i!==c.ticks-1&&(t=null,r=a=0),i=c.ticks;let g=((o.x-u.x)*Math.sin(o.yaw)+(o.z-u.z)*Math.cos(o.yaw))/d,w=h.intent==="withdraw"||h.intent==="watch"||h.intent==="study"||h.intent==="circle",y=g<-.4&&(h.intent==="withdraw"||f==="mindgame"||p<3.2&&(w||f==="arena")),b=ht(u.yaw,o.yaw);a=p<1.1?a*.92+b:0;let k=t==="brace_walk";t&&(e+=d,(k?!y:e>=hr[t].end||p>2)&&(t=null)),y?t!=="brace_walk"&&n("brace_walk"):k&&p<1.2?n("settle",.55):p<=1.8&&r>=2.65&&c.clock>=l?(r>=4.45?n("sprint_stop",.567):n("brake",1),l=c.clock+1.1,r=0):Math.abs(a)>=.58&&c.clock>=s&&(n(a>0?"turn_l":"turn_r"),s=c.clock+1.1,a=0),r=y||p<.35?0:Math.max(p,r-3.6*d),t&&(o.clip=hr[t].clip,o.loop=t==="brace_walk",o.time=e,x.full=!1,o.fullBodyAccent=t!=="brace_walk")}}function ck(t,e){let r=0,a=t.length;for(;a-r>1;){let i=r+a>>1;t[i].tick<=e?r=i:a=i}return t[r]}function uk(t,e,r){let{move:a,lane:i}=e,l=a.frames[a.hits[0].frame],s=Na(a)+r-e.at,n=s<a.frames[0].tick&&a.lead.length?a.lead:a.frames,o=ck(n,s),c=i.yaw-l.yaw,u=o.x-l.x,d=o.z-l.z,p=1/Math.max(1,Math.hypot(u,d)/1.76),f=.48+(a.hits[0].reach>6?0:J.smoothstep(r,e.lock,e.at))*Math.max(0,i.travel-1.91);t.x=i.x+Math.sin(i.yaw)*f+(u*Math.cos(c)+d*Math.sin(c))*p,t.z=i.z+Math.cos(i.yaw)*f+(d*Math.cos(c)-u*Math.sin(c))*p,t.y=o.y,t.yaw=t.displayYaw=o.yaw+c,t.weapon=o.weapon,t.secondary=o.secondary,t.clip=o.clip,t.pitch=o.pitch,t.time=o.time,t.loop=o.loop,t.trail=o.trail,t.flash=(r>=e.lock?.21:0)+.32*(1-J.smoothstep(r-e.pulse,0,8)),t.opacity=.94*J.smoothstep(r,e.show,e.show+12)*(1-J.smoothstep(r,e.until+2,e.until+18))}function dk(t,e){for(let r of e.beats){if(r.trap||r.broken||e.frame<r.show||e.frame>=r.until+18)continue;if(e.easy){let i=e.beats[r.index-1],l=e.beats[r.index+1];if(i&&!i.broken&&e.frame<=i.until||l&&!l.broken&&e.frame>r.until&&e.frame>=l.show)continue}let a=t.copies[e.easy?0:r.index];uk(a,r,e.frame),t.actors.push(a)}}var pk=new Set(["arena","pursuit","return","duel"]),fk=class extends Cf{visualTime=0;stance={};movement=ok();boss=Object.assign(Ki(2,"hero",0,0,0),{rival:!0});copies=[3,4,7].map(t=>Object.assign(Ki(t,"hero",0,0,0),{rival:!0,echo:!0,previewTarget:!0,weapon:et.id,loop:!1}));borrowed=[5,6].map(t=>Object.assign(Ki(t,"hero",0,0,0),{rival:!0,echo:!0,previewTarget:!0}));#n=null;#a=null;#o=null;#r=null;#l=!1;#c=new WeakMap;#f=0;#e=0;#t=-999;#u=!1;#s(t){if(!t)return null;if(t.serial!=null)return t.serial;let e=this.#c.get(t);return e==null&&(e=++this.#f,this.#c.set(t,e)),e}constructor(t,e,r,a){super();let i={stage:r,...a}.stage;this.#u=!pk.has(i===void 0?"arena":i);let l=sk({start:t,image:e,stage:r,...a});this.dueTicks=nk(l.tick),this.attach(l,l.unit("p1")),this.foe=l.unit("morrow"),this.boss.previewTarget=!0,this.boss.bladeFloor=.012,this.actors=[this.hero,this.boss],this.rival={unit:this.foe,actor:this.boss},this.sync()}get practiceDrill(){return this.#u}get result(){return this.combat.result}sync(){let t=this.events.length,e=this.reflect(this.rival),r=this.foe.mind.recording?.outcome==="blocked",a=!1,i=!1;for(let d=t;d<this.events.length;d++){let p=this.events[d];p.kind==="morrow"&&(p.cue==="deflect"?a=i=!0:p.cue==="brace"||p.cue==="turnblade"?i=!0:(p.cue==="slam"||p.cue==="airLand"||p.cue==="airCrash"||p.cue==="step"&&(p.pane>=0||p.move==="evasiveLand"||p.landing))&&(this.#t=this.combat.state.frame,this.#e=0))}for(let d=this.events.length-1;d>=t;d--){let p=this.events[d];if(!(p.actor===this.boss||p.damage>0||!(r||i)&&p.damage!==0)){if(p.kind==="bolt"&&a){p.impactScale=0;continue}(p.kind==="hit"||p.kind==="heavy"||p.kind==="bolt")&&this.events.splice(d,1)}}this.actors.length=2;let{split:l,fragment:s,future:n,blades:o}=this.foe.mind;this.foe.mind.perfect&&dk(this,this.foe.mind.perfect);let c=o?.echo;if(c&&!c.broken&&o.time<c.at+.34){let{move:d,x:p,z:f,yaw:h}=c,m=o.time-c.at,v=d.hits[0].frame+Math.round(m/this.combat.tick),x=d.frames[Math.max(0,Math.min(v,d.frames.length-1))],g=this.copies[0];Object.assign(g,x,{x:p,z:f,yaw:h,displayYaw:h,flash:.15,weapon:d.weapon,secondary:d.secondary,opacity:.72*Math.min(1,o.time*4,(.34-m)*3)}),this.actors.push(g)}let u=o?.theft;if(u&&!u.broken){let{move:d}=u,p=d.frames[u.index-u.delay]?.doubles;if(p){let f=this.foe.yaw-d.origin.yaw,h=Math.cos(f),m=Math.sin(f);for(let v=0;v<p.length;v++){let x=p[v];if(!x.clip||x.opacity<.001)continue;let g=this.borrowed[v];Object.assign(g,x,{x:u.x+h*x.x+m*x.z,z:u.z+h*x.z-m*x.x,yaw:x.yaw+f,displayYaw:x.yaw+f,opacity:.72*x.opacity}),this.actors.push(g)}}}if(n?.stage==="preview"){let{site:d,twin:p}=n.steps[n.index];for(let f=0;f<(p?2:1);f++){let{x:h,z:m,yaw:v}=f?p:d,x=this.copies[f],g=n.progress;Object.assign(x,{x:h,z:m,yaw:v,displayYaw:v,y:g1,clip:f?"combo_attack_01_03":"attack_up_floor_to_air_02",time:Math.min(f?.19:.366,g*n.duration*this.combat.tick),weapon:et.id,secondary:null,pitch:0,flash:f?0:.095,trail:0,opacity:Math.min(1,g*9,(1-g)*9),loop:!1}),this.actors.push(x)}}if(s){let d=this.copies[0];Object.assign(d,s.echo,{displayYaw:s.yaw,flash:.28}),this.actors.push(d)}if(l&&l.stage!=="vanish")for(let d=0,p=0;d<3;d++){if(d===l.real||l.points[d].spent)continue;let f=this.copies[p++],{x:h,y:m,z:v,yaw:x,clip:g,time:w,trail:y}=l.points[d];Object.assign(f,{x:h,y:m,z:v,yaw:x,clip:g,time:w,trail:y,displayYaw:x,weapon:et.id,secondary:null,pitch:0,flash:0,opacity:1,loop:!1}),this.actors.push(f)}this.actors.push(...e),Lf(this.boss,this.foe),this.boss.flash=this.combat.flashes.of(this.foe),this.boss.hp=this.foe.health/this.foe.maxHealth}placeGuards(){let{base:t,tip:e}=this.boss;for(let r=0;r<this.events.length;r++){let a=this.events[r];if(!(a.kind!=="morrow"||a.cue!=="brace"&&a.cue!=="deflect"&&a.cue!=="turnblade")){if(t&&e&&this.foe.mind.stage==="ward"){let i=t.x+.36*(e.x-t.x),l=t.y+.36*(e.y-t.y),s=t.z+.36*(e.z-t.z);Math.hypot(a.x-i,a.y-l,a.z-s)<.88&&Object.assign(a,{x:i,y:l,z:s})}if(a.cue==="deflect")for(let i=r+1;i<this.events.length;i++){let l=this.events[i];if(l.kind==="morrow"&&l.cue==="deflect")break;if(l.kind==="bolt"&&l.impactScale===0&&!l._placed){Object.assign(l,{x:a.x,y:a.y,z:a.z}),l._placed=!0;break}}}}}plantRival(t){let{boss:e,foe:r,stance:a,combat:i}=this,{stage:l,cast:s,split:n,transit:o,fragment:c,execution:u}=r.mind,d=e.footwork?.phase??0,p=Math.hypot(e.x-t.x,e.z-t.z),f=p>.5,h=!!i.result||this.charging||r.held||r.stun>0||r.y>.05||l==="footwork"||l==="ward"||l==="turn"||l==="perfect"||l==="blades"||!!n||!!c||f||!!u&&u.stage!=="windup"||!!o&&o.stage!=="run"||!!s?.move?.lunge||!!s?.move?.frames&&s.index>s.delay;if(!Os(e,a,Ju(e.weapon),t,i.tick,{held:h}))return;this.movement(e,r,t,i.tick,p/i.tick);let m=u?.stage==="windup"||l==="cast"&&s&&s.index-s.delay<=s.plant+1;if(!r.alive||!r.present||r.hitstop||l!=="hunt"&&l!=="mindgame"&&l!=="arena"&&!m&&o?.stage!=="run"||p<.08*i.tick||e.dashing||e.footwork.weight<=.45)return;let v=Math.floor((e.footwork.phase-.2)*2);if(v===Math.floor((d-.2)*2))return;let x=v%2?"rightFoot":"leftFoot";this.events.push({kind:"footstep",actor:e,foot:x,x:e.x,y:e.y,z:e.z})}#i(t){return{x:t.x,y:t.y,z:t.z,yaw:t.yaw,displayYaw:t.displayYaw}}#d(t,e){e&&(t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw,e.displayYaw!==void 0&&(t.displayYaw=e.displayYaw))}#p(t,e,r,a,i){if(!e||!r||i||a<=1e-4)return;let l=r.x-e.x,s=r.y-e.y,n=r.z-e.z;if(Math.hypot(l,n)>.6||Math.abs(s)>.6)return;t.x=r.x+l*a,t.z=r.z+n*a,t.y=r.y===0&&e.y>0?0:Math.max(0,r.y+s*a);let o=Math.atan2(Math.sin(r.yaw-e.yaw),Math.cos(r.yaw-e.yaw));if(Math.abs(o)<.6&&(t.yaw=r.yaw+o*a),r.displayYaw!==void 0&&e.displayYaw!==void 0){let c=Math.atan2(Math.sin(r.displayYaw-e.displayYaw),Math.cos(r.displayYaw-e.displayYaw));Math.abs(c)<.6&&(t.displayYaw=r.displayYaw+c*a)}}step(t,e=nh){let r=this.combat;this.visualTime+=t,this.#l&&(this.#d(this.hero,this.#a),this.#d(this.boss,this.#r),this.#l=!1);let a=this.dueTicks(t),i=this.owing(e);for(let s=0;s<a;s++){let n=this.unit.hitstop>0,o=this.foe.hitstop>0;this.#n=this.#i(this.hero),this.#o=this.#i(this.boss);let{x:c,z:u,yaw:d}=this.hero,p={x:this.boss.x,z:this.boss.z,yaw:this.boss.yaw},f=this.foe.mind,h=f.blades?.theft??f.cast,m=h?.next,v=!!f.fragment,x=f.stage==="cast"&&!v?f.cast:null,g=x?f.warning:null,w=!!g?.locked,y=x?.next??0,b=this.boss.y,k=f.landing,M=!!f.aerial||!!f.transit||!!f.split||!!f.future||!!f.decision||!!f.final||!!f.verdict||f.stage==="turn"||f.stage==="mirror"||f.stage==="step"||f.stage==="awaken";if(!r.result&&!M){let O=Math.max(b,k?.y??0);O>.05&&(this.#e=Math.max(this.#e,O))}let P=g?{x:g.x,z:g.z,yaw:g.yaw,reach:g.reach,halfAngle:g.halfAngle,kind:g.kind}:null,z=this.events.length,S=o&&this.boss.footwork&&!this.boss.footwork.full,{clip:L,time:C,loop:A}=this.boss;r.step([i]),this.observePlaytest?.(i),i=this.spent(i),this.sync(),this.observeDialogue?.(this,r.events);let T=!!(x&&x.next>y),_=x?.move,D=f.cast?.move,R=this.#s(x),I=!1,j=!1;for(let O=z;O<this.events.length;O++){let W=this.events[O];if(W.kind==="hurt"&&W.actor===this.hero){if(I=!0,T){let U=!!(x.hits?.[y]?.heavy||_?.fullLunge||_?.heavy||_?.slam||P?.kind==="counter");W.yaw=P?.yaw??this.boss.yaw,W.lunge=!!_?.lunge,W.fullLunge=!!_?.fullLunge,W.native=_?.native??null,W.heavy=U,W.airPursuit=_?.airPursuit??null,W.airborne=!!(_?.airborne||_?.air),W.slam=!!_?.slam,W.mirrorExit=!!_?.mirrorExit,W.comboRole=_?.comboRole??null,W.castSerial=R,W.impactScale??=U?1.12:.84}}else if(W.kind==="parry"&&W.actor===this.hero)I=!0,W.impactScale??=W.perfect?1.15:.68,T&&(W.lunge=!!_?.lunge,W.fullLunge=!!_?.fullLunge,W.native=_?.native??null,W.heavy=!!(x.hits?.[y]?.heavy||_?.fullLunge||_?.heavy||_?.slam),W.airPursuit=_?.airPursuit??null,W.airborne=!!(_?.airborne||_?.air),W.slam=!!_?.slam,W.mirrorExit=!!_?.mirrorExit,W.comboRole=_?.comboRole??null,W.castSerial=R);else if(W.kind==="morrow"&&W.cue==="swing"){let U=D??_,X=f.cast??x;W.lunge=!!U?.lunge,W.fullLunge=!!U?.fullLunge,W.native=U?.native??null,W.heavy=!!(U?.heavy||X?.hits?.[0]?.heavy),W.airPursuit=U?.airPursuit??null,W.airExtended=U?.airPursuit==="dash"&&(U?.maxDrive??0)>4.5,W.airborne=!!(U?.airborne||U?.air),W.slam=!!U?.slam,W.mirrorExit=!!U?.mirrorExit,W.comboRole=U?.comboRole??null,W.warnKind=f.warning?.kind??P?.kind??null,W.castSerial=this.#s(X),this.boss.y>.1&&!(W.y>.1)&&(W.y=this.boss.y),W.yaw=f.warning?.yaw??P?.yaw??this.boss.yaw,W.reach=f.warning?.reach??P?.reach??0,W.halfAngle=f.warning?.halfAngle??P?.halfAngle??.96}else W.kind==="morrow"&&W.cue==="evade"?(I=!0,W.yaw=P?.yaw??this.boss.yaw,W.reach=P?.reach??0,W.halfAngle=P?.halfAngle??.96,W.lunge=!!_?.lunge,W.fullLunge=!!_?.fullLunge,W.native=_?.native??null,W.heavy=!!_?.heavy,W.airPursuit=_?.airPursuit??null,W.airborne=!!(_?.airborne||_?.air),W.slam=!!_?.slam,W.mirrorExit=!!_?.mirrorExit,W.castSerial=R,this.boss.y>.1&&!(W.y>.1)&&(W.y=this.boss.y)):W.kind==="morrow"&&W.cue==="slam"?(j=!0,this.#t=r.state.frame,this.#e=0,T&&(W.airPursuit=_?.airPursuit??null,W.mirrorExit=!!_?.mirrorExit,W.heavy=!0,W.outcome=x?.outcome??null,W.castSerial=R)):W.kind==="morrow"&&(W.cue==="airLand"||W.cue==="airCrash")?(j=!0,this.#t=r.state.frame,this.#e=0):W.kind==="morrow"&&W.cue==="step"?W.pane>=0&&!W.site&&Number.isFinite(W.x)&&Number.isFinite(W.z)?(W.site={x:W.x,y:0,z:W.z,pane:W.pane,mirrorLand:!0},j=!0,this.#t=r.state.frame,this.#e=0):(W.move==="evasiveLand"||W.landing)&&(W.landing=!0,j=!0,this.#t=r.state.frame,this.#e=0):W.kind==="morrow"&&W.cue==="mirrorBurst"&&!W.site&&Number.isFinite(W.x)&&Number.isFinite(W.z)&&(W.site={x:W.x,y:Math.max(0,W.y??0),z:W.z,pane:W.pane??-1,exitPane:f.transit?.exit??-1,mirrorBurst:!0})}if(!r.result&&f.stage==="cast"&&!f.fragment&&f.cast&&f.warning?.locked&&f.warning.kind!=="predict"&&(f.cast!==x||!w)){let O=f.warning;this.events.push({kind:"morrow",cue:"castLock",actor:this.boss,x:O.x,y:Math.max(.08,this.boss.y+.08),z:O.z,yaw:O.yaw,reach:O.reach,halfAngle:O.halfAngle,lunge:!!D?.lunge,fullLunge:!!D?.fullLunge,native:D?.native??null,heavy:!!(D?.heavy||f.cast?.hits?.[0]?.heavy),airPursuit:D?.airPursuit??null,airborne:!!(D?.airborne||D?.air),slam:!!D?.slam,mirrorExit:!!D?.mirrorExit,comboRole:D?.comboRole??null,castSerial:this.#s(f.cast),warnKind:O.kind})}!r.result&&T&&!I&&x.outcome==="whiff"&&x.next>=(x.hits?.length??1)&&!x.hits?.[y]?.bolt&&this.events.push({kind:"morrow",cue:"whiff",actor:this.boss,x:this.boss.x,y:Math.max(.08,this.boss.y+.08),z:this.boss.z,yaw:P?.yaw??this.boss.yaw,reach:P?.reach??0,halfAngle:P?.halfAngle??.96,lunge:!!_?.lunge,fullLunge:!!_?.fullLunge,native:_?.native??null,heavy:!!_?.heavy,airPursuit:_?.airPursuit??null,airborne:!!(_?.airborne||_?.air),slam:!!_?.slam,mirrorExit:!!_?.mirrorExit,comboRole:_?.comboRole??null,castSerial:R,flank:!!x.flank}),r.result||f.aerial||f.transit||f.split||f.future||f.decision||f.final||f.verdict||f.stage==="turn"||f.stage==="mirror"||f.stage==="step"||f.stage==="awaken"?this.#e=0:this.boss.y>.05?this.#e=Math.max(this.#e,this.boss.y,f.landing?.y??0):f.landing||(!j&&this.#e>.18&&r.state.frame-this.#t>8&&(this.events.push({kind:"morrow",cue:"step",actor:this.boss,x:this.boss.x,y:0,z:this.boss.z,landing:!0,height:this.#e}),this.#t=r.state.frame),this.#e=0),h?.next>m&&h.move.frames&&h.move.pane>=0&&this.events.push({kind:"morrow",cue:"resonate",actor:this.boss,pane:h.move.pane,site:h.site,note:m});let B=this.foe.mind.aerial;n||this.plant({x:c,z:u,yaw:d},!!r.result||this.unit.held||this.charging||this.attack?.id==="hurt"||!!(B&&B.frame<=B.land+23)),o?S&&!r.result&&Object.assign(this.boss,{clip:L,time:C,loop:A}):this.plantRival(p),this.#a=this.#i(this.hero),this.#r=this.#i(this.boss)}let l=this.dueTicks.alpha;!r.result&&l>1e-4&&this.#a&&this.#r&&(this.#p(this.hero,this.#n,this.#a,l,this.unit.hitstop>0),this.#p(this.boss,this.#o,this.#r,l,this.foe.hitstop>0),this.#l=!0)}},hk={morrow_signal:"/app/motions/audio/morrow/hall.mp3"},mk="/app/motions/audio/morrow/dialogue.mp3",vk=new Set(["tell","perfectLock","airLock","toll","heartbeat","huntWarn","seal"]),xk=new Set(["crack","scatter","wind","bow","depth","pulse","pass","through"]),eo={crack:.085,scatter:.09,swing:.075,depth:.13,bow:.055,warn:.16,huntCut:.075,miss:.075,shear:.075,cleave:.075,dash:.09,commit:.09,airLand:.08,land:.08};function gk(t,e){let r=new Map,a=new Map,i=new Set,l,s=null,n=null;function o(){let f=t.samples?.get?.(mk)??null;f!==s&&(s=f,n=null,f&&typeof f.then=="function"?f.then(h=>{s===f&&(n=h??null)},()=>{}):f&&(n=f))}function c(){if(!t.speech||!t.levels?.voices||!t.voices?.size)return!1;o();for(let f of t.voices){let h=f?.buffer;if(h&&(n&&h===n||typeof h.file=="string"&&h.file.includes("dialogue")))return!0}return!1}function u(f){if(!t.voices?.size&&!t.activeSignals?.size){i.clear();return}for(let h of i)h.expires<=f&&i.delete(h)}function d(f,h=.016,m=null,v=null){if(!i.size)return;let x=t.ctx?.currentTime??0;u(x);let g=!!(m&&typeof m=="object"&&(Object.hasOwn(m,"force")||Object.hasOwn(m,"exceptGain"))),w=g?!!m.force:!1,y=v??(g?m.exceptGain??null:m),b=f==="all",k=Array.isArray(f)?f:null;for(let M of i)y&&M.gain===y||!w&&(M.priority===0||b&&M.priority<=1)||(b||(k?k.includes(M.group):M.group===f))&&(M.gain?.setTargetAtTime?.(0,x,h),i.delete(M))}function p(f,h,m=1,v=0,x,g=null){let w=f==="pulse"||f==="bow";if(!t.audible||!(w?t.levels.music:t.levels.effects))return;let y=t.clips.get("morrow_signal");if(!y?.length||!Object.hasOwn(Ao,f))return;let b=t.ctx.currentTime;if(u(b),xk.has(f)&&t.voices.size>=14)return;let k=x?.castSerial??g?.castSerial??null;if(Object.hasOwn(eo,f)){let B=r.get(f);if((k==null||k===a.get(f))&&B!=null&&b>=B&&b-B<eo[f])return}let[M,P]=Ao[f],z=vk.has(f)?"morrow_signal":w?"music_morrow":"morrow_hall";t.clips.get(z)!==y&&t.clips.set(z,y);let S={offset:M,gate:P},L=g?.priority??Vy(f),C=w?1:Qy(L,i.size,t.voices?.size??0,c()),A=h*C,T=!!(x&&Number.isFinite(x.x)&&Number.isFinite(x.z)),_=Number.isFinite(m)&&m>0?m:1,D=f==="egress"&&T&&_===1?1.06:_,R=Bo(v),I=!!(g?.carry||f==="egress"&&T);if(T&&l){let B=Jy(x,l,e);B.distance>.5&&t.ctx.createPanner?(S.position={x:B.x,y:B.y,z:B.z},R=0,I&&(A=Math.min(.95,A*du(B,!0)))):B.distance>.5&&(R=Bo(B.stereoPan),A*=I?du(B,!1):B.stereoAtten*B.rearScale)}let j=t.play(z,A,D,!1,R,S);if(j&&(Object.hasOwn(eo,f)&&(r.set(f,b),k!=null?a.set(f,k):a.delete(f)),w||i.add({gain:j,group:g?.group!==void 0?g.group:Ky(f),priority:L,expires:b+P/Math.max(.5,D),name:f}),f==="egress"&&T&&!g?.layered)){let B={group:"mirror",priority:1,carry:!0,layered:!0};p("shed",Math.min(.42,h*1.12),1.08,v,x,B),p("catch",Math.min(.38,h),1.08,v,x,B)}return j}return{play:p,choke:d,listen(f){l=f},reset(){d("all",.014,{force:!0}),r.clear(),a.clear(),i.clear(),l=null}}}function yk(t){let e=!1,r=new Set,a={parry:{key:"",streak:0,at:-1/0},hurt:{key:"",streak:0,at:-1/0}},i=(l,s)=>{if(!l||!s)return!1;let n=Number.isFinite(l.x),o=Number.isFinite(s.x),c=Number.isFinite(l.z),u=Number.isFinite(s.z);return!n&&!o&&!c&&!u?!0:n&&o&&c&&u&&Math.hypot(l.x-s.x,l.z-s.z)<.05};return{update({events:l,hero:s}){r.clear();let n=[],o=[],c=t.ctx?.currentTime??0;for(let u of l)if(!(u.actor&&(u.actor.rival||s&&u.actor!==s))){if(u.kind==="parry"){if(n.some(f=>i(f,u))){r.add(u);continue}let d=Number.isFinite(u.x)&&Number.isFinite(u.z)?u:void 0,p=fu(u,e,a,c);t.audible&&t.levels.effects&&t.hall?.choke?.(["cast","outcome"],.014),t.hall?.play(p.sample,p.gain,p.rate,0,d)&&(r.add(u),n.push(u),u.perfect||(e=!e))}else if(u.kind==="hurt"){if(u.damage===0){r.add(u);continue}if(o.some(f=>i(f,u))){r.add(u);continue}let d=Number.isFinite(u.x)&&Number.isFinite(u.z)?u:void 0,p=fu(u,e,a,c);t.audible&&t.levels.effects&&t.hall?.choke?.("cast",.014),t.hall?.play(p.sample,p.gain,p.rate,0,d)&&(r.add(u),o.push(u),t.play?.("hero_hurt",.46))}}},covers(l){return r.has(l)},reset(){e=!1,r.clear(),a.parry={key:"",streak:0,at:-1/0},a.hurt={key:"",streak:0,at:-1/0}}}}var wk=[0,7,3,0,-5,7,12,3];function di(t,e,r){if(!t||!e||!r||!Number.isFinite(r.x)||!Number.isFinite(r.z))return 0;let a=r.x-t.x,i=r.z-t.z;return(e[0]*a+e[2]*i)/Math.max(1,Math.hypot(a,i))}function kk(t,e){let r={pane:-1,age:0},a=-1,i=0,l=-1,s=0,n=null,o=!1,c=-1,u=null,d=null,p=null,f=null,h=!1,m=!1,v=new Set;function x(P){return!!P&&P.stage==="land"&&!P.aborted&&(P.progress==null||P.progress>=1-1e-6)}function g(P,z=.016){P&&P.setTargetAtTime?.(0,t.ctx?.currentTime??0,z)}function w(){let P=t.ctx?.currentTime??0;for(let z of v)z.setTargetAtTime?.(0,P,.016);v.clear()}function y(P=!1){g(u,P?.014:.016),u=null,P&&t.hall?.choke?.("mirror",.014),n=null,o=!1,c=-1}function b(){w(),y(!1),l=r.pane=-1,a=-1,i=0,d=null,p=null,f=null,h=!1,m=!1}function k(P,z,S,L){if(!t.audible||!(P?t.levels.music:t.levels.effects)||t.voices.size>=16)return;let C=t.hall?.play(P?"bow":"depth",z,S,L);if(P&&C){if(v.size>=3){let A=v.values().next().value;A.setTargetAtTime(0,t.ctx.currentTime,.022),v.delete(A)}v.add(C)}}function M(P,z){if(!z)return r;let{foe:S,hero:L,boss:C,events:A,combat:T}=P,_=S.mind,D=T.clock;if(P.result||_.awake!==1||Za(_)||_.decision||_.verdict)return n&&!x(n)&&t.hall?.choke?.("mirror",.014),b(),r;let R=_.stage==="turn"&&d!=="turn",I=!!_.split&&!h||!!_.future&&!m;_.stage==="stunned"&&d!=="stunned"||R||I?(w(),t.hall?.choke?.(["cast","mirror"],.014)):(p&&_.cast!==p&&d==="cast"&&p.next<(p.hits?.length??1)||f==="launch"&&_.stage!=="airPursuit"&&_.stage!=="cast")&&t.hall?.choke?.("cast",.014);let j=e.matrixWorld.elements,B=_.transit;if(B)if(B!==n?(g(u,.016),u=null,n=B,o=!1,c=B.exit):B.stage==="through"&&o&&B.exit!==c&&(g(u,.014),u=null,o=!1,c=B.exit),B.stage==="through"&&!o&&B.progress>=.42){if(o=!0,c=B.exit,B.exit>=0&&!_.panes[B.exit]?.broken&&t.audible&&t.levels.effects&&t.voices.size<14){let F=dt(B.exit);u=t.hall?.play("pass",.12,1.04,.84*di(L,j,F),F)??null}}else(B.stage==="exit"||B.stage==="land")&&(g(u,.014),u=null);else if(n){let F=!x(n)||_.stage==="stunned"||_.stage==="turn"||!!_.split||!!_.future;y(F)}let O=(_.stage==="hunt"||_.stage==="stunned")&&_.phase<=1;if(O||(l=r.pane=-1),r.pane>=0&&(r.age+=z,r.age>=.46&&(r.pane=-1)),l>=0&&(s-=z)<=0&&(_.panes[l].broken||(r.pane=l,r.age=0,t.audible&&t.levels.effects&&t.voices.size<16&&t.play("morrow_step_return",.043,.78,!1,.92*di(L,j,dt(l)))),l=-1),O&&A.some(F=>F.kind==="footstep"&&F.actor===L)&&(l=Vi(_.panes,L,C,()=>!0),l>=0)){let F=dt(l);s=.063+2*Math.hypot(F.x-L.x,F.z-L.z)/343}(_.split||_.future||_.stage==="turn")&&w();let W=0,U=1,X,K=!1;for(let F of A)F.kind==="hurt"&&(!F.actor||F.actor===L)&&(K=!0);for(let F of A){if(F.kind==="parry"&&!F.actor?.rival){W=F.perfect?.21:.14,X=C;continue}if(F.kind==="morrow"){if((F.cue==="shatter"||F.cue==="perfectGap")&&w(),F.cue==="egress"&&(g(u,.014),u=null),F.cue==="resonate"||F.cue==="perfectCut"){let Z=F.pane,Y=F.site??(Z>=0?dt(Z):C),q=wk[(Math.max(0,Z)+F.note)%8],G=T.rules.tier==="hard"?.749:1;k(!0,F.cue==="perfectCut"?.095:.07,G*2**(q/12),.74*di(L,j,Y))}F.cue==="airReverse"||F.cue==="reversal"||F.cue==="turnback"?(W=.43,U=.88,X=C):!W&&(F.cue==="shatter"||F.cue==="caught"||F.cue==="slam")&&(W=F.cue==="slam"&&K?.19:.27,X=F.site??F,U=F.cue==="caught"?.71:1.13)}}return W&&(D-a>.16||W>i)&&(k(!1,W,U,.36*di(L,j,X)),a=D,i=W),d=_.stage,p=_.cast,f=_.airPursuit?.stage??null,h=!!_.split,m=!!_.future,r}return{update:M,reset:b}}var Uo={};for(let t of["easy","hard","nightmare"])Uo[t]=[1,2,3].map(e=>({src:"/app/motions/audio/morrow/"+t+"-"+e+".mp3",gain:.51}));var Ou={easy:[112,66,120],hard:[138,132,152],nightmare:[94,144,126]},bk=new Set(["toll","seal","commit","airReverse","perfectLock","turnback"]);function zk(t,e=globalThis){let r,a,i,l,s=!1,n=0,o,c,u,d;function p(x){if(x===l)return;let g=t.ctx.currentTime;r.gain.setTargetAtTime(x,g,x<l?.033:.23),l=x}function f(x=!1){a?.silence({rewind:x}),i=null,c?.restore(),d?.restore(),x&&(n=0)}function h(x,g,w){if(!t.audible||!t.levels.music||!e.Audio||!t.ctx?.createMediaElementSource||s)return i&&f();a||(r=t.ctx.createGain(),r.connect(t.music),o=t.ctx.createGain(),u=t.ctx.createGain(),u.connect(r),d=Wc(t.ctx,u.gain),o.connect(u),c=Wc(t.ctx,o.gain),a=Uu(e,t.ctx,o,()=>{s=!0,f()}));let y=Uo[x][g];g===2&&i===Uo[x][1]&&f(),i?p(w):(r.gain.cancelScheduledValues(0),r.gain.value=l=w),y!==i&&(i=y,a.select(y,g===1?60/Ou[x][0]:0))}function m(x,g){if(!g)return;let{tier:w,stage:y,active:b,t:k}=x;if(y==="miss"){(i||n)&&f(!0);return}let M=y==="rise"&&k>=.72;if(!b&&!M||y==="suspend"||y==="rise"&&!M||w==="nightmare"&&x.beat==="arrival")return i&&f();h(w,0,.94),y==="clash"&&t.levels.effects&&a?.active&&c.duck(.8,.18)}function v(x,g){if(!g)return;let{foe:w,combat:y,events:b}=x,k=w.mind,M=y.rules.tier;if(x.result||Za(k)||k.decision||k.verdict||k.awake!==1){i&&(c.restore(),d?.restore(),a.select(null),i=null);return}n=Math.max(0,n-g);for(let L of b)L.kind==="morrow"&&(L.cue==="shatter"||L.cue==="perfectGap")&&(n=60/Ou[M][k.targetPhase]),L.kind==="parry"&&t.levels.effects&&a?.active&&c.duck(.83,.13);let P=k.targetPhase===2&&k.phase<1.31,z=n||k.split||P?0:1,S=P?1:k.targetPhase;return h(M,S,z),!!i}return{approach:m,update:v,silence:f,speech(x){x?i&&a?.active&&d.duck(.53,x):d?.restore()},accent(x){i&&l&&a?.active&&t.levels.effects&&bk.has(x)&&c.duck(.77,.24)},reset(){f(!0),s=!1},dispose(){a?.dispose(),o?.disconnect(),u?.disconnect(),r?.disconnect()}}}var Jp=48,jc=`
  attribute vec4 basis, extent, clock;
  uniform float reduced;`,Bc=`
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
  }`,tf=Bc+ef+`
  uniform float reduced;
  float line(float d, float w) {
    float aa = clamp(.6*fwidth(d),.002,.06);
    return 1.-smoothstep(max(0.,w-aa),w+aa,abs(d));
  }
  float contact() {
    return step(0.,vClock.z)*(1.-smoothstep(0.,12.,vClock.z))*(1.-.8*reduced);
  }`,Mk=jc+Bc+`
  void main() {
    ${Qp}
    vLocal = position.xz*extent.xy;
    p += side*vLocal.x+basis.zw*vLocal.y;
    vWorld = vec3(p.x,${Ke+.013},p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,Pk=tf+`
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
    ${xe}
  }`,Sk=jc+Bc+`
  void main() {
    ${Qp}
    vLocal = position.xz*vec2(1.46,3.69);
    p += side*vLocal.x-basis.zw*.42;
    vWorld = vec3(p.x,vLocal.y,p.y);
    gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`,_k=tf+`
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
    ${xe}
  }`,Ck=jc+ef+`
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
  }`,Lk=`
  varying vec4 vLight;
  varying vec3 vWorld;
  void main() {
    if (vWorld.y < .006) discard;
    gl_FragColor = vLight;
    ${xe}
  }`;function to(t,e,r,a,i,l,s=1){let n=s>1,o=new _t,c=n?[-1,0,0,1,0,0,0,1,0,0,0,1,0,-1,0,0,0,-1]:[-1,0,0,-1,0,1,1,0,1,1,0,0];o.setAttribute("position",new ye(c,3)),o.setIndex(n?[0,3,2,0,4,3,0,5,4,0,2,5,1,2,3,1,3,4,1,4,5,1,5,2]:[0,1,2,2,3,0]);let[u,d,p]=["basis","extent","clock"].map(w=>{let y=new lt(new Float32Array(16),4,!1,s);return o.setAttribute(w,y.setUsage(gt)),y}),f=new Le({vertexShader:a,fragmentShader:i,uniforms:{reduced:l},transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0}),h=new Ae(o,f);h.name=e,h.frustumCulled=!1,h.renderOrder=r,t.add(h);let m=0;function v(w,y,b,k,M,P,z){let{x:S,z:L,width:C}=w.lane;u.setXYZW(m,S,L,y,b),d.setXYZW(m,C,k,w.broken?-1:w.trap?1:0,z),p.setXYZW(m,M-w.show,(M-w.lock)/Math.max(1,w.at-w.lock),P,M-w.until),m++}function x(){h.visible=!!m,o.instanceCount=m*s,m&&(u.needsUpdate=d.needsUpdate=p.needsUpdate=!0),m=0}function g(){h.removeFromParent(),f.dispose(),o.dispose()}return{add:v,flush:x,dispose:g}}function Ak(t){let e={value:0},r=to(t,"Morrow recall portals",20,Sk,_k,e),a=to(t,"Morrow recalled attacks",22,Mk,Pk,e),i=to(t,"Morrow recall splinters",23,Ck,Lk,e,Jp);function l(){r.flush(),a.flush(),i.flush()}function s(o,c){let u=o.foe.mind.perfect;if(!u||u.frame>=u.end)return l();e.value=c?1:0;let{frame:d,beats:p}=u,f=J.smoothstep;for(let h=p.length-1;h>=0;h--){let m=p[h],v=m.lane;if(!v||d<m.show||d>=m.until+34)continue;let x=v.endX-v.x,g=v.endZ-v.z,w=Math.hypot(x,g);if(w<.001)continue;let y=d-(m.broken?m.show:m.pulse??-100);if(!c&&y>=0&&y<(m.broken?34:26)&&i.add(m,x/w,g/w,w,d,y,1),m.broken||d>=m.until+12)continue;let b=f(d,m.show-1,m.show+7)*(1-f(d,m.until,m.until+12));a.add(m,x/w,g/w,w,d,y,b);let k=!1;for(let M=0;M<p.length;M++){let P=p[M],z=P.lane;h===M||!z||P.broken||d<P.show||d>P.until||(M<h||d>m.until)&&Math.hypot(v.x-z.x,v.z-z.z)<.28&&(k=!0)}k||r.add(m,x/w,g/w,w,d,y,b)}l()}function n(){r.dispose(),a.dispose(),i.dispose()}return l(),{update:s,reset:l,dispose:n}}var Tk=`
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
  }`,Rk=`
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
    ${xe}
  }`;function Fk(t,e){let r=new _t;r.setAttribute("position",new ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let a=new lt(new Float32Array(12),4).setUsage(gt);r.setAttribute("mark",a),r.instanceCount=3;let i={uTime:e.uTime,uTurn:e.uInversion,uRise:{value:0},uLock:{value:0},uClose:{value:0},uReduced:{value:0}},l=new Le({vertexShader:Tk,fragmentShader:Rk,uniforms:i,transparent:!0,depthWrite:!1,side:qe});l.forceSinglePass=!0;let s=new Ae(r,l);s.name="False Reflection eclipses",s.frustumCulled=!1,t.add(s);function n(){e.uShadow.value=0,s.visible=!1}function o(u,d,p){let f=d?.stage,h=d?.progress,m=e.uShadow;if(m.value=d?f==="vanish"?J.smoothstep(h,0,1):1:Math.max(0,m.value-u*2.7),s.visible=!!d&&f!=="vanish",!!s.visible){i.uReduced.value=p?1:0,i.uRise.value=f==="rise"?J.smoothstep(h,0,.88):1,i.uLock.value=f==="commit"?h:f==="strike"?1:0,i.uClose.value=f==="strike"?J.smoothstep(h,0,1):0;for(let v=0;v<3;v++){let{startX:x,startZ:g,yaw:w}=d.points[v];a.setXYZW(v,x,g,Math.sin(w),Math.cos(w))}a.needsUpdate=!0}}function c(){s.removeFromParent(),r.dispose(),l.dispose()}return n(),{update:o,reset:n,dispose:c}}var af=3,Zo=4,$u=af+Zo,rf=112,Xo=28,Ik=-2,Dk=-1,jk=0,Bk=1,qu={fracture:2,reversal:3,vanish:4},Ko=[.86,1.04,.62],Ek=`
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
      if (signal || kind == -2. || (!shatter && gl_VertexID >= ${6+6*Xo})) {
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
        float time = t*(kind == 3. ? ${Ko[1]} : ${Ko[0]});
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
  }`,Wk=`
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
    ${xe}
  }`;function Ok(){let t=new _t,e=vt(7408),r=[-1,0,-1,-1,0,1,1,0,1,1,0,1,1,0,-1,-1,0,-1],a=Array(18).fill(0),i=Array(24).fill(0);for(let l=0;l<rf;l++){let s=.04+1.84*(l*.618034%1),n=1-Math.min(1,Math.abs(s-1.4)*3),o=s<.89?.096:s>1.64?.11:.21+.15*n,c=l%2?.15:-.15,u=(e()*2-1)*o+(s<.89?c:0),d=(e()*2-1)*.16,p=e(),f=.036+.13*p*p,h=l*2.399963+e()*.51,m=e(),v=e(),x=[0,f,0],g=[-f*.5,0,0],w=[.16*f,-f*.8,.1*f],y=[.35*f,-.2*f,.28*f];r.push(...x,...g,...w,...x,...w,...y);for(let b=0;b<6;b++)i.push(h,m,v,.01+.99*p),a.push(u,s,d)}return t.setAttribute("position",new ye(r,3)),t.setAttribute("body",new ye(a,3)),t.setAttribute("chip",new ye(i,4)),t.setAttribute("mark",new lt(new Float32Array($u*4),4).setUsage(gt)),t.setAttribute("phase",new lt(new Float32Array($u*2),2).setUsage(gt)),t}function $k(t){let e=Ok(),{mark:r,phase:a}=e.attributes,i={uSky:{value:t.environment},uReduced:{value:0}},l=new Le({vertexShader:Ek,fragmentShader:Wk,uniforms:i,transparent:!0,depthWrite:!1,side:qe});l.forceSinglePass=!0;let s=new Ae(e,l);s.name="False Reflection glass",s.frustumCulled=!1,s.renderOrder=4,t.add(s);let n=new Float32Array(Zo*4),o;function c(){o=e.instanceCount=0,s.visible=!1}function u(f,h,m="fracture"){o===Zo&&(n.copyWithin(0,4),o--);let v=o++*4;n[v]=f,n[v+1]=h,n[v+2]=qu[m],n[v+3]=0}function d(f,h,m){if(!h&&!o)return c();let v=h?.stage,x=h?.progress??0,g=0,w=0;if(v==="vanish")r.setXYZW(g,h.origin.x,h.origin.z,0,Ik),a.setXY(g++,x,1);else if(h){let b=v==="rise",k=v==="strike"?1-J.smoothstep(x,.55,1):1;for(let M=0;M<af;M++){let{x:P,z,yaw:S}=h.points[M];r.setXYZW(g,P,z,S,b?Dk:M===h.real?Bk:jk),a.setXY(g++,b||v==="read"?x:1,h.points[M].spent?0:k)}b&&(w=Xo)}let y=0;for(let b=0;b<o*4;b+=4){let k=n[b+2],M=n[b+3]+f/Ko[k-2];if(M>=1)continue;let P=y++*4;n[P]=n[b],n[P+1]=n[b+1],n[P+2]=k,n[P+3]=M,r.setXYZW(g,n[P],n[P+1],0,k),a.setXY(g++,M,1),w=Math.max(w,k===qu.vanish?Xo:rf)}o=y,e.instanceCount=g,s.visible=g>0,s.visible&&(i.uReduced.value=m?1:0,e.setDrawRange(0,6+(m?0:6*w)),r.needsUpdate=a.needsUpdate=!0)}function p(){s.removeFromParent(),e.dispose(),l.dispose()}return c(),{update:d,burst:u,reset:c,dispose:p}}var qk=`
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
  }`,Gk=`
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
    ${xe}
  }`;function Yk(t){let e=new _t,r=new lt(new Float32Array(12),4).setUsage(gt),a=new lt(new Float32Array(9),3).setUsage(gt);e.setAttribute("position",new ye([-1,0,0,-1,0,1,1,0,1,1,0,0],3)),e.setIndex([0,1,2,2,3,0]),e.setAttribute("mark",r),e.setAttribute("extent",a);let i=new lt(new Float32Array(3),1).setUsage(gt);e.setAttribute("phantom",i),e.instanceCount=3;let l={uCommit:{value:0},uStrike:{value:0},uReduced:{value:0}},s=new Le({vertexShader:qk,fragmentShader:Gk,uniforms:l,transparent:!0,depthWrite:!1}),n=new Ae(e,s);n.name="False Reflection lanes",n.renderOrder=2,n.frustumCulled=!1,t.add(n);function o(){n.visible=!1}function c(d,p,f){let h=p?.stage==="strike";if(!h&&p?.stage!=="commit")return o();n.visible=!0,l.uCommit.value=h?1:p.progress,l.uStrike.value=h?p.progress:0,l.uReduced.value=f?1:0;for(let m=0;m<e.instanceCount;m++){let{startX:v,startZ:x,yaw:g,halfWidth:w,length:y,targetDistance:b}=p.points[m];r.setXYZW(m,v,x,Math.sin(g),Math.cos(g)),a.setXYZ(m,w,y,b),i.setX(m,+(m!==p.real))}r.needsUpdate=a.needsUpdate=i.needsUpdate=!0}function u(){n.removeFromParent(),e.dispose(),s.dispose()}return o(),{update:c,reset:o,dispose:u}}var M6=Zu.find(t=>t.id==="morrow").name,Nk=[...pf,"music_victory","hero_swing","hero_swing_heavy","dash","evade","block","parry","land","hit_boss","hit_boss_heavy","armor_ring","hit_hero","boss_swing","sk_spin","sk_skyfall","sk_trinity_charge","sk_trinity_split","sk_trinity_cut","sk_trinity_dive","sk_trinity_slam"];function Hk(t,e,r){let a,i,l,s=!1,n=!1;function o(){if(n||s||!t.audible||!t.levels.effects)return;a||(i=t.ctx.createGain(),l=t.ctx.createStereoPanner?.(),i.connect(l??t.effects),l?.connect(t.effects),a=Nu(t.ctx,i,t.voices,async x=>{let g=await t.sampleFile(x);return g&&(n=!0,t.clips?.set("morrow_step_return",[g])),g})),s=!0;let v=a.prepare("light");return Promise.resolve(v).finally(()=>{s=!1})}function c(v,x){if(!a||!t.audible||!t.levels.effects||t.voices.size>=22)return;let g=t.ctx.currentTime;i.gain.setTargetAtTime?i.gain.setTargetAtTime(v,g,.006):i.gain.value=v,l&&(l.pan.setTargetAtTime?l.pan.setTargetAtTime(x,g,.006):l.pan.value=x),a.play("light")}function u(v,x){let g=x.actor[x.foot]??x;r.step(g,!1);let w=g.x-v.x,y=g.z-v.z,b=Math.hypot(w,y),k=e.matrixWorld.elements;c(.68/(1+.026*b*b),.65*(w*k[0]+y*k[2])/Math.max(2.5,b))}let d=v=>c(.79,.84*Math.sign(v)*e.matrixWorld.elements[0]),p;function f(v){if(!v||v.done||v.time<v.timing.walkAt||v.time>=v.timing.cross)return;let x=(v.time-v.timing.turnAt)/1.0667,g=Math.floor((x-.2)*2);p!=null&&g>p&&c(.86/(1+v.distance*.125),g%2?-.1:.1),p=g}function h(){p=void 0,a?.reset()}function m(){h(),i?.disconnect(),l?.disconnect(),i=l=a=null,s=n=!1}return{prepare:o,step:u,answer:d,departure:f,reset:h,dispose:m}}function Uk(t){function e(o,c,u,d=0){t.audible&&t.levels.effects&&t.hall.play(o,c,u,d)}let r=vt(19507),a=0,i=0,l=!1;function s(){e("crack",.072,.91+.18*r(),.32*r()-.16)}function n(o,c){if(!o?.active){a=i=0,l=!1;return}if(c<=0||l)return;let{distance:u,stress:d,falling:p,cleared:f,onBridge:h}=o;if(p||h&&!f&&d>=1){l=!0,e("collapse",.19,.96);return}if(!h||f)return;d<.2&&(i=0);let m=d>=.78?2:d>=.48?1:0;m>i?(i=m,a=Math.max(a,u+.87),e("crack",m===1?.14:.2,m===1?.85:.67)):a===0?(a=u+.87,e("crack",.145,1)):u>=a&&(a=u+1.27+.65*r(),e("scatter",.05+.025*r(),.76+.44*r(),.66*r()-.33))}return{update:n,step:s}}function Es(t,e){return Math.atan2(e.x-t.x,t.z-e.z)}function Ws(t,e,r,a,i){let l=Math.hypot(e.x,e.z);if(l&&l+a>i){let s=Math.atan2(-e.x,e.z),n=(l**2+a**2-i**2)/(2*l*a),o=Math.acos(J.clamp(n,-1,1));r=s+J.clamp(Jo(s,r),-o,o)}t.x=e.x+a*Math.sin(r),t.z=e.z-a*Math.cos(r)}var Oi=1.9;function Zk(t,e,r,a,i,l){let s=a*4.7*Math.max(0,1.86-i),n={x:t.x+s*Math.sin(t.yaw),z:t.z+s*Math.cos(t.yaw)};Xu(n,l);let o=Jo(r,Es(t,e))<0?-1:1,c=r+o*.46,u={x:n.x+5*Math.sin(c),z:n.z-5*Math.cos(c)};if(Math.hypot(u.x,u.z)<=l)return u;let d=n.x*Math.cos(r)+n.z*Math.sin(r)>0?-1:1,p=r+d*.58,f=n.x*Math.sin(p)-n.z*Math.cos(p),h=n.x*Math.cos(p)+n.z*Math.sin(p),m=Math.sqrt(Math.max(0,l**2-h**2))-f;return Ws(u,n,p,J.clamp(m,Oi,5),l),u}function Xk(t,e,r){let a={x:0,y:0,z:0,yaw:0,opacity:0},i=0,l=null,s=null;function n(d){i=d?.appearance??0,s=d?.previous??null,l=d?.landing?{...d.landing}:null,d&&Object.assign(a,d.image)}function o(){return{appearance:i,previous:s,landing:l&&{...l},image:{...a}}}function c(d,p){let f=1.95*(1-2*J.smoothstep(e.x,5,9));a.x=e.x+d+f,a.z=-e.z-p,a.yaw=Math.PI-e.yaw,Xu(a,t)}function u(d,p,f,h,m,v){let x=J.smoothstep(p,1.29,1.49);if(!x&&!l&&!d&&s!==null)return a.opacity=i,a;let g=a.x,w=a.z,y=x===1&&!l||!x&&l,b=s!==null&&d>0&&!y&&(!x||v);(x<1||!l)&&c(f,h),x?(l??=Zk(e,a,r.yaw,v?0:m,p,t),a.x=J.lerp(a.x,l.x,x),a.z=J.lerp(a.z,l.z,x)):l=null;let k=Oc(e,a),M=Es(e,a),P=Jo(s??M,M),z=(v?4.75:8.5)*d;if(b&&Math.abs(P)>z?Ws(a,e,s+Math.sign(P)*z,Math.max(Oi,k*Math.cos(P)),t):k<Oi&&Ws(a,e,M,Oi,t),b&&!x){let S=Math.hypot(a.x-g,a.z-w),L=d*11;S>L&&(a.x=J.lerp(g,a.x,L/S),a.z=J.lerp(w,a.z,L/S),Oc(e,a)<Oi&&Ws(a,e,Es(e,a),Oi,t))}return s=Es(e,a),x&&(a.yaw=ff(a,e)),x===1&&(l.x=a.x,l.z=a.z),i=Math.min(1,Math.max(i+d*2,(12.5-e.z)/2)),a.opacity=i,a}return{update:u,reset:n,snapshot:o,image:a}}var Kk={floor:[0,3.15,10.6,0,2.57,-6],bridge:[0,2.55,34,0,3,0],overlook:[9,15,19,0,1,0],wide:[15.3,7.3,15.3,0,2.2,0],reverse:[0,4,-11,0,2.7,9]},as=12.06,Xi=1.87,Gu=Math.sqrt(as*as-Xi*Xi);function Vk(t,e,r){let a=t.x+e,i=t.z+r;if(i>=Gu&&(Math.abs(a)<=Xi||t.z>=Gu&&Math.abs(t.x)<=Xi))t.x=J.clamp(a,-Xi,Xi),t.z=Math.min(i,aa-.6);else{let l=as/Math.max(Math.hypot(a,i),as);t.x=a*l,t.z=i*l}}function Jk(t){let e,r,a,i,l,s;function n(d){let[p,f,h,m,v,x]=Kk[d];i=m,l=v,s=x,e=Math.atan2(p-m,h-x),a=Math.hypot(p-m,f-v,h-x),r=Math.asin((f-v)/a),t.view?.enabled&&t.clearViewOffset(),t.fov=d==="wide"?68:54,t.updateProjectionMatrix()}function o(d,p){e-=.0052*d,r=J.clamp(r+.0045*p,-.06,1.47)}function c(d){a=J.clamp(a*Math.exp(.00125*d),2.65,36)}function u(){let d=Math.sin(e),p=Math.cos(e),f=a*Math.cos(r),h=Math.max(.4,l+a*Math.sin(r));if(h<19){let m=J.smoothstep(p,.91,.982),v=Math.max(m,J.smoothstep(h,15,19)),x=J.lerp(22.3,46,v),g=i*d+s*p,w=i*p-s*d;f=Math.min(f,Math.sqrt(x*x-w*w)-g)}t.position.set(i+f*d,h,s+f*p),t.lookAt(i,l,s),t.updateMatrixWorld()}return{select:n,orbit:o,zoom:c,update:u,snapshot:()=>({angle:e,pitch:r,distance:a}),restore(d){({angle:e,pitch:r,distance:a}=d)}}}var Sl=13.2,Yu=aa+13,Qk={x:0,z:0};function e6(t,e=!0){let r=Jk(t.camera),a={x:0,y:0,z:34,yaw:Math.PI},i=Xk(as,a,t.look),l={x:0,y:0,z:0},s={x:0,y:0,z:0};function n(z){let S=z.x-a.x,L=z.z-a.z,C=Math.hypot(S,L),A=Math.min(.54,1.66/Math.max(.01,C));return s.x=z.x+L*A,s.z=z.z-S*A,s}let o={hero:a,boss:l,lock:null,events:[],visualTime:0},c,u,d=0,p=0,f=!1,h=1,m=Sl;t.arenaLimit=Yu;function v(z,S,L=!1){if(c=z,u=null,c!=="walk")return r.select(z);delete a.fallTime,Object.assign(a,{x:0,y:0,z:34,yaw:Math.PI},S),e&&(u=vx(a.z)),ro(t.look),L?(t.kick=t.velocity=t.pull=t.trinity=t.offset=t.pitch=0,t.locked=!1,h=0,m=Math.max(Sl,(t.boom??t.look.distance)+Math.hypot(a.x,a.z)+.5)):(t.reset(),t.look.yaw=Math.PI-a.yaw,h=1,m=Sl),i.reset(),o.boss=l,o.lock=null,o.events=[],o.charging=!1,d=p=0,f=!1}function x(z,S){c==="walk"?hf(t.look,z,S):r.orbit(z,S)}function g(z){c==="walk"?t.dolly(z):r.zoom(z)}function w(z,S=Qk,L=4.45,C=0){if(c!=="walk")return r.update(),{player:null,image:null};let A=0;if(!u?.falling&&(S.x||S.z)){if(z){let{x:D,z:R}=a,I=S.x*z*L,j=S.z*z*L;u&&!u.cleared?(a.x+=I,a.z+=j):(Vk(a,I,j),u?.cleared&&(a.z=Math.min(a.z,ft))),a.yaw=Math.atan2(S.x,S.z);let B=Math.hypot(a.x-D,a.z-R);A=B/z;let O=1-Math.min(1,.38*B/Math.max(.001,Math.hypot(d,p)));d*=O,p*=O,f=B>1e-4}}else if(f&&!u?.falling){let D=.48*Math.sin(a.yaw),R=.48*Math.cos(a.yaw),I=Math.min(1,z*1.48/Math.max(.001,Math.hypot(D-d,R-p)));d=J.lerp(d,D,I),p=J.lerp(p,R,I)}u&&A0(u,a,z)&&v("walk");let T=a.z<=ft?i.update(z,C,d,p,A,!!o.lock):null;o.visualTime+=z,o.boss=T??l;let _=S.target==="lock"?!o.lock:!!o.lock;return o.lock=T&&_?n(T):null,t.arenaLimit=Yu,t.follow(o,z),T&&(T.opacity*=t.bossVisibility(a,T)),{player:a,image:T}}let y={x:0,y:0,z:0};function b(z,S,L,C){let{stage:A,progress:T,entry:_,exit:D,reversed:R}=z,{smoothstep:I,lerp:j}=J,B=A==="rush",O=A==="through",W=A==="recover",U=A==="launch",X=Math.hypot(a.x-z.mark.x,a.z-z.mark.z),K=(B||A==="miss"?1-I(X,.6,1.75):1)*(A==="windup"?0:B?I(T,.08,.84):A==="miss"?1-I(T,0,.84):W?1-I(T,0,.78):1);if(!K)return;let F=U?I(T,0,.63):O||A==="exit"||W?1:0,Z=z.mark,Y=!R&&(A==="exit"||W)?W?1-I(T,.36,.84):I(T,.38,1):0,q=O?J.clamp((T-.12)*1.32,0,1):0,G=4*q*(1-q),V=R?A==="exit"?1-I(T,0,1):W?0:1:1,se=K*V,re=O?{x:j(_.x,D.x,q),z:j(_.z,D.z,q),y:1+G*3.15}:B||A==="miss"?a:Z,H=.36*(1-F);y.x=j(a.x,j(re.x,S.x,H),se),y.z=j(a.z,j(re.z,S.z,H),se),y.y=j(a.y,re.y,se)-.68*Y,o.hero=y;let te=z.yaw+Math.PI+1.22,ve=_.yaw+Math.PI,Pe=D.yaw+Math.PI,Q=fe=>Math.atan2(Math.sin(fe),Math.cos(fe)),ne=U?0:O?q:1,ke=te+F*j(Q(ve-te)*.64,Q(Pe-te)*.62,ne),Re=o.lock?Math.atan2(s.x-a.x,s.z-a.z):Math.PI-t.look.yaw,Te=Re+Q(ke-Re)*K;s.x=y.x+6*Math.sin(Te),s.z=y.z+6*Math.cos(Te),o.lock=o.boss=s;let Ee=t.camera.aspect<1.05?1.12:1;t.look.distance=j(L,Ee*(4.3+2.3*F+2.6*G+(1-V)*3),K),t.look.pitch=j(C,.08+.09*F,.92*K)}function k(z,S,L=!1,C){let{hero:A,unit:T,boss:_,foe:D}=z,{stage:R,locked:I,split:j,transit:B,execution:O,future:W}=D.mind;if(Object.assign(a,{x:A.x,y:A.y,z:A.z,yaw:A.yaw}),A0(u,a,S),o.boss=_,o.charging=z.charging,o.visualTime+=S,o.events=z.events,C&&!C.done)return(C.tier?Cv:gv)(C,z,t,o,y,S),o.hero=a,{player:a,image:_};C&&(A.opacity=1),o.lock=T.locked||R==="turn"&&I||R==="step"||R==="awaken"?n(_):null,D.mind.rehearsal&&!z.combat.state.frame&&o.lock&&(t.look.yaw=Math.atan2(o.lock.x-a.x,a.z-o.lock.z));let U=D.mind.decision;if(U?.locked&&U.stage==="return"&&(o.lock=n(_)),B?.locked&&!D.present){let H=dt(B.entry),te=dt(B.exit),ve=B.stage==="enter"?0:B.stage==="exit"?1:J.smoothstep(B.progress,0,.86),Pe=Math.atan2(H.x-a.x,H.z-a.z),Q=Math.atan2(te.x-a.x,te.z-a.z)-Pe,ne=Pe+Math.atan2(Math.sin(Q),Math.cos(Q))*ve;s.x=a.x+7*Math.sin(ne),s.z=a.z+7*Math.cos(ne),o.boss=o.lock=s}if(j){let H=j.yaw+J.clamp(.225*t.camera.aspect,.145,.225);s.x=a.x+5*Math.sin(H),s.z=a.z+5*Math.cos(H),o.boss=o.lock=s}let{distance:X,pitch:K}=t.look,F=Za(D.mind)?D.mind.final:null;if(F&&!o.charging&&!z.result){let H=J.smoothstep(D.clock-F.start,0,1.52),te=t.camera.aspect<1?.28:.227;y.x=a.x,y.z=a.z,y.y=a.y-Math.min(1.96,te*X)*H,o.hero=y,L||(t.look.pitch=J.lerp(K,Math.max(K,.29),H))}if(O&&T.locked&&!L&&b(O,_,X,K),B&&!L&&B.locked){let H=B.stage==="run"?J.smoothstep(B.progress,0,.88):B.stage==="land"?1-J.smoothstep(B.progress,.13,1):1;t.look.pitch=J.lerp(K,.15,H),t.look.distance=J.lerp(X,Math.max(4.3,X-.9),H)}if(j){let H=t.camera.aspect,te=Math.max(8.15,(H<1?6.92:9.85)/H),ve=j.stage==="vanish"?J.smoothstep(j.progress,0,.86):1;y.x=a.x,y.z=a.z,y.y=a.y-.35*(1-ve),o.hero=y;let Pe=j.stage==="strike"?J.smoothstep(j.progress,.35,1):0;t.look.distance=J.lerp(X,Math.max(X,te),ve*(1-Pe*.46)),t.look.pitch=J.lerp(K,J.clamp(K,.34,.47),ve*(1-Pe))}let Z=D.mind.perfect;if(Z){let{frame:H,end:te,yaw:ve}=Z,Pe=J.smoothstep(H,0,36)*(1-J.smoothstep(H,te-28,te)),Q=Math.max(1,.99/t.camera.aspect);if(t.look.distance=J.lerp(X,Math.max(X,Q*(L?12.9:11.5)),Pe),t.look.pitch=J.lerp(K,L?.58:.47,Pe),Z.locked){let ne=Math.atan2(_.x-a.x,_.z-a.z)-ve,ke=ve+Math.atan2(Math.sin(ne),Math.cos(ne))*J.smoothstep(H,te-28,te);s.x=a.x+6*Math.sin(ke),s.z=a.z+6*Math.cos(ke),o.lock=s}}let Y=D.mind.aerial;if(Y){let{frame:H,land:te,origin:ve,right:Pe}=Y,Q=J.smoothstep(H,0,42),ne=J.smoothstep(H,te+14,te+90),ke=Q*(1-ne),Re=L?1:Y.gravity?J.smoothstep(H,Y.strike-5,te-3):J.smoothstep(H,Y.strike-19,Y.burnAt+8),Te=L?0:.42*(1-Re),Ee=Math.max(1,.88/t.camera.aspect),fe=Math.atan2(Pe.z,Pe.x);if(y.x=J.lerp(a.x,ve.x+.24*(a.x-ve.x)+Te*Pe.z,ke),y.z=J.lerp(a.z,ve.z+.24*(a.z-ve.z)-Te*Pe.x,ke),y.y=J.lerp(a.y,a.y*(1-.6*Re)-1.34-.61*Re,ke),o.hero=y,I){let _e=Math.atan2(s.x-a.x,a.z-s.z),je=fe+Math.atan2(Math.sin(_e-fe),Math.cos(_e-fe))*ne;s.x=y.x+6*Math.sin(je),s.z=y.z-6*Math.cos(je),o.lock=s}let we=Ee*(L?16.6:I?9.6+3.65*Re:14.6);if(t.look.distance=J.lerp(X,Math.max(X,we),ke),t.look.pitch=J.lerp(K,L?.74:.28+.56*Re,ke),!Y.gravity&&!L){let _e=J.smoothstep(H,Y.draw,Y.lock)*(1-J.smoothstep(H,Y.strike-9,Y.strike+16)),je=J.smoothstep(H,Y.burnAt-9,Y.burnAt+33)*(1-J.smoothstep(H,te-50,te)),$=Math.max(0,1-Math.abs(H-Y.dive-4)/16);Y.nightmare?(t.look.distance+=Ee*(4.8*je+1.35*$),t.look.pitch+=.17*je):(t.look.distance+=Ee*($-1.05*_e),t.look.pitch-=.135*_e)}if(Y.gravity&&!L){y.y-=ke*(.8-.6*Re);let _e=J.smoothstep(H,Y.launch,Y.strike),je=fe-.82+.48*_e+.52*Re,$=I?Math.atan2(_.x-a.x,a.z-_.z):t.look.yaw,ue=je+ne*Math.atan2(Math.sin($-je),Math.cos($-je));s.x=y.x+6*Math.sin(ue),s.z=y.z-6*Math.cos(ue),o.lock=s;let N=Math.max(0,1-Math.abs(H-te-4)/13);t.look.distance=J.lerp(X,Ee*(9.1-2.1*_e+4*Re+1.3*N),ke),t.look.pitch=J.lerp(K,.22-.25*_e+.64*Re,ke)}}let q=D.mind.blades;if(q){let H=J.smoothstep(q.time,0,.61)*(1-J.smoothstep(q.time,q.end-.5,q.end));y.x=a.x,y.z=a.z,y.y=a.y-1.44*H,o.hero=y;let te=q.theft&&!q.theft.broken?(t.camera.aspect<1.1?16.2:16.6)+(q.theft.radius-4.35)*2:t.camera.aspect<1.1?10.3:9.6;t.look.distance=J.lerp(X,Math.max(te,X),H),L||(t.look.pitch=J.lerp(K,Math.max(K,.66),H))}if(W){let H=L?1:W.strength,te=t.camera.aspect,ve=te<1?Math.max(17.8,17/te):25.4,Pe=te<1?ve*.23:4.3,Q=t.look.yaw;y.x=J.lerp(a.x,-Math.sin(Q)*Pe,H),y.z=J.lerp(a.z,Math.cos(Q)*Pe,H),y.y=J.lerp(a.y,0,H),o.hero=y,o.lock=null,t.look.distance=J.lerp(X,ve,H),t.look.pitch=J.lerp(K,1.19,H)}h<1&&(h=Math.min(1,h+(S>0?S/.45:0)));let G=J.smoothstep(h,0,1),V=o.lock&&o.hero===a&&!j&&!Z&&!F&&!B&&!z.result&&!o.charging;if(V){let H=J.clamp(Math.max(0,_.y)-a.y,-5,5);y.x=a.x,y.z=a.z,y.y=a.y+.45*H-.35,o.hero=y,t.look.pitch=J.lerp(K,J.clamp(K,.1,.53),G),t.look.distance=Math.max(X,5.5+Math.abs(H)*.85)}let se=t.arenaLimit,re=W||j||Z||Y||q?28:V?Math.max(Sl,Math.hypot(a.x,a.z)+5.8):Sl;return t.arenaLimit=Math.max(re,J.lerp(m,re,G)),t.follow(o,S),t.arenaLimit=se,o.hero=a,t.look.distance=X,t.look.pitch=K,_.opacity=C?0:j?1:D.opacity*t.bossVisibility(a,_),{player:a,image:_}}function M(){return c!=="walk"?{mode:c,...r.snapshot()}:{mode:c,player:{...a},look:{...t.look},boom:t.boom,driftX:d,driftZ:p,moving:f,echo:i.snapshot(),locked:!!o.lock,crossing:u&&{...u,release:u.release.slice()}}}function P(z){if(z?.mode===c){if(c!=="walk")return r.restore(z);Object.assign(a,z.player),i.reset(z.echo),o.lock=z.locked?n(i.image):null,e&&z.crossing&&(u={...z.crossing,release:z.crossing.release.slice()}),z.look&&(Object.assign(t.look,z.look),t.boom=z.boom),{driftX:d,driftZ:p,moving:f}=z}}return{select:v,orbit:x,zoom:g,step:w,follow:k,player:a,snapshot:M,restore:P,get crossing(){return u},center:()=>t.center(a,o.boss===l||o.boss===s?o.boss:n(o.boss))}}var lf=Zu.find(t=>t.id==="morrow")?.name??"Morrow, the Mirror Knight",t6=[.35,.7],a6=Object.freeze([]),r6={step(){}},i6={parry:"格挡反击",shatter:"击碎",caught:"抓住了！",evade:"闪避",adapt:"已适应",adaptFailed:"被戏弄",bluffBreak:"Bluff Broken",signatureOpen:"Opening",conditionTrap:"Trap",arenaTrap:"Cornered",respect:"Respect"},l6=`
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
`;function ao(t){return t?t.shadow<=512||!t.bloom?"low":t.shadow<=1024?"medium":"high":"high"}function Ps(t,e){if(!e)return;let r=e.weapon??t.weapon,a=t.loadout?.slots?.get(r)?.skills?.get(e.id);return a?e.id==="ult"&&e.secondary?mf(r,e.secondary).name:e.air?vf({...a,weapon:r})?.name??a.name:a.name:e.name}function s6(t,e=0,r=null){let a=r??{message:"",expires:0,attackCue:"斩击"},{foe:i,combat:l}=t,s=i.mind,n=i.clock-s.since;a.expires=Math.max(0,(a.expires??0)-e);for(let _ of t.events??[]){let D=_.kind==="parry"&&_.perfect?"Perfect Parry":i6[_.cue??_.kind];D&&(a.message=D,a.expires=.55)}let o=s.warning?.kind,c=Ps(t,s.cast?.move),u=c?" · "+c:"",d=o==="execution"?"镜影处决":o==="predict"?"预判"+u:o==="copy"?"Echo"+u:o==="counter"?"Riposte":o==="strike"?"斩击":"",p=s.future,f=p&&`${p.index+1}/${p.steps.length}`,h=p?p.stage==="lift"?"碎裂未来":p.stage==="preview"?"Vision · "+f:p.stage==="rewind"?"Rewind":p.stage==="fall"?"击碎":p.stage==="restore"?"Inversion":p.stage==="break"?"长按":"Cross · "+f:"",m,v;if(s.split?.stage==="strike"&&(v=s.split.progress),s.blades){let{time:_,lanes:D,theft:R,echo:I}=s.blades,j=D.find(O=>!O.broken&&_<O.at),B=R&&!R.broken&&_<R.until;if(j&&(!B||_>=R.lock)){m="交锋之刃";let O=j===D[0]?0:D[0].at;v=(_-O)/Math.max(1e-6,j.at-O)}else if(B){let O=Ps(t,R.move);m="Stolen Ultimate"+(O?" · "+O:""),v=Math.min(1,_/Math.max(1e-6,R.at))}else I&&!I.broken&&_<I.at&&(m="Echo · "+Ps(t,I.move),v=_/Math.max(1e-6,I.at))}let x;if(s.stage==="record"){let _=l?.state?.frame??0;x=_>=Us?"Record · Strike":"Record",v=Math.min(1,_/Us)}else if(s.perfect){let{frame:_,beats:D}=s.perfect,R=D.find(j=>_<=j.until),I=!R||_<R.show?"":R.broken?"击碎":R.trap?"莫罗":Ps(t,R.move);x="完美反射"+(I?" · "+I:""),R&&(v=J.clamp((_-R.show)/Math.max(1e-6,R.at-R.show),0,1))}else i.clock<s.openUntil&&s.stage==="hunt"&&(x="Opening",v=J.clamp((s.openUntil-i.clock)/Math.max(1e-6,s.openUntil-s.since),0,1));let g=s.aerial,w;if(g){let{frame:_,draw:D,lock:R,strike:I,land:j}=g;if(g.gravity)w=g.escapedAt?"闪避":_<R?"Inversion":_<I?"Escape":g.missed?"击碎":"Slam",v=J.clamp((_-R)/(I-R),0,1);else if(_<D)w="Inversion";else if(_<I){let B=le(t.unit,g.mark)>g.mark.radius;w=_<R?"Aerial duel":B?"闪避":g.contact?"反击":a.attackCue||"斩击",v=(_-D)/Math.max(1e-6,I-D)}else if(_<j){let B=(!g.nightmare||_>=g.burnAt)&&g.pads.some((O,W)=>W!==g.burned&&le(t.unit,O)<=O.radius);w=g.reversed&&_<g.burnAt?"逆转":B?"长按":"Landing",v=(_-I)/Math.max(1e-6,j-I)}else _<j+30?w=g.missed?"击碎":"Landing":w="Inversion"}let y=s.execution,b=l?.permits?_=>l.permits(t.unit,_):()=>!0,k=y?.stage==="recover"&&!y.reversed&&!y.rise&&(y.dodge||b("roll")||b("dash")),M=s.stage==="turn"&&n<2.4,P=M?s.targetPhase===2?"Inversion":"Memory":"",z="";if(s.decision){let _=s.decision.stage;_==="opening"?(z="Final Trial · Strike",v=J.clamp((s.openUntil-i.clock)/2.65,0,1)):_==="challenge"?z=d?"Survive · "+d:"Final Trial · Survive":z="Final Trial"}let S=i.poiseLimit>0?i.stun>0?1:i.poise:i.poise>0?i.poise:null,L=i.stun>0?"Staggered":"",C=s.targetPhase+1,A=s.split?"虚影反射":z||x||w||m||h||(k?"Recovery Roll":P)||d||(a.expires>0?a.message:L),T=z||x||w||m||p||s.execution?.perfect||s.split||o==="predict"||o==="execution"||M||!d&&a.expires>0?"#ffda8e":"#c6f3ff";return{name:lf,marks:t6,phase:C,health:t.boss.hp,stagger:S,tag:s.decision?"Final Trial":"阶段 "+C,cast:A,cue:T,progress:v??p?.progress??s.warning?.progress??null,disabled:l?.permits?_=>!l.permits(t.unit,_):void 0}}function n6(t,e,r){if(!r?.Audio||!t?.createMediaElementSource)return;let a=t.createGain();a.connect(e);let i=Uu(r,t,a,o),l=new Map;for(let[c,u]of Object.entries(xf))l.set(c,{...u,onEnded:o});let s=!1,n=null;function o(){let c=n;n=null,c?.()}return{handles:c=>c==="music_combat"||c==="music_rage"||c==="music_victory",get starting(){return i.starting},get ending(){return!!n},select(){},duck(){},phase(){},finish(c,u){if(s)return;s=!0;let d=l.get(c?"victory":"defeat");i.select(null),d&&(n=u,i.select(d))},reset(){s=!1,n=null,i.silence({rewind:!0})},silence(){i.silence(),o()},dispose(){n=null,i.dispose(),a.disconnect()}}}var o6=class extends gf{stopShots(){super.stopShots(),this.hall?.reset()}};function c6(t){return new o6({effectMix:wf,signals:hk,smoothLevels:!0,fighterVoice:yf[t]?.voice,preload:Nk,floor:"light",loadLoops:!1,attackVoices:!1,phaseVoice:!1,createMusic:n6})}function u6(t,e){if(typeof document>"u")return{update(){},reset(){},relabel(){},controllerChanged(){},dispose(){}};let r=document.getElementById?.("hud");if(!r)return{update(){},reset(){},relabel(){},controllerChanged(){},dispose(){}};let a=document.getElementById("frame")??r,i=null;document.head&&(i=document.createElement("style"),i.dataset.morrowHud="",i.textContent=l6,document.head.append(i));let l=document.createElement("div");l.className="morrow-lanes",l.setAttribute("role","group"),l.setAttribute("aria-label","格挡反击"),l.hidden=!0;let s=["Left","Center","Right"].map(y=>{let b=document.createElement("kbd");return b.setAttribute("aria-label",y),l.append(b),b});a.append(l);let n=document.createElement("div");n.className="morrow-caption",n.setAttribute("aria-live","polite"),r.append(n);let o=document.createElement("button");o.type="button",o.className="bridge-prompt",o.hidden=!0,o.setAttribute("aria-live","polite"),o.append(document.createElement("kbd"),document.createElement("span"));let c=document.getElementById("dock")??r,u=t,d=null,p=null,f=(y,b)=>{y.textContent!==b&&(y.textContent=b)};function h(){let y=M=>pi(u,M)[0],b=d?p?.labelFor("attack",d):pi(u,"attack").join(" / ");e.attackCue=b?"Strike · "+b:"斩击";let k=(d?p?.labelFor("guard",d):y("guard"))||"防御";f(s[0],(d?"←":y("left")||"Left")+" + "+k),f(s[1],k),f(s[2],(d?"→":y("right")||"Right")+" + "+k)}function m(y=u){u=y,h()}function v(y,b){d=y||null,p=b||null,h()}function x(){l.hidden=!0,l.classList.remove("closing","striking");for(let y of s)y.classList.remove("chosen");o.hidden=!0,n.dataset.skip="",f(n,"")}function g(y,b="",k="",M=null){M&&o.parentNode!==c&&c.append(o),fm(o,M);let{foe:P,combat:z}=y,S=P.mind,L=!!S.split&&!z.result;if(l.hidden=!L,L){l.classList.toggle("closing",S.split.stage==="commit"||S.split.stage==="strike");let{stage:C,frame:A,times:T}=S.split,_=T.strike-A-1;l.classList.toggle("striking",C==="strike"&&_*z.tick<=z.rules.parryWindow);let D=y.unit.action;for(let[R,I]of s.entries())I.classList.toggle("chosen",D?.id==="guard"&&D.lane===R)}n.dataset.skip!==k&&(n.dataset.skip=k),f(n,b)}function w(){l.remove(),o.remove(),n.remove(),i?.remove()}return h(),x(),{update:g,reset:x,relabel:m,controllerChanged:v,dispose:w}}async function d6(t,{assets:e,graphics:r,rig:a,battle:i,library:l,body:s,accents:n,weaponFX:o,primary:c,secondary:u,audio:d,fractureAudio:p,route:f}){let h=new Ch({canvas:t,antialias:!0,powerPreference:"high-performance"});h.toneMapping=Lh,h.toneMappingExposure=1.07,h.debug.onShaderError=(q,G,V,se)=>{throw new Error([q.getProgramInfoLog(G),q.getShaderInfoLog(V),q.getShaderInfoLog(se)].filter(Boolean).join(" "))};let m=new dd,v=a.camera,x=!!a.reduced,g=e6(a,!0),w,y;function b(q){q?.tier&&!q.done&&(w??=Yv(m)),w?.update(q)}let k,M,P,z,S,L,C,A,T,_,D,R,I,j,B,O=null,W=null,U=null,X=[],K=()=>k?.restoreReflections?.();function F(){t.removeEventListener("webglcontextrestored",K),M?.dispose?.(),w?.dispose(),y?.dispose(),D?.dispose?.(),R?.dispose?.(),I?.dispose?.(),j?.dispose?.(),z?.dispose?.(),S?.reset?.(),S?.dispose?.(),L?.dispose?.(),C?.dispose?.(),A?.dispose?.(),T?.dispose?.(),_?.dispose?.(),P?.dispose?.(),k?.dispose?.()}function Z(q){return q?(M?.setPixelLimit(q.pixels),k?.setQuality?.(ao(q)),!0):!1}try{r.connect(h),k=qg(m,h,!0,{quality:ao(r.tier)}),t.addEventListener("webglcontextrestored",K),M=kf(t,v,h,{setSize(){}},r.tier.pixels),Z(r.tier),M.sync(),f.journey.tier==="nightmare"&&k.prepareNightmare(v),P=await Y2(m,(q,G)=>{f.journey&&(d.footstep(),f.journey.plant?.(G),k.steps?.step(G,!1),p.step())},!0,{primary:c,secondary:u,library:l,body:s,renderer:h,outfit:J2,wardrobe:()=>U2(h,e,c,f.journey.tier,l,u),dressReflection:f.journey.tier!=="easy"}),z=h5(m,k.cracks),S=Fk(m,k.uniforms),L=$k(m),C=Yk(m),A=c4(m),T=f3(m),_=Ak(m),D=D3(m,k.uniforms),R=m4(m),B=Vu(c,u),I=Af(m,n,{weaponFX:o}),g.select("walk",{x:i.hero.x,z:i.hero.z,yaw:i.hero.yaw},!1)}catch(q){throw F(),r.renderer&&r.dispose(),h.dispose(),q}function Y(q,G,V){let{hero:se}=q,re=G.fragment?q.copies[0]:q.boss;O&&O!==re&&(O.aimPoint=null,j?.clear()),O=re;let H=G.blades?.theft,te=H?.broken?null:H??G.cast,ve=B&&H&&!H.broken&&!H.move.technique&&H.index>=H.delay&&{t:(H.index-H.delay+1)*q.combat.tick,aerial:H.move.air,center:H,angle:Math.atan2(re.z-H.z,re.x-H.x)};if(!H&&G.stage!=="cast"||!te?.move.frames||te.index<te.delay||!ve&&!re.previewClip?.effect){re.aimPoint&&(re.aimPoint=null,j?.clear());return}if(B&&B.update({trinity:ve||null,hero:re,events:X,visualTime:q.visualTime,weapon:re.weapon}),j??=B?.weaponFX(m)??oh(m),!re.aimPoint)if(H)re.aimPoint={x:H.x,y:0,z:H.z};else{let Pe=te.hits.at(-1).reach,Q=Math.min(Pe,Math.hypot(se.x-re.x,se.z-re.z)),ne=G.fragment??re,ke=G.fragment?.travel??Q;re.aimPoint={x:ne.x+Math.sin(ne.yaw)*ke,y:0,z:ne.z+Math.cos(ne.yaw)*ke}}j.draw(re,v,x,null,null,X,V)}return{renderer:h,scene:m,camera:v,backend:void 0,steps:k.steps,figures:P,enter(q){g.select("walk",q,!0),y?.(null,x),b(null)},travel(q){let G=f.journey;f.follow(q),P.journey(G,q,f.opening),k.finalDuel(0,x,null,0),k.update(x?0:G.clock,0,0,G.player,void 0,q,!0,null,x,G),G.tier==="hard"&&(y??=Vv(m,d)),y?.(G,x),b(f.opening),k.reflect?.(h,v),h.render(m,v)},setReply(q){U=q},readTargets(){let q=r.tier;return{renderer:"webgl2",width:t.width,height:t.height,hdr:!1,samples:0,fxaa:!1,bloom:!1,quality:ao(q)}},applyTier:Z,sync(){let q=r.sample();q&&Z(q);let G=M.sync();return G&&r.reset(),G||!!q},async prepare(){h.compileAsync&&await h.compileAsync(m,v)},reset(q){b(null),k.resetPanes(),f.journey.tier==="nightmare"&&k.prepareNightmare(v),k.steps?.reset(),z.reset(),S.reset(),L.reset(),W=null,C.reset(),A.reset(),T.reset(),_.reset(),D.reset(),R.reset(),I.reset(),j?.clear(),O=null,U=null,g.select("walk",{x:q.hero.x,z:q.hero.z,yaw:q.hero.yaw},!1)},render(q,G,V,se){let re=q.foe.mind,H=x?re.targetPhase:re.phase;se||(q.boss.opacity=re.split?1:q.foe.opacity*a.bossVisibility(q.hero,q.boss));let te=P.fight(q,G,H,v,x,se),{player:ve,image:Pe}=g.follow(q,G,x,se);q.placeGuards(),D.update(q,G,x),R.update(q,G,x);let Q=!q.result&&re.arena?.decoy;Q&&Q.tell==="fracture"&&W!==Q&&(W=Q,L.burst(Q.x,Q.z,"fracture"));let{hero:ne,events:ke}=q;for(let Re of ke){let{kind:Te,x:Ee,z:fe,cue:we}=Re;if(Te==="morrow"){if((we==="shatter"||we==="reversal")&&Re.pane>=0&&k.breakPane(v,Re.pane),(we==="release"||we==="clinch")&&z.burst(Ee,fe,"hurt"),we==="turnback"&&z.burst(Ee,fe,"parry"),(we==="slam"||we==="airLand"||we==="airCrash")&&(z.burst(Ee,fe,"shatter"),k.steps?.step(Re,!1)),we==="step"&&k.steps?.step(Re,!1),(we==="shatter"||we==="awaken")&&z.burst(Ee,fe,we),(we==="caught"||we==="adaptFailed"||we==="bluffBreak"||we==="signatureOpen")&&z.burst(Ee,fe,"parry"),(we==="arenaTrap"||we==="conditionTrap")&&z.burst(Ee,fe,"hurt"),we==="opening"&&z.burst(Ee,fe,"shatter"),we==="vanish"&&L.burst(Ee,fe,we),Re.copies)for(let _e of Re.copies)L.burst(_e.x,_e.z,we==="decoy"?"fracture":we);continue}if(Te==="footstep"&&Re.actor===ne){let _e=Math.round(ne.footwork?.phase*2)%2===1;k.steps?.step((_e?ne.rightFoot:ne.leftFoot)??Re)}(!re.aerial||ne.y<.1)&&(Te==="parry"||Te==="hurt")&&z.burst(Ee,fe,Te),(Te==="hit"||Te==="heavy")&&z.burst(Ee,fe,"hit")}S.update(G,re.split,x),L.update(G,re.split,x),C.update(G,re.split,x),A.update(q,G,x),T.update(q,x),_.update(q,x),k.duelPanes?.(re,x,U),z.update(G,re.warning,x),I.update(q.actors,ke,G,v,q.combat.clock),Y(q,re,G),k.finalDuel(se?.dark??(Za(re)?re.final.fade:0)??0,x,q.result?null:re.decision,se?.horizon),k.update(x?0:q.visualTime,H,0,ve,Pe,G,!0,null,x,null,!1,se?.shade),b(se),k.reflect?.(h,v,te),h.render(m,v)},redraw(){k.reflect?.(h,v),h.render(m,v)},dispose:F}}async function P6(t,{tier:e,loadout:r},a,i,l,s){let[n,o=null]=bf(r),c=Vu(n,o),u=Tf();u.actionMode=!0;let d=zf("morrow"),p=new a1(r.sets,i?.cast);s||p.preloadCombat();let f=!1,h=!1,m=p.loadTechniques.bind(p),v=p.load.bind(p);p.loadTechniques=(...H)=>(f=!0,m(...H)),p.load=(...H)=>(h=!0,v(...H));let x=Wf(n,i),g=c6(n),w=yk(g),y=Uk(g),b=F3(g),k=v4(g),M=l5(g),P=zk(g),z=Mf(),S=Gc(),L=0,C,A,T=z,_=nv({tier:e,primary:n,rig:u,audio:g,cue(H,te){if(H==="answer")return K.answer(te);if(H==="stamp")return y.step();k.cue(H)}});_.reset(S);function D(H){let te=new fk(H?.start,void 0,H?.stage??"arena",{tier:e,primary:n,secondary:o,seed:S,approach:H?.approach});return te.arrived=!!H,te.dangers=a6,te}let R=D(),I=Ln(R),j=(H,te,ve,Pe)=>I(H,te,ve,Pe),B=c?.weaponFX,O=s?await s(t,{graphics:d,params:a,rig:u,battle:R,library:p,body:x,accents:j,weaponFX:B,primary:n,secondary:o}):await d6(t,{assets:i,graphics:d,params:a,rig:u,battle:R,library:p,body:x,accents:j,weaponFX:B,primary:n,secondary:o,audio:g,fractureAudio:y,route:_}),W=O.camera??u.camera,U=_v(O.scene??new dd,g);g.hall=gk(g,W);let X=kk(g,W),K=Hk(g,W,O.steps??r6),F=ou(g,W,P);R.observeDialogue=F.observe;let Z={message:"",expires:0,attackCue:"斩击"},Y=u6(z,Z),q=!1;function G(){q||(q=!0,U.dispose(),_.silence(),F?.dispose(),M.reset(),P.dispose(),X.reset(),K.dispose(),k.reset(),g.hall?.reset(),Y.dispose(),O.dispose?.())}d.readTargets=O.readTargets,d.disposeTargets=G;try{!d.renderer&&O.renderer&&(d.connect(O.renderer,void 0,O.backend),O.applyTier?.(d.tier)),s&&p.hero&&(!f||!h)&&await Promise.all([!f&&p.loadTechniques(),!h&&p.load()])}catch(H){throw d.renderer?$c(d):(G(),O.renderer?.dispose?.()),H}let V=R.foe.mind.phase,se=!1,re=null;return{rig:u,graphics:d,audio:g,bossScore:w,get battle(){return R},prepare:()=>O.prepare?.(),sync:()=>O.sync?.()??!1,redraw:()=>O.redraw?.(),get journey(){return _.journey},get opening(){return _.opening},centerCamera(){_.journey?(u.look.yaw=0,u.look.pitch=Vo().pitch,_.journey.divePitch=null):u.center(R.hero,R.boss)},get presenting(){return R.result==="胜利"&&!U.frame?.done},relabel(H){T=H,Y.relabel(H)},controllerChanged(H,te){A=H&&te?ve=>te.labelFor(ve,H):null,Y.controllerChanged(H,te)},reset({retry:H=!1}={}){F?.dispose(),U.reset(),S=Gc(),_.reset(S,H),L=0,C=null,R=D(),I=Ln(R),V=R.foe.mind.phase,se=!1,re=null,Z.message="",Z.expires=0,M.reset(),P.reset(),X.reset(),K.reset(),k.reset(),g.hall?.reset(),g.streams?.reset(),F=ou(g,W,P),R.observeDialogue=F.observe,u.reset(),O.reset?.(R),Y.reset()},audible(H){H||(_.silence(),U.silence(),F?.pause(),P.silence(),X.reset(),k.reset(),M.reset())},step(H,te){if(L+=H*1e3,C=te,_.journey){let ve=_.step(H,te);_.journey?.stage==="miss"&&!R.result&&(R.hero.hp=R.unit.health=0,R.combat.state.result="战败",P.silence()),ve&&(O.enter?.(ve.start),R=D(ve),R.observeDialogue=F.observe,I=Ln(R),k.reset(),y.update(null,0));return}R.result==="胜利"&&te?.jump&&U.skip(),R.step(H,R.result?void 0:te)},draw(H,te){let ve=_.journey;if(ve){g.hall?.listen(ve.player),(ve.beat==="stairs"||ve.beat==="replay")&&K.prepare(),!R.result&&!_.opening?.speaking&&P.approach(ve,H),k.update(H,ve.wind),y.update({active:ve.active,onBridge:ve.stage==="run",distance:ve.d,stress:ve.stress},H),O.travel?O.travel(H):O.render?.(R,H,te);let $=sv(ve),ue=!!_.opening?.directing,N=ue?[A?.("jump")||pi(T,"jump")[0],"Skip"].filter(Boolean).join(" · "):"",pe=ue?null:dm(ve,T,A),he=pe?[pe.key,pe.label].filter(Boolean).join(" · "):$;return Y.update(R,pe?"":_.opening?.caption||$,N,pe),{name:lf,tag:"",health:1,cast:he,approach:!0,cinematic:ue}}let Pe=U.update(R,L,!0,u.reduced,void 0,{dt:H,input:C,figures:O.figures});Pe&&!Pe.tier&&K.departure(Pe);let Q=R.foe.mind,ne=Q.phase;ne!==V&&(b(V,ne,Q.targetPhase),V===0&&ne>0&&k.cue("lift"),V<1.79&&ne>=1.79&&k.cue("collision"),V=ne),!se&&Za(Q)&&(se=!0,k.cue("hush")),c?.update(R),g.hall?.listen(R.hero);let ke=P.update(R,H);F.update(R,H),K.prepare();let Re=X.update(R,H);O.setReply?.(Re);let Te=s6(R,H,Z);O.render?.(R,H,te,Pe),Pe&&(Te.cinematic=!Pe.done,Te.caption=Pe.caption??mv(Pe.base));let{hero:Ee,events:fe}=R,we=W.matrixWorld.elements,_e=!R.result&&Q.arena?.decoy;_e&&_e.tell==="fracture"&&re!==_e&&(re=_e,M.cue("decoyFracture",di(Ee,we,_e),0,_e));let je=0;for(let $ of fe){let{kind:ue,cue:N}=$;if(ue==="morrow"){if(N==="resonate")continue;if(N==="arenaDecoy"){M.cue("ingress",di(Ee,we,$),0,$);continue}if(N==="behind"){let de=$.step?.42:-.52;g.play("morrow_step_return",$.step?.139:.115,$.step?1:.94,!1,de,{offset:0,gate:.86,position:{x:de,y:-1.2,z:$.step?1.85:3.15}});continue}(N==="slam"||N==="airLand"||N==="airCrash"||N==="step")&&y.step();let pe=$.pane>=0,he=$.site??(pe?dt($.pane):$),be=pe?di(Ee,we,he):$.pan;M.cue(N==="decoy"?"perfectGap":N,be,$.note,he)&&P.accent(N);continue}if(ue==="footstep"&&$.actor===R.boss){!Q.split&&Q.stage!=="turn"&&!R.result&&K.step(Ee,$);continue}ue==="footstep"&&y.step(),ue!=="death"&&($.stolen&&ue==="skillAudio"&&($.actor={id:102,weapon:$.weapon??R.boss.weapon}),fe[je++]=$)}return fe.length=je,M.update(H,!ke&&!R.result&&!Za(Q)&&!Q.decision&&!Q.verdict&&Q.awake===1&&Q.stage!=="turn"&&!Q.split&&!Q.future&&!Q.perfect),Y.update(R,Pe?Te.caption:F.caption,"",pm(R,T,A)),Te},dispose(){d.renderer?$c(d):G()}}}export{P6 as createEncounter,s6 as createMorrowReadout};
