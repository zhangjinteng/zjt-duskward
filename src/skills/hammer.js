/** @import {HammerBrush, Victim} from "../effects/contracts.ts" */
/** @import * as Sk from "./combat.ts" */
/** @import * as Wm from "./weapon-motions/contracts.ts" */
// 招式数据把位移采样与连段、保护和命中条件配对。调整动作曲线时同时检查打击时刻与落地位置。
import { a as m1, b as g1, c as _1, e as M1 } from '../effects/hammer.js'
import {
  $ as x1,
  D,
  G as Z1,
  J as Q1,
  Y as y1,
  Z as v1,
  ba as S1,
  da as H1,
  fa as L1,
  u as w1,
  v as k1,
  x as b1,
} from './weapon-motions.js'
import { n as h1, o as f1 } from './attack-preview.js'
import { M as d1, d as W, e as v } from '../effects/brush-strokes.js'
import { clamp, smoothStep01 } from '../combat/unit.js'
import { skillLabel } from './labels.js'
import { clamp as clampRef, lerp, angleDelta, smoothStep } from '../animation/idle.ts'
import { chargeRating } from '../config/rules.js'
var r1 = [
  0, 0, 0, 0, 0, 0, 0, 0, 0.4349, 0.8795, 1.3185, 1.744, 2.1488, 2.535, 2.8656, 3.0963, 3.2509, 3.3657,
  3.4498, 3.4825, 3.4803, 3.475, 3.4681, 3.4612, 3.4559, 3.4538, 3.6682, 4.1401, 4.612, 4.8264, 4.7957,
  4.7189, 4.619, 4.5188, 4.44, 4.3787, 4.3199, 4.2484, 4.1493, 4.0075, 3.8079, 3.4596, 2.9598, 2.4248, 1.9715,
  1.7162, 1.6771, 1.5463, 0.675, 0,
]
/** @param {number} e */
function $1(e) {
  let o = e * 30,
    r = Math.floor(o)
  return r < 0 || r + 1 >= r1.length ? 0 : lerp(r1[r], r1[r + 1], o - r)
}
var G = /** @param {number} e */ (e) => e / 60,
  d = /** @param {string} e @param {number} o @param {number} r */ (e, o, r, blend = 0) => ({
    source: 'hammer_ue5_' + e,
    from: o,
    to: r,
    blend,
  }),
  /** @type {(prefix: string, variant: number, from: number, to: number, blend?: number) => Sk.CutFrames} */
  Q = (e, o, ...r) => d('combo_attack_' + e + '_0' + o, ...r)
/** @param {string} e @param {Sk.CutFrames[]} cuts @param {Sk.HammerCues} [cues] @returns {Sk.HammerTimeline} */
function S(
  e,
  cuts,
  { taps, contacts, pauses, strikes, hold, blocks, victim, flight, floorHit } = {},
) {
  let n = 0
  for (let cut of cuts) ((cut.start = n - cut.blend), (n = cut.start + cut.to - cut.from))
  return {
    key: e,
    cuts,
    victim,
    flight,
    seconds: G(n),
    hits: (taps ?? [/** @type {number} */ (/** @type {number[]} */ (strikes).at(-1))]).map(G),
    ...(floorHit && {
      floorHit: G(floorHit),
    }),
    ...(hold && {
      charge: G(hold),
    }),
    ...(contacts && {
      contacts: contacts.map(G),
    }),
    ...(pauses && {
      pauses: pauses.map(G),
    }),
    ...(strikes && {
      impactTimes: strikes.map(G),
    }),
    ...(blocks && {
      blockTimes: blocks.map(G),
    }),
  }
}
/** @param {Sk.CutFrames} e @param {number} contact @param {number} trim */
function I(e, contact, trim, stride = 1) {
  return {
    ...e,
    to: e.to - trim,
    contact,
    trim,
    stride,
  }
}
var w2 = S(
  'chain',
  [
    I(Q('04', 1, 16, 65), 22, 4),
    I(Q('02', 2, 0, 48, 19), 56, 4),
    I(Q('05', 4, 0, 82, 12), 115, 6, 0.66),
    Q('05', 4, 121, 177, 11),
  ],
  {
    taps: [22, 56, 115],
    pauses: [32, 60],
  },
)
var k2 = S(
  'world',
  [
    d('ultimate_attack_start', 0, 30),
    I(d('ultimate_attack_loop', 0, 31), 40, 4),
    I(Q('02', 2, 2, 49, 14), 71, 4),
    I(d('attack_up_floor_to_air_02', 3, 51, 11), 98, 2),
    I(d('ultimate_attack_air_end', 0, 41, 11), 124, 4),
    I(Q('air', 4, 9, 85, 14), 181, 4, 0.71),
    I(d('attack_air_to_floor_02_end', 0, 46, 11), 214, 4),
    d('attack_air_to_floor_02_end', 55, 112, 11),
  ],
  {
    hold: 30,
    strikes: [40, 71, 98, 124, 181, 214],
    flight: [
      [92, 0],
      [98, 0.32],
      [111, 2.35],
      [124, 2.91],
      [138, 3.16],
      [153, 3.71],
      [169, 4.1],
      [181, 3.56],
      [192, 3.84],
      [198, 3.95],
      [206, 2.87],
      [212, 0.49],
      [214, 0],
    ],
  },
)
var T1 = [
  S('chain', [Q('04', 1, 12, 73), Q('02', 2, 0, 77, 21), Q('01', 3, 0, 123, 24)], {
    taps: [28, 72, 126],
    pauses: [42, 92],
  }),
  S('crush', [Q('03', 1, 0, 81), Q('03', 2, 0, 66, 12), Q('05', 2, 85, 132, 16), Q('05', 4, 1, 184, 28)], {
    taps: [44, 118, 134, 194],
    pauses: [64, 126, 157],
    floorHit: 199,
  }),
  S(
    'launch',
    [
      d('attack_up_floor_to_air_02', 0, 80),
      d('attack_air_to_floor_02_start', 0, 20, 12),
      d('attack_air_to_floor_02_loop', 0, 20),
      d('attack_air_to_floor_02_end', 0, 116),
    ],
    {
      taps: [27, 130],
      pauses: [68],
      flight: [
        [25, 0],
        [32, 1.33],
        [44, 3.07],
        [55, 3.82],
        [64, 4.02],
        [73, 3.78],
        [83, 3.48],
        [93, 3.15],
        [114, 1.22],
        [125, 0.37],
        [130, 0],
      ],
    },
  ),
  S('pursuit', [d('run_attack_01', 0, 59), Q('04', 3, 0, 123, 14)], {
    strikes: [34, 69],
  }),
  S(
    'guard',
    [
      d('block_start', 0, 40),
      d('block_hit', 0, 39),
      d('block_hit', 0, 48, 4),
      d('parry_counter_attack_l', 0, 180, 17),
    ],
    {
      hold: 104,
      blocks: [41, 76],
      strikes: [41, 76, 138, 179],
    },
  ),
  S('parry', [d('block_start', 6, 34), d('parry_r', 0, 38, 4), d('parry_counter_attack_r', 0, 173, 26)], {
    blocks: [26],
    strikes: [26, 65, 99],
  }),
  S('spin', [d('skill_03', 0, 94), d('ultimate_attack_end', 0, 163, 14)], {
    hold: 48,
    strikes: [78, 96, 128, 174],
  }),
  S('quake', [d('skill_01_start', 0, 75), d('skill_01_loop_2', 21, 103), d('skill_01_end', 0, 62)], {
    hold: 75,
    strikes: [60, 113],
  }),
  S('break', [d('skill_02_start', 0, 72), d('skill_02_attack_loop', 0, 60), d('skill_02_end', 0, 119)], {
    taps: [72, 132],
    pauses: [73],
  }),
  S('skybreak', [d('skill_03_air', 8, 119), Q('air_wave', 1, 2, 96, 17)], {
    strikes: [70, 122],
    flight: [
      [0, 1.36],
      [36, 1.2],
      [63, 1.3],
      [95, 1.94],
      [129, 1.32],
      [188, 0.91],
    ],
  }),
  S('throw', [d('skill_04_start', 0, 226)], {
    strikes: [29, 136],
  }),
  S('surge', [d('skill_05_start', 0, 28), d('skill_05_loop', 0, 28), d('skill_05_attack', 0, 189)], {
    hold: 53,
    strikes: [66, 91, 114, 144],
  }),
  S('wave', [Q('wave', 1, 0, 78), Q('wave', 4, 0, 60, 21), Q('wave', 3, 0, 126, 23)], {
    taps: [30, 84, 124],
    contacts: [45, 99, 143],
    pauses: [56, 107],
  }),
  S('air', [Q('air', 1, 11, 70), Q('air', 3, 5, 55, 17), Q('air', 4, 0, 114, 18)], {
    taps: [32, 66, 133],
    pauses: [44, 90],
    flight: [
      [0, 1.05],
      [78, 1.29],
      [117, 1.64],
      [188, 0.74],
    ],
  }),
  S(
    'plunge',
    [
      d('attack_air_to_floor_03_start', 0, 20),
      d('attack_air_to_floor_03_loop', 0, 20),
      d('attack_air_to_floor_03_end', 0, 157),
    ],
    {
      hold: 34,
      strikes: [53, 94],
      flight: [
        [0, 3],
        [18, 3.35],
        [34, 3.1],
        [42, 2.1],
        [46, 1.14],
        [53, 0],
      ],
    },
  ),
  S('execute', [d('execution_03', 0, 165)], {
    strikes: [19, 65],
    victim: 'hammer_ue5_target_03',
  }),
  S(
    'world',
    [
      d('ultimate_attack_start', 0, 30),
      d('ultimate_attack_loop', 0, 75),
      d('ultimate_attack_end', 0, 107),
      Q('05', 4, 0, 188, 16),
    ],
    {
      hold: 30,
      strikes: [43, 78, 121, 153, 199, 256],
    },
  ),
  S(
    'comet',
    [
      d('ultimate_attack_air_start', 0, 30),
      d('ultimate_attack_air_end', 0, 77),
      Q('air', 3, 3, 65, 20),
      d('attack_air_to_floor_01_start', 0, 20, 11),
      d('attack_air_to_floor_01_loop', 0, 20),
      d('attack_air_to_floor_01_end', 0, 106),
    ],
    {
      taps: [46, 78, 113, 187],
      pauses: [61, 93, 151],
      flight: [
        [0, 1.28],
        [72, 1.67],
        [111, 1.85],
        [147, 3.65],
        [161, 3.87],
        [181, 1.03],
        [188, 0],
      ],
    },
  ),
]
/** @param {Sk.HeightCurve | undefined} e @param {number} o @param {number} r */
function A1(e, o, r) {
  if (!e || o < e[0][0]) return r
  let a = e.findIndex(([k]) => k > o)
  if (a < 0) return /** @type {Sk.HeightCurve[number]} */ (e.at(-1))[1]
  let [i, from] = e[a - 1],
    [h, to] = e[a],
    [u, w] = e[a - 2] ?? e[a - 1],
    [s, n] = e[a + 1] ?? e[a],
    c = h - i,
    progress = (o - i) / c,
    _ = !from || (from - w) * (to - from) < 0 ? 0 : (to - w) / (h - u),
    M = !to || (n - to) * (to - from) < 0 ? 0 : (n - from) / (s - i)
  return lerp(from, to, smoothStep(progress)) + c * progress * (1 - progress) * ((1 - progress) * _ - progress * M)
}
/** @param {Wm.Track} e @param {Sk.HammerView} o */
function I1(e, o) {
  let { key, seconds, view, beats } = o,
    h = 1 / 30,
    p = Math.ceil(seconds / h),
    float32Array = new Float32Array((p + 1) * 2),
    w = Array.from(
      {
        length: p + 1,
      },
      (c, f) => e.sample(Math.min(seconds, f * h)).root,
    )
  for (let index = 0; index <= p; index++) {
    let f = 0,
      _ = 0,
      M = 0
    for (let index2 = -10; index2 <= 10; index2++) {
      let position = w[clampRef(index + index2, 0, p)],
        b = (1 - (index2 / 11) ** 2) ** 2
      ;((f += position.y * b), (_ += position.z * b), (M += b))
    }
    ;((float32Array[index * 2] = f / M), (float32Array[index * 2 + 1] = _ / M))
  }
  let s = {
      center: {
        x: 0,
        y: 0,
        z: 0,
      },
      distance: 0,
    },
    n = /** @type {number} */ (beats.at(-1))
  return /** @param {number} c @param {Wm.Preview} f */ (c, f) => {
    let _ = c / h,
      M = Math.min(Math.floor(_), p - 1) * 2,
      k = lerp(float32Array[M], float32Array[M + 2], _ - M * 0.5),
      y = lerp(float32Array[M + 1], float32Array[M + 3], _ - M * 0.5),
      b = 0,
      lead = view.lead,
      distance = view.distance,
      q = v(c, n - 0.56, n + 0.19, n + 0.54, n + 1.34)
    switch (((lead += q * o.push * 0.28), key)) {
      case 'chain':
        if (o.stylized) {
          let x = v(c, beats[1], n - 0.57, n - 0.23, n + 0.15),
            V = v(c, n - 0.56, n - 0.18, n - 0.11, n + 0.09)
          ;((b = 0.24 * x + 0.61 * V), (lead += 0.34 * x - 0.73 * V), (distance += 0.14 * x - 0.11 + 0.11 * V))
        }
        break
      case 'throw': {
        let x = v(c, 0.16, 0.83, 1.29, 1.99)
        ;((b = x * 1.61), (lead += x * 0.83), (distance += x * 0.48))
        break
      }
      case 'wave':
        lead += 0.34 * W(c, 0.18, n)
        break
      case 'surge': {
        let x = v(c, 1.02, 1.81, 2.13, 2.79)
        ;((b = 1.79 * x), (distance += 0.2 * x))
        break
      }
      case 'crush': {
        let x = v(c, 2.38, 2.99, 3.2, 3.83)
        ;((b = 1.05 * x), (distance += 0.12 * x))
        break
      }
      case 'launch':
        b = 0.31 * v(c, 0.22, 0.73, 1.02, 1.86)
        break
      case 'air':
        b = 0.4 * v(c, 0.76, 1.31, 1.52, 2.14)
        break
      case 'parry':
        lead -= 0.24 * v(c, 0.69, 1.18, 1.62, 2.26)
        break
      case 'comet':
        ;((lead += 0.58 * v(c, 1.1, 2.42, 2.76, 3.37)), (b -= 0.41 * v(c, 1.6, 2.43, 2.85, 3.45)))
        break
      case 'world':
        if (o.stylized) {
          let x = v(c, beats[2], beats[3], n - 0.33, n + 0.08),
            V = v(c, n - 0.56, n - 0.19, n, n + 0.54),
            E = v(c, beats[2], beats[2] + 0.185, beats[2] + 0.25, beats[3] + 0.09)
          b = -0.42 + 1.49 * x + 0.66 * E
          let t1 = v(c, n - 0.57, n - 0.34, n - 0.19, n - 0.018)
          ;((lead += 0.47 * x - 0.97 * t1), (distance = 0.86 + 0.13 * x + 0.19 * V + 0.12 * E))
          break
        }
        ;((b = 0.58 * v(c, 0, 0.92, 3.45, 4.35) + 0.46 * v(c, 3.41, 4.02, 4.14, 4.53)),
          (lead += 0.9 * v(c, 2.7, 3.59, 3.78, 4.49)))
        break
    }
    return ((s.center.y = f.focusHeight(k) + b), (s.center.z = y + lead), (s.distance = distance), s)
  }
}
/** @param {Sk.HammerView} e */
function z1(e) {
  let { key, beats } = e,
    a = /** @type {number} */ (beats.at(-1)),
    l = !e.details.cooldown ? 0.65 : key === 'throw' ? -0.41 : key === 'wave' ? 0.45 : 0.25,
    h = {
      turn: 0,
      pitch: 0,
      zoom: 1,
    }
  return /** @param {number} p */ (p) => {
    let u = v(p, a - 0.76, a - 0.13, a + 0.03, a + 0.84),
      w = 0,
      s = 0
    for (let index = 0; index < beats.length; index++) {
      let beat = beats[index],
        f = p - beat
      if (f < 0 || f > 0.42) continue
      let _ = e.hitStops[index] / 0.052,
        M = f / 0.054,
        k = _ * (M * M * Math.exp(2 - 2 * M) - 0.19 * v(f, 0.104, 0.184, 0.207, 0.42))
      ;((w += k * W(f, 0.42, 0.31)), (s += k * (index % 2 ? -1 : 1) * W(f, 0.42, 0.31)))
    }
    return (
      e.floorHit && (w += 0.65 * v(p, e.floorHit, e.floorHit + 0.045, e.floorHit + 0.057, e.floorHit + 0.21)),
      (h.turn = (W(p, 0, a + 1.05) - 0.5) * l - 0.014 * s),
      (h.pitch = 0.042 * u + 0.014 * w),
      (h.zoom = 1 - 0.053 * u + 0.023 * w),
      h
    )
  }
}
/** @param {number[] | Float32Array} e @param {number[] | Float32Array} o @param {number} r */
function F1(e, o, r) {
  let a = e.length,
    i = Math.ceil(0.24 / r),
    l = e.map((h, index) => Math.max(h, o[index]))
  for (let index = 0; index < a; index++) {
    let p = 0,
      u = 0
    for (let index2 = -i; index2 <= i; index2++) {
      let s = (1 - (index2 / (i + 1)) ** 2) ** 2
      ;((p += l[clampRef(index + index2, 0, a - 1)] * s), (u += s))
    }
    e[index] = (p / u) * 1.042
  }
}
var /** @type {Record<string, [string, string, number, number, string]>} */ X1 = {
    chain: [
      'Cross strike',
      '连招',
      5,
      3,
      'Sweep low, reverse the swing, then drive the hammer down. Tap again to continue.',
    ],
    crush: [
      'Crushing blows',
      'Heavy combo',
      12,
      5,
      'Strike twice, catch the rebound with a short uppercut and finish with a leaping slam.',
    ],
    launch: [
      'Rise and fall',
      'Launcher',
      11,
      4,
      'Lift the target on the first tap. Tap again to bring both of you back down.',
    ],
    pursuit: [
      'Shoulder rush',
      '突进',
      8,
      6,
      'Drive forward and swing through the opening with a second blow.',
    ],
    guard: [
      'Brace',
      '防御',
      9,
      3,
      'Hold to brace for two blows. Release to swing back through the attackers.',
    ],
    parry: [
      'Turn aside',
      '反击',
      7,
      3,
      'Catch an incoming strike and use the turn to land a double counter.',
    ],
    spin: [
      'Spinning rush',
      'Sweep',
      14,
      6,
      'Hold to wind up, then release into a moving spin. Each pass hits nearby targets.',
    ],
    quake: [
      'Aftershock',
      'Area control',
      13,
      5,
      'Plant the hammer and hold the pressure underfoot. Release to rupture the floor again.',
    ],
    break: [
      'Double vault',
      'Rebound',
      15,
      9,
      'Flip into a slam. Tap again to spring off the crater and land a second time.',
    ],
    skybreak: [
      'Air sweep',
      'Air attack',
      8,
      4,
      'Sweep around a target in midair, then turn back through it.',
    ],
    throw: [
      'Toss and catch',
      'Pursuit',
      14,
      9,
      'Throw the hammer overhead. Sprint under it, catch it in the air and slam down.',
    ],
    surge: [
      'Rising current',
      'Aerial launch',
      12,
      5,
      'Hold to build a current. Release to spin upward and drive the last blow into the ground.',
    ],
    wave: [
      'Splitting wave',
      'Ranged combo',
      11,
      8,
      'Send three waves across the ground. Each tap casts the next wave.',
    ],
    air: [
      'Air juggle',
      'Air combo',
      9,
      4,
      'Keep the opponent airborne with two swings, then spike them into the floor.',
    ],
    plunge: [
      'Vertical drop',
      'Air charge',
      10,
      4,
      'Hold above the target to gather force. Release to crash down and throw up shards.',
    ],
    execute: [
      'Finishing blow',
      'Finisher',
      18,
      5,
      'Kick the target off balance, vault after them and land the hammer as they fall.',
    ],
    world: [
      'Eclipse',
      'Ground ultimate',
      0,
      7,
      'Hold to draw in debris. Release through five sweeping blows and collapse the field with the sixth.',
    ],
    comet: [
      'Comet fall',
      'Air ultimate',
      0,
      8,
      'Chain three hits in the air. The fourth tap brings the suspended shards down with you.',
    ],
  },
  /** @type {Record<string, string>} */
  a1 = {},
  /** @type {Record<string, Wm.Description>} */
  J = {}
for (let [e, [o, role, cooldown, range, description]] of Object.entries(X1))
  ((a1[e] = o),
    (J['hammer_lab_' + e] = {
      role,
      cooldown,
      range,
      description,
    }))
var N = ['#110921', '#741b21', '#ff6511', '#ffe36a'],
  s1 = ['#0d0922', '#721737', '#ff3a27', '#ffaf39'],
  q1 = ['#130b2e', '#7a3043', '#ffa410', '#ffff99'],
  X = ['#080b29', '#21348f', '#109dfb', '#7affff'],
  n1 = ['#030b24', '#064279', '#03d1e7', '#c4fffb'],
  G1 = ['#080622', '#441380', '#9252ff', '#ffbef3'],
  H = '#070c24',
  g = '#fffde4'
/** @param {readonly string[]} palette @param {number} i @param {number} l */
function Y1([e, o, r, a], i, l) {
  return `
    <radialGradient id="bg" cx="${i / 256}" cy="${l / 256}" r=".7">
      <stop stop-color="${a}"/><stop offset=".22" stop-color="${r}"/>
      <stop offset=".54" stop-color="${o}"/><stop offset="1" stop-color="${e}"/>
    </radialGradient>
    <radialGradient id="halo">
      <stop stop-color="white"/><stop offset=".16" stop-color="${a}" stop-opacity=".96"/>
      <stop offset=".45" stop-color="${r}" stop-opacity=".68"/><stop offset="1" stop-color="${r}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fire" x2=".28" y2="1">
      <stop stop-color="white"/><stop offset=".31" stop-color="${a}"/>
      <stop offset=".63" stop-color="${r}"/><stop offset="1" stop-color="${o}"/>
    </linearGradient>
    <linearGradient id="gold" x2=".1" y2="1">
      <stop stop-color="#fff8ad"/><stop offset=".26" stop-color="#fffce4"/>
      <stop offset=".47" stop-color="#ffc33c"/><stop offset=".72" stop-color="#ab4112"/>
      <stop offset=".9" stop-color="#ff9c1c"/><stop offset="1" stop-color="#ffe676"/>
    </linearGradient>
    <linearGradient id="steel" x2=".16" y2="1">
      <stop stop-color="#579de2"/><stop offset=".26" stop-color="#e2ffff"/>
      <stop offset=".47" stop-color="#8daeda"/><stop offset=".65" stop-color="#263352"/>
      <stop offset=".91" stop-color="#344e7b"/><stop offset="1" stop-color="#95f2ff"/>
    </linearGradient>
    <linearGradient id="rock" x2=".32" y2="1">
      <stop stop-color="${r}"/><stop offset=".25" stop-color="${o}"/>
      <stop offset=".61" stop-color="${e}"/><stop offset="1" stop-color="${o}"/>
    </linearGradient>`
}
var i1 = /** @param {string} e */ (e) => (e.startsWith('#') || e === 'none' ? e : `url(#${e})`),
  /** @type {(fill: string, path: string, stroke?: string, width?: number) => string} */
  t = (e, o, r, a = 3) =>
    `<path fill="${i1(e)}" d="${o}"${r ? ` stroke="${i1(r)}" stroke-width="${a}"` : ''}/>`,
  c1 = /** @param {number} e @param {number} o @param {number} r @param {number} a @param {string} i */ (e, o, r, a, i) => `<g transform="translate(${e} ${o}) rotate(${a}) scale(${r})">${i}</g>`,
  z = /** @param {number} e @param {number} o @param {number} r @param {string} a */ (e, o, r, a) => `<circle cx="${e}" cy="${o}" r="${r}" fill="${i1(a)}"/>`,
  t2 = /** @param {number} e @param {number} o @param {number} r */ (e, o, r) => z(e, o, r, 'halo')
/** @param {number} e @param {number} o @param {number} r */
function m(e, o, r, a = 0) {
  return (
    t2(e, o, r) +
    c1(
      e,
      o,
      r / 60,
      a,
      t(g, 'M0-63 5-9 24-22 10-5 66 0 8 6 20 24 4 9 0 58-5 8-24 22-10 5-64 0-9-6-17-22-4-9Z'),
    )
  )
}
/** @param {number} e @param {number} o @param {number} r @param {number} a */
function L(e, o, r, a) {
  return c1(
    e,
    o,
    r,
    a,
    t(H, 'M-21-7-10-23 10-17 17-5 6 24-15 12Z', 'fire', 2) +
      t('rock', 'M-21-7-10-23 10-17 17-5-6-2 6 24-15 12Z') +
      t('fire', 'M-21-7-10-23 10-17-6-13Z'),
  )
}
/** @param {number} e @param {number} o @param {number} r @param {number} a */
function $(e, o, r, a) {
  return c1(
    e,
    o,
    r,
    a,
    t(H, 'M-10 0H10V142L16 154 0 182-16 154-10 142Z', '#ffc04f', 4) +
      t('steel', 'M-8 0H-2V151H-8ZM-13 152 0 142 13 152 0 181Z') +
      t('gold', 'M-13 31H13L10 53H-10ZM-11 83 11 76V88L-11 95ZM-11 134H11V144H-11Z') +
      t(
        H,
        'M-85-32-65-48-42-42-32-30-22-29 0-42 25-28 48-32 55-47 79-52 98-37 99 34 82 48 57 44 47 30 25 28 0 43-19 30-37 31-44 43-66 47-85 33Z',
        g,
        3,
      ) +
      t('steel', 'M-58-36Q-5-10 69-40V38Q-10 14-58 37Z') +
      t(
        'gold',
        'M-84-32-64-45-45-40-37-26-45 0-37 29-43 40-66 45-84 32ZM50-28 57-44 77-50 97-35 97 33 81 46 57 42 50 29 58 0Z',
      ) +
      t('rock', 'M-84-29-75-34-70-19-70 17-75 33-84 28ZM81-46 96-35 96 32 83 42 72 24 71-25Z') +
      t('#993912', 'M-64-26-53-36-50-14-57 4ZM-54 12-43 27-58 37ZM70 18 79 39 61 33Z') +
      t(g, 'M-70-31-61-43-46-40-58-36-64 17ZM53-29 58-43 76-47 65-39 65-7 60-22Z') +
      t(H, 'M-35-29-3-17 37-28 26 1 34 29 0 21-33 28-24 0Z') +
      t('gold', 'M-34-1 0-37 34-1 0 37Z', H, 4) +
      t('#112c66', 'M-26-1 0-26 26-1 0 26Z') +
      t('#57eeff', 'M-21-1 0-21 21-1 0 21Z') +
      t('#028cd9', 'M-21-1 0 0 0 21ZM0-21 21-1 0 0Z') +
      t('#fbffff', 'M-12-1 1-17 12-1 0 13Z'),
  )
}
/** @param {readonly string[]} e @param {number} o @param {number} r @param {...string} a */
function C(e, o, r, ...a) {
  let i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" stroke-linejoin="round">
    <defs>${Y1(e, o, r)}</defs>
    <rect width="256" height="256" fill="url(#bg)"/>
    <path fill="${e[3]}" opacity=".84" d="M10 54l17 12-5 2ZM8 11l8 9-7-2ZM232 16l-5 18-3-7ZM218 28l-4 7-3-5ZM254 69l-6 12-3-5ZM168 13l5-10-7 5ZM5 144l9-5v5ZM16 180l12-3-10 10ZM38 240l12-22-14 12ZM51 244l10-8-3 9ZM215 227l12 12-6 3ZM238 212l15 4-4-6Z"/>
    ${a.join('')}
  </svg>`
  return 'data:image/svg+xml,' + encodeURIComponent(i)
}
/** @type {Record<string, string>} */
var P1 = {
  hammer_lab_chain: C(
    N,
    137,
    143,
    t(
      'fire',
      'M-4 142Q55 10 248 11Q114 35 28 145L54 100ZM-9 202Q121 34 254 64Q156 64 43 186L71 143ZM18 262Q129 105 270 126Q136 163 46 261L78 209Z',
    ),
    t(
      g,
      'M13 113Q65 23 214 14Q100 28 13 113M0 185Q103 56 224 63Q100 70 0 185M22 254Q143 111 242 130Q125 137 22 254',
    ),
    $(166, 93, 0.88, 41),
    m(220, 142, 48, 25),
    m(96, 42, 22),
    m(118, 176, 25, 35),
  ),
  hammer_lab_crush: C(
    s1,
    121,
    145,
    t('fire', 'M-3 4 140 92 243 0 185 98 256 62 164 148 231 246 130 190 46 256 84 155 0 84 75 111Z'),
    t('#fe5936', 'M0 9 146 156 252 227 158 122 259 6 114 104 2 230 99 124Z'),
    $(66, 71, 0.71, -43),
    $(189, 65, 0.74, 46),
    t(g, 'M23 33 125 120 236 27 144 132 239 235 128 151 26 237 109 134Z'),
    m(127, 135, 93),
    m(25, 33, 26),
    m(233, 31, 35, 20),
    m(222, 221, 30),
    m(39, 224, 21),
  ),
  hammer_lab_launch: C(
    q1,
    132,
    84,
    t(
      'fire',
      'M30 260Q17 143 146 38L112 40 219 5 200 102 186 76Q79 112 42 255L52 188ZM90 259Q97 152 201 113Q122 177 128 222L116 214Z',
    ),
    t(g, 'M28 245Q26 111 218 5Q152 43 117 89L134 63Q50 142 28 245M103 240Q118 164 182 126Q112 195 103 240'),
    L(35, 88, 0.7, -22),
    L(72, 43, 0.35, 27),
    L(188, 173, 0.77, 40),
    $(154, 77, 0.78, -27),
    m(218, 39, 54, -21),
    t(H, 'M2 170 26 255 80 219 76 236 142 209 136 232 187 236 246 169 237 218 259 209 259 261H-3Z'),
  ),
  hammer_lab_pursuit: C(
    N,
    166,
    119,
    t(
      'fire',
      'M0 48 248 55 122 85 24 76 123 66ZM0 167 206 94 144 138 15 194 60 162ZM-8 242 248 122 85 224 109 198Z',
    ),
    t(g, 'M0 125 182 84 75 118ZM0 162 219 91 147 123ZM4 230 178 142 88 201 109 185Z'),
    t(
      '#ff8c24',
      'M18 2 158 23 128 24 240 36 125 43 151 34ZM0 143 34 127 15 142ZM0 218 136 148 66 198 87 178Z',
    ),
    $(56, 94, 0.68, -77),
    t(
      H,
      'M119 133 152 89 176 73 180 48 200 42 215 57 203 78 185 83 191 100 220 122 246 112 232 137 212 142 173 116 157 143 196 156 180 205 194 218 154 217 159 177 112 166 76 199 10 224 65 181Z',
      '#ffc459',
      4,
    ),
    t(
      'steel',
      'M178 61 185 50 201 46 212 54 193 53 186 69ZM118 146 149 95 179 83 174 96 159 100 143 129ZM148 150 186 160 164 199 169 170ZM48 205 110 162 76 191Z',
    ),
    t(H, 'M176 90 142 76 94 121 109 134 146 101 168 113Z', 'gold', 3),
    t('steel', 'M174 90 143 79 99 121 145 93Z'),
    t(g, 'M194 60 215 56 203 69Z'),
    m(206, 61, 28, -18),
  ),
  hammer_lab_guard: C(
    n1,
    129,
    91,
    t('fire', 'M-2 13 95 56 134 8 180 54 256 13 248 139 189 220 215 162 128 249 55 167 64 212 10 136Z'),
    t('gold', 'M128 10Q165 40 227 49Q227 184 128 246Q29 184 29 49Q90 40 128 10Z', g, 4),
    t(H, 'M128 26Q167 54 210 59Q209 171 128 229Q47 171 46 59Q94 51 128 26Z'),
    t('rock', 'M129 38Q171 62 200 66Q194 162 129 211ZM119 197Q60 146 58 76L119 122Z'),
    t(
      'fire',
      'M47 91 109 144 53 119ZM208 91 144 146 204 117ZM63 140 110 173 80 169ZM194 140 147 175 178 167Z',
    ),
    $(125, 88, 0.68, 0),
    m(128, 89, 54),
    m(219, 55, 27),
  ),
  hammer_lab_parry: C(
    X,
    82,
    112,
    t('fire', 'M182-6Q58 40 49 130Q60 217 251 235Q112 193 107 144L153 161 118 113 122 87Z'),
    t(g, 'M198-6Q43 96 217 215Q-15 128 198-6M167 234Q-9 194 61 70Q20 189 167 234'),
    t('gold', 'M-2 37 90 106 65 111 3 91 38 91ZM-3 175 71 115 55 152 0 199Z'),
    $(117, 94, 0.84, -47),
    m(71, 114, 83, -6),
    t(g, 'M27 40 80 105 144 21 100 107 223 128 94 122 110 192 75 135 12 199 61 120 2 104 62 99Z'),
    m(81, 112, 47, 30),
  ),
  hammer_lab_spin: C(
    q1,
    136,
    138,
    t(
      'fire',
      'M-20 185Q-5 37 180 9L105 44Q234 7 258 97Q212 42 120 89Q208 72 202 126Q186 91 89 126Q139 114 130 149Q103 117 11 179L54 121Z',
    ),
    t(g, 'M-2 156Q89 10 227 56Q77 39-2 156M18 184Q121 75 201 108Q121 98 18 184'),
    t('rock', 'M-6 189Q4 238 134 153L142 184Q218 167 256 87Q260 186 175 207L222 204Q38 281-6 189Z'),
    $(77, 146, 0.73, -118),
    t('gold', 'M-9 126Q5 243 237 104L216 134 268 76Q230 186 80 203Q190 197 228 175Q11 277-9 126Z'),
    t(g, 'M2 161Q68 233 260 93Q95 250 2 161M7 210Q103 262 245 165Q136 273 7 210'),
    m(55, 190, 50, -17),
    m(208, 136, 30, -27),
  ),
  hammer_lab_quake: C(
    N,
    129,
    162,
    t(
      'fire',
      'M-12 49 89 140 80 46 118 139 132 2 157 130 189 72 177 143 260 68 212 158 259 181 201 193 127 169 48 198 11 185 50 153Z',
    ),
    t(H, 'M-5 89 69 157 42 168 83 169 96 159 128 173 168 160 203 167 181 149 261 115V261H-5Z'),
    t(
      'rock',
      'M0 83 69 157 27 143 0 165ZM255 101 181 150 244 134 260 150ZM0 185 73 169 43 208 0 224ZM256 176 169 174 193 213 256 225ZM100 183 136 202 158 187 142 253 58 256Z',
    ),
    t(
      'fire',
      'M123 169 173 171 209 151 203 164 256 158 211 172 244 194 192 178 150 182 212 194 206 210 265 241 188 214 191 202 141 183 162 214 144 209 137 259 113 199 139 203 121 181 84 201 94 206 9 256 64 208 51 203 96 178 64 184 2 207 36 183 20 178 80 175 0 159Z',
    ),
    t(
      g,
      'M3 173Q45 121 234 146Q45 135 3 173M13 186Q156 207 253 168Q211 210 13 186M39 99 116 156 127 59 139 154 205 97 163 168 238 169 107 184 41 169 87 161Z',
    ),
    L(44, 83, 0.74, -47),
    L(196, 75, 0.64, 37),
    L(90, 45, 0.46, 72),
    L(158, 92, 0.32, 32),
    t(
      'gold',
      'M126 180 160 214 142 210 148 258 114 199 135 204ZM82 201 95 206 9 256 69 207 61 203ZM155 193 207 205 203 212 264 241 191 215 195 207Z',
    ),
    t(g, 'M30 147Q39 112 167 124Q56 126 30 147M0 181Q113 236 260 190Q166 241 0 181'),
    m(126, 167, 53),
    m(219, 144, 22),
  ),
  hammer_lab_break: C(
    s1,
    152,
    177,
    t('fire', 'M-6 0 160 150 17-4 108 48 127-5 194 124 214 37 240 140 177 202 46 128 97 123Z'),
    t(g, 'M7 24 136 109 166 155ZM121 7 190 116 208 162Z'),
    $(145, 123, 1.04, 144),
    t(H, 'M0 150 54 164 94 190 157 179 213 196 245 152 258 140V261H0Z'),
    t(
      'gold',
      'M8 80 116 176 90 113 153 171 143 141 177 173 234 103 215 171 260 158 202 202 173 192 247 253 165 213 172 248 137 202 57 233 101 197-4 190 92 182Z',
    ),
    t(
      g,
      'M57 133 152 175 135 155 189 185 230 136 206 188 249 174 211 203 162 193 141 205 125 190 39 190 128 183Z',
    ),
    L(30, 157, 0.63, -41),
    L(228, 94, 0.49, 68),
    m(173, 187, 78, 12),
  ),
  hammer_lab_skybreak: C(
    X,
    126,
    115,
    t(
      'fire',
      'M3 121 66 108 57 124 97 86 130 129 183 61 184 86 258 30 233 72 246 75 157 125 143 170 89 142 76 151ZM-6 160 31 181 62 173 94 190 147 181 214 134 265 140 176 209 229 190 156 226 64 215Z',
    ),
    t(
      g,
      'M0 109 37 124 49 114 80 126 112 76 79 141 52 122 42 132ZM195 89 241 83 219 93 235 104 195 98 155 146 137 142 173 119Z',
    ),
    $(117, 70, 0.76, -68),
    t('#1199ff', 'M133 83 35 172 105 158 49 253 207 115 151 122 178 93Z', '#9afaff', 7),
    t(g, 'M128 90 62 158 123 142 68 227 185 128 128 139 157 92Z'),
    t(
      H,
      'M-4 154Q19 158 24 184Q48 181 59 200Q24 188 10 221Q28 208 58 225L22 262H-3ZM260 136Q233 151 231 175Q210 168 199 186Q168 181 154 213Q123 208 109 231Q136 220 154 236Q175 199 206 214Q228 186 263 203Z',
    ),
    m(118, 101, 54, 16),
    m(184, 128, 31),
  ),
  hammer_lab_throw: C(
    n1,
    125,
    88,
    t(
      'fire',
      'M-3 8Q91 113 222 38L192 73 253 49 210 124 116 102 24 114 91 94Q22 87-3 8ZM-2 201Q95 244 178 128L205 152Q106 279-2 201',
    ),
    t(
      g,
      'M-2 31Q47 91 170 57Q52 109-2 31M-8 81Q87 101 187 83Q87 121-8 81M18 217Q122 250 219 118Q157 253 18 217',
    ),
    $(169, 89, 0.83, 47),
    t(
      'gold',
      'M159 51C255 18 269 139 180 187L202 177Q150 228 74 233L119 244 7 226 76 180 62 200Q165 195 211 129Q256 59 159 51Z',
    ),
    t(g, 'M160 50C265 16 270 139 154 192C245 127 259 43 160 50M59 201 35 221 128 208 77 208 121 192Z'),
    m(231, 99, 39),
    m(119, 77, 22),
  ),
  hammer_lab_surge: C(
    G1,
    127,
    118,
    t(
      'fire',
      'M13 158 0 67 76 117 70 42 116 70 128 1 142 66 184 33 183 104 252 65 239 156 210 196 128 240 50 194Z',
    ),
    t(
      H,
      'M-4 23 43 87 53 122 93 167 100 221 22 183 55 182 10 116ZM261 22 216 85 205 125 159 163 151 229 234 183 202 185 247 121Z',
    ),
    t(
      'gold',
      'M-4 38 47 119 61 129 49 100 103 169 108 229 57 181 96 202 21 119 47 137ZM260 38 209 119 195 129 207 100 153 169 148 229 199 181 160 202 235 119 209 137Z',
    ),
    $(121, 102, 0.94, 0),
    t('fire', 'M127 38 166 102 127 169 89 102Z', g, 3),
    t(H, 'M127 54 153 102 127 148 101 102Z'),
    t('#9affff', 'M127 68 145 102 127 132 109 102Z'),
    t(g, 'M128 10 134 91 222 102 132 108 127 240 121 108 30 102 122 96Z'),
    m(127, 102, 58, 45),
    m(36, 159, 23),
    m(217, 159, 24),
  ),
  hammer_lab_wave: C(
    N,
    95,
    142,
    t('rock', 'M-6 181 54 153 103 166 210 130 260 99V259H-6Z'),
    t(
      'fire',
      'M-10-3Q232 73 46 252Q112 125-10-3M75-2Q252 64 111 233Q181 116 75-2M154-4Q311 76 177 212Q247 104 154-4',
    ),
    t(g, 'M-7-6Q205 79 51 251Q174 83-7-6M70-6Q253 66 111 233Q219 77 70-6M140-7Q316 68 173 215Q288 76 140-7'),
    t(
      'gold',
      'M12 216 44 192 20 224 89 211 106 163 115 193 147 182 189 102 174 158 256 103 225 158 253 144 171 195 200 190 41 255 81 224 0 248Z',
    ),
    t(g, 'M0 240 174 179 250 133 177 190 74 225Z'),
    L(38, 162, 0.81, 70),
    L(164, 216, 0.5, 104),
    L(245, 184, 0.44, 67),
    m(97, 206, 50, -14),
    m(175, 182, 45, -20),
    m(230, 148, 37, -36),
  ),
  hammer_lab_air: C(
    X,
    118,
    124,
    t(
      'fire',
      'M23 191Q-2 24 211 29Q55 58 23 191M35 214Q97 163 114 78Q135 157 35 214M35 222Q231 190 228 16Q291 187 35 222',
    ),
    t(
      g,
      'M18 191Q-14 21 174 27Q-4 48 18 191M-3 179Q-9 93 25 79Q5 113-3 179M198 16Q190 126 91 187Q166 124 198 16M21 227Q244 217 237 43Q267 226 21 227',
    ),
    $(78, 74, 0.69, -43),
    t(
      H,
      'M108 117 121 109 138 121 143 116 135 99 145 82 165 86 168 104 157 116 184 115 211 137 179 132 191 152 157 136 142 157 115 166 82 193 37 198 70 179 87 166 84 143 110 146 96 135Z',
      '#dffcff',
      4,
    ),
    t(
      'steel',
      'M109 118 120 110 138 124 125 132ZM135 101 145 82 165 86 158 93 141 93ZM156 119 180 118 206 134 169 126ZM116 149 153 137 137 153 93 174Z',
    ),
    t('#7ffaff', 'M143 97 157 102 147 105Z'),
    m(48, 100, 31),
    m(199, 174, 45, -33),
  ),
  hammer_lab_plunge: C(
    n1,
    125,
    175,
    t('fire', 'M-4-6 106 99 62-4 130 64 184-5 154 112 257-2 187 194 124 255 63 197Z'),
    t(g, 'M4 31 91 151 48 123 119 236 32 105 65 126ZM251 31 165 151 208 123 135 236 224 105 191 126Z'),
    t(H, 'M22 10 123 117 224 12 189 104 179 87 153 167 126 203 86 148 68 85 66 107Z'),
    $(127, 141, 0.8, 180),
    t('gold', 'M6 111 92 160 66 159 126 207 190 159 163 160 250 111 201 171 216 167 126 246 40 168 55 171Z'),
    t(g, 'M28 131 87 168 125 209 194 157 228 134 189 174 126 225 60 166Z'),
    m(126, 217, 45),
  ),
  hammer_lab_execute: C(
    s1,
    131,
    114,
    t('fire', 'M3 0 97 70 82 20 125 60 183 8 163 76 260 14 205 140 130 250 52 146Z'),
    t(H, 'M21 71 95 107 142 107 236 64 205 125 203 183 153 210 130 243 103 215 51 183 49 127Z', 'gold', 5),
    t(
      'steel',
      'M30 81 102 122 82 141 48 121ZM227 77 156 122 172 142 206 118ZM49 125 100 159 104 209 62 177ZM203 125 158 159 152 209 196 175Z',
    ),
    t(
      'gold',
      'M56 131 107 155 89 161ZM201 131 149 155 168 160ZM77 109 129 75 178 110 130 142ZM101 161 125 171 122 221 109 203ZM151 161 133 171 134 219 145 201Z',
    ),
    $(120, 49, 0.71, 176),
    t('#f73315', 'M114 68 150 74 123 123 158 114 129 180 151 171 109 256 120 201 102 207 122 149 86 163Z'),
    t(g, 'M124 74 142 76 110 134 146 122 122 190 137 183 113 238 123 195 116 201 131 139 97 152Z'),
    m(128, 83, 66, 14),
    m(83, 144, 18, 18),
    m(172, 144, 18, -18),
  ),
  hammer_lab_world: C(
    G1,
    128,
    101,
    t(
      'fire',
      'M124 80 22 3 76 83 8 48 92 127 0 184 113 153 128 246 142 151 256 171 169 116 254 43 167 85 202-3Z',
    ),
    z(128, 100, 83, 'gold'),
    z(128, 100, 76, g),
    z(128, 100, 68, H),
    t('rock', 'M62 110A67 67 0 0 1 180 58Q82 20 62 110'),
    t(
      '#e59aff',
      'M57 116Q26 74 82 35Q65 35 36 63Q74 3 140 12Q91 8 60 48Q38 73 57 116M213 40Q197 9 158 19Q199 22 207 85Q241 164 174 183Q241 174 231 116Q233 141 201 152Q248 107 197 35Z',
    ),
    t(
      'gold',
      'M0 127Q16 162 135 103Q246 53 248 91Q228 74 146 123Q16 195 0 127M104 110Q135 92 208 75L137 112Z',
    ),
    t(g, 'M3 133Q32 173 150 108Q217 68 248 87Q239 76 188 102Q14 205 3 133'),
    t('gold', 'M-8 153 49 201 83 201 120 237 128 104 137 229 168 192 206 186 265 156V258H-8Z'),
    t(H, 'M-4 166 40 212 48 205 88 217 119 256H-4ZM260 158 223 211 210 207 177 218 138 258H260Z'),
    t('rock', 'M0 185 31 226 77 234 88 257 0 253ZM157 256 175 230 199 218 211 235 256 194 260 259Z'),
    L(56, 171, 0.96, 35),
    L(87, 194, 0.49, -49),
    L(180, 187, 0.78, 20),
    L(220, 142, 0.49, 38),
    t(g, 'M126 57 135 106 190 110 137 115 128 255 120 117 75 111 119 105Z'),
    t(
      '#ffac21',
      'M55 228 85 234 81 224 126 244 154 217 151 229 194 213 174 228 217 223 168 235 148 231 130 256 94 236 79 236Z',
    ),
    t(g, 'M0 207 20 214 17 205 62 230 27 216 27 222ZM185 191 205 179 203 190 238 149 203 196 200 189Z'),
    m(128, 110, 61),
    z(128, 110, 31, g),
    z(128, 110, 26, H),
    t('gold', 'M32 147C65 141 75 131 103 127Q134 121 176 89Q117 151 32 147Z'),
    m(105, 127, 29),
    m(75, 42, 28),
    m(200, 77, 29, -10),
  ),
  hammer_lab_comet: C(
    X,
    99,
    151,
    t(
      'fire',
      'M13 188Q9 109 162-2L122 58 245-9 210 30 259 1 223 65 250 50 173 155 231 123Q162 243 75 232L30 221Z',
    ),
    t(
      g,
      'M6 157 115 18 80 83 240-4 145 75 255 3 147 118 232 69 160 154 212 137 131 202 109 123 34 166 60 113ZM196 193 248 146 230 175Z',
    ),
    t('#0d397e', 'M24 166 94 79 69 124 188 51 131 118 175 110 138 199 81 224Z'),
    z(91, 161, 69, 'fire'),
    z(91, 161, 58, '#d6feff'),
    z(91, 161, 48, '#1352a1'),
    t('#80f9ff', 'M48 155 100 122 125 140 134 171 104 198 54 179Z'),
    t(g, 'M57 153 91 118 160 78 113 135 152 125 120 176 84 188 60 180Z'),
    t('gold', 'M14 129C13 244 221 227 155 122C277 220 2 272 14 129'),
    t(g, 'M16 151C48 229 196 230 168 148C218 222 41 253 16 151'),
    t(
      '#76faff',
      'M71 11 24 84 34 56 22 62ZM120 73 174 14 157 44 168 37ZM196 202 247 160 217 197 220 186ZM204 110 253 51 241 78 254 68Z',
    ),
    t(g, 'M137 249 187 220 172 236 207 224ZM37 54 44 30 68 22ZM24 216 6 242 35 228Z'),
    L(44, 74, 0.5, 47),
    L(196, 119, 0.47, 72),
    m(90, 164, 70, 40),
    m(149, 210, 40, -15),
    m(204, 58, 30, -39),
  ),
}
var R1 = /** @param {string} e */ (e) => '/app/motions/hammer-unreal/' + e + '.mp3',
  /** @type {Record<string, [number, string | null, number][]>} */
  V1 = {
    chain: [
      [1, null, 1.08],
      [2, 'shale', 1.12],
      [4, 'fault', 1.03],
    ],
    crush: [
      [4, 'fault', 0.98],
      [5, 'shale', 1.04],
      [1, null, 1.21],
      [6, 'collapse', 1.04],
    ],
    launch: [
      [3, 'spark', 0.97],
      [5, 'fault', 0.95],
    ],
    pursuit: [
      [2, 'shale', 1.02],
      [3, 'spark', 0.88],
    ],
    guard: [
      [0, null, 0.86],
      [0, 'spark', 1.09],
      [2, 'shale', 0.96],
      [5, 'fault', 1.03],
    ],
    parry: [
      [0, 'spark', 1.17],
      [1, null, 1.03],
      [4, 'storm', 1.08],
    ],
    spin: [
      [2, 'shale', 1.02],
      [1, null, 1.12],
      [3, 'spark', 0.99],
      [5, 'fault', 0.89],
    ],
    quake: [
      [4, 'shale', 0.95],
      [6, 'collapse', 1.02],
    ],
    break: [
      [5, 'fault', 1.06],
      [6, 'collapse', 1.07],
    ],
    skybreak: [
      [2, 'spark', 1.12],
      [4, 'storm', 0.91],
    ],
    throw: [
      [3, null, 1.16],
      [4, 'fault', 0.88],
    ],
    surge: [
      [1, 'spark', 1.08],
      [3, null, 1.15],
      [2, 'spark', 1.21],
      [5, 'storm', 0.96],
    ],
    wave: [
      [2, 'shale', 1.17],
      [3, 'spark', 1.04],
      [4, 'fault', 0.91],
    ],
    air: [
      [3, null, 1.13],
      [1, 'spark', 1.07],
      [2, 'storm', 0.91],
    ],
    plunge: [
      [5, 'collapse', 0.98],
      [4, 'shale', 1.08],
    ],
    execute: [
      [1, null, 0.92],
      [5, 'fault', 0.81],
    ],
    world: [
      [2, 'shale', 0.87],
      [1, null, 1.18],
      [3, 'spark', 0.96],
      [4, 'fault', 0.94],
      [1, null, 1.13],
      [6, 'collapse', 0.94],
    ],
    comet: [
      [3, 'spark', 0.93],
      [1, null, 1.16],
      [2, 'storm', 1.08],
      [6, 'thunder', 0.98],
    ],
  },
  e2 = [0.064, 0.029, 0.035, 0.041, 0.052, 0.061, 0.081]
/** @param {string} e */
function j1(e) {
  return V1[e].map(([o]) => e2[o])
}
var /** @type {Record<string, number[]>} */ B1 = {
    wave: [0.49, 0.55, 0.67],
    world: [0.56, 0.46, 0.51, 0.6, 0.47, 0.74],
    comet: [0.54, 0.49, 0.55, 0.72],
  },
  /** @type {Record<string, number>} */
  l1 = {
    guard: 0.74,
    spin: 1.17,
    quake: 0.81,
    surge: 1.32,
    plunge: 0.98,
    world: 0.66,
  }
/** @param {Sk.HammerTimeline} e */
function D1(e) {
  let { key, hits, contacts, charge, pauses, blockTimes } = e,
    p = e.impactTimes ?? contacts ?? hits,
    u = /** @type {number} */ (p.at(-1)),
    /** @type {Wm.Timing[]} */
    w = []
  /** @param {number} c @param {string} f @param {number} level @param {Partial<Wm.Timing>} [y] */
  function s(c, f, level, rate = 1, pan = 0, y) {
    w.push({
      at: c,
      name: R1(f),
      level,
      rate,
      pan,
      offset: 0,
      ...y,
    })
  }
  /** @param {number} c @param {string} f @param {number} _ @param {number} M */
  function n(c, f, _, M, k = 0, y = 0, b = 1) {
    let Z = Math.min(_ / b, c - y - 0.009)
    Z < 0.095 ||
      s(c - Z, f, M, _ / Z, k, {
        sync: !0,
        fallback: 'wind',
      })
  }
  switch (
    (charge &&
      (key === 'guard'
        ? s(0.04, 'brace', 0.4)
        : n(charge, key === 'surge' ? 'implosion' : 'inward', key === 'surge' ? 0.84 : 0.61, 0.36),
      s(charge + 0.009, 'burst', key === 'world' ? 0.21 : 0.26, l1[key]),
      s(charge + 0.018, 'wake', 0.22, l1[key] * 1.12, -0.11)),
    p.forEach((c, index) => {
      let [_, M, k] = V1[key][index],
        y = blockTimes?.includes(c),
        b = index === p.length - 1,
        Z = (index % 2 ? -1 : 1) * (key === 'parry' ? -1 : 1),
        T = Math.max(pauses?.[index - 1] ?? 0, p[index - 1] ?? 0, /** @type {number} */ (charge) < c ? /** @type {number} */ (charge) : 0),
        q = contacts ? hits[index] : c,
        x = _ >= 4 ? 3 : _ === 2 ? 2 : 1,
        V = y ? 0.13 : b ? 0.235 : _ === 1 ? 0.15 : 0.19,
        E = B1[key]?.[index] ?? (b ? 0.73 : 0.59)
      if (
        (n(q, 'arc-' + x, [0, 0.22, 0.27, 0.36][x], B1[key] ? E * 0.32 : V, Z * 0.22, T, k),
        contacts &&
          (s(q, 'wave', 0.24, 0.42 / (c - q), Z * 0.14, {
            sync: !0,
          }),
          s(q + 0.01, 'wake', 0.27, [0.84, 1, 1.26][index], Z * -0.18)),
        s(c, y ? 'deflect' : _ === 6 ? 'anvil' : 'blow-' + _, E, k, 0, {
          beat: index,
          impact: !0,
          fallback: y ? 'shear' : 'depth',
        }),
        M && b && e.floorHit)
      )
        s(/** @type {number} */ (e.floorHit), /** @type {string} */ (M), 0.52, 0.94, Z * -0.09)
      else if (M) {
        let t1 = Math.min(b ? 0.028 : 0.018, ((pauses?.[index] ?? 1 / 0) - c) / 2)
        s(c + t1, M, b ? 0.44 : 0.26, k, Z * -0.09, {
          beat: index,
        })
      }
    }),
    key)
  ) {
    case 'throw':
      ;(s(32 / 60, 'whirl', 0.32, 1.16 / (69 / 60), 0, {
        sync: !0,
      }),
        s(101 / 60, 'catch', 0.53, 0.95, -0.11, {
          fallback: 'shear',
        }),
        n(u, 'dive', 0.72, 0.24, 0.12, 101 / 60))
      break
    case 'launch':
      ;(s(p[0] + 0.08, 'burst', 0.33, 0.84), n(u, 'dive', 0.72, 0.29, 0.06, /** @type {number[]} */ (pauses)[0]))
      break
    case 'pursuit':
      s(0.035, 'burst', 0.31, 1.21, -0.24)
      break
    case 'break':
      ;(n(p[0], 'dive', 0.72, 0.33, -0.13), n(u, 'dive', 0.72, 0.3, 0.11, /** @type {number[]} */ (pauses)[0]))
      break
    case 'skybreak':
      ;(s(0.07, 'whirl', 0.34, 1.09, 0, {
        sync: !0,
      }),
        s(p[0] + 0.09, 'wave', 0.27, 0.92, -0.23))
      break
    case 'spin':
    case 'surge':
      s(/** @type {number} */ (charge) + 0.071, 'whirl', 0.28, key === 'spin' ? 0.79 : 1.07, 0, {
        sync: !0,
      })
      break
    case 'quake':
      s(u + 0.15, 'thunder', 0.31, 0.89)
      break
    case 'execute':
      n(u, 'inward', 0.61, 0.22, -0.04, p[0])
      break
    case 'wave':
      s(u + 0.09, 'rain', 0.2, 1.26)
      break
    case 'world':
      ;(s(/** @type {number} */ (charge) + 0.012, 'eclipse', 0.31, 3.67 / (u - /** @type {number} */ (charge) - 0.09), 0, {
        sync: !0,
        atmosphere: !0,
      }),
        s(p[1] + 0.011, 'wake', 0.22, 0.83, 0.17),
        s(p[3] + 0.061, 'rain', 0.18, 0.75, -0.15),
        n(u - 0.078, 'implosion', 0.84, 0.31, 0, p.at(-2)),
        s(u + 0.062, 'bloom', 0.44, 0.89, 0, {
          sync: !0,
          atmosphere: !0,
        }),
        s(u + 0.217, 'thunder', 0.32, 0.88),
        s(u + 0.49, 'shale', 0.2, 0.83, -0.27))
      break
    case 'comet':
      ;(n(p[0], 'inward', 0.61, 0.24),
        s(0.22, 'wake', 0.21, 1.12, -0.13),
        s(p[0] + 0.019, 'rain', 0.19, 1.33, 0.14),
        s(p[1] + 0.02, 'wake', 0.26, 1, -0.18),
        s(p[2] + 0.057, 'rain', 0.28, 1),
        n(u, 'dive', 0.72, 0.32, -0.17, /** @type {number[]} */ (pauses).at(-1)),
        s(u - 0.37, 'wake', 0.23, 1.5),
        s(u + 0.081, 'collapse', 0.33, 1.11),
        s(u + 0.12, 'bloom', 0.36, 1.12, 0, {
          sync: !0,
          atmosphere: !0,
        }),
        s(u + 0.19, 'rain', 0.23, 1.12, 0.11))
      break
  }
  return {
    cues: w.sort((c, f) => c.at - f.at),
    charge,
    pitch: l1[key],
    drone: charge && R1('orbit'),
  }
}
/** @type {Record<string, [number, number]>} */
var o2 = {
  chain: [0.32, 1.54],
  crush: [0.84, 1.7],
  launch: [0.39, 1.51],
  pursuit: [0.74, 1.48],
  guard: [0.67, 1.82],
  parry: [0.92, 1.66],
  spin: [1.18, 2.26],
  quake: [1.92, 1.3],
  break: [0.56, 2],
  skybreak: [0.86, 1.96],
  throw: [0.63, 1.44],
  surge: [0.42, 1.56],
  wave: [0.68, 1.42],
  air: [0, 1.26],
  plunge: [1.43, 1.2],
  execute: [0, 0],
  world: [1.52, 2.62],
  comet: [1.79, 1.98],
}
/** @param {Sk.HammerTimeline} e @param {number} o @returns {[string, Sk.HammerView]} */
function r2(e, o) {
  let { key, hits } = e,
    clip = 'hammer_lab_' + key,
    [lift, h] = o2[key],
    p = e.impactTimes ?? e.contacts ?? hits,
    u = !J[clip].cooldown,
    w = key === 'wave',
    /** @type {Sk.HammerView & {order:number, weapon:string, Layer:typeof m1, customCharge:boolean, targetTimes:number[], spawnTargets: typeof _1, targetPoint(track:Wm.Track,index:number):Wm.Vector, draw(fx:HammerBrush, charge:number, actors:Victim[]):void, framePath:typeof I1, smoothLens:typeof F1}} */
    s = {
      ...e,
      order: o,
      clip,
      weapon: 'hammer-unreal',
      label: a1[key],
      icon: P1[clip],
      details: J[clip],
      score: D1,
      Layer: m1,
      customCharge: !0,
      beats: p,
      targetTimes: p,
      markers: p,
      hitStops: j1(key),
      lift,
      push: h,
      spawnTargets: _1,
      targetPoint: /** @param {Wm.Track} n @param {number} c */ (n, c) => g1(s, n, c),
      draw: /** @param {HammerBrush} n @param {number} c @param {Victim[]} f */ (n, c, f) => M1(n, s, f),
      view: {
        turn: w ? -1.72 : -2.01,
        pitch: key === 'quake' ? 0.28 : 0.12,
        lead: w ? 2.54 : 0.74,
        distance: w ? 1.45 : u ? 1.2 : 1.06,
        fitHero: !0,
      },
      framePath: I1,
      smoothLens: F1,
    }
  return ((s.lens = z1(s)), [clip, s])
}
var map = new Map(T1.map(r2))
var E1 = {
  name: '/app/motions/hammer-unreal/deflect.mp3',
  level: 0.17,
  rate: 0.92,
  gate: 0.105,
}
/** @param {Sk.HammerView} e */
function U1(e, o = [0]) {
  let score = e.score(e),
    /** @type {Wm.Timing[][]} */
    a = o.map(() => []),
    /** @type {Wm.Timing[][]} */
    i = e.markers.map(() => [])
  for (let cue of score.cues)
    if (cue.beat != null)
      i[cue.beat].push(
        cue.impact
          ? {
              ...cue,
              contact: !0,
            }
          : cue,
      )
    else {
      let n = o.findLastIndex((c) => c <= cue.at)
      a[Math.max(0, n)].push(cue)
    }
  /** @param {Sk.Battle} battle @param {Sk.Fighter} position @param {{section?: number, cursor?: number}} c @param {number} f */
  function l(battle, position, c, f) {
    let { section = 0, cursor = 0 } = c,
      k = a[section],
      cursor2 = cursor
    for (; cursor2 < k.length && k[cursor2].at <= f;) cursor2++
    cursor2 !== cursor &&
      ((c.cursor = cursor2),
      battle.emit('skillAudio', position, position.x, position.y, position.z, {
        technique: e.clip,
        section,
        from: cursor,
        to: cursor2,
      }))
  }
  /** @param {Wm.CueSink} s @param {Wm.PlayRange} event */
  function h(s, { section, from, to: f }) {
    for (let index = from; index < f; index++) s.play(a[section][index], 0)
  }
  /** @param {Wm.CueSink} s @param {Wm.WeaponEvent & {damage:number;index:number}} event */
  function p(s, { impact, damage, index }) {
    if (!(!impact || !(damage > 0))) for (let _ of i[index]) s.play(_, _.at - e.markers[index])
  }
  let u = {
      score,
      play: h,
      contact: p,
    },
    w = {
      ...u,
      score: {
        ...score,
        cues: [...score.cues, E1],
      },
      /** @param {Wm.CueSink} s @param {Wm.WeaponEvent & {damage:number;index:number}} n */
      contact(s, n) {
        ;(p(s, n), n.impact?.armored && n.damage > 0 && s.play(E1, 0.009))
      },
    }
  return {
    ...u,
    clip: e.clip,
    advance: l,
    swings: /** @param {Wm.SwingVoice} s @param {string} [n] */ (s, n) => (n === 'plate' ? w : u),
  }
}
/** @param {Sk.HammerAttack[]} e */
function K1(e) {
  /** @type {WeakMap<{t:number}, {arc:number, duration:number}>} */
  let weakMap = new WeakMap()
  /** @param {{hero: Sk.PlanarPoint, boss: Sk.PlanarPoint, trinity?: {t:number, technique?:string}}} frame @param {number} h @param {number} p */
  return function ({ hero, boss, trinity }, h, p) {
    if (!trinity) return h
    let u = weakMap.get(trinity)
    if (!u) {
      let duration = e.find((Z) => Z.skill.clip === trinity.technique)?.duration
      if (!duration) return h
      let angle = Math.atan2(hero.z - boss.z, hero.x - boss.x),
        _ = angleDelta(h, angle),
        M = _ - Math.round(_ / Math.PI) * Math.PI,
        arc = M - clampRef(M, -0.38, 0.38),
        y = /** @param {number} angle2 */ (angle2) => {
          let T = boss.x - 9.8 * Math.sin(angle2),
            q = boss.z + 9.8 * Math.cos(angle2)
          return p - Math.hypot(T, q)
        },
        b = M - Math.sign(M) * (Math.PI - 0.38)
      ;(Math.abs(arc) > 0.8 && y(h + arc) < -1 && y(h + b) > 0 && (arc = b),
        (u = {
          arc,
          duration,
        }),
        weakMap.set(trinity, u))
    }
    let { arc: arc2, duration: duration2 } = u,
      n = trinity.t
    return h + arc2 * smoothStep(n / 0.62) * smoothStep((duration2 - n) / 0.58)
  }
}
var set = new Set(['chain', 'crush', 'launch', 'skybreak', 'world', 'comet'])
/**
 * @param {import("./weapon-motions/contracts.ts").WeaponEvent & {index:number}} e
 * @returns {import('../../types/index.ts').WeaponFeedback | null}
 */
function W1(e) {
  let o = y1(e),
    r = map.get(/** @type {string} */ (e.technique)),
    hitStop = r?.hitStops[e.index]
  if (!o || !hitStop || !(/** @type {number} */ (e.damage) > 0)) return o
  let effect = e.actor?.previewClip?.effect
  effect?.skill?.clip === e.technique && /** @type {NonNullable<typeof effect>} */ (effect).contactTravel && (o.travel = /** @type {{contactTravel:Wm.Vector[]}} */ (effect).contactTravel[e.index])
  let l = Math.min(1, 0.22 + (0.58 * hitStop) / 0.081 + 0.24 * o.weight),
    overhead = /** @type {Sk.HammerView} */ (r).key === 'quake' || /** @type {Sk.HammerView} */ (r).key === 'plunge' || (set.has(/** @type {Sk.HammerView} */ (r).key) && e.index === /** @type {Sk.HammerView} */ (r).markers.length - 1)
  return {
    ...o,
    weight: l,
    overhead,
    hold: hitStop,
    kick: l * l * (o.armored ? 0.55 : 1),
  }
}
var P = {
  perfectStart: 1.25,
  perfectEnd: 1.53,
  limit: 1.8,
}
/** @param {Sk.HammerView} e */
function O1(e) {
  return {
    controls: {
      ...P,
      timing: h1(P),
    },
    /** @param {Sk.Fighter} o @param {Sk.HammerAction} r */
    setup(o, r) {
      ;(f1(o, r, P), (r.release = null), (r.length = P.limit + /** @type {number} */ (e.markers.at(-1)) + 0.45))
    },
    /** @param {Sk.HammerAction} o @param {number} r */
    sourceTime(o, r) {
      let a = Math.min(o.hold.releasedAt ?? P.limit, P.limit),
        i = Math.min(a, r)
      o.power = clamp(i / P.perfectStart)
      let l = Math.max(0, i - /** @type {number} */ (e.charge))
      return (
        o.release == null &&
          r >= a &&
          ((o.release = a),
          (o.grade = chargeRating(a, P)),
          (o.damageScale = 0.7 + 0.3 * o.power + (o.grade === '完美' ? 0.1 : 0)),
          (o.length = l + /** @type {number} */ (e.markers.at(-1)) + 0.45)),
        r - l
      )
    },
  }
}
/** @param {Sk.HammerView} e */
function s2(e) {
  let o = [.../** @type {number[]} */ (e.pauses), /** @type {number} */ (e.markers.at(-1)) + 0.4]
  return {
    /** @param {Sk.Fighter} r @param {Sk.HammerAction} a */
    setup(r, a) {
      ;((a.taps = 1), (a.length = o[0] + 0.06))
    },
    controls: {
      taps: o.length,
      /** @param {Sk.Battle} r @param {Sk.Fighter & {action:Sk.HammerAction}} fighter */
      again(r, fighter) {
        let action = fighter.action
        return (action.taps < o.length && (action.length = o[action.taps++] + 0.06), !0)
      },
      /** @param {Sk.HammerAction} r @param {number} a */
      timing(r, a) {
        if (r.taps === o.length) return null
        let i = o[r.taps - 2] ?? 0,
          l = o[r.taps - 1]
        return {
          progress: clamp((l - a + r.start) / (l - i)),
          stage: ['II', 'III', 'IV'][r.taps - 1],
        }
      },
    },
  }
}
/** @this {{skill: Sk.HammerView & {flight:Sk.HeightCurve}, steps?:number[]}} @param {number} e @param {Sk.Attack & {section:number}} o @param {Sk.Fighter} r */
function n2(e, o, r) {
  let { skill, steps } = this,
    l = A1(skill.flight, e * 60, 0),
    h = e - (o.offset ?? 0),
    p = o.y + (l - o.y) * smoothStep01(h / 0.18)
  return !/** @type {Sk.HeightCurve[number]} */ (skill.flight.at(-1))[1] || (steps?.[o.section + 1] && r.queue?.id === 'attack')
    ? p
    : p * (1 - smoothStep01((h - o.length + 0.23) / 0.17))
}
/** @param {string} e @param {number[]} o @param {Sk.HammerOptions} options @returns {Sk.HammerAttack} */
function A(e, o, { basic, controls, air, ...l }) {
  let skill = {
    .../** @type {Sk.HammerView} */ (map.get('hammer_lab_' + e)),
    aimAtTarget: !0,
    skipReturn: !!basic,
  }
  if (skill.markers.length !== o.length) throw new Error('Missing Hammer impact for ' + e)
  let steps = basic ? [0, .../** @type {number[]} */ (skill.pauses)] : void 0,
    u = controls?.(skill)
  return {
    id: skill.clip,
    clip: d1(skill.clip),
    skill,
    air,
    steps,
    name: skill.label.replace(/\b(?!and\b)\w/g, (w) => w.toUpperCase()),
    role: skill.details.role,
    description: skill.details.description,
    cooldown: basic ? 0 : skill.details.cooldown,
    hits: skill.markers.map((marker, index) => ({
      at: marker,
      power: o[index],
      hitStop: skill.hitStops[index],
    })),
    audio: U1(skill, steps),
    impactAudio: /** @template T @param {T} w */ (w) => w,
    flight: skill.flight && n2,
    ...u,
    controls: {
      ...u?.controls,
      iconUrl: skill.icon,
      airSkill: air && {
        ...skillLabel(air),
        iconUrl: air.skill.icon,
      },
    },
    ...l,
  }
}
/** @type {{ id:string, name:string, speed:number, range:number, impact:typeof W1, moves:Record<'attack'|'arc'|'sky'|'lastLight'|'undertow'|'ult', Sk.HammerAttack>, frameUltimate?:ReturnType<typeof K1> }} */
var O = {
  id: 'hammer',
  name: '战锤',
  speed: 5.2,
  range: 4,
  impact: W1,
  moves: {
    attack: A('chain', [35, 42, 65], {
      basic: !0,
      strafe: 1.6,
      approach: 2.7,
      air: A('air', [32, 38, 62], {
        basic: !0,
        approach: 2,
        description: 'Swing twice in midair and drive the hammer down on the third hit.',
      }),
    }),
    arc: A('pursuit', [44, 82], {
      approach: 5.8,
      pursue: 3,
    }),
    sky: A('launch', [46, 98], {
      approach: 3.4,
      pursue: 3,
      range: 4.5,
      description: 'Rise with an uppercut, then slam down on the target.',
      air: A('skybreak', [56, 76], {
        approach: 3,
      }),
    }),
    lastLight: A('crush', [48, 48, 29, 106], {
      approach: 3.9,
      pursue: 3.4,
      strain: 0.24,
      controls: s2,
      description:
        'Tap up to four times. Strike twice, catch the rebound with an uppercut and finish with a leaping slam.',
    }),
    undertow: A('quake', [54, 141], {
      approach: 3.3,
      range: 5.1,
      strain: 0.26,
      controls: O1,
      description:
        'Plant the hammer. Hold to build pressure and release in the gold window for a stronger eruption.',
      air: A('plunge', [104, 64], {
        approach: 4.2,
        range: 4.6,
        strain: 0.2,
        controls: O1,
      }),
    }),
    ult: A('world', [28, 30, 32, 36, 40, 170], {
      duration: 5.1,
      spacing: 2.2,
      description: 'Draw in debris through five sweeping blows. The sixth collapses the field.',
      air: A('comet', [40, 45, 53, 170], {
        duration: 3.9,
        description: 'Chain three hits in the air. The fourth brings the suspended shards down with you.',
      }),
    }),
  },
}
O.frameUltimate = K1([O.moves.ult, /** @type {Sk.HammerAttack} */ (O.moves.ult.air)])
var R = D(w1, 'sword_shield_'),
  F = D(b1, 'dual_swords_'),
  B = D(k1, 'bow_'),
  J1 = D(Z1, 'gun_'),
  N1 = D(Q1, 'gun_sword_'),
  lt = J1('skill_c_d_merge', [21, 21, 21, 21, 21, 135], {
    duration: 2.7,
    air: J1('skill_d_airspinatk_all', [22, 22, 22, 22, 22, 130], {
      duration: 1.8667,
      description: 'Spin through six volleys as you descend. The final burst hits hardest.',
    }),
    spacing: 3.4,
    height: $1,
    ranged: !0,
    comboBonus: 20,
    description: 'Launch into a spiral of six volleys and collapse the crown in a final burst.',
  }),
  pt = N1('combo_attack_03_all', [18, 13, 18, 18, 13, 18, 18, 13, 115], {
    duration: 4.6,
    air: N1('combo_attack_air_all', [36, 43, 50, 115], {
      duration: 2.85,
    }),
    spacing: 2.2,
    comboBonus: 8,
    description:
      'Interrupt the target with five cuts and four shots. Bring down the eclipse on the final shot.',
  }),
  i2 = {
    id: 'sword-shield',
    name: '剑与盾',
    speed: 5.5,
    range: 3.8,
    moves: {
      attack: R('atk_3combo_b_all', [27, 34, 54], {
        name: 'Shield Follow-up',
        description: 'Chain two quick blows into a heavy finishing slash.',
        approach: 1.6,
        strafe: 1.8,
        steps: [0, 0.45, 0.99],
        air: R('atk_aircombo_all', [21, 26, 28, 20, 19, 22, 47], {
          steps: [0, 0.44, 1.12, 1.67, 2.14],
          approach: 2,
          description: 'Summon stars with aerial hits and bring them down on the final blow.',
        }),
      }),
      arc: R('skill_k', [42, 66], {
        name: 'Shield Rush',
        description: 'Charge into the target behind your shield, then slash.',
        cooldown: 4.2,
        approach: 7,
        protection: {
          easy: 0.58,
          hard: 0.32,
        },
      }),
      sky: R('skill_l_all', [32, 94], {
        name: 'Shield Dive',
        description: 'Strike on the way up and bring the shield down in a crushing dive.',
        cooldown: 5.6,
        approach: 5,
        lift: 2.25,
        range: 4.5,
        air: R('skill_d_all', [105], {
          approach: 4,
          lift: 1.2,
          range: 4.5,
          description: 'Dive sword first and send ice spikes out in a fan.',
        }),
      }),
      lastLight: R('skill_h_all', [46, 49], {
        name: 'Shield Bash',
        description: 'Batter the target twice to weaken its stance.',
        cooldown: 3.6,
        approach: 2.6,
        strain: 0.22,
      }),
      undertow: R('skill_b', [110], {
        name: 'Spinning Slash',
        description: 'Swing a wide arc to catch the target beyond sword range.',
        cooldown: 4.8,
        approach: 1,
        range: 6.2,
      }),
      ult: R('skill_g_all', [36, 47, 52, 150], {
        name: 'Final Verdict',
        description: 'Interrupt the target with three cuts and a final shield impact.',
      }),
    },
  },
  c2 = {
    id: 'bow',
    name: '弓',
    speed: 6,
    range: 23,
    ranged: !0,
    moves: {
      attack: B('combo_attack_01_all', [34, 36, 40, 58], {
        name: 'Quick Volley',
        description: 'Fire four arrows in sequence while moving.',
        steps: [0, 0.85, 1.56, 2.28],
        strafe: 3.7,
        air: B('combo_attack_air_all', [39, 38, 41, 55], {
          steps: [0, 0.91, 1.57, 2.32],
          strafe: 3.7,
          description: 'Fire four arrows while moving through the air.',
        }),
      }),
      arc: B('skill_01', [100], {
        name: 'Arrow Fan',
        description: 'Fire a fan of arrows while stepping away.',
        cooldown: 3.4,
        retreat: 2.7,
      }),
      sky: B('skill_02', [133], {
        name: 'Sky Volley',
        description: 'Rain arrows on the target to weaken its stance, even in midair.',
        cooldown: 5.4,
        strain: 0.18,
        redraw: 0.6,
        antiAir: !0,
      }),
      lastLight: B('combo_attack_05_all', [26, 21, 21, 21, 26, 83], {
        name: 'Rapid Fire',
        description: 'Keep moving through five quick shots and a heavy sixth arrow.',
        cooldown: 5.3,
        strafe: 2.9,
      }),
      undertow: B('skill_03', [146], {
        name: 'Piercing Arrow',
        description: 'Brace for a single high-damage shot.',
        cooldown: 4.7,
        strain: 0.1,
        redraw: 0.6,
      }),
      ult: B('ultimate_attack_all', [42, 43, 45, 132], {
        name: 'Rooting Volley',
        description: 'Pin the target with four arrows. Cast in midair for Falcon Dive.',
        air: B('ultimate_attack_air_all', [42, 43, 45, 143], {
          description:
            'Fire from above as a falcon circles overhead. It dives onto the target with the fourth shot.',
        }),
      }),
    },
  },
  l2 = {
    id: 'dual-swords',
    name: '双剑',
    speed: 6.7,
    range: 3.5,
    moves: {
      attack: F('attack_speed_all', [16, 16, 17, 24], {
        name: 'Crossing Flurry',
        description: 'Close the gap with two pairs of rapid cuts.',
        steps: [0, 0.49],
        approach: 1.7,
        strafe: 2.7,
        air: F('attack_speed_air_all', [17, 16, 17, 26], {
          steps: [0, 0.49],
          approach: 2,
          description: 'Chase through the air with four spinning cuts and finish in a whirlwind.',
        }),
      }),
      arc: F('combo_attack_01_all', [44, 50, 75], {
        name: 'Crossing Blades',
        description: 'Lunge into three crossing cuts.',
        cooldown: 3.8,
        approach: 6.5,
      }),
      sky: F('attack_up', [71], {
        name: 'Rising Blades',
        description: 'Launch upward. Attack in the air or use the skill in midair for Crossed Wings.',
        cooldown: 3.6,
        approach: 3,
        lift: 2.1,
        launch: !0,
        air: F('combo_attack_air_all', [32, 30, 34, 57], {
          approach: 4,
          lift: 1.5,
          description: 'Close in with three aerial cuts and cross both wings on the fourth.',
        }),
      }),
      lastLight: F('combo_attack_03_all', [34, 39, 44, 78], {
        name: 'Double Sweep',
        description: 'Keep moving through two wide sweeps.',
        cooldown: 4.6,
        strafe: 3.1,
        range: 4.8,
      }),
      undertow: F('combo_attack_04_all', [32, 31, 34, 34, 31, 82], {
        name: 'Turning Cuts',
        description: 'Pursue the target through six spinning cuts.',
        cooldown: 5.5,
        approach: 4,
        pursue: 3.6,
      }),
      ult: F('combo_attack_05_all', [45, 50, 56, 150], {
        releasesBlades: !0,
        name: 'Twin Serpents',
        description: 'Interrupt the target and finish a four-hit chain with both blades.',
        air: F('combo_attack_air_all', [51, 55, 58, 137], {
          description: 'Strike three times in the air, then cross both wings for a heavy final blow.',
        }),
      }),
    },
  },
  ht = [i2, c2, l2, v1, x1, S1, H1, L1, O]
/**
 * @template {{ air?: object }} T
 * @param {{ moves: Record<string, T> }} e
 * @returns {(T | NonNullable<T['air']>)[]}
 */
function ft(e) {
  return Object.values(e.moves).flatMap((o) => (o.air ? [o, o.air] : [o]))
}
export { lt as a, pt as b, ht as c, ft as d }
