// 饰带、宝石和配件配置。
/** @import * as THREE from 'three' */
/** @import * as ContractsTypes from './contracts.ts' */
import { a as he } from '../../animation/skeleton.js'
import { H as In } from '../../effects/brush-strokes.js'
import {
  Gc as Vector2,
  Jd as xt,
  Od as ce,
  Pd as le,
  Qd as yn,
  Rd as fe,
  Tc as Group,
  Vc as Color,
  Wd as kt,
  ae as MeshStandardMaterial,
  dd as Z,
  fd as BufferGeometry,
  nd as Mesh,
} from '../../vendor/three-webgl.js'
import { Ts, Ps, Je } from './outfit.js'

function st(/** @type {ContractsTypes.AccessoryBuilder} */ n, o = !1) {
  function r(/** @type {string} */ i, /** @type {THREE.BufferGeometry} */ s) {
    ;(o && s.rotateY(-Math.PI / 2), n(i, s))
  }
  function a(/** @type {string} */ i, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ f, /** @type {number} */ u, /** @type {number} */ p, /** @type {number} */ h, d = 0) {
    r(i, Ts.clone().scale(u, p, h).rotateZ(d).translate(s, l, f))
  }
  function t(/** @type {number} */ i, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ f, /** @type {number} */ u, p = 1) {
    r('gold', new kt(f, u, 4, 24).scale(1, p, 1).translate(i, s, l))
  }
  function e(/** @type {keyof typeof Ps | ContractsTypes.RibbonProfile} */ i, /** @type {ContractsTypes.RibbonPath} */ s) {
    let l = typeof i == 'string' ? Ps[i] : i,
      /** @type {Map<string, number[]>} */ map = new Map(),
      u = s.map((/** @type {readonly [number, number, number, number, number?]} */ [p, h, d, m, g = 0], /** @type {number} */ index) => {
        let y = s[Math.max(0, index - 1)],
          x = s[Math.min(s.length - 1, index + 1)],
          angle = Math.atan2(y[0] - x[0], x[1] - y[1]),
          M = d * Math.cos(angle),
          v = d * Math.sin(angle)
        return (/** @type {ContractsTypes.RibbonProfile[number]} */ [k, z], /** @type {number} */ P, /** @type {number} */ C) => [p + P * k * M, h + P * k * v, g + C * z * m]
      })
    for (let index = 1; index < l.length; index++) {
      let h = l[index - 1],
        d = l[index],
        m = /** @type {string} */ (h[2])
      map.has(m) || map.set(m, [])
      let g = /** @type {number[]} */ (map.get(m))
      for (let w of [-1, 1])
        for (let y of [-1, 1]) {
          let x = u[0](h, w, y),
            b = u[0](d, w, y)
          for (let index2 = 1; index2 < u.length; index2++) {
            let v = u[index2](d, w, y),
              k = u[index2](h, w, y)
            ;(w === y
              ? g.push(...x, ...b, ...v, ...v, ...k, ...x)
              : g.push(...x, ...k, ...v, ...v, ...b, ...x),
              (x = k),
              (b = v))
          }
        }
    }
    for (let [p, h] of map) r(p, Je(h))
  }
  function c(/** @type {number} */ i, /** @type {number} */ s, l = 0, f = 0, u = 0.0105) {
    let p = s - i
    n('ebony', new xt(u, u, p, 10).translate(l, i + p * 0.5, f))
    for (let h of [i, i + 0.014, s - 0.014, s])
      n('gold', new xt(u * 1.26, u * 1.26, 0.007, 10).translate(l, h, f))
  }
  return {
    ribbon: e,
    gem: a,
    hoop: t,
    binding: c,
  }
}
var lt = [-1, 1],
  /** @type {ContractsTypes.RibbonProfile} */ Dt = [
    [0, 1, 'gold'],
    [1, 0],
  ],
  /** @type {ContractsTypes.RibbonProfile} */ vt = [
    [0, 1, 'ebony'],
    [0.47, 0.84, 'bronze'],
    [0.69, 0.92, 'gold'],
    [1, 0],
  ],
  /** @type {ContractsTypes.RibbonProfile} */ $e = [
    [0, 1, 'opal'],
    [1, 0],
  ],
  /** @type {ContractsTypes.RibbonProfile} */ Is = [
    [0, 1, 'scarlet'],
    [0.68, 0.52, 'bronze'],
    [1, 0],
  ]
function Se(/** @type {ContractsTypes.AccessoryBuilder} */ n, /** @type {ContractsTypes.RibbonProfile} */ o) {
  for (let index = 1; index < o.length; index++) {
    let [a, t, e] = o[index - 1],
      [c, i] = o[index]
    n(/** @type {string} */ (e), new xt(i, t, c - a, 8, 1, !0).translate(0, (a + c) / 2, 0))
  }
}
function Do(/** @type {ContractsTypes.AccessoryBuilder} */ n, /** @type {number} */ o, /** @type {number} */ r, /** @type {number} */ a, /** @type {string} */ t, /** @type {number} */ e) {
  let c = [],
    i = e * 10,
    s = a * 0.52
  function l(/** @type {number} */ u) {
    let angle = (u * Math.PI) / 5,
      h = o + ((r - o) * u) / i,
      d = (/** @type {number} */ m, /** @type {number} */ g) => [m * Math.cos(angle), h + g, -m * Math.sin(angle)]
    return [d(0.89 * a, -s), d(1.22 * a, 0), d(0.89 * a, s)]
  }
  let f = l(0)
  for (let index = 1; index <= i; index++) {
    let p = l(index)
    for (let index2 = 0; index2 < 2; index2++) c.push(...f[index2], ...p[index2], ...p[index2 + 1], ...f[index2], ...p[index2 + 1], ...f[index2 + 1])
    f = p
  }
  n(t, Je(c))
}
/** @param {ContractsTypes.AccessoryBuilder} n @param {number} o @param {number} r @param {{base:string;wrap:string;accent:string;weight?:number;braided?:boolean}} colors */
function te(/** @type {ContractsTypes.AccessoryBuilder} */ n, /** @type {number} */ o, /** @type {number} */ r, { base, wrap, accent, weight = 1, braided = !1 }) {
  let s = In * weight,
    { gem } = st(n),
    f = r - o,
    u = Math.min(f * 0.16, 0.226),
    p = o + u,
    h = r - u
  ;(Se(n, [
    [o - 0.105, 0, 'gilt'],
    [o - 0.04, s * 2.36, 'bronze'],
    [o - 0.019, s * 2.14, 'gold'],
    [o, s * 2.29, 'ebony'],
    [o + 0.016, s * 1.76, 'gilt'],
    [o + 0.024, s * 1.88, 'iron'],
    [p - 0.024, 1.6 * s, 'gold'],
    [p - 0.013, 1.95 * s, 'bronze'],
    [p + 0.006, s, base],
    [h - 0.006, s, 'bronze'],
    [h + 0.013, 1.95 * s, 'gold'],
    [h + 0.024, s * 1.6, 'iron'],
    [r - 0.024, s * 1.95, 'gilt'],
    [r - 0.016, s * 2.22, 'ebony'],
    [r, s * 1.76, 'gold'],
    [r + 0.02, s * 2.51, 'bronze'],
    [r + 0.042, s * 1.7, 'gold'],
    [r + 0.09, 0],
  ]),
    Do(n, p, h, s, wrap, Math.max(2, Math.round((h - p) * 6))),
    braided && Do(n, h, p, s * 1.04, 'bronze', 5))
  for (let d of lt) {
    gem('ice', 0, o - 0.04, d * s * 1.93, 0.011, 0.027, 0.01)
    for (let m of [o + u / 2, r - u / 2])
      (gem('gilt', 0, m, d * s * 1.71, s * 0.9, u * 0.52, 0.01),
        gem(accent, 0, m, d * (s * 1.71 + 0.005), s * 0.58, u * 0.34, 0.009),
        gem('gilt', d * s * 1.71, m, 0, 0.01, u * 0.52, s * 0.9),
        gem(accent, d * (s * 1.71 + 0.005), m, 0, 0.009, u * 0.34, s * 0.58))
  }
  if (f > 1)
    for (let d of [p * 0.8 + h * 0.2, p * 0.2 + h * 0.8])
      Se(n, [
        [d - 0.038, s, 'gold'],
        [d - 0.021, s * 1.6, 'bronze'],
        [d + 0.021, s * 1.6, 'gilt'],
        [d + 0.038, s],
      ])
}
function Vs(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem } = st(n)
  ;(te(n, -0.46, 0.054, {
    base: 'midnight',
    wrap: 'bronze',
    accent: 'ice',
  }),
    ribbon(
      [
        [0, 0.93, 'midnight'],
        [0.27, 1, 'ebony'],
        [0.45, 0.79, 'iron'],
        [0.66, 0.91, 'silver'],
        [0.85, 0.69, 'blade'],
        [1, 0],
      ],
      [
        [0, 0.092, 0.062, 0.033],
        [0, 0.221, 0.128, 0.043],
        [0, 0.36, 0.11, 0.034],
        [0, 1.057, 0.084, 0.027],
        [0, 1.26, 0.068, 0.024],
        [0, 1.424, 6e-4, 6e-4],
      ],
    ))
  for (let t of lt) {
    ;(ribbon(vt, [
      [0, 0.107, 0.061, 0.042],
      [t * 0.093, 0.118, 0.071, 0.051],
      [t * 0.161, 0.137, 0.041, 0.04],
      [t * 0.188, 0.166, 0.017, 0.019],
      [t * 0.206, 0.214, 0.001, 0.001],
    ]),
      ribbon(vt, [
        [t * 0.116, 0.123, 0.041, 0.046],
        [t * 0.126, 0.187, 0.025, 0.024],
        [t * 0.111, 0.243, 0.016, 0.02],
        [t * 0.078, 0.319, 0.001, 0.001],
      ]),
      ribbon(Dt, [
        [t * 0.066, 0.098, 0.012, 0.026],
        [t * 0.115, 0.061, 0.009, 0.016],
        [t * 0.158, 0.053, 0.001, 0.001],
      ]))
    let e = (/** @type {ContractsTypes.RibbonProfile} */ c, /** @type {[number,number,number,number,number][]} */ i) =>
      ribbon(
        c,
        i.map(([s, l, f, u, p]) => [s, l, f, u, t * p]),
      )
    ;(e($e, [
      [0, 0.178, 0.014, 0.011, 0.039],
      [-0.012, 0.325, 0.01, 0.008, 0.036],
      [0.006, 0.424, 0.007, 0.006, 0.033],
      [-0.014, 0.437, 0.005, 0.005, 0.033],
      [0.011, 0.627, 0.007, 0.005, 0.032],
      [-0.01, 0.777, 0.005, 0.005, 0.03],
      [0.006, 0.801, 0.005, 0.005, 0.03],
      [-0.006, 0.965, 0.004, 0.004, 0.028],
      [0, 1.224, 5e-4, 0.001, 0.024],
    ]),
      e($e, [
        [0.006, 0.425, 0.005, 0.004, 0.033],
        [0.046, 0.485, 0.004, 0.005, 0.029],
        [0.062, 0.588, 5e-4, 0.001, 0.031],
      ]),
      e($e, [
        [-0.007, 0.771, 0.004, 0.004, 0.03],
        [-0.039, 0.813, 0.003, 0.003, 0.025],
        [-0.048, 0.877, 5e-4, 0.001, 0.026],
      ]))
    for (let c of lt)
      e(Dt, [
        [0, 0.14, 0.019, 0.017, 0.038],
        [0.071 * c, 0.215, 0.015, 0.011, 0.042],
        [0.052 * c, 0.292, 0.008, 0.008, 0.034],
        [0.017 * c, 0.411, 0.001, 0.001, 0.035],
      ])
    ;(gem('gold', 0, 0.125, t * 0.048, 0.096, 0.117, 0.037),
      gem('midnight', 0, 0.125, t * 0.062, 0.075, 0.087, 0.033),
      gem('opal', 0, 0.125, t * 0.075, 0.043, 0.057, 0.035),
      gem('ice', 0, 0.125, t * 0.097, 0.013, 0.031, 0.017))
  }
}
function qs(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem } = st(n, !0)
  ;(te(n, -1.02, 0.838, {
    base: 'ebony',
    wrap: 'iron',
    accent: 'jade',
  }),
    ribbon(
      [
        [0, 1, 'ebony'],
        [0.27, 0.91, 'iron'],
        [0.38, 0.89, 'silver'],
        [0.44, 0.86, 'jade'],
        [0.81, 0.5, 'opal'],
        [1, 0],
      ],
      [
        [-0.162, 0.929, 0.001, 0.001],
        [-0.088, 1.015, 0.053, 0.037],
        [0.028, 1.067, 0.102, 0.058],
        [0.164, 1.058, 0.094, 0.045],
        [0.362, 1.012, 0.081, 0.037],
        [0.537, 0.942, 0.069, 0.031],
        [0.698, 0.828, 0.054, 0.024],
        [0.841, 0.689, 0.038, 0.017],
        [0.971, 0.516, 6e-4, 6e-4],
      ],
    ))
  for (let index = 0; index < 3; index++) {
    let e = 0.045 + 0.124 * index,
      c = 1.096 - 0.027 * index
    ribbon(vt, [
      [e, c, 0.042, 0.048],
      [e + 0.053, c + 0.051, 0.022, 0.022],
      [e + 0.093, c + 0.103 - 0.019 * index, 5e-4, 5e-4],
    ])
  }
  ribbon(vt, [
    [-0.05, 0.907, 0.002, 0.002],
    [-0.008, 0.975, 0.062, 0.061],
    [0.081, 1.004, 0.047, 0.055],
    [0.154, 0.979, 0.021, 0.028],
    [0.193, 0.914, 0.001, 0.001],
  ])
  for (let t of lt) {
    ribbon(vt, [
      [0, 0.831, 0.019, 0.021],
      [t * 0.039, 0.911, 0.032, 0.028],
      [t * 0.084, 0.974, 0.032, 0.031],
      [t * 0.165, 1.014, 0.001, 0.001],
    ])
    for (let index2 = 0; index2 < 3; index2++) {
      let c = 0.751 + 0.072 * index2
      ribbon(vt, [
        [0, c, 0.011, 0.018],
        [t * 0.023, c + 0.047, 0.017, 0.019],
        [t * (0.048 + index2 * 0.013), c + 0.066, 0.001, 0.001],
      ])
    }
    for (let index3 = 0; index3 < 3; index3++) {
      let c = 0.113 + index3 * 0.113,
        i = 1.007 - index3 * 0.023,
        s = (0.041 - index3 * 0.006) * t
      ribbon(Dt, [
        [c, i, 0.012, 0.008, s],
        [c + 0.022, i + 0.054, 0.009, 0.008, s],
        [c + 0.083, i + 0.087, 0.001, 0.001, s],
      ])
    }
    ;(gem('gold', 0, 1.037, t * 0.06, 0.065, 0.104, 0.031),
      gem('ebony', 0, 1.037, t * 0.073, 0.054, 0.084, 0.027),
      gem('opal', 0, 1.033, t * 0.089, 0.023, 0.058, 0.022))
  }
}
function Rs(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem } = st(n),
    a = 1.018
  te(n, -0.78, 0.743, {
    base: 'amethyst',
    wrap: 'gilt',
    accent: 'nebula',
    braided: !0,
  })
  let /** @type {ContractsTypes.RibbonProfile} */ t = [
    [0, 1, 'gold'],
    [0.19, 0.78, 'amethyst'],
    [0.63, 0.67, 'gold'],
    [1, 0],
  ]
  for (let e of lt)
    (ribbon(t, [
      [0, 0.68, 0.001, 0.001],
      [e * 0.024, 0.786, 0.031, 0.025],
      [e * 0.062, 0.849, 0.025, 0.021],
      [e * 0.123, 0.893, 0.018, 0.013],
      [e * 0.155, 0.965, 0.001, 0.001],
    ]),
      ribbon(Dt, [
        [0, 0.692, 0.008, 0.022],
        [e * 0.03, 0.64, 0.006, 0.009],
        [0, 0.576, 0.001, 0.017],
      ]),
      gem('gold', e * 0.083, 0.841, 0, 0.004, 0.053, 0.004),
      gem('amethyst', e * 0.083, 0.777, 0, 0.018, 0.045, 0.018),
      gem('ice', e * 0.083, 0.771, 0, 0.009, 0.032, 0.021),
      gem('gold', 0, 0.831, 0.018 * e, 0.038, 0.061, 0.016),
      gem('amethyst', 0, 0.831, 0.025 * e, 0.029, 0.049, 0.021),
      gem('opal', 0, 0.831, 0.041 * e, 0.01, 0.027, 0.012))
  n('nebula', new yn(0.103, 1).translate(0, a, 0))
  for (let e of lt)
    (gem('ice', 0, a, e * 0.097, 0.015, 0.086, 0.018),
      gem('ice', 0, a, e * 0.095, 0.065, 0.013, 0.015),
      gem('opal', 0, a, e * 0.104, 0.026, 0.028, 0.014),
      gem('ice', e * 0.097, a, 0, 0.016, 0.078, 0.014),
      gem('opal', e * 0.097, a, 0, 0.017, 0.012, 0.065))
  for (let [e, c, i, s, l] of /** @type {[number,number,number,number,string][]} */ ([
    [0.161, 0.009, 0, 0, 'gold'],
    [0.178, 0.006, 1.32, 0.46, 'gold'],
    [0.211, 0.0045, 1.13, -0.63, 'gold'],
    [0.101, 0.004, -0.49, -0.56, 'ice'],
  ]))
    n(l, new kt(e, c, 4, 20).rotateX(i).rotateZ(s).translate(0, a, 0))
  for (let index = 0; index < 8; index++) {
    let angle = (Math.PI * index) / 4,
      i = Math.sin(angle) * 0.161,
      s = a + Math.cos(angle) * 0.161
    ;(gem('gold', i, s, 0, 0.023, index ? 0.034 : 0.067, 0.017, -angle),
      gem('opal', i, s, 0, 0.009, index ? 0.018 : 0.033, 0.022, -angle))
  }
}
function js(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem } = st(n)
  ;(te(n, -0.81, 0.962, {
    base: 'silk',
    wrap: 'gold',
    accent: 'scarlet',
    braided: !0,
  }),
    ribbon(
      [
        [0, 1, 'gold'],
        [0.12, 0.88, 'silk'],
        [0.43, 0.67, 'gold'],
        [0.51, 0.71, 'steel'],
        [0.74, 0.48, 'blade'],
        [1, 0],
      ],
      [
        [0, 1.026, 0.014, 0.019],
        [0, 1.174, 0.049, 0.037],
        [0, 1.285, 0.082, 0.038],
        [0, 1.371, 0.046, 0.029],
        [0, 1.466, 0.021, 0.018],
        [0, 1.577, 5e-4, 5e-4],
      ],
    ),
    Se(n, [
      [1.01, 0.026, 'gold'],
      [1.037, 0.041, 'scarlet'],
      [1.065, 0.039, 'gold'],
      [1.094, 0.018],
    ]))
  for (let t of lt)
    (ribbon(vt, [
      [0, 1.078, 0.019, 0.024],
      [t * 0.04, 1.145, 0.024, 0.021],
      [t * 0.085, 1.177, 0.016, 0.018],
      [t * 0.131, 1.173, 0.001, 0.001],
    ]),
      ribbon(vt, [
        [t * 0.047, 1.162, 0.017, 0.024],
        [t * 0.046, 1.22, 0.016, 0.022],
        [t * 0.081, 1.274, 0.017, 0.019],
        [t * 0.112, 1.285, 0.001, 0.001],
      ]),
      gem('gold', 0, 1.218, t * 0.039, 0.051, 0.112, 0.026),
      gem('scarlet', 0, 1.218, t * 0.048, 0.039, 0.086, 0.028),
      gem('opal', 0, 1.218, t * 0.067, 0.019, 0.049, 0.018),
      ribbon(Is, [
        [t * 0.012, 1.046, 0.016, 0.019, 0],
        [t * 0.055, 0.986, 0.03, 0.016, -0.013],
        [t * 0.068, 0.912, 0.028, 0.015, -0.055],
        [t * 0.057, 0.836, 0.021, 0.01, -0.126],
        [t * 0.041, 0.764 + 0.03 * t, 0.011, 0.009, -0.166],
        [t * 0.087, 0.686 + 0.05 * t, 0.001, 0.001, -0.187],
      ]),
      ribbon(Dt, [
        [0, 0.969, 0.003, 0.017],
        [t * 0.031, 0.912, 0.011, 0.012],
        [0, 0.869, 0.001, 0.017],
      ]),
      gem('gold', 0, 0.866, t * 0.017, 0.011, 0.052, 0.009),
      gem('silk', 0, 0.865, t * 0.025, 0.007, 0.036, 0.005))
}
function tn(/** @type {number} */ n, /** @type {number} */ o, /** @type {number} */ r, /** @type {number} */ depth) {
  let t = n * 0.5,
    e = o * 0.5,
    c = [
      new Vector2(t - r, e),
      new Vector2(t, e - r),
      new Vector2(t, r - e),
      new Vector2(t - r, -e),
      new Vector2(r - t, -e),
      new Vector2(-t, r - e),
      new Vector2(-t, e - r),
      new Vector2(r - t, e),
    ]
  return new le(new ce(c), {
    depth,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
  }).translate(0, 0, -0.5 * depth)
}
function Bs(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem } = st(n, !0),
    gem2 = st(n).gem,
    t = 0.898
  ;(te(n, -0.78, 0.634, {
    base: 'hide',
    wrap: 'bronze',
    accent: 'ebony',
    weight: 1.48,
  }),
    Se(n, [
      [0.676, 0.026, 'ebony'],
      [0.709, 0.05, 'gold'],
      [0.734, 0.087, 'iron'],
      [0.805, 0.098],
    ]),
    n('iron', tn(0.286, 0.318, 0.047, 0.518).translate(0, t, 0)))
  for (let e of lt) {
    let c = (/** @type {string} */ i, /** @type {number} */ s, /** @type {number} */ l, /** @type {number} */ f, /** @type {number} */ u) => {
      n(i, tn(s, l, 0.049, f).translate(0, t, e * u))
    }
    ;(c('gold', 0.325, 0.351, 0.063, 0.242),
      c('bronze', 0.33, 0.357, 0.033, 0.244),
      c('iron', 0.295, 0.322, 0.052, 0.293),
      gem2('gold', 0, t, 0.325 * e, 0.072, 0.117, 0.009),
      gem2('ebony', 0, t, 0.333 * e, 0.057, 0.098, 0.011),
      gem2('ice', 0, t, 0.343 * e, 0.025, 0.046, 0.011))
    for (let i of [-0.247, 0.247])
      (gem('gold', i, t, e * 0.171, 0.027, 0.095, 0.016), gem('ice', i, t, e * 0.185, 0.01, 0.057, 0.007))
  }
  for (let [e, c, i, s] of /** @type {[string,number,number,number][]} */ ([
    ['gold', 0.367, 0.309, 0.301],
    ['ebony', 0.35, 0.289, 0.314],
  ]))
    n(
      e,
      tn(c, i, 0.026, s)
        .rotateY(-Math.PI / 2)
        .translate(0, t, 0),
    )
  for (let e of lt) {
    let c = e * 0.168,
      i = (/** @type {[number,number,number][]} */ s) =>
        ribbon(
          Dt,
          s.map((/** @type {readonly [number, number, number]} */ [l, f, u]) => [e * l, t + f, u, 0.013, c]),
        )
    ;(i([
      [-0.132, -0.004, 0.001],
      [-0.109, 0.06, 0.017],
      [-0.064, 0.091, 0.021],
      [0.002, 0.089, 0.018],
      [0.079, 0.043, 0.015],
      [0.094, -0.018, 0.021],
      [0.048, -0.083, 0.025],
      [-0.026, -0.093, 0.016],
      [-0.087, -0.05, 0.017],
      [-0.068, 0.003, 0.012],
      [-0.017, 0.029, 0.01],
      [0.032, 0.014, 0.001],
    ]),
      i([
        [-0.12, 0.04, 0.008],
        [-0.075, 0.013, 0.016],
        [-0.009, 0.062, 0.029],
        [0.038, 0.061, 0.009],
        [0.056, 0.039, 0.002],
      ]),
      i([
        [-0.022, 0.079, 0.012],
        [0.069, 0.114, 0.013],
        [0.125, 0.092, 0.001],
      ]),
      i([
        [0.021, 0.069, 0.007],
        [0.098, 0.076, 0.011],
        [0.147, 0.035, 0.001],
      ]),
      i([
        [0.049, -0.075, 0.009],
        [0.116, -0.067, 0.013],
        [0.143, -0.024, 0.001],
      ]))
    for (let s of lt) for (let l of lt) gem('gilt', s * 0.142, t + l * 0.097, c, 0.009, 0.016, 0.009)
    ;(gem('ice', e * -0.04, t + 0.067, e * 0.18, 0.019, 0.009, 0.009, 0.28 * e),
      gem('gold', 0, t - 0.033, e * 0.167, 0.04, 0.039, 0.018),
      gem('opal', 0, t - 0.033, e * 0.178, 0.025, 0.026, 0.017))
  }
}
var Uo = {
  greatsword: Vs,
  scythe: qs,
  spear: js,
  staff: Rs,
  hammer: Bs,
}
var Ws = `{
  vec3 p = vInlay.xyz;
  float grain = p.y + .46 * p.x + .61 * p.z;
  float etch = (abs(p.x) + abs(p.z)) * 26. - abs(p.y) * 13.;
  float span = max(.001, fwidth(etch));
  float inscribed = abs(fract(etch) - .5);
  float incision = 1. - smoothstep(max(0., .043 - .5 * span), .043 + .5 * span, inscribed);
  float pulse = .5 + .5 * cos(3.9 * grain - relicClock * 2.5);
  float flare = pow(max(0., cos(grain * 5. - relicClock * 1.86)), 24.);
  vec3 view = normalize(vViewPosition);
  float fresnel = 1. - clamp(abs(dot(normal, view)), 0., 1.);
  vec3 reflected = reflect(-view, normal);
  float arc = reflected.y + .38 * reflected.x + .4 * sin(grain * 12. + 1.1 * reflected.z);
  float focus = 1. / (1. + 8. * fwidth(arc));
  float glint = focus * exp(-19. * focus * abs(arc - .2)) + .26 * smoothstep(.15, .85, arc);
  float gleam = .09 + glint + fresnel * fresnel * .7;
  float engraved = etching * incision * min(1., .1 / span) * (1. - smoothstep(.26, .68, span));
  float patina = .72 + .28 * sin(24. * grain + 1.7 * reflected.y + .24 * cos(128. * grain));
  vec3 foil = vec3(1.,.56,.17);
  vec3 alloy = outgoingLight * .48 + vColor.rgb * (gleam + .32 * flare);
  alloy *= patina * (1. - .56 * engraved);
  alloy += foil * (glint + .16) * engraved * .31;
  if (sunburst > .5) {
    float r = length(p.xy);
    float a = atan(p.y, p.x);
    float rays = abs(fract(a * 3.81972 + .5) - .5);
    float depth = abs(p.z);
    float relief = smoothstep(.033, .041, depth);
    float band = abs(depth - .024);
    float border = min(band, abs(band - .005));
    float knot = abs(fract((p.y + abs(p.x) * .6) * 15.) - .5);
    float stud = abs(.06 * knot + depth - .018);
    float rings = min(abs(r-.314), abs(r-.271));
    float star = abs(.28 * rays + r - .297);
    float spokes = max(.082*rays, abs(r-.294)-.013);
    float gold = min(min(rings, star), spokes);
    float d = mix(min(border, stud), gold, relief);
    float footprint = max(.001, length(fwidth(p)));
    float line = (1. - smoothstep(.0009, .002 + .52 * footprint, d)) * min(1., .004 / footprint);
    float detail = smoothstep(9. * footprint, 20. * footprint, r);
    float rim = .22 + .71 * smoothstep(.016, .025, depth);
    float face = .8 + .2 * detail * cos(a * 48. + r * 42.);
    alloy *= mix(rim, face, relief);
    alloy += foil * (.55 * gleam + .29) * line;
  }
  float wave = pow(max(0., cos(grain * 19. - relicClock * 4.7)), 6.);
  float hot = vInlay.w * (.74 + 1.3 * pulse + 2.8 * flare + .84 * wave);
  outgoingLight = alloy + relicLight * hot + vec3(.4) * vInlay.w * (wave + flare);
}
#include <opaque_fragment>`
/** @param {THREE.IUniform} relicClock @param {number} o @param {ContractsTypes.AccessoryMaterial} flags */
function Ns(/** @type {THREE.IUniform} */ relicClock, o, { shield, engraved }) {
  let meshStandardMaterial = new MeshStandardMaterial({
    vertexColors: !0,
    metalness: 0.71,
    roughness: shield ? 0.39 : 0.32,
  })
  return (
    (meshStandardMaterial.userData.shield = shield),
    (meshStandardMaterial.userData.engraved = engraved),
    (meshStandardMaterial.customProgramCacheKey = () => 'solo.relic'),
    (meshStandardMaterial.onBeforeCompile = (material) => {
      ;((material.uniforms.relicClock = relicClock),
        (material.uniforms.etching = {
          value: Number(engraved),
        }),
        (material.uniforms.sunburst = {
          value: Number(shield),
        }),
        (material.uniforms.relicLight = {
          value: new Color(o),
        }),
        (material.vertexShader =
          `attribute float enamel; varying vec4 vInlay;
` +
          material.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
vInlay = vec4(position, enamel);`,
          )),
        (material.fragmentShader =
          `uniform float etching; uniform float sunburst; uniform float relicClock; uniform vec3 relicLight; varying vec4 vInlay;
` + material.fragmentShader.replace('#include <opaque_fragment>', Ws)))
    }),
    meshStandardMaterial
  )
}
/** @param {ContractsTypes.AccessoryMaterial} r @param {(build: ContractsTypes.AccessoryBuilder) => void} a */
function Go(/** @type {ContractsTypes.Livery} */ n, /** @type {THREE.IUniform} */ o, r, a) {
  let t = {
      gold: new Color(n.trim),
      bronze: new Color(n.trim).multiplyScalar(0.42),
      gilt: new Color(n.trim).multiplyScalar(1.65),
      hide: new Color(5711897),
      jade: new Color(756308),
      nebula: new Color(7878108),
      midnight: new Color(2438235),
      amethyst: new Color(6897085),
      scarlet: new Color(12063029),
      iron: new Color(4673641),
      silver: new Color(8951726),
      steel: new Color(11255e3).lerp(new Color(n.metal), 0.22),
      blade: new Color(15857407),
      pearl: new Color(15529727),
      ebony: new Color(2106681),
      silk: new Color(n.cloth),
      opal: new Color(n.glow),
      ice: new Color(n.glow).multiplyScalar(0.48),
    },
    /** @type {number[]} */ e = [],
    /** @type {number[]} */ c = [],
    /** @type {number[]} */ i = [],
    /** @type {number[]} */ s = []
  function l(/** @type {string} */ p, /** @type {THREE.BufferGeometry} */ geometry) {
    let { position, normal } = geometry.attributes,
      g = geometry.index,
      w = t[/** @type {keyof typeof t} */ (p)],
      y = p === 'steel' || p === 'blade',
      x =
        {
          opal: 0.9,
          ice: 0.58,
          jade: 0.26,
          nebula: 0.31,
        }[p] ?? 0,
      b = g?.count ?? position.count
    for (let index = 0; index < b; index++) {
      let v = g ? g.getX(index) : index
      ;(e.push(position.getX(v), position.getY(v), position.getZ(v)), c.push(normal.getX(v), normal.getY(v), normal.getZ(v)))
      let k = y ? Math.abs(normal.getY(v)) : 0,
        z = y ? 1.25 + 1.65 * k : 1
      ;(i.push(w.r * z, w.g * z, w.b * z), s.push(x))
    }
    geometry.dispose()
  }
  a(l)
  let bufferGeometry = new BufferGeometry()
  ;(bufferGeometry.setAttribute('position', new Z(e, 3)),
    bufferGeometry.setAttribute('normal', new Z(c, 3)),
    bufferGeometry.setAttribute('color', new Z(i, 3)),
    bufferGeometry.setAttribute('enamel', new Z(s, 1)))
  let mesh = new Mesh(bufferGeometry, Ns(o, n.glow, r))
  return ((mesh.castShadow = mesh.receiveShadow = !0), new Group().add(mesh))
}
var Es = new fe(),
  Ut = [-1, 1]
function Ls(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  return (/** @type {string} */ o, /** @type {number} */ r, /** @type {number} */ a, /** @type {number} */ t, /** @type {number} */ e, /** @type {number} */ c, /** @type {number} */ i, /** @type {number} */ s) => {
    let l = Es.clone()
      .scale(c, Math.hypot(t - r, e - a) / 2, s)
      .rotateZ(Math.atan2(r - t, e - a))
      .translate((r + t) / 2, (a + e) / 2, i)
    n(o, l)
  }
}
function Os(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem, binding } = st(n),
    t = Ls(n),
    e = [
      [0, 0.504],
      [0.144, 0.374],
      [0.337, 0.383],
      [0.36, 0.204],
      [0.326, 0.021],
      [0.257, -0.197],
      [0.149, -0.365],
      [0, -0.53],
    ],
    c = e.concat(
      e
        .slice(1, -1)
        .reverse()
        .map(([s, l]) => [-s, l]),
    )
  function i(/** @type {string} */ s, /** @type {number} */ l, /** @type {number} */ depth, /** @type {number} */ u) {
    let p = new ce(c.map(([h, d]) => new Vector2(l * h, l * d)))
    n(
      s,
      new le(p, {
        depth,
        bevelSize: u,
        bevelThickness: u,
        bevelSegments: 1,
      }).translate(0, 0, -depth / 2),
    )
  }
  ;(binding(-0.16, 0.08, -0.1, -0.134),
    i('gold', 1, 0.048, 0.009),
    i('ebony', 0.951, 0.073, 0.005),
    i('gold', 0.918, 0.078, 0.003),
    i('silk', 0.893, 0.087, 0.003))
  for (let s of Ut)
    (gem('gold', -0.1, -0.04 + s * 0.109, -0.09, 0.043, 0.037, 0.076),
      ribbon('crown', [
        [s * 0.122, -0.347, 0.003, 0.003, 0.049],
        [s * 0.286, -0.075, 0.018, 0.015, 0.054],
        [s * 0.339, 0.173, 0.024, 0.014, 0.056],
        [s * 0.339, 0.382, 0.018, 0.012, 0.052],
        [s * 0.397, 0.456, 0.001, 0.001, 0.05],
      ]),
      gem('ice', s * 0.301, 0.33, 0.05, 0.016, 0.036, 0.014))
  ;(gem('gold', 0, 0.014, 0.049, 0.075, 0.449, 0.048),
    gem('ebony', 0, 0.014, 0.09, 0.113, 0.181, 0.065),
    gem('gold', 0, 0.014, 0.132, 0.065, 0.11, 0.034))
  for (let s of [0.158, 0.304]) n('gold', new kt(s, 0.004, 4, 36).translate(0, 0.014, 0.051))
  for (let index = 0; index < 24; index++) {
    let angle = (Math.PI * index) / 12,
      sine = Math.sin(angle),
      cosine = Math.cos(angle),
      p = index % 2 ? 0.188 : 0.23
    ;(t(index % 2 ? 'opal' : 'gold', sine * 0.131, 0.014 + cosine * 0.131, sine * p, 0.014 + cosine * p, 0.012, 0.074, 0.009),
      t('gold', sine * 0.218, cosine * 0.218, sine * 0.26, cosine * 0.26, 0.009, -0.052, 0.007))
  }
  for (let s of Ut) {
    for (let index2 = 0; index2 < 5; index2++) {
      let f = s * (0.315 - index2 * 0.023),
        u = 0.377 - index2 * 0.098
      ;(t('gold', s * 0.075, 0.035 - index2 * 0.055, f, u, 0.033, 0.068, 0.016),
        t('silk', s * 0.113, 0.055 - index2 * 0.061, f * 0.98, u - 0.018, 0.019, 0.078, 0.01))
    }
    ;(t('gold', 0.04 * s, 0.086, s * 0.074, 0.327, 0.018, 0.079, 0.014),
      t('gold', 0.058 * s, -0.138, s * 0.126, -0.278, 0.021, 0.055, 0.016))
  }
  ;(t('opal', 0, -0.385, 0, -0.152, 0.015, 0.089, 0.012),
    n('gold', new kt(0.065, 0.009, 5, 16).scale(1, 1.52, 1).translate(0, 0.014, 0.142)))
  for (let index3 = 0; index3 < 8; index3++) {
    let angle2 = (Math.PI * index3) / 4,
      cosine2 = Math.cos(angle2),
      sine2 = Math.sin(angle2)
    t('gold', 0.046 * cosine2, 0.014 + 0.062 * sine2, 0.108 * cosine2, 0.014 + 0.148 * sine2, 0.013, 0.133, 0.013)
  }
  ;(t('silk', 0, -0.061, 0, 0.089, 0.039, 0.158, 0.047), t('opal', 0, -0.023, 0, 0.051, 0.017, 0.194, 0.018))
}
function Ds(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem, hoop, binding } = st(n, !0)
  binding(-0.13, 0.13, 0, 0, 0.014)
  for (let e of Ut) {
    let c = (/** @type {keyof typeof Ps} */ i, /** @type {[number,number,number,number][]} */ s) =>
      ribbon(
        i,
        s.map(([l, f, u, p]) => [l, e * f, u, p]),
      )
    ;(c('aurora', [
      [0, 0.085, 0.011, 0.013],
      [0.024, 0.171, 0.045, 0.03],
      [0.049, 0.255, 0.059, 0.033],
      [0.042, 0.354, 0.036, 0.023],
      [-0.046, 0.503, 0.04, 0.021],
      [-0.158, 0.648, 0.024, 0.019],
      [-0.213, 0.75, 0.032, 0.022],
      [-0.201, 0.835, 0.018, 0.014],
      [-0.135, 0.932, 0.001, 0.001],
    ]),
      c('plume', [
        [-0.004, 0.108, 0.01, 0.012],
        [-0.042, 0.213, 0.029, 0.021],
        [-0.037, 0.324, 0.02, 0.016],
        [-0.066, 0.469, 0.013, 0.011],
        [-0.164, 0.675, 0.002, 0.002],
      ]))
    for (let index = 0; index < 4; index++) {
      let s = 0.045 - 0.037 * index,
        l = 0.161 + 0.086 * index,
        f = 0.189 - 0.02 * index
      c(index % 2 ? 'quill' : 'plume', [
        [s, l, 0.018, 0.012],
        [s + f * 0.58, l + 0.062, 0.037, 0.024],
        [s + f * 0.88, l + 0.147, 0.023, 0.017],
        [s + f, l + 0.246, 0.001, 0.001],
      ])
    }
    ;(c('quill', [
      [-0.16, 0.645, 0.019, 0.015],
      [-0.268, 0.757, 0.021, 0.016],
      [-0.294, 0.829, 0.001, 0.001],
    ]),
      hoop(0.035, e * 0.242, 0, 0.066, 0.007, 1.23),
      gem('gold', 0.035, e * 0.242, 0, 0.047, 0.099, 0.042),
      gem('opal', 0.035, e * 0.242, 0, 0.034, 0.078, 0.062),
      gem('gold', -0.213, e * 0.75, 0, 0.046, 0.049, 0.031),
      gem('ice', -0.213, e * 0.75, 0, 0.028, 0.04, 0.04))
  }
}
function Us(/** @type {ContractsTypes.AccessoryBuilder} */ n, /** @type {string} */ o, /** @type {string} */ r) {
  let { ribbon, gem, hoop, binding } = st(n),
    i = o === 'dual-swords',
    s = i ? 0.79 : o === 'gun-sword' ? 1 : 0.72,
    l = r === 'left' ? -1 : 1,
    f = i ? 0.078 * l : 0,
    u = i ? 0.81 : 1
  ;(binding(-0.203, 0.077),
    ribbon('aurora', [
      [0, 0.03, 0.012, 0.012],
      [0, 0.12, 0.066, 0.035],
      [0, 0.21, 0.052, 0.028],
      [f * 0.61, 0.09 + s * 0.44, u * 0.055, 0.021],
      [f * 0.7, 0.09 + s * 0.64, u * 0.05, 0.019],
      [f * 0.47, 0.09 + s * 0.85, u * 0.033, 0.014],
      [0, 0.09 + s, 0.001, 0.001],
    ]))
  for (let p of Ut) {
    let h = i && p !== l,
      d = h ? -0.16 : i ? 0.29 : 0.209
    ;(ribbon(i ? 'quill' : 'plume', [
      [0, 0.107, 0.027, 0.036],
      [p * 0.083, 0.088, 0.039, 0.028],
      [p * 0.141, 0.113 + (h ? -0.074 : 0), 0.024, 0.024],
      [p * 0.205, d, 0.001, 0.001],
    ]),
      ribbon('crown', [
        [0, 0.082, 0.019, 0.028],
        [p * 0.067, 0.139, 0.027, 0.023],
        [p * 0.096, 0.201, 0.02, 0.017],
        [p * 0.087, 0.29, 0.001, 0.001],
      ]),
      gem('gold', 0, 0.21, 0.028 * p, 0.023, 0.074, 0.012),
      gem('ice', 0, 0.19, 0.04 * p, 0.01, 0.042, 0.008),
      hoop(0, 0.106, 0.039 * p, 0.046, 0.006, 1.19))
  }
  ;(n(
    'gold',
    new xt(0.06, 0.06, 0.074, 8)
      .rotateX(Math.PI / 2)
      .scale(1, 1.16, 1)
      .translate(0, 0.106, 0),
  ),
    n(
      'ebony',
      new xt(0.041, 0.041, 0.086, 8)
        .rotateX(Math.PI / 2)
        .scale(1, 1.27, 1)
        .translate(0, 0.106, 0),
    ))
  for (let p of Ut)
    (gem('gold', 0, 0.106, 0.044 * p, 0.034, 0.048, 0.015), gem('opal', 0, 0.106, 0.053 * p, 0.023, 0.035, 0.016))
  ;(gem('gold', 0, -0.209, 0, 0.034, 0.061, 0.034), gem('ice', 0, -0.223, 0, 0.019, 0.046, 0.039))
}
function Gs(/** @type {ContractsTypes.AccessoryBuilder} */ n) {
  let { ribbon, gem, hoop, binding } = st(n, !0)
  ;(binding(-0.125, 0.037),
    ribbon('aurora', [
      [-0.096, 0.13, 0.001, 0.001],
      [-0.041, 0.095, 0.041, 0.032],
      [0.058, 0.096, 0.07, 0.043],
      [0.235, 0.107, 0.043, 0.034],
      [0.325, 0.084, 0.042, 0.027],
      [0.468, 0.084, 0.001, 0.001],
    ]))
  for (let index = 0; index < 3; index++) {
    let c = 0.055 + 0.064 * index
    ribbon(index === 2 ? 'quill' : 'plume', [
      [c, 0.112, 0.024, 0.022],
      [c - 0.026, 0.167, 0.038, 0.034],
      [c - 0.079, 0.198, 0.021, 0.02],
      [c - 0.147, 0.267 - index * 0.038, 0.001, 0.001],
    ])
  }
  ribbon('crown', [
    [0.046, 0.07, 0.013, 0.017],
    [0.158, 0.043, 0.02, 0.025],
    [0.283, 0.041, 0.017, 0.013],
    [0.433, 0.008, 0.001, 0.001],
  ])
  for (let e of Ut)
    (hoop(0.07, 0.115, e * 0.037, 0.055, 0.006),
      gem('opal', 0.07, 0.115, e * 0.048, 0.022, 0.042, 0.016),
      gem('ice', 0.235, 0.106, e * 0.03, 0.008, 0.116, 0.009, 1.67))
}
/** @type {(weapon: ContractsTypes.Weapon, hand: 'left' | 'right', clock: { value: number }) => import('three').Group | undefined} */
function Qo(n, o, r) {
  let a = he[n]
  if (!a || n === 'gunner' || n === 'nodachi' || n === 'fists') return
  let shield = n === 'sword-shield' && o === 'left',
    e = Uo[/** @type {keyof typeof Uo} */ (n)],
    c = Go(
      a,
      r,
      {
        shield,
        engraved: !e,
      },
      (i) => {
        n === 'bow'
          ? Ds(i)
          : shield
            ? Os(i)
            : n === 'gun-sword' && o === 'left'
              ? Gs(i)
              : n === 'dual-swords' || n === 'gun-sword' || n === 'sword-shield'
                ? Us(i, n, o)
                : e(i)
      },
    )
  return (
    o === 'right' && n === 'sword-shield' && (c.rotation.y = -Math.PI / 2),
    o === 'right' && n === 'gun-sword' && (c.rotation.y = Math.PI / 2),
    c
  )
}

export { Qo }
