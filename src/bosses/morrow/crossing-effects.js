/** @import * as Mo from './stage-types.ts' */
// 跨越和追逐的轨迹、光带与镜面标记。
/** @import * as THREE from 'three' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
/** @import * as PlatformTypes from '../../../types/platform.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as CombatTypes from '../../../types/combat.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as BoundariesTypes from '../../../types/boundaries.ts' */
import { a as ie } from '../../shaders/forge-glsl.js'
import { seededRandom } from '../../core/random.ts'
import { c as Ps, d as Ft } from '../../animation/locomotion.js'
import { O as Li } from '../../skills/techniques.js'
import { b as dr, c as mp, d as fo } from '../../input/pointer.js'
import {
  Be as InstancedBufferGeometry,
  Gc as Vector2,
  Mc as Vector4,
  Qc as Matrix4,
  Sd as Aa,
  Tc as Group,
  _d as ShaderMaterial,
  dd as ce,
  fd as BufferGeometry,
  j as ze,
  l as _i,
  m as Rt,
  nd as Mesh,
  sd as InstancedBufferAttribute,
  ue as PointLight,
} from '../../vendor/three-webgl.js'
import { boundTraversalValue, easeTraversalRange, Hn } from './traversal-math.js'
import { gt, Vp, Zp, Gs, Os, Sn, Vn, Jp, Bl, jp, eh, nh, rh } from './journey.js'
import { wr, Ue, groundOffset, yh, Ax, vertexShader2, fragmentShader2, set3 } from './reflection.js'

function zh(/** @type {THREE.Group} */ t, /** @type {THREE.WebGLRenderer} */ e, /** @type {ContractsTypes.ForgeUniforms} */ n, /** @type {PresentationTypes.Hall} */ a, /** @type {THREE.CubeTexture} */ i) {
  let group = new Group()
  ;((group.name = 'Morrow | Suspended mirror'), t.add(group))
  let clock = {
      value: 0,
    },
    uniforms = {
      uWay: {
        value: new Vector4(),
      },
      uTurn: {
        value: new Vector4(),
      },
      uShear: {
        value: new Vector2(),
      },
      uStress: {
        value: 0,
      },
      uPlayer: n.uPlayer,
      uCracks: /** @type {THREE.ShaderMaterial & {uniforms:{uCracks:PresentationTypes.Cracks}}} */ (a.floor.material).uniforms.uCracks,
      uSky: {
        value: i,
      },
    },
    mesh = new Mesh(
      Ax(),
      new ShaderMaterial({
        vertexShader: vertexShader2,
        fragmentShader: fragmentShader2,
        defines: {
          STATIC_MIRROR: 1,
        },
        uniforms: {
          ...uniforms,
          textureMatrix: {
            value: new Matrix4(),
          },
        },
      }),
    )
  ;((mesh.rotation.x = -Math.PI / 2), (mesh.position.y = groundOffset), group.add(mesh))
  let shader = {
      vertexShader: vertexShader2,
      fragmentShader: fragmentShader2,
      uniforms: {
        color: {
          value: null,
        },
        tDiffuse: {
          value: null,
        },
        textureMatrix: {
          value: new Matrix4(),
        },
      },
    },
    f = wr(mesh, {
      shader,
      uniforms,
      clock,
      rate: 1,
      width: 1152,
      height: 1152,
      clipBias: 3e-4,
    })(!!e.extensions.has('EXT_color_buffer_float'))
  ;((f.material.side = ze), (f.renderOrder = -2))
  let d = yh(group, uniforms.uCracks),
    /** @type {number|undefined} */ p,
    h = (/** @type {CrossingTypes.Traverse|null} */ action, /** @type {boolean} */ v) => {
      if (
        ((group.visible =
          action?.tier === 'nightmare' &&
          set3.has(action.beat) &&
          (action.beat !== 'rise' || action.t > 3) &&
          (action.beat !== 'launch' || action.t < 1.6)),
        (!group.visible || /** @type {CrossingTypes.Traverse} */ (action).front < 0) && (p = void 0),
        !group.visible)
      )
        return
      ;(/** @type {CrossingTypes.Traverse} */ (action).front > 0 && /** @type {CrossingTypes.Traverse} */ (action).stage !== 'miss' && !/** @type {CrossingTypes.Traverse} */ (action).air && (p ??= /** @type {CrossingTypes.Traverse} */ (action).clock),
        uniforms.uShear.value.set(/** @type {CrossingTypes.Traverse} */ (action).front, p == null ? -1 : /** @type {CrossingTypes.Traverse} */ (action).clock - p),
        clock.value++)
      let x = /** @type {CrossingTypes.Traverse} */ (action).beat === 'rise' ? 1 - easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).t, 3, 5) : 0,
        g = /** @type {CrossingTypes.Traverse} */ (action).beat === 'launch' ? easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).t, 0, 1.6) : 0,
        y = /** @type {CrossingTypes.Traverse} */ (action).stage === 'miss' && /** @type {CrossingTypes.Traverse} */ (action).beat === 'stairs' && /** @type {CrossingTypes.Traverse} */ (action).d >= 129 ? easeTraversalRange(/** @type {CrossingTypes.Traverse} */ (action).retry, 0, 0.6) : 0
      ;((uniforms.uStress.value = /** @type {CrossingTypes.Traverse} */ (action).stress),
        uniforms.uWay.value.set(/** @type {CrossingTypes.Traverse} */ (action).d, /** @type {CrossingTypes.Traverse} */ (action).lane, /** @type {CrossingTypes.Traverse} */ (action).pulse, +!v),
        uniforms.uTurn.value.set(x, g, /** @type {CrossingTypes.Traverse} */ (action).open ? /** @type {CrossingTypes.Traverse} */ (action).openAge : -1, y),
        d(/** @type {CrossingTypes.Traverse} */ (action), v, g))
    }
  return (
    (h.dispose = () => {
      ;(group.removeFromParent(),
        group.traverse((/** @type {Mo.CrossingMesh} */ mesh2) => {
          ;(mesh2.isReflector && mesh2.dispose?.(), mesh2.geometry?.dispose?.(), mesh2.material?.dispose?.())
        }))
    }),
    h
  )
}
function ql(/** @type {Mo.GeometryScript} */ t) {
  let e = seededRandom(190207),
    /** @type {number[]} */
    n = [],
    /** @type {number[]} */ a = [],
    /** @type {number[]} */ i = [],
    /** @type {number[]} */ r = []
  function o(/** @type {number[]} */ c, /** @type {number[]} */ l, /** @type {number[]} */ u, f = 0) {
    let d = (c[0] + l[0] + u[0]) / 3,
      p = (c[1] + l[1] + u[1]) / 3,
      h = (c[2] + l[2] + u[2]) / 3,
      m = e()
    for (let v of [c, l, u]) (n.push(...v), a.push(d, p, h, m), r.push(f))
    i.push(1, 0, 0, 1, 0, 0)
  }
  t(o, e)
  let bufferGeometry = new BufferGeometry()
  return (
    bufferGeometry.setAttribute('position', new ce(n, 3)),
    bufferGeometry.setAttribute('center', new ce(a, 4)),
    bufferGeometry.setAttribute('edge', new ce(i, 2)),
    bufferGeometry.setAttribute('tag', new ce(r, 1)),
    bufferGeometry
  )
}
function _x(/** @type {Mo.Triangle} */ t, /** @type {()=>number} */ e) {
  let a = Array.from(
      {
        length: 48,
      },
      (r, o) => ((o + e() * 0.47) * Math.PI * 2) / 48,
    ),
    i
  for (let r of [0.084, 0.19, 0.37, 0.54, 0.66, 0.79, 0.91, 1]) {
    let o = a.map((s) => {
      let angle = s + 0.044 * (e() - 0.5),
        l = Ue * (r === 1 ? 1 : r + (e() - 0.5) * 0.084)
      return [l * Math.cos(angle), l * Math.sin(angle), 0]
    })
    for (let s = 0; s < 48; ++s) {
      let c = (s + 1) % 48
      i ? (t(i[s], o[s], o[c]), t(i[s], o[c], i[c])) : t([0, 0, 0], o[s], o[c])
    }
    i = o
  }
}
function Lx(/** @type {Mo.Triangle} */ t, /** @type {()=>number} */ e) {
  for (let [a, i, r, o, s] of [
    [-5.9, 1.5, -2, 1.62, 0.97],
    [5.1, 0.18, 1.75, 1.37, 1.04],
    [2.9, 3, -5.1, 1.29, 0.9],
    [-2, 0, -0.8, 3.28, 1.12],
  ]) {
    let l = Array.from(
      {
        length: 11,
      },
      (u, f) => {
        let angle = ((f + e() * 0.37) * Math.PI * 2) / 11
        return [a + Math.cos(angle) * o * (0.86 + e() * 0.3), i + groundOffset, r + Math.sin(angle) * s]
      },
    )
    for (let index = 0; index < 11; index++) {
      let f = l[index],
        d = l[(index + 1) % 11]
      ;(t([a, i + groundOffset, r], f, d, 1), t(f, d, [a - o * 0.32, i - 0.74, r + 0.37], 2))
    }
  }
  let n = [
    [-0.82, 1],
    [-0.11, 0.1],
    [0.68, 0.63],
    [0.64, 0.98],
    [0.49, 2.12],
    [-0.28, 2.54],
    [-0.55, 1.724],
  ].map(([a, i]) => [a, i, -1.85])
  for (let index2 = 0; index2 < n.length; index2++) t([0, 1.38, -1.85], n[index2], n[(index2 + 1) % n.length], 3)
  for (let index3 = 0; index3 < 580; index3++) {
    let angle = e() * Math.PI * 2,
      r = 4.3 + e() ** 2 * 11,
      o = Math.cos(angle) * r,
      s = 1 + Math.sin(angle) * r,
      c = e() * 16 - 8,
      l = 0.014 + 0.86 * e() ** 8,
      u = l * (0.14 + 0.54 * e())
    t([o - u, s, c], [o + 0.67 * u, s - 0.52 * l, c - 0.36 * l], [o + u, s + l, c + u], 4)
  }
}
var Ah = `
  varying vec3 vWorld, vEdge;
  varying vec4 vCut;
  uniform samplerCube uSky;
  uniform float uTime, uMotion;
  const vec3 silver = vec3(.45,.72,1.);
  const vec3 gold = vec3(1.53,.72,.24);
  const vec3 pearl = vec3(1.,.91,.76);
`,
  Ch = `
  ${Ah}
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
`,
  _h = `
  ${Ah}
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
`,
  Sh = `
  ${Ch}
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
      float release = max(0.,uTime-${Hn}-(pane ? .0 : .034*r));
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
`,
  Ph = `
  ${_h}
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
      float shock = uTime-${Hn};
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
    ${ie}
  }
`
function Th(/** @type {boolean} */ t) {
  return ql((e, n) => {
    let a = t ? 6 : 13
    for (let i of t ? [-4, 0, 4] : [-1, 1]) {
      let r
      for (let index = 0; index <= 6; index++) {
        let s = []
        for (let index2 = 0; index2 <= a; index2++) {
          let l = (index2 + (index2 && index2 < a ? 0.7 * (n() - 0.5) : 0)) / a,
            u = (index + (index && index < 6 ? 0.61 * (n() - 0.5) : 0)) / 6,
            f = t ? l * 2 - 1 : l * 18,
            d = (2 * u - 1) * (t ? 3 : 4.6)
          ;(s.push([f, d, 0]), !(!r || !index2) && (e(r[index2 - 1], s[index2 - 1], s[index2], i), e(r[index2 - 1], r[index2], s[index2], i)))
        }
        r = s
      }
    }
  })
}
var Rx = `
  ${Ch}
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
`,
  Fx = `
  ${_h}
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
    ${ie}
  }
`
function Lh(/** @type {THREE.Group} */ t, /** @type {THREE.CubeTexture} */ e) {
  let uMotion = {
    value: 1,
  }
  function a(/** @type {string} */ l, /** @type {THREE.BufferGeometry} */ u, /** @type {string} */ vertexShader3, /** @type {string} */ fragmentShader3, /** @type {Record<string,THREE.IUniform>} */ p) {
    let shaderMaterial = new ShaderMaterial({
        vertexShader: vertexShader3,
        fragmentShader: fragmentShader3,
        uniforms: {
          uSky: {
            value: e,
          },
          uMotion,
          uTime: {
            value: 0,
          },
          ...p,
        },
        side: ze,
        transparent: !0,
        depthWrite: !1,
        forceSinglePass: !0,
      }),
      mesh = new Mesh(u, shaderMaterial)
    return ((mesh.name = 'Morrow | ' + l), (mesh.visible = mesh.frustumCulled = !1), t.add(mesh), mesh)
  }
  let i = a('Broken oculus', ql(_x), Sh, Ph, {
      uFloor: {
        value: !1,
      },
    }),
    r = a('Suspended fragments', ql(Lx), Sh, Ph, {
      uFloor: {
        value: !1,
      },
    }),
    o = Th(!1),
    s = [o, o, Th(!0)].map((l, index) => {
      let f = a('Falling glass ' + (index + 1), l, Rx, Fx, {
        uLens: {
          value: index === 2,
        },
        uOpening: {
          value: new Vector2(),
        },
      })
      return ((f.rotation.x = -Math.PI / 2), f)
    }),
    c = (/** @type {CrossingTypes.Traverse|null} */ action, /** @type {boolean} */ u) => {
      let f = action?.tier === 'nightmare' ? action.beat : null,
        d = f === 'rise' && /** @type {CrossingTypes.Traverse} */ (action).t < 2.5,
        visible = f === 'suspend' || (f === 'launch' && /** @type {CrossingTypes.Traverse} */ (action).t > 2)
      if (((uMotion.value = u ? 0 : 1), (i.visible = visible || d), (r.visible = visible), i.visible)) {
        let h = f === 'launch' ? /** @type {CrossingTypes.Traverse} */ (action).t - 4 : /** @type {CrossingTypes.Traverse} */ (action).t
        ;((i.material.uniforms.uTime.value = h),
          (i.material.uniforms.uFloor.value = d),
          (r.material.uniforms.uTime.value = h),
          d
            ? (i.position.set(0, groundOffset + 0.006, 0), i.rotation.set(-Math.PI / 2, 0, 0), i.scale.setScalar(1))
            : (i.position.set(0, 1, -7.5), i.rotation.set(0, 0, 0.071), i.scale.setScalar(0.87)))
      }
      for (let index = 0; index < s.length; index++) {
        let m = s[index],
          v = f === 'return' && /** @type {CrossingTypes.Traverse} */ (action).gates[index],
          x = v ? /** @type {CrossingTypes.Traverse} */ (action).t - v.at : -4
        if (((m.visible = x > -3.58 && x < 0.38), !m.visible)) continue
        let { uniforms } = m.material
        ;((uniforms.uTime.value = x), uniforms.uOpening.value.set(/** @type {CrossingTypes.Gate} */ (v).x, /** @type {CrossingTypes.Gate} */ (v).radius))
        let y = x * 9.6
        m.position.set(0, y, 6.1 + 0.51 * y)
      }
    }
  return (
    (c.dispose = () => {
      let set = new Set()
      for (let mesh of [i, r, ...s]) (mesh.removeFromParent(), set.add(mesh.geometry), mesh.material.dispose())
      for (let u of set) u.dispose()
    }),
    c
  )
}
var { pitch: pitch2, distance: distance2 } = dr(),
  Dx = 1.38
function $l(/** @type {CrossingTypes.Traverse} */ t) {
  let { beat, t: n } = t
  return beat === 'suspend' ? easeTraversalRange(n, 5.58, 6.5) : beat === 'return' ? 1 - easeTraversalRange(n, 10.55, 12.46) : 0
}
function Fh(/** @type {PlatformTypes.BattleCamera["look"]} */ t, /** @type {CrossingTypes.Traverse} */ e, /** @type {boolean} */ n, a = pitch2) {
  let { beat, t: r, d: o } = e,
    s = beat === 'rise' ? easeTraversalRange(r, 0.64, 2.4) * (1 - easeTraversalRange(r, 3.4, 5)) : 0,
    c = beat === 'record' || beat === 'replay' || beat === 'stairs' || beat === 'seal',
    l = beat === 'record' ? easeTraversalRange(o, 0, 9) * (1 - easeTraversalRange(o, 40, 51)) : 0,
    u = c ? easeTraversalRange(o, 43, 55) * (1 - easeTraversalRange(o, 108, 117)) : 0,
    f = c ? easeTraversalRange(o, 104, 117) * (1 - easeTraversalRange(o, 129, 144)) : 0,
    d = c ? easeTraversalRange(o, 155, 174) : 0,
    p = beat === 'launch' ? easeTraversalRange(r, 0, 3.5) : beat === 'suspend' ? 1 : 0,
    h = $l(e),
    m =
      beat === 'arrival'
        ? 1
        : beat === 'rise'
          ? 1 - easeTraversalRange(r, 0.48, 1.28)
          : beat === 'land'
            ? easeTraversalRange(r, 0, 0.42) * (1 - easeTraversalRange(r, 0.62, 2.21))
            : 0,
    v = beat === 'launch' ? 1 - easeTraversalRange(r, 0, 1.61) : 0,
    x = beat === 'suspend' ? easeTraversalRange(r, 0.55, 5.48) * (1 - easeTraversalRange(r, 5.64, 6.5)) : 0,
    g = pitch2 + 0.23 * l + 0.16 * u + 0.27 * f + 0.36 * (d + v),
    y = distance2 + 1.25 * l + 2.65 * u + 2.36 * f + 3.65 * (d + v) + (n ? 1.8 : 4.5) * p
  ;((t.yaw += n ? 0.18 * p * (1 - h) : 0.48 * x),
    n ||
      ((g += 0.1 * m - 0.17 * s - 0.086 * Math.sin(Math.PI * p)),
      (t.yaw += 0.2 * m + 0.29 * s - 0.2 * Math.sin(Math.PI * p)),
      (y += 2.2 * s - 0.82 * m - 5.6 * x)))
  let w = g + (a - pitch2)
  ;((g = w + (1.085 - w) * h),
    (y += (9.8 - y) * h),
    (t.distance = Math.max(2.25, y + (t.distance - distance2))),
    (t.pitch = boundTraversalValue(g + (t.pitch - a), -0.45, Dx)))
}
function Dh(/** @type {THREE.Group} */ t, /** @type {THREE.WebGLRenderer} */ e, /** @type {ContractsTypes.ForgeUniforms} */ n, /** @type {PresentationTypes.Hall} */ a, /** @type {THREE.CubeTexture} */ i, /** @type {PresentationTypes.CrossingLight} */ r) {
  let o = zh(t, e, n, a, i),
    s = Lh(t, i),
    c = (/** @type {import('./crossing.ts').Traverse | null} */ l, /** @type {boolean} */ reduced) => {
      if ((o(l, reduced), s(l, reduced), !l)) return
      let { beat, t: d, d: p, player, drop } = l,
        v = beat === 'arrival' || (beat === 'rise' && d < 0.72),
        x = beat === 'return' || beat === 'land',
        g = v || beat === 'land',
        y = beat === 'rise' ? easeTraversalRange(d, 0.72, 4.72) : v ? 0 : x ? 1 - easeTraversalRange(drop, 106, 135) : 1,
        light = beat === 'rise' ? easeTraversalRange(d, 0.65, 1.83) : v ? 0 : x ? 1 - easeTraversalRange(drop, 94, 134) : 1,
        M = beat === 'launch' ? easeTraversalRange(d, 0, 4) : beat === 'suspend' || x ? 1 : 0,
        k =
          beat === 'suspend' || x
            ? Math.PI
            : 1.25 * easeTraversalRange(p, 41, 54) - 1.25 * easeTraversalRange(p, 55, 86) + Math.PI * easeTraversalRange(p, 116, 155),
        z = v || beat === 'rise' ? 100 * y : 100 + 135 * M,
        twist = reduced ? 0 : (Math.PI + k + 2.18 * Math.sin(M * Math.PI)) * y,
        cosine = Math.cos(twist),
        sine = Math.sin(twist)
      if ((n.uRoll.value.set(cosine, -sine, 0, sine, cosine, 0, 0, 0, 1), n.uTransit.value.set(light, 0, 0, l.landed), light)) {
        let position = n.uSource.value,
          S = 7 - 5.25 * M
        position.set(position.x * (1 - light) - S * sine * light, position.y * (1 - light) + S * cosine * light, position.z * (1 - light) + (player.z - 43) * light)
      }
      return (
        beat === 'suspend' && (n.uTime.value = reduced ? 0 : l.clock - d),
        /** @type {Exclude<PresentationTypes.CrossingLight,false>} */ (r).update({
          x: 0,
          z: player.z,
          twist,
          light,
          phase: 0.53 * easeTraversalRange(p, 50, 56) * (1 - easeTraversalRange(p, 97, 119)),
          time: n.uTime.value,
          reduced,
          drop: reduced ? 0 : drop - z,
        }),
        (/** @type {NonNullable<typeof a.steps>} */ (a.steps).pursuit.value = v || x ? 0 : 2),
        (a.floor.visible = g || (x && drop > 4)),
        (a.floor.position.y = a.backing.position.y = groundOffset + (x ? drop - 135 : 0)),
        g
      )
    }
  return (
    (c.dispose = () => {
      ;(o.dispose?.(), s.dispose?.())
    }),
    c
  )
}
var { pitch: pitch3 } = dr(),
  Ix = -0.24,
  Bh = 1.09,
  Eh = 1.38
function Bx(/** @type {CrossingTypes.Traverse} */ t) {
  let { tier, stage, beat, drop, launch: launch2, t: o } = t
  return tier === 'nightmare'
    ? beat === 'launch'
      ? -135 * easeTraversalRange(o, 0, 1.6)
      : beat === 'suspend'
        ? -135
        : beat === 'return'
          ? drop - 135
          : 0
    : stage === 'launch'
      ? -135 * easeTraversalRange(launch2, 0.52, 1)
      : stage === 'fall' || (stage === 'miss' && drop > 0)
        ? drop - 135
        : 0
}
function Wh(/** @type {PlatformTypes.BattleCamera} */ t, /** @type {CrossingTypes.Traverse} */ e, /** @type {CrossingTypes.Opening|null|undefined} */ n, /** @type {number} */ a, /** @type {boolean} */ i) {
  let { player, drop, d: s, clock, landed } = e,
    u = e.tier === 'hard',
    f = e.tier === 'nightmare'
  if (n?.directing) {
    let z = (e.openingLens ??= {
      yaw: 0,
      pitch: pitch3,
      distance: t.look.distance,
    })
    Object.assign(t.look, z)
  }
  let d = !f && u ? easeTraversalRange(drop, 0, 13) * (1 - easeTraversalRange(drop, 52, 73)) : 0,
    p = f ? $l(e) : (e.launch ? easeTraversalRange(e.launch, 0.52, 1) : easeTraversalRange(drop, 0, 15)) * (1 - easeTraversalRange(drop, 114, 135))
  p > 0 ? (e.divePitch ??= t.look.pitch) : (e.divePitch = null)
  let h = e.divePitch ?? pitch3,
    m = ((f ? 1.085 : 1.14 - 0.67 * d) - h) * p,
    v = Ix - m,
    x = Bh + (Eh - Bh) * p - m
  ;(mp(t.look, v, x), (t.look.pitch = boundTraversalValue(t.look.pitch, v, x)))
  let { pitch, distance, yaw } = t.look
  if (f) Fh(t.look, e, i, h)
  else {
    let sine = Math.sin(Math.PI * e.launch),
      P = u ? easeTraversalRange(s, -20, -8) * (1 - easeTraversalRange(s, 5, 12)) : easeTraversalRange(s, 72, 84) * (1 - easeTraversalRange(s, 103, 111)),
      b = u ? 0 : easeTraversalRange(s, 15, 23) * (1 - easeTraversalRange(s, 33, 41)),
      T = u ? easeTraversalRange(s, -67, -55) * (1 - easeTraversalRange(s, -38, -24)) : easeTraversalRange(s, 40, 49) * (1 - easeTraversalRange(s, 52, 59)),
      C = easeTraversalRange(landed, 0, 0.34) * (1 - easeTraversalRange(landed, 1.27, 2.25))
    if (
      ((t.look.pitch += m + 0.26 * P),
      u && e.route === 'towers' && (t.look.pitch += 0.19 * easeTraversalRange(s, 10, 19) * (1 - easeTraversalRange(s, 63, 75))),
      !i)
    ) {
      if (
        ((t.look.pitch += 0.19 * b - 0.18 * T + 0.24 * C - 0.14 * sine + 0.34 * easeTraversalRange(e.retry, 0, 0.74) * (1 - p)),
        (t.look.yaw -= 0.31 * sine),
        u)
      ) {
        let S = easeTraversalRange(s, 85, 96) * (1 - easeTraversalRange(s, 97, 110))
        ;((t.look.yaw += 0.41 * S + 0.19 * d * Math.sin(drop * 0.086)), (t.look.pitch += 0.07 * S))
      }
      t.look.distance = Math.max(2.25, distance + 1.6 * p + 1.46 * T + 0.92 * d - 1.86 * C + 3.1 * sine)
    }
    t.look.pitch = boundTraversalValue(t.look.pitch, -0.45, Eh)
  }
  let M = e.retry
      ? {
          ...player,
          y: Math.max(-0.3, player.y),
        }
      : player,
    floor = Bx(e)
  ;(nh(t, e, n, a) ||
    t.follow(
      {
        hero: M,
        boss: M,
        events: [],
        lock: null,
        visualTime: clock,
        floor,
      },
      a,
    ),
    (t.look.yaw = yaw),
    (t.look.pitch = pitch),
    (t.look.distance = distance))
}
function journeyCaption(/** @type {CrossingTypes.Traverse} */ fighter) {
  if (fighter.stage === 'miss') return ''
  let e = fighter.tier === 'hard' ? 0 : gt.from
  if (
    fighter.tier !== 'nightmare' &&
    fighter.stage === 'run' &&
    fighter.d >= e - 11 &&
    fighter.d < e &&
    Math.abs(fighter.player.x) < gt.inner
  )
    return fighter.tier === 'hard' ? '\u25C0 Towers     Mirrors \u25B6' : '\u25C0     \u25B6'
  if (fighter.beat === 'seal' && fighter.stage === 'run') {
    if (!fighter.open && !fighter.bait) return 'Step onto the seal, then evade'
    if (fighter.open && fighter.action !== 'jump') return 'Return to the seal and leap'
  }
  return ''
}
function createJourneyRoute(/** @type {PresentationTypes.JourneyOptions} */ { tier, primary, rig, audio, cue }) {
  let r = Zp(),
    o = rh(audio, !1),
    arenaLimit = rig.arenaLimit,
    /** @type {CrossingTypes.Traverse|null} */ c,
    /** @type {number} */ l
  function u(/** @type {number} */ d, p = !1) {
    ;(r.reset(),
      (l = 0),
      (c = Vp(tier, void 0, cue, primary, d, {
        autoRetry: !1,
      })),
      o.reset(!p && tier !== 'easy'),
      p && c.startChase(),
      (rig.arenaLimit = 212 - (tier === 'hard' ? -68 : 0)),
      fo(rig.look))
  }
  function f(/** @type {number} */ d, /** @type {CombatTypes.FrameInput} */ p) {
    let h = /** @type {CrossingTypes.Traverse} */ (c)
    if (((l += d * 1e3), o.step(h, d, r.read(p, h), l, !0, rig.reduced), !h.done)) return
    ;(o.reset(!1), (rig.arenaLimit = arenaLimit), fo(rig.look), (c = null))
    /** @type {ContractsTypes.Stage} */
    let stage = h.approach?.route === 'nightmare' ? 'return' : h.approach ? 'pursuit' : 'arena'
    return {
      start: h.player,
      approach: h.approach,
      stage,
    }
  }
  return {
    reset: u,
    step: f,
    get journey() {
      return /** @type {CrossingTypes.Traverse} */ (c)
    },
    get opening() {
      return o.frame
    },
    follow(/** @type {number} */ d) {
      Wh(rig, /** @type {CrossingTypes.Traverse} */ (c), o.frame, d, rig.reduced)
    },
    silence: o.silence,
  }
}
var yr = `
  uniform float time, reveal, gate, collapse, shock, stillness, arrival;
  varying vec2 p;
  varying vec3 pane;
`,
  Ex =
    yr +
    `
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
  }`,
  Hl = `
  vec3 cold = vec3(.18,.53,1.);
  vec3 gold = vec3(1.,.56,.21);
  float line(float d, float w) {
    return 1. - smoothstep(w,w + max(.0001,fwidth(d)),abs(d));
  }
`,
  Wx =
    yr +
    Hl +
    `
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
    ${ie}
  }`,
  Gx =
    yr +
    Hl +
    `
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
    ${ie}
  }`,
  Ox =
    yr +
    `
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
  }`,
  qx =
    yr +
    Hl +
    `
  void main() {
    float edge = 1.-abs(p.x)-abs(p.y);
    if(edge < 0.) discard;
    float glint=pow(abs(pane.y),19.);
    vec3 col=mix(cold,gold,step(.57,pane.x))*(.24+glint*3.+line(edge,.08)*.42);
    gl_FragColor=vec4(col,arrival*pane.z*(.21+.54*glint));
    ${ie}
  }`
function qh(/** @type {THREE.Scene} */ t) {
  let group = new Group(),
    /** @type {Record<string,PresentationTypes.Uniform<number>>} */
    uniforms = {}
  for (let f of ['time', 'reveal', 'gate', 'collapse', 'shock', 'stillness', 'arrival'])
    uniforms[f] = {
      value: 0,
    }
  /** @param {string} [h] @param {number[]} [m] */
  function a(/** @type {string} */ vertexShader3, /** @type {string} */ fragmentShader3, /** @type {THREE.Blending} */ blending = Rt, h, m) {
    let instancedBufferGeometry = new InstancedBufferGeometry(),
      geometry = new Aa(2, 2)
    ;(instancedBufferGeometry.setAttribute('position', geometry.attributes.position),
      instancedBufferGeometry.setIndex(geometry.index),
      h && instancedBufferGeometry.setAttribute(h, new InstancedBufferAttribute(new Float32Array(/** @type {number[]} */ (m)), 4)),
      (instancedBufferGeometry.instanceCount = m ? m.length / 4 : 1))
    let shaderMaterial = new ShaderMaterial({
        vertexShader: vertexShader3,
        fragmentShader: fragmentShader3,
        uniforms,
        side: ze,
        transparent: !0,
        depthWrite: !1,
        blending,
        forceSinglePass: !0,
      }),
      mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
    return ((mesh.frustumCulled = !1), group.add(mesh), mesh)
  }
  let i = seededRandom(513),
    r = []
  for (let index = 0; index < 3; index++) {
    let d = 16 + index * 5
    for (let index2 = -d; index2 <= d; index2++) Math.abs(index2 / d) > 0.17 && r.push(index2 / d, index, i(), 0)
  }
  let o = Array.from(
      {
        length: 380,
      },
      () => [i() * Math.PI * 2, i(), i(), i()],
    ).flat(),
    s = a(Ex, Wx, _i, 'seat', r),
    c = a(
      yr +
        `
    void main(){
      p=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*6.,1.);
    }`,
      Gx,
    )
  ;(c.position.set(0, 2.08, -Sn), c.scale.setScalar(1.32), (c.renderOrder = 3))
  let l = a(Ox, qx, _i, 'seed', o)
  l.renderOrder = 4
  let pointLight = new PointLight(16761226, 0, 6)
  return (
    pointLight.position.set(0, 2.16, 0.9 - Sn),
    group.add(pointLight),
    (group.visible = !1),
    t.add(group),
    {
      update(/** @type {Mo.TimedEnding|null|undefined} */ f) {
        if (((group.visible = !!f && !f.done), !group.visible)) return
        let { time, timing, base, x: m, z: v, exitYaw, reduced } = /** @type {Mo.TimedEnding} */ (f)
        ;(group.position.set(m, 0, v), (group.rotation.y = exitYaw), (uniforms.time.value = time), (uniforms.stillness.value = reduced ? 0 : 1))
        let y = easeTraversalRange(time, 4.5, 11.2)
        uniforms.arrival.value = y
        let w = easeTraversalRange(time, timing.open - 0.18, timing.open + 2.85),
          M = easeTraversalRange(time, timing.turnAt - 0.88, timing.cross + 0.22),
          k = easeTraversalRange(time, timing.cross + 0.44, timing.seal + 0.06)
        ;((uniforms.reveal.value = w),
          (uniforms.gate.value = M),
          (uniforms.collapse.value = k),
          (uniforms.shock.value =
            easeTraversalRange(time, timing.seal - 0.09, timing.seal + 0.04) * (1 - easeTraversalRange(time, timing.seal + 0.04, timing.seal + 0.83)) * (reduced ? 0.12 : 1)),
          (s.visible = w > 0 && k < 1),
          (l.visible = k < 1),
          (pointLight.intensity = y * (1 - k) * (2.3 + 3.1 * M + Math.sin(base * 1.1) * 0.22)))
      },
      dispose() {
        group.removeFromParent()
        for (let mesh of [c, s, l]) (mesh.geometry.dispose(), mesh.material.dispose())
        pointLight.dispose()
      },
    }
  )
}
/** @type {[number,number,string][]} */
var Ux = [
  [0, 1.96, 'Heh...'],
  [2.1, 4.87, 'I showed you a thousand ways to die.'],
  [4.92, 8.03, 'And you... found a way to stand.'],
  [8.45, 10.61, 'Remember what that cost you.'],
  [11.82, 13.83, 'Your first trial is over.'],
  [13.97, 15.93, "Come back to me when you're ready."],
  [16, 17.41, 'Next time...'],
  [17.42, 20.95, 'every mirror in this hall will bear witness.'],
]
function endingCaption(/** @type {number} */ t) {
  return Ux.find(([e, n]) => t >= e && t < n)?.[2] ?? ''
}
var kr = (/** @type {number} */ angle) => Math.atan2(Math.sin(angle), Math.cos(angle)),
  bo = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) => t + (e - t) * n
function $x(/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) {
  let magnitude = Math.hypot(t, e),
    i = 11.7
  if (magnitude + Sn <= i) return n
  let angle = Math.atan2(t, e),
    o = Math.acos(boundTraversalValue((magnitude * magnitude + Sn * Sn - i * i) / (2 * magnitude * Sn), -1, 1))
  return angle + boundTraversalValue(kr(n - angle), -o, o)
}
function Hx(/** @type {import("../../combat/runtime.ts").Heading} */ t, /** @type {PresentationTypes.EndingTiming} */ timing, /** @type {number} */ time, /** @type {boolean} */ reduced) {
  let { x: i, z: r, yaw } = t,
    { scale, voiceAt, turnAt, walkAt, cross, seal, end } = timing,
    base = (time - voiceAt) / scale,
    exitYaw = $x(i, r, yaw),
    turn = easeTraversalRange(time, turnAt, walkAt),
    x = Math.max(0, time - walkAt),
    g = Math.min(Sn + 0.45, x * Vn),
    opacity = 1 - easeTraversalRange(time, cross - 0.52, cross + 0.25),
    w = easeTraversalRange(time, seal + 0.65, end - 0.28),
    focus = easeTraversalRange(time, 1.25, 9.65) * (1 - w),
    shade = 0.97 * easeTraversalRange(time, 2.4, 12.7) * (1 - easeTraversalRange(time, seal + 0.26, end - 0.35)),
    matte = easeTraversalRange(time, 0.22, 2.28) * (1 - easeTraversalRange(time, end - 2, end))
  return {
    x: i,
    z: r,
    yaw,
    exitYaw,
    timing,
    time,
    base,
    reduced,
    done: time >= end,
    turn,
    stride: x,
    distance: g,
    opacity,
    focus,
    shade,
    matte,
  }
}
function Uh(/** @type {Mo.TimedEnding} */ t, /** @type {DuelTypes.BattleView} */ e, n = 1) {
  let { boss: boss2, hero } = /** @type {Mo.View} */ (e),
    { x: r, z: o, yaw, exitYaw, turn, distance, opacity, time, timing, focus } = t,
    m = kr(exitYaw - yaw)
  ;((hero.opacity = 1 - easeTraversalRange(focus, 0.48, 0.83)),
    (boss2.opacity = opacity),
    (boss2.x = r - Math.sin(exitYaw) * distance),
    (boss2.z = o - Math.cos(exitYaw) * distance),
    (boss2.displayYaw = yaw + (Math.abs(m) < 0.001 ? n * Math.PI : kr(m + Math.PI)) * turn),
    (boss2.footwork = null),
    turn > 0 && ((boss2.clip = 'walk_combat_loop_f_0'), (boss2.loop = !0), (boss2.time = Math.max(0, time - timing.turnAt))))
}
function $h(/** @type {Mo.TimedEnding} */ t, /** @type {DuelTypes.BattleView} */ e, /** @type {PlatformTypes.BattleCamera} */ n, /** @type {Mo.ClosingCamera} */ a, /** @type {BoundariesTypes.Position} */ hero, /** @type {number} */ r) {
  let { hero: hero2 } = /** @type {Mo.View} */ (e),
    { x: s, z: c, yaw, exitYaw, base, reduced, time, timing, focus } = t,
    { look } = n,
    x = {
      ...look,
    },
    g = easeTraversalRange(base, 11.25, 18.15),
    side = kr(-yaw - look.yaw) < 0 ? -1 : 1
  t.side = side
  let w = kr(exitYaw - yaw),
    M = yaw + w * g + side * (reduced ? 0.22 : 0.74 - 0.38 * easeTraversalRange(base, 0, 9.5) - 0.36 * g),
    k = reduced ? 0 : easeTraversalRange(time, timing.walkAt - 0.35, timing.cross + 1.12),
    z = k * 4.28,
    P = reduced ? 0.02 : -0.12 + 0.105 * g + 0.065 * k,
    b = reduced ? 5.6 : 2.75 - 1.23 * easeTraversalRange(base, 0, 9.75) + 4.1 * g - 1.62 * k
  ;((hero.x = bo(hero2.x, s - Math.sin(exitYaw) * z, focus)),
    (hero.z = bo(hero2.z, c - Math.cos(exitYaw) * z, focus)),
    (hero.y = bo(hero2.y, 0.34 - 0.51 * g + 0.19 * k, focus)),
    (a.hero = hero),
    (a.charging = !1),
    (a.lock = null),
    (look.yaw += kr(-M - look.yaw) * focus),
    (look.pitch = bo(look.pitch, P, focus)),
    (look.distance = bo(look.distance, b, focus)),
    n.follow(a, r),
    Object.assign(look, x),
    Uh(t, e, side))
}
function Hh(/** @type {THREE.Scene} */ t, /** @type {PresentationTypes.Mixer} */ e) {
  let /** @type {ReturnType<typeof qh>} */ n,
    /** @type {ReturnType<typeof Jp> | undefined} */ a,
    /** @type {Mo.TimedEnding | undefined} */ i,
    r = 0,
    /** @type {(()=>void)|undefined} */
    o,
    /** @type {AudioBuffer|null|undefined} */
    voice,
    c = !1,
    /** @type {number|undefined} */ l,
    /** @type {Promise<void>|undefined} */
    u,
    /** @type {PresentationTypes.EndingTrack|undefined} */
    f
  function d() {
    if (((f = u = void 0), e.samples)) for (let v of Bl) e.samples.delete(v)
    e.clips?.delete('morrow_seal')
  }
  function p() {
    ;(o?.(), (o = l = void 0))
  }
  function h() {
    ;(p(), (c = !1), (r = 0), (a = i = voice = void 0), n?.update(null))
  }
  function m(/** @type {DuelTypes.BattleView} */ v, /** @type {number} */ x, /** @type {boolean} */ g, /** @type {boolean} */ y, /** @type {AudioBuffer|null|undefined} */ w) {
    if (
      v.combat.rules.tier !== 'easy' ||
      (g &&
        e.audible &&
        !w &&
        !u &&
        !f &&
        !i?.done &&
        (u = jp(e).then(
          (k) => {
            k && (k.voice || k.music || k.combined) ? (f = k) : (u = void 0)
          },
          () => {
            u = void 0
          },
        )),
      v.result !== '胜利')
    )
      return
    ;(a || ((voice = w), (a = Jp(voice?.duration)), (n ??= qh(t))),
      g && l != null && (r += Math.max(0, x - l) * 0.001),
      (l = g ? x : void 0),
      c && (r = a.end))
    let side = i?.side ?? 1
    return (
      (i = Hx(v.foe, a, r, y)),
      (i.side = side),
      Uh(i, v, side),
      i.done || !g || !e.audible
        ? (o?.(), (o = void 0), i.done && d())
        : !o &&
          (voice || f) &&
          (o = eh(
            e,
            r,
            a,
            voice
              ? {
                  voice,
                }
              : /** @type {PresentationTypes.EndingTrack} */ (f),
          )),
      n.update(i),
      i
    )
  }
  return {
    update: m,
    silence: p,
    reset: h,
    skip() {
      i && (c = !0)
    },
    get frame() {
      return i
    },
    dispose() {
      ;(h(), d(), n?.dispose())
    },
  }
}
var rn = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) => t + (e - t) * n,
  Vx = (/** @type {number} */ angle) => Math.atan2(Math.sin(angle), Math.cos(angle)),
  Nx = (/** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ n) => t + Vx(e - t) * n
function Yx(/** @type {Mo.View} */ { foe, hero, combat }) {
  let { x: a, z: i, mind } = foe,
    tier = combat.rules.tier,
    s = tier === 'hard',
    c = s && mind.brokenRead,
    move = c || [mind.recording, mind.flying].find((f) => f?.hits.length) || mind.memory.at(-1),
    angle = Math.atan2(hero.x - a, hero.z - i)
  return {
    tier,
    opening: /** @type {false} */ (!1),
    x: a,
    z: i,
    yaw: angle,
    move,
    origin: {
      x: hero.x,
      z: hero.z,
    },
    stride: /** @type {PresentationTypes.Ending["stride"]} */ ({}),
    duration: s ? 26 : 34,
    take: tier + '-ending' + (s && !c ? '-gaze' : ''),
    voiceAt: s ? (c ? 2 : 3.02) : 2.28,
  }
}
function Xx(/** @type {PresentationTypes.Ending} */ t, /** @type {number} */ e, /** @type {CombatTypes.FrameInput|null|undefined} */ position, /** @type {PresentationTypes.Mixer} */ a) {
  let { hero, origin, stride } = t,
    s = {
      x: t.px,
      z: t.pz,
      yaw: t.facing,
    },
    c = position?.x || 0,
    l = position?.z || 0
  if (!t.answerAt && e && (c || l)) {
    let u = (e * 2.45) / Math.max(1, Math.hypot(c, l))
    ;((t.px += c * u), (t.pz += l * u), (t.facing = Math.atan2(c, l)))
  }
  ;(Object.assign(hero, {
    x: t.px,
    z: t.pz,
    yaw: t.facing,
    displayYaw: t.facing,
  }),
    (hero.footwork = stride.footwork),
    e &&
      Li(hero, stride, Ps(hero.weapon), s, e, {
        held: !1,
      }) &&
      stride.stepped &&
      a.footstep(),
    !t.answerAt && (Math.hypot(t.px - origin.x, t.pz - origin.z) >= 1.35 || t.time >= 31.5) && (t.answerAt = t.time),
    (t.answer = t.answerAt ? boundTraversalValue((t.time - t.answerAt) / 2.45, 0, 1) : 0))
}
var Nl = 17.82,
  Vh = 1.0667,
  Nh = 0.285,
  Bi = 4 * Vh + 1.22 - Nh
function Kx(/** @type {PresentationTypes.Ending} */ t, /** @type {number} */ e) {
  let { boss: boss2, origin, x: i, z: r, yaw, time } = t,
    c = boundTraversalValue(time - Nl, 0, Bi),
    l = easeTraversalRange(c, 0, 0.3),
    u = easeTraversalRange(c, Bi - 0.34, Bi),
    magnitude = Math.hypot(origin.x - i, origin.z - r),
    displayYaw = yaw + e * Math.atan2(1.39, Math.max(1.3, magnitude)) * l,
    footwork = (t.walk ??= {
      idle: 'idle_combat',
      full: !0,
      tracks: [
        {
          clip: 'walk_combat_loop_f_0',
          weight: 1,
        },
      ],
    })
  ;((footwork.weight = l * (1 - u)), (footwork.tracks[0].time = Nh + c), (boss2.footwork = footwork), (boss2.yaw = boss2.displayYaw = displayYaw))
  let h = Vn * c,
    m = rn(0.237, 0.046, l) - 0.09 * u,
    v = rn(0.185, 0.41 - h, l) + Vn * (c - Bi) * u,
    cosine = Math.cos(displayYaw),
    sine = Math.sin(displayYaw),
    y = i + 0.237 * Math.cos(yaw) + 0.185 * Math.sin(yaw),
    w = r - 0.237 * Math.sin(yaw) + 0.185 * Math.cos(yaw)
  if (
    ((boss2.x = y - m * cosine - v * sine),
    (boss2.z = w + m * sine - v * cosine),
    (t.plant = null),
    l < 1 &&
      (t.plant = {
        joint: 'foot_l',
        x: y,
        z: w,
      }),
    u > 0 && u < 1)
  ) {
    let M = Bi * Vn - 0.41 - 0.244
    t.plant = {
      joint: 'foot_r',
      x: y - 0.096 * cosine + M * sine,
      z: w + 0.096 * sine + M * cosine,
      weight: easeTraversalRange(c, Bi - 0.34, Bi - 0.24),
    }
  }
}
function Zx(/** @type {PresentationTypes.Ending} */ t, /** @type {number} */ e, /** @type {CombatTypes.FrameInput|null|undefined} */ n, /** @type {PresentationTypes.Mixer} */ a) {
  let { hero, boss: boss2, time, x: s, z: c, yaw, origin } = t,
    f = t.tier === 'hard'
  time > 0.95 &&
    Object.assign(hero, {
      y: 0,
      clip: /** @type {NonNullable<ReturnType<typeof Ft.weapons.get>>} */ (Ft.weapons.get(hero.weapon)).idle,
      time: time - 0.95,
      loop: !0,
      footwork: null,
      aimPoint: null,
      pitch: 0,
      opacity: 1,
    })
  let d = s * Math.cos(yaw) - c * Math.sin(yaw) > 0 ? -1 : 1
  ;(Object.assign(boss2, {
    x: s,
    z: c,
    y: 0,
    yaw,
    displayYaw: yaw,
    footwork: null,
    aimPoint: null,
    opacity: 1,
  }),
    time > 0.65 &&
      Object.assign(boss2, {
        clip: 'idle_combat',
        loop: !0,
        time,
        pitch: 0,
      }),
    f ? (t.glance = -easeTraversalRange(time, 11.9, 12.84) * (1 - easeTraversalRange(time, 14.2, 15.58))) : time >= Nl && Kx(t, d),
    time > 0.95 && (hero.yaw = hero.displayYaw = yaw + Math.PI),
    t.exit &&
      (t.px == null && ((t.px = origin.x), (t.pz = origin.z), (t.facing = hero.yaw)),
      Xx(t, e, n, a),
      (t.glance = -d * easeTraversalRange(t.answer, 0.26, 0.68))))
}
function Jx(/** @type {PresentationTypes.Mixer} */ t, /** @type {PresentationTypes.Ending} */ e, /** @type {number} */ n, /** @type {number} */ a) {
  let i = (/** @type {number} */ r) => n < r && e.time >= r
  if (e.tier === 'hard')
    (i(3.19) && t.hall?.play('depth', 0.17, 0.84),
      i(8.37) && t.hall?.play('swing', 0.14, 0.8, -0.38),
      i(13.42) && t.hall?.play('wind', 0.19, 0.85, 0.45))
  else {
    for (let r of [6.18, 6.79, 7.26]) i(r) && t.footstep('light', !0)
    for (let index = 0; index < 9; index++)
      i(Nl + 0.563 + index * Vh * 0.5) && t.play('morrow_step_return', 0.11 - 0.007 * index, 0.92, !1, 0.32)
    ;(i(14.14) && t.hall?.play('rift', 0.23, 0.82),
      i(16.94) && t.hall?.play('depth', 0.17, 0.81),
      i(21.37) && t.hall?.play('ascent', 0.22, 0.76),
      a < 0.26 && e.answer >= 0.26 && t.play('morrow_step_return', 0.21, 0.86, !1, -0.2))
  }
}
function Yl(/** @type {THREE.Scene} */ t, /** @type {PresentationTypes.Mixer} */ e) {
  let n = Hh(t, e),
    a = Os(e),
    /** @type {PresentationTypes.EndingSeed | undefined} */ i,
    /** @type {number|undefined} */ r,
    o = !1
  function s() {
    ;((r = void 0), n.silence(), a.silence())
  }
  function c() {
    ;(s(), n.reset(), (i = void 0), (o = !1))
  }
  /**
   * @param {InstanceType<typeof import('./battle.js').rs>} u
   * @param {number} f 当前时间（毫秒）
   * @param {boolean} d
   * @param {boolean} reduced
   * @param {AudioBuffer | null | undefined} h
   * @param {import('./contracts.ts').EndingOptions} [options]
   */
  function l(u, f, d, reduced, h, { dt: m = 0, input, figures, startAt = 0 } = {}) {
    if (u.foe.mind.focus) return
    let tier = u.combat.rules.tier
    if (tier === 'easy') return n.update(u, f, d, reduced, h)
    if (
      (d && e.audible && (a.prepare(tier + '-ending'), tier === 'hard' && a.prepare('hard-ending-gaze')),
      u.result !== '胜利')
    )
      return
    if (i?.done) return /** @type {PresentationTypes.Ending} */ (i)
    i ??= {
      ...Yx(/** @type {Mo.View} */ (u)),
      time: startAt,
      answer: 0,
      hero: /** @type {PresentationTypes.Ending["hero"] & NonNullable<Mo.View["hero"]>} */ (u.hero),
      boss: /** @type {PresentationTypes.Ending["boss"] & DuelTypes.Actor} */ (u.boss),
    }
    let w = /** @type {PresentationTypes.Ending} */ (i),
      time = w.time,
      answer = w.answer
    ;(d && r != null && (w.time += Math.max(0, f - r) * 0.001),
      (r = d ? f : void 0),
      o && (w.time = w.duration))
    let z = tier === 'hard',
      time2 = w.time
    return (
      (w.ring = /** @type {THREE.Vector3|undefined} */ (figures?.ring)),
      (w.ringNormal = /** @type {THREE.Vector3|undefined} */ (figures?.ringNormal)),
      (w.reduced = reduced),
      (w.base = time2),
      (w.progress = Math.min(1, time2 / w.duration)),
      (w.dark = z ? 1 : easeTraversalRange(time2, 1.5, 5)),
      (w.horizon = z ? 0 : easeTraversalRange(time2, 1.5, 3.9) * (1 - easeTraversalRange(time2, 19.17, 20.69))),
      (w.exit = z ? 0 : easeTraversalRange(time2, 26, 26.6)),
      o || Zx(w, d ? m : 0, input, e),
      (w.done = time2 >= w.duration || w.answer >= 1),
      (w.black = z ? easeTraversalRange(time2, 21.7, 24.6) : easeTraversalRange(w.answer, 0.77, 0.95)),
      (w.matte = easeTraversalRange(time2, 0.22, 2.05) * (1 - w.exit)),
      (w.caption = Gs(w.take, time2 - w.voiceAt)),
      a.update(w.take, time2 - w.voiceAt, d && !w.done),
      w.done
        ? ((w.boss.opacity = 0),
          (w.hero.opacity = 1),
          a.dispose(),
          e.audible && e.play('music_victory', 0.48))
        : d && Jx(e, w, time, answer),
      /** @type {PresentationTypes.Ending} */ (i)
    )
  }
  return {
    update: l,
    silence: s,
    reset: c,
    skip() {
      i ? (o = !0) : n.skip()
    },
    get frame() {
      return /** @type {PresentationTypes.Ending|undefined} */ (i) ?? n.frame
    },
    dispose() {
      ;(c(), a.dispose(), n.dispose())
    },
  }
}
function Yh(/** @type {PresentationTypes.Ending} */ t, /** @type {DuelTypes.BattleView} */ e, /** @type {PlatformTypes.BattleCamera} */ n, /** @type {Mo.ClosingCamera} */ a, /** @type {BoundariesTypes.Position} */ hero, /** @type {number} */ r) {
  let { time, hero: hero2, boss: boss2, origin, x: u, z: f, yaw, reduced, ring, ringNormal } = t,
    v = t.tier === 'hard',
    { look, camera } = n,
    y = {
      ...look,
    },
    sine = Math.sin(yaw),
    cosine = Math.cos(yaw),
    k = camera.aspect < 1,
    z = Math.max(1, 1.25 / camera.aspect),
    magnitude = Math.hypot(origin.x - u, origin.z - f),
    b = u,
    T = f,
    C = 1.48,
    S = 0.02,
    _ = yaw,
    L = 4,
    A = easeTraversalRange(time, 0.5, 2.15),
    R = reduced ? 0 : 1
  if ((v ? time >= 16.84 : time >= 12.25 && time < 14.21) && /** @type {number} */ (ringNormal?.lengthSq()) > 0.5)
    ((b = /** @type {THREE.Vector3} */ (ring).x),
      (T = /** @type {THREE.Vector3} */ (ring).z),
      (C = /** @type {THREE.Vector3} */ (ring).y),
      (_ = Math.atan2(/** @type {THREE.Vector3} */ (ringNormal).x, /** @type {THREE.Vector3} */ (ringNormal).z)),
      (S = Math.asin(boundTraversalValue(/** @type {THREE.Vector3} */ (ringNormal).y, -1, 1))),
      (L = v ? 0.105 + 0.14 * (1 - easeTraversalRange(time, 16.84, 19.78)) * R : 0.137))
  else if (time < 4.54) {
    let Z = easeTraversalRange(time, 0, 4.54)
    ;((_ += 0.52 - 0.27 * Z * R), (L = Math.max(4.5, magnitude + 2.7) - 0.78 * Z * R), (C = 1.09), (S = 0.075))
  } else if (v && time < 10.78) {
    let Z = easeTraversalRange(time, 4.54, 10.78) * R
    ;((L = (10.8 - 2.96 * Z) * z), (_ += -0.26 + 0.09 * Z), (C = 1.8), (S = 0.025 + 0.13 * Z))
  } else if (v && time < 12.72) ((_ += 0.31), (C = 1.62), (S = -0.09), (L = 1.36))
  else if (v) {
    let Z = easeTraversalRange(time, 12.72, 16.84) * R
    ;((L = rn(7.9 * z, 1.22, Z)), (_ += 0.39 - 0.12 * Z), (C = 1.54 - 0.54 * Z), (S = -0.04))
  } else if (time < 8.73) ((_ -= 0.46), (L = 1.8 - 0.5 * easeTraversalRange(time, 4.54, 8.73) * R), (S = -0.11), (C = 1.64))
  else if (time < 12.25) {
    let Z = easeTraversalRange(time, 8.73, 12.25) * R
    ;((b = origin.x + cosine * 0.65),
      (T = origin.z - sine * 0.65),
      (L = (4.8 + 2.06 * Z) * z),
      (_ += 0.32 - 0.11 * Z),
      (C = 1.16),
      (S = -0.07))
  } else if (time < 18.06)
    ((_ += Math.atan2(0.68, Math.max(1.65, magnitude))),
      (L = Math.max(5.2, magnitude + 2.84) + 1.84 * easeTraversalRange(time, 14.21, 16.7) * R),
      (C = 1.65),
      (S = -0.137))
  else if (time < 20.69) ((b = boss2.x), (T = boss2.z), (_ = boss2.yaw + 0.72), (C = 1.46), (S = -0.12), (L = 2.05))
  else if (time < 26) {
    let Z = reduced ? 1 : easeTraversalRange(time, 20.69, 24.8)
    ;((L = rn(9.4, 48, Z) * Math.min(z, 1.23)),
      (_ += (-0.18 + 0.35 * Z) * R),
      (C = 1.5),
      (S = 0.04 + 0.42 * Z))
  } else {
    let Z = easeTraversalRange(t.answer, 0.28, 0.88) * R
    ;((b = rn(hero2.x, origin.x, 0.52)),
      (T = rn(hero2.z, origin.z, 0.52)),
      (_ += Math.PI + 0.16),
      (t.controlYaw = -_),
      (L = 6.45 - 1.42 * Z),
      (C = 0.12 - 0.36 * Z),
      (S = 0.13 + 0.14 * Z))
  }
  let arenaLimit = n.arenaLimit
  n.arenaLimit = 206
  let boom = L * (k ? 1.18 : 1),
    G = easeTraversalRange(4.45 - boom, 0, 2.2)
  ;((hero.x = rn(hero2.x, b, A)),
    (hero.z = rn(hero2.z, T, A)),
    (hero.y = rn(hero2.y, C - rn(1.41, 0.98, G), A)),
    (a.hero = hero),
    (a.charging = !1),
    (a.lock = null),
    (look.yaw = Nx(y.yaw, -_, A)),
    (look.pitch = rn(y.pitch, S, A)),
    (look.distance = rn(y.distance, L, A)),
    A === 1 && ((n.boom = boom), (n.focus = hero.y)),
    n.follow(a, r))
  let view = /** @type {NonNullable<typeof camera.view>} */ (camera.view)
  ;(camera.setViewOffset(camera.aspect, 1, view.offsetX, view.offsetY * (1 - A), camera.aspect, 1),
    camera.updateMatrixWorld(),
    Object.assign(look, y),
    (n.arenaLimit = arenaLimit))
}
function Zl(/** @type {PresentationTypes.Frame} */ t, /** @type {number} */ e) {
  let { opening: opening2, x: a, z: i, time, hero, reduced } = t,
    c = e % 2 ? 1 : -1,
    l = e >> 1,
    u = c * (0.15 + 0.29 * l),
    paneX = opening2 ? 3.8 * c : a + 10.3 * Math.sin(u - t.yaw),
    paneZ = opening2 ? 259 - 5 * l : i - 10.3 * Math.cos(u - t.yaw),
    angle = Math.atan2(hero.x - paneX, hero.z - paneZ),
    h = opening2 ? 0.29 + 0.23 * l : 0.55 + 0.16 * l * l,
    turn = opening2 ? easeTraversalRange(/** @type {CrossingTypes.Opening} */ (t).witness, l * 0.2, l * 0.2 + 0.4) : easeTraversalRange(time, 2.45 + 0.41 * l, 3.34 + 0.41 * l),
    dismiss = opening2 ? 0 : easeTraversalRange(time, 12.7 + 0.43 * (3 - l), 13.67 + 0.43 * (3 - l)),
    light = (opening2 ? /** @type {CrossingTypes.Opening} */ (t).fade : 1) * easeTraversalRange(turn, 0.01, 0.7) * (1 - easeTraversalRange(dismiss, 0.69, 1)),
    hinge = reduced ? 0 : (1 - turn - dismiss) * 1.48 * c,
    opacity = light * easeTraversalRange(turn, 0.49, 0.95) * (1 - easeTraversalRange(dismiss, 0, 0.34))
  return {
    x: paneX + 0.24 * Math.sin(angle),
    y: h,
    z: paneZ + 0.24 * Math.cos(angle),
    yaw: angle,
    opacity,
    paneX,
    paneZ,
    light,
    hinge,
    turn,
    dismiss,
  }
}

export { Dh, journeyCaption, createJourneyRoute, endingCaption, $h, Yl, Yh, Zl }
