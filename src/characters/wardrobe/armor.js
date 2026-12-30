// 防具与武器表面材质。
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as THREE from 'three' */
import {
  Ic as Vector3,
  Qc as Matrix4,
  Vc as Color,
  ae as MeshStandardMaterial,
  dd as Z,
  fd as BufferGeometry,
  j as ut,
  nd as Mesh,
} from '../../vendor/three-webgl.js'

/** @type {Record<Wardrobe.Weapon, Wardrobe.ArmorSize>} */
var kr = {
  nodachi: {
    wrist: 0.055,
    forearm: 0.081,
    shoulder: 0.117,
    layers: 3,
    flare: 0.052,
    side: 'r',
  },
  'sword-shield': {
    wrist: 0.048,
    forearm: 0.068,
    shoulder: 0.108,
    layers: 3,
    flare: 0.068,
  },
  bow: {
    wrist: 0.044,
    forearm: 0.061,
    shoulder: 0.086,
    layers: 2,
    flare: 0.045,
    side: 'l',
  },
  'dual-swords': {
    wrist: 0.042,
    forearm: 0.052,
    shoulder: 0.092,
    layers: 2,
    flare: 0.049,
  },
  gunner: {
    wrist: 0.04,
    forearm: 0.055,
    shoulder: 0.075,
    layers: 3,
    flare: 0.048,
  },
  'gun-sword': {
    wrist: 0.047,
    forearm: 0.07,
    shoulder: 0.109,
    layers: 3,
    flare: 0.077,
    side: 'r',
  },
  fists: {
    wrist: 0.062,
    forearm: 0.095,
    shoulder: 0.081,
    layers: 1,
    flare: 0.032,
  },
  scythe: {
    wrist: 0.044,
    forearm: 0.062,
    shoulder: 0.092,
    layers: 3,
    flare: 0.089,
  },
  staff: {
    wrist: 0.041,
    forearm: 0.052,
    shoulder: 0.076,
    layers: 2,
    flare: 0.039,
  },
  greatsword: {
    wrist: 0.057,
    forearm: 0.081,
    shoulder: 0.124,
    layers: 3,
    flare: 0.066,
  },
  spear: {
    wrist: 0.044,
    forearm: 0.061,
    shoulder: 0.094,
    layers: 2,
    flare: 0.054,
  },
  hammer: {
    wrist: 0.06,
    forearm: 0.088,
    shoulder: 0.133,
    layers: 3,
    flare: 0.051,
  },
}
function zr(/** @type {ContractsTypes.Livery} */ n) {
  return {
    trim: new Color(n.trim).multiplyScalar(1.35),
    enamel: new Color(n.metal),
    accent: new Color(n.glow).multiplyScalar(1.85),
    shaded: new Color(n.metal).multiplyScalar(0.22),
  }
}
function yo(/** @type {THREE.Object3D} */ n, /** @type {THREE.Object3D} */ o, /** @type {number} */ r) {
  let worldPosition = n.getWorldPosition(new Vector3()),
    t = o.getWorldPosition(new Vector3()).sub(worldPosition),
    e = t.length()
  t.normalize()
  let c = new Vector3().crossVectors(t, new Vector3(r, 0, 0)).normalize(),
    i = new Vector3().crossVectors(c, t),
    /** @type {number[]} */ s = [],
    /** @type {number[]} */ l = [],
    /** @type {number[]} */ f = [],
    vector3 = new Vector3()
  function p(/** @type {number} */ d, /** @type {number} */ m, /** @type {Wardrobe.ArmorRing[]} */ g, w = 0) {
    let y = s.length / 3
    for (let index = 0; index <= m; index++) {
      let b = (2 * index) / m - 1,
        M = 1 - Math.abs(b)
      for (let [v, k, z, P, C, A = 0, S = 1] of g) {
        let angle = w + A + b * d * S,
          F = k + P * M ** 4
        ;(vector3.copy(worldPosition).addScaledVector(t, v * e + M * z),
          vector3.addScaledVector(i, Math.cos(angle) * F).addScaledVector(c, Math.sin(angle) * F),
          s.push(vector3.x, vector3.y, vector3.z),
          l.push(C.r, C.g, C.b))
      }
      if (index)
        for (let index2 = 1; index2 < g.length; index2++) {
          let k = y + (index - 1) * g.length + index2,
            z = k + g.length
          f.push(k - 1, z - 1, z, k - 1, z, k)
        }
    }
  }
  function h(/** @type {THREE.MeshStandardMaterial} */ d) {
    let bufferGeometry = new BufferGeometry()
    ;(bufferGeometry.setAttribute('position', new Z(s, 3)),
      bufferGeometry.setAttribute('color', new Z(l, 3)),
      bufferGeometry.setIndex(f),
      bufferGeometry.applyMatrix4(n.matrixWorld.clone().invert()),
      bufferGeometry.computeVertexNormals())
    let mesh = new Mesh(bufferGeometry, d)
    return ((mesh.name = 'inlay-' + n.name), (mesh.castShadow = mesh.receiveShadow = !0), n.add(mesh), mesh)
  }
  return {
    panel: p,
    mesh: h,
  }
}
/**
 * @param {ReturnType<typeof yo>} n
 * @param {Wardrobe.ArmorSize} size
 * @param {ReturnType<typeof zr>} colors
 */
function Sr(n, { wrist, forearm }, { trim, enamel, accent, shaded }) {
  ;(n.panel(Math.PI, 18, [
    [0.17, forearm, -0.024, 0.01, trim],
    [0.21, forearm, -0.024, 0.01, trim],
    [0.24, forearm * 0.98, -0.024, 0.009, shaded],
    [0.59, wrist * 1.33, -0.035, 0.008, enamel],
    [0.61, wrist * 1.35, -0.035, 0.008, trim],
    [0.64, wrist * 1.33, -0.035, 0.008, shaded],
    [0.86, wrist, 0, 0.004, enamel],
    [0.89, wrist * 1.03, 0, 0.004, trim],
    [0.93, wrist, 0, 0.004, trim],
  ]),
    n.panel(0.24, 4, [
      [0.42, forearm + 0.005, -0.046, 0.019, trim],
      [0.42, forearm + 0.005, -0.02, 0.025, accent],
      [0.42, forearm + 0.005, 0.032, 0.015, trim],
    ]))
}
/**
 * @param {ReturnType<typeof yo>} n
 * @param {Wardrobe.ArmorSize} size
 * @param {ReturnType<typeof zr>} colors
 */
function Ar(n, { shoulder, layers, flare }, { trim, enamel, shaded }) {
  for (let index = 0; index < layers; index++) {
    let s = shoulder * (1 - 0.072 * index),
      l = index * 0.16,
      f = flare * (1 - 0.22 * index)
    n.panel(1.68 - 0.15 * index, 14, [
      [l - 0.12, s * 0.79, -f, f * 0.78, trim],
      [l - 0.095, s * 0.87, -f, f * 0.83, trim],
      [l - 0.03, s * 0.97, -f, f * 0.68, enamel],
      [l + 0.14, s, -f * 0.37, f * 0.42, shaded],
      [l + 0.18, s * 1.03, -f * 0.32, f * 0.42, trim],
      [l + 0.2, s * 1.03, -f * 0.32, f * 0.42, trim],
      [l + 0.22, s * 0.94, -f * 0.31, f * 0.27, shaded],
    ])
  }
}
/**
 * @param {ReturnType<typeof yo>} n
 * @param {boolean} o
 * @param {ReturnType<typeof zr>} colors
 */
function Fr(n, /** @type {boolean} */ o, { trim, enamel, accent, shaded }) {
  let color = new Color(11756832),
    i = new Color(16771514).multiplyScalar(1.38),
    color2 = new Color(o ? 3547180 : 7636396),
    l = o ? 0.094 : 0.097,
    f = o ? 0.063 : 0.056
  n.panel(Math.PI, 24, [
    [0.1, l * 0.93, -0.018, 0.003, shaded],
    [0.13, l, -0.026, 0.006, color],
    [0.16, l, -0.022, 0.008, i],
    [0.2, l * 0.96, -0.024, 0.006, enamel],
    [0.42, l * 0.87, -0.014, 0.004, shaded],
    [0.66, f * 1.11, 0.025, 0.004, color2],
    [0.72, f * 1.08, 0.025, 0.005, shaded],
    [0.77, f * 1.1, 0.017, 0.006, trim],
    [0.79, f * 1.14, 0.014, 0.007, color],
    [0.83, f * 1.14, 0.012, 0.007, i],
    [0.86, f * 1.05, 0.009, 0.003, shaded],
    [0.94, f * 1.02, 0, 0, enamel],
    [0.97, f * 1.07, 0, 0, trim],
    [1.01, f, 0, 0, color],
  ])
  for (let index = 0; index < 6; index++) {
    let p = (index * Math.PI) / 3
    ;(n.panel(
      0.49,
      6,
      [
        [0.195, l * 0.973, -0.035, 0.01, color],
        [0.222, l * 0.965, -0.034, 0.012, i],
        [0.245, l * 0.95, -0.033, 0.01, color2],
        [0.46, l * 0.85, 0.016, 0.014, enamel],
        [0.525, l * 0.82, 0.03, 0.012, shaded],
        [0.545, l * 0.82, 0.037, 0.012, color],
        [0.57, l * 0.8, 0.038, 0.012, trim],
        [0.595, l * 0.77, 0.034, 0.01, color],
      ],
      p,
    ),
      n.panel(
        0.13,
        2,
        [
          [0.18, l * 1.09, 0.002, 0.005, color, 0, 0.05],
          [0.33, l * 1.06, 0.001, 0.009, i],
          [0.41, l * 1.01, 0.004, 0.007, accent, 0, 0.64],
          [0.59, l * 0.95, 0.023, 0.003, trim, 0, 0.05],
        ],
        p,
      ))
    for (let h of [-1, 1])
      n.panel(
        0.062,
        2,
        [
          [0.29, l * 1.06, 0, 0.002, trim, h * 0.09, 0.02],
          [0.34, l * 1.02, 0, 0.003, i, h * 0.26],
          [0.44, l * 0.952, 0, 0.003, color, h * 0.34, 0.76],
          [0.52, l * 0.916, 0, 0.004, trim, h * 0.21, 0.64],
          [0.64, l * 0.917, 0, 0.002, i, h * 0.05, 0.02],
        ],
        p,
      )
  }
}
/**
 * @param {ReturnType<typeof yo>} n
 * @param {ReturnType<typeof zr>} colors
 */
function Cr(n, { trim, enamel, accent, shaded }) {
  let color = new Color(12043229)
  for (let index = 0; index < 3; index++) {
    let i = index * 0.19,
      s = 0.146 - 0.013 * index,
      l = 0.089 - 0.016 * index
    n.panel(1.85 - 0.13 * index, 20, [
      [i - 0.13, s * 0.55, -l, 0.042, shaded],
      [i - 0.07, s * 0.72, -l, 0.056, trim],
      [i, s * 0.92, -l, 0.051, color],
      [i + 0.09, s, -l * 0.57, 0.038, enamel],
      [i + 0.18, s * 0.96, 0.017, 0.024, shaded],
      [i + 0.192, s * 0.97, 0.023, 0.025, trim],
      [i + 0.216, s * 0.98, 0.028, 0.021, color],
      [i + 0.25, s * 0.9, 0.03, 0.015, shaded],
    ])
    for (let f of [-1, 1])
      n.panel(
        0.43,
        6,
        [
          [i, s * 0.94, -l * 0.8, 0.031, trim],
          [i + 0.06, s * 1.01, -l * 0.55, 0.031, color],
          [i + 0.115, s * 1.01, -l * 0.21, 0.024, enamel],
          [i + 0.18, s * 0.985, 0.015, 0.016, trim],
        ],
        f * 0.73,
      )
  }
  n.panel(0.19, 2, [
    [-0.03, 0.126, -0.087, 0.04, trim],
    [0.12, 0.168, -0.05, 0.039, accent],
    [0.22, 0.16, 0.01, 0.019, trim],
  ])
}
/**
 * @param {ReturnType<typeof yo>} n
 * @param {ReturnType<typeof zr>} colors
 */
function Tr(n, { trim, enamel, shaded }) {
  let color = new Color(10376218),
    color2 = new Color(16767626)
  n.panel(Math.PI, 24, [
    [0.24, 0.091, 0, 0.012, shaded],
    [0.28, 0.098, -0.012, 0.016, trim],
    [0.31, 0.1, -0.009, 0.012, color],
    [0.34, 0.099, -0.009, 0.01, shaded],
    [0.51, 0.096, -0.004, 0.009, enamel],
    [0.59, 0.093, 0, 0.007, shaded],
    [0.61, 0.095, 0, 0.009, color2],
    [0.65, 0.094, 0, 0.01, color],
    [0.68, 0.088, 0, 0.01, shaded],
  ])
  for (let index = 0; index < 6; index++) {
    let i = (index * Math.PI) / 3
    for (let s of [-1, 1])
      n.panel(
        0.076,
        2,
        [
          [0.29, 0.104, -0.012, 0.004, color, 0, 0.01],
          [0.36, 0.104, -0.012, 0.005, trim, s * 0.31],
          [0.44, 0.104, -0.004, 0.006, color2, s * 0.37, 0.85],
          [0.51, 0.101, -0.002, 0.004, color, s * 0.26, 0.97],
          [0.59, 0.098, 0.006, 0.004, trim, 0, 0.01],
        ],
        i,
      )
    n.panel(
      0.16,
      2,
      [
        [0.34, 0.109, 0, 0.002, color, 0, 0.01],
        [0.43, 0.108, 0, 0.007, trim],
        [0.55, 0.103, 0, 0.003, color, 0, 0.01],
      ],
      i,
    )
  }
}
/** @import * as Wardrobe from './contracts.ts' */
/** @type {(root: Wardrobe.Root, weapon: Wardrobe.Weapon, colors: Wardrobe.Livery) => { dispose(): void }} */
function xo(n, o, r) {
  let a = kr[o],
    t = zr(r),
    meshStandardMaterial = new MeshStandardMaterial({
      vertexColors: !0,
      metalness: 0.47,
      roughness: 0.32,
      side: ut,
    }),
    c = []
  n.updateWorldMatrix(!0, !0)
  for (let i of ['l', 'r']) {
    let s = (/** @type {string} */ p) => /** @type {THREE.Object3D} */ (n.getObjectByName(p + '_' + i)),
      l = i === 'l' ? 1 : -1,
      f = yo(s('lowerarm'), s('hand'), l)
    if (
      (o === 'fists' || o === 'greatsword' ? Fr(f, o === 'fists', t) : Sr(f, a, t),
      c.push(f.mesh(meshStandardMaterial)),
      a.side && i !== a.side)
    )
      continue
    let u = yo(s('upperarm'), s('lowerarm'), l)
    ;(o === 'fists' ? Tr(u, t) : o === 'greatsword' ? Cr(u, t) : Ar(u, a, t), c.push(u.mesh(meshStandardMaterial)))
  }
  return {
    dispose() {
      for (let i of c) (i.removeFromParent(), i.geometry.dispose())
      meshStandardMaterial.dispose()
    },
  }
}
var Pr = `
  varying vec3 vRest;
  uniform vec3 enamel;
  uniform vec3 textile;
  uniform vec3 filigree;
  uniform vec3 crystal;
  uniform float mail;
`,
  Ir = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t,vec3(.22,.68,.10)));
  float aged = smoothstep(.04,.76,luma);
  float plate = max(smoothstep(.17,.66,metalnessFactor),smoothstep(.41,.68,luma));
  float bronze = smoothstep(.20,.55,(t.r-t.b)/max(.04,t.r))*smoothstep(.42,.78,luma);
  vec3 p = vec3(abs(vRest.x),vRest.y,vRest.z);
  float seam = p.y+p.x*.5+p.z*.22;
  vec2 q = vec2((p.x+.23*p.z)*21.,seam*13.);
  vec2 d = abs(fract(q)-.5);
  float distanceToThread = abs(d.x+d.y-.49);
  float threadWidth = clamp(fwidth(q.x)+fwidth(q.y),.012,1.);
  float thread = (1.-smoothstep(.015,.035+threadWidth*.38,distanceToThread))*(1.-smoothstep(.15,.58,threadWidth));
  float knot = (1.-smoothstep(.01,.045+threadWidth*.32,dot(d,d)))*(1.-smoothstep(.12,.5,threadWidth));
  float edging = smoothstep(.937,.99,cos(seam*82.))*(1.-smoothstep(.1,.48,threadWidth));
  float inlay = max(bronze,thread*.38+edging*.42)*plate;
  vec3 silk = textile*(.22+1.02*aged+thread*.31)+vec3(.003,.003,.01);
  vec3 ceramic = enamel*(.22+1.22*aged)+.006;
  vec3 lacquer = mix(silk,ceramic,plate);
  vec3 mesh = vec3(.012,.014,.025)+textile*(.031+.08*aged)+filigree*thread*.052;
  diffuseColor.rgb = mix(mix(lacquer,filigree*(.28+.81*aged),inlay),mesh,mail);
  metalnessFactor = mix(.1+.36*plate+.24*inlay,.31,mail);
  roughnessFactor = mix(clamp(roughnessFactor*.77+.08-.17*inlay,.24,.73),.63,mail);
  totalEmissiveRadiance += (filigree*inlay*.15+crystal*knot*.105+enamel*plate*.055)*(1.-mail);
`,
  midnight = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t, vec3(.22, .68, .10)));
  float raised = smoothstep(.15, .72, luma);
  float etched = smoothstep(.15,.64,(t.r-t.b)/max(.04,t.r))*smoothstep(.31,.77,luma);
  float plate = max(smoothstep(.22,.7,metalnessFactor), smoothstep(.42,.74,luma));
  vec3 clothBase = textile*(.125+raised*.64);
  vec3 steel = enamel*(.085+1.2*raised) + t*.1;
  float gold = etched*(.45+.55*plate);
  vec3 surface = mix(mix(clothBase, steel, plate),filigree*(.17+.88*raised),gold);
  diffuseColor.rgb = mix(surface, vec3(.007,.009,.019)+textile*raised*.07, mail);
  metalnessFactor = mix(.1 + .42*plate + .18*gold,.22,mail);
  roughnessFactor = mix(clamp(.65-.27*plate-.11*gold,.25,.7),.65,mail);
  totalEmissiveRadiance += (filigree*gold*.085+steel*.05)*(1.-mail);
`,
  saffron = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t, vec3(.22, .68, .10)));
  float raised = smoothstep(.13,.72,luma);
  float gold = smoothstep(.30,.67,(t.r-t.b)/max(.05,t.r))*smoothstep(.46,.81,luma);
  float hem = smoothstep(.84,1.05,vRest.y)*(1.-smoothstep(1.06,1.23,vRest.y));
  float sash = max(hem*.65, smoothstep(.116,.184,vRest.z)*smoothstep(.22,.46,vRest.y));
  float boot = 1.-smoothstep(.36,.52,vRest.y);
  float piping = smoothstep(.95,.99,cos(vRest.y*174.))*smoothstep(.05,.085,vRest.y);
  vec3 leather = enamel*(.15+raised*.7)+vec3(.004,.004,.009);
  vec3 silk = mix(leather,textile*(.32+raised*.6),sash);
  silk = mix(silk, leather*.74 + textile*.18 + filigree*piping*.44, boot);
  diffuseColor.rgb = mix(mix(silk,filigree*(.18+.89*raised),gold),leather*.64,mail);
  metalnessFactor = .06+.48*gold;
  roughnessFactor = .68-.37*gold;
  totalEmissiveRadiance += filigree*gold*.075;
`,
  astral = `
  vec3 t = diffuseColor.rgb;
  float luma = sqrt(dot(t, vec3(.22,.68,.10)));
  float raised = smoothstep(.12,.68,luma);
  float skirt = 1.-smoothstep(.80,1.08,vRest.y);
  float pearls = smoothstep(.46,.75,luma);
  float gilding = smoothstep(.08,.43,(t.r-t.b)/max(.08,t.r))*smoothstep(.31,.58,luma);
  float front = smoothstep(.05,.13,vRest.z);
  float hem = 1.-smoothstep(.18,.72,vRest.y);
  vec3 violet = mix(vec3(.041,.01,.135), textile, .42+raised*.5);
  vec3 lace = mix(violet, enamel, (.45+raised*.4)*(1.-skirt*.85));
  vec3 silk = mix(lace, vec3(.052,.018,.159), hem*.85);
  silk = mix(silk, enamel, front*skirt*.48);
  vec3 woven = silk*(.21+1.25*raised);
  float arc = atan(vRest.x,-vRest.z+.00001);
  vec2 chart = vec2(arc*3.1831 + vRest.y*.75, vRest.y*9.);
  float thread = min(.4, fwidth(chart.x)+fwidth(chart.y));
  chart.x += .5*mod(floor(chart.y),2.);
  vec2 star = abs(fract(chart)-.5);
  float stitch = star.x*.98+star.y*.54+5.*star.x*star.y;
  float spread = smoothstep(.14,.21,length(vRest.xz));
  float glint = (1.-smoothstep(.028,.078+thread*.14,stitch))*skirt*spread*(1.-smoothstep(.12,.4,thread));
  float rim = 1.-abs(dot(normal, normalize(vViewPosition)));
  vec3 pearl = mix(enamel,filigree,gilding);
  diffuseColor.rgb = mix(woven,pearl*(.4+.7*raised),pearls) + filigree*glint*.64;
  metalnessFactor = .06 + .34*pearls + .18*gilding;
  roughnessFactor = .57-.28*pearls;
  totalEmissiveRadiance += (crystal*.11*rim*rim+filigree*glint*.37+silk*.06)*(1.-mail);
`,
  jr = {
    saffron,
    midnight,
    astral,
  }
function Br(/** @type {THREE.MeshStandardMaterial} */ n, /** @type {ContractsTypes.Livery} */ o, /** @type {boolean} */ r) {
  let onBeforeCompile = n.onBeforeCompile,
    t = n.customProgramCacheKey() + '.livery.' + (o.finish ?? 'brocade')
  ;((n.customProgramCacheKey = () => t),
    (n.onBeforeCompile = (material, c) => {
      ;(onBeforeCompile.call(n, material, c),
        (material.uniforms.enamel = {
          value: new Color(o.metal),
        }),
        (material.uniforms.textile = {
          value: new Color(o.cloth),
        }),
        (material.uniforms.filigree = {
          value: new Color(o.trim),
        }),
        (material.uniforms.crystal = {
          value: new Color(o.glow),
        }),
        (material.uniforms.mail = {
          value: Number(r),
        }),
        (material.vertexShader =
          `varying vec3 vRest;
` +
          material.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
vRest = position;`,
          )))
      let i = jr[/** @type {keyof typeof jr} */ (o.finish)] ?? Ir
      material.fragmentShader =
        Pr +
        material.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `{
` +
            i +
            `
}`,
        )
    }))
}
/** @type {(root: Wardrobe.Root, colors: Wardrobe.Livery) => void} */
function bo(n, o) {
  let set = new Set()
  n.traverse(/** @param {Wardrobe.ModelNode} node */ ({ isMesh, material }) => {
    if (!isMesh || set.has(material)) return
    set.add(material)
    let { kind } = material.userData,
      c = kind === 'mail' || material.name.endsWith('-body')
    ;(kind === 'outfit' || c) && Br(material, o, c)
  })
}
/** @type {(x: number, y: number, z: number) => Wardrobe.Vector} */
var Q = (n, o, r) => new Vector3(n, o, r),
  basis = new Matrix4().makeBasis(Q(0, 0, -1), Q(1, 0, 0), Q(0, -1, 0)),
  G = 16760922,
  Ye = 16774632,
  ve = 14675967,
  ht = [-1, 1],
  { abs: abs3, cos: cos3, sin: sin3, PI: N } = Math

export { xo, bo, Q, basis, G, Ye, ve, ht, abs3, cos3, sin3, N }
