import { Ic as w } from '../vendor/three-webgl.js'
var t = 16,
  x = 7,
  h = x * t,
  M = 1 / 120,
  q = 0.95,
  K = 0.73,
  _ = {
    columns: t,
    rows: x,
    belt: q,
    length: K,
  },
  y = Array.from(
    {
      length: h,
    },
    (i, p) => {
      let a = ((p % t) * Math.PI * 2) / t,
        m = Math.floor(p / t) / (x - 1)
      return new w(Math.sin(a) * (0.227 + 0.15 * m), q - m * K, 0.04 + Math.cos(a) * (0.19 + 0.054 * m))
    },
  ),
  j = []
for (let i = t; i < h; i++) {
  let p = i % t === t - 1 ? i + 1 - t : i + 1
  for (let [a, m] of [
    [i - t, 0.93],
    [p, 0.68],
    [p - t, 0.24],
    [i - t * 2, 0.18],
  ])
    a >= 0 &&
      j.push({
        i,
        j: a,
        rest: y[i].distanceTo(y[a]),
        stiffness: m,
      })
}
var L = `
uniform vec3 tabardOffset[${h}];
uniform float tabardFloor;
vec3 drapeRow(int row, int column, float part) {
  int start = row * ${t};
  return mix(tabardOffset[start+column],tabardOffset[start+(column+1)%${t}],part);
}
`,
  P = `
if (section < -1.5) {
  float u = fract(atan(position.x*.84,position.z-.04)/6.2831853)*${t}.;
  float v = clamp((${q}-position.y)/${K},0.,1.)*${x - 1}.;
  int row = min(int(v),${x - 2});
  int column = int(u)%${t};
  transformed += mix(drapeRow(row,column,fract(u)),drapeRow(row+1,column,fract(u)),v-float(row));
  transformed.y = max(tabardFloor,transformed.y);
}
`
function B() {
  let i = new Float32Array(h * 3),
    p = {
      tabardOffset: {
        value: i,
      },
      tabardFloor: {
        value: 0,
      },
    },
    a = y.map(() => new w()),
    m = y.map(() => new w()),
    S = y.map(() => new w()),
    e = new w(),
    g = new w(),
    O = new w(),
    f = new Float32Array(12),
    R,
    v = 0
  function V(o, d, s) {
    g.subVectors(d, o)
    let r = 1 / Math.max(1e-6, g.lengthSq())
    for (let c = t; c < h; c++) {
      e.subVectors(a[c], o)
      let l = Math.max(0, Math.min(1, e.dot(g) * r))
      e.addScaledVector(g, -l)
      let u = e.lengthSq()
      u < s * s && a[c].addScaledVector(e, s / Math.sqrt(u + 1e-9) - 1)
    }
  }
  function G(o, d) {
    for (let s = t; s < h; s++) {
      let r = a[s]
      ;(e.subVectors(r, m[s]).multiplyScalar(0.958).clampLength(0, 0.17),
        m[s].copy(r),
        r.add(e),
        (r.y -= 12 * M * M))
    }
    for (let s = 0; s < 4; s++) {
      for (let { i: r, j: c, rest: l, stiffness: u } of j) {
        e.subVectors(a[r], a[c])
        let b = u * (1 - (l * d) / Math.max(1e-6, e.length()))
        ;(a[r].addScaledVector(e, c < t ? -b : -0.5 * b), c >= t && a[c].addScaledVector(e, 0.5 * b))
      }
      s % 2 &&
        (V(o.hips, o.leftKnee, 0.15 * d),
        V(o.hips, o.rightKnee, 0.15 * d),
        V(o.leftKnee, o.leftFoot, 0.113 * d),
        V(o.rightKnee, o.rightFoot, 0.113 * d))
      for (let r = t; r < h; r++) {
        let c = Math.floor(r / t) / (x - 1),
          l = a[r]
        e.subVectors(S[r], l)
        let u = (0.065 + 0.42 * c) * d
        ;(l.addScaledVector(e, Math.max(0.002 + 0.027 * (1 - c) ** 2, 1 - u / Math.max(1e-6, e.length()))),
          (l.y = Math.max(0.055, l.y)))
      }
    }
  }
  function H(o, d, s) {
    let r = o.displayYaw ?? o.yaw,
      c = Math.cos(r),
      l = Math.sin(r),
      u = R !== o || d > 0.15 || O.distanceToSquared(o.hips) > 4
    ;((R = o), O.copy(o.hips), (p.tabardFloor.value = 0.025 - o.y))
    for (let n = 0; n < 12; n++) f[n] = 0.8 * s[12 + n] + 0.1 * (s[1032 + n] + s[1080 + n])
    let b = Math.hypot(s[12], s[16], s[20])
    for (let n = 0; n < h; n++) {
      let { x: $, y: F, z } = y[n],
        k = $ * f[0] + F * f[1] + z * f[2] + f[3],
        I = $ * f[4] + F * f[5] + z * f[6] + f[7],
        A = $ * f[8] + F * f[9] + z * f[10] + f[11],
        T = S[n].set(o.x + c * k + l * A, o.y + I, o.z + c * A - l * k)
      ;(u || n < t) && (m[n].copy(T), a[n].copy(T))
    }
    for (v = u ? 6 * M : Math.min(0.067, v + d); v >= M;) (G(o, b), (v -= M))
    for (let n = t; n < h; n++)
      (e.subVectors(a[n], S[n]),
        (i[3 * n] = c * e.x - l * e.z),
        (i[3 * n + 1] = e.y),
        (i[3 * n + 2] = l * e.x + c * e.z))
  }
  return {
    key: 'forge.tabard',
    uniforms: p,
    vertexHeader: L,
    afterSkin: P,
    offsets: i,
    update: H,
  }
}
export { _ as a, B as b }
