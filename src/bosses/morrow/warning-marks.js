/** @import * as Mo from './stage-types.ts' */
/** @import * as THREE from 'three' */
// 预判与处决标记的批量几何。
/** @import * as ContractsTypes from './contracts.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Fc as K,
  Gc as Vector2,
  Ic as Vector3,
  Zc as BufferAttribute,
  _d as ShaderMaterial,
  dd as ce,
  ed as Sphere,
  fd as BufferGeometry,
  j as ze,
  nc as et,
  nd as Mesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { Ue, groundOffset } from './reflection.js'

var Hr = 48,
  uf = 6,
  $v = groundOffset + 0.006,
  Hv = `dot(vPoint.xz,vPoint.xz) <= ${Ue * Ue}`,
  by = `
  varying vec3 vPoint;
  varying vec2 vLocal;
  varying vec2 vFacet;
  void main() {
    vPoint = (modelMatrix * vec4(position,1.)).xyz;
    vLocal = position.xz;
    vFacet = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPoint,1.);
  }`,
  zy = `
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
  }`
function Sy(/** @type {Mo.FloorMaps} */ t) {
  let bufferGeometry = new BufferGeometry(),
    bufferAttribute = new BufferAttribute(new Float32Array(Hr * 9), 3),
    a = seededRandom(711),
    i = []
  for (let index = 0; index < Hr; index++) {
    let p = a() ** 3
    i.push(0, p, -0.24, p, 0.76, p)
  }
  ;(bufferGeometry.setAttribute('position', bufferAttribute),
    bufferGeometry.setAttribute('uv', new ce(i, 2)),
    (bufferGeometry.boundingSphere = new Sphere(new Vector3(), 1.01)))
  let uniforms = {
      ...t,
      uGrip: {
        value: 0,
      },
      uPerfect: {
        value: 0,
      },
      uRemaining: {
        value: 0,
      },
      uLate: {
        value: 0,
      },
      uReach: {
        value: 1,
      },
      uOrigin: {
        value: new Vector2(),
      },
      uEdge: {
        value: new Vector2(),
      },
      uProgress: {
        value: 0,
      },
      uLock: {
        value: 0,
      },
      uLockSnap: {
        value: 0,
      },
      uGuard: {
        value: 0,
      },
      uEcho: {
        value: 0,
      },
      uReduced: {
        value: 0,
      },
    },
    mesh = new Mesh(
      bufferGeometry,
      new ShaderMaterial({
        uniforms,
        vertexShader: by,
        fragmentShader: zy,
        transparent: !0,
        depthWrite: !1,
      }),
    )
  ;((mesh.name = 'Morrow warning'), (mesh.renderOrder = 2))
  let /** @type {number} */ s,
    c = !1,
    l = 0
  function u() {
    ;((mesh.visible = !1), (c = !1), (l = 0), (uniforms.uLockSnap.value = 0))
  }
  function f(/** @type {number} */ d, /** @type {ContractsTypes.WarningArc|null|undefined} */ action, /** @type {boolean} */ h) {
    if (((mesh.visible = !!action && /** @type {number} */ (action.reach) > 0 && /** @type {number} */ (action.halfAngle) > 0), !mesh.visible)) {
      ;((c = !1), (l = 0), (uniforms.uLockSnap.value = 0))
      return
    }
    let { x: m, z: v, reach, halfAngle, yaw, progress, locked, kind } = /** @type {Required<ContractsTypes.WarningArc>} */ (action)
    if (
      (locked && !c && kind !== 'predict' ? (l = 1) : locked ? d > 0 && l > 0 && (l = Math.max(0, l - d / 0.18)) : (l = 0),
      (c = !!locked),
      mesh.position.set(m, $v, v),
      (mesh.rotation.y = yaw),
      mesh.scale.set(reach, 1, reach),
      s !== halfAngle)
    ) {
      ;((s = halfAngle), uniforms.uEdge.value.set(Math.cos(halfAngle), Math.sin(halfAngle)))
      let z = 1 / Math.cos(halfAngle / Hr)
      for (let index2 = 0; index2 <= Hr; index2++) {
        let angle = halfAngle * ((2 * index2) / Hr - 1),
          T = Math.sin(angle) * z,
          C = Math.cos(angle) * z
        ;(index2 && bufferAttribute.setXYZ(3 * index2 - 1, T, 0, C), index2 < Hr && bufferAttribute.setXYZ(3 * index2 + 1, T, 0, C))
      }
      bufferAttribute.needsUpdate = !0
    }
    ;(uniforms.uOrigin.value.set(/** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).pane >= 0 ? reach : 0, /** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).travel ?? 0),
      (uniforms.uRemaining.value = /** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).final ? Math.max(1, (/** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).total ?? 1) - (/** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).beat ?? 0)) : 0),
      (uniforms.uLate.value = /** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).final && /** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).late ? 1 : 0),
      (uniforms.uReach.value = reach),
      (uniforms.uProgress.value = K.clamp(progress, 0, 1)),
      (uniforms.uLock.value = locked ? 1 : 0),
      (uniforms.uLockSnap.value = h ? 0 : l),
      (uniforms.uGrip.value = kind === 'execution' ? 1 : 0),
      (uniforms.uPerfect.value = /** @type {ContractsTypes.WarningArc & {pane:number}} */ (action).perfect ? 1 : 0),
      (uniforms.uGuard.value = kind === 'predict' ? 1 : 0),
      (uniforms.uEcho.value = kind === 'copy' ? 1 : 0),
      (uniforms.uReduced.value = h ? 1 : 0))
  }
  return {
    mesh,
    update: f,
    reset: u,
  }
}
var Py = `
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
      p.y = ${$v + 0.002};
    }
    p.xz += stamp.xy;
    vPoint = p;
    gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  Ty = `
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
  }`,
  Ay = {
    hit: 0,
    hurt: 1,
    parry: 2,
    shatter: 3,
    awaken: 4,
  },
  Cy = [0.3, 0.34, 0.42, 0.75, 0.87]
function _y(/** @type {Mo.FloorMaps} */ t, /** @type {()=>Mo.WarningState} */ e) {
  let instancedBufferGeometry = new InstancedBufferGeometry(),
    a = [-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1],
    i = Array(a.length).fill(0),
    r = seededRandom(718)
  for (let index = 0; index < 32; index++) {
    let h = index * 2.399963 + r() * 0.45,
      m = r(),
      v = r(),
      x = -0.13 - 0.34 * r()
    a.push(-0.89, 0, 0, 0.82, 0, 0.08, -0.42, 0.14, x, -0.42, 0.14, x, 0.82, 0, 0.08, -0.19, 0, x * 1.2)
    for (let index2 = 0; index2 < 6; index2++) i.push(h, m, v)
  }
  let o = new InstancedBufferAttribute(new Float32Array(uf * 4), 4).setUsage(et),
    s = new InstancedBufferAttribute(new Float32Array(uf * 4), 4).setUsage(et)
  ;(instancedBufferGeometry.setAttribute('position', new ce(a, 3)),
    instancedBufferGeometry.setAttribute('chip', new ce(i, 3)),
    instancedBufferGeometry.setAttribute('stamp', o),
    instancedBufferGeometry.setAttribute('dir', s))
  let uReduced = {
      value: 0,
    },
    shaderMaterial = new ShaderMaterial({
      uniforms: {
        ...t,
        uReduced,
      },
      vertexShader: Py,
      fragmentShader: Ty,
      side: ze,
      depthWrite: !1,
      transparent: !0,
    })
  shaderMaterial.forceSinglePass = !0
  let mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = 'Morrow glass impacts'), (mesh.renderOrder = 3), (mesh.frustumCulled = !1))
  /** @param {number} p 世界坐标 X
   * @param {number} h 世界坐标 Z
   * @param {keyof typeof Ay} m
   * @param {import('./contracts.ts').BurstDirection} [angle] */
  function f(p, h, m, angle) {
    let x = Ay[m]
    if (x === void 0 || !Number.isFinite(p) || !Number.isFinite(h)) return
    instancedBufferGeometry.instanceCount === uf && (o.array.copyWithin(0, 4), s.array.copyWithin(0, 4), instancedBufferGeometry.instanceCount--)
    let position = e?.(),
      y = 0,
      w = 0,
      M = 0,
      k = !1
    if (typeof angle == 'number' && Number.isFinite(angle)) ((y = Math.sin(angle)), (w = Math.cos(angle)), (k = !0))
    else if (angle && typeof angle == 'object') {
      if (Number.isFinite(angle.dx) && Number.isFinite(angle.dz)) {
        let magnitude = Math.hypot(/** @type {number} */ (angle.dx), /** @type {number} */ (angle.dz))
        magnitude > 0.001 && ((y = /** @type {number} */ (angle.dx) / magnitude), (w = /** @type {number} */ (angle.dz) / magnitude), (k = !0))
      } else Number.isFinite(/** @type {number} */ (angle.yaw)) && ((y = Math.sin(/** @type {number} */ (angle.yaw))), (w = Math.cos(/** @type {number} */ (angle.yaw))), (k = !0))
      Number.isFinite(/** @type {number} */ (angle.style)) && (M = /** @type {number} */ (angle.style))
    } else
      (x === 1 || x === 2) &&
        position &&
        position.valid &&
        position.age <= 0.35 &&
        (!Number.isFinite(position.reach) || Math.hypot(p - position.x, h - position.z) <= position.reach + 2.5) &&
        ((y = Math.sin(position.yaw)), (w = Math.cos(position.yaw)), (M = position.style), (k = !0))
    let z = k ? (x === 0 || x === 1 ? 0.85 : x === 2 ? -0.78 : x === 3 ? 0.25 : 0) : 0,
      P = instancedBufferGeometry.instanceCount++
    ;(o.setXYZW(P, p, h, 0, x),
      s.setXYZW(P, y, w, z, M),
      (o.needsUpdate = !0),
      (s.needsUpdate = !0),
      (mesh.visible = !0))
  }
  function d(/** @type {number} */ p, /** @type {boolean} */ h) {
    if (!instancedBufferGeometry.instanceCount || ((uReduced.value = h ? 1 : 0), instancedBufferGeometry.setDrawRange(0, h ? 6 : a.length / 3), !p)) return
    let instanceCount = 0
    for (let index3 = 0; index3 < instancedBufferGeometry.instanceCount; index3++) {
      let x = o.getW(index3),
        g = o.getZ(index3) + p / Cy[x]
      g < 1 && (o.setXYZW(instanceCount, o.getX(index3), o.getY(index3), g, x), s.copyAt(instanceCount++, s, index3))
    }
    ;((instancedBufferGeometry.instanceCount = instanceCount), (mesh.visible = instanceCount > 0), (o.needsUpdate = !0), (s.needsUpdate = !0))
  }
  return {
    mesh,
    burst: f,
    update: d,
  }
}
/** @param {import('three').Scene} t
 * @param {{value: import('three').Texture | null}} [uCracks] */
function ff(
  t,
  uCracks = {
    value: null,
  },
) {
  let n = {
      uSky: {
        value: t.environment,
      },
      uCracks,
    },
    position = {
      yaw: 0,
      age: 10,
      style: 0,
      x: NaN,
      z: NaN,
      reach: NaN,
      valid: !1,
    },
    i = Sy(n),
    r = _y(n, () => position),
    o = [i.mesh, r.mesh]
  function s() {
    ;((position.yaw = 0),
      (position.age = 10),
      (position.style = 0),
      (position.x = NaN),
      (position.z = NaN),
      (position.reach = NaN),
      (position.valid = !1),
      i.reset(),
      (r.mesh.visible = !1),
      (r.mesh.geometry.instanceCount = 0))
  }
  /** @param {number} u
   * @param {import('./contracts.ts').WarningArc | null | undefined} position2
   * @param {boolean} d */
  function c(u, position2, d) {
    ;(position2 && Number.isFinite(position2.yaw) && position2.kind !== 'predict'
      ? ((position.yaw = position2.yaw),
        (position.age = 0),
        (position.style = position2.final ? 2 : position2.kind === 'copy' ? 1 : 0),
        (position.x = Number.isFinite(position2.x) ? position2.x : NaN),
        (position.z = Number.isFinite(position2.z) ? position2.z : NaN),
        (position.reach = Number.isFinite(/** @type {number} */ (position2.reach)) && /** @type {number} */ (position2.reach) > 0 ? /** @type {number} */ (position2.reach) : NaN),
        (position.valid = !0))
      : u > 0 && (position.age += u),
      i.update(u, position2, d),
      r.update(u, d))
  }
  function l() {
    for (let mesh of o) (mesh.removeFromParent(), mesh.geometry.dispose(), mesh.material.dispose())
  }
  return (
    s(),
    t.add(...o),
    {
      update: c,
      burst: r.burst,
      reset: s,
      dispose: l,
    }
  )
}

export { ff }
