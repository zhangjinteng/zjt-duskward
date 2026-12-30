// 枪手的发射表和枪声。每轮 fire、land 对应出膛和命中时刻，保持数组顺序和停顿一致。
import { clamp as clampRef, isHero, isPrimaryEcho } from '../../animation/idle.ts'
import { d as k, e as M, f as vector33 } from '../../effects/brush-strokes.js'
import { ct, Tt } from './projectile.js'
import { P1 } from './audio.js'

/** @import * as Wm from './contracts.ts' */
var /** @type {Wm.Socket} */ po = 'shield',
  /** @type {Wm.Socket} */
  Go = 'tip',
  qa = 'gun_skill_l_jumptwistshot_a_all',
  d4 = 'gun_skill_l_jumptwistshot_b_all'
/** @type {(fire: number, land: number, hand: Wm.Socket, barrel: number | null, hit: number, point: Wm.Point, kind?: string, target?: number) => Wm.Round} */
function Dt(fire, land, hand, barrel, hit, point, kind = 'direct', target = 0) {
  return {
    fire,
    land,
    hand,
    barrel,
    hit,
    point,
    kind,
    target,
    weight: kind === 'spin' ? 0.78 : kind === 'drop' ? 1.15 : 1,
  }
}
var p4 = [
    Dt(0.473, 0.57, po, 4, 2, [-1.21, 1.43, 2.15]),
    Dt(0.478, 0.692, Go, 1, 5, [-1.28, 1.08, 2.21]),
    Dt(0.864, 1.014, po, 2, 1, [-0.92, 1.27, 2.28], 'bank'),
    Dt(1.165, 1.342, po, 6, 4, [-0.37, 0.93, 2.35], 'bank'),
    Dt(1.514, 1.589, po, 3, 0, [0.29, 1.48, 2.41], 'spin'),
    Dt(1.643, 1.711, Go, 0, 3, [0.48, 1.21, 2.47], 'spin'),
    Dt(1.752, 1.824, po, 5, 2, [0.53, 1.47, 2.51], 'spin'),
    Dt(1.878, 1.951, Go, 1, 5, [0.68, 1.19, 2.58], 'spin'),
    Dt(2.069, 2.144, po, 4, 4, [0.92, 1.38, 2.62], 'spin'),
    Dt(2.337, 2.47, Go, 6, 3, [0.96, 1.4, 2.66], 'high'),
    Dt(2.378, 2.603, po, 7, 7, [1.01, 1.12, 2.7], 'finish'),
  ],
  h4 = [
    Dt(0.472, 0.576, po, 6, 3, [-0.89, 1.39, 2.7], 'direct', 1),
    Dt(0.824, 1.005, Go, 1, 4, [0.08, 1.21, 2.14], 'bank'),
    Dt(1.172, 1.33, po, 4, 0, [1.02, 0.98, 2.57], 'bank', 2),
    Dt(1.528, 1.61, po, 5, 2, [1.02, 1.48, 2.57], 'spin', 2),
    Dt(1.643, 1.71, Go, 3, 1, [0.08, 1.28, 2.14], 'spin'),
    Dt(1.75, 1.827, po, 1, 5, [0.08, 1.53, 2.14], 'spin'),
    Dt(1.877, 1.957, Go, 2, 0, [0.08, 1.23, 2.14], 'spin'),
    Dt(2.044, 2.122, po, 0, 4, [0.08, 1.46, 2.14], 'spin'),
    Dt(2.35, 2.51, Go, 7, 6, [0.08, 0.06, 2.14], 'drop'),
    Dt(2.35, 2.588, Go, null, 3, [-0.89, 0.06, 2.7], 'drop', 1),
    Dt(2.35, 2.666, Go, null, 7, [1.02, 0.06, 2.57], 'drop', 2),
  ]
/** @template {Wm.Motion} T @param {T} t @returns {T} */
function vn(t) {
  if (t.rounds || (t.clip !== qa && t.clip !== d4)) return t
  let rounds = t.clip === qa ? p4 : h4
  return {
    ...t,
    rounds,
    tapCount: t.hits.length,
    pauses: [0.775, 1.456, 2.262],
    hits: rounds.map((round) => round.fire),
    contacts: rounds.map((round) => round.land),
    targetAnchors: rounds.map((round) => round.hand),
    hitStops: rounds.map((round, index) => (index === rounds.length - 1 ? 0.041 : round.kind === 'spin' ? 0.006 : 0.014)),
  }
}
var Ee = 0.044
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Vector} s @param {Wm.Vector} e @param {number} n @param {number} r @param {Wm.RGB} c @param {number} a */
function T1(t, o, s, e, n, r, c, a) {
  let l = clampRef(n / r),
    i = clampRef((n - 0.105) / r)
  if (l <= i) return
  let d = k(i, 1, 0),
    /** @type {Wm.Curve} */
    p = (f, m) => {
      let _ = i + (l - i) * m
      f.copy(o)
        .multiplyScalar((1 - _) ** 2)
        .addScaledVector(e, 2 * _ * (1 - _))
        .addScaledVector(s, _ * _)
    }
  ct(t, c, d, a, p, 10)
  let h = t.v(),
    u = t.v()
  p(h, 0)
  for (let index = 1; index <= 8; index++) (p(u, index / 8), t.line(h, u, a * 0.32, c, d * 2.35), h.copy(u))
  t.glint(u, a * 2.1, c, d)
}
/** @param {Wm.Fx} t @param {Wm.Vector} o @param {Wm.Frame} s @param {number} e @param {number} n @param {number} r @param {Wm.AimedMotion} c */
function u4(t, o, s, e, n, r, c) {
  let round = /** @type {Wm.Round[]} */ (c.rounds)[n],
    l = s[round.hand],
    i = round.land - round.fire,
    d = t.t - round.fire,
    p = round.hand === po ? c.accent : c.tint,
    h = round.kind === 'drop',
    u = round.kind === 'spin',
    f = h ? 1.17 : u ? 0.75 : 0.93
  if ((t.flash(o, e, f, p), t.reduced)) {
    t.line(l, o, 0.034, p, M(e, -i, -0.02, 0.014, 0.12))
    return
  }
  if (d < 0 || e > 0.48) return
  let m = round.hand === po ? s.normal : t.v().subVectors(s.tip, s.base).normalize()
  if (h) {
    let _ = t.target ? t.offset(t.target, vector33, 3.56) : t.v(0.08, 3.56, 2.14),
      g = 0.082
    round.barrel != null && T1(t, l, _, t.offset(l, m, 1.67), d, g, c.accent, 0.15)
    let b = t.v().lerpVectors(_, o, 0.33)
    ;((b.x += t.target ? [0, -1.24, 1.24][round.target] : (o.x - _.x) * 1.12),
      T1(t, _, o, b, d - g, i - g, round.target ? c.accent : c.tint, 0.147),
      t.mist(o, e * 2.8, 0.9, c.tint, 6))
  } else if (round.kind === 'bank') {
    let _ = t.offset(l, m, (l.y - t.floorY - 0.042) / Math.max(0.24, -m.y)),
      g = d - Ee
    ;(T1(t, l, _, t.v().lerpVectors(l, _, 0.5), d, Ee, p, 0.1),
      T1(t, _, o, t.v().lerpVectors(_, o, 0.5).addScaledVector(vector33, 0.72), g, i - Ee, p, 0.108),
      t.wave(_, g, 0.88, 0.28, p),
      t.burst(_, g, p, 18, 5.9, {
        axis: vector33,
        life: 0.29,
        seed: 81 * n,
      }),
      g >= 0 && t.glint(_, 0.35, p, k(g, 0.15, 0.022)))
  } else {
    let _ = u ? 0.43 : round.kind === 'high' ? 2.15 : 1.21,
      g = t.offset(l, m, _)
    ;((g.y += u ? 0 : round.kind === 'finish' ? -0.45 : 0.32), T1(t, l, o, g, d, i, p, u ? 0.089 : 0.125))
  }
  t.burst(o, e, p, u ? 14 : 26, 5.8, {
    axis: h ? vector33 : t.v().subVectors(o, l).normalize(),
    life: 0.37,
    lift: 0.33,
    seed: 173 * n,
  })
}
/** @param {Wm.Fx} t @param {number} o @param {Wm.Palette} s */
function f4(t, o, s) {
  let e = M(t.t, 1.402, 1.54, 2.017, 2.16)
  if (!(!e || t.reduced))
    for (let n of [po, Go])
      ct(t, n === po ? s.accent : s.tint, 0.72 * e, 0.055, (r, c) => t.point(t.t - 0.105 * (1 - c), n, r), 13)
}
/** @type {(skill: Wm.Motion & {rounds: Wm.Round[]}) => Wm.Firing & {cast: Wm.Cast; spawnTargets: Wm.Spawn; view: Wm.Camera}} */
function ja(t) {
  let { rounds } = t,
    s = [...new Set(rounds.map((round) => round.target))]
  return {
    projectile: u4,
    cast: f4,
    aim: (e, n) => e.fromArray(rounds[n].point),
    spawnTargets: Tt(
      ...s.map((e) => ({
        beats: rounds.flatMap((round, index) => (round.target === e ? [index] : [])),
        lift: s.length > 1 ? 0.13 : 0.24,
        push: s.length > 1 ? 0.46 : 0.76,
      })),
    ),
    view: {
      .../** @type {Wm.Camera} */ (t.view),
      distance: 1.76,
      lead: 1.15,
    },
  }
}
var /** @type {Record<string,[number, string]>} */ m4 = {
    barrels: [0.32, 'shear'],
    contacts: [0.36, 'depth'],
    collapse: [0.9, 'depth'],
    motion: [0.56, 'wind'],
    tails: [0.76, 'wind'],
    tracers: [0.22, 'shear'],
  },
  /** @type {Record<string,number[]>} */
  _4 = {
    gun_skill_a_spinner_all: [2, 4, 0, 5, 6],
    gun_skill_b_all: [7],
    gun_skill_c_d_merge: [6, 3, 0, 4, 1, 7],
    gun_skill_c_upperatk: [6],
    gun_skill_d_airspinatk_all: [0, 2, 5, 3, 1, 7],
    gun_skill_e_ex_all: [6, 2, 4, 7],
    gun_skill_f_spiralshot: [3, 6],
    gun_skill_g_rapid_explosion_all: [1, 6, 4, 0, 5, 7],
    gun_skill_h_360d_twistshoot: [0, 4, 3, 2, 6],
    gun_skill_i_boosterattack: [7, 6],
    gun_skill_j_uppercut_a: [4, 0],
    gun_skill_k_uppercut_b: [7],
    gun_atk_2combo_all: [2, 5],
    gun_atk_3combo_all: [1, 3, 0, 7],
    gun_atk_4comboshoot_a_all: [4, 1, 5, 6],
    gun_atk_4comboshoot_b_all: [0, 6, 7],
    gun_atk_8combo_all: [5, 2, 0, 6, 1, 7],
  }
/** @param {Wm.Round[]} t @param {Wm.SoundPart} o @param {(at:number, sample:number, volume:number, rate:number, pan:number)=>void} s @param {(at:number, sample:number, volume:number, pan:number)=>void} e */
function g4(t, o, s, e) {
  let n = /** @type {Wm.Round} */ (t.at(-1)).kind === 'drop'
  ;(s(0.04, 0, 0.22, n ? 0.79 : 0.91, -0.23),
    s(0.73, 3, 0.16, 1.32, 0.22),
    s(1.164, 4, 0.21, n ? 0.83 : 0.97, 0.15),
    s(1.42, 0, 0.17, 0.88, -0.22),
    s(2.139, 2, 0.19, 1.18, -0.12))
  for (let [r, c] of t.entries()) {
    let a = c.kind === 'spin',
      l = c.kind === 'drop',
      i = r === t.length - 1,
      d = c.hand === 'shield' ? -1 : 1,
      p = [1.04, 0.97, 1.11, 0.94, 1.02][r % 5],
      h = c.point[0] * 0.22
    if (c.barrel != null) {
      let f = a ? 0.32 : c.barrel >= 6 ? 0.45 : 0.36
      o(c.fire, 'barrels', c.barrel, f, p, d * 0.26, {
        beat: r,
      })
    }
    ;(c.kind === 'bank' &&
      (e(c.fire + Ee, r % 4, 0.31, d * 0.42), o(c.fire + Ee, 'contacts', 5, 0.19, 1.3, d * 0.34)),
      l && e(c.land - 0.059, r % 4, 0.21, h * 2),
      c.kind === 'high' && s(c.fire + 0.015, 1, 0.21, 1.19, -0.27),
      r === 0 &&
        o(c.land + 0.075, 'tails', 0, 0.14, 1.27, 0.24, {
          follow: r,
        }))
    let u = i ? 0.67 : a ? 0.39 : l ? 0.52 : 0.46
    ;(o(c.land, i ? 'collapse' : 'contacts', i ? (n ? 1 : 2) : c.hit, u, i ? 1.08 : 1 / p, h, {
      beat: r,
      impact: !0,
    }),
      i && o(c.land + 0.018, 'tails', 2, 0.28, 1.13, -0.1))
  }
}
/** @param {number} t @param {string} o @param {number} s @param {number} level @param {number} rate @param {number} pan @param {Partial<Wm.Timing>} [c] */
function os(t, o, s, level, rate, pan, c) {
  let [a, fallback] = m4[o]
  return {
    at: t,
    name: '/app/motions/gunner/' + o + '.mp3',
    offset: s * a,
    gate: a - 0.008,
    fallback,
    level,
    rate,
    pan,
    ...c,
  }
}
/** @param {Wm.Motion & { voice: Wm.Voice }} t */
function Pa(t) {
  let { clip, hits, contacts, charge, voice, rounds } = /** @type {typeof t & {contacts:readonly number[]}} */ (vn(t)),
    /** @type {Wm.Timing[]} */
    a = []
  /** @type {Wm.SoundPart} */
  function l(g, b, w, y, V, S, L) {
    a.push(os(g, b, w, y, V, S, L))
  }
  /** @param {number} g @param {number} b @param {number} w @param {number} y @param {number} V */
  function i(g, b, w, y, V) {
    l(g, 'motion', b, w, y, V, {
      sync: !0,
    })
  }
  /** @param {number} g @param {number} b @param {number} w @param {number} y */
  function d(g, b, w, y) {
    l(g, 'tracers', b, w, 1, y)
  }
  let p = () => ({
    cues: a.sort((g, b) => g.at - b.at),
    pitch: voice.pitch,
    charge,
  })
  if (rounds) return (g4(rounds, l, i, d), p())
  let h = clip === 'gun_skill_c_d_merge',
    u = clip === 'gun_skill_d_airspinatk_all',
    f = clip === 'gun_atk_4comboshoot_b_all',
    m = clip === 'gun_skill_b_all' || clip === 'gun_skill_k_uppercut_b',
    _ = /** @type {number} */ (contacts.at(-1))
  charge
    ? (i(0.12, 3, 0.23, 0.84, 0.16),
      l(charge - 0.77, 'tails', 3, 0.26, 0.87, -0.15, {
        sync: !0,
      }),
      i(charge - 0.62, 5, 0.12, 0.88, -0.08),
      i(charge + 0.004, 2, 0.21, 0.25 / (hits[0] - charge - 0.004), 0.09))
    : h || u
      ? (i(0.009, 0, 0.23, u ? 1.21 : 0.98, -0.2),
        h &&
          (i(contacts[0], 4, 0.18, 0.76, 0.24),
          l(contacts[0], 'tails', 3, 0.26, 1.14, -0.24, {
            sync: !0,
            follow: 0,
          })),
        i(_ - 0.255, 2, 0.28, 1, -0.11))
      : i(Math.max(0.01, hits[0] - 0.34), hits[0] > 0.49 ? 3 : 0, 0.151, 1.17, -0.13)
  for (let [g, b] of hits.entries()) {
    let contact = contacts[g],
      y = contact - b,
      V = g === hits.length - 1,
      S = g % 2 ? -1 : 1,
      L = _4[clip][g],
      Z = u ? 1.12 - g * 0.047 : [1, 0.98, 1.06, 0.94, 1.02, 0.96][g],
      Q = V ? 0.5 : L >= 6 ? 0.45 : u || h ? 0.345 : 0.404
    if (
      (l(b, 'barrels', L, Q, Z, S * 0.23, {
        beat: g,
      }),
      y > 0.18 && !(V && h))
    ) {
      let A = V && f ? 0.43 : 0.24
      i(b + y * A, 1, V ? 0.2 : 0.133, 0.15 / (y * (1 - A)), -0.29 * S)
    }
    let j = V && (h || u || m),
      P = j ? (h ? 0 : u ? 1 : 2) : V ? 6 + (g % 2) : (L + g * 2) % 6
    if (
      (l(
        contact,
        j ? 'collapse' : 'contacts',
        P,
        j ? 0.78 : V ? 0.61 : u ? 0.31 : 0.38,
        V ? 1 : 1.02 / Z,
        -0.071 * S,
        {
          beat: g,
          impact: !0,
        },
      ),
      clip === 'gun_skill_g_rapid_explosion_all' &&
        g % 2 === 1 &&
        l(contact, 'tails', 2, V ? 0.32 : 0.24, 1.31 - g * 0.085, S * 0.19, {
          follow: g,
        }),
      (h || u) && !V)
    ) {
      let A = Math.min(0.075, (hits[g + 1] - contact) * 0.31)
      ;(d(b + A, g % 4, 0.148, -0.42 * S), d(b + 2 * A, (g + 1) % 4, 0.111, 0.43 * S))
    } else if (clip === 'gun_atk_8combo_all' || clip === 'gun_atk_2combo_all') {
      let A = clip === 'gun_atk_8combo_all' ? 0.024 : 0.055,
        F = (A === 0.055 ? 0.26 : -0.31) * S
      ;(l(b + A, 'barrels', (L + 3) % 6, 0.28, 1.08 / Z, F),
        l(contact + A, 'contacts', (L + g + 3) % 6, V ? 0.38 : 0.29, 1.09 * Z, -F, {
          follow: g,
        }))
    } else
      V &&
      ['gun_skill_b_all', 'gun_skill_e_ex_all', 'gun_skill_j_uppercut_a', 'gun_skill_k_uppercut_b'].includes(
        clip,
      )
        ? l(b, 'barrels', (L + 2) % 6, 0.24, 1.13, -0.29 * S)
        : V &&
          clip === 'gun_skill_a_spinner_all' &&
          (l(b + 0.026, 'barrels', 1, 0.29, 1.14, -0.31), l(contact + 0.026, 'contacts', 4, 0.31, 0.98, 0.18))
  }
  if (((h || u || f || m) && l(_ + 0.017, 'tails', 2, 0.32, u ? 1.21 : 0.93, 0.08), u)) {
    l(_ + 0.157, 'tails', 1, 0.214, 0.94, -0.32)
    for (let [g, b] of [-0.68, 0.07, 0.71].entries()) d(_ + 0.157 + 0.02 * g, g, 0.27 - 0.025 * g, b)
  } else if (h)
    (l(_ + 0.109, 'contacts', 7, 0.36, 0.81, 0),
      l(_ + 0.13, 'tails', 0, 0.24, 0.94, 0.39),
      l(_ + 0.13, 'tails', 1, 0.172, 0.72, -0.37))
  else if (f) (l(_ + 0.063, 'contacts', 3, 0.43, 1.03, -0.42), l(_ + 0.126, 'contacts', 7, 0.54, 0.89, 0.42))
  else if (m) l(_ + 0.089, 'contacts', 6, 0.35, 0.86, -0.18)
  else if (clip === 'gun_skill_g_rapid_explosion_all' || clip === 'gun_skill_h_360d_twistshoot') {
    let g = clip === 'gun_skill_h_360d_twistshoot'
    for (let index = 0; index < (g ? 5 : 4); index++) {
      let w = _ + (g ? 0.047 + index * 0.034 : 0.106 + index * 0.033)
      g
        ? d(w, index % 4, 0.17, index * 0.27 - 0.54)
        : l(w, 'contacts', index, 0.23, 1.17 - index * 0.109, index % 2 ? -0.39 : 0.39)
    }
  } else
    clip === 'gun_atk_8combo_all'
      ? (l(contacts[2] + 0.076, 'tails', 0, 0.22, 0.85, -0.26, {
          follow: 2,
        }),
        i(hits[3] - 0.48, 3, 0.24, 0.98, 0.22),
        l(_ + 0.08, 'tails', 1, 0.16, 1.2, 0.42))
      : clip === 'gun_atk_3combo_all'
        ? (i(/** @type {number} */ (hits.at(-1)) - 0.74, 3, 0.29, 0.83, -0.21), i(/** @type {number} */ (hits.at(-1)) - 0.255, 2, 0.24, 1, 0.12))
        : clip === 'gun_skill_a_spinner_all'
          ? d(_ + 0.026, 3, 0.27, -0.31)
          : clip === 'gun_skill_i_boosterattack' && i(0.29, 4, 0.27, 1.42, 0.21)
  return p()
}
var b4 = {
  attack: [2, 0, 5, 6],
  arc: [1, 4, 0, 5, 2, 3, 6],
  sky: [3, 0, 5, 2, 1, 7],
  tempest: [6, 0, 2, 5, 3, 1, 7],
  starfall: [7],
  counter: [4, 6],
  ult: [0, 2, 5, 3, 1, 4],
}
/** @param {string} t @param {number[]} o */
function w4(t, o) {
  return o.map((s, index) => {
    let n = index === o.length - 1 && t !== 'ult',
      r = t === 'ult' || (t === 'tempest' && index > 0 && !n),
      c = index % 2 ? -1 : 1,
      a = [1, 0.95, 1.07, 0.98, 1.04, 0.91, 1.02][index],
      l = t === 'starfall' || (t === 'tempest' && n),
      muzzle = os(0, 'barrels', s, n ? 0.42 : r ? 0.235 : 0.32, a, c * 0.24),
      hit = os(
        0,
        l ? 'collapse' : 'contacts',
        l ? 2 : n ? 6 + (index % 2) : (s + 2 * index) % 6,
        n ? 0.55 : r ? 0.3 : 0.37,
        1 / a,
        -c * 0.08,
        {
          impact: !0,
        },
      )
    r && ((muzzle.gate = 0.115), (hit.gate = 0.135))
    let tail = n || !index ? os(0.04, 'tails', n ? 2 : 0, n ? 0.21 : 0.095, 1.17, -0.14 * c) : null
    return {
      muzzle,
      hit,
      tail,
    }
  })
}
var zr = Object.fromEntries(Object.entries(b4).map(([t, o]) => [t, w4(t, o)])),
  yn = {
    hit: os(0, 'collapse', 0, 0.67, 1, 0, {
      impact: !0,
    }),
    tail: os(0.025, 'tails', 2, 0.32, 0.95, 0.07),
  }
/** @param {Wm.WeaponEvent} t @returns {{hit:Wm.Timing, muzzle?:Wm.Timing, tail?:Wm.Timing|null} | undefined} */
function Ta(t) {
  if (t.kind === 'finish') return yn
  let { skill, index = 0, crown } = t,
    n = zr[/** @type {string} */ (skill)]
  if (!n) return
  let r = skill === 'ult' && !t.fusion ? Math.floor(index / 3) : index
  return n[crown != null ? (r + 1 + (index % 3)) % n.length : r]
}
/** @type {Record<string, string[]>} */
var v4 = {
  plate: ['fists/plate-1.mp3', 'fists/plate-2.mp3'],
  hide: ['fists/hide-1.mp3', 'fists/hide-2.mp3'],
}
/** @type {(material: string) => Wm.ImpactTrack & {strike: Wm.PlayImpact}} */
function h6(t) {
  let o = v4[t] ?? [],
    s = 0,
    score = {
      cues: [
        {
          name: 'depth',
        },
        ...o.map((c) => ({
          name: c,
        })),
      ],
    }
  /** @type {Wm.PlayImpact} */
  function n(c, a, l) {
    let { armored, side, weight } = l.impact,
      level = a.level * (armored ? 0.83 : 1),
      pan = side * 0.08
    ;(c.play({
      ...a,
      level,
      pan,
      contact: !0,
    }),
      o.length &&
        c.play(
          {
            name: o[s++ % o.length],
            pan,
            level: level * (t === 'plate' ? 0.52 : 0.66),
            gate: armored ? 0.078 : 0.095 + weight * 0.12,
            rate: (1.26 - 0.32 * weight) * (armored ? 1.11 : 1),
          },
          0.007,
        ))
  }
  /** @param {Wm.CueSink} c @param {Wm.WeaponEvent} a */
  function r(c, a) {
    if (a.kind === 'parry' && a.perfect)
      c.play({
        name: 'depth',
        rate: 1.17,
        level: 0.25,
        gate: 0.16,
        impact: !0,
      })
    else if (a.impact) {
      let { hit, tail } = Ta(a) ?? yn
      ;(n(c, hit, /** @type {Wm.WeaponEvent & {impact:Wm.Feedback}} */ (a)), tail && c.play(tail, tail.at))
    }
  }
  return {
    score,
    play: r,
    strike: n,
  }
}
/** @type {Wm.AudioFactory} */
function Ia(t, voice) {
  let score = Pa({
      ...t,
      voice,
    }),
    { contacts, clip } = /** @type {Wm.GunMotion} */ (t),
    /** @type {Wm.Timing[][]} */
    r = contacts.map(() => []),
    /** @type {Set<Wm.Timing>} */
    set = new Set()
  for (let cue of score.cues) {
    let d = cue.impact ? cue.beat : (cue.follow ?? (cue.at > /** @type {number} */ (contacts.at(-1)) ? contacts.length - 1 : null))
    d == null ? set.add(cue) : r[d].push(cue)
  }
  /** @param {Wm.CueSink} i @param {Wm.PlayRange & {time:number}} event @param {boolean} [u] */
  function a(i, { from, to: p, time }, u) {
    let f = /** @type {number} */ (contacts.at(-1))
    if (!u && score.cues[from].at > f) return
    let m = !u && time >= f ? score.cues.length : p
    for (let index = from; index < m; index++) {
      let cue2 = score.cues[index]
      ;(!u || set.has(cue2)) && i.play(cue2, Math.max(0, cue2.at - time))
    }
  }
  /** @param {{strike:Wm.PlayImpact}} i */
  function l(i) {
    /** @param {Wm.CueSink} p @param {Wm.WeaponEvent & {impact: Wm.Feedback; index:number}} h */
    function d(p, h) {
      for (let u of r[h.index]) u.impact ? i.strike(p, u, h) : p.play(u, u.at - contacts[h.index])
    }
    return {
      score,
      play: /** @param {Wm.CueSink} p @param {Wm.PlayRange & {time:number}} h */ (p, h) => a(p, h, !0),
      contact: d,
    }
  }
  return {
    clip,
    score,
    advance: P1(t, score),
    play: a,
    swings: l,
  }
}
/** @type {(loadout: Wm.GunnerLoadout, skipImpacts: boolean) => Wm.GunTrack} */
function u6({ skills, paired }, s) {
  let /** @type {Set<string>} */ set = new Set(),
    /** @type {Wm.GunTrack['scores'][number]} */
    n = {
      cues: [],
    },
    r = skills.find((skill) => skill.id === 'starfall'),
    c = os(0, 'motion', 3, 0.23, 0.86, 0.13),
    /** @type {Record<string, Wm.Timing>} */
    a = {
      arc: os(0, 'motion', 0, 0.16, 1.14, -0.24),
      sky: os(0, 'motion', 4, 0.22, 0.92, 0.26),
    }
  for (let skill of skills) {
    if (skill.technique) continue
    let h = skill.id === 'guard' ? 'counter' : skill.id
    zr[h] && set.add(h)
  }
  ;(paired && set.add('ult'),
    r && ((n.charge = r.perfectStart), (n.pitch = 0.91), n.cues.push(c)),
    set.has('arc') && n.cues.push(a.arc),
    (set.has('sky') || set.has('tempest')) && n.cues.push(a.sky))
  for (let p of set) for (let { muzzle, hit, tail } of zr[p]) (n.cues.push(muzzle, hit), tail && n.cues.push(tail))
  set.has('ult') && n.cues.push(yn.hit, yn.tail)
  let /** @type {Set<Wm.WeaponEvent>} */ set2 = new Set(),
    /** @type {boolean | undefined} */
    i = !1
  /** @type {Wm.GunTrack['update']} */
  function d(p, h) {
    set2.clear()
    let { attack, clock, events, weapon } = p,
      b = r && weapon === 'gunner' && attack?.id === 'starfall' && attack.release == null
    ;(b
      ? (i || h.play(c), h.charge(/** @type {number} */ (n.pitch), Math.min(1, (clock - /** @type {NonNullable<typeof attack>} */ (attack).start) / /** @type {number} */ (n.charge))))
      : i && h.charge(null, null),
      (i = b))
    for (let event of events) {
      let { actor, kind, skill: skill2 } = event
      if (event.technique || !actor || !(isHero(actor) || isPrimaryEcho(actor)) || (event.weapon ?? actor.weapon ?? weapon) !== 'gunner')
        continue
      if (a[kind] && (set.has(kind) || (kind === 'sky' && set.has('tempest')))) {
        ;(h.play(a[kind]), set2.add(event))
        continue
      }
      let L = kind === 'finish' ? 'ult' : skill2
      if ((kind !== 'bolt' && kind !== 'finish') || !set.has(/** @type {string} */ (L))) continue
      let Z = Ta(event)
      Z &&
        (set2.add(event),
        Z.muzzle && h.play(Z.muzzle),
        !s && event.impact && (h.play(Z.hit), Z.tail && h.play(Z.tail, Z.tail.at)))
    }
  }
  return {
    scores: set.size ? [n] : [],
    update: d,
    covers: (p) => set2.has(p),
  }
}

export { vn, ja, Ia, h6, u6 }
