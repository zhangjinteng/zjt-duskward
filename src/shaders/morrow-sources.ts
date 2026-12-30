// 只移动完整的静态着色器文本，保留 GLSL 换行与预处理指令。按原场景延迟加载。
export const shaderSource1 = `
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
  }`

export const vertexSource2 = `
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
  }`

export const shaderSource3 = `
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
`

export const shaderSource4 = `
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
`

export const vertexSource5 = `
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
  }`

export const vertexSource6 = `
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
  }`

export const vertexSource7 = `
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
  }`

export const vertexSource8 = `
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
  }`

export const shaderSource9 = `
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
`

export const vertexSource10 = `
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
`
