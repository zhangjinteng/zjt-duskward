import{e as D,c as O,b as P,d as W,a as A}from"../effects/instancing-BwPhVp5l.js";import{b,a as k,g as G}from"../shaders/forge-wgsl-8_QEO6IN.js";import{Pa as a,R as n,Ca as q,ca as d,ea as v,O as p,l as u,Z as Y,Y as j,ha as c,m as y,$ as g,aa as H,j as L,ba as R,pa as w,ra as x,ta as Z,I,da as J,q as h,o as V,Sa as E}from"../vendor/three-webgpu-PtgnQ5_5.js";import"../shaders/forge-glsl-oIYKorNz.js";import"../core/random-Dq9123Wn.js";import{Ic as $,Tc as K}from"../vendor/three-webgl-CoCH-0n9.js";import"../core/exports-DsRW2w44.js";var _=a(`
fn sampleStone(p: vec3f, weights: vec3f, rock: texture_2d<f32>, r: sampler,
               normal: texture_2d<f32>, m: sampler) -> mat2x3f {
  let w = weights / max(.001, weights.x + weights.y + weights.z);
  let albedo = textureSample(rock,r,p.zy).rgb * w.x
             + textureSample(rock,r,p.xz).rgb * w.y
             + textureSample(rock,r,p.xy).rgb * w.z;
  let x = 2.*textureSample(normal,m,p.zy).xy - 1.;
  let y = 2.*textureSample(normal,m,p.xz).xy - 1.;
  let z = 2.*textureSample(normal,m,p.xy).xy - 1.;
  let relief = w.x*vec3f(0.,x.y,x.x) + w.y*vec3f(y.x,0.,y.y) + w.z*vec3f(z,0.);
  return mat2x3f(albedo,relief);
}
`),N=a(`
  fn forestFlight(age: f32, strength: f32, motion: vec4f) -> vec3f {
    let duration = motion.y*sqrt(strength);
    let spans = vec3f(1.,.28,.085);
    let speeds = vec3f(1.,.52,.17);
    let phase = clamp(age/duration-vec3f(0.,1.,1.28),vec3f(0.),spans);
    let travel = dot(phase,speeds);
    let arc = dot(phase,spans-phase);
    return vec3f(motion.z*travel,4.905*duration*duration*arc,6.28318531*motion.w*travel/dot(spans,speeds));
  }`),Q=a(`
  fn forestRotate(p: vec2f, a: f32) -> vec2f {
    return mat2x2f(cos(a),sin(a),-sin(a),cos(a))*p;
  }`),X=a(`
  fn forestChip(pos: vec3f, source: vec4f, motion: vec4f, slot: f32, hits: mat4x4f, time: f32) -> vec3f {
    let hit = hits[u32(slot)];
    let age = time-hit.z-.052*source.y*hit.w;
    if (hit.w <= source.z || age < 0.) { return vec3f(0.,-100.,0.); }
    var p = pos;
    var height = 0.;
    if (source.w == 0.) {
      let lift = (smoothstep(0.,.126,age)-.37*smoothstep(.126,.325,age))*(.32+.68*smoothstep(.22,.92,hit.w));
      p.x -= motion.x;
      p = vec3f(forestRotate(p.xy,-motion.y*lift),p.z);
      p = vec3f(p.x,forestRotate(p.zy,motion.z*lift).yx);
      p.x += motion.x+.086*lift;
      p.y += .051*lift;
    } else {
      let hop = forestFlight(age,hit.w,motion);
      p = vec3f(forestRotate(p.xy,hop.z),p.z);
      p = vec3f(forestRotate(p.xz,.79*hop.z),p.y).xzy;
      p.x += hop.x;
      height = hop.y;
    }
    let direction = source.x+dot(hit.xy,vec2f(2.37,-5.63))+slot*2.4;
    let offset = forestRotate(p.xz+vec2f(source.y,0.),direction);
    return vec3f(offset.x,p.y,offset.y)*hit.w+vec3f(hit.x,height-.009,hit.y);
  }`,[N,Q]),ee=a(`
  fn forestChipFinish(p: vec3f, local: vec3f, source: vec4f, sun: vec3f, noise: texture_2d<f32>,
    s: sampler, rock: texture_2d<f32>, r: sampler, bump: texture_2d<f32>, m: sampler) -> vec4f {
    var n = normalize(cross(dpdy(p),dpdx(p)));
    let face = normalize(cross(dpdy(local),dpdx(local)));
    let tile = sampleStone(local*.62,face*face,rock,r,bump,m);
    let grain = forgeField(noise,s,(local.xz+.61*local.y)*95.);
    let top = smoothstep(.44,.93,face.y);
    let lichen = smoothstep(.024,.077,tile[0].g-tile[0].b)*top;
    let color = mix(mix(vec3f(.62,.51,.39),vec3f(.89,.94,.95),top),vec3f(.54,.72,.17),lichen)*tile[0].g;
    n = normalize(n+(tile[1]-n*dot(n,tile[1]))*.53);
    let direct = smoothstep(.48,.73,forgeCloud(noise,s,p.xz*.63+11.3))*max(0.,dot(n,sun));
    let light = vec3f(.94,1.06,1.24)*(.57+.43*n.y)+vec3f(2.1,1.8,.96)*direct;
    let tint = .78+.4*fract(12.27*source.x);
    let contact = .38+.62*smoothstep(-.009,.104,p.y);
    return vec4f(color*tint*(.69+.65*grain)*light*contact,1.);
  }`,[b,_]),te=a(`
  fn forestDust(pos: vec3f, source: vec4f, motion: vec4f, slot: f32, hits: mat4x4f, time: f32,
    view: mat4x4f, projection: mat4x4f) -> vec4f {
    let hit = hits[u32(slot)];
    let age = time-hit.z-.052*source.y*hit.w;
    if (hit.w <= source.z || age < 0.) { return vec4f(2.,2.,2.,1.); }
    let a = source.x+dot(hit.xy,vec2f(2.37,-5.63))+slot*2.4;
    let radial = vec2f(cos(a),sin(a));
    if (source.w == 1.) {
      let hop = forestFlight(age,hit.w,motion);
      let offset = pos.xy*motion.x*vec2f(1.48,-2.07);
      let p = hit.xy+(radial*(source.y+hop.x)+offset)*hit.w;
      return projection*view*vec4f(p.x,-.006,p.y,1.);
    }
    let t = age/(motion.y*sqrt(hit.w));
    if (t >= 1.) { return vec4f(2.,2.,2.,1.); }
    let front = 1.-exp(-4.*t);
    let p = hit.xy+radial*(source.y+motion.z*front)*hit.w;
    let size = motion.x*hit.w*(.34+front*.89);
    let y = -.009+size*(.08+.24*sin(t*3.14159));
    let eye = view*vec4f(p.x,y,p.y,1.);
    return projection*(eye+vec4f(pos.xy*size*vec2f(1.,.54),0.,0.));
  }`,[N]),re=a(`
  fn forestDustData(source: vec4f, motion: vec4f, slot: f32, hits: mat4x4f, time: f32) -> vec3f {
    let hit = hits[u32(slot)];
    if (hit.w <= source.z) { return vec3f(0.); }
    let age = time-hit.z-.052*source.y*hit.w;
    if (source.w == 1.) {
      let hop = forestFlight(age,hit.w,motion);
      return vec3f(-1.,0.,.61*(1.-smoothstep(.01,.4,hop.y)));
    }
    let t = age/(motion.y*sqrt(hit.w));
    return vec3f(age,motion.w,smoothstep(0.,.09,t)*(1.-smoothstep(.16,1.,t))*min(hit.w,1.));
  }`,[N]),oe=a(`
  fn forestDustFinish(p: vec2f, data: vec3f, n: texture_2d<f32>, s: sampler) -> vec4f {
    let edge = max(0.,1.-dot(p,p));
    let uv = p*3.9+vec2f(data.y,-data.x*3.4);
    let billow = forgeCloud(n,s,uv);
    let grit = forgeField(n,s,uv*6.5);
    let alpha = edge*smoothstep(.14,.78,billow+.24*grit)*.49;
    let color = mix(vec3f(.063,.049,.031),vec3f(.37,.294,.182),billow+.29*p.y);
    return select(vec4f(color,alpha*data.z),vec4f(.007,.009,.012,edge*edge*data.z),data.x<0.);
  }`,[b]);function le({hits:e,clock:o,noise:t,rocks:l,sun:s}){let r=n("source","vec4"),i=[r,n("motion","vec4"),n("slot","float"),e,o],f=new q;f.name="Fractured stone",f.positionNode=X(d,...i),f.fragmentNode=ee(v,p(d.add(r.xyx.mul(u(1,1,.47)))),p(r),s,...t,...l);let m=new q;return m.name="Forest dust",m.transparent=!0,m.depthWrite=!1,m.vertexNode=te(d,...i,Y,j),m.fragmentNode=oe(p(d.xy),p(re(...i)),...t),{rubble:f,dust:m}}var C=a(`
fn gust(p: vec3f, time: f32, hits: mat4x4f) -> vec3f {
  let breeze = sin(dot(p.xz, vec2f(.39,.31)) - time*1.84) + .47*sin(p.z*1.2-time*2.9);
  var drift = vec3f(.115,-.034,.059)*breeze;
  for (var i = 0; i < 4; i++) {
    let hit = hits[i];
    if (hit.w < .3) { continue; }
    let delta = p.xz - hit.xy;
    let d = length(delta);
    let age = time - hit.z - d/29.;
    if (age <= 0. || age > 1.2) { continue; }
    let wave = sin(13.*age)*exp(-age*3.9)*hit.w;
    let dir = delta/max(.01,d);
    drift += wave*vec3f(dir.x,.42,dir.y)*.48;
  }
  return drift;
}
`),se=a(`
fn beam(st: vec2f, world: vec3f, intensity: f32, time: f32, n: texture_2d<f32>, s: sampler) -> vec4f {
  let falloff = smoothstep(0.,.5,st.y)*(1.-smoothstep(.53,1.,st.y));
  let x = st.x-.5;
  let beam = exp(-x*x*27.)*(.79+.32*forgeField(n,s,vec2f(x*31.,time*.14)));
  let mist = forgeField(n,s,world.xz*.78+time*.079);
  return vec4f(vec3f(1.,.76,.34)*(.76+.53*mist),falloff*beam*intensity);
}
`,[k]),ae=a(`
fn turn(angle: f32) -> mat2x2f {
  let a = sin(angle);
  let b = cos(angle);
  return mat2x2f(b,a,-a,b);
}
`),ie=a(`
fn leaf(pos: vec3f, seed: vec4f, camera: vec3f, time: f32, hits: mat4x4f) -> vec3f {
  let home = vec3f(seed.x,0.,seed.y);
  var p = home;
  let t = time+seed.z;
  let phase = 11.*fract(t*(.42+.19*sin(seed.z))/11.);
  let aloft = smoothstep(0.,.48,phase)*(1.-smoothstep(10.5,11.,phase));
  let airborne = step(.62,seed.w);
  let sideways = vec2f(.32,-.15)*phase + vec2f(cos(t*1.62),sin(t*.96))*.72;
  p += (vec3f(sideways.x,11.-phase,sideways.y) + gust(home,time,hits))*airborne;
  var spin = airborne*t*(1.71+.61*sin(seed.z));
  for (var i = 0; i < 4; i++) {
    let q = hits[i];
    if (q.w < .26) { continue; }
    let delta = home.xz-q.xy;
    let d = length(delta);
    let age = (time-q.z-d/19.)/(.55+.17*cos(seed.z));
    let power = q.w*(1.-smoothstep(1.,6.7,d));
    let f = saturate(age);
    let slide = delta/max(d,.001)*power*f*(2.-f)*1.72;
    p += vec3f(slide.x,power*(2.74+sin(seed.z))*f*(1.-f),slide.y);
    spin += 6.2831853*f*step(.05,power);
  }
  let clear = smoothstep(2.2,6.8,distance(camera,p));
  let local = pos * (.076+.092*fract(17.1*seed.w))*mix(1.,aloft*clear,airborne);
  let xy = turn(spin)*local.xy;
  let xz = turn(seed.z+spin*1.21)*vec2f(xy.x,local.z);
  return p+vec3f(xz.x,xy.y,xz.y);
}
`,[C,ae]),ne=a(`
fn leafTint(seed: vec4f, time: f32, shade: f32) -> vec3f {
  let sun = .44+.31*cos(seed.z)+step(.62,seed.w)*(.37+.37*sin((time+seed.z)*2.1));
  return mix(vec3f(.41,.17,.014),vec3f(1.31,.92,.084),seed.w)*sun*shade;
}
`);function fe({sun:e,time:o,noise:t}){let l=n("shaft","vec4"),s=u(l.x,0,l.y),r=u(l.y.negate(),0,l.x).normalize(),i=l.z.mul(c().x.sub(.5)).mul(c().y.mul(-.58).add(1.28));return{positionNode:s.add(e.mul(c().y.mul(15)).div(e.y)).add(r.mul(i)),fragmentNode:se(c(),v,l.w,o,...t)}}function ce({time:e,hits:o}){let t=n("seed","vec4");return{positionNode:ie(d,t,g,e,o),fragmentNode:y(p(ne(t,e,c().y)),1)}}var me=a(`
fn circuit(t: f32, route: vec4f, bird: vec4f) -> vec3f {
  let weave = t*1.08 + route.z;
  let angle = route.x + t*route.y + .041*sin(weave+.16*bird.x);
  let radius = 19.2 + bird.y + 3.86*sin(weave) + .37*sin(1.38*t+bird.x);
  let lift = 1.-cos(t*(.83-.12*route.y)+route.w);
  let height = 3.23 + bird.z + lift*(1.27+.42*lift) + .41*sin(1.42*t+bird.x);
  return vec3f(radius*sin(angle),height,-radius*cos(angle));
}
`),de=a(`
fn flight(time: f32, route: vec4f, bird: vec4f, hits: mat4x4f) -> vec4f {
  var escape = vec3f(0.);
  var weight = 0.;
  var alarm = 0.;
  for (var i = 0; i < 4; i++) {
    let quake = hits[i];
    let age = time - quake.z;
    if (age < 0. || age > 2.6 || abs(quake.w) < .54) { continue; }
    let away = circuit(quake.z,route,bird).xz - quake.xy;
    let reach = length(away);
    let delay = .087 + .003*reach + .048*sin(bird.x);
    let force = smoothstep(.54,1.12,abs(quake.w))*(1.-smoothstep(19.,31.,reach));
    let scatter = force*smoothstep(delay,delay+.74,age)*(1.-smoothstep(1.02,2.56,age));
    let outward = away/max(.01,reach);
    let turn = 1.41*outward + vec2f(-outward.y,outward.x)*sin(2.7*bird.x);
    escape += scatter*vec3f(turn.x,2.18+.72*cos(bird.x),turn.y);
    weight += scatter;
    alarm = max(alarm,scatter);
  }
  return vec4f(circuit(time,route,bird) + escape/max(1.,weight),alarm);
}
`,[me]),pe=a(`
fn swift(pos: vec3f, route: vec4f, bird: vec4f, time: f32, hits: mat4x4f) -> vec3f {
  let dt = .103;
  let center = flight(time,route,bird,hits);
  let before = flight(time-dt,route,bird,hits).xyz;
  let after = flight(time+dt,route,bird,hits).xyz;
  let forward = normalize(after-before);
  let right = normalize(cross(forward,vec3f(0.,1.,0.)));
  let up = cross(right,forward);
  let acceleration = (after+before-2.*center.xyz)/(dt*dt);
  let bank = clamp(atan(dot(acceleration,right)/9.81),-.95,.95);
  let span = cos(bank)*right-sin(bank)*up;
  let back = cross(span,forward);
  let phase = time*(33.8+2.86*sin(bird.x))+bird.x+.93*sin(2.4*time+bird.x);
  let pulse = sin(2.27*time+bird.x)+.41*sin(4.36*time-bird.x);
  let flap = max(center.w,smoothstep(-.17,.49,pulse));
  var local = pos;
  if (abs(local.x) > .16) {
    let arm = min(.465,abs(local.x));
    let hand = abs(local.x)-arm;
    let shoulder = .105+.71*flap*sin(phase);
    let wrist = -.17+1.18*flap*sin(phase-.69);
    local.x = sign(local.x)*(arm*cos(shoulder)+hand*cos(wrist));
    local.y += arm*sin(shoulder)+hand*sin(wrist);
    local.z -= .18*hand*flap*max(0.,cos(phase));
  }
  let point = center.xyz - vec3f(0.,.014*flap*sin(phase),0.);
  return point + 1.96*bird.w*(span*local.x+back*local.y+forward*local.z);
}
`,[de]),ue=a(`
fn feathers(world: vec3f, shade: f32, sun: vec3f, eye: vec3f) -> vec4f {
  let n = normalize(cross(dpdy(world),dpdx(world)));
  let light = max(dot(n,sun),0.);
  let sky = .66 + .34*n.y;
  let dark = vec3f(.016,.021,.026)*sky + vec3f(.34,.24,.13)*light*light + vec3f(.055,.051,.043)*max(0.,-n.y);
  let mist = .18*smoothstep(9.,38.,distance(eye,world));
  return vec4f(mix(dark*shade,vec3f(.118,.167,.16),mist),1.);
}
`);function ve({time:e,hits:o,sun:t}){return{positionNode:pe(d,n("route","vec4"),n("bird","vec4"),e,o),fragmentNode:ue(v,n("plumage","float"),t,g)}}var he=a(`
fn mottling(p: vec3f, w: vec3f, n: texture_2d<f32>, s: sampler) -> f32 {
  return dot(w,vec3f(forgeField(n,s,p.zy),forgeField(n,s,p.xz),forgeField(n,s,p.xy)));
}
`,[k]),xe=a(`
fn cliff(world: vec3f, normal: vec3f, exposure: f32, sun: vec3f, noise: texture_2d<f32>, s: sampler,
         rock: texture_2d<f32>, r: sampler, bump: texture_2d<f32>, m: sampler) -> vec4f {
  let p = world * vec3f(.31,.26,.31);
  // Framebuffer Y increases downwards on WebGPU. Reverse the derivative
  // cross so the cliff face still reinforces the geometric normal.
  let face = normalize(cross(dpdy(world),dpdx(world)));
  var n = normalize(mix(normal,face,.24));
  let slab = sampleStone(p,n*n,rock,r,bump,m);
  let base = slab[0];
  let detail = slab[1];
  let weather = .65*mottling(world*1.94,n*n,noise,s) + .35*mottling(world*7.3,n*n,noise,s);
  let grain = mottling(world*48.,n*n,noise,s);
  var moss = smoothstep(.46,.84,weather+.19*n.y+base.g-base.b);
  moss *= smoothstep(-.25,.56,n.y+.26*(grain-.5)+.29*(weather-.5));
  let upper = smoothstep(1.,6.8,world.y);
  let stone = base.g*vec3f(.37,.48,.47);
  let leaves = mix(vec3f(.081,.164,.042),vec3f(.147,.214,.05),upper);
  let lichen = mix(vec3f(.023,.057,.021),leaves,weather)*(.22+2.9*base.g+.88*grain);
  n = normalize(n+(detail-n*dot(n,detail))*.75);
  let uv = world.xz - sun.xz*world.y/sun.y;
  let beam = max(0.,dot(sun,n))*smoothstep(.28,.7,forgeCloud(noise,s,uv*.42+73.));
  let light = vec3f(.47,.65,.79)*(.7+.3*n.y) + vec3f(2.21,1.78,1.03)*beam + vec3f(.36,.25,.104)*upper*moss;
  let rgb = mix(stone,lichen,moss)*light*exposure;
  let mist = .16+.27*(1.-smoothstep(-.42,2.4,world.y));
  return vec4f(mix(rgb,vec3f(.055,.137,.161),mist),1.);
}
`,[he,b,_]),ge=a(`
fn waterfall(st: vec2f, stream: vec2f, n: texture_2d<f32>, s: sampler) -> vec4f {
  let t = st.y;
  var p = stream;
  let billow = forgeField(n,s,p*vec2f(3.8,6.6));
  let bed = forgeField(n,s,vec2f(5.3*p.x,1.2*t));
  p.x += (.018+.19*t)*(billow-.5);
  let ribbons = forgeField(n,s,p*vec2f(9.,1.4));
  let strands = forgeField(n,s,p*vec2f(37.,8.));
  let beads = forgeField(n,s,p*vec2f(78.,41.));
  let density = .24*bed+.32*ribbons+.24*strands+.12*beads+.08*billow;
  let edge = abs(2.*st.x-1.);
  var volume = 1.-smoothstep(.5,.99,edge+(billow-.5)*(.24+.26*t));
  volume *= (1.-smoothstep(.86,1.,edge))*smoothstep(.01,.095,t+.055*(bed-.5));
  let white = smoothstep(.34,.73,density+.072*(strands-.5));
  let deep = vec3f(.025,.167,.196);
  let froth = vec3f(.86,1.11,1.16)*(.51+.38*strands+.17*beads);
  let opacity = volume*(.24+.74*smoothstep(.265,.63,density))*(1.-.42*smoothstep(.56,1.,t));
  return vec4f(mix(deep,froth,white),opacity);
}
`,[k]),ye=a(`
fn spindrift(local: vec2f, seed: f32, alpha: f32, foam: f32, time: f32, n: texture_2d<f32>, s: sampler) -> vec4f {
  let plume = max(0.,1.-dot(local,local));
  let curl = forgeField(n,s,6.*local+vec2f(seed,-time*1.43));
  let vapor = forgeField(n,s,17.*local+vec2f(seed,-time*3.22));
  var opacity = alpha*plume*plume*(.084+.18*curl+.061*vapor);
  if (foam > 0.) {
    let d = length(local)+.16*curl;
    let wave = .5+.5*sin(34.*d-5.6*time);
    opacity = plume*smoothstep(.23,.79,.41*plume+.48*vapor+.26*wave);
  }
  return vec4f(vec3f(.43,.72,.78),opacity);
}
`,[k]);function we({sun:e,noise:o,rocks:t}){let l=H.mul(y(n("normal","vec3"),0)).xyz;return{fragmentNode:xe(v,p(l),n("exposure","float"),e,...o,...t)}}function be({time:e,noise:o}){let t=n("stream","vec2").sub(L(0,e)),l=t.y.mul(16).add(t.x.mul(6.4)).sin(),s=c().y.mul(l.mul(.065).add(t.y.mul(8).add(t.x).sin().mul(.075))),r=c().y.mul(.073).add(.017).mul(t.x.mul(18).add(t.y.mul(11)).add(l).sin());return{positionNode:d.add(u(s,0,r)),fragmentNode:ge(c(),p(t),...o)}}function ze({time:e,noise:o}){let t=n("source","vec4"),l=n("motion","vec4"),s=d.xy,r=e.mul(l.x).add(l.z).fract(),i=t.w.mul(r.add(.6)),f=u(l.y,t.w.mul(l.y.add(.76)),t.w.mul(.54)).mul(r),m=R.mul(y(t.xyz.add(f),1)).add(y(s.mul(i).mul(L(1.45,1)),0,0)),S=t.xyz.add(u(s.x.mul(t.w),0,s.y.mul(l.w))),F=l.w.greaterThan(0),z=r.smoothstep(0,.28).mul(r.smoothstep(.38,1).oneMinus());return{vertexNode:j.mul(F.select(R.mul(y(S,1)),m)),fragmentNode:ye(p(s),l.z,p(F.select(1,z)),l.w,e,...o)}}var ke=a(`
fn farBank(p: vec3f, sky: vec2f, shore: texture_2d<f32>, s: sampler, shrine: texture_2d<f32>, h: sampler) -> vec4f {
  let height = (p.y+.42)/40.;
  let u = (sky.x-.35)*.63661977;
  let forest = vec2f(.06+.88*(2.*fract((u+.5)*.5)-.5),sky.y);
  let temple = vec2f(.06+.88*(2.*fract((u-.5)*.5)-.5),sky.y);
  let blend = smoothstep(-.18,.18,-sin(3.14159265*u));
  let tree = mix(textureSample(shore,s,forest).rgb,textureSample(shrine,h,temple).rgb,blend);
  let overhead = vec2f(.535,.821) + p.xz*vec2f(.006,.004);
  let crown = mix(tree,textureSample(shore,s,overhead).rgb,smoothstep(.452,.508,height));
  let wet = 1. - smoothstep(0.,.135,height);
  let mist = mix(vec3f(.038,.103,.116),vec3f(.105,.178,.163),wet);
  let leaves = crown * mix(vec3f(.58,.74,.78),vec3f(1.7,1.42,.94),smoothstep(.05,.36,height));
  return vec4f(mix(leaves,mist,.067+.094*wet),1.);
}
`),Fe=a(`
fn pool(world: vec3f, camera: vec3f, sun: vec3f, time: f32, hits: mat4x4f,
        n: texture_2d<f32>, s: sampler, image: texture_cube<f32>, probe: sampler) -> vec4f {
  let p = world.xz;
  let t = time * vec2f(.87,-.53);
  let ripples = vec2f(forgeField(n,s,p*vec2f(4.,7.)+t),forgeField(n,s,p.yx*vec2f(6.,3.)-t))-.5;
  let swell = vec2f(forgeField(n,s,p*.87+t*.28),forgeField(n,s,p.yx*.54-t*.17))-.5;
  var slope = .047*ripples + .052*swell;
  for (var i = 0; i < 4; i++) {
    let q = hits[i];
    if (q.w == 0.) { continue; }
    let delta = p - q.xy;
    let d = length(delta);
    let front = d - (time-q.z)*29.;
    slope += .085*q.w*(delta/max(.001,d))*sin(front*6.)*exp(-front*front*.28);
  }
  let normal = normalize(vec3f(slope.x,1.,slope.y));
  let eye = normalize(camera-world);
  let ray = reflect(-eye,normal);
  let b = dot(p,ray.xz);
  let a = max(.001,dot(ray.xz,ray.xz));
  let r = max(30.,length(p)+2.);
  let dist = (sqrt(max(.0,b*b-a*(dot(p,p)-r*r)))-b)/a;
  let dir = world + ray*dist;
  // WebGPU's cube camera uses the opposite horizontal convention.
  let direction = vec3f(-dir.x,max(-.8,dir.y-.38+5.*slope.x),dir.z);
  let sky = textureSampleBias(image,probe,direction,.32).rgb;
  let fresnel = pow(1.-saturate(dot(normal,eye)),4.);
  let light = smoothstep(.31,.69,forgeCloud(n,s,.235*p+t*.052));
  let gleam = pow(max(0.,dot(ray,sun)),110.);
  let depth = mix(vec3f(.006,.084,.092), vec3f(.008,.45,.37), light);
  let water = mix(depth,sky*1.31,.27+.52*fresnel)*mix(.43,1.,smoothstep(14.35,16.,length(p)));
  let glint = vec3f(.36,.48,.38)*pow(max(0.,ripples.x+ripples.y),4.) + vec3f(2.2,2.,1.5)*gleam;
  return vec4f(water + glint,1.);
}
`,[b]);function qe({uniforms:e}){let o=w(e.uShore.value),t=w(e.uShrine.value);return{fragmentNode:ke(v,c(),o,x(o),t,x(t))}}function Se({uniforms:e,sun:o,time:t,hits:l,noise:s}){let r=Z(e.uReflections.value);return{fragmentNode:Fe(v,g,o,t,l,...s,r,x(r))}}var _e=a(`
fn bark(world: vec3f, normal: vec3f, st: vec2f, eye: vec3f, sun: vec3f, n: texture_2d<f32>, s: sampler,
        rock: texture_2d<f32>, r: sampler, relief: texture_2d<f32>, m: sampler) -> vec4f {
  var p = st * vec2f(1.8,.39);
  p.x += .054*sin(p.y*5.) + .15*forgeCloud(n,s,p*2.);
  let wood = textureSample(rock,r,p).g;
  let grain = textureSample(relief,m,p).xy-.5;
  let face = normalize(normal + vec3f(grain.x,grain.y,-grain.x)*.87);
  let rings = .64*forgeCloud(n,s,p*6.) + .36*forgeField(n,s,p*35.);
  let root = 1.-smoothstep(.72,2.6,world.y);
  let growth = forgeCloud(n,s,world.xz*2.2+world.y);
  let dry = smoothstep(.17,.53,growth-.28*face.y-.14*root);
  let fiber = vec3f(.162,.078,.035)*(.31+wood*3.3)*smoothstep(.16,.66,rings);
  let moss = vec3f(.077,.123,.017)*(.27+wood*3.6)*(.46+.83*forgeField(n,s,p*47.));
  let top = smoothstep(-.26,.98,face.y);
  let lit = smoothstep(.31,.71,forgeCloud(n,s,world.xz*.73-world.y*.66));
  let rim = pow(1.-saturate(dot(normalize(eye-world),face)),3.);
  let direct = max(0.,dot(face,sun));
  let light = vec3f(.74,.82,.97)*(.67+.41*top) + vec3f(4.7,3.68,1.8)*direct*lit;
  let color = mix(moss,fiber,dry)*light + vec3f(.55,.38,.14)*rim*lit*direct;
  return vec4f(mix(color,vec3f(.061,.111,.107),.134),1.);
}
`,[b]),T=a(`
fn canopyLight(world: vec3f, sun: vec3f, time: f32, n: texture_2d<f32>, s: sampler) -> f32 {
  let q = world.xz - sun.xz * (world.y / max(.25,sun.y));
  return smoothstep(.43,.64,forgeCloud(n,s,q*.92+.04*sin(q.yx+time*.6)));
}
`,[b]),U=a(`
fn moisture(color: vec3f, eye: vec3f, world: vec3f) -> vec4f {
  let d = max(0.,distance(eye,world)-7.);
  return vec4f(mix(color,vec3f(.104,.194,.181),1.-exp(-d*.009)),1.);
}
`),Ne=a(`
fn forestRock(world: vec3f, normal: vec3f, tint: vec3f, camera: vec3f, sun: vec3f, time: f32,
              noise: texture_2d<f32>, s: sampler, base: texture_2d<f32>, r: sampler,
              bump: texture_2d<f32>, m: sampler) -> vec4f {
  var n = normalize(normal);
  let p = world * .42;
  let tile = sampleStone(p,n*n*n*n,base,r,bump,m);
  let albedo = tile[0];
  let relief = tile[1];
  let grain = forgeField(noise,s,world.xz*104.+48.*world.y);
  let growth = forgeCloud(noise,s,p.xz*8.+p.y*5.) + .13*grain + .21*n.y;
  let moss = smoothstep(.58,.78,growth+1.35*(albedo.g-albedo.b));
  n = normalize(n + (relief - n*dot(relief,n))*.96);
  let eye = normalize(camera-world);
  let facing = max(0.,dot(sun,n));
  let rim = pow(1.-saturate(dot(eye,n)),3.);
  let light = canopyLight(world,sun,time,noise,s);
  let dry = smoothstep(-.42,-.07,world.y+grain*.038);
  let stone = vec3f(.95,.98,1.06) * dot(albedo,vec3f(.26,.65,.09));
  let lichen = vec3f(.111,.159,.019) * (.34+.86*grain+3.*albedo.g);
  let surface = mix(stone,lichen,max(moss*dry,step(.001,tint.g-tint.r)));
  let lighting = vec3f(.41,.54,.71)*(.61+.42*n.y) + vec3f(1.94,1.53,.76)*light*facing;
  let glint = pow(max(0.,dot(n,normalize(eye+sun))),24.);
  let color = surface*lighting*(.38+.62*dry) + vec3f(.96,.81,.54)*light*(.14*glint*(1.-moss)+.09*rim*facing);
  return moisture(color*tint,camera,world);
}
`,[T,U,_]),Ce=a(`
fn foliage(world: vec3f, tint: vec3f, camera: vec3f, sun: vec3f, time: f32,
           noise: texture_2d<f32>, s: sampler) -> vec4f {
  let n = normalize(cross(dpdy(world),dpdx(world)));
  let beam = canopyLight(world,sun,time,noise,s);
  let side = abs(dot(n,sun));
  let scatter = max(0.,dot(normalize(world-camera),sun));
  let light = vec3f(.42,.63,.66) + vec3f(1.78,1.46,.64)*beam*(.39+side*.92+scatter*scatter);
  return moisture(tint*light,camera,world);
}
`,[T,U]);function Re({sun:e,noise:o,rocks:t}){return{fragmentNode:_e(v,n("normal","vec3"),c(),g,e,...o,...t)}}function $e({time:e,hits:o}){let t=d,l=t.add(C(t,e,o).mul(c().y.mul(.32).add(.48))),s=e.mul(4.1).add(l.z.mul(4.6)).add(l.x.mul(2)).sin(),r=I(u(.012,.045,.009),u(.88,.93,.067),c().x).mul(c().y.mul(.54).add(.61));return{positionNode:l.add(u(0,c().y.mul(.036).mul(s),0)),fragmentNode:y(p(r),1)}}function je({sun:e,time:o,noise:t,rocks:l}){let s=n("normal","vec3"),r=n("tint","vec3");return{fragmentNode:Ne(v,s,r,g,e,o,...t,...l)}}function Le({time:e,hits:o,sun:t,noise:l}){let s=J,r=s.z.mul(5.3).sub(e.mul(2.8)).sin(),i=C(s,e,o).mul(.44).add(u(.018,-.007,.01).mul(r));return{positionNode:s.add(i.mul(d.y.max(0))),fragmentNode:Ce(v,n("tint","vec3"),g,t,e,...l)}}var Te=new Map([["Far bank",qe],["Mossy ledges",we],["Waterfall",be],["Waterfall spray",ze],["Forest rocks",je],["Understory",Le],["Tree bark",Re],["Tree canopy",$e],["Lake",Se],["Sun shafts",fe],["Blowing leaves",ce],["Swifts",ve]]);function M(e){let o=w(e.uNoise.value),t=w(e.uRock.value),l=w(e.uRockNormal.value),{uTime:s}=e;return{uniforms:e,time:s.isNode?s:h(0).onRenderUpdate(()=>s.value),hits:V(...e.uQuakes.value.map(r=>h(r))),sun:h(e.uSun.value),noise:[o,x(o)],rocks:[t,x(t),l,x(l)]}}function B(e,o,t){let l=M(t);function s(r){if(!r.isMesh)return;let i=r.material,f=Te.get(i.name);if(!f)throw new Error("Missing forest material "+i.name);let m=new q().copy(i);Object.assign(m,f(l),{fog:!1}),r.material=m,i.dispose()}for(let r=o;r<e.children.length;r++)e.children[r].traverse(s)}function*Ue(e,o){let t=e.children.length;yield*D.exterior(e,o),B(e,t,o)}function Me(e,o){let t=e.children.length;O(e,o),P(e,o),W(e,o),B(e,t,o)}var Be=a(`
  fn forestContact(p: vec2f, center: vec3f, size: f32) -> f32 {
    let d = p - center.xz;
    return exp(-dot(d,d)/(size*size) - max(0.,center.y)*1.18);
  }`),De=a(`
  fn forestOpening(p: vec2f, sun: vec3f, t: f32, n: texture_2d<f32>, s: sampler) -> f32 {
    let axis = normalize(sun.xz);
    var q = vec2f(dot(p,axis)*sun.y,dot(p,vec2f(-axis.y,axis.x)));
    let gap = forgeField(n,s,.47*q+11.3);
    q += vec2f(.058,.03)*sin(.79*t + q.yx*.75);
    let branches = .56*forgeField(n,s,q*1.64)+.44*forgeField(n,s,q*3.83);
    let leaves = .61*forgeField(n,s,q*8.17)+.39*forgeField(n,s,q*17.3);
    let threshold = .625-.115*smoothstep(2.,7.,length(p));
    return smoothstep(threshold-.06,threshold+.08,.43*gap+.32*branches+.25*leaves)*(.46+.54*gap);
  }`,[k]),Oe=a(`
  fn forestFractures(color: vec3f, p: vec2f, joint: f32, weather: f32, grain: f32,
    hits: mat4x4f, t: f32, n: texture_2d<f32>, s: sampler) -> vec3f {
    var shade = 0.;
    var light = 0.;
    for (var i = 0; i < 4; i++) {
      let hit = hits[i];
      if (hit.w <= 0.) { continue; }
      let age = t - hit.z;
      let delta = (p - hit.xy)/hit.w;
      let r = length(delta);
      if (r > 3.5 || r*hit.w > age*23.) { continue; }
      let reach = smoothstep(0.,.067,age-.041*r*hit.w);
      let tear = .39*(textureSampleLevel(n,s,delta*(5.7/256.),0.).r-.5)
               + .08*(textureSampleLevel(n,s,p*(23./256.),0.).r-.5);
      let a = atan2(delta.y,delta.x+.00001)+dot(hit.xy,vec2f(.376,.82));
      let spoke = abs(fract(a*1.750704+tear+.17*sin(4.*a+r))-.5);
      let split = .036+.035*grain+.076*(1.-smoothstep(.15,1.42,r));
      let extent = 1.-smoothstep(1.32,2.98,r+.44*cos(5.*a)+.62*weather);
      let cracks = (1.-smoothstep(split*.28,split,spoke))*extent;
      let basin = 1.-smoothstep(.73,1.69,r+tear);
      let rim = 1.-smoothstep(.05,.39,abs(r-1.26+tear));
      let broken = max(cracks,max(.94*joint*basin,.61*rim));
      shade = max(shade,reach*min(.975,.45*basin+.89*broken));
      let wave = (r-age*13.+tear)*4.;
      light += hit.w*(broken*exp(-age*6.)*reach+.3*exp(-wave*wave)*extent);
    }
    return mix(color,vec3f(.011,.006,.004)*grain,shade)+light*vec3f(.94,.43,.13);
  }`),Pe=a(`
  fn forestFloor(world: vec3f, camera: vec3f, sun: vec3f, shadow: f32, hero: vec3f, enemy: vec3f,
    t: f32, hits: mat4x4f, source: vec3f, lamp: vec3f, n: texture_2d<f32>, s: sampler,
    stone: texture_2d<f32>, b: sampler, rock: texture_2d<f32>, r: sampler,
    bump: texture_2d<f32>, m: sampler) -> vec4f {
    let p = world.xz;
    let radius = length(p);
    let rim = smoothstep(8.6,14.6,radius);
    let erosion = vec2f(forgeField(n,s,p*.61),forgeField(n,s,p.yx*.74+9.1))-.5;
    let weather = forgeField(n,s,p*1.38)*.67+forgeField(n,s,p*4.21)*.33;
    let grain = forgeField(n,s,p*61.);
    let uv = (p+.42*erosion+.047*(weather-.5))*vec2f(.103,.127);
    let albedo = textureSample(stone,b,uv).rgb;
    let bevel = vec2f(.00126,0.);
    let slope = albedo.g-vec2f(textureSample(stone,b,uv+bevel).g,textureSample(stone,b,uv+bevel.yx).g);
    let joint = 1.-smoothstep(.012,.048,albedo.g);
    let rockUv = p*.196+.023*erosion;
    let mineral = textureSample(rock,r,rockUv).rgb;
    let relief = textureSample(bump,m,rockUv).xy*2.-1.;
    let tilt = slope*3.35+relief*(.29+.23*rim);
    let normal = normalize(vec3f(tilt.x,1.,tilt.y));
    let damp = smoothstep(.41,.76,weather+.32*erosion.y);
    let growth = smoothstep(.018,.098,mineral.g-mineral.b);
    let moss = smoothstep(.34,.87,.56*joint+.56*rim+.32*growth+.36*damp+.25*(grain-.5));
    let slab = mix(albedo,vec3f(albedo.g),.34)*(1.03+.47*(weather-.5)+.36*(grain-.5))*(.77+1.9*min(mineral.g,.29));
    let lichen = vec3f(.47,.62,.094)*(.033+min(mineral.g,.24))*(.63+.86*grain);
    let base = mix(slab,lichen,moss)*(1.-.22*joint)*(1.-.16*damp);
    let eye = normalize(camera-world);
    let gloss = pow(max(dot(normal,normalize(eye+sun)),0.),mix(22.,74.,damp));
    let sky = vec3f(1.12,1.2,1.4)*(.46+.54*shadow)*(1.-.38*rim);
    let direct = vec3f(7.2,5.5,3.2)*forestOpening(p,sun,t,n,s)*shadow*mix(.28,1.,smoothstep(2.2,6.,radius));
    var lit = base*(sky+direct*max(dot(normal,sun),0.));
    lit += direct*gloss*(.014+.051*damp)*(1.-moss);
    let fresnel = pow(1.-saturate(dot(normal,eye)),4.);
    lit += forgeHammerLight(source,lamp,world,base,normal,reflect(-eye,normal),damp*(1.-moss),fresnel,grain);
    lit *= (1.-.81*forestContact(p,hero,.59))*(1.-.88*forestContact(p,enemy,.98));
    lit = forestFractures(lit,p,joint,weather,grain,hits,t,n,s);
    let mist = .24*smoothstep(8.,26.,distance(world,camera));
    return vec4f(mix(lit,vec3f(.111,.166,.162),mist),1.);
  }`,[De,Be,Oe,G]);function We(e,o,t,l,s){let{sun:r,clock:i,hits:f,noise:m,stone:S,rocks:F}=o,z=new q;return z.name="Forest stone",z.fragmentNode=Pe(v,g,r,t.r,h(e.uHero.value),h(e.uBoss.value),i,f,l,s,...m,...S,...F),z}async function Ae(e,o,t,l){let s=[];o.traverse(r=>{r.isMesh&&r.frustumCulled&&(s.push(r),r.frustumCulled=!1)});try{await e.compileAsync(o,t,l)}finally{for(let r of s)r.frustumCulled=!0}}function Ee(e){let o=h(new $),t=h(new $),l=h(0),s;return{clock:l,exterior:Ue,prepare:Ae,CubeTarget:E,foreground(r,i){Me(r,i),s={...M(i),clock:l};let f=new K;return A(f,i,le(s)),r.add(f),f},floor(r){let i=w(r.uStone.value);return s.stone=[i,x(i)],We(r,s,e,o,t)},reset(){t.value.setScalar(0)},setLight(r,i){o.value.copy(r),t.value.copy(i)}}}export{Ee as forestView};
