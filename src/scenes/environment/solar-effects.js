/** @import * as E from './contracts.ts' */
// 旋转光带、日蚀与环形招式特效。
/** @import * as THREE from 'three' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
import { vertexSource7, fragmentSource8 } from '../../shaders/environment-sources.ts'
import { o as Ke, v as mo } from '../../animation/lion.js'
import { seededRandom } from '../../core/random.ts'
import {
  Be as InstancedBufferGeometry,
  Hc as Quaternion,
  Ic as Vector3,
  Qc as Matrix4,
  Qd as jt,
  Rc as Euler,
  Sc as Object3D,
  Sd as ge,
  Tc as Group,
  Vc as Color,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  ca as zs,
  fe as MeshLambertMaterial,
  h as vs,
  j as be,
  l as Ms,
  m as De,
  nc as Re,
  nd as Mesh,
  od as SkinnedMesh,
  sd as InstancedBufferAttribute,
} from '../../vendor/three-webgl.js'
import { clamp, smoothStep, easeOutCubic, q as TAU } from '../../animation/idle.ts'
import { Te, Xe, Ce, Zn, Hn } from './hazard-materials.js'

function hi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e) {
  let { radius } = e,
    t = seededRandom(58960),
    r = e.leafSprite(n, t),
    geometry = new ge(1, 1, 2, 1).rotateX(-Math.PI / 2)
  ;(geometry.attributes.position.setY(1, 0.11), geometry.attributes.position.setY(4, 0.058))
  let s = Xe(
    n,
    'Lion \xB7 windblown leaves',
    geometry,
    new MeshLambertMaterial({
      map: r,
      alphaTest: 0.41,
      side: be,
      emissive: 1180674,
    }),
    384,
  )
  s.receiveShadow = !0
  let object3D = new Object3D(),
    color = new Color(0.85, 0.022, 0.005),
    l = new Color(1.6, 0.28, 0.009),
    h = new Color(2.5, 1.25, 0.18),
    d = Array.from(
      {
        length: s.instanceMatrix.count,
      },
      () => ({
        a: t(),
        b: t(),
        c: t(),
        spin: t() * TAU,
        ember: color.clone().lerp(l, t() ** 0.59),
        leaf: color.clone().multiplyScalar(0.43 + t() * 0.77),
      }),
    ),
    g = 0
  function m(/** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ angle, /** @type {number} */ b, /** @type {number} */ x, /** @type {number} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {THREE.Color} */ P) {
    let V = position2.x + Math.sin(angle) * b + Math.cos(angle) * x,
      M = position2.z + Math.cos(angle) * b - Math.sin(angle) * x
    V * V + M * M > (radius + 1.8) ** 2 ||
      (object3D.position.set(V, T, M),
      object3D.scale.setScalar(S),
      object3D.rotation.set(z, z * 2.39, z * 0.67),
      object3D.updateMatrix(),
      s.setMatrixAt(g, object3D.matrix),
      s.setColorAt(g, P),
      g++)
  }
  let c = d.slice(0, 91)
  function f(/** @type {E.Attack} */ u) {
    for (let w of c) {
      let b = ((w.a + u.elapsed * (0.69 + 0.25 * w.c)) % 1) ** 1.68,
        x = w.spin + u.elapsed * 7.8,
        T = (1 - b) * 2.04
      m(
        u.origin,
        u.direction,
        11 - b * 9,
        T * Math.sin(x + b * 3.2),
        0.15 + b * 1.24 + w.b * 0.37,
        (0.19 + 0.17 * w.b) * smoothStep((1 - b) / 0.21) * smoothStep(b / 0.063),
        x,
        w.leaf,
      )
    }
  }
  function y(/** @type {E.Attack} */ u) {
    for (let zone of u.zones) {
      if (zone.shape !== 'strip') continue
      let b = Math.max(0, Math.round(zone.length * 4.96))
      for (let index = 0; index < b; index++) {
        let T = d[index],
          angle = T.spin + u.elapsed * (4.5 + T.b * 2),
          angle2 = zone.length * T.a * 0.43 - u.elapsed * 5.7
        m(
          zone,
          zone.yaw,
          zone.length * T.a,
          (Math.sin(angle) * 0.47 + Math.cos(angle2) * 0.49) * zone.width,
          0.31 + T.c * 2.41 + 0.19 * Math.cos(angle) + 0.11 * Math.sin(angle2),
          (0.19 + T.b * 0.23) * smoothStep(u.winding / 0.37),
          angle,
          mo(zone) ? T.leaf : T.ember,
        )
      }
    }
  }
  function v(/** @type {E.Attack} */ u) {
    let w = smoothStep((u.winding - 0.93) / 0.07) + smoothStep(u.progress) * 5.5,
      b = Math.min(u.elapsed, 0.34) + w
    for (let x of d) {
      let spin = x.spin,
        S = (0.33 + 0.67 * x.a) * 10 + w * (3 + 1.9 * x.b)
      m(
        u.origin,
        spin,
        S,
        0.48 * Math.sin(spin + b * 6),
        0.41 + x.c * 2.5 + 0.37 * Math.cos(b * 3.4 + spin),
        (0.18 + 0.13 * x.b) * smoothStep(u.elapsed / 0.21) * smoothStep((1 - u.progress) / 0.17),
        b * 3.6 + x.spin,
        x.leaf,
      )
    }
  }
  return (/** @type {E.Attack|null} */ u) => {
    if (((g = 0), u?.key === 'inhale' && f(u), u?.key === 'falling-leaf')) {
      let object = u.objects[0]
      ;(object3D.position.set(object.x, object.y, object.z),
        object3D.rotation.set(1.49, object.yaw, Math.cos(u.winding * TAU * 2) * 0.74, 'YXZ'),
        object3D.scale.setScalar(2.21),
        object3D.updateMatrix(),
        s.setMatrixAt(g, object3D.matrix),
        s.setColorAt(g, h),
        g++)
    }
    ;(u?.key === 'red-wind' && y(u), u?.key === 'last-breath' && v(u), Ce(s, g))
  }
}
var O0 = vertexSource7,
  Y0 =
    Te +
    `
  varying vec4 light;
  varying vec4 ribbon;
  uniform float seconds;

  void main(){
    float x=ribbon.x;
    float s=ribbon.z;
    float seed=ribbon.w;
    float flow=s*1.2-seconds*8.1;
    float eddy=wind(vec2(flow*.71+seed,x*1.6+seconds*.7));
    float edge=1.-smoothstep(.55,1.,abs(x));
    float taper=smoothstep(0.,.08,ribbon.y)*smoothstep(0.,.06,1.-ribbon.y);
    #ifdef WAKE
      float whorl=wind(vec2(flow+eddy*2.8,x*4.1+seed+seconds*.92));
      float lace=wind(vec2(flow*2.7-eddy*3.,x*8.+seed+whorl*3.));
      float smoke=eddy*.36+whorl*.47+lace*.17;
      float spiral=abs(x+(whorl-.5)*.56+(lace-.5)*.22);
      float body=smoothstep(.07,.52,smoke-spiral*.34);
      float heat=smoothstep(.41,.77,smoke)*smoothstep(.2,.64,spiral);
      vec3 soot=mix(vec3(.006,.004,.017),vec3(.057,.022,.082),smoke*smoke);
      gl_FragColor=vec4(soot+light.rgb*heat*.52,body*light.a*edge*taper);
    #else
      float fleck=wind(vec2(flow*2.83+seed,eddy*2.+x*.66));
      float arc=x+.11*(eddy-.5);
      float filament=wisp(arc,.079+.04*fleck);
      float heat=exp(-abs(arc)*7.1);
      float fork=wisp(x+.67*(fleck-.5),.033)*eddy*eddy;
      float pulse=pow(.5+.5*cos(flow*.85+seed),6.);
      float outer=exp(-2.5*abs(x))*(.17+.25*eddy);
      float f=filament*.83+heat*.53+fork+outer;
      vec3 c=mix(light.rgb,vec3(1.29,1.18,.93),filament*.67+heat*.24);
      float intensity=(.57+.41*fleck+.63*pulse)*f*light.a;
      gl_FragColor=vec4(c,clamp(intensity*(.46+.54*taper)*edge,0.,1.));
    #endif
    #include <colorspace_fragment>
  }
`
function ns(/** @type {THREE.Scene} */ n, /** @type {boolean} */ WAKE) {
  let o = WAKE ? 32 : 64,
    t = WAKE ? 24 : 52,
    geometry = new ge(2, 2, t),
    instancedBufferGeometry = new InstancedBufferGeometry()
  ;(instancedBufferGeometry.setIndex(geometry.index),
    instancedBufferGeometry.setAttribute('position', geometry.attributes.position),
    instancedBufferGeometry.setAttribute('uv', geometry.attributes.uv))
  let [s, i, p, l] = ['rootPoint', 'tipPoint', 'helix', 'energy'].map((y) => {
      let instancedBufferAttribute = new InstancedBufferAttribute(new Float32Array(4 * o), 4)
      return (instancedBufferAttribute.setUsage(Re), instancedBufferGeometry.setAttribute(y, instancedBufferAttribute), instancedBufferAttribute)
    }),
    shaderMaterial = new ShaderMaterial({
      defines: {
        SEGMENT_STEP: 1 / t,
        WAKE,
      },
      uniforms: {
        seconds: {
          value: 0,
        },
      },
      transparent: !0,
      side: be,
      forceSinglePass: !0,
      depthWrite: !1,
      toneMapped: !1,
      blending: WAKE ? Ms : De,
      vertexShader: O0,
      fragmentShader: Y0,
    }),
    mesh = new Mesh(instancedBufferGeometry, shaderMaterial)
  ;((mesh.name = WAKE ? 'Lion \xB7 eclipse wakes' : 'Lion \xB7 solar filaments'),
    (mesh.visible = !1),
    (mesh.frustumCulled = !1),
    (mesh.renderOrder = WAKE ? 4 : 6),
    n.add(mesh))
  let color = new Color(),
    instanceCount = 0
  function c(/** @type {E.Position} */ position2, /** @type {E.Position} */ position3, /** @type {number} */ u, /** @type {number} */ w, /** @type {number} */ b, /** @type {number} */ x, /** @type {number} */ T, S = 0, z = 1.47) {
    if (instanceCount >= o || w < 0.006) return
    let magnitude = Math.hypot(position2.x - position3.x, position2.y - position3.y, position2.z - position3.z)
    if (magnitude < 0.04) return
    let V = WAKE ? 0 : Math.min(b * 0.65, magnitude * 0.035)
    ;(s.setXYZW(instanceCount, position2.x, position2.y, position2.z, b),
      i.setXYZW(instanceCount, position3.x, position3.y, position3.z, V),
      p.setXYZW(instanceCount, x, T, z * 2 * Math.PI, S),
      color.setHex(u),
      l.setXYZW(instanceCount, color.r, color.g, color.b, w),
      instanceCount++)
  }
  function f(/** @type {number} */ y) {
    ;((mesh.visible = instanceCount > 0),
      (instancedBufferGeometry.instanceCount = instanceCount),
      instanceCount &&
        ((shaderMaterial.uniforms.seconds.value = y),
        (s.needsUpdate = i.needsUpdate = p.needsUpdate = l.needsUpdate = !0)),
      (instanceCount = 0))
  }
  return {
    add: c,
    flush: f,
  }
}
function gi(
  sunAge = {
    value: -1,
  },
) {
  return new ShaderMaterial({
    toneMapped: !1,
    uniforms: {
      seconds: {
        value: 0,
      },
      sunAge,
    },
    vertexShader: `
      varying vec3 p;
      varying float facing;
      void main() {
        p=position;
        vec4 point=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);
        facing=dot(-normalize(point.xyz),n);
        gl_Position=projectionMatrix*point;
      }
    `,
    fragmentShader:
      Te +
      `
      varying vec3 p;
      varying float facing;
      uniform float seconds;
      uniform float sunAge;
      void main() {
        vec3 local=normalize(p);
        vec2 flow=vec2(local.x+local.z*.81,local.y+local.x*.16);
        float eddy=wind(flow*3.+vec2(seconds*.82,0.));
        float soot=wind(flow*vec2(8.,19.)+vec2(seconds*1.9,eddy*3.7));
        float rim=pow(1.-clamp(facing,0.,1.),3.3);
        float lava=pow(soot,4.)*smoothstep(.33,.87,eddy);
        vec3 c=vec3(.003,.002,.013)+vec3(.034,.007,.065)*soot*eddy;
        c+=vec3(.83,.13,.03)*lava*(.22+rim);
        c+=vec3(1.53,.66,.13)*rim*(.37+.92*eddy);
        if(sunAge>=0.){
          float heat=smoothstep(.06,.96,facing*.71+eddy*.27+soot*.24);
          c=mix(vec3(1.,.17,.015),vec3(1.,.97,.77),heat);
          c+=vec3(.31,.37,.17)*(lava+rim);
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `,
  })
}
function ss(/** @type {number} */ n) {
  let geometry = new jt(1, n),
    attribute = geometry.getAttribute('position'),
    vector3 = new Vector3()
  for (let index = 0; index < attribute.count; index++) {
    vector3.fromBufferAttribute(attribute, index)
    let { x: a, y: s, z: i } = vector3,
      p =
        Math.sin(a * 5.1 + i * 2.94) * Math.sin(s * 4.3 - i * 3.81) +
        0.37 * Math.sin(a * 13.3 + i * 8.17 + s * 9),
      l =
        1 /
        Math.max(
          0.99,
          Math.abs(s - 0.32 * a) * 1.24,
          Math.abs(0.53 * a + 0.85 * i) * 1.41,
          0.96 * a - 0.77 * i,
          0.56 * s - 1.22 * i,
          -1.09 * a - 0.84 * s,
        )
    ;(vector3.multiplyScalar(l * (1 + 0.12 * p)), attribute.setXYZ(index, vector3.x * 0.93 + 0.17 * vector3.y, vector3.y + 0.14 * vector3.z, vector3.z))
  }
  return (geometry.computeVertexNormals(), geometry)
}
function mi() {
  let meshStandardMaterial = new MeshStandardMaterial({
    roughness: 0.44,
    metalness: 0.33,
    flatShading: !0,
  })
  return (
    (meshStandardMaterial.onBeforeCompile = (material) => {
      let o = `varying vec3 mineral;
varying float cut;
`
      ;((material.vertexShader =
        o +
        material.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      mineral=position;
      cut=float(gl_InstanceID)*3.482;
    `,
        )),
        (material.fragmentShader =
          o +
          Te +
          material.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            `
       #include <emissivemap_fragment>
       {
         vec2 q=vec2(mineral.x+mineral.z*.54,mineral.y-mineral.z*.65)+cut;
         float rock=wind(q*3.7);
         float detail=wind(q*14.6+1.7*rock);
         float chips=wind(q*52.+detail*1.47);
         float surface=.58*rock+.28*detail+.14*chips;
         float split=abs(fract(q.x*.93+q.y*.41+surface*.61)-.5);
         float branch=abs(fract(q.y*1.21-q.x*1.46+detail*.23+rock*.29)-.5);
         float seam=min(split,branch+.34*max(0.,.52-surface));
         float thread=wisp(seam,.014);
         float heat=pow(max(0.,1.-seam*3.42),3.);
         float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
         diffuseColor.rgb*=vec3(.052,.024,.11)*(.39+1.4*surface);
         vec3 lava=vec3(.58,.039,1.44)*(.81*heat+2.4*thread)+vec3(1.6,.55,.26)*thread;
         totalEmissiveRadiance+=lava*smoothstep(.05,.77,surface)+vec3(.52,.084,1.23)*edge*(.26+.81*surface);
       }
    `,
          )))
    }),
    meshStandardMaterial
  )
}
var Ct = 16751130,
  as = 7595263,
  Qe = 16731154,
  rs = 12737023
function Fe(/** @type {THREE.Vector3} */ n, /** @type {IdleTypes.PlanarPoint} */ position2, /** @type {number} */ angle, /** @type {number} */ t, /** @type {number} */ r) {
  return n.set(position2.x + Math.sin(angle) * t, r, position2.z + Math.cos(angle) * t)
}
/** @param {(point:E.Position,size:number,camera:THREE.PerspectiveCamera)=>void} a */
function yi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ { gateHeight, innerRing, outerRing, radius }, a) {
  let s = ns(n, !1),
    i = ns(n, !0),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    g = new Vector3(),
    m = new Vector3()
  function c(/** @type {E.Position} */ x, /** @type {E.Position} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {number} */ P, V = 0) {
    s.add(x, T, S, z, 0.19 + P * 0.14, V, P * 0.13)
    for (let index = 0; index < 2; index++) s.add(x, T, S, z * 0.72, 0.14 + P * 0.09, V, P, Math.PI * index, 1.86)
  }
  function f(/** @type {E.Position} */ x, /** @type {E.Position} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {number} */ P, /** @type {number} */ V) {
    ;(i.add(x, T, S, z * 0.86, P, V, P * 0.19),
      s.add(x, T, S, z * 0.86, P * 0.19, V, P * 0.29, 0.7, 1.21),
      s.add(x, T, S, z * 0.48, P * 0.15, V, P * 0.48, 3.97, 1.72))
  }
  function y(/** @type {IdleTypes.PlanarPoint} */ x, /** @type {number} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {number} */ P, /** @type {number} */ V, /** @type {number} */ M, /** @type {number} */ k) {
    for (let index = 0; index < k; index++) {
      let A = V + (TAU * index) / k
      ;(Fe(vector3, x, A, S, T),
        Fe(vector32, x, A + TAU / k, S, T),
        s.add(vector3, vector32, z, P, 0.21, M * (0.61 + 0.31 * Math.sin(A * 3)), 0.21, A, 1.12))
    }
  }
  function v(/** @type {E.Position} */ x, /** @type {E.Position} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {number} */ P, /** @type {number} */ V, /** @type {THREE.PerspectiveCamera} */ M) {
    let fraction = clamp(S - 0.32)
    ;(g.lerpVectors(x, T, S),
      m.lerpVectors(x, T, fraction),
      (g.y += 4 * z * S * (1 - S)),
      (m.y += 4 * z * fraction * (1 - fraction)),
      a(g, P, M),
      f(m, g, Qe, V, P * 1.14, z * (S - fraction) ** 2))
  }
  function u(/** @type {E.Attack} */ x, /** @type {THREE.Vector3} */ T, /** @type {number} */ S, /** @type {THREE.PerspectiveCamera} */ z) {
    let elapsed = x.elapsed,
      fraction = smoothStep((x.winding - 0.22) / 0.68)
    for (let index = 0; index < x.objects.length; index++) {
      let object = x.objects[index]
      if (object.type === 'orb') {
        if (x.key === 'black-rain') {
          let F = 1 - clamp((object.y - 0.29) / 6.53),
            A = Math.sin(object.x * 2.17 + object.z * 8.34) * Math.PI
          ;(Fe(vector34, object, A, 2.2, 6.82 + 0.54 * Math.sin(A + elapsed * 3)),
            v(vector34, vector33.set(object.x, 0.29, object.z), F, 0.97, object.size * fraction, S, z))
          continue
        }
        if (x.key === 'sunspots') {
          if (
            (vector34.set(x.gate.x, gateHeight, x.gate.z),
            v(vector34, object, smoothStep(x.winding), 7.55, object.size, S * (1 - smoothStep(x.progress / 0.28)), z),
            x.live)
          ) {
            let outer = x.zones[index * 2 + 1].outer
            y(object, 0.16, outer, Qe, S * 0.74, elapsed, 0.62, 8)
          }
          continue
        }
        if ((a(object, object.size, z), x.key === 'black-marble' || x.key === 'orbit' || x.key === 'fracture')) {
          let F =
              x.key === 'orbit'
                ? Math.atan2(object.x - x.origin.x, object.z - x.origin.z) + (x.side * Math.PI) / 2
                : Math.atan2(object.x - x.origin.x, object.z - x.origin.z),
            A = Math.min(9, 2.4 + object.size * 4) * smoothStep(x.progress / 0.18)
          ;(Fe(vector3, object, F, -A, object.y + object.size * 0.49),
            f(vector3, object, rs, S, object.size * 1.32, 0.46),
            x.key === 'orbit' && c(T, object, Qe, S * 0.73, 0.27, 0.68))
        }
        if (x.key === 'false-moon') {
          let fraction2 = smoothStep((x.winding - 0.27) / 0.73),
            outer2 = x.zones[0].outer
          for (let index2 = 0; index2 < 5; index2++) {
            let j = (TAU * index2) / 5 + elapsed * 1.62
            ;(Fe(vector3, object, j, outer2 * (1 - smoothStep(x.progress)), 0.09),
              Fe(vector32, object, j + 1.8, object.size * 0.91, object.y),
              f(vector3, vector32, Qe, S * fraction2 * 0.87, 1.15, 1.24))
          }
          y(object, object.y, 2.81, Ct, S * fraction2, -elapsed, 1.16, 8)
        }
      }
    }
    if (x.key === 'fracture' && x.objects.length === 2) {
      let M = /** @type {E.Zone} */ (x.zones.at(-1)).kind === 'low' ? as : Qe
      c(x.objects[0], x.objects[1], M, S, 0.16)
    }
    if (x.key === 'shadow-bite')
      for (let zone of x.zones)
        (Fe(vector3, zone, zone.yaw, 0, 0.22), Fe(vector32, zone, zone.yaw, zone.length, 0.61), f(vector3, vector32, rs, S, 1.34, 0.86))
  }
  function w(/** @type {E.Attack} */ x, /** @type {THREE.Vector3} */ from, /** @type {number} */ S, /** @type {number} */ z) {
    let gate = x.gate
    if (!gate) return
    let fraction = smoothStep(x.elapsed / 0.61)
    ;(vector3.set(gate.x, gateHeight, gate.z).lerp(from, 1 - fraction), (vector3.y += 2.52 * Math.sin(fraction * Math.PI)))
    let fraction2 = smoothStep((z - 0.61) / 0.39)
    if (x.key === 'black-noon' || x.shade) {
      let k = x.key === 'black-noon' ? as : Ct
      if (
        (c(from, vector3, k, S * (0.27 + 0.52 * fraction2), 0.86, 1.28),
        x.other && c(from, vector32.set(x.other.x, gateHeight, x.other.z), Ct, S * fraction2, 0.87, 2.14),
        x.shade)
      ) {
        let F = gate.yaw + Math.PI
        for (let index = 0; index < 7; index++) {
          let C = F + (index - 3) * 0.25 + 0.12 * Math.sin(x.elapsed * 5 + index)
          ;(Fe(vector32, gate, C, radius * (0.5 + 0.47 * fraction2), 0.25), s.add(vector3, vector32, Ct, S * fraction2 * 0.42, 0.45, 1.78, 0.6, index))
        }
      }
    }
    if ((x.key === 'bank-shot' || x.key === 'the-long-jump') && x.flight) {
      let gate2 = x.ascent.gate,
        fraction3 = smoothStep((x.elapsed - x.ascent.peak + 0.24) / 0.35)
      for (let A = -1; A <= 1; A += 2)
        (Fe(vector3, gate2, gate.yaw + (A * Math.PI) / 2, 2.33, gateHeight),
          Fe(vector32, from, gate.yaw + (A * Math.PI) / 2, 0.79, from.y),
          f(vector3, vector32, Ct, S * fraction3, 1.1, 2.07))
    }
    if (
      x.key === 'needles-eye' &&
      (vector32.set(x.target.x, 0.21, x.target.z), c(vector3, vector32, Ct, S * (0.19 + 0.77 * fraction2), 0.98 - 0.76 * fraction2), x.live)
    )
      for (let index2 = 0; index2 < 8; index2++)
        (Fe(vector33, x.target, (TAU * index2) / 8, 2.12, 0.14), s.add(vector32, vector33, Qe, S, 0.38, 2.52, 0.24, index2))
    if (x.key === 'scissors')
      for (let index3 = 0; index3 < x.walls.length; index3++) {
        let { gate: gate3 } = x.walls[index3]
        ;(vector3.set(gate3.x, gateHeight, gate3.z), c(vector3, x.objects[index3], Ct, S * (0.31 + 0.62 * fraction2), 0.47))
      }
  }
  function b(/** @type {E.Attack} */ x, /** @type {E.Frame} */ T, /** @type {THREE.Vector3} */ S, /** @type {number} */ z, /** @type {number} */ P) {
    let elapsed = x.elapsed
    if (x.key === 'halo' || x.key === 'duskfall') {
      let M = x.key === 'halo' ? outerRing : innerRing,
        k = x.key === 'halo' ? 0.17 : x.ceiling
      if (
        (y(Ke, k, M, Ct, z * P, elapsed * 0.22, 1.32, 16),
        x.key === 'halo' && y(Ke, 0.21, innerRing, Qe, z * P, -elapsed * 0.28, 2.15, 12),
        x.key === 'duskfall')
      )
        for (let index = 0; index < 9; index++) {
          let A = elapsed * 0.49 + (TAU * index) / 9
          ;(Fe(vector3, Ke, A, innerRing, k), Fe(vector32, Ke, A + 0.69, innerRing * 0.17, k + 0.67), f(vector32, vector3, Qe, z * 0.83, 1.35, 0.51))
        }
    }
    if (x.key === 'thunderhead' || x.key === 'molt' || x.key === 'high-water') {
      let zone = x.zones[0],
        k = zone.kind === 'low',
        F = z * (x.live ? 1 : 0.29 * P),
        A = k ? 20 : 12
      for (let index2 = 0; index2 < A; index2++) {
        let j = zone.yaw - zone.arc + (2 * zone.arc * index2) / A,
          outer = zone.outer
        ;(Fe(vector3, zone, j, outer, 0.21),
          Fe(vector32, zone, j + (2 * zone.arc) / A, outer, 0.21),
          s.add(vector3, vector32, k ? as : Qe, F, 0.27, k ? 0.09 : 0.49, k ? 0.047 : 0.24, index2))
      }
    }
    if (
      ((x.key === 'glass-house' || x.key === 'tax-of-light') &&
        (vector3.set(x.focus.x, x.key === 'glass-house' ? 2.1 : 0.78, x.focus.z),
        x.key === 'tax-of-light'
          ? c(vector3, vector32.set(T.player.x, T.player.y + 0.79, T.player.z), Qe, z, 0.36, 0.73)
          : (c(S, vector3, Qe, z * 0.41, 0.32, 2.16),
            y(x.target, 3.45 * P, x.cageRadius, Qe, z * 0.72, elapsed * 0.32, 0.43, 12))),
      x.key === 'red-wind' || x.key === 'meridian' || x.key === 'compass-rose' || x.key === 'pinwheel')
    )
      for (let zone2 of x.zones) {
        if (mo(zone2) || zone2.length < 0.08) continue
        let k = x.key === 'meridian' ? 2.18 : 1.1
        ;(Fe(vector3, zone2, zone2.yaw, 0, k * 0.28),
          Fe(vector32, zone2, zone2.yaw, zone2.length, k),
          c(vector3, vector32, x.key === 'red-wind' ? Qe : Ct, z * (0.14 + 0.56 * P), 0.36, k * 0.62))
      }
    if (x.key === 'inhale' || x.key === 'last-breath') {
      let M = x.key === 'inhale'
      for (let index3 = 0; index3 < 7; index3++) {
        let F = x.direction + (index3 - 3) * (M ? 0.081 : 0.16)
        ;(Fe(vector3, x.origin, F, 1.81, 1.56),
          Fe(vector32, x.origin, F, M ? x.reach : 16, 0.39 + Math.sin(index3 * 4 + elapsed * 3) * 0.31),
          f(M ? vector32 : vector3, M ? vector3 : vector32, M ? rs : Qe, z * P * 0.48, 1.17, 0.16))
      }
    }
    if (x.key === 'skewer' || x.key === 'falling-leaf') {
      let object = x.objects[0]
      ;(vector3.set(object.x, object.y + 3.28, object.z), c(vector3, object, Ct, z, 0.64 * (1 - P * 0.76)))
    }
    if (x.key === 'broadside' || x.key === 'gutter' || x.key === 'stone-skip')
      for (let object2 of x.objects) {
        if (x.key === 'stone-skip' && !x.live) continue
        let k = x.key === 'stone-skip' && object2.size < 0.5,
          F = k ? Math.atan2(object2.x - x.end.x, object2.z - x.end.z) : object2.yaw,
          A = k ? Math.min(2.1, Math.hypot(object2.x - x.end.x, object2.z - x.end.z)) : Math.min(4.3, x.progress * 18)
        ;(Fe(vector3, object2, F, -A, object2.y + 0.36), f(vector3, object2, Qe, z * 0.78, 0.64, 0.12))
      }
  }
  return (/** @type {E.Frame} */ x, /** @type {E.Attack|null} */ T, /** @type {THREE.Vector3} */ S, /** @type {THREE.PerspectiveCamera} */ z) => {
    if (T) {
      let fraction = smoothStep(T.elapsed / T.wind),
        fraction2 = smoothStep((T.wind + T.active - T.elapsed) / 0.12),
        M = smoothStep(T.elapsed / 0.19) * fraction2
      ;(T.extra && (u(T, S, M, z), b(T, x, S, M, fraction)), w(T, S, M, fraction))
    }
    ;(s.flush(x.time), i.flush(x.time))
  }
}
function X0(/** @type {E.Layout['surfaces']} */ n, /** @type {()=>number} */ e) {
  let o = n(),
    t = (/** @type {number} */ angle, /** @type {number} */ i, /** @type {number} */ p) => [Math.sin(angle) * i, p, Math.cos(angle) * i],
    r = 16,
    a = TAU / r
  for (let index = 0; index < r; index++) {
    let i = index * a + 0.013,
      p = i + a - 0.026,
      l = 0.92 + 0.08 * e(),
      h = 0.064 + 0.042 * e(),
      d = index % 2 ? 0.34 : 0.16,
      g = e() * 21,
      m = [t(i, d, h), t(i, l - 0.09, h), t(p, l - 0.08, h), t(p, d, h)],
      c = [t(i, d, 0), t(i, l, 0), t(p, l, 0), t(p, d, 0)],
      f = [t(i, d, -0.12), t(i, l - 0.03, -0.11), t(p, l - 0.08, -0.14), t(p, d, -0.12)]
    o.stone(m, 0.76 + 0.24 * e(), g)
    for (let index2 = 0; index2 < 4; index2++) {
      let v = (index2 + 1) % 4
      ;(o.stone([m[index2], c[index2], c[v], m[v]], 0.62, g), o.stone([c[index2], f[index2], f[v], c[v]], 0.23, g))
    }
    o.stone(f.reverse(), 0.32, g)
  }
  return o.geometry()
}
function xi(/** @type {THREE.Scene} */ n, /** @type {E.Layout} */ e, /** @type {typeof xt} */ o, /** @type {E.Batch} */ t, /** @type {E.Batch} */ r, /** @type {boolean} */ a) {
  let s = seededRandom(1893),
    i = Hn(n, e),
    slabs = o(n, 'slabs', Zn(e.surfaces, s, 7), i, 24),
    discs = o(n, 'discs', X0(e.surfaces, s), i, 1),
    vector3 = new Vector3(0, 1, 0),
    d = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2),
    euler2 = new Euler(0, 0, 0, 'YXZ'),
    quaternion4 = new Quaternion(),
    c = new Quaternion(),
    f = Array.from(
      {
        length: 43,
      },
      () => ({
        height: 0.66 + s() * 0.44,
        depth: 0.81 + s() * 0.27,
        yaw: (s() - 0.5) * 0.67,
        pitch: 0.12 + 0.29 * s(),
        offset: (s() - 0.5) * 0.19,
      }),
    )
  function y(/** @type {number} */ b, /** @type {number} */ x, /** @type {number} */ T, /** @type {number} */ S, /** @type {number} */ z, /** @type {number} */ P) {
    t.add(b, 0.026, x, S, z, 1, -Math.PI / 2, T, 0, 16777215, P)
  }
  function v(/** @type {E.Attack} */ b) {
    if (!b.live) return
    let sine = Math.sin(b.direction),
      cosine = Math.cos(b.direction),
      S = 7,
      z = b.count - b.zones.length,
      P = (S - 1) / 2
    for (let index = 0; index < b.zones.length; index++) {
      let zone = b.zones[index]
      if (!zone.active) break
      let k = (2 * zone.width) / S,
        fraction = easeOutCubic(zone.rise * 0.78)
      if (fraction < 0.001) continue
      let A = fraction * (0.42 + 0.74 * zone.rise)
      for (let index2 = 0; index2 < S; index2++) {
        let j = f[((z + index) * S + index2) % f.length],
          W = (index2 - P) * k,
          I = (0.5 + j.offset) * zone.length,
          _ = zone.x + W * cosine + I * sine,
          L = zone.z - W * sine + I * cosine
        if (_ * _ + L * L > e.radius ** 2) continue
        let R = index2 - P,
          Y = (1 - 0.16 * Math.abs(R)) * j.height * fraction * (a ? 1.12 : 1.94),
          O = b.direction + j.yaw * (Math.abs(R) === P ? 0.8 : 3.3),
          X = j.offset < 0 ? -1 : 1
        ;(y(_, L, b.direction, k, zone.length * 0.85, fraction),
          slabs.add(
            _,
            Y - 0.05,
            L,
            k * 1.21,
            Y + 0.38,
            zone.length * j.depth,
            -j.pitch * fraction * X,
            X < 0 ? O + Math.PI : O,
            -R * 0.083 * fraction * X,
            16733980,
            A,
          ))
      }
    }
  }
  function u(/** @type {E.Zone&{rise:number}} */ position2) {
    let fraction = easeOutCubic(position2.rise)
    if (fraction < 0.001) return
    let sine = Math.sin(position2.yaw),
      cosine = Math.cos(position2.yaw),
      z = (position2.width * 2) / 5
    for (let index = 0; index < 5; index++) {
      let V = f[index],
        M = (index - 2) * z,
        k = position2.x - sine * 0.55 + cosine * M,
        F = position2.z - cosine * 0.55 - sine * M
      if (k * k + F * F > e.radius ** 2) continue
      let A = V.height * (1.48 - 0.24 * Math.abs(index - 2)) * fraction
      ;(y(k, F, position2.yaw, z * 1.25, 0.94, fraction),
        slabs.add(
          k,
          A - 0.04,
          F,
          z * 1.42,
          A + 0.34,
          0.97 * V.depth,
          -V.pitch * fraction,
          position2.yaw + V.yaw,
          V.offset,
          16757814,
          0.53 * fraction,
        ))
    }
  }
  function w(/** @type {E.Attack} */ b, /** @type {E.Attack['objects'][number]} */ x) {
    let { x: T, y: S, z, yaw, size } = x,
      { rise, flight } = b
    if (rise < 0.001) return
    let F = a ? 0 : 5.7 * flight + 1.12 * rise,
      A = a ? 0 : Math.sin(flight * TAU) * 0.26,
      C = rise * 0.34 * (1 - flight),
      j = size * (0.84 + 0.16 * rise)
    ;(quaternion4.setFromEuler(euler2.set(C, yaw, A)),
      quaternion4.multiply(c.setFromAxisAngle(vector3, F)),
      discs.add(T, S, z, j, j, j, quaternion4, 0, 0, 16745001, 1.15 * rise),
      y(T, z, yaw, size * 1.34, size * 1.29, 0.92 * rise),
      quaternion4.multiply(d),
      r.add(T, S, z, j, j, j * 0.42, quaternion4, 0, 0, 16761172, rise))
  }
  return {
    slabs,
    discs,
    ridge: v,
    shelter: u,
    skip: w,
  }
}
var io = 16756787,
  co = 16772277,
  gn = 10219007,
  cs = {
    toneMapped: !1,
    fog: !1,
  },
  qo = {
    ...cs,
    transparent: !0,
    depthWrite: !1,
    blending: De,
  }
function N0() {
  return new ShaderMaterial({
    ...qo,
    side: be,
    forceSinglePass: !0,
    uniforms: {
      seconds: {
        value: 0,
      },
    },
    vertexShader: `
      varying vec3 hue;
      varying vec2 strandPoint;
      varying float span;
      void main(){
        span=length(instanceMatrix[1].xyz);
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,position.y,0.,1.);
        vec2 axis=(modelViewMatrix*vec4(instanceMatrix[1].xyz,0.)).xy;
        vec2 tangent=axis/max(length(axis),.00001);
        float width=length(instanceMatrix[0].xyz);
        p.xy+=vec2(tangent.y,-tangent.x)*position.x*width*5.;
        gl_Position=projectionMatrix*p;
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #else
          hue=vec3(1.);
        #endif
        strandPoint=vec2(position.x,position.y+.5);
      }
    `,
    fragmentShader:
      Te +
      `
      uniform float seconds;
      varying vec3 hue;
      varying vec2 strandPoint;
      varying float span;
      void main(){
        float u=strandPoint.x, v=strandPoint.y;
        float d=v*span;
        float taper=smoothstep(0.,min(span*.42,.53),min(d,span-d));
        float flow=wind(vec2(d*1.63-seconds*13.2,seconds));
        float pulse=pow(flow,3.);
        float ripple=wind(vec2(d*6.83-seconds*14.6,u*.83+flow))-.5;
        float line=u-ripple*.13*taper;
        float sharp=exp(-abs(line)*16.);
        float loose=exp(-abs(u)*4.)*(.28+.37*flow);
        float flame=exp(-abs(line-ripple*.69)*14.)*pulse;
        vec3 c=hue*(.38+.48*flow)+max(hue.r,hue.b)*vec3(.47,.44,.34)*(sharp+flame);
        float alpha=(.8*sharp+loose+flame)*(.22+.78*taper);
        gl_FragColor=vec4(c,alpha);
        #include <colorspace_fragment>
      }
    `,
  })
}
function is(/** @type {string} */ n, e = !1) {
  return new ShaderMaterial({
    ...(e ? qo : cs),
    transparent: !0,
    depthWrite: !1,
    side: be,
    forceSinglePass: !0,
    uniforms: {
      seconds: {
        value: 0,
      },
      sunAge: {
        value: -1,
      },
    },
    vertexShader: `
      varying vec2 v;
      varying vec3 hue;
      void main(){
        v=position.xy;
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #else
          hue=vec3(1.);
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:
      Te +
      `
      varying vec2 v;
      varying vec3 hue;
      uniform float seconds;
      uniform float sunAge;
      void main(){
        ${n}
        #include <colorspace_fragment>
      }
    `,
  })
}
var Q0 = fragmentSource8,
  Z0 = `
  float r=length(v);
  if(r>1.)discard;
  float fog=wind(v*1.73+seconds*.27);
  float tremor=wind(v*11.+fog*.86-seconds*.39);
  float edge=exp((r-1.)*38.);
  vec3 thin=vec3(.61,.4,.07)*edge;
  gl_FragColor=vec4(hue+thin,.13+.31*fog*tremor+.62*edge);
`,
  H0 = `
  float r=dot(v,v);
  float a=1.-smoothstep(0.,1.,r);
  gl_FragColor=vec4(vec3(.024,.016,.015),hue.r*a*a*.59);
`
function xt(/** @type {THREE.Scene} */ n, /** @type {string} */ e, /** @type {THREE.BufferGeometry} */ o, /** @type {THREE.Material} */ t, /** @type {number} */ r) {
  let a = Xe(n, 'Lion \xB7 ' + e, o, t, r)
  a.renderOrder = 6
  let s = 0,
    object3D = new Object3D(),
    color = new Color()
  function l(/** @type {number} */ d, /** @type {number} */ g, /** @type {number} */ m, /** @type {number} */ c, /** @type {number} */ f, /** @type {number} */ y, /** @type {THREE.Quaternion|number} */ v, /** @type {number} */ u, /** @type {number} */ w, /** @type {number} */ b, x = 1) {
    s >= r ||
      (object3D.position.set(d, g, m),
      object3D.scale.set(c, f, y),
      /** @type {THREE.Quaternion} */ (v)?.isQuaternion ? object3D.quaternion.copy(/** @type {THREE.Quaternion} */ (v)) : object3D.rotation.set(/** @type {number} */ (v), u, w, 'YXZ'),
      object3D.updateMatrix(),
      a.setMatrixAt(s, object3D.matrix),
      a.setColorAt(s, color.setHex(b).multiplyScalar(x)),
      s++)
  }
  function h() {
    ;(Ce(a, s), (s = 0))
  }
  return {
    add: l,
    flush: h,
  }
}
function $0(/** @type {THREE.Scene} */ n, /** @type {E.Model} */ e) {
  let group = new Group(),
    shaderMaterial = new ShaderMaterial({
      ...cs,
      transparent: !0,
      side: vs,
      vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      varying float rim;
      varying float light;
      varying float height;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 mv=modelViewMatrix*vec4(transformed,1.);
        height=(modelMatrix*vec4(transformed,1.)).y;
        vec3 n=normalize(normalMatrix*objectNormal);
        light=max(0.,dot(n,normalize(vec3(-.5,.9,.4))));
        rim=pow(max(0.,1.-abs(dot(n,normalize(mv.xyz)))),2.);
        gl_Position=projectionMatrix*mv;
      }
    `,
      fragmentShader: `
      varying float rim;
      varying float height;
      varying float light;
      void main(){
        float streak=.5+.5*sin(height*36.);
        vec3 body=mix(vec3(.008,.043,.105),vec3(.05,.36,.54),light);
        vec3 edge=mix(vec3(.18,.81,1.),vec3(1.,.91,.69),rim);
        gl_FragColor=vec4(mix(body,edge,smoothstep(.03,.7,rim))+.025*streak,.77+.22*rim);
        #include <colorspace_fragment>
      }
    `,
    })
  n.add(group)
  /** @type {E.Fur|undefined} */
  let r
  ;(e?.root.traverse((mesh) => {
    if (
      !/** @type {E.Fur} */ (mesh).isSkinnedMesh ||
      (/** @type {E.Fur} */ (mesh).skeleton.bones[/** @type {E.Fur} */ (mesh).geometry.attributes.skinIndex.getX(0)] === e.orb && (r = /** @type {E.Fur} */ (mesh)),
      !/** @type {E.Fur} */ (mesh).visible || !['Sable', 'Coat', 'Porcelain', 'Gold'].includes(/** @type {E.Fur} */ (mesh).material.name))
    )
      return
    let skinnedMesh = new SkinnedMesh(/** @type {E.Fur} */ (mesh).geometry, shaderMaterial)
    ;((skinnedMesh.name = 'Lion \xB7 apparition'),
      (skinnedMesh.bindMode = zs),
      skinnedMesh.bind(/** @type {E.Fur} */ (mesh).skeleton, /** @type {E.Fur} */ (mesh).bindMatrix),
      (skinnedMesh.frustumCulled = !1),
      group.add(skinnedMesh))
  }),
    (group.matrixAutoUpdate = !1))
  let matrix4 = new Matrix4()
  return (/** @type {boolean} */ visible, /** @type {(E.Position&{yaw:number})|undefined} */ position2) => {
    ;(r && (r.visible = visible),
      (group.visible = !!position2),
      !(!position2 || !e) &&
        (matrix4.copy(e.root.matrixWorld).invert(),
        group.matrix.makeRotationY(position2.yaw).setPosition(position2.x, position2.y, position2.z).multiply(matrix4),
        (group.matrixWorldNeedsUpdate = !0)))
  }
}
function J0(/** @type {THREE.Scene} */ n) {
  let mesh = new Mesh(
    new ge(2, 2),
    new ShaderMaterial({
      ...qo,
      uniforms: {
        intensity: {
          value: 0,
        },
      },
      vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      varying vec2 p;
      uniform float intensity;
      void main(){
        vec2 q=abs(p);
        float r=length(p);
        float diamond=exp(-abs(q.x+q.y-.32)*87.);
        float beam=exp(-min(q.x*1.6,q.y)*98.)*pow(max(0.,1.-r),2.);
        float a=exp(-7.*r)+diamond*.46+beam*1.35;
        gl_FragColor=vec4(1.,.73+.24*beam,.24+beam,min(1.,a*intensity));
        #include <colorspace_fragment>
      }
    `,
    }),
  )
  return (
    (mesh.name = 'Lion \xB7 sun star'),
    (mesh.renderOrder = 7),
    n.add(mesh),
    (/** @type {THREE.Vector3} */ o, /** @type {THREE.PerspectiveCamera} */ t, /** @type {number} */ r, /** @type {number} */ a) => {
      ;((mesh.visible = r > 0),
        mesh.visible &&
          (mesh.position.copy(o),
          mesh.scale.setScalar(r),
          mesh.quaternion.copy(t.quaternion),
          (mesh.material.uniforms.intensity.value = a)))
    }
  )
}
function K0(/** @type {E.Model} */ n, /** @type {E.Batch} */ e) {
  let o = Array.from(
      {
        length: 48,
      },
      (i, p) => {
        let l = String(p + 1).padStart(2, '0')
        return ['Lock_', 'Silk_', 'Thread_'].map((h) => n?.root.getObjectByName(h + l))
      },
    ),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3()
  return (/** @type {E.Attack|null} */ i) => {
    if (!i || i.elapsed > 0.87) return
    let [p, l, h] = o[i.id - 1]
    if (!(!p || !l || !h)) {
      ;(p.getWorldPosition(vector3), l.getWorldPosition(vector32), h.getWorldPosition(vector33))
      for (let index = 0; index < 31; index++) {
        let fraction = clamp((i.elapsed - 0.006 * index) / 0.57)
        if (fraction === 0 || fraction === 1) continue
        let fraction2 = smoothStep(fraction / 0.62)
        vector34.copy(vector3)
          .lerp(vector32, fraction2)
          .lerp(vector33, fraction2 * fraction2)
        let c = Math.max(0, fraction - 0.36),
          angle = 2.4 * index + 0.48 * fraction,
          y = 0.026 * (1 - c) * Math.sin(fraction * Math.PI)
        e.add(
          vector34.x + Math.cos(angle) * c * 0.91,
          vector34.y + 1.81 * c,
          vector34.z + Math.sin(angle) * c * 0.91,
          y,
          y * 4,
          y,
          angle * 0.15,
          angle,
          c,
          index % 4 ? io : co,
          1.61,
        )
      }
    }
  }
}

export { hi, gi, ss, mi, yi, xi, io, co, gn, qo, N0, is, Q0, Z0, H0, xt, $0, J0, K0 }
