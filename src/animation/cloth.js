// 布料各点沿骨架运动后受距离约束，偏移量在蒙皮之后叠加到顶点。
/** @import * as BoundariesTypes from '../../types/boundaries.ts' */
import { Ic as Vector3 } from '../vendor/three-webgl.js'
var columns = 16,
  rows = 7,
  h = rows * columns,
  M = 1 / 120,
  belt = 0.95,
  K = 0.73,
  _ = {
    columns,
    rows,
    belt,
    length: K,
  },
  y = Array.from(
    {
      length: h,
    },
    (i, p) => {
      let angle = ((p % columns) * Math.PI * 2) / columns,
        m = Math.floor(p / columns) / (rows - 1)
      return new Vector3(Math.sin(angle) * (0.227 + 0.15 * m), belt - m * K, 0.04 + Math.cos(angle) * (0.19 + 0.054 * m))
    },
  ),
  /** @type {{i:number; j:number; rest:number; stiffness:number}[]} */ j = []
for (let index = columns; index < h; index++) {
  let p = index % columns === columns - 1 ? index + 1 - columns : index + 1
  for (let [a, stiffness] of [
    [index - columns, 0.93],
    [p, 0.68],
    [p - columns, 0.24],
    [index - columns * 2, 0.18],
  ])
    a >= 0 &&
      j.push({
        i: index,
        j: a,
        rest: y[index].distanceTo(y[a]),
        stiffness,
      })
}
var vertexHeader = `
uniform vec3 tabardOffset[${h}];
uniform float tabardFloor;
vec3 drapeRow(int row, int column, float part) {
  int start = row * ${columns};
  return mix(tabardOffset[start+column],tabardOffset[start+(column+1)%${columns}],part);
}
`,
  afterSkin = `
if (section < -1.5) {
  float u = fract(atan(position.x*.84,position.z-.04)/6.2831853)*${columns}.;
  float v = clamp((${belt}-position.y)/${K},0.,1.)*${rows - 1}.;
  int row = min(int(v),${rows - 2});
  int column = int(u)%${columns};
  transformed += mix(drapeRow(row,column,fract(u)),drapeRow(row+1,column,fract(u)),v-float(row));
  transformed.y = max(tabardFloor,transformed.y);
}
`
function B() {
  let float32Array = new Float32Array(h * 3),
    uniforms = {
      tabardOffset: {
        value: float32Array,
      },
      tabardFloor: {
        value: 0,
      },
    },
    a = y.map(() => new Vector3()),
    m = y.map(() => new Vector3()),
    S = y.map(() => new Vector3()),
    vector3 = new Vector3(),
    vector32 = new Vector3(),
    vector33 = new Vector3(),
    float32Array2 = new Float32Array(12),
    /** @type {BoundariesTypes.ClothPose|undefined} */ R,
    v = 0
  function V(/** @type {BoundariesTypes.Position} */ o, /** @type {BoundariesTypes.Position} */ d, /** @type {number} */ s) {
    vector32.subVectors(d, o)
    let r = 1 / Math.max(1e-6, vector32.lengthSq())
    for (let index2 = columns; index2 < h; index2++) {
      vector3.subVectors(a[index2], o)
      let l = Math.max(0, Math.min(1, vector3.dot(vector32) * r))
      vector3.addScaledVector(vector32, -l)
      let u = vector3.lengthSq()
      u < s * s && a[index2].addScaledVector(vector3, s / Math.sqrt(u + 1e-9) - 1)
    }
  }
  function G(/** @type {BoundariesTypes.ClothPose} */ o, /** @type {number} */ d) {
    for (let index2 = columns; index2 < h; index2++) {
      let r = a[index2]
      ;(vector3.subVectors(r, m[index2]).multiplyScalar(0.958).clampLength(0, 0.17),
        m[index2].copy(r),
        r.add(vector3),
        (r.y -= 12 * M * M))
    }
    for (let index3 = 0; index3 < 4; index3++) {
      for (let { i: r, j: c, rest, stiffness: stiffness2 } of j) {
        vector3.subVectors(a[r], a[c])
        let b = stiffness2 * (1 - (rest * d) / Math.max(1e-6, vector3.length()))
        ;(a[r].addScaledVector(vector3, c < columns ? -b : -0.5 * b), c >= columns && a[c].addScaledVector(vector3, 0.5 * b))
      }
      index3 % 2 &&
        (V(o.hips, o.leftKnee, 0.15 * d),
        V(o.hips, o.rightKnee, 0.15 * d),
        V(o.leftKnee, o.leftFoot, 0.113 * d),
        V(o.rightKnee, o.rightFoot, 0.113 * d))
      for (let index4 = columns; index4 < h; index4++) {
        let c = Math.floor(index4 / columns) / (rows - 1),
          l = a[index4]
        vector3.subVectors(S[index4], l)
        let u = (0.065 + 0.42 * c) * d
        ;(l.addScaledVector(vector3, Math.max(0.002 + 0.027 * (1 - c) ** 2, 1 - u / Math.max(1e-6, vector3.length()))),
          (l.y = Math.max(0.055, l.y)))
      }
    }
  }
  /**
   * @param {import('../../types/index.ts').ClothPose} position
   * @param {number} d
   * @param {ArrayLike<number>} s
   */
  function H(position, d, s) {
    let angle = position.displayYaw ?? position.yaw,
      cosine = Math.cos(angle),
      sine = Math.sin(angle),
      u = R !== position || d > 0.15 || vector33.distanceToSquared(position.hips) > 4
    ;((R = position), vector33.copy(position.hips), (uniforms.tabardFloor.value = 0.025 - position.y))
    for (let index2 = 0; index2 < 12; index2++) float32Array2[index2] = 0.8 * s[12 + index2] + 0.1 * (s[1032 + index2] + s[1080 + index2])
    let magnitude = Math.hypot(s[12], s[16], s[20])
    for (let index3 = 0; index3 < h; index3++) {
      let { x: $, y: F, z } = y[index3],
        k = $ * float32Array2[0] + F * float32Array2[1] + z * float32Array2[2] + float32Array2[3],
        I = $ * float32Array2[4] + F * float32Array2[5] + z * float32Array2[6] + float32Array2[7],
        A = $ * float32Array2[8] + F * float32Array2[9] + z * float32Array2[10] + float32Array2[11],
        T = S[index3].set(position.x + cosine * k + sine * A, position.y + I, position.z + cosine * A - sine * k)
      ;(u || index3 < columns) && (m[index3].copy(T), a[index3].copy(T))
    }
    for (v = u ? 6 * M : Math.min(0.067, v + d); v >= M;) (G(position, magnitude), (v -= M))
    for (let index4 = columns; index4 < h; index4++)
      (vector3.subVectors(a[index4], S[index4]),
        (float32Array[3 * index4] = cosine * vector3.x - sine * vector3.z),
        (float32Array[3 * index4 + 1] = vector3.y),
        (float32Array[3 * index4 + 2] = sine * vector3.x + cosine * vector3.z))
  }
  return {
    key: 'forge.tabard',
    uniforms,
    vertexHeader,
    afterSkin,
    offsets: float32Array,
    update: H,
  }
}
export { _ as a, B as b }
