// 角色接触点和反射采样参与地面着色。更新输入布局时同步检查管线绑定与 GLSL 对应效果。
import { Pa as e } from '../vendor/three-webgpu.js'
/** @import { Node, TextureNode, CubeTextureNode } from 'three/webgpu' */
/** @typedef {Node<'vec2'>} ShaderVec2 */
/** @typedef {Node<'vec3'>} ShaderVec3 */
/** @typedef {Node<'vec4'>} ShaderVec4 */
/** @typedef {Node<'float'>} ShaderScalar */
/** @type {(n: TextureNode, s: Node, p: ShaderVec2) => ShaderScalar} */
var o = e(`
  fn forgeField(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
    return textureSample(n, s, p / 256.0).r;
  }`),
  /** @type {(n: TextureNode, s: Node, p: ShaderVec2) => ShaderScalar} */
  t = e(
    `
  fn forgeCloud(n: texture_2d<f32>, s: sampler, p: vec2f) -> f32 {
    let turn = mat2x2f(1.72, 1.25, -1.25, 1.72);
    let p1 = turn * p;
    let p2 = turn * p1;
    return forgeField(n,s,p)*0.53 + forgeField(n,s,p1)*0.26
         + forgeField(n,s,p2)*0.14 + forgeField(n,s,turn*p2)*0.07;
  }`,
    [o],
  ),
  /** @type {(rgb: ShaderVec3, p: ShaderVec3, eye: ShaderVec3) => ShaderVec4} */
  l = e(`
  fn forgeHaze(rgb: vec3f, p: vec3f, eye: vec3f) -> vec4f {
    let fog = 1.0 - exp(-0.014*max(0.0,distance(p,eye)-3.0)*(1.25+0.48*exp(-max(0.0,p.y)*0.45)));
    let tint = mix(vec3f(0.036,0.076,0.123),vec3f(0.085,0.073,0.061),exp(-abs(p.y)*0.28));
    return vec4f(mix(rgb,tint,fog),1.0);
  }`),
  /** @type {(n: TextureNode, s: Node, t: ShaderScalar, p: ShaderVec3) => ShaderVec4} */
  f = e(
    `
  fn forgeSky(n: texture_2d<f32>, s: sampler, t: f32, p: vec3f) -> vec4f {
    let ray = normalize(p);
    let q = ray.xz/(0.19+max(ray.y,-0.14))*0.77;
    let wind = vec2f(0.023,0.013)*t;
    let clouds = forgeCloud(n,s,q+wind+vec2f(1.3*forgeCloud(n,s,q*2.3+wind*0.7)));
    let angle = length(ray-normalize(vec3f(-0.43,0.56,-1.0)));
    var col = mix(vec3f(0.145,0.27,0.41),vec3f(0.009,0.025,0.064),smoothstep(-0.21,0.61,ray.y));
    col *= mix(0.26,1.14,smoothstep(0.23,0.74,clouds));
    col += vec3f(0.46,0.67,1.0)*(0.021/(0.024+angle*angle)+0.031/(0.007+angle*angle)*smoothstep(0.4,0.64,clouds));
    col += vec3f(4.0,5.0,6.0)*(1.0-smoothstep(0.073,0.075,angle))*(0.48+0.52*forgeCloud(n,s,ray.xy*80.0));
    col += vec3f(0.068,0.031,0.017)*exp(-abs(ray.y)*8.0);
    return vec4f(col,1.0);
  }`,
    [t],
  ),
  /** @type {(
   *   n: TextureNode, s: Node, t: ShaderScalar, eye: ShaderVec3,
   *   p: ShaderVec3, normal: ShaderVec3, albedo: ShaderVec3, kind: ShaderScalar,
   *   power: ShaderScalar
   * ) => ShaderVec4} */
  i = e(
    `
  fn forgeMasonry(n: texture_2d<f32>, s: sampler, t: f32, eye: vec3f, p: vec3f,
    normal: vec3f, albedo: vec3f, kind: f32, power: f32) -> vec4f {
    let q = p.xz+vec2f(0.76,-0.81)*p.y;
    let v = forgeCloud(n,s,q*2.7);
    let weather = forgeCloud(n,s,vec2f(q.x*5.8,p.y*0.86));
    let bevel = abs(forgeField(n,s,q*24.0)-0.5);
    let bump = normalize(normal+0.14*vec3f(v-0.5,bevel,weather-0.5));
    let c = albedo*(0.36+0.97*v)*(0.6+0.68*weather);
    let rim = max(0.0,dot(bump,vec3f(-0.4118,0.7106,-0.5705)));
    var light = vec3f(0.112,0.215,0.36)*(0.4+rim*1.85+max(bump.y,0.0));
    light += vec3f(1.0,0.252,0.053)*power*(1.0+0.13*sin(dot(q,vec2f(0.19,0.27))+t*11.5));
    var lit = c*light*(0.4+0.6*smoothstep(-0.35,1.4,p.y));
    if (kind>3.5) { lit += c*(3.9+1.03*sin(t*4.0+q.x+q.y)); }
    else if (kind>2.5) { lit += c*0.21; }
    else if (kind>0.5) { lit += c*rim*0.84; }
    return forgeHaze(lit*0.62,p,eye);
  }`,
    [t, l],
  ),
  /** @type {(n: TextureNode, s: Node, t: ShaderScalar, tex: ShaderVec2, seed: ShaderScalar) => ShaderVec4} */
  c = e(
    `
  fn forgeFire(n: texture_2d<f32>, s: sampler, t: f32, tex: vec2f, seed: f32) -> vec4f {
    let h = clamp(tex.y,0.0,1.0);
    let gust = 0.16+0.14*sin(2.8*t+seed-2.5*h);
    var p = vec2f(tex.x-gust*h,h);
    let flow = vec2f(seed*9.85,seed*4.37-t*1.36);
    let eddy = vec2f(forgeField(n,s,p*2.1+flow),forgeField(n,s,p*3.7+flow*1.9))-vec2f(0.5);
    p += (0.22+0.46*h)*eddy;
    var q = p*vec2f(4.7,3.2)+flow*2.65;
    let curl = vec2f(forgeField(n,s,q),forgeField(n,s,q.yx+vec2f(71.5)))-vec2f(0.5);
    q += 1.35*curl;
    let tongues = forgeField(n,s,q)*0.56+forgeField(n,s,q*2.08+vec2f(11.3))*0.28+forgeField(n,s,q*4.25+vec2f(32.81))*0.16;
    let heat = 0.79-h-abs(p.x+curl.x*0.24)*(0.89+h*0.15)+(tongues-0.51)*(0.85+h*0.51);
    let glow = smoothstep(-0.15,0.11,heat);
    let body = smoothstep(0.02,0.31,heat);
    let core = smoothstep(0.19,0.77,heat);
    let light = vec3f(0.98,0.039,0.002)*glow+vec3f(4.3,0.69,0.025)*body+vec3f(8.7,4.15,1.04)*core;
    let edge = (1.0-smoothstep(0.67,1.0,abs(tex.x)))*(1.0-smoothstep(0.84,1.0,h));
    return vec4f(light*(0.75*edge),1.0);
  }`,
    [o],
  ),
  /** @type {(p: ShaderVec2, a: ShaderVec4, b: ShaderVec4, width: ShaderScalar) => ShaderScalar} */
  r = e(`
  fn forgeContact(p: vec2f, a: vec4f, b: vec4f, width: f32) -> f32 {
    let segment = b.xyz - a.xyz;
    let delta = vec3f(p.x, 0.0, p.y) - a.xyz;
    let t = saturate(dot(delta, segment) / max(0.00001, dot(segment, segment)));
    let point = mix(a, b, t);
    let d = p - point.xz;
    // A tight core at the sole and a softer skirt as the contact lifts.
    // Keep the height fade supplied by the actual heel/toe samples.
    let radius = width * 1.16 + point.y * 0.78;
    let edge = saturate(1.0 - dot(d,d) / (radius * radius));
    let soft = edge * edge;
    return point.w * mix(soft, soft * soft * soft, 0.64);
  }`),
  /** @type {(
   *   lightPosition: ShaderVec3, lightRgb: ShaderVec3, p: ShaderVec3, color: ShaderVec3,
   *   normal: ShaderVec3, ray: ShaderVec3, wet: ShaderScalar, fresnel: ShaderScalar,
   *   ripple: ShaderScalar
   * ) => ShaderVec3} */
  s = e(`
  fn forgeHammerLight(lightPosition: vec3f, lightRgb: vec3f, p: vec3f, color: vec3f,
    normal: vec3f, ray: vec3f, wet: f32, fresnel: f32, ripple: f32) -> vec3f {
    // The striking head throws light from a small volume above contact.
    // Use the same relief and wet reflection ray as the forge, before AO.
    if (any(lightRgb > vec3f(0.0))) {
      let delta = vec3f(lightPosition.x,max(0.55,lightPosition.y),lightPosition.z)-p;
      let dist2 = dot(delta,delta);
      if (dist2 < 25.0) {
        let toward = delta*inverseSqrt(dist2);
        let fade = 1.0-dist2*dist2/625.0;
        let energy = lightRgb*(fade*fade/(0.72+dist2));
        let diffuse = color*(0.24+2.16*max(0.0,dot(normal,toward)));
        let glint = pow(max(0.0,dot(ray,toward)),mix(10.0,48.0,wet));
        let gloss = glint*(0.05+0.95*wet*wet)*(0.54+1.9*fresnel)*(0.46+0.8*ripple);
        return energy*(diffuse+vec3f(gloss));
      }
    }
    return vec3f(0.);
  }`),
  /** @type {(
   *   n: TextureNode, s: Node, t: ShaderScalar, stone: TextureNode,
   *   rock: Node, reflection: CubeTextureNode, probe: Node, eye: ShaderVec3,
   *   p: ShaderVec3, visibility: ShaderScalar | number, hero: ShaderVec3, boss: ShaderVec3,
   *   lightPosition: ShaderVec3, lightRgb: ShaderVec3, q0: ShaderVec4, q1: ShaderVec4,
   *   q2: ShaderVec4, contacts: ShaderScalar, heelL: ShaderVec4, toeL: ShaderVec4,
   *   heelR: ShaderVec4, toeR: ShaderVec4, headA: ShaderVec4, headB: ShaderVec4
   * ) => ShaderVec4} */
  n = e(
    `
  fn forgeBasalt(n: texture_2d<f32>, s: sampler, t: f32,
    stone: texture_2d<f32>, rock: sampler, reflection: texture_cube<f32>, probe: sampler,
    eye: vec3f, p: vec3f, visibility: f32, hero: vec3f, boss: vec3f,
    lightPosition: vec3f, lightRgb: vec3f, q0: vec4f, q1: vec4f, q2: vec4f,
    contacts: f32, heelL: vec4f, toeL: vec4f, heelR: vec4f, toeR: vec4f,
    headA: vec4f, headB: vec4f) -> vec4f {
    let view = normalize(eye-p);
    let tileUv = p.xz*0.19;
    let tile = textureSample(stone,rock,tileUv).rgb;
    let height = tile.g;
    let grain = forgeCloud(n,s,tileUv*133.0)+forgeField(n,s,tileUv*750.0)*0.41;
    let dv = vec2f(0.00088,0.0);
    let slope = vec2f(height)-vec2f(textureSample(stone,rock,tileUv+dv).g,textureSample(stone,rock,tileUv+dv.yx).g);
    let pools = forgeCloud(n,s,tileUv*2.9);
    let ripple = forgeField(n,s,tileUv*210.0);
    let wet = smoothstep(0.29,0.76,pools+0.3*height+0.16*ripple);
    let normal = normalize(vec3f(slope.x*5.3,1.0,slope.y*5.3));
    let radius = length(p.xz);
    let ring = min(abs(radius-5.6),abs(radius-5.77));
    let inlay = (1.0-smoothstep(0.005,0.024,ring))*smoothstep(0.12,0.49,ripple);
    let color = tile*(0.47+0.69*grain)*mix(vec3f(0.58,0.59,0.68),vec3f(0.23,0.25,0.28),wet)+vec3f(0.3,0.15,0.047)*inlay;
    let vis = 0.17+0.83*visibility;
    let a = p.xz-hero.xz;
    let b = p.xz-boss.xz;
    var occlusion = 0.78*exp(-dot(a,a)/(0.57*0.57)-max(0.0,hero.y)*1.18);
    if (contacts > 0.5) {
      let boots = max(forgeContact(p.xz,heelL,toeL,0.18), forgeContact(p.xz,heelR,toeR,0.18));
      let hammer = forgeContact(p.xz,headA,headB,0.48);
      // Replace the dense root spot. Never stack overlapping contacts or
      // darken the shadowed side as much as the side facing the moon.
      let shade = max(boots,hammer) * (0.72 + 0.17 * vis);
      occlusion = max(occlusion * 0.42, shade);
    }
    let ao = (1.0-occlusion)*(1.0-0.89*exp(-dot(b,b)/(0.98*0.98)-max(0.0,boss.y)*1.18));
    let moon = vec3f(-0.4118,0.7106,-0.5705);
    var col = color*(vec3f(0.42,0.41,0.47)+vec3f(0.94,1.51,2.28)*max(0.0,dot(normal,moon))*vis);
    let fresnel = pow(1.0-clamp(dot(view,normal),0.0,1.0),3.3);
    let ray = reflect(-view,normalize(mix(vec3f(0.0,1.0,0.0),normal,0.36-0.21*wet)));
    let along = dot(p.xz,ray.xz);
    let d = max(0.001,dot(ray.xz,ray.xz));
    let c = dot(p.xz,p.xz)-16.0*16.0;
    let travel = (-along+sqrt(max(0.0,along*along-d*c)))/d;
    let direction = p+ray*travel-vec3f(0.0,1.0,0.0);
    // Match the WebGPU CubeTextureNode convention for a Three.js cube camera.
    let spec = textureSampleBias(reflection,probe,vec3f(-direction.x,direction.yz),1.8-1.6*wet).rgb;
    let sheen = pow(max(0.0,dot(normal,normalize(view+moon))),mix(16.0,91.0,wet));
    col += vis*vec3f(0.09,0.16,0.24)*sheen;
    col += spec*(0.25*fresnel+0.122)*wet*wet;
    col += vec3f(0.19,0.032,0.006)*exp(-length(b)*1.25-abs(boss.y));
    col += vec3f(0.083,0.047,0.016)*exp(-length(a)*1.75-abs(hero.y));
    col += forgeHammerLight(lightPosition,lightRgb,p,color,normal,ray,wet,fresnel,ripple);
    col *= ao*0.78;
    let quakes = array<vec4f,3>(q0,q1,q2);
    for (var i=0; i<3; i++) {
      let q = quakes[i];
      let age = t-q.z;
      if (q.w==0.0 || age<0.0 || age>2.7) { continue; }
      let dp = p.xz-q.xy;
      let dist = length(dp);
      let frontRadius = clamp(age*14.0,0.001,9.0);
      let width = 0.11+0.31*age;
      let front = abs(dist-frontRadius+(pools-0.5)*0.6);
      let wave = exp(-front*front/(width*width))*(1.0-smoothstep(0.15,0.86,age));
      let glow = 1.0-smoothstep(0.0,0.9,dist/frontRadius);
      let split = abs(sin(atan2(dp.y,dp.x)*8.0+1.9*forgeCloud(n,s,dp*1.9)+0.3*forgeField(n,s,dp*8.0)))*dist;
      let cracks = max(1.0-smoothstep(0.014,0.048,height),1.0-smoothstep(0.014,0.099,split));
      let heat = glow*(0.08+5.0*cracks)*(0.32+pools+0.53*grain);
      let flame = select(vec3f(1.0,0.56,0.17),vec3f(1.0,0.115,0.015),q.w>0.0);
      col += flame*abs(q.w)*exp(-1.2*age)*(heat+wave*(0.048+cracks*1.71+0.45*ripple));
    }
    return forgeHaze(col,p,eye);
  }`,
    [t, l, r, s],
  )
export { o as a, t as b, f as c, i as d, c as e, r as f, s as g, n as h }
