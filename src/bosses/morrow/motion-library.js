// 方向动作、墙面交互片段与装配。
/** @import * as Mo from './stage-types.ts' */
/** @import * as Echo from './motion-types.ts' */
/** @import * as IdleTypes from '../../animation/idle.ts' */
/** @import * as DuelTypes from './duel.ts' */
/** @import * as RuntimeTypes from '../../combat/runtime.ts' */
/** @import * as THREE from 'three' */
/** @import * as LibraryTypes from '../../animation/library.ts' */
/** @import * as PresentationTypes from './presentation.ts' */
/** @import * as ContractsTypes from './contracts.ts' */
/** @import * as CrossingTypes from './crossing.ts' */
import { a as Mp } from '../../animation/impact-poses.js'
import { a as ie } from '../../shaders/forge-glsl.js'
import { c as sp } from '../../characters/wardrobe.js'
import { d as ep, e as tp } from '../../animation/motion-rig.js'
import { decodeClips } from '../../animation/clips.js'
import { d as Ft } from '../../animation/locomotion.js'
import { R as gait3 } from '../../skills/techniques.js'
import { a as gd } from '../../skills/attack-preview.js'
import { M as Ca, j as bs, k as zs, n as Od, q as qd, t as $d } from '../../effects/brush-strokes.js'
import {
  Fc as K,
  Ic as Vector3,
  Id as gs,
  Jd as fr,
  Qc as Matrix4,
  Tc as Group,
  Vd as Fd,
  Wd as xs,
  _d as ShaderMaterial,
  ae as MeshStandardMaterial,
  j as ze,
  md as MeshBasicMaterial,
  nd as Mesh,
} from '../../vendor/three-webgl.js'
import {
  setAnimationClip,
  a as PI,
  sinAngle,
  cosAngle,
  clamp,
  lerp,
  lengthXZ,
  shortestAngleDelta,
  yawTo,
} from '../../combat/unit.js'
import { createActor, setClip } from '../../animation/idle.ts'
import { readJson, readBinary } from '../../core/assets.ts'
import { easeTraversalRange, Hn } from './traversal-math.js'
import { groundOffset } from './reflection.js'
import { Zl } from './crossing-effects.js'
import { za, Ha } from './arrival-effects.js'

var T3 = [
    0, 0.5025, 0.9941, 1.4732, 1.9386, 2.3887, 2.8221, 3.2374, 3.633, 4.0076, 4.3597, 4.6879, 4.9907, 5.2666,
    5.5143, 5.7323, 5.919,
  ],
  A3 = [
    0, 0.5226, 1.0477, 1.5336, 1.9386, 2.2968, 2.6665, 3.0427, 3.4205, 3.795, 4.1611, 4.5138, 4.8482, 5.1594,
    5.4422, 5.6918, 5.9032, 6.0713, 6.196,
  ],
  C3 = ['F_0', 'F_L_45', 'L_90', 'B_L_45', 'B_180', 'B_R_45', 'R_90', 'F_R_45'],
  Mr = C3.map((bearing, index) => {
    let n = 'nodachi_dodge_combat_' + bearing.toLowerCase()
    return {
      id: n,
      bearing,
      clip: Ca(n),
      end: 1.4,
      root: index === 0 || index === 2 || index === 6 ? T3 : A3,
    }
  }),
  _3 = 3.42,
  L3 = 6
function f1(/** @type {{root: readonly number[]}} */ t, /** @type {number} */ e) {
  let root2 = t.root,
    fraction = clamp(e * 30 - L3, 0, root2.length - 1),
    i = Math.min(Math.floor(fraction), root2.length - 2)
  return lerp(root2[i], root2[i + 1], fraction - i) / /** @type {number} */ (root2.at(-1))
}
function d1(/** @type {IdleTypes.PlanarPoint & {radius: number}} */ position, /** @type {IdleTypes.PlanarPoint & {radius: number}} */ position2, /** @type {number} */ n, /** @type {number} */ a) {
  let i = n - position.x,
    r = a - position.z,
    o = position2.x - position.x,
    s = position2.z - position.z,
    c = o * i + s * r
  if (c <= 0) return !0
  let l = Math.min(1, c / (i * i + r * r))
  return lengthXZ(o - l * i, s - l * r) >= position.radius + position2.radius
}
/** @param {{fullStride?:boolean}} [i] */
function Sa(/** @type {DuelTypes.Duel} */ battle2, /** @type {RuntimeTypes.Heading & {radius: number}} */ position, /** @type {IdleTypes.PlanarPoint & {radius:number}} */ n, /** @type {number} */ dir, i) {
  let r = Mr[dir]
  if (!r) return null
  let o = i?.fullStride && dir === 0 ? /** @type {number} */ (r.root.at(-1)) : _3,
    angle = position.yaw + (dir * PI) / 4,
    endX = position.x + sinAngle(angle) * o,
    endZ = position.z + cosAngle(angle) * o
  return lengthXZ(endX, endZ) > battle2.rules.ring - position.radius || !d1(position, n, endX, endZ)
    ? null
    : {
        dir,
        clip: r.clip,
        frame: 0,
        frames: Math.round(0.55 / battle2.tick),
        x: position.x,
        z: position.z,
        endX,
        endZ,
      }
}
function p1(/** @type {DuelTypes.Duel} */ t, /** @type {RuntimeTypes.Heading & {radius:number} & Parameters<typeof setAnimationClip>[0]} */ actor, /** @type {IdleTypes.PlanarPoint & {radius:number}} */ target, /** @type {DuelTypes.Step} */ position) {
  let i = Mr[position.dir],
    time = (i.end * ++position.frame) / position.frames
  setAnimationClip(actor, position.clip, time)
  let fraction = f1(i, time),
    s = fraction > 0 && f1(i, time - i.end / position.frames) < 1
  if (s) {
    let c = lerp(position.x, position.endX, fraction),
      l = lerp(position.z, position.endZ, fraction)
    ;(!position.blocked && !d1(actor, target, c, l) && (position.blocked = !0), position.blocked || ((actor.x = c), (actor.z = l)))
  }
  if (fraction > 0) {
    let c = (s ? 8.4 : 6.4) * t.tick
    actor.yaw += clamp(shortestAngleDelta(actor.yaw, yawTo(actor, target)), -c, c)
  }
  return position.frame >= position.frames
}
var /** @type {Record<string, {last:number, contact:number, spacing:number, forward?:number[], lateral?:number[]}>} */ h1 = {
    shove_a: {
      last: 100,
      contact: 17,
      spacing: 0.9428,
    },
    shove_v: {
      last: 40,
      contact: 17,
      spacing: 0.9428,
      forward: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -0.0046, -0.018, -0.0397, -0.0689, -0.1051,
        -0.1476, -0.1959, -0.2493, -0.3072, -0.3691, -0.4342, -0.5019, -0.5717, -0.643, -0.715, -0.7873,
        -0.8592, -0.93, -0.9992, -1.0662, -1.136, -1.2122, -1.2888,
      ],
    },
    tackle_a: {
      last: 48,
      contact: 31,
      spacing: 5.2134,
      forward: [
        0, 0.1387, 0.2773, 0.416, 0.5546, 0.6933, 0.8319, 0.9706, 1.1092, 1.2479, 1.3865, 1.5252, 1.6638,
        1.8025, 1.9411, 2.0798, 2.2185, 2.3571, 2.4958, 2.6344, 2.7731, 2.9117, 3.0504, 3.189, 3.3277, 3.4683,
        3.6206, 3.7942, 3.9932, 4.2142, 4.4455, 4.667, 4.8592, 5.0442, 5.2264, 5.4047, 5.5782, 5.7458, 5.9067,
        6.06, 6.2052, 6.3416, 6.469, 6.5871, 6.6961, 6.7961, 6.8874, 6.9706, 7.0473,
      ],
      lateral: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -5e-4, -0.005, -0.0175,
        -0.0403, -0.0714, -0.1046, -0.1303, -0.1408, -0.1474, -0.1524, -0.1555, -0.1565, -0.1556, -0.1525,
        -0.1475, -0.1407, -0.1325, -0.123, -0.1128, -0.1021, -0.0915, -0.0812, -0.0717, -0.0631,
      ],
    },
    tackle_v: {
      last: 48,
      contact: 31,
      spacing: 5.2134,
      forward: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1e-4, -0.0013, -0.0059,
        -0.017, -0.0371, -0.0669, -0.1038, -0.1418, -0.1854, -0.2363, -0.2943, -0.3593, -0.4311, -0.5092,
        -0.5929, -0.6815, -0.7742, -0.8702, -0.9684, -1.0681, -1.1682, -1.2681, -1.3669, -1.4655,
      ],
      lateral: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -2e-4, -0.0021, -0.0084,
        -0.0205, -0.037, -0.0537, -0.0642, -0.0644, -0.0626, -0.0607, -0.0585, -0.0562, -0.0537, -0.0512,
        -0.0487, -0.0462, -0.0438, -0.0416, -0.0396, -0.0379, -0.0365, -0.0356, -0.0351, -0.0351,
      ],
    },
  },
  m1 = Object.keys(h1)
/** @returns {{clip:string,end:number,contact:number,spacing:number,forward:number,lateral:number,yaw:number}} */
function Xn(/** @type {string} */ t, e = 0) {
  let { last, spacing, contact, forward, lateral } = h1[t],
    fraction = clamp(e * 30, 0, last),
    c = Math.min(Math.floor(fraction), last - 1),
    l = (/** @type {number[] | undefined} */ u) => (u ? lerp(u[c], u[c + 1], fraction - c) : 0)
  return {
    clip: Ca('morrow_' + t),
    end: last / 30,
    contact: contact / 30,
    spacing,
    forward: l(forward),
    lateral: l(lateral),
    yaw: 0,
  }
}
var /** @type {Record<string,{forward:number[];lateral?:number[];yaw?:number[]}>} */ iu = {
    slide: {
      forward: [
        0, 0.2049, 0.4191, 0.6314, 0.8193, 0.9764, 1.1442, 1.3201, 1.5008, 1.6891, 1.8731, 2.0463, 2.2064,
        2.3528, 2.4925, 2.6126, 2.7027, 2.7842, 2.8423, 2.8785, 2.8978, 2.8987,
      ],
    },
    pivot: {
      forward: [
        0, 0.0944, 0.1833, 0.2741, 0.3598, 0.4258, 0.4742, 0.5191, 0.5633, 0.6103, 0.6627, 0.7233, 0.7921,
        0.8527, 0.9068, 0.9552, 0.9941, 1.0282, 1.0583, 1.0583,
      ],
      lateral: [
        0, 0.0095, 0.0224, 0.0409, 0.056, 0.0571, 0.0437, 0.0286, 0.0126, -0.0089, -0.0403, -0.0868, -0.1566,
        -0.2383, -0.325, -0.4161, -0.5105, -0.6139, -0.7212, -0.7212,
      ],
      yaw: [
        0, -0.014, -0.0539, -0.1164, -0.1982, -0.2963, -0.4072, -0.5279, -0.655, -0.7854, -0.9158, -1.0429,
        -1.1636, -1.2745, -1.3726, -1.4544, -1.5169, -1.5568, -1.5708, -1.5708,
      ],
    },
    push: {
      forward: [
        0, -0.3851, -0.7965, -1.2084, -1.5638, -1.8544, -2.1122, -2.3423, -2.5488, -2.693, -2.8079, -2.9659,
        -3.254, -3.5419, -3.6934, -3.7805, -3.8265, -3.8523, -3.8702, -3.8722, -3.9171, -3.9431, -3.9658,
        -3.951, -3.9783, -4.0065, -4.0346, -4.0622, -4.0895, -4.1176, -4.1461, -4.1477, -4.161, -4.161,
      ],
      lateral: [
        0, 0.028, 0.0223, 0.0115, 0.0043, 0.0026, 0.0027, 0.0039, 0.0063, 0.0095, -0.0367, -0.0324, -0.0268,
        -0.0233, -0.023, -0.027, -0.0277, -0.027, -0.029, -0.0379, -0.0103, -0.016, -0.0276, -0.0213, -0.0188,
        -0.0197, -0.021, -0.0224, -0.0252, -0.0301, -0.0346, -0.0316, -0.0378, -0.0378,
      ],
    },
    prone: {
      forward: Array(32).fill(0),
    },
    rise: {
      forward: [
        0, -0.0144, -0.0163, -0.0169, -0.0173, -0.0176, -0.0178, -0.0179, -0.0182, -0.0187, -0.019, -0.0189,
        -0.018, -0.0146, -0.0064, 0.0077, 0.0243, 0.0371, 0.0434, 0.0464, 0.049, 0.0539, 0.064, 0.0796,
        0.0985, 0.1196, 0.1421, 0.1649, 0.1871, 0.2108, 0.2371, 0.2639, 0.2888, 0.3094, 0.3233, 0.3259, 0.318,
        0.3058, 0.2954, 0.293, 0.299, 0.309, 0.3214, 0.3349, 0.348, 0.3591, 0.367, 0.3709, 0.3721, 0.3713,
        0.3695, 0.3678, 0.367, 0.367,
      ],
      lateral: [
        0, 0.0407, 0.0393, 0.0392, 0.0393, 0.039, 0.038, 0.0359, 0.0312, 0.0237, 0.0155, 0.0087, 0.0056,
        0.0165, 0.033, 0.0421, 0.0501, 0.06, 0.0759, 0.0961, 0.1152, 0.1276, 0.1281, 0.1137, 0.0883, 0.0571,
        0.0253, -0.0018, -0.0189, -0.0256, -0.0259, -0.0213, -0.0136, -0.0047, 0.0037, 0.0142, 0.0283, 0.0431,
        0.0554, 0.0622, 0.0633, 0.0615, 0.0577, 0.0527, 0.0475, 0.0429, 0.04, 0.0386, 0.0379, 0.0378, 0.0379,
        0.038, 0.0378, 0.0378,
      ],
    },
    roll: {
      forward: [
        0, -0.0292, 0.0116, -0.0103, -0.0655, -0.2077, -0.3145, -0.4998, -0.6997, -0.895, -1.0948, -1.2783,
        -1.4207, -1.5366, -1.6317, -1.7121, -1.7912, -1.8706, -1.9424, -1.9986, -2.0312, -2.0327, -2.0087,
        -1.9701, -1.9278, -1.8928, -1.8928,
      ],
      lateral: [
        0, -0.0659, -0.0658, -0.0608, -0.0562, -0.0497, -0.042, -0.031, -0.0114, 0.0106, 0.0512, 0.0446,
        0.0561, 0.0678, 0.0792, 0.0902, 0.0965, 0.1022, 0.1063, 0.1075, 0.1047, 0.0965, 0.0838, 0.0684,
        0.0525, 0.0378, 0.0378,
      ],
    },
  },
  v1 = [...Object.keys(iu), ...m1]
function wa(/** @type {string} */ t, e = 0) {
  if (!iu[t]) return Xn(t, e)
  let { forward, lateral, yaw } = iu[t],
    r = forward.length - 1,
    fraction = clamp(e * 30, 0, r),
    s = Math.min(Math.floor(fraction), r - 1),
    c = (/** @type {number[]|undefined} */ l) => (l ? lerp(l[s], l[s + 1], fraction - s) : 0)
  return {
    clip: Ca('morrow_' + t),
    end: r / 30,
    forward: c(forward),
    lateral: c(lateral),
    yaw: c(yaw),
  }
}
var /** @type {Record<string,{launch:number;through:number;floor:number;travel:number[]}>} */ R3 = {
  left: {
    launch: 3,
    through: 12,
    floor: 24,
    travel: [
      0, 0.0853, 0.1729, 0.2618, 0.3483, 0.4366, 0.5195, 0.5923, 0.6486, 0.7037, 0.7576, 0.8111, 0.8672,
      0.9479, 1.0625, 1.2099, 1.3814, 1.569, 1.7709, 1.9788, 2.1801, 2.3676, 2.5352, 2.6716, 2.7697, 2.8265,
      2.8739, 2.9147, 2.9525, 2.999, 3.0514, 3.1088, 3.1688, 3.2324, 3.297, 3.3506, 3.3966, 3.4366, 3.4751,
      3.5124, 3.5491, 3.5864, 3.6238, 3.6613, 3.6613,
    ],
  },
  right: {
    launch: 14,
    through: 22,
    floor: 34,
    travel: [
      0, 0.0603, 0.126, 0.1977, 0.2798, 0.3718, 0.4666, 0.5562, 0.6317, 0.697, 0.7592, 0.8258, 0.8961, 0.9703,
      1.0438, 1.1648, 1.2916, 1.4156, 1.5299, 1.6586, 1.7883, 1.9153, 2.0479, 2.186, 2.3289, 2.4504, 2.5761,
      2.7026, 2.8253, 2.9565, 3.089, 3.2221, 3.3565, 3.4886, 3.6047, 3.6632, 3.7025, 3.7357, 3.7723, 3.8087,
      3.848, 3.8858, 3.9248, 3.9663, 4.009, 4.0538, 4.0978, 4.1406, 4.1814, 4.2193, 4.2552, 4.2552,
    ],
  },
}
function xi(/** @type {string} */ t, e = 0) {
  let { launch: launch2, through, floor, travel } = R3[t],
    o = travel.length - 1,
    fraction = clamp(e * 30, 0, o),
    c = Math.min(Math.floor(fraction), o - 1)
  return {
    clip: Ca('morrow_wall_' + t),
    launch: launch2 / 30,
    through: through / 30,
    floor: floor / 30,
    end: o / 30,
    forward: lerp(travel[c], travel[c + 1], fraction - c) - travel[through],
  }
}
/** @param {LibraryTypes.Uniform} [echoFloor2] @param {LibraryTypes.Uniform} [lureRow2] @param {LibraryTypes.Visitor | null} [o] */
function g1(/** @type {THREE.Group} */ t, /** @type {LibraryTypes.Present} */ e, /** @type {LibraryTypes.Uniform} */ beneath2, echoFloor2, i = -1, lureRow2, o) {
  let s = !!echoFloor2,
    weakSet = new WeakSet(),
    l = {
      value: 1,
    }
  function u(/** @type {Echo.Part} */ d) {
    d.isMesh && (d.castShadow = !0)
    let { material } = d
    if (!material || weakSet.has(material)) return
    ;(weakSet.add(material), $d(material, l))
    let onBeforeCompile = material.onBeforeCompile,
      m = material.customProgramCacheKey()
    ;((material.customProgramCacheKey = () => m + (s ? '.image' : '.runner')),
      (material.onBeforeCompile = (material2, x) => {
        ;(onBeforeCompile.call(material, material2, x),
          (material2.uniforms.beneath = beneath2),
          (material2.uniforms.imageSlot = {
            value: i + 2,
          }))
        let g = `varying float gearHeight;
`
        ;((material2.vertexShader =
          g +
          `uniform float beneath, imageSlot;
` +
          material2.vertexShader.replace(
            '#include <project_vertex>',
            `
        gearHeight = (modelMatrix * vec4(transformed,1.)).y;
        #include <project_vertex>
        if (beneath > .5 && ${s ? '(beneath < 1.5 || beneath == imageSlot) && cameraPosition.y > 0.' : 'cameraPosition.y < 0.'})
          gl_Position = vec4(2.,2.,2.,1.);
      `,
          )),
          s &&
            ((material2.uniforms.lureRow = /** @type {LibraryTypes.Uniform} */ (lureRow2)),
            (material2.vertexShader =
              `uniform float lureRow;
` +
              material2.vertexShader.replace(
                '#include <project_vertex>',
                `#include <project_vertex>
          if (imageSlot == lureRow + 2. && cameraPosition.y < 0.) gl_Position = vec4(2.,2.,2.,1.);`,
              )),
            (material2.uniforms.echoFloor = /** @type {LibraryTypes.Uniform} */ (echoFloor2)),
            (material2.fragmentShader =
              g +
              `uniform float echoFloor;
` +
              material2.fragmentShader.replace(
                '#include <alphatest_fragment>',
                `if (gearHeight < echoFloor-.0001) discard;
#include <alphatest_fragment>`,
              ))))
      }))
  }
  t.addEventListener('childadded', ({ child }) => {
    ;(child.traverse(u), o?.(child))
  })
  function f(/** @type {LibraryTypes.PropActor} */ d, /** @type {Float32Array} */ p, /** @type {number} */ h, /** @type {THREE.Matrix4} */ m) {
    return d.bare
      ? ((t.visible = !1), (d.previewClip = d.projectileClip = null), qd.bare)
      : ((l.value = d.opacity ?? 1), (t.visible = l.value > 0), e(d, p, h, m))
  }
  return (
    (f.dispose = () => {
      ;(e.dispose(), t.removeFromParent())
    }),
    f
  )
}
async function x1(/** @type {LibraryTypes.Hero} */ t, /** @type {string} */ e, /** @type {boolean|undefined} */ n, /** @type {readonly Echo.Fallback[]} */ a) {
  let /** @type {Record<string,LibraryTypes.Clip>} */ i = {}
  if (n !== !1)
    try {
      let [o, s] = await ep(e)
      if (o.count !== t.count || o.stride !== t.stride) throw new Error('Motion rig mismatch')
      i = decodeClips(o, s)
    } catch (o) {
      n && console.warn(e + ' unavailable, using native Solo clips.', o)
    }
  let /** @type {Record<string,LibraryTypes.Clip>} */ r = {}
  for (let [{ clip, end }, c] of a) {
    let l = i[clip],
      u = typeof c == 'string' ? t.clips[c] : c
    r[clip] = l && Math.abs(l.seconds - end) < 1e-4 ? l : u
  }
  return r
}
function F3(/** @type {LibraryTypes.Hero} */ t) {
  let /** @type {Echo.Fallback[]} */ e = ['left', 'right'].map((n) => [xi(n), 'roll_combat_f_0'])
  return x1(t, 'morrow-walls', /** @type {ImportMeta & {morrowWalls?:boolean}} */ (import.meta).morrowWalls, e)
}
var /** @type {Record<string,string>} */ D3 = {
  push: 'hit_combat_f',
  prone: 'hit_combat_f',
  rise: 'roll_combat_f_0',
  roll: 'roll_combat_f_0',
  slide: 'roll_combat_f_0',
  pivot: 'run_combat_loop_f_r_45',
  shove_a: 'parry_counter_r',
  shove_v: 'hit_combat_f',
  tackle_a: 'run_attack_01',
  tackle_v: 'hit_combat_f',
}
function I3(/** @type {LibraryTypes.Hero} */ t) {
  let /** @type {Echo.Fallback[]} */ e = v1.map((n) => [wa(n), D3[n]])
  for (let n of [...Ha, ...Object.values(za)]) e.push([n, n.fallback])
  for (let [n, a] of Mr.entries()) {
    let clip = t.clips[gait3.tracks[gait3.jog[n]].clip]
    e.push([
      a,
      clip
        ? {
            ...clip,
            seconds: a.end,
          }
        : 'roll_combat_f_0',
    ])
  }
  return x1(t, 'morrow-interactions', /** @type {ImportMeta & {morrowInteractions?:boolean}} */ (import.meta).morrowInteractions, e)
}
var br = class extends sp {
  lureRow = {
    value: -1,
  }
  beneath = {
    value: 0,
  }
  echoFloor = {
    value: groundOffset,
  }
  get standalone() {
    return !1
  }
  async readTechniques() {
    let e = await Promise.all([tp(/** @type {LibraryTypes.Hero} */ (this.hero)), F3(/** @type {LibraryTypes.Hero} */ (this.hero)), I3(/** @type {LibraryTypes.Hero} */ (this.hero))])
    Object.assign(/** @type {LibraryTypes.Hero} */ (this.hero).clips, ...e)
  }
/** @param {Echo.Props} n */
  bindProps(/** @type {THREE.Object3D} */ e, ...n) {
    let group = new Group()
    return (e.add(group), (this.heroGear = group), g1(group, super.bindProps(group, ...n), this.beneath))
  }
  setEchoCoat(/** @type {LibraryTypes.Visitor|null} */ onEchoGear) {
    this.onEchoGear = onEchoGear
    let group = this.echoGear?.[0]?.group
    group && onEchoGear && group.traverse(onEchoGear)
  }
  prewarmEcho(/** @type {readonly Mo.Weapon[]} */ e) {
    if (!this._echoBind || !this._echoInfo) return
    let _echoInfo = this._echoInfo,
      a = _echoInfo.count + (_echoInfo.sockets?.length ?? 0),
      float32Array = new Float32Array(a * 12)
    for (let index = 0; index < a; index++) float32Array[index * 12] = float32Array[index * 12 + 5] = float32Array[index * 12 + 10] = 1
    let matrix4 = new Matrix4(),
      /** @type {Echo.WarmActor} */ o = {
        id: 2,
        x: 0,
        y: 0,
        z: 0,
        yaw: 0,
        time: 0,
        loop: !0,
        opacity: 1,
        base: new Vector3(),
        tip: new Vector3(),
        shield: new Vector3(),
        normal: new Vector3(),
        up: new Vector3(),
        hips: new Vector3(),
        chest: new Vector3(),
        leftHand: new Vector3(),
        rightHand: new Vector3(),
        leftTip: new Vector3(),
        rightTip: new Vector3(),
      }
    for (let weapon of e) {
      let weapon2 = Ft.weapons.get(weapon)
      !weapon2 ||
        !_echoInfo.clips[weapon2.idle] ||
        ((o.weapon = weapon), (o.secondary = null), (o.clip = weapon2.idle), this._echoBind(/** @type {LibraryTypes.PropActor} */ (o), float32Array, 0, matrix4))
    }
    this.echoGear?.[0] && (this.echoGear[0].group.visible = !1)
  }
  bindEchoProps(/** @type {THREE.Object3D} */ e, /** @type {LibraryTypes.Hero} */ _echoInfo, /** @type {LibraryTypes.SkinData} */ a, /** @type {LibraryTypes.Uniform} */ i) {
    let r = (this.echoGear = /** @type {{group: THREE.Group, present: ReturnType<typeof g1>}[]} */ ([]))
    this._echoInfo = _echoInfo
    let _echoBind = (/** @type {LibraryTypes.PropActor} */ s, /** @type {Float32Array} */ c, /** @type {number} */ l, /** @type {THREE.Matrix4} */ u) => {
      if (!r[l]) {
        let group = new Group()
        e.add(group)
        let d = super.bindProps(group, _echoInfo, a, i, null, () => !0),
          p = l === 0 ? (/** @type {THREE.Object3D} */ h) => this.onEchoGear?.(h) : null
        r[l] = {
          group,
          present: g1(group, d, this.beneath, this.echoFloor, l, this.lureRow, p),
        }
      }
      return r[l].present(s, c, l, u)
    }
    return (
      (this._echoBind = _echoBind),
      (_echoBind.commit = (/** @type {number} */ s, /** @type {THREE.Object3D} */ c) => {
        for (let index = 0; index < r.length; index++) {
          let group = r[index].group
          index < s ? group.scale.copy(c.scale) : (group.visible = !1)
        }
      }),
      (_echoBind.dispose = () => {
        for (let { present } of r) present.dispose()
      }),
      _echoBind
    )
  }
}
var B3 = {
  vertexShader: `
    varying vec3 face, facet, eye;
    void main() {
      face = position;
      facet = normalMatrix*normal;
      vec4 view = modelViewMatrix*vec4(position,1.);
      eye = -view.xyz;
      gl_Position = projectionMatrix*view;
    }`,
  fragmentShader: `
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
      ${ie}
    }`,
}
function zr(/** @type {ArrayLike<number>} */ t, /** @type {number} */ e, /** @type {keyof typeof bs} */ n, /** @type {THREE.Vector3} */ a) {
  let [i, r, o, s] = bs[n],
    c = e + i * 12
  for (let index = 0; index < 3; index++) {
    let u = c + 4 * index
    a.setComponent(index, t[u] * r + t[u + 1] * o + t[u + 2] * s + t[u + 3])
  }
  return a
}
function w1(/** @type {THREE.Group} */ t, /** @type {THREE.InstancedMesh} */ e) {
  let n = e,
    group = new Group()
  ;((group.name = 'Morrow | signet'), (group.visible = !1), t.add(group))
  let uniforms = {
      time: {
        value: 0,
      },
      gather: {
        value: 0,
      },
      loose: {
        value: 0,
      },
    },
    shaderMaterial = new ShaderMaterial({
      ...B3,
      uniforms,
    }),
    meshStandardMaterial = new MeshStandardMaterial({
      color: 12684631,
      roughness: 0.31,
      metalness: 0.57,
      emissive: 4005384,
    }),
    meshStandardMaterial2 = new MeshStandardMaterial({
      color: 1252400,
      roughness: 0.26,
      metalness: 0.4,
    })
  function c(/** @type {THREE.BufferGeometry} */ k, /** @type {THREE.Material} */ z, P = 0) {
    let mesh = new Mesh(k, z)
    return ((mesh.position.z = P), group.add(mesh), mesh)
  }
  let l = c(new xs(0.012, 0.0038, 12, 36), meshStandardMaterial2)
  ;((l.rotation.x = Math.PI / 2), (l.scale.z = 1.64))
  for (let k of [-1, 1]) {
    let z = c(new xs(0.013, 0.0013, 9, 36), meshStandardMaterial)
    ;((z.rotation.x = Math.PI / 2), (z.position.y = k * 0.005))
  }
  let u = c(new fr(0.0168, 0.011, 0.014, 8), meshStandardMaterial, 0.018)
  ;((u.rotation.x = Math.PI / 2), c(new xs(0.014, 7e-4, 8, 48), meshStandardMaterial2, 0.025))
  let f = c(new Fd(1, 48, 24), shaderMaterial, 0.024)
  f.scale.set(0.0137, 0.0137, 0.005)
  let vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    vector34 = new Vector3(),
    v = new Vector3(),
    x = new Vector3(),
    matrix4 = new Matrix4(),
    matrix42 = new Matrix4()
  function w(/** @type {PresentationTypes.Frame | null | undefined} */ k) {
    if (((group.visible = !!k && !k.opening && !k.done), !group.visible)) return
    let { tier, time } = /** @type {PresentationTypes.Ending} */ (k),
      b = tier === 'hard'
    ;((uniforms.time.value = b ? time : 0), (uniforms.gather.value = b ? easeTraversalRange(time, 16, 20) : 1))
    let T = (uniforms.loose.value = b ? 0 : easeTraversalRange(time, 12.25, 13.94) * (1 - easeTraversalRange(time, 16.58, 17.62)))
    n.getMatrixAt(0, matrix4)
    let data = n.userData.poseMap?.image.data
    ;(data
      ? (zr(data, 0, 'ring_01_l', vector33),
        zr(data, 0, 'ring_02_l', vector34).sub(vector33).normalize(),
        zr(data, 0, 'pinky_01_l', x),
        zr(data, 0, 'middle_01_l', v).sub(x),
        vector32.crossVectors(v, vector34).normalize())
      : (vector33.set(0.21, 0.884, 0.335),
        vector34.set(-0.32, -0.94, -0.13).normalize(),
        vector32.set(0.46, -0.28, 0.84).normalize()),
      group.position
        .copy(vector33)
        .addScaledVector(vector34, 0.014 + 0.011 * T)
        .applyMatrix4(matrix4),
      vector34.negate().transformDirection(matrix4),
      vector32.transformDirection(matrix4),
      v.crossVectors(vector34, vector32).normalize(),
      group.quaternion.setFromRotationMatrix(matrix42.makeBasis(v, vector34, vector32)),
      vector3.copy(group.position).addScaledVector(vector32, f.position.z + f.scale.z),
      (/** @type {PresentationTypes.Ending} */ (k).ring = vector3),
      (/** @type {PresentationTypes.Ending} */ (k).ringNormal = vector32))
  }
  function M() {
    group.removeFromParent()
    for (let childrenItem of /** @type {THREE.Mesh[]} */ (group.children)) childrenItem.geometry.dispose()
    for (let k of [meshStandardMaterial2, meshStandardMaterial, shaderMaterial]) k.dispose()
  }
  return {
    ring: vector3,
    ringNormal: vector32,
    update: w,
    rebind(/** @type {THREE.InstancedMesh} */ k) {
      n = k
    },
    dispose: M,
  }
}
async function ru(/** @type {ContractsTypes.Library} */ t, /** @type {readonly Mo.Weapon[]} */ e) {
  let { hero } = /** @type {Mo.Heroes} */ (t),
    a = e.filter((/** @type {Mo.Weapon} */ r) => !hero.clips[/** @type {{idle:string}} */ (Ft.weapons.get(r)).idle])
  if (!a.length) return
  let { hero: hero2 } = /** @type {LibraryTypes.Index} */ (await readJson('cast/idles'))
  if (hero2.stride !== hero.stride) throw new Error('Mismatched party stances')
  await Promise.all(
    a.map(async (/** @type {Mo.Weapon} */ r) => {
      let idle = /** @type {{idle:string}} */ (Ft.weapons.get(r)).idle
      ;(Mp(hero2, idle, await readBinary('cast/stances/' + r + '.poses')), (hero.clips[idle] ??= hero2.clips[idle]))
    }),
  )
}
function y1(/** @type {THREE.Object3D} */ t, /** @type {number} */ e, /** @type {Echo.ExtraPose} */ { lift, tap, glance }, /** @type {Mo.AvatarSource | null | undefined} */ r) {
  let image = t.userData.poseMap?.image
  if (!image || (!lift && !tap && !glance)) return
  let data = image.data,
    c = e * image.width * 4,
    vector3 = new Vector3()
  function u(/** @type {keyof typeof bs} */ d, /** @type {(keyof typeof bs)[]} */ p, /** @type {number} */ angle, m = 1, v = 2) {
    zr(data, c, d, vector3)
    let cosine = Math.cos(angle),
      sine = Math.sin(angle)
    for (let y of p) {
      let w = c + 12 * bs[y][0],
        M = w + 4 * m,
        k = w + 4 * v
      for (let index = 0; index < 4; index++) {
        let P = index === 3 ? vector3.getComponent(m) : 0,
          b = index === 3 ? vector3.getComponent(v) : 0,
          T = data[M + index] - P,
          C = data[k + index] - b
        ;((data[M + index] = T * cosine - C * sine + P), (data[k + index] = T * sine + C * cosine + b))
      }
    }
  }
  if (glance) {
    let d = (Math.PI / 30) * glance,
      p = -0.04 * Math.abs(glance),
      /** @type {(keyof typeof bs)[]} */ h = ['neck_01', 'neck_02', 'head']
    ;(u('neck_01', h, p * 0.35),
      u('head', ['head'], p * 0.65),
      u('neck_01', h, d * 0.35, 2, 0),
      u('head', ['head'], d * 0.65, 2, 0))
  }
  ;(lift && (u('neck_01', ['neck_01', 'neck_02', 'head'], 0.18 * lift), u('head', ['head'], 0.38 * lift)),
    tap && u('calf_l', ['calf_l', 'foot_l', 'ball_l'], 0.36 * tap))
  let f = tap
    ? {
        ...r,
        impactPose: {
          weight: 1,
        },
      }
    : r
  t.userData.syncSkin?.(e, f)
}
function k1(/** @type {THREE.Group} */ t, /** @type {THREE.InstancedMesh} */ e, /** @type {Mo.Heroes} */ n, /** @type {Mo.PoseFactory} */ a, /** @type {Mo.Weapon[]|undefined} */ i) {
  let r = e,
    o = w1(t, r),
    /** @type {Echo.Witness[]} */ s = Array.from(
      {
        length: 8,
      },
      (C, S) => createActor(113 + S, 'hero', 0, 0, 0),
    ),
    matrix4 = new Matrix4(),
    scale = new Matrix4().makeScale(-1, -1, 1),
    /** @type {number} */ u,
    /** @type {Mo.Model|null|undefined} */ f,
    /** @type {number} */ lift,
    /** @type {number} */ tap,
    /** @type {RuntimeTypes.Heading|null|undefined} */ h,
    /** @type {Mo.Weapon[]} */ m,
    /** @type {boolean|undefined} */ v,
    /** @type {THREE.Group|null|undefined} */ x
  function g(/** @type {Echo.Frame} */ C, /** @type {Echo.Witness[]} */ S) {
    let { opening: opening2, time, move } = C,
      R = S[0],
      frames = move?.frames
    for (let index = 0; index < 8; index++) {
      let I = Zl(C, index)
      if (I.opacity <= 0.001) continue
      let actor = s[index],
        H = index % 2 ? 1 : -1
      actor.witnessIndex = index
      let { x: Z, y: N, z: B, opacity } = I,
        angle = I.yaw + (C.reduced ? 0 : (1 - I.turn) * H * 1.25)
      Object.assign(actor, {
        x: Z,
        y: N,
        z: B,
        yaw: angle,
        displayYaw: angle,
        opacity,
        previewTarget: !0,
      })
      let E = !opening2 && frames?.length,
        O = move?.hits?.[0]?.frame ?? Math.floor((frames?.length ?? 0) * 0.62),
        U = time - (8.25 + 0.27 * (index >> 1)),
        q = U + O / 60,
        Q = Math.round(q * 60),
        position = E ? /** @type {DuelTypes.Sample[]} */ (frames)[Math.max(0, Math.min(Q, /** @type {DuelTypes.Sample[]} */ (frames).length - 1))] : null,
        ne = position && n.hero.clips[/** @type {string} */ (position.clip)],
        X = opening2 && i?.length ? i[index % 2] : null
      ;((actor.weapon = X ?? (ne ? (/** @type {Echo.PlayedSample} */ (position).weapon ?? /** @type {DuelTypes.Recording} */ (move).weapon ?? R.weapon) : R.weapon)),
        (actor.secondary = X ? null : ne ? (actor.weapon === /** @type {DuelTypes.Recording} */ (move).secondary ? /** @type {DuelTypes.Recording} */ (move).weapon : /** @type {DuelTypes.Recording} */ (move).secondary) : R.secondary),
        (actor.impactPose = actor.gripPose = null),
        (actor.flash = 0))
      let idle = /** @type {{idle:string}} */ (Ft.weapons.get(/** @type {Mo.Weapon} */ (actor.weapon))).idle,
        time2 = time + 0.37 * index
      if ((setClip(actor, idle, time2, !0), ne)) {
        let Te = q - (/** @type {DuelTypes.Sample[]} */ (frames).length - 1) / 60,
          De = /** @type {Echo.PlayedSample} */ (position).loop ? 0 : Math.max(0, ne.seconds - /** @type {Echo.PlayedSample} */ (position).time),
          fe = easeTraversalRange(Te, Math.max(0, De - 0.27), De + 0.09),
          ue = easeTraversalRange(q, -0.21, 0) * (1 - fe)
        if (ue > 0) {
          let time3 = /** @type {Echo.PlayedSample} */ (position).time + Math.min(De, Math.max(0, Te))
          if ((setClip(actor, /** @type {Echo.PlayedSample} */ (position).clip, time3, /** @type {Echo.PlayedSample} */ (position).loop, (/** @type {Echo.PlayedSample} */ (position).pitch ?? 0) * ue), ue < 1)) {
            let clip = n.hero.clips[idle]
            ;((actor.impactPose = {
              clip,
              time: time2 % clip.seconds,
              weight: 1 - ue,
            }),
              ue < 0.5 && (actor.gripPose = actor.impactPose))
          }
          actor.flash = Math.max(0, 1 - Math.abs(Q - O) / 12) * 0.61
          let Re = easeTraversalRange(U, -0.42, -0.14) * (1 - easeTraversalRange(U, 0.26, 0.79)),
            $e = Number.isFinite(/** @type {Echo.PlayedSample} */ (position).x) ? Math.min(1.2, Math.hypot(/** @type {Echo.PlayedSample} */ (position).x - /** @type {DuelTypes.Sample[]} */ (frames)[0].x, /** @type {Echo.PlayedSample} */ (position).z - /** @type {DuelTypes.Sample[]} */ (frames)[0].z)) : 0,
            me = C.reduced ? 0 : $e * (1 - easeTraversalRange(Te, 0, Math.min(0.92, De + 0.1)))
          ;((actor.yaw = actor.displayYaw = angle - 0.69 * H * Re * ue),
            (actor.x += Math.sin(angle) * me),
            (actor.z += Math.cos(angle) * me))
        }
      }
      S.push(actor)
    }
  }
  function y(/** @type {PresentationTypes.Ending} */ C, /** @type {Echo.Witness[]} */ S) {
    let position = S[0]
    m ||
      ((m =
        i?.length === 3
          ? i
          : /** @type {Mo.Weapon[]} */ (['bow', 'sword-shield', 'spear', 'scythe', 'greatsword'])
              .filter((G) => G !== position.weapon && G !== position.secondary && Ft.weapons.get(G))
              .slice(0, 3)),
      ru(n, m).catch((G) => console.warn('Missing invitation stance', G)))
    let { time, x: A, z: R, yaw } = C,
      cosine = Math.cos(yaw),
      sine = Math.sin(yaw)
    m.forEach((/** @type {Mo.Weapon} */ weapon, /** @type {number} */ index) => {
      let idle = /** @type {{idle:string}} */ (Ft.weapons.get(weapon)).idle
      if (!n.hero.clips[idle]) return
      let N = time - 5.5 - index * 0.65,
        opacity = easeTraversalRange(N, 0, 1.6) * (1 - easeTraversalRange(time, 15.6 + 0.4 * index, 17.4 + 0.4 * index))
      if (!opacity) return
      let actor = s[index],
        J = index % 2 ? -1 : 1
      actor.witnessIndex = index
      let E = J * (index === 2 ? 3.8 : 1.86),
        O = index === 2 ? 0.86 : 0.16
      ;((actor.x = position.x + cosine * E + sine * O),
        (actor.z = position.z - sine * E + cosine * O),
        (actor.y = 0),
        (actor.yaw = actor.displayYaw =
          Math.atan2(A - actor.x, R - actor.z) + J * (C.reduced ? 0 : 0.88 * (1 - easeTraversalRange(N, 1.25, 2.94)))),
        Object.assign(actor, {
          weapon,
          secondary: null,
          previewTarget: !0,
          opacity,
          flash: 0,
          impactPose: null,
          gripPose: null,
        }),
        setClip(actor, idle, N + (weapon === 'bow' ? 5.46 : weapon === 'spear' ? 9.48 : weapon === 'scythe' ? 7.41 : 0), !0),
        S.push(actor))
    })
  }
  function w(/** @type {Echo.Frame} */ C, /** @type {Echo.Witness[]} */ S, /** @type {number} */ _) {
    let actor = /** @type {Mo.Model} */ (S[0]),
      { opening: opening2, look, shadow, answer = 0 } = C,
      I
    if (opening2 && C.tier === 'nightmare') {
      let G = C.reduced ? 0 : 0.64 * (shadow ?? 0)
      ;((I = a(
        {
          x: actor.x,
          z: actor.z - G,
          yaw: actor.yaw,
          weapon: actor.weapon,
        },
        !1,
        _,
      )),
        (I.time = actor.time))
    } else {
      if (!opening2 && !h) {
        let { x: H, z: Z } = C.origin ?? actor,
          yaw = C.boss ? Math.atan2(C.boss.x - H, C.boss.z - Z) : (actor.displayYaw ?? actor.yaw)
        h = {
          x: H,
          z: Z,
          yaw,
        }
      }
      ;((I = a(
        {
          ...(opening2 ? actor : /** @type {RuntimeTypes.Heading} */ (h)),
          weapon: actor.weapon,
          clip: opening2 ? actor.clip : /** @type {{idle:string}} */ (Ft.weapons.get(/** @type {Mo.Weapon} */ (actor.weapon))).idle,
          time: opening2 ? actor.time : C.time,
          loop: !opening2 || actor.loop,
        },
        !1,
        _,
      )),
        opening2 && ((I.footwork = actor.footwork), (I.displayYaw = actor.displayYaw)))
    }
    ;((I.secondary = actor.secondary),
      (u = S.length - 1),
      (f = I),
      (n.beneath.value = u + 2),
      (lift = opening2 ? /** @type {number} */ (look) : easeTraversalRange(answer, 0.42, 0.92)),
      (tap = easeTraversalRange(answer, 0, 0.16) * (1 - easeTraversalRange(answer, 0.16, 0.26))),
      S.push(I))
  }
  let vector3 = new Vector3(),
    /** @type {THREE.Group|null|undefined} */ k
  function z(/** @type {Echo.Plant} */ C) {
    let data = r.userData.poseMap?.image.data
    data &&
      (r.getMatrixAt(0, matrix4),
      Od(data, 0, matrix4, C.joint, C, 0, vector3),
      r.setMatrixAt(0, matrix4),
      (k = n.echoGear[0]?.group),
      k?.position.copy(vector3))
  }
  /** @overload @param {null | undefined} C @returns {void} */ /** @overload @param {PresentationTypes.Frame | null | undefined} C @param {Echo.Witness[]} S @param {number} _ @returns {void} */ function P(/** @type {Echo.Frame | null | undefined} */ C, /** @type {Echo.Witness[]} */ S, /** @type {number} */ _) {
    if (
      (k?.position.set(0, 0, 0),
      (k = null),
      x && (x.scale.set(1, 1, 1), (x.position.x = 0)),
      (x = null),
      (v = !1),
      (u = -1),
      (f = null),
      (!C || C.opening || !C.exit) && (h = null),
      !C || C.done)
    )
      return
    /** @type {Echo.Frame} */ (C).tier === 'hard'
      ? ((v = /** @type {Echo.Frame} */ (C).opening && r.scale.y === -1), v && (r.scale.y = 1), g(/** @type {Echo.Frame} */ (C), S))
      : /** @type {Echo.Frame} */ (C).opening || y(/** @type {PresentationTypes.Ending} */ (C), S)
    // 开场的 release 为布尔值，关系比较时按 0 或 1 计算，缺省回退到 0。
    let L = /** @type {Echo.Frame} */ (C).opening && /** @type {0 | 1} */ (/** @type {Echo.Frame} */ (C).release ?? 0) < 1
    ;(/** @type {Echo.Frame} */ (C).exit || (L && (/** @type {Echo.Frame} */ (C).tier === 'hard' || /** @type {number} */ (/** @type {CrossingTypes.Opening} */ (C).shadow) > 0))) && w(/** @type {Echo.Frame} */ (C), S, _)
  }
  /** @returns {DuelTypes.Actor | null | undefined} */
  function b(/** @type {Echo.Frame | null | undefined} */ C) {
    if (v) {
      r.getMatrixAt(0, matrix4)
      let S = 2 * matrix4.elements[12]
      ;(scale.setPosition(S, 0, 0),
        r.setMatrixAt(0, matrix4.premultiply(scale)),
        (x = n.echoGear[0]?.group),
        x && (x.scale.set(-1, -1, 1), (x.position.x = S)))
    }
    return (
      C?.plant && !C.done && z(C.plant),
      C?.glance &&
        !C.done &&
        y1(
          r,
          0,
          {
            glance: C.glance,
          },
          C.boss,
        ),
      u >= 0 &&
        y1(
          r,
          u,
          {
            lift,
            tap,
          },
          f,
        ),
      o.update(C),
      f
    )
  }
  function T(/** @type {THREE.InstancedMesh} */ C) {
    ;((r = C), o.rebind?.(C))
  }
  return {
    prepare: P,
    finish: b,
    rebind: T,
    dispose: o.dispose,
    ring: o.ring,
    ringNormal: o.ringNormal,
  }
}
var E3 = [
  [-5.9, 1.5, -2, 1.25],
  [5.1, 0.18, 1.75, -1.94],
  [2.9, 3, -5.1, -0.61],
]
function M1(/** @type {THREE.InstancedMesh} */ t, /** @type {THREE.InstancedMesh} */ e, /** @type {ContractsTypes.Library} */ n, /** @type {PresentationTypes.Uniform<number>} */ a, /** @type {PresentationTypes.Uniform<number>} */ i, /** @type {PresentationTypes.Uniform<number>} */ r) {
  let o = e,
    /** @type {Echo.Take[]} */ s = [],
    /** @type {{frame: Echo.Take; actor: Echo.RunnerModel}[]} */ c = [],
    /** @type {CrossingTypes.Runner|undefined} */ l,
    /** @type {number|undefined} */ u,
    /** @type {number} */ f,
    /** @type {Echo.Take|null|undefined} */ d,
    /** @type {Echo.Take|null|undefined} */ p,
    /** @type {Echo.Take|null|undefined} */ h
  function m(/** @type {CrossingTypes.Traverse} */ y, /** @type {Echo.RunnerModel} */ w) {
    let { recordTime } = y,
      poseMap = t.userData.poseMap,
      z = Math.floor(recordTime * 60 + 1e-6)
    if (!poseMap || z <= f) return
    f = z
    let { clip, time, loop, displayYaw, yaw, y: _, dashing, pitch, fallTime } = w,
      children = /** @type {THREE.Group} */ (n.heroGear).children[0]?.children,
      D = {
        at: recordTime,
        clip,
        time,
        loop,
        yaw: displayYaw ?? yaw,
        actor: {
          y: _ ?? 0,
          dashing: !!dashing,
          pitch: pitch ?? 0,
          fallTime: fallTime ?? 0,
        },
        pose: poseMap.image.data.slice(),
        plant: t.geometry.attributes.bootPlant?.getX(0) ?? zs(/** @type {import("../../effects/rig.ts").Actor} */ (w)),
        anchors: children?.map((I) => (I.visible ? I.matrix.clone() : null)),
      }
    ;(s.push(D),
      !d && y.d >= 6 && w.stepped && (d = D),
      !p && /** @type {number} */ (y.air?.time) >= 0.42 && (p = D),
      !h && y.player.dashing && time >= 0.18 && (h = D))
  }
  function v(/** @type {number} */ y) {
    let w = 0,
      M = s.length - 1
    for (; w < M;) {
      let k = (w + M + 1) >> 1
      s[k].at <= y + 1e-6 ? (w = k) : (M = k - 1)
    }
    return s[w]
  }
  function x(/** @type {CrossingTypes.Traverse} */ y, /** @type {Mo.Model[]} */ w, /** @type {(actor:Mo.AvatarSource) => Mo.Model} */ M) {
    let { beat, t: z, player, traversal, bait } = y
    ;((player !== l || y.recordingId !== u || (beat === 'return' && s.length)) &&
      ((l = player), (u = y.recordingId), (f = -1), (d = p = h = null), (s.length = 0)),
      (c.length = 0))
    let C = (/** @type {Mo.AvatarSource} */ S, /** @type {Echo.Take | null | undefined} */ frame2) => {
      let actor = M({
        ...S,
        weapon: player.weapon,
        wardrobePose: frame2?.actor ?? S.wardrobePose,
      })
      ;((actor.secondary = w[0].secondary),
        frame2 &&
          (c[w.length - 2] = {
            frame: frame2,
            actor,
          }))
    }
    if (beat === 'arrival' || (beat === 'rise' && z < 0.72)) {
      let S = beat === 'rise' ? z : 0
      ;((a.value = 0.88),
        (r.value = easeTraversalRange(S, 0.19, 0.68)),
        M({
          x: 0,
          y: 0,
          z: 0,
          yaw: 0,
          clip: 'idle_combat',
          time: y.clock,
          loop: !0,
          opacity: 1 - easeTraversalRange(S, 0.61, 0.72),
        }))
    } else if (beat === 'replay' && y.echo && y.echoTime < y.recordTime + 0.4) {
      ;((o.scale.y = -1), (i.value = 0.77))
      let echo = y.echo,
        actor = v(y.echoTime)
      C(
        {
          x: echo.x,
          y: echo.y - 4.8,
          wardrobePose: echo,
          z: 194 - echo.d,
          yaw: actor?.yaw ?? echo.yaw,
          opacity: 1 - easeTraversalRange(y.echoTime - y.recordTime, 0, 0.4),
          clip: actor?.clip ?? echo.clip,
          time: actor?.time ?? echo.time,
          loop: actor?.loop ?? echo.loop,
        },
        actor,
      )
    } else if (beat === 'seal' && bait) {
      i.value = 1
      let S = bait.age - 1.65,
        _ = 1 - easeTraversalRange(S, -0.85, 0),
        L = p ?? v((s.at(-1)?.at ?? 0) * 0.53),
        A = traversal.plunge === traversal.jump ? traversal.hold : null,
        actor2 = S < -0.85 && L ? L : null
      C(
        {
          x: bait.x,
          z: 194 - bait.d,
          y: 4.7 * _,
          yaw: actor2?.yaw ?? Math.PI,
          opacity: easeTraversalRange(S, -1.65, -1.43) * (1 - easeTraversalRange(S, 0.12, 0.49)),
          clip: actor2?.clip ?? (S < 0 ? traversal.plunge : traversal.land),
          time: actor2?.time ?? (S < 0 ? Math.min(S + 0.85, A ?? 1 / 0) : S + traversal.landTime),
          loop: actor2?.loop ?? (S < 0 && A == null),
        },
        actor2,
      )
    } else if (beat === 'suspend') {
      a.value = 0.68
      let S = easeTraversalRange(z, 3.76, 4.74),
        time = z - Hn + 0.384
      M({
        x: Math.min(0, -4 + Math.max(0, z - 1.52) * 1.7475),
        y: 0,
        z: -0.8,
        yaw: Math.PI * 0.5 + (3.25 - Math.PI * 0.5) * S,
        opacity: easeTraversalRange(z, 0, 0.62) * (1 - easeTraversalRange(z, 5.84, 6.48)),
        clip: time >= 0 ? gd[0] : null,
        time,
        loop: !1,
        smoothEcho: !0,
      })
      let L = [d, h, p]
      for (let [A, [R, F, D, yaw]] of E3.entries()) {
        let G = L[A] ?? v((s.at(-1)?.at ?? 0) * (0.19 + A * 0.31)),
          clip = G?.clip ?? [traversal.launch, traversal.dash, traversal.jump][A]
        C(
          {
            x: R,
            y: F,
            z: D,
            yaw,
            clip,
            time: G?.time ?? 0.22,
            loop: G?.loop,
            opacity: 0.65 * easeTraversalRange(z, 0, 0.7) * (1 - easeTraversalRange(z, Hn, 6.15)),
          },
          G,
        )
      }
    } else if (beat === 'return' || beat === 'land') {
      a.value = 0.92 - 0.4 * easeTraversalRange(y.landed, 0, 1.9)
      let S = beat === 'land' ? 0 : y.drop - 135
      ;((n.echoFloor.value = groundOffset + S),
        M({
          x: 0,
          y: S,
          z: 0,
          yaw: 0,
          clip: 'idle_combat',
          time: y.clock,
          loop: !0,
        }))
    }
  }
  function g(/** @type {CrossingTypes.Traverse} */ action, /** @type {Echo.RunnerModel} */ w) {
    ;(action.beat === 'record' && m(action, w),
      c.forEach((M, index) => {
        let { frame: frame2, actor } = M,
          poseMap = o.userData.poseMap
        if (!poseMap) return
        poseMap.image.data.set(frame2.pose, index * frame2.pose.length)
        let T = {
          y: Math.abs(actor.y) > 0.002 ? actor.y : frame2.actor.y,
          dashing: actor.dashing || frame2.actor.dashing,
          pitch: actor.pitch || frame2.actor.pitch,
          fallTime: actor.fallTime || frame2.actor.fallTime,
        }
        ;(o.userData.syncSkin?.(index, T), o.geometry.attributes.bootPlant.setX(index, frame2.plant))
        let children = /** @type {NonNullable<ContractsTypes.Library["echoGear"]>} */ (n.echoGear)[index]?.group.children[0]?.children
        frame2.anchors?.forEach((anchor, index2) => {
          let L = children?.[index2]
          L && ((L.visible = !!anchor), anchor && L.matrix.copy(anchor), (L.matrixWorldNeedsUpdate = !0))
        })
      }))
  }
  return {
    play: x,
    finish: g,
    rebind(/** @type {THREE.InstancedMesh} */ y) {
      o = y
    },
  }
}
function W3(/** @type {number} */ t) {
  return K.smoothstep(t, 1.105, 1.93)
}
function b1(/** @type {ContractsTypes.ForgeUniforms} */ t, /** @type {number} */ e) {
  let n = W3(e),
    angle = Math.PI * n,
    cosine = Math.cos(angle),
    sine = Math.sin(angle)
  ;(t.uRoll.value.set(cosine, -sine, 0, sine, cosine, 0, 0, 0, 1), (t.uInversion.value = n))
  let o = K.smoothstep(e, 0.06, 0.94)
  t.uSource.value.set(-1.75 * o + n * 8.35, 4.4 + n * 4.4, -17 - 12 * n).applyMatrix3(t.uRoll.value)
}
var G3 = 30,
  z1 = 0.64 * 4.7
function O3(/** @type {THREE.Object3D|undefined} */ t) {
  let e = t?.children[0]
  if (!e || !/** @type {THREE.Object3D} */ (t).visible) return
  e.updateWorldMatrix(!0, !0)
  let n = e.matrixWorld.clone().invert(),
    /** @type {Echo.Gear[]} */ a = []
  return (
    e.traverseVisible((/** @type {Echo.Part} */ i) => {
      i.isMesh &&
        a.push({
          geometry: /** @type {THREE.Mesh} */ (i).geometry,
          matrix: n.clone().multiply(i.matrixWorld),
        })
    }),
    a
  )
}
function q3(/** @type {ContractsTypes.Library} */ t) {
  let /** @type {Echo.SceneId | undefined} */ e,
    time = 0,
    /** @type {{time:number;pair:[Echo.Replay,Echo.Replay]}[]} */ a = []
  function i(/** @type {Echo.SceneId} */ o, /** @type {number} */ s, /** @type {THREE.InstancedMesh} */ c, /** @type {THREE.InstancedMesh} */ l, /** @type {Echo.ReplayActor | undefined} */ u, /** @type {Echo.ReplayActor | undefined} */ f) {
    if (
      (e !== o && ((a.length = 0), (e = o), (time = 0)),
      time > z1 || !c || !l || s <= 0 || ((time += s), time * G3 < a.length))
    )
      return
    let d = (/** @type {THREE.InstancedMesh} */ p, /** @type {Echo.ReplayActor|undefined} */ h) => {
      let { data, width: width2 } = p.userData.poseMap.image,
        matrix4 = new Matrix4()
      return (
        p.getMatrixAt(0, matrix4),
        p.scale.z < 0 && ((matrix4.elements[14] *= -1), (matrix4.elements[0] *= -1), (matrix4.elements[10] *= -1)),
        {
          pose: data.slice(0, width2 * 4),
          transform: matrix4,
          actor: h
            ? {
                y: h.y ?? 0,
                pitch: h.pitch ?? 0,
                dashing: !!h.dashing,
                fallTime: h.fallTime ?? 0,
                impactPose: h.impactPose?.weight
                  ? {
                      weight: 1,
                    }
                  : null,
                motionState: h.motionState?.aerial
                  ? {
                      aerial: !0,
                    }
                  : null,
              }
            : {
                y: matrix4.elements[13],
              },
          plant: p.geometry.attributes.bootPlant
            ? p.geometry.attributes.bootPlant.array.slice(0, 2)
            : new Float32Array([h ? zs(/** @type {import("../../effects/rig.ts").Actor} */ (h)) : 0, groundOffset]),
          dock: p.geometry.attributes.pulse.getW(0),
          shade: p.geometry.attributes.pulse.getZ(0),
          gear: O3(p === c ? t?.heroGear : /** @type {Mo.Heroes} */ (t)?.echoGear[0]?.group),
        }
      )
    }
    a.push({
      time,
      pair: [d(c, u), d(l, f)],
    })
  }
  function r(/** @type {number} */ o) {
    if (!a.length) return null
    let s = a.findIndex((c) => c.time >= o)
    return a[s < 0 ? a.length - 1 : s].pair
  }
  return {
    record: i,
    read: r,
  }
}
var U3 = `
  varying vec2 vLocal;
  void main() {
    vLocal=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,0.,position.y,1.);
  }`,
  $3 = `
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
    ${ie}
  }`
function S1(/** @type {THREE.Scene} */ t, /** @type {THREE.InstancedMesh} */ e, /** @type {THREE.InstancedMesh} */ n, /** @type {ContractsTypes.Library} */ a, /** @type {ContractsTypes.FigureOptions['replayMaterial']} */ i) {
  let r = n,
    o = q3(a),
    group = new Group()
  group.name = 'Morrow | Replay equipment'
  let meshBasicMaterial = new MeshBasicMaterial({
      color: 11131373,
      transparent: !0,
      depthWrite: !1,
    }),
    uAge = {
      value: 0,
    },
    uAlpha = {
      value: 0,
    },
    mesh = new Mesh(
      new gs(12.55, 128),
      /** @type {THREE.Material | undefined} */ (i?.(uAge, uAlpha)) ??
        new ShaderMaterial({
          vertexShader: U3,
          fragmentShader: $3,
          uniforms: {
            uAge,
            uAlpha,
          },
          side: ze,
          transparent: !0,
          depthWrite: !1,
        }),
    )
  ;((mesh.name = 'Morrow | Opening replay'),
    (mesh.material.forceSinglePass = !0),
    (mesh.visible = !1),
    (mesh.renderOrder = -1),
    mesh.add(group),
    t.add(mesh))
  let /** @type {number|undefined} */ angle,
    visible = !!i,
    vector3 = new Vector3(),
    matrix4 = new Matrix4(),
    vector32 = new Vector3(1, 1, 1)
  /** @param {Echo.ReplayActor} [P] @param {Echo.ReplayActor} [b] */ function x(/** @type {Echo.SceneId} */ y, /** @type {number} */ w, /** @type {number} */ M, /** @type {THREE.Camera | null | undefined} */ k, /** @type {boolean} */ z, /** @type {Echo.ReplayActor | undefined} */ P, /** @type {Echo.ReplayActor | undefined} */ b) {
    if (
      ((mesh.visible = visible),
      visible && ((mesh.frustumCulled = !1), (mesh.position.y = -1e3), (visible = !1)),
      !k || !e.userData.poseMap || !r.userData.poseMap)
    )
      return
    if ((M === 0 && z && o.record(y, w, e, r, P, b), M <= 1.14 || M >= 1.81 || r.count !== 1)) {
      angle = void 0
      return
    }
    angle == null && (/** @type {THREE.Camera} */ (k).getWorldDirection(vector3), (angle = Math.atan2(-vector3.x, -vector3.z)))
    let T = (M - 1.14) / 0.67,
      C = easeTraversalRange(T, 0.72, 1)
    ;((uAge.value = T), (uAlpha.value = easeTraversalRange(T, 0, 0.18) * (1 - easeTraversalRange(T, 0.87, 1))))
    let S = (43 - 27 * easeTraversalRange(T, 0, 0.91)) * (1 - C),
      _ = (16 - 8 * easeTraversalRange(T, 0, 0.89)) * (1 - C)
    ;(mesh.rotation.set(Math.PI - (0.41 + 0.1 * Math.sin(Math.PI * T)) * (1 - C), angle, 0, 'YXZ'),
      mesh.position.set(-Math.sin(angle) * S, _, -Math.cos(angle) * S),
      mesh.updateMatrix(),
      (mesh.visible = !0))
    let L = o.read(T * z1)
    if (((group.visible = !!L && T <= 0.94), !group.visible)) return
    let poseMap = r.userData.poseMap,
      { pulse, bootPlant } = r.geometry.attributes,
      D = r.scale.z
    meshBasicMaterial.opacity = uAlpha.value
    let I = 0
    for (let G of /** @type {[Echo.Replay,Echo.Replay]} */ (L)) {
      let H = r.count++
      ;(matrix4.multiplyMatrices(mesh.matrix, G.transform),
        (matrix4.elements[14] *= D),
        (matrix4.elements[2] *= D),
        (matrix4.elements[6] *= D),
        (matrix4.elements[10] *= D),
        matrix4.scale(vector32.set(1.26, 1.26, D * 1.26)),
        r.setMatrixAt(H, matrix4),
        poseMap.image.data.set(G.pose, H * G.pose.length),
        r.userData.syncSkin?.(H, G.actor),
        bootPlant.setXY(H, .../** @type {[number,number]} */ (G.plant)))
      let Z = G.shade > 1.5 || G.shade < -2
      pulse.setXYZW(H, H === 1 ? 0.56 : 0.03, uAlpha.value, Z ? -3 : -2, G.dock)
      for (let N of G.gear ?? []) {
        let B = /** @type {THREE.Mesh} */ (group.children[I++])
        ;(B || ((B = new Mesh(N.geometry, meshBasicMaterial)), (B.matrixAutoUpdate = !1), group.add(B)),
          (B.geometry = N.geometry),
          (B.visible = !0),
          B.matrix.copy(G.transform).scale(vector32.setScalar(1.26)).multiply(N.matrix),
          (B.matrixWorldNeedsUpdate = !0))
      }
    }
    for (; I < group.children.length; I++) group.children[I].visible = !1
  }
  function g() {
    ;(meshBasicMaterial.dispose(), mesh.removeFromParent(), mesh.material.dispose(), mesh.geometry.dispose())
  }
  return {
    update: x,
    rebind(/** @type {THREE.InstancedMesh} */ y) {
      r = y
    },
    dispose: g,
  }
}
var H3 = `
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
`
function Ns(/** @type {THREE.Material} */ t, /** @type {Record<string,PresentationTypes.Uniform<number|THREE.Vector3>>} */ e, /** @type {boolean} */ n) {
  let a = t.customProgramCacheKey(),
    onBeforeCompile = t.onBeforeCompile
  ;((t.customProgramCacheKey = () => a + '.exchange'),
    (t.onBeforeCompile = (material, o) => {
      ;(onBeforeCompile.call(t, material, o),
        (material.uniforms.uGrip = e.uGrip),
        (material.uniforms.uGripL = e.uGripL),
        (material.uniforms.uDual = e.uDual),
        (material.uniforms.uExchange = e.uExchange))
      let s = `varying vec4 vExchange;
`,
        c = n
          ? 'vec4((modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz, gl_InstanceID == 0 && (heldSection || section > 8.5) ? 1. : 0.)'
          : 'modelMatrix*vec4(transformed,1.)'
      ;((material.vertexShader =
        s +
        material.vertexShader.replace(
          '#include <project_vertex>',
          'vExchange = ' +
            c +
            `;
#include <project_vertex>`,
        )),
        (material.fragmentShader =
          s +
          `uniform vec3 uExchange, uGrip, uGripL;
uniform float uDual;
` +
          material.fragmentShader.replace('#include <opaque_fragment>', H3)))
    }))
}

export { Mr, Sa, p1, Xn, wa, xi, br, ru, k1, M1, b1, S1, Ns }
